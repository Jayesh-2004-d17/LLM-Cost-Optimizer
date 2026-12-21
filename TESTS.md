# Testing Documentation — LLM Cost Optimizer

## 1. Testing Frameworks

- **Vitest:** Unit testing for backend calculation, optimization, and validation logic.
- **Supertest:** HTTP API endpoint testing.

## 2. Running Tests

Navigate to the backend directory:

```bash
cd backend
```

Run all automated tests:

```bash
npm test
```

## 3. Cost Engine Tests

The following calculations and validations are covered:

| Test | Expected Behaviour |
|---|---|
| Current workload cost | Calculates input and output token costs |
| Batch processing | Calculates eligible batch savings |
| Model routing | Calculates routing savings |
| Committed capacity | Applies the configured 20% discount |
| Prompt caching | Calculates savings for eligible workloads |
| Minimum cache prefix | Returns zero below the configured threshold |
| Unsupported caching | Returns zero when caching is unsupported |
| Negative cost validation | Rejects invalid negative cost |
| Invalid batch percentage | Rejects percentages above 100 |

**Total: 9 tests**

## 4. Optimizer Tests

- Verifies optimization savings are not double-counted.
- Checks the final optimized cost against individual savings.
- Verifies routing savings are zero when no cheaper model is available.

**Total: 2 tests**

## 5. API Tests

| Endpoint | Test Scenario | Expected Status |
|---|---|---|
| `GET /api/health` | Health check | 200 |
| `POST /api/optimize` | Empty workload array | 400 |
| `POST /api/optimize` | Valid workload | 200 |

**Total: 3 tests**

## 6. AI Intake Validation Tests

- Accepts valid AI-generated workload data.
- Rejects invalid AI-generated workload data.

**Total: 2 tests**

## 7. Test Results

Latest verified automated test suite:

| Test File | Tests Passed |
|---|---:|
| costEngine.test.ts | 9 |
| optimizer.test.ts | 2 |
| server.test.ts | 3 |
| aiIntake.test.ts | 2 |
| **Total** | **16** |

**Latest verified result: 16 tests passed across 4 test files.**

## 8. Limitations

- Tests use configured demonstration pricing.
- Live provider pricing is not tested.
- Real-world cache hit rates and model quality are not benchmarked.
- External Groq API responses are not covered by automated integration tests.
- Frontend component and end-to-end tests are not yet implemented.

## 9. Future Testing Improvements

- Add tests for malformed workload objects.
- Add provider-specific pricing tests.
- Add AI response normalization and validation tests.
- Add rate-limit and API spend-limit tests.
- Add frontend component and integration tests.
- Add external LLM API integration tests using mocked responses.