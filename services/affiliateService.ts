import { AFFILIATE_TAG } from '../types';

/**
 * Adds or updates the Amazon affiliate tag in a given URL.
 */
export const monetizeUrl = (url: string): string => {
  try {
    const urlObj = new URL(url);
    
    // Check if it's an Amazon URL (basic check)
    if (urlObj.hostname.includes('amazon') || urlObj.hostname.includes('amzn')) {
      urlObj.searchParams.set('tag', AFFILIATE_TAG);
      return urlObj.toString();
    }
    
    return url;
  } catch (e) {
    // If URL is invalid, return original
    return url;
  }
};

export const extractAsin = (url: string): string | null => {
  const match = url.match(/(?:dp|gp\/product)\/([A-Z0-9]{10})/);
  return match ? match[1] : null;
};