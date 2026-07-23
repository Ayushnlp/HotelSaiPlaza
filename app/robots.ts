import { MetadataRoute } from 'next';
import { defaultSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${defaultSiteUrl}/sitemap.xml`,
  };
}
