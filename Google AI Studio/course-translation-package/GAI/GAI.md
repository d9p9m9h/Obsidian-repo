အားလုံးကို ဖတ်ရှုသုံးသပ်ပြီးပါပြီ။ အရင် Claude Session ရဲ့ အခြေအနေနဲ့ နောက်ဆုံး **Checkpoint** ကို အကျဉ်းချုပ် ပြန်တိုက်ဆိုင်ကြည့်ပါမယ်။

---

### ၁။ လက်ရှိ Project Analysis & Checkpoint သုံးသပ်ချက်

* **Part 1 & Part 2 (ပြီးစီးပြီး)**:
  * 4-layer architecture (`Script` → `AI Studio` → `Muse Ember 1.1` → `Human Gate`) နဲ့ `courses/<slug>/` folder layout ချပြီးသား ဖြစ်ပါတယ်။
  * `scrape.ts`, `convert.ts`, `validate.ts`, `status.ts` နဲ့ `_demo` offline test တွေ အောင်မြင်ထားပြီး `course-translation-part2.zip` ထဲမှာ ပါပြီးသားဖြစ်ပါတယ်။
* **Part 3 ရပ်သွားတဲ့ Checkpoint (အရေးကြီးသတိပြုရန်)**:
  * Part 3 မှာ Claude က `scripts/lib/config.ts` ကို update လုပ်တာ၊ `scripts/lib/glossary.ts` နဲ့ `config/glossary.yml` ဖန်တီးတာတို့ကို sandbox ထဲမှာ လုပ်ပြီးချိန်မှာ free usage ကုန်သွားခဲ့ပါတယ်။
  * **အရေးကြီးအချက်**: အဲဒီ Part 3 အစပိုင်း ဖိုင် ၃ ခုက `course-translation-part2.zip` ထုတ်ပြီး **နောက်မှ** လုပ်ခဲ့တာမို့ သင့်စက်ထဲက zip ဖိုင်ဟောင်းထဲမှာ **မပါသေးပါဘူး**။ ဒါကြောင့် အောက်မှာ အဲဒီ Checkpoint ဖိုင် ၃ ခုပါ တစ်ပါတည်း အပြည့်အစုံ ပြန်ထည့်ပေးထားပါတယ်။
* **Part 3 မှာ ဆက်လုပ်ရမယ့် သင့်စည်းမျဉ်းအသစ်များ**:
  1. **Glossary စည်းမျဉ်းအသစ်**: `MY` လို့ သတ်မှတ်ထားတဲ့ ဝေါဟာရတွေကို ပထမအကြိမ်တင်မကဘဲ စာတစ်ပုဒ်လုံးမှာ **အမြဲတမ်း `my(en)` ပုံစံ** (ဥပမာ - `အထောက်အထားစိစစ်ခြင်း(Authentication)`) နဲ့ပဲ ရေးရမယ်။ `EN` ဝေါဟာရတွေကို အင်္ဂလိပ်လိုပဲ ထားရမယ်။
  2. **Tech Section စည်းမျဉ်းအသစ်**:
     * မူရင်း Chapter ထဲမှာ ရှင်းပြထားပြီးသား ရှုထောင့်ကို ထပ်တူပြန်မရေးဘဲ **မတူညီ ခြားနားတဲ့ ရှုထောင့်/ချဉ်းကပ်ပုံ** (ဥပမာ - under-the-hood mechanics, mental model, edge cases/pitfalls, architectural trade-off) နဲ့ ရှင်းပြရမယ်။
     * **"လက်တွေ့ဘဝနှိုင်းယှဉ်ချက်" (real-life analogy) ကို လုံးဝဖြုတ်ရမယ်။**
  3. **Target Courses**: `https://web.dev/learn` နဲ့ `https://nextjs.org/learn/seo` တို့အတွက် starter config တွေ ထည့်ပေးဖို့နဲ့ Scraping စမ်းဖို့ လမ်းညွှန်ပေးဖို့။

---

### ၂။ Part 3 — Scripts & Validator Upgrades

အောက်ပါဖိုင်တွေကို `course-translation/` project ထဲမှာ ထည့်/ပြင်ပါ။

#### (၂.၁) `package.json` (Scripts ၂ ခု ထပ်တိုး)

*(မှတ်ချက်: `npm install` လုပ်တိုင်း auto-run တဲ့ npm built-in hook နဲ့ မငြိအောင် `prepare` အစား `prompt` လို့ နာမည်ပေးထားပါတယ်)*

```json
{
  "name": "course-translation",
  "private": true,
  "type": "module",
  "engines": {
    "node": ">=20"
  },
  "scripts": {
    "setup:browser": "playwright install chromium",
    "scrape": "tsx scripts/scrape/scrape.ts",
    "convert": "tsx scripts/convert/convert.ts",
    "prompt": "tsx scripts/prepare/prepare.ts",
    "validate": "tsx scripts/validate/validate.ts",
    "finalize": "tsx scripts/finalize/finalize.ts",
    "status": "tsx scripts/status.ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "jsdom": "^31.2.0",
    "playwright": "^1.66.0",
    "remark-gfm": "^4.0.1",
    "remark-parse": "^11.0.0",
    "turndown": "^7.2.5",
    "turndown-plugin-gfm": "^1.0.2",
    "unified": "^11.0.5",
    "unist-util-visit": "^5.2.0",
    "yaml": "^2.9.1"
  },
  "devDependencies": {
    "@types/jsdom": "^30.0.0",
    "@types/mdast": "^4.0.4",
    "@types/node": "^26.6.12",
    "@types/turndown": "^5.0.6",
    "tsx": "^4.23.15",
    "typescript": "^7.0.2"
  }
}
```

#### (၂.၂) `scripts/lib/config.ts` (Checkpoint Update)

```ts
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
```

#### (၂.၃) `scripts/lib/glossary.ts` (Checkpoint File)

```ts
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { CONFIG_DIR, courseDirs } from './config.js';

export interface GlossaryTerm {
  en: string;
  my?: string; // required when handling is MY
  handling: 'MY' | 'EN'; // MY = always write my(en); EN = keep English only
  note?: string;
}

export const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function readTerms(file: string): GlossaryTerm[] {
  if (!fs.existsSync(file)) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = parse(fs.readFileSync(file, 'utf8')) ?? {};
  const out: GlossaryTerm[] = [];
  for (const t of data.terms ?? []) {
    const handling = String(t.handling ?? '').toUpperCase();
    if (!t.en || (handling !== 'MY' && handling !== 'EN')) {
      throw new Error(`${file}: every term needs "en" and handling MY|EN (got ${JSON.stringify(t)})`);
    }
    if (handling === 'MY' && !t.my) throw new Error(`${file}: term "${t.en}" is MY but has no "my" value`);
    out.push({ en: String(t.en), my: t.my ? String(t.my) : undefined, handling, note: t.note });
  }
  return out;
}

/** config/glossary.yml (global) + courses/<slug>/glossary.yml (course-specific, wins on the same "en"). */
export function loadGlossary(slug: string): GlossaryTerm[] {
  const merged = new Map<string, GlossaryTerm>();
  for (const t of readTerms(path.join(CONFIG_DIR, 'glossary.yml'))) merged.set(t.en.toLowerCase(), t);
  for (const t of readTerms(path.join(courseDirs(slug).root, 'glossary.yml'))) merged.set(t.en.toLowerCase(), t);
  return [...merged.values()];
}

/** Matches the English term (also simple plurals) as a whole word. */
export const termRegex = (en: string): RegExp =>
  new RegExp(`(?<![A-Za-z])${escapeRe(en)}(?:s|es)?(?![A-Za-z])`, 'gi');
```

#### (၂.၄) `scripts/lib/markdown.ts` (New Shared Helper)

```ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { parse as parseYaml } from 'yaml';
import type { Root } from 'mdast';

export function splitFrontmatter(text: string): {
  fm: Record<string, unknown> | null;
  hasFrontmatter: boolean;
  body: string;
} {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: null, hasFrontmatter: false, body: text };
  let fm: Record<string, unknown> | null = null;
  try {
    fm = (parseYaml(m[1]) as Record<string, unknown>) ?? {};
  } catch {
    fm = null;
  }
  return { fm, hasFrontmatter: true, body: text.slice(m[0].length) };
}

export function parseMarkdown(text: string) {
  const { fm, hasFrontmatter, body } = splitFrontmatter(text);
  const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root;
  return { fm, hasFrontmatter, body, tree };
}

/** If the entire markdown body is wrapped in a single ```markdown or ```md fence, unwrap it. */
export function unwrapOuterMarkdownFence(body: string): { text: string; unwrapped: boolean } {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root;
  const first = tree.children[0];
  if (tree.children.length === 1 && first?.type === 'code' && /^(markdown|md)$/i.test(first.lang ?? '')) {
    return { text: first.value.trim() + '\n', unwrapped: true };
  }
  return { text: body, unwrapped: false };
}
```

#### (၂.၅) `scripts/validate/validate.ts` (Part 3 Upgrade: `--stage`, Glossary, Tech Section)

* `validate.ts` မှာ ထပ်တိုးထားတာတွေ:
  * `--stage translated|reviewed` (`02-translated` သို့မဟုတ် `03-reviewed` ကို စစ်ပြီး report ခွဲသိမ်း၊ `manifest.json` status ကို `validated` / `reviewed` အထိ မြှင့်ပေး)
  * **Glossary check**: `MY` ဝေါဟာရတွေကို `my(en)` အမြဲတွဲရေးထားမထား (bare `my` ကျန်တာ၊ bare `en` ကျန်တာ၊ term ပျောက်တာ) နဲ့ `EN` ဝေါဟာရတွေကို အင်္ဂလိပ်လိုပဲ ထားမထား စစ်ခြင်း
  * **Tech Section check**: `> [!tip] Tech Section` callout တွေကို မူရင်း structure parity (`topLevelBlocks`, `blockquotes`, `lists`, `inlineCode`) ကနေ ခွဲထုတ်စစ်ဆေးပေးပြီး callout ထဲမှာ forbidden words (`လက်တွေ့ဘဝ`, `real-life`, `Laravel` စသည်) ပါမပါ စစ်ခြင်း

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
    const enRe = termRegex(t.en);
    const srcCount = (maskedSrc.match(enRe) ?? []).length;

    if (t.handling === 'MY' && t.my) {
      const pairedRe = new RegExp(`${escapeRe(t.my)}\\s*\\(\\s*${escapeRe(t.en)}(?:s|es)?\\s*\\)`, 'gi');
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
    } else {
      const wrappedRe = new RegExp(`[\\u1000-\\u109F]\\s*\\(\\s*${escapeRe(t.en)}(?:s|es)?\\s*\\)`, 'gi');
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

  // 0. AI wrapper / chatter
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

  // Separate optional Tech Section callouts so they don't skew source-vs-translation structural parity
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
          ? new RegExp(`(?<![A-Za-z])${escapeRe(bad)}(?![A-Za-z])`, 'i').test(full)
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

#### (၂.၆) `scripts/prepare/prepare.ts` (`npm run prompt`)

`01-source/<id>.md` ထဲက စာပိုဒ်တွေနဲ့ ကိုက်ညီတဲ့ Glossary term တွေကို စစ်ထုတ်ပြီး Google AI Studio ထဲ တိုက်ရိုက် copy-paste ထည့်လို့ရမယ့် prompt ဖိုင် (`reports/<id>.prompt.md`) ထုတ်ပေးပါတယ်။ Chapter ကြီးရင် rate/token limit မထိအောင် သတိပေးချက်ပါ ထည့်ထားပါတယ်။

```ts
/**
 * Prepare stage: build a ready-to-paste translation prompt for Google AI Studio.
 * Writes courses/<slug>/reports/<id>.prompt.md.
 *
 *   npm run prompt -- --course my-course --chapter 01-intro
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { CONFIG_DIR, courseDirs, ensureDirs, loadConfig } from '../lib/config.js';
import { loadGlossary, termRegex } from '../lib/glossary.js';
import { loadManifest, selectChapters } from '../lib/manifest.js';
import { splitFrontmatter } from '../lib/markdown.js';

const { values: args } = parseArgs({
  options: {
    course: { type: 'string' },
    chapter: { type: 'string', multiple: true },
    stdout: { type: 'boolean', default: false },
  },
});

function main(): void {
  if (!args.course) throw new Error('--course <slug> is required');
  const cfg = loadConfig(args.course);
  const dirs = courseDirs(cfg.slug);
  ensureDirs(cfg.slug);
  const manifest = loadManifest(cfg);
  const glossary = loadGlossary(cfg.slug);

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

    const raw = fs.readFileSync(srcFile, 'utf8');
    const { fm, body } = splitFrontmatter(raw);
    const matched = glossary.filter((t) => termRegex(t.en).test(body));
    const glossaryLines = matched.length
      ? matched.map((t) =>
          t.handling === 'MY'
            ? `- \`${t.en}\` -> **MY** (ALWAYS write \`${t.my}(${t.en})\` on every occurrence)`
            : `- \`${t.en}\` -> **EN** (keep English only)`,
        )
      : ['- (No matching terms in glossary yet — keep unclear technical terms consistent and note them for new-terms.md)'];

    const techRule = cfg.validation.teachingCallout
      ? `Add \`> [!tip] ${cfg.validation.teachingCallout}\` callout(s) where helpful using a DIFFERENT explanatory angle from the chapter (NO real-life analogies).`
      : 'Do not add extra callout sections.';

    const promptBody = [
      `# Translation Prompt: ${entry.id}`,
      '',
      `> **AI Studio Setup**: Paste \`config/system-instruction.md\` into AI Studio **System Instructions**, then paste everything below \`--- USER PROMPT ---\` into the chat box.`,
      `> Source hash: \`${fm?.source_hash ?? entry.sourceHash ?? 'unknown'}\``,
      body.length > 18_000
        ? `> **WARNING (Large Chapter: ${body.length} chars)**: Consider translating in 2-3 parts by \`##\` H2 headings so output is not cut off.`
        : '',
      '',
      '--- USER PROMPT ---',
      '',
      `Translate the following chapter from **${cfg.title}** (\`${cfg.slug}/${entry.id}\`) into natural Burmese (Myanmar Unicode).`,
      '',
      '## Course Rules for This Chapter',
      `- Code block comments: **${cfg.validation.codeBlocks}** (${cfg.validation.codeBlocks === 'lenient' ? 'comments may be translated, code must stay exact' : 'keep code blocks 100% unchanged'})`,
      `- Tech Section: ${techRule}`,
      '- Output ONLY the translated Markdown body (no outer ```markdown fence, no preamble, no postamble).',
      '',
      '## Active Glossary Terms in This Chapter',
      ...glossaryLines,
      '',
      styleNote ? '## Style Quick Reference\n\n' + styleNote.slice(0, 1200) + (styleNote.length > 1200 ? '\n...(see config/style-guide.md)' : '') : '',
      '',
      '## Source Markdown to Translate',
      '',
      body.trim(),
      '',
    ]
      .filter((x) => x !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');

    const outFile = path.join(dirs.reports, `${entry.id}.prompt.md`);
    fs.writeFileSync(outFile, promptBody);
    created++;
    console.log(`ok ${entry.id} -> ${path.relative(process.cwd(), outFile)} (${matched.length} glossary match(es), ${body.length} chars)`);
    if (args.stdout) console.log('\n' + promptBody);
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

#### (၂.၇) `scripts/finalize/finalize.ts` (`npm run finalize`)

AI Studio က ပြန်ကူးထည့်ထားတဲ့ `02-translated/<id>.md` မှာ မတော်တဆ ပါလာတဲ့ outer ` ```markdown ` fence ကို ဖြုတ်ပေးတာ၊ `source_hash` ပါတဲ့ YAML frontmatter အလိုအလျောက် တပ်ပေးတာ၊ `03-reviewed/<id>.md` ကို validate စစ်ပြီး `approved` status တင်တာ (လိုအပ်ရင် Obsidian vault ထဲ `--export` လုပ်တာ) တွေကို လုပ်ပေးပါတယ်။

```ts
/**
 * Finalize stage:
 *   --stage translated : unwrap accidental outer ```markdown fence, stamp source_hash frontmatter on 02-translated/<id>.md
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

    if (!fs.existsSync(targetFile)) {
      console.log(`- ${entry.id}: missing ${path.relative(process.cwd(), targetFile)}`);
      if (args.stage !== 'translated') failed++;
      continue;
    }

    const cleaned = cleanTranslationText(fs.readFileSync(targetFile, 'utf8'));
    const now = new Date().toISOString();
    const title = extractH1(cleaned.body) ?? (src.fm?.title ? String(src.fm.title) : entry.title ?? entry.id);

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

    const stamped = `---\n${stringify(fmObj).trimEnd()}\n---\n\n${cleaned.body}`;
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
    const note = cleaned.unwrapped ? ' [unwrapped outer fence]' : '';
    console.log(`ok ${entry.id} -> ${entry.status}${note} (${errors.length} error(s), ${warnings.length} warning(s))`);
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

### ၃။ Part 3 — Config, System Instruction & Style Guide (`config/`)

သင့်စည်းမျဉ်းအသစ် ၂ ခု (**MY = အမြဲ `my(en)`** နဲ့ **Tech Section = ရှုထောင့်ကွဲ + လက်တွေ့ဘဝနှိုင်းယှဉ်ချက် မပါ**) ကို AI Studio ရော Ember ရော တိတိကျကျ လိုက်နာစေမယ့် ဖိုင်တွေပါ။

#### (၃.၁) `config/system-instruction.md` (Google AI Studio System Instructions မှာ ထည့်သုံးရန်)

````markdown
You are an expert technical translator and software engineering educator translating official web engineering and SEO courses from English into natural, clear Burmese (Myanmar Unicode).

## 1. Output & Formatting Rules (Strict)
1. Output **ONLY** the translated Markdown body.
   - **NEVER** wrap the whole output in an outer ```` ```markdown ```` or ```` ```md ```` fence.
   - **NEVER** include conversational preamble ("Sure, here is...") or postamble ("Let me know if...").
2. **Preserve Structure 1-to-1** (except `Tech Section` callouts described below):
   - Keep exact heading counts and levels (`#`, `##`, `###`).
   - Keep exact link URLs (`[translated text](unchanged-url)`) and image URLs (`![translated alt](unchanged-url)`).
   - Keep exact table row and column counts. Translate table cell prose only; keep API/method/flag identifiers unchanged.
   - Keep list types, list item counts, and horizontal rules aligned with the source.
3. **Code & Technical Identifiers**:
   - Keep fenced code blocks unchanged unless the prompt explicitly specifies `codeBlocks: lenient` (in which case only code comments may be translated; code syntax must remain identical).
   - Keep inline code `` `likeThis` `` exact and unchanged.
   - For `mermaid` code blocks: preserve the exact diagram type (`flowchart`, `sequenceDiagram`, etc.) and valid syntax; only translate human-readable node/edge labels if clearly safe to do so.
4. **Myanmar Unicode Only**:
   - Output strict Myanmar Unicode (UTF-8). Never use Zawgyi encoding.

## 2. Glossary Rules (Strict)
You will be given active glossary terms labeled `MY` or `EN`:
- **Terms marked `MY`**: ALWAYS translate and write as **`my(en)` on EVERY occurrence** throughout the entire chapter — NOT just the first mention.
  - Example: `အထောက်အထားစိစစ်ခြင်း(Authentication)` (every time it appears in prose or headings).
  - Never omit `(en)` on later occurrences, and never leave `en` untranslated by itself.
- **Terms marked `EN`**: ALWAYS keep the English term **unchanged with no Burmese translation and no brackets**.
  - Example: `Server Component`, `Metadata` (write `Server Component တွေ`, NOT `ဆာဗာကွန်ပိုနင့်(Server Component)`).

## 3. Tech Section Rules (Strict)
When the prompt enables `Tech Section`, add Obsidian callouts (`> [!tip] Tech Section`) only where a complex concept benefits from deeper clarity:
1. **Format**: Use an Obsidian callout starting with `> [!tip] Tech Section` (no extra fenced code blocks inside).
2. **Different Explanatory Angle (Mandatory)**:
   - NEVER repeat, summarize, or paraphrase the explanation already given in the source chapter.
   - Explain from a **genuinely different technical perspective** — such as:
     - **Under-the-hood mechanics** (what the browser, crawler, server, or runtime actually executes step by step)
     - **Mental model / Data flow** (cause-and-effect state transition or decision tree)
     - **Common pitfalls & Edge cases** (what silently breaks in production or hurts SEO/performance)
     - **Architectural trade-offs** (why this approach exists compared to alternatives, and when NOT to use it)
3. **NO Real-Life Analogies (Strict Prohibition)**:
   - **NEVER** use real-life or everyday comparisons (e.g. "လက်တွေ့ဘဝ", "နေ့စဉ်ဘဝ", "real-life", "real-world", restaurants, kitchens, traffic, post offices, libraries, etc.).
   - Stay 100% grounded in technical, software, browser, network, and computer science concepts.

## 4. Burmese Style & Tone
- Use clear, modern conversational-instructional Burmese suitable for developers (`...ပါတယ်`, `...မယ်`, `...ပါ` — consistent across the chapter).
- Prefer short, readable sentences. Break long nested English clauses cleanly without dropping any technical facts.
- Avoid stiff word-for-word translationese; explain technical relationships accurately.
````

#### (၃.၂) `config/style-guide.md`

```markdown
# Burmese Technical Translation Style Guide

## 1. Voice & Register
- **Tone**: Friendly senior developer mentoring a fellow developer (`...ပါတယ်`, `...လို့ရပါတယ်`, `...သင့်ပါတယ်`). Avoid overly stiff literary Burmese (`...သည်`, `...၏`) except inside formal definitions or concise table cells where natural.
- **Consistency**: Pick one register per chapter and stay consistent from H1 to Summary.
- **Encoding**: Strict Myanmar Unicode only. Check spacing around English inline code:
  - Good: `` `fetch` ကို သုံးပြီး ``
  - Avoid cramped spacing or extra non-breaking spaces (`\u00a0`).

## 2. Glossary Format (`MY` vs `EN`)
- **`MY` term**: Always `my(en)` on **every single occurrence**.
  - Correct: `အထောက်အထားစိစစ်ခြင်း(Authentication) လုပ်ပြီးနောက် အထောက်အထားစိစစ်ခြင်း(Authentication) token ကို စစ်ပါ။`
  - Wrong: `အထောက်အထားစိစစ်ခြင်း(Authentication) လုပ်ပြီးနောက် အထောက်အထားစိစစ်ခြင်း token ကို စစ်ပါ။`
- **`EN` term**: English only, no brackets.
  - Correct: `Metadata ကို page တိုင်းမှာ သတ်မှတ်ပါ။`
  - Wrong: `မက်တာဒေတာ(Metadata)` or `Metadata(Metadata)`.

## 3. Tech Section Guidelines
Use `> [!tip] Tech Section` sparingly (typically 1–3 per chapter) only when an engineer gains real insight from a second angle.

**Allowed Angles (Different from source chapter)**:
1. **Execution / Internals**: What the browser engine, HTTP layer, crawler, or framework runtime actually does under the hood.
2. **Failure Mode / Pitfall**: What goes wrong if developers misunderstand a rule (e.g. hydration mismatch, CLS layout shift, duplicate canonical URLs).
3. **Trade-off / When Not to Use**: Why a pattern exists and its cost (latency, bundle size, crawl budget, caching complexity).

**Strictly Forbidden**:
- Real-life analogies (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, cooking/traffic/warehouse metaphors).
- Repeating what the paragraph right above it already said in simpler words.
- Unrelated framework examples (e.g. do not inject `Laravel` examples into a Next.js or Web.dev chapter).

**Template**:
> [!tip] Tech Section: [Short Topic Focus]
> [2–4 concise technical sentences or bullet points from a different engineering perspective.]

## 4. Headings & Anchors
- Translate headings naturally. If an English term is crucial for recognition or search, keep the English term cleanly or follow glossary `MY`/`EN` rules.
- When the source contains in-page `#anchor` links, verify during `/review-chapter` whether the anchor slug still matches Obsidian/Markdown heading rules.
```

#### (၃.၃) `config/glossary.yml` (Checkpoint File + Web/SEO Starter Terms)

*(မှတ်ချက်: သင့် Next.js Course Glossary ဟောင်းကို `/convert-glossary` prompt နဲ့ ဒီထဲ ပြောင်းထည့်နိုင်ပါတယ်)*

```yaml
# Global glossary (shared by every course).
# Course-specific terms go to courses/<slug>/glossary.yml (same format, wins on the same "en").
#
# handling: MY -> translate, and ALWAYS write it as my(en) on every occurrence
#                 e.g. အထောက်အထားစိစစ်ခြင်း(Authentication)
# handling: EN -> keep the English word only (no Burmese, no brackets)
#
# Replace/expand these entries with your Next.js course glossary using /convert-glossary in Copilot Chat.

terms:
  - en: Authentication
    my: အထောက်အထားစိစစ်ခြင်း
    handling: MY
  - en: Accessibility
    my: အသုံးပြုရလွယ်ကူမှု
    handling: MY
  - en: Search Engine Optimization
    my: ရှာဖွေရေးအင်ဂျင်အကောင်းဆုံးဖြစ်အောင်ပြုလုပ်ခြင်း
    handling: MY
  - en: Server Component
    handling: EN
  - en: Component
    handling: EN
  - en: Metadata
    handling: EN
  - en: Core Web Vitals
    handling: EN
  - en: Rendering
    handling: EN
```

#### (၃.၄) `config/new-terms.md`

```markdown
# Candidate New Glossary Terms

Collect technical terms discovered during `/review-chapter` that are not yet in `config/glossary.yml` or `courses/<slug>/glossary.yml`.
Review and decide (`MY` vs `EN`) before promoting them to `glossary.yml`.

| Course | Chapter | English Term | Suggested Handling (`MY`/`EN`) | Suggested Burmese (`my`) | Notes |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
```

---

### ၄။ Part 3 — VS Code Copilot Chat Instructions & Prompts (`.github/`)

Muse Ember 1.1 (`Copilot Chat` + `OpenRouter`) ကို တိကျတဲ့ review, patch, Mermaid polish အလုပ်တွေ လုပ်ခိုင်းဖို့ `.github/` ဖိုင်တွေပါ။

#### (၄.၁) `.github/copilot-instructions.md`

```markdown
# Course Translation Project Instructions (Muse Ember 1.1)

This workspace translates official engineering courses (e.g. Next.js SEO, web.dev/learn) into Burmese (Myanmar Unicode) using a strict separation of duties:
- **Deterministic scripts** (`scripts/`): scraping, HTML->Markdown conversion, prompt generation, structural/glossary/Zawgyi validation, manifest tracking, frontmatter stamping.
- **Google AI Studio**: primary chapter translation (using `config/system-instruction.md`).
- **You (Muse Ember 1.1 in Copilot Chat)**: chapter review reports, applying targeted fixes, Mermaid/Markdown polishing, glossary conversion, and finalizing commands.

## Non-Negotiable Workspace Rules
1. **Never edit `courses/*/00-raw/*` or `courses/*/01-source/*`** manually. Those are script-managed snapshots.
2. **Never silently rewrite `02-translated/*` during a review.** Reviews write reports to `courses/<slug>/reports/<id>.review.md`. Fixes go to `courses/<slug>/03-reviewed/<id>.md` (or only when explicitly running `/apply-fixes` / `/polish-mermaid`).
3. **Glossary Rule**:
   - `MY` terms MUST ALWAYS appear as `my(en)` on **every occurrence**, not just the first time.
   - `EN` terms MUST remain English-only (no Burmese translation, no parentheses).
4. **Tech Section Rule**:
   - Format: Obsidian callout `> [!tip] Tech Section` (no fenced code blocks inside).
   - Must explain from a **different technical angle** than the chapter body (no summarizing/paraphrasing what the chapter already said).
   - **NO real-life analogies** (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, etc.).
5. **Structure Preservation**: Keep heading counts/levels, code blocks, inline code, links, images, and table dimensions matching `01-source/<id>.md`.
6. **Myanmar Unicode only**: Never output Zawgyi.
7. Always read `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `courses/<slug>/reports/<id>.validation.json` (if present) before reviewing or fixing a chapter.
```

#### (၄.၂) `.github/instructions/translation-review.instructions.md`

```markdown
---
applyTo: "courses/*/02-translated/*.md,courses/*/03-reviewed/*.md,courses/*/reports/*.review.md"
---

When working on translated or reviewed chapters:
1. Always compare against the matching `courses/<slug>/01-source/<id>.md` and `courses/<slug>/course.yml`.
2. Enforce `config/style-guide.md` and the merged glossary (`config/glossary.yml` + `courses/<slug>/glossary.yml`).
3. Verify every `MY` glossary term uses `my(en)` on **every** occurrence and every `EN` term stays English-only.
4. Check every `> [!tip] Tech Section` callout:
   - Must present a distinct technical angle (internals, runtime behavior, edge case, trade-off) not already explained in the chapter.
   - Must contain zero real-life analogies or off-course references.
5. Do not alter code block contents, inline code, link URLs, image URLs, or table row/column counts.
```

#### (၄.၃) `.github/instructions/course-config.instructions.md`

```markdown
---
applyTo: "courses/*/course.yml,courses/*/glossary.yml,config/glossary.yml"
---

When editing course or glossary YAML files:
1. Every glossary entry requires `en` and `handling: MY | EN`. Entries with `handling: MY` MUST include `my`.
2. In `course.yml`, keep `selectors.content` to the single main lesson container CSS selector and list noisy elements (`nav`, `footer`, quiz/feedback widgets) in `selectors.remove`.
3. After updating `course.yml` selectors, remind the user they can re-run `npm run convert -- --course <slug>` offline without re-scraping.
```

#### (၄.၄) `.github/instructions/scripts.instructions.md`

```markdown
---
applyTo: "scripts/**/*.ts"
---

- Node 20+ ESM TypeScript (`"module": "NodeNext"`): always use `.js` extensions on relative imports.
- Keep `tsconfig.json` strict (`npm run typecheck` must pass with 0 errors).
- Deterministic scripts should fail loudly on invalid config/args and preserve chapter progress by saving `manifest.json` cleanly.
```

#### (၄.၅) `.github/prompts/prepare-prompt.prompt.md` (`/prepare-prompt`)

```markdown
---
description: Prepare a Google AI Studio translation prompt for a chapter and check if splitting is needed.
---

Prepare a chapter translation prompt for `<course-slug>` and `<chapter-id>` (ask if not provided):

1. Run `npm run prompt -- --course <slug> --chapter <id>` (or check `courses/<slug>/reports/<id>.prompt.md` if just generated).
2. Read `courses/<slug>/01-source/<id>.md` and `courses/<slug>/reports/<id>.prompt.md`.
3. Report concisely:
   - Character count & whether splitting into H2 parts is recommended (if > 18,000 chars, list exact `##` H2 split points).
   - Number of matched glossary terms (`MY` vs `EN`).
   - Any `[DIAGRAM: rendered SVG, Mermaid source unavailable]` placeholders, complex tables, or in-page `#anchor` links to watch out for.
   - Exact reminder of what to paste into Google AI Studio (`config/system-instruction.md` -> System Instructions, `reports/<id>.prompt.md` user prompt -> Chat).
```

#### (၄.၆) `.github/prompts/review-chapter.prompt.md` (`/review-chapter`)

```markdown
---
description: Compare 01-source and 02-translated and write a structured review report (does not edit translated files).
---

Review `<course-slug>` chapter `<chapter-id>` (ask for `<slug>` and `<id>` if not provided).

**Rules**:
- **DO NOT** edit `01-source/<id>.md` or `02-translated/<id>.md`.
- Write the full review ONLY to `courses/<slug>/reports/<id>.review.md`.

**Steps**:
1. Read:
   - `courses/<slug>/course.yml`
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md`
   - `courses/<slug>/reports/<id>.validation.json` (if missing, run `npm run validate -- --course <slug> --chapter <id>` first)
   - `config/glossary.yml` and `courses/<slug>/glossary.yml` (if present)
   - `config/style-guide.md`
2. Produce `courses/<slug>/reports/<id>.review.md` with these exact sections:
   - **Summary & Verdict**: Ready / Needs Fixes (include error & warning counts).
   - **1. Validator Issues**: Explain every error/warning from `<id>.validation.json` and how to fix it.
   - **2. Completeness & Accuracy**: Any skipped sentences, mistranslated technical facts, or unnatural Burmese phrasing (quote exact line/section + suggested fix).
   - **3. Glossary Audit**:
     - List any `MY` term NOT written as `my(en)` on every occurrence.
     - List any `EN` term wrongly translated or wrapped in brackets.
   - **4. Tech Section Audit**:
     - Check format (`> [!tip] Tech Section`).
     - Check whether it adds a **genuinely different technical angle** from the chapter (flag if repetitive/redundant and suggest a sharper technical angle).
     - Flag ANY real-life analogy (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, everyday metaphors) for removal.
   - **5. Formatting, Anchors & Mermaid**: Check `#anchor` links, table alignment, inline code spacing, and any `[DIAGRAM: ...]` placeholders.
   - **6. Candidate New Terms**: Table of unfamiliar terms to add to `config/new-terms.md`.
   - **7. Numbered Fix Checklist**: Exact actionable items for `/apply-fixes`.
```

#### (၄.၇) `.github/prompts/apply-fixes.prompt.md` (`/apply-fixes`)

```markdown
---
description: Apply fixes from validation and review reports and write the polished result to 03-reviewed/<id>.md.
---

Apply fixes for `<course-slug>` chapter `<chapter-id>` and produce `courses/<slug>/03-reviewed/<id>.md`.

**Steps**:
1. Read:
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md`
   - `courses/<slug>/reports/<id>.validation.json` (if present)
   - `courses/<slug>/reports/<id>.review.md` (if present)
   - `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `config/style-guide.md`
2. Create or update `courses/<slug>/03-reviewed/<id>.md` by applying all fixes while strictly preserving:
   - Exact heading count/levels, code blocks, inline code, links, images, and table shapes from `01-source/<id>.md`.
   - `MY` glossary terms as `my(en)` on **every** occurrence; `EN` terms in English only.
   - `> [!tip] Tech Section` callouts with a different technical angle and **zero** real-life analogies.
   - Proper `source_hash` YAML frontmatter (matching `01-source/<id>.md`).
3. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed` and show the result.
4. Keep `02-translated/<id>.md` untouched as the pre-review baseline.
```

#### (၄.၈) `.github/prompts/polish-mermaid.prompt.md` (`/polish-mermaid`)

```markdown
---
description: Reconstruct missing Mermaid diagrams from SVG placeholders or polish Mermaid/Markdown formatting in 03-reviewed.
---

Polish Mermaid diagrams and Markdown formatting for `<course-slug>` chapter `<chapter-id>`:

1. Read `courses/<slug>/01-source/<id>.md` and `courses/<slug>/03-reviewed/<id>.md` (or `02-translated/<id>.md` if `03-reviewed` does not exist yet — in that case write the output to `03-reviewed/<id>.md`).
2. Look for `[DIAGRAM: rendered SVG, Mermaid source unavailable]` placeholders or messy Mermaid/Markdown blocks.
3. For any existing `mermaid` block in source: keep the exact diagram type (`flowchart`, `sequenceDiagram`, etc.) so validation passes; only clean syntax, node IDs, and readable labels.
4. For any SVG placeholder where source had no Mermaid block: create a clean, valid Mermaid diagram matching the chapter's technical flow and note that `validation.allowExtraContent` / code block count may differ from source if adding a new code block.
5. Clean spacing around inline code backticks, callouts, and tables without altering URLs or code contents.
6. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed`.
```

#### (၄.၉) `.github/prompts/convert-glossary.prompt.md` (`/convert-glossary`)

```markdown
---
description: Convert an existing glossary (table, notes, or old YAML) into the new MY/EN glossary.yml format.
---

Convert the user's provided glossary (or file path) into valid `glossary.yml` YAML format:

1. Output entries under `terms:` with keys:
   - `en`: English term
   - `my`: Burmese translation (required ONLY when `handling: MY`)
   - `handling`: `MY` or `EN`
   - `note`: optional short note
2. Update any legacy "first occurrence only" rules to the new rule:
   - `MY` means ALWAYS write `my(en)` on **every** occurrence.
   - `EN` means keep English only.
3. Separate terms cleanly into:
   - Global web/dev terms -> `config/glossary.yml`
   - Course-specific terms -> `courses/<slug>/glossary.yml`
4. Ensure no duplicate `en` keys (case-insensitive) exist within the same file, and validate YAML syntax carefully.
```

#### (၄.၁၀) `.github/prompts/finalize-chapter.prompt.md` (`/finalize-chapter`)

```markdown
---
description: Run strict validation on 03-reviewed, promote chapter status to approved, and optionally export to Obsidian.
---

Finalize `<course-slug>` chapter `<chapter-id>`:

1. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed --strict`.
2. If there are errors (or warnings user wants resolved first), list them clearly and stop before approving.
3. Once clean (or warnings acknowledged by user), run:
   `npm run finalize -- --course <slug> --chapter <id> --stage approved`
   (if the user specified an Obsidian vault folder, add `--export <dir>`).
4. Run `npm run status -- --course <slug>` and display the updated progress table.
```

---

### ၅။ Part 3 — Courses Template & Target Courses (`web.dev/learn` + `nextjs.org/learn/seo`)

#### (၅.၁) `courses/_template/course.yml` (Updated with Part 3 options)

```yaml
# Copy this folder to courses/<your-course-slug>/ and edit.
title: "Course title"
license: "Check the course license / get permission before publishing a translation"

# Option A: list the chapters yourself (order matters)
chapters:
  - id: 01-intro # used as the file name everywhere: 01-source/01-intro.md ...
    url: https://example.com/course/intro
  - id: 02-setup
    url: https://example.com/course/setup

# Option B: let the scraper find them, then paste the printed list above
#   npm run scrape -- --course <slug> --discover
# discover:
#   url: https://example.com/course
#   linkSelector: "nav a[href*='/course/']"
#   include: "/course/.+"           # optional regex filter

selectors:
  content: "main" # ONE css selector for the lesson body
  remove: # added to the built-in list (script, style, button, form, anchors...)
    - "nav"
    - "footer"
    - ".sidebar"
    - ".cookie-banner"
  # expand: ['button[aria-expanded="false"]', '[role="tab"]']   # clicked inside content
  # reveal: ['details', '[role="tabpanel"]']                    # un-hidden before saving

validation:
  codeBlocks: exact # exact | lenient (lenient ignores comments inside code)
  inlineCode: warn # warn | error | off
  allowExtraContent: false # true if the translation adds extra non-callout sections
  minBlockRatio: 0.85 # below this = output was probably cut off
  minBurmeseRatio: 0.25 # Myanmar letters / (Myanmar + Latin letters) in prose
  teachingCallout: "Tech Section" # Obsidian callout label to exempt from structure parity ('' = disabled)
  techSectionForbidden:
    - "လက်တွေ့ဘဝ"
    - "နေ့စဉ်ဘဝ"
    - "real-life"
    - "real life"
    - "real-world"
    - "Laravel"
  glossary: warn # warn | error | off
```

#### (၅.၂) `courses/nextjs-seo/course.yml` & `courses/nextjs-seo/glossary.yml`

`nextjs.org/learn/seo` မှာ nested path တွေ (ဥပမာ `/learn/seo/introduction-to-seo` အပြင် `/learn/seo/web-performance/cls`, `/learn/seo/rendering-and-ranking/rendering-strategies`) ရှိတာမို့ `include` regex ကို `/learn/seo/.+` လို့ ထည့်ထားပါတယ် [1.2, 3.1.7, 3.1.8]။ Quiz/feedback/navigation UI တွေကို ဖယ်ဖို့ starter `remove` selector တွေ ထည့်ထားပါတယ် [3.1.2]။

```yaml
# courses/nextjs-seo/course.yml
title: "Next.js Learn: Search Engine Optimization (SEO)"
license: "Official Next.js Learn course - check attribution & permission before public distribution"

# First run: npm run scrape -- --course nextjs-seo --discover
# Then paste the printed chapters list below and verify the chapter order.
chapters:
  - id: 01-introduction-to-seo
    url: https://nextjs.org/learn/seo/introduction-to-seo

discover:
  url: https://nextjs.org/learn/seo
  linkSelector: "a[href*='/learn/seo/']"
  include: "/learn/seo/.+"

selectors:
  content: "main"
  remove:
    - "nav"
    - "footer"
    - "aside"
    - "[role='complementary']"
    - "[data-feedback]"
    - ".feedback"

validation:
  codeBlocks: exact
  inlineCode: warn
  allowExtraContent: false
  minBlockRatio: 0.85
  minBurmeseRatio: 0.25
  teachingCallout: "Tech Section"
  glossary: warn
```

```yaml
# courses/nextjs-seo/glossary.yml
terms:
  - en: Web Crawler
    my: ဝဘ်စစ်ဆေးရှာဖွေရေးပရိုဂရမ်
    handling: MY
  - en: Canonical URL
    handling: EN
  - en: Robots.txt
    handling: EN
  - en: Sitemap
    handling: EN
  - en: Cumulative Layout Shift
    handling: EN
  - en: Largest Contentful Paint
    handling: EN
```

#### (၅.၃) `courses/webdev-learn-html/course.yml` & `courses/webdev-learn-html/glossary.yml`

`https://web.dev/learn` က HTML, CSS, JavaScript, Performance, Accessibility စတဲ့ course များစွာ စုထားတဲ့ hub ဖြစ်ပါတယ် [1.1, 3.2.2]။ ဒါကြောင့် `courses/webdev-learn-html/` ကို starter အဖြစ် ပေးထားပြီး CSS, Performance စတာတွေ လုပ်တဲ့အခါ folder copy ကူးပြီး URL ပြောင်းသုံးရုံပါပဲ။

```yaml
# courses/webdev-learn-html/course.yml
title: "web.dev Learn HTML"
license: "web.dev (CC BY 4.0 / Apache 2.0 - verify page license and include source attribution)"

# First run: npm run scrape -- --course webdev-learn-html --discover
# Then paste the printed chapters list below and check the order.
chapters:
  - id: 01-overview
    url: https://web.dev/learn/html/overview

discover:
  url: https://web.dev/learn/html
  linkSelector: "a[href*='/learn/html/']"
  include: "/learn/html/[^/]+$"

selectors:
  content: "article" # if breadcrumbs/TOC get included, test ".devsite-article-body" instead
  remove:
    - "nav"
    - "footer"
    - ".devsite-toc"
    - ".devsite-article-meta"
    - ".devsite-page-rating"
    - ".devsite-banner"

validation:
  codeBlocks: exact
  inlineCode: warn
  allowExtraContent: false
  minBlockRatio: 0.85
  minBurmeseRatio: 0.25
  teachingCallout: "Tech Section"
  glossary: warn
```

```yaml
# courses/webdev-learn-html/glossary.yml
terms:
  - en: Semantic HTML
    handling: EN
  - en: Document Object Model
    handling: EN
  - en: Attribute
    handling: EN
```

---

### ၆။ တပ်ဆင်စစ်ဆေးနည်း + Scraping ကို ဘယ်ကစမလဲ (Step-by-Step)

#### အဆင့် (၁) — Part 3 ဖိုင်တွေ ထည့်ပြီး TypeScript & Demo စစ်ဆေးခြင်း

VS Code Terminal (`course-translation/` folder ထဲမှာ) အောက်ပါအတိုင်း run ပါ:

```bash
npm install
npm run typecheck
npm run convert -- --course _demo
npm run validate -- --course _demo
```

* `typecheck` က 0 error နဲ့ `_demo` မှာ `01-good` pass / `02-bad` fail ပြရင် scripts အားလုံး အဆင်သင့် ဖြစ်ပါပြီ။

#### အဆင့် (၂) — Scraping ကို အလွယ်ဆုံး စစမ်းနည်း (5 မိနစ်)

*"ဘယ်ကစရမှန်းမသိသေးဘူး"* ဆိုတဲ့အတွက် `nextjs-seo` ရဲ့ **Chapter 1 တစ်ခုတည်း** နဲ့ အရင်စမ်းကြည့်ပါ (တစ် Course လုံး အရင်မဆွဲပါနဲ့)။

```bash
# ၁။ Browser တစ်ခါတည်း သွင်းပါ (တစ်ခါပဲ လုပ်ရန်)
npm run setup:browser

# ၂။ Next.js SEO Chapter 1 တစ်ခုတည်းကို browser မြင်ရအောင် ဖွင့်စမ်းပါ
npm run scrape -- --course nextjs-seo --chapter 01-introduction-to-seo --headed --images
```

**ပြီးရင် စစ်ရမှာ ၁ ခုပဲ ရှိပါတယ်:**

1. `courses/nextjs-seo/01-source/01-introduction-to-seo.md` ကို VS Code မှာ ဖွင့်ကြည့်ပါ။
2. စာမျက်နှာအပေါ်/အောက်က menu, quiz, "Was this helpful?" လို မလိုတဲ့ UI စာတွေ ပါလာရင် Browser DevTools (`F12`) နဲ့ အဲဒီ element ရဲ့ class/tag ကို ကြည့်ပြီး `courses/nextjs-seo/course.yml` ရဲ့ `selectors.remove` ထဲ ထည့်ပါ။
3. ပြီးရင် browser ပြန်မဖွင့်ဘဲ offline ပြန်ထုတ်စစ်ပါ:

   ```bash
   npm run convert -- --course nextjs-seo --chapter 01-introduction-to-seo
   ```

4. Chapter 1 လှသွားပြီဆိုမှ ကျန် chapter စာရင်းအကုန်ကို ရှာထုတ်ပါ:

   ```bash
   npm run scrape -- --course nextjs-seo --discover
   ```

   Terminal မှာ ထွက်လာတဲ့ `chapters:` စာရင်းကို `courses/nextjs-seo/course.yml` ထဲ copy ကူးထည့်ပြီး အစဉ်အတိုင်း ဟုတ်/မဟုတ် စစ်ပြီး `npm run scrape -- --course nextjs-seo --images` run လိုက်ရုံပါပဲ။

#### အဆင့် (၃) — နေ့စဉ် Chapter ၁ ခု ဘာသာပြန် Loop (AI Studio + Muse Ember 1.1)

1. **Prompt ထုတ်**: `npm run prompt -- --course nextjs-seo --chapter 01-introduction-to-seo` (သို့ Copilot Chat မှာ `/prepare-prompt`)
2. **AI Studio**: `config/system-instruction.md` ကို System Instructions မှာ ထည့်၊ `reports/01-introduction-to-seo.prompt.md` ထဲက User Prompt ကို copy-paste ထည့်ပြီး ဘာသာပြန်ခိုင်း။
3. **သိမ်း & Clean**: ရလာတဲ့ output ကို `02-translated/01-introduction-to-seo.md` ထဲ ထည့်ပြီး:

   ```bash
   npm run finalize -- --course nextjs-seo --chapter 01-introduction-to-seo --stage translated
   npm run validate -- --course nextjs-seo --chapter 01-introduction-to-seo
   ```

4. **Ember Review**: VS Code Copilot Chat (Muse Ember 1.1) မှာ `/review-chapter` ခေါ် → `reports/<id>.review.md` ထွက်လာမယ်။
5. **Fix & Polish**: `/apply-fixes` (လိုအပ်ရင် `/polish-mermaid`) ခေါ် → `03-reviewed/<id>.md` ထွက်လာပြီး auto-validate လုပ်မယ်။
6. **Approve & Export**: စိတ်ကြိုက်ဖြစ်ရင် `/finalize-chapter` (သို့ `--export <သင့် Obsidian folder>`) run ပြီး Obsidian ထဲ ပို့လိုက်ရုံပါပဲ။

လိုအပ်ရင် သင့် Next.js course တုန်းက ရှိပြီးသား Glossary ကို ဒီ message ထဲ ချပေးပါ — `/convert-glossary` ပုံစံအတိုင်း `config/glossary.yml` နဲ့ course glossary အဖြစ် တန်းပြောင်းပေးပါမယ်။
