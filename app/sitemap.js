import { getAllPosts } from '@/lib/blog-data';

export default function sitemap() {
  const base = 'https://punchdesk.tech';
  const staticRoutes = ['', '/about', '/services', '/contact', '/blog', '/privacy-policy', '/terms-and-conditions'].map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: r === '' ? 'weekly' : 'monthly',
    priority: r === '' ? 1 : 0.8,
  }));

  const blogRoutes = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
