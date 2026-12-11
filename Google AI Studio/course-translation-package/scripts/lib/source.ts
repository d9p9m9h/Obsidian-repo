import fs from 'node:fs';
import path from 'node:path';
import { stringify } from 'yaml';
import { courseDirs, type CourseConfig } from './config.js';
import { hashBody } from './hash.js';

/** Writes courses/<slug>/01-source/<id>.md with frontmatter. Returns the body hash. */
export function writeSourceFile(
  cfg: CourseConfig,
  id: string,
  url: string,
  title: string,
  markdown: string,
): string {
  const dirs = courseDirs(cfg.slug);
  const body = markdown.trim() + '\n';
  const hash = hashBody(body);
  const fm = stringify({
    id,
    title,
    source_url: url,
    scraped_at: new Date().toISOString(),
    source_hash: hash,
  }).trimEnd();
  fs.mkdirSync(dirs.source, { recursive: true });
  fs.writeFileSync(path.join(dirs.source, `${id}.md`), `---\n${fm}\n---\n\n${body}`);
  return hash;
}
