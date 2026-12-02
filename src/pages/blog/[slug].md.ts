// Every post is also published as plain Markdown at /blog/<slug>.md,
// which is the easiest format for LLMs and AI agents to read and quote.
import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate, getPosts, plainBody, postUrl, type Post } from '../../lib/content';
import { site } from '../../site.config';

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = ({ props: { post } }) => {
	const { title, description, date } = post.data;
	const text = [
		`# ${title}`,
		`> ${description}`,
		`By ${site.name} · ${formatDate(date)} · ${site.url}${postUrl(post)}`,
		plainBody(post),
	].join('\n\n');
	return new Response(text + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
