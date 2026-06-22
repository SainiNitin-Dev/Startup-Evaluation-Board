# 🚀 Startup Eval Board

A hybrid AI + deterministic startup idea evaluation dashboard. Rate, rank, and compare your ideas using a weighted scoring engine — then fire off an AI evaluation to get a full SWOT breakdown, baseline scores, and a pursue/pivot/abandon verdict, all powered by Groq and LLaMA 3.3 70B.

Built with React 19, Tremor analytics components, Tailwind CSS, and Vite.

---

## Features

**Dashboard**
- KPI strip showing total ideas, average score, and AI-recommended pursuits
- Score distribution AreaChart across all tracked ideas
- Idea cards with animated SVG score rings, per-dimension ProgressBars, and AI callouts
- One-click AI evaluation per card

**Rankings**
- BarList summary of top ideas by composite score
- Full sortable table with per-dimension score badges and verdict labels
- Live reranking as you adjust weights in the sidebar

**SWOT Analysis**
- AI-generated strengths, weaknesses, opportunities, and threats per idea
- Recommendation Callout with final pursue / pivot / abandon verdict

**Compare**
- Side-by-side Tremor BarChart breaking down all 5 dimensions
- Winner banner with score delta
- Dynamic selection — compare any two ideas instantly

**Weights Sidebar**
- Adjustable sliders for all 5 scoring dimensions
- Must sum to 100% — live validation badge
- All rankings update in real time

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite 8 |
| Analytics UI | Tremor 3.18.7 (Card, AreaChart, BarChart, BarList, Table, Badge, ProgressBar, Callout) |
| Styling | Tailwind CSS 3 + custom CSS variables |
| Charts | Recharts (via Tremor) |
| AI | Groq SDK — LLaMA 3.3 70B Versatile, JSON mode |
| Fonts | Plus Jakarta Sans + JetBrains Mono |

---

## Scoring Engine

Scoring is fully deterministic and runs locally — no AI required for numeric scores.

Each idea is rated 0–10 across five dimensions:

| Dimension | Default Weight | What it measures |
|---|---|---|
| Market | 30% | Market size and demand accessibility |
| Feasibility | 25% | Technical and operational viability |
| Competition | 20% | Competitive advantage strength |
| Revenue | 15% | Revenue model clarity and scalability |
| Risk | 10% | Overall risk level (lower risk = higher score) |

Composite score formula:

```
compositeScore = Σ (score[dim] × weight[dim]) × 10   →   0 – 100
```

Weights are live-adjustable via the sidebar slider panel and must sum to 100%. Rankings recalculate on every change.

---

## AI Evaluation

When you click **✦ AI Evaluate** on any idea card, a structured JSON prompt is sent to Groq using LLaMA 3.3 70B in `json_object` response mode. The model returns:

```json
{
  "swot": {
    "strengths": ["..."],
    "weaknesses": ["..."],
    "opportunities": ["..."],
    "threats": ["..."]
  },
  "baselineScores": {
    "market": 7,
    "feasibility": 6,
    "competition": 5,
    "revenue": 7,
    "risk": 6
  },
  "recommendation": "2–3 sentence summary.",
  "verdict": "pursue" | "pivot" | "abandon"
}
```

AI baseline scores merge into the idea's scores and can be manually overridden afterward via the Edit modal.

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/SainiNitin-Dev/startup-eval-board.git
cd startup-eval-board
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` is required because Tremor 3.x declares a React 18 peer dep, but the project runs React 19.

### 2. Set up environment

Create a `.env` file in the root:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
```

Get a free API key at [console.groq.com](https://console.groq.com). The free tier is more than enough for personal use.

### 3. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 4. Build

```bash
npm run build
```

---

## Project Structure

```
src/
├── App.jsx                  # Shell, header nav, layout
├── index.css                # Design tokens (CSS vars), Tremor dark overrides, animations
├── components/
│   ├── Dashboard.jsx        # KPI strip, AreaChart, idea card grid
│   ├── RankingTable.jsx     # Tremor Table + BarList summary
│   ├── CompareView.jsx      # BarChart dimension breakdown
│   ├── SwotPanel.jsx        # SWOT quadrants + Callout
│   ├── WeightsPanel.jsx     # Sticky sidebar weight sliders
│   ├── Modals.jsx           # Add idea + score editor modals
│   └── ScoreRing.jsx        # Animated SVG score ring
├── hooks/
│   └── useAppState.js       # All state: ideas, weights, AI eval calls
├── utils/
│   └── scoring.js           # Deterministic scoring, ranking, comparison logic
└── lib/
    └── groq.js              # Groq client + evaluateIdeaWithAI()
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_GROQ_API_KEY` | Yes | Groq API key for LLaMA AI evaluation |

---

## Score Tiers

| Score | Tier | Meaning |
|---|---|---|
| 80 – 100 | Excellent | Strong candidate, pursue aggressively |
| 65 – 79 | Strong | Solid idea, worth developing further |
| 50 – 64 | Moderate | Has potential but needs refinement |
| 35 – 49 | Weak | Significant issues to address |
| 0 – 34 | Poor | Fundamental problems, consider abandoning |

---

## Notes

- All state is in-memory. Refreshing the page resets to two sample ideas. Persistence (Supabase / localStorage) is a planned future addition.
- AI evaluation runs client-side via `dangerouslyAllowBrowser: true` on the Groq SDK. Fine for personal/demo use — move the API call to a server function before making this public.
- The chunk size warning during build is expected. Tremor + Recharts is heavy. Code splitting can be added if needed.
