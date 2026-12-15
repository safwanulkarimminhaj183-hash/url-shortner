import crypto from 'crypto';

export function generateShortCode(length: number = 7): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(crypto.randomInt(0, chars.length));
  }
  return result;
}

export function calculateExpiryDate(): Date {
  const expiry = new Date();
  expiry.setMonth(expiry.getMonth() + 1);
  return expiry;
}
