import { ContactForm } from './contact-form';

export const metadata = { title: 'Contact', description: 'Contact CYSECX — request a security assessment or quotation.' };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold sm:text-5xl">Contact Our Team</h1>
      <p className="mt-4 text-fg-secondary max-w-2xl">
        Request a security assessment, ask about services, or start a quotation. All submissions are stored securely and reviewed by our team.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2"><ContactForm /></div>
        <aside className="space-y-4">
          <div className="rounded-lg border border-border bg-bg-card p-5">
            <h3 className="text-sm font-semibold">Direct contact</h3>
            <dl className="mt-3 space-y-2 text-sm text-fg-light">
              <div><dt className="text-fg-muted text-xs uppercase tracking-wider">Email</dt><dd>{process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'cysecx17@gmail.com'}</dd></div>
              <div><dt className="text-fg-muted text-xs uppercase tracking-wider">Phone</dt><dd>{process.env.NEXT_PUBLIC_COMPANY_PHONE || '+201210709293'}</dd></div>
              <div><dt className="text-fg-muted text-xs uppercase tracking-wider">Location</dt><dd>{process.env.NEXT_PUBLIC_COMPANY_ADDRESS || 'Alexandria, Egypt'}</dd></div>
            </dl>
          </div>
          <div className="rounded-lg border border-border bg-bg-card p-5 text-sm text-fg-secondary">
            <h3 className="text-sm font-semibold text-fg">Response time</h3>
            <p className="mt-2">We typically respond within one business day.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}