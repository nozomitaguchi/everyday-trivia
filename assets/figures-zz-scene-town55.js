// 場面の図：まちなか その55（じはんきの きほん・おかねの みわけ・ひやすと あたためる）。部品は figures-zz-0kit.js、じはんきの 見た目は その54 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, arrow, bg, add } = window.AHA_SCENE;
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
  // うずの でんき
  const swirl = (x, y, r, w = 3, sx = 1, c = PUR, turn = 1.55) => { const p = rep(33, i => { const a = -0.6 + i / 32 * turn * 2 * Math.PI, q = r * (0.28 + 0.72 * i / 32); return `${i ? 'L' : 'M'}${n1(x + q * sx * Math.cos(a))} ${n1(y + q * Math.sin(a))}`; }), a = -0.6 + turn * 2 * Math.PI, ex = x + r * sx * Math.cos(a), ey = y + r * Math.sin(a), rt = Math.atan2(Math.cos(a), -sx * Math.sin(a)) * 180 / Math.PI; return `<path d="${p}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${n1(ex)} ${n1(ey)}) rotate(${n1(rt)}) scale(${n1(w / 3)})" d="M9 0L-2 -6.500V6.500Z" fill="${c}"/>`; };
  const flake = (x, y, r, c = WHITE, w = 2.4) => `<path d="${rep(3, i => { const a = i * Math.PI / 3 + Math.PI / 2, u = r * Math.cos(a), v = r * Math.sin(a); return `M${n1(x - u)} ${n1(y - v)}L${n1(x + u)} ${n1(y + v)}`; })}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const heat = (x, y, n = 3, h = 24, c = HOT, g = 11, w = 3.4) => `<path d="${rep(n, i => `M${x + (i - (n - 1) / 2) * g} ${y}q${n1(-h * 0.22)} ${n1(-h / 4)} 0 ${n1(-h / 2)}t0 ${n1(-h / 2)}`)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  // みぎを さす て。ゆびさきが (x, y)
  const hand = (x, y, s = 1, cuff = '#e5b844', f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) translate(-88 -64)"><path d="M-14 77L58 58Q74 56 88 62Q92 68 84 70L70 70Q78 78 70 82Q50 92 30 94L-14 107Z" fill="${SK}"/><path d="M-44 84L14 69V99L-44 116Z" fill="${cuff}"/><path d="M52 72L72 70" stroke="#dba680" stroke-width="2" stroke-linecap="round"/></g>`;
  const wall = (y = 172, top = 34) => `${bg(246, SKY)}${box(0, top, 320, y - top, '#efe0c8')}<path d="M0 ${top + 30}H320M0 ${top + 60}H320M0 ${top + 90}H320M0 ${top + 120}H320M40 ${top}v30M250 ${top}v30M14 ${top + 30}v30M290 ${top + 30}v30M46 ${top + 60}v30M264 ${top + 60}v30M20 ${top + 90}v30M300 ${top + 90}v30" stroke="#e2cfb1" stroke-width="2.500"/>${box(0, top - 4, 320, 6, '#c9a27c')}${box(0, y, 320, 208 - y, '#c9bca2')}${box(0, y, 320, 4, '#ab9d82')}`;
  // まきせんの コイル（よこむき）
  const ring = (x, y, rx, ry, n, g, half) => `<path d="${rep(n, i => `M${n1(x - rx)} ${n1(y + i * g)}A${rx} ${ry} 0 0 ${half > 0 ? 0 : 1} ${n1(x + rx)} ${n1(y + i * g)}`)}" stroke="${half > 0 ? '#d98f4e' : '#9c5f30'}" stroke-width="${half > 0 ? 6 : 5}" fill="none"/>`;
  // ひらたい コイル
  const flat = (x, y, r) => [1, 0.84, 0.68].map(k => `<circle cx="${x}" cy="${y}" r="${n1(r * k)}" fill="none" stroke="#9c5f30" stroke-width="${n1(r * 0.13)}"/><circle cx="${x}" cy="${y}" r="${n1(r * k)}" fill="none" stroke="#e0a066" stroke-width="${n1(r * 0.06)}"/>`).join('');
  // よこから みた かん（ねて いるので まるく みえる）
  const end = (x, y, r, c, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${n1(x - r * 0.06)}" cy="${n1(y - r * 0.08)}" r="${n1(r * 0.92)}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.68)}" fill="#dfe6e8"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.5)}" fill="#b7c3c7"/>`;
  const C = (s, c = VB, z = 17) => cap(246, 208, s, c, z);
  const NUM = (x, y, n) => `<g class="lb"><circle cx="${x}" cy="${y}" r="11" fill="#4f7fa8"/>${T(x, y + 5, n, 14.5, '#fff', 'middle', 700)}</g>`;

  // ---------- しらべる ----------
  add('vnd-check', '320 246', 'いれた こうかは、きんぞくを でんきと じしゃくの センサーで、おおきさと あつさを ひかりの センサーで しらべる', `
    ${bg(246, DK)}${box(0, 0, 320, 10, '#5fae8c')}${box(0, 10, 320, 5, '#46806a')}
    <path d="M0 22H40V204H0ZM290 22H320V204H290Z" fill="#54626a"/>
    ${ring(100, 62, 40, 12, 4, 9, -1)}
    <path d="M100 14V128Q100 178 150 178H232" stroke="#8fa3ad" stroke-width="58" fill="none"/><path d="M100 14V128Q100 178 150 178H232" stroke="#43505a" stroke-width="48" fill="none"/>
    ${av(100, 30, 100, 50, '#8dbbd3', 7)}${coin(100, 76, 20)}${ring(100, 62, 40, 12, 4, 9, 1)}
    <path d="M66 128L134 118V142L66 132Z" fill="#fbe08a" opacity=".75"/>${coin(100, 130, 20)}<path d="M66 129H86" stroke="#fbe08a" stroke-width="4"/>
    <path d="M44 116H64V144H44Z" fill="#e5b844"/><path d="M44 116H64V122H44Z" fill="#fbe08a"/>${box(136, 114, 16, 32, DK3)}${box(136, 114, 4, 32, '#8dbbd3')}
    ${av(150, 178, 176, 178, '#8dbbd3', 7)}<path d="M214 150H286V204H214Z" fill="#dfe4e4"/><path d="M220 150H280V198H220Z" fill="${DK3}"/>${coin(250, 174, 21)}${mark(272, 158, true, 11)}
    ${tg(212, 56, 'でんきと じしゃく', 139, 72, 13)}<g class="lb">${T(162, 84, '→ きんぞくを しらべる', 13, '#fff', 'start', 700)}</g>
    ${tg(196, 106, 'ひかり', 150, 122, 13)}<g class="lb">${T(162, 135, '→ おおきさ・あつさ', 13, '#fff', 'start', 700)}</g>
    ${tg(186, 158, 'ほんもの', null, null, 12)}
    ${C('おかねを しらべる', VB, 18)}`);

  // ---------- つめたいと あたたかい ----------
  add('vnd-hotcold', '320 246', '1だいの じはんきに、つめたい のみもの（あお）と あたたかい のみもの（あか）。ひやした ねつで あたためる', `
    ${wall(176)}${box(0, 30, 160, 146, '#6a98bd').replace('/>', ' opacity=".22"/>')}${box(160, 30, 160, 146, '#c9634e').replace('/>', ' opacity=".2"/>')}
    ${shadow(164, 200, 66, 5)}${machine(107, 14, 0.84, i => i % 4 > 1, '<path d="M8 21H61V111H8Z" fill="#bcdcec"/><path d="M61 21H114V111H61Z" fill="#f6cdbd"/>')}
    <path d="M120 128Q158 158 196 130" stroke="${TIP}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M208 118L204 141L186 125Z" fill="${TIP}"/>${tg(160, 154, 'ねつ', null, null, 14, RED)}
    ${flake(48, 74, 13, '#3f78ab', 4)}${heat(272, 88, 3, 28, HOT, 12, 4)}
    ${tg(50, 104, 'つめたい', null, null, 14.5)}${tg(270, 104, 'あたたかい', null, null, 14.5)}
    ${shadow(56, 202, 18, 3)}${stand([54, 201], 1.4, { ...KID, happy: true })}${can(76, 160, COLD, '#4f7fa8', 0)}
    ${shadow(264, 202, 18, 3)}${stand([266, 201], 1.4, { ...BOY, top: '#e5b844', flip: -1, happy: true })}${can(244, 160, HOT, '#a84c39', 0)}
    ${C('つめたいと あたたかいが 1だいに', VB, 16.5)}`);

  // ---------- だいすう ----------
  {
    const k = 0.6, x0 = 70, a = 393 * k, b = 222 * k, bar = (y, w, c, l, d) => box(x0, y, n1(w), 34, c) + box(x0, y, n1(w), 7, l) + box(x0, y + 27, n1(w), 7, d);
    const tk = (x, y) => `<g transform="translate(${x} ${y})"><path d="M26 2L31 5V50L26 53Z" fill="#8a9a9f"/><rect width="26" height="53" rx="2" fill="#dfe4e4"/><rect width="26" height="6" fill="#e09d62"/><rect x="4" y="11" width="18" height="14" fill="#8fc0dc"/><path d="M5 30h4M11 30h4M17 30h4M5 35h4M11 35h4M17 35h4" stroke="${NAVY}" stroke-width="3"/><rect x="5" y="42" width="16" height="5" fill="${DK3}"/></g>`;
    add('vnd-count', '320 246', '2023ねんの おわりに、じはんきと じどうサービスきは あわせて やく 393まんだい、そのうち のみものの じはんきは やく 222まんだい', `
      ${bg(246, '#dcebee')}${box(0, 82, 320, 20, '#c9bca2')}${box(0, 82, 320, 3, '#ab9d82')}${box(0, 102, 320, 106, '#e8efe0')}${box(0, 188, 320, 20, '#c9bca2')}${box(0, 188, 320, 3, '#ab9d82')}
      ${tk(6, 40)}${machine(36, 40, 0.24)}${machine(20, 140, 0.26)}
      ${bar(48, a, '#8b9aa0', '#a9b6ba', '#74848c')}${bar(152, b, COLD, '#8dbbd3', '#4f7fa8')}
      <path d="M${n1(x0 + a)} 84V188" stroke="#74848c" stroke-width="1.500" stroke-dasharray="4 4"/>
      <g class="lb">${T(70, 34, 'ぜんぶ', 16, INK, 'start', 700)}${T(n1(x0 + a / 2), 71, 'やく 393まんだい', 17, '#fff', 'middle', 700)}${T(70, 138, 'のみもの', 16, INK, 'start', 700)}${T(n1(x0 + b / 2), 175, 'やく 222まんだい', 15, '#fff', 'middle', 700)}</g>
      ${C('2023ねんの おわりの かず')}`);
  }

  // ---------- へって きた ----------
  {
    // 1まんだい = 0.28
    const tall = (x, h, hi) => { const y = n1(180 - h); return `${shadow(x + 36, 181, 42, 4)}<path d="M${x + 68} ${y + 4}L${x + 76} ${y + 9}V175L${x + 68} 180Z" fill="#a3aeb1"/>${box(x, y, 68, h, '#f3f1ea')}${box(x, y, 68, 7, hi)}${box(x + 5, y + 12, 58, 42, DK2)}${box(x + 7, y + 14, 54, 38, '#e9f5f7')}${box(x + 7, y + 45, 54, 7, '#c3d2d8')}<g transform="translate(${x} ${y})">${rep(3, i => can(17 + i * 17, 45, CS[i][0], CS[i][1], i))}</g>${box(x + 6, 158, 42, 14, DK2)}${box(x + 9, 161, 36, 8, DK3)}${box(x + 52, 158, 11, 14, DK2)}${box(x, 176, 68, 4, '#b9c2c2')}`; };
    add('vnd-decline', '320 246', 'じはんきは 2015ねんの やく 500まんだいから、2025ねんの やく 388まんだいへ へった', `
      ${bg(246, SKY)}<path d="M0 92Q80 66 160 88T320 78V180H0Z" fill="#b5d2c2"/>${box(0, 172, 320, 36, '#c9bca2')}${box(0, 172, 320, 3, '#ab9d82')}
      ${tall(52, 140, '#5fae8c')}${tall(202, n1(388 * 0.28), '#5fae8c')}
      <path d="M130 40H278" stroke="${RED}" stroke-width="2.200" stroke-dasharray="6 4"/>${av(236, 42, 236, 67, RED, 8)}
      ${tg(88, 22, 'やく 500まんだい', null, null, 14)}${tg(248, 22, 'やく 388まんだい', null, null, 14)}
      ${tg(86, 195, '2015ねん', null, null, 14, INK)}${tg(236, 195, '2025ねん', null, null, 14, INK)}
      ${C('10ねんで へって きた', VB, 18)}`);
  }

  // ---------- かいさつ ----------
  add('vnd-gate', '320 246', 'じはんきは こうかを、えきの かいさつは きっぷを、ひとの かわりに しらべる', `
    ${wall(176)}${box(160, 0, 160, 208, '#dfe6e6')}${box(160, 0, 160, 26, '#4f7fa8')}${box(160, 176, 160, 32, '#b9bfbd')}<path d="M160 192H320M200 176L190 208M250 176V208M300 176L310 208" stroke="#a5adab" stroke-width="1.500"/>
    <path d="M176 54H222V108H176ZM232 54H306V108H232Z" fill="#c9dbe2"/><path d="M176 108H306" stroke="#b7c3c7" stroke-width="3"/>
    ${shadow(56, 201, 46, 4)}${machine(12, 48, 0.68)}${shadow(110, 203, 18, 3)}${stand([112, 202], 1.6, { ...KID, flip: -1, happy: true, armN: [[1, -13], [11, -13], [20, -19]] })}
    ${coin(76, 139, 6.5)}
    ${stand([204, 190], 1.8, { ...BOY, top: '#5f9f7f', happy: true, armN: [[1, -12], [8, -9], [15, -13]] })}
    ${shadow(252, 202, 54, 4)}<path d="M206 146H300Q306 146 306 152V202H200V152Q200 146 206 146Z" fill="#c3cbcd"/><path d="M206 146H300Q306 146 306 152V157H200V152Q200 146 206 146Z" fill="#eef1f2"/>${box(200, 192, 106, 10, '#8a9a9f')}${box(212, 164, 80, 20, '#a9b6ba')}<path d="M238 174h22M254 168l8 6l-8 6" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M224 146V138Q224 134 228 134H242Q246 134 246 138V146Z" fill="${DK2}"/>${box(222, 139, 5, 4, DK3)}<path d="M224 141L236 145" stroke="${DK2}" stroke-width="1"/>
    <path d="M228 134l14 -7l4 7l-14 7z" fill="#f0b27a" transform="translate(-10 -1)"/>
    ${box(158.5, 0, 3, 208, WHITE)}
    ${tg(79, 18, 'こうかを しらべる', null, null, 13)}${tg(240, 40, 'きっぷを しらべる', null, null, 13)}<g class="lb">${T(240, 18, 'えきの かいさつ', 13, '#fff', 'middle', 700)}</g>
    ${C('どちらも ひとの かわりに しらべる', VB, 16)}`);

  // ---------- かぞえる ----------
  add('vnd-look', '320 246', 'ほどうから じはんきの みほんの かずと ボタンの かずを かぞえて くらべる', `
    ${wall(170)}<path d="M0 190H320" stroke="#b3a68a" stroke-width="1.500"/><path d="M60 174L44 208M130 174L122 208M196 174V208M276 174L292 208" stroke="#b3a68a" stroke-width="1.500"/>
    ${shadow(236, 200, 74, 5)}${machine(176, 4, 0.89)}
    ${shadow(84, 204, 34, 5)}${stand([82, 203], 2.3, { ...KID, happy: true, armN: POINT })}
    <path d="M18 14H134Q146 14 146 26V38Q146 50 134 50H112L104 64L92 50H18Q6 50 6 38V26Q6 14 18 14Z" fill="${WHITE}"/><g class="lb">${T(76, 39, '1、2、3…', 19, INK, 'middle', 700)}</g>
    <path d="M121 102L182 86" stroke="${TIP}" stroke-width="2.600" stroke-dasharray="6 5"/>
    ${tg(153, 66, 'みほん', 191, 46, 13)}${tg(150, 126, 'ボタン', 190, 98, 13)}
    ${C('みほんと ボタンの かずを くらべる', VB, 16.5)}`);

  // ---------- ガタン ----------
  add('vnd-drop', '320 246', 'ボタンを おすと、れつの いちばん したの のみものが ガタンと とりだしぐちに おちる', `
    ${bg(246, SKY)}${box(0, 178, 320, 30, '#c9bca2')}${box(0, 178, 320, 4, '#ab9d82')}
    ${shadow(204, 200, 100, 5)}<path d="M112 10H296Q302 10 302 16V198H112Z" fill="#5fae8c"/>${box(112, 10, 10, 188, '#f3f1ea')}${box(126, 20, 166, 170, '#3f4b52')}${box(288, 10, 14, 188, '#46806a')}
    ${box(104, 62, 14, 20, '#4f7fa8')}${box(104, 62, 14, 5, '#8dbbd3')}${hand(103, 72, 0.95)}
    ${box(204, 20, 6, 116, '#dfe6e8')}${box(250, 20, 6, 116, '#dfe6e8')}
    ${rep(3, i => end(230, 39 + i * 38, 18, ...CS[0]))}
    <path d="M262 142L262 150L150 188H126V180H146L246 144Z" fill="#a3b1b5"/>${end(198, 143, 18, ...CS[0])}<path d="M216 116l8 -5M208 112l5 -7" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <path d="M176 134L148 145" stroke="${WHITE}" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M112 142H126V182H112Z" fill="${DK3}"/><path d="M112 142L104 178L108 180L117 146Z" fill="#8fa3ad"/>
    ${av(166, 146, 138, 156, WHITE, 8)}
    ${tg(52, 32, 'ボタン', 108, 66, 13.5)}${tg(270, 84, 'れつ', 247, 78, 13.5)}
    ${tg(55, 146, 'とりだしぐち', 114, 160, 13)}<g class="lb">${T(164, 122, 'ガタン！', 18, '#fbe08a', 'middle', 700)}</g>
    ${C('したから でて くる', VB, 18)}`);

  // ===== おかねを みわける =====
  // ---------- てがかりは 2つ ----------
  add('vnd-c-two', '320 246', 'てがかりは 2つ。1つは こうかの おおきさ（ちょっけい）と あつさ、もう1つは きんぞくの でんきの とおしかた', `
    ${box(0, 0, 159, 208, '#d8bd97')}<path d="M0 50H159M0 104H159M0 158H159" stroke="#c9a87c" stroke-width="2"/>${box(161, 0, 159, 208, DK)}
    ${coin(66, 78, 34)}<path d="M32 84V122M100 84V122" stroke="${RED}" stroke-width="1.800" stroke-dasharray="4 3"/><path d="M32 120H100M32 114v12M100 114v12" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    <path d="M118 44H128V112H118Z" fill="${S[0]}"/>${box(118, 44, 3, 68, S[1])}${box(125, 44, 3, 68, S[2])}<path d="${rep(16, i => `M118 ${46 + i * 4.2}h10`)}" stroke="${S[2]}" stroke-width="1"/><path d="M118 120H128M118 114v12M128 114v12" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${tg(60, 146, 'おおきさ', null, null, 13.5)}${tg(124, 146, 'あつさ', null, null, 13.5)}
    ${flat(240, 78, 48)}<path d="M268 118L286 146V162M212 118L194 146V162" stroke="#e0a066" stroke-width="4" fill="none"/>${coin(240, 78, 30)}${swirl(240, 78, 18, 3.4)}
    ${tg(240, 146, 'でんきの とおしかた', null, null, 13)}
    <g class="lb">${T(79, 187, 'かたち', 17, INK, 'middle', 700)}${T(240, 187, 'きんぞくの せいしつ', 14.5, '#fff', 'middle', 700)}</g>
    ${NUM(18, 18, 1)}${NUM(179, 18, 2)}
    ${C('みわける てがかりは 2つ', CB, 18)}`);

  // ---------- コイル ----------
  {
    const e = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
    add('vnd-c-coil', '320 246', 'でんきを ながした コイルの そばを こうかが とおると、こうかの なかに うずの でんき（うずでんりゅう）が できる', `
      ${bg(246, DK)}<path d="M0 0H320V20H0Z" fill="${DK2}"/>
      <path d="M116 208L228 132H296L196 208Z" fill="#8fa3ad"/><path d="M116 208L228 132H234L124 208Z" fill="#c3cbcd"/>
      <path d="M22 208V150Q22 140 36 140M112 208V158" stroke="#d98f4e" stroke-width="5" fill="none"/>
      ${rep(6, i => `<ellipse cx="${40 + i * 14}" cy="96" rx="15" ry="50" fill="none" stroke="#9c5f30" stroke-width="8"/><path d="M${40 + i * 14} 46A15 50 0 0 0 ${40 + i * 14} 146" stroke="#e0a066" stroke-width="7" fill="none"/>`)}
      <path d="M118 66Q160 52 196 66M122 96H190M118 126Q160 140 196 126" stroke="#8dbbd3" stroke-width="3" fill="none" stroke-dasharray="7 5" opacity=".9"/>
      ${e(222, 98, 31, 56, S[2])}${box(213, 42, 9, 112, S[2])}${e(213, 98, 31, 56, S[0])}${e(213, 98, 25, 47, S[1])}${e(213, 98, 23.5, 45, S[0])}
      ${swirl(213, 75, 17, 3.6, 0.6)}${swirl(213, 121, 17, 3.6, 0.6)}
      ${av(222, 178, 262, 149, '#fbe08a', 9)}
      <path d="M30 166L20 184H28L22 200L40 178H31L38 166Z" fill="#fbe08a"/>
      ${tg(70, 26, 'コイル', 72, 48, 14)}${tg(72, 184, 'でんき', 24, 172, 13.5)}${tg(266, 34, 'うずの でんき', 219, 66, 13.5, PUR)}${tg(286, 104, 'こうか', 243, 104, 13)}
      ${C('こうかの なかに うずの でんき', CB)}`);
  }

  // ---------- きんぞくの ちがい ----------
  {
    const met = (x, a) => `<path d="M${x - 38} 186V174A38 38 0 0 1 ${x + 38} 174V186Z" fill="${WHITE}"/><path d="M${x - 29} 174A29 29 0 0 1 ${x + 29} 174" stroke="#a3aeb1" stroke-width="4" stroke-dasharray="2 7" fill="none"/><path d="M${x} 178L${n1(x + 28 * Math.sin(a * Math.PI / 180))} ${n1(178 - 28 * Math.cos(a * Math.PI / 180))}" stroke="${RED}" stroke-width="3.500" stroke-linecap="round"/><circle cx="${x}" cy="178" r="5" fill="${INK}"/>`;
    add('vnd-c-metal', '320 246', 'おなじ おおきさの こうかでも、きんぞくが ちがうと うずの でんきの ながれかたが ちがい、はかった あたいが ちがう', `
      ${box(0, 0, 159, 208, DK)}${box(161, 0, 159, 208, '#6d6152')}
      ${flat(82, 76, 52)}${flat(238, 76, 52)}${coin(82, 76, 34)}${coin(238, 76, 34, G)}
      ${swirl(82, 76, 24, 4)}${swirl(238, 76, 12, 2.8, 1, '#5b4a99', 1.3)}
      <path d="M82 42H238M82 110H238" stroke="#fbe08a" stroke-width="1.800" stroke-dasharray="5 4"/>${met(66, 42)}${met(254, -38)}
      <path d="M159 0h2V208h-2z" fill="${WHITE}"/>
      ${tg(160, 68, 'おなじ', null, null, 12.5)}${tg(160, 88, 'おおきさ', null, null, 12.5)}
      ${tg(54, 17, 'きんぞく ア', null, null, 13)}${tg(266, 17, 'きんぞく イ', null, null, 13)}
      ${tg(160, 152, 'あたいが', null, null, 13)}${tg(160, 173, 'ちがう', null, null, 13)}
      ${C('なかみの ちがいが わかる', CB, 18)}`);
  }

  // ---------- くらべる ----------
  add('vnd-c-judge', '320 246', 'はかった あたいを、おぼえて いる ほんものの あたいと くらべる。はんいに はいれば うけとり、はいらなければ へんきゃくぐちへ', `
    ${bg(246, DK)}<rect x="14" y="8" width="292" height="84" rx="8" fill="${DK2}"/><rect x="20" y="14" width="280" height="72" rx="5" fill="#dcebe4"/>
    ${box(36, 48, 248, 16, '#b7c3c7')}${box(90, 42, 76, 28, '#4f9a6b')}<path d="${rep(17, i => `M${36 + i * 15.5} 64v${i % 4 ? 5 : 9}`)}" stroke="${INK}" stroke-width="1.500"/>
    <path d="M121 38h14l-7 10zM239 38h14l-7 10z" fill="${INK}"/>
    <path d="M128 70V120L84 150M246 70V120L252 150" stroke="#8fa3ad" stroke-width="44" fill="none" stroke-linejoin="round" opacity=".45"/>
    ${coin(128, 114, 19)}${coin(246, 112, 19, ['#a99f92', '#cfc6ba', '#7a7166', '#5d554b'])}${mark(150, 104, true, 10)}${mark(268, 102, false, 10)}
    ${av(108, 132, 92, 146, '#8dbbd3', 7)}${av(248, 134, 250, 148, TIP, 7)}
    <path d="M36 152H132V204H36Z" fill="#8a9a9f"/>${box(42, 152, 84, 46, DK3)}${rep(3, j => rep(5 - j % 2, i => `<rect x="${50 + j * 24}" y="${190 - i * 7}" width="21" height="6" rx="2" fill="${i % 2 ? S[0] : S[1]}"/>`))}
    <path d="M206 154H296V204H206Z" fill="#f3f1ea"/><path d="M213 158H289V182Q289 200 251 200T213 182Z" fill="${DK3}"/>${coin(252, 178, 17, ['#a99f92', '#cfc6ba', '#7a7166', '#5d554b'])}
    <path d="M226 172l-8 -5M224 182h-8M278 172l8 -5M280 182h8" stroke="#fbe08a" stroke-width="2.600" stroke-linecap="round"/>
    ${tg(128, 27, 'ほんものの はんい', null, null, 13)}${tg(46, 128, 'うけとる', null, null, 13)}${tg(186, 142, 'へんきゃくぐちへ', null, null, 12.5)}
    ${C('あわない ものは チャリンと もどす', CB, 16.5)}`);

  // ---------- おさつ ----------
  add('vnd-c-bill', '320 246', 'おさつは、せきがいせんと しがいせんの ひかりで よみ、インクの じきも しらべる', `
    ${bg(246, DK)}${box(0, 0, 46, 208, '#dfe4e4')}${box(40, 0, 6, 208, '#a3aeb1')}<rect x="26" y="104" width="24" height="18" rx="3" fill="${DK3}"/>
    ${box(46, 126, 274, 12, '#43505a')}${rep(5, i => `<circle cx="${66 + i * 58}" cy="137" r="9" fill="${DK3}"/><circle cx="${66 + i * 58}" cy="137" r="4" fill="#8fa3ad"/>`)}
    <path d="M22 122L84 84H292L250 122Z" fill="#d8dcb8"/><path d="M22 122L84 84H92L31 122ZM240 122L282 84H292L250 122Z" fill="#b5bd92"/><path d="M22 122H250V126H22Z" fill="#a3ab80"/><ellipse cx="206" cy="103" rx="27" ry="12" fill="#eef0d8"/><path d="M70 110h54M82 102h50M92 95h34" stroke="#8f9c74" stroke-width="3" stroke-linecap="round"/>
    <path d="M112 44H140L158 104H94Z" fill="${RED}" opacity=".5"/><path d="M196 44H224L244 104H176Z" fill="${PUR}" opacity=".55"/>
    <rect x="108" y="30" width="36" height="16" rx="4" fill="${DK3}"/>${box(112, 42, 28, 5, '#f0897c')}<rect x="192" y="30" width="36" height="16" rx="4" fill="${DK3}"/>${box(196, 42, 28, 5, '#b9a9ee')}
    ${av(262, 104, 302, 104, WHITE, 8).replace('<path', '<path opacity=".95"')}
    <path d="M136 142V166A25 25 0 0 0 186 166V142H172V166A11 11 0 0 1 150 166V142Z" fill="${HOT}"/><path d="M136 142H150V152H136ZM172 142H186V152H172Z" fill="#e6eaea"/><path d="M128 138q-6 8 0 16M194 138q6 8 0 16" stroke="#fbe08a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tg(108, 17, 'せきがいせん', null, null, 13)}${tg(222, 17, 'しがいせん', null, null, 13)}${tg(238, 174, 'インクの じき', 182, 170, 13)}${tg(84, 174, 'おさつ', 70, 118, 13)}
    ${C('おさつは ひかりと じきで', CB, 18)}`);

  // ---------- おなじ おおきさ ----------
  {
    const tray = `<rect x="12" y="12" width="300" height="190" rx="16" fill="#6b4a35" opacity=".35"/><rect x="9" y="8" width="302" height="190" rx="16" fill="#3f6485"/><rect x="17" y="16" width="286" height="174" rx="11" fill="#5b87ad"/><path d="M28 16H292Q303 16 303 27V30H17V27Q17 16 28 16Z" fill="#46709a"/>`;
    const ln = x => `<path d="M${x - 46} 88V158M${x + 46} 88V158" stroke="#fbe08a" stroke-width="1.800" stroke-dasharray="4 3"/><path d="M${x - 46} 156H${x + 46}M${x - 46} 150v12M${x + 46} 150v12" stroke="#fbe08a" stroke-width="3" stroke-linecap="round"/>`;
    const c5 = (x, l) => coin(x, 92, 46) + `<g class="lb">${T(x, 94, '500', 28, S[3], 'middle', 700)}${T(x, 114, l, 14.5, S[3], 'middle', 700)}</g>`;
    add('vnd-c-same', '320 246', '500えんの はくどうかと、かんこくの 500ウォン こうかは、どちらも ちょっけい 26.5ミリの ぎんいろ', `
      ${bg(246, '#c9a27c')}<path d="M0 70H320M0 140H320" stroke="#b58d66" stroke-width="2"/>${tray}
      ${ln(88)}${ln(232)}${c5(88, 'えん')}${c5(232, 'ウォン')}
      ${tg(88, 30, 'にほん', null, null, 14)}${tg(232, 30, 'かんこく', null, null, 14)}
      ${tg(88, 176, '26.5ミリ', null, null, 15)}${tg(232, 176, '26.5ミリ', null, null, 15)}
      ${C('おなじ おおきさの ぎんいろ', CB, 18)}`);
  }

  // ---------- へんきゃくレバー ----------
  add('vnd-c-lever', '320 246', 'けずった 500ウォンを いれると、きかいが 500えんと おもいこみ、へんきゃくレバーを おすと ほんものの 500えんが でて くる', `
    ${bg(246, '#e7ddcb')}<path d="M84 0H236V208H84Z" fill="#f3f1ea"/><path d="M84 0H92V208H84Z" fill="${WHITE}"/><path d="M236 0L250 6V208H236Z" fill="#b9c2c2"/>${box(0, 196, 320, 12, '#c9bca2')}
    <rect x="104" y="14" width="114" height="120" rx="8" fill="#d3dadb"/><rect x="112" y="60" width="38" height="50" rx="6" fill="#a3aeb1"/><path d="M131 68V102" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <rect x="112" y="24" width="96" height="26" rx="4" fill="${DK3}"/><g class="lb">${T(160, 43, '500？', 17, '#f0897c', 'middle', 700)}</g>
    <circle cx="180" cy="84" r="17" fill="#a3aeb1"/><path d="M180 84L206 98" stroke="${HOT}" stroke-width="11" stroke-linecap="round"/><path d="M180 82L204 95" stroke="#e08a76" stroke-width="3" stroke-linecap="round"/><circle cx="180" cy="84" r="7" fill="${DK2}"/>
    <rect x="150" y="144" width="74" height="50" rx="7" fill="${DK2}"/><path d="M157 150H217V174Q217 188 187 188T157 174Z" fill="${DK3}"/>
    ${coin(40, 84, 23, ['#a9aca6', '#cdd0ca', '#7d827c', '#5d625d'], '500')}<path d="M22 66l8 7M48 100l9 5M56 68l-7 6" stroke="#6f746e" stroke-width="2.500" stroke-linecap="round"/>${av(68, 84, 108, 84, TIP, 9)}
    ${av(196, 170, 246, 170, TIP, 9)}${coin(278, 168, 24, S, '500', { gz: 1 })}
    ${tg(42, 17, 'けずった', null, null, 12.5)}<g class="lb">${T(42, 40, 'がいこくの', 12.5)}${T(42, 55, 'こうか', 12.5)}</g>
    ${tg(276, 72, 'へんきゃく', 205, 97, 12.5)}${tg(276, 92, 'レバー', null, null, 12.5)}${tg(278, 132, 'ほんもの', null, null, 13)}
    ${C('1999ねん、すりかえが おおく おきた', CB, 16)}`);

  // ---------- 500えんだまの うつりかわり ----------
  {
    const st = (x, c, o) => `${shadow(x, 134, 34, 5)}${coin(x, 94, 38, c, '500', { gz: 1, z: 21, ...o })}<path d="M${x - 24} 130H${x + 24}L${x + 30} 142H${x - 30}Z" fill="#a97b55"/>${box(x - 30, 140, 60, 4, '#7d5638')}`;
    add('vnd-c-2000', '320 246', '500えんだまは 1982ねんの はくどう（ぎんいろ）から、2000ねんに ニッケルおうどう（きんいろ）、2021ねんに 3そうの 2しょくへ', `
      ${box(0, 0, 106, 208, '#cddbe6')}${box(106, 0, 108, 208, '#f0e2bd')}${box(214, 0, 106, 208, '#d6e4d0')}${box(0, 142, 320, 66, '#c9a27c')}${box(0, 142, 320, 5, '#dcbb94')}${box(0, 147, 320, 3, '#a97f58')}
      ${st(53, S)}${st(160, G)}${st(267, G, { in: S[0] })}
      ${av(96, 94, 117, 94, TIP, 8)}${av(203, 94, 224, 94, TIP, 8)}
      ${tg(53, 28, '1982ねん', null, null, 15)}${tg(160, 28, '2000ねん', null, null, 15)}${tg(267, 28, '2021ねん', null, null, 15)}
      <g class="lb">${T(53, 171, 'はくどう', 13.5, INK, 'middle', 700)}${T(53, 191, 'ぎんいろ', 12.5)}${T(160, 171, 'ニッケルおうどう', 12.5, INK, 'middle', 700)}${T(160, 191, 'きんいろ', 12.5)}${T(267, 171, '2しょく', 13.5, INK, 'middle', 700)}${T(267, 191, '3そう', 12.5)}</g>
      ${C('きんぞくを かえて みわけやすく', CB)}`);
  }

  // ---------- いれられる かず ----------
  {
    const pile = (xs, n, [c, l, d]) => { const p = (a, b, k) => `<path d="${xs.map(x => rep(n, i => `M${x + a} ${n1(184 + b - i * 7)}h${k}`)).join('')}"`; return `<g stroke-linecap="round">${p(-10, 4, 20)} stroke="${d}" stroke-width="5.500"/>${p(-10.5, 2, 21)} stroke="${c}" stroke-width="4"/>${p(-9, 1.2, 11)} stroke="${l}" stroke-width="1.200"/></g>`; };
    add('vnd-c-limit', '320 246', 'いちどに いれられる かずを きめて いる じはんきが ある。10えんだま 40まい、50えんと 100えんだま 4まい、500えんだま 3まいまで など', `
      ${bg(246, '#e2dccb')}${box(0, 190, 320, 18, '#a97b55')}${box(0, 190, 320, 4, '#c79a72')}
      <path d="M137 0h2V190h-2zM235 0h2V190h-2z" fill="${WHITE}"/>
      ${coin(68, 40, 22, CU, '10', { z: 18 })}${coin(166, 41, 21, S, '50', { z: 11.5, gz: 1, dy: 10.5 })}<circle cx="166" cy="41" r="4.500" fill="#e2dccb"/>${coin(209, 41, 21, S, '100', { z: 15, gz: 1 })}${coin(279, 40, 24, G, '500', { z: 14.5, gz: 1, in: S[0] })}
      ${pile([20, 52, 84, 116], 10, CU)}${pile([188], 4, S)}${pile([277], 3, G)}
      <g class="lb">${T(68, 92, '40まいまで', 17, RED, 'middle', 700)}${T(188, 92, '4まいまで', 16.5, RED, 'middle', 700)}${T(188, 112, '（50えんも）', 12.5)}${T(277, 92, '3まいまで', 15, RED, 'middle', 700)}</g>
      ${C('いちどに いれられる かずの れい', CB, 16.5)}`);
  }

  // ---------- ひとと きかい ----------
  add('vnd-c-touch', '320 246', 'ひとは ゆびで こうかの ふちの ギザギザを さわって みわけ、きかいは コイルで きんぞくの なかの でんきを みて みわける', `
    ${box(0, 0, 159, 208, '#f0dcc0')}${box(161, 0, 159, 208, DK)}${box(159, 0, 2, 208, WHITE)}
    ${coin(100, 92, 41, S)}<path d="${rep(48, i => { const a = i * Math.PI / 24; return `M${n1(100 + 36 * Math.cos(a))} ${n1(92 + 36 * Math.sin(a))}L${n1(100 + 41 * Math.cos(a))} ${n1(92 + 41 * Math.sin(a))}`; })}" stroke="${S[3]}" stroke-width="2"/>
    <g transform="rotate(-24 66 116)">${hand(66, 118, 1, '#6a98bd')}</g>
    ${flat(240, 92, 54)}<path d="M208 136V172M272 136V172" stroke="#e0a066" stroke-width="5"/>${box(196, 168, 88, 40, DK2)}${coin(240, 92, 35)}${swirl(240, 92, 23, 4)}
    ${tg(36, 36, 'ギザギザ', 72, 63, 13)}${tg(287, 34, 'コイル', 275, 51, 13)}
    ${tg(96, 164, 'ひとは ゆびで', null, null, 14.5)}${tg(240, 178, 'きかいは でんきで', null, null, 14)}
    ${C('みわける てがかりが ちがう', CB, 18)}`);

  // ---------- ならべて みる ----------
  add('vnd-c-look', '320 246', '100えんだま、むかしの 500えんだま、いまの 500えんだまを ならべて、いろと おおきさを くらべる', `
    ${bg(246, '#c9a27c')}<path d="M0 52H320M0 104H320M0 156H320" stroke="#b58d66" stroke-width="2"/>
    <path d="M6 24L312 14L316 150L10 156Z" fill="#8a6446" opacity=".35"/><path d="M4 18L310 10L314 144L8 150Z" fill="#eaf0ec"/><path d="M4 18L310 10L310.500 20L4.500 28Z" fill="#8fc0a8"/>
    ${coin(56, 82, 36.3, S, '100', { gz: 1, z: 22 })}${coin(158, 78, 42.6, G, '500', { gz: 1, z: 24 })}${coin(262, 76, 42.6, G, '500', { gz: 1, in: S[0], z: 22 })}
    ${tg(56, 136, '100えん', null, null, 13)}${tg(158, 136, 'まえの 500えん', null, null, 12)}${tg(262, 136, 'いまの 500えん', null, null, 12)}
    <rect x="66" y="164" width="188" height="34" rx="17" fill="${WHITE}"/>${mark(88, 181, false, 12)}<g class="lb">${T(172, 187, 'くちに いれない', 17, RED, 'middle', 700)}</g>
    ${C('いろと おおきさを くらべる', CB, 18)}`);

  // ===== ひやす・あたためる =====
  // ---------- ねつを そとへ ----------
  add('vnd-h-out', '320 246', 'ひやす きかいは、なかの ねつを そとへ はこびだす。だから うしろや よこが ぽかぽかに なる', `
    ${bg(246, '#f3e6d6')}${box(0, 176, 320, 32, '#d8bd97')}${box(0, 172, 320, 5, WHITE)}
    <path d="M172 20Q236 40 232 104T176 196Z" fill="${HOT}" opacity=".28"/><path d="M172 44Q206 56 204 108T174 184Z" fill="${HOT}" opacity=".3"/>
    ${shadow(98, 200, 88, 5)}<rect x="22" y="10" width="154" height="190" rx="6" fill="#5fae8c"/>${box(22, 24, 10, 160, '#f3f1ea')}${box(38, 20, 126, 132, '#d3e9f2')}${box(164, 10, 12, 190, '#46806a')}${box(38, 156, 126, 36, DK2)}
    ${[62, 104].map((x, j) => box(x - 19, 24, 3, 112, '#a3b8c2') + box(x + 16, 24, 3, 112, '#a3b8c2') + rep(3, i => end(x, 42 + i * 36, 15, ...CS[j ? 2 : 4]))).join('')}
    ${flake(142, 42, 9, '#3f78ab', 3)}${flake(142, 74, 7, '#3f78ab', 2.6)}
    <circle cx="60" cy="174" r="12" fill="${HOT}"/><circle cx="57" cy="171" r="6" fill="#e08a76"/><path d="M84 166H150M84 174H150M84 182H150" stroke="#e09d62" stroke-width="4" stroke-linecap="round"/>
    ${av(142, 100, 142, 160, TIP, 9)}${av(152, 174, 208, 174, TIP, 10)}
    ${heat(216, 84, 3, 34, HOT, 13, 4)}
    ${shadow(294, 202, 22, 4)}${stand([292, 201], 1.9, { ...KID, flip: -1, happy: true, armN: [[1, -13], [9, -12], [17, -15]] })}
    ${tg(100, 145, 'なか', null, null, 13)}${tg(256, 32, 'ぽかぽか', null, null, 15.5, RED)}${tg(228, 194, 'ねつを そとへ', null, null, 12.5)}
    ${C('ひやすと そとに ねつが でる', HC, 17)}`);

  // ---------- ヒートポンプ ----------
  {
    const coil = (x, c, l) => `<path d="M${x - 40} 58H${x + 40}M${x - 40} 68H${x + 40}M${x - 40} 78H${x + 40}M${x - 40} 58A0 0 0 0 0 ${x - 40} 58M${x + 40} 58a5 5 0 0 1 0 10M${x - 40} 68a5 5 0 0 0 0 10" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x - 38} 57H${x + 38}M${x - 38} 67H${x + 38}M${x - 38} 77H${x + 38}" stroke="${l}" stroke-width="1.600"/>`;
    add('vnd-h-pump', '320 246', 'ヒートポンプ。つめたい ほうから とった ねつを、れいばいが はこんで、あたたかい ほうの のみものを あたためる', `
      ${bg(246, '#5fae8c')}${box(0, 0, 320, 6, '#8fcab0')}<rect x="8" y="10" width="304" height="192" rx="5" fill="${DK2}"/>${box(14, 40, 128, 130, '#cfe5f0')}${box(178, 40, 128, 130, '#f6d3c4')}${box(142, 40, 36, 130, '#e6eaea')}${box(142, 40, 5, 130, '#fff')}${box(172, 40, 6, 130, '#b9c2c2')}
      ${box(14, 158, 128, 12, '#a9c6d6')}${box(178, 158, 128, 12, '#dfb09c')}
      <path d="M118 58V26H202V58" stroke="#c97f3e" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M118 26H202" stroke="#f0b27a" stroke-width="3"/>
      <path d="M302 78V186H18V78" stroke="#4f7fa8" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M22 184H298" stroke="#8dbbd3" stroke-width="3"/><path d="M118 58H118M38 78H18M282 78H302" stroke="#4f7fa8" stroke-width="7"/>
      ${coil(78, '#4f7fa8', '#8dbbd3')}${coil(242, '#c97f3e', '#f0b27a')}
      ${[40, 78, 116].map((x, i) => can(x, 158, '#6a98bd', '#4f7fa8', i)).join('')}${[204, 242, 280].map((x, i) => can(x, 158, HOT, '#a84c39', i)).join('')}
      ${av(38, 128, 38, 90, TIP, 7)}${av(118, 128, 118, 90, TIP, 7)}${av(194, 90, 194, 128, TIP, 7)}${av(290, 90, 290, 128, TIP, 7)}
      ${av(134, 26, 192, 26, WHITE, 8)}${av(188, 186, 132, 186, WHITE, 7)}
      ${tg(78, 109, 'ひやす', null, null, 14)}${tg(242, 109, 'あたためる', null, null, 13)}
      ${tg(160, 52, 'ねつ', null, null, 14.5, RED)}${tg(160, 158, 'れいばい', 160, 183, 12.5)}
      ${C('すてる ねつで あたためる', HC, 18)}`);
  }

  // ---------- およそ はんぶん ----------
  {
    const mini = (x, y, c, d, b) => box(x, y, 18, 38, b) + box(x, y, 18, 4, c) + box(x + 2, y + 7, 14, 13, d) + box(x + 2, y + 28, 14, 6, DK2);
    add('vnd-h-half', '320 246', '2013ねんの おわりに、ぜんこくの じはんき やく 250まんだいの うち、ヒートポンプしきは やく 130まんだいで、およそ はんぶん', `
      ${bg(246, SKY)}${box(0, 60, 320, 62, '#e6eee2')}${box(0, 112, 320, 14, '#c9bca2')}${box(0, 126, 320, 66, '#dfe6e6')}${box(0, 180, 320, 28, '#c9bca2')}
      ${rep(13, i => mini(18 + i * 22, 76, '#c97f3e', '#fbe3c4', '#eda866'))}${rep(12, i => mini(18 + i * 22, 144, '#74848c', '#dfe6e8', '#a9b6ba'))}
      ${tg(160, 18, 'ぜんぶで やく 250まんだい', null, null, 14.5)}
      ${tg(134, 56, 'ヒートポンプ やく 130まんだい', null, null, 14, TIP)}${tg(55, 131, 'そのほか', null, null, 13)}
      <g class="lb">${T(302, 200, '1つで 10まんだい', 12, INK, 'end')}</g>
      ${C('2013ねん：およそ はんぶん', HC, 18)}`);
  }

  // ---------- ヒーター ----------
  {
    const cut = (x, art) => `${shadow(x + 54, 190, 60, 4)}<path d="M${x + 108} 44L${x + 116} 48V184L${x + 108} 190Z" fill="#46806a"/><rect x="${x}" y="42" width="108" height="148" rx="5" fill="#5fae8c"/><path d="M${x - 4} 46Q${x - 5} 35 ${x + 8} 36Q${x + 30} 31 ${x + 56} 35T${x + 104} 34Q${x + 118} 36 ${x + 116} 47Q${x + 104} 43 ${x + 90} 47T${x + 50} 46T${x + 14} 48Z" fill="#fff"/>${box(x + 8, 52, 92, 130, '#f6d3c4')}<path d="M${x + 14} 58H${x + 94}M${x + 14} 66H${x + 94}" stroke="#c97f3e" stroke-width="5" stroke-linecap="round"/>${[24, 54, 84].map((d, i) => can(x + d, 134, HOT, '#a84c39', i)).join('')}${box(x + 8, 134, 92, 5, '#dfb09c')}${art}`;
    add('vnd-h-heater', '320 246', 'ふゆは ヒートポンプだけでは ねつが たりず、ヒーターで たしていた。2013ねんから ヒーターを つかわない じはんきの かいはつが はじまった', `
      ${bg(246, '#b5c9d9')}<path d="M0 150Q80 130 160 146T320 138V208H0Z" fill="#e6eff4"/><path d="${[[10, 60], [150, 24], [156, 90], [312, 66], [8, 120], [308, 150], [152, 128]].map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      ${cut(18, `<path d="M32 158q6 -14 12 0t12 0t12 0t12 0t12 0t12 0" stroke="#fbe08a" stroke-width="11" opacity=".6" fill="none"/><path d="M32 158q6 -14 12 0t12 0t12 0t12 0t12 0t12 0" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>${heat(72, 104, 3, 22, TIP, 26, 3)}`)}
      ${cut(188, `${heat(242, 106, 3, 32, TIP, 26, 5)}<path d="M206 164h72" stroke="#dfb09c" stroke-width="5" stroke-dasharray="6 6"/>`)}
      ${av(140, 112, 180, 112, TIP, 10)}
      ${tg(38, 18, 'ふゆ', null, null, 14.5)}${tg(236, 18, '2013ねんから かいはつ', null, null, 13)}
      ${tg(72, 176, 'ヒーター', 68, 158, 13)}${tg(242, 164, 'ヒーター なし', null, null, 13)}${tg(72, 196.5, 'でんきが たくさん', null, null, 12.5, RED)}
      ${C('ふゆは ヒーターで たして いた', HC, 17)}`);
  }

  // ---------- うれる ぶんだけ ----------
  add('vnd-h-zone', '320 246', 'なかを ぜんぶ ひやさず、とりだしぐちに ちかい、まもなく うれる ぶんだけを ひやす', `
    ${bg(246, '#e7ddcb')}${box(0, 184, 320, 24, '#c9bca2')}${box(0, 184, 320, 3, '#ab9d82')}
    ${shadow(158, 203, 96, 5)}<path d="M236 10L248 18V196L236 202Z" fill="#2f5f58"/><rect x="72" y="6" width="166" height="196" rx="6" fill="#5fae8c"/>${box(79, 13, 152, 182, '#8a959a')}${box(79, 100, 152, 60, '#bfe0f0')}
    ${rep(4, i => { const x = 84 + i * 37; return box(x, 15, 3, 143, '#dfe6e8') + box(x + 28, 15, 3, 143, '#dfe6e8') + rep(5, j => lie(x + 5, 17 + j * 28.5, 21, 24, j > 2 ? ['#5b93c4', '#3f78ab'] : ['#c3c2ba', '#a9a89f'])); })}
    ${flake(119, 112, 5, '#3f78ab', 2)}${flake(156, 140, 5, '#3f78ab', 2)}${flake(193, 112, 5, '#3f78ab', 2)}
    <rect x="77" y="99" width="156" height="62" rx="6" fill="none" stroke="#2f6da3" stroke-width="3.500" stroke-dasharray="7 4"/>
    <path d="M82 164L226 174V178L82 168Z" fill="#dfe6e8"/><rect x="104" y="180" width="104" height="13" rx="3" fill="#1f282c"/>
    ${av(50, 130, 74, 130, '#3f78ab', 9)}
    ${tg(38, 108, 'ここだけ', null, null, 12.5)}${tg(280, 42, 'まだ', null, null, 13)}${tg(278, 63, 'ひやさない', 222, 58, 12.5)}${tg(273, 172, 'とりだしぐち', 204, 187, 11.5)}
    ${C('まもなく うれる ぶんだけ ひやす', HC, 16.5)}`);

  // ---------- なつの ごご ----------
  {
    const p = (h, r) => { const a = h * Math.PI / 6; return `${n1(106 + r * Math.sin(a))} ${n1(104 - r * Math.cos(a))}`; };
    add('vnd-h-peak', '320 246', '7がつから 9がつの ごご 1じから 4じは ひやすのを やすむ。ごぜんちゅうに ひやして おく', `
      ${bg(246, '#bfe0ee')}${sun(30, 34, 17)}<path d="M0 164Q90 144 190 160T320 154V208H0Z" fill="#9cc98f"/>${box(0, 184, 320, 24, '#c9bca2')}${box(0, 184, 320, 3, '#ab9d82')}
      <circle cx="109" cy="108" r="67" fill="#4a565d" opacity=".25"/><circle cx="106" cy="104" r="67" fill="#4f7fa8"/><circle cx="106" cy="104" r="59" fill="${WHITE}"/><path d="M106 104L${p(1, 59)}A59 59 0 0 1 ${p(4, 59)}Z" fill="#f2bf6b"/>
      <path d="${rep(12, i => `M${p(i, 58)}L${p(i, i % 3 ? 54 : 51)}`)}" stroke="${INK}" stroke-width="2"/>
      <path d="M106 104L${p(1, 27)}M106 104L${p(0, 44)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="106" cy="104" r="4.500" fill="${RED}"/>
      <g class="lb">${T(97, 68, '12', 14, INK, 'middle', 700)}${T(150, 109, '3', 14, INK, 'middle', 700)}${T(106, 152, '6', 14, INK, 'middle', 700)}${T(62, 109, '9', 14, INK, 'middle', 700)}${T(143, 91, 'やすみ', 12, '#8a4a38', 'middle', 700)}</g>
      ${shadow(254, 200, 54, 4)}${machine(208, 44, 0.7, () => false)}
      <rect x="211" y="124" width="54" height="42" rx="4" fill="#dcebee"/>${flake(238, 145, 14, '#3f78ab', 4)}<path d="M222 129L254 161M254 129L222 161" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
      ${tg(88, 20, '7〜9がつ', null, null, 14.5)}${tg(252, 26, 'ひやさない', null, null, 14, RED)}
      ${tg(106, 184, 'ごご 1じ〜4じ', null, null, 14.5)}
      ${C('ごぜんに ひやして、ごごは おやすみ', HC, 16)}`);
  }
})();
