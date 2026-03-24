// Simple hardcoded redirector - no database

// CUSTOMER LOGIN (what you type in IPTV Smarters)
export const FIXED_USERNAME = "aroon";      // ← CHANGE THIS TO WHAT YOU WANT
export const FIXED_PASSWORD = "Aroon2014@";     // ← CHANGE THIS TO WHAT YOU WANT

// REAL PROVIDER (the one you actually pay for)
const REAL_BASE_URL = "http://smarter8k.ru";  // ← CHANGE THIS
const REAL_USERNAME = "257041e4941d";                             // ← CHANGE THIS  
const REAL_PASSWORD = "c27cac7231";                             // ← CHANGE THIS

export function isValidClientAuth(username: string | null, password: string | null): boolean {
  return username === FIXED_USERNAME && password === FIXED_PASSWORD;
}

export function getRealUrl(requestUrl: string): string {
  let url = requestUrl;

  // Replace customer credentials with real ones
  url = url.replace(FIXED_USERNAME, REAL_USERNAME);
  url = url.replace(FIXED_PASSWORD, REAL_PASSWORD);

  // Replace the Vercel domain with the real provider domain
  url = url.replace(/https?:\/\/[^/]+/, REAL_BASE_URL);

  return url;
}
