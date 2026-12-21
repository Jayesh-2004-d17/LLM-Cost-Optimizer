interface SummaryCardProps {
  label: string;
  value: string;
  caption: string;
  highlight?: boolean;
}

export default function SummaryCard({
  label,
  value,
  caption,
  highlight = false,
}: SummaryCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p
        className={`mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
          highlight ? 'text-blue-700' : 'text-slate-900'
        }`}
      >
        {value}
      </p>
      <p className="mt-2 text-xs text-slate-500">{caption}</p>
    </div>
  );
}
