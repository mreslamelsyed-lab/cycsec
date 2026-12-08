import Link from 'next/link';
import { Logo } from './logo';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-subtle bg-bg-secondary">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-fg-muted max-w-xs">
            Advanced cybersecurity services helping organizations identify vulnerabilities, simulate real-world attacks, and protect their digital assets.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-fg mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-fg-light">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/game">Security Game</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-fg mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-fg-light">
            <li><Link href="/services#web-app-pentest">Web App Pentest</Link></li>
            <li><Link href="/services#mobile-app-pentest">Mobile Pentest</Link></li>
            <li><Link href="/services#red-team">Red Team</Link></li>
            <li><Link href="/services#monitoring">Monitoring</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-fg mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-fg-light">
            <li>{process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'cysecx17@gmail.com'}</li>
            <li>{process.env.NEXT_PUBLIC_COMPANY_PHONE || '+201210709293'}</li>
            <li>{process.env.NEXT_PUBLIC_COMPANY_ADDRESS || 'Alexandria, Egypt'}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-subtle">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} CYSECX. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}