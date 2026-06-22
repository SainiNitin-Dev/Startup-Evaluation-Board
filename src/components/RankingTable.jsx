import { getScoreTier } from "../utils/scoring";
import { ScoreRing } from "./ScoreRing";
import { Card, Title, Text, BadgeDelta, ProgressBar, CategoryBar } from "./Tremor";

const DIMS = ["market", "feasibility", "competition", "revenue", "risk"];
const DIM_COLORS = ["violet", "teal", "purple", "emerald", "amber"];

const RING_COLORS = {
  emerald: "var(--emerald)", blue: "var(--accent)",
  yellow: "var(--amber)",   orange: "#C97040", red: "var(--rose)",
};
const VERDICT_CLASS = { pursue: "verdict-pursue", pivot: "verdict-pivot", abandon: "verdict-abandon" };
const RANK_COLORS   = ["var(--amber)", "var(--text-muted)", "#C97040"];

export function RankingTable({ ideas, onEvaluate, onDelete }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* ── Tremor Metric Summary ───────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {[
          { label: "Ideas Ranked", value: ideas.length, delta: "unchanged" },
          { label: "Highest Score", value: ideas[0]?.compositeScore ?? "—", delta: ideas[0]?.compositeScore >= 65 ? "increase" : "decrease" },
          { label: "Lowest Score",  value: ideas[ideas.length - 1]?.compositeScore ?? "—", delta: "decrease" },
        ].map((m) => (
          <Card key={m.label}>
            <div className="t-metric-label">{m.label}</div>
            <div className="t-metric-value" style={{ fontSize: 28 }}>{m.value}</div>
            <div style={{ marginTop: 6 }}>
              <BadgeDelta deltaType={m.delta}>{m.label}</BadgeDelta>
            </div>
          </Card>
        ))}
      </div>

      {/* ── Evaluation Metrics (Tremor CategoryBar) ─────────── */}
      {ideas.length > 0 && (
        <Card>
          <Title>Evaluation Breakdown — All Ideas</Title>
          <Text>Relative distribution of dimension scores across the portfolio</Text>
          {DIMS.map((dim, di) => {
            const avg = ideas.reduce((s, i) => s + (i.scores[dim] ?? 0), 0) / ideas.length;
            return (
              <div key={dim} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", textTransform: "capitalize" }}>{dim}</span>
                  <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: "var(--text-muted)" }}>avg {avg.toFixed(1)}/10</span>
                </div>
                <ProgressBar value={avg * 10} color={DIM_COLORS[di]} />
              </div>
            );
          })}
        </Card>
      )}

      {/* ── Rankings Table ──────────────────────────────────── */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
          <Title>Idea Rankings</Title>
          <Text>Sorted by composite weighted score — adjust weights in sidebar to rerank live</Text>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Idea</th>
                <th>Score</th>
                {DIMS.map((d) => <th key={d} style={{ textTransform: "capitalize" }}>{d}</th>)}
                <th>Verdict</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((idea) => {
                const tier      = getScoreTier(idea.compositeScore);
                const ringColor = RING_COLORS[tier.color] ?? "var(--accent)";
                const rankColor = RANK_COLORS[idea.rank - 1] ?? "var(--text-muted)";

                return (
                  <tr key={idea.id}>
                    <td>
                      <span style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
                        fontSize: 16, color: rankColor,
                      }}>#{idea.rank}</span>
                    </td>
                    <td style={{ maxWidth: 240 }}>
                      <div style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: 13, marginBottom: 3 }}>{idea.title}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {idea.description}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <ScoreRing score={idea.compositeScore} size={44} color={ringColor} />
                        <div style={{ fontSize: 11, color: ringColor, fontWeight: 700 }}>{tier.label}</div>
                      </div>
                    </td>
                    {DIMS.map((d, di) => (
                      <td key={d}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                          <span style={{
                            fontFamily: "'DM Mono', monospace", fontSize: 13,
                            color: idea.scores[d] >= 7 ? "var(--emerald)" : idea.scores[d] >= 5 ? "var(--text-secondary)" : "var(--rose)",
                            fontWeight: 700,
                          }}>{idea.scores[d]}</span>
                          <ProgressBar value={idea.scores[d] * 10} color={DIM_COLORS[di]} />
                        </div>
                      </td>
                    ))}
                    <td>
                      {idea.verdict
                        ? <span className={`verdict-badge ${VERDICT_CLASS[idea.verdict]}`}>{idea.verdict}</span>
                        : <span style={{ fontSize: 11, color: "var(--text-muted)" }}>—</span>
                      }
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn-primary btn-sm" onClick={() => onEvaluate(idea.id)} disabled={idea.aiLoading}>
                          {idea.aiLoading ? "…" : "✦ AI"}
                        </button>
                        <button className="btn-danger" onClick={() => onDelete(idea.id)}>✕</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
