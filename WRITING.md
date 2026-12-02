# Writing guide

Everything needed to write a post for nikodembartnik.com: how posts work, every component with its props, how to build new interactive widgets, and the house style. **Read this file instead of reading existing posts.** If you add a component or widget, update this file in the same change.

Live demo of every component: `npm run dev`, then open `http://localhost:4321/blog/post-components/` (source: `src/content/posts/post-components/index.mdx`).

---

## 1. Creating a post

| Post has… | Create |
| --- | --- |
| Only text, YouTube embeds, remote images | `src/content/posts/<slug>.mdx` |
| Its own images, data files or widgets | `src/content/posts/<slug>/index.mdx` with the files next to it |

`<slug>` becomes the URL: `/blog/<slug>/`. Use lowercase words joined by hyphens, short and descriptive (`3d-printed-gearbox-test`, not `post-12`). Never rename a published slug; links would break.

### Frontmatter

```yaml
---
title: I Tortured a 3D-Printed Gearbox for 48 Hours
description: How long PLA, PETG and nylon gearboxes last under constant load, with the full test data.
date: 2026-11-02
updated: 2026-11-10        # optional, when the post was meaningfully changed
cover: ./cover.jpg         # optional; thumbnail on the homepage and image when shared
coverAlt: Three gearboxes on the test stand
tags: [3d-printing, robotics]
draft: false               # true: visible only in `npm run dev`
pinned: false              # true: listed under "Pinned" at the top of the homepage
---
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Concrete and specific. Same style as the YouTube titles. |
| `description` | yes | 1–2 sentences, under ~160 characters. Shown in Google, social cards, `llms.txt`. Say what the reader learns. |
| `date` | yes | `YYYY-MM-DD`. Controls the order on the homepage. |
| `updated` | no | Shown under the title. |
| `cover`, `coverAlt` | no | Image in the post folder. Landscape works best (it's cropped to 16:9 and 1200×630). Always add `coverAlt` with a cover. |
| `tags` | no | Lowercase, hyphenated. |
| `draft` | no | Default `false`. |
| `pinned` | no | Default `false`. Pinned posts move from the wall into the Pinned list. Keep it to 1–5 posts. |
| `slug` | no | Overrides the URL. Rarely needed. |

---

## 2. House style

The site exists to be **efficient for the reader**: no filler, no wasted time.

- First person, plain English, short paragraphs (1–4 sentences).
- Start with the point: the result, the number, the answer. Background comes after.
- No intros like "In this post I will…" and no outros like "I hope you enjoyed…".
- Headings (`##`) every few paragraphs so the post can be skimmed. Headings say something ("PLA failed after 9 hours"), not just "Results".
- Real numbers with units: `48 h`, `12 V`, `0.4 mm`. Link to the parts, files and repos you mention.
- **Facts go in the text**, not only inside widgets or images. Search engines, LLMs and readers without JavaScript only see the text.
- Every image needs meaningful `alt` text describing what's in it.
- If there's a video about the same project, embed it near the top with `<YouTube>`.

---

## 3. Markdown basics

Standard Markdown works: `**bold**`, `_italic_`, `[links](https://…)`, lists, `> quotes`, tables, `inline code` and fenced code blocks with a language (` ```python `), which get syntax highlighting in light and dark mode.

Images in the post folder are resized and optimized automatically:

```md
![IndyMill cutting aluminium](./indymill-cut.jpg)
```

---

## 4. Built-in components

Available in every `.mdx` post **without importing**. Add `wide` to any of them that supports it to break out wider than the text column (up to 60rem).

### `<YouTube>`: video embed
Shows only a thumbnail until the reader presses play, so the page stays fast.

| Prop | Type | Notes |
| --- | --- | --- |
| `id` | string, required | The video ID (`59JTCvpG_Ec` from `youtube.com/watch?v=59JTCvpG_Ec`). |
| `title` | string | Used for accessibility. Use the video title. |
| `start` | number | Start time in seconds. |
| `caption` | string | Text under the video. |
| `wide` | boolean | |

```mdx
<YouTube id="59JTCvpG_Ec" title="I Built a Talking Robot That Runs AI Locally" />
```

### `<Figure>`: image with caption

| Prop | Type | Notes |
| --- | --- | --- |
| `src` | imported image or URL, required | Import local images so they're optimized. |
| `alt` | string, required | |
| `caption` | string | |
| `wide` | boolean | |

```mdx
import gripper from './gripper.jpg';

<Figure src={gripper} alt="Three-finger gripper holding an egg" caption="The first version could already hold an egg." wide />
```

### `<Callout>`: highlighted note

| Prop | Type | Notes |
| --- | --- | --- |
| `type` | `note` \| `tip` \| `warning` | Default `note`. |
| `title` | string | Defaults to Note / Tip / Careful. |

```mdx
<Callout type="warning" title="Before you power it on">Set the stepper driver current limit first.</Callout>
```

### `<Expand>`: click to learn more
Collapsible section for side notes and deep dives, so the main text stays short. Markdown works inside.

| Prop | Type | Notes |
| --- | --- | --- |
| `title` | string, required | Phrase it as a question or topic. |
| `open` | boolean | Start expanded. |

```mdx
<Expand title="How does microstepping work?">
The driver splits each full step into smaller steps by…
</Expand>
```

### `<LineChart>`: interactive line chart
Hover, tap or arrow keys show values. Always renders a data table underneath (readable by LLMs and screen readers). Up to 4 series.

| Prop | Type | Notes |
| --- | --- | --- |
| `data` | array of objects, required | One object per x value, numbers only. |
| `x` | string, required | Key of the x value. |
| `y` | string or string[], required | Key(s) of the series. |
| `labels` | object | Display names: `{ pla: 'PLA', petg: 'PETG' }`. |
| `title`, `caption` | string | |
| `xLabel`, `yLabel` | string | Axis titles, include units. |
| `unit` | string | Appended to values: `" °C"`, `"%"`, `":1"`. |
| `height` | number | Default 300. |
| `zero` | boolean | Default `true` (y axis starts at 0). `false` zooms to the data. |
| `xFormat` | `number` \| `month` | `month` when x values are timestamps (`Date.UTC(2026, 0, 1)`); axis shows "Jan '26". |
| `area` | boolean | Shade the area under the first series. |
| `wide` | boolean | |

```mdx
<LineChart
	title="Gearbox temperature during the 48 h test"
	data={[{ h: 0, pla: 21, petg: 21 }, { h: 12, pla: 46, petg: 39 }, { h: 24, pla: 58, petg: 44 }]}
	x="h"
	y={['pla', 'petg']}
	labels={{ pla: 'PLA', petg: 'PETG' }}
	xLabel="hours"
	unit=" °C"
/>
```

Larger datasets: put them in a `data.json` next to the post and `import data from './data.json'`.

---

## 5. Custom interactive widgets

For anything the built-in components can't do (simulations, calculators, animated mechanisms, explorable diagrams), write a widget **next to the post** and import it:

```mdx
import GearRatio from './GearRatio.astro';

<GearRatio />
```

### Skeleton

```astro
---
// One sentence: what the widget shows and how to use it.
interface Props { start?: number }
const { start = 10 } = Astro.props;
---

<figure class="my-widget wide" data-my-widget data-start={start}>
	<!-- static markup; it should already make sense before the script runs -->
	<input type="range" class="slider" min="1" max="100" value={start} />
	<output class="value"></output>
</figure>

<script>
	// Runs once per page. Handle every instance separately.
	for (const el of document.querySelectorAll<HTMLElement>('[data-my-widget]')) {
		const slider = el.querySelector<HTMLInputElement>('.slider')!;
		const value = el.querySelector<HTMLOutputElement>('.value')!;
		const update = () => (value.textContent = slider.value);
		slider.addEventListener('input', update);
		update();
	}
</script>

<style>
	.my-widget {
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-radius: var(--radius);
		background: var(--surface);
	}
	input[type='range'] {
		accent-color: var(--accent);
	}
</style>
```

### Rules

1. **Plain Astro**: HTML, a `<script>` (TypeScript is fine), scoped `<style>`. No React/Vue. Small npm libraries are fine when imported inside the `<script>`; they only load on pages that use the widget. For 3D, `three` is fine.
2. **Only these CSS variables** for color and type, so dark mode works automatically. Never hard-code colors:
   - Backgrounds: `--paper` (page), `--surface` (cards), `--surface-2` (insets, hover)
   - Text: `--ink` (main), `--ink-2` (secondary), `--ink-3` (muted, labels)
   - Lines: `--rule`, `--rule-strong`
   - Accent: `--accent` (blue, for fills, marks and active states), `--accent-ink` (darker blue for text and links), `--accent-soft` (tinted background), `--on-accent` (text on an `--accent` background), `--warn`
   - Data series: `--data-1` blue, `--data-2` orange, `--data-3` purple, `--data-4` green, in that order, max 4
   - Fonts: `--font-sans`, `--font-mono` (numbers, labels, readouts)
   - Shape: `--radius`, `--radius-sm`, `--shadow`
3. **Mobile first**: must work at 360px wide and with touch. Use `grid` that collapses to one column under ~640px.
4. **Keyboard**: anything clickable is a `<button>` or input; charts and canvases get `tabindex="0"` and arrow keys if they show values.
5. **Motion**: if `prefers-reduced-motion` is set, start paused with a Play button. Pause animations when off-screen (`IntersectionObserver`).
6. **Multiple instances**: always query inside the widget's root element, never `document.querySelector` for inner parts.
7. **Untrusted text**: set labels with `textContent`, never `innerHTML` with data.
8. **No network calls** at runtime. Data comes from props or an imported JSON file.
9. **Facts in the text**: the post must state the key result in words too.
10. Charts follow the `<LineChart>` conventions: thin 2px lines, `--data-*` colors in order, legend for 2+ series, tooltip on hover, one y axis only, a data table.

### Widget catalog

Reuse these before building something new. Import with a relative path. If a widget gets used in a second post, move it to `src/components/mdx/`, register it in `src/pages/blog/[...slug].astro` (`components`), and move it to section 4 here.

| Widget | Location | What it does | Props |
| --- | --- | --- | --- |
| `GearRatio` | `src/content/posts/post-components/GearRatio.astro` | Two animated meshing spur gears; sliders set tooth counts; shows ratio, output RPM and torque multiplier. | none |

---

## 6. Before publishing

- [ ] `title` and `description` are specific; `date` is right; `draft: false`
- [ ] Every image has `alt` text; `cover` has `coverAlt`
- [ ] Key facts and results are written in the text, not only in widgets
- [ ] `npm run build` passes
- [ ] Checked in `npm run dev` on a narrow window and in dark mode (moon icon in the header)

Then commit and push to `main`. The site deploys automatically in about a minute.

---

## What happens automatically

- The post appears on the homepage, in the RSS feed, the sitemap, `llms.txt`, `llms-full.txt`, and as plain Markdown at `/blog/<slug>.md`.
- Structured data (BlogPosting) and social-card tags are generated from the frontmatter.
- Once view counting is set up, the view count shows next to the date (updated daily).
