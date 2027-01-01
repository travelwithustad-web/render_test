const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, KI, PR, K2, mk, C, MP, POSE, D, UP, TB, SEAT, AT, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP, KP, MUD, prints } = Z;
const cakeD = (c, o = {}) => { c.save(); Z.ell(c, 0, 66, 150, 24, '#ffffff', 6); if (o.eaten) { for (let i = 0; i < 9; i++) Z.ell(c, -90 + i * 22, 60 + 10 * hash(i), 7, 5, '#5a2f1c', 2); c.restore(); return; } Z.box(c, -112, -44, 224, 108, 16, '#6b3a22', 6); c.fillStyle = '#f3d9b8'; c.fillRect(-108, 4, 216, 12); c.beginPath(); c.moveTo(-116, -50); c.quadraticCurveTo(0, -92, 116, -50); for (let i = 0; i < 6; i++) { const x = 116 - i * 39; c.quadraticCurveTo(x - 2, -4 + 18 * hash(i), x - 18, -6 + 18 * hash(i)); c.quadraticCurveTo(x - 32, -6, x - 39, -30); } c.closePath(); c.fillStyle = '#4a2413'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); for (let i = 0; i < 4; i++) Z.ell(c, -66 + i * 44, -74 - 8 * Math.sin((i + .5) / 4 * PI), 14, 14, '#e2342b', 5); c.restore(); };
const mop = (c, s) => { c.save(); c.rotate(s * .18); Z.line(c, [[0, -230], [0, 330]], 18, INK); Z.line(c, [[0, -230], [0, 330]], 8, '#c58a52'); Z.box(c, -48, 318, 96, 26, 8, '#4f8fd0', 6); for (let i = 0; i < 6; i++) Z.line(c, [[-40 + i * 16, 344], [-52 + i * 21, 408]], 13, i % 2 ? '#ffffff' : '#e3e8f0'); c.restore(); };
const wow = (c, k = 1) => { const L = [[[-98, -34], [-80, 36], [-62, -6], [-45, 36], [-26, -34]], [...Array(14)].map((_, i) => [1 + 21 * Math.sin(i / 13 * 2 * PI), 2 - 33 * Math.cos(i / 13 * 2 * PI)]), [[28, -34], [46, 36], [64, -6], [81, 36], [99, -34]]]; L.forEach((P, i) => { Z.line(c, P, 21 * k, INK); Z.line(c, P, 13 * k, ['#e2342b', '#f2b92e', '#3f8f5a'][i]); }); };
const mugBig = (c, x, y, s, r = 0, h = 1) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); const hx = h * 128; if (Math.abs(h) > .12) { c.save(); c.translate(hx, 0); c.scale(Math.abs(h), 1); c.beginPath(); c.ellipse(0, 0, 50, 62, 0, 0, 7); c.lineWidth = 36; c.strokeStyle = INK; c.stroke(); c.lineWidth = 22; c.strokeStyle = '#fff3df'; c.stroke(); c.restore(); } Z.box(c, -128, -130, 256, 260, 28, '#fff3df', 8); Z.ell(c, 0, -128, 126, 22, '#e6d3b4', 7); for (const [a, b] of [[-92, -78], [88, 84], [-84, 92], [96, -84]]) Z.ell(c, a, b, 9, 9, '#7fb6e0', 0); wow(c); c.restore(); };
const mugH = (c, s) => { c.save(); c.translate(0, -30); c.scale(.42, .42); mugBig(c, 0, 0, 1, 0, s); c.restore(); };
const shelf = (c, t, f) => { c.fillStyle = '#f0dfb4'; c.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(205,170,100,.16)'; c.fillRect(i * 100, 0, 46, H); } c.fillStyle = 'rgba(60,30,10,.20)'; c.fillRect(0, H * .76, W, 90); Z.box(c, -40, H * .69, W + 80, 66, 6, '#a8683a', 9); for (const [x, col, k] of [[250, '#4f8fd0', 1], [560, '#d64a38', .92], [1390, '#7f9a48', .95], [1690, '#efb23f', 1.05]]) { Z.box(c, x - 90 * k, H * .69 - 190 * k, 180 * k, 190 * k, 20, col, 8); Z.ell(c, x, H * .69 - 190 * k, 88 * k, 15, 'rgba(0,0,0,.25)', 6); } f(c); vig(c, .36, '40,20,6'); };
const PK = prints(KP, 99), SP = [...Array(8)].map((_, i) => { const k = (.1 + i * .6 + .15) / Math.hypot(KP[1][0] - KP[0][0], KP[1][1] - KP[0][1]); return [lerp(KP[0][0], KP[1][0], k), lerp(KP[0][1], KP[1][1], k)]; }), AG = Math.atan2(KP[1][0] - KP[0][0], KP[1][1] - KP[0][1]);
const tapes = (n, cards, rope) => n > 0 && mk(m => { SP.slice(0, n).forEach(([x, z], i) => m.at(x, .006, z, AG, m => { const a = .17, b = .27, w = .028, Y = { col: '#f6c932', noLm: 1, noShadow: 1 }; m.box(-a, 0, -b, a, .003, -b + w, Y, 0); m.box(-a, 0, b - w, a, .003, b, Y, 0); m.box(-a, 0, -b, -a + w, .003, b, Y, 0); m.box(a - w, 0, -b, a, .003, b, Y, 0); if (cards) m.at(-a - .11, 0, 0, -AG, m => { m.quad([-.075, 0, -.02], [.15, 0, 0], [0, .12, .03], { col: '#ffffff', noLm: 1, two: 1 }); for (let j = 0; j < 3; j++) m.quad([-.055, .03 + j * .028, -.021 + .0075 * (j + 1) - .004], [.11 - .03 * (j % 2), 0, 0], [0, .010, .0025], { col: '#3a4152', noLm: 1, two: 1 }); }); })); if (rope) { for (const x of [-2.2, -.9, .4, 1.7]) m.at(x, 0, .30, 0, m => { m.cyl(.085, .025, { col: '#d9a93a', noLm: 1 }, 16); m.cyl(.018, .72, { col: '#d9a93a', noLm: 1 }, 10); m.at(0, .74, 0, 0, m => m.ball(.035, .035, .035, { col: '#f0c860', noLm: 1 }, 12, 8)); }); for (let i = 0; i < 3; i++) m.tube([...Array(9)].map((_, j) => [-2.2 + i * 1.3 + j * 1.3 / 8, .68 - .13 * Math.sin(j / 8 * PI), .30]), .016, { col: '#c2302a', noLm: 1 }, 7); } });
const CEIL = mk(m => { for (const [x, z, r, i] of [[.55, 2.25, .34, 1], [1.05, 2.5, .17, 2], [.05, 1.95, .15, 3], [.80, 1.75, .11, 4], [1.35, 2.05, .09, 5], [-.1, 2.45, .08, 6]]) m.at(x, 2.692, z, i, m => { const n = 18, o = m.vert([0, 0, 0], [0, -1, 0]), P = [...Array(n)].map((_, k) => { const a = k / n * 2 * PI, q = r * (1 + .28 * Math.sin(a * 5 + i)); return m.vert([Math.cos(a) * q, 0, Math.sin(a) * q], [0, -1, 0]); }); for (let k = 0; k < n; k++) m.tri(o, P[k], P[(k + 1) % n], { col: '#4a2413', noLm: 1, two: 1 }); }); });
const M1 = [-.30, 1.22], M2 = [.55, 1.25], D1 = [1.45, 1.20], HW = [-2.15, 1.45], FR = [2.02, 3.12], EATS = [1.35, 2.75];
const choc = P => ({ ...P, after: (c, i) => { const r = i.r, d = i.yaw * r * .55; for (const [x, y, a, b] of [[-.34, .58, .15, .11], [.30, .66, .17, .12], [.02, .80, .16, .09], [-.52, .34, .08, .07], [.50, .36, .09, .07]]) Z.ell(c, d + x * r, y * r, a * r, b * r, '#5a2f1c', 0); } });
const fridge = (k, full) => k > 0 && mk(m => { const x0 = 2.22, x1 = 2.95, z = 3.83; m.quad([x0 + .03, .10, z], [x1 - x0 - .06, 0, 0], [0, 1.14, 0], { col: '#d8eef6', emi: 1.05, noLm: 1, two: 1, noShadow: 1 }); for (const y of [.42, .78]) m.box(x0 + .05, y, z - .03, x1 - .05, y + .014, z - .004, { col: '#f4fbff', noLm: 1 }, 0); for (const [x, y, w, h, col] of [[2.36, .43, .10, .22, '#ffffff'], [2.52, .43, .12, .12, '#e2603c'], [2.72, .43, .10, .16, '#5fa03f'], [2.84, .80, .08, .20, '#f2c14a'], [2.34, .10, .20, .16, '#8fbf5a'], [2.70, .10, .22, .14, '#e0a23f']]) m.box(x - w / 2, y, z - .05, x + w / 2, y + h, z - .01, { col, noLm: 1 }, .006); m.at(2.56, .795, z - .06, 0, m => { m.cyl(.13, .012, { col: '#ffffff', noLm: 1 }, 20); for (let i = 0; i < 7; i++) m.at(.09 * Math.cos(i * 2.3) * hash(i), .012, .07 * Math.sin(i * 2.3) * hash(i), 0, m => m.ball(.012, .009, .012, { col: '#5a2f1c', noLm: 1 }, 6, 4)); }); m.at(x1, 0, z - .01, [0, 1.7 * k, 0], m => m.box(-(x1 - x0), .06, -.06, 0, 1.27, 0, { col: '#cfe0dc', noLm: 1 }, .02)); });
const plate3 = (x, z, slice) => mk(m => m.at(x, TB.y + .006, z, 0, m => { m.lathe([[0, 0], [.07, 0], [.118, .014], [.112, .018], [.07, .006], [0, .005]], { col: '#ffffff', noLm: 1, two: 1 }, 26); if (slice) { const v = (x, y, z) => m.vert([x, y, z], [0, 1, 0]), A = [-.02, .07], B = [.055, -.055], D1 = [-.085, -.045]; for (const [y0, y1, col] of [[.016, .046, '#6b3a22'], [.046, .054, '#f3d9b8'], [.054, .086, '#6b3a22'], [.086, .098, '#4a2413']]) { for (const [p, q] of [[A, B], [B, D1], [D1, A]]) m.quad([p[0], y0, p[1]], [q[0] - p[0], 0, q[1] - p[1]], [0, y1 - y0, 0], { col, noLm: 1, two: 1 }); m.tri(v(A[0], y1, A[1]), v(B[0], y1, B[1]), v(D1[0], y1, D1[1]), { col, noLm: 1, two: 1 }); } m.at(-.02, .108, -.015, 0, m => m.ball(.014, .014, .014, { col: '#e2342b', noLm: 1 }, 10, 8)); } }));
const day = scene({ sc: 'supper2', hour: t => t < T('p318') ? 'day' : t < T('p334') ? 'aft' : 'late', things: t => [Z.chairs(), t < T('p322') && Z.glasses(), PK, tapes(t < T('p317') ? 0 : t < T('p318') ? 1 : 8, t >= T('p318'), on(t, 'p318', 'p322')), fridge(on(t, 'p326-.1', 'p329') ? up(t, 'p326+.05', .35) : 0), t > T('p325') && CEIL],
  who: t => { const out = [], kn = on(t, 'p314', 'p318'), c2 = t >= T('p322');
    if (!c2) out.push(goer('hero', path(t, 'p313-.2', [[-3.35, 1.42], HW], { v: 1.25 }), { carry: 1, go: { exp: 'sideeye' }, at: step(t, D1, 'p313', M1, 'p318', [0, .8], 'p319', [-1.9, .9], 'p320', M2), exp: step(t, 'smug', 'p313', 'sideeye', 'p315', 'shock', 'p317', 'worried', 'p318', 'stunned', 'p319', 'determined', 'p320', 'sad'), pose: { prop: MUD } }));
    else if (t < T('p324')) out.push(who('hero', .55, 1.25, { at: [.2, -1], exp: 'sly', take: [{ s: -1, at: [-24 + 8 * Math.sin(t * 14), -330], hand: 'flat' }, { s: 1, at: [24 - 8 * Math.sin(t * 14), -334], hand: 'flat' }] }));
    else if (on(t, 'p325', 'p326') || on(t, 'p330', 'p332')) { const e = Math.abs(Math.sin(t * 5)), two = t > T('p330'); out.push(who('hero', ...(two ? [.45, 1.15] : EATS), { at: two ? [.3, -1] : [.9, 1.0], exp: step(t, 'love', 'p330', 'dizzy', 'p331', 'determined'), pose: t => choc({ ...MP.sitFloor() }), take: { s: 1, at: [lerp(96, 40, e), lerp(-120, -262, e)], hand: 'grip', prop: c => { Z.ell(c, 0, -26, 40, 30, '#6b3a22', 6); Z.ell(c, -4, -42, 34, 13, '#4a2413', 0); } } })); }
    else if (on(t, 'p333', 'p334')) out.push(who('hero', .1, 1.05, { dir: PI, exp: 'dizzy', draw: (c, s, M) => { c.save(); c.translate(-330, -204); c.rotate(PI / 2); C.figure(c, 'hero', { ...M, ...choc({}), t, yaw: 0, bodyYaw: 0, pitch: -.1, armL: { hand: [-66, -300 + 8 * Math.sin(t * 3)], bend: -1, pose: 'flat' }, armR: { hand: [150, -430], bend: 1 } }, s); c.restore(); }, o: { shadow: 0 } }));
    else if (t >= T('p334')) { const ho = up(t, 'p341', .5), b = t >= T('p340'); out.push(who('hero', -.35, 1.15, { at: step(t, [-.2, -1], 'p336', [-1.9, 3.5], 'p340', [.1, -1]), exp: step(t, 'determined', 'p340', 'thinking', 'p341', 'angry', 'p341+.8', 'worried', 'p343', 'soft', 'p344', 'sad'), take: b && t < T('p342') ? { s: 1, at: [lerp(62, 212, ho), lerp(-330, -440, ho)], prop: mugH, hand: 'grip' } : undefined })); }
    if (on(t, 'p312', 'p318')) out.push(goer('dad', path(t, 'p312-.1', [[2.75, 1.55], D1], { b: 'p312.e-.2', run: 1 }), { at: step(t, [0, .8], 'p313', M1), exp: step(t, 'panic', 'p313', 'shock', 'p316', 'stunned'), go: { exp: 'panic' }, carry: 1, take: { s: 1, at: [112, -420], prop: mop } }));
    if (on(t, 'p313', 'p318')) out.push(who('mom', ...M1, { y: kn ? -.42 : 0, at: kn ? step(t, [-.3, .3], 'p315', D1) : D1, exp: step(t, 'determined', 'p314', 'thinking', 'p315', 'tears', 'p316', 'laughing'), pose: t => t < T('p314') ? MP.pointAt([150, -420]) : on(t, 'p314', 'p315') ? { pitch: .2 } : {} }));
    if (on(t, 'p318', 'p322')) { out.push(who('mom', ...M2, { at: step(t, [0, .8], 'p321', [-1.6, .8]), exp: step(t, 'soft', 'p321', 'smile'), take: t >= T('p321') ? { s: -1, at: [-30, -520], prop: Z.phone } : undefined })); out.push(who('dad', 1.35, 1.15, { at: [.3, .75], exp: 'thinking', pose: MP.crossArms() })); out.push(who('lily', .02, 1.20, { at: [-.4, .7], exp: 'shock', pose: MP.pointAt([-120, -250]) })); }
    if (on(t, 'p324', 'p325')) { out.push(who('mom', ...FR, { at: [1.0, 2.4], exp: 'angry', pose: MP.crossArms() })); out.push(who('dad', .75, 2.95, { at: FR, exp: 'shocked', pose: MP.cover ? MP.cover() : {} })); out.push(who('lily', .32, 1.35, { at: FR, exp: 'shocked', pose: MP.cover ? MP.cover() : {} })); }
    if (on(t, 'p326', 'p329')) out.push(who('mom', 1.52, 3.02, { at: step(t, [2.6, 3.9], 'p327', [1.1, 1.6]), exp: step(t, 'shock', 'p327', 'tears', 'p328', 'love'), take: t >= T('p327') ? { s: 1, at: [20, -380], hand: 'flat' } : undefined }));
    if (on(t, 'p329', 'p330')) out.push(goer('mom', path(t, 'p329-.1', [[1.35, 3.45], [1.45, 1.75]], { v: 1.0 }), { at: [.9, .4], exp: 'laughing', carry: 1, go: { exp: 'laughing' }, take: [{ s: -1, at: [-66, -330], hand: 'flat' }, { s: 1, at: [66, -330], hand: 'flat', prop: c => { c.translate(-66, -66); c.scale(.9, .9); cakeD(c); } }] }));
    if (on(t, 'p332', 'p333')) out.push(who('mom', .95, 3.05, { at: [.4, 1.2], exp: 'smile', take: [{ s: -1, at: [-56, -320], hand: 'grip', prop: c => { Z.ell(c, 62, -32, 82, 20, '#4a2413', 6); c.beginPath(); c.moveTo(-22, -32); c.quadraticCurveTo(-10, 44, 62, 46); c.quadraticCurveTo(134, 44, 146, -32); c.closePath(); c.fillStyle = '#5f8f86'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); } }, { s: 1, at: [44 + 24 * Math.sin(t * 8), -400 + 10 * Math.cos(t * 8)], hand: 'grip', prop: c => { Z.line(c, [[0, 0], [0, 60]], 13, INK); Z.line(c, [[0, 0], [0, 60]], 6, '#c58a52'); } }] }));
    return out; } });
const flash = (c, v, K, t) => { const q = t - T('p321+.45'); if (q > 0 && q < .5) fill(c, `rgba(255,255,255,${.95 * (1 - q / .5)})`); };
const sip = scene({ sc: 'supper2', things: t => [Z.chairs(), Z.glasses()], who: t => [who('mom', .55, 1.15, { at: [.2, -1], exp: 'calm', take: { s: 1, at: [54, lerp(-400, -500, up(t, 'p339+2.5', .4))], prop: mugH, hand: 'grip' } })] });
const room8 = scene({ sc: 'room', things: t => [PR.curtains(t), ...Z.roomDoor(1.25, { sign: 1 }), PR.messy(), prints([[2.35, 1.0], [.4, 1.7]], path(t, 'p311-.2', [[2.35, 1.0], [.4, 1.7]], { b: 'p311.e' }).d)], who: t => [goer('hero', path(t, 'p311-.2', [[2.35, 1.0], [.4, 1.7]], { b: 'p311.e' }), { at: [.1, .2], exp: 'smug', carry: 1, pose: { prop: MUD }, go: { exp: 'smug' } })] });
const tiles = (c, s = 420) => { for (let i = -1; i < 6; i++) for (let j = -1; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#f0ead8' : '#9dbcae'; c.fillRect(i * s - 60, j * s - 120, s, s); } }, sole = (c, x, y, s, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); Z.ell(c, 0, -70, 88, 128, '#5a3a22', 0); Z.ell(c, 0, 132, 68, 76, '#5a3a22', 0); for (let i = 0; i < 5; i++) Z.line(c, [[-56 + 6 * i % 9, -140 + i * 36], [0, -124 + i * 36], [56, -140 + i * 36]], 11, '#8a6240'); for (let i = 0; i < 3; i++) Z.line(c, [[-40, 104 + i * 28], [40, 104 + i * 28]], 10, '#8a6240'); c.restore(); };
const momHand = (c, x, y, a, pose = 'flat') => Q.sleeve(c, [[x + 900, y + 760], [x + 560, y + 420], [x + 230, y + 120]], 270, { col: Z.TEAL, n: 'mh' + pose, x, y, a, pose, side: -1, s: 5.4 });
const measure = (c, u, X, t) => { tiles(c); const k = up(t, 'p314+.7', .8); sole(c, W * .42, H * .50, 1.9, .05); momHand(c, lerp(W * .95, W * .60, k), lerp(H * .95, H * .50, k), -.9, 'open'); vig(c, .3, '30,20,10'); };
const taping = (c, u, X, t) => { tiles(c); sole(c, W * .5, H * .5, 1.55, .05); const k = clamp((t - T('p317+.05')) / .95), P = [[W * .5 - 300, H * .5 - 420], [W * .5 + 300, H * .5 - 420], [W * .5 + 300, H * .5 + 420], [W * .5 - 300, H * .5 + 420], [W * .5 - 300, H * .5 - 420]]; let n = k * 4, e = P[0]; for (let i = 0; i < 4 && n > 0; i++, n--) { const f = Math.min(1, n), A = P[i], B = P[i + 1]; e = [lerp(A[0], B[0], f), lerp(A[1], B[1], f)]; Z.line(c, [A, e], 66, INK); Z.line(c, [A, e], 52, '#f6c932'); } if (k < 1) momHand(c, e[0] + 40, e[1] + 30, -.5, 'grip'); vig(c, .3, '30,20,10'); };
const help = (c, t, seen) => { tiles(c); const n = 40; c.beginPath(); for (let k = 0; k <= n; k++) { const a = k / n * 2 * PI, q = 1 + .09 * Math.sin(a * 5) + .05 * Math.sin(a * 9 + 1); c.lineTo(W / 2 + Math.cos(a) * 820 * q, H / 2 + Math.sin(a) * 400 * q); } c.closePath(); c.fillStyle = '#5a3a22'; c.fill(); Z.ell(c, W * .32, H * .30, 130, 32, 'rgba(255,255,255,.10)', 0); if (!seen) { for (let i = 0; i < 9; i++) Z.ell(c, W * (.24 + .07 * i), H * (.45 + .18 * hash(i)), 60 + 40 * hash(i * 3), 24, 'rgba(138,98,64,.55)', 0); vig(c, .3, '30,20,10'); return; } const G = { H: [[[0, 0], [0, 300]], [[0, 150], [160, 150]], [[160, 0], [160, 300]]], E: [[[0, 0], [0, 300]], [[0, 0], [150, 0]], [[0, 150], [125, 150]], [[0, 300], [150, 300]]], L: [[[0, 0], [0, 300], [150, 300]]], P: [[[0, 300], [0, 0], [110, 6], [150, 76], [110, 146], [0, 152]]] }; let q = clamp((t - T('p319')) / 1.45) * 9, tip = null, x = W / 2 - 510; for (const l of 'HELP') { for (const s of G[l]) { const f = clamp(q); q -= 1; if (f <= 0) continue; const P = s.map(p => [x + p[0], H / 2 - 150 + p[1]]), m = (P.length - 1) * f, a = P.slice(0, Math.floor(m) + 1), i = Math.floor(m); if (i < P.length - 1) a.push([lerp(P[i][0], P[i + 1][0], m - i), lerp(P[i][1], P[i + 1][1], m - i)]); Z.line(c, a, 50, '#c9a06e'); if (f < 1) tip = a[a.length - 1]; } x += 270; } if (tip) Q.sleeve(c, [[tip[0] + 800, tip[1] + 800], [tip[0] + 640, tip[1] + 480], [tip[0] + 380, tip[1] + 200]], 300, { col: ['#ff7a00', 'rgba(217,91,0,.75)', 'rgba(255,170,90,.8)'], n: 'hp', x: tip[0] + 270, y: tip[1] + 120, a: -2.95, pose: 'point', side: -1, s: 5.2 }); vig(c, .3, '30,20,10'); };
const bigCake = (c, u, X, t) => { c.save(); c.translate(W / 2, H * .55); c.scale(4.5 + .1 * u, 4.5 + .1 * u); c.shadowColor = 'rgba(8,10,40,.35)'; c.shadowBlur = 30; cakeD(c); c.restore(); };
const broccoli = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); Z.box(c, -26, 20, 52, 110, 16, '#a9cf7a', 7); for (const [a, b, r] of [[-62, 6, 50], [62, 6, 50], [-32, -42, 54], [34, -44, 52], [0, 0, 56]]) Z.ell(c, a, b, r, r * .9, '#4f8f3a', 7); for (const [a, b] of [[-40, -50], [20, -60], [50, 0], [-60, 10], [0, 10]]) Z.ell(c, a, b, 15, 11, '#79b85a', 0); c.restore(); };
const inFridge = (c, u, X, t) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#eefaff'); g.addColorStop(1, '#bfe0ee'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.translate(W * .5, H * .50); c.scale(3.0, 3.0); cakeD(c); c.restore(); for (const y of [H * .10, H * .74]) Z.box(c, -30, y, W + 60, 26, 4, '#f8fdff', 8); Z.box(c, 90, H * .74 - 420, 210, 420, 16, '#ffffff', 9); c.fillStyle = '#4f8fd0'; c.fillRect(96, H * .74 - 360, 198, 110); Z.txt(c, 'MILK', 195, H * .74 - 304, 70, '#fff'); Z.box(c, W - 270, H * .74 - 330, 170, 330, 40, '#e2603c', 9); Z.txt(c, 'KETCHUP', W - 185, H * .74 - 150, 32, '#fff'); const k = up(t, 'p324+.2', 1.0); for (const [x, s, d] of [[.34, 2.0, -1], [.46, 2.2, 0], [.58, 2.1, 0], [.69, 1.9, 1]]) broccoli(c, W * x + d * 300 * (1 - k) + (d ? 0 : 0), lerp(H * 1.3, H * .74 - 128 * s, k), s); vig(c, .3, '20,60,90'); };
const LAMP = [TB.x, 1.95, TB.z], MS = [SEAT.mom[0], SEAT.mom[1]], DB = [SEAT.mom[0] + .62, SEAT.mom[1] - .02], HM = [-1.95, 1.25];
const blanket = k => (c, ink, l) => { if (l !== 'top' || k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(0, -60 * (1 - k)); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 22, -668); c.bezierCurveTo(q * 120, -690, q * 168, -620, q * 176, -500); c.lineTo(q * 184, -300); c.lineTo(q * 84, -290); c.bezierCurveTo(q * 92, -470, q * 70, -580, q * 22, -668); c.closePath(); c.fillStyle = '#6f8fd0'; c.fill(); c.lineWidth = ink; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); for (const y of [-560, -450, -340]) Z.line(c, [[q * 104, y], [q * 172, y + 6]], 9, '#dfe8fa'); } c.restore(); };
const mid = scene({ sc: 'supper2', hour: 'mid', lamp: LAMP, dust: 0, shaft: 0, things: t => [Z.nightOut(), Z.chairs(), Z.clock(11, 58), PK, tapes(8, 1), CEIL, plate3(...AT.moro, 1), plate3(TB.x + .2, TB.z + .05, 0)],
  who: t => { const bl = up(t, 'p350+.5', .7), up2 = on(t, 'p350+4.0', 'p351'); return [who('hero', ...HM, { at: step(t, MS, 'p349', AT.moro, 'p350', DB, 'p351', [-1.6, -1]), exp: step(t, 'sad', 'p351', 'sideeye', 'p352', 'sad'), pose: t => on(t, 'p351', 'p352') ? { pitch: -.32 } : {} }), who('mom', ...MS, { sit: 1, at: step(t, AT.moro, 'p352', [-.4, 1.0]), exp: step(t, 'sad', 'p350+.7', 'soft', 'p350+2.4', 'sad', 'p352', 'brave', 'p353', 'tears'), pose: { pitch: t < T('p352') ? .08 : 0, prop: bl > 0 ? blanket(bl) : undefined } }), t >= T('p350') && who('dad', ...DB, { at: step(t, MS, 'p350+2.4', [-.5, .6], 'p350+4.0', [.5, 2.0], 'p351', MS), exp: step(t, 'soft', 'p350+2.4', 'shocked', 'p352', 'soft'), pose: t => up2 ? { pitch: -.3 } : {}, hold: t < T('p350+2.0') || t > T('p352') ? { p: [MS[0] + .04, 1.02, MS[1] - .02], hand: 'flat', k: t < T('p352') ? up(t, 'p350+.3', .4) : 1, free: 1 } : undefined })].filter(Boolean); } });
const nightS = scene({ sc: 'stairs', hour: 'night', things: t => [Z.frontIn(), Z.landDoor(1.3, { sign: 1 }), prints([[.82, 1.0], [-.25, .2], [-1.25, -.5]], 9, UP)] });
const shelfMug = (o = {}) => (c, u, X, t) => shelf(c, t, c => { const q = o.f ? o.f(t, u) : {}; mugBig(c, W * .5 + (q.x || 0), H * .69 - 130 * (q.s || 1.5) + (q.y || 0), q.s || 1.5, q.r || 0, q.h ?? 1); if (q.hand) q.hand(c); });
Object.assign(KEEP, { day8: day, mid }); Object.assign(Z, { mop, cakeD, mugH, mugBig, tapes, PK, CEIL, plate3, blanket, choc, MIDL: LAMP, HM });
const SOUND = `
p311 0 footstep_wood_003 .6, .3 footstep_wood_004 .6, .6 footstep_wood_000 .6
p312 .1 footstep_wood_001 .6, .35 footstep_wood_002 .6, .6 footstep_wood_003 .6
p315 music calm
p316 .0 gasp-1 .5
p317 .1 163-paper-tear .6
p318 music playful
p319 .2 props-splash .25
p321 .45 click-mouse-medium .8
p324 .3 doorOpen_2 .4
p325 .1 eat-4 .6, .7 eat-4 .5
p326 .1 doorOpen_2 .5
p327 music sad
p327 .1 heartbeat-1 .5
p329 music playful
p330 .1 eat-4 .6, .8 eat-4 .5
p332 .1 porcelain-1 .4
p333 .3 impactSoft_heavy_000 .6
p334 .2 166-pencil-write .5
p337 music calm
p340 .1 porcelain-3 .4
p341 music tense
p342 .9 porcelain-3 .5
p342 music calm
p345 .3 crickets-1 .3
p345 music sad
p345 .8 clock_tick-3 .4
p350 .5 whoosh-medium-soft .25
`;
const KB = cam([.2, 1.5, 2.5], [2.5, 2.15, 4.5], .9, { push: 0 });
module.exports = film(8, [
  sh('p311', room8, cam([-.95, 1.05, .35], [1.1, .70, 1.35], .88)),
  sh('p312', day, cam([-.75, 1.40, -.15], [1.35, .82, 1.75], .80)),
  sh('p313', day, near('mom', { w: PI - .25, r: 1.6, h: .02, dy: -.14, f: .94 })),
  own('p314', insert(day, KB, measure, 0)),
  sh('p315', day, near('mom', { w: PI + .35, r: 1.35, h: .06, dy: -.06, f: .98 })),
  sh('p316', day, near('mom', { w: PI - .45, r: 1.35, h: .02, dy: -.06, f: 1.0, push: .08 })),
  own('p317', insert(day, KB, taping, 0)),
  sh('p318', day, cam([-2.15, 1.70, -.45], [.15, .62, 1.15], .80)),
  own('p319', insert(day, KB, (c, u, X, t) => help(c, t, 1), 0)),
  own('p320', insert(day, KB, (c, u, X, t) => help(c, t, 0), 0)),
  sh('p321', day, near('mom', { w: PI + .45, r: 1.6, h: .02, dy: -.14, f: .94 }), { over: flash }),
  sh('p322', day, near('hero', { w: PI - .2, r: 1.4, h: .03, dy: -.12, f: .96 })),
  own('p323', insert(day, KB, bigCake)),
  own('p324', insert(day, KB, inFridge, 0)),
  sh('p324+1.8', day, cam([.95, 1.35, .15], [1.25, 1.0, 2.9], .86)),
  sh('p325', day, cam([.85, .95, 1.05], [1.38, .55, 2.8], .96)),
  sh('p326', day, cam([2.05, 1.45, 1.25], [2.18, .92, 3.5], .88)),
  sh('p327', day, near('mom', { w: PI + .25, r: 1.5, h: .02, dy: -.14, f: .96 })),
  sh('p328', day, near('mom', { w: PI - .30, r: 1.4, h: .02, dy: -.10, f: 1.0, push: .08 })),
  sh('p329', day, cam([.75, 1.35, .05], [1.38, 1.0, 2.6], .92)),
  sh('p330', day, cam([.85, .90, -.55], [.45, .46, 1.15], .98)),
  sh('p331', day, near('hero', { w: PI + .35, r: 1.25, h: -.20, dy: -.16, f: .96 })),
  sh('p332', day, near('mom', { w: PI + .2, r: 1.6, h: .02, dy: -.20, f: .92 })),
  sh('p333', day, cam([.05, 1.15, -1.0], [-.05, .30, 1.1], .92)),
  own('p334', insert(day, KB, (c, u, X, t) => Z.handShot(c, t, [19, 13]))),
  sh('p335', day, near('hero', { w: PI + .7, r: 1.4, h: .03, dy: -.10, f: .96 })),
  own('p336', insert(day, KB, shelfMug({ f: (t, u) => ({ s: 1.25 + .05 * u }) }), 0)),
  own('p337', insert(day, KB, shelfMug({ f: (t, u) => ({ s: 1.9 + .05 * u, y: 40 }) }), 0)),
  own('p338', insert(day, KB, (c, u, X, t) => mugBig(c, W / 2 - 30, H * .52, 2.7, PI * up(t, 'p338+.35', .6) + PI * up(t, 'p338.e-.15', .5), 1))),
  own('p339', insert(day, KB, (c, u, X, t) => mugBig(c, W / 2 - 30, H * .52, 2.7 + .06 * u, .02 * Math.sin(u * 2), 1))),
  sh('p339+1.7', sip, near('mom', { w: PI + .1, r: 1.35, h: .02, dy: -.10, f: .98 })),
  sh('p340', day, near('hero', { w: PI + .3, r: 1.4, h: .03, dy: -.12, f: .96 })),
  sh('p341', day, cam([.15, .62, -1.15], [-.12, .66, 1.1], .98)),
  own('p342', insert(day, KB, shelfMug({ f: (t, u) => { const k = up(t, 'p342+.1', .8), h = lerp(-1, 1, up(t, 'p342+1.35', .7)), mv = 1 - up(t, 'p342+2.2', .5); return { s: 1.7, y: -240 * (1 - k), h, hand: c => { if (mv > 0) Q.sleeve(c, [[W + 260, H + 300], [W * .86 + 300 * (1 - mv), H * .88], [W * .70 + 500 * (1 - mv), H * .66 - 240 * (1 - k)]], 300, { col: ['#ff7a00', 'rgba(217,91,0,.75)', 'rgba(255,170,90,.8)'], n: 'mg', x: W * .62 + 500 * (1 - mv), y: H * .56 - 240 * (1 - k), a: -1.3, pose: 'grip', side: -1, s: 5.0 }); } }; } }), 0)),
  sh('p343', day, near('hero', { w: PI + .8, r: 1.3, h: .03, dy: -.10, f: .98 })),
  sh('p345', mid, cam([-2.35, 1.55, .30], [.05, .92, 2.05], .86, { push: .09 })),
  sh('p346', mid, near('mom', { w: PI + .62, r: 1.45, h: .05, dy: -.14, f: .96 })),
  sh('p347', nightS, cam([-.55, 1.30, 4.15], [.12, 1.02, 6.4], .92, { push: .10 })),
  sh('p348', nightS, cam([.95, UP + 1.25, -2.05], [-1.15, UP + .80, -.25], .88, { push: .07 })),
  sh('p349', mid, cam([-.82, 1.34, 1.02], [AT.moro[0], .78, AT.moro[1]], .98, { push: .1 })),
  sh('p350', mid, cam([-.25, 1.42, .30], [.82, 1.05, 2.1], .92)),
  sh('p350+2.5', mid, cam([2.55, 1.80, .30], [-.35, .22, 1.25], .84)),
  sh('p350+4.0', mid, cam([-1.0, .95, .75], [.38, 2.45, 2.2], .80)),
  sh('p351', mid, near('hero', { w: PI + .2, r: 1.35, h: -.10, dy: -.04, f: .96 })),
  sh('p352', mid, near('mom', { w: PI + .45, r: 1.35, h: .02, dy: -.10, f: .98, push: .07 })),
  sh('p353', mid, cam([-.05, 1.35, .45], [.78, 1.02, 2.15], 1.0, { push: .07 })),
], SOUND);
