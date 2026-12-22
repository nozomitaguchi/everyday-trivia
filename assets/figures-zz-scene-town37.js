// 場面の図：まちのなか その37（エスカレーターの くしと みぞ・きいろい せん・よこの ブラシ・たちどまって のる）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, bg, shadow, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  const simple = (x, y, n, w, h, c = STD, L = 24, R = 24) => { let q = `M${n1(x - L)} ${y}H${x}`; for (let i = 0; i < n; i++) q += `v${n1(-h)}h${n1(w)}`; const X = n1(x + n * w), Y = n1(y - n * h); return { X, Y, foot: i => [n1(x + (i + 0.5) * w), n1(y - (i + 1) * h)], body: `<path d="${q}H${X + R}V${Y + 16}H${n1(X + 5)}L${n1(x + 5)} ${y + 16}H${x - L}Z" fill="${TR}"/><path d="${q}H${X + R}V${Y + 6}H${n1(X + 2)}L${n1(x + 2)} ${y + 6}H${x - L}Z" fill="${c}"/><path d="${q}H${X + R}" stroke="#e6ecee" stroke-width="2.200" fill="none"/>`, rail: (k) => { const g = n1(k * 0.3), l = `M${n1(x - L + 6)} ${y - 5}Q${n1(x - L - 2)} ${y - 6} ${n1(x - L - 2)} ${n1(y - k / 2)}T${n1(x - L + 8)} ${n1(y - k)}H${n1(x - g)}L${n1(X - g)} ${n1(Y - k)}H${X + R - 8}Q${X + R + 2} ${n1(Y - k)} ${X + R + 2} ${n1(Y - k / 2)}T${X + R - 6} ${n1(Y - 5)}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="#cde2e8" opacity=".75"/><path d="${l}" stroke="${INK}" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; } }; };
  const front = (cx, y, W, n, h, k = 0.95) => { let o = '', w = W, Y = y; const R = []; for (let i = 0; i < n; i++) { const H = h * k ** i; R.push([Y, w]); o += box(n1(cx - w / 2), n1(Y - H), n1(w), n1(H), i % 2 ? '#74858e' : '#7d8e97') + `<path d="${[...Array(Math.round(W / 12))].map((_, j, a) => `M${n1(cx - w / 2 + (j + 0.5) * w / a.length)} ${n1(Y - H)}v${n1(H)}`).join('')}" stroke="#93a4ac" stroke-width="1.500"/>` + box(n1(cx - w / 2), n1(Y - H), n1(w), 3, '#e6ecee') + box(n1(cx - w / 2), n1(Y - H + 3), n1(w), 1.8, CH); Y -= H; w *= k; } return { o, Y, w }; };
  const NAVY = '#36506b', GOLD = '#fbe08a', RC = '#c9634e', RD = '#a84c39', YC = '#e0b040', RED = '#d9503f', CH = '#e5b844', STL = '#c3ced2', STD = '#8496a0', TR = '#4f5d65', TEAL = '#35606a', PLUM = '#5b5276', BRN = '#6b4a33', ORG = '#d98a3c', SK = '#f3cfae';
  const HAT = {
    bowl: c => mt('M-8.500 -4.500Q-8 -14.500 0 -14.500T8.500 -4.500Z', c) + mt('M-12 -4.800Q0 -1.500 12 -4.800Q0 -8 -12 -4.800Z', c),
    top: c => mt('M-7.500 -5L-8 -20H8L7.500 -5Z', c) + mt('M-12 -5Q0 -2 12 -5Q0 -8 -12 -5Z', c) + mt('M-7.600 -9H7.600V-6H-7.600Z', '#7a5a52'),
    lady: c => mt('M-7 -5Q-7 -12 0 -12T7 -5Z', c) + mt('M-14 -5Q0 -9 14 -6Q0 0 -14 -5Z', c) + mt('M-5 -8Q-10 -18 -2 -17Q0 -12 -1 -8Z', '#f2d9a6'),
    cap: c => mt('M-8.500 -5Q-9 -12 0 -12T8.500 -5Z', c) + mt('M-8.500 -6H12L8 -3H-8.500Z', INK) + `<circle cx="1" cy="-8.500" r="1.500" fill="${CH}"/>`,
    clo: c => mt('M-9.500 -1Q-10 -12.500 0 -12.500T9.500 -2Q0 -5 -9.500 -1Z', c) + '<path d="M-9 -4Q0 -8 9.300 -5" stroke="#fffdf8" stroke-width="1.800" fill="none"/>',
    bun: c => `<circle cx="-7" cy="-7" r="4.500" fill="${c}"/>`
  };
  const hatOf = (h, c) => (h ? HAT[h](c) : '');
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '' } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const P1 = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, P2 = { top: YC, bottom: '#c9634e', long: true, hair: '#6b4a35' };
  const GENT = { top: '#5a6472', bottom: '#4a4f5c', hair: '#4a3a30', hat: 'bowl', hc: '#3f3a3a' }, LADY = { top: '#b0708a', skirt: '#8f5670', hair: '#6b4a35', hat: 'lady', hc: '#7c4860' }, LAD2 = { ...LADY, top: '#5f9f7f', skirt: '#47806a', hc: '#3c6b58' }, GEN2 = { ...GENT, top: '#8a6a4c', bottom: '#5c4a3c', hc: '#5c4a3c' };
  const KA = { robe: '#7f6aa3', obi: '#f0c987', hair: '#2f2b2a', hat: 'bun' }, KB = { robe: '#c96a78', obi: '#cfe0b8', hair: '#2f2b2a', hat: 'bun' }, KC = { robe: '#4f6f8c', obi: '#3a4450', hair: '#2f2b2a', hat: 'bowl', hc: '#3f3a3a' }, KD = { robe: '#5f8f78', obi: '#e9d9a8', hair: '#2f2b2a' };
  const ramp = (x, y, w, h, L = 22, R = 22) => { const X = x + w, Y = y - h, N = Math.round(w / 9), t = i => i / N; const comb = (a, b, d) => box(d > 0 ? a - 16 : a, b - 3, 16, 5, CH) + `<path d="M${a} ${b - 1.5}l${d * 7} ${n1(-d * 7 * h / w - 1)}" stroke="${CH}" stroke-width="3" stroke-linecap="round"/>`;
    return { X, Y, foot: k => [n1(x + w * k), n1(y - h * k - 3)], body: mt(`M${x - L} ${y}H${x}L${X} ${Y}H${X + R}V${Y + 14}H${X + 4}L${x + 4} ${y + 14}H${x - L}Z`, TR) + `<path d="M${x} ${y - 1}L${X} ${Y - 1}" stroke="#7d5a3c" stroke-width="6"/><path d="${[...Array(N + 1)].map((_, i) => `M${n1(x + w * t(i))} ${n1(y - h * t(i) - 1)}l${n1(-1.5)} -5`).join('')}" stroke="#a97c52" stroke-width="3" stroke-linecap="round"/>` + comb(x, y, 1) + comb(X, Y, -1),
      rail: (k, c = '#c39a6a', r = '#5c3b28') => { const g = k * 0.25, l = `M${x - L + 4} ${y - 2}V${y - k + 7}Q${x - L + 4} ${y - k} ${x - L + 12} ${y - k}H${n1(x - g)}L${n1(X - g)} ${Y - k}H${X + R - 12}Q${X + R - 4} ${Y - k} ${X + R - 4} ${Y - k + 7}V${Y - 2}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="${c}"/><path d="${l}" stroke="${r}" stroke-width="4.200" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; } }; };
  const oldRail = (e, k, c = '#b98a5c', r = '#5c3b28') => e.rail(k).replace('#cde2e8" opacity=".75', c).replace(INK, r);

  const Y0 = '#ffd34d', LT = '#d3dcdf', GR = '#5f6e76', BR = '#3f4a50', SKG = '#a9b8be', FL = '#d8bd97', FD = '#c0a077', PT = '#4f6f8c';
  // うえから みた だんの みぞ（よこむき）と くし
  const plate = (x, y, w, h, n) => box(x, y, w, h, LT) + `<path d="${[...Array(n)].map((_, i) => `M${x} ${n1(y + (i + 0.5) * h / n)}h${w}`).join('')}" stroke="${GR}" stroke-width="${n1(h / n * 0.5)}"/>`;
  const combT = (x, y, w, h, n, L) => { const p = h / n, t = n1(p * 0.17); return [...Array(n)].map((_, i) => { const Y = n1(y + (i + 0.5) * p); return mt(`M${x + 2} ${n1(Y - t)}H${n1(x - L + 6)}Q${n1(x - L)} ${Y} ${n1(x - L + 6)} ${n1(Y + t)}H${x + 2}Z`, Y0); }).join('') + box(x, y - 4, w, h + 8, '#e0b040') + box(x, y - 4, 7, h + 8, Y0); };
  // まえから みた だん（おくゆき つき）。cx が まんなか、G は みぞの かず
  const per = (cx, G) => ({
    tread: (y, w, y2, w2, c = LT) => mt(`M${cx - w / 2} ${y}H${cx + w / 2}L${cx + w2 / 2} ${y2}H${cx - w2 / 2}Z`, c) + `<g fill="${GR}">${[...Array(G)].map((_, i) => { const u = (i + 0.5) / G - 0.5, d = 0.24 / G; return `<path d="M${n1(cx + (u - d) * w)} ${y}H${n1(cx + (u + d) * w)}L${n1(cx + (u + d) * w2)} ${y2}H${n1(cx + (u - d) * w2)}Z"/>`; }).join('')}</g>`,
    riser: (y, h, w) => box(cx - w / 2, y, w, h, '#7d8e97') + `<path d="${[...Array(G)].map((_, i) => `M${n1(cx + ((i + 0.5) / G - 0.5) * w)} ${y}v${h}`).join('')}" stroke="#56656d" stroke-width="${n1(w / G * 0.48)}"/>`,
    // きいろい せん：ひだり・みぎ・てまえ（four なら おくも）
    line: (y, w, y2, w2, t = 9, four) => { const q = t * w / w2; return mt(`M${cx - w / 2} ${y}h${n1(q)}L${n1(cx - w2 / 2 + t)} ${y2}H${cx - w2 / 2}ZM${cx + w / 2} ${y}h${n1(-q)}L${n1(cx + w2 / 2 - t)} ${y2}H${cx + w2 / 2}ZM${cx - w2 / 2} ${y2}h${w2}L${n1(cx + w2 / 2 - (w2 - w) / 2 * 0.16)} ${n1(y2 - t * 0.8)}H${n1(cx - w2 / 2 + (w2 - w) / 2 * 0.16)}Z${four ? `M${cx - w / 2} ${y}h${w}L${n1(cx + w / 2 + (w2 - w) / 2 * 0.14)} ${n1(y + t * 0.62)}H${n1(cx - w / 2 - (w2 - w) / 2 * 0.14)}Z` : ''}`, Y0); }
  });
  // くつ。よこ（かかとが 0,0）・うえ・うしろ
  const shoe = (x, y, s, c, d, rot = 0, leg = PT) => at(x, y, rot, s, (leg ? mt('M5 -30L2 -92H34L32 -30Z', leg) + mt('M5 -30L2 -92H12L14 -30Z', '#3f5a74') : '') + mt('M0 -5Q1 -18 4 -36H31Q33 -25 45 -21Q63 -17 64 -5Z', c) + mt('M0 -5Q1 -18 4 -36H12Q9 -18 10 -5Z', d) + mt('M-1 -7H65Q66 0 61 0H3Q-1 0 -1 -7Z', '#fffdf8') + `<path d="M33 -23l6 -5M39 -20l6 -5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`);
  const shoeT = (x, y, s, c, d) => at(x, y, 0, s, mt('M-10 26Q-9 10 -12 -8Q-12 -29 0 -29T12 -8Q9 10 10 26Q0 34 -10 26Z', d) + mt('M-8 24Q-7 9 -10 -8Q-10 -26 -1 -26T9 -8Q6 9 7 24Q0 30 -8 24Z', c) + `<ellipse cy="14" rx="6.500" ry="10" fill="${INK}" opacity=".55"/><path d="M-5 -4H5M-5 -10H5" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>`);
  const shoeB = (x, y, s, c, d, leg = PT) => at(x, y, 0, s, (leg ? box(-10, -62, 20, 40, leg) + box(4, -62, 6, 40, '#3f5a74') : '') + mt('M-13 -4V-12Q-12 -28 0 -28T13 -12V-4Z', c) + mt('M4 -27Q12 -24 13 -12V-4H6Q8 -16 4 -27Z', d) + box(-14, -5, 28, 5, '#fffdf8'));
  // よこから みた くし（さきが x,y）と、すいへいに すすむ だん
  const wedge = (x, y, L, th, end) => mt(`M${x} ${y}L${x + L} ${n1(y - L * 0.1763)}H${end}V${n1(y - L * 0.1763 + th)}H${x + L}L${x + 6} ${y + 5}Z`, '#c9962f') + mt(`M${x} ${y}L${x + L} ${n1(y - L * 0.1763)}H${end}v6H${x + L}Z`, Y0);
  const stepS = (x, y, p) => mt(`M${x} ${y + 9}h${p - 3}v8L${x + p - 34} ${y + 50}h-14Q${x + 2} ${y + 40} ${x} ${y + 9}Z`, STD) + box(x, y, p - 3, 10, '#b9c6ca') + box(x, y, p - 3, 3, '#e6ecee') + box(x, y + 9, p - 3, 4, GR);
  const lens = (id, cx, cy, r, p) => `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="${WHITE}"/><g clip-path="url(#${id})">${p}</g><circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="none" stroke="${RED}" stroke-width="3.500"/>`;
  const beam = (x, y, cx, cy, r) => { const a = Math.atan2(cy - y, cx - x), q = s => `${n1(cx + r * Math.cos(a + s * Math.PI / 2))} ${n1(cy + r * Math.sin(a + s * Math.PI / 2))}`; return `<path d="M${x} ${y}L${q(1)}L${q(-1)}Z" fill="${WHITE}" opacity=".55"/>`; };
  const no = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.78)}" fill="none" stroke="${RED}" stroke-width="${n1(r * 0.3)}"/><path d="M${n1(x - r * 0.52)} ${n1(y - r * 0.52)}L${n1(x + r * 0.52)} ${n1(y + r * 0.52)}" stroke="${RED}" stroke-width="${n1(r * 0.3)}"/>`;
  const ok = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f5b"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.35}l${r * 0.6} ${-r * 0.7}" stroke="#fff" stroke-width="${n1(r * 0.24)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // とまる ランプ
  const stop = (x, y) => `<circle cx="${x}" cy="${y}" r="40" fill="#e2604c" opacity=".16"/><rect x="${x - 38}" y="${y - 18}" width="76" height="36" rx="8" fill="#a84c39"/><rect x="${x - 38}" y="${y - 18}" width="76" height="32" rx="8" fill="${RED}"/>${B(x, y + 4, 'とまる', WHITE, 18)}`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  const kk = (s, h) => n1((27 * s + h / 2) / 1.173);
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, LOOK = [[0, -13], [2, -7], [4, -1]];
  // かべの ブラシ（ひだりの かべから みぎむきに はえる）
  const brush = (x, y, w, h, f = 1) => box(f > 0 ? x : x - 7, y - 2, 7, h + 4, '#8e9aa0') + `<path d="${[...Array(Math.round(h / 3.4))].map((_, i) => `M${x} ${n1(y + 1.5 + i * 3.4)}q${n1(f * w * 0.6)} ${i % 2 ? 1 : -0.5} ${f * w} ${i % 2 ? 3 : 1.5}`).join('')}" stroke="${BR}" stroke-width="2" fill="none" stroke-linecap="round"/>`;

  // ---------- ことば：じどうかいだん ----------
  {
    const e = simple(217, 152, 4, 15, 9, '#8496a0', 14, 14);
    add('esc-w-jidou', '320 262', '1914ねん、みつこしのざっしは、エスカレーターを「じどうかいだん」とよんだ', `
    ${bg(262, '#d9c7a2')}${box(0, 0, 320, 8, '#7a5238')}<path d="M40 8V130M150 8V130M260 8V130M0 70H320" stroke="#c4ae85" stroke-width="2"/>${box(0, 130, 320, 84, '#8f6748')}${box(0, 130, 320, 5, '#a97c58')}
    ${mt('M96 196L104 30Q150 20 194 34Q240 20 294 30L304 196Q246 186 200 200Q150 186 96 196Z', '#5f402c')}${mt('M102 190L109 27Q152 16 196 32V194Q150 180 102 190Z', '#fbf3dc')}${mt('M298 190L291 27Q242 16 196 32V194Q246 180 298 190Z', '#f4e8c8')}${mt('M196 32V194Q188 188 180 187L183 27Q190 28 196 32Z', '#e2d3aa')}
    ${B(143, 56, 'みつこしの', RD, 13.5)}${B(143, 76, 'ざっし', RD, 13.5)}<path d="M122 96H174M122 106H176M121 116H172M121 150H175M120 160H176M120 170H168" stroke="#c4b48c" stroke-width="3.500"/>${B(146, 139, '1914ねん', INK, 14.500)}
    ${B(244, 52, 'じどう', INK, 16)}${B(244, 72, 'かいだん', INK, 16)}
    <g transform="translate(-4 4)">${oldRail(e, 20)}${e.body}${stand(e.foot(1), 0.62, KA)}</g>
    ${stand([44, 208], 2.15, { ...KB, happy: true, armN: [[1, -13], [8, -12], [15, -17]] })}
    ${band2(262, 212, '「じどう かいだん」', '（エスカレータア）と しょうかいした', PLUM, 18)}`);
  }

  // ---------- ことば：scala ----------
  add('esc-look-words', '320 256', 'えきやデパートのあんないばんで、えいごのEscalatorをさがし、まんなかのscalaのもじをみつける', `
    ${bg(256, '#dfe6e2')}${box(0, 0, 320, 12, '#b9c6c2')}<path d="M0 62H30M290 62H320M0 118H320M106 104V170M214 104V170" stroke="#cdd8d3" stroke-width="2"/>${box(0, 168, 320, 48, '#c9bfae')}${box(0, 168, 320, 4, '#a99c86')}${mt('M120 216L140 172H156L150 216Z', '#e8c65a')}
    ${box(62, 12, 6, 22, '#7d8a90')}${box(252, 12, 6, 22, '#7d8a90')}<rect x="28" y="32" width="264" height="64" rx="6" fill="#26323a"/><rect x="28" y="30" width="264" height="62" rx="6" fill="#36424a"/>
    <path d="M42 78H54L78 50H92" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="47" r="4.500" fill="${WHITE}"/><path d="M60 54v11" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>
    ${T(106, 72, `E<tspan style="fill:${Y0}">scala</tspan>tor`, 33, WHITE, 'start', 700)}<path d="M128 81H205" stroke="${Y0}" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M166 86V116" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/><rect x="118" y="114" width="172" height="44" rx="12" fill="${WHITE}"/><path d="M136 152L146 120M154 154L164 122M139 143l18 2M142.500 133l18 2M145 125l17 2" stroke="#a9713f" stroke-width="4" stroke-linecap="round"/>${B(226, 142, 'scala ＝ はしご', INK, 15)}
    ${shadow(60, 209, 26, 3)}${stand([58, 208], 1.75, { ...BOY, head: -22, armN: [[1, -13], [8, -16], [13, -24]] })}${shadow(284, 206, 18, 2.500)}${back(284, 206, 1, { top: '#5f9f7f' })}
    ${band(256, 214, 'あんないばんの えいごを みる', NAVY, 17)}`);

  // ---------- みぞ ----------
  {
    const p = per(160, 19);
    add('esc-c-cleat', '320 256', 'だんのふむところにはたてのみぞ（クリート）があり、たちあがったかべにも、となりのだんのはしとかみあうみぞがある', `
    ${bg(256, '#e6dcc8')}${mt('M0 0H42L-10 256H0Z', '#cde2e8')}${mt('M60 0H22L-30 256H10Z', SKG)}${mt('M260 0H298L350 256H310Z', SKG)}
    ${p.riser(0, 14, 206)}${p.tread(14, 206, 60, 226)}${box(47, 58, 226, 5, Y0)}${p.riser(63, 57, 226)}${p.tread(120, 230, 204, 268)}
    <path d="${[...Array(19)].map((_, i) => { const x = 160 + ((i + 0.5) / 19 - 0.5) * 228; return `M${n1(x)} 126V115`; }).join('')}" stroke="${LT}" stroke-width="4"/>${box(26, 202, 268, 14, Y0)}
    ${at(166, 168, 0, 1, shoeT(0, 0, 0.95, '#e58f86', '#c46c63')).replace('scale(1)', 'scale(1 .72)')}${at(202, 168, 0, 1, shoeT(0, 0, 0.95, '#e58f86', '#c46c63')).replace('scale(1)', 'scale(1 .72)')}
    ${tg(84, 146, 'ふむ ところの みぞ', 99, 178, 12.5)}${tg(222, 44, 'たちあがりにも みぞ', 208, 86, 12.5)}
    ${band(256, 212, 'となりの だんと かみあう', NAVY, 17)}`);
  }

  // ---------- くし（よこから） ----------
  add('esc-c-comb', '320 256', 'のりおりぐちのくしは、だんのみぞとかみあって、あしなどをすくいあげる', `
    ${bg(256, '#ecdfc8')}${box(0, 0, 320, 8, '#d9c6a2')}${win(12, 40, 48, 54)}<path d="M0 122H320" stroke="#dccbad" stroke-width="2"/>${box(0, 146, 320, 70, TR)}
    ${stepS(-52, 146, 88)}${stepS(36, 146, 88)}${stepS(124, 146, 88)}${stepS(212, 146, 88)}${stepS(300, 146, 88)}
    ${wedge(166, 154, 84, 15, 320)}
    ${shoe(66, 146, 0.95, RC, RD)}${shoe(180, 150, 0.95, RC, RD, -10)}
    ${going(74, 176, 150, 176, ORG, 7)}${going(256, 122, 292, 92, ORG, 7)}
    ${tg(84, 200, 'だんが すすむ', null, null, 12.5)}${tg(270, 196, 'くし', 262, 147, 13)}${tg(262, 62, 'すくいあげる', null, null, 13)}${tg(108, 22, 'よこから みた おりぐち', null, null, 12)}
    ${band(256, 214, 'くつは くしの うえに のる', NAVY, 17)}`);

  // ---------- 10ど ----------
  add('esc-c-angle', '320 240', 'くしのさきは10どのなだらかなさかになっていて、のりあげやすい（あるメーカーのれい）', `
    ${bg(240, '#dbe5e2')}${box(0, 0, 320, 8, '#bccbc6')}<path d="M90 8V150M230 8V150" stroke="#cbd8d3" stroke-width="2"/>${box(0, 160, 320, 40, TR)}
    ${box(0, 152, 320, 12, '#b9c6ca')}${box(0, 152, 320, 3, '#e6ecee')}${box(0, 163, 320, 6, GR)}
    ${mt('M44 162L270 122.200H320V162Z', '#c9962f')}${mt('M44 162L270 122.200H320V130H270Z', Y0)}<path d="M44 162H312" stroke="${INK}" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="M44 162H184A140 140 0 0 0 181.900 137.700Z" fill="#f2b3a4"/><path d="M184 162A140 140 0 0 0 181.900 137.700" stroke="${RED}" stroke-width="4.500" fill="none"/>
    ${shoe(226, 128, 1.05, RC, RD, -10)}${going(76, 134, 132, 124.100, ORG, 6)}
    ${tg(136, 88, '10ど', 160, 153, 17)}${tg(92, 24, '（あるメーカーの れい）', null, null, 12)}${tg(78, 184, 'くしの さき', 50, 160, 12.5)}
    ${band(240, 198, 'くしの さきは なだらか', NAVY, 17.5)}`);

  // ---------- はさまると とまる ----------
  add('esc-c-safety', '320 256', 'くしとだんのあいだにものがはさまると、くしがもちあがり、それをかんじてエスカレーターがとまる', `
    ${bg(256, '#ecdfc8')}${box(0, 0, 320, 8, '#d9c6a2')}${box(0, 146, 320, 70, TR)}
    ${stepS(-60, 146, 92)}${stepS(32, 146, 92)}${stepS(124, 146, 92)}${stepS(216, 146, 104)}
    <path d="M166 155L250 140H320" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 4" fill="none"/>
    <g transform="rotate(7 318 140)">${wedge(158, 154, 92, 15, 330)}</g>
    <rect x="146" y="124" width="26" height="22" rx="3" fill="${BRN}"/><rect x="146" y="124" width="22" height="18" rx="3" fill="#6a98bd"/><path d="M150 128h13" stroke="#a9cbe2" stroke-width="3" stroke-linecap="round"/>
    ${going(236, 116, 236, 78, ORG, 7)}<rect x="270" y="150" width="30" height="24" rx="4" fill="#36506b"/><circle cx="285" cy="162" r="6" fill="${RED}"/><path d="M300 162H311V52H292" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 3" fill="none"/>${stop(252, 44)}
    ${tg(84, 100, 'はさまった もの', 152, 131, 12.5)}${tg(196, 194, 'くしが もちあがる', 226, 127, 12.5)}
    ${band(256, 214, 'もちあがりを かんじて とまる', NAVY, 16.5)}`);

  // ---------- 5ミリ ----------
  {
    const st = (y) => box(66, y, 188, 78, LT) + `<path d="${[...Array(17)].map((_, i) => `M${n1(80 + i * 10)} ${y}v78`).join('')}" stroke="${GR}" stroke-width="4.500"/>` + mt(`M66 ${y}h9v69h170v-69h9v78h-188z`, Y0);
    add('esc-c-5mm', '320 256', 'だんとだんのすきま、だんとよこのかべのすきまは、どちらも5ミリいか', `
    ${bg(256, '#2f3a40')}${box(0, 0, 22, 216, '#2b2a27')}${box(6, 0, 5, 216, '#5f5c55')}${box(298, 0, 22, 216, '#2b2a27')}${box(304, 0, 5, 216, '#5f5c55')}${box(22, 0, 39, 216, SKG)}${box(55, 0, 6, 216, '#d3dcdf')}${box(259, 0, 39, 216, SKG)}${box(259, 0, 6, 216, '#d3dcdf')}
    ${st(-54)}${st(29)}${st(112)}${st(195)}
    ${shoeT(146, 148, 0.85, '#e58f86', '#c46c63')}${shoeT(174, 148, 0.85, '#e58f86', '#c46c63')}
    <circle cx="63.500" cy="82" r="14" fill="none" stroke="${RED}" stroke-width="4"/><circle cx="222" cy="109.500" r="14" fill="none" stroke="${RED}" stroke-width="4"/>
    ${tg(160, 66, 'だん', null, null, 14)}${tg(218, 168, 'だん', null, null, 14)}${tg(48, 168, 'よこの かべ', 40, 140, 12)}${tg(92, 14, 'うえから みた すきま', null, null, 12)}${tg(102, 98, 'すきま', 63.5, 82, 12)}${tg(258, 78, 'すきま', 222, 109.5, 12)}
    ${band(256, 212, 'どちらも 5ミリ いか', NAVY, 19)}`);
  }

  // ---------- きいろの うちがわ ----------
  {
    const p = per(160, 17);
    add('esc-c-yellow', '320 262', 'だんのふちのきいろいせんは、となりのだんやよこのかべとのあいだに、くつがはさまれないように、ちゅういするしるし', `
    ${bg(262, '#dfe6dc')}${box(0, 0, 320, 8, '#c4d0c0')}${mt('M0 40L70 0H88L18 216H0Z', '#cde2e8')}${mt('M320 40L250 0H232L302 216H320Z', '#cde2e8')}${mt('M96 0H78L-6 262H26Z', SKG)}${mt('M224 0H242L326 262H294Z', SKG)}${mt('M70 0H84L0 170V110Z', '#2b2a27')}${mt('M250 0H236L320 170V110Z', '#2b2a27')}
    ${p.riser(0, 8, 126)}${p.tread(8, 126, 36, 138)}${p.line(8, 126, 36, 138, 5)}${p.riser(36, 34, 140)}${p.tread(70, 142, 108, 160)}${p.line(70, 142, 108, 160, 7)}${p.riser(108, 24, 162)}
    ${p.tread(132, 186, 204, 246)}${p.line(132, 186, 204, 246, 14)}${box(37, 204, 246, 14, '#7d8e97')}
    <ellipse cx="160" cy="174" rx="38" ry="7" fill="${INK}" opacity=".25"/>${back(160, 175, 3.3, { top: '#e58f86', hair: '#6b4a35', bottom: PT })}
    ${tg(262, 118, 'きいろい せん', 256, 172, 12.5)}
    ${band2(262, 212, 'きいろの うちがわに たつ', 'くつが すきまに はさまれない ように', TEAL, 18)}`);
  }

  // ---------- はしの みぞ ----------
  add('esc-c-raised', '320 256', 'あるメーカーでは、だんのりょうはしのみぞをすこしたかくして、はしにたちにくくしている', `
    ${bg(256, '#e6e0d2')}${box(0, 0, 320, 8, '#cfc6b0')}${mt('M0 40H30V216H0Z', SKG)}${mt('M290 40H320V216H290Z', SKG)}${box(24, 40, 6, 176, '#d3dcdf')}${box(290, 40, 6, 176, '#d3dcdf')}${box(0, 24, 26, 22, '#2b2a27')}${box(294, 24, 26, 22, '#2b2a27')}
    ${box(34, 156, 252, 44, STD)}${box(34, 156, 252, 6, '#a9b8be')}${box(34, 194, 252, 6, GR)}<path d="${[...Array(18)].map((_, i) => `M${n1(66 + i * 11.06)} 158V142`).join('')}" stroke="${LT}" stroke-width="5.500"/><path d="M39 158V128M49 158V128M271 158V128M281 158V128" stroke="${Y0}" stroke-width="6.500"/>
    <path d="M30 142H290" stroke="${RED}" stroke-width="1.800" stroke-dasharray="5 4"/>
    ${shoeB(140, 142, 1.35, RC, RD)}${shoeB(182, 142, 1.35, RC, RD)}
    ${going(44, 80, 44, 120, ORG, 6)}${going(276, 80, 276, 120, ORG, 6)}${tg(54, 68, 'たかい', null, null, 13.5)}${tg(266, 68, 'たかい', null, null, 13.5)}${tg(160, 24, 'まえから みた だん', null, null, 12.5)}
    ${band2(256, 208, 'はしに たちにくい', '（あるメーカーの れい）', TEAL, 17.5)}`);

  // ---------- なごり ----------
  {
    const a = ramp(34, 88, 76, 34, 20, 18), b = simple(206, 95, 5, 14.5, 9, STD, 16, 20);
    add('esc-c-origin', '320 262', 'みぞとくしは、リノのうごくさかのくしと、たいらなだんを、1919ねんにあわせたなごり', `
    ${bg(262, '#dfe0c8')}${box(160, 0, 160, 110, '#d3e0e2')}${box(0, 102, 160, 12, '#b98f62')}${box(160, 102, 160, 12, '#a9b8be')}${box(0, 114, 320, 100, '#ead9bd')}
    ${a.rail(24)}${a.body}${b.rail(22)}${b.body}
    ${stand(a.foot(0.27), 0.72, GENT)}${stand(b.foot(1), 0.72, LADY)}
    ${tg(88, 15, 'リノの さかの くし', 117, 53, 12)}${tg(264, 15, 'たいらな だん', b.foot(3)[0] + 3, b.foot(3)[1], 12)}
    ${going(52, 118, 78, 142, ORG, 7)}${going(268, 118, 242, 142, ORG, 7)}
    <rect x="86" y="126" width="148" height="80" rx="8" fill="${WHITE}"/><svg x="91" y="131" width="138" height="70" viewBox="0 0 138 70">${plate(0, 0, 100, 70, 6)}${combT(86, 0, 52, 70, 6, 34)}</svg>
    ${tg(44, 176, 'みぞ＋くし', 100, 178, 12)}
    ${band2(262, 212, '1919ねんに あわせた', 'リノの くし と たいらな だん', NAVY, 17.5)}`);
  }

  // ---------- ひろわない ----------
  {
    const f = front(76, 142, 92, 6, 15, 0.93);
    add('esc-c-dont', '320 262', 'くしのかみあうところにはてをふれない。おとしものをしたら、じぶんでひろわずかかりのひとをよぶ', `
    ${bg(262, '#efe2cc')}${box(0, 0, 320, 8, '#dcc8a8')}${win(162, 28, 54, 48)}${box(0, 128, 320, 88, FL)}${box(0, 128, 320, 4, FD)}
    ${mt(`M10 142L${n1(76 - f.w / 2 - 14)} ${n1(f.Y)}H${n1(76 + f.w / 2 + 14)}L142 142Z`, SKG)}${f.o}${mt('M30 142H122L130 160H22Z', LT)}<path d="${[...Array(12)].map((_, i) => { const u = (i + 0.5) / 12 - 0.5; return `M${n1(76 + u * 92)} 142L${n1(76 + u * 108)} 160`; }).join('')}" stroke="${GR}" stroke-width="4"/>
    ${mt('M20 160H132L142 190H10Z', '#e0b040')}<path d="${[...Array(12)].map((_, i) => { const u = (i + 0.5) / 12 - 0.5; return `M${n1(76 + u * 109)} 162L${n1(76 + u * 104)} 152`; }).join('')}" stroke="${Y0}" stroke-width="4" stroke-linecap="round"/>${mt('M20 160H132L134 166H18Z', Y0)}
    ${[-1, 1].map(s => `<path d="M${76 + s * 60} 176V122Q${76 + s * 60} 108 ${n1(76 + s * 56)} 100L${n1(76 + s * (f.w / 2 + 8))} ${n1(f.Y - 14)}" stroke="#2b2a27" stroke-width="9" stroke-linecap="round" fill="none"/>`).join('')}
    ${at(80, 164, -12, 1, '<ellipse cy="3" rx="15" ry="4" fill="#2a2924" opacity=".25"/><path d="M-12 2Q-12 -13 0 -13T12 2Z" fill="#c9634e"/><path d="M8 -4Q18 -3 21 3H6Z" fill="#a84c39"/><circle cy="-13" r="2" fill="#fbe08a"/>')}
    ${no(80, 118, 17)}${tg(76, 84, 'ひろわない', null, null, 13.5)}
    ${shadow(196, 206, 20, 3)}${stand([194, 205], 1.35, { ...KID, happy: true, armN: [[1, -13], [7, -18], [12, -27]] })}${shadow(280, 208, 26, 3)}${stand([282, 207], 1.95, { flip: -1, top: '#36506b', bottom: '#2f3f52', hair: '#3f3a36', hat: 'cap', hc: '#36506b', happy: true, armN: [[1, -13], [7, -12], [13, -16]] })}
    ${tg(268, 80, 'かかりの ひと', null, null, 12.5)}
    ${band2(262, 212, 'かかりの ひとを よぶ', 'くしの ところに てを ふれない', PLUM, 17.5)}`);
  }

  // ---------- みてみよう：くし ----------
  {
    const e = simple(116, 176, 8, 26, 15, STD, 34, 20);
    add('esc-look-comb', '320 256', 'のるまえに、おりぐちのくしのはと、だんのみぞがかみあうところをみる。はは、みぞにはいっている？', `
    ${bg(256, '#f1e4cf')}${box(0, 0, 320, 7, '#dcc8a8')}${box(0, 180, 320, 36, FL)}${box(0, 180, 320, 4, FD)}${e.rail(kk(1.3, 15))}${e.body}
    ${box(82, 172, 30, 6, '#e0b040')}<path d="M108 174h14" stroke="${Y0}" stroke-width="4" stroke-linecap="round"/>${going(260, 122, 218, 146, ORG, 6)}
    ${beam(116, 172, 128, 74, 48)}${lens('esc-look-comb-a', 128, 70, 52, `${plate(70, 14, 116, 112, 7)}${at(256, 0, 0, '-1 1', combT(144, 14, 60, 112, 7, 38))}`)}
    ${shadow(40, 209, 24, 3)}${stand([38, 208], 1.65, { ...KID, head: 8, armN: LOOK })}
    ${tg(250, 24, 'だんの みぞ', 162, 70, 12.5)}${tg(38, 30, 'くしの は', 122, 54, 12.5)}
    ${band2(256, 210, 'はは みぞに はいっている？', 'のる まえに みるだけ', TEAL, 17)}`);
  }

  // ---------- 3ぽう・4ほう ----------
  {
    const half = (cx, c, four, n, s) => { const p = per(cx, 11); return box(cx - 80, 0, 160, 214, c) + mt(`M${cx - 38} 0h-14L${cx - 82} 180V216h12Z`, SKG) + mt(`M${cx + 38} 0h14L${cx + 82} 180V216h-12Z`, SKG) + p.riser(0, 54, 92) + p.tread(54, 92, 78, 100) + p.line(54, 92, 78, 100, 5, four) + p.riser(78, 30, 102) + p.tread(108, 104, 170, 138) + p.line(108, 104, 170, 138, 10, four) + box(cx - 69, 170, 138, 46, '#7d8e97') + `<path d="${[...Array(11)].map((_, i) => `M${n1(cx + ((i + 0.5) / 11 - 0.5) * 138)} 170v46`).join('')}" stroke="#56656d" stroke-width="6"/>` + (four ? [[cx - 48, 140], [cx, 113], [cx + 48, 140], [cx, 166]] : [[cx - 48, 140], [cx + 48, 140], [cx, 166]]).map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="9.500" fill="${WHITE}"/>` + B(q[0], q[1] + 5, i + 1, RD, 14)).join('') + tg(cx, 194, s, null, null, 15.5); };
    add('esc-look-yellow', '320 256', 'きいろいせんが、だんのまわりの3ほうにあるか、4ほうにあるか、エスカレーターごとにくらべる', `
    <defs><clipPath id="esc-look-yellow-a"><path d="M0 0h160v214h-160z"/></clipPath><clipPath id="esc-look-yellow-b"><path d="M160 0h160v214h-160z"/></clipPath></defs><g clip-path="url(#esc-look-yellow-a)">${half(80, '#ead9c4', 0, 3, '3ぽう？')}</g><g clip-path="url(#esc-look-yellow-b)">${half(240, '#cfe0dc', 1, 4, '4ほう？')}</g>${box(158, 0, 4, 214, WHITE)}
    ${band(256, 212, 'きいろの せん、どっち？', TEAL, 18.5)}`);
  }

  // ---------- うごく ほどう ----------
  add('esc-look-walkway', '320 256', 'うごくほどうのおりぐちにも、いたのみぞとかみあうくしがあるか、みてみる', `
    ${bg(256, '#dfe6e2')}${box(0, 0, 320, 128, '#bfe0ec')}${box(0, 96, 320, 34, '#a9c08c')}${mt('M14 84Q20 74 40 74H112L126 54H136L132 78Q130 88 112 88H26Q14 88 14 84Z', '#f4f6f5')}${mt('M60 82H86L104 98H94Z', '#c3ced2')}<path d="M32 79H106" stroke="#6a98bd" stroke-width="2.500" stroke-dasharray="4 4"/>${box(0, 0, 320, 7, '#b9c6c2')}<path d="M4 7V130M150 7V130" stroke="${WHITE}" stroke-width="6"/>${box(0, 126, 320, 6, WHITE)}
    ${box(0, 180, 320, 40, '#cfc4b0')}${box(0, 180, 320, 4, '#a99c86')}${box(-6, 180, 238, 13, TR)}${box(-6, 176, 212, 6, LT)}<path d="M-6 181H206" stroke="${GR}" stroke-width="3" stroke-dasharray="22 3"/>
    ${mt('M-6 140H196Q210 142 210 158V178H-6Z', '#cde2e8').replace('/>', ' opacity=".75"/>')}<path d="M-6 138H196Q212 140 212 158Q212 172 202 174" stroke="#2b2a27" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${stand([30, 176], 1.2, { ...BOY, armN: [[1, -13], [6, -12], [11, -13]], ex: '<rect x="-10" y="-15" width="7" height="13" rx="3" fill="#5a4a40"/>' })}${stand([98, 176], 1.2, { ...P2, armN: [[1, -13], [6, -12], [11, -13]] })}
    ${mt('M196 178L212 173H240V182H200Z', '#e0b040')}${mt('M196 178L212 173H240V176H212Z', Y0)}${going(20, 204, 74, 204, ORG, 6)}
    ${beam(204, 174, 244, 78, 46)}${lens('esc-look-walkway-a', 244, 74, 48, plate(190, 22, 70, 104, 7) + combT(256, 22, 50, 104, 7, 34))}
    ${shadow(288, 209, 20, 3)}${stand([290, 208], 1.4, { ...KID, flip: -1, armN: LOOK, head: 8 })}
    ${tg(86, 24, 'うごく ほどうの おりぐち', null, null, 12)}${tg(166, 110, 'いたの みぞ', 212, 88.5, 12)}${tg(295, 118, 'くし', 270, 92, 12.5)}
    ${band2(256, 210, 'たいらでも くしは ある？', 'はなれて みるだけ', TEAL, 17)}`);

  // ---------- うえから みた くし ----------
  add('escalator-comb', '320 256', 'だんのうえのみぞに、おりぐちのくしのはがはいりこんで、かみあっている', `
    ${bg(256, '#d8bd97')}${box(0, 0, 320, 18, '#2b2a27')}${box(0, 6, 320, 4, '#5f5c55')}${box(0, 18, 320, 18, SKG)}${box(0, 32, 320, 4, '#d3dcdf')}${box(0, 180, 320, 18, SKG)}${box(0, 180, 320, 4, '#d3dcdf')}${box(0, 198, 320, 18, '#2b2a27')}${box(0, 204, 320, 4, '#5f5c55')}
    ${box(0, 36, 230, 144, '#2f3a40')}${plate(-4, 40, 76, 136, 8)}${plate(76, 40, 154, 136, 8)}${box(63, 40, 9, 136, Y0)}${box(76, 40, 154, 7, Y0)}${box(76, 169, 154, 7, Y0)}${box(-4, 40, 76, 7, Y0)}${box(-4, 169, 76, 7, Y0)}
    ${combT(212, 40, 50, 136, 8, 58)}<path d="M246 50V166" stroke="#a9842f" stroke-width="5" stroke-dasharray="1 18" stroke-linecap="round"/>
    ${shoeT(0, 0, 1, RC, RD).replace('translate(0 0) rotate(0)', 'translate(291 90) rotate(90)').replace('scale(1)', 'scale(.84)')}${shoeT(0, 0, 1, RC, RD).replace('translate(0 0) rotate(0)', 'translate(291 122) rotate(90)').replace('scale(1)', 'scale(.84)')}
    ${going(20, 108, 126, 108, ORG, 9)}
    ${tg(74, 62, 'だんの みぞ', 108, 83, 12.5)}${tg(196, 152, 'くしの は', 182, 117, 12.5)}${tg(160, 18, 'うえから みた おりぐち', null, null, 12)}
    ${band(256, 212, 'みぞに くしの はが はいる', NAVY, 17.5)}`);

  // ---------- スカートガード ----------
  // まえから みた きりくち。g は すきま
  const cut = (y, g = 5) => mt(`M0 ${y - 92}H36V216H0Z`, SKG) + box(28, y - 92, 8, 308 - y, '#d3dcdf') + mt(`M320 ${y - 92}H284V216H320Z`, SKG) + box(284, y - 92, 8, 308 - y, '#d3dcdf') + box(36 + g, y, 248 - 2 * g, 34, STD) + box(36 + g, y + 28, 248 - 2 * g, 6, GR) + `<path d="${[...Array(24)].map((_, i) => `M${n1(48 + i * 9.74)} ${y + 2}v-9`).join('')}" stroke="${LT}" stroke-width="5"/>` + `<path d="M${39 + g} ${y + 2}v-9M${281 - g} ${y + 2}v-9M${48 + g - 2} ${y + 2}v-9M${274 - g} ${y + 2}v-9" stroke="${Y0}" stroke-width="6"/>`;
  add('esc-b-skirt', '320 262', 'だんのよこのうごかないかべをスカートガードという。だんとのすきまは5ミリいか', `
    ${bg(262, '#e3e8e0')}${box(0, 0, 320, 8, '#c6d0c4')}${box(0, 40, 30, 28, '#cde2e8')}${box(290, 40, 30, 28, '#cde2e8')}<rect x="-8" y="24" width="42" height="24" rx="11" fill="#2b2a27"/><rect x="286" y="24" width="42" height="24" rx="11" fill="#2b2a27"/><path d="M36 183H284V216H36Z" fill="#2f3a40"/>${cut(154)}
    ${person(160, 147, 2.7, { ...BOY })}
    <circle cx="38.500" cy="166" r="14" fill="none" stroke="${RED}" stroke-width="4"/><circle cx="281.500" cy="166" r="14" fill="none" stroke="${RED}" stroke-width="4"/>
    ${tg(76, 82, 'スカートガード', 20, 110, 12.5)}${tg(252, 82, 'うごかない かべ', 300, 110, 12)}${tg(160, 172, 'だん（うごく）', null, null, 13)}${tg(94, 200, 'すきま', 38.5, 166, 12.5)}
    ${band(262, 216, 'すきまは 5ミリ いか', TEAL, 19)}`);

  // ---------- ブラシ ----------
  add('esc-b-deflector', '320 262', 'スカートガードにつけたブラシは、ドレスガード（デフレクター）とよばれ、くつなどがまきこまれるのをへらす', `
    ${bg(262, '#ebe0cc')}${box(0, 0, 320, 8, '#d6c6a6')}${mt('M0 0H64V216H0Z', SKG)}${box(52, 0, 12, 216, '#d3dcdf')}${box(64, 178, 256, 38, '#2f3a40')}
    ${box(70, 164, 250, 38, STD)}${box(70, 196, 250, 6, GR)}<path d="${[...Array(18)].map((_, i) => `M${103 + i * 12.5} 166V152`).join('')}" stroke="${LT}" stroke-width="6.500"/><path d="M74 166V152M83.500 166V152M93 166V152" stroke="${Y0}" stroke-width="6.500"/>
    ${brush(64, 92, 38, 26)}
    ${shoeB(172, 152, 2.1, RC, RD)}${shoeB(240, 152, 2.1, RC, RD)}
    ${tg(104, 62, 'ブラシ', 84, 100, 14)}${tg(62, 30, 'スカートガード', 28, 84, 12.5)}${tg(114, 180, 'すきま', 67, 164, 12.5)}
    ${band2(262, 212, 'ドレスガード（デフレクター）', 'くつなどが まきこまれるのを へらす', PLUM, 17)}`);

  // ---------- あり・なし ----------
  {
    const a = 13.86 / 24, es = (x, y, br, who) => { const e = simple(x, y, 5, 24, 13.86, STD, 18, 30), X = x + 120, Y = n1(y - 69.3), ln = o => `M${x} ${n1(y - 13.9 - o)}L${X} ${n1(Y - 13.9 - o)}`; return e.rail(kk(1.3, 13.86) + 6) + mt(`M${x - 18} ${y}V${y - 26}H${x - 6}L${X} ${n1(Y - 30)}H${X + 30}V${Y}H${X}L${x} ${y}Z`, SKG) + (br ? `<path d="${ln(7)}" stroke="#8e9aa0" stroke-width="11"/><path d="${ln(6)}" stroke="${BR}" stroke-width="8" stroke-dasharray="2 1.500"/>` : '') + e.body + stand(e.foot(2), 1.3, who); };
    add('esc-b-option', '320 256', 'ブラシは、あるメーカーではおかねをたしてつけるしようで、ついていないエスカレーターもある', `
    ${bg(256, '#ead9c4')}${box(160, 0, 160, 216, '#cfe0dc')}${box(0, 176, 160, 40, FL)}${box(160, 176, 160, 40, '#b7c9c2')}
    <defs><clipPath id="esc-b-option-a"><path d="M0 0h158v216h-158z"/></clipPath></defs><g clip-path="url(#esc-b-option-a)">${es(20, 186, 1, KID)}</g>${es(182, 186, 0, BOY)}${box(158, 0, 4, 214, WHITE)}
    ${tg(56, 24, 'ブラシ あり', 46, n1(186 - 20 - 26 * a), 14)}${tg(218, 24, 'ブラシ なし', null, null, 14)}
    ${band2(256, 208, 'どちらも ある', 'おかねを たして つける メーカーも', PLUM, 18)}`);
  }

  // ---------- やわらかい くつ ----------
  add('esc-b-soft', '320 256', 'ゴムやビニールのサンダル、ながぐつなどのやわらかいくつは、こすれてまきこまれやすい', `
    ${bg(256, '#dbe5e6')}${box(0, 0, 320, 8, '#bccbcd')}${mt('M0 0H34V216H0Z', SKG)}${box(26, 0, 8, 216, '#d3dcdf')}${box(34, 178, 286, 38, '#2f3a40')}
    ${box(39, 164, 281, 40, STD)}${box(39, 198, 281, 6, GR)}<path d="${[...Array(21)].map((_, i) => `M${74 + i * 12} 166V152`).join('')}" stroke="${LT}" stroke-width="6.500"/><path d="M43 166V152M52.500 166V152M62 166V152" stroke="${Y0}" stroke-width="6.500"/>
    ${at(94, 152, 0, 1, mt('M0 0V-78H36V-34Q66 -32 66 -8V0Z', '#e0b040') + mt('M0 0V-78H10V0Z', YC) + mt('M0 0V-78H8V0Z', '#b98d2c') + box(-2, -80, 40, 8, '#f0cf78') + box(-1, -6, 68, 6, '#8a6a22') + `<path d="M22 -66V-34" stroke="#f6dd98" stroke-width="5" stroke-linecap="round"/>`)}
    ${at(206, 152, 0, 1, mt('M0 -10Q36 -14 82 -8Q86 0 80 0H4Q-2 0 0 -10Z', '#d87f92') + mt('M0 -4H84Q84 0 80 0H4Q0 0 0 -4Z', '#a9566a') + mt('M30 -10Q42 -38 62 -30Q74 -22 76 -9H64Q60 -22 44 -11Z', '#e9a6b4') + mt('M2 -10Q0 -26 12 -28Q28 -26 38 -18L34 -12Q20 -20 12 -20Q8 -18 9 -10Z', '#c96a80'))}
    ${tg(150, 54, 'ながぐつ', 122, 92, 13.5)}${tg(246, 86, 'ゴムの サンダル', 262, 128, 13)}${tg(92, 26, 'うごかない かべ', 18, 62, 12)}${tg(116, 184, 'きいろい せん', 58, 158, 12.5)}
    ${band2(256, 208, 'やわらかい くつは きいろの うちがわ', 'こすれて まきこまれやすい', TEAL, 15)}`);

  // ---------- しかけ ----------
  add('esc-b-switch', '320 262', 'のりおりぐちのちかくで、だんのよことスカートガードのあいだにものがつよくはさまると、とまるしかけがある', `
    ${bg(262, '#ebe0cc')}${box(0, 0, 320, 8, '#d6c6a6')}${box(0, 0, 94, 216, '#59676f')}${box(94, 178, 226, 38, '#2f3a40')}
    <rect x="34" y="126" width="30" height="42" rx="4" fill="#36506b"/><rect x="34" y="126" width="26" height="38" rx="4" fill="#4f7fa8"/><circle cx="47" cy="138" r="6" fill="${RED}"/>${box(62, 143, 20, 8, '#e0b040')}<path d="M47 126V46H190" stroke="${RED}" stroke-width="3" stroke-dasharray="6 4" fill="none"/>
    ${mt('M92 0H104V100Q104 130 92 148Q104 164 104 190V216H92Q92 180 82 148Q92 124 92 90Z', '#d3dcdf')}
    ${box(110, 158, 210, 38, STD)}${box(110, 190, 210, 6, GR)}<path d="${[...Array(15)].map((_, i) => `M${143 + i * 12.5} 160V146`).join('')}" stroke="${LT}" stroke-width="6.500"/><path d="M114 160V146M123.500 160V146M133 160V146" stroke="${Y0}" stroke-width="6.500"/>
    ${mt('M95 148Q95 128 108 122L132 110Q142 118 134 130L114 146V168Q104 172 95 148Z', '#7f6aa3')}${mt('M95 148Q95 128 108 122L132 110L112 130Q104 138 104 160Q98 156 95 148Z', '#a08fc2')}
    ${going(98, 104, 70, 104, ORG, 6)}${stop(238, 46)}
    ${tg(186, 98, 'はさまった もの', 124, 122, 12.5)}${tg(48, 186, 'しかけ', 46, 154, 12.5)}${tg(66, 22, 'スカートガード', 98, 66, 12)}
    ${band2(262, 212, 'つよく はさまると とまる', '（のりおりぐちの ちかく）', PLUM, 18)}`);

  // ---------- ブラシを くらべる ----------
  {
    const es = (cx, br) => { const f = front(cx, 168, 84, 7, 16, 0.93); const k = f.w / 84; return [-1, 1].map(s => mt(`M${cx + s * 42} 168L${n1(cx + s * 42 * k)} ${n1(f.Y)}H${n1(cx + s * 60 * k)}L${cx + s * 60} 168Z`, s < 0 ? SKG : '#9aabb2')).join('') + f.o + (br ? [-1, 1].map(s => [...Array(24)].map((_, i) => { const t = i / 23, q = 1 - (1 - k) * t; return `M${n1(cx + s * 47 * q)} ${n1(160 - (160 - f.Y) * t)}l${n1(-s * 12 * q)} 2`; }).join('')).map(d => `<path d="${d}" stroke="${BR}" stroke-width="3" stroke-linecap="round"/>`).join('') : '') + [-1, 1].map(s => `<path d="M${cx + s * 58} 168V130Q${cx + s * 58} 116 ${n1(cx + s * 56)} 108L${n1(cx + s * 57 * k)} ${n1(f.Y - 20)}" stroke="#2b2a27" stroke-width="8" stroke-linecap="round" fill="none"/>`).join('') + mt(`M${cx - 44} 166H${cx + 44}L${cx + 50} 178H${cx - 50}Z`, '#e0b040') + mt(`M${cx - 44} 166H${cx + 44}L${cx + 45} 169H${cx - 45}Z`, Y0); };
    add('esc-look-brush', '320 256', 'ブラシのあるエスカレーターとないエスカレーターを、のるまえにくらべてみる。さわらない', `
    ${bg(256, '#f1e4cf')}${box(0, 0, 320, 8, '#dcc8a8')}<path d="M160 8V150" stroke="#dfcfb2" stroke-width="2"/>${box(0, 150, 320, 66, FL)}${box(0, 150, 320, 4, FD)}${es(76, 1)}${es(244, 0)}
    ${shadow(160, 208, 22, 3)}${back(160, 207, 1.55, { top: '#e58f86', hair: '#6b4a35' })}
    ${tg(40, 196, 'ある？', 37, 151, 15)}${tg(280, 196, 'ない？', 283, 151, 15)}
    ${band2(256, 210, 'ブラシは ある？ ない？', 'さわらないで のる まえに みる', TEAL, 17.5)}`);
  }

  // ---------- あるくと ----------
  {
    const e = simple(30, 196, 9, 34, 19.6, STD, 40, 20), k = kk(1.35, 19.6), a = e.foot(4), b = e.foot(2), c = e.foot(0);
    add('esc-s-fall', '320 262', 'あるくとバランスをくずしてころんだり、こんでいるとほかのひとをまきこんだりする', `
    ${bg(262, '#e6e2d3')}${box(0, 0, 320, 7, '#d0c9b2')}${win(24, 60, 46, 42)}${mt('M0 214V200H36L320 36V262H0Z', '#d3c3a2')}
    ${e.rail(k).replace('4.200', '8')}${e.body}
    ${stand(c, 1.35, { ...P2, armN: [[1, -13], [7, -12], [12, -15]] })}${stand(b, 1.35, { ...BOY, armN: [[1, -13], [7, -12], [12, -15]], head: -14 })}
    ${kid(a[0] - 2, a[1] - 27, 1.35, { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334', head: -6, legN: [[1, 0], [10, 1], [10, 10]], legF: [[-1, 0], [-3, 9], [-4, 17]], armN: [[0, -13], [7, -17], [14, -20]], armF: null }).replace(/<g transform="translate\(([^)]*)\) scale\(1.35 1.35\)">/, '<g transform="translate($1) scale(1.35) rotate(-9)">')}
    <path d="M${n1(a[0] - 33)} ${n1(a[1] - 72)}q-6 8 -3 17M${n1(a[0] - 41)} ${n1(a[1] - 76)}q-8 11 -4 24" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tg(74, 24, 'ころぶ ことが ある', n1(a[0] - 7), n1(a[1] - 46), 12.5)}${tg(232, 182, 'まきこむ ことも', n1(b[0]), n1(b[1] - 38), 12.5)}
    ${band2(262, 212, 'あるくと ぐらっと する', 'こんで いると まわりの ひとも まきこむ', PLUM, 17)}`);
  }

  // ---------- たちどまる まえ ----------
  {
    const e = simple(14, 184, 4, 26, 15, STD, 40, 60), g = simple(174, 184, 4, 26, 15, STD, 40, 60), k = kk(1.4, 15), f = g.foot(1);
    add('esc-s-design', '320 262', 'エスカレーターのあんぜんのきまりは、たちどまってのることがまえ。あるくと、きゅうにとまったり、きかいがいたんだりするおそれもある', `
    <defs><clipPath id="esc-s-design-a"><path d="M0 0h158v216h-158z"/></clipPath><clipPath id="esc-s-design-b"><path d="M162 0h158v216h-158z"/></clipPath></defs>${bg(262, '#d3e6da')}${box(160, 0, 160, 216, '#f0dccf')}
    <g clip-path="url(#esc-s-design-a)">${mt('M0 216V190H20L160 110V216Z', '#a9c4b2')}${e.rail(k).replace('4.200', '7')}${e.body}${stand(e.foot(1), 1.4, { ...KID, happy: true, armN: [[1, -13], [7, -12], [12, -15]] })}</g>
    <g clip-path="url(#esc-s-design-b)">${mt('M160 216V190H180L320 110V216Z', '#d6b9a6')}${g.rail(k).replace('4.200', '7')}${g.body}${kid(f[0], f[1] - 27, 1.4, { top: ORG, bottom: '#6b5a4c', legN: [[1, 0], [10, 0], [10, 9]], legF: [[-1, 0], [-3, 9], [-4, 17]], armN: [[0, -13], [6, -7], [12, -9]] })}</g>${box(158, 0, 4, 216, WHITE)}
    ${ok(26, 58, 15)}${tg(64, 24, 'たちどまる', null, null, 14)}${tg(210, 24, 'あるくと', null, null, 14)}
    ${mt('M276 30Q279 25 282 30L303 66Q305 71 299 71H259Q253 71 255 66Z', '#f2c230')}${B(279, 65, '！', INK, 24)}${tg(240, 194, 'きゅうに とまる ことも', null, null, 12)}
    ${band2(262, 212, 'たちどまる ことが まえ', 'あるくと きかいが いたむ おそれも', TEAL, 18)}`);
  }

  // ---------- かたほうの てすり ----------
  {
    const f = front(160, 176, 176, 5, 20, 0.95), k = f.w / 176, armL = '<path d="M-6 -21.500L-12 -21L-17 -26.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-18" cy="-27.500" r="2" fill="#f3cfae"/><path d="M9.500 -14V-1" stroke="#8a6449" stroke-width="1.800"/><path d="M6.500 -14.500H12" stroke="#8a6449" stroke-width="2.200" stroke-linecap="round"/><path d="M6 -21.500L9 -15.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="9.300" cy="-14.200" r="1.800" fill="#f3cfae"/>', armR = '<path d="M6 -21.500L12 -21L17 -26.500" stroke="#e0b040" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="18" cy="-27.500" r="2" fill="#f3cfae"/><path d="M-6 -21.500L-8.600 -13.500" stroke="#e0b040" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>';
    add('esc-s-onehand', '320 262', 'かたがわをあけるくせは、ひだりかみぎ、かたほうのてすりしかつかめないひとにあぶない', `
    ${bg(262, '#e3e4d6')}${box(0, 0, 320, 8, '#c9cbb6')}${box(0, 176, 320, 40, '#c9ab82')}${[-1, 1].map(s => mt(`M${160 + s * 88} 176V96L${n1(160 + s * (88 * k + 6))} ${n1(f.Y - 50)}V${n1(f.Y)}Z`, '#cde2e8') + mt(`M${160 + s * 88} 176L${n1(160 + s * 88 * k)} ${n1(f.Y)}h${s * 14}L${160 + s * 112} 176Z`, SKG)).join('')}${f.o}
    ${[-1, 1].map(s => mt(`M${160 + s * 88} 112H${160 + s * 120}V178H${160 + s * 88}Z`, '#b7c6cc') + mt(`M${160 + s * 88} 152H${160 + s * 120}V178H${160 + s * 88}Z`, '#8fa0a8') + mt(`M${160 + s * 90} 96L${n1(160 + s * (88 * k + 8))} ${n1(f.Y - 50)}h${s * 11}L${160 + s * 118} 96Z`, '#2b2a27') + `<rect x="${160 + s * 104 - 15}" y="88" width="30" height="26" rx="12" fill="#2b2a27"/><rect x="${160 + s * 104 - 10}" y="92" width="20" height="6" rx="3" fill="#5f5c55"/>`).join('')}
    ${person(107, 156, 2.25, { ...BOY, hair: '#a9a59c', bottom: '#4a4f5c', arm: armL })}${person(213, 156, 2.25, { ...P2, arm: armR })}
    ${tg(160, 18, 'かたほうの てすりしか つかめない ひと', 104, 69, 12)}${tg(160, 194, 'かたがわを あけると あぶない ひとが いる', null, null, 12)}
    ${band2(262, 210, 'りょうがわに たつと', 'だれでも つかまれる', TEAL, 18)}`);
  }

})();
