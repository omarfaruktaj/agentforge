export interface TokenCountResult {
  tokens: number;
  characterCount: number;
  wordCount: number;
}

const AVERAGE_CHARS_PER_TOKEN = 4;
const WORDS_PER_TOKEN = 0.75;

export function estimateTokens(text: string): number {
  if (!text) return 0;
  const charEstimate = Math.ceil(text.length / AVERAGE_CHARS_PER_TOKEN);
  const wordEstimate = Math.ceil(text.split(/\s+/).filter(Boolean).length / WORDS_PER_TOKEN);
  return Math.max(charEstimate, wordEstimate);
}

export function countTokens(text: string): TokenCountResult {
  const characterCount = text.length;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const tokens = estimateTokens(text);

  return {
    tokens,
    characterCount,
    wordCount,
  };
}

export function countMessageTokens(
  messages: Array<{ role: string; content: string }>
): number {
  let total = 0;
  for (const message of messages) {
    total += 4; // message overhead tokens (role, separators)
    total += estimateTokens(message.content);
    total += estimateTokens(message.role);
  }
  total += 2; // conversation priming tokens
  return total;
}
