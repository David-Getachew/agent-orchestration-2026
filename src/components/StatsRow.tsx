import { Database, Layers, Activity, Zap } from 'lucide-react';
import type { ChartPoint, SimPhase, RunConfig } from '../data/steps';

interface Props {
  chartData: ChartPoint[];
  stepsDone: number[];
  phase: SimPhase;
  runConfig: RunConfig | null;
}

export function StatsRow({ chartData, stepsDone, runConfig }: Props) {
  // Token count: use run-specific value once step 2 is done
  const tokensValue = (() => {
    if (!runConfig || !stepsDone.includes(2)) return stepsDone.length > 0 ? '…' : '—';
    return runConfig.tokensExtracted.toLocaleString();
  })();

  const avgLatency =
    chartData.length > 0
      ? Math.round(chartData.reduce((a, b) => a + b.latency, 0) / chartData.length)
      : 0;

  const totalLatency = chartData.reduce((a, b) => a + b.latency, 0);

  const stats = [
    {
      label: 'Tokens Processed',
      value: tokensValue,
      icon: <Database size={14} color="#f97316" />,
      delay: 0,
    },
    {
      label: 'Steps Completed',
      value: `${stepsDone.length} / 4`,
      icon: <Layers size={14} color="#dc2626" />,
      delay: 60,
    },
    {
      label: 'Avg Latency',
      value: avgLatency > 0 ? `${avgLatency}ms` : '—',
      icon: <Activity size={14} color="#f59e0b" />,
      delay: 120,
    },
    {
      label: 'Total Runtime',
      value: totalLatency > 0 ? `${totalLatency}ms` : '—',
      icon: <Zap size={14} color="#22c55e" />,
      delay: 180,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s, i) => (
        <div
          key={i}
          className="fade-up bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-center"
          style={{ animationDelay: `${s.delay}ms` }}
        >
          <div className="flex items-center justify-center gap-1.5 mb-2">
            {s.icon}
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {s.label}
            </span>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight leading-none">
            {s.value}
          </div>
        </div>
      ))}
    </div>
  );
}
