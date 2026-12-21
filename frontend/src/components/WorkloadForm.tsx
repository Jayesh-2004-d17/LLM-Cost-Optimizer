import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, RotateCcw, Sparkles } from 'lucide-react';
import {
  AI_EXTRACTED_DEMO_WORKLOADS,
  DEFAULT_WORKLOADS,
  WORKLOAD_STORAGE_KEY,
} from '../data/mockData';
import { MODELS_BY_PROVIDER } from '../data/models';
import { WorkloadItem } from '../types';
import WorkloadCard, { WorkloadFieldErrors } from './WorkloadCard';
import {
  optimizeCost,
  parseWorkloadDescription,
} from '../../services/api';

function createBlankWorkload(): WorkloadItem {
  return {
    id: `wl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    provider: 'OpenAI',
    model: MODELS_BY_PROVIDER.OpenAI[0].name,
    requestsPerMonth: 25000,
    avgInputTokens: 1200,
    avgOutputTokens: 300,
    taskType: 'Chat',
    qualityRequirement: 'Good Enough Is Fine',
    repeatedPrefixPercent: 40,
    batchWaitPercent: 20,
  };
}

function loadSavedWorkloads(): WorkloadItem[] {
  try {
    const raw = localStorage.getItem(WORKLOAD_STORAGE_KEY);
    if (!raw) return DEFAULT_WORKLOADS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to default sample workloads if localStorage cannot be read
  }
  return DEFAULT_WORKLOADS;
}

export default function WorkloadForm() {
  const navigate = useNavigate();
  const [workloads, setWorkloads] = useState<WorkloadItem[]>(() => loadSavedWorkloads());
  const [errorsById, setErrorsById] = useState<Record<string, WorkloadFieldErrors>>({});
  const [formBannerError, setFormBannerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

 // AI Intake state
  const [descriptionText, setDescriptionText] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [aiDemoResult, setAiDemoResult] = useState<WorkloadItem[] | null>(null);
  const [aiAppliedNotice, setAiAppliedNotice] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(WORKLOAD_STORAGE_KEY, JSON.stringify(workloads));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [workloads]);

  const handleUpdateWorkload = (id: string, updated: Partial<WorkloadItem>) => {
    setWorkloads((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
    if (errorsById[id]) {
      setErrorsById((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
    if (formBannerError) setFormBannerError('');
  };

  const handleAddWorkload = () => {
    setWorkloads((prev) => [...prev, createBlankWorkload()]);
  };

  const handleRemoveWorkload = (id: string) => {
    if (workloads.length <= 1) return;
    setWorkloads((prev) => prev.filter((item) => item.id !== id));
    setErrorsById((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleResetSample = () => {
    setWorkloads(DEFAULT_WORKLOADS);
    setErrorsById({});
    setFormBannerError('');
  };

  const validateAllWorkloads = (): boolean => {
    const nextErrors: Record<string, WorkloadFieldErrors> = {};
    let hasError = false;

    workloads.forEach((wl) => {
      const wlErrors: WorkloadFieldErrors = {};

      if (wl.requestsPerMonth === '' || Number(wl.requestsPerMonth) <= 0) {
        wlErrors.requestsPerMonth = 'Enter a monthly request count greater than 0.';
        hasError = true;
      }
      if (wl.avgInputTokens === '' || Number(wl.avgInputTokens) <= 0) {
        wlErrors.avgInputTokens = 'Enter average input tokens greater than 0.';
        hasError = true;
      }
      if (wl.avgOutputTokens === '' || Number(wl.avgOutputTokens) <= 0) {
        wlErrors.avgOutputTokens = 'Enter average output tokens greater than 0.';
        hasError = true;
      }
      if (wl.repeatedPrefixPercent < 0 || wl.repeatedPrefixPercent > 100) {
        wlErrors.repeatedPrefixPercent = 'Percentage must be between 0 and 100.';
        hasError = true;
      }
      if (wl.batchWaitPercent < 0 || wl.batchWaitPercent > 100) {
        wlErrors.batchWaitPercent = 'Percentage must be between 0 and 100.';
        hasError = true;
      }

      if (Object.keys(wlErrors).length > 0) {
        nextErrors[wl.id] = wlErrors;
      }
    });

    setErrorsById(nextErrors);
    return !hasError;
  };

const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!validateAllWorkloads()) {
    setFormBannerError(
      'Please fix the highlighted fields before calculating savings.'
    );
    return;
  }

  setFormBannerError('');
  setIsSubmitting(true);

  try {
    const result = await optimizeCost(workloads);

    localStorage.setItem(
      'OPTIMIZATION_RESULT',
      JSON.stringify(result.data)
    );

    navigate('/results');
  } catch (error) {
    setFormBannerError(
      error instanceof Error
        ? error.message
        : 'Optimization failed. Please try again.'
    );
  } finally {
    setIsSubmitting(false);
  }
};


const handleAnalyzeWithAI = async () => {
  setAiAppliedNotice(false);

  if (!descriptionText.trim()) {
    setDescriptionError('Please describe your workload first.');
    setAiDemoResult(null);
    return;
  }

  setDescriptionError('');
  setAiDemoResult(null);
  setIsAnalyzing(true);

  try {
    const result = await parseWorkloadDescription(descriptionText);

    const extractedWorkloads = result.data.workloads;

    const workloads: WorkloadItem[] = extractedWorkloads.map(
      (data, index) => {
        const providerModels =
          MODELS_BY_PROVIDER[
            data.provider as keyof typeof MODELS_BY_PROVIDER
          ] ?? [];

        if (providerModels.length === 0) {
          throw new Error(`No models found for provider: ${data.provider}`);
        }

        const selectedModel = providerModels.find(
          (item) => item.name === data.model
        );

        return {
          id: `wl-ai-${Date.now()}-${index}`,
          provider: data.provider,
          model: selectedModel?.name || providerModels[0].name,
          requestsPerMonth: data.requestsPerMonth ?? '',
          avgInputTokens: data.avgInputTokens ?? '',
          avgOutputTokens: data.avgOutputTokens ?? '',
          taskType: data.taskType,
          qualityRequirement: data.qualityRequirement,
          repeatedPrefixPercent: data.repeatedPrefixPercent ?? 0,
          batchWaitPercent: data.batchWaitPercent ?? 0,
        };
      }
    );

    setAiDemoResult(workloads);

  } catch (error) {
    setDescriptionError(
      error instanceof Error ? error.message : 'AI analysis failed.'
    );
  } finally {
    setIsAnalyzing(false);
  }
};


const handleApplyAiWorkloads = () => {
  if (!aiDemoResult || aiDemoResult.length === 0) return;

  const stamped = aiDemoResult.map((item, idx) => ({
    ...item,
    id: `wl-ai-${Date.now()}-${idx}`,
  }));

  setWorkloads(stamped);
  setErrorsById({});
  setFormBannerError('');
  setAiAppliedNotice(true);
  setAiDemoResult(null);
};

  return (
    <div className="space-y-10">
      <section
        aria-labelledby="describe-workload-heading"
        className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="describe-workload-heading" className="text-lg font-semibold text-slate-900">
              Describe Your Workload
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Optionally describe your traffic in plain English to preview a sample workload extraction.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDescriptionText(
                'We use GPT models for 40,000 customer support chats per month, with long system prompts and 200,000 nightly ticket classification requests.'
              );
              setDescriptionError('');
            }}
            className="self-start text-xs font-medium text-blue-700 hover:text-blue-800 hover:underline sm:self-center"
          >
            Fill Example Text
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="workload-description" className="sr-only">
            Describe Your Workload
          </label>
          <textarea
            id="workload-description"
            rows={3}
            value={descriptionText}
            onChange={(e) => {
              setDescriptionText(e.target.value);
              if (descriptionError) setDescriptionError('');
            }}
            placeholder="Example: We use GPT models for 40,000 customer support chats per month, with long system prompts and 200,000 nightly ticket classification requests."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {descriptionError && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {descriptionError}
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAnalyzeWithAI}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4 text-blue-600" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
          </button>
          <span className="text-xs text-slate-500">
            Real AI-powered workload extraction
          </span>
        </div>

        
        {aiDemoResult && (
          <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50/60 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  AI Extraction Preview ({aiDemoResult.length} Workloads Detected)
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Review the workloads extracted by AI before applying them.
                </p>
              </div>

              <button
                type="button"
                onClick={handleApplyAiWorkloads}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                Apply to Form Below
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {aiDemoResult.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-md border border-slate-200 bg-white p-3 text-xs text-slate-700"
                >
                  <p className="font-semibold text-slate-900">
                    {idx + 1}. {item.taskType} ({item.provider})
                  </p>

                  <p className="mt-1 font-mono tabular-nums text-slate-600">
                    {item.requestsPerMonth === ''
                      ? 'Unknown'
                      : Number(item.requestsPerMonth).toLocaleString()}{' '}
                    req/mo · {item.avgInputTokens === '' ? 'Unknown' : item.avgInputTokens} in /{' '}
                    {item.avgOutputTokens === '' ? 'Unknown' : item.avgOutputTokens} out tokens
                  </p>

                  <p className="mt-1 text-slate-500">
                    Prefix Cache: {item.repeatedPrefixPercent}% · Batchable: {item.batchWaitPercent}%
                  </p>

                  <p className="mt-1 text-slate-500">
                    Model: {item.model}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </section>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Configured Workloads ({workloads.length})
            </h2>
            <p className="text-sm text-slate-600">
              Changes are saved automatically in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleResetSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Data
            </button>
            <button
              type="button"
              onClick={handleAddWorkload}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-medium text-blue-700 hover:bg-blue-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Workload
            </button>
          </div>
        </div>

        {formBannerError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {formBannerError}
          </div>
        )}

        <div className="space-y-5">
          {workloads.map((workload, index) => (
            <WorkloadCard
              key={workload.id}
              workload={workload}
              index={index}
              canRemove={workloads.length > 1}
              errors={errorsById[workload.id]}
              onChange={handleUpdateWorkload}
              onRemove={handleRemoveWorkload}
            />
          ))}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleAddWorkload}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            <Plus className="h-4 w-4" />
            Add Another Workload
          </button>

          <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {isSubmitting ? 'Calculating...' : 'Calculate Savings'}
                <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
