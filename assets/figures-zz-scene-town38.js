// 場面の図：まちのなか その38（たちどまって のる・かいだんの ぶぶんの なまえ・かたむき・ほうりつの すうじ）。部品は figures-zz-0kit.js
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
  const simple = (x, y, n, w, h, c = STD, L = 24, R = 24) => { let q = `M${n1(x - L)} ${y}H${x}`; for (let i = 0; i < n; i++) q += `v${n1(-h)}h${n1(w)}`; const X = n1(x + n * w), Y = n1(y - n * h); return { X, Y, foot: i => [n1(x + (i + 0.5) * w), n1(y - (i + 1) * h)], body: `<path d="${q}H${X + R}V${Y + 16}H${n1(X + 5)}L${n1(x + 5)} ${y + 16}H${x - L}Z" fill="${TR}"/><path d="${q}H${X + R}V${Y + 6}H${n1(X + 2)}L${n1(x + 2)} ${y + 6}H${x - L}Z" fill="${c}"/><path d="${q}H${X + R}" stroke="#e6ecee" stroke-width="2.200" fill="none"/>`, rail: (k) => { const g = n1(k * 0.3), l = `M${n1(x - L + 6)} ${y - 5}Q${n1(x - L - 2)} ${y - 6} ${n1(x - L - 2)} ${n1(y - k / 2)}T${n1(x - L + 8)} ${n1(y - k)}H${n1(x - g)}L${n1(X - g)} ${n1(Y - k)}H${X + R - 8}Q${X + R + 2} ${n1(Y - k)} ${X + R + 2} ${n1(Y - k / 2)}T${X + R - 6} ${n1(Y - 5)}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="#cde2e8" opacity=".75"/><path d="${l}" stroke="${INK}" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; } }; };
  const front = (cx, y, W, n, h, k = 0.95) => { let o = '', w = W, Y = y; const R = []; for (let i = 0; i < n; i++) { const H = h * k ** i; R.push([Y, w]); o += box(n1(cx - w / 2), n1(Y - H), n1(w), n1(H), i % 2 ? '#74858e' : '#7d8e97') + `<path d="${[...Array(Math.round(W / 12))].map((_, j, a) => `M${n1(cx - w / 2 + (j + 0.5) * w / a.length)} ${n1(Y - H)}v${n1(H)}`).join('')}" stroke="#93a4ac" stroke-width="1.500"/>` + box(n1(cx - w / 2), n1(Y - H), n1(w), 3, '#e6ecee') + box(n1(cx - w / 2), n1(Y - H + 3), n1(w), 1.8, CH); Y -= H; w *= k; } return { o, Y, w }; };
  const hatOf = () => '';
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。robe は きもの、skirt は スカート、sit は せいざ
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '' } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const shoe = (x, y, s, c, d, rot = 0, leg = PT) => at(x, y, rot, s, (leg ? mt('M5 -30L2 -92H34L32 -30Z', leg) + mt('M5 -30L2 -92H12L14 -30Z', '#3f5a74') : '') + mt('M0 -5Q1 -18 4 -36H31Q33 -25 45 -21Q63 -17 64 -5Z', c) + mt('M0 -5Q1 -18 4 -36H12Q9 -18 10 -5Z', d) + mt('M-1 -7H65Q66 0 61 0H3Q-1 0 -1 -7Z', '#fffdf8') + `<path d="M33 -23l6 -5M39 -20l6 -5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`);
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WHITE}"/>${box(x + 4, y + 4, w - 8, h - 8, '#bfe0ec')}`;
  const kk = (s, h) => n1((27 * s + h / 2) / 1.173);  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, YEL = { top: '#e0b040', bottom: '#c9634e', long: true, hair: '#6b4a35' }, GRN = { top: '#5f9f7f', bottom: '#6b5a4c', hair: '#5a4334' }, HOLD = [[1, -13], [7, -12], [12, -15]];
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
  // くるまいすの ひと・ベビーカー。(x, y) は じめん
  const chair = (x, y, s, r, o) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-9 -30H-6V-14H9L12 -4H17" stroke="#5d6c75" stroke-width="2.400" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${kid(0, -17, 0.95, { ...o, legN: [[0, 0], [9, 0.5], [12, 9]], legF: [[0, 0], [8, 1], [11, 9]], armN: [[0, -13], [2, -6], [5, -2]] })}<circle cx="-2" cy="-10" r="9" fill="${WHITE}" opacity=".35"/><circle cx="-2" cy="-10" r="9" fill="none" stroke="${INK}" stroke-width="2.400"/><path d="M-2 -18V-2M-10 -10H6" stroke="#8e9aa0" stroke-width="1.200"/><circle cx="13" cy="-3" r="2.800" fill="${INK}"/></g>`;
  const baby = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-12 -23L-6 -20L12 -4M0 -8L-4 -4" stroke="#5d6c75" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${mt('M-7 -20H12Q15 -10 6 -8H-1Q-7 -10 -7 -20Z', '#c9634e')}<circle cx="4" cy="-21" r="4.500" fill="${SK}"/>${mt('M-7 -19Q-7 -31 5 -31L1 -19Z', '#a84c39')}<circle cx="-4" cy="-3.500" r="3.500" fill="${INK}"/><circle cx="12" cy="-3.500" r="3.500" fill="${INK}"/></g>`;
  const q = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CH}"/>${B(x, n1(y + r * 0.42), '？', INK, n1(r * 1.25))}`;
  const lamp = (x, y = 0, l = 14) => `<path d="M${x} ${y}v${l}" stroke="#7d6f60" stroke-width="1.500"/>${mt(`M${x - 12} ${y + l + 12}Q${x} ${y + l - 8} ${x + 12} ${y + l + 12}Z`, CH)}`;
  // うしろから みた エスカレーター
  const esc = (cx, y, W, n, h, k = 0.94, rail = 15) => { const f = front(cx, y, W, n, h, k), K = f.w / W, e = W / 2; return {
    p: (i, u) => { let Y = y; for (let j = 0; j <= i; j++) Y -= h * k ** j; return [n1(cx + u * e * k ** i), n1(Y + 1), k ** i]; },
    o: [-1, 1].map(s => mt(`M${n1(cx + s * e)} ${y}V${y - 64}L${n1(cx + s * e * K)} ${n1(f.Y - 64 * K)}V${n1(f.Y)}Z`, '#cde2e8') + mt(`M${n1(cx + s * e)} ${y}L${n1(cx + s * e * K)} ${n1(f.Y)}h${n1(s * rail * K)}L${n1(cx + s * (e + rail))} ${y}Z`, s < 0 ? SKG : '#9aabb2')).join('') + f.o + [-1, 1].map(s => mt(`M${n1(cx + s * e)} ${y - 60}H${n1(cx + s * (e + rail))}V${y + 2}H${n1(cx + s * e)}Z`, '#b7c6cc') + mt(`M${n1(cx + s * e)} ${y - 18}H${n1(cx + s * (e + rail))}V${y + 2}H${n1(cx + s * e)}Z`, '#8fa0a8') + mt(`M${n1(cx + s * (e + 1))} ${y - 66}L${n1(cx + s * (e * K + 2))} ${n1(f.Y - 66 * K)}h${n1(s * rail * K * 0.8)}L${n1(cx + s * (e + rail))} ${y - 66}Z`, '#2b2a27') + `<rect x="${n1(cx + s * (e + rail / 2) - rail * 0.62)}" y="${y - 74}" width="${n1(rail * 1.24)}" height="24" rx="${n1(rail * 0.5)}" fill="#2b2a27"/>`).join('') + mt(`M${cx - e} ${y - 2}h${W}l4 9h${-W - 8}z`, '#e0b040') }; };

  // ---------- きゅうきゅうしゃと わりあい ----------
  {
    const row = (y, n, c) => [[n, 10, '#c3b79f'], [0, n, c]].map(([a, b, k]) => mt([...Array(b - a)].map((_, i) => { const x = 125 + (a + i) * 18; return `M${x - 4.5} ${y - 23}a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0 -9 0ZM${x - 6} ${y - 14}q0 -3 3 -3h6q3 0 3 3v8h-2.500v7h-7v-7h-2.500z`; }).join(''), k)).join('');
    add('esc-s-stats', '320 256', 'とうきょうでは5ねんで6613にんがきゅうきゅうしゃではこばれた。2020ねんの1069にんのうち、65さいいじょうが7わりいじょう。ころぶ・おちるが9わりいじょう', `
    ${bg(256, '#cfe3ea')}${cloud(190, 18, 0.5)}${mt('M0 80V46H22V30H50V52H72V38H98V80ZM232 80V40H256V22H284V46H304V34H320V80Z', '#b3ccd4')}${box(0, 78, 320, 26, '#7f8a8d')}<path d="M4 98H320" stroke="#e8ebe5" stroke-width="2.500" stroke-dasharray="16 12"/>${box(0, 76, 320, 5, '#c9c2b0')}
    ${shadow(247, 92, 52, 4)}${mt('M200 42Q200 36 206 36H270L292 58Q297 60 297 66V88H200Z', '#fffdf8')}${box(200, 66, 97, 8, RED)}${box(200, 82, 97, 6, '#d5d9d2')}${mt('M264 41H270L287 59H264Z', '#6f93a3')}${box(236, 42, 20, 16, '#9fc3cf')}<path d="M216 42v18M207 51h18" stroke="${RED}" stroke-width="5"/><rect x="236" y="30" width="24" height="7" rx="3" fill="${RED}"/><circle cx="220" cy="88" r="9" fill="${INK}"/><circle cx="220" cy="88" r="4" fill="#b7bdbf"/><circle cx="278" cy="88" r="9" fill="${INK}"/><circle cx="278" cy="88" r="4" fill="#b7bdbf"/>
    ${tg(100, 24, 'とうきょう 5ねんで', null, null, 14)}<rect x="28" y="38" width="144" height="34" rx="17" fill="#fffdf8"/>${B(100, 64, '6613にん', RED, 25)}
    ${box(0, 104, 320, 152, '#ead9b8')}${box(0, 104, 320, 30, NAVY)}${B(160, 124, '2020ねんの 1069にんの うちわけ', WHITE, 14)}
    ${B(58, 158, 'ころぶ・おちる', INK, 13.5)}${B(58, 179, '9わり いじょう', '#a84c39', 14.5)}${row(180, 9, '#c9634e')}<path d="M16 194H304" stroke="#d3bf98" stroke-width="2"/>
    ${B(58, 215, '65さい いじょう', INK, 13.5)}${B(58, 236, '7わり いじょう', '#a35f1c', 14.5)}${row(237, 7, '#d98a3c')}`);
  }

  // ---------- さいたまけん ----------
  {
    const e = simple(190, 184, 6, 26, 15, STD, 24, 20), k = kk(1.3, 15);
    add('esc-s-saitama', '320 262', '2021ねん10がつ、さいたまけんのじょうれいで、エスカレーターはたちどまってのらなければならないときまった。ばっそくはない', `
    ${bg(262, '#dfe8e4')}${box(0, 0, 320, 8, '#b9cbc4')}${mt('M0 188H196L320 114V216H0Z', '#c2cfc6')}${box(0, 184, 168, 32, '#c9b592')}${box(0, 184, 168, 4, '#a99777')}
    ${e.rail(k).replace('4.200', '7')}${e.body}${stand(e.foot(3), 1.3, { ...YEL, armN: HOLD })}${stand(e.foot(1), 1.3, { ...BOY, armN: HOLD })}
    ${box(24, 150, 6, 36, '#7d5a3c')}${box(132, 150, 6, 36, '#7d5a3c')}<rect x="10" y="20" width="142" height="142" rx="4" fill="#8f6748"/><rect x="10" y="20" width="142" height="6" rx="3" fill="#b0835a"/>${box(18, 30, 126, 124, '#e2cda2')}${mt('M26 36H136V148H26Z', '#fffdf8')}${mt('M126 36H136V46Z', '#d9ccb0')}<circle cx="81" cy="38" r="4" fill="${RED}"/>
    ${B(81, 64, 'じょうれい', INK, 18)}<path d="M36 74H126" stroke="${CH}" stroke-width="3"/>${B(81, 97, 'たちどまって', '#a84c39', 14.5)}${B(81, 117, 'のる', '#a84c39', 14.5)}<path d="M38 130H124M38 139H104" stroke="#d3cab4" stroke-width="3"/>
    ${tg(226, 24, 'さいたまけん', null, null, 15)}
    ${band2(262, 212, '2021ねん 10がつから', 'ばっそくは ない', TEAL, 18)}`);
  }

  // ---------- なごやし ----------
  {
    const e = esc(160, 184, 150, 8, 17, 0.94, 20), P = [[5, GRN, YEL], [3, KID, { ...BOY, top: '#c9634e' }], [0, BOY, KID]];
    add('esc-s-nagoya', '320 262', '2023ねん10がつ、なごやしのじょうれいで、みぎがわかひだりがわかをとわず、たちどまらなければならないときまった', `
    ${bg(262, '#efe0cc')}${box(0, 0, 320, 8, '#d9c4a4')}<path d="M0 60H320M0 120H320M36 8V184M284 8V184" stroke="#e2cfb2" stroke-width="2"/>${box(0, 184, 320, 32, '#b9a88c')}${box(0, 184, 320, 3, '#9d8c70')}${e.o}
    ${P.map(([i, a, b]) => [[-0.5, a], [0.5, b]].map(([u, o]) => { const [x, y, k] = e.p(i, u); return back(x, y, n1(1.75 * k * 10) / 10, { ...o, arm: u < 0 ? [[-14, -20], [8.6, -13.5]] : [[-8.6, -13.5], [14, -20]] }); }).join('')).join('')}
    ${tg(36, 96, 'ひだりも', 108, 120, 13)}${tg(287, 96, 'みぎも', 212, 120, 13)}${tg(160, 20, 'なごやし 2023ねん 10がつ', null, null, 14)}
    ${band2(262, 212, 'どちらがわでも', 'たちどまる きまりに なった', PLUM, 18)}`);
  }

  // ---------- とうきょうと おおさか ----------
  {
    const side = (cx, u, A) => { const e = esc(cx, 166, 84, 8, 15, 0.93, 13); return e.o + [5, 3, 1].map((i, j) => { const [x, y, k] = e.p(i, u); return back(x, y, n1(13 * k) / 10, A[j]); }).join(''); };
    add('esc-s-left-right', '320 262', 'とうきょうはひだりにたち、おおさかはみぎにたつことがおおい。はじまりにはたしかなきろくがない。おおさかは1967ねんごろのはんきゅううめだえきのよびかけ、というせつがある', `
    ${bg(262, '#d6e4ea')}${box(160, 0, 160, 262, '#f1dfcc')}${box(0, 166, 160, 50, '#b3c1c6')}${box(160, 166, 160, 50, '#cdb795')}${side(80, -0.5, [YEL, GRN, BOY])}${side(240, 0.5, [BOY, KID, GRN])}${box(158, 0, 4, 200, WHITE)}
    ${tg(80, 18, 'とうきょう', null, null, 15)}${tg(240, 18, 'おおさか', null, null, 15)}${B(80, 190, 'ひだりに たつ', INK, 15)}${B(240, 190, 'みぎに たつ', INK, 15)}
    ${band2(262, 200, 'はじまりは はっきり しない', '', NAVY, 17)}${T(160, 240, 'おおさかは 1967ねんごろ、はんきゅう', 12.5, GOLD, 'middle', 700)}${T(160, 256, 'うめだえきの よびかけから という せつも', 12.5, GOLD, 'middle', 700)}`);
  }

  // ---------- こどもと のる ----------
  {
    const e = esc(160, 184, 164, 7, 20, 0.95, 26), [x, y] = e.p(0, -0.52), hand = (c, d, x1, y1, r = 2) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="${x1}" cy="${y1}" r="${r}" fill="${SK}"/>`;
    add('esc-s-kids', '320 262', 'てすりにてがとどかないちいさなこは、ひとりでのらず、おとなとてをつないでのる', `
    ${bg(262, '#d8e6d6')}${box(0, 0, 320, 8, '#b4cbb3')}${box(0, 184, 320, 32, '#cdb892')}${box(0, 184, 320, 3, '#ad9871')}${e.o}
    ${person(x, y, 2.55, { ...GRN, arm: hand('#5f9f7f', 'M-6 -21.500L-11 -19L-17 -23', -18, -23.5) + hand('#5f9f7f', 'M6 -21.500L11 -14', 11.7, -12.5) })}
    ${person(x + 58, y, 1.45, { ...YEL, arm: hand('#e0b040', 'M-6 -21.500L-13 -20.500', -15, -21, 2.4) + hand('#e0b040', 'M6 -21.500L9 -14', 9.4, -12.6) })}
    ${tg(262, 60, 'とどかない', 266, 113, 12.5)}${tg(56, 26, 'てすりを もつ', n1(x - 46), n1(y - 60), 12.5)}
    ${band2(262, 212, 'おとなと てを つなぐ', 'ひとりでは のらない', MOSS, 18)}`);
  }

  // ---------- ひょうじを さがす ----------
  {
    const e = simple(214, 190, 5, 26, 15, STD, 26, 20), man = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${CH}"><circle cy="-20" r="4.500"/><path d="M-5 -11Q-5 -14 -2 -14H2Q5 -14 5 -11V-4H3V4H-3V-4H-5Z"/></g>`;
    add('esc-look-stand', '320 262', 'えきのエスカレーターのちかくに、「たちどまって」のひょうじやゆかのマークがあるかさがす', `
    ${bg(262, '#e9e2d2')}${box(0, 0, 320, 8, '#cbc1aa')}<path d="M0 66H320M0 126H320M54 8V170M176 8V170" stroke="#dbd2be" stroke-width="2"/>${mt('M190 216V190H216L320 130V216Z', '#c9bda2')}${mt('M0 168H192V216H0Z', '#b7ab93')}${box(0, 168, 192, 4, '#9a8e76')}
    ${e.rail(38).replace('4.200', '7')}${e.body}
    <rect x="52" y="20" width="118" height="82" rx="6" fill="#25496b"/><rect x="52" y="18" width="118" height="80" rx="6" fill="#36658f"/>${B(111, 41, 'たちどまって', WHITE, 15.5)}<path d="M72 90H92V80H112V70H132V60H150" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${man(102, 73.5, 0.72)}${man(82, 83.5, 0.72)}
    ${mt('M112 188H178L170 210H98Z', '#ffd34d')}<g fill="#4a4030"><path d="M130 206q-3 -13 3 -14t4 14q-3 2 -7 0ZM142 206q0 -13 6 -14t1 14q-3 2 -7 0Z"/></g>
    ${shadow(44, 206, 18, 3)}${stand([42, 205], 1.75, { ...KID, happy: true, armN: [[1, -13], [8, -15], [14, -20]] })}
    ${tg(214, 30, 'かべ', 161, 78, 14)}${tg(212, 104, 'ゆか', 164, 194, 14)}
    ${band2(262, 212, '「たちどまって」を さがそう', 'ゆかや かべの マークを みる', TEAL, 17)}`);
  }

  // ---------- ふみづら ----------
  {
    const s = st(20, 262, 5, 92, 54, WOOD, { t: 11, r: 8, end: 420, base: 262 }), Y = s.Y(1), a = s.X(1), b = s.X(2);
    add('st-part-tread', '320 240', 'ふみづらは、あしをのせるたいらなめん。そのおくゆきのながさ', `
    ${bg(240, '#f3e6d6')}${win(16, 14, 60, 62)}${s.body}${mt(`M${a} ${Y}H${b}v11H${a}Z`, '#6fa3cc')}${mt(`M${a} ${Y}H${b}v5H${a}Z`, '#9cc6e4')}
    ${shoe(a + 10, Y, 1.12, '#c9634e', '#a84c39')}
    <path d="M${a} ${Y + 14}V${Y + 34}M${b} ${Y + 14}V${Y + 34}" stroke="${BLU}" stroke-width="1.500" stroke-dasharray="4 3"/>${dh(a, b, Y + 28, BLU, 7)}
    ${tg(258, 176, 'ふみづら', b - 10, Y + 6, 15)}${tg(n1((a + b) / 2), Y + 52, 'おくゆき', null, null, 13)}
    ${tg(218, 20, 'あしを のせる たいらな ところ', null, null, 12.500)}`);
  }

  // ---------- けあげ ----------
  {
    const s = st(30, 196, 4, 76, 40, STONE, { t: 8, r: 8, end: 320, base: 240 });
    add('st-part-riser', '320 240', 'けあげは、1だんのたかさ。あしをもちあげるぶん', `
    ${bg(240, '#d3e6ea')}${cloud(62, 26, 0.9)}<circle cx="292" cy="22" r="30" fill="#8dbb95"/><circle cx="262" cy="8" r="22" fill="#a2caa7"/>${mt('M0 240V196H30V240Z', '#9cb68a')}${box(0, 196, 30, 5, '#83a272')}${s.body}
    ${climb(140, s.Y(1), 2.05, 56, 40, { ...KID, happy: true, armN: [[1, -13], [-4, -8], [-3, -2]] })}
    ${mt(`M${s.X(2)} ${s.Y(2)}h8v40h-8z`, '#e8877a')}${dv(s.X(2) + 46, s.Y(2), s.Y(1), RED, 7)}<path d="M${s.X(2) + 8} ${s.Y(1)}h44" stroke="${RED}" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${tg(280, 146, 'けあげ', s.X(2) + 46, s.Y(1) - 14, 15)}${up(76, 112, 74)}${tg(54, 126, 'もちあげる', null, null, 12.5)}
    ${B(214, 218, '1だんの たかさ', INK, 16)}`);
  }

  // ---------- だんばな ----------
  {
    const strip = (() => { let y = 206, w = 136, o = ''; for (let i = 0; i < 7; i++) { const H = 24 * 0.9 ** i; y -= H; o += box(n1(76 - w / 2), n1(y), n1(w), n1(H), i % 2 ? '#a9aca6' : '#b4b7b1') + box(n1(76 - w / 2), n1(y), n1(w), n1(H * 0.24), '#ffd34d') + box(n1(76 - w / 2), n1(y + H * 0.24), n1(w), n1(H * 0.1), '#8b8f89'); w *= 0.9; } return [o, y, w]; })();
    add('st-part-nosing', '320 236', 'だんばなは、だんのいちばんまえのはし。つまずきやすいところ', `
    <defs><clipPath id="st-part-nosing-a"><circle cx="224" cy="98" r="80"/></clipPath></defs>${bg(236, '#dde3dd')}${box(0, 0, 320, 8, '#b7c1b8')}<path d="M0 58H320M0 118H320M160 8V206" stroke="#ccd4cc" stroke-width="2"/>${box(0, 206, 320, 30, '#a59f90')}
    ${mt(`M8 206L${n1(76 - strip[2] / 2)} ${n1(strip[1])}H${n1(76 - strip[2] / 2 - 6)}L-6 206ZM144 206L${n1(76 + strip[2] / 2)} ${n1(strip[1])}h6L158 206Z`, '#8f968f')}${strip[0]}
    <path d="M100 141L172 46M100 141L196 173" stroke="${WHITE}" stroke-width="2" opacity=".9"/><circle cx="100" cy="141" r="9" fill="none" stroke="${RED}" stroke-width="3"/><circle cx="224" cy="98" r="86" fill="${WHITE}"/>
    <g clip-path="url(#st-part-nosing-a)">${bg(236, '#cfdbe0')}${mt('M130 200V186H228V116H330V200Z', '#b4b7b1')}${box(228, 116, 8, 70, '#8b8f89')}${box(130, 186, 98, 6, '#d9dcd6')}${box(228, 116, 102, 6, '#d9dcd6')}${mt('M228 116H256V122H234V138H228Z', '#ffd34d')}${shoe(150, 132, 0.98, '#c9634e', '#a84c39', -4)}</g>
    <circle cx="224" cy="98" r="83" fill="none" stroke="${RED}" stroke-width="4"/>
    ${tg(262, 66, 'だんばな', 233, 119, 14.5)}${tg(262, 158, 'つまずきやすい', null, null, 12)}
    ${B(160, 226, 'だんの いちばん まえの はし', INK, 15)}`);
  }

  // ---------- けこみいた ----------
  {
    const fr = (cx, c) => { let o = '', y = 184, w = 104; for (let i = 0; i < 5; i++) { const H = 27 * 0.93 ** i, x = cx - w / 2, W = w * 0.95; if (c) o += box(n1(x + 2), n1(y - H), n1(w - 4), n1(H), '#6f9fc6') + box(n1(x + 2), n1(y - H + 7), n1(w - 4), 4, '#4f7fa8'); o += mt(`M${n1(x)} ${n1(y - H + 3)}H${n1(x + w)}L${n1(cx + W / 2)} ${n1(y - H - 5)}H${n1(cx - W / 2)}Z`, '#d9ad78') + box(n1(x), n1(y - H + 3), n1(w), 5, '#a97b55'); y -= H; w = W; } return mt(`M${cx - 60} 190L${n1(cx - w / 2 - 7)} ${n1(y - 8)}h7L${cx - 50} 190ZM${cx + 60} 190L${n1(cx + w / 2 + 7)} ${n1(y - 8)}h-7L${cx + 50} 190Z`, '#8a6449') + o; };
    const bush = (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="#7fae7c"/><circle cx="${x - 5}" cy="${y - 5}" r="9" fill="#9cc496"/>`;
    add('st-part-kekomi', '320 252', 'けこみいたは、だんとだんのあいだのたちあがりをふさぐいた。すきまのあるかいだんとくらべる', `
    ${bg(252, '#cfe6ea')}${box(160, 0, 160, 206, '#f1e2cd')}${box(0, 150, 160, 56, '#a9c79a')}${[24, 58, 96, 134].map((x, i) => bush(x, 140 - i % 2 * 26)).join('')}${bush(80, 90)}${box(0, 180, 160, 30, '#c2b48f')}${box(160, 178, 160, 32, '#d0b083')}${box(160, 174, 160, 5, WHITE)}
    ${fr(80, 0)}${fr(240, 1)}${box(158, 0, 4, 206, WHITE)}
    ${tg(80, 20, 'すきま あり', null, null, 14)}${tg(240, 20, 'けこみいた あり', null, null, 14)}${tg(36, 46, 'すきま', 66, 121, 12.5)}${tg(290, 46, 'いた', 262, 121, 12.5)}
    ${box(0, 206, 320, 46, BRN)}${B(160, 235, 'たちあがりを ふさぐ いた', WHITE, 17)}`);
  }

  // ---------- おどりば ----------
  {
    const C = { side: '#cfc3a8', riser: '#e6dcc4', edge: '#7f9f8b', lite: '#a3bfab' }, w = 19.5, h = 12, a = st(12, 196, 5, w, h, C, { end: 212, base: 210 }), b = st(204, 136, 6, w, h, C, { end: 330, base: 210 });
    add('st-part-landing', '320 244', 'おどりばは、かいだんのとちゅうにあるひろくてたいらなところ', `
    ${bg(244, '#dbe8ea')}${box(0, 0, 320, 7, '#b5cbd0')}${win(112, 32, 74, 62)}<path d="M149 34V92" stroke="${WHITE}" stroke-width="4"/>${box(0, 196, 320, 48, '#b99c72')}
    ${b.body}${a.body}${box(a.X(4), 136, 114, 7, '#e0b040')}${box(a.X(4), 136, 114, 3, '#ffd34d')}
    <path d="M10 150L${a.X(4)} 93H206L320 24" stroke="#8a6449" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 194V150M${a.X(2)} 160V120M${a.X(4) + 6} 136V94M200 136V94M${b.X(3) + 6} 88V60M${b.X(5) + 6} 64V36" stroke="#a97b55" stroke-width="3.500"/>
    ${shadow(146, 137, 18, 3)}${stand([146, 136], 1.35, { ...KID, happy: true, armN: [[1, -13], [3, -7], [5, -2]] })}
    ${tg(220, 172, 'おどりば', 180, 139, 15)}
    ${B(160, 229, 'とちゅうの ひろくて たいらな ところ', INK, 15)}`);
  }

  // ---------- かたむきの くらべ ----------
  {
    const x = 26, y = 200, sc = (n, w, h, c) => st(x, y, n, w, h, c, { t: 3, r: 2 });
    const cs = sc(9, 9.2, 16.6, OLD), ho = sc(8, 10.5, 16.1, { side: '#ecc96c', riser: '#f5dd97', edge: '#b98a2a', lite: '#d3a53c' }), sch = sc(10, 18.2, 11.2, { side: '#8fb6d4', riser: '#bcd6e8', edge: '#47779f', lite: '#6b9bc2' });
    add('st-slope-compare', '320 244', 'かたむきのくらべ。さかはやく7ど、しょうがっこうのかいだんやく32ど、いえのかいだんやく57ど、まつもとじょうやく61ど', `
    ${bg(244, '#dcebee')}${cloud(282, 24, 0.7)}${cs.body}${ho.body}${sch.body}${mt(`M${x} ${y}H306V165Z`, '#7fb08a')}<path d="M${x} ${y}L306 165" stroke="#4f8a63" stroke-width="4"/>${box(0, 200, 320, 44, '#cbb58c')}${box(0, 200, 320, 4, '#ab9468')}
    ${chair(276, 168, 0.62, -7.1, BOY)}
    ${tg(158, 16, 'おしろ やく 61ど', cs.X(8) + 5, cs.Y(8) + 8, 13, '#6f4c33')}${tg(202, 43, 'いえ やく 57ど', ho.X(7) + 6, ho.Y(7) + 6, 13, '#94690f')}${tg(228, 71, 'しょうがっこう やく 32ど', 200, sch.Y(9) + 14, 12, '#2f5f87')}${tg(152, 214, 'さか やく 7ど', 152, 190, 13, '#3d6f4e')}
    ${T(160, 238, 'まつもとじょうは いちばん きゅうな ところ', 12)}`);
  }

  // ---------- 8ぶんの1の さか ----------
  add('st-ramp-8', '320 244', 'かいだんのかわりのさかのかたむきは、8メートルすすんで1メートルあがるまで。それよりゆるくする', `
    ${bg(244, '#d5e8ec')}${cloud(56, 28, 0.9)}${cloud(150, 50, 0.6)}<circle cx="24" cy="146" r="17" fill="#8dbb95"/><circle cx="196" cy="118" r="19" fill="#8dbb95"/><circle cx="172" cy="130" r="13" fill="#a2caa7"/>
    ${box(252, 24, 68, 114, '#efdcc0')}${box(244, 18, 76, 9, '#a84c39')}${box(278, 76, 34, 60, '#8a6449')}${box(282, 80, 26, 56, '#b0835a')}<circle cx="303" cy="110" r="2.500" fill="${CH}"/>${box(258, 36, 16, 20, '#bfe0ec')}${box(284, 36, 24, 26, '#bfe0ec')}
    ${box(0, 166, 320, 78, '#b99c72')}${box(0, 166, 320, 5, '#8fae7c')}${mt('M22 166L262 136H320V166Z', '#cfd3cc')}<path d="M22 166L262 136H320" stroke="#8d9691" stroke-width="4" fill="none"/>
    <path d="M60 161V136M126 153V128M192 145V120M256 137V112" stroke="#7d8a90" stroke-width="2.500"/><path d="M52 137L258 111.300H270" stroke="#5d6c75" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${chair(150, 150, 0.8, -7.125, GRN)}
    ${dh(22, 262, 184, BLU, 7)}<path d="M262 170v8M22 170v8" stroke="${BLU}" stroke-width="1.500"/>${dv(270, 138, 166, RED, 5)}
    ${tg(142, 184, '8メートル すすむ', null, null, 13)}${tg(222, 66, '1メートル あがる', 270, 152, 12.5)}${tg(60, 108, 'やく 7ど', 62, 164, 12.5)}
    ${box(0, 200, 320, 44, TEAL)}${B(160, 228, '8ぶんの1 までの ゆるい さか', WHITE, 17)}`);

  // ---------- 16・26 と 23・15 ----------
  {
    const c = 1.16, a = st(20, 192, 4, 26 * c, 16 * c, { side: '#a9c8dd', riser: '#d2e4ef', edge: '#47779f', lite: '#6b9bc2' }, { end: 158, base: 192 }), b = st(200, 192, 4, 15 * c, 23 * c, WOOD, { end: 320, base: 192 });
    add('st-angle-compare', '320 256', 'しょうがっこうのかいだんは16センチと26センチでやく32ど。いえのかいだんは23センチと15センチでやく57ど', `
    ${bg(256, '#dbe9e4')}${box(160, 0, 160, 210, '#f3e2ce')}${win(18, 44, 36, 36)}${win(62, 44, 36, 36)}${lamp(290)}${box(0, 192, 160, 20, '#b99c72')}${box(160, 192, 160, 20, '#cfae80')}
    ${a.body}${b.body}${arc(20, 192, 40, 31.6)}${arc(200, 192, 40, 56.9)}<path d="M20 192L${a.X(3)} ${n1(192 - 48 * c)}M200 192L${b.X(3)} ${n1(192 - 69 * c)}" stroke="${RED}" stroke-width="2" stroke-dasharray="5 3"/>
    ${shoe(a.X(1) + 3, a.Y(1), 0.33, '#fffdf8', '#d9d2c2')}${shoe(b.X(1) - 4, b.Y(1), 0.33, '#c9634e', '#a84c39')}
    ${dv(a.X(3) - 9, a.Y(3), a.Y(2), RED, 5)}${B(a.X(3) - 24, a.Y(3) + 14, '16', '#a84c39', 14)}${dh(a.X(3), a.X(4), a.Y(3) - 9, BLU, 5)}${B(a.X(3) + 15, a.Y(3) - 19, '26', '#2f5f87', 14)}
    ${dv(b.X(3) - 9, b.Y(3), b.Y(2), RED, 5)}${B(b.X(3) - 24, b.Y(3) + 18, '23', '#a84c39', 14)}${dh(b.X(3), b.X(4), b.Y(3) - 9, BLU, 5)}${B(b.X(3) + 9, b.Y(3) - 19, '15', '#2f5f87', 14)}${box(158, 0, 4, 210, WHITE)}
    ${tg(80, 20, 'しょうがっこう', null, null, 14)}${tg(212, 20, 'いえ', null, null, 14)}${tg(112, 174, 'やく 32ど', 55, 182, 14)}${tg(277, 174, 'やく 57ど', 230, 180, 14)}
    ${band2(256, 208, 'いえの かいだんは きゅう', 'たかさと おくゆきの すうじは センチ', NAVY, 17)}`);
  }

  // ---------- まつもとじょう ----------
  {
    const roof = (y, w, h = 9) => mt(`M${75 - w / 2 - 9} ${y + h}Q${75 - w / 2 + 2} ${y + h - 2} ${75 - w / 2 + 8} ${y}H${75 + w / 2 - 8}Q${75 + w / 2 - 2} ${y + h - 2} ${75 + w / 2 + 9} ${y + h}Z`, '#5d6c75') + box(75 - w / 2 - 5, y + h - 2, w + 10, 2.5, '#8d9ca4');
    const tier = (y, w, h) => box(75 - w / 2, y, w, h, '#fffdf8') + box(75 - w / 2, n1(y + h * 0.42), w, n1(h * 0.58), '#33363a') + `<path d="M${75 - w / 2 + 6} ${n1(y + h * 0.7)}H${75 + w / 2 - 4}" stroke="#d9d4c4" stroke-width="3" stroke-dasharray="4 8"/>`;
    const s = st(196, 200, 7, 12.1, 21.83, OLD, { t: 5, r: 0, end: 280 });
    add('st-matsumoto', '320 256', 'まつもとじょうのてんしゅのかいだんはやく140だん、いちばんきゅうなところはやく61どで、はしごにちかい', `
    ${bg(256, '#cfe5ec')}${cloud(24, 54, 0.6)}${mt('M0 170L30 140L60 160L104 134L152 166V200H0Z', '#a9c6c9')}${mt('M22 206L34 172H116L128 206Z', '#a29f94')}${mt('M22 206L34 172H60L52 206Z', '#b8b5a9')}
    ${[[150, 78, 24], [124, 68, 20], [98, 56, 20], [74, 42, 18], [50, 32, 18]].map(([y, w, h]) => tier(y, w, h) + roof(y - 8, w, 9)).join('')}${mt('M57 43L75 30L93 43Z', '#5d6c75')}${mt('M66 32q3 -5 3 -1zM84 32q-3 -5 -3 -1z', CH)}${mt('M0 198Q70 190 152 200V210H0Z', '#8fae7c')}
    ${box(154, 0, 166, 210, '#c9a67a')}${box(154, 0, 166, 14, '#7d5a3c')}<path d="M154 60H320M154 106H320M154 152H320" stroke="#b8946a" stroke-width="2"/>${box(300, 14, 12, 190, '#8a6449')}${box(154, 200, 166, 10, '#7d5a3c')}${box(276, 42, 44, 9, '#7d5a3c')}
    ${mt(`M196 200L${n1(196 + 84.7)} ${n1(200 - 152.8)}h12L${n1(208 + 2)} 200Z`, '#a87a50')}${mt([...Array(7)].map((_, i) => `M${n1(196 + i * 12.1)} ${n1(200 - (i + 1) * 21.83)}h24v5h-24z`).join(''), '#6f4c33')}${mt([...Array(7)].map((_, i) => `M${n1(196 + i * 12.1)} ${n1(200 - (i + 1) * 21.83)}h24v2h-24z`).join(''), '#d3a878')}
    <path d="M196 200L${n1(196 + 72.6)} ${n1(200 - 131)}" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 3"/>${arc(196, 200, 42, 61)}
    ${climb(215, 156.300, 1.35, 13, 21.8, { ...BOY, armN: [[1, -13], [6, -14], [11, -20]] })}${box(152, 0, 4, 210, WHITE)}
    ${tg(76, 14, 'まつもとじょう', null, null, 13)}${tg(270, 184, 'やく 61ど', 224, 188, 14)}${tg(214, 30, 'はしごに ちかい', null, null, 12)}
    ${band2(256, 208, 'かいだんは やく 140だん', 'いちばん きゅうな ところは やく 61ど', PLUM, 17)}`);
  }

  // ---------- おなじ 3メートル ----------
  {
    const k = 11.6, H = 3 * k, x = 18, row = (y, c, g) => box(0, y - 62, 320, 62, c) + box(0, y, 320, 24, g), mini = (X, Y, o) => climb(X, Y, 0.31, 2.6, 1.8, o);
    const a = st(x, 156, 19, 4.875 * k / 19, H / 19, { side: '#7fa9c9', riser: '#7fa9c9', edge: '#47779f', lite: '#6b9bc2' }, { t: 1, r: 0.5 }), b = st(x, 236, 13, 1.957 * k / 13, H / 13, { side: '#e5b844', riser: '#e5b844', edge: '#94690f', lite: '#b98a2a' }, { t: 1, r: 0.5 });
    const v = (X, y) => dv(X, n1(y - H), y, RED, 4);
    add('st-same-height', '320 262', '3メートルあがるのに、さかは24メートル、しょうがっこうのかいだんはやく4.9メートル、いえのいちばんきゅうなかいだんはやく2メートルすすむ', `
    ${row(76, '#d5e8ec', '#a9c79a')}${row(156, '#dfe6d8', '#cbb58c')}${row(236, '#f3e2ce', '#d8bd97')}${box(0, 0, 320, 24, NAVY)}${B(160, 17, '3メートル あがるのに すすむ ながさ', WHITE, 14.5)}
    ${mt(`M${x} 76H${n1(x + 24 * k)}V${n1(76 - H)}Z`, '#6fa37c')}<path d="M${x} 76L${n1(x + 24 * k)} ${n1(76 - H)}" stroke="#4f8a63" stroke-width="2"/>${v(306, 76)}${stand([226, n1(76 - (226 - x) / 8)], 0.33, BOY)}${dh(x, n1(x + 24 * k), 86, BLU, 4)}${tg(100, 42, 'さか 24メートル', null, null, 13.5)}
    ${a.body}${v(n1(x + 4.875 * k + 10), 156)}${stand([x + 18.5, a.Y(5)], 0.33, YEL)}${dh(x, n1(x + 4.875 * k), 166, BLU, 4)}${tg(210, 122, 'しょうがっこう', null, null, 13.5)}${B(210, 149, 'やく 4.9メートル', INK, 15)}
    ${b.body}${v(n1(x + 1.957 * k + 10), 236)}${stand([x + 11.4, b.Y(6)], 0.33, GRN)}${dh(x, n1(x + 1.957 * k), 246, BLU, 4)}${tg(180, 200, 'いえの いちばん きゅうな かいだん', null, null, 13)}${B(180, 227, 'やく 2メートル', INK, 15)}`);
  }

  // ---------- さかと かいだん ----------
  {
    const y = 168, h = 24, x = 6;
    add('st-ramp-vs-stairs', '320 250', 'さかはくるまいすやベビーカーでものぼれるがながい。かいだんはみじかいが、あしをもちあげる', `
    ${bg(250, '#d9e9e4')}${cloud(48, 26, 0.9)}<circle cx="20" cy="138" r="24" fill="#a2caa7"/><circle cx="100" cy="126" r="20" fill="#a2caa7"/>${box(150, 34, 116, 112, '#e9d3b4')}${box(142, 27, 132, 9, '#7d8d96')}${box(204, 82, 48, 62, '#7d8d96')}${box(208, 86, 19, 58, '#bfe0ec')}${box(229, 86, 19, 58, '#bfe0ec')}${box(162, 52, 28, 28, '#bfe0ec')}
    ${box(0, y, 320, 42, '#b9a88c')}${box(0, y, 320, 4, '#998869')}${mt(`M${x} ${y}L${x + 192} ${y - h}H262V${y}Z`, '#8fb795')}<path d="M${x} ${y}L${x + 192} ${y - h}H262" stroke="#4f8a63" stroke-width="4" fill="none"/>
    ${mt('M262 144V168H301V160H288V152H275V144Z', '#c9b48e')}<path d="M262 145.500H275M275 153.500H288M288 161.500H301" stroke="#8a6449" stroke-width="3"/>
    ${chair(150, 150, 0.95, -7.125, GRN)}${baby(77, 159, 1.05, -7.125)}${kid(54, 162 - 19.3 * 1.05, 1.05, { ...KID, armN: [[1, -13], [6, -8], [10, -7]] })}
    ${climb(295, 160, 1.15, 13, 8, { ...BOY, flip: -1 })}
    ${dh(8, 196, 184, BLU, 5)}${dh(263, 300, 184, BLU, 5)}${tg(102, 184, 'ながい', null, null, 13.5)}${B(282, 202, 'みじかい', INK, 13.5)}
    ${tg(86, 82, 'くるまいすも ベビーカーも', null, null, 12)}${tg(272, 66, 'あしを あげる', 285, 143, 12)}${box(0, 208, 320, 42, MOSS)}${B(80, 235, 'さか', WHITE, 18)}${B(262, 235, 'かいだん', WHITE, 18)}`);
  }

  // ---------- いえと えき ----------
  {
    const c = 1, a = st(24, 170, 5, 15 * c, 23 * c, WOOD, { end: 158, base: 170 }), b = st(174, 170, 4, 30, 16, STONE, { end: 320, base: 170, t: 5 });
    add('st-look-basics', '320 256', 'みてみよう。いえのかいだんとえきのかいだんを、よこからみてどっちがきゅうかくらべる', `
    ${bg(256, '#f3e2ce')}${box(160, 0, 160, 172, '#d3e0e2')}${box(160, 0, 160, 8, '#a9bcc0')}<path d="M160 62H320M214 8V170M270 8V170" stroke="#c3d2d5" stroke-width="2"/>${box(0, 170, 320, 40, '#c6ad82')}${box(160, 170, 160, 40, '#a9b0ab')}
    ${a.body}${b.body}<path d="M18 128L${a.X(4)} 22H158M178 126L${b.X(3)} 68H320" stroke="#8a6449" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 170V126M${a.X(2) + 8} 101V70M${a.X(4) + 8} 55V24M180 170V126M${b.X(1) + 14} 138V96M${b.X(3) + 10} 106V70" stroke="#a97b55" stroke-width="3"/>
    <rect x="198" y="18" width="92" height="28" rx="5" fill="${NAVY}"/>${B(244, 38, 'えき', WHITE, 17)}${tg(44, 22, 'いえ', null, null, 16)}${box(158, 0, 4, 172, WHITE)}
    ${shadow(160, 206, 24, 4)}${back(160, 205, 1.75, { top: '#e58f86', bottom: PT, hair: '#6b4a35' })}${q(160, 112, 15)}
    ${band2(256, 208, 'どっちが きゅうかな？', 'よこから くらべて みよう', TEAL, 18)}`);
  }

  // ---------- きまりの ひょう ----------
  {
    const k = 1.1, R = [['しょうがっこう', 16, 26, '#d5e7ee', { side: '#a9c8dd', riser: '#d2e4ef', edge: '#47779f', lite: '#6b9bc2' }], ['ちゅうがっこう・デパート', 18, 26, '#dbe8d8', { side: '#a9c9ac', riser: '#d3e5d2', edge: '#4f8a63', lite: '#6fa37c' }], ['いえの なか', 23, 15, '#f3e2ce', WOOD]];
    const icon = [(x, y) => box(x, y - 26, 58, 26, '#efdcc0') + box(x + 20, y - 38, 18, 38, '#f8ecd6') + mt(`M${x + 17} ${y - 37}L${x + 29} ${y - 46}L${x + 41} ${y - 37}Z`, '#a84c39') + `<circle cx="${x + 29}" cy="${y - 29}" r="5" fill="${WHITE}"/><path d="M${x + 29} ${y - 32}v3h2.500" stroke="${INK}" stroke-width="1.300" fill="none"/>` + [3, 12, 40, 49].map(d => box(x + d, y - 21, 6, 8, '#8fb6cc')).join('') + box(x + 25, y - 12, 8, 12, '#8a6449'), (x, y) => box(x, y - 44, 58, 44, '#e6cfc0') + box(x, y - 44, 58, 5, '#c9634e') + [0, 1, 2, 3].map(d => box(x + 5 + d * 13, y - 34, 9, 10, '#8fb6cc')).join('') + mt(`M${x} ${y - 18}h58v5h-58z`, CH) + box(x + 6, y - 11, 46, 11, '#7d9fae'), (x, y) => box(x + 8, y - 26, 42, 26, '#fbf1d9') + mt(`M${x + 2} ${y - 25}L${x + 29} ${y - 46}L${x + 56} ${y - 25}Z`, '#6f8ea6') + box(x + 14, y - 18, 11, 10, '#8fb6cc') + box(x + 32, y - 17, 10, 17, '#8a6449')];
    add('st-law-table', '320 278', 'たかさとおくゆきのきまり（たかさはこれいか、おくゆきはこれいじょう）。しょうがっこう16センチ・26センチ、ちゅうがっこうやデパート18センチ・26センチ、いえのなか23センチ・15センチ', `
    ${R.map(([n, h, w, bgc, c], i) => { const y = 74 * i + 66, s = st(84, y, 2, w * k, h * k, c, { t: 4, r: 3 }), z = i > 1; return box(0, 74 * i, 320, 74, bgc) + box(0, y, 320, 8, '#c6ad82') + icon[i](14, y) + s.body + dv(n1(84 + 2 * w * k + 9), s.Y(1), s.Y(0), RED, 4) + dh(s.X(1), s.X(2), n1(s.Y(1) - 7), BLU, 4) + tg(236, 74 * i + 17, n, null, null, 12) + T(190, y - 9, 'たかさ', 12) + B(222, y - 7, h, '#a84c39', 18) + T(265, y - 9, 'おくゆき', 12) + B(302, y - 7, w, '#2f5f87', 18); }).join('')}
    ${box(0, 222, 320, 56, NAVY)}${B(160, 245, 'たかさは この すうじまで', WHITE, 16)}${B(160, 266, 'おくゆきは この すうじ いじょう（センチ）', GOLD, 13.5)}`);
  }

  // ---------- そのほかの たてもの ----------
  {
    const k = 1.36, a = st(20, 200, 3, 21 * k, 22 * k, STONE, { end: 158 }), b = st(178, 200, 3, 24 * k, 20 * k, { side: '#d9b8a4', riser: '#ecd6c8', edge: '#a8644e', lite: '#c98770' }, { end: 320 }), ya = a.Y(2), yb = b.Y(2);
    add('st-law-other', '320 256', 'それいがいのふつうのたてものは22センチ・21センチ。うえのへやがひろいたてものなどは20センチ・24センチ', `
    ${bg(256, '#dfe8e4')}${box(160, 0, 160, 210, '#f2e3d2')}${box(0, 0, 160, 76, '#cddde2')}${box(160, 0, 160, 76, '#ecd3bf')}${box(0, 74, 160, 8, '#8d9691')}${box(160, 74, 160, 8, '#a8644e')}${box(0, 200, 320, 10, '#b99c72')}
    ${[38, 106].map(x => box(x, 34, 5, 40, '#a3b7bd')).join('')}${[20, 74, 132].map(x => box(x - 11, 56, 22, 3, '#8a6449') + `<path d="M${x - 8} 58V74M${x + 8} 58V74" stroke="#8a6449" stroke-width="2.500"/>` + box(x - 5, 46, 11, 9, '#5d6c75')).join('')}
    ${[182, 206, 230, 254, 278, 302].map((x, i) => `<path d="M${x - 5} 74V62H${x + 5}V74" stroke="#8a6449" stroke-width="2.500" fill="none"/><circle cx="${x}" cy="48" r="5" fill="${SK}"/>${mt(`M${x - 5} 47a5 5 0 0 1 10 0z`, i % 2 ? '#5a4334' : '#3f3a36')}${mt(`M${x - 6} 64Q${x - 6} 54 ${x} 54T${x + 6} 64Z`, ['#6a98bd', '#c9634e', '#5f9f7f'][i % 3])}`).join('')}
    ${a.body}${b.body}${dv(a.X(2) - 9, ya, a.Y(1), RED, 5)}${dh(a.X(2), a.X(3), n1(ya - 9), BLU, 5)}${B(a.X(2) - 28, n1(ya + 20), '22', '#a84c39', 17)}${B(n1(a.X(2) + 14), n1(ya - 17), '21', '#2f5f87', 17).replace(/y="[\d.]+"/, `y="${n1(ya + 26)}"`)}
    ${dv(b.X(2) - 9, yb, b.Y(1), RED, 5)}${dh(b.X(2), b.X(3), n1(yb - 9), BLU, 5)}${B(b.X(2) - 28, n1(yb + 20), '20', '#a84c39', 17)}${B(n1(b.X(2) + 16), n1(yb + 26), '24', '#2f5f87', 17)}${box(158, 0, 4, 210, WHITE)}
    ${tg(80, 18, 'ふつうの たてもの', null, null, 13.5)}${tg(240, 18, 'うえの へやが ひろい など', null, null, 11.5)}
    ${band2(256, 208, 'たかさと おくゆきの きまり', 'あかが たかさ、あおが おくゆき（センチ）', BRN, 17)}`);
  }

  // ---------- かいだんの はば ----------
  {
    const top = (x, w, d, n, c1, c2, e) => [...Array(n)].map((_, i) => box(x, n1(36 + i * d), w, d, i % 2 ? c1 : c2) + box(x, n1(36 + (i + 1) * d - 4), w, 4, e)).join(''), head = (x, y, t, h) => `<ellipse cx="${x + 2}" cy="${y + 3}" rx="18" ry="10" fill="#2a2924" opacity=".18"/><ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="${t}"/><circle cx="${x}" cy="${y - 1}" r="9.500" fill="${h}"/><circle cx="${x - 3}" cy="${y - 4}" r="4" fill="#fff" opacity=".14"/>`;
    add('st-law-width', '320 250', 'かいだんのはばは、しょうがっこうやげきじょうは140センチいじょう、いえのなかは75センチいじょう', `
    ${bg(250, '#c9d8d4')}${box(186, 0, 134, 250, '#ecd9bd')}
    ${box(14, 36, 156, 130, '#7d8d96')}${top(22, 140, 26, 5, '#bcd3e0', '#c9dde8', '#47779f')}${box(208, 36, 91, 130, '#8a6449')}${top(216, 75, 14.44, 9, '#dcb98a', '#e6c79c', '#a97b55')}
    ${head(56, 128, '#c9634e', '#3f3a36')}${head(124, 128, '#e0b040', '#6b4a35')}${head(92, 74, '#6a98bd', '#5a4334')}${head(253.5, 108, '#5f9f7f', '#5a4334')}
    ${dh(22, 162, 180, BLU, 7)}${dh(216, 291, 180, BLU, 7)}${B(92, 204, '140センチ いじょう', INK, 14.5)}${B(253, 204, '75センチ いじょう', INK, 13.5)}
    ${tg(92, 18, 'しょうがっこう・げきじょう', null, null, 12)}${tg(253, 18, 'いえの なか', null, null, 13)}
    ${box(0, 214, 320, 36, TEAL)}${B(160, 238, 'うえから みた かいだんの はば', WHITE, 16)}`);
  }

  // ---------- 1950ねんと いま ----------
  {
    const k = 1.3, S = (x, c) => { const s = st(x, 194, 4, 15 * k, 23 * k, c, { end: x === 26 ? 142 : 314, r: 3 }); return s.body + dv(s.X(3) - 8, s.Y(3), s.Y(2), RED, 5) + dh(s.X(3), s.X(4), n1(s.Y(3) - 8), BLU, 5) + B(s.X(3) - 25, s.Y(3) + 20, '23', '#a84c39', 17) + B(s.X(3) + 10, s.Y(3) - 17, '15', '#2f5f87', 17); };
    add('st-law-1950', '320 256', '1950ねんにきまりができたときから、いえのかいだんの23センチ・15センチはかわっていない', `
    ${bg(256, '#dcc9a0')}${box(178, 0, 142, 210, '#e3ebe8')}
    ${box(0, 0, 142, 10, '#6f4c33')}${box(0, 10, 8, 186, '#7d5a3c')}${box(112, 54, 30, 34, '#fbf3dc')}<path d="M112 71H142M127 54V88M112 54H142V88H112Z" stroke="#7d5a3c" stroke-width="2.500" fill="none"/>${box(0, 194, 142, 16, '#a9a86c')}
    <path d="M32 40v14" stroke="#5a4334" stroke-width="2"/>${mt('M20 64Q32 46 44 64Z', '#f0e6cc')}<circle cx="32" cy="66" r="4.500" fill="#fbe08a"/>
    ${box(284, 50, 30, 38, WHITE)}${box(288, 54, 22, 30, '#a9d3e3')}${box(178, 194, 142, 16, '#cbb08a')}${box(188, 54, 30, 5, '#8a9ba0')}<circle cx="203" cy="50" r="7" fill="#8dbb95"/>
    ${S(26, OLD)}${S(198, { side: '#e9d6b6', riser: '#fffdf8', edge: '#b98a5c', lite: '#d9ad78' })}
    ${box(142, 0, 36, 210, '#f0dfb8')}${mt('M147 92H160V80L175 100L160 120V108H147Z', ORG)}
    ${tg(74, 26, '1950ねん', null, null, 15)}${tg(249, 26, 'いま', null, null, 15)}
    ${band2(256, 208, 'いえの かいだんの すうじは おなじ', 'たかさ 23センチ・おくゆき 15センチ', BRN, 16)}`);
  }

  // ---------- 16センチの はじまり ----------
  {
    const doc = (x, r, y, a, c) => at(x, 76, r, 1, mt('M-46 -52H50V60H-46Z', '#6b4a33').replace('/>', ' opacity=".3"/>') + mt('M-49 -56H47V56H-49Z', '#f7ecd0') + mt('M-49 -56H47V-30H-49Z', c) + B(-1, -37, y, WHITE, 16) + B(-1, -8, a, INK, 14.5) + B(-1, 23, '16センチ いか', '#a84c39', 14) + '<path d="M-38 6H36M-38 36H36M-38 45H14" stroke="#d9c698" stroke-width="2.500"/>' + `<circle cx="-1" cy="-55" r="4" fill="${CH}"/>`);
    const s = st(150, 206, 4, 39, 24, OLD, { end: 320, t: 6, r: 5 });
    add('st-16cm-origin', '320 262', '1934ねんのもんぶしょうのきまりと、1936ねんのないむしょうのきまりに、しょうがっこうのかいだんは16センチいかとあった', `
    ${bg(262, '#d8bf95')}<path d="M0 26H320M0 58H320M0 90H320M0 122H320M0 154H320" stroke="#c7ab7d" stroke-width="2"/>${box(0, 0, 320, 8, '#7d5a3c')}${box(0, 206, 320, 10, '#9a7048')}
    ${doc(60, -2, '1934ねん', 'もんぶしょう', '#4f6f8c')}${doc(168, 1.5, '1936ねん', 'ないむしょう', '#5b7a5c')}
    ${s.body}${shadow(34, 208, 18, 3)}${stand([32, 207], 1.35, { ...BOY, top: '#3f4f66', bottom: '#8a7a5c', armN: [[1, -13], [5, -8], [9, -8]] })}${climb(s.foot(2, 0.3)[0], s.Y(2), 1.35, 33, 24, { ...KID, top: '#7b4f66' })}
    ${dv(141, 182, 206, RED, 5)}${tg(98, 166, '16センチ いか', 141, 194, 12)}
    ${band2(262, 212, 'しょうがっこうの こども よう', '1だんの たかさは 16センチ いか', NAVY, 17)}`);
  }

  // ---------- わけは わからない ----------
  {
    const k = 1.75, s = st(106, 196, 3, 26 * k, 16 * k, { side: '#a9c8dd', riser: '#d2e4ef', edge: '#47779f', lite: '#6b9bc2' }, { end: 320, base: 206, t: 6, r: 5 });
    add('st-16cm-unknown', '320 252', 'なぜ16センチなのか、はっきりしたわけはみつかっていない', `
    ${bg(252, '#e2e8da')}${box(0, 0, 320, 8, '#c0cbb4')}${box(18, 24, 62, 74, '#8a6449')}${box(22, 28, 54, 66, '#6b4a33')}${[0, 1].map(j => [['#c9634e', 8], ['#6a98bd', 10], ['#e5b844', 7], ['#5f9f7f', 9], ['#8f7ab0', 8]].map(([c, w], i) => box(25 + i * 10, 34 + j * 32 + (i % 2) * 3, w, 25 - (i % 2) * 3, c)).join('') + box(22, 59 + j * 32, 54, 4, '#a97b55')).join('')}
    ${box(0, 196, 320, 12, '#c6ad82')}${s.body}${stand([54, 200], 1.9, { ...BOY, armN: [[1, -13], [7, -9], [8, -17]], head: -10 })}
    ${dv(s.X(2) - 12, s.Y(2), s.Y(1), RED, 6)}${tg(144, 92, '16センチ', s.X(2) - 12, s.Y(2) + 14, 14)}
    ${climb(s.X(2) + 34, s.Y(2), 1.35, 0, 0, { ...KID, legN: [[1, 0], [1, 9], [1, 17]], armN: [[1, -13], [6, -11], [8, -18]] })}
    ${q(102, 48, 17)}${q(286, 34, 14)}${q(150, 28, 11)}
    ${band2(252, 204, 'なぜ 16センチ？', 'はっきりした わけは みつかって いない', PLUM, 18)}`);
  }
})();
