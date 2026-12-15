"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const init_1 = require("./database/init");
const Url_1 = require("./models/Url");
const urlController_1 = require("./controllers/urlController");
const urlRoutes_1 = require("./routes/urlRoutes");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express_1.default.json());
// Initialize database and models
let urlController;
async function startServer() {
    try {
        const db = await (0, init_1.initializeDatabase)();
        const urlModel = new Url_1.UrlModel(db);
        urlController = new urlController_1.UrlController(urlModel);
        // Health check
        app.get('/health', (req, res) => {
            res.json({ status: 'ok' });
        });
        // API routes
        app.use('/api', (0, urlRoutes_1.createUrlRoutes)(urlController));
        // Redirect route for short codes (defined after specific routes)
        app.get('/:shortCode', (req, res) => urlController.redirectUrl(req, res));
        const server = app.listen(PORT, () => {
            console.log(`\n  🚀 Backend server running at:`);
            console.log(`  - Local:   http://localhost:${PORT}`);
            console.log(`  - Health:  http://localhost:${PORT}/health`);
            console.log(`  - API:     http://localhost:${PORT}/api/shorten\n`);
        });
        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`Port ${PORT} is already in use by another process. Please stop the existing process or use a different PORT.`);
            }
            else {
                console.error('Server error:', err);
            }
            process.exit(1);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
