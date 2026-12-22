// 場面の図：まちのなか その47（ビルの ことば・あかい ランプ・ていそ）。部品は figures-zz-0kit.js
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
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a', har: 1 }, WG = { ...WK, top: '#7fae8c' };
  const brick = (id, c = '#b8604c', d = '#d9a08c') => `<defs><pattern id="${id}" width="20" height="14" patternUnits="userSpaceOnUse">${box(0, 0, 20, 14, c)}<path d="M0 .7H20M0 7.700H20M4 0V7M14 7V14" stroke="${d}" stroke-width="1.200"/></pattern></defs>`;
  const wins = (x, y, nx, ny, dx, dy, w, h, c = '#8fb8cb') => `<path fill="${c}" d="${rep(ny, j => rep(nx, i => `M${n1(x + i * dx)} ${n1(y + j * dy)}h${w}v${h}h${-w}z`))}"/>`;
  const car = (x, y, s, c, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-20 -6V-12H-14L-12 -21H6L8 -13H18Q21 -12 21 -6Z" fill="${c}"/><path d="M-10 -13L-9 -18.500H-3V-13ZM-1 -13V-18.500H4L5.500 -13Z" fill="#e3eef0"/><circle cx="-12" cy="-5" r="5" fill="#33363a"/><circle cx="13" cy="-5" r="5" fill="#33363a"/><circle cx="-12" cy="-5" r="2" fill="#c9cdc9"/><circle cx="13" cy="-5" r="2" fill="#c9cdc9"/></g>`;
  const ORG = '#e8742f';
  // ビル。(x, y) は ひだり うえ、yb は じめん。lit は よるに あかりの つく まど
  const bl = (x, y, w, yb, nx, ny, { c = '#d9cdb0', d = '#b8a988', g = '#86a9b8', e = '#f1ede0', s = 7, lit = 0, lc = '#f0cf73', wh = 0.56 } = {}) => {
    const u = (w - s - 6) / nx, f = (yb - y - 8) / ny, W = n1(u - 3.5), H = n1(f * wh), p = (i, j) => `M${n1(x + 5 + i * u)} ${n1(y + 8 + j * f)}h${W}v${H}h${-W}z`;
    return box(x, y, w, yb - y, c) + box(x + w - s, y, s, yb - y, d) + `<path fill="${g}" d="${rep(ny, j => rep(nx, i => p(i, j)))}"/>` + (lit ? `<path fill="${lc}" d="${rep(ny, j => rep(nx, i => ((i * 5 + j * 7 + i * j) % lit ? '' : p(i, j))))}"/>` : '') + box(x - 2, y - 1, w + 4, 4, e);
  };
  const RL = ['#e5533c', '#ffc4b3', '#ff6a4f'], WL = ['#fffdf4', '#ffffff', '#ffffff'];
  // ランプ。(x, y) は あしもと。b は ピカッと ひかる ながさ、off は きえて いる
  const lamp = (x, y, r, c = RL, { b = 0, off, base = '#8792aa', gl = 2.6 } = {}) => {
    const Y = n1(y - r * 1.5), ray = (a, z) => { const q = a * Math.PI / 180, k = r * 1.45; return `M${n1(x + k * Math.cos(q))} ${n1(Y + k * Math.sin(q))}L${n1(x + (k + z) * Math.cos(q))} ${n1(Y + (k + z) * Math.sin(q))}`; };
    return (off ? '' : `<circle cx="${x}" cy="${Y}" r="${n1(r * gl)}" fill="${c[2]}" opacity=".2"/><circle cx="${x}" cy="${Y}" r="${n1(r * (gl + 1) / 2)}" fill="${c[2]}" opacity=".34"/>`) + (b ? `<path d="${[0, 45, 90, 135, 180, 225, 270, 315].filter(a => a !== 90).map((a, i) => ray(a, a % 90 ? b * 0.65 : b)).join('')}" stroke="${c[2]}" stroke-width="${n1(Math.max(1.6, r * 0.32))}" stroke-linecap="round"/>` : '') + box(n1(x - r * 0.8), n1(y - r * 0.6), n1(r * 1.6), n1(r * 0.6), base) + `<circle cx="${x}" cy="${Y}" r="${r}" fill="${off ? '#8a5a58' : c[0]}"/>` + (off || c === WL ? '' : `<circle cx="${n1(x - r * 0.25)}" cy="${n1(Y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${c[1]}"/>`);
  };
  const OR = '#e8692f', WT = '#fdfaf0', OW = i => (i % 2 ? WT : OR);
  // ほそい てっとう。n だんに わけて、col(i) で うえから ぬる
  const tower = (x, a, b, wt, wb, n, col = () => '#75848c', sw = 1.8) => rep(n, i => {
    const h = (b - a) / n, y0 = a + i * h, y1 = y0 + h, w0 = (wt + (wb - wt) * i / n) / 2, w1 = (wt + (wb - wt) * (i + 1) / n) / 2, p = (s, w, y) => `${n1(x + s * w)} ${n1(y)}`;
    return `<path d="M${p(-1, w0, y0)}L${p(1, w0, y0)}L${p(1, w1, y1)}L${p(-1, w1, y1)}Z" fill="${col(i)}" fill-opacity=".28" stroke="${col(i)}" stroke-width="${sw}"/><path d="M${p(-1, w0, y0)}L${p(1, w1, y1)}M${p(1, w0, y0)}L${p(-1, w1, y1)}" stroke="${col(i)}" stroke-width="${n1(sw * 0.75)}"/>`;
  });
  // えんとつ。うえから n ぼんの おび
  const stack = (x, a, b, wt, wb, n) => { const w = t => (wt + (wb - wt) * t) / 2, h = (b - a) / n; return rep(n, i => mt(`M${n1(x - w(i / n))} ${n1(a + i * h)}H${n1(x + w(i / n))}L${n1(x + w((i + 1) / n))} ${n1(a + i * h + h)}H${n1(x - w((i + 1) / n))}Z`, OW(i))) + op(mt(`M${n1(x + wt * 0.18)} ${a}H${n1(x + wt / 2)}L${n1(x + wb / 2)} ${b}H${n1(x + wb * 0.18)}Z`, INK), 0.18) + `<ellipse cx="${x}" cy="${a}" rx="${n1(wt / 2)}" ry="${n1(wt * 0.14)}" fill="#6b4438"/>`; };
  const night = (id, h, a = '#26344f', b = '#5a6486') => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const stars = a => `<path d="${a.map(p => `M${p[0]} ${p[1]}h.1`).join('')}" stroke="#fff3d0" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;
  const plane = (x, y, s, r = 0, f = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s})"><path d="M22 -4L34 -20H40L37 -1Z" fill="#6a98bd"/><path d="M-36 2C-34 -5 -26 -8 -18 -8H24L38 -3C36 4 30 7 20 7H-26C-32 7 -36 6 -36 2Z" fill="#eef1f2"/><path d="M-36 2C-32 5 0 6 37 0C35 5 30 7 20 7H-26C-32 7 -36 6 -36 2Z" fill="#b9c4cc"/><path d="M-31 -4L-25 -7H-22V-2H-32Z" fill="#33425f"/><path d="M-14 -3.500H18" stroke="#5b7f96" stroke-width="3" stroke-dasharray="3 3.500"/><path d="M-6 2H10L26 16H18Z" fill="#8fa2b0"/></g>`;
  const NB = { c: '#4f6388', d: '#3a4a6b', g: '#33425f', e: '#7488ad', lit: 4 }, N2 = { c: '#5b6d8f', d: '#435372', g: '#3a4968', e: '#8294b5', lit: 5 };
  const NCITY = (y, c = '#3b4866') => mt(`M0 ${y}V${y - 40}H24V${y - 56}H52V${y - 30}H84V${y - 48}H112V${y - 26}H214V${y - 50}H240V${y - 34}H270V${y - 62}H298V${y - 42}H320V${y}Z`, c);
  const street = (y, h) => box(0, y, 320, h, '#a9ada6') + box(0, y, 320, 5, '#d6ccb6');
  const BOYU = { ...BOY, head: -14 }, KIDU = { ...KID, head: -14 };
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const TOP = '<path d="M-7 -33L-6.500 -46H7L8 -33Z" fill="#33363a"/><path d="M-11 -33H12" stroke="#33363a" stroke-width="2.500" stroke-linecap="round"/>', GENT = { top: '#4a5060', coat: '#3f4552', bottom: '#6b6a68', hair: '#4b3a30', ex: TOP }, KIMA = { robe: '#b5627f', obi: '#f0d9a0', hair: '#2f2b28', hat: 'bun' };

  // ---------- 31メートルの せん（1メートル＝1.7） ----------
  add('bl-look-31m-line', '320 262', 'まるのうちのあたらしいちょうこうそうビルは、ひくいぶぶんのたかさをむかしの31メートルののきのせんにそろえてある', `
    ${bg(262, '#cfe3ec')}${cloud(38, 34, 0.8)}${cloud(268, 52, 0.7)}${mt('M0 206V170H320V206Z', '#b4ccd5')}${street(204, 58)}
    ${bl(4, 151.3, 76, 204, 6, 8, { c: '#b5765c', d: '#955a44', g: '#e3cdb4', wh: 0.62 })}
    ${box(122, 18, 80, 134, '#8fb9cc')}${box(188, 18, 14, 134, '#6b98ae')}${mt('M122 96L160 18H176L122 128Z', '#b9d8e3')}<path d="${rep(17, i => `M122 ${26 + i * 7.6}H202`)}${rep(7, i => `M${132 + i * 10} 18V152`)}" stroke="#e8f1f3" stroke-width="1"/>${box(119, 15, 86, 5, '#e8eff1')}
    ${bl(92, 151.3, 142, 204, 11, 8, { c: '#e3d8be', d: '#bfb193', wh: 0.62 })}${box(148, 190, 30, 14, '#4f6f8c')}
    ${bl(246, 151.3, 70, 204, 6, 8, { c: '#c9c2ac', d: '#a59d86', wh: 0.62 })}
    <path d="M0 151.300H320" stroke="${RED}" stroke-width="3" stroke-dasharray="9 4"/>
    ${stand([68, 214], 0.8, { ...BOYU, armN: POINT })}${tree(240, 212, 0.55)}${car(196, 216, 0.5, '#c9634e')}
    ${tg(162, 60, 'たかい ぶぶん', null, null, 12.5)}${tg(162, 170, 'ひくい ぶぶん', null, null, 12.5)}${tg(65, 128, '31メートルの せん', 65, 151, 12)}${tg(280, 128, 'そろう', 262, 151, 12.5)}
    ${band2(262, 215, 'ひくい ぶぶんを むかしの せんに そろえる', 'まるのうちの あたらしい ビル', NAVY, 15)}`);

  // ---------- じしょの ビル ----------
  {
    const chip = (x, w, s, c, z) => `<rect x="${x}" y="14" width="${w}" height="30" rx="4" fill="${c}"/><rect x="${x + 3}" y="17" width="${w - 6}" height="24" rx="2" fill="#fff6df"/>${B(x + w / 2, 29 + z * 0.36, s, INK, z)}`;
    const L = (y, s, c = INK) => T(166, y, s, 12.5, c, 'start', 700);
    add('bl-w-biru', '320 244', 'ビルはビルディングのりゃくで、ふるくはビルヂングとかいた。じしょのいみは、てっきんコンクリートなどでつくったたかくておおきなたてもの', `
    ${bg(244, '#cfe0d6')}${box(0, 150, 320, 94, '#c39a6b')}${box(0, 150, 320, 5, '#dcb98c')}<path d="M0 190H320M0 224H320" stroke="#ad8456" stroke-width="1.500"/>
    ${chip(10, 88, 'ビルヂング', '#8a5a3a', 14)}${arrow(116, 29, 90, 12, ORG, 7)}${chip(120, 104, 'ビルディング', '#4a7d60', 14)}${arrow(244, 29, 90, 14, ORG, 7)}${chip(248, 62, 'ビル', '#c9634e', 18)}
    ${op(mt('M4 226L16 66H304L316 226Z', INK), 0.16)}${mt('M8 218L20 62H300L312 218Q236 210 160 222Q84 210 8 218Z', '#8f4334')}
    ${mt('M16 210L26 62Q96 52 160 66V216Q88 202 16 210Z', '#fdf6e3')}${mt('M304 210L294 62Q224 52 160 66V216Q232 202 304 210Z', '#f8eed5')}${mt('M160 66V216Q150 211 142 210L146 63Z', '#e6d8b8')}${mt('M160 66V216Q168 211 174 210L172 63Z', '#e6d8b8')}
    ${rep(3, i => box(34 - i, 80 + i * 14, 20, 3, '#cbbd9d')) + rep(3, i => box(33 - i, 87 + i * 14, 15, 3, '#cbbd9d'))}
    ${op(mt('M58 204L58 196H146V206Q100 200 58 204Z', '#5f9f7f'), 0.6)}${bl(64, 76, 62, 200, 4, 9, { c: '#cfd2ca', d: '#a3a79e', g: '#8fb8cb', s: 9 })}
    ${mt('M94 199L98 164L92 150L102 138L98 124L126 122V199Z', '#9a9d95')}<path d="M103 126V198M111 125V198M119 124V198M98 134H124M98 148H124M100 162H124M99 176H124M97 190H124" stroke="#a5583c" stroke-width="2.200"/>
    ${B(228, 84, 'ビル', '#c9634e', 17)}${L(110, 'てっきん')}${L(130, 'コンクリートなどで')}${L(150, 'つくった、')}${L(170, 'たかくて おおきな')}${L(190, 'たてもの')}
    ${tg(66, 228, 'じしょの いみ', null, null, 12.5)}`);
  }

  // ---------- まるビル ----------
  {
    const nm = (x, a, b) => T(x, 236, `まるのうち ビル<tspan style="fill:${GOLD};font-size:14.5px">${b}</tspan>ング`, 12, WHITE, 'middle', 700);
    const pl2 = (x, w, y, s, z) => box(x, y, w, 20, '#5a4636') + box(x + 2, y + 2, w - 4, 16, '#f6e6bf') + B(x + w / 2, y + 10 + z * 0.36, s, INK, z);
    add('bl-w-marubiru', '320 270', '1923ねんのまるのうちビルヂングはまるビルとよばれた。2002ねんのいまのまるビルはまるのうちビルディング', `
    ${box(0, 0, 158, 212, '#e6dfc6')}${box(162, 0, 158, 212, '#cfe3ec')}${cloud(36, 40, 0.7)}${cloud(186, 58, 0.55)}${cloud(304, 34, 0.5)}
    ${box(0, 206, 158, 16, '#bdb19a')}${box(162, 206, 158, 16, '#a9ada6')}${box(0, 204, 320, 4, '#d6ccb6')}
    ${bl(14, 122, 130, 206, 7, 7, { c: '#cbb48f', d: '#a99470', g: '#7f9aa3', wh: 0.6 })}${rep(3, i => `<path d="M${56 + i * 16} 206V190a6 6 0 0 1 12 0V206Z" fill="#5a4636"/>`)}
    ${box(206, 0, 74, 124, '#a9c3cf')}${box(266, 0, 14, 124, '#86a5b3')}<path d="${rep(16, i => `M210 ${5 + i * 7.6}H263`)}" stroke="#5f8296" stroke-width="3"/><path d="${rep(5, i => `M${219 + i * 9} 0V122`)}" stroke="#dbe8ec" stroke-width="1.500"/>
    ${bl(176, 122, 134, 206, 8, 7, { c: '#e0d3b4', d: '#b9aa87', g: '#7fa3b3', wh: 0.6 })}${box(224, 188, 34, 18, '#4f6f8c')}<path d="M241 188V206" stroke="#dff0f5" stroke-width="2"/>
    ${pl2(38, 82, 158, 'ビルヂング', 13.5)}${pl2(192, 98, 158, 'ビルディング', 13.5)}
    ${stand([28, 216], 0.62, GENT)}${stand([134, 216], 0.6, { ...KIMA, flip: -1 })}${stand([186, 216], 0.62, BOYU)}${stand([296, 216], 0.62, { ...KIDU, flip: -1 })}
    ${box(158, 0, 4, 270, WHITE)}${box(0, 218, 158, 52, '#7a5140')}${box(162, 218, 158, 52, NAVY)}
    ${nm(79, 0, 'ヂ')}${nm(241, 0, 'ディ')}${B(79, 258, '1923ねん', WHITE, 14.5)}${B(241, 258, '2002ねん', WHITE, 14.5)}
    ${tg(79, 92, 'まるビル', 79, 124, 13)}${tg(243, 92, 'いまの まるビル', null, null, 12.5)}`);
  }

  // ---------- スカイスクレーパーの うつりかわり ----------
  {
    const horse = `${mt('M-30 -4Q-42 -4 -46 8Q-38 2 -30 4Z', '#4a3226')}<path d="M-24 6L-36 18L-46 16M-20 8L-26 24L-38 28" stroke="#7a4d33" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16 6L30 14L40 8M14 8L24 22L36 24" stroke="#7a4d33" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${mt('M-32 2C-34 -12 -20 -13 -8 -10C2 -9 10 -12 16 -18L27 -32L33 -36L34 -31L46 -20Q48 -15 43 -14L32 -19L24 -2Q20 9 8 9L-14 8Q-26 13 -32 2Z', '#a36a45')}${mt('M12 -15L26 -34L31 -34L18 -10Z', '#4a3226')}${mt('M-31 4Q-10 0 22 2Q18 9 8 9L-14 8Q-26 13 -31 4Z', '#8a5638')}<circle cx="35" cy="-26" r="1.500" fill="${INK}"/>`;
    const col = (x, c, y, a, b) => box(x, 196, 105, 74, c) + B(x + 52.5, 217, y, WHITE, 16) + B(x + 52.5, 239, a, GOLD, 13) + B(x + 52.5, 257, b, GOLD, 13);
    add('bl-w-skyscraper', '320 270', 'スカイスクレーパーということばは、1789ねんきょうそうばのなまえ、1794ねんマストのいちばんうえのちいさなほ、1888ねんたかいたてもの', `
    ${box(0, 0, 105, 196, '#dfe6cf')}${box(107, 0, 106, 196, '#c5dfe8')}${box(215, 0, 105, 196, '#ead9c4')}
    ${mt('M0 132Q30 116 60 126T105 122V160H0Z', '#8bb18f')}${box(0, 148, 105, 48, '#a5c58a')}${box(0, 172, 105, 24, '#cdb288')}<path d="M0 140H105M12 140V156M46 140V156M80 140V156" stroke="${WHITE}" stroke-width="3.500"/>${shadow(50, 184, 36, 4)}${at(50, 154, -4, 1, horse)}
    ${box(107, 162, 106, 34, '#5f93b0')}<path d="M112 174q6 -4 12 0M190 170q6 -4 12 0M176 188q6 -4 12 0M122 190q6 -4 12 0" stroke="#a9cbdb" stroke-width="2" fill="none"/>
    ${mt('M118 158H204L194 178H130Z', '#7a4d33')}${mt('M118 158H204L202 163H120Z', '#b98f62')}<path d="M160 160V34M160 122L206 156M160 50L120 158" stroke="#6b4a33" stroke-width="1.200"/>${box(158.5, 34, 3, 126, '#6b4a33')}
    ${mt('M132 118H188Q194 136 188 152H132Q126 136 132 118Z', '#f6ecd4')}${mt('M138 88H182Q187 101 182 113H138Q133 101 138 88Z', '#f6ecd4')}${mt('M144 66H176Q180 75 176 84H144Q140 75 144 66Z', '#f6ecd4')}${op(mt('M172 118H188Q194 136 188 152H172ZM170 88H182Q187 101 182 113H170ZM167 66H176Q180 75 176 84H167Z', INK), 0.1)}
    ${mt('M150 48H170Q173 55 170 62H150Q147 55 150 48Z', '#f0a04a')}<circle cx="160" cy="55" r="17" fill="none" stroke="${RED}" stroke-width="3"/>
    ${mt('M215 196V150H236V132H250V196ZM292 196V140H320V196Z', '#c9b199')}${bl(240, 52, 58, 196, 5, 11, { c: '#b5765c', d: '#8f5543', g: '#e3cdb4', wh: 0.6 })}${box(236, 48, 66, 6, '#e0cba8')}${box(238, 152, 62, 4, '#e0cba8')}
    ${[105, 213].map(x => box(x, 0, 2, 270, WHITE)).join('')}
    ${col(0, '#5b7a52', '1789ねん', 'きょうそうばの', 'なまえ')}${col(107, NAVY, '1794ねん', 'マストの', 'てっぺんの ほ')}${col(215, '#8f4334', '1888ねん', 'たかい', 'たてもの')}
    ${tg(160, 18, 'スカイスクレーパーと よばれた もの', null, null, 13)}`);
  }

  // ---------- まてんろう ----------
  {
    const tile = (x, k) => op(`<rect x="${x + 3}" y="87" width="80" height="80" rx="6" fill="${INK}"/>`, 0.18) + `<rect x="${x}" y="83" width="80" height="80" rx="6" fill="#fff6df"/>${T(x + 40, 143, k, 56, '#36506b', 'middle', 700)}`;
    add('bl-w-matenrou', '320 246', 'まてんろうのまはこする、てんはそら、ろうはたかいたてもの。えいごとおなじいみになる', `
    ${bg(246, '#a9cfe0')}${box(0, 0, 320, 60, '#94c2d8')}${city(200, '#7ea9bd')}${mt('M104 200V176H136V188H180V170H212V200Z', '#7ea9bd')}
    ${cloud(34, 38, 1)}<path d="M58 22Q72 14 84 24M62 12Q76 4 90 16" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M104 74L72 50" stroke="#c9634e" stroke-width="14" stroke-linecap="round"/>${mt('M80 48L70 60Q58 56 52 46L46 38Q46 33 51 35L56 40L50 29Q51 24 56 27L63 36L60 26Q62 22 66 26L72 38Q74 34 78 35Q80 38 80 48Z', SK)}
    ${sun(160, 38, 17)}${cloud(138, 54, 0.7)}${cloud(186, 50, 0.6)}
    ${bl(250, 8, 36, 83, 3, 7, { c: '#e0d3b4', d: '#b9aa87', s: 6 })}${bl(228, 44, 20, 83, 2, 4, { c: '#c98a70', d: '#a3654e', s: 4 })}${bl(288, 52, 20, 83, 2, 3, { c: '#c9c2ac', d: '#a59d86', s: 4 })}
    ${tile(14, '摩')}${tile(120, '天')}${tile(226, '楼')}
    ${tg(54, 181, 'こする', null, null, 14)}${tg(160, 181, 'そら', null, null, 14)}${tg(264, 181, 'たかい たてもの', null, null, 12)}
    ${band2(246, 197, '「そらを こする たかい たてもの」', '＝ スカイスクレーパーと おなじ いみ', NAVY, 16)}`);
  }

  // ---------- こうそうと ちょうこうそう（1メートル＝2.5） ----------
  add('bl-w-height-lines', '320 272', 'たかさ31メートルをこえるとこうそうけんちくぶつ、60メートルをこえるとちょうこうそうけんちくぶつ', `
    ${bg(272, '#cfe3ec')}${cloud(40, 32, 0.7)}${mt('M0 206V168H40V184H84V206ZM196 206V160H320V206Z', '#b4ccd5')}${street(206, 66)}
    ${bl(98, 153.5, 44, 206, 3, 5, { c: '#c9c2ac', d: '#a59d86' })}${bl(154, 93.5, 56, 206, 4, 11, { c: '#d9b083', d: '#b28a5e' })}${bl(238, 26, 58, 206, 5, 18, { c: '#a9c3cf', d: '#7f9fae', g: '#5f8296', e: '#e8eff1' })}
    <path d="M4 128.500H316" stroke="${BLU}" stroke-width="2.600" stroke-dasharray="8 4"/><path d="M4 56H316" stroke="${RED}" stroke-width="2.600" stroke-dasharray="8 4"/>
    ${dv(14, 128.5, 206, BLU, 5)}${dv(64, 56, 206, RED, 5)}
    ${tg(47, 146, '31メートル', null, null, 12.5, BLU)}${tg(100, 74, '60メートル', null, null, 12.5)}
    ${tg(182, 78, 'こうそう', 182, 95, 13)}${tg(266, 14, 'ちょうこうそう', 266, 30, 12.5)}
    ${stand([222, 212], 0.24, BOY)}${tree(148, 210, 0.45)}${tree(306, 210, 0.45)}
    ${box(0, 218, 320, 54, NAVY)}${B(160, 240, '31メートルを こえると こうそう', '#a9d4ee', 15)}${B(160, 261, '60メートルを こえると ちょうこうそう', '#ffb9a6', 15)}`);

  // ---------- 31と 60の ひみつ（1メートル＝2.2） ----------
  add('bl-w-31-60', '320 262', '31メートルはむかしのたかさのじょうげん100しゃくとおなじ。60メートルはあかいランプがいるたかさとおなじ', `
    ${night('bl-w-31-60-n', 206)}${box(0, 0, 158, 206, '#e6dfc6')}${cloud(40, 74, 0.7)}${stars([[178, 24], [196, 70], [186, 122], [300, 30], [308, 96], [214, 40]])}
    ${box(0, 202, 158, 14, '#bdb19a')}${box(162, 202, 158, 14, '#2f3646')}${mt('M162 202V176H190V188H212V202ZM290 202V170H320V202Z', '#3b4866')}
    ${bl(52, 133.8, 88, 202, 6, 8, { c: '#cbb48f', d: '#a99470', g: '#7f9aa3', wh: 0.6 })}<path d="M42 133.800H150" stroke="${RED}" stroke-width="3" stroke-dasharray="7 4"/>
    ${rep(10, i => box(30, n1(133.8 + i * 6.82), 10, 6.8, i % 2 ? '#f6e6bf' : '#b98f62'))}
    ${stand([16, 208], 0.55, GENT)}
    ${bl(228, 70, 58, 202, 5, 15, NB)}${lamp(257, 70, 6, RL)}${dv(210, 70, 202, '#ff8f78', 5)}${stand([302, 210], 0.55, { ...BOYU, flip: -1 })}
    ${box(158, 0, 4, 262, WHITE)}${tg(79, 22, '31メートル', null, null, 15)}${tg(241, 22, '60メートル', null, null, 15)}
    ${tg(82, 108, '100しゃくの ものさし', 35, 137, 12)}
    ${box(0, 212, 158, 50, '#7a5140')}${box(162, 212, 158, 50, NAVY)}
    ${B(79, 233, 'むかしの じょうげん', WHITE, 13.5)}${B(79, 252, '100しゃく', GOLD, 14.5)}${B(241, 233, 'あかい ランプが', WHITE, 13.5)}${B(241, 252, 'いる たかさ', GOLD, 14.5)}`);

  // ---------- かんばんを さがす ----------
  {
    const ent = (x, w, c, d, dr, s, z, sc) => box(x, 0, w, 192, c) + box(x + w - 6, 0, 6, 192, d) + rep(3, i => box(n1(x + 8 + i * (w - 20) / 3), 0, n1((w - 20) / 3 - 5), 34, '#8fb8cb') + box(n1(x + 8 + i * (w - 20) / 3), 22, n1((w - 20) / 3 - 5), 12, '#b9d8e3')) + box(x, 42, w, 5, d) + dr + op(box(x + 5, 65, w - 12, 30, INK), 0.2) + box(x + 3, 61, w - 12, 30, sc) + box(x + 6, 64, w - 18, 24, '#fff6df') + B(x + 3 + (w - 12) / 2, 76 + z * 0.36, s, INK, z);
    add('bl-look-signs', '320 252', 'まちのビルのなまえのかんばんで、ビル、ビルディング、ビルヂングをさがす', `
    ${ent(0, 104, '#8fb0c0', '#6b8fa1', box(20, 104, 58, 88, '#e8eff1') + box(24, 108, 50, 84, '#5b8296') + mt('M24 164L58 108H70L24 184Z', '#8fb8cb') + box(47.5, 108, 3, 84, '#e8eff1'), 'ビル', 18, '#c9634e')}
    ${ent(106, 108, '#d9cdb0', '#b8a988', box(126, 100, 62, 6, '#8a7a5f') + box(130, 106, 54, 86, '#4f6f8c') + box(134, 110, 22, 82, '#a9ccd9') + box(159, 110, 21, 82, '#8fb8cb'), 'ビルディング', 14, '#4a7d60')}
    ${ent(216, 104, '#b5654f', '#8f4a39', `<path d="M238 192V128a25 25 0 0 1 50 0V192Z" fill="#e3cdb4"/><path d="M243 192V129a20 20 0 0 1 40 0V192Z" fill="#6b4433"/>` + box(262, 110, 2.5, 82, '#4a2f24') + box(247, 134, 12, 24, '#8a5a42') + box(267, 134, 12, 24, '#8a5a42'), 'ビルヂング', 15, '#8a5a3a')}
    ${box(0, 190, 320, 62, '#cfc5ae')}${box(0, 190, 320, 4, '#b3a88e')}
    ${shadow(106, 202, 13, 3)}${shadow(212, 202, 13, 3)}${stand([106, 201], 1.05, { ...KIDU, armN: POINT })}${stand([212, 201], 1.12, { ...BOYU, armN: [[1, -13], [6, -8], [12, -11]], ex: '<path d="M11 -18l9 2l-2 10l-9 -2z" fill="#fdf6e3"/><path d="M12 -14l5 1M12 -11l4 1" stroke="#8a9aa3" stroke-width="1"/>' })}
    ${band2(252, 204, 'なまえの かんばんを さがそう', 'どれが おおい？', NAVY, 17)}`);
  }

  // ---------- そらを こする ----------
  add('bl-w-scrape', '320 262', 'スカイスクレーパーは、そら（スカイ）をこするもの（スクレーパー）といういみ', `
    ${bg(262, '#a9d0e2')}${box(0, 0, 320, 78, '#6fa9c6')}<path d="M0 78Q20 70 40 78T80 78T120 78T160 78T200 78T240 78T280 78T320 78V92H0Z" fill="#8bbdd5"/>
    ${cloud(40, 96, 0.9)}${cloud(288, 128, 0.7)}${mt('M0 214V168L34 160V214ZM60 214V184L96 178V214ZM222 214V176L262 182V214ZM284 214V158L320 166V214Z', '#7ea9bd')}
    ${mt('M134 46H176L196 214H114Z', '#e6dcc6')}${mt('M176 46L190 52L222 214H196Z', '#b8a988')}<path d="${rep(15, i => { const t = (i + 0.6) / 15.6, y = n1(46 + t * 168), a = 134 - 20 * t + 5, b = 176 + 20 * t - 4; return `M${n1(a)} ${y}H${n1(b)}`; })}" stroke="#6f9bb0" stroke-width="5.500"/><path d="M144.500 46L134.500 214M155 46V214M165.500 46L175.500 214" stroke="#e6dcc6" stroke-width="3"/>${mt('M130 42H180L194 49L190 54L176 47H132Z', '#f6efdc')}
    <path d="M96 58Q155 18 214 58" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M108 38Q155 8 202 38" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/>${mt('M224 65L205 62L217 47Z', WHITE)}${mt('M86 65L105 62L93 47Z', WHITE)}
    ${tg(50, 22, 'スカイ＝そら', null, null, 13)}${tg(250, 104, 'スクレーパー', 178, 78, 13)}${tg(262, 127, '＝こする もの', null, null, 12.5)}
    ${GR(210, 10, '#7fa98a', '#94bb9c')}${stand([60, 214], 0.7, { ...KIDU, armN: POINT })}
    ${cap(262, 216, 'そらを こする もの', NAVY, 19)}`);

  // ---------- パイロットが みる ----------
  add('bl-light-60m', '320 268', 'じめんからたかさ60メートルいじょうのものには、こうくうしょうがいとうをつける。みているのはパイロット', `
    ${night('bl-light-60m-n', 268)}${stars([[60, 30], [110, 22], [96, 66], [230, 26], [270, 52], [210, 70], [40, 60]])}
    ${NCITY(150)}${wins(8, 118, 10, 3, 10, 10, 4, 4, '#8a8568')}${wins(222, 120, 9, 2, 10, 10, 4, 4, '#b39f62')}${box(0, 148, 320, 40, '#2f3646')}
    ${bl(142, 52, 46, 152, 4, 10, NB)}${lamp(165, 52, 7, RL, { b: 9 })}${dv(126, 52, 152, '#ffe2a8', 5)}
    ${mt('M0 0H320V268H0ZM16 14Q12 100 28 164H292Q308 100 304 14Z', '#59636b').replace('/>', ' fill-rule="evenodd"/>')}${mt('M16 14Q12 100 28 164L34 164Q19 100 23 14Z', '#7d8890')}${box(0, 0, 320, 10, '#424b52')}
    ${mt('M0 172Q160 152 320 172V268H0Z', '#39424a')}<path d="M0 173Q160 153 320 173" stroke="#6f7b83" stroke-width="3" fill="none"/>
    ${[112, 146, 180].map((x, i) => `<circle cx="${x}" cy="188" r="12" fill="#232a30"/><circle cx="${x}" cy="188" r="9.500" fill="${['#4a7d8a', '#54606a', '#4a7d60'][i]}"/><path d="M${x} 188L${x + 5 - i * 4} 181" stroke="${WHITE}" stroke-width="1.800" stroke-linecap="round"/>`).join('')}
    ${[60, 244].map(x => `<path d="M${x - 34} 224Q${x - 32} 190 ${x - 10} 186H${x + 10}Q${x + 32} 190 ${x + 34} 224Z" fill="#e9eef0"/>${box(x - 7, 172, 14, 18, '#e0b48f')}<path d="M${x - 28} 196h16M${x + 12} 196h16" stroke="#36506b" stroke-width="5"/><circle cx="${x}" cy="158" r="17" fill="#4b3a30"/><path d="M${x - 17} 158A17 17 0 0 1 ${x + 17} 158" stroke="#20262c" stroke-width="4" fill="none"/><rect x="${x - 22}" y="152" width="8" height="15" rx="3.500" fill="#20262c"/><rect x="${x + 14}" y="152" width="8" height="15" rx="3.500" fill="#20262c"/>`).join('')}
    ${tg(74, 92, '60メートル', 126, 98, 12.5)}${tg(74, 114, 'いじょう', null, null, 12.5)}${tg(246, 124, 'パイロット', 244, 146, 12.5)}
    ${band2(268, 218, 'たかい ものに あかい ランプを つける', 'みて いるのは パイロット', NAVY, 15.5)}`);

  // ---------- つけなくて よい とき ----------
  add('bl-light-exempt', '320 264', 'ちかくにもっとたかいやまや、ランプのついたもっとたかいビルがあるときは、つけなくてよいことがある', `
    ${night('bl-light-exempt-n', 264, '#2e3c5c', '#8a7f9a')}${stars([[20, 26], [120, 18], [146, 70], [196, 40], [300, 24], [168, 26]])}<circle cx="30" cy="82" r="13" fill="#f6e7b8"/><circle cx="36" cy="78" r="11" fill="#48506f"/>
    ${mt('M0 176Q40 130 70 96Q84 74 98 60Q112 78 124 104Q150 150 190 206H0Z', '#4f7a68')}${mt('M98 60Q112 78 124 104Q150 150 190 206H120Q116 150 104 116Q110 90 98 60Z', '#3b5f55')}<path d="M20 190l8 -16l8 16zM46 170l8 -16l8 16zM70 194l8 -16l8 16zM92 150l8 -16l8 16zM138 196l7 -14l7 14z" fill="#2f5148"/>
    ${box(0, 204, 320, 60, '#2f3646')}${bl(176, 128, 46, 206, 4, 8, N2)}${bl(246, 58, 50, 206, 4, 14, NB)}${lamp(271, 58, 7, RL)}
    <circle cx="199" cy="114" r="8.500" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>
    ${tg(98, 40, 'もっと たかい やま', 98, 63, 12.5)}${tg(246, 17, 'もっと たかい ビル', null, null, 12.5)}${tg(200, 90, 'ランプ なし', 199, 114, 12.5)}
    ${tree(20, 212, 0.6, '#3f6f63')}${tree(236, 212, 0.5, '#3f6f63')}
    ${band2(264, 214, 'つけなくて よい ことも ある', 'ちかくに もっと たかい ものが ある とき', NAVY, 17)}`);

  // ---------- 4しゅるい ----------
  {
    const pole = (x, y) => box(x - 14, y, 28, 5, '#8792aa') + box(x - 3, y + 5, 6, 132 - y, '#6b7892') + `<path d="M${x - 12} ${y + 5}L${x} ${y + 18}L${x + 12} ${y + 5}" stroke="#6b7892" stroke-width="2.500" fill="none"/>`;
    const nm = (x, a, b, c, d) => B(x, 160, a, WHITE, 12.5) + (b ? B(x, 177, b, WHITE, 12.5) : '') + B(x, 204, c, GOLD, 13.5) + B(x, 222, d, GOLD, 13.5);
    add('bl-light-types', '320 236', 'しょうがいとうは4しゅるい。こうこうど（しろくぴかっ）、ちゅうこうどはくしょく（しろくぴかっ）、ちゅうこうどせきしょく（あかくついたりきえたり）、ていこうど（あかくずっとつく）', `
    ${night('bl-light-types-n', 236)}${stars([[12, 20], [82, 28], [158, 14], [242, 22], [308, 18], [310, 92], [80, 112]])}${NCITY(138)}
    ${[40, 120, 280].map(x => pole(x, 98)).join('')}${pole(200, 104)}${lamp(40, 98, 15, WL, { b: 11, gl: 2.2 })}${lamp(120, 98, 10, WL, { b: 11, gl: 2.4 })}${lamp(200, 104, 10, RL, { b: 8, gl: 2.4 })}${lamp(280, 98, 6.5, RL)}
    ${lamp(200, 46, 10, RL, { off: 1 })}<path d="M181 38Q170 56 180 74M219 74Q230 56 220 38" stroke="${GOLD}" stroke-width="3" fill="none" stroke-linecap="round"/>${mt('M184 79L176 77L183 69ZM216 33L224 35L217 43Z', GOLD)}
    ${box(0, 136, 320, 100, NAVY)}${box(0, 184, 320, 52, '#2b4058')}<path d="M80 144V230M160 144V230M240 144V230" stroke="#6f8aa3" stroke-width="1.500"/>
    ${nm(40, 'こうこうど', '', 'しろく', 'ピカッ')}${nm(120, 'ちゅうこうど', 'はくしょく', 'しろく', 'ピカッ')}${nm(200, 'ちゅうこうど', 'せきしょく', 'ついたり', 'きえたり')}${nm(280, 'ていこうど', '', 'あかく', 'ずっと')}`);
  }

  // ---------- ひると よるの しろい ひかり ----------
  {
    const t = x => tower(x, 104, 204, 14, 40, 4, () => '#8a99a1', 2.4) + box(x - 12, 100, 24, 5, '#9aa8af');
    add('bl-light-day-night', '320 262', 'しろいひかりはそらのあかるさでつよさをかえる。よるは1500から2500カンデラ、あかるいひるはこうこうどで15まんから25まんカンデラ', `
    ${night('bl-light-day-night-n', 206)}${box(0, 0, 158, 206, '#7db3d0')}${sun(28, 34, 13)}${cloud(134, 160, 0.6, '#d3e6ee')}${cloud(22, 146, 0.6, '#d3e6ee')}${stars([[178, 60], [194, 118], [288, 76], [304, 138], [206, 84], [280, 40]])}
    ${mt('M0 206V188Q40 170 80 184T158 178V206Z', '#5f9f7f')}${mt('M162 206V184Q200 172 240 184T320 176V206Z', '#33453f')}
    ${t(80)}${t(241)}${lamp(80, 100, 17, WL, { b: 22, gl: 2.4 })}${lamp(241, 100, 6, WL, { b: 0, gl: 2.4 })}
    ${box(158, 0, 4, 262, WHITE)}${tg(112, 20, 'ひる', null, null, 14)}${tg(241, 20, 'よる', null, null, 14)}
    ${box(0, 204, 158, 58, '#35708f')}${box(162, 204, 158, 58, NAVY)}
    ${box(0, 245, 320, 17, '#2b4058')}${B(79, 222, '15まん〜25まん', WHITE, 15)}${B(241, 222, '1500〜2500', WHITE, 15)}${B(79, 239, 'カンデラ（こうこうど）', GOLD, 12)}${B(241, 239, 'カンデラ', GOLD, 12)}${T(160, 257.5, 'カンデラ＝ひかりの つよさ', 12, WHITE)}`);
  }

  // ---------- ビルは あかだけ ----------
  add('bl-light-building-red', '320 268', 'ビルにつけるのはあかだけ。ちゅうこうどせきしょくとていこうどのくみあわせか、ていこうどだけ。しろいひかりはほそいてっとうにつける', `
    ${night('bl-light-building-red-n', 268)}${stars([[14, 60], [140, 24], [206, 60], [226, 110], [308, 88], [126, 90]])}${NCITY(210)}${box(0, 208, 320, 60, '#2f3646')}
    ${bl(16, 98, 92, 210, 7, 11, NB)}${lamp(26, 98, 7.5, RL, { b: 6 })}${lamp(98, 98, 7.5, RL, { b: 6 })}${lamp(62, 98, 4.5, RL)}
    ${bl(132, 146, 76, 210, 6, 6, N2)}${lamp(140, 146, 4.5, RL)}${lamp(200, 146, 4.5, RL)}
    ${tower(268, 74, 210, 6, 26, 8, () => '#94a2ae', 1.8)}${lamp(268, 74, 9, WL, { b: 13, gl: 2.4 })}
    ${tg(88, 24, 'ちゅうこうど ＋ ていこうど', null, null, 12)}<path d="M50 34L28 74M88 34L62 86" stroke="${WHITE}" stroke-width="1.300"/>
    ${tg(170, 118, 'ていこうどだけ', null, null, 12)}${tg(268, 24, 'てっとう', null, null, 12.5)}
    ${band2(268, 218, 'ビルに つけるのは あかだけ', 'しろい ひかりは ほそい てっとう', NAVY, 17)}`);

  // ---------- きあかと しろの しましま ----------
  add('bl-light-stripes', '320 268', 'たかさにくらべてはばがとてもほそいてっとうやえんとつは、てっぺんからきあかとしろをこうごにおびにぬる', `
    ${bg(268, '#8fbdd3')}${cloud(150, 40, 0.8, '#d5e6ec')}${cloud(306, 80, 0.6, '#d5e6ec')}${mt('M0 212V176Q44 150 96 172T200 162T320 170V212Z', '#6f9f86')}${GR(208, 60, '#b9ad92', '#cfc5ae')}
    ${box(12, 178, 112, 32, '#a9b0ab')}${box(12, 178, 112, 5, '#dfe3de')}${wins(20, 190, 3, 1, 14, 0, 9, 9, '#5f7f92')}${wins(88, 190, 2, 1, 14, 0, 9, 9, '#5f7f92')}
    ${stack(72, 38, 210, 13, 17, 7)}${mt('M70 34Q60 26 68 20Q64 10 76 10Q90 8 88 18Q94 26 84 28Q80 34 74 34Z', '#f1f3f0')}
    ${box(232, 206, 32, 5, '#9aa3a0')}${tower(248, 38, 208, 9, 17, 7, OW, 3)}
    ${tg(114, 60, 'えんとつ', 78, 72, 13)}${tg(206, 60, 'てっとう', 245, 72, 13)}
    ${tg(160, 112, 'はばが たかさの', null, null, 12.5)}${tg(160, 135, '10ぶんの1 いか', null, null, 12.5)}
    ${stand([286, 214], 0.5, { ...BOYU, flip: -1, armN: POINT })}
    ${band2(268, 218, 'てっぺんから きあか・しろ・きあか…', 'ほそい ものを ひるも みえるように', NAVY, 16)}`);

  // ---------- 7ほん・9ほん・11ぽん（1ぽん＝30メートル＝16） ----------
  add('bl-light-seven', '320 272', 'おびのはばは、たかさ210メートルいかならたかさの7ぶんの1で7ほん。それよりたかいものは9ほん、11ほんとわける', `
    ${bg(272, '#8fbdd3')}${cloud(30, 40, 0.7, '#d5e6ec')}${cloud(214, 40, 0.6, '#d5e6ec')}${box(0, 186, 320, 30, '#5f93b0')}<path d="M10 192h16M190 194h18M120 192h14" stroke="#a9cbdb" stroke-width="2"/>${GR(206, 66, '#b9ad92', '#cfc5ae')}
    ${[[96, 7, 11], [164, 9, 14], [228, 11, 17]].map(([x, n, w]) => box(x - 20, 196, 40, 12, '#a9b0ab') + box(x - 20, 196, 40, 3, '#dfe3de') + stack(x, 208 - n * 16, 208, w - 2, w + 1, n)).join('')}
    ${dv(70, 96, 208, RED, 5)}${tg(35, 138, '210', null, null, 13)}${tg(35, 160, 'メートル', null, null, 11.5)}
    ${tg(96, 78, '7ほん', null, null, 14)}${tg(164, 46, '9ほん', null, null, 14)}${tg(228, 16, '11ほん', null, null, 14)}
    <path d="M240 33.500h9M240 46.500h9M249 33.500V46.500" stroke="${INK}" stroke-width="1.800"/>${tg(278, 66, '1ぽんは', 249, 40, 11.5)}${tg(278, 88, '30メートル', null, null, 11.5)}${tg(278, 110, 'いか', null, null, 11.5)}
    ${band2(272, 220, '210メートルまでは 7とうぶん', 'もっと たかい ものは 9ほん、11ほん…', NAVY, 17)}`);

  // ---------- しろい ひかりなら ぬらなくて いい ----------
  add('bl-light-white-no-paint', '320 262', 'しろいせんこうのランプをつければ、ひるでもみえるので、てっとうをぬらなくてよい', `
    ${bg(262, '#6fa9c6')}${box(0, 120, 320, 90, '#8fc0d6')}${cloud(36, 34, 0.8, '#cfe3ec')}${cloud(196, 130, 0.7, '#dcebf1')}${mt('M0 212V178L48 138L92 174L150 146L214 180L270 140L320 172V212Z', '#6f9f86')}${mt('M48 138L92 174L80 212H52ZM270 140L320 172V212H280Z', '#5b8a72')}
    <path d="M0 116Q50 138 106 116M0 140Q50 160 104 140M106 116Q200 158 320 138M106 140Q200 180 320 160" stroke="#4f5d65" stroke-width="1.200" fill="none"/>
    ${tower(106, 66, 212, 9, 42, 7, () => '#64737b', 2.2)}<path d="M82 116H130L106 108ZM78 140H134L106 131Z" fill="#7d8b93" stroke="#64737b" stroke-width="2"/>${lamp(106, 66, 13, WL, { b: 17, gl: 2.4 })}
    ${plane(258, 50, 0.95, 4)}
    ${tg(258, 94, 'ひるでも みえる', null, null, 13)}${tg(52, 86, 'しろい ひかり', 97, 52, 12)}${tg(214, 190, 'ぬって いない てっとう', 121, 172, 12)}
    ${GR(208, 8, '#7fa98a', '#94bb9c')}${cap(262, 214, 'しろく ひかれば、ぬらなくて いい', NAVY, 17)}`);

  // ---------- ビルの ぬりわけ（1メートル＝8） ----------
  add('bl-light-building-no-paint', '320 258', 'ビルははばがひろくひるもよくみえるのでぬらなくてよい。ただしおくじょうのとうが10.5メートルいじょうなら7とうぶんにぬる', `
    ${bg(258, '#8fbdd3')}${cloud(96, 40, 0.9, '#d5e6ec')}${cloud(300, 74, 0.6, '#d5e6ec')}${city(208, '#7fa9bd')}
    ${box(14, 96, 128, 112, '#e0d3b4')}${box(128, 96, 14, 112, '#b9aa87')}${wins(22, 110, 5, 3, 21, 32, 16, 18, '#6f9bb0')}${box(10, 92, 136, 6, '#f1ede0')}${box(40, 80, 34, 12, '#b9b3a2')}${box(40, 80, 34, 3, '#d9d4c5')}
    ${box(170, 138, 138, 70, '#a9c3cf')}${box(294, 138, 14, 70, '#7f9fae')}${wins(178, 152, 5, 2, 23, 30, 18, 17, '#4f7488')}${box(166, 134, 146, 6, '#e8eff1')}
    ${rep(7, i => box(196, 50 + i * 12, 22, 12, OW(i)))}${op(box(210, 50, 8, 84, INK), 0.16)}${dv(232, 50, 134, RED, 5)}
    ${stand([260, 134], 0.33, WK)}
    ${tg(78, 68, 'ぬらない', null, null, 14)}${tg(207, 32, 'おくじょうの とう', null, null, 12.5)}${tg(276, 54, '10.5', null, null, 14)}${tg(276, 77, 'メートル', null, null, 12)}${tg(276, 100, 'いじょう', null, null, 12)}
    ${band2(258, 208, 'ビルは ひろいから ぬらない', 'おくじょうの とうは 7とうぶんに ぬる', NAVY, 17)}`);

  // ---------- ランプの れきし ----------
  {
    const H = 64, row = (i, y, c, a, b, p) => `<svg y="${i * H}" width="96" height="${H - 2}">${p}</svg>` + box(96, i * H, 224, H - 2, c) + T(106, i * H + 20, y, 16, GOLD, 'start', 700) + T(106, i * H + 39, a, 12.5, WHITE, 'start', 700) + T(106, i * H + 55, b, 12.5, WHITE, 'start', 700);
    const gr = c => box(0, 56, 96, 8, c), day = `${box(0, 0, 96, 64, '#7db3d0')}${mt('M0 64V48Q30 38 96 50V64Z', '#6f9f86')}`, nt = box(0, 0, 96, 64, '#34425f');
    add('bl-light-history', `320 ${H * 5 - 2}`, 'こうくうしょうがいとうのれきし。1960ねんにぎむになり、1980ねん、2000ねん、2001ねん、2003ねんにきまりがかわった', `
    ${bg(H * 5, WHITE)}
    ${row(0, '1960ねん', NAVY, '60メートル いじょうに', 'ランプと ぬりわけを ぎむに', box(0, 0, 96, 64, '#c98f86') + box(0, 0, 96, 26, '#a97f92') + tower(34, 19, 58, 4, 10, 7, OW, 1.8) + stack(66, 18, 58, 5, 7, 7) + lamp(34, 19, 4, RL) + lamp(66, 18, 4, RL) + gr('#6b5a5a'))}
    ${row(1, '1980ねん', TEAL, 'しろい ひかり（こうこうど）で', 'てっとうを ぬらなくて よく', day + tower(48, 24, 60, 4, 12, 5, () => '#56656d', 1.5) + lamp(48, 24, 6, WL, { b: 8, gl: 2.2 }))}
    ${row(2, '2000ねん', NAVY, 'ちゅうこうど はくしょくの', 'きじゅんが できる', day + tower(48, 32, 60, 4, 10, 4, () => '#56656d', 1.5) + lamp(48, 32, 4, WL, { b: 5, gl: 2.2 }))}
    ${row(3, '2001ねん', TEAL, 'こうそうビルの ランプを', 'へらせるように', nt + bl(6, 20, 34, 58, 4, 5, { ...NB, s: 4 }) + bl(56, 20, 34, 58, 4, 5, { ...NB, s: 4 }) + [8, 18, 28, 38].map(x => lamp(x, 20, 2.6, RL, { gl: 2 })).join('') + [58, 88].map(x => lamp(x, 20, 2.6, RL, { gl: 2 })).join('') + arrow(54, 38, 90, 9, GOLD, 5) + gr('#262f42'))}
    ${row(4, '2003ねん', NAVY, 'ライトアップで けしても', 'よい ことに', nt + mt('M16 58L30 10H66L80 58Z', '#6b7596') + bl(32, 14, 32, 58, 4, 6, { c: '#ffe6a8', d: '#e0b867', g: '#c98f4a', e: '#fff6d8', s: 5 }) + lamp(48, 14, 2.8, RL, { off: 1 }) + `<path d="M20 57h6M70 57h6" stroke="#fff6d8" stroke-width="4" stroke-linecap="round"/>` + gr('#262f42'))}`);
  }

  // ---------- 45メートルから 90メートルへ（1メートル＝1.4） ----------
  add('bl-light-2003', '320 262', '2003ねんから、150メートルみまんのビルのていこうどのランプのかんかくを45メートルから90メートルにひろげた。ライトアップでよくみえればけしてよい', `
    ${night('bl-light-2003-n', 262)}${stars([[18, 60], [150, 20], [160, 70], [300, 62], [152, 44]])}${NCITY(210)}
    ${[10, 180].map(x => bl(x, 110, 130, 214, 11, 8, { ...NB, s: 6 })).join('')}
    ${[12, 75, 138].map(x => lamp(x, 110, 5, RL)).join('')}${[182, 308].map(x => lamp(x, 110, 5, RL)).join('')}
    ${dh(14, 73, 80, '#ffe2a8', 5)}${dh(77, 136, 80, '#ffe2a8', 5)}${dh(182, 308, 80, '#ffe2a8', 5)}${arrow(172, 150, 90, 16, ORG, 9)}
    ${tg(75, 58, '45メートルごと', null, null, 13)}${tg(245, 58, '90メートルごと', null, null, 13)}${tg(75, 24, 'まえ', null, null, 13)}${tg(245, 24, '2003ねんから', null, null, 13)}
    ${tg(160, 192, '150メートルより ひくい ビル', null, null, 12.5)}
    ${band2(262, 212, 'ランプを へらせるように なった', 'ライトアップで みえれば けしても よい', NAVY, 17)}`);

  // ---------- まどから みわける ----------
  add('bl-look-light', '320 266', 'よる、あかいランプがてんめつしているか、ずっとついているかみわける。10びょうかぞえると3から10かいくらい', `
    ${night('bl-look-light-n', 214)}${stars([[34, 40], [130, 34], [150, 74], [206, 44], [118, 100]])}${NCITY(200)}
    ${bl(38, 88, 58, 216, 5, 10, N2)}${lamp(67, 88, 6, RL)}${bl(142, 74, 56, 216, 5, 11, NB)}${lamp(170, 74, 8, RL, { b: 10 })}
    ${mt('M0 0H320V218H0ZM14 14V196H222V14Z', '#e3cdb0').replace('/>', ' fill-rule="evenodd"/>')}<path d="M14 14H222V196H14ZM118 14V196" stroke="${WHITE}" stroke-width="6" fill="none"/>${box(6, 194, 224, 9, '#f6efdc')}${mt('M222 6H242Q234 100 244 206H226Q230 100 222 6Z', '#7fae9a')}
    ${tg(67, 50, 'ずっと？', null, null, 13)}${tg(170, 32, 'てんめつ？', null, null, 13)}
    <circle cx="281" cy="64" r="28" fill="#8a5a3a"/><circle cx="281" cy="64" r="24" fill="#fff6df"/><path d="M281 64L281 42A22 22 0 0 1 300 53Z" fill="#f0a04a"/><path d="M281 64V44M281 42v3M303 64h-3M281 86v-3M259 64h3" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><circle cx="281" cy="64" r="3" fill="${RED}"/>
    ${tg(281, 106, '10びょう', null, null, 13)}
    ${kid(262, 186, 1.5, { ...KID, flip: -1, head: -10, armN: POINT })}
    ${band2(266, 216, '10びょう かぞえて みよう', 'てんめつなら 3〜10かい くらい', NAVY, 17)}`);

  // ---------- すみいし ----------
  {
    // ひだりの めんと みぎの めんの いしの だん
    const cou = (y, n, o) => { const L = (a, b, c) => mt(`M${160 - a} ${n1(y - a * 0.2)}L${160 - b} ${n1(y - b * 0.2)}V${n1(y - b * 0.2 + 24)}L${160 - a} ${n1(y - a * 0.2 + 24)}Z`, c), R = (a, b, c) => mt(`M${160 + a} ${n1(y - a * 0.2)}L${160 + b} ${n1(y - b * 0.2)}V${n1(y - b * 0.2 + 24)}L${160 + a} ${n1(y - a * 0.2 + 24)}Z`, c); return rep(n, i => { const a = Math.max(0, o + i * 38), b = o + i * 38 + 36.5; return L(a, b, i % 2 ? '#c9c0ab' : '#d6cdb8') + R(a, b, i % 2 ? '#9f967f' : '#aaa18b'); }); };
    add('bl-cs-corner', '320 266', 'ていそはえいごのコーナーストーン（すみいし）。たてもののすみのいしをおくしきがていそしき', `
    ${bg(266, '#d5e6ea')}${cloud(56, 30, 0.8)}${cloud(264, 26, 0.7)}${city(150, '#bfd4da')}${box(0, 146, 320, 120, '#cdbb99')}
    ${mt('M160 210L0 178V146L160 114L320 146V178Z', '#b8a582')}
    <path d="M160 166L0 134V198M160 166L320 134" stroke="#8f8468" stroke-width="2" fill="none"/>${mt('M160 142L0 110V122L160 166L320 122V110Z', '#8f8468')}
    ${cou(166, 5, 32)}${cou(142, 5, 32)}${mt('M128 135.600L0 110L14 100L142 126ZM192 135.600L320 110L306 100L178 126Z', '#e9e2d0')}
    <path d="M160 40V84M160 60L130 92M160 60L190 92" stroke="#6b4a33" stroke-width="2.500"/><path d="M160 34V44" stroke="#4f5d65" stroke-width="6" stroke-linecap="round"/><path d="M160 0V36" stroke="#4f5d65" stroke-width="2.500"/>
    ${mt('M160 98L128 91.600L160 85L192 91.600Z', '#ffe9ad')}${mt('M160 98L128 91.600V139.600L160 146Z', '#f2cf7c')}${mt('M160 98L192 91.600V139.600L160 146Z', '#cfa650')}
    ${arrow(160, 186, 180, 28, ORG, 10)}
    ${shadow(66, 208, 13, 3)}${shadow(256, 208, 13, 3)}${stand([66, 207], 0.95, { ...GENT, armN: [[1, -13], [7, -9], [13, -11]] })}${stand([256, 207], 0.95, { ...WK, har: 0, flip: -1, armN: POINT })}${stand([288, 210], 0.9, { ...GENT, top: '#7a5140', coat: '#6b4433', flip: -1, armN: [[1, -13], [4, -7], [7, -4]] })}
    ${tg(76, 62, 'ストーン＝いし', 140, 104, 12.5)}${tg(248, 62, 'コーナー＝すみ', 176, 164, 12.5)}
    ${band2(266, 216, 'すみいしを おく しき＝ていそしき', 'ていそは えいごで コーナーストーン', NAVY, 16)}`);
  }

  // ---------- 1911ねんの ていそしき ----------
  add('bl-cs-1911', '320 262', 'きょうとのどうししゃのきゅうせいわかんでは、1911ねん11がつ29にちにていそしきをおこなった', `
    ${brick('bl-cs-1911-b')}${bg(262, '#dfe3d3')}${mt('M0 140Q50 92 110 116Q170 80 230 112Q280 96 320 122V200H0Z', '#8bab8f')}${mt('M0 150Q30 136 50 150V200H0ZM282 200V146Q300 130 320 142V200Z', '#c98a4a')}
    ${GR(192, 70)}<g fill="#e3cdb4">${mt('M52 200V96H112V110H170V92H230V104H286V200Z', 'url(#bl-cs-1911-b)')}</g>
    ${[96, 146, 196, 240].map(x => `<path d="M${x} 176V138a11 11 0 0 1 22 0V176Z" fill="#e3cdb4"/><path d="M${x + 4} 172V139a7 7 0 0 1 14 0V172Z" fill="#5a4636"/>`).join('')}${op(box(276, 104, 10, 96, INK), 0.2)}
    <path d="M42 206V56M82 200V62M132 200V56M182 200V62M232 200V56M296 206V62M34 86H304M34 126H88M250 126H304" stroke="#a98a63" stroke-width="3.500" stroke-linecap="round"/>${box(36, 82, 264, 5, '#c9a97c')}${stand([152, 82], 0.56, { top: '#7a8a5f', bottom: '#5a4b3c', hair: '#2f2b28' })}
    ${op(box(53, 179, 34, 24, INK), 0.2)}${box(50, 176, 34, 24, '#f2e2b6')}${box(50, 196, 34, 4, '#cdb67f')}
    ${[[112, GENT, -1, 0.85], [136, { ...KIMA }, -1, 0.8], [160, { ...GENT, top: '#7a5140', coat: '#6b4433' }, -1, 0.85], [186, { robe: '#4f6f8c', obi: '#e9d9a8', hair: '#2f2b28' }, -1, 0.82], [212, { ...KIMA, robe: '#7d6aa0' }, -1, 0.8]].map(([x, o, f, s]) => shadow(x, 209, 10, 2.5) + stand([x, 208], s, { ...o, flip: f })).join('')}
    ${tg(66, 30, 'すみの いし', 62, 184, 13)}${tg(222, 34, 'どうししゃの せいわかん', null, null, 12.5)}
    ${band2(262, 212, '1911ねん 11がつ 29にち', 'きょうとの どうししゃで ていそしき', '#7a5140', 17.5)}`);

  // ---------- 80ねんぶりの はこ ----------
  add('bl-cs-doshisha', '320 264', 'どうししゃのはこはなまりでできていて、1991ねん6がつ3にちに、かいたいちゅうになんせいのかどのれんがのかべのなかからみつかった。80ねんぶり', `
    ${brick('bl-cs-doshisha-b')}${bg(264, '#d5e6ea')}${cloud(276, 30, 0.8)}${mt('M200 206V150Q240 122 320 140V206Z', '#8bb18f')}${GR(202, 62)}
    ${mt('M40 206V20H96L104 30L122 26L134 48L156 52L164 78L190 84L196 116L214 124V206Z', 'url(#bl-cs-doshisha-b)')}${mt('M24 206V12L40 20V206Z', '#8f4a39')}<path d="M24 34L40 42M24 62L40 70M24 90L40 98M24 118L40 126M24 146L40 154M24 174L40 182" stroke="#b5765c" stroke-width="1.500"/>
    ${mt('M58 104L74 90L96 95L118 86L142 97L152 116L146 142L154 160L132 172L108 168L84 175L62 164L68 142L56 126Z', '#5a3227')}${mt('M66 110L78 99L98 103L118 95L136 104L144 118L138 142L144 156L128 163L108 159L86 165L70 158L76 142L64 126Z', '#3a211b')}
    ${mt('M76 120L84 110H136L128 120Z', '#c3cbd0')}${mt('M128 120L136 110V146L128 156Z', '#6b767d')}${box(76, 120, 52, 36, '#98a4ab')}${box(76, 120, 52, 4, '#b4bfc5')}<path d="M82 130v20M82 128h40" stroke="#b4bfc5" stroke-width="1.500"/>
    <path d="M200 208h16v-8h-16zM222 208h16v-8h-16zM210 200h16v-8h-16z" fill="#b8604c"/><path d="M216 208v-8M238 208v-8M226 200v-8" stroke="#8f4a39" stroke-width="3"/>
    ${shadow(184, 211, 16, 3)}${stand([184, 210], 1.35, { ...WK, har: 0, flip: -1, happy: true, armN: [[1, -13], [9, -15], [17, -18]] })}
    ${tg(134, 74, 'なまりの はこ', 108, 114, 13)}${tg(118, 191, 'なんせいの かど', 46, 188, 12.5)}
    ${tg(262, 78, '1991ねん', null, null, 15)}${tg(262, 102, '6がつ 3にち', null, null, 13)}
    ${band2(264, 214, '80ねんぶりに みつかった', 'どうししゃの たてものを こわす とき', '#7a5140', 18)}`);
})();
