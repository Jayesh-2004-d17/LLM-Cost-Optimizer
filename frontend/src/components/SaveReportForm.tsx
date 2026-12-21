
import { FormEvent, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { MONTHLY_SPEND_OPTIONS, ROLE_OPTIONS } from '../data/mockData';

interface SaveReportFormProps {
  reportId: string;
}

export default function SaveReportForm({ reportId }: SaveReportFormProps) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [monthlySpend, setMonthlySpend] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await fetch('https://llm-cost-optimizer-api-dqdx.onrender.com/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          companyName,
          role,
          monthlySpend,
          reportId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save report');
      }

      setEmailSent(data.emailSent === true);
      setSubmitted(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          {emailSent ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          )}

          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Report Saved Successfully!
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              Your report has been saved for {email}.
              Report ID: <span className="font-mono">{reportId}</span>
            </p>

            {emailSent ? (
              <p className="mt-2 text-sm text-green-700">
                Report link has been sent to your email.
              </p>
            ) : (
              <p className="mt-2 text-sm text-amber-700">
                Your report is saved, but the email could not be sent. Please check the email service configuration.
              </p>
            )}

            <p className="mt-2 text-xs text-slate-500">
              Your contact details are not included in the public report.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Save Your Optimization Report
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Save a copy of your report and receive its link by email.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="save-email" className="block text-sm font-medium text-slate-800">
            Email *
          </label>
          <input
            id="save-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="save-company" className="block text-sm font-medium text-slate-800">
            Company Name (optional)
          </label>
          <input
            id="save-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Acme Labs"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="save-role" className="block text-sm font-medium text-slate-800">
            Role (optional)
          </label>
          <select
            id="save-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
          >
            <option value="">Select role</option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="save-spend" className="block text-sm font-medium text-slate-800">
            Monthly LLM Spend (optional)
          </label>
          <select
            id="save-spend"
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
          >
            <option value="">Select monthly spend range</option>
            {MONTHLY_SPEND_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {error && (
          <p className="sm:col-span-2 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="sm:col-span-2 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Saving...' : 'Save My Report'}
          </button>
        </div>
      </form>
    </div>
  );
}
