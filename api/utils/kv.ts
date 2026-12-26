/**
 * Key-Value store abstraction.
 * Uses @vercel/kv in production (Redis on Vercel).
 * Falls back to in-memory cache for local development.
 */

import { kv as vercelKv } from '@vercel/kv';

/* Real storage only when the KV variables exist; otherwise memory (local dev).
   Memory is lost between serverless calls, so it is never treated as a record. */
export const hasPersistentStore = Boolean(
  process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN
);
const useMemoryFallback = !hasPersistentStore;

const memoryCache = new Map<string, any>();
const memoryTimeouts = new Map<string, NodeJS.Timeout>();

export const kv = {
  get: async (key: string) => {
    if (!useMemoryFallback) {
      return vercelKv.get(key);
    }
    return memoryCache.get(key);
  },

  set: async (key: string, value: any, options?: { ex: number }) => {
    if (!useMemoryFallback) {
      return vercelKv.set(key, value, options);
    }
    memoryCache.set(key, value);
    if (options?.ex) {
      const existing = memoryTimeouts.get(key);
      if (existing) clearTimeout(existing);
      const timeout = setTimeout(() => memoryCache.delete(key), options.ex * 1000);
      memoryTimeouts.set(key, timeout);
    }
  },

  del: async (key: string) => {
    if (!useMemoryFallback) {
      return vercelKv.del(key);
    }
    memoryCache.delete(key);
    const existing = memoryTimeouts.get(key);
    if (existing) clearTimeout(existing);
    memoryTimeouts.delete(key);
  }
};