import { useState } from "react";
import { Card, Title, Text } from "./Tremor";

const SWOT_CONFIG = {
  strengths:     { cls: "swot-strength",    icon: "💪", label: "Strengths",     color: "var(--emerald)" },
  weaknesses:    { cls: "swot-weakness",    icon: "⚠️",  label: "Weaknesses",    color: "var(--rose)" },
  opportunities: { cls: "swot-opportunity", icon: "🚀", label: "Opportunities", color: "var(--accent)" },
  threats:       { cls: "swot-threat",      icon: "🔥", label: "Threats",       color: "var(--amber)" },
};

function SwotQuadrant({ type, items }) {
  const { cls, icon, label, color } = SWOT_CONFIG[type];
  return (
    <div className={`swot-card ${cls}`} style={{ height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color, fontSize: 13 }}>{label}</span>
      </div>
      {!items?.length ? (
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Run AI Evaluation to populate</div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map((item, i) => (
            <li key={i} style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>
              <span style={{ color, flexShrink: 0, marginTop: 2 }}>▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SwotPanel({ ideas }) {
  const [selectedId, setSelectedId] = useState(ideas[0]?.id ?? "");
  const idea = ideas.find((i) => i.id === selectedId) ?? ideas[0];

  if (!idea) return <div style={{ color: "var(--text-muted)" }}>No ideas yet.</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <Title>SWOT Analysis</Title>
            <Text>AI-generated qualitative breakdown</Text>
          </div>
          <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="dark-input" style={{ width: "auto", minWidth: 220 }}>
            {ideas.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
          </select>
        </div>
      </Card>

      {!idea.swot ? (
        <Card style={{ textAlign: "center", padding: "40px 24px" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🤖</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 800, color: "var(--text-primary)", marginBottom: 8 }}>
            No SWOT data yet
          </div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
            Go to Dashboard and click <strong style={{ color: "var(--accent)" }}>✦ AI Evaluate</strong> on <em>{idea.title}</em>
          </div>
        </Card>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {Object.keys(SWOT_CONFIG).map((type) => (
              <SwotQuadrant key={type} type={type} items={idea.swot[type]} />
            ))}
          </div>

          {idea.recommendation && (
            <Card style={{ borderLeft: "3px solid var(--accent)" }}>
              <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                ✦ AI Recommendation
              </div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>{idea.recommendation}</div>
              {idea.verdict && (
                <div style={{ marginTop: 10 }}>
                  <span className={`verdict-badge verdict-${idea.verdict}`} style={{ fontSize: 12 }}>
                    Final Verdict: {idea.verdict}
                  </span>
                </div>
              )}
            </Card>
          )}
        </>
      )}
    </div>
  );
}
