import { NextRequest, NextResponse } from 'next/server';
import { isValidClientAuth, getRealUrl } from '@/lib/proxyUtils';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const username = searchParams.get('username');
  const password = searchParams.get('password');

  if (!isValidClientAuth(username, password)) {
    return NextResponse.json(
      { user_info: { auth: 0, message: "Invalid username or password" } },
      { status: 401 }
    );
  }

  // Redirect to real provider with real credentials
  const realUrl = getRealUrl(req.url);

  return NextResponse.redirect(realUrl, 302);
}

export const POST = GET;
