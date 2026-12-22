export default function ProjectVisual({ type }) {
  if (type === 'ipl') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#0b132b] via-[#0f172a] to-[#08101f] p-4">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-purple-500/20 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
          <span className="text-purple-300">IPL_ANALYTICS.ipynb</span>
          <span className="rounded bg-purple-500/15 px-2 py-0.5 text-purple-200 border border-purple-400/25">
            2008–2024
          </span>
        </div>
        <svg viewBox="0 0 300 100" className="w-full h-24" aria-hidden="true">
          <defs>
            <linearGradient id="iplBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="iplLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {[22, 46, 70].map((y) => (
            <line
              key={y}
              x1="8"
              y1={y}
              x2="292"
              y2={y}
              stroke="rgba(148,163,184,0.12)"
              strokeDasharray="3 3"
            />
          ))}
          {[
            { x: 22, h: 42 },
            { x: 54, h: 56 },
            { x: 86, h: 48 },
            { x: 118, h: 68 },
            { x: 150, h: 60 },
            { x: 182, h: 74 },
            { x: 214, h: 66 },
            { x: 246, h: 80 },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={92 - b.h}
              width="18"
              height={b.h}
              rx="4"
              fill="url(#iplBar)"
              opacity="0.82"
            />
          ))}
          <path
            d="M31 58 L63 42 L95 49 L127 28 L159 35 L191 18 L223 26 L255 12"
            fill="none"
            stroke="url(#iplLine)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="191" cy="18" r="4" fill="#22d3ee" />
          <circle cx="255" cy="12" r="4" fill="#22d3ee" />
        </svg>
      </div>
    );
  }

  if (type === 'traffic') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#091529] via-[#0d192e] to-[#071120] p-4">
        <div className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
          <span className="text-cyan-300">POWER_BI // HOTSPOTS</span>
          <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-cyan-200 border border-cyan-400/25">
            India EDA
          </span>
        </div>
        <svg viewBox="0 0 300 100" className="w-full h-24" aria-hidden="true">
          <defs>
            <radialGradient id="hotspot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Geospatial network grid */}
          <path
            d="M35 28 L88 45 L140 24 L195 52 L245 30 M88 45 L125 76 L195 52 L255 72"
            fill="none"
            stroke="rgba(56,189,248,0.28)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <circle cx="88" cy="45" r="22" fill="url(#hotspot)" />
          <circle cx="195" cy="52" r="26" fill="url(#hotspot)" />
          <circle cx="140" cy="24" r="16" fill="url(#hotspot)" />
          <circle cx="88" cy="45" r="4" fill="#22d3ee" />
          <circle cx="195" cy="52" r="4.5" fill="#60a5fa" />
          <circle cx="140" cy="24" r="3.5" fill="#a855f7" />
          <circle cx="125" cy="76" r="3.5" fill="#22d3ee" />
          <circle cx="245" cy="30" r="3.5" fill="#60a5fa" />
          {/* Mini trend sparkline on right */}
          <rect x="200" y="70" width="88" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.18)" />
          <path
            d="M210 85 L226 80 L242 83 L258 76 L278 78"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#0e122b] via-[#0c1428] to-[#081020] p-4">
      <div className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
        <span className="text-blue-300">NLP // TF-IDF + LOGREG</span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300 border border-emerald-400/25">
          85% Accuracy
        </span>
      </div>
      <svg viewBox="0 0 300 100" className="w-full h-24" aria-hidden="true">
        <defs>
          <linearGradient id="nlpBarGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {/* Pipeline stages: Preprocess -> TF-IDF -> Classifier */}
        <rect x="10" y="22" width="76" height="44" rx="10" fill="rgba(168,85,247,0.12)" stroke="rgba(168,85,247,0.4)" />
        <text x="48" y="42" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontFamily="monospace">
          Text Clean
        </text>
        <text x="48" y="55" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          Tokenize
        </text>

        <path d="M88 44 L108 44" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" />

        <rect x="110" y="22" width="76" height="44" rx="10" fill="rgba(59,130,246,0.14)" stroke="rgba(59,130,246,0.45)" />
        <text x="148" y="42" textAnchor="middle" fill="#bfdbfe" fontSize="9.5" fontFamily="monospace">
          TF-IDF
        </text>
        <text x="148" y="55" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          Vectors
        </text>

        <path d="M188 44 L208 44" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" />

        <rect x="210" y="22" width="80" height="44" rx="10" fill="rgba(6,182,212,0.14)" stroke="rgba(34,211,238,0.5)" />
        <text x="250" y="42" textAnchor="middle" fill="#a5f3fc" fontSize="9.5" fontFamily="monospace">
          LogReg
        </text>
        <text x="250" y="55" textAnchor="middle" fill="#34d399" fontSize="8.5" fontFamily="monospace">
          85% Score
        </text>

        {/* Bottom confidence bar */}
        <rect x="10" y="78" width="280" height="8" rx="4" fill="rgba(148,163,184,0.14)" />
        <rect x="10" y="78" width="238" height="8" rx="4" fill="url(#nlpBarGrad)" />
      </svg>
    </div>
  );
}
