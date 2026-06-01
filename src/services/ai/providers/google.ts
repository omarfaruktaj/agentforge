import type { AIProvider, AIProviderConfig, AIMessage, AIStreamChunk } from "../types";
import type { ZodSchema } from "zod";

export class GoogleAIProvider implements AIProvider {
  private apiKey: string;
  private model: string;
  private temperature: number;
  private maxTokens: number;
  private baseUrl: string;

  constructor(config: AIProviderConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model ?? "gemini-2.0-flash";
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 4096;
    this.baseUrl = "https://generativelanguage.googleapis.com/v1beta";
  }

  private formatMessages(messages: AIMessage[]): {
    systemInstruction?: { parts: Array<{ text: string }> };
    contents: Array<{
      role: "user" | "model";
      parts: Array<{ text: string }>;
    }>;
  } {
    const systemMessages = messages.filter((m) => m.role === "system");
    const conversationMessages = messages.filter((m) => m.role !== "system");

    const systemInstruction =
      systemMessages.length > 0
        ? {
            parts: [{ text: systemMessages.map((m) => m.content).join("\n\n") }],
          }
        : undefined;

    const contents = conversationMessages.map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

    return { systemInstruction, contents };
  }

  async generateText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): Promise<string> {
    const { systemInstruction, contents } = this.formatMessages(messages);
    const model = config?.model ?? this.model;

    const response = await fetch(
      `${this.baseUrl}/models/${model}:generateContent?key=${config?.apiKey ?? this.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          ...(systemInstruction ? { systemInstruction } : {}),
          generationConfig: {
            temperature: config?.temperature ?? this.temperature,
            maxOutputTokens: config?.maxTokens ?? this.maxTokens,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Google AI API error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }

  async generateObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): Promise<T> {
    const schemaDescription = schema._def?.description ?? "JSON object";
    const enhancedMessages: AIMessage[] = [
      ...messages,
      {
        role: "user",
        content: `You must respond with a valid JSON object matching this schema: ${schemaDescription}. Respond ONLY with valid JSON, no markdown or extra text.`,
      },
    ];

    const text = await this.generateText(enhancedMessages, config);
    const cleanedText = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();

    const parsed = JSON.parse(cleanedText);
    return schema.parse(parsed);
  }

  async *streamText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): AsyncIterable<AIStreamChunk> {
    const { systemInstruction, contents } = this.formatMessages(messages);
    const model = config?.model ?? this.model;

    const response = await fetch(
      `${this.baseUrl}/models/${model}:streamGenerateContent?alt=sse&key=${config?.apiKey ?? this.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          ...(systemInstruction ? { systemInstruction } : {}),
          generationConfig: {
            temperature: config?.temperature ?? this.temperature,
            maxOutputTokens: config?.maxTokens ?? this.maxTokens,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Google AI API error: ${response.status} - ${error}`);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error("No response body");

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        yield { content: "", done: true };
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n").filter((line) => line.startsWith("data: "));

      for (const line of lines) {
        const data = line.slice(6).trim();
        try {
          const parsed = JSON.parse(data);
          const content =
            parsed.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
          if (content) {
            yield { content, done: false };
          }

          if (parsed.candidates?.[0]?.finishReason === "STOP") {
            yield { content: "", done: true };
            return;
          }
        } catch {
          // Skip malformed JSON
        }
      }
    }
  }

  async *streamObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): AsyncIterable<Partial<T>> {
    const schemaDescription = schema._def?.description ?? "JSON object";
    const enhancedMessages: AIMessage[] = [
      ...messages,
      {
        role: "user",
        content: `You must respond with a valid JSON object matching this schema: ${schemaDescription}. Respond ONLY with valid JSON, no markdown or extra text.`,
      },
    ];

    let fullContent = "";

    for await (const chunk of this.streamText(enhancedMessages, config)) {
      if (chunk.done) break;
      fullContent += chunk.content;

      try {
        const cleaned = fullContent
          .replace(/```json\n?/g, "")
          .replace(/```\n?/g, "")
          .trim();
        const partial = JSON.parse(cleaned);
        yield partial as Partial<T>;
      } catch {
        // Partial JSON not yet valid
      }
    }

    try {
      const cleaned = fullContent
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      const parsed = JSON.parse(cleaned);
      yield schema.parse(parsed) as Partial<T>;
    } catch {
      // Final parse failed
    }
  }
}
