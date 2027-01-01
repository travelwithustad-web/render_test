const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, KI, PR, ST, K2, TN, X2, PO, mk, C, MP, D, POSE, W, H, PI, lerp, clamp, io, hash, vig, fill, glow, font, INK, KEEP, print, signP } = Z;
const FL = [.35, 1.75], BED = [.62, 2.72], spat = (c, s) => { c.save(); c.rotate(s * .5); Z.line(c, [[0, 30], [0, -80]], 17, INK); Z.line(c, [[0, 30], [0, -80]], 8, '#33303a'); Z.box(c, -30, -160, 60, 84, 8, '#cfd5e0', 6); for (const x of [-14, 0, 14]) Z.line(c, [[x, -144], [x, -94]], 5, '#8a94a3'); c.restore(); };
const signB = (c, s) => { c.save(); c.translate(0, -4); c.scale(.26, .26); c.translate(-200, -90); K2.hanger(c, 1); c.restore(); };
const room = scene({ sc: 'room', hour: 'night', things: t => [PR.curtains(t * .5, .6), Z.nightWin(), ...Z.roomDoor(0), PR.messy()], who: t => { const lone = on(t, 'p199', 'p200'), b = t >= T('p200'), P = lone ? [-.55, 2.55] : FL, sc = Math.sin(t * 13); return [who('hero', ...P, { at: step(t, [-.3, .2], 'p190', [-.6, .1], 'p199', [-.5, .3], 'p203', [-.2, .2]), exp: step(t, 'worried', 'p190', 'sideeye', 'p190+.9', 'shock', 'p199', 'sad', 'p203', 'terrified', 'p207', 'thinking', 'p208', 'determined', 'p209', 'furious', 'p210', 'determined'), pose: t => ({ ...MP.sitCross(), pitch: lone ? .18 : 0, tilt: on(t, 'p209', 'p210') ? .07 * sc : 0 }),
  take: lone ? undefined : on(t, 'p209', 'p210') ? { s: 1, at: [66 + 5 * sc, -470], prop: signB } : t >= T('p210') ? [{ s: 1, at: [60, -350], prop: signB }, { s: -1, at: [-150 + 9 * sc, -290], prop: spat }] : t >= T('p208') ? [{ s: 1, at: [60, -350], prop: signB }, { s: -1, at: [-20 + 6 * sc, -300], hand: 'pinch' }] : { s: 1, at: [66, -340], prop: b ? signB : signP } })]; } });
const roomCam = cam([-.75, .95, .55], [.28, .58, 1.75], .95), flip = (c, u, X) => { const k = io((u - .25) / .55), a = k * PI, sx = Math.abs(Math.cos(a)); c.save(); c.translate(W / 2, H / 2 + 10); c.rotate(-.04); c.scale(1.18 * Math.max(.02, sx), 1.18); c.translate(-200, -410); c.shadowColor = 'rgba(8,10,40,.5)'; c.shadowBlur = 40; K2.hanger(c, k > .5 ? 1 : 0); c.restore(); };
const scratch = (c, t) => { c.save(); c.translate(W / 2 + 520 + 60 * Math.sin(t * 10), H * .62 + 18 * Math.cos(t * 10)); c.rotate(-1.0); c.scale(5.2, 5.2); Z.box(c, -30, -160, 60, 84, 8, '#cfd5e0', 3); for (const x of [-14, 0, 14]) Z.line(c, [[x, -144], [x, -94]], 4, '#8a94a3'); Z.line(c, [[0, 130], [0, -76]], 15, INK); Z.line(c, [[0, 130], [0, -76]], 10, '#33303a'); c.restore(); };
const ME = [-.95, -2.75], OF = [1.25, -2.55], street = scene({ sc: 'town', dust: 0, shaft: 0, things: t => [K2.posterAt(...PO, 0), K2.posterAt(.02, .78, PO[2], 0, { rz: .05 }), K2.posterAt(-.01, 1.72, PO[2], 0, { rz: -.04 })], more: (t, k) => Z.town(t, k, { phase: 31, t0: 190, bike: 0, s: 6 }),
  who: t => { const o = path(t, 'p213-.9', [[5.2, -2.4], OF], { b: 'p213.e+.1' }), f = T('p214'), pt = up(t, 'p214+.75', .25) * (1 - up(t, 'p215', .3)); return [who('hero', ...ME, { at: step(t, [0, -3], 'p213', OF, 'p215', [-.2, 0]), exp: step(t, 'sad', 'p213', 'worried', 'p214+.8', 'shock', 'p215', 'smile'), pose: t => on(t, 'p215+.3', 'p216') ? MP.wave(t) : {} }),
    t < T('p216') && goer('mom', path(t, 'p212+1.1', [[.85, -3.05], [16, -3.05]], { v: 1.3 }), { at: [-.1, -3.1], exp: 'fret', go: { exp: 'fret' } }), // she has put it up and goes home
    goer('police', o, { at: step(t, [0, -3.1], 'p214+.6', ME), exp: step(t, 'neutral', 'p213', 'thinking', 'p214+.7', 'shock', 'p215', 'smile'), pose: t => t >= T('p215') ? MP.thumbsUp() : {}, hold: pt > 0 ? { p: [ME[0] + .22, .95, ME[1]], arm: 'armL', hand: 'point', ang: PI, k: pt, free: 1 } : undefined })].filter(Boolean); } });
const PY = .3, DX = 1.7, opening = k => k > 0 && mk(m => { const w = .92 * k, x = DX + .46; m.quad([x - w, PY + .01, -.15], [0, 2.06, 0], [w, 0, 0], { col: '#e9c583', emi: .42, noLm: 1, two: 1 }); m.quad([x - w, PY + .01, -.155], [0, .34, 0], [w, 0, 0], { col: '#9a6238', emi: .3, noLm: 1, two: 1 }); });
const MD = [1.72, -.32], OP = [2.32, -1.12], HP = [1.14, -1.08], OP2 = [2.62, -1.35], HP2 = [.95, -1.35], pad = (c, s) => { c.save(); c.translate(0, -30); Z.box(c, -42, -56, 84, 112, 6, '#fffdf4', 6); Z.box(c, -42, -66, 84, 20, 5, '#3a5ab8', 5); for (let i = 0; i < 4; i++) c.fillStyle = '#9fb0d0', c.fillRect(-30, -28 + i * 18, 60, 4); c.restore(); }, umb = (c, s) => { c.save(); c.rotate(s * .25); Z.line(c, [[0, 30], [0, -150]], 13, INK); Z.line(c, [[0, 30], [0, -150]], 6, '#8a94a3'); c.beginPath(); c.moveTo(-24, -20); c.quadraticCurveTo(-34, -110, 0, -160); c.quadraticCurveTo(34, -110, 24, -20); c.closePath(); c.fillStyle = '#e2442f'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); Z.line(c, [[0, 30], [0, 52], [s * 20, 54], [s * 24, 40]], 9, '#6b3f22'); c.restore(); };
const house = scene({ sc: 'street', dust: 0, shaft: 0, things: t => { const op = t < T('p216+1.5') ? 0 : t < T('p220') ? up(t, 'p216+1.6', .4) : t < T('p221') ? 1 - up(t, 'p220+.15', .5) : t < T('p222') || t >= T('p227') ? 0 : 1; return [opening(op), t >= T('p227') && TN.drive(TN.police(), 1.1, -7.5, 1)]; },
  who: t => { const w1 = t < T('p217'), w2 = on(t, 'p221', 'p222'), car = t >= T('p227'), sky = on(t, 'p226+1.5', 'p227'), A = (a, o) => w1 ? path(t, 'p216-.1', [[a, -5.3], [a, -2.75]], { b: 'p216.e+.1' }) : path(t, 'p221-.1', [[a + .25, -4.9], [a + .25, -3.35]], { b: 'p221.e' }), sh1 = on(t, 'p216+1.5', 'p221') || t >= T('p222');
    const out = [];
    if (car) out.push(who('hero', -1.25, -5.1, { at: [.6, -7.4], exp: step(t, 'neutral', 'p228', 'sad') }));
    else { const h = w1 || w2 ? A(1.28) : { x: (t < T('p225') ? HP : HP2)[0], z: (t < T('p225') ? HP : HP2)[1], done: 1 }; out.push(goer('hero', h, { y: w1 || w2 ? 0 : PY, at: step(t, MD, 'p223', OP, 'p224', MD), exp: step(t, 'smile', 'p217', 'worried', 'p219', 'sad', 'p221', 'sideeye', 'p222', 'worried', 'p224', 'smile', 'p226', 'smile', 'p226.e-.4', 'sad'), go: { exp: w2 ? 'sideeye' : 'smile' } })); }
    if (!car) { const o = w1 || w2 ? A(1.98) : { x: (t < T('p225') ? OP : OP2)[0], z: (t < T('p225') ? OP : OP2)[1], done: 1 }; out.push(goer('police', o, { y: w1 || w2 ? 0 : PY, at: step(t, MD, 'p217+.4', HP, 'p218', MD, 'p223', HP, 'p224', MD), exp: step(t, 'smug', 'p217', 'smile', 'p217.e', 'shock', 'p218', 'dizzy', 'p221', 'determined', 'p222', 'shock', 'p223', 'determined', 'p224', 'smug', 'p226', 'dizzy'), go: { exp: w2 ? 'determined' : 'smug' }, take: on(t, 'p223', 'p224') ? [{ s: -1, at: [-54, -350], prop: pad }, { s: 1, at: [12 + 14 * Math.sin(t * 12), -350 + 6 * Math.sin(t * 7)], hand: 'grip' }] : on(t, 'p224', 'p225') ? { s: -1, at: [-180, -400], prop: pad } : undefined })); }
    if (sh1 && !car && !(t >= T('p220.e') && t < T('p222')) && !(t < T('p217') && t < T('p216+1.9'))) out.push(who('mom', ...MD, { y: PY, at: step(t, OP, 'p220', [1.7, -3], 'p226', [1.3, -3]), exp: step(t, 'fret', 'p218', 'thinking', 'p219', 'brave', 'p220', 'sad', 'p222', 'brave', 'p224', 'fret', 'p226', 'fret', 'p226+1.5', 'worried'), pose: t => ({ pitch: sky ? -.38 : on(t, 'p226', 'p226+1.5') ? .16 : on(t, 'p217', 'p219') ? -.22 * up(t, 'p217', .4) * (1 - up(t, 'p218.e', .3)) : 0 }), take: on(t, 'p222', 'p224') ? { s: -1, at: [-110, -330], prop: umb } : t >= T('p225') ? { s: -1, at: [-58, -370], prop: pad } : undefined }));
    return out; } });
const report = (c, t) => flat(c, 900, 1010, (c, w, h) => { Z.txt(c, 'POLICE REPORT', w / 2, 92, 74, '#27468a'); c.fillStyle = '#27468a'; c.fillRect(70, 142, w - 140, 7); Z.txt(c, 'Name:  MORO', 80, 220, 54, '#22283a', { a: 'left' }); Z.txt(c, 'Place:  his own front door', 80, 306, 46, '#22283a', { a: 'left' }); Z.txt(c, 'Time:  4 seconds', 80, 384, 46, '#22283a', { a: 'left' }); const k = up(t, 'p225+.35', .16); if (k > 0) { c.save(); c.translate(w / 2, 640); c.rotate(-.08); const s = lerp(1.7, 1, k); c.scale(s, s); c.globalAlpha = k; c.lineWidth = 16; c.strokeStyle = '#c2302a'; c.strokeRect(-350, -130, 700, 260); Z.txt(c, 'FOUND', 0, 12, 210, '#c2302a'); c.restore(); } c.strokeStyle = '#3a5ab8'; c.lineWidth = 6; c.beginPath(); c.moveTo(90, 900); for (let i = 0; i < 26; i++) c.lineTo(90 + i * 13, 900 + 26 * Math.sin(i * 1.7) * hash(i)); c.stroke(); }, { bg: '#fffdf6', s: .98, r: -.03 });
Object.assign(KEEP, { house, room5: room }); Object.assign(Z, { opening, signB, umb, pad, HOUSE: { PY, DX, MD } });
const SOUND = `
p185 music calm
p189 .1 laugh-2 .25
p195 music sad
p200 .25 paper-4 .6
p204 .3 166-pencil-write .6
p204 music none
p208 .2 paper-2 .5, .6 paper-2 .5
p209 .2 eat-4 .5
p210 .2 metal-1 .4
p212 .1 traffic-3 .3
p212 music playful
p214 .7 gasp-1 .5
p217 -.5 doorbell-1 .6, -.1 doorOpen_2 .5
p220 .5 151-door-close .7
p222 -.1 doorOpen_2 .5
p223 .2 165-pencil-write .5
p225 .35 impactWood_light_004 .8
p226 2.0 bird-1 .6
p227 .8 151-door-close .5
p227 music sad
`;
module.exports = film(5, [
  own('p185', insert(room, roomCam, (c, u, X, t) => print(c, u, X, t, { z: 4.5, y: 730 }))),
  sh('p186', room, near('hero', { w: PI + .1, r: 1.45, h: .1, dy: -.14, f: .95 })),
  recall('p187', 'meal', cam([-1.35, 1.20, .85], [.15, 1.05, 2.6], .95), 'p62'),
  recall('p188', 'meal', cam([.72, 1.45, .25], [-1.25, .95, 2.4], .88), 'p72+1.75'),
  recall('p189', 'meal', cam([-.75, 1.05, 1.25], [-1.50, .72, 2.72], .95), 'p76+.2'),
  sh('p190', room, near('hero', { w: PI + .75, r: 1.35, h: .03, dy: -.10, f: .98 })),
  recall('p191', 'hall', cam([-.35, 1.18, 1.15], [0, .92, 6.0], .88), 'p97+.5'),
  recall('p192', 'hall', cam([.45, 1.08, 4.7], [-1.15, .92, 3.45], .88), 'p97+.9'),
  recall('p193', 'hall', cam([-.1, 1.08, 6.7], [.45, .92, 9.6], .92), 'p97+1.2'),
  recall('p195', 'lunch', cam([-1.50, 1.28, 2.0], [.50, .84, 3.12], .95), 'p129+.3'),
  recall('p197', 'lunch', near('marcus', { w: -2.1, r: 1.35, h: .10, dy: -.06, f: .92, push: .1 }), 'p130.e+.1'),
  recall('p198+.3', 'lunch', cam([.15, 1.40, .95], [.0, .86, 3.1], .92), 'p132'),
  sh('p199', room, cam([1.9, 1.75, .45], [-.45, .35, 2.5], .84)),
  own('p200', insert(room, roomCam, flip)),
  own('p201', insert(room, roomCam, (c, u, X, t) => print(c, u, X, t, { side: 1, z: 2.5, y: 345 }))),
  own('p202', insert(room, roomCam, (c, u, X, t) => print(c, u, X, t, { side: 1, z: 3.4, y: 455 }))),
  sh('p203', room, near('hero', { w: PI + .25, r: 1.3, h: .05, dy: -.10, f: 1.0, push: .1 })),
  own('p204', insert(room, roomCam, (c, u, X, t) => Z.handShot(c, t, 39, { pen: 1 - up(t, 'p204.e-.1', .3) }))),
  own('p206', insert(room, roomCam, (c, u, X, t) => print(c, u, X, t, { side: 1, z: 2.7, y: 575 }))),
  sh('p208', room, cam([-.55, .88, .75], [.34, .56, 1.75], 1.0)),
  sh('p209', room, near('hero', { w: PI - .35, r: 1.3, h: .03, dy: -.14, f: .98 })),
  sh('p210', room, cam([1.25, .95, .55], [.32, .52, 1.75], .95)),
  own('p211', insert(room, roomCam, (c, u, X, t) => { print(c, u, X, t, { side: 1, z: 3.0, y: 600, peel: .10 * up(t, 'p211', 2.4) }); scratch(c, t); })),
  sh('p212', require('../links').LINK.poster, cam([3.9, 1.40, -7.9], [1.45, 1.0, -3.9], .95)),
  sh('p212+1.15', street, cam([-2.75, 1.25, -.75], [-.05, 1.10, -3.1], .90, { to: [[-2.2, 1.2, -.95], [-.1, 1.08, -3.1], .96] })),
  sh('p213', street, cam([-.15, 1.25, -.35], [.35, 1.02, -3.0], .84)),
  sh('p214', street, cam([-1.65, 1.15, -1.25], [.35, 1.05, -2.75], .92)),
  sh('p215', street, cam([.15, 1.15, -.30], [.12, .98, -3.0], .92)),
  sh('p216', house, cam([4.1, 1.45, -7.3], [1.35, 1.05, -2.6], .92)),
  sh('p217', house, cam([1.05, 1.62, -3.35], [1.72, 1.30, -.4], .96)),
  sh('p219', house, cam([1.74, 1.70, -2.55], [1.74, 1.26, -.35], .98)),
  sh('p221', house, cam([1.6, 1.3, -1.9], [1.75, .98, -4.6], .86)),
  sh('p222', house, cam([1.0, 1.98, -2.75], [1.76, 1.22, -.4], 1.05)),
  sh('p223', house, cam([.95, 1.40, -2.45], [2.0, 1.22, -.9], .95)),
  sh('p224', house, cam([1.5, 1.62, -3.05], [1.80, 1.28, -.5], .98)),
  own('p225', insert(house, cam([1.05, 1.62, -3.35], [1.72, 1.30, -.4], .96), (c, u, X, t) => report(c, t))),
  sh('p226', house, cam([1.66, 1.62, -1.85], [1.72, 1.36, -.32], 1.05)),
  sh('p227', house, cam([-2.9, 1.55, -11.6], [.6, .85, -6.9], .95)),
], SOUND);
