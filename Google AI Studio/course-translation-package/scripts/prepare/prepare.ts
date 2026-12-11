/**
 * Prepare stage: build ready-to-paste prompt(s) for Google AI Studio.
 * Supports Blueprint-inspired --placeholders (@@CODE_n@@, @@IMG_n@@) and --max-chars H2 splitting.
 *
 *   npm run prompt -- --course my-course --chapter 01-intro
 *   npm run prompt -- --course my-course --chapter 05-big --mode translate --placeholders --max-chars 10000
 *   npm run prompt -- --course my-course --chapter 01-intro --mode teach
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { CONFIG_DIR, courseDirs, ensureDirs, loadConfig } from '../lib/config.js';
import { loadFixedPhrases, loadGlossary, termRegex } from '../lib/glossary.js';
import { loadManifest, selectChapters } from '../lib/manifest.js';
import { splitFrontmatter } from '../lib/markdown.js';

const { values: args } = parseArgs({
	options: {
		course: { type: 'string' },
		chapter: { type: 'string', multiple: true },
		mode: { type: 'string', default: 'full' }, // full | translate | teach
		placeholders: { type: 'boolean', default: false },
		'max-chars': { type: 'string', default: '0' },
	},
});

interface PlaceholderMap {
	id: string;
	sourceHash: string;
	codeBlocks: string[];
	images: { alt: string; target: string }[];
}

function maskPlaceholders(body: string, id: string, sourceHash: string): { masked: string; map: PlaceholderMap } {
	const codeBlocks: string[] = [];
	const images: { alt: string; target: string }[] = [];
	const lines = body.split('\n');
	const outLines: string[] = [];

	let fenceChar = '';
	let fenceLen = 0;
	let buf: string[] = [];

	for (const line of lines) {
		if (!fenceChar) {
			const open = line.match(/^\s*(`{3,}|~{3,})/);
			if (open) {
				fenceChar = open[1][0];
				fenceLen = open[1].length;
				buf = [line];
				continue;
			}
			// Replace markdown images outside inline code spans
			const replaced = line.replace(
				/`[^`]*`|!\[([^\]]*)\]\(([^)]+)\)/g,
				(full, alt, target) => {
					if (full.startsWith('`')) return full;
					images.push({ alt: alt ?? '', target });
					return `@@IMG_${images.length}|alt=${alt ?? ''}@@`;
				},
			);
			outLines.push(replaced);
		} else {
			buf.push(line);
			const closeRe = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`);
			if (closeRe.test(line)) {
				codeBlocks.push(buf.join('\n'));
				outLines.push(`@@CODE_${codeBlocks.length}@@`);
				fenceChar = '';
				fenceLen = 0;
				buf = [];
			}
		}
	}
	if (buf.length) {
		codeBlocks.push(buf.join('\n'));
		outLines.push(`@@CODE_${codeBlocks.length}@@`);
	}

	return {
		masked: outLines.join('\n'),
		map: { id, sourceHash, codeBlocks, images },
	};
}

function splitByH2(body: string, maxChars: number): string[] {
	if (!maxChars || maxChars <= 0 || body.length <= maxChars) return [body];
	const lines = body.split('\n');
	const sections: string[] = [];
	let current: string[] = [];
	let fenceChar = '';
	let fenceLen = 0;

	for (const line of lines) {
		if (!fenceChar) {
			const open = line.match(/^\s*(`{3,}|~{3,})/);
			if (open) {
				fenceChar = open[1][0];
				fenceLen = open[1].length;
			} else if (/^##\s+/.test(line) && current.length > 0) {
				sections.push(current.join('\n').trim());
				current = [];
			}
		} else if (new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`).test(line)) {
			fenceChar = '';
			fenceLen = 0;
		}
		current.push(line);
	}
	if (current.length) sections.push(current.join('\n').trim());

	const parts: string[] = [];
	let acc = '';
	for (const sec of sections) {
		if (acc && acc.length + sec.length + 2 > maxChars) {
			parts.push(acc);
			acc = sec;
		} else {
			acc = acc ? `${acc}\n\n${sec}` : sec;
		}
	}
	if (acc) parts.push(acc);
	return parts;
}

function main(): void {
	if (!args.course) throw new Error('--course <slug> is required');
	if (!['full', 'translate', 'teach'].includes(args.mode)) {
		throw new Error(`Invalid --mode "${args.mode}" (use full | translate | teach)`);
	}

	const cfg = loadConfig(args.course);
	const dirs = courseDirs(cfg.slug);
	ensureDirs(cfg.slug);
	const manifest = loadManifest(cfg);
	const glossary = loadGlossary(cfg.slug);
	const fixedPhrases = loadFixedPhrases(cfg.slug);
	const maxChars = Number(args['max-chars']) || 0;

	const sysFile = path.join(CONFIG_DIR, 'system-instruction.md');
	const styleFile = path.join(CONFIG_DIR, 'style-guide.md');
	if (!fs.existsSync(sysFile)) console.log(`! missing ${sysFile}`);
	const styleNote = fs.existsSync(styleFile) ? fs.readFileSync(styleFile, 'utf8').trim() : '';

	let created = 0;
	for (const entry of selectChapters(manifest, args.chapter)) {
		const srcFile = path.join(dirs.source, `${entry.id}.md`);
		if (!fs.existsSync(srcFile)) {
			console.log(`- ${entry.id}: no source markdown yet (run scrape/convert first)`);
			continue;
		}

		const srcRaw = fs.readFileSync(srcFile, 'utf8');
		const src = splitFrontmatter(srcRaw);
		const sourceHash = String(src.fm?.source_hash ?? entry.sourceHash ?? 'unknown');

		if (args.mode === 'teach') {
			const trFile = path.join(dirs.translated, `${entry.id}.md`);
			if (!fs.existsSync(trFile)) {
				console.log(`- ${entry.id}: no 02-translated markdown yet (needed for --mode teach)`);
				continue;
			}
			const tr = splitFrontmatter(fs.readFileSync(trFile, 'utf8'));
			const teachPrompt = [
				`# Tech Section Prompt (MODE: TEACH): ${entry.id}`,
				'',
				`> Paste \`config/system-instruction.md\` into AI Studio System Instructions, then paste below into the chat.`,
				'',
				'--- USER PROMPT ---',
				'',
				`MODE: TEACH — Review the translated chapter below from **${cfg.title}** and produce \`> [!tip] ${cfg.validation.teachingCallout || 'Tech Section'}\` callout(s) to insert after key sections.`,
				'',
				'## Strict Tech Section Rules',
				'1. **Different Angle**: NEVER repeat or paraphrase what the chapter already explains. Give under-the-hood mechanics, runtime behavior, production pitfalls, or architectural trade-offs.',
				'2. **NO Real-Life Analogies**: Do NOT use real-life/everyday metaphors (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, restaurants, traffic, etc.).',
				'3. Output format: Preceded by `<!-- AFTER: Heading Text -->` then `> [!tip] Tech Section: <Focus>` (no fenced code blocks inside).',
				'4. Follow `MY` = always `my(en)` and `EN` = English-only rules.',
				'',
				'## Translated Chapter',
				'',
				tr.body.trim(),
				'',
			].join('\n');
			const outFile = path.join(dirs.reports, `${entry.id}.teach-prompt.md`);
			fs.writeFileSync(outFile, teachPrompt);
			created++;
			console.log(`ok ${entry.id} -> ${path.relative(process.cwd(), outFile)} [teach mode]`);
			continue;
		}

		let body = src.body.trim();
		if (args.placeholders) {
			if (cfg.validation.codeBlocks === 'lenient') {
				console.log(`  ! ${entry.id}: codeBlocks is "lenient" — --placeholders keeps code 100% unchanged`);
			}
			const res = maskPlaceholders(body, entry.id, sourceHash);
			body = res.masked;
			fs.writeFileSync(
				path.join(dirs.reports, `${entry.id}.placeholders.json`),
				JSON.stringify(res.map, null, 2) + '\n',
			);
		}

		const matched = glossary.filter((t) => termRegex(t.en, t.aliases).test(body));
		const glossaryLines = matched.length
			? matched.map((t) => {
				const al = t.aliases?.length ? ` (aliases: ${t.aliases.join(', ')})` : '';
				if (t.handling === 'MY') return `- \`${t.en}\`${al} -> **MY**: ALWAYS write \`${t.my}(${t.en})\` on EVERY occurrence`;
				if (t.handling === 'VERB') return `- \`${t.en}\`${al} -> **VERB**: keep English root + Burmese helper (e.g. \`${t.my ?? t.en + ' လုပ်'}\`)`;
				return `- \`${t.en}\`${al} -> **EN**: keep English only`;
			})
			: ['- (No matching glossary terms — note any new technical terms for config/new-terms.md)'];

		const matchedPhrases = fixedPhrases.filter((p) => body.toLowerCase().includes(p.en.toLowerCase()));
		const phraseLines = matchedPhrases.map((p) => `- "${p.en}" -> "${p.my}"`);

		const parts = splitByH2(body, maxChars);
		if (parts.length === 1 && !args.placeholders && body.length > 14_000) {
			console.log(`  ! ${entry.id} is large (${body.length} chars) — tip: re-run with --placeholders --max-chars 10000`);
		}

		const techRule =
			args.mode === 'translate'
				? 'MODE: TRANSLATE ONLY — Do NOT add Tech Section callouts yet; focus 100% on faithful translation.'
				: cfg.validation.teachingCallout
					? `Add \`> [!tip] ${cfg.validation.teachingCallout}\` callout(s) where helpful using a DIFFERENT explanatory angle from the chapter (NO real-life analogies).`
					: 'Do not add extra callout sections.';

		parts.forEach((partBody, idx) => {
			const isMulti = parts.length > 1;
			const partLabel = isMulti ? ` (Part ${idx + 1}/${parts.length})` : '';
			const placeholderNote = args.placeholders
				? '- **Placeholders**: Keep every `@@CODE_n@@` untouched on its own line. In `@@IMG_n|alt=...@@`, translate ONLY the text after `alt=` and keep `@@IMG_n|alt=...@@` intact.'
				: `- Code block comments: **${cfg.validation.codeBlocks}** (${cfg.validation.codeBlocks === 'lenient' ? 'comments may be translated, code exact' : 'keep code blocks 100% unchanged'})`;

			const promptBody = [
				`# Translation Prompt: ${entry.id}${partLabel}`,
				'',
				`> **AI Studio Setup**: Paste \`config/system-instruction.md\` into System Instructions (turn OFF Search/URL tools), then paste below \`--- USER PROMPT ---\` into the chat.`,
				`> Source hash: \`${sourceHash}\``,
				isMulti ? `> Save this part's output to \`02-translated/${entry.id}.part-${idx + 1}.md\`, then run \`npm run finalize\`.` : '',
				'',
				'--- USER PROMPT ---',
				'',
				`Translate the following${partLabel} from **${cfg.title}** (\`${cfg.slug}/${entry.id}\`) into natural Burmese (Myanmar Unicode).`,
				'',
				'## Rules for This Output',
				placeholderNote,
				`- Tech Section: ${techRule}`,
				isMulti && idx > 0 ? '- Continue directly from the H2 heading below (do NOT add frontmatter or repeat H1).' : '',
				'- Output ONLY the translated Markdown (no outer ```markdown fence, no preamble/postamble).',
				'',
				'## Active Glossary Terms',
				...glossaryLines,
				...(phraseLines.length ? ['', '## Fixed Phrases', ...phraseLines] : []),
				'',
				idx === 0 && styleNote ? '## Style Quick Reference\n\n' + styleNote.slice(0, 1200) + (styleNote.length > 1200 ? '\n...(see config/style-guide.md)' : '') : '',
				'',
				'## Source Markdown to Translate',
				'',
				partBody,
				'',
			]
				.filter((x) => x !== undefined && x !== '')
				.join('\n')
				.replace(/\n{3,}/g, '\n\n');

			const outName = isMulti ? `${entry.id}.part-${idx + 1}.prompt.md` : `${entry.id}.prompt.md`;
			const outFile = path.join(dirs.reports, outName);
			fs.writeFileSync(outFile, promptBody);
			created++;
			console.log(`ok ${entry.id}${partLabel} -> ${path.relative(process.cwd(), outFile)} (${matched.length} glossary match(es), ${partBody.length} chars)`);
		});
	}
	console.log(`\nPrepared ${created} prompt file(s).`);
}

try {
	main();
} catch (e) {
	console.error(e instanceof Error ? e.message : e);
	process.exit(1);
}
