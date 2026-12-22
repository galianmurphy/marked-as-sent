// Entry for make.fun "Funniest One-Line Excuse for Forgetting to Reply".
// Writes one standalone sentence (<=200 chars) to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `Sorry — I read your text in the shower, composed a brilliant reply in my head, and my brain marked it sent with the confidence of a man signing for a package that never arrived.`;

if ([...line].length > 200) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
