// 場面の図：まちのなか その45（ビルの ざいりょう・たてかた・クレーン）。部品は figures-zz-0kit.js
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
  // つぶの もよう。m は つぶの おおきさ
  const dots = (x, y, w, h, k, c, m = 3, z = 7) => `<path d="${rep(k, i => { const a = (i * 0.618 + 0.13 * z) % 1, b = (i * 0.755 + 0.21 * z) % 1; return `M${n1(x + m + a * (w - 2 * m))} ${n1(y + m + b * (h - 2 * m))}h.1`; })}" stroke="${c}" stroke-width="${m}" stroke-linecap="round"/>`;
  // コンクリートの だんめん
  const conc = (x, y, w, h, k = Math.round(w * h / 260), c = '#bfc1b9') => box(x, y, w, h, c) + dots(x, y, w, h, k, '#a3a69d', 4) + dots(x, y, w, h, k, '#d6d7cf', 3, 3) + box(x, y, w, 3, '#d9dad2');
  // てっきん。g は ふしの あいだ
  const bar = (x, y, w, h, c = '#56636b', d = '#8b9aa2', g = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${n1(Math.min(h / 3, 4))}" fill="${c}"/><path d="${rep(Math.floor((w - 8) / g), i => `M${n1(x + 5 + i * g)} ${n1(y + h * 0.94)}l${n1(h * 0.34)} ${n1(-h * 0.88)}`)}" stroke="${d}" stroke-width="${n1(Math.max(1.4, h * 0.17))}" stroke-linecap="round"/>`;
  const sack = (x, y, s) => at(x, y, 0, s, mt('M-19 -46Q0 -51 19 -46Q23 -22 20 0H-20Q-23 -22 -19 -46Z', '#e3d6bd') + mt('M10 -48L19 -46Q23 -22 20 0H9Q14 -24 10 -48Z', '#c9b896') + box(-19, -44, 38, 4, '#c9b896') + box(-14, -30, 25, 14, '#9aa3a3'));
  const bucket = (x, y, s, c = '#7fc0dc') => at(x, y, 0, s, mt('M-19 -34H19L14 0H-14Z', '#6f8fa6') + mt('M8 -34H19L14 0H6Z', '#557489') + `<ellipse cy="-34" rx="19" ry="6" fill="#4d6a7e"/><ellipse cy="-33" rx="16.500" ry="4.500" fill="${c}"/><path d="M-10 -34q5 -2.500 10 0" stroke="${WHITE}" stroke-width="1.500" fill="none" stroke-linecap="round"/>`);
  const heap = (x, y, w, h, c, l, d) => mt(`M${x - w} ${y}Q${x - w * 0.45} ${y - h * 0.5} ${x - 4} ${y - h}Q${x + 2} ${y - h - 3} ${x + 7} ${y - h + 2}Q${x + w * 0.5} ${y - h * 0.5} ${x + w} ${y}Z`, c) + mt(`M${x + 2} ${y - h - 1}Q${x + w * 0.5} ${y - h * 0.5} ${x + w} ${y}H${x + w * 0.35}Q${x + w * 0.3} ${y - h * 0.5} ${x + 2} ${y - h - 1}Z`, d) + `<path d="${[[-0.55, 0.2], [-0.3, 0.42], [-0.18, 0.14], [0.05, 0.62], [0.1, 0.3], [0.42, 0.2], [-0.05, 0.8]].map(p => `M${n1(x + p[0] * w)} ${n1(y - p[1] * h)}h.1`).join('')}" stroke="${l}" stroke-width="${n1(w * 0.09)}" stroke-linecap="round"/>`;
  // じゃり・クリンカの やま
  const stones = (x, y, s, cs) => at(x, y, 0, s, [[-22, -6, 7], [-9, -6, 7.5], [5, -6, 7], [19, -6, 7], [-15, -17, 7], [-1, -17, 7.5], [12, -17, 7], [-7, -27, 6.5], [6, -27, 6.5], [0, -36, 5.5]].map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${cs[i % 2]}"/><circle cx="${a - r * 0.3}" cy="${b - r * 0.35}" r="${n1(r * 0.35)}" fill="${cs[2]}"/>`).join(''));
  const CLK = ['#4a4744', '#58534e', '#8a847c'], GRV = ['#9d8f7e', '#867a6c', '#c9bda9'];
  const plus = (x, y, s = '＋', c = NAVY) => B(x, y + 8, s, c, 22);

  // ---------- みちの そとから ----------
  add('bl-look-frame', '320 256', 'こうじちゅうのビルは、かべよりさきに、はしらとはりとゆかのほねぐみがうえへくみあがる', `
    ${bg(256, '#d5e6ea')}${cloud(272, 34, 0.8)}${city(196)}${GR(194, 62)}
    ${frame([76, 124, 172, 220], [44, 72, 100, 128, 156], 200, 8)}${[72, 44].map(y => mt(`M76 ${y - 4}L100 ${y - 18}H244L220 ${y - 4}Z`, '#c9c6b8')).join('')}
    ${mt('M224 100L248 86V186L224 200Z', '#5b8aa6')}${box(72, 98, 152, 102, '#e8eceb')}${rep(3, j => rep(6, i => box(n1(75 + i * 24.8), 102 + j * 33, 22, 28, '#8fc0d8') + mt(`M${n1(79 + i * 24.8)} ${130 + j * 33}l9 -28h5l-9 28z`, '#c4e0ea')))}<path d="M224 133L248 119M224 166L248 152" stroke="#e8eceb" stroke-width="3"/>
    ${stand([148, 68], 0.42, WK)}
    ${box(50, 180, 220, 24, '#f1ede0')}${box(50, 180, 220, 5, '#5f9f7f')}<path d="M94 185V204M138 185V204M182 185V204M226 185V204" stroke="#cfc8b4" stroke-width="2"/>
    ${shadow(26, 210, 15, 3)}${stand([26, 210], 0.9, { ...KID, head: -14 })}${shadow(292, 210, 15, 3)}${stand([292, 210], 1.05, { ...BOY, flip: -1, head: -14 })}
    ${tg(66, 22, 'ほねぐみ（さき）', 76, 58, 13)}${tg(269, 122, 'かべ（あと）', 236, 136, 12.5)}
    ${cap(256, 216, 'みちの そとから みる', NAVY, 17)}`);

  // ---------- コンクリートの なかみ ----------
  add('bl-concrete-mix', '320 262', 'コンクリートはセメントとみずとすなとじゃりをまぜたもの。すなとじゃりがたいせきのやく7わり', `
    ${bg(262, '#d3e3e4')}${cloud(60, 22, 0.6)}${cloud(250, 20, 0.7)}${box(0, 84, 320, 130, '#cdbb99')}${box(0, 84, 320, 5, '#b8a582')}
    ${[42, 121, 200, 279].map(x => shadow(x, 98, 30, 5)).join('')}${sack(42, 98, 1.2)}${bucket(121, 98, 1.2)}${heap(200, 98, 34, 48, '#d9b878', '#efd9a6', '#c09c5c')}${stones(279, 98, 1.25, GRV)}
    ${plus(81, 74)}${plus(161, 74)}${plus(241, 74)}
    ${tg(42, 116, 'セメント', null, null, 13)}${tg(121, 116, 'みず', null, null, 13)}${tg(200, 116, 'すな', null, null, 13)}${tg(279, 116, 'じゃり', null, null, 13)}
    ${arrow(160, 152, 180, 18, '#f0a04a', 9)}
    ${mt('M12 152H308L300 206H20Z', '#5d6c75')}${mt('M20 156H300V200H20Z', '#9aa3a3')}${box(20, 156, 196, 44, '#d3b57c')}${dots(20, 156, 196, 44, 64, '#c09c5c', 3)}${dots(20, 156, 196, 44, 34, '#8f8273', 9, 2)}${dots(20, 156, 196, 44, 17, '#b0a392', 7, 5)}${box(214, 156, 3, 44, WHITE)}
    ${tg(118, 178, 'すな ＋ じゃり（やく 7わり）', null, null, 12.5)}${tg(260, 178, 'のこり', null, null, 12.5)}
    ${cap(262, 214, 'たいせきの わりあい（れいの はいごう）', '#5a5f58', 15)}`);

  // ---------- はんのうして かたまる ----------
  add('bl-hydration', '320 280', 'コンクリートはかわいてかたまるのではなく、セメントがみずとかがくはんのうしてかたまる。28にちでやく8わりのつよさ', `
    ${bg(280, '#dcebe6')}${box(0, 82, 320, 38, '#cdbb99')}${box(0, 82, 320, 4, '#b8a582')}
    ${sack(28, 92, 0.98)}${plus(56, 66)}${bucket(80, 92, 0.9)}${tg(56, 107, 'セメント ＋ みず', null, null, 12)}
    ${arrow(148, 70, 90, 28, '#f0a04a', 9)}${tg(126, 46, 'はんのう', null, null, 12.5)}
    ${mt('M160 52L172 42H224L212 52Z', '#d9dad2')}${mt('M212 52L224 42V82L212 92Z', '#979a92')}${conc(160, 52, 52, 40)}${tg(188, 107, 'かたまる', null, null, 12)}
    ${sun(276, 40, 17)}<path d="M257 21l38 38M295 21l-38 38" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>${T(276, 90, 'かわく', 12.5, '', 'middle', 700)}${T(276, 107, 'からでは ない', 12.5, '', 'middle', 700)}
    ${box(0, 120, 320, 122, '#4b6357')}${box(0, 120, 320, 5, '#a97b55')}
    ${mt('M72 218C90 184 130 170 180 162V218Z', '#6f8f7e')}<path d="M72 134V218H306" stroke="#dfe8e0" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M72 162H180V218" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M72 218C90 184 130 170 180 162S262 151 304 149" stroke="#8fd0ea" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle cx="180" cy="162" r="5.500" fill="${GOLD}"/>
    ${T(42, 142, 'つよさ', 12.5, '#dfe8e0')}${B(42, 168, '8わり', GOLD, 16)}${B(180, 236, '28にち', GOLD, 15)}
    ${cap(280, 242, 'みずと はんのうして かたまる', '#35493f', 17)}`);

  // ---------- せっかいせきの やま ----------
  add('bl-cement-raw', '320 262', 'セメントのげんりょうでいちばんおおいのはせっかいせきで、ぜんたいの70から80パーセント。すべてこくさん', `
    ${bg(262, '#cfe5ec')}${cloud(48, 34, 0.8)}${mt('M0 132L40 92L84 118L110 100V150H0Z', '#7fa98a')}${mt('M262 150L300 86L320 100V150Z', '#7fa98a')}
    ${mt('M78 150L176 30L212 24L306 150Z', '#8bb18f')}${[[150, 62, 82], [134, 82, 116], [116, 102, 148], [98, 122, 182]].map(([x, y, w], i) => box(x, y, w, 20, i % 2 ? '#e4e0d3' : '#efebdf') + box(x, y, w, 4, '#fbf8ee') + box(x + w - 16, y + 4, 16, 16, '#cdc8b8') + `<path d="M${x + 22} ${y + 8}v9M${x + 46} ${y + 6}v8" stroke="#cdc8b8" stroke-width="2"/>`).join('')}
    ${box(0, 142, 320, 72, '#cdbb99')}
    ${at(66, 142, 0, 1, mt('M-30 -24H8L2 -8H-24Z', '#d98a3c') + heap(-11, -23, 17, 9, '#efebdf', '#fff', '#d6d1c2') + box(8, -22, 15, 16, CH) + box(13, -19, 8, 7, '#cfe8f0') + box(-24, -9, 47, 4, '#5d6c75') + [-14, 14].map(x => `<circle cx="${x}" cy="-4" r="6" fill="${INK}"/><circle cx="${x}" cy="-4" r="2.500" fill="#b7bdbf"/>`).join(''))}
    ${box(10, 196, 300, 10, '#5d6c75')}${rep(11, i => `<circle cx="${20 + i * 28}" cy="203" r="5" fill="#8d9ca4"/>`)}${rep(10, i => { const x = 34 + i * 28; return i < 7 ? heap(x, 196, 13, 18, '#efebdf', '#fff', '#cdc8b8') : i > 7 ? heap(x, 196, 13, 18, '#b0764f', '#cf9b74', '#925c3a') : heap(x, 196, 13, 18, '#efebdf', '#fff', '#b0764f'); })}
    ${tg(90, 162, 'せっかいせき 70〜80％', null, null, 12.5)}${tg(243, 162, 'ねんど・けいせき など', null, null, 12)}${tg(246, 22, 'にっぽんの やま', 206, 44, 13)}
    ${band2(262, 214, 'いちばん おおいのは せっかいせき', 'すべて こくさん', '#4f6b58', 16)}`);

  // ---------- まわる かま ----------
  add('bl-clinker', '320 256', 'げんりょうをまわるながいかまでやく1450どでやくと、くろっぽいまるいつぶクリンカができる', `
    ${bg(256, '#d8e4e6')}${cloud(250, 28, 0.7)}${mt('M0 214V120H20V96H44V214Z', '#bccbd0')}${GR(206, 50)}
    ${mt('M70 100H92L96 208H66Z', '#a9b2b0')}${mt('M186 112H208L212 208H182Z', '#a9b2b0')}${mt('M84 100H92L96 208H86Z', '#8b9694')}${mt('M200 112H208L212 208H202Z', '#8b9694')}
    ${mt('M10 50H36L42 68V76H30V68Z', '#8496a0')}
    <g transform="translate(150 98) rotate(6)"><rect x="-122" y="-27" width="236" height="54" fill="#9c7a66"/>${box(-122, -27, 236, 13, '#bd9a84')}${box(-122, 14, 236, 13, '#7d5e4d')}${[-78, 46].map(x => `<rect x="${x}" y="-31" width="16" height="62" rx="3" fill="#6f7f88"/>` + box(x, -28, 16, 12, '#a3b2b8')).join('')}
      <rect x="-50" y="-19" width="84" height="38" rx="6" fill="#5a3a2c"/><rect x="66" y="-19" width="52" height="38" fill="#5a3a2c"/>${mt('M118 -7Q72 -17 -36 0Q72 13 118 5Z', '#e8742f').replace('/>', ' opacity=".9"/>')}${mt('M118 -4Q90 -9 20 0Q90 7 118 3Z', '#fbd35c')}${box(34, -27, 32, 54, '#9c7a66')}${box(34, -27, 32, 13, '#bd9a84')}${box(34, 14, 32, 13, '#7d5e4d')}<rect x="46" y="-31" width="16" height="62" rx="3" fill="#6f7f88"/>${box(46, -28, 16, 12, '#a3b2b8')}<path d="${rep(9, i => `M${-44 + i * 9} ${15 - i % 2}h.1`)}M72 15h.1M82 14h.1M92 15h.1M102 14h.1" stroke="#4a4744" stroke-width="7" stroke-linecap="round"/></g>
    ${mt('M262 76H302V146H286V132H262Z', '#6f7f88')}${mt('M290 76H302V146H290Z', '#566a74')}<path d="M318 104H300" stroke="#c9634e" stroke-width="7"/>
    <path d="M274 142h.1M280 156h.1M271 166h.1" stroke="#4a4744" stroke-width="9" stroke-linecap="round"/>${shadow(274, 212, 36, 5)}${stones(274, 212, 1.05, CLK)}
    <path d="M92 56Q112 32 132 58M121 58l12 3l2 -13" stroke="#e8742f" stroke-width="5.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tg(112, 22, 'まわる ながい かま', null, null, 13)}${tg(226, 54, 'やく 1450℃', 238, 104, 14)}${tg(142, 190, 'げんりょうを やく', 132, 106, 12.5)}${tg(210, 160, 'クリンカ', 258, 192, 13)}
    ${cap(256, 216, 'くろっぽい まるい つぶに なる', '#6b4438', 17)}`);

  // ---------- せっこうを くわえる ----------
  add('bl-cement-gypsum', '320 250', 'クリンカにすこしのせっこうをくわえてこまかいこなにするとセメントになる。せっこうはかたまるはやさをちょうせつする', `
    ${bg(250, '#e6e1d3')}${box(0, 0, 320, 10, '#c9c2ae')}${rep(4, i => box(18 + i * 80, 20, 44, 26, '#c3dbe2'))}${box(0, 170, 320, 36, '#b9ad97')}${box(0, 166, 320, 5, '#a0937b')}
    ${stones(46, 160, 1.15, CLK)}${box(10, 160, 122, 7, '#5d6c75')}${rep(5, i => `<circle cx="${20 + i * 25}" cy="170" r="5" fill="#8d9ca4"/>`)}${box(24, 175, 5, 20, '#5d6c75')}${box(112, 175, 5, 20, '#5d6c75')}
    ${plus(88, 146)}${mt('M103 160L101 150L108 145L118 147L122 160Z', '#fbfaf4')}${mt('M118 147L122 160H114Z', '#d3d2c8')}
    ${mt('M150 118H164V148H150Z', '#7d5e4d')}${arrow(152, 134, 90, 14, '#f0a04a', 7)}
    ${mt('M158 164L166 200H176L172 160ZM224 164L216 200H206L210 160Z', '#6f7f88')}<rect x="158" y="96" width="66" height="76" rx="8" fill="#5f8aa8"/><rect x="158" y="96" width="66" height="18" rx="8" fill="#8bb0c8"/>${box(158, 154, 66, 10, '#4a7290')}<rect x="166" y="112" width="50" height="46" rx="5" fill="#34495a"/>${mt('M170 156Q176 138 194 140T213 156Z', '#9aa3a3')}${[[176, 148], [186, 140], [198, 146], [207, 151], [181, 128], [199, 130]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.500" fill="#d3dadd"/>`).join('')}
    <path d="M170 86Q191 70 212 86M202 88l12 0l0 -12" stroke="#e8742f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${arrow(246, 134, 90, 14, '#f0a04a', 7)}${heap(282, 194, 34, 40, '#a3abaa', '#b9c0be', '#8b9494')}${sack(276, 156, 0)}${sack(284, 152, 0)}
    ${tg(46, 100, 'クリンカ', 46, 128, 13)}${tg(112, 116, 'せっこう', 111, 150, 13)}${tg(192, 56, 'すりつぶす', null, null, 13)}${tg(280, 110, 'セメント', 282, 166, 13.5)}
    ${band2(250, 204, 'こまかい こなに すると セメント', 'せっこうで かたまる はやさを ちょうせつ', '#5a5f58', 16)}`);

  // ---------- おすと ひっぱる ----------
  add('bl-compress-tension', '320 268', 'コンクリートはおされるちからにはつよいが、ひっぱるちからはおされるちからの9ぶんの1から13ぶんの1ほどしかもたない', `
    ${box(0, 0, 160, 208, '#dbe6dc')}${box(160, 0, 160, 208, '#f0e0d0')}${box(0, 176, 320, 40, '#b0b5ae')}${box(0, 172, 320, 5, '#969c95')}
    ${[80, 240].map(x => box(x - 58, 26, 8, 152, '#8fa3ad') + box(x + 50, 26, 8, 152, '#6f838d') + `<rect x="${x - 64}" y="14" width="128" height="16" rx="4" fill="#5f8aa8"/><rect x="${x - 64}" y="176" width="128" height="18" rx="4" fill="#4a7290"/>` + box(x - 64, 14, 128, 5, '#8bb0c8')).join('')}
    ${box(72, 30, 16, 16, '#b7bdbf')}${box(48, 44, 64, 10, '#6f7f88')}${box(48, 166, 64, 10, '#6f7f88')}${conc(54, 54, 52, 112)}${op(box(92, 54, 14, 112, INK), 0.1)}
    ${arrow(80, 92, 180, 28, '#e8742f', 12)}${arrow(80, 128, 0, 28, '#e8742f', 12)}
    ${box(234, 30, 12, 14, '#b7bdbf')}${box(234, 164, 12, 14, '#b7bdbf')}${conc(216, 54, 48, 50)}${mt('M216 104l10 4l9 -7l10 8l9 -6l10 3V54H216Z', '#bfc1b9').replace('/>', ' opacity="0"/>')}${conc(216, 112, 48, 46)}${mt('M216 100H264V116H216Z', '#f0e0d0')}${mt('M216 99H264V105L254 102L245 109L235 101L226 108L216 104Z', '#bfc1b9')}${mt('M216 117V110L226 114L235 107L245 115L254 108L264 111V117Z', '#bfc1b9')}${op(box(252, 54, 12, 50, INK), 0.1)}${op(box(252, 112, 12, 46, INK), 0.1)}${box(210, 42, 60, 14, '#6f7f88')}${box(210, 156, 60, 14, '#6f7f88')}
    ${arrow(240, 60, 0, 28, '#e8742f', 9)}${arrow(240, 154, 180, 28, '#e8742f', 9)}<path d="M204 100l-9 -5M203 110h-10M276 100l9 -5M277 110h10" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${box(0, 206, 160, 62, '#46705a')}${box(160, 206, 160, 62, '#a04a38')}${box(158, 0, 4, 268, WHITE)}${B(80, 243, 'おす → つよい', WHITE, 18)}${B(240, 227, 'ひっぱる → よわい', WHITE, 15.5)}${B(240, 244, 'おす ちからの', GOLD, 12)}${B(240, 260, '9〜13ぶんの1 ほど', GOLD, 13)}`);

  // ---------- はりと てっきん ----------
  add('bl-beam-rebar', '320 270', 'はりにおもさがかかると、うえはおされ、したはひっぱられる。ひっぱられるがわにてっきんをいれる', `
    ${bg(270, '#d5e6ea')}${cloud(48, 34, 0.7)}${cloud(280, 26, 0.6)}${city(204)}${GR(204, 66)}
    ${box(18, 134, 34, 76, '#a9b2b0')}${box(40, 134, 12, 76, '#8b9694')}${box(268, 134, 34, 76, '#a9b2b0')}${box(290, 134, 12, 76, '#8b9694')}
    <g><path d="M14 82Q160 94 306 82V134Q160 148 14 134Z" fill="#bfc1b9"/>${dots(20, 90, 280, 42, 40, '#a3a69d', 4)}${dots(20, 90, 280, 42, 30, '#d6d7cf', 3, 3)}<path d="M14 83.500Q160 95.500 306 83.500" stroke="#dfe0d8" stroke-width="3" fill="none"/>
    <path d="M24 124Q160 137 296 124" stroke="#56636b" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${rep(29, i => { const x = 28 + i * 9.2, u = (x - 24) / 272, y = 124 + 26 * u * (1 - u); return `M${n1(x)} ${n1(y + 3.5)}l3 -7`; })}" stroke="#93a2aa" stroke-width="1.700" stroke-linecap="round"/><path d="M152 141.500l2 -5l-4 -11M168 141.500l-2 -5l4 -11" stroke="${RED}" stroke-width="2.500" stroke-linecap="round"/></g>
    ${at(160, 88, 0, 1, mt('M-30 -44H30V0H-30Z', '#a97b55') + mt('M18 -44H30V0H18Z', '#8a6449') + box(-30, -44, 60, 5, '#c39a6a') + '<path d="M-30 -28H30M-30 -13H30" stroke="#8a6449" stroke-width="2"/>')}${arrow(160, 40, 180, 22, '#e8742f', 10)}
    ${arrow(116, 103, 90, 46, '#e8742f', 7)}${arrow(204, 103, 270, 46, '#e8742f', 7)}${arrow(36, 156, 270, 0, 'none', 1)}
    ${arrow(76, 162, 270, 54, BLU, 8)}${arrow(244, 162, 90, 54, BLU, 8)}
    ${tg(218, 24, 'おもさ', 183, 56, 13.5)}${tg(56, 66, 'うえ：おされる', 80, 100, 12.5)}${tg(160, 178, 'した：ひっぱられる', null, null, 13)}${tg(268, 66, 'てっきん', 250, 128, 13)}
    ${band2(270, 218, 'ひっぱられる がわは てっきんが もつ', 'コンクリートに くっついて はたらく', NAVY, 15.5)}`);

  // ---------- ふゆと なつ ----------
  {
    const beam = (y, w) => conc(50, y, w, 34) + bar(56, y + 12, w - 12, 10);
    add('bl-thermal', '320 280', 'てっきんとコンクリートは、おんどでのびちぢみするりょうがほとんどおなじなので、なかではがれにくい', `
    ${bg(280, '#c3d6e2')}${cloud(250, 24, 1, '#e3ebee')}${mt('M0 92Q80 82 160 92T320 90V112H0Z', '#f1f5f5')}${[[20, 20], [70, 50], [120, 16], [180, 36], [226, 52], [292, 48], [306, 16], [150, 58]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${WHITE}"/>`).join('')}
    ${box(0, 110, 320, 114, '#fbe3b0')}${sun(292, 136, 14)}${mt('M0 204Q80 192 160 204T320 202V230H0Z', '#8fb583')}${box(0, 108, 320, 4, WHITE)}
    ${box(62, 94, 18, 14, '#8b9694')}${box(198, 94, 18, 14, '#8b9694')}${beam(60, 180)}${box(62, 202, 18, 14, '#8b9694')}${box(198, 202, 18, 14, '#8b9694')}${beam(168, 200)}
    <path d="M230 48V206" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/><path d="M250 156V206" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>${arrow(251, 160, 90, 14, RED, 6)}
    ${tg(26, 77, 'ふゆ', null, null, 14)}${tg(26, 185, 'なつ', null, null, 14)}${tg(82, 42, 'コンクリート', 120, 66, 12.5)}${tg(170, 40, 'てっきん', 170, 77, 12.5)}${tg(128, 140, 'どちらも おなじだけ のびる', null, null, 13)}
    ${band2(280, 224, '1℃で コンクリート 10、てつ 11.8', '（100まんぶんの）なかで はがれにくい', NAVY, 16.5)}`);
  }

  // ---------- さびを とめる まく ----------
  {
    const RS = '#b5603a', co = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#c9634e"/><circle cx="${x + 10}" cy="${y}" r="4" fill="#c9634e"/><circle cx="${x + 5}" cy="${y}" r="4.500" fill="#4a5560"/>`;
    add('bl-alkali', '320 266', 'コンクリートはつよいアルカリせいで、てっきんのひょうめんにさびをとめるまくができる。くうきのにさんかたんそでちゅうせいかすると、さびやすくなる', `
    ${bg(266, '#d5e6ea')}${cloud(60, 22, 0.8)}
    ${conc(0, 66, 158, 138)}${conc(162, 66, 158, 138)}${op(mt('M162 66H320V168Q290 178 262 168T206 170T162 166Z', '#f0dfae'), 0.75)}
    <rect x="-8" y="122" width="158" height="32" rx="10" fill="#6fb6e0"/>${bar(-8, 127, 152, 22, '#56636b', '#8b9aa2', 14)}
    <rect x="170" y="125" width="160" height="26" rx="8" fill="#8f4526"/>${bar(172, 127, 160, 22, RS, '#d98a5c', 14)}<path d="M190 126q8 -9 16 0M232 126q10 -10 20 0M272 151q8 8 16 0M206 151q8 7 14 0" fill="#c9764a"/>
    ${[[168, 38], [206, 40], [258, 38], [300, 40]].map(p => co(...p)).join('')}${[186, 238, 292].map(x => arrow(x, 84, 180, 28, '#c9634e', 6)).join('')}
    ${box(158, 0, 4, 206, WHITE)}
    ${tg(79, 100, 'アルカリ（pH12〜13）', null, null, 12)}${tg(78, 182, 'まくが まもる', 56, 151.5, 13)}${tg(242, 14, 'にさんかたんそ', null, null, 12.5)}${tg(241, 100, 'ちゅうせいか（pH9〜10）', null, null, 11.5)}${tg(248, 186, 'さびやすい', 240, 142, 13)}${tg(48, 48, 'くうき', null, null, 12)}
    ${box(0, 204, 160, 62, '#2f6080')}${box(160, 204, 160, 62, '#8f4a34')}${B(80, 228, 'まくが あるから', WHITE, 14.5)}${B(80, 249, 'さびを とめる', GOLD, 15)}${B(240, 228, 'くうきの にさんかたんそで', WHITE, 12)}${B(240, 249, 'すこしずつ かわる', GOLD, 14)}${box(158, 204, 4, 62, WHITE)}`);
  }

  // ---------- かぶり あつさ（1センチ＝5） ----------
  {
    const P = [['かべ・ゆか', 2], ['はしら・はり', 3], ['つちに ふれる', 4], ['きそ', 6]];
    const seat = [box(0, 0, 80, 210, '#f4ead6') + `<rect x="3" y="44" width="7" height="30" fill="#c9a27c"/>` , box(80, 0, 80, 210, '#dfe9ea') + box(80, 160, 80, 20, '#c9a27c'), box(160, 0, 80, 210, '#d5e6ea') + box(160, 60, 80, 120, '#a8815a') + box(160, 58, 80, 6, '#8fb583') + dots(160, 66, 80, 112, 14, '#8a6645', 5), box(240, 0, 80, 210, '#a8815a') + dots(240, 40, 80, 140, 22, '#8a6645', 5) + box(240, 0, 80, 40, '#d5e6ea') + box(240, 38, 80, 6, '#8fb583')];
    add('bl-cover', '320 262', 'てっきんのまわりのコンクリートのあつさをかぶりあつさという。かべやゆかは2センチ、はしらやはりは3センチ、つちにふれるところは4センチ、きそは6センチいじょう', `
    ${seat.join('')}
    ${P.map(([s, c], i) => { const x = i * 80 + 14, r = x + c * 5, y = [40, 40, 40, 74][i]; return conc(x, y, i === 3 ? 66 : 56, 140 - y + 14) + box(r, y, 9, 126 - y, '#56636b') + `<path d="${rep(Math.floor((118 - y) / 9), k => `M${r + 1} ${y + 9 + k * 9}l7 -4`)}" stroke="#93a2aa" stroke-width="1.800"/><circle cx="${r + 6}" cy="134" r="6.500" fill="#3f4a51"/><circle cx="${r + 4.5}" cy="132.500" r="2" fill="#93a2aa"/>` + `<path d="M${x} 134V166M${r - 1.5} 140V166" stroke="${RED}" stroke-width="1.500"/><path d="M${x} 162H${r - 1.5}" stroke="${RED}" stroke-width="4"/>`; }).join('')}
    ${box(0, 172, 320, 40, '#f1e4c8')}${P.map(([s, c], i) => B(i * 80 + 40, 188, `${c}センチ`, RED, 16.5) + T(i * 80 + 40, 204, 'いじょう', 11.5)).join('')}
    ${[80, 160, 240].map(x => box(x - 1.5, 0, 3, 212, WHITE)).join('')}${box(0, 0, 320, 28, '#f1e4c8')}${P.map(([s], i) => B(i * 80 + 40, 19, s, INK, 11.5)).join('')}${[80, 160, 240].map(x => box(x - 1.5, 0, 3, 40, WHITE)).join('')}
    ${band2(262, 212, 'かぶりあつさ', 'てっきんを くるむ コンクリートの あつさ', NAVY, 18)}`);
  }

  // ---------- いけい てっきん ----------
  add('bl-deformed-bar', '320 260', 'いけいてっきんは、ひょうめんにななめのふしがならぶ。でこぼこがコンクリートにかみこんでぬけない。D13はちょっけいやく12.7ミリ', `
    ${bg(260, '#d9c7a4')}<path d="M0 60H320M0 130H320M0 196H320" stroke="#c7b189" stroke-width="2"/>
    ${op(mt('M22 116H176V124H22Z', INK), 0.15)}${conc(150, 44, 170, 96, 46)}${mt('M150 44L162 32H320V44Z', '#dcddd5')}
    ${(() => { const t = rep(17, i => { const x = 58 + i * 16; return `M${x} 112l11 -40h7l-11 40z`; }); return `<path d="${t}" fill="#3f4a51" transform="translate(0 0)" stroke="#3f4a51" stroke-width="5" stroke-linejoin="round"/><rect x="40" y="73" width="284" height="38" fill="#56636b"/>${box(40, 76, 284, 7, '#7f8f98')}${box(40, 101, 284, 10, '#434e55')}<path d="${t}" fill="#8b9aa2"/><path d="${rep(17, i => `M${58 + i * 16} 112l11 -40`)}" stroke="#b9c5ca" stroke-width="2"/>`; })()}
    <ellipse cx="40" cy="92" rx="10" ry="20" fill="#a3b2b8"/><ellipse cx="40" cy="92" rx="7" ry="16" fill="#c3ced2"/>
    ${dv(18, 73, 111, RED, 5)}
    ${tg(104, 24, 'ななめの ふし（45°いじょう）', 106, 74, 12)}${tg(236, 158, 'コンクリートに かみこむ', 232, 113, 12.5)}
    ${tg(56, 150, 'ちょっけい', 18, 111, 12.5)}
    ${[[34, 0], [56, 0], [78, 0], [45, -1], [67, -1]].map(([x, j]) => `<circle cx="${x}" cy="${194 + j * 18}" r="10.500" fill="#56636b"/><circle cx="${x}" cy="${194 + j * 18}" r="7.500" fill="#a3b2b8"/>`).join('')}${B(204, 193, 'D13 → ちょっけい やく 12.7ミリ', NAVY, 14.5)}
    ${cap(260, 208, 'でこぼこで ぬけない', NAVY, 19)}`);

  // ---------- したの かいの はしら ----------
  add('bl-high-strength', '320 268', 'ちょうこうそうビルのしたのかいのはしらには、てつのくだとくみあわせたとてもつよいコンクリートをつかうれいがある', `
    ${bg(268, '#d5e6ea')}${cloud(136, 34, 0.7)}${mt('M0 214V160H18V140H40V214ZM112 214V168H140V148H168V214ZM168 214V176H320V214Z', '#bfd4da')}${GR(210, 58)}
    ${box(44, 28, 46, 182, '#6f9ab4')}${mt('M90 28L104 20V210H90Z', '#4a7290')}${mt('M44 28L58 20H104L90 28Z', '#a9c6d6')}<path d="${rep(54, i => `M44 ${n1(31.3 + i * 3.3)}H90`)}" stroke="#cfe3ec" stroke-width="1.200"/>${box(44, 206, 46, 4, '#e9dfc8')}${[48, 60, 72, 84].map(x => box(x - 2, 205, 4, 6, RED)).join('')}
    ${dv(24, 28, 210, BLU, 5)}${op(mt('M88 207L176 70V206L88 211Z', '#fff6dc'), 0.6)}
    <rect x="170" y="44" width="142" height="166" rx="12" fill="#f4ead6"/>${box(170, 186, 142, 12, '#c9a27c')}<path d="M170 198H312V198Q312 210 300 210H182Q170 210 170 198Z" fill="#b98f62"/>
    ${shadow(241, 190, 50, 7)}<path d="M197 82V184A44 12 0 0 0 285 184V82Z" fill="#7d8f99"/><path d="M262 82H285V184A44 12 0 0 1 262 194Z" fill="#5d6c75"/>${op(box(203, 90, 9, 98, WHITE), 0.35)}
    <path d="M218 108H264V160H218Z" fill="#bfc1b9"/>${dots(218, 108, 46, 52, 12, '#a3a69d', 5)}${dots(218, 108, 46, 52, 9, '#d6d7cf', 3, 3)}<path d="M218 108H264V160H218Z" fill="none" stroke="#a9b7bd" stroke-width="3"/>
    <ellipse cx="241" cy="82" rx="44" ry="13" fill="#a9b7bd"/><ellipse cx="241" cy="82" rx="36" ry="9.500" fill="#cfd0c8"/><path d="M216 81h.1M230 86h.1M243 78h.1M256 84h.1M266 81h.1" stroke="#a3a69d" stroke-width="4" stroke-linecap="round"/>
    ${tg(241, 58, '1かいの はしら', null, null, 13)}${tg(130, 124, 'てつの くだ', 199, 146, 12.5)}${tg(74, 14, 'やく 180メートル', 24, 28, 12)}
    ${band2(268, 216, 'なかは とても つよい コンクリート', 'てつの くだと くみあわせる', NAVY, 16)}`);

  // ---------- かこいの そとから ----------
  add('bl-look-rebar', '320 258', 'こうじげんばのかこいのそとから、つんであるてっきんのひょうめんのななめのしまをみる', `
    ${bg(258, '#d5e6ea')}${cloud(40, 30, 0.7)}${city(150)}${box(0, 146, 320, 40, '#cdb78f')}${box(0, 146, 320, 4, '#b8a582')}
    ${frame([24, 74], [70, 108], 150, 7, 14, -8)}
    ${box(150, 158, 12, 12, '#8a6449')}${box(280, 158, 12, 12, '#8a6449')}${rep(3, i => bar(122, 146 - i * 13, 194, 12, '#56636b', '#a9b7bd', 12))}
    <path d="${rep(17, i => `M${i * 20} 104V190`)}${rep(5, i => `M0 ${116 + i * 15}H320`)}" stroke="${WHITE}" stroke-width="1.300" opacity=".75"/>${rep(4, i => box(i * 106 - 2, 98, 6, 98, '#e5b844'))}${box(0, 98, 320, 6, '#e5b844')}${box(0, 186, 320, 6, '#c99a2e')}
    ${box(0, 192, 320, 24, '#aeb4ae')}${shadow(74, 208, 26, 4)}${at(74, 208, 0, 1.75, `<g>${stand([0, 0], 1, { ...KID, happy: true, head: -8 })}</g>`)}
    <path d="M216 120L228 96" stroke="${GOLD}" stroke-width="4"/><circle cx="238" cy="58" r="46" fill="${GOLD}"/><clipPath id="bl-look-rebar-c"><circle cx="238" cy="58" r="42"/></clipPath><g clip-path="url(#bl-look-rebar-c)">${box(190, 10, 96, 96, '#e9dfc8')}${bar(180, 22, 130, 32, '#56636b', '#a9b7bd', 16)}${bar(174, 60, 130, 32, '#56636b', '#a9b7bd', 16)}</g>
    ${tg(142, 40, 'ななめの しま', 208, 42, 13.5)}${tg(226, 204, 'かこい（なかに はいらない）', 226, 189, 12)}
    ${cap(258, 216, 'つるつる？ でこぼこ？', NAVY, 18)}`);

  // ---------- くい ----------
  add('bl-step-pile', '320 272', 'まず、かたいじめんまでくいをとどかせる。スカイツリーではふかさ35から50メートル', `
    ${bg(272, '#d5e6ea')}${cloud(40, 26, 0.6)}${city(72)}
    ${mt('M0 72H320V230H0Z', '#c9a878')}${box(0, 72, 320, 6, '#a98a5c')}${dots(0, 84, 320, 86, 26, '#b8956a', 6)}${mt('M0 172Q80 162 160 172T320 170V230H0Z', '#85705c')}${mt('M0 172Q80 162 160 172T320 170V178Q240 182 160 180T0 180Z', '#a08a72')}${dots(0, 186, 320, 40, 22, '#6f5c4b', 9)}
    ${[112, 164, 216].map((x, i) => box(x - 9, 74, 18, 126, '#a9b2b0') + box(x + 3, 74, 6, 126, '#848f8d') + box(x - 9, 74, 4, 126, '#c5cccb')).join('')}
    ${box(196, 60, 58, 9, '#3a3f42')}${[202, 214, 226, 238, 248].map(x => `<circle cx="${x}" cy="66" r="5" fill="#5d6c75"/>`).join('')}<rect x="222" y="36" width="34" height="24" rx="3" fill="${CH}"/>${box(226, 40, 12, 11, '#cfe8f0')}${box(248, 36, 8, 24, '#c0932c')}${box(211, 6, 8, 60, '#d98a3c')}${box(216, 6, 3, 60, '#b06d28')}${box(208, 18, 14, 12, '#5d6c75')}
    ${stand([150, 72], 0.62, WK)}
    ${dv(70, 74, 200, RED, 7)}${B(35, 128, '35〜50', RED, 15)}${B(35, 146, 'メートル', RED, 13)}
    ${tg(130, 22, 'くい', 112, 90, 14)}${tg(264, 118, 'やわらかい つち', null, null, 11.5)}${tg(272, 206, 'かたい つち', null, null, 12.5)}
    ${band2(272, 226, 'かたい じめんまで とどかせる', 'スカイツリーの れい', BRN, 17)}`);

  // ---------- うえと したを どうじに ----------
  add('bl-step-topdown', '320 268', 'さきにちじょう1かいのゆかをつくり、うえへちじょうのかいを、したへちかのかいを、どうじにつくる', `
    ${bg(268, '#d5e6ea')}${cloud(38, 26, 0.6)}${city(116)}${box(0, 116, 320, 104, '#b99b76')}${box(0, 116, 320, 5, '#8fb583')}${dots(0, 126, 320, 90, 36, '#a5865f', 6)}
    ${mt('M68 122H236V212H68Z', '#7a6552')}${box(68, 122, 168, 34, '#8d7863')}${mt('M68 212V206Q90 196 120 204T180 200T236 206V212Z', '#5f4d3d')}${box(60, 116, 8, 100, '#a9b2b0')}${box(236, 116, 8, 100, '#8b9694')}
    ${[92, 152, 212].map(x => box(x - 4, 122, 8, 92, '#6f838d') + box(x + 1, 122, 3, 92, '#566a74')).join('')}${box(68, 156, 78, 8, '#bfc1b9')}${box(68, 156, 78, 2.5, '#dfe0d8')}
    ${frame([92, 152, 212], [36, 74], 112, 8, 20, -10)}
    ${box(54, 110, 200, 12, '#d9dad2')}${box(54, 110, 200, 4, '#f1f1ea')}${box(54, 118, 200, 4, '#a3a69d')}
    ${stand([122, 110], 0.56, WK)}${stand([184, 70], 0.5, { ...WG, flip: -1 })}${stand([116, 156], 0.5, WG)}
    ${at(186, 207, 0, 0.62, box(-20, -8, 40, 9, '#3a3f42') + '<path d="M-14 -3H14" stroke="#8d9ca4" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>' + `<rect x="-14" y="-30" width="32" height="22" rx="3" fill="${CH}"/>` + box(-10, -26, 13, 11, '#cfe8f0') + `<path d="M-10 -20L-30 -38L-46 -16" stroke="#d98a3c" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` + mt('M-52 -18H-38L-42 -4H-50Z', '#5d6c75'))}
    ${arrow(286, 52, 0, 40, '#e8742f', 11)}${arrow(286, 200, 180, 40, '#e8742f', 11)}
    ${tg(286, 36, 'うえへ', null, null, 13.5)}${tg(286, 142, 'したへ', null, null, 13.5)}${tg(49, 84, '1かいの ゆか', 60, 113, 11.5)}${tg(30, 180, 'ちか', 80, 180, 13)}
    ${band2(268, 220, 'うえと したを どうじに つくる', '1かいの ゆかを さきに つくる', NAVY, 17)}`);

  // ---------- クレーン ----------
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
  const roof = (y, x = 0, w = 320) => box(x, y, w, 224 - y, '#7fa0b4') + box(x - 3, y, w + 6, 8, '#c5ccca') + box(x - 3, y, w + 6, 3, '#e2e6e3') + `<path d="${rep(Math.floor((214 - y - 14) / 18), i => `M${x + 8} ${y + 20 + i * 18}h${w - 16}`)}" stroke="#cfe6ef" stroke-width="9" stroke-dasharray="14 7"/>`;

  // ---------- はしら、はり ----------
  add('bl-step-steel', '320 262', 'クレーンでてっこつをつりあげて、はしら、はりのじゅんにくむ', `
    ${bg(262, '#d5e6ea')}${cloud(44, 28, 0.7)}${city(190)}
    ${mast(296, 74, 196, 14)}${crane(296, 74, 0.95, { f: -1, a: 8, l: 176, k: 38, st: 1, load: steel(104) })}
    ${box(0, 194, 320, 24, '#bfc1b9')}${box(0, 194, 320, 4, '#dfe0d8')}
    ${[70, 182, 262].map(x => box(x - 7, 104, 14, 90, '#8496a0') + box(x - 2, 104, 4, 90, '#5d6c75') + box(x - 11, 189, 22, 5, '#5d6c75')).join('')}${box(189, 112, 66, 12, '#6f838d')}${box(189, 116, 66, 4, '#4f626c')}${[[77, 1], [175, -1]].map(([x, f]) => box(f > 0 ? x : x - 7, 112, 7, 12, '#4f626c')).join('')}
    <path d="M75 90Q52 128 36 160" stroke="#c97f3e" stroke-width="1.500" fill="none"/>
    ${shadow(26, 197, 13, 2.500)}${stand([26, 196], 0.86, { ...WK, head: -16, armN: [[1, -13], [7, -16], [12, -22]] })}${shadow(222, 197, 13, 2.500)}${stand([222, 196], 0.86, { ...WG, flip: -1, head: -16 })}
    ${tg(110, 150, '① はしら', 72, 158, 13)}${tg(110, 150, '① はしら', 180, 158, 13)}${tg(56, 56, '② はり', 92, 93, 14)}
    ${cap(262, 214, 'はしら → はり の じゅん', NAVY, 19)}`);

  // ---------- ボルトと ようせつ ----------
  add('bl-step-bolt-weld', '320 268', 'Hがたのてっこつは、まんなかのいたをつよいボルトで、うえとしたのいたをようせつでつなぐ。ボルトをさきにしめる', `
    ${bg(268, '#d5e6ea')}${cloud(40, 26, 0.7)}${city(216)}
    ${mt('M0 62L14 48H320V62Z', '#b3c0c6')}${box(0, 62, 320, 14, '#8fa0a9')}${box(0, 72, 320, 4, '#6f838d')}${box(0, 76, 320, 84, '#6f838d')}${op(box(0, 76, 320, 12, INK), 0.2)}${mt('M0 160L14 150H320V160Z', '#a9b7bd')}${box(0, 160, 320, 14, '#8fa0a9')}${box(0, 170, 320, 4, '#566a74')}
    <path d="M160 48V174" stroke="#3f4a51" stroke-width="2.500"/>
    ${op(box(96, 90, 134, 58, INK), 0.2)}<rect x="93" y="86" width="134" height="58" rx="3" fill="#a9b7bd"/>${box(93, 86, 134, 4, '#ccd6da')}
    ${[106, 124, 142, 178, 196, 214].map(x => [101, 129].map(y => mt(`M${x - 7} ${y}l3.500 -6h7l3.500 6l-3.500 6h-7z`, '#4f5d65') + `<circle cx="${x - 1}" cy="${y - 1}" r="2.600" fill="#93a2aa"/>`).join('')).join('')}
    ${[[62, 76], [160, 174]].map(([a, b]) => mt(`M153 ${a}H167L163 ${b}H157Z`, '#e8742f') + `<path d="M155 ${a + 4}h10M156 ${a + 8}h8" stroke="${GOLD}" stroke-width="1.500"/>`).join('')}
    <circle cx="160" cy="56" r="17" fill="#fff3c4" opacity=".75"/><circle cx="160" cy="58" r="8" fill="#fffdf0"/><path d="M146 46l-7 -7M160 38v-8M174 46l6 -7M143 58h-8" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><path d="M165 54L190 34L222 30" stroke="#4f5d65" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M196 33L222 30Q246 28 250 6" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M98 129L70 129" stroke="#4f5d65" stroke-width="10"/><rect x="34" y="118" width="40" height="22" rx="5" fill="#e5b844"/>${box(34, 132, 40, 8, '#c0932c')}<path d="M42 138L36 162" stroke="#3a3f42" stroke-width="12" stroke-linecap="round"/>
    ${tg(54, 100, '① ボルト', 103, 101, 13.5)}${tg(274, 62, '② ようせつ', 165, 70, 13)}${tg(258, 194, '② ようせつ', 163, 168, 13)}${tg(70, 194, 'Hがたの てっこつ', 60, 167, 12.5)}
    ${band2(268, 216, '① まんなか：ボルトを さきに しめる', '② うえと したの いた：ようせつ', NAVY, 15.5)}`);

  // ---------- デッキプレート ----------
  {
    const wave = (x, y, k) => rep(k, i => `L${x + i * 32} ${y}L${x + 5 + i * 32} ${y - 14}H${x + 22 + i * 32}L${x + 27 + i * 32} ${y}`).replace(/^L/, 'M') + `H${x + k * 32}`;
    // なみいた。(x, y) が まえの ひだりした、おくへ (dx, dy)
    const deck = (x, y, k, dx, dy) => rep(k, i => { const a = x + i * 32, p = [[a, y], [a + 5, y - 14], [a + 22, y - 14], [a + 27, y], [a + 32, y]], cl = ['#8d9ca4', '#cdd7db', '#6f838d', '#a9b7bd']; return [3, 0, 1, 2].map(j => mt(`M${p[j].join(' ')}L${p[j + 1].join(' ')}L${p[j + 1][0] + dx} ${p[j + 1][1] + dy}L${p[j][0] + dx} ${p[j][1] + dy}Z`, cl[j])).join(''); }) + `<path d="${wave(x, y, k)}" stroke="#4f626c" stroke-width="2.500" fill="none" stroke-linejoin="round"/>`;
    add('bl-step-deck', '320 256', 'くみおわったかいから、なみがたのてついた（デッキプレート）をしいてゆかをつくっていく', `
    ${bg(256, '#d5e6ea')}${cloud(50, 26, 0.7)}${cloud(196, 22, 0.6)}${city(190)}
    ${[74, 306].map(x => box(x - 6, 16, 12, 94, '#a9b7bd') + box(x - 1, 16, 4, 94, '#8d9ca4')).join('')}${box(68, 30, 244, 9, '#a9b7bd')}${box(68, 36, 244, 3, '#8d9ca4')}
    ${box(60, 106, 256, 12, '#93a3aa')}${mt('M20 174L68 112H78L32 174Z', '#7d8f99')}${mt('M286 174L306 112H316L298 174Z', '#7d8f99')}
    ${deck(28, 172, 6, 46, -62)}
    ${box(8, 172, 304, 18, '#6f838d')}${box(8, 172, 304, 4, '#a9b7bd')}${box(8, 178, 304, 7, '#566a74')}${[20, 300].map(x => box(x - 8, 172, 16, 42, '#8496a0') + box(x - 3, 172, 5, 42, '#5d6c75')).join('')}
    ${shadow(128, 128, 15, 3)}${stand([128, 128], 0.95, { ...WK, armN: [[1, -13], [8, -8], [16, -8]] })}${at(182, 101, -8, 1, deck(-36, 0, 2, 10, -9))}${shadow(222, 128, 14, 3)}${stand([224, 128], 0.95, { ...WG, flip: -1, armN: [[1, -13], [8, -8], [12, -8]] })}
    ${tg(74, 60, 'なみがたの てついた', 158, 95, 12.5)}${tg(272, 150, 'はり', 256, 181, 13)}
    ${band2(256, 206, 'デッキプレート', 'はりの うえに しいて ゆかに する', NAVY, 18)}`);
  }

  // ---------- 1かげつに 5かい（1かい＝3.6） ----------
  add('bl-otani-1973', '320 268', '1973ねんのホテルニューオータニのタワーでは、4だいのクレーンで1かげつに5かいずつくみあげた', `
    ${bg(268, '#d5e6ea')}${cloud(36, 44, 0.7)}${cloud(284, 120, 0.6)}${city(216)}${GR(214, 54)}
    ${[[112, -1, 26], [144, -1, 58], [176, 1, 58], [208, 1, 26]].map(([x, f, a]) => mast(x, 62, 74, 7) + crane(x, 62, 0.46, { f, a, l: 84, k: a > 40 ? 44 : 50 })).join('')}
    ${box(94, 74, 132, 144, '#efe3cc')}${mt('M226 74L244 64V206L226 218Z', '#bfae8c')}<path d="${rep(40, i => `M98 ${n1(75.9 + i * 3.6)}H222`)}" stroke="#6f9ab4" stroke-width="1.900" stroke-dasharray="9 2"/>${mt('M94 74L112 64H244L226 74Z', '#d9dad2')}
    ${op(box(94, 74, 132, 18, '#f0a04a'), 0.55)}${op(mt('M226 74L244 64V82L226 92Z', '#c9702a'), 0.6)}<path d="M94 92H226" stroke="${RED}" stroke-width="2.500"/>
    ${dv(254, 72, 91, RED, 4)}${arrow(74, 72, 0, 24, '#e8742f', 9)}
    ${tree(40, 222, 0.9)}${tree(66, 224, 0.7)}${tree(276, 222, 0.9)}
    ${tg(260, 22, '4だいの クレーン', 212, 50, 12)}${tg(285, 82, '5かい', null, null, 14)}${tg(43, 112, '1かげつで', null, null, 13)}
    ${band2(268, 218, '1かげつに 5かいずつ くみあげた', '1973ねん・40かいの タワー', NAVY, 17)}`);

  // ---------- だいざごと のぼる ----------
  {
    const seat = (y, o) => box(94, y - 9, 62, 9, o ? 'none' : '#c9634e') + (o ? '' : box(94, y - 9, 62, 3, '#e08a76') + box(114, y - 15, 22, 8, '#a04a38'));
    add('bl-floor-climb', '320 272', 'フロアクライミングでは、クレーンをささえるだいざごと、たてもののうえのかいへよじのぼる', `
    ${bg(272, '#d5e6ea')}${cloud(36, 66, 0.6)}${city(216)}${GR(216, 56)}
    ${box(50, 82, 150, 136, '#efe3cc')}${box(104, 82, 42, 136, '#d3c4a3')}
    ${mast(125, 56, 184, 15)}${crane(125, 56, 0.95, { a: 9, l: 150, k: 42, st: 1, load: steel(46) })}
    ${rep(7, i => box(46, 82 + i * 22, 158, 5, '#a3a69d') + box(46, 82 + i * 22, 158, 2, '#d9dad2'))}${[50, 200].map(x => box(x - 4, 82, 8, 136, '#8496a0') + box(x, 82, 4, 136, '#5d6c75')).join('')}${box(113, 79, 24, 9, '#5d6c75')}
    ${mast(125, 88, 184, 15)}${seat(192)}<rect x="94" y="139" width="62" height="9" fill="#fff" fill-opacity=".5" stroke="#c9634e" stroke-width="2" stroke-dasharray="4 3"/>
    ${arrow(172, 146, 0, 36, '#e8742f', 10)}${arrow(78, 146, 0, 36, '#e8742f', 10)}
    ${stand([64, 82], 0.5, WK)}${stand([176, 82], 0.5, { ...WG, flip: -1 })}
    ${dv(216, 84, 192, BLU, 5)}${T(268, 124, 'だいざは', 13)}${B(268, 144, 'やく 5かい', BLU, 16)}${T(268, 162, 'した', 13)}${tg(30, 172, 'だいざ', 98, 187, 13)}
    ${band2(272, 220, 'だいざごと うえの かいへ', 'フロアクライミング', NAVY, 18)}`);
  }

  // ---------- マストを つぎたす ----------
  {
    const RD = ['#d9503f', '#a8382a', '#f0a090'];
    const one = (x, up) => box(x + 40, 116, 78, 100, '#efe3cc') + rep(5, i => box(x + 37, 116 + i * 20, 84, 4, '#a3a69d')) + [44, 114].map(u => box(x + u - 3, 116, 7, 100, '#8496a0')).join('') + `<path d="M${x + 24} 150H${x + 42}M${x + 24} 190H${x + 42}" stroke="#5d6c75" stroke-width="4"/>` + (up ? crane(x + 24, 66, 0.82, { a: 6, l: 116, k: 30, st: 1, top: 0 }) : crane(x + 24, 100, 0.82, { a: 6, l: 116, k: 16, st: 1, top: 0 })) + mast(x + 24, up ? 82 : 100, 212, 13) + (up ? mast(x + 24, 66, 82, 13, RD) : mast(x + 24, 48, 82, 13, RD)) + box(x + 10, 208, 28, 8, '#8b9694');
    add('bl-mast-climb', '320 270', 'マストクライミングでは、ささえるはしら（マスト）をうえにつぎたし、のびたぶんをクレーンがのぼる', `
    ${box(0, 0, 160, 216, '#d5e6ea')}${box(160, 0, 160, 216, '#c9dfe6')}${cloud(126, 48, 0.6)}${cloud(290, 26, 0.6)}${GR(212, 58)}
    ${one(10)}${one(172, 1)}${arrow(34, 45, 180, 14, '#e8742f', 8)}${arrow(222, 74, 0, 28, '#e8742f', 9)}
    ${stand([92, 116], 0.5, WK)}
    ${box(158, 0, 4, 270, WHITE)}${tg(104, 26, '① つぎたす', 38, 58, 13)}${tg(276, 94, '② のぼる', null, null, 13)}${tg(112, 172, 'マスト', 36, 172, 13)}
    ${band2(270, 218, 'マストを のばして のぼる', 'マストクライミング', NAVY, 18)}`);
  }

  // ---------- おやが こを くみたてる ----------
  add('bl-down-1', '320 264', 'おくじょうのタワークレーン（おや）が、ひとまわりちいさいクレーン（こ）をちかくにくみたてる', `
    ${bg(264, '#d5e6ea')}${cloud(150, 24, 0.6)}${cloud(286, 40, 0.6)}${mt('M0 214V176H40V150H62V214ZM270 214V160H296V178H320V214Z', '#bfd4da')}
    ${roof(158, 14, 292)}
    ${mast(74, 98, 158, 17)}${box(56, 152, 36, 7, '#5d6c75')}${crane(74, 98, 1.2, { a: 14, l: 126, k: 34, st: 1, load: `<path d="M-22 14L0 2L22 14" stroke="#4f5d65" stroke-width="1.400" fill="none"/><g transform="translate(-27 21)">${jib(56, 6, BLC)}</g>` })}
    ${mast(234, 134, 158, 11, BLC)}${box(221, 153, 26, 6, '#5d6c75')}${crane(234, 134, 0.72, { arm: 0, c: BLC, f: 1 })}
    ${shadow(186, 159, 10, 2)}${stand([186, 158], 0.62, { ...WK, head: -14 })}${stand([276, 158], 0.62, { ...WG, flip: -1, head: -10 })}
    ${tg(32, 38, 'おや', 58, 82, 15)}${tg(288, 96, 'こ', 244, 121, 15)}${tg(146, 116, 'くみたてる', 202, 111, 13)}
    ${band2(264, 212, 'おやが こを くみたてる', 'こは ひとまわり ちいさい', NAVY, 18)}`);

  // ---------- こが おやを、まごが こを ----------
  {
    // した へ おろす ぶひん
    const part = (w, c) => `<path d="M${-w / 2 + 3} 11L0 2L${w / 2 - 3} 11" stroke="#4f5d65" stroke-width="1.400" fill="none"/><g transform="translate(${-w / 2} 18)">${jib(w, 6, c)}</g>`;
    const ghost = (x, y, s, f, l) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" fill="none" stroke="#7d8d96" stroke-width="2" stroke-dasharray="4 3"><path d="M-8 0V-22H12V0ZM-8 -12H-32V0M12 -14L${l} -30M12 -8L${l} -24V-30"/></g>`;
    add('bl-down-2', '320 280', 'こがおやをかいたいしてぶひんをしたへおろし、さらにちいさいまごをくみたてる。まごがこをかいたいする', `
    ${box(0, 0, 160, 228, '#d5e6ea')}${box(160, 0, 160, 228, '#c9dfe6')}${cloud(30, 50, 0.5)}${cloud(280, 40, 0.5)}
    ${roof(140, 52, 108)}${roof(140, 162, 104)}${box(0, 216, 320, 12, '#cdbb99')}
    ${mast(82, 116, 140, 13)}${ghost(82, 114, 0.8, 1, 0)}${box(70, 135, 24, 6, '#5d6c75')}${mast(134, 92, 140, 11, BLC)}${box(122, 135, 24, 6, '#5d6c75')}${crane(134, 92, 0.72, { f: -1, a: 14, l: 144, k: 88, c: BLC, load: part(34, YEL) })}
    ${mast(238, 118, 140, 11, BLC)}${ghost(238, 116, 0.66, -1, 0)}${box(226, 135, 24, 6, '#5d6c75')}${mast(190, 106, 140, 8, GRC)}${box(181, 136, 18, 5, '#5d6c75')}${crane(190, 106, 0.52, { a: 16, l: 200, k: 108, c: GRC, load: part(44, BLC) })}
    ${stand([106, 140], 0.52, WK)}${stand([214, 140], 0.52, WG)}
    ${arrow(29, 200, 180, 32, '#e8742f', 9)}${arrow(293, 200, 180, 32, '#e8742f', 9)}
    ${box(158, 0, 4, 280, WHITE)}
    ${tg(86, 74, 'おや', 82, 122, 13.5)}${tg(138, 34, 'こ', 136, 82, 13.5)}${tg(188, 64, 'まご', 188, 96, 13.5)}${tg(238, 90, 'こ', 238, 122, 13.5)}
    ${tg(98, 184, 'ぶひんを したへ', null, null, 12)}${tg(222, 184, 'ぶひんを したへ', null, null, 12)}
    ${box(0, 226, 160, 54, NAVY)}${box(162, 226, 158, 54, '#35606a')}${B(80, 248, '① こが おやを', WHITE, 14)}${B(80, 268, 'ばらす', GOLD, 15)}${B(241, 248, '② まごが こを ばらす', WHITE, 13.5)}${B(241, 268, 'まごは こが くみたてた', GOLD, 12)}${box(158, 226, 4, 54, WHITE)}`);
  }
})();
