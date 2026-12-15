"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeDatabase = initializeDatabase;
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const dbPath = path_1.default.join(__dirname, 'url-shortener.db');
const initSqlPath = path_1.default.join(__dirname, '../../database/init.sql');
function initializeDatabase() {
    return new Promise((resolve, reject) => {
        const db = new sqlite3_1.default.Database(dbPath, (err) => {
            if (err) {
                reject(err);
                return;
            }
            // Read and execute the SQL schema
            fs_1.default.readFile(initSqlPath, 'utf8', (err, sql) => {
                if (err) {
                    reject(err);
                    return;
                }
                db.exec(sql, (err) => {
                    if (err) {
                        reject(err);
                    }
                    else {
                        resolve(db);
                    }
                });
            });
        });
    });
}
