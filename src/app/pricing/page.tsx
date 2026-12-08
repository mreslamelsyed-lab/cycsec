import { PRICING } from '@/lib/pricing-data';
import { Button } from '@/components/button';
import { CheckCircle2 } from 'lucide-react';

export const metadata = { title: 'Pricing', description: 'CYSECX security packages.' };

function fmt(pkg: typeof PRICING[number]) {
  if (pkg.price == null) return 'Request a Custom Quote';
  const fmtPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: pkg.currency, maximumFractionDigits: 0 }).format(pkg.price);
  return pkg.billing === 'monthly' ? `${fmtPrice}/mo` : fmtPrice;
}

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Security Packages</h1>
        <p className="mt-4 text-fg-secondary">
          Professional engagement tiers. Every engagement is scoped to your environment. Approved pricing appears here when configured by CYSECX administrators.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PRICING.filter(p => p.active).map(p => (
          <div key={p.id} className={`relative rounded-xl border bg-bg-card p-8 ${p.highlighted ? 'border-green-primary shadow-lg shadow-green-primary/10' : 'border-border'}`}>
            {p.highlighted && (
              <span className="absolute -top-3 left-8 rounded-full bg-green-primary px-3 py-1 text-xs font-semibold text-white">Most Popular</span>
            )}
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-2 text-sm text-fg-secondary">{p.description}</p>
            <p className="mt-6 font-display text-2xl font-bold text-fg">{fmt(p)}</p>
            <ul className="mt-6 space-y-3 text-sm text-fg-light">
              {p.features.map(f => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8"><Button href="/contact" variant={p.highlighted ? 'primary' : 'secondary'}>{p.cta}</Button></div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-border bg-gradient-to-br from-bg-secondary to-bg-card p-10 text-center">
        <h2 className="font-display text-2xl font-bold">Custom Security Solutions</h2>
        <p className="mt-3 text-fg-secondary max-w-xl mx-auto">
          Have a unique environment or requirement? We build tailored engagement plans for enterprise clients.
        </p>
        <div className="mt-6"><Button href="/contact">Talk to Our Team</Button></div>
      </div>
    </div>
  );
}