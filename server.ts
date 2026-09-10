import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { apiRouter, centralErrorHandler } from './src/server/routes';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Basic CORS headers
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, Idempotency-Key, x-user-role, x-branch-id, x-branch-name, x-user-id, x-user-name, x-request-id'
    );
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    next();
  });

  // Mount API routes under /api/v1 and alias /api
  app.use('/api/v1', apiRouter);
  app.use('/api', apiRouter);

  // Central API error handler (before Vite middleware)
  app.use(centralErrorHandler);

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Khan Sarafi Financial Backend running on port ${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Fatal failure booting Sarafi Core Server:', err);
  process.exit(1);
});
