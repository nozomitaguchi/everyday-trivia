// 場面の図：まちのなか その39（かいだんの だんの めやす・かいだんの れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, bg, shadow, person, cloud, add } = window.AHA_SCENE;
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
  const hatOf = (h, c) => ({ mage: mt('M-4 -8.800Q4 -12 8 -5.200Q3 -6 -2 -3.500Z', '#e3c3a6') + `<path d="M-8 -7Q-6 -12.500 1 -11" stroke="#33302d" stroke-width="3.200" fill="none" stroke-linecap="round"/>`, bun: `<circle cx="-7.500" cy="-8" r="4.500" fill="${c}"/><path d="M-12 -11L-3 -5" stroke="#c9634e" stroke-width="1.600" stroke-linecap="round"/>`, band: '<path d="M-9 -3.500L8 -3.800" stroke="#e9d9a8" stroke-width="2.400"/>', wide: `<path d="M-9 -2Q-14 2 -11 6T-11 13Q-6 16 -3 11L-2 2Z" fill="#6b4a35"/><path d="M-6 -7Q-6 -16 0 -16T7 -7Z" fill="${c}"/><ellipse cy="-6.500" rx="14.500" ry="2.800" fill="${c}"/><path d="M-5 -9Q-14 -16 -15 -8Q-10 -11 -5 -7Z" fill="#e6dcc4"/>`, bowl: `<path d="M-8 -6Q-8 -15 0 -15T8 -6Z" fill="${c}"/><path d="M-11 -5.500H12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`, helm: `<path d="M-9.500 -2Q-10 -12 0 -12T9 -4Z" fill="${c}"/>`, mous: `<path d="M5 3.600Q8 2.600 9.500 4.800" stroke="${c}" stroke-width="2.200" stroke-linecap="round" fill="none"/>` }[h] || '');
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '' } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const shoe = (x, y, s, c, d, rot = 0, leg = PT) => at(x, y, rot, s, (leg ? mt('M5 -30L2 -92H34L32 -30Z', leg) + mt('M5 -30L2 -92H12L14 -30Z', '#3f5a74') : '') + mt('M0 -5Q1 -18 4 -36H31Q33 -25 45 -21Q63 -17 64 -5Z', c) + mt('M0 -5Q1 -18 4 -36H12Q9 -18 10 -5Z', d) + mt('M-1 -7H65Q66 0 61 0H3Q-1 0 -1 -7Z', '#fffdf8') + `<path d="M33 -23l6 -5M39 -20l6 -5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`);
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  // ながさの せん
  const dh = (a, b, y, c = BLU, t = 6) => `<path d="M${n1(a)} ${y}H${n1(b)}M${n1(a)} ${y - t}v${2 * t}M${n1(b)} ${y - t}v${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const up = (x, y1, y2, c = ORG, w = 5) => `<path d="M${x} ${y1}V${y2 + 9}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x} ${y2}l8 11h-16z" fill="${c}"/>`;
  // よこから みた かいだん。(x, y) が いちばん したの かど、w が おくゆき、h が たかさ
  const WOOD = { side: '#dcb98a', riser: '#f2dfbd', edge: '#a97b55', lite: '#c09468' }, STONE = { side: '#b7bdb8', riser: '#d5d9d2', edge: '#8d9691', lite: '#e8ebe5' }, OLD = { side: '#a87a50', riser: '#c39a6a', edge: '#6f4c33', lite: '#8d6544' };
  const st = (x, y, n, w, h, c = WOOD, o = {}) => {
    const { end = x + n * w, base = y, t = 5, r = 4 } = o, X = i => n1(x + i * w), Y = i => n1(y - (i + 1) * h);
    let d = `M${X(0)} ${y}`; for (let i = 0; i < n; i++) d += `V${Y(i)}H${i === n - 1 ? n1(end) : X(i + 1)}`;
    const R = i => (i === n - 1 ? n1(end) : X(i + 1));
    const N = [...Array(n)].map((_, i) => i);
    return { X, Y, foot: (i, k = 0.5) => [n1(x + (i + k) * w), n1(y - (i + 1) * h)], body: mt(`${d}V${base}H${X(0)}Z`, c.side) + mt(N.map(i => `M${X(i)} ${Y(i)}h${r}v${n1(h)}h${-r}z`).join(''), c.riser) + mt(N.map(i => `M${X(i)} ${Y(i)}H${R(i)}v${t}H${X(i)}z`).join(''), c.edge) + mt(N.map(i => `M${X(i)} ${Y(i)}H${R(i)}v${n1(t * 0.45)}H${X(i)}z`).join(''), c.lite) };
  };
  // のぼる ひと。(x, y) は うしろの あし、(w, h) さきに まえの あし
  const climb = (x, y, s, w, h, o = {}) => { const a = w / s, b = 17 - h / s; return kid(x, y - 19.3 * s, s, { legN: [[1, 0], [n1(Math.min(a + 1, 11)), n1(b - 8.5)], [n1(a), n1(b)]], legF: [[-1, 0], [-2, 9], [-3, 17]], armN: [[1, -13], [6, -8], [11, -10]], ...o }); };
  const arc = (x, y, r, deg, c = RED) => { const a = deg * Math.PI / 180; return `<path d="M${x} ${y}H${x + r}A${r} ${r} 0 0 0 ${n1(x + r * Math.cos(a))} ${n1(y - r * Math.sin(a))}Z" fill="${c}" opacity=".3"/><path d="M${x + r} ${y}A${r} ${r} 0 0 0 ${n1(x + r * Math.cos(a))} ${n1(y - r * Math.sin(a))}" stroke="${c}" stroke-width="3" fill="none"/>`; };
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;
  const lamp = (x, y = 0, l = 14) => `<path d="M${x} ${y}v${l}" stroke="#7d6f60" stroke-width="1.500"/>${mt(`M${x - 12} ${y + l + 12}Q${x} ${y + l - 8} ${x + 12} ${y + l + 12}Z`, CH)}`;

  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' };
  const BLUEC = { side: '#a9c8dd', riser: '#d2e4ef', edge: '#47779f', lite: '#6b9bc2' }, YELC = { side: '#ecc96c', riser: '#f5dd97', edge: '#b98a2a', lite: '#d3a53c' };
  const sitAt = (x, y, s, o) => kid(x, y - 7 * s, s, { sit: true, ...o });
  const ok = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9a6a"/><path d="M${x - r * 0.45} ${y}l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.7}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  // 17せいきの フランスの ひと
  const FR = { top: '#5b5276', coat: '#5b5276', bottom: '#e6dcc4', hair: '#6b4a35', hat: 'wide', hc: '#4a3d36' };

  // ---------- 2014ねん ----------
  {
    let y = 196, w = 176, o = ''; const P = [];
    for (let i = 0; i < 6; i++) { const H = 26 * 0.92 ** i, x = 118 - w / 2; P.push([y, w, H]); o += box(n1(x), n1(y - H), n1(w), n1(H), i % 2 ? '#9fc0d6' : '#acccdf') + box(n1(x), n1(y - H), n1(w), n1(H * 0.3), '#ffd34d') + box(n1(x), n1(y - H * 0.7), n1(w), 2, '#7fa3bb'); y -= H; w *= 0.93; }
    const e = P[5], tY = y;
    const side = s => mt(`M${118 + s * 88} 196L${n1(118 + s * w / 2)} ${n1(tY)}h${s * 9}L${118 + s * 102} 196Z`, '#7f97a6') + `<path d="M${118 + s * 95} 192V138M${n1(118 + s * 79)} 138V92M${n1(118 + s * (w / 2 + 4))} ${n1(tY)}V38" stroke="#8a6449" stroke-width="4"/><path d="M${118 + s * 95} 138L${n1(118 + s * (w / 2 + 4))} 38" stroke="#6b4a33" stroke-width="8" stroke-linecap="round"/><path d="M${118 + s * 95 - 1} 137L${n1(118 + s * (w / 2 + 4)) - 1} 37" stroke="#b0835a" stroke-width="3" stroke-linecap="round"/>`;
    add('st-2014', '320 256', '2014ねんからは、りょうがわにてすりをつけ、すべりにくくすれば、しょうがっこうも18センチまでよくなった', `
    ${bg(256, '#e6ecdf')}${box(0, 0, 320, 8, '#bccab2')}<path d="M0 70H320M0 132H320" stroke="#d5dece" stroke-width="2"/>${box(n1(118 - w / 2 - 9), n1(tY - 60), n1(w + 18), 60, '#d3dfd9')}${box(0, 196, 320, 12, '#c6ad82')}
    ${o}${side(-1)}${side(1)}${back(92, n1(P[1][0] - 1), 1.9, { ...KID, arm: [[-13, -20], [8.6, -13.500]] })}${back(146, n1(P[3][0] - 1), 1.62, { ...BOY, arm: [[-8.6, -13.500], [13, -19]] })}
    ${dv(228, 170, 196, RED, 5)}<path d="M206 170h16" stroke="${RED}" stroke-width="1.500"/>${tg(275, 183, '18センチ', 228, 183, 13.5)}
    ${tg(258, 72, 'りょうがわ てすり', 186, 90, 12)}${tg(262, 128, 'すべりにくい', 184, 150, 12.5)}${tg(264, 26, '2014ねん から', null, null, 13.5)}
    ${band2(256, 208, 'しょうがっこうも 18センチまで', 'てすりと すべりにくさで あんぜんに', TEAL, 17)}`);
  }

  // ---------- ブロンデルの 1ぽ ----------
  {
    const S = 2.2, x = 46, y = 192, L = 64;
    add('st-blondel', '320 256', 'ブロンデルは、たいらにらくにあるく1ぽは2ピエ（24プス）、はしごをのぼる1ぽのたかさは1ピエ（12プス）とかいた', `
    ${bg(256, '#e2d6bd')}${box(0, 24, 320, 7, '#c4b594')}${[2, 74, 146].map(X => mt(`M${X + 10} 192V84Q${X + 10} 56 ${X + 34} 56T${X + 58} 84V192Z`, '#c2dbe2') + mt(`M${X + 10} 192V150H${X + 58}V192Z`, '#9cba8e')).join('')}<path d="M0 70H12M60 70H84M132 70H156M0 110H12M60 110H84M132 110H156M0 150H12M60 150H84M132 150H156" stroke="#cdbf9f" stroke-width="2"/>${box(214, 0, 106, 192, '#c9b795')}<path d="M214 40H320M214 80H320M214 120H320M214 160H320M250 0V40M290 40V80M236 80V120M296 120V160" stroke="#b7a581" stroke-width="2"/>${box(0, 192, 320, 16, '#b3a17c')}
    ${shadow(76, 194, 46, 4)}${kid(x + L / 2, y - 18.6 * S, S, { ...FR, legN: [[1, 0], [9, 7], [14.5, 16.3]], legF: [[-1, 0], [-6, 9], [-14.5, 16.3]], armN: [[0, -13], [-5, -8], [-6, -2]] })}
    ${dh(x - 2, x + L - 2, 203, BLU, 6)}
    ${mt('M252 192V20h6V192ZM290 192V20h6V192Z', '#8a5f3e')}${[0, 1, 2, 3, 4, 5].map(i => box(252, 172 - 32 * i, 44, 5, '#b9814a')).join('')}
    ${kid(246, 134 - 15, 1.75, { ...FR, top: '#8a5a48', coat: '#8a5a48', legN: [[1, 0], [10, -3], [13, 5.500]], legF: [[-1, 0], [5, 11], [13, 24]], armN: [[1, -13], [8, -13], [15, -18]] })}
    ${dv(306, 140, 172, RED, 5)}${tg(262, 200, '12プス', 306, 160, 13)}${tg(162, 178, '24プス', x + L - 12, 203, 13)}${tg(274, 14, 'はしご', null, null, 13)}${tg(64, 14, 'たいらに あるく', null, null, 12.5)}
    ${box(0, 214, 320, 42, PLUM)}${B(160, 232, 'たいらな 1ぽは 2ピエ（24プス）', WHITE, 14.5)}${B(160, 250, 'はしごの 1ぽは 1ピエ（12プス）', GOLD, 13.5)}`);
  }

  // ---------- めやすの しき ----------
  {
    const k = 1.9, h = 17 * k, w = 29 * k, s = st(46, 142, 4, w, h, STONE, { end: 320, base: 160, t: 6, r: 5 }), R = 17 * k, a = 40, b = n1(a + 2 * R), c = n1(b + w);
    add('st-formula', '320 254', 'だんのたかさ2つぶんとおくゆきをたすと、1ぽのはばになるのがよい、というめやす', `
    ${bg(254, '#d3e6ea')}${cloud(56, 30, 0.9)}<circle cx="18" cy="118" r="22" fill="#a2caa7"/>${box(0, 142, 46, 18, '#9cb68a')}${s.body}${shoe(s.X(1) + 6, s.Y(1), 0.72, '#c9634e', '#a84c39')}
    ${mt(`M${s.X(1)} ${s.Y(1)}h7v${n1(h)}h-7zM${s.X(2)} ${s.Y(2)}h7v${n1(h)}h-7z`, RED)}${mt(`M${s.X(2)} ${s.Y(2)}h${w}v7h-${w}z`, BLU)}
    ${tg(42, 66, 'たかさ', s.X(1) + 3, s.Y(1) + 14, 13, '#a84c39')}${tg(182, 24, 'たかさ', s.X(2) + 3, s.Y(2) + 14, 13, '#a84c39')}${tg(240, 104, 'おくゆき', s.X(2) + 40, s.Y(2) + 4, 13, '#2f5f87')}
    ${box(0, 158, 320, 96, '#c9b48e')}${box(0, 158, 320, 5, '#a8936c')}
    ${box(a, 170, n1(R), 14, RED)}${box(n1(a + R), 170, n1(R), 14, '#ec8a7c')}${box(b, 170, w, 14, BLU)}<path d="M${a} 184V228M${c} 184V228" stroke="${INK}" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${B(220, 183, '＝ 1ぽの はば', INK, 15).replace('middle', 'start').replace('x="220"', `x="${c + 10}"`)}
    ${shoe(a, 230, 0.7, '#5f9f7f', '#47805f', 0, 0)}${shoe(c, 230, 0.7, '#5f9f7f', '#47805f', 0, 0)}${dh(a, c, 240, INK, 4)}${B(122, 230, '1ぽ', INK, 17)}`);
  }

  // ---------- いまの めやす ----------
  {
    const X = v => 32 + (v - 55) * 17, s = st(150, 104, 3, 31, 17.5, STONE, { end: 320, base: 104, r: 4 });
    add('st-formula-today', '320 250', 'いまのめやす。ドイツは63センチ（または65センチ）、フランスのかいせつは58から64センチ', `
    ${bg(250, '#dfe8e4')}${box(0, 0, 320, 34, NAVY)}${B(160, 23, 'たかさ×2 ＋ おくゆき', WHITE, 17)}${s.body}${box(s.X(1), s.Y(1), 31, 4, BLU)}${shoe(s.X(2) + 8, s.Y(2), 0.42, '#c9634e', '#a84c39', 0, 0)}${dv(s.X(1) - 8, s.Y(1), s.Y(0), RED, 4)}${dv(s.X(2) - 8, s.Y(2), s.Y(1), RED, 4)}${stand([44, 104], 1.1, { ...GRN, armN: [[1, -13], [7, -12], [13, -14]] })}
    ${box(0, 104, 320, 146, '#d9bf93')}${box(0, 104, 320, 5, '#b99c6c')}
    ${shadow(160, 189, 150, 5)}<rect x="12" y="152" width="296" height="34" rx="4" fill="#ffd34d"/>${box(12, 180, 296, 6, '#d9a932')}<path d="${[...Array(16)].map((_, i) => `M${X(55 + i)} 152v${i % 5 ? 6 : 11}`).join('')}" stroke="${INK}" stroke-width="1.500"/>${[55, 60, 65, 70].map(v => B(X(v), 177, v, INK, 13)).join('')}
    <rect x="${X(58)}" y="140" width="102" height="12" fill="${BLU}"/>${tg(X(61), 124, 'フランス 58〜64', null, null, 13)}
    ${mt(`M${X(63)} 187l7 13h-14z`, RED)}${mt(`M${X(65)} 187l7 13h-14z`, '#e58f86')}<rect x="118" y="199" width="134" height="24" rx="12" fill="${WHITE}"/>${T(185, 216, 'ドイツ 63（65）', 14)}${B(282, 143, 'センチ', INK, 13)}
    ${T(160, 241, 'いまも つかわれて いる めやす', 12.5)}`);
  }

  // ---------- おおきな たてものと ふつうの いえ ----------
  {
    const s = st(58, 176, 7, 13.2, 6.1, { side: '#d9cfb8', riser: '#efe8d6', edge: '#a99b7c', lite: '#c9bc9c' }, { end: 176, t: 2.5, r: 2 }), p = st(226, 176, 8, 6.3, 9.7, WOOD, { end: 298, t: 2.5, r: 2 });
    add('st-formula-limit', '320 256', '1911ねんのブリタニカは、ブロンデルのしきはとてもおおきなたてものにはつかえるが、ふつうのすまいにはあてはまらないとかいた', `
    ${bg(256, '#cfe3ea')}${box(0, 176, 320, 34, '#a9b58c')}
    ${mt('M4 40L90 10L176 40Z', '#8f8a7c')}${mt('M22 38L90 15L158 38Z', '#b3ad9c')}${box(8, 40, 164, 136, '#efe3c8')}${box(4, 38, 172, 7, '#c4b594')}${[18, 52, 86, 120, 154].map(x => box(x - 4, 45, 9, 131, '#dccfae') + box(x - 4, 45, 3, 131, '#f8efda')).join('')}${[35, 69, 103].map(x => mt(`M${x - 8} 108V72Q${x} 60 ${x + 8} 72V108Z`, '#a9cbd6')).join('')}${mt('M129 126V72Q137 60 145 72V126Z', '#a9cbd6')}${s.body}${stand(s.foot(3), 0.72, { ...KID, top: '#7b4f66', skirt: '#7b4f66', hat: 'bun' })}${stand([30, 176], 0.72, { ...BOY, top: '#3f4552', hat: 'bowl', hc: '#33302d' })}
    ${box(268, 40, 14, 30, '#a5644c')}${mt('M192 88L254 44L316 88Z', '#a84c39')}${box(202, 88, 104, 88, '#e9c9a4')}${box(208, 92, 92, 84, '#f6e6cd')}${box(208, 98, 92, 5, '#c69a6c')}${box(276, 103, 24, 73, '#f6e6cd')}${p.body}${box(212, 112, 16, 18, '#a9cbd6')}${stand([217, 176], 0.72, { ...GRN, top: '#5b7a5c' })}
    ${ok(90, 27, 13)}${ng(254, 71, 13)}${tg(90, 194, 'とても おおきな たてもの', null, null, 11.8)}${tg(254, 194, 'ふつうの いえ', null, null, 12.5)}
    ${band2(256, 208, 'いつも あう わけでは ない', '1911ねんの ブリタニカの せつめい', BRN, 17)}`);
  }

  // ---------- にほんの すうじで けいさん ----------
  {
    const k = 2.35, R = [['しょうがっこう', 16, 26, '#d5e7ee', BLUEC], ['いえの いちばん きゅう', 23, 15, '#f3e2ce', WOOD], ['えきの めやす', 16, 30, '#dfe4df', STONE]];
    add('st-formula-japan', '320 262', 'にほんのすうじでけいさんすると、しょうがっこう58センチ、いえのいちばんきゅう61センチ、えきのめやす62センチ', `
    ${R.map(([n, h, w, g, c], i) => { const y = 34 + 66 * i, s = st(10, y + 58, 2, w, h, c, { t: 4, r: 3 }), X = 92, q1 = n1(h * k), W = w * k; return box(0, y, 320, 66, g) + box(0, y + 58, 320, 8, '#c6ad82') + s.body + shoe(i === 1 ? s.X(1) - 6 : s.X(1) + 3, s.Y(1), 0.3, '#c9634e', '#a84c39', 0, 0) + tg(164, y + 14, n, null, null, 12.5) + box(X, y + 28, q1, 22, RED) + box(n1(X + q1), y + 28, q1, 22, '#dd7466') + box(n1(X + 2 * q1), y + 28, n1(W), 22, BLU) + B(n1(X + q1 / 2), y + 44, h, WHITE) + B(n1(X + q1 * 1.5), y + 44, h, WHITE) + B(n1(X + 2 * q1 + W / 2), y + 44, w, WHITE) + B(279, y + 48, 2 * h + w, INK, 25); }).join('')}
    ${box(0, 0, 320, 34, NAVY)}${B(160, 23, 'たかさ ＋ たかさ ＋ おくゆき', WHITE, 16)}${box(0, 232, 320, 30, '#c9b48e')}${T(160, 252, 'すうじは センチ', 13)}`);
  }

  // ---------- きまりは さかいめ ----------
  {
    const k = 1.25, a = st(28, 188, 5, 15 * k, 23 * k, YELC, { end: 148, base: 188 }), b = st(172, 188, 5, 25 * k * 0.86, 18 * k, WOOD, { end: 320, base: 188 });
    add('st-limit-not-actual', '320 258', 'きまりのすうじは、これよりきゅうにしないというさかいめ。じっさいのかいだんはもっとゆるいこともある', `
    ${bg(258, '#dbe9e4')}${box(160, 0, 160, 210, '#f3e6d6')}${box(0, 188, 160, 22, '#a9b99a')}${box(160, 188, 160, 22, '#cfae80')}${win(180, 48, 38, 42)}
    ${a.body}<path d="M${28 - 5} ${n1(188 - 23 * k * 0 - 0)}L${n1(28 + 4 * 15 * k - 5)} ${n1(188 - 4 * 23 * k)}" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 6"/>
    ${b.body}${climb(b.foot(1, 0.35)[0], b.Y(1), 1.3, 27, 22.5, { ...KID, happy: true })}${box(158, 0, 4, 210, WHITE)}
    ${tg(80, 20, 'きまりの さかいめ', null, null, 13)}${tg(240, 20, 'じっさいは', null, null, 13)}${tg(240, 198, 'もっと ゆるい ことも', null, null, 12.5)}
    ${band2(258, 210, 'これより きゅうに しない', 'きまりは さかいめの すうじ', MOSS, 17)}`);
  }

  // ---------- よそうして くらべる ----------
  {
    const k = 1.75, a = st(12, 200, 3, 26 * k, 16 * k, STONE, { end: 160, base: 200 }), b = st(212, 200, 3, 15 * k, 23 * k, WOOD, { end: 320, base: 200 }), z = 0.52;
    add('st-look-rise', '320 256', 'みてみよう。がっこうやえきのかいだんといえのかいだんで、1だんのたかさをよそうしてからよこからくらべる。あしのおおきさとおくゆきもみる', `
    ${bg(256, '#d3e0e2')}${box(160, 0, 160, 210, '#f3e2ce')}<path d="M0 60H160M0 120H160M52 0V200M112 0V200" stroke="#c3d2d5" stroke-width="2"/>${lamp(296, 0, 12)}${box(0, 200, 160, 10, '#98a19c')}${box(160, 200, 160, 10, '#c19a68')}${a.body}${b.body}
    ${shoe(a.X(1) + 7, a.Y(1), z, '#c9634e', '#a84c39', 0, 0)}${shoe(b.X(1) - 8, b.Y(1), z, '#c9634e', '#a84c39', 0, 0)}${stand([a.X(2) + 40, a.Y(2)], 1.25, { ...KID, flip: -1, head: 14, armN: [[1, -13], [8, -10], [14, -7]] })}
    ${dv(a.X(2) - 0, a.Y(2) + 2, a.Y(1) - 1, RED, 6).replace('<path', `<path transform="translate(16 0)"`)}${B(a.X(2) + 32, a.Y(1) - 8, '？', '#a84c39', 18)}${dv(b.X(2) + 16, b.Y(2) + 2, b.Y(1) - 1, RED, 6)}${B(b.X(2) + 33, b.Y(1) - 14, '？', '#a84c39', 18)}${box(158, 0, 4, 210, WHITE)}
    ${tg(80, 20, 'がっこう・えき', null, null, 13.5)}${tg(224, 20, 'いえ', null, null, 14)}
    ${band2(256, 208, '1だんの たかさを よそうしよう', 'あしの おおきさと おくゆきも くらべる', TEAL, 16)}`);
  }
  // だんを きざんだ かくざい。(x, y) が ねもと
  const carve = (x, y, n, w, h, t = 16) => { let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `v${n1(-h)}h${n1(w)}`; const X = n1(x + n * w), Y = n1(y - n * h); return mt(`${d}l${t} ${n1(t * 0.2)}L${x + t + 4} ${y}Z`, '#a87a50') + mt([...Array(n)].map((_, i) => `M${n1(x + i * w)} ${n1(y - (i + 1) * h)}h${n1(w)}v3.500h${n1(-w)}z`).join(''), '#dcb98a') + `<path d="M${x + t - 2} ${y - 4}L${X + t - 5} ${Y + 8}" stroke="#8d6544" stroke-width="2.500"/>`; };
  // ななめの はしご（よこから すこし まえ）
  const lad = (x, y, X, Y, n, w, c = '#8a5f3e', r = '#c39a6a') => `<path d="M${x} ${y}L${X} ${Y}M${x + w} ${y}L${X + w} ${Y}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="${[...Array(n)].map((_, i) => { const u = (i + 0.7) / n; return `M${n1(x + (X - x) * u - 3)} ${n1(y + (Y - y) * u)}h${w + 6}`; }).join('')}" stroke="${r}" stroke-width="4" stroke-linecap="round"/>`;
  const YAY = { robe: '#e2d3ae', obi: '#a5644c', hair: '#33302d', hat: 'band' };
  const EDO = { robe: '#4f6f8c', obi: '#e9d9a8', hair: '#33302d', hat: 'mage' }, EDW = { robe: '#a5566a', obi: '#e5b844', hair: '#33302d', hat: 'bun' };
  const shoji = (x, y, w, h) => box(x, y, w, h, '#fbf3dc') + `<path d="M${x} ${y}h${w}v${h}h${-w}zM${x + w / 2} ${y}v${h}M${x} ${y + h / 3}h${w}M${x} ${y + h * 2 / 3}h${w}" stroke="#8a6449" stroke-width="2.500" fill="none"/>`;

  // ---------- やよい ----------
  add('st-h-yayoi', '320 258', 'やよいじだいには、はしごとともに、1ぽんのかくざいにだんをきざんだものをつかった', `
    ${bg(258, '#cfe5ec')}${cloud(30, 116, 0.6)}${mt('M0 150Q60 108 130 140T320 128V200H0Z', '#a3c4a0')}${box(0, 170, 320, 42, '#d8bf83')}${box(0, 170, 130, 9, '#c9b25e')}<path d="M6 178v-14M18 178v-16M30 178v-14M42 178v-16M54 178v-14M66 178v-15" stroke="#b59a3e" stroke-width="3" stroke-linecap="round"/>
    <path d="M146 106V196M206 106V196M266 106V196M300 106V188" stroke="#7d5a3c" stroke-width="8"/>${box(132, 104, 180, 8, '#8d6544')}${box(144, 62, 160, 42, '#b98f60')}<path d="M144 74H304M144 86H304" stroke="#a07848" stroke-width="2"/>${box(152, 68, 24, 36, '#4f3a2b')}${mt('M126 68L160 12H288L320 62V72Q220 60 126 72Z', '#c9a75c')}${mt('M126 68Q220 56 320 68V76Q220 64 126 76Z', '#a98842')}<path d="M168 18L148 62M192 16L182 60M220 16V58M248 16L260 60M274 16L298 62" stroke="#b5934c" stroke-width="2.500"/>${box(154, 9, 140, 6, '#8d6544')}
    ${shadow(90, 202, 30, 4)}${carve(80, 200, 6, 11, 16, 16)}${climb(107, 152, 1.15, 11, 16, { ...YAY, robe: undefined, top: '#e2d3ae', bottom: '#f3cfae', skirt: undefined, coat: '#e2d3ae' })}
    ${lad(240, 200, 254, 98, 6, 26)}${stand([214, 206], 1.15, { ...YAY, armN: [[1, -13], [9, -14], [18, -16]] })}
    ${tg(66, 22, 'やよい じだい', null, null, 14)}${tg(66, 78, 'きざんだ かくざい', 106, 178, 12)}${tg(288, 154, 'はしご', 262, 170, 12.5)}
    ${band2(258, 210, 'ぼうに だんを きざんで のぼった', 'はしごも つかって いた', MOSS, 16)}`);

  // ---------- えどの はしご ----------
  add('st-h-hashigo', '320 258', 'えどじだいのいえでは、こうばいのきゅうなはしごのようなかいだんがおおかった', `
    ${bg(258, '#dcc79e')}${box(0, 0, 320, 52, '#4f3a2b')}${box(0, 44, 196, 12, '#7d5a3c')}${box(266, 44, 54, 12, '#7d5a3c')}${box(196, 0, 70, 56, '#33261d')}${box(0, 56, 10, 142, '#6f4c33')}${box(304, 56, 16, 142, '#6f4c33')}${shoji(22, 78, 78, 116)}
    ${box(0, 194, 320, 18, '#b9b272')}${box(0, 194, 320, 4, '#8f8a4e')}<path d="M100 198L88 212M220 198L232 212" stroke="#6b6a3a" stroke-width="3"/>
    ${mt('M150 196L229 42H241L162 196Z', '#a87a50')}${[0, 1, 2, 3, 4, 5, 6].map(i => box(n1(150 + 10.2 * i), n1(176 - 20 * i), 30, 5, '#6f4c33') + box(n1(150 + 10.2 * i), n1(176 - 20 * i), 30, 2, '#d3a878')).join('')}${mt('M168 196L247 42H252L173 196Z', '#8d6544')}
    ${climb(172, 156, 1.35, 10.2, 20, { ...EDO, robe: undefined, top: '#4f6f8c', bottom: '#3f5a74', armN: [[1, -13], [7, -14], [13, -20]] })}${shadow(124, 200, 18, 3)}${stand([122, 200], 1.35, { ...EDW, head: -10, armN: [[1, -13], [6, -8], [9, -9]] })}
    <path d="M150 196L${n1(150 + 71.4)} 56" stroke="${RED}" stroke-width="3" stroke-dasharray="6 4"/>
    ${tg(255, 162, 'こうばいが きゅう', 208, 82, 12.5)}${tg(60, 24, 'えど じだい', null, null, 14)}
    ${band2(258, 210, 'はしごの ような かいだん', 'おうちの かいだんに おおかった', BRN, 17)}`);

  // ---------- ハルシュタット ----------
  {
    let y = 200, w = 92, o = ''; const P = [], cx = 146;
    for (let i = 0; i < 8; i++) { const H = 22 * 0.92 ** i, W = w * 0.95; P.push([y, w]); o += box(n1(cx - w / 2 + 3), n1(y - H + 6), n1(w - 6), n1(H - 6), '#3d352f') + mt(`M${n1(cx - w / 2)} ${n1(y - H + 3)}H${n1(cx + w / 2)}L${n1(cx + W / 2)} ${n1(y - H - 5)}H${n1(cx - W / 2)}Z`, i % 2 ? '#c99c66' : '#d3a870') + box(n1(cx - w / 2), n1(y - H + 3), n1(w), 5, '#8d6544'); y -= H; w = W; }
    const rail = s => mt(`M${cx + s * 46} 204L${n1(cx + s * w / 2)} ${n1(y - 6)}h${s * 6}L${cx + s * 58} 204Z`, '#a87a50');
    add('st-h-hallstatt', '320 264', 'ハルシュタットのしおのこうざんでみつかったきのかいだん。きはきげんぜん1108ねんにきられた。だんのはばは1.2メートル', `
    ${bg(264, '#5a4f49')}${mt('M0 0H320V214H0Z', '#7b6c66')}${mt('M58 214L70 90L104 34L150 20L200 40L232 96L246 214Z', '#3f3733')}${mt('M0 40L40 60L64 128L48 214H0Z', '#9a857c')}${mt('M320 30L270 58L250 120L262 214H320Z', '#8c7870')}${mt('M0 100L30 118L36 170L0 190ZM320 90L286 110L292 150L320 160Z', '#b39c92')}${mt('M14 72l7 -8l6 9l-7 7zM40 150l7 -9l7 10l-8 8zM296 72l7 -8l7 9l-8 7zM276 172l7 -8l7 9l-8 7zM12 206l7 -9l7 9z', '#f3e4dc')}
    <circle cx="190" cy="88" r="44" fill="#fbe08a" opacity=".2"/>${o}${rail(-1)}${rail(1)}
    ${back(132, n1(P[1][0] - 1), 2.5, { top: '#8f6f4a', bottom: '#6b5a4c', hair: '#6b4a35', arm: [[-9, -13.500], [15, -25]] })}
    ${at(132, n1(P[1][0] - 1), 0, 2.5, mt('M-6 -23H6L7.500 -10Q0 -7 -7.500 -10Z', '#c9a36c') + mt('M-6 -23H6L6.500 -20H-6.500Z', '#a87a50') + mt('M-9 -31Q-8 -44 3 -45Q9 -40 9 -31Q0 -28 -9 -31Z', '#8a5a48'))}
    <path d="M170 128L176 92" stroke="#c39a6a" stroke-width="4" stroke-linecap="round"/><path d="M176 94Q168 86 177 72Q186 86 176 94Z" fill="#f2a23c"/><path d="M176.500 93Q172 88 177 80Q181 88 176.500 93Z" fill="#fff0b0"/>
    ${dh(100, 192, 210, GOLD, 5)}
    ${tg(160, 18, 'しおの こうざんの なか', null, null, 13)}${tg(256, 200, 'はば 1.2メートル', 186, 210, 12)}${tg(56, 66, 'しお', 47, 150, 12.5)}
    ${band2(264, 217, 'まえ 1108ねんに きった き', 'ヨーロッパで いちばん ふるい かいだん', '#46355a', 17)}`);
  }

  // ---------- はこかいだん ----------
  {
    const x = 104, y = 196, w = 34, h = 29, C = ['#a5714a', '#b57f55'], knob = (X, Y) => `<path d="M${X - 4} ${Y}q4 5 8 0" stroke="#33302d" stroke-width="2" fill="none"/>`, dr = (i, j, n = 1, m = 1) => { const X = x + i * w + 3, Y = y - (j + 1) * h + 5, W = n * w - 6, H = m * h - 7; return [X, Y, W, H]; };
    const D = [[0, 0], [1, 0], [1, 1], [2, 2], [3, 3], [4, 4], [2, 0, 1, 1], [4, 3]].map(a => { const [X, Y, W, H] = dr(...a); return box(X, Y, W, H, C[1]) + box(X, Y, W, 2.5, '#cd9a6d') + knob(X + W / 2, Y + H / 2); }).join('');
    const [cx, cy] = [x + 3 * w + 3, y - 2 * h + 4 - h + 1];
    const doors = box(cx, cy, 2 * w - 6, 3 * h - 8, '#d9b283') + `<path d="M${cx + w - 3} ${cy}v${3 * h - 8}" stroke="#7d5236" stroke-width="3"/><path d="M${[0, 1].map(s => [1, 2, 3].map(j => `${cx + 7 * j + s * (w - 1)} ${cy + 3}v${3 * h - 14}`).join('M')).join('M')}" stroke="#a5714a" stroke-width="1.800"/>`;
    let d = `M${x} ${y}`; for (let i = 0; i < 5; i++) d += `v${-h}h${w}`;
    add('st-h-hakokaidan', '320 264', 'はこかいだんは、はこをかさねたようなかいだんで、だんのしたがとだなやひきだしになっている。うごかせるものがおおかった', `
    ${bg(264, '#e3d2ab')}${box(0, 0, 320, 46, '#4f3a2b')}${box(0, 34, 196, 12, '#6f4c33')}${box(278, 34, 42, 12, '#6f4c33')}${box(0, 46, 9, 150, '#6f4c33')}${shoji(18, 88, 56, 104)}${box(0, 192, 320, 24, '#b9b272')}${box(0, 192, 320, 4, '#8f8a4e')}
    ${shadow(190, 198, 92, 5)}${mt(`${d}V${y}Z`, '#8a5a3a')}${mt([0, 1, 2, 3, 4].map(i => `M${x + i * w - 2} ${y - (i + 1) * h}h${w + 2}v4h${-w - 2}z`).join(''), '#d9a877')}${D}${doors}
    ${box(x + 2 * w + 3, y - 2 * h + 5, w - 6, h - 7, '#4a2f1f')}${mt(`M${x + 2 * w + 3} ${y - 2 * h + 14}h${w - 6}l-6 12h${-w + 6}z`, '#f3e0bd')}${box(x + 2 * w - 3, y - 2 * h + 26, w - 6, 13, '#c58f62')}${knob(x + 2.5 * w - 6, y - 2 * h + 31)}<path d="M${x + 2 * w + 6} ${y - 2 * h + 21}h16" stroke="#6a98bd" stroke-width="4"/>
    ${stand([92, 206], 1.5, { ...EDW, armN: [[1, -13], [8, -10], [15, -9]] })}${stand([x + 3.4 * w, y - 4 * h], 0.98, { ...EDO, hat: 'mage' })}
    ${tg(62, 22, 'はこかいだん', null, null, 14.5)}${tg(142, 72, 'ひきだし', x + 2.8 * w, y - 2.45 * h, 12.5)}${tg(288, 208, 'とだな', x + 4.8 * w, y - h * 0.9, 12.5)}
    ${band2(264, 217, 'だんの したに しまえる', 'うごかせる ものが おおかった', NAVY, 17)}`);
  }

  // ---------- ブロンデルさん ----------
  add('st-h-blondel', '320 264', 'フランスのけんちくかブロンデルは、ひとがらくにあるく1ぽのながさからかいだんをかんがえた', `
    ${bg(264, '#c5cfc0')}${box(0, 0, 320, 10, '#a08a5c')}<path d="M8 20H312V180H8Z" stroke="#aebba9" stroke-width="3" fill="none"/>${box(0, 196, 320, 22, '#a87f58')}<path d="M0 196H320M60 196L46 218M140 196L134 218M220 196L226 218" stroke="#8d6544" stroke-width="2"/>
    <circle cx="98" cy="102" r="5" fill="${WHITE}"/><circle cx="112" cy="92" r="3.500" fill="${WHITE}"/>
    <rect x="124" y="20" width="184" height="82" rx="26" fill="${WHITE}"/>${kid(154, 58, 0.95, { ...FR, legN: [[1, 0], [8, 8], [13, 16.500]], legF: [[-1, 0], [-5, 9], [-13, 16.500]], armN: [[0, -13], [-4, -8], [-5, -2]] })}${dh(142, 167, 84, BLU, 4)}${B(154, 98, '1ぽ', INK, 12)}${mt('M184 58h10v-7l13 11l-13 11v-7h-10z', ORG)}${st(216, 90, 4, 18, 11, STONE, { end: 294, t: 3, r: 3 }).body}
    ${box(92, 150, 218, 9, '#8a5a38')}${box(92, 150, 218, 3, '#b57f55')}${mt('M104 159h11l-3 41h-5zM288 159h11l-3 41h-5z', '#6f4c33')}
    ${box(28, 160, 6, 40, '#6f4c33')}${box(28, 172, 50, 7, '#a84c39')}${box(28, 122, 6, 50, '#a84c39')}
    ${kid(56, 168, 1.7, { ...FR, hat: '', hair: '#8a7a69', long: true, ex: '<path d="M-7 -22Q-13 -17 -9 -11T-6 -5" stroke="#8a7a69" stroke-width="7" stroke-linecap="round" fill="none"/>' + mt('M3 -17h5l1 7l-4 -1z', WHITE), legN: [[1, 0], [13, 1], [14, 16.500]], legF: [[0, 0], [10, 2], [10, 16.500]], armN: [[0, -13], [8, -8], [24, -11.500]] })}
    <path d="M96 147Q100 134 108 128" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M95 149l2 -5" stroke="${INK}" stroke-width="1.500"/>
    ${mt('M94 151L104 144H140L136 151Z', '#f7ecd0')}${at(222, 130, 0, 1, mt('M-72 -21H72V22H-72Z', '#7a3a30') + mt('M-72 -21H-62V22H-72Z', '#5a2a24') + `<path d="M-57 -16H67V17H-57Z" stroke="${CH}" stroke-width="1.500" fill="none"/>` + B(5, 6, 'けんちく きょうてい', GOLD, 12))}
    ${tg(62, 62, 'ブロンデルさん', null, null, 13)}${tg(206, 184, '1675〜1683ねんの ほん', 206, 146, 12.5)}
    ${band2(264, 216, 'らくに あるく 1ぽの ながさから', 'かいだんを かんがえた', PLUM, 16)}`);

  // ---------- ばくまつから めいじ ----------
  {
    const n = 8, w = 15.5, h = 9, x = 38, y = 186, dx = -20, dy = -11; let o = '';
    for (let i = n - 1; i >= 0; i--) { const X = x + i * w, Y = y - (i + 1) * h, W = i === n - 1 ? 22 : w; o += mt(`M${n1(X)} ${n1(Y)}h${W}l${dx} ${dy}h${-W}z`, '#e6c79c') + mt(`M${n1(X)} ${n1(Y)}v${h}l${dx} ${dy}v${-h}z`, '#c39a6a'); }
    const s = st(x, y, n, w, h, WOOD, { end: x + n * w + 6, t: 3, r: 0 });
    const HAK = (c, o = {}) => ({ robe: c, hair: '#33302d', ...o });
    add('st-h-meiji', '320 264', 'ばくまつからめいじにかけて、2かいにきゃくをとおすざしきをもついえがひろまり、ゆるくてひろいかいだんができた', `
    ${bg(264, '#cfe3ea')}${mt('M4 44L44 8H276L316 44Z', '#6f7f88')}<path d="M44 12L18 42M76 10L58 42M108 10L98 42M140 10L138 42M172 10L176 42M204 10L214 42M236 10L254 42M268 10L292 42" stroke="#8d9ca4" stroke-width="2.500"/>${box(18, 44, 284, 150, '#f0e0bd')}${box(18, 44, 6, 150, '#7d5a3c')}${box(296, 44, 6, 150, '#7d5a3c')}
    ${box(166, 114, 130, 7, '#8f8a4e')}${box(166, 121, 130, 5, '#7d5a3c')}${box(166, 44, 5, 150, '#8d6544')}${shoji(222, 58, 42, 54)}${box(274, 56, 16, 40, '#fffdf8')}${box(276, 60, 12, 30, '#a9c4b4')}${mt('M278 86L282 72L287 86Z', '#5d6c75')}
    ${sitAt(194, 114, 0.95, HAK('#5d6470', { hat: 'mous', hc: '#33302d', armN: [[1, -13], [6, -8], [11, -8]] }))}${sitAt(256, 114, 0.95, HAK('#7b4f66', { flip: -1, hat: 'bun', armN: [[1, -13], [6, -8], [11, -8]] }))}${box(212, 106, 24, 4, '#7a3a30')}${box(216, 100, 6, 6, '#4f7fa8')}${box(227, 100, 6, 6, '#4f7fa8')}
    ${box(18, 186, 284, 10, '#a87f58')}${box(0, 194, 320, 24, '#b9a57c')}${o}${s.body}
    ${climb(x + 2.4 * w - 5, y - 3 * h - 3, 1.05, w, h, HAK('#4f6f8c', { robe: undefined, top: '#4f6f8c', coat: '#4f6f8c', bottom: '#6b6470', hat: 'bowl', hc: '#33302d' }))}${stand([n1(x + 5.3 * w - 4), y - 6 * h - 3], 1.0, HAK('#a5566a', { hat: 'bun' }))}
    ${shoji(188, 136, 46, 50)}${shoji(244, 136, 44, 50)}
    ${tg(222, 30, 'きゃくま', 210, 58, 12.5)}${tg(118, 203, 'ゆるくて ひろい', 120, 170, 13)}
    ${band2(264, 216, 'おきゃくさんを 2かいへ', 'ばくまつから めいじの ころ', BRN, 17)}`);
  }
  // ---------- 1934ねん ----------
  add('st-h-1934', '320 258', '1934ねんのもんぶしょうのきまりに、しょうがっこうのこどものかいだんは16センチいかとあった。わけはわかっていない', `
    ${bg(258, '#d9c49b')}<path d="M0 40H320M0 80H320M0 120H320M0 160H320" stroke="#c9b083" stroke-width="2"/>${box(0, 200, 320, 12, '#8a6449')}
    ${mt('M172 200V120H320V200Z', '#a87a50')}${box(172, 120, 8, 80, '#c39a6a')}${box(166, 116, 154, 10, '#6f4c33')}${box(166, 116, 154, 4, '#8d6544')}<path d="M200 146H320M190 172H300" stroke="#976b45" stroke-width="2"/>
    ${shoe(200, 116, 1.45, '#4a4f5c', '#363a45', 0, '#5a5f70')}
    <rect x="138" y="116" width="26" height="84" rx="2" fill="#ffd34d"/>${box(138, 116, 5, 84, '#d9a932')}<path d="${[...Array(17)].map((_, i) => `M164 ${200 - i * 5.25}h${i % 5 ? -6 : -11}`).join('')}" stroke="${INK}" stroke-width="1.300"/>
    ${at(66, 82, -2, 1, mt('M-49 -58H54V66H-49Z', '#6b4a33').replace('/>', ' opacity=".3"/>') + mt('M-52 -62H50V62H-52Z', '#f7ecd0') + mt('M-52 -62H50V-34H-52Z', PT) + B(-1, -42, '1934ねん', WHITE, 17) + B(-1, -12, 'もんぶしょう', INK, 14) + '<path d="M-42 0H40M-42 48H18" stroke="#d9c698" stroke-width="2.500"/>' + B(-1, 28, '16センチ いか', '#a84c39', 13.5))}
    ${tg(98, 176, '16センチ', 151, 158, 13)}${q(152, 46, 19)}${q(178, 84, 11)}
    ${band2(258, 210, 'しょうがっこうの こども よう', 'なぜ 16？ わけは わからない', PLUM, 17)}`);

  // ---------- 1950ねん ----------
  {
    const k = 1.25, a = st(142, 190, 3, 26 * k, 16 * k, BLUEC, { end: 240 }), b = st(262, 190, 3, 15 * k, 23 * k, YELC, { end: 318.3 });
    const m = s => dv(s.X(1) - 7, s.Y(1), s.Y(0), RED, 4) + dh(s.X(1), s.X(2), n1(s.Y(1) - 7), BLU, 4);
    add('st-h-1950', '320 258', '1950ねんのたてもののきまりで、かいだんのたかさのうえとおくゆきのしたが、つかいみちごとにきまった', `
    ${bg(258, '#cfe5ec')}${cloud(286, 26, 0.7)}<path d="M136 190V52L228 14L320 52M174 36V190M228 14V190M282 36V190M136 52H320M136 116H320" stroke="#dbbd8c" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M136 116L174 52M320 116L282 52" stroke="#c9a56f" stroke-width="5"/>${box(0, 190, 320, 20, '#c2ab7c')}${box(0, 190, 320, 4, '#a48d5f')}
    ${a.body}${b.body}${m(a)}${m(b)}
    ${box(20, 120, 6, 74, '#7d5a3c')}${box(104, 120, 6, 74, '#7d5a3c')}<rect x="8" y="16" width="114" height="108" rx="4" fill="#8f6748"/>${box(14, 22, 102, 96, '#f7ecd0')}${box(14, 22, 102, 28, '#5b7a5c')}${B(65, 42, '1950ねん', WHITE, 17)}${B(65, 74, 'たてものの', INK, 15)}${B(65, 97, 'きまり', INK, 17)}<path d="M26 108H104" stroke="#d9c698" stroke-width="3"/>
    ${shadow(62, 202, 18, 3)}${stand([60, 201], 1.2, { top: '#e6dcc4', bottom: '#4a5a70', hair: '#33302d', head: -14, armN: [[1, -13], [8, -15], [14, -22]], ex: mt('M-8 -29Q-2 -33 9 -27L8 -31Q0 -38 -8 -33Z', '#fffdf8') })}
    ${tg(184, 82, 'がっこう', null, null, 13)}${tg(286, 66, 'いえ', null, null, 13)}
    ${band2(258, 210, 'つかいみちごとに きまった', 'たかさと おくゆきの さかい', MOSS, 17)}`);
  }

  // ---------- 2000ねん ----------
  {
    const P = (x, c) => st(x, 188, 5, 22, 19.5, c, { end: x + 132, t: 4, r: 3 }), a = P(24, OLD), b = P(186, WOOD);
    const old = { top: '#8f7ab0', bottom: '#6b5a4c', hair: '#c9c4ba' };
    add('st-h-2000', '320 262', '2000ねんのかいせいで、かいだんにはすくなくともかたがわにてすりをつけることになり、いえのかいだんにもてすりがひつようになった', `
    ${bg(262, '#d9cbb0')}${box(160, 0, 160, 214, '#e9efe6')}<path d="M0 56H158M0 104H158M0 152H158" stroke="#cbbb9b" stroke-width="2"/>${win(270, 36, 34, 34)}${box(0, 188, 160, 26, '#a98a63')}${box(160, 188, 160, 26, '#cfae80')}
    ${a.body}${b.body}${climb(a.foot(1, 0.35)[0], a.Y(1), 1.35, 22, 19.5, { ...old, armN: [[1, -13], [8, -15], [14, -20]] })}
    ${climb(b.foot(1, 0.35)[0], b.Y(1), 1.35, 22, 19.5, { ...old, happy: true, armN: [[1, -13], [7, -9], [13, -9]] })}
    <path d="M196 169V134M${b.X(4) + 12} 90V59" stroke="#a97b55" stroke-width="4"/><path d="M190 139L${b.X(4) + 6} 61H316" stroke="#6b4a33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M190 137.500L${b.X(4) + 6} 59.500H316" stroke="#b0835a" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${box(158, 0, 4, 214, WHITE)}
    ${tg(80, 20, '2000ねん まえ', null, null, 13)}${tg(240, 20, '2000ねん から', null, null, 13)}${tg(34, 58, 'かべ', 30, 112, 13)}${tg(290, 140, 'てすり', 274, 67, 13)}
    ${T(80, 206, 'かべが あれば なしでも', 12)}${T(240, 206, 'かたがわに てすり', 12.5)}
    ${band2(262, 214, 'いえの かいだんにも てすり', 'すくなくとも かたがわに つける', TEAL, 17)}`);
  }

  // うえから みた らせんかいだん。d=1 は のぼると みぎまわり、-1 は ひだりまわり。したから はじまり、あかるいほど たかい
  const mix = (a, b, t) => '#' + [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t).toString(16).padStart(2, '0')).join('');
  const pt = (cx, cy, r, a) => { const t = a * Math.PI / 180; return [n1(cx + r * Math.cos(t)), n1(cy + r * Math.sin(t))]; };
  const spi = (cx, cy, r, d, n = 14, A = [128, 118, 100], Z = [240, 230, 206]) => { const g = 360 / n, w = r * 0.17; return `<circle cx="${cx}" cy="${cy}" r="${n1(r + w)}" fill="#8d877b"/><circle cx="${cx - w * 0.2}" cy="${cy - w * 0.2}" r="${n1(r + w * 0.72)}" fill="#aaa497"/>` + [...Array(n)].map((_, i) => { const a = 90 + d * i * g, b = a + d * g, p = pt(cx, cy, r, a), e = pt(cx, cy, r, b); return `<path d="M${cx} ${cy}L${p}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${e}Z" fill="${mix(A, Z, i / (n - 1))}"/><path d="M${cx} ${cy}L${p}" stroke="#6f685a" stroke-width="${n1(Math.max(1, r / 45))}"/>`; }).join('') + `<circle cx="${cx}" cy="${cy}" r="${n1(r * 0.17)}" fill="#8d877b"/><circle cx="${n1(cx - r * 0.02)}" cy="${n1(cy - r * 0.02)}" r="${n1(r * 0.12)}" fill="#c9c3b4"/>`; };
  const spa = (cx, cy, R, d, a0 = 20, a1 = 290, c = ORG, w = 5) => { const p = pt(cx, cy, R, 90 + d * a0), e = pt(cx, cy, R, 90 + d * a1); return `<path d="M${p}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} ${d > 0 ? 1 : 0} ${e}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${e}) rotate(${n1(90 + d * a1 + (d > 0 ? 90 : -90))})" d="M${n1(w * 2)} 0L${-w * 0.6} ${-w * 1.6}V${w * 1.6}Z" fill="${c}"/>`; };
  const castle = (x, y, s) => at(x, y, 0, s, mt('M-34 0V-40H34V0Z', '#b3ad9f') + mt('M-34 -40v-8h9v5h8v-5h9v5h9v-5h9v5h8v-5h9v5h7v3z', '#b3ad9f') + mt('M14 0V-66H36V0Z', '#9d978a') + mt('M12 -64v-10h6v4h5v-4h5v4h5v-4h5v10z', '#9d978a') + mt('M-38 0V-56H-20V0Z', '#c4beb0') + mt('M-41 -55L-29 -74L-17 -55Z', '#7d5a62') + mt('M-9 0V-14Q0 -26 9 -14V0Z', '#5a4a3e') + mt('M23 -50h4v9h-4zM23 -30h4v9h-4zM-31 -42h4v9h-4z', '#5a5348'));

  // ---------- いいつたえと しじつの ひょう ----------
  {
    const row = (i, n, L, l, R, r) => { const y = 34 + 68 * i; return `<rect x="50" y="${y + 4}" width="130" height="60" rx="8" fill="#e6d9bd"/><rect x="186" y="${y + 4}" width="130" height="60" rx="8" fill="#cbe0d0"/>` + B(25, y + 39, n, '#6b4a33', 14) + L(y + 34) + R(y + 34) + [[144, l], [278, r]].map(([x, t]) => t.map((v, j) => T(x, n1(y + 39 + (j - (t.length - 1) / 2) * 17), v, 12.5)).join('')).join(''); };
    add('st-h-myth-table', '320 242', 'いいつたえとしじつ。いいつたえはちゅうせいのしろのはなし、みんなとけいまわり、けんのため。しじつはせつがでたのは1902ねん、3わりははんとけいまわり、たてもののつくりできめた', `
    ${bg(242, '#d3bf97')}${box(0, 0, 320, 34, NAVY)}${B(115, 23, 'いいつたえ', GOLD, 16)}${B(251, 23, 'しじつ', '#b9e3c6', 16)}
    ${row(0, 'いつ', y => castle(82, y + 24, 0.62), ['ちゅうせい'], y => at(212, y, -5, 1, mt('M-19 -23H19V24H-19Z', '#8d6b4a') + mt('M-17 -24H20V22H-17Z', '#fbf3dc') + '<path d="M-11 -4H14M-11 3H14M-11 10H14M-11 16H4" stroke="#c9b88f" stroke-width="2.500"/>' + B(1, -11, '1902', '#a84c39', 12)), ['1902ねんの', 'せつ'])}
    ${row(1, 'むき', y => spi(82, y, 20, 1, 10) + spa(82, y, 13, 1, 20, 270, '#c9634e', 3.5), ['みんな', 'みぎまわり'], y => spi(213, y, 20, -1, 10) + spa(213, y, 13, -1, 20, 270, BLU, 3.5), ['3わりは', 'ひだり'])}
    ${row(2, 'なぜ', y => at(82, y, 40, 1, mt('M-3 -26L0 -31L3 -26V10H-3Z', '#a9b8be') + mt('M0 -31L3 -26V10H0Z', '#7f929b') + box(-10, 9, 20, 4, CH) + box(-2.5, 13, 5, 11, '#7d5a3c') + `<circle cy="26" r="3.500" fill="${CH}"/>`), ['けんの', 'ため'], y => mt(`M194 ${y + 23}V${y - 16}h38v${39}h-9v-20q-10 -13 -20 0v20z`, '#b3ad9f') + `<path transform="translate(-5 0)" d="M199 ${y - 6}h38M199 ${y + 4}h9M228 ${y + 4}h9M199 ${y + 14}h9M228 ${y + 14}h9M212 ${y - 16}v10M225 ${y - 16}v10" stroke="#8d877b" stroke-width="1.500"/>`, ['たてものの', 'つくり'])}`);
  }

  // ---------- いいつたえ ----------
  {
    const cx = 122, cy = 110, r = 88, tv = (a, rot, c, h, sw) => { const [x, y] = pt(cx, cy, r * 0.63, a); return at(x, y, rot, 1.05, `<ellipse cx="2" cy="4" rx="21" ry="12" fill="#2a2924" opacity=".2"/>` + (sw ? `<path d="M17 -2L22 -14" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` + mt('M20 -19L21.500 -49L24 -53L26 -49L26 -19Z', '#dfe6e8') + box(16, -20, 14, 3.5, CH) + `<circle cx="22.500" cy="-15" r="3.600" fill="${SK}"/><path d="M-16 -1L-15 -10" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M16 -1L15 -11M-16 -1L-15 -11" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="15" cy="-13" r="3.400" fill="${SK}"/><circle cx="-15" cy="-13" r="3.400" fill="${SK}"/>`) + `<ellipse rx="20" ry="10.500" fill="${c}"/><circle cy="-1" r="11" fill="${h}"/><path d="M0 -12V9" stroke="#fff" opacity=".35" stroke-width="2.500"/><path d="M-3 -11h6l-3 -5z" fill="${SK}"/>`); };
    add('st-h-myth', '320 264', 'いいつたえ。のぼるととけいまわりになるらせんかいだんは、うえでまもるみぎききのへいたいがけんをふりやすい、というはなし', `
    ${bg(264, '#9fb487')}<path d="M0 40l20 -8M280 200l24 -6M250 60l18 5M14 190l16 5" stroke="#8aa173" stroke-width="4" stroke-linecap="round"/>${mt('M210 74H320V148H200Z', '#aaa497')}${box(210, 74, 110, 8, '#8d877b')}${box(206, 140, 114, 8, '#8d877b')}<path d="M236 82V140M272 82V140M306 82V140M210 110H320" stroke="#9a9487" stroke-width="2"/>
    ${spi(cx, cy, r, 1)}${spa(cx, cy, 30, 1, 25, 300, ORG, 5.5)}${tv(180, 0, '#7d5a62', '#a5a9ab', 0)}${tv(335, -25, '#3f6d9a', '#c9d2d6', 1)}
    ${tg(262, 26, 'いいつたえ', null, null, 15)}${tg(266, 62, 'まもる ひと', 178, 84, 12.5)}${tg(266, 178, 'うえから みた', null, null, 12.5)}${tg(56, 198, 'のぼる ひと', 64, 122, 12.5)}
    ${band2(264, 216, 'みぎてで けんを ふりやすい？', 'のぼると みぎまわりの かいだん', PLUM, 16)}`);
  }

  // ---------- クックさん ----------
  add('st-h-cook', '320 262', 'このせつのでどころは、1902ねんにイギリスのびじゅつひょうろんかでフェンシングずきのセオドア・クックがかいたずいひつ', `
    ${bg(262, '#cfe3e4')}${cloud(36, 58, 0.6)}${mt('M0 150Q50 116 122 146V214H0Z', '#9cb98c')}${mt('M0 176Q60 158 122 176V214H0Z', '#86a878')}${castle(54, 158, 1.05)}
    ${mt('M122 0H320V214H122Z', '#6f8a7c')}${box(122, 182, 198, 32, '#8a5a38')}${box(122, 178, 198, 6, '#5a4334')}${box(122, 0, 8, 214, '#5a4334')}<path d="M160 0V178M200 0V178M240 0V178M280 0V178" stroke="#7b9688" stroke-width="3"/>
    <path d="M170 46L262 82M170 82L262 46" stroke="#dfe6e8" stroke-width="3" stroke-linecap="round"/><path d="M170 46l-12 -5M170 82l-12 5" stroke="#4a3d36" stroke-width="5" stroke-linecap="round"/><circle cx="172" cy="47" r="5.500" fill="${CH}"/><circle cx="172" cy="81" r="5.500" fill="${CH}"/>
    ${box(224, 146, 90, 7, '#b57f55')}${box(230, 153, 7, 40, '#7a5236')}${box(302, 153, 7, 40, '#7a5236')}${box(180, 162, 38, 7, '#a84c39')}${box(178, 122, 6, 72, '#7a3a30')}${box(212, 168, 5, 26, '#7a3a30')}
    ${kid(196, 160, 1.45, { top: '#4a4f66', bottom: '#5d6470', hair: '#6b4a35', hat: 'mous', hc: '#6b4a35', ex: mt('M3 -17.500h3.500l-1 6z', WHITE), legN: [[1, 0], [13, 1], [14, 20]], legF: [[0, 0], [10, 2], [10, 20]], armN: [[0, -13], [9, -9], [22, -11.500]] })}
    ${mt('M226 147L234 140H268L264 147Z', '#fbf3dc')}<path d="M228 142L236 126" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${mt('M284 146q-9 -12 4 -19q15 -2 15 10q0 9 -9 9z', '#efc9a8')}<path d="M289 144q-6 -9 3 -13q9 0 7 8q-4 5 -7 -2" stroke="#b98a66" stroke-width="2" fill="none"/>
    ${tg(62, 20, 'ちゅうせいの しろ', null, null, 11.8)}${tg(222, 20, '1902ねん イギリス', null, null, 13)}${mt('M28 192H130V184L148 199L130 214V206H28Z', ORG)}${B(78, 204, 'なんびゃくねん', INK, 12.5)}${tg(268, 106, 'クックさん', 205, 114, 12.5)}
    ${band2(262, 214, 'クックさんの ずいひつが でどころ', 'フェンシングが すきな ひと', BRN, 16)}`);

  // ---------- ひだりまわりも ある ----------
  {
    const tw = (x, c, d) => mt(`M${x - 8} 214V190H${x + 8}V214Z`, c) + mt(`M${x - 10} 191v-8h5v3h3v-3h4v3h3v-3h5v8z`, c) + mt(`M${x + 3} 190h5v24h-5z`, '#2a2924').replace('/>', ' opacity=".14"/>') + mt(`M${x - 2} 214v-7q2 -4 4 0v7z`, '#4a3d36');
    add('st-h-ccw', '320 268', 'のこっているらせんかいだんのおよそ3わりははんとけいまわり。むきはたてもののつくりできめたとされる', `
    ${bg(268, '#a9bf92')}${box(160, 0, 160, 178, '#bccaa0')}<path d="M12 40l10 -4M140 160l10 -4M300 34l8 4M178 160l10 4" stroke="#8fa87b" stroke-width="4" stroke-linecap="round"/>
    ${spi(80, 96, 48, 1, 12)}${spa(80, 96, 31, 1, 15, 285, '#c9553f', 6)}${spi(240, 96, 48, -1, 12)}${spa(240, 96, 31, -1, 15, 285, BLU, 6)}
    ${tg(80, 20, 'みぎまわり', null, null, 14)}${tg(240, 20, 'ひだりまわり', null, null, 14)}${tg(160, 145, 'うえから みた', null, null, 11.8)}
    ${box(0, 160, 320, 60, '#e2d3ae')}${B(112, 176, 'やく 7わり', '#a84c39', 14.5)}${B(262, 176, 'やく 3わり', '#2f5f87', 14.5)}
    ${[...Array(10)].map((_, i) => tw(22 + i * 30 + (i > 6 ? 6 : 0), i < 7 ? '#d0705c' : '#5f91bd')).join('')}
    ${band2(268, 220, 'ひだりまわりも たくさん ある', 'むきは たてものの つくりで きめた', NAVY, 17)}`);
  }

  // ---------- むかしと いま ----------
  {
    const k = 1.35, a = st(52, 196, 5, 15.5 * k, 23.5 * k, OLD, { end: 158, t: 4, r: 0 }), b = st(196, 196, 5, 21 * k, 19.5 * k, { side: '#efdcc0', riser: '#fffdf8', edge: '#b98a5c', lite: '#d9ad78' }, { end: 320, t: 4, r: 3 });
    const D = []; for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) { const X = a.X(i) + 2.5, W = 15.5 * k - 5, Y = a.Y(j) + 6; D.push(box(n1(X), n1(Y), n1(W), 23, '#c39a6a') + `<path d="M${n1(X + W / 2 - 3)} ${n1(Y + 12)}h6" stroke="#4a3325" stroke-width="2.500" stroke-linecap="round"/>`); }
    add('st-look-history', '320 262', 'みてみよう。ふるいいえやおしろのかいだんと、いまのいえのかいだんで、どっちがきゅうか、だんのしたにひきだしがないかをみる', `
    ${bg(262, '#dcc79e')}${box(160, 0, 160, 214, '#e3ebe8')}${box(0, 0, 158, 8, '#6f4c33')}${box(0, 8, 8, 190, '#6f4c33')}${win(178, 46, 38, 40)}${box(0, 196, 160, 18, '#b9b272')}${box(160, 196, 160, 18, '#cfae80')}
    ${a.body}${D.join('')}${b.body}<path d="M204 170V126M${b.X(3) + 10} 91V52" stroke="#a97b55" stroke-width="4"/><path d="M196 134L${b.X(3) + 14} 46H320" stroke="#8a6449" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${stand([28, 206], 1.4, { ...BOY, head: -8 })}${stand([177, 208], 1.25, { ...KID, head: -8, armN: [[1, -13], [4, -8], [5, -2]] })}${box(158, 0, 4, 214, WHITE)}
    ${tg(56, 24, 'ふるい いえ', null, null, 13.5)}${tg(238, 24, 'いまの いえ', null, null, 13.5)}${tg(50, 72, 'ひきだしは？', a.X(3) + 10, a.Y(2) + 17, 12)}${q(160, 116, 15)}
    ${band2(262, 214, 'どっちが きゅうかな？', 'だんの したに ひきだしは あるかな', TEAL, 18)}`);
  }

  // ---------- 「かいだん」と いう ことば ----------
  {
    const bk = (x, y, c, w = 78) => box(x, y, w, 13, '#f3e6c4') + box(x, y, w, 3, c) + box(x, y + 10, w, 3, c) + box(x, y, 7, 13, c) + `<path d="M${x + 12} ${y + 6}h${w - 14}" stroke="#d3bf93" stroke-width="1.500"/>`;
    add('st-w-kaidan', '320 262', 'かいだんということばは、ちゅうごくのふるいほんにはみられず、えどじだいのこうきににほんでつくられたことばらしい', `
    ${bg(262, '#e6c9b0')}${box(140, 0, 180, 214, '#e8dab4')}${box(0, 178, 140, 36, '#9c6a4a')}${box(0, 178, 140, 5, '#7a4d34')}${box(140, 188, 180, 26, '#b9b272')}${box(140, 184, 180, 5, '#7d5a3c')}<path d="M14 40V0M126 40V0" stroke="#a84c39" stroke-width="6"/>
    ${bk(16, 165, '#3f6d8a')}${bk(22, 152, '#a84c39', 72)}${bk(14, 139, '#4a7a62', 80)}${at(70, 98, -4, 1, mt('M-36 -34H38V38H-36Z', '#7a4d34').replace('/>', ' opacity=".3"/>') + mt('M-38 -38H36V36H-38Z', '#3f6d8a') + mt('M-27 -32H-9V28H-27Z', '#f7ecd0') + '<path d="M29 -38V36M29 -26H36M29 -10H36M29 6H36M29 22H36" stroke="#f3e6c4" stroke-width="1.800"/><path d="M-18 -26V22" stroke="#c9b083" stroke-width="3" stroke-dasharray="6 4"/>')}${ng(112, 132, 15)}
    ${shoji(262, 62, 50, 122)}${box(152, 40, 60, 6, '#7d5a3c')}${box(155, 46, 54, 98, '#fffaf0')}${box(152, 142, 60, 6, '#7d5a3c')}${['か', 'い', 'だ', 'ん'].map((c, i) => B(182, 68 + i * 22.5, c, '#33302d', 21)).join('')}
    ${sitAt(290, 204, 1.75, { ...EDO, flip: -1, armN: [[1, -13], [8, -8], [14, -10]] })}${box(220, 176, 50, 6, '#8a5a38')}${box(224, 182, 5, 18, '#6f4c33')}${box(261, 182, 5, 18, '#6f4c33')}${mt('M226 176L232 170H256L254 176Z', '#fffaf0')}<path d="M264 176L267 158" stroke="#6b4a33" stroke-width="3" stroke-linecap="round" transform="translate(-1 0)"/>${box(222, 171, 7, 5, '#33302d')}
    <rect x="16" y="8" width="104" height="40" rx="14" fill="${WHITE}"/>${T(68, 25, 'ちゅうごくの', 13)}${T(68, 42, 'ふるい ほん', 13)}${tg(70, 198, 'みあたらない', null, null, 13)}${tg(238, 22, 'えどの おわりごろ', null, null, 13)}${box(138, 0, 4, 214, WHITE)}
    ${band2(262, 214, 'にほんで できた ことばらしい', '「かいだん」と いう ことば', NAVY, 17)}`);
  }
  // ---------- すこしずつ いまの かたちに ----------
  {
    const cap = (x, y, yr, a, b) => B(x, y + 16, yr, '#fbe08a', 11.8) + T(x, y + 32, a, 12, WHITE) + (b ? T(x, y + 47, b, 12, WHITE) : '');
    const S = (s, o = '') => s.body + o, k = 0.5;
    const hs = [0, 1, 2, 3, 4, 5].map(i => { const w = 38 * 0.93 ** i, y = n1(82 - 11.5 * i); return mt(`M${n1(40 - w / 2)} ${y - 6}h${n1(w)}l-1.500 -4h${n1(3 - w)}z`, '#d3a870') + box(n1(40 - w / 2), y - 6, n1(w), 3, '#8d6544'); }).join('');
    const ya = carve(98, 82, 5, 6.500, 11, 9), hk = [0, 1, 2, 3].map(i => box(172 + i * 15, 82 - 15 * (i + 1), 15, 15 * (i + 1), '#8a5a3a') + mt([...Array(i + 1)].map((_, j) => `M${174 + i * 15} ${69 - 15 * j}h11v10h-11z`).join(''), '#c58f62') + mt([...Array(i + 1)].map((_, j) => `M${177 + i * 15} ${73 - 15 * j}h5v2h-5z`).join(''), '#33302d') + box(171 + i * 15, 82 - 15 * (i + 1), 16, 2.500, '#d9a877')).join('');
    const mj = st(12, 224, 6, 12.5, 7.4, WOOD, { end: 107, t: 2.5, r: 2 }), sc = st(150, 224, 2, 13, 8, BLUEC, { end: 176, t: 2, r: 1.5 }), ho = st(184, 224, 2, 7.5, 11.5, YELC, { end: 199, t: 2, r: 1.5 }), nw = st(224, 224, 5, 13, 10.5, WOOD, { end: 320, t: 2.5, r: 2 });
    const wins = (x, y) => box(x, y, 18, 18, '#fbf3dc') + `<path d="M${x} ${y}h18v18h-18zM${x + 9} ${y}v18M${x} ${y + 9}h18" stroke="#8a6449" stroke-width="1.500" fill="none"/>`;
    add('st-h-relay', '320 282', 'すこしずついまのかたちにしたひとたち。きのかいだん、きざんだかくざい、はこかいだん、ブロンデル、ゆるいかいだん、きまり、てすり', `
    ${bg(282, '#5a4f49')}${mt('M12 84L20 26L40 6L60 26L70 84Z', '#3a322e')}${mt('M22 84L26 24H29L27 84ZM58 84L54 24H51L53 84Z', '#a87a50')}${hs}
    ${box(80, 0, 80, 84, '#cfe5ec')}${mt('M80 58Q110 44 160 56V84H80Z', '#a3c4a0')}${box(80, 80, 80, 5, '#d8bf83')}${box(126, 27, 34, 5, '#8d6544')}${box(130, 8, 30, 19, '#b98f60')}${mt('M120 14L132 0H160V14Z', '#c9a75c')}${box(144, 32, 5, 48, '#7d5a3c')}${ya}
    ${box(160, 0, 80, 84, '#e3d2ab')}${box(160, 0, 80, 7, '#4f3a2b')}${box(160, 80, 80, 5, '#b9b272')}${hk}
    ${box(240, 0, 80, 84, '#c5cfc0')}${box(240, 74, 80, 11, '#a87f58')}${mt('M286 74V28Q286 14 300 14T314 28V74Z', '#a9cbd6')}${kid(266, 74 - 18.3 * 0.95, 0.95, { ...FR, legN: [[1, 0], [8, 8], [13, 16.300]], legF: [[-1, 0], [-5, 9], [-13, 16.300]], armN: [[0, -13], [-4, -8], [-5, -2]] })}${dh(253, 278, 79, WHITE, 3).replace('width="3"', 'width="2"')}
    ${box(0, 84, 80, 56, '#46355a')}${box(80, 84, 80, 56, MOSS)}${box(160, 84, 80, 56, BRN)}${box(240, 84, 80, 56, PLUM)}
    ${cap(40, 84, 'まえ1108ねん', 'ふるい きの', 'かいだん')}${cap(120, 84, 'やよい', 'きざんだ', 'かくざい')}${cap(200, 84, 'えど', 'はこ', 'かいだん')}${cap(280, 84, '1675ねん〜', 'あるはばの', 'めやす')}
    ${box(0, 140, 107, 86, '#f0e0bd')}${box(0, 140, 107, 5, '#7d5a3c')}${wins(14, 158)}${mj.body}
    ${box(107, 140, 106, 86, '#cfe5ec')}<path d="M146 224V164L174 148L204 164V224M146 164H204M174 148V164" stroke="#dbbd8c" stroke-width="4" fill="none"/>${sc.body}${ho.body}${box(121, 196, 3, 28, '#7d5a3c')}${box(111, 160, 28, 38, '#8f6748')}${box(113.500, 162.500, 23, 33, '#f7ecd0')}${box(113.500, 162.500, 23, 9, '#5b7a5c')}<path d="M117 178H133M117 184H133M117 190H128" stroke="#b39d6e" stroke-width="2"/>
    ${box(213, 140, 107, 86, '#e9efe6')}${win(222, 150, 22, 22)}${nw.body}${climb(nw.foot(1, 0.4)[0], nw.Y(1), 0.85, 13, 10.5, { ...KID, happy: true, armN: [[1, -13], [6, -9], [11, -9]] })}<path d="M228 208V190M284 178V151" stroke="#a97b55" stroke-width="3"/><path d="M225 196L279 152.500H318" stroke="#6b4a33" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${box(0, 224, 107, 58, '#7a4a35')}${box(107, 224, 106, 58, TEAL)}${box(213, 224, 107, 58, NAVY)}
    ${cap(53, 224, 'ばくまつ〜めいじ', 'ゆるい', 'かいだん')}${cap(160, 224, '1950ねん', 'きまり')}${cap(266, 224, '2000ねん', 'いえにも', 'てすり')}
    <path d="M80 0V140M160 0V140M240 0V140M107 140V282M213 140V282M0 140H320" stroke="#efe3c8" stroke-width="2.500"/>
    ${[[80, 44], [160, 44], [240, 44], [107, 180], [213, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${ORG}"/><path d="M${x - 2} ${y - 4}l4.500 4l-4.500 4" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`);
  }
})();
