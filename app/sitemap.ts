import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vercel.app';

  const routes = [
    { url: '', priority: 1.0 },
    { url: '/contact', priority: 0.8 },
    { url: '/services/social-media-management', priority: 0.9 },
    { url: '/services/digital-marketing', priority: 0.9 },
    { url: '/services/seo-keyword-optimization', priority: 0.9 },
    { url: '/services/ai-content-creation', priority: 0.9 },
    { url: '/services/website-development', priority: 0.9 },
  ];

  return routes.map(route => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route.priority,
  }));
}
