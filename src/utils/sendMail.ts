import { BRAND } from '../data/brand';

/* Every order and message is emailed to one inbox through Web3Forms.
   The browser sends it directly (the free plan does not allow server sends). */

let mailKey: Promise<string> | null = null;

/** Look the key up early (e.g. when a form opens) so sending feels instant. */
export function mailKeyGet(): Promise<string> {
  if (!mailKey) {
    mailKey = fetch('/api/mail')
      .then((r) => r.json())
      .then((d: { key?: string }) => {
        if (!d.key) throw new Error('email is not switched on yet');
        return d.key;
      })
      .catch((e) => {
        mailKey = null;
        throw e;
      });
  }
  return mailKey;
}

export async function sendMail(fields: Record<string, string | undefined>): Promise<void> {
  const key = await mailKeyGet();
  const body = new FormData();
  body.set('access_key', key);
  body.set('from_name', 'Té Kombucha website');
  for (const [name, value] of Object.entries(fields)) if (value) body.set(name, value);
  // FormData + keepalive: one request, no preflight, and it carries on if the visitor leaves
  const r = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    keepalive: true,
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout ? AbortSignal.timeout(60000) : undefined,
    body,
  });
  const d: { success?: boolean; message?: string } = await r.json().catch(() => ({}));
  if (!r.ok || d.success !== true) throw new Error(d.message || 'not sent');
}

/** Short code that ties the email, the saved record and the customer's screen together. */
export function newOrderCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return 'TK-' + Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

/** WhatsApp chat link with the whole message encoded ("&" in flavour names would cut it off). */
export function whatsappLink(message: string): string {
  return `https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
