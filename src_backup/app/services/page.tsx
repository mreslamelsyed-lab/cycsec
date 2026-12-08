import { SERVICES } from '@/lib/services-data';
import { Button } from '@/components/button';
import { ChevronRight } from 'lucide-react';

export const metadata = { title: 'Services', description: 'CYSECX cybersecurity service catalog.' };

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Security Services</h1>
        <p className="mt-4 text-fg-secondary">
          A full-spectrum offensive and defensive security catalog, delivered with professional reporting and remediation guidance.
        </p>
      </div>

      <div className="mt-16 space-y-20">
        {SERVICES.map(s => (
          <article key={s.slug} id={s.slug} className="scroll-mt-24 border-t border-subtle pt-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{s.title}</h2>
            <p className="mt-3 max-w-3xl text-fg-secondary">{s.short}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-green-primary uppercase tracking-wider">What we test</h3>
                <ul className="mt-3 space-y-2 text-sm text-fg-light">
                  {s.features.map(f => <li key={f} className="flex items-start gap-2"><ChevronRight size={14} className="mt-0.5 shrink-0 text-green-primary" />{f}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-green-primary uppercase tracking-wider">Methodology</h3>
                <ol className="mt-3 space-y-2 text-sm text-fg-light">
                  {s.methodology.map((m, i) => <li key={m} className="flex items-start gap-2"><span className="text-xs font-mono text-fg-muted mt-0.5">{String(i + 1).padStart(2, '0')}</span>{m}</li>)}
                </ol>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-green-primary uppercase tracking-wider">Deliverables</h3>
                <ul className="mt-3 space-y-2 text-sm text-fg-light">
                  {s.deliverables.map(d => <li key={d} className="flex items-start gap-2"><ChevronRight size={14} className="mt-0.5 shrink-0 text-green-primary" />{d}</li>)}
                </ul>
              </div>
            </div>

            {s.faq.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-green-primary uppercase tracking-wider">FAQ</h3>
                <div className="mt-3 space-y-3">
                  {s.faq.map(f => (
                    <details key={f.q} className="rounded-lg border border-border bg-bg-card p-4">
                      <summary className="cursor-pointer text-sm font-medium text-fg">{f.q}</summary>
                      <p className="mt-2 text-sm text-fg-secondary">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Button href="/contact">Request a Quote</Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}