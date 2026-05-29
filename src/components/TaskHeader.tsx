import { Play, RotateCcw, SkipForward } from 'lucide-react';
import type { SimPhase, SimSpeed } from '../data/steps';
import { STEPS } from '../data/steps';

interface Props {
  phase: SimPhase;
  speed: SimSpeed;
  stepsDone: number[];
  isTyping: boolean;
  onRun: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSpeedChange: (s: SimSpeed) => void;
}

const SPEEDS: SimSpeed[] = [0.5, 1, 2];

export function TaskHeader({
  phase,
  speed,
  stepsDone,
  isTyping,
  onRun,
  onReset,
  onSkip,
  onSpeedChange,
}: Props) {
  const pct = Math.round((stepsDone.length / STEPS.length) * 100);
  const isRunning = phase === 'running';

  return (
    <div className="space-y-3">
      {/* ── Top row: input + controls ────────────────────────────────── */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
          Task Injection
        </p>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Read-only task input */}
          <input
            readOnly
            value="Analyze Q1 2026 Tech Earnings"
            className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-[15px] font-medium text-slate-800 outline-none cursor-default select-none"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          />

          {/* Run / Running button */}
          <button
            onClick={onRun}
            disabled={isRunning}
            className="flex items-center gap-2 rounded-lg px-6 py-3 text-[15px] font-bold text-white cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 hover:brightness-110 hover:-translate-y-px active:translate-y-0"
            style={{
              background: 'linear-gradient(to right, #f97316, #dc2626)',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <Play size={15} strokeWidth={0} fill="white" />
            {isRunning ? 'Running…' : 'Run Simulation'}
          </button>

          {/* Skip step — visible while running */}
          {isRunning && (
            <button
              onClick={onSkip}
              disabled={isTyping}
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-[13px] font-semibold text-slate-600 bg-white border border-slate-200 cursor-pointer transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <SkipForward size={14} color="#475569" />
              Skip Step
            </button>
          )}

          {/* Reset */}
          <button
            onClick={onReset}
            className="flex items-center gap-2 rounded-lg px-4 py-3 text-[13px] font-semibold text-slate-600 bg-white border border-slate-200 cursor-pointer transition-colors hover:bg-slate-50 flex-shrink-0"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <RotateCcw size={14} color="#475569" />
            Reset
          </button>

          {/* Speed pills */}
          <div className="flex gap-1 bg-slate-100 rounded-full p-1 flex-shrink-0">
            {SPEEDS.map(s => (
              <button
                key={s}
                onClick={() => onSpeedChange(s)}
                className="rounded-full px-3 py-1 text-[12px] font-bold cursor-pointer transition-all duration-150 border"
                style={
                  speed === s
                    ? {
                        background: 'linear-gradient(to right, #f97316, #dc2626)',
                        color: 'white',
                        borderColor: 'transparent',
                        fontFamily: "'Outfit', sans-serif",
                      }
                    : {
                        background: 'white',
                        color: '#64748b',
                        borderColor: '#e2e8f0',
                        fontFamily: "'Outfit', sans-serif",
                      }
                }
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Progress strip ─────────────────────────────────────────────── */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 flex items-center gap-4">
        <span className="text-[12px] font-semibold text-slate-500 flex-shrink-0">Progress</span>

        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <span className="text-[13px] font-black text-slate-900 tracking-tight flex-shrink-0">
          {pct}%
        </span>

        {/* Step dots */}
        <div className="flex gap-1.5 flex-shrink-0">
          {STEPS.map(s => (
            <div
              key={s.step}
              className="w-2 h-2 rounded-full transition-colors duration-300"
              style={{
                background: stepsDone.includes(s.step) ? '#dc2626' : '#e2e8f0',
              }}
            />
          ))}
        </div>

        {isRunning && (
          <span className="text-[11px] font-bold text-orange-500 uppercase tracking-widest flex-shrink-0 animate-pulse">
            Executing
          </span>
        )}
      </div>
    </div>
  );
}
