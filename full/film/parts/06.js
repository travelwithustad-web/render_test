const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, TN, SCH, mk, C, tex, MP, D, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP } = Z;
const CB = [-1.25, -5.1], curb = scene({ sc: 'street', dust: 0, shaft: 0, things: t => [TN.drive(TN.police(), 2.6, -7.5, 1)], who: t => [goer('hero', path(t, 'p235+.6', [CB, [-4.6, -5.05]], { v: 1.35 }), { at: step(t, [-1.0, -8], 'p234', [-2.2, -8]), exp: step(t, 'thinking', 'p233.e', 'sly', 'p235', 'smug'), pose: t => on(t, 'p232', 'p234') ? MP.think() : {}, go: { exp: 'smug', pose: {} } })] });
const DK = [-.75, 3.03], BN = [-.1, 5.62], DS = [-3.78, 1.03], IN = [.35, 4.08], DY = SCH.DESK.y + .006;
tex('boardM', 1024, 512, c => { c.fillStyle = '#1f4a40'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.012 + .02 * hash(i)})`; c.fillRect(hash(i * 3) * 1024, hash(i * 7) * 512, 260, 26); } Z.txt(c, 'ALGEBRA', 300, 84, 92, '#eef4ee'); Z.line(c, [[90, 142], [515, 138]], 6, '#eef4ee'); Z.txt(c, '2x + 3 = 11', 300, 228, 84, '#eef4ee'); Z.txt(c, '2x = 8', 300, 330, 84, '#eef4ee'); Z.txt(c, 'x = 4', 300, 432, 84, '#ffe98a'); Z.line(c, [[640, 420], [960, 420]], 6, '#bfe0d6'); Z.line(c, [[680, 460], [680, 120]], 6, '#bfe0d6'); Z.line(c, [[650, 450], [930, 150]], 8, '#ffb0a0'); Z.txt(c, 'DO NOT ERASE', 810, 484, 34, '#bfe0d6'); });
const board = () => mk(m => { const B = SCH.BOARD; m.quad([B.x - B.w / 2, B.y0, B.z - .034], [B.w, 0, 0], [0, B.h, 0], { tex: 'boardM', emi: .62, noLm: 1, two: 1 }, [0, 0, 1, 1]); });
const leaf = a => mk(m => m.at(-3.56, 0, 1.68, [0, a, 0], m => { m.box(-.025, .02, -.96, .025, 2.06, 0, { col: '#4f8f83', noLm: 1 }, .006); m.box(-.032, 1.15, -.66, .032, 1.78, -.30, { col: '#a9d6e6', noLm: 1, emi: .25 }, .004); m.box(-.075, .95, -.90, .075, .99, -.80, { col: '#e0b04a', noLm: 1 }, .01); }));
const wich = (m, x, z, r, crust) => m.at(x, DY, z, r, m => { m.box(-.115, 0, -.095, .115, .004, .095, { col: '#ffffff', noLm: 1 }, .001); for (const [y, h, c] of [[.004, .022, '#fff1d2'], [.026, .008, '#7fb34f'], [.034, .010, '#f0a08a'], [.044, .022, '#fff1d2']]) m.box(-.085, y, -.07, .085, y + h, .07, { col: c, noLm: 1 }, .003); if (crust) for (const [a, b, c, d] of [[-.096, -.08, -.085, .08], [.085, -.08, .096, .08], [-.096, -.08, .096, -.07], [-.096, .07, .096, .08]]) { m.box(a, .004, b, c, .028, d, { col: '#a8682f', noLm: 1 }, .003); m.box(a, .043, b, c, .067, d, { col: '#a8682f', noLm: 1 }, .003); } });
const food = (o = {}) => mk(m => { wich(m, .02, 4.86, .1, 1); if (o.mine !== 0) wich(m, o.x ?? .30, o.z ?? 4.84, -.12, 0); if (o.folder !== 0) m.at(-.30, DY, 4.86, .06, m => { m.box(-.125, .004, -.165, .125, .016, .165, { col: '#f0c860', noLm: 1 }, .003); m.quad([-.09, .0168, -.10], [.18, 0, 0], [0, 0, .09], { col: '#fffdf4', noLm: 1, two: 1 }); }); });
const tumble = (c, s, M, t) => { const f = clamp((t - T('p249-.1')) / .55, 0, 1), k = f * f, q = { ...M, t, yaw: .2, bodyYaw: .2, ...(f < 1 ? MP.fall(t) : {}), exp: f < 1 ? 'screaming' : 'dizzy' }; c.save(); c.translate(0, lerp(-300, -770, k) + (f >= 1 ? 9 * Math.sin(t * 20) * Math.exp(-(t - T('p249')) * 5) : 0)); c.rotate(lerp(.6, PI + .12, k)); C.figure(c, 'hero', q, s); c.restore(); };
const det = scene({ sc: 'school', things: t => [board(), leaf(t < T('p241') ? 0 : t < T('p247+.9') ? 1.5 * up(t, 'p241+.25', .5) : 1.5 * (1 - up(t, 'p247+1.25', .45))), food()],
  who: t => { const out = [], win = on(t, 'p248', 'p250'); if (on(t, 'p241', 'p248')) { const p = path(t, 'p241+.3', [[-4.45, 1.03], DS], { b: 'p241.e+.15' }); out.push(goer('hero', p, { at: BN, exp: step(t, 'smile', 'p242', 'laughing', 'p243', 'smile', 'p244', 'sideeye', 'p245', 'worried', 'p246', 'shock', 'p247', 'shocked'), pose: t => on(t, 'p242', 'p244') ? MP.wave(t) : {}, go: { exp: 'smile' } })); }
    else if (win) out.push(t < T('p249-.1') ? who('hero', 3.95, 3.34, { y: lerp(-.25, .54, up(t, 'p248+.5', 1.2)), at: [.5, 4.2], exp: 'determined', pose: { armL: { hand: [-150, -430], bend: -1, pose: 'grip' }, armR: { hand: [150, -430], bend: 1, pose: 'grip' }, tilt: .08 * Math.sin(t * 9) }, o: { shadow: 0 } }) : who('hero', lerp(3.45, 2.95, clamp((t - T('p249-.1')) / .55)), 3.7, { dir: -PI / 2, draw: (c, s, M) => tumble(c, s, M, t) }));
    else if (t >= T('p250')) out.push(who('hero', ...IN, { at: step(t, BN, 'p254', [.1, 4.86], 'p256', [.3, 4.84], 'p257', [-.3, 4.86]), exp: step(t, 'angry', 'p251', 'furious', 'p252', 'neutral', 'p253', 'shock', 'p254', 'thinking', 'p256', 'shocked', 'p266', 'stunned', 'p267', 'tears'), pose: t => on(t, 'p250', 'p251') ? MP.surrender() : {}, take: on(t, 'p251', 'p252') ? { s: -1, at: [-215, -450], hand: 'point', ang: PI } : undefined }));
    const wk = on(t, 'p247', 'p248'), b = wk ? path(t, 'p247-.1', [[-1.75, 2.35], [-2.62, 1.62]], { v: 1.05 }) : { x: BN[0], z: BN[1], done: 1 }, pu = up(t, 'p247+1.0', .25) * (1 - up(t, 'p247+1.8', .3));
    out.push(goer('teacher', b, { sit: !wk, at: wk ? DS : step(t, [-.3, 4.7], 'p242+.15', [-3.6, 1.2], 'p244', [-4.4, 1.0], 'p245', [-3.5, 1.5], 'p248', [-.3, 4.7], 'p252', DK, 'p254', DK), exp: step(t, 'neutral', 'p242+.15', 'neutral', 'p244', 'thinking', 'p246', 'neutral', 'p248', 'neutral', 'p252', 'sad', 'p257', 'fret'), pose: t => on(t, 'p236', 'p242+.1') || on(t, 'p248', 'p252') ? { pitch: .16 } : {}, go: { exp: 'neutral' }, hold: pu > 0 ? { p: [-2.95, 1.0, 1.25], k: pu, hand: 'flat', free: 1 } : undefined })); return out; } });
const pcl = (c, s) => { c.save(); c.rotate(s * .5); Z.box(c, -9, -120, 18, 130, 3, '#ffb52e', 5); Z.box(c, -9, 8, 18, 18, 4, '#ff8fa8', 5); c.beginPath(); c.moveTo(-9, -120); c.lineTo(0, -146); c.lineTo(9, -120); c.closePath(); c.fillStyle = '#f0d0a0'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.restore(); };
const CLASS = [['tess', .75, 3.03], ['gus', -2.2, 3.03], ['nia', .75, 1.88], ['theo', -.75, 1.88], ['ruby', 2.2, 1.88], ['oskar', -2.2, 1.88]], kids = (t, e) => CLASS.map(([w, x, z], i) => who(w, x, z, { sit: 1, y: .05, at: DK, raw: 1, exp: e, pose: t => ({ ...C.fit(w, MP.sitChair()), sit: 1 }) }));
const pencil = scene({ sc: 'school', things: t => [board()], who: t => [who('hero', ...DK, { sit: 1, y: .05, clean: 1, at: [-1.0, 4.3], exp: 'shocked' }), who('teacher', -1.12, 4.15, { at: [DK[0], DK[1]], exp: 'angry', take: { s: 1, at: [130, -430], prop: pcl } }), ...kids(t, 'shock')] });
const late = scene({ sc: 'school', hour: 'eve', things: t => [board(), leaf(0), t >= T('p268') && mk(m => { m.at(0, .727 - DY, 0, 0, m => { wich(m, DK[0] - .16, 3.42, .1, 0); wich(m, DK[0] + .17, 3.48, -.1, 1); }); })], who: t => { const n = t < T('p262') ? 0 : t < T('p266') ? 1 : 2, L = t >= T('p268'); return [who('hero', ...DK, { sit: 1, y: .05, clean: 1, at: n ? [-.3, 3.9] : [DK[0], 4.4], exp: step(t, 'worried', 'p262', 'dizzy', 'p266', 'laughing', 'p268', 'smile'), take: L ? { s: -1, at: [-60, -420 - 20 * Math.sin(t * 3)], prop: c => { Z.box(c, -40, -50, 80, 54, 6, '#fff1d2', 6); Z.box(c, -40, -28, 80, 10, 2, '#7fb34f', 0); } } : undefined }), who('teacher', ...(n ? [.02, 3.95] : [-.75, 4.35]), { at: DK, exp: step(t, 'neutral', 'p262', 'worried', 'p266', 'smile', 'p268', 'soft'), take: L ? { s: 1, at: [70, -440], prop: c => { Z.box(c, -40, -50, 80, 54, 6, '#a8682f', 6); Z.box(c, -30, -42, 60, 38, 4, '#fff1d2', 0); } } : { s: 1, at: [120, -410 + 20 * Math.sin(t * 4)], hand: 'point' } })]; } });
const hallS = scene({ sc: 'hall', who: t => { const a = t < T('p239'); return [goer('hero', a ? path(t, 'p237-.3', [[-.1, 10.8], [0, 5.4]], { b: 'p238+.3' }) : path(t, 'p240-.4', [[.1, 8.2], [.1, 3.6]], { b: 'p240.e+.4' }), { exp: 'smile', go: { exp: step(t, 'smile', 'p240', 'smug') } })]; } });
const test = (c, t, o) => flat(c, 820, 1010, (c, w, h) => { c.strokeStyle = INK; c.lineWidth = 7; c.strokeRect(4, 4, w - 8, h - 8); Z.txt(c, 'ALGEBRA TEST ' + o.n, 60, 84, 60, '#22283a', { a: 'left' }); Z.txt(c, 'Name:  MORO', 60, 160, 44, '#3a5ab8', { a: 'left' }); c.fillStyle = '#22283a'; c.fillRect(60, 205, w - 120, 5); (o.q || ['2x + 3 = 11', 'x = 7', '5x = 20', 'x = 100']).forEach((s, i) => Z.txt(c, s, 80 + (i % 2) * 60, 280 + i * 92, 54, i % 2 ? '#3a5ab8' : '#22283a', { a: 'left' })); const k = up(t, o.at, .16); if (k > 0) { c.save(); c.translate(w * .70, h * .74); c.rotate(-.14); const s = lerp(1.7, 1, k); c.scale(s, s); c.globalAlpha = k; if (o.pass) { c.lineWidth = 14; c.strokeStyle = '#2f8a4a'; c.strokeRect(-270, -84, 400, 168); Z.txt(c, 'PASSED', -70, 8, 96, '#2f8a4a'); } else { Z.txt(c, 'F', 0, 0, 330, '#c2302a'); c.lineWidth = 15; c.strokeStyle = '#c2302a'; c.beginPath(); c.ellipse(0, -6, 175, 185, .1, 0, 7); c.stroke(); } c.restore(); } }, { bg: '#fffdf6', s: 1.0, r: o.r || -.04, y: H / 2 + 20 });
const pile = (c, t) => { const n = Math.min(11, 1 + Math.floor(Math.max(0, t - T('p264')) / .07)); for (let i = 0; i < n; i++) { const x = W / 2 + (i - 5) * 150, r = (hash(i * 3 + 1) - .5) * .3; flat(c, 420, 540, (c, w, h) => { c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); Z.txt(c, 'ALGEBRA', w / 2, 58, 48, '#22283a'); Z.txt(c, 'TEST ' + (i + 1), w / 2, 112, 44, '#22283a'); Z.txt(c, 'F', 110, 260, 150, 'rgba(194,48,42,.5)'); Z.line(c, [[50, 300], [175, 215]], 9, '#c2302a'); Z.txt(c, 'PASSED', w / 2, 430, 74, '#2f8a4a'); }, { bg: i % 2 ? '#fffdf6' : '#f4f7ff', x, y: H / 2 + (i % 2 ? 110 : -90), r, s: 1.05 }); } };
const folder = (c, t) => flat(c, 1180, 820, (c, w, h) => { Z.box(c, 30, 6, 420, 130, 30, '#e0b04a', 9); Z.box(c, 6, 70, w - 12, h - 76, 26, '#f0c860', 9); Z.box(c, 250, 290, w - 500, 250, 10, '#fffdf4', 7); Z.txt(c, 'MORO', w / 2, 425, 190, '#22283a'); }, { bg: 0, r: -.03, s: 1.02, y: H / 2 + 10 });
const lunch2 = (c, t) => { const one = (x, crust) => { c.save(); c.translate(x, H * .52); c.rotate(crust ? -.06 : .05); Z.box(c, -350, -330, 700, 660, 24, '#ffffff', 9); c.fillStyle = '#e6eef8'; for (let i = 0; i < 5; i++) c.fillRect(-330, -290 + i * 130, 660, 24); Z.box(c, -236, -190, 490, 430, 50, '#7fb34f', 9); Z.box(c, -250, -222, 490, 430, crust ? 60 : 12, crust ? '#a8682f' : '#fff1d2', 10); if (crust) Z.box(c, -206, -180, 402, 346, 40, '#fff1d2', 0); else for (let i = 0; i < 3; i++) Z.line(c, [[-250 + i * 60, 262], [-215 + i * 60, 268]], 12, '#a8682f'); c.restore(); }; one(W * .27, 1); one(W * .73, 0); };
Object.assign(KEEP, { det, late }); Object.assign(Z, { BENNETT: { DK, BN, IN, DY }, board, schoolLeaf: leaf, wich, food, pcl });
const SOUND = `
p228 music sad
p229 .3 166-pencil-write .6
p230 .1 165-pencil-write .5
p233 music playful
p237 .2 footstep_concrete_000 .4, .9 footstep_concrete_001 .4, 1.6 footstep_concrete_002 .4, 2.3 footstep_concrete_003 .4
p238 .05 paper-4 .6
p241 .2 doorOpen_2 .7
p242 music none
p242 .2 clock_tick-3 .5
p247 1.6 151-door-close .9
p248 music playful
p249 .4 impactSoft_heavy_000 .8
p252 music sad
p257 .1 props-page-turn .6
p258 .1 paper-1 .6, .6 impactWood_light_004 .5
p260 0 impactWood_light_004 .6
p261 .1 paper-2 .6, .7 impactWood_light_004 .5
p263 0 impactWood_light_004 .6
p264 .05 paper-4 .6
p267 music calm
`;
const DC = cam([1.9, 1.5, 2.6], [-.1, .9, 5.1], .9, { push: 0 });
module.exports = film(6, [
  sh('p228', KEEP.house, cam([2.2, 1.10, -10.2], [1.25, 1.02, -7.6], 1.0, { push: .1 })),
  own('p229', insert(curb, cam([-3.9, 1.5, -8.4], [.8, 1.1, -3.2], .9, { push: 0 }), (c, u, X, t) => Z.handShot(c, t, [39, t < T('p230') ? null : 23], { cross: t < T('p229+.55') ? 0 : 1 }))),
  recall('p231', 'house', cam([1.05, 1.90, -3.2], [1.74, 1.25, -.5], .98), 'p217+.3'),
  sh('p232', curb, cam([-.95, 1.05, -6.75], [-1.25, .80, -5.1], .95)),
  sh('p234', curb, near('hero', { w: PI - .65, r: 1.35, h: .03, dy: -.10, f: .98 })),
  sh('p235', curb, cam([-3.0, 1.35, -8.6], [-1.9, .85, -5.0], .88)),
  sh('p236', det, cam([1.1, 1.65, .55], [-.35, .95, 5.2], .84)),
  sh('p237', hallS, cam([.55, 1.05, 2.4], [-.05, .85, 8.5], .95)),
  own('p238', insert(hallS, cam([.55, 1.05, 2.4], [-.05, .85, 8.5], .95, { push: 0 }), (c, u, X, t) => Z.slips(c, Math.min(11, 1 + Math.floor(Math.max(0, t - T('p238')) / .09)), t))),
  recall('p239', 'pencilK', cam([.35, 1.30, 4.55], [-.98, .95, 3.35], .88), 'p239+.2'),
  sh('p240', hallS, cam([-.75, .95, 2.2], [.1, .80, 5.6], .92)),
  sh('p241', det, cam([-1.35, 1.25, 2.75], [-3.6, .88, 1.2], .92)),
  sh('p242', det, near('teacher', { w: PI + .35, r: 1.5, h: .05, dy: -.14, f: .95 })),
  sh('p243', det, cam([.55, 1.75, 6.05], [-2.2, .85, 2.4], .92)),
  sh('p244', det, near('teacher', { w: PI + .95, r: 1.45, h: .02, dy: -.12, f: .98, push: .09 })),
  sh('p245', det, cam([-2.35, .98, 1.75], [-3.76, .80, 1.2], 1.0, { push: .12 })),
  sh('p246', det, near('teacher', { w: PI + .6, r: 1.65, h: .04, dy: -.16, f: .95 })),
  sh('p247', det, cam([-1.15, 1.35, .45], [-3.3, 1.0, 1.55], .86)),
  sh('p248', det, cam([1.15, 1.30, 3.0], [3.6, 1.05, 3.85], .90)),
  sh('p249', det, cam([.95, .95, 4.35], [3.0, .62, 3.72], .90)),
  sh('p250', det, cam([-2.1, 1.35, 4.55], [.45, .98, 4.85], .92)),
  sh('p251', det, near('hero', { w: -1.15, r: 1.4, h: .18, dy: -.10, f: .95 })),
  sh('p252', det, near('teacher', { w: PI + .48, r: 1.6, h: .05, dy: -.14, f: .96 })),
  sh('p253', det, cam([-.30, 1.25, 4.75], [-.75, .62, 3.35], .92, { push: .08 })),
  sh('p254', det, cam([-.62, 1.50, 3.50], [.02, .90, 5.0], .86)),
  own('p255', insert(det, DC, (c, u, X, t) => lunch2(c, t))),
  sh('p256', det, near('hero', { w: .80, r: 1.35, h: .16, dy: -.08, f: .98 })),
  own('p257', insert(det, DC, (c, u, X, t) => folder(c, t))),
  own('p258', insert(det, DC, (c, u, X, t) => test(c, t, { n: 1, at: 'p258+.55' }))),
  recall('p259', 'late', cam([.95, 1.35, 2.35], [-.75, .95, 3.75], .92), 'p259'),
  own('p260', insert(det, DC, (c, u, X, t) => test(c, t, { n: 1, at: 'p260', pass: 1, r: .03, q: ['2x + 3 = 11', 'x = 4', '5x = 20', 'x = 4'] }))),
  own('p261', insert(det, DC, (c, u, X, t) => test(c, t, { n: 2, at: 'p261+.7', r: .05, q: ['3x - 2 = 10', 'x = YES!!', '4x = 24', 'x = a pirate'] }))),
  recall('p262', 'late', cam([-2.0, 1.30, 4.3], [-.40, .92, 3.4], .92), 'p262'),
  own('p263', insert(det, DC, (c, u, X, t) => test(c, t, { n: 2, at: 'p263', pass: 1, r: -.03, q: ['3x - 2 = 10', 'x = 4', '4x = 24', 'x = 6'] }))),
  own('p264', insert(det, DC, (c, u, X, t) => pile(c, t))),
  own('p265', insert(det, DC, (c, u, X, t) => Z.slips(c, Math.min(11, 1 + Math.floor(Math.max(0, t - T('p265')) / .06)), t))),
  recall('p266', 'late', cam([-.95, 1.20, 4.85], [-.34, .90, 3.35], .84), 'p266'),
  sh('p267', det, near('hero', { w: -1.05, r: 1.35, h: .16, dy: -.08, f: 1.0, push: .09 })),
  recall('p268', 'late', cam([1.15, 1.25, 3.0], [-.40, .88, 3.55], .92), 'p268'),
], SOUND);
KEEP.pencilK = pencil;
