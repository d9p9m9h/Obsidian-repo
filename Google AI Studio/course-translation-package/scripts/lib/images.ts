import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
};

/**
 * Downloads images into assetsDir and rewrites their URLs in the markdown to ../assets/<file>.
 * Failures keep the original remote URL, so nothing is lost.
 */
export async function downloadImages(
  urls: string[],
  markdown: string,
  assetsDir: string,
  log: (msg: string) => void,
): Promise<string> {
  fs.mkdirSync(assetsDir, { recursive: true });
  let out = markdown;
  // longest first so that a URL that is a prefix of another one is not replaced twice
  for (const url of [...urls].sort((a, b) => b.length - a.length)) {
    try {
      const base = createHash('sha1').update(url).digest('hex').slice(0, 12);
      let file = fs.readdirSync(assetsDir).find((f) => f.startsWith(base + '.'));
      if (!file) {
        const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const type = (res.headers.get('content-type') ?? '').split(';')[0].trim();
        const ext = EXT[type] ?? (path.extname(new URL(url).pathname) || '.bin');
        file = base + ext;
        fs.writeFileSync(path.join(assetsDir, file), Buffer.from(await res.arrayBuffer()));
      }
      out = out.split(url).join(`../assets/${file}`);
    } catch (e) {
      log(`  ! image skipped: ${url} (${(e as Error).message})`);
    }
  }
  return out;
}
