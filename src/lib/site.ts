import { getCollection, type CollectionEntry } from 'astro:content';
import menuData from '../data/menu.json';

export type Page = CollectionEntry<'pages'>;
export type Post = CollectionEntry<'posts'>;

export const pageUrl = (p: Page | string) => {
  const id = typeof p === 'string' ? p : p.id;
  return id === 'index' ? '/' : `/${id}/`;
};
export const postUrl = (p: Post) => `/${p.id}/`;

// dd-mm-yyyy, as on the current site
export const nlDate = (d?: string) => {
  if (!d) return '';
  const [y, m, day] = d.slice(0, 10).split('-');
  return `${day}-${m}-${y}`;
};

export interface MenuItem { id: string; url: string; label: string; children: MenuItem[] }

export async function getMenu(): Promise<MenuItem[]> {
  const pages = await getCollection('pages');
  const byId = new Map(pages.map((p) => [p.id, p]));
  // An entry is a page, or a group label without a page of its own (it links to its first child).
  const item = (e: { page?: string; label?: string; children?: { page?: string; label?: string }[] }): MenuItem => {
    const children = (e.children ?? []).map(item);
    if (!e.page) {
      if (!e.label || !children.length) throw new Error('Menu group needs a label and children');
      return { id: `group:${e.label}`, url: children[0].url, label: e.label, children };
    }
    const p = byId.get(e.page);
    if (!p) throw new Error(`Menu refers to unknown page ${e.page}`);
    return { id: p.id, url: pageUrl(p), label: e.label ?? p.data.title, children };
  };
  return menuData.map(item);
}

export async function listPosts(category: Post['data']['category']) {
  const posts = (await getCollection('posts')).filter((p) => p.data.category === category && !p.data.hidden_from_listing);
  if (category === 'who-is-who') {
    return posts.sort((a, b) => (a.data.list_order ?? 999) - (b.data.list_order ?? 999));
  }
  return posts.sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? ''));
}
