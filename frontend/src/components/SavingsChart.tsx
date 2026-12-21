import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { SavingsBreakdownPoint } from '../types';

interface SavingsChartProps {
  data: SavingsBreakdownPoint[];
}

export default function SavingsChart({ data }: SavingsChartProps) {
  return (
    <section
      aria-labelledby="savings-chart-heading"
      className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-6">
        <h2 id="savings-chart-heading" className="text-lg font-semibold text-slate-900">
          Monthly Savings by Optimization Lever
        </h2>
        <p className="mt-1 text-sm text-slate-600">
           Estimated savings from batch processing, model routing, and committed capacity.
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="strategy"
              tick={{ fill: '#475569', fontSize: 12 }}
              axisLine={{ stroke: '#CBD5E1' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#475569', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              cursor={{ fill: '#F1F5F9' }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '13px',
                color: '#0F172A',
              }}
              formatter={(value) => [
                `$${Number(value ?? 0).toLocaleString()} / mo`,
                'Estimated Savings',
              ]}
            />
            <Bar
              dataKey="savings"
              fill="#2563EB"
              radius={[4, 4, 0, 0]}
              maxBarSize={64}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
