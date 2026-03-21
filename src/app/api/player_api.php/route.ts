import { NextRequest, NextResponse } from 'next/server';
import { isValidClientAuth, proxyXtreamRequest } from '@/lib/proxyUtils';

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams;
  const username = search.get('username');
  const password = search.get('password');

  if (!isValidClientAuth(username, password)) {
    return NextResponse.json(
      { user_info: { auth: 0, message: 'Invalid credentials' } },
      { status: 401 }
    );
  }

  return proxyXtreamRequest(req);
}

// Some apps send POST requests (rare but possible)
export const POST = GET;
