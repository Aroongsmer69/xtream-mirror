// src/lib/proxyUtils.ts
// No database - hardcoded credentials

// CUSTOMER CREDENTIALS (what users type in IPTV Smarters)
export const FIXED_USERNAME = 'aroon';     // ← CHANGE THIS
export const FIXED_PASSWORD = 'Aroon2014@!';    // ← CHANGE THIS

// REAL UPSTREAM PROVIDER (the one you want to mirror)
const REAL_UPSTREAM_URL = 'http://smarter8k.ru';   // ← CHANGE THIS
const REAL_USERNAME = '257041e4941d';                         // ← CHANGE THIS
const REAL_PASSWORD = 'c27cac7231';                      // ← CHANGE THIS

export function isValidClientAuth(username: string | null, password: string | null): boolean {
  return username === FIXED_USERNAME && password === FIXED_PASSWORD;
}

export function getRedirectUrl(originalUrl: string): string {
  // Replace the fake credentials with real ones and return full redirect URL
  let redirectUrl = originalUrl
    .replace(FIXED_USERNAME, REAL_USERNAME)
    .replace(FIXED_PASSWORD, REAL_PASSWORD);

  // Make sure it points to the real upstream
  if (!redirectUrl.includes(REAL_UPSTREAM_URL)) {
    redirectUrl = redirectUrl.replace(
      /https?:\/\/[^/]+/,
      REAL_UPSTREAM_URL
    );
  }

  return redirectUrl;
}
