// things that move in MORO's room
const { Mesh } = require('../../engine/r3'), RM = require('./room'), PI = Math.PI, SK = require('path').join(__dirname, '../..'), { hash, lerp, clamp } = require(SK + '/engine/core');
const mk = f => { const m = new Mesh(); f(m); return m; }, B = { w: .46, h: .30, d: .50 };
const WD = { tex: 'box', noLm: 1 }, FR = { tex: 'boxfront', noLm: 1 }, IRON = { col: '#4a4650', noLm: 1 }, VEL = { col: '#8a2340', noLm: 1, two: 1 };
// the old wooden box. (x, z) centre of its floor, lid 0..1.9 rad, glow 0..1 through the crack, name tag looks to -x
function box(x, z, o = {}) { const { w, h, d } = B, T = .022, m = mk(m => m.at(x, o.y || 0, z, [o.rx || 0, o.ry || 0, o.rz || 0], m => {
  m.box(-w / 2, 0, -d / 2, -w / 2 + T, h, d / 2, { all: WD, left: FR }, .004); m.box(w / 2 - T, 0, -d / 2, w / 2, h, d / 2, WD, .004); m.box(-w / 2, 0, -d / 2, w / 2, h, -d / 2 + T, WD, .004); m.box(-w / 2, 0, d / 2 - T, w / 2, h, d / 2, WD, .004); m.box(-w / 2, 0, -d / 2, w / 2, T, d / 2, { col: '#5a3620', noLm: 1 }, 0);
  for (const [a, b] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) { m.box(a - .012, 0, b - .012, a + .012, h, b + .012, IRON, .003); }
  m.quad([-w / 2 + T, T + .004, -d / 2 + T], [0, 0, d - T * 2], [w - T * 2, 0, 0], VEL); for (const s of [-1, 1]) { m.quad([-w / 2 + T, T, s * (d / 2 - T - .002)], [w - 2 * T, 0, 0], [0, h - T, 0], VEL); m.quad([s * (w / 2 - T - .002), T, -d / 2 + T], [0, 0, d - 2 * T], [0, h - T, 0], VEL); }
  if (o.glow) m.box(-w / 2 - .003, h - .004, -d / 2 - .003, w / 2 + .003, h + .012, d / 2 + .003, { col: '#ffc95a', emi: 3.4 * o.glow, noLm: 1, noShadow: 1 }, 0);
  m.at(w / 2, h + .012, 0, [0, 0, -(o.lid || 0)], m => { m.box(-w - .014, 0, -d / 2 - .014, .008, .05, d / 2 + .014, WD, .01); for (const s of [-1, 1]) m.box(-w - .02, -.002, s * d * .3 - .02, .012, .056, s * d * .3 + .02, IRON, .004); });
  if (!o.noKnob) for (const s of [-1, 1]) m.at(-w / 2 - .006, .145, .15 * s, [0, 0, PI / 2], m => m.cyl(.018, .014, IRON, 10));
})); return m; }
// rope handle from the front of the box to a hand at p (or hanging down). keeps both ends on the iron eyes
function rope(x, z, p, k = 1) { const a = [x - B.w / 2 - .02, .145, z - .15], b = [x - B.w / 2 - .02, .145, z + .15], C = p || [x - B.w / 2 - .05, .035, z]; return mk(m => m.tube([...Array(17)].map((_, i) => { const t = i / 16, u = 1 - t, q = [0, 1, 2].map(j => u * u * a[j] + 2 * u * t * (2 * C[j] - (a[j] + b[j]) / 2) + t * t * b[j]); return q; }), .013, { col: '#d9b67a' }, 7)); }
// curtains in the window, blown by the morning air
const curtains = (t, w = 1) => mk(m => { const { z0, z1, y1 } = RM.WIN; m.at(0, 0, 0, 0, m => m.tube([[-2.50, y1 + .17, z0 - .32], [-2.50, y1 + .17, z1 + .32]], .014, { col: '#7a4a2a' }, 8)); for (const [a, b, s] of [[z0 - .26, z0 + .20, 0], [z1 - .20, z1 + .26, 2]]) m.sheet((u, v) => { const q = v * v * w, wv = .05 * Math.sin(t * 1.7 + v * 2.4 + s) + .03 * Math.sin(t * 2.9 + u * 3 + s); return [-2.50 + .028 * Math.sin(u * 28) * (1 - .3 * v) + q * (.10 + wv * 2.2), y1 + .16 - v * 1.62, lerp(a, b, u) + q * .05 * Math.sin(t * 1.3 + s)]; }, 26, 9, { tex: 'curtain', two: 1 }, [1, 1.6]); });
// blanket over someone asleep, rises and falls with the breath
const lump = (t, k = 1) => mk(m => { const br = 1 + .05 * Math.sin(t * 2.1); m.sheet((u, v) => { const X = (u - .5) * 2, g = Math.exp(-(((u - .5) / .25) ** 4)), e = Math.min(1, v / .10) * Math.min(1, (1 - v) / .5 + .72), y = .752 + k * br * g * (.40 - .10 * Math.sin(v * 3) * (1 - v)) * Math.min(1, .35 + e * .65) * (v < .12 ? v / .12 : 1) + .010 * Math.sin(u * 21 + v * 7) * Math.sin(v * 19); return [1.625 + X * .60, y, lerp(2.26, 3.74, v)]; }, 26, 26, { tex: 'quilt' }, [2.3, 1.9]); });
// blanket thrown aside: an empty bed
const messy = () => mk(m => m.sheet((u, v) => [1.10 + u * 1.12, .752 + .11 * Math.max(0, Math.sin(v * 7 + u * 2.2)) * Math.sin(PI * u) + .06 * Math.sin(u * 9 + v * 3) * Math.sin(v * 8), lerp(2.3, 3.25, v)], 24, 24, { tex: 'quilt' }, [2.3, 1.4]));
// door. a = 0 closed, 1.3 = open into the hall
const door = (a = 0) => mk(m => m.at(2.60, 0, 1.45, [0, a, 0], m => { m.box(-.02, .01, -.9, .025, 2.05, 0, { col: '#f3ead6', noLm: 1 }, .006); for (const [y0, y1] of [[.15, .85], [1.0, 1.9]]) for (const z of [-.8, -.4]) m.box(-.028, y0, z, -.015, y1, z + .3, { col: '#e6dac0', noLm: 1 }, .008); m.at(-.055, .98, -.83, 0, m => m.ball(.032, .032, .032, { col: '#e0b04a' }, 12, 8)); }));
const loose = (list) => mk(m => { for (const [x, y, z, r, i, s = 1] of list) m.at(x, y, z, r, m => { const c = RM.book[i % RM.book.length], w = .20 * s, d = .15 * s, h = .034 * s + .012 * hash(i); m.box(-w / 2, -h / 2, -d / 2, w / 2, h / 2, d / 2, { all: { col: c, noLm: 1 }, front: { col: '#f3ead2', noLm: 1 }, right: { col: '#f3ead2', noLm: 1 } }, .004); m.box(-w / 2 + .03, h / 2, -d * .25, w / 2 - .05, h / 2 + .002, d * .1, { col: '#fff3cf', noLm: 1 }, 0); }); });
// the pile on the shelf under the window, waiting to fall
const PILE = [[-2.40, .625, 2.16, [0, .1, 0], 0], [-2.41, .668, 2.15, [0, -.15, 0], 2], [-2.39, .71, 2.17, [0, .25, 0], 1], [-2.40, .752, 2.16, [0, -.05, 0], 7], [-2.41, .795, 2.15, [0, .3, 0], 4]];
module.exports = { mk, B, box, rope, curtains, lump, messy, door, loose, PILE };
