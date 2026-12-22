// 場面の図：まちのなか その48（ていその はこ・でんちゅう・へんあつき）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, tree, arrow, bg, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', TEAL = '#35606a', BRN = '#6b4a33', SK = '#f3cfae', PT = '#4f6f8c';
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  const hatOf = (h, c) => h ? `<path d="M-9.500 -2.500Q-10 -13 0 -13T9 -4.500L12 -3.500V-2Z" fill="${c}"/><path d="M-5 -10.500Q-2 -12 1 -11.500" stroke="#fff" stroke-width="1.500" opacity=".6" fill="none" stroke-linecap="round"/>` : '';
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。har は ハーネス
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const dh = (a, b, y, c = BLU, t = 6) => `<path d="M${n1(a)} ${y}H${n1(b)}M${n1(a)} ${y - t}v${2 * t}M${n1(b)} ${y - t}v${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a', har: 1 }, WG = { ...WK, top: '#7fae8c' };
  const wins = (x, y, nx, ny, dx, dy, w, h, c = '#8fb8cb') => `<path fill="${c}" d="${rep(ny, j => rep(nx, i => `M${n1(x + i * dx)} ${n1(y + j * dy)}h${w}v${h}h${-w}z`))}"/>`;
  const car = (x, y, s, c, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-20 -6V-12H-14L-12 -21H6L8 -13H18Q21 -12 21 -6Z" fill="${c}"/><path d="M-10 -13L-9 -18.500H-3V-13ZM-1 -13V-18.500H4L5.500 -13Z" fill="#e3eef0"/><circle cx="-12" cy="-5" r="5" fill="#33363a"/><circle cx="13" cy="-5" r="5" fill="#33363a"/><circle cx="-12" cy="-5" r="2" fill="#c9cdc9"/><circle cx="13" cy="-5" r="2" fill="#c9cdc9"/></g>`;
  const BOYU = { ...BOY, head: -14 }, KIDU = { ...KID, head: -14 };
  const POINT = [[1, -13], [8, -18], [14, -24]];
  // ビル。(x, y) は ひだり うえ、yb は じめん。lit は よるに あかりの つく まど
  const bl = (x, y, w, yb, nx, ny, { c = '#d9cdb0', d = '#b8a988', g = '#86a9b8', e = '#f1ede0', s = 7, lit = 0, lc = '#f0cf73', wh = 0.56 } = {}) => {
    const u = (w - s - 6) / nx, f = (yb - y - 8) / ny, W = n1(u - 3.5), H = n1(f * wh), p = (i, j) => `M${n1(x + 5 + i * u)} ${n1(y + 8 + j * f)}h${W}v${H}h${-W}z`;
    return box(x, y, w, yb - y, c) + box(x + w - s, y, s, yb - y, d) + `<path fill="${g}" d="${rep(ny, j => rep(nx, i => p(i, j)))}"/>` + (lit ? `<path fill="${lc}" d="${rep(ny, j => rep(nx, i => ((i * 5 + j * 7 + i * j) % lit ? '' : p(i, j))))}"/>` : '') + box(x - 2, y - 1, w + 4, 4, e);
  };
  const ORG = '#e8742f', HV = '#c9634e', LV = '#e0ae35', CM = '#3f78ab', CT = '#4f9a6b', GW = '#5b666c', SKY = '#cfe5ec', BR = '#7a5140', GN = '#2f5f58';
  const man = (o = {}) => ({ top: '#4a5060', bottom: '#3d4350', hair: '#3f3a36', ...o });
  // ---------- でんちゅうの 部品 ----------
  const pole = (x, t, b, a, c, sh = 1) => (sh ? shadow(x, b, c * 1.3, c * 0.25) : '') + mt(`M${n1(x - a / 2)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x - c / 2)}Z`, '#b9bdbc') + mt(`M${n1(x + a * 0.16)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x + c * 0.16)}Z`, '#92979a') + mt(`M${n1(x - a / 2)} ${t}h${n1(a * 0.22)}L${n1(x - c * 0.28)} ${b}H${n1(x - c / 2)}Z`, '#d5d8d6') + `<ellipse cx="${x}" cy="${t}" rx="${n1(a / 2)}" ry="${n1(a * 0.18)}" fill="#d5d8d6"/>`;
  const ins = (x, y, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><path d="M-2 0V-3H-6V-6H-3V-8H-5V-11H5V-8H3V-6H6V-3H2V0Z" fill="${WHITE}"/><path d="M0 0V-3H6V-6H3V-8H5V-11H2V0Z" fill="#c3cdd1"/></g>`;
  const arm = (x, y, w, t = 5) => box(n1(x - w), n1(y), n1(2 * w), t, '#8d9ca4') + box(n1(x - w), n1(y + t * 0.6), n1(2 * w), n1(t * 0.4), '#6f7f88');
  // へんあつき。(x, y) は ふたの うえの まんなか
  const can = (x, y, w, h, o = {}) => { const a = w / 2, e = w * 0.1; return mt(`M${n1(x - a)} ${y}V${n1(y + h - e)}Q${n1(x - a)} ${y + h} ${x} ${y + h}T${n1(x + a)} ${n1(y + h - e)}V${y}Z`, o.c || '#9aa5a9') + mt(`M${n1(x + a * 0.42)} ${y}H${n1(x + a)}V${n1(y + h - e)}Q${n1(x + a)} ${n1(y + h - e / 3)} ${n1(x + a * 0.42)} ${n1(y + h - e * 0.2)}Z`, '#7d898e') + box(n1(x - a * 0.76), n1(y + e), n1(a * 0.22), n1(h - e * 2.4), '#c5ccce') + mt(`M${n1(x - a * 1.08)} ${y}V${n1(y + e * 1.5)}Q${x} ${n1(y + e * 3.4)} ${n1(x + a * 1.08)} ${n1(y + e * 1.5)}V${y}Z`, '#b0babd') + `<ellipse cx="${x}" cy="${y}" rx="${n1(a * 1.08)}" ry="${n1(e * 1.1)}" fill="#cfd6d8"/><path d="M${n1(x - a)} ${n1(y + h * 0.42)}Q${x} ${n1(y + h * 0.42 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.42)}M${n1(x - a)} ${n1(y + h * 0.66)}Q${x} ${n1(y + h * 0.66 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.66)}" stroke="#7d898e" stroke-width="${n1(Math.max(1, w * 0.04))}" fill="none"/>` + ins(x - a * 0.45, y + 1, w / 48) + ins(x + a * 0.45, y + 1, w / 48); };
  // せん。P は [x, y] の ならび。V へ むかって のびる（t は となりの はしらの とおさ）
  const run = (P, V, c, w, t = 0.45, f = 3) => { const L = (p, k) => [V[0] + (p[0] - V[0]) * k, V[1] + (p[1] - V[1]) * k], s = p => `${n1(p[0])} ${n1(p[1])}`; return `<path d="${P.map(p => { const a = L(p, t), m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2 + Math.abs(p[1] - a[1]) * 0.1]; return `M${s(V)}L${s(a)}Q${s(m)} ${s(p)}`; }).join('')}" stroke="${c}" stroke-width="${n1(w * 0.6)}" fill="none"/><path d="${P.map(p => `M${s(p)}L${s(L(p, f))}`).join('')}" stroke="${c}" stroke-width="${w}"/>`; };
  // でんちゅう 1ぽん。k は 1メートルの ながさ、たかさは 10.5メートル（つうしんだけは H で ひくく）
  const dp = (x, b, k, V, o = {}) => {
    const { gw = 1, hv = 1, lv = 1, cm = 1, tr = 1, H = 10.5, th = 1, far = 1, f = 3, tv = 0 } = o, y = m => n1(b - m * k), a = k * 0.42 * th, c = k * 0.62 * th, A = k * 1.35, r = x + k * 0.42;
    const hp = [[x - A + 5, y(9.55) - 9], [x, y(9.55) - 9], [x + A - 5, y(9.55) - 9]], lp = [8, 7.55, 7.1].map(m => [r, y(m)]), cy = y(8.75), cx = x - k * 0.98;
    return (far ? [0.2, 0.45].map(t => { const fx = V[0] + (x - V[0]) * t, fy = m => n1(V[1] + (y(m) - V[1]) * t); return `<path d="M${n1(fx)} ${fy(H)}V${fy(0)}${hv ? `M${n1(fx - A * t)} ${fy(9.55)}h${n1(A * 2 * t)}` : ''}" stroke="#9fabae" stroke-width="${n1(a * t * 1.1)}"/>`; }).join('') : '')
      + (gw ? run([[x, y(H)]], V, GW, 1.3, 0.45, f) : '') + (hv ? run(hp, V, HV, 2.2, 0.45, f) : '') + (lv ? run(lp, V, LV, 2.2, 0.45, f) : '') + (tv ? run([[r, y(6)]], V, CT, 3, 0.45, f) : '') + (cm ? run([[r, y(5)]], V, CM, 4, 0.45, f) : '')
      + pole(x, y(H), b, a, c)
      + (tr ? box(n1(cx), n1(cy + k * 0.35), n1(x - cx), 3, '#6f7f88') + box(n1(cx), n1(cy + k * 1.05), n1(x - cx), 3, '#6f7f88') + `<path d="M${n1(hp[0][0])} ${n1(y(9.55) - 4)}Q${n1(cx - 6)} ${n1(cy - 12)} ${n1(cx - 3)} ${n1(cy - 6)}" stroke="${HV}" stroke-width="1.800" fill="none"/><path d="M${n1(cx)} ${n1(cy + k * 1.5)}Q${n1(cx + 2)} ${n1(y(6.6))} ${n1(r)} ${y(7.1)}" stroke="${LV}" stroke-width="1.800" fill="none"/>` + can(n1(cx), n1(cy), n1(k * 0.98), n1(k * 1.6)) : '')
      + (hv ? arm(x, y(9.55), A, 4) + hp.map(p => ins(p[0], y(9.55), 0.85)).join('') : '')
      + (lv ? box(n1(r - 3), n1(y(8) - 4), 3, n1(k * 0.9 + 8), '#6f7f88') + lp.map(p => `<circle cx="${n1(p[0])}" cy="${p[1]}" r="3" fill="${WHITE}"/>`).join('') : '')
      + (tv ? box(n1(r - 4), n1(y(6) - 3), 6, 6, '#5d6c75') : '') + (cm ? box(n1(r - 5), n1(y(5) - 3.5), 8, 7, '#5d6c75') : '');
  };
  const house = (x, b, s, c = '#c9634e', d = '#a94f3d', lit) => `<g transform="translate(${x} ${b}) scale(${s})">${box(-30, -34, 60, 34, '#f6ecd6') + box(18, -34, 12, 34, '#dccbab') + mt('M-38 -32L-24 -58H24L38 -32Z', c) + mt('M24 -58L38 -32H20L12 -58Z', d) + box(-22, -25, 18, 14, lit ? '#ffe08a' : '#8fb8cb') + box(-14, -25, 2, 14, WHITE) + box(4, -24, 11, 24, '#8a5f3f')}</g>`;
  const heat = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-7 -6 7 -11 0 -18S5 -29 0 -34" stroke="#ef7a45" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const hills = (y, c = '#a9cbaa') => mt(`M0 ${y}V${y - 26}Q60 ${y - 48} 130 ${y - 24}T320 ${y - 30}V${y}Z`, c);
  // そうでんてっとう
  const pylon = (x, b, h, w, c = '#74858d') => { const y = t => n1(b - h * t); return `<path d="M${x - w} ${b}L${x - w * 0.22} ${y(0.62)}L${x - w * 0.16} ${y(1)}H${x + w * 0.16}L${x + w * 0.22} ${y(0.62)}L${x + w} ${b}M${x - w * 0.85} ${y(0.93)}H${x + w * 0.85}M${x - w * 1.05} ${y(0.78)}H${x + w * 1.05}M${x - w * 0.85} ${y(0.63)}H${x + w * 0.85}M${x - w} ${b}L${x + w * 0.5} ${y(0.4)}L${x - w * 0.2} ${y(0.62)}M${x + w} ${b}L${x - w * 0.5} ${y(0.4)}L${x + w * 0.2} ${y(0.62)}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linejoin="round"/>`; };

  // ---------- せんだいの はこの 10しな ----------
  {
    const pg = (x, y, w, h, c = '#fdf8ea') => op(box(x - w / 2 + 2, y + 2, w, h, INK), 0.18) + box(x - w / 2, y, w, h, c), ln = (x, y, n, w = 22) => `<path d="${rep(n, i => `M${x - w / 2} ${y + i * 5}h${i % 3 === 2 ? w * 0.7 : w}`)}" stroke="#9aa3a6" stroke-width="1.800"/>`;
    const roll = c => (x, y) => pg(x, y, 32, 42) + box(x - 16, y, 32, 9, c) + ln(x + 4, y + 15, 5, 16) + `<path d="${rep(5, i => `M${x - 10} ${y + 15 + i * 5}h.1`)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
    const I = [
      [(x, y) => op(box(x - 21, y + 8, 46, 32, INK), 0.2) + box(x - 23, y + 5, 46, 32, '#7d858a') + box(x - 20, y + 8, 40, 26, '#a5adb1') + T(x, y + 27, '定礎', 16, '#3f4548', 'middle', 700), 'ていその', 'いた'],
      [(x, y) => pg(x, y, 34, 42) + box(x - 9, y + 7, 18, 20, '#8fb0c0') + `<path d="M${x - 9} ${y + 13}h18M${x - 9} ${y + 19}h18" stroke="${WHITE}" stroke-width="2"/>` + ln(x, y + 33, 2, 22), 'こうじの', 'がいよう'],
      [roll('#c9634e'), 'やくしょの', 'めいぼ'],
      [(x, y) => pg(x, y + 4, 46, 34) + `<path d="M${x - 17} ${y + 32}a17 17 0 0 1 34 0M${x - 11} ${y + 32}a11 11 0 0 1 22 0" stroke="#4a7d60" stroke-width="3.500" stroke-dasharray="3 2.500" fill="none"/>` + box(x - 4, y + 29, 8, 4, BR), 'せきの', 'ひょう'],
      [roll('#4f7fa8'), 'いいんかい', 'めいぼ'], [roll('#7d6aa0'), 'じむしょの', 'めいぼ'],
      [(x, y) => pg(x, y, 36, 42) + `<path d="M${x - 13} ${y + 8}h26v28h-26zM${x - 13} ${y + 15}h26M${x - 13} ${y + 22}h26M${x - 13} ${y + 29}h26M${x} ${y + 8}v28" stroke="#5a7f94" stroke-width="1.500" fill="none"/>`, 'よさん', ''],
      [(x, y) => pg(x, y + 2, 46, 38) + `<path d="M${x} ${y + 14}v7M${x - 15} ${y + 27}v-6h30v6M${x} ${y + 21}v6" stroke="#8a8f92" stroke-width="1.500" fill="none"/>` + box(x - 7, y + 7, 14, 8, ORG) + [-15, 0, 15].map(d => box(x + d - 5, y + 26, 10, 8, '#f0b27a')).join(''), 'そしきず', ''],
      [(x, y) => pg(x, y, 40, 43, '#efe6cf') + box(x + 9, y + 4, 7, 17, INK) + box(x - 16, y + 5, 21, 4, '#5a5f66') + box(x - 16, y + 12, 21, 14, '#a9b0ae') + ln(x, y + 31, 3, 32), 'しんぶん', '8がつ 4か'],
      [(x, y) => pg(x, y, 32, 42, '#7fb08c') + box(x - 11, y + 5, 22, 7, '#fdf8ea') + `<circle cx="${x}" cy="${y + 25}" r="8" fill="#f3d58a"/>` + box(x - 11, y + 36, 22, 2.5, '#fdf8ea'), 'しせい', 'だより'],
    ];
    add('bl-cs-sendai-items', '320 268', 'せんだいしやくしょのはこには、ていそのいた、こうじのがいよう、めいぼ、ぎいんのせきのひょう、よさん、そしきず、1965ねん8がつ4かのしんぶんなど10しながはいっていた', `
    ${bg(268, '#d9cdb4')}${box(0, 40, 320, 190, '#b9cfd0')}${box(0, 40, 320, 5, '#d5e4e3')}
    ${op(box(120, 48, 96, 10, INK), 0.18)}${mt('M112 22H208L216 12H120Z', '#4e585d')}${box(112, 22, 96, 32, '#8f9ba1')}${box(112, 22, 96, 5, '#b4bfc5')}${box(196, 27, 12, 27, '#76838a')}
    ${I.map((a, i) => { const x = 32 + (i % 5) * 64, y = i < 5 ? 66 : 148; return a[0](x, y) + T(x, y + 56, a[1], 11.5, '', 'middle', 700) + (a[2] ? T(x, y + 69, a[2], 11.5, '', 'middle', 700) : ''); }).join('')}
    ${tg(56, 24, 'せんだいし', null, null, 13)}${tg(265, 24, 'なかみ 10しな', null, null, 12.5)}
    ${cap(268, 230, '1965ねんの しんぶんも あった', NAVY, 17)}`);
  }

  // ---------- 58ねんぶりに あける ----------
  add('bl-cs-sendai-open', '320 260', 'せんだいしは2023ねん10がつ26にちにはこをあけるセレモニーをして、なかみをてんじした。やく58ねんぶり', `
    ${bg(260, '#e6e0d0')}${box(0, 0, 320, 14, '#c9bfa8')}${mt('M0 14H46Q40 90 30 184H0ZM320 14H274Q280 90 290 184H320Z', '#8f4a4a')}${mt('M12 14H22Q20 100 12 184H4ZM308 14H298Q300 100 308 184H316Z', '#a96060')}
    ${GR(184, 76, '#b99a78', '#9f8262')}
    ${shadow(120, 203, 78, 5)}${stand([68, 178], 1.5, man({ armN: [[1, -13], [12, -9], [23, -14]], happy: true, ex: `<circle cx="23.500" cy="-14.500" r="3" fill="${WHITE}"/>` }))}${stand([176, 178], 1.5, man({ top: '#5f7f9a', long: true, hair: '#5a4334', flip: -1, armN: [[1, -13], [12, -9], [23, -14]], happy: true, ex: `<circle cx="23.500" cy="-14.500" r="3" fill="${WHITE}"/>` }))}
    <g transform="translate(122 106) rotate(-3)">${box(-19, 0, 38, 44, '#efe6cf')}${box(9, 5, 6, 17, INK)}${box(-15, 5, 20, 4, '#5a5f66')}${box(-15, 12, 20, 13, '#a9b0ae')}<path d="M-15 30H15M-15 35H15M-15 40H8" stroke="#9aa3a6" stroke-width="1.800"/></g>
    ${mt('M88 142H156L162 132H82Z', '#4e585d')}${box(86, 142, 72, 24, '#8f9ba1')}${box(86, 142, 72, 4, '#b4bfc5')}${box(148, 146, 10, 20, '#76838a')}${mt('M162 164L190 158L194 162L166 168Z', '#8f9ba1')}
    ${box(46, 166, 152, 36, '#f4efe2')}${box(46, 166, 152, 5, WHITE)}<path d="M66 171V202M96 171V202M126 171V202M156 171V202M182 171V202" stroke="#dcd3bd" stroke-width="2.500"/>
    ${box(226, 160, 76, 42, BR)}${op(box(226, 118, 76, 42, '#bfe0ea'), 0.7)}<path d="M226 160V118H302V160" stroke="#8aa9b5" stroke-width="2" fill="none"/>${box(233, 136, 18, 24, '#fdf8ea')}${box(255, 132, 20, 28, '#efe6cf')}${box(258, 136, 14, 9, '#a9b0ae')}${box(280, 142, 17, 18, '#7d858a')}
    ${tg(122, 76, 'はこを あける', null, null, 13)}${tg(264, 96, 'なかみの てんじ', 264, 131, 12)}${tg(160, 34, '2023ねん 10がつ 26にち', null, null, 15)}
    ${cap(260, 214, 'やく 58ねんぶりに あける', BR, 19)}`);

  // ---------- おく ばしょ ----------
  add('bl-cs-no-rule', '320 250', 'なかにいれるもの、おくばしょにきまりはない。しょうめんのいりぐちのちかくがおおい', `
    ${bg(250, '#d5e6ea')}${cloud(18, 30, 0.7)}${box(30, 20, 260, 170, '#dccfb4')}${box(278, 20, 12, 170, '#bfae8c')}${box(24, 14, 272, 9, '#f1ede0')}${wins(44, 34, 7, 2, 34, 24, 24, 16)}
    <path d="M30 130H92M30 154H92M228 130H278M228 154H278M52 106V130M70 130V154M52 154V190M250 106V130M240 154V190" stroke="#c6b796" stroke-width="1.500"/>
    ${box(88, 92, 144, 9, '#6f7f88')}${op(box(88, 101, 144, 5, INK), 0.2)}${box(108, 101, 104, 89, '#5b7886')}${box(112, 105, 46, 85, '#a9ccd9')}${box(162, 105, 46, 85, '#a9ccd9')}${mt('M112 160L146 105H158L112 180ZM162 160L196 105H208L162 180Z', '#c9e2ea')}<path d="M153 138V160M167 138V160" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${box(0, 188, 320, 62, '#cdbb99')}${box(94, 186, 132, 8, '#e6dcc4')}
    ${op(box(241, 143, 32, 25, INK), 0.2)}${box(238, 140, 32, 25, '#7d858a')}${box(240, 142, 28, 21, '#a5adb1')}${T(254, 157, '定礎', 12, '#33383b', 'middle', 700)}<circle cx="254" cy="152" r="23" fill="none" stroke="${RED}" stroke-width="3.500"/>
    ${tree(14, 198, 1)}${tree(306, 198, 0.9)}${shadow(66, 201, 13, 3)}${stand([66, 200], 1, { ...BOYU, armN: POINT })}
    ${tg(160, 78, 'いりぐち', 160, 104, 13)}${tg(252, 112, 'ていその いた', 254, 144, 12)}
    ${band2(250, 204, 'いりぐちの ちかくが おおい', 'いれるもの・おく ばしょの きまりは ない', NAVY, 17)}`);

  // ---------- ていそしきの じき ----------
  add('bl-cs-date', '320 240', 'いまは、たてものができあがるちょくぜんにていそしきをおこなうことがおおい', `
    ${bg(240, SKY)}${cloud(48, 34, 0.8)}${cloud(144, 26, 0.6)}${city(150, '#bcd5dd')}${box(0, 146, 320, 60, '#cdbb99')}${box(0, 146, 320, 4, '#b39f78')}
    ${mt('M8 147H50L44 162H16Z', '#8a6a48')}<path d="M52 124L38 110L28 130" stroke="#e5a52f" stroke-width="5" fill="none" stroke-linejoin="round"/>${mt('M22 128H33L31 140H20Z', '#6b767d')}${box(48, 120, 24, 16, '#e5b844')}${box(52, 112, 12, 12, '#8fb8cb')}<rect x="46" y="137" width="30" height="9" rx="4.500" fill="#4a4f52"/>
    <path d="M106 146V68H150V146M128 68V146M106 88H150M106 107H150M106 127H150" stroke="#b5583f" stroke-width="4" fill="none"/>
    ${bl(207, 64, 46, 146, 3, 5, { c: '#d9b083', d: '#b28a5e' })}<path d="M203 146V84M257 146V84M199 98H207M253 98H261M199 122H207M253 122H261" stroke="#7d8d96" stroke-width="2.500"/>
    ${bl(265, 64, 46, 146, 3, 5, { c: '#d9b083', d: '#b28a5e' })}${box(280, 134, 14, 12, '#5b7886')}
    ${box(223, 134, 16, 12, '#7d858a')}${stand([206, 156], 0.5, man())}${stand([252, 156], 0.5, man({ top: '#7a5140', flip: -1 }))}
    <path d="M36 170H288" stroke="#8a7650" stroke-width="5" stroke-linecap="round"/>${[36, 128, 288].map(x => `<circle cx="${x}" cy="170" r="6" fill="${WHITE}" stroke="#8a7650" stroke-width="3"/>`).join('')}<circle cx="230" cy="170" r="9" fill="${RED}" stroke="${WHITE}" stroke-width="2.500"/>
    ${T(36, 191, 'ちゃっこう', 12.5, '', 'middle', 700)}${T(128, 191, 'ほねぐみ', 12.5, '', 'middle', 700)}${T(285, 191, 'かんせい', 12.5, '', 'middle', 700)}
    ${tg(230, 32, 'いまの ていそしき', 230, 139, 13, RED)}
    ${cap(240, 202, 'できあがる ちょくぜんが おおい', NAVY, 17)}`);

  // ---------- なんねん まえ？ ----------
  add('bl-look-cornerstone', '320 252', 'ビルのいりぐちのまわりでていそのいたをさがし、かいてあるとしからなんねんまえかけいさんする', `
    ${bg(252, '#d9ccb0')}${rep(5, j => rep(5, i => box((j % 2 ? -36 : 0) + i * 76 + 1.5, j * 42 + 1.5, 73, 39, ['#e6dabf', '#dfd1b2', '#eae0c8'][(i + j) % 3])))}
    ${box(270, 0, 50, 204, '#6f7f88')}${box(277, 6, 43, 198, '#a9ccd8')}${mt('M277 150L320 70V120L277 200Z', '#c9e2ea')}${box(283, 104, 5, 44, '#4a4f52')}
    ${op(box(56, 66, 130, 86, INK), 0.18)}${box(50, 60, 130, 86, '#7d858a')}${mt('M50 60H180L174 66H56V140L50 146Z', '#b4bcc0')}${box(56, 66, 118, 74, '#959fa3')}
    ${T(115, 102, '定礎', 32, '#33383b', 'middle', 700)}${T(115, 130, '1965', 22, '#33383b', 'middle', 700)}
    ${box(0, 196, 320, 56, '#b0a48c')}${box(0, 196, 320, 4, '#94886f')}
    ${shadow(224, 208, 24, 4)}${stand([224, 207], 1.75, { ...KID, flip: -1, head: -4, armN: [[1, -13], [5, -8], [8, -17]] })}
    <rect x="137" y="12" width="125" height="36" rx="18" fill="${WHITE}"/><circle cx="222" cy="60" r="6" fill="${WHITE}"/><circle cx="223" cy="76" r="3.500" fill="${WHITE}"/>${T(199.5, 35, 'なんねん まえ？', 14, '', 'middle', 700)}
    ${tg(72, 32, 'ていその いた', 72, 63, 13)}${tg(66, 172, 'かいて ある とし', 82, 126, 12.5)}
    ${cap(252, 210, 'いまの とし − 1965 ＝ ？', NAVY, 19)}`);

  // ---------- でんあつを さげて いく ----------
  {
    const st = [[0, 100, '#8fb58d', '#6f9a72'], [80, 126, '#9dc098', '#7ea67c'], [160, 152, '#abcaa3', '#8bb187'], [240, 178, '#b9d4ae', '#98bc92']];
    const v = (x, y, s, z) => `<g class="lb"><rect x="${x - 36}" y="${y - 12}" width="72" height="24" rx="12" fill="${WHITE}"/>${T(x, y + 5, s, z, '#b8432f', 'middle', 700)}</g>`;
    add('pole-voltage-steps', '320 262', 'はつでんしょから50まんボルトでおくりだし、へんでんしょで6まん6000ボルト、でんちゅうで6600ボルト、いえでは100ボルトや200ボルトと、だんだんさげていく', `
    ${bg(262, SKY)}${sun(292, 28, 13)}${cloud(188, 36, 0.8)}
    <path d="M56 64Q92 96 128 98M146 100Q172 114 191 104M216 118Q236 152 262 148" stroke="#5f6b70" stroke-width="2" fill="none"/>
    <g transform="translate(0 -4)">${mt('M8 104V74H38V104Z', '#d8d2c2')}${box(30, 74, 8, 30, '#b8b09c')}${mt('M14 74L16 46H24L26 74Z', '#e9e4d6')}${box(16, 50, 8, 6, HV)}${op(cloud(28, 38, 0.45), 0.8)}${pylon(56, 104, 46, 10)}</g>
    <g transform="translate(0 -6)">${box(90, 118, 26, 14, '#d8d2c2')}${box(108, 118, 8, 14, '#b8b09c')}<path d="M88 132V104H146V132M128 104V132" stroke="#74858d" stroke-width="3" fill="none"/>${[98, 108, 138].map(x => ins(x, 118, 0.8)).join('')}${box(132, 116, 12, 16, '#8d9ca4')}</g>
    <g transform="translate(0 -8)">${pole(202, 104, 160, 5, 7, 0)}${arm(202, 116, 13, 3)}${[191, 202, 213].map(x => ins(x, 116, 0.6)).join('')}${box(204, 128, 8, 2, '#6f7f88')}${can(216, 126, 13, 20)}</g>
    ${house(284, 178, 0.8)}
    ${st.map(([x, y, c, d]) => box(x, y, 81, 262 - y, c) + box(x, y, 81, 5, d)).join('')}
    ${v(40, 121, '50まん', 15)}${v(120, 147, '6まん6000', 13)}${v(200, 173, '6600', 15)}${v(280, 199, '100・200', 14)}
    ${[['はつでんしょ', 40, 147], ['へんでんしょ', 120, 173], ['でんちゅう', 200, 199], ['いえ', 280, 225]].map(a => T(a[1], a[2], a[0], 11.5, '', 'middle', 700)).join('')}
    ${tg(200, 62, 'だんだん さげる', null, null, 13)}${arrow(278, 108, 125, 34, ORG, 9)}
    ${cap(262, 232, 'すうじは ボルト', NAVY, 16)}`);
  }

  // ---------- たかい でんあつで おくる わけ ----------
  {
    const row = (y, c, w, hs) => `${pylon(34, y + 92, 78, 16)}${pylon(286, y + 92, 78, 16)}<path d="M-4 ${y + 32}Q16 ${y + 38} 34 ${y + 32}Q160 ${y + 66} 286 ${y + 32}Q304 ${y + 38} 324 ${y + 32}" stroke="${c}" stroke-width="${w}" fill="none"/>${hs.map(x => heat(x, n1(y + 32 + 17 * (1 - ((x - 160) / 126) ** 2) - 6), 0.8)).join('')}`;
    add('pole-why-high-voltage', '320 262', 'たかいでんあつでおくると、とちゅうでねつになってにげるでんきがすくない。ひくいでんあつだと、にげるでんきがおおい', `
    ${bg(131, SKY)}${hills(114)}${box(0, 106, 320, 25, '#8bb18f')}${box(0, 131, 320, 131, '#f0dcc0')}<g transform="translate(0 131)">${hills(114, '#d8c79a')}${box(0, 106, 320, 25, '#c3b07c')}</g>
    ${row(16, HV, 4, [160])}${row(147, LV, 4, [70, 106, 142, 178, 214, 250])}${box(0, 129, 320, 4, WHITE)}
    ${tg(160, 14, 'たかい でんあつ', null, null, 14)}${tg(160, 146, 'ひくい でんあつ', null, null, 14)}
    ${tg(222, 40, 'ねつ', 163, 49, 13)}
    ${T(160, 124, 'にげる でんきが すくない', 15, INK, 'middle', 700)}${T(160, 255, 'ねつに なって にげる でんきが おおい', 14.5, INK, 'middle', 700)}`);
  }

  // ---------- いえに とどくまで（ゆうがた） ----------
  add('pole-to-house', '320 262', 'でんちゅうの6600ボルトのでんきは、はいいろのへんあつきで100ボルトや200ボルトにさげられ、ひきこみせんでいえにとどく', `
    <linearGradient id="pole-to-house-n" x2="0" y2="1"><stop stop-color="#7f93b8"/><stop offset="1" stop-color="#f3c9a0"/></linearGradient><rect width="320" height="262" fill="url(#pole-to-house-n)"/>
    ${mt('M0 228V192H26V178H54V200H120V186H150V228Z', '#7a86a3')}${box(0, 224, 320, 38, '#8a8a86')}${box(0, 220, 320, 6, '#c9c0ab')}
    <path d="M-4 34Q20 44 50 31L64 0M-4 42Q30 52 84 31L98 0M-4 50Q50 60 118 31L132 0" stroke="${HV}" stroke-width="2.600" fill="none"/><path d="M-4 126Q40 136 92 126M-4 137Q40 147 92 137M-4 148Q40 158 92 148" stroke="${LV}" stroke-width="2.600" fill="none"/>
    ${pole(84, 14, 238, 11, 17)}${arm(84, 40, 42, 6)}${[50, 84, 118].map(x => ins(x, 40, 0.95)).join('')}
    ${box(88, 74, 18, 5, '#6f7f88')}${box(88, 100, 18, 5, '#6f7f88')}<path d="M118 34Q134 48 122 62" stroke="${HV}" stroke-width="2.600" fill="none"/><path d="M116 116Q120 132 94 137" stroke="${LV}" stroke-width="2.600" fill="none"/>${can(116, 68, 32, 50)}
    ${box(88, 120, 4, 34, '#6f7f88')}${[126, 137, 148].map(y => `<circle cx="92" cy="${y}" r="4" fill="${WHITE}"/>`).join('')}
    <path d="M92 148Q150 176 209 170" stroke="${LV}" stroke-width="3" fill="none"/>
    ${box(212, 164, 92, 64, '#f3e4c6')}${box(290, 164, 14, 64, '#d3bf98')}${mt('M198 168L216 134H298L316 168Z', '#c9634e')}${mt('M298 134L316 168H292L282 134Z', '#a94f3d')}${box(218, 180, 40, 30, '#ffe08a')}<path d="M238 180V188" stroke="${INK}" stroke-width="1.500"/>${mt('M230 194Q238 184 246 194Z', '#c9634e')}<path d="M218 180H258V210H218Z" stroke="${WHITE}" stroke-width="3" fill="none"/>${box(266, 184, 18, 44, '#8a5f3f')}<circle cx="209" cy="170" r="4" fill="${WHITE}"/>
    ${tg(212, 26, '6600ボルト', 128, 50, 14)}${arrow(212, 62, 180, 17, '#fff1cf', 8)}${tg(218, 75, 'へんあつきで さげる', 126, 90, 13)}${arrow(212, 107, 180, 17, '#fff1cf', 8)}${tg(214, 120, '100・200ボルト', 115, 122, 13)}
    ${tg(142, 194, 'ひきこみせん', 156, 169, 12.5)}${tg(258, 246, 'いえ', null, null, 13)}`);

  // ---------- うえから じゅんに ----------
  add('pole-top-to-bottom', '320 266', 'でんちゅうをうえからみると、てっぺんにかみなりよけのせん、そのしたによこにならぶ3ぼんのこうあつせん、たてにならぶ3ぼんのていあつせん、いちばんしたにでんわやインターネットのせん', `
    ${bg(266, SKY)}${hills(236)}${house(262, 238, 0.85)}${tree(186, 238, 0.9)}${tree(12, 238, 0.7)}${box(0, 234, 320, 32, '#cdbb99')}${box(0, 234, 320, 4, '#b8a582')}
    ${dp(110, 246, 20.5, [54, 233])}
    ${arrow(26, 44, 0, 90, ORG, 8)}${T(30, 166, 'うえほど', 12.5, '', 'middle', 700)}${T(30, 181, 'つよい', 12.5, '', 'middle', 700)}
    ${tg(232, 18, 'かみなりよけの せん', 110, 30.8, 12.5)}
    ${tg(236, 50, 'こうあつせん 6600ボルト', 133, 41.2, 12)}${T(236, 74, 'よこに 3ぼん', 12.5, '', 'middle', 700)}
    ${tg(227, 102, 'ていあつせん 100・200ボルト', 119, 91.2, 11.5)}${T(230, 126, 'たてに 3ぼん', 12.5, '', 'middle', 700)}
    ${tg(230, 152, 'でんわ・インターネット', 119, 143.5, 12.5)}${T(230, 176, 'つうしんの せん', 12.5, '', 'middle', 700)}`);

  // ---------- 7・6・5メートル（1メートル＝20） ----------
  {
    const G = 222, y = m => G - m * 20, bd = (a, h, c, s, t) => `<rect x="128" y="${a}" width="186" height="${h}" rx="7" fill="${c}"/>` + s;
    add('pole-heights-7-6-5', '320 262', 'せんのたかさのめやす。7メートルよりうえはでんきのかいしゃ、6メートルあたりはケーブルテレビなど、5メートルあたりはでんわのかいしゃ', `
    ${bg(262, '#dfeef0')}${mt('M120 222V172H150V186H188V160H226V180H262V166H300V222Z', '#c3dae0')}${box(0, 218, 320, 44, '#a9ada6')}${box(0, 218, 320, 5, '#d6ccb6')}
    ${rep(10, i => box(12, y(i + 1), 9, 20, i % 2 ? WHITE : '#d9705c'))}${[5, 6, 7].map(m => `<path d="M42 ${y(m)}H128" stroke="${INK}" stroke-width="1.300" stroke-dasharray="4 3"/>` + T(33, y(m) + 5, m, 15, '', 'middle', 700)).join('')}
    ${dp(92, 224, 20.1, [54, 217], { tv: 1 })}
    ${bd(18, 60, '#f0b6a6', B(221, 43, '7メートルより うえ', INK, 15) + T(221, 63, 'でんきの かいしゃ', 13.5))}${bd(84, 32, '#b4d8bd', T(221, 104.5, '6メートル：ケーブルテレビなど', 12, '', 'middle', 700))}${bd(121, 32, '#aecbe4', T(221, 141.5, '5メートル：でんわの かいしゃ', 12, '', 'middle', 700))}
    ${shadow(150, 231, 9, 2)}${stand([150, 230], 0.48, BOYU)}${stand([170, 230], 0.62, man({ top: '#5f9f7f', flip: -1 }))}${car(252, 234, 1.4, '#c9634e')}
    ${T(160, 254, 'たかさの めやす', 14.5, '', 'middle', 700)}`);
  }

  // ---------- 80じょう：うでがねは べつべつ（1メートル＝130） ----------
  add('pole-rule-80', '320 260', 'きまり。よわいでんきのせんは、つよいでんきのせんのしたにはる。べつべつのうでがねにつけて、0.5メートルいじょうはなす', `
    ${bg(260, '#bfdce8')}${cloud(276, 34, 0.7)}${mt('M0 214V196L30 178L60 196V214ZM230 214V188L268 168L306 188V214Z', '#a9c3cc')}
    ${pole(112, 10, 230, 24, 29, 0)}
    ${[[63, HV, '#eba08f'], [149, LV, '#f8dc8c']].map(([y, c, l]) => `<path d="M72 ${y + 8}L112 ${y + 34}L152 ${y + 8}" stroke="#6f7f88" stroke-width="5" fill="none"/>` + arm(112, y, 92, 11) + [34, 112, 190].map(x => ins(x, y, 1.6) + `<circle cx="${x}" cy="${y - 11}" r="10" fill="${c}"/><circle cx="${x - 2}" cy="${y - 13}" r="6.500" fill="${l}"/><circle cx="${x}" cy="${y - 11}" r="4.500" fill="#a5633a"/>`).join('')).join('')}
    ${dv(214, 52, 138, BLU, 7)}
    ${tg(262, 58, 'つよい せん', 199, 52, 13)}${tg(262, 144, 'よわい せん', 199, 138, 13)}${tg(262, 88, '0.5メートル', null, null, 13)}${tg(262, 110, 'いじょう', null, null, 13)}
    ${tg(253, 184, 'べつべつの うでがね', 170, 156, 12)}
    ${band2(260, 212, 'よわい せんは つよい せんの した', 'くにの きまり', GN, 17.5)}`);

  // ---------- 81じょう：でんきが うえ、つうしんが した（たんぼ） ----------
  {
    const X = [62, 258], w = (y, c, k) => `<path d="M-6 ${y + 5}Q30 ${y + 9} ${X[0]} ${y}Q160 ${y + 20} ${X[1]} ${y}Q290 ${y + 9} 326 ${y + 5}" stroke="${c}" stroke-width="${k}" fill="none"/>`;
    add('pole-rule-81', '320 240', 'きまり。でんきのせんがうえ、でんわやインターネットのつうしんのせんがした', `
    ${bg(240, '#d3e8ec')}${sun(28, 30, 12)}${cloud(272, 24, 0.6)}${mt('M0 168Q50 116 104 146Q170 104 236 144Q286 122 320 148V180H0Z', '#93b795')}${box(0, 164, 320, 36, '#a8c56f')}<path d="${rep(4, i => `M0 ${171 + i * 8}H320`)}" stroke="#86a952" stroke-width="3" stroke-dasharray="3 4"/>${mt('M130 200L152 164H160L176 200Z', '#d9c79c')}
    ${X.map(x => pole(x, 22, 196, 8, 12)).join('')}${w(40, LV, 3)}${w(51, LV, 3)}${w(62, LV, 3)}${w(118, CM, 5)}${X.map(x => box(x - 2, 34, 4, 34, '#6f7f88') + [40, 51, 62].map(y => `<circle cx="${x}" cy="${y}" r="3.800" fill="${WHITE}"/>`).join('') + box(x - 6, 113, 12, 10, '#5d6c75')).join('')}
    ${arrow(100, 82, 0, 28, ORG, 9)}${arrow(220, 116, 180, 28, ORG, 9)}
    ${tg(160, 30, 'でんきの せん', 160, 50, 14)}${tg(160, 152, 'つうしんの せん', 160, 128, 14)}
    ${B(160, 96, 'うえ と した', INK, 15)}
    ${cap(240, 200, 'でんきが うえ、つうしんが した', GN, 18)}`);
  }

  // ---------- みちの うえは 6メートル（1メートル＝22） ----------
  {
    const G = 206;
    const truck = `<g transform="translate(212 ${G})">${box(-27, -78, 54, 66, '#e9e4d4')}${box(19, -78, 8, 66, '#c7bfa8')}${box(-24, -52, 48, 42, '#5b8fb5')}${box(-20, -48, 40, 19, '#dceef2')}${mt('M-20 -29L-8 -48H2L-10 -29Z', '#f4fafb')}${box(-14, -22, 28, 6, '#39596f')}${box(-26, -13, 52, 7, '#4a4f52')}<circle cx="-18" cy="-18" r="4" fill="#fff3b8"/><circle cx="18" cy="-18" r="4" fill="#fff3b8"/>${box(-24, -6, 10, 6, '#2f3336')}${box(14, -6, 10, 6, '#2f3336')}</g>`;
    const back = `<g transform="translate(126 ${G})">${mt('M-14 -21L-11 -32H11L14 -21Z', '#c9634e')}${mt('M-11 -21L-9 -29H9L11 -21Z', '#cfe3ea')}<rect x="-18" y="-22" width="36" height="17" rx="4" fill="#c9634e"/>${box(-17, -17, 7, 4, '#ff8f78')}${box(10, -17, 7, 4, '#ff8f78')}${box(-6, -14, 12, 5, WHITE)}${box(-15, -5, 7, 5, '#2f3336')}${box(8, -5, 7, 5, '#2f3336')}</g>`;
    add('pole-6m', '320 256', 'どうろをよこぎるでんせんは、みちのめんから6メートルいじょうのたかさにはる', `
    ${bg(256, SKY)}${cloud(222, 32, 0.8)}${mt('M70 206V150H112V166H150V136H186V160H240V206Z', '#b9d3db')}${box(0, G - 4, 320, 54, '#cdbb99')}${mt(`M76 ${G - 2}H252L270 256H54Z`, '#8d9293')}${mt(`M166 ${G}H170L173 ${G + 8}H165Z`, WHITE)}
    ${pole(40, 18, G, 9, 14)}${pole(292, 18, G, 9, 14)}<path d="M40 56Q166 88 292 56" stroke="${LV}" stroke-width="4" fill="none"/>${[40, 292].map(x => `<circle cx="${x}" cy="56" r="5" fill="${WHITE}"/>`).join('')}
    ${back}${truck}${stand([63, G], 0.7, man({ top: '#5f9f7f' }))}
    ${dv(170, 74, 206, RED, 7)}
    ${tg(120, 112, '6メートル', null, null, 14.5)}${tg(120, 135, 'いじょう', null, null, 14.5)}${tg(94, 34, 'でんせん', 102, 68, 13)}
    ${cap(256, 216, 'みちを よこぎる せんは たかく', GN, 18)}`);
  }

  // ---------- まがりかど（うえから） ----------
  {
    const roof = (x, y, w, h, a, b) => op(box(x + 4, y + 4, w, h, INK), 0.18) + box(x, y, w, h, a) + mt(`M${x} ${y + h}L${x + h / 2} ${y + h / 2}H${x + w - h / 2}L${x + w} ${y + h}Z`, b) + `<path d="M${x + h / 2} ${y + h / 2}H${x + w - h / 2}" stroke="${WHITE}" stroke-width="1.500" opacity=".6"/>`, bush = (x, y) => `<circle cx="${x + 2}" cy="${y + 2}" r="10" fill="${INK}" opacity=".15"/><circle cx="${x}" cy="${y}" r="10" fill="#5f9f7f"/><circle cx="${x - 3}" cy="${y - 3}" r="5" fill="#86b99a"/>`;
    add('pole-corner-exception', '320 252', 'まがりかどのでんちゅうや、せんがわかれるでんちゅうでは、せんのならびかたがちがうことがある。うえからみたず', `
    ${bg(252, '#b7cf9f')}${mt('M0 126H176V0H252V206H0Z', '#d6ccb6')}${mt('M0 134H184V0H244V198H0Z', '#8d9293')}<path d="M0 166H214V0" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 10" fill="none"/>
    ${roof(14, 34, 66, 44, '#c9634e', '#a94f3d')}${roof(96, 50, 56, 40, '#6f8fa8', '#56758e')}${roof(262, 12, 52, 38, '#8a7a69', '#6f6153')}${roof(262, 144, 50, 40, '#c9634e', '#a94f3d')}${bush(18, 108)}${bush(90, 106)}
    <g transform="translate(60 150)"><rect x="-19" y="-9" width="38" height="18" rx="5" fill="#e5b844"/><rect x="-8" y="-7.500" width="18" height="15" rx="3" fill="#f3d58a"/>${box(-14, -6.5, 4, 13, '#dceef2')}${box(11, -6.5, 4, 13, '#dceef2')}</g>
    ${op(mt('M168 122L190 140L194 134L176 114Z', INK), 0.2)}
    <path d="M-4 106H150M-4 118H150M-4 130H150M156 -4V94M168 -4V94M180 -4V94" stroke="${HV}" stroke-width="2.600"/><path d="M150 106Q156 106 156 94M150 118Q168 118 168 94M150 130Q180 130 180 94" stroke="${HV}" stroke-width="2.200" fill="none"/>
    ${box(147, 100, 6, 36, '#6f7f88')}${box(150, 91, 36, 6, '#6f7f88')}<circle cx="168" cy="118" r="10" fill="#92979a"/><circle cx="168" cy="118" r="7.500" fill="#d5d8d6"/>${[[150, 106], [150, 118], [150, 130], [156, 94], [168, 94], [180, 94]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.200" fill="${WHITE}"/>`).join('')}
    ${tg(68, 20, 'うえから みた ず', null, null, 13)}${tg(250, 92, 'まがりかどの はしら', 172, 116, 12.5)}
    ${cap(252, 210, 'ならびかたが ちがう ことが ある', GN, 17.5)}`);
  }

  // ---------- 3しゅるい ----------
  add('pole-three-kinds', '320 262', 'でんちゅうは3しゅるい。でんきのせんだけのでんりょくちゅう、つうしんのせんだけのでんしんばしら、りょうほうがのるきょうようちゅう', `
    ${bg(262, '#dcebee')}${cloud(112, 34, 0.6)}${cloud(212, 52, 0.6)}${hills(196, '#b4d0b3')}${house(108, 194, 0.62)}${house(212, 194, 0.62, '#6f8fa8', '#56758e')}${box(0, 192, 320, 70, '#cdbb99')}${box(0, 192, 320, 4, '#b8a582')}
    ${dp(58, 206, 18, [28, 192], { cm: 0, f: 3 })}${dp(160, 206, 18, [134, 192], { gw: 0, hv: 0, lv: 0, tr: 0, H: 7.2, th: 0.85, f: 3 })}${dp(268, 206, 18, [238, 192], { f: 3 })}
    ${[['でんりょくちゅう', 'でんきだけ', 54, '#a94f3d'], ['でんしんばしら', 'つうしんだけ', 160, '#2f6594'], ['きょうようちゅう', 'りょうほう', 266, GN]].map(([a, b, x, c]) => `<rect x="${x - 51}" y="212" width="102" height="44" rx="6" fill="${c}"/>` + T(x, 230, a, 11.5, WHITE, 'middle', 700) + T(x, 248, b, 13, GOLD, 'middle', 700)).join('')}`);

  // ---------- ボルトと ワット ----------
  add('pole-volt-not-watt', '320 246', 'ボルトはでんきをおしだすつよさ。ワットはつかうでんきのりょう。べつのもの', `
    ${box(0, 0, 159, 200, SKY)}${box(161, 0, 159, 200, '#f3e3cb')}${mt('M0 200V176H28V164H60V184H104V168H138V200Z', '#b4ccd5')}
    ${arm(80, 134, 70, 8)}${pole(80, 122, 200, 14, 17, 0)}${ins(24, 135, 1.7)}${ins(136, 135, 1.7)}<path d="M0 108H159" stroke="${HV}" stroke-width="16"/><path d="M0 103H159" stroke="#e08a74" stroke-width="3"/>
    ${arrow(74, 80, 90, 34, ORG, 13)}${arrow(142, 80, 90, 34, ORG, 13)}
    ${box(161, 162, 159, 38, '#b98f62')}${box(161, 162, 159, 5, '#d9b083')}
    <path d="M190 162V108" stroke="#6b767d" stroke-width="4"/><ellipse cx="190" cy="162" rx="15" ry="4" fill="#6b767d"/>${mt('M160 162L176 106H204L230 162Z', '#fff0b0').replace('/>', ' opacity=".6"/>')}${mt('M168 108L179 76H201L212 108Z', '#e5b844')}${mt('M196 76H201L212 108H202Z', '#c9962f')}
    <rect x="232" y="112" width="78" height="48" rx="4" fill="#e9e6de"/><rect x="238" y="118" width="46" height="36" rx="3" fill="#5a4636"/><rect x="242" y="122" width="38" height="28" rx="2" fill="#f0b95a"/><ellipse cx="261" cy="145" rx="13" ry="3.500" fill="${WHITE}"/><path d="M251 144a10 9 0 0 1 20 0Z" fill="#c9634e"/><circle cx="297" cy="126" r="5" fill="#8d9ca4"/><circle cx="297" cy="142" r="5" fill="#8d9ca4"/>
    ${box(159, 0, 3, 200, WHITE)}${B(80, 30, 'ボルト', '#a94f3d', 22)}${B(241, 30, 'ワット', '#8a6512', 22)}${T(80, 51, 'おしだす つよさ', 14, '', 'middle', 700)}${T(241, 51, 'つかう りょう', 14, '', 'middle', 700)}
    ${cap(246, 198, 'でんせんの じゅんばんは ボルトで きまる', NAVY, 15)}`);

  // ---------- なんだん あるか かぞえる ----------
  add('pole-look-count', '320 258', 'でんちゅうをはなれたところからみあげて、せんがなんだんあるか、したからじゅんにかぞえる', `
    ${bg(258, '#d5e8ec')}${sun(28, 60, 12)}${cloud(120, 66, 0.7)}${hills(204)}${tree(20, 206, 1)}${tree(142, 204, 0.8)}${box(0, 200, 320, 58, '#cfc09c')}${box(0, 200, 320, 4, '#b8a582')}
    <path d="M86 158L236 118M86 158L228 79M86 158L214 38" stroke="${INK}" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${dp(230, 212, 18.5, [196, 200], { gw: 0, f: 3, tr: 0 })}
    ${shadow(66, 212, 34, 4)}${stand([44, 211], 1.45, man({ top: '#5f9f7f', head: -20, armN: [[1, -13], [2, -6], [3, 0]] }))}${stand([80, 211], 1, { ...KID, head: -22, armN: POINT, happy: true })}
    ${[['3だん', 37, HV], ['2だん', 71, '#a87a12'], ['1だん', 119, CM]].map(([s, y, c]) => `<g class="lb"><rect x="268" y="${y - 12}" width="48" height="24" rx="12" fill="${c}"/>${T(292, y + 5, s, 14, WHITE, 'middle', 700)}</g>`).join('')}${arrow(292, 142, 0, 18, ORG, 9)}${T(284, 184, 'したから', 13, '', 'middle', 700)}
    ${tg(82, 24, 'はなれて みあげる', null, null, 14)}
    ${cap(258, 218, 'せんは なんだん ある？', NAVY, 18)}`);

  // ---------- 2ほんを くらべる ----------
  add('pole-look-compare', '320 256', 'せんがたくさんあるでんちゅうと、つうしんのせんしかないほそいでんちゅうをくらべる', `
    ${bg(256, '#e2ecdf')}${cloud(150, 30, 0.8)}${city(200, '#c3d6cf')}${rep(4, i => box(118 + i * 26, 168, 24, 34, i % 2 ? '#d8c39c' : '#e0cda9'))}${box(114, 164, 112, 5, '#a98a63')}${box(0, 198, 320, 58, '#a9ada6')}${box(0, 198, 320, 6, '#d6ccb6')}
    ${dp(70, 210, 18.3, [32, 198], { f: 3 })}${dp(256, 210, 18.3, [226, 198], { gw: 0, hv: 0, lv: 0, tr: 0, H: 7, th: 0.72, f: 3 })}
    ${shadow(160, 211, 30, 4)}${stand([142, 210], 1, { ...BOYU, flip: -1, armN: POINT })}${stand([178, 210], 1, { ...KID, head: -12, armN: POINT })}
    ${B(166, 88, 'どこが', INK, 18)}${B(166, 112, 'ちがう？', INK, 18)}
    ${tg(258, 44, 'せんが 1だんだけ', 271.5, 105, 12.5)}
    ${band2(256, 214, 'ふとい はしらと ほそい はしら', 'さわらずに みるだけ', NAVY, 16).replace('y="235"', 'y="233"').replace('y="254"', 'y="250"')}`);

  // ---------- へんあつきの なかみ ----------
  {
    const turns = (x, y, w, n, g, c, d, k) => rep(n, i => `<path d="M${x} ${n1(y + i * g)}q${w / 2} ${k} ${w} 0" stroke="${d}" stroke-width="${k + 1.5}" fill="none" stroke-linecap="round"/><path d="M${x} ${n1(y + i * g - 0.8)}q${w / 2} ${k} ${w} 0" stroke="${c}" stroke-width="${k}" fill="none" stroke-linecap="round"/>`);
    const core = (x, y, w, h, t) => `<path d="M${x} ${y}h${w}v${h}h${-w}zM${x + t} ${y + t}v${h - 2 * t}h${w - 2 * t}v${-(h - 2 * t)}z" fill="#5b666c" fill-rule="evenodd"/><path d="M${x} ${y}h${w}v3h${-w}zM${x + t} ${y + h - t}h${w - 2 * t}v3h${-(w - 2 * t)}z" fill="#8a979d"/>${box(x + w - 4, y, 4, h, '#444d52')}<path d="M${x + 5} ${y + 3}V${y + h}M${x + 9} ${y + 3}V${y + h}M${x + w - 12} ${y + 3}V${y + h}M${x + w - 8} ${y + 3}V${y + h}" stroke="#6f7b81" stroke-width="1"/>`;
    add('trans-inside', '320 256', 'へんあつきのなかみ。てつのしんと、せんをまいたコイルが、あぶらにつかっている', `
    ${bg(256, SKY)}${cloud(284, 30, 0.7)}${mt('M0 256V214H40V226H230V206H262V220H320V256Z', '#b4ccd5')}
    ${pole(24, -4, 262, 28, 32, 0)}${box(34, 82, 32, 12, '#6f7f88')}${box(34, 172, 32, 12, '#6f7f88')}
    <path d="M94 0Q86 14 96 22M160 0Q168 14 158 22" stroke="${HV}" stroke-width="3" fill="none"/>
    ${mt('M58 54V214Q58 236 127 236T196 214V54Z', '#9aa5a9')}${mt('M172 54H196V214Q196 227 172 232.3Z', '#7d898e')}${mt('M70 62V208Q74 224 127 224T184 208V62Z', '#5a4a30')}${mt('M70 80Q127 88 184 80V208Q180 224 127 224T70 208Z', '#d3a24a')}<ellipse cx="127" cy="80" rx="57" ry="6" fill="#ecc777"/>
    ${core(84, 98, 86, 106, 20)}${turns(80, 126, 27, 9, 6.5, '#e08a5c', '#a9573a', 4).replace(/undefined/g, '')}${turns(146, 134, 27, 4, 13, '#f0c25a', '#9c6f22', 7)}
    <path d="M94 48Q92 90 84 124M160 48V74Q158 90 120 91Q76 92 76 120V170Q76 180 82 180" stroke="${HV}" stroke-width="2.500" fill="none"/><path d="M173 134V122H204Q212 122 212 132V258M173 175V188H198Q204 188 204 196V258" stroke="${LV}" stroke-width="3" fill="none"/>
    ${mt('M52 44V58Q52 70 127 70T202 58V44Z', '#b0babd')}<ellipse cx="127" cy="44" rx="75" ry="10" fill="#cfd6d8"/>${ins(95, 46, 2.1)}${ins(159, 46, 2.1)}
    ${tg(256, 74, 'あぶら', 177, 98, 14)}${tg(256, 134, 'コイル', 166, 148, 14)}${T(256, 160, 'まいた せん', 12.5, '', 'middle', 700)}${tg(256, 198, 'てつの しん', 158, 197, 13.5)}`);

    // ---------- 2つの コイル ----------
    add('trans-coils', '320 262', 'コイルは2つ。まきかずがおおいほうに6600ボルトがはいり、まきかずがすくないほうから100ボルトや200ボルトがでる', `
    ${bg(262, '#dcebee')}${mt('M0 212V186H30V196H70V212ZM240 212V188H320V212Z', '#b9d3db')}${box(0, 206, 320, 56, '#cdbb99')}
    ${pole(26, 34, 210, 8, 12)}${arm(26, 48, 22, 4)}${[8, 26, 44].map(x => ins(x, 48, 0.8)).join('')}${house(284, 210, 0.9)}
    ${mt('M84 30H236V196Q236 208 160 208T84 196Z', '#9aa5a9')}${mt('M222 30H236V196Q236 201.200 222 204.100Z', '#7d898e')}${mt('M92 40H228V188Q226 198 160 198T92 188Z', '#e3bd70')}<rect x="78" y="24" width="164" height="14" rx="5" fill="#b9c2c5"/>
    <path d="M44 40Q60 58 84 58H104V72M104 164V182H84" stroke="${HV}" stroke-width="3.500" fill="none"/><path d="M216 100V112H252Q262 112 262 122V160M216 142V152H242Q252 152 252 164" stroke="${LV}" stroke-width="3.500" fill="none"/>
    ${core(112, 56, 96, 124, 24)}
    ${turns(104, 74, 38, 9, 11, '#d9705c', '#8f3f30', 6)}${turns(178, 100, 38, 3, 20, '#f0c25a', '#9c6f22', 8)}
    ${arrow(78, 58, 90, 14, HV, 8)}${arrow(262, 146, 180, 14, '#c9962f', 8)}<circle cx="84" cy="182" r="4" fill="${WHITE}"/>
    ${tg(160, 48, 'てつの しん', 160, 68, 12.5)}
    ${tg(49, 98, 'まきが おおい', 108, 112, 11.5)}${tg(49, 123, '6600ボルト', null, null, 12.5)}${tg(266, 90, 'まきが すくない', 210, 103, 11.5)}${tg(263, 66, '100・200ボルト', null, null, 11.5)}
    ${band2(262, 214, '2つの コイルは つながって いない', 'てつの しんを とおして つたわる', GN, 16.5)}`);
  }

  // ---------- ちからの ごうけいは おなじ（どちらも 4ます） ----------
  {
    const cell = (x, y, c, d, l) => box(x, y, 30, 30, c) + box(x, y, 30, 4, l) + box(x + 26, y + 4, 4, 26, d);
    add('trans-power-same', '320 262', 'でんきのちからのごうけいはかわらない。でんあつをさげると、そのぶんながれるりょうがおおきくなる', `
    ${bg(262, SKY)}${cloud(250, 30, 0.8)}${mt('M0 190V160H26V174H180V158H214V172H320V190Z', '#b9d3db')}${box(0, 186, 320, 76, '#cdbb99')}${box(0, 186, 320, 4, '#b8a582')}
    <path d="M116 0V74" stroke="${HV}" stroke-width="2.600"/><path d="M122 124V146H160" stroke="${LV}" stroke-width="4" fill="none"/>${pole(142, -4, 194, 11, 16)}${box(122, 88, 18, 5, '#6f7f88')}${box(122, 110, 18, 5, '#6f7f88')}${can(118, 76, 36, 52)}
    ${shadow(66, 188, 26, 4)}${shadow(236, 188, 72, 4)}
    ${rep(4, i => cell(48, 66 + i * 30, '#dc7a66', '#a94f3d', '#f0a08f'))}${rep(4, i => cell(174 + i * 30, 156, '#e8bd4a', '#bb8a20', '#f8dc8c'))}
    ${dv(34, 66, 186, '#a94f3d', 6)}${dh(174, 294, 140, '#8a6512', 6)}
    ${arrow(108, 160, 90, 20, ORG, 9)}${arrow(168, 172, 90, 14, ORG, 9)}
    ${tg(57, 22, 'でんあつ たかい', null, null, 12.5)}${tg(57, 46, 'ながれ すこし', null, null, 12.5)}${tg(234, 90, 'でんあつ ひくい', null, null, 12.5)}${tg(234, 114, 'ながれ たくさん', null, null, 12.5)}
    ${T(63, 207, 'はいる まえ', 12.5, '', 'middle', 700)}${T(234, 207, 'でた あと', 12.5, '', 'middle', 700)}
    ${band2(262, 214, 'どちらも 4ますで おなじ ひろさ', 'でんきの ちからの ごうけいは かわらない', NAVY, 16.5)}`);
  }

  // ---------- 7つの おおきさ ----------
  {
    const S = [5, 10, 15, 20, 30, 50, 75], sz = S.map(v => (v / 20) ** 0.35), X = [20, 52, 88, 128, 172, 222, 282];
    add('trans-sizes', '320 250', 'へんあつきのおおきさは7しゅるい。5、10、15、20、30、50、75キロボルトアンペア。つかうでんきのりょうにあわせてえらぶ', `
    ${bg(250, '#e9e3d3')}${box(0, 0, 320, 12, '#8d9ca4')}<path d="M40 12V160M120 12V160M200 12V160M280 12V160" stroke="#d6cdb8" stroke-width="5"/>${box(0, 152, 320, 98, '#b7b3a6')}${box(0, 152, 320, 4, '#98948a')}
    ${box(4, 165, 312, 7, '#c79a63')}${box(4, 172, 312, 4, '#9c7443')}${rep(6, i => box(10 + i * 58, 176, 12, 6, '#8a6539'))}
    ${S.map((v, i) => { const w = n1(32 * sz[i]), h = n1(59 * sz[i]), x = X[i]; return shadow(x, 166, w * 0.6, 3) + can(x, n1(166 - h), w, h) + `<rect x="${x - 15}" y="186" width="30" height="20" rx="4" fill="${WHITE}"/>` + B(x, 201, v, INK, 15); }).join('')}
    ${tg(42, 38, 'ちいさい', null, null, 13)}${arrow(202, 38, 90, 90, ORG, 9)}${tg(250, 38, 'おおきい', null, null, 13)}
    ${T(160, 62, 'すうじは キロボルトアンペア', 13, '', 'middle', 700)}
    ${cap(250, 214, 'つかう でんきの りょうで えらぶ', NAVY, 17.5)}`);
  }

  // ---------- おもさ（1センチ＝0.8） ----------
  add('trans-weight', '320 262', 'へんあつきのれい。はば39.5センチ、たかさ73センチで、おもさ130キロ。おとな2りぶんくらい', `
    ${bg(262, '#dfe6df')}${box(0, 0, 320, 12, '#8d9ca4')}<path d="M30 12V196M290 12V196" stroke="#cdd6cd" stroke-width="7"/>${box(0, 196, 320, 66, '#b7b3a6')}${box(0, 196, 320, 4, '#98948a')}
    ${shadow(160, 205, 60, 5)}${mt('M160 174L188 204H132Z', '#5b7886')}${mt('M160 174L188 204H170Z', '#456170')}${box(18, 168, 284, 8, '#c79a63')}${box(18, 174, 284, 3, '#9c7443')}
    ${can(84, n1(168 - 58.4), 31.6, 58.4)}
    ${dh(68.2, 99.8, 90, BLU, 5)}${dv(56, 109.6, 168, BLU, 5)}
    ${stand([206, 168], 2.45, { ...WK, har: 0, flip: -1, armN: [[0, -13], [-1, -7], [1, -1]] })}${stand([268, 168], 2.35, { ...WG, har: 0, flip: -1, hair: '#6b4a35', armN: [[0, -13], [-1, -7], [1, -1]] })}
    ${tg(84, 70, '39.5センチ', null, null, 13)}${tg(40, 194, '73センチ', 56, 150, 13)}${tg(134, 136, '130キロ', null, null, 14)}${tg(134, 40, 'おとな 2り', 199, 106, 14)}
    ${cap(262, 216, 'おとな 2りぶん くらいの おもさ', NAVY, 18)}`);

  // ---------- こうあつカットアウト ----------
  add('trans-cutout', '320 262', 'へんあつきのそばのちいさなつつは、こうあつカットアウト。かみなりなどでへんなでんきがながれたとき、きりはなしてへんあつきをまもる', `
    <linearGradient id="trans-cutout-n" x2="0" y2="1"><stop stop-color="#4c5a78"/><stop offset="1" stop-color="#8b9ab2"/></linearGradient><rect width="320" height="262" fill="url(#trans-cutout-n)"/>
    ${cloud(236, 26, 2.1, '#3d4861')}${cloud(296, 34, 1.5, '#465270')}${mt('M238 42L214 76H230L212 108L254 68H238L254 42Z', '#ffe27a')}
    ${mt('M0 214V188H34V200H200V184H236V196H320V214Z', '#5f6d88')}
    <path d="M22 0V38M56 0V38M136 0V38" stroke="${HV}" stroke-width="3"/>
    ${pole(56, -4, 216, 21, 27, 0)}${box(6, 48, 148, 9, '#8d9ca4')}${box(6, 53, 148, 4, '#6f7f88')}${[22, 56, 136].map(x => ins(x, 49, 1.2)).join('')}
    ${box(62, 124, 36, 9, '#6f7f88')}${box(62, 172, 36, 9, '#6f7f88')}
    <path d="M136 38Q160 44 152 64" stroke="${HV}" stroke-width="3" fill="none"/>${box(118, 57, 6, 24, '#6f7f88')}${box(118, 78, 28, 5, '#6f7f88')}
    <rect x="142" y="62" width="20" height="38" rx="6" fill="${WHITE}"/><rect x="154" y="62" width="8" height="38" rx="4" fill="#c3cdd1"/>${box(140, 68, 24, 4, '#c3cdd1')}${box(140, 76, 24, 4, '#c3cdd1')}
    <path d="M152 100V105" stroke="${HV}" stroke-width="3"/><path d="M143 118L134 108" stroke="#dfe4e6" stroke-width="3.500" stroke-linecap="round"/><path d="M143 118Q140 126 133 128" stroke="${HV}" stroke-width="3" fill="none"/>
    <circle cx="150" cy="111" r="17" fill="none" stroke="#ffe27a" stroke-width="2.500" stroke-dasharray="5 3"/>
    ${can(116, 136, 54, 72)}
    ${tg(258, 122, 'こうあつ', 158, 88, 13)}${tg(258, 143, 'カットアウト', null, null, 13)}${tg(238, 178, 'へんあつき', 134, 170, 13)}
    ${band2(262, 214, 'かみなりの ときに きりはなす', 'へんあつきを まもる', NAVY, 18)}`);
})();
