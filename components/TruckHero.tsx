export default function TruckHero() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 900 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="cabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2236" />
            <stop offset="100%" stopColor="#0a0e1a" />
          </linearGradient>
          <linearGradient id="trailerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f7fa" />
            <stop offset="100%" stopColor="#dfe5ec" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2dd4c8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2dd4c8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ambient glow */}
        <ellipse cx="460" cy="260" rx="380" ry="180" fill="url(#glow)" />

        {/* route grid lines */}
        <g stroke="#2dd4c8" strokeOpacity="0.18" strokeWidth="1.5">
          <line x1="0" y1="120" x2="900" y2="120" />
          <line x1="0" y1="180" x2="900" y2="180" />
        </g>

        {/* route path */}
        <path
          d="M0 300 C 200 260, 300 340, 480 300 S 750 250, 900 300"
          stroke="#5eead4"
          strokeOpacity="0.5"
          strokeWidth="2.5"
          strokeDasharray="10 10"
          fill="none"
          className="animate-route-dash"
        />

        {/* location pins */}
        <g>
          <circle cx="120" cy="292" r="5" fill="#2dd4c8" />
          <circle cx="120" cy="292" r="10" fill="#2dd4c8" fillOpacity="0.25" />
          <circle cx="790" cy="286" r="5" fill="#3b82f6" />
          <circle cx="790" cy="286" r="10" fill="#3b82f6" fillOpacity="0.25" />
        </g>

        {/* ground line */}
        <line x1="20" y1="382" x2="880" y2="382" stroke="#233047" strokeWidth="2" />

        {/* ===== trailer ===== */}
        <g>
          <rect x="330" y="150" width="430" height="200" rx="10" fill="url(#trailerGrad)" stroke="#c7d0db" strokeWidth="2" />
          {/* trailer ridges */}
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={i}
              x1={350 + i * 39}
              y1={158}
              x2={350 + i * 39}
              y2={342}
              stroke="#c7d0db"
              strokeWidth="1"
            />
          ))}
          {/* brand strip */}
          <rect x="330" y="150" width="430" height="34" fill="#0a0e1a" />
          <text x="352" y="173" fill="#5eead4" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="1">
            TRUCKFLOW
          </text>
          <text x="700" y="173" fill="#8695a8" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
            AI
          </text>
          {/* underride bar */}
          <rect x="330" y="340" width="430" height="10" fill="#111827" />
        </g>

        {/* ===== cab (conventional) ===== */}
        <g>
          {/* hood */}
          <path d="M170 300 L170 260 Q170 244 190 244 L270 244 L330 300 Z" fill="url(#cabGrad)" stroke="#05070d" strokeWidth="2" />
          {/* cab body */}
          <path d="M190 190 Q190 170 212 170 L270 170 Q288 170 296 186 L330 244 L330 300 L200 300 L190 300 Z" fill="url(#cabGrad)" stroke="#05070d" strokeWidth="2" />
          {/* windshield */}
          <path d="M214 186 L268 186 Q276 186 280 194 L292 218 L214 218 Z" fill="#8fd8f5" fillOpacity="0.55" stroke="#0a0e1a" strokeWidth="1.5" />
          {/* door line */}
          <line x1="252" y1="222" x2="252" y2="298" stroke="#05070d" strokeWidth="1.5" />
          {/* door handle */}
          <rect x="262" y="252" width="14" height="4" rx="2" fill="#5eead4" />
          {/* headlight */}
          <rect x="176" y="266" width="14" height="20" rx="4" fill="#fde68a" />
          {/* bumper */}
          <rect x="168" y="298" width="164" height="12" rx="4" fill="#1f2937" />
          {/* exhaust */}
          <rect x="300" y="130" width="10" height="60" rx="3" fill="#3f4c5e" />
          <rect x="296" y="122" width="18" height="12" rx="3" fill="#2e3949" />
          {/* fuel tank */}
          <rect x="196" y="304" width="80" height="30" rx="14" fill="#232d45" stroke="#05070d" strokeWidth="1.5" />
        </g>

        {/* wheels */}
        {[210, 300, 500, 590, 680, 770].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="352" r="30" fill="#111827" />
            <circle cx={cx} cy="352" r="30" fill="none" stroke="#3f4c5e" strokeWidth="2" />
            <circle cx={cx} cy="352" r="12" fill="#5b6b80" />
            <circle cx={cx} cy="352" r="4" fill="#0a0e1a" />
          </g>
        ))}

        {/* connecting fifth wheel shadow */}
        <ellipse cx="460" cy="384" rx="420" ry="10" fill="#0a0e1a" fillOpacity="0.06" />
      </svg>
    </div>
  );
}
