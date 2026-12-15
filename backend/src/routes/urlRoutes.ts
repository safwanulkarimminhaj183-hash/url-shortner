import { Router } from 'express';
import { UrlController } from '../controllers/urlController';

export function createUrlRoutes(urlController: UrlController): Router {
  const router = Router();

  router.post('/shorten', (req, res) => urlController.shortenUrl(req, res));
  router.get('/stats/:shortCode', (req, res) => urlController.getStats(req, res));
  router.delete('/cleanup', (req, res) => urlController.cleanupExpired(req, res));

  return router;
}
