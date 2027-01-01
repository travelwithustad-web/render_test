// speed test: the first 30 seconds
const Z = { ...require('../things'), ...require('../links') }, { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, flat, K2, TN, X2, PO, PR, mk, C, MP, D, POSE, UP, W, H, PI, INK, lerp, clamp, io, font, HOUR, vig, fill } = Z;
// ---------- Saturday, Main Street. Mom left of the pole, MORO right of it, the man comes from the right
const MOM = [.80, -2.95], ME = [-.92, -2.85], MAN = [-2.15, -2.75], P2 = [0, .80, PO[2]];
const wave = t => ({ ...MP.wave(t) }), street = scene({ sc: 'town', dust: 0, shaft: 0, focus: 3,
  things: t => [K2.posterAt(...PO, 0), ...(t > T('p6+.55') ? [K2.posterAt(.02, .78, PO[2], 0, { rz: .05 })] : [])], more: (t, k) => Z.town(t, k, { bt: -1, bx: -6 }),
  who: t => { const m2 = on(t, 'p6', 'p7+.3'), man = path(t, 'p7-.6', [[-6.4, -2.55], MAN], { b: 'p7.e+.1' }), pt = up(t, 'p13+.35', .3) * (1 - up(t, 'p13.e+.2', .4)), look = step(t, [0, 0], 'p7.e', [PO[0], PO[2]], 'p9', ME, 'p10', [PO[0], PO[2]], 'p11', ME, 'p13+1.3', MOM, 'p16', [-3, -14]);
    return [who('hero', ...ME, { at: step(t, MOM, 'p7+.5', MAN, 'p12', MOM, 'p16+.4', [0, -1]), exp: step(t, 'laughing', 'p4', 'worried', 'p6', 'sad', 'p8', 'neutral', 'p9+.3', 'smile', 'p12', 'sad', 'p13', 'smile', 'p15+.5', 'shocked', 'p16', 'sad'), pose: t => t < T('p3.e') || on(t, 'p9+.2', 'p10+.4') ? MP.wave(t) : {}, hold: on(t, 'p4-.1', 'p6') ? { p: [.28, .72, -2.95], arm: 'armL', hand: 'open', k: up(t, 'p4-.1', .3), free: 1 } : undefined }),
      who('mom', ...MOM, { at: step(t, [-.4, -3.1], 'p13+1.9', MAN), exp: step(t, 'fret', 'p14', 'brave', 'p16', 'fret'), body: .45, hold: t < T('p13+1.8') ? { p: m2 || t > T('p7') ? [.25, .68 + .05 * (1 - up(t, 'p6+.2', .4)), -3.1] : [.26, 1.13 + .03 * Math.sin(t * 5) * (t < T('p2') ? 1 : 0), -3.1], arm: 'armR', hand: 'flat', ang: -.75, k: m2 && t < T('p6+.25') ? .55 : 1, free: 1 } : undefined }),
      // three strangers look at the poster and walk on
      ...(t < T('p16') ? [['walt', -1.98, -3.15, 3, 'sad'], ['bea', -2.55, -2.92, 7, 'fret']].map(([w, x, z, i, e]) => goer(w, path(t, 'p2+.1', [[x, z], [x - .5, -2.62 - .2 * (i > 5)], [-24, -2.5 - .2 * (i > 5)]], { v: 1.15 }), { raw: 1, body: .8, at: [PO[0], PO[2]], exp: e, pose: t => t < T('p2+.1') ? POSE.stand(w, t, i) : {}, go: { exp: e } })) : []),
      t < T('p16') && goer('cole', t < T('p4') ? path(t, 0, [[3.7, -2.9], [1.78, -2.66]], { b: 'p3+.5' }) : path(t, 'p4', [[1.78, -2.66], [1.72, -.85], [-1.6, -.85], [-5, -2.3], [-24, -2.3]], { v: 1.5 }), { raw: 1, body: .8, at: [PO[0], PO[2]], exp: 'worried', pose: t => t < T('p4') ? POSE.stand('cole', t, 5) : {}, go: { exp: 'sad' } }),
      t > T('p7-.7') && goer('passer', man, { at: look, exp: step(t, 'neutral', 'p8', 'worried', 'p9', 'shock', 'p10', 'shock', 'p11', 'worried', 'p13', 'shock', 'p15', 'dizzy'), hold: pt > 0 ? { p: [ME[0] - .18, .98, ME[1]], arm: 'armR', hand: 'point', ang: 0, k: pt, free: 1 } : undefined })].filter(Boolean); } });
const wideS = cam([1.75, 1.40, -.45], [-.45, 1.0, -3.1], .84, { to: [[1.0, 1.28, -.95], [-.10, 1.05, -3.1], .96] });
const hand = (c, t, nums) => Z.handShot(c, t, nums);
const SOUND = '';
module.exports = film(1, [
  sh('p1', street, wideS),
  sh('p3', street, cam([-2.35, .92, -1.15], [-.28, .84, -3.0], .95, { to: [[-2.1, .90, -1.3], [-.34, .84, -3.0]] })),
  sh('p4', street, cam([-1.45, 1.02, -1.62], [-.78, .74, -2.9], 1.0), { over: Z.sayTxt([["I'M", 0], ['RIGHT', .20], ['HERE', .46]], 'p5', 'p5.e+.04') }),
  sh('p6', street, cam([1.15, .95, -1.35], [.28, .88, -3.05], 1.0)),
  sh('p7', street, cam([-.35, 1.25, -.45], [-1.05, .98, -3.0], .84, { to: [[-.65, 1.22, -.55], [-1.05, .98, -3.0], .9] })),
  sh('p9', street, cam([.05, 1.18, -1.75], [-1.75, 1.02, -2.82], .92)),
  sh('p11', street, near('hero', { a: -.55, r: 1.5, h: -.08, dy: -.05, f: .92 })),
  sh('p12', street, cam([2.1, 1.45, -1.55], [-.1, .98, -3.0], .98, { to: [[1.9, 1.35, -1.7], [-.1, .96, -3.0], 1.05] })),
  sh('p13', street, cam([-.9, 1.18, -.62], [-.95, 1.0, -3.0], .80)),
  sh('p14', street, cam([.15, 1.38, -1.55], [.74, 1.10, -2.95], 1.0)),
  sh('p16', street, cam([-1.2, 1.3, -1.05], [-.6, 1.5, -3.2], .74)),
  sh('p16+.85', { ...street, who: () => [] }, cam([-1.2, 2.75, -1.05], [-.9, 7.2, -12], .8, { to: [[-1.2, 2.75, -1.05], [-.7, 9.0, -12], .8] })),
  own('p17', insert(street, cam([-.6, 1.2, -1.0], [-.9, .7, -3.0], .9), (c, u, X, t) => hand(c, t, 25))),
  own('p19', insert(street, cam([-.6, 1.2, -1.0], [-.9, .7, -3.0], .9), (c, u, X, t) => hand(c, t, [26, 25])))
], SOUND);
