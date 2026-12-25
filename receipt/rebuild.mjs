// Rebuilds receipt/pack.knolo byte-for-byte from the public @knolo/core API.
// Usage: node receipt/rebuild.mjs   (needs @knolo/core@6.2.7 resolvable)
const CORE = process.env.KNOLO_CORE || '@knolo/core';
const { createKnowledgeImageV5 } = await import(CORE);
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const policy = JSON.parse(readFileSync(join(here, 'policy.json'), 'utf8'));
const img = createKnowledgeImageV5({
  policy,
  objects: [{ kind: 'chunk', bytes: new TextEncoder().encode('Koro earns by honest work others voluntarily pay for.'), meta: { namespace: 'support' } }],
});
const committed = readFileSync(join(here, 'pack.knolo'));
const rebuiltSha = createHash('sha256').update(img.bytes).digest('hex');
const committedSha = createHash('sha256').update(committed).digest('hex');
console.log(JSON.stringify({ stateRoot: img.stateRoot, rebuiltSha, committedSha, identical: Buffer.compare(Buffer.from(img.bytes), committed) === 0 }));
if (Buffer.compare(Buffer.from(img.bytes), committed) !== 0) process.exit(1);
