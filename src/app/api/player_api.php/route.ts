import { NextRequest, NextResponse } from 'next/server';
import { isValidClientAuth, getRedirectUrl } from '@/lib/proxyUtils';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const username = searchParams.get('username');
  const password = searchParams.get('password');

  // Check customer credentials
  if (!isValidClientAuth(username, password)) {
    return NextResponse.json(
      { user_info: { auth: 0, message: 'Invalid credentials' } },
      { status: 401 }
    );
  }

  // Build the full original request URL
  const fullOriginalUrl = req.url;   // includes all query params

  // Get the redirected URL with real credentials
  const redirectUrl = getRedirectUrl(fullOriginalUrl);

  // Send 302 Redirect - Smarters will connect directly to real provider
  return NextResponse.redirect(redirectUrl, 302);
}

export const POST = GET;
