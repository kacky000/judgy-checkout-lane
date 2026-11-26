// The Self-Checkout Is Judging You: one remark from a smug self-checkout machine.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = 'Two bottles of wine and one birthday candle. I\'m not judging. I\'ve called an attendant to judge for me.';
if ([...line].length > 200) throw new Error('entry is over 200 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
