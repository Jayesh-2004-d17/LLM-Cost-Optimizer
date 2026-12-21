# Project Retrospective — LLM Cost Optimizer

## 1. What Went Well

- Successfully developed a React and TypeScript frontend.
- Created a separate Express backend for optimization calculations.
- Connected the frontend and backend through REST API integration.
- Implemented a modular and deterministic cost engine.
- Added provider-aware model recommendations based on quality requirements and pricing.
- Implemented estimated savings for prompt caching, batch processing, routing, and committed capacity.
- Integrated Groq API for natural-language workload intake.
- Added Zod validation for AI-extracted workload data.
- Supported extraction of multiple workloads from a single description.
- Added automated tests using Vitest and Supertest, with 16 tests passing.
- Created documentation covering project architecture, setup, pricing assumptions, and testing.

## 2. Challenges Faced

### Frontend and Backend Integration

Connecting the React frontend with the Express backend required resolving API paths, request handling, and integration issues.

### Cost Calculation Logic

Combining different optimization strategies required careful calculation to avoid applying savings incorrectly or counting them twice.

### Testing Setup

Configuring Vitest and its dependencies required additional debugging before the test suite could run successfully.

### Model Recommendations

Comparing models required considering both input and output token pricing, provider compatibility, and quality requirements.

### AI Workload Extraction

Integrating the Groq API required designing structured prompts, handling JSON responses, and validating AI-generated data before using it in the application.

## 3. What Could Be Improved

- Integrate regularly updated official model pricing from providers.
- Expand the number of supported providers and models.
- Improve recommendations using real-world model quality benchmarks.
- Implement provider-specific prompt caching rules and eligibility checks.
- Improve optimization assumptions using workload-specific measurements.
- Add persistent report storage and lead capture.
- Implement public shareable reports with privacy protection.
- Add rate limiting and API usage controls.
- Add more comprehensive integration and edge-case tests.

## 4. Key Learnings

- Improved understanding of React and TypeScript application architecture.
- Learned how to design and integrate REST APIs.
- Practiced modular backend development using Node.js and Express.
- Understood token-based LLM API pricing and cost estimation.
- Learned how to integrate an LLM API for structured data extraction.
- Practiced schema validation using Zod.
- Learned how to write unit tests and API tests.
- Improved debugging and problem-solving skills.
- Understood the importance of documenting assumptions and limitations in cost estimation.

## 5. Conclusion

Building LLM Cost Optimizer provided practical experience in full-stack development, API integration, deterministic cost calculation, AI-powered workload extraction, and automated testing.

The current implementation provides a working foundation for analyzing LLM workloads and estimating potential cost savings. Further development can improve pricing accuracy, model recommendations, persistent reporting, and production readiness.