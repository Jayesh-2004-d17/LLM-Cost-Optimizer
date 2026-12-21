
import { useState } from "react";
import { parseWorkloadDescription } from "../../services/api";

export default function AIIntake() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [workload, setWorkload] = useState<unknown>(null);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    setWorkload(null);

    try {
      const result = await parseWorkloadDescription(description);
      setWorkload(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-8 rounded-xl border border-indigo-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        AI Workload Assistant
      </h2>

      <p className="mt-1 text-sm text-slate-600">
        Describe your LLM usage in plain English.
      </p>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Example: We use GPT-4o for 10000 monthly chat requests..."
        className="mt-4 min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-indigo-500"
      />

      <button
        onClick={handleGenerate}
        disabled={loading || !description.trim()}
        className="mt-3 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Workload"}
      </button>

      {error && (
        <p className="mt-3 text-sm text-red-600">{error}</p>
      )}

      {workload !== null && (
        <div className="mt-4 overflow-x-auto rounded-lg bg-slate-100 p-4">
            <pre className="whitespace-pre-wrap text-xs text-slate-800">
            {JSON.stringify(workload, null, 2)}
            </pre>
        </div>
        )}
    </div>
  );
}
