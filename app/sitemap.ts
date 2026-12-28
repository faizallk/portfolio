import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://faizallk.live/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://faizallk.live/projects', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];
}
