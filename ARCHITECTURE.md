# LLM Cost Optimizer — Architecture

## 1. Overview

LLM Cost Optimizer is a web application designed to analyze Large Language Model API workloads and estimate potential cost savings using different optimization strategies.

The application follows a frontend-backend architecture with AI-powered workload extraction and deterministic cost calculations.

## 2. High-Level Architecture

```text
                  User
                    |
                    v
             React Frontend
                    |
          +---------+---------+
          |                   |
          v                   v
     Workload Form       AI Workload Input
          |                   |
          |                   v
          |              Express API
          |                   |
          |                   v
          |              Groq AI Service
          |                   |
          |                   v
          |              JSON Extraction
          |                   |
          |                   v
          |              Zod Validation
          |                   |
          +---------+---------+
                    |
                    v
             Workload Data
                    |
                    v
             Optimization API
                    |
                    v
             Cost Optimization
                    |
          +---------+---------+
          |         |         |
          v         v         v
        Pricing  Recommendation  Cost Engine
          |         |         |
          +---------+---------+
                    |
                    v
             Optimization Results
                    |
                    v
             Results Dashboard
```

## 3. Frontend Architecture

The frontend is developed using React, TypeScript, and Tailwind CSS.

Main responsibilities:

- Collect workload information from users.
- Extract workload details using the AI intake feature.
- Allow users to review and apply extracted workloads.
- Validate workload form inputs.
- Store form state using localStorage.
- Communicate with backend APIs.
- Display monthly costs, savings, recommendations, and charts.

Important modules:

- `components/` — Reusable UI components and workload forms.
- `pages/` — Landing page, workload input, results dashboard, and report pages.
- `types/` — TypeScript interfaces and types.
- `services/api.ts` — Backend API communication.

## 4. Backend Architecture

The backend uses Node.js, Express.js, and TypeScript.

Main modules:

| File | Responsibility |
|---|---|
| `server.ts` | Express server and API routes |
| `types.ts` | Workload and quality requirement types |
| `pricing.ts` | Demonstration model pricing configuration |
| `costEngine.ts` | Cost and savings calculations |
| `recommendation.ts` | Provider-aware model recommendation logic |
| `optimizer.ts` | Combines optimization strategies |
| `aiIntake.ts` | Zod schemas and AI response validation |
| `aiService.ts` | Groq API integration and workload extraction |

## 5. AI Workload Extraction

The application provides an AI-powered intake feature that converts plain-English workload descriptions into structured workload data.

Processing flow:

1. User enters a workload description.
2. Frontend sends the description to `POST /api/ai-intake`.
3. Backend validates the description.
4. Groq API processes the description using the configured model.
5. AI returns structured JSON containing workload information.
6. Zod validates the returned data.
7. Backend sends validated workload data to the frontend.
8. User reviews and applies the extracted workloads.

The AI intake supports multiple workloads in a single description.

The AI service is implemented in `aiService.ts`, while schema validation is handled by `aiIntake.ts`.

## 6. Cost Optimization Flow

The backend processes each workload through these stages:

1. Calculate the current workload cost.
2. Find an eligible model recommendation based on provider and quality requirement.
3. Calculate the recommended model cost.
4. Calculate potential model downgrade savings.
5. Estimate prompt caching savings.
6. Estimate batch processing savings.
7. Apply model routing savings when a cheaper model is available.
8. Apply the assumed committed capacity discount.
9. Return optimized cost and estimated savings.

Optimization assumptions are explicitly configured in the backend.

The recommendation engine currently uses a limited demonstration model dataset rather than live model benchmarks.

## 7. API Design

### GET `/api/health`

Checks whether the backend API is running.

### POST `/api/ai-intake`

Accepts a plain-English workload description.

Example request:

```json
{
  "description": "We use OpenAI for customer support with 100000 monthly requests."
}
```

Returns validated structured workload data, including a `workloads` array.

### POST `/api/optimize`

Accepts an array of workload objects.

Example request:

```json
{
  "workloads": [
    {
      "id": "workload-1",
      "provider": "OpenAI",
      "model": "GPT-4o (Flagship)",
      "requestsPerMonth": 1000,
      "avgInputTokens": 1000,
      "avgOutputTokens": 500,
      "taskType": "Chat",
      "qualityRequirement": "Good Enough Is Fine",
      "repeatedPrefixPercent": 0,
      "batchWaitPercent": 0
    }
  ]
}
```

Returns estimated current cost, optimized cost, individual optimization savings, and total savings.

## 8. Testing

Vitest is used for backend unit testing, while Supertest is used for API endpoint testing.

The automated test suite contains 16 tests across four test files.

Tests cover:

- Workload cost calculations.
- Batch and routing savings.
- Committed capacity savings.
- Prompt caching calculations.
- Invalid input handling.
- AI intake schema validation.
- Optimization savings without double counting.
- Routing savings when a cheaper model is unavailable.
- API health and workload validation.

## 9. Design Considerations

- Keep cost calculations separate from API route handling.
- Use reusable frontend components.
- Validate AI-generated data before using it.
- Keep optimization assumptions explicit.
- Prevent incorrect cross-provider model recommendations.
- Avoid double-counting optimization savings.
- Present savings as estimates rather than guaranteed results.
- Keep API credentials in backend environment variables.

## 10. Current Limitations

- Pricing configuration is a limited demonstration dataset.
- Model pricing is not automatically synchronized with provider pricing.
- Optimization discounts and routing assumptions are illustrative.
- Model recommendations are based on configured tiers and prices, not live quality benchmarks.
- Provider-aware recommendation support is limited to configured models.
- Prompt caching savings depend on provider eligibility and actual cache hits.
- External AI API integration requires a valid Groq API key.
- Lead capture, email delivery, rate limiting, and public report functionality require separate implementation and verification before being considered production-ready.