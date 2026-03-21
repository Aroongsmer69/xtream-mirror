// No databases – hardcoded values (change here and commit)

export type UpstreamConfig = {
  url: string;
  username: string;
  password: string;
};

export async function getUpstreamConfig(): Promise<UpstreamConfig> {
  return {
    url: 'http://smarter8k.ru',      // ← CHANGE THIS
    username: '2a87b0e4d8e1',                         // ← CHANGE THIS
    password: '5071587020',                         // ← CHANGE THIS
  };
}

export async function saveUpstreamConfig(config: UpstreamConfig): Promise<void> {
  // No-op – saving is done by editing this file and redeploying
  console.log('Config change requested, but no persistent storage. Edit configStore.ts instead.');
  // You can leave this empty or add a log
}
