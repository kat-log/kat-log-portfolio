import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://kat-log-portfolio.vercel.app';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/api/og'],
        disallow: ['/api/', '/components-test/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
