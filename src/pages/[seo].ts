import type { APIRoute, GetStaticPaths } from 'astro';
import { previewNoindex, routes, siteUrl } from '../config/site';

export const getStaticPaths = (() => {
  const paths = [{ params: { seo: 'robots.txt' } }];
  if (siteUrl && !previewNoindex) paths.push({ params: { seo: 'sitemap.xml' } });
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, site }) => {
  if (params.seo === 'sitemap.xml' && site) {
    const entries = routes.map(({ href }) => `  <url><loc>${new URL(href, site).href}</loc></url>`);
    const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n');
    return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
  }

  const robots = ['User-agent: *', 'Allow: /'];
  if (site && !previewNoindex) robots.push(`Sitemap: ${new URL('/sitemap.xml', site).href}`);
  return new Response(`${robots.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
