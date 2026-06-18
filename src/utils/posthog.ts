const POSTHOG_API_KEY = 'phc_orJeBAuMPo4JQdqmjKLGJ4Fc9uwfPPAf3mX9Ft4zRHXh';
const POSTHOG_HOST = 'https://us.i.posthog.com';

type PostHogEvent = {
  event: string;
  properties?: Record<string, unknown>;
  timestamp?: string;
};

function getDistinctId(): string {
  let id = localStorage.getItem('ph_distinct_id');
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    localStorage.setItem('ph_distinct_id', id);
  }
  return id;
}

export async function captureEvent(name: string, properties: Record<string, unknown> = {}) {
  if (!POSTHOG_API_KEY) return;

  const body: PostHogEvent = {
    event: name,
    properties: {
      distinct_id: getDistinctId(),
      ...properties,
    },
    timestamp: new Date().toISOString(),
  };

  try {
    await fetch(`${POSTHOG_HOST}/capture/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, api_key: POSTHOG_API_KEY }),
      keepalive: true,
    });
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('PostHog event failed:', name, err);
    }
  }
}

export const posthog = {
  capture: captureEvent,
};

export default posthog;
