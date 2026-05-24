import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://cphones.co.tz';

  const routes = [
    '',
    '/products',
    '/deals',
    '/cart',
    '/wishlist',
    '/orders/track',
    '/about',
    '/contact',
    '/auth',
  ];

  const routeSitemaps = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : route === '/products' ? 0.8 : 0.5,
  }));

  const productSlugs = [
    'iphone-15-pro-max',
    'galaxy-s24-ultra',
    'macbook-pro-14-m3',
    'airpods-pro-2nd-gen',
  ];

  const productSitemaps = productSlugs.map((slug) => ({
    url: `${baseUrl}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...routeSitemaps, ...productSitemaps];
}
