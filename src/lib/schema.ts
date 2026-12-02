// Structured data (schema.org JSON-LD) so search engines and LLMs can tell
// exactly who you are, what you build and how it all connects.

import { site } from '../site.config';
import { projects } from '../data/projects';

const personId = `${site.url}/#person`;

export const personSchema = (image?: string) => ({
	'@type': 'Person',
	'@id': personId,
	name: site.name,
	url: site.url,
	image: image ?? `${site.url}/og.png`,
	jobTitle: site.jobTitle,
	description: site.description,
	homeLocation: { '@type': 'Place', name: site.location },
	nationality: 'Polish',
	knowsAbout: site.knowsAbout,
	alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.school, url: site.education.url },
	award: projects.flatMap((p) => (p.note ? [`${p.note} (${p.name})`] : [])),
	sameAs: site.socials.map((s) => s.url),
	founder: projects
		.filter((p) => p.kind === 'business')
		.map((p) => ({ '@type': 'Organization', name: p.name, url: p.url })),
});

export const websiteSchema = () => ({
	'@type': 'WebSite',
	'@id': `${site.url}/#website`,
	url: site.url,
	name: site.name,
	description: site.description,
	inLanguage: site.lang,
	author: { '@id': personId },
});

export const articleSchema = (a: { title: string; description: string; url: string; date: Date; updated?: Date; image?: string }) => ({
	'@type': 'BlogPosting',
	headline: a.title,
	description: a.description,
	url: a.url,
	mainEntityOfPage: a.url,
	datePublished: a.date.toISOString(),
	dateModified: (a.updated ?? a.date).toISOString(),
	image: a.image,
	inLanguage: site.lang,
	author: { '@id': personId, '@type': 'Person', name: site.name, url: site.url },
	publisher: { '@id': personId },
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
