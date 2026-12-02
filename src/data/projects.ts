/**
 * Projects, products and businesses. Add a new object to show it on the site.
 * `featured: true` puts it on the homepage. Order here is the order on the page.
 * `repo` ("owner/name") lets the daily sync fetch the current GitHub star count.
 */

export type ProjectKind = 'business' | 'project';

export interface Project {
	name: string;
	/** One line, ideally under 70 characters. */
	description: string;
	url: string;
	kind: ProjectKind;
	/** Short monogram shown when there is no logo, like a part number. */
	code: string;
	repo?: string;
	/** A highlight shown on the card, for example an award. */
	note?: string;
	links?: { label: string; url: string }[];
	featured?: boolean;
	year?: number;
	status?: 'active' | 'open source' | 'kit available' | 'archived';
}

export const projects: Project[] = [
	{
		name: 'Indystry.cc',
		code: 'IN',
		kind: 'business',
		description: 'Open-source machines anyone can build, with plans, kits and parts.',
		url: 'https://indystry.cc/',
		links: [{ label: 'Store', url: 'https://indystry.cc/store/' }],
		status: 'active',
		featured: true,
	},
	{
		name: 'Proste Części',
		code: 'PC',
		kind: 'business',
		description: 'My Polish YouTube channel and shop with DIY projects, kits and tools.',
		url: 'https://prosteczesci.pl/',
		links: [{ label: 'YouTube (PL)', url: 'https://www.youtube.com/@prosteczesci' }],
		status: 'active',
		featured: true,
	},
	{
		name: 'IndyMill',
		code: 'IM',
		kind: 'project',
		description: 'Open-source DIY metal CNC machine, built by makers on six continents.',
		url: 'https://indystry.cc/indymill-cnc-machine/',
		repo: 'NikodemBartnik/IndyMill',
		status: 'kit available',
		featured: true,
	},
	{
		name: 'IndyMower',
		code: 'MW',
		kind: 'project',
		description: 'Autonomous open-source robotic lawn mower you can build yourself.',
		url: 'https://indystry.cc/indymower/',
		status: 'open source',
		featured: true,
	},
	{
		name: 'StarTrckr',
		code: 'ST',
		kind: 'project',
		description: '3-axis star tracker for deep-sky astrophotography.',
		url: 'https://github.com/NikodemBartnik/StarTrckr',
		repo: 'NikodemBartnik/StarTrckr',
		note: '1st place, TRUMPF national competition',
		status: 'open source',
		featured: true,
	},
	{
		name: 'Talking AI robot head',
		code: 'AR',
		kind: 'project',
		description: 'An animatronic head that holds conversations with a local LLM.',
		url: 'https://www.youtube.com/watch?v=59JTCvpG_Ec',
		year: 2025,
		status: 'open source',
		featured: true,
	},
	{
		name: 'Machine Learning Robot',
		code: 'ML',
		kind: 'project',
		description: 'Arduino Uno robot that races autonomously using LIDAR and a classifier.',
		url: 'https://github.com/NikodemBartnik/Machine-Learning-Robot',
		repo: 'NikodemBartnik/Machine-Learning-Robot',
		status: 'open source',
	},
	{
		name: 'Mini Mars Rover',
		code: 'MR',
		kind: 'project',
		description: 'Educational robotics platform shaped like a small Mars rover.',
		url: 'https://github.com/NikodemBartnik/Mini-Mars-Rover',
		repo: 'NikodemBartnik/Mini-Mars-Rover',
		status: 'open source',
	},
	{
		name: 'DIY Weather Station',
		code: 'WS',
		kind: 'project',
		description: '3D-printed Pico W weather station with a self-hosted live dashboard.',
		url: 'https://github.com/NikodemBartnik/DIY-Weather-Station',
		repo: 'NikodemBartnik/DIY-Weather-Station',
		links: [{ label: 'Live data', url: 'https://weather.indystry.cc/' }],
		status: 'open source',
	},
	{
		name: '3D Printed Planetary Gearbox',
		code: 'PG',
		kind: 'project',
		description: 'Printable planetary gearboxes plus a test stand to measure them.',
		url: 'https://github.com/NikodemBartnik/3D-Printed-Planetary-Gearbox',
		repo: 'NikodemBartnik/3D-Printed-Planetary-Gearbox',
		status: 'open source',
	},
	{
		name: 'SPDR Bot',
		code: 'SB',
		kind: 'project',
		description: 'Four-legged spider robot for reinforcement learning in Isaac Sim.',
		url: 'https://github.com/Indystrycc/SpdrBot',
		repo: 'Indystrycc/SpdrBot',
		status: 'open source',
	},
	{
		name: 'Dremel CNC',
		code: 'DC',
		kind: 'project',
		description: 'A 3D-printed CNC machine built around a Dremel. The ancestor of IndyMill.',
		url: 'https://indystry.cc/how-to-build-3d-printed-dremel-cnc/',
		note: 'Winner, 10th Epilog Challenge on Instructables',
		status: 'archived',
	},
	{
		name: 'EggBot',
		code: 'EB',
		kind: 'project',
		description: 'A small CNC machine that draws on eggs. One of my first projects.',
		url: 'https://indystry.cc/cnc-eggbot/',
		status: 'archived',
	},
];
