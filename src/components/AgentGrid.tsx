import { useState } from 'react';
import { Cpu, Globe, Terminal, Check } from 'lucide-react';
import { AGENT_META, AGENT_COL_MAP, STEPS, type AgentMeta, type SimPhase } from '../data/steps';

// ── Icon resolver ─────────────────────────────────────────────────────────────

function AgentIcon({ name, size, color }: { name: AgentMeta['icon']; size: number; color: string }) {
  const props = { size, color, strokeWidth: 1.8 };
  if (name === 'Cpu') return <Cpu {...props} />;
  if (name === 'Globe') return <Globe {...props} />;
  return <Terminal {...props} />;
}

// ── Single agent card ─────────────────────────────────────────────────────────

interface CardProps {
  meta: AgentMeta;
  colIdx: number;
  isActive: boolean;
  isCompleted: boolean;
  stepsDone: number[];
}

function AgentCard({ meta, colIdx, isActive, isCompleted, stepsDone }: CardProps) {
  const [hovered, setHovered] = useState(false);

  // Steps belonging to this column
  const mySteps = STEPS.filter(s => AGENT_COL_MAP[s.agent] === colIdx);

  const borderColor = isActive
    ? '#fed7aa'
    : isCompleted
    ? '#bbf7d0'
    : '#e2e8f0';

  return (
    <div
      className="relative rounded-xl bg-white border overflow-hidden transition-transform duration-300"
      style={{
        borderColor,
        transform: isActive ? 'scale(1.04)' : 'scale(1)',
        ...(isActive && { boxShadow: '0 4px 24px rgba(249,115,22,0.12)' }),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Fiery top border strip — active only */}
      {(isActive || isCompleted) && (
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{
            background: isActive
              ? 'linear-gradient(to right, #f97316, #dc2626)'
              : 'linear-gradient(to right, #22c55e, #16a34a)',
          }}
        />
      )}

      {/* Hover tooltip */}
      {hovered && (
        <div
          className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 z-50 w-56 rounded-lg p-3 text-[12px] leading-relaxed"
          style={{
            background: '#1e293b',
            color: '#e2e8f0',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 300,
            pointerEvents: 'none',
          }}
        >
          <div className="font-bold text-white mb-1">{meta.name}</div>
          <div>
            Model: <span style={{ color: '#f97316' }}>{meta.model}</span>
          </div>
          <div>
            Context: <span className="text-slate-400">{meta.context}</span>
          </div>
          <div>
            Tools: <span className="text-slate-400">{meta.tools}</span>
          </div>
          <div className="mt-2 text-slate-500 text-[11px]">{meta.desc}</div>
          {/* Caret */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
            style={{
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid #1e293b',
            }}
          />
        </div>
      )}

      <div className="p-5 pt-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 flex-shrink-0"
            style={{
              background: isActive ? '#fff7ed' : '#f8fafc',
              borderColor: isActive ? '#fed7aa' : '#e2e8f0',
            }}
          >
            <AgentIcon
              name={meta.icon}
              size={20}
              color={isActive ? '#f97316' : '#64748b'}
            />
          </div>

          {/* Status badge */}
          {isActive && (
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full px-2.5 py-0.5"
              style={{ color: '#c2410c', background: '#fff7ed', border: '1px solid #fed7aa' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block"
                style={{ animation: 'cursor-blink 1s step-end infinite' }}
              />
              Active
            </span>
          )}
          {isCompleted && !isActive && (
            <span
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest rounded-full px-2.5 py-0.5"
              style={{ color: '#15803d', background: '#f0fdf4', border: '1px solid #bbf7d0' }}
            >
              <Check size={10} color="#15803d" strokeWidth={2.5} />
              Done
            </span>
          )}
        </div>

        {/* Name + role */}
        <div className="font-black text-[15px] text-slate-900 tracking-tight mb-0.5">
          {meta.name}
        </div>
        <div className="text-[12px] text-slate-400 font-normal mb-4">{meta.role}</div>

        <div className="h-px bg-slate-100 mb-3" />

        {/* Step indicators */}
        <div className="space-y-2">
          {mySteps.map(s => {
            const done = stepsDone.includes(s.step);
            return (
              <div
                key={s.step}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 border transition-all duration-300"
                style={{
                  background: done ? '#f0fdf4' : '#f8fafc',
                  borderColor: done ? '#bbf7d0' : '#f1f5f9',
                }}
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ background: done ? '#22c55e' : '#e2e8f0' }}
                >
                  {done ? (
                    <Check size={10} color="white" strokeWidth={2.5} />
                  ) : (
                    <span className="text-[9px] font-bold text-slate-400">{s.step}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-slate-600 truncate tracking-tight">
                    Step {s.step}
                  </div>
                  {done && (
                    <div className="text-[10px] text-slate-400 font-light">{s.latency_ms}ms</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Model chip */}
        <div className="mt-4 flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-2">
          <Cpu size={11} color="#94a3b8" />
          <span className="text-[11px] text-slate-500 font-medium">{meta.model}</span>
          <span className="ml-auto text-[11px] text-slate-400 font-light">{meta.context}</span>
        </div>
      </div>
    </div>
  );
}

// ── Grid ──────────────────────────────────────────────────────────────────────

interface GridProps {
  activeColIdx: number;
  completedColIdxs: Set<number>;
  stepsDone: number[];
  phase: SimPhase;
}

export function AgentGrid({ activeColIdx, completedColIdxs, stepsDone }: GridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {AGENT_META.map((meta, i) => (
        <AgentCard
          key={i}
          meta={meta}
          colIdx={i}
          isActive={activeColIdx === i}
          isCompleted={completedColIdxs.has(i)}
          stepsDone={stepsDone}
        />
      ))}
    </div>
  );
}
