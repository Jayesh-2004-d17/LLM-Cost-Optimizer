# LLM Cost Optimizer

A web-based application that analyzes Large Language Model (LLM) API workloads and estimates potential cost savings through model recommendations and optimization strategies.

## Features

- Multi-workload cost analysis.
- AI-powered workload extraction using Groq.
- Plain-English descriptions converted into structured workload data.
- Zod validation of AI-generated workloads.
- Provider-aware model recommendations.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Model routing optimization.
- Committed capacity discount estimation.
- Monthly and annual savings dashboard.
- Backend API integration.
- Automated unit and API testing.

## Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Recharts
- React Router

### Backend
- Node.js
- Express.js
- TypeScript
- Groq API
- OpenAI SDK (Groq-compatible API client)
- Zod

### Testing
- Vitest
- Supertest

## Project Structure

```text
llm-cost-optimizer/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   └── types/
│   └── services/
│       └── api.ts
├── backend/
│   ├── server.ts
│   ├── aiService.ts
│   ├── aiIntake.ts
│   ├── optimizer.ts
│   ├── costEngine.ts
│   ├── pricing.ts
│   ├── recommendation.ts
│   ├── types.ts
│   ├── costEngine.test.ts
│   ├── optimizer.test.ts
│   ├── aiIntake.test.ts
│   └── server.test.ts
├── .github/
│   └── workflows/
│       └── ci.yml
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── TESTS.md
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── PROMPTS.md
├── RETRO.md
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd llm-cost-optimizer
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
GROQ_API_KEY=your_groq_api_key
```

Get an API key from the Groq developer console.

**Important:** Never commit your actual API key to GitHub.

### 4. Start the backend

From the backend directory:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL shown by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | Health check |
| POST | `/api/optimize` | Optimize workload costs |
| POST | `/api/ai-intake` | Extract workloads using AI |

## Run Tests

From the backend directory:

```bash
npm test
```

The latest verified test suite contains 16 tests across four test files.

## Optimization Strategies

1. Model downgrade based on configured quality tiers.
2. Prompt caching savings estimation.
3. Batch processing savings estimation.
4. Model routing savings estimation.
5. Committed capacity discount assumption.

## Important Notes

- Optimization results are estimates based on configured demonstration pricing and assumptions.
- Model recommendations use a limited configured model dataset.
- Actual savings depend on provider pricing, workload characteristics, caching eligibility, and real usage.
- AI workload extraction requires a valid Groq API key.
- The application does not guarantee production-level savings or live provider pricing accuracy.