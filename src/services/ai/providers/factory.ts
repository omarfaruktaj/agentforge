import type { AIProvider, AIProviderConfig, AIProviderType } from "../types";
import { OpenAIProvider } from "./openai";
import { AnthropicProvider } from "./anthropic";
import { GoogleAIProvider } from "./google";

const providerRegistry: Record<
  AIProviderType,
  new (config: AIProviderConfig) => AIProvider
> = {
  openai: OpenAIProvider,
  anthropic: AnthropicProvider,
  google: GoogleAIProvider,
};

export function createAIProvider(
  provider: AIProviderType,
  config: AIProviderConfig
): AIProvider {
  const ProviderClass = providerRegistry[provider];

  if (!ProviderClass) {
    throw new Error(
      `Unknown AI provider: "${provider}". Available providers: ${Object.keys(providerRegistry).join(", ")}`
    );
  }

  return new ProviderClass(config);
}

export function getAvailableProviders(): AIProviderType[] {
  return Object.keys(providerRegistry) as AIProviderType[];
}

export function getDefaultModelForProvider(provider: AIProviderType): string {
  const defaults: Record<AIProviderType, string> = {
    openai: "gpt-4o",
    anthropic: "claude-sonnet-4-20250514",
    google: "gemini-2.0-flash",
  };
  return defaults[provider];
}
