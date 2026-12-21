
import { describe, it, expect } from "vitest";
import { validateAIWorkload } from "./aiIntake";

describe("AI Intake Validation Tests", () => {
  it("accepts valid AI-generated workload data", () => {
    const data = {
      id: "ai-test-1",
      provider: "OpenAI",
      model: "GPT-4o (Flagship)",
      requestsPerMonth: 1000,
      avgInputTokens: 2000,
      avgOutputTokens: 500,
      taskType: "Chat",
      qualityRequirement: "Good Enough Is Fine",
      repeatedPrefixPercent: 50,
      batchWaitPercent: 25,
      inferredFields: ["taskType"],
    };

    const result = validateAIWorkload(data);

    expect(result.success).toBe(true);
  });

  it("rejects invalid AI-generated workload data", () => {
    const data = {
      id: "ai-test-2",
      provider: "Invalid Provider",
      model: "GPT-4o",
      requestsPerMonth: -100,
      avgInputTokens: 2000,
      avgOutputTokens: 500,
      taskType: "Chat",
      qualityRequirement: "Good Enough Is Fine",
      repeatedPrefixPercent: 150,
      batchWaitPercent: 25,
    };

    const result = validateAIWorkload(data);

    expect(result.success).toBe(false);
  });
});
