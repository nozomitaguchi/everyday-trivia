// 場面の図：まちのなか その40（かいだんの ことば・おどりば・だんばなの いろ）。部品は figures-zz-0kit.js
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
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;

  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' };
  const BLUEC = { side: '#a9c8dd', riser: '#d2e4ef', edge: '#47779f', lite: '#6b9bc2' }, YELC = { side: '#ecc96c', riser: '#f5dd97', edge: '#b98a2a', lite: '#d3a53c' };
  const ok = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9a6a"/><path d="M${x - r * 0.45} ${y}l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.7}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const EDO = { robe: '#4f6f8c', obi: '#e9d9a8', hair: '#33302d', hat: 'mage' }, EDW = { robe: '#a5566a', obi: '#e5b844', hair: '#33302d', hat: 'bun' };
  const shoji = (x, y, w, h) => box(x, y, w, h, '#fbf3dc') + `<path d="M${x} ${y}h${w}v${h}h${-w}zM${x + w / 2} ${y}v${h}M${x} ${n1(y + h / 3)}h${w}M${x} ${n1(y + h * 2 / 3)}h${w}" stroke="#8a6449" stroke-width="2.500" fill="none"/>`;
  // とちゅうに おどりばの ある まっすぐな かいだん。L が おどりばの おくゆき
  const LC = { side: '#cfc3a8', riser: '#e6dcc4', edge: '#7f9f8b', lite: '#a3bfab' };
  const ldg = (x, y, n, w, h, L, m, c = LC, o = {}) => { const base = o.base || y, x1 = n1(x + (n - 1) * w), x2 = n1(x1 + L), Y = n1(y - n * h), t = o.t || 5, a = st(x, y, n, w, h, c, { ...o, end: x2, base }), b = st(x2, Y, m, w, h, c, { ...o, end: 330, base }); return { a, b, x1, x2, Y, body: b.body + a.body + box(x1, Y, L, t + 2, '#e0b040') + box(x1, Y, L, n1(t * 0.55), '#ffd34d') }; };
  const rail = (pts, posts, H, k = 1) => `<path d="${posts.map(([x, y]) => `M${n1(x)} ${n1(y)}v${-H}`).join('')}" stroke="#a97b55" stroke-width="${3.5 * k}"/><path d="${pl(pts.map(([x, y]) => [n1(x), n1(y)]))}" stroke="#8a6449" stroke-width="${6 * k}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  // したから すすむ ふたつめの うで（おどりの て）
  const arm2 = (c, a, w = 6) => { const e = a[a.length - 1]; return `<path d="${pl(a)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>`; };
  const book = (x, y, w, h, c, d) => box(x, y, w, h, c) + box(x + 3, y + h - 6, w - 3, 4, '#f7ecd0') + box(x, y, 6, h, d);

  // ---------- よびなの うつりかわり ----------
  {
    const cap = (i, era, a, b, c) => box(80 * i, 140, 80, 74, c) + B(80 * i + 40, 159, era, GOLD, 13.5) + B(80 * i + 40, b ? 181 : 188, a, WHITE, 14) + (b ? B(80 * i + 40, 201, b, WHITE, 13) : '');
    const he = st(12, 130, 4, 11, 11, OLD, { end: 80, t: 3, r: 2 }), mu = st(92, 130, 4, 12, 11, WOOD, { end: 160, t: 3, r: 2 }), me = st(246, 130, 7, 9, 9, WOOD, { end: 320, t: 2.5, r: 2 });
    add('st-w-names', '320 214', 'よびなのうつりかわり。へいあんはきざはし、むろまちはきだはし、えどははしごやだんばしご、めいじははしごだん', `
    ${box(0, 0, 80, 140, '#cfe3ea')}${mt('M8 32Q34 26 44 6H80V34Z', '#6b5a4c')}${mt('M8 32L80 34V40H6Z', '#8d7a66')}${box(48, 40, 32, 48, '#f3e6c4')}${box(50, 40, 7, 48, '#b5503c')}<path d="M64 40V82M72 40V82" stroke="#8fae7c" stroke-width="3"/>${box(0, 130, 80, 10, '#c9b98f')}${he.body}<path d="M16 116L48 72H80" stroke="#b5503c" stroke-width="4" fill="none"/>${stand([60, 86], 0.72, { robe: '#7b6aa0', obi: '#7b6aa0', hair: '#33302d', ex: mt('M-6 -30Q-8 -46 0 -46Q8 -45 8 -31Z', '#33302d') })}
    ${box(80, 0, 80, 140, '#d9e2cf')}${mt('M88 28L112 6H160V30Z', '#7d8a70')}${box(86, 28, 74, 6, '#a9b39a')}${box(126, 34, 34, 52, '#e2cda2')}${box(124, 34, 6, 52, '#8a6449')}${box(138, 44, 22, 42, '#fbf3dc')}<path d="M149 44V86M138 65H160" stroke="#8a6449" stroke-width="2"/>${box(80, 130, 80, 10, '#a9b98a')}${mu.body}${climb(103, 119, 0.85, 12, 11, { hair: '#33302d', long: true, top: '#c98a4a', coat: '#c98a4a', bottom: '#a86f38' })}
    ${box(160, 0, 80, 140, '#e3d2ab')}${box(160, 0, 80, 22, '#4f3a2b')}${box(160, 18, 34, 8, '#7d5a3c')}${box(226, 18, 14, 8, '#7d5a3c')}${box(160, 130, 80, 10, '#b9b272')}${mt('M176 132L213 16H219L182 132Z', '#a87a50')}${[0, 1, 2, 3, 4, 5, 6].map(i => box(n1(177 + 5 * i), n1(116 - 15.7 * i), 20, 4, '#6f4c33')).join('')}${mt('M189 132L226 16H231L194 132Z', '#8d6544')}${climb(188, 101, 0.95, 5, 15.7, { ...EDO, robe: undefined, top: '#4f6f8c', bottom: '#3f5a74', armN: [[1, -13], [7, -14], [12, -20]] })}
    ${box(240, 0, 80, 140, '#e9dfcf')}${box(240, 0, 80, 10, '#7d5a3c')}${shoji(248, 24, 28, 44)}${box(240, 130, 80, 10, '#cfae80')}${me.body}${climb(me.foot(2)[0] - 5, me.Y(2), 0.9, 9, 9, { hair: '#33302d', top: '#5d6470', coat: '#5d6470', bottom: '#4a4f5c', hat: 'bowl', hc: '#33302d' })}
    ${cap(0, 'へいあん', 'きざはし', '', PLUM)}${cap(1, 'むろまち', 'きだはし', '', MOSS)}${cap(2, 'えど', 'はしご', 'だんばしご', BRN)}${cap(3, 'めいじ', 'はしごだん', '', NAVY)}<path d="M80 0V214M160 0V214M240 0V214" stroke="#efe3c8" stroke-width="2.500"/>
    ${[80, 160, 240].map(x => `<circle cx="${x}" cy="44" r="8" fill="${ORG}"/><path d="M${x - 2} 40l4.500 4l-4.500 4" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`);
  }

  // ---------- はしごと よんだ ----------
  add('st-w-hashigo', '320 250', 'えどじだいまでは、うえのかいへあがるものをはしごとよぶことがおおかった', `
    ${bg(250, '#dcc79e')}${box(0, 0, 320, 92, '#cdb486')}${mt('M0 0H320V12L240 0Z', '#4f3a2b')}${box(0, 0, 320, 12, '#4f3a2b')}${box(0, 12, 10, 190, '#6f4c33')}${box(310, 12, 10, 190, '#6f4c33')}${box(26, 48, 44, 40, '#8a6449')}${box(26, 48, 44, 5, '#a97b55')}<path d="M26 68H70M44 60h8M44 78h8" stroke="#5a3d29" stroke-width="2.500"/>${mt('M74 88V70Q74 62 82 62H100Q108 62 108 70V88Z', '#4f6f8c')}${box(74, 72, 34, 4, '#6f8fac')}
    ${box(0, 88, 176, 12, '#7d5a3c')}${box(236, 88, 84, 12, '#7d5a3c')}${box(0, 88, 176, 3, '#a97b55')}${box(236, 88, 84, 3, '#a97b55')}${shoji(248, 116, 54, 74)}${box(0, 190, 320, 16, '#b9b272')}${box(0, 190, 320, 4, '#8f8a4e')}
    ${mt('M134 192L186 40H193L141 192Z', '#a87a50')}${[0, 1, 2, 3, 4, 5, 6].map(i => box(n1(136 + 6.5 * i), n1(172 - 19 * i), 32, 5, '#6f4c33') + box(n1(136 + 6.5 * i), n1(172 - 19 * i), 32, 2, '#d3a878')).join('')}${mt('M158 192L210 40H217L165 192Z', '#8d6544')}
    ${climb(155, 153, 1.25, 6.5, 19, { ...EDO, robe: undefined, top: '#4f6f8c', bottom: '#3f5a74', armN: [[1, -13], [7, -14], [12, -21]] })}${stand([272, 88], 1.1, { ...EDW, flip: -1, head: 10, armN: [[1, -13], [6, -8], [10, -8]] })}
    ${tg(60, 28, 'えど じだい', null, null, 14)}${tg(72, 134, 'はしご', 143, 176, 18)}${tg(156, 28, '2かい', null, null, 12.5)}
    ${box(0, 206, 320, 44, BRN)}${B(160, 234, 'むかしは「はしご」と よんだ', WHITE, 18)}`);

  // ---------- はしご ＋ だん ----------
  {
    const s = st(212, 98, 4, 19, 14, WOOD, { end: 304, t: 4 }), b = st(178, 212, 5, 11, 13, OLD, { end: 320, t: 4, r: 3 });
    add('st-w-hashigodan', '320 256', 'みんかではさいきんまで、はしごだん、だんばしごとよんだ。はしごとだんのりょうほうがはいっている', `
    ${bg(256, '#e6d6b2')}${box(0, 0, 148, 104, '#c9d9c4')}${box(172, 0, 148, 104, '#cfdfe6')}${box(0, 98, 148, 6, '#9cb68a')}${box(172, 98, 148, 6, '#a9b9be')}
    <g transform="translate(16 0)"><path d="M50 98L70 14M84 98L104 14" stroke="#8a5f3e" stroke-width="5" stroke-linecap="round"/><path d="M50 86H90M54 70H94M58 54H98M62 38H102M66 22H106" stroke="#b9814a" stroke-width="4.500" stroke-linecap="round"/></g>${s.body}${B(160, 62, '＋', '#a84c39', 24)}
    ${tg(34, 20, 'はしご', null, null, 15)}${tg(226, 22, 'だん', null, null, 15)}
    ${mt('M52 108h14v12h8l-15 14l-15 -14h8zM254 108h14v12h8l-15 14l-15 -14h8z', ORG)}
    ${box(0, 138, 320, 76, '#dcc79e')}${box(0, 138, 214, 7, '#6f4c33')}${shoji(12, 152, 40, 54)}${box(0, 206, 320, 8, '#8a6449')}${b.body}${climb(b.foot(1, 0.2)[0], b.Y(1), 0.8, 11, 13, { ...KID, top: '#c9634e' })}
    ${tg(110, 172, 'はしごだん', 206, 198, 15)}
    ${box(0, 212, 320, 44, BRN)}${B(160, 231, '「はしごだん」「だんばしご」', WHITE, 16)}${B(160, 249, 'みんかの よびかた', GOLD, 13)}`);
  }

  // ---------- 1751ねん ぼんおどり ----------
  {
    const lan = (x, y, c = '#d9503f') => `<ellipse cx="${x}" cy="${y}" rx="15" ry="17" fill="#fbe08a" opacity=".16"/>` + `<ellipse cx="${x}" cy="${y}" rx="7.500" ry="9.500" fill="${c}"/><ellipse cx="${x - 2}" cy="${y - 1}" rx="3.500" ry="7" fill="#f2b06a"/>` + box(x - 4, y - 11, 8, 2.5, '#33302d') + box(x - 4, y + 8.500, 8, 2.500, '#33302d');
    const da = (x, y, s, o, v) => { const c = o.robe, A = v ? [[1, -13], [8, -19], [10, -28]] : [[1, -13], [9, -15], [15, -21]], D = v ? [[0, -13], [8, -13], [15, -18]] : [[0, -13], [-7, -17], [-9, -26]]; return shadow(x, y, 15 * s, 3) + stand([x, y], s, { ...o, happy: true, armN: A, ex: arm2(c, D) }); };
    add('st-w-odori-1751', '320 252', 'おどりばのひとつめのいみは、おどりをするばしょ。1751ねんのれいがあり、ぼんおどりのばしょ', `
    ${bg(252, '#34466b')}${box(0, 84, 320, 60, '#46597c')}<circle cx="38" cy="42" r="15" fill="#fbe8b0"/><path d="M92 20h2M262 34h2M292 14h2M214 12h2M122 34h2" stroke="#fbe8b0" stroke-width="2.500" stroke-linecap="round"/>${mt('M0 128Q30 96 70 118T150 112T236 116T320 104V150H0Z', '#2c3f4f')}${mt('M0 142Q160 124 320 142V210H0Z', '#b99a6c')}<ellipse cx="160" cy="176" rx="150" ry="28" fill="#d3b482"/>
    <path d="M4 62Q80 84 160 60T316 62" stroke="#c9b083" stroke-width="1.500" fill="none"/>${[[30, 80], [72, 84], [248, 81], [290, 77]].map(p => lan(...p)).join('')}
    ${box(130, 96, 6, 62, '#7d5a3c')}${box(184, 96, 6, 62, '#7d5a3c')}<path d="M133 156L187 104M187 156L133 104" stroke="#8d6544" stroke-width="3"/>${box(122, 92, 76, 8, '#a97b55')}${box(128, 40, 4, 52, '#7d5a3c')}${box(188, 40, 4, 52, '#7d5a3c')}${mt('M116 42L160 20L204 42Z', '#8a5a3a')}${mt('M116 42H204V47H116Z', '#6f4c33')}<path d="M126 100v9M138 100v9M150 100v9M162 100v9M174 100v9M186 100v9" stroke="#fffdf8" stroke-width="6"/><path d="M132 100v9M144 100v9M156 100v9M168 100v9M180 100v9M194 100v9" stroke="#c9634e" stroke-width="6"/>
    ${stand([146, 92], 0.78, { ...EDO, armN: [[1, -13], [8, -14], [14, -18]] })}<ellipse cx="172" cy="80" rx="7" ry="11" fill="#f3e6c4"/>${mt('M172 69H184Q188 80 184 91H172Q179 80 172 69Z', '#a84c39')}
    ${da(64, 186, 1.35, EDW, 1)}${da(122, 197, 1.45, { ...EDO, robe: '#6a98bd' }, 0)}${da(190, 197, 1.45, { ...EDW, robe: '#5f9f7f', obi: '#c9634e' }, 1)}${da(248, 186, 1.35, { ...EDO, robe: '#d98a3c', obi: '#4f6f8c' }, 0)}
    ${tg(252, 26, 'ぼんおどり', null, null, 14.5)}
    ${band2(252, 206, '「おどりば」は おどる ばしょ', '1751ねんの れい', PLUM, 17)}`);
  }

  // ---------- 1906ねん ----------
  {
    const s = ldg(10, 200, 4, 18, 12, 104, 6, WOOD, { base: 206 });
    add('st-w-odori-1906', '320 256', 'ふたつめのいみは、かいだんのとちゅうのたいらなあしやすめのばしょ。1906ねんのにほんけんちくじいにのっている', `
    ${bg(256, '#e6dcc4')}${box(0, 0, 320, 8, '#7d5a3c')}${box(0, 150, 320, 60, '#d3c3a0')}${s.body}
    ${rail([[8, 158], [s.x1, 110], [s.x2 - 4, 110], [320, 41]], [[14, 200], [s.a.X(2), 164], [s.x1 + 6, 152], [s.x2 - 8, 152], [s.b.X(2) + 8, 116], [s.b.X(4) + 8, 92]], 42)}
    ${shadow(120, 153, 20, 3)}${stand([118, 152], 1.45, { ...EDO, robe: '#5d6470', hat: 'bowl', hc: '#33302d', armN: [[1, -13], [6, -8], [8, -4]] })}
    ${at(246, 54, 4, 1, mt('M-46 -34H50V42H-46Z', '#6b4a33').replace('/>', ' opacity=".25"/>') + mt('M-50 -38H46V38H-50Z', '#4a6a55') + mt('M-50 -38H-40V38H-50Z', '#35503f') + mt('M-50 34H46V40H-48Z', '#f7ecd0') + `<path d="M-34 -32H40V28H-34Z" stroke="${CH}" stroke-width="1.500" fill="none"/>` + B(3, -13, '1906ねん', GOLD, 14) + B(3, 5, 'けんちくの', WHITE, 12.5) + B(3, 21, 'じしょ', WHITE, 12.5))}
    ${tg(62, 34, 'あしやすめ', 108, 118, 14)}${tg(154, 178, 'おどりば', 130, 155, 14.5)}
    ${band2(256, 210, 'とちゅうの たいらな ばしょ', 'じしょに ふたつめの いみ', NAVY, 17)}`);
  }

  // ---------- なぜ おどりば ----------
  add('st-w-why', '320 256', 'なぜおどりばとよぶのか、おおきなじしょにかいてあるしりょうはみつからなかった。おどりをするたいらなばしょということばをかりたというせつがある', `
    ${bg(256, '#dfe0cb')}${box(0, 0, 150, 200, '#8a6449')}${[0, 1].map(j => box(6, 8 + 58 * j, 138, 52, '#5a4030') + ['#c9634e', '#4f7fa8', '#d9b04a', '#5f9f7f', '#8f7ab0', '#b57f55', '#6a98bd', '#a84c39', '#7d9a6a'].map((c, i) => box(9 + i * 15, 14 + 58 * j + (i * 5 + j * 3) % 9, 13, 46 - (i * 5 + j * 3) % 9, c)).join('') + box(6, 60 + 58 * j, 138, 5, '#a97b55')).join('')}${box(0, 126, 150, 74, '#7a5640')}
    ${box(0, 196, 320, 14, '#c6ad82')}${box(8, 162, 164, 8, '#b57f55')}${box(16, 170, 8, 32, '#8a5a38')}${box(156, 170, 8, 32, '#8a5a38')}
    ${book(18, 146, 62, 16, '#a84c39', '#7f3526')}${book(22, 130, 58, 16, '#3f6d9a', '#2c5073')}${book(16, 114, 62, 16, '#4f8a63', '#376449')}
    ${stand([124, 162 + 40], 1.75, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -13], [-5, -8], [-3, -2]] })}${mt('M84 162L88 152L108 158L106 162Z', '#fffdf8')}${mt('M88 152L98 149L118 156L108 158Z', '#f3e6c4')}
    <circle cx="152" cy="110" r="4" fill="${WHITE}"/><circle cx="162" cy="100" r="6" fill="${WHITE}"/><rect x="158" y="16" width="154" height="88" rx="22" fill="${WHITE}"/>
    <ellipse cx="235" cy="70" rx="58" ry="7" fill="#e6cf9f"/>${[[205, EDW, 1], [262, { ...EDO, robe: '#6a98bd' }, 0]].map(([x, o, v]) => stand([x, 70], 0.82, { ...o, happy: true, armN: v ? [[1, -13], [8, -19], [10, -28]] : [[1, -13], [9, -15], [15, -21]], ex: arm2(o.robe, v ? [[0, -13], [8, -13], [15, -18]] : [[0, -13], [-7, -17], [-9, -26]]) })).join('')}${B(235, 94, 'たいらな ばしょ', INK, 13)}
    ${tg(48, 98, 'じしょ', 50, 122, 13)}${q(166, 140, 12)}${T(246, 134, 'おどる ばしょの', 13.5)}${T(246, 154, 'ことばを かりた？', 13.5)}
    ${band2(256, 208, 'わけは はっきり しない', 'じしょを しらべても みつからない', PLUM, 18)}`);

  // ---------- おどる ためでは ない ----------
  {
    const s = ldg(6, 196, 3, 22, 14, 158, 5, STONE, { base: 210 });
    add('st-w-myth', '320 256', 'おどりばは、かいだんのとちゅうでおどるためのばしょだったわけではない。はじめからあしやすめのばしょ', `
    ${bg(256, '#d5e6e2')}${box(0, 0, 320, 8, '#a9c4bd')}${box(0, 196, 320, 14, '#a9a394')}${s.body}
    <path d="M129 40V152" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 5"/>
    <g opacity=".62">${stand([88, 154], 1.4, { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35', happy: true, armN: [[1, -13], [8, -19], [10, -28]], ex: arm2('#e58f86', [[0, -13], [-7, -17], [-10, -25]], 4.4), legN: [[1, 0], [9, 5], [6, 13]] })}</g>
    ${shadow(170, 155, 18, 3)}${person(170, 154, 1.85, { ...BOY, top: '#6a98bd' })}
    ${ng(88, 54, 14)}${ok(170, 54, 14)}${tg(60, 24, 'おどる ため', null, null, 13)}${tg(184, 24, 'あしやすめ', null, null, 13)}${tg(154, 184, 'おどりば', 130, 157, 14)}
    ${band2(256, 210, 'おどる ためでは ない', 'はじめから あしやすめの ばしょ', BRN, 18)}`);
  }

  // ---------- 2ほ くらい？ ----------
  {
    const k = 100, s = ldg(40, 212, 3, 30, 16, 120, 4, STONE, { base: 226, t: 6 }), a = s.x1, z = 2.75;
    add('st-look-words', '320 256', 'みてみよう。えきのおどりばのおくゆきはまっすぐなかいだんで1.2メートルいじょう。おとなのあるくはばで2ほくらい', `
    ${bg(256, '#dfe6e4')}${box(0, 0, 320, 7, '#a9bcc0')}<path d="M0 54H320M0 108H320M0 162H320M64 7V212M192 7V212" stroke="#cdd8d7" stroke-width="2"/>${box(0, 212, 40, 14, '#a9a394')}${s.body}
    ${kid(a + 41, s.Y - 19.3 * z, z, { ...GRN, legN: [[1, 0], [7, 8], [11, 16.800]], legF: [[-1, 0], [-5, 9], [-12.500, 16.800]], armN: [[0, -13], [-4, -7], [-4, -1]] })}
    ${[0, 1].map(i => `<path d="M${a + 65 * i} 184h65m-7 -5l7 5l-7 5" stroke="${ORG}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + `<circle cx="${a + 65 * i + 28}" cy="184" r="9" fill="${ORG}"/>` + B(a + 65 * i + 28, 188.500, i + 1, WHITE, 13)).join('')}
    ${dh(s.x1, s.x2, 205, BLU, 6)}<path d="M${s.x1} ${s.Y + 8}V205M${s.x2} ${s.Y + 8}V205" stroke="${BLU}" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${tg(240, 88, 'おとなの 2ほ くらい？', null, null, 13)}${tg(48, 34, 'えき', null, null, 14)}
    ${box(0, 218, 320, 38, TEAL)}${B(160, 243, 'おくゆき 1.2メートル いじょう', WHITE, 17)}`);
  }

  // ---------- 3メートルごと 4メートルごと ----------
  {
    const k = 24, y = 196, PA = (x, H, n, wd, c) => { const w = wd * k, h = H * k / n, X1 = n1(x + (n - 1) * w), L = 1.2 * k, X2 = n1(X1 + L), Yl = y - H * k; let d = `M${X1 + w} ${Yl}`, m = Math.ceil((Yl - 30) / h); for (let i = 0; i < m; i++) d += `v${n1(-h * 100) / 100}h${n1(-w * 100) / 100}`; const s = st(x, y, n, w, h, c, { end: X2, t: 1.6, r: 1 }); return { s, X1, X2, Yl, up: `<path d="${d}" stroke="${c.edge}" stroke-width="2" fill="none"/>`, w, h, d }; };
    const A = PA(8, 3, 18, 0.27, BLUEC), D = PA(168, 4, 20, 0.24, WOOD);
    const back2 = (P, c) => { const m = Math.min(18, Math.ceil((P.Yl - 30) / P.h)); let d = `M${n1(P.X1 + P.w)} ${P.Yl}`; for (let i = 0; i < m; i++) d += `v${(-P.h).toFixed(2)}h${(-P.w).toFixed(2)}`; return `<path d="${d}v7L${n1(P.X1 + P.w)} ${n1(P.Yl + 8)}Z" fill="${c.riser}"/><path d="${d}" stroke="${c.edge}" stroke-width="1.600" fill="none"/>`; };
    const land = P => box(P.X1, P.Yl, n1(P.X2 - P.X1), 5, '#e0b040') + box(P.X1, P.Yl, n1(P.X2 - P.X1), 2.5, '#ffd34d');
    add('st-l-3m4m', '320 256', 'がっこうやデパートなどのかいだんは3メートルいないごとに、そのほかのかいだんは4メートルいないごとにおどりばをつける', `
    ${bg(256, '#dce9ee')}${box(160, 0, 160, 256, '#f3e6d6')}${back2(A, BLUEC)}${box(0, 52, 8.200, 5, '#e0b040')}${back2(D, WOOD)}${A.s.body}${D.s.body}${land(A)}${land(D)}
    ${stand([A.X1 + 14, A.Yl], 0.55, KID)}${stand([D.X1 + 14, D.Yl], 0.55, GRN)}${stand([n1(A.s.foot(6)[0]), A.s.Y(6)], 0.55, BOY)}
    ${dv(n1(A.X1 + 14), A.Yl + 6, y, RED, 5)}${dv(n1(D.X1 + 14), D.Yl + 6, y, RED, 5)}
    ${box(0, 0, 320, 32, NAVY)}${B(80, 22, 'がっこう・デパート', WHITE, 14.5)}${B(240, 22, 'その ほか', WHITE, 14.5)}
    ${box(0, y, 160, 14, '#9fb3bb')}${box(160, y, 160, 14, '#cfae80')}${tg(88, 180, '3メートル', n1(A.X1 + 14), 164, 13)}${tg(246, 180, '4メートル', n1(D.X1 + 14), 152, 13)}${box(158, 0, 4, 210, WHITE)}
    ${tg(42, 72, 'おどりば', A.X1 + 3, A.Yl + 2, 12.5)}${tg(198, 66, 'おどりば', D.X1 + 3, D.Yl + 2, 12.5)}
    ${box(0, 210, 320, 46, TEAL)}${B(160, 239, 'この たかさまでに おどりば', WHITE, 17.5)}`);
  }

  // ---------- 1.2メートル ----------
  {
    const s = ldg(-2, 206, 5, 27, 14.4, 108, 5, BLUEC, { base: 240, t: 6 });
    add('st-l-12', '320 240', 'まっすぐなかいだんのおどりばは、おくゆきを1.2メートルいじょうにする', `
    ${bg(240, '#e9e6d8')}${box(0, 0, 320, 7, '#c9c2ab')}${win(118, 22, 76, 56)}<path d="M156 24V76" stroke="${WHITE}" stroke-width="4"/>${s.body}
    ${rail([[-6, 134], [s.x1, 66 + 0], [s.x2 - 4, 66], [320, -4]], [[s.a.X(1) + 8, s.a.Y(1)], [s.x1 + 6, s.Y], [s.x2 - 8, s.Y], [s.b.X(2) + 10, s.b.Y(2)]], 68)}
    ${shadow(150, s.Y + 1, 24, 3)}${stand([150, s.Y], 1.95, { ...BOY, armN: [[1, -13], [3, -7], [5, -2]] })}
    <path d="M${s.x1} ${s.Y + 9}V164M${s.x2} ${s.Y + 9}V164" stroke="${BLU}" stroke-width="1.500" stroke-dasharray="4 3"/>${dh(s.x1, s.x2, 158, BLU, 7)}
    ${tg(258, 162, 'おどりば', s.x2 - 8, s.Y + 3, 14)}${B(n1((s.x1 + s.x2) / 2), 188, '1.2メートル', '#23496b', 19)}${B(n1((s.x1 + s.x2) / 2), 210, 'いじょう', '#23496b', 15)}`);
  }

  // ---------- 18だん ----------
  {
    const k = 52, w = 0.26 * k, h = 0.16 * k, y = 208, x = 10, s = st(x, y, 18, w, h, BLUEC, { end: 320, t: 2.5, r: 2 }), x1 = s.X(17), Y = s.Y(17), y3 = y - 3 * k;
    add('st-l-18steps', '320 256', '16センチのだんなら、18だんで2.88メートル、19だんだと3.04メートル。おおくても18だんごとにおどりばがくる', `
    ${bg(256, '#e6ecdf')}${box(0, 0, 320, 7, '#bccab2')}${s.body}${box(x1, Y, n1(320 - x1), 5, '#e0b040')}${box(x1, Y, n1(320 - x1), 2.5, '#ffd34d')}
    <path d="M4 ${y3}H316" stroke="${RED}" stroke-width="2.500" stroke-dasharray="8 5"/><path d="M${n1(x1 + w)} ${Y}V${n1(Y - h)}H320" stroke="${RED}" stroke-width="2" fill="none" stroke-dasharray="3 2"/>
    ${[4, 9, 14].map(i => B(s.foot(i)[0], n1(s.Y(i) + 17), i + 1, '#23496b', 12)).join('')}${B(s.foot(17)[0] + 3, Y + 20, 18, '#23496b', 13)}
    ${stand([s.foot(6)[0], s.Y(6)], 1.15, { ...KID, armN: [[1, -13], [3, -7], [5, -2]] })}
    ${tg(64, 34, '3メートル', 40, y3, 13)}${tg(222, 26, '19だんだと 3.04メートル', 281, n1(Y - h), 12, '#a84c39')}
    ${tg(258, 116, 'おどりば', 296, Y + 3, 13.5)}${B(222, 176, '18だんで', INK, 16)}${B(222, 197, '2.88メートル', INK, 17)}
    ${box(0, y, 320, 48, NAVY)}${B(160, 228, 'おおくても 18だんごとに おどりば', WHITE, 15.5)}${B(160, 247, '1だん 16センチの とき', GOLD, 13)}`);
  }

  // ---------- ひとやすみ ----------
  {
    const s = ldg(-8, 210, 5, 20, 12.5, 150, 6, STONE, { base: 226, t: 6 });
    add('st-l-rest', '320 240', 'おどりばは、かいだんのとちゅうのやや広くたいらなあしやすめのばしょ', `
    ${bg(240, '#cde5ec')}${cloud(48, 34, 0.9)}${cloud(256, 26, 0.6)}${mt('M0 128Q70 84 150 116T320 96V240H0Z', '#a9c9a0')}${[[20, 118, 20], [58, 110, 16], [246, 88, 22], [286, 72, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7fae7c"/><circle cx="${x - r * 0.3}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.5)}" fill="#9cc496"/>`).join('')}${s.body}
    ${shadow(146, 149, 28, 4)}${person(146, 148, 2.35, { top: '#d98a3c', bottom: PT, long: true, hair: '#6b4a35', mouth: 'M-1.200 -26.800a1.200 1 0 1 0 2.400 0a1.200 1 0 1 0 -2.400 0', arm: `<path d="M-6 -21.500L-9.500 -14M6 -21.500L11 -20L8.500 -27" stroke="#d98a3c" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-9.900" cy="-12.700" r="1.900" fill="${SK}"/>` }).replace('</g>', `<circle cx="8" cy="-28.800" r="2" fill="${SK}"/></g>`)}
    <path d="M178 82l16 -10v14z" fill="${WHITE}"/><rect x="184" y="52" width="54" height="34" rx="17" fill="${WHITE}"/>${B(211, 75, 'ふう', INK, 17)}
    ${tg(112, 178, 'おどりば', 104, 151, 13)}${box(0, 200, 320, 40, MOSS)}${B(160, 226, 'ひろくて たいら。ひと やすみ', WHITE, 17)}`);
  }

  // うえから みた かいだん。どの だんも たかいほど あかるい
  const mixc = (t, a = [178, 132, 86], z = [240, 217, 176]) => '#' + [0, 1, 2].map(i => Math.round(a[i] + (z[i] - a[i]) * t).toString(16).padStart(2, '0')).join('');
  const poly = (p, c, e = '#8d6544', w = 1.5) => `<path d="${pl(p.map(q => q.map(n1)))}Z" fill="${c}" stroke="${e}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const aro = (d, tip, rot, c = '#c96f2c', w = 5) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${tip}) rotate(${rot})" d="M0 -10L8 4H-8Z" fill="${c}"/>`;

  // ---------- まわりかいだん ----------
  {
    const W = 96, x = 44, y = 42, px = x + W, py = y + W, t = W * Math.tan(Math.PI / 6), g = 21, N = 10, c = i => mixc(i / (N - 1));
    const S = [[0, 1], [1, 0]].map(([i, j]) => poly([[x, py + g * (j + 1)], [px, py + g * (j + 1)], [px, py + g * j], [x, py + g * j]], c(i))).join('') + poly([[px, py], [x, py], [x, py - t]], '#ffd34d') + poly([[px, py], [x, py - t], [x, y], [px - t, y]], '#f2a950') + poly([[px, py], [px - t, y], [px, y]], '#ffd34d') + [0, 1, 2, 3, 4, 5].map(i => poly([[px + g * i, y], [px + g * (i + 1), y], [px + g * (i + 1), py], [px + g * i, py]], c(5 + Math.min(i, 4)))).join('');
    add('st-l-winder', '320 232', 'いえのかいだんで、むきをかえるかどにさんかくのだんがならぶのがまわりかいだん。うちがわはせまく、そとがわはひろい', `
    ${bg(232, '#d9c19a')}<path d="M0 60H320M0 120H320M0 180H320" stroke="#ccb286" stroke-width="2"/>${box(x - 9, y - 9, W + g * 6 + 9, 9, '#fffdf8')}${box(x - 9, y - 9, 9, W + g * 2 + 9, '#fffdf8')}${mt(`M${px} ${py}H${px + g * 6}v7H${px + 7}V${py + g * 2}H${px}Z`, '#f3ead8')}${mt(`M${px} ${py + 7}H${px + g * 6}v5H${px + 12}V${py + g * 2}H${px + 7}V${py + 7}Z`, '#b99c72')}
    ${S}${aro('M92 180V160', '92 153', 0)}${aro('M176 90H228', '236 90', 90)}
    <circle cx="${px}" cy="${py}" r="6" fill="${RED}"/>
    ${tg(196, 166, 'うちがわは せまい', px, py, 13)}${tg(66, 18, 'そとがわは ひろい', 52, 62, 13)}${tg(236, 18, 'うえから みた', null, null, 12.5)}
    ${box(0, 190, 320, 42, BRN)}${B(160, 217, 'かどに さんかくの だん', WHITE, 18)}`);
  }

  // ---------- 30センチの ところ ----------
  {
    const k = 3, X = 40, Y = 172, R = 75 * k, p = (r, a) => [X + r * Math.cos(a * Math.PI / 180), Y - r * Math.sin(a * Math.PI / 180)], w = R / Math.cos(Math.PI / 6);
    const [ex, ey] = p(90, 30).map(n1);
    add('st-l-30cm', '320 244', 'まわりかいだんのふみづらは、せまいほうのはしから30センチのところではかる', `
    ${bg(244, '#d9c19a')}${poly([[X, Y], p(280, 90), [X, Y - 280]], '#ead0a0')}${poly([[X, Y], [X + R, Y - R * Math.tan(Math.PI / 3)], [X, -240]], '#f0d9b0')}${poly([[X, Y], [X + R, n1(Y - w / 2)], [X + R, Y - R * Math.tan(Math.PI / 3)]], '#e2c08c')}${poly([[X, Y], [X + R, Y], [X + R, Y - w / 2]], '#f2a950', '#a86f38', 2.5)}${mt(`M${X} ${Y}L${X + R} ${n1(Y - w / 2)}v7Z`, '#fbd08e')}${box(X, Y, R, 36, '#cfa56c')}${box(X + R, 0, 10, 208, '#fffdf8')}${box(X + R + 10, 0, 60, 208, '#cfe0dc')}${box(0, 0, X, 208, '#d9c19a')}${box(X - 7, 0, 7, 208, '#f3ead8')}
    <path d="M${X + 90} ${Y}L${ex} ${ey}" stroke="${BLU}" stroke-width="6" stroke-linecap="round"/>
    ${box(X, Y + 2, 90, 18, '#fbe08a')}${box(X, Y + 17, 90, 3, '#d9b04a')}<path d="${[...Array(31)].map((_, i) => `M${X + 3 * i} ${Y + 2}v${i % 10 ? i % 5 ? 4 : 7 : 10}`).join('')}" stroke="${INK}" stroke-width="1"/><circle cx="${X}" cy="${Y}" r="6" fill="${RED}"/>
    ${tg(174, 186, '30センチ', X + 88, Y + 12, 14)}${tg(74, 74, 'ここで はかる', n1((X + 90 + ex) / 2), n1((Y + ey) / 2), 13.5)}${tg(50, 116, 'せまい はし', X, Y, 12.5)}${tg(216, 18, 'うえから みた', null, null, 12.5)}
    ${box(0, 206, 320, 38, NAVY)}${B(160, 231, 'せまい はしから 30センチで はかる', WHITE, 16)}`);
  }

  // ---------- えきは まわりだんを さける ----------
  {
    const W = 58, g = 15, y = 40, G = i => mixc(i / 10, [146, 156, 152], [226, 230, 224]), flight = (x, n, f) => [...Array(n)].map((_, i) => poly([[x, y + W + g * i], [x + W, y + W + g * i], [x + W, y + W + g * (i + 1)], [x, y + W + g * (i + 1)]], G(f(i)), '#7d8883')).join('');
    const pan = x => box(x - 6, y - 6, 2 * W + 16, W + 5 * g + 6, '#5d6c75') + flight(x, 5, i => 4 - i) + flight(x + W + 4, 5, i => 6 + i) + box(x + W, y + W, 4, 5 * g, '#4a5a63');
    const a = 20, b = 184, cx = a + W + 2, t = W * Math.tan(Math.PI / 6), yb = y + W, u = (W + 2) * Math.tan(Math.PI / 6), v = W / Math.tan(Math.PI / 3), c = [cx, yb], q2 = W + 2;
    const L = [[cx - q2, yb], [cx - q2, yb - u], [cx - q2, y], [cx - v, y], [cx, y], [cx + v, y], [cx + q2, y], [cx + q2, yb - u], [cx + q2, yb]];
    const fan = [[0, 1], [1, 2, 3], [3, 4], [4, 5], [5, 6, 7], [7, 8]].map((s, i) => poly([c, ...s.map(j => L[j])], i % 2 ? '#e0a05c' : '#ecc079', '#8a6040')).join('');
    add('st-l-station', '320 240', 'えきのガイドラインは、ふみづらのかたちがいっていしないまわりだんをさけ、まっすぐか、おどりばでおれまがるかいだんにする', `
    ${bg(240, '#e6d9c9')}${box(160, 0, 160, 240, '#cfe0da')}${pan(a)}${fan}${pan(b)}${poly([[b, y], [b + 2 * W + 4, y], [b + 2 * W + 4, y + W], [b, y + W]], '#ffd34d', '#b98a2a')}${box(b, y, 2 * W + 4, 4, '#fbe59a')}
    ${[a, b].map(x => `<path d="M${x + W / 2} 160V${y + W / 2 + 14}Q${x + W / 2} ${y + W / 2} ${x + W / 2 + 14} ${y + W / 2}H${x + W * 1.5 - 10}Q${x + W * 1.5 + 4} ${y + W / 2} ${x + W * 1.5 + 4} ${y + W / 2 + 14}V150" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${x + W * 1.5 + 4} 162l-8 -13h16z" fill="${WHITE}"/>`).join('')}
    ${box(158, 0, 4, 196, WHITE)}${tg(80, 18, 'まわりだん', null, null, 14)}${tg(242, 18, 'おどりばで まがる', null, null, 14)}${ng(138, 164, 15)}${ok(302, 164, 15)}
    ${band2(240, 192, 'えきは さんかくの だんを さける', 'うえから みた まがる ところ', TEAL, 16.5)}`);
  }

  // ななめ うえから みた かいだん（かどで ひだりへ まがる）。wind=1 は さんかくの だん、0 は おどりば
  const iso = (ox, oy, W, n, g, h, wind, C) => {
    const P = (x, y, z) => [n1(ox + (x - y) * 0.866), n1(oy + (x + y) * 0.5 - z)], t = W * Math.tan(Math.PI / 6), S = [], T0 = [C.top, C.top];
    for (let i = 0; i < n; i++) S.push([[[0, W + g * (n - i)], [W, W + g * (n - i)], [W, W + g * (n - i - 1)], [0, W + g * (n - i - 1)]]]);
    if (wind) S.push([[[0, W], [W, W], [W, W - t]], '#ffd34d'], [[[0, W], [W, W - t], [W, 0], [t, 0]], '#f2a950'], [[[0, W], [t, 0], [0, 0]], '#ffd34d']); else S.push([[[0, W], [W, W], [W, 0], [0, 0]], '#ffd34d']);
    for (let i = 0; i < n; i++) S.push([[[-g * i, W], [-g * i, 0], [-g * (i + 1), 0], [-g * (i + 1), W]]]);
    const o = S.map(([p, c], k) => { const z = (k + 1) * h; return p.map((a, i) => { const b = p[(i + 1) % p.length], nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny); return ny / l > 0.01 || nx / l > 0.01 ? mt(pl([P(...a, z), P(...b, z), P(...b, 0), P(...a, 0)]) + 'Z', ny > nx ? C.front : C.side) + (i === 0 || nx > 0 && ny > 0 ? mt(pl([P(...a, z), P(...b, z), P(...b, z - h), P(...a, z - h)]) + 'Z', C.riser) : '') : ''; }).join('') + mt(pl(p.map(a => P(...a, z))) + 'Z', c || C.top) + `<path d="M${P(...p[0], z).join(' ')}L${P(...p[1], z).join(' ')}" stroke="${C.edge}" stroke-width="2"/>`; });
    return { P, svg: o.reverse().join(''), h };
  };
  const HI = { top: '#e9cda0', front: '#b98a5c', side: '#cfa574', riser: '#f5e6ca', edge: '#a06f44' }, SI = { top: '#d9ddd8', front: '#99a39e', side: '#b0b9b4', riser: '#c3cac5', edge: '#7d8883' };

  // ---------- まがる ところの くらべ ----------
  {
    const a = iso(74, 134, 42, 3, 13, 9, 1, HI), b = iso(236, 126, 42, 3, 13, 8, 0, SI), l = a.P(24, 16, 45), r = b.P(26, 20, 32);
    add('st-l-compare', '320 260', 'いえのかいだんは、まがるところがさんかくのだんのことがある。えきのかいだんは、たいらなおどりばでまがる', `
    ${bg(260, '#f3e2ce')}${box(160, 0, 160, 216, '#d3e0e2')}${box(0, 118, 160, 100, '#d3b283')}${box(0, 114, 160, 5, WHITE)}${box(160, 118, 160, 100, '#a9b6b3')}${box(160, 114, 160, 5, '#8ea09d')}<path d="M206 0V114M266 0V114M160 60H320" stroke="#c3d2d5" stroke-width="2"/>
    ${a.svg}${b.svg}${box(158, 0, 4, 216, WHITE)}${tg(27, 18, 'いえ', null, null, 15)}${tg(192, 18, 'えき', null, null, 15)}${tg(100, 44, 'さんかくの だん', l[0], l[1], 12.5)}${tg(256, 44, 'たいらな おどりば', r[0], r[1], 11.5)}
    ${box(0, 214, 320, 46, NAVY)}${B(160, 243, 'まがる ところが ちがう', WHITE, 18)}`);
  }

  // ---------- みてみよう おどりば ----------
  {
    const a = iso(72, 138, 40, 3, 12, 8.5, 1, HI), s = st(166, 206, 5, 20, 17, STONE, { end: 330, base: 216, t: 5 });
    add('st-look-landing', '320 260', 'みてみよう。いえのかいだんのまがるところはさんかくのだんかおどりばか。えきのかいだんで、おどりばまでのだんのかずをかぞえる', `
    ${bg(260, '#f3e2ce')}${box(160, 0, 160, 216, '#d3e0e2')}${box(0, 120, 160, 96, '#d3b283')}${box(0, 116, 160, 5, WHITE)}<path d="M206 0V200M266 0V200M160 60H320" stroke="#c3d2d5" stroke-width="2"/>
    ${a.svg}${box(160, 206, 160, 10, '#98a19c')}${s.body}${box(s.X(4), s.Y(4), 74, 7, '#e0b040')}${box(s.X(4), s.Y(4), 74, 3.5, '#ffd34d')}${[0, 1, 2, 3, 4].map(i => B(n1(s.foot(i)[0] + (i === 4 ? 2 : 2)), n1(s.Y(i) + 19), i + 1, '#a84c39', 14)).join('')}${stand([282, s.Y(4)], 1.2, { ...KID, flip: -1, happy: true, head: 10, armN: [[1, -13], [8, -10], [14, -8]] })}${box(158, 0, 4, 216, WHITE)}
    ${tg(68, 20, 'いえは どっち？', null, null, 13)}${tg(240, 20, 'えきは なんだん？', null, null, 13)}${q(...a.P(22, 18, 58), 13)}
    ${band2(260, 214, 'まがる ところを みて みよう', 'さんかくの だん？ おどりば？', TEAL, 17)}`);
  }

  // まえから みた かいだん。s は はしの せんの いろ（なければ せん なし）
  const face = (cx, y, W, n, h, k, c, line, lk = 0.26) => { let o = '', w = W, Y = y; const F = []; for (let i = 0; i < n; i++) { const H = h * k ** i, x = cx - w / 2; F.push([Y, w, H]); o += box(n1(x), n1(Y - H), n1(w), n1(H), c[i % 2]) + (line ? box(n1(x), n1(Y - H), n1(w), n1(H * lk), line) : ''); Y -= H; w *= k; } return { o, F, Y, w }; };

  // ---------- せんが あると わかる ----------
  {
    const c = ['#a9aca6', '#adb0aa'], A = face(80, 190, 144, 7, 24, 0.9, c, ''), D = face(240, 190, 144, 7, 24, 0.9, c, '#ffd34d', 0.27), sd = (x, F) => [-1, 1].map(s => mt(`M${x + s * 72} 190L${n1(x + s * F.w / 2)} ${n1(F.Y)}h${s * 5}L${x + s * 80} 190Z`, '#7f8782')).join('');
    add('st-n-contrast', '320 256', 'ふみづらのはしを、まわりとあかるさやいろあいがちがういろにして、だんをみわけやすくする', `
    ${bg(256, '#d3dcd9')}<path d="M0 50H320M0 100H320M0 150H320" stroke="#c4cecb" stroke-width="2"/>${sd(80, A)}${A.o}${sd(240, D)}${D.o}${box(0, 190, 320, 20, '#8f938c')}${box(158, 0, 4, 210, WHITE)}
    ${shadow(44, 206, 20, 3)}${back(44, 206, 1.85, { ...BOY })}${shadow(206, 206, 20, 3)}${back(206, 206, 1.85, { ...KID })}
    ${tg(80, 20, 'せん なし', null, null, 14.5)}${tg(240, 20, 'せん あり', null, null, 14.5)}${q(104, 120, 13)}
    ${band2(256, 210, 'だんの はしが わかる', 'まわりと ちがう いろの せん', NAVY, 18)}`);
  }

  // ---------- あかるさ・いろあい・あざやかさ ----------
  {
    const P = [['あかるさ', '#f7f6f2', '#3d3d3b', '#2f2f2d', 'あかるい', 'くらい'], ['いろあい', '#cf5949', '#498acf', '#3b76b5', 'あか', 'あお'], ['あざやかさ', '#f2c21f', '#a89c70', '#94895f', 'あざやか', 'くすむ']];
    add('st-n-hsv', '320 240', 'めいどはあかるさ、しきそうはいろあい、さいどはあざやかさ。どれかがおおきくちがえばさかいめがわかりやすい', `
    ${bg(240, '#dbe3df')}${P.map(([t, e, c, d], i) => { const x = 8 + 104 * i, cx = x + 48; return `<rect x="${x}" y="8" width="96" height="182" rx="8" fill="#c3cfca"/>` + [3, 2, 1, 0].map(j => { const w = 88 - j * 5, y = 184 - (j + 1) * 32; return box(cx - w / 2, y, w, 32, d) + mt(`M${cx - w / 2} ${y + 10}H${cx + w / 2}l-2.500 -12h${-w + 5}z`, c) + box(cx - w / 2, y, w, 10, e); }).join('') + tg(cx, 32, t, null, null, 14); }).join('')}
    ${box(0, 198, 320, 42, NAVY)}${B(160, 225, 'どれかが おおきく ちがうと みえる', WHITE, 16)}`);
  }

  // ---------- 5センチ ----------
  {
    const k = 1.45, tr = 30 * k, ri = 16 * k, ln = 5 * k, x = 14, w = 176; let o = '';
    for (let i = 0; i < 3; i++) { const y = n1(196 - i * (tr + ri)); o += box(x, n1(y - ri), w, n1(ri), '#8b918c') + box(x, n1(y - ri - tr), w, n1(tr), i % 2 ? '#bcc1ba' : '#b7bcb5') + box(x, n1(y - ri - ln), w, n1(ln), '#ffd34d') + box(x, n1(y - ri), w, 2, '#d9a932'); }
    const y1 = n1(196 - ri - ln / 2 - (tr + ri)), K = 11;
    add('st-n-5cm', '320 256', 'だんばなのぜんちょうにわたってせんをつけ、はばは5センチていど、ぜんぶのだんでおなじいろがすすめられている', `
    <defs><clipPath id="st-n-5cm-a"><circle cx="258" cy="98" r="50"/></clipPath></defs>${bg(256, '#d6dfdc')}${box(0, 0, x, 196, '#c2cdc9')}${box(x + w, 0, 8, 196, '#a3aeaa')}${o}${box(0, 196, 320, 14, '#9d9a8c')}
    <path d="M182 ${y1}L232 56M182 ${y1}L232 142" stroke="${WHITE}" stroke-width="2"/><circle cx="182" cy="${y1}" r="8" fill="none" stroke="${RED}" stroke-width="3"/><circle cx="258" cy="98" r="55" fill="${RED}"/><g clip-path="url(#st-n-5cm-a)">${box(200, 40, 120, 82, '#b7bcb5')}${box(200, 122, 120, 40, '#8b918c')}${box(200, 122 - 5 * K, 120, 5 * K, '#ffd34d')}${box(200, 122, 120, 4, '#d9a932')}</g>
    ${dv(228, 122 - 5 * K, 122, RED, 6)}${B(268, 92, '5センチ', INK, 16)}${B(268, 111, 'ていど', INK, 14)}
    ${tg(84, 18, 'まえから みた', null, null, 13)}${tg(262, 22, 'はしの せん', null, null, 12.5)}
    ${band2(256, 210, 'はしから はしまで せん', 'ぜんぶの だんで おなじ いろ', TEAL, 18)}`);
  }

  // ---------- すべりどめに いろ ----------
  {
    const s = st(20, 204, 3, 104, 58, STONE, { end: 330, base: 214, t: 9, r: 7 }), ns = i => { const X = s.X(i), Y = s.Y(i); return mt(`M${X - 1} ${Y - 3}H${X + 42}V${Y + 3}H${X + 8}V${Y + 17}H${X - 1}Z`, '#c96f2c') + mt([0, 1, 2, 3, 4, 5].map(j => `M${X + 3 + j * 6.200} ${Y - 3}l3.100 -4l3.100 4z`).join(''), '#f2a04a') + box(X - 1, Y - 3, 43, 2.500, '#f2a04a'); };
    add('st-n-same-color', '320 256', 'けんちくせっけいひょうじゅんも、ノンスリップやけこみのさきにめだついろをつけるくふうがのぞましいとしている', `
    ${bg(256, '#dfe6e4')}${box(0, 0, 320, 7, '#b5c1bf')}<path d="M0 62H320M0 124H320M100 7V200M214 7V200" stroke="#d0dad8" stroke-width="2"/>${box(0, 204, 320, 10, '#98a19c')}${s.body}${[0, 1, 2].map(ns).join('')}
    ${shoe(s.X(1) + 14, s.Y(1) - 6, 0.9, '#4f7fa8', '#3a6286')}
    ${tg(72, 56, 'すべりどめに いろ', s.X(1) + 5, s.Y(1), 13)}${tg(250, 170, 'めじるしにも なる', s.X(2) + 3, s.Y(2) + 12, 13)}
    ${band2(256, 210, 'すべりどめが めじるしを かねる', 'だんの はしに めだつ いろ', BRN, 16.5)}`);
  }

  // ---------- つきでない かたち ----------
  {
    const C = { side: '#c3b594', riser: '#dccfb0', edge: '#8d7a5a', lite: '#ab9672' }, k = 2.9, h = 16 * k, A = st(20, 190, 3, 58, h, C, { end: 158, base: 204, t: 8, r: 5 }), D = st(182, 190, 3, 58, h, C, { end: 320, base: 204, t: 8, r: 5 });
    const lip = [0, 1, 2].map(i => box(A.X(i) - 13, A.Y(i), 17, 8, RED) + box(A.X(i) - 13, A.Y(i), 17, 3, '#ec8a7c')).join('');
    add('st-n-flush', '320 256', 'だんばながまえにつきでていると、つまずきやすい。つきださないかたちにする', `
    ${bg(256, '#eadfcf')}${box(160, 0, 160, 210, '#d5e3dc')}${box(0, 190, 160, 20, '#b3a27e')}${box(160, 190, 160, 20, '#a5b3a6')}${A.body}${lip}${D.body}${[0, 1, 2].map(i => box(D.X(i), D.Y(i), 14, 4, '#6fbf8b')).join('')}
    ${shoe(A.X(1) - 45, A.Y(1) + 18, 0.52, '#6a98bd', '#4f7fa8', -8, 0)}${shoe(D.X(1) + 5, D.Y(1), 0.52, '#6a98bd', '#4f7fa8', 0, 0)}${box(158, 0, 4, 210, WHITE)}
    ${tg(56, 20, 'つきでる', A.X(2) - 9, A.Y(2) + 3, 14)}${tg(214, 20, 'つきださない', D.X(2) + 3, D.Y(2) + 5, 14)}${ng(136, 184, 14)}${ok(298, 184, 14)}
    ${band2(256, 208, 'でっぱらない かたちに する', 'でっぱると つまずきやすい', MOSS, 17.5)}`);
  }

  // ---------- けこみ 2センチ ----------
  {
    const k = 6.5, X = 124, Yu = 92, Yl = Yu + 16 * k;
    add('st-n-kekomi', '320 250', 'だんとだんのあいだのたちあがりはけこみいたでふさぐ。けこみは2センチいか', `
    ${bg(250, '#dbe6e2')}${box(0, 0, 320, 7, '#b5c6c0')}<path d="M0 50H320M0 108H${X}M60 7V190M200 7V90" stroke="#cad8d3" stroke-width="2"/>
    ${mt(`M${X + 13} ${Yu + 14}H320V${Yl + 30}H${X + 13}Z`, '#8d7257')}<path d="M${X + 60} ${Yu + 14}V210M${X + 130} ${Yu + 14}V210" stroke="#7a614a" stroke-width="10"/>${box(0, Yl + 16, 320, 40, '#7a614a')}
    ${box(X + 2 * k, Yu + 16, 11, Yl - Yu - 16, '#6f9fc6')}${box(X + 2 * k, Yu + 16, 4, Yl - Yu - 16, '#9cc6e4')}
    ${box(0, Yl, X + 24, 18, '#dcb98a')}${box(0, Yl, X + 24, 5, '#f2dfbd')}${box(X, Yu, 200, 18, '#dcb98a')}${box(X, Yu, 200, 5, '#f2dfbd')}${box(X, Yu, 6, 18, '#c49a68')}
    ${shoe(X + 42, Yu, 1.35, '#c9634e', '#a84c39')}
    <path d="M${X} ${Yu + 20}V160M${X + 13} ${Yu + 20}V160" stroke="${RED}" stroke-width="1.500" stroke-dasharray="4 3"/>${dh(X, X + 13, 152, RED, 6)}
    ${tg(56, 128, 'けこみ', X + 1, 152, 14)}${tg(58, 166, '2センチ いか', null, null, 14, '#a84c39')}${tg(232, 162, 'けこみいたで ふさぐ', X + 19, 174, 13)}
    ${box(0, 212, 320, 38, NAVY)}${B(160, 237, 'すきまを ふさいで けこみは 2センチまで', WHITE, 15)}`);
  }

  // ---------- あかり ----------
  {
    const s = st(20, 204, 6, 32, 16, { side: '#a9aea8', riser: '#d5d9d2', edge: '#e0b040', lite: '#ffd34d' }, { end: 226, base: 212, t: 4, r: 3 }), mini = (y, c, w, l, sh) => { const m = [0, 1, 2, 3].map(i => box(n1(240 + i * 17), n1(y + 62 - (i + 1) * 9), 76 - i * 17, (i + 1) * 9, sh) + box(n1(240 + i * 17), n1(y + 62 - (i + 1) * 9), 17, 2.500, l)).join(''); return box(232, y, 88, 70, c) + box(232, y + 62, 88, 8, sh) + m + w; };
    add('st-n-light', '320 256', 'かいだんにはしょうめいをつけ、じゅうぶんなあかるさにして、きょくたんなくらがりやまぶしさをさける', `
    ${bg(256, '#f1ecd6')}${box(0, 0, 228, 14, '#a9b3b0')}${[44, 114, 184].map(x => mt(`M${x - 18} 20H${x + 18}L${x + 46} ${204 - (x - 20) / 32 * 16}H${x - 46}Z`, '#fbe08a').replace('/>', ' opacity=".28"/>') + box(x - 21, 14, 42, 7, '#fffdf0') + box(x - 21, 12, 42, 3, '#8a9691')).join('')}${box(0, 204, 228, 8, '#b3b0a0')}${s.body}
    ${rail([[14, 158], [s.X(5), 78], [228, 72]], [[18, 204], [s.X(2) + 12, s.Y(2)], [s.X(4) + 12, s.Y(4)]], 46, 0.9)}${climb(s.foot(1, 0.3)[0], s.Y(1), 1.3, 32, 16, { ...YEL, happy: true })}
    ${mini(34, '#2f3547', '', '#454c5f', '#383f50')}${mini(134, '#fbf0b8', `<circle cx="276" cy="164" r="34" fill="#fff6cf"/><circle cx="276" cy="164" r="22" fill="#fffdf0"/><path d="M276 136V146M276 182V192M248 164H258M294 164H304M256 144L263 151M296 144L289 151M256 184L263 177M296 184L289 177" stroke="#f2cf6b" stroke-width="3" stroke-linecap="round"/>`, '#fff3b8', '#efe3b0')}${box(228, 0, 4, 212, WHITE)}${box(232, 104, 88, 4, WHITE)}
    ${box(232, 0, 88, 34, '#4a4f66')}${B(276, 23, 'くらすぎ', WHITE, 14)}${box(232, 108, 88, 28, '#b98a2a')}${B(276, 128, 'まぶしすぎ', WHITE, 14)}${ng(304, 50, 9)}${ng(304, 150, 9)}${ok(24, 128 - 78, 12)}
    ${band2(256, 210, 'ちょうど よい あかるさに', 'くらがりも まぶしさも さける', TEAL, 18)}`);
  }
})();
