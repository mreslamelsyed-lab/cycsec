
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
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
  consent: z.union([
    z.literal('on'),
    z.literal('true'),
    z.literal(true),
  ]),
});

const buckets = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (buckets.get(ip) ?? []).filter(
    t => now - t < WINDOW_MS
  );

  if (arr.length >= LIMIT) return true;

  arr.push(now);
  buckets.set(ip, arr);

  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every(t => now - t >= WINDOW_MS)) {
        buckets.delete(k);
      }
    }
  }

  return false;
}

async function verifyTurnstile(
  token: string | undefined,
  ip: string | null
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] TURNSTILE_SECRET_KEY missing');
      return false;
    }
    return true;
  }

  if (!token || typeof token !== 'string') return false;

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
    });

    if (ip && ip !== 'unknown') {
      body.append('remoteip', ip);
    }

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!res.ok) return false;

    const data = await res.json();
    return data.success === true;
  } catch (e) {
    console.error(
      '[contact] Turnstile verification failed:',
      e instanceof Error ? e.message : ''
    );
    return false;
  }
}

interface PersistResult {
  stored: 'firestore' | 'dev' | 'error';
  id?: string;
}

async function persistToFirestore(
  data: z.infer<typeof schema>
): Promise<PersistResult> {
  if (!process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] Firebase Admin credentials missing');
      return { stored: 'error' };
    }

    console.warn(
      '[contact] Dev mode: submission NOT persisted to Firestore'
    );

    return { stored: 'dev', id: 'dev-' + Date.now() };
  }

  try {
    const { getFirestore, FieldValue } =
      await import('firebase-admin/firestore');

    const db = getFirestore(initAdminApp());

    const ref = await db.collection('contactSubmissions').add({
      ...data,
      consent: true,
      status: 'new',
      notes: '',
      createdAt: FieldValue.serverTimestamp(),
    });

    return {
      stored: 'firestore',
      id: ref.id,
    };
  } catch (e) {
    console.error(
      '[contact] Firestore write failed:',
      e instanceof Error ? e.message : ''
    );

    return { stored: 'error' };
  }
}

// Escape user-provided values before inserting them into HTML.
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });
}

async function sendContactEmail(
  data: z.infer<typeof schema>
) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    throw new Error('Email service configuration is incomplete.');
  }

  const resend = new Resend(apiKey);

  const fields = [
    ['Full Name', data.fullName],
    ['Business Email', data.businessEmail],
    ['Company Name', data.companyName],
    ['Job Title', data.jobTitle || 'Not provided'],
    ['Phone Number', data.phone || 'Not provided'],
    ['Country', data.country],
    ['Service of Interest', data.service],
    ['Project Budget', data.budget || 'Not provided'],
  ];

  const detailsHtml = fields.map(([label, value]) => `
    <tr>
      <td style="padding:10px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
        ${escapeHtml(value)}
      </td>
    </tr>
  `).join('');

  const timestamp = new Date().toLocaleString('en-GB', {
    timeZone: 'Africa/Cairo',
    dateStyle: 'full',
    timeStyle: 'long',
  });

  const { data: emailData, error } = await resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: data.businessEmail,
    subject: `New CYSECX Inquiry - ${data.service}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#1f2937;">
        <div style="background:#111827;padding:24px;color:white;">
          <h1 style="margin:0;">CYSECX</h1>
          <p style="margin:8px 0 0;">New Website Inquiry</p>
        </div>

        <div style="padding:24px;">
          <h2>Contact Information & Project Details</h2>

          <table style="width:100%;border-collapse:collapse;">
            ${detailsHtml}
          </table>

          <h3 style="margin-top:28px;">Message</h3>
          <div style="padding:16px;background:#f3f4f6;border-radius:8px;white-space:pre-wrap;">
            ${escapeHtml(data.message)}
          </div>

          <h3 style="margin-top:24px;">Consent</h3>
          <p>Visitor consented to CYSECX processing this submission.</p>

          <p style="color:#6b7280;font-size:12px;margin-top:28px;">
            Submitted: ${escapeHtml(timestamp)}
          </p>
        </div>
      </div>
    `,
    text: [
      'New CYSECX Website Inquiry',
      '',
      ...fields.map(([label, value]) => `${label}: ${value}`),
      '',
      'Message:',
      data.message,
      '',
      'Consent: Yes',
      `Submitted: ${timestamp}`,
    ].join('\n'),
  });

  if (error) {
    console.error('[contact] Resend delivery request failed:', error);
    throw new Error('Email notification could not be sent.');
  }

  if (!emailData?.id) {
    throw new Error('Email provider did not return a message ID.');
  }

  return emailData.id;
}

const NO_STORE = { 'Cache-Control': 'no-store' };

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429, headers: NO_STORE }
      );
    }

    let body: Record<string, unknown>;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON' },
        { status: 400, headers: NO_STORE }
      );
    }

    const token = (
      req.headers.get('x-turnstile-token') ||
      body.turnstileToken
    ) as string | undefined;

    if (!(await verifyTurnstile(token, ip))) {
      return NextResponse.json(
        { error: 'Security check failed.' },
        { status: 400, headers: NO_STORE }
      );
    }

    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid input',
          fields: parsed.error.flatten().fieldErrors,
        },
        { status: 400, headers: NO_STORE }
      );
    }

    if (!ALLOWED_SERVICES.has(parsed.data.service)) {
      return NextResponse.json(
        { error: 'Invalid service selection.' },
        { status: 400, headers: NO_STORE }
      );
    }

    // Preserve existing Firestore functionality.
    const result = await persistToFirestore(parsed.data);

    if (result.stored === 'error') {
      return NextResponse.json(
        { error: 'Submission could not be saved. Please try again or email us directly.' },
        { status: 500, headers: NO_STORE }
      );
    }

    // Send email notification.
    let emailId: string;

    try {
      emailId = await sendContactEmail(parsed.data);
    } catch (e) {
      console.error(
        '[contact] Email notification failed:',
        e instanceof Error ? e.message : ''
      );

      return NextResponse.json(
        {
          error: 'Your inquiry was saved, but the email notification failed. Please contact us directly.',
          saved: true,
          id: result.id,
        },
        { status: 502, headers: NO_STORE }
      );
    }

    console.info('[contact] Email accepted by Resend:', emailId);

    return NextResponse.json(
      {
        ok: true,
        id: result.id,
        stored: result.stored,
        emailSent: true,
        emailId,
      },
      { headers: NO_STORE }
    );

  } catch (e) {
    console.error(
      '[contact] Unexpected error:',
      e instanceof Error ? e.message : ''
    );

    return NextResponse.json(
      { error: 'Server error.' },
      { status: 500, headers: NO_STORE }
    );
  }
}
