import { JSDOM } from 'jsdom';
import TurndownService from 'turndown';
import gfmPkg from 'turndown-plugin-gfm';

const { gfm } = gfmPkg;

export interface ConvertResult {
  markdown: string;
  title: string;
  images: string[]; // absolute image URLs found in the content
  warnings: string[];
}

const LAZY_ATTRS = ['data-src', 'data-lazy-src', 'data-original'];

function absolutize(value: string, base: string): string {
  try {
    return new URL(value, base).href;
  } catch {
    return value;
  }
}

/** next/image serves /_next/image?url=<original>&w=..; recover the original image URL. */
function unwrapNextImage(u: string): string {
  try {
    const url = new URL(u);
    const inner = url.searchParams.get('url');
    if (url.pathname === '/_next/image' && inner) return new URL(inner, url.origin).href;
  } catch {
    /* keep u */
  }
  return u;
}

function pickImageSrc(img: Element): string | null {
  let src = img.getAttribute('src') ?? '';
  if (!src || src.startsWith('data:')) {
    for (const attr of LAZY_ATTRS) {
      const v = img.getAttribute(attr);
      if (v && !v.startsWith('data:')) {
        src = v;
        break;
      }
    }
  }
  if (!src || src.startsWith('data:')) {
    const srcset = img.getAttribute('srcset');
    const last = srcset
      ?.split(',')
      .map((s) => s.trim().split(/\s+/)[0])
      .filter(Boolean)
      .pop();
    if (last) src = last;
  }
  return src && !src.startsWith('data:') ? src : null;
}

/** Flatten every <pre> into <pre><code class="language-x">plain text</code></pre>. */
function normalizeCodeBlocks(doc: Document): void {
  doc.querySelectorAll('pre').forEach((pre) => {
    pre.querySelectorAll('br').forEach((br) => br.replaceWith(doc.createTextNode('\n')));

    // syntax highlighters that put each line in its own element without a newline
    const lines = pre.querySelectorAll('.line, .token-line');
    if (lines.length > 1) {
      const newlines = (pre.textContent ?? '').split('\n').length - 1;
      if (newlines < lines.length - 1) {
        lines.forEach((l, i) => {
          if (i < lines.length - 1) l.append('\n');
        });
      }
    }

    let lang = '';
    const candidates = [pre, pre.querySelector('code')].filter(Boolean) as Element[];
    for (const el of candidates) {
      if (lang) break;
      const m = (el.getAttribute('class') ?? '').match(/(?:language|lang)-([\w+#.-]+)/);
      lang = m?.[1] ?? el.getAttribute('data-language') ?? el.getAttribute('data-lang') ?? '';
    }
    if (!lang && pre.classList.contains('mermaid')) lang = 'mermaid';

    const text = (pre.textContent ?? '').replace(/\n$/, '');
    pre.textContent = '';
    const code = doc.createElement('code');
    code.textContent = text;
    if (lang) code.className = `language-${lang}`;
    pre.appendChild(code);
  });
}

function handleMermaid(doc: Document, root: Element, warnings: string[]): void {
  root.querySelectorAll('.mermaid:not(pre)').forEach((el) => {
    if (el.querySelector('svg')) {
      warnings.push('Rendered Mermaid diagram (SVG) found - source is not recoverable from the rendered page.');
      const p = doc.createElement('p');
      p.textContent = '[DIAGRAM: rendered SVG, Mermaid source unavailable]';
      el.replaceWith(p);
    } else {
      const pre = doc.createElement('pre');
      const code = doc.createElement('code');
      code.className = 'language-mermaid';
      code.textContent = (el.textContent ?? '').trim();
      pre.appendChild(code);
      el.replaceWith(pre);
    }
  });
}

/** Put each tab's label (npm / pnpm / ...) above its panel, before the tab buttons are removed. */
function labelTabPanels(doc: Document, root: Element): void {
  root.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const siblingPanels: Element[] = [];
    for (let n = tablist.nextElementSibling; n?.getAttribute('role') === 'tabpanel'; n = n.nextElementSibling) {
      siblingPanels.push(n);
    }
    tabs.forEach((tab, i) => {
      const label = (tab.textContent ?? '').trim();
      const controls = tab.getAttribute('aria-controls');
      const panel = (controls ? doc.getElementById(controls) : null) ?? siblingPanels[i];
      if (!label || !panel) return;
      const p = doc.createElement('p');
      const strong = doc.createElement('strong');
      strong.textContent = label;
      p.appendChild(strong);
      panel.before(p);
    });
  });
}

function buildTurndown(): TurndownService {
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    fence: '```',
    bulletListMarker: '-',
    emDelimiter: '*',
    hr: '---',
    linkStyle: 'inlined',
  });
  td.use(gfm);

  // <details><summary>Solution</summary> -> bold line, the folded content follows
  td.addRule('summaryLine', {
    filter: 'summary',
    replacement: (content) => `\n\n**${content.trim()}**\n\n`,
  });

  td.addRule('iframeEmbed', {
    filter: 'iframe',
    replacement: (_content, node) => {
      const src = (node as HTMLElement).getAttribute('src');
      return src ? `\n\n[Embedded content](${src})\n\n` : '';
    },
  });

  // drop empty / "#" / "¶" anchor links, but keep links that wrap an image
  td.addRule('junkAnchors', {
    filter: (node) => {
      if (node.nodeName !== 'A') return false;
      if ((node as HTMLElement).querySelector('img')) return false;
      const t = (node.textContent ?? '').trim();
      return t === '' || t === '#' || t === '¶';
    },
    replacement: () => '',
  });
  return td;
}

const turndown = buildTurndown();

export function htmlToMarkdown(
  html: string,
  pageUrl: string,
  sel: { content: string; remove: string[] },
): ConvertResult {
  const dom = new JSDOM(html, { url: pageUrl });
  const doc = dom.window.document;
  const root = (doc.querySelector(sel.content) ?? doc.body) as HTMLElement;
  const warnings: string[] = [];
  if (!doc.querySelector(sel.content)) warnings.push(`content selector "${sel.content}" not found - used <body>`);

  labelTabPanels(doc, root);
  for (const s of sel.remove) root.querySelectorAll(s).forEach((e) => e.remove());
  const title = root.querySelector('h1')?.textContent?.trim() || doc.title.trim() || 'Untitled';
  handleMermaid(doc, root, warnings);
  normalizeCodeBlocks(doc);

  root.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') ?? '';
    if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) return;
    a.setAttribute('href', absolutize(href, pageUrl));
  });

  const images: string[] = [];
  root.querySelectorAll('img').forEach((img) => {
    const raw = pickImageSrc(img);
    if (!raw) {
      img.remove();
      return;
    }
    const abs = unwrapNextImage(absolutize(raw, pageUrl));
    img.setAttribute('src', abs);
    img.removeAttribute('srcset');
    if (!images.includes(abs)) images.push(abs);
  });

  const markdown = turndown.turndown(root.innerHTML).replace(/\u00a0/g, ' ').trim();
  return { markdown, title, images, warnings };
}
