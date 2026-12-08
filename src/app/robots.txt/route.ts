export function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /dashboard
Sitemap: ${base}/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
