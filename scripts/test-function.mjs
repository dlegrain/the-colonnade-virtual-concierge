import { handler } from '../netlify/functions/gemini.ts';

const result = await handler({
  httpMethod: 'POST',
  body: JSON.stringify({
    history: [{ role: 'user', content: 'Are pets allowed?' }],
  }),
}, {});
console.log('status:', result.statusCode);
console.log('body:', result.body?.slice(0, 400));
