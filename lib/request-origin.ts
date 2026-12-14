import { headers } from 'next/headers';

// Public origin of the current request. When self-hosted behind the Cloudflare
// tunnel, request.url carries Next's listen address (localhost:3000) while the
// Host header carries the public hostname. X-Forwarded-Host is ignored on
// purpose: clients can set it.
export async function requestOrigin(requestUrl: string): Promise<string> {
  const h = await headers();
  const host = h.get('host');
  if (!host) return new URL(requestUrl).origin;
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}
