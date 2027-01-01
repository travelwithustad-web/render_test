const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, S2, SCH, K2, PR, mk, C, MP, POSE, D, UP, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP, BENNETT } = Z, land = KEEP.land11, { HE, MC, LI } = Z.L11, { BN, DY, IN } = BENNETT;
const WK = t => path(t, 'p484-.4', [[0, 9.3], [0, 5.3]], { b: 'p484.e-.2' });
const hall = scene({ sc: 'hall', things: t => [K2.posterAt(-1.755, 1.22, 5.15, PI / 2), K2.posterAt(-1.755, 1.24, 7.0, PI / 2)], who: t => { const p = WK(t); return [goer('hero', p, { at: [.2, 2], exp: 'laughing', go: { exp: 'smile' }, pose: t => p.done ? MP.wave(t) : {} }), ...Z.KIDS.map(([w, x, z, i]) => who(w, x, z, { raw: 1, at: [p.x, p.z], body: .6, exp: 'laughing', pose: t => i % 4 === 1 ? POSE.point(w, t, i, x < 0 ? 1 : -1) : POSE.laugh(w, t, i) }))]; } });
const slipP = c => { c.save(); c.rotate(.12); Z.box(c, -50, -72, 100, 128, 4, '#ffd9e0', 6); Z.txt(c, 'NO. 12', 0, -36, 26, '#a8242c'); for (let i = 0; i < 3; i++) Z.line(c, [[-34, -8 + i * 18], [34, -8 + i * 18]], 4, '#c99aa4'); c.restore(); };
const PX = .52, pen3 = mk(m => m.at(PX, DY + .012, 4.84, .25, m => { m.box(-.008, 0, -.10, .008, .014, .07, { col: '#ffb52e', noLm: 1 }, .003); m.box(-.008, 0, -.125, .008, .014, -.10, { col: '#ff8fa8', noLm: 1 }, .003); m.box(-.005, .002, .07, .005, .012, .095, { col: '#f0d0a0', noLm: 1 }, .002); m.box(-.002, .004, .095, .002, .009, .108, { col: '#22222c', noLm: 1 }, 0); }));
const det = scene({ sc: 'school', things: t => [Z.board(), Z.schoolLeaf(0), Z.food({ x: .30, z: 4.84, mine: 1, folder: 0 }), pen3], who: t => [who('hero', ...IN, { at: step(t, BN, 'p490', [.2, 4.86], 'p493', [PX, 4.84], 'p494', BN), exp: step(t, 'smile', 'p487', 'shock', 'p488', 'worried', 'p490', 'neutral', 'p491', 'soft', 'p492', 'shock', 'p493', 'tears', 'p494', 'love'), take: on(t, 'p486+.9', 'p490') ? { s: 1, at: [84, -400], prop: slipP } : undefined }), who('teacher', ...BN, { sit: 1, at: step(t, IN, 'p490', [.1, 4.9], 'p494', IN), exp: step(t, 'neutral', 'p489', 'sideeye', 'p490', 'neutral', 'p493', 'soft', 'p494', 'smile'), take: t < T('p486+.9') ? { s: -1, at: [-120, -380], prop: slipP } : undefined })] });
const slip = (c, t) => flat(c, 760, 900, (c, w, h) => { c.strokeStyle = '#c2506a'; c.lineWidth = 7; c.strokeRect(22, 22, w - 44, h - 44); Z.txt(c, 'DETENTION', w / 2, 120, 104, '#a8242c'); Z.txt(c, 'NO. 12', w / 2, 270, 150, '#22283a'); Z.txt(c, 'Name:  MORO', 80, 420, 52, '#3a5ab8', { a: 'left' }); Z.txt(c, 'Why:  missed detention', 80, 510, 48, '#3a5ab8', { a: 'left' }); for (let i = 0; i < 2; i++) { c.fillStyle = '#e0a8b4'; c.fillRect(80, 590 + i * 70, w - 160, 5); } Z.txt(c, 'Mr. Bennett', w - 230, 800, 54, '#22283a'); }, { bg: '#ffe6ea', r: -.05, s: 1.06 });
const SIT = [-.25, 2.15], night = scene({ sc: 'room', hour: 'eve', things: t => [PR.curtains(t), ...Z.roomDoor(0), PR.messy(), Z.papers(-.2, 1.72), Z.underDoor(up(t, 'p495+1.0', .6), .4 * (1 - up(t, 'p495+1.0', .9)))], who: t => [who('hero', ...SIT, { at: t < T('p495+1.5') ? [-.1, 1.3] : [2.6, 1.0], exp: step(t, 'neutral', 'p495+1.5', 'smile', 'p495+2.6', 'love'), pose: { ...MP.sitCross() } })] });
const MEAT = [-.64, 3.0], MA = [.66, 3.0], X0 = [-.98, 2.16], GIRL = [-1.95, 1.55], nP = t => t < T('p499+.35') ? 18 : t < T('p500+.3') ? 15 : 14;
const lunch = scene({ sc: 'lunch', things: t => [S2.chair(...MEAT, -PI / 2), S2.chair(...MA, PI / 2), S2.chair(...X0, -PI / 2 - .45), S2.tray(.02, 2.95, 1), S2.pile(-.02, .775, 2.83, nP(t))],
  who: t => { const h = t < T('p498'), p = path(t, 'p496-.2', [[-2.2, -.3], [-1.3, 1.5]], { v: 1.2 }); return [who('hero', ...MEAT, { sit: 1, y: .05, at: step(t, MA, 'p499', [0, 2.8], 'p500', MA, 'p504', [0, 2.8], 'p505+.5', X0, 'p507', GIRL, 'p508', MA, 'p510', [5, 3.4]), exp: step(t, 'smile', 'p499', 'sly', 'p501', 'shock', 'p503', 'worried', 'p504', 'neutral', 'p505+.5', 'shock', 'p506', 'stunned', 'p507', 'shock', 'p508', 'worried', 'p510', 'shocked'), hold: on(t, 'p499', 'p500') ? { p: [-.04, .86, 2.84], k: up(t, 'p499', .3) * (1 - up(t, 'p499+.45', .3)), hand: 'grip', free: 1 } : undefined }),
    who('marcus', ...MA, { sit: 1, y: .05, at: step(t, MEAT, 'p500', [0, 2.8], 'p501', MEAT, 'p504', [0, 2.8], 'p505+.5', X0, 'p507', GIRL, 'p508', MEAT, 'p510', [5, 3.8]), exp: step(t, 'smile', 'p500', 'neutral', 'p501', 'sideeye', 'p502', 'angry', 'p504', 'neutral', 'p505+.5', 'worried', 'p506', 'stunned', 'p507', 'shock', 'p509', 'stunned', 'p510', 'shocked') }),
    ...(t >= T('p506') ? [who('tess', ...GIRL, { raw: 1, at: X0, body: .8, exp: 'worried', pose: t => POSE.point('tess', t, 0, 1) })] : []), ...Z.crowd(t, t >= T('p506') ? ['tess'] : [])]; } });
const sky = (c, u, X, t) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3f9be6'); g.addColorStop(1, '#bfe6fb'); c.fillStyle = g; c.fillRect(0, 0, W, H); const k = 1 + .015 * u, r = c.createRadialGradient(1400, 300, 0, 1400, 300, 620); r.addColorStop(0, 'rgba(255,246,200,.95)'); r.addColorStop(.25, 'rgba(255,240,180,.45)'); r.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H); Z.ell(c, 1400, 300, 108, 108, '#fff3b8', 0); c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.translate(-W / 2, -H / 2); for (const [n, y, r, col] of [[9, 60, 190, '#7fb85c'], [13, 20, 130, '#5f9c42']]) for (let i = 0; i < n; i++) Z.ell(c, (i + .5) / n * (W + 120) - 60, H - y, r * (1 + .25 * hash(i + n)), r * .8 * (1 + .3 * hash(i * 3 + n)), col, 0); for (const [x, y, w, h] of [[-60, -60, W + 120, 104], [-60, H - 62, W + 120, 120], [-60, -60, 110, H + 120], [W - 50, -60, 110, H + 120], [W / 2 - 22, -60, 44, H + 120], [-60, H * .54, W + 120, 30]]) Z.box(c, x, y, w, h, 6, '#f4f1ea', 6); c.restore(); vig(c, .22, '20,40,80'); };
const SOUND = `
p473 music sad
p476 music calm
p481 .35 impactSoft_heavy_000 .5
p482 music playful
p484 .15 props-page-turn .7, .9 crowd-1 .35, .95 laugh-2 .5
p486 music curious
p486 .95 paper-2 .6
p490 music calm
p495 .2 crickets-1 .3, 1.1 footstep_wood_002 .5, 1.6 footstep_wood_003 .5
p496 music playful
p496 .05 crowd-1 .3
p499 .35 paper-2 .5
p500 .3 paper-2 .3
p504 music curious
p506 music none
p506 .05 creak2 .6
p510 music tense
p511 .2 bird-1 .4
`;
const DC = cam([1.9, 1.5, 2.6], [-2.2, .9, 2.8], .9, { push: 0 });
module.exports = film(12, [
  sh('p473', land, near('hero', { w: 1.05, r: 1.40, h: .03, dy: -.10, f: .96 })),
  sh('p474', land, near('marcus', { w: -2.15, r: 1.25, h: .03, dy: -.08, f: .98, push: .08 })),
  sh('p476', land, cam([.14, UP + 1.28, 2.10], [-.06, UP + .88, .20], .84)),
  recall('p477', 'town7', cam([1.0, .88, -5.55], [1.0, .56, -3.4], .98), 'p290+.1'),
  sh('p478', land, near('hero', { w: 1.55, r: 1.30, h: .03, dy: -.08, f: .96 })),
  recall('p479', 'townM', cam([-.15, .98, -5.05], [.72, .60, -3.45], 1.0), 'p296+.4'),
  sh('p480', land, near('marcus', { w: -2.5, r: 1.4, h: .03, dy: -.12, f: .94 })),
  sh('p481', land, cam([.80, UP + 1.02, -.82], [-.10, UP + .78, .28], .92)),
  sh('p482', land, cam([-.28, UP + .92, .42], [-1.16, UP + .68, -.04], .84)),
  sh('p483', land, cam([.75, UP + 1.05, .20], [-.98, UP + .74, -.18], .96)),
  own('p484', insert(hall, cam([.6, 1.2, 9.4], [-1.9, 1.5, 11.2], .9, { push: 0 }), (c, u) => require('../links').flipDay(c, u, [['SUN', 17], ['MON', 18]]))),
  sh('p484+.9', hall, cam([0, 1.12, 1.6], [0, .90, 7.0], .94)),
  sh('p485', hall, near('hero', { w: PI - .35, r: 1.35, h: .03, dy: -.10, f: .96 })),
  sh('p486', det, cam([-.95, 1.40, 3.35], [.05, .98, 5.05], .90)),
  own('p487', insert(det, DC, (c, u, X, t) => slip(c, t))),
  sh('p488', det, cam([-.95, 1.10, 4.22], [.35, .80, 4.10], .96)),
  sh('p489', det, near('teacher', { w: PI + .25, r: 1.45, h: .03, dy: -.10, f: .96 })),
  sh('p490', det, cam([.20, 1.62, 3.55], [.20, .80, 4.95], .95)),
  sh('p491', det, cam([-.42, 1.28, 4.22], [.22, .76, 4.86], .95)),
  sh('p492', det, cam([-.32, 1.26, 4.60], [.44, .74, 4.86], 1.0, { push: .08 })),
  sh('p493', det, cam([1.62, 1.02, 4.22], [.35, .80, 4.08], 1.0, { push: .08 })),
  sh('p494', det, cam([1.55, 1.30, 3.65], [.05, .98, 4.95], .92)),
  Z.past(sh('p495', night, cam([-1.55, 1.25, .55], [.95, .62, 1.70], .86, { push: .08 }))),
  sh('p496', lunch, cam([-2.35, 1.85, -2.1], [.10, .80, 3.2], .86)),
  sh('p497', lunch, cam([.05, 1.25, .95], [0, .84, 3.0], .95)),
  sh('p498', lunch, near('marcus', { w: -2.25, r: 1.35, h: .05, dy: -.12, f: .94 })),
  own('p499', insert(lunch, cam([2.6, 1.5, 6.2], [4.9, 1.6, 7.5], .9, { push: 0 }), (c, u, X, t) => Z.friesIn(c, 3, t))),
  sh('p500', lunch, cam([-.95, 1.35, 2.35], [.40, .80, 2.98], .95)),
  sh('p501', lunch, near('marcus', { w: -2.0, r: 1.05, h: .03, dy: -.10, f: .86 })),
  sh('p503', lunch, near('hero', { w: 1.95, r: 1.25, h: .03, dy: -.08, f: .98 })),
  sh('p504', lunch, cam([.02, 1.28, 4.75], [0, .80, 3.0], .96)),
  sh('p505', lunch, cam([1.05, 1.42, 1.05], [-.35, .84, 2.85], .90)),
  sh('p506', lunch, cam([.35, .98, 1.05], [-.95, .52, 2.18], .98, { push: .10 })),
  sh('p507', lunch, cam([.10, 1.35, .15], [-1.55, .82, 2.05], .88, { push: .07 })),
  sh('p508', lunch, near('hero', { w: 1.95, r: 1.25, h: .05, dy: -.08, f: .96 })),
  sh('p509', lunch, near('marcus', { w: -2.0, r: 1.20, h: .03, dy: -.07, f: 1.0, push: .09 })),
  sh('p510', lunch, cam([.25, 1.32, 4.65], [-.02, .88, 2.95], .94)),
  own('p511', sky),
], SOUND);
