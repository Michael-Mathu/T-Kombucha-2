/**
 * Key-Value store abstraction.
 * Uses @vercel/kv in production (Redis on Vercel).
 * Falls back to in-memory cache for local development.
 */

const useMemoryFallback = !process.env.KV_URL;

let vercelKv: any;
if (!useMemoryFallback) {
  // Dynamic import to avoid crashing if not installed locally
  try {
    vercelKv = require('@vercel/kv');
  } catch {
    // fall through to memory
  }
}

const memoryCache = new Map<string, any>();
const memoryTimeouts = new Map<string, NodeJS.Timeout>();

export const kv = {
  get: async (key: string) => {
    if (vercelKv?.kv && !useMemoryFallback) {
      return vercelKv.kv.get(key);
    }
    return memoryCache.get(key);
  },

  set: async (key: string, value: any, options?: { ex: number }) => {
    if (vercelKv?.kv && !useMemoryFallback) {
      return vercelKv.kv.set(key, value, options);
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
    if (vercelKv?.kv && !useMemoryFallback) {
      return vercelKv.kv.del(key);
    }
    memoryCache.delete(key);
    const existing = memoryTimeouts.get(key);
    if (existing) clearTimeout(existing);
    memoryTimeouts.delete(key);
  }
};