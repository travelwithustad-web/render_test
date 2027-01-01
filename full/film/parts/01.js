const Z = { ...require('../things'), ...require('../links') }, { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, flat, K2, TN, X2, PO, PR, mk, C, MP, D, POSE, UP, W, H, PI, INK, lerp, clamp, io, font, HOUR, vig, fill } = Z;
const MOM = [.80, -2.95], ME = [-.92, -2.85], MAN = [-2.15, -2.75], P2 = [0, .80, PO[2]];
const wave = t => ({ ...MP.wave(t) }), street = scene({ sc: 'town', dust: 0, shaft: 0, focus: 3,
  things: t => [K2.posterAt(...PO, 0), ...(t > T('p6+.55') ? [K2.posterAt(.02, .78, PO[2], 0, { rz: .05 })] : [])], more: (t, k) => Z.town(t, k, { bt: -1, bx: -6 }),
  who: t => { const m2 = on(t, 'p6', 'p7+.3'), man = path(t, 'p7-.6', [[-6.4, -2.55], MAN], { b: 'p7.e+.1' }), pt = up(t, 'p13+.35', .3) * (1 - up(t, 'p13.e+.2', .4)), look = step(t, [0, 0], 'p7.e', [PO[0], PO[2]], 'p9', ME, 'p10', [PO[0], PO[2]], 'p11', ME, 'p13+1.3', MOM, 'p16', [-3, -14]);
    return [who('hero', ...ME, { at: step(t, MOM, 'p7+.5', MAN, 'p12', MOM, 'p16+.4', [0, -1]), exp: step(t, 'laughing', 'p4', 'worried', 'p6', 'sad', 'p8', 'neutral', 'p9+.3', 'smile', 'p12', 'sad', 'p13', 'smile', 'p15+.5', 'shocked', 'p16', 'sad'), pose: t => t < T('p3.e') || on(t, 'p9+.2', 'p10+.4') ? MP.wave(t) : {}, hold: on(t, 'p4-.1', 'p6') ? { p: [.28, .72, -2.95], arm: 'armL', hand: 'open', k: up(t, 'p4-.1', .3), free: 1 } : undefined }),
      who('mom', ...MOM, { at: step(t, [-.4, -3.1], 'p13+1.9', MAN), exp: step(t, 'fret', 'p14', 'brave', 'p16', 'fret'), body: .45, hold: t < T('p13+1.8') ? { p: m2 || t > T('p7') ? [.25, .68 + .05 * (1 - up(t, 'p6+.2', .4)), -3.1] : [.26, 1.13 + .03 * Math.sin(t * 5) * (t < T('p2') ? 1 : 0), -3.1], arm: 'armR', hand: 'flat', ang: -.75, k: m2 && t < T('p6+.25') ? .55 : 1, free: 1 } : undefined }),
      ...(t < T('p16') ? [['walt', -1.98, -3.15, 3, 'sad'], ['bea', -2.55, -2.92, 7, 'fret']].map(([w, x, z, i, e]) => goer(w, path(t, 'p2+.1', [[x, z], [x - .5, -2.62 - .2 * (i > 5)], [-24, -2.5 - .2 * (i > 5)]], { v: 1.15 }), { raw: 1, body: .8, at: [PO[0], PO[2]], exp: e, pose: t => t < T('p2+.1') ? POSE.stand(w, t, i) : {}, go: { exp: e } })) : []),
      t < T('p16') && goer('cole', t < T('p4') ? path(t, 0, [[3.7, -2.9], [1.78, -2.66]], { b: 'p3+.5' }) : path(t, 'p4', [[1.78, -2.66], [1.72, -.85], [-1.6, -.85], [-5, -2.3], [-24, -2.3]], { v: 1.5 }), { raw: 1, body: .8, at: [PO[0], PO[2]], exp: 'worried', pose: t => t < T('p4') ? POSE.stand('cole', t, 5) : {}, go: { exp: 'sad' } }),
      t > T('p7-.7') && goer('passer', man, { at: look, exp: step(t, 'neutral', 'p8', 'worried', 'p9', 'shock', 'p10', 'shock', 'p11', 'worried', 'p13', 'shock', 'p15', 'dizzy'), hold: pt > 0 ? { p: [ME[0] - .18, .98, ME[1]], arm: 'armR', hand: 'point', ang: 0, k: pt, free: 1 } : undefined })].filter(Boolean); } });
const wideS = cam([1.75, 1.40, -.45], [-.45, 1.0, -3.1], .84, { to: [[1.0, 1.28, -.95], [-.10, 1.05, -3.1], .96] });
const hand = (c, t, nums) => Z.handShot(c, t, nums);
const SIT = [-.25, 2.15], V = [['p24.e', 'p26.e+.1'], ['p26.e+.2', 'p28.e+.1'], ['p28.e+.2', 'p30.e+.15']], visit = t => V.findIndex(([a, b]) => t >= T(a) && t < T(b)), openAt = ['p25-.55', 'p27-.55', 'p29-.55'];
const evening = scene({ sc: 'room', hour: 'eve', things: t => { const v = visit(t), a = v < 0 ? 0 : 1.25 * up(t, openAt[v], .4); return [PR.curtains(t), ...Z.roomDoor(a), PR.messy(), Z.papers(-.2, 1.72)]; },
  who: t => { const v = visit(t); return [who('hero', ...SIT, { at: v >= 0 && t > T(openAt[v]) ? [2.2, 1.0] : [-.1, 1.3], exp: step(t, 'neutral', 'p26', 'angry', 'p27', 'neutral', 'p28', 'angry', 'p29', 'furious', 'p31', 'furious', 'p32', 'sad'), pose: { ...MP.sitCross(), pitch: v >= 0 && t > T(openAt[v]) ? 0 : .10 }, clean: 1 }),
    v >= 0 && t > T(openAt[v]) - .1 && goer('mom', path(t, openAt[v] + '', [[3.35, .98], [2.25, 1.05]], { v: 2.0 }), { at: [-.25, 2.1], exp: step(t, 'smile', 'p29', 'thinking', 'p30', 'smile'), pose: t > T('p30') && t < T('p31') ? MP.wave(t) : {} })].filter(Boolean); } });
const lp = t => path(t, 'p22-.2', [[-.35, .85, UP], [-.72, -.48, UP]], { v: .95 }), land = scene({ sc: 'stairs', hour: 'eve', things: t => [Z.landDoor(1.25 * up(t, 'p24+.25', .4))], who: t => { const k = t < T('p23') ? 0 : Math.min(1, (t - T('p23')) / .2), b = .05 * Math.abs(Math.sin((t - T('p23')) * PI / .32)) * (t < T('p23.e+.1') ? 1 : 0), w = t > T('p24+.55') ? path(t, 'p24+.55', [[-.72, -.48, UP], [-1.9, -.55, UP]], { v: 1.5 }) : lp(t); return [goer('mom', w, { y: UP, at: [-1.5, -.52], exp: 'smile', body: .7, hold: k && t < T('p24+.3') ? { p: [-1.42 + b, UP + 1.12, -.55], k, hand: 'fist', free: 1 } : undefined })]; } });
const LS = [.42, 2.02], night = scene({ sc: 'room', hour: 'night', things: t => [PR.curtains(t * .5, .5), Z.nightWin(), ...Z.roomDoor(t < T('p33.e') ? 0 : t < T('p38-1.3') ? 1.0 * up(t, 'p34-.2', .7) : 1.25), PR.messy(), Z.papers(-.2, 1.72)],
  who: t => { const aw = t > T('p39-.15'), lp = path(t, 'p34-.05', [[3.2, 1.0], [2.0, 1.1], LS], { b: 'p34.e-.15' }), near1 = up(t, 'p35.e-.1', .35), draw1 = on(t, 'p35.e', 'p38-1.25');
    return [who('hero', ...SIT, { at: aw ? [2.4, 1.0] : [-.25, 0], exp: step(t, 'sleeping', 'p39-.15', 'furious', 'p40', 'angry', 'p41', 'furious', 'p42', 'sly'), pose: { ...MP.sitCross(), pitch: aw ? 0 : .22, tilt: aw ? 0 : .10 + .01 * Math.sin(t * 2), blink: aw ? undefined : 0 } }),
      t > T('p34-.05') && t < T('p38-1.15') && goer('lily', lp, { at: SIT, exp: step(t, 'sly', 'p36', 'determined', 'p37+.8', 'laughing'), pose: lp.on ? MP.reachOut() : {}, hold: lp.done ? { p: [SIT[0] + .13, .66 + .012 * Math.sin(t * 14), SIT[1] - .05], k: near1, hand: 'grip', free: 1, prop: Z.pen } : undefined }),
      t > T('p38-.55') && t < T('p42') && who('mom', 2.35, 1.0, { at: SIT, exp: 'soft' })].filter(Boolean); } });
const marker = (c, K, p) => { };
const signCam = cam([-1.5, 1.15, .9], [-.1, .75, 2.2], .9), signIn = (at, dx, s0, s1, o = {}) => sh(at, night, signCam, {});
const big = (k0, k1, oy = 0) => insert(night, signCam, (c, u, X) => { const k = io(u / (X.dur + .2)), s = lerp(k0, k1, k); flat(c, 400, 820, c => K2.hanger(c, 0), { bg: 0, x: W * .5, y: H * .5 + oy * k, s, r: -.05 + .03 * Math.sin(u * 1.2) }); }, 17);
const hang = scene({ sc: 'stairs', hour: 'night', things: t => [Z.landDoor(1.25 * (1 - up(t, 'p46+1.25', .55)), { sign: t > T('p46+.55'), swing: .16 * Math.exp(-(t - T('p46+.55')) * 1.6) * Math.cos((t - T('p46+.55')) * 8) })], who: t => t < T('p46+1.5') ? [who('hero', -1.62, -.62, { y: UP, dir: PI / 2, exp: 'determined', hold: t < T('p46+1.0') ? { p: [-1.28, UP + .92, -.98], hand: 'grip', free: 1, k: up(t, 'p46', .35) } : undefined })] : [] });
const after = scene({ sc: 'room', hour: 'night', things: t => [PR.curtains(t * .5, .5), Z.nightWin(), ...Z.roomDoor(0), PR.messy(), Z.papers(-.2, 1.72)], who: t => [who('hero', 1.72, 1.62, { at: step(t, [2.6, 1.0], 'p47+1.7', [2.6, .1], 'p48', [.0, .3]), exp: step(t, 'calm', 'p47+1.7', 'shock', 'p48', 'thinking', 'p48+.7', 'smug') })] });
const GONE = 'p54', morning = scene({ sc: 'room', things: t => [PR.curtains(t), ...Z.roomDoor(0), PR.messy(), Z.underDoor(up(t, 'p50-.4', .5) * (1 - up(t, 'p54+.1', .7)), .5 * (1 - up(t, 'p50-.4', .8)))], who: t => [who('hero', .42, 2.0, { at: [2.6, 1.0], exp: step(t, 'sleeping', 'p49+.5', 'neutral', 'p50', 'worried', 'p51', 'angry'), pose: t => ({ pitch: -.04 }) })] });
Object.assign(Z.KEEP, { land1: land, fri: morning, after1: after });
const SOUND = `
p1 .05 traffic-3 .35, .15 paper-1 .6
p1 music curious
p6 .5 paper-2 .7
p7 .1 footstep_concrete_001 .7, .5 footstep_concrete_002 .7, .9 footstep_concrete_003 .7
p13 .5 gasp-1 .4
p16 .3 bird-1 .5
p18 .1 heartbeat-1 .7
p20 music playful
p20 .15 props-page-turn .7, .5 props-page-turn .7
p24 .25 doorOpen_2 .7
p25 -.5 doorOpen_2 .6
p27 -.5 doorOpen_2 .6
p29 -.5 doorOpen_2 .6
p33 .4 crickets-1 .4
p33 music calm
p34 .3 footstep_wood_000 .5, 1.0 footstep_wood_001 .5, 1.8 footstep_wood_002 .5
p37 .1 166-pencil-write .6
p38 -.55 creak2 .6
p43 .9 handleCoins .6
p46 .55 impactWood_light_001 .6, 1.75 151-door-close .7
p47 1.75 mechanical-switch-heavy .9
p49 1.2 footstep_wood_002 .6, 1.7 footstep_wood_003 .7
p49 music curious
p51 music none
`;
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
  own('p19', insert(street, cam([-.6, 1.2, -1.0], [-.9, .7, -3.0], .9), (c, u, X, t) => hand(c, t, [26, 25]))),
  own('p20', insert(street, cam([-.6, 1.2, -1.0], [-.9, .7, -3.0], .9), (c, u) => Z.flipDay(c, u, [['SAT', 16], ['FRI', 15], ['THU', 14]], 1))),
  sh('p20+1.25', scene({ sc: 'room', hour: 'eve', things: t => [PR.curtains(t), ...Z.roomDoor(1.25), PR.messy(), Z.papers(-.2, 1.72)], who: t => [who('hero', ...SIT, { at: t < T('p20+2.0') ? [-.1, 1.3] : [2, 1.1], exp: step(t, 'embarrassed', 'p21', 'angry'), clean: 1, pose: { ...MP.sitCross() } }), who('mom', 1.45, 1.25, { at: SIT, exp: 'love', pose: t => ({ lean: .05 }) }), who('dad', 2.2, .95, { at: SIT, exp: 'smile' }), who('lily', 1.15, 2.0, { at: SIT, exp: 'laughing' })] }), cam([-2.05, 1.35, .55], [.65, .78, 1.75], .84, { to: [[-1.75, 1.25, .7], [.75, .84, 1.7], .95] })),
  sh('p22', land, cam([1.12, UP + 1.25, -2.5], [-.75, UP + .88, -.25], .84)),
  sh('p23', land, cam([.55, UP + 1.2, .75], [-1.15, UP + 1.02, -.55], .95)),
  sh('p24.e+.03', evening, cam([-1.55, 1.05, .40], [.95, .74, 1.55], .86)),
  sh('p26.e+.1', evening, cam([-.55, .98, .30], [.85, .74, 1.75], .84)),
  sh('p28.e+.1', evening, cam([-1.25, 1.40, 3.30], [1.15, .80, 1.50], .84)),
  sh('p31', evening, near('hero', { w: 2.75, r: 1.6, h: .25, dy: -.14, f: .95 })),
  sh('p33', night, cam([-1.75, 1.5, .55], [.35, .5, 2.0], .86)),
  sh('p34+.7', night, cam([-.75, 1.15, .75], [2.3, .80, 1.35], .90)),
  sh('p35', night, cam([.35, .85, .45], [.02, .58, 2.1], .95)),
  sh('p37', night, cam([-1.35, .78, 1.0], [.02, .55, 2.1], 1.0)),
  sh('p37.e+.35', night, cam([-1.5, 1.0, .55], [.95, .76, 1.55], .88)),
  sh('p39', night, near('hero', { w: 2.6, r: 1.35, h: .05, dy: -.10, f: .98 })),
  sh('p41', night, cam([1.75, 1.35, .75], [-.3, .5, 2.2], .95)),
  own('p43', big(.92, 1.05)), own('p45', big(1.25, 1.6, 120)),
  sh('p46', hang, cam([.55, UP + 1.15, -1.75], [-1.35, UP + .86, -.6], .92, { to: [[.1, UP + 1.0, -1.35], [-1.42, UP + .82, -.85], 1.05] })),
  sh('p47', after, cam([2.3, 1.25, .28], [1.62, .78, 1.62], .82)),
  sh('p48', after, cam([.35, 1.08, .28], [1.70, .80, 1.60], .95)),
  sh('p49', morning, cam([-1.75, 1.25, .75], [1.15, .80, 1.75], .84)),
  sh('p50', morning, cam([1.66, .40, 1.74], [2.55, .14, .98], .76, { to: [[1.74, .34, 1.68], [2.55, .10, .98], .80] })),
  sh('p51', morning, near('hero', { a: .25, r: 1.4, h: .03, dy: -.12, f: .98 })),
], SOUND);
