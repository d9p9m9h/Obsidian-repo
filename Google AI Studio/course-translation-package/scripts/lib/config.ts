import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export interface ChapterRef {
	id: string;
	url: string;
}

export interface CourseConfig {
	slug: string;
	title: string;
	license: string;
	chapters: ChapterRef[];
	discover?: { url: string; linkSelector: string; include?: string };
	selectors: {
		content: string; // main content container (single CSS selector)
		remove: string[]; // elements removed before conversion (added to the defaults)
		expand: string[]; // clicked inside content (accordions, tabs)
		reveal: string[]; // un-hidden inside the page before saving HTML
	};
	validation: {
		codeBlocks: 'exact' | 'lenient'; // lenient ignores code comments (they may be translated)
		inlineCode: 'warn' | 'error' | 'off';
		allowExtraContent: boolean; // true when the translation adds sections (e.g. teaching notes)
		minBlockRatio: number; // translated top-level blocks / source blocks, below = truncated
		minBurmeseRatio: number; // Myanmar letters / (Myanmar + Latin letters) in prose
		teachingCallout: string; // label of the teaching callout, e.g. "Tech Section" ('' = none)
		techSectionForbidden: string[]; // words that must not appear inside teaching callouts
		glossary: 'warn' | 'error' | 'off'; // MY terms must always be written as my(en)
	};
}

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..', '..');
export const CONFIG_DIR = path.join(ROOT, 'config');

export function courseDirs(slug: string) {
	const root = path.join(ROOT, 'courses', slug);
	return {
		root,
		config: path.join(root, 'course.yml'),
		manifest: path.join(root, 'manifest.json'),
		raw: path.join(root, '00-raw'),
		source: path.join(root, '01-source'),
		translated: path.join(root, '02-translated'),
		reviewed: path.join(root, '03-reviewed'),
		assets: path.join(root, 'assets'),
		reports: path.join(root, 'reports'),
	};
}

export function ensureDirs(slug: string): void {
	const d = courseDirs(slug);
	for (const dir of [d.raw, d.source, d.translated, d.reviewed, d.assets, d.reports]) {
		fs.mkdirSync(dir, { recursive: true });
	}
}

const DEFAULT_REMOVE = [
	'script',
	'style',
	'noscript',
	'button',
	'form',
	'a.anchor',
	'a.hash-link',
	'.anchor-link',
	'.copy-button',
];

const DEFAULTS = {
	selectors: {
		content: 'main',
		remove: [] as string[],
		expand: ['button[aria-expanded="false"]', '[role="tab"]'],
		reveal: ['details', '[role="tabpanel"]'],
	},
	validation: {
		codeBlocks: 'exact',
		inlineCode: 'warn',
		allowExtraContent: false,
		minBlockRatio: 0.85,
		minBurmeseRatio: 0.25,
		teachingCallout: '',
		techSectionForbidden: ['လက်တွေ့ဘဝ', 'နေ့စဉ်ဘဝ', 'real-life', 'real life', 'real-world', 'Laravel'],
		glossary: 'warn',
	},
} as const;

export function loadConfig(slug: string): CourseConfig {
	const dirs = courseDirs(slug);
	if (!fs.existsSync(dirs.config)) {
		throw new Error(`course.yml not found: ${dirs.config}\n  -> copy courses/_template to courses/${slug} first`);
	}
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const user: any = parse(fs.readFileSync(dirs.config, 'utf8')) ?? {};
	const sel = user.selectors ?? {};
	return {
		slug,
		title: user.title ?? slug,
		license: user.license ?? '',
		chapters: user.chapters ?? [],
		discover: user.discover,
		selectors: {
			content: sel.content ?? DEFAULTS.selectors.content,
			remove: [...DEFAULT_REMOVE, ...(sel.remove ?? [])],
			expand: sel.expand ?? [...DEFAULTS.selectors.expand],
			reveal: sel.reveal ?? [...DEFAULTS.selectors.reveal],
		},
		validation: {
			...DEFAULTS.validation,
			techSectionForbidden: [...DEFAULTS.validation.techSectionForbidden],
			...(user.validation ?? {}),
		} as CourseConfig['validation'],
	};
}
