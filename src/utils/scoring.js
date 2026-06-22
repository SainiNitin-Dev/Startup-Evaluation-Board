/**
 * Deterministic Scoring Engine
 * All math is local — no AI dependency for numeric scores.
 */

export const DEFAULT_WEIGHTS = {
  market: 0.30,       // Market size & demand
  feasibility: 0.25,  // Technical & operational feasibility
  competition: 0.20,  // Competitive advantage
  revenue: 0.15,      // Revenue potential
  risk: 0.10,         // Risk level (inverted — lower risk = higher score)
};

/**
 * Calculates a weighted composite score (0–100) for a single idea.
 * @param {Object} scores  - Raw scores keyed by dimension (each 0–10)
 * @param {Object} weights - Weight config (must sum to 1.0)
 * @returns {number} Composite score rounded to 1 decimal
 */
export function calculateDeterministicScore(scores, weights = DEFAULT_WEIGHTS) {
  let total = 0;
  for (const [dim, weight] of Object.entries(weights)) {
    const raw = scores[dim] ?? 0;
    total += raw * weight;
  }
  // Scale from 0–10 range to 0–100
  return Math.round(total * 10 * 10) / 10;
}

/**
 * Ranks an array of ideas by their composite score (descending).
 * @param {Array} ideas - Each idea must have a `scores` object
 * @param {Object} weights
 * @returns {Array} Sorted array with `compositeScore` and `rank` appended
 */
export function rankIdeas(ideas, weights = DEFAULT_WEIGHTS) {
  return ideas
    .map((idea) => ({
      ...idea,
      compositeScore: calculateDeterministicScore(idea.scores, weights),
    }))
    .sort((a, b) => b.compositeScore - a.compositeScore)
    .map((idea, idx) => ({ ...idea, rank: idx + 1 }));
}

/**
 * Returns a label and color for a given score.
 */
export function getScoreTier(score) {
  if (score >= 80) return { label: "Excellent", color: "emerald" };
  if (score >= 65) return { label: "Strong", color: "blue" };
  if (score >= 50) return { label: "Moderate", color: "yellow" };
  if (score >= 35) return { label: "Weak", color: "orange" };
  return { label: "Poor", color: "red" };
}

/**
 * Computes a delta summary between two ideas for the comparison view.
 */
export function compareIdeas(ideaA, ideaB, weights = DEFAULT_WEIGHTS) {
  const scoreA = calculateDeterministicScore(ideaA.scores, weights);
  const scoreB = calculateDeterministicScore(ideaB.scores, weights);
  const delta = Math.round((scoreA - scoreB) * 10) / 10;
  return {
    winner: delta >= 0 ? ideaA.id : ideaB.id,
    delta: Math.abs(delta),
    scoreA,
    scoreB,
  };
}
