/**
 * Everything personal about the site lives here: who you are, your links,
 * the newsletter provider and which homepage layout to use.
 * Change this file to update the whole site; the design never needs touching.
 */

export type HomeLayout = 'intro-wall' | 'sidebar' | 'wall';

export type SocialId =
	| 'youtube'
	| 'instagram'
	| 'linkedin'
	| 'github'
	| 'x'
	| 'patreon'
	| 'instructables'
	| 'email';

export interface Social {
	id: SocialId;
	label: string;
	url: string;
	handle?: string;
}

export type NewsletterConfig =
	| { provider: 'kit'; formId: string }
	| { provider: 'buttondown'; username: string }
	// Any provider with a plain HTML form endpoint (MailerLite, Beehiiv, Mailchimp...).
	| { provider: 'custom'; action: string; emailField: string; hiddenFields?: Record<string, string> };

export const site = {
	url: 'https://nikodembartnik.com',
	name: 'Nikodem Bartnik',
	firstName: 'Nikodem',
	lang: 'en',
	location: 'Bytom, Poland',

	/**
	 * Which homepage to render at "/": 'wall' (short intro, then everything you publish),
	 * 'intro-wall' (bigger intro and a project list first) or 'sidebar' (profile on the left).
	 */
	homeLayout: 'wall' as HomeLayout,

	/** One sentence. Used in search results, social cards and llms.txt. */
	description:
		'Nikodem Bartnik is a Polish engineer, maker and YouTuber who builds robots, CNC machines and open-source hardware, and runs Indystry.cc and Proste Części.',

	/**
	 * Short intro shown at the top of the homepage and under every post.
	 * {subscribers}, {views} and {videos} are replaced with live channel stats.
	 */
	intro:
		"I'm an engineer and maker from Poland. I build robots, CNC machines and open-source hardware, share it with {subscribers} people on YouTube, and run Indystry.cc and Proste Części.",

	/** A slightly longer line for the homepage, under the intro. */
	introMore:
		'This is my corner of the internet without an algorithm: projects, experiments, and things I learn along the way.',

	jobTitle: 'Engineer, maker and YouTuber',

	/** Topics you want search engines and LLMs to associate with you. */
	knowsAbout: [
		'Robotics',
		'CNC machines',
		'3D printing',
		'Open-source hardware',
		'Electronics',
		'Arduino',
		'Machine learning',
		'Local LLMs',
		'Astrophotography',
		'NVIDIA Isaac Sim',
	],

	education: {
		degree: "Master's degree in Data Science",
		school: 'Silesian University of Technology',
		url: 'https://www.polsl.pl/',
	},

	contact: {
		general: 'nikodem@indystry.cc',
		sponsors: 'nikodem.bartnik@gmail.com',
	},

	socials: [
		{ id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@nikodembartnik', handle: '@nikodembartnik' },
		{ id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/nikodembartnik/', handle: '@nikodembartnik' },
		{ id: 'x', label: 'X', url: 'https://x.com/nikodembartnik', handle: '@nikodembartnik' },
		{ id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/nikodembartnik/' },
		{ id: 'github', label: 'GitHub', url: 'https://github.com/NikodemBartnik', handle: 'NikodemBartnik' },
		{ id: 'patreon', label: 'Patreon', url: 'https://www.patreon.com/nikodembartnik' },
	] satisfies Social[],

	/** Shown on the about page and in llms.txt. The {placeholders} update daily. */
	stats: [
		{ value: '{subscribers}', label: 'YouTube subscribers' },
		{ value: '{views}', label: 'video views' },
		{ value: '{videos}', label: 'videos published' },
		{ value: '6', label: 'continents with an IndyMill' },
	],

	newsletter: {
		/**
		 * Kit: Grow → Landing Pages & Forms → your form → Publish → HTML.
		 * The form ID is the number in `app.kit.com/forms/<ID>/subscriptions`.
		 * To switch providers later, change only this object.
		 */
		// "General form" in Kit.
		config: { provider: 'kit', formId: '8538496' } as NewsletterConfig,
		title: 'New projects in your inbox',
		pitch: 'Behind the scenes and project updates from my workshop. No spam.',
	},

	analytics: {
		/**
		 * Cookie-free view counting with GoatCounter (free for personal sites, no banner needed).
		 * Sign up at goatcounter.com, put your site code here (the "CODE" in CODE.goatcounter.com),
		 * and enable "Allow adding visitor counts on your website" in its settings.
		 * Leave empty to turn counting off.
		 */
		goatcounter: '',
	},

	youtube: {
		/** Long-form videos from this channel are pulled into the feed every day. */
		channelId: 'UChrCgXmIW1toX2B7viP6S7Q',
		channelUrl: 'https://www.youtube.com/@nikodembartnik',
	},
};
