import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS } from '../data/topics';

export type Post = CollectionEntry<'writing'>;

export const KIND_LABEL: Record<Post['data']['kind'], string> = {
  essay: 'Essay',
  note: 'Note',
  analysis: 'Analysis',
};

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', ({ data, id }) => !data.draft && !id.startsWith('_'));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingMinutes(body = ''): number {
  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Every topic with its number of published posts, sorted A–Z. */
export async function getIndex() {
  const posts = await getPosts();
  return TOPICS.map((t) => ({
    ...t,
    count: posts.filter((p) => p.data.topics.includes(t.slug)).length,
  })).sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

/** Group index entries by first letter, like the back of a book. */
export function groupByLetter<T extends { name: string }>(items: T[]) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const letter = item.name[0].toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter)!.push(item);
  }
  return [...groups.entries()].map(([letter, entries]) => ({ letter, entries }));
}

export const postUrl = (p: Post) => `/writing/${p.id}/`;
