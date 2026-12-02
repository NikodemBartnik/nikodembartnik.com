import type { HomeLayout } from '../../site.config';
import IntroWall from './IntroWall.astro';
import Sidebar from './Sidebar.astro';
import Wall from './Wall.astro';

// The homepage layouts, picked with `homeLayout` in site.config.ts.
export const homeLayouts = {
	wall: { component: Wall, width: 'prose' },
	'intro-wall': { component: IntroWall, width: 'prose' },
	sidebar: { component: Sidebar, width: 'page' },
} as const satisfies Record<HomeLayout, { component: unknown; width: 'prose' | 'wide' | 'page' }>;
