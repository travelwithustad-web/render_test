// what ties two places or two days together: the calendar, the way out of the house and back, the text on a line
const Z = require('./things'), { T, up, on, step, who, path, goer, cam, scene, K2, MP, W, H, INK, io, clamp, lerp, font } = Z;
// ---------- the calendar: flipDay(c, u, [['SAT', 16], ['FRI', 15]], back) one page every .36 s
const page = (c, [d, n]) => { Z.box(c, -360, 0, 720, 700, 10, '#fffdf6', 9); Z.txt(c, d, 0, 150, 190, '#d5322a'); Z.txt(c, String(n), 0, 430, 380, '#22283a'); };
const flipDay = (c, u, D, back) => { const q = (u - .18) / .36, n = D.length - 1, i = clamp(Math.floor(q), 0, n - 1), f = io(clamp(q - i)); c.save(); c.translate(W / 2, H / 2 - 290); c.rotate(-.025); c.shadowColor = 'rgba(8,10,40,.45)'; c.shadowBlur = 50; c.shadowOffsetY = 26; Z.box(c, -380, -130, 760, 850, 18, '#d5322a', 10); c.shadowColor = 'transparent'; Z.txt(c, 'MAY', 0, -62, 92, '#ffffff');
  page(c, back ? D[i] : D[i + 1]); c.save(); c.scale(1, Math.max(.002, back ? f : 1 - f)); page(c, back ? D[i + 1] : D[i]); c.restore();
  for (const x of [-230, 230]) { Z.box(c, x - 13, -172, 26, 84, 13, '#c9d0da', 7); } c.restore(); };
// ---------- a spoken line as text: every word pops in when it is said, all leave at once right after it
const sayTxt = (words, a, b, y = .85, size = 168) => (c, v, K, t) => { const out = 1 - up(t, b, .14); if (t < T(a) || out <= 0) return; c.save(); c.font = font(size); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const gap = size * .28, w = words.map(q => c.measureText(q[0]).width), all = w.reduce((p, q) => p + q, 0) + gap * (words.length - 1); let x = -all / 2; c.translate(W / 2, H * y); c.rotate(-.02); c.scale(out, out); c.globalAlpha = out;
  words.forEach(([s, d], i) => { const q = (t - T(a) - d) / .16; if (q > 0) { const k = q >= 1 ? 1 + .12 * Math.exp(-(q - 1) * 2.2) * Math.cos((q - 1) * 4) : 1.12 * io(q); c.save(); c.translate(x + w[i] / 2, 0); c.scale(k, k); c.translate(-w[i] / 2, 0); c.lineWidth = size * .24; c.strokeStyle = INK; c.strokeText(s, 0, 0); c.fillStyle = '#ffd92e'; c.fillText(s, 0, 0); c.restore(); } x += w[i] + gap; }); c.restore(); };
module.exports = { flipDay, sayTxt };
