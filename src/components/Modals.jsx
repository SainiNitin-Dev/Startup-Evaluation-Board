import { useState } from "react";

const DIMS = ["market", "feasibility", "competition", "revenue", "risk"];
const DIM_COLORS = ["var(--accent)", "var(--teal)", "var(--lavender)", "var(--emerald)", "var(--amber)"];
const DIM_DESC = {
  market: "How large and accessible is the target market?",
  feasibility: "How technically and operationally feasible is this?",
  competition: "How strong is your competitive advantage?",
  revenue: "How clear and scalable is the revenue model?",
  risk: "How low is the overall risk level?",
};

const OVERLAY = {
  position: "fixed", inset: 0, background: "rgba(42,32,53,0.45)",
  display: "flex", alignItems: "center", justifyContent: "center",
  zIndex: 100, padding: 16, backdropFilter: "blur(6px)",
};
const MODAL = {
  background: "var(--bg-card)", border: "1px solid var(--border)",
  borderRadius: 16, padding: 28, width: "100%", maxWidth: 460,
  boxShadow: "0 24px 80px rgba(42,32,53,0.22)",
};

export function AddIdeaModal({ onAdd, onClose }) {
  const [title, setTitle]             = useState("");
  const [description, setDescription] = useState("");

  return (
    <div style={OVERLAY} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={MODAL}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 800, color: "var(--text-primary)", marginBottom: 4 }}>
          Add New Idea
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 20 }}>
          Scores default to 5 — run AI Evaluate after adding for instant analysis.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 600, display: "block", marginBottom: 6 }}>
              Idea Title *
            </label>
            <input className="dark-input" placeholder="e.g. AI-powered logistics optimizer"
              value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 600, display: "block", marginBottom: 6 }}>
              Description
            </label>
            <textarea className="dark-input" placeholder="Describe your idea in 1–3 sentences…"
              value={description} onChange={(e) => setDescription(e.target.value)}
              rows={3} style={{ resize: "vertical" }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button className="btn-primary" style={{ flex: 1 }}
            onClick={() => { if (title.trim()) { onAdd(title.trim(), description.trim()); onClose(); } }}
            disabled={!title.trim()}>
            Add Idea
          </button>
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export function ScoreEditorModal({ idea, onUpdate, onClose }) {
  const [scores, setScores] = useState({ ...idea.scores });

  return (
    <div style={OVERLAY} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...MODAL, maxWidth: 480 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 800, color: "var(--text-primary)" }}>
            Edit Scores
          </div>
          <span style={{ fontSize: 11, color: "var(--accent)", background: "var(--accent-soft)", border: "1px solid rgba(155,142,199,0.3)", padding: "2px 10px", borderRadius: 999, fontWeight: 700 }}>
            {idea.title}
          </span>
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 22 }}>Rate 0–10. These override AI baseline scores.</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {DIMS.map((dim, i) => (
            <div key={dim}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", textTransform: "capitalize" }}>{dim}</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 8 }}>{DIM_DESC[dim]}</span>
                </div>
                <span style={{
                  fontFamily: "'DM Mono', monospace", fontWeight: 700, fontSize: 16,
                  color: DIM_COLORS[i], minWidth: 20, textAlign: "right",
                }}>{scores[dim]}</span>
              </div>
              <input type="range" min={0} max={10} step={1} value={scores[dim]}
                onChange={(e) => setScores((p) => ({ ...p, [dim]: Number(e.target.value) }))} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>
                <span>0 — Low</span><span>10 — High</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <button className="btn-primary" style={{ flex: 1 }} onClick={() => {
            Object.entries(scores).forEach(([d, v]) => onUpdate(idea.id, d, v));
            onClose();
          }}>Save Scores</button>
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
