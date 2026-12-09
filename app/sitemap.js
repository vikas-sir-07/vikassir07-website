import { getSiteConfig, getAllChapters } from './lib/content';

export default function sitemap() {
  const config = getSiteConfig();
  const baseUrl = (config.siteUrl || 'https://vikas-sir-website.vercel.app').replace(/\/$/, '');
  const chapters = getAllChapters();

  const staticRoutes = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/study`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/pdf-store`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    ...config.classes.map((cls) => ({
      url: `${baseUrl}/class/${cls.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
  ];

  const chapterRoutes = chapters.map((ch) => ({
    url: `${baseUrl}/chapter/${ch.slug}`,
    lastModified: ch.updatedAt ? new Date(ch.updatedAt) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...chapterRoutes];
}
