// node ci/split.js <server 0..n-1> <n>: draws this server's share of the shots, two at a time. "list" prints the joining order.
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
process.env.MORO_SKILL = path.resolve(__dirname, '..');
const film = path.resolve(__dirname, '../film'), S = require(path.join(film, 'story.js')), { FPS } = require('../engine/core'), N = Math.round(S.DUR * FPS), all = [];
S.SHOTS.forEach((s, i) => { const x = Math.round(s[0] * FPS), y = i + 1 < S.SHOTS.length ? Math.round(S.SHOTS[i + 1][0] * FPS) : N; for (let q = x; q < y; q += 150) all.push([q, Math.min(y, q + 150)]); });
const name = ([x]) => `p_${String(x).padStart(6, '0')}.mp4`;
if (process.argv[2] === 'list') { console.log(all.map(p => `file '${name(p)}'`).join('\n')); process.exit(0); }
const [me, n] = process.argv.slice(2).map(Number), G = 5, bins = [...Array(n)].map(() => ({ f: 0, L: [] })), sum = L => L.reduce((q, p) => q + p[1] - p[0], 0), groups = [];
// five pieces in a row per process, as render.js does: a shot's finest pixels depend a little on what the same process drew before it
for (let i = 0; i < all.length; i += G) groups.push(all.slice(i, i + G));
for (const g of [...groups].sort((a, b) => sum(b) - sum(a))) { const b = bins.reduce((m, q) => q.f < m.f ? q : m); b.L.push(g); b.f += sum(g); }
const mine = bins[me], out = path.resolve('pieces'), t0 = Date.now(), total = mine.L.flat().length; fs.mkdirSync(out, { recursive: true });
const left = L => L.filter(p => !fs.existsSync(path.join(out, name(p))));
let i = 0;
const run = L => new Promise(r => spawn(process.execPath, [path.resolve(__dirname, '../engine/render.js'), film, 'part', ...L.flatMap(p => [p[0], p[1], path.join(out, name(p))])], { stdio: 'inherit' }).on('close', r));
Promise.all([0, 1].map(async () => { while (i < mine.L.length) { const g = mine.L[i++]; await run(g); const no = left(g); if (no.length) await run(no); } }))
  .then(() => { const no = left(mine.L.flat()); console.log(`DRAW server=${me} shots=${total} frames=${mine.f} seconds=${((Date.now() - t0) / 1000).toFixed(1)} missing=${no.length}`); process.exit(no.length ? 1 : 0); });
