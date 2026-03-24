import { NextRequest, NextResponse } from 'next/server';
import { isValidClientAuth, getRealUrl } from '@/lib/proxyUtils';

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get('username');
  const password = req.nextUrl.searchParams.get('password');

  if (!isValidClientAuth(username, password)) {
    return NextResponse.json({ 
      user_info: { auth: 0, message: "Invalid credentials" } 
    }, { status: 401 });
  }

  // Redirect to real provider
  const realUrl = getRealUrl(req.url);
  return NextResponse.redirect(realUrl, 302);
}

export const POST = GET;
