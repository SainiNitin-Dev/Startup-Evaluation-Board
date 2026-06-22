/**
 * Tremor-style components — built natively on top of the project's CSS variables
 * so no npm install is required. API surface matches @tremor/react where used.
 */

// ── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, className = "", style = {} }) {
  return (
    <div className={`t-card ${className}`} style={style}>
      {children}
    </div>
  );
}

// ── Title / Text ─────────────────────────────────────────────────────────────
export function Title({ children }) {
  return (
    <div style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 16, fontWeight: 800,
      color: "var(--text-primary)", marginBottom: 2,
    }}>
      {children}
    </div>
  );
}
export function Text({ children, className = "" }) {
  return (
    <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }} className={className}>
      {children}
    </div>
  );
}

// ── Metric ───────────────────────────────────────────────────────────────────
export function Metric({ children }) {
  return <div className="t-metric-value">{children}</div>;
}

// ── BadgeDelta ────────────────────────────────────────────────────────────────
const DELTA_ICONS = { increase: "↑", decrease: "↓", unchanged: "→", moderateIncrease: "↑", moderateDecrease: "↓" };
const DELTA_CLS   = {
  increase: "t-badge-increase", moderateIncrease: "t-badge-increase",
  decrease: "t-badge-decrease", moderateDecrease: "t-badge-decrease",
  unchanged: "t-badge-neutral",
};

export function BadgeDelta({ deltaType = "unchanged", children }) {
  return (
    <span className={`t-badge ${DELTA_CLS[deltaType] ?? "t-badge-neutral"}`}>
      {DELTA_ICONS[deltaType]} {children}
    </span>
  );
}

// ── ProgressBar ───────────────────────────────────────────────────────────────
const TREMOR_COLORS = {
  violet:  "var(--accent)",
  teal:    "var(--teal)",
  purple:  "var(--lavender)",
  emerald: "var(--emerald)",
  amber:   "var(--amber)",
  rose:    "var(--rose)",
};

export function ProgressBar({ value, color = "violet", showAnimation = true }) {
  const bg = TREMOR_COLORS[color] ?? color;
  return (
    <div className="t-progress-track">
      <div
        className="t-progress-fill"
        style={{ width: `${Math.min(100, value)}%`, background: bg }}
      />
    </div>
  );
}

// ── BarChart ──────────────────────────────────────────────────────────────────
const DEFAULT_COLORS = ["violet", "teal", "purple", "emerald", "amber"];

export function BarChart({ data, index, categories, colors = DEFAULT_COLORS, yAxisWidth = 40, showLegend = true }) {
  const vals = data.map((d) => categories.map((c) => d[c] ?? 0)).flat();
  const maxVal = Math.max(...vals, 1);
  const CHART_H = 140;

  return (
    <div>
      {/* Legend */}
      {showLegend && categories.length > 1 && (
        <div style={{ display: "flex", gap: 14, marginBottom: 12, flexWrap: "wrap" }}>
          {categories.map((cat, i) => (
            <div key={cat} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text-secondary)", fontWeight: 600 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: TREMOR_COLORS[colors[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]] }} />
              {cat}
            </div>
          ))}
        </div>
      )}

      {/* Bars */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: CHART_H + 32, paddingTop: 8 }}>
        {/* Y axis */}
        <div style={{ width: yAxisWidth, flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", height: CHART_H, alignItems: "flex-end" }}>
          {[maxVal, Math.round(maxVal * 0.5), 0].map((v) => (
            <span key={v} style={{ fontSize: 9, color: "var(--text-muted)", fontFamily: "'DM Mono', monospace" }}>{v}</span>
          ))}
        </div>

        {/* Columns */}
        <div style={{ flex: 1, display: "flex", gap: 6, alignItems: "flex-end", height: CHART_H + 20 }}>
          {data.map((row) => (
            <div key={row[index]} className="t-bar-col" style={{ height: "100%", justifyContent: "flex-end" }}>
              <div style={{ display: "flex", gap: 3, alignItems: "flex-end", flex: 1 }}>
                {categories.map((cat, ci) => {
                  const v = row[cat] ?? 0;
                  const pct = (v / maxVal) * CHART_H;
                  const bg = TREMOR_COLORS[colors[ci] ?? DEFAULT_COLORS[ci % DEFAULT_COLORS.length]];
                  return (
                    <div key={cat} title={`${cat}: ${v}`} style={{
                      flex: 1, height: pct, background: bg,
                      borderRadius: "4px 4px 0 0", minHeight: 2, transition: "height 0.8s ease",
                      opacity: 0.9,
                    }} />
                  );
                })}
              </div>
              <span className="t-bar-label">{row[index]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CategoryBar ───────────────────────────────────────────────────────────────
export function CategoryBar({ values, colors = ["violet", "teal", "purple", "emerald", "amber"], className = "" }) {
  const total = values.reduce((s, v) => s + v, 0) || 1;
  return (
    <div className={`t-cat-bar ${className}`}>
      {values.map((v, i) => (
        <div key={i} style={{
          width: `${(v / total) * 100}%`,
          background: TREMOR_COLORS[colors[i % colors.length]] ?? colors[i % colors.length],
        }} />
      ))}
    </div>
  );
}

// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider() {
  return <div style={{ borderBottom: "1px solid var(--border)", margin: "14px 0" }} />;
}

// ── Grid ─────────────────────────────────────────────────────────────────────
export function Grid({ children, numItems = 3, style = {} }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${numItems}, 1fr)`, gap: 14, ...style }}>
      {children}
    </div>
  );
}

// ── Col ──────────────────────────────────────────────────────────────────────
export function Col({ children, numColSpan = 1, style = {} }) {
  return (
    <div style={{ gridColumn: `span ${numColSpan}`, ...style }}>
      {children}
    </div>
  );
}

// ── Flex ─────────────────────────────────────────────────────────────────────
export function Flex({ children, justifyContent = "between", alignItems = "center", style = {} }) {
  const jc = { between: "space-between", start: "flex-start", end: "flex-end", center: "center" };
  return (
    <div style={{ display: "flex", justifyContent: jc[justifyContent] ?? justifyContent, alignItems, ...style }}>
      {children}
    </div>
  );
}

// ── Sparkline (mini line) ─────────────────────────────────────────────────────
export function Sparkline({ data, color = "violet", width = 100, height = 36 }) {
  const bg = TREMOR_COLORS[color] ?? color;
  if (!data || data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={bg} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
