/**
 * Scrape stage: open each chapter in a real browser (Playwright), expand hidden content,
 * save the rendered HTML to 00-raw/, then convert it to 01-source/<id>.md.
 *
 *   npm run scrape -- --course my-course
 *   npm run scrape -- --course my-course --chapter 01-intro --force --headed
 *   npm run scrape -- --course my-course --discover        (print chapter list, scrape nothing)
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { chromium, type BrowserContext, type Page } from 'playwright';
import { courseDirs, ensureDirs, loadConfig, type CourseConfig } from '../lib/config.js';
import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js';
import { convertAndStore } from '../lib/pipeline.js';

const { values: args } = parseArgs({
  options: {
    course: { type: 'string' },
    chapter: { type: 'string', multiple: true },
    force: { type: 'boolean', default: false },
    headed: { type: 'boolean', default: false },
    images: { type: 'boolean', default: false },
    'no-convert': { type: 'boolean', default: false },
    'storage-state': { type: 'string' },
    delay: { type: 'string', default: '1500' },
    discover: { type: 'boolean', default: false },
  },
});

const log = (m: string) => console.log(m);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function openPage(page: Page, url: string): Promise<void> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 });
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
      return;
    } catch (e) {
      lastError = e;
      await sleep(2000 * attempt);
    }
  }
  throw lastError;
}

/** Scroll to the bottom so lazy-loaded images / sections are rendered. */
async function autoScroll(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let y = 0;
      let steps = 0;
      const timer = setInterval(() => {
        window.scrollBy(0, 600);
        y += 600;
        steps++;
        if (y >= document.body.scrollHeight || steps > 150) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 120);
    });
  });
}

/** Open accordions, click tabs, un-hide hidden panels - only inside the content container. */
async function expandAll(page: Page, cfg: CourseConfig): Promise<void> {
  const scope = page.locator(cfg.selectors.content).first();
  for (const selector of cfg.selectors.expand) {
    const handles = await scope.locator(selector).elementHandles();
    for (const h of handles) {
      try {
        await h.scrollIntoViewIfNeeded({ timeout: 1000 });
        await h.click({ timeout: 1500 });
        await page.waitForTimeout(120);
      } catch {
        /* detached / not clickable - ignore */
      }
    }
  }
  await page.evaluate((reveal) => {
    document.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''));
    for (const s of reveal) {
      document.querySelectorAll(s).forEach((el) => {
        el.removeAttribute('hidden');
        el.removeAttribute('aria-hidden');
        const h = el as HTMLElement;
        if (getComputedStyle(h).display === 'none') h.style.setProperty('display', 'block', 'important');
      });
    }
  }, cfg.selectors.reveal);
}

async function discover(cfg: CourseConfig, context: BrowserContext): Promise<void> {
  const d = cfg.discover;
  if (!d) throw new Error('course.yml has no "discover" block');
  const page = await context.newPage();
  await openPage(page, d.url);
  const hrefs = await page.$$eval(d.linkSelector, (as) => as.map((a) => (a as HTMLAnchorElement).href));
  const include = d.include ? new RegExp(d.include) : null;
  const urls = [...new Set(hrefs.map((h) => h.split('#')[0]))].filter((u) => !include || include.test(u));
  log('chapters:');
  urls.forEach((u, i) => {
    const slug = new URL(u).pathname.split('/').filter(Boolean).pop() ?? `chapter-${i + 1}`;
    log(`  - id: ${String(i + 1).padStart(2, '0')}-${slug}`);
    log(`    url: ${u}`);
  });
  log(`\n${urls.length} link(s). Paste into course.yml, check the order, then run scrape.`);
}

async function main(): Promise<void> {
  if (!args.course) throw new Error('--course <slug> is required');
  const cfg = loadConfig(args.course);
  const dirs = courseDirs(cfg.slug);
  ensureDirs(cfg.slug);

  const browser = await chromium.launch({ headless: !args.headed });
  const context = await browser.newContext({
    storageState: args['storage-state'],
    viewport: { width: 1280, height: 900 },
  });

  try {
    if (args.discover) {
      await discover(cfg, context);
      return;
    }

    const manifest = loadManifest(cfg);
    const chapters = selectChapters(manifest, args.chapter);
    const delay = Number(args.delay);
    let done = 0;

    for (const entry of chapters) {
      const rawFile = path.join(dirs.raw, `${entry.id}.html`);
      if (fs.existsSync(rawFile) && !args.force) {
        log(`- ${entry.id}: raw HTML exists, skipped (use --force to re-scrape)`);
        continue;
      }
      log(`- ${entry.id}: ${entry.url}`);
      const page = await context.newPage();
      try {
        await openPage(page, entry.url);
        await page
          .locator(cfg.selectors.content)
          .first()
          .waitFor({ timeout: 15_000 })
          .catch(() => log(`  ! content selector "${cfg.selectors.content}" not found on the page`));
        await autoScroll(page);
        await expandAll(page, cfg);
        const html = await page.content();
        fs.writeFileSync(rawFile, html);

        entry.status = entry.status === 'pending' ? 'scraped' : entry.status;
        entry.scrapedAt = new Date().toISOString();
        if (!args['no-convert']) await convertAndStore(cfg, entry, html, { images: args.images, log });
        done++;
      } catch (e) {
        log(`  x failed: ${(e as Error).message}`);
      } finally {
        await page.close();
        saveManifest(cfg, manifest); // saved after every chapter, so a crash never loses progress
      }
      await sleep(delay + Math.random() * 500);
    }
    log(`\nDone: ${done}/${chapters.length} chapter(s) scraped.`);
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
