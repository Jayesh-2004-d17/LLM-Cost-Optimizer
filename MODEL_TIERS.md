# LLM Model Tiers

## 1. Overview

LLM Cost Optimizer groups language models into three conceptual tiers based on their expected capabilities and cost.

These tiers help determine suitable model recommendations based on workload quality requirements.

Tier classification is a simplified project assumption and does not represent an official provider classification.

## 2. Model Categories

### Flagship Models

- Designed for demanding and complex tasks.
- Suitable when high reasoning and output quality are important.
- Generally have higher token costs.

Configured demonstration model:
- GPT-4o (OpenAI)
- Claude 3.7 Sonnet (Anthropic)

### Mid-tier Models

- Designed to balance performance and cost.
- Suitable for general-purpose tasks and many business workloads.
- Generally cost less than flagship models.

Configured demonstration model:
- o3-mini (OpenAI)

### Small Models

- Designed for simpler tasks and cost efficiency.
- Suitable for classification, extraction, and straightforward requests.
- Generally have lower token costs.

Configured demonstration model:
- GPT-4o mini (OpenAI)

## 3. Quality Requirements

The application currently supports three quality requirements.

| Quality Requirement | Allowed Model Tiers |
|---|---|
| Must Stay Frontier | Flagship |
| Good Enough Is Fine | Flagship, Mid-tier |
| Cheapest That Works | Flagship, Mid-tier, Small |

These requirements control which model tiers are eligible for recommendation.

## 4. Recommendation Logic

The recommendation engine:

1. Reads the workload's provider and quality requirement.
2. Filters models based on the selected provider.
3. Filters eligible models based on the allowed tiers.
4. Estimates model cost using input and output token prices.
5. Compares eligible alternatives with the current model.
6. Recommends a cheaper eligible model when available.
7. Keeps the current model when no cheaper eligible alternative is found.

The recommendation engine does not automatically switch between providers.

## 5. Current Configured Model Coverage

| Provider | Configured Models |
|---|---|
| OpenAI | GPT-4o, o3-mini, GPT-4o mini |
| Anthropic | Claude 3.7 Sonnet |
| Google Gemini | Not yet configured |
| Mistral AI | Not yet configured |
| DeepSeek | Not yet configured |
| Groq / Together AI | Not yet configured |

The configured prices are demonstration values and are not verified live provider prices.

## 6. Important Considerations

- Tier classification is a simplified project assumption.
- Model tier does not guarantee actual task quality.
- Recommendations are based on configured prices and quality requirements.
- Real model performance should be evaluated using task-specific benchmarks.
- Model availability and pricing can change.
- A provider may not have a cheaper configured alternative for every workload.

## 7. Current Implementation Limitations

- The recommendation engine currently supports a limited OpenAI and Anthropic demonstration model list.
- Other providers are not yet fully included in model recommendation logic.
- Recommendations do not use live benchmark scores.
- Quality suitability is inferred from the selected tier rather than verified through actual model evaluation.
- Pricing data is not automatically synchronized with provider pricing pages.

## 8. Future Improvements

- Add models from all supported providers.
- Maintain provider-specific model tiers.
- Include benchmark-based quality scores.
- Add task-specific model suitability.
- Refresh model pricing and availability regularly.
- Validate recommendations against real workload performance.