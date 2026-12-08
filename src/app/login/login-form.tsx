
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/button';
import {
  isFirebaseConfigured,
  getFirebase,
} from '@/lib/firebase-client';

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth';

import {
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

// Exchange Firebase ID token for a server-side session.
async function exchangeForSession(
  idToken: string
): Promise<boolean> {
  try {
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idToken }),
    });

    return res.ok;
  } catch (error) {
    console.error('[session exchange error]', error);
    return false;
  }
}

// Prevent unsafe external redirects.
function safeNext(raw: string | null): string {
  if (
    !raw ||
    !raw.startsWith('/') ||
    raw.startsWith('//') ||
    raw.includes('\\')
  ) {
    return '/';
  }

  return raw;
}

// Extract Firebase error code safely.
function getErrorCode(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string'
  ) {
    return error.code;
  }

  return 'unknown';
}

// Provide meaningful authentication error messages.
function getAuthErrorMessage(
  code: string,
  provider: 'google' | 'email'
): string {
  switch (code) {
    case 'auth/api-key-not-valid':
    case 'auth/invalid-api-key':
      return 'Invalid Firebase API key. Check your Firebase configuration and restart the development server.';

    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase Authentication. Add localhost to Authorized domains.';

    case 'auth/operation-not-allowed':
      return provider === 'google'
        ? 'Google sign-in is not enabled in Firebase Authentication.'
        : 'Email and password authentication is not enabled in Firebase Authentication.';

    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Allow popups and try again.';

    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled because the popup was closed.';

    case 'auth/cancelled-popup-request':
      return 'Another sign-in popup request is already running. Please try again.';

    case 'auth/user-not-found':
      return 'No account found with that email.';

    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please check your credentials.';

    case 'auth/email-already-in-use':
      return 'An account already exists with this email address.';

    case 'auth/weak-password':
      return 'Your password is too weak. Please choose a stronger password.';

    case 'auth/invalid-email':
      return 'Please enter a valid email address.';

    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a while and try again.';

    case 'auth/network-request-failed':
      return 'Network error. Check your internet connection and try again.';

    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using another sign-in method.';

    case 'auth/internal-error':
      return 'Firebase returned an internal authentication error. Check the browser console for the actual error details.';

    default:
      return `Authentication failed (${code}). Check the browser console for details.`;
  }
}

export function LoginForm() {
  const search = useSearchParams();

  const next = safeNext(search.get('next'));

  const [mode, setMode] = useState<'login' | 'register'>(
    'login'
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');

  const configured = isFirebaseConfigured();

  // Email/password login and registration.
  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setBusy(true);
    setErr('');
    setOk('');

    if (!configured) {
      setErr('Firebase is not configured.');
      setBusy(false);
      return;
    }

    if (
      mode === 'register' &&
      password !== confirmPassword
    ) {
      setErr('Passwords do not match.');
      setBusy(false);
      return;
    }

    try {
      const { auth } = getFirebase();

      const cred =
        mode === 'register'
          ? await createUserWithEmailAndPassword(
              auth,
              email,
              password
            )
          : await signInWithEmailAndPassword(
              auth,
              email,
              password
            );

      const idToken = await cred.user.getIdToken();

      const okSession = await exchangeForSession(idToken);

      if (!okSession) {
        setErr(
          'Signed in successfully, but the server session could not be created.'
        );
        return;
      }

      window.location.href = next;

    } catch (error: unknown) {
      const code = getErrorCode(error);

      console.error('[email authentication error]', {
        code,
        message:
          error instanceof Error
            ? error.message
            : String(error),
        error,
      });

      setErr(getAuthErrorMessage(code, 'email'));

    } finally {
      setBusy(false);
    }
  }

  // Google authentication.
  async function google() {
    if (!configured) {
      setErr('Firebase is not configured.');
      return;
    }

    setBusy(true);
    setErr('');
    setOk('');

    try {
      const { auth } = getFirebase();

      const provider = new GoogleAuthProvider();

      provider.setCustomParameters({
        prompt: 'select_account',
      });

      const cred = await signInWithPopup(
        auth,
        provider
      );

      console.log(
        '[google auth] Firebase authentication successful',
        {
          uid: cred.user.uid,
          email: cred.user.email,
          displayName: cred.user.displayName,
        }
      );

      const idToken = await cred.user.getIdToken();

      const okSession = await exchangeForSession(idToken);

      if (!okSession) {
        setErr(
          'Google sign-in succeeded, but the server session could not be created. Check the server logs.'
        );
        return;
      }

      window.location.href = next;

    } catch (error: unknown) {
      const code = getErrorCode(error);

      console.error('[google auth error]', {
        code,
        message:
          error instanceof Error
            ? error.message
            : String(error),
        name:
          error instanceof Error
            ? error.name
            : undefined,
        error,
      });

      setErr(getAuthErrorMessage(code, 'google'));

    } finally {
      setBusy(false);
    }
  }

  // Password reset.
  async function reset() {
    if (!email) {
      setErr('Enter your email first.');
      return;
    }

    if (!configured) {
      setErr('Firebase is not configured.');
      return;
    }

    setBusy(true);
    setErr('');
    setOk('');

    try {
      const { auth } = getFirebase();

      await sendPasswordResetEmail(auth, email);

      setOk(
        'Password reset email sent. Check your inbox.'
      );

    } catch (error: unknown) {
      const code = getErrorCode(error);

      console.error('[password reset error]', {
        code,
        error,
      });

      setErr(getAuthErrorMessage(code, 'email'));

    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-lg border border-border bg-bg-card p-6">

      {!configured && (
        <div className="mb-4 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
          Firebase not configured.
        </div>
      )}

      {ok && (
        <div className="mb-4 rounded-md border border-green-primary/40 bg-green-subtle/10 px-3 py-2 text-xs text-green-primary">
          <CheckCircle2
            className="inline mr-1"
            size={14}
          />
          {ok}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">

        <div>
          <label className="block text-sm mb-1">
            Email
          </label>

          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">
            Password
          </label>

          <input
            name="password"
            type="password"
            required={mode === 'register'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm"
          />
        </div>

        {mode === 'register' && (
          <div>
            <label className="block text-sm mb-1">
              Confirm Password
            </label>

            <input
              name="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm"
            />
          </div>
        )}

        {err && (
          <div className="flex items-start gap-1 text-xs text-red-400 border border-red-500/30 bg-red-500/10 p-2 rounded">
            <AlertCircle
              size={14}
              className="shrink-0 mt-0.5"
            />

            <div>{err}</div>
          </div>
        )}

        <Button type="submit" disabled={busy}>
          {busy
            ? 'Please wait…'
            : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
        </Button>

      </form>

      <div className="mt-4 flex flex-col gap-2 text-center text-sm">

        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setMode((m) =>
              m === 'login' ? 'register' : 'login'
            );
            setErr('');
            setOk('');
          }}
          className="text-green-primary hover:underline disabled:opacity-50"
        >
          {mode === 'login'
            ? 'Create an account'
            : 'Have an account? Sign in'}
        </button>

        <button
          type="button"
          onClick={reset}
          disabled={busy}
          className="text-fg-muted hover:text-fg text-xs disabled:opacity-50"
        >
          Forgot password?
        </button>

        <div className="my-2 border-t border-subtle" />

        <button
          type="button"
          onClick={google}
          disabled={busy || !configured}
          className="text-fg-light hover:text-fg text-sm disabled:opacity-50"
        >
          {busy
            ? 'Please wait…'
            : 'Continue with Google'}
        </button>

      </div>
    </div>
  );
}
