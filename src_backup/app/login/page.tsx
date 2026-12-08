import { Suspense } from 'react';
import { LoginForm } from './login-form';

export const metadata = { title: 'Login' };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-center">Welcome back</h1>
      <p className="mt-2 text-center text-sm text-fg-light">Log in to track your game progress and saved achievements.</p>
      <div className="mt-8">
        {/* LoginForm uses useSearchParams(), which requires a Suspense boundary for static rendering. */}
        <Suspense fallback={null}><LoginForm /></Suspense>
      </div>
    </div>
  );
}
