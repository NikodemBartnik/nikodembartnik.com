import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import videoData from '../data/generated/youtube.json';
import videoViews from '../data/generated/video-views.json';
import starData from '../data/generated/github.json';
import channelData from '../data/generated/channel.json';
import viewData from '../data/generated/views.json';

export type Post = CollectionEntry<'posts'>;

export interface Video {
	id: string;
	title: string;
	date: Date;
	url: string;
	thumbnail: string;
	/** Filled in by the daily sync once a YouTube API key is set. */
	views?: number;
}

export interface FeedItem {
	kind: 'post' | 'video';
	title: string;
	date: Date;
	href: string;
	external: boolean;
	thumbnail?: ImageMetadata | string;
	meta: string;
	draft?: boolean;
	pinned?: boolean;
}

/** Published posts, newest first. Drafts are included only in `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

export function readingMinutes(body = '') {
	const words = body
		.replace(/^(import|export) .*$/gm, '')
		.replace(/<[^>]+>/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}

/** The post source without MDX import/export lines, for the .md and llms-full.txt versions. */
export const plainBody = (post: Post) =>
	(post.body ?? '').replace(/^(import|export) .*$\n?/gm, '').trim();

export const videos: Video[] = videoData.map((v) => ({
	id: v.id,
	title: v.title,
	date: new Date(v.published),
	url: `https://www.youtube.com/watch?v=${v.id}`,
	thumbnail: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`,
	views: (videoViews as Record<string, number>)[v.id],
}));

export const stars = (repo?: string): number | undefined =>
	repo ? (starData as Record<string, number>)[repo] : undefined;

/** View counts from GoatCounter, refreshed by the daily sync. 0 until counting is set up. */
export const totalViews: number = viewData.total;
export const postViews = (slug: string): number => (viewData.posts as Record<string, number>)[slug] ?? 0;

/** 252000 → "252k", 25975256 → "25.9M". Rounds down so it never overstates. */
export function compactNumber(n: number) {
	if (n >= 1e6) return `${Math.floor(n / 1e5) / 10}M`;
	if (n >= 1e4) return `${Math.floor(n / 1e3)}k`;
	return n.toLocaleString('en');
}

/** Fills {subscribers}, {views} and {videos} with the latest channel stats (synced daily). */
export const withStats = (text: string) =>
	text
		.replaceAll('{subscribers}', compactNumber(channelData.subscribers))
		.replaceAll('{views}', compactNumber(channelData.views))
		.replaceAll('{videos}', compactNumber(channelData.videos));

/** Posts and videos merged into one chronological wall. */
export async function getFeed(): Promise<FeedItem[]> {
	const posts = await getPosts();
	const items: FeedItem[] = [
		...posts.map((p) => ({
			kind: 'post' as const,
			title: p.data.title,
			date: p.data.date,
			href: postUrl(p),
			external: false,
			thumbnail: p.data.cover,
			meta: `${readingMinutes(p.body)} min read`,
			draft: p.data.draft,
			pinned: p.data.pinned,
		})),
		...videos.map((v) => ({
			kind: 'video' as const,
			title: v.title,
			date: v.date,
			href: v.url,
			external: true,
			thumbnail: v.thumbnail,
			meta: 'YouTube video',
		})),
	];
	return items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

const fmt = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options });
export const formatDate = (d: Date) => fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const formatShortDate = (d: Date) => `${String(d.getUTCDate()).padStart(2, '0')} ${months[d.getUTCMonth()]}`;
