// 場面の図：まちのなか その50（でんちゅうの れきし）。部品は figures-zz-0kit.js、でんちゅうの 見た目は その48・49 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, tree, num, drop, arrow, bg, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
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
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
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
  const pylon = (x, b, h, w, c = '#74858d') => { const y = t => n1(b - h * t); return `<path d="M${x - w} ${b}L${x - w * 0.22} ${y(0.62)}L${x - w * 0.16} ${y(1)}H${x + w * 0.16}L${x + w * 0.22} ${y(0.62)}L${x + w} ${b}M${x - w * 0.85} ${y(0.93)}H${x + w * 0.85}M${x - w * 1.05} ${y(0.78)}H${x + w * 1.05}M${x - w * 0.85} ${y(0.63)}H${x + w * 0.85}M${x - w} ${b}L${x + w * 0.5} ${y(0.4)}L${x - w * 0.2} ${y(0.62)}M${x + w} ${b}L${x - w * 0.5} ${y(0.4)}L${x + w * 0.2} ${y(0.62)}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linejoin="round"/>`; };
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const dash = (d, c = RED, w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 4.500" fill="none"/>`;
  // ---------- むかしの ひと・きの はしら ----------
  const WD = '#9a6b45', W2 = '#76492f', W3 = '#bd9066', WI = '#4a4240', SEP = '#efe0c2';
  const wood = (x, t, b, w, sh = 1) => (sh ? shadow(x, b, w * 1.3, w * 0.25) : '') + box(n1(x - w / 2), t, w, b - t, WD) + box(n1(x + w * 0.16), t, n1(w * 0.34), b - t, W2) + box(n1(x - w / 2), t, n1(w * 0.22), b - t, W3);
  const warm = (x, y, w, t = 5) => box(x - w, y, 2 * w, t, WD) + box(x - w, n1(y + t * 0.6), 2 * w, n1(t * 0.4), W2);
  const glass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.500 0Q-5.500 -4 -4 -5Q-4.500 -11 0 -11T4 -5Q5.500 -4 5.500 0Z" fill="#6fc0ae"/><path d="M1 0V-11Q4.500 -11 4 -5Q5.500 -4 5.500 0Z" fill="#479a8a"/><path d="M-2.500 -3V-8" stroke="#dff5ee" stroke-width="1.500" stroke-linecap="round"/></g>`;
  // たるんだ せん。[x, y] を つなぐ
  const sag = (p, d = 8, c = WI, w = 1.8) => `<path d="M${p[0].join(' ')}${p.slice(1).map((q, i) => `Q${n1((p[i][0] + q[0]) / 2)} ${n1((p[i][1] + q[1]) / 2 + d * 2)} ${q.join(' ')}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const TOPHAT = '<path d="M-9 -31.500H12L11 -34H7.500V-47H-6V-34H-8.500Z" fill="#3a3a40"/><path d="M-6 -37H7.500V-34H-6Z" fill="#8a5f4f"/>';
  const MAGE = `<path d="M8.500 -30.500C7 -35.500 1 -36.500 -4 -34.500L-4 -31.500Q2 -32 8.500 -30.500Z" fill="#f7dcc0"/><path d="M-7 -33.500Q-4 -37 2 -36.300" stroke="#2f2b2a" stroke-width="3.200" fill="none" stroke-linecap="round"/>`;
  const BUN = '<circle cx="-5" cy="-37" r="5" fill="#2f2b2a"/><path d="M-9 -34L1 -39" stroke="#c9634e" stroke-width="1.800" stroke-linecap="round"/>';
  const west = (o = {}) => ({ top: '#4b5468', coat: '#4b5468', bottom: '#8a8272', hair: '#6b4a35', ex: TOPHAT, ...o });
  const edo = (c, o = {}) => ({ robe: c, hair: '#2f2b2a', ex: MAGE, ...o });
  const bolt = (x, y, s = 1, c = GOLD) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16L-8 2H0L-4 16L10 -4H2Z" fill="${c}"/>`;
  const brick = (x, b, s, c = '#b5705a') => `<g transform="translate(${x} ${b}) scale(${s})">${box(-28, -42, 56, 42, c) + box(16, -42, 12, 42, '#93543f') + mt('M-32 -42L-22 -56H22L32 -42Z', '#56616e') + box(-14, -66, 8, 14, '#93543f') + [-22, -8].map(q => box(q, -34, 9, 12, '#f6ecd6')).join('') + box(2, -34, 9, 12, '#f6ecd6') + box(-9, -18, 11, 18, '#5d3d2c')}</g>`;
  const grass = (y, c = '#8db07c') => `<path d="M0 ${y}H320V${y + 7}Q300 ${y + 11} 280 ${y + 7}T240 ${y + 7}T200 ${y + 7}T160 ${y + 7}T120 ${y + 7}T80 ${y + 7}T40 ${y + 7}T0 ${y + 7}Z" fill="${c}"/>`;
  const stone = p => `<path d="${p.map(q => `M${q[0]} ${q[1]}h${q[2] || 0.1}`).join('')}" stroke="#7d5c42" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
  const SOIL = '#a07a58';

  // ---------- なんぼん ある？ ----------
  add('pole-count', '320 250', 'ぜんこくのでんちゅうはやく3600まんぼん。まいとしすうまんぼんずつふえている。コンクリートのはしらは1ねんにやく50まんぼんぶんつくられた', `
    ${bg(250, SKY)}${cloud(24, 66, 0.6)}${cloud(300, 58, 0.7)}${hills(120)}${box(0, 110, 320, 110, '#a9c29a')}${box(0, 144, 320, 80, '#cdbb99')}${box(0, 144, 320, 4, '#b8a582')}
    <g id="pole-count-h">${house(36, 118, 0.42)}</g>${rep(4, i => `<use href="#pole-count-h" x="${72 + i * 72 - 9}"/>`)}
    ${sag([[-10, 78], ...[...Array(16)].map((_, i) => [6 + i * 21, 78]), [335, 78]], 2, HV, 1)}<path d="${rep(16, i => `M${6 + i * 21} 74V122`)}" stroke="#a5abac" stroke-width="3"/><path d="${rep(16, i => `M${1 + i * 21} 79h10`)}" stroke="#6f7f88" stroke-width="1.800"/>
    ${sag([[-20, 70], ...[...Array(9)].map((_, i) => [18 + i * 36, 70]), [342, 70]], 4, HV, 1.4)}<g id="pole-count-p">${pole(18, 64, 148, 4.5, 6.5, 0) + arm(18, 70, 9, 2.6) + ins(11, 70, 0.45) + ins(25, 70, 0.45)}</g>${rep(8, i => `<use href="#pole-count-p" x="${36 + i * 36}"/>`)}
    ${B(160, 40, 'やく 3600まんぼん', '#a94f3d', 27)}
    ${shadow(64, 208, 58, 5)}${[[26, 196], [52, 196], [78, 196], [104, 196], [39, 174], [65, 174], [91, 174]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12.500" fill="${'#d5d8d6'}"/><path d="M${x + 12.5} ${y}A12.500 12.500 0 0 1 ${x - 12.5} ${y}A12.500 10.500 0 0 0 ${x + 12.5} ${y}Z" fill="#a2a8a9"/><circle cx="${x}" cy="${y}" r="6.800" fill="#454d52"/>`).join('')}
    ${B(216, 176, '1ねんに つくるのは', INK, 14)}${B(216, 199, 'やく 50まんぼんぶん', INK, 17)}
    ${cap(250, 216, 'まいとし すうまんぼんずつ ふえる', NAVY, 17)}`);

  // ---------- コンクリートの はしらを みる ----------
  add('pole-look-taper', '320 250', 'でんちゅうのねもとと、うえのほうのふとさをくらべる。どちらがふといかよそうしてからみる', `
    ${bg(250, '#d5e8ec')}${cloud(66, 106, 0.8)}${hills(196)}${house(38, 198, 0.8)}${GR(194, 56, '#cfc09c')}
    ${sag([[-4, 14], [234, 30], [330, 22]], 5, HV, 2.2)}${pole(234, 16, 206, 12, 19)}${arm(234, 32, 28, 4)}${ins(212, 32, 0.9)}${ins(256, 32, 0.9)}
    ${dash('M142 160L214 66M142 168L212 186', INK, 1.6)}
    <circle cx="234" cy="60" r="20" fill="none" stroke="${RED}" stroke-width="3.500"/><circle cx="234" cy="188" r="20" fill="none" stroke="${RED}" stroke-width="3.500"/>
    ${shadow(108, 209, 38, 4)}${stand([88, 208], 1.45, man({ top: '#5f9f7f', armN: [[1, -13], [2, -6], [3, 0]] }))}${stand([126, 208], 1, { ...KID, head: -8, armN: POINT, happy: true })}
    ${B(112, 68, 'どっちが ふとい？', INK, 20)}${tg(286, 60, 'うえ', null, null, 15)}${tg(285, 188, 'ねもと', null, null, 14)}
    ${cap(250, 216, 'よそうしてから くらべよう', NAVY, 18)}`);

  {
    const st = (x, y, f) => `<path d="M${x} ${y}h${f * 17}v-5" stroke="#5d6c75" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    add('pole-look-steps', '320 256', 'あしばのかなぐがどのたかさからはじまるかをみる。おとなのせよりうえか、したか', `
    ${bg(256, '#e2ecdf')}${cloud(60, 26, 0.7)}${city(204, '#c3d6cf')}${rep(6, i => box(i * 30, 160, 28, 46, i % 2 ? '#d8c39c' : '#e0cda9'))}${box(0, 155, 178, 6, '#a98a63')}${GR(202, 54, '#b9bdb4', '#d6ccb6')}
    ${pole(226, -4, 216, 20, 25)}${[0, 1, 2, 3, 4].map(i => st(226 + (i % 2 ? 10 : -10), 108 - i * 23, i % 2 ? 1 : -1)).join('')}
    ${dash('M60 108H206', RED, 2.5)}
    ${shadow(142, 217, 36, 4)}${stand([122, 216], 1.6, man({ top: '#6f9fc4', head: -10, armN: [[1, -13], [2, -6], [3, 0]] }))}${stand([164, 216], 1, { ...BOY, head: -16, armN: POINT })}
    ${B(88, 62, 'おとなの せより', INK, 16)}${B(88, 86, 'うえ？ した？', RED, 18)}${tg(280, 116, 'ここから', 212, 108, 13)}${tg(280, 30, 'あしば', 252, 39, 13)}
    ${cap(256, 222, 'のぼらないで みるだけ', NAVY, 18)}`);
  }

  // ---------- でんせんが なかった じだい ----------
  {
    // うでぎ：よこぎと りょうはしの こうで
    const sema = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V38" stroke="${W2}" stroke-width="5"/><path d="M-12 38L0 14L12 38" stroke="${W2}" stroke-width="2.500" fill="none"/><g transform="rotate(${r})"><path d="M-30 0H30" stroke="#5a4334" stroke-width="6" stroke-linecap="round"/><path d="M-30 0V-19M30 0V19" stroke="#3a3833" stroke-width="5" stroke-linecap="round"/><path d="M-30 -1.500H30" stroke="${WD}" stroke-width="1.500"/></g><circle r="3.500" fill="${CH}"/></g>`;
    const tower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-20, -62, 40, 62, '#d9c9a8') + box(7, -62, 13, 62, '#b8a582') + box(-24, -67, 48, 7, '#c9634e') + box(7, -67, 17, 7, '#a94f3d') + box(-6, -18, 12, 18, '#6b4a33')}<path d="M-16 -8h8M-15 -30h7M-12 -56h8" stroke="#bfae8a" stroke-width="3"/></g>`;
    add('chappe-semaphore', '320 264', 'でんせんがなかったじだい。とうのうえのうでぎのかたちをぼうえんきょうでよみとって、つぎのとうへつたえた。1794ねん、パリとリールのあいだに15のきょく', `
    ${bg(264, SKY)}${cloud(176, 52, 0.8)}${mt('M0 212V150Q50 122 104 150T220 156T320 136V212Z', '#b5d0b4')}${mt('M0 212V162Q60 138 120 172T230 178T320 160V212Z', '#8db07c')}
    ${sema(58, 74, 0.72, 40)}${tower(58, 146, 0.72)}${sema(252, 48, 1.15, 40)}${tower(252, 174, 1.15)}
    ${box(230, 118, 26, 25, '#5a4636')}<g transform="translate(246 146)"><path d="M-7 -3V-6Q-7 -11 0 -11T8 -6V-3Z" fill="#4f6f8c"/><circle cy="-17" r="7" fill="${SK}"/><path d="M-6 -20Q-3 -26 3 -24Q9 -22 7 -13Q5 -11 4 -15Q3 -20 -6 -20Z" fill="#5a4334"/><circle cx="-4" cy="-16.500" r="1" fill="${INK}"/></g><path d="M240 129L214 121" stroke="#c9962f" stroke-width="4.500"/><path d="M224 124L212 120.500" stroke="#8a6512" stroke-width="6.500"/>
    ${dash('M208 119L84 78', RED, 2)}
    ${tg(140, 128, 'ぼうえんきょうで よむ', 163, 104, 12)}${tg(120, 26, 'うでぎ', 70, 84, 13)}
    ${box(0, 194, 320, 70, NAVY)}${B(160, 215, '1794ねん　15の きょくで つなぐ', WHITE, 15)}
    <path d="M55 246H265" stroke="#7d93a8" stroke-width="2"/>${rep(15, i => mt(`M${51 + i * 15} 249V239H59V249Z`.replace('H59', `h8`), GOLD) + `<path d="M${50 + i * 15} 234L${60 + i * 15} 230M${55 + i * 15} 239V232" stroke="${GOLD}" stroke-width="1.800"/>`)}${B(25, 250, 'パリ', WHITE, 13)}${B(293, 250, 'リール', WHITE, 13)}`);
  }

  add('hikyaku-vs-telegraph', '320 246', 'むかしのにほんでは、てがみをもってはしるひきゃくがはこんでいた。でんしんがはじまると、ひきゃくよりやすくてはやいとひょうばんになった', `
    ${box(0, 0, 159, 212, '#f0dfc0')}${box(161, 0, 159, 212, SKY)}${mt('M10 150L58 92Q66 86 74 92L128 150Z', '#a9bcc4')}${mt('M44 109L58 92Q66 86 74 92L89 108L78 104L68 111L58 104Z', WHITE)}${op(box(0, 148, 159, 64, '#b9c79a'), 1)}${mt('M0 212V178Q80 168 159 176V212Z', '#cdb287')}
    <path d="M126 172Q130 140 126 116" stroke="${W2}" stroke-width="6" fill="none"/><path d="M104 124q12 -12 24 -6q14 -8 24 6q-24 8 -48 0zM110 106q14 -13 32 0q-16 7 -32 0z" fill="#5a8a62"/>
    ${shadow(74, 201, 32, 4)}<path d="M12 150h16M6 164h20M14 178h13" stroke="${W3}" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(76 168) rotate(8)"><path d="M-52 -17L34 -30" stroke="${W2}" stroke-width="4.500" stroke-linecap="round" transform="translate(0 -8)"/>${box(-54, -23, 24, 18, '#c9634e')}${box(-54, -10, 24, 5, '#a94f3d')}${box(-45, -23, 5, 18, GOLD)}</g>
    ${kid(74, 168, 1.6, { top: '#3f6f9c', bottom: SK, hair: '#2f2b2a', head: 4, legN: [[1, 0], [11, 5], [10, 14]], legF: [[-1, 0], [-7, 9], [-16, 9]], armN: [[1, -13], [8, -9], [12, -17]], ex: MAGE + `<path d="M-8 -28L9.500 -30" stroke="${WHITE}" stroke-width="2.600"/>` + box(-5, -5, 10.5, 4, WHITE) })}
    ${hills(178, '#b5d0b4').replace(/M0 178V152Q60 130 130 154T320 148V178Z/, 'M161 178V156Q200 138 240 154T320 148V178Z')}${box(161, 172, 159, 40, '#cdbb99')}
    ${sag([[161, 80], [192, 84], [288, 84], [320, 78]], 10, WI, 2.2)}${[192, 288].map(x => wood(x, 72, 196, 8) + warm(x, 86, 13, 4) + ins(x, 86, 0.9)).join('')}${bolt(240, 102, 1.15, '#f0b93a')}${arrow(276, 118, 90, 12, ORG, 7)}
    ${box(159, 0, 3, 212, WHITE)}${B(80, 32, 'ひきゃく', INK, 19)}${B(240, 32, 'でんしん', INK, 19)}${tg(240, 56, 'やすくて はやい', null, null, 13)}
    ${box(0, 210, 160, 36, '#8a5a3c')}${box(160, 210, 160, 36, NAVY)}${B(80, 234, 'ひとが はしる', WHITE, 16)}${B(240, 234, 'でんきで おくる', WHITE, 16)}`);

  // ---------- モールスと コーネル ----------
  add('morse-underground-plan', '320 256', '1843ねん、モールスはワシントンとボルチモアのあいだのでんしんのせんを、じめんのしたにうめるけいかくをたてた', `
    ${bg(256, '#dcebe8')}${hills(132, '#bcd5b6')}${box(0, 130, 320, 90, SOIL)}${grass(128)}${stone([[24, 160], [120, 156], [206, 210], [286, 206, 6], [98, 212, 5], [262, 158]])}
    ${brick(44, 130, 1)}${brick(280, 130, 1, '#a8785c')}
    <path d="M44 130V186H280V130" stroke="#5d666c" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M41 130V183H277" stroke="#98a2a7" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M44 130V186H280V130" stroke="${ORG}" stroke-width="3.500" stroke-dasharray="9 4" fill="none"/>
    ${shadow(138, 133, 16, 2.5)}${stand([136, 132], 1.05, west({ armN: [[1, -13], [6, -9], [11, -11]] }))}${mt('M145 98L164 93L168 113L149 118Z', '#fdf3d8')}<path d="M149 101L161 98M151 108L163 105" stroke="${BLU}" stroke-width="2"/>
    ${mt('M194 110Q180 130 192 133H216Q228 130 214 110Z', '#c9a05a')}${mt('M208 110H214Q228 130 216 133H208Q214 122 208 110Z', '#a37c3c')}${mt('M192 102L196 110H212L216 102L204 106Z', '#d9b678')}
    ${tg(44, 52, 'ワシントン', null, null, 13)}${tg(276, 52, 'ボルチモア', null, null, 13)}${B(160, 32, '3まんドル', '#a94f3d', 21)}${T(160, 52, '（ぎかいが だした）', 12.5)}<path d="M186 58L198 98" stroke="#a94f3d" stroke-width="1.500"/>
    ${tg(160, 160, 'なまりの くだ', 178, 181, 13)}
    ${cap(256, 216, '1843ねん つちに うめる けいかく', NAVY, 17)}`);

  {
    const horse = (x, y, s, c = '#8a5f3f', d = '#6b4a33') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -26L-23 -12L-20 0M20 -26L25 -13L22 0" stroke="${d}" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-28 -34Q-36 -26 -32 -10" stroke="#3f3a36" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-29 -34Q-28 -46 -12 -45Q4 -42 16 -47L32 -66L38 -72L40 -65L52 -52Q53 -46 46 -46L36 -51Q30 -40 27 -30Q22 -20 0 -21Q-28 -18 -29 -34Z" fill="${c}"/><path d="M-29 -32Q-28 -18 0 -21Q22 -20 27 -30Q12 -26 -6 -27Q-22 -26 -29 -32Z" fill="${d}"/><path d="M-22 -28L-28 -14L-26 0M16 -26L15 -13L13 0" stroke="${c}" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M-28 0h5M11 0h5M-22 0h5M20 0h5" stroke="${INK}" stroke-width="4"/><path d="M12 -46L34 -70" stroke="#3f3a36" stroke-width="6" stroke-linecap="round"/><circle cx="41" cy="-58" r="1.600" fill="${INK}"/><path d="M14 -48Q26 -38 20 -26" stroke="#c9a05a" stroke-width="5" fill="none"/></g>`;
    add('cornell-plow', '320 256', 'コーネルは、みぞをほりながらどうじにくだをうめていくすきをつくった', `
    ${bg(256, '#e6ecd6')}${cloud(40, 60, 0.7)}${hills(142, '#bcd5b6')}${box(0, 138, 320, 82, SOIL)}${grass(136)}${stone([[40, 214], [120, 208, 6], [230, 172], [282, 204, 5], [250, 210]])}
    ${mt('M0 136H128L146 192H0Z', '#8a6444')}${mt('M0 140Q30 130 60 138T126 138L132 158Q90 166 0 160Z', '#b58d68')}
    <path d="M0 184H112Q140 184 143 164L150 104" stroke="#5d666c" stroke-width="9" fill="none"/><path d="M0 181H112Q137 181 140 164L147 104" stroke="#a2acb1" stroke-width="2.500" fill="none"/>
    ${horse(272, 140, 0.98)}<path d="M196 122L288 107" stroke="#6b4a33" stroke-width="3"/>
    ${mt('M132 118H200V128H132Z', WD)}${mt('M132 124H200V128H132Z', W2)}${mt('M150 126H172L160 194H136L148 168Z', '#8d9ca4')}${mt('M163 126H172L160 194H150Z', '#5d6c75')}
    <path d="M136 122L94 94M138 126L98 106" stroke="${W2}" stroke-width="4.500" stroke-linecap="round"/>
    <circle cx="190" cy="132" r="13" fill="${W2}"/><circle cx="190" cy="132" r="9" fill="${W3}"/><path d="M181 132H199M190 123V141" stroke="${W2}" stroke-width="2.500"/>
    <circle cx="160" cy="92" r="24" fill="${W3}"/><circle cx="160" cy="92" r="19" fill="#5d666c"/><circle cx="160" cy="92" r="14" fill="none" stroke="#98a2a7" stroke-width="2.500"/><circle cx="160" cy="92" r="7" fill="${WD}"/><path d="M160 92L154 120M160 92L170 120" stroke="${W2}" stroke-width="4"/>
    ${shadow(72, 139, 16, 2.5)}${stand([72, 138], 1.15, west({ armN: [[1, -13], [9, -14], [19, -18]] }))}
    ${tg(214, 72, 'くだ', 176, 82, 13)}${tg(196, 178, 'すき', 158, 172, 13)}${arrow(312, 42, 90, 26, ORG, 9)}${B(244, 47, 'ひっぱる', INK, 14)}${tg(80, 206, 'うしろに くだが うまる', 60, 184, 12)}
    ${cap(256, 220, 'ほりながら うめる すき', NAVY, 18)}`);
  }

  add('morse-bad-insulation', '320 250', 'かったでんせんは、でんきがもれないようにするつつみがわるかった。でんきがもれて、けいかくはおくれた', `
    ${bg(250, '#d3dbdc')}${cloud(40, 28, 0.8, '#e6eaea')}${cloud(266, 24, 0.7, '#e6eaea')}${hills(82, '#b3c4ab')}${box(0, 80, 320, 134, SOIL)}${grass(78)}${stone([[22, 112], [96, 106, 6], [300, 110], [40, 204], [230, 206, 6], [140, 208]])}
    ${stand([54, 82], 0.95, west({ head: 14, armN: [[1, -13], [6, -14], [6, -21]] }))}${stand([266, 82], 0.95, { ...west({ top: '#8a5a3c', coat: '#8a5a3c', head: 14, ex: '' }), flip: -1, armN: [[1, -13], [4, -8], [7, -5]] })}
    ${box(0, 126, 320, 64, '#5d666c')}${box(0, 126, 320, 9, '#a2acb1')}${box(0, 135, 320, 46, '#3b4348')}
    ${box(0, 147, 320, 22, '#7a5a3c')}${box(0, 147, 320, 5, '#a37c56')}
    ${[62, 160, 252].map((x, i) => mt(`M${x - 17} 147L${x - 10} 153L${x - 15} 159L${x - 9} 169H${x + 13}L${x + 9} 162L${x + 16} 155L${x + 10} 147Z`, '#d9834a') + bolt(x - 6, 138, 0.95, '#ffd84a') + bolt(x + 5, 181, 0.95, '#ffd84a')).join('')}
    ${B(160, 38, 'でんきが もれる', RED, 20)}${mark(160, 60, 0, 11)}${tg(110, 108, 'つつみ', 110, 150, 13)}${tg(214, 108, 'やぶれめ', 246, 158, 13)}
    ${cap(250, 214, 'つつみ（ぜつえん）が わるかった', '#8a4a34', 17)}`);

  add('cornell-poles', '320 250', 'コーネルは、きやはしらのうえにせんをはるのがいちばんはやくてやすいとていあんした。はしらには、でんきがもれないようにガラスをつかった', `
    ${bg(250, SKY)}${cloud(150, 106, 0.7)}${hills(202, '#b5d0b4')}${GR(196, 54, '#b9c79a', '#9db183')}
    <path d="M20 206Q24 150 20 90" stroke="${W2}" stroke-width="12" fill="none"/><path d="M20 120L40 96" stroke="${W2}" stroke-width="6"/><circle cx="14" cy="60" r="32" fill="#5f9f7f"/><circle cx="34" cy="84" r="17" fill="#4f8a6c"/><circle cx="6" cy="50" r="16" fill="#7db594"/>
    ${sag([[42, 78], [112, 69], [204, 69], [332, 60]], 9, WI, 2.4)}${wood(112, 60, 208, 9)}${warm(112, 80, 16, 5)}${glass(112, 80, 1)}${wood(204, 60, 208, 9)}${warm(204, 80, 16, 5)}${glass(204, 80, 1)}
    <circle cx="42" cy="78" r="3" fill="#6fc0ae"/>
    ${dash('M211 74L232 88', INK, 2)}<circle cx="270" cy="104" r="42" fill="${CH}"/><circle cx="270" cy="104" r="38" fill="#e6f1f0"/>${mt('M236 121H304A38 38 0 0 1 236 121Z', WD)}${glass(270, 121, 3)}<path d="M233 96Q270 101 307 96" stroke="${WI}" stroke-width="4.500" fill="none"/>
    ${shadow(66, 209, 16, 3)}${stand([64, 208], 1.25, west({ armN: POINT, happy: true }))}
    ${tg(270, 164, 'ガラス', 276, 110, 14)}${tg(168, 26, 'きや はしらの うえに', 158, 78, 13)}
    ${cap(250, 214, 'はしらに はれば はやくて やすい', NAVY, 17)}`);

  add('morse-first-message', '320 262', '1844ねん5がつ24にち、モールスはワシントンからボルチモアへ、はしらのせんでさいしょのでんぶんをおくった', `
    ${bg(262, '#dcebe8')}${hills(190, '#b5d0b4')}${box(0, 184, 320, 78, '#b9c79a')}
    ${sag([[92, 118], [124, 92], [160, 92], [196, 92], [228, 118]], 5, WI, 2)}${[124, 160, 196].map(x => wood(x, 86, 198, 6) + warm(x, 97, 9, 3.5) + glass(x, 97, 0.75)).join('')}
    ${mt('M0 108L44 84L104 108Z', '#56616e')}${box(0, 108, 96, 104, '#b5705a')}${box(6, 114, 84, 92, '#f3e3cb')}${mt('M320 108L276 84L216 108Z', '#56616e')}${box(224, 108, 96, 104, '#a8785c')}${box(230, 114, 84, 92, '#e6ecd6')}
    ${stand([28, 206], 1.15, west({ ex: '', hair: '#8a7460', armN: [[1, -13], [8, -10], [19, -9]] }))}${box(42, 168, 46, 5, W3)}${box(46, 173, 5, 33, WD)}${box(80, 173, 5, 33, WD)}${box(48, 163, 30, 5, W2)}<path d="M52 158L74 160M70 160V164" stroke="${CH}" stroke-width="3.500" stroke-linecap="round"/><path d="M78 164Q92 160 92 118" stroke="${WI}" stroke-width="1.800" fill="none"/>
    ${stand([294, 206], 1.15, { ...west({ ex: '', top: '#7a5a48', coat: '#7a5a48', happy: true }), flip: -1, armN: [[1, -13], [8, -10], [13, -13]] })}${box(232, 168, 46, 5, W3)}${box(236, 173, 5, 33, WD)}${box(270, 173, 5, 33, WD)}${box(238, 160, 24, 8, W2)}<circle cx="246" cy="154" r="8" fill="${CH}"/><circle cx="246" cy="154" r="3" fill="#8a6512"/><path d="M253 158Q266 150 278 164Q282 174 277 182" stroke="${WHITE}" stroke-width="5" fill="none"/><path d="M256 156Q266 152 275 162" stroke="${INK}" stroke-width="1.500" stroke-dasharray="1.500 2.500 5 2.500" fill="none"/><path d="M240 160Q228 160 228 118" stroke="${WI}" stroke-width="1.800" fill="none"/>
    <path d="M98 74h.1M106 74h8M121 74h8M140 74h.1M148 74h.1M156 74h.1M164 74h.1M176 74h.1M184 74h8M204 74h8" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>${arrow(228, 55, 90, 124, ORG, 8)}
    ${B(160, 34, '1844ねん 5がつ 24にち', INK, 19)}${tg(48, 218, 'ワシントン', null, null, 13)}${tg(272, 218, 'ボルチモア', null, null, 13)}
    ${cap(262, 230, 'はしらの せんで さいしょの でんぶん', NAVY, 16)}`);

  // しょうぞう。むねから うえ、(x, y) は むねの した
  const bust = (x, y, s, o = {}) => { const { coat = '#4b5468', hair = '#6b4a35', tie = '#fdf8ea', hat = '', beard = '', side = 1, sk = SK } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 0Q-18 -13 -7 -15H7Q18 -13 17 0Z" fill="${coat}"/><path d="M8 -15Q18 -13 17 0H10Q12 -8 6 -15Z" fill="${INK}" opacity=".18"/><path d="M-6 -15.500L0 -4L6 -15.500Z" fill="${WHITE}"/><path d="M-4 -14L0 -11L4 -14V-9L0 -11L-4 -9Z" fill="${tie}"/><path d="M-3.500 -20h7v5q-3.500 3 -7 0z" fill="#e6bd98"/><circle cy="-26" r="9.500" fill="${sk}"/><path d="M-10 -25C-11 -34 -6 -38 0 -38S11 -34 10 -25L8 -29Q4 -33 -2 -32Q-7 -31 -8 -28Z" fill="${hair}"/>${side ? `<path d="M-10 -28L-9.500 -20L-7.300 -23V-29ZM10 -28L9.500 -20L7.300 -23V-29Z" fill="${hair}"/>` : ''}${beard}<circle cx="-3.500" cy="-26" r="1.200" fill="${INK}"/><circle cx="3.500" cy="-26" r="1.200" fill="${INK}"/><circle cx="-6" cy="-22.800" r="1.700" fill="#e3aab2"/><circle cx="6" cy="-22.800" r="1.700" fill="#e3aab2"/><path d="M-2 -21.500Q0 -20 2 -21.500" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/>${hat}</g>`; };
  const BH = '<path d="M-14 -32H14V-34.500H9V-47H-9V-34.500H-14Z" fill="#3a3a40"/><path d="M-9 -38H9V-34.500H-9Z" fill="#8a5f4f"/>';
  const MOR = { coat: '#5b5048', hair: '#8a7460', tie: '#3a3a40' }, COR = { coat: '#4b5468', hair: '#5a4334', hat: BH }, WHE = { coat: '#4f6b5a', hair: '#7a5a3c', tie: '#7d3f36' };
  add('morse-not-alone', '320 256', 'でんしんはモールスひとりのはつめいではない。はしらにはるやりかたをいいだしたのはコーネル。イギリスのホイートストンは、べつのでんしんのしくみをつくっていた', `
    ${box(0, 0, 108, 256, '#ead8b8')}${box(106, 0, 108, 256, '#cfe0d8')}${box(213, 0, 107, 256, '#d9d3e2')}${box(0, 0, 320, 38, NAVY)}${B(160, 26, 'ひとりの はつめいでは ない', WHITE, 18)}
    ${bust(53, 150, 1.65, MOR)}${bust(146, 150, 1.65, COR)}${bust(267, 150, 1.65, WHE)}${wood(197, 60, 160, 8, 0)}${warm(197, 74, 12, 4)}${glass(197, 74, 1)}<path d="M178 62Q188 66 197 65T213 60" stroke="${WI}" stroke-width="2" fill="none"/>
    ${box(0, 150, 320, 50, WD)}${box(0, 150, 320, 5, W3)}
    ${box(28, 178, 50, 8, W2)}<path d="M34 171L70 174M64 175V179M42 178V172" stroke="${CH}" stroke-width="4.500" stroke-linecap="round"/><circle cx="33" cy="169" r="4.500" fill="${INK}"/>
    ${glass(142, 187, 2)}<path d="M120 175Q142 178 164 175" stroke="${WI}" stroke-width="3" fill="none"/>
    ${mt('M267 144L294 168L267 192L240 168Z', '#fdf8ea')}<path d="M267 144L294 168L267 192L240 168Z" stroke="${W2}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M254 163L259 173M264 173L270 163M280 163L275 173" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>
    ${box(0, 200, 108, 56, '#8a5a3c')}${box(106, 200, 108, 56, '#3f7564')}${box(213, 200, 107, 56, '#5f5480')}
    ${[[53, 'モールス', 'でんぶんを', 'おくった'], [160, 'コーネル', 'はしらを', 'ていあん'], [267, 'ホイートストン', 'べつの', 'しくみ']].map(([x, a, b, c]) => B(x, 217, a, GOLD, 13.5) + T(x, 234, b, 12.5, WHITE) + T(x, 249, c, 12.5, WHITE)).join('')}`);

  // ---------- すこしずつ いまの かたちに ----------
  {
    const H = 46, Y0 = 0, id = 'pole-inventors-c';
    const tri = '<path d="M-15 -33Q-13 -44 0 -45Q13 -44 15 -33Q0 -38 -15 -33Z" fill="#3a3a40"/><circle cx="6" cy="-38" r="2.200" fill="#c9634e"/>';
    const flat = '<path d="M-12 -32Q-13 -41 0 -41T12 -32Z" fill="#8a7a5e"/><path d="M-13 -31.500H9" stroke="#5a4e3c" stroke-width="2.600" stroke-linecap="round"/>';
    const mus = '<path d="M-5 -21.500Q0 -25.500 5 -21.500Q0 -22.500 -5 -21.500Z" fill="#5a4334"/>';
    const P = [
      ['1794', 'シャップ', 'とうと うでぎの あいず', '#cfe5ec', bust(0, 24, 1.05, { coat: '#6f5a86', hair: '#b7a58a', hat: tri }), 0],
      ['1843〜44', 'コーネル', 'うめるのを やめて はしらに', '#d8e6cf', bust(0, 24, 1.05, COR), 1],
      ['1844', 'モールス', 'はしらの せんで でんぶん', '#ead8b8', bust(0, 24, 1.05, MOR), 0],
      ['1869', 'ギルバート', 'にほんに でんしんの ぎじゅつ', '#d3dfe6', bust(0, 24, 1.05, { coat: '#3f5a70', hair: '#a86f42', tie: '#7d3f36', beard: mus }), 0],
      ['1887', 'とうきょうでんとう', 'でんきを くばる はしら', '#5b6a8c', brick(-7, 22, 0.42) + wood(11, -15, 22, 3.5, 0) + warm(11, -10, 7, 2.5) + `<path d="M-19 -8Q-4 -2 11 -11Q18 -8 26 -12" stroke="${GOLD}" stroke-width="1.600" fill="none"/>`, 1],
      ['1910', 'ヒューム', 'まわして かためる ほうほう', '#dfe3d6', bust(0, 24, 1.05, { coat: '#8a7a5e', hair: '#5a4334', side: 0, hat: flat }), 0],
      ['1923', 'はこだてすいでん', 'コンクリートの はしら', '#bfd9e2', mt('M-22 22V8Q-6 -4 8 6T22 4V22Z', '#8db07c') + mt('M-3.500 -17H3.500L7 22H-7Z', '#d5d8d6') + mt('M0 -17H3.500L7 22H1Z', '#a2a8a9') + box(-12, -12, 24, 3, '#6f7f88') + '<path d="M-22 -12Q-16 -8 -10 -13M10 -13Q16 -8 22 -12" stroke="#4a4240" stroke-width="1.500" fill="none"/>', 1],
    ];
    add('pole-inventors', '320 322', 'すこしずついまのかたちにしたひとたち。1794ねんシャップ、1843から44ねんコーネル、1844ねんモールス、1869ねんギルバート、1887ねんとうきょうでんとう、1910ねんヒューム、1923ねんはこだてすいでん', `
    <clipPath id="${id}"><circle r="19.500"/></clipPath>${bg(322, '#ecdcba')}${rep(4, i => box(0, 2 * i * H, 320, H, '#e4d0a8'))}
    ${pole(16, -6, 340, 13, 17, 0)}
    ${P.map(([y, a, b, c, g], i) => { const m = Y0 + i * H + 23; return `<path d="M16 ${m}H62" stroke="#8d9ca4" stroke-width="3"/><circle cx="16" cy="${m}" r="6" fill="${CH}" stroke="${WHITE}" stroke-width="2"/><g transform="translate(54 ${m})"><circle r="21.500" fill="${WHITE}"/><circle r="19.500" fill="${c}"/><g clip-path="url(#${id})">${g}</g></g>` + T(84, m - 3, y, 16, '#a94f3d', 'start', 700) + T(y.length > 4 ? 167 : 128, m - 3, a, 14, INK, 'start', 700) + T(84, m + 15, b, 13, INK, 'start'); }).join('')}
    `);
  }

  // ---------- にほんに はいって くる ----------
  add('perry-telegraph', '320 256', '1854ねん、ペリーはよこはまででんしんきをうごかしてみせた。うみべのたてものと、やく1キロはなれたいえのあいだに、かりのはしらをならべてせんをはった', `
    ${bg(256, SKY)}${cloud(230, 60, 0.7)}${mt('M0 128V112Q30 96 66 114V128Z', '#a9c3c9')}${mt('M150 150V122Q210 92 262 116T320 104V150Z', '#a9cbaa')}${box(0, 126, 320, 94, '#5f9ab5')}<path d="M8 146h20M36 158h16M6 172h16" stroke="#a9d3e0" stroke-width="2.500" stroke-linecap="round"/>
    ${mt('M0 220V196Q50 180 76 150Q86 132 120 128H320V220Z', '#d9c391')}${mt('M130 128H320V146Q220 138 130 128Z', '#a8bd86')}
    ${mt('M4 122H66L58 137H12Z', '#33383d')}${box(8, 126, 52, 2.5, '#d9c391')}<path d="M18 122V84M35 122V76M52 122V86" stroke="#5a4334" stroke-width="2.200"/>${[[18, 88], [35, 80], [52, 90]].map(([x, y]) => mt(`M${x - 8} ${y}H${x + 8}L${x + 9} ${y + 13}H${x - 9}ZM${x - 9} ${y + 15}H${x + 9}V${y + 28}H${x - 9}Z`, '#f3ead6')).join('')}
    ${sag([[112, 134], [142, 124], [172, 124], [202, 124], [232, 124], [266, 136]], 4, WI, 1.8)}${[142, 172, 202, 232].map(x => wood(x, 118, 172, 4.5) + warm(x, 125, 7, 3)).join('')}
    ${box(84, 136, 48, 34, '#e9dcc0')}${box(84, 136, 48, 5, '#c9b48a')}<path d="M100 141V170M116 141V170" stroke="${WD}" stroke-width="2.500"/>${mt('M76 138L88 120H128L140 138Z', '#5b666c')}${mt('M120 120H128L140 138H128Z', '#454d52')}
    ${box(262, 140, 42, 32, '#e9dcc0')}${box(276, 148, 13, 24, '#8a5f3f')}${mt('M252 144Q262 118 272 114H296Q306 118 314 144Z', '#b99a5c')}${mt('M288 114H296Q306 118 314 144H300Z', '#9a7d45')}${box(270, 111, 28, 5, '#7a5f36')}
    <path d="M108 100H284M108 95V105M284 95V105" stroke="${BLU}" stroke-width="2.500"/>${tg(196, 100, 'やく 1キロ', null, null, 13)}
    ${shadow(150, 212, 80, 4)}${box(120, 194, 40, 4, W3)}${box(124, 198, 4, 14, WD)}${box(152, 198, 4, 14, WD)}${box(130, 187, 22, 7, W2)}<path d="M133 184H148" stroke="${CH}" stroke-width="3" stroke-linecap="round"/>
    ${stand([104, 212], 0.92, { top: '#33456b', coat: '#33456b', bottom: '#5b6478', hair: '#7a5a3c', ex: '<path d="M-8 -30Q-8 -38 1 -38T10 -31L13 -29.500H-8Z" fill="#26324f"/><path d="M-8 -31H10" stroke="#e5b844" stroke-width="2"/><path d="M-3 -9h.1M-3 -4h.1" stroke="#e5b844" stroke-width="2.500" stroke-linecap="round"/>', armN: [[1, -13], [9, -9], [19, -9]] })}
    ${stand([182, 212], 0.92, edo('#5f7f9a', { flip: -1, happy: true, armN: [[1, -13], [6, -17], [9, -23]] }))}${stand([210, 212], 0.92, edo('#7d6a52', { flip: -1, happy: true }))}
    ${B(200, 34, '1854ねん よこはま', INK, 19)}${tg(74, 62, 'うみべの たてもの', 104, 126, 12)}${tg(268, 200, 'かりの はしら', 232, 160, 12)}${tg(290, 84, 'いえ', 284, 124, 12.5)}
    ${cap(256, 220, 'ペリーの でんしんきを うごかす', NAVY, 17)}`);

  {
    const LT = [...'イロハニホヘトチリヌルヲ'], cx = 88, cy = 112;
    add('telegraph-1869', '320 256', '1869ねん12がつ25にち、とうきょうとよこはまでにほんさいしょのでんしんがはじまった。えんばんのもじをはりでさすでんしんきをつかった', `
    ${bg(256, '#eadbc0')}${box(176, 0, 144, 158, WD)}${box(182, 0, 138, 152, SKY)}${mt('M182 152V132Q230 116 270 130T320 124V152Z', '#b5d0b4')}${box(182, 142, 138, 10, '#cdbb99')}
    ${sag([[206, 116], [226, 84], [250, 84], [274, 84], [296, 116]], 4, WI, 2)}${[226, 250, 274].map(x => wood(x, 78, 146, 5) + warm(x, 86, 8, 3) + ins(x, 86, 0.55)).join('')}
    ${[204, 298].map(x => box(x - 15, 120, 30, 25, '#f6ecd6') + box(x - 4, 130, 8, 15, '#5d3d2c') + box(x - 12, 125, 6, 6, '#8fb8cb') + box(x + 6, 125, 6, 6, '#8fb8cb') + mt(`M${x - 20} 122L${x - 12} 108H${x + 12}L${x + 20} 122Z`, '#56616e')).join('')}
    ${box(0, 184, 320, 36, '#8a5f3f')}${box(0, 184, 320, 6, W3)}${shadow(88, 194, 78, 5)}
    ${mt('M22 192L34 172H142L154 192Z', W2)}${box(22, 188, 132, 7, '#5a3826')}${box(66, 160, 44, 18, WD)}
    <circle cx="${cx}" cy="${cy}" r="74" fill="#8a6512"/><circle cx="${cx}" cy="${cy}" r="71" fill="${CH}"/><circle cx="${cx}" cy="${cy}" r="64" fill="#fdf8ea"/><circle cx="${cx}" cy="${cy}" r="39" fill="none" stroke="#c9b48a" stroke-width="1.500"/>
    ${LT.map((c, i) => { const a = i * Math.PI / 6 - Math.PI / 2; return T(n1(cx + 51 * Math.cos(a)), n1(cy + 51 * Math.sin(a) + 5), c, 14, INK, 'middle', 700); }).join('')}
    <path d="M${cx - 9} ${cy + 15.6}L${cx + 17} ${cy - 29.4}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/><path d="M${cx + 21} ${cy - 36.4}L${cx + 11} ${cy - 27}L${cx + 21.5} ${cy - 21}Z" fill="${RED}"/><circle cx="${cx}" cy="${cy}" r="7" fill="#8a6512"/><circle cx="${cx}" cy="${cy}" r="3" fill="${CH}"/>
    ${B(248, 32, '1869ねん', '#a94f3d', 20)}${B(248, 54, '12がつ 25にち', INK, 15)}
    ${tg(206, 168, 'とうきょう', 206, 140, 12)}${tg(286, 168, 'よこはま', 296, 140, 12)}${tg(98, 20, 'もじを はりで さす', 98, 95, 12.5)}
    ${cap(256, 220, 'にほん さいしょの でんしん', NAVY, 18)}`);
  }

  add('tokyo-dento-1887', '320 260', '1887ねん、とうきょうでんとうがはつでんしょをつくり、はしらのうえのせんででんきをくばりはじめた。210ボルト', `
    <linearGradient id="tokyo-dento-1887-s" x2="0" y2="1"><stop stop-color="#48587f"/><stop offset="1" stop-color="#c79a86"/></linearGradient><radialGradient id="tokyo-dento-1887-g"><stop stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient><rect width="320" height="260" fill="url(#tokyo-dento-1887-s)"/>
    ${mt('M0 206V166L20 154L40 166V158L64 144L88 158H120V166L144 152L170 166H200V206Z', '#5d5f7c')}
    ${box(0, 202, 320, 24, '#8d8170')}${box(0, 202, 320, 4, '#a89a86')}
    <path d="M50 58C40 46 60 40 50 28S66 12 84 14" stroke="#aab0c0" stroke-width="12" stroke-linecap="round" fill="none" opacity=".75"/>
    ${box(42, 62, 17, 74, '#b5705a')}${box(53, 62, 6, 74, '#7f4335')}${box(39, 60, 23, 6, '#c98a6e')}
    ${box(6, 132, 90, 76, '#b5705a')}${box(78, 132, 18, 76, '#93543f')}${mt('M0 134L14 114H86L100 134Z', '#56616e')}${[16, 38, 60].map(x => mt(`M${x} 168V152Q${x + 7} 143 ${x + 14} 152V168Z`, '#f2cf76')).join('')}${box(38, 178, 16, 30, '#5d3d2c')}
    ${sag([[90, 140], [130, 98], [188, 98], [240, 146]], 7, '#2a2f45', 2)}${sag([[90, 146], [140, 98], [198, 98], [240, 152]], 7, '#2a2f45', 2)}${[135, 193].map(x => wood(x, 84, 212, 8) + warm(x, 98, 14, 4) + ins(x - 8, 98, 0.75) + ins(x + 8, 98, 0.75)).join('')}
    ${mt('M212 140L230 112H320V140Z', '#434c58')}${box(222, 140, 98, 70, '#7d5a41')}${box(228, 146, 92, 58, '#e9b96a')}${box(222, 204, 98, 6, '#5d3d2c')}
    <circle cx="276" cy="164" r="46" fill="url(#tokyo-dento-1887-g)"/><path d="M276 146V154" stroke="#3a3040" stroke-width="2"/>${mt('M264 160Q266 153 276 153T288 160Z', '#4f7380')}<circle cx="276" cy="164" r="6.500" fill="#fffbe6"/>
    ${stand([248, 206], 0.8, edo('#6f5a86', { ex: '', head: -10, hair: '#2f2b2a', happy: true, armN: [[1, -13], [5, -8], [8, -4]] }))}${stand([304, 206], 0.8, edo('#a9573a', { ex: BUN, flip: -1, head: -10, happy: true, armN: [[1, -13], [5, -8], [8, -4]] }))}
    ${B(202, 36, '1887ねん', WHITE, 22)}${B(202, 62, '210ボルト', GOLD, 18)}${tg(58, 217, 'はつでんしょ', null, null, 12)}${tg(276, 216, 'でんとう', 276, 167, 12)}
    ${cap(260, 228, 'はしらの せんで でんきを くばる', NAVY, 16)}`);

  add('pole-ad-1890', '320 256', '1890ねん5がつ28にち、にほんではじめてでんちゅうにこうこくをだすきょかがおりた', `
    ${bg(256, '#f0dfc0')}${cloud(270, 116, 0.7, '#faf0dc')}
    ${mt('M0 202V96H56V202Z', '#8a6449')}${mt('M0 100V74H46L68 100Z', '#56616e')}${box(0, 112, 46, 34, '#f6ecd6')}<path d="M12 112V146M24 112V146M36 112V146M0 129H46" stroke="${W2}" stroke-width="2"/>${box(0, 152, 56, 14, '#3f5a70')}${box(8, 166, 38, 36, '#6b4a33')}
    ${mt('M176 202V152H320V202Z', '#a07a58')}${mt('M164 156L184 132H320V156Z', '#5b666c')}${rep(5, i => box(188 + i * 28, 164, 20, 32, '#f6ecd6'))}${box(176, 176, 144, 3, W2)}
    ${GR(198, 58, '#cdb287', '#b09670')}
    ${sag([[-4, 14], [116, 22], [324, 10]], 6, WI, 2.4)}${wood(116, 8, 212, 20)}${warm(116, 24, 30, 6)}${ins(98, 24, 1.1)}${ins(134, 24, 1.1)}
    <rect x="98" y="78" width="38" height="98" rx="3" fill="#7a4a30"/><rect x="101" y="81" width="32" height="92" rx="2" fill="#fbe9b8"/><rect x="101" y="81" width="32" height="8" fill="#c9634e"/><rect x="101" y="165" width="32" height="8" fill="#c9634e"/>
    ${[...'こうこく'].map((c, i) => B(117, 106 + i * 18, c, '#7d3f36', 16)).join('')}
    ${shadow(176, 211, 28, 4)}${shadow(72, 211, 14, 3)}${stand([72, 210], 1.05, edo('#4f6f8c', { ex: '', hat: 1, hc: '#4a4038', armN: POINT }))}${stand([168, 210], 1.05, edo('#a9573a', { ex: BUN, flip: -1, head: -8, happy: true }))}${stand([196, 210], 0.72, edo('#d9a04a', { ex: '', flip: -1, head: -12, happy: true, armN: POINT }))}
    ${B(230, 50, '1890ねん', '#a94f3d', 22)}${B(230, 74, '5がつ 28にち', INK, 16)}
    ${cap(256, 218, 'はじめての でんちゅうの こうこく', NAVY, 17)}`);

  // ---------- きから コンクリートへ ----------
  add('hume-spin', '320 256', '1910ねん、オーストラリアのヒュームが、かたをまわしてコンクリートをそとがわにおしつけてかためるほうほうをはつめいした', `
    ${bg(256, '#dfe0d2')}${rep(4, i => box(10 + i * 100, 0, 9, 196, '#c9cbb9'))}${box(200, 88, 54, 44, '#bcd7df')}${box(225, 88, 3, 44, '#f2f2e6')}${box(0, 192, 320, 64, '#a8977c')}${box(0, 192, 320, 4, '#84755d')}
    ${shadow(116, 208, 84, 6)}${mt('M44 206L58 178H86L96 206ZM136 206L146 178H174L188 206Z', '#5b666c')}
    <circle cx="116" cy="112" r="78" fill="#33505c"/><circle cx="116" cy="112" r="74" fill="#5f8595"/><path d="M116 38A74 74 0 0 0 42 112" stroke="#9fc0cc" stroke-width="4" fill="none" transform="translate(4 4) scale(.965)"/><circle cx="116" cy="112" r="65" fill="#c3c7c5"/><path d="M181 112A65 65 0 0 1 51 112A65 58 0 0 0 181 112Z" fill="#a2a8a9"/><circle cx="116" cy="112" r="35" fill="#3b4348"/><path d="${rep(18, i => { const a = i * 0.349 + 0.15, r = i % 2 ? 58 : 47; return `M${n1(116 + r * Math.cos(a))} ${n1(112 + r * Math.sin(a))}h.1`; })}" stroke="#8d9496" stroke-width="5" stroke-linecap="round"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = (a - 90) * Math.PI / 180; return arrow(n1(116 + 59 * Math.cos(t)), n1(112 + 59 * Math.sin(t)), a, 21, ORG, 6.5); }).join('')}
    ${[[72, 184], [160, 184]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#454d52"/><circle cx="${x}" cy="${y}" r="10" fill="#8d9ca4"/><circle cx="${x}" cy="${y}" r="3.500" fill="#454d52"/>`).join('')}
    <path d="M56 38A95 95 0 0 1 172 36" stroke="${RED}" stroke-width="6" fill="none"/>${mt('M166 25L187 47L160 47Z', RED)}
    ${B(116, 117, 'まわす', WHITE, 15)}
    ${shadow(226, 209, 16, 3)}${stand([228, 208], 1.2, { flip: -1, top: '#8a7a5e', coat: '#8a7a5e', bottom: '#5a5044', hair: '#5a4334', armN: POINT, ex: '<path d="M-8 -30Q-9 -37 1 -37T10 -31L14 -29.500H-8Z" fill="#6b5f4a"/>' })}
    ${B(256, 38, '1910ねん', '#a94f3d', 20)}${B(256, 62, 'ヒューム', INK, 17)}${tg(272, 126, 'コンクリート', 172, 122, 12)}${tg(268, 95, 'かた', 186, 97, 13)}
    ${cap(256, 220, 'まわすと そとがわに おしつけられる', NAVY, 16)}`);

  add('hakodate-pole', '320 262', '1923ねん、はこだてにたてられたしかくいコンクリートのでんちゅう。いまものこっていて、にほんでいちばんふるいコンクリートのでんちゅうとされる。かじがおおかったのでコンクリートでつくった', `
    ${bg(262, SKY)}${cloud(34, 66, 0.7)}${mt('M0 176V150Q50 134 94 112Q120 98 150 108Q200 128 240 148H320V176Z', '#8fb596')}${box(0, 164, 320, 30, '#6fa3bb')}<path d="M10 176h18M40 184h16M286 178h18" stroke="#b9dbe6" stroke-width="2.500" stroke-linecap="round"/>
    ${house(24, 202, 0.62, '#6a8f9c', '#4f7380')}${house(152, 202, 0.62)}${GR(198, 64, '#cdbb99')}
    ${sag([[-4, 40], [88, 46], [324, 54]], 1, WI, 2.200)}
    ${shadow(90, 218, 38, 5)}${mt('M78 18L88 14L99 18L88 21Z', '#e3e5e2')}${mt('M78 18H90L94 220H64Z', '#d0d4d2')}${mt('M90 18H99L114 214L94 220Z', '#959b9d')}${box(52, 40, 74, 6, '#8d9ca4')}${box(52, 44, 74, 2.5, '#6f7f88')}${ins(60, 40, 1)}${ins(118, 40, 1)}
    <circle cx="244" cy="130" r="52" fill="${WHITE}"/><clipPath id="hakodate-pole-c"><circle cx="244" cy="130" r="48"/></clipPath><g clip-path="url(#hakodate-pole-c)">${box(190, 76, 110, 110, '#5a4a62')}${mt('M190 168Q196 120 214 134Q216 102 236 118Q240 84 256 112Q272 96 276 128Q294 122 300 168Z', '#e8834a')}${mt('M202 168Q208 138 222 148Q226 124 240 136Q248 112 258 134Q270 126 274 148Q286 144 290 168Z', '#f6c35a')}${[216, 246, 276].map(x => box(x - 11, 150, 22, 18, '#4a3630') + mt(`M${x - 16} 152L${x - 9} 140H${x + 9}L${x + 16} 152Z`, '#33282a')).join('')}${box(190, 166, 110, 20, '#3f3438')}</g>
    ${B(238, 32, '1923ねん はこだて', '#a94f3d', 17)}${tg(248, 71, 'かじが おおい まち', null, null, 12)}${tg(38, 130, 'しかくい', 79, 130, 12.5)}${B(230, 210, 'だから コンクリート', INK, 14)}
    ${band2(262, 220, 'いまも のこって いる', 'にほんで いちばん ふるい コンクリートの はしら', NAVY, 15).replace('y="241"', 'y="238"').replace('y="260"', 'y="255"').replace('font-size:13.5px', 'font-size:12.5px')}`);

  {
    const stump = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 -14V-2Q-15 1 -17 3H17Q15 1 11 -2V-14Z" fill="${W2}"/><path d="M-11 -14V-2Q-15 1 -17 3H-3V-14Z" fill="${WD}"/><ellipse cy="-14" rx="11" ry="4" fill="#e3c194"/><ellipse cy="-14" rx="6" ry="2" fill="none" stroke="${W3}" stroke-width="1.200"/></g>`;
    add('wood-to-concrete', '320 246', 'むかしのでんちゅうはきでできていた。1952ねん、もりのきがたりなくなったことから、コンクリートのはしらへのきりかえがすすめられた', `
    ${bg(246, SKY)}${mt('M0 200V136Q50 104 118 132T200 176V200Z', '#c9b98e')}${mt('M196 200V174Q250 150 320 160V200Z', '#a9cbaa')}${GR(192, 54, '#c4b088', '#a9926a')}
    ${[[100, 146, 0.62], [16, 146, 0.6], [94, 182, 0.95], [148, 192, 1]].map(a => stump(...a)).join('')}${tree(30, 128, 0.5)}
    ${mt('M6 196h34v9H6z', WD)}<circle cx="40" cy="200.500" r="4.500" fill="#e3c194"/>${mt('M10 187h30v9H10z', W2)}<circle cx="40" cy="191.500" r="4.500" fill="#e3c194"/>
    ${sag([[-6, 46], [62, 40], [262, 40], [326, 46]], 12, WI, 2.2)}${wood(62, 26, 208, 13)}${warm(62, 40, 24, 5)}${ins(46, 40, 0.95)}${ins(78, 40, 0.95)}${pole(262, 26, 208, 12, 18)}${arm(262, 40, 24, 5)}${ins(246, 40, 0.95)}${ins(278, 40, 0.95)}
    ${B(162, 96, '1952ねん', '#a94f3d', 21)}${arrow(206, 116, 90, 72, ORG, 12)}${tg(170, 150, 'きが たりない', 101, 169, 12.5)}
    ${box(0, 212, 160, 34, '#8a5a3c')}${box(160, 212, 160, 34, NAVY)}${B(80, 235, 'きの はしら', WHITE, 17)}${B(240, 235, 'コンクリート', WHITE, 17)}`);
  }

  // ---------- つちに うめる ----------
  add('pole-underground', '320 256', 'にほんは、せんそうのあとにやすくてはやいでんちゅうででんきをひろげた。1986ねんから、せんをつちにうめるけいかくがはじまった', `
    ${box(0, 0, 159, 214, '#eadfc8')}${box(161, 0, 159, 214, SKY)}${box(0, 142, 159, 72, SOIL)}${box(161, 142, 159, 72, SOIL)}${box(0, 138, 159, 9, '#c9b48a')}${mt('M161 138V92H190V74H222V138ZM262 138V84H296V66H320V138Z', '#b4ccd5')}
    ${house(38, 139, 0.72, '#8a7a6a', '#6b5d50')}${house(124, 139, 0.72, '#7a8a8c', '#5d6c6e')}
    ${sag([[0, 66], [16, 62], [80, 62], [144, 62], [159, 66]], 7, WI, 2.2)}${[16, 80, 144].map(x => wood(x, 52, 160, 6, 0) + warm(x, 62, 10, 3.5) + ins(x, 62, 0.7)).join('')}
    ${box(161, 136, 159, 12, '#8f9594')}${box(161, 136, 159, 4, '#d6ccb6')}${tree(190, 138, 1)}${tree(296, 138, 1)}
    <rect x="232" y="118" width="26" height="19" rx="2" fill="#7fa08c"/><rect x="250" y="118" width="8" height="19" fill="#5f8270"/><path d="M236 124h10M236 128h10" stroke="#5f8270" stroke-width="1.500"/><path d="M244 137V174" stroke="#454d52" stroke-width="6"/>
    ${[[172, HV], [186, LV], [200, CM]].map(([y, c]) => box(161, y - 5, 159, 10, '#5d666c') + box(161, y - 5, 159, 2.5, '#a2acb1') + `<path d="M161 ${y + 1}H320" stroke="${c}" stroke-width="3"/>`).join('')}
    ${shadow(222, 139, 9, 1.5)}${stand([216, 138], 0.6, { ...KID, happy: true, armN: [[0, -13], [3, -7], [6, -2]] })}
    ${box(159, 0, 3, 214, WHITE)}${B(80, 30, 'でんちゅうで', INK, 18)}${B(240, 30, 'つちに うめる', INK, 18)}${tg(80, 178, 'やすくて はやい', null, null, 13)}${tg(276, 160, 'せん', 270, 187, 12)}
    ${box(0, 212, 160, 44, '#8a5a3c')}${box(160, 212, 160, 44, NAVY)}${B(80, 230, 'せんそうの あとに', WHITE, 13.5)}${B(80, 248, 'ひろがる', WHITE, 13.5)}${B(240, 230, '1986ねんから', GOLD, 14.5)}${B(240, 248, 'けいかくが はじまる', WHITE, 13.5)}`);

  {
    const X = 112, U = 1.5, G = '#3f8f72';
    const I = [
      x => box(x - 5, -11, 10, 24, '#b98e5a') + mt(`M${x - 6} -11L${x} -21L${x + 6} -11Z`, '#5d6c6e') + `<circle cx="${x}" cy="-5" r="3.600" fill="${WHITE}"/><path d="M${x} -7.500V-5H${x + 2}" stroke="${INK}" stroke-width="1" fill="none"/>`,
      x => `<path d="M${x} -21V-10Q${x - 1} 4 ${x - 9} 13M${x} -10Q${x + 1} 4 ${x + 9} 13M${x - 4.5} 3H${x + 4.5}M${x - 2.5} -6H${x + 2.5}" stroke="#7a5a40" stroke-width="2.400" fill="none"/>`,
      x => box(x - 11, -8, 8, 21, '#6f9ab0') + box(x - 2, -20, 7, 33, '#4f7f99') + box(x + 6, -12, 7, 25, '#86adbf'),
      x => `<path d="M${x} -21V-8L${x - 8} 13M${x} -8L${x + 8} 13M${x - 5} 4H${x + 5}" stroke="#d2583f" stroke-width="2.400" fill="none"/>` + box(x - 4, -7, 8, 4, WHITE),
      x => mt(`M${x - 12} 13L${x - 9} 4H${x + 9}L${x + 12} 13Z`, '#9aa0a0') + box(x - 7, -5, 14, 9, WHITE) + mt(`M${x - 11} -3L${x - 5} -10H${x + 5}L${x + 11} -3Z`, '#4f8a7c') + mt(`M${x - 7} -11L${x} -19L${x + 7} -11Z`, '#4f8a7c'),
    ];
    const R = [['ロンドン', 100], ['パリ', 100], ['ホンコン', 100], ['とうきょう23く', 8], ['おおさかし', 6]];
    add('pole-underground-rate', '320 270', 'でんちゅうをなくしたわりあい。ロンドン、パリ、ホンコンは100パーセント。とうきょう23くは8パーセント、おおさかしは6パーセント。かぞえかたはちがう', `
    ${bg(270, '#dbe8e4')}${B(160, 25, 'でんちゅうを なくした わりあい', INK, 16.5)}
    ${R.map(([s, v], i) => { const y = 60 + i * 38; return box(0, y - 19, 320, 38, i % 2 ? '#d0e0db' : '#e4efea') + (i === 3 ? T(8, y - 2, 'とうきょう', 12, INK, 'start', 700) + T(20, y + 13, '23く', 12, INK, 'start', 700) : T(8, y + 5, s, 13, INK, 'start', 700)) + `<g transform="translate(0 ${y + 3})">${I[i](94)}</g>` + box(X, y - 9, 100 * U, 18, '#b3b7ae') + box(X, y - 9, v * U, 18, v > 50 ? G : ORG) + box(X, y - 9, v * U, 4, '#fff').replace('/>', ' opacity=".25"/>') + `<path d="${rep(9, k => `M${X + (k + 1) * 15} ${y + 5}v4`)}" stroke="#fff" stroke-width="1" opacity=".7"/>` + B(290, y + 6, v, v > 50 ? '#2f6f58' : RED, 18); }).join('')}
    ${band2(270, 230, '100の うち いくつ', 'くにに よって かぞえかたは ちがう', NAVY, 15).replace('y="251"', 'y="247"').replace('y="270"', 'y="264"')}`);
  }

  // ---------- まちで みて みよう ----------
  {
    const flat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-20, -84, 40, 84, '#e6d6b8') + box(9, -84, 11, 84, '#cdb994') + box(-23, -88, 46, 6, '#8d9ca4')}${[0, 1, 2].map(r => box(-14, -76 + r * 19, 9, 11, '#8fb8cb') + box(-2, -76 + r * 19, 9, 11, '#8fb8cb')).join('')}${box(-14, -17, 20, 17, '#4f7380')}</g>`;
    add('pole-look-street', '320 256', 'でんちゅうのあるとおりと、でんちゅうのないとおりをくらべる。どちらにでんちゅうがおおいかよそうしてからあるく', `
    ${bg(256, SKY)}${cloud(236, 74, 0.8)}
    ${house(34, 166, 0.78)}${house(112, 166, 0.78, '#6a8f9c', '#4f7380')}${flat(188, 166, 0.72)}${flat(292, 166, 0.72)}
    ${box(0, 164, 320, 54, '#8f9594')}${box(0, 164, 320, 10, '#d6ccb6')}${box(0, 172, 320, 2.5, '#b8ae98')}<path d="M8 189H150M172 189H314" stroke="#e8e6dc" stroke-width="3" stroke-dasharray="16 11"/>
    ${[0, 5, 11].map((d, i) => sag([[0, 68 + d], [20, 62 + d], [76, 62 + d], [134, 62 + d], [159, 68 + d]], 6 + i, [HV, HV, LV][i], 1.8)).join('')}${[20, 76, 134].map((x, i) => pole(x, 52, 172, 6, 8.5, 0) + arm(x, 63, 12, 3) + ins(x - 8, 63, 0.6) + ins(x + 8, 63, 0.6) + (i === 1 ? can(x + 9, 78, 13, 19) : '')).join('')}
    ${tree(216, 174, 1.05)}${tree(264, 174, 1.05)}
    ${box(159, 0, 3, 218, WHITE)}${tg(80, 26, 'ある とおり', null, null, 15)}${tg(240, 26, 'ない とおり', null, null, 15)}${T(240, 58, 'そらが ひろい', 13, '#2f6594', 'middle', 700)}
    ${box(0, 204, 320, 14, '#d6ccb6')}${box(0, 204, 320, 2.5, '#b8ae98')}${box(159, 204, 3, 14, WHITE)}${shadow(160, 215, 34, 3)}${stand([142, 214], 0.95, { ...BOYU, flip: -1, armN: POINT })}${stand([178, 214], 0.95, { ...KIDU, armN: POINT })}
    ${cap(256, 218, 'どっちの みちが おおい？', NAVY, 19)}`);
  }

  add('pole-look-ad', '320 256', 'でんちゅうにまいてあるこうこくをさがす。みちのはしから、みるだけ', `
    ${bg(256, '#e2ecdf')}${cloud(60, 88, 0.7)}${city(190, '#c3d6cf')}${house(128, 192, 0.95, '#6a8f9c', '#4f7380')}
    ${mt('M0 190H320V218H0Z', '#d6ccb6')}${box(0, 186, 320, 6, '#b8ae98')}${rep(7, i => box(i * 52 - 10, 192, 2, 26, '#c2b79f'))}
    ${pole(232, -4, 210, 30, 36)}<path d="M247 -4Q280 24 324 30" stroke="${HV}" stroke-width="2.500" fill="none"/>
    ${mt('M215 86Q232 92 249 86L250 164Q232 170 214 164Z', '#f6d873')}${mt('M241 88.500L249 86L250 164L242 167Z', '#d9b44a')}${mt('M215 86Q232 92 249 86V94Q232 100 215 94Z', '#4f9a6b')}
    <g transform="translate(231 112)">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-6" r="4.800" fill="#d9503f" transform="rotate(${a})"/>`).join('')}<circle r="3.800" fill="${WHITE}"/></g>${B(231, 141, 'はな', INK, 12.5)}<path d="M222 151H236" stroke="${INK}" stroke-width="3"/>${mt('M235 145.500L243 151L235 156.500Z', INK)}
    ${shadow(70, 213, 36, 4)}${stand([48, 212], 1.45, man({ top: '#5f9f7f', armN: [[1, -13], [2, -6], [3, 0]] }))}${stand([88, 212], 1, { ...KID, head: -8, armN: POINT, happy: true })}
    ${dash('M108 174L206 138', INK, 2)}
    ${B(108, 40, 'こうこくを さがす', INK, 20)}${tg(284, 126, 'こうこく', 245, 126, 13)}
    ${cap(256, 218, 'みちの はしから みるだけ', NAVY, 18)}`);

  // ---------- じしょ ----------
  add('pw-dict', '320 252', 'じしょで「でんちゅう」をひくと「くうちゅうにはったでんせんをささえるためのはしら。でんしんばしら」とある。おなじものとしてあつかわれている', `
    ${bg(252, '#cfa577')}<path d="M0 34H320M0 96H320M0 158H320" stroke="#bd9066" stroke-width="2"/>${shadow(160, 206, 150, 8)}
    ${mt('M8 36Q8 30 14 30H306Q312 30 312 36V200Q312 206 306 206H14Q8 206 8 200Z', '#a94f3d')}
    ${mt('M16 40Q90 26 160 42V200Q90 184 16 198Z', '#e9dcc0')}${mt('M304 40Q230 26 160 42V200Q230 184 304 198Z', '#e9dcc0')}${mt('M18 34Q92 22 160 38V194Q92 178 18 192Z', '#fdf8ea')}${mt('M302 34Q228 22 160 38V194Q228 178 302 192Z', '#f7efda')}${mt('M160 38V194Q150 190 140 187V33Q150 35 160 38Z', '#e6dac0')}
    ${B(82, 52, 'でんちゅう', '#a94f3d', 18)}${T(28, 76, 'くうちゅうに', 13, '', 'start')}${T(28, 96, 'はった でんせんを', 13, '', 'start')}${T(28, 116, 'ささえる ための', 13, '', 'start')}${T(28, 136, 'はしら。', 13, '', 'start')}
    <rect x="25" y="146" width="108" height="25" rx="4" fill="${GOLD}"/>${B(79, 163.5, 'でんしんばしら', INK, 14)}
    ${mt('M172 48Q230 36 292 46V178Q230 170 172 180Z', SKY)}${mt('M172 162Q230 152 292 160V178Q230 170 172 180Z', '#b9c79a')}${sag([[172, 74], [205, 72], [259, 72], [292, 74]], 6, HV, 2)}${pole(205, 58, 168, 6, 9, 0)}${arm(205, 74, 14, 3.5)}${ins(196, 74, 0.65)}${ins(214, 74, 0.65)}${pole(259, 58, 166, 6, 9, 0)}${arm(259, 74, 14, 3.5)}${ins(250, 74, 0.65)}${ins(268, 74, 0.65)}
    ${mt('M150 40H160V214L155 208L150 214Z', '#4f7fa8')}
    ${cap(252, 216, 'おなじ ものの べつの よびかた', NAVY, 17)}`);
})();
