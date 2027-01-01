const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, PR, ST, K2, mk, C, MP, D, UP, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP, print, signB, prints, onStairs } = Z;
const KN = JSON.parse(require('fs').readFileSync(__dirname + '/../knocks.json', 'utf8')).filter(q => q.t.length === 1).map(q => q.t[0]);
const HP = [-.86, -.35], MD = [-.74, -.46], AWAY = [.10, .42], DR = [-1.5, -.52], LINE = [[.82, 2.9, UP - 1.7 * UP / 3.4], [.82, 1.2, UP], [-.15, .25, UP], [...MD, UP]];
const hit = t => KN.reduce((a, k) => a + Math.exp(-(((t - k) / .07) ** 2)), 0);
const mom = t => t < T('p423') ? path(t, 'p414-.1', LINE, { b: 'p415.e+.25' }) : t < T('p428.e') ? path(t, 'p423-.05', [[...MD, UP], [...AWAY, UP]], { b: 'p423.e+.55' }) : path(t, 'p428.e+.05', [[...AWAY, UP], [...MD, UP]], { b: 'p428.e+1.0' });
const land = scene({ sc: 'stairs', hour: t => t < T('p427') ? 'grey' : 'cold', things: t => [Z.frontIn(), Z.landDoor(t < T('p406') ? 1.3 : 0, { sign: t >= T('p406') }), ...onStairs, prints([[.82, 1.0], [-.25, .2], [-1.25, -.5]], 9, UP)],
  who: t => { if (t < T('p406')) return [who('hero', ...HP, { y: UP, at: step(t, [-.3, -2], 'p400', [-1.9, -.5], 'p402', [.9, 1.6], 'p405', [-1.9, -.5]), exp: step(t, 'stunned', 'p400', 'worried', 'p401', 'shocked', 'p402', 'sad', 'p405', 'scared'), take: t < T('p405') ? { s: 1, at: [64, -330], prop: signB } : undefined })];
    if (t < T('p414') - .1) return []; const m = mom(t), kk = up(t, 'p428.e+1.05', .4); return [goer('mom', m, { y: UP, at: t >= T('p423') && t < T('p427+2.2') ? [1.6, 2.6] : t < T('p428.e') && t >= T('p427') ? [-1.5, -.5] : DR, go: { exp: step(t, 'worried', 'p423', 'sad', 'p428', 'brave') }, exp: step(t, 'worried', 'p419', 'thinking', 'p421', 'sad', 'p427', 'sad', 'p427+2.2', 'fret', 'p428', 'brave', 'p428.e+1', 'fret'), body: .7, hold: kk > 0 ? { p: [-1.33 - .11 * hit(t), UP + 1.12, -.55], k: kk, hand: 'fist', free: 1 } : undefined })]; } });
const R1 = [1.30, 1.22], EAR = [2.18, 1.08], LATE = [2.02, 1.05], OPEN = 'p431+1.15', op = t => 1.3 * up(t, OPEN, .8);
const sdw = t => up(t, 'p416+.1', .6) * (1 - up(t, 'p423+.1', 1.0)) + up(t, 'p428.e+.7', .5), sdx = t => t < T('p420') ? .45 * (1 - up(t, 'p416+.1', .9)) : t < T('p427') ? -.45 * up(t, 'p423+.1', 1.1) : -.45 * (1 - up(t, 'p428.e+.6', .6));
const room = scene({ sc: 'room', hour: t => ['gold', [2.62, 1.05, 1.0], up(t, OPEN, 1.0)], things: t => [PR.curtains(t), ...Z.roomDoor(t < T('p407') ? 1.25 * (1 - up(t, 'p406+1.25', .6)) : op(t)), PR.messy(), t < T(OPEN) && t > T('p407') && Z.underDoor(Math.min(1, sdw(t)), sdx(t))],
  who: t => { const p = t < T('p410') ? path(t, 'p406-.15', [[3.25, 1.0], [2.3, 1.02], R1], { b: 'p406+1.35' }) : t < T('p413') ? path(t, 'p410-.05', [R1, EAR], { b: 'p410+.75' }) : t < T('p424') ? path(t, 'p413', [EAR, R1], { b: 'p413+.8' }) : path(t, 'p424-.1', [R1, LATE], { b: 'p424+.5' }), grab = up(t, 'p431+.35', .4), bang = on(t, 'p424+.5', 'p427') ? 1 : 0, out = [];
    out.push(goer('hero', p, { at: t < T('p407') ? [2.6, 1.0] : step(t, [2.6, 1.0], 'p407+.5', [-.5, .8], 'p409', [2.6, 1.0]), exp: step(t, 'scared', 'p408', 'worried', 'p410', 'shock', 'p411', 'thinking', 'p412', 'shock', 'p414', 'worried', 'p416', 'shocked', 'p418', 'fret', 'p423', 'panic', 'p424', 'panic', 'p425', 'tears', 'p426', 'screaming', 'p427', 'tears', 'p428', 'shock', 'p429', 'tears', 'p430', 'relief', 'p431', 'determined'), go: { exp: step(t, 'scared', 'p410', 'shock', 'p424', 'panic') },
      hold: grab > 0 ? { p: [2.50 + (t > T(OPEN) ? .35 * up(t, OPEN, .8) : 0), .98, .68], k: grab * (1 - io((t - T(OPEN) - .25) / .3)), hand: 'grip', free: 1 } : bang ? [{ p: [2.50, .80 + .05 * Math.sin(t * 19), .78], arm: 'armR', hand: 'fist', free: 1, k: up(t, 'p424+.5', .2) * (1 - up(t, 'p426.e', .3)) }] : undefined, pose: t => on(t, 'p411', 'p413') ? { tilt: .16 } : {} }));
    if (t > T('p431')) out.push(who('mom', 3.42, 1.0, { at: LATE, exp: 'shock', body: .7 })); return out; } });
const digi = (c, t, txt) => { const b = Math.floor(t * 2) % 2; c.save(); c.translate(W / 2, H / 2 + 10); c.shadowColor = 'rgba(4,8,30,.55)'; c.shadowBlur = 60; c.shadowOffsetY = 30; Z.box(c, -620, -300, 1240, 600, 90, '#c2382c', 12); c.shadowColor = 'transparent'; Z.box(c, -540, -220, 1080, 440, 44, '#240e14', 10); c.shadowColor = '#ff5a3c'; c.shadowBlur = 46; const [h, m] = txt.split(':'); Z.txt(c, h, -235, 14, 330, '#ff6a48'); Z.txt(c, m, 250, 14, 330, '#ff6a48'); if (b || 1) { c.globalAlpha = b ? 1 : .25; Z.ell(c, 8, -62, 24, 24, '#ff6a48', 0); Z.ell(c, 8, 62, 24, 24, '#ff6a48', 0); } c.restore(); for (const q of [-1, 1]) Z.box(c, W / 2 + q * 440 - 60, H / 2 + 306, 120, 40, 14, '#7e1f18', 8); c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(W / 2 - 520, H / 2 - 190); c.lineTo(W / 2 - 60, H / 2 - 190); c.lineTo(W / 2 - 260, H / 2 + 210); c.lineTo(W / 2 - 520, H / 2 + 210); c.closePath(); c.fill(); };
const hangIt = (c, u, X, t) => { const k = up(t, 'p405+.35', .55), sw = .10 * Math.exp(-Math.max(0, t - T('p405+.9')) * 2.2) * Math.sin((t - T('p405+.9')) * 9) * (k >= 1 ? 1 : 0), kx = W / 2 + 40, ky = 300; c.fillStyle = '#e9e6ee'; c.fillRect(0, 0, W, H); Z.box(c, 150, -220, 560, 700, 10, '#dcd8e4', 6); Z.box(c, 150, 620, 560, 800, 10, '#dcd8e4', 6); Z.box(c, 1290, -220, 480, 700, 10, '#dcd8e4', 6); Z.box(c, 1290, 620, 480, 800, 10, '#dcd8e4', 6); Z.ell(c, kx, ky, 112, 112, '#c08a34', 10); c.save(); c.translate(kx, ky + lerp(-560, 12, k)); c.rotate(sw + .10 * (1 - k)); c.scale(1.55, 1.55); c.shadowColor = 'rgba(20,10,40,.4)'; c.shadowBlur = 34; c.shadowOffsetY = 16; c.translate(-200, -128); K2.hanger(c, 0); c.restore(); Z.ell(c, kx, ky, 78, 78, '#eab64e', 10); Z.ell(c, kx - 24, ky - 28, 22, 16, '#ffe6a8', 0); fill(c, '#c3cfe8', 'multiply'); vig(c, .42, '10,16,50'); };
const SOUND = `
p398 music tense
p405 .85 impactWood_light_001 .6
p406 .05 footstep_wood_001 .6, .5 footstep_wood_002 .6, 1.75 151-door-close .9
p407 music none
p407 .05 clock_tick-3 .7
p409 .05 clock_tick-3 .7
p410 .1 creak2 .7
p413 .05 clock_tick-3 .7
p414 music tense
p414 .05 footstep_wood_000 .6, .45 footstep_wood_001 .6, .85 footstep_wood_002 .6, 1.25 footstep_wood_003 .6, 1.65 footstep_wood_004 .6, 2.05 footstep_wood_000 .6
p418 .1 heartbeat-1 .6
p422 .05 clock_tick-3 .7
p423 .2 footstep_wood_001 .5, .75 footstep_wood_002 .5
p424 .5 impactWood_light_002 .6
p425 .2 impactWood_light_003 .6
p427 music none
p431 .5 metal-1 .2, 1.1 doorOpen_2 .8
`;
const NB = cam([.4, 1.2, 2.3], [-2.4, 1.0, 3.9], .9, { push: 0 }), at = s => 'p427+' + (s - T('p427') - .07).toFixed(3);
module.exports = film(10, [
  sh('p398', land, near('hero', { w: 1.30, r: 1.35, h: .03, dy: -.10, f: .96 })),
  recall('p399', 'land1', cam([.35, UP + 1.25, .85], [-1.15, UP + 1.02, -.55], .98), 'p23'),
  sh('p400', land, cam([.62, UP + 1.30, -1.95], [-1.45, UP + .90, -.45], .84, { push: .09 })),
  sh('p401', land, cam([.55, UP + 1.25, .72], [-1.25, UP + .85, -.50], .95)),
  sh('p402', land, near('hero', { w: 1.05, r: 1.35, h: .03, dy: -.10, f: .98 })),
  sh('p404', KEEP.morn, cam([.95, 1.45, .25], [-.45, .95, 2.05], .88)),
  own('p405', (c, u, X) => hangIt(c, u, X, X.t)), sh('p405+1.25', land, near('hero', { w: PI - .55, r: 1.3, h: .02, dy: -.08, f: 1.0, push: .08 })),
  sh('p406', room, cam([-.55, 1.30, 2.60], [2.1, .85, 1.0], .88)),
  own('p407', insert(room, NB, (c, u, X, t) => digi(c, t, '10:56'))),
  sh('p408', room, near('hero', { w: -.75, r: 1.6, h: .05, dy: -.12, f: .95 })),
  own('p409', insert(room, NB, (c, u, X, t) => digi(c, t, '10:57'))),
  sh('p410', room, cam([.35, 1.10, .28], [2.25, .80, 1.15], .90)),
  sh('p411', room, near('hero', { w: .25, r: 1.12, h: .02, dy: -.07, f: .92, push: .1 })),
  own('p413', insert(room, NB, (c, u, X, t) => digi(c, t, '10:58'))),
  sh('p414', land, cam([.45, UP + 1.50, -.85], [.84, UP + .12, 2.35], .86)),
  sh('p415', land, cam([-1.30, UP + 1.0, .95], [.05, UP + .80, .35], .66)),
  sh('p416', room, cam([1.72, .36, 1.68], [2.55, .12, .96], .78, { push: .05 })),
  recall('p417', 'fri', cam([1.66, .40, 1.74], [2.55, .14, .98], .78), 'p50+.3'),
  sh('p418', room, cam([2.36, .92, 1.92], [1.30, .78, 1.20], .92, { push: .10 })),
  sh('p419', land, cam([-.28, UP + 1.25, -1.98], [-.98, UP + .98, -.56], .92)),
  own('p420', insert(land, cam([.5, UP + 1.3, .5], [1.6, UP + 1.2, 2.6], .9, { push: 0 }), (c, u, X, t) => print(c, u, X, t, { side: 0, z: 2.1, y: 340 }))),
  recall('p421', 'room2', cam([1.55, .52, 1.95], [2.55, .16, .95], .80), 'p54-.05'),
  own('p422', insert(room, NB, (c, u, X, t) => digi(c, t, '10:59'))),
  sh('p423', room, cam([1.70, .36, 1.72], [2.55, .10, .90], .74)),
  sh('p424', room, cam([.75, 1.05, .35], [2.15, .78, 1.05], .92)),
  sh('p425', room, near('hero', { w: .32, r: 1.20, h: .02, dy: -.07, f: .98 })),
  sh('p426', room, cam([2.12, 1.10, .12], [2.02, .80, 1.05], .78, { push: .06 })),
  sh('p427', land, cam([.95, UP + 1.35, -2.45], [-.55, UP + .82, -.05], .84, { push: .07 })),
  sh('p427+2.15', land, near('mom', { w: PI + .35, r: 1.55, h: .02, dy: -.10, f: .96 })),
  sh('p428.e+.10', land, cam([-.45, UP + 1.25, -1.88], [-1.02, UP + 1.04, -.52], .92, { push: .07 })),
  sh(at(KN[0] + .85), room, near('hero', { w: .25, r: 1.10, h: .02, dy: -.08, f: .90, push: .1 })),
  sh(at(KN[1] + .85), room, cam([-.35, 1.10, 1.95], [2.35, .78, 1.02], .98, { push: .12 })),
  sh('p429', room, near('hero', { w: .30, r: 1.30, h: .02, dy: -.07, f: 1.0, push: .1 })),
  sh('p431', room, cam([.55, 1.15, .32], [2.45, .88, 1.0], .90, { push: .05 })),
  sh('p431+1.1', room, cam([-.85, 1.25, 2.25], [2.55, .95, 1.0], .92, { push: .12 })),
], SOUND);
Object.assign(KEEP, { land10: land, room10: room }); Object.assign(Z, { R10: { LATE, MD, op, digi, hit } });
