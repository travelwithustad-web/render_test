const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, KI, PR, S2, K2, mk, C, MP, POSE, D, UP, TB, SEAT, AT, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP, PK, tapes, CEIL, plate3, blanket, prints, print, signB, bag } = Z;
const MS = [SEAT.mom[0], SEAT.mom[1]], HS = [SEAT.dad[0], SEAT.dad[1]], DOWN = t => up(t, 'p359+.2', 1.0);
const mid = scene({ sc: 'supper2', hour: 'mid', lamp: Z.MIDL, dust: 0, shaft: 0, things: t => [Z.nightOut(), Z.chairs(), Z.clock(12, 3), PK, tapes(8, 1), CEIL, plate3(...AT.moro, 1)],
  who: t => { const k = DOWN(t); return [who('mom', ...MS, { sit: 1, at: step(t, AT.moro, 'p359', [-.3, .9]), exp: step(t, 'sad', 'p357', 'tears', 'p358.e', 'sad', 'p359+.1', 'sleeping'), pose: { pitch: .08 + .40 * k, tilt: -.26 * k, prop: blanket(1) } }), who('hero', ...HS, { sit: 1, y: .05, at: step(t, [HS[0], .8], 'p356', MS, 'p358', [-.4, .6], 'p359', [-.1, .9]), exp: step(t, 'sad', 'p356', 'soft', 'p357', 'sad', 'p358', 'tears', 'p359+.7', 'sleeping'), pose: { pitch: .34 * k, tilt: .28 * k } })]; } });
const swim = (c, t) => flat(c, 1500, 880, (c, w, h) => { const s = t - T('p356'); c.fillStyle = '#bfe2f6'; c.fillRect(14, 14, w - 28, 400); Z.ell(c, 190, 150, 74, 74, '#ffd257', 8); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; Z.line(c, [[190 + 96 * Math.cos(a), 150 + 96 * Math.sin(a)], [190 + 134 * Math.cos(a), 150 + 134 * Math.sin(a)]], 9, '#f2b92e'); } for (const [x, q] of [[14, 250], [w - 264, 250]]) { c.fillStyle = '#86b84a'; c.fillRect(x, 400, q, h - 414); }
  c.fillStyle = '#4f9ad6'; c.fillRect(264, 414, w - 528, h - 428); for (let j = 0; j < 4; j++) Z.line(c, [...Array(25)].map((_, i) => [272 + i * 40, 556 + j * 84 + 15 * Math.sin(i * 1.3 + s * 3 + j)]), 9, '#d8eefb');
  c.lineWidth = 46; c.strokeStyle = INK; c.beginPath(); c.moveTo(220, 420); c.quadraticCurveTo(w / 2, 230, w - 220, 420); c.stroke(); c.lineWidth = 32; c.strokeStyle = '#a8683a'; c.stroke(); for (let i = 0; i < 7; i++) { const k = (i + .5) / 7, x = lerp(270, w - 270, k), y = 420 - 380 * k * (1 - k), f = 1 + .18 * Math.sin(s * 12 + i * 2); for (const [a, col] of [[1, '#e2442f'], [.62, '#ffb52e'], [.30, '#fff3a8']]) { c.beginPath(); c.moveTo(x - 50 * a, y); c.quadraticCurveTo(x - 58 * a, y - 84 * a * f, x + 8 * Math.sin(s * 9 + i), y - 172 * a * f); c.quadraticCurveTo(x + 58 * a, y - 84 * a * f, x + 50 * a, y); c.closePath(); c.fillStyle = col; c.fill(); } }
  const mx = lerp(430, 980, clamp(s / 3.5)), my = 604 + 12 * Math.sin(s * 5); Z.line(c, [[mx - 160, my + 34], [mx - 34, my + 20]], 46, '#16907a'); Z.line(c, [[mx + 10, my + 20], [mx + 86, my - 40 + 60 * Math.sin(s * 7)]], 24, '#16907a'); Z.ell(c, mx - 6, my - 8, 70, 68, '#a8452a', 8); Z.ell(c, mx + 12, my - 2, 48, 50, '#ffffff', 6); for (const q of [-1, 1]) Z.ell(c, mx + 20 + q * 16, my - 8, 6, 9, INK, 0); Z.line(c, [[mx + 2, my + 18], [mx + 20, my + 27], [mx + 38, my + 18]], 6, INK);
  const hx = w - 140; Z.box(c, hx - 40, 420, 80, 92, 18, '#ff7a00', 7); Z.ell(c, hx, 362, 62, 62, '#ffffff', 8); for (const q of [-1, 1]) Z.ell(c, hx - 14 + q * 17, 356, 6, 9, INK, 0); Z.line(c, [[hx - 32, 390], [hx - 14, 380], [hx + 4, 390]], 6, INK); Z.ell(c, hx, 300, 14, 12, '#4a2413', 5); }, { bg: '#fffdf6', r: -.02, s: 1.06 });
const MB = [.36, 2.66], HX = [-1.92, 1.62], H2 = [.98, 2.58], MQ = [-1.60, 1.38], H3 = [-2.28, 1.92], FP = AT.moro, DN = [-2.85, 1.15];
const fallF = t => { const q = t - T('p379+.45'); if (q < 0 || q > 1.9) return null; return mk(m => { for (let i = 0; i < 16; i++) { const a = q - i * .07; if (a < 0 || a > .34) continue; m.at(FP[0] - .06 + .10 * hash(i), TB.y + .30 - 2.6 * a * a, FP[1] - .03 + .06 * hash(i * 3), [hash(i) * 3, i, 0], m => m.box(-.006, -.035, -.006, .006, .035, .006, { col: '#f7c03c', noLm: 1 }, .001)); } }); };
const nF = t => t < T('p379+.6') ? 0 : Math.round(18 * clamp((t - T('p379+.6')) / 1.2)) - (t > T('p381+.3') ? 3 : 0);
const fork = (x, z, r) => mk(m => m.at(x, TB.y + .008, z, r, m => { const S1 = { col: '#c3cad4', noLm: 1 }; m.box(-.007, 0, -.09, .007, .005, .03, S1, .002); m.box(-.019, 0, .03, .019, .005, .05, S1, .002); for (const q of [-.016, -.005, .006]) m.box(q, 0, .05, q + .008, .005, .09, S1, .001); }));
const morn = scene({ sc: 'supper2', things: t => { const n = Math.floor(clamp((t - T('p365')) / 1.2) * 4 + (t > T('p365') ? .99 : 0)); return [Z.chairs(), Z.clock(10, (t < T('p398') ? 50 : 55) + (t % 60) / 60, t % 60), PK, tapes(8, 1), CEIL, ...['moro', 'lily', 'dad', 'mom'].slice(0, t < T('p365') ? 0 : Math.min(4, n)).map(k => plate3(...AT[k], 0)), t > T('p365') && fork(FP[0] - .17, FP[1], .5 * (1 - up(t, 'p376+.5', .6))), fallF(t), nF(t) > 0 && S2.pile(FP[0], TB.y + .012, FP[1], nF(t))]; },
  who: t => { if (t >= T('p398')) return [who('mom', ...MB, { at: [MQ[0], 1.5], exp: 'fret' }), who('marcus', ...MQ, { at: [-.75, 1.30], exp: 'thinking', pose: { pitch: .12 } })]; const slp = t < T('p360+1.3'), w = t < T('p364'), side = on(t, 'p370', 'p377'), M = t >= T('p378'), out = [], go = t >= T('p385');
    if (!go || t < T('p386')) out.push(w ? who('hero', ...HS, { sit: 1, y: .05, at: step(t, [-.1, .9], 'p361', [HS[0], .6], 'p362', [KI.CLOCK.x, 3], 'p363', [HS[0], .6]), exp: slp ? 'sleeping' : step(t, 'neutral', 'p363', 'scared'), pose: { pitch: .34 * (1 - up(t, 'p360+1.3', .5)), tilt: .28 * (1 - up(t, 'p360+1.3', .5)) } })
      : goer('hero', go ? path(t, 'p385-.1', [H3, DN], { v: 1.3 }) : { x: (side ? H2 : M ? H3 : HX)[0], z: (side ? H2 : M ? H3 : HX)[1], done: 1 }, { at: step(t, MB, 'p366', [-1.4, .2], 'p368', [TB.x, TB.z], 'p370', MB, 'p372', MB, 'p377', [-3, 1.2], 'p378', MQ, 'p381', FP, 'p383', MQ), exp: step(t, 'worried', 'p366', 'thinking', 'p367', 'determined', 'p368', 'shock', 'p369', 'sad', 'p372', 'soft', 'p375', 'tears', 'p376', 'brave', 'p377', 'shock', 'p378+1', 'smile', 'p381', 'calm', 'p383', 'brave', 'p385', 'sad'), go: { exp: 'sad' }, take: on(t, 'p382', 'p383') ? { s: 1, at: [60, lerp(-360, -460, Math.abs(Math.sin(t * 4)))], prop: Z.fry } : undefined }));
    if (t < T('p364')) { /* she has got up already */ } else { const kf = up(t, 'p376+.2', .4) * (1 - up(t, 'p376.e', .2)); out.push(who('mom', ...(on(t, 'p376', 'p377') ? [-1.22, 2.68] : MB), { at: step(t, [-.5, 1.6], 'p376', FP, 'p377', [-3, 1.3], 'p378+1', MQ, 'p384', MQ), exp: step(t, 'brave', 'p370', 'soft', 'p373', 'brave', 'p375.e', 'sad', 'p376', 'brave', 'p377', 'shock', 'p378+1', 'soft', 'p384', 'fret'), take: on(t, 'p364', 'p365+1.1') ? { s: -1, at: [-64, -350], hand: 'flat', prop: c => { for (let i = 0; i < 4; i++) Z.ell(c, 44, -12 - i * 12, 74, 17, '#ffffff', 5); } } : undefined, hold: kf > 0 ? { p: [FP[0] - .15, TB.y + .03, FP[1] + .02], k: kf, hand: 'pinch', free: 1 } : undefined })); }
    if (M) { const p = path(t, 'p378+1.25', [[-3.35, 1.18], MQ], { b: 'p378+2.75' }), pr = up(t, 'p379+.1', .35) * (1 - up(t, 'p379.e-.2', .4)); out.push(goer('marcus', p, { carry: 1, at: step(t, MB, 'p379', [-.6, 1.3], 'p380', [MB[0], 2.2], 'p381', [-.75, 1.20], 'p384', [-.75, 1.30]), exp: step(t, 'brave', 'p379', 'soft', 'p380', 'brave', 'p383', 'neutral', 'p384', 'stunned'), go: { exp: 'brave' }, take: t < T('p384') ? { s: 1, at: [lerp(76, 150, pr), lerp(-320, -500, pr)], hand: 'grip', prop: (c, s) => { c.rotate(1.9 * pr); bag()(c, s); } } : undefined, pose: t => ({ pitch: t >= T('p384') ? .16 : 0 }) })); }
    return out; } });
const four = (c, t) => { c.fillStyle = '#f4f8f6'; c.fillRect(0, 0, W, H); const s = 120; for (let i = 0; i < 17; i++) for (let j = 0; j < 10; j++) { const a = i % 2, b = j % 2; if (a || b) { c.fillStyle = a && b ? '#7f9fb0' : '#b6cad2'; c.fillRect(i * s - 40, j * s - 30, s, s); } } [[.17, .52], [.39, .52], [.61, .52], [.83, .52]].forEach(([x, y], i) => { const k = up(t, 'p368+' + (.05 + i * .24).toFixed(2), .16); c.save(); c.translate(W * x, H * y); const q = 1 + .10 * Math.sin(k * PI); c.scale(q, q); c.shadowColor = 'rgba(20,30,60,.35)'; c.shadowBlur = 30; Z.ell(c, 0, 0, 172, 172, '#ffffff', 8); c.shadowColor = 'transparent'; Z.ell(c, 0, 0, 132, 132, '#ffffff', 0); c.lineWidth = 10; c.strokeStyle = '#4f8fd0'; c.beginPath(); c.arc(0, 0, 146, 0, 7); c.stroke(); if (k > .5) Z.txt(c, String(i + 1), 0, 8, 150, '#27468a'); c.restore(); }); vig(c, .28, '20,30,50'); };
const ST14 = [...Array(13)].map((_, i) => [(i % 2 ? .98 : .70), 1.2 + (i + .5) * 3.4 / 14, PI, i % 2 ? 1 : -1, UP - (i + 1) * UP / 14 + .012]), onStairs = [K2.mudPrints(ST14), mk(m => { for (const [x, z, , , y] of ST14) { const Y = { col: '#f6c932', noLm: 1, noShadow: 1 }, a = .13, b = .095, w = .02; for (const [p, q, r, s] of [[-a, -b, a, -b + w], [-a, b - w, a, b], [-a, -b, -a + w, b], [a - w, -b, a, b]]) m.box(x + p, y + .002, z + q, x + r, y + .006, z + s, Y, 0); } })];
const upL = [[.82, 4.95, 0], [.82, 4.55, .1], [.82, 1.2, UP], [-.35, .15, UP], [-.86, -.35, UP]];
const stairs = scene({ sc: 'stairs', hour: t => t < T('p398') ? 'grey' : 'grey', things: t => [Z.frontIn(), Z.landDoor(1.3, { sign: t < T('p390') }), ...onStairs, prints([[.82, 1.0], [-.25, .2], [-1.25, -.5]], 9, UP)], who: t => [goer('hero', path(t, 'p387-.2', upL, { b: 'p388+.2' }), { at: step(t, [-1.7, -.5], 'p390', [-.6, -2]), exp: step(t, 'sad', 'p391', 'tears', 'p392', 'brave', 'p393', 'shock', 'p396', 'stunned'), go: { exp: 'sad' }, take: t >= T('p390') ? { s: 1, at: [64, -350], prop: signB } : undefined })] });
const drop = (c, u, X, t, o = {}) => { const f = up(t, 'p391+.55', .01), q = clamp((t - T('p391+.25')) / .32), pe = on(t, 'p393', 'p394') ? .30 * up(t, 'p393+.2', 1.0) : t >= T('p396') ? lerp(.3, 1, up(t, 'p396', .85)) : 0; print(c, u, X, t, { side: 1, z: o.z || 2.9, y: o.y || 590, peel: pe }); const wx = W / 2 + 60, wy = H / 2 + 20; if (q > 0 && q < 1) { const y = lerp(-80, wy, q * q); c.save(); c.translate(wx, y); c.beginPath(); c.moveTo(0, -64); c.bezierCurveTo(14, -22, 38, -4, 38, 24); c.arc(0, 24, 38, 0, PI); c.bezierCurveTo(-38, -4, -14, -22, 0, -64); c.closePath(); c.fillStyle = '#bfe6fb'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#3f86b8'; c.stroke(); c.restore(); } if (f > 0 && t < T('p396')) { const s = up(t, 'p391+.57', .2); Z.ell(c, wx, wy, 92 * s, 60 * s, 'rgba(150,96,10,.34)', 0); if (t < T('p391+1.1')) for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + .3, r = 70 + 210 * clamp((t - T('p391+.57')) / .4); Z.ell(c, wx + r * Math.cos(a), wy + r * .6 * Math.sin(a), 13, 13, '#bfe6fb', 4); } } };
Object.assign(KEEP, { morn, mid9: mid }); Object.assign(Z, { onStairs, MORN: { MB, MQ, FP, HX }, nF, fork });
const SOUND = `
p355 .2 166-pencil-write .5
p354 music sad
p356 .2 crickets-1 .2
p359 .9 heartbeat-1 .35
p360 music calm
p360 .2 bird-1 .6
p362 .1 clock_tick-3 .7, 1.1 clock_tick-3 .7
p363 music tense
p365 .1 dishes-4 .5, .6 dishes-2 .4
p368 music sad
p376 .5 porcelain-3 .3
p377 0 doorbell-1 .8
p378 music calm
p379 .5 paper-2 .6
p381 .3 eat-4 .4
p384 music sad
p387 .1 footstep_wood_000 .5, .7 footstep_wood_001 .5, 1.3 footstep_wood_002 .5, 1.9 footstep_wood_003 .5, 2.5 footstep_wood_004 .5
p391 .55 props-splash .15
p391 music none
p394 .1 eat-4 .3
p396 .1 163-paper-tear .6
p396 music calm
`;
const SB = cam([-.30, UP + 1.25, .15], [1.45, UP + 1.15, 2.4], .9, { push: 0 }), MBK = cam([1.45, 1.6, 2.0], [2.7, 2.1, 4.5], .9, { push: 0 });
module.exports = film(9, [
  sh('p354', mid, cam([-1.05, 1.35, .25], [.20, .96, 2.3], .92)),
  own('p355', insert(mid, MBK, (c, u, X, t) => Z.handShot(c, t, [13, 11]))),
  own('p356', insert(mid, MBK, (c, u, X, t) => swim(c, t))),
  sh('p357', mid, near('mom', { w: PI + .55, r: 1.4, h: .03, dy: -.10, f: .98, push: .08 })),
  sh('p358', mid, near('hero', { w: PI + .15, r: 1.45, h: .10, dy: -.04, f: .98, push: .08 })),
  sh('p359', mid, cam([-.55, 1.30, .55], [.22, .95, 2.35], .98, { push: .09 })),
  sh('p360', morn, cam([1.6, .62, .15], [-.35, .28, 2.3], .84)),
  sh('p360+1.35', morn, near('hero', { w: PI + .25, r: 1.45, h: .12, dy: -.03, f: .98 })),
  own('p361', insert(morn, MBK, (c, u, X, t) => Z.handShot(c, t, 11))),
  sh('p362', morn, cam([1.35, 1.75, 2.35], [KI.CLOCK.x, KI.CLOCK.y, KI.CLOCK.z], 1.05, { push: .12 })),
  sh('p363', morn, near('hero', { w: PI - .35, r: 1.4, h: .10, dy: -.03, f: .98 })),
  sh('p364', morn, near('mom', { w: PI + .25, r: 1.75, h: .03, dy: -.14, f: .96 })),
  sh('p365', morn, cam([-1.05, 1.55, .0], [-.40, .92, 2.25], .88)),
  sh('p366', morn, near('hero', { w: PI + .15, r: 1.35, h: .03, dy: -.10, f: .96 })),
  sh('p367', morn, near('hero', { w: PI - .65, r: 1.2, h: .02, dy: -.06, f: 1.0, push: .1 })),
  own('p368', insert(morn, MBK, (c, u, X, t) => four(c, t), 0)),
  sh('p370', morn, cam([.30, 1.30, .70], [.66, 1.0, 2.62], .95)),
  sh('p371', morn, near('mom', { w: PI - .5, r: 1.5, h: .03, dy: -.10, f: .98 })),
  sh('p372', morn, cam([-.10, 1.35, .70], [.72, .96, 2.62], .96)),
  sh('p374', morn, cam([.55, 1.20, .95], [.70, 1.0, 2.62], 1.05)),
  sh('p375', morn, cam([1.30, 1.05, 1.42], [.88, .90, 2.60], .92, { push: .09 })),
  sh('p376', morn, cam([-.35, 1.45, 1.0], [-1.10, .92, 2.3], .95)),
  sh('p377', morn, near('mom', { w: PI + .7, r: 1.6, h: .03, dy: -.14, f: .95 })),
  sh('p378', require('../links').LINK.bell, cam([.95, 1.45, -2.65], [2.02, 1.08, -.85], .94)),
  sh('p378+1.4', morn, cam([-1.90, 1.50, -.70], [-1.75, .85, 1.60], .88)),
  sh('p379', morn, cam([-.95, 1.42, -.05], [-1.50, .88, 1.70], .92)),
  sh('p380', morn, near('marcus', { w: PI + .10, r: 1.45, h: .03, dx: -.12, dy: -.12, f: .94 })),
  own('p381', insert(morn, MBK, (c, u, X, t) => Z.friesIn(c, 3, t))),
  sh('p382', morn, cam([-1.55, 1.25, .55], [-1.95, .84, 1.85], .92)),
  sh('p383', morn, cam([-2.35, 1.20, -.10], [-1.98, .86, 1.60], .94)),
  sh('p384', morn, near('marcus', { w: PI + .3, r: 1.3, h: .03, dy: -.10, f: .98, push: .09 })),
  sh('p385', morn, cam([.55, 1.35, .20], [-1.75, .86, 1.45], .88)),
  sh('p386', morn, cam([-1.0, 1.60, -.20], [-.55, .92, 2.2], .86)),
  sh('p387', stairs, cam([-.95, 1.35, 6.05], [.72, 1.25, 3.2], .86)),
  sh('p387+1.75', stairs, cam([.78, UP + 1.15, -1.55], [.72, UP + .15, 1.7], .86)),
  sh('p388', stairs, cam([1.15, UP + 1.25, .55], [-1.25, UP + .85, -.55], .88)),
  sh('p389', stairs, cam([-.55, UP + 1.15, -1.75], [-1.62, UP + .90, -.50], 1.0, { push: .08 })),
  own('p390', insert(stairs, SB, (c, u, X, t) => print(c, u, X, t, { side: 1, z: 2.6, y: 360 }))),
  own('p391', insert(stairs, SB, drop)),
  sh('p392', stairs, near('hero', { w: PI + .55, r: 1.35, h: .03, dy: -.10, f: .98 })),
  own('p393', insert(stairs, SB, drop)),
  recall('p394', 'room5', cam([-.55, .88, .75], [.34, .56, 1.75], 1.0), 'p209+.1'),
  recall('p395', 'room5', cam([1.25, .95, .55], [.32, .52, 1.75], .95), 'p210+.1'),
  own('p396', insert(stairs, SB, drop)),
  own('p397', insert(stairs, SB, (c, u, X, t) => print(c, u, X, t, { side: 1, z: 3.3, y: 585, peel: 1 }))),
], SOUND);
