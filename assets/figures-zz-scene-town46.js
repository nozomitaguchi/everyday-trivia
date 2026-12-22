// 場面の図：まちのなか その46（クレーンの おろしかた・ビルの れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, tree, drop, arrow, bg, add } = window.AHA_SCENE;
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
  const S = (x, y, s, z = 14, c = INK) => T(x, y, s, z, c, 'start', 700);
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const down = (x, y, l, w = 8) => arrow(x, y, 180, l, '#f0a04a', w);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);
  const frame = (xs, ys, yb, w = 9, dx = 24, dy = -14) => {
    const col = (o, p, c, d) => xs.map(x => box(x + o - w / 2, ys[0] + p, w, yb - ys[0], c) + box(n1(x + o + w * 0.18), ys[0] + p, n1(w * 0.32), yb - ys[0], d)).join('');
    const bm = (o, p, c, d) => ys.map(y => box(xs[0] + o - w / 2, y + p - 4, xs[xs.length - 1] - xs[0] + w, 8, c) + box(xs[0] + o - w / 2, y + p + 1, xs[xs.length - 1] - xs[0] + w, 3, d)).join('');
    return (dx ? col(dx, dy, '#a9b7bd', '#93a3aa') + bm(dx, dy, '#a9b7bd', '#93a3aa') + `<path d="${xs.map(x => ys.map(y => `M${x} ${y}l${dx} ${dy}`).join('')).join('')}" stroke="#8d9ca4" stroke-width="5"/>` : '') + bm(0, 0, '#6f838d', '#566a74') + col(0, 0, '#8496a0', '#5d6c75');
  };
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  // さぎょうの ひと（ヘルメットと ハーネス）
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a', har: 1 }, WG = { ...WK, top: '#7fae8c' };
  const brick = (id, c = '#b8604c', d = '#d9a08c') => `<defs><pattern id="${id}" width="20" height="14" patternUnits="userSpaceOnUse">${box(0, 0, 20, 14, c)}<path d="M0 .7H20M0 7.700H20M4 0V7M14 7V14" stroke="${d}" stroke-width="1.200"/></pattern></defs>`;
  // はしら（マスト）。x が まんなか、a から b まで
  const YEL = ['#e8b93c', '#c0932c', '#f6d77c'], BLC = ['#5f97c4', '#41749c', '#a5c9e2'], GRC = ['#6fae7d', '#4b8560', '#b0d8b8'];
  const mast = (x, a, b, w = 14, c = YEL) => { const k = Math.max(1, Math.round((b - a) / w)), h = (b - a) / k; return op(box(n1(x - w / 2), a, w, n1(b - a), c[1]), 0.3) + `<path d="${rep(k, i => `M${n1(x - w / 2)} ${n1(a + i * h)}H${n1(x + w / 2)}L${n1(x - w / 2)} ${n1(a + i * h + h)}`)}" stroke="${c[1]}" stroke-width="${n1(w * 0.13)}" fill="none"/><path d="M${n1(x - w / 2)} ${a}V${n1(b)}M${n1(x + w / 2)} ${a}V${n1(b)}" stroke="${c[0]}" stroke-width="${n1(w * 0.2)}"/>`; };
  // うで。(0,0) から みぎへ l。st なら さきから だいだい・しろを 7つに
  const jib = (l, h, c, st) => { const u = l / 7; if (!st) return `<path d="M0 ${-h}H${l}M${l} 0H0${rep(7, i => `L${n1(i * u + u / 2)} ${-h}L${n1(i * u + u)} 0`)}" stroke="${c[0]}" stroke-width="${n1(h * 0.3)}" fill="none"/>`; return rep(7, i => { const x = i * u, k = st ? (i % 2 ? '#fdfaf0' : '#e8692f') : c[0]; return `<path d="M${n1(x)} ${-h}H${n1(x + u)}M${n1(x)} 0H${n1(x + u)}M${n1(x)} 0L${n1(x + u / 2)} ${-h}L${n1(x + u)} 0" stroke="${k}" stroke-width="${n1(h * 0.3)}" fill="none"/>`; }); };
  // クレーンの からだ。(x, y) は マストの うえの はし。a は うでの かたむき、l は うでの ながさ、k は ロープ
  const crane = (x, y, s, { f = 1, a = 12, l = 110, k = 40, c = YEL, st = 0, load = '', arm = 1, top = 1 } = {}) => {
    const q = a * Math.PI / 180, X = n1(8 + l * Math.cos(q)), Y = n1(-10 - l * Math.sin(q));
    return `<g transform="translate(${x} ${y}) scale(${n1(s * f * 100) / 100} ${s})">${top ? `<path d="M-11 -8L-4 -36L5 -8" stroke="${c[1]}" stroke-width="3.500" fill="none" stroke-linejoin="round"/><path d="M-4 -36L-28 -10${arm ? `M-4 -36L${X} ${Y - 5}` : ''}" stroke="#4f5d65" stroke-width="1.300" fill="none"/>` : ''}${arm ? `<g transform="translate(8 -10) rotate(${-a})">${jib(l, 7, c, st)}</g><path d="M${X} ${Y}v${k}" stroke="#4f5d65" stroke-width="1.500"/><path d="M${X} ${Y + k}h.1" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/>${load ? `<g transform="translate(${X} ${Y + k})">${load}</g>` : ''}` : ''}${box(-34, -12, 30, 6, c[1])}${box(-37, -14, 14, 15, '#6f7f88')}${box(-37, -14, 14, 4, '#9aa8af')}<rect x="-10" y="-22" width="21" height="18" rx="3" fill="${c[0]}"/>${box(-10, -8, 21, 4, c[1])}<rect x="1" y="-19" width="8" height="8" rx="1" fill="#dff1f5"/>${box(-11, -4, 22, 4, '#5d6c75')}</g>`;
  };
  // つりあげた てっこつ
  const steel = (w, c = '#6f838d', d = '#4f626c') => `<path d="M${-w / 2 + 6} 14L0 2L${w / 2 - 6} 14" stroke="#4f5d65" stroke-width="1.500" fill="none"/>` + box(-w / 2, 14, w, 10, c) + box(-w / 2, 17, w, 4, d);
  const ORG = '#e8742f', PUR = ['#c58aad', '#94597e', '#ebc6da'], SKY = '#d5e6ea';
  const CARRY = [[1, -13], [8, -8], [12, -8]], LOOK = { head: -14 };

  // ---------- まごは ひとの てで ----------
  add('bl-down-3', '320 262', 'まごはひとがはこべるおおきさにぶんかいして、ひとのてでエレベーターにのせておろす', `
    ${bg(262, '#efe5d2')}${box(0, 0, 320, 14, '#a9aea6')}${box(0, 11, 320, 3, '#8a9088')}
    ${box(18, 34, 88, 44, WHITE)}${box(22, 38, 80, 36, '#c5dfe8')}${mt('M22 74V60H40V66H56V54H74V74ZM84 74V58H102V74Z', '#a5c3cf')}${box(60, 34, 4, 44, WHITE)}
    ${box(0, 160, 206, 56, '#dccfb6')}${rep(3, i => box(16 + i * 64, 172, 44, 28, WHITE) + box(19 + i * 64, 175, 38, 22, '#a9ccd9'))}
    ${box(204, 14, 94, 202, '#5d6c75')}${box(204, 14, 6, 202, '#8496a0')}${box(292, 14, 6, 202, '#4a5860')}${box(298, 14, 22, 202, '#e2d5bb')}
    <path d="M246 14V54M256 14V54" stroke="#20262c" stroke-width="2.500"/><rect x="212" y="50" width="78" height="104" rx="4" fill="#e09d62"/>${box(218, 58, 66, 90, '#fff3d6')}${box(218, 142, 66, 6, '#b98f62')}
    ${at(234, 141, -84, 1, jib(68, 10, GRC))}${at(248, 141, -80, 1, jib(58, 10, GRC))}<rect x="256" y="116" width="25" height="26" rx="3" fill="${GRC[0]}"/><rect x="265" y="120" width="12" height="10" rx="1" fill="#dff1f5"/>${box(256, 137, 25, 5, GRC[1])}
    ${box(0, 150, 206, 10, '#b9b3a2')}${box(0, 150, 206, 3, '#d9d4c5')}
    ${shadow(46, 151, 18, 3)}${shadow(146, 151, 18, 3)}${stand([44, 150], 1.25, { ...WK, armN: CARRY })}${at(58, 121, 0, 1, jib(80, 11, GRC))}${stand([148, 150], 1.25, { ...WG, armN: [[0, -13], [-6, -8], [-11, -8]] })}
    ${arrow(202, 100, 90, 22, ORG, 8)}${arrow(251, 210, 180, 40, '#f0a04a', 11)}
    ${tg(98, 70, 'まごの ぶひん', 98, 114, 12.5)}${tg(251, 32, 'エレベーター', 251, 54, 13)}
    ${band2(262, 212, 'さいごは ひとの てで はこぶ', 'はこべる おおきさに ばらして おろす', NAVY, 17)}`);

  // ---------- スカイツリー ----------
  {
    const dk = (x, w, y) => mt(`M${x} ${y}H${x + w}L${x + w - 12} ${y + 24}H${x + 12}Z`, '#9fb1ba') + box(x, y, w, 6, '#e2e8e8') + `<path d="M${x + 10} ${y + 12}H${x + w - 10}" stroke="#6f94a8" stroke-width="6" stroke-dasharray="9 3"/>`;
    const c4 = (x, y, s, c, f = 1) => mast(x, n1(y - 34 * s), y, n1(13 * s), c) + crane(x, n1(y - 34 * s), s, { f, a: 52, l: 74, k: 26, c });
    add('bl-down-skytree', '320 296', 'スカイツリーでは4だいのクレーンが1だいになり、ちいさいクレーンでおおきいクレーンをかいたいするのを3かいくりかえした', `
    ${box(0, 0, 320, 126, '#cfe3ea')}${box(0, 126, 320, 124, '#dcebe6')}${cloud(196, 78, 0.6)}${cloud(20, 118, 0.7)}${cloud(300, 122, 0.8)}
    ${dk(6, 172, 92)}<g id="bl-down-skytree-c">${c4(144, 92, 0.52, YEL)}</g>${['translate(-36 0)', 'translate(216 0) scale(-1 1)', 'translate(180 0) scale(-1 1)'].map(t => `<use href="#bl-down-skytree-c" transform="${t}"/>`).join('')}${arrow(212, 84, 90, 22, ORG, 9)}${dk(220, 94, 92)}<use href="#bl-down-skytree-c" transform="translate(114 0)"/>
    ${tg(90, 110, '4だい', null, null, 13)}${tg(267, 110, '1だい', null, null, 13)}${tg(160, 16, 'だい1てんぼうだいの うえ', null, null, 12)}
    ${box(0, 124, 320, 4, WHITE)}${box(0, 228, 320, 24, '#9fb1ba')}${box(0, 228, 320, 5, '#e2e8e8')}
    ${c4(34, 228, 0.76, YEL)}${c4(112, 228, 0.6, BLC)}${c4(178, 228, 0.46, GRC)}${c4(232, 228, 0.34, PUR)}
    ${[82, 153, 212].map((x, i) => arrow(x, 211, 90, 11, ORG, 6) + B(x - 7, 242, '①②③'[i], INK, 13)).join('')}${arrow(263, 211, 90, 10, ORG, 6)}
    ${stand([284, 228], 0.8, { ...WK, armN: CARRY })}${at(289, 207, 0, 1, jib(24, 6, PUR))}
    ${tg(196, 146, '3かい くりかえす', null, null, 12.5)}${tg(283, 168, 'ひとの て', null, null, 12)}
    ${band2(296, 246, 'ちいさい クレーンで おおきい のを ばらす', '3かい くりかえして、さいごは ひとの て', NAVY, 14.5)}`);
  }

  // ---------- ぎゃくクライミング ----------
  {
    const RD = ['#d9503f', '#a8382a', '#f0a090'], X = [0, 107, 214];
    const bl = x => box(x + 66, 92, 40, 124, '#7fa0b4') + box(x + 64, 92, 42, 6, '#dfe5e3') + `<path d="M${x + 71} 108${rep(7, i => `M${x + 71} ${108 + i * 15}h34`)}" stroke="#cfe6ef" stroke-width="7" stroke-dasharray="7 4"/>`;
    const cr = (x, y) => crane(x + 44, y, 0.56, { f: -1, a: 8, l: 58, k: 20, st: 1, top: 0 });
    const ft = x => box(x + 32, 210, 24, 7, '#8b9694');
    add('bl-down-reverse', '320 270', 'ぎゃくクライミングは、ほんたいをいちだんおろしてマストを1ぽんはずすのをくりかえし、ちじょうちかくまでおりる', `
    ${bg(270, SKY)}${box(107, 0, 106, 216, '#c9dfe6')}${cloud(24, 128, 0.5)}${cloud(136, 146, 0.5)}${GR(212, 58)}
    ${X.map(bl).join('')}
    ${cr(0, 84)}${mast(44, 84, 212, 10)}${mast(44, 50, 74, 10, RD)}${ft(0)}${arrow(78, 80, 180, 26, ORG, 8)}
    ${cr(107, 84)}${mast(151, 84, 212, 10)}<rect x="146" y="50" width="10" height="23" fill="none" stroke="#a8382a" stroke-width="1.500" stroke-dasharray="3 2.500"/>${at(188, 62, 0, 1, mast(0, -12, 12, 10, RD))}${arrow(179, 62, 90, 14, ORG, 6)}${ft(107)}
    ${cr(214, 178)}${mast(258, 178, 212, 10)}${ft(214)}${arrow(236, 156, 180, 56, ORG, 9)}${stand([228, 214], 0.44, WK)}
    ${[105, 211].map(x => box(x, 0, 4, 270, WHITE)).join('')}
    ${tg(53, 30, '① おろす', null, null, 13)}${tg(160, 30, '② はずす', null, null, 13)}${tg(267, 30, 'くりかえす', null, null, 13)}
    ${tg(28, 160, 'マスト', 42, 140, 12)}
    ${box(0, 216, 105, 54, NAVY)}${box(109, 216, 102, 54, NAVY)}${box(215, 216, 105, 54, TEAL)}
    ${B(52, 239, 'ほんたいを', WHITE, 13)}${B(52, 258, '1だん おろす', GOLD, 13.5)}${B(160, 239, 'マストを', WHITE, 13)}${B(160, 258, '1ぽん はずす', GOLD, 13.5)}${B(267, 239, 'ちじょうの', WHITE, 13)}${B(267, 258, 'ちかくまで', GOLD, 13.5)}`);
  }

  // ---------- かぜが つよい ひ ----------
  add('bl-wind-stop', '320 262', '10ぷんかんのへいきんふうそくがびょうそく10メートルいじょうのつよいかぜのときは、クレーンのさぎょうをとめる', `
    ${bg(262, '#b9ccd4')}${cloud(30, 38, 1.1, '#dbe3e5')}${cloud(296, 78, 0.9, '#dbe3e5')}${city(200, '#a3bac4')}${box(0, 198, 320, 64, '#b3a588')}${box(0, 198, 320, 5, '#9a8c6e')}
    ${mast(78, 100, 200, 16)}${box(62, 194, 32, 8, '#8b9694')}${crane(78, 100, 1, { a: 7, l: 136, k: 18, st: 1 })}
    <path d="M96 128H176q14 0 14 -11t-11 -10q-8 0 -9 8M108 144H232q14 0 14 11t-11 10q-8 0 -9 -8M6 70H40q10 0 10 -8t-8 -7M6 152H52M6 166H38" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M22 200Q24 180 38 164" stroke="#8a6449" stroke-width="4" fill="none"/><path d="M26 168Q30 146 48 148Q66 146 72 158Q62 160 60 166Q46 178 26 168Z" fill="#5f9f7f"/><path d="M32 162Q38 150 52 152" stroke="#8fc09f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${box(262, 116, 4, 86, '#7d8d96')}${[[0, 9, 8], [13, 8, 7.2], [26, 7.2, 6.4], [39, 6.4, 5]].map(([x, a, b], i) => mt(`M${266 + x * 0.95} ${125 - a}L${266 + (x + 13) * 0.95} ${125 - b}V${125 + b}L${266 + x * 0.95} ${125 + a}Z`, i % 2 ? '#fdfaf0' : '#e8692f')).join('')}
    ${shadow(170, 203, 14, 3)}${shadow(204, 203, 14, 3)}${stand([170, 202], 0.92, { ...WK, flip: -1, head: -12, armN: [[0, -13], [-3, -7], [2, -3]] })}${stand([204, 202], 0.92, { ...WG, flip: -1, head: -8, armN: [[0, -13], [3, -7], [6, -3]] })}
    <circle cx="130" cy="184" r="17" fill="${WHITE}"/><circle cx="130" cy="184" r="15" fill="${RED}"/>${box(120, 181, 20, 6, WHITE)}
    ${tg(212, 18, 'びょうそく 10メートル いじょう', null, null, 12.5)}${tg(212, 41, '10ぷんかんの へいきん', null, null, 12)}
    ${cap(262, 214, 'クレーンの さぎょうを とめる', '#8f4334', 18)}`);

  // ---------- こうじようの エレベーター ----------
  add('bl-hoist', '320 264', 'こうじようエレベーターも、たてものがたかくなるのにあわせてレールをつぎたしてのばす', `
    ${bg(264, SKY)}${cloud(36, 78, 0.6)}${cloud(226, 22, 0.6)}${city(212)}${GR(210, 54)}
    ${box(146, 112, 144, 100, '#efe3cc')}${rep(3, i => rep(4, j => box(154 + j * 34, 120 + i * 32, 26, 20, '#8fc0d8') + mt(`M${158 + j * 34} ${140 + i * 32}l8 -20h5l-8 20z`, '#c4e0ea')))}
    ${frame([146, 194, 242, 290], [48, 80, 112], 212, 8, 0, 0)}${[144, 176].map(y => box(142, y - 3, 152, 6, '#a3a69d')).join('')}
    ${rep(4, i => box(106, 64 + i * 40, 38, 4, '#5d6c75'))}
    ${mast(104, 50, 212, 13, ['#7d8d96', '#566a74'])}${mast(104, 12, 38, 13, [RED, '#a8382a'])}${arrow(126, 46, 180, 26, ORG, 8)}
    <rect x="48" y="112" width="49" height="56" rx="3" fill="#d9803a"/>${box(53, 118, 39, 44, '#fff3d6')}${box(48, 162, 49, 6, '#b06425')}${stand([71, 161], 0.76, WK)}${box(53, 142, 39, 3, '#d9803a')}${box(95, 120, 6, 8, '#4f5d65')}${box(95, 152, 6, 8, '#4f5d65')}${arrow(32, 118, 0, 34, ORG, 9)}
    ${stand([168, 76], 0.52, { ...WG, flip: -1 })}${stand([266, 108], 0.52, WK)}
    ${tg(44, 26, 'つぎたす', 100, 26, 13.5)}${tg(42, 58, 'レール', 100, 70, 12.5)}${tg(82, 191, 'こうじよう エレベーター', 72, 165, 11.5)}
    ${band2(264, 214, 'レールを つぎたして のびる', 'たてものが たかく なるのに あわせて', NAVY, 17)}`);

  // ---------- 7とうぶんの しま ----------
  add('bl-crane-stripes', '320 252', 'たかさ60メートルいじょうのタワークレーンのうでは、さきからきあかとしろのじゅんにこうごに7とうぶんにぬる', `
    ${bg(252, '#9fc4d6')}${cloud(150, 36, 0.8, '#d5e6ec')}${cloud(96, 168, 1, '#c3dae3')}${mt('M0 204V178H60V204ZM96 204V182H124V170H150V204ZM190 204V160H222V204ZM252 204V174H280V186H320V204Z', '#83acbf')}
    ${box(0, 186, 74, 22, '#7fa0b4')}${box(0, 184, 78, 6, '#dfe5e3')}${mast(32, 116, 184, 22)}
    <path d="M26 60L298 78" stroke="#4f5d65" stroke-width="2"/>${crane(32, 116, 1.6, { arm: 0 })}
    <g transform="translate(46 104)">${jib(252, 22, YEL, 1)}</g><path d="M290 106V150" stroke="#4f5d65" stroke-width="2"/><circle cx="290" cy="153" r="5" fill="#c9634e"/>
    ${rep(7, i => `<g class="lb"><circle cx="${280 - i * 36}" cy="124" r="10" fill="${i % 2 ? WHITE : '#d95a24'}"/>${T(280 - i * 36, 128.6, i + 1, 13, i % 2 ? INK : '#fff', 'middle', 700)}</g>`)}
    ${tg(286, 46, 'さき', 297, 80, 14)}${tg(172, 160, 'たかさ 60メートル いじょうの クレーン', null, null, 11.5)}
    ${band2(252, 202, 'きあか・しろ・きあか…の 7とうぶん', 'きあかが 4ほん、しろが 3ぼん', NAVY, 16)}`);

  // ---------- とおくから かぞえる ----------
  {
    const bino = '<path d="M7 -27H17M7 -23H17" stroke="#3a3f42" stroke-width="4.200" stroke-linecap="round"/><path d="M17.500 -28.500v3M17.500 -24.500v3" stroke="#8fc0d8" stroke-width="1.500"/><circle cx="9" cy="-21.500" r="2.300" fill="#f3cfae"/>';
    const one = (x, k) => { const t = 194 - k * 17; return `${box(x + 66, t, 82, 194 - t, '#efe3cc')}${rep(k, i => box(x + 62, t + i * 17, 90, 4, '#a3a69d') + (i > 1 ? rep(4, j => box(x + 71 + j * 19, t + 6 + i * 17, 14, 8, '#8fc0d8')) : ''))}${[66, 107, 148].map(u => box(x + u - 3, t, 6, 194 - t, '#8496a0')).join('')}${mast(x + 118, t - 24, t, 11)}${crane(x + 118, t - 24, 0.8, { f: -1, a: 7, l: 122, k: 14, st: 1 })}`; };
    add('bl-look-crane', '320 264', 'とおくからクレーンのうでのしまをかぞえる。きあかが4ほん、しろが3ぼん。なんしゅうかんあとにはクレーンがうえにのぼっている', `
    ${box(0, 0, 160, 214, '#b5d2de')}${box(160, 0, 160, 214, '#c0d9d6')}${cloud(30, 62, 0.5)}${cloud(186, 88, 0.5)}
    ${one(0, 4)}${one(160, 6)}
    ${[0, 160].map(x => box(x, 186, 160, 8, '#8fb583') + box(x, 194, 160, 26, '#cdbb99') + shadow(x + 32, 210, 16, 3)).join('')}
    ${stand([32, 210], 1.25, { ...KID, head: -12, armN: [[1, -13], [8, -15], [9, -21]], ex: bino })}${stand([192, 210], 1.25, { ...KID, top: '#e5b844', head: -14, armN: [[1, -13], [8, -15], [9, -21]], ex: bino })}
    ${arrow(236, 146, 0, 44, ORG, 9)}
    ${box(158, 0, 4, 264, WHITE)}
    ${tg(82, 40, 'きあか 4・しろ 3？', 76, 87, 13)}${tg(240, 18, 'なんしゅうかん あと', null, null, 12.5)}${tg(203, 124, 'のぼった！', null, null, 12)}
    ${box(0, 218, 158, 46, NAVY)}${box(162, 218, 158, 46, TEAL)}${B(79, 238, 'とおくから', WHITE, 15)}${B(79, 256, 'しまを かぞえる', GOLD, 13)}${B(241, 238, 'クレーンは', WHITE, 15)}${B(241, 256, 'うえに のぼって いる', GOLD, 13)}`);
  }
  // むかしの ひとの ぼうし（あたまの まんなか＝(1,-25)）
  const TOP = '<path d="M-6 -31L-7 -47H9L8 -31Z" fill="#3a3a42"/><path d="M-6 -34H8.300V-31H-6Z" fill="#7a6a5a"/><path d="M-11 -31H13" stroke="#3a3a42" stroke-width="3" stroke-linecap="round"/>', BOW = '<path d="M-7 -30Q-7 -40 1 -40T9 -30Z" fill="#4f4438"/><path d="M-11 -30.500H13" stroke="#4f4438" stroke-width="2.800" stroke-linecap="round"/>', STR = '<path d="M-6 -31L-4 -39H6L8 -31Z" fill="#e3c27a"/><path d="M-13 -30.500H15" stroke="#d3ad5e" stroke-width="3" stroke-linecap="round"/>', CAPH = '<path d="M-8 -29Q-8 -37 1 -37T9 -30L14 -29V-27.500H-8Z" fill="#5d5348"/>', MUS = c => `<path d="M5 -21.500Q8 -22.500 10.500 -20.500" stroke="${c}" stroke-width="2.400" stroke-linecap="round" fill="none"/>`, BRD = c => `<path d="M-2 -21Q0 -12 7 -14Q10 -16 9 -20Q6 -22 3 -20Z" fill="${c}"/>`, GLS = '<circle cx="6" cy="-25.500" r="2.800" fill="none" stroke="#3a3833" stroke-width="1"/><path d="M3 -25.500H-3" stroke="#3a3833" stroke-width="1"/>';
  const GENT = { top: '#4a5060', coat: '#3f4552', bottom: '#6b6a68', hair: '#6b4a35', ex: TOP }, LADY = { top: '#8a5f7a', skirt: '#7a5069', long: true, hair: '#5a4334', ex: '<path d="M-9 -31Q1 -40 11 -31Z" fill="#c9a27c"/><path d="M-12 -31H14" stroke="#b08a60" stroke-width="2.500" stroke-linecap="round"/>' };
  // しかくい まどの ならび
  const wins = (x, y, nx, ny, dx, dy, w, h, c = '#8fb8cb') => `<path fill="${c}" d="${rep(ny, j => rep(nx, i => `M${n1(x + i * dx)} ${n1(y + j * dy)}h${w}v${h}h${-w}z`))}"/>`;

  // ---------- ビルを つくった ひとたち ----------
  {
    // むねから うえだけ。かおは つかいまわす
    const face = `<defs><g id="bl-hist-people-f"><circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="M5.800 5Q7 5.800 8 4.600" stroke="${INK}" stroke-width=".9" fill="none"/></g></defs>`;
    const bust = (x, y, { top, coat = top, hair, ex }) => `<g transform="translate(${x} ${y}) scale(1.18)"><path d="M-7 8L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L7 8Z" fill="${coat}"/><g transform="translate(1 -25)"><use href="#bl-hist-people-f"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/></g>${ex}<path d="M1 -13L6 -8L11 -11" stroke="${top === coat ? '#59606f' : top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-12" r="2.400" fill="${SK}"/></g>`;
    const H = 54, R = [
      ['1824ねん', 'アスプディン', ['セメント'], { ...GENT, coat: '#5a4a40', top: '#5a4a40' }, y => at(284, y + 48, 0, 0.9, mt('M-19 -46Q0 -51 19 -46Q23 -22 20 0H-20Q-23 -22 -19 -46Z', '#e3d6bd') + mt('M10 -48L19 -46Q23 -22 20 0H9Q14 -24 10 -48Z', '#c9b896') + box(-14, -32, 25, 16, '#9aa3a3'))],
      ['1856ねん', 'ベッセマー', ['やすい はがね'], { top: '#3f4552', coat: '#343a46', hair: '#8a8178', ex: `<path d="M-4 -18Q1 -10 7 -16" stroke="#8a8178" stroke-width="3" fill="none" stroke-linecap="round"/>` }, y => mt(`M270 ${y + 8}L294 ${y + 5}L302 ${y + 24}Q304 ${y + 46} 284 ${y + 47}Q264 ${y + 46} 266 ${y + 24}Z`, '#6f7f88') + mt(`M288 ${y + 6}L294 ${y + 5}L302 ${y + 24}Q304 ${y + 46} 284 ${y + 47}Q296 ${y + 40} 294 ${y + 24}Z`, '#566a74') + mt(`M271 ${y + 9}q4 -8 9 -6q6 -4 12 3l-1 3z`, '#f0a04a') + box(262, y + 26, 44, 4, '#3f4a51')],
      ['1857ねん', 'オーチス', ['おちない', 'エレベーター'], { ...GENT, hair: '#5a4334', ex: TOP + BRD('#5a4334') }, y => box(260, y + 4, 4, 46, '#8a6449') + box(304, y + 4, 4, 46, '#8a6449') + `<path d="M284 ${y + 4}V${y + 12}" stroke="${INK}" stroke-width="2"/><path d="M266 ${y + 12}H302V${y + 44}H266Z" fill="none" stroke="#b0835a" stroke-width="3"/>` + box(264, y + 40, 40, 6, '#8a6449') + at(284, y + 38, 0, 0.42, bust(0, 0, { top: '#8a5f7a', hair: '#5a4334', ex: '' }))],
      ['1867ねん', 'モニエ', ['てつと コンクリートの', 'うえきばち'], { top: '#7f9a6a', coat: '#c9b48a', hair: '#7a5a40', ex: STR + MUS('#7a5a40') }, y => mt(`M284 ${y + 24}q-16 -2 -15 -17q12 1 15 17q2 -17 16 -18q1 15 -16 18z`, '#5f9f7f') + mt(`M264 ${y + 24}H304L298 ${y + 49}H270Z`, '#b9bbb2') + mt(`M296 ${y + 24}H304L298 ${y + 49}H291Z`, '#979a92') + `<path d="M268 ${y + 31}H300M269 ${y + 38}H299M270 ${y + 45}H298M275 ${y + 26}L277 ${y + 48}M284 ${y + 26}V${y + 48}M293 ${y + 26}L291 ${y + 48}" stroke="#a8603a" stroke-width="1.500"/>`],
      ['1885ねん', 'ジェニー', ['てつの ほねぐみの', 'ビル'], { top: '#5a5f70', coat: '#4a4f5c', hair: '#a39c92', ex: BOW + BRD('#a39c92') }, y => `<path d="${rep(4, i => `M${266 + i * 12} ${y + 5}V${y + 49}`)}${rep(5, i => `M264 ${y + 7 + i * 10}H304`)}" stroke="#5d6c75" stroke-width="3.500"/>`],
      ['1892ねん', 'アンネビック', ['てっきん コンクリートの', 'たてかた'], { top: '#6b5a48', coat: '#5a4b3c', hair: '#8a7a68', ex: BRD('#8a7a68') }, y => box(266, y + 16, 10, 33, '#b9bbb2') + box(294, y + 16, 10, 33, '#a3a69d') + box(260, y + 7, 50, 11, '#c9cbc2') + `<path d="M269 ${y + 12}V${y + 49}M273 ${y + 12}V${y + 49}M297 ${y + 12}V${y + 49}M301 ${y + 12}V${y + 49}M262 ${y + 15}H308" stroke="#a8603a" stroke-width="1.500"/>`],
      ['1968ねん', 'むとう きよし ほか', ['じしんの くにで', '147メートル'], { top: '#3f4a5c', hair: '#3f3a36', ex: GLS }, y => box(272, y + 4, 24, 46, '#8fa6b2') + box(290, y + 4, 6, 46, '#6f8896') + `<path d="${rep(10, i => `M274 ${y + 8 + i * 4.2}h15`)}" stroke="#dcebee" stroke-width="2"/>`],
    ];
    add('bl-hist-people', `320 ${H * 7}`, 'ビルをいまのかたちにしたひとたち。アスプディン、ベッセマー、オーチス、モニエ、ジェニー、アンネビック、むとうきよし', face + R.map(([yr, nm, tx, o, ob], i) => {
      const y = i * H, c = i === 6 ? ['#cfe0d2', '#46705a'] : i % 2 ? ['#e8dcc4', '#8f5a3c'] : ['#d9e4e6', NAVY];
      return box(0, y, 320, H, c[0]) + bust(96, y + (i % 2 ? 49 : 55), o) + box(0, y, 72, H, c[1]) + B(36, y + 32, yr, WHITE, 13.5) + S(122, y + 18, nm, 13.5) + tx.map((t, k) => T(122, y + 34 + k * 14, t, 11.5, INK, 'start')).join('') + ob(y);
    }).join(''));
  }

  // ---------- れんがや いしの かべ ----------
  {
    // だんめん。うえから したへ かべが あつく なる
    const W = (x, f, p) => `<path d="M${x} 44${[9, 13, 18, 24, 31].map(w => `H${x + f * w}v30`).join('')}H${x}Z" fill="url(#${p})"/>`;
    const house = (x, p, roof) => box(x, 44, 100, 150, '#f8efdc') + rep(5, i => box(x + 9, 70 + i * 30, 82, 4, '#a97b55') + box(x + 45, 50 + i * 30, 10, 13, '#8dbbd3')) + W(x, 1, p) + W(x + 100, -1, p) + mt(`M${x - 6} 44L${x + 16} 24H${x + 84}L${x + 106} 44Z`, roof);
    add('bl-hist-wall', '320 262', 'それまでのたかいたてものは、れんがやいしのかべでおもさをささえた。したのかべがあつくなった', `
    ${brick('bl-hist-wall-b')}${brick('bl-hist-wall-s', '#aba493', '#d0cab9')}
    ${bg(262, '#dcebee')}${cloud(160, 30, 0.7)}${GR(192, 70)}${house(46, 'bl-hist-wall-b', '#6b4a3c')}${house(174, 'bl-hist-wall-s', '#5d6670')}
    ${down(55, 180, 84)}${down(265, 180, 84)}
    ${dh(46, 77, 201, RED, 4)}${dh(243, 274, 201, RED, 4)}
    ${shadow(160, 208, 14, 3)}${stand([160, 207], 0.86, { ...GENT, head: -12 })}${shadow(298, 208, 14, 3)}${stand([298, 207], 0.82, { ...LADY, flip: -1, head: -10 })}
    ${tg(31, 66, 'おもさ', 55, 108, 12.5)}${tg(97, 100, 'れんが', 140, 92, 12.5)}${tg(218, 100, 'いし', 180, 92, 12.5)}${tg(24, 168, 'かべ', 60, 184, 12.5)}
    ${band2(262, 212, 'したほど あつい かべ', 'れんがや いしの かべが おもさを ささえた', '#8f4334', 17.5)}`);
  }

  // ---------- オーチスの じつえん ----------
  add('bl-hist-otis', '320 274', '1854ねん、オーチスはのっただいのロープをきらせてもおちないそうちをみせた。1857ねんにみせにのりものとしてついた', `
    ${bg(274, '#e9d9bd')}${mt('M0 60Q160 -30 320 60V48Q160 -44 0 48Z', '#c9b48a')}${rep(5, i => box(14 + i * 66, 52, 28, 96, '#cfe0e0') + box(26 + i * 66, 52, 3, 96, '#e9d9bd'))}${box(0, 150, 320, 78, '#b98f62')}${box(0, 150, 320, 5, '#9a7248')}
    ${box(222, 84, 62, 8, '#8a6449')}<path d="M228 92V206M278 92V206M228 206L278 150M278 206L228 150" stroke="#8a6449" stroke-width="5"/>
    ${[100, 204].map((x, i) => box(x, 10, 12, 196, '#a97b55') + `<path d="${rep(15, k => i ? `M${x} ${18 + k * 12}l-7 6h7z` : `M${x + 12} ${18 + k * 12}l7 6h-7z`)}" fill="#4f5d65"/>`).join('')}${box(94, 6, 128, 10, '#8a6449')}
    <path d="M158 16V38" stroke="#6b5a3c" stroke-width="4"/><path d="M158 36l-5 9M158 36v10M158 36l5 9" stroke="#6b5a3c" stroke-width="1.800" stroke-linecap="round"/><path d="M158 74q3 8 -2 14" stroke="#6b5a3c" stroke-width="4" fill="none"/><path d="M158 76l-5 -8M158 76v-9M158 76l5 -8" stroke="#6b5a3c" stroke-width="1.800" stroke-linecap="round"/>
    <path d="M122 88H194M125 88V152M191 88V152" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/>${box(118, 150, 80, 9, '#c39a6a')}${box(118, 156, 80, 4, '#8a6449')}<path d="M130 88L117 96M186 88L199 96" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>
    ${stand([158, 150], 0.9, { ...GENT, happy: true, armN: [[1, -13], [8, -16], [13, -22]], ex: BRD('#5a4334') })}
    ${stand([248, 84], 0.86, { top: '#7a8a5f', bottom: '#6b5a48', flip: -1, hair: '#6b4a35', armN: [[1, -13], [9, -12], [15, -15]], ex: CAPH + '<path d="M14 -15L22 -18" stroke="#8a6449" stroke-width="3"/><path d="M21 -20L84 -28L82 -23L22 -15Z" fill="#aebbc1"/>' })}
    ${stand([28, 214], 1.05, { ...LADY, happy: true, head: -12 })}${stand([68, 216], 1.1, { ...GENT, ex: BOW, happy: true, head: -12 })}${stand([290, 216], 1.1, { ...GENT, top: '#6b5a48', coat: '#5a4b3c', flip: -1, happy: true, head: -12 })}
    ${tg(56, 58, 'ちょきん！', 150, 56, 13)}${tg(56, 122, 'とまる！', 119, 96, 14)}
    ${band2(274, 224, '1854ねん ニューヨークで みせた', '1857ねん、みせに のりものとして ついた', BRN, 16.5)}`);

  // ---------- ベッセマーの はがね ----------
  add('bl-hist-bessemer', '320 268', '1856ねん、ベッセマーはとけたてつにくうきをふきこんでたんそをもやしてとりのぞき、やすくてよいはがねをつくった', `
    ${bg(268, '#5a4a48')}${mt('M0 0H320V26L240 10L160 26L80 10L0 26Z', '#47393a')}${rep(3, i => box(i * 140 + 14, 26, 9, 170, '#47393a'))}${box(0, 190, 320, 30, '#7a6458')}${box(0, 190, 320, 4, '#94796a')}
    <ellipse cx="116" cy="44" rx="74" ry="52" fill="#f0a04a" opacity=".22"/>
    ${mt('M96 76Q78 46 98 22Q100 38 110 34Q108 14 124 6Q120 24 134 30Q146 22 142 12Q160 40 140 76Z', ORG)}${mt('M104 76Q96 56 108 42Q112 54 120 46Q122 36 126 32Q138 54 130 76Z', '#fbd35c')}
    <path d="M78 34h.1M70 56h.1M160 26h.1M168 52h.1M88 14h.1M154 8h.1M176 34h.1" stroke="#fbd35c" stroke-width="4" stroke-linecap="round"/>
    ${box(42, 128, 14, 68, '#8a7a70')}${box(180, 128, 14, 68, '#74655c')}${box(40, 120, 156, 10, '#4f5d65')}
    ${mt('M92 74H144L168 108V158Q164 184 118 184T68 158V108Z', '#7f8f98')}${mt('M130 74H144L168 108V158Q164 184 118 184Q150 178 150 150V108Z', '#5d6c75')}${mt('M99 82H137L156 112V154Q152 172 118 172T80 154V112Z', '#3f3230')}${mt('M80 118Q100 112 118 118T156 116V154Q152 172 118 172T80 154Z', ORG)}${mt('M84 124Q100 118 118 124T152 122V130Q118 138 84 130Z', '#fbb04c')}
    ${[[98, 160], [98, 144], [110, 164], [112, 148], [124, 160], [122, 142], [138, 162], [138, 146], [102, 130], [130, 130]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff3d6"/>`).join('')}
    ${box(100, 183, 36, 10, '#4f5d65')}<path d="M10 202H118V190" stroke="#8fa0a9" stroke-width="11" fill="none" stroke-linejoin="round"/>${arrow(76, 202, 90, 26, '#a5d4e8', 7)}
    ${rep(3, i => at(230 + i * 9, 178 + i * 9, 0, 1, mt('M0 0L10 -10H66L56 0Z', '#d3dde1') + box(0, 0, 56, 5, '#a9b7bd') + box(0, 4, 56, 2, '#6f838d')))}
    ${stand([216, 210], 0.98, { top: '#8a7a5f', bottom: '#4a4038', hair: '#5a4334', flip: -1, head: -8, ex: CAPH + MUS('#5a4334') })}
    ${tg(252, 40, 'たんそが もえる', 144, 46, 13)}${tg(36, 172, 'くうき', 36, 199, 13.5)}${tg(250, 82, 'とけた てつ', 150, 126, 13)}${tg(262, 146, 'やすい はがね', 272, 172, 12.5)}
    ${band2(268, 216, 'くうきを ふきこむ → やすい はがね', '1856ねん', '#3f3230', 16)}`);

  // ばしゃ。(x, y) は みちの うえ。むきは みぎ
  const coach = (x, y, s) => at(x, y, 0, s, '<path d="M14 -13H30Q33 -20 38 -21L41 -17L36 -13V-8H32V0H30V-8H18V0H16V-9Z" fill="#7a5038"/><path d="M4 -8H18" stroke="#4a3a30" stroke-width="1.500"/><rect x="-16" y="-21" width="20" height="15" rx="2" fill="#4a5f52"/><rect x="-12" y="-18" width="9" height="6" fill="#dfe8e0"/><circle cx="-11" cy="-5" r="5" fill="none" stroke="#3a3027" stroke-width="2"/><circle cx="2" cy="-5" r="5" fill="none" stroke="#3a3027" stroke-width="2"/>');

  // ---------- ホーム・インシュアランス（42メートル＝172） ----------
  add('bl-hist-home-insurance', '320 272', 'ホームインシュアランスビルは1885ねんにシカゴにできた10かいだて、やく42メートル。きんぞくのはしらとはりでささえた', `
    ${bg(272, '#dfe3d8')}${cloud(40, 34, 0.7)}${box(0, 146, 44, 62, '#c3b49c')}${box(44, 164, 32, 44, '#b5a48a')}${box(256, 156, 64, 52, '#c3b49c')}${wins(6, 154, 3, 4, 12, 13, 6, 8, '#a5988a')}${wins(262, 164, 5, 3, 11, 14, 6, 8, '#a5988a')}
    ${box(0, 204, 320, 22, '#b9a988')}${box(0, 204, 320, 4, '#d3c6a8')}
    ${box(90, 34, 72, 172, '#a4664c')}${box(150, 34, 12, 172, '#8f5640')}${rep(10, i => box(90, n1(34 + i * 17.2), 72, 3, i % 3 ? '#8f5640' : '#d9b996'))}${wins(96, 40, 5, 10, 13, 17.2, 8, 10, '#5f7f8c')}${box(86, 28, 80, 7, '#d9b996')}
    ${box(162, 34, 70, 172, '#efe6d0')}${rep(10, i => box(162, n1(34 + i * 17.2), 72, 5, '#5d6c75') + box(162, n1(34 + i * 17.2), 72, 2, '#8d9ca4'))}${[166, 188, 210, 231].map(x => box(x - 3, 34, 6, 172, '#4f5d65') + box(x - 3, 34, 2, 172, '#8d9ca4')).join('')}
    ${coach(44, 218, 0.8)}${[[262, 214], [274, 216]].map((p, i) => stand(p, 0.27, i ? LADY : GENT)).join('')}
    ${dv(248, 34, 206, RED, 5)}${B(285, 92, 'やく', RED, 13)}${B(285, 110, '42', RED, 19)}${B(285, 126, 'メートル', RED, 13)}
    ${tg(36, 78, '10かい', 94, 78, 14)}${tg(200, 16, 'はしらと はり', 210, 53, 13)}
    ${band2(272, 222, '1885ねん シカゴ', 'きんぞくの はしらと はりで ささえた', NAVY, 18)}`);
  // ---------- さいしょは どっち？ ----------
  add('bl-hist-debate', '320 268', 'さいしょのまてんろうかどうかはけっちゃくしていない。そとかべにれんがのかべがまざっていたというはんろんや、1867ねんのエクイタブルビルとするせつがある', `
    ${box(0, 0, 160, 214, '#e6dccb')}${box(160, 0, 160, 214, '#d9e4e6')}${GR(188, 80, '#c9b99a', '#ad9b78')}
    ${box(26, 78, 96, 112, '#ddd2b8')}${box(110, 78, 12, 112, '#c0b394')}${mt('M22 80L30 48H118L126 80Z', '#5d6670')}${mt('M106 48H118L126 80H112Z', '#474f59')}${mt('M54 50L58 34H90L94 50Z', '#6d7680')}${box(22, 78, 104, 5, '#f1e9d6')}${box(24, 114, 100, 3, '#f1e9d6')}${box(24, 150, 100, 3, '#f1e9d6')}
    ${[34, 52, 70, 88, 104].map(x => box(x - 1, 58, 11, 15, '#f1e9d6') + box(x + 1, 61, 7, 12, '#5f7f8c')).join('')}<path fill="#6f8f9b" d="${rep(6, i => [88, 122, 158].map(y => `M${32 + i * 14} ${y + 5}a4 5 0 0 1 8 0v18h-8z`).join(''))}"/>
    ${box(202, 40, 84, 150, '#a4664c')}${box(272, 40, 14, 150, '#8f5640')}${rep(10, i => box(202, 40 + i * 15, 84, 3, i % 3 ? '#8f5640' : '#d9b996'))}${wins(208, 45, 6, 10, 13, 15, 8, 8, '#5f7f8c')}${box(198, 34, 92, 7, '#d9b996')}
    <circle cx="222" cy="160" r="26" fill="${GOLD}"/><clipPath id="bl-hist-debate-c"><circle cx="222" cy="160" r="23"/></clipPath>${brick('bl-hist-debate-b')}<g clip-path="url(#bl-hist-debate-c)">${box(195, 134, 54, 54, 'url(#bl-hist-debate-b)')}${box(229, 134, 9, 54, '#5d6c75')}${box(231, 134, 3, 54, '#93a2aa')}</g>
    ${shadow(142, 207, 14, 3)}${shadow(174, 207, 14, 3)}${stand([142, 206], 0.95, { top: '#5f8a6f', bottom: '#4a4f5c', flip: -1, head: -8, ex: GLS })}${stand([176, 206], 0.95, { top: '#c9634e', skirt: '#4f5d70', long: true, armN: [[1, -13], [8, -13], [12, -17]] })}
    ${B(158, 146, '？', RED, 28)}
    ${tg(68, 18, 'エクイタブルビル', null, null, 12)}${tg(238, 18, 'ホームインシュアランス', null, null, 11.5)}
    ${tg(66, 204, 'こっちが さき？', null, null, 12)}${tg(258, 204, 'れんがも まざる？', 218, 172, 12)}
    ${box(0, 216, 160, 52, '#8f5a3c')}${box(160, 216, 160, 52, NAVY)}${box(0, 242, 320, 26, '#4a4038')}${B(80, 235, '1867ねん ニューヨーク', WHITE, 12.5)}${B(240, 235, '1885ねん シカゴ', WHITE, 13)}${B(160, 257, 'なにを じょうけんに するかで かわる', GOLD, 14)}`);

  // きものの ひと
  const KIMO = { robe: '#5f7390', obi: '#2f3a4a', hair: '#2f2b28', ex: BOW }, KIMA = { robe: '#b5627a', obi: '#e9d9a8', hair: '#2f2b28', hat: 'bun' };

  // ---------- りょううんかく（52メートル＝182） ----------
  add('bl-hist-ryounkaku', '320 272', '1890ねん、あさくさにりょううんかく（あさくさじゅうにかい）ができた。やく52メートルで、にっぽんではじめてのでんきのエレベーターがついた', `
    ${brick('bl-hist-ryounkaku-b', '#b8604c', '#c98470')}${bg(272, '#e3e6d6')}${cloud(48, 40, 0.8)}${cloud(286, 156, 0.6)}${mt('M0 188L14 172H60L74 188H90V206H0ZM214 206V186L228 172H296L310 186H320V206Z', '#a9aa9a')}${GR(202, 70)}
    ${mt('M122 206L128 54H192L198 206Z', 'url(#bl-hist-ryounkaku-b)')}${op(mt('M179 54H192L198 206H183Z', INK), 0.2)}${op(mt('M128 54H140L136 206H122Z', '#fff'), 0.12)}
    ${rep(10, i => { const y = n1(54 + i * 15.2), e = n1(i * 0.6); return box(n1(126 - e), y, n1(68 + 2 * e), 3, '#e3cdb4') + [133, 180].map(x => `<path d="M${x} ${y + 12}v-5a3.500 3.500 0 0 1 7 0v5z" fill="#4a3a38"/>`).join(''); })}
    ${box(147, 57, 26, 149, '#efe3cc')}${box(151, 60, 18, 146, '#5d6c75')}<path d="M160 60V122" stroke="#20262c" stroke-width="2"/><rect x="151.500" y="122" width="17" height="24" rx="2" fill="#e09d62"/>${box(154, 126, 11.5, 17, '#fff3d6')}${stand([159, 143], 0.32, KIMA)}${arrow(160, 154, 0, 20, '#f0c94a', 6)}
    ${box(124, 50, 72, 4, '#7a5a40')}${box(136, 36, 48, 15, '#d9b98a')}${box(136, 48, 48, 2, '#7a5a40')}${box(130, 34, 60, 3, '#7a5a40')}${box(142, 22, 36, 13, '#d9b98a')}${box(173, 22, 5, 13, '#b5935f')}<path fill="#5f4a3a" d="M142 39h6v9h-6zM157 39h6v9h-6zM172 39h6v9h-6zM148 25h6v8h-6zM165 25h6v8h-6z"/>${mt('M136 24L160 10L184 24Z', '#5d6670')}${mt('M160 10L184 24H166Z', '#474f59')}
    ${shadow(66, 214, 13, 3)}${stand([66, 213], 0.84, { ...KIMO, head: -16 })}${shadow(94, 215, 12, 3)}${stand([94, 214], 0.78, { ...KIMA, head: -16 })}${tree(22, 212, 0.9)}${tree(298, 212, 0.9)}
    ${dv(216, 14, 206, RED, 5)}${B(268, 52, 'やく', RED, 13)}${B(268, 73, '52メートル', RED, 16)}
    ${tg(58, 86, 'あさくさ', null, null, 12.5)}${tg(58, 109, 'じゅうにかい', 134, 116, 12.5)}${tg(264, 132, 'エレベーター', 166, 134, 13)}
    ${band2(272, 218, '1890ねん あさくさに できた', 'でんきの エレベーターは にっぽんで はじめて', '#7a4438', 17)}`);

  // ---------- てっきんコンクリートが にっぽんへ ----------
  add('bl-hist-rc-japan', '320 256', 'てっきんコンクリートは1905ねんにさせぼのかいぐんのたてもの、1911ねんにたてものぜんぶをてっきんコンクリートにしたみついぶっさんよこはましてんができた', `
    ${brick('bl-hist-rc-japan-b')}${box(0, 0, 160, 206, '#cfe3e8')}${box(160, 0, 160, 206, '#dde3d3')}${cloud(118, 52, 0.6)}${cloud(186, 52, 0.5)}
    ${mt('M0 122Q30 96 62 112T160 100V150H0Z', '#8fb096')}${box(0, 140, 160, 22, '#6fa3bd')}<path d="M8 148h24M130 146h22" stroke="#cfe6ef" stroke-width="2" stroke-linecap="round"/>${box(0, 160, 160, 48, '#c9b99a')}
    ${box(24, 106, 114, 80, 'url(#bl-hist-rc-japan-b)')}${[46, 72, 98].map(x => `<path d="M${x} 162V130a9 9 0 0 1 18 0V162Z" fill="#e3cdb4"/><path d="M${x + 3} 159V131a6 6 0 0 1 12 0V159Z" fill="#6f8f9b"/>`).join('')}
    ${[24, 126].map(x => box(x, 100, 13, 88, '#cfd1c8') + box(x + 9, 100, 4, 88, '#a3a69d')).join('')}${mt('M14 98L28 82H134L148 98Z', '#dfe0d8')}${box(14, 97, 134, 10, '#b9bbb2')}
    ${stand([22, 204], 0.62, { ...KIMO })}
    ${box(160, 186, 160, 24, '#bfb193')}${box(188, 72, 104, 116, '#dcdcd0')}${box(278, 72, 14, 116, '#b9bbb0')}${box(183, 66, 114, 8, '#eeeee6')}${box(183, 72, 114, 3, '#a9aba0')}${rep(4, j => rep(4, i => box(196 + i * 21, 81 + j * 26, 15, 17, '#6f8f9b') + box(203 + i * 21, 81 + j * 26, 1.5, 17, '#dcdcd0')))}${box(188, 178, 104, 10, '#c5c6ba')}${box(232, 162, 16, 26, '#7a5a40')}
    ${stand([306, 205], 0.62, { ...GENT, ex: BOW, flip: -1 })}${stand([178, 205], 0.6, KIMA)}
    ${box(158, 0, 4, 256, WHITE)}
    ${tg(56, 38, 'やね', 60, 90, 13)}${tg(112, 72, 'はしら', 131, 118, 13)}${tg(80, 196, 'かべは れんが', 84, 172, 12)}${tg(240, 38, 'ぜんぶ コンクリート', 240, 74, 12)}
    ${box(0, 208, 158, 48, '#8f4334')}${box(162, 208, 158, 48, NAVY)}${B(79, 227, '1905ねん させぼ', WHITE, 14.5)}${B(79, 246, 'はしらと やねだけ', GOLD, 13)}${B(241, 227, '1911ねん よこはま', WHITE, 14.5)}${B(241, 246, 'たてもの ぜんぶ', GOLD, 13)}`);

  // むかしの いろの ビル。h は たかさ、k は かいの かず
  const obl = (x, y, w, k, c, d, n) => { const f = n1((204 - y - 4) / k); return box(x, y, w, 204 - y, c) + box(x + w - 6, y, 6, 204 - y, d) + wins(x + 5, y + 7, n, k, n1((w - 9) / n), f, n1((w - 9) / n - 4), n1(f * 0.55), '#7f9aa3') + box(x - 2, y, w + 4, 4, '#f1ede0'); };
  const car = (x, y, s, c, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-20 -6V-12H-14L-12 -21H6L8 -13H18Q21 -12 21 -6Z" fill="${c}"/><path d="M-10 -13L-9 -18.500H-3V-13ZM-1 -13V-18.500H4L5.500 -13Z" fill="#e3eef0"/><circle cx="-12" cy="-5" r="5" fill="#33363a"/><circle cx="13" cy="-5" r="5" fill="#33363a"/><circle cx="-12" cy="-5" r="2" fill="#c9cdc9"/><circle cx="13" cy="-5" r="2" fill="#c9cdc9"/></g>`;

  // ---------- 31メートルまで ----------
  add('bl-hist-31m', '320 262', '1919ねんのしがいちけんちくぶつほうで、たてもののたかさは100しゃく（やく31メートル）までときめられた', `
    ${bg(262, '#dce5dd')}${cloud(40, 40, 0.8)}${cloud(224, 28, 0.6)}${GR(202, 60, '#bdb19a', '#d6ccb6')}
    ${obl(12, 72, 50, 8, '#c9b48f', '#a99470', 4)}${obl(68, 72, 46, 8, '#b5765c', '#955a44', 4)}${obl(120, 105, 44, 6, '#cfc9b6', '#aea893', 4)}
    ${rep(3, i => box(174 + i * 22, 82, 5, 122, '#7a6a55'))}${rep(5, i => box(170, 82 + i * 26, 58, 5, '#8f7d64'))}<path d="M174 206L223 112M174 112L223 206" stroke="#a9967a" stroke-width="2.500"/>${stand([190, 108], 0.42, { top: '#7a8a5f', bottom: '#5a4b3c', hair: '#2f2b28', ex: STR })}
    ${obl(236, 138, 34, 4, '#b5765c', '#955a44', 3)}
    <path d="M4 72H282" stroke="${RED}" stroke-width="3" stroke-dasharray="8 5"/>${dv(286, 72, 204, RED, 5)}
    ${B(303, 130, '31', RED, 16)}${T(302, 145, 'メー', 11.5, RED, 'middle', 700)}${T(302, 159, 'トル', 11.5, RED, 'middle', 700)}
    ${car(100, 211, 0.6, '#4f5d65')}${shadow(150, 211, 9, 2)}${stand([150, 210], 0.62, { ...GENT, ex: BOW })}${stand([252, 210], 0.62, { ...KIMA, flip: -1 })}
    ${tg(150, 48, '100しゃく＝やく 31メートル', 150, 72, 13)}
    ${band2(262, 212, 'これより たかく できない', '1919ねんから', '#8f4334', 18)}`);

  // ---------- まるのうちの のきの せん ----------
  {
    // みちの まんなかから みた ずほう。X=±150 の かべ、z は おくゆき
    const P = (X, Y, z) => `${n1(160 + X / z)} ${n1(138 - Y / z)}`, Hh = 100, G = -46;
    const q = (X, a, b, z, w, c) => mt(`M${P(X, a, z)}L${P(X, a, w)}L${P(X, b, w)}L${P(X, b, z)}Z`, c);
    const bd = (X, z, w, c, n) => q(X, Hh, G, z, w, c) + `<path fill="#7f9aa3" d="${rep(8, j => { const a = Hh - 7 - j * 17.6; return `M${P(X, a, z)}L${P(X, a, w)}L${P(X, a - 10, w)}L${P(X, a - 10, z)}Z`; })}"/>` + rep(n + 1, i => { const u = z + (w - z) * i / n, e = (w - z) * 0.2 / n; return q(X, Hh, G, Math.max(z, u - e), Math.min(w, u + e), c); }) + q(X, Hh + 2, Hh - 4, z, w, '#f1ede0');
    const Z = [[0.86, 1.42, 4], [1.46, 2.05, 3], [2.12, 3.1, 3], [3.2, 5, 2]];
    add('bl-hist-marunouchi', '320 256', 'まるのうちのビルは31メートルのたかさでのきのせんがそろい、それがまちなみになった。1923ねんのまるのうちビルヂングもそのひとつ', `
    ${bg(256, '#d3e4ea')}${cloud(160, 34, 0.9)}
    ${box(128, 126, 64, 22, '#a9bfae')}${mt(`M0 210V${n1(138 + 46 / 0.9)}L130 147H190L320 189V210Z`, '#d6ccb6')}${mt('M154 146H166L262 210H58Z', '#8f8f88')}<path d="M160 150V156M160 162V172M160 180V196" stroke="#e8e4d6" stroke-width="3"/>
    ${[3, 2, 1, 0].map(i => bd(-150, ...Z[i].slice(0, 2), ['#b5765c', '#c9c2ac', '#a9826a', '#cbb48c'][i], Z[i][2]) + bd(150, ...Z[i].slice(0, 2), ['#d9cdb0', '#a87058', '#c4bda8', '#b0907a'][i], Z[i][2])).join('')}
    <path d="M${P(-150, Hh + 1, 0.9)}L${P(-150, Hh + 1, 5)}M${P(150, Hh + 1, 0.9)}L${P(150, Hh + 1, 5)}" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/>
    ${car(134, 184, 0.72, '#4f5d65')}${car(182, 166, 0.4, '#7a4a3c', -1)}${shadow(52, 208, 11, 2)}${stand([52, 207], 0.7, { ...GENT, ex: BOW })}${stand([272, 207], 0.66, { ...KIMA, flip: -1 })}
    ${tg(160, 60, 'のきの せん', 102, 99, 13)}${tg(160, 60, 'のきの せん', 218, 99, 13)}${tg(246, 24, 'まるビル（1923ねん）', 286, 78, 12)}
    ${band2(256, 208, 'のきの せんが 31メートルで そろう', 'まるのうちの まちなみに なった', NAVY, 16)}`);
  }

  // ---------- ようせきりつ ----------
  {
    // ゆかの ひとつぶん：36×16。どちらも 9つ
    const cell = (x, y, i) => box(x, y, 36, 16, '#f3e3bf') + box(x, y, 36, 3, '#8d9ca4') + box(x, y + 12, 36, 4, ORG) + box(x + 5, y + 5, 9, 6, '#8fc0d8') + box(x + 21, y + 5, 9, 6, '#8fc0d8');
    const lot = x => mt(`M${x} 190L${x + 10} 178H${x + 126}L${x + 136} 190Z`, '#9cc48f') + box(x, 190, 136, 6, '#7a6a4f');
    add('bl-hist-volume', '320 262', '1963ねんから、たかさではなく、とちのひろさにたいするゆかのひろさ（ようせきりつ）できめるようになった。ひくくひろくも、たかくほそくもできる', `
    ${bg(262, SKY)}${cloud(52, 62, 0.8)}${cloud(290, 70, 0.6)}${city(180)}${GR(178, 84)}${lot(12)}${lot(172)}
    ${rep(9, i => cell(26 + (i % 3) * 36, 138 + Math.floor(i / 3) * 16))}${box(22, 134, 116, 5, '#7f8f98')}
    ${rep(9, i => cell(222, 42 + i * 16))}${box(218, 38, 44, 5, '#7f8f98')}
    ${tree(194, 187, 0.75)}${tree(288, 187, 0.75)}${stand([206, 189], 0.4, { ...KID })}${stand([274, 189], 0.4, { ...BOY, flip: -1 })}
    ${B(160, 130, '＝', RED, 30)}
    ${tg(80, 114, 'ひくく ひろく', null, null, 13)}${tg(240, 20, 'たかく ほそく', null, null, 13)}${tg(56, 20, '1963ねんから', null, null, 13)}${tg(80, 206, 'とち', 80, 192, 11.5)}${tg(240, 206, 'とち', 240, 192, 11.5)}
    ${band2(262, 216, 'ゆかの ひろさの ごうけいは おなじ', 'とちに たいする ゆかの ひろさで きめる', NAVY, 16)}`);
  }
  // ---------- かすみがせきビルの けいかく（1かい＝4） ----------
  add('bl-hist-kasumigaseki-plan', '320 268', 'かすみがせきビルははじめ31メートルのせいげんで9かいだてのけいかくだった。それがおおきなひろばのあるこうそうビルのけいかくになった', `
    ${bg(268, '#e6e0cf')}${box(64, 24, 88, 54, '#5f86a8')}<path d="M72 66V48H144V66M72 54H144M72 60H144M84 48V66M96 48V66M108 48V66M120 48V66M132 48V66" stroke="#cfe0ea" stroke-width="1.500" fill="none"/>
    ${stand([158, 204], 1.55, { top: '#f1ede0', bottom: '#4a4f5c', hair: '#3f3a36', ex: GLS + '<path d="M1 -18L6 -17L4 -6L2 -4Z" fill="#8f4334"/>', armN: [[1, -13], [9, -13], [14, -17]] })}
    ${mt('M0 206L16 168H304L320 206Z', '#c9a27c')}${box(0, 206, 320, 14, '#a97b55')}
    ${mt('M12 194L26 176H150L142 194Z', '#d9d4c2')}${box(12, 194, 130, 5, '#a59f8a')}${mt('M176 194L186 176H302L310 194Z', '#9cc48f')}${box(176, 194, 134, 5, '#6f8f66')}
    ${box(22, 152, 104, 38, '#f3efe2')}${mt('M126 152L138 142V178L126 190Z', '#c5bfab')}${mt('M22 152L34 142H138L126 152Z', '#fffdf5')}<path d="${rep(9, i => `M25 ${n1(155.500 + i * 4)}H123`)}" stroke="#7f9fb0" stroke-width="1.800"/>
    ${box(250, 42, 36, 146, '#f3efe2')}${mt('M286 42L295 34V178L286 188Z', '#c5bfab')}${mt('M250 42L259 34H295L286 42Z', '#fffdf5')}<path d="${rep(36, i => `M253 ${n1(45.500 + i * 3.92)}H283`)}" stroke="#7f9fb0" stroke-width="1.700"/>
    ${[[190, 188], [212, 186], [234, 189]].map(p => tree(p[0], p[1], 0.36)).join('')}<path d="M201 190h.1M206 189h.1M222 191h.1M227 190h.1" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>
    ${arrow(214, 132, 90, 22, ORG, 9)}
    ${tg(74, 100, 'はじめ：9かい', 74, 156, 13)}${tg(270, 18, '36かい', 268, 46, 13.5)}${tg(212, 160, 'ひろば', 216, 188, 13)}
    ${box(0, 214, 160, 54, '#8f5a3c')}${box(160, 214, 160, 54, NAVY)}${B(80, 237, 'とち いっぱいに', WHITE, 14.5)}${B(80, 257, '31メートルまで', GOLD, 13.5)}${B(240, 237, 'おおきな ひろばと', WHITE, 14.5)}${B(240, 257, 'たかい ビル', GOLD, 14)}`);

  // ---------- しなって うけながす ----------
  {
    // した は うごかず、うえほど よこへ しなる
    const bend = (k, c, o) => `<path d="M46 196Q46 116 ${46 + k} 46H${92 + k}Q92 116 92 196Z" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
    const px = (y, u) => { const t = (196 - y) / 150; return n1(46 + u + 14 * t * t); };
    const pg = (y, w) => mt(`M${274 - w} ${y}Q${274 - w * 0.5} ${y - 3} ${274 - w * 0.42} ${y - 9}H${274 + w * 0.42}Q${274 + w * 0.5} ${y - 3} ${274 + w} ${y}L${274 + w - 3} ${y + 3}H${274 - w + 3}Z`, '#5d6670') + mt(`M${274 + w * 0.15} ${y - 9}H${274 + w * 0.42}Q${274 + w * 0.5} ${y - 3} ${274 + w} ${y}L${274 + w - 3} ${y + 3}H${274 + w * 0.2}Z`, '#474f59') + box(n1(274 - w * 0.45), y + 3, n1(w * 0.9), 13, '#a4543c') + box(n1(274 - w * 0.16), y + 5, n1(w * 0.32), 11, '#6b3a2c') + box(n1(274 - w * 0.55), y + 13, n1(w * 1.1), 2.5, '#d9b98a');
    add('bl-hist-flexible', '320 264', 'じゅうこうぞうは、かたくつくってゆれにさからうのではなく、やなぎがかぜをうけながすように、ゆれをやわらかくうけながす。ごじゅうのとうをみておもいついたとされる', `
    ${bg(264, '#d9e6dc')}${cloud(122, 72, 0.6)}${cloud(212, 24, 0.6)}${mt('M0 196V170Q60 150 120 172T250 166T320 172V196Z', '#b9d0b4')}${GR(194, 70)}
    ${bend(-14, '#5f8aa8', 0.35)}${bend(14, '#6f9ab6')}<path d="${rep(14, i => { const y = 54 + i * 10; return `M${px(y, 5)} ${y}H${px(y, 41)}`; })}" stroke="#d5e8ef" stroke-width="5" stroke-dasharray="8 3"/>
    <path d="M28 40H14M20 34l-7 6l7 6M112 40H126M120 34l7 6l-7 6" stroke="${ORG}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M166 198Q164 150 172 104" stroke="#8a6449" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M167 150Q178 130 192 122" stroke="#8a6449" stroke-width="4" fill="none"/>
    ${[[-24, 30, 60], [-14, 14, 78], [-2, 26, 84], [10, 44, 78], [20, 56, 62], [26, 64, 48], [-30, 18, 48], [2, 36, 88]].map(([a, b, h], i) => `<path d="M172 100Q${172 + a} 82 ${n1(172 + a + 6)} 112Q${172 + a + 8} ${112 + h * 0.6} ${n1(172 + a * 0.6 + b * 0.62)} ${n1(108 + h)}" stroke="${i % 2 ? '#7fb585' : '#5f9f6f'}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}<path d="M150 98Q170 78 194 96" stroke="#5f9f6f" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M154 94Q166 84 180 88" stroke="#9ccba0" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M126 122H146M122 136H142" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
    ${box(272, 58, 4, 30, '#8f7d4a')}<path d="M269 64h10M269 69h10M269 74h10" stroke="#c2a85a" stroke-width="2.500"/>${[[93, 23], [114, 26], [135, 29], [156, 32], [177, 35]].map(p => pg(...p)).join('')}${box(254, 192, 40, 6, '#a9a48f')}
    ${shadow(222, 209, 12, 2.500)}${stand([222, 208], 0.82, { top: '#4a5568', bottom: '#4a4f5c', hair: '#3f3a36', head: -14, ex: GLS })}
    ${tg(72, 22, 'ゆれを うけながす', null, null, 12.5)}${tg(176, 60, 'やなぎ', 174, 90, 13)}${tg(268, 42, 'ごじゅうのとう', null, null, 12.5)}
    ${band2(264, 212, 'しなって うけながす', 'かたく つくって さからうのでは ない', '#46705a', 18)}`);
  }

  // ---------- Hがたの はがね ----------
  add('bl-hist-h-steel', '320 258', 'ほねぐみにはせいどのたかいHがたのはがねがいった。かじまけんせつとふじせいてつがきょうりょくしてつくった', `
    ${box(0, 0, 160, 210, '#d5e6ea')}${box(160, 0, 160, 210, '#6b5650')}${GR(170, 88, '#b7bab2', '#9a9e96')}
    ${op(frame([14, 54, 94, 134], [22, 58, 94, 130], 170, 7, 0, 0), 0.55)}
    ${box(188, 0, 8, 170, '#57453f')}${box(296, 0, 8, 170, '#57453f')}<ellipse cx="256" cy="56" rx="38" ry="28" fill="#f0a04a" opacity=".25"/><rect x="232" y="40" width="48" height="40" rx="5" fill="#4a3a36"/>${mt('M238 80V54Q256 36 274 54V80Z', ORG)}${mt('M246 80V64Q256 52 266 64V80Z', '#fbd35c')}${box(160, 80, 160, 6, '#8d7a72')}
    ${shadow(170, 184, 84, 7)}
    ${mt('M108 184L172 146H252L188 184Z', '#566a74')}${mt('M108 174L172 136H252L188 174Z', '#b9c6cc')}${mt('M188 174L252 136V146L188 184Z', '#5d6c75')}
    ${mt('M154 104L218 66V136H172L154 146Z', '#5d6c75')}${mt('M154 104L218 66V136L154 174Z', '#6f838d')}
    ${mt('M188 94L252 56V68L188 106Z', '#5d6c75')}${mt('M108 94L172 56H252L188 94Z', '#d3dde1')}
    ${mt('M108 94H188V106H154V172H188V184H108V172H142V106H108Z', '#93a5ae')}${box(108, 94, 80, 3, '#dfe7ea')}${box(108, 172, 34, 3, '#dfe7ea')}${box(154, 172, 34, 3, '#dfe7ea')}${box(151, 106, 3, 66, '#7d8f98')}
    ${shadow(62, 196, 18, 3)}${shadow(272, 196, 18, 3)}${stand([62, 195], 1.4, { ...WK, har: 0, armN: [[1, -13], [9, -11], [15, -13]] })}${stand([272, 195], 1.4, { top: '#8a9a8f', bottom: '#5a5f58', hat: 1, hc: '#e8eceb', flip: -1, armN: [[1, -13], [9, -10], [15, -10]] })}
    ${tg(59, 104, 'けんせつがいしゃ', null, null, 11.5)}${tg(261, 104, 'せいてつがいしゃ', null, null, 11.5)}${tg(152, 36, 'Hがたの はがね', 176, 78, 13.5)}
    ${band2(258, 206, 'きょうりょくして つくった', 'せいどの たかい Hがたの はがね', NAVY, 18)}`);

  // ---------- かすみがせきビル（1メートル＝1.25） ----------
  add('bl-hist-kasumigaseki', '320 274', 'かすみがせきビルは1968ねん4がつ12にちにかんせい。ちじょう36かい、たかさ147メートルの、にっぽんではじめてのちょうこうそうビル', `
    ${bg(274, '#cfe3ec')}${cloud(40, 40, 0.8)}${cloud(280, 40, 0.8)}${cloud(100, 86, 0.6)}${mt('M0 206V180H24V190H52V206ZM226 206V184H262V172H292V188H320V206Z', '#b4ccd5')}${GR(204, 70, '#a9ada6', '#c9cbc2')}
    ${box(44, 165.3, 60, 38.7, '#c9b48f')}${box(96, 165.3, 8, 38.7, '#a99470')}${wins(49, 169, 4, 8, 11, 4.3, 8, 2.4, '#7f9aa3')}
    ${box(140, 20.2, 72, 183.8, '#b7c9d2')}${box(202, 20.2, 10, 183.8, '#8fa6b2')}<path d="${rep(36, i => `M143 ${n1(24.200 + i * 5)}H200`)}" stroke="#4f7488" stroke-width="2.200"/><path d="${rep(7, i => `M${143.500 + i * 9.500} 21V204`)}" stroke="#e8eff1" stroke-width="1.800"/>${box(138, 18, 76, 4, '#e8eff1')}
    ${dv(30, 165.3, 204, BLU, 5)}${dv(228, 20.2, 204, RED, 5)}
    ${tg(66, 148, '31メートル', null, null, 12.5)}${B(272, 88, '147', RED, 24)}${B(272, 106, 'メートル', RED, 14)}${tg(272, 130, 'ちじょう', null, null, 12)}${tg(272, 152, '36かい', null, null, 13)}
    ${tree(118, 210, 0.7)}${tree(250, 210, 0.7)}${car(76, 216, 0.55, '#c9634e')}${car(176, 216, 0.55, '#5f8a6f', -1)}
    ${band2(274, 220, '1968ねん 4がつ12にち かんせい', 'にっぽんで はじめての ちょうこうそうビル', NAVY, 16.5)}`);

  // ---------- せかい（1メートル＝0.225） ----------
  add('bl-hist-world', '320 280', 'エンパイアステートビルは1931ねんでやく381メートル、ブルジュハリファは2010ねんで828メートル', `
    ${box(0, 0, 160, 230, '#d9dfd6')}${box(160, 0, 160, 230, '#f0dfc0')}${cloud(40, 60, 0.8)}${sun(294, 40, 13)}
    ${mt('M0 214V180H18V168H34V190H50V214ZM118 214V184H132V172H146V190H160V214Z', '#b5bdb2')}${mt('M160 214V196H176V186H190V200H206V214ZM262 214V192H278V180H292V198H320V214Z', '#d9bf95')}
    ${box(0, 210, 160, 20, '#a9a899')}${box(160, 210, 160, 20, '#d3b27c')}
    ${mt('M60 210V190H66V152H72V142H98V152H104V190H110V210Z', '#c9bfa6')}${mt('M92 142H98V152H104V190H110V210H92Z', '#a89d84')}${mt('M78 142V137H92V142ZM81 137L83 129H87L89 137Z', '#8d9ca4')}<path d="M85 130V124.300" stroke="#5d6c75" stroke-width="1.800"/><path d="M69 158V208M75 146V208M81 146V208M87 146V208M95 146V208M101 158V208" stroke="#7f8f93" stroke-width="1.800" stroke-dasharray="3 1.500"/>
    ${mt('M212 210V166L217 162V122L222 118V84L227 80V54L231 50V34H237V60L241 64V96L246 100V138L251 142V178L256 182V210Z', '#a9c3cf')}${mt('M234 34H237V60L241 64V96L246 100V138L251 142V178L256 182V210H236Z', '#7f9fb0')}${mt('M232.500 34L234 23.700L235.500 34Z', '#6f838d')}<path d="M217 168V208M222 124V208M227 86V208M232 40V208M241 102V208M246 144V208M251 184V208" stroke="#dcebef" stroke-width="1.200"/>
    ${dv(126, 124.3, 210, RED, 5)}${dv(270, 23.7, 210, RED, 5)}<path d="M126 124.300H214" stroke="${RED}" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${box(158, 0, 4, 280, WHITE)}
    ${B(80, 92, 'やく', RED, 12.5)}${B(80, 112, '381メートル', RED, 16)}${B(196, 62, '828', RED, 18)}${B(194, 80, 'メートル', RED, 13)}
    ${box(0, 226, 158, 54, BRN)}${box(162, 226, 158, 54, '#a0632f')}${B(79, 248, '1931ねん', WHITE, 17)}${B(79, 268, 'エンパイアステートビル', GOLD, 12)}${B(241, 248, '2010ねん', WHITE, 17)}${B(241, 268, 'ブルジュハリファ', GOLD, 13)}`);

  // ---------- にっぽんの いま（1メートル＝0.48） ----------
  add('bl-hist-japan-now', '320 288', 'にっぽんでいちばんたかいのは2023ねんのもりJPタワーでやく330メートル。とうきょうえきまえにやく385メートルのトーチタワーをけんせつちゅう', `
    ${bg(288, '#cfe3ec')}${cloud(46, 60, 0.8)}${city(226)}${GR(224, 64, '#a9ada6', '#c9cbc2')}
    ${box(34, 155.4, 38, 70.6, '#b7c9d2')}${box(65, 155.4, 7, 70.6, '#8fa6b2')}<path d="${rep(17, i => `M37 ${n1(159 + i * 4)}H63`)}" stroke="#4f7488" stroke-width="1.700"/>
    <path d="M132 226V92Q132 72 142 67.600H172Q182 72 182 92V226Z" fill="#7fa9c4"/><path d="M168 226V67.600H172Q182 72 182 92V226Z" fill="#5f8aa8"/><path d="${rep(8, i => `M133 ${84 + i * 18}Q157 ${90 + i * 18} 181 ${84 + i * 18}`)}M144 70V224M157 69V224M170 70V224" stroke="#cfe6ef" stroke-width="1.500" fill="none"/>
    <path d="M238 226V52L248 41.200H278L288 52V226Z" fill="#fff" fill-opacity=".45" stroke="#5d6c75" stroke-width="2" stroke-dasharray="5 4"/>
    ${box(240, 176, 46, 50, '#d9c7a4')}${frame([242, 263, 284], [142, 158, 174, 192, 210], 226, 5, 0, 0)}${mast(252, 128, 140, 6)}${crane(252, 128, 0.42, { a: 30, l: 60, k: 26 })}${stand([274, 138], 0.3, WK)}
    ${tree(18, 230, 0.7)}${tree(104, 230, 0.8)}${tree(212, 230, 0.8)}${tree(306, 230, 0.7)}
    ${dv(24, 155.4, 226, BLU, 4)}${dv(122, 67.6, 226, RED, 4)}${dv(305, 41.2, 226, '#5d6c75', 4)}
    ${tg(56, 136, '147メートル', null, null, 12)}${tg(154, 48, 'やく 330メートル', null, null, 12.5)}${tg(254, 22, 'やく 385メートル', null, null, 12)}${tg(255, 86, 'けんせつちゅう', null, null, 11.5)}${tg(134, 24, 'いちばん たかい', null, null, 11.5)}
    ${box(0, 234, 104, 54, TEAL)}${box(104, 234, 106, 54, NAVY)}${box(210, 234, 110, 54, '#5a5f58')}
    ${B(52, 255, 'かすみがせき', WHITE, 13)}${B(52, 275, '1968ねん', GOLD, 13.5)}${B(157, 255, 'もりJPタワー', WHITE, 13)}${B(157, 275, '2023ねん', GOLD, 13.5)}${B(265, 255, 'トーチタワー', WHITE, 13)}${B(265, 275, 'よてい', GOLD, 13.5)}`);
})();
