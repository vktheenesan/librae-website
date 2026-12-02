import { NextResponse } from 'next/server';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  const robots = `# LATO Observatory robots.txt
User-agent: *
Allow: /
Allow: /contact
Disallow: /api/
Disallow: /dashboard
Disallow: /telemetry
Disallow: /internal

Sitemap: https://lato.librae.work/sitemap.xml
`;

  return new NextResponse(robots, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
