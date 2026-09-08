/**
 * Warehouse loading-dock illustration — a trailer backed up to a dock,
 * a forklift moving a pallet, and a small crew working the freight.
 * Reused for both the pickup/loading moment and the delivery moment;
 * the two are told apart by the overlay panel/caption rather than by
 * mirroring the artwork (mirroring would also flip the brand text).
 */
export default function LoadingDockScene({
  variant = "loading",
}: {
  variant?: "loading" | "delivery";
}) {
  void variant;
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 700 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="dk-trailer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f7fa" />
            <stop offset="100%" stopColor="#dfe5ec" />
          </linearGradient>
          <linearGradient id="dk-warehouse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2236" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
        </defs>

        {/* ground */}
        <rect x="0" y="296" width="700" height="64" fill="#0d1220" />
        <line x1="0" y1="296" x2="700" y2="296" stroke="#233047" strokeWidth="2" />

        {/* warehouse block */}
        <rect x="330" y="40" width="370" height="256" fill="url(#dk-warehouse)" />
        <rect x="330" y="40" width="370" height="10" fill="#0a0e1a" />
        {/* high windows */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={352 + i * 62} y={66} width="34" height="18" rx="2" fill="#233047" fillOpacity="0.7" />
        ))}
        {/* signage */}
        <text x="352" y="128" fill="#5eead4" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="0.5">
          TRUCKFLOW AI
        </text>
        <text x="352" y="148" fill="#5b6b80" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="1.5">
          DISTRIBUTION DOCK
        </text>

        {/* dock opening */}
        <rect x="480" y="170" width="150" height="126" fill="#05070d" />
        <rect x="472" y="164" width="166" height="10" fill="#3a4656" />
        {/* dock bumpers */}
        <rect x="486" y="284" width="18" height="12" rx="2" fill="#3a4656" />
        <rect x="606" y="284" width="18" height="12" rx="2" fill="#3a4656" />

        {/* trailer backed to the dock, doors open */}
        <g>
          <rect x="150" y="140" width="330" height="150" rx="6" fill="url(#dk-trailer)" stroke="#b6c0cc" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={168 + i * 40} y1={146} x2={168 + i * 40} y2={284} stroke="#c7d0db" strokeWidth="1" />
          ))}
          {/* open rear doors flared toward the dock */}
          <path d="M470 140 L500 132 L500 292 L470 290 Z" fill="#dfe5ec" stroke="#b6c0cc" strokeWidth="2" />
          <path d="M470 290 L500 292 L500 298 L470 300 Z" fill="#9aa7b4" />
          {/* underride bar + wheels */}
          <rect x="150" y="282" width="330" height="8" fill="#111827" />
          {[190, 260, 330].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="300" r="18" fill="#0d1117" />
              <circle cx={cx} cy="300" r="18" fill="none" stroke="#3f4c5e" strokeWidth="1.5" />
              <circle cx={cx} cy="300" r="7" fill="#9aa7b4" />
            </g>
          ))}
        </g>

        {/* pallet stack at the dock edge */}
        <g>
          <rect x="410" y="256" width="46" height="10" fill="#a9865a" stroke="#7c6142" strokeWidth="1" />
          <rect x="414" y="234" width="38" height="22" fill="#d7b98a" stroke="#a9865a" strokeWidth="1" />
          <rect x="414" y="212" width="38" height="22" fill="#c9a877" stroke="#a9865a" strokeWidth="1" />
        </g>

        {/* forklift moving a pallet toward the trailer */}
        <g>
          <rect x="320" y="256" width="10" height="34" fill="#3a4656" />
          <rect x="320" y="222" width="4" height="34" fill="#d9a441" />
          <rect x="336" y="222" width="4" height="34" fill="#d9a441" />
          <rect x="316" y="250" width="30" height="10" fill="#d9a441" stroke="#a9762b" strokeWidth="1" />
          <rect x="300" y="260" width="46" height="22" rx="3" fill="#d9a441" stroke="#a9762b" strokeWidth="1.5" />
          <rect x="336" y="244" width="16" height="16" rx="2" fill="#233047" />
          <circle cx="312" cy="290" r="9" fill="#0d1117" />
          <circle cx="338" cy="290" r="9" fill="#0d1117" />
        </g>

        {/* small crew working the freight */}
        <Person x={230} y={258} accent="#14b8a6" />
        <Person x={262} y={262} accent="#3b82f6" pushing />
        <Person x={200} y={264} accent="#d9a441" />
      </svg>
    </div>
  );
}

function Person({
  x,
  y,
  accent,
  pushing = false,
}: {
  x: number;
  y: number;
  accent: string;
  pushing?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="6" fill="#d7c4ad" />
      <path d="M-6 8 Q0 4 6 8 L5 34 Q0 38 -5 34 Z" fill="#3a4656" />
      <rect x="-6" y="8" width="12" height="7" fill={accent} />
      {pushing ? (
        <path d="M6 20 L20 12" stroke="#5b6b80" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M-6 18 L-13 26" stroke="#3a4656" strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
  );
}
