"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateShortCode = generateShortCode;
exports.calculateExpiryDate = calculateExpiryDate;
const crypto_1 = __importDefault(require("crypto"));
function generateShortCode(length = 7) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(crypto_1.default.randomInt(0, chars.length));
    }
    return result;
}
function calculateExpiryDate() {
    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + 1);
    return expiry;
}
