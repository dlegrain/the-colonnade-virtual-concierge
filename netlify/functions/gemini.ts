import type { Handler } from '@netlify/functions';
import { callGemini, ChatMessage } from '../lib/concierge';

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Missing GEMINI_API_KEY on server' }),
    };
  }

  let history: ChatMessage[];
  try {
    const body = JSON.parse(event.body || '{}');
    history = body.history;
    if (!Array.isArray(history) || history.length === 0) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid history' }) };
    }
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  try {
    const text = await callGemini(history, apiKey);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    };
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    const status = error.message?.includes('429') ? 429 : 500;
    return {
      statusCode: status,
      body: JSON.stringify({ error: error.message || 'Unknown error' }),
    };
  }
};
