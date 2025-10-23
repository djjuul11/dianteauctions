import { NextApiRequest, NextApiResponse } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://auctionweb.site';

// Basic static routes; dynamic listings are appended at runtime
const staticPaths: string[] = [
  '/',
  '/listings',
  '/sell',
  '/auth/signin',
  '/auth/signup',
];

async function fetchListings(): Promise<string[]> {
  try {
    const res = await fetch(`${SITE_URL}/api/listings`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((l: any) => `/listings/${l.slug}`);
  } catch (e) {
    return [];
  }
}

function generateXml(urls: { loc: string; changefreq?: string; priority?: number }[]) {
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <changefreq>${u.changefreq || 'daily'}</changefreq>
    <priority>${u.priority ?? 0.7}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const dynamicListingPaths = await fetchListings();
  const allPaths = Array.from(new Set([...staticPaths, ...dynamicListingPaths]));

  const xml = generateXml(
    allPaths.map((p) => ({ loc: p, changefreq: 'daily', priority: p === '/' ? 1 : 0.7 }))
  );

  res.setHeader('Content-Type', 'application/xml');
  res.status(200).send(xml);
}
