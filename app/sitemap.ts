import type { MetadataRoute } from 'next';
import { BRAND, PROJECTS } from '@/data/greendot';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: BRAND.domain,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BRAND.domain}/projects`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BRAND.domain}/projects/${project.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...baseRoutes, ...projectRoutes];
}

