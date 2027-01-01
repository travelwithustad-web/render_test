const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, KI, PR, mk, C, MP, D, UP, TB, SEAT, W, H, PI, lerp, clamp, io, vig, fill } = Z;
const room = scene({ sc: 'room', things: t => [PR.curtains(t), ...Z.roomDoor(0), PR.messy(), Z.underDoor(1 - up(t, 'p54+.35', .8), -.45 * up(t, 'p54+.2', .9))], who: t => [who('hero', .42, 2.0, { at: step(t, [2.6, 1.0], 'p56', [-.6, .4]), exp: step(t, 'worried', 'p54+.6', 'shock', 'p55+.9', 'thinking', 'p56', 'smug'), pose: t => t > T('p57') ? MP.fistPump() : t > T('p56') ? MP.crossArms() : {} })] });
Z.KEEP.room2 = room;
const wk = t => path(t, 'p58+.15', [[-.98, -.55, UP], [-.15, .25, UP], [.72, 1.0, UP]], { b: 'p58.e+.15' }), down = scene({ sc: 'stairs', things: t => [Z.frontIn(), Z.landDoor(0, { sign: 1 })], who: t => [goer('hero', path(t, 'p59-.1', [[.82, 2.5, 1.65], [.82, 4.55, .1], [.82, 4.95, 0]], { b: 'p59.e+.3' }), { at: [.6, 7], exp: 'smug', go: { exp: 'smug' } })] }), land = scene({ sc: 'stairs', things: t => [Z.landDoor(0, { sign: 1, swing: .10 * Math.exp(-(t - T('p58')) * .9) * Math.cos((t - T('p58')) * 6) })], who: t => [goer('hero', wk(t), { y: UP, at: [-1.45, -.9], exp: 'smug', go: { exp: 'smug' } })] });
const ME = [SEAT.lily[0], SEAT.lily[1] + .02], MS = [SEAT.mom[0], SEAT.mom[1]], PL = [-.52, 1.96], ON = [ME[0], .95, ME[1]];
const gone = t => step(t, 0, 'p64+1.9', 1, 'p66+.45', 2), dad = t => t < T('p73') ? path(t, 'p72', [[-3.3, 1.5], [-1.95, 2.35]], { v: 1.35 }) : { x: 1.35, z: 2.9, done: 1 };
const chew = (t, a, b) => on(t, a, b) ? { mouth: undefined, tilt: .02 * Math.sin(t * 11) } : {};
const meal = scene({ sc: 'supper2', things: t => [Z.chairs(), Z.platter(...PL, gone(t)), Z.glasses(), Z.bowl(-1.02, 1.80, t)],
  who: t => { const c = t > T('p72+1.9') && t < T('p81+1.2'), d = dad(t); return [
    who('hero', ...ME, { at: step(t, [PL[0], 1.5], 'p64', MS, 'p66.e', MS, 'p72+.5', [-2.2, 2.2], 'p73', [-.6, .2], 'p74', [.6, .6], 'p77', [-1.02, 1.8], 'p81', [-.9, .2]), sit: 1, y: .05, exp: step(t, 'smile', 'p62', 'love', 'p63', 'smile', 'p64+1.2', 'shock', 'p65', 'angry', 'p66', 'shocked', 'p67', 'worried', 'p69', 'shock', 'p72', 'neutral', 'p72+1.9', 'shocked', 'p73', 'embarrassed', 'p74', 'sideeye', 'p76', 'smug', 'p78', 'embarrassed', 'p79', 'sideeye', 'p81', 'thinking', 'p81+1.4', 'sly'), pose: c ? { after: Z.coat } : {}, hold: on(t, 'p63', 'p64+.3') ? { p: [-.74, .86, 2.05], k: up(t, 'p63', .5), hand: 'open', free: 1 } : undefined }),
    t < T('p63.e') ? who('mom', .30, 2.62, { at: [PL[0], 2.0], exp: 'soft', hold: { p: [-.32, 1.02, 2.15], k: 1, hand: 'grip', free: 1, prop: Z.bottle } }) : t < T('p81') && who('mom', ...MS, { at: step(t, ME, 'p69', [-.4, 1.2], 'p71.e', [PL[0], 2.0], 'p74', [.5, .8], 'p76', ME), sit: 1, exp: step(t, 'neutral', 'p69', 'screaming', 'p71.e', 'neutral', 'p74', 'smile'), pose: on(t, 'p69-.05', 'p71.e') ? { pitch: -.30, ...MP.cover() } : chew(t, 'p67', 'p69'), take: t < T('p69') ? { s: -1, at: on(t, 'p64+1.9', 'p65') || on(t, 'p66+.45', 'p66.e+.3') ? [-58, -520] : [-120, -330], prop: (c, s) => Z.fork(c, s, 1), hand: 'grip' } : undefined }),
    t > T('p72-.05') && t < T('p81') && goer('dad', d, { at: step(t, ME, 'p73', MS), exp: 'smile', take: t > T('p73') ? { s: 1, at: [96, -400], prop: Z.mug, hand: 'grip' } : t < T('p72+1.9') ? { s: -1, at: [-110, -330], hand: 'grip', prop: (c, s) => { c.save(); c.translate(0, 40); Z.box(c, -60, -40, 120, 190, 30, '#4b5a86', 7); c.restore(); } } : undefined, carry: 1 }),
    t > T('p74') && t < T('p81') && who('lily', -1.52, 2.72, { at: step(t, MS, 'p76', [.5, 2.8]), exp: 'laughing', y: 0 })].filter(Boolean); } });
const IC = [.32, 3.62], FZ = { x0: 2.2, x1: 2.97, y0: 1.32, y1: 1.84, z: 3.84 };
const freezer = k => mk(m => { if (k <= 0) return; m.quad([FZ.x0 + .03, FZ.y0, FZ.z - .012], [FZ.x1 - FZ.x0 - .06, 0, 0], [0, FZ.y1 - FZ.y0, 0], { col: '#bfe4f4', emi: 1.1, noLm: 1, two: 1, noShadow: 1 }); m.box(FZ.x0 + .05, FZ.y0 + .22, FZ.z - .03, FZ.x1 - .05, FZ.y0 + .235, FZ.z - .012, { col: '#eef8ff', noLm: 1 }, 0); for (const [x, y, c] of [[2.36, 1.33, '#e8502f'], [2.56, 1.33, '#5fa03f'], [2.78, 1.33, '#4f8fd0'], [2.42, 1.56, '#f2c14a'], [2.72, 1.56, '#e8769a']]) m.box(x - .07, y, FZ.z - .06, x + .07, y + .13, FZ.z - .02, { col: c, noLm: 1 }, .006); m.at(FZ.x1, 0, FZ.z - .02, [0, 1.75 * k, 0], m => { m.box(-(FZ.x1 - FZ.x0), FZ.y0, -.05, 0, FZ.y1 + .01, 0, { col: '#cfe0dc', noLm: 1 }, .02); }); });
const CH = [.95, 1.55], loose = mk(m => KI.chair(m, CH[0], CH[1], 0, '#d64a38')), YEAH = t => t > T('p92') ? { ...MP.surrender(), hop: 1 } : {};
const free = scene({ sc: 'supper2', things: t => [Z.chairs({ mom: 0, moro: 0 }), loose, Z.bowl(-1.02, 1.80, t), freezer(up(t, 'p85+.25', .5) * (1 - up(t, 'p91.e', .3)))], ao: t => [],
  who: t => { const fz = t > T('p85-.1'), sp = t > T('p88'); return [
    sp ? who('hero', CH[0], CH[1] - .02, { y: .475, at: [.3, -1], exp: step(t, 'determined', 'p90', 'worried', 'p91', 'shock', 'p92', 'laughing'), pose: t => t > T('p92') ? MP.surrender() : on(t, 'p89-.1', 'p89.e+.1') ? MP.thumbsUp() : {} })
      : who('hero', ...(fz ? [1.22, 3.12] : IC), { at: fz ? step(t, [2.4, 3.4], 'p87', [1.0, 1.0]) : step(t, [.6, 1.6], 'p84', [-.5, 3.4]), exp: step(t, 'love', 'p83.e', 'smug', 'p85', 'neutral', 'p86', 'sideeye', 'p87', 'calm'), take: fz ? { s: 1, at: [118, -300], prop: (c, s) => Z.spoon(c, s, 0), hand: 'grip' } : [{ s: -1, at: [-64, -268], prop: Z.tub, hand: 'grip' }, { s: 1, at: [lerp(70, 62, Math.abs(Math.sin(t * 2.2))), lerp(-330, -500, Math.abs(Math.sin(t * 2.2)))], prop: (c, s) => Z.spoon(c, s, 1), hand: 'grip' }] }),
    fz ? who('mom', sp ? 2.25 : 2.12, sp ? 3.1 : 3.22, { at: step(t, [2.5, 4.2], 'p85+1.1', [1.9, 1.2], 'p88', [1.3, 1.0], 'p91', [1.8, 1.5]), exp: step(t, 'neutral', 'p85+1.1', 'shock', 'p86', 'angry', 'p87', 'thinking', 'p90', 'thinking', 'p91', 'sad', 'p92', 'neutral'), take: on(t, 'p85+1.1', 'p88') ? { s: -1, at: [-120, -380], prop: (c, s) => Z.tub(c, s, { empty: 1 }), hand: 'grip' } : t > T('p90') ? { s: -1, at: [-110, -400], prop: Z.milk, hand: 'grip' } : undefined })
      : who('mom', -.78, 3.66, { dir: PI - .3, exp: 'calm', take: [{ s: -1, at: [-50, -330], hand: 'grip', prop: c => { Z.ell(c, 40, -14, 82, 82, '#ffffff'); Z.ell(c, 40, -14, 52, 52, '#e6eef8', 0); } }, { s: 1, at: [70 + 22 * Math.sin(t * 6), -330 + 18 * Math.cos(t * 6)], hand: 'flat', prop: Z.towel }] })]; } });
Object.assign(Z.KEEP, { meal, free });
const SOUND = `
p52 music none
p54 .3 footstep_wood_001 .6, .75 footstep_wood_002 .5, 1.2 footstep_wood_003 .35
p56 music playful
p58 .2 impactWood_light_000 .4
p60 .2 frying_sizzle-2 .35
p64 2.0 eat-4 .5
p66 .5 eat-4 .5
p70 .1 impactSoft_heavy_000 .3
p72 1.9 impactSoft_heavy_000 .7
p77 .1 props-splash .3
p83 .1 porcelain-1 .35
p59 .1 footstep_wood_001 .5, .5 footstep_wood_002 .5, .9 footstep_wood_003 .5
p85 .25 doorOpen_2 .5
p88 .5 impactWood_light_002 .6
p92 .1 crowd-1 .25
`;
module.exports = film(2, [
  sh('p52', room, cam([-.72, 1.28, 2.95], [2.1, .46, 1.02], .88)),
  sh('p53+1.1', room, cam([1.72, .36, 1.70], [2.55, .10, .98], .76, { push: .1 })),
  sh('p55', room, near('hero', { a: -.42, r: 1.55, h: .05, dy: -.12, f: .95 })),
  sh('p56', room, cam([-1.0, .92, .15], [.42, .72, 2.0], .95)),
  sh('p58', land, cam([.95, UP + 1.15, -2.15], [-.75, UP + .74, -.15], .86)),
  sh('p59', down, cam([-.95, 1.35, 6.05], [.72, 1.15, 3.4], .88)),
  sh('p60', meal, cam([-1.0, 1.55, -.35], [-.38, .92, 2.25], .95, { to: [[-.8, 1.45, .05], [-.38, .90, 2.25], 1.0] })),
  own('p61', insert(meal, cam([.6, 1.5, .3], [-.3, .95, 2.4], .8, { push: 0 }), (c, u, X, t) => Z.platterTop(c, 1.2 + 2.9 * clamp((t - T('p61')) / (T('p62.e') - T('p61')), 0, 1)))),
  sh('p63', meal, cam([-1.45, 1.10, 1.12], [-.72, .88, 2.62], .95)),
  sh('p64', meal, cam([-1.62, 1.42, .55], [-.02, .96, 2.2], .92)),
  sh('p65', meal, near('hero', { w: 2.75, r: 1.45, h: .10, dy: -.10, f: .98 })),
  sh('p66', meal, cam([-.55, 1.2, 1.05], [.42, 1.06, 2.08], .95)),
  sh('p67', meal, cam([.05, 1.25, .25], [-.15, .96, 2.4], .98)),
  sh('p69', meal, cam([-.12, 1.05, .80], [.46, 1.12, 2.1], .92)),
  sh('p71', meal, cam([-1.95, .80, .55], [-.05, 1.28, 2.35], .84)),
  sh('p72', meal, cam([.72, 1.45, .25], [-1.25, .92, 2.4], .86)),
  sh('p73', meal, near('hero', { w: PI + .25, r: 1.5, h: .08, dy: -.08, f: .95 })),
  sh('p74', meal, cam([-.1, 1.5, -.75], [-.1, .95, 2.4], .86)),
  sh('p76', meal, cam([-1.9, 1.2, 1.25], [-.55, .95, 2.65], .90)),
  own('p77', insert(meal, cam([-1.0, 1.1, 1.2], [-1.1, .9, 2.5], .9), (c, u, X, t) => Z.fish(c, t, { look: .25 * Math.sin(t), lid: .5, s: .98 + .03 * u / 2 }))),
  sh('p78', meal, near('hero', { w: PI - .35, r: 1.35, h: .03, dy: -.08, f: .98 })),
  own('p79', insert(meal, cam([-1.9, 1.2, 1.25], [-.55, .95, 2.65], .9, { push: 0 }), (c, u, X, t) => Z.fish(c, t, { look: 0, lid: .62 + .2 * up(t, 'p80', .4), s: 1.35 + .12 * u }))),
  sh('p81', meal, cam([-.55, 1.25, .55], [-.85, .88, 2.7], .90, { to: [[-.75, 1.1, 1.15], [-.87, .86, 2.75], 1.0] })),
  sh('p82', free, near('hero', { w: 2.55, r: 1.45, h: .05, dy: -.14, f: .95 })),
  sh('p84', free, cam([-2.25, 1.30, 2.45], [-.20, .90, 3.68], .92)),
  sh('p85', free, cam([1.55, 1.42, 1.25], [1.78, 1.08, 3.3], .92)),
  sh('p86', free, near('mom', { w: PI - .75, r: 1.55, h: .0, dy: -.16, f: .95 })),
  sh('p87', free, near('hero', { w: PI + .3, r: 1.35, h: .02, dy: -.12, f: .98 })),
  sh('p88', free, cam([2.55, 1.20, .25], [1.0, 1.0, 1.9], .84)),
  sh('p89', free, cam([.62, .72, -.05], [.95, 1.20, 1.6], .92)),
  sh('p90', free, cam([1.15, 1.35, 1.95], [2.2, 1.14, 3.1], .95)),
], SOUND);
