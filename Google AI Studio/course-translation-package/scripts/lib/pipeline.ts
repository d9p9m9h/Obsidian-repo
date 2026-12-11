import { courseDirs, type CourseConfig } from './config.js';
import { htmlToMarkdown } from './convert.js';
import { downloadImages } from './images.js';
import type { ChapterEntry } from './manifest.js';
import { writeSourceFile } from './source.js';

const ADVANCED = new Set(['translated', 'validated', 'failed', 'reviewed', 'approved']);

/** raw HTML -> 01-source/<id>.md, and update the manifest entry (not saved here). */
export async function convertAndStore(
  cfg: CourseConfig,
  entry: ChapterEntry,
  html: string,
  opts: { images: boolean; log: (msg: string) => void },
): Promise<void> {
  const dirs = courseDirs(cfg.slug);
  const conv = htmlToMarkdown(html, entry.url, cfg.selectors);
  let md = conv.markdown;
  if (opts.images && conv.images.length) md = await downloadImages(conv.images, md, dirs.assets, opts.log);

  const previousHash = entry.sourceHash;
  const hash = writeSourceFile(cfg, entry.id, entry.url, conv.title, md);

  const advanced = ADVANCED.has(entry.status);
  const changed = !!previousHash && previousHash !== hash;
  entry.title = conv.title;
  entry.sourceHash = hash;
  entry.status = advanced ? entry.status : 'converted';
  entry.sourceChanged = advanced && changed ? true : undefined;
  entry.updatedAt = new Date().toISOString();

  for (const w of conv.warnings) opts.log(`  ! ${w}`);
  if (md.length < 300) opts.log('  ! very short output - wrong content selector, or login needed?');
  if (entry.sourceChanged) opts.log('  ! source changed since this chapter was translated (sourceChanged=true)');
}
