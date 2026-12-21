import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Layers, SlidersHorizontal } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import { SAMPLE_DEMO_REPORT } from '../data/mockData';

export default function Home() {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-blue-700">
                API Cost Analysis · Model Right-Sizing · Capacity Planning
              </p>
              <h1
                className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Optimize Your LLM API Costs
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Identify where your team is overpaying for frontier models. Map your monthly request
                volume, prompt lengths, and latency tolerance to explore lower-cost model tiers,
                prompt caching, and batch pricing opportunities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/workload"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Analyze My Costs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/results"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  View Sample Dashboard
                </Link>
              </div>
            </div>

            {/* Clean SaaS Sample Snapshot Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-xs font-semibold text-slate-800">
                    Sample Monthly Snapshot
                  </span>
                  <span className="text-xs text-slate-500">Demonstration Data</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-md border border-slate-200 bg-white p-3.5">
                    <p className="text-xs text-slate-500">Current Spend</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                      ${SAMPLE_DEMO_REPORT.currentMonthlySpend.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-white p-3.5">
                    <p className="text-xs text-slate-500">Optimized Spend</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums">
                      ${SAMPLE_DEMO_REPORT.optimizedMonthlySpend.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-xs">
                  {SAMPLE_DEMO_REPORT.workloads.map((row) => (
                    <div key={row.id} className="flex items-center justify-between gap-3">
                      <span className="truncate text-slate-700">{row.workloadLabel}</span>
                      <span className="font-mono font-medium text-slate-900 tabular-nums shrink-0">
                        -${row.monthlySavings.toLocaleString()}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built for Practical AI Spend Visibility
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Evaluate workload requirements across providers without guesswork.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Layers className="h-5 w-5" />}
            title="Model Cost Comparison"
            description="Compare flagship, mid-tier, and small models across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq / Together AI."
          />
          <FeatureCard
            icon={<SlidersHorizontal className="h-5 w-5" />}
            title="Smart Cost Optimization"
            description="Account for task type, quality thresholds, repeated system prompt prefixes, and requests that can wait 24 hours for batch pricing."
          />
          <FeatureCard
            icon={<BarChart3 className="h-5 w-5" />}
            title="Monthly Savings Analysis"
            description="Review workload-level breakdowns, optimization lever charts, and shareable summary reports for engineering and finance teams."
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Three straightforward steps from raw token traffic to a clear cost optimization plan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-slate-200 pt-5">
              <p className="font-mono text-xs font-semibold text-blue-700">01.</p>
              <h3 className="mt-2 text-base font-semibold text-slate-900">
                Enter Your Workloads
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Add one or more AI endpoints with your current provider, model tier, monthly
                requests, token averages, and latency constraints.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <p className="font-mono text-xs font-semibold text-blue-700">02.</p>
              <h3 className="mt-2 text-base font-semibold text-slate-900">
                Review Optimization Levers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Inspect demonstration recommendations across model right-sizing, prompt prefix
                caching, 24-hour batching, and smart routing.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <p className="font-mono text-xs font-semibold text-blue-700">03.</p>
              <h3 className="mt-2 text-base font-semibold text-slate-900">
                Save & Share Your Report
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Save a reference summary or copy a clean public report URL without exposing private
                company or contact details.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Ready to inspect your workload mix?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Configure your models in under two minutes with local browser persistence.
              </p>
            </div>
            <Link
              to="/workload"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:mt-0 shrink-0"
            >
              Calculate Savings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
