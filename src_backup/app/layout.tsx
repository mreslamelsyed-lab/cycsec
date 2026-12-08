import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Chatbot } from '@/components/chatbot';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const sg = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'CYSECX — Think Beyond Defense', template: '%s | CYSECX' },
  description: 'Advanced cybersecurity services: penetration testing, red team operations, vulnerability assessment, monitoring. Based in Alexandria, Egypt.',
  keywords: ['cybersecurity', 'penetration testing', 'Egypt', 'red team', 'web app security', 'mobile pentest', 'security monitoring'],
  openGraph: {
    title: 'CYSECX — Think Beyond Defense',
    description: 'Advanced cybersecurity services.',
    url: '/',
    siteName: 'CYSECX',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sg.variable}`}>
      <body className="font-sans bg-bg text-fg">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Chatbot />
      </body>
    </html>
  );
}
