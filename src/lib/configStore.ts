import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const CONFIG_KEY = 'iptv:upstream';

export type UpstreamConfig = {
  url: string;
  username: string;
  password: string;
};

export async function getUpstreamConfig(): Promise<UpstreamConfig> {
  try {
    const stored = await redis.get<UpstreamConfig>(CONFIG_KEY);
    if (stored && stored.url && stored.username && stored.password) {
      return stored;
    }
  } catch (err) {
    console.error('Redis read error:', err);
  }

  // Fallback to env vars if nothing in Redis or error
  return {
    url: process.env.UPSTREAM_URL || 'http://fallback:8080',
    username: process.env.UPSTREAM_USERNAME || 'fallback',
    password: process.env.UPSTREAM_PASSWORD || 'fallback123',
  };
}

export async function saveUpstreamConfig(config: UpstreamConfig): Promise<void> {
  await redis.set(CONFIG_KEY, config, { ex: 7776000 }); // ~90 days expiry
}
