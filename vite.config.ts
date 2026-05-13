import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv, Plugin } from 'vite';

function devApiPlugin(apiKey: string): Plugin {
  return {
    name: 'dev-api-gemini',
    configureServer(server) {
      server.middlewares.use('/api/gemini', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }
        if (!apiKey) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Missing GEMINI_API_KEY in .env.local' }));
          return;
        }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const { history } = JSON.parse(Buffer.concat(chunks).toString() || '{}');

          const mod = await server.ssrLoadModule('/netlify/lib/concierge.ts');
          const text = await mod.callGemini(history, apiKey);

          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ text }));
        } catch (error: any) {
          console.error('[dev-api-gemini]', error);
          const status = error.message?.includes('429') ? 429 : 500;
          res.statusCode = status;
          res.end(JSON.stringify({ error: error.message || 'Unknown error' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), devApiPlugin(env.GEMINI_API_KEY)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
