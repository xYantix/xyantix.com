import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getWriteups, getNotes, formatDate } from '../utils';

export async function GET(context: APIContext) {
  const writeups = (await getWriteups()).map((w) => ({
    title: w.data.title,
    description: w.data.description,
    pubDate: w.data.date,
    link: `/writeups/${w.id}/`,
    categories: w.data.tags,
  }));
  const notes = (await getNotes()).map((n) => ({
    title: n.data.title ?? `Note: ${formatDate(n.data.date)}`,
    description: n.body?.trim().slice(0, 280),
    pubDate: n.data.date,
    link: `/notes/${n.id}/`,
    categories: n.data.tags,
  }));

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: [...writeups, ...notes].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
