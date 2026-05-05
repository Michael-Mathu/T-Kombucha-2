/**
 * This is an abstract Key-Value store implementation.
 * In a true Serverless environment (like Vercel), global memory is NOT shared reliably
 * between function invocations (the Webhook and the Polling request might hit different instances).
 * 
 * For PRODUCTION: Replace this with Vercel KV (@vercel/kv), Redis, or Supabase.
 * Example with @vercel/kv: 
 *   import { kv } from '@vercel/kv';
 *   await kv.set(key, value, { ex: 3600 });
 */

const memoryCache = new Map<string, any>();

export const kv = {
  get: async (key: string) => {
    // return await kv.get(key); // For Vercel KV
    return memoryCache.get(key);
  },
  set: async (key: string, value: any, options?: { ex: number }) => {
    // return await kv.set(key, value, options); // For Vercel KV
    memoryCache.set(key, value);
    if (options?.ex) {
      setTimeout(() => memoryCache.delete(key), options.ex * 1000);
    }
  }
};
