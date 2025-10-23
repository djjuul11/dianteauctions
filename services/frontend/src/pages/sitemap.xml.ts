import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const protocolHeader = (req.headers['x-forwarded-proto'] || 'https') as string;
  const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || 'auctionweb.site') as string;
  const baseUrl = `${protocolHeader}://${hostHeader}`;

  const staticPaths = ['', '/listings', '/sell'];

  let listingPaths: string[] = [];
  try {
    const { data } = await axios.get(`${baseUrl}/api/listings/`);
    if (Array.isArray(data)) {
      listingPaths = data
        .filter((l) => l && l.slug)
        .map((l) => `/listings/${l.slug}`);
    }
  } catch (err) {
    // ignore fetch errors; still return static urls
  }

  const allPaths = [...staticPaths, ...listingPaths];

  const urlsXml = allPaths
    .map(
      (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <changefreq>${path.startsWith('/listings/') ? 'hourly' : 'daily'}</changefreq>
    <priority>${path === '' ? '1.0' : path.startsWith('/listings/') ? '0.8' : '0.7'}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=60');
  res.setHeader('Content-Type', 'text/xml');
  res.write(xml);
  res.end();
}
