import { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';
import type { Step, SimPhase } from '../data/steps';
import type { TypingLine } from '../App';

interface Props {
  completedLogs: Step[];
  typingLine: TypingLine | null;
  isTyping: boolean;
  phase: SimPhase;
}

// ── Agent label color ─────────────────────────────────────────────────────────

function agentColor(agent: Step['agent']): string {
  if (agent === 'Orchestrator') return '#f97316';
  if (agent === 'Web-Scraper') return '#38bdf8';
  return '#4ade80';
}

// ── Deterministic fake timestamp per log index ────────────────────────────────

function fakeTimestamp(idx: number): string {
  const base = new Date('2026-01-15T09:31:00');
  base.setSeconds(base.getSeconds() + idx * 3);
  return base.toTimeString().slice(0, 8);
}

// ── Log line ──────────────────────────────────────────────────────────────────

function LogLine({
  agent,
  text,
  latency,
  idx,
  isCurrentlyTyping = false,
}: {
  agent: Step['agent'];
  text: string;
  latency?: number;
  idx: number;
  isCurrentlyTyping?: boolean;
}) {
  return (
    <div
      className="flex flex-wrap gap-x-2 gap-y-0.5 items-baseline fade-up"
      style={{ animationDelay: '0ms' }}
    >
      <span className="font-mono text-slate-500 text-[12px] flex-shrink-0">
        [{fakeTimestamp(idx)}]
      </span>
      <span
        className="font-semibold text-[12px] flex-shrink-0"
        style={{ color: agentColor(agent), fontFamily: "'Outfit', sans-serif" }}
      >
        [{agent}]
      </span>
      <span
        className="text-slate-200 text-[12px] font-light flex-1 min-w-0"
        style={{ wordBreak: 'break-word' }}
      >
        {text}
      </span>
      {latency !== undefined && !isCurrentlyTyping && (
        <span className="text-amber-400 font-medium text-[12px] flex-shrink-0">
          +{latency}ms
        </span>
      )}
      {isCurrentlyTyping && <span className="cursor-blink" />}
    </div>
  );
}

// ── Terminal window ───────────────────────────────────────────────────────────

export function TerminalConsole({ completedLogs, typingLine, isTyping, phase }: Props) {
  const bodyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new output
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [completedLogs, typingLine]);

  return (
    <div>
      {/* Sub-header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Terminal size={14} color="#1e293b" strokeWidth={2} />
          <span className="text-[12px] font-bold text-slate-700 tracking-tight">
            Live Execution Log
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full transition-colors duration-300"
            style={{
              background: phase === 'running' ? '#f97316' : '#e2e8f0',
              animation: phase === 'running' ? 'cursor-blink 1s step-end infinite' : 'none',
            }}
          />
          <span className="text-[11px] text-slate-400 font-light">
            {completedLogs.length}/{4} steps logged
          </span>
        </div>
      </div>

      {/* Terminal shell */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#0f172a', fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-2.5"
          style={{ background: '#1e293b' }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span
            className="flex-1 text-center text-[12px] text-slate-500 font-medium"
            style={{ marginLeft: '-60px' }}
          >
            agent-loop — cognitive-execution.log
          </span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{
              color: phase === 'running' ? '#22c55e' : phase === 'completed' ? '#22c55e' : '#475569',
              background: phase === 'running' ? '#052e16' : phase === 'completed' ? '#052e16' : '#1e293b',
            }}
          >
            {phase === 'running' ? '● LIVE' : phase === 'completed' ? '✓ DONE' : '○ IDLE'}
          </span>
        </div>

        {/* Body */}
        <div
          ref={bodyRef}
          className="terminal-body px-4 py-3.5 space-y-2"
          style={{ minHeight: '220px', maxHeight: '280px', overflowY: 'auto' }}
        >
          {/* Boot prompt */}
          <div className="text-[12px]" style={{ color: '#475569' }}>
            <span style={{ color: '#475569' }}>$ </span>
            <span style={{ color: '#64748b' }}>cognitive-agent-loop --task </span>
            <span style={{ color: '#f59e0b' }}>"Analyze Q1 2026 Tech Earnings"</span>
          </div>

          {/* Idle state */}
          {phase === 'idle' && (
            <div className="text-[12px] text-slate-600 flex items-center gap-1">
              Waiting for simulation trigger
              <span className="cursor-blink" />
            </div>
          )}

          {/* Completed log lines */}
          {completedLogs.map((log, i) => (
            <LogLine
              key={i}
              agent={log.agent}
              text={log.action}
              latency={log.latency_ms}
              idx={i}
            />
          ))}

          {/* Currently typing line */}
          {typingLine && (
            <LogLine
              agent={typingLine.agent}
              text={typingLine.partial}
              idx={completedLogs.length}
              isCurrentlyTyping={isTyping}
            />
          )}

          {/* Completion message */}
          {phase === 'completed' && !isTyping && (
            <div className="text-[12px] font-semibold mt-2" style={{ color: '#22c55e' }}>
              ✓ Execution complete. All agents terminated gracefully.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
