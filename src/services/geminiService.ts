import { Message } from '../types';

export async function getConciergeResponse(history: Message[]): Promise<string> {
  try {
    const res = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history }),
    });

    if (res.status === 429) {
      return "I'm a bit overwhelmed with requests at the moment. Could you wait a few seconds and try again?";
    }

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status} ${detail}`);
    }

    const data = await res.json();
    if (!data.text) {
      throw new Error('Empty response from concierge');
    }
    return data.text;
  } catch (error) {
    console.error('Concierge proxy error:', error);
    return "I apologize, I'm having a bit of trouble processing that request. Could you please try again?";
  }
}
