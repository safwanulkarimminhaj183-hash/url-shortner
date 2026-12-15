import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './database/init';
import { UrlModel } from './models/Url';
import { UrlController } from './controllers/urlController';
import { createUrlRoutes } from './routes/urlRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Initialize database and models
let urlController: UrlController;

async function startServer() {
  try {
    const db = await initializeDatabase();
    const urlModel = new UrlModel(db);
    urlController = new UrlController(urlModel);

    // Health check
    app.get('/health', (req, res) => {
      res.json({ status: 'ok' });
    });

    // API routes
    app.use('/api', createUrlRoutes(urlController));

    // Redirect route for short codes (defined after specific routes)
    app.get('/:shortCode', (req, res) => urlController.redirectUrl(req, res));

    const server = app.listen(PORT, () => {
      console.log(`\n  🚀 Backend server running at:`);
      console.log(`  - Local:   http://localhost:${PORT}`);
      console.log(`  - Health:  http://localhost:${PORT}/health`);
      console.log(`  - API:     http://localhost:${PORT}/api/shorten\n`);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use by another process. Please stop the existing process or use a different PORT.`);
      } else {
        console.error('Server error:', err);
      }
      process.exit(1);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
