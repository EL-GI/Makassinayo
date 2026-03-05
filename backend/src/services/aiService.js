const OpenAI = require('openai');

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function fallbackResponse(message, mode = 'general') {
  return {
    mode,
    summary: `Réponse locale de démonstration pour: ${message}`,
    steps: ['Clarifier l’objectif', 'Passer à l’action aujourd’hui', 'Mesurer les résultats chaque semaine'],
    suggestions: ['Créer une routine', 'Chercher un mentor', 'Lancer un micro-projet'],
  };
}

async function structuredAiResponse(prompt, systemRole = 'assistant de vie') {
  if (!client) return fallbackResponse(prompt);

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    temperature: 0.7,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: `Tu es un ${systemRole}. Retourne un JSON avec keys: summary, steps (array), suggestions (array).`,
      },
      { role: 'user', content: prompt },
    ],
  });

  const content = completion.choices[0]?.message?.content || '{}';
  return JSON.parse(content);
}

module.exports = { structuredAiResponse };
