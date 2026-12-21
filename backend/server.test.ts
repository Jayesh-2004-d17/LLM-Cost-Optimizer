import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./server";

describe("Backend API Tests", () => {
  it("returns 400 when workloads array is empty", async () => {
    const response = await request(app)
      .post("/api/optimize")
      .send({ workloads: [] });

    expect(response.status).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.message).toBe(
      "At least one workload is required"
    );
  });

  it("returns success for health check", async () => {
  const response = await request(app).get("/api/health");

  expect(response.status).toBe(200);

  expect(response.body.success).toBe(true);

  expect(response.body.message).toBe(
    "Backend API is working!"
  );
  });

  it("returns optimization results for valid workloads", async () => {
  const response = await request(app)
    .post("/api/optimize")
    .send({
      workloads: [
        {
          id: "test-1",
          provider: "OpenAI",
          model: "GPT-4o (Flagship)",
          requestsPerMonth: 1000,
          avgInputTokens: 1000,
          avgOutputTokens: 500,
          taskType: "Chat",
          qualityRequirement: "Good Enough Is Fine",
          repeatedPrefixPercent: 0,
          batchWaitPercent: 0,
        },
      ],
    });

  expect(response.status).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.data).toBeDefined();
  expect(response.body.data.results).toHaveLength(1);
  });

  
});