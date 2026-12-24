// 場面の図：まちなか その61（すべりだいの れきし・ことば、すなば）。部品は figures-zz-0kit.js、すべりだいの 形は その59・60 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, arrow, next, bg, tree, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const RED = '#d9503f', TIP = '#e8742f', SK = '#f3cfae', PT = '#4f6f8c', HILL = '#a9c79a', GR = '#2e8a63', r1 = n1, hatOf = () => '';
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  const C = (s, c, z = 17) => cap(246, 208, s, c, z);
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const clip = (id, x, y, w, h, art) => `<clipPath id="${id}"><path d="M${x} ${y}h${w}v${h}h${-w}z"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
  const rider = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', robe, hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false, over = '' } = o;
    const bottom = o.bottom || (robe ? top : '#4f6f8c');
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="${robe ? 8 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${robe ? '#8a6449' : INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="${robe ? 5.4 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF)}${leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/>${robe ? `<path d="M-5.200 -8H5.700V-3H-5.200Z" fill="${robe}"/>` : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${over}${arm(armN)}</g>`;
  };
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };

  const MT = ['#7b8a92', '#8d9ba2', '#e3e9eb', '#aab6ba'], CR = ['#a84c39', '#bd5744', '#e08a76', '#c9634e'], WD = ['#8f6138', '#a87848', '#e2bc8a', '#c49260'];
  const FB = ['#5a8bb0', '#3f6f94', '#e5b844', '#c4972c'], FW = ['#a97b55', '#7f5a3b', '#cfa87e', '#97703f'], FI = ['#8a989f', '#66757d', '#b4c0c5', '#7b8a92'];
  const CH = 'M82 -120Q98 -121 110 -111L186 -43Q202 -27 222 -25H258', CW = 'M82 -121L206 -31H256';
  const SA = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, SB = { top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35' };
  // むかしの こども（ようふく：えりの ある ふくと はんズボン、きもの）
  const OA = { top: '#7d8fa3', bottom: '#5b4636', hair: '#3f3a36' }, OB = { top: '#b56a55', bottom: '#7a5a48', hair: '#3f3a36' };
  // よこから みた すべりだい。c＝すべる めん、f＝わくの いろ、w＝まっすぐな いたの すべりだい
  const sl = (x, y, s, o = {}) => { const c = o.c || CR, [f, g, h, i] = o.f || FB, P = o.w ? CW : CH, st = (c, w, a, b) => `<path d="${P}" transform="translate(${a} ${b})" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${o.fl ? -s : s} ${s})">${o.nosh ? '' : shadow(60, 1, 66, 5) + shadow(216, 1, 48, 4)}${ln('M50 -116V0M80 -116V0', f, 6.5)}${o.lite ? ln('M160 -60V0M240 -20V0', f, 6) : ln('M52 -116V0M82 -116V0M162 -60V0M242 -20V0', g, 2.4) + ln('M160 -60V0M240 -20V0', f, 6) + ln('M162 -60V0M242 -20V0', g, 2.2)}${ln('M50 -78L80 -42M80 -78L50 -42', f, 3.2)}${ln('M0 0L42 -118', g, 5.5)}${ln(rep(6, k => `M${n1(3 + k * 6.2)} ${-14 - k * 17.4}h18`), h, 5)}${o.lite ? '' : ln(rep(6, k => `M${n1(3 + k * 6.2)} ${n1(-12.2 - k * 17.4)}h18`), i, 1.7)}${ln('M8 -40L44 -141', f, 3.5)}${ln('M44 -120V-163H82V-120M44 -143H82', f, 4.2)}${box(40, -123, 46, 9, h)}${box(40, -117, 46, 3, i)}${o.b || ''}${o.pipe ? [[6, -8], [4, -3], [2, 2], [0, 7]].map(([a, b], k) => st(c[k === 3 ? 3 : 0], 3.2, a, b) + st(c[2], 1.2, a, b - 0.8)).join('') + (o.k || '') : st(c[0], 10, 5, -7) + st(c[1], 6, 2, -1) + (o.k || '') + st(c[2], 4, -1, 1.5) + st(c[3], 8, -2, 7) + mt('M256 -14L263 -27V-36L256 -22Z', c[0])}</g>`; };
  const SN = [[1, 1], [10, 9], [18, 16]], SF = [[0, 0], [11, 8], [20, 15.5]];
  const on = (t, s, o = {}) => rider(110 + 76 * t, -111 + 68 * t - 5 * s, s, { rot: -6, toe: 25, legN: SN, legF: SF, ...o });
  const onw = (t, s, o = {}) => on(t, s, o).replace(/translate\([^)]*\)/, `translate(${n1(110 + 76 * t)} ${n1(-101 + 55 * t - 5 * s)})`);
  const up = (s, o = {}) => rider(13, -82, s, { legN: [[1, 0], [10, 2], [9, 11]], legF: [[-1, 0], [0, 9], [1, 22]], armN: [[1, -13], [8, -11], [13, -17]], armF: [[1, -13], [9, -15], [15, -24]], ...o });
  const hill = (y, a = HILL, b = '#9abd8c') => mt(`M0 ${y}Q80 ${y - 14} 160 ${y - 4}T320 ${y - 8}V208H0Z`, a) + mt(`M0 ${y + 26}Q90 ${y + 14} 190 ${y + 22}T320 ${y + 18}V208H0Z`, b);
  const park = (y, sky = '#dcebee') => bg(246, sky) + hill(y);
  const sand = (y, c = '#d9c08f', d = '#c9ab72') => box(0, y, 320, 208 - y, c) + mt(`M0 ${y}Q80 ${y - 5} 160 ${y}T320 ${y}V${y + 5}Q240 ${y + 9} 160 ${y + 5}T0 ${y + 5}Z`, d);
  const FC = '#6b4a35', WC = '#4f4a72', BC = '#2f5f7a';
  // すなば。(x, y) は てまえの ふちの まんなか
  const sb = (x, y, w, d, c = ['#c9cfcd', '#e6e9e6', '#8a9293'], more = '') => { const a = w / 2, b = w * 0.4, k = Math.min(9, w * 0.07), q = d > 24 ? 6 : 3; return `${mt(`M${n1(x - a)} ${y}L${n1(x - b)} ${y - d}H${n1(x + b)}L${n1(x + a)} ${y}V${y + q + 2}H${n1(x - a)}Z`, c[2])}${mt(`M${n1(x - a)} ${y}L${n1(x - b)} ${y - d}H${n1(x + b)}L${n1(x + a)} ${y}Z`, c[1])}${mt(`M${n1(x - a + k * 1.5)} ${y - q}L${n1(x - b + k)} ${y - d + q}H${n1(x + b - k)}L${n1(x + a - k * 1.5)} ${y - q}Z`, '#b89a63')}${mt(`M${n1(x - a + k * 1.5)} ${y - q}L${n1(x - b + k * 0.9)} ${y - d + q * 1.8}H${n1(x + b - k * 0.9)}L${n1(x + a - k * 1.5)} ${y - q}Z`, '#e3cd97')}${more}`; };
  const WS = ['#a97b55', '#c49a6c', '#7f5a3b'];
  const heap = (x, y, r) => mt(`M${x - r} ${y}Q${n1(x - r * 0.5)} ${n1(y - r * 0.9)} ${x} ${n1(y - r)}Q${n1(x + r * 0.5)} ${n1(y - r * 0.9)} ${x + r} ${y}Z`, '#cfab6a') + mt(`M${x} ${n1(y - r)}Q${n1(x + r * 0.5)} ${n1(y - r * 0.9)} ${x + r} ${y}H${n1(x + r * 0.4)}Q${n1(x + r * 0.4)} ${n1(y - r * 0.6)} ${x} ${n1(y - r)}Z`, '#b38f52');
  const pail = (x, y, s = 1, c = '#6a98bd', d = '#4f7fa8') => `<g transform="translate(${x} ${y}) scale(${s})">${ln('M-9 -17Q0 -32 9 -17', WHITE, 2)}${mt('M-11 -17H11L8 0H-8Z', c)}${mt('M4 -17H11L8 0H3Z', d)}<ellipse cy="-17" rx="11" ry="3" fill="#d9c08a"/></g>`;
  // まえから みた ブランコ。h は たかさ
  const swg = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 1, 46, 4)}${ln('M-36 -84L-44 0M36 -84L44 0', '#5a8bb0', 7)}${ln('M-34.500 -84L-42 0M37.500 -84L46 0', '#3f6f94', 2.6)}${ln('M-40 -84H40', '#4f7fa8', 8)}${ln('M-40 -86H40', '#7fa9c9', 2.6)}${ln('M-13 -80V-22M13 -80V-22', '#5d6c75', 2.4, ' stroke-dasharray="4 3"')}${o.p ? person(0, -9, 1.15, { ...o.p, legs: false, arm: `<path d="M-6 -21.500L-9 -17L-11 -23M6 -21.500L9 -17L11 -23" stroke="${o.p.top}" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="-11" cy="-24" r="2" fill="${SK}"/><circle cx="11" cy="-24" r="2" fill="${SK}"/>` }) : ''}${box(-17, -23, 34, 5, '#a97b55')}${o.p ? ln('M-4 -21V-9M4 -21V-9', o.p.bottom, 5.6) + ln('M-5 -7h2M3 -7h2', INK, 4.4) : ''}</g>`;
  const paper = (x, y, w, h, c = '#f3ead2', d = '#dccba2') => shadow(x + w / 2, y + h + 1, w * 0.52, 3) + box(x, y, w, h, c) + box(x + w - 5, y, 5, h, d) + box(x, y + h - 4, w, 4, d);
  // ひらいた ほん。(x, y) は まんなかの した
  const book = (x, y, w, h, c = '#4f7fa8') => `${shadow(x, y + 7, w * 1.05, 6)}${mt(`M${x - w - 5} ${y - h + 8}Q${x - w / 2} ${y - h - 4} ${x} ${y - h + 8}Q${x + w / 2} ${y - h - 4} ${x + w + 5} ${y - h + 8}V${y + 6}Q${x + w / 2} ${y - 4} ${x} ${y + 8}Q${x - w / 2} ${y - 4} ${x - w - 5} ${y + 6}Z`, c)}${mt(`M${x - w} ${y - h}Q${x - w / 2} ${y - h - 10} ${x} ${y - h + 4}V${y + 3}Q${x - w / 2} ${y - 9} ${x - w} ${y}Z`, '#f6efdc')}${mt(`M${x + w} ${y - h}Q${x + w / 2} ${y - h - 10} ${x} ${y - h + 4}V${y + 3}Q${x + w / 2} ${y - 9} ${x + w} ${y}Z`, '#fbf6e8')}${mt(`M${x - 16} ${y - h - 2}L${x} ${y - h + 4}V${y + 3}L${x - 16} ${y - 4}Z`, '#e2d5b4')}${mt(`M${x + 10} ${y - h}L${x} ${y - h + 4}V${y + 3}L${x + 10} ${y - 2}Z`, '#ebe0c4')}`;
  const desk = (y, c = '#c79a6b', l = '#dcb487', d = '#b98a5a') => box(0, y, 320, 208 - y, c) + box(0, y, 320, 5, l) + ln(`M0 ${y + 26}H90M200 ${y + 20}H320M30 ${y + 44}H170`, d, 1.6);

  // ===== れきし =====
  add('sld-h1886', '320 246', '1886ねんの ながさきの ようちえんの にわの ずに、すべりだいと すなばが かいて ある', `
    ${bg(246, '#a87848')}${ln('M0 46H320M0 98H320M0 150H320M0 202H320', '#97683f', 2)}${ln('M40 20H130M190 74H300M10 126H70M230 178H310', '#b98a5a', 1.6)}
    <path d="M28 22H284V196H28Z" fill="${INK}" opacity=".18"/>${box(22, 16, 256, 176, '#efe2bf')}${mt('M22 16H278V22H22ZM22 186H278V192H22Z', '#dccba0')}
    ${mt('M40 50H262V178H40Z', '#d5cf9c')}${ln('M40 50H262V178H40Z', '#8a6e4c', 2.4)}${mt('M44 54H258V84H44Z', '#c9b08a')}${mt('M44 54H258V68H44Z', '#8e8778')}${ln('M44 68H258', '#6f6a5e', 2)}${ln(rep(10, i => `M${56 + i * 20} 55V67`), '#7d776a', 1.4)}${box(140, 71, 22, 13, '#8a6446')}${rep(8, i => box([54, 76, 98, 120, 170, 192, 214, 236][i], 73, 14, 8, '#efe2bf'))}
    ${sl(64, 146, 0.36, { c: WD, f: FW, w: 1 })}${sb(210, 144, 72, 28, WS, heap(210, 138, 12))}
    ${[[250, 98, 8], [180, 166, 9], [52, 166, 8], [252, 166, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#93a878"/><circle cx="${x - 2}" cy="${y - 2}" r="${n1(r * 0.5)}" fill="#b0c092"/>`).join('')}
    <g transform="translate(300 60) rotate(8)">${ln('M0 -30V60', '#d9b382', 7)}${ln('M2 -30V60', '#b98d62', 2.4)}${mt('M-5 60H5Q5 76 0 88Q-5 76 -5 60Z', '#3a3833')}</g>
    ${tg(150, 35, 'えんの にわの ず', null, null, 13)}${tg(106, 166, 'すべりだい', 112, 117, 13)}${tg(214, 104, 'すなば', 224, 130, 13)}
    ${C('1886ねん ながさきの ようちえん', FC, 17.5)}`);

  add('sld-h1911', '320 246', '1911ねんの ほいくの ほんや、1918ねんの きょうざいの カタログに「かるい すべりだい」が のって いる', `
    ${bg(246, '#e9dcc0')}${box(0, 0, 320, 46, '#dccba2')}${box(0, 42, 320, 6, '#b98d62')}${desk(112)}
    ${rep(9, i => box(8 + i * 13, 10 + (i * 5) % 9, 11, 32 - (i * 5) % 9, ['#7a5a48', '#6d7f6a', '#8a4a38', '#5b6b7d'][i % 4]))}
    ${book(94, 178, 74, 96, '#7a5a48')}${ln('M30 96H68M30 104H74M30 112H70', '#b9a98a', 2)}${sl(24, 164, 0.225, { c: WD, f: FW, w: 1, nosh: 1 })}${ln('M108 98H156M108 108H156M108 118H150M108 128H156M108 138H154M108 148H146', '#c9bb9c', 2)}
    <g transform="rotate(4 246 124)">${paper(196, 70, 104, 116, '#f0dfb4', '#d6bf88')}${box(202, 76, 87, 18, '#8a4a38')}<g class="lb">${T(245, 90, 'カタログ', 13, WHITE, 'middle', 700)}</g>${sl(207, 142, 0.29, { c: WD, f: FW, w: 1, nosh: 1 })}
      ${box(204, 152, 24, 20, '#d9c08f')}<circle cx="216" cy="162" r="7" fill="#c9634e"/>${box(234, 152, 24, 20, '#d9c08f')}${mt('M238 170V162H246V156H254V170Z', '#a97b55')}${box(264, 152, 24, 20, '#d9c08f')}${mt('M268 168L276 155L284 168Z', '#6a98bd')}</g>
    ${tg(94, 66, '1911ねんの ほん', null, null, 13)}${tg(246, 58, '1918ねん', null, null, 13)}${tg(160, 196, '「かるい すべりだい」', null, null, 13)}
    ${C('ほんや カタログに のる', FC, 18)}`);

  {
    const one = (i) => { const x = n1(61 + i * 18), t = ['#6a7f96', '#c2705c', '#e8dcc0', '#7f9a7c', '#c99a4a', '#8f7fa3'][(i * 5) % 6], h = ['#5a4334', '#8a5f38', '#3f3a36', '#b98a4a'][(i * 3) % 4], g = i % 2;
      return `<g transform="translate(${x} 118)">${i % 3 === 1 ? ln('M-5 -8L-8 -17M5 -8L8 -17', t, 3.4) : ln('M-5.500 -8L-7.500 0M5.500 -8L7.500 0', t, 3.4)}${mt(g ? 'M-6 -11H6L8 3Q0 6 -8 3Z' : 'M-6 -11H6L6.500 1H-6.500Z', t)}${g ? mt('M-8.500 -20Q-9 -9 -6 -8H6Q9 -9 8.500 -20Z', h) : mt('M-5 -10H5L0 -4Z', WHITE)}<circle cy="-18" r="7.600" fill="${SK}"/>${mt('M-8 -17Q-9 -27 0 -27T8 -17Q5 -22 0 -22T-8 -17Z', h)}${g ? mt('M0 -27L-6 -31V-23ZM0 -27L6 -31V-23Z', '#d9503f') : i % 4 ? '' : mt('M-9 -23H9V-25H6V-30H-6V-25H-9Z', '#e6cf9c')}<path d="M-2.600 -17.500v.1M2.600 -17.500v.1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${mt('M-2 -14.500H2Q0 -11 -2 -14.500Z', '#8e3b30')}</g>`; };
    add('sld-h1905', '320 246', '1905ねん アメリカの フィラデルフィアの こうえんに できた きの おおきな すべりだい。はばが ひろく、12にんが ならんで すべれた', `
      ${bg(246, '#ece0c4')}${mt('M0 96Q60 70 160 84T320 78V208H0Z', '#b3bf8e')}${[[22, 98, 1.7], [298, 98, 1.8], [270, 88, 1.1]].map(a => tree(...a, '#8aa577')).join('')}${mt('M0 150Q90 140 160 146T320 142V208H0Z', '#c2b27c')}
      ${ln('M64 62V24M256 62V24M112 60V24M160 60V24M208 60V24', '#7f5a3b', 5)}${ln('M62 24H258M62 42H258', '#a97b55', 5)}${box(56, 58, 208, 9, '#cfa87e')}
      ${mt('M56 66H264L312 194H8Z', '#8f6138')}${mt('M62 66H258L300 194H20Z', '#d3a470')}${mt('M62 66H258L262 78H58Z', '#b98a5a')}${ln(rep(11, i => `M${n1(62 + (i + 1) * 16.33)} 66L${n1(20 + (i + 1) * 23.33)} 194`), '#b98a5a', 1.8)}${mt('M50 60H62L20 200H4Z', '#a87848')}${mt('M270 60H258L300 200H316Z', '#8f6138')}
      <ellipse cx="160" cy="133" rx="112" ry="5" fill="${INK}" opacity=".14"/>${[0, 1].map(g => ln(rep(6, i => { const x = 61 + (i * 2 + g) * 18; return `M${x - 3.3} 119L${x - 4} 126M${x + 3.3} 119L${x + 4} 126`; }), g ? '#efe6d2' : '#4a4f5c', 5.4)).join('')}${ln(rep(12, i => `M${57 + i * 18} 129v2M${65 + i * 18} 129v2`), '#4a3b30', 6.4)}${ln(rep(12, i => `M${57 + i * 18} 128.500v1.500M${65 + i * 18} 128.500v1.500`), '#8a6a50', 3)}${rep(12, one)}
      ${ln('M27 174H293M27 169V179M293 169V179', RED, 2.6)}
      ${tg(160, 174, 'はば やく 3.7m', null, null, 13.5)}${tg(160, 14, 'アメリカの フィラデルフィア', null, null, 13)}${tg(160, 196, 'きの すべりだい', null, null, 12.5)}
      ${C('1905ねん 12にん ならんで すべる', FC, 17)}`);
  }

  add('sld-h1921', '320 246', '1921ねん イギリスの ウィックスティードが、じぶんの こうえんに きの すべりだいを おいた。せかいで はじめて と いわれる ことが あるが、もっと まえの すべりだいも ある', `
    ${bg(246, '#dfe6d6')}${cloud(88, 28, 0.6)}${mt('M0 110Q60 92 160 104T320 98V208H0Z', '#a9bf92')}${[[196, 106, 1.3], [226, 104, 1.6], [18, 108, 1.2]].map(a => tree(...a, '#7f9f73')).join('')}${mt('M0 146Q90 136 190 144T320 140V208H0Z', '#97b383')}
    ${sl(8, 186, 0.8, { c: WD, f: FW, w: 1, k: onw(0.3, 1.25, { ...OA, happy: true, bottom: '#6d5a4a', armN: [[0, -14], [-6, -19], [-9, -26]] }), b: up(1.2, OB) })}
    ${shadow(272, 188, 30, 4)}${person(272, 187, 2.3, { top: '#5d5a55', bottom: '#4a4741', hair: '#c9c4b8', arm: `<path d="M-6 -21.500L-9 -14.500L-6 -9M6 -21.500L9 -13.500" stroke="#5d5a55" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.200" cy="-12" r="1.800" fill="${SK}"/><path d="M-3.500 -24H3.500L0 -16Z" fill="${WHITE}"/><path d="M-1 -23H1L1.300 -16L0 -14L-1.300 -16Z" fill="#8a4a38"/>`, mouth: 'M-.8 -26.200Q0 -25.800 .8 -26.200' }).replace('<circle cy="-31"', '<g></g><circle cy="-31"')}
    <g transform="translate(272 187) scale(2.3)">${mt('M-3.500 -24H3.500L.5 -15H-.5Z', WHITE)}${mt('M-1.200 -23.200H1.200L1 -15.500L0 -14L-1 -15.500Z', '#8a4a38')}${mt('M-4 -27.300Q-2 -29.500 0 -28.300Q2 -29.500 4 -27.300Q2 -26.500 0 -27.300Q-2 -26.500 -4 -27.300Z', '#c9c4b8')}${mt('M-11 -36Q0 -33.500 11 -36Q10 -38 7.500 -37.500Q7.500 -45 0 -45T-7.500 -37.500Q-10 -38 -11 -36Z', '#4a4741')}</g>
    ${tg(252, 66, 'ウィックスティード', null, null, 12.5)}${tg(192, 92, 'きの すべりだい', 142, 139, 13)}${tg(206, 20, 'もっと まえの ものも ある', null, null, 13)}
    ${C('1921ねん イギリスの こうえん', FC, 18)}`);

  {
    const yen = (x, y, n) => ln(rep(n, i => `M${x - 9} ${y - i * 4}q9 4 18 0`), '#9c7428', 4) + ln(rep(n, i => `M${x - 9} ${y - 1.5 - i * 4}q9 4 18 0`), '#e5b844', 2) + `<ellipse cx="${x}" cy="${y - 2 - n * 4 + 4}" rx="10" ry="3.600" fill="#f0cc6a"/>`;
    add('sld-hiron', '320 246', '1927ねんの カタログでは、てつの すべりだいが きの ものより やすかった。1938ねんごろ すべる めんを てつの パイプに した すべりだいが できた', `
      ${box(0, 0, 211, 208, '#ece0c4')}${box(213, 0, 107, 208, '#d8e4e4')}${mt('M0 92Q50 82 105 88T211 86V208H0Z', '#c5c08e')}${mt('M213 88Q270 80 320 86V208H213Z', HILL)}${box(0, 128, 211, 80, '#d2b683')}${box(213, 128, 107, 80, '#d9c08f')}
      ${sl(8, 132, 0.36, { c: WD, f: FW, w: 1, lite: 1, nosh: 1 })}${sl(114, 132, 0.36, { c: MT, f: FI, w: 1, lite: 1, nosh: 1 })}${sl(218, 132, 0.36, { c: MT, f: FI, pipe: 1, lite: 1, nosh: 1 })}
      ${shadow(56, 133, 48, 3)}${shadow(162, 133, 48, 3)}${shadow(266, 133, 48, 3)}${yen(32, 182, 6)}${yen(56, 182, 6)}${yen(80, 182, 5)}${yen(148, 182, 5)}${yen(172, 182, 3)}
      <circle cx="267" cy="169" r="31" fill="${WHITE}"/><clipPath id="sld-hiron-b"><circle cx="267" cy="169" r="27"/></clipPath><g clip-path="url(#sld-hiron-b)">${box(238, 140, 60, 60, '#d9c08f')}${rep(5, i => ln(`M${234 + i * 12} 136L${250 + i * 12} 204`, '#66757d', 8) + ln(`M${233 + i * 12} 136L${249 + i * 12} 204`, '#aab6ba', 4.5) + ln(`M${232 + i * 12} 136L${248 + i * 12} 204`, '#eef3f4', 1.4))}</g>
      ${box(211, 0, 2, 208, WHITE)}
      ${tg(106, 20, '1927ねん', null, null, 13.5)}${tg(267, 20, '1938ねんごろ', null, null, 13)}${tg(52, 48, 'き', null, null, 14)}${tg(160, 48, 'てつ', null, null, 14)}${tg(267, 48, 'てつの パイプ', null, null, 12.5)}${tg(56, 197, 'たかい', null, null, 12.5)}${tg(160, 197, 'やすい', null, null, 12.5)}
      ${C('てつの ほうが やすい', FC, 19)}`);
  }

  {
    const X = 172, r = 42, Y = t => 62 + (t - Math.PI) / (4.5 * Math.PI) * 126, P = (a, b, dy) => { const o = []; for (let t = a; t <= b + 0.01; t += Math.PI / 10) o.push([n1(X + r * Math.cos(t)), n1(Y(t) + 11 * Math.sin(t) + dy)]); return pl(o); }, p = Math.PI;
    const back = (a, b, z = '') => ln(P(a, b, -4) + z, MT[0], 13) + ln(P(a, b, -1) + z, MT[3], 7) + ln(P(a, b, 3) + z, '#c9d2d5', 2.4);
    const fb = (a, b) => ln(P(a, b, -7), MT[0], 10), ff = (a, b) => ln(P(a, b, 1), '#9aa8ae', 11) + ln(P(a, b, -4.5), '#eef3f4', 2.4) + ln(P(a, b, 5), MT[0], 2.6);
    add('sld-hspiral', '320 246', '1931ねん おおさかの ようちえんに、たかさ 3.8メートルの ぐるぐる まわる てつの すべりだいが できた', `
      ${bg(246, '#e6e2cf')}${mt('M0 52L18 28H320V60H0Z', '#6f7f86')}${ln('M10 40H320M4 50H320', '#5d6c75', 2)}${box(0, 60, 320, 98, '#dcc7a0')}${box(0, 60, 320, 5, '#b99a6c')}${rep(6, i => box(8 + i * 54, 76, 38, 46, '#a97b55') + box(11 + i * 54, 79, 32, 40, '#a9c3c4') + box(25.500 + i * 54, 79, 3, 40, '#a97b55') + box(11 + i * 54, 97, 32, 3, '#a97b55'))}${sand(158, '#d2b683', '#bfa06a')}
      ${shadow(170, 194, 78, 7)}
      ${back(p, 2 * p)}${back(3 * p, 4 * p)}${back(5 * p, 5.5 * p, 'L214 188H238')}
      ${ln(`M${X} 34V194`, '#66757d', 8)}${ln(`M${X - 1.5} 34V194`, '#aab6ba', 3)}
      ${ln('M106 64V194M128 64V194', '#8a989f', 5)}${ln('M82 194L108 62', '#66757d', 4.5)}${ln('M94 194L120 62', '#66757d', 4.5)}${ln(rep(8, i => `M${n1(85.500 + i * 2.9)} ${182 - i * 15}h12`), '#b4c0c5', 4)}${box(102, 60, 32, 6, '#8a989f')}${ln('M106 60V38H132V52M106 49H132', '#8a989f', 3.4)}
      ${fb(2 * p, 3 * p)}${fb(4 * p, 5 * p)}${rider(176, Y(2.5 * p) + 3, 0.95, { ...OB, flip: -1, happy: true, legN: [[1, 1], [10, 0], [19, 0]], legF: [[0, 0], [11, -1], [20, -1]], armN: [[0, -14], [-6, -19], [-9, -26]] })}${ff(2 * p, 3 * p)}${ff(4 * p, 5 * p)}
      ${kid(270, 175.500, 1, { flip: -1, top: '#6a7f96', bottom: '#5b4636', hair: '#3f3a36', coat: '#f0ead8', armN: [[1, -13], [7, -13], [12, -18]], happy: true })}${shadow(270, 195, 11, 2)}
      ${ln('M50 62V194M45 62H55M45 194H55', RED, 2.8)}
      ${tg(46, 128, '3.8メートル', null, null, 12.5)}${tg(90, 17, '1931ねん おおさか', null, null, 13)}${tg(254, 84, 'てつ', 214, 91, 13.5)}
      ${C('ぐるぐる まわる すべりだい', FC, 18)}`);
  }

  // ちいさい すべりだい（ほんの えや マークに つかう）。(x, y) は まんなかの した
  const mini = (x, y, c = '#c9634e', d = '#5a8bb0', e = '#f0a894', k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${ln('M-22 0L-15 -28M-13 0V-28M-3 0V-28M11 0V-13', d, 3)}${ln('M-13 -28V-39H-4V-28', d, 2.4)}${ln('M-20 -7h6M-18.500 -14h5M-17 -21h4', d, 2)}${ln('M-16 -28H-3L14 -8H24', c, 6)}${ln('M-16 -29.500H-3L14 -9.500H24', e, 1.8)}</g>`;

  add('sld-h1955', '320 246', '1955ねんごろ、ちばの ようちえんの みやうち たかし えんちょうが、やぐらと すべりだいを くみあわせた「そうごう ゆうぐ」を かんがえた', `
    ${park(112, '#e3ead8')}${cloud(24, 40, 0.6)}${sand(172)}
    ${shadow(80, 193, 66, 6)}${shadow(220, 193, 40, 4)}
    ${ln('M112 118V192M58 118V52M112 118V52', '#4f7fa8', 5)}
    ${ln('M176 158V192M216 178V192', '#5a8bb0', 5)}${ln('M22 192L52 122', '#7f5a3b', 5)}${ln('M34 192L62 122', '#a97b55', 5)}${ln(rep(5, i => `M${26 + i * 5.5} ${182 - i * 13}h12`), '#cfa87e', 4)}
    ${mt('M44 54L85 26L126 54Z', '#c9634e')}${mt('M85 26L126 54H96Z', '#a84c39')}
    ${kid(78, 97, 1.15, { top: '#e5b844', bottom: '#5b4636', hair: '#3f3a36', happy: true, armN: [[1, -13], [8, -14], [14, -20]] })}
    ${box(52, 118, 68, 8, '#cfa87e')}${box(52, 123, 68, 3, '#97703f')}${ln('M58 94H112', '#7fa9c9', 4)}
    ${[['M116 116L196 176H234', CR[0], 9, 3, -5], ['M116 116L196 176H234', CR[1], 5, 1, 0]].map(([d, c, w, a, b]) => `<g transform="translate(${a} ${b})">${ln(d, c, w).replace(/round/, 'butt')}</g>`).join('')}
    ${rider(154, 136, 1.1, { ...OA, rot: -4, toe: 22, legN: [[1, 1], [10, 8], [19, 15]], legF: [[0, 0], [11, 7], [20, 14]], happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] })}
    <g transform="translate(-1 4)">${ln('M116 116L196 176H234', CR[3], 7).replace(/round/, 'butt')}</g><g transform="translate(-1 1)">${ln('M116 116L196 176H234', CR[2], 2.6).replace(/round/, 'butt')}</g>
    ${ln('M58 126V192M118 126V192', '#5a8bb0', 7)}${ln('M60 126V192M120 126V192', '#3f6f94', 2.6)}${ln('M58 158H118', '#5a8bb0', 5)}${ln('M58 128L118 156M118 128L58 156', '#5a8bb0', 2.6)}
    ${shadow(276, 192, 26, 4)}${person(276, 191, 2, { top: '#5b6b7d', bottom: '#4a4f5c', hair: '#4a4540' })}<g transform="translate(276 191) scale(2)">${mt('M-3.500 -24H3.500L0 -17Z', WHITE)}${mt('M-1 -23H1L.8 -16L0 -15L-.8 -16Z', '#8a4a38')}<path d="M-5.500 -30.400a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0M.5 -30.400a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0" stroke="#5d6c75" stroke-width=".8" fill="none"/></g>
    ${tg(162, 60, 'やぐら', 112, 74, 13.5)}${tg(208, 124, 'すべりだい', 208, 178, 13)}${tg(254, 82, 'みやうち えんちょう', null, null, 12)}${tg(234, 16, '「そうごう ゆうぐ」', null, null, 13.5)}
    ${C('1955ねんごろ くみあわせた ゆうぐ', FC, 16.5)}`);

  {
    const doc = (x, l) => `${paper(x, 40, 126, 148, '#fbf6e8', '#ddd0ae')}<g class="lb">${T(x + 61, 60, 'ようちえんの きまり', 12, INK, 'middle', 700)}</g>${ln(`M${x + 12} 67H${x + 110}`, '#b9a98a', 1.6)}${l}`;
    add('sld-h1956', '320 246', '1956ねんの ようちえんの きまりに、すべりだい・ぶらんこ・すなあそびばを そなえると かかれた。1995ねんに なまえは けされた', `
      ${bg(246, '#e3d9bd')}${desk(150, '#b98d62', '#d0a678', '#a87848')}
      ${doc(18, `${mini(40, 102, undefined, undefined, undefined, 0.72)}${swg(40, 137, 0.29)}${sb(41, 170, 38, 15, WS, heap(41, 167, 7))}<g class="lb">${T(63, 94, 'すべりだい', 12.5, INK, 'start', 700)}${T(63, 130, 'ぶらんこ', 12.5, INK, 'start', 700)}${T(63, 168, 'すなあそびば', 11.5, INK, 'start', 700)}</g>`)}
      ${doc(178, `${ln('M192 86H286M192 100H280M192 158H286M192 172H262', '#c9bb9c', 2.6)}<rect x="190" y="110" width="96" height="36" rx="5" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>`)}
      <g transform="translate(296 122) rotate(28)">${mt('M-9 -14H9V14H-9Z', '#6a98bd')}${box(-9, 6, 18, 12, WHITE)}${box(4, -14, 5, 32, INK).replace('/>', ' opacity=".12"/>')}</g>
      ${av(148, 118, 175, 118, TIP, 9)}
      ${tg(80, 20, '1956ねん', null, null, 14)}${tg(240, 20, '1995ねん', null, null, 14)}<g class="lb">${T(236, 133, 'なまえは けす', 12.5, RED, 'middle', 700)}</g>
      ${C('1956ねん きまりに かかれる', BC, 18)}`);
  }

  {
    const bk = (x, y, n, s, c, d) => `${paper(x, y, 82, 88, c, d)}${box(x, y, 6, 88, d)}${box(x + 14, y + 27, 54, 38, '#eef3ee')}${mini(x + 40, y + 62, undefined, undefined, undefined, 0.8)}<circle cx="${x + 62}" cy="${y + 34}" r="7.500" fill="#4f9a6b"/>${ln(`M${x + 58.500} ${y + 34}l2.500 3l5 -6`, WHITE, 2.2)}<g class="lb">${T(x + 42, y + 19, n + 'ねん', 14, WHITE, 'middle', 700)}${T(x + 42, y + 80, s, 12.5, WHITE, 'middle', 700)}</g>`;
    add('sld-h2002', '320 246', '2002ねん、くにが こうえんの ゆうぐの あんぜんの ししんを つくった。2008ねんと 2014ねんに かきなおした', `
      ${park(66)}${cloud(40, 30, 0.6)}${tree(292, 82, 1.1)}${sl(104, 98, 0.44)}
      ${shadow(86, 98, 14, 3)}${person(86, 97, 1.3, { top: '#5a8bb0', bottom: '#4a4f5c' })}${mt('M74.500 56.500Q75 43 86 43T97.500 56.500H101V59H74.500Z', '#e5b844')}${box(92, 70, 13, 17, '#fffdf8')}${ln('M95 75h7M95 79h7M95 83h5', '#8d9ba2', 1.2)}
      ${desk(136)}
      ${bk(16, 108, '2002', 'つくる', '#5a8bb0', '#3f6f94')}${bk(119, 108, '2008', 'かきなおす', '#5f9f7f', '#3f7f60')}${bk(222, 108, '2014', 'かきなおす', '#cf7c4a', '#ad6035')}
      ${next(106, 152, WHITE)}${next(209, 152, WHITE)}
      ${tg(248, 20, 'くにの ししん', null, null, 13)}
      ${C('あんぜんの ししんが できる', BC, 18)}`);
  }

  {
    const m3 = (x, y, k, c, d, e, g) => k === 0 ? `${ln(`M${x - 22} ${y}L${x - 15} ${y - 28}M${x - 13} ${y}V${y - 28}M${x - 3} ${y}V${y - 28}M${x + 11} ${y}V${y - 13}`, d, 3)}${ln(`M${x - 13} ${y - 28}V${y - 39}H${x - 4}V${y - 28}`, d, 2.4)}${ln(`M${x - 16} ${y - 28}H${x - 3}L${x + 14} ${y - 8}H${x + 24}`, c, 6)}${ln(`M${x - 16} ${y - 29.5}H${x - 3}L${x + 14} ${y - 9.5}H${x + 24}`, e, 1.8)}` : k === 1 ? `${ln(`M${x - 18} ${y - 36}L${x - 23} ${y}M${x + 18} ${y - 36}L${x + 23} ${y}`, d, 3.6)}${ln(`M${x - 20} ${y - 36}H${x + 20}`, c, 5)}${ln(`M${x - 7} ${y - 34}V${y - 10}M${x + 7} ${y - 34}V${y - 10}`, '#66757d', 1.6)}${ln(`M${x - 9} ${y - 9}H${x + 9}`, g, 4)}` : `${ln(`M${x - 18} ${y}V${y - 36}M${x - 6} ${y}V${y - 36}M${x + 6} ${y}V${y - 36}M${x + 18} ${y}V${y - 36}`, d, 3)}${ln(`M${x - 18} ${y - 36}H${x + 18}M${x - 18} ${y - 24}H${x + 18}M${x - 18} ${y - 12}H${x + 18}`, c, 3)}`;
    const old = (x, k) => m3(x, 92, k, '#a08070', '#7d8a8c', '#c4a896', '#8a7a68') + `<circle cx="${x - 12}" cy="86" r="2.400" fill="#9a5a34"/><circle cx="${x + 6}" cy="66" r="2.600" fill="#9a5a34"/><circle cx="${x + 17}" cy="80" r="2" fill="#9a5a34"/>` + mt(`M${x - 25} 94q2 -8 4 0q2 -10 4 0ZM${x + 13} 94q2 -8 4 0q2 -10 4 0Z`, '#8d9a62');
    const ne = (x, k) => m3(x, 174, k, ['#c9634e', '#4f7fa8', '#e09d32'][k], ['#5a8bb0', '#5a8bb0', '#d08a3a'][k], '#f0a894', '#a97b55');
    add('sld-hold', '320 246', '2019ねんどの しらべで、こうえんの ゆうぐの およそ はんぶんが おいてから 20ねん いじょう たって いた', `
      ${box(0, 0, 320, 103, '#e3d5b8')}${box(0, 105, 320, 103, '#d3e8ee')}${mt('M0 74Q80 66 160 72T320 70V103H0Z', '#c4b88a')}${mt('M0 154Q80 146 160 152T320 150V208H0Z', '#9cc48c')}${box(0, 103, 320, 2, WHITE)}
      ${rep(5, i => shadow(34 + i * 63, 93, 26, 3) + shadow(34 + i * 63, 175, 26, 3) + old(34 + i * 63, i % 3) + ne(34 + i * 63, (i + 1) % 3))}
      ${tg(160, 20, '20ねん いじょう たった ゆうぐ', null, null, 13.5)}${tg(160, 122, 'もっと あたらしい ゆうぐ', null, null, 13)}${tg(160, 194, '2019ねんどの しらべ', null, null, 12)}
      ${C('およそ はんぶんは 20ねん いじょう', BC, 16.5)}`);
  }

  {
    const D = [['1886', 'ながさきの ようちえんに', 'すべりだい', (x, y) => mini(x, y + 12, '#c49260', '#97703f', '#e2bc8a', 0.66)],
      ['1905', 'フィラデルフィアの', 'おおきな きの すべりだい', (x, y) => mt(`M${x - 10} ${y - 12}H${x + 10}L${x + 16} ${y + 12}H${x - 16}Z`, '#c49260') + ln(`M${x - 5} ${y - 12}L${x - 8} ${y + 12}M${x} ${y - 12}V${y + 12}M${x + 5} ${y - 12}L${x + 8} ${y + 12}`, '#8f6138', 1.2) + [-9, -3, 3, 9].map(a => `<circle cx="${x + a}" cy="${y - 1}" r="2.800" fill="#5a4334"/><circle cx="${x + a}" cy="${y}" r="2" fill="${SK}"/>`).join('')],
      ['1921', 'ウィックスティードの', 'こうえん', (x, y) => box(x - 20, y + 6, 40, 16, '#a9bf92') + tree(x - 11, y + 10, 0.55) + mini(x + 3, y + 14, '#c49260', '#97703f', '#e2bc8a', 0.6)],
      ['1927', 'てつの すべりだいが', 'やすく なる', (x, y) => mini(x, y + 12, '#8d9ba2', '#66757d', '#eef3f4', 0.66) + `<ellipse cx="${x + 8}" cy="${y - 7}" rx="5" ry="5" fill="#c4972c"/><circle cx="${x + 7.500}" cy="${y - 7.500}" r="4" fill="#e5b844"/>`],
      ['1955', 'くみあわせた', '「そうごう ゆうぐ」', (x, y) => ln(`M${x - 11} ${y + 13}V${y - 8}M${x + 1} ${y + 13}V${y - 8}M${x - 11} ${y + 2}H${x + 1}`, '#5a8bb0', 2.6) + mt(`M${x - 14} ${y - 7}L${x - 5} ${y - 15}L${x + 4} ${y - 7}Z`, '#c9634e') + ln(`M${x + 1} ${y + 1}L${x + 11} ${y + 10}H${x + 16}`, '#c9634e', 3.4)],
      ['1956', 'ようちえんの きまりに', 'かかれる', (x, y) => box(x - 10, y - 13, 20, 26, WHITE) + ln(`M${x - 6} ${y - 7}h12M${x - 6} ${y - 1}h12M${x - 6} ${y + 5}h8`, '#8d9ba2', 1.8)],
      ['2002', 'くにの', 'あんぜんの ししん', (x, y) => box(x - 10, y - 13, 20, 26, '#5a8bb0') + box(x - 10, y - 13, 4, 26, '#3f6f94') + mark(x + 2, y, true, 6.5)]];
    add('sld-timeline', '320 352', 'すべりだいの れきし。1886ねん ながさき、1905ねん フィラデルフィア、1921ねん ウィックスティード、1927ねん てつが やすく なる、1955ねん そうごう ゆうぐ、1956ねん ようちえんの きまり、2002ねん くにの ししん', `
      ${bg(352, '#e9dcc0')}${D.map((d, i) => { const y = i * 44; return box(0, y, 320, 44, ['#ecdfc3', '#e2d2ae', '#dfe0bd', '#d8dfd6', '#cfe0d0', '#d5e4e4', '#c4dce4'][i]); }).join('')}
      ${ln('M88 0V308', '#a84c39', 9).replace('round', 'butt')}${ln('M86.500 0V308', '#e08a76', 3).replace('round', 'butt')}
      ${D.map((d, i) => { const y = i * 44 + 22; return `<circle cx="88" cy="${y}" r="21" fill="${WHITE}"/><clipPath id="sld-timeline-${i}"><circle cx="88" cy="${y}" r="18.500"/></clipPath><g clip-path="url(#sld-timeline-${i})">${box(68, y - 20, 40, 40, i === 5 ? '#c9a27c' : '#d5e6dc')}${d[3](88, y)}</g><g class="lb">${T(33, y + 6, d[0], 17, '#6b3a2c', 'middle', 700)}${T(120, y - 3, d[1], 14, INK, 'start', 700)}${T(120, y + 15, d[2], 14, INK, 'start', 700)}</g>`; }).join('')}
      ${cap(352, 308, 'すべりだいの れきし', FC, 19)}`);
  }

  {
    const W = (x, c, art, r = 0) => `${shadow(x, 172, 34, 4)}${ln(`M${x - 17} 62V34H${x + 17}V62M${x - 17} 48H${x + 17}`, '#5a8bb0', 3.6)}${mt(`M${x - 20} 60H${x + 20}L${x + 31} 170H${x - 31}Z`, c[1])}${art}${mt(`M${x - 20} 58H${x - 14}L${x - 23} 172H${x - 32}Z`, c[2])}${mt(`M${x + 20} 58H${x + 14}L${x + 23} 172H${x + 32}Z`, c[0])}`;
    add('sld-hist-look', '320 246', 'こうえんの すべりだいの すべる めんが、き・てつ・ステンレス・プラスチックの どれで できて いるか くらべる', `
      ${park(94)}${cloud(120, 22, 0.6)}${sand(152)}
      ${W(40, ['#8f6138', '#c49260', '#e2bc8a'], ln('M34 60L30 170M46 60L50 170', '#8f6138', 1.8) + ln('M39 76Q42 90 38 104M42 122Q38 136 42 152M27 120Q29 134 25 150M54 100Q51 116 56 130', '#a87848', 1.4))}
      ${W(118, ['#5d6c75', '#87949a', '#a3afb4'], ln('M112 72L110 92M126 108L128 132', '#9aa8ae', 2.4) + [[108, 128, 4], [124, 88, 3], [130, 154, 4], [112, 150, 2.5]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#a8693f"/>`).join(''))}
      ${W(196, ['#a5b2b8', '#d3dcdf', '#f4f7f8'], mt('M186 60H194L190 170H177Z', '#fbfdfd') + mt('M203 60H206L212 170H206Z', '#eef3f4') + ln('M199 60L200 170', '#bcc8cd', 1.6))}
      ${W(274, ['#c4972c', '#ecc455', '#f6dc8c'], mt('M262 66H267Q265 120 260 160H255Q260 120 262 66Z', '#fae9b4'))}
      ${kid(80, 151, 1.15, { ...SB, armN: [[1, -13], [8, -10], [14, -13]], head: 4 })}
      ${tg(40, 194, 'き', null, null, 13)}${tg(118, 194, 'てつ', null, null, 13)}${tg(190, 194, 'ステンレス', null, null, 12)}${tg(273, 194, 'プラスチック', null, null, 11.5)}
      ${C('なにで できて いるか くらべる', BC, 17.5)}`);
  }

  // ===== ことば =====
  add('sld-wdic', '320 246', 'じしょでは「こどもが うえから すべりおりて あそぶ ための せつび」', `
    ${bg(246, '#e6e0ee')}${box(0, 0, 320, 34, '#d3cbe0')}${rep(7, i => box(12 + i * 15, 4 + (i * 7) % 8, 13, 26 - (i * 7) % 8, ['#8f73b8', '#6a98bd', '#c9634e', '#5f9f7f'][i % 4]))}${box(0, 30, 320, 6, '#a97b55')}${desk(140)}
    ${book(160, 190, 140, 136, '#8a4a38')}
    ${sl(38, 176, 0.41, { nosh: 1, k: on(0.3, 1.4, { ...SA, happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] }) })}
    <g class="lb">${T(88, 82, 'すべりだい', 19, '#8a4a38', 'middle', 700)}${T(236, 84, 'こどもが うえから', 14.5, INK, 'middle', 700)}${T(236, 110, 'すべりおりて', 14.5, INK, 'middle', 700)}${T(236, 136, 'あそぶ ための', 14.5, INK, 'middle', 700)}${T(236, 162, 'せつび', 14.5, INK, 'middle', 700)}</g>
    ${C('じしょの せつめい', WC, 19)}`);

  add('sld-wmean', '320 246', '「すべる」には、とが すべる、くちが すべる、しけんに すべる など いろいろな いみが ある', `
    ${box(0, 0, 106, 208, '#e8dcc2')}${box(108, 0, 105, 208, '#f2d9d4')}${box(215, 0, 105, 208, '#d8e4ea')}${box(0, 164, 106, 44, '#c9a27c')}${box(108, 164, 105, 44, '#d9b48f')}${box(215, 164, 105, 44, '#b9c3b0')}
    ${box(6, 30, 94, 7, '#97683f')}${box(6, 162, 94, 6, '#97683f')}${box(10, 37, 86, 125, '#8fb7a0')}${mt('M10 120Q40 104 96 118V162H10Z', '#6f9f7a')}${box(56, 37, 40, 125, '#a97b55')}${box(60, 41, 32, 117, '#f8f2e2')}${ln('M76 41V158M60 70H92M60 100H92M60 130H92', '#c9a27c', 2)}${box(8, 37, 5, 125, '#a97b55')}${av(22, 74, 50, 74, TIP, 8)}
    ${kid(34, 154, 1.35, { ...SA, armN: [[1, -13], [8, -12], [15, -14]] })}
    ${mt('M124 46Q124 34 136 34H184Q196 34 196 46V60Q196 72 184 72H164L150 86L152 72H136Q124 72 124 60Z', WHITE)}<g class="lb">${T(160, 59, 'あっ！', 18, RED, 'middle', 700)}</g>
    ${person(160, 194, 2.4, { ...SB, legs: false, mouth: 'M0 -27', arm: ' ' })}<path d="M146 146L141 164L154 128M174 146L179 164L166 128" stroke="#e5b844" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="155" cy="128" r="5.500" fill="${SK}"/><circle cx="165" cy="128" r="5.500" fill="#e8bf9a"/>${box(108, 168, 105, 40, '#b98a5a')}${box(108, 168, 105, 4, '#dcb487')}
    ${ln('M232 100V166M304 100V166', '#7f5a3b', 5)}${box(224, 40, 88, 64, '#a97b55')}${box(229, 45, 78, 54, '#fbf6e8')}<g class="lb">${T(268, 62, 'ごうかく', 12.5, RED, 'middle', 700)}${T(247, 78, '21', 13)}${T(268, 78, '22', 13)}${T(289, 78, '24', 13)}${T(247, 94, '25', 13)}${T(268, 94, '27', 13)}${T(289, 94, '28', 13)}</g>
    ${shadow(268, 172, 18, 3)}${person(268, 171, 1.45, { top: '#36506b', bottom: '#36506b', hair: '#3f3a36', mouth: 'M-1.800 -26.400Q0 -28 1.800 -26.400' })}${mt('M279 142h18v17h-18z', WHITE)}<g class="lb">${T(288, 155, '23', 11.5, INK, 'middle', 700)}</g>
    ${box(106, 0, 2, 208, WHITE)}${box(213, 0, 2, 208, WHITE)}
    ${tg(53, 192, 'とが すべる', null, null, 13)}${tg(160, 192, 'くちが すべる', null, null, 12.5)}${tg(266, 192, 'しけんに すべる', null, null, 11.5)}
    ${C('いろいろな「すべる」', WC, 19)}`);

  {
    const hd = (hair, x, y, cap = '') => `<g transform="translate(${x} ${y})"><circle r="9" fill="#f6dcc2"/>${mt('M8.600 0l1.600 1.600l-1.800 1.200z', '#f6dcc2')}${mt('M8 -5C3 -5 0 -3 -2 1C-3 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 8 -5Z', hair)}<path d="M3.800 -.2h2.600" stroke="${INK}" stroke-width="1.200" stroke-linecap="round"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><circle cx="7" cy="4.800" r="1" fill="#c9503f"/>${cap}</g>`;
    const lady = (x, y, s, f, C) => `<g transform="translate(${x} ${y}) scale(${f * s} ${s})">${C.map((c, i) => mt(`M-4 -36Q6 -37 9 -27L${24 - i * 3} ${-i * 2.2}Q-10 ${2 - i * 2.2} ${-46 + i * 5} ${-i * 1.6}Q-22 -10 -12 -26Z`, c)).join('')}${mt('M4 -30L20 -15L17 -5L2 -14Z', C[2])}${mt('M20 -15L22 -12L18 -3L17 -5Z', C[0])}<circle cx="19.500" cy="-9" r="2.200" fill="#f6dcc2"/>${hd('#2f2b2a', 1, -44)}${mt('M-9 -48Q-16 -30 -30 -4L-16 -3Q-6 -20 -3 -40Z', '#2f2b2a')}</g>`;
    add('sld-wgenji', '320 246', '1000ねんほど まえの げんじものがたりにも「すべりまかでぬ」と あり、そっと さがって でていく ことを いった', `
      ${bg(246, '#e7d6ac')}${box(0, 136, 320, 72, '#b98a5a')}${ln('M0 158H320M0 182H320', '#a5784a', 2)}${mt('M0 136H148L132 208H0Z', '#b7b878')}${mt('M148 136L132 208H139L155 136Z', '#4f6b4a')}
      ${box(244, 30, 76, 108, '#53648a')}<circle cx="292" cy="60" r="12" fill="#f3ead2"/>${mt('M244 122Q280 106 320 118V138H244Z', '#3f5170')}${ln('M252 112H320M264 112V138M286 112V138M308 112V138', '#8a4a38', 4)}
      ${box(0, 24, 320, 8, '#8a4a38')}${box(238, 30, 8, 108, '#8a4a38')}${box(0, 32, 128, 46, '#a9b06c')}${ln(rep(7, i => `M0 ${38 + i * 6}H128`), '#8f9756', 1.2)}${box(0, 74, 128, 6, '#8a5a3c')}${box(28, 32, 7, 42, '#7c5a86')}${box(92, 32, 7, 42, '#7c5a86')}
      <g transform="translate(62 190) scale(1.350)">${mt('M-4 -36Q8 -38 12 -26L34 -4Q36 0 30 1H-28Q-34 -2 -26 -8L-12 -28Z', '#4a4f72')}${mt('M8 -30L26 -16L22 -4L4 -14Z', '#5d6490')}${mt('M6 -36L11 -30L9 -26L3 -35Z', WHITE)}${hd('#2f2b2a', 2, -45, mt('M-7 -8Q-4 -13 2 -12L3 -9Q-3 -9 -7 -5Z', INK) + mt('M-8 -4Q-14 -18 -10 -28L-6 -28Q-8 -16 0 -9Z', INK))}</g>
      ${lady(212, 192, 1.35, -1, ['#c9634e', '#e8c67a', '#5f9f7f', '#8f73b8'])}
      ${av(264, 162, 310, 162, TIP, 9)}
      ${tg(182, 50, '「すべり まかでぬ」', null, null, 12.5)}${tg(182, 78, 'げんじものがたり', null, null, 12.5)}${tg(160, 13, '1000ねんほど まえ', null, null, 13)}
      ${C('そっと さがって でていく', WC, 18)}`);
  }

  add('sld-wtsuji', '320 246', '「すべる」は「滑る」と かくが、「辷る」と いう にほんで つくった じも ある', `
    ${bg(246, '#ddd8c4')}${box(0, 126, 320, 6, '#a97b55')}${box(0, 132, 320, 76, '#cdb78c')}
    ${[42, 178].map(x => `${ln(`M${x + 50} 10L${x + 20} 22M${x + 50} 10L${x + 80} 22`, '#8a6446', 1.6)}<path d="M${x + 4} 26H${x + 104}V122H${x + 4}Z" fill="${INK}" opacity=".12"/>${box(x, 22, 100, 96, '#fffdf8')}${box(x, 114, 100, 4, '#e2dac2')}${box(x - 4, 18, 108, 7, '#8a6446')}`).join('')}
    <g class="lb">${T(92, 86, '滑る', 43, INK, 'middle', 700)}${T(228, 86, '辷る', 43, INK, 'middle', 700)}${T(92, 109, 'すべる', 13)}${T(228, 109, 'すべる', 13)}</g>
    ${shadow(160, 200, 74, 5)}${person(160, 212, 1.9, { ...SB, legs: false, arm: ' ' })}${box(92, 180, 136, 9, '#dcb487')}${box(92, 186, 136, 4, '#a97b55')}${ln('M104 190V208M216 190V208', '#7f5a3b', 6)}
    ${mt('M136 170H176L182 181H130Z', WHITE)}${mt('M196 172H214L216 181H194Z', '#4a4f5c')}${ln('M173.500 170Q184 172 180 164', '#e5b844', 7)}${ln('M181 146L177 172', '#c49260', 3)}${mt('M175 171h4l-2.500 8z', INK)}<circle cx="179" cy="162" r="4" fill="${SK}"/>${ln('M146.500 170L142 176', '#e5b844', 7)}<circle cx="142" cy="177" r="3.600" fill="${SK}"/>
    ${tg(70, 148, 'ふつうの かきかた', null, null, 12)}${tg(245, 148, 'にほんで できた じ', null, null, 12.5)}
    ${C('2つの かきかた', WC, 19)}`);

  {
    const V = (x, y, s, z, c, d) => [...s].map((k, i) => T(x, y + i * d, k, z, c, 'middle', 700)).join('');
    const bk = (x, y, w, h, c, d, s, z, st) => { const y0 = y + (h - s.length * st) / 2 + st * 0.82; return `${shadow(x + w / 2 + 4, y + h + 1, w * 0.62, 4)}${mt(`M${x + w} ${y}L${x + w + 9} ${y + 5}V${y + h - 3}L${x + w} ${y + h}Z`, '#e6d8b4')}${box(x, y, w, h, c)}${box(x + w - 7, y, 7, h, d)}${ln(`M${x + w - 11} ${y + 8}V${y + h - 8}`, d, 1.4)}${box(x + w / 2 - 19, y + 8, 30, h - 16, '#f6ecd2')}<g class="lb">${V(x + w / 2 - 4, y0, s, z, INK, st)}</g>`; };
    add('sld-wold', '320 246', 'めいじや しょうわの はじめの ほんや カタログでは、「滑台」「すべり台」「廻転滑台」と かいて いた', `
      ${bg(246, '#cdb084')}${ln('M0 30H320M0 62H320M0 94H320M0 126H320', '#bc9d6e', 1.6)}${mt('M0 0H70L0 60Z', '#dcc59a')}${box(0, 150, 320, 58, '#8f6138')}${box(0, 146, 320, 8, '#b98a5a')}${ln('M0 176H140M190 190H320', '#7f5432', 1.6)}
      ${bk(20, 50, 74, 108, '#6d7f6a', '#54644f', '滑台', 24, 34)}${bk(122, 50, 74, 108, '#8a4a38', '#6c3728', 'すべり台', 21, 23)}${bk(224, 50, 74, 108, '#53648a', '#3f4d6e', '廻転滑台', 21, 23)}
      ${tg(57, 26, '1911ねん', null, null, 13.5)}${tg(159, 26, '1918ねん', null, null, 13.5)}${tg(261, 26, '1927ねん', null, null, 13.5)}
      ${tg(57, 182, 'ほん', null, null, 13)}${tg(159, 182, 'カタログ', null, null, 13)}${tg(261, 182, 'カタログ', null, null, 13)}
      ${C('むかしの かきかた', WC, 19)}`);
  }

  const EN = (x, y, s, z = 22) => { const w = n1([...s].reduce((n, k) => n + (k > '~' ? 1 : k === ' ' ? 0.3 : 0.6), 0) * z + (z < 13 ? 9 : 16)); return `<g class="lb"><rect x="${n1(x - w / 2)}" y="${n1(y - z * 0.8)}" width="${w}" height="${n1(z * 1.4)}" rx="${n1(z * 0.45)}" fill="${WHITE}"/>${T(x, n1(y + z * 0.22), s, z, '#4f4a72', 'middle', 700)}</g>`; };
  add('sld-wslide', '320 246', 'えいごの slide は、むかしの えいごの slidan「すべる、ころぶ」から きた', `
    ${box(0, 0, 159, 208, '#d8e2e8')}${box(161, 0, 159, 208, '#dcebee')}${mt('M0 128Q60 112 159 122V208H0Z', '#eef3f2')}${mt('M161 122Q240 108 320 120V208H161Z', HILL)}${box(161, 176, 159, 32, '#d9c08f')}
    ${box(20, 94, 48, 28, '#b99a6c')}${mt('M12 100L44 66L76 100Z', '#a08a50')}${mt('M44 66L76 100H60Z', '#87733f')}${box(38, 106, 12, 16, '#6b4a35')}
    <ellipse cx="82" cy="170" rx="70" ry="17" fill="#a9d0e0"/><ellipse cx="82" cy="168" rx="66" ry="14" fill="#c9e6ef"/>${ln('M34 168H60M96 176H126M52 160H70', WHITE, 2.4)}
    ${rider(76, 156, 1.35, { rot: -28, flip: 1, top: '#8a6e4c', bottom: '#6d7f6a', hair: '#b98a4a', armN: [[0, -13], [-8, -8], [-14, 0]], armF: [[1, -13], [9, -18], [15, -24]], legN: [[1, 1], [11, 4], [20, 8]], legF: [[0, 0], [11, -4], [20, -9]], toe: -20, over: box(-5.2, -4, 10.700, 3, '#4a3b30') })}${av(120, 144, 146, 144, TIP, 7)}
    ${clip('sld-wslide-b', 161, 0, 159, 208, sl(170, 192, 0.55, { k: on(0.35, 1.5, { ...SA, happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] }) }))}
    ${box(159, 0, 2, 208, WHITE)}${EN(80, 46, 'slidan')}${EN(240, 46, 'slide')}${av(135, 46, 186, 46, RED, 9)}
    ${tg(80, 16, 'むかしの えいご', null, null, 12.5)}${tg(240, 16, 'いまの えいご', null, null, 12.5)}${tg(80, 195, 'すべる・ころぶ', null, null, 13)}${tg(278, 78, 'スライド', null, null, 13)}
    ${C('むかしの えいごから', WC, 19)}`);

  add('sld-wsled', '320 246', 'おなじ ねっこから、ドイツごの Schlitten「そり」も できた', `
    ${box(0, 0, 159, 208, '#dcebee')}${box(161, 0, 159, 208, '#c9dbe6')}${mt('M0 134Q70 120 159 130V208H0Z', HILL)}${box(0, 178, 159, 30, '#d9c08f')}
    ${mt('M161 116L204 84L240 112L276 90L320 122V208H161Z', '#aebfd0')}${mt('M161 122Q220 128 262 156T320 176V208H161Z', '#f4f8f8')}${mt('M161 122Q220 128 262 156T320 176V182Q286 178 258 164T161 130Z', '#d9e6ec')}${[[182, 118], [306, 148]].map(([x, y]) => mt(`M${x} ${y + 6}l-12 0l12 -30l12 30z`, '#5f8a78') + mt(`M${x} ${y - 24}l-5 12h10z`, WHITE)).join('')}${[[186, 72], [232, 74], [296, 100], [272, 78], [212, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${WHITE}"/>`).join('')}
    ${sl(10, 192, 0.52, { k: on(0.35, 1.5, { ...SA, happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] }) })}
    <g transform="translate(240 142) rotate(27)">${rider(-4, -13, 1.2, { top: '#c9634e', bottom: '#4f6f8c', happy: true, legN: [[1, 1], [11, 1], [21, 1]], legF: [[0, 0], [11, 0], [22, 0]], toe: -35, armN: [[0, -13], [7, -9], [14, -8]], over: box(-5, -19, 11, 4, '#e5b844') })}${ln('M-18 -8H26M-12 -8V1M16 -8V1', '#a97b55', 4.5)}${ln('M-22 2H26Q36 2 34 -8', '#7f5a3b', 3.4)}</g>
    ${box(159, 0, 2, 208, WHITE)}
    ${av(132, 34, 100, 54, RED, 8)}${av(188, 34, 220, 54, RED, 8)}${EN(160, 20, 'sleidh-「すべる」', 15)}
    ${EN(72, 72, 'slide', 19)}${EN(248, 72, 'Schlitten', 19)}${tg(116, 98, 'スライド', null, null, 12.5)}${tg(248, 194, 'そり', null, null, 14)}
    ${C('すべりだいと そりは なかま', WC, 18)}`);

  add('sld-wboard', '320 246', '1680ねんだいに「すべらせる なめらかな さか」、1899ねんに sliding board、1900ねんまでに こうえんの slide', `
    ${box(0, 0, 106, 208, '#e6d8b4')}${box(108, 0, 105, 208, '#e9e2cf')}${box(215, 0, 105, 208, '#dcebee')}
    ${mt('M0 112H106V208H0Z', '#8fb0b4')}${ln('M56 178H90M66 190H100', '#b4cdd0', 2.4)}${mt('M0 104H30V208H0Z', '#a99a86')}${ln('M0 128H30M0 152H30M0 176H30M14 104V128M20 128V152M10 152V176', '#8f826f', 1.8)}
    ${mt('M22 98L100 160V170L22 110Z', '#8f6138')}${mt('M22 98L100 160V164L22 103Z', '#d3a470')}${mt('M62 172Q82 178 106 172V190Q82 196 68 188Z', '#7f5a3b')}
    <g transform="translate(58 116) rotate(38)">${mt('M-13 -15Q0 -19 13 -15Q15 -8 13 0H-13Q-15 -8 -13 -15Z', '#b98a5a')}${ln('M-7 -16V-1M7 -16V-1', '#66757d', 2.4)}</g>${av(66, 88, 92, 108, TIP, 7)}
    ${mt('M108 122Q160 112 213 120V208H108Z', '#b3bf8e')}${box(108, 170, 105, 38, '#d2b683')}${sl(115, 176, 0.35, { c: WD, f: FW, w: 1, k: onw(0.3, 1.5, { ...OA, happy: true, bottom: '#6d5a4a' }) })}
    ${mt('M215 122Q270 110 320 120V208H215Z', HILL)}${box(215, 170, 105, 38, '#d9c08f')}${tree(300, 132, 1, '#7f9f73')}${sl(222, 176, 0.35, { c: MT, f: FI, k: on(0.3, 1.5, { ...OB, happy: true }) })}
    ${box(106, 0, 2, 208, WHITE)}${box(213, 0, 2, 208, WHITE)}
    ${tg(53, 20, '1680ねんだい', null, null, 12.5)}${tg(160, 20, '1899ねん', null, null, 13)}${tg(267, 20, '1900ねんまでに', null, null, 11.5)}
    ${EN(53, 54, 'slide', 15)}${EN(160, 54, 'sliding board', 12)}${EN(267, 54, 'slide', 15)}
    ${tg(53, 196, 'なめらかな さか', null, null, 11.5)}${tg(160, 196, 'すべる いた', null, null, 12.5)}${tg(267, 196, 'すべりだい', null, null, 12.5)}
    ${C('こうえんの slide へ', WC, 19)}`);

  {
    const sg = (x, y, s) => `${ln(`M${x} ${y + 14}V186`, '#66757d', 6)}${ln(`M${x + 1.5} ${y + 14}V186`, '#4f5d66', 2.2)}<rect x="${x - 51}" y="${y - 18}" width="102" height="40" rx="7" fill="#236c4d"/><rect x="${x - 51}" y="${y - 20}" width="102" height="38" rx="7" fill="#2e8a63"/><rect x="${x - 46}" y="${y - 15}" width="92" height="28" rx="4" fill="${WHITE}"/><g class="lb">${T(x, y + 6, s, 19, INK, 'middle', 700)}</g>`;
    add('sld-wlook', '320 246', 'こうえんの かんばんや ほんで、「すべり台」「滑り台」「すべりだい」の どの かきかたか くらべる', `
      ${park(104)}${cloud(160, 26, 0.7)}${sl(112, 146, 0.4)}${sand(176)}
      ${sg(62, 70, 'すべり台')}${sg(258, 70, '滑り台')}
      ${shadow(70, 200, 20, 3)}${shadow(256, 200, 20, 3)}${kid(28, 167, 1.6, { ...SB, armN: [[1, -13], [8, -17], [13, -25]], head: -12 })}
      ${kid(292, 167, 1.6, { ...SA, flip: -1, armN: [[1, -13], [8, -17], [13, -25]], head: -12 })}
      ${book(160, 196, 56, 44, '#c9634e')}<g class="lb">${T(132, 176, 'すべり', 15, INK, 'middle', 700)}${T(190, 176, 'だい', 15, INK, 'middle', 700)}</g>
      ${tg(62, 32, 'かんばん', null, null, 13)}${tg(258, 32, 'かんばん', null, null, 13)}${tg(160, 138, 'ほん', null, null, 13)}
      ${C('どの かきかた？', WC, 19)}`);
  }

  // ===== すなば =====
  const DC = '#7a5a34';
  add('sbx-dic', '320 246', 'じしょの「すなば」は、こうえんや うんどうじょうで すなを いれた ところ。こどもの すなあそびや、はばとびの ちゃくちに つかう', `
    ${box(0, 0, 159, 208, '#dcebee')}${box(161, 0, 159, 208, '#cfe5ec')}${mt('M0 96Q70 82 159 92V208H0Z', HILL)}${mt('M0 124Q70 114 159 120V208H0Z', '#9abd8c')}${tree(24, 100, 1)}${tree(134, 98, 1.1)}
    ${clip('sbx-dic-a', 0, 0, 159, 208, sb(80, 176, 146, 50, undefined, heap(82, 166, 21) + kid(40, 138, 1.35, { ...SB, legN: [[1, 0], [10, 0], [9, 12]], legF: [[0, 0], [8, 2], [5, 14]], armN: [[2, -13], [10, -9], [18, -8]], happy: true }) + kid(122, 138, 1.35, { ...SA, flip: -1, legN: [[1, 0], [10, 0], [9, 12]], legF: [[0, 0], [8, 2], [5, 14]], armN: [[2, -13], [10, -9], [18, -8]] }) + pail(102, 172, 0.8, '#c9634e', '#a84c39')))}
    ${box(161, 92, 159, 116, '#9abd8c')}${mt('M161 92H320V100H161Z', '#7f9f73')}${mt('M161 138H320V186H161Z', '#c97a58')}${ln('M161 144H320M161 180H320', '#f0d8c8', 1.8)}${mt('M222 134H320V188H212Z', '#c9cfcd')}${mt('M227 138H320V182H218Z', '#b89a63')}${mt('M226.500 142H320V182H218Z', '#e3cd97')}${mt('M205 140H212L206 184H198Z', WHITE)}
    <ellipse cx="282" cy="168" rx="16" ry="4" fill="#b89a63" opacity=".6"/>${ln('M188 126Q222 40 280 122', RED, 2.6, ' stroke-dasharray="6 5"')}${av(272, 111, 282, 125, RED, 7)}
    ${rider(230, 92, 1.25, { ...SA, top: '#e8742f', rot: 14, happy: true, armN: [[1, -14], [9, -19], [15, -25]], armF: [[1, -14], [10, -15], [17, -20]], legN: [[1, 1], [11, -2], [20, 4]], legF: [[0, 0], [11, 0], [20, 7]], toe: -20 })}
    ${box(159, 0, 2, 208, WHITE)}
    ${tg(80, 20, 'すなあそび', null, null, 14)}${tg(241, 20, 'はばとびの ちゃくち', null, null, 12.5)}${tg(266, 196, 'すな', 266, 176, 13)}
    ${C('あそぶ すなばと とぶ すなば', DC, 17.5)}`);

  {
    const k = 110 / 54384, col = (x, v, s, c, d, i, a) => { const h = n1(v * k), y = n1(200 - h); return `${box(x - 46, y, 92, h, c)}${box(x + 34, y, 12, h, d)}${box(x - 46, y, 92, 4, WHITE).replace('/>', ' opacity=".4"/>')}<g transform="translate(${x} ${y})">${a}</g><circle cx="${x - 3}" cy="${n1(y + 24)}" r="13" fill="${WHITE}"/><g class="lb">${T(x - 3, n1(y + 29.500), i, 16, INK, 'middle', 700)}${T(x - 5, 164, s, 13.5, WHITE, 'middle', 700)}${T(x - 5, 188, v, 20, WHITE, 'middle', 700)}</g>`; };
    add('sbx-count', '320 246', 'まちの こうえんの ゆうぐで 3ばんめに おおいのが すなば。49595（2019ねんど）', `
      ${park(116)}${cloud(276, 48, 0.6)}${box(0, 200, 320, 8, '#7f9f73')}
      ${col(56, 54384, 'ブランコ', '#6a98bd', '#4f7fa8', 1, swg(0, 0, 0.6))}
      ${col(160, 50992, 'すべりだい', '#c9634e', '#a84c39', 2, sl(-42, 0, 0.33, { nosh: 1 }))}
      ${col(264, 49595, 'すなば', '#a97c3f', '#8a6330', 3, sb(0, -6, 88, 30, undefined, heap(-4, -12, 14) + pail(24, -9, 0.7, '#c9634e', '#a84c39')))}
      ${`<rect x="215" y="${n1(197 - 49595 * k)}" width="98" height="${n1(49595 * k + 5)}" rx="4" fill="none" stroke="#f2cf6b" stroke-width="4"/>`}
      ${tg(160, 17, 'まちの こうえんの ゆうぐ（2019ねんど）', null, null, 12)}
      ${C('すなばは 3ばんめに おおい', DC, 18)}`);
  }

  add('sbx-three', '320 246', 'すべりだい・ブランコ・すなばの 3つは、むかし ほじょきんが でた ことも あって、こうえんに よく おかれた', `
    ${park(92, '#ece3cb')}${cloud(130, 52, 0.6)}${tree(14, 104, 1.3)}${tree(196, 98, 1.1)}${tree(308, 100, 1.4)}${mt('M0 150Q90 138 170 146T320 142V208H0Z', '#d9c08f')}
    ${sl(8, 156, 0.58, { k: on(0.3, 1.35, { ...SA, happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] }) })}
    ${swg(252, 148, 0.92, { p: { top: '#e58f86', bottom: '#4f6f8c', hair: '#6b4a35', long: true } })}
    ${shadow(200, 201, 78, 4)}${sb(200, 194, 150, 38, undefined, heap(210, 184, 18) + kid(172, 162, 1.15, { ...SB, long: false, legN: [[1, 0], [10, 0], [9, 12]], legF: [[0, 0], [8, 2], [5, 14]], armN: [[2, -13], [11, -10], [20, -8]], happy: true }) + pail(243, 189, 0.8, '#c9634e', '#a84c39'))}
    ${tg(48, 176, 'すべりだい', 104, 123, 13)}${tg(252, 50, 'ブランコ', null, null, 13)}${tg(64, 198, 'すなば', 140, 188, 13)}
    ${tg(160, 18, 'こうえんの「さんしゅの じんぎ」', null, null, 13.5)}
    ${C('むかしから こうえんに ある 3つ', DC, 17)}`);
})();
