import { ScoreRing } from "./ScoreRing";
import { getScoreTier } from "../utils/scoring";
import {
  Card, Title, Text, Metric, BadgeDelta,
  ProgressBar, BarChart, Grid, Col, Flex, Divider,
} from "./Tremor";

const RING_COLORS = {
  emerald: "var(--emerald)",
  blue:    "var(--accent)",
  yellow:  "var(--amber)",
  orange:  "#C97040",
  red:     "var(--rose)",
};

const VERDICT_CLASS = { pursue: "verdict-pursue", pivot: "verdict-pivot", abandon: "verdict-abandon" };
const VERDICT_ICON  = { pursue: "↑", pivot: "⟳", abandon: "↓" };

const DIMS       = ["market", "feasibility", "competition", "revenue", "risk"];
const DIM_COLORS = ["violet", "teal", "purple", "emerald", "amber"];
const DIM_HEX    = ["var(--accent)", "var(--teal)", "var(--lavender)", "var(--emerald)", "var(--amber)"];

function MiniBar({ value, color }) {
  return (
    <div style={{ background: "var(--bg-surface)", borderRadius: 3, height: 5, flex: 1 }}>
      <div style={{
        width: `${value * 10}%`, height: "100%", borderRadius: 3,
        background: color, transition: "width 0.8s ease",
      }} />
    </div>
  );
}

function IdeaCard({ idea, onEvaluate, onScore }) {
  const tier      = getScoreTier(idea.compositeScore);
  const ringColor = RING_COLORS[tier.color] ?? "var(--accent)";

  return (
    <div className="card p-5 flex flex-col gap-4" style={{ minHeight: 300 }}>
      {/* Header */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <ScoreRing score={idea.compositeScore} color={ringColor} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{
              background: "var(--bg-surface)", border: "1px solid var(--border)",
              color: "var(--text-muted)", fontSize: 10, fontWeight: 700,
              padding: "1px 7px", borderRadius: 5, letterSpacing: "0.08em",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>#{idea.rank}</span>
            {idea.verdict && (
              <span className={`verdict-badge ${VERDICT_CLASS[idea.verdict]}`}>
                {VERDICT_ICON[idea.verdict]} {idea.verdict}
              </span>
            )}
            <span style={{
              marginLeft: "auto", fontSize: 11,
              color: ringColor, fontWeight: 700,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>{tier.label}</span>
          </div>
          <div style={{
            fontSize: 15, fontWeight: 800, color: "var(--text-primary)",
            fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.3,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>{idea.title}</div>
          <div style={{
            fontSize: 12, color: "var(--text-muted)", marginTop: 4, lineHeight: 1.5,
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>{idea.description}</div>
        </div>
      </div>

      {/* Tremor-style dimension bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {DIMS.map((dim, i) => (
          <div key={dim}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "capitalize", fontWeight: 600 }}>{dim}</span>
              <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: DIM_HEX[i], fontWeight: 600 }}>
                {idea.scores[dim]}/10
              </span>
            </div>
            <ProgressBar value={idea.scores[dim] * 10} color={DIM_COLORS[i]} />
          </div>
        ))}
      </div>

      {/* AI Recommendation */}
      {idea.recommendation && (
        <div style={{
          background: "var(--accent-soft)", border: "1px solid rgba(155,142,199,0.3)",
          borderRadius: 9, padding: "10px 12px", fontSize: 12,
          color: "var(--text-secondary)", lineHeight: 1.6,
        }}>
          <span style={{ color: "var(--accent)", fontWeight: 700 }}>✦ AI → </span>{idea.recommendation}
        </div>
      )}
      {idea.aiError && (
        <div style={{ fontSize: 12, color: "var(--rose)", background: "rgba(196,100,106,0.08)", padding: "8px 12px", borderRadius: 8 }}>
          ⚠ {idea.aiError}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
        <button className="btn-primary btn-sm" onClick={() => onEvaluate(idea.id)} disabled={idea.aiLoading} style={{ flex: 1 }}>
          {idea.aiLoading ? "Analyzing…" : idea.swot ? "✦ Re-evaluate" : "✦ AI Evaluate"}
        </button>
        <button className="btn-ghost btn-sm" onClick={() => onScore(idea.id)}>Edit</button>
      </div>
    </div>
  );
}

export function Dashboard({ ideas, onEvaluate, onScore }) {
  const avg      = ideas.length ? Math.round(ideas.reduce((s, i) => s + i.compositeScore, 0) / ideas.length * 10) / 10 : 0;
  const top      = ideas[0];
  const pursuing = ideas.filter((i) => i.verdict === "pursue").length;
  const pivoting = ideas.filter((i) => i.verdict === "pivot").length;

  // Build chart data for Tremor BarChart
  const chartData = ideas.slice(0, 8).map((idea) => ({
    name: idea.title.length > 14 ? idea.title.slice(0, 13) + "…" : idea.title,
    Score: idea.compositeScore,
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* ── Tremor KPI Cards ─────────────────────────────────────── */}
      <Grid numItems={3}>
        <Card>
          <div className="t-metric-label">Total Ideas</div>
          <Metric>{ideas.length}</Metric>
          <div className="t-metric-sub" style={{ color: "var(--text-muted)" }}>tracked in board</div>
        </Card>

        <Card>
          <div className="t-metric-label">Average Score</div>
          <Metric>{avg || "—"}</Metric>
          <div style={{ marginTop: 6 }}>
            <BadgeDelta deltaType={avg >= 65 ? "increase" : avg > 0 ? "unchanged" : "decrease"}>
              {avg >= 65 ? "On Track" : avg > 0 ? "Needs Work" : "Add ideas"}
            </BadgeDelta>
          </div>
        </Card>

        <Card>
          <div className="t-metric-label">To Pursue</div>
          <Metric>{pursuing}</Metric>
          <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
            {pursuing > 0 && <BadgeDelta deltaType="increase">{pursuing} pursue</BadgeDelta>}
            {pivoting > 0 && <BadgeDelta deltaType="unchanged">{pivoting} pivot</BadgeDelta>}
            {pursuing === 0 && pivoting === 0 && (
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Run AI eval first</span>
            )}
          </div>
        </Card>
      </Grid>

      {/* ── Tremor Bar Chart — Composite Scores ──────────────────── */}
      {ideas.length > 0 && (
        <Card>
          <Title>Composite Score Distribution</Title>
          <Text>Weighted score across all evaluation dimensions</Text>
          <BarChart
            data={chartData}
            index="name"
            categories={["Score"]}
            colors={["violet"]}
            yAxisWidth={36}
            showLegend={false}
          />
        </Card>
      )}

      {/* ── Top idea banner ───────────────────────────────────────── */}
      {top && (
        <Card style={{ borderLeft: "3px solid var(--accent)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ScoreRing score={top.compositeScore} size={56} color="var(--accent)" />
            <div>
              <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                🏆 Top Ranked Idea
              </div>
              <div style={{ fontSize: 19, fontWeight: 800, color: "var(--text-primary)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{top.title}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Composite Score: {top.compositeScore} / 100</div>
            </div>
            {top.verdict && (
              <span className={`verdict-badge ${VERDICT_CLASS[top.verdict]}`} style={{ marginLeft: "auto", fontSize: 13, padding: "5px 14px" }}>
                {VERDICT_ICON[top.verdict]} {top.verdict}
              </span>
            )}
          </div>
        </Card>
      )}

      {/* ── Idea grid ────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {ideas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} onEvaluate={onEvaluate} onScore={onScore} />
        ))}
      </div>
    </div>
  );
}
