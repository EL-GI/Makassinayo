const { structuredAiResponse } = require('../services/aiService');

async function generatePlan(req, res) {
  const { goal } = req.body;
  const prompt = `Objectif utilisateur: ${goal}. Retourne Goal, Steps, Timeline, Tools needed, Difficulty.`;
  const output = await structuredAiResponse(prompt, 'planificateur stratégique');
  res.json({
    goal,
    plan: {
      Goal: output.summary,
      Steps: output.steps,
      Timeline: '90 jours (modifiable)',
      'Tools needed': output.suggestions,
      Difficulty: 'Medium',
    },
  });
}

module.exports = { generatePlan };
