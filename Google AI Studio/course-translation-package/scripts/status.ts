/** npm run status -- --course my-course */
import { parseArgs } from 'node:util';
import { loadConfig } from './lib/config.js';
import { loadManifest } from './lib/manifest.js';

const { values: args } = parseArgs({ options: { course: { type: 'string' } } });
if (!args.course) {
  console.error('--course <slug> is required');
  process.exit(1);
}
const cfg = loadConfig(args.course);
const manifest = loadManifest(cfg);

const counts: Record<string, number> = {};
const width = Math.max(...manifest.chapters.map((c) => c.id.length), 2);
for (const c of manifest.chapters) {
  counts[c.status] = (counts[c.status] ?? 0) + 1;
  const extra = [
    c.errors ? `${c.errors} error(s)` : '',
    c.warnings ? `${c.warnings} warning(s)` : '',
    c.sourceChanged ? 'SOURCE CHANGED' : '',
  ]
    .filter(Boolean)
    .join(', ');
  console.log(`${c.id.padEnd(width)}  ${c.status.padEnd(10)} ${extra}`);
}
console.log('\n' + Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join('  |  '));
