import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Copy } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';

export default function PublicReport() {
  const { reportId } = useParams<{ reportId: string }>();
const [copied, setCopied] = useState(false);
const [report, setReport] = useState<any>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
  if (!reportId) {
    setError('Invalid report ID');
    setLoading(false);
    return;
  }

  fetch(`https://llm-cost-optimizer-api-dqdx.onrender.com/api/reports/${reportId}`)
    .then(async (response) => {
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Report not found');
      }

      setReport(result.data);
    })
    .catch((err) => {
      setError(err.message || 'Unable to load report');
    })
    .finally(() => {
      setLoading(false);
    });
}, [reportId]);

if (loading) {
  return <div className="p-10 text-center">Loading public report...</div>;
}

if (error || !report) {
  return (
    <div className="p-10 text-center">
      <h2 className="text-xl font-bold">Report Not Found</h2>
      <p className="mt-2 text-slate-600">{error}</p>
      <Link to="/workload" className="mt-4 inline-block text-blue-600">
        Create a new report
      </Link>
    </div>
  );
}

const displayReportId = reportId;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Public Report Header (No Email or Company Name Shown) */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Shareable Optimization Report
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Report <span className="font-mono">{displayReportId}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Public summary view. Private contact and organization details are omitted.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-blue-600" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Public Link
              </>
            )}
          </button>

          <Link
            to="/workload"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            Run Your Own Estimate
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Key Spend & Savings Metrics */}
      <section aria-label="Public report metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            label="Current Monthly Spend"
            value={`$${report.currentMonthlySpend.toLocaleString()}`}
            caption="Current estimated monthly cost"
          />
          <SummaryCard
            label="Optimized Monthly Spend"
            value={`$${report.optimizedMonthlySpend.toLocaleString()}`}
            caption="Estimated monthly cost after optimization"
          />
          <SummaryCard
            label="Monthly Savings"
            value={`$${report.monthlySavings.toLocaleString()}`}
            caption="Estimated monthly reduction"
            highlight
          />
          <SummaryCard
            label="Annual Savings"
            value={`$${report.annualSavings.toLocaleString()}`}
            caption="Estimated 12-month impact"
            highlight
          />
        </div>
      </section>

      {/* Model Recommendations */}
      <section
        aria-labelledby="public-recommendations-heading"
        className="rounded-lg border border-slate-200 bg-white"
      >
        <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 id="public-recommendations-heading" className="text-lg font-semibold text-slate-900">
            Model Recommendations
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Recommended model transitions and optimization rationale for each workload.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {report.workloads.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-slate-900">
                  {item.currentModel} <span className="text-slate-400">→</span>{' '}
                  <span className="text-blue-700">{item.recommendedModel}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">{item.recommendationReason}</p>
              </div>
              <div className="flex items-center gap-6 text-right shrink-0">
                <div>
                  <p className="text-xs text-slate-500">Current</p>
                  <p className="font-mono text-sm text-slate-800 tabular-nums">
                    ${item.currentMonthlyCost.toLocaleString()}/mo
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Optimized</p>
                  <p className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                    ${item.optimizedCost.toLocaleString()}/mo
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top 3 Model Alternatives */}
      {report.topRecommendedModels?.length > 0 && (
  <section aria-labelledby="public-top-models-heading">
    <h2
      id="public-top-models-heading"
      className="mb-3 text-lg font-semibold text-slate-900"
    >
      Top Recommended Alternatives
    </h2>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {report.topRecommendedModels.map((model: any) => (
        <div
          key={model.name}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <p className="text-xs text-slate-500">{model.provider}</p>
          <h3 className="mt-1 text-base font-semibold text-slate-900">
            {model.name}
          </h3>
          <p className="mt-2 font-mono text-xs text-slate-700">
            {model.price}
          </p>
          <p className="mt-2 text-xs font-medium text-slate-800">
            {model.qualityTier}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {model.tradeOff}
          </p>
        </div>
      ))}
    </div>
  </section>
)}
    </div>
  );
}
