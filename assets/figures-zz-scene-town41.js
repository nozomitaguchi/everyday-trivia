// 場面の図：まちのなか その41（すべりどめ・かいだんの てすり・ひじょうぐちの はこ）。部品は figures-zz-0kit.js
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
  const rail = (pts, posts, H, k = 1) => `<path d="${posts.map(([x, y]) => `M${n1(x)} ${n1(y)}v${-H}`).join('')}" stroke="#a97b55" stroke-width="${3.5 * k}"/><path d="${pl(pts.map(([x, y]) => [n1(x), n1(y)]))}" stroke="#8a6449" stroke-width="${6 * k}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const face = (cx, y, W, n, h, k, c, line, lk = 0.26) => { let o = '', w = W, Y = y; const F = []; for (let i = 0; i < n; i++) { const H = h * k ** i, x = cx - w / 2; F.push([Y, w, H]); o += box(n1(x), n1(Y - H), n1(w), n1(H), c[i % 2]) + (line ? box(n1(x), n1(Y - H), n1(w), n1(H * lk), line) : ''); Y -= H; w *= k; } return { o, F, Y, w }; };
  const RUN = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
  const G = '#1f9d6b';
  // ひじょうぐちの はこ・いた。(x, y) が中心、72×41 を s ばい。w=しろ（こっち）、f=-1 で ひだりむき、fr='' で わくなし、g は じの いろ、wc は しろの いろ
  const sign = (x, y, s = 1, { w = 0, f = 1, fr = '#7d8d96', g = G, wc = WHITE } = {}) => `<g transform="translate(${x} ${y}) scale(${n1(s * f * 100) / 100} ${s})">${fr ? `<rect x="-39" y="-23" width="78" height="46" rx="4" fill="${fr}"/>` : ''}<rect x="-36" y="-20.500" width="72" height="41" rx="2.500" fill="${w ? wc : g}"/>${w ? `<g transform="translate(-14 1.500)">${RUN(g)}</g><path d="M7 0H28M20 -8L28.500 0L20 8" stroke="${g}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M8 15.500V-15.500H28V15.500" stroke="${wc}" stroke-width="4" fill="none"/><g transform="translate(-11 1.500)">${RUN(wc)}</g>`}</g>`;
  const glow = (id, x, y, rx, ry, c = '#bdf0d2', o = 0.9) => `<defs><radialGradient id="${id}"><stop offset=".35" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
  // とびら。(x, y) が ひだりうえ
  const door = (x, y, w, h, c = ['#8d9ca4', '#b9c6ca', '#a3b2b8']) => box(x - 4, y - 4, w + 8, h + 4, c[0]) + box(x, y, w, h, c[1]) + box(n1(x + w * 0.86), y, n1(w * 0.14), h, c[2]) + box(n1(x + w * 0.16), n1(y + h * 0.12), n1(w * 0.3), n1(h * 0.42), '#dcebee') + `<path d="M${n1(x + w * 0.78)} ${n1(y + h * 0.55)}h-9" stroke="#5d6c75" stroke-width="3.500" stroke-linecap="round"/>`;
  // てすり（まるい ぼう）
  const bar = (d, w = 9, c = ['#8a5f3c', '#b07f52', '#d2a676']) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c[0]}" stroke-width="${w}"/><path transform="translate(0 ${n1(-w * 0.1)})" d="${d}" stroke="${c[1]}" stroke-width="${n1(w * 0.7)}"/><path transform="translate(0 ${n1(-w * 0.22)})" d="${d}" stroke="${c[2]}" stroke-width="${n1(w * 0.2)}"/></g>`;
  const STEEL = ['#74848c', '#a9b8be', '#dfe8eb'];
  // てんじ。cells は 1〜6 の てんの ばんごう
  const br = (x, y, cells, r = 1.6, g = 4.4, p = 13) => mt(cells.map((c, i) => c.map(d => { const X = n1(x + i * p + (d > 3 ? g : 0)), Y = n1(y + ((d - 1) % 3) * g); return `M${n1(X - r)} ${Y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; }).join('')).join(''), INK);
  const NIKAI = [[3, 4, 5, 6], [1, 2], [1, 6], [1, 2]]; // 2かい
  const plate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect width="64" height="40" rx="3" fill="#fffdf8"/><rect x="0" y="36" width="64" height="4" rx="2" fill="#c9d2d4"/>${br(9, 6, NIKAI)}${T(32, 33, '2かい', 13.5, INK, 'middle', 700)}</g>`;
  const tile = (h, c = '#d0dad8', xs = [60, 140, 220, 300]) => `<path d="${[50, 100, 150].filter(y => y < h).map(y => `M0 ${y}H320`).join('')}${xs.map(x => `M${x} 0V${h}`).join('')}" stroke="${c}" stroke-width="2"/>`;
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const NOSE = { side: '#b7bdb8', riser: '#d5d9d2', edge: '#e0b040', lite: '#ffd34d' };

  // ---------- すべりどめの なかみ ----------
  {
    const ex = (p, f, V = [126, -42]) => p.slice(0, -1).map((a, i) => { const b = p[i + 1]; return f[i] ? mt(pl([a, b, [b[0] + V[0], b[1] + V[1]], [a[0] + V[0], a[1] + V[1]]]) + 'Z', f[i]) : ''; }).join('');
    const bp = [[60, 134], [60, 122], [70, 122], [70, 130], [138, 130], [138, 122], [152, 122], [152, 158], [142, 158], [142, 134]], z = [[72, 74], [72, 66]]; for (let i = 0; i < 6; i++) z.push([n1(77.3 + i * 10.7), 59], [n1(82.7 + i * 10.7), 66]); z.push([136, 74]);
    add('st-n-nonslip', '320 240', 'ノンスリップは、ステンレスやアルミのほんたいに、ごうせいじゅしのタイヤというぶひんをはめこんだすべりどめ', `
    ${bg(240, '#dfe6e4')}${tile(150)}${mt('M0 134H142L268 92H0Z', '#c9cfc9')}${mt('M142 134L268 92V166L142 208Z', '#a3aca6')}${mt('M0 134H142V208H0Z', '#8d9691')}${mt('M142 208L268 166H320V208Z', '#c3c8c1')}${[[20, 150], [54, 176], [92, 158], [118, 188], [36, 194], [76, 192]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#a3aca6"/>`).join('')}
    ${ex(bp, [0, '#eef3f4', '#93a3aa', '#b9c6cb', 0, '#eef3f4', '#a5b4ba'])}${mt(pl(bp) + 'Z', '#6f8089')}
    ${ex(z, z.map((_, i) => i === z.length - 2 ? '#a5551f' : i ? i % 2 ? '#f2a04a' : '#c96f2c' : 0))}${mt(pl(z) + 'Z', '#a5551f')}
    <path d="M104 84V108M97 101l7 9l7 -9M212 48V68M205 61l7 9l7 -9" stroke="${BLU}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tg(82, 24, 'タイヤ（じゅし）', 142, 44, 14)}${tg(238, 150, 'ほんたい', 180, 136, 14)}${tg(238, 176, 'ステンレス・アルミ', null, null, 12.5)}
    ${cap(240, 204, 'ほんたいに タイヤを はめこむ', BRN, 17)}`);
  }

  // ---------- さんかくの もよう ----------
  {
    const tri = [0, 1].map(r => [...Array(12)].map((_, i) => { const x = 10 + i * 26 - (r ? 13 : 0), y = 138 + r * 26; return [x, y]; })).flat().concat([[309, 164]]);
    const sole = (x, r) => at(x, 62, r, 1, `<ellipse cy="4" rx="25" ry="46" fill="#2a2924" opacity=".15"/>` + mt('M-20 -60H20V-8H-20Z', PT) + mt('M-22 -14Q-24 -34 0 -34T22 -14Q26 16 20 36Q12 52 0 52T-20 36Q-26 16 -22 -14Z', '#fffdf8') + mt('M-19 -14Q-20 -30 0 -30T19 -14Q22 14 17 33Q10 47 0 47T-17 33Q-22 14 -19 -14Z', '#6a98bd') + mt('M-16 -60H16V-14Q8 -4 0 -4T-16 -14Z', PT) + `<path d="M-9 4H9M-10 12H10M-9 20H9" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`);
    add('st-n-delta', '320 244', 'じゅしのタイヤのうえには、すべりどめのききめがたかいさんかくのデルタもようがある', `
    ${bg(244, '#c3c9c3')}${mt([[30, 24], [270, 40], [292, 90], [44, 96], [236, 20], [98, 14], [16, 60]].map(([x, y]) => `M${x} ${y}h4v3h-4z`).join(''), '#a9b1aa')}${box(0, 116, 320, 78, '#93a3aa')}${box(0, 116, 320, 5, '#eef3f4')}${box(0, 184, 320, 10, '#dfe8eb')}${box(0, 126, 320, 54, '#c96f2c')}${box(0, 126, 320, 3, '#a5551f')}
    ${mt(tri.map(([x, y]) => `M${x - 10} ${y + 10}l10 -19l10 19z`).join(''), '#a5551f')}${mt(tri.map(([x, y]) => `M${x - 10} ${y + 8}l10 -19l10 19z`).join(''), '#f2a950')}${mt(tri.map(([x, y]) => `M${x - 10} ${y + 8}l10 -19v19z`).join(''), '#fbc57c')}
    ${sole(110, -4)}${sole(166, 4)}
    ${tg(264, 24, 'うえから みた', null, null, 13)}${tg(255, 88, 'さんかくの もよう', 257, 137, 13)}${tg(42, 88, 'タイヤ', 28, 132, 13.5)}
    ${cap(244, 204, 'さんかくの もようで すべりにくい', BRN, 17)}`);
  }

  // ---------- くらいと ひかる ----------
  {
    const s = face(160, 192, 210, 7, 23, 0.89, ['#2c3a4c', '#314053'], '#a8f5b6', 0.2);
    add('st-n-glow', '320 244', 'ていでんなどでくらくなったときにひかるちくこうタイプもある', `
    ${bg(244, '#1d2838')}${box(0, 0, 320, 12, '#172030')}${mt(`M55 192L${n1(160 - s.w / 2)} ${n1(s.Y)}V0H0V192ZM265 192L${n1(160 + s.w / 2)} ${n1(s.Y)}V0H320V192Z`, '#243145')}${glow('st-n-glow-g', 160, 126, 150, 96, '#a8f5b6', 0.24)}<rect x="124" y="10" width="72" height="9" rx="3" fill="#56657a"/>
    ${s.o}${s.F.map(([Y, w, h]) => box(n1(160 - w / 2 - 3), n1(Y - h - 2), n1(w + 6), n1(h * 0.2 + 5), '#a8f5b6').replace('/>', ' opacity=".22"/>')).join('')}${box(0, 192, 320, 14, '#18212f')}
    ${back(40, 203, 2.5, { top: '#4a6d86', bottom: '#2b3647', hair: '#2f2a2a', skin: '#b59c86', arm: [[-8.6, -13.5], [9.5, -14]] })}${back(76, 203, 1.6, { top: '#8a5f68', bottom: '#33475c', hair: '#3f302a', skin: '#b59c86', arm: [[-8, -19], [8.6, -13.5]] })}
    ${tg(262, 40, 'ていでん', 194, 15, 13)}${tg(270, 104, 'ひかる せん', 224, n1(s.F[2][0] - s.F[2][2] + 2), 13)}
    ${cap(244, 206, 'くらく なると ひかる', '#2f6b4f', 18)}`);
  }

  // ---------- 2014ねんの きまり ----------
  {
    const s = st(16, 204, 5, 34, 19, STONE, { end: 330, base: 212, t: 5 }), dots = (x0, x1, y0, y1, n, r) => [...Array(n)].map((_, i) => `M${n1(x0 + (i * 0.7549 % 1) * (x1 - x0))} ${n1(y0 + (i * 0.5698 % 1) * (y1 - y0))}h${r}v${r}h${-r}z`).join('');
    const lens = (x, y, id, p) => `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="35"/></clipPath></defs><circle cx="${x}" cy="${y}" r="39" fill="${ORG}"/><g clip-path="url(#${id})">${p}</g>`;
    add('st-n-2014', '320 250', '2014ねんのこくじでも、ふみづらをざらざらにするか、すべりにくいざいりょうにすることがじょうけん', `
    ${bg(250, '#f1e6c9')}${box(0, 0, 320, 6, '#d9c89c')}${box(0, 204, 320, 8, '#b9ab86')}${s.body}${mt([0, 1, 2, 3, 4].map(i => [...Array(i === 4 ? 22 : 7)].map((_, j) => `M${n1(s.X(i) + 1 + j * 4.7)} ${s.Y(i)}l1.700 -3l1.700 3z`).join('')).join(''), '#6f7f78')}
    ${climb(s.foot(0, 0.35)[0], s.Y(0), 1.35, 34, 19, { ...BOY, happy: true, ex: '<path d="M-6 -17H-12Q-15 -10 -12 -1H-6Z" fill="#b5503c"/><path d="M-6 -17H-12Q-13.500 -13 -13.500 -9H-6Z" fill="#c9634e"/>' })}
    ${lens(180, 60, 'st-n-2014-a', box(140, 20, 80, 80, '#c9c2ae') + mt(dots(142, 218, 22, 98, 60, 4), '#8f866f') + mt(dots(145, 218, 25, 98, 40, 3), '#efe8d6'))}${lens(274, 60, 'st-n-2014-b', box(230, 20, 90, 80, '#6b9a86') + `<path d="${[...Array(12)].map((_, i) => `M${200 + i * 13} 100l80 -80M${200 + i * 13} 20l80 80`).join('')}" stroke="#4f7d6a" stroke-width="3"/>`)}
    ${B(227, 66, 'か', INK, 15)}${tg(180, 116, 'ざらざら', 180, 97, 13)}${tg(238, 140, 'すべりにくい ざいりょう', 274, 97, 12)}
    <rect x="12" y="16" width="88" height="34" rx="6" fill="${NAVY}"/>${B(56, 39, '2014ねん', GOLD, 16.5)}${B(246, 190, 'ふみづら', '#3f4a46', 14)}
    ${cap(250, 212, 'あしを のせる めんを すべりにくく', NAVY, 16.5)}`);
  }

  // ---------- みてみよう だんばな ----------
  {
    const s = st(128, 206, 6, 28, 19, NOSE, { end: 330, base: 214, t: 6, r: 4 });
    add('st-look-nosing', '320 256', 'みてみよう。えきのかいだんで、だんばなのせんがぜんぶのだんでおなじいろか、なにいろか、どれくらいのふとさかをみる', `
    ${bg(256, '#dbe5e8')}${tile(206, '#cbd8dc', [100, 180, 260])}${box(0, 0, 320, 10, '#aebdc2')}${box(0, 206, 320, 8, '#8f9a98')}${st(128, 206, 6, 28, 19, STONE, { end: 330, base: 214, t: 6, r: 4 }).body}${mt([0, 1, 2, 3, 4, 5].map(i => `M${s.X(i)} ${s.Y(i)}h10v6h-10z`).join(''), '#ffd34d')}
    ${shadow(66, 208, 28, 4)}${stand([66, 206], 1.95, { ...KID, happy: true, armN: [[1, -13], [6, -11], [10, -16]] })}<path d="M94 122L${s.X(0) - 4} ${s.Y(0) - 3}M94 118L${s.X(4) - 5} ${s.Y(4) - 3}" stroke="${ORG}" stroke-width="2" stroke-dasharray="4 4"/>
    ${tg(82, 30, 'おなじ いろ？', null, null, 14)}${tg(74, 58, 'なにいろ？', null, null, 14)}${tg(226, 40, 'どれくらい ふとい？', s.X(4) + 5, s.Y(4) + 3, 14)}
    ${band2(256, 210, 'せんを くらべて みよう', 'かいだんの てまえで とまって みる', TEAL, 17)}`);
  }

  // ---------- 2000ねんから ----------
  {
    const s = face(150, 204, 140, 8, 21, 0.9, ['#c79a68', '#cfa473'], '#e9cda0', 0.3), K = s.w / 140, tx = n1(150 + s.w / 2), ty = n1(s.Y), lx = n1(150 - s.w / 2);
    add('st-hr-2000', '320 256', '2000ねんのかいせいから、かいだんにはすくなくともかたがわにてすりをつけ、てすりのないがわにはかべなどをつける', `
    ${bg(256, '#f6ecd9')}${mt(`M0 0H${lx}V${ty}L80 204H0Z`, '#dfcdae')}${mt(`M${lx - 5} ${ty}L80 204H70L${lx - 9} ${ty}Z`, '#fffdf8')}${box(232, 40, 70, 66, '#fffdf8')}${box(237, 45, 60, 56, '#bfe0ec')}<path d="M267 45V101" stroke="#fffdf8" stroke-width="4"/>${box(0, 204, 320, 10, '#d3b283')}${mt(`M220 204L${tx} ${ty}H320V204Z`, '#ead9bb')}${s.o}
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const [Y, w] = s.F[i], k = 0.9 ** i, x = n1(150 + w / 2); return `M${x} ${n1(Y)}v${n1(-88 * k)}`; }).join('')}" stroke="#a97b55" stroke-width="3.500"/>${mt(`M214 113L${n1(tx - 2)} ${n1(ty - 88 * K)}h4L226 113V121L214 121Z`, '#8a6449')}${box(213, 108, 14, 100, '#8a6449')}${box(213, 108, 5, 100, '#a97b55')}
    ${back(182, 206, 2.8, { ...GRN, arm: [[-8.6, -13.5], [11.5, -28.5]] })}
    ${tg(38, 116, 'かべ', 84, 132, 14.5)}${tg(270, 138, 'てすり', 221, 128, 14.5)}
    <rect x="10" y="12" width="114" height="30" rx="6" fill="${NAVY}"/>${B(67, 33, '2000ねん から', GOLD, 14.5)}
    ${band2(256, 210, 'かたがわには かならず てすり', 'ない がわには かべなど', NAVY, 17)}`);
  }

  // ---------- 2さいの じこ ----------
  {
    const s = st(176, 122, 6, 26, 14, WOOD, { end: 330, base: 130, t: 4, r: 3 }), u = 1.24;
    add('st-hr-kids', '320 262', '2023ねん、とうきょうの2さいのこどものじこは、ころぶ・おちるのどちらもかいだんがいちばんおおかった。ころぶ36にん、おちる135にん', `
    ${bg(262, '#f3e6d6')}${win(26, 40, 54, 44)}${box(0, 122, 320, 14, '#d3b283')}${s.body}<path d="M182 122V84M234 94V56M286 66V28" stroke="#a97b55" stroke-width="4"/>${bar('M170 85H182L320 10.700', 7)}
    ${shadow(150, 124, 40, 4)}${stand([126, 122], 1.5, { top: '#5f9f7f', bottom: '#6b5a4c', head: 10, armN: [[1, -13], [7, -8], [12, -5]] })}${stand([158, 122], 0.95, { ...YEL, happy: true, armN: [[1, -13], [7, -16], [15, -20]] })}
    ${tg(116, 18, '2さいの じこ（とうきょう 2023ねん）', null, null, 11.5)}
    ${box(0, 136, 320, 84, '#e7d3b0')}${T(40, 165, 'おちる', 15, INK, 'middle', 700)}${T(40, 203, 'ころぶ', 15, INK, 'middle', 700)}
    ${box(76, 146, 135 * u, 27, '#a84c39')}${box(76, 146, 135 * u, 21, RED)}${box(76, 184, n1(36 * u), 27, '#b5702a')}${box(76, 184, n1(36 * u), 21, ORG)}<path d="M76 142V215" stroke="${INK}" stroke-width="2"/>
    ${B(284, 167, '135にん', '#a84c39', 17)}${B(158, 204, '36にん', '#8a5218', 17)}
    ${cap(262, 220, 'どちらも かいだんが いちばん', NAVY, 17.5)}`);
  }

  // ---------- りょうがわに ----------
  {
    const s = face(160, 204, 190, 8, 20, 0.9, ['#a9aca6', '#b1b4ae'], '#ffd34d', 0.24), K = s.w / 190, side = d => { const x = 160 + d * 99, X = 160 + d * (s.w / 2 + 4), L = n1(s.Y); return mt(`M${160 + d * 95} 204L${n1(160 + d * s.w / 2)} ${L}h${n1(d * 8)}L${160 + d * 114} 204Z`, '#7f8782') + `<path d="${[0, 0.42, 0.75, 1].map(t => { const g = 1 - t * (1 - K); return `M${n1(x + (X - x) * t)} ${n1(204 + (s.Y - 204) * t)}v${n1(-66 * g)}`; }).join('')}" stroke="#74848c" stroke-width="4.500"/>` + mt(`M${x - 6} 134H${x + 6}L${n1(X + 2.5)} ${n1(s.Y - 68 * K)}h-5Z`, '#a9b8be') + `<rect x="${x - 8}" y="128" width="16" height="17" rx="7" fill="#74848c"/><rect x="${x - 8}" y="128" width="16" height="11" rx="5.500" fill="#dfe8eb"/>`; };
    add('st-hr-both', '320 244', 'えきなどのきじゅんでは、かいだんのりょうがわにてすりをつける', `
    ${bg(244, '#d5e0e3')}${tile(204, '#c5d3d7', [40, 280])}${box(0, 0, 320, 14, '#aebdc2')}${box(90, 5, 140, 5, '#fffdf0')}${box(0, 204, 320, 10, '#8f938c')}${s.o}${side(-1)}${side(1)}
    ${back(232, 208, 2.4, { ...YEL, arm: [[-8.6, -13.5], [10, -29]] })}${back(90, 208, 2.7, { ...BOY, arm: [[-10, -26], [8.6, -13.5]] })}
    ${tg(54, 40, 'てすり', 101, 82, 15)}${tg(266, 40, 'てすり', 219, 82, 15)}${tg(160, 30, 'まえから みた', null, null, 12)}${ok(160, 176, 15)}
    ${cap(244, 208, 'みぎにも ひだりにも てすり', TEAL, 18)}`);
  }

  // ---------- 85センチと 65センチ ----------
  const mark = (x, y0, y1, c) => dv(x, y0, y1, c, 6);
  {
    const y = 204, a = y - 85, b = y - 65;
    add('st-hr-2heights', '320 248', '2だんのてすりは、うえが85センチていど、したが65センチていど。おとなとこども', `
    ${bg(248, '#dce7e4')}${tile(204, '#ccdad6', [150, 310])}${box(0, 0, 320, 8, '#b5c6c0')}${box(0, 204, 320, 8, '#98a19c')}<path d="M130 ${a}V204M308 ${a}V204" stroke="#8d9ca4" stroke-width="5"/>${bar(`M118 ${a + 3.5}H330`, 7)}${bar(`M118 ${b + 3.5}H330`, 7)}
    ${shadow(178, 206, 30, 4)}${shadow(262, 206, 22, 3)}${stand([174, y], 165 / 54.8, { ...GRN, armN: [[1, -13], [6, -9.5], [11, -9.8]] })}${stand([256, y], 105 / 54.8, { ...KID, happy: true, armN: [[1, -13], [6, -13.5], [11, -15.4]] })}
    ${mark(26, a, y, RED)}${mark(96, b, y, BLU)}<path d="M32 ${a}H118M102 ${b}H118" stroke="#5d6c75" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${tg(50, 98, '85センチ', null, null, 14.5, RED)}${tg(80, 168, '65センチ', null, null, 14.5)}${tg(236, 36, 'おとな', 198, 52, 13.5)}${tg(280, 78, 'こども', 262, 104, 13.5)}
    ${cap(248, 210, 'たかさは だいたい 85と 65センチ', NAVY, 17)}`);
  }

  // ---------- こどもに あう たかさ ----------
  {
    const k = 1.3, y = 196, P = (x0, h, lo, hi, o, c) => { const s = h * k / 54.8, L = n1(y - lo * k), H = n1(y - hi * k), m = n1((L + H) / 2), hy = n1(19.3 - (y - m) / s); return `<path d="M${x0 + 140} ${m}V${y}M${x0 + 8} ${m}V${y}" stroke="#8a6449" stroke-width="5"/>` + bar(`M${x0 + 2} ${m}H${x0 + 146}`, n1(L - H), undefined) + shadow(x0 + 52, y + 2, 26, 3) + stand([x0 + 52, y], n1(s * 100) / 100, { ...o, happy: true, armN: [[1, -13], [6, n1((hy - 12) / 2)], [10.5, n1(hy - 1)]] }) + mark(x0 + 118, m, y, c); };
    add('st-hr-kidheight', '320 256', 'しんちょう100から109センチのこどもには60から65センチ、110から129センチには70から75センチのてすりがあう', `
    ${bg(256, '#cde5ec')}${cloud(142, 22, 0.6)}${mt('M0 120Q60 96 130 114T320 100V210H0Z', '#a9c9a0')}${[[138, 92, 18], [170, 88, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7fae7c"/><circle cx="${x - 5}" cy="${y - 6}" r="${r / 2}" fill="#9cc496"/>`).join('')}${box(0, 196, 320, 16, '#c9b98f')}
    ${P(6, 105, 60, 65, KID, BLU)}${P(168, 120, 70, 75, BOY, RED)}
    ${[[116, '60〜65'], [276, '70〜75']].map(([x, t]) => tg(x, 146, t, null, null, 14.5) + tg(x, 167, 'センチ', null, null, 12.5)).join('')}
    ${box(0, 208, 320, 48, MOSS)}${B(80, 229, 'せの たかさ', GOLD, 13)}${B(240, 229, 'せの たかさ', GOLD, 13)}${B(80, 248, '100〜109センチ', WHITE, 15.5)}${B(240, 248, '110〜129センチ', WHITE, 15.5)}<path d="M160 212V252" stroke="#8fae8c" stroke-width="2"/>`);
  }

  // ---------- はしが 60センチ ----------
  {
    const k = 0.9, w = 30 * k, h = 16 * k, X = 150, Y = 148, s = st(X - 3 * w, Y + 4 * h, 4, w, h, STONE, { end: 330, base: 216, t: 5 }), ry = n1(Y - 85 * k), e = X + 60 * k, sl = h / w;
    add('st-hr-60', '320 256', 'てすりのはしは、かいだんがおわってもたいらに60センチくらいのびる。おとしよりの1ぽぶん', `
    ${bg(256, '#dfe6e4')}${tile(206, '#d0dad8', [50, 130, 250])}${box(0, 0, 320, 8, '#b5c1bf')}${s.body}${box(0, 205.6, 69, 10, '#98a19c')}
    <path d="M${X + 6} ${ry}V${Y}M${n1(X - 2 * w + 6)} ${n1(ry + 2 * h)}V${n1(Y + 2 * h)}" stroke="#8d9ca4" stroke-width="4.500"/>${bar(`M${X - 104} ${n1(ry + 3 + 104 * sl)}L${X} ${ry + 3}H${e - 5}Q${e + 1} ${ry + 3} ${e + 1} ${ry + 9}V${ry + 20}`, 7.5)}
    ${shadow(X + 29, Y + 2, 34, 4)}${kid(X + 27, Y - 19.3 * 2.46, 2.46, { top: '#8a78a8', bottom: '#5d5a66', hair: '#d3d2ce', hat: 'bun', legN: [[1, 0], [7, 8], [10, 17]], legF: [[-1, 0], [-5, 9], [-11, 17]], armN: [[1, -13], [0, -8], [4, -11.5]] })}
    <path d="M${X} ${Y + 6}V180M${e} ${Y + 6}V180" stroke="${RED}" stroke-width="1.500" stroke-dasharray="4 3"/>${dh(X, e, 172, RED, 6)}${B(X + 27, 197, '60センチ', '#a84c39', 16)}
    ${tg(52, 60, 'てすり', 90, n1(ry + 2 + 60 * sl), 13.5)}${tg(258, 104, 'たいらに のびる', e - 7, ry + 2, 13)}${tg(256, 34, 'おとしより', 188, 20, 13)}
    ${cap(256, 214, 'おとしよりの 1ぽぶん のびて いる', PLUM, 17)}`);
  }

  // ---------- はしは したへ ----------
  add('st-hr-end', '320 250', 'てすりのはしは、ふくなどがひっかからないように、したへなめらかにまげる', `
    ${bg(250, '#e9e2d2')}${tile(204, '#dcd3bf', [70, 170, 270])}${box(0, 0, 320, 8, '#c9bd9f')}${box(0, 204, 320, 10, '#a99f88')}
    <path d="M40 98V122M112 98V122" stroke="#8d9ca4" stroke-width="6"/><path d="M30 122h20M102 122h20" stroke="#74848c" stroke-width="6" stroke-linecap="round"/>${bar('M-10 92H140Q176 92 176 128V152', 20)}
    <path d="M136 66Q200 66 202 124V140" stroke="${BLU}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M193 136h18l-9 13z" fill="${BLU}"/>
    ${shadow(256, 206, 36, 5)}${kid(252, 142, 3.2, { ...GRN, flip: 1, coat: '#d98a3c', top: '#d98a3c', skirt: '#d98a3c', hair: '#6b4a35', long: true, legN: [[1, 0], [6, 9], [7, 17]], legF: [[-1, 0], [-4, 9], [-8, 17]], armN: [[-1, -13], [-5, -6], [-9, -1]] })}
    ${tg(84, 50, 'したへ なめらかに', 152, 88, 14)}${tg(110, 176, 'ひっかからない', null, null, 14)}${ok(30, 176, 14)}
    ${cap(250, 212, 'ふくが ひっかからない かたち', BRN, 17.5)}`);

  // ---------- てんじを はる ところ ----------
  {
    const s = st(104, 196, 5, 25, 15, STONE, { end: 330, base: 214, t: 4 }), Yt = s.Y(4), H = 55, blk = (x, y) => box(x, y, 34, 5, '#e0b040') + mt([0, 1, 2, 3, 4].map(i => `M${x + 2 + i * 6.500} ${y}q2 -4 4 0z`).join(''), '#ffd34d'), sm = (x, y) => `<rect x="${x}" y="${y}" width="24" height="13" rx="2" fill="#fffdf8"/>${br(x + 4, y + 3.5, NIKAI, 0.9, 2.6, 5.4)}`;
    add('st-hr-braille-pos', '320 254', 'てんじは、かいだんのうえとしたのてんじょうブロックのちかくの、てすりのたいらなぶぶんにはる。もじもいっしょにかく', `
    ${bg(254, '#e4ebe8')}${box(0, 0, 320, 8, '#b9c7c2')}${tile(196, '#d5dfdb', [80, 160, 240])}${box(0, 196, 320, 18, '#a5aca4')}${s.body}${blk(56, 196)}${blk(222, Yt)}
    <path d="M22 ${196 - H}V196M100 ${196 - H}V196M208 ${Yt - H}V${Yt}M296 ${Yt - H}V${Yt}" stroke="#8d9ca4" stroke-width="4"/>${bar(`M10 156Q8 ${196 - H} 20 ${196 - H}H80L204 ${Yt - H}H300Q312 ${Yt - H} 310 ${Yt - H + 15}`, 13)}${sm(40, 196 - H - 7)}${sm(238, Yt - H - 7)}
    <path d="M52 133L24 88H128Z" fill="${WHITE}" opacity=".75"/><rect x="16" y="20" width="120" height="78" rx="8" fill="${ORG}"/>${plate(21, 25, 1.72)}
    ${tg(176, 34, 'てんじ', 118, 42, 13.5)}${tg(172, 74, 'もじ', 117, 74, 13.5)}
    <g class="lb"><path d="M230 184L240 ${Yt + 2}" stroke="${INK}" stroke-width="1.300"/><circle cx="240" cy="${Yt + 2}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tg(196, 184, 'てんじょう ブロック', 78, 197, 12.5)}
    ${cap(254, 214, 'うえと したの たいらな ところに はる', TEAL, 16.5)}`);
  }

  // ---------- てんじの きかく ----------
  add('st-hr-jis', '320 244', 'てんじのかきかたは、てんじのひょうじのしかたのきかくにあわせる', `
    ${bg(244, '#ece2cf')}${box(0, 176, 320, 34, '#c9a27c')}${box(0, 176, 320, 4, '#dcb98a')}
    ${[10, 68.5, 127].map((y, i) => box(0, y - 10, 180, 58.6, ['#dbe6ea', '#dfe9d8', '#f0dcd0'][i]) + bar(`M-10 ${y + 19}H196`, 25, [STEEL, undefined, STEEL][i]) + plate(56, n1(y - 0.5), 1)).join('')}${box(180, 0, 12, 176, '#d8c9ab')}${box(192, 0, 128, 176, '#f3ead8')}
    ${mt('M214 40H302Q306 40 306 44V142H214Z', '#2f5f87')}${box(218, 137, 84, 8, '#f7ecd0')}${mt('M210 40H296Q300 40 300 44V138H210Z', BLU)}${box(210, 40, 9, 98, '#2f5f87')}<rect x="226" y="52" width="66" height="26" rx="3" fill="${WHITE}"/>${B(259, 71, 'きかく', INK, 16)}${B(259, 100, 'てんじの', WHITE, 14)}${B(259, 120, 'かきかた', WHITE, 14)}
    <path d="M206 90H156" stroke="${ORG}" stroke-width="7" stroke-linecap="round"/><path d="M146 90l15 -10v20z" fill="${ORG}"/>
    ${cap(244, 202, 'どこでも おなじ かきかたで', NAVY, 18)}`);

  // ---------- みてみよう てすり ----------
  {
    const k = 1.22, y = 206, a = n1(y - 85 * k), b = n1(y - 65 * k), s = st(206, y, 4, 36, 19.5, STONE, { end: 330, base: 214, t: 5 }), sl = 19.5 / 36, r = h => bar(`M12 ${h + 16}V${h + 10}Q12 ${h} 22 ${h}H170L330 ${n1(h - 160 * sl)}`, 8.5);
    add('st-look-handrail', '320 256', 'みてみよう。てすりが1ぽんか2ほんか、したのてすりがじぶんのからだのどのあたりか、はしのてんじにもじもあるかをみる', `
    ${bg(256, '#dde7ea')}${tile(206, '#cddadd', [90, 170, 250])}${box(0, 0, 320, 8, '#aebdc2')}${box(0, 206, 320, 8, '#8f9a98')}${s.body}<path d="M160 ${a}V206M278 ${n1(a - 108 * sl)}V${s.Y(1)}M30 ${a}V206" stroke="#8d9ca4" stroke-width="5"/>${r(a + 4)}${r(b + 4)}
    <rect x="34" y="${a - 7}" width="40" height="21" rx="2.500" fill="#fffdf8"/>${br(41, a - 2, NIKAI, 1.3, 3.8, 9)}
    ${shadow(118, 208, 26, 4)}${stand([114, y], 2.5, { ...KID, head: 6, armN: [[1, -13], [7, -12], [12, -11.5]] })}<path d="M136 ${b + 4}H92" stroke="${RED}" stroke-width="3" stroke-dasharray="4 4"/>
    ${tg(64, 28, 'もじも ある？', 56, a - 7, 14)}${tg(230, 28, '1ぽん？ 2ほん？', 262, n1(a + 4 - 92 * sl), 14)}${tg(226, 164, 'からだの どのあたり？', 132, b + 4, 13.5)}
    ${band2(256, 210, 'したの てすりは どこまで くる？', 'よそうして から みて みよう', TEAL, 16.5)}`);
  }

  // ---------- なかから ひかる はこ ----------
  add('exit-what-lamp', '320 250', 'ゆうどうとうは、なかにあかり（エルイーディー）とでんちがはいっていて、うちがわからひかるはこ', `
    ${bg(250, '#e6dfd0')}${box(0, 0, 320, 16, '#f8f4e8')}${box(0, 16, 320, 4, '#d2c9b5')}${box(78, 0, 6, 34, '#8d9ca4')}${box(216, 0, 6, 34, '#8d9ca4')}
    ${mt('M40 34H260V146H40Z', '#6f8089')}${mt('M48 42H252V138H48Z', '#dfe8eb')}${box(48, 42, 204, 8, '#b9c6cb')}${mt('M58 62H240L256 112H42Z', '#fbf3c0').replace('/>', ' opacity=".9"/>')}<rect x="56" y="50" width="188" height="13" rx="4" fill="#7d8d96"/>${mt([...Array(12)].map((_, i) => `M${63 + i * 15} 53h9v8h-9z`).join(''), '#ffe98a')}
    <rect x="58" y="108" width="62" height="22" rx="4" fill="#4a4f5c"/><rect x="58" y="108" width="62" height="8" rx="4" fill="#6b7280"/><rect x="120" y="114" width="6" height="10" rx="2" fill="#8d9ca4"/><rect x="64" y="110" width="12" height="18" fill="${ORG}"/><path d="M112 108V63" stroke="${RED}" stroke-width="3" fill="none"/>
    ${glow('exit-what-lamp-g', 206, 160, 108, 62, '#a9ecc6', 0.95)}<path d="M40 146L122 200M260 34L290 122" stroke="#a99a7c" stroke-width="2" stroke-dasharray="4 4"/>${sign(206, 158, 2.05)}
    ${tg(284, 46, 'あかり', 238, 57, 14)}${tg(40, 170, 'でんち', 84, 120, 14)}
    ${cap(250, 212, 'なかから ひかる はこ', '#1b7a55', 18)}`);

  // ---------- いたや シール ----------
  add('exit-what-sign', '320 252', 'ゆうどうひょうしきは、おなじマークをかいたひからないいたやシール。くらいところでひかるちっこうしきもある', `
    ${bg(252, '#efe6d3')}${box(0, 172, 160, 40, '#c2b294')}${box(0, 168, 160, 6, '#a99a7c')}${box(160, 0, 160, 212, '#1f2a3a')}${box(160, 172, 160, 40, '#182130')}${box(160, 168, 160, 6, '#2d3a4d')}
    ${mt('M16 48H148V126H16Z', '#2a2924').replace('/>', ' opacity=".12"/>')}${sign(80, 84, 1.75, { fr: '' })}${mt('M143 119.900L143 104L127 119.900Z', '#efe6d3')}${mt('M143 104L127 119.900L125 102Z', '#dfe8eb')}
    ${shadow(78, 206, 18, 3)}${stand([78, 204], 1.28, { ...KID, happy: true, armN: [[1, -13], [7, -14], [12, -20]] })}
    ${glow('exit-what-sign-g', 240, 84, 86, 66, '#b8f59a', 0.6)}${sign(240, 84, 1.75, { fr: '', g: '#1f8f5c', wc: '#d8ffb0' })}${stand([240, 204], 1.28, { top: '#4a6d86', bottom: '#2b3647', hair: '#33302d', armN: [[1, -13], [3, -7], [5, -2]] })}
    ${tg(80, 24, 'いた・シール', null, null, 14.5)}${tg(240, 24, 'ちっこうしき', null, null, 14.5)}
    ${box(0, 210, 160, 42, BRN)}${box(160, 210, 160, 42, '#2f6b4f')}${B(80, 237, 'ひからない', WHITE, 17)}${B(240, 237, 'くらいと ひかる', WHITE, 17)}`);

  // ---------- 3しゅるい ----------
  {
    const seat = (x, y, s) => at(x, y, 0, s, `<rect x="-11" y="-22" width="22" height="24" rx="5" fill="#8f3f36"/><rect x="-9" y="-20" width="18" height="17" rx="4" fill="#b5503c"/><rect x="-11" y="-3" width="22" height="8" rx="3" fill="#c9634e"/>`);
    add('exit-three-kinds', '320 250', 'ゆうどうとうは3しゅるい。ひなんぐちゆうどうとうはみどり、つうろゆうどうとうはしろとやじるし、きゃくせきゆうどうとうはげきじょうのきゃくせき', `
    ${bg(250, '#ece4d3')}${box(0, 160, 107, 48, '#c2b294')}${glow('exit-three-kinds-g', 53, 50, 54, 40)}${door(30, 82, 46, 80)}${sign(53, 50, 0.98)}
    ${box(107, 0, 107, 208, '#e2dccb')}${box(107, 160, 107, 48, '#b9a98a')}${mt('M107 0H138V178L107 208Z', '#cfc5ae')}${mt('M138 0H146V170L138 178Z', '#b3a88e')}${sign(178, 64, 0.8, { w: 1 })}${stand([172, 180], 1.2, { ...BOY, happy: true, legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 9], [-7, 16]] })}
    ${box(214, 0, 106, 208, '#3b3444')}${mt('M214 0H226V90H214ZM308 0H320V90H308Z', '#8f3f36')}${box(230, 14, 74, 44, '#e9e4d4')}${mt('M252 84H282L304 208H230Z', '#4d4558')}
    ${[[88, 0.62, 0], [118, 0.8, 1], [156, 1.05, 2]].map(([y, s, i]) => [-1, 1].map(d => seat(267 + d * (28 + i * 5), y + 14, s)).join('') + [-1, 1].map(d => `<ellipse cx="${267 + d * (12 + i * 3)}" cy="${y + 18}" rx="${8 + i * 2}" ry="${3 + i}" fill="#e6f7b8" opacity=".55"/><ellipse cx="${267 + d * (12 + i * 3)}" cy="${y + 17}" rx="${3 + i * 0.7}" ry="2.200" fill="#fdffe0"/>`).join('')).join('')}
    <path d="M107 0V208M214 0V208" stroke="${WHITE}" stroke-width="4"/>
    ${box(0, 184, 107, 66, '#1b7a55')}${box(107, 184, 107, 66, NAVY)}${box(214, 184, 106, 66, PLUM)}${B(53, 207, 'ひなんぐち', WHITE, 16)}${B(160, 207, 'つうろ', WHITE, 16)}${B(267, 207, 'きゃくせき', WHITE, 16)}${B(53, 230, 'ドアの うえ', GOLD, 13.5)}${B(160, 230, 'まがりかど', GOLD, 13.5)}${B(267, 230, 'げきじょう', GOLD, 13.5)}<path d="M107 184V250M214 184V250" stroke="${WHITE}" stroke-width="4"/>`);
  }

  // ---------- みどりと しろ ----------
  add('exit-green-vs-white', '320 246', 'みどりじにしろいひとは、そこがひじょうぐち。しろじにみどりのひととやじるしは、ひじょうぐちはこっち', `
    ${bg(246, '#e9e0cd')}${box(0, 0, 320, 14, '#f8f4e8')}${box(0, 14, 320, 4, '#d2c9b5')}${box(0, 168, 320, 44, '#c2b294')}${box(0, 164, 320, 5, '#a99a7c')}
    ${glow('exit-green-vs-white-g', 80, 62, 90, 58)}${glow('exit-green-vs-white-w', 240, 62, 90, 58, WHITE)}${box(48, 14, 4, 16, '#8d9ca4')}${box(108, 14, 4, 16, '#8d9ca4')}${box(208, 14, 4, 16, '#8d9ca4')}${box(268, 14, 4, 16, '#8d9ca4')}${sign(80, 57, 1.5)}${sign(240, 57, 1.5, { w: 1, f: -1 })}
    ${door(60, 122, 40, 46)}${mt('M56 168H104L113 178H47Z', '#a99a7c')}
    ${shadow(262, 200, 18, 3)}${kid(266, 178, 1.15, { ...KID, flip: -1, happy: true, legN: [[1, 0], [6, 8], [9, 17]], legF: [[-1, 0], [-4, 9], [-9, 16]], armN: [[0, -13], [6, -14], [12, -17]] })}<path d="M232 180H142" stroke="#1b7a55" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 12"/><path d="M122 180l15 -9v18z" fill="#1b7a55"/>
    ${tg(80, 106, 'ここが でぐち', null, null, 14.5)}${tg(240, 106, 'でぐちは こっち', null, null, 14.5)}
    ${cap(246, 208, 'いろを ぎゃくに するだけで くべつ', NAVY, 16.5)}`);

  // ---------- ひなんぐちとは ----------
  {
    const dr = (i, inn) => { const x = 107 * i + 17; return `<defs><clipPath id="exit-what-hinanguchi-${i}"><path d="M${x} 74h72v102h-72z"/></clipPath></defs>${box(x - 6, 68, 84, 108, '#8d9ca4')}<g clip-path="url(#exit-what-hinanguchi-${i})">${inn(x)}</g>${mt(`M${x} 74L${x + 12} 80V190L${x} 176Z`, '#b9c6ca')}${mt(`M${x + 9} 78.500L${x + 12} 80V190L${x + 9} 186.500Z`, '#8d9ca4')}${sign(x + 36, 40, 0.86)}`; };
    add('exit-what-hinanguchi', '320 282', 'ひなんぐちは、そとへちょくせつでるでいりぐち、ちじょうへつうじるかいだんのでいりぐち、そこへつうじるろうかへのでいりぐち', `
    ${bg(282, '#ece4d3')}${box(0, 0, 320, 8, '#d2c9b5')}${box(0, 176, 320, 30, '#c2b294')}
    ${dr(0, x => box(x, 74, 72, 102, '#bfe0ec') + cloud(x + 46, 96, 0.55) + `<circle cx="${x + 58}" cy="134" r="16" fill="#7fae7c"/>` + box(x + 55, 146, 6, 14, '#8a6449') + box(x, 154, 72, 22, '#a9c9a0') + mt(`M${x + 22} 176L${x + 34} 154H${x + 42}L${x + 62} 176Z`, '#e3d6b4'))}
    ${dr(1, x => box(x, 74, 72, 102, '#d5e0e3') + box(x, 74, 72, 7, '#fffdf0') + mt(`M${x} 128H${x + 28}V138H${x + 40}V148H${x + 52}V158H${x + 64}V168H${x + 76}V180H${x}Z`, '#a3aca6') + mt([0, 1, 2, 3, 4].map(i => `M${x + (i ? 16 + 12 * i : 0)} ${128 + 10 * i}H${x + 28 + 12 * i}v3.500H${x + (i ? 16 + 12 * i : 0)}z`).join(''), '#ffd34d') + bar(`M${x + 10} 100H${x + 30}L${x + 80} 142`, 5))}
    ${dr(2, x => box(x, 74, 72, 102, '#f3ead8') + mt(`M${x} 176L${x + 28} 142H${x + 54}L${x + 72} 164V176Z`, '#cbb48c') + mt(`M${x + 54} 74V142L${x + 72} 164V74Z`, '#ddd0b5') + mt(`M${x} 74L${x + 28} 96H${x + 54}L${x + 72} 74Z`, '#fffaf0') + box(x + 34, 116, 15, 26, '#8d9ca4') + sign(x + 41.5, 107, 0.25))}
    <path d="M53 200V180M160 200V180M267 200V180" stroke="#1b7a55" stroke-width="5" stroke-linecap="round"/>${mt([53, 160, 267].map(x => `M${x} 170l9 12h-18z`).join(''), '#1b7a55')}
    ${box(0, 206, 320, 50, '#1b7a55')}${B(53, 236, 'そとへ', WHITE, 16.5)}${B(160, 227, 'かいだんの', WHITE, 14.5)}${B(160, 246, 'いりぐち', WHITE, 14.5)}${B(267, 227, 'そこへ つづく', WHITE, 14.5)}${B(267, 246, 'ろうか', WHITE, 14.5)}<path d="M107 210V252M213 210V252" stroke="#6fb394" stroke-width="2"/>${box(0, 256, 320, 26, NAVY)}${B(160, 274, 'みどりの はこの したは、そとへ ちかづく ドア', WHITE, 14)}`);
  }

  // ---------- 24じかん ----------
  {
    const sc = (x, d) => box(x, 0, 160, 210, d ? '#f1e8d5' : '#3a4560') + box(x, 172, 160, 38, d ? '#cdb78f' : '#2c354c') + box(x, 168, 160, 5, d ? '#a99a7c' : '#232b3f') + `<rect x="${x + (d ? 8 : 104)}" y="46" width="48" height="56" rx="3" fill="${d ? WHITE : '#56627e'}"/>` + box(x + (d ? 12 : 108), 50, 40, 48, d ? '#aedbea' : '#141b2c');
    const dn = ['#4d5a74', '#5d6b87', '#505e79'];
    add('exit-always-on', '320 256', 'ゆうどうとうはひるもよるも24じかんついている。ふだんからみて、ばしょをおぼえてもらうため', `
    ${sc(0, 1)}${sc(160, 0)}<circle cx="32" cy="72" r="11" fill="#f2cf6b"/><path d="M290 62a12 12 0 1 0 10 18a10 10 0 0 1 -10 -18z" fill="#fbe9a8"/><path d="M276 58h2v2h-2zM304 60h2v2h-2zM274 88h2v2h-2z" fill="${WHITE}"/>
    ${glow('exit-always-on-a', 108, 62, 62, 46)}${glow('exit-always-on-b', 212, 62, 66, 52, '#8fe8b8', 0.75)}${door(86, 92, 44, 78)}${door(190, 92, 44, 78, dn)}${sign(108, 62, 1)}${sign(212, 62, 1)}
    ${shadow(42, 200, 20, 3)}${stand([40, 198], 1.55, { ...KID, happy: true, head: -10 })}
    ${tg(32, 22, 'ひる', null, null, 14.5)}${tg(288, 22, 'よる', null, null, 14.5)}${box(158, 0, 4, 210, WHITE)}<rect x="104" y="180" width="112" height="24" rx="12" fill="${CH}"/>${B(160, 197.500, '24じかん', INK, 16)}
    ${band2(256, 210, 'ひるも よるも ついて いる', 'いつも みて ばしょを おぼえる', '#1b7a55', 17.5)}`);
  }

  // ---------- えいがかん ----------
  {
    const hall = (x, on) => box(x, 0, 160, 208, '#2f2a3a') + mt(`M${x + 14} 34H${x + 102}V92H${x + 14}Z`, on ? '#5d5a66' : '#e9f0f2') + (on ? '' : mt(`M${x + 14} 92L${x + 14} 74Q${x + 38} 54 ${x + 58} 74T${x + 102} 70V92Z`, '#8fb7a0') + `<circle cx="${x + 80}" cy="52" r="7" fill="#f2cf6b"/>`) + mt(`M${x + 4} 26H${x + 14}V104H${x + 4}ZM${x + 102} 26H${x + 110}V104H${x + 102}Z`, '#8f3f36') + box(x, 140, 160, 68, '#3d3548') + door(x + 121, 92, 28, 50, ['#3a3f4e', '#4d5466', '#434a5a']);
    const row = (y, x0, n, g, s, c, d) => [...Array(n)].map((_, i) => `<rect x="${n1(x0 + i * g)}" y="${y}" width="${n1(g * 0.86)}" height="${s}" rx="6" fill="${d}"/><rect x="${n1(x0 + i * g + 2)}" y="${y + 2}" width="${n1(g * 0.86 - 4)}" height="${s}" rx="5" fill="${c}"/>`).join('');
    const seats = x => row(136, x + 6, 5, 24, 24, '#8f3f36', '#6f2f2a') + row(162, x + 4, 6, 26, 30, '#a84c39', '#7f362e');
    const hd = (x, y, c) => `<circle cx="${x}" cy="${y}" r="8.500" fill="${c}"/>`;
    add('exit-off-cinema', '320 256', 'えいがかんのようにくらさがいるばしょでは、けしておいてよい。かじをみつけたら、じどうでつくようにしておく', `
    ${hall(0, 0)}${hall(160, 1)}${sign(135, 72, 0.56, { fr: '#4d5466', g: '#24463d', wc: '#4a6b62' })}${glow('exit-off-cinema-g', 295, 72, 44, 42, '#8fe8b8', 0.85)}${sign(295, 72, 0.56)}
    ${hd(42, 134, '#33302d')}${hd(66, 134, '#5a4334')}${seats(0)}${seats(160)}${hd(202, 134, '#33302d')}${hd(226, 134, '#5a4334')}${row(136, 190, 2, 24, 24, '#8f3f36', '#6f2f2a')}${row(162, 164, 6, 26, 30, '#a84c39', '#7f362e')}
    ${box(0, 0, 320, 10, '#4a4358')}<path d="M232 10h28l-5 9h-18z" fill="#e9e4d4"/><circle cx="246" cy="20" r="4" fill="${RED}"/><path d="M262 22Q292 26 295 54" stroke="#8fe8b8" stroke-width="3" fill="none" stroke-dasharray="4 4"/>
    ${tg(202, 30, 'かんちき', 243, 17, 13)}${tg(96, 112, 'きえて いる', 124, 82, 12.5)}${tg(248, 112, 'ついた', 280, 82, 13)}
    ${box(158, 0, 4, 208, WHITE)}${box(0, 196, 160, 60, NAVY)}${box(160, 196, 160, 60, '#1b7a55')}${B(80, 219, 'ふだんは', WHITE, 15)}${B(80, 241, 'けして よい', GOLD, 16)}${B(240, 219, 'かじを みつけたら', WHITE, 15)}${B(240, 241, 'じどうで つく', GOLD, 16)}${box(158, 196, 4, 60, WHITE)}`);
  }

  // ---------- かぞえて みよう ----------
  {
    const goods = (x, y, w, c) => box(x, y, w, 64, '#e9dcc0') + [0, 1, 2].map(j => box(x, y + 18 + j * 21, w, 4, '#b99b76') + [...Array(Math.floor((w - 4) / 10))].map((_, i) => box(x + 3 + i * 10, y + 18 + j * 21 - [11, 14, 9, 13][(i + j) % 4], 8, [11, 14, 9, 13][(i + j) % 4], c[(i + j) % c.length])).join('')).join('') + box(x - 2, y, 3, 66, '#8a6449') + box(x + w - 1, y, 3, 66, '#8a6449');
    const C = ['#c9634e', '#6a98bd', '#e5b844', '#5f9f7f'], hall = x => mt(`M${x} 84H${x + 26}V170H${x}Z`, '#b9ad94') + mt(`M${x} 84L${x + 7} 90V163L${x} 170Z`, '#d3c8b0') + mt(`M${x} 170L${x + 7} 163H${x + 26}V170Z`, '#9d8f70');
    add('exit-basics-look', '320 256', 'おみせのいりぐちからでぐちまでに、ドアのうえのみどりのはことまがりかどのしろいはこがいくつあるかかぞえる', `
    ${bg(256, '#f0e6d2')}${box(0, 0, 320, 12, '#fbf7ea')}${box(0, 12, 320, 3, '#d2c9b5')}${box(0, 170, 320, 44, '#cdb78f')}${box(0, 167, 320, 4, '#a99a7c')}
    ${box(6, 74, 48, 96, '#8d9ca4')}${box(10, 78, 19, 92, '#cfe6ee')}${box(31, 78, 19, 92, '#bfdbe5')}${goods(62, 104, 38, C)}${hall(106)}${goods(138, 104, 48, C.slice(1).concat(C[0]))}${hall(192)}${goods(224, 104, 30, C)}
    ${glow('exit-basics-look-g', 288, 60, 36, 30)}${door(270, 84, 36, 86)}${[[119, 1], [205, 1], [288, 0]].map(([x, w]) => box(x - 12, 15, 2, 30, '#8d9ca4') + box(x + 10, 15, 2, 30, '#8d9ca4') + sign(x, 56, 0.72, { w })).join('')}
    <path d="M70 198H270" stroke="#8a6f45" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/><path d="M288 180l8 13h-16z" fill="#8a6f45"/>${shadow(52, 206, 18, 3)}${stand([50, 204], 1.35, { ...KID, happy: true, head: -8, armN: [[1, -13], [7, -15], [11, -21]] })}
    ${tg(38, 56, 'いりぐち', 30, 84, 12.5)}${tg(276, 26, 'でぐち', null, null, 12.5)}${tg(162, 90, 'まがりかど', 118, 112, 12.5)}
    ${band2(256, 212, 'みどりは いくつ？ しろは いくつ？', 'みどりは ドア、しろは まがりかど', TEAL, 16)}`);
  }

  // ---------- つける ところ ----------
  add('exit-place-door', '320 246', 'ひなんぐちゆうどうとうは、ひなんぐちのうえか、そのすぐちかくにつける', `
    ${bg(246, '#e4e6da')}${box(0, 0, 320, 12, '#f6f5ea')}${box(0, 12, 320, 4, '#c9ccb9')}${box(0, 176, 320, 34, '#b9b89c')}${box(0, 172, 320, 5, '#989a7e')}${box(160, 0, 160, 210, '#eadfcd')}${box(160, 0, 160, 34, '#d3c4a8')}${box(160, 34, 160, 4, '#b9a888')}${box(160, 176, 160, 34, '#c7b18a')}${box(160, 172, 160, 5, '#a08a63')}
    ${glow('exit-place-door-a', 80, 50, 74, 46)}${door(54, 86, 52, 88)}${sign(80, 52, 1.15)}
    ${glow('exit-place-door-b', 274, 76, 56, 48)}${door(178, 46, 52, 128, ['#8a6449', '#c39a6a', '#a97b55'])}${sign(276, 76, 0.94)}
    ${shadow(134, 204, 16, 3)}${stand([134, 202], 1.4, { ...BOY, flip: -1, happy: true, head: -8, armN: [[1, -13], [7, -15], [11, -21]] })}
    ${tg(38, 100, 'うえ', 50, 74, 14.5)}${tg(268, 126, 'すぐ ちかく', 276, 97, 14.5)}${box(158, 0, 4, 210, WHITE)}
    ${cap(246, 208, 'ドアの うえか すぐ ちかく', '#1b7a55', 18)}`);
})();
