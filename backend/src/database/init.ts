import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(__dirname, 'url-shortener.db');
const initSqlPath = path.join(__dirname, '../../database/init.sql');

export function initializeDatabase(): Promise<sqlite3.Database> {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }

      // Read and execute the SQL schema
      fs.readFile(initSqlPath, 'utf8', (err, sql) => {
        if (err) {
          reject(err);
          return;
        }

        db.exec(sql, (err) => {
          if (err) {
            reject(err);
          } else {
            resolve(db);
          }
        });
      });
    });
  });
}
