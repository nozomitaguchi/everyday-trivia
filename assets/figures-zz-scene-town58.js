// 場面の図：まちなか その58（ブランコの こぎかた、あんぜん、れきし）。部品は figures-zz-0kit.js、ブランコは その7・その57 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, arrow, bg, tree, next, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', RED = '#d9503f', TIP = '#e8742f', SK = '#f3cfae', PT = '#4f6f8c', SKY = '#cfe5ec', VB = '#2f5f58', CB = '#5a4a6b', HC = '#8a4a38', hatOf = () => '';
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  const AC = '#3a5a80', HI = '#6b5038';
  const C = (s, c, z = 17) => cap(246, 208, s, c, z);
  const dash = (d, c = TIP, w = 2.4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 5" fill="none"/>`;
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const halves = (a, b, art) => `${box(0, 0, 159, 208, a)}${box(161, 0, 159, 208, b)}${art}${box(159, 0, 2, 208, WHITE)}`;
  const R = Math.PI / 180, r1 = n1;
  const park = (h, y, sky = '#dcebee') => `${bg(h, sky)}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;
  const at = (px, py, a, L) => [px + L * Math.sin(a * R), py + L * Math.cos(a * R)];
  const leg = (a, b, x, y, c = '#5a8bb0', d = '#3f6f94') => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M${a + 2} ${b}L${x + 2} ${y}" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
  const beam = (a, b, c, d) => `<path d="M${a} ${b}L${c} ${d}" stroke="#4f7fa8" stroke-width="10" stroke-linecap="round"/><path d="M${a} ${b - 2}L${c} ${d - 2}" stroke="#7fa9c9" stroke-width="3.500" stroke-linecap="round"/>`;
  const WC = '#6a4257', PK = '#3f6b4a', PH = '#3c5a78';
  const AF = (px, py, G, d, c = '#5a8bb0', e = '#3f6f94') => leg(px, py, px - d, G, c, e) + leg(px, py, px + d, G, c, e);
  const hub = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7fa8"/><circle cx="${x - 1}" cy="${y - 1}" r="${r * 0.5}" fill="#9dc0d8"/>`;
  const SIDE = { g: [0, 0] };
  const fsw = (x, y, L, s, o = {}) => { const w = 11 * s, Y = y + L, b = o.bottom || PT; return `<path d="M${n1(x - w)} ${y}V${Y}M${n1(x + w)} ${y}V${Y}" stroke="#5d6c75" stroke-width="3" stroke-dasharray="4.500 1.800"/>${o.empty ? '' : person(x, n1(Y + 12.5 * s), s, { legs: false, arm: `<path d="M-6 -21.500L-9 -17L-11 -23M6 -21.500L9 -17L11 -23" stroke="${o.top}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-11" cy="-24" r="2" fill="${SK}"/><circle cx="11" cy="-24" r="2" fill="${SK}"/>`, ...o })}${box(n1(x - 13 * s), Y, n1(26 * s), 5, '#a97b55')}${box(n1(x - 13 * s), Y, n1(26 * s), 2, '#c9a27c')}${o.empty ? '' : `<path d="M${n1(x - 3.4 * s)} ${Y}v${n1(11 * s)}M${n1(x + 3.4 * s)} ${Y}v${n1(11 * s)}" stroke="${b}" stroke-width="${n1(5 * s)}" stroke-linecap="round"/><path d="M${n1(x - 4.4 * s)} ${n1(Y + 13 * s)}h${n1(2 * s)}M${n1(x + 2.4 * s)} ${n1(Y + 13 * s)}h${n1(2 * s)}" stroke="${INK}" stroke-width="${n1(4 * s)}" stroke-linecap="round"/>`}`; };
  const sand = (y, h = 208) => `${box(0, y, 320, h - y, '#d9c08f')}<path d="M0 ${y}Q80 ${y - 5} 160 ${y}T320 ${y}V${y + 5}Q240 ${y + 9} 160 ${y + 5}T0 ${y + 5}Z" fill="#bfa470"/>`;
  const say = (x, y, w, h, s, tx, ty, z = 15) => `<path d="M${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${y + h - 12}Q${x + w} ${y + h} ${x + w - 12} ${y + h}H${x + 12}Q${x} ${y + h} ${x} ${y + h - 12}V${y + 12}Q${x} ${y} ${x + 12} ${y}Z" fill="${WHITE}"/><path d="M${n1(x + w / 2 - 8)} ${y + h - 2}L${tx} ${ty}L${n1(x + w / 2 + 8)} ${y + h - 2}Z" fill="${WHITE}"/><g class="lb">${T(x + w / 2, n1(y + h / 2 + z * 0.36), s, z, INK, 'middle', 700)}</g>`;
  const plus = (x, y, r = 11, k = '＋') => k === '＝' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${TIP}"/><path d="M${x - r * 0.5} ${y - r * 0.25}h${r}M${x - r * 0.5} ${y + r * 0.25}h${r}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${TIP}"/><path d="M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const rider = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', robe, hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false, over = '' } = o;
    const bottom = o.bottom || (robe ? top : '#4f6f8c');
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="${robe ? 8 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${robe ? '#8a6449' : INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="${robe ? 5.4 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF)}${leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/>${robe ? `<path d="M-5.200 -8H5.700V-3H-5.200Z" fill="${robe}"/>` : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${over}${arm(armN)}</g>`;
  };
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
  const arc = (px, py, L, a, b, c, w = 3.5, both = true) => {
    const p = at(px, py, a, L), q = at(px, py, b, L), h = (e, an, m) => `<path transform="translate(${r1(e[0])} ${r1(e[1])}) rotate(${r1(-an + (m > 0 ? 0 : 180))})" d="M-1 -${w * 1.7}L${w * 2.6} 0L-1 ${w * 1.7}Z" fill="${c}" stroke="${c}" stroke-width="1.500" stroke-linejoin="round"/>`;
    return `<path d="M${r1(p[0])} ${r1(p[1])}A${L} ${L} 0 0 0 ${r1(q[0])} ${r1(q[1])}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="8 6"/>${h(q, b, 1)}${both ? h(p, a, -1) : ''}`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  // うしろむきに もどる 弧。a（右）から b（左）へ、矢じりは b
  const back = (px, py, L, a, b, c, w = 3.5) => { const p = at(px, py, a, L), q = at(px, py, b, L); return `<path d="M${n1(p[0])} ${n1(p[1])}A${L} ${L} 0 0 1 ${n1(q[0])} ${n1(q[1])}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="8 6"/><path transform="translate(${n1(q[0])} ${n1(q[1])}) rotate(${n1(180 - b)})" d="M-1 -${w * 1.7}L${w * 2.6} 0L-1 ${w * 1.7}Z" fill="${c}"/>`; };
  // たって のる 人（よこから）。low は しゃがむ
  const stander = (px, py, a, L, s, o = {}) => {
    const q = at(px, py, a, L).map(n1), low = o.low, hx = low ? 0 : 0, hy = low ? -25 : -36;
    return `<g transform="translate(${q[0]} ${q[1]}) rotate(${-a})"><path d="M0 ${-L}V0" stroke="#5d6c75" stroke-width="${o.cw || 3}" stroke-dasharray="4.500 1.800"/><rect x="${n1(-7 * s)}" y="0" width="${n1(14 * s)}" height="5" rx="1.500" fill="#a97b55"/><rect x="${n1(-7 * s)}" y="0" width="${n1(14 * s)}" height="2.500" rx="1" fill="#c9a27c"/>${rider((low ? -10 : -6) * s, (low ? -11 : -20.5) * s, s, low ? { armN: [[0, -13], [5, -8], [10, -14]], legF: [[-1, 1], [8, -3], [7, 7]], legN: [[1, 1], [11, -2], [9, 7]], rot: 0, ...o } : { armN: [[0, -13], [4, -8], [6, -15.5]], legF: [[-1, 0], [1, 9], [2, 17]], legN: [[1, 0], [4, 9], [5, 17]], ...o })}</g>`;
  };
  const BOYT = { top: '#6a98bd', hair: '#5a4334' }, BACKL = [[1, 1], [10, 2], [6, 12]], BACKF = [[0, 0], [10, 1], [5, 11]], FL = [[1, 1], [12, -1], [23, 0]], FF = [[0, 0], [12, -3], [23, -4]];
  const HILL = '#a9c79a';

  // ===== ブランコの こぎかた =====
  add('swg-pendulum', '320 246', 'ブランコは ふりこ。いって かえって くる じかんは きまって いて、くさりが ながいほど ゆっくり', `
    ${park(246, 132)}${cloud(30, 30, 0.6)}${sand(184)}
    ${AF(104, 24, 192, 62)}<g opacity=".3">${swing(104, 24, -28, 122, 1.45, { ...SIDE, empty: 1 })}</g>${shadow(150, 194, 26, 3)}${swing(104, 24, 28, 122, 1.45, { ...SIDE, ...BOYT, happy: true })}${hub(104, 24)}
    ${arc(104, 24, 146, -24, 24, TIP, 3.6)}
    ${AF(252, 88, 192, 38, '#6fae8f', '#4d8a6c')}<g opacity=".3">${swing(252, 88, -28, 60, 0.85, { ...SIDE, empty: 1 })}</g>${shadow(276, 194, 16, 2.5)}${swing(252, 88, 28, 60, 0.85, { ...SIDE, ...KID, happy: true })}${hub(252, 88, 5)}
    ${arc(252, 88, 76, -24, 24, TIP, 2.8)}
    ${tg(174, 56, 'ながい', 124, 62, 12.5)}${tg(252, 64, 'みじかい', null, null, 12.5)}
    ${tg(104, 197, 'ゆっくり', null, null, 13, RED)}${tg(252, 197, 'はやい', null, null, 13)}
    ${tg(228, 20, 'リズムは きまって いる', null, null, 13)}
    ${C('ブランコは ふりこ', PH, 18)}`);

  {
    const P = [160, 14], L = 138, turn = (d, x, y, r) => `<path d="${d}" stroke="${TIP}" stroke-width="5" fill="none" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${r})" d="M-8 -9L9 0L-8 9Z" fill="${TIP}" stroke="${TIP}" stroke-width="1.500" stroke-linejoin="round"/>`;
    add('swg-seated', '320 246', 'すわりこぎ。まえの はしでは からだを うしろに たおして あしを のばし、うしろの はしでは からだを まえに おこして あしを まげる', `
      ${bg(246, '#dcebee')}<path d="M0 150Q80 132 160 146T320 140V208H0Z" fill="${HILL}"/>${sand(182)}
      ${AF(...P, 206, 58, '#8fb0c6', '#7698b0')}${arc(...P, 172, -20, 20, WHITE, 3.5)}
      ${swing(...P, -36, L, 2, { ...SIDE, ...BOYT, w: 13, lean: 12, legN: [[1, 1], [10, 2], [6, 12]], legF: [[0, 0], [9, 2], [4, 11]] })}
      ${swing(...P, 36, L, 2, { ...SIDE, ...BOYT, w: 13, lean: 24, happy: true, head: 16, toe: -40, legN: [[1, 1], [11, 4], [21, 8]], legF: [[0, 0], [11, 2], [22, 4]] })}${hub(...P, 8)}
      ${turn('M50 48Q68 34 90 40', 97, 43, 22)}${turn('M238 46Q208 32 184 52', 177, 58, 138)}
      ${tg(52, 18, 'まえへ おこす', null, null, 13)}${tg(262, 18, 'うしろへ たおす', null, null, 13)}
      ${tg(60, 172, 'まげる', 105, 132, 13)}${tg(286, 154, 'のばす', 262, 98, 13)}
      ${tg(52, 197, 'うしろの はし', null, null, 12)}${tg(270, 197, 'まえの はし', null, null, 12)}
      ${C('すわりこぎ', PK, 19)}`);
  }

  {
    const X = [44, 121, 198, 275], G0 = 182, blk = (x, y, h, [a, b, c]) => `${box(x - 21, n1(y), 42, n1(h), a)}${box(x - 21, n1(y), 42, 4, b)}${box(x + 14, n1(y), 7, n1(h), c)}`, BL = ['#6a98bd', '#9dc0d8', '#4f7fa8'], GR = ['#4f9a6b', '#7fc096', '#3a7d53'];
    const mini = (x, a, f) => { const p = n1(x - 6 - a * 0.7); return `${ln(`M${p - 22} 12H${p + 22}`, '#4f7fa8', 6)}${f(p, 12, a, 56, 0.85)}`; };
    add('swg-add', '320 246', 'すわりこぎでは、いちおうふく ごとに ゆれに きまった ぶんが たされる', `
      ${bg(246, '#dcebee')}<path d="M0 156Q80 142 160 154T320 150V208H0Z" fill="${HILL}"/>${sand(G0)}
      ${X.map((x, i) => { const h = 20 + 24 * i; return `${shadow(x, G0, 26, 3)}${i ? blk(x, G0 - h + 24, h - 24, BL) + blk(x, G0 - h, 24, GR) + `<path d="M${x - 10} ${G0 - h + 13}h14M${x - 3} ${G0 - h + 6}v14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : blk(x, G0 - 20, 20, BL)}${mini(x, [8, 17.6, 27.2, 36.8][i], (...p) => swing(...p, { ...SIDE, ...BOYT, w: 5, legN: FL, legF: FF, toe: -40, lean: 10 }))}`; }).join('')}
      ${[0, 1, 2].map(i => next((X[i] + X[i + 1]) / 2 - 3, 172, WHITE)).join('')}
      ${tg(76, 128, 'おなじ ぶんを たす', 114, 146, 12)}${tg(160, 196, 'いちおうふく ごとに', null, null, 12.5)}
      ${C('きまった ぶんずつ ふえる', PK, 18)}`);
    add('swg-times', '320 246', 'たちこぎでは、いちおうふく ごとに ゆれが なんばいかに なる', `
      ${bg(246, '#f5e2c4')}<path d="M0 150Q80 160 170 146T320 154V208H0Z" fill="#c3c58c"/>${sand(G0)}
      ${X.map((x, i) => { const h = [16.5, 28.3, 49.5, 84.8][i]; return `${shadow(x, G0, 26, 3)}${blk(x, G0 - h, h, ['#d98a4e', '#f0b27a', '#b86a32'])}${mini(x, [7, 12, 21, 36][i], (...p) => stander(p[0], p[1], p[2], 62, 0.85, { cw: 2.2, top: '#5f9f7f', low: 1, hair: '#3f3a36' }))}`; }).join('')}
      ${[0, 1, 2].map(i => { const x = (X[i] + X[i + 1]) / 2, y = [146, 130, 98][i]; return `<circle cx="${x}" cy="${y}" r="12" fill="${TIP}"/><path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>${next(x - 3, 172, WHITE)}`; }).join('')}
      ${tg(66, 112, 'まいかい なんばいか', null, null, 12)}${tg(160, 196, 'いちおうふく ごとに', null, null, 12.5)}
      ${C('なんばいかずつ ふえる', PK, 18)}`);
  }

  {
    const P = [160, 16], L = 146;
    add('swg-standing', '320 246', 'たちこぎ。いちばん したで たちあがり、はしで しゃがむ。たつと ふりこが みじかく なって はやく なる', `
      ${park(246, 140, '#e3e0ee')}${tree(16, 158, 1)}${sand(184)}
      ${AF(...P, 194, 74)}${shadow(160, 194, 34, 3)}
      <g opacity=".5">${stander(...P, -42, L, 1.35, { top: '#5f9f7f', hair: '#3f3a36', low: 1 })}</g>${stander(...P, 42, L, 1.35, { top: '#5f9f7f', hair: '#3f3a36', low: 1 })}${stander(...P, 0, L, 1.45, { top: '#5f9f7f', hair: '#3f3a36', happy: true })}${hub(...P)}
      ${arc(...P, 170, 10, 30, TIP, 3.4, false)}
      ${ln('M182 22V130M177 22H187M177 130H187', RED, 2.6)}<circle cx="151" cy="130" r="4.500" fill="${RED}" stroke="${WHITE}" stroke-width="1.500"/>${dash('M155 130H178', RED, 1.6)}
      ${tg(262, 24, 'みじかく なる', 182, 44, 12.5, RED)}${tg(282, 62, 'はしで', null, null, 12.5)}${tg(282, 85, 'しゃがむ', 243, 110, 12.5)}
      ${tg(66, 174, 'したで たつ', 158, 142, 13)}${tg(254, 194, 'はやく なる', null, null, 13)}
      ${C('たちこぎ', PK, 19)}`);
  }
  {
    // よこ = ゆれの おおきさ、たて = いちおうふくで ふえる ぶん。すわりは いつも おなじ、たちは ゆれに ひれい
    add('swg-compare', '320 246', 'ゆれが ちいさい うちは すわりこぎ、おおきく なると たちこぎの ほうが よく きく', `
      ${park(246, 120)}${box(24, 196, 8, 12, '#6b4526')}${box(288, 196, 8, 12, '#6b4526')}<rect x="6" y="6" width="308" height="194" rx="8" fill="#a97b55"/><rect x="12" y="12" width="296" height="182" rx="4" fill="#f6ecd2"/>
      ${box(42, 20, 128, 138, '#cfe6d2')}${box(170, 20, 130, 138, '#f3d9b8')}${dash('M170 20V158', '#a98c58', 1.8)}
      ${swing(78, 24, 14, 66, 0.95, { ...SIDE, ...BOYT, happy: true, w: 6 })}${ln('M54 24H102', '#4f7fa8', 6)}
      ${stander(190, 24, 30, 62, 0.85, { cw: 2.4, top: '#e0884a', hair: '#3f3a36', low: 1 })}${ln('M178 24H222', '#4f7fa8', 6)}
      ${ln('M42 114H300', '#2e8a63', 5)}${ln('M42 158L300 69', '#d9702c', 5)}${ln('M42 18V158H304', INK, 2.4)}<path d="M38 22L42 13L46 22ZM300 154L309 158L300 162Z" fill="${INK}"/>
      ${tg(82, 134, 'すわり', 92, 114, 12.5, '#2e7a58')}${tg(268, 40, 'たち', 284, 74.5, 12.5, '#b8561c')}
      <g class="lb">${rep(4, i => T(27, 62 + i * 15, 'よく きく'.replace(' ', '')[i], 13))}${T(172, 180, 'ゆれの おおきさ →', 13.5)}</g>
      ${C('ちいさい ときは すわり', PK, 18)}`);
  }

  {
    const P = [168, 18], L = 138, ball = (a, c) => { const p = at(...P, a, 152); return `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="7" fill="${c}" stroke="${WHITE}" stroke-width="2"/>`; };
    add('swg-timing', '320 246', 'ゆれが ちいさい うちは まんなかを まえへ とおる ときに うしろへ たおす。おおきく なると うしろの はしの ほうへ はやめる', `
      ${park(246, 136)}${sun(292, 28, 12)}${sand(186)}
      ${AF(...P, 194, 70, '#8fb0c6', '#7698b0')}
      ${swing(...P, -46, L, 1.3, { ...SIDE, top: '#e0884a', hair: '#5a4334', lean: 62, legN: [[1, 1], [11, 2], [21, 6]], legF: [[0, 0], [11, 1], [21, 3]] })}
      ${swing(...P, 0, L, 1.3, { ...SIDE, top: '#5f9f7f', hair: '#5a4334', lean: 44, happy: true, legN: [[1, 1], [12, 0], [23, 0]], legF: [[0, 0], [12, -2], [23, -3]] })}${hub(...P)}
      ${ball(0, '#3a7d53')}${ball(-46, '#d9702c')}${back(...P, 152, -6, -38, RED, 3.6)}
      ${av(214, 154, 252, 146, WHITE, 8)}
      ${tg(276, 134, 'まえへ', null, null, 12.5)}
      ${tg(206, 192, 'ちいさい ゆれ', 168, 170, 12.5, '#3a7d53')}${tg(52, 160, 'おおきい ゆれ', 58.7, 123.6, 12.5, '#b8561c')}${tg(98, 186, 'はやめる', null, null, 13, RED)}
      ${tg(62, 20, 'うしろへ たおす', null, null, 13)}
      ${C('たおす タイミングが かわる', PH, 18)}`);
  }

  {
    const k = 50, G0 = 146, HR = ['#3f3a36', '#5a4334', '#4a3b30', '#6b4a35'], TP = ['#c9634e', '#6a98bd', '#e5b844', '#5f9f7f', '#9a86bd', '#e09d62', '#4f7fa8', '#e58f86', '#7aa06a', '#8a6449'];
    const one = (x, m, o) => { const y = G0 - m * k, h = m * k; return `${leg(x - 38, y, x - 43, 164)}${leg(x + 38, y, x + 43, 164)}${beam(x - 39, y, x + 39, y)}${fsw(x, y + 3, h - 3, 0.95, o)}${ln(`M${x + 24} ${y + 4}V${G0}M${x + 20} ${G0}h8`, RED, 2.2)}`; };
    add('swg-study', '320 246', 'くさりの ながさが ちがう みっつの ブランコで、じゅうにんの こぎかたを はかった', `
      ${park(246, 112)}${box(0, 158, 320, 50, '#d9c08f')}
      ${one(54, 1.61, { empty: 1 })}${one(160, 1.81, { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' })}${one(266, 2.01, { empty: 1 })}
      ${tg(51, 45, '1.61メートル', null, null, 12)}${tg(160, 35, '1.81メートル', null, null, 12)}${tg(266, 25, '2.01メートル', null, null, 12)}
      ${TP.map((c, i) => { const x = 23 + i * 30.4; return `<path d="M${n1(x - 12)} 208V201Q${n1(x - 12)} 193 ${n1(x)} 193T${n1(x + 12)} 201V208Z" fill="${c}"/>${i % 3 === 1 ? `<path d="M${n1(x - 9)} 183V197H${n1(x + 9)}V183Z" fill="${HR[i % 4]}"/>` : ''}<circle cx="${n1(x)}" cy="183" r="9" fill="${HR[i % 4]}"/><path d="M${n1(x - 6)} 180Q${n1(x - 4)} 176 ${n1(x)} 176" stroke="#fff" stroke-width="1.500" opacity=".3" fill="none"/>`; }).join('')}
      ${C('10にんの こぎかたを はかった', PH, 18)}`);
  }

  {
    const legs = (x, y, s, b) => `<path d="M${n1(x - 3 * s)} ${y}v${n1(11 * s)}M${n1(x + 3 * s)} ${y}v${n1(11 * s)}" stroke="${b}" stroke-width="${n1(5 * s)}" stroke-linecap="round"/><path d="M${n1(x - 4 * s)} ${n1(y + 13 * s)}h${n1(2 * s)}M${n1(x + 2 * s)} ${n1(y + 13 * s)}h${n1(2 * s)}" stroke="${INK}" stroke-width="${n1(4 * s)}" stroke-linecap="round"/>`;
    const ch = (x, w, y) => `<path d="M${x - w} 30V${y}M${x + w} 30V${y}" stroke="#5d6c75" stroke-width="3" stroke-dasharray="4.500 1.800"/>`, st = (x, w, y) => `${box(x - w - 4, y, 2 * w + 8, 6, '#a97b55')}${box(x - w - 4, y, 2 * w + 8, 2.5, '#c9a27c')}`;
    const arm = (c, d, k) => `<path d="M${6 * d} -21.500L${10 * d} -17L${11.5 * d} -24" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${11.5 * d}" cy="-25" r="2" fill="${SK}"/>${k || ''}`;
    add('swg-safe', '320 246', 'ブランコは ふたりで のらない、たって こがない。こうえんの きまりを まもる', `
      ${park(246, 128)}${sand(182)}${leg(12, 30, 6, 190)}${leg(308, 30, 314, 190)}${beam(10, 30, 310, 30)}
      ${ch(84, 31, 136)}${shadow(84, 190, 40, 4)}${person(69, 153, 1.6, { ...BOYT, legs: false, arm: arm(BOYT.top, -1) })}${person(99, 153, 1.6, { ...KID, legs: false, arm: arm(KID.top, 1) })}${st(84, 31, 136)}${legs(69, 141, 1.5, PT)}${legs(99, 141, 1.5, '#8a5a6a')}
      ${ch(232, 20, 158)}${shadow(232, 190, 30, 4)}${person(232, 158, 1.75, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', arm: arm('#5f9f7f', -1) + arm('#5f9f7f', 1) })}${st(232, 20, 158)}
      ${mark(140, 62, false, 14)}${mark(282, 62, false, 14)}
      ${tg(84, 193, 'ふたりのり', null, null, 13.5)}${tg(232, 193, 'たちこぎ', null, null, 13.5)}
      ${C('きまりで だめな ことが ある', PK, 18)}`);
  }

  add('swg-look', '320 246', 'ブランコを こぐ ひとを はなれて みる。はしで からだが どちらに たおれて いるか みる', `
    ${park(246, 118)}${cloud(30, 40, 0.7)}${tree(92, 124, 0.9)}${sand(176)}
    ${AF(92, 20, 186, 54)}<g opacity=".3">${swing(92, 20, -40, 112, 1.35, { ...SIDE, empty: 1 })}</g>${shadow(140, 188, 24, 3)}${swing(92, 20, 40, 112, 1.35, { ...SIDE, top: '#e5b844', bottom: '#c9634e', long: true, hair: '#6b4a35', happy: true, lean: 18, head: 18, toe: -40, legN: FL, legF: FF })}${hub(92, 20)}
    ${ln('M128 34Q112 40 108 56', TIP, 3.5)}<path d="M102 52L107 64L115 55Z" fill="${TIP}"/><g class="lb">${T(140, 38, '？', 22, TIP, 'middle', 700)}</g>
    ${shadow(278, 204, 28, 4)}${stand([278, 203], 2.2, { ...BOY, flip: -1, happy: true, armN: [[1, -13], [6, -9], [9, -15]] })}
    ${dash('M268 100L208 88', '#4f7fa8', 2.4)}
    ${av(196, 193, 152, 193, WHITE, 7)}${av(196, 193, 240, 193, WHITE, 7)}
    ${tg(258, 32, 'はなれて みる', null, null, 13.5)}
    ${C('からだは どっちに たおれる？', PK, 17.5)}`);

  // ===== ちかづかない =====
  {
    const P = [112, 18], L = 138;
    add('sgs-hit', '320 246', 'ゆれる いすは いちばん したを とおる ときが いちばん はやい。いきおいの ついた いすに ぶつかると けがを する', `
      ${park(246, 130)}${cloud(286, 32, 0.6)}${sand(182)}${mt('M22 190Q112 176 208 190Q112 206 22 190Z', RED).replace('/>', ' opacity=".35"/>')}
      ${AF(...P, 192, 66)}<g opacity=".25">${swing(...P, -38, L, 1.4, { ...SIDE, empty: 1 })}${swing(...P, -20, L, 1.4, { ...SIDE, empty: 1 })}</g><g opacity=".25">${swing(...P, 38, L, 1.4, { ...SIDE, empty: 1 })}</g>
      ${ln('M52 128H84M44 142H80M54 156H86', WHITE, 4)}
      ${swing(...P, 0, L, 1.5, { ...SIDE, ...BOYT })}${hub(...P)}${av(126, 176, 186, 176, TIP, 10)}
      ${shadow(278, 198, 24, 4)}${stand([278, 197], 1.75, { ...KID, flip: -1, armN: [[1, -13], [5, -8], [8, -13]] })}
      ${mark(232, 142, false, 14)}
      ${tg(112, 196, 'いちばん したが いちばん はやい', null, null, 11.5)}
      ${tg(262, 92, 'ちかづかない', null, null, 13)}
      ${C('いきおいが ついて いる', AC, 18)}`);
  }

  {
    const P = [190, 18], L = 134;
    add('sgs-fall', '320 246', 'ブランコから おちた ところに、もどって きた いすが あたる ことが ある。ふたりのりで うしろに おちた れいも ある', `
      ${park(246, 132, '#e3e0ee')}${sand(174)}
      ${AF(...P, 190, 68)}<g opacity=".25">${swing(...P, 18, L, 1.4, { ...SIDE, empty: 1, w: 11 })}</g>${swing(...P, 44, L, 1.4, { ...SIDE, empty: 1, w: 11 })}${hub(...P)}
      ${back(...P, 152, 34, -6, RED, 4.5)}
      ${shadow(142, 196, 34, 4)}${rider(128, 189, 1.7, { ...BOYT, armN: [[0, -13], [-6, -6], [-9, 2]], legN: [[1, 1], [10, -5], [18, 1]], legF: [[0, 1], [11, 0], [21, 1]] })}
      <circle cx="62" cy="66" r="50" fill="${WHITE}"/><circle cx="62" cy="66" r="47" fill="#cfe5ec"/>
      <path d="M43 24V88M81 24V88" stroke="#5d6c75" stroke-width="2.500" stroke-dasharray="4.500 1.800"/>${person(52, 98, 0.98, { ...BOYT, legs: false })}${person(72, 98, 0.98, { ...KID, legs: false })}${box(39, 87, 46, 5, '#a97b55')}<path d="M49 91v9M55 91v9M69 91v9M75 91v9" stroke="${PT}" stroke-width="4.500" stroke-linecap="round"/>${mark(100, 34, false, 11)}
      ${tg(62, 128, 'ふたりのり', null, null, 12.5)}
      ${tg(276, 58, 'もどる いす', 283, 114, 12.5)}${tg(56, 180, 'おちた ところ', 116, 197, 12.5)}
      ${C('おちた ところに いすが もどる', AC, 17.5)}`);
  }

  {
    const path = (a, b, c, d) => mt(`M${a} 116H${b}L${d} 208H${c}Z`, '#d8d5cb') + mt(`M${a} 116h2L${c + 5} 208h-5Z`, '#b9b5a8') + mt(`M${b - 2} 116h2L${d} 208h-5Z`, '#b9b5a8');
    add('sgs-path', '320 246', 'ブランコが とおりみちに ちかすぎると、とおる ひとと ぶつかる じこの もとに なる', `
      ${halves('#dcebee', '#dcebee', '')}${box(0, 112, 159, 96, HILL)}${box(161, 112, 159, 96, HILL)}
      ${path(98, 124, 88, 156)}${path(286, 306, 272, 318)}
      ${mt('M4 190Q48 176 92 190Q48 202 4 190Z', '#d9c08f')}${mt('M166 190Q204 178 240 190Q204 202 166 190Z', '#d9c08f')}
      ${AF(48, 34, 190, 40)}${swing(48, 34, 40, 98, 1.05, { ...SIDE, ...BOYT })}${hub(48, 34, 5)}
      ${arc(48, 34, 116, -18, 38, RED, 3)}
      ${shadow(140, 196, 14, 3)}${stand([140, 195], 1.35, { ...KID, flip: -1, armN: [[0, -13], [4, -7], [7, -4]] })}
      ${AF(204, 58, 190, 32)}<g opacity=".25">${swing(204, 58, -28, 76, 0.85, { ...SIDE, empty: 1 })}</g>${swing(204, 58, 28, 76, 0.85, { ...SIDE, ...BOYT, happy: true })}${hub(204, 58, 5)}
      ${shadow(298, 196, 14, 3)}${stand([298, 195], 1.35, { ...KID, flip: -1, happy: true, armN: [[0, -13], [4, -7], [7, -4]] })}
      ${av(257, 168, 242, 168, WHITE, 6)}${av(253, 168, 272, 168, WHITE, 6)}
      ${mark(140, 50, false, 13)}${mark(262, 60, true, 13)}
      ${tg(80, 16, 'みちに ちかすぎる', null, null, 13)}${tg(240, 16, 'はなれて いる', null, null, 13)}${tg(110, 197, 'みち', null, null, 12)}${tg(258, 197, 'みち', 280, 188, 12)}
      ${box(159, 0, 2, 208, WHITE)}
      ${C('みちに ちかすぎない', AC, 18)}`);
  }

  {
    // 1メートル = 27
    const G0 = 160, zone = (x, w, r) => `<ellipse cx="${x}" cy="${G0 + 4}" rx="${w / 2 + r}" ry="17" fill="#cfe6d2"/><ellipse cx="${x}" cy="${G0 + 4}" rx="${w / 2 + r}" ry="17" fill="none" stroke="#2e8a63" stroke-width="2.500" stroke-dasharray="6 4"/>`;
    const dim = (x, w, r) => { const a = x - w / 2, b = x + w / 2, y = G0 + 6; return `${av(a - 12, y, a - r + 1, y, TIP, 6)}${ln(`M${a} ${y}H${a - 14}M${b} ${y}H${b + 14}`, TIP, 3)}${av(b + 12, y, b + r - 1, y, TIP, 6)}`; };
    const hgt = (x, y) => ln(`M${x} ${y}V${G0}M${x - 4} ${y}h8M${x - 4} ${G0}h8`, RED, 2.2);
    add('sgs-zone', '320 246', 'ゆうぐの まわりには、おちても ほかの ものに あたらない あきを とる。おちる たかさが 60センチいかなら 1.5メートル、それより たかいと 1.8メートルが いちばん すくない', `
      ${bg(246, '#dcebee')}${box(0, 124, 320, 84, HILL)}${tree(148, 126, 0.9)}${tree(306, 124, 0.8)}
      ${zone(76, 56, 40.5)}${zone(238, 56, 48.6)}
      ${shadow(76, G0 + 3, 32, 4)}${box(50, G0 - 14, 7, 18, '#8a6446')}${box(95, G0 - 14, 7, 18, '#8a6446')}<rect x="46" y="${G0 - 16}" width="60" height="7" rx="3" fill="#c9a27c"/>
      ${stand([72, G0 - 16], 0.95, { ...KID, happy: true, armN: [[0, -13], [6, -13], [12, -14]] })}
      ${shadow(238, G0 + 3, 32, 4)}${[214, 262].map(x => box(x - 3, 78, 6, 86, '#4f7fa8') + box(x + 1, 78, 2, 86, '#3f6f94')).join('')}${ln('M214 144H262M214 126H262M214 82H262', '#5a8bb0', 4)}<rect x="208" y="107" width="60" height="7" rx="3" fill="#e5b844"/><rect x="208" y="111" width="60" height="3" rx="1.500" fill="#c4972c"/>
      ${stand([236, 107], 0.95, { ...BOY, happy: true, armN: [[1, -13], [6, -8], [11, -10]] })}
      ${hgt(114, G0 - 16)}${hgt(280, 109)}
      ${dim(76, 56, 40.5)}${dim(238, 56, 48.6)}
      ${tg(160, 18, 'おちる たかさ', null, null, 13, RED)}${tg(76, 44, '60センチいか', null, null, 13)}${tg(238, 44, 'それより たかい', null, null, 13)}
      ${tg(76, 194, '1.5メートル', null, null, 14)}${tg(238, 194, '1.8メートル', null, null, 14)}
      ${C('まわりに あきを とる', PK, 18)}`);
  }

  {
    const chip = (x, y, r, c) => `<rect x="${x}" y="${y}" width="15" height="6" rx="2" transform="rotate(${r} ${x + 7} ${y + 3})" fill="${c}"/>`, CC = ['#e0b07a', '#a8713f', '#cf9a60', '#8f5c30'];
    const sw = x => `<path d="M${x - 26} 0V74M${x + 26} 0V74" stroke="#5d6c75" stroke-width="4" stroke-dasharray="7 2.500"/><rect x="${x - 34}" y="72" width="68" height="10" rx="4" fill="#a97b55"/><rect x="${x - 34}" y="72" width="68" height="5" rx="2.500" fill="#c9a27c"/>`;
    add('sgs-ground', '320 246', 'おちた ときの ために、じめんを ウッドチップや ゴムなどの やわらかい そざいに する。コンクリートや いしが むきだしなのは あぶない', `
      ${halves('#dcebee', '#e6e2da', '')}${box(0, 96, 159, 24, HILL)}${box(161, 96, 159, 24, '#b9c2a8')}
      ${box(0, 116, 82, 92, '#c48c55')}${rep(30, i => chip(-6 + (i % 5) * 17 + (Math.floor(i / 5) % 2) * 7, 118 + Math.floor(i / 5) * 14, (i * 53) % 70 - 35, CC[i % 4])).replace(/x="(-?\d+)" y="(\d+)" width="15"/g, (m, x) => +x > 66 ? m.replace('15', `${82 - x}`) : m)}
      ${box(82, 116, 77, 92, '#8a6a4c')}${box(82, 116, 77, 40, '#4f8a78')}${box(82, 116, 77, 8, '#7fb5a3')}<path d="M120 116V132q8 -4 8 4t-8 4V156" stroke="#3a6e5e" stroke-width="2" fill="none"/>${rep(16, i => `<circle cx="${87 + (i * i * 7 + i * 13) % 69}" cy="${129 + (i * i * 5 + i * 3) % 23}" r="1.500" fill="${i % 2 ? '#a9d0c2' : '#33604f'}"/>`)}
      ${box(161, 116, 159, 92, '#a9aaa6')}${box(161, 116, 159, 9, '#c6c7c2')}<path d="M196 125L204 142L198 158L210 172M280 125L272 138L278 150" stroke="#83847f" stroke-width="2.500" fill="none"/>
      <path d="M238 142Q240 122 256 121Q276 121 278 142Z" fill="#8a8c88"/><path d="M242 136Q246 125 256 124Q250 130 250 142H238Z" fill="#c6c7c2"/><path d="M284 144Q286 130 296 130Q308 132 308 144Z" fill="#7a7c79"/><path d="M286 140Q290 132 296 132Q292 138 292 144H284Z" fill="#b5b6b1"/>
      ${sw(80)}${sw(240)}${mark(80, 36, true, 15)}${mark(240, 36, false, 15)}
      ${tg(44, 193, 'ウッドチップ', null, null, 11.5)}${tg(122, 190, 'ゴム', 140, 142, 13)}${tg(212, 193, 'コンクリート', null, null, 13)}${tg(286, 166, 'いし', 260, 134, 13)}${tg(80, 98, 'やわらかい', null, null, 13)}${tg(240, 98, 'かたい', null, null, 13)}
      ${box(159, 0, 2, 208, WHITE)}
      ${C('したは やわらかく', PK, 18)}`);
  }

  {
    add('sgs-risk', '320 246', 'こどもが じぶんで はんだん できる きけんが「リスク」、はんだん できない きけんが「ハザード」。たかく こぐ こわさは リスク、さびた かなぐは ハザードで おとなが なくす', `
      ${halves('#f6e8bd', '#f1d6cd', '')}<path d="M0 142Q80 124 159 140V208H0Z" fill="#b7c98a"/><path d="M161 150Q240 134 320 146V208H161Z" fill="#c9b98c"/>
      ${AF(56, 40, 182, 42)}${swing(56, 40, 48, 88, 1.1, { ...SIDE, ...BOYT, lean: 6, toe: -30 })}${hub(56, 40)}${arc(56, 40, 106, -22, 34, TIP, 3.2)}
      ${box(161, 48, 159, 15, '#4f7fa8')}${box(161, 48, 159, 5, '#7fa9c9')}
      <circle cx="198" cy="92" r="37" fill="${WHITE}"/><circle cx="198" cy="92" r="33.500" fill="#cfe5ec"/><path d="M167 78A33.500 33.500 0 0 1 229 78Z" fill="#4f7fa8"/>${box(188, 72, 20, 17, '#9a5a34')}${box(188, 72, 6, 17, '#c07f50')}<circle cx="198" cy="99" r="11" fill="none" stroke="#a8622f" stroke-width="7"/><path d="M190 92A11 11 0 0 1 204 90" stroke="#d99a5e" stroke-width="3" fill="none"/><circle cx="206" cy="104" r="2.500" fill="#6b3d1f"/><circle cx="192" cy="105" r="2" fill="#6b3d1f"/><path d="M198 112V125" stroke="${INK}" stroke-width="6" opacity=".7"/>
      ${shadow(282, 200, 26, 4)}${stand([280, 199], 2.3, { flip: -1, top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -13], [8, -15], [14, -22]], ex: '<path d="M-9 -28Q-9 -36 1 -36Q11 -36 11 -28L14 -27H-9Z" fill="#e5b844"/><path d="M13 -21L18 -28" stroke="#8a9a9f" stroke-width="3.500" stroke-linecap="round"/><circle cx="19" cy="-30" r="3" fill="none" stroke="#8a9a9f" stroke-width="2.500"/>' })}
      ${tg(80, 18, 'リスク', null, null, 16)}${tg(240, 22, 'ハザード', null, null, 16)}
      ${tg(56, 168, 'たかく こぐ', null, null, 12.5)}${tg(80, 193, 'じぶんで かげん', null, null, 13)}${tg(214, 150, 'さびた かなぐ', 201, 111, 12.5)}${tg(220, 193, 'おとなが なくす', null, null, 12.5)}
      ${C('リスクと ハザード', AC, 18)}`);
  }

  {
    const col = (x, y, c, d, n) => `${box(x - 38, y, 76, 208 - y, c)}${box(x - 38, y, 76, 6, WHITE).replace('/>', ' opacity=".35"/>')}${box(x + 31, y, 7, 208 - y, d)}<circle cx="${x}" cy="${y + 20}" r="11" fill="${WHITE}"/><g class="lb">${T(x, y + 25.500, n, 15, INK, 'middle', 700)}</g>`;
    add('sgs-count', '320 246', 'ゆうぐの じこ 1369けんの うち、すべりだいが 440けんで いちばん おおく、つぎが ブランコ、てつぼう、ジャングルジム', `
      ${park(246, 120)}
      ${col(40, 96, '#c9634e', '#a84c39', '1')}${col(120, 114, '#e09d62', '#c97f3e', '2')}${col(200, 132, '#e5b844', '#c4972c', '3')}${col(280, 150, '#9aa5a9', '#7b888d', '4')}
      ${ln('M14 95V53M26 95V53', '#4f7fa8', 3.5)}${ln('M14 64H26M14 74H26M14 84H26', '#5a8bb0', 2.4)}${ln('M12 53V42H28V53', '#5a8bb0', 3)}${box(10, 52, 20, 4, '#e5b844')}<path d="M28 53L62 90H72V95H59L27 58Z" fill="#f0b27a"/><path d="M28 53L62 90H72" stroke="#d98a4e" stroke-width="2.500" fill="none"/>
      ${ln('M88 113L95 62M152 113L145 62', '#5a8bb0', 4.5)}${ln('M93 62H147', '#4f7fa8', 6)}${fsw(120, 64, 32, 0.9, { empty: 1 })}
      ${ln('M172 131V86M200 131V96M228 131V106', '#8a9a9f', 4.5)}${ln('M172 88H200M200 98H228', '#5d6c75', 3.5)}
      ${ln('M254 149V108M267 149V94M280 149V94M293 149V94M306 149V108M254 135H306M254 121H306M254 108H306M267 94H293', '#6f9fc0', 3.4)}${ln('M260 145V104M299 145V104', '#4f7fa8', 2)}
      ${tg(40, 152, '440けん', null, null, 14)}${tg(40, 180, 'すべりだい', null, null, 11.5)}${tg(118, 176, 'ブランコ', null, null, 12)}${tg(197, 174, 'てつぼう', null, null, 12)}
      <g class="lb"><rect x="227" y="183" width="89" height="20" rx="10" fill="${WHITE}"/>${T(271.5, 197.2, 'ジャングルジム', 11.5)}</g>
      ${tg(218, 22, 'ゆうぐの じこ 1369けん', null, null, 13)}
      ${C('みぢかな ゆうぐで おおい', AC, 18)}`);
  }

  {
    const P = [122, 18], L = 138, A = 40, e = at(...P, A, L), xf = n1(e[0] + 9), xb = n1(2 * P[0] - e[0] - 9);
    add('sgs-look', '320 246', 'ブランコの いすが いちばん まえと うしろまで いった とき、どこまで とどくかを、そとから みて、じめんの せんで たしかめる', `
      ${park(246, 128)}${cloud(270, 34, 0.7)}${sand(176)}${box(xb, 184, n1(xf - xb), 14, '#e3a08f')}
      ${AF(...P, 188, 62)}<g opacity=".4">${swing(...P, -A, L, 1.35, { ...SIDE, empty: 1 })}</g>${swing(...P, A, L, 1.35, { ...SIDE, ...BOYT, happy: true })}${hub(...P)}
      ${dash(`M${xf} 132V184M${xb} 132V184`, RED, 2)}${ln(`M${xf} 181V201M${xb} 181V201`, RED, 5)}
      ${arc(...P, 158, -14, 14, WHITE, 3)}
      ${shadow(278, 203, 24, 4)}${stand([278, 202], 1.9, { ...KID, flip: -1, happy: true, armN: [[1, -13], [8, -10], [15, -6]] })}
      ${tg(32, 60, 'うしろ', null, null, 13)}${tg(214, 62, 'まえ', null, null, 13)}
      ${tg(122, 191, 'ここまで とどく', null, null, 13)}${tg(280, 90, 'そとから', null, null, 12.5)}
      ${C('そとから みて たしかめる', AC, 18)}`);
  }

  // ===== ブランコの れきし =====
  const ROPE = { rope: '#a57c51', dash: '' };
  const dk = (s, c) => s.replace(/#f3cfae/g, c);
  const wheat = (x, y, h = 26) => `<path d="M${x} ${y}Q${x + 1} ${y - h / 2} ${x + 2} ${y - h}" stroke="#a98634" stroke-width="2" fill="none"/><ellipse cx="${x + 2.5}" cy="${y - h - 5}" rx="3" ry="7.500" fill="#e5b844"/><path d="M${x + 2.5} ${y - h - 12}v-5M${x} ${y - h - 10}l-2 -5M${x + 5} ${y - h - 10}l2 -5" stroke="#c4972c" stroke-width="1"/>`;
  const wood = (x1, x2, y, G, c = '#8a6449', d = '#6e4c36', w = 8) => `${box(x1, y, w, G - y, c)}${box(x1 + w - 3, y, 3, G - y, d)}${box(x2, y, w, G - y, c)}${box(x2 + w - 3, y, 3, G - y, d)}${box(x1 - 6, y - 4, x2 - x1 + w + 12, w, c)}${box(x1 - 6, y - 4 + w - 3, x2 - x1 + w + 12, 3, d)}`;
  const blossom = (pts, k = ['#e8b4c0', '#f3cdd5']) => pts.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k[i % 2]}"/>`).join('');
  // はなびら
  const petals = a => a.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.600" ry="1.600" transform="rotate(30 ${x} ${y})" fill="#f3cdd5"/>`).join('');

  add('sgr-ritual', '320 246', '4000ねん いじょう まえの メソポタミアや、そのあとの インドで、ほうさくを ねがう ぎしきとして ブランコに のった', `
    ${halves('#f3e0b5', '#f0d9c4', '')}
    <path d="M96 128V108H110V94H124V80H146V94H159V128Z" fill="#cba873"/><path d="M137 80H146V94H159V128H150V100H137Z" fill="#b08c58"/>${box(128, 112, 10, 16, '#7d5f3a')}
    ${box(0, 126, 159, 82, '#c9b36a')}${box(161, 126, 159, 82, '#a9b86a')}
    ${wood(18, 112, 48, 190)}${shadow(84, 192, 26, 3)}
    ${dk(swing(62, 50, 20, 104, 1.35, { g: [12, -4], ...ROPE, robe: '#c9a24a', top: '#efe3c8', skin: '#d9a87c', hair: '#33291f', long: true, happy: true, over: '<path d="M-7.500 -31Q1 -36 9.500 -30" stroke="#dcb95a" stroke-width="2.600" fill="none"/>' }), '#d9a87c')}
    <path d="M306 206C300 160 306 90 300 30H320V206Z" fill="#8a6449"/><path d="M302 46Q240 26 176 44" stroke="#8a6449" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M300 50Q240 31 178 47" stroke="#6e4c36" stroke-width="3" fill="none" stroke-linecap="round"/>${blossom([[184, 34, 13], [212, 28, 14], [286, 26, 20], [312, 32, 20], [250, 26, 13]], ['#7fae6d', '#8fbb7b'])}
    ${shadow(246, 192, 26, 3)}
    ${dk(swing(226, 38, 18, 116, 1.35, { g: [12, -4], ...ROPE, robe: '#e5b844', top: '#c9634e', skin: '#c68f63', hair: '#2b2320', long: true, happy: true, over: '<path d="M-5 -15Q0 -7 5 -2L5.500 -8Q1 -12 -1 -18Z" fill="#e5b844"/><circle cx="9.500" cy="-27.500" r="1" fill="#c9634e"/>' }), '#c68f63')}
    ${[6, 14, 130, 140, 150, 170, 180, 290, 300, 312].map((x, i) => wheat(x, 206, 28 + (i % 3) * 5)).join('')}
    ${box(159, 0, 2, 208, WHITE)}
    ${tg(80, 18, '4000ねん いじょう まえ', null, null, 11.5)}${tg(70, 195, 'メソポタミア', null, null, 12)}
    ${tg(240, 18, 'その あと', null, null, 13)}${tg(236, 195, 'インド', null, null, 13)}
    ${C('ほうさくを ねがう ぎしき', HI, 18)}`);

  {
    const IND = { skin: '#c68f63', hair: '#2b2320' }, arm = (c, d) => `<path d="M${6 * d} -21.500L${10 * d} -17L${12 * d} -24" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${12 * d}" cy="-25" r="2" fill="${IND.skin}"/>`;
    add('sgr-two', '320 246', 'インドの ぎしきの ブランコは、いたを 2ほんの つなで つるす かたち。それまでは 1ぽんの つなに ぶらさがって いた', `
      ${halves('#e6dfc2', '#f6dfc0', '')}<path d="M0 134Q80 120 159 132V208H0Z" fill="#a9b67a"/><path d="M161 134Q240 120 320 132V208H161Z" fill="#b9bf78"/>${box(0, 184, 159, 24, '#c9ab78')}${box(161, 184, 159, 24, '#c9ab78')}
      <path d="M0 0H18C12 70 14 130 24 190H0Z" fill="#8a6449"/><path d="M10 0H18C12 70 14 130 24 190H14C6 130 6 70 10 0Z" fill="#6e4c36"/><path d="M8 40Q70 22 142 36" stroke="#8a6449" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M12 44Q70 27 140 40" stroke="#6e4c36" stroke-width="3" fill="none" stroke-linecap="round"/>${blossom([[6, 14, 20], [34, 20, 17], [138, 28, 14], [150, 38, 11]], ['#7fae6d', '#8fbb7b'])}
      ${shadow(86, 194, 26, 3)}${ln('M90 32V158', '#a57c51', 4)}<path d="M90 156Q76 172 88 179Q102 180 96 164Z" fill="none" stroke="#a57c51" stroke-width="4"/>
      ${rider(78, 134, 1.5, { ...IND, top: IND.skin, bottom: '#efe3c8', armF: [[1, -13], [6, -15], [8, -23]], armN: [[0, -13], [5, -10], [8, -16]], legF: [[-1, 1], [-4, 11], [-10, 18]], legN: [[1, 1], [9, 9], [8, 24]], over: '<path d="M-5 -2H5.500V4H-5Z" fill="#efe3c8"/>' }).replace(/stroke="#3a3833" stroke-width="4"/g, `stroke="${IND.skin}" stroke-width="4"`)}
      ${wood(180, 294, 40, 190)}${shadow(241, 194, 34, 4)}
      ${ln('M213 44V150M269 44V150', '#a57c51', 4)}
      ${person(241, 171, 1.9, { ...IND, top: '#c9634e', long: true, legs: false, arm: arm('#c9634e', 1).replace(/12 -2/g, '14.500 -2').replace('cx="12"', 'cx="14.500"') + arm('#c9634e', -1).replace(/-12 -2/g, '-14.500 -2').replace('cx="-12"', 'cx="-14.500"') })}<path d="M231 128L253 146H243L228 134Z" fill="#e5b844"/><path d="M227 146H255L258 178H224Z" fill="#e5b844"/><path d="M224 172H258L258.500 178H223.500Z" fill="#c9634e"/><path d="M233 182h3M246 182h3" stroke="${IND.skin}" stroke-width="7" stroke-linecap="round"/><rect x="201" y="148" width="80" height="9" rx="3" fill="#a97b55"/><rect x="201" y="148" width="80" height="4" rx="2" fill="#d9b48a"/><path d="M213 146V158M269 146V158" stroke="#7d5b38" stroke-width="5"/>
      <circle cx="160" cy="106" r="16" fill="${WHITE}"/>${av(149, 106, 172, 106, TIP, 9)}
      ${tg(70, 18, 'それまで', null, null, 13)}${tg(241, 18, 'インドの ぎしき', null, null, 13)}
      ${tg(80, 196, '1ぽんの つな', null, null, 13)}${tg(241, 196, '2ほんの つなで いた', null, null, 12.5)}
      ${C('2ほんで つるす かたちに', HI, 18)}`);
  }

  {
    const HK = '#2f2622', bun = '<circle cx="-3" cy="-36" r="4.500" fill="#2f2622"/><circle cx="4" cy="-37" r="3.500" fill="#2f2622"/><path d="M-1 -34L7 -36" stroke="#dcb95a" stroke-width="1.500"/>';
    add('sgr-china', '320 246', 'ちゅうごくでは はるの ぎょうじで じょしが のり、とうの げんそう こうていは「はんせんぎ」と なづけた。ちょうせんでは「クネ」', `
      ${box(0, 0, 214, 208, '#dbe8e4')}${box(216, 0, 104, 208, '#f3e3c4')}${cloud(186, 122, 0.8)}
      <path d="M0 146Q60 112 110 142T214 134V208H0Z" fill="#b5ceA8"/>${box(0, 178, 214, 30, '#a9c08c')}<path d="M216 150Q260 128 320 146V208H216Z" fill="#b9c78c"/>${box(216, 180, 104, 28, '#c9b88a')}
      <path d="M4 200C10 150 2 90 6 34H18C16 90 20 150 26 200Z" fill="#8a6449"/><path d="M12 34H18C16 90 20 150 26 200H17C14 150 10 90 12 34Z" fill="#6e4c36"/><path d="M10 46Q60 28 122 40" stroke="#8a6449" stroke-width="8" fill="none" stroke-linecap="round"/>${blossom([[8, 26, 18], [34, 32, 13], [120, 34, 12], [138, 42, 9], [14, 48, 10]])}${petals([[40, 90], [128, 80], [30, 130], [150, 150], [100, 184]])}
      ${shadow(100, 190, 22, 3)}${swing(56, 38, 28, 118, 1.35, { g: [12, -4], ...ROPE, top: '#c9634e', robe: '#f2d98a', bottom: '#e58f7a', hair: HK, happy: true, over: bun + '<path d="M-3 -12Q-16 -8 -22 2" stroke="#8fc0c8" stroke-width="3.500" fill="none" stroke-linecap="round"/>' })}
      ${shadow(184, 202, 22, 3)}${stand([184, 201], 1.75, { flip: -1, robe: '#e0b23c', obi: '#a0302a', hair: HK, armN: [[1, -13], [7, -12], [12, -17]], ex: '<path d="M-9 -26V-32Q-8 -36 -3 -35Q-2 -41 4 -40Q9 -39 9 -33L10 -29Z" fill="#2f2622"/><path d="M-9 -31L-17 -27" stroke="#2f2622" stroke-width="2.500" stroke-linecap="round"/><path d="M6 -19Q8 -15 7 -13" stroke="#2f2622" stroke-width="2" fill="none"/>' })}
      ${say(116, 58, 94, 34, 'はんせんぎ', 160, 112, 15)}
      ${wood(224, 304, 44, 192)}${ln('M247 48V164M289 48V164', '#a57c51', 3)}${shadow(268, 194, 26, 3)}
      ${person(268, 162, 1.55, { hair: HK, long: true, top: '#5f9f7f', legs: false, arm: '<path d="M-6 -21.500L-10 -17L-13.500 -24M6 -21.500L10 -17L13.500 -24" stroke="#5f9f7f" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-13.500" cy="-25" r="2" fill="#f3cfae"/><circle cx="13.500" cy="-25" r="2" fill="#f3cfae"/>' })}<path d="M259 134H277Q290 146 288 160H248Q246 146 259 134Z" fill="#c9634e"/><path d="M272 134H277Q290 146 288 160H278Q280 146 272 134Z" fill="#a84c39"/><path d="M267 128L265 146M269 128L273 144" stroke="#e5b844" stroke-width="2.600" stroke-linecap="round"/><path d="M262 163h3M271 163h3" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>${box(243, 165, 50, 5, '#a97b55')}${box(243, 165, 50, 2.5, '#d9b48a')}
      ${box(214, 0, 2, 208, WHITE)}
      ${tg(148, 18, 'ちゅうごく（とう）', null, null, 12)}${tg(268, 18, 'ちょうせん', null, null, 12.5)}${tg(268, 193, 'クネ', null, null, 14)}${tg(60, 194, 'はるの ぎょうじ', null, null, 12)}
      ${C('せんにんに なる きぶん', '#8a4a38', 18)}`);
  }

  {
    const RED2 = '#c9563f';
    add('sgr-heian', '320 246', 'へいあんじだいの はじめ、きゅうちゅうで さかんに のった。931〜938ねんごろの わみょうるいじゅしょうに「ゆさはり」と ある', `
      ${box(0, 0, 178, 208, '#efe3cf')}${box(180, 0, 140, 208, '#c9b08a')}
      <path d="M0 0H178V22Q90 34 0 30Z" fill="#7a5a44"/><path d="M0 26Q90 32 178 18V24Q90 40 0 36Z" fill="#5f4433"/>${[4, 150].map(x => box(x, 30, 10, 112, RED2) + box(x + 7, 30, 3, 112, '#a0402e')).join('')}${box(14, 40, 136, 74, '#dfe8d8')}<path d="M14 66H150M14 92H150M48 40V114M82 40V114M116 40V114" stroke="#c4d1bd" stroke-width="2"/>${box(0, 114, 178, 6, RED2)}${rep(9, i => box(6 + i * 20, 120, 4, 16, RED2))}${box(0, 134, 178, 8, '#a0402e')}
      ${box(0, 142, 178, 66, '#d9cfae')}<path d="M0 142H178V148Q90 154 0 148Z" fill="#c2b68f"/>
      ${wood(26, 148, 46, 196, RED2, '#a0402e', 7)}${shadow(84, 194, 26, 3)}
      ${swing(62, 48, 20, 112, 1.4, { g: [12, -4], rope: '#e0884a', dash: '', top: '#8f83bf', robe: '#f3e2ea', bottom: '#c9634e', hair: '#2b2320', long: true, happy: true, over: '<path d="M-8 -26Q-13 -10 -10 4L-3 4Q-6 -10 -3 -22Z" fill="#2b2320"/>' })}
      ${box(164, 0, 156, 208, '#c9b08a')}<g transform="translate(-6 0) rotate(-3 250 104)"><path d="M200 44H302V172H200Z" fill="#8a6f4a" opacity=".35"/><path d="M196 38H298V166H196Z" fill="#f6ecd2"/>${box(196, 38, 102, 5, '#4f6f8c')}${box(290, 38, 8, 128, '#4f6f8c')}<path d="M290 50h8M290 90h8M290 130h8" stroke="${WHITE}" stroke-width="2"/><path d="M218 48V158M242 48V158M266 48V158" stroke="#d9c79a" stroke-width="1.500"/><g class="lb">${rep(4, i => T(254, 68 + i * 25, 'ゆさはり'[i], 21, INK, 'middle', 700))}</g><path d="M278 54V120M230 54V146M207 54V104" stroke="#8a7a5a" stroke-width="3.500" stroke-dasharray="7 4" opacity=".55"/></g>
      ${box(162, 0, 2, 208, WHITE)}
      ${tg(81, 16, 'へいあんじだい', null, null, 13)}${tg(242, 18, '931〜938ねんごろ', null, null, 12.5)}${tg(242, 190, 'わみょうるいじゅしょう', null, null, 10.5 + 1)}
      ${tg(121, 66, 'いろの なわ', 75, 84, 11.5)}${tg(66, 195, 'きゅうちゅう', null, null, 13)}
      ${C('いろの ついた なわ', '#5a4a6b', 18)}`);
  }

  {
    const bob = '<path d="M-3 -34Q-6 -40 -1 -41Q3 -40 1 -34Z" fill="#2f2622"/><path d="M-3 -35.500H2" stroke="#c9634e" stroke-width="1.800"/>';
    add('sgr-edo', '320 246', 'えどじだいには「ぶらんこ」と よばれ、こどもの あそびどうぐと して ひろまった', `
      ${bg(246, '#e6e8d4')}
      <path d="M150 84L172 56H320V84Z" fill="#6f7a7f"/><path d="M150 84H320V91H150Z" fill="#525c61"/><path d="M184 58L166 84M208 58L194 84M232 58L222 84M256 58L250 84M280 58L278 84M304 58L306 84" stroke="#5f6a6f" stroke-width="2.500"/>${box(160, 91, 160, 82, '#b58d66')}${box(160, 91, 160, 5, '#8a6446')}<path d="M172 100H222V172H172ZM258 100H308V172H258Z" fill="#f3ead2"/><path d="M172 118H222M172 136H222M172 154H222M189 100V172M205 100V172M258 118H308M258 136H308M258 154H308M275 100V172M291 100V172" stroke="#8a6446" stroke-width="2"/>${box(228, 97, 24, 76, '#6b4a35')}<path d="M226 97H254V116L247 113L240 116L233 113L226 116Z" fill="#3f5f86"/>
      ${box(0, 170, 320, 38, '#cdb48a')}<path d="M0 170H320V175Q160 180 0 175Z" fill="#b39a70"/>
      <path d="M0 200V0H16C12 70 14 140 30 200Z" fill="#8a6449"/><path d="M8 0H16C12 70 14 140 30 200H20C8 140 4 70 8 0Z" fill="#6e4c36"/><path d="M10 40Q70 18 146 32" stroke="#8a6449" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 44Q72 24 144 36" stroke="#6e4c36" stroke-width="3" fill="none" stroke-linecap="round"/>${blossom([[4, 14, 24], [36, 14, 18], [66, 8, 16], [146, 26, 15], [128, 18, 13]], ['#7fae6d', '#8fbb7b'])}
      ${shadow(120, 194, 26, 3)}<g opacity=".3">${swing(82, 30, -22, 124, 1.4, { g: [12, -4], ...ROPE, empty: 1 })}</g>${swing(82, 30, 22, 124, 1.4, { g: [12, -4], ...ROPE, top: '#e09d62', robe: '#4f6f8c', hair: '#2f2622', happy: true, over: bob })}
      ${shadow(204, 199, 20, 3)}${shadow(246, 201, 20, 3)}
      ${stand([206, 198], 1.5, { flip: -1, robe: '#4f7fa8', obi: '#e5b844', hair: '#2f2622', happy: true, ex: bob, armN: [[1, -13], [6, -17], [11, -23]] })}${stand([248, 200], 1.5, { flip: -1, robe: '#c9634e', obi: '#f3e2b0', hair: '#2f2622', long: true, happy: true, ex: '<circle cx="-2" cy="-35" r="4" fill="#2f2622"/><circle cx="2" cy="-36" r="2" fill="#e5b844"/>' })}
      ${say(172, 66, 90, 34, 'ぶらんこ', 194, 117, 16)}
      ${tg(248, 28, 'えどじだい', null, null, 14)}
      ${C('こどもの あそびに', HI, 18)}`);
  }

  {
    const G0 = 188, bench = (x, y) => `<path d="M${x - 26} ${y - 26}V${y}H${x - 10}V${y - 5}H${x - 21}V${y - 26}ZM${x + 26} ${y - 26}V${y}H${x + 10}V${y - 5}H${x + 21}V${y - 26}Z" fill="#5f9f7f"/>${box(x - 30, y, 60, 5, '#46806a')}`;
    add('sgr-meiji', '320 246', 'めいじじだいから、せいようしきの ブランコが がっこうや ゆうえんちに おかれた。はこがた、4ほんづり など しゅるいが おおい', `
      ${box(0, 0, 123, 208, '#dcebee')}${box(125, 0, 195, 208, '#f3e2c8')}
      <path d="M8 76L62 54L118 76Z" fill="#6f7a7f"/>${box(14, 74, 98, 66, '#f3ecd8')}<path d="M14 84H112M14 94H112M14 104H112M14 114H112M14 124H112" stroke="#ddd2b6" stroke-width="1.500"/>${[22, 88].map(x => box(x, 84, 16, 28, '#4f7f74') + box(x + 2, 86, 12, 24, '#a9cbdb') + box(x + 7, 86, 2, 24, '#4f7f74')).join('')}
      ${box(0, 138, 123, 70, '#d9c08f')}${box(125, 138, 195, 70, '#b9c78c')}${box(125, 184, 195, 24, '#d9c08f')}
      ${leg(18, 78, 10, G0, '#8a6449', '#6e4c36')}${leg(106, 78, 114, G0, '#8a6449', '#6e4c36')}${ln('M16 78H108', '#8a6449', 9)}${ln('M16 76H108', '#a97b55', 3)}
      ${shadow(62, G0 + 2, 26, 3)}${fsw(62, 82, 76, 1.2, { top: '#4f6f8c', bottom: '#4a4f5c', hair: '#2f2622' })}<path d="M58 145L62 151L66 145" stroke="${WHITE}" stroke-width="2.500" fill="none"/><path d="M53 154H71L75 171H49Z" fill="#5a4a6b"/><path d="M58 156L56 170M66 156L68 170" stroke="#46395a" stroke-width="1.500"/>
      ${tree(222, 140, 1.1)}
      ${leg(140, 66, 134, G0)}${leg(208, 66, 214, G0)}${beam(138, 66, 210, 66)}${shadow(174, G0 + 2, 34, 3)}
      <path d="M150 70V126M198 70V126" stroke="#5d6c75" stroke-width="4"/><path d="M144 124H204V168Q204 173 199 173H149Q144 173 144 168Z" fill="#c9634e"/><path d="M196 124H204V168Q204 173 199 173H196Z" fill="#a84c39"/>${box(152, 131, 44, 18, '#7d3a2c')}${box(152, 143, 44, 6, '#e09d62')}${box(144, 124, 60, 4, '#e08a76')}
      ${leg(242, 66, 236, G0)}${leg(306, 66, 312, G0)}${beam(240, 66, 308, 66)}${shadow(274, G0 + 2, 34, 3)}
      <path d="M254 70V165M296 70V165" stroke="#8a9a9f" stroke-width="2.500"/>${bench(274, 165)}${rider(258, 157, 0.85, { robe: '#e9d9a8', top: '#6a98bd', hair: '#2f2622', happy: true, legN: [[1, 0], [9, 1], [9, 7]], legF: [[0, 0], [8, 1], [8, 7]] })}${rider(290, 157, 0.85, { flip: -1, robe: '#e9d9a8', top: '#c9634e', hair: '#2f2622', long: true, happy: true, legN: [[1, 0], [9, 1], [9, 7]], legF: [[0, 0], [8, 1], [8, 7]] })}<path d="M247 70V165M302 70V165" stroke="#5d6c75" stroke-width="3.500"/>
      ${box(123, 0, 2, 208, WHITE)}
      ${tg(62, 18, 'がっこう', null, null, 13.5)}${tg(222, 18, 'ゆうえんち', null, null, 13.5)}
      ${tg(62, 197, 'いすがた', null, null, 12)}${tg(174, 197, 'はこがた', null, null, 12)}${tg(274, 197, '4ほんづり', null, null, 12)}
      ${tg(62, 42, 'めいじじだい', null, null, 12)}
      ${C('がっこうや ゆうえんちへ', HI, 18)}`);
  }
})();
