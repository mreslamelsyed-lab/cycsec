import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAuth } from 'firebase-admin/auth';
import { initAdminApp } from '@/lib/admin-app';
import { getSessionCookieName } from '@/lib/auth-server';

export const runtime = 'nodejs';

// Session cookie lasts 5 days
const SESSION_MS = 5 * 24 * 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  try {
    const { idToken } = await req.json();
    if (!idToken || typeof idToken !== 'string') {
      console.error('[auth/session] missing idToken');
      return NextResponse.json({ error: 'Missing idToken' }, { status: 400 });
    }

    const app = initAdminApp();
    const auth = getAuth(app);

    // Verify the Firebase ID token. `true` checks revocation.
    const decoded = await auth.verifyIdToken(idToken, true);

    // Create a server-side session cookie that identifies the user.
    const cookie = await auth.createSessionCookie(idToken, { expiresIn: SESSION_MS });

    // The cookie is HttpOnly and never exposed to JavaScript.
    cookies().set(getSessionCookieName(), cookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: SESSION_MS / 1000,
      path: '/',
    });

    return NextResponse.json({ ok: true, uid: decoded.uid, admin: decoded.admin === true });
  } catch (e) {
    console.error('[auth/session] failed with error:', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Authentication failed' }, { status: 401 });
  }
}

export async function DELETE() {
  try {
    cookies().delete(getSessionCookieName());
  } catch {
    // ignore
  }
  return NextResponse.json({ ok: true });
}
