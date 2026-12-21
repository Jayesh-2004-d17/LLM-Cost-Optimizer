
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              LLM Cost Optimizer
            </p>
            <p className="mt-1 text-xs text-slate-500">
              AI-assisted platform for analyzing LLM API costs and optimization opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <Link to="/workload" className="hover:text-slate-900 transition-colors">
              Workload Input
            </Link>
            <Link to="/results" className="hover:text-slate-900 transition-colors">
              Results Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} LLM Cost Optimizer. All figures are illustrative estimates.
          </p>
          <p>
            AI-powered workload extraction · Backend cost optimization · No live billing integration
          </p>
        </div>
      </div>
    </footer>
  );
}
