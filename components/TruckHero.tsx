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
          {/* brushed steel / metallic silver cab paint */}
          <linearGradient id="cabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e7ecf1" />
            <stop offset="45%" stopColor="#b7c2cd" />
            <stop offset="100%" stopColor="#7c8a99" />
          </linearGradient>
          <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d7dee5" />
            <stop offset="100%" stopColor="#93a1af" />
          </linearGradient>
          <linearGradient id="trailerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f7fa" />
            <stop offset="100%" stopColor="#dfe5ec" />
          </linearGradient>
          <linearGradient id="chromeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f4f7" />
            <stop offset="100%" stopColor="#9aa7b4" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
          </radialGradient>
          <filter id="cabShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* ambient glow */}
        <ellipse cx="460" cy="260" rx="380" ry="180" fill="url(#glow)" />

        {/* distant warehouse / distribution center silhouette */}
        <g opacity="0.5">
          <rect x="600" y="90" width="260" height="100" fill="#131b2b" />
          <path d="M600 90 L730 55 L860 90 Z" fill="#131b2b" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={620 + i * 46} y={130} width="26" height="40" fill="#0a0e1a" />
          ))}
          <rect x="612" y="184" width="60" height="10" fill="#0a0e1a" />
        </g>

        {/* stacked shipping containers, far left */}
        <g opacity="0.55">
          <rect x="24" y="150" width="90" height="46" rx="2" fill="#152131" stroke="#1f2c40" strokeWidth="1.5" />
          <rect x="40" y="104" width="90" height="46" rx="2" fill="#182640" stroke="#233047" strokeWidth="1.5" />
          <line x1="24" y1="173" x2="114" y2="173" stroke="#1f2c40" strokeWidth="1" />
          <line x1="40" y1="127" x2="130" y2="127" stroke="#233047" strokeWidth="1" />
        </g>

        {/* route grid lines */}
        <g stroke="#14b8a6" strokeOpacity="0.18" strokeWidth="1.5">
          <line x1="0" y1="120" x2="900" y2="120" />
          <line x1="0" y1="180" x2="900" y2="180" />
        </g>

        {/* motion streaks — trailing behind the cab to suggest forward movement */}
        <g stroke="#c7d0db" strokeLinecap="round">
          <line x1="60" y1="272" x2="130" y2="272" strokeWidth="3" strokeOpacity="0.35" />
          <line x1="30" y1="288" x2="120" y2="288" strokeWidth="2.5" strokeOpacity="0.25" />
          <line x1="70" y1="304" x2="150" y2="304" strokeWidth="2" strokeOpacity="0.18" />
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
          <circle cx="120" cy="292" r="5" fill="#14b8a6" />
          <circle cx="120" cy="292" r="10" fill="#14b8a6" fillOpacity="0.25" />
          <circle cx="790" cy="286" r="5" fill="#3b82f6" />
          <circle cx="790" cy="286" r="10" fill="#3b82f6" fillOpacity="0.25" />
        </g>

        {/* ground line */}
        <line x1="20" y1="382" x2="880" y2="382" stroke="#233047" strokeWidth="2" />
        {/* grounding shadow beneath the whole rig */}
        <ellipse cx="460" cy="384" rx="420" ry="11" fill="#000000" fillOpacity="0.35" />

        {/* ===== trailer ===== */}
        <g>
          <rect x="330" y="150" width="430" height="200" rx="10" fill="url(#trailerGrad)" stroke="#b6c0cc" strokeWidth="2" />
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

        {/* ===== cab (conventional, brushed steel) ===== */}
        <g filter="url(#cabShadow)">
          {/* hood */}
          <path d="M170 300 L170 260 Q170 244 190 244 L270 244 L330 300 Z" fill="url(#hoodGrad)" stroke="#5c6b7c" strokeWidth="2" />
          {/* hood highlight line */}
          <line x1="182" y1="256" x2="255" y2="250" stroke="#f4f7fa" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          {/* cab body */}
          <path d="M190 190 Q190 170 212 170 L270 170 Q288 170 296 186 L330 244 L330 300 L200 300 L190 300 Z" fill="url(#cabGrad)" stroke="#5c6b7c" strokeWidth="2" />
          {/* roof highlight */}
          <line x1="202" y1="176" x2="266" y2="176" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
          {/* windshield (tinted glass) */}
          <path d="M214 186 L268 186 Q276 186 280 194 L292 218 L214 218 Z" fill="#1c2e40" fillOpacity="0.88" stroke="#0c1420" strokeWidth="1.5" />
          <path d="M218 190 L250 190 L254 200 L218 200 Z" fill="#8fd8f5" fillOpacity="0.35" />
          {/* door line */}
          <line x1="252" y1="222" x2="252" y2="298" stroke="#5c6b7c" strokeWidth="1.5" />
          {/* door handle (chrome) */}
          <rect x="262" y="252" width="14" height="4" rx="2" fill="url(#chromeGrad)" />
          {/* headlight */}
          <rect x="176" y="266" width="14" height="20" rx="4" fill="#fde68a" stroke="#c9a94f" strokeWidth="1" />
          {/* grille */}
          <rect x="172" y="264" width="4" height="34" rx="2" fill="#3a4656" />
          {/* bumper */}
          <rect x="168" y="298" width="164" height="12" rx="4" fill="url(#chromeGrad)" stroke="#7c8a99" strokeWidth="1" />
          {/* exhaust (chrome stack) */}
          <rect x="300" y="130" width="10" height="60" rx="3" fill="url(#chromeGrad)" stroke="#7c8a99" strokeWidth="1" />
          <rect x="296" y="122" width="18" height="12" rx="3" fill="#5c6b7c" />
          {/* fuel tank (polished aluminum) */}
          <rect x="196" y="304" width="80" height="30" rx="14" fill="url(#chromeGrad)" stroke="#7c8a99" strokeWidth="1.5" />
        </g>

        {/* wheels */}
        {[210, 300, 500, 590, 680, 770].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="352" r="30" fill="#0d1117" />
            <circle cx={cx} cy="352" r="30" fill="none" stroke="#3f4c5e" strokeWidth="2" />
            <circle cx={cx} cy="352" r="13" fill="url(#chromeGrad)" stroke="#7c8a99" strokeWidth="1" />
            <circle cx={cx} cy="352" r="4" fill="#3a4656" />
          </g>
        ))}
      </svg>
    </div>
  );
}
