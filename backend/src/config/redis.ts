import { Redis } from "ioredis";
import env from "./env";

let redis: Redis | null = null;

export function getRedis(): Redis | null {
  if (!env.redisUrl) return null;
  if (!redis) {
    redis = new Redis(env.redisUrl, {
      maxRetriesPerRequest: null,
    });
  }
  return redis;
}
