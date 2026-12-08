import { cookies } from 'next/headers';
import { getAuth } from 'firebase-admin/auth';
import { initAdminApp } from './admin-app';

export interface SessionUser {
  uid: string;
  email?: string;
  isAdmin: boolean;
}

const SESSION_COOKIE = '__session';

export function getSessionCookieName(): string { return SESSION_COOKIE; }

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;
  if (!session) return null;
  try {
    const app = initAdminApp();
    const decoded = await getAuth(app).verifySessionCookie(session, true);
    return {
      uid: decoded.uid,
      email: decoded.email,
      isAdmin: decoded.admin === true,
    };
  } catch {
    return null;
  }
}

export class AuthError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new AuthError('Authentication required', 401);
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new AuthError('Authentication required', 401);
  if (!user.isAdmin) throw new AuthError('Forbidden', 403);
  return user;
}

export function authErrorResponse(err: unknown): { status: number; body: { error: string } } {
  if (err instanceof AuthError) {
    return { status: err.status, body: { error: err.message } };
  }
  return { status: 500, body: { error: 'Server error' } };
}
