'use client';
import { useState } from 'react';
import { Button } from '@/components/button';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES } from '@/lib/services-data';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('loading'); setError('');
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setState('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-lg border border-green-primary/40 bg-green-subtle/10 p-8 text-center">
        <CheckCircle2 className="mx-auto text-green-primary" size={40} />
        <h2 className="mt-4 font-display text-xl font-bold">Message received.</h2>
        <p className="mt-2 text-fg-light text-sm">Thank you. Our team will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="fullName" required />
        <Field label="Business Email" name="businessEmail" type="email" required />
        <Field label="Company Name" name="companyName" required />
        <Field label="Job Title" name="jobTitle" />
        <Field label="Phone Number" name="phone" />
        <Field label="Country" name="country" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-fg mb-1">Service of Interest *</label>
        <select name="service" required className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg">
          <option value="">Select a service</option>
          {SERVICES.map(s => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="Custom Engagement">Custom Engagement</option>
        </select>
      </div>
      <Field label="Project Budget (optional)" name="budget" />
      <div>
        <label className="block text-sm font-medium text-fg mb-1">Message *</label>
        <textarea name="message" required rows={5} maxLength={3000}
          className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg" />
      </div>
      <label className="flex items-start gap-2 text-sm text-fg-light">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>I consent to CYSECX processing this submission to respond to my inquiry. *</span>
      </label>
      {state === 'error' && (
        <div className="flex items-center gap-2 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          <AlertCircle size={16} /> {error}
        </div>
      )}
      <Button type="submit" disabled={state === 'loading'}>
        {state === 'loading' ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : 'Submit Inquiry'}
      </Button>
    </form>
  );
}

function Field({ label, name, type = 'text', required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-fg mb-1">{label}{required && ' *'}</label>
      <input name={name} type={type} required={required} maxLength={200}
        className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg" />
    </div>
  );
}