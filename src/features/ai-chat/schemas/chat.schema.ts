import { z } from "zod";

export const sendMessageSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1),
      })
    )
    .min(1, "At least one message is required"),
  provider: z.enum(["openai", "anthropic", "google"]),
  model: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().min(1).max(128000).optional(),
  stream: z.boolean().optional().default(false),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
