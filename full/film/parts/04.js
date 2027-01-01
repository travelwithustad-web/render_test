const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, KI, PR, ST, K2, mk, C, MP, D, POSE, UP, TB, SEAT, AT, W, H, PI, lerp, clamp, io, hash, vig, fill, glow, font, INK, SCALE } = Z;
const LAMP = [TB.x, 1.75, TB.z], dim = c => { fill(c, '#dcd6ea', 'multiply'); vig(c, .42, '8,8,44'); }, supperHour = (c, K) => { dim(c); glow(c, K, LAMP, 1.9, '255,190,110', .24); };
Z.HOUR.supper = supperHour;
const ME = [SEAT.moro[0], SEAT.moro[1]], MC = [1.05, 1.75], NOTE = ['I AM', 'RIGHT HERE'];
const sheet = (x, y, z, ry, o = {}) => mk(m => m.at(x, y, z, [o.rx || 0, ry, o.rz || 0], m => m.quad([.13, -.17, 0], [-.26, 0, 0], [0, .34, 0], { tex: o.blank ? 'pageB' : 'pageN', noLm: 1, two: 1 }, [0, 0, 1, 1])));
Q.tex('pageN', 256, 256, c => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#b9c8e6'; for (let i = 1; i < 8; i++) c.fillRect(0, i * 32, 256, 2); Z.txt(c, NOTE[0], 128, 92, 70, '#22283a'); Z.txt(c, NOTE[1], 128, 166, 44, '#22283a'); });
Q.tex('pageB', 256, 256, c => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#b9c8e6'; for (let i = 1; i < 8; i++) c.fillRect(0, i * 32, 256, 2); });
const paperH = (txtOn) => (c, s) => { c.save(); c.translate(-s * 40, -70); Z.box(c, -72, -92, 144, 184, 3, '#fffdf4', 6); if (txtOn) { Z.txt(c, 'I AM', 0, -28, 42, '#22283a'); Z.txt(c, 'RIGHT HERE', 0, 22, 24, '#22283a'); } else { c.fillStyle = '#b9c8e6'; for (let i = 0; i < 5; i++) c.fillRect(-58, -60 + i * 30, 116, 3); } c.restore(); };
const WORM = [-.75, 1.05], worm = (c, s, M, t) => { const a = Math.sin(t * 7), q = { ...M, t, yaw: 0, bodyYaw: 0, pitch: -.15 + .25 * a, armL: { hand: [-150, -420 - 40 * a], bend: 1 }, armR: { hand: [150, -420 + 30 * a], bend: -1 } }; c.save(); c.translate(-330, -200 - 46 * Math.max(0, a)); c.rotate(PI / 2 - .20 * Math.max(0, a)); C.figure(c, 'hero', q, s); c.restore(); };
const diner = scene({ sc: 'supper2', hour: 'supper', dust: 0, shaft: 0, things: t => [Z.nightOut(), Z.chairs(t > T('p144') ? { mom: [.18, -.25] } : {}), Z.plates({ moro: 1, lily: 0, dad: 0, mom: 0 }), Z.glasses(), Z.clock(8, 2 + (t - T('p140')) / 6, t % 60)],
  who: t => { const ph = t >= T('p144') - .05, note = t > T('p151.e') + .1, w = on(t, 'p157-.1', 'p160'), mp = on(t, 'p157.e-.1', 'p160') ? path(t, 'p158-.1', [[1.35, 1.2], [-1.9, 1.02]], { v: 1.45 }) : { x: MC[0], z: MC[1], done: 1 }, MH = [1.02 - .50, MC[1] - .30];
    const hero = !ph ? who('hero', ...ME, { at: [0, 2.05], sit: 1, y: .05, exp: step(t, 'neutral', 'p143+1.1', 'worried'), alpha: t < T('p141') ? 1 : t < T('p143') + 1.25 ? 0 : up(t, 'p143+1.25', .5) })
      : w ? who('hero', ...WORM, { dir: PI, exp: step(t, 'determined', 'p159', 'sad'), draw: t < T('p159') ? (c, s, M) => worm(c, s, M, t) : undefined, pose: t >= T('p159') ? MP.sitCross() : {}, o: { shadow: 0 } })
      : who('hero', ...(note ? MH : [.15, 1.25]), { at: step(t, [-.2, -1], 'p146', [MC[0], MC[1]], 'p155', [MC[0], MC[1]], 'p160', [MC[0], MC[1]]), exp: step(t, 'sideeye', 'p146', 'smirk', 'p147', 'smile', 'p149+.3', 'shock', 'p150', 'determined', 'p152', 'smile', 'p154', 'worried', 'p155', 'smile', 'p156', 'screaming', 'p160', 'worried', 'p162', 'fret'), pose: t => on(t, 'p155', 'p156') ? MP.wave(t * 1.3) : on(t, 'p156', 'p157') ? MP.surrender() : {}, take: on(t, 'p145', 'p150') ? (t < T('p146') ? { s: 1, at: [86, -330], prop: Z.phone } : { s: -1, at: [-150, -560], prop: Z.phone }) : undefined, hold: on(t, 'p152-.1', 'p153') ? { p: [MC[0] - .16, 1.34, MC[1] - .36], hand: 'grip', k: up(t, 'p152-.1', .35), free: 1, prop: paperH(1) } : undefined });
    return [hero, goer('mom', mp, { at: !ph ? undefined : step(t, [.2, -.6], 'p152', [.3, 1.0], 'p154', [.5, .4], 'p155', [.4, .2], 'p160', [.3, -.2]), dir: PI, exp: step(t, 'fret', 'p147', 'worried', 'p149', 'fret', 'p153', 'worried', 'p154', 'thinking', 'p155', 'fret', 'p160', 'tears'), go: { exp: 'fret' }, ...(ph ? {} : { sit: 1, x: 0 }), take: on(t, 'p144', 'p150') ? { s: -1, at: [-150, -560], prop: Z.phone } : on(t, 'p153', 'p157') ? { s: -1, at: [-66, -380], prop: paperH(0) } : t > T('p160') ? [{ s: -1, at: [-46 + 3 * Math.sin(t * 31), -330 + 3 * Math.cos(t * 27)], hand: 'rest' }, { s: 1, at: [46 + 3 * Math.cos(t * 29), -326 + 3 * Math.sin(t * 33)], hand: 'rest' }] : undefined }),
      who('dad', ...SEAT.dad.slice(0, 2), { at: step(t, [TB.x, 1.9], 'p144', MC), sit: 1, exp: 'worried' }), who('lily', SEAT.lily[0], SEAT.lily[1], { at: step(t, AT.moro, 'p144', MC), sit: 1, y: .14, exp: step(t, 'sad', 'p157', 'worried') })]; } });
const seated = { ...diner, who: t => diner.who(t).map(q => q.w === 'mom' ? who('mom', ...SEAT.mom.slice(0, 2), { at: [ME[0], 2.0], sit: 1, exp: 'fret' }) : q) };
const blank = c => flat(c, 620, 800, (c, w, h) => { c.fillStyle = '#b9c8e6'; for (let i = 0; i < 9; i++) c.fillRect(40, 110 + i * 74, w - 80, 5); c.fillStyle = '#f0a0a0'; c.fillRect(92, 0, 5, h); }, { bg: '#fffdf4', s: 1.08, y: H * .52 });
const writing = (c, t) => { const k = clamp((t - T('p150+.15')) / (T('p151.e') - T('p150+.15')), 0, 1), s = 'I AM RIGHT HERE', n = Math.floor(k * s.length + .001), a = s.slice(0, Math.min(4, n)), b = s.slice(5, n); flat(c, 1180, 820, (c, w, h) => { c.fillStyle = '#b9c8e6'; for (let i = 0; i < 9; i++) c.fillRect(0, 90 + i * 84, w, 5); Z.txt(c, a, 120, 290, 210, '#22283a', { a: 'left' }); Z.txt(c, b, 120, 530, 168, '#22283a', { a: 'left' }); c.font = font(n < 5 ? 210 : 168); c.pen = n < 5 ? [120 + c.measureText(a).width, 330] : [120 + c.measureText(b).width, 570]; }, { bg: '#fffdf4', r: -.04 }); const p = c.pen; c.pen = null; if (k < 1) { const x = W / 2 - 590 + p[0], y = H / 2 - 410 + p[1] - p[0] * .03; c.save(); c.translate(x, y); c.rotate(.62); Z.box(c, -17, -330, 34, 300, 6, '#ffb52e', 8); c.beginPath(); c.moveTo(-17, -32); c.lineTo(0, 8); c.lineTo(17, -32); c.closePath(); c.fillStyle = '#f0d0a0'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore(); Q.sleeve(c, [[x + 760, y + 700], [x + 480, y + 330], [x + 250, y + 10]], 300, { col: ['#ff7a00', 'rgba(217,91,0,.75)', 'rgba(255,170,90,.8)'], n: 'wr', x: x + 130, y: y - 70, a: .25, pose: 'grip', side: -1, s: 5.4 }); } };
const shaky = (c, t, k) => { const j = (a, b) => 7 * Math.sin(t * a) + 4 * Math.sin(t * b); for (const s of [-1, 1]) { c.save(); if (s > 0) { c.translate(W, 0); c.scale(-1, 1); } const q = s; s1(q); function s1(q) { const s = -1, x = W / 2 - 300 + j(37 + q, 23 + q), y = H * .55 + j(31 + q * 2, 19); Q.sleeve(c, [[W / 2 + s * 1020, H + 260], [W / 2 + s * 690, H * .86], [x + s * 170, y + 60]], 260, { col: Z.TEAL, n: 'sh' + s, x, y, a: s * .5, pose: 'rest', side: s, s: 5.6 }); } c.restore(); } };
const night = { hour: 'night' }, run = scene({ sc: 'stairs', ...night, things: t => [Z.landDoor(1.3, { sign: 1 })], who: t => [goer('hero', path(t, 'p163-.1', [[.82, 2.35, 1.77], [.82, 1.2, UP], [-.15, .25, UP]], { b: 'p163.e+.1', run: 1 }), { at: [-1.5, -.5], exp: 'panic', go: { exp: 'panic' } })] });
const SG = 'p166+.75', door4 = scene({ sc: 'stairs', ...night, things: t => [Z.landDoor(1.3 * (t < T('p166') - .05 ? 1 : 0), { sign: t < T(SG), swing: on(t, 'p166', SG) ? .12 * Math.sin(t * 22) : 0 })], who: t => t < T('p166') - .05 ? [who('mom', -1.32, -.55, { y: UP, dir: -PI / 2, exp: 'fret', pose: {} }), who('hero', -.25, .35, { y: UP, at: [-1.4, -.5], exp: 'fret' })] : [who('hero', -1.06, -.50, { y: UP, at: [-1.45, -.93], exp: 'angry', hold: { p: t < T(SG) ? [-1.42, UP + .80, -.95] : [-1.34, UP + .66, -.95], k: up(t, 'p166', .3), hand: 'grip', free: 1, prop: t > T(SG) ? signP : undefined } })] });
const signP = (c, s) => { c.save(); c.translate(0, -4); c.scale(.24, .24); c.translate(-200, -90); K2.hanger(c, 0); c.restore(); };
const stays = ['p170-.05', 'p172-.05', 'p175-.05'], has = t => t > T(stays[0]) && t < T('p171') || t > T(stays[1]) && t < T('p173') || t > T(stays[2]) && t < T('p176');
const WIN = [-2.0, 2.25], BIN = [1.55, 2.02], FL = [.35, 1.75], room = scene({ sc: 'room', ...night, things: t => { const f = clamp((t - T('p167+.55')) / .6, 0, 1); return [PR.curtains(t * .5, .6), Z.nightWin(), ...Z.roomDoor(0, { sign: has(t), swing: 0 }), PR.messy(), f > 0 && f < 1 && mk(m => Z.signOn(m, lerp(-2.1, -3.0, f), 1.25 + .5 * Math.sin(f * PI) - .3 * f, 2.2, f * 8, { swing: f * 5 }))]; },
  who: t => { const P = t < T('p169') ? WIN : t < T('p171') ? [-1.1, 2.05] : t < T('p173') ? BIN : FL, door = [2.6, 1.0]; return [who('hero', ...P, { at: step(t, [-2.6, 2.2], 'p169+.15', door, 'p171', [2.3, 1.7], 'p172', door, 'p173', [.35, -1], 'p175', door, 'p176', [-.3, .2]), exp: step(t, 'angry', 'p168', 'smug', 'p169+.2', 'shock', 'p171', 'determined', 'p172', 'shocked', 'p173', 'smug', 'p174', 'smug', 'p175', 'terrified', 'p176', 'worried', 'p178', 'thinking'), pose: t => t > T('p173') ? MP.sitCross() : on(t, 'p168', 'p169') ? { armL: { hand: [-238, -520], bend: -1, pose: 'flat', ang: -1.2, side: 1 }, front: { armL: 'over' } } : {},
    take: t < T('p167+.55') ? { s: -1, at: [lerp(-120, -230, up(t, 'p167+.2', .3)), lerp(-420, -560, up(t, 'p167+.2', .3))], prop: signP } : on(t, 'p171', 'p171+.7') ? { s: 1, at: [120, lerp(-420, -300, up(t, 'p171+.2', .4))], prop: signP } : t > T('p176') ? { s: 1, at: [66, -330], prop: signP } : undefined })]; } });
const LINES = ['p180', 'p181', 'p183', 'p184', 'p185'], print = (c, u, X, t, o = {}) => { const z = o.z ?? 3.3, k = io(u / (X.dur + .1)); c.save(); c.translate(W / 2, H / 2); c.rotate(-.025); c.scale(z + .22 * k, z + .22 * k); c.translate(-200, -(o.y ?? 700)); c.save(); c.shadowColor = 'rgba(8,10,40,.5)'; c.shadowBlur = 40; K2.hanger(c, o.side || 0, o); c.restore(); c.restore(); vig(c, .5, '20,4,10', 1150); };
Object.assign(Z.KEEP, { diner, door4, room4: room }); Object.assign(Z, { signP, print, paperH, shaky });
const NP = near('hero', { w: PI + .25, r: 1.35, h: .1, dy: -.13, f: .95 });
const SOUND = `
p140 .3 clock_tick-3 .4
p140 music sad
p146 .2 phone-vibrate-table .6
p147 .1 click-mouse-medium .5
p150 .3 165-pencil-write .6, 1.3 166-pencil-write .6
p152 .1 paper-2 .5
p154 .5 props-page-turn .6
p157 .3 impactSoft_heavy_000 .4, 1.0 impactSoft_heavy_000 .35
p158 .2 footstep_wood_001 .5, .7 footstep_wood_002 .5, 1.2 footstep_wood_003 .5
p160 .5 heartbeat-1 .7
p160 music none
p163 .1 footstep_wood_000 .7, .35 footstep_wood_001 .7, .6 footstep_wood_002 .7
p163 music tense
p166 .7 163-paper-tear .5
p167 .5 whoosh-medium-soft .5
p168 .3 impactWood_light_002 .4
p170 .05 impactWood_light_000 .6
p171 .6 paper-4 .5
p172 .05 impactWood_light_000 .7
p175 .05 impactWood_light_000 .8
p176 music calm
`;
module.exports = film(4, [
  sh('p140', require('../links').LINK.home, cam([-.3, 1.35, -8.1], [1.55, 1.0, -3.4], .95)),
  sh('p140+1.3', seated, cam([-.45, 1.75, -1.05], [-.5, .92, 2.3], .90, { to: [[-.45, 1.5, -.35], [-.5, .88, 2.3], .95] })),
  sh('p141+.05', seated, cam([.95, 1.75, 1.05], [-.85, .78, 2.2], .90)),
  sh('p142', seated, cam([-.45, 1.32, 1.15], [-1.25, .78, 2.10], .95, { to: [[-.55, 1.25, 1.25], [-1.32, .84, 2.08], .95] })),
  sh('p144', diner, near('mom', { w: PI - .35, r: 1.75, h: .0, dy: -.16, f: .92 })),
  sh('p145', diner, near('hero', { w: PI + .35, r: 1.4, h: .05, dy: -.14, f: .95 })),
  sh('p146', diner, cam([2.25, 1.28, .15], [.50, .96, 1.62], .92)),
  sh('p149', diner, near('mom', { w: PI - .62, r: 1.5, h: .02, dy: -.14, f: .95 })),
  own('p150', insert(diner, cam([-.55, 1.20, -.55], [.62, .98, 1.55], .95), (c, u, X, t) => writing(c, t))),
  sh('p152', diner, cam([1.95, 1.18, .35], [.80, 1.0, 1.62], .88)),
  own('p153', insert(diner, cam([.5, 1.2, .5], [2.6, 1.2, .2], .9, { push: 0 }), c => blank(c))),
  sh('p154', diner, cam([.85, 1.35, -.10], [.98, 1.05, 1.75], .95)),
  sh('p155', diner, cam([2.15, 1.10, .55], [.62, .92, 1.62], .92)),
  sh('p157', diner, cam([-.75, .82, -1.05], [-.55, .42, 1.1], .88)),
  sh('p159', diner, cam([.85, .92, .10], [-.72, .46, 1.08], .92)),
  own('p160', insert(diner, cam([.85, 1.2, .2], [1.0, .9, 1.75], .95), (c, u, X, t) => shaky(c, t, 0))),
  sh('p162', diner, near('hero', { a: .85, r: 1.3, h: .03, dy: -.10, f: 1.0, push: .09 })),
  sh('p163', run, cam([-.35, UP + 1.15, -1.15], [.72, UP - .15, 2.3], .84)),
  sh('p164', door4, cam([.95, UP + 1.25, -2.0], [-1.0, UP + .88, -.15], .88)),
  sh('p166', door4, cam([-.92, UP + 1.02, -2.05], [-1.16, UP + .80, -.60], .95)),
  sh('p167', room, cam([-.35, 1.25, .75], [-2.1, .92, 2.3], .90)),
  sh('p168', room, near('hero', { w: 2.75, r: 1.35, h: .03, dy: -.10, f: .98 })),
  sh('p169', room, near('hero', { w: 2.35, r: 1.5, h: .05, dy: -.12, f: .95 })),
  sh('p170', room, cam([.35, 1.18, 1.95], [2.55, .98, .95], .95, { to: [[1.0, 1.10, 1.65], [2.55, .92, .80], 1.05] })),
  sh('p171', room, cam([.45, 1.15, .75], [1.75, .72, 1.95], .92)),
  sh('p172', room, cam([1.55, 1.05, 1.15], [2.55, .88, .70], .95, { push: .1 })),
  sh('p173', room, near('hero', { w: PI + .1, r: 1.7, h: .12, dy: -.18, f: .92 })),
  sh('p175', room, cam([1.95, .92, .78], [2.55, .88, .62], .90, { push: .12 })),
  sh('p176', room, cam([-.75, .95, .55], [.28, .58, 1.75], .95)),
  own('p177', insert(room, cam([-.75, .95, .55], [.28, .58, 1.75], .95), (c, u, X, t) => print(c, u, X, t, { z: 1.6 + 1.7 * up(t, 'p178-.2', 1.2), y: 560 + 140 * up(t, 'p178-.2', 1.2) }))),
  own('p180', insert(room, cam([-.75, .95, .55], [.28, .58, 1.75], .95), (c, u, X, t) => print(c, u, X, t, { z: 4.0, y: 690 }))),
  recall('p181', 'meal', cam([.05, 1.25, .25], [-.15, .96, 2.4], .98), 'p67+.2'),
  recall('p182', 'diner', cam([2.15, 1.10, .55], [.62, .92, 1.62], .92), 'p156+.1'),
  recall('p183', 'diner', cam([.55, 1.30, .05], [.98, 1.05, 1.75], .98), 'p154+.2'),
  recall('p184', 'free', cam([1.55, 1.42, 1.25], [1.78, 1.08, 3.3], .92), 'p85+1.2'),
], SOUND);
