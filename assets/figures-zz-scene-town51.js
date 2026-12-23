// 場面の図：まちのなか その51（でんちゅうの ことばと ばんごうふだ）。部品は figures-zz-0kit.js、でんちゅうの 見た目は その48〜50 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, tree, next, drop, arrow, bg, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', TEAL = '#35606a', BRN = '#6b4a33', SK = '#f3cfae', PT = '#4f6f8c';
  const hatOf = (h, c) => h ? `<path d="M-9.500 -2.500Q-10 -13 0 -13T9 -4.500L12 -3.500V-2Z" fill="${c}"/><path d="M-5 -10.500Q-2 -12 1 -11.500" stroke="#fff" stroke-width="1.500" opacity=".6" fill="none" stroke-linecap="round"/>` : '';
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。har は ハーネス
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a', har: 1 }, WG = { ...WK, top: '#7fae8c' };
  const BOYU = { ...BOY, head: -14 }, KIDU = { ...KID, head: -14 };
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const ORG = '#e8742f', HV = '#c9634e', LV = '#e0ae35', CM = '#3f78ab', CT = '#4f9a6b', GW = '#5b666c', SKY = '#cfe5ec', BR = '#7a5140', GN = '#2f5f58';
  const man = (o = {}) => ({ top: '#4a5060', bottom: '#3d4350', hair: '#3f3a36', ...o });
  // ---------- でんちゅうの 部品 ----------
  const pole = (x, t, b, a, c, sh = 1) => (sh ? shadow(x, b, c * 1.3, c * 0.25) : '') + mt(`M${n1(x - a / 2)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x - c / 2)}Z`, '#b9bdbc') + mt(`M${n1(x + a * 0.16)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x + c * 0.16)}Z`, '#92979a') + mt(`M${n1(x - a / 2)} ${t}h${n1(a * 0.22)}L${n1(x - c * 0.28)} ${b}H${n1(x - c / 2)}Z`, '#d5d8d6') + `<ellipse cx="${x}" cy="${t}" rx="${n1(a / 2)}" ry="${n1(a * 0.18)}" fill="#d5d8d6"/>`;
  const ins = (x, y, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><path d="M-2 0V-3H-6V-6H-3V-8H-5V-11H5V-8H3V-6H6V-3H2V0Z" fill="${WHITE}"/><path d="M0 0V-3H6V-6H3V-8H5V-11H2V0Z" fill="#c3cdd1"/></g>`;
  const arm = (x, y, w, t = 5) => box(n1(x - w), n1(y), n1(2 * w), t, '#8d9ca4') + box(n1(x - w), n1(y + t * 0.6), n1(2 * w), n1(t * 0.4), '#6f7f88');
  // へんあつき。(x, y) は ふたの うえの まんなか
  const can = (x, y, w, h, o = {}) => { const a = w / 2, e = w * 0.1; return mt(`M${n1(x - a)} ${y}V${n1(y + h - e)}Q${n1(x - a)} ${y + h} ${x} ${y + h}T${n1(x + a)} ${n1(y + h - e)}V${y}Z`, o.c || '#9aa5a9') + mt(`M${n1(x + a * 0.42)} ${y}H${n1(x + a)}V${n1(y + h - e)}Q${n1(x + a)} ${n1(y + h - e / 3)} ${n1(x + a * 0.42)} ${n1(y + h - e * 0.2)}Z`, '#7d898e') + box(n1(x - a * 0.76), n1(y + e), n1(a * 0.22), n1(h - e * 2.4), '#c5ccce') + mt(`M${n1(x - a * 1.08)} ${y}V${n1(y + e * 1.5)}Q${x} ${n1(y + e * 3.4)} ${n1(x + a * 1.08)} ${n1(y + e * 1.5)}V${y}Z`, '#b0babd') + `<ellipse cx="${x}" cy="${y}" rx="${n1(a * 1.08)}" ry="${n1(e * 1.1)}" fill="#cfd6d8"/><path d="M${n1(x - a)} ${n1(y + h * 0.42)}Q${x} ${n1(y + h * 0.42 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.42)}M${n1(x - a)} ${n1(y + h * 0.66)}Q${x} ${n1(y + h * 0.66 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.66)}" stroke="#7d898e" stroke-width="${n1(Math.max(1, w * 0.04))}" fill="none"/>` + ins(x - a * 0.45, y + 1, w / 48) + ins(x + a * 0.45, y + 1, w / 48); };
  const house = (x, b, s, c = '#c9634e', d = '#a94f3d', lit) => `<g transform="translate(${x} ${b}) scale(${s})">${box(-30, -34, 60, 34, '#f6ecd6') + box(18, -34, 12, 34, '#dccbab') + mt('M-38 -32L-24 -58H24L38 -32Z', c) + mt('M24 -58L38 -32H20L12 -58Z', d) + box(-22, -25, 18, 14, lit ? '#ffe08a' : '#8fb8cb') + box(-14, -25, 2, 14, WHITE) + box(4, -24, 11, 24, '#8a5f3f')}</g>`;
  const hills = (y, c = '#a9cbaa') => mt(`M0 ${y}V${y - 26}Q60 ${y - 48} 130 ${y - 24}T320 ${y - 30}V${y}Z`, c);
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const dash = (d, c = RED, w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 4.500" fill="none"/>`;
  // ---------- むかしの ひと・きの はしら ----------
  const WD = '#9a6b45', W2 = '#76492f', W3 = '#bd9066', WI = '#4a4240', SEP = '#efe0c2';
  const wood = (x, t, b, w, sh = 1) => (sh ? shadow(x, b, w * 1.3, w * 0.25) : '') + box(n1(x - w / 2), t, w, b - t, WD) + box(n1(x + w * 0.16), t, n1(w * 0.34), b - t, W2) + box(n1(x - w / 2), t, n1(w * 0.22), b - t, W3);
  const warm = (x, y, w, t = 5) => box(x - w, y, 2 * w, t, WD) + box(x - w, n1(y + t * 0.6), 2 * w, n1(t * 0.4), W2);
  const glass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.500 0Q-5.500 -4 -4 -5Q-4.500 -11 0 -11T4 -5Q5.500 -4 5.500 0Z" fill="#6fc0ae"/><path d="M1 0V-11Q4.500 -11 4 -5Q5.500 -4 5.500 0Z" fill="#479a8a"/><path d="M-2.500 -3V-8" stroke="#dff5ee" stroke-width="1.500" stroke-linecap="round"/></g>`;
  // たるんだ せん。[x, y] を つなぐ
  const sag = (p, d = 8, c = WI, w = 1.8) => `<path d="M${p[0].join(' ')}${p.slice(1).map((q, i) => `Q${n1((p[i][0] + q[0]) / 2)} ${n1((p[i][1] + q[1]) / 2 + d * 2)} ${q.join(' ')}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const MAGE = `<path d="M8.500 -30.500C7 -35.500 1 -36.500 -4 -34.500L-4 -31.500Q2 -32 8.500 -30.500Z" fill="#f7dcc0"/><path d="M-7 -33.500Q-4 -37 2 -36.300" stroke="#2f2b2a" stroke-width="3.200" fill="none" stroke-linecap="round"/>`;
  const BUN = '<circle cx="-5" cy="-37" r="5" fill="#2f2b2a"/><path d="M-9 -34L1 -39" stroke="#c9634e" stroke-width="1.800" stroke-linecap="round"/>';
  const edo = (c, o = {}) => ({ robe: c, hair: '#2f2b2a', ex: MAGE, ...o });
  const bolt = (x, y, s = 1, c = GOLD) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16L-8 2H0L-4 16L10 -4H2Z" fill="${c}"/>`;
  const brick = (x, b, s, c = '#b5705a') => `<g transform="translate(${x} ${b}) scale(${s})">${box(-28, -42, 56, 42, c) + box(16, -42, 12, 42, '#93543f') + mt('M-32 -42L-22 -56H22L32 -42Z', '#56616e') + box(-14, -66, 8, 14, '#93543f') + [-22, -8].map(q => box(q, -34, 9, 12, '#f6ecd6')).join('') + box(2, -34, 9, 12, '#f6ecd6') + box(-9, -18, 11, 18, '#5d3d2c')}</g>`;
  const car = (x, y, s, c, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-20 -6V-12H-14L-12 -21H6L8 -13H18Q21 -12 21 -6Z" fill="${c}"/><path d="M-10 -13L-9 -18.500H-3V-13ZM-1 -13V-18.500H4L5.500 -13Z" fill="#e3eef0"/><circle cx="-12" cy="-5" r="5" fill="#33363a"/><circle cx="13" cy="-5" r="5" fill="#33363a"/><circle cx="-12" cy="-5" r="2" fill="#c9cdc9"/><circle cx="13" cy="-5" r="2" fill="#c9cdc9"/></g>`;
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
  const prof = (n, R, p, dr = 0.72) => { let d = 'M9 -4V6'; for (let i = 0; i < n; i++) { const y = 8 + i * p; d += `L11 ${n1(y)}Q${R} ${n1(y + 1)} ${R} ${n1(y + p * dr)}L12 ${n1(y + p * 0.84)}`; } return d + `L11 ${n1(8 + n * p)}`; };
  const rib = (x, y, s, n = 3, R = 32, p = 22, dr) => { const d = prof(n, R, p, dr), h = n1(8 + n * p), side = (f, c) => `<path transform="scale(${f} 1)" d="${d}H-1V-4Z" fill="${c}"/>`; return `<g transform="translate(${x} ${y}) scale(${s})">${box(-4, h - 1, 8, 10, '#5d6c75')}${side(-1, WHITE)}${side(1, '#cbd5d8')}${rep(n, i => { const e = n1(8 + i * p + p * 0.72), q = n1(8 + i * p + p * (dr || 0.72)); return `<path d="M${-R} ${q}H${R}L12 ${n1(8 + i * p + p * 0.84)}H-12Z" fill="#9fb0b6"/><path d="M${-R + 7} ${n1(q - 4)}Q${-R + 9} ${n1(q - 10)} -13 ${n1(8 + i * p + 3.5)}" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`; })}${box(-11, -8, 22, 5, WHITE)}${box(3, -8, 8, 5, '#cbd5d8')}</g>`; };
  const wire = (d, c = HV, w = 6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(0 ${-w * 0.2})" d="${d}" stroke="#fff" stroke-width="${n1(w * 0.22)}" opacity=".4" fill="none"/>`;
  // ふだ（(x, y) は うえの まんなか）。k は 'e'＝でんき、'p'＝でんわ、'o'＝もちぬし（きいろ）、'w'＝しろ
  const PC = { e: ['#fbf0cf', '#e8d6a4', '#d9705c'], p: ['#d9eaf5', '#b5d0e3', '#3f78ab'], o: ['#f4c93c', '#d8a81f', '#f4c93c'], w: ['#fffdf8', '#d5dbdb', '#fffdf8'] };
  const fuda = (x, y, w, h, k, o = {}) => { const [a, b, c] = PC[k], l = n1(x - w / 2); return box(l + 2, y + 2, w, h, '#6f787b') + box(l, y, w, h, a) + box(n1(x + w * 0.34), y, n1(w * 0.16), h, b) + (o.mark === 0 ? '' : box(l, y, w, n1(h * 0.12), c)); };
  // はしらに まいた おび
  const belt = (x, y, w) => box(n1(x - w / 2), y, w, 3, '#6f7f88') + box(n1(x - w / 2), y, w, 1, '#a2acb1');
  // うみの なみ
  const nami = p => `<path d="${p.map(([x, y]) => `M${x} ${y}q5 -5 10 0t10 0`).join('')}" stroke="#d3ebf2" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  const booth = (x, b, s) => `<g transform="translate(${x} ${b}) scale(${s})">${box(-17, -70, 34, 70, '#cfe6ea') + box(5, -66, 10, 64, '#b4d3da') + '<path d="M-17 -66V0H17V-66M-17 -30H17" stroke="#4f9a6b" stroke-width="3.500" fill="none"/>' + box(-20, -76, 40, 10, '#4f9a6b') + box(4, -76, 16, 10, '#3a7a52') + box(-9, -56, 17, 22, '#5fae74') + box(-6, -53, 11, 5, '#d9efdc') + '<path d="M-11 -54Q-15 -45 -11 -36" stroke="#3a4a42" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-4 -44h.1M0 -44h.1M4 -44h.1M-4 -39h.1M0 -39h.1M4 -39h.1" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>' + box(-13, -32, 26, 3, '#7d8a8c')}</g>`;
  const balloon = (x, y, w, h, tx, ty, c = WHITE) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="${c}"/>` + mt(`M${tx < x + w / 2 ? x + 18 : x + w - 36} ${y + h - 2}h18L${tx} ${ty}Z`, c);
  const spark = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M4 -16L-8 2H0L-4 16L10 -4H2Z" fill="#f2b51e"/>`;

  // ---------- さいしょは でんしん ----------
  add('pw-telegraph-first', '320 244', 'にほんでさいしょにたったのはでんしんのはしら（1869ねん）。でんきをくばるはしらは1887ねんで、18ねんあと', `
    ${bg(244, SKY)}${box(160, 0, 160, 244, '#4b5b80')}${cloud(30, 58, 0.5)}${mt('M0 192V162Q70 138 160 160V192Z', '#b5d0b4')}${mt('M160 192V160Q240 140 320 164V192Z', '#5f7090')}<path d="M296 60h.1M178 66h.1M306 88h.1M190 90h.1" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/>
    ${box(0, 188, 160, 56, '#b9c79a')}${box(160, 188, 160, 56, '#8d8170')}
    ${sag([[-10, 92], [70, 88], [126, 88], [160, 92]], 6, WI, 2)}${[70, 126].map(x => wood(x, 76, 198, 8) + warm(x, 88, 13, 4) + ins(x, 88, 0.95)).join('')}<path d="M14 72h8M30 75h.1M38 76h.1M48 77h8" stroke="${ORG}" stroke-width="5" stroke-linecap="round"/>
    ${stand([28, 198], 1.05, edo('#5f7f9a', { head: -12, armN: POINT, happy: true }))}
    ${sag([[160, 92], [204, 88], [252, 88], [330, 94]], 6, '#e8806a', 2.4)}${[204, 252].map(x => wood(x, 76, 198, 8) + warm(x, 88, 13, 4) + ins(x, 88, 0.95)).join('')}
    <path d="M252 88Q276 104 288 130" stroke="#e8806a" stroke-width="2" fill="none"/><circle cx="288" cy="146" r="27" fill="#ffe08a" opacity=".3"/><circle cx="288" cy="146" r="16" fill="#ffe08a" opacity=".45"/>${mt('M276 138Q277 128 288 128T300 138Z', '#36506b')}<circle cx="288" cy="142" r="7" fill="#fffbe6"/>
    ${stand([288, 198], 0.6, edo('#a9573a', { ex: BUN, happy: true }))}
    ${B(80, 40, '1869ねん', '#a94f3d', 24)}${B(240, 40, '1887ねん', GOLD, 24)}
    ${arrow(184, 128, 90, 40, ORG, 10)}<g class="lb"><rect x="116" y="142" width="94" height="24" rx="12" fill="${WHITE}"/>${T(163, 159, '18ねん あと', 14, '', 'middle', 700)}</g>
    ${box(0, 206, 160, 38, '#8a5a3c')}${box(160, 206, 160, 38, NAVY)}${B(80, 231, 'でんしんの はしら', WHITE, 16)}${B(240, 231, 'でんきの はしら', WHITE, 16)}`);

  // しんぶん。たての ほそい せんは もじの かわり
  const lines = (x, y, w, h, st = 6) => `<path d="${rep(Math.floor(w / st) + 1, i => `M${n1(x + i * st)} ${y}v${n1(h - (i * 7 % 3) * h * 0.12)}`)}" stroke="#a59c8c" stroke-width="2"/>`;
  add('pw-1872', '320 250', 'じしょにのる「でんしん」のふるいれいは1872ねんのしんぶん。なんびゃくりもはなれたところのことが、たちまちわかる、とおどろいている', `
    ${bg(250, SKY)}${cloud(26, 34, 0.7)}${mt('M0 172V128L40 96L74 126L118 84L160 130L200 104L250 136L320 112V172Z', '#a9c3cb')}${mt('M0 216V160Q90 128 180 152T320 146V216Z', '#a9c99a')}${mt('M0 216V194Q120 166 320 190V216Z', '#cdbb99')}
    ${[[304, 150, 0.4], [286, 151, 0.5], [262, 154, 0.65], [230, 159, 0.85], [186, 168, 1.1]].map(([x, b, s]) => wood(x, n1(b - 58 * s), b, n1(6.5 * s), 0) + warm(x, n1(b - 50 * s), n1(11 * s), n1(3.5 * s)) + ins(x, n1(b - 50 * s), n1(0.8 * s))).join('')}
    ${sag([[324, 130], [304, 128], [286, 123], [262, 117], [230, 110], [186, 104], [130, 82]], 4, WI, 1.8)}
    <path d="M200 84l8 4M218 93h.1M225 96h.1M236 98l8 2" stroke="${ORG}" stroke-width="4.500" stroke-linecap="round"/>
    ${shadow(66, 213, 34, 5)}${stand([54, 212], 1.95, edo('#4f6f8c', { ex: '', hair: '#2f2b2a', happy: true, armN: [[1, -13], [6, -8], [13, -9]] }))}
    <g transform="translate(112 164) rotate(-6)">${mt('M-26 -42H32V34H-26Z', '#b8ab90')}${mt('M-30 -46H28V30H-30Z', '#f6ecd6')}${box(-26, -42, 50, 14, '#8a5a3c')}${T(-1, -30.5, 'しんぶん', 11.5, WHITE, 'middle', 700)}${lines(-23, -22, 46, 22)}${lines(-23, 5, 46, 20)}</g>
    <circle cx="82" cy="177" r="4.700" fill="${SK}"/>
    <path d="M40 82L34 70M62 76L63 63M84 84L93 73" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    ${T(214, 28, 'なんびゃくりも はなれた', 14.5, '', 'middle', 700)}${T(214, 48, 'ところの ことが', 14.5, '', 'middle', 700)}${B(226, 198, 'たちまち わかる！', '#a94f3d', 18.5)}
    ${cap(250, 214, '1872ねんの しんぶん', NAVY, 18)}`);

  add('pw-harigane', '320 256', '1876ねんのしんぶんは「でんしんのせん」に「はりがね」とふりがなをつけた。でんせんは、はじめはでんしんのはりがねだった', `
    ${bg(256, '#dcebe8')}${box(0, 106, 320, 114, '#7fb3c8')}${mt('M0 150Q80 142 160 150T320 150V220H0Z', '#5f9ab5')}${nami([[70, 113], [226, 112], [150, 122], [40, 130]])}
    ${mt('M0 220V84H26Q36 104 42 130Q58 176 104 190Q160 200 216 190Q262 176 278 130Q284 104 294 84H320V220Z', '#c9a877')}${mt('M0 220V96H16Q28 134 34 150Q56 194 110 203Q160 209 210 203Q264 194 286 150Q292 134 304 96H320V220Z', '#a98458')}${mt('M0 88V82H27L30 88ZM290 88L293 82H320V88Z', '#8db07c')}
    <path d="M14 56V82Q34 98 44 134Q60 172 106 184Q160 193 214 184Q260 172 276 134Q286 98 306 82V56" stroke="${WI}" stroke-width="3.200" fill="none"/><path d="M8 56V84Q26 98 36 134Q54 182 106 193Q160 201 214 193Q266 182 284 134Q294 98 312 84V56" stroke="${WI}" stroke-width="3.200" fill="none"/>
    ${[11, 309].map(x => wood(x, 46, 88, 6, 0) + warm(x, 54, 9, 3.5) + ins(x - 4, 54, 0.6) + ins(x + 4, 54, 0.6)).join('')}
    <path d="M212 136q9 -8 19 0q-10 8 -19 0zM212 136l-7 -5v10z" fill="#f0b27a"/><path d="M78 146q7 -6 15 0q-8 6 -15 0zM93 146l6 -4v8z" fill="#d9e8ee"/>
    ${shadow(162, 80, 118, 4)}${box(44, 12, 238, 68, '#c8b996')}${box(40, 8, 238, 68, '#f6ecd6')}${lines(48, 14, 18, 54)}${lines(252, 14, 20, 54)}
    ${B(140, 52, 'でんしんの', INK, 21)}${B(221, 52, 'せん', RED, 21)}${T(221, 28, 'はりがね', 12.5, RED, 'middle', 700)}
    ${tg(160, 162, 'うみの そこの せん：ふたすじ', 160, 189, 12.5)}
    ${cap(256, 218, '1876ねんの しんぶん', NAVY, 18)}`);

  // ---------- 3つの よびかた ----------
  {
    // はしらの うえだけ。e でんき、c つうしん
    const top = (y, e, c) => box(8, y, 78, 58, '#cfe5ec') + mt(`M8 ${y + 58}V${y + 50}Q46 ${y + 40} 86 ${y + 50}V${y + 58}Z`, '#a9c99a') + (e ? `<path d="M8 ${y + 11}Q28 ${y + 15} 47 ${y + 9}T86 ${y + 11}" stroke="${HV}" stroke-width="2.500" fill="none"/>` : '') + (c ? `<path d="M8 ${y + 42}Q28 ${y + 45} 52 ${y + 40}T86 ${y + 42}" stroke="${CM}" stroke-width="4" fill="none"/>` : '') + pole(47, y + (e ? 5 : 26), y + 58, 7, 8, 0) + (e ? arm(47, y + 17, 20, 3) + [-15, 15].map(d => ins(47 + d, y + 17, 0.65)).join('') + can(36, y + 24, 12, 15) : '') + (c ? box(47, y + 37, 9, 6, '#5d6c75') : '');
    add('pw-three-table', '320 246', 'でんりょくちゅうはでんきのせんだけでもちぬしはでんりょくがいしゃ。でんしんばしらはつうしんのせんだけでつうしんのかいしゃ。きょうようちゅうはりょうほうで、うえのふだのかいしゃ', `
    ${bg(246, '#e4d3b0')}${box(0, 0, 320, 32, NAVY)}${T(49, 21, 'はしら', 13, WHITE, 'middle', 700)}${T(154, 21, 'なまえと せん', 13, WHITE, 'middle', 700)}${T(264, 21, 'もちぬし', 13, WHITE, 'middle', 700)}
    ${[['でんりょくちゅう', 'でんきの せんだけ', HV, '#f6e0d4', 1, 0, ['でんりょく', 'がいしゃ']], ['でんしんばしら', 'つうしんの せんだけ', CM, '#dbe8f1', 0, 1, ['つうしんの', 'かいしゃ']], ['きょうようちゅう', 'りょうほうの せん', GN, '#dcebdf', 1, 1, ['うえの ふだの', 'かいしゃ']]].map(([a, b, c, d, e, f, g], i) => { const y = 38 + i * 69; return box(4, y, 312, 64, d) + box(4, y, 4, 64, c) + top(y + 3, e, f) + T(154, y + 28, a, 14, c, 'middle', 700) + T(154, y + 49, b, 12, INK) + box(218, y + 8, 1.5, 48, '#b7ab92') + T(i < 2 ? 264 : 281, y + (i < 2 ? 28 : 28), g[0], i < 2 ? 13 : 11.5, INK, 'middle', 700).replace('x="281"', 'x="278"') + T(i < 2 ? 264 : 278, y + 47, g[1], i < 2 ? 13 : 11.5, INK, 'middle', 700) + (i === 2 ? pole(230, y + 2, y + 62, 13, 14, 0) + fuda(230, y + 9, 16, 21, 'o') + fuda(230, y + 35, 16, 21, 'w') : ''); }).join('')}`);
  }

  // ---------- どうろほう ----------
  add('pw-road-law', '320 268', '1952ねんのどうろほうは、どうろにおきつづけるのにきょかがいるものとして、でんちゅう、でんせん、へんあつとう、ゆうびんポスト、こうしゅうでんわ、こうこくとうをならべた', `
    ${bg(268, '#d9e8e6')}${cloud(270, 62, 0.6)}${mt('M0 178V112H40V126H92V96H140V178ZM176 178V104H222V122H270V92H320V178Z', '#bcd2d4')}${box(0, 172, 320, 26, '#d8cdb4')}${box(0, 172, 320, 3, '#c3b697')}${box(0, 196, 320, 72, '#7f8887')}${box(0, 196, 320, 4, '#e6decb')}
    ${wire('M-4 68Q14 72 34 66Q180 98 324 74', HV, 2.6)}${pole(34, 50, 188, 9, 14)}${arm(34, 76, 18, 4)}${ins(34, 76, 0.9)}${ins(22, 76, 0.7)}${ins(46, 76, 0.7)}
    ${shadow(102, 187, 24, 4)}${box(82, 126, 40, 60, '#9fb0a6')}${box(108, 126, 14, 60, '#7f9288')}${mt('M78 127L88 112H116L126 127Z', '#5f7268')}${box(88, 134, 17, 46, '#b7c6bd')}<path d="M92 170h9M92 174h9" stroke="#7f9288" stroke-width="2"/>${bolt(96.500, 152, 0.7, '#e5b844')}
    ${shadow(161, 187, 15, 3)}${box(155, 164, 12, 23, '#8b3a2d')}<path d="M146 168V136Q146 126 161 126T176 136V168Z" fill="${RED}"/><path d="M167 126.500Q176 128 176 136V168H167Z" fill="#b13c2e"/>${box(150, 139, 17, 4, '#5a211a')}${box(150, 149, 14, 12, WHITE)}
    ${shadow(219, 187, 24, 3)}${booth(219, 187, 0.92)}
    ${shadow(284, 187, 22, 4)}${box(268, 108, 32, 78, '#e8d6a4')}${box(290, 108, 10, 78, '#cdb67c')}${mt('M262 110Q264 92 284 90Q304 92 306 110Z', '#4f6f8c')}<circle cx="284" cy="88" r="4" fill="${CH}"/>${box(264, 180, 40, 7, '#4f6f8c')}<g transform="translate(270 118)">${box(0, 0, 18, 24, '#e08a6e')}<circle cx="9" cy="10" r="5" fill="${GOLD}"/>${box(3, 18, 12, 2.5, WHITE)}${box(0, 29, 18, 26, '#6fa58c')}${mt('M3 50L9 38L15 50Z', WHITE)}</g>
    ${tg(160, 60, 'でんせん', 160, 85, 13)}${tg(41, 210, 'でんちゅう', 34, 176, 12)}${tg(92, 233, 'へんあつとう', 92, 180, 12)}${tg(152, 210, 'ゆうびんポスト', 161, 172, 12)}${tg(219, 233, 'こうしゅうでんわ', 219, 180, 12)}${tg(272, 210, 'こうこくとう', 280, 182, 12)}
    ${box(0, 0, 320, 40, NAVY)}${B(160, 26, 'どうろに おくには きょかが いる', WHITE, 17)}${T(160, 261, '1952ねんの どうろほう', 13, WHITE, 'middle', 700)}`);

  // ---------- がいし ----------
  add('pw-gai-kanji', '320 252', 'がいしの「がい」は「さまたげる」といういみのじ。でんせんのでんきがはしらへながれるのを、とおせんぼする', `
    ${bg(252, SKY)}${cloud(284, 72, 0.7)}${hills(216, '#b5d0b4')}
    ${box(0, 190, 320, 30, '#b5d0b4')}${pole(58, -6, 220, 40, 44, 0)}${box(0, 178, 320, 16, '#8d9ca4')}${box(0, 188, 320, 6, '#6f7f88')}${box(42, 174, 32, 24, '#6f7f88')}
    ${wire('M-4 48Q70 62 160 56Q250 50 324 62', HV, 8)}
    ${rib(160, 63, 1.42)}${mt('M147 46H173V62H147Z', '#a94f3d')}
    <path d="M124 104Q104 96 92 78M196 104Q216 96 228 78" stroke="#e3e9ea" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="91" cy="76" r="8.500" fill="${WHITE}"/><circle cx="229" cy="76" r="8.500" fill="${WHITE}"/>
    <circle cx="149" cy="120" r="3.200" fill="${INK}"/><circle cx="171" cy="120" r="3.200" fill="${INK}"/><circle cx="141" cy="126" r="4" fill="#e3aab2"/><circle cx="179" cy="126" r="4" fill="#e3aab2"/><path d="M155 126Q160 131 165 126" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${spark(74, 82, 10, 0.95)}${spark(110, 78, -20, 0.85)}${spark(210, 80, 20, 0.85)}${spark(248, 84, -8, 0.95)}
    ${dash('M100 100V160', RED, 3)}${mark(100, 132, 0, 11)}
    ${tg(38, 26, 'でんせん', 38, 54, 12.5)}${tg(40, 124, 'はしら', null, null, 12.5)}
    <rect x="216" y="106" width="96" height="60" rx="8" fill="${GOLD}"/>${B(264, 131, 'がい', '#a94f3d', 20)}${T(264, 153, 'さまたげる', 14, '', 'middle', 700)}
    ${cap(252, 214, 'でんきを とおせんぼ', NAVY, 19)}`);

  add('pw-1898', '320 256', '1898ねんにていしんしょうがまとめたほんに、でんしんがはじまったころのがいしは、ほとんどがいこくせいだったとある', `
    ${bg(256, '#dcebe8')}${cloud(246, 84, 0.5)}${box(0, 128, 320, 60, '#7fb3c8')}${nami([[140, 150], [186, 142], [206, 158]])}
    ${mt('M0 134V122H112Q124 126 128 134Z', '#a8bd86')}${brick(38, 126, 0.72)}${brick(88, 126, 0.62, '#a8785c')}
    ${mt('M320 190V132H258Q246 160 236 190Z', '#d9c391')}${box(240, 132, 80, 6, W3)}${wood(302, 62, 134, 6, 0)}${warm(302, 74, 12, 4)}${ins(294, 74, 0.8)}${ins(310, 74, 0.8)}
    <path d="M168 88C158 76 176 74 166 62" stroke="#b9c4c6" stroke-width="8" stroke-linecap="round" fill="none"/>${mt('M126 124H222L210 146H138Z', '#4a5563')}${mt('M128 129H219.500L217 133H130Z', '#c9634e')}${box(144, 112, 46, 12, '#f0e6cf')}${box(162, 92, 12, 21, '#c9634e')}${box(162, 92, 12, 5, INK)}
    ${box(192, 106, 24, 18, WD)}${box(210, 106, 6, 18, W2)}${ins(198, 107, 0.8)}${ins(208, 107, 0.8)}${arrow(238, 158, 90, 60, ORG, 9)}
    ${tg(62, 146, 'がいこく', null, null, 13)}${tg(284, 154, 'にほん', null, null, 13)}
    ${B(160, 28, 'はじめの がいしは', INK, 16)}${B(160, 53, 'ほとんど がいこくせい', '#a94f3d', 21)}
    ${box(0, 182, 320, 74, '#8a5f3f')}${box(0, 182, 320, 5, W3)}
    ${shadow(74, 244, 62, 6)}${mt('M22 236L32 176H122L112 236Z', '#26425c')}${mt('M22 236H112L113 243H23Z', '#f3ead6')}${mt('M18 233L28 173H118L108 233Z', '#3f6f9c')}${mt('M18 233L28 173H35L25 233Z', '#2f5679')}${mt('M46 184H108L105 204H43Z', '#fdf3d8')}${B(75, 200, 'きろく', INK, 16)}
    ${B(216, 226, '1898ねんの ほん', WHITE, 19)}`);

  {
    const icon = {
      no: bolt(-6, 0, 1.15, '#f2b51e') + mark(12, 6, 0, 9),
      out: sun(-14, -5, 7) + cloud(12, -4, 0.62, '#a9bcc6') + drop(4, 11, 2.8) + drop(13, 13, 2.8) + drop(21, 10, 2.8),
      up: box(-24, 8, 48, 6, '#6f7f88') + mt('M-13 8L-9 -11H9L13 8Z', '#4a5563') + '<path d="M-5 -11Q-6 -19 0 -19T5 -11" stroke="#4a5563" stroke-width="4" fill="none"/>' + mt('M4 -11H9L13 8H6Z', '#333c47'),
      many: mt('M-28 14Q-24 0 -14 -2Q-6 -16 6 -12Q18 -8 20 2Q28 6 30 14Z', '#e2d3b8') + mt('M6 -12Q18 -8 20 2Q28 6 30 14H10Q14 0 6 -12Z', '#c4b08c') + '<path d="M-14 6h8M2 -3h7M-2 9h9" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>',
    };
    const card = (x, y, k, a, b) => `<rect x="${x}" y="${y}" width="98" height="88" rx="10" fill="#f8efdc"/><g transform="translate(${x + 49} ${y + 27})">${icon[k]}</g>` + T(x + 49, y + (b ? 62 : 70), a, b ? 13 : 16, '', 'middle', 700) + (b ? T(x + 49, y + 79, b, b.length > 6 ? 12 : 13, '', 'middle', 700) : '');
    add('pw-porcelain', '320 252', 'がいしがじき（しろいやきもの）なのは、でんきをとおしにくい、そとでもかわらない、つよい、げんりょうがおおくてやすい、から', `
    ${bg(252, '#8fbacb')}${hills(214, '#8fb58f')}
    ${box(0, 186, 320, 16, '#8d9ca4')}${box(0, 196, 320, 6, '#6f7f88')}${wire('M-4 44Q80 62 160 58T324 48', HV, 7)}${rib(160, 65, 1.45, 3, 33)}${mt('M148 48H172V64H148Z', '#a94f3d')}
    ${card(8, 14, 'no', 'でんきを', 'とおしにくい')}${card(214, 14, 'out', 'そとでも', 'かわらない')}${card(8, 112, 'up', 'つよい')}${card(214, 112, 'many', 'げんりょうが', 'おおい・やすい')}
    ${tg(160, 24, 'がいし', 160, 74, 14)}
    ${cap(252, 212, 'じき（しろい やきもの）の いいところ', NAVY, 16)}`);
  }

  // ---------- しまと いう ことば ----------
  const isle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="5" rx="72" ry="13" fill="#a9d6de"/><path d="M-62 4Q-44 -8 -30 -10Q0 -16 34 -9Q50 -6 62 4Q0 18 -62 4Z" fill="#ecd9a4"/><path d="M-44 -4Q-34 -34 -8 -40Q22 -42 44 -4Q0 6 -44 -4Z" fill="#6fa77f"/><path d="M-2 -40Q24 -40 44 -4Q28 1 12 1Q20 -22 -2 -40Z" fill="#54886a"/>${tree(-18, -28, 0.7, '#4f8a6c')}${tree(12, -30, 0.85, '#5f9f7f')}${tree(-2, -20, 0.6, '#7db594')}</g>`;
  add('pw-insula', '320 252', 'えいごのインシュレートは、ラテンごのインスラ（しま）からきたことば。でんきをとおすものから、とおさないものでへだてる', `
    ${bg(252, '#d5e9ee')}${cloud(36, 92, 0.6)}${box(0, 112, 320, 104, '#5f9fba')}${box(0, 112, 320, 8, '#8cc0d2')}${nami([[8, 134], [196, 126], [22, 194], [158, 204], [88, 206], [184, 184]])}
    ${isle(100, 162, 1.2)}
    <circle cx="252" cy="142" r="58" fill="${CH}"/><circle cx="252" cy="142" r="53" fill="#cfe5ec"/>${wire('M202 126Q252 134 302 124', HV, 6)}${rib(252, 131, 0.62, 3, 34, 19)}${mt('M212.500 177H291.500A53 53 0 0 1 212.500 177Z', '#8d9ca4')}${mt('M246 119H258V131H246Z', '#a94f3d')}
    ${B(160, 34, 'インスラ ＝ しま', INK, 24)}${T(160, 57, '（ラテンご）', 14, '', 'middle', 700)}${tg(226, 108, 'でんせん', 220, 129, 12)}${tg(284, 188, 'がいし', 262, 164, 12)}
    ${cap(252, 214, 'まわりから へだてる', NAVY, 19)}`);

  add('pw-en-words', '320 252', 'インシュレーターということばは1801ねんから。でんしんのせんをささえるガラスややきもののきぐをそうよぶようになったのは1840ねんだい', `
    ${bg(252, '#e6ecd6')}${mt('M0 170V136Q80 116 170 134T320 124V170Z', '#c2d3a6')}${box(0, 164, 320, 50, '#d3bd85')}${mt('M0 176Q100 160 320 178V214H0Z', '#c4ab70')}
    ${[[160, 176, 0.62], [138, 169, 0.42], [124, 166, 0.3]].map(([x, b, s]) => wood(x, n1(b - 76 * s), b, n1(8 * s), 0) + warm(x, n1(b - 66 * s), n1(14 * s), n1(4 * s)) + glass(x, n1(b - 66 * s), n1(s))).join('')}
    ${wire('M-4 92Q36 104 72 96Q160 92 248 96Q288 102 324 90', WI, 5)}
    ${wood(72, 130, 214, 18, 0)}${warm(72, 134, 48, 12)}${glass(72, 134, 3.5)}${wood(248, 130, 214, 18, 0)}${warm(248, 134, 48, 12)}<g transform="translate(248 134) scale(3.500)"><path d="M-5.500 0Q-5.500 -4 -4 -5Q-4.500 -11 0 -11T4 -5Q5.500 -4 5.500 0Z" fill="${WHITE}"/><path d="M1 0V-11Q4.500 -11 4 -5Q5.500 -4 5.500 0Z" fill="#c3cdd1"/></g><path d="M56 97Q72 101 88 97M232 97Q248 101 264 97" stroke="${WI}" stroke-width="4.500" fill="none"/>
    ${B(160, 34, 'インシュレーター', '#a94f3d', 25)}${T(160, 57, 'ことばは 1801ねんから', 14.5, '', 'middle', 700)}
    ${tg(72, 178, 'ガラス', 72, 122, 13.5)}${tg(248, 178, 'やきもの', 248, 122, 13.5)}
    ${box(0, 202, 320, 50, NAVY)}${B(160, 222, 'でんしんの せんを ささえる きぐ', WHITE, 15)}${B(160, 243, '1840ねんだい から', GOLD, 16)}`);

  add('pw-en-table', '320 236', 'インスラ（しま、ラテンご）→インシュレート（へだてる、1742ねん）→インシュレーター（でんしんのせんのきぐ、1840ねんだい）', `
    ${box(0, 0, 107, 236, '#cfe5ec')}${box(107, 0, 107, 236, '#f0dfc0')}${box(213, 0, 107, 236, '#dfe6cf')}
    ${box(0, 96, 107, 60, '#5f9fba')}${box(0, 96, 107, 4, '#8cc0d2')}${nami([[8, 146], [76, 142], [44, 151]])}${isle(53, 122, 0.66)}
    ${box(107, 138, 107, 18, '#cdb287')}${box(152, 62, 18, 80, '#f6f1e4')}${box(163, 62, 7, 80, '#d3cbb8')}${box(148, 58, 26, 6, '#e9e2cf')}${spark(130, 88, -40, 1)}${spark(134, 116, -40, 1)}${stand([194, 146], 0.95, { ...KID, flip: -1, happy: true, armN: [[1, -13], [3, -7], [6, -2]] })}
    ${mt('M213 156V128Q264 112 320 130V156Z', '#a9c99a')}${wood(266, 100, 156, 12, 0)}${warm(266, 102, 34, 8)}${glass(266, 102, 2.7)}${wire('M216 74Q240 81 266 74Q292 82 324 72', WI, 4)}
    ${[['ローマの ころ', 'インスラ', 'しま', '（ラテンご）', '#2f6594'], ['1742ねん', 'インシュレート', 'へだてる', '', '#8a5a3c'], ['1840ねんだい', 'インシュレーター', 'でんしんの', 'せんの きぐ', GN]].map(([a, b, c, d, f], i) => { const x = 53 + i * 107; return box(i * 107, 0, 107, 34, f) + T(x, 23, a, 14, WHITE, 'middle', 700) + box(i * 107, 156, 107, 80, f) + T(x, 179, b, 12, GOLD, 'middle', 700) + T(x, d ? 201 : 209, c, d ? 13.5 : 17, WHITE, 'middle', 700) + (d ? T(x, 220, d, 13.5, WHITE, 'middle', 700) : ''); }).join('')}
    ${[107, 213].map(x => `<circle cx="${x}" cy="48" r="11" fill="${WHITE}"/>` + next(x - 3, 48, ORG)).join('')}`);

  // ---------- みてみよう ----------
  add('pw-look-gaishi', '320 256', 'でんちゅうのうえで、よこにならんだ3ぼんのせんがかなぐとつながるところを、みちのはしからみあげる。しろいがいしがはさまっているか', `
    ${bg(256, '#bfdcea')}${cloud(24, 100, 0.7)}${cloud(120, 150, 0.7)}${mt('M0 216V186Q60 170 130 184T320 178V216Z', '#9cc3a0')}${box(0, 204, 320, 52, '#cdbb99')}${box(0, 204, 320, 4, '#b8a582')}
    ${dp(76, 214, 18.5, [44, 200], { gw: 0, lv: 0, cm: 0, tr: 0, f: 2 })}
    ${dash('M150 158L104 42', INK, 2)}<circle cx="96" cy="28" r="12" fill="none" stroke="${CH}" stroke-width="3"/>
    <circle cx="232" cy="80" r="62" fill="${CH}"/><circle cx="232" cy="80" r="57" fill="#a3cbdc"/>${wire('M178 62Q232 70 286 58', HV, 6)}${rib(232, 67, 0.72, 3, 34, 19)}${mt('M185 113H279A57 57 0 0 1 185 113Z', '#8d9ca4')}${mt('M225 55H239V67H225Z', '#a94f3d')}
    ${shadow(158, 213, 16, 3)}${stand([164, 212], 1.05, { ...BOYU, flip: -1, armN: POINT })}
    ${tg(248, 176, 'はさまって いる？', 248, 92, 13)}${tg(186, 144, 'かなぐ', 212, 124, 12)}${tg(274, 34, 'せん', 262, 63, 12)}
    ${cap(256, 218, 'はなれて みるだけ', NAVY, 18)}`);

  add('pw-look-ask', '320 250', 'おうちのひとに「あのはしら、なんてよぶ？」ときく。でんちゅうか、でんしんばしらか、くらべる', `
    ${bg(250, '#f3e3cb')}${box(0, 178, 320, 72, '#c99f6f')}<path d="M0 194H320M0 208H320" stroke="#b88d5e" stroke-width="2"/>${box(0, 174, 320, 5, W3)}
    ${box(168, 16, 140, 142, W3)}${box(174, 22, 128, 130, '#cfe5ec')}${cloud(200, 122, 0.5)}${mt('M174 152V134Q230 118 302 132V152Z', '#a9c99a')}${wire('M174 46Q210 52 246 44Q276 50 302 42', HV, 2)}${wire('M174 82Q210 88 250 80Q276 86 302 80', CM, 3)}${pole(246, 32, 152, 8, 12, 0)}${arm(246, 52, 20, 4)}${[-15, 0, 15].map(d => ins(246 + d, 52, 0.75)).join('')}${box(168, 152, 140, 7, W2)}${box(158, 10, 160, 7, W2)}${mt('M158 16H180Q182 80 166 150H158Z', '#e8b9a0')}${mt('M318 16H302Q300 80 312 150H318Z', '#e8b9a0')}
    ${shadow(88, 209, 66, 5)}${stand([54, 208], 1.65, man({ top: '#5f9f7f', happy: true, armN: [[1, -13], [6, -8], [10, -12]] }))}${stand([118, 208], 1.1, { ...KID, head: -12, armN: POINT, happy: true })}
    ${balloon(8, 14, 104, 32, 62, 100)}${B(60, 36, 'でんちゅう？', INK, 15)}${balloon(84, 96, 136, 32, 128, 146, GOLD)}${B(152, 118, 'でんしんばしら？', INK, 15)}
    ${cap(250, 214, 'あの はしら、なんて よぶ？', NAVY, 18)}`);

  // ---------- ばんごうふだ ----------
  const wall = (y, b, c = '#e0cda9', d = '#d8c39c') => box(0, y, 320, b - y, '#c3ab80') + rep(6, i => box(i * 56 - 10, y, 54, b - y, i % 2 ? c : d)) + box(0, y - 5, 320, 6, '#a98a63');
  add('plate-3m', '320 256', 'でんちゅうのばんごうふだは、じめんから3メートルほどのたかさ、おとなのあたまよりすこしうえについている', `
    ${bg(256, '#dcebee')}${cloud(64, 30, 0.7)}${city(142, '#bfd4da')}${wall(142, 206)}${GR(202, 54, '#b9bdb4', '#d6ccb6')}
    ${pole(180, -6, 210, 26, 31)}${belt(180, 32, 28)}${belt(180, 68, 28)}${fuda(180, 26, 24, 52, 'e')}${B(180, 47, '○○', INK, 11.5)}${B(180, 60, '12', INK, 12)}${B(180, 73, '3', INK, 12)}
    ${dv(228, 52, 209)}<path d="M194 52H228" stroke="${RED}" stroke-width="2" stroke-dasharray="4 4"/>${tg(266, 130, '3メートルほど', null, null, 12.5)}
    ${shadow(100, 210, 50, 5)}${stand([76, 209], 1.62, man({ top: '#6f9fc4', head: -14, armN: [[1, -13], [2, -6], [3, 0]] }))}${stand([128, 209], 1.05, { ...KID, head: -18, armN: POINT, happy: true })}
    ${dash('M66 116H168', INK, 2)}${arrow(150, 62, 0, 44, ORG, 9)}${tg(98, 60, 'すこし うえ', null, null, 13)}
    ${cap(256, 218, 'おとなの あたまより すこし うえ', NAVY, 17)}`);

  add('plate-letters', '320 262', 'ふだのかきかたはかいしゃでちがう。とうざいなんぼくのE、W、S、Nがはいるもの、LやRがはいるもの、ちくのなまえとすうじをたてにかくものがある', `
    ${bg(262, '#cfe0d8')}${box(107, 0, 107, 262, '#dfe3d3')}${box(213, 0, 107, 262, '#ead8b8')}
    ${[53, 160, 267].map(x => pole(x, 30, 214, 60, 62, 0)).join('')}${box(0, 0, 320, 34, NAVY)}${B(160, 23, 'かいしゃで かきかたが ちがう', WHITE, 16.5)}
    ${[53, 160].map(x => belt(x, 62, 61) + belt(x, 164, 61)).join('')}${belt(267, 58, 61)}${belt(267, 184, 61)}
    ${fuda(53, 52, 76, 122, 'e')}${fuda(160, 52, 76, 122, 'p')}${fuda(267, 46, 46, 146, 'e')}
    ${B(50, 92, '○○', INK, 18)}${B(33, 125, '8', INK, 23)}${B(51, 125, 'E', RED, 23)}${B(70, 125, '2', INK, 23)}${B(42, 158, 'N', RED, 23)}${B(62, 158, '2', INK, 23)}
    ${B(157, 92, '○○', INK, 18)}${B(139, 136, '7', INK, 25)}${B(157, 136, 'L', RED, 25)}${B(176, 136, '5', INK, 25)}
    ${[...'てんじん'].map((c, i) => B(264, 82 + i * 21, c, INK, 18)).join('')}${B(264, 178, '306', INK, 19)}
    ${[['E W S N', 'ほうがく', '#3f7564'], ['L や R', 'でんわ', '#2f6594'], ['なまえと', 'すうじ', '#8a5a3c']].map(([a, b, c], i) => box(i * 107, 212, 107, 50, c) + B(53 + i * 107, 233, a, GOLD, 16) + B(53 + i * 107, 252, b, WHITE, 14)).join('')}`);

  {
    // かいしゃの きろく（ちずに しるし）
    const rec = (y, c, d, k) => box(142, y, 172, 82, c) + box(142, y, 172, 18, d) + T(228, y + 13.500, 'かいしゃの きろく', 12, WHITE, 'middle', 700) + box(150, y + 24, 104, 52, '#e4ecd2') + `<path d="M150 ${y + 42}H254M182 ${y + 24}V${y + 76}M224 ${y + 24}V${y + 76}M150 ${y + 64}H254" stroke="#fffdf8" stroke-width="5"/><path d="M160 ${y + 42}h.1M182 ${y + 58}h.1M242 ${y + 64}h.1M224 ${y + 32}h.1M196 ${y + 64}h.1" stroke="#8f9796" stroke-width="5" stroke-linecap="round"/>` + mt(`M224 ${y + 52}C214 ${y + 41} 214 ${y + 28} 224 ${y + 28}S234 ${y + 41} 224 ${y + 52}Z`, RED) + `<circle cx="224" cy="${y + 37}" r="3.500" fill="${WHITE}"/>` + `<g transform="translate(284 ${y + 76}) scale(.9)">${box(-20, -46, 40, 46, k ? '#8fa9bd' : '#c9a27c') + box(8, -46, 12, 46, k ? '#7390a6' : '#ab855f') + '<path d="M-12 -36h6M0 -36h6M-12 -24h6M0 -24h6" stroke="#fdf3d0" stroke-width="7"/>' + box(-5, -14, 10, 14, '#5d4a3c')}</g>`;
    add('plate-two-companies', '320 256', 'でんきのかいしゃとでんわのかいしゃが、それぞれじぶんのふだをつけている。ふだのもじとばんごうを、そのかいしゃのきろくとあわせるとばしょがわかる', `
    ${bg(256, '#dcebee')}${mt('M0 214V176Q60 158 140 172T320 170V214Z', '#a9c99a')}
    ${pole(58, -4, 220, 52, 56, 0)}${belt(57, 32, 54)}${belt(57, 86, 54)}${belt(57, 128, 54)}${belt(57, 182, 54)}
    ${fuda(58, 22, 78, 78, 'e')}${B(54, 52, 'でんき', '#a94f3d', 18)}${B(54, 72, '○○', INK, 15)}${B(54, 91, '8 E 2', INK, 16)}
    ${fuda(58, 118, 78, 78, 'p')}${B(54, 148, 'でんわ', '#2f6594', 18)}${B(54, 168, '○○', INK, 15)}${B(54, 187, '7 L 5', INK, 16)}
    ${rec(20, '#f6e6dc', HV, 0)}${rec(116, '#dbe8f1', CM, 1)}${arrow(138, 62, 90, 30, ORG, 9)}${arrow(138, 158, 90, 30, ORG, 9)}
    ${box(0, 208, 320, 48, NAVY)}${B(160, 228, 'ふだは かいしゃごとに べつべつ', WHITE, 16)}${B(160, 248, 'きろくと あわせると ばしょが わかる', GOLD, 13)}`);
  }

  add('plate-shared-pole', '320 268', 'でんきのせんとでんわのせんがおなじはしらにのっているきょうようちゅうには、2つのかいしゃのふだが1まいずつつく', `
    ${bg(268, '#d3e6ec')}${cloud(30, 64, 0.6)}${cloud(286, 92, 0.6)}${hills(212, '#a9c99a')}${house(36, 209, 0.95)}${house(284, 209, 0.95, '#6f8fa8', '#56758e')}${GR(206, 62)}
    <path d="M-4 38Q50 46 104 34M-4 32Q64 42 136 34M-4 26Q80 36 168 34M104 34Q220 50 324 38M136 34Q230 42 324 32M168 34Q250 38 324 26" stroke="${HV}" stroke-width="2.200" fill="none"/>${wire('M-4 100Q70 110 152 98Q240 110 324 100', CM, 5)}
    ${pole(136, 14, 220, 26, 34)}${arm(136, 45, 42, 6)}${[-32, 0, 32].map(d => ins(136 + d, 45, 1.1)).join('')}${box(146, 91, 12, 14, '#5d6c75')}
    ${belt(136, 134, 32)}${belt(136, 182, 33)}${fuda(136, 122, 52, 34, 'e')}${B(134, 146, 'でんき', '#a94f3d', 14)}${fuda(136, 164, 52, 34, 'p')}${B(134, 188, 'でんわ', '#2f6594', 14)}
    ${tg(262, 64, 'でんきの せん', 224, 42, 13)}${tg(250, 128, 'でんわの せん', 222, 105, 13)}
    ${tg(256, 154, 'でんきの ふだ', 161, 143, 13)}${tg(256, 184, 'でんわの ふだ', 161, 184, 13)}${tg(63, 78, 'あいのりの はしら', 126, 78, 12)}
    ${box(0, 220, 320, 48, NAVY)}${B(160, 240, 'きょうようちゅう', GOLD, 17)}${B(160, 260, 'ふだは 1まいずつ、あわせて 2まい', WHITE, 13.500)}`);

  add('plate-one-or-two', '320 256', 'ふだが1まいなら、そのふだのかいしゃがもちぬし。2まいのときは、うえかしたかはちいきでちがう', `
    ${bg(256, '#dcebee')}${box(160, 0, 160, 212, '#ead8b8')}${cloud(30, 40, 0.6)}${mt('M0 200V152Q80 132 160 150V200Z', '#a9c99a')}${mt('M160 200V126H196V146H226V118H250V140H284V104H320V200Z', '#d6bf95')}${box(0, 196, 160, 16, '#cdbb99')}${box(160, 196, 160, 16, '#b9a27c')}
    ${pole(52, -6, 204, 34, 40)}${belt(52, 70, 36)}${belt(52, 116, 37)}${fuda(52, 62, 58, 62, 'e')}${B(49, 92, 'でんき', '#a94f3d', 15)}${B(49, 113, '○○', INK, 14)}
    ${shadow(122, 203, 20, 3)}${stand([122, 202], 1.45, { ...WK, har: 0, flip: -1, happy: true, armN: POINT })}${tg(114, 102, 'もちぬし', null, null, 13)}
    ${pole(212, -6, 204, 34, 40)}${belt(212, 42, 35)}${belt(212, 84, 36)}${belt(212, 108, 36)}${belt(212, 150, 38)}${fuda(212, 34, 58, 58, 'e')}${B(209, 62, 'でんき', '#a94f3d', 15)}${B(209, 83, '○○', INK, 14)}${fuda(212, 102, 58, 58, 'p')}${B(209, 130, 'でんわ', '#2f6594', 15)}${B(209, 151, '○○', INK, 14)}
    ${B(264, 78, '？', RED, 34)}${B(264, 146, '？', RED, 34)}${shadow(290, 203, 14, 3)}${stand([290, 202], 0.95, { ...BOYU, flip: -1, armN: [[1, -13], [7, -12], [7, -20]] })}
    ${box(0, 210, 160, 46, '#8a5a3c')}${box(160, 210, 160, 46, NAVY)}${B(80, 230, '1まい', GOLD, 16)}${B(80, 249, 'その かいしゃ', WHITE, 14.5)}${B(240, 230, '2まい：うえ？ した？', GOLD, 14)}${B(240, 249, 'ちいきで ちがう', WHITE, 14.5)}`);

  add('plate-owner-region', '320 256', 'ふだが2まいのとき、かんさいととうほくはうえのふだのかいしゃがもちぬし。とうきょうなどかんとうは、したのふだのかいしゃがもちぬし', `
    ${box(0, 0, 107, 256, '#e6ddc2')}${box(107, 0, 107, 256, '#cfe0ea')}${box(213, 0, 107, 256, '#dcd6e4')}
    ${mt('M0 204V162Q30 138 58 152T107 144V204Z', '#b9c79a')}${mt('M107 204V168L138 126L164 156L186 118L213 158V204Z', '#9fb8c6')}${mt('M138 126L128 139L136 143L142 138L149 139ZM186 118L176 132L185 137L191 131L197 134Z', WHITE)}${mt('M213 204V150H232V126H250V160H272V112H292V140H306V96H320V204Z', '#b9afc8')}${box(0, 196, 320, 14, '#b9ad98')}
    ${[[30, 0], [137, 0], [243, 1]].map(([x, u]) => pole(x, 20, 204, 26, 32, 0) + belt(x, 66, 27) + belt(x, 126, 29) + fuda(x, 50, 44, 48, u ? 'w' : 'o') + fuda(x, 106, 44, 48, u ? 'o' : 'w') + arrow(x + 26, u ? 132 : 76, -90, 24, ORG, 9) + T(x + 49, u ? 116 : 60, 'もちぬし', 11.5, '', 'middle', 700)).join('')}
    ${box(0, 0, 320, 34, NAVY)}${box(24, 9, 16, 17, '#f4c93c')}${B(172, 23, 'きいろが もちぬしの ふだ', WHITE, 16.5)}
    ${[['かんさい', 'うえの ふだ', '#8a5a3c'], ['とうほく', 'うえの ふだ', '#2f6594'], ['かんとう', 'したの ふだ', '#5f5480']].map(([a, b, c], i) => box(i * 107, 206, 107, 50, c) + B(53 + i * 107, 227, a, WHITE, 16) + B(53 + i * 107, 247, b, GOLD, 14)).join('')}`);

  {
    const y = m => 224 - m * 23;
    const lab = (cy, w, h, c, s) => `<rect x="${308 - w}" y="${cy - h / 2}" width="${w}" height="${h}" rx="7" fill="${c}"/>` + s;
    add('plate-height-owner', '320 262', 'せんのたかさのめやす。7メートルよりうえはでんきのかいしゃ、6メートルあたりはケーブルテレビなど、5メートルあたりはでんわのかいしゃ', `
    ${bg(262, '#e2edec')}${box(0, 0, 320, 63, '#f3cfc2')}${box(0, 74.5, 320, 23, '#c3dfc9')}${box(0, 97.5, 320, 23, '#bed5e8')}
    ${mt('M100 220V170H128V184H166V158H200V176H238V164H276V148H320V220Z', '#c3d6d4')}${GR(216, 46, '#8f9796', '#d6ccb6')}
    ${wire(`M-4 14Q30 18 64 14Q200 26 324 14`, HV, 2.8)}${wire(`M-4 57Q30 61 64 57Q200 66 324 57`, LV, 2.8)}${wire(`M-4 86Q30 90 64 86Q200 94 324 86`, CT, 3.4)}${wire(`M-4 109Q30 113 64 109Q200 117 324 109`, CM, 4.6)}
    ${pole(64, -6, 226, 13, 18)}${arm(64, 23, 28, 4)}${[-22, 0, 22].map(d => ins(64 + d, 23, 0.9)).join('')}${box(68, 48, 4, 16, '#6f7f88')}<circle cx="72" cy="57" r="3.500" fill="${WHITE}"/>${box(68, 81, 9, 9, '#5d6c75')}${box(68, 104, 9, 9, '#5d6c75')}
    ${[7, 6, 5].map(m => `<path d="M28 ${y(m)}H52" stroke="${INK}" stroke-width="1.500" stroke-dasharray="3 2.500"/>` + T(17, y(m) + 5.500, m, 16, '', 'middle', 700)).join('')}<path d="M34 220V56M29 ${y(1)}h10M29 ${y(2)}h10M29 ${y(3)}h10M29 ${y(4)}h10" stroke="${INK}" stroke-width="1.800"/>
    ${lab(36, 186, 40, HV, T(215, 32, '7メートルより うえ', 14, WHITE, 'middle', 700) + T(215, 50, 'でんきの かいしゃ', 13, WHITE, 'middle', 700))}${lab(86, 212, 20, '#3f7f58', T(202, 90.5, '6メートル：ケーブルテレビなど', 12, WHITE, 'middle', 700))}${lab(109, 212, 20, '#2f6594', T(202, 113.5, '5メートル：でんわの かいしゃ', 12, WHITE, 'middle', 700))}
    ${car(256, 236, 1.5, '#4f9a8c')}${shadow(132, 229, 20, 3)}${stand([122, 228], 0.7, man({ top: '#5f9f7f', head: -16, armN: POINT, flip: -1 }))}${stand([146, 228], 0.5, { ...BOYU, flip: -1 })}
    ${T(160, 254, 'たかさの めやす', 15, WHITE, 'middle', 700)}`);
  }

  add('plate-110', '320 256', '110ばんでばしょがわからないときは、でんちゅうのふだのもじとばんごうをつたえる', `
    ${bg(256, '#c9d8e6')}${mt('M0 206V146H34V160H70V128H108V206ZM250 206V140H286V120H320V206Z', '#aabfd0')}${wall(152, 208, '#cfc3ac', '#c6b99f')}${GR(204, 52, '#9aa09c', '#cfc7b4')}
    ${pole(262, -6, 214, 38, 44)}${belt(262, 82, 41)}${belt(262, 146, 42)}${fuda(262, 72, 62, 88, 'e')}${B(259, 105, '○○', INK, 18)}${B(259, 128, '1の', INK, 17)}${B(259, 150, '123', INK, 19)}
    ${shadow(166, 214, 28, 4)}${stand([160, 213], 1.72, man({ top: '#c9634e', armN: [[1, -13], [9, -15], [6, -22]], happy: true }))}<path d="M171 143L175 126" stroke="#f3f6f7" stroke-width="6.500" stroke-linecap="round"/><circle cx="170" cy="143" r="4" fill="${SK}"/>
    ${dash('M183 134L228 120', INK, 2)}
    <circle cx="58" cy="160" r="44" fill="${CH}"/><circle cx="58" cy="160" r="40" fill="#5b7590"/><clipPath id="plate-110-c"><circle cx="58" cy="160" r="40"/></clipPath><g clip-path="url(#plate-110-c)">${stand([48, 220], 1.75, { top: '#2f4a6b', bottom: '#2f4a6b', hair: '#3f3a36', armN: [[1, -13], [6, -10], [11, -13]] })}${box(18, 184, 80, 18, '#c9b08a')}${mt('M76 164H96V184H72Z', '#33404d')}</g><path d="M46 142Q52 154 62 151" stroke="#2f3338" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${balloon(14, 12, 206, 60, 176, 108)}${B(117, 37, '「○○ 1の 123の', INK, 17)}${B(117, 60, 'でんちゅうです」', INK, 17)}
    ${tg(58, 98, '110ばん', null, null, 14)}
    ${cap(256, 214, '110ばんで ばしょを つたえる', NAVY, 18)}`);

  add('plate-read-all', '320 256', 'ばんごうだけでなく、ふだにかいてあるかいしゃのなまえ、もじ、ばんごうをぜんぶよみあげる', `
    ${bg(256, '#dcebee')}${cloud(40, 34, 0.6)}${hills(214, '#a9c99a')}${pole(152, -10, 222, 88, 92, 0)}${belt(152, 26, 90)}${belt(152, 184, 92)}
    ${fuda(152, 14, 108, 182, 'e')}
    <circle cx="149" cy="62" r="15" fill="${ORG}"/><circle cx="149" cy="62" r="7" fill="${WHITE}"/>${B(149, 119, '○○', INK, 26)}${B(149, 171.500, '12 の 3', INK, 21)}
    ${[[62, 28, 22], [110, 36, 20], [164, 47, 21]].map(([cy, a, b]) => `<ellipse cx="149" cy="${cy}" rx="${a}" ry="${b}" fill="none" stroke="${RED}" stroke-width="3"/>`).join('')}
    ${tg(44, 62, 'かいしゃ', 121, 62, 14)}${tg(44, 110, 'なまえ', 113, 110, 14)}${tg(44, 164, 'ばんごう', 102, 164, 14)}
    ${shadow(262, 213, 24, 3)}${stand([264, 212], 1.35, { ...KID, flip: -1, head: -8, armN: POINT, happy: true })}${balloon(214, 60, 98, 58, 250, 140)}${B(263, 85, 'ぜんぶ', RED, 20)}${B(263, 108, 'よむ', RED, 20)}
    ${cap(256, 214, 'もじも ばんごうも よみあげる', NAVY, 18)}`);

  add('plate-other-marks', '320 262', 'ばしょのてがかりは、まずじゅうしょやこうさてんのなまえ、おおきなたてもの。しんごうきのばんごうやこうしゅうでんわ、コンビニもつかえる', `
    ${bg(262, '#d5e6ea')}${cloud(286, 60, 0.6)}${box(140, 62, 58, 130, '#b3c8d2')}${box(184, 62, 14, 130, '#9db5c1')}<path d="M150 76h28M150 90h28M150 104h28M150 118h28M150 132h28M150 146h28" stroke="#dbe9ee" stroke-width="6" stroke-dasharray="7 3.500"/>
    ${box(0, 98, 74, 96, '#f3e3c6')}${box(62, 98, 12, 96, '#dcc8a2')}${mt('M-6 100L14 70H66L84 100Z', '#c9634e')}${mt('M54 70H66L84 100H72Z', '#a94f3d')}${box(6, 148, 24, 46, '#8a5f3f')}<rect x="34" y="122" width="26" height="42" rx="3" fill="#2f6f57"/>${B(47, 148, '1-2', WHITE, 14)}
    ${box(222, 122, 98, 72, '#f3f1e8')}${box(222, 122, 98, 20, CM)}${box(222, 142, 98, 5, '#8fc1a3')}${box(230, 154, 56, 40, '#b9dbe2')}<path d="M258 154V194" stroke="${WHITE}" stroke-width="3"/>${box(292, 154, 22, 28, '#e8dcb8')}${B(271, 137, '24', WHITE, 16)}
    ${box(0, 190, 320, 24, '#d3c9b2')}${box(0, 213, 320, 20, '#8f9796')}${box(0, 190, 320, 3, '#beb299')}
    ${pole(130, 58, 204, 5, 7)}${box(82, 72, 48, 4, '#7d898e')}<rect x="78" y="62" width="46" height="20" rx="8" fill="#4a565c"/><circle cx="87" cy="72" r="5.500" fill="#4fb59a"/><circle cx="101" cy="72" r="5.500" fill="#8f7d45"/><circle cx="115" cy="72" r="5.500" fill="#8b4a42"/><rect x="82" y="88" width="42" height="17" rx="2" fill="${WHITE}"/>${box(102, 82, 2, 6, '#7d898e')}${B(103, 101, '○○', CM, 13)}
    ${shadow(192, 205, 22, 3)}${booth(192, 205, 0.86)}
    ${tg(47, 180, 'じゅうしょ', 47, 160, 12)}${tg(101, 48, 'しんごうき', null, null, 12)}${tg(224, 48, 'おおきな たてもの', 182, 82, 12)}${tg(180, 219, 'でんわボックス', 192, 196, 12)}${tg(278, 206, 'コンビニ', 272, 180, 12)}
    ${box(0, 0, 320, 34, NAVY)}${B(160, 23, 'まず じゅうしょや めじるし', WHITE, 17)}
    ${box(0, 230, 320, 32, '#8a5a3c')}${T(160, 251, 'でんちゅうの ふだは てがかりに たす', 14, WHITE, 'middle', 700)}`);

  add('plate-look', '320 256', 'いえのちかくのでんちゅうを3ぼんみて、ふだが1まいか2まいかをくらべる', `
    ${bg(256, SKY)}${cloud(108, 62, 0.6)}${cloud(30, 60, 0.5)}${house(106, 180, 0.95)}${house(214, 180, 0.95, '#6f8fa8', '#56758e')}${wall(156, 200)}${GR(196, 60)}
    <path d="M-4 52Q26 58 56 52Q108 62 160 52" stroke="${HV}" stroke-width="2.200" fill="none"/>${wire('M164 84Q212 94 264 84Q290 90 324 86', CM, 3.600)}
    ${[56, 160].map(x => pole(x, 42, 206, 18, 23) + arm(x, 60, 22, 4) + ins(x - 14, 60, 0.75) + ins(x + 14, 60, 0.75)).join('')}${pole(264, 66, 206, 18, 23)}${[160, 264].map(x => box(x + 4, 80, 9, 9, '#5d6c75')).join('')}
    ${fuda(56, 118, 34, 38, 'e')}${fuda(160, 100, 34, 36, 'e')}${fuda(160, 142, 34, 36, 'p')}${fuda(264, 118, 34, 38, 'p')}
    ${[[56, 118], [160, 100], [264, 118]].map(([x, y]) => B(x - 2, y + 24, '○○', INK, 11.5)).join('')}${B(158, 166, '○○', INK, 11.5)}
    ${shadow(108, 211, 18, 3)}${stand([108, 210], 1.05, { ...KID, head: -8, armN: POINT, happy: true })}
    ${B(160, 32, 'ふだは なんまい？', INK, 22)}
    ${box(0, 216, 320, 40, NAVY)}${[['1まい', 56], ['2まい', 160], ['1まい', 264]].map(([s, x]) => B(x, 243, s, GOLD, 19)).join('')}`);
})();
