import { useState } from "react";
import { compareIdeas, getScoreTier } from "../utils/scoring";
import { ScoreRing } from "./ScoreRing";
import { Card, Title, Text, ProgressBar } from "./Tremor";

const DIMS       = ["market", "feasibility", "competition", "revenue", "risk"];
const DIM_COLORS_CSS = ["var(--accent)", "var(--teal)", "var(--lavender)", "var(--emerald)", "var(--amber)"];
const DIM_COLORS = ["violet", "teal", "purple", "emerald", "amber"];

const RING_COLORS = {
  emerald: "var(--emerald)", blue: "var(--accent)",
  yellow:  "var(--amber)",  orange: "#C97040", red: "var(--rose)",
};
const VERDICT_CLASS = { pursue: "verdict-pursue", pivot: "verdict-pivot", abandon: "verdict-abandon" };

function DimRow({ dim, scoreA, scoreB, di }) {
  const diff    = scoreA - scoreB;
  const winnerA = diff > 0, winnerB = diff < 0;
  const colorA  = winnerA ? DIM_COLORS_CSS[di] : "var(--bg-surface)";
  const colorB  = winnerB ? DIM_COLORS_CSS[di] : "var(--bg-surface)";

  return (
    <div style={{
      display: "grid", gridTemplateColumns: "1fr 80px 1fr",
      alignItems: "center", gap: 10, padding: "10px 0",
      borderBottom: "1px solid var(--border)",
    }}>
      {/* A side */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, fontWeight: 700, color: winnerA ? DIM_COLORS_CSS[di] : "var(--text-muted)" }}>
          {scoreA}
        </span>
        <div style={{ width: 80, height: 6, background: "var(--bg-surface)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: `${scoreA * 10}%`, height: "100%", borderRadius: 3, background: colorA, marginLeft: "auto", transition: "width 0.8s" }} />
        </div>
      </div>
      {/* Label */}
      <div style={{ textAlign: "center", fontSize: 11, color: "var(--text-muted)", fontWeight: 700, textTransform: "capitalize", letterSpacing: "0.04em" }}>{dim}</div>
      {/* B side */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 80, height: 6, background: "var(--bg-surface)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: `${scoreB * 10}%`, height: "100%", borderRadius: 3, background: colorB, transition: "width 0.8s" }} />
        </div>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, fontWeight: 700, color: winnerB ? DIM_COLORS_CSS[di] : "var(--text-muted)" }}>
          {scoreB}
        </span>
      </div>
    </div>
  );
}

export function CompareView({ ideas, weights }) {
  const [idA, setIdA] = useState(ideas[0]?.id ?? "");
  const [idB, setIdB] = useState(ideas[1]?.id ?? "");

  const ideaA      = ideas.find((i) => i.id === idA);
  const ideaB      = ideas.find((i) => i.id === idB);
  const comparison = ideaA && ideaB && idA !== idB ? compareIdeas(ideaA, ideaB, weights) : null;

  const tierA = ideaA ? getScoreTier(comparison?.scoreA ?? 0) : null;
  const tierB = ideaB ? getScoreTier(comparison?.scoreB ?? 0) : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Selector */}
      <Card>
        <Title>Side-by-Side Comparison</Title>
        <Text>Select two ideas to compare objectively</Text>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <select value={idA} onChange={(e) => setIdA(e.target.value)} className="dark-input">
            {ideas.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
          </select>
          <select value={idB} onChange={(e) => setIdB(e.target.value)} className="dark-input">
            {ideas.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
          </select>
        </div>
      </Card>

      {idA === idB && (
        <Card style={{ textAlign: "center", color: "var(--text-muted)", padding: "32px 24px" }}>
          Select two <em>different</em> ideas to compare.
        </Card>
      )}

      {comparison && ideaA && ideaB && (
        <>
          {/* Winner banner */}
          <Card style={{ borderLeft: "3px solid var(--emerald)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 24 }}>🏆</span>
              <div>
                <div style={{ fontSize: 11, color: "var(--emerald)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Winner</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 800, color: "var(--text-primary)" }}>
                  {comparison.winner === ideaA.id ? ideaA.title : ideaB.title}
                </div>
              </div>
              <div style={{ marginLeft: "auto", textAlign: "right" }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 24, fontWeight: 700, color: "var(--emerald)" }}>
                  +{comparison.delta}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>points ahead</div>
              </div>
            </div>
          </Card>

          {/* Score cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { idea: ideaA, score: comparison.scoreA, tier: tierA, color: "var(--accent)", isWinner: comparison.winner === ideaA.id },
              { idea: ideaB, score: comparison.scoreB, tier: tierB, color: "var(--teal)",   isWinner: comparison.winner === ideaB.id },
            ].map(({ idea, score, tier, color, isWinner }) => (
              <Card key={idea.id} style={{ border: isWinner ? `1.5px solid ${color}` : undefined }}>
                {isWinner && (
                  <div style={{ fontSize: 11, color, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    ✦ Winner
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <ScoreRing score={score} color={color} size={60} />
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 800, color: "var(--text-primary)" }}>{idea.title}</div>
                    <div style={{ fontSize: 12, color, fontWeight: 700, marginTop: 4 }}>{tier?.label}</div>
                    {idea.verdict && (
                      <span className={`verdict-badge verdict-${idea.verdict}`} style={{ marginTop: 6, display: "inline-flex" }}>
                        {idea.verdict}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Dimension breakdown */}
          <Card>
            <div style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700,
              color: "var(--text-secondary)", marginBottom: 4,
              display: "flex", justifyContent: "space-between",
            }}>
              <span style={{ color: "var(--accent)" }}>{ideaA.title}</span>
              <span>Dimensions</span>
              <span style={{ color: "var(--teal)" }}>{ideaB.title}</span>
            </div>
            {DIMS.map((dim, di) => (
              <DimRow key={dim} dim={dim} scoreA={ideaA.scores[dim]} scoreB={ideaB.scores[dim]} di={di} />
            ))}
          </Card>
        </>
      )}
    </div>
  );
}
