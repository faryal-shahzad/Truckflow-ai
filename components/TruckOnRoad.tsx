/**
 * Side-profile truck illustration with restrained motion streaks —
 * a distinct angle from the hero's three-quarter view, used for
 * "in transit" moments (In Transit page, demo IN_TRANSIT scene).
 */
export default function TruckOnRoad() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 700 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="rd-cab" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e7ecf1" />
            <stop offset="100%" stopColor="#8b98a8" />
          </linearGradient>
          <linearGradient id="rd-trailer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f7fa" />
            <stop offset="100%" stopColor="#dfe5ec" />
          </linearGradient>
          <linearGradient id="rd-chrome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f4f7" />
            <stop offset="100%" stopColor="#9aa7b4" />
          </linearGradient>
          <filter id="rd-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* distant skyline */}
        <g opacity="0.45">
          <rect x="40" y="150" width="34" height="70" fill="#131b2b" />
          <rect x="90" y="130" width="26" height="90" fill="#0f1622" />
          <rect x="540" y="140" width="30" height="80" fill="#131b2b" />
          <rect x="590" y="120" width="24" height="100" fill="#0f1622" />
        </g>

        {/* road */}
        <line x1="0" y1="248" x2="700" y2="248" stroke="#233047" strokeWidth="2" />
        <g stroke="#2a3a52" strokeWidth="3" strokeDasharray="26 18">
          <line x1="0" y1="262" x2="700" y2="262" className="animate-route-dash" />
        </g>

        {/* motion streaks trailing behind the rig */}
        <g stroke="#c7d0db" strokeLinecap="round">
          <line x1="10" y1="176" x2="90" y2="176" strokeWidth="3" strokeOpacity="0.3" />
          <line x1="0" y1="196" x2="70" y2="196" strokeWidth="2.5" strokeOpacity="0.22" />
          <line x1="20" y1="216" x2="100" y2="216" strokeWidth="2" strokeOpacity="0.16" />
        </g>

        {/* grounding shadow */}
        <ellipse cx="380" cy="250" rx="300" ry="9" fill="#000000" fillOpacity="0.35" />

        <g filter="url(#rd-shadow)">
          {/* trailer */}
          <rect x="150" y="90" width="330" height="130" rx="8" fill="url(#rd-trailer)" stroke="#b6c0cc" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={168 + i * 40} y1={96} x2={168 + i * 40} y2={214} stroke="#c7d0db" strokeWidth="1" />
          ))}
          <rect x="150" y="90" width="330" height="22" fill="#0a0e1a" />
          <text x="164" y="106" fill="#5eead4" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="0.5">
            TRUCKFLOW AI
          </text>

          {/* cab */}
          <path d="M90 220 L90 160 Q90 148 104 148 L140 148 L150 220 Z" fill="url(#rd-cab)" stroke="#5c6b7c" strokeWidth="2" />
          <path d="M104 148 L104 128 Q104 116 116 116 L136 116 Q146 116 150 126 L150 148 Z" fill="url(#rd-cab)" stroke="#5c6b7c" strokeWidth="2" />
          <path d="M110 122 L134 122 L138 140 L110 140 Z" fill="#1c2e40" fillOpacity="0.88" stroke="#0c1420" strokeWidth="1" />
          <rect x="94" y="188" width="10" height="14" rx="3" fill="#fde68a" stroke="#c9a94f" strokeWidth="1" />
          <rect x="86" y="218" width="70" height="8" rx="3" fill="url(#rd-chrome)" stroke="#7c8a99" strokeWidth="1" />
        </g>

        {/* wheels */}
        {[120, 190, 340, 400, 450].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="238" r="20" fill="#0d1117" />
            <circle cx={cx} cy="238" r="20" fill="none" stroke="#3f4c5e" strokeWidth="1.5" />
            <circle cx={cx} cy="238" r="8" fill="url(#rd-chrome)" stroke="#7c8a99" strokeWidth="1" />
          </g>
        ))}
      </svg>
    </div>
  );
}
