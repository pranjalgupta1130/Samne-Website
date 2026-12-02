import fs from 'fs/promises';
import path from 'path';

function getRedisRestConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ''), token };
  }
  return null;
}

export async function readJsonStore<T>(
  redisKey: string,
  localFilePath: string,
  fallback: T
): Promise<T> {
  const redis = getRedisRestConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${encodeURIComponent(redisKey)}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: string | null };
        if (typeof data.result === 'string') {
          return JSON.parse(data.result) as T;
        }
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  try {
    const raw = await fs.readFile(localFilePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJsonStore<T>(
  redisKey: string,
  localFilePath: string,
  value: T
): Promise<void> {
  const serialized = JSON.stringify(value, null, 2);
  const redis = getRedisRestConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/set/${encodeURIComponent(redisKey)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redis.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(serialized),
    });
    if (!res.ok) {
      throw new Error('Failed to persist state to remote KV store');
    }
    return;
  }

  await fs.mkdir(path.dirname(localFilePath), { recursive: true });
  await fs.writeFile(localFilePath, serialized, 'utf8');
}
