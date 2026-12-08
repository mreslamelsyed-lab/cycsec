'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/button';
import { isFirebaseConfigured, getFirebase } from '@/lib/firebase-client';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

async function exchangeForSession(idToken: string): Promise<boolean> {
  try {
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) return '/';
  return raw;
}

export function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const next = safeNext(search.get('next'));
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');
  const configured = isFirebaseConfigured();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    setOk('');

    if (!configured) {
      setErr('Firebase is not configured.');
      setBusy(false);
      return;
    }

    if (mode === 'register' && password !== confirmPassword) {
      setErr('Passwords do not match.');
      setBusy(false);
      return;
    }

    try {
      const { auth } = getFirebase();
      const cred =
        mode === 'register'
          ? await createUserWithEmailAndPassword(auth, email, password)
          : await signInWithEmailAndPassword(auth, email, password);

      const idToken = await cred.user.getIdToken();
      const okSession = await exchangeForSession(idToken);
      if (!okSession) {
        setErr('Signed in successfully, but the server session could not be created.');
        setBusy(false);
        return;
      }

      window.location.href = next;
    } catch (e: any) {
      const code = e.code || e.message || '';
      console.error('[auth error]', e);

      if (code.includes('auth/api-key-not-valid')) {
        setErr('Invalid Firebase API key. Check .env.local and restart dev server.');
      } else if (code.includes('auth/user-not-found')) {
        setErr('No account found with that email.');
      } else if (code.includes('auth/wrong-password')) {
        setErr('Incorrect password.');
      } else if (code.includes('auth/email-already-in-use')) {
        setErr('Email already exists.');
      } else if (code.includes('auth/internal-error')) {
        setErr('Firebase internal error. Ensure Email/Password provider is enabled in Firebase Console.');
      } else {
        setErr(e instanceof Error ? e.message : 'Authentication failed.');
      }
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setBusy(true);
    setErr('');
    try {
      const { auth } = getFirebase();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const cred = await signInWithPopup(auth, provider);
      const idToken = await cred.user.getIdToken();
      const okSession = await exchangeForSession(idToken);
      if (!okSession) {
        setErr('Google sign-in succeeded but session could not be created.');
        setBusy(false);
        return;
      }
      window.location.href = next;
    } catch (e: any) {
      console.error('[google auth error]', e);
      const code = e.code || e.message || '';
      if (code.includes('auth/internal-error')) {
        setErr('Google Sign-In is disabled or misconfigured in Firebase Console.');
      } else {
        setErr(e instanceof Error ? e.message : 'Google sign-in failed.');
      }
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!email) {
      setErr('Enter your email first.');
      return;
    }
    setBusy(true);
    setErr('');
    try {
      const { auth } = getFirebase();
      await sendPasswordResetEmail(auth, email);
      setOk('Password reset email sent. Check your inbox.');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Reset failed.');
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
          <CheckCircle2 className="inline mr-1" size={14} /> {ok}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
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
          <label className="block text-sm mb-1">Password</label>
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
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm"
            />
          </div>
        )}
        {err && (
          <div className="flex items-start gap-1 text-xs text-red-400 border border-red-500/30 bg-red-500/10 p-2 rounded">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <div>{err}</div>
          </div>
        )}
        <Button type="submit" disabled={busy}>
          {busy ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </Button>
      </form>

      <div className="mt-4 flex flex-col gap-2 text-center text-sm">
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'login' ? 'register' : 'login'))}
          className="text-green-primary hover:underline"
        >
          {mode === 'login' ? 'Create an account' : 'Have an account? Sign in'}
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={busy}
          className="text-fg-muted hover:text-fg text-xs"
        >
          Forgot password?
        </button>
        <div className="my-2 border-t border-subtle" />
        <button
          type="button"
          onClick={google}
          disabled={busy}
          className="text-fg-light hover:text-fg text-sm"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}