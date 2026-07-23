import { MetadataRoute } from 'next';
import { defaultSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/rooms',
    '/restaurant',
    '/banquet-hall',
    '/gallery',
    '/about',
    '/contact',
    '/book',
  ];

  return routes.map((route) => ({
    url: `${defaultSiteUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
