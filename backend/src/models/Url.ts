import sqlite3 from 'sqlite3';

export interface UrlRecord {
  id?: number;
  original_url: string;
  short_code: string;
  click_count: number;
  created_at: string;
  expiry_date: string;
  is_custom: number;
}

export class UrlModel {
  constructor(private db: sqlite3.Database) {}

  async findByOriginalUrl(originalUrl: string): Promise<UrlRecord | null> {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM urls WHERE original_url = ?',
        [originalUrl],
        (err, row: UrlRecord) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  }

  async findByShortCode(shortCode: string): Promise<UrlRecord | null> {
    return new Promise((resolve, reject) => {
      this.db.get(
        'SELECT * FROM urls WHERE short_code = ?',
        [shortCode],
        (err, row: UrlRecord) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  }

  async create(urlRecord: UrlRecord): Promise<UrlRecord> {
    return new Promise((resolve, reject) => {
      const stmt = this.db.prepare(
        'INSERT INTO urls (original_url, short_code, click_count, created_at, expiry_date, is_custom) VALUES (?, ?, ?, ?, ?, ?)'
      );
      stmt.run(
        [urlRecord.original_url, urlRecord.short_code, urlRecord.click_count, urlRecord.created_at, urlRecord.expiry_date, urlRecord.is_custom ? 1 : 0],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ ...urlRecord, id: this.lastID });
          }
        }
      );
      stmt.finalize();
    });
  }

  async updateExpiryDate(shortCode: string, newExpiryDate: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(
        'UPDATE urls SET expiry_date = ? WHERE short_code = ?',
        [newExpiryDate, shortCode],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    });
  }

  async incrementClickCount(shortCode: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(
        'UPDATE urls SET click_count = click_count + 1 WHERE short_code = ?',
        [shortCode],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    });
  }

  async isShortCodeUnique(shortCode: string): Promise<boolean> {
    const existing = await this.findByShortCode(shortCode);
    return existing === null;
  }

  async deleteExpired(): Promise<number> {
    return new Promise((resolve, reject) => {
      this.db.run(
        'DELETE FROM urls WHERE expiry_date < datetime("now")',
        function(err) {
          if (err) reject(err);
          else resolve(this.changes);
        }
      );
    });
  }
}
