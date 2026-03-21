// No database – hardcoded values (change here and commit)

export type UpstreamConfig = {
  url: string;
  username: string;
  password: string;
};

export async function getUpstreamConfig(): Promise<UpstreamConfig> {
  return {
    url: 'http://your-real-provider-ip-or-domain:8080',      // ← CHANGE THIS
    username: 'real-username-here',                         // ← CHANGE THIS
    password: 'real-password-here',                         // ← CHANGE THIS
  };
}

export async function saveUpstreamConfig(config: UpstreamConfig): Promise<void> {
  // No-op – saving is done by editing this file and redeploying
  console.log('Config change requested, but no persistent storage. Edit configStore.ts instead.');
  // You can leave this empty or add a log
}
