import { createHash } from 'node:crypto';

export const sha256 = (s: string): string => 'sha256:' + createHash('sha256').update(s).digest('hex');

/** Hash of a markdown body. Used for both the source file and the stale-translation check. */
export const hashBody = (body: string): string => sha256(body.trim() + '\n');
