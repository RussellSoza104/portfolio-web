import type { APIRoute } from 'astro';
import { homeAlternates, publishedProjects } from '../projectRoutes';

export const GET: APIRoute = async ({ site }) => {
  const groups = new Map<string, Map<string, string>>();
  function register(path: string, lang: string) {
    if (!site) return;
    const urls = groups.get(path) ?? new Map<string, string>();
    urls.set(lang, new URL(`/${lang}/${path}`, site).href.replaceAll('&', '&amp;'));
    groups.set(path, urls);
  }

  if (site) groups.set('', new Map(homeAlternates(site).map(({ lang, href }) => [lang, href])));
  for (const { lang, slug } of await publishedProjects()) {
    register(`proyectos/${encodeURIComponent(slug)}/`, lang);
  }

  const entries = [];
  for (const urls of groups.values()) {
    const alternates = Array.from(urls, ([lang, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`
    ).join('\n');
    for (const url of urls.values()) {
      entries.push(`  <url>\n    <loc>${url}</loc>\n${alternates}\n  </url>`);
    }
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
