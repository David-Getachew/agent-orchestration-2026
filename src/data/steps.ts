// ── Types ────────────────────────────────────────────────────────────────────

export type AgentName = 'Orchestrator' | 'Web-Scraper' | 'Code-Execution';

export type SimPhase = 'idle' | 'running' | 'completed';

export type SimSpeed = 0.5 | 1 | 2;

export interface Step {
  step: number;
  agent: AgentName;
  action: string;
  latency_ms: number;
}

export interface ChartPoint {
  name: string;
  latency: number;
}

export interface AgentMeta {
  name: string;
  role: string;
  icon: 'Cpu' | 'Globe' | 'Terminal';
  model: string;
  context: string;
  tools: string;
  desc: string;
  accentColor: string;
}

// ── Hardcoded execution log sequence ─────────────────────────────────────────

export const STEPS: Step[] = [
  {
    step: 1,
    agent: 'Orchestrator',
    action:
      "Decomposing task. Dispatching parallel search queries for 'Q1 2026 Earnings MSFT META GOOGL'.",
    latency_ms: 142,
  },
  {
    step: 2,
    agent: 'Web-Scraper',
    action:
      'Navigating to SEC.gov EDGAR database. Bypassing standard DOM; reading raw text buffer. Extracted 42,000 tokens.',
    latency_ms: 890,
  },
  {
    step: 3,
    agent: 'Orchestrator',
    action:
      'Context window limits reached. Routing extracted buffer to Vector DB for semantic chunking.',
    latency_ms: 310,
  },
  {
    step: 4,
    agent: 'Code-Execution',
    action:
      'Generating Python Pandas script to aggregate revenue growth. Executing in isolated sandbox. Output generated.',
    latency_ms: 1105,
  },
];

// ── Agent column index map (0 = Orchestrator, 1 = Web-Scraper, 2 = Code-Execution) ──

export const AGENT_COL_MAP: Record<AgentName, number> = {
  Orchestrator: 0,
  'Web-Scraper': 1,
  'Code-Execution': 2,
};

// ── Per-column metadata ───────────────────────────────────────────────────────

export const AGENT_META: AgentMeta[] = [
  {
    name: 'Orchestrator Node',
    role: 'Task Planner & Router',
    icon: 'Cpu',
    model: 'GPT-5 Turbo',
    context: '128k tokens',
    tools: 'Dispatch · Route · Plan',
    desc: 'Decomposes high-level tasks into atomic subtasks, assigns them to specialized agents, and synthesizes results.',
    accentColor: '#f97316',
  },
  {
    name: 'Web-Scraper Agent',
    role: 'Data Extraction Layer',
    icon: 'Globe',
    model: 'Claude 3.7 Haiku',
    context: '200k tokens',
    tools: 'DOM · HTTP · EDGAR API',
    desc: 'Navigates live web environments, parses raw HTML and data buffers, and extracts structured financial data.',
    accentColor: '#38bdf8',
  },
  {
    name: 'Code-Execution Agent',
    role: 'Sandboxed Compute',
    icon: 'Terminal',
    model: 'Codex-4',
    context: '32k tokens',
    tools: 'Python · Pandas · Matplotlib',
    desc: 'Writes and executes Python scripts in an isolated sandbox environment to perform quantitative analysis.',
    accentColor: '#4ade80',
  },
];

// ── Typewriter base delay (ms per character at 1× speed) ─────────────────────

export const CHAR_DELAY_BASE = 18;

// ── Randomized run config (generated fresh on every "Run Simulation" click) ──

export interface RunConfig {
  /** Tokens extracted by the Web-Scraper step (step 2) */
  tokensExtracted: number;
  /** Semantic vector chunks derived from the token buffer */
  vectorChunks: number;
  /** Latency values for each of the 4 steps (ms) */
  latencies: [number, number, number, number];
  /** Stock revenue growth figures shown in CompletionPanel */
  stockResults: { ticker: string; value: string; sub: string }[];
  /** Total runtime derived from latencies */
  totalMs: number;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min: number, max: number, decimals = 1): string {
  const n = Math.random() * (max - min) + min;
  return n.toFixed(decimals);
}

export function generateRun(): RunConfig {
  // Token extraction: 28k–72k (realistic EDGAR filing range)
  const tokensExtracted = randInt(28_000, 72_000);
  // Chunk count: roughly 1 chunk per 120–180 tokens
  const vectorChunks = Math.round(tokensExtracted / randInt(120, 180));

  // Per-step latencies (realistic ranges per agent type)
  const latencies: [number, number, number, number] = [
    randInt(90,  220),   // Orchestrator: planning/dispatch   (fast)
    randInt(620, 1400),  // Web-Scraper: network + DOM parse  (slowest)
    randInt(180, 480),   // Orchestrator: routing/chunking    (medium)
    randInt(750, 1600),  // Code-Execution: sandbox run       (slow)
  ];

  const totalMs = latencies.reduce((a, b) => a + b, 0);

  // Stock results: randomize within realistic Q1 2026 range
  const stockResults = [
    {
      ticker: 'MSFT',
      value: `+${randFloat(10.2, 24.8)}%`,
      sub: 'Cloud Rev YoY',
    },
    {
      ticker: 'META',
      value: `+${randFloat(18.5, 34.1)}%`,
      sub: 'Ad Rev YoY',
    },
    {
      ticker: 'GOOGL',
      value: `+${randFloat(8.3, 19.7)}%`,
      sub: 'Search YoY',
    },
  ];

  return { tokensExtracted, vectorChunks, latencies, stockResults, totalMs };
}
