import { getCollection } from 'astro:content';

export const languages = ['es', 'en'] as const;

export async function publishedProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.map(project => ({
    project,
    lang: project.data.lang,
    slug: project.id.split('/').pop()!,
  }));
}
