import { NextResponse } from 'next/server';

// Server-side gate for the dashboard APIs. Credentials live in environment
// secrets only (DASHBOARD_PASSWORD for the login form, DASHBOARD_TOKEN to sign
// the session cookie and to authenticate scripts) and never reach the browser.
const SESSION_COOKIE = 'dc_dashboard';

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function readCookie(request: Request | undefined, name: string): string {
  const header = request?.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return '';
}

async function hasValidSession(request: Request | undefined): Promise<boolean> {
  const secret = process.env.DASHBOARD_TOKEN || '';
  const value = readCookie(request, SESSION_COOKIE);
  if (!secret || !value) return false;
  const dot = value.indexOf('.');
  if (dot === -1) return false;
  const expires = Number(value.slice(0, dot));
  if (!Number.isFinite(expires) || expires * 1000 <= Date.now()) return false;
  return timingSafeEqual(value.slice(dot + 1), await hmacHex(secret, `dashboard:${expires}`));
}

export async function dashboardAuthError(request?: Request): Promise<NextResponse | null> {
  if (await hasValidSession(request)) return null;

  const expected = process.env.DASHBOARD_TOKEN || '';
  const raw = request?.headers.get('authorization') || request?.headers.get('x-dashboard-token') || '';
  const provided = raw.toLowerCase().startsWith('bearer ') ? raw.slice(7).trim() : raw.trim();
  if (expected && provided && timingSafeEqual(provided, expected)) return null;

  return NextResponse.json({ success: false, message: 'غير مصرح' }, { status: 401 });
}
