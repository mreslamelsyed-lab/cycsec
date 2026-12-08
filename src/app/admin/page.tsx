import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth-server';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const SECTIONS = [
  { title: 'Lead Management', desc: 'View and manage contact submissions.' },
  { title: 'Pricing Packages', desc: 'Edit package names, features, visibility.' },
  { title: 'Game Questions', desc: 'Manage game content and scoring.' },
  { title: 'CyX Knowledge Base', desc: 'Approve chatbot knowledge and FAQs.' },
  { title: 'Website Settings', desc: 'Company info, contact details, announcements.' },
];

export default async function AdminHome() {
  const configured = Boolean(process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT);
  const user = await getSessionUser();

  // If admin backend is not configured, show the notice (but still allow the page).
  if (configured && !user) redirect('/login?next=/admin');
  if (configured && user && !user.isAdmin) redirect('/login?next=/admin');

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
      {!configured ? (
        <div className="mt-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-6 text-sm text-amber-200">
          <p className="font-semibold">Admin backend not configured.</p>
          <p className="mt-2">
            Set <code className="font-mono">FIREBASE_ADMIN_SERVICE_ACCOUNT</code> or place a service account at <code className="font-mono">.secrets/firebase-admin.json</code>.
            See <code className="font-mono">docs/ADMIN_SETUP.md</code>.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-fg-muted">
            Signed in as <span className="text-fg">{user?.email || user?.uid}</span>
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-bg-card p-5 opacity-70">
                <h2 className="font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-fg-muted">{s.desc}</p>
                <p className="mt-3 text-xs text-amber-300">Not implemented yet</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}