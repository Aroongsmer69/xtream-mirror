import { kv } from '@vercel/kv';

const CONFIG_KEY = 'iptv:upstream';

export type UpstreamConfig = {
  url: string;
  username: string;
  password: string;
};

export async function getUpstreamConfig(): Promise<UpstreamConfig> {
  try {
    const stored = await kv.get<UpstreamConfig>(CONFIG_KEY);
    if (stored && stored.url && stored.username && stored.password) {
      return stored;
    }
  } catch (err) {
    console.error('KV read error:', err);
  }
  return {
    url: process.env.UPSTREAM_URL || 'http://fallback:8080',
    username: process.env.UPSTREAM_USERNAME || 'fallback',
    password: process.env.UPSTREAM_PASSWORD || 'fallback123',
  };
}

export async function saveUpstreamConfig(config: UpstreamConfig): Promise<void> {
  await kv.set(CONFIG_KEY, config, { ex: 7776000 });
}
