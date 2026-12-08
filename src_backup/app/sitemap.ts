import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const paths = ['', '/services', '/pricing', '/about', '/contact', '/game', '/privacy', '/terms'];
  return paths.map(p => ({ url: `${base}${p}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 }));
}
