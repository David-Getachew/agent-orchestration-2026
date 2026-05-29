import { NavLink } from 'react-router-dom';
import { Cpu, BookOpen } from 'lucide-react';

export function NavBar() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200"
      style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-6xl mx-auto px-5 h-12 flex items-center justify-between gap-6">

        {/* Brand */}
        <NavLink
          to="/"
          className="flex items-center gap-2 no-underline"
          style={{ textDecoration: 'none' }}
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }}
          >
            <Cpu size={14} color="white" strokeWidth={2} />
          </div>
          <span
            className="text-[14px] font-black text-slate-900 tracking-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            AgentLoop
          </span>
          <span
            className="hidden sm:inline text-[10px] font-bold text-orange-600 bg-orange-50 border border-orange-200 rounded-full px-2 py-0.5 tracking-widest uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            2026
          </span>
        </NavLink>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 12px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.15s',
              color: isActive ? '#ea580c' : '#475569',
              background: isActive ? '#fff7ed' : 'transparent',
              border: isActive ? '1px solid #fed7aa' : '1px solid transparent',
            })}
          >
            <Cpu size={13} />
            Simulator
          </NavLink>

          <NavLink
            to="/docs"
            style={({ isActive }) => ({
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 12px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.15s',
              color: isActive ? '#ea580c' : '#475569',
              background: isActive ? '#fff7ed' : 'transparent',
              border: isActive ? '1px solid #fed7aa' : '1px solid transparent',
            })}
          >
            <BookOpen size={13} />
            Docs
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
