import fs from 'node:fs';
import { courseDirs, type CourseConfig } from './config.js';

export type Status =
  | 'pending'
  | 'scraped'
  | 'converted'
  | 'translated'
  | 'validated'
  | 'failed'
  | 'reviewed'
  | 'approved';

export interface ChapterEntry {
  id: string;
  url: string;
  status: Status;
  title?: string;
  sourceHash?: string;
  sourceChanged?: boolean; // source page changed after translation started
  scrapedAt?: string;
  validatedAt?: string;
  errors?: number;
  warnings?: number;
  updatedAt: string;
}

export interface Manifest {
  course: string;
  chapters: ChapterEntry[];
}

export function loadManifest(cfg: CourseConfig): Manifest {
  const file = courseDirs(cfg.slug).manifest;
  const m: Manifest = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8'))
    : { course: cfg.slug, chapters: [] };
  for (const ch of cfg.chapters) {
    const existing = m.chapters.find((c) => c.id === ch.id);
    if (!existing) {
      m.chapters.push({ id: ch.id, url: ch.url, status: 'pending', updatedAt: new Date().toISOString() });
    } else {
      existing.url = ch.url;
    }
  }
  // keep the order of course.yml
  const order = new Map(cfg.chapters.map((c, i) => [c.id, i]));
  m.chapters.sort((a, b) => (order.get(a.id) ?? 9999) - (order.get(b.id) ?? 9999));
  return m;
}

export function saveManifest(cfg: CourseConfig, m: Manifest): void {
  fs.writeFileSync(courseDirs(cfg.slug).manifest, JSON.stringify(m, null, 2) + '\n');
}

export function selectChapters(m: Manifest, only?: string[]): ChapterEntry[] {
  if (!only || only.length === 0) return m.chapters;
  const wanted = new Set(only);
  const found = m.chapters.filter((c) => wanted.has(c.id));
  const missing = only.filter((id) => !found.some((c) => c.id === id));
  if (missing.length) throw new Error(`Unknown chapter id(s): ${missing.join(', ')}`);
  return found;
}
