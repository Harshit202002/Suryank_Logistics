const cols = [10, 64, 118, 172];
const rows = [10, 36, 84, 110];
const colors = [
  ['#F57C3B', '#2F80C1', '#F6B93B', '#DDE7EA'],
  ['#2F80C1', '#DDE7EA', '#F57C3B', '#F6B93B'],
  ['#F6B93B', '#F57C3B', '#2F80C1', '#F57C3B'],
  ['#DDE7EA', '#2F80C1', '#F6B93B', '#2F80C1'],
];

export default function YardIllustration({ className }) {
  return (
    <svg className={className} viewBox="0 0 260 140" role="img" aria-label="City godown and freight hub seen from above">
      <rect width="260" height="140" fill="#0A4A5A" />
      <rect y="62" width="260" height="16" fill="#04242D" />
      {rows.map((y, r) =>
        cols.map((x, c) => <rect key={`${r}-${c}`} x={x} y={y} width="50" height="22" fill={colors[r][c]} />)
      )}
      <rect x="228" width="6" height="140" fill="#000" opacity=".15" />
    </svg>
  );
}
