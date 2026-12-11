/**
 * Offline re-conversion: 00-raw/<id>.html -> 01-source/<id>.md (no browser needed).
 * Use it after changing selectors in course.yml.
 *
 *   npm run convert -- --course my-course [--chapter 01-intro] [--images]
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { courseDirs, ensureDirs, loadConfig } from '../lib/config.js';
import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js';
import { convertAndStore } from '../lib/pipeline.js';

const { values: args } = parseArgs({
  options: {
    course: { type: 'string' },
    chapter: { type: 'string', multiple: true },
    images: { type: 'boolean', default: false },
  },
});

async function main(): Promise<void> {
  if (!args.course) throw new Error('--course <slug> is required');
  const cfg = loadConfig(args.course);
  const dirs = courseDirs(cfg.slug);
  ensureDirs(cfg.slug);
  const manifest = loadManifest(cfg);

  let done = 0;
  for (const entry of selectChapters(manifest, args.chapter)) {
    const rawFile = path.join(dirs.raw, `${entry.id}.html`);
    if (!fs.existsSync(rawFile)) {
      console.log(`- ${entry.id}: no raw HTML, skipped`);
      continue;
    }
    console.log(`- ${entry.id}`);
    await convertAndStore(cfg, entry, fs.readFileSync(rawFile, 'utf8'), {
      images: args.images,
      log: console.log,
    });
    done++;
  }
  saveManifest(cfg, manifest);
  console.log(`\nConverted ${done} chapter(s) -> ${dirs.source}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
