// 場面の図：まちのなか その43（ひじょうぐち：せかい・ことば・おおきさと きょり）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, bg, shadow, cloud, sun, tree, drop, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', STD = '#8496a0', TR = '#4f5d65', TEAL = '#35606a', PLUM = '#5b5276', BRN = '#6b4a33', MOSS = '#47684a', ORG = '#d98a3c', SK = '#f3cfae', SKG = '#a9b8be', PT = '#4f6f8c';
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  // かぶりもの・かみがた。あたまの まんなかが 原点、みぎむき
  const hatOf = (h, c) => ({ mage: mt('M-4 -8.800Q4 -12 8 -5.200Q3 -6 -2 -3.500Z', '#e3c3a6') + `<path d="M-8 -7Q-6 -12.500 1 -11" stroke="#33302d" stroke-width="3.200" fill="none" stroke-linecap="round"/>`, bun: `<circle cx="-7.500" cy="-8" r="4.500" fill="${c}"/><path d="M-12 -11L-3 -5" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/>`, band: '<path d="M-9 -3.500L8 -3.800" stroke="#e9d9a8" stroke-width="2.400"/>', wide: `<path d="M-9 -2Q-14 2 -11 6T-11 13Q-6 16 -3 11L-2 2Z" fill="#6b4a35"/><path d="M-6 -7Q-6 -16 0 -16T7 -7Z" fill="${c}"/><ellipse cy="-6.500" rx="14.500" ry="2.800" fill="${c}"/><path d="M-5 -9Q-14 -16 -15 -8Q-10 -11 -5 -7Z" fill="#e6dcc4"/>`, bowl: `<path d="M-8 -6Q-8 -15 0 -15T8 -6Z" fill="${c}"/><path d="M-11 -5.500H12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`, helm: `<path d="M-9.500 -2Q-10 -12 0 -12T9 -4Z" fill="${c}"/>`, tokin: `<path d="M-8.500 -4Q-8 -12 0 -12Q7 -12 8 -5Z" fill="#33302d"/><path d="M-8 -8Q-13 -17 -6 -18Q0 -17 -1 -10Z" fill="#33302d"/>`, flat: `<ellipse cx="-1" cy="-8.500" rx="12" ry="4.500" fill="${c}"/><path d="M-7 -11Q-15 -18 -17 -10Q-12 -12 -7 -8Z" fill="#f1e9d6"/>`, tri: `<path d="M-7 -7Q-7 -15 0 -15T7 -7Z" fill="${c}"/><path d="M-14 -11Q-8 -3 0 -4.500Q9 -4 14 -9Q4 -7 -2 -8Z" fill="${c}"/>`, mous: `<path d="M5 3.600Q8 2.600 9.500 4.800" stroke="${c}" stroke-width="2.200" stroke-linecap="round" fill="none"/>` }[h] || '');
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', sock, puff } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${sock ? `<path d="${pl(l.slice(-2))}" stroke="${sock}" stroke-width="5" stroke-linecap="round"/>` : ''}<path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${puff ? `<ellipse cx=".500" cy="3" rx="8" ry="6" fill="${puff}"/><path d="M-3 0V7M4 0V7" stroke="#e5b844" stroke-width="1.500"/>` : ''}${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  // ながさの せん
  const dh = (a, b, y, c = BLU, t = 6) => `<path d="M${n1(a)} ${y}H${n1(b)}M${n1(a)} ${y - t}v${2 * t}M${n1(b)} ${y - t}v${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;

  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' };
  const ng = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const RUN = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
  const G = '#1f9d6b';
  // ひじょうぐちの はこ・いた。(x, y) が中心、72×41 を s ばい。w=しろ（こっち）、f=-1 で ひだりむき、fr='' で わくなし、g は じの いろ、wc は しろの いろ
  const sign = (x, y, s = 1, { w = 0, f = 1, fr = '#7d8d96', g = G, wc = WHITE } = {}) => `<g transform="translate(${x} ${y}) scale(${n1(s * f * 100) / 100} ${s})">${fr ? `<rect x="-39" y="-23" width="78" height="46" rx="4" fill="${fr}"/>` : ''}<rect x="-36" y="-20.500" width="72" height="41" rx="2.500" fill="${w ? wc : g}"/>${w ? `<g transform="translate(-14 1.500)">${RUN(g)}</g><path d="M7 0H28M20 -8L28.500 0L20 8" stroke="${g}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M8 15.500V-15.500H28V15.500" stroke="${wc}" stroke-width="4" fill="none"/><g transform="translate(-11 1.500)">${RUN(wc)}</g>`}</g>`;
  const glow = (id, x, y, rx, ry, c = '#bdf0d2', o = 0.9) => `<defs><radialGradient id="${id}"><stop offset=".35" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
  // とびら。(x, y) が ひだりうえ
  const door = (x, y, w, h, c = ['#8d9ca4', '#b9c6ca', '#a3b2b8']) => box(x - 4, y - 4, w + 8, h + 4, c[0]) + box(x, y, w, h, c[1]) + box(n1(x + w * 0.86), y, n1(w * 0.14), h, c[2]) + box(n1(x + w * 0.16), n1(y + h * 0.12), n1(w * 0.3), n1(h * 0.42), '#dcebee') + `<path d="M${n1(x + w * 0.78)} ${n1(y + h * 0.55)}h-9" stroke="#5d6c75" stroke-width="3.500" stroke-linecap="round"/>`;
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);

  const TILT = '#1b7a55', CEIL = c => box(0, 0, 320, 12, '#f8f4e8') + box(0, 12, 320, 4, c || '#d2c9b5');
  // とけい。min ぶんを ぬる
  const clock = (x, y, r, min, c = ORG) => { const a = min / 60 * 2 * Math.PI, k = r * 0.8; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.88)}" fill="${WHITE}"/>${min >= 60 ? `<circle cx="${x}" cy="${y}" r="${n1(k)}" fill="${c}"/>` : `<path d="M${x} ${y}V${n1(y - k)}A${n1(k)} ${n1(k)} 0 ${min > 30 ? 1 : 0} 1 ${n1(x + k * Math.sin(a))} ${n1(y - k * Math.cos(a))}Z" fill="${c}"/>`}<path d="${[...Array(12)].map((_, i) => { const t = i * Math.PI / 6; return `M${n1(x + r * 0.84 * Math.sin(t))} ${n1(y - r * 0.84 * Math.cos(t))}L${n1(x + r * 0.68 * Math.sin(t))} ${n1(y - r * 0.68 * Math.cos(t))}`; }).join('')}" stroke="${INK}" stroke-width="1.500"/><path d="M${x} ${n1(y - r * 0.7)}V${y}L${n1(x + r * 0.62 * Math.sin(a))} ${n1(y - r * 0.62 * Math.cos(a))}" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const puff = (x, y, s, o = 0.5, c = '#d5d9da') => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M-40 12Q-56 10 -52 -2Q-48 -13 -34 -9Q-28 -24 -10 -18Q2 -28 16 -16Q32 -22 38 -8Q54 -6 50 6Q46 14 32 12Z" fill="${c}"/>`;
  const EX = (x, y, s) => at(x, y, 0, s, `<rect x="-34" y="-17" width="68" height="34" rx="4" fill="#7d8d96"/>${box(-31, -14, 62, 28, WHITE)}<text y="9" text-anchor="middle" style="fill:#c9402f;font:900 24px system-ui,sans-serif">EXIT</text>`);
  // しかくい はこ。(x, y) が中心、h が ひょうじの たて。w=1 は つうろ（しろじに みどり）
  const sq = (x, y, h, w = 0) => at(x, y, 0, n1(h / 41 * 100) / 100, `<rect x="-23.500" y="-23.500" width="47" height="47" rx="3.500" fill="#7d8d96"/>${box(-20.5, -20.5, 41, 41, w ? WHITE : G)}` + (w ? `<g transform="translate(-9 1.500) scale(.72)">${RUN(G)}</g><path d="M3 1H15M10 -5L16 1L10 7" stroke="${G}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M5 15.500V-13H17V15.500" stroke="${WHITE}" stroke-width="3.500" fill="none"/><g transform="translate(-7.500 2) scale(.76)">${RUN(WHITE)}</g>`));
  // てんじょうの しろい あかり。(x, y) は てんじょうの めん
  const lamp = (x, y, w = 34) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="9" rx="3" fill="#b9c6cb"/><rect x="${x - w / 2 + 4}" y="${y + 4}" width="${w - 8}" height="7" rx="3" fill="#fffbe0"/>`;
  const beam = (x, y, a, b, h, o = 0.5) => mt(`M${x - a} ${y}L${x - b} ${h}H${x + b}L${x + a} ${y}Z`, '#ffeeb0').replace('/>', ` opacity="${o}"/>`);
  const WALK = { legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 9], [-7, 16]] };
  const go = (x, y, l, c = '#fbe08a', f = 1) => `<path d="M${x} ${y}h${l * f}M${x + (l - 9) * f} ${y - 9}l${10 * f} 9l${-10 * f} 9" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const S = (x, y, s, z = 14, c = INK) => T(x, y, s, z, c, 'start', 700);
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');

  // ---------- せかいの でぐち ----------
  add('exit-world', '320 250', 'にほんでうまれたマークは1987ねんにせかいのきまり（アイエスオー）になった。アメリカではえいごのイグジットのもじのサインもある', `
    ${box(0, 0, 140, 176, '#dfe8e2')}${box(140, 0, 180, 176, '#efe0cc')}${CEIL()}${box(0, 170, 140, 38, '#b9b394')}${box(140, 170, 180, 38, '#b08a62')}${box(0, 166, 140, 5, '#9aa08a')}${box(140, 166, 180, 5, '#8a6449')}
    ${glow('exit-world-a', 76, 52, 78, 48)}${door(52, 90, 48, 80)}${sign(76, 52, 1.15)}
    ${glow('exit-world-b', 231, 52, 78, 46, '#ffd0bd', 0.8)}${door(207, 90, 48, 80, ['#6f4c33', '#a97b55', '#8d6544'])}${EX(231, 52, 1.3)}
    ${shadow(26, 182, 16, 3)}${stand([26, 181], 1.25, { ...BOY, happy: true, head: -14 })}${shadow(296, 182, 16, 3)}${stand([296, 181], 1.35, { ...YEL, flip: -1, happy: true, head: -14, hair: '#c9954e' })}
    ${box(138, 0, 4, 208, WHITE)}${tg(69, 193, 'にほん・ヨーロッパ', null, null, 12)}${tg(231, 193, 'アメリカ（もじの サイン）', null, null, 11.5)}
    ${cap(250, 208, '1987ねん、えが せかいの きまりに', TILT, 17)}`);

  // ---------- むき ----------
  add('exit-look', '320 256', 'はしるひとは、いつもドアのあるほうをむいている。ひだりむきとみぎむきのりょうほうをさがし、やじるしとおなじむきかたしかめる', `
    ${bg(256, '#e6e2d4')}${CEIL()}${box(0, 172, 320, 36, '#c2b294')}${box(0, 168, 320, 5, '#a99a7c')}
    <path d="M58 16V34M102 16V34M218 16V34M262 16V34" stroke="#93a3aa" stroke-width="3"/>${glow('exit-look-a', 80, 58, 80, 46)}${glow('exit-look-b', 240, 58, 80, 46)}${sign(80, 60, 1.3, { f: -1 })}${sign(240, 60, 1.3)}
    ${tg(80, 106, 'ひだり むき', null, null, 13.5)}${tg(240, 106, 'みぎ むき', null, null, 13.5)}
    ${go(104, 140, 56, G, -1)}${go(216, 140, 56, G)}
    ${shadow(160, 200, 24, 4)}${back(160, 200, 1.9, KID)}${q(188, 116, 12)}
    ${band2(256, 208, 'ひとは ドアの ほうを むいて いる', 'やじるしと おなじ むきかな？', TILT, 16.5)}`);

  // ---------- いつもと ちがう ----------
  {
    const desk = (x, y) => box(x, y, 60, 7, '#c39a6a') + box(x + 3, y + 7, 5, 31, '#8a6449') + box(x + 52, y + 7, 5, 31, '#8a6449');
    const lampH = (x, r) => at(x, 16, r, 1, `<path d="M0 0V24" stroke="#8a7a69" stroke-width="2"/><path d="M-13 34Q-11 22 0 22T13 34Z" fill="#c9634e"/><ellipse cy="34" rx="7" ry="4" fill="#fff3b8"/>`);
    add('ew-hijo-meaning', '320 252', '「ひじょう」は、いつもとかわること。ふだんのひと、じしんやかじのような、おもいがけないときをくらべる', `
    ${box(0, 0, 160, 252, '#f3e6d0')}${box(160, 0, 160, 252, '#e2d3c6')}${CEIL()}${box(0, 170, 160, 36, '#d3b48a')}${box(160, 170, 160, 36, '#bd9d78')}
    ${lampH(118, 0)}${win(14, 34, 66, 52)}${sun(62, 52, 7)}${mt('M18 82V74Q36 64 50 72T76 70V82Z', '#8fb583')}
    ${desk(76, 146)}${at(108, 143, 0, 1, mt('M-14 -3Q-7 -7 0 -3Q7 -7 14 -3V2Q7 -2 0 2Q-7 -2 -14 2Z', WHITE))}${stand([52, 188], 1.6, { ...BOY, happy: true, head: 6, armN: [[1, -13], [9, -9], [17, -9.5]] })}
    ${win(180, 34, 66, 52)}${mt('M194 82V60H216V82Z', '#8a7a69')}${puff(214, 48, 0.42, 0.9, '#8e9597')}${mt('M198 70Q194 60 203 52Q203 58 208 55Q214 62 210 70Z', '#e08a3c')}${mt('M201 70Q199 65 204 60Q209 65 207 70Z', '#fbe08a')}
    ${lampH(286, 26)}<path d="M262 30Q256 40 262 50M306 52Q314 58 306 66" stroke="#a84c39" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${at(240, 190, -3, 1, box(-42, -56, 84, 8, '#c39a6a') + box(-38, -48, 6, 48, '#8a6449') + box(32, -48, 6, 48, '#8a6449'))}${kid(232, 178, 1.15, { ...KID, sit: 1, head: 8, armN: [[1, -13], [6, -14], [11, -20]] })}
    <path d="M186 150l-8 8l8 8l-8 8M294 146l8 8l-8 8l8 8" stroke="#a84c39" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M150 104l16 12l-16 12z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${box(0, 206, 160, 46, NAVY)}${box(160, 206, 160, 46, '#a84c39')}${B(80, 235, 'いつも', WHITE, 18)}${B(240, 226, 'いつもと ちがう', WHITE, 16)}${B(240, 245, '＝ ひじょう', GOLD, 15)}`);
  }

  // ---------- 711ねん ----------
  add('ew-711', '320 256', '711ねんのきろくに、きゅうでんをまもる「えじ」は「ひじょうのそなえ」とかいてある。1300ねんいじょうまえからあることば', `
    ${bg(256, '#d5e6ea')}${cloud(26, 34, 0.7)}${mt('M0 128Q60 96 130 118T320 104V200H0Z', '#a9c79a')}${box(0, 176, 320, 34, '#d9c39a')}${box(0, 176, 320, 5, '#c5ab7c')}
    ${box(6, 112, 188, 64, '#f6efe0')}${mt('M-6 112L8 98H192L206 112Z', '#7f8f92')}${box(-6, 110, 212, 5, '#66767a')}
    ${box(58, 66, 84, 110, '#8a4a38')}${box(68, 84, 64, 92, '#4f3a30')}${mt('M40 66Q52 58 62 38H138Q148 58 160 66Z', '#7f8f92')}${mt('M62 38H138L141 44H59Z', '#9fadb0')}<path d="M62 38H138M40 66H160" stroke="#5f6f73" stroke-width="5" stroke-linecap="round"/><path d="M74 42L66 64M90 42L86 64M110 42L114 64M126 42L134 64" stroke="#66767a" stroke-width="2.500"/>
    ${[52, 138].map(x => box(x, 68, 10, 108, '#c9634e') + box(x, 68, 3, 108, '#dc8370')).join('')}${box(48, 78, 104, 8, '#c9634e')}
    <path d="M124 74V204" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>${mt('M124 52L130 70L124 80L118 70Z', '#c3ced3')}${mt('M124 52L130 70L124 80Z', '#93a3aa')}
    ${shadow(100, 204, 28, 4)}${stand([98, 203], 1.85, { top: '#5f7f9f', coat: '#5f7f9f', bottom: '#f1e9d6', hair: '#33302d', hat: 'tokin', armN: [[1, -13], [7, -9], [14, -12]], ex: box(-5.5, -4.5, 11.5, 3, '#3a3833') })}
    ${mt('M212 60H312V170H212Z', '#2a2924').replace('/>', ' opacity=".14"/>')}${box(214, 56, 94, 108, '#f3e3b0')}${box(210, 54, 6, 112, '#8a6449')}${box(306, 54, 6, 112, '#8a6449')}<path d="M297 66V154M226 66V146" stroke="#b7a06f" stroke-width="2.500" stroke-dasharray="7 4"/>${B(261, 104, 'ひじょう', INK, 11.5)}${B(261, 121, 'の', INK, 12)}${B(261, 138, 'そなえ', INK, 12.5)}
    ${tg(254, 34, '711ねんの きろく', null, null, 12.5)}${tg(38, 154, 'えじ', 90, 166, 14)}
    ${band2(256, 208, 'きゅうでんを まもる「えじ」', '1300ねん いじょう まえからの ことば', '#7a4038', 17)}`);

  // ---------- ひじょうに おおきい ----------
  {
    const melon = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${n1(r / 40 * 100) / 100})"><circle r="40" fill="#5f9f6a"/><path d="M-26 -30Q-44 0 -26 30L-18 35Q-34 0 -18 -35ZM-7 -39Q-14 0 -7 39H4Q-2 0 4 -39ZM15 -37Q26 0 15 37L25 31Q38 0 25 -31Z" fill="#2f6f4a"/><ellipse cx="-14" cy="-22" rx="11" ry="6" fill="${WHITE}" opacity=".25" transform="rotate(-35 -14 -22)"/><path d="M0 -39Q2 -48 10 -48" stroke="#8a7a4a" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    add('ew-hijo-ni', '320 246', '「ひじょうに おおきい」の「ひじょう」もおなじことば。「なみのていどでない」といういみ', `
    ${bg(246, '#cfe6ee')}${sun(34, 32, 13)}${cloud(120, 30, 0.8)}${mt('M0 128Q80 104 170 124T320 116V206H0Z', '#a9c79a')}${box(0, 176, 320, 30, '#b99b76')}${mt('M0 176H320V182H0Z', '#c9ae88')}<path d="M10 180Q60 160 110 180M126 186Q150 176 160 184" stroke="#5f9f6a" stroke-width="4" fill="none" stroke-linecap="round"/>${mt('M30 176Q20 160 34 158Q44 162 40 174Z', '#72a673')}
    ${shadow(66, 196, 22, 3)}${melon(66, 180, 17)}${shadow(228, 198, 74, 6)}${melon(228, 128, 70)}
    ${shadow(132, 198, 18, 3)}${stand([128, 197], 1.35, { ...KID, happy: true, head: -14, armN: [[1, -13], [6, -17], [10, -25]] })}
    ${tg(66, 142, 'ふつう', null, null, 13.5)}${tg(228, 30, 'ひじょうに おおきい', null, null, 14.5)}
    ${cap(246, 204, 'なみの ていどで ない ＝ ひじょう', TILT, 16.5)}`);
  }

  // ---------- ひざう ----------
  add('ew-hizau', '320 246', 'むかしは、かなで「ひざう」とかいたものもある', `
    ${box(0, 0, 160, 246, '#c9ae80')}<path d="M0 50H160M0 100H160M0 150H160M80 0V204" stroke="#b79a6a" stroke-width="2"/>${box(160, 0, 160, 246, '#cfdde3')}${box(160, 176, 160, 30, '#a97b55')}${box(160, 172, 160, 6, '#c39a6a')}
    ${mt('M14 28H104V178H14Z', '#2a2924').replace('/>', ' opacity=".16"/>')}${box(14, 22, 84, 150, '#f3e3b0')}${box(8, 18, 8, 158, '#7a4a35')}${box(96, 18, 8, 158, '#7a4a35')}${box(20, 22, 4, 150, '#e0cb92')}
    ${B(58, 66, 'ひ', INK, 34)}${B(58, 108, 'ざ', INK, 34)}${B(58, 150, 'う', INK, 34)}
    <rect x="114" y="112" width="34" height="58" rx="4" fill="#3f4448"/><rect x="118" y="116" width="26" height="18" rx="3" fill="#20262c"/><rect x="118" y="138" width="26" height="28" rx="2" fill="#565d63"/>${at(130, 58, 14, 1, box(-3, -30, 6, 48, '#c39a6a') + mt('M-3.500 18H3.500Q4 28 0 38Q-4 28 -3.500 18Z', '#33302d'))}
    ${mt('M180 172L188 78Q214 68 240 78Q266 68 292 78L300 172Z', '#4f7fa8')}${mt('M188 166L194 76Q216 68 240 80V170Q214 160 188 166Z', WHITE)}${mt('M292 166L286 76Q264 68 240 80V170Q266 160 292 166Z', '#f1ece0')}${sign(214, 110, 0.5, { fr: '' })}<path d="M200 136h28M199 146h29" stroke="#cfc9ba" stroke-width="3"/>${B(267, 104, 'ひ', INK, 20)}${B(267, 125, 'じ', INK, 20)}${B(271, 141, 'ょ', INK, 18)}${B(267, 161, 'う', INK, 20)}
    <path d="M152 84l18 13l-18 13z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${box(0, 204, 160, 42, '#7a4038')}${box(160, 204, 160, 42, NAVY)}${B(80, 231, 'むかしの かきかた', WHITE, 15.5)}${B(240, 231, 'いまの よみ', WHITE, 16)}`);

  // ---------- みちびく ----------
  add('ew-yudo', '320 246', '「ゆうどう」は「さそいみちびくこと」。ゆうどうとうは、ひとをひなんぐちへみちびくあかり', `
    ${bg(246, '#e2dfd0')}${CEIL()}${box(0, 172, 320, 34, '#c2b294')}${box(0, 168, 320, 5, '#a99a7c')}${mt('M0 178H272L246 204H0Z', '#dcefd9').replace('/>', ' opacity=".7"/>')}
    ${glow('ew-yudo-g', 254, 62, 96, 74)}${box(226, 92, 56, 80, '#8d9ca4')}${box(231, 97, 46, 75, '#bfe0ec')}${mt('M231 146Q250 136 277 144V172H231Z', '#8fb583')}${mt('M277 97L294 104V182L277 172Z', '#b9c6ca')}${sign(254, 58, 1.2)}
    ${shadow(48, 198, 22, 3)}${shadow(98, 198, 18, 3)}${stand([48, 196], 1.75, { ...BOY, ...WALK, top: '#6a98bd', head: -6 })}${stand([98, 196], 1.4, { ...KID, ...WALK, happy: true, head: -8, armN: [[1, -13], [5, -8], [10, -9]] })}
    ${go(134, 148, 74, TILT)}${tg(168, 124, 'みちびく', null, null, 15)}${tg(130, 42, 'ゆうどう とう', 206, 56, 14)}
    ${cap(246, 204, 'ゆうどう ＝ さそって みちびく', TILT, 18)}`);

  // ---------- 26じょう ----------
  add('ew-law26', '320 250', 'ゆうどうとうとゆうどうひょうしきのつけかたは、しょうぼうほうのせいれいの26じょうできまっている', `
    ${bg(250, '#e6e2d4')}${CEIL()}${box(0, 178, 320, 30, '#a97b55')}${box(0, 174, 320, 7, '#c39a6a')}
    ${mt('M14 178L18 42H156L162 178Z', '#2a2924').replace('/>', ' opacity=".12"/>')}<rect x="14" y="34" width="138" height="142" rx="5" fill="#a84c39"/>${box(22, 38, 126, 134, WHITE)}${box(22, 38, 8, 134, '#e2dccb')}${B(89, 62, 'しょうぼうほうの', INK, 13.5)}${B(89, 80, 'せいれい', INK, 13.5)}<rect x="42" y="92" width="94" height="34" rx="5" fill="#f2cf6b"/>${B(89, 116, '26じょう', INK, 20)}<path d="M42 138h94M42 148h94M42 158h60" stroke="#cfc9ba" stroke-width="3.500"/>
    <path d="M160 100l15 11l-15 11z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${glow('ew-law26-g', 248, 56, 78, 46)}${sign(248, 50, 1.05)}${sign(248, 128, 0.95, { w: 1, fr: '#cfd6d6' })}
    ${tg(248, 86, 'ゆうどうとう', null, null, 13)}${tg(248, 162, 'ゆうどう ひょうしき', null, null, 12.5)}
    ${cap(250, 206, 'つけかたは 26じょうで きまって いる', NAVY, 16)}`);

  // ---------- 2つの あかり ----------
  add('ew-two-lights', '320 250', 'みどりのゆうどうとうは、でぐちとにげるむきをしめす。てんじょうのしろいひじょうようのしょうめいは、ていでんのときにゆかをてらす。べつのもの', `
    ${bg(250, '#2f3b52')}${box(0, 0, 320, 12, '#3f4c66')}${box(0, 12, 320, 4, '#1d2638')}${box(0, 172, 320, 34, '#26314a')}${box(0, 168, 320, 5, '#46566f')}
    ${glow('ew-two-lights-g', 74, 62, 90, 72, '#8fe8b8', 0.75)}${door(50, 104, 48, 68, ['#4f5d72', '#71829a', '#5d6d86'])}${sign(74, 69, 1.2)}
    ${beam(232, 24, 12, 62, 190, 0.38)}<ellipse cx="232" cy="190" rx="62" ry="10" fill="#ffeeb0" opacity=".75"/>${lamp(232, 14)}${shadow(232, 192, 18, 3)}${stand([230, 191], 1.5, { ...BOY, ...WALK, head: 12 })}
    ${tg(74, 26, 'ゆうどうとう', null, null, 13)}${tg(272, 52, 'ひじょうとう', 245, 22, 11.5)}
    ${box(0, 204, 160, 46, TILT)}${box(160, 204, 160, 46, '#7a6a3a')}${box(158, 0, 4, 250, '#6b7a94')}${B(80, 233, 'でぐちを しめす', WHITE, 16.5)}${B(240, 233, 'ゆかを てらす', WHITE, 16.5)}`);

  // ---------- 1ルクス ----------
  add('ew-1lux', '320 256', 'ひじょうようのしょうめいは、ていでんしてもよびのでんきで30ぷんいじょうつき、ゆかで1ルクス（けいこうとうやエルイーディーなら2ルクス）いじょうのあかるさをたもつ', `
    ${bg(256, '#2f3b52')}${box(0, 0, 320, 12, '#3f4c66')}${box(0, 12, 320, 4, '#1d2638')}${mt('M0 170H320V208H0Z', '#26314a')}${box(0, 166, 320, 5, '#46566f')}${[24, 170].map(x => box(x, 60, 34, 106, '#3b4862')).join('')}
    ${beam(114, 24, 14, 84, 186, 0.4)}<ellipse cx="114" cy="186" rx="84" ry="13" fill="#ffeeb0"/>${lamp(114, 14, 42)}
    ${shadow(84, 190, 18, 3)}${stand([82, 189], 1.45, { ...KID, ...WALK, head: 14, armN: [[1, -13], [5, -8], [10, -9]] })}
    ${clock(256, 74, 40, 30)}${tg(256, 134, '30ぷん いじょう', null, null, 13.5)}${tg(174, 116, 'ゆか', 146, 185, 13)}
    ${band2(256, 206, 'ゆかで 1ルクス いじょう', 'けいこうとう・エルイーディーは 2ルクス', '#7a5f2a', 17.5)}`);

  // ---------- 2つの ほうりつ ----------
  {
    const bk = (x, y, w, h, c, d) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${d}"/>${box(x + 6, y + h - 10, w - 6, 7, '#f3ecd8')}<rect x="${x}" y="${y}" width="${w}" height="${h - 11}" rx="4" fill="${c}"/>${box(x + 7, y, 3, h - 11, d)}`;
    add('ew-two-laws', '320 250', 'ゆうどうとうはしょうぼうほう、ひじょうようのしょうめいはけんちくきじゅんほう。きめているほうりつがちがう', `
    ${box(0, 0, 142, 250, '#dfe8e2')}${box(142, 0, 178, 250, '#efe6d3')}${CEIL()}${box(0, 178, 320, 30, '#a97b55')}${box(0, 174, 320, 6, '#c39a6a')}
    ${glow('ew-two-laws-g', 71, 56, 84, 50)}${sign(71, 54, 1.35)}${beam(231, 26, 16, 62, 112, 0.75)}${lamp(231, 14, 48)}
    <path d="M71 92v14M231 92v14" stroke="#8a7a69" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 7"/>
    ${bk(5, 114, 132, 64, '#a84c39', '#843626')}${bk(165, 114, 132, 64, '#4f6f8c', '#36506b')}${B(74, 147, 'しょうぼうほう', WHITE, 14.5)}${B(234, 140, 'けんちく', WHITE, 14.5)}${B(234, 158, 'きじゅんほう', WHITE, 14.5)}
    ${tg(71, 193, 'ゆうどうとう', null, null, 12.5)}${tg(231, 193, 'ひじょうようの しょうめい', null, null, 11.5)}${box(140, 0, 4, 208, WHITE)}
    ${cap(250, 208, 'きめて いる ほうりつが ちがう', NAVY, 17)}`);
  }

  // ---------- ぶたい ----------
  // 1500ねんだいの やくしゃ。ぬのの ぼうし・ふくらんだ ズボン・タイツ
  const TUD = (c, sock = '#e8dcc0') => ({ top: c, bottom: '#5b4a3c', puff: '#5b4a3c', sock, hair: '#6b4a35', hat: 'flat', hc: '#4a3a4a' });
  const curt = (x, w, f = 1) => box(x, 0, w, 176, '#a84c39') + rep(3, i => box(n1(x + w * (i + 0.12) / 3), 0, n1(w * 0.14), 176, '#843626')) + box(f > 0 ? x + w - 3 : x, 0, 3, 176, '#c97060');
  const stage = (x, w) => box(x, 0, w, 176, '#5b4a5e') + mt(`M${x} 0H${x + w}V20Q${x + w * 0.875} 34 ${x + w * 0.75} 20Q${x + w * 0.625} 34 ${x + w * 0.5} 20Q${x + w * 0.375} 34 ${x + w * 0.25} 20Q${x + w * 0.125} 34 ${x} 20Z`, '#c9634e');
  const wood = (x, w, y, h) => box(x, y, w, h, '#b98f62') + box(x, y, w, 5, '#d3ab7a') + `<path d="M${x} ${y + h * 0.55}h${w}" stroke="#a57c50" stroke-width="2"/>`;
  add('ew-exit-stage', '320 250', 'えいごのエグジットは、ラテンごで「そのひとがでていく」。げきのだいほんで、やくしゃがぶたいからさがるしじだった', `
    ${stage(0, 214)}<ellipse cx="100" cy="184" rx="78" ry="10" fill="#f2cf6b" opacity=".5"/>${curt(0, 24)}${wood(0, 214, 168, 38)}${mt('M52 14L20 184H168L84 14Z', '#ffeeb0').replace('/>', ' opacity=".22"/>')}${curt(188, 26, -1)}
    ${shadow(104, 192, 26, 4)}${stand([102, 191], 2.05, { ...TUD('#7b6a9a'), ...WALK, armN: [[1, -13], [5, -8], [11, -9]] })}${go(136, 138, 44)}
    ${box(214, 0, 106, 206, '#8a6449')}${box(214, 0, 5, 206, '#6f4c33')}${at(268, 102, 3, 1, mt('M-38 -62H46V70H-38Z', '#2a2924').replace('/>', ' opacity=".25"/>') + box(-42, -66, 84, 132, '#f3e3b0') + '<path d="M-32 -52H32M-32 -42H22M-32 -32H32M-32 28H32M-32 38H24M-32 48H32" stroke="#b7a06f" stroke-width="3"/>' + box(-36, -20, 72, 34, '#fbe08a') + '<text y="6" text-anchor="middle" style="fill:#7a2f25;font:700 25px Georgia,serif">EXIT</text>')}
    ${tg(268, 188, 'だいほん', null, null, 13)}
    ${cap(250, 206, 'その ひとが でて いく', '#5b3f66', 19)}`);

  add('ew-exeunt', '320 250', 'ひとりがさがるときはエグジット、なんにんもがさがるときはエクセウント（「かれらがでていく」）', `
    ${stage(0, 130)}${stage(130, 190)}${wood(0, 320, 158, 44)}${curt(112, 18, -1)}${curt(302, 18, -1)}
    ${shadow(46, 190, 22, 3)}${stand([44, 189], 1.65, { ...TUD('#7b6a9a'), ...WALK, armN: [[1, -13], [5, -8], [11, -9]] })}${go(74, 124, 32)}
    ${[[166, '#5f7fa8', '#c39a6a'], [203, '#c98a5a', '#6b4a35'], [240, '#5f9f7f', '#33302d']].map(([x, c, h]) => shadow(x + 2, 190, 18, 3) + stand([x, 189], 1.5, { ...TUD(c), hair: h, ...WALK, armN: [[1, -13], [5, -8], [10, -9]] })).join('')}${go(268, 124, 28)}
    ${tg(62, 48, 'ひとり', null, null, 14)}${tg(222, 48, 'なんにんも', null, null, 14)}${box(128, 0, 5, 250, WHITE)}
    ${box(0, 198, 128, 52, '#5b3f66')}${box(133, 198, 187, 52, NAVY)}${B(64, 219, 'EXIT', WHITE, 17)}${B(64, 240, 'エグジット', GOLD, 13)}${B(226, 219, 'EXEUNT', WHITE, 17)}${B(226, 240, 'かれらが でて いく', GOLD, 13)}`);

  // ---------- ことばの としひょう ----------
  {
    const OLDM = (c, w) => ({ top: c, coat: c, bottom: '#6b5a4c', sock: '#f1e9d6', hair: w, long: true, hat: 'tri', hc: '#33302d' });
    add('ew-exit-years', '320 256', 'エグジットは、1530ねんだいにぶたいのしじ、1690ねんだいに「でていくみち」、1786ねんに「でていくためのとぐち」のいみでつかわれたきろくがある', `
    ${stage(0, 107)}${wood(0, 107, 156, 30)}${curt(90, 17, -1)}${stand([38, 176], 1.6, { ...TUD('#7b6a9a'), ...WALK, armN: [[1, -13], [5, -8], [10, -9]] })}${go(62, 108, 24)}
    ${box(107, 0, 107, 186, '#cfe6ee')}${cloud(186, 26, 0.6)}${mt('M107 96Q140 76 170 92T214 86V186H107Z', '#a9c79a')}${mt('M112 186Q150 150 168 122Q174 108 172 94H182Q188 112 188 130T206 186Z', '#e0cba0')}${tree(126, 118, 0.9)}${tree(202, 104, 0.6)}${back(158, 178, 1.35, { top: '#8f3f36', bottom: '#f1e9d6', hair: '#33302d' })}${mt('M141 124Q158 112 175 124Q158 130 141 124Z', '#33302d')}${mt('M148 121Q149 114 158 114T168 121Z', '#33302d')}
    ${box(214, 0, 106, 186, '#e6d8bd')}${box(214, 164, 106, 22, '#a97b55')}${box(258, 52, 54, 112, '#f8f1e0')}${box(264, 58, 42, 106, '#bfe0ec')}${mt('M264 134Q284 122 306 130V164H264Z', '#8fb583')}${mt('M306 58L318 52V176L306 164Z', '#4f7a63')}${stand([240, 178], 1.4, { ...OLDM('#4f6f8c', '#e8e2d4'), ...WALK, armN: [[1, -13], [6, -9], [12, -11]] })}
    <path d="M107 0V256M214 0V256" stroke="${WHITE}" stroke-width="4"/><path d="M100 90l12 9l-12 9zM207 90l12 9l-12 9z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${box(0, 184, 105, 72, '#5b3f66')}${box(109, 184, 103, 72, MOSS)}${box(216, 184, 104, 72, NAVY)}
    ${B(53, 205, '1530ねんだい', GOLD, 14)}${B(53, 226, 'ぶたいから', WHITE, 14)}${B(53, 245, 'さがる', WHITE, 14)}${B(160, 205, '1690ねんだい', GOLD, 14)}${B(160, 226, 'でて いく', WHITE, 14)}${B(160, 245, 'みち', WHITE, 14)}${B(267, 205, '1786ねん', GOLD, 14)}${B(267, 226, 'でて いく', WHITE, 14)}${B(267, 245, 'とぐち', WHITE, 14)}`);
  }

  // ---------- うかびあがる ----------
  const ball = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${n1(r / 20 * 100) / 100})"><circle r="20" fill="#fffdf8"/><path d="M0 -20Q-16 -10 -16 12A20 20 0 0 1 0 -20ZM0 -20Q4 0 -4 19.600A20 20 0 0 0 12 16Q14 -8 0 -20Z" fill="#e08a3c"/><path d="M0 -20Q14 -8 12 16A20 20 0 0 0 0 -20Z" fill="#d9503f"/><ellipse cx="-7" cy="-11" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-35 -7 -11)"/></g>`;
  add('ew-emerge', '320 256', 'エマージェンシーは、ラテンごの「うかびあがる」から。そと（エクス）と、しずむ（メルゲレ）をあわせて、みずのなかからうきでてくるようす', `
    ${bg(256, '#dcebee')}${sun(30, 30, 12)}${mt('M0 94Q60 78 120 90T320 80V110H0Z', '#a9c79a')}${box(0, 104, 246, 104, '#7fb8d4')}${mt('M0 104q15 -6 31 0t31 0t31 0t31 0t31 0t31 0t31 0t30 0V112H0Z', '#bfe3ee')}${box(0, 170, 246, 36, '#5f9dbf')}
    ${box(244, 100, 76, 106, '#c9bfa8')}${box(238, 96, 82, 9, '#e9e2d2')}
    <g opacity=".5">${ball(104, 182, 17)}</g><path d="M104 156V126M94 136L104 124L114 136" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${rep(5, i => `<circle cx="${[74, 80, 130, 138, 126][i]}" cy="${[176, 146, 168, 142, 122][i]}" r="${[4, 3, 3, 4, 2.5][i]}" fill="none" stroke="${WHITE}" stroke-width="1.800"/>`)}
    ${ball(104, 84, 21)}${mt('M76 106Q90 96 104 100T132 106Q104 112 76 106Z', '#e4f4f8')}${drop(70, 88, 4, -40)}${drop(138, 88, 4, 40)}${drop(62, 98, 3, -50)}${drop(147, 98, 3, 50)}
    ${shadow(278, 98, 18, 3)}${stand([280, 97], 1.25, { ...KID, flip: -1, happy: true, head: 6, armN: [[1, -13], [7, -15], [12, -20]] })}
    ${tg(104, 40, 'うかびあがる', null, null, 15)}${tg(196, 82, 'そとへ', null, null, 14)}${tg(196, 140, 'しずむ', null, null, 14)}${B(196, 116, '＋', INK, 19)}
    ${cap(256, 206, 'おもいがけず でて くる こと', '#35606a', 18)}`);

  // ---------- こくさいきかくの なまえ ----------
  add('ew-iso-name', '320 250', 'こくさいきかく（アイエスオー 7010）では、はしるひとのマークのなまえは「エマージェンシー エグジット」', `
    ${bg(250, '#b98f62')}<path d="M0 46H320M0 96H320M0 146H320" stroke="#a87e52" stroke-width="2.500"/>${mt('M14 30H314V194H14Z', '#2a2924').replace('/>', ' opacity=".18"/>')}<rect x="8" y="22" width="304" height="166" rx="5" fill="#4f6f8c"/>${mt('M14 26Q90 18 160 32Q230 18 306 26V180Q230 172 160 186Q90 172 14 180Z', WHITE)}${mt('M160 32Q165 30 170 29V182L160 186L150 182V29Q155 30 160 32Z', '#e9e3d4')}
    ${sign(82, 72, 1.45, { f: -1, fr: '' })}${sign(238, 72, 1.45, { fr: '' })}
    <rect x="28" y="116" width="264" height="50" rx="8" fill="#e3f0e4"/>${B(160, 137, 'Emergency exit', INK, 20)}${T(160, 157, 'エマージェンシー エグジット', 13, INK, 'middle', 700)}
    ${band2(250, 200, 'はしる ひとの マークの なまえ', 'こくさいきかく アイエスオー 7010', TILT, 17)}`);

  // ---------- くらべる ----------
  add('ew-compare', '320 252', 'ひじょうぐちは「いつもとちがうとき」のでぐち。エマージェンシーエグジットは「おもいがけずでてきたこと」のときのでぐち。エグジットは「でていく」', `
    ${bg(84, '#dfe8e2', 84)}${box(84, 0, 236, 84, TILT)}${box(0, 74, 84, 10, '#b9b394')}${door(28, 36, 28, 38)}${sign(42, 17, 0.62)}
    ${box(0, 84, 84, 84, '#dcebee')}${box(0, 134, 84, 34, '#7fb8d4')}${ball(42, 122, 17)}${mt('M18 138Q30 130 42 134T66 138Q42 144 18 138Z', '#e4f4f8')}${drop(14, 122, 3.5, -40)}${drop(70, 122, 3.5, 40)}${box(84, 84, 236, 84, '#a85f2f')}
    ${box(0, 168, 84, 84, '#5b4a5e')}${box(0, 236, 84, 16, '#b98f62')}${box(68, 168, 16, 84, '#a84c39')}${box(73, 168, 4, 84, '#843626')}${stand([28, 244], 1.15, { ...TUD('#c98a5a'), ...WALK })}${go(44, 214, 16)}${box(84, 168, 236, 84, '#5b3f66')}
    <path d="M0 84H320M0 168H320" stroke="${WHITE}" stroke-width="4"/>
    ${S(98, 34, 'ひじょうぐち', 19, WHITE)}${S(98, 62, 'いつもと ちがう とき', 15.5, GOLD)}${S(98, 118, 'Emergency exit', 19, WHITE)}${S(98, 146, 'おもいがけず でて きた とき', 15, GOLD)}${S(98, 202, 'EXIT', 19, WHITE)}${S(98, 230, 'でて いく', 15.5, GOLD)}`);

  // ---------- えきや くうこうで もじを さがす ----------
  {
    const plate = (x, s, c = INK) => box(x - 47, 78, 94, 23, '#7d8d96') + box(x - 44, 81, 88, 17, '#fffdf8') + B(x, 94, s, c, 12.5);
    add('ew-look-letters', '320 254', 'えきやくうこうで、ひじょうぐちのはこのちかくのじをみる。「ひじょうぐち」「イーエックスアイティー」、はしるひとだけ、のどれかな', `
    ${bg(254, '#dbe5e6')}${CEIL()}${box(0, 112, 320, 62, '#bcd6e2')}${box(0, 108, 320, 5, '#8d9ca4')}${mt('M176 138l52 -4l10 -12h7l-3 13l24 1q8 3 0 6l-88 4q-10 -4 -2 -8z', WHITE)}${mt('M196 141l22 0l-16 11h-7z', '#8fa9bb')}${box(0, 158, 320, 16, '#9aa8a4')}${[80, 160, 240].map(x => box(x - 2, 112, 4, 62, '#8d9ca4')).join('')}${box(0, 172, 320, 34, '#c9c3b0')}
    ${[56, 160, 264].map((x, i) => `<path d="M${x - 24} 16V30M${x + 24} 16V30" stroke="#93a3aa" stroke-width="3"/>` + glow(`ew-look-letters-${i}`, x, 52, 54, 36) + sign(x, 52, 1.1)).join('')}${plate(56, 'ひじょうぐち')}${plate(160, 'EXIT')}${tg(264, 92, 'じは なし', null, null, 12.5)}
    ${shadow(62, 200, 22, 3)}${stand([60, 199], 1.55, { ...KID, happy: true, head: -16, armN: [[1, -13], [7, -16], [12, -23]] })}${stand([270, 199], 1.5, { ...GRN, flip: -1, happy: true, head: -14 })}${at(238, 192, 0, 1, '<rect x="-11" y="-28" width="22" height="34" rx="4" fill="#c9634e"/><path d="M-5 -28V-42H5V-28" stroke="#5d6c75" stroke-width="2.500" fill="none"/><path d="M-5 -22V0M5 -22V0" stroke="#a84c39" stroke-width="2.500"/><circle cx="-7" cy="8" r="2.500" fill="#3a3833"/><circle cx="7" cy="8" r="2.500" fill="#3a3833"/>')}${q(114, 140, 13)}
    ${cap(254, 206, 'どれが あるかな？', NAVY, 19)}`);
  }

  // ---------- おみせの てんじょう ----------
  add('ew-look-ceiling', '320 256', 'おみせのてんじょうで、みどりのはことしろいあかりがどこにあるか、でぐちとのいちをくらべる（みるだけ）', `
    ${bg(256, '#f1e6d2')}${CEIL()}${box(0, 178, 320, 30, '#d3bf9a')}${box(0, 174, 320, 5, '#b9a47e')}
    ${beam(46, 24, 12, 38, 174, 0.7)}${beam(158, 24, 12, 38, 174, 0.7)}${lamp(46, 14, 38)}${lamp(158, 14, 38)}
    ${box(6, 100, 62, 78, '#a97b55')}${rep(3, j => box(10, 104 + j * 25, 54, 20, '#e9d3ad') + rep(4, i => `<rect x="${13 + i * 13}" y="${107 + j * 25}" width="9" height="17" rx="2" fill="${['#c9634e', '#5f9f7f', '#e5b844', '#6a98bd'][(i + j) % 4]}"/>`))}
    ${glow('ew-look-ceiling-g', 262, 66, 72, 52)}${door(238, 104, 48, 70)}${sign(262, 71, 1.1)}
    <path d="M138 126L62 30M144 122L156 32M152 130L212 84" stroke="${INK}" stroke-width="2.200" stroke-dasharray="5 4" fill="none"/>
    ${shadow(142, 200, 26, 4)}${stand([142, 199], 1.8, { ...BOY, happy: true, head: -20 })}
    ${tg(51, 82, 'しろい あかり', 46, 24, 12)}${tg(262, 29, 'みどりの はこ', null, null, 12.5)}${tg(206, 192, 'でぐち', 246, 160, 13)}
    ${cap(256, 208, 'みあげて くらべる（みるだけ）', NAVY, 17)}`);

  // ---------- エー・ビー・シー きゅう ----------
  {
    const Y = 188, k = 2.7, L = c => n1(Y - c * k);
    add('exit-abc', '320 262', 'エーきゅうはたて40センチいじょう、ビーきゅうは20から40センチ、シーきゅうは10から20センチ', `
    ${bg(262, '#e6e2d4')}${box(0, L(40), 320, 108 - 54, '#e9d9a8').replace('/>', ' opacity=".55"/>')}${box(0, L(20), 320, 27, '#cfe0ea')}<path d="M0 ${L(40)}H320M0 ${L(20)}H320M0 ${L(10)}H320" stroke="#8a7a5a" stroke-width="1.600" stroke-dasharray="6 4"/>
    ${box(0, 0, 320, 30, NAVY)}${B(160, 21, 'たての ながさで わける', WHITE, 16)}
    ${sq(113, n1(Y - 23 * k), 46 * k)}${sq(227, n1(Y - 13 * k), 26 * k)}${sq(293, n1(Y - 7 * k), 14 * k)}
    ${box(0, Y, 320, 74, '#a97b55')}${box(0, Y, 320, 7, '#c39a6a')}
    ${box(0, L(50), 22, 50 * k, '#f2cf6b')}${box(0, L(50), 4, 50 * k, '#dcb344')}<path d="${rep(11, i => `M22 ${L(i * 5)}h${i % 2 ? -6 : -11}`)}" stroke="${INK}" stroke-width="1.600"/>${T(31, L(40) - 4, '40', 13, INK, 'middle', 700)}${T(31, L(20) - 4, '20', 13, INK, 'middle', 700)}${T(31, L(10) - 4, '10', 13, INK, 'middle', 700)}
    ${B(113, 217, 'エーきゅう', WHITE, 16)}${B(113, 236, '40センチ', GOLD, 14.5)}${B(113, 253, 'いじょう', GOLD, 13.5)}${B(217, 217, 'ビーきゅう', WHITE, 13.5)}${B(217, 236, '20〜40', GOLD, 14.5)}${B(217, 253, 'センチ', GOLD, 13.5)}${B(286, 217, 'シーきゅう', WHITE, 12)}${B(286, 236, '10〜20', GOLD, 14.5)}${B(286, 253, 'センチ', GOLD, 13.5)}`);
  }

  // ---------- むかしの はこ・いまの はこ ----------
  add('exit-old-new-shape', '320 254', '1999ねんまでは、よこがたての3ばいのよこながのはこ。いまはせいほうけいのはこがおおい', `
    ${box(0, 0, 184, 208, '#e4d3b4')}${box(184, 0, 136, 208, '#dfe8e2')}${CEIL()}${box(0, 172, 184, 36, '#b08a62')}${box(184, 172, 136, 36, '#b9b394')}${box(0, 168, 184, 5, '#8a6449')}${box(184, 168, 136, 5, '#9aa08a')}
    <path d="M46 16V32M138 16V32M234 16V32M270 16V32" stroke="#93a3aa" stroke-width="3"/>
    <rect x="19" y="32" width="146" height="56" rx="4" fill="#7d8d96"/>${box(23, 36, 138, 48, '#2f8f68')}${at(78, 62, 0, 1.05, RUN(WHITE))}<path d="M98 79V42H118V79" stroke="${WHITE}" stroke-width="4" fill="none"/>
    <path d="M69 88V102M115 88V102" stroke="${RED}" stroke-width="1.500" stroke-dasharray="3 3"/><path d="M23 97H161M23 91V103M69 91V103M115 91V103M161 91V103" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${glow('exit-old-new-shape-g', 252, 62, 64, 52)}${sq(252, 62, 48)}
    ${door(70, 112, 44, 56, ['#6f4c33', '#a97b55', '#8d6544'])}${door(230, 104, 44, 64)}
    ${tg(92, 188, 'よこ ＝ たての 3ばい', null, null, 13.5)}${tg(252, 188, 'しかくい', null, null, 14)}
    <path d="M178 58l15 11l-15 11z" fill="${CH}" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>
    ${box(0, 206, 184, 48, BRN)}${box(184, 206, 136, 48, TILT)}${B(92, 236, '1999ねんまで', WHITE, 17)}${B(252, 236, 'いま', WHITE, 18)}`);

  // ---------- うけもつ きょり ----------
  {
    const row = (y, sg, n, t, l, c, r) => box(104, y, l, 12, c[0]) + box(104, y, l, 4, c[1]) + `<path d="M104 ${y - 5}v22M${104 + l} ${y - 5}v22" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>` + sg + shadow(104 + l - 9, y + 2, 11, 2) + stand([104 + l - 8, y + 2], 0.8, { ...[KID, BOY, YEL][r], flip: -1, head: -8, happy: true }) + (r === 2 ? S(174, y - 22, n, 20) + S(174, y - 5, t, 13) : S(112, y - 23, n, 20) + S(112, y - 6, t, 13));
    const ar = y => `<rect x="10" y="${y - 21}" width="86" height="42" rx="4" fill="#7d8d96"/>${box(13, y - 18, 80, 36, G)}${at(30, y + 1, 0, 0.88, RUN(WHITE))}<path d="M44 ${y + 14}V${y - 13}H59V${y + 14}" stroke="${WHITE}" stroke-width="3.500" fill="none"/><path d="M67 ${y}H84M77 ${y - 8}L85 ${y}L77 ${y + 8}" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    add('exit-dkh', '320 262', 'うけもつきょりは、ひょうじのたてのながさにかずをかけてきまる。やじるしなしのひなんぐちは150ばい、やじるしありは100ばい、つうろは50ばい', `
    ${bg(262, '#e6e2d4')}${box(0, 0, 320, 36, NAVY)}${B(160, 24, 'うけもつ きょり ＝ たて × かず', WHITE, 16.5)}
    ${box(0, 110, 320, 76, '#dbe5df')}${box(0, 186, 320, 76, '#efe6d3')}
    ${row(90, sign(60, 76, 0.88), '× 150', 'やじるし なし', 195, ['#3f9a75', '#6fc09f'], 0)}${row(166, ar(152), '× 100', 'やじるし あり', 130, ['#3f9a75', '#6fc09f'], 1)}${row(242, sign(60, 228, 0.88, { w: 1 }), '× 50', 'つうろ', 65, ['#8fb5a3', '#c3ddcf'], 2)}
    ${dv(14, 58, 94, RED, 5)}${tg(24, 46, 'たて', null, null, 12)}`);
  }

  // ---------- なんメートル まで ----------
  {
    const row = (y, n, h, m, w) => { const l = m * 2.9; return S(8, y + 5, n, 13.5) + sq(62, y, h, w) + box(86, y + 8, l, 9, w ? WHITE : '#3f9a75') + (w ? `<path d="M87.500 ${y + 9.5}h${l - 3}v6h${3 - l}z" stroke="${G}" stroke-width="2.500" fill="none"/>` : box(86, y + 8, l, 3, '#6fc09f')) + `<use href="#exit-range-bars-k" x="${n1(80 + l)}" y="${y + 9}"/>` + S(m > 50 ? 150 : 96 + l, y + 3, `${m}メートル`, 14); };
    add('exit-range-bars', '320 268', 'エーきゅうのひなんぐちゆうどうとうはやじるしなしで60メートル、ビーきゅう30メートル、シーきゅう15メートル。つうろゆうどうとうはエー20、ビー15、シー10メートル', `
    ${bg(270, '#e6e2d4')}${box(0, 135, 320, 135, '#d7e3e6')}${box(0, 0, 320, 27, TILT)}${B(160, 19, 'ひなんぐち（やじるし なし）', WHITE, 15)}${box(0, 135, 320, 27, NAVY)}${B(160, 154, 'つうろ ゆうどうとう', WHITE, 15)}
    <defs><g id="exit-range-bars-k">${stand([0, 0], 0.46, { ...BOY, flip: -1, head: -8 })}</g></defs>${row(46, 'エー', 30, 60, 0)}${row(81, 'ビー', 15, 30, 0)}${row(113, 'シー', 7.5, 15, 0)}${row(181, 'エー', 30, 20, 1)}${row(216, 'ビー', 15, 15, 1)}${row(248, 'シー', 7.5, 10, 1)}`);
  }

  // ---------- みとおせない とき ----------
  add('exit-hidden-10m', '320 256', 'はしらやたなにかくれてみとおせないときは、10メートルまでしかうけもてない', `
    ${bg(256, '#f1e6d2')}${CEIL()}${box(0, 176, 320, 32, '#d3bf9a')}${box(0, 172, 320, 5, '#b9a47e')}${box(42, 178, 146, 12, '#8fc7a6')}
    ${glow('exit-hidden-10m-a', 42, 56, 60, 42)}${door(20, 92, 44, 80)}${sign(42, 56, 0.95)}${glow('exit-hidden-10m-b', 262, 44, 60, 38)}<path d="M242 16V26M282 16V26" stroke="#93a3aa" stroke-width="3"/>${sign(262, 44, 0.95)}
    ${mt('M170 60H182V180L170 176Z', '#8a6449')}${box(116, 60, 54, 118, '#a97b55')}${rep(4, j => box(120, 65 + j * 28, 46, 23, '#e9d3ad') + rep(3, i => `<rect x="${123 + i * 14}" y="${69 + j * 28}" width="11" height="19" rx="2" fill="${['#c9634e', '#5f9f7f', '#e5b844', '#6a98bd'][(i + j) % 4]}"/>`))}
    <path d="M222 124L186 104" stroke="${INK}" stroke-width="2.500" stroke-dasharray="5 4"/>${ng(180, 100, 10)}
    ${shadow(236, 196, 24, 4)}${stand([236, 195], 1.75, { ...BOY, flip: -1, head: -8 })}
    ${dh(42, 188, 196, RED, 6)}${tg(112, 196, '10メートル まで', null, null, 13)}${tg(143, 40, 'たな', 143, 64, 13)}${tg(284, 86, 'もう1こ', 270, 66, 13)}
    ${cap(256, 208, 'みえない ところは ちかくに もう1こ', TILT, 16)}`);
})();
