export default function DeveloperCloneScene() {
  return (
    <div className="welcome-clone-stage" aria-hidden="true">
      <svg
        className="dev-scene-svg"
        viewBox="0 0 340 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="deskTopGrad" x1="40" y1="108" x2="300" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3D9A" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#7B5CFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#29D3FF" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="hoodieGrad" x1="80" y1="64" x2="132" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B2D7A" />
            <stop offset="100%" stopColor="#1B1344" />
          </linearGradient>
          <linearGradient id="screenGlow" x1="196" y1="60" x2="110" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#29D3FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#29D3FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="laptopShell" x1="188" y1="60" x2="246" y2="107" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D1742" />
            <stop offset="100%" stopColor="#0D0922" />
          </linearGradient>
          <filter id="neonSoft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Floor Ambient Shadow */}
        <ellipse cx="170" cy="140" rx="126" ry="6" fill="rgba(123, 92, 255, 0.22)" />

        {/* Screen Light Projection Cone */}
        <polygon points="196,63 188,105 112,86 116,42" fill="url(#screenGlow)" />

        {/* Ergonomic Chair */}
        <g className="dev-chair">
          {/* Chair Pedestal & Base */}
          <rect x="97" y="114" width="6" height="22" rx="2" fill="#231B4A" />
          <path d="M 80 138 L 120 138 L 114 134 L 86 134 Z" fill="#2F2560" />
          {/* Chair Backrest */}
          <rect x="70" y="54" width="14" height="52" rx="7" fill="#1C1540" stroke="#7B5CFF" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Chair Seat */}
          <rect x="76" y="102" width="46" height="8" rx="4" fill="#231B4A" />
        </g>

        {/* Developer Legs under table */}
        <path
          d="M 102 102 L 136 102 Q 144 102 144 111 L 144 136"
          stroke="#181238"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sneakers */}
        <rect x="139" y="133" width="16" height="6" rx="3" fill="#29D3FF" fillOpacity="0.85" />

        {/* Desk / Table Structure */}
        <g className="dev-desk">
          {/* Desk Legs */}
          <rect x="54" y="114" width="6" height="26" rx="2" fill="#1E1742" />
          <rect x="280" y="114" width="6" height="26" rx="2" fill="#1E1742" />
          {/* Desk Tabletop */}
          <rect x="42" y="108" width="256" height="7" rx="3.5" fill="#161034" stroke="url(#deskTopGrad)" strokeWidth="1.4" />
        </g>

        {/* Developer Clone Body */}
        <g className="dev-body">
          {/* Back Arm (typing) */}
          <g className="dev-arm-back">
            <path
              d="M 118 75 Q 134 94 166 101"
              stroke="#2C2161"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="168" cy="101" r="4" fill="#F2B89B" />
          </g>

          {/* Torso (Hoodie) */}
          <path
            d="M 86 104 C 86 78, 92 64, 108 64 C 122 64, 128 78, 126 104 Z"
            fill="url(#hoodieGrad)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          {/* Hoodie Collar & Strings */}
          <path d="M 102 64 Q 110 71 118 64" stroke="#7B5CFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="69" x2="114" y2="82" stroke="#29D3FF" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="118" y1="68" x2="120" y2="80" stroke="#FF3D9A" strokeWidth="1.4" strokeLinecap="round" />

          {/* Head Group (animated subtle nod) */}
          <g className="dev-head">
            {/* Neck */}
            <rect x="103" y="55" width="10" height="11" rx="4" fill="#E3A487" />
            {/* Face */}
            <circle cx="110" cy="44" r="14" fill="#F2B89B" />
            {/* Stylized Hair */}
            <path
              d="M 96 42 C 95 30, 107 24, 120 29 C 126 32, 125 40, 122 41 C 118 36, 108 35, 101 40 Z"
              fill="#191336"
            />
            {/* Glasses catching screen reflection */}
            <rect x="113" y="40" width="9" height="6" rx="2" fill="rgba(41, 211, 255, 0.25)" stroke="#29D3FF" strokeWidth="1.3" />
            <line x1="108" y1="43" x2="113" y2="43" stroke="#29D3FF" strokeWidth="1.2" />
            {/* Focused Smile */}
            <path d="M 116 50 Q 119 52 121 50" stroke="#B6765C" strokeWidth="1.4" strokeLinecap="round" />
            {/* Headphones */}
            <path d="M 102 31 C 102 25, 114 25, 114 31" stroke="#7B5CFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <rect x="99" y="38" width="7" height="11" rx="3.5" fill="#231B4A" stroke="#FF3D9A" strokeWidth="1.3" />
            <circle cx="102.5" cy="43.5" r="1.5" fill="#29D3FF" />
          </g>

          {/* Front Arm (typing) */}
          <g className="dev-arm-front">
            <path
              d="M 104 75 Q 118 98 158 103"
              stroke="#463594"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <circle cx="160" cy="103" r="4.2" fill="#F2B89B" />
          </g>
        </g>

        {/* Laptop on Table (3/4 perspective) */}
        <g className="dev-laptop">
          {/* Laptop Keyboard Base */}
          <polygon
            points="146,108 190,107 236,97 190,98"
            fill="#282054"
            stroke="#7B5CFF"
            strokeWidth="1"
          />
          {/* Keyboard Keys Glow Strip */}
          <polygon
            points="160,105 188,104 218,99 190,100"
            fill="rgba(41, 211, 255, 0.2)"
          />
          {/* Laptop Open Screen */}
          <polygon
            points="190,107 236,97 246,55 198,63"
            fill="url(#laptopShell)"
            stroke="#29D3FF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Inner Screen Display with Animated Code Lines */}
          <polygon
            points="194,103 232,95 241,60 202,67"
            fill="#070514"
          />
          {/* Code Lines on Laptop Screen */}
          <g className="dev-screen-code">
            <line x1="205" y1="71" x2="225" y2="67" stroke="#FF3D9A" strokeWidth="2" strokeLinecap="round" />
            <line x1="204" y1="77" x2="233" y2="71" stroke="#29D3FF" strokeWidth="2" strokeLinecap="round" />
            <line x1="203" y1="83" x2="220" y2="79" stroke="#5CF2B0" strokeWidth="2" strokeLinecap="round" />
            <line x1="202" y1="89" x2="228" y2="83" stroke="#7B5CFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="200" y1="95" x2="215" y2="92" stroke="#F4F1FF" strokeWidth="2" strokeLinecap="round" className="dev-cursor-line" />
          </g>
        </g>

        {/* Coffee Mug + Animated Steam */}
        <g className="dev-coffee">
          <rect x="250" y="95" width="13" height="13" rx="2.5" fill="#2A2058" stroke="#FF3D9A" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M 263 98 C 268 98, 268 105, 263 105" stroke="#FF3D9A" strokeOpacity="0.7" strokeWidth="1.4" fill="none" />
          <path className="dev-steam s1" d="M 254 92 Q 252 87 255 83" stroke="#A8A2C8" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path className="dev-steam s2" d="M 259 91 Q 261 86 258 81" stroke="#29D3FF" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>

        {/* Floating Holographic Code Symbols */}
        <g className="dev-holo holo-1" filter="url(#neonSoft)">
          <rect x="148" y="34" width="32" height="18" rx="6" fill="rgba(123, 92, 255, 0.22)" stroke="#7B5CFF" strokeWidth="1" />
          <text x="164" y="47" fill="#29D3FF" fontFamily="monospace" fontSize="10" fontWeight="700" textAnchor="middle">&lt;/&gt;</text>
        </g>

        <g className="dev-holo holo-2" filter="url(#neonSoft)">
          <rect x="242" y="24" width="28" height="18" rx="6" fill="rgba(255, 61, 154, 0.2)" stroke="#FF3D9A" strokeWidth="1" />
          <text x="256" y="36" fill="#FF3D9A" fontFamily="monospace" fontSize="10" fontWeight="700" textAnchor="middle">{'{ }'}</text>
        </g>

        <g className="dev-holo holo-3">
          <circle cx="204" cy="24" r="3" fill="#5CF2B0" />
          <circle cx="272" cy="54" r="2.2" fill="#29D3FF" />
          <circle cx="136" cy="56" r="2" fill="#FF3D9A" />
        </g>
      </svg>
    </div>
  );
}
