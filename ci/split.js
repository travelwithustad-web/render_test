// node ci/split.js <server 0..n-1> <n>: draws this server's share of the shots, two at a time. "list" prints the joining order.
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
process.env.MORO_SKILL = path.resolve(__dirname, '..');
const film = path.resolve(__dirname, '../film'), S = require(path.join(film, 'story.js')), { FPS } = require('../engine/core'), N = Math.round(S.DUR * FPS), all = [];
S.SHOTS.forEach((s, i) => { const x = Math.round(s[0] * FPS), y = i + 1 < S.SHOTS.length ? Math.round(S.SHOTS[i + 1][0] * FPS) : N; for (let q = x; q < y; q += 150) all.push([q, Math.min(y, q + 150)]); });
const name = ([x]) => `p_${String(x).padStart(6, '0')}.mp4`;
if (process.argv[2] === 'list') { console.log(all.map(p => `file '${name(p)}'`).join('\n')); process.exit(0); }
const [me, n] = process.argv.slice(2).map(Number), bins = [...Array(n)].map(() => ({ f: 0, L: [] }));
for (const p of [...all].sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))) { const b = bins.reduce((m, q) => q.f < m.f ? q : m); b.L.push(p); b.f += p[1] - p[0]; }
const mine = bins[me], out = path.resolve('pieces'), t0 = Date.now(); fs.mkdirSync(out, { recursive: true });
let i = 0, bad = 0;
Promise.all([0, 1].map(async () => { while (i < mine.L.length) { const p = mine.L[i++]; const code = await new Promise(r => spawn(process.execPath, [path.resolve(__dirname, '../engine/render.js'), film, 'part', p[0], p[1], path.join(out, name(p))], { stdio: 'inherit' }).on('close', r)); if (code) bad = 1; } }))
  .then(() => { console.log(`DRAW server=${me} shots=${mine.L.length} frames=${mine.f} seconds=${((Date.now() - t0) / 1000).toFixed(1)}`); process.exit(bad); });
