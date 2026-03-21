import { NextRequest, NextResponse } from 'next/server';
import { getUpstreamConfig, saveUpstreamConfig } from '@/lib/configStore';

export async function GET(req: NextRequest) {
  const cookieValue = req.cookies.get('admin_auth')?.value;
  console.log('GET admin/config - Cookie admin_auth:', cookieValue); // ← debug log

  if (cookieValue !== '1') {
    return NextResponse.json({ error: 'Unauthorized - no valid cookie' }, { status: 401 });
  }

  const config = await getUpstreamConfig();
  return NextResponse.json(config);
}

export async function POST(req: NextRequest) {
  const cookieValue = req.cookies.get('admin_auth')?.value;
  console.log('POST admin/config - Cookie admin_auth:', cookieValue); // ← debug log

  if (cookieValue !== '1') {
    return NextResponse.json({ error: 'Unauthorized - no valid cookie' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { url, username, password } = body;

    if (!url || !username || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await saveUpstreamConfig({ url, username, password });
    return NextResponse.json({ success: true, message: 'Upstream updated' });
  } catch (err) {
    console.error('Save error:', err);
    return NextResponse.json({ error: 'Failed to save configuration' }, { status: 500 });
  }
}
