import { Button } from '@/components/button';
import { SERVICES } from '@/lib/services-data';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Crosshair, Activity, Bug, Zap, CheckCircle2 } from 'lucide-react';
import { TypingAnimation } from '@/components/typing-animation';

const ICONS = { Globe: Crosshair, Smartphone: Crosshair, Crosshair, ScanSearch: Activity, Activity, Bug, PlugZap: Zap, Lightbulb: CheckCircle2 } as const;

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-subtle">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,168,107,0.15),transparent_60%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg-secondary px-3.5 py-1.5 text-xs text-fg-light shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-primary animate-pulse" />
              Cybersecurity Technologies — Alexandria, Egypt
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Think Beyond <span className="bg-gradient-to-r from-green-primary to-green-secondary bg-clip-text text-transparent">Defense.</span>
            </h1>
            <p className="mt-6 text-lg text-fg-light max-w-2xl mx-auto">
              <TypingAnimation
                text="Advanced cybersecurity services that help organizations identify vulnerabilities, simulate real-world attacks, and protect their digital assets."
                speed={40}
              />
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button href="/services" className="shadow-lg shadow-green-primary/10 hover:shadow-green-primary/20">Explore Our Services <ArrowRight size={16} /></Button>
              <Button href="/contact" variant="secondary">Talk to Our Team</Button>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Security Built for a Changing Digital World.</h2>
          <p className="mt-4 text-fg-secondary">
            CYSECX helps organizations improve their cybersecurity through offensive security, application security, continuous monitoring, and security awareness. We think like attackers so you can defend like experts.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div className="mx-auto text-center">
            <h2 className="font-display text-3xl font-bold">Core Services</h2>
            <p className="mt-2 text-fg-secondary">Full-spectrum offensive and defensive security.</p>
          </div>
          <Link href="/services" className="hidden sm:inline-flex items-center gap-1 text-sm text-green-primary hover:underline transition-all">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(s => {
            const Icon = ICONS[s.icon as keyof typeof ICONS] ?? ShieldCheck;
            return (
              <Link key={s.slug} href={`/services#${s.slug}`}
                className="group rounded-lg border border-border bg-bg-card p-5 transition-all duration-300 hover:border-green-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-green-primary/5">
                <Icon className="text-green-primary transition-transform duration-300 group-hover:scale-110" size={22} />
                <h3 className="mt-4 font-semibold text-fg group-hover:text-green-primary transition-colors">{s.title}</h3>
                <p className="mt-2 text-sm text-fg-muted line-clamp-2">{s.short}</p>
                <p className="mt-4 inline-flex items-center gap-1 text-xs text-green-primary font-medium group-hover:translate-x-0.5 transition-transform">Learn More <ArrowRight size={12} /></p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WHY */}
      <section className="border-t border-subtle bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-center">Why CYSECX?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Offensive security mindset',
              'Real-world attack simulation',
              'Practical vulnerability discovery',
              'Clear technical reporting',
              'Actionable remediation recommendations',
              'Continuous security improvement',
            ].map(item => (
              <div key={item} className="group flex items-start gap-3 rounded-lg border border-border bg-bg-card p-4 transition-all duration-300 hover:border-green-primary/60 hover:-translate-y-0.5">
                <CheckCircle2 className="shrink-0 text-green-primary transition-transform duration-300 group-hover:scale-110" size={20} />
                <p className="text-fg-light">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-center">How We Work</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            { t: 'Discover', d: "Understand the client's digital environment." },
            { t: 'Assess', d: 'Identify vulnerabilities and security weaknesses.' },
            { t: 'Validate', d: 'Safely verify findings and assess impact.' },
            { t: 'Improve', d: 'Deliver remediation guidance and verification.' },
          ].map((s, i) => (
            <div key={s.t} className="rounded-lg border border-border bg-bg-card p-5 transition-all duration-300 hover:border-green-primary/50">
              <span className="text-xs font-mono text-green-primary">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-fg-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GAME PROMO */}
      <section className="border-t border-subtle">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold">How Cyber-Aware Are You?</h2>
          <p className="mt-3 max-w-2xl mx-auto text-fg-secondary">
            Challenge yourself with five levels of cybersecurity scenarios, from basic phishing detection to advanced social engineering threats.
          </p>
          <div className="mt-8"><Button href="/game">Play the Security Game</Button></div>
        </div>
      </section>

      {/* CYX PROMO */}
      <section className="border-t border-subtle bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold">Meet CyX. Your Cybersecurity Assistant.</h2>
          <p className="mt-3 max-w-2xl mx-auto text-fg-secondary">
            Get help understanding our services, explore cybersecurity concepts, and find the right security solution for your organization.
          </p>
          <p className="mt-6 text-sm text-fg-muted">Click the chat icon at the bottom-right to start.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-gradient-to-br from-bg-secondary to-bg-card p-10 text-center shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,168,107,0.08),transparent_70%)]" aria-hidden="true" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold">Your Digital Security Starts Here.</h2>
            <p className="mt-3 text-fg-secondary max-w-xl mx-auto">Let&apos;s discuss how CYSECX can strengthen your security posture.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button href="/contact">Request a Security Assessment</Button>
              <Button href="/contact" variant="secondary">Contact Our Team</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
