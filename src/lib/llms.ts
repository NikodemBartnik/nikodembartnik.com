// Builds /llms.txt (a map of the site for LLMs, see https://llmstxt.org) and
// /llms-full.txt (the same plus the full text of every page and post).
// Everything comes from site.config.ts, projects.ts and the posts, so it never goes stale.

import { getEntry } from 'astro:content';
import { projects, type Project } from '../data/projects';
import { site } from '../site.config';
import { formatDate, getPosts, plainBody, stars, videos, withStats } from './content';

const projectLine = (p: Project) => {
	const extra = [p.note, stars(p.repo) !== undefined && `${stars(p.repo)} GitHub stars`].filter(Boolean).join('; ');
	return `- [${p.name}](${p.url}): ${p.description}${extra ? ` (${extra})` : ''}`;
};

export async function buildLlmsTxt() {
	const posts = (await getPosts()).filter((p) => !p.data.draft);
	const facts = [
		`${site.name}: ${site.jobTitle}, based in ${site.location}.`,
		...site.stats.map((s) => withStats(`${s.value} ${s.label}.`)),
		`Education: ${site.education.degree}, ${site.education.school}.`,
		...projects.flatMap((p) => (p.note ? [`${p.note} (${p.name}).`] : [])),
	];

	return [
		`# ${site.name}`,
		`> ${site.description}`,
		withStats(site.intro),
		`## Key facts\n\n${facts.map((f) => `- ${f}`).join('\n')}`,
		`## Pages\n\n- [About ${site.name}](${site.url}/about/): story, education, awards, press and contact\n- [Projects](${site.url}/projects/): businesses, products and open-source projects\n- [All links](${site.url}/links/): social profiles and project links`,
		`## Businesses and channels\n\n${projects.filter((p) => p.kind === 'business').map(projectLine).join('\n')}`,
		`## Open-source projects\n\n${projects.filter((p) => p.kind === 'project').map(projectLine).join('\n')}`,
		posts.length
			? `## Blog posts\n\n${posts.map((p) => `- [${p.data.title}](${site.url}/blog/${p.id}.md): ${p.data.description}`).join('\n')}`
			: '',
		`## Recent YouTube videos\n\n${videos
			.slice(0, 15)
			.map((v) => `- [${v.title}](${v.url}) (${formatDate(v.date)})`)
			.join('\n')}`,
		`## Profiles\n\n${site.socials.map((s) => `- [${s.label}](${s.url})`).join('\n')}`,
		`## Contact\n\n- Projects, orders and store: ${site.contact.general}\n- Sponsorships and collaborations: ${site.contact.sponsors}`,
		`## Optional\n\n- [Full text of the about page and every post](${site.url}/llms-full.txt)\n- [RSS feed](${site.url}/rss.xml)`,
	]
		.filter(Boolean)
		.join('\n\n');
}

export async function buildLlmsFullTxt() {
	const about = await getEntry('pages', 'about');
	const posts = (await getPosts()).filter((p) => !p.data.draft);
	return [
		await buildLlmsTxt(),
		`---\n\n# About ${site.name}\n\nSource: ${site.url}/about/\n\n${about?.body ?? ''}`,
		...posts.map(
			(p) =>
				`---\n\n# ${p.data.title}\n\nSource: ${site.url}/blog/${p.id}/ · Published ${formatDate(p.data.date)}\n\n> ${p.data.description}\n\n${plainBody(p)}`,
		),
	].join('\n\n');
}
