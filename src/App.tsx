import { useState, useEffect, useRef, useCallback } from 'react';
import {
  STEPS,
  AGENT_COL_MAP,
  CHAR_DELAY_BASE,
  generateRun,
  type SimPhase,
  type SimSpeed,
  type Step,
  type ChartPoint,
  type RunConfig,
} from './data/steps';
import { NavBar } from './components/NavBar';
import { TaskHeader } from './components/TaskHeader';
import { AgentGrid } from './components/AgentGrid';
import { TerminalConsole } from './components/TerminalConsole';
import { LatencyChart } from './components/LatencyChart';
import { StatsRow } from './components/StatsRow';
import { CompletionPanel } from './components/CompletionPanel';

export interface TypingLine {
  agent: Step['agent'];
  partial: string;
  latency_ms: number;
}

export default function App() {
  const [phase, setPhase] = useState<SimPhase>('idle');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [stepsDone, setStepsDone] = useState<number[]>([]);
  const [completedLogs, setCompletedLogs] = useState<Step[]>([]);
  const [typingLine, setTypingLine] = useState<TypingLine | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  // Holds the randomized values for the current run
  const [runConfig, setRunConfig] = useState<RunConfig | null>(null);

  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pauseTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Keep a ref to the active run config so callbacks always see the latest value
  const runConfigRef = useRef<RunConfig | null>(null);

  const clearTimers = () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    if (pauseTimer.current)  clearTimeout(pauseTimer.current);
  };

  useEffect(() => () => clearTimers(), []);

  const resetAll = useCallback(() => {
    clearTimers();
    setPhase('idle');
    setCurrentStep(0);
    setStepsDone([]);
    setCompletedLogs([]);
    setTypingLine(null);
    setIsTyping(false);
    setChartData([]);
    setRunConfig(null);
    runConfigRef.current = null;
  }, []);

  // ── Build action string with randomized numbers injected ─────────────────

  function buildAction(stepIdx: number, cfg: RunConfig): string {
    const base = STEPS[stepIdx];
    if (stepIdx === 1) {
      // Step 2: Web-Scraper — inject random token count
      const k = (cfg.tokensExtracted / 1000).toFixed(0);
      return base.action.replace(/\d[\d,]+ tokens/, `${Number(k).toLocaleString()},000 tokens`);
    }
    return base.action;
  }

  // ── Core simulation loop ──────────────────────────────────────────────────

  const finishStep = useCallback((stepIdx: number, cfg: RunConfig) => {
    const base = STEPS[stepIdx];
    const latency = cfg.latencies[stepIdx];
    const step: Step = { ...base, action: buildAction(stepIdx, cfg), latency_ms: latency };

    setCompletedLogs(prev => [...prev, step]);
    setStepsDone(prev => [...prev, step.step]);
    setChartData(prev => [...prev, { name: `Step ${step.step}`, latency }]);
    setTypingLine(null);

    const nextIdx = stepIdx + 1;
    if (nextIdx < STEPS.length) {
      pauseTimer.current = setTimeout(() => {
        setCurrentStep(nextIdx + 1);
        typeStep(nextIdx, 0, cfg);
      }, 600 / speed);
    } else {
      pauseTimer.current = setTimeout(() => {
        setCurrentStep(0);
        setPhase('completed');
      }, 800);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed]);

  const typeStep = useCallback((stepIdx: number, charIdx: number, cfg: RunConfig) => {
    const action = buildAction(stepIdx, cfg);
    const latency = cfg.latencies[stepIdx];

    if (charIdx <= action.length) {
      setTypingLine({
        agent: STEPS[stepIdx].agent,
        partial: action.slice(0, charIdx),
        latency_ms: latency,
      });
      setIsTyping(charIdx < action.length);

      typingTimer.current = setTimeout(
        () => typeStep(stepIdx, charIdx + 1, cfg),
        CHAR_DELAY_BASE / speed,
      );
    } else {
      setIsTyping(false);
      finishStep(stepIdx, cfg);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed, finishStep]);

  const runSimulation = useCallback(() => {
    if (phase === 'running') return;
    const cfg = generateRun();
    resetAll();
    runConfigRef.current = cfg;
    setTimeout(() => {
      setRunConfig(cfg);
      setPhase('running');
      setCurrentStep(1);
      typeStep(0, 0, cfg);
    }, 80);
  }, [phase, resetAll, typeStep]);

  const skipStep = useCallback(() => {
    if (phase !== 'running' || isTyping) return;
    const cfg = runConfigRef.current;
    if (!cfg) return;
    clearTimers();
    finishStep(currentStep - 1, cfg);
  }, [phase, isTyping, currentStep, finishStep]);

  // ── Derived ───────────────────────────────────────────────────────────────

  const activeColIdx =
    currentStep > 0 ? (AGENT_COL_MAP[STEPS[currentStep - 1]?.agent] ?? -1) : -1;

  const completedColIdxs = new Set(completedLogs.map(l => AGENT_COL_MAP[l.agent]));

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <NavBar />

      <div className="max-w-6xl mx-auto px-5 py-8 pb-20 space-y-5">

        {/* ── Page header ──────────────────────────────────────────────── */}
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2.5 mb-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-orange-50 text-orange-700 border border-orange-200">
                2026 Cognitive Loop
              </span>
              <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-0.5 tracking-wide">
                3 AGENTS · 4 STEPS
              </span>
            </div>
            <h1 className="m-0 text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Browser-Agent Orchestration
            </h1>
            <p className="mt-1 text-sm font-light text-slate-400 tracking-tight">
              Multi-agent cognitive execution loop · Real-time workflow simulator
            </p>
          </div>
        </div>

        {/* ── Task injection + controls ─────────────────────────────────── */}
        <TaskHeader
          phase={phase}
          speed={speed}
          stepsDone={stepsDone}
          onRun={runSimulation}
          onReset={resetAll}
          onSpeedChange={setSpeed}
          onSkip={skipStep}
          isTyping={isTyping}
        />

        {/* ── Live stats ────────────────────────────────────────────────── */}
        {(phase !== 'idle' || stepsDone.length > 0) && (
          <StatsRow chartData={chartData} stepsDone={stepsDone} phase={phase} runConfig={runConfig} />
        )}

        {/* ── Architecture columns ──────────────────────────────────────── */}
        <section>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            Agent Architecture
          </p>
          <AgentGrid
            activeColIdx={activeColIdx}
            completedColIdxs={completedColIdxs}
            stepsDone={stepsDone}
            phase={phase}
          />
        </section>

        {/* ── Flow connector bar ────────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          <div
            className="flex-1 h-0.5 rounded-full relative overflow-visible transition-all duration-500"
            style={{
              background:
                activeColIdx >= 0 ? 'linear-gradient(to right, #f97316, #dc2626)' : '#f1f5f9',
            }}
          >
            {activeColIdx >= 0 && (
              <div
                className="flow-dot absolute top-1/2 w-3 h-3 rounded-full -translate-y-1/2"
                style={{ background: '#f97316' }}
              />
            )}
          </div>

          <span
            className="flex-shrink-0 text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1 border transition-all duration-400"
            style={
              activeColIdx >= 0
                ? { color: '#f97316', background: '#fff7ed', borderColor: '#fed7aa' }
                : { color: '#94a3b8', background: '#f8fafc', borderColor: '#e2e8f0' }
            }
          >
            {activeColIdx >= 0 ? '⟶ Routing' : 'Standby'}
          </span>

          <div
            className="flex-1 h-0.5 rounded-full transition-all duration-500"
            style={{
              background:
                activeColIdx >= 0 ? 'linear-gradient(to right, #dc2626, #f97316)' : '#f1f5f9',
            }}
          />
        </div>

        {/* ── Execution output: terminal + chart ───────────────────────── */}
        <section>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            Execution Output
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TerminalConsole
              completedLogs={completedLogs}
              typingLine={typingLine}
              isTyping={isTyping}
              phase={phase}
            />
            <LatencyChart chartData={chartData} runConfig={runConfig} />
          </div>
        </section>

        {/* ── Completion panel ──────────────────────────────────────────── */}
        {phase === 'completed' && runConfig && <CompletionPanel runConfig={runConfig} />}

        {/* ── Footer ───────────────────────────────────────────────────── */}
        <footer className="pt-6 text-center text-[11px] text-slate-300 font-light tracking-widest">
          Browser-Agent Orchestration · 2026 Cognitive Execution Loop
        </footer>
      </div>
    </div>
  );
}
