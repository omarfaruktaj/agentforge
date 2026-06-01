export type AIProvider = "openai" | "anthropic" | "custom";

export interface AIProviderConfig {
  provider: AIProvider;
  apiKey: string;
  model: string;
  maxTokens: number;
  temperature: number;
  baseUrl?: string;
}

export interface AIAgentConfig {
  name: string;
  description: string;
  systemPrompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
  tools: string[];
}

const defaultProvider: AIProvider = "openai";

const providerConfigs: Record<AIProvider, Omit<AIProviderConfig, "apiKey">> = {
  openai: {
    provider: "openai",
    model: "gpt-4o",
    maxTokens: 4096,
    temperature: 0.7,
    baseUrl: "https://api.openai.com/v1",
  },
  anthropic: {
    provider: "anthropic",
    model: "claude-sonnet-4-20250514",
    maxTokens: 4096,
    temperature: 0.7,
    baseUrl: "https://api.anthropic.com/v1",
  },
  custom: {
    provider: "custom",
    model: "default",
    maxTokens: 4096,
    temperature: 0.7,
  },
};

export function getAIProviderConfig(provider?: AIProvider): AIProviderConfig {
  const selectedProvider = provider ?? defaultProvider;
  const config = providerConfigs[selectedProvider];

  const apiKeyMap: Record<AIProvider, string> = {
    openai: process.env.OPENAI_API_KEY ?? "",
    anthropic: process.env.ANTHROPIC_API_KEY ?? "",
    custom: process.env.CUSTOM_AI_API_KEY ?? "",
  };

  return {
    ...config,
    apiKey: apiKeyMap[selectedProvider],
  };
}

export const defaultAgentConfig: AIAgentConfig = {
  name: "AgentForge Assistant",
  description: "A helpful AI assistant powered by AgentForge",
  systemPrompt: `You are AgentForge Assistant, a helpful and knowledgeable AI assistant. 
You provide clear, accurate, and well-structured responses. 
When writing code, you follow best practices and include error handling.
You are honest about your limitations and will say when you don't know something.`,
  model: providerConfigs[defaultProvider].model,
  temperature: 0.7,
  maxTokens: 4096,
  tools: [],
};

export const aiConfig = {
  defaultProvider,
  providerConfigs,
  defaultAgentConfig,
  streaming: {
    enabled: true,
    chunkSize: 1024,
  },
  rateLimiting: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 20, // 20 AI requests per minute per user
  },
  safety: {
    maxInputLength: 10000,
    maxOutputLength: 4096,
    contentFiltering: true,
  },
} as const;

export type AIConfig = typeof aiConfig;
