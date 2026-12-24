// 場面の図：まちなか その57（じはんきの れきし・ことば、ブランコの あんぜん・ふりこ）。部品は figures-zz-0kit.js、じはんきは その56、ブランコは その7 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, arrow, bg, tree, next, person, add } = window.AHA_SCENE;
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
  const coin = (x, y, r, [c, l, d, k] = S, t = '', o = {}) => `<circle cx="${n1(x + r * 0.07)}" cy="${n1(y + r * 0.1)}" r="${r}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${o.gz ? `<circle cx="${x}" cy="${y}" r="${n1(r * 0.95)}" fill="none" stroke="${d}" stroke-width="${n1(r * 0.1)}" stroke-dasharray="${n1(r * 0.05)} ${n1(r * 0.05)}"/>` : ''}<circle cx="${x}" cy="${y}" r="${n1(r * 0.8)}" fill="none" stroke="${d}" stroke-width="${n1(Math.max(1, r * 0.04))}"/>${o.in ? `<circle cx="${x}" cy="${y}" r="${n1(r * 0.66)}" fill="${o.in}"/>` : ''}<path d="M${n1(x - r * 0.8)} ${n1(y - r * 0.33)}A${n1(r * 0.87)} ${n1(r * 0.87)} 0 0 1 ${n1(x + r * 0.17)} ${n1(y - r * 0.85)}" stroke="${l}" stroke-width="${n1(r * 0.09)}" fill="none" stroke-linecap="round"/>${t ? T(x, n1(y + (o.z || r * 0.62) * 0.36 + (o.dy || 0)), t, n1(o.z || r * 0.62), o.in ? S[3] : k, 'middle', 700) : ''}`;
  const hand = (x, y, s = 1, cuff = '#e5b844', f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) translate(-88 -64)"><path d="M-14 77L58 58Q74 56 88 62Q92 68 84 70L70 70Q78 78 70 82Q50 92 30 94L-14 107Z" fill="${SK}"/><path d="M-44 84L14 69V99L-44 116Z" fill="${cuff}"/><path d="M52 72L72 70" stroke="#dba680" stroke-width="2" stroke-linecap="round"/></g>`;
  const wall = (y = 172, top = 34) => `${bg(246, SKY)}${box(0, top, 320, y - top, '#efe0c8')}<path d="M0 ${top + 30}H320M0 ${top + 60}H320M0 ${top + 90}H320M0 ${top + 120}H320M40 ${top}v30M250 ${top}v30M14 ${top + 30}v30M290 ${top + 30}v30M46 ${top + 60}v30M264 ${top + 60}v30M20 ${top + 90}v30M300 ${top + 90}v30" stroke="#e2cfb1" stroke-width="2.500"/>${box(0, top - 4, 320, 6, '#c9a27c')}${box(0, y, 320, 208 - y, '#c9bca2')}${box(0, y, 320, 4, '#ab9d82')}`;
  const AC = '#3a5a80', HI = '#6b5038';
  const C = (s, c, z = 17) => cap(246, 208, s, c, z);
  const dash = (d, c = TIP, w = 2.4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 5" fill="none"/>`;
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const halves = (a, b, art) => `${box(0, 0, 159, 208, a)}${box(161, 0, 159, 208, b)}${art}${box(159, 0, 2, 208, WHITE)}`;
  const bolt = (x, y, s = 1, c = '#fbe08a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -14L-8 3H-1L-4 14L8 -4H1Z" fill="${c}"/>`;
  const mm = (x, y, s, o = {}) => { const { c = '#f3f1ea', hi = '#5fae8c', side = '#b9c2c2', hot = i => i > 2, bot = '#4a565d' } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M49 2L55 5V87L49 90Z" fill="${side}"/><rect width="50" height="90" rx="2.500" fill="${c}"/><path d="M2 0H48L50 2V6H0V2Z" fill="${hi}"/>${box(4, 10, 42, 38, '#e9f5f7')}${rep(6, i => box(8 + i % 3 * 13, 13 + (i > 2 ? 18 : 0), 8, 10, CS[i][0]) + box(7 + i % 3 * 13, 25 + (i > 2 ? 18 : 0), 10, 3.5, hot(i) ? HOT : '#4f7fa8'))}${box(4, 53, 24, 16, '#8fc0dc')}${box(33, 53, 13, 16, '#c3cbcd')}${box(36, 57, 7, 2.5, INK)}${box(4, 74, 30, 9, bot)}</g>`; };
  const iron = (x, y, s, [c, l, d], t, glass) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 96H46L52 108H-2Z" fill="${d}"/><path d="M4 14Q25 -12 46 14V98H4Z" fill="${c}"/><path d="M4 14Q14 1 25 1L12 98H4Z" fill="${l}" opacity=".5"/><path d="M40 8L46 14V98H40Z" fill="${d}"/><circle cx="25" cy="10" r="5" fill="#dcb95a"/>${box(9, 20, 32, 17, WHITE)}${glass}${box(20, 74, 10, 3, INK)}${box(11, 84, 28, 9, DK3)}</g><g class="lb">${T(n1(x + 25 * s), n1(y + 33 * s), t, 12.5, INK, 'middle', 700)}</g>`;
  const WDN = ['#8f6238', '#b5844f', '#6b4526'];
  const wood = (x, y, s, t = '', card) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M78 24L84 28V150L78 154Z" fill="${WDN[2]}"/>${box(0, 20, 78, 134, WDN[0])}${box(0, 20, 6, 134, WDN[1])}<path d="M-6 22L39 0L84 22V28H-6Z" fill="${WDN[2]}"/><path d="M-6 22L39 0L84 22L80 22L39 4L-2 22Z" fill="${WDN[1]}"/>${box(12, 34, 26, 32, '#4a2f1a')}${box(41, 34, 26, 32, '#4a2f1a')}${box(17, 39, 16, 20, '#efe3c8')}${card ? '<path d="M26 41h5v6h-5z" fill="#4f7fa8"/>' : '<path d="M19 41h12v16h-12z" fill="#b5584a"/>'}${box(43, 40, 22, 17, '#efe3c8')}<path d="M58 42h5v6h-5z" fill="#4f7fa8"/>${box(30, 88, 18, 7, '#dcb95a')}${box(33, 90.500, 12, 2, INK)}${box(12, 106, 26, 20, '#4a2f1a')}${box(41, 106, 26, 20, '#4a2f1a')}${box(12, 122, 26, 4, WDN[1])}${box(41, 122, 26, 4, WDN[1])}<path d="M-3 146H84V154H-3Z" fill="${WDN[2]}"/>${t}</g>`;
  const R = Math.PI / 180, r1 = n1;
  // 横をむいた人（右むき）。(x, y) は腰。robe は きもの（帯の色）
  const rider = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', robe, hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false, over = '' } = o;
    const bottom = o.bottom || (robe ? top : '#4f6f8c');
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="${robe ? 8 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${robe ? '#8a6449' : INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="${robe ? 5.4 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF)}${leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/>${robe ? `<path d="M-5.200 -8H5.700V-3H-5.200Z" fill="${robe}"/>` : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${over}${arm(armN)}</g>`;
  };
  const park = (h, y, sky = '#dcebee') => `${bg(h, sky)}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;
  // ブランコ。(px, py) は手前の くさりの つけね、a は ゆれの角度（右が ＋）、L は長さ、s は乗る人の大きさ
  const at = (px, py, a, L) => [px + L * Math.sin(a * R), py + L * Math.cos(a * R)];
  const swing = (px, py, a, L, s, o = {}) => {
    const { g = [15, -4], lean = 0, rope = '#5d6c75', dash = '4.500 1.800', seat = '#c9a27c', edge = '#a97b55' } = o;
    const u = [Math.sin(a * R), Math.cos(a * R)], t = [u[1], -u[0]], N = at(px, py, a, L), F = [N[0] + g[0], N[1] + g[1]], w = o.w || 8;
    const H = [N[0] + g[0] / 2 - u[0] * 4 * s, N[1] + g[1] / 2 - u[1] * 4 * s], rot = -a - lean, c = Math.cos(rot * R), n = Math.sin(rot * R);
    const loc = p => { const x = (p[0] - H[0]) / s, y = (p[1] - H[1]) / s; return [x * c + y * n, -x * n + y * c]; };
    const hn = loc(at(px, py, a, L - 15 * s)), hf = loc([at(px, py, a, L - 15 * s)[0] + g[0], at(px, py, a, L - 15 * s)[1] + g[1]]);
    const arm = h => [[0, -13.5], [(h[0] + 0) / 2 + 1.5, (h[1] - 13.5) / 2 + 3], h];
    const line = (x, y, e, wd, k) => `<path d="M${r1(x)} ${r1(y)}L${r1(e[0])} ${r1(e[1])}" stroke="${k}" stroke-width="${wd}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    const q = (d, k) => `<path d="M${[[N, 1], [F, 1], [F, -1], [N, -1]].map(([p, m]) => `${r1(p[0] + t[0] * w * m + u[0] * d)} ${r1(p[1] + t[1] * w * m + u[1] * d)}`).join('L')}Z" fill="${k}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>`;
    return `${line(px + g[0], py + g[1], F, 2.6, rope)}${q(3, edge)}${q(0, seat)}${o.empty ? '' : rider(H[0], H[1], s, { rot: r1(rot), armN: arm(hn), armF: arm(hf), legN: [[1, 1], [11, 1], [19, 6]], legF: [[0, 0], [11, 0], [20, 9]], ...o })}${line(px, py, N, 3, rope)}${o.empty ? '' : (p => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(2.6 * s)}" fill="#f3cfae"/>`)(at(px, py, a, L - 15 * s))}`;
  };
  const leg = (a, b, x, y, c = '#5a8bb0', d = '#3f6f94') => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M${a + 2} ${b}L${x + 2} ${y}" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
  const beam = (a, b, c, d) => `<path d="M${a} ${b}L${c} ${d}" stroke="#4f7fa8" stroke-width="10" stroke-linecap="round"/><path d="M${a} ${b - 2}L${c} ${d - 2}" stroke="#7fa9c9" stroke-width="3.500" stroke-linecap="round"/>`;
  // ゆれの 弧。りょうはしに 矢じり
  const arc = (px, py, L, a, b, c, w = 3.5, both = true) => {
    const p = at(px, py, a, L), q = at(px, py, b, L), h = (e, an, m) => `<path transform="translate(${r1(e[0])} ${r1(e[1])}) rotate(${r1(-an + (m > 0 ? 0 : 180))})" d="M-1 -${w * 1.7}L${w * 2.6} 0L-1 ${w * 1.7}Z" fill="${c}" stroke="${c}" stroke-width="1.500" stroke-linejoin="round"/>`;
    return `<path d="M${r1(p[0])} ${r1(p[1])}A${L} ${L} 0 0 0 ${r1(q[0])} ${r1(q[1])}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="8 6"/>${h(q, b, 1)}${both ? h(p, a, -1) : ''}`;
  };
  const WC = '#6a4257', PK = '#3f6b4a', PH = '#3c5a78';
  // ブランコの 部品（その7 と おなじ）。A は よこから みた さんかくの はしら
  const AF = (px, py, G, d, c = '#5a8bb0', e = '#3f6f94') => leg(px, py, px - d, G, c, e) + leg(px, py, px + d, G, c, e);
  const hub = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7fa8"/><circle cx="${x - 1}" cy="${y - 1}" r="${r * 0.5}" fill="#9dc0d8"/>`;
  const SIDE = { g: [0, 0] };
  // まえから みた ブランコ。(x, y) は くさりの つけねの まんなか
  const fsw = (x, y, L, s, o = {}) => { const w = 11 * s, Y = y + L, b = o.bottom || PT; return `<path d="M${n1(x - w)} ${y}V${Y}M${n1(x + w)} ${y}V${Y}" stroke="#5d6c75" stroke-width="3" stroke-dasharray="4.500 1.800"/>${o.empty ? '' : person(x, n1(Y + 12.5 * s), s, { legs: false, arm: `<path d="M-6 -21.500L-9 -17L-11 -23M6 -21.500L9 -17L11 -23" stroke="${o.top}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-11" cy="-24" r="2" fill="${SK}"/><circle cx="11" cy="-24" r="2" fill="${SK}"/>`, ...o })}${box(n1(x - 13 * s), Y, n1(26 * s), 5, '#a97b55')}${box(n1(x - 13 * s), Y, n1(26 * s), 2, '#c9a27c')}${o.empty ? '' : `<path d="M${n1(x - 3.4 * s)} ${Y}v${n1(11 * s)}M${n1(x + 3.4 * s)} ${Y}v${n1(11 * s)}" stroke="${b}" stroke-width="${n1(5 * s)}" stroke-linecap="round"/><path d="M${n1(x - 4.4 * s)} ${n1(Y + 13 * s)}h${n1(2 * s)}M${n1(x + 2.4 * s)} ${n1(Y + 13 * s)}h${n1(2 * s)}" stroke="${INK}" stroke-width="${n1(4 * s)}" stroke-linecap="round"/>`}`; };
  const sand = (y, h = 208) => `${box(0, y, 320, h - y, '#d9c08f')}<path d="M0 ${y}Q80 ${y - 5} 160 ${y}T320 ${y}V${y + 5}Q240 ${y + 9} 160 ${y + 5}T0 ${y + 5}Z" fill="#bfa470"/>`;
  const say = (x, y, w, h, s, tx, ty, z = 15) => `<path d="M${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${y + h - 12}Q${x + w} ${y + h} ${x + w - 12} ${y + h}H${x + 12}Q${x} ${y + h} ${x} ${y + h - 12}V${y + 12}Q${x} ${y} ${x + 12} ${y}Z" fill="${WHITE}"/><path d="M${n1(x + w / 2 - 8)} ${y + h - 2}L${tx} ${ty}L${n1(x + w / 2 + 8)} ${y + h - 2}Z" fill="${WHITE}"/><g class="lb">${T(x + w / 2, n1(y + h / 2 + z * 0.36), s, z, INK, 'middle', 700)}</g>`;
  const plus = (x, y, r = 11, k = '＋') => k === '＝' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${TIP}"/><path d="M${x - r * 0.5} ${y - r * 0.25}h${r}M${x - r * 0.5} ${y + r * 0.25}h${r}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${TIP}"/><path d="M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const gear = (x, y, r, n, c, d) => `<path d="${rep(n, i => { const a = i * 2 * Math.PI / n; return `M${x} ${y}L${n1(x + r * Math.cos(a))} ${n1(y + r * Math.sin(a))}`; })}" stroke="${c}" stroke-width="${n1(r * 3.1 / n)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.82)}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.58)}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.2)}" fill="${c}"/>`;
  const jar = (x, y, s = 1, c = '#c08552', d = '#8a5a34') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -30Q-17 -28 -11 -18M7 -30Q17 -28 11 -18" stroke="${d}" stroke-width="3" fill="none"/><path d="M-6 -34H6V-28Q15 -22 13 -11Q11 -3 5 0H-5Q-11 -3 -13 -11Q-15 -22 -6 -28Z" fill="${c}"/><path d="M3 -34H6V-28Q15 -22 13 -11Q11 -3 5 0H1Q9 -12 3 -28Z" fill="${d}"/><path d="M-13 -15H13.300V-11H-13Z" fill="#efe3c8" opacity=".8"/></g>`;

  // ===== じはんきの れきし：みて みよう =====
  add('vnd-hi-look', '320 246', 'じはんきの おかねを いれる くちを かぞえる。こうか、おさつ、カードや スマホ', `
    ${bg(246, '#efe0c8')}<path d="M0 44H180M0 88H180M0 132H180M0 176H180M40 0v44M110 44v44M30 88v44M120 132v44M60 176v32" stroke="#e2cfb1" stroke-width="2.500"/>
    ${box(182, 0, 138, 208, '#f3f1ea')}${box(182, 0, 7, 208, '#b9c2c2')}<rect x="198" y="8" width="112" height="192" rx="9" fill="#c3cbcd"/><rect x="198" y="6" width="112" height="190" rx="9" fill="#dfe4e4"/>
    ${box(204, 68, 100, 2, '#b9c2c2')}${box(204, 132, 100, 2, '#b9c2c2')}
    <circle cx="254" cy="37" r="22" fill="#a3aeb1"/><circle cx="253" cy="36" r="19" fill="#c3cbcd"/>${box(250, 21, 7, 32, DK3)}
    <rect x="214" y="78" width="80" height="44" rx="6" fill="#5fae8c"/>${box(222, 94, 64, 9, DK3)}<path d="M222 103H286L280 114H228Z" fill="#8fcab0"/>
    <rect x="220" y="140" width="68" height="50" rx="8" fill="${DK2}"/><rect x="225" y="144" width="58" height="42" rx="5" fill="#4f7fa8"/>${ln('M245 156q6 9 0 18M253 151q10 14 0 28M261 146q14 19 0 38', WHITE, 3.4)}
    ${coin(140, 38, 20, S, '', {})}${av(166, 38, 192, 38, TIP, 8)}
    <path d="M116 88L162 84L164 110L118 114Z" fill="#b9ad84"/><path d="M114 85L160 81L162 107L116 111Z" fill="#e3dcb8"/><path d="M118 88.500L157 85L158.600 104L119.600 107.500Z" fill="none" stroke="#b9ad84" stroke-width="1.500"/><circle cx="138" cy="96" r="7" fill="#b9ad84"/>${av(168, 96, 194, 96, TIP, 8)}
    <rect x="114" y="150" width="36" height="24" rx="3" transform="rotate(-10 132 162)" fill="#e5b844"/><path d="M115 158L150 152" stroke="#8a6449" stroke-width="5"/><rect x="138" y="141" width="24" height="44" rx="4" fill="${DK3}"/><rect x="141" y="146" width="18" height="33" rx="1.500" fill="#8fc0dc"/>${av(168, 164, 194, 164, TIP, 8)}
    ${tg(66, 38, 'こうか', null, null, 14)}${tg(66, 97, 'おさつ', null, null, 14)}${tg(57, 163, 'カード・スマホ', null, null, 12.5)}
    ${C('いれぐちは いくつ？', HI, 18)}`);

  // ===== じはんきの ことば =====
  const W3 = (a, b, c) => `${box(0, 0, 106, 208, a)}${box(106, 0, 107, 208, b)}${box(213, 0, 107, 208, c)}`;
  add('vnd-w-parts', '320 246', '「じどう（ひとりでに うごく）」＋「はんばい（うる）」＋「き（きかい）」', `
    ${W3('#c9d6db', '#f3dcc0', '#cfe5ec')}${box(0, 164, 106, 44, '#a9b9c0')}${box(106, 164, 107, 44, '#d9b98f')}${box(213, 164, 107, 44, '#c9bca2')}
    <rect x="14" y="44" width="78" height="120" rx="5" fill="#5fae8c"/>${box(20, 50, 66, 108, DK2)}${gear(40, 76, 16, 9, '#dcb95a', '#a98634')}${gear(64, 92, 13, 8, '#c3cbcd', '#8a9a9f')}${ln('M26 60A21 21 0 0 1 52 58', WHITE, 3)}<path d="M59 64L48 62L55 53Z" fill="${WHITE}"/>
    <path d="M24 134L82 150V158H24Z" fill="#8a9a9f"/><g transform="rotate(15 46 132)">${lie(36, 120, 26, 16, CS[0])}</g>${av(66, 134, 82, 139, WHITE, 5)}
    <path d="M106 100V84L136 80Q146 80 144 88L134 96Q124 102 106 100Z" fill="${SK}"/>${coin(147, 80, 11)}${box(106, 80, 10, 24, '#6a98bd')}
    <path d="M213 144V122L184 124Q174 126 176 134L188 142Z" fill="${SK}"/>${box(203, 120, 10, 26, '#e58f86')}${can(173, 142, '#e09d62', '#c97f3e', 0)}
    ${av(152, 104, 176, 104, TIP, 6)}${av(158, 122, 134, 122, TIP, 6)}
    ${shadow(268, 166, 40, 4)}${mm(238, 44, 1.32)}
    ${tg(53, 22, 'じどう', null, null, 16)}${tg(159.5, 22, 'はんばい', null, null, 16)}${tg(266.5, 22, 'き', null, null, 16)}
    ${plus(106, 22)}${plus(213, 22)}
    ${tg(53, 187, 'ひとりでに', null, null, 13.5)}${tg(159.5, 187, 'うる', null, null, 13.5)}${tg(266.5, 187, 'きかい', null, null, 13.5)}
    ${C('3つの ことばの くみあわせ', WC, 18)}`);

  {
    const sg = (x, man) => `<rect x="${x}" y="36" width="122" height="54" rx="5" fill="#6b4526"/><rect x="${x + 4}" y="40" width="114" height="46" rx="3" fill="#f6ecd2"/><g class="lb">${T(x + (man ? 28 : 34), 71, 'じ', 24, INK, 'middle', 700)}${T(x + 86, 71, 'どう', 24, INK, 'middle', 700)}</g>${man ? `<path d="M${x + 57} 48L${x + 45} 66M${x + 52} 57V80" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>` : ''}`;
    add('vnd-w-meiji', '320 246', 'いまは「うごく」の じを つかう「じどう」。めいじの なまえは、ひとが「はたらく」の じを つかった「じどう」だった', `
      ${halves('#e6d3ae', '#cfe5ec', '')}<path d="M0 104H159M0 140H159M30 96v80M130 96v80" stroke="#c7a878" stroke-width="3"/>${box(0, 176, 159, 32, '#b59a78')}${box(161, 176, 159, 32, '#b9bfbd')}
      ${sg(18, 1)}${sg(180, 0)}
      ${shadow(52, 199, 36, 4)}${wood(22, 100, 0.63)}
      ${shadow(120, 202, 18, 3)}${stand([118, 201], 1.38, { robe: '#5f7f9a', obi: '#8a4a38', hair: '#3f3a36', flip: -1, armN: [[1, -13], [8, -8], [15, -12]] })}
      ${shadow(214, 200, 34, 4)}${mm(186, 100, 1.1)}${gear(270, 134, 22, 10, '#dcb95a', '#a98634')}${gear(294, 164, 14, 8, '#a3aeb1', '#6f7f87')}<path d="M246 120A28 28 0 0 1 276 104" stroke="${TIP}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M288 106L274 111L275 97Z" fill="${TIP}"/>
      ${tg(79, 18, 'めいじ：はたらく', null, null, 13.5)}${tg(241, 18, 'いま：うごく', null, null, 13.5)}
      ${tg(111, 114, 'ひとの かたち', 70, 70, 11.5, RED)}
      ${C('むかしは ひとが「はたらく」の じ', WC, 16.5)}`);
  }

  {
    const stall = (x, y, w) => `<path d="M${x} ${y}h${w}v9h${-w}z" fill="#a97b55"/><path d="M${x} ${y}h${w}v3h${-w}z" fill="#c79a72"/>`;
    add('vnd-w-vend', '320 246', 'ラテンごの ウェヌム（うりもの）と ダーレ（あたえる）が くっついて ウェンデレ（うる）、そこから えいごの ベンド', `
      ${box(0, 0, 159, 103, '#ecd9ab')}${box(161, 0, 159, 103, '#e3c99a')}${box(0, 105, 159, 103, '#d9c3a0')}${box(161, 105, 159, 103, '#cfe5ec')}${box(159, 0, 2, 208, WHITE)}${box(0, 103, 320, 2, WHITE)}
      ${stall(8, 86, 142)}${box(16, 95, 6, 8, '#8a6446')}${box(136, 95, 6, 8, '#8a6446')}${jar(30, 86, 1.25)}${jar(64, 86, 1.05, '#a95f45', '#7d4030')}<path d="M88 70H140L134 86H94Z" fill="#b58d5a"/><path d="M88 70H140L139 74H89Z" fill="#d6b078"/>${rep(5, i => `<circle cx="${96 + i * 9}" cy="66" r="6" fill="${i % 2 ? '#c9634e' : '#e5a044'}"/>`)}
      <path d="M161 74L200 66Q222 60 238 70L236 80Q222 84 206 84L161 98Z" fill="${SK}"/><path d="M161 68L184 63V92L161 101Z" fill="#f3ead6"/>${jar(224, 71, 0.95)}<path d="M205 66Q222 78 240 70L236 82Q216 88 202 78Z" fill="#e8b993"/>${av(252, 60, 296, 60, TIP, 10)}
      ${box(0, 190, 159, 18, '#b99b70')}${stand([40, 200], 1.2, { robe: '#efe3c8', obi: '#c9634e', hair: '#5a4334', happy: true, armN: [[1, -13], [9, -12], [17, -15]] })}${stand([118, 200], 1.2, { robe: '#8fa6bd', obi: '#efe3c8', hair: '#4a3b30', long: true, flip: -1, armN: [[1, -13], [9, -12], [16, -14]] })}${jar(69, 172, 0.66)}${coin(94, 159, 5, G)}
      ${box(161, 190, 159, 18, '#c9bca2')}${mm(194, 135, 0.7)}${stand([258, 201], 1.25, { ...KID, flip: -1, happy: true, armN: POINT })}
      ${tg(76, 16, 'ウェヌム ＝ うりもの', null, null, 12.5)}${tg(244, 16, 'ダーレ ＝ あたえる', null, null, 12.5)}
      ${tg(68, 121, 'ウェンデレ ＝ うる', null, null, 12)}${tg(242, 121, 'ベンド ＝ うる', null, null, 13)}
      ${plus(160, 46, 12)}${av(178, 90, 146, 119, TIP, 8)}${av(144, 168, 180, 168, TIP, 8)}
      ${tg(80, 197, 'ラテンご', null, null, 11.5)}${tg(291, 197, 'えいご', null, null, 11.5)}
      ${C('うりものとして さしだす', WC, 18)}`);
  }

  {
    const book = (x, y, s, l) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 4L0 10L44 4V-46L0 -40L-44 -46Z" fill="#8a4a38"/><path d="M0 6Q-20 -4 -40 0V-48Q-20 -52 0 -42Z" fill="#f6ecd2"/><path d="M0 6Q20 -4 40 0V-48Q20 -52 0 -42Z" fill="#e8d9b4"/>${ln('M-34 -40q14 -2 28 4M-34 -31q14 -2 28 4M-34 -22q14 -2 28 4M-34 -13q14 -2 28 4M6 -36q14 -6 28 -4M6 -9q14 -6 28 -4', '#b9a678', 2)}<path d="M6 -28Q20 -33 34 -31V-18Q20 -20 6 -15Z" fill="${l}"/></g>`;
    add('vnd-w-1889', '320 246', 'ことばの きろく。1613ねんに ベンド、1888ねんに ガムの きかい、1889ねんに ベンディング・マシーン', `
      ${W3('#dcc59a', '#cfe0e6', '#e3d2b0')}${box(105, 0, 2, 208, WHITE)}${box(212, 0, 2, 208, WHITE)}${box(0, 134, 105, 74, '#8f6238')}${box(0, 134, 105, 5, '#b5844f')}${box(107, 134, 105, 74, '#a97b55')}${box(214, 134, 106, 74, '#a5744a')}${box(214, 134, 106, 5, '#c79a72')}
      ${book(50, 128, 0.98, '#c9634e')}<path d="M86 104Q78 66 96 44Q102 72 90 106Z" fill="${WHITE}"/><path d="M88 108L95 52" stroke="#a3aeb1" stroke-width="1.500"/><path d="M80 116H98L101 134H77Z" fill="${DK3}"/><path d="M80 116H98V119H80Z" fill="#5d6c75"/>
      <path d="M107 50H212V58H107Z" fill="#8a6446"/><path d="${rep(7, i => `M${107 + i * 15} 58l7.500 9l7.500 -9z`)}" fill="#6b4526"/>${shadow(162, 154, 32, 4)}${iron(133, 62, 0.82, ['#b5483c', '#e08a76', '#8a3329'], 'ガム', `${box(12, 42, 26, 26, '#e9f5f7')}${rep(3, i => rep(4, j => box(14 + i * 8, 44 + j * 6, 6, 4, ['#e5b844', '#e3aab2', '#8fb59c'][i])))}`)}
      ${book(267, 128, 1.06, '#5fae8c')}
      ${tg(52, 22, '1613ねん', null, null, 14)}${tg(159.5, 22, '1888ねん', null, null, 14)}${tg(267, 22, '1889ねん', null, null, 14)}
      ${next(103, 90)}${next(210, 90)}
      ${tg(52, 172, 'ベンド', null, null, 14)}${tg(159.5, 172, 'ガムの きかい', null, null, 12.5)}${tg(267, 162, 'ベンディング・', null, null, 12)}${tg(267, 185, 'マシーン', null, null, 13)}
      ${C('きかいの すぐ あとに ことば', WC, 18)}`);
  }

  add('vnd-w-venal', '320 246', 'おなじ ウェヌム（うりもの）から、えいごの ビーナル（おかねで うごく）も うまれた', `
    ${bg(246, SKY)}<path d="M0 132Q80 118 160 130T320 126V160H0Z" fill="#a9c79a"/>${box(0, 146, 320, 62, '#a5805a')}${box(0, 146, 320, 5, '#7fa86f')}<path d="M20 178h14M290 168h12M56 196h10M272 196h16" stroke="#8a6646" stroke-width="6" stroke-linecap="round"/>
    ${ln('M160 150Q130 160 96 176M160 150Q190 160 228 178M160 150V170', '#7d5638', 9)}
    <path d="M148 154Q154 130 152 112Q134 100 104 84L110 74Q142 88 160 104Q178 88 210 74L216 84Q186 100 168 112Q166 130 172 154Z" fill="#8a6449"/><path d="M148 154Q154 130 152 112Q134 100 104 84L107 79Q142 94 158 110V154Z" fill="#a97b55"/>
    <circle cx="76" cy="66" r="60" fill="#5f9f7f"/><circle cx="68" cy="58" r="48" fill="#79b394"/><circle cx="244" cy="66" r="60" fill="#5f9f7f"/><circle cx="236" cy="58" r="48" fill="#79b394"/>
    ${mm(56, 32, 0.76)}
    ${stand([262, 105], 1.25, { top: '#e09d62', bottom: '#4a4f5c', hair: '#3f3a36', flip: -1, happy: true, armN: [[1, -13], [9, -13], [15, -16]], legN: [[1, 0], [6, 8], [5, 17]], legF: [[-1, 0], [-4, 9], [-9, 16]] })}${coin(224, 62, 10, G)}${coin(214, 75, 10, G)}
    ${tg(76, 17, 'ベンド', null, null, 14)}${tg(244, 17, 'ビーナル', null, null, 14)}
    ${tg(76, 116, 'うる', null, null, 13)}${tg(246, 116, 'おかねで うごく', null, null, 12.5)}
    <rect x="76" y="166" width="168" height="34" rx="8" fill="#6b4526"/><rect x="79" y="168" width="162" height="28" rx="6" fill="#f6ecd2"/><g class="lb">${T(160, 187.500, 'ウェヌム ＝ うりもの', 14, INK, 'middle', 700)}</g>
    ${C('おなじ ねっこの ことば', WC, 18)}`);

  add('vnd-w-vendor', '320 246', 'じはんきの せかいでは、きかいを「ベンダー」と よぶ ことが ある', `
    ${wall(172, 44)}${shadow(66, 201, 60, 5)}${machine(10, 28, 0.78)}
    ${box(222, 92, 98, 86, '#e5b844')}${box(222, 92, 98, 7, '#f0d27c')}${box(222, 168, 98, 10, '#c4972c')}${box(232, 106, 88, 54, '#8a6a2a')}${rep(3, i => rep(2, j => box(236 + i * 28, 110 + j * 25, 25, 22, ['#c9a27c', '#b58d66'][(i + j) % 2]) + box(246 + i * 28, 110 + j * 25, 5, 22, '#e6d2b0')))}<circle cx="282" cy="182" r="16" fill="${DK3}"/><circle cx="282" cy="182" r="7" fill="#a3aeb1"/>
    ${shadow(178, 204, 26, 3)}${stand([178, 203], 2.1, { top: '#5f9f7f', bottom: '#46806a', hair: '#3f3a36', flip: -1, happy: true, armN: [[1, -13], [9, -14], [16, -18]], ex: '<path d="M-8.500 -29Q-10 -37 1 -37Q12 -37 10.500 -31L15 -28.500H-8.500Z" fill="#46806a"/>' })}
    ${say(160, 12, 132, 44, 'ベンダー', 192, 92, 21)}${tg(60, 16, 'じはんき', 60, 32, 13)}
    ${C('ぎょうかいの よびかた ベンダー', WC, 17)}`);

  {
    const svc = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M49 2L55 5V87L49 90Z" fill="#7f97b0"/><rect width="50" height="90" rx="2.500" fill="#dfe6ee"/><path d="M2 0H48L50 2V8H0V2Z" fill="#6a98bd"/><rect x="6" y="14" width="38" height="28" rx="2" fill="${DK2}"/>${box(9, 17, 32, 22, '#8fc0dc')}${box(13, 22, 24, 4, WHITE)}${box(13, 29, 11, 6, '#e5b844')}${box(26, 29, 11, 6, '#5fae8c')}${box(8, 48, 16, 16, '#c3cbcd')}${box(15, 51, 2.500, 10, INK)}${box(28, 48, 15, 16, '#c3cbcd')}${box(31, 54, 9, 3, INK)}${box(8, 70, 34, 11, DK3)}${box(16, 68, 14, 9, WHITE)}</g>`;
    add('vnd-w-count', '320 246', 'しなものを うる じはんきと、サービスを うる じどうサービスきを あわせて かぞえる。2023ねんの おわりに 393まんだい', `
      ${bg(246, '#e9dcc6')}${rep(5, i => box(i * 64, 0, 62, 60, i % 2 ? '#e2cfb1' : '#ddc9a8'))}${box(0, 122, 320, 86, '#c9bca2')}${box(0, 122, 320, 3, '#ab9d82')}
      ${shadow(84, 142, 50, 4)}${mm(26, 36, 1.16)}${mm(86, 36, 1.16, { c: '#d9e4ea', hi: '#c9634e', hot: () => false })}${shadow(238, 142, 50, 4)}${svc(180, 36, 1.16)}${svc(240, 36, 1.16)}
      ${plus(161, 90, 14)}
      <path d="M26 148V156H306V148" stroke="${WC}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M150 155H182L166 170Z" fill="${WC}"/>
      ${tg(84, 18, 'しなものを うる', null, null, 13.5)}${tg(238, 18, 'サービスを うる', null, null, 13.5)}
      <rect x="24" y="168" width="272" height="34" rx="12" fill="${WHITE}"/><g class="lb">${T(38, 190, '2023ねんの おわり', 12.5, INK, 'start')}${T(284, 193, '393まんだい', 19, RED, 'end', 700)}</g>
      ${C('あわせて かぞえる', WC, 18)}`);
  }

  {
    const btl = (x, y, c) => `<path d="M${x - 5} ${y}V${y - 13}L${x - 2} ${y - 18}V${y - 24}H${x + 2}V${y - 18}L${x + 5} ${y - 13}V${y}Z" fill="${c}"/>${box(x - 5, y - 11, 10, 7, '#efe3c8')}`;
    add('vnd-w-law', '320 246', 'くにの きまりの なかの じどうはんばいき。おさけの じどうはんばいき、しょうエネほうの とくていきき', `
      ${bg(246, '#a5744a')}<path d="M0 60H320M0 130H320" stroke="#95653e" stroke-width="3"/><path d="M6 16L160 22L314 16V204L160 206L6 204Z" fill="#6f3a3f"/><path d="M160 200Q90 190 12 198V10Q90 4 160 14Z" fill="#f3e6c8"/><path d="M160 200Q230 190 308 198V10Q230 4 160 14Z" fill="#e9dab6"/><path d="M160 14V200Q148 196 142 196V11Z" fill="#cdb98f" opacity=".6"/>
      ${shadow(56, 160, 36, 4)}<path d="M84 72L90 75V157L84 160Z" fill="#8a8577"/><rect x="28" y="70" width="58" height="90" rx="3" fill="#dcd4c0"/>${box(28, 70, 58, 13, '#7b4a5e')}${box(33, 87, 48, 34, '#fbf0cf')}${[41, 51, 63, 73].map((x, i) => btl(x, 116, ['#5a7d4f', '#7d5638'][i % 2])).join('')}${box(33, 116, 48, 5, '#c3b48f')}${box(33, 127, 22, 12, '#b9a9c2')}${box(62, 127, 18, 12, '#c3cbcd')}${box(33, 145, 36, 9, DK3)}
      ${stand([120, 160], 1.45, { top: '#4a4f5c', bottom: '#3a4150', hair: '#3f3a36', flip: -1, armN: [[1, -12], [6, -7], [11, -11]], ex: '<path d="M10 -19l9 3l-4 11l-9 -3z" fill="#fffdf8"/><path d="M11 -15l5 1.800M10 -12l5 1.800" stroke="#3a3833" stroke-width="1"/>' })}
      ${shadow(216, 160, 36, 4)}${mm(186, 70, 1)}${bolt(268, 112, 1.5, '#e5a92f')}${av(290, 92, 290, 130, '#4f9a6b', 8)}
      ${tg(82, 28, 'おさけの', null, null, 13)}${tg(82, 52, 'じどうはんばいき', null, null, 13)}${tg(236, 28, 'しょうエネほう', null, null, 13)}${tg(236, 52, 'とくてい きき', null, null, 13)}
      ${tg(82, 180, 'こくぜいちょう', null, null, 13)}${tg(236, 180, 'のみものの じはんき', null, null, 12.5)}
      ${C('くにの きまりの なかの ことば', WC, 18)}`);
  }

  {
    const lens = (x, y, r, a, t) => `<path d="M${n1(x + r * Math.cos(a))} ${n1(y + r * Math.sin(a))}L${n1(x + (r + 26) * Math.cos(a))} ${n1(y + (r + 26) * Math.sin(a))}" stroke="#36506b" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#dcb95a"/><circle cx="${x}" cy="${y}" r="${r}" fill="#e9f5f7"/>${t}`;
    add('vnd-w-look', '320 246', 'じはんきの からだや おかねの いれぐちの まわりに かいて ある ことばを さがす', `
      ${wall(172, 40)}${shadow(246, 202, 72, 5)}${machine(176, 6, 0.9)}${rep(3, i => box(190 + i * 20, 121 + 6, 14, 4, WHITE))}
      ${lens(214, 134, 25, 2.45, `<path d="M191 143Q203 132 214 141T237 143Q230 157 214 157T191 143Z" fill="#6a98bd"/><g class="lb">${T(214, 135, '〇〇〇', 14.5, INK, 'middle', 700)}</g>`)}
      ${lens(282, 134, 23, 0.85, `<circle cx="274" cy="146" r="7" fill="#a3aeb1"/><path d="M274 141V151" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${box(285, 143, 13, 5, INK)}<g class="lb">${T(282, 131, '〇〇', 14.5, INK, 'middle', 700)}</g>`)}
      ${shadow(66, 204, 30, 4)}${stand([66, 203], 2.3, { ...KID, happy: true, armN: [[1, -13], [10, -13], [18, -19]] })}
      ${say(10, 12, 146, 42, 'なんて かいて ある？', 82, 84, 13.5)}
      ${tg(132, 86, 'からだ', 199, 143, 12.5)}${tg(134, 192, 'いれぐち', 274, 148, 12.5)}
      ${C('かいて ある ことばを さがす', WC, 18)}`);
  }

  // ===== ブランコの きほん =====
  {
    const A = 27, L = 108;
    add('sga-pendulum', '320 246', 'ブランコは ふりこと おなじ。いって かえる じかんは、くさりの ながさで きまる', `
      ${park(246, 140)}${box(161, 0, 159, 208, '#f3e6d6')}${box(161, 170, 159, 38, '#c9a27c')}${box(161, 167, 159, 4, WHITE)}${sand(180).replace(/320/g, '159').replace('Q240', 'Q120')}${box(159, 0, 2, 208, WHITE)}
      ${AF(80, 30, 192, 56)}<g opacity=".3">${swing(80, 30, -A, L, 1.4, { ...SIDE, empty: 1 })}</g>${shadow(128, 194, 20, 3)}${swing(80, 30, A, L, 1.25, { ...SIDE, top: '#6a98bd', happy: true })}${hub(80, 30)}
      ${arc(80, 30, 132, -20, 20, WHITE, 3)}
      <path d="M176 194V26H252" stroke="#8a6446" stroke-width="8" fill="none" stroke-linejoin="round"/>${box(168, 190, 60, 8, '#6b4526')}
      <g opacity=".3"><path d="M240 30L${n1(240 - L * Math.sin(A * R))} ${n1(30 + L * Math.cos(A * R))}" stroke="${INK}" stroke-width="2"/><circle cx="${n1(240 - L * Math.sin(A * R))}" cy="${n1(30 + L * Math.cos(A * R))}" r="12" fill="#c9634e"/></g>
      <path d="M240 30L${n1(240 + L * Math.sin(A * R))} ${n1(30 + L * Math.cos(A * R))}" stroke="${INK}" stroke-width="2"/><circle cx="${n1(240 + L * Math.sin(A * R))}" cy="${n1(30 + L * Math.cos(A * R))}" r="12" fill="#c9634e"/><circle cx="${n1(236 + L * Math.sin(A * R))}" cy="${n1(26 + L * Math.cos(A * R))}" r="5" fill="#e08a76"/><circle cx="240" cy="29" r="4" fill="#6b4526"/>
      ${arc(240, 30, 132, -20, 20, TIP, 3)}
      ${plus(160, 78, 14, '＝')}${tg(134, 40, 'ながさ', 100, 69, 11.5)}${tg(290, 40, 'ながさ', 260, 69, 11.5)}
      ${tg(80, 194, 'ブランコ', null, null, 13)}${tg(262, 188, 'ふりこ', null, null, 13)}
      ${C('ブランコは ふりこ', PK, 18)}`);
  }

  add('sga-age', '320 246', 'こうえんの ゆうぐは、おもに 3さいから 12さいくらいが つかう ことが まえ。おさない こは おとなが みまもる', `
    ${park(246, 120)}${tree(162, 134, 1.1)}${sand(176)}
    ${shadow(84, 192, 30, 3)}${shadow(236, 194, 34, 3)}
    ${leg(20, 44, 10, 186)}${leg(300, 44, 310, 186)}${beam(18, 44, 302, 44)}
    ${fsw(100, 48, 104, 1.35, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}${fsw(226, 48, 100, 1.85, { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' })}
    ${person(52, 192, 2.2, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36' })}
    ${tg(92, 20, '3〜6さい おとなが みまもる', null, null, 11.5)}${tg(252, 20, '12さいくらいまで', null, null, 12.5)}
    ${C('3さいから 12さいくらいが つかう', PK, 17)}`);

  {
    const G0 = 190, k = 1.75, a35 = n1(G0 - 35 * k), a45 = n1(G0 - 45 * k);
    add('sga-clearance', '320 246', 'まえと うしろに ゆれる ブランコは、すわった ときの いすの したと じめんの あいだを 35センチを きじゅんに、45センチまで', `
      ${park(246, 112)}${tree(30, 128, 1.2)}${sand(G0 - 3)}${box(0, G0 - 1, 320, 2, '#a98c58')}
      ${shadow(112, 196, 40, 3)}${ln(`M104 ${a35 - 8}V0`, '#5d6c75', 5, ' stroke-dasharray="9 5"').replace(/ stroke-linecap="round"/, '')}${rider(104, a35 - 14, 2.9, { top: '#6a98bd', armN: [[0, -13], [-5, -7], [0.4, -9]], legN: [[1, 1], [11, 1], [12, 10]], legF: [[0, 0], [10, 1], [11, 10]] })}<path d="M104 ${a35 - 8}V${a35 - 56}" stroke="#5d6c75" stroke-width="5" stroke-dasharray="9 5"/><circle cx="105" cy="${a35 - 40}" r="7.500" fill="${SK}"/><rect x="72" y="${a35 - 9}" width="66" height="9" rx="3" fill="#a97b55"/><rect x="72" y="${a35 - 9}" width="66" height="4" rx="2" fill="#c9a27c"/>
      ${box(170, a35, 56, 55 * 0 + G0 - a35, RED).replace('/>', ' opacity=".16"/>')}${dash(`M140 ${a35}H236`, RED, 2)}${dash(`M168 ${a45}H236`, '#3f6f94', 2)}
      ${av(198, a35 + 18, 198, a35 + 1, RED, 7)}${av(198, G0 - 18, 198, G0 - 1, RED, 7)}${box(196.500, a35 + 14, 3, 32, RED)}
      ${box(236, G0 - 60 * k, 22, 60 * k, '#e5b844')}${box(236, G0 - 60 * k, 4, 60 * k, '#f3d98a')}<path d="${rep(12, i => `M258 ${n1(G0 - (i * 5 + 5) * k)}h${(i + 1) % 2 ? -7 : -11}`)}" stroke="${INK}" stroke-width="1.500"/>
      <g class="lb"><path d="M258 ${a35}H270M258 ${a45}H270" stroke="${INK}" stroke-width="1.500"/>${T(270, a45 - 2, '45まで', 13, '#2f5a80', 'start', 700)}${T(273, a35 + 9, '35', 20, RED, 'start', 700)}${T(273, a35 + 26, 'センチ', 13, RED, 'start', 700)}</g>
      ${tg(56, 160, 'いすの した', 88, a35, 13)}${tg(52, 198, 'じめん', null, null, 12.5)}
      ${C('いすの したの すきま', PK, 18)}`);
  }

  add('sga-seat', '320 246', 'ゆれる いすが ぶつかると おおけがに なる。ぶつかった ときの いたさを へらす かたちや そざいの いすに する。おもい はこがたは しんちょうに', `
    ${halves('#cfe3c4', '#dcebee', '')}<path d="M161 130Q240 112 320 128V208H161Z" fill="#a9c79a"/>${box(161, 180, 159, 28, '#d9c08f')}
    <path d="M54 0L48 104M132 0L138 104" stroke="#5d6c75" stroke-width="7" stroke-dasharray="11 4"/><circle cx="48" cy="106" r="7" fill="#8a9a9f"/><circle cx="138" cy="106" r="7" fill="#8a9a9f"/>
    <path d="M34 112Q34 104 44 104Q66 105 76 116Q90 134 104 116Q114 105 144 104Q152 104 152 112V122Q152 134 140 134Q120 134 104 144Q90 152 76 144Q60 134 46 134Q34 134 34 122Z" fill="#3f6f94"/><path d="M34 112Q34 104 44 104Q66 105 76 116Q90 134 104 116Q114 105 144 104Q152 104 152 112Q120 112 106 126Q90 142 74 126Q60 112 34 112Z" fill="#7fa9c9"/>
    <g transform="rotate(90 90 126)">${hand(90, 126, 0.85)}</g>
    ${mark(30, 74, true, 13)}
    ${leg(186, 50, 172, 192)}${leg(298, 50, 312, 192)}${beam(184, 50, 300, 50)}
    ${shadow(242, 192, 50, 4)}<path d="M200 54V112M284 54V112" stroke="#5d6c75" stroke-width="4"/>
    <path d="M192 108H292V170Q292 176 286 176H198Q192 176 192 170Z" fill="#a97b55"/><path d="M200 116H284V146H200Z" fill="#7d5638"/><path d="M200 126H214V146H200ZM270 126H284V146H270Z" fill="#c9a27c"/>${box(200, 146, 84, 5, '#c9a27c')}<path d="M192 108H292V114H192Z" fill="#c9a27c"/><path d="M192 160H292" stroke="#8a6446" stroke-width="3"/>
    <path d="M242 66L258 94H226Z" fill="#f2c84b" stroke="#f2c84b" stroke-width="5" stroke-linejoin="round"/><path d="M242 75V84M242 90V90.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    ${tg(90, 170, 'やわらかい いす', null, null, 14)}${tg(241, 20, 'おもい はこがた', null, null, 13.5)}${tg(241, 194, 'しんちょうに', null, null, 13.5)}
    ${C('ぶつかっても いたく ない いす', PK, 17)}`);

  {
    // くさりの わ。t は はしの ふとさ（12 が もと、8 が すりへり）
    const ring = (x, y, t, [c, l, d]) => `<path fill-rule="evenodd" d="M${x - 20} ${y + 20}A20 20 0 0 1 ${x + 20} ${y + 20}V${y + 44}A20 20 0 0 1 ${x - 20} ${y + 44}ZM${x - 8} ${y + 8 + t}A8 8 0 0 1 ${x + 8} ${y + 8 + t}V${y + 56 - t}A8 8 0 0 1 ${x - 8} ${y + 56 - t}Z" fill="${c}"/>${ln(`M${x - 15.5} ${y + 44}V${y + 20}A15.500 15.500 0 0 1 ${x - 6} ${y + 6}`, l, 3)}${ln(`M${x + 17} ${y + 24}V${y + 46}`, d, 3)}`;
    const side = (x, y, h, t, [c, l, d]) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="6" fill="${c}"/>${box(x + 2, y + 6, 3, h - 12, d)}${box(x - 4, y + 6, 2.5, h - 12, l)}${t}`;
    const chain = (x, t, k) => { const e = 12 - t, p = 64 - 2 * t; return side(x, -30, 30 + 10 + t, '', k) + ring(x, 10, t, k) + side(x, 10 + 64 - t - 12, 12 + 2 * t + 28, '', k) + ring(x, 10 + 64 + 16 + 0, t, k) + side(x, 90 + 64 - t - 12, 70, '', k); };
    add('sga-wear', '320 246', 'つるす かなぐや くさりは うごく たびに すりへる。もとの ふとさの 3ぶんの1 いじょう へったら なおす。3〜5ねんで とりかえる めやす', `
      ${bg(246, '#cfe3ec')}<path d="M0 150Q80 136 160 148T320 144V208H0Z" fill="#b5d2ac"/>${box(206, 0, 114, 208, '#ecdcb8')}${box(206, 0, 3, 208, '#cdb98f')}
      ${chain(54, 12, ['#a3b1b8', '#e3eaed', '#74848c'])}${chain(152, 7, ['#a98a72', '#d6bda6', '#7d5f49'])}
      <circle cx="152" cy="84" r="27" fill="none" stroke="${RED}" stroke-width="4"/>
      ${box(222, 62, 26, 66, '#a3b1b8')}${box(222, 62, 26, 22, '#c3cdd2')}${box(222, 106, 26, 22, '#74848c')}
      ${box(276, 84, 26, 44, '#a98a72')}${box(276, 106, 26, 22, '#7d5f49')}<path d="M277 63H301V84H277Z" fill="${WHITE}" fill-opacity=".6" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/>${next(258, 95)}
      <path d="M222 84H248M222 106H248M276 106H302" stroke="${WHITE}" stroke-width="1.500"/>
      ${tg(54, 184, 'あたらしい', null, null, 13)}${tg(152, 184, 'すりへった', null, null, 13, RED)}
      ${tg(263, 20, 'もとの ふとさ', null, null, 12)}${ln('M235 32V54', INK, 1.5)}<path d="M235 60l-5 -8h10z" fill="${INK}"/>
      <g class="lb">${T(263, 148, '3ぶんの1 へったら', 11.5, RED, 'middle', 700)}${T(263, 164, 'なおす', 13, RED, 'middle', 700)}</g>
      <path d="M218 171H310" stroke="#cdb98f" stroke-width="2"/><g class="lb">${T(263, 186, '3〜5ねんで', 13, INK, 'middle', 700)}${T(263, 202, 'とりかえ', 13, INK, 'middle', 700)}</g>
      ${C('くさりは すりへる', PK, 18)}`);
  }

  {
    const palm = (x, y) => `<path d="M${x - 60} ${y + 2}L${x} ${y}Q${x + 4} ${y - 4} ${x + 12} ${y - 1}L${x + 50} ${y + 1}Q${x + 57} ${y + 3} ${x + 54} ${y + 8}Q${x + 56} ${y + 14} ${x + 48} ${y + 17}L${x} ${y + 19}L${x - 60} ${y + 17}Z" fill="${SK}"/>${ln(`M${x + 18} ${y + 5.5}H${x + 52}M${x + 18} ${y + 10}H${x + 53}M${x + 18} ${y + 14}H${x + 50}`, '#dba680', 1.3)}`;
    const inset = (x, y, r, a, dy) => `<g transform="translate(${n1(x * 0.14)} ${dy}) scale(.86)"><circle cx="${x}" cy="${y}" r="${r + 3}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#a9cbdb"/>${a}</g>`;
    add('sga-look', '320 246', 'いすの したと じめんの すきまに てを ひろげて、てのひら なんこぶんか くらべる。くさりの ねじれや かなぐも みる', `
      ${park(246, 100)}${sand(187)}${box(0, 187, 320, 3, '#a98c58')}
      <path d="M96 0V104M180 0V104" stroke="#5d6c75" stroke-width="5" stroke-dasharray="9 3.500"/><rect x="80" y="100" width="116" height="13" rx="5" fill="#a97b55"/><rect x="80" y="100" width="116" height="6" rx="3" fill="#c9a27c"/>
      ${palm(110, 168)}${palm(110, 148)}${box(0, 146, 52, 42, '#6a98bd')}${box(0, 146, 52, 8, '#8fb7d3')}${box(0, 166, 52, 2, '#4f7fa8')}
      <path d="M106 146V130Q106 127 109 127H160Q164 127 164 131V143Q164 146 160 146Z" fill="${WHITE}" fill-opacity=".55" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/>
      ${ln('M188 116V184M182 116H194M182 184H194', RED, 2.6)}<g class="lb">${T(200, 158, '？', 22, RED, 'start', 700)}</g>
      ${inset(270, 48, 30, `<path d="M241 40A30 30 0 0 1 299 40Z" fill="#4f7fa8"/><path d="M243 32H297V38H242Z" fill="#7fa9c9"/>${box(262, 34, 16, 16, '#8a9a9f')}<circle cx="270" cy="52" r="8" fill="none" stroke="${DK}" stroke-width="5"/>${ln('M270 58V74', DK, 5)}`, 1)}
      ${inset(270, 130, 30, `${ln('M260 102Q260 116 270 122T280 138T272 150T262 158M280 102Q280 116 270 122T260 138T268 150T278 158', DK, 5, ' stroke-dasharray="7 5"')}`, 16)}
      ${tg(270, 84, 'かなぐ', null, null, 12.5)}${tg(270, 169, 'ねじれ', null, null, 12.5)}
      <rect x="6" y="10" width="138" height="46" rx="14" fill="${WHITE}"/><path d="M52 54L70 142L70 54Z" fill="${WHITE}"/><g class="lb">${T(75, 30, 'てのひら', 14, INK, 'middle', 700)}${T(75, 48, 'なんこぶん？', 14, INK, 'middle', 700)}</g>
      ${C('すきまを はかって みよう', PK, 18)}`);
  }

  // ===== ふりこの リズム =====
  {
    const P = [78, 62], L = 92, a = 24, e = at(...P, a, L).map(n1), BRD = '#3f6b5c';
    add('sgp-formula', '320 246', 'ふりこの 1おうふくの じかんは、ひもの ながさと じゅうりょくだけで きまる しき。おもさは しきに でて こない', `
      ${bg(246, '#efe0c8')}${box(0, 10, 320, 184, '#a97b55')}${box(8, 18, 304, 168, BRD)}${box(8, 18, 304, 4, '#33584b')}${box(0, 186, 320, 8, '#c79a72')}${box(0, 194, 320, 14, '#8a6446')}${box(28, 182, 22, 5, WHITE)}${box(56, 182, 16, 5, '#f2cf6b')}
      <g class="lb"><text class="tx" x="160" y="49" text-anchor="middle" style="font-size:25px;fill:#fffdf8;font-weight:700;letter-spacing:1px">T ＝ 2π√(<tspan fill="#f2cf6b">L</tspan> ÷ <tspan fill="#9fd0ea">g</tspan>)</text></g>
      ${ln('M40 62H116', '#e9efe9', 5)}${ln(`M${P.join(' ')}L${e.join(' ')}`, '#f2cf6b', 3)}<circle cx="${e[0]}" cy="${e[1]}" r="11" fill="#c9634e"/><circle cx="${e[0] - 3}" cy="${e[1] - 3}" r="4.500" fill="#e08a76"/>${dash(`M78 66V150`, '#a9c2b8', 1.6)}
      ${arc(...P, 108, -20, 14, '#e9efe9', 2.4)}${av(e[0], e[1] + 12, e[0], e[1] + 36, '#9fd0ea', 6)}
      ${tg(210, 78, 'L：ひもの ながさ', 97, 105, 13)}${tg(214, 110, 'g：じゅうりょく', 115, 167, 13)}
      <g transform="translate(186 158)"><path d="M-15 16L-11 -6H11L15 16Z" fill="#8a9a9f"/><path d="M4 -6H11L15 16H6Z" fill="#6f7f87"/><circle cy="-9" r="5" fill="none" stroke="#8a9a9f" stroke-width="3.500"/></g><path d="M170 141L202 174M202 141L170 174" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
      ${tg(256, 144, 'おもさは', null, null, 13)}${tg(256, 167, 'でて こない', null, null, 13)}
      ${C('じかんは ながさで きまる', PH, 18)}`);
  }

  {
    // 1メートル = 42
    const k = 42, Y = 158, one = (x, m, s, o) => { const y = Y - m * k, a = 12; return `${AF(x, y, 184, [36, 44, 55][m - 1])}<g opacity=".28">${swing(x, y, -a, m * k, s, { ...SIDE, empty: 1 })}</g>${shadow(x + 6, 187, 20, 2.5)}${swing(x, y, a, m * k, s, { ...SIDE, happy: true, ...o })}${hub(x, y, 5)}`; };
    add('sgp-length', '320 246', 'くさりが 1メートルなら やく 2びょう、2メートルなら やく 2.8びょう、3メートルなら やく 3.5びょうで 1おうふく', `
      ${park(246, 130)}${cloud(40, 30, 0.8)}${tree(108, 144, 0.8)}${sand(180)}
      ${one(50, 1, 0.78, { top: '#e5b844', bottom: '#c9634e', long: true })}${one(152, 2, 0.78, { top: '#6a98bd' })}${one(258, 3, 0.78, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36' })}
      ${tg(50, Y - k - 20, '1メートル', null, null, 13)}${tg(152, Y - 2 * k - 20, '2メートル', null, null, 13)}${tg(258, Y - 3 * k - 18, '3メートル', null, null, 13)}
      ${tg(50, 197, 'やく 2びょう', null, null, 12, RED)}${tg(155, 197, 'やく 2.8びょう', null, null, 12, RED)}${tg(262, 197, 'やく 3.5びょう', null, null, 12, RED)}
      ${C('ながい ほど ゆっくり', PH, 18)}`);
  }

  {
    const A = 24, L = 112, one = (x, s, o) => `${AF(x, 34, 190, 52)}<g opacity=".28">${swing(x, 34, -A, L, s, { ...SIDE, empty: 1 })}</g>${shadow(x + 44, 191, 22, 3)}${swing(x, 34, A, L, s, { ...SIDE, happy: true, ...o })}${hub(x, 34)}${arc(x, 34, 136, -20, 20, WHITE, 3)}`;
    add('sgp-weight', '320 246', 'おなじ ながさの ブランコなら、おとなが のっても こどもが のっても、ゆれる リズムは ほぼ おなじ', `
      ${park(246, 132, '#f3e2bd')}${sun(24, 34, 12)}${tree(149, 146, 1)}${sand(182)}
      ${one(74, 1.05, { top: '#e5b844', bottom: '#c9634e', long: true })}${one(224, 1.7, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36' })}
      ${plus(150, 72, 15, '＝')}
      ${tg(74, 14, 'かるい', null, null, 14)}${tg(224, 14, 'おもい', null, null, 14)}${tg(160, 197, 'リズムは ほぼ おなじ', null, null, 13.5)}
      ${C('おもさは かんけい ない', PH, 18)}`);
  }

  {
    const sec = (x, y, r, a, c) => { const p = at(x, y, a, r), q = at(x, y, -a, r); return `<path d="M${x} ${y}L${n1(q[0])} ${n1(q[1])}A${r} ${r} 0 0 0 ${n1(p[0])} ${n1(p[1])}Z" fill="${c}" opacity=".4"/>`; };
    const one = (x, a, L, c, s, o) => `${AF(x, 42, 190, 56)}${sec(x, 42, L, a, c)}${dash(`M${x} 48V${42 + L}`, DK, 1.6)}<g opacity=".3">${swing(x, 42, -a, L, s, { ...SIDE, empty: 1 })}</g>${swing(x, 42, a, L, s, { ...SIDE, happy: true, ...o })}${hub(x, 42)}`;
    add('sgp-amp', '320 246', 'ふれる かくどが 15ど くらいまでの ちいさな ゆれなら、じかんは ほぼ おなじ。とても おおきく ゆれると すこし おそく なる', `
      ${halves('#d3e6ea', '#f3dcc0', '')}<path d="M0 140Q70 124 159 136V208H0Z" fill="#a9c79a"/><path d="M161 138Q240 124 320 136V208H161Z" fill="#c3c58c"/>${box(0, 184, 159, 24, '#d9c08f')}${box(161, 184, 159, 24, '#d9b984')}
      ${one(74, 15, 80, '#5fae8c', 1.2, { top: '#6a98bd' })}${one(238, 50, 80, '#e8742f', 0.95, { top: '#6a98bd', lean: 10, toe: -30 })}
      ${arc(74, 42, 102, -14, 14, '#2f7a55', 3)}${arc(238, 42, 98, -40, 30, TIP, 3)}
      ${tg(74, 18, '15どくらいまで', null, null, 13)}${tg(240, 18, 'とても おおきい', null, null, 13)}
      ${tg(76, 192, 'じかんは ほぼ おなじ', null, null, 12)}${tg(240, 192, 'すこし おそい', null, null, 13, RED)}
      ${C('ちいさな ゆれなら おなじ', PH, 18)}`);
  }

  {
    const P = [160, 30], L = 114, c = (x, y, s, k) => `<circle cx="${x}" cy="${y}" r="21" fill="${k}"/><circle cx="${x - 2}" cy="${y - 2}" r="18" fill="${WHITE}" opacity=".25"/><g class="lb">${T(x, y + 6, s, 17, WHITE, 'middle', 700)}</g>`;
    add('sgp-rhythm', '320 246', 'ゆれの リズムは くさりの ながさで きまって いるので、こぐ ひとは その リズムに あわせて からだを うごかす', `
      ${park(246, 136, '#e3e0ee')}${cloud(40, 28, 0.7)}${tree(14, 150, 1.1)}${tree(306, 148, 1.2)}${sand(182)}
      ${AF(...P, 192, 66)}${shadow(160, 193, 60, 4)}
      <g opacity=".5">${swing(...P, -40, L, 1.4, { ...SIDE, top: '#6a98bd', lean: -22, legN: [[1, 1], [10, 2], [6, 12]], legF: [[0, 0], [10, 1], [5, 11]] })}</g>
      ${swing(...P, 40, L, 1.4, { ...SIDE, top: '#6a98bd', lean: 14, happy: true, toe: -40, head: 18, legN: [[1, 1], [12, -1], [23, 0]], legF: [[0, 0], [12, -3], [23, -4]] })}${hub(...P)}
      ${arc(...P, 142, -34, 34, TIP, 4)}
      ${c(282, 58, 'いち', '#c9634e')}${c(38, 72, 'に', '#4f7fa8')}
      ${tg(160, 197, 'いち、に、いち、に…', null, null, 13.5)}
      ${C('リズムに あわせて こぐ', PH, 18)}`);
  }

  {
    const p = (a, L, x = 54, y = 37) => at(x, y, a, L).map(n1), b = (a, o) => { const q = p(a, 87); return `<g opacity="${o}">${ln(`M54 37L${q.join(' ')}`, INK, 1.8)}<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="#c08552"/><circle cx="${q[0] - 3}" cy="${q[1] - 3}" r="4" fill="#e8b98a"/></g>`; };
    add('sgp-galileo', '320 246', '1583ねん、ガリレオは じぶんの みゃくで ふりこを はかり、ゆれの おおきさが かわっても じかんが ほぼ おなじと きづいた。1657ねんに ふりこどけいが できた', `
      ${box(0, 0, 197, 208, '#e3d0a8')}${box(199, 0, 121, 208, '#c9d8d3')}${box(0, 178, 197, 30, '#a98a63')}${box(199, 178, 121, 30, '#8a6446')}${box(197, 0, 2, 208, WHITE)}
      <path d="M116 178V84Q116 56 146 56T176 84V178Z" fill="#cfb98c"/><path d="M122 178V86Q122 62 146 62T170 86V178Z" fill="#a9cbdb"/>${box(144, 62, 4, 116, '#cfb98c')}${box(122, 112, 48, 4, '#cfb98c')}
      ${box(20, 31, 68, 7, '#6b4526')}${b(-28, 0.3)}${b(-12, 0.3)}${b(12, 0.5)}${b(28, 1)}
      ${arc(54, 37, 104, -10, 10, RED, 2.8)}${arc(54, 37, 118, -20, 20, '#4f7fa8', 2.8)}
      ${shadow(146, 203, 24, 3)}${stand([146, 202], 2.2, { robe: '#5a4a6b', obi: '#7b68a0', hair: '#6b4a35', flip: -1, armN: [[1, -13], [7, -7], [14, -10]], ex: `<path d="M0 -20Q3 -10 9 -18L9.500 -20Q5 -17 3 -21Z" fill="#6b4a35"/>${ln('M-2 -12L4 -5L11 -8', '#5a4a6b', 5)}<circle cx="12" cy="-9" r="2.300" fill="${SK}"/>` })}
      ${ln('M98 146l-6 -5M97 154h-8M100 139l-3 -7', RED, 2.6)}
      <path d="M224 60L260 38L296 60Z" fill="#6b4526"/><path d="M228 60H292V176H228Z" fill="#8f6238"/><path d="M228 60H234V176H228Z" fill="#b5844f"/><circle cx="260" cy="86" r="22" fill="#f6ecd2"/><circle cx="260" cy="86" r="22" fill="none" stroke="#dcb95a" stroke-width="3"/><path d="M260 86V71M260 86L270 92" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="260" cy="86" r="2.500" fill="${INK}"/>${rep(12, i => { const q = at(260, 86, i * 30, 18); return `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="1.200" fill="${INK}"/>`; })}
      <path d="M238 114H282V168H238Z" fill="#4a2f1a"/>${ln('M260 114L269 152', '#dcb95a', 2.5)}<circle cx="269.500" cy="154" r="8" fill="#dcb95a"/><circle cx="267" cy="151" r="3" fill="#f6e3a0"/>
      ${tg(120, 16, '1583ねん ガリレオ', null, null, 12)}${tg(259.5, 18, '1657ねん', null, null, 14)}${tg(259.5, 192, 'ふりこどけい', null, null, 13)}${tg(68, 191, 'どくん どくん', 115, 139, 12.5, RED)}
      ${C('みゃくで はかった', PH, 18)}`);
  }

  {
    const q = at(92, 74, 17, 96).map(n1);
    add('sgp-clock', '320 246', 'ふりこどけいは、ふりこの ゆれを はぐるまが かぞえて はりを すすめる。きまった リズムで くりかえす ものは、かぞえれば とけいに なる', `
      ${bg(246, '#efe0c8')}${box(0, 186, 320, 22, '#b58d66')}${box(0, 183, 320, 4, WHITE)}
      ${shadow(96, 192, 60, 5)}<path d="M36 22L92 2L148 22Z" fill="#6b4526"/><path d="M42 22H142V190H42Z" fill="#8f6238"/><path d="M42 22H49V190H42Z" fill="#b5844f"/><path d="M136 22H142V190H136Z" fill="#6b4526"/><rect x="54" y="30" width="78" height="152" rx="4" fill="#4a2f1a"/>
      ${ln(`M92 74L${q.join(' ')}`, '#dcb95a', 3.5)}<circle cx="${q[0]}" cy="${q[1]}" r="12" fill="#dcb95a"/><circle cx="${q[0] - 3}" cy="${q[1] - 3}" r="5" fill="#f6e3a0"/><g opacity=".3">${ln('M92 74L64 166', '#dcb95a', 3)}<circle cx="64" cy="166" r="10" fill="#dcb95a"/></g>
      <circle cx="92" cy="62" r="36" fill="#f6ecd2"/><circle cx="92" cy="62" r="36" fill="none" stroke="#dcb95a" stroke-width="3"/>${gear(92, 62, 20, 12, '#c9a14a', '#f0d79a')}${gear(116, 84, 12, 9, '#a3aeb1', '#dfe4e4')}
      ${rep(12, i => { const p = at(92, 62, i * 30, 31); return `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${i % 3 ? 1.3 : 2.2}" fill="${INK}"/>`; })}<path d="M92 62L92 34M92 62L110 52" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="92" cy="62" r="3.500" fill="${RED}"/>
      <rect x="206" y="30" width="108" height="132" rx="3" fill="#a97b55"/><path d="M212 36H308V156H212Z" fill="#dcebee"/><path d="M212 118Q250 106 308 116V156H212Z" fill="#a9c79a"/><path d="M212 142H308V156H212Z" fill="#d9c08f"/>
      ${AF(256, 46, 148, 30)}${swing(256, 46, 22, 74, 0.85, { ...SIDE, top: '#6a98bd', happy: true })}${hub(256, 46, 4.5)}${arc(256, 46, 90, -18, 18, TIP, 2.4)}<path d="M200 160H320V168H200Z" fill="#c79a72"/>
      ${plus(178, 98, 14, '＝')}
      ${tg(172, 26, 'はり', 109, 53, 12.5)}${tg(168, 60, 'はぐるま', 120, 82, 12)}${tg(172, 148, 'ふりこ', q[0] + 4, q[1], 12.5)}${tg(252, 194, 'いち、に、いち、に…', null, null, 11.5)}
      ${C('ゆれを かぞえると とけいに なる', PH, 17)}`);
  }

  add('sgp-look', '320 246', 'となりの ブランコに からだの おおきさの ちがう ふたりが すわり、おなじ たかさから どうじに はなして、10おうふく かぞえて くらべる', `
    ${park(246, 126)}${tree(300, 138, 1)}${sand(178)}
    ${leg(22, 40, 10, 190)}${leg(222, 40, 234, 190)}${beam(20, 40, 224, 40)}
    <g opacity=".3">${fsw(72, 44, 116, 1.25, { empty: 1 })}${fsw(166, 44, 116, 1.75, { empty: 1 })}</g>${shadow(72, 194, 22, 3)}${shadow(166, 194, 28, 3)}
    ${dash('M30 134H214', RED, 2.4)}
    ${fsw(72, 44, 88, 1.25, { top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35' })}${fsw(166, 44, 88, 1.75, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36' })}
    ${shadow(278, 202, 20, 3)}${person(278, 201, 1.7, { top: '#e58f86', bottom: PT, hair: '#5a4334' })}
    ${say(236, 60, 78, 40, '10かい！', 276, 124, 15)}
    ${tg(120, 16, 'どっちが さき？', null, null, 15)}${tg(119, 196, 'おなじ たかさから どうじに', null, null, 12)}
    ${C('10おうふく くらべよう', PH, 18)}`);
})();
