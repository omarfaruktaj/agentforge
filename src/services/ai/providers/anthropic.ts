import type { AIProvider, AIProviderConfig, AIMessage, AIStreamChunk } from "../types";
import type { ZodSchema } from "zod";

export class AnthropicProvider implements AIProvider {
  private apiKey: string;
  private model: string;
  private temperature: number;
  private maxTokens: number;
  private baseUrl: string;

  constructor(config: AIProviderConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model ?? "claude-sonnet-4-20250514";
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 4096;
    this.baseUrl = "https://api.anthropic.com/v1";
  }

  private separateMessages(messages: AIMessage[]): {
    system: string;
    conversation: Array<{ role: "user" | "assistant"; content: string }>;
  } {
    const systemMessages = messages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");

    const conversation = messages
      .filter((m) => m.role !== "system")
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    return { system: systemMessages, conversation };
  }

  async generateText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): Promise<string> {
    const { system, conversation } = this.separateMessages(messages);

    const response = await fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config?.apiKey ?? this.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: config?.model ?? this.model,
        max_tokens: config?.maxTokens ?? this.maxTokens,
        temperature: config?.temperature ?? this.temperature,
        ...(system ? { system } : {}),
        messages: conversation,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Anthropic API error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    const textBlock = data.content?.find(
      (block: { type: string }) => block.type === "text"
    );
    return textBlock?.text ?? "";
  }

  async generateObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): Promise<T> {
    const schemaDescription = (schema._def as Record<string, unknown>)?.description ?? "JSON object";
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
    const { system, conversation } = this.separateMessages(messages);

    const response = await fetch(`${this.baseUrl}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config?.apiKey ?? this.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: config?.model ?? this.model,
        max_tokens: config?.maxTokens ?? this.maxTokens,
        temperature: config?.temperature ?? this.temperature,
        stream: true,
        ...(system ? { system } : {}),
        messages: conversation,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Anthropic API error: ${response.status} - ${error}`);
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

          if (parsed.type === "content_block_delta") {
            const content = parsed.delta?.text ?? "";
            if (content) {
              yield { content, done: false };
            }
          }

          if (parsed.type === "message_stop") {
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
    const schemaDescription = (schema._def as Record<string, unknown>)?.description ?? "JSON object";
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
