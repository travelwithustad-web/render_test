const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, S2, PR, mk, C, MP, D, POSE, W, H, PI, lerp, clamp, io, vig, fill, font, INK } = Z;
const KIDS = [['tess', -1.15, 3.1, 0], ['gus', 1.15, 3.3, 1], ['nia', -1.28, 4.1, 2], ['juno', -1.12, 5.4, 3], ['theo', -1.25, 6.5, 4], ['ruby', -1.1, 7.7, 5], ['finn', 1.18, 8.1, 6], ['oskar', 1.25, 9.2, 7], ['zoya', -1.2, 9.0, 8], ['dev', .55, 10.6, 9], ['priya', -.55, 10.9, 10], ['sana', 1.15, 10.3, 11]];
const walk = t => path(t, 'p93-.4', [[0, 8.9], [0, 5.55]], { b: 'p95.e+.1' }), HP = t => t < T('p98') ? walk(t) : { x: .62, z: 5.9, done: 1 };
const hall = scene({ sc: 'hall', who: t => { const p = HP(t), loud = t > T('p97') - .05, q = t > T('p96'); return [goer('hero', p, { at: t < T('p98') ? step(t, [0, 0], 'p96+.3', [-1.2, 5.2], 'p97+.7', [1.2, 3.3]) : step(t, [1.8, 5.9], 'p103-.03', [-1.2, 7.2]), exp: step(t, 'smug', 'p96+.3', 'sideeye', 'p97+.3', 'worried', 'p98', 'worried', 'p99', 'shocked', 'p101', 'shock', 'p103', 'furious'), body: .6 }),
  ...KIDS.map(([w, x, z, i]) => who(w, x, z, { raw: 1, at: [p.x, p.z], body: .6, exp: loud ? 'laughing' : q ? 'shock' : i % 3 ? 'neutral' : 'smile', pose: t => loud ? (i % 4 === 1 ? { ...POSE.point(w, t, i, x < 0 ? 1 : -1) } : POSE.laugh(w, t, i)) : !q && i % 4 === 2 ? POSE.whisper(w, t, i, x < 0 ? 1 : -1) : !q && i % 5 === 3 ? POSE.phone(w, t, i) : POSE.stand(w, t, i) }))]; } });
const glass = (c, v, K, t) => { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(120,170,210,.20)'; c.fillRect(0, 0, W, H); for (const [x, w, a] of [[260, 120, .22], [430, 40, .18], [1420, 190, .20], [1680, 50, .16]]) { c.beginPath(); c.moveTo(x + 260, 0); c.lineTo(x + w + 260, 0); c.lineTo(x + w - 260, H); c.lineTo(x - 260, H); c.closePath(); c.fillStyle = `rgba(235,246,255,${a})`; c.fill(); } c.restore(); c.save(); c.globalAlpha = .55; for (const [x, s] of [[190, 1.25], [1730, 1.05]]) { c.save(); c.translate(x, H - 40); c.scale(s, s); Z.box(c, -90, -70, 180, 70, 8, '#6b3f22', 7); Z.box(c, -18, -150, 36, 84, 4, '#e0a83a', 7); c.beginPath(); c.moveTo(-100, -380); c.lineTo(100, -380); c.quadraticCurveTo(90, -160, 0, -146); c.quadraticCurveTo(-90, -160, -100, -380); c.closePath(); c.fillStyle = '#f2c14a'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); for (const q of [-1, 1]) { c.beginPath(); c.arc(q * 104, -310, 42, 0, 7); c.stroke(); } c.restore(); } c.restore(); };
const WZ = 2.86, MZ = 2 * S2.MIRROR.z - WZ, rub = t => on(t, 'p104', 'p105+.25'), bath = scene({ sc: 'bath', dust: 0, who: t => { const pk = t > T('p106'), A = { exp: step(t, 'furious', 'p105+.3', 'shocked', 'p106', 'angry'), pose: pk ? { pitch: .16 } : {}, take: rub(t) ? { s: 1, at: [40 + 46 * Math.sin(t * 9), -520 + 8 * Math.cos(t * 9)], hand: 'flat', prop: Z.towel } : pk ? [{ s: -1, at: [-70, -300], hand: 'grip', prop: c => { Z.box(c, -74, -40, 148, 170, 34, '#2f4fb0', 7); Z.box(c, -50, 20, 100, 74, 14, '#3f62cc', 6); } }, { s: 1, at: [74, -340], hand: 'grip', prop: t > T('p106+.8') ? Z.pen : undefined }] : undefined }; return [who('hero', -.30, WZ, { dir: pk ? -2.29 : 0, ...A }), who('hero', -.30, MZ, { dir: pk ? -.85 : PI, ...A })]; } });
const spark = (c, v, K, t) => { const q = K.pt([-.30, .80, MZ]), k = up(t, 'p105+.35', .3); if (k <= 0) return; c.save(); c.lineWidth = 5; c.strokeStyle = '#4a7fb5'; c.lineJoin = 'round'; for (const [dx, dy, s, p] of [[-.11, -.02, 1, 0], [.12, .01, .8, 1.6], [.02, .03, .6, 3]]) { const r = s * k * (70 + 34 * Math.sin(t * 7 + p)), x = q[0] + dx * K.F / q[2], y = q[1] + dy * K.F / q[2]; c.fillStyle = '#ffffff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .1, d = i % 2 ? r * .22 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.closePath(); c.stroke(); c.fill(); } c.restore(); };
const skip = scene({ sc: 'hall', who: t => [goer('hero', path(t, 'p109-.3', [[-.45, 9.6], [-.35, 5.2]], { b: 'p111.e' }), { exp: 'sideeye', carry: 1, pose: { armR: { hand: [40, -505], bend: .9, pose: 'flat', ang: PI + .1, side: -1 }, front: { armR: 'over' } } })] });
const EAT = [['tess', -3.1, 1.4, 1, 1, 'laugh'], ['gus', -3.1, 1.4, 2, -1, 'eat'], ['nia', -3.1, 1.4, 2, 1, 'sit'], ['ruby', -3.1, 5.0, 0, 1, 'eat'], ['theo', -3.1, 5.0, 1, -1, 'laugh'], ['juno', -3.1, 5, 2, 1, 'sit'], ['oskar', 3.0, 1.2, 2, 1, 'laugh'], ['zoya', 3.0, 1.2, 2, -1, 'eat'], ['finn', 3.0, 4.9, 0, -1, 'sit'], ['dev', 3.0, 4.9, 1, 1, 'eat'], ['sana', 3.0, 4.9, 2, -1, 'laugh'], ['priya', 3.0, 4.9, 2, 1, 'sit']];
const crowd = (t, skipW = []) => [...(t < T('p113') - .1 ? [] : [who('lunchlady', -1.6, 8.6, { dir: PI, exp: 'smile' })]), ...EAT.filter(q => !skipW.includes(q[0])).map(([w, x, z, i, s, p], k) => who(w, x + s * .68, z + (i - 1) * .78, { raw: 1, dir: -s * PI / 2, body: .8, sit: 1, ...(p === 'laugh' ? { exp: 'laughing' } : {}), pose: t => ({ ...C.fit(w, MP.sitChair()), ...POSE[p === 'laugh' ? 'stand' : p](w, t, k), sit: 1 }) }))];
const line = scene({ sc: 'lunch', who: t => [who('hero', -1.25, 6.75, { at: [-1.6, 8.6], exp: step(t, 'calm', 'p112+1.9', 'embarrassed'), back: 9, take: { s: 1, at: [96, -270], prop: Z.trayH, hand: 'grip' } }), who('lunchlady', -1.62, 8.6, { at: [-1.35, 7.2], exp: 'smile', pose: t => t > T('p112+1.4') ? MP.wave(t) : {} }), ...crowd(t)] });
const MEAT = [-.64, 3], MA = [.66, 3], LEFT = [-.66, 3.42]; // Marcus always looks a little beside him
const inl = t => path(t, 'p113-.2', [[-1.9, -.4], [-1.25, 1.35]], { v: 1.0 });
const lunch = scene({ sc: 'lunch', things: t => [S2.chair(...MEAT, -PI / 2), S2.chair(...MA, PI / 2), S2.tray(.26, 3.02, 1), S2.pile(.22, .775, 2.90, 18 - 3 * (t > T('p122+.7')))],
  who: t => { const sat = t > T('p116'); return [sat ? who('hero', ...MEAT, { sit: 1, y: .05, at: step(t, MA, 'p136', [-.3, -2]), exp: step(t, 'smile', 'p117', 'embarrassed', 'p119', 'worried', 'p121', 'sly', 'p126', 'smug', 'p127', 'neutral', 'p129', 'smile', 'p131', 'calm', 'p134', 'thinking', 'p135', 'love', 'p136', 'smile', 'p137', 'sly', 'p138', 'smile'), hold: on(t, 'p122', 'p123') ? { p: [.18, .84, 2.9], arm: null, k: up(t, 'p122', .4) * (1 - up(t, 'p122+.75', .4)), hand: 'grip', free: 1 } : undefined, pose: t => on(t, 'p138', 'p139') ? MP.pointAt([150, -250]) : {} }) : goer('hero', inl(t), { at: MA, exp: 'smile', pose: t => t > T('p114') ? MP.wave(t) : {} }),
    who('marcus', ...MA, { sit: 1, y: .05, at: step(t, [.2, 2.9], 'p128', [-.72, 2.9], 'p129', LEFT, 'p132', [.2, 2.9], 'p132.e', LEFT), exp: step(t, 'sad', 'p126', 'shock', 'p127', 'worried', 'p128', 'sad', 'p129', 'brave', 'p134', 'brave'), pose: t => ({ pitch: t < T('p128') ? .16 : 0 }), hold: on(t, 'p132', 'p134') ? { p: [.10, .80, 2.98], hand: 'flat', k: up(t, 'p132', .4), free: 1 } : undefined }), ...crowd(t)]; } });
const black = (c, v, K, t) => { const k = up(t, 'p139+1.15', .05) * (1 - up(t, 'p139.e+.05', .05)); if (k > 0) { c.fillStyle = `rgba(0,0,0,${k})`; c.fillRect(0, 0, W, H); } };
const button = (c, v, K, t) => { const k = Q.spring ? clamp(up(t, 'p138+.1', .25), 0, 1) : 1, p = 1 - .08 * Math.exp(-(((t - T('p138+.62')) / .07) ** 2)); if (t < T('p138') || t > T('p139')) return; c.save(); c.translate(W * .73, H * .80 + 200 * (1 - k)); c.scale(p, p); c.shadowColor = 'rgba(8,10,40,.4)'; c.shadowBlur = 30; c.shadowOffsetY = 14; Z.box(c, -250, -66, 500, 132, 66, '#d5322a', 9); c.shadowColor = 'transparent'; Z.txt(c, 'SUBSCRIBE', 0, 4, 72, '#ffffff'); c.restore(); };
Object.assign(Z.KEEP, { hall, lunch, line }); Object.assign(Z, { crowd, KIDS });
const SOUND = `
p93 music playful
p93 .2 crowd-1 .22
p96 .2 impactWood_light_003 .3
p97 .2 laugh-2 .7, .9 crowd-1 .5
p99 .1 gasp-1 .5
p104 .3 props-splash .5
p106 .5 paper-4 .4
p110 .5 paper-1 .5, 1.0 paper-2 .5, 1.5 paper-4 .5
p112 .2 dishes-2 .4, .3 crowd-1 .25
p113 music calm
p116 .3 impactWood_light_001 .5
p123 .1 porcelain-3 .25
p138 .6 click-mouse-medium .8
p139 1.1 mechanical-switch-heavy .8
`;
module.exports = film(3, [
  sh('p92', Z.KEEP.free, cam([-.15, .95, -.25], [1.25, 1.10, 1.9], .86, { to: [[.1, 1.0, .0], [1.2, 1.12, 1.9], .92], d: 1.3 })),
  sh('p92+1.3', require('../links').LINK.school, cam([3.7, 1.25, -7.7], [1.45, .85, -3.6], .95)),
  sh('p93', hall, cam([0, 1.10, 1.2], [0, .88, 7.0], .96)),
  sh('p94', hall, cam([-.75, 1.2, 4.0], [.25, .92, 8.2], .90)),
  sh('p96', hall, cam([.95, 1.05, 2.25], [-.25, .88, 6.0], .88)),
  sh('p97', hall, cam([-.35, 1.18, 1.15], [.0, .92, 6.0], .88, { to: [[-.1, 1.05, 2.5], [0, .88, 6.0], 1.0] })),
  sh('p98', hall, cam([-.70, 1.2, 4.25], [.95, .86, 6.0], .84)),
  sh('p99', hall, cam([1.34, .98, 5.55], [.55, .84, 5.9], .68, { to: [[1.30, .94, 5.60], [.58, .84, 5.9], .74] }), { over: glass }),
  sh('p101', hall, near('hero', { w: .2, r: 1.25, h: .0, dy: -.02, f: 1.0 })),
  sh('p103', hall, cam([-.95, .75, 6.9], [.62, .78, 5.9], .95)),
  sh('p104', bath, cam([.85, 1.35, 1.35], [-.25, .88, 3.6], .92)),
  sh('p105', bath, cam([.58, 1.0, 2.86], [-.24, .80, MZ], 1.05), { over: spark }),
  sh('p106', bath, cam([-1.55, 1.15, 1.75], [-.25, .72, 2.95], .95)),
  own('p107', insert(bath, cam([.55, 1.3, 1.5], [-.25, .88, 3.6], .92, { push: 0 }), (c, u, X, t) => Z.giftPen(c, t, up(t, 'p108-.1', .7)))),
  sh('p109', skip, cam([.75, 1.1, 4.6], [-.35, .82, 8.0], .90)),
  own('p110', insert(skip, cam([.75, 1.1, 4.6], [-.35, .82, 8.0], .90), (c, u, X, t) => Z.slips(c, Math.min(11, 1 + Math.floor(Math.max(0, t - T('p110+.2')) / .22)), t))),
  sh('p111', skip, cam([-1.15, .95, 3.9], [-.25, .78, 6.2], .95)),
  sh('p112', line, cam([.55, 1.40, 5.3], [-1.35, .98, 7.7], .95)),
  sh('p113', lunch, cam([-2.15, 1.55, -2.2], [-.15, .80, 2.6], .90)),
  sh('p114', lunch, cam([-.75, 1.15, 1.75], [.64, .82, 3.0], .98)),
  sh('p115', lunch, cam([-.25, 1.30, 5.0], [-.10, .84, 2.3], .92)),
  sh('p116', lunch, cam([0, 1.18, .55], [0, .84, 3.0], .92)),
  sh('p117', lunch, near('hero', { a: .38, r: 1.35, h: .05, dy: -.10, f: .98 })),
  sh('p119', lunch, cam([-.62, 1.12, 2.05], [.64, .80, 3.0], .98)),
  sh('p121', lunch, cam([1.05, 1.25, 1.55], [-.48, .80, 3.0], .95)),
  own('p123', insert(lunch, cam([-.3, 1.3, 1.8], [.2, .75, 3], .9), (c, u, X, t) => Z.friesIn(c, step(t, 3, 'p124', 2, 'p125', 4, 'p125+.85', 3), t))),
  sh('p126', lunch, near('marcus', { w: -2.25, r: 1.35, h: .05, dy: -.10, f: .98 })),
  sh('p127', lunch, cam([-.95, 1.40, 2.25], [.42, .78, 2.98], .95)),
  sh('p129', lunch, cam([-1.50, 1.28, 2.0], [.50, .84, 3.12], .95, { push: .07 })),
  sh('p131', lunch, near('hero', { a: -.45, r: 1.4, h: .02, dy: -.10, f: .96 })),
  sh('p132', lunch, cam([-.35, 1.22, 1.85], [.55, .82, 3.0], .95)),
  sh('p134', lunch, cam([0, 1.30, 5.45], [0, .84, 3.0], .90)),
  sh('p136', lunch, near('hero', { w: 2.0, r: 1.5, h: .20, dy: -.10, f: .98 })),
  sh('p137', lunch, near('hero', { w: 2.55, r: 1.45, h: .24, dx: -.12, dy: -.14, f: .95, push: .08 })),
  sh('p138', lunch, near('hero', { w: 3.0, r: 1.45, h: .24, dx: -.12, dy: -.14, f: .95, push: .08 }), { over: (c, v, K, t) => { button(c, v, K, t); black(c, v, K, t); } }),
], SOUND);
