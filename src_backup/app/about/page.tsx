import { Button } from '@/components/button';
import { Users, Target, Eye, Heart, Shield } from 'lucide-react';

export const metadata = { title: 'About', description: 'About CYSECX — a cybersecurity company based in Alexandria, Egypt.' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold sm:text-5xl">About CYSECX</h1>

      <section className="mt-12 space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Users size={20} className="text-green-primary" /> Who We Are</h2>
        <p className="text-fg-secondary">
          CYSECX is a cybersecurity company focused on helping organizations identify security weaknesses, understand modern cyber threats, and strengthen their digital environments. We are based in Alexandria, Egypt, and serve clients internationally.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Target size={20} className="text-green-primary" /> Our Mission</h2>
        <p className="text-fg-secondary">
          To make organizations more resilient against evolving cyber threats through practical security testing, intelligence, and continuous improvement.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Eye size={20} className="text-green-primary" /> Our Vision</h2>
        <p className="text-fg-secondary">
          To become a trusted cybersecurity technology partner for organizations in Egypt, the MENA region, and internationally.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Heart size={20} className="text-green-primary" /> Our Values</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {['Integrity', 'Technical Excellence', 'Continuous Learning', 'Innovation', 'Transparency', 'Responsibility'].map(v => (
            <div key={v} className="rounded-lg border border-border bg-bg-card p-4 text-sm text-fg-light">{v}</div>
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Shield size={20} className="text-green-primary" /> Our Approach</h2>
        <p className="text-fg-secondary">
          Every CYSECX engagement is conducted with written authorization, defined scope, and clear rules of engagement. We are committed to ethical practices, professional reporting, and business-oriented cybersecurity outcomes.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold">Team</h2>
        <div className="rounded-lg border border-dashed border-border bg-bg-card p-8 text-center text-sm text-fg-muted">
          Team profiles will appear here once added by CYSECX administrators.
        </div>
      </section>

      <div className="mt-12"><Button href="/contact">Get in Touch</Button></div>
    </div>
  );
}