'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './logo';
import { Button } from './button';
import { getFirebase } from '@/lib/firebase-client';
import { onAuthStateChanged } from 'firebase/auth';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/game', label: 'Security Game' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    try {
      const { auth } = getFirebase();
      return onAuthStateChanged(auth, setUser);
    } catch { return () => {}; }
  }, []);

  async function logout() {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
      const { auth } = getFirebase();
      await auth.signOut();
      window.location.reload();
    } catch {}
  }

  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-bg-secondary/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="CYSECX home"><Logo /></Link>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <button onClick={logout} className="text-sm text-fg-secondary hover:text-fg">Logout</button>
          ) : (
            <Link href="/login" className="text-sm text-fg-secondary hover:text-fg">Login</Link>
          )}
          <Button href="/contact">Get a Quote</Button>
        </div>
        <button className="lg:hidden p-2 text-fg" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-subtle bg-bg-secondary px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2" aria-label="Mobile">
            {NAV.map(n => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-fg-secondary hover:bg-bg-secondary">
                {n.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-subtle pt-2">
              {user ? (
                <button onClick={logout} className="rounded-md px-3 py-2 text-fg-secondary text-left">Logout</button>
              ) : (
                <Link href="/login" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-fg-secondary">Login</Link>
              )}
              <Button href="/contact" onClick={() => setOpen(false)}>Get a Quote</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}