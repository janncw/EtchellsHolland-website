// RSS feed of the latest news posts, at /feed/ like on the WordPress site.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { listPosts, postUrl } from '../../lib/site';

export async function GET(context: APIContext) {
  const posts = (await listPosts('nieuws')).slice(0, 10);
  return rss({
    title: 'Etchells',
    description: 'Nieuws van Etchells Holland',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      link: postUrl(p),
      pubDate: new Date((p.data.date ?? '').replace(' ', 'T')),
      description: p.data.excerpt ?? p.data.summary ?? '',
    })),
    customData: '<language>nl</language>',
  });
}
