// Pulls fresh data into src/data/generated/ so the site never calls an API at runtime.
//  - YouTube videos: latest long-form uploads from the public RSS feed (no API key needed).
//    New videos are merged into the existing file, so older ones are never lost.
//  - YouTube channel stats: subscribers, views and video count from the YouTube Data API,
//    plus view counts of the newest videos.
//    Needs a YOUTUBE_API_KEY (GitHub secret in CI, or a .env file locally).
//  - GitHub: star counts for every project in src/data/projects.ts that has a `repo`.
//  - Views: total and per-post counts from GoatCounter's public counter, if it's set up.
// Runs daily in GitHub Actions (see .github/workflows/deploy.yml) and via `npm run sync`.
// Any network failure keeps the previous data, so a sync can never break the build.

import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';

const root = new URL('../', import.meta.url);
const outDir = new URL('src/data/generated/', root);
const videosFile = new URL('youtube.json', outDir);
const channelFile = new URL('channel.json', outDir);
const videoViewsFile = new URL('video-views.json', outDir);
const starsFile = new URL('github.json', outDir);
const viewsFile = new URL('views.json', outDir);

async function readJson(url, fallback) {
	try {
		return JSON.parse(await readFile(url, 'utf8'));
	} catch {
		return fallback;
	}
}

async function writeJson(url, data) {
	await writeFile(url, JSON.stringify(data, null, '\t') + '\n');
}

async function getChannelId() {
	const config = await readFile(new URL('src/site.config.ts', root), 'utf8');
	const channelId = config.match(/channelId:\s*'(UC[\w-]+)'/)?.[1];
	if (!channelId) throw new Error('youtube.channelId not found in site.config.ts');
	return channelId;
}

async function syncYouTube() {
	const channelId = await getChannelId();

	// "UULF" + channel id (without "UC") is the uploads playlist without Shorts.
	const feedUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${channelId.slice(2)}`;
	const res = await fetch(feedUrl);
	if (!res.ok) throw new Error(`YouTube feed returned ${res.status}`);

	const xml = new XMLParser({ ignoreAttributes: false }).parse(await res.text());
	const entries = [xml.feed?.entry ?? []].flat();
	const fresh = entries.map((e) => ({
		id: e['yt:videoId'],
		title: String(e.title),
		published: e.published,
	}));

	const existing = await readJson(videosFile, []);
	const byId = new Map(existing.map((v) => [v.id, v]));
	for (const video of fresh) byId.set(video.id, { ...byId.get(video.id), ...video });
	const merged = [...byId.values()].sort((a, b) => b.published.localeCompare(a.published));

	await writeJson(videosFile, merged);
	console.log(`youtube: ${fresh.length} in feed, ${merged.length - existing.length} new, ${merged.length} total`);
}

async function syncChannelStats() {
	const key = process.env.YOUTUBE_API_KEY;
	if (!key) {
		console.log('channel: no YOUTUBE_API_KEY, keeping previous stats');
		return;
	}
	const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${await getChannelId()}&key=${key}`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`YouTube API returned ${res.status}`);
	const stats = (await res.json()).items?.[0]?.statistics;
	if (!stats) throw new Error('channel not found');

	const channel = {
		subscribers: Number(stats.subscriberCount),
		views: Number(stats.viewCount),
		videos: Number(stats.videoCount),
		updated: new Date().toISOString().slice(0, 10),
	};
	await writeJson(channelFile, channel);
	console.log(`channel: ${channel.subscribers} subscribers, ${channel.views} views, ${channel.videos} videos`);

	// View counts of the newest videos, for the latest-video card. Kept out of youtube.json
	// so daily changes don't create a commit every day.
	const recent = (await readJson(videosFile, [])).slice(0, 15).map((v) => v.id);
	if (recent.length === 0) return;
	const viewsRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${recent.join(',')}&key=${key}`);
	if (!viewsRes.ok) throw new Error(`YouTube API returned ${viewsRes.status} for video stats`);
	const items = (await viewsRes.json()).items ?? [];
	await writeJson(videoViewsFile, Object.fromEntries(items.map((item) => [item.id, Number(item.statistics.viewCount)])));
}

async function syncGitHub() {
	const projects = await readFile(new URL('src/data/projects.ts', root), 'utf8');
	const repos = [...projects.matchAll(/repo:\s*'([^']+)'/g)].map((m) => m[1]);
	const headers = { Accept: 'application/vnd.github+json' };
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

	const stars = await readJson(starsFile, {});
	for (const repo of repos) {
		const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
		if (res.ok) stars[repo] = (await res.json()).stargazers_count;
		else console.warn(`github: ${repo} returned ${res.status}, keeping old value`);
	}
	await writeJson(starsFile, stars);
	console.log(`github: ${repos.length} repos`);
}

/** Slugs of published posts, read straight from src/content/posts. */
async function postSlugs() {
	const dir = new URL('src/content/posts/', root);
	const slugs = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		let file;
		if (entry.isDirectory()) {
			const index = (await readdir(new URL(`${entry.name}/`, dir))).find((f) => /^index\.mdx?$/.test(f));
			if (index) file = new URL(`${entry.name}/${index}`, dir);
		} else if (/\.mdx?$/.test(entry.name)) {
			file = new URL(entry.name, dir);
		}
		if (!file) continue;
		const source = await readFile(file, 'utf8');
		if (/^draft:\s*true/m.test(source)) continue;
		slugs.push(source.match(/^slug:\s*['"]?([^'"\n]+)/m)?.[1] ?? entry.name.replace(/\.mdx?$/, ''));
	}
	return slugs;
}

async function syncViews() {
	const config = await readFile(new URL('src/site.config.ts', root), 'utf8');
	const code = config.match(/goatcounter:\s*'([\w-]*)'/)?.[1];
	if (!code) {
		console.log('views: no GoatCounter code in site.config.ts, skipping');
		return;
	}
	const count = async (path) => {
		const res = await fetch(`https://${code}.goatcounter.com/counter/${encodeURIComponent(path)}.json`);
		if (res.status === 404) return 0; // no views yet
		if (!res.ok) throw new Error(`GoatCounter returned ${res.status} for ${path}`);
		return Number(String((await res.json()).count).replace(/\D/g, ''));
	};
	const views = { total: await count('TOTAL'), posts: {} };
	for (const slug of await postSlugs()) views.posts[slug] = await count(`/blog/${slug}/`);
	await writeJson(viewsFile, views);
	console.log(`views: ${views.total} total`);
}

await mkdir(outDir, { recursive: true });
for (const task of [syncYouTube, syncChannelStats, syncGitHub, syncViews]) {
	try {
		await task();
	} catch (error) {
		console.warn(`${task.name} failed, keeping previous data:`, error.message);
	}
}
