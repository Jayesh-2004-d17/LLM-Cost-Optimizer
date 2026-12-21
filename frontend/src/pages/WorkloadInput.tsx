
import WorkloadForm from "../components/WorkloadForm";
import AIIntake from "../components/AIIntake";

export default function WorkloadInput() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Workload Configuration
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Add your current LLM workloads below or describe them in plain language.
        </p>
      </div>

      <AIIntake />
      <WorkloadForm />
    </div>
  );
}
