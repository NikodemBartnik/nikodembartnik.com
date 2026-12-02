# Notes for AI assistants

This is Nikodem Bartnik's personal site and blog (nikodembartnik.com): Astro, static output, hosted on GitHub Pages. Keep it fast, simple and readable by both people and LLMs.

**Writing or editing a post, or building an interactive widget? Read `WRITING.md` first.** It lists every component, prop and existing widget, so there's no need to read other posts.

## Where things live

- `src/site.config.ts`: name, bio, social links, newsletter provider, analytics, YouTube channel, homepage layout. Personal info changes go here.
- `src/data/projects.ts`: projects, products and businesses (/projects, /links, llms.txt, structured data).
- `src/content/pages/about.md`: the About page text.
- `src/content/posts/`: blog posts (see `WRITING.md`).
- `src/components/mdx/`: components available in every post without importing.
- `src/components/home/`: homepage layouts (`homeLayout` in site.config.ts). The live one is `Wall.astro`.
- `src/data/generated/`: written by `npm run sync` (YouTube videos, channel stats, GitHub stars, view counts). Don't edit by hand.
- `src/styles/global.css`: design tokens. All colors are CSS variables defined there, with light and dark values.
- `scripts/sync.mjs`: the daily data sync, run by `.github/workflows/deploy.yml`.

## Rules

- Content is English.
- Numbers that change (subscribers, views, video count) are never hard-coded: use `{subscribers}`, `{views}`, `{videos}` in config strings and pass them through `withStats()` from `src/lib/content.ts`.
- No runtime calls to external APIs. Dynamic data is fetched at build time by `scripts/sync.mjs`. The only third-party script is GoatCounter's counter (cookie-free), loaded in production when configured.
- Keep `llms.txt`, the Markdown versions of posts (`/blog/<slug>.md`) and JSON-LD working when changing pages.
- New components that posts can use must be documented in `WRITING.md`.
- Run `npm run check` and `npm run build` before committing. Both must pass.

## Astro

When starting the dev server, use background mode: `astro dev --background`, and manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

Full documentation: https://docs.astro.build. Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
