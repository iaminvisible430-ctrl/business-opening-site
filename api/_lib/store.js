import { Redis } from "@upstash/redis";

let redisClient = null;

function getRedis() {
  const url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL;

  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return null;
  }

  if (!redisClient) {
    redisClient = new Redis({
      url,
      token
    });
  }

  return redisClient;
}

export function hasPersistentStore() {
  return Boolean(getRedis());
}

export async function saveRsvp(record) {
  const redis = getRedis();

  if (!redis) {
    return {
      persisted: false
    };
  }

  await redis.set(`rsvp:${record.id}`, record);
  await redis.lpush("rsvps", record.id);

  return {
    persisted: true
  };
}

export async function checkRateLimit(ip) {
  const redis = getRedis();

  if (!redis) {
    return {
      limited: false,
      remaining: null
    };
  }

  const safeIp = String(ip).replace(/[^a-zA-Z0-9:.-]/g, "_");
  const key = `rate:rsvp:${safeIp}`;

  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, 60 * 10);
  }

  return {
    limited: count > 8,
    remaining: Math.max(0, 8 - count)
  };
}
