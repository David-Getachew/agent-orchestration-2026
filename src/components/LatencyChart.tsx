import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import { Activity } from 'lucide-react';
import { STEPS, AGENT_META, AGENT_COL_MAP, type ChartPoint, type RunConfig } from '../data/steps';

interface Props {
  chartData: ChartPoint[];
  runConfig: RunConfig | null;
}

// ── Custom dark tooltip ───────────────────────────────────────────────────────

interface TooltipEntry {
  value?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  // Recharts v3 renamed the payload/label props; use loose types for compat
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: TooltipEntry[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value;
  return (
    <div
      className="rounded-lg px-3 py-2 text-[12px]"
      style={{
        background: '#1e293b',
        color: '#e2e8f0',
        fontFamily: "'Outfit', sans-serif",
        border: 'none',
      }}
    >
      <div className="font-semibold text-slate-400 mb-1">{label}</div>
      {val != null ? (
        <div>
          Latency: <span className="font-bold text-amber-400">{val}ms</span>
        </div>
      ) : (
        <div className="text-slate-500">Pending</div>
      )}
    </div>
  );
}

// ── Chart ─────────────────────────────────────────────────────────────────────

export function LatencyChart({ chartData, runConfig }: Props) {
  // Use actual chart data values (which already embed the randomized latencies).
  // Fill pending slots with undefined so the line only draws up to the last done step.
  const allPoints = STEPS.map((s, i) => ({
    name: `Step ${s.step}`,
    latency: i < chartData.length ? chartData[i].latency : undefined,
  }));

  // Y-axis ceiling: either from completed data or from run config latencies
  const maxKnown =
    runConfig
      ? Math.max(...runConfig.latencies) + 150
      : Math.max(...STEPS.map(s => s.latency_ms)) + 150;
  const maxY = chartData.length > 0
    ? Math.max(...chartData.map(d => d.latency)) + 150
    : maxKnown;

  const avgLatency =
    chartData.length > 0
      ? Math.round(chartData.reduce((acc, d) => acc + d.latency, 0) / chartData.length)
      : null;

  return (
    <div>
      {/* Sub-header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Activity size={14} color="#1e293b" strokeWidth={2} />
          <span className="text-[12px] font-bold text-slate-700 tracking-tight">
            Latency Profile
          </span>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
        {/* Stat header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">
              Execution Latency
            </div>
            <div className="text-[11px] text-slate-400 font-light mt-0.5">ms per step · live</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black tracking-tight" style={{ color: '#dc2626' }}>
              {avgLatency != null ? `${avgLatency}ms` : '—'}
            </div>
            <div className="text-[10px] text-slate-400 font-normal">avg latency</div>
          </div>
        </div>

        {/* Chart area */}
        <div style={{ height: 200, minHeight: 200, width: '100%' }}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={allPoints} margin={{ top: 4, right: 16, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                tick={{
                  fontSize: 11,
                  fill: '#94a3b8',
                  fontFamily: 'Outfit',
                  fontWeight: 400,
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, maxY]}
                tick={{
                  fontSize: 11,
                  fill: '#94a3b8',
                  fontFamily: 'Outfit',
                  fontWeight: 400,
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `${v}ms`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#f1f5f9', strokeWidth: 1 }} />
              <Line
                type="monotone"
                dataKey="latency"
                stroke="#dc2626"
                strokeWidth={2.5}
                dot={{ fill: '#dc2626', r: 4, strokeWidth: 0 }}
                activeDot={{ fill: '#f59e0b', r: 6, strokeWidth: 0 }}
                connectNulls={false}
                isAnimationActive
                animationDuration={600}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 mt-3 flex-wrap">
          {STEPS.map((s, i) => {
            const done = chartData.length > i;
            return (
              <div key={s.step} className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full transition-colors duration-400"
                  style={{ background: done ? '#dc2626' : '#e2e8f0' }}
                />
                <span
                  className="text-[11px] transition-colors duration-400"
                  style={{
                    color: done ? '#475569' : '#cbd5e1',
                    fontWeight: done ? 500 : 300,
                  }}
                >
                  {AGENT_META[AGENT_COL_MAP[s.agent]].name.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
