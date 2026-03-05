const { structuredAiResponse } = require('../services/aiService');

const coachRoles = {
  business: 'coach business expert en monétisation',
  career: 'coach carrière spécialisé emploi et CV',
  motivation: 'coach motivation avec objectifs quotidiens',
  learning: 'coach apprentissage spécialisé plans de compétences',
};

async function runCoach(req, res) {
  const { type } = req.params;
  const { prompt } = req.body;
  const role = coachRoles[type] || coachRoles.motivation;
  const output = await structuredAiResponse(prompt, role);
  res.json({ coachType: type, output });
}

module.exports = { runCoach };
