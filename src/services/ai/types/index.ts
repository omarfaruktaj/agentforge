import type { ZodSchema } from "zod";

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AIStreamChunk {
  content: string;
  done: boolean;
}

export interface AIProviderConfig {
  apiKey: string;
  model: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIProvider {
  generateText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): Promise<string>;
  generateObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): Promise<T>;
  streamText(
    messages: AIMessage[],
    config?: Partial<AIProviderConfig>
  ): AsyncIterable<AIStreamChunk>;
  streamObject<T>(
    messages: AIMessage[],
    schema: ZodSchema<T>,
    config?: Partial<AIProviderConfig>
  ): AsyncIterable<Partial<T>>;
}

export interface AITool {
  name: string;
  description: string;
  parameters: ZodSchema;
  execute: (params: unknown) => Promise<unknown>;
}

export interface AIToolCall {
  id: string;
  name: string;
  arguments: string;
}

export interface AIUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface AIResult {
  content: string;
  usage: AIUsage;
  model: string;
  finishReason: string;
}

export type AIProviderType = "openai" | "anthropic" | "google";

export interface AIServiceConfig {
  defaultProvider: AIProviderType;
  providers: Record<AIProviderType, AIProviderConfig>;
  defaultTemperature: number;
  defaultMaxTokens: number;
}
