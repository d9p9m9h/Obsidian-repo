/**
 * Finalize stage:
 *   --stage translated : auto-merge *.part-*.md if present, unwrap outer ```markdown fence,
 *                        restore @@CODE_n@@ & @@IMG_n@@ placeholders if used, stamp source_hash frontmatter
 *   --stage reviewed   : validate 03-reviewed/<id>.md and stamp reviewed frontmatter
 *   --stage approved   : require 0 errors on 03-reviewed/<id>.md, mark approved, optionally --export <obsidian-dir>
 *
 *   npm run finalize -- --course my-course --chapter 01-intro [--stage translated|reviewed|approved] [--export ~/Obsidian/Courses]
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { stringify } from 'yaml';
import { courseDirs, ensureDirs, loadConfig } from '../lib/config.js';
import { hashBody } from '../lib/hash.js';
import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js';
import { splitFrontmatter, unwrapOuterMarkdownFence } from '../lib/markdown.js';
import { validateChapter } from '../validate/validate.js';

const { values: args } = parseArgs({
	options: {
		course: { type: 'string' },
		chapter: { type: 'string', multiple: true },
		stage: { type: 'string', default: 'translated' },
		export: { type: 'string' },
	},
});

interface PlaceholderMap {
	id: string;
	sourceHash: string;
	codeBlocks: string[];
	images: { alt: string; target: string }[];
}

function extractH1(body: string): string | null {
	const m = body.match(/^#\s+(.+)$/m);
	return m ? m[1].trim() : null;
}

function cleanTranslationText(raw: string): { fm: Record<string, unknown> | null; body: string; unwrapped: boolean } {
	const normalized = raw.replace(/\r\n/g, '\n').replace(/\u00a0/g, ' ');
	const first = splitFrontmatter(normalized);
	const un = unwrapOuterMarkdownFence(first.body);
	if (un.unwrapped) {
		const inner = splitFrontmatter(un.text);
		return { fm: inner.fm ?? first.fm, body: inner.body.trim() + '\n', unwrapped: true };
	}
	return { fm: first.fm, body: first.body.trim() + '\n', unwrapped: false };
}

function restorePlaceholders(body: string, mapFile: string): { body: string; restored: boolean; warnings: string[] } {
	if (!fs.existsSync(mapFile) || !/@@(?:CODE|IMG)_\d+/.test(body)) {
		return { body, restored: false, warnings: [] };
	}
	const map = JSON.parse(fs.readFileSync(mapFile, 'utf8')) as PlaceholderMap;
	const warnings: string[] = [];
	let out = body;

	map.codeBlocks.forEach((code, idx) => {
		const token = `@@CODE_${idx + 1}@@`;
		const count = out.split(token).length - 1;
		if (count === 0) warnings.push(`missing placeholder ${token}`);
		else if (count > 1) warnings.push(`duplicate placeholder ${token} (${count}x)`);
		if (count > 0) out = out.split(token).join(code);
	});

	out = out.replace(/@@IMG_(\d+)\s*(?:\|\s*alt=([^@\n]*))?@@/g, (_m, nStr, alt) => {
		const img = map.images[Number(nStr) - 1];
		if (!img) {
			warnings.push(`unknown image placeholder @@IMG_${nStr}@@`);
			return _m;
		}
		const cleanAlt = (alt ?? img.alt).trim();
		return `![${cleanAlt}](${img.target})`;
	});

	return { body: out, restored: true, warnings };
}

function main(): void {
	if (!args.course) throw new Error('--course <slug> is required');
	if (!['translated', 'reviewed', 'approved'].includes(args.stage)) {
		throw new Error(`Invalid --stage "${args.stage}" (use translated | reviewed | approved)`);
	}

	const cfg = loadConfig(args.course);
	const dirs = courseDirs(cfg.slug);
	ensureDirs(cfg.slug);
	const manifest = loadManifest(cfg);

	let done = 0;
	let failed = 0;

	for (const entry of selectChapters(manifest, args.chapter)) {
		const srcFile = path.join(dirs.source, `${entry.id}.md`);
		if (!fs.existsSync(srcFile)) {
			console.log(`x ${entry.id}: source file missing`);
			failed++;
			continue;
		}

		const srcRaw = fs.readFileSync(srcFile, 'utf8');
		const src = splitFrontmatter(srcRaw);
		const srcHash = hashBody(src.body);
		const targetDir = args.stage === 'translated' ? dirs.translated : dirs.reviewed;
		const targetFile = path.join(targetDir, `${entry.id}.md`);

		let rawInput = '';
		let mergedParts = 0;
		if (args.stage === 'translated') {
			const partFiles = fs
				.readdirSync(dirs.translated)
				.filter((f) => new RegExp(`^${entry.id}\\.part-(\\d+)\\.md$`).test(f))
				.sort((a, b) => Number(a.match(/\.part-(\d+)\./)?.[1] ?? 0) - Number(b.match(/\.part-(\d+)\./)?.[1] ?? 0));
			if (partFiles.length > 0) {
				mergedParts = partFiles.length;
				rawInput = partFiles
					.map((f) => cleanTranslationText(fs.readFileSync(path.join(dirs.translated, f), 'utf8')).body.trim())
					.join('\n\n') + '\n';
			}
		}

		if (!rawInput) {
			if (!fs.existsSync(targetFile)) {
				console.log(`- ${entry.id}: missing ${path.relative(process.cwd(), targetFile)}`);
				if (args.stage !== 'translated') failed++;
				continue;
			}
			rawInput = fs.readFileSync(targetFile, 'utf8');
		}

		const cleaned = cleanTranslationText(rawInput);
		const placeholderRes =
			args.stage === 'translated'
				? restorePlaceholders(cleaned.body, path.join(dirs.reports, `${entry.id}.placeholders.json`))
				: { body: cleaned.body, restored: false, warnings: [] };

		for (const pw of placeholderRes.warnings) console.log(`  ! ${entry.id}: ${pw}`);

		const now = new Date().toISOString();
		const title = extractH1(placeholderRes.body) ?? (src.fm?.title ? String(src.fm.title) : entry.title ?? entry.id);

		const fmObj: Record<string, unknown> = {
			...(cleaned.fm ?? {}),
			id: entry.id,
			title,
			course: cfg.title,
			source_url: src.fm?.source_url ?? entry.url,
			source_hash: srcHash,
			status: args.stage,
			updated_at: now,
		};
		if (args.stage === 'approved') fmObj.approved_at = now;

		const stamped = `---\n${stringify(fmObj).trimEnd()}\n---\n\n${placeholderRes.body}`;
		const { issues } = validateChapter(cfg, srcRaw, stamped);
		const errors = issues.filter((i) => i.level === 'error');
		const warnings = issues.filter((i) => i.level === 'warn');

		if (args.stage === 'approved' && errors.length > 0) {
			console.log(`x ${entry.id}: CANNOT approve (${errors.length} error(s))`);
			for (const e of errors) console.log(`    ERROR [${e.code}] ${e.message}`);
			entry.status = 'failed';
			entry.errors = errors.length;
			entry.warnings = warnings.length;
			entry.updatedAt = now;
			failed++;
			continue;
		}

		fs.writeFileSync(targetFile, stamped);
		entry.errors = errors.length;
		entry.warnings = warnings.length;
		entry.updatedAt = now;
		if (errors.length === 0) entry.sourceChanged = undefined;

		if (args.stage === 'translated') {
			if (['pending', 'scraped', 'converted'].includes(entry.status)) entry.status = 'translated';
		} else if (args.stage === 'reviewed') {
			entry.status = errors.length > 0 ? 'failed' : entry.status === 'approved' ? 'approved' : 'reviewed';
		} else if (args.stage === 'approved') {
			entry.status = 'approved';
			if (args.export) {
				const exportCourseDir = path.join(args.export, cfg.slug);
				const exportChaptersDir = path.join(exportCourseDir, 'chapters');
				fs.mkdirSync(exportChaptersDir, { recursive: true });
				fs.writeFileSync(path.join(exportChaptersDir, `${entry.id}.md`), stamped);
				if (fs.existsSync(dirs.assets) && fs.readdirSync(dirs.assets).length > 0) {
					fs.cpSync(dirs.assets, path.join(exportCourseDir, 'assets'), { recursive: true });
				}
			}
		}

		done++;
		const notes = [
			mergedParts ? `merged ${mergedParts} parts` : '',
			cleaned.unwrapped ? 'unwrapped outer fence' : '',
			placeholderRes.restored ? 'restored placeholders' : '',
		]
			.filter(Boolean)
			.join(', ');
		console.log(`ok ${entry.id} -> ${entry.status}${notes ? ` [${notes}]` : ''} (${errors.length} error(s), ${warnings.length} warning(s))`);
	}

	saveManifest(cfg, manifest);
	console.log(`\nFinalized ${done} chapter(s) [${args.stage}]${failed ? `, ${failed} failed` : ''}.`);
	if (failed) process.exitCode = 1;
}

try {
	main();
} catch (e) {
	console.error(e instanceof Error ? e.message : e);
	process.exit(1);
}
