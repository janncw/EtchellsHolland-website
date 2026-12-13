import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Page and post bodies are HTML (migrated from WordPress) unless `format: markdown` is set.
const common = {
  title: z.string(),
  wp_id: z.number().optional(),
  date: z.string().optional(),
  modified: z.string().optional(),
  format: z.enum(['html', 'markdown']).default('html'),
};

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    ...common,
    menu_order: z.number().optional(),
    // listing pages: the list of posts is generated from this category
    template: z.enum(['nieuws', 'uitslagen', 'who-is-who']).optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    ...common,
    category: z.enum(['nieuws', 'uitslagen', 'who-is-who']),
    // nieuws: "Nieuws" title box, date + title; uitslag: "Uitslag" title box, title only; who-is-who: profile
    layout: z.enum(['nieuws', 'uitslag', 'who-is-who']).default('nieuws'),
    excerpt: z.string().optional(),
    summary: z.string().optional(),
    image: z.string().optional(),
    // photo for news cards, when the post's own first photo is already shown elsewhere
    card_image: z.string().optional(),
    list_order: z.number().optional(),
    // board role on profile posts (Voorzitter, Penningmeester, Secretaris)
    role: z.string().optional(),
    hidden_from_listing: z.boolean().default(false),
  }),
});

export const collections = { pages, posts };
