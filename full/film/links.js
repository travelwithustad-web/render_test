const Z = require('./things'), { T, up, on, step, who, path, goer, cam, scene, K2, MP, W, H, INK, io, clamp, lerp, font } = Z;
const page = (c, [d, n]) => { Z.box(c, -360, 0, 720, 700, 10, '#fffdf6', 9); Z.txt(c, d, 0, 150, 190, '#d5322a'); Z.txt(c, String(n), 0, 430, 380, '#22283a'); };
const flipDay = (c, u, D, back) => { const q = (u - .18) / .36, n = D.length - 1, i = clamp(Math.floor(q), 0, n - 1), f = io(clamp(q - i)); c.save(); c.translate(W / 2, H / 2 - 290); c.rotate(-.025); c.shadowColor = 'rgba(8,10,40,.45)'; c.shadowBlur = 50; c.shadowOffsetY = 26; Z.box(c, -380, -130, 760, 850, 18, '#d5322a', 10); c.shadowColor = 'transparent'; Z.txt(c, 'MAY', 0, -62, 92, '#ffffff');
  page(c, back ? D[i] : D[i + 1]); c.save(); c.scale(1, Math.max(.002, back ? f : 1 - f)); page(c, back ? D[i + 1] : D[i]); c.restore();
  for (const x of [-230, 230]) { Z.box(c, x - 13, -172, 26, 84, 13, '#c9d0da', 7); } c.restore(); };
const sayTxt = (words, a, b, y = .85, size = 168) => (c, v, K, t) => { const out = 1 - up(t, b, .14); if (t < T(a) || out <= 0) return; c.save(); c.font = font(size); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const gap = size * .28, w = words.map(q => c.measureText(q[0]).width), all = w.reduce((p, q) => p + q, 0) + gap * (words.length - 1); let x = -all / 2; c.translate(W / 2, H * y); c.rotate(-.02); c.scale(out, out); c.globalAlpha = out;
  words.forEach(([s, d], i) => { const q = (t - T(a) - d) / .16; if (q > 0) { const k = q >= 1 ? 1 + .12 * Math.exp(-(q - 1) * 2.2) * Math.cos((q - 1) * 4) : 1.12 * io(q); c.save(); c.translate(x + w[i] / 2, 0); c.scale(k, k); c.translate(-w[i] / 2, 0); c.lineWidth = size * .24; c.strokeStyle = INK; c.strokeText(s, 0, 0); c.fillStyle = '#ffd92e'; c.fillText(s, 0, 0); c.restore(); } x += w[i] + gap; }); c.restore(); };
const PY = .3, MD = [1.72, -.32], out = d => scene({ sc: 'street', dust: 0, shaft: 0, ...d });
const posters = c => { c.save(); c.rotate(.06); c.translate(-72, -96); c.scale(.28, .28); K2.poster(c); c.strokeStyle = INK; c.lineWidth = 22; c.strokeRect(0, 0, 512, 680); c.restore(); };
const L = {
  school: out({ who: t => [goer('hero', path(t, 'p92+1.1', [[1.45, -2.7], [1.55, -5.1]], { v: 1.3 }), { at: [1.6, -9], exp: 'smug', go: { exp: 'smug' } })] }),
  home: out({ hour: 'dusk', who: t => [goer('hero', path(t, 'p140-.2', [[1.55, -5.2], [1.50, -2.9]], { v: 1.2 }), { at: [1.7, 0], exp: 'smile', go: { exp: 'smile' } })] }),
  poster: out({ who: t => [goer('mom', path(t, 'p212-.3', [[1.85, -3.0], [1.95, -5.4]], { v: 1.2 }), { at: [1.9, -9], exp: 'fret', carry: 1, go: { exp: 'fret' }, take: { s: 1, at: [64, -380], prop: posters, hand: 'flat' } }), goer('hero', path(t, 'p212-.3', [[1.05, -2.6], [1.10, -4.9]], { v: 1.2 }), { at: [1.1, -9], exp: 'sad', go: { exp: 'sad' } })] }),
  plan: out({ who: t => [goer('hero', path(t, 'p306+1.4', [[-3.7, -5.05], [.4, -5.05]], { v: 2.7, run: 1 }), { at: [1.5, -5], exp: 'sly', go: { exp: 'sly' } })] }),
  bell: out({ things: () => [Z.opening(1)], who: t => [who('dad', ...MD, { y: PY, at: [2.3, -1.15], exp: step(t, 'neutral', 'p378+.5', 'soft') }), who('marcus', 2.30, -1.15, { y: PY, at: MD, exp: 'brave', take: { s: -1, at: [-60, -320], prop: Z.bag(), hand: 'grip' } })] }),
};
module.exports = { flipDay, sayTxt, LINK: L };
