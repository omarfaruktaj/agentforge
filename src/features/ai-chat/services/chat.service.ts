import { createAIProvider, getSystemPrompt } from "@/services/ai";
import type { AIProvider, AIProviderConfig, AIMessage } from "@/services/ai/types";
import type { ChatRequest, ChatResponse, AIProviderOption } from "../types";

export class ChatService {
  private providerCache: Map<string, AIProvider> = new Map();

  private getProvider(
    providerType: AIProviderOption,
    config: AIProviderConfig
  ): AIProvider {
    const cacheKey = `${providerType}:${config.model}`;
    let provider = this.providerCache.get(cacheKey);

    if (!provider) {
      provider = createAIProvider(providerType, config);
      this.providerCache.set(cacheKey, provider);
    }

    return provider;
  }

  private getApiKey(provider: AIProviderOption): string {
    const envMap: Record<AIProviderOption, string> = {
      openai: process.env.OPENAI_API_KEY ?? "",
      anthropic: process.env.ANTHROPIC_API_KEY ?? "",
      google: process.env.GOOGLE_AI_API_KEY ?? "",
    };
    return envMap[provider];
  }

  private getDefaultModel(provider: AIProviderOption): string {
    const defaults: Record<AIProviderOption, string> = {
      openai: "gpt-4o",
      anthropic: "claude-sonnet-4-20250514",
      google: "gemini-2.0-flash",
    };
    return defaults[provider];
  }

  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    const apiKey = this.getApiKey(request.provider);

    if (!apiKey) {
      throw new Error(
        `API key not configured for provider: ${request.provider}. Set the appropriate environment variable.`
      );
    }

    const model = request.model ?? this.getDefaultModel(request.provider);

    const config: AIProviderConfig = {
      apiKey,
      model,
      temperature: request.temperature,
      maxTokens: request.maxTokens,
    };

    const provider = this.getProvider(request.provider, config);

    const systemPrompt = getSystemPrompt({
      tone: "professional",
      language: "en",
    });

    const messages: AIMessage[] = [
      { role: "system", content: systemPrompt },
      ...request.messages.map((m) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
    ];

    const content = await provider.generateText(messages, config);

    return {
      content,
      provider: request.provider,
      model,
    };
  }

  async *streamMessage(
    request: ChatRequest
  ): AsyncGenerator<{ content: string; done: boolean }> {
    const apiKey = this.getApiKey(request.provider);

    if (!apiKey) {
      throw new Error(
        `API key not configured for provider: ${request.provider}. Set the appropriate environment variable.`
      );
    }

    const model = request.model ?? this.getDefaultModel(request.provider);

    const config: AIProviderConfig = {
      apiKey,
      model,
      temperature: request.temperature,
      maxTokens: request.maxTokens,
    };

    const provider = this.getProvider(request.provider, config);

    const systemPrompt = getSystemPrompt({
      tone: "professional",
      language: "en",
    });

    const messages: AIMessage[] = [
      { role: "system", content: systemPrompt },
      ...request.messages.map((m) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
    ];

    for await (const chunk of provider.streamText(messages, config)) {
      yield { content: chunk.content, done: chunk.done };
    }
  }
}

export const chatService = new ChatService();
