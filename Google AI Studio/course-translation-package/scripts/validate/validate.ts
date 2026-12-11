/**
 * Validate stage: compare 01-source/<id>.md (English) with 02-translated/<id>.md or 03-reviewed/<id>.md.
 * Structure must match; only the prose (and optional Tech Section callouts) may differ.
 *
 *   npm run validate -- --course my-course [--chapter 01-intro] [--stage translated|reviewed] [--strict]
 *
 * Exit code 1 when any chapter has errors (--strict: warnings count as errors).
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { visit } from 'unist-util-visit';
import type { Root } from 'mdast';
import { courseDirs, ensureDirs, loadConfig, type CourseConfig } from '../lib/config.js';
import { escapeRe, loadGlossary, termRegex, type GlossaryTerm } from '../lib/glossary.js';
import { hashBody } from '../lib/hash.js';
import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js';
import { parseMarkdown } from '../lib/markdown.js';

type Level = 'error' | 'warn';
type BlockNode = Root['children'][number];

interface Issue {
	level: Level;
	code: string;
	message: string;
}

interface Facts {
	topLevelBlocks: number;
	headings: number[];
	codeBlocks: { lang: string; value: string }[];
	inlineCode: string[];
	links: string[];
	anchors: string[];
	images: string[];
	tables: { rows: number; cols: number }[];
	lists: number;
	listItems: number;
	blockquotes: number;
	htmlNodes: number;
	thematicBreaks: number;
	prose: string;
}

// ---------- AST helpers ----------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function inlineText(n: any): string {
	if (!n) return '';
	if (typeof n.value === 'string') return n.value;
	return (n.children ?? []).map(inlineText).join('');
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blockText(n: any): string {
	if (!n) return '';
	if (typeof n.value === 'string') return n.value;
	if (!Array.isArray(n.children)) return '';
	const sep = n.type === 'paragraph' || n.type === 'heading' ? '' : '\n';
	return n.children.map(blockText).join(sep);
}

function splitTechCallouts(tree: Root, calloutLabel: string): { mainTree: Root; techCallouts: BlockNode[] } {
	const label = calloutLabel.trim();
	if (!label) return { mainTree: tree, techCallouts: [] };
	const markerRe = new RegExp(`^\\[![a-z-]+\\]\\s*${escapeRe(label)}(?:\\b|:|\\s|$)`, 'i');
	const mainChildren: BlockNode[] = [];
	const techCallouts: BlockNode[] = [];
	for (const child of tree.children) {
		if (child.type === 'blockquote' && child.children[0]?.type === 'paragraph') {
			const firstLine = inlineText(child.children[0]).trim();
			if (markerRe.test(firstLine)) {
				techCallouts.push(child);
				continue;
			}
		}
		mainChildren.push(child);
	}
	return { mainTree: { ...tree, children: mainChildren } as Root, techCallouts };
}

function extractTechProse(nodes: BlockNode[], calloutLabel: string): string {
	const label = calloutLabel.trim();
	const headerRe = label
		? new RegExp(`^\\[![a-z-]+\\]\\s*${escapeRe(label)}\\s*[:\\-–—]?\\s*`, 'i')
		: /^\[![a-z-]+\]\s*/i;
	const chunks: string[] = [];
	for (const n of nodes) {
		const prose: string[] = [];
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		visit(n, 'text', (t: any) => {
			prose.push(t.value);
		});
		const cleaned = prose.join('\n').replace(headerRe, '').trim();
		if (cleaned) chunks.push(cleaned);
	}
	return chunks.join('\n');
}

function collectFacts(tree: Root): Facts {
	const f: Facts = {
		topLevelBlocks: tree.children.length,
		headings: [],
		codeBlocks: [],
		inlineCode: [],
		links: [],
		anchors: [],
		images: [],
		tables: [],
		lists: 0,
		listItems: 0,
		blockquotes: 0,
		htmlNodes: 0,
		thematicBreaks: 0,
		prose: '',
	};
	const prose: string[] = [];
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	visit(tree, (node: any) => {
		switch (node.type) {
			case 'heading':
				f.headings.push(node.depth);
				break;
			case 'code':
				f.codeBlocks.push({ lang: node.lang ?? '', value: node.value });
				break;
			case 'inlineCode':
				f.inlineCode.push(node.value);
				break;
			case 'link':
			case 'definition':
				(String(node.url).startsWith('#') ? f.anchors : f.links).push(node.url);
				break;
			case 'image':
				f.images.push(node.url);
				break;
			case 'table':
				f.tables.push({ rows: node.children.length, cols: node.children[0]?.children.length ?? 0 });
				break;
			case 'list':
				f.lists++;
				break;
			case 'listItem':
				f.listItems++;
				break;
			case 'blockquote':
				f.blockquotes++;
				break;
			case 'html':
				f.htmlNodes++;
				break;
			case 'thematicBreak':
				f.thematicBreaks++;
				break;
			case 'text':
				prose.push(node.value);
				break;
		}
	});
	f.prose = prose.join('\n');
	return f;
}

// ---------- helpers ----------

function diffMulti(a: string[], b: string[]) {
	const count = new Map<string, number>();
	for (const x of a) count.set(x, (count.get(x) ?? 0) + 1);
	for (const x of b) count.set(x, (count.get(x) ?? 0) - 1);
	const missing: string[] = [];
	const extra: string[] = [];
	for (const [k, v] of count) {
		for (let i = 0; i < Math.abs(v); i++) (v > 0 ? missing : extra).push(k);
	}
	return { missing, extra };
}

const preview = (s: string, n = 60) => {
	const one = s.replace(/\s+/g, ' ').trim();
	return one.length > n ? one.slice(0, n) + '...' : one;
};
const list = (items: string[], max = 4) =>
	items.slice(0, max).map((i) => `"${preview(i)}"`).join(', ') +
	(items.length > max ? `, +${items.length - max} more` : '');

function firstDiff(a: string, b: string) {
	const al = a.split('\n');
	const bl = b.split('\n');
	for (let i = 0; i < Math.max(al.length, bl.length); i++) {
		if (al[i] !== bl[i]) return { line: i + 1, a: al[i] ?? '', b: bl[i] ?? '' };
	}
	return null;
}

const HASH_COMMENT_LANGS = new Set([
	'bash', 'sh', 'shell', 'zsh', 'yaml', 'yml', 'python', 'py', 'ruby', 'rb', 'toml',
	'dockerfile', 'env', 'ini', 'conf', 'powershell', 'ps1', 'makefile', 'r',
]);

function stripComments(lang: string, code: string): string {
	let c = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
	c = c.replace(/(^|\s)\/\/.*$/gm, '$1');
	if (HASH_COMMENT_LANGS.has(lang.toLowerCase())) c = c.replace(/(^|\s)#.*$/gm, '$1');
	return c
		.split('\n')
		.map((l) => l.trim())
		.filter(Boolean)
		.join('\n');
}

const mermaidType = (v: string) =>
	(v.split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('%%')) ?? '').split(/\s+/)[0].toLowerCase();

function checkGlossary(
	terms: GlossaryTerm[],
	srcProse: string,
	trProse: string,
	level: Level,
	add: (level: Level, code: string, message: string) => void,
): void {
	const sorted = [...terms].sort((a, b) => b.en.length - a.en.length);
	let maskedSrc = srcProse;
	let maskedTr = trProse;
	const MASK = ' __GLOSSARY__ ';

	for (const t of sorted) {
		const allForms = [t.en, ...(t.aliases ?? [])].sort((a, b) => b.length - a.length);
		const enGroup = allForms.map((f) => `${escapeRe(f)}(?:s|es)?`).join('|');
		const enRe = termRegex(t.en, t.aliases);
		const srcCount = (maskedSrc.match(enRe) ?? []).length;

		if (t.handling === 'MY' && t.my) {
			const pairedRe = new RegExp(`${escapeRe(t.my)}\\s*\\(\\s*(?:${enGroup})\\s*\\)`, 'gi');
			const pairedCount = (maskedTr.match(pairedRe) ?? []).length;
			let remainingTr = maskedTr.replace(pairedRe, MASK);

			const bareMyRe = new RegExp(escapeRe(t.my), 'g');
			const bareMyCount = (remainingTr.match(bareMyRe) ?? []).length;
			remainingTr = remainingTr.replace(bareMyRe, MASK);

			const bareEnCount = (remainingTr.match(enRe) ?? []).length;

			if (bareMyCount > 0) {
				add(
					level,
					'GLOSSARY_MY_MISSING_EN',
					`"${t.my}" appears ${bareMyCount} time(s) without "(${t.en})". MY terms must ALWAYS be written as ${t.my}(${t.en}).`,
				);
			}
			if (bareEnCount > 0) {
				add(
					level,
					'GLOSSARY_MY_MISSING_MY',
					`"${t.en}" appears ${bareEnCount} time(s) without "${t.my}(...)". MY terms must ALWAYS be written as ${t.my}(${t.en}).`,
				);
			}
			if (srcCount > 0 && pairedCount === 0 && bareMyCount === 0 && bareEnCount === 0) {
				add(
					level,
					'GLOSSARY_TERM_DROPPED',
					`Source uses "${t.en}" (${srcCount}x), but "${t.my}(${t.en})" was not found in translation.`,
				);
			}
			maskedTr = remainingTr.replace(enRe, MASK);
		} else if (t.handling === 'VERB') {
			const wrappedRe = new RegExp(`[\\u1000-\\u109F]\\s*\\(\\s*(?:${enGroup})\\s*\\)`, 'gi');
			if (wrappedRe.test(maskedTr)) {
				add(
					level,
					'GLOSSARY_VERB_BRACKET',
					`VERB term "${t.en}" used my(${t.en}) brackets; write English root + Burmese helper (e.g. "${t.my ?? t.en + ' လုပ်'}").`,
				);
			}
			const trCount = (maskedTr.match(enRe) ?? []).length;
			if (srcCount > 0 && trCount === 0) {
				add(
					level,
					'GLOSSARY_VERB_MISSING',
					`VERB term "${t.en}" appeared ${srcCount} time(s) in source, but English root is missing (expected e.g. "${t.my ?? t.en + ' လုပ်'}").`,
				);
			}
			maskedTr = maskedTr.replace(enRe, MASK);
		} else {
			const wrappedRe = new RegExp(`[\\u1000-\\u109F]\\s*\\(\\s*(?:${enGroup})\\s*\\)`, 'gi');
			if (wrappedRe.test(maskedTr)) {
				add(
					level,
					'GLOSSARY_EN_TRANSLATED',
					`EN term "${t.en}" was written in my(${t.en}) format; keep EN terms in English only.`,
				);
			}
			const trCount = (maskedTr.match(enRe) ?? []).length;
			if (srcCount > 0 && trCount === 0) {
				add(
					level,
					'GLOSSARY_EN_MISSING',
					`EN term "${t.en}" appeared ${srcCount} time(s) in source, but is missing in translation.`,
				);
			}
			maskedTr = maskedTr.replace(enRe, MASK);
		}
		maskedSrc = maskedSrc.replace(enRe, MASK);
	}
}

const ZAWGYI_RE = /(^|[^\u1000-\u109F\u200B\u200C\u200D])[\u1031\u103B\u103C]/g;
const AI_PREAMBLE = /^(sure|certainly|of course|okay|here is|here's|below is)\b/i;
const AI_POSTAMBLE = /^(let me know|i hope this|feel free|hope this helps)/i;

// ---------- the checks ----------

export interface ValidationResult {
	issues: Issue[];
	stats: Record<string, number | string>;
}

export function validateChapter(cfg: CourseConfig, srcText: string, trText: string): ValidationResult {
	const issues: Issue[] = [];
	const add = (level: Level, code: string, message: string) => issues.push({ level, code, message });
	const v = cfg.validation;

	const src = parseMarkdown(srcText);
	const tr = parseMarkdown(trText);
	const sf = collectFacts(src.tree);

	// 0. AI wrapper / chatter / leftover markers
	const first = tr.tree.children[0];
	if (tr.tree.children.length === 1 && first?.type === 'code' && /^(markdown|md)$/i.test(first.lang ?? '')) {
		add('error', 'WRAPPED_IN_FENCE', 'The whole translation is wrapped in a ```markdown fence. Remove the outer fence.');
		return { issues, stats: { sourceBlocks: sf.topLevelBlocks, translatedBlocks: 1 } };
	}
	if (first?.type === 'paragraph' && AI_PREAMBLE.test(inlineText(first).trim())) {
		add('error', 'AI_PREAMBLE', `Translation starts with chatter: "${preview(inlineText(first))}"`);
	}
	const last = tr.tree.children[tr.tree.children.length - 1];
	if (last?.type === 'paragraph' && AI_POSTAMBLE.test(inlineText(last).trim())) {
		add('warn', 'AI_POSTAMBLE', `Translation ends with chatter: "${preview(inlineText(last))}"`);
	}
	if (/<!--\s*TRUNCATED/i.test(tr.body)) {
		add('error', 'TRUNCATED_MARKER', 'Found <!-- TRUNCATED... --> marker; translation was cut off.');
	}
	if (/@@(?:CODE|IMG)_\d+/.test(tr.body)) {
		add('error', 'UNRESTORED_PLACEHOLDER', 'Found leftover @@CODE_n@@ or @@IMG_n@@ placeholder. Run "npm run finalize" first.');
	}

	// Separate optional Tech Section callouts
	const { mainTree, techCallouts } = splitTechCallouts(tr.tree, v.teachingCallout);
	const tf = collectFacts(mainTree);
	const techProse = extractTechProse(techCallouts, v.teachingCallout);
	const allProse = [tf.prose, techProse].filter(Boolean).join('\n');

	// 1. frontmatter / stale translation
	const srcHash = hashBody(src.body);
	if (!tr.fm) {
		add('warn', 'FRONTMATTER_MISSING', 'No frontmatter in the translation (add it in the finalize step).');
	} else if (tr.fm.source_hash && tr.fm.source_hash !== srcHash) {
		add('error', 'STALE_TRANSLATION', 'source_hash in the translation differs from the current source: the source page changed.');
	}

	// 2. truncation / extra content
	const ratio = sf.topLevelBlocks ? tf.topLevelBlocks / sf.topLevelBlocks : 1;
	if (ratio < v.minBlockRatio) {
		add('error', 'TRUNCATED', `Only ${tf.topLevelBlocks} top-level blocks vs ${sf.topLevelBlocks} in the source (${Math.round(ratio * 100)}%). Output cut off or sections skipped?`);
	} else if (!v.allowExtraContent && ratio > 1.25) {
		add('warn', 'EXTRA_CONTENT', `${tf.topLevelBlocks} top-level blocks vs ${sf.topLevelBlocks} in the source. Content added? (set validation.allowExtraContent: true if intended)`);
	}

	// 3. headings
	if (sf.headings.length !== tf.headings.length) {
		add('error', 'HEADING_COUNT', `Headings: ${sf.headings.length} in source, ${tf.headings.length} in translation.`);
	} else {
		const i = sf.headings.findIndex((d, idx) => d !== tf.headings[idx]);
		if (i >= 0) add('error', 'HEADING_LEVEL', `Heading #${i + 1} changed level (H${sf.headings[i]} -> H${tf.headings[i]}).`);
	}

	// 4. code blocks
	const sc = sf.codeBlocks;
	const tc = tf.codeBlocks;
	const norm = (b: { lang: string; value: string }) =>
		b.lang.toLowerCase() === 'mermaid'
			? `mermaid:${mermaidType(b.value)}`
			: v.codeBlocks === 'lenient'
				? stripComments(b.lang, b.value)
				: b.value;
	if (sc.length !== tc.length) {
		add('error', 'CODE_COUNT', `Code blocks: ${sc.length} in source, ${tc.length} in translation.`);
		const d = diffMulti(sc.map(norm), tc.map(norm));
		if (d.missing.length) add('error', 'CODE_MISSING', `Missing/changed code block(s): ${list(d.missing)}`);
		if (d.extra.length) add('warn', 'CODE_EXTRA', `Unexpected code block(s): ${list(d.extra)}`);
	} else {
		sc.forEach((a, i) => {
			const b = tc[i];
			if (a.lang.toLowerCase() !== b.lang.toLowerCase()) {
				add('error', 'CODE_LANG', `Code block #${i + 1}: language "${a.lang}" -> "${b.lang}".`);
			}
			if (a.lang.toLowerCase() === 'mermaid') {
				if (mermaidType(a.value) !== mermaidType(b.value)) {
					add('error', 'MERMAID_TYPE', `Mermaid block #${i + 1}: diagram type "${mermaidType(a.value)}" -> "${mermaidType(b.value)}".`);
				}
			} else if (norm(a) !== norm(b)) {
				const d = firstDiff(norm(a), norm(b));
				add('error', 'CODE_CONTENT', `Code block #${i + 1} (${a.lang || 'text'}) changed${d ? ` at line ${d.line}: "${preview(d.a, 40)}" -> "${preview(d.b, 40)}"` : ''}.`);
			}
		});
	}

	// 5. inline code
	if (v.inlineCode !== 'off') {
		const d = diffMulti(sf.inlineCode, tf.inlineCode);
		if (d.missing.length || d.extra.length) {
			add(
				v.inlineCode === 'error' ? 'error' : 'warn',
				'INLINE_CODE',
				`Inline code differs. Missing: ${d.missing.length ? list(d.missing) : '-'}; unexpected: ${d.extra.length ? list(d.extra) : '-'}.`,
			);
		}
	}

	// 6. links, images, anchors
	const ld = diffMulti(sf.links, tf.links);
	if (ld.missing.length || ld.extra.length) {
		add('error', 'LINKS', `Link URLs differ. Missing: ${ld.missing.length ? list(ld.missing) : '-'}; unexpected: ${ld.extra.length ? list(ld.extra) : '-'}.`);
	}
	const idf = diffMulti(sf.images, tf.images);
	if (idf.missing.length || idf.extra.length) {
		add('error', 'IMAGES', `Image URLs differ. Missing: ${idf.missing.length ? list(idf.missing) : '-'}; unexpected: ${idf.extra.length ? list(idf.extra) : '-'}.`);
	}
	if (sf.anchors.length) {
		add('warn', 'ANCHORS', `${sf.anchors.length} in-page anchor link(s) (${list(sf.anchors, 3)}). Check they still point to the translated headings.`);
	}

	// 7. other structure
	if (sf.tables.length !== tf.tables.length) {
		add('error', 'TABLE_COUNT', `Tables: ${sf.tables.length} in source, ${tf.tables.length} in translation.`);
	} else {
		sf.tables.forEach((t, i) => {
			const u = tf.tables[i];
			if (t.rows !== u.rows || t.cols !== u.cols) {
				add('error', 'TABLE_SHAPE', `Table #${i + 1}: ${t.rows}x${t.cols} -> ${u.rows}x${u.cols}.`);
			}
		});
	}
	const soft: [string, number, number][] = [
		['lists', sf.lists, tf.lists],
		['list items', sf.listItems, tf.listItems],
		['blockquotes', sf.blockquotes, tf.blockquotes],
		['HTML nodes', sf.htmlNodes, tf.htmlNodes],
		['horizontal rules', sf.thematicBreaks, tf.thematicBreaks],
	];
	for (const [name, a, b] of soft) {
		if (a !== b) add('warn', 'STRUCTURE', `${name}: ${a} in source, ${b} in translation.`);
	}

	// 8. Tech Section callout checks
	if (v.teachingCallout.trim()) {
		const label = v.teachingCallout.trim();
		const looseLabelRe = new RegExp(`^\\s*${escapeRe(label)}\\b`, 'i');
		if (!looseLabelRe.test(sf.prose)) {
			for (const node of mainTree.children) {
				if ((node.type === 'heading' || node.type === 'paragraph') && looseLabelRe.test(inlineText(node))) {
					add('warn', 'TECH_SECTION_FORMAT', `Found "${label}" outside an Obsidian callout (> [!tip] ${label}).`);
					break;
				}
			}
		}
		techCallouts.forEach((tc, idx) => {
			const full = blockText(tc);
			const bodyOnly = extractTechProse([tc], label);
			if (bodyOnly.replace(/\s+/g, '').length < 25) {
				add('warn', 'TECH_SECTION_EMPTY', `${label} #${idx + 1} looks empty or too short.`);
			}
			let hasFencedCode = false;
			visit(tc, 'code', () => {
				hasFencedCode = true;
			});
			if (hasFencedCode) {
				add('warn', 'TECH_SECTION_CODE', `${label} #${idx + 1} contains a fenced code block; prefer prose/inline code so code blocks stay 1-to-1 with source.`);
			}
			for (const bad of v.techSectionForbidden) {
				const hit = /[A-Za-z]/.test(bad) && !/[\u1000-\u109F]/.test(bad)
					? new RegExp(`(?<![A-Za-z-])${escapeRe(bad)}(?![A-Za-z-])`, 'i').test(full)
					: full.toLowerCase().includes(bad.toLowerCase());
				if (hit) {
					add('error', 'TECH_SECTION_FORBIDDEN', `${label} #${idx + 1} contains forbidden term "${bad}" (no real-life analogies or forbidden references).`);
				}
			}
		});
	}

	// 9. Glossary checks
	const glossaryTerms = loadGlossary(cfg.slug);
	if (v.glossary !== 'off' && glossaryTerms.length > 0) {
		checkGlossary(glossaryTerms, sf.prose, allProse, v.glossary, add);
	}

	// 10. Burmese quality
	const zawgyi = allProse.match(ZAWGYI_RE);
	if (zawgyi) {
		add('error', 'ZAWGYI', `Possible Zawgyi text (${zawgyi.length} suspicious sequence(s)). Output must be Myanmar Unicode.`);
	}
	const myDigits = allProse.match(/[\u1040-\u1049]/g);
	if (myDigits) {
		add('warn', 'MYANMAR_DIGITS', `Found ${myDigits.length} Myanmar digit(s) (e.g. ၁, ၂). Style guide prefers ASCII 0-9.`);
	}
	const my = (allProse.match(/[\u1000-\u1021]/g) ?? []).length;
	const latin = (allProse.match(/[A-Za-z]/g) ?? []).length;
	const burmeseRatio = my + latin ? my / (my + latin) : 1;
	if (burmeseRatio < 0.05) {
		add('error', 'NOT_TRANSLATED', `Almost no Burmese in the prose (${Math.round(burmeseRatio * 100)}%).`);
	} else if (burmeseRatio < v.minBurmeseRatio) {
		add('warn', 'LOW_BURMESE', `Burmese is only ${Math.round(burmeseRatio * 100)}% of the prose letters (threshold ${Math.round(v.minBurmeseRatio * 100)}%). Parts left in English?`);
	}

	return {
		issues,
		stats: {
			sourceBlocks: sf.topLevelBlocks,
			translatedBlocks: tf.topLevelBlocks,
			techSections: techCallouts.length,
			codeBlocks: sc.length,
			links: sf.links.length,
			images: sf.images.length,
			glossaryTerms: glossaryTerms.length,
			burmeseRatio: Math.round(burmeseRatio * 100) / 100,
		},
	};
}

// ---------- CLI ----------

function main(): void {
	const { values: args } = parseArgs({
		options: {
			course: { type: 'string' },
			chapter: { type: 'string', multiple: true },
			stage: { type: 'string', default: 'translated' },
			strict: { type: 'boolean', default: false },
		},
	});
	if (!args.course) throw new Error('--course <slug> is required');
	if (args.stage !== 'translated' && args.stage !== 'reviewed') {
		throw new Error(`Invalid --stage "${args.stage}" (use translated or reviewed)`);
	}

	const cfg = loadConfig(args.course);
	const dirs = courseDirs(cfg.slug);
	ensureDirs(cfg.slug);
	const manifest = loadManifest(cfg);
	const targetDir = args.stage === 'reviewed' ? dirs.reviewed : dirs.translated;

	let failed = 0;
	let checked = 0;
	for (const entry of selectChapters(manifest, args.chapter)) {
		const srcFile = path.join(dirs.source, `${entry.id}.md`);
		const trFile = path.join(targetDir, `${entry.id}.md`);
		if (!fs.existsSync(trFile)) {
			console.log(`- ${entry.id}: not in ${args.stage === 'reviewed' ? '03-reviewed' : '02-translated'} yet`);
			continue;
		}
		if (!fs.existsSync(srcFile)) {
			console.log(`x ${entry.id}: source file missing (run scrape/convert first)`);
			failed++;
			continue;
		}

		const { issues, stats } = validateChapter(cfg, fs.readFileSync(srcFile, 'utf8'), fs.readFileSync(trFile, 'utf8'));
		const errors = issues.filter((i) => i.level === 'error');
		const warnings = issues.filter((i) => i.level === 'warn');
		const bad = errors.length > 0 || (args.strict && warnings.length > 0);
		checked++;
		if (bad) failed++;

		console.log(`${bad ? 'x' : 'ok'} ${entry.id} [${args.stage}] (${errors.length} error(s), ${warnings.length} warning(s))`);
		for (const i of issues) console.log(`    ${i.level === 'error' ? 'ERROR' : 'warn '} [${i.code}] ${i.message}`);

		const reportName = args.stage === 'reviewed' ? `${entry.id}.reviewed.validation.json` : `${entry.id}.validation.json`;
		fs.writeFileSync(
			path.join(dirs.reports, reportName),
			JSON.stringify({ id: entry.id, stage: args.stage, checkedAt: new Date().toISOString(), errors, warnings, stats }, null, 2) + '\n',
		);

		entry.errors = errors.length;
		entry.warnings = warnings.length;
		entry.validatedAt = new Date().toISOString();
		entry.updatedAt = entry.validatedAt;
		if (bad) {
			entry.status = 'failed';
		} else if (args.stage === 'reviewed') {
			if (entry.status !== 'approved') entry.status = 'reviewed';
		} else if (['pending', 'scraped', 'converted', 'translated', 'failed', 'validated'].includes(entry.status)) {
			entry.status = 'validated';
		}
	}
	saveManifest(cfg, manifest);
	console.log(`\nChecked ${checked} chapter(s) [${args.stage}], ${failed} failed.`);
	if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
	try {
		main();
	} catch (e) {
		console.error(e instanceof Error ? e.message : e);
		process.exit(1);
	}
}
