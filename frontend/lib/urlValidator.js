import validator from 'validator';
import dns from 'dns';

export async function validateURL(url) {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return { valid: false, error: 'URL cannot be empty' };
  }

  const trimmedUrl = url.trim();

  if (
    !validator.isURL(trimmedUrl, {
      protocols: ['http', 'https'],
      require_protocol: true,
      require_valid_protocol: true,
    })
  ) {
    return {
      valid: false,
      error: 'Invalid URL format. Please enter a valid URL starting with http:// or https://',
    };
  }

  try {
    const urlObj = new URL(trimmedUrl);
    const hostname = urlObj.hostname;

    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
      return { valid: false, error: 'Localhost URLs are not allowed' };
    }

    if (hostname.startsWith('192.168.') || hostname.startsWith('10.') || hostname.startsWith('172.')) {
      return { valid: false, error: 'Private network URLs are not allowed' };
    }

    if (trimmedUrl.includes('javascript:') || trimmedUrl.includes('data:') || trimmedUrl.includes('file:')) {
      return { valid: false, error: 'Invalid URL protocol detected' };
    }

    try {
      await new Promise((resolve, reject) => {
        dns.lookup(hostname, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    } catch {
      return { valid: false, error: 'Domain does not exist or is not reachable' };
    }
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }

  return { valid: true };
}
