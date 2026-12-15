import validator from 'validator';

export async function validateURL(url: string): Promise<{ valid: boolean; error?: string }> {
  // Check if URL is empty
  if (!url || url.trim() === '') {
    return { valid: false, error: 'URL cannot be empty' };
  }

  // Check URL format
  if (!validator.isURL(url, {
    protocols: ['http', 'https'],
    require_protocol: true,
    require_valid_protocol: true
  })) {
    return { valid: false, error: 'Invalid URL format. Please enter a valid URL starting with http:// or https://' };
  }

  // Extract hostname for validation
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;

    // Block localhost and private IPs
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
      return { valid: false, error: 'Localhost URLs are not allowed' };
    }

    // Block private IP ranges
    if (hostname.startsWith('192.168.') || hostname.startsWith('10.') || hostname.startsWith('172.')) {
      return { valid: false, error: 'Private network URLs are not allowed' };
    }

    // Check for malicious patterns
    if (url.includes('javascript:') || url.includes('data:') || url.includes('file:')) {
      return { valid: false, error: 'Invalid URL protocol detected' };
    }

  } catch (error) {
    return { valid: false, error: 'Invalid URL format' };
  }

  return { valid: true };
}
