const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, TN, K2, X2, PO, mk, C, MP, POSE, D, UP, W, H, PI, lerp, clamp, io, hash, vig, INK, KEEP, BENNETT } = Z;
const { BN, DY } = BENNETT;
const SX = t => lerp(.30, .34, up(t, 'p269+1.75', .7)), SZ = t => lerp(4.84, 4.70, up(t, 'p269+1.75', .7)), det7 = scene({ sc: 'school', things: t => [Z.board(), Z.schoolLeaf(0), Z.food({ x: SX(t), z: SZ(t), mine: t < T('p271') ? 1 : 0 })], who: t => { const h = up(t, 'p269+1.35', .35) * (1 - up(t, 'p269+2.7', .4)); return [t < T('p271') && who('hero', ...BENNETT.IN, { at: [.32, 4.8], exp: step(t, 'tears', 'p269+1.9', 'shock', 'p270', 'sad') }), who('teacher', ...BN, { sit: 1, at: step(t, [-.5, 4.6], 'p269+1.2', [.32, 4.5], 'p270', [-.75, 3.2], 'p271', [-3.4, 1.2]), exp: step(t, 'worried', 'p269+1.2', 'soft', 'p270', 'sad', 'p272', 'sad'), pose: t => ({ pitch: t < T('p269+1.2') ? .20 : 0 }), take: t < T('p269+1.2') ? { s: -1, at: [-40, -370], hand: 'fist', prop: c => { Z.box(c, -46, -8, 24, 30, 6, '#3a4152', 5); Z.ell(c, -34, 7, 15, 15, '#ffffff', 5); } } : undefined, hold: h > 0 ? { p: [SX(t), DY + .09, SZ(t) + .05], k: h, hand: 'flat', free: 1 } : undefined })].filter(Boolean); } });
const sand = c => { Z.box(c, -40, -52, 80, 56, 6, '#fff1d2', 6); Z.box(c, -40, -30, 80, 10, 2, '#7fb34f', 0); }, hall7 = scene({ sc: 'hall', who: t => [goer('hero', path(t, 'p271-.2', [[0, 9.4], [.05, 3.1]], { b: 'p273.e+.1' }), { exp: 'thinking', carry: 1, take: { s: 1, at: [70, -330], prop: sand }, go: { exp: step(t, 'sad', 'p273', 'thinking') } })] });
const MC = [.62, -3.48], HS = [1.38, -3.48], K = [4.5, -2.6], OFF = [1.42, -4.35]; // OFF: Marcus never quite looks at him
const bag = o => (c, s) => { c.save(); c.translate(0, 6); for (let i = 0; i < 9; i++) { c.save(); c.translate(-44 + i * 11, -96); c.rotate((i - 4) * .07); Z.box(c, -6, -44 - 18 * hash(i * 3), 12, 70, 2, i % 2 ? '#ffd257' : '#f7c03c', 4); c.restore(); } c.beginPath(); c.moveTo(-62, -98); c.lineTo(62, -98); c.lineTo(52, 74); c.lineTo(-52, 74); c.closePath(); c.fillStyle = '#e2442f'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); Z.txt(c, 'FRIES', 0, -34, 34, '#fff3c4'); Z.txt(c, 'LARGE', 0, 10, 24, '#fff3c4'); c.restore(); };
const fry = (c, s) => { c.save(); c.rotate(s * -.4); Z.box(c, -7, -66, 14, 72, 2, '#ffd257', 5); c.restore(); };
const PEOPLE = t => [who('passer', 6.0, -2.15, { at: K, exp: 'smile', pose: MP.wave(t) }), who('priya', 6.35, -2.75, { at: K, raw: 1, exp: 'laughing', pose: t => POSE.point('priya', t, 2, -1) }), who('gus', 3.1, -2.0, { at: K, raw: 1, exp: 'smile', pose: t => POSE.stand('gus', t, 4) })];
const town = scene({ sc: 'town', dust: 0, shaft: 0, things: t => [K2.posterAt(...PO, 0), K2.posterAt(0, 1.28, TN.POLE.z - .125, PI), K2.posterAt(.01, .80, TN.POLE.z - .125, PI, { rz: .05 })], more: (t, k) => Z.town(t, k, { phase: 53, t0: 260, bike: 0, s: 9 }),
  who: t => { const sat = on(t, 'p276', 'p293'), go = t >= T('p293'), tip = up(t, 'p285+.2', .5) * (1 - up(t, 'p286+.4', .5)), eat = on(t, 'p278', 'p280'), fist = t >= T('p294') && t < T('p300');
    const hero = sat ? who('hero', ...HS, { low: .30, at: step(t, [1.3, -6], 'p277', [1.0, -6], 'p280', MC, 'p286', [1.0, -6], 'p288', MC), exp: step(t, 'sideeye', 'p277', 'furious', 'p278', 'sideeye', 'p279+.3', 'calm', 'p280', 'worried', 'p284', 'angry', 'p285', 'sad', 'p286', 'sad', 'p288', 'worried', 'p290', 'sad', 'p292', 'sideeye'), pose: { ...MP.sitFloor() }, take: eat ? { s: -1, at: [-72, lerp(-170, -285, Math.abs(Math.sin(t * 4)))], prop: fry } : undefined })
      : goer('hero', go ? (t < T('p295') ? path(t, 'p293-.1', [[1.5, -2.85], K], { b: 'p295' }) : { x: K[0], z: K[1], done: 1 }) : path(t, 'p274-.1', [[4.9, -2.75], [2.1, -2.85]], { v: 1.15 }), { at: go ? step(t, MC, 'p299', [5.2, -6], 'p300', [6.5, -2.4], 'p301', [5.0, -6]) : MC, exp: go ? step(t, 'sad', 'p299', 'thinking', 'p300', 'shock', 'p301', 'sly', 'p304', 'laughing', 'p305', 'smug', 'p306', 'smug') : 'angry', go: { exp: go ? 'sad' : 'angry' }, take: on(t, 'p302', 'p304') ? { s: 1, at: [165, -560], hand: 'open', ang: -PI / 2 } : t >= T('p306') ? { s: 1, at: [44, -500], hand: 'pinch' } : undefined });
    return [hero, who('marcus', ...MC, { low: .34, at: step(t, [.4, -6], 'p280', [.5, -4.3], 'p282', OFF, 'p287', [-2.5, -8], 'p288', OFF, 'p290.e', [.4, -6], 'p294', OFF, 'p296', OFF), exp: step(t, 'sad', 'p281', 'relief', 'p282', 'soft', 'p285', 'brave', 'p287', 'fret', 'p288', 'brave', 'p291', 'neutral', 'p294', 'soft'), pose: t => ({ ...MP.sitFloor(), pitch: on(t, 'p280', 'p281') ? .22 : t < T('p280') ? .08 : 0 }), take: { s: -1, at: [lerp(-44, 92, tip), lerp(-128, -190, tip)], prop: bag() }, hold: fist ? { p: [1.20, .66, -3.66], arm: 'armR', k: up(t, 'p294+.1', .35), hand: 'fist', ang: 0, free: 1 } : undefined }), ...(on(t, 'p300', 'p301') ? PEOPLE(t) : [])]; } });
const two = cam([1.0, .88, -5.55], [1.0, .56, -3.4], .98);
const award = (c, t) => { const k = up(t, 'p304', .35); flat(c, 1240, 840, (c, w, h) => { for (const [d, l, col] of [[18, 16, '#c9962e'], [46, 5, '#c9962e']]) { c.lineWidth = l; c.strokeStyle = col; c.strokeRect(d, d, w - 2 * d, h - 2 * d); } Z.txt(c, 'CERTIFICATE', w / 2, 130, 84, '#8a5a1c'); Z.txt(c, 'WORST SON', w / 2, 300, 168, '#c2302a'); Z.txt(c, 'IN AMERICA', w / 2, 445, 118, '#27468a'); Z.txt(c, 'MORO', w / 2, 590, 84, '#22283a'); c.fillStyle = '#22283a'; c.fillRect(w / 2 - 260, 642, 520, 5); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; Z.ell(c, 1040 + 74 * Math.cos(a), 660 + 74 * Math.sin(a), 24, 24, '#f2c14a', 5); } Z.ell(c, 1040, 660, 74, 74, '#ffe08a', 6); Z.txt(c, '#1', 1040, 664, 66, '#8a5a1c'); }, { bg: '#fff8e4', s: lerp(.7, 1.02, k), r: -.03 }); };
const plan = (c, t) => flat(c, 900, 900, (c, w, h) => { c.fillStyle = 'rgba(160,175,205,.35)'; for (let i = 1; i < 9; i++) { c.fillRect(0, i * 100, w, 3); c.fillRect(i * 100, 0, 3, h); } Z.txt(c, 'THE PLAN', w / 2, 120, 110, '#22283a'); ['1.  MUD', '2.  CAKE', '3.  ???', '4.  SAY SORRY'].forEach((s, i) => Z.txt(c, s, 110, 300 + i * 145, 92, i === 2 ? '#c2302a' : '#3a5ab8', { a: 'left' })); Z.ell(c, 740, 760, 78, 46, 'rgba(220,160,40,.35)', 0); }, { bg: '#fffdf6', r: .05, s: 1.02 });
const MUD = (c, ink, l) => { if (l !== 'top') return; for (const [x, y, a, b] of [[-46, -300, 26, 18], [34, -356, 18, 14], [54, -262, 22, 15], [-18, -236, 15, 11], [-40, -96, 20, 15], [38, -72, 22, 16]]) Z.ell(c, x, y, a, b, '#6b4526', 0); }, muddy = o => ({ ...o, prop: MUD });
const prints = (L, dist, y = 0) => { const R = []; let n = 0, i = 0; for (let d = .1; d < dist; d += .30) { let e = d, j = 0; while (j < L.length - 2) { const l = Math.hypot(L[j + 1][0] - L[j][0], L[j + 1][1] - L[j][1]); if (e <= l) break; e -= l; j++; } const A = L[j], B = L[j + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]), k = e / l; if (k > 1) break; R.push([lerp(A[0], B[0], k), lerp(A[1], B[1], k), Math.atan2(B[0] - A[0], B[1] - A[1]), (n++ % 2) ? 1 : -1, y]); } return R.length && K2.mudPrints(R); };
const YD = [-.9, -1.75], puddle = mk(m => { for (const [x, z, r, s] of [[0, 0, .62, 1], [.5, .2, .34, 2], [-.52, -.12, .30, 3]]) m.at(YD[0] + x, .035, YD[1] + z, s, m => { const n = 22, o = m.vert([0, 0, 0], [0, 1, 0]), P = [...Array(n)].map((_, k) => { const a = k / n * 2 * PI, q = r * (1 + .12 * Math.sin(a * 5 + s)); return m.vert([Math.cos(a) * q, 0, Math.sin(a) * q * .7], [0, 1, 0]); }); for (let k = 0; k < n; k++) m.tri(o, P[k], P[(k + 1) % n], { col: '#5a3a22', noLm: 1, two: 1 }); }); });
const splash = t => { const q = t - T('p308'); return q > 0 && q < .9 && mk(m => { for (let i = 0; i < 26; i++) { const a = i * 2.4, v = .7 + .9 * hash(i), x = YD[0] + Math.cos(a) * v * q, z = YD[1] + Math.sin(a) * v * q * .7, y = .05 + (2.0 + 1.3 * hash(i * 3)) * q - 4.9 * q * q; if (y > .03) m.at(x, y, z, 0, m => m.ball(.03 + .02 * hash(i * 5), .03, .03, { col: '#6b4526', noLm: 1 }, 7, 5)); } }); };
const yard = scene({ sc: 'street', dust: 0, shaft: 0, things: t => [puddle, splash(t)], who: t => { const q = t - T('p307'), j = T('p308') - T('p307'), f = clamp(q / j), y = q < j ? .9 * 4 * f * (1 - f) * .8 : Math.abs(Math.sin((q - j) * 7)) * .12; return [who('hero', ...YD, { y, at: [-.6, -6], exp: 'laughing', pose: t => q < j ? MP.surrender() : muddy(MP.surrender()), o: { shadow: y > .2 ? 0 : undefined } })]; } });
const KP = [[2.55, .55], [-2.75, 1.02]], KW = t => path(t, 'p309-.2', KP, { b: 'p309.e+.35' }), kitch = scene({ sc: 'supper2', things: t => [Z.chairs(), Z.glasses(), prints(KP, KW(t).d)], who: t => [goer('hero', KW(t), { exp: 'sly', carry: 1, pose: { prop: MUD }, go: { exp: 'sly' } })] });
const stair = scene({ sc: 'stairs', things: t => [Z.landDoor(1.3, { sign: 1 }), prints([[.82, 1.1], [-.2, .2], [-1.3, -.5]], 0, UP)], who: t => [goer('hero', path(t, 'p310-.25', [[.82, 2.7, 1.5], [.82, 1.2, UP], [.4, .8, UP]], { b: 'p310.e+.3', run: 1 }), { carry: 1, pose: { prop: MUD }, go: { exp: 'smug' } })] });
Object.assign(KEEP, { town7: town, kitch }); Object.assign(Z, { stair, prints, MUD, muddy, KP, bag, fry, sand });
const SOUND = `
p269 .1 clock_tick-3 .5
p269 2.0 paper-2 .5
p271 .2 footstep_concrete_001 .4, .8 footstep_concrete_002 .4, 1.4 footstep_concrete_003 .4
p274 music calm
p274 .1 traffic-3 .3
p275 .2 paper-4 .6
p278 .1 eat-4 .5, .6 eat-4 .45
p281 1.2 sigh .0
p285 .3 paper-2 .6
p287 .1 traffic-3 .35
p293 .1 footstep_concrete_000 .4, .6 footstep_concrete_001 .4
p298 .2 166-pencil-write .5
p299 music playful
p304 .1 paper-1 .6
p305 .1 paper-4 .6
p308 0 props-splash .8
p309 .1 impactSoft_heavy_000 .4, .7 impactSoft_heavy_000 .4, 1.3 impactSoft_heavy_000 .4, 1.9 impactSoft_heavy_000 .4
p310 .0 footstep_wood_000 .7, .25 footstep_wood_001 .7, .5 footstep_wood_002 .7
`.replace('p281 1.2 sigh .0\n', '');
module.exports = film(7, [
  sh('p269', det7, near('teacher', { w: PI + .35, r: 1.5, h: .05, dy: -.14, f: .95 })),
  sh('p269+1.25', det7, cam([1.15, 1.42, 4.05], [.10, .90, 5.15], .92)),
  sh('p270', det7, near('teacher', { w: PI + .75, r: 1.45, h: .02, dy: -.12, f: .98 })),
  sh('p271', hall7, cam([-.65, 1.05, 4.2], [.05, .85, 9.0], .95)),
  sh('p272', det7, cam([1.5, 1.60, 1.3], [-.25, .92, 5.3], .92, { push: .07 })),
  sh('p273', hall7, cam([.60, .95, 1.7], [.02, .80, 4.6], .95)),
  sh('p274', town, cam([2.7, 1.30, -5.95], [.95, .72, -3.1], .90)),
  sh('p275', town, near('marcus', { w: PI + .30, r: 1.35, h: .06, dy: -.14, f: .96 })),
  sh('p276', town, two),
  sh('p277', town, near('hero', { w: PI + .35, r: 1.3, h: .03, dy: -.10, f: .98 })),
  own('p278', insert(town, cam([-.6, 1.0, -5.3], [1.1, .6, -3.4], .95, { push: 0 }), (c, u, X, t) => Z.friesIn(c, 3, t))),
  sh('p279', town, near('hero', { w: PI - .45, r: 1.35, h: .03, dy: -.10, f: .98 })),
  sh('p280', town, cam([-.45, 1.05, -4.75], [.66, .62, -3.48], .98)),
  sh('p281', town, cam([1.55, .80, -5.1], [.78, .58, -3.45], 1.0, { push: .08 })),
  sh('p282', town, near('marcus', { w: PI + .1, r: 1.25, h: .04, dy: -.10, f: 1.0 })),
  sh('p284', town, near('hero', { w: PI + .55, r: 1.3, h: .03, dy: -.10, f: .98 })),
  sh('p285', town, two),
  sh('p286', town, near('hero', { w: PI - .2, r: 1.2, h: .03, dy: -.08, f: 1.0, push: .09 })),
  sh('p287', town, cam([1.0, 1.28, -1.15], [1.0, .78, -5.5], .88)),
  sh('p288', town, near('marcus', { w: PI - .35, r: 1.3, h: .04, dy: -.10, f: 1.0 })),
  sh('p291', town, cam([-.95, 1.15, -5.5], [1.0, .60, -3.4], .94)),
  sh('p293', town, cam([3.5, 1.20, -5.3], [2.1, .78, -3.0], .88)),
  sh('p294', town, cam([1.95, .82, -4.95], [.85, .58, -3.48], .98)),
  sh('p295', town, near('hero', { a: .55, r: 1.35, h: .03, dy: -.10, f: .96 })),
  sh('p296', town, cam([3.55, 1.02, -3.05], [.90, .55, -3.55], 1.05)),
  sh('p297', town, cam([2.45, .80, -4.45], [.85, .56, -3.52], 1.0, { push: .1 })),
  own('p298', insert(town, cam([3.0, 1.2, -3.0], [3.5, 1.35, 2.0], .9, { push: 0 }), (c, u, X, t) => Z.handShot(c, t, [23, 19]))),
  sh('p299', town, near('hero', { w: PI + .8, r: 1.35, h: .03, dy: -.10, f: .96 })),
  sh('p300', town, cam([4.35, 1.30, -5.6], [4.6, .92, -2.5], .86)),
  recall('p301', 'diner', cam([.85, 1.35, -.10], [.98, 1.05, 1.75], .95), 'p154+.5'),
  sh('p302', town, near('hero', { w: PI - .1, r: 1.45, h: .03, dy: -.12, f: .94 })),
  own('p304', insert(town, cam([3.0, 1.2, -3.0], [3.5, 1.35, 2.0], .9, { push: 0 }), (c, u, X, t) => award(c, t))),
  sh('p304+2.3', town, near('hero', { w: PI + .55, r: 1.35, h: .03, dy: -.10, f: .96 })),
  own('p305', insert(town, cam([3.0, 1.2, -3.0], [3.5, 1.35, 2.0], .9, { push: 0 }), (c, u, X, t) => plan(c, t))),
  sh('p306', town, near('hero', { w: PI + .05, r: 1.2, h: .02, dy: -.06, f: 1.0, push: .1 })),
  sh('p306+1.6', require('../links').LINK.plan, cam([.9, 1.20, -8.9], [-1.0, .85, -4.7], .92)),
  sh('p307', yard, cam([-1.35, .98, -3.80], [-.88, .72, -1.7], .80)),
  sh('p309', kitch, cam([.45, 1.25, -1.1], [-.30, .58, 1.4], .84)),
  sh('p310', stair, cam([.78, UP + 1.15, -1.55], [.72, UP + .15, 1.7], .86)),
], SOUND);
