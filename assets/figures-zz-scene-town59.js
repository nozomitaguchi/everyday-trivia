// 場面の図：まちなか その59（ブランコの れきし・ことば、すべりだいの きほん・まさつ）。部品は figures-zz-0kit.js、ブランコは その58 と おなじ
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
  const BOYT = { top: '#6a98bd', hair: '#5a4334' }, BACKL = [[1, 1], [10, 2], [6, 12]], BACKF = [[0, 0], [10, 1], [5, 11]], FL = [[1, 1], [12, -1], [23, 0]], FF = [[0, 0], [12, -3], [23, -4]];
  const HILL = '#a9c79a';

  const ROPE = { rope: '#a57c51', dash: '' };
  const dk = (s, c) => s.replace(/#f3cfae/g, c);
  const wheat = (x, y, h = 26) => `<path d="M${x} ${y}Q${x + 1} ${y - h / 2} ${x + 2} ${y - h}" stroke="#a98634" stroke-width="2" fill="none"/><ellipse cx="${x + 2.5}" cy="${y - h - 5}" rx="3" ry="7.500" fill="#e5b844"/><path d="M${x + 2.5} ${y - h - 12}v-5M${x} ${y - h - 10}l-2 -5M${x + 5} ${y - h - 10}l2 -5" stroke="#c4972c" stroke-width="1"/>`;
  const wood = (x1, x2, y, G, c = '#8a6449', d = '#6e4c36', w = 8) => `${box(x1, y, w, G - y, c)}${box(x1 + w - 3, y, 3, G - y, d)}${box(x2, y, w, G - y, c)}${box(x2 + w - 3, y, 3, G - y, d)}${box(x1 - 6, y - 4, x2 - x1 + w + 12, w, c)}${box(x1 - 6, y - 4 + w - 3, x2 - x1 + w + 12, 3, d)}`;
  const blossom = (pts, k = ['#e8b4c0', '#f3cdd5']) => pts.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k[i % 2]}"/>`).join('');
  // はなびら
  const petals = a => a.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.600" ry="1.600" transform="rotate(30 ${x} ${y})" fill="#f3cdd5"/>`).join('');

  // うしろすがた
  const rear = (x, c, h, lg) => `<path d="M${x - 24} 208V196Q${x - 24} 180 ${x} 180T${x + 24} 196V208Z" fill="${c}"/>${lg ? `<path d="M${x - 17} 162V188Q${x} 194 ${x + 17} 188V162Z" fill="${h}"/>` : ''}<circle cx="${x}" cy="164" r="17" fill="${h}"/><path d="M${x - 11} 158Q${x - 8} 151 ${x} 151" stroke="#fff" stroke-width="2.500" opacity=".3" fill="none" stroke-linecap="round"/>`;
  // ===== ブランコの れきし（つづき） =====
  const book = (x, y, w, h, c, d, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${box(4, 4, w, h, '#2a2924').replace('/>', ' opacity=".15"/>')}${box(w - 2, 3, 6, h - 3, '#f3ead2')}${box(0, 0, w, h, c)}${box(0, 0, 8, h, d)}${box(16, 34, w - 24, 38, '#dcebee')}${box(16, 62, w - 24, 10, '#9abd8c')}${ln(`M${w / 2 - 14} 68L${w / 2 - 8} 41H${w / 2 + 16}L${w / 2 + 22} 68`, d, 2.6)}${ln(`M${w / 2 - 2} 41V59M${w / 2 + 10} 41V59`, '#5d6c75', 1.6)}${box(w / 2 - 5, 58, 18, 3, '#a97b55')}</g>`;
  add('sgr-2002', '320 246', '2002ねんに くにが こうえんの ゆうぐの あんぜんの ししんを つくり、2014ねんに かいていだい2はんを だした', `
    ${bg(246, '#e9dcc6')}${box(12, 8, 296, 112, '#8a6449')}${box(18, 14, 284, 100, '#dcebee')}${cloud(60, 34, 0.6)}<path d="M18 86Q90 70 170 82T302 78V114H18Z" fill="#9abd8c"/>${tree(272, 92, 1)}
    ${leg(114, 36, 104, 106)}${leg(206, 36, 216, 106)}${beam(112, 36, 208, 36)}${fsw(138, 40, 46, 0.8, { ...BOY, happy: true })}${fsw(182, 40, 46, 0.8, KID)}${box(157, 14, 5, 22, '#8a6449')}
    ${box(6, 118, 308, 7, '#a97b55')}${box(0, 172, 320, 36, '#b98d62')}${box(0, 172, 320, 5, '#d3ab80')}
    ${shadow(72, 188, 46, 5)}${shadow(250, 188, 46, 5)}
    ${book(34, 94, 76, 92, '#6a98bd', '#4f7fa8')}${book(210, 94, 76, 92, '#5f9f7f', '#46806a')}
    <g class="lb">${T(76, 119, 'ししん', 16, WHITE, 'middle', 700)}${T(252, 119, 'ししん', 16, WHITE, 'middle', 700)}${T(252, 182, 'だい2はん', 12, WHITE, 'middle', 700)}${T(76, 182, 'くに', 12, WHITE, 'middle', 700)}</g>
    ${av(132, 146, 192, 146, TIP, 11)}
    ${tg(72, 197, '2002ねん つくる', null, null, 12.5)}${tg(248, 197, '2014ねん かいてい', null, null, 12.5)}
    ${C('あそびの かちと あんぜん', HI, 18)}`);

  {
    const W = [80, 80, 80, 80], cell = (x, y, w, h, c, g, art, a, b) => `${box(x, y, w, h, c)}${box(x, y + 88, w, h - 88, g)}${art}${tg(x + w / 2, y + 14, a, null, null, 12)}<g class="lb">${T(x + w / 2, y + 119, b, b.length > 6 ? 12 : 13, INK, 'middle', 700)}</g>`;
    const wd = (x, y, r, c = '#8a6449') => ln(`M${x - r} ${y}V${y + 72}M${x + r} ${y}V${y + 72}M${x - r - 4} ${y}H${x + r + 4}`, c, 4.5);
    const sw = (x, y, L, o, rope = '#a57c51') => { const Y = y + L, h = o.hair || '#6b4a35', k = o.skin || SK; return `${ln(`M${x - 9} ${y}V${Y}M${x + 9} ${y}V${Y}`, rope, 2.4)}${o.long ? box(x - 7, Y - 16, 14, 10, h) : ''}${ln(`M${x - 4} ${Y - 7}L${x - 9} ${Y - 11}M${x + 4} ${Y - 7}L${x + 9} ${Y - 11}`, o.top, 3)}${box(x - 5, Y - 9, 10, 10, o.top)}<circle cx="${x}" cy="${Y - 15}" r="6.500" fill="${k}"/><path d="M${x - 7} ${Y - 14}Q${x - 7} ${Y - 23} ${x} ${Y - 23}T${x + 7} ${Y - 14}Q${x + 3} ${Y - 19} ${x - 7} ${Y - 14}Z" fill="${h}"/><path d="M${x - 2.5} ${Y - 14}v.1M${x + 2.5} ${Y - 14}v.1" stroke="${INK}" stroke-width="1.700" stroke-linecap="round"/>${box(x - 11, Y, 22, 4, '#a97b55')}`; };
    const lap = (x, y, c) => mt(`M${x - 6} ${y}H${x + 6}L${x + 7} ${y + 13}H${x - 7}Z`, c);
    const kidn = { hair: '#2f2622' }, w2 = 320 / 3;
    add('sgr-timeline', '320 304', 'ぎしき（きげんぜん）→ 2ほんの つな（インド）→ はんせんぎ（とう）→ ゆさはり（へいあん）→ ぶらんこ（えど）→ がっこう（めいじ）→ ししん（2002ねん）', `
      ${bg(304, HI)}
      ${cell(0, 0, 80, 132, '#f3e0b5', '#d3bd74', `${wd(40, 32, 24)}${sw(40, 34, 42, { top: '#efe3c8', skin: '#d9a87c', long: true, ...kidn })}${lap(40, 76, '#c9a24a')}${wheat(8, 106, 26)}${wheat(70, 106, 26)}`, 'きげんぜん', 'ぎしき')}
      ${cell(80, 0, 80, 132, '#f0d9c4', '#b9bf78', `${wd(120, 32, 26)}${ln('M106 34V84M134 34V84', '#c9634e', 3.5)}<rect x="98" y="83" width="44" height="6" rx="2" fill="#a97b55"/><rect x="98" y="83" width="44" height="3" rx="1.500" fill="#d9b48a"/>${ln('M106 82V90M134 82V90', '#c9634e', 4)}`, 'インド', '2ほんの つな')}
      ${cell(160, 0, 80, 132, '#dbe8e4', '#a9c08c', `<path d="M166 106Q172 70 168 30H176Q176 70 182 106Z" fill="#8a6449"/>${ln('M170 38Q196 28 228 35', '#8a6449', 5)}${blossom([[170, 32, 9], [184, 32, 7], [228, 36, 8]])}${sw(206, 34, 40, { top: '#c9634e', long: true, ...kidn })}${lap(206, 74, '#e58f7a')}<circle cx="202" cy="52" r="3" fill="#2f2622"/><circle cx="210" cy="52" r="3" fill="#2f2622"/>`, 'とう', 'はんせんぎ')}
      ${cell(240, 0, 80, 132, '#efe3cf', '#d9cfae', `${wd(280, 32, 25, '#c9563f')}${sw(280, 34, 42, { top: '#8f83bf', long: true, ...kidn }, '#e0884a')}${lap(280, 76, '#c9634e')}`, 'へいあん', 'ゆさはり')}
      ${cell(0, 134, w2, 132, '#e6e8d4', '#cdb48a', `<path d="M8 240Q16 200 10 166H20Q20 200 28 240Z" fill="#8a6449"/>${ln('M14 172Q50 160 92 168', '#8a6449', 6)}${blossom([[14, 164, 12], [32, 163, 9], [92, 168, 9]], ['#7fae6d', '#8fbb7b'])}${sw(64, 168, 42, { top: '#e09d62', ...kidn })}${lap(64, 210, '#4f6f8c')}<path d="M61 188Q61 182 65 182Q68 183 66 188Z" fill="#2f2622"/>`, 'えど', 'ぶらんこ')}
      ${cell(n1(w2), 134, w2, 132, '#dcebee', '#d9c08f', `<path d="M116 180L160 162L204 180Z" fill="#6f7a7f"/>${box(122, 180, 76, 42, '#f3ecd8')}${box(127, 188, 10, 18, '#7fa7b8')}${box(183, 188, 10, 18, '#7fa7b8')}${wd(160, 170, 24)}${sw(160, 172, 40, { top: '#4f6f8c', ...kidn }, '#5d6c75')}${lap(160, 212, '#5a4a6b')}`, 'めいじ', 'がっこう')}
      ${cell(n1(w2 * 2), 134, w2, 132, '#cfe5ec', '#9abd8c', `${leg(232, 170, 226, 236)}${leg(276, 170, 282, 236)}${beam(230, 170, 278, 170)}${sw(254, 173, 38, { ...KID, happy: true }, '#5d6c75')}${ln('M251 218V226M257 218V226', PT, 4)}<g transform="translate(282 190) rotate(6)">${box(0, 0, 30, 40, '#5f9f7f')}${box(0, 0, 4, 40, '#46806a')}${box(9, 8, 16, 3, WHITE)}${box(9, 15, 16, 3, WHITE)}${box(9, 22, 10, 3, WHITE)}</g>`, '2002ねん', 'ししん')}
      ${box(0, 132, 320, 2, WHITE)}${[80, 160, 240].map(x => box(x - 1, 0, 2, 132, WHITE) + `<circle cx="${x}" cy="66" r="8.500" fill="${WHITE}"/>` + next(x - 2.5, 66, TIP)).join('')}${[w2, w2 * 2].map(x => box(n1(x - 1), 134, 2, 132, WHITE) + `<circle cx="${n1(x)}" cy="204" r="8.500" fill="${WHITE}"/>` + next(n1(x - 2.5), 204, TIP)).join('')}
      ${cap(304, 266, 'ブランコの ねんぴょう', HI, 18)}`);
  }

  {
    const G = 168, fr = (a, b) => leg(a, 46, a - 6, G) + leg(b, 46, b + 6, G) + beam(a - 2, 46, b + 2, 46);
    add('sgr-look', '320 246', 'ちかくの こうえんの ブランコが、いすがたか、はこがたか、4ほんで つるす かたちか みて くらべる', `
      ${park(246, 112, '#e3eef0')}${tree(110, 118, 0.8)}${tree(214, 116, 0.8)}${box(0, 158, 320, 50, '#d9c08f')}
      ${fr(22, 88)}${shadow(55, G, 24, 3)}${fsw(55, 50, 86, 1.4, { empty: 1 })}
      ${fr(130, 196)}${shadow(163, G, 30, 3)}<path d="M138 50V108M188 50V108" stroke="#5d6c75" stroke-width="4"/>${mt('M132 106H194V146Q194 152 188 152H138Q132 152 132 146Z', '#c9634e')}${mt('M186 106H194V146Q194 152 188 152H186Z', '#a84c39')}${box(140, 113, 46, 18, '#7d3a2c')}${box(140, 125, 46, 6, '#e09d62')}${box(132, 106, 62, 4, '#e08a76')}
      ${fr(236, 302)}${shadow(270, G, 30, 3)}${ln('M256 48V126M296 48V126', '#b98d62', 3)}${mt('M244 138L254 126H298L288 138Z', '#e5b844')}${mt('M244 138H288V144H244Z', '#c4972c')}${mt('M288 138L298 126V132L288 144Z', '#a87f20')}${ln('M246 48V138M286 48V138', '#8f6a42', 3.5)}
      ${shadow(108, 206, 30, 4)}${rear(108, '#6a98bd', '#5a4334')}${rear(216, '#e58f86', '#6b4a35', 1)}
      ${tg(55, 18, 'いすがた', null, null, 13.5)}${tg(163, 18, 'はこがた', null, null, 13.5)}${tg(268, 18, '4ほんづり', null, null, 13.5)}
      ${tg(34, 188, 'くさり', 39.6, 112, 12.5)}${tg(162, 176, 'はこ', 162, 141, 12.5)}${tg(282, 188, 'ロープ', 286, 112, 12.5)}
      ${C('どんな かたちかな', HI, 19)}`);
  }

  // ===== ブランコの ことば =====
  add('sgn-bura', '320 246', 'じしょは「ぶらんこ」を、ぎたいご「ぶらり」「ぶらん」から できた ことばかと せつめいする', `
    ${park(246, 140, '#e6ecd6')}
    ${box(14, 26, 8, 170, '#8a6449')}${box(296, 26, 8, 170, '#8a6449')}${box(301, 26, 3, 170, '#6e4c36')}${box(4, 20, 312, 10, '#8a6449')}${box(4, 27, 312, 3, '#6e4c36')}${blossom([[12, 18, 12], [40, 14, 10], [66, 20, 9], [120, 14, 11], [146, 19, 9]], ['#7fae6d', '#8fbb7b'])}
    <g transform="rotate(5 56 28)">${ln('M56 28V62', '#6f9a58', 3)}<path d="M50 62Q56 58 62 62Q66 74 62 82Q78 92 76 108Q72 126 56 126T36 108Q34 92 50 82Q46 74 50 62Z" fill="#b8c56a"/><path d="M54 64Q50 74 54 84Q42 94 42 108" stroke="#dde3a0" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g transform="rotate(-8 132 28)">${ln('M132 28V64', '#a57c51', 3)}${box(122, 62, 20, 6, '#6b4a35')}<path d="M122 68H142Q156 88 142 112H122Q108 88 122 68Z" fill="#d9634a"/><path d="M118 76H146M114.500 90H149.500M118 104H146" stroke="#b34a36" stroke-width="2"/><path d="M124 70Q115 88 124 110" stroke="#ee9a80" stroke-width="4" fill="none"/>${box(122, 112, 20, 6, '#6b4a35')}</g>
    ${shadow(250, 194, 26, 3)}${swing(216, 26, 18, 126, 1.4, { ...ROPE, g: [13, -4], ...BOYT, happy: true })}
    ${av(168, 104, 194, 104, TIP, 10)}
    ${tg(56, 148, 'ぶらり', null, null, 15)}${tg(136, 148, 'ぶらん', null, null, 15)}${tg(250, 170, 'ぶらんこ', null, null, 15, RED)}
    ${tg(112, 188, 'ぶらさがる ようすの ことば', null, null, 12.5)}
    ${C('ぶらり・ぶらんから？', PK, 18)}`);

  add('sgn-balanco', '320 246', 'ポルトガルごの バランソ（ゆれ）から きたと いう せつも あるが、じてんは「よく わからない」と して いる', `
    ${halves('#cfe5f0', '#f0e2cc', '')}
    ${box(0, 96, 70, 74, '#f6efe0')}${mt('M0 82L34 70L78 96H0Z', '#c9704e')}${mt('M0 92H72L78 98H0Z', '#a8553a')}${box(10, 112, 16, 24, '#4f7fa8')}${box(40, 112, 16, 24, '#4f7fa8')}${box(17, 112, 2, 24, WHITE)}${box(47, 112, 2, 24, WHITE)}${box(0, 146, 70, 8, '#6a98bd')}${rep(6, i => `<path d="M${6 + i * 11} 147l3 3l-3 3l-3 -3z" fill="#fff"/>`)}
    ${box(0, 168, 159, 40, '#d9cdb0')}${box(161, 160, 159, 48, '#b9c78c')}${tree(300, 164, 1.4)}
    ${leg(82, 62, 76, 194)}${leg(146, 62, 152, 194)}${beam(80, 62, 148, 62)}${shadow(114, 195, 22, 3)}${fsw(114, 66, 96, 1.3, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#4a2f22', happy: true })}${ln('M110 170V184M118 170V184', '#4a4f5c', 6)}
    ${shadow(246, 198, 26, 3)}${stand([242, 197], 1.9, { ...KID, armN: [[1, -13], [7, -9], [8, -17]], head: -8 })}
    ${say(10, 32, 104, 27, 'balanço', 102, 106, 18)}${say(186, 42, 116, 32, 'ぶらんこ？', 250, 94, 17)}
    <circle cx="172" cy="106" r="15" fill="${WHITE}"/><g class="lb">${T(172, 113.5, '？', 20, TIP, 'middle', 700)}</g>
    ${av(158, 136, 188, 136, TIP, 9)}
    ${tg(42, 184, 'ゆれ', null, null, 13)}${tg(80, 16, 'ポルトガルご', null, null, 13)}${tg(240, 16, 'じてん：よく わからない', null, null, 11.5)}
    ${C('べつの せつも ある', '#3c5a78', 18)}`);

  add('sgn-yusa', '320 246', 'へいあんじだいの わみょうるいじゅしょうでは「ゆさはり」。「ゆさぶり」とも よんだ。ゆれ うごく ようすの ことば', `
    ${bg(246, '#e3e0ee')}<path d="M0 138Q70 104 150 130T320 118V208H0Z" fill="#c3cfae"/>${box(0, 172, 320, 36, '#b5c08c')}
    <path d="M320 206H282C296 150 296 80 288 0H320Z" fill="#8a6449"/><path d="M320 206H302C308 150 310 80 306 0H320Z" fill="#6e4c36"/><path d="M296 36Q220 12 148 34" stroke="#8a6449" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M294 41Q220 17 150 38" stroke="#6e4c36" stroke-width="3" fill="none" stroke-linecap="round"/>${blossom([[150, 30, 15], [172, 18, 16], [280, 14, 22], [308, 20, 20], [252, 10, 15]], ['#6fa386', '#86b598'])}
    ${shadow(222, 196, 28, 4)}${swing(214, 24, -14, 138, 1.45, { g: [13, -4], rope: '#e0884a', dash: '', top: '#7aa88a', robe: '#e9e2c0', bottom: '#c9634e', hair: '#2b2320', long: true, happy: true, over: '<path d="M-8 -26Q-13 -10 -10 4L-3 4Q-6 -10 -3 -22Z" fill="#2b2320"/>' })}
    ${ln('M150 128Q142 138 146 150M140 126Q130 138 135 152M250 112Q258 122 254 134M260 108Q270 120 265 134', TIP, 3)}
    <path d="M16 36H122V168H16Z" fill="#8a7a5a" opacity=".25" transform="translate(4 4)"/>${box(16, 40, 106, 126, '#f6ecd2')}${box(10, 32, 118, 9, '#7a5a44')}${box(10, 164, 118, 9, '#7a5a44')}${ln('M34 32L69 12L104 32', '#7a5a44', 2)}
    <g class="lb">${rep(4, i => T(94, 70 + i * 26, 'ゆさはり'[i], 23, INK, 'middle', 700))}${rep(4, i => T(44, 70 + i * 26, 'ゆさぶり'[i], 18, '#6b5a48', 'middle', 700))}</g>
    ${tg(82, 192, 'わみょうるいじゅしょう', null, null, 12)}${tg(258, 72, 'ゆさゆさ', null, null, 14, RED)}${tg(258, 192, 'へいあんじだい', null, null, 12)}
    ${C('むかしの よびかた', CB, 19)}`);

  {
    const plate = (x, s, c) => `${box(x - 40, 168, 80, 30, '#8a6449')}${box(x - 37, 171, 74, 24, '#f6e6c2')}<g class="lb">${T(x, 189, `<tspan style="fill:${c}">${s.slice(0, 2)}</tspan>${s.slice(2)}`, 16.5, INK, 'middle', 700)}</g>`;
    add('sgn-furakoko', '320 246', 'のちには「ふらここ」「ぶらここ」とも よんだ。どれも ゆれる おとで はじまる', `
      ${bg(246, '#f5d9b8')}<circle cx="262" cy="96" r="24" fill="#eda56c"/><path d="M0 134Q90 108 180 128T320 120V208H0Z" fill="#c3b878"/><path d="M0 154Q90 142 190 150T320 146V208H0Z" fill="#adab6c"/>
      ${box(8, 22, 9, 178, '#7a5a44')}${box(303, 22, 9, 178, '#7a5a44')}${box(0, 18, 320, 10, '#8a6449')}${box(0, 25, 320, 3, '#6e4c36')}
      ${swing(62, 26, -16, 96, 1.15, { g: [11, -3], ...ROPE, top: '#c9634e', robe: '#f2d98a', hair: '#2f2622', long: true, happy: true })}${swing(148, 26, 0, 96, 1.15, { g: [11, -3], ...ROPE, top: '#4f7fa8', robe: '#e5b844', hair: '#2f2622' })}${swing(236, 26, 16, 96, 1.15, { g: [11, -3], ...SIDE, rope: '#5d6c75', top: '#5f9f7f', bottom: '#4a4f5c', hair: '#5a4334', happy: true })}
      ${plate(64, 'ふらここ', RED)}${plate(160, 'ぶらここ', RED)}${plate(256, 'ぶらんこ', RED)}${next(109, 183, WHITE)}${next(205, 183, WHITE)}
      ${tg(160, 152, 'ふら・ぶら で はじまる', null, null, 13)}
      ${C('ゆれる おとの なまえ', HC, 18)}`);
  }

  add('sgn-kanji', '320 246', 'かんじでは「鞦韆」と かき、「しゅうせん」とも よむ。「秋千」とも かく', `
    ${bg(246, '#c99f70')}<path d="M0 52H320M0 104H320M0 158H320" stroke="#b98c5c" stroke-width="2"/>
    ${box(24, 10, 122, 190, '#3f4a55')}${box(34, 18, 102, 174, '#f8f3e4')}${box(34, 18, 102, 7, '#3a3833').replace('/>', ' opacity=".85"/>')}${box(34, 18, 102, 2.5, '#8a9a9f')}
    <g class="lb">${T(85, 96, '鞦', 68, INK, 'middle', 700)}${T(85, 172, '韆', 68, INK, 'middle', 700)}</g>
    ${mt('M166 72H238V180H166Z', '#2a2924').replace('/>', ' opacity=".14" transform="translate(4 4)"/>')}${box(166, 72, 72, 108, '#f8f3e4')}<g class="lb">${T(202, 120, '秋', 42, INK, 'middle', 700)}${T(202, 168, '千', 42, INK, 'middle', 700)}</g>
    <rect x="256" y="118" width="50" height="76" rx="6" fill="#4a4f5c"/><rect x="261" y="123" width="40" height="66" rx="5" fill="#2f333c"/><ellipse cx="281" cy="140" rx="16" ry="11" fill="#14161b"/><path d="M270 137Q276 132 284 133" stroke="#6b7280" stroke-width="2" fill="none"/>
    <path d="M300 34L262 100" stroke="#d9b06a" stroke-width="8" stroke-linecap="round"/><path d="M302 34L266 97" stroke="#b98a42" stroke-width="2.500"/><path d="M267 90L258 85Q250 100 250 114Q261 106 267 90Z" fill="#f3ead2"/><path d="M262 98L254 94Q250 104 250 114Q257 109 262 98Z" fill="#2a2924"/>
    ${tg(202, 26, 'しゅうせん', 124, 50, 14)}${tg(202, 194, 'とも かく', null, null, 13)}
    ${C('かんじの かきかた', '#46515c', 19)}`);

  add('sgn-spring', '320 246', 'いちねんじゅう ある ゆうぐなのに、はいくでは「ぶらんこ」は はるの きご。むかし はるの ぎしきで のったから', `
    ${park(246, 132, '#d6e8ee')}${box(0, 184, 320, 24, '#a9c08c')}
    <path d="M0 208V0H20C16 80 18 150 34 206Z" fill="#8a6449"/><path d="M10 0H20C16 80 18 150 34 206H22C10 140 6 80 10 0Z" fill="#6e4c36"/><path d="M14 34Q100 10 206 30" stroke="#8a6449" stroke-width="10" fill="none" stroke-linecap="round"/>${blossom([[8, 18, 24], [40, 14, 18], [70, 10, 14], [178, 14, 15], [204, 24, 18], [226, 14, 13]])}${petals([[60, 70], [150, 60], [176, 110], [40, 130], [186, 158], [60, 178], [150, 194]])}
    ${shadow(136, 194, 26, 3)}${swing(98, 26, 16, 130, 1.45, { ...SIDE, top: '#e5b844', bottom: PT, hair: '#5a4334', long: true, happy: true })}
    ${ln('M206 30V44', '#c9634e', 2)}<path d="M192 42H222V156H192Z" fill="#2a2924" opacity=".14" transform="translate(3 3)"/>${box(192, 42, 30, 114, '#f8f0dc')}${box(192, 42, 30, 6, '#e8b4c0')}${box(192, 150, 30, 6, '#e8b4c0')}<g class="lb">${rep(4, i => T(207, 72 + i * 23, 'ぶらんこ'[i], 19, INK, 'middle', 700))}</g>
    <circle cx="272" cy="146" r="41" fill="${WHITE}"/><circle cx="272" cy="146" r="38" fill="#f3e0b5"/><path d="M234.500 152Q272 144 309.500 152A38 38 0 0 1 234.500 152Z" fill="#c9b36a"/>${ln('M250 116H294M252 116V166M292 116V166', '#8a6449', 4)}${swing(268, 116, 12, 40, 0.62, { g: [6, -2], ...ROPE, w: 4, robe: '#c9a24a', top: '#efe3c8', hair: '#33291f', long: true })}
    ${tg(272, 82, 'はるの きご', null, null, 13)}${tg(262, 197, 'むかしの ぎしき', null, null, 11.5)}
    ${tg(206, 171, 'はいく', null, null, 12.5)}${tg(56, 194, 'はる', null, null, 14)}
    ${C('はいくでは はるの ことば', '#8a4a60', 18)}`);

  add('sgn-swing', '320 246', 'えいごでは swing（スイング）。「ゆれる、ふる」と いう うごきの ことばでも ある', `
    ${halves('#dcebee', '#f3e2c4', '')}${box(0, 132, 159, 76, HILL)}${box(161, 132, 159, 76, '#b9c78c')}${box(0, 178, 159, 30, '#d9c08f')}${box(161, 178, 159, 30, '#d9c08f')}
    ${AF(66, 54, 190, 44)}${shadow(94, 194, 22, 3)}${swing(66, 54, 28, 98, 1.25, { ...SIDE, ...BOYT, happy: true })}${hub(66, 54)}${arc(66, 54, 116, -26, 14, TIP, 3.2)}
    ${shadow(236, 196, 28, 4)}${ln('M249 126L278 92', '#8a6446', 5)}${ln('M264 108L282 87', '#c99a62', 9)}${stand([232, 195], 1.9, { ...KID, top: '#c9634e', bottom: '#4a4f5c', happy: true, armN: [[1, -13], [6, -12], [10, -17]], legN: [[1, 0], [5, 9], [7, 17]], legF: [[-1, 0], [-5, 9], [-7, 17]] })}
    <path d="M292 100Q304 128 286 152" stroke="${TIP}" stroke-width="3.500" fill="none" stroke-dasharray="8 6"/><path d="M294 148L280 160L281 144Z" fill="${TIP}"/>
    <rect x="96" y="8" width="128" height="38" rx="8" fill="#3c5a78"/><g class="lb">${T(160, 36, 'swing', 27, WHITE, 'middle', 700)}</g>
    ${tg(66, 197, 'ゆれる', null, null, 14)}${tg(286, 196, 'ふる', null, null, 14)}
    ${C('えいごでは スイング', '#3c5a78', 19)}`);

  add('sgn-look', '320 246', 'ブランコで ゆれる きもちを「ぶらん」「ゆさゆさ」「ふらふら」など、じぶんの ことばで いって みる', `
    ${park(246, 128, '#f6e3cf')}${sand(180)}
    ${AF(96, 22, 192, 58)}<g opacity=".3">${swing(96, 22, 26, 122, 1.4, { ...SIDE, empty: 1 })}</g>${shadow(50, 194, 24, 3)}${swing(96, 22, -26, 122, 1.4, { ...SIDE, ...KID, happy: true })}${hub(96, 22)}
    ${shadow(284, 203, 26, 4)}${stand([284, 202], 1.7, { flip: -1, top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', happy: true, armN: [[1, -13], [6, -9], [5, -17]] })}
    ${say(152, 12, 86, 32, 'ぶらん？', 80, 100, 15).replace(/M[\d.]+ 42L80 100L[\d.]+ 42Z/, 'M170 40L86 96L186 42Z')}
    ${say(196, 56, 104, 32, 'ゆさゆさ？', 262, 106, 15)}${say(146, 146, 104, 32, 'ふらふら？', 262, 156, 15).replace(/M[\d.]+ 176L262 156L[\d.]+ 176Z/, 'M246 152L264 148L248 166Z')}
    ${C('じぶんの ことばで', PK, 19)}`);

  // ===== すべりだいの きほん =====
  // よこから みた すべりだい。(x, y) は はしごの つけねの じめん。k は すべる めんに のる 人（まえの ふちに すこし かくれる）
  const CH = 'M82 -120Q98 -121 110 -111L186 -43Q202 -27 222 -25H258';
  const st1 = (c, w, x, y) => `<path d="${CH}" transform="translate(${x} ${y})" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  const sl = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${o.nosh ? '' : shadow(60, 1, 66, 5) + shadow(216, 1, 48, 4)}
    <path d="M50 -116V0M80 -116V0" stroke="#5a8bb0" stroke-width="6.500" stroke-linecap="round"/><path d="M52 -116V0M82 -116V0" stroke="#3f6f94" stroke-width="2.400"/><path d="M50 -78L80 -42M80 -78L50 -42" stroke="#5a8bb0" stroke-width="3.200"/><path d="M160 -60V0M240 -20V0" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/><path d="M162 -60V0M242 -20V0" stroke="#3f6f94" stroke-width="2.200"/>
    <path d="M0 0L42 -118" stroke="#3f6f94" stroke-width="5.500" stroke-linecap="round"/>${rep(6, i => `<path d="M${n1(3 + i * 6.2)} ${-14 - i * 17.4}h18" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M${n1(3 + i * 6.2)} ${n1(-12.2 - i * 17.4)}h18" stroke="#c4972c" stroke-width="1.700"/>`)}<path d="M8 -40L44 -141" stroke="#5a8bb0" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M44 -120V-160Q44 -165 49 -165H77Q82 -165 82 -160V-120M44 -143H82" stroke="#5a8bb0" stroke-width="4.200" fill="none"/>
    <path d="M40 -123H86V-114H40Z" fill="#e5b844"/><path d="M40 -117H86V-114H40Z" fill="#c4972c"/>
    ${o.b || ''}${st1('#a84c39', 10, 5, -7)}${st1('#bd5744', 6, 2, -1)}${o.k || ''}${st1('#e08a76', 4, -1, 1.5)}${st1('#c9634e', 8, -2, 7)}${mt('M256 -14L263 -27V-36L256 -22Z', '#a84c39')}${o.f || ''}</g>`;
  // さかの うえ t（0〜1）に すわる 人
  const SN = [[1, 1], [10, 9], [18, 16]], SF = [[0, 0], [11, 8], [20, 15.5]];
  const on = (t, s, o = {}) => rider(110 + 76 * t, -111 + 68 * t - 5 * s, s, { rot: -6, toe: 25, legN: SN, legF: SF, ...o });
  const up = (s, o = {}) => rider(13, -82, s, { legN: [[1, 0], [10, 2], [9, 11]], legF: [[-1, 0], [0, 9], [1, 22]], armN: [[1, -13], [8, -11], [13, -17]], armF: [[1, -13], [9, -15], [15, -24]], ...o });
  const top = (s, o = {}) => rider(90, -125, s, { legN: [[1, 1], [11, 2], [20, 9]], legF: [[0, 0], [12, 1], [21, 7]], toe: 20, ...o });
  const flat = (s, o = {}) => rider(216, -25 - 4.5 * s, s, { legN: [[1, 1], [11, 1], [21, 2]], legF: [[0, 0], [11, 0], [22, 0.5]], toe: -20, ...o });
  const clip = (id, x, y, w, h, art) => `<clipPath id="${id}"><path d="M${x} ${y}h${w}v${h}h${-w}z"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
  const SA = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, SB = { top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35' }, SC = { top: '#8f73b8', bottom: '#4f6f8c', hair: '#5a4334' };
  const BC = '#2f5f7a', FC = '#5a4a6b';

  add('sld-parts', '320 246', 'すべりだいの ぶぶん。かいだん、てっぺんの おどりば、すべりだし、すべる めん、でぐち', `
    ${park(246, 126)}${cloud(268, 40, 0.8)}${tree(296, 130, 1.1)}${sand(182)}
    ${sl(34, 196, 1.02)}
    ${tg(40, 62, 'かいだん', 52, 146, 13)}${tg(46, 20, 'おどりば', 98, 75, 13.5)}${tg(174, 32, 'すべりだし', 132, 74, 13.5)}${tg(236, 90, 'すべる めん', 186, 119, 13.5)}${tg(282, 138, 'でぐち', 276, 170, 13.5)}
    ${C('5つの ぶぶんで できて いる', BC, 18)}`);

  {
    const k = 200 / 54384, row = (y, v, s, c, d, i) => { const w = n1(v * k); return `${box(74, y, w, 36, c)}${box(74, y + 29, w, 7, d)}${box(74, y, w, 3, WHITE).replace('/>', ' opacity=".35"/>')}<g class="lb">${T(82, y + 22, s, 14, WHITE, 'start', 700)}${T(n1(70 + v * k), y + 23, v, 18, WHITE, 'end', 700)}</g><circle cx="${n1(74 + v * k + 16)}" cy="${y + 18}" r="12" fill="${WHITE}"/><g class="lb">${T(n1(74 + v * k + 16), y + 23, i, 14, INK, 'middle', 700)}</g>`; };
    add('sld-count', '320 246', 'まちの こうえんの ゆうぐ やく39まんの うち、いちばん おおいのは ブランコ、2ばんめが すべりだい、3ばんめが すなば（2019ねんど）', `
      ${bg(246, '#dcebee')}<path d="M0 60Q80 46 160 56T320 52V208H0Z" fill="${HILL}"/><path d="M0 118Q90 106 190 114T320 110V208H0Z" fill="#9abd8c"/>
      ${leg(18, 40, 13, 82)}${leg(54, 40, 59, 82)}${beam(16, 40, 56, 40)}${fsw(36, 42, 26, 0.7, { empty: 1 })}
      ${sl(8, 142, 0.23, { nosh: 1 })}
      ${mt('M6 192L16 176H58L68 192V199H6Z', '#8a6446')}${mt('M12 191L19 179H55L62 191Z', '#e6cf9c')}${mt('M22 190Q32 172 42 190Z', '#cfae72')}${mt('M46 179H56L54 190H48Z', '#4f7fa8')}
      ${row(46, 54384, 'ブランコ', '#6a98bd', '#4f7fa8', 1)}${row(104, 50992, 'すべりだい', '#c9634e', '#a84c39', 2)}${row(162, 49595, 'すなば', '#b98d62', '#97703f', 3)}
      ${tg(160, 20, 'ゆうぐ やく39まん（2019ねんど）', null, null, 13)}
      ${C('すべりだいは 2ばんめに おおい', BC, 17.5)}`);
  }

  {
    const en = (x, y, i) => `<path d="M${x - 29} ${y + 26}Q${x} ${y + 17} ${x + 29} ${y + 26}V${y + 36}H${x - 29}Z" fill="#d9c08f"/>${box(x - 25, y - 8, 34, 32, '#f6ecd2')}${box(x + 4, y - 8, 5, 32, '#ddcda4')}${mt(`M${x - 29} ${y - 7}L${x - 8} ${y - 24}L${x + 13} ${y - 7}Z`, ['#e09d62', '#6a98bd', '#5f9f7f', '#e58f86', '#8f83bf'][i % 5])}${box(x - 20, y, 8, 8, '#8fbcd0')}${box(x - 6, y, 8, 8, '#8fbcd0')}${box(x - 12, y + 12, 8, 12, '#8a6446')}${i === 9 ? '' : `<path d="M${x + 4} ${y + 31}L${x + 9} ${y + 8}M${x + 14} ${y + 31}V${y + 8}M${x + 23} ${y + 31}V${y + 23}" stroke="#4f7fa8" stroke-width="2.200"/><path d="M${x + 8} ${y + 8}V${y - 1}H${x + 15}V${y + 8}" stroke="#4f7fa8" stroke-width="1.800" fill="none"/><path d="M${x + 7} ${y + 8}H${x + 15}L${x + 23} ${y + 24}H${x + 29}" stroke="#c9634e" stroke-width="4" fill="none" stroke-linejoin="round"/>`}`;
    add('sld-kinder', '320 246', 'むかしの しらべで、ようちえん 169えんの うち 92％に すべりだいが あった。いまも ほいくえんで いちばん おおい ゆうぐ', `
      ${bg(246, '#dcebee')}<path d="M0 62Q80 48 160 58T320 54V208H0Z" fill="${HILL}"/><path d="M0 134Q90 124 190 132T320 128V208H0Z" fill="#9abd8c"/>
      ${rep(10, i => en(34 + (i % 5) * 63, i < 5 ? 76 : 150, i))}
      ${tg(100, 20, 'むかし 169えんの 92％', null, null, 13)}${tg(262, 20, 'ようちえん', null, null, 13)}
      ${tg(160, 197, '10えんの うち 9えんに すべりだい', null, null, 12.5)}
      ${C('ほとんどの えんに ある', BC, 18)}`);
  }

  {
    const X = a => n1(30 + (a - 3) * 260 / 9);
    add('sld-age', '320 246', 'こうえんの ゆうぐは だいたい 3さいから 12さいの こども むけ。しょうがっこうに はいる まえの こは おとなと いっしょに', `
      ${park(246, 100, '#f3e8d2')}${cloud(34, 28, 0.6)}<path d="M0 146Q90 138 190 144T320 140V208H0Z" fill="#d9c08f"/>
      ${sl(124, 150, 0.68, { k: on(0.45, 1.3, { ...SA, happy: true, armN: [[0, -14], [-6, -19], [-9, -26]] }) })}
      ${shadow(70, 158, 44, 4)}${person(50, 157, 2, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#4a3328', long: true })}${person(88, 157, 1.15, { top: '#e58f86', bottom: PT, hair: '#6b4a35' })}${ln('M67.500 131L77.500 137.500', '#e58f86', 4)}<circle cx="67.800" cy="132.500" r="4" fill="${SK}"/>
      ${box(X(3), 168, n1(X(6) - X(3)), 16, '#e58f86')}${box(X(6), 168, n1(X(12) - X(6)), 16, '#6a98bd')}${[3, 6, 12].map(a => `<circle cx="${X(a)}" cy="176" r="9" fill="${WHITE}"/><circle cx="${X(a)}" cy="176" r="4.500" fill="${INK}"/>`).join('')}
      <g class="lb">${T(n1((X(3) + X(6)) / 2), 181, 'ようじ', 13, WHITE, 'middle', 700)}${T(n1((X(6) + X(12)) / 2), 181, 'じどう', 13, WHITE, 'middle', 700)}${T(30, 201, '3さい', 13, INK, 'middle', 700)}${T(X(6), 201, '6さい', 13, INK, 'middle', 700)}${T(290, 201, '12さい', 13, INK, 'middle', 700)}</g>
      ${tg(76, 60, 'おとなと いっしょ', null, null, 12.5)}
      ${C('ちいさい こは おとなと いっしょ', BC, 17.5)}`);
  }

  add('sld-risk', '320 246', 'リスクは こどもが じぶんで わかる あぶなさで、ちょうせんの たのしさに なる。ハザードは こどもが きづけない あぶなさで、とりのぞく', `
    ${halves('#dcebdf', '#f1d6cd', '')}<path d="M0 142Q80 128 159 138V208H0Z" fill="#a9c79a"/>${box(0, 184, 159, 24, '#d9c08f')}
    ${clip('sld-risk-a', 0, 0, 159, 208, sl(56, 194, 0.8, { b: up(1.35, { ...SA, happy: true, head: -14 }) }))}
    ${say(5, 76, 48, 27, 'よし！', 52, 112, 13)}
    ${box(161, 142, 159, 66, '#d2c39c')}
    ${box(170, 98, 58, 15, '#e5b844')}${box(170, 107, 58, 6, '#c4972c')}<path d="M228 98L234 101L229 105L235 109L228 113Z" fill="#c4972c"/>${mt('M252 98L320 128V146L250 113L256 108L250 104Z', '#c9634e')}${mt('M252 98L320 128V122L258 95Z', '#a84c39')}
    ${box(178, 113, 9, 80, '#5a8bb0')}${box(184, 113, 3, 80, '#3f6f94')}${box(214, 113, 9, 80, '#5a8bb0')}${box(220, 113, 3, 80, '#3f6f94')}
    <path d="M238 86Q242 96 239 106T244 132Q236 140 240 148" stroke="#8f73b8" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="240" cy="107" r="21" fill="none" stroke="${RED}" stroke-width="3.500" stroke-dasharray="7 4"/>
    ${shadow(288, 202, 24, 4)}${stand([290, 201], 1.75, { flip: -1, top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -13], [8, -15], [14, -22]], ex: '<path d="M-9 -28Q-9 -36 1 -36Q11 -36 11 -28L14 -27H-9Z" fill="#e5b844"/><path d="M13 -21L18 -28" stroke="#8a9a9f" stroke-width="3.500" stroke-linecap="round"/><circle cx="19" cy="-30" r="3" fill="none" stroke="#8a9a9f" stroke-width="2.500"/>' })}
    ${tg(80, 18, 'リスク', null, null, 16)}${tg(240, 18, 'ハザード', null, null, 16)}${tg(68, 44, 'じぶんで わかる', null, null, 12)}${tg(240, 44, 'きづけない', null, null, 12)}
    ${tg(230, 70, 'こわれた ところ', 230, 101, 11.5)}${tg(116, 197, 'ちょうせん', null, null, 12)}${tg(218, 194, 'とりのぞく', null, null, 12)}
    ${C('きづけない あぶなさは とりのぞく', FC, 17)}`);

  add('sld-ways', '320 246', 'こどもは いろいろな すべりかたを おもいつく。ふたりで すべる、おなかを したに して あたまから すべる', `
    ${halves('#cfe5ec', '#f3e4c6', '')}<path d="M0 134Q80 118 159 130V208H0Z" fill="${HILL}"/><path d="M161 130Q240 116 320 134V208H161Z" fill="#b9c78c"/>${box(0, 182, 159, 26, '#d9c08f')}${box(161, 182, 159, 26, '#d9c08f')}
    ${clip('sld-ways-a', 0, 0, 159, 208, sl(-70, 194, 1, { k: on(0.12, 1.4, { ...SA, happy: true, armN: [[1, -13], [7, -8], [12, -3]] }) + on(0.44, 1.4, { ...SB, happy: true, armN: [[0, -14], [-6, -20], [-10, -28]] }) }))}
    ${clip('sld-ways-b', 161, 0, 159, 208, sl(91, 194, 1, { k: rider(128, -110, 1.4, { ...SC, happy: true, rot: 131, head: -105, legN: [[1, 0], [1.5, 10], [1, 20]], legF: [[-1, 0], [-2.5, 10], [-3, 20]], armN: [[1, -14], [7, -25], [5, -39]], armF: [[2, -14], [8, -25], [7, -40]], toe: 70 }) }))}
    ${tg(98, 24, 'ふたりで', null, null, 14)}${tg(258, 24, 'あたまから', null, null, 14)}
    ${C('いろいろな あそびかたを する', BC, 18)}`);

  add('sld-climb', '320 246', 'すべる めんを かけあがると、うえから すべって きた こと ぶつかって おちる ことが ある', `
    ${park(246, 126, '#e3e0ee')}${sand(182)}
    ${sl(20, 196, 1.08, { k: on(0.0, 1.25, { ...SB }) + rider(190, -66, 1.25, { flip: -1, ...SA, rot: 14, legN: [[1, 0], [9, 3], [8, 13]], legF: [[-1, 0], [-3, 9], [-10, 17]], armN: [[0, -13], [6, -9], [11, -14]], armF: [[1, -13], [-5, -8], [-8, -3]] }) })}
    ${av(186, 48, 212, 71, TIP, 9)}${av(270, 122, 246, 100, '#4f7fa8', 9)}
    <path transform="translate(186 98)" d="M0 -13L3.500 -5L12 -7L7 0L12 7L3.500 5L0 13L-3.500 5L-12 7L-7 0L-12 -7L-3.500 -5Z" fill="${RED}" stroke="${WHITE}" stroke-width="1.800"/>
    ${mark(290, 40, false, 14)}
    ${tg(218, 34, 'うえから', null, null, 13)}${tg(280, 138, 'したから', null, null, 13)}
    ${C('したから のぼると ぶつかる', AC, 18)}`);

  add('sld-float', '320 246', 'すべりだいの きゅうな ところに さしかかると、エレベーターが うごきだす ときと おなじように おなかが フワッと する', `
    ${halves('#dcebee', '#eadfce', '')}<path d="M0 138Q80 122 159 134V208H0Z" fill="${HILL}"/>${box(0, 182, 159, 26, '#d9c08f')}
    ${clip('sld-float-a', 0, 0, 159, 208, sl(-46, 196, 1, { k: on(0.12, 1.55, { ...SA, happy: true, armN: [[0, -14], [-6, -20], [-10, -28]], over: '<circle cx="1" cy="-5" r="5" fill="#fff" opacity=".85"/><path d="M-1.500 -3.500L1 -7L3.500 -3.500" stroke="#e8742f" stroke-width="1.600" fill="none"/>' }) }))}
    ${av(112, 74, 136, 95, TIP, 9)}
    ${box(161, 184, 159, 24, '#b99a78')}${box(182, 40, 118, 146, '#8a9a9f')}${box(190, 48, 102, 138, '#f3ead6')}${box(190, 48, 102, 6, '#fff6cf')}${box(190, 170, 102, 16, '#c9b08a')}${box(190, 118, 102, 4, '#b98d62')}
    ${box(182, 40, 16, 146, '#aab6ba')}${box(284, 40, 16, 146, '#aab6ba')}${box(195, 40, 3, 146, '#8a9a9f')}${box(284, 40, 3, 146, '#8a9a9f')}
    ${shadow(234, 178, 20, 3)}${person(234, 178, 1.9, { ...KID, mouth: 'M-1.800 -27.600Q0 -25 1.800 -27.600' })}<circle cx="234" cy="147" r="8" fill="#fff" opacity=".85"/>${ln('M230 149L234 143L238 149', TIP, 2.4)}
    <rect x="224" y="24" width="34" height="13" rx="3" fill="#46515c"/><path d="M236 27H246L241 34Z" fill="#f2a24a"/>
    ${av(270, 84, 270, 114, TIP, 9)}
    ${tg(102, 22, 'フワッ', null, null, 15, RED)}${tg(232, 72, 'フワッ', null, null, 15, RED)}${tg(242, 196, 'エレベーター', null, null, 13)}
    ${C('うごきが かわる いっしゅん', FC, 18)}`);

  {
    const S = 0.92, X0 = 10, Y0 = 170, p = (x, y) => [n1(X0 + x * S), n1(Y0 + y * S)];
    add('sld-look', '320 246', 'すべりだいを よこから みて、5つの ぶぶんを さがし、でぐちで かたむきが どう かわるかを みる', `
      ${park(246, 104)}${cloud(196, 26, 0.7)}${sand(160)}
      ${sl(X0, Y0, S)}
      ${[[22, -66], [62, -120], [92, -119], [138, -86], [240, -25]].map((q, i) => { const [a, b] = p(...q); return `<circle cx="${a}" cy="${b}" r="9" fill="${WHITE}"/><g class="lb">${T(a, n1(b + 4.6), i + 1, 13, '#a84c39', 'middle', 700)}</g>`; }).join('')}
      <ellipse cx="${p(214, -25)[0]}" cy="${p(214, -25)[1]}" rx="50" ry="26" fill="none" stroke="${TIP}" stroke-width="3" stroke-dasharray="7 5"/>
      ${rear(126, '#e58f86', '#6b4a35', 1)}
      ${tg(236, 74, 'かたむきは？', 216, 134, 13)}${tg(212, 193, 'よこから みる', null, null, 13)}
      ${C('でぐちの かたむきを みる', BC, 18)}`);
  }

  add('sld-exit', '320 246', 'すべる めんの さいごは ゆるやかに なって、でぐちで はやさが おちて とまれるように つくって ある', `
    ${park(246, 112, '#d6e8ee')}${sun(292, 30, 13)}${sand(178)}
    ${clip('sld-exit-a', 0, 0, 320, 208, sl(-168, 200, 1.7, { k: `<g opacity=".35">${on(0.42, 1, SA)}</g>${flat(1, { ...SA, happy: true })}` }))}
    ${av(104, 42, 152, 85, TIP, 12)}${av(250, 130, 276, 130, '#4f9a6b', 9)}
    ${tg(172, 40, 'はやい', null, null, 14)}${tg(268, 104, 'ゆっくり', null, null, 14)}${tg(176, 192, 'ゆるやか', 214, 164, 13)}
    ${C('でぐちで とまれるように', BC, 18)}`);

  // ===== すべりだいと まさつ =====
  {
    // さか：左上 (x, y) から かくど a で 下へ。おなじ こが すわる。やじるしは sin に ひれい
    const tw = (l, a) => l.map(([p, q]) => { const c = Math.cos(a * 0.75 * R), n = Math.sin(a * 0.75 * R); return [n1(p * c - q * n), n1(p * n + q * c)]; });
    const ramp = (x, a, L, G, o) => { const u = [Math.cos(a * R), Math.sin(a * R)], y = G - 10 - L * u[1], h = L * 0.42, f = 92 * u[1], w = 1.5;
      return `${shadow(n1(x + L * u[0] / 2), G + 1, n1(L * u[0] / 2 + 6), 4)}${box(n1(x - 16), n1(y), 6, n1(G - y), '#5a8bb0')}${box(n1(x - 12), n1(y), 2, n1(G - y), '#3f6f94')}${box(n1(x + L * u[0] * 0.55), n1(y + L * u[1] * 0.55), 6, n1(G - y - L * u[1] * 0.55), '#5a8bb0')}<path d="M${x - 24} ${n1(y - 2)}H${x + 2}V${n1(y + 7)}H${x - 24}Z" fill="#e5b844"/><g transform="translate(${x} ${n1(y)}) rotate(${a})"><path d="M-2 -11H${L}V2H-2Z" fill="#a84c39"/>${rider(h, -7, w, { ...o, rot: -a * 0.75, legN: tw([[1, 1], [11, 1], [21, 2]], a), legF: tw([[0, 0], [11, 0], [22, 1]], a), toe: n1(a * 0.75) })}<path d="M-2 0H${L}V11H-2Z" fill="#c9634e"/><path d="M-2 0H${L}V4H-2Z" fill="#e08a76"/>${arrow(n1(h + f), 24, 90, n1(f), '#8f73b8', 10)}</g>`; };
    add('sld-pull', '320 246', 'さかが きゅうな ほど、おもさの うち さかに そって したへ ひっぱる ぶんが おおきく なる', `
      ${halves('#dcebee', '#f3e4c6', '')}<path d="M0 140Q80 126 159 136V208H0Z" fill="${HILL}"/><path d="M161 136Q240 124 320 140V208H161Z" fill="#b9c78c"/>${box(0, 176, 159, 32, '#d9c08f')}${box(161, 176, 159, 32, '#d9c08f')}
      ${ramp(30, 18, 122, 180, SA)}${ramp(194, 48, 150, 180, SA)}
      ${tg(80, 20, 'ゆるい さか', null, null, 14)}${tg(254, 20, 'きゅうな さか', null, null, 14)}${tg(46, 194, 'ひっぱる', null, null, 12.5, '#6f55a0')}${tg(222, 194, 'ひっぱる', null, null, 12.5, '#6f55a0')}
      ${C('きゅうな ほど つよく ひっぱる', PK, 17.5)}`);
  }

  {
    // しためんと うえめんは 3かしょだけで ふれる
    const P = [[106, 121], [186, 119], [262, 122]];
    add('sld-rough', '320 246', 'つるつるに みえる めんも、おおきく すると でこぼこ。でっぱりが ふれあう ところで、つぶどうしが ひきあって まさつに なる', `
      ${park(246, 120)}${sl(2, 172, 0.44, { k: on(0.35, 1.7, SA) })}
      ${mt('M60 131L122 52V178L60 144Z', WHITE).replace('/>', ' opacity=".6"/>')}<circle cx="60" cy="137" r="8" fill="none" stroke="${WHITE}" stroke-width="3"/>
      <g transform="translate(74.500 28) scale(.76)">
      <rect x="54" y="30" width="258" height="170" rx="16" fill="${WHITE}"/><clipPath id="sld-rough-a"><rect x="58" y="34" width="250" height="162" rx="13"/></clipPath><g clip-path="url(#sld-rough-a)">${box(54, 30, 260, 170, '#f3ead2')}
      <path d="M54 30H314V96L296 86L280 104L262 122L246 100L228 84L210 98L186 119L168 96L150 82L128 102L106 121L88 98L70 86L54 100Z" fill="#6a98bd"/><path d="M54 92L70 78L88 90L106 113L128 94L150 74L168 88L186 111L210 90L228 76L246 92L262 114L280 96L296 78L314 88" stroke="#9dc0d8" stroke-width="3" fill="none"/>${rep(5, i => ln(`M58 ${40 + i * 9}H308`, '#5a88ad', 1.5))}
      <path d="M54 200H314V146L298 154L280 136L262 122L244 140L226 156L206 140L186 119L166 138L146 156L126 140L106 121L86 142L68 154L54 144Z" fill="#c9634e"/><path d="M54 144L68 154L86 142L106 121L126 140L146 156L166 138L186 119L206 140L226 156L244 140L262 122L280 136L298 154L314 146" stroke="#e08a76" stroke-width="4" fill="none" stroke-linejoin="round"/>
      ${P.map(([x, y]) => [[-7, -13], [0, -8], [7, -13]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3.400" fill="#cfe2f0"/>`).join('') + [[-7, 12], [0, 8], [7, 12]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3.400" fill="#f7c9bb"/>`).join('') + `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#2e8a63" stroke-width="3"/>`).join('')}</g></g>
      ${tg(214, 67, 'ふく', null, null, 14)}${tg(214, 164, 'すべる めん', null, null, 14)}
      ${tg(222, 30, 'おおきく すると でこぼこ', null, null, 12.5)}${tg(50, 74, 'つるつる？', null, null, 12.5)}
      ${C('ふれあう ところが ひきあう', PK, 18)}`);
  }

  {
    const pane = (id, x0, k, f) => clip(id, x0, 0, 159, 208, sl(x0 - 88, 196, 1, { k, f }));
    const ar = (t, l, w, c = '#2e8a63') => `<g transform="translate(${n1(110 + 76 * t)} ${n1(-111 + 68 * t)}) rotate(41.800)">${arrow(-l, 26, 270, l, c, w)}</g>`;
    add('sld-start', '320 246', 'とまって いる ものを うごかしはじめる ときの ほうが、うごきつづける ときより おおきな ちからが いる', `
      ${halves('#e3e0ee', '#dcebee', '')}<path d="M0 138Q80 122 159 134V208H0Z" fill="#b9c78c"/><path d="M161 134Q240 120 320 138V208H161Z" fill="${HILL}"/>${box(0, 182, 159, 26, '#d9c08f')}${box(161, 182, 159, 26, '#d9c08f')}
      ${pane('sld-start-a', 0, on(0.2, 1.45, { ...SA, armN: [[0, -13], [-4, -7], [-7, -1]] }), ar(0.75, 62, 13))}
      ${pane('sld-start-b', 161, on(0.36, 1.45, { ...SA, happy: true, armN: [[0, -14], [-6, -20], [-10, -28]] }), ar(0.68, 32, 8))}
      ${ln('M172 38L184 48M168 47L180 57', WHITE, 4)}
      ${tg(80, 18, 'とまってる とき', null, null, 13)}${tg(240, 18, 'うごいてる とき', null, null, 13)}
      ${tg(52, 170, 'まさつ', null, null, 12.5, '#2e8a63')}${tg(212, 170, 'まさつ', null, null, 12.5, '#2e8a63')}
      ${tg(52, 194, 'おおきい', null, null, 14.5)}${tg(212, 194, 'ちいさい', null, null, 12.5)}
      ${C('すべりだせば すべりつづける', PK, 18)}`);
  }
})();
