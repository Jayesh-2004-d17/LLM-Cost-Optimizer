
import "dotenv/config";
import OpenAI from "openai";
import { validateAIWorkloads } from "./aiIntake";

// Groq GPT-OSS 20B pricing per 1 million tokens
const INPUT_PRICE_PER_MILLION = 0.17;
const OUTPUT_PRICE_PER_MILLION = 0.36;

const DAILY_AI_BUDGET = 5;
const MAX_OUTPUT_TOKENS = 2048;

// In-memory daily usage tracker
let dailySpend = 0;
let budgetDate = new Date().toISOString().slice(0, 10);

function getDailySpend() {
  const today = new Date().toISOString().slice(0, 10);

  if (today !== budgetDate) {
    budgetDate = today;
    dailySpend = 0;
  }

  return dailySpend;
}

function calculateCost(inputTokens: number, outputTokens: number) {
  return (
    (inputTokens / 1_000_000) * INPUT_PRICE_PER_MILLION +
    (outputTokens / 1_000_000) * OUTPUT_PRICE_PER_MILLION
  );
}

export async function parseWorkloadDescription(
  description: string
) {
  if (!description.trim()) {
    throw new Error("Workload description is required");
  }

  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing from .env");
  }

  const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });

    const estimatedInputTokens = Math.ceil(description.length / 3) + 1000;

    const estimatedMaximumCost = calculateCost(
      estimatedInputTokens,
      MAX_OUTPUT_TOKENS
    );

    if (getDailySpend() + estimatedMaximumCost > DAILY_AI_BUDGET) {
      throw new Error("Daily AI spending limit of $5 reached");
    }

    dailySpend += estimatedMaximumCost;

  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    max_tokens: MAX_OUTPUT_TOKENS,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `
You extract LLM workloads from user descriptions.

Return one JSON object with this exact structure:

{
  "workloads": [
    {
      "provider": "OpenAI",
      "model": null,
      "requestsPerMonth": null,
      "avgInputTokens": null,
      "avgOutputTokens": null,
      "taskType": "Chat",
      "qualityRequirement": "Good Enough Is Fine",
      "repeatedPrefixPercent": null,
      "batchWaitPercent": null,
      "inferredFields": []
    }
  ]
}

Allowed provider values:
OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq / Together AI.

Allowed taskType values:
Chat, Classification / Extraction, Summarization,
Code Generation, RAG / Q&A, Agentic / Multi-step.

Allowed qualityRequirement values:
Must Stay Frontier, Good Enough Is Fine, Cheapest That Works.

Rules:
- Extract every distinct workload mentioned.
- Create one array item per distinct workload.
- Do not combine different workloads into one item.
- Return enum values exactly as written above.
- General conversation or customer support = Chat.
- Cheaper models acceptable = Good Enough Is Fine.
- Lowest cost priority = Cheapest That Works.
- Highest quality required = Must Stay Frontier.
- Never invent numerical values.
- Use null for unknown numerical values.
- Use null for unknown model.
- Put inferred field names in inferredFields.
- If only one workload is described, return one array item.
- Return valid JSON only.
- Do not include markdown or explanations.
- Do not calculate costs.
`
      },
      {
        role: "user",
        content: description,
      },
    ],
  });

  const usage = response.usage;

  const actualCost = calculateCost(
    usage?.prompt_tokens ?? estimatedInputTokens,
    usage?.completion_tokens ?? MAX_OUTPUT_TOKENS
  );

  dailySpend -= estimatedMaximumCost;
  dailySpend += actualCost;

  const content = response.choices[0]?.message.content;

  if (!content) {
    throw new Error("AI returned an empty response");
  }

  let parsedData: unknown;

  try {
    parsedData = JSON.parse(content);
  } catch {
    throw new Error("AI returned invalid JSON");
  }

  const validation = validateAIWorkloads(parsedData);

  if (!validation.success) {
    console.log(
      "AI Validation Errors:",
      validation.error.issues
    );

    throw new Error(
      validation.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(" | ")
    );
  }

  return validation.data;
}
