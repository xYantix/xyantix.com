import { getCollection } from 'astro:content';

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getWriteups() {
  return (await getCollection('writeups', visible)).sort(newestFirst);
}

export async function getNotes() {
  return (await getCollection('notes', visible)).sort(newestFirst);
}

export async function getAllTags() {
  const counts = new Map<string, number>();
  for (const entry of [...(await getWriteups()), ...(await getNotes())]) {
    for (const tag of entry.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
