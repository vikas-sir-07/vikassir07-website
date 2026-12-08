import { getSiteConfig } from './lib/content';

export default function robots() {
  const config = getSiteConfig();
  const baseUrl = (config.siteUrl || 'https://vikas-sir-website.vercel.app').replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
