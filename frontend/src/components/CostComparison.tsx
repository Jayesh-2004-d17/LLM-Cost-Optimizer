import { RecommendedModelCard } from '../types';

interface CostComparisonProps {
  models: RecommendedModelCard[];
}

export default function CostComparison({ models }: CostComparisonProps) {
  return (
    <section aria-labelledby="recommended-models-heading">
      <div className="mb-4">
        <h2 id="recommended-models-heading" className="text-lg font-semibold text-slate-900">
          Top 3 Recommended Models
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Illustrative model alternatives balancing monthly API cost against task quality requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {models.map((model, index) => (
          <article
            key={model.name}
            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>Option 0{index + 1} · {model.provider}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900">{model.name}</h3>

              <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Sample Price</dt>
                  <dd className="mt-0.5 font-mono text-xs font-medium text-slate-900 tabular-nums">
                    {model.price}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Quality Tier</dt>
                  <dd className="mt-0.5 font-medium text-slate-800">{model.qualityTier}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Trade-off</dt>
                  <dd className="mt-0.5 text-slate-600 leading-relaxed">{model.tradeOff}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
