import { useState, useCallback } from "react";
import { DEFAULT_WEIGHTS, rankIdeas } from "../utils/scoring";
import { evaluateIdeaWithAI } from "../lib/groq";

const SAMPLE_IDEAS = [
  {
    id: "1",
    title: "AI Recipe Generator",
    description: "An app that generates personalized recipes based on what's in your fridge using computer vision and LLMs.",
    scores: { market: 7, feasibility: 6, competition: 5, revenue: 7, risk: 6 },
    swot: null,
    recommendation: null,
    verdict: null,
    aiLoading: false,
    aiError: null,
    createdAt: Date.now() - 86400000,
  },
  {
    id: "2",
    title: "B2B Carbon Tracker",
    description: "SaaS platform for SMBs to track, report, and offset their carbon footprint with automated ESG compliance reports.",
    scores: { market: 8, feasibility: 7, competition: 6, revenue: 8, risk: 5 },
    swot: null,
    recommendation: null,
    verdict: null,
    aiLoading: false,
    aiError: null,
    createdAt: Date.now() - 172800000,
  },
];

export function useAppState() {
  const [ideas, setIdeas] = useState(SAMPLE_IDEAS);
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);
  const [activeView, setActiveView] = useState("dashboard"); // dashboard | ranking | compare
  const [compareIds, setCompareIds] = useState([]);

  const rankedIdeas = rankIdeas(ideas, weights);

  // Add a new idea
  const addIdea = useCallback((title, description) => {
    const newIdea = {
      id: Date.now().toString(),
      title,
      description,
      scores: { market: 5, feasibility: 5, competition: 5, revenue: 5, risk: 5 },
      swot: null,
      recommendation: null,
      verdict: null,
      aiLoading: false,
      aiError: null,
      createdAt: Date.now(),
    };
    setIdeas((prev) => [...prev, newIdea]);
    return newIdea.id;
  }, []);

  // Update a single score dimension for an idea
  const updateScore = useCallback((id, dimension, value) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id
          ? { ...idea, scores: { ...idea.scores, [dimension]: Number(value) } }
          : idea
      )
    );
  }, []);

  // Delete an idea
  const deleteIdea = useCallback((id) => {
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
  }, []);

  // Trigger AI evaluation for an idea
  const runAIEvaluation = useCallback(async (id) => {
    const idea = ideas.find((i) => i.id === id);
    if (!idea) return;

    setIdeas((prev) =>
      prev.map((i) => (i.id === id ? { ...i, aiLoading: true, aiError: null } : i))
    );

    try {
      const result = await evaluateIdeaWithAI(idea.title, idea.description);
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === id
            ? {
                ...i,
                aiLoading: false,
                swot: result.swot,
                recommendation: result.recommendation,
                verdict: result.verdict,
                // Merge AI baseline scores — user can override afterward
                scores: result.baselineScores ?? i.scores,
              }
            : i
        )
      );
    } catch (err) {
      setIdeas((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, aiLoading: false, aiError: err.message }
            : i
        )
      );
    }
  }, [ideas]);

  return {
    ideas: rankedIdeas,
    weights,
    setWeights,
    activeView,
    setActiveView,
    compareIds,
    setCompareIds,
    addIdea,
    updateScore,
    deleteIdea,
    runAIEvaluation,
  };
}
