
import { z } from "zod";

export const aiWorkloadSchema = z.object({
  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Groq / Together AI",
  ]),

  model: z.string().nullable(),

  requestsPerMonth: z.number().positive().nullable(),
  avgInputTokens: z.number().positive().nullable(),
  avgOutputTokens: z.number().positive().nullable(),

  taskType: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarization",
    "Code Generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ]),

  qualityRequirement: z.enum([
    "Must Stay Frontier",
    "Good Enough Is Fine",
    "Cheapest That Works",
  ]),

  repeatedPrefixPercent: z.number().min(0).max(100).nullable(),
  batchWaitPercent: z.number().min(0).max(100).nullable(),

  inferredFields: z.array(z.string()).default([]),
});

export const aiWorkloadsSchema = z.object({
  workloads: z.array(aiWorkloadSchema).min(1),
});

export function validateAIWorkloads(data: unknown) {
  return aiWorkloadsSchema.safeParse(data);
}

// Backward compatibility for existing tests
export function validateAIWorkload(data: unknown) {
  return aiWorkloadSchema.safeParse(data);
}

export type AIWorkload = z.infer<typeof aiWorkloadSchema>;
