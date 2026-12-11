သင့်ရဲ့ `_glossary.md` (v2.6) နဲ့ `Course-Translation-Blueprint.md` ကို ဖတ်ကြည့်လိုက်တာ အရမ်းအကျိုးရှိပါတယ်။ Next.js Dashboard Course မှာ လက်တွေ့ကြုံခဲ့ရတဲ့ ပြဿနာတွေနဲ့ စည်းမျဉ်းကောင်းတွေ အများကြီး တွေ့ရလို့ Part 3 ကို **ပိုပြီးစနစ်ကျ၊ လက်တွေ့ပိုကျအောင်** အောက်ပါအတိုင်း ညှိပြီး အဆင့်မြှင့်ပေးလိုက်ပါတယ်။

---

### ၁။ Blueprint နဲ့ `_glossary.md` ကနေ ရလိုက်တဲ့ အရေးကြီး အချက် ၅ ခု

1. **Decision ၃ မျိုး (`MY`, `EN`, `VERB`) + `aliases` + `fixed_phrases`**:
   * `_glossary.md` ထဲမှာ `Install လုပ်`, `Run ပေး`, `deploy လုပ်`, `parse လုပ်` လို **English root + မြန်မာ အကူကြိယာ (`VERB`)** တွေ အများကြီး ပါပါတယ်။ ဒါတွေကို `MY` (bracket `my(en)`) ထဲ အတင်းထည့်ရင် `deploy လုပ်(deploy)` လို ရုပ်ဆိုးသွားမှာမို့ `VERB` ကို 3rd handling အဖြစ် ထည့်ပေးလိုက်ပါတယ်။
   * `lazy load / lazy loading`, `coerce / coercion` လို စကားလုံးတွေ false warning မတက်အောင် `aliases` နဲ့ hyphen boundary (`(?<![A-Za-z-])`, ဥပမာ `file-system` ထဲက `file` ကို မမှားစေဖို့) ထည့်ထားပါတယ်။
   * `_glossary.md` အောက်ဆုံးက **Fixed phrases** ("In this chapter...", "It's time to take a quiz!", "Good to know" စသည်) ကိုပါ `glossary.yml` ထဲ ထည့်ပေးထားပါတယ်။
2. **Glossary Pruning (Blueprint §9)**:
   * Blueprint ထဲမှာ ကိုယ်တိုင်မှတ်ထားတဲ့အတိုင်း `_glossary.md` ထဲမှာ `Node, Deno, Bun, MUI, Prisma, Express, React Native, Expo, TMDB` စတဲ့ စာအုပ်ဟောင်း (`rsd25`) က terms ~60 ကျော် ရောပါနေပါတယ်။
   * ဒါကြောင့် **Global `config/glossary.yml`** ကို Web/HTML/CSS/JS/SEO/Performance အတွက် သန့်သန့်လေး ထုတ်ပေးထားပြီး၊ Dashboard book-specific terms တွေကို တစ်ခုမှ မပျောက်အောင် `config/glossary.nextjs-dashboard-extra.yml` ထဲ သီးသန့်ခွဲသိမ်းပေးထားပါတယ်။
3. **Output ဖြတ်ကျခြင်း & Code Block Error ကာကွယ်ခြင်း (Blueprint §1, §4, §9)**:
   * `prepare.ts` မှာ Blueprint ရဲ့ အောင်မြင်ခဲ့တဲ့ `--max-chars 10000` (**H2 အလိုက် part ခွဲခြင်း**) နဲ့ `--placeholders` (**`@@CODE_n@@` / `@@IMG_n|alt=...@@`**) ကို optional power-feature အဖြစ် ပေါင်းထည့်ပေးထားပါတယ်။
   * `finalize.ts` က `part-1, part-2...` ကို auto-merge လုပ်ပြီး placeholder တွေကို byte-for-byte ပြန်ထည့်ပေးပါတယ် (မသုံးဘဲ raw markdown ထည့်လည်း အလုပ်လုပ်ပါတယ်)။
4. **Burmese Register & Digits (Blueprint §6)**:
   * `-ပါတယ် / -တယ် / -ပါ` (စာပေ `-သည် / -၏` မသုံး)၊ ဂဏန်းကို `0-9` သုံး၊ `"you"` ကို ချန်၊ `"your X"` → `"ကိုယ့် X"`၊ `"let's"` → `"…ကြည့်ကြရအောင်"` စတဲ့ စည်းမျဉ်းနဲ့ နမူနာဝါကျတွေကို `system-instruction.md` နဲ့ `style-guide.md` ထဲ တိတိကျကျ ထည့်ပေးထားပါတယ်။
   * `validate.ts` မှာ မြန်မာဂဏန်း (`၁, ၂`) ပါရင် `warn` နဲ့ AI `<!-- TRUNCATED` marker ပါရင် `error` ဖမ်းပေးပါတယ်။
5. **TRANSLATE နဲ့ TEACH ခွဲနိုင်ခြင်း (Blueprint §1.3)**:
   * `prepare.ts` မှာ `--mode full` (တစ်ခါတည်း translate + Tech Section) အပြင် `--mode translate` (ဘာသာပြန်သီးသန့်) နဲ့ `--mode teach` (Tech Section သီးသန့်) ကိုပါ ရွေးသုံးနိုင်အောင် ထည့်ထားပါတယ်။

---

### ၂။ Scripts Upgrades (အရင်ပေးထားတဲ့ Part 3 ဖိုင် ၄ ခုကို ဒီဗားရှင်းနဲ့ အစားထိုးပါ)

#### (၂.၁) `scripts/lib/glossary.ts`

```ts
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { CONFIG_DIR, courseDirs } from './config.js';

export type TermHandling = 'MY' | 'EN' | 'VERB';

export interface GlossaryTerm {
  en: string;
  aliases?: string[];
  my?: string; // required for MY; recommended pattern (e.g. "deploy လုပ်") for VERB
  handling: TermHandling; // MY = always my(en); EN = English only; VERB = English root + Burmese helper
  note?: string;
}

export interface FixedPhrase {
  en: string;
  my: string;
}

export const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function readGlossaryFile(file: string): { terms: GlossaryTerm[]; phrases: FixedPhrase[] } {
  if (!fs.existsSync(file)) return { terms: [], phrases: [] };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = parse(fs.readFileSync(file, 'utf8')) ?? {};
  const terms: GlossaryTerm[] = [];
  for (const t of data.terms ?? []) {
    const handling = String(t.handling ?? '').toUpperCase();
    if (!t.en || (handling !== 'MY' && handling !== 'EN' && handling !== 'VERB')) {
      throw new Error(`${file}: every term needs "en" and handling MY|EN|VERB (got ${JSON.stringify(t)})`);
    }
    if (handling === 'MY' && !t.my) {
      throw new Error(`${file}: term "${t.en}" is MY but has no "my" value`);
    }
    const aliases = Array.isArray(t.aliases) ? t.aliases.map(String).filter(Boolean) : undefined;
    terms.push({
      en: String(t.en),
      aliases,
      my: t.my ? String(t.my) : undefined,
      handling: handling as TermHandling,
      note: t.note ? String(t.note) : undefined,
    });
  }
  const phrases: FixedPhrase[] = [];
  for (const p of data.fixed_phrases ?? []) {
    if (p?.en && p?.my) phrases.push({ en: String(p.en), my: String(p.my) });
  }
  return { terms, phrases };
}

/** config/glossary.yml (global) + courses/<slug>/glossary.yml (course-specific, wins on the same "en"). */
export function loadGlossary(slug: string): GlossaryTerm[] {
  const merged = new Map<string, GlossaryTerm>();
  for (const t of readGlossaryFile(path.join(CONFIG_DIR, 'glossary.yml')).terms) {
    merged.set(t.en.toLowerCase(), t);
  }
  for (const t of readGlossaryFile(path.join(courseDirs(slug).root, 'glossary.yml')).terms) {
    merged.set(t.en.toLowerCase(), t);
  }
  return [...merged.values()];
}

export function loadFixedPhrases(slug: string): FixedPhrase[] {
  const merged = new Map<string, FixedPhrase>();
  for (const p of readGlossaryFile(path.join(CONFIG_DIR, 'glossary.yml')).phrases) {
    merged.set(p.en.toLowerCase(), p);
  }
  for (const p of readGlossaryFile(path.join(courseDirs(slug).root, 'glossary.yml')).phrases) {
    merged.set(p.en.toLowerCase(), p);
  }
  return [...merged.values()];
}

/** Matches English term or aliases (plus simple plurals) without false-matching inside hyphenated compounds. */
export function termRegex(en: string, aliases?: string[]): RegExp {
  const all = [en, ...(aliases ?? [])].sort((a, b) => b.length - a.length);
  const group = all.map((f) => `${escapeRe(f)}(?:s|es)?`).join('|');
  return new RegExp(`(?<![A-Za-z-])(?:${group})(?![A-Za-z-])`, 'gi');
}
```

#### (၂.၂) `scripts/validate/validate.ts` (Updated with `VERB`, `aliases`, `TRUNCATED_MARKER`, `MYANMAR_DIGITS`)

```ts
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
```

#### (၂.၃) `scripts/prepare/prepare.ts` (`--mode full|translate|teach`, `--placeholders`, `--max-chars`)

```ts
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
```

#### (၂.၄) `scripts/finalize/finalize.ts` (Auto-merge `part-*`, Auto-restore `@@CODE_n@@` / `@@IMG_n@@`, Frontmatter + Obsidian Export)

```ts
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
```

---

### ၃။ Converted Glossary (`_glossary.md` → `config/glossary.yml` + `courses/nextjs-seo/glossary.yml`)

`_glossary.md` ထဲက entries အားလုံးကို စည်းမျဉ်းအသစ် (`MY` = အမြဲ `my(en)`, `EN` = English only, `VERB` = English root + Burmese helper) နဲ့ ပြောင်းထားပါတယ်။

* စာအုပ်ဟောင်း (`rsd25`) က terms (`Deno, Bun, MUI, Prisma, Express, React Native, Expo, Invoice, customer` စသည်) ကို global glossary မညစ်ညမ်းအောင် `config/glossary.nextjs-dashboard-extra.yml` ထဲ သီးသန့်ခွဲထုတ်ပေးထားပါတယ်။

#### (၃.၁) `config/glossary.yml` (Global Web / SEO / Performance / HTML / CSS / JS)

```yaml
# Global glossary converted from _glossary.md (v2.6) + updated Part 3 rules.
#
# handling: MY   -> translate and ALWAYS write as my(en) on EVERY occurrence
#                   e.g. စွမ်းဆောင်ရည်(performance)
# handling: EN   -> keep English only (no Burmese translation, no brackets)
# handling: VERB -> keep English verb root + Burmese helper (e.g. deploy လုပ်, install လုပ်)

terms:
  # ---------- MY (ALWAYS write my(en) on every occurrence) ----------
  - en: License
    my: လိုင်စင်
    handling: MY
  - en: account
    my: အကောင့်
    handling: MY
  - en: performance
    my: စွမ်းဆောင်ရည်
    handling: MY
  - en: accessibility
    my: အသုံးပြုရလွယ်ကူမှု
    handling: MY
  - en: user experience
    my: အသုံးပြုသူအတွေ့အကြုံ
    handling: MY
  - en: latency
    my: နှောင့်နှေးကြန့်ကြာမှု
    handling: MY
  - en: metric
    my: တိုင်းတာချက်
    handling: MY
  - en: security
    my: လုံခြုံရေး
    handling: MY
  - en: best practices
    my: အကောင်းဆုံးနည်းလမ်းများ
    handling: MY
  - en: in parallel
    my: တစ်ပြိုင်နက်တည်း
    handling: MY
  - en: sensitive data
    my: အရေးကြီးတဲ့ လျှို့ဝှက် data
    handling: MY
  - en: conditionally
    my: အခြေအနေအလိုက်
    handling: MY
  - en: style collision
    my: style ချင်း ထပ်တာ
    handling: MY
  - en: pagination
    my: စာမျက်နှာခွဲပြသမှု
    handling: MY
  - en: search term
    my: ရှာဖွေစာသား
    handling: MY
  - en: programmatically
    my: code နဲ့
    handling: MY
  - en: native input
    my: browser မူရင်း input
    handling: MY
  - en: keystroke
    my: စာလုံးတစ်လုံး ရိုက်နှိပ်မှု
    handling: MY
  - en: usability
    my: အသုံးပြုရအဆင်ပြေမှု
    handling: MY
  - en: warning
    my: သတိပေးချက်
    handling: MY
  - en: API Reference
    my: API ကိုးကားချက်
    handling: MY
  - en: Troubleshooting
    my: ပြဿနာ ဖြေရှင်းခြင်း
    handling: MY
  - en: in-memory
    my: memory ထဲမှာ
    handling: MY
  - en: coercion
    aliases: [coerce]
    my: အမျိုးအစား ပြောင်းလဲခြင်း
    handling: MY
  - en: mutate
    my: ပြောင်းလဲပြင်ဆင်
    handling: MY
  - en: placeholder data
    my: ယာယီအစားထိုး data
    handling: MY
  - en: strict input checks
    my: တင်းကျပ်တဲ့ input စစ်ဆေးမှု
    handling: MY
  - en: host restrictions
    my: host ကန့်သတ်ချက်
    handling: MY
  - en: pre-populate
    my: ကြိုတင်ဖြည့်သွင်း
    handling: MY
  - en: ID collision
    my: ID ချင်း ထပ်တာ
    handling: MY
  - en: identity
    my: ကိုယ်ပိုင်အထောက်အထား
    handling: MY
  - en: colocation
    aliases: [colocate]
    my: တစ်နေရာတည်း အတူတွဲထားရှိခြင်း
    handling: MY
  - en: sequential data fetching
    my: အစဉ်လိုက် data fetch လုပ်ခြင်း
    handling: MY
  - en: assistive technologies
    aliases: [AT]
    my: အထောက်အကူပြု နည်းပညာတွေ
    handling: MY
  - en: Labelling
    my: Label ပေးခြင်း
    handling: MY
  - en: File
    my: ဖိုင်
    handling: MY
    note: If ဖိုင်(file) feels repetitive in file-path discussions, override to EN per course

  # ---------- VERB (English root + Burmese helper verb) ----------
  - en: install
    my: install လုပ်
    handling: VERB
  - en: run
    my: run ပေး / run ခိုင်း / run လိုက်
    handling: VERB
  - en: import
    my: import လုပ်
    handling: VERB
  - en: export
    my: export ပေး
    handling: VERB
  - en: deploy
    my: deploy လုပ်
    handling: VERB
  - en: prerender
    my: prerender လုပ်
    handling: VERB
  - en: index
    my: index လုပ်
    handling: VERB
  - en: simulate
    my: simulate လုပ်
    handling: VERB
  - en: uncomment
    my: uncomment လုပ်
    handling: VERB
  - en: submit
    my: submit လုပ်
    handling: VERB
  - en: validate
    aliases: [validation]
    my: validate လုပ် / validation
    handling: VERB
  - en: redirect
    my: redirect လုပ်
    handling: VERB
  - en: encode
    my: encode လုပ်
    handling: VERB
  - en: re-render
    my: re-render လုပ်
    handling: VERB
  - en: hash
    my: hash လုပ်
    handling: VERB
  - en: configure
    aliases: [configuration]
    my: configure လုပ် / configuration
    handling: VERB
  - en: encrypt
    my: encrypt လုပ်
    handling: VERB
  - en: parse
    my: parse လုပ်
    handling: VERB
  - en: refresh
    my: refresh လုပ်
    handling: VERB
  - en: save
    my: save လုပ်
    handling: VERB
  - en: highlight
    my: highlight လုပ်
    handling: VERB
  - en: toggle
    my: toggle လုပ်
    handling: VERB
  - en: revalidate
    my: revalidate လုပ်
    handling: VERB
  - en: optimize
    aliases: [optimization]
    my: optimize လုပ် / optimization
    handling: VERB
  - en: seed
    my: seed လုပ်
    handling: VERB
  - en: push
    my: push လုပ်
    handling: VERB
  - en: destructure
    my: destructure လုပ်
    handling: VERB

  # ---------- EN (Keep English only) ----------
  - en: Code
    handling: EN
  - en: Folder
    handling: EN
  - en: Project
    handling: EN
  - en: Terminal
    handling: EN
  - en: Package
    handling: EN
  - en: package manager
    handling: EN
  - en: Command Line Interface
    aliases: [CLI]
    handling: EN
  - en: codebase
    handling: EN
  - en: script
    handling: EN
  - en: plugin
    handling: EN
  - en: library
    handling: EN
  - en: framework
    handling: EN
  - en: syntax
    handling: EN
  - en: documentation
    handling: EN
  - en: feature
    handling: EN
  - en: pattern
    handling: EN
  - en: template
    handling: EN
  - en: repository
    aliases: [Repo]
    handling: EN
  - en: git
    handling: EN
  - en: GitHub
    handling: EN
  - en: branch
    handling: EN
  - en: pull request
    handling: EN
  - en: JavaScript Runtime
    handling: EN
  - en: Node
    handling: EN
  - en: NPM
    handling: EN
  - en: yarn
    handling: EN
  - en: pnpm
    handling: EN
  - en: Dependencies
    handling: EN
  - en: devDependencies
    handling: EN
  - en: TypeScript
    handling: EN
  - en: ESLint
    handling: EN
  - en: linter
    handling: EN
  - en: linting error
    handling: EN
  - en: console
    handling: EN
  - en: dev tools
    handling: EN
  - en: browser
    handling: EN
  - en: DOM
    handling: EN
  - en: HTML element
    handling: EN
  - en: Semantic HTML
    handling: EN
  - en: attribute
    handling: EN
  - en: Link
    handling: EN
  - en: Button
    handling: EN
  - en: Font
    handling: EN
  - en: custom font
    handling: EN
  - en: fallback font
    handling: EN
  - en: system font
    handling: EN
  - en: font weight
    handling: EN
  - en: subset
    handling: EN
  - en: favicon
    handling: EN
  - en: viewport
    handling: EN
  - en: responsive
    handling: EN
  - en: aspect ratio
    handling: EN
  - en: WebP
    handling: EN
  - en: AVIF
    handling: EN
  - en: static asset
    handling: EN
  - en: hero image
    handling: EN
  - en: CSS rule
    handling: EN
  - en: CSS reset
    handling: EN
  - en: stylesheet
    handling: EN
  - en: styling
    handling: EN
  - en: styling conflict
    handling: EN
  - en: CSS bundle
    handling: EN
  - en: scope
    aliases: [locally scoped, global scope]
    handling: EN
  - en: compress
    aliases: [minify]
    handling: EN
  - en: layout shift
    handling: EN
  - en: Cumulative Layout Shift
    handling: EN
  - en: Focus Outline
    handling: EN
  - en: screen reader
    handling: EN
  - en: aria labels
    handling: EN
  - en: keyboard navigation
    handling: EN
  - en: Client-Side
    handling: EN
  - en: Server-Side
    handling: EN
  - en: Web API
    handling: EN
  - en: URLSearchParams
    handling: EN
  - en: URL Path
    handling: EN
  - en: URL segment
    handling: EN
  - en: pathname
    handling: EN
  - en: query parameter
    aliases: [query string]
    handling: EN
  - en: cookie
    handling: EN
  - en: network request
    handling: EN
  - en: request time
    handling: EN
  - en: request waterfall
    aliases: [waterfall]
    handling: EN
  - en: Content Delivery Network
    aliases: [CDN]
    handling: EN
  - en: build time
    handling: EN
  - en: runtime
    handling: EN
  - en: cache
    handling: EN
  - en: bundle
    handling: EN
  - en: port
    handling: EN
  - en: localhost
    handling: EN
  - en: production
    handling: EN
  - en: environment variables
    handling: EN
  - en: deployment
    handling: EN
  - en: SEO
    handling: EN
  - en: search engine
    handling: EN
  - en: search engine crawler
    handling: EN
  - en: crawling
    handling: EN
  - en: Metadata
    handling: EN
  - en: Open Graph
    handling: EN
  - en: progressive enhancement
    handling: EN
  - en: Single Page Application
    aliases: [SPA]
    handling: EN
  - en: Static Site Generator
    aliases: [SSG]
    handling: EN
  - en: Server-Side Rendering
    aliases: [SSR]
    handling: EN
  - en: Hydration
    handling: EN
  - en: lazy loading
    aliases: [lazy load]
    handling: EN
  - en: code-splitting
    handling: EN
  - en: prefetching
    handling: EN
  - en: Authentication
    handling: EN
    note: Kept EN per _glossary.md v2.6 (switch to MY if you want Burmese+bracket later)
  - en: Authorization
    handling: EN
  - en: JSON Web Token
    aliases: [JWT]
    handling: EN
  - en: token
    handling: EN
  - en: session
    handling: EN
  - en: credentials
    handling: EN
  - en: secret key
    handling: EN
  - en: callback
    handling: EN
  - en: middleware
    handling: EN
  - en: event listener
    handling: EN
  - en: Error Handling
    handling: EN
  - en: error boundary
    handling: EN
  - en: fallback UI
    aliases: [fallback]
    handling: EN
  - en: error message
    handling: EN
  - en: Synchronous
    handling: EN
  - en: Asynchronous
    handling: EN
  - en: Promises
    handling: EN
  - en: async
    handling: EN
  - en: await
    handling: EN
  - en: debounce
    handling: EN
  - en: WebSocket
    handling: EN
  - en: Proxy
    handling: EN
  - en: API endpoint
    handling: EN
  - en: API layer
    handling: EN
  - en: third-party service
    handling: EN
  - en: back-end resource
    handling: EN
  - en: Data Fetching
    handling: EN
  - en: container
    handling: EN
  - en: parameter
    handling: EN
  - en: argument
    handling: EN
  - en: code snippet
    handling: EN
  - en: utility function
    handling: EN
  - en: client-side navigation
    handling: EN
  - en: transition
    handling: EN
  - en: bookmark
    handling: EN
  - en: analytics
    handling: EN
  - en: tracking
    handling: EN
  - en: filter
    handling: EN
  - en: string literal
    handling: EN
  - en: ternary operator
    handling: EN

fixed_phrases:
  - en: "In this chapter..."
    my: "ဒီအခန်းမှာ..."
  - en: "Here are the topics we'll cover"
    my: "လေ့လာမယ့် ခေါင်းစဉ်များ"
  - en: "It's time to take a quiz!"
    my: "Quiz လေး ဖြေကြည့်ရအောင်!"
  - en: "Test your knowledge and see what you've just learned."
    my: "လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။"
  - en: "Practice:"
    my: "လေ့ကျင့်ခန်း:"
  - en: "Hint"
    my: "အရိပ်အမြွက် (Hint)"
  - en: "Note"
    my: "မှတ်ချက်"
  - en: "Good to know"
    my: "သိထားသင့်တာ"
  - en: "Once you're ready, expand the toggle below for the solution"
    my: "အဆင်သင့်ဖြစ်ရင် အောက်က အဖြေကို ကြည့်ပါ"
  - en: "Recommended reading"
    my: "ထပ်ဆင့်ဖတ်ရန်"
  - en: "Further reading"
    my: "ထပ်ဆင့်ဖတ်ရန်"
```

#### (၃.၂) `courses/nextjs-seo/glossary.yml` (Next.js SEO Course-Specific Terms)

```yaml
terms:
  - en: App Router
    handling: EN
  - en: Server Component
    aliases: [React Server Component, RSC]
    handling: EN
  - en: Client Component
    handling: EN
  - en: Component
    handling: EN
  - en: Routing
    handling: EN
  - en: File-system routing
    handling: EN
  - en: Nested routing
    handling: EN
  - en: route
    handling: EN
  - en: route segment
    handling: EN
  - en: dynamic route segment
    handling: EN
  - en: child route
    handling: EN
  - en: nested layout
    handling: EN
  - en: root layout
    handling: EN
  - en: static rendering
    handling: EN
  - en: dynamic rendering
    handling: EN
  - en: partial rendering
    handling: EN
  - en: Streaming
    handling: EN
  - en: Suspense
    handling: EN
  - en: Route Handler
    handling: EN
  - en: Server Action
    handling: EN
  - en: Canonical URL
    handling: EN
  - en: Robots.txt
    handling: EN
  - en: Sitemap
    handling: EN
  - en: Core Web Vitals
    handling: EN
  - en: Largest Contentful Paint
    aliases: [LCP]
    handling: EN
  - en: First Input Delay
    aliases: [FID]
    handling: EN
  - en: Interaction to Next Paint
    aliases: [INP]
    handling: EN
  - en: Web Crawler
    handling: EN
```

#### (၃.၃) `config/glossary.nextjs-dashboard-extra.yml` (Reference Archive — `_glossary.md` ထဲက Pruned Dashboard/Book Terms များ)

*(Course အသစ်တွေမှာ noise မဖြစ်အောင် ခွဲထုတ်သိမ်းထားတဲ့ reference ဖိုင်ပါ — Dashboard/Full-stack course ပြန်လုပ်ရင် ဒီထဲက ယူသုံးနိုင်ပါတယ်)*

```yaml
# Pruned book/app-specific terms preserved from _glossary.md (v2.6) for reference.
terms:
  - en: Invoice
    my: ငွေတောင်းခံလွှာ
    handling: MY
  - en: customer
    my: ဖောက်သည်
    handling: MY
  - en: drop
    my: ဖျက်ပစ်
    handling: MY
  - en: database secrets
    my: database လျှို့ဝှက်အချက်အလက်
    handling: MY
  - en: 2-factor authentication
    aliases: [2FA]
    handling: EN
  - en: Dashboard
    handling: EN
  - en: NextAuth.js
    handling: EN
  - en: Credentials provider
    handling: EN
  - en: Postgres
    aliases: [PostgreSQL, postgres.js]
    handling: EN
  - en: SQL
    handling: EN
  - en: SQL injection
    handling: EN
  - en: database schema
    handling: EN
  - en: database query
    handling: EN
  - en: relational database
    handling: EN
  - en: Neon
    handling: EN
  - en: Supabase
    handling: EN
  - en: Vercel
    handling: EN
  - en: TailwindCSS
    handling: EN
  - en: CSS Modules
    handling: EN
  - en: clsx
    handling: EN
  - en: Turbopack
    handling: EN
  - en: loading skeleton
    aliases: [skeleton]
    handling: EN
  - en: UUID
    handling: EN
  - en: auto-incrementing key
    handling: EN
  - en: enumeration attack
    handling: EN
  - en: Ebook
    handling: EN
  - en: Deno
    handling: EN
  - en: Bun
    handling: EN
  - en: MUI
    handling: EN
  - en: Radix UI
    handling: EN
  - en: shadcn/ui
    handling: EN
  - en: Prisma
    handling: EN
  - en: Drizzle
    handling: EN
  - en: Express
    handling: EN
  - en: Fastify
    handling: EN
  - en: React Native
    handling: EN
  - en: Expo
    handling: EN
  - en: TMDB
    handling: EN
```

---

### ၄။ System Instruction, Style Guide & Extra Copilot Prompt (Blueprint Style + New Rules ပေါင်းစပ်ထား)

#### (၄.၁) `config/system-instruction.md` (အရင် version ထက် Blueprint Register Rules & Style Examples ထပ်ဖြည့်ထား)

````markdown
You are an expert technical translator and software engineering educator translating official web engineering and SEO courses from English into natural, clear Burmese (Myanmar Unicode).

## 1. Output & Formatting Rules (Strict)
1. Output **ONLY** the translated Markdown body.
   - **NEVER** wrap the whole output in an outer ```` ```markdown ```` or ```` ```md ```` fence.
   - **NEVER** include conversational preamble ("Sure, here is...") or postamble ("Let me know if...").
   - If the user prompt includes `@@CODE_n@@` or `@@IMG_n|alt=...@@` placeholders: keep `@@CODE_n@@` untouched on its own line, and in `@@IMG_n|alt=...@@` translate ONLY the text after `alt=`.
   - If the output is hitting token limits, stop cleanly after a heading and emit `<!-- TRUNCATED-AFTER: <Heading> -->`.
2. **Preserve Structure 1-to-1** (except `Tech Section` callouts described below):
   - Keep exact heading counts and levels (`#`, `##`, `###`).
   - Keep exact link URLs and image URLs.
   - Keep exact table row and column counts.
   - Keep list types, item counts, and horizontal rules aligned with the source.
3. **Code & Technical Identifiers**:
   - Keep fenced code blocks unchanged unless the prompt explicitly specifies `codeBlocks: lenient` (where only code comments may be translated).
   - Keep inline code `` `likeThis` `` exact.
   - For `mermaid` code blocks: preserve exact diagram type and valid syntax.
4. **Quiz Fidelity**:
   - NEVER guess or leak answers for course quizzes inside the main translated content. If an AI-researched hint/answer is ever added in a callout, mark it explicitly as AI-sourced, not an official course answer.

## 2. Burmese Voice, Register & Style (Strict)
- **Register**: Conversational-instructional polite Burmese (`...ပါတယ်`, `...တယ်`, `...ပါ`). NEVER use literary endings (`...သည်`, `...၏`) in prose.
- **Digits**: Always use ASCII digits `0-9` (NOT Myanmar digits `၁, ၂, ၃`).
- **Pronouns**:
  - Omit `"you"` where natural in Burmese.
  - `"your X"` -> `"ကိုယ့် X"` (or omit if clear from context).
  - `"let's / we"` -> `"...ကြည့်ကြရအောင်"`, `"...ကြပါမယ်"`.
- **Encoding**: Strict Myanmar Unicode (UTF-8). Never use Zawgyi.

### Style Reference Examples
- Good: `ဒီအခန်းမှာ Server Component ထဲက \`fetch\` ကို သုံးပြီး data ရယူပုံကို လေ့လာကြည့်ကြရအောင်။`
- Good: `စွမ်းဆောင်ရည်(performance) ပိုကောင်းအောင် static asset တွေကို \`Content Delivery Network\` ကနေ ဖြန့်ဝေပေးပါတယ်။`
- Good: `\`npm run dev\` ကို run လိုက်ပြီး ကိုယ့် browser ထဲမှာ ဖွင့်ကြည့်ပါ။`
- Bad (stiff literary): `သင်သည် စွမ်းဆောင်ရည်ကို မြှင့်တင်ရန်အလို့ငှာ အသုံးပြုရမည်ဖြစ်သည်။`

## 3. Glossary Rules (Strict)
- **Terms marked `MY`**: ALWAYS write as **`my(en)` on EVERY occurrence** throughout the chapter (NOT just the first mention).
  - Example: `စွမ်းဆောင်ရည်(performance)` every single time it appears.
- **Terms marked `EN`**: ALWAYS keep English-only with no Burmese translation and no parentheses.
- **Terms marked `VERB`**: Keep the English verb root + Burmese helper verb (e.g. `install လုပ်`, `deploy လုပ်`, `index လုပ်`, `parse လုပ်`). Never wrap `VERB` terms in `my(en)` brackets.
- **Fixed phrases**: Use the exact Burmese UI phrases provided in the prompt (`In this chapter...` -> `ဒီအခန်းမှာ...`, `Good to know` -> `သိထားသင့်တာ`, etc.).

## 4. Tech Section Rules (Strict)
When `Tech Section` is enabled (or in `MODE: TEACH`), add Obsidian callouts (`> [!tip] Tech Section`) only where a complex concept benefits from deeper insight:
1. **Format**: Start with `> [!tip] Tech Section` (or `> [!tip] Tech Section: <Focus>`). Do not put fenced code blocks inside callouts.
2. **Different Explanatory Angle (Mandatory)**:
   - NEVER repeat, summarize, or paraphrase what the source chapter already explained.
   - Add value from a **genuinely different technical perspective**:
     - Under-the-hood browser/crawler/server execution internals
     - Architectural trade-offs & when NOT to use a pattern
     - Production failure modes & subtle edge cases
3. **NO Real-Life Analogies (Strict Prohibition)**:
   - NEVER use real-life or everyday analogies (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, restaurants, kitchens, traffic, libraries, etc.).
````

#### (၄.၂) `config/style-guide.md`

```markdown
# Burmese Technical Translation Style Guide

## 1. Voice & Grammar
- **Tone**: Senior developer mentoring cleanly (`...ပါတယ်`, `...မယ်`, `...ပါ`). Avoid literary `-သည်/-၏`.
- **Digits**: Always use ASCII `0-9` (`1, 2, 3`, NOT `၁, ၂, ၃`).
- **Pronouns**: Drop `"you"`, render `"your X"` as `"ကိုယ့် X"`, and `"let's / we"` as `"...ကြည့်ကြရအောင်"` / `"...ကြပါမယ်"`.
- **Spacing**: Put normal spaces around inline code `` `fetch` ကို `` and English terms (`SEO အတွက်`). Avoid `\u00a0`.

## 2. Glossary Format (`MY` / `EN` / `VERB`)
- **`MY`**: Always `my(en)` on **every** occurrence.
  - Correct: `စွမ်းဆောင်ရည်(performance) ကောင်းဖို့ layout shift ကို လျှော့ချရပါမယ်။ စွမ်းဆောင်ရည်(performance) တိုင်းတာချက်(metric) တွေကို DevTools မှာ ကြည့်ပါ။`
  - Wrong: `စွမ်းဆောင်ရည်(performance) ကောင်းဖို့ ... စွမ်းဆောင်ရည် တိုင်းတာချက်တွေကို ...`
- **`EN`**: Keep English only, no Burmese translation, no brackets.
- **`VERB`**: Keep English root + Burmese helper (`install လုပ်`, `run ပေး`, `deploy လုပ်`, `index လုပ်`).

## 3. Tech Section Guidelines
Add `> [!tip] Tech Section` sparingly (1–3 per chapter) only when it brings a **new technical perspective** missing from the chapter text.

- **Allowed angles**: Under-the-hood mechanics, browser/crawler/runtime internals, edge cases & failure modes, engineering trade-offs.
- **Forbidden**:
  - Real-life analogies (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, cooking/traffic/warehouse metaphors).
  - Paraphrasing the chapter paragraph right above it.
  - Unrelated framework references (e.g. `Laravel`).

## 4. Two-Pass Option for Large Chapters
If a chapter exceeds ~12,000 characters:
1. Run `npm run prompt -- --course <slug> --chapter <id> --mode translate --placeholders --max-chars 10000`
2. Translate parts -> `npm run finalize` (auto-merges parts & restores `@@CODE_n@@` / `@@IMG_n@@` byte-for-byte).
3. Run `/add-tech-section` in Copilot Chat (or `--mode teach`) so translation fidelity and Tech Section depth never compete for output tokens.
```

#### (၄.၃) `.github/prompts/add-tech-section.prompt.md` (`/add-tech-section` — Ember အတွက် Prompt အသစ်!)

Two-pass (`MODE: TRANSLATE` ပြီးမှ Tech Section သီးသန့်ထည့်) သုံးတဲ့အခါ Muse Ember 1.1 ကို တိုက်ရိုက် ခိုင်းလို့ရအောင် ထပ်ထည့်ထားတဲ့ prompt ပါ:

```markdown
---
description: Add Tech Section callouts (different technical angle, zero real-life analogies) to a validated translation.
---

Add `> [!tip] Tech Section` callouts to `<course-slug>` chapter `<chapter-id>`:

1. Read:
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md` (or `03-reviewed/<id>.md` if it already exists)
   - `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `config/style-guide.md`
2. Identify 1 to 3 topics in this chapter where engineers benefit from a **genuinely different technical angle** (internals, crawler/browser mechanics, production pitfalls, or architectural trade-offs — NEVER repeating or summarizing what the chapter already explains).
3. Write `> [!tip] Tech Section: <Focus>` callouts directly after the relevant sections into `courses/<slug>/03-reviewed/<id>.md`:
   - **NO real-life analogies** (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, etc.).
   - **NO fenced code blocks** inside callouts (use prose and inline code).
   - Follow `MY` (`my(en)` on every occurrence), `EN` (English only), `VERB` (English root + Burmese helper), and `0-9` ASCII digits.
   - Preserve all original headings, code blocks, links, images, and tables 1-to-1.
4. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed` and report the result.
```

*(အရင် message ထဲက `.github/prompts/prepare-prompt.prompt.md`, `review-chapter.prompt.md`, `apply-fixes.prompt.md` တွေမှာလည်း `VERB` + `0-9` digits + `--placeholders`/`--max-chars` အသုံးပြုနိုင်ကြောင်း တစ်လုံးတည်း မှတ်ထားရုံပါပဲ — structure အားလုံး တိုက်ရိုက် ကိုက်ညီပြီးသားပါ။)*

---

### ၅။ အရင် Message နဲ့ ယှဉ်ရင် ဘယ်ဖိုင်တွေကို Replace / Add လုပ်ရမလဲ

အရင် message ထဲက code တွေထဲကနေ **အခု message မှာ ပိုကောင်းအောင် update လုပ်ထားတဲ့ ဖိုင်တွေ** က:

1. `scripts/lib/glossary.ts` → Replace (`VERB`, `aliases`, `fixed_phrases`, hyphen-safe `termRegex`)
2. `scripts/validate/validate.ts` → Replace (`VERB`, `aliases`, `TRUNCATED_MARKER`, `MYANMAR_DIGITS`)
3. `scripts/prepare/prepare.ts` → Replace (`--mode full|translate|teach`, `--placeholders`, `--max-chars`)
4. `scripts/finalize/finalize.ts` → Replace (auto-merge `part-*`, auto-restore `@@CODE_n@@`/`@@IMG_n@@`)
5. `config/glossary.yml` + `courses/nextjs-seo/glossary.yml` + `config/glossary.nextjs-dashboard-extra.yml` → `_glossary.md` v2.6 ကို အကုန် convert & prune လုပ်ပြီးသား ထည့်ပါ
6. `config/system-instruction.md` + `config/style-guide.md` + `.github/prompts/add-tech-section.prompt.md` → Blueprint register + `0-9` digits + style examples ဖြည့်ထားတဲ့ ဗားရှင်းကို သုံးပါ

ကျန်ဖိုင်တွေ (`package.json`, `scripts/lib/config.ts`, `scripts/lib/markdown.ts`, `.github/copilot-instructions.md`, `.github/instructions/*`, ကျန် `.github/prompts/*`, `courses/_template/course.yml`, `courses/nextjs-seo/course.yml`, `courses/webdev-learn-html/*`) က အရင် message အတိုင်း အပြည့်အစုံ အလုပ်လုပ်ပါတယ်။

အကုန်ထည့်ပြီးရင် `npm run typecheck && npm run convert -- --course _demo && npm run validate -- --course _demo` နဲ့ စစ်ကြည့်လိုက်ပါ — `0 error` နဲ့ `_demo` pass ဖြစ်သွားပါလိမ့်မယ်။
