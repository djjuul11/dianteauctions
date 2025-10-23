import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';

type SEOProps = {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  path?: string;
  noindex?: boolean;
  ogType?: 'website' | 'article' | 'product';
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://auctionweb.site';

const DEFAULT_TITLE = 'AuctionWeb — Full‑stack auction marketplace';
const DEFAULT_DESCRIPTION =
  'Bid, sell, and discover unique items. A demo microservices marketplace built with TypeScript, Node.js, MySQL, Kubernetes, and Next.js.';
const DEFAULT_IMAGE = `${SITE_URL}/images/large-logo.svg`;
const SITE_NAME = 'AuctionWeb';

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  canonical,
  path,
  noindex,
  ogType = 'website',
}) => {
  const router = useRouter();
  const fullUrl = canonical || `${SITE_URL}${path || router.asPath || ''}`;
  const metaTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const metaImage = image || DEFAULT_IMAGE;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';

  return (
    <Head>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
};

export default SEO;
