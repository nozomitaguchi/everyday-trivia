// 場面の図：まちなか その56（じはんきの しょうエネ・じゅうしょの シール・さいがい・れきし）。部品は figures-zz-0kit.js、じはんきの 見た目は その54・55 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, arrow, bg, tree, next, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', RED = '#d9503f', TIP = '#e8742f', SK = '#f3cfae', PT = '#4f6f8c', SKY = '#cfe5ec', VB = '#2f5f58', CB = '#5a4a6b', HC = '#8a4a38', hatOf = () => '';
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  const can = (x, y, c, d, i) => i % 3 === 1 ? `<path d="M${x - 6} ${y}V${y - 15}L${x - 3} ${y - 21}V${y - 24}H${x + 3}V${y - 21}L${x + 6} ${y - 15}V${y}Z" fill="${c}"/><path d="M${x - 6} ${y - 12}H${x + 6}V${y - 4}H${x - 6}Z" fill="${WHITE}" opacity=".8"/>` : `<rect x="${x - 7}" y="${y - 21}" width="14" height="21" rx="2.500" fill="${c}"/><path d="M${x + 2.5} ${y - 21}H${x + 5}Q${x + 7} ${y - 21} ${x + 7} ${y - 19}V${y - 2}Q${x + 7} ${y} ${x + 5} ${y}H${x + 2.5}Z" fill="${d}"/><rect x="${x - 6}" y="${y - 23}" width="12" height="3" rx="1.500" fill="#dfe6e8"/><circle cx="${x - 1}" cy="${y - 10}" r="3.500" fill="${WHITE}" opacity=".8"/>`;
  const CS = [['#c9634e', '#a84c39'], ['#e09d62', '#c97f3e'], ['#5f9f7f', '#46806a'], ['#9a86bd', '#7b68a0'], ['#6a98bd', '#4f7fa8'], ['#e5b844', '#c4972c'], ['#a97b55', '#875d3c'], ['#e3aab2', '#c98690']];
  const machine = (x, y, s, hot = i => i > 5, back = '') => { const cx = i => 21 + (i % 4) * 26.5, cy = i => (i < 4 ? 52 : 96), c = '#f3f1ea', hi = '#5fae8c', side = '#b9c2c2'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M120 4L133 11V213L120 220Z" fill="${side}"/><rect width="122" height="220" rx="5" fill="${c}"/><path d="M5 0H117Q122 0 122 5V12H0V5Q0 0 5 0Z" fill="${hi}"/><rect x="5" y="18" width="112" height="96" rx="3" fill="#4a565d"/><rect x="8" y="21" width="106" height="90" rx="2" fill="#e9f5f7"/>${back}<path d="M8 52H114V67H8ZM8 96H114V111H8Z" fill="#c3d2d8"/>${CS.map(([a, b], i) => can(cx(i), cy(i), a, b, i) + `<rect x="${cx(i) - 11}" y="${cy(i) + 4}" width="22" height="9" rx="2.500" fill="${hot(i) ? '#c9634e' : '#4f7fa8'}"/>`).join('')}<rect x="8" y="122" width="60" height="44" rx="3" fill="#8fc0dc"/><path d="M8 154Q24 142 40 152T68 148V163Q68 166 65 166H11Q8 166 8 163Z" fill="#6a98bd"/><rect x="76" y="122" width="38" height="46" rx="4" fill="#dfe4e4"/><circle cx="86" cy="134" r="6" fill="#a3aeb1"/><path d="M86 130V138" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><rect x="97" y="130" width="12" height="4" rx="1" fill="${INK}"/><rect x="82" y="152" width="26" height="5" rx="1.500" fill="${INK}"/><rect x="8" y="176" width="74" height="30" rx="4" fill="#4a565d"/><rect x="12" y="180" width="66" height="22" rx="2" fill="#2f3a40"/><path d="M12 180H78V188H12Z" fill="#8fa3ad" opacity=".75"/><rect x="90" y="180" width="24" height="22" rx="4" fill="#4a565d"/><path d="M93 185H111V195Q111 199 102 199T93 195Z" fill="#2f3a40"/><path d="M0 211H122V215Q122 220 117 220H5Q0 220 0 215Z" fill="${side}"/></g>`; };
  const lie = (x, y, w, h, [c, d], bot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x + 1} ${y + h * 0.66}H${x + w - 1}V${y + h - 2}Q${x + w - 1} ${y + h} ${x + w - 3} ${y + h}H${x + 3}Q${x + 1} ${y + h} ${x + 1} ${y + h - 2}Z" fill="${d}"/><path d="M${x + 4} ${y + 3}H${x + w - 4}" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><rect x="${x - 1}" y="${y + 1.5}" width="3" height="${h - 3}" rx="1.500" fill="#dfe6e8"/><rect x="${x + w - 2}" y="${y + 1.5}" width="3" height="${h - 3}" rx="1.500" fill="#dfe6e8"/>`;
  const COLD = '#6a98bd', HOT = '#c9634e', PUR = '#7d6bb8', DK = '#5d6c75', DK2 = '#4a565d', DK3 = '#2f3a40', STL = '#c3cbcd';
  const S = ['#c9cfcf', '#eef1f0', '#98a3a4', '#6f7a7a'], G = ['#dcb95a', '#f6e3a0', '#a98634', '#80631f'], CU = ['#c08552', '#e8b98a', '#8a5a34', '#6f4526'];
  // こうか。t は すうじ、o.in は うちがわの いろ、o.gz は ふちの ギザ
  const coin = (x, y, r, [c, l, d, k] = S, t = '', o = {}) => `<circle cx="${n1(x + r * 0.07)}" cy="${n1(y + r * 0.1)}" r="${r}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${o.gz ? `<circle cx="${x}" cy="${y}" r="${n1(r * 0.95)}" fill="none" stroke="${d}" stroke-width="${n1(r * 0.1)}" stroke-dasharray="${n1(r * 0.05)} ${n1(r * 0.05)}"/>` : ''}<circle cx="${x}" cy="${y}" r="${n1(r * 0.8)}" fill="none" stroke="${d}" stroke-width="${n1(Math.max(1, r * 0.04))}"/>${o.in ? `<circle cx="${x}" cy="${y}" r="${n1(r * 0.66)}" fill="${o.in}"/>` : ''}<path d="M${n1(x - r * 0.8)} ${n1(y - r * 0.33)}A${n1(r * 0.87)} ${n1(r * 0.87)} 0 0 1 ${n1(x + r * 0.17)} ${n1(y - r * 0.85)}" stroke="${l}" stroke-width="${n1(r * 0.09)}" fill="none" stroke-linecap="round"/>${t ? T(x, n1(y + (o.z || r * 0.62) * 0.36 + (o.dy || 0)), t, n1(o.z || r * 0.62), o.in ? S[3] : k, 'middle', 700) : ''}`;
  const flake = (x, y, r, c = WHITE, w = 2.4) => `<path d="${rep(3, i => { const a = i * Math.PI / 3 + Math.PI / 2, u = r * Math.cos(a), v = r * Math.sin(a); return `M${n1(x - u)} ${n1(y - v)}L${n1(x + u)} ${n1(y + v)}`; })}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const heat = (x, y, n = 3, h = 24, c = HOT, g = 11, w = 3.4) => `<path d="${rep(n, i => `M${x + (i - (n - 1) / 2) * g} ${y}q${n1(-h * 0.22)} ${n1(-h / 4)} 0 ${n1(-h / 2)}t0 ${n1(-h / 2)}`)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  // みぎを さす て。ゆびさきが (x, y)
  const hand = (x, y, s = 1, cuff = '#e5b844', f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) translate(-88 -64)"><path d="M-14 77L58 58Q74 56 88 62Q92 68 84 70L70 70Q78 78 70 82Q50 92 30 94L-14 107Z" fill="${SK}"/><path d="M-44 84L14 69V99L-44 116Z" fill="${cuff}"/><path d="M52 72L72 70" stroke="#dba680" stroke-width="2" stroke-linecap="round"/></g>`;
  const wall = (y = 172, top = 34) => `${bg(246, SKY)}${box(0, top, 320, y - top, '#efe0c8')}<path d="M0 ${top + 30}H320M0 ${top + 60}H320M0 ${top + 90}H320M0 ${top + 120}H320M40 ${top}v30M250 ${top}v30M14 ${top + 30}v30M290 ${top + 30}v30M46 ${top + 60}v30M264 ${top + 60}v30M20 ${top + 90}v30M300 ${top + 90}v30" stroke="#e2cfb1" stroke-width="2.500"/>${box(0, top - 4, 320, 6, '#c9a27c')}${box(0, y, 320, 208 - y, '#c9bca2')}${box(0, y, 320, 4, '#ab9d82')}`;
  const AC = '#3a5a80', HI = '#6b5038';
  const C = (s, c, z = 17) => cap(246, 208, s, c, z);
  const dash = (d, c = TIP, w = 2.4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 5" fill="none"/>`;
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const halves = (a, b, art) => `${box(0, 0, 159, 208, a)}${box(161, 0, 159, 208, b)}${art}${box(159, 0, 2, 208, WHITE)}`;
  const bolt = (x, y, s = 1, c = '#fbe08a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -14L-8 3H-1L-4 14L8 -4H1Z" fill="${c}"/>`;
  // じゅうしょの ステッカー、でんちゅう・しんごうの ふだ
  const seal = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${n1(w * 0.05)}" fill="${WHITE}"/><path d="M${x} ${n1(y + h * 0.32)}V${y}H${x + w}V${n1(y + h * 0.32)}Z" fill="${RED}"/>${ln(`M${n1(x + w * 0.15)} ${n1(y + h * 0.54)}H${n1(x + w * 0.85)}M${n1(x + w * 0.15)} ${n1(y + h * 0.78)}H${n1(x + w * 0.62)}`, INK, n1(h * 0.09))}`;
  const pole = (x, y0, y1, w = 12) => box(x - w / 2, y0, w, y1 - y0, '#b9b4a8') + box(x - w / 2, y0, w * 0.3, y1 - y0, '#d3cec2') + box(x + w * 0.2, y0, w * 0.3, y1 - y0, '#989385');
  const plate = (x, y, w, h, c = '#4f7fa8') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="1.500" fill="${WHITE}"/><path d="M${x - w / 2} ${y - h / 2}h${w}v${n1(h * 0.3)}h${-w}z" fill="${c}"/>${ln(`M${n1(x - w * 0.3)} ${n1(y + h * 0.05)}h${n1(w * 0.6)}M${n1(x - w * 0.3)} ${n1(y + h * 0.3)}h${n1(w * 0.4)}`, INK, n1(Math.max(1.2, h * 0.1)))}`;
  const signal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-29" y="-10" width="58" height="20" rx="9" fill="#5d6c75"/><path d="M-29 -2V-1Q-29 -10 -20 -10H20Q29 -10 29 -1V-2Q27 -7 20 -7H-20Q-27 -7 -29 -2Z" fill="#7f8f97"/><circle cx="-18" r="6.500" fill="#4fb08a"/><circle r="6.500" fill="#8f7a3a"/><circle cx="18" r="6.500" fill="#8a4a40"/></g>`;
  // ちいさい じはんき（50 × 90）
  const mm = (x, y, s, o = {}) => { const { c = '#f3f1ea', hi = '#5fae8c', side = '#b9c2c2', hot = i => i > 2, bot = '#4a565d' } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M49 2L55 5V87L49 90Z" fill="${side}"/><rect width="50" height="90" rx="2.500" fill="${c}"/><path d="M2 0H48L50 2V6H0V2Z" fill="${hi}"/>${box(4, 10, 42, 38, '#e9f5f7')}${rep(6, i => box(8 + i % 3 * 13, 13 + (i > 2 ? 18 : 0), 8, 10, CS[i][0]) + box(7 + i % 3 * 13, 25 + (i > 2 ? 18 : 0), 10, 3.5, hot(i) ? HOT : '#4f7fa8'))}${box(4, 53, 24, 16, '#8fc0dc')}${box(33, 53, 13, 16, '#c3cbcd')}${box(36, 57, 7, 2.5, INK)}${box(4, 74, 30, 9, bot)}</g>`; };
  // ぼうし
  const COPH = '<path d="M-8.500 -29Q-10 -38 1 -38Q12 -38 10.500 -31L15 -28.500H-8.500Z" fill="#2f4560"/><path d="M-8.300 -31.500H10.500V-29H-8.300Z" fill="#1f2f44"/><circle cx="6" cy="-34" r="1.700" fill="#e5b844"/>';
  const TOPH = '<path d="M-5 -31L-6 -46H9L8 -31L14 -30V-28.500H-10V-30Z" fill="#3a3833"/><path d="M-5.200 -34H8.200V-31H-5Z" fill="#6b625a"/>';
  const LADY = '<path d="M-9 -31Q-4 -41 6 -37L9 -32L15 -30Q2 -28 -12 -29Z" fill="#7b4a5e"/><circle cx="-3" cy="-35" r="3" fill="#e3aab2"/>';
  const ZOOM = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${WHITE}"/><path d="M${x} ${y + 21}V${y + 5}Q${x} ${y} ${x + 5} ${y}H${x + w - 5}Q${x + w} ${y} ${x + w} ${y + 5}V${y + 21}Z" fill="${RED}"/>`;

  // ===== しょうエネ =====
  add('vnd-h-vacuum', '320 246', 'しんくうだんねつざい。ガラスの ほそい いとの わたを、くうきを ぬいた ふくろに いれて、きんぞくの フィルムで つつむ', `
    ${bg(246, '#f4dcae')}${sun(34, 36, 16)}${box(0, 172, 320, 36, '#c9bca2')}${box(192, 0, 128, 208, '#d3e9f2')}${box(192, 184, 128, 24, '#a9c6d6')}
    ${box(100, 0, 10, 208, '#5fae8c')}${box(100, 0, 3, 208, '#8fcab0')}${box(110, 0, 90, 208, '#e6eaea')}${box(200, 0, 8, 208, '#c3cbcd')}
    <path d="M124 14H186L192 22V168L186 174H124L118 168V22Z" fill="#9aa8ae"/><path d="M124 14H130V174H124L118 168V22Z" fill="#dfe6e8"/><path d="M184 14H186L192 22V168L186 174H184Z" fill="#6f7f87"/>
    <rect x="130" y="26" width="50" height="140" rx="7" fill="#f7efd8"/>${rep(3, i => ln(`M${141 + i * 14} 32${rep(9, j => `q${j % 2 ? -13 : 13} 4 0 14`)}`, i % 2 ? '#d9c79c' : '#c9b27c', 1.8))}${rep(3, i => ln(`M${136 + i * 15} 38${rep(8, j => `q${j % 2 ? 9 : -5} 6 0 15`)}`, '#fff', 2))}
    ${ln('M28 92H78Q94 92 84 108L70 122', HOT, 8)}<path d="M60 132L64 113L78 125Z" fill="${HOT}"/>
    ${box(208, 118, 112, 6, '#a3b8c2')}${can(240, 118, COLD, '#4f7fa8', 0)}${can(262, 118, COLD, '#4f7fa8', 1)}${can(284, 118, COLD, '#4f7fa8', 0)}${flake(238, 76, 9, '#3f78ab', 3)}${flake(284, 70, 7, '#3f78ab', 2.6)}
    ${tg(48, 74, 'ねつ', null, null, 14, RED)}${tg(252, 28, 'きんぞくの フィルム', 188, 40, 12.5)}
    ${tg(256, 150, 'ガラスの わた', 165, 142, 13)}${tg(48, 158, 'くうき なし', 146, 158, 13)}
    ${box(0, 180, 320, 28, '#3f6a72')}<g class="lb">${T(160, 199, 'くうき なし ＝ ねつが つたわりにくい', 14.5, WHITE, 'middle', 700)}</g>
    ${C('ねつを とおさない かべ', HC, 18)}`);

  {
    const b = (x, h, c) => { const y = n1(178 - h); return box(x, y, 58, h, c[0]) + box(x, y, 10, h, c[1]) + box(x + 46, y, 12, h, c[2]) + box(x, y, 58, 5, c[1]); };
    add('vnd-h-energy', '320 246', 'じはんき 1だいが 1ねんに つかう でんきは、2014ねんには 2005ねんより 52.5パーセント すくなく なった', `
      ${bg(246, SKY)}<path d="M0 100Q80 78 160 98T320 88V180H0Z" fill="#b9d6c6"/>${box(0, 178, 320, 30, '#c9bca2')}${box(0, 178, 320, 3, '#ab9d82')}
      ${mm(8, 96, 0.92, { c: '#dfe4e4', hi: '#74848c' })}${mm(263, 96, 0.92)}
      ${b(66, 130, ['#8b9aa0', '#a9b6ba', '#74848c'])}${b(196, 61.8, ['#5fae8c', '#8fcab0', '#46806a'])}
      <path d="M197 115V49H253V115" stroke="#46806a" stroke-width="2" stroke-dasharray="5 4" fill="${WHITE}" fill-opacity=".35"/>
      ${bolt(95, 82, 1.5)}${bolt(95, 146, 1.5)}${bolt(225, 148, 1.5)}${av(225, 54, 225, 108, RED, 10)}
      ${dash('M66 113H262', INK, 1.8)}${tg(160, 113, 'はんぶん', null, null, 13)}
      ${tg(95, 28, '1ねんの でんき', null, null, 13)}${tg(236, 28, '52.5パーセント へった', null, null, 12.5, RED)}
      ${tg(95, 194, '2005ねん', null, null, 14)}${tg(225, 194, '2014ねん', null, null, 14)}
      ${C('1だいの でんきは はんぶんより すくなく', HC, 15.5)}`);
  }

  add('vnd-h-ac', '320 246', 'エアコンの だんぼうは そとの ねつを へやへ はこぶ。じはんきは つめたい のみものから とった ねつを あたたかい のみものへ はこぶ。どちらも ねつを はこぶ きかい', `
    ${halves('#f3e0c8', '#dcebee', '')}${box(0, 0, 58, 208, '#b5c9d9')}<path d="M0 184Q30 176 58 182V208H0Z" fill="#eef4f6"/><path d="${[[10, 52], [46, 40], [12, 104], [46, 118], [8, 140]].map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${box(58, 0, 9, 208, '#d9c2a2')}${box(58, 0, 3, 208, '#efe0c8')}${box(67, 186, 92, 22, '#c9a27c')}
    ${ln('M30 146V74H92', '#8fa3ad', 9)}
    <rect x="6" y="144" width="48" height="38" rx="3" fill="#dfe4e4"/>${box(6, 176, 48, 6, '#a3aeb1')}<circle cx="24" cy="161" r="13" fill="#8a9a9f"/><path d="M24 161L24 150M24 161L33 167M24 161L15 167" stroke="#dfe4e4" stroke-width="4" stroke-linecap="round"/>${box(42, 150, 9, 3, '#a3aeb1')}${box(42, 156, 9, 3, '#a3aeb1')}
    <path d="M88 54H148Q153 54 153 59V72Q153 82 143 82H92Q84 82 84 74V58Q84 54 88 54Z" fill="${WHITE}"/><path d="M88 74H150L145 82H92Q88 82 88 74Z" fill="#b9c2c2"/>
    ${av(30, 134, 30, 90, TIP, 8)}${av(46, 74, 78, 74, TIP, 8)}${heat(118, 116, 3, 22, HOT, 15, 3.6)}
    ${stand([122, 202], 1.35, { ...KID, happy: true })}
    ${shadow(242, 200, 74, 4)}<path d="M304 40L312 45V194L304 200Z" fill="#46806a"/><rect x="172" y="40" width="134" height="160" rx="5" fill="#5fae8c"/>${box(180, 50, 56, 134, '#cfe5f0')}${box(242, 50, 56, 134, '#f6d3c4')}
    ${[92, 172].map((y, j) => box(180, y, 56, 5, '#a9c6d6') + box(242, y, 56, 5, '#dfb09c') + [0, 1].map(i => can(196 + i * 24, y, COLD, '#4f7fa8', i + j) + can(258 + i * 24, y, HOT, '#a84c39', i + j)).join('')).join('')}
    ${av(204, 122, 272, 122, TIP, 11)}
    ${tg(94, 20, 'エアコン', null, null, 14.5)}${tg(240, 20, 'じはんき', null, null, 14.5)}${tg(28, 28, 'そと', null, null, 13)}${tg(92, 194, 'へや', null, null, 12.5)}${tg(239, 102, 'ねつ', null, null, 13, RED)}
    ${C('どちらも ねつを はこぶ', HC, 18)}`);

  {
    const sf = (x, y) => `${ln(`M${x} ${y}V204`, '#5f9f7f', 4)}<path d="M${x} ${y + 34}q14 -10 15 -1q-6 8 -15 1" fill="#5f9f7f"/><g transform="translate(${x} ${y})">${rep(8, i => `<ellipse cy="-9" rx="4" ry="6.500" transform="rotate(${i * 45})" fill="#e5b844"/>`)}<circle r="6.500" fill="#8a6449"/></g>`;
    add('vnd-h-look', '320 246', 'なつの じはんきと ふゆの じはんきで、あたたかい みほん（あかい ふだ）の かずを くらべる', `
      ${halves('#bfe0ee', '#b5c9d9', '')}<path d="M0 132Q70 112 159 130V208H0Z" fill="#9cc98f"/>${box(0, 186, 159, 22, '#c9bca2')}<path d="M161 130Q240 112 320 128V208H161Z" fill="#e6eff4"/>${box(161, 188, 159, 20, '#f4f8fa')}
      ${sun(140, 26, 12)}${sf(142, 120)}
      ${shadow(72, 201, 60, 4)}${machine(12, 32, 0.77, () => false)}${shadow(236, 201, 60, 4)}${machine(174, 32, 0.77, i => i > 2)}<path d="M171 36Q170 26 182 28Q206 23 226 27T266 26Q280 27 279 37Q262 33 246 37T200 36Z" fill="#fff"/>
      <path d="${[[166, 60], [300, 48], [288, 84], [310, 104], [292, 126], [304, 20], [168, 118]].map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/>
      ${stand([300, 202], 1.15, { ...KID, flip: -1, coat: '#c9634e', top: '#c9634e', happy: true, armN: POINT })}
      ${tg(62, 17, 'なつ', null, null, 15)}${tg(230, 14, 'ふゆ', null, null, 15)}
      ${tg(80, 138, 'あかい ふだ 0こ', null, null, 12.5)}${tg(226, 138, 'あかい ふだ 5こ', null, null, 12.5, RED)}
      ${C('あかい ふだの かずを くらべる', HC)}`);
  }

  // ===== じゅうしょの ステッカー =====
  add('vnd-a-sticker', '320 246', 'でんわで 110ばんを する ときに、ちかくの じはんきの ステッカーの じゅうしょを よんで つたえる', `
    ${wall(172, 40)}${shadow(256, 201, 62, 5)}${machine(200, 12, 0.86)}${seal(209, 122, 46, 28)}
    <path d="M186 108L209 122V150L186 172Z" fill="${WHITE}" opacity=".6"/>${ZOOM(96, 104, 92, 70)}<g class="lb">${T(142, 120, 'じゅうしょ', 13, '#fff', 'middle', 700)}${T(142, 144, '〇〇ちょう', 14, INK, 'middle', 700)}${T(142, 164, '1-2-3', 15, INK, 'middle', 700)}</g>
    ${shadow(48, 204, 28, 4)}${stand([46, 203], 2.15, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -12], [9, -10], [7, -20]], ex: '<rect x="4" y="-29" width="4.500" height="11" rx="1.200" transform="rotate(12 6 -23)" fill="#3a3833"/>' })}
    <path d="M18 10H178Q190 10 190 22V32Q190 44 178 44H92L74 58L74 44H18Q6 44 6 32V22Q6 10 18 10Z" fill="${WHITE}"/><g class="lb">${T(98, 33, 'ここの じゅうしょは…', 15.5, INK, 'middle', 700)}</g>
    ${tg(124, 80, '110ばんの でんわ', 62, 113, 12.5).replace('M124 80', 'M84 84')}
    ${C('ステッカーで ばしょを つたえる', AC)}`);

  add('vnd-a-start', '320 246', 'しょうぼうちょうが じはんきの メーカーに たのんだ ことから、じゅうしょの ステッカーが はじまった', `
    ${bg(246, SKY)}${cloud(160, 34, 0.9)}${box(0, 176, 320, 32, '#c9bca2')}${box(0, 176, 320, 3, '#ab9d82')}
    ${box(8, 52, 92, 124, '#ead9b4')}${box(86, 52, 14, 124, '#cdb98f')}${box(4, 44, 100, 10, '#c9634e')}${rep(2, j => rep(3, i => box(16 + i * 24, 64 + j * 26, 15, 16, '#8fb7cc') + box(16 + i * 24, 64 + j * 26, 15, 4, '#cfe5ec')))}${box(16, 122, 60, 54, '#a84c39')}${box(20, 126, 52, 50, '#c9634e')}<path d="M20 138H72M20 150H72M20 162H72" stroke="#a84c39" stroke-width="2"/>
    <path d="M206 176V92L236 74V92L266 74V92L296 74V92L316 80V176Z" fill="#c3cbcd"/><path d="M206 92L236 74V92L266 74V92L296 74V92L316 80V100H206Z" fill="#8a9a9f"/>${box(298, 48, 11, 40, '#a3aeb1')}${box(298, 48, 11, 6, RED)}${rep(3, i => box(214 + i * 18, 108, 12, 12, '#8fb7cc'))}
    ${shadow(290, 201, 28, 4)}${mm(264, 114, 0.97)}${seal(268, 164, 24, 17)}
    ${shadow(104, 203, 20, 3)}${stand([102, 202], 1.7, { top: '#3f5f86', bottom: '#2f4560', hair: '#3f3a36', armN: [[1, -13], [9, -12], [16, -13]], ex: COPH })}
    <path d="M128 142l22 -5l4 26l-22 5z" fill="${WHITE}"/><path d="M133 148l14 -3M134 154l14 -3M135 160l9 -2" stroke="#a3aeb1" stroke-width="1.800"/>
    ${shadow(216, 203, 20, 3)}${stand([218, 202], 1.7, { top: '#5f9f7f', bottom: '#46806a', long: true, flip: -1, happy: true, armN: [[1, -13], [9, -10], [16, -12]] })}
    <path d="M118 66H196Q208 66 208 78V86Q208 98 196 98H130L118 108L118 98Q108 96 108 86V78Q108 66 118 66Z" fill="${WHITE}"/><g class="lb">${T(158, 88, 'おねがい', 16, INK, 'middle', 700)}</g>${av(146, 118, 184, 118, TIP, 8)}
    ${tg(64, 26, 'しょうぼうちょう', null, null, 13.5)}${tg(252, 26, 'メーカー', null, null, 13.5)}${tg(248, 80, 'ステッカー', 276, 172, 12)}
    ${C('たのみから はじまった', AC, 18)}`);

  {
    // 1メートル = 36
    const G0 = 190, k = 36, h3 = G0 - 3 * k, h15 = G0 - 1.5 * k, rul = (x, y) => ln(`M${x} ${y}V${G0}M${x - 5} ${y}h10M${x - 5} ${G0}h10`, RED, 2.6);
    add('vnd-a-three', '320 246', 'ばしょの めじるしは 3つ。じはんきの じゅうしょの ステッカー、でんちゅうの ばんごうふだ（やく 3メートル）、しんごうきの ばんごう（やく 1.5メートル）', `
      ${bg(246, SKY)}${box(0, 96, 320, 90, '#e6dcc4')}${box(0, 92, 320, 6, '#b58d66')}<path d="M0 128H320M0 158H320" stroke="#d6c9ab" stroke-width="2"/>${box(0, 182, 320, 40, '#c9bca2')}${box(0, 182, 320, 3, '#ab9d82')}
      ${shadow(32, 191, 34, 3)}${mm(10, 124, 0.735)}${seal(13, 161.5, 18, 14)}${stand([72, 194], 0.95, { ...KID, flip: -1, happy: true, armN: [[1, -13], [8, -12], [14, -13]] })}
      <path d="M0 20Q60 30 114 13Q220 34 320 10" stroke="#5d6c75" stroke-width="1.600" fill="none"/>${pole(114, 6, G0, 12)}${box(92, 12, 44, 5, '#8a9a9f')}${plate(114, h3, 20, 24)}
      ${pole(214, 14, G0, 8)}${box(186, 25, 28, 4, '#989385')}${signal(190, 28, 1.05)}${plate(214, h15, 20, 14, '#5f9f7f')}
      ${rul(136, h3)}${rul(232, h15)}
      ${tg(42, 88, 'ステッカー', 22, 165, 12.5)}${tg(54, 52, 'ばんごうふだ', 108, 80, 12.5)}${tg(178, 104, 'ばんごう', 210, 134, 12.5)}
      <g class="lb">${T(143, 146, 'やく', 13, RED, 'start', 700)}${T(143, 163, '3メートル', 13, RED, 'start', 700)}${T(239, 156, 'やく', 13, RED, 'start', 700)}${T(239, 173, '1.5メートル', 13, RED, 'start', 700)}</g>
      ${tg(38, 201, 'じはんき', null, null, 12.5)}${tg(116, 201, 'でんちゅう', null, null, 12.5)}${tg(214, 201, 'しんごうき', null, null, 12.5)}
      ${cap(250, 214, 'ばしょの めじるしは 3つ', AC, 18)}`.replace('<rect width="320" height="246"', '<rect width="320" height="250"'));
  }

  {
    const map = (w, h) => `${box(0, 0, w, h, '#dfe8d4')}<path d="M0 ${n1(h * 0.34)}L${w} ${n1(h * 0.22)}M0 ${n1(h * 0.78)}L${w} ${n1(h * 0.66)}M${n1(w * 0.3)} 0L${n1(w * 0.42)} ${h}M${n1(w * 0.78)} 0L${n1(w * 0.86)} ${h}" stroke="#fff" stroke-width="${n1(w * 0.09)}"/><circle cx="${n1(w * 0.52)}" cy="${n1(h * 0.55)}" r="${n1(w * 0.3)}" fill="#6a98bd" opacity=".4"/><path transform="translate(${n1(w * 0.52)} ${n1(h * 0.55)}) scale(${n1(w / 60)})" d="M0 0C-3 -6 -8 -9 -8 -14A8 8 0 0 1 8 -14C8 -9 3 -6 0 0Z" fill="${RED}"/><circle cx="${n1(w * 0.52)}" cy="${n1(h * 0.55 - 14 * n1(w / 60))}" r="${n1(w * 0.05)}" fill="#fff"/>`;
    add('vnd-a-phone', '320 246', 'けいたいでんわから 110ばんを すると、だいたいの ばしょも けいさつに じどうで しらされる', `
      ${halves('#bcd8c6', '#e3e6e0', '')}<path d="M0 60Q50 40 90 58T159 50V208H0Z" fill="#a5c9b2"/>${box(161, 176, 159, 32, '#b9bfbd')}
      <path d="M0 208V176Q22 158 30 130L60 152L54 208Z" fill="${SK}"/><rect x="31" y="17" width="88" height="172" rx="12" fill="#1f282c" opacity=".2"/><rect x="28" y="12" width="88" height="172" rx="12" fill="${DK3}"/><rect x="34" y="22" width="76" height="150" rx="5" fill="${WHITE}"/>
      ${box(34, 26, 76, 36, '#4f9a6b')}<g class="lb">${T(72, 52, '110', 24, '#fff', 'middle', 700)}</g><g transform="translate(34 62)">${map(76, 106)}</g>
      <path d="M112 118q14 -4 13 8q0 9 -13 8M112 140q13 -3 12 8q0 9 -12 8" fill="${SK}"/>
      ${ln('M134 78q10 20 0 40M146 66q17 32 0 64', PUR, 4.5)}${av(160, 86, 200, 86, PUR, 9)}
      <rect x="206" y="54" width="104" height="74" rx="5" fill="${DK2}"/><g transform="translate(212 60)">${map(92, 62)}</g>${box(252, 128, 12, 32, DK2)}
      ${stand([186, 203], 1.7, { top: '#5b87ad', bottom: '#2f4560', hair: '#3f3a36', ex: COPH, armN: [[1, -12], [8, -8], [14, -9]] })}
      ${box(168, 156, 152, 9, '#a97b55')}${box(168, 165, 152, 43, '#8a6446')}${box(168, 156, 152, 3, '#c79a72')}
      ${tg(240, 30, 'けいさつ', null, null, 15)}${tg(72, 196, 'でんわを した ばしょ', null, null, 12)}
      ${C('だいたいの ばしょも つたわる', AC)}`);
  }

  {
    const hs = (x, y, c, d) => `<path d="M${x} ${y}h34v22h-34z" fill="#efe0c8"/><path d="M${x + 34} ${y}l8 -5v20l-8 7z" fill="#cdb98f"/><path d="M${x - 4} ${y + 1}L${x + 6} ${y - 15}H${x + 40}L${x + 38} ${y + 1}Z" fill="${c}"/><path d="M${x + 38} ${y + 1}L${x + 40} ${y - 15}L${x + 47} ${y - 3}Z" fill="${d}"/>${box(x + 6, y + 7, 8, 8, '#8fb7cc')}${box(x + 20, y + 7, 8, 15, '#8a6449')}`;
    const pn = (x, y) => `<path transform="translate(${x} ${y})" d="M0 0C-3 -6 -8 -8 -8 -13A8 8 0 0 1 8 -13C8 -8 3 -6 0 0Z" fill="${RED}"/><circle cx="${x}" cy="${y - 13}" r="3.200" fill="#fff"/>`;
    const po = (x, y) => shadow(x + 5, y, 10, 2) + pole(x, y - 52, y, 6) + box(x - 11, y - 48, 22, 3, '#8a9a9f') + plate(x, y - 30, 13, 16);
    add('vnd-a-landmark', '320 246', 'まちじゅうに あって うごかない じはんき、でんちゅう、しんごうきに じゅうしょや ばんごうが ついて いて、めじるしに なる', `
      ${bg(246, '#b5d2ac')}<path d="M0 96L320 84V122L0 136Z" fill="#a9b0b0"/><path d="M128 0H164L190 208H142Z" fill="#a9b0b0"/><path d="M0 116L130 110.500M184 108L320 103" stroke="#fff" stroke-width="2.500" stroke-dasharray="10 8"/><path d="M147 0L152 78M160 142L166 208" stroke="#fff" stroke-width="2.500" stroke-dasharray="10 8"/><path d="M0 92L132 87L128 0H122L125 82L0 87ZM0 140L134 134L140 208H134L129 139L0 145ZM169 86L320 80V75L175 81L166 0H161ZM174 132L320 126V131L180 137L192 208H186Z" fill="#dcd6c6"/>
      ${hs(16, 34, '#c9634e', '#a84c39')}${hs(254, 34, '#6a98bd', '#4f7fa8')}${hs(20, 172, '#7d8a6a', '#626e52')}${hs(262, 168, '#c97f3e', '#a5652c')}
      ${tree(8, 78, 0.6)}${tree(310, 74, 0.6)}${tree(250, 204, 0.5)}
      ${shadow(101, 82, 18, 3)}${mm(82, 32, 0.55)}${seal(84.500, 60, 14, 11)}${shadow(228, 190, 18, 3)}${mm(210, 138, 0.55)}${seal(212.500, 166, 14, 11)}
      ${po(206, 80)}${po(100, 190)}
      ${pole(140, 92, 152, 5)}${signal(158, 92, 0.72)}${plate(140, 128, 14, 11, '#5f9f7f')}
      ${pn(100, 31)}${pn(206, 28)}${pn(159, 84)}${pn(100, 138)}${pn(228, 137)}
      ${tg(256, 102, 'うごかない もの', null, null, 13)}${tg(60, 18, 'じはんき', 88, 38, 12)}${tg(264, 16, 'でんちゅう', 208, 38, 12)}${tg(50, 114, 'しんごうき', 140, 96, 12)}
      ${C('うごかない ものは めじるし', AC)}`);
  }

  add('vnd-a-free', '320 246', 'じしんや ていでんの ときに、むりょうで のみものを だす じはんき', `
    ${bg(246, '#7f97b0')}<path d="M0 0H320V60H0Z" fill="#6c86a2"/><path d="M0 128Q70 108 150 122T320 112V180H0Z" fill="#6d8a86"/>
    ${box(12, 44, 160, 132, '#b9b4a8')}${box(12, 44, 160, 9, '#8f8a80')}${rep(4, i => box(24 + i * 37, 66, 25, 24, '#56697a') + box(24 + i * 37, 66, 25, 5, '#6f8496'))}${box(30, 112, 60, 64, '#56697a')}${box(58, 112, 3, 64, '#b9b4a8')}
    ${box(0, 176, 320, 32, '#a89f8c')}${box(0, 176, 320, 3, '#8f8674')}
    <ellipse cx="248" cy="112" rx="88" ry="104" fill="#fbe08a" opacity=".22"/><ellipse cx="246" cy="196" rx="100" ry="11" fill="#fbe08a" opacity=".3"/>
    ${shadow(252, 201, 60, 4)}${machine(200, 18, 0.83)}<rect x="203" y="114" width="60" height="42" rx="4" fill="${RED}"/><g class="lb">${T(233, 140, 'むりょう', 14, '#fff', 'middle', 700)}</g>
    ${shadow(40, 203, 20, 3)}${stand([38, 202], 1.65, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -13], [3, -6], [6, -1]] })}
    ${shadow(92, 203, 20, 3)}${stand([90, 202], 1.75, { top: '#9a86bd', bottom: PT, hair: '#5a4334', long: true, happy: true, armN: [[1, -12], [6, -7], [11, -5]] })}${stand([122, 202], 1.15, { ...KID, top: '#e5b844', happy: true, armN: [[1, -12], [7, -11], [13, -13]] })}
    ${stand([178, 202], 1.75, { ...BOY, happy: true, flip: -1, armN: [[1, -12], [9, -9], [15, -11]] })}${can(148, 158, COLD, '#4f7fa8', 0)}
    ${tg(92, 22, 'じしんや ていでんの とき', null, null, 13.5)}
    ${C('さいがいの ときに むりょうで', AC, 18)}`);

  add('vnd-a-wire', '320 246', 'ひじょうようの かぎで とびらを あけ、れつごとの くろい ワイヤーを ひくと、その れつの のみものが ぜんぶ でて くるので ふくろや はこで うける', `
    ${bg(246, '#e7ddcb')}${box(0, 176, 320, 32, '#c9bca2')}${box(0, 176, 320, 3, '#ab9d82')}
    ${shadow(180, 199, 96, 5)}<rect x="92" y="6" width="150" height="190" rx="5" fill="#5fae8c"/>${box(99, 13, 136, 176, DK2)}
    <path d="M242 8L304 22V204L242 194Z" fill="#dfe4e4"/><path d="M242 8L248 9.500V195L242 194Z" fill="#8a9a9f"/><path d="M256 24L296 32V112L256 108Z" fill="#c3cbcd"/><path d="M256 146L296 152V176L256 170Z" fill="#a3aeb1"/>
    ${rep(4, i => { const x = 104 + i * 33; return box(x, 15, 3, 113, '#dfe6e8') + box(x + 25, 15, 3, 113, '#dfe6e8') + (i ? rep(4, j => lie(x + 4, 17 + j * 27.500, 20, 23, CS[[0, 4, 2, 1][i]])) : ''); })}
    ${rep(3, i => ln(`M${151 + i * 33} 128V138q0 7 5 7t5 -7V128`, '#1f282c', 3.4))}
    ${lie(108, 24, 20, 23, CS[0])}${lie(108, 66, 20, 23, CS[0])}${lie(108, 107, 20, 23, CS[0])}${av(118, 50, 118, 63, WHITE, 6)}${av(118, 91, 118, 104, WHITE, 6)}
    ${ln('M106 128Q100 142 74 142', '#1f282c', 4)}${hand(80, 143, 0.9, '#5b87ad')}${av(66, 122, 38, 122, TIP, 9)}
    ${lie(110, 134, 20, 19, CS[0])}${lie(100, 156, 20, 19, CS[0])}${lie(124, 154, 20, 19, CS[0])}${lie(146, 157, 20, 19, CS[0])}
    <path d="M86 168H180L174 206H92Z" fill="#c79a72"/><path d="M86 168H180L179 175H87Z" fill="#dcbb94"/><path d="M168 168H180L174 206H164Z" fill="#a97b55"/>
    <circle cx="264" cy="128" r="6.500" fill="#8a9a9f"/><path d="M264 128H280" stroke="#e5b844" stroke-width="4"/><circle cx="287" cy="128" r="8" fill="#e5b844"/><circle cx="288.500" cy="128" r="3" fill="#8f7a3a"/>
    ${tg(54, 102, 'ワイヤーを ひく', null, null, 11.5)}${tg(270, 68, 'ひじょうよう', null, null, 12)}${tg(276, 89, 'の かぎ', 286, 121, 12)}
    ${tg(48, 40, 'ひく れつ', 104, 40, 12.5)}
    ${C('れつごと ぜんぶ でる', AC, 18)}`);

  add('vnd-a-heavy', '320 246', 'じはんきは おもい ぶひんを したの ほうに おいて、どっしり あんていさせて いる', `
    ${bg(246, '#dcebee')}${box(0, 60, 320, 116, '#e8efe0')}${box(0, 172, 320, 36, '#b9bfbd')}${box(0, 172, 320, 4, '#8a9a9f')}<path d="M40 176L20 208M108 176L98 208M176 176V208M244 176L254 208M296 176L316 208" stroke="#a5adab" stroke-width="1.500"/>
    <path d="M228 56H308V120H228Z" fill="#fff"/><path d="M232 60H304V116H232Z" fill="#bfe0ee"/><path d="M266 60h4v56h-4z" fill="#fff"/>
    ${shadow(152, 201, 80, 6)}<path d="M200 8L212 16V194L200 201Z" fill="#46806a"/><rect x="88" y="6" width="114" height="195" rx="5" fill="#5fae8c"/>${box(94, 14, 102, 112, '#d3e9f2')}
    ${rep(4, i => box(99 + i * 24, 14, 2.5, 108, '#a3b8c2') + rep(4, j => lie(103 + i * 24, 17 + j * 27, 17, 22, CS[(i * 2) % 8])))}
    ${box(94, 130, 102, 64, DK3)}<path d="M88 126H202V132H88Z" fill="#8fcab0"/>
    <rect x="100" y="150" width="42" height="40" rx="13" fill="${DK2}"/><path d="M100 163Q100 150 113 150H129Q142 150 142 163Z" fill="#74848c"/><path d="M121 150V140H156V148" stroke="#d98f4e" stroke-width="4.500" fill="none"/>${box(104, 186, 34, 6, '#8a9a9f')}
    ${box(150, 146, 42, 44, '#8a9a9f')}${ln('M155 152H187M155 159H187M155 166H187M155 173H187M155 180H187', '#c3cbcd', 3)}
    ${av(121, 158, 121, 184, '#f0b27a', 9)}${av(171, 154, 171, 184, '#f0b27a', 9)}
    ${shadow(44, 204, 20, 3)}${stand([42, 203], 1.7, { ...BOY, top: '#e5b844', happy: true, armN: [[1, -13], [9, -9], [16, -3]] })}
    ${tg(262, 158, 'おもい ぶひん', 188, 168, 13)}${tg(262, 36, 'たおれにくい', null, null, 13.5)}
    ${C('おもい ものは したに', AC, 18)}`);

  add('vnd-a-look', '320 246', 'ほどうから じはんきの じゅうしょの ステッカーと、でんちゅうの ばんごうふだを さがして くらべる', `
    ${bg(246, SKY)}${cloud(120, 30, 0.8)}<path d="M0 74Q12 58 28 66Q44 52 62 64Q80 52 98 64Q116 52 134 64Q152 52 172 64Q190 52 208 64Q226 52 244 64Q262 52 282 64Q300 54 320 68V160H0Z" fill="#7fae8a"/><path d="M0 104H320V160H0Z" fill="#6b9a78"/>
    ${box(0, 154, 320, 30, '#d8cfb8')}${box(0, 154, 320, 3, '#ab9d82')}<path d="M50 157L36 184M118 157L112 184M190 157L192 184M262 157L272 184" stroke="#c0b498" stroke-width="1.500"/>${box(0, 184, 320, 24, '#8b9494')}${box(0, 184, 320, 4, '#eef1f0')}
    <path d="M0 26Q130 44 268 14L320 22" stroke="#5d6c75" stroke-width="1.600" fill="none"/>
    ${shadow(66, 175, 44, 4)}${mm(26, 53, 1.36)}${seal(32, 126, 32, 21)}
    ${pole(268, 4, 176, 17)}${box(240, 11, 56, 6, '#8a9a9f')}${plate(268, 46, 26, 32)}
    ${dash('M152 132L70 136M204 126L252 58')}
    ${shadow(146, 180, 15, 2)}${stand([164, 180], 1.3, { ...KID, flip: -1, happy: true, armN: [[1, -13], [9, -13], [16, -12]] })}${stand([194, 179], 1.05, { ...BOY, happy: true, armN: POINT })}
    ${ln('M0 187H112M208 187H320', '#f3f1ea', 5)}${ln('M20 187V204M60 187V204M100 187V204M220 187V204M260 187V204M300 187V204', '#dfe4e4', 5)}
    ${tg(134, 92, 'ステッカー', 60, 132, 13)}${tg(210, 28, 'ばんごうふだ', 258, 44, 13)}${tg(231, 171, 'ほどう', null, null, 12)}
    ${C('ほどうから 2つを さがす', AC, 18)}`);

  // ===== れきし =====
  const col = (x, y, h, w = 26) => box(x, y, w, h, '#e6cf9f') + box(x, y, w * 0.3, h, '#f3e2bd') + box(x + w * 0.72, y, w * 0.28, h, '#c9ad78') + box(x - 5, y - 9, w + 10, 9, '#dcc08a') + box(x - 5, y + h, w + 10, 8, '#c9ad78');
  const TUN = { top: '#efe6d2', skirt: '#efe6d2', bottom: SK };
  add('vnd-hi-heron', '320 246', '1せいきの ヘロンの きかい。おかねが さらに おちると、てこが かたむいて べんが ひらき、せいすいが でる', `
    ${bg(246, '#dcc08a')}${box(0, 0, 320, 18, '#c9ad78')}${box(0, 18, 320, 5, '#b2945f')}${col(8, 32, 150)}${col(286, 32, 150)}${box(0, 186, 320, 22, '#b2945f')}${box(0, 186, 320, 3, '#dcc08a')}
    ${shadow(166, 201, 86, 5)}<path d="M88 44H240V200H88Z" fill="#a99f92"/><path d="M88 44H97V200H88Z" fill="#cfc6ba"/><path d="M232 44H240V200H232Z" fill="#7a7166"/><path d="M80 34H248V46H80Z" fill="#b9afa2"/><path d="M80 34H248V37H80Z" fill="#ddd5ca"/>${box(98, 50, 132, 142, '#4a4038')}
    ${box(108, 32, 18, 20, '#4a4038')}
    <path d="M158 116H230V170H158Z" fill="#7a7166"/><path d="M164 122H230V162H164Z" fill="#6a98bd"/><path d="M164 122H230V127H164Z" fill="#8dbbd3"/>
    <path d="M196 160H206V176H250V186H196Z" fill="#7a7166"/><path d="M198 158H204V178H250V184H198Z" fill="#8dbbd3"/>
    ${box(143, 88, 8, 104, '#8a6446')}${box(143, 88, 3, 104, '#a97b55')}
    <path d="M202 70V143" stroke="#c9a14a" stroke-width="4"/><path d="M194 140H210L206 151H198Z" fill="#dcb95a"/>
    <path d="M110 104L206 68" stroke="#a98634" stroke-width="8" stroke-linecap="round"/><path d="M110 102.500L206 66.500" stroke="#dcb95a" stroke-width="4" stroke-linecap="round"/><circle cx="147" cy="90" r="6" fill="#80631f"/>
    <path d="M100 104H132Q130 116 116 116T100 104Z" fill="#dcb95a"/>${coin(116, 98, 9, CU)}${coin(117, 22, 9, CU)}${av(117, 56, 117, 82, '#fbe08a', 6)}${av(214, 94, 214, 72, '#fbe08a', 6)}
    ${ln('M252 181Q258 182 258 190V194', '#8dbbd3', 5)}
    ${shadow(294, 203, 18, 3)}${stand([288, 203], 1.55, { ...TUN, flip: -1, happy: true, hair: '#4a3a30', armN: [[1, -11], [8, -3], [14, 9]] })}<path d="M248 189H274Q272 201 261 201T248 189Z" fill="#c08552"/><path d="M248 189H274V192H248.500Z" fill="#e8b98a"/>
    ${stand([54, 203], 1.6, { ...TUN, top: '#c9b7a0', skirt: '#c9b7a0', hair: '#7a6a5c', armN: [[1, -14], [8, -21], [15, -30]], ex: '<path d="M4 -21Q6 -15 11 -18L9.500 -20Z" fill="#7a6a5c"/>' })}
    ${tg(48, 60, 'おかね', 111, 98, 13.5)}${tg(178, 57, 'てこ', 182, 76, 13)}${tg(184, 106, 'べん', 201, 146, 12.5)}${tg(270, 102, 'せいすい', 222, 142, 13)}
    ${C('1せいき ヘロンの きかい', HI, 18)}`);

  // むかしの てつの きかい
  const iron = (x, y, s, [c, l, d], t, glass) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 96H46L52 108H-2Z" fill="${d}"/><path d="M4 14Q25 -12 46 14V98H4Z" fill="${c}"/><path d="M4 14Q14 1 25 1L12 98H4Z" fill="${l}" opacity=".5"/><path d="M40 8L46 14V98H40Z" fill="${d}"/><circle cx="25" cy="10" r="5" fill="#dcb95a"/>${box(9, 20, 32, 17, WHITE)}${glass}${box(20, 74, 10, 3, INK)}${box(11, 84, 28, 9, DK3)}</g><g class="lb">${T(n1(x + 25 * s), n1(y + 33 * s), t, 12.5, INK, 'middle', 700)}</g>`;
  add('vnd-hi-london', '320 246', '19せいきの おわり、ロンドンの えきの ホームに はがきを うる きかい。1888ねん、ニューヨークの えきに ガムを うる きかい', `
    ${halves('#c3cdd2', '#cfe0e6', '')}
    <path d="M0 70Q80 -30 159 70" stroke="#6f8088" stroke-width="6" fill="none"/><path d="M0 90Q80 -4 159 90M40 38V0M80 20V0M120 38V0" stroke="#8a9aa1" stroke-width="3" fill="none"/>
    ${box(0, 96, 159, 66, '#6b3f38')}${box(0, 96, 159, 6, '#8a564c')}${box(0, 142, 159, 4, '#c9a14a')}${rep(4, i => box(6 + i * 40, 108, 28, 26, '#f0dcae') + box(6 + i * 40, 108, 28, 4, '#c9a14a'))}${box(0, 162, 159, 14, DK3)}${box(0, 172, 159, 36, '#b9b0a0')}${box(0, 172, 159, 4, '#e6e0d2')}
    ${shadow(48, 201, 38, 4)}${iron(16, 74, 1.18, ['#4f7a63', '#8fb59c', '#365a48'], 'はがき', `${box(12, 42, 26, 24, DK3)}<path d="M15 45h20v14h-20z" fill="#efe3c8"/><path d="M29 47h4v5h-4z" fill="${RED}"/>`)}
    ${shadow(116, 203, 20, 3)}${stand([114, 202], 1.65, { top: '#4a4f5c', coat: '#4a4f5c', bottom: '#6b625a', hair: '#5a4334', flip: -1, armN: [[1, -13], [8, -11], [15, -14]], ex: TOPH })}
    ${box(161, 98, 159, 78, '#a9b9ae')}<path d="${rep(5, i => `M${166 + i * 32} ${104 + i % 2 * 12}h24V176h-24z`)}" fill="#b58d76"/><path d="${rep(5, i => `M${171 + i * 32} ${124 + i % 2 * 8}h4v7h-4zM${181 + i * 32} ${124 + i % 2 * 8}h4v7h-4z`)}" fill="#f0dcae"/>
    <path d="M161 42H320V56L312 66L304 56L296 66L288 56L280 66L272 56L264 66L256 56L248 66L240 56L232 66L224 56L216 66L208 56L200 66L192 56L184 66L176 56L168 66L161 56Z" fill="#7a5a43"/>${box(161, 42, 159, 5, '#a97b55')}${box(304, 56, 8, 120, '#7a5a43')}
    ${ln('M161 152H320M176 152V174M200 152V174M224 152V174M250 152V174M280 152V174', '#5d4a3c', 3)}${box(161, 174, 159, 34, '#a97b55')}<path d="M161 174H320M161 185H320M161 197H320" stroke="#8a6446" stroke-width="2"/>
    ${shadow(208, 201, 38, 4)}${iron(176, 74, 1.18, ['#b5483c', '#e08a76', '#8a3329'], 'ガム', `${box(12, 42, 26, 26, '#e9f5f7')}${rep(3, i => rep(4, j => box(14 + i * 8, 44 + j * 6, 6, 4, ['#e5b844', '#e3aab2', '#8fb59c'][i])))}`)}
    ${shadow(276, 203, 20, 3)}${stand([274, 202], 1.6, { top: '#8f7bb0', skirt: '#7b68a0', flip: -1, hair: '#6b4a35', happy: true, armN: [[1, -13], [8, -11], [15, -14]], ex: LADY })}
    ${tg(54, 18, 'ロンドン', null, null, 14)}${tg(80, 58, '19せいきの おわり', null, null, 13)}${tg(240, 18, 'ニューヨーク', null, null, 14)}${tg(272, 82, '1888ねん', null, null, 13.5)}
    ${C('えきに おかれた きかい', HI, 18)}`);

  // きの きかい（50 × 120）
  const WDN = ['#8f6238', '#b5844f', '#6b4526'];
  const wood = (x, y, s, t = '', card) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M78 24L84 28V150L78 154Z" fill="${WDN[2]}"/>${box(0, 20, 78, 134, WDN[0])}${box(0, 20, 6, 134, WDN[1])}<path d="M-6 22L39 0L84 22V28H-6Z" fill="${WDN[2]}"/><path d="M-6 22L39 0L84 22L80 22L39 4L-2 22Z" fill="${WDN[1]}"/>${box(12, 34, 26, 32, '#4a2f1a')}${box(41, 34, 26, 32, '#4a2f1a')}${box(17, 39, 16, 20, '#efe3c8')}${card ? '<path d="M26 41h5v6h-5z" fill="#4f7fa8"/>' : '<path d="M19 41h12v16h-12z" fill="#b5584a"/>'}${box(43, 40, 22, 17, '#efe3c8')}<path d="M58 42h5v6h-5z" fill="#4f7fa8"/>${box(30, 88, 18, 7, '#dcb95a')}${box(33, 90.500, 12, 2, INK)}${box(12, 106, 26, 20, '#4a2f1a')}${box(41, 106, 26, 20, '#4a2f1a')}${box(12, 122, 26, 4, WDN[1])}${box(41, 122, 26, 4, WDN[1])}<path d="M-3 146H84V154H-3Z" fill="${WDN[2]}"/>${t}</g>`;
  add('vnd-hi-1904', '320 246', '1904ねん、たわらや たかしちの きってと はがきを うる きの きかい。にほんに のこって いる いちばん ふるい じはんきと いわれる', `
    ${bg(246, '#ead9b4')}<path d="M0 0H320V24H0Z" fill="#7a5a43"/>${rep(5, i => box(6 + i * 64, 24, 54, 30, ['#4f6f8c', '#5b7d9c'][i % 2]))}${box(0, 24, 320, 4, '#5d4330')}
    ${box(0, 60, 96, 112, '#f4ecd6')}<path d="M32 60V172M64 60V172M0 88H96M0 116H96M0 144H96M224 60V172M256 60V172M288 60V172M224 88H320M224 116H320M224 144H320" stroke="#a97b55" stroke-width="3"/>${box(0, 172, 320, 36, '#b59a78')}${box(0, 172, 320, 4, '#7a5a43')}
    ${shadow(158, 202, 62, 5)}${wood(116, 34, 1.08)}
    ${shadow(66, 203, 20, 3)}${stand([68, 202], 1.6, { robe: '#a8627a', obi: '#e9d9a8', hair: '#3a3230', happy: true, armN: [[1, -12], [10, -14], [24, -19]], ex: '<circle cx="-5" cy="-34" r="5" fill="#3a3230"/>' })}${coin(112, 135, 7, CU)}${av(122, 134, 142, 133, TIP, 6)}
    ${shadow(260, 203, 20, 3)}${stand([256, 202], 1.6, { robe: '#5d6c75', obi: '#c9b27c', hair: '#3a3230', flip: -1, happy: true, armN: [[1, -12], [9, -10], [15, -14]] })}
    ${tg(52, 42, '1904ねん', null, null, 15)}${tg(54, 84, 'きって', 141, 84, 13.5)}${tg(272, 72, 'はがき', 184, 90, 13.5)}${tg(249, 100, 'たわらや たかしち', null, null, 13)}
    ${C('でんきを つかわない からくり', HI)}`);

  // まるい てつの ポスト
  const post = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0V-8H24V0Z" fill="#8a3329"/><path d="M-19 -8V-92H19V-8Z" fill="#c9453a"/><path d="M-19 -8V-92H-9V-8Z" fill="#e2705f"/><path d="M11 -8V-92H19V-8Z" fill="#a1352b"/><path d="M-24 -92Q-22 -112 0 -114Q22 -112 24 -92Z" fill="#c9453a"/><path d="M-24 -92Q-22 -112 0 -114Q-12 -108 -13 -92Z" fill="#e2705f"/><path d="M-25 -94H25V-88H-25Z" fill="#a1352b"/>${box(-12, -82, 24, 6, INK)}${box(-10, -68, 20, 26, '#efe3c8')}<path d="M-6 -62h12M-6 -56h12M-6 -50h8" stroke="#8a7a6a" stroke-width="2"/></g>`;
  add('vnd-hi-1911', '320 246', '1911ねん、2だいめの きかいで とっきょ だい1942ごうを とった。たわらやは さいしょの てつの あかい ポストも つくった', `
    ${bg(246, SKY)}${box(0, 34, 320, 140, '#b8705a')}<path d="M0 34H320V44H0Z" fill="#e6d8c2"/><path d="${rep(8, j => `M0 ${60 + j * 14}H320`)}" stroke="#c98a72" stroke-width="1.800"/><path d="M222 74Q250 44 278 74V130H222Z" fill="#e6d8c2"/><path d="M228 76Q250 53 272 76V126H228Z" fill="#6f8896"/><path d="M248.500 60h3v66h-3zM228 92h44v3h-44z" fill="#e6d8c2"/>${box(0, 172, 320, 36, '#c9bca2')}${box(0, 172, 320, 4, '#a3957a')}
    ${shadow(48, 202, 46, 4)}${wood(12, 66, 0.88, '', 1)}
    <path d="M100 58H214V146H100Z" fill="#2a2924" opacity=".2"/><path d="M96 52H210V140H96Z" fill="#c9a14a"/><path d="M101 57H205V135H101Z" fill="#f7efd8"/>
    <g class="lb">${T(153, 80, 'とっきょ', 17, INK, 'middle', 700)}${T(153, 102, 'だい1942ごう', 14.5, INK, 'middle', 700)}</g><path d="M112 115h46M112 124h34" stroke="#b5a582" stroke-width="2.500"/><rect x="178" y="110" width="19" height="19" rx="2" fill="${RED}"/><path d="M183 115h9v9h-9z" fill="none" stroke="#f7efd8" stroke-width="2"/>
    ${shadow(154, 203, 20, 3)}${stand([152, 203], 1.35, { robe: '#5d6c75', obi: '#c9b27c', hair: '#3a3230', happy: true, armN: [[1, -13], [8, -14], [13, -19]] })}
    ${shadow(262, 203, 40, 4)}${post(262, 202, 1.12)}
    ${tg(52, 18, '1911ねん', null, null, 15)}${tg(64, 41, '2だいめの きかい', 44, 82, 12)}${tg(262, 58, 'あかい ポスト', null, null, 13)}
    ${C('1911ねん とっきょ、ポストも', HI)}`);

  add('vnd-hi-boom', '320 246', 'せんごに じはんきが まちに ふえ、1960ねんだいに あかい じはんき、1970ねんだいに つめたいと あたたかいを 1だいで うる じはんきで いっきに ふえた', `
    ${halves('#cfe5ec', '#dcebee', '')}${box(0, 48, 159, 126, '#d8c3a0')}<path d="M0 48H159V62H0Z" fill="#7d8a6a"/><path d="M0 68H159V84H0Z" fill="#c97f3e"/><path d="${rep(5, i => `M${i * 32} 68h16v16h-16z`)}" fill="#f3e2bd"/>${box(96, 90, 60, 84, '#a97b55')}${box(100, 94, 52, 80, '#efe3c8')}<path d="M126 94V174M100 120H152M100 146H152" stroke="#a97b55" stroke-width="2.500"/>
    ${box(161, 40, 159, 134, '#c9cfcf')}${rep(3, i => box(170 + i * 50, 48, 40, 20, '#8fb7cc'))}${box(0, 172, 159, 36, '#c9b28c')}${box(161, 172, 159, 36, '#b9bfbd')}${box(0, 172, 320, 3, '#ab9d82')}
    ${shadow(50, 200, 44, 4)}<path d="M82 54L92 59V194L82 200Z" fill="#8a3329"/><rect x="14" y="54" width="70" height="146" rx="6" fill="#c9453a"/><path d="M20 54H28V200H20Q14 200 14 194V60Q14 54 20 54Z" fill="#e2705f"/>${box(32, 62, 18, 118, '#4a565d')}${box(35, 65, 12, 112, '#e9f5f7')}${rep(6, i => `<circle cx="41" cy="${75 + i * 18.5}" r="5" fill="#7d5638"/><circle cx="41" cy="${75 + i * 18.5}" r="2.500" fill="#dcb95a"/>`)}${box(56, 74, 20, 26, '#f3f1ea')}${box(62, 80, 8, 2.5, INK)}<circle cx="66" cy="90" r="3.500" fill="#a3aeb1"/>
    ${shadow(120, 203, 18, 3)}${stand([118, 202], 1.45, { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36', flip: -1, happy: true, armN: POINT })}
    ${mm(166, 112, 0.76)}${mm(208, 112, 0.76)}${shadow(212, 203, 48, 4)}${mm(250, 84, 1.27, { hot: i => i % 3 > 1 || i === 4 })}
    ${shadow(214, 203, 18, 3)}${stand([212, 203], 1.35, { ...KID, happy: true, armN: [[1, -13], [8, -13], [14, -15]] })}
    ${tg(74, 20, '1960ねんだい', null, null, 14.5)}${tg(240, 20, '1970ねんだい', null, null, 14.5)}
    ${tg(282, 60, 'あたたかい', 297, 118, 11.5, RED)}${tg(202, 84, 'つめたい', 263, 118, 11.5, '#2f6da3')}
    ${C('せんごに まちに ふえた', HI, 18)}`);

  add('vnd-hi-1982', '320 246', '1982ねん、じはんきが ひろまって、500えんさつに かわって 500えんだまが でた', `
    ${wall(172, 40)}${shadow(262, 201, 56, 5)}${machine(212, 26, 0.79)}
    <path d="M14 78L142 66L148 128L20 140Z" fill="#2a2924" opacity=".16"/><path d="M12 74L140 62L146 124L18 136Z" fill="#c3d0dc"/><path d="M17 79L136 68L141 119L22 130Z" fill="#dfe6ea"/><path d="M12 74L20 73.300L26 135.300L18 136Z" fill="#8fa6bd"/><ellipse cx="112" cy="96" rx="19" ry="21" transform="rotate(-5 112 96)" fill="#a9bccd"/><path d="M100 110L108 90L114 98L119 92L127 107Z" fill="#7f97b0"/>
    <g class="lb">${T(62, 111, '500', 25, '#4f6b88', 'middle', 700)}</g><path d="M36 122l40 -4" stroke="#8fa6bd" stroke-width="3"/>
    ${av(110, 142, 136, 162, TIP, 11)}${coin(170, 168, 29, S, '500', { gz: 1, z: 20 })}${dash('M190 146Q230 118 284 130')}
    ${tg(62, 22, '1982ねん', null, null, 16)}${tg(78, 54, '500えんさつ', 80, 72, 13)}${tg(84, 192, '500えんだま', 146, 176, 13)}
    ${C('1982ねん じはんきの ための こうか', HI, 16)}`);

  {
    const BAD = ['#a9aca6', '#cdd0ca', '#7d827c', '#5d625d'];
    add('vnd-hi-1999', '320 246', '1999ねん、けずった がいこくの こうかで ほんものの 500えんだまを とる じけんが おおく おき、2000ねんに 500えんだまの きんぞくを かえた', `
      ${halves(DK, '#f0e2bd', '')}
      <path d="M82 0H159V208H82Z" fill="#dfe4e4"/>${box(82, 0, 6, 208, '#f3f1ea')}<rect x="98" y="66" width="46" height="34" rx="5" fill="#a3aeb1"/>${box(106, 80, 30, 6, INK)}<rect x="94" y="138" width="56" height="52" rx="6" fill="${DK2}"/><path d="M99 143H145V172Q145 185 122 185T99 172Z" fill="${DK3}"/>
      ${coin(42, 82, 23, BAD, '500')}<path d="M26 64l8 7M50 98l9 4M58 67l-7 6" stroke="#6f746e" stroke-width="2.500" stroke-linecap="round"/>${av(68, 82, 100, 82, TIP, 8)}
      ${av(106, 164, 74, 164, TIP, 8)}${coin(44, 164, 23, S, '500', { gz: 1 })}
      ${box(161, 158, 159, 50, '#c9a27c')}${box(161, 158, 159, 5, '#dcbb94')}
      ${shadow(238, 172, 46, 5)}${coin(238, 116, 46, G, '500', { gz: 1, z: 29 })}${coin(186, 74, 18, S, '500', { gz: 1, z: 11.5 })}${ln('M208 64Q224 54 236 58', TIP, 5)}<path d="M246 66L231 64L238 52Z" fill="${TIP}"/>
      <path d="M278 62l4 -10l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4z" fill="#fff"/>
      ${tg(52, 18, '1999ねん', null, null, 14.5)}${tg(240, 18, '2000ねん', null, null, 14.5)}
      ${tg(62, 48, 'けずった こうか', null, null, 12.5)}${tg(44, 126, 'すりかえ', null, null, 13)}
      ${tg(240, 190, 'きんぞくを かえる', null, null, 14)}
      ${C('にせものとの きょうそう', HI, 18)}`);
  }

  {
    const cut = (x, l, r, a, b) => `${shadow(x + 62, 152, 66, 3)}<path d="M${x + 124} 36L${x + 131} 40V148L${x + 124} 152Z" fill="#46806a"/><rect x="${x}" y="36" width="124" height="116" rx="5" fill="#5fae8c"/>${box(x + 7, 43, 53, 102, l)}${box(x + 64, 43, 53, 102, r)}${box(x + 7, 96, 53, 4, a)}${box(x + 64, 96, 53, 4, b)}${[0, 1].map(i => can(x + 22 + i * 23, 96, COLD, '#4f7fa8', i) + can(x + 79 + i * 23, 96, HOT, '#a84c39', i)).join('')}`;
    const L = [['#cfe5f0', '#f6d3c4', '#a9c6d6', '#dfb09c']][0];
    add('vnd-hi-pump', '320 246', 'ヒーターで あたためる じはんきから、ひやした ねつを つかう ヒートポンプの じはんきへ。2013ねんには およそ はんぶんが ヒートポンプしき', `
      ${bg(246, SKY)}${box(0, 144, 320, 64, '#c9bca2')}${box(0, 144, 320, 3, '#ab9d82')}
      ${cut(10, ...L)}${cut(180, ...L)}
      <path d="M80 128q6 -14 11 0t11 0t11 0" stroke="#fbe08a" stroke-width="11" fill="none" opacity=".7"/><path d="M80 128q6 -14 11 0t11 0t11 0" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>${heat(101, 66, 3, 18, TIP, 13, 3)}
      ${ln('M206 108V126H270', TIP, 8)}<path d="M286 126L268 116V136Z" fill="${TIP}"/>${heat(272, 66, 3, 18, TIP, 13, 3)}
      ${av(144, 88, 176, 88, RED, 10)}
      ${tg(76, 18, 'ヒーター', null, null, 14.5)}${tg(244, 18, 'ヒートポンプ', null, null, 14.5)}${tg(238, 142, 'ひやした ねつ', 238, 126, 12)}
      ${rep(25, i => { const x = n1(12 + i * 11.9), h = i < 13; return box(x, 168, 9.5, 21, h ? '#e8963f' : '#f3f1ea') + box(x, 168, 9.5, 3, h ? '#c97f3e' : '#74848c') + box(x + 1.5, 173, 6.5, 6, h ? '#fbe3c4' : '#a9b6ba') + box(x + 1.5, 183, 6.5, 3, DK2); })}
      <path d="M12 193V197H164V193" stroke="${RED}" stroke-width="2.500" fill="none"/>
      ${C('2013ねんには およそ はんぶん', HI)}`);
  }

  add('vnd-hi-2013', '320 246', 'それまでの じはんきは ふゆの でんきの 6わり いじょうが ヒーター。2013ねんに ヒーターを つかわない じはんきの かいはつが はじまり、1ねんの でんきを 45パーセント へらした', `
    ${box(0, 0, 320, 104, '#b5c9d9')}<path d="M0 82Q80 70 160 80T320 76V104H0Z" fill="#eef4f6"/>${box(0, 104, 320, 104, '#d9e8dc')}${box(0, 186, 320, 22, '#c9bca2')}${box(0, 186, 320, 3, '#ab9d82')}${box(0, 103, 320, 2, WHITE)}
    <path d="${[[70, 16], [300, 14], [10, 60], [308, 40], [286, 92]].map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${mm(12, 26, 0.76, { c: '#dfe4e4', hi: '#74848c' })}<path d="M9 29Q10 22 24 24T52 24Q58 25 54 30T9 29Z" fill="#fff"/>
    ${box(66, 40, 240, 36, '#8b9aa0')}${box(66, 40, 240, 6, '#a9b6ba')}${box(66, 40, 151, 36, '#d9603f')}${box(66, 40, 151, 6, '#ee8a68')}${box(66, 70, 151, 6, '#b5482c')}${box(217, 70, 89, 6, '#74848c')}
    <g class="lb">${T(142, 64, 'ヒーター', 17, '#fff', 'middle', 700)}</g><path d="M66 82V86H217V82" stroke="${RED}" stroke-width="2.500" fill="none"/>
    ${tg(186, 20, 'ふゆの でんき（それまで）', null, null, 13)}${tg(142, 91, '6わり いじょう', null, null, 12.5, RED)}
    ${mm(12, 118, 0.76)}
    ${box(66, 136, 240, 17, '#a9b6ba')}${box(66, 149, 240, 4, '#8b9aa0')}${box(66, 160, 132, 22, '#5fae8c')}${box(66, 160, 132, 5, '#8fcab0')}${box(66, 177, 132, 5, '#46806a')}
    <path d="M200 161H305V181H200" stroke="#46806a" stroke-width="2" stroke-dasharray="5 4" fill="${WHITE}" fill-opacity=".45"/>
    <g class="lb">${T(72, 149, 'それまでの 1ねんの でんき', 12, INK, 'start', 700)}${T(132, 176, 'ヒーター なし', 14, '#fff', 'middle', 700)}${T(253, 176, '45パーセント へる', 11.5, RED, 'middle', 700)}</g>
    ${tg(186, 120, '2013ねんから かいはつ', null, null, 13)}
    ${C('6わり いじょうが ヒーターだった', HI)}`);

  {
    const w96 = 137, w24 = n1(137 * 9313 / 180000), btl = (x, y, c, d) => `<path d="M${x - 5} ${y}V${y - 13}L${x - 2} ${y - 18}V${y - 24}H${x + 2}V${y - 18}L${x + 5} ${y - 13}V${y}Z" fill="${c}"/>${box(x - 5, y - 11, 10, 7, '#efe3c8')}${box(x - 2, y - 25, 4, 3, d)}`;
    add('vnd-hi-sake', '320 246', 'そとに おいた おさけの じはんきは だれでも かえて しまう。1995ねんに なくす ことを きめ、2024ねんには 9313だいに なった', `
      ${bg(246, '#6c7f9c')}${box(0, 42, 136, 134, '#8a6f58')}<path d="M0 42H136V54H0Z" fill="#5d4a3c"/><path d="M0 60H136V72Q124 78 113 72T90 72T68 72T45 72T22 72T0 72Z" fill="#46608a"/>${box(136, 0, 184, 208, '#e8dcc2')}${box(0, 174, 136, 34, '#7d7568')}${box(0, 174, 136, 3, '#a39a8a')}
      ${shadow(44, 200, 42, 4)}<path d="M74 76L82 80V194L74 200Z" fill="#8a8577"/><rect x="8" y="76" width="68" height="124" rx="4" fill="#e6dfd0"/>${box(8, 76, 68, 18, '#7b4a5e')}${box(13, 98, 58, 50, '#4a565d')}${box(15, 100, 54, 46, '#fbf0cf')}${[24, 36, 48, 60].map((x, i) => btl(x, 128, ['#5a7d4f', '#7d5638'][i % 2], '#c9a14a')).join('')}${box(15, 128, 54, 4, '#c3b48f')}${rep(4, i => box(20 + i * 12, 135, 8, 4, '#4f7fa8'))}${box(13, 154, 28, 16, '#b9a9c2')}${box(50, 154, 20, 16, '#c3cbcd')}${box(54, 159, 12, 3, INK)}${box(13, 178, 44, 14, DK3)}<g class="lb">${T(42, 90, 'おさけ', 13.5, '#fff', 'middle', 700)}</g>
      ${shadow(110, 203, 18, 3)}${stand([108, 203], 1.7, { top: '#4a4f5c', coat: '#4a4f5c', bottom: '#6b625a', hair: '#8b8680', flip: -1, armN: [[1, -13], [8, -10], [14, -11]] })}
      ${box(160, 186, 152, 4, '#a3957a')}${box(174, 186 - w96, 46, w96, '#7b4a5e')}${box(174, 186 - w96, 8, w96, '#9a6a7e')}${box(211, 186 - w96, 9, w96, '#5e3646')}${box(258, n1(186 - w24), 46, w24, '#7b4a5e')}${box(258, n1(186 - w24), 46, 2, '#9a6a7e')}
      <path d="M220 49H304" stroke="${RED}" stroke-width="1.800" stroke-dasharray="5 4"/>${av(281, 56, 281, 150, RED, 10)}
      ${tg(68, 17, 'そとの じはんき', null, null, 13)}${tg(231, 18, '17まんだい いじょう へった', null, null, 11.5, RED)}
      ${tg(196, 199, '1996ねん', null, null, 12)}${tg(281, 199, '2024ねん', null, null, 12)}${tg(272, 167, '9313だい', null, null, 13.5)}
      ${tg(68, 42, '1995ねんに', null, null, 12)}${tg(68, 63, 'なくすと きめる', null, null, 12)}
      ${C('だれでも かえる じはんきを へらす', HI, 16)}`);
  }

  {
    const cell = (i, x, y, w, c, f, art, yr, nm) => `<g transform="translate(${x} ${y})">${box(0, 0, w, 102, c)}${box(0, 80, w, 22, f)}${art}</g>${tg(x + w / 2, y + 14, yr, null, null, 13)}${tg(x + w / 2, y + 91, nm, null, null, 12.5)}`;
    add('vnd-hi-table', '320 246', 'ねんぴょう。1せいき ヘロン、1888ねん ガムの きかい、1904ねん たわらや たかしち、1982ねん 500えんだま、2013ねん ヒーターなしの じはんき', `
      ${bg(246, WHITE)}
      ${cell(0, 0, 0, 105, '#ecd9ab', '#c9ad78', `${box(8, 26, 12, 54, '#dcc08a')}${box(86, 26, 12, 54, '#dcc08a')}<path d="M34 42H72V80H34Z" fill="#a99f92"/><path d="M34 42H40V80H34Z" fill="#cfc6ba"/><path d="M30 36H76V43H30Z" fill="#b9afa2"/>${coin(53, 31, 5, CU)}<path d="M72 62H80V66H72Z" fill="#7a7166"/>${ln('M80 65V74', '#4f8fbd', 3.5)}<path d="M74 74H87Q86 81 80.500 81T74 74Z" fill="#c08552"/>`, '1せいき', 'ヘロン')}
      ${cell(1, 107, 0, 105, '#cfe0e6', '#a97b55', iron(33, 27, 0.56, ['#b5483c', '#e08a76', '#8a3329'], '', `${box(12, 42, 26, 26, '#e9f5f7')}${rep(3, i => rep(4, j => box(14 + i * 8, 44 + j * 6, 6, 4, ['#e5b844', '#e3aab2', '#8fb59c'][i])))}`).replace(/<g class="lb">.*?<\/g>/, '').replace('translate(33 27) scale(0.56)', 'translate(37 27) scale(.56)'), '1888ねん', 'ガム')}
      ${cell(2, 214, 0, 106, '#f0e2bd', '#b59a78', wood(36, 25, 0.4), '1904ねん', 'たわらや')}
      ${cell(3, 0, 105, 159, '#dcebee', '#c9a27c', `${mm(16, 26, 0.62)}${coin(94, 52, 25, S, '500', { gz: 1, z: 17 })}`, '1982ねん', '500えんだま')}
      ${cell(4, 161, 105, 159, '#cfe2d4', '#b9bfbd', `${mm(62, 26, 0.62)}${flake(38, 52, 9, '#3f78ab', 3)}${heat(124, 64, 3, 24, HOT, 10, 3.4)}`, '2013ねん', 'ヒーター なし')}
      ${next(106, 50)}${next(213, 50)}${next(160, 156)}
      ${C('すこしずつ いまの かたちに', HI)}`);
  }
})();
