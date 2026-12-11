/**
 * Validate stage: compare 01-source/<id>.md (English) with 02-translated/<id>.md (Burmese).
 * Structure must match; only the prose may change.
 *
 *   npm run validate -- --course my-course [--chapter 01-intro] [--strict]
 *
 * Exit code 1 when any chapter has errors (--strict: warnings count as errors).
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { visit } from 'unist-util-visit';
import { parse as parseYaml } from 'yaml';
import type { Root } from 'mdast';
import { courseDirs, ensureDirs, loadConfig, type CourseConfig } from '../lib/config.js';
import { hashBody } from '../lib/hash.js';
import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js';

type Level = 'error' | 'warn';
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

// ---------- parsing ----------

function parseMarkdown(text: string) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  let fm: Record<string, unknown> | null = null;
  let body = text;
  if (m) {
    try {
      fm = (parseYaml(m[1]) as Record<string, unknown>) ?? {};
    } catch {
      fm = null;
    }
    body = text.slice(m[0].length);
  }
  const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root;
  return { fm, body, tree };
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
  items.slice(0, max).map((i) => `"${preview(i)}"`).join(', ') + (items.length > max ? `, +${items.length - max} more` : '');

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

/** Remove comments so that translated comments do not count as code changes (lenient mode). */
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

// In Zawgyi, vowel sign E / medial ya / medial ra are typed BEFORE the consonant.
// In Unicode they always follow a consonant, so one at the start of a word is a strong Zawgyi signal.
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
  const tf = collectFacts(tr.tree);

  // 0. AI wrapper / chatter
  const first = tr.tree.children[0];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const textOf = (n: any): string => (n?.children ?? []).map((c: any) => c.value ?? textOf(c)).join('');
  if (tr.tree.children.length === 1 && first?.type === 'code' && /^(markdown|md)$/i.test(first.lang ?? '')) {
    add('error', 'WRAPPED_IN_FENCE', 'The whole translation is wrapped in a ```markdown fence. Remove the outer fence.');
    return { issues, stats: { sourceBlocks: sf.topLevelBlocks, translatedBlocks: tf.topLevelBlocks } };
  }
  if (first?.type === 'paragraph' && AI_PREAMBLE.test(textOf(first).trim())) {
    add('error', 'AI_PREAMBLE', `Translation starts with chatter: "${preview(textOf(first))}"`);
  }
  const last = tr.tree.children[tr.tree.children.length - 1];
  if (last?.type === 'paragraph' && AI_POSTAMBLE.test(textOf(last).trim())) {
    add('warn', 'AI_POSTAMBLE', `Translation ends with chatter: "${preview(textOf(last))}"`);
  }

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
      add(v.inlineCode === 'error' ? 'error' : 'warn', 'INLINE_CODE',
        `Inline code differs. Missing: ${d.missing.length ? list(d.missing) : '-'}; unexpected: ${d.extra.length ? list(d.extra) : '-'}.`);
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

  // 8. Burmese quality
  const zawgyi = tf.prose.match(ZAWGYI_RE);
  if (zawgyi) {
    add('error', 'ZAWGYI', `Possible Zawgyi text (${zawgyi.length} suspicious sequence(s)). Output must be Myanmar Unicode.`);
  }
  const my = (tf.prose.match(/[\u1000-\u1021]/g) ?? []).length;
  const latin = (tf.prose.match(/[A-Za-z]/g) ?? []).length;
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
      codeBlocks: sc.length,
      links: sf.links.length,
      images: sf.images.length,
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
      strict: { type: 'boolean', default: false },
    },
  });
  if (!args.course) throw new Error('--course <slug> is required');

  const cfg = loadConfig(args.course);
  const dirs = courseDirs(cfg.slug);
  ensureDirs(cfg.slug);
  const manifest = loadManifest(cfg);

  let failed = 0;
  let checked = 0;
  for (const entry of selectChapters(manifest, args.chapter)) {
    const srcFile = path.join(dirs.source, `${entry.id}.md`);
    const trFile = path.join(dirs.translated, `${entry.id}.md`);
    if (!fs.existsSync(trFile)) {
      console.log(`- ${entry.id}: not translated yet`);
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

    console.log(`${bad ? 'x' : 'ok'} ${entry.id}  (${errors.length} error(s), ${warnings.length} warning(s))`);
    for (const i of issues) console.log(`    ${i.level === 'error' ? 'ERROR' : 'warn '} [${i.code}] ${i.message}`);

    fs.writeFileSync(
      path.join(dirs.reports, `${entry.id}.validation.json`),
      JSON.stringify({ id: entry.id, checkedAt: new Date().toISOString(), errors, warnings, stats }, null, 2) + '\n',
    );

    entry.errors = errors.length;
    entry.warnings = warnings.length;
    entry.validatedAt = new Date().toISOString();
    entry.updatedAt = entry.validatedAt;
    if (bad) entry.status = 'failed';
    else if (['pending', 'scraped', 'converted', 'translated', 'failed', 'validated'].includes(entry.status)) {
      entry.status = 'validated';
    }
  }
  saveManifest(cfg, manifest);
  console.log(`\nChecked ${checked} chapter(s), ${failed} failed.`);
  if (failed) process.exitCode = 1;
}

// run only when executed directly (the module also exports validateChapter)
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('validate.ts')) {
  try {
    main();
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
