# LLM Pricing Sources

## 1. Overview

This document lists official provider pricing references researched for the LLM Cost Optimizer project.

All token prices are expressed in USD per 1 million tokens unless otherwise specified.

**Pricing research date:** December 19, 2026  
**Documentation review:** December 20, 2026

**Important:** The current application uses a limited set of historical demonstration prices. The provider links below are references for future pricing integration and do not indicate that all providers are currently supported by the calculation engine.

## 2. Official Provider Pricing Sources

| Provider | Official Pricing Documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral AI | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |

## 3. Pricing Information Considered

The project considers these pricing components:

- Input token pricing
- Output token pricing
- Cached input token pricing
- Batch processing discounts
- Model-specific pricing differences

Actual pricing may also depend on context length, service tier, cache writes, and other provider-specific features.

## 4. Pricing Calculation

The basic workload cost formula is:

**Input Cost**

(Input Tokens / 1,000,000) × Input Price

**Output Cost**

(Output Tokens / 1,000,000) × Output Price

**Total Monthly Cost**

(Input Cost per Request + Output Cost per Request) × Monthly Requests

This is a simplified token-based estimation formula. Additional provider-specific charges are not included.

## 5. Configured Demonstration Pricing

The current implementation uses a limited demonstration pricing dataset.

Configured OpenAI models:

- GPT-4o (Flagship)
- o3-mini (Mid-tier)
- GPT-4o mini (Small)

The backend also contains a Claude 3.7 Sonnet demonstration entry.

These values are historical demonstration values and should not be treated as verified current provider prices.

Other providers are included as research references but are not yet fully integrated into the calculation engine.

## 6. Optimization Assumptions

The current cost engine uses the following illustrative assumptions:

| Optimization | Assumption |
|---|---:|
| Batch processing discount | 50% |
| Easy requests eligible for routing | 70% |
| Cheaper model cost ratio | 40% |
| Meterline committed capacity discount | 20% |

These assumptions are project-level simulation parameters, not guaranteed discounts from every provider.

The committed capacity discount represents a hypothetical Meterline optimization lever, not an actual provider commitment or negotiated offer.

Provider-specific eligibility and discount stacking rules must be checked before production use.

## 7. Important Pricing Considerations

- Provider pricing can change over time.
- Different models have different input and output rates.
- Prompt caching eligibility and pricing vary by provider.
- Cache writes, cache reads, and cache storage may have separate charges.
- Batch processing eligibility and discounts vary by provider.
- Some providers do not allow caching and batch discounts to stack.
- Actual API costs may include additional features and usage charges.
- Model availability and pricing may differ across hosting providers.

## 8. Future Improvements

- Integrate regularly updated official model pricing.
- Add model-specific pricing metadata.
- Track pricing source URLs and verification dates.
- Support provider-specific caching and batch pricing.
- Implement provider-specific discount stacking rules.
- Add automated pricing update and validation workflows.

## 9. References

The official provider documentation listed above should be checked before updating the application's pricing dataset.

All displayed optimization results should remain clearly identified as estimates until pricing, model eligibility, and provider-specific optimization rules are verified.