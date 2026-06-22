import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

const SYSTEM_PROMPT = `You are a startup evaluation expert. Given a startup idea, return a JSON object with this exact shape:
{
  "swot": {
    "strengths": ["string", ...],
    "weaknesses": ["string", ...],
    "opportunities": ["string", ...],
    "threats": ["string", ...]
  },
  "baselineScores": {
    "market": <number 0-10>,
    "feasibility": <number 0-10>,
    "competition": <number 0-10>,
    "revenue": <number 0-10>,
    "risk": <number 0-10>
  },
  "recommendation": "string (2-3 sentences max)",
  "verdict": "pursue" | "pivot" | "abandon"
}
Return ONLY valid JSON. No markdown, no explanation.`;

/**
 * Calls Groq Llama-70B in JSON mode to evaluate a startup idea.
 * @param {string} ideaTitle
 * @param {string} ideaDescription
 * @returns {Promise<Object>} Parsed JSON evaluation
 */
export async function evaluateIdeaWithAI(ideaTitle, ideaDescription) {
  const userMessage = `Startup idea: "${ideaTitle}"\nDescription: ${ideaDescription}`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
    temperature: 0.4,
    max_tokens: 1024,
  });

  const raw = completion.choices[0]?.message?.content;
  if (!raw) throw new Error("Empty response from Groq");

  return JSON.parse(raw);
}
