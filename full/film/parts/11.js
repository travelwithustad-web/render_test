const Z = require('../things'), { Q, S, T, up, on, step, who, path, goer, cam, near, scene, sh, insert, own, film, recall, flat, S2, KI, PR, mk, C, MP, POSE, D, UP, W, H, PI, lerp, clamp, io, hash, vig, fill, INK, KEEP, prints, onStairs, SEAT, AT } = Z, { LATE } = Z.R10;
const noHero = s => ({ ...s, who: t => s.who(t).filter(p => p && p.w !== 'hero') });
const room = scene({ sc: 'room', hour: ['gold', [2.62, 1.05, 1.0], 1], things: t => [PR.curtains(t), ...Z.roomDoor(1.3), PR.messy()], who: t => { const at = t < T('p435') ? [3.2, 1.5] : t < T('p436') ? [2.7, .8] : LATE, k = up(t, 'p435', .5) * (1 - up(t, 'p436', 1.5));
  return [who('hero', ...LATE, { at: step(t, [2.5, 2.6], 'p434', [3.2, 1.0]), exp: step(t, 'shock', 'p433', 'stunned', 'p434', 'worried', 'p435', 'tears', 'p438', 'tears', 'p439', 'relief') }),
    goer('mom', path(t, 'p434-.15', [[3.42, 1.0], [2.98, 1.0]], { b: 'p434+.55' }), { at, body: .7, exp: step(t, 'shock', 'p434', 'worried', 'p435', 'thinking', 'p436', 'fret', 'p436.e-.3', 'shocked', 'p437', 'tears', 'p438', 'love'), go: { exp: 'worried' }, pose: t => ({ pitch: .32 * k }), hold: t < T('p434') - .2 ? { p: [2.66, 1.16, .92], hand: 'fist', free: 1 } : undefined })]; } });
const MO = [-.66, -.68], MO2 = [-.80, -1.12], HE = [-.86, -.30], DA = [-.10, -1.20], MC = [.60, .92], LI = [-1.20, -.02], LT = t => up(t, 'p440+.45', .3) * (1 - up(t, 'p442.e', .4)) * .30;
const plateF = (c, s) => { c.save(); c.translate(0, 8); for (let i = 0; i < 11; i++) { c.save(); c.translate(-60 + i * 12, -16 - 15 * hash(i * 3)); c.rotate((hash(i * 7) - .5) * 1.7); Z.box(c, -7, -34, 14, 62, 2, i % 2 ? '#ffd257' : '#f7c03c', 4); c.restore(); } Z.ell(c, 0, 10, 104, 22, '#ffffff', 6); c.restore(); };
const mopFloor = t => { const k = clamp((t - T('p441+.15')) / .4); return k > 0 && mk(m => m.at(.42, UP + lerp(.85, .03, k * k), -1.28, [0, .5, (1 - k) * 1.2], m => { m.box(-.62, -.012, -.012, .62, .012, .012, { col: '#c58a52', noLm: 1 }, .004); m.box(.60, -.02, -.10, .68, .03, .10, { col: '#4f8fd0', noLm: 1 }, .006); for (let i = 0; i < 6; i++) m.box(.68, -.015, -.10 + i * .034, .86, .012, -.078 + i * .034, { col: '#f4f6fa', noLm: 1 }, .004); })); };
const land = scene({ sc: 'stairs', hour: ['gold', [-1.45, UP + 1.0, -.5], 1], things: t => [Z.frontIn(), Z.landDoor(1.3), ...onStairs, prints([[.82, 1.0], [-.25, .2], [-1.25, -.5]], 9, UP), mopFloor(t)],
  who: t => { const hug = up(t, 'p440-.05', .35) * (1 - up(t, 'p449+.2', .5)), y = UP + LT(t), L = path(t, 'p441.e-.35', [[.20, .45], LI], { b: 'p442+.55', run: 1 }), out = [];
    const FB = t >= T('p481') - .01 && t < T('p482') - .01; out.push(who('hero', ...(FB ? [-.44, .02] : HE), { y, at: step(t, [-.3, .6], 'p443', MO, 'p449', MC, 'p482', LI, 'p483', [.3, .6]), exp: step(t, 'shocked', 'p440+.7', 'tears', 'p442', 'relief', 'p443', 'tears', 'p446', 'tears', 'p447', 'relief', 'p448', 'love', 'p449', 'smile', 'p451', 'neutral', 'p452', 'neutral', 'p454', 'laughing', 'p455', 'neutral', 'p456', 'thinking', 'p457', 'worried', 'p459', 'shock', 'p462', 'worried', 'p466', 'soft', 'p469', 'worried', 'p472', 'tears', 'p473', 'tears', 'p476', 'relief', 'p478', 'soft', 'p481', 'smile', 'p482', 'angry', 'p483', 'embarrassed'), take: on(t, 'p456', 'p457') ? { s: 1, at: [52, -490], hand: 'pinch' } : undefined, hold: t >= T('p481') - .05 && t < T('p482') ? { p: [-.12, UP + .76, .22], k: up(t, 'p481+.1', .3), hand: 'fist', free: 1, ang: 0 } : undefined, ...(LT(t) > .02 ? { pose: { legL: undefined } } : {}) }));
    out.push(who('mom', ...(t < T('p450') - .01 ? MO : MO2), { y: UP, at: step(t, HE, 'p449', MC, 'p455', HE, 'p459', MC, 'p482', LI), body: .6, exp: step(t, 'tears', 'p441', 'love', 'p443', 'tears', 'p446', 'love', 'p447', 'brave', 'p448', 'love', 'p449+.3', 'soft'), hold: hug > 0 ? [{ p: [HE[0] + .10, y + .32, HE[1] + .10], arm: 'armR', k: hug, hand: 'flat', free: 1 }] : undefined }));
    if (t >= T('p441') - .1) out.push(who('dad', ...DA, { y: UP, at: step(t, HE, 'p449+.4', MC, 'p482', LI), exp: step(t, 'stunned', 'p442', 'tears', 'p443+1', 'relief', 'p448', 'smile'), take: t < T('p441+.15') ? { s: 1, at: [112, -420], prop: Z.mop } : undefined }));
    if (t >= T('p441.e') - .4) out.push(goer('lily', L, { y: UP, at: step(t, HE, 'p449', MC, 'p482', HE, 'p483+.4', [.2, 1.2]), exp: step(t, 'love', 'p447', 'smile', 'p454', 'smile', 'p482', 'sly'), go: { exp: 'love' }, hold: L.done && t < T('p449') ? { p: [HE[0] + .02, y + .24, HE[1] + .05], hand: 'grip', free: 1, k: up(t, 'p442+.5', .2) } : undefined }));
    if (t >= T('p449') - .1) { const fb = t >= T('p481') - .05 && t < T('p482'); out.push(who('marcus', ...(FB ? [.28, .50] : MC), { y: UP, at: HE, exp: step(t, 'stunned', 'p452', 'shock', 'p454', 'smile', 'p455', 'neutral', 'p460', 'neutral', 'p461', 'brave', 'p463', 'thinking', 'p464', 'shock', 'p466', 'soft', 'p469', 'sad', 'p473', 'sad', 'p474', 'fret', 'p476', 'soft', 'p479', 'embarrassed', 'p480', 'smile', 'p481', 'love', 'p482', 'laughing'), take: [{ s: fb ? 1 : -1, at: [fb ? 92 : -92, -300], prop: plateF, hand: 'flat' }, ...(on(t, 'p465', 'p466') ? [{ s: 1, at: [150, -480], hand: 'peace' }] : on(t, 'p480', 'p481') ? [{ s: 1, at: [150, -430 + 30 * Math.sin(t * 9)], hand: 'open' }] : [])], hold: fb ? { p: [-.04, UP + .76, .27], k: up(t, 'p481+.1', .3), hand: 'fist', free: 1, ang: PI } : undefined })); }
    return out; } });
const KP2 = [['tess', -1.45, 4.05, 1], ['gus', -1.75, 3.05, 1], ['priya', -1.35, 2.00, 1]], MA = [.66, 3], CH = [-.78, 3.0];
const alone = scene({ sc: 'lunch', things: t => [S2.chair(...CH, -PI / 2), S2.chair(...MA, PI / 2), S2.tray(.26, 3.02, 1), S2.pile(.22, .775, 2.90, t < T('p464+.75') ? 18 : 15)], who: t => [who('marcus', ...MA, { sit: 1, y: .05, at: step(t, CH, 'p462+1.6', [-1.45, 4.0], 'p462+3.2', CH, 'p464', [.15, 2.9]), exp: step(t, 'worried', 'p464', 'neutral', 'p464+.75', 'shock') }), ...KP2.map(([w, x, z, s], i) => who(w, x, z, { raw: 1, at: CH, body: .8, exp: i ? 'smile' : 'worried', pose: t => POSE.point(w, t, i, s) })), ...Z.crowd(t, ['tess', 'gus', 'priya'])] });
const KM = [-.60, 1.05], KW = [-1.62, 1.20], run = t => path(t, 'p468+1.55', [KW, [-2.95, 1.12]], { b: 'p468.e+.1', run: 1 });
const told = scene({ sc: 'supper2', things: t => [Z.chairs(), Z.clock(10, 58, t % 60), Z.PK, Z.tapes(8, 1), ...['lily', 'dad', 'mom'].map(k => Z.plate3(...AT[k], 0))], who: t => [who('marcus', ...KM, { at: t < T('p468+1.5') ? KW : [-3, 1.1], exp: step(t, 'shock', 'p468+1.5', 'brave'), take: { s: -1, at: [-130, -400], prop: plateF, hand: 'flat' } }), goer('mom', run(t), { at: KM, exp: step(t, 'worried', 'p468+.7', 'stunned', 'p468+1.3', 'tears'), go: { exp: 'panic' } })] });
Object.assign(KEEP, { alone, told, land11: land, lunchM: () => noHero(KEEP.lunch), townM: () => noHero(KEEP.town7), mornM: () => noHero(KEEP.morn) }); Object.assign(Z, { noHero, plateF, L11: { HE, MC, MO, LI } });
const SOUND = `
p432 .05 mechanical-switch-heavy .9
p437 music calm
p440 .45 gasp-1 .35
p441 .5 impactWood_light_003 .8
p442 .05 footstep_wood_002 .6, .3 footstep_wood_003 .6
p449 music curious
p449 1.6 footstep_wood_001 .5
p454 music playful
p454 .05 laugh-2 .4
p455 music none
p457 music tense
p462 .1 crowd-1 .2
p464 .75 paper-2 .5
p468 1.6 footstep_wood_000 .6, 2.0 footstep_wood_001 .6, 2.4 footstep_wood_002 .6
p469 music sad
`;
module.exports = film(11, [
  sh('p432', room, cam([.50, 1.25, 2.20], [2.45, .92, 1.0], .94, { push: .07 })),
  recall('p433', 'after1', cam([1.05, 1.05, .30], [2.30, .88, 1.30], .95), 'p47+1.45'),
  sh('p434', room, cam([1.35, 1.35, 1.95], [2.95, 1.02, .98], .92)),
  sh('p435', room, cam([1.45, 1.40, .30], [2.95, .92, 1.0], .88)),
  sh('p436', room, cam([2.14, 1.24, .46], [2.98, 1.17, 1.0], .70, { push: 0 })),
  sh('p437', room, cam([1.25, 1.20, 1.85], [2.80, .98, .98], .98)),
  sh('p438', room, near('hero', { w: PI / 2 - 1.0, r: 1.15, h: .03, dy: -.07, f: .98 })),
  sh('p440', land, cam([1.05, UP + 1.22, .38], [-.80, UP + .92, -.42], .96)),
  sh('p441', land, cam([1.15, UP + 1.25, -.10], [-.02, UP + .76, -1.20], .88)),
  sh('p442', land, cam([.62, UP + .98, .34], [-.92, UP + .76, -.28], .82)),
  sh('p443', land, cam([.72, UP + 1.28, .02], [-.72, UP + 1.06, -.46], .94, { to: [[.42, UP + 1.24, -.10], [-.70, UP + 1.08, -.48], .98] })),
  sh('p445', land, near('mom', { w: .75, r: 1.5, h: .03, dy: -.14, f: .94 })),
  sh('p446', land, near('hero', { w: 1.05, r: 1.3, h: .03, dy: -.08, f: .98 })),
  sh('p447', land, near('mom', { w: 1.35, r: 1.55, h: .03, dy: -.14, f: .94 })),
  sh('p448', land, cam([.42, UP + 1.30, .58], [-.60, UP + .78, -.55], 1.05, { push: .04 })),
  sh('p449', land, cam([-1.28, UP + 1.42, -1.45], [.50, UP + .88, .85], .88, { push: .07 })),
  sh('p450', land, near('marcus', { w: -2.45, r: 1.60, h: .03, dy: -.14, f: .94 })),
  sh('p451', land, near('marcus', { w: -2.05, r: 1.20, h: .03, dy: -.06, f: 1.0, push: .10 })),
  sh('p452', land, cam([-.65, UP + 1.15, .95], [.55, UP + .92, .90], .88)),
  sh('p454', land, near('hero', { w: 1.15, r: 1.40, h: .03, dy: -.10, f: .96 })),
  sh('p456', land, near('hero', { w: 1.62, r: 1.18, h: .02, dy: -.06, f: .98 })),
  recall('p457', 'hall', cam([.55, 1.15, 2.3], [-.1, .90, 6.0], .90), 'p97+.3'),
  recall('p458', 'line', cam([-.15, 1.35, 5.35], [-1.45, 1.0, 7.7], .95), 'p112+1.5'),
  sh('p459', land, cam([1.05, UP + 1.20, .15], [-.70, UP + .86, -.25], .98)),
  sh('p461', land, near('marcus', { w: -2.35, r: 1.5, h: .03, dy: -.10, f: .96 })),
  Z.past(sh('p462', KEEP.alone, cam([1.35, 1.55, 1.15], [-.75, .88, 3.15], .84))),
  Z.past(sh('p462+2.5', KEEP.alone, cam([.35, 1.30, 1.55], [-1.15, .92, 3.9], .86))),
  Z.past(sh('p463', KEEP.alone, cam([-.95, 1.40, 1.05], [4.9, 1.72, 3.5], .88))),
  Z.past(sh('p464', KEEP.alone, cam([-.55, 1.18, 2.45], [.45, .84, 2.98], .92))),
  sh('p465', land, near('marcus', { w: -2.0, r: 1.5, h: .02, dy: -.12, f: .94 })),
  sh('p466', land, cam([.12, UP + 1.28, 2.05], [-.05, UP + .86, .15], .82)),
  recall('p467', 'mornM', cam([-1.15, 1.38, -.15], [-1.32, .90, 1.75], .95), 'p381-.35'),
  Z.past(sh('p468', told, cam([-.95, 1.45, -.85], [-1.35, .95, 1.25], .88))),
  sh('p469', land, near('marcus', { w: -2.5, r: 1.5, h: .03, dy: -.09, f: .98 })),
  recall('p470', 'lunchM', cam([-.10, 1.25, 1.35], [.05, .82, 3.0], .90), 'p129+.3'),
  recall('p471', 'townM', cam([1.0, .95, -5.75], [1.0, .62, -3.4], .96), 'p288+.3'),
  sh('p472', land, near('hero', { w: 1.30, r: 1.25, h: .02, dy: -.07, f: .98, push: .08 })),
], SOUND);
