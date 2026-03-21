import { NextRequest, NextResponse } from 'next/server';
import { getUpstreamConfig } from './configStore';

export const FIXED_USERNAME = process.env.FIXED_USERNAME || 'myuser';
export const FIXED_PASSWORD = process.env.FIXED_PASSWORD || 'secretpass';

export function isValidClientAuth(username: string | null, password: string | null): boolean {
  return username === FIXED_USERNAME && password === FIXED_PASSWORD;
}

export async function proxyXtreamRequest(req: NextRequest): Promise<NextResponse> {
  const config = await getUpstreamConfig();
  const base = config.url.replace(/\/$/, '');

  const params = new URLSearchParams(req.nextUrl.search);
  params.set('username', config.username);
  params.set('password', config.password);

  const target = `${base}/player_api.php?${params}`;

  try {
    const res = await fetch(target, {
      method: req.method,
      headers: { 'User-Agent': 'IPTV-Proxy/1.0' },
    });

    if (!res.ok) return NextResponse.json({ error: 'Upstream failed' }, { status: res.status });

    let data = await res.json();

    if (data.server_info) {
      data.server_info.url = req.headers.get('host') || req.nextUrl.hostname;
      data.server_info.port = '443';
      data.server_info.https_port = '443';
      data.server_info.server_protocol = 'https';
    }

    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Proxy error' }, { status: 500 });
  }
}
