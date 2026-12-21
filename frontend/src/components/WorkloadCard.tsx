import { Trash2 } from 'lucide-react';
import {
  MODELS_BY_PROVIDER,
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  TASK_TYPES,
} from '../data/models';
import { ProviderName, QualityRequirement, TaskType, WorkloadItem } from '../types';

export interface WorkloadFieldErrors {
  requestsPerMonth?: string;
  avgInputTokens?: string;
  avgOutputTokens?: string;
  repeatedPrefixPercent?: string;
  batchWaitPercent?: string;
}

interface WorkloadCardProps {
  workload: WorkloadItem;
  index: number;
  canRemove: boolean;
  errors?: WorkloadFieldErrors;
  onChange: (id: string, updated: Partial<WorkloadItem>) => void;
  onRemove: (id: string) => void;
}

export default function WorkloadCard({
  workload,
  index,
  canRemove,
  errors,
  onChange,
  onRemove,
}: WorkloadCardProps) {
  const availableModels = MODELS_BY_PROVIDER[workload.provider] || [];

  const handleProviderChange = (newProvider: ProviderName) => {
    const firstModel = MODELS_BY_PROVIDER[newProvider][0]?.name ?? '';
    onChange(workload.id, {
      provider: newProvider,
      model: firstModel,
    });
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Workload {index + 1}
          </h3>
          <p className="text-xs text-slate-500">
            {workload.provider} · {workload.taskType}
          </p>
        </div>

        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(workload.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove Workload
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor={`provider-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Provider
          </label>
          <select
            id={`provider-${workload.id}`}
            value={workload.provider}
            onChange={(e) => handleProviderChange(e.target.value as ProviderName)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {PROVIDERS.map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`model-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Model
          </label>
          <select
            id={`model-${workload.id}`}
            value={workload.model}
            onChange={(e) => onChange(workload.id, { model: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {availableModels.map((model) => (
              <option key={model.id} value={model.name}>
                {model.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`task-type-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Task Type
          </label>
          <select
            id={`task-type-${workload.id}`}
            value={workload.taskType}
            onChange={(e) => onChange(workload.id, { taskType: e.target.value as TaskType })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {TASK_TYPES.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`requests-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Requests per Month
          </label>
          <input
            id={`requests-${workload.id}`}
            type="number"
            min={1}
            step={100}
            value={workload.requestsPerMonth}
            onChange={(e) =>
              onChange(workload.id, {
                requestsPerMonth: e.target.value === '' ? '' : Number(e.target.value),
              })
            }
            placeholder="40000"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors?.requestsPerMonth && (
            <p className="mt-1 text-xs text-red-600">{errors.requestsPerMonth}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`input-tokens-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Average Input Tokens
          </label>
          <input
            id={`input-tokens-${workload.id}`}
            type="number"
            min={1}
            step={50}
            value={workload.avgInputTokens}
            onChange={(e) =>
              onChange(workload.id, {
                avgInputTokens: e.target.value === '' ? '' : Number(e.target.value),
              })
            }
            placeholder="1500"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors?.avgInputTokens && (
            <p className="mt-1 text-xs text-red-600">{errors.avgInputTokens}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`output-tokens-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Average Output Tokens
          </label>
          <input
            id={`output-tokens-${workload.id}`}
            type="number"
            min={1}
            step={25}
            value={workload.avgOutputTokens}
            onChange={(e) =>
              onChange(workload.id, {
                avgOutputTokens: e.target.value === '' ? '' : Number(e.target.value),
              })
            }
            placeholder="400"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {errors?.avgOutputTokens && (
            <p className="mt-1 text-xs text-red-600">{errors.avgOutputTokens}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`quality-${workload.id}`}
            className="block text-sm font-medium text-slate-800"
          >
            Quality Requirement
          </label>
          <select
            id={`quality-${workload.id}`}
            value={workload.qualityRequirement}
            onChange={(e) =>
              onChange(workload.id, {
                qualityRequirement: e.target.value as QualityRequirement,
              })
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {QUALITY_REQUIREMENTS.map((req) => (
              <option key={req} value={req}>
                {req}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor={`prefix-${workload.id}`}
              className="block text-sm font-medium text-slate-800"
            >
              Repeated Input Prefix
            </label>
            <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
              {workload.repeatedPrefixPercent}%
            </span>
          </div>
          <input
            id={`prefix-${workload.id}`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={workload.repeatedPrefixPercent}
            onChange={(e) =>
              onChange(workload.id, {
                repeatedPrefixPercent: Number(e.target.value),
              })
            }
            className="mt-3 w-full accent-blue-600 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          {errors?.repeatedPrefixPercent && (
            <p className="mt-1 text-xs text-red-600">{errors.repeatedPrefixPercent}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor={`batch-${workload.id}`}
              className="block text-sm font-medium text-slate-800"
            >
              Requests Can Wait 24h
            </label>
            <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
              {workload.batchWaitPercent}%
            </span>
          </div>
          <input
            id={`batch-${workload.id}`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={workload.batchWaitPercent}
            onChange={(e) =>
              onChange(workload.id, {
                batchWaitPercent: Number(e.target.value),
              })
            }
            className="mt-3 w-full accent-blue-600 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          {errors?.batchWaitPercent && (
            <p className="mt-1 text-xs text-red-600">{errors.batchWaitPercent}</p>
          )}
        </div>
      </div>
    </div>
  );
}
