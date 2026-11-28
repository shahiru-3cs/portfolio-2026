import { site, seo } from '../data/portfolio';

export const dynamic = 'force-static';

export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${base}${seo.ogImage}`, '/ramidu.webp', '/nimroo.webp', '/alokana.webp'].map((u) =>
        u.startsWith('http') ? u : `${base}${u}`
      ),
    },
    {
      url: `${base}/llms.txt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${base}/mobile-simulator/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      images: [`${base}/mobile-simulator/screenshot-phone.jpg`],
    },
    {
      url: `${base}/frameflow/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      images: [`${base}/frameflow/editor.jpg`],
    },
    {
      url: `${base}/mobile-simulator/privacy/`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
