import { getCollection } from 'astro:content';

export const languages = ['es', 'en'] as const;

export function homeAlternates(site: URL) {
  return [
    ...languages.map(lang => ({ lang, href: new URL(`/${lang}/`, site).href })),
    { lang: 'x-default', href: new URL('/', site).href },
  ];
}

export async function publishedProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.map(project => ({
    project,
    lang: project.data.lang,
    slug: project.id.split('/').pop()!,
  }));
}
