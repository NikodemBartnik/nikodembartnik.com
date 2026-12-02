import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/content';
import { site } from '../site.config';

export const GET: APIRoute = async (context) => {
	const posts = await getPosts();
	return rss({
		title: site.name,
		description: site.description,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: postUrl(post),
			categories: post.data.tags,
		})),
		customData: `<language>${site.lang}</language>`,
	});
};
