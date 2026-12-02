import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	// Each post is `src/content/posts/<slug>.mdx` or `src/content/posts/<slug>/index.mdx`
	// (use a folder when the post has its own images or interactive widgets).
	loader: glob({
		base: './src/content/posts',
		pattern: '**/*.{md,mdx}',
		generateId: ({ entry, data }) =>
			(data.slug as string | undefined) ?? entry.replace(/(\/index)?\.mdx?$/, ''),
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One or two sentences. Shown in search results, social cards and llms.txt. */
			description: z.string(),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			/** Optional image used as the thumbnail and social card. */
			cover: image().optional(),
			coverAlt: z.string().optional(),
			tags: z.array(z.string()).default([]),
			/** Drafts show up in `npm run dev` but are never published. */
			draft: z.boolean().default(false),
			/** Shows the post in the "Pinned" list at the top of the homepage. */
			pinned: z.boolean().default(false),
			slug: z.string().optional(),
		}),
});

// Long-form text for standalone pages (like About), kept in Markdown so it is easy to edit.
const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
	}),
});

export const collections = { posts, pages };
