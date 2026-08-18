const axios = require('axios');

const AVAILABLE_TOOLS = {
  calculator: 'Performs math calculations',
  summarizer: 'Summarizes long text',
  none: 'No tool needed, direct answer'
};

async function runAgent(userRequest) {
  const systemPrompt = `You are an AI agent with access to these tools:
${Object.entries(AVAILABLE_TOOLS).map(([k, v]) => `- ${k}: ${v}`).join('\n')}

For the user request, respond ONLY in this exact JSON format, nothing else, no markdown, no extra text:
{
  "toolUsed": "tool_name_or_none",
  "dataAccessed": "brief description of what data/input you used",
  "decision": "what you decided to do",
  "reasoning": "why you made this decision",
  "finalOutput": "your actual answer/response to the user"
}`;

  const response = await axios.post('http://localhost:11434/api/generate', {
    model: 'llama3.1:8b',
    prompt: `${systemPrompt}\n\nUser request: ${userRequest}`,
    stream: false
  });

  const rawText = response.data.response;
  const cleaned = rawText.replace(/```json|```/g, '').trim();

  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  const jsonStr = jsonMatch ? jsonMatch[0] : cleaned;

  let parsed;
  try {
    parsed = JSON.parse(jsonStr);
  } catch (err) {
    throw new Error('Failed to parse agent response: ' + err.message + ' | raw: ' + rawText);
  }

  return parsed;
}

module.exports = { runAgent };