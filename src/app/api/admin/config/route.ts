import { NextRequest, NextResponse } from 'next/server';
import { getUpstreamConfig, saveUpstreamConfig } from '@/lib/configStore';

export async function GET(req: NextRequest) {
  // Debug: log what Vercel actually receives
  const cookieValue = req.cookies.get('admin_auth')?.value;
  console.log('[ADMIN GET] Received cookie admin_auth:', cookieValue || 'MISSING');

  // Also check header as fallback (some Vercel setups strip cookies)
  const authHeader = req.headers.get('x-admin-auth');

  if (cookieValue !== '1' && authHeader !== '1') {
    return NextResponse.json(
      { error: 'Unauthorized - missing or invalid authentication' },
      { status: 401 }
    );
  }

  const config = await getUpstreamConfig();
  return NextResponse.json(config);
}

export async function POST(req: NextRequest) {
  // Debug: log incoming cookie
  const cookieValue = req.cookies.get('admin_auth')?.value;
  console.log('[ADMIN POST] Received cookie admin_auth:', cookieValue || 'MISSING');

  // Fallback to custom header
  const authHeader = req.headers.get('x-admin-auth');

  if (cookieValue !== '1' && authHeader !== '1') {
    return NextResponse.json(
      { error: 'Unauthorized - missing or invalid authentication' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { url, username, password } = body;

    if (!url || !username || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await saveUpstreamConfig({ url, username, password });
    return NextResponse.json({ success: true, message: 'Upstream settings saved' });
  } catch (err) {
    console.error('[ADMIN SAVE ERROR]:', err);
    return NextResponse.json({ error: 'Failed to save - check server logs' }, { status: 500 });
  }
}
