export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ],
    sitemap: 'https://punchdesk.tech/sitemap.xml',
    host: 'https://punchdesk.tech',
  };
}
