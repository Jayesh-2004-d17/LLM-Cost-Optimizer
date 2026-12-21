import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ExternalLink,
  Info,
  Share2,
} from 'lucide-react';
import CostComparison from '../components/CostComparison';
import SaveReportForm from '../components/SaveReportForm';
import SavingsChart from '../components/SavingsChart';
import SummaryCard from '../components/SummaryCard';
import { SAMPLE_DEMO_REPORT, WORKLOAD_STORAGE_KEY } from '../data/mockData';

export default function Results() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [savedWorkloadCount, setSavedWorkloadCount] = useState<number>(0);

    const [reportId] = useState<string>(() => {
    const existingId = localStorage.getItem('CURRENT_REPORT_ID');

    if (existingId) return existingId;

    const newId = `RPT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    localStorage.setItem('CURRENT_REPORT_ID', newId);

    return newId;
  });

  const [optimizationResult, setOptimizationResult] = useState<any>(() => {
  const saved = localStorage.getItem('OPTIMIZATION_RESULT');
  return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(WORKLOAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedWorkloadCount(parsed.length);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const report = optimizationResult
  ? {
      ...SAMPLE_DEMO_REPORT,
      reportId: reportId,
      currentMonthlySpend: optimizationResult.totalCurrentCost,
      optimizedMonthlySpend: optimizationResult.totalOptimizedCost,
      monthlySavings: optimizationResult.totalSavings,
      annualSavings: optimizationResult.totalSavings * 12,

      meterlineAdditionalMonthlySavings:
        optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.meterlineSavings,
          0
        ),

      meterlineEffectiveMonthlySpend:
        optimizationResult.totalOptimizedCost,

      workloads: optimizationResult.results.map((item: any) => ({
        id: item.workloadId,
        workloadLabel: item.model,
        currentModel: item.model,
        currentMonthlyCost: item.currentCost,
        recommendedModel: item.recommendedModel,
        optimizedCost: item.optimizedCost,
        monthlySavings: item.totalSavings,
        
        recommendationReason: [
          item.modelDowngradeSavings > 0
            ? `Downgraded to ${item.recommendedModel}`
            : null,
          item.cachingSavings > 0 ? 'Prompt caching' : null,
          item.batchSavings > 0 ? 'Batch processing' : null,
          item.routingSavings > 0 ? 'Model routing' : null,
          item.meterlineSavings > 0 ? 'Committed capacity' : null,
        ]
          .filter(Boolean)
          .join(', ') || 'No optimization applied.',

      })),

     
    savingsByStrategy: [
      {
        strategy: 'Model Downgrade',
        savings: optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.modelDowngradeSavings,
          0
        ),
      },
      {
        strategy: 'Prompt Caching',
        savings: optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.cachingSavings,
          0
        ),
      },
      {
        strategy: 'Batch Processing',
        savings: optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.batchSavings,
          0
        ),
      },
      {
        strategy: 'Model Routing',
        savings: optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.routingSavings,
          0
        ),
      },
      {
        strategy: 'Committed Capacity',
        savings: optimizationResult.results.reduce(
          (sum: number, item: any) => sum + item.meterlineSavings,
          0
        ),
      },
    ],

    topRecommendedModels: [],
    }
    : SAMPLE_DEMO_REPORT;

    useEffect(() => {
  if (!optimizationResult) return;

  fetch('https://llm-cost-optimizer-api-dqdx.onrender.com/api/reports', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      reportId: report.reportId,
      report,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Report save failed');
      }

      console.log('Public report saved successfully');
    })
    .catch((error) => {
      console.error('Public report save error:', error);
    });
}, [optimizationResult, reportId]);

  
  const sharePath = `/report/${report.reportId}`;

  const handleShareReport = async () => {
    const shareUrl = `${window.location.origin}${sharePath}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback for restricted clipboard environments
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 3000);
  };

  const scrollToSaveReport = () => {
    const el = document.getElementById('save-report-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Primary Dashboard Actions */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cost Optimization Results
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Report ID <span className="font-mono text-slate-800">{report.reportId}</span> ·{' '}
            {savedWorkloadCount > 0
              ? `${savedWorkloadCount} workload${savedWorkloadCount > 1 ? 's' : ''} saved in browser · `
              : ''}
            Backend-Calculated Estimate
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/workload"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Workload
          </Link>

          <button
            type="button"
            onClick={handleShareReport}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {copiedUrl ? (
              <>
                <Check className="h-4 w-4 text-blue-600" />
                Report URL Copied
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                Share Report
              </>
            )}
          </button>

          <button
            type="button"
            onClick={scrollToSaveReport}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            <Bookmark className="h-4 w-4" />
            Save Report
          </button>
        </div>
      </div>

      {/* Clear Demonstration Data Notice */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:w-full">
          <p>
            <span className="font-semibold text-slate-900">Demonstration Mode:</span> All costs,
            savings, and model benchmarks below use illustrative sample data and do not represent
            live provider pricing or guaranteed savings.
          </p>
          <Link
            to={sharePath}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
          >
            Preview Public Report
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Four Summary Cards */}
      <section aria-label="Monthly and annual spend summary">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            label="Current Monthly Spend"
            value={`$${report.currentMonthlySpend.toLocaleString()}`}
            caption="Sample baseline spend"
          />
          <SummaryCard
            label="Optimized Monthly Spend"
            value={`$${report.optimizedMonthlySpend.toLocaleString()}`}
            caption="Estimated after optimization"
          />
          <SummaryCard
            label="Monthly Savings"
            value={`$${report.monthlySavings.toLocaleString()}`}
            caption="71% illustrative reduction"
            highlight
          />
          <SummaryCard
            label="Annual Savings"
            value={`$${report.annualSavings.toLocaleString()}`}
            caption="Projected 12-month demo total"
            highlight
          />
        </div>
      </section>

      {/* Workload Breakdown Table */}
      <section
        aria-labelledby="workload-breakdown-heading"
        className="rounded-lg border border-slate-200 bg-white"
      >
        <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 id="workload-breakdown-heading" className="text-lg font-semibold text-slate-900">
            Workload Breakdown
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Actual workload cost breakdown calculated by the backend.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-5 py-3">Current Model</th>
                <th className="px-4 py-3 text-right">Current Monthly Cost</th>
                <th className="px-4 py-3">Recommended Model</th>
                <th className="px-4 py-3 text-right">Optimized Cost</th>
                <th className="px-4 py-3 text-right">Monthly Savings</th>
                <th className="px-5 py-3">Recommendation Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.workloads.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 align-top">
                    <div className="font-medium text-slate-900">{row.currentModel}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{row.workloadLabel}</div>
                  </td>
                  <td className="px-4 py-4 text-right align-top font-mono text-slate-800 tabular-nums">
                    ${row.currentMonthlyCost.toLocaleString()}
                  </td>
                  <td className="px-4 py-4 align-top font-medium text-blue-700">
                    {row.recommendedModel}
                  </td>
                  <td className="px-4 py-4 text-right align-top font-mono text-slate-800 tabular-nums">
                    ${row.optimizedCost.toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-right align-top font-mono font-semibold text-slate-900 tabular-nums">
                    ${row.monthlySavings.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 align-top text-slate-600 leading-relaxed max-w-xs">
                    {row.recommendationReason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recharts Bar Chart */}
      <SavingsChart data={report.savingsByStrategy} />

      {/* Top 3 Recommended Models - Coming Soon */}
      {report.topRecommendedModels.length > 0 && (
        <CostComparison models={report.topRecommendedModels} />
      )}

      {/* Meterline Committed Capacity Section */}
      <section
        aria-labelledby="meterline-capacity-heading"
        className="rounded-lg border border-slate-200 bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-blue-700">
              Committed Capacity Planning · Estimated
            </p>
            <h2
              id="meterline-capacity-heading"
              className="mt-1 text-lg font-semibold text-slate-900"
            >
              Meterline Committed Capacity ({report.meterlineDiscountPercent}% Assumed Discount)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              The current estimate applies an assumed 20% committed-capacity discount
              to the optimized baseline. Actual discounts depend on provider eligibility
              and negotiated pricing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-4">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Additional Savings</p>
              <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums">
                ${report.meterlineAdditionalMonthlySavings.toLocaleString()}/mo
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Effective Spend</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                ${report.meterlineEffectiveMonthlySpend.toLocaleString()}/mo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 4: Save Report Section */}
      <section id="save-report-section" aria-label="Save report form">
        <SaveReportForm reportId={report.reportId} />
      </section>
    </div>
  );
}
