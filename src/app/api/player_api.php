import { NextRequest, NextResponse } from 'next/server';
import { isValidClientAuth, proxyXtreamRequest } from '@/lib/proxyUtils';

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams;
  const u = search.get('username');
  const p = search.get('password');

  if (!isValidClientAuth(u, p)) {
    return NextResponse.json({ user_info: { auth: 0 } }, { status: 401 });
  }

  return proxyXtreamRequest(req);
}

export const POST = GET;
