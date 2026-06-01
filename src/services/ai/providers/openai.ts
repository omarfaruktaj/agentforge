import type { AIProvider, AIProviderConfig, AIMessage, AIStreamChunk } from "../types";
import type { ZodSchema } from "zod";
import { logger } from "@/lib/logger";
import { withRetry, RetryableError } from "../utils/retry";

const DEFAULT_GENERATE_TIMEOUT_MS = 30_000;
const DEFAULT_STREAM_TIMEOUT_MS = 120_000;

export class OpenAIProvider implements AIProvider {
  private apiKey: string;
  private model: string;
  private temperature: number;
  private maxTokens: number;
  private baseUrl: string;
  private generateTimeoutMs: number;
  private streamTimeoutMs: number;
  private providerLogger = logger.withContext({ component: "ai", provider: "openai" });

  constructor(config: AIProviderConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model ?? "gpt-4o";
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 4096;
    this.baseUrl = "https://api.openai.com/v1";
    this.generateTimeoutMs = DEFAULT_GENERATE_TIMEOUT_MS;
    this.streamTimeoutMs = DEFAULT_STREAM_TIMEOUT_MS;
  }

  private createAbortController(timeoutMs: number): AbortController & { clear: () => void } {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeoutMs);

    return {
      signal: controller.signal,
      abort: () => controller.abort(),
      clear: () => clearTimeout(timeoutId),
    };
  }

  async generateText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): Promise<string> {
    const model = config?.model ?? this.model;
    const abortWrapper = this.createAbortController(this.generateTimeoutMs);

    this.providerLogger.info("Generating text", {
      model,
      messageCount: messages.length,
      timeoutMs: this.generateTimeoutMs,
    });

    try {
      const result = await withRetry(
        async () => {
          const response = await fetch(`${this.baseUrl}/chat/completions`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${config?.apiKey ?? this.apiKey}`,
            },
            body: JSON.stringify({
              model,
              messages: messages.map((m) => ({
                role: m.role,
                content: m.content,
              })),
              temperature: config?.temperature ?? this.temperature,
              max_tokens: config?.maxTokens ?? this.maxTokens,
            }),
            signal: abortWrapper.signal,
          });

          if (!response.ok) {
            const errorText = await response.text().catch(() => "Unable to read error body");
            throw new RetryableError(
              `OpenAI API error: ${response.status} - ${errorText}`,
              response.status
            );
          }

          const data = await response.json();
          return data.choices[0]?.message?.content ?? "";
        },
        {
          maxRetries: 3,
          baseDelay: 1000,
          maxDelay: 30000,
          retryableStatuses: [429, 500, 502, 503, 504],
        }
      );

      this.providerLogger.info("Text generation completed", { model });
      return result;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        this.providerLogger.error("OpenAI request timed out", error, {
          timeoutMs: this.generateTimeoutMs,
          model,
        });
        throw new Error(
          `OpenAI request timed out after ${this.generateTimeoutMs}ms`
        );
      }
      this.providerLogger.error("OpenAI generateText failed", error, { model });
      throw error;
    } finally {
      abortWrapper.clear();
    }
  }

  async generateObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): Promise<T> {
    const schemaDescription = schema._def?.description ?? "JSON object";
    const systemMessage: AIMessage = {
      role: "system",
      content: `You must respond with a valid JSON object matching this schema: ${schemaDescription}. Respond ONLY with valid JSON, no markdown or extra text.`,
    };

    const text = await this.generateText(
      [systemMessage, ...messages],
      config
    );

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
    const model = config?.model ?? this.model;
    const abortWrapper = this.createAbortController(this.streamTimeoutMs);

    this.providerLogger.info("Starting text stream", {
      model,
      messageCount: messages.length,
      timeoutMs: this.streamTimeoutMs,
    });

    try {
      const response = await withRetry(
        async () => {
          const res = await fetch(`${this.baseUrl}/chat/completions`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${config?.apiKey ?? this.apiKey}`,
            },
            body: JSON.stringify({
              model,
              messages: messages.map((m) => ({
                role: m.role,
                content: m.content,
              })),
              temperature: config?.temperature ?? this.temperature,
              max_tokens: config?.maxTokens ?? this.maxTokens,
              stream: true,
            }),
            signal: abortWrapper.signal,
          });

          if (!res.ok) {
            const errorText = await res.text().catch(() => "Unable to read error body");
            throw new RetryableError(
              `OpenAI API error: ${res.status} - ${errorText}`,
              res.status
            );
          }

          return res;
        },
        {
          maxRetries: 2,
          baseDelay: 1000,
          maxDelay: 15000,
          retryableStatuses: [429, 500, 502, 503, 504],
        }
      );

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();

      try {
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
            if (data === "[DONE]") {
              yield { content: "", done: true };
              this.providerLogger.info("Stream completed", { model });
              return;
            }

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices[0]?.delta?.content ?? "";
              if (content) {
                yield { content, done: false };
              }
            } catch {
              // Skip malformed JSON chunks
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        this.providerLogger.error("OpenAI stream request timed out", error, {
          timeoutMs: this.streamTimeoutMs,
          model,
        });
        throw new Error(
          `OpenAI stream request timed out after ${this.streamTimeoutMs}ms`
        );
      }
      this.providerLogger.error("OpenAI streamText failed", error, { model });
      throw error;
    } finally {
      abortWrapper.clear();
    }
  }

  async *streamObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): AsyncIterable<Partial<T>> {
    const schemaDescription = schema._def?.description ?? "JSON object";
    const systemMessage: AIMessage = {
      role: "system",
      content: `You must respond with a valid JSON object matching this schema: ${schemaDescription}. Respond ONLY with valid JSON, no markdown or extra text.`,
    };

    let fullContent = "";

    for await (const chunk of this.streamText(
      [systemMessage, ...messages],
      config
    )) {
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
        // Partial JSON not yet valid, skip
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
