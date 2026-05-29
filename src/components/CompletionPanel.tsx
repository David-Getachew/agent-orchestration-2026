import { Check } from 'lucide-react';
import type { RunConfig } from '../data/steps';

interface Props {
  runConfig: RunConfig;
}

export function CompletionPanel({ runConfig }: Props) {
  const { tokensExtracted, vectorChunks, stockResults, totalMs } = runConfig;

  return (
    <div className="fade-up relative bg-white border border-slate-200 rounded-xl p-7 overflow-hidden">
      {/* Top fire strip */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: 'linear-gradient(to right, #f97316, #dc2626)' }}
      />

      {/* Header */}
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }}
        >
          <Check size={18} color="white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-[16px] font-black text-slate-900 tracking-tight">
            Cognitive Loop Complete
          </div>
          <div className="text-[12px] text-slate-400 font-light mt-0.5">
            All 4 steps executed · Q1 2026 analysis ready for synthesis
          </div>
        </div>
      </div>

      {/* Ticker results */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {stockResults.map(r => (
          <div
            key={r.ticker}
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-center"
          >
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
              {r.ticker}
            </div>
            <div className="text-2xl font-black tracking-tight" style={{ color: '#15803d' }}>
              {r.value}
            </div>
            <div className="text-[11px] text-slate-400 font-light mt-1">{r.sub}</div>
          </div>
        ))}
      </div>

      {/* Synthesis summary — uses randomized values */}
      <div
        className="rounded-lg px-4 py-3 text-[12px] leading-relaxed"
        style={{
          background: '#fff7ed',
          border: '1px solid #fed7aa',
          color: '#9a3412',
          fontFamily: "'Outfit', sans-serif",
        }}
      >
        <span className="font-bold">Synthesis ready. </span>
        {tokensExtracted.toLocaleString()} tokens extracted from EDGAR → chunked into{' '}
        {vectorChunks} semantic vectors → Python Pandas pipeline generated → aggregated
        revenue growth across MSFT, META, GOOGL in {totalMs.toLocaleString()}ms total.
      </div>
    </div>
  );
}
