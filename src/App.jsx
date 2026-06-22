import { useState } from "react";
import { useAppState } from "./hooks/useAppState";
import { Dashboard }   from "./components/Dashboard";
import { RankingTable } from "./components/RankingTable";
import { SwotPanel }   from "./components/SwotPanel";
import { CompareView } from "./components/CompareView";
import { WeightsPanel } from "./components/WeightsPanel";
import { AddIdeaModal, ScoreEditorModal } from "./components/Modals";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "ranking",   label: "Rankings",  icon: "⇅" },
  { id: "swot",      label: "SWOT",      icon: "◈" },
  { id: "compare",   label: "Compare",   icon: "⇌" },
];

export default function App() {
  const {
    ideas, weights, setWeights,
    activeView, setActiveView,
    addIdea, updateScore, deleteIdea, runAIEvaluation,
  } = useAppState();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingIdeaId, setEditingIdeaId] = useState(null);
  const editingIdea = ideas.find((i) => i.id === editingIdeaId);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header style={{
        background: "var(--bg-card)",
        borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, zIndex: 40,
        boxShadow: "0 1px 6px rgba(42,32,53,0.07)",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", gap: 24,
          height: 58,
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "linear-gradient(135deg, var(--accent), var(--lavender))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 17, boxShadow: "0 2px 10px var(--accent-glow)",
            }}>🚀</div>
            <div>
              <div style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
                fontSize: 14, color: "var(--text-primary)", lineHeight: 1.2,
              }}>Startup Eval Board</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", lineHeight: 1 }}>
                AI + Deterministic Scoring
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", gap: 2, flex: 1 }}>
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setActiveView(n.id)}
                className={`nav-tab ${activeView === n.id ? "active" : ""}`}
              >
                <span style={{ marginRight: 5, opacity: 0.6 }}>{n.icon}</span>
                {n.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <span style={{
              fontSize: 11, color: "var(--text-muted)",
              fontFamily: "'DM Mono', monospace",
              background: "var(--bg-surface)", border: "1px solid var(--border)",
              padding: "3px 10px", borderRadius: 7, fontWeight: 500,
            }}>
              {ideas.length} ideas
            </span>
            <button className="btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
              + Add Idea
            </button>
          </div>
        </div>
      </header>

      {/* ── Body ───────────────────────────────────────────────────── */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px" }}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          {/* Sidebar */}
          <aside style={{ width: 224, flexShrink: 0 }}>
            <WeightsPanel weights={weights} setWeights={setWeights} />
          </aside>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {activeView === "dashboard" && (
              <Dashboard ideas={ideas} onEvaluate={runAIEvaluation} onScore={setEditingIdeaId} />
            )}
            {activeView === "ranking" && (
              <RankingTable ideas={ideas} onEvaluate={runAIEvaluation} onDelete={deleteIdea} />
            )}
            {activeView === "swot"    && <SwotPanel ideas={ideas} />}
            {activeView === "compare" && <CompareView ideas={ideas} weights={weights} />}
          </div>
        </div>
      </main>

      {showAddModal && <AddIdeaModal onAdd={addIdea} onClose={() => setShowAddModal(false)} />}
      {editingIdea  && (
        <ScoreEditorModal idea={editingIdea} onUpdate={updateScore} onClose={() => setEditingIdeaId(null)} />
      )}
    </div>
  );
}
