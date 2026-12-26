import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * GET /api/mail
 * Hands the Web3Forms access key to our own pages only, so the key stays out
 * of the public repository. The key can only send mail TO the owner's inbox.
 * Set WEB3FORMS_KEY in Vercel, then redeploy.
 */
export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  let ours = req.headers['sec-fetch-site'] === 'same-origin';
  if (!ours) {
    try {
      ours = new URL(req.headers.referer ?? '').host === host;
    } catch {
      ours = false;
    }
  }
  if (req.method !== 'GET' || !ours) return res.status(403).json({ ok: false });
  return res.status(200).json({ ok: true, key: (process.env.WEB3FORMS_KEY || '').trim() });
}
