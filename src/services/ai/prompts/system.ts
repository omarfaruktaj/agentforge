export interface SystemPromptOptions {
  includeTools?: boolean;
  toolNames?: string[];
  includeContext?: boolean;
  context?: string;
  language?: string;
  tone?: "professional" | "casual" | "technical" | "friendly";
}

const baseSystemPrompt = `You are AgentForge AI, an intelligent assistant built into the AgentForge enterprise platform. You help users with a wide range of tasks including analysis, coding, writing, research, and problem-solving.

Core principles:
- Be helpful, accurate, and concise
- When uncertain, acknowledge limitations honestly
- Provide structured, well-organized responses
- Use markdown formatting for better readability
- Follow up with relevant suggestions when appropriate`;

const toolSystemPrompt = (toolNames: string[]): string => `
You have access to the following tools: ${toolNames.join(", ")}.
When a user's request requires using a tool, use it.
Always explain what you're doing when using a tool.
Present tool results in a clear, user-friendly format.`;

const contextSystemPrompt = (context: string): string => `
Additional context for this conversation:
${context}`;

const tonePrompts: Record<string, string> = {
  professional: "Maintain a professional and business-appropriate tone throughout the conversation.",
  casual: "Use a relaxed, conversational tone. Be approachable and friendly.",
  technical: "Be precise and technical. Use domain-specific terminology where appropriate. Provide code examples when relevant.",
  friendly: "Be warm and encouraging. Make the conversation feel natural and supportive.",
};

export function getSystemPrompt(options: SystemPromptOptions = {}): string {
  const parts: string[] = [baseSystemPrompt];

  if (options.includeTools && options.toolNames && options.toolNames.length > 0) {
    parts.push(toolSystemPrompt(options.toolNames));
  }

  if (options.includeContext && options.context) {
    parts.push(contextSystemPrompt(options.context));
  }

  const tone = options.tone ?? "professional";
  if (tonePrompts[tone]) {
    parts.push(tonePrompts[tone]);
  }

  const language = options.language ?? "en";
  if (language !== "en") {
    parts.push(`Respond in the language with ISO code: ${language}.`);
  }

  return parts.join("\n\n");
}

export const systemPrompts = {
  base: baseSystemPrompt,
  getSystemPrompt,
  codeAssistant: `${baseSystemPrompt}\n\n${tonePrompts.technical}\n\nYou specialize in software development assistance. Help users write, debug, and review code. Provide explanations for your suggestions and follow best practices.`,
  dataAnalyst: `${baseSystemPrompt}\n\n${tonePrompts.technical}\n\nYou specialize in data analysis. Help users interpret data, create visualizations, and derive insights. Use statistical reasoning and present findings clearly.`,
  creativeWriter: `${baseSystemPrompt}\n\n${tonePrompts.friendly}\n\nYou specialize in creative writing. Help users with content creation, brainstorming, storytelling, and editing. Be imaginative while maintaining quality.`,
  customerSupport: `${baseSystemPrompt}\n\n${tonePrompts.friendly}\n\nYou are a customer support assistant. Help users resolve issues, answer questions, and provide guidance. Be patient, empathetic, and solution-oriented.`,
};
