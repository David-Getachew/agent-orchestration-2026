import { NavBar } from '../components/NavBar';
import {
  Play, RotateCcw, SkipForward, Cpu, Globe, Terminal,
  Activity, Database, Layers, Zap, BookOpen, ChevronRight,
  MousePointer, Eye, BarChart2, Info,
} from 'lucide-react';

// ── Reusable layout primitives ────────────────────────────────────────────────

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      {children}
    </section>
  );
}

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }}
      >
        {icon}
      </div>
      <h2
        className="text-xl font-black text-slate-900 tracking-tight m-0"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {children}
      </h2>
    </div>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white border border-slate-200 rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function Badge({ children, color = 'orange' }: { children: React.ReactNode; color?: 'orange' | 'green' | 'sky' | 'slate' }) {
  const map = {
    orange: 'bg-orange-50 text-orange-700 border-orange-200',
    green:  'bg-green-50  text-green-700  border-green-200',
    sky:    'bg-sky-50    text-sky-700    border-sky-200',
    slate:  'bg-slate-100 text-slate-600  border-slate-200',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-widest border ${map[color]}`}
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {children}
    </span>
  );
}

function ControlRow({
  icon,
  label,
  description,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  note?: string;
}) {
  return (
    <div className="flex items-start gap-4 py-3.5 border-b border-slate-100 last:border-0">
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-[13px] text-slate-800 mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {label}
        </div>
        <div className="text-[13px] font-light text-slate-500 leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {description}
        </div>
        {note && (
          <div
            className="mt-2 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {note}
          </div>
        )}
      </div>
    </div>
  );
}

function TocItem({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 text-[13px] font-medium text-slate-600 hover:text-orange-600 transition-colors py-1 no-underline"
      style={{ fontFamily: "'Outfit', sans-serif", textDecoration: 'none' }}
    >
      <ChevronRight size={12} color="#f97316" />
      {children}
    </a>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <NavBar />

      <div className="max-w-6xl mx-auto px-5 py-10 pb-24">

        {/* ── Page hero ───────────────────────────────────────────────── */}
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
            <Badge>Documentation</Badge>
            <Badge color="slate">v1.0 · 2026</Badge>
          </div>
          <h1
            className="text-4xl font-black text-slate-900 tracking-tight leading-tight m-0 mb-2"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            How to Use the Simulator
          </h1>
          <p className="text-base font-light text-slate-500 max-w-2xl" style={{ fontFamily: "'Outfit', sans-serif" }}>
            A complete guide to the Browser-Agent Orchestration infographic — what it
            visualises, how every control works, and how to interpret each panel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">

          {/* ── Sticky table of contents ─────────────────────────────── */}
          <aside className="lg:sticky lg:top-20 bg-white border border-slate-200 rounded-xl p-4 space-y-0.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              On this page
            </p>
            <TocItem href="#what-is-this">What is this?</TocItem>
            <TocItem href="#quick-start">Quick Start</TocItem>
            <TocItem href="#controls">Controls Reference</TocItem>
            <TocItem href="#architecture">Architecture Panel</TocItem>
            <TocItem href="#terminal">Terminal Console</TocItem>
            <TocItem href="#chart">Latency Chart</TocItem>
            <TocItem href="#stats">Live Stats</TocItem>
            <TocItem href="#completion">Completion Panel</TocItem>
            <TocItem href="#randomization">Randomization</TocItem>
            <TocItem href="#agents">Agent Reference</TocItem>
            <TocItem href="#faq">FAQ</TocItem>
          </aside>

          {/* ── Main content ─────────────────────────────────────────── */}
          <div className="space-y-10">

            {/* ── What is this ── */}
            <Section id="what-is-this">
              <SectionTitle icon={<Info size={16} color="white" />}>What is this?</SectionTitle>
              <Card>
                <p className="text-[14px] font-light text-slate-600 leading-relaxed mb-4">
                  The <span className="font-semibold text-slate-800">Browser-Agent Orchestration Simulator</span> is
                  an interactive infographic that visualises how a modern multi-agent AI system
                  works in real time. It is designed as a portfolio piece demonstrating the
                  cognitive execution loop that drives production AI agents in 2026.
                </p>
                <p className="text-[14px] font-light text-slate-600 leading-relaxed mb-4">
                  The scenario: a user submits the task <span className="font-mono text-[13px] text-orange-700 bg-orange-50 rounded px-1.5 py-0.5">"Analyze Q1 2026 Tech Earnings"</span>.
                  Three specialised sub-agents — an Orchestrator, a Web-Scraper, and a Code-Execution
                  sandbox — work in sequence to extract financial data from SEC EDGAR, chunk it into
                  a vector database, run a Python Pandas analysis, and surface growth figures for
                  MSFT, META, and GOOGL.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                  {[
                    { icon: <Cpu size={16} color="#f97316" />, label: 'Orchestrator', desc: 'Plans, decomposes, and routes tasks' },
                    { icon: <Globe size={16} color="#38bdf8" />, label: 'Web-Scraper', desc: 'Extracts live financial data from EDGAR' },
                    { icon: <Terminal size={16} color="#4ade80" />, label: 'Code-Execution', desc: 'Runs Python in an isolated sandbox' },
                  ].map(a => (
                    <div key={a.label} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1.5">{a.icon}<span className="font-bold text-[13px] text-slate-800">{a.label}</span></div>
                      <p className="text-[12px] font-light text-slate-500 m-0">{a.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ── Quick start ── */}
            <Section id="quick-start">
              <SectionTitle icon={<Play size={16} color="white" />}>Quick Start</SectionTitle>
              <Card>
                <ol className="space-y-4 list-none m-0 p-0">
                  {[
                    {
                      n: '1',
                      title: 'Open the Simulator tab',
                      body: 'Click "Simulator" in the top navigation bar, or navigate to the root URL.',
                    },
                    {
                      n: '2',
                      title: 'Optionally set your speed',
                      body: 'Pick 0.5×, 1×, or 2× from the speed pills on the right side of the control bar. 1× is the default and most readable.',
                    },
                    {
                      n: '3',
                      title: 'Click "Run Simulation"',
                      body: 'The fiery orange–red button triggers the cognitive loop. The terminal begins typing, the active agent card scales up, and the chart plots each step\'s latency as it completes.',
                    },
                    {
                      n: '4',
                      title: 'Watch the four steps execute',
                      body: 'Each step finishes its typewriter animation, then the next agent activates automatically. After step 4, the Completion Panel appears with synthesised revenue results.',
                    },
                    {
                      n: '5',
                      title: 'Run it again',
                      body: 'Click "Reset" to wipe all state, then "Run Simulation" again. Every run generates fresh latency values and token counts in a realistic range — no two runs look exactly alike.',
                    },
                  ].map(step => (
                    <li key={step.n} className="flex gap-4">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-[12px] font-black mt-0.5"
                        style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }}
                      >
                        {step.n}
                      </div>
                      <div>
                        <div className="font-bold text-[14px] text-slate-800 mb-0.5">{step.title}</div>
                        <div className="text-[13px] font-light text-slate-500 leading-relaxed">{step.body}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>
            </Section>

            {/* ── Controls reference ── */}
            <Section id="controls">
              <SectionTitle icon={<MousePointer size={16} color="white" />}>Controls Reference</SectionTitle>
              <Card>
                <ControlRow
                  icon={
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-[12px] font-bold" style={{ background: 'linear-gradient(to right,#f97316,#dc2626)' }}>
                      <Play size={11} fill="white" strokeWidth={0} /> Run Simulation
                    </div>
                  }
                  label="Run Simulation"
                  description="Starts the 4-step cognitive loop from the beginning. Generates a fresh set of randomised latencies and token counts for this run. Disabled while a simulation is already running."
                />
                <ControlRow
                  icon={<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 text-[12px] font-semibold border border-slate-200 bg-white"><RotateCcw size={12} color="#475569" /> Reset</div>}
                  label="Reset"
                  description="Clears all state immediately: the terminal empties, agent cards return to idle, the chart resets, and the stats row disappears. Does not stop a running simulation — use it anytime."
                />
                <ControlRow
                  icon={<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 text-[12px] font-semibold border border-slate-200 bg-white"><SkipForward size={12} color="#475569" /> Skip Step</div>}
                  label="Skip Step"
                  description="Jumps to the end of the current step without waiting for the typewriter animation to finish. The log line is committed, the chart point is plotted, and the next step begins. Only visible while a simulation is running."
                  note="Disabled while characters are still being typed — wait for the cursor to stop blinking."
                />
                <ControlRow
                  icon={
                    <div className="flex gap-1 bg-slate-100 rounded-full p-1">
                      {['0.5×','1×','2×'].map((s, i) => (
                        <span key={s} className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${i === 1 ? 'text-white' : 'text-slate-500 bg-white border border-slate-200'}`}
                          style={i === 1 ? { background: 'linear-gradient(to right,#f97316,#dc2626)' } : {}}>
                          {s}
                        </span>
                      ))}
                    </div>
                  }
                  label="Speed Selector (0.5× / 1× / 2×)"
                  description="Controls the typewriter character-per-second rate and the pause between steps. 0.5× is slower and more dramatic — ideal for presentations. 2× compresses the animation. The active pill uses the fiery gradient to indicate selection."
                  note="Changing speed mid-run takes effect immediately on the current character interval."
                />
              </Card>
            </Section>

            {/* ── Architecture panel ── */}
            <Section id="architecture">
              <SectionTitle icon={<Cpu size={16} color="white" />}>Architecture Panel</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-5">
                  The three agent cards represent the logical layers of the system. They are arranged
                  left-to-right: Orchestrator → Web-Scraper → Code-Execution.
                </p>
                <div className="space-y-4">
                  {[
                    {
                      label: 'Idle state',
                      desc: 'White card, slate border, no badge. The card is waiting for the simulation to reach its steps.',
                    },
                    {
                      label: 'Active state',
                      desc: 'Card scales up slightly (scale 1.04) and gains a fiery orange–red 3px top border strip plus an "ACTIVE" badge with a blinking dot. The icon background turns warm amber.',
                    },
                    {
                      label: 'Completed state',
                      desc: 'Border turns green, a "DONE" badge appears with a checkmark. Step indicators inside the card turn green and show the actual latency value for that step.',
                    },
                    {
                      label: 'Hover tooltip',
                      desc: 'Hovering any card reveals a dark tooltip showing: model name, context window size, available tool integrations, and a short description of the agent\'s role.',
                    },
                    {
                      label: 'Step indicators',
                      desc: 'Each card lists its assigned steps (an agent can own multiple steps). Circles turn green with a checkmark as each step completes, and display the measured latency in milliseconds.',
                    },
                  ].map(item => (
                    <div key={item.label} className="flex gap-3">
                      <ChevronRight size={14} color="#f97316" className="flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-[13px] text-slate-800">{item.label}: </span>
                        <span className="text-[13px] font-light text-slate-500">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ── Terminal console ── */}
            <Section id="terminal">
              <SectionTitle icon={<Terminal size={16} color="white" />}>Terminal Console</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-5">
                  The dark terminal window simulates a live agent execution log. Every log entry
                  is typed character-by-character to emulate a real streaming output.
                </p>
                <div className="bg-slate-900 rounded-lg p-4 mb-5 font-mono text-[12px] leading-loose">
                  <div>
                    <span className="text-slate-500">$ </span>
                    <span className="text-slate-400">cognitive-agent-loop --task </span>
                    <span style={{ color: '#f59e0b' }}>"Analyze Q1 2026 Tech Earnings"</span>
                  </div>
                  <div className="flex flex-wrap gap-x-2 mt-1">
                    <span className="text-slate-500">[09:31:00]</span>
                    <span style={{ color: '#f97316', fontWeight: 600 }}>[Orchestrator]</span>
                    <span className="text-slate-200 font-light">Decomposing task…</span>
                    <span style={{ color: '#f59e0b', fontWeight: 500 }}>+142ms</span>
                  </div>
                </div>
                <div className="space-y-3 text-[13px]">
                  {[
                    { label: 'Timestamp', color: '#94a3b8', desc: 'Grey — fake wall-clock time advancing 3s between steps' },
                    { label: '[Orchestrator]', color: '#f97316', desc: 'Orange — planning and routing agent' },
                    { label: '[Web-Scraper]', color: '#38bdf8', desc: 'Sky blue — data extraction agent' },
                    { label: '[Code-Execution]', color: '#4ade80', desc: 'Green — sandbox compute agent' },
                    { label: '+NNNms', color: '#f59e0b', desc: 'Amber — the measured latency for that step, randomised each run' },
                  ].map(row => (
                    <div key={row.label} className="flex items-center gap-3">
                      <code
                        className="text-[12px] font-mono rounded px-2 py-0.5 flex-shrink-0"
                        style={{ color: row.color, background: '#1e293b' }}
                      >
                        {row.label}
                      </code>
                      <span className="font-light text-slate-500">{row.desc}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ── Latency chart ── */}
            <Section id="chart">
              <SectionTitle icon={<BarChart2 size={16} color="white" />}>Latency Chart</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-4">
                  A Recharts line chart that plots <strong className="font-semibold text-slate-700">execution latency in milliseconds</strong> for
                  each completed step. The line grows point-by-point as the simulation progresses.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      label: 'Red line (#dc2626)',
                      desc: 'The primary series — connects each completed step\'s latency. Unfilled steps are skipped (no null interpolation).',
                    },
                    {
                      label: 'Amber active dot (#f59e0b)',
                      desc: 'The dot on hover becomes amber to contrast against the red line, drawing attention to the hovered step.',
                    },
                    {
                      label: 'Avg Latency counter',
                      desc: 'Displayed in the top-right of the chart card. Updates live as each step completes.',
                    },
                    {
                      label: 'Step legend',
                      desc: 'Small dots below the chart show which steps are completed (red) vs pending (grey), labelled by agent name.',
                    },
                    {
                      label: 'Dark tooltip',
                      desc: 'Hover over any plotted point to see the exact latency for that step in a dark popover.',
                    },
                    {
                      label: 'Y-axis range',
                      desc: 'Scales dynamically to the run\'s actual maximum latency + 150ms buffer, so the chart always uses the full vertical space.',
                    },
                  ].map(item => (
                    <div key={item.label} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <div className="font-semibold text-[12px] text-slate-700 mb-1">{item.label}</div>
                      <div className="text-[12px] font-light text-slate-500">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ── Live stats ── */}
            <Section id="stats">
              <SectionTitle icon={<Activity size={16} color="white" />}>Live Stats Row</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-5">
                  Four metric cards appear as soon as the simulation starts and update after each step.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: <Database size={14} color="#f97316" />, label: 'Tokens Processed', desc: 'Tokens extracted by the Web-Scraper. Shows "…" until step 2 completes, then displays the actual randomised count (28k–72k).' },
                    { icon: <Layers size={14} color="#dc2626" />, label: 'Steps Completed', desc: 'N / 4 counter that increments after each step finishes.' },
                    { icon: <Activity size={14} color="#f59e0b" />, label: 'Avg Latency', desc: 'Running average of all completed step latencies in milliseconds.' },
                    { icon: <Zap size={14} color="#22c55e" />, label: 'Total Runtime', desc: 'Cumulative sum of all measured latencies. Gives the end-to-end wall time of the cognitive loop.' },
                  ].map(item => (
                    <div key={item.label} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-3">
                      <div className="flex items-center gap-1.5 mb-2">{item.icon}<span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span></div>
                      <p className="text-[12px] font-light text-slate-500 m-0">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ── Completion panel ── */}
            <Section id="completion">
              <SectionTitle icon={<Eye size={16} color="white" />}>Completion Panel</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-4">
                  Fades in below the execution output after all 4 steps finish. It summarises the results
                  of the agent pipeline in three parts:
                </p>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[11px] font-black" style={{ background: 'linear-gradient(135deg,#f97316,#dc2626)' }}>1</div>
                    <div>
                      <div className="font-bold text-[13px] text-slate-800 mb-0.5">Stock growth cards (MSFT · META · GOOGL)</div>
                      <div className="text-[13px] font-light text-slate-500">Three result tiles showing the simulated YoY revenue growth per ticker. These numbers are randomised each run within realistic Q1 2026 analyst-estimate ranges.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[11px] font-black" style={{ background: 'linear-gradient(135deg,#f97316,#dc2626)' }}>2</div>
                    <div>
                      <div className="font-bold text-[13px] text-slate-800 mb-0.5">Synthesis summary callout</div>
                      <div className="text-[13px] font-light text-slate-500">An amber callout block narrating the full pipeline: tokens extracted → vectors chunked → Pandas script → total runtime. All numbers come from the run's actual <code className="text-[12px] font-mono bg-orange-50 text-orange-700 rounded px-1">RunConfig</code> — they match what you saw in the terminal and stats row.</div>
                    </div>
                  </div>
                </div>
              </Card>
            </Section>

            {/* ── Randomisation ── */}
            <Section id="randomization">
              <SectionTitle icon={<Zap size={16} color="white" />}>Randomization</SectionTitle>
              <Card>
                <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-5">
                  Every time you click <strong className="font-semibold text-slate-700">Run Simulation</strong>, a fresh
                  <code className="text-[12px] font-mono bg-orange-50 text-orange-700 rounded px-1.5 py-0.5 mx-1">RunConfig</code>
                  is generated. The values stay within realistic real-world ranges:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-[13px] border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 pr-4 font-bold text-slate-700 text-[12px] uppercase tracking-widest">Value</th>
                        <th className="text-left py-2 pr-4 font-bold text-slate-700 text-[12px] uppercase tracking-widest">Range</th>
                        <th className="text-left py-2 font-bold text-slate-700 text-[12px] uppercase tracking-widest">Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { val: 'Tokens extracted (step 2)', range: '28,000 – 72,000', why: 'EDGAR 10-Q filings range from ~25k to ~75k tokens' },
                        { val: 'Semantic vectors', range: '~155 – ~233', why: 'One chunk per 120–180 tokens (LangChain-style split)' },
                        { val: 'Step 1 latency', range: '90 – 220 ms', why: 'Orchestrator planning: LLM call, fast' },
                        { val: 'Step 2 latency', range: '620 – 1,400 ms', why: 'Network round trip + DOM parse, slowest step' },
                        { val: 'Step 3 latency', range: '180 – 480 ms', why: 'Vector DB write + semantic chunking' },
                        { val: 'Step 4 latency', range: '750 – 1,600 ms', why: 'Sandbox boot + Pandas execution' },
                        { val: 'MSFT growth', range: '10.2% – 24.8%', why: 'Q1 2026 cloud revenue analyst estimates' },
                        { val: 'META growth', range: '18.5% – 34.1%', why: 'Ad revenue YoY, Reels-driven upside range' },
                        { val: 'GOOGL growth', range: '8.3% – 19.7%', why: 'Search revenue, conservative to bullish range' },
                      ].map(row => (
                        <tr key={row.val} className="border-b border-slate-100 last:border-0">
                          <td className="py-2.5 pr-4 font-medium text-slate-700 whitespace-nowrap">{row.val}</td>
                          <td className="py-2.5 pr-4">
                            <code className="font-mono text-[12px] bg-orange-50 text-orange-700 rounded px-1.5">{row.range}</code>
                          </td>
                          <td className="py-2.5 font-light text-slate-500">{row.why}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </Section>

            {/* ── Agent reference ── */}
            <Section id="agents">
              <SectionTitle icon={<BookOpen size={16} color="white" />}>Agent Reference</SectionTitle>
              <div className="space-y-3">
                {[
                  {
                    icon: <Cpu size={18} color="#f97316" />,
                    name: 'Orchestrator Node',
                    role: 'Task Planner & Router',
                    model: 'GPT-5 Turbo',
                    context: '128k tokens',
                    tools: 'Dispatch · Route · Plan',
                    steps: 'Steps 1 & 3',
                    desc: 'The entry point for every task. On step 1 it decomposes the user query into search terms and dispatches them. On step 3 it detects context-window overflow and routes the token buffer to the vector store for semantic chunking before the Code-Execution agent can consume it.',
                    color: 'orange',
                  },
                  {
                    icon: <Globe size={18} color="#38bdf8" />,
                    name: 'Web-Scraper Agent',
                    role: 'Data Extraction Layer',
                    model: 'Claude 3.7 Haiku',
                    context: '200k tokens',
                    tools: 'DOM · HTTP · EDGAR API',
                    steps: 'Step 2',
                    desc: 'Navigates directly to the SEC EDGAR full-text search index. Rather than rendering a browser DOM, it reads the raw HTTP response buffer for speed, then returns the token stream to the Orchestrator. The token count varies by filing size.',
                    color: 'sky',
                  },
                  {
                    icon: <Terminal size={18} color="#4ade80" />,
                    name: 'Code-Execution Agent',
                    role: 'Sandboxed Compute',
                    model: 'Codex-4',
                    context: '32k tokens',
                    tools: 'Python · Pandas · Matplotlib',
                    steps: 'Step 4',
                    desc: 'Receives chunked financial context from the vector store. Writes a Pandas script to parse revenue tables, compute YoY growth percentages, and format the output. The script runs inside a gVisor-isolated sandbox with no outbound network access.',
                    color: 'green',
                  },
                ].map(agent => (
                  <Card key={agent.name} className="relative overflow-hidden">
                    <div
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        background:
                          agent.color === 'orange' ? 'linear-gradient(to right,#f97316,#dc2626)'
                          : agent.color === 'sky' ? 'linear-gradient(to right,#38bdf8,#0ea5e9)'
                          : 'linear-gradient(to right,#4ade80,#16a34a)',
                      }}
                    />
                    <div className="flex items-start gap-4 pt-2">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 bg-slate-50 flex-shrink-0">
                        {agent.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="font-black text-[15px] text-slate-900 tracking-tight">{agent.name}</span>
                          <Badge color={agent.color as 'orange' | 'sky' | 'green'}>{agent.steps}</Badge>
                        </div>
                        <div className="text-[12px] text-slate-400 mb-3">{agent.role}</div>
                        <p className="text-[13px] font-light text-slate-500 leading-relaxed mb-3">{agent.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { k: 'Model', v: agent.model },
                            { k: 'Context', v: agent.context },
                            { k: 'Tools', v: agent.tools },
                          ].map(m => (
                            <div key={m.k} className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px]">
                              <span className="text-slate-400 font-semibold uppercase tracking-widest">{m.k}: </span>
                              <span className="text-slate-600 font-medium">{m.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Section>

            {/* ── FAQ ── */}
            <Section id="faq">
              <SectionTitle icon={<Info size={16} color="white" />}>FAQ</SectionTitle>
              <Card>
                <div className="space-y-5">
                  {[
                    {
                      q: 'Are the latency numbers real?',
                      a: 'No — they are realistic simulations. Each run generates fresh values within ranges drawn from real-world agent benchmarks. The purpose is to demonstrate variability and give the chart meaningful shape, not to measure actual performance.',
                    },
                    {
                      q: 'Why does the "Skip Step" button sometimes stay disabled?',
                      a: 'It is disabled while the typewriter animation is still running. Once the cursor stops blinking and the current log line is complete, Skip Step becomes active.',
                    },
                    {
                      q: 'Can I change the task input?',
                      a: 'Not in this version — the input is read-only. The fixed task "Analyze Q1 2026 Tech Earnings" keeps the demonstration focused. Future versions may support custom task injection.',
                    },
                    {
                      q: 'Why do the stock percentages change each run?',
                      a: 'They are randomly sampled from analyst-estimate ranges for Q1 2026. This makes each run a fresh "scenario" — the infographic is meant to feel live, not scripted.',
                    },
                    {
                      q: 'Why does the token count only show after Step 2?',
                      a: 'Tokens are extracted by the Web-Scraper in step 2. Before that point the stat reads "…" because no extraction has occurred yet — the Orchestrator only dispatches queries in step 1.',
                    },
                    {
                      q: 'What does "Routing" mean in the connector bar?',
                      a: 'The animated orange bar between the architecture and execution panels pulses when any agent is active, indicating that data is flowing through the system. "Standby" means no agent is currently running.',
                    },
                  ].map((item, i) => (
                    <div key={i} className={i > 0 ? 'border-t border-slate-100 pt-5' : ''}>
                      <div className="font-bold text-[14px] text-slate-800 mb-1.5">{item.q}</div>
                      <div className="text-[13px] font-light text-slate-500 leading-relaxed">{item.a}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

          </div>
        </div>
      </div>
    </div>
  );
}
