export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  provider?: string;
  model?: string;
  tokens?: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  provider: AIProviderOption;
  model: string;
  createdAt: Date;
  updatedAt: Date;
}

export type AIProviderOption = "openai" | "anthropic" | "google";

export interface ChatRequest {
  messages: Array<{ role: "user" | "assistant" | "system"; content: string }>;
  provider: AIProviderOption;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export interface ChatResponse {
  content: string;
  provider: string;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface StreamChunk {
  content: string;
  done: boolean;
}

export const AVAILABLE_MODELS: Record<AIProviderOption, string[]> = {
  openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo"],
  anthropic: ["claude-sonnet-4-20250514", "claude-3-haiku-20240307"],
  google: ["gemini-2.0-flash", "gemini-1.5-pro"],
};

export const PROVIDER_LABELS: Record<AIProviderOption, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google AI",
};
