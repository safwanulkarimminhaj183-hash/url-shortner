"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUrlRoutes = createUrlRoutes;
const express_1 = require("express");
function createUrlRoutes(urlController) {
    const router = (0, express_1.Router)();
    router.post('/shorten', (req, res) => urlController.shortenUrl(req, res));
    router.get('/stats/:shortCode', (req, res) => urlController.getStats(req, res));
    router.delete('/cleanup', (req, res) => urlController.cleanupExpired(req, res));
    return router;
}
