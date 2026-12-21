# AI Prompts — LLM Cost Optimizer

## 1. Purpose

This document describes the prompt used for natural-language workload intake in LLM Cost Optimizer.

The goal is to convert a user's plain-English description of one or more LLM API workloads into structured JSON.

The application uses the Groq API with an OpenAI-compatible client to extract workload information.

## 2. System Prompt

The following prompt describes the extraction instructions used by the AI service.

```text
You are an LLM workload analysis assistant.

Your task is to convert the user's description of their
LLM API workloads into structured JSON.

Return one JSON object containing a "workloads" array.

Each workload must contain:

- provider
- model
- requestsPerMonth
- avgInputTokens
- avgOutputTokens
- taskType
- qualityRequirement
- repeatedPrefixPercent
- batchWaitPercent
- inferredFields

Rules:

1. Return valid JSON only.
2. Do not invent missing numerical information.
3. Use null for unknown model or numerical values.
4. Mark inferred values in the inferredFields array.
5. Do not calculate costs.
6. Do not recommend models.
7. Use only the allowed provider, task type,
   and quality requirement values.
8. Create a separate array item for each distinct workload.
9. Do not include Markdown or explanatory text.
10. Follow the provided JSON schema.
```

## 3. Allowed Values

### Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq / Together AI

### Task Types

- Chat
- Classification / Extraction
- Summarization
- Code Generation
- RAG / Q&A
- Agentic / Multi-step

### Quality Requirements

- Must Stay Frontier
- Good Enough Is Fine
- Cheapest That Works

## 4. Example User Input

```text
We use GPT-4o for customer support.

We process around 50,000 requests monthly.
Average input is 2,000 tokens and output is 500 tokens.

We can accept a cheaper model if quality remains good.
```

## 5. Expected Structured Output

```json
{
  "workloads": [
    {
      "provider": "OpenAI",
      "model": "GPT-4o (Flagship)",
      "requestsPerMonth": 50000,
      "avgInputTokens": 2000,
      "avgOutputTokens": 500,
      "taskType": "Chat",
      "qualityRequirement": "Good Enough Is Fine",
      "repeatedPrefixPercent": null,
      "batchWaitPercent": null,
      "inferredFields": [
        "taskType",
        "qualityRequirement"
      ]
    }
  ]
}
```

The example demonstrates the expected structure. Actual AI responses are validated before being accepted by the application.

## 6. Validation Rules

The backend uses Zod to validate AI-generated workload data.

- Provider must match a supported provider.
- Model must be a string or null.
- Request count must be a positive number or null.
- Input and output token counts must be positive numbers or null.
- Percentages must be between 0 and 100, or null.
- Task type must match an allowed value.
- Quality requirement must match an allowed value.
- The response must contain at least one workload.
- Inferred fields must be provided as an array of strings.

Invalid AI-generated data is rejected before it reaches the frontend.

## 7. User Review and Application Flow

1. User enters a natural-language workload description.
2. Frontend sends the description to the backend.
3. Backend validates the input and calls the Groq API.
4. AI extracts structured workload information.
5. Zod validates the generated JSON.
6. Frontend displays the extracted workloads for review.
7. User can apply the extracted workloads to the manual workload form.
8. User can review and edit workload details before calculating savings.

## 8. Fallback

Manual workload entry remains available if:

- AI parsing fails.
- The Groq API key is missing.
- The AI returns invalid JSON.
- The generated data fails schema validation.
- The AI service returns an error.

The cost engine does not depend on AI availability. Users can still perform optimization through manual workload input.

## 9. Current Implementation

- Groq API integration using the OpenAI-compatible SDK.
- Structured JSON response generation.
- Zod schema validation.
- Support for multiple workloads in one description.
- Frontend AI extraction preview.
- Apply extracted workloads to the manual form.
- Error handling for invalid or unavailable AI responses.

## 10. Limitations and Future Improvements

- AI extraction accuracy depends on the quality of the user's description.
- Missing numerical values require user input or review.
- Inferred fields are returned by the backend but are not yet individually highlighted in the frontend.
- Automated tests currently validate the schema rather than making live Groq API calls.
- Future improvements can include more detailed inferred-field indicators, improved prompt examples, and mocked AI response integration tests.