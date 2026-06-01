export interface ModelPricing {
  inputPricePer1k: number;
  outputPricePer1k: number;
}

export interface CostCalculation {
  inputCost: number;
  outputCost: number;
  totalCost: number;
  currency: string;
}

const pricingTable: Record<string, Record<string, ModelPricing>> = {
  openai: {
    "gpt-4o": { inputPricePer1k: 0.0025, outputPricePer1k: 0.01 },
    "gpt-4o-mini": { inputPricePer1k: 0.00015, outputPricePer1k: 0.0006 },
    "gpt-4-turbo": { inputPricePer1k: 0.01, outputPricePer1k: 0.03 },
    "gpt-3.5-turbo": { inputPricePer1k: 0.0005, outputPricePer1k: 0.0015 },
  },
  anthropic: {
    "claude-sonnet-4-20250514": { inputPricePer1k: 0.003, outputPricePer1k: 0.015 },
    "claude-3-5-sonnet-20241022": { inputPricePer1k: 0.003, outputPricePer1k: 0.015 },
    "claude-3-haiku-20240307": { inputPricePer1k: 0.00025, outputPricePer1k: 0.00125 },
  },
  google: {
    "gemini-2.0-flash": { inputPricePer1k: 0.0001, outputPricePer1k: 0.0004 },
    "gemini-1.5-pro": { inputPricePer1k: 0.00125, outputPricePer1k: 0.005 },
    "gemini-1.5-flash": { inputPricePer1k: 0.000075, outputPricePer1k: 0.0003 },
  },
};

export function getProviderPricing(
  provider: string,
  model: string
): ModelPricing | null {
  return pricingTable[provider]?.[model] ?? null;
}

export function calculateCost(
  provider: string,
  model: string,
  inputTokens: number,
  outputTokens: number
): CostCalculation {
  const pricing = getProviderPricing(provider, model);

  if (!pricing) {
    return {
      inputCost: 0,
      outputCost: 0,
      totalCost: 0,
      currency: "USD",
    };
  }

  const inputCost = (inputTokens / 1000) * pricing.inputPricePer1k;
  const outputCost = (outputTokens / 1000) * pricing.outputPricePer1k;

  return {
    inputCost: Number(inputCost.toFixed(6)),
    outputCost: Number(outputCost.toFixed(6)),
    totalCost: Number((inputCost + outputCost).toFixed(6)),
    currency: "USD",
  };
}

export function formatCost(cost: number): string {
  if (cost < 0.01) return `<$0.01`;
  return `$${cost.toFixed(2)}`;
}
