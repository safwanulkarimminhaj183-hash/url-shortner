"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UrlController = void 0;
const urlGenerator_1 = require("../utils/urlGenerator");
const urlValidator_1 = require("../utils/urlValidator");
class UrlController {
    constructor(urlModel) {
        this.urlModel = urlModel;
    }
    async shortenUrl(req, res) {
        try {
            const { originalUrl, customCode } = req.body;
            // Validate URL
            const validation = await (0, urlValidator_1.validateURL)(originalUrl);
            if (!validation.valid) {
                res.status(400).json({ error: validation.error });
                return;
            }
            // Check if URL already exists
            const existingUrl = await this.urlModel.findByOriginalUrl(originalUrl);
            if (existingUrl) {
                // URL exists - extend expiry and return existing
                const newExpiryDate = (0, urlGenerator_1.calculateExpiryDate)();
                await this.urlModel.updateExpiryDate(existingUrl.short_code, newExpiryDate.toISOString());
                res.status(200).json({
                    shortUrl: `${req.protocol}://${req.get('host')}/${existingUrl.short_code}`,
                    shortCode: existingUrl.short_code,
                    originalUrl: existingUrl.original_url,
                    createdAt: existingUrl.created_at,
                    expiryDate: newExpiryDate.toISOString(),
                    isExisting: true
                });
                return;
            }
            // New URL - create it
            let shortCode;
            if (customCode) {
                // Validate custom code
                if (!/^[a-zA-Z0-9]{4,12}$/.test(customCode)) {
                    res.status(400).json({ error: 'Custom code must be 4-12 alphanumeric characters' });
                    return;
                }
                const isUnique = await this.urlModel.isShortCodeUnique(customCode);
                if (!isUnique) {
                    res.status(409).json({ error: 'This custom code is already taken. Please choose another.' });
                    return;
                }
                shortCode = customCode;
            }
            else {
                // Generate random short code
                let attempts = 0;
                const maxAttempts = 10;
                do {
                    shortCode = (0, urlGenerator_1.generateShortCode)();
                    attempts++;
                } while (!(await this.urlModel.isShortCodeUnique(shortCode)) && attempts < maxAttempts);
                if (attempts >= maxAttempts) {
                    res.status(500).json({ error: 'Failed to generate unique short code. Please try again.' });
                    return;
                }
            }
            const expiryDate = (0, urlGenerator_1.calculateExpiryDate)();
            const now = new Date().toISOString();
            const urlRecord = await this.urlModel.create({
                original_url: originalUrl,
                short_code: shortCode,
                click_count: 0,
                created_at: now,
                expiry_date: expiryDate.toISOString(),
                is_custom: !!customCode ? 1 : 0
            });
            res.status(201).json({
                shortUrl: `${req.protocol}://${req.get('host')}/${shortCode}`,
                shortCode: shortCode,
                originalUrl: urlRecord.original_url,
                createdAt: urlRecord.created_at,
                expiryDate: urlRecord.expiry_date,
                isExisting: false
            });
        }
        catch (error) {
            console.error('Error in shortenUrl:', error);
            res.status(500).json({ error: 'An error occurred while processing your request' });
        }
    }
    async redirectUrl(req, res) {
        try {
            const { shortCode } = req.params;
            const shortCodeStr = Array.isArray(shortCode) ? shortCode[0] : shortCode;
            const urlRecord = await this.urlModel.findByShortCode(shortCodeStr);
            if (!urlRecord) {
                res.status(404).json({ error: 'Short URL not found' });
                return;
            }
            // Check if URL is expired
            const expiryDate = new Date(urlRecord.expiry_date);
            const now = new Date();
            if (now > expiryDate) {
                res.status(404).json({ error: 'This short URL has expired' });
                return;
            }
            // Increment click count
            await this.urlModel.incrementClickCount(shortCodeStr);
            // Redirect with 301 permanent redirect
            res.redirect(301, urlRecord.original_url);
        }
        catch (error) {
            console.error('Error in redirectUrl:', error);
            res.status(500).json({ error: 'An error occurred while redirecting' });
        }
    }
    async getStats(req, res) {
        try {
            const { shortCode } = req.params;
            const shortCodeStr = Array.isArray(shortCode) ? shortCode[0] : shortCode;
            const urlRecord = await this.urlModel.findByShortCode(shortCodeStr);
            if (!urlRecord) {
                res.status(404).json({ error: 'Short URL not found' });
                return;
            }
            res.json({
                originalUrl: urlRecord.original_url,
                shortCode: urlRecord.short_code,
                clickCount: urlRecord.click_count,
                createdAt: urlRecord.created_at,
                expiryDate: urlRecord.expiry_date,
                isCustom: urlRecord.is_custom === 1
            });
        }
        catch (error) {
            console.error('Error in getStats:', error);
            res.status(500).json({ error: 'An error occurred while fetching stats' });
        }
    }
    async cleanupExpired(req, res) {
        try {
            const deletedCount = await this.urlModel.deleteExpired();
            res.json({ message: `Deleted ${deletedCount} expired URLs` });
        }
        catch (error) {
            console.error('Error in cleanupExpired:', error);
            res.status(500).json({ error: 'An error occurred while cleaning up expired URLs' });
        }
    }
}
exports.UrlController = UrlController;
