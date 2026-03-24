// Simple Redirector - No Database

// CUSTOMER CREDENTIALS (what user types in Smarters)
export const FIXED_USERNAME = "arooniptv";      // ← CHANGE TO WHAT YOU WANT
export const FIXED_PASSWORD = "Aroon2026!";     // ← CHANGE TO WHAT YOU WANT

// REAL PROVIDER (the one you actually use)
const REAL_BASE_URL = "http://cf.business-cloud-8k.ru";   // ← CHANGE IF DIFFERENT
const REAL_USERNAME = "257041e4941d";                     // ← CHANGE TO REAL
const REAL_PASSWORD = "c27cac7231";                       // ← CHANGE TO REAL

export function isValidClientAuth(username: string | null, password: string | null): boolean {
  return username === FIXED_USERNAME && password === FIXED_PASSWORD;
}

export function getRealUrl(originalUrl: string): string {
  let url = originalUrl;

  // Replace customer credentials with real ones
  url = url.replace(FIXED_USERNAME, REAL_USERNAME);
  url = url.replace(FIXED_PASSWORD, REAL_PASSWORD);

  // Replace your Vercel domain with the real provider domain
  url = url.replace(/https?:\/\/[^/]+/, REAL_BASE_URL);

  return url;
}
