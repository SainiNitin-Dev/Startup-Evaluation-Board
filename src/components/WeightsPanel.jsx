import { DEFAULT_WEIGHTS } from "../utils/scoring";
import { Card, Title, BadgeDelta, ProgressBar } from "./Tremor";

const DIMS = ["market", "feasibility", "competition", "revenue", "risk"];
const DIM_COLORS = ["violet", "teal", "purple", "emerald", "amber"];

export function WeightsPanel({ weights, setWeights }) {
  const total   = Object.values(weights).reduce((s, v) => s + v, 0);
  const isValid = Math.abs(total - 1.0) < 0.001;

  return (
    <Card style={{ position: "sticky", top: 80, padding: "18px 18px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <Title>Weights</Title>
        <BadgeDelta deltaType={isValid ? "increase" : "decrease"}>
          {Math.round(total * 100)}%
        </BadgeDelta>
      </div>
      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 16 }}>Must sum to 100%</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {DIMS.map((dim, i) => (
          <div key={dim}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "var(--text-secondary)", textTransform: "capitalize", fontWeight: 600 }}>{dim}</span>
              <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--text-primary)" }}>
                {Math.round(weights[dim] * 100)}%
              </span>
            </div>
            <ProgressBar value={weights[dim] * 100} color={DIM_COLORS[i]} />
            <input
              type="range" min={0} max={1} step={0.05}
              value={weights[dim]}
              onChange={(e) => setWeights((p) => ({ ...p, [dim]: Number(e.target.value) }))}
              style={{ width: "100%", marginTop: 6 }}
            />
          </div>
        ))}
      </div>

      {!isValid && (
        <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 10, background: "rgba(196,100,106,0.09)", padding: "6px 10px", borderRadius: 7 }}>
          Weights don't sum to 100%
        </div>
      )}

      <button className="btn-ghost btn-sm" style={{ width: "100%", marginTop: 14 }}
        onClick={() => setWeights({ ...DEFAULT_WEIGHTS })}>
        Reset to Defaults
      </button>
    </Card>
  );
}
