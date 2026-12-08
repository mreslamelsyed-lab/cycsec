import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { SERVICES } from '@/lib/services-data';
import { initAdminApp } from '@/lib/admin-app';

export const runtime = 'nodejs';

const ALLOWED_SERVICES = new Set<string>([
  ...SERVICES.map(s => s.title),
  'Custom Engagement',
]);

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  businessEmail: z.string().trim().email().max(200),
  companyName: z.string().trim().min(1).max(200),
  jobTitle: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).optional().default(''),
  country: z.string().trim().min(1).max(80),
  service: z.string().trim().min(1).max(120),
  budget: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().min(5).max(3000),
  consent: z.union([z.literal('on'), z.literal('true'), z.literal(true)]),
});

// In-memory fallback limiter. DO NOT rely on this alone in production —
// serverless instances have ephemeral memory. Pair with a Cloudflare
// rate-limiting rule on /api/contact (see docs/CLOUDFLARE_SETUP.md).
const buckets = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function getClientIp(req: NextRequest): string {
  // Only used for rate-limiting; do not trust it for anything security-critical.
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (buckets.get(ip) ?? []).filter(t => now - t < WINDOW_MS);
  if (arr.length >= LIMIT) return true;
  arr.push(now);
  buckets.set(ip, arr);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every(t => now - t >= WINDOW_MS)) buckets.delete(k);
    }
  }
  return false;
}

async function verifyTurnstile(token: string | undefined, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] TURNSTILE_SECRET_KEY is missing in production — rejecting submission');
      return false; // FAIL CLOSED
    }
    return true; // dev-only skip
  }
  if (!token || typeof token !== 'string') return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== 'unknown') body.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data.success === true;
  } catch (e) {
    console.error('[contact] turnstile verify failed', e instanceof Error ? e.message : '');
    return false;
  }
}

interface PersistResult {
  stored: 'firestore' | 'dev' | 'error';
  id?: string;
}

async function persistToFirestore(data: z.infer<typeof schema>): Promise<PersistResult> {
  if (!process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] FIREBASE_ADMIN_SERVICE_ACCOUNT missing in production');
      return { stored: 'error' };
    }
    // Dev-only fallback so local dev works before credentials are configured. NOTHING is saved.
    console.warn('[contact] FIREBASE_ADMIN_SERVICE_ACCOUNT missing — dev mode, submission NOT persisted');
    return { stored: 'dev', id: 'dev-' + Date.now() };
  }
  try {
    const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
    const db = getFirestore(initAdminApp()); // shared Admin initialisation
    const ref = await db.collection('contactSubmissions').add({
      ...data,
      consent: true,
      status: 'new',
      notes: '',
      createdAt: FieldValue.serverTimestamp(),
    });
    return { stored: 'firestore', id: ref.id };
  } catch (e) {
    console.error('[contact] firestore write failed', e instanceof Error ? e.message : '');
    return { stored: 'error' };
  }
}

const NO_STORE = { 'Cache-Control': 'no-store' };

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429, headers: NO_STORE });
    }

    let body: Record<string, unknown>;
    try { body = await req.json(); }
    catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400, headers: NO_STORE }); }

    const token = (req.headers.get('x-turnstile-token') || (body as any).turnstileToken) as string | undefined;
    if (!(await verifyTurnstile(token, ip))) {
      return NextResponse.json({ error: 'Security check failed.' }, { status: 400, headers: NO_STORE });
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', fields: parsed.error.flatten().fieldErrors }, { status: 400, headers: NO_STORE });
    }

    if (!ALLOWED_SERVICES.has(parsed.data.service)) {
      return NextResponse.json({ error: 'Invalid service selection.' }, { status: 400, headers: NO_STORE });
    }

    const result = await persistToFirestore(parsed.data);
    if (result.stored === 'error') {
      return NextResponse.json(
        { error: 'Submission could not be saved. Please try again or email us directly.' },
        { status: 500, headers: NO_STORE }
      );
    }

    return NextResponse.json({ ok: true, id: result.id, stored: result.stored }, { headers: NO_STORE });
  } catch (e) {
    console.error('[contact] unexpected', e instanceof Error ? e.message : '');
    return NextResponse.json({ error: 'Server error.' }, { status: 500, headers: NO_STORE });
  }
}
