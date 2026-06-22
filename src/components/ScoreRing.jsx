export function ScoreRing({ score, size = 72, color = "var(--accent)" }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ flexShrink: 0 }}>
      <circle cx="40" cy="40" r={r} fill="none" stroke="var(--bg-surface)" strokeWidth="6" />
      <circle
        cx="40" cy="40" r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 40 40)"
        style={{
          filter: `drop-shadow(0 0 5px ${color}66)`,
          transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      <text x="40" y="44" textAnchor="middle" fontSize="15" fontWeight="800"
        fontFamily="'Plus Jakarta Sans', sans-serif" fill="var(--text-primary)">
        {score}
      </text>
    </svg>
  );
}
