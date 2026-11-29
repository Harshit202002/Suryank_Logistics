const wheels = [
  [64, 70, 16, 44], [220, 70, 16, 44],
  [62, 196, 18, 40], [220, 196, 18, 40], [62, 244, 18, 40], [220, 244, 18, 40],
  [62, 670, 18, 40], [220, 670, 18, 40], [62, 718, 18, 40], [220, 718, 18, 40],
];
const containers = [
  { y: 268, h: 150, color: '#2F80C1' },
  { y: 426, h: 150, color: '#F6B93B' },
  { y: 584, h: 172, color: '#F57C3B' },
];

/** Decorative top-down truck for domestic road transport. */
export default function TruckIllustration({ label = 'SURYANK', className }) {
  return (
    <svg className={className} viewBox="0 0 300 800" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="nb-rib" width="140" height="12" patternUnits="userSpaceOnUse">
          <rect y="9" width="140" height="3" fill="#000" opacity=".2" />
          <rect width="140" height="2" fill="#fff" opacity=".18" />
        </pattern>
        <linearGradient id="nb-cab" x1="0" x2="1">
          <stop offset="0" stopColor="#CBD7DB" />
          <stop offset=".5" stopColor="#F1F5F6" />
          <stop offset="1" stopColor="#BFCCD1" />
        </linearGradient>
      </defs>
      <g fill="#021A21">
        {wheels.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="5" />
        ))}
      </g>
      <rect x="96" y="160" width="108" height="610" rx="6" fill="#0B2A33" />
      <rect x="80" y="196" width="14" height="44" rx="3" fill="#9FBEC8" />
      <rect x="206" y="196" width="14" height="44" rx="3" fill="#9FBEC8" />
      {containers.map(({ y, h, color }) => (
        <g key={y}>
          <rect x="78" y={y} width="144" height={h} rx="5" fill={color} />
          <rect x="78" y={y} width="144" height={h} fill="url(#nb-rib)" />
          <rect x="79" y={y + 1} width="142" height={h - 2} rx="4" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
        </g>
      ))}
      <text
        x="150" y="350" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontWeight="700"
        fontSize="20" fill="#fff" opacity=".85" transform="rotate(90 150 346)"
      >
        {label}
      </text>
      <rect x="76" y="46" width="148" height="140" rx="22" fill="url(#nb-cab)" />
      <rect x="60" y="94" width="18" height="26" rx="5" fill="#C8D4D8" />
      <rect x="222" y="94" width="18" height="26" rx="5" fill="#C8D4D8" />
      <rect x="88" y="60" width="124" height="34" rx="10" fill="#0B3340" />
      <rect x="94" y="64" width="112" height="6" rx="3" fill="#fff" opacity=".18" />
      <rect x="88" y="108" width="124" height="60" rx="8" fill="#DDE7EA" />
      <rect x="88" y="138" width="124" height="8" fill="#F57C3B" />
      <rect x="80" y="48" width="26" height="9" rx="4" fill="#FFE0C8" />
      <rect x="194" y="48" width="26" height="9" rx="4" fill="#FFE0C8" />
    </svg>
  );
}
