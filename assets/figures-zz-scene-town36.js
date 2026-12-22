// 場面の図：まちのなか その36（エスカレーターの てすりの いりこみぐち・れきし・ことば）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const label = (x, y, s, z, c = INK, a = 'start') => T(x, y, s, z, c, a, 700);
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  const simple = (x, y, n, w, h, c = STD, L = 24, R = 24) => { let q = `M${n1(x - L)} ${y}H${x}`; for (let i = 0; i < n; i++) q += `v${n1(-h)}h${n1(w)}`; const X = n1(x + n * w), Y = n1(y - n * h); return { X, Y, foot: i => [n1(x + (i + 0.5) * w), n1(y - (i + 1) * h)], body: `<path d="${q}H${X + R}V${Y + 16}H${n1(X + 5)}L${n1(x + 5)} ${y + 16}H${x - L}Z" fill="${TR}"/><path d="${q}H${X + R}V${Y + 6}H${n1(X + 2)}L${n1(x + 2)} ${y + 6}H${x - L}Z" fill="${c}"/><path d="${q}H${X + R}" stroke="#e6ecee" stroke-width="2.200" fill="none"/>`, rail: (k) => { const g = n1(k * 0.3), l = `M${n1(x - L + 6)} ${y - 5}Q${n1(x - L - 2)} ${y - 6} ${n1(x - L - 2)} ${n1(y - k / 2)}T${n1(x - L + 8)} ${n1(y - k)}H${n1(x - g)}L${n1(X - g)} ${n1(Y - k)}H${X + R - 8}Q${X + R + 2} ${n1(Y - k)} ${X + R + 2} ${n1(Y - k / 2)}T${X + R - 6} ${n1(Y - 5)}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="#cde2e8" opacity=".75"/><path d="${l}" stroke="${INK}" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; } }; };
  const front = (cx, y, W, n, h, k = 0.95) => { let o = '', w = W, Y = y; const R = []; for (let i = 0; i < n; i++) { const H = h * k ** i; R.push([Y, w]); o += box(n1(cx - w / 2), n1(Y - H), n1(w), n1(H), i % 2 ? '#74858e' : '#7d8e97') + `<path d="${[...Array(Math.round(W / 12))].map((_, j, a) => `M${n1(cx - w / 2 + (j + 0.5) * w / a.length)} ${n1(Y - H)}v${n1(H)}`).join('')}" stroke="#93a4ac" stroke-width="1.500"/>` + box(n1(cx - w / 2), n1(Y - H), n1(w), 3, '#e6ecee') + box(n1(cx - w / 2), n1(Y - H + 3), n1(w), 1.8, CH); Y -= H; w *= k; } return { o, Y, w }; };
  const curl = (x, y, r, a0, a1, c = '#e0903e', w = 5) => { const q = a => [n1(x + r * Math.cos(a * Math.PI / 180)), n1(y + r * Math.sin(a * Math.PI / 180))], s = a1 > a0 ? 1 : 0, e = q(a1), t = a1 + (s ? 90 : -90); return `<path d="M${q(a0).join(' ')}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${s} ${e.join(' ')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${e.join(' ')}) rotate(${t})" d="M${n1(w * 1.7)} 0L${n1(-w * 0.3)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/>`; };
  const topP = (x, y, s, c, h, d) => at(x, y, 0, `${s} ${s * d}`, `<path d="M4 12Q12 22 16 34" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="17" cy="36" r="4" fill="#f3cfae"/><path d="M-8 0Q-8 -19 1 -19T9 0T1 19T-8 0Z" fill="${c}"/><circle cx="1" r="11" fill="${h}"/><path d="M8 -8Q13 0 8 8Z" fill="#f3cfae"/><path d="M12 -2l3 2l-3 2z" fill="#f3cfae"/>`);
  const belt = (d, w = 14) => `<path d="${d}" stroke="#2b2a27" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5f5c55" stroke-width="${n1(w * 0.22)}" fill="none" stroke-linecap="round"/>`;
  const NAVY = '#36506b', GOLD = '#fbe08a', RC = '#c9634e', RD = '#a84c39', YC = '#e0b040', RED = '#d9503f', CH = '#e5b844', STL = '#c3ced2', STD = '#8496a0', TR = '#4f5d65', TEAL = '#35606a', PLUM = '#5b5276', BRN = '#6b4a33', ORG = '#d98a3c', SK = '#f3cfae';
  // ぼうし。あたまの まんなかが 0,0、はんけい 9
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
  // まえむきの ひとに ぼうしや きものを たす
  const pers = (x, y, s, o = {}) => person(x, y, s, o) + at(x, y, 0, s, (o.robe ? mt('M-7 -14L-7.500 -1H7.500L7 -14Z', o.top) + mt('M-7.500 -1H7.500V1H-7.500Z', INK) + mt('M-3.500 -24H3.500L0 -17Z', WHITE) + box(-7, -17, 14, 5, o.obi || '#e9d9a8') : '') + (o.suit ? mt('M-3.500 -24H3.500L0 -15Z', WHITE) + mt('M-1 -23H1L1.500 -17L0 -15L-1.500 -17Z', o.suit) : '') + (o.skirt ? mt('M-7 -14H7L10 0H-10Z', o.skirt) : '') + at(0, -31, 0, 0.94, hatOf(o.hat, o.hc || '#4a4f5c')) + (o.mus ? mt('M-4 -27.500Q0 -30 4 -27.500Q0 -26.300 -4 -27.500Z', o.mus) : ''));
  const P1 = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, P2 = { top: YC, bottom: '#c9634e', long: true, hair: '#6b4a35' };
  // むかしの ひと
  const GENT = { top: '#5a6472', bottom: '#4a4f5c', hair: '#4a3a30', hat: 'bowl', hc: '#3f3a3a' }, LADY = { top: '#b0708a', skirt: '#8f5670', hair: '#6b4a35', hat: 'lady', hc: '#7c4860' }, LAD2 = { ...LADY, top: '#5f9f7f', skirt: '#47806a', hc: '#3c6b58' }, GEN2 = { ...GENT, top: '#8a6a4c', bottom: '#5c4a3c', hc: '#5c4a3c' };
  const KA = { robe: '#7f6aa3', obi: '#f0c987', hair: '#2f2b2a', hat: 'bun' }, KB = { robe: '#c96a78', obi: '#cfe0b8', hair: '#2f2b2a', hat: 'bun' }, KC = { robe: '#4f6f8c', obi: '#3a4450', hair: '#2f2b2a', hat: 'bowl', hc: '#3f3a3a' }, KD = { robe: '#5f8f78', obi: '#e9d9a8', hair: '#2f2b2a' };
  // だんの ない うごく さか。(x, y) から よこ w、たかさ h
  const ramp = (x, y, w, h, L = 22, R = 22) => { const X = x + w, Y = y - h, N = Math.round(w / 9), t = i => i / N; const comb = (a, b, d) => box(d > 0 ? a - 16 : a, b - 3, 16, 5, CH) + `<path d="M${a} ${b - 1.5}l${d * 7} ${n1(-d * 7 * h / w - 1)}" stroke="${CH}" stroke-width="3" stroke-linecap="round"/>`;
    return { X, Y, foot: k => [n1(x + w * k), n1(y - h * k - 3)], body: mt(`M${x - L} ${y}H${x}L${X} ${Y}H${X + R}V${Y + 14}H${X + 4}L${x + 4} ${y + 14}H${x - L}Z`, TR) + `<path d="M${x} ${y - 1}L${X} ${Y - 1}" stroke="#7d5a3c" stroke-width="6"/><path d="${[...Array(N + 1)].map((_, i) => `M${n1(x + w * t(i))} ${n1(y - h * t(i) - 1)}l${n1(-1.5)} -5`).join('')}" stroke="#a97c52" stroke-width="3" stroke-linecap="round"/>` + comb(x, y, 1) + comb(X, Y, -1),
      rail: (k, c = '#c39a6a', r = '#5c3b28') => { const g = k * 0.25, l = `M${x - L + 4} ${y - 2}V${y - k + 7}Q${x - L + 4} ${y - k} ${x - L + 12} ${y - k}H${n1(x - g)}L${n1(X - g)} ${Y - k}H${X + R - 12}Q${X + R - 4} ${Y - k} ${X + R - 4} ${Y - k + 7}V${Y - 2}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="${c}"/><path d="${l}" stroke="${r}" stroke-width="4.200" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; } }; };
  // むかしの きの てすり
  const oldRail = (e, k, c = '#b98a5c', r = '#5c3b28') => e.rail(k).replace('#cde2e8" opacity=".75', c).replace(INK, r);
  const combs = (x, y, w, n, h, c = '#dfe6e8', d = '#8496a0') => { const p = w / n; return `<g>${[...Array(n)].map((_, i) => mt(`M${n1(x + i * p + p * 0.18)} ${y + 1}V${y - h + 2}Q${n1(x + (i + 0.5) * p)} ${y - h - 2} ${n1(x + i * p + p * 0.82)} ${y - h + 2}V${y + 1}Z`, c)).join('')}</g>`; };
  const bub = (x, y, w, h, tx, ty) => `<path d="M${x + w / 2 - 8} ${y + h / 2}L${tx} ${ty}L${x + w / 2 + 8} ${y + h / 2}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>`;

  // ---------- ちいさな こどもと いりこみぐち ----------
  add('esc-hr-inlet-kids', '320 262', '0さいから5さいのこどもがはさまれたところは、てすりのいりこみぐちがいちばんおおかった', `
    ${bg(262, '#e4ebe8')}${box(0, 0, 320, 8, '#c3ced2')}<path d="M190 8V194M280 8V194M170 110H320" stroke="#d3dedb" stroke-width="1.500"/>${box(0, 194, 320, 68, '#d8bd97')}${box(0, 194, 320, 4, '#c0a077')}
    ${mt('M-6 58L62 88H112Q146 90 146 118V132Q144 152 120 156H-6Z', '#cde2e8')}<path d="M44 140L86 92M62 142L104 94" stroke="${WHITE}" stroke-width="6" opacity=".5"/>
    ${mt('M-6 122L40 146H126Q134 146 134 154V198H-6Z', '#a9b8be')}${mt('M-6 122L40 146H126Q134 146 134 154H38L-6 131Z', '#d3dcdf')}${box(-6, 184, 140, 14, STD)}
    ${belt('M-10 58L58 88H110Q152 90 152 122V134Q152 168 118 168', 12)}<rect x="107" y="153" width="25" height="30" rx="7" fill="#b98d2c"/><rect x="111" y="153" width="21" height="27" rx="6" fill="#ffd34d"/><path d="M116 159V174M121.500 159V174M127 159V174" stroke="#b98d2c" stroke-width="2.200" stroke-linecap="round"/>
    <circle cx="128" cy="166" r="31" fill="none" stroke="${RED}" stroke-width="3.500" stroke-dasharray="8 5"/>
    ${shadow(232, 205, 26, 3.5)}${shadow(281, 205, 17, 2.5)}${person(232, 204, 2.35, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#4a3a30', long: true, arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L12.500 -14" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SK}"/>` })}${person(281, 204, 1.4, { top: '#e58f86', bottom: '#4f6f8c', hair: '#6b4a35', arm: `<path d="M-6 -21.500L-13 -23.500M6 -21.500L8.600 -13.500" stroke="#e58f86" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${SK}"/>` })}<circle cx="262" cy="171" r="4.500" fill="${SK}"/>
    ${tg(160, 24, 'ちいさな こども（0〜5さい）が はさまれた ところ', null, null, 11.6)}${tg(66, 122, 'いりこみぐち', 116, 160, 12.5)}
    ${band2(262, 212, 'いりこみぐちが いちばん おおい', '「ふめい」を のぞいて。てを ちかづけない', PLUM, 16).replace('13.500', '12.500')}`);

  // ---------- しるしと だん ----------
  {
    const e = simple(26, 196, 6, 43.3, 25, STD, 40, 60), f = e.foot(2), k = 62, my = x => n1(196 - (x - 26 + k * 0.3) * 25 / 43.3 - k);
    add('esc-look-hr', '320 262', 'てすりのもようやつなぎめを1つきめて、じぶんのだんとならんですすむかみる', `
    ${bg(262, '#f1e4cf')}${box(0, 0, 320, 7, '#dcc8a8')}<rect x="22" y="58" width="50" height="44" rx="3" fill="${WHITE}"/>${box(26, 62, 42, 36, '#bfe0ec')}${mt('M0 212H26L320 42V262H0Z', '#d8bd97')}
    ${e.rail(k).replace('4.200', '11')}${e.body}<path d="M${n1(f[0] - 21)} ${f[1] + 2}h42" stroke="#ffd34d" stroke-width="6"/>
    ${stand(f, 1.65, { ...P1, armN: [[1, -13], [8, -13], [15, -20]] })}
    <path d="M183 ${my(183)}l13 -7.500" stroke="#ffd34d" stroke-width="8"/><circle cx="190" cy="${n1(my(190))}" r="17" fill="none" stroke="${RED}" stroke-width="3.500"/>
    ${going(214, 24, 248, 4.5, ORG, 6)}${going(182, 157, 226, 131.500, ORG, 7)}
    ${tg(108, 22, 'しるし', 187, n1(my(187)), 13)}${tg(80, 186, 'じぶんの だん', n1(f[0] - 10), f[1] + 2, 12.5)}
    ${band2(262, 212, 'しるしと じぶんの だん、', 'ならんで すすむ？', PLUM, 16)}`);
  }

  // ---------- はなれて みる ----------
  {
    const f = front(190, 170, 104, 6, 16, 0.92), k = f.w / 104, S = [-1, 1];
    add('esc-look-inlet', '320 256', 'おりぐちで、てすりがゆかのちかくにもぐるところを、はなれてみる。てはちかづけない', `
    ${bg(256, '#e9dfcd')}${box(0, 0, 320, 8, '#d6c6a6')}${box(20, 48, 58, 58, WHITE)}${box(24, 52, 50, 50, '#bfe0ec')}${box(0, 166, 320, 60, '#cdb591')}${box(0, 166, 320, 4, '#a98d64')}
    ${S.map(s => mt(`M${190 + s * 56} 170V96L${n1(190 + s * (52 * k + 8))} ${n1(f.Y - 36)}V${n1(f.Y)}Z`, '#cde2e8')).join('')}${mt(`M116 170H264L${n1(190 + 52 * k + 12)} ${n1(f.Y)}H${n1(190 - 52 * k - 12)}Z`, '#a9b8be')}${f.o}
    ${mt('M126 170H254L262 190H118Z', '#b7c6cc')}${box(126, 170, 128, 4, CH)}
    ${S.map(s => { const x = 190 + s * 74; return mt(`M${x - s * 14} 94L${n1(190 + s * (52 * k + 5))} ${n1(f.Y - 38)}h${s * 10}L${x + s * 9} 94Z`, '#2b2a27') + `<rect x="${x - 19}" y="96" width="38" height="98" rx="12" fill="#8fa0a8"/><rect x="${x - 19}" y="96" width="33" height="94" rx="12" fill="#c3ced2"/>` + belt(`M${x} 97V160`, 17) + `<rect x="${x - 15}" y="154" width="30" height="24" rx="7" fill="#b98d2c"/><rect x="${x - 15}" y="154" width="27" height="21" rx="6" fill="#ffd34d"/><path d="M${x - 9} 160h14M${x - 9} 165h14M${x - 9} 170h14" stroke="#b98d2c" stroke-width="2" stroke-linecap="round"/>`; }).join('')}
    ${going(96, 104, 96, 146, ORG, 6)}${going(284, 104, 284, 146, ORG, 6)}
    ${shadow(40, 211, 22, 3)}${back(40, 210, 1.75, { top: '#e58f86', hair: '#6b4a35' })}<path d="M62 158L92 163" stroke="${INK}" stroke-width="2.500" stroke-dasharray="4 4"/>
    ${tg(94, 26, 'てすりが もぐる ところ', 116, 156, 12.5)}
    ${band2(256, 210, 'はなれて みるだけ', 'てを ちかづけない', PLUM, 16)}`);
  }

  // ========== れきし ==========
  {
    const F = 34, y0 = 32, fl = i => y0 + (5 - i) * F, st = (i) => { const y = fl(i), r = i % 2, d = r ? 1 : -1, x = r ? 70 : 146; let q = `M${x} ${y}`; for (let j = 0; j < 8; j++) q += `v${-F / 8}h${d * 9.5}`; return `<path d="${q}V${y - F + 5}L${x + d * 6} ${y}Z" fill="${BRN}"/><path d="M${x} ${y - 13}L${x + d * 76} ${y - F - 11}" stroke="#a97c52" stroke-width="2"/>`; };
    const shelf = i => box(236, fl(i) - 14, 24, 10, ['#c96a78', '#6a98bd', '#e0b040', '#5f9f7f', '#b0708a'][i]) + box(233, fl(i) - 10, 30, 6, '#a97c52') + box(235, fl(i) - 4, 3, 4, BRN) + box(258, fl(i) - 4, 3, 4, BRN);
    add('esc-h-before-elevator', '320 266', 'エスカレーターのまえは、かいだんか、エレベーター。1857ねん、ニューヨークの5かいだてのデパートに、オーチスがはじめてひとをのせるエレベーターをつけた', `
    ${bg(266, '#cfe5ea')}${cloud(28, 40, 0.8)}${box(-6, 78, 44, 130, '#c08f74')}${box(284, 64, 44, 144, '#b98a70')}<path d="M6 96V200M20 96V200M298 84V200M312 84V200" stroke="#e3c3a8" stroke-width="6" stroke-dasharray="12 12"/>
    ${mt('M44 24H276L270 32H50Z', '#b3a27f')}${box(40, 18, 240, 7, '#d9c9a4')}${box(52, 32, 216, 170, '#e2d3b0')}${[0, 1, 2, 3, 4].map(i => box(60, fl(i) - F, 200, F, i % 2 ? '#f8efdc' : '#f3e6d6')).join('')}
    ${[0, 1, 2, 3].map(st).join('')}${box(180, 32, 44, 170, '#6f7f88')}<path d="M183 32V202M221 32V202" stroke="#a9b8be" stroke-width="2"/><path d="M202 32V114" stroke="#2f3336" stroke-width="2.500"/>
    ${[0, 1, 2, 3, 4].map(i => box(60, fl(i) - 3, 118, 4, '#b99b76') + box(226, fl(i) - 3, 34, 4, '#b99b76')).join('')}${[0, 1, 2, 3].map(shelf).join('')}${box(178, 32, 3, 170, '#b99b76')}${box(223, 32, 3, 170, '#b99b76')}
    ${mt('M190 118L202 108L214 118Z', '#3a3f42')}${box(184, 116, 36, 40, '#a9713f')}${box(187, 119, 30, 34, '#fbf1d9')}${pers(195, 153, 0.62, { top: '#5a6472', bottom: '#4a4f5c', hat: 'top', hc: '#3f3a3a' })}${pers(210, 153, 0.58, LADY)}${arrow(202, 70, 0, 22, '#f0b27a', 7)}
    ${stand([98, n1(fl(0) - 4 * F / 8)], 0.62, { ...LADY, flip: -1, armN: [[1, -13], [5, -9], [9, -12]] })}${stand([117, n1(fl(1) - 4 * F / 8)], 0.62, { ...GENT, hat: 'top', armN: [[1, -13], [5, -9], [9, -12]] })}
    ${box(0, 200, 320, 16, '#b7a68a')}${tg(36, 142, 'かいだん', 80, 162, 12)}${tg(272, 48, 'エレベーター', 216, 122, 12)}
    ${band2(266, 214, 'まえは かいだんか エレベーター', '1857ねん ニューヨークの 5かいだて デパート', NAVY, 16).replace('13.500', '12.500')}`);
  }

  // ---------- しろきや ----------
  add('esc-h-shirokiya', '320 256', '1911ねん、しろきやがにっぽんのデパートではじめてエレベーターをつけた。エレベーターのかかりのひとは、ごはんをたべるひまもなかった', `
    ${bg(256, '#ead9bd')}${box(0, 0, 320, 14, '#8a6449')}${box(0, 150, 320, 40, '#d2b48a')}${box(0, 188, 320, 24, '#a9794f')}${box(0, 188, 320, 4, '#c79a6c')}<path d="M150 150V188M190 150V188M230 150V188M270 150V188M310 150V188" stroke="#b9966a" stroke-width="2"/>
    ${box(10, 28, 118, 162, '#7a5238')}${box(18, 38, 102, 152, '#4d3a30')}${box(26, 46, 86, 142, '#f3dfb4')}${box(26, 46, 86, 8, '#d9b77c')}${box(26, 150, 86, 38, '#c79a6c')}
    <path d="${[0, 1, 2, 3].map(i => `M${28 + i * 6} 38V188`).join('')}M28 60L46 80L28 100L46 120L28 140L46 160L28 180M46 60L28 80L46 100L28 120L46 140L28 160L46 180" stroke="#b98d2c" stroke-width="1.800" fill="none"/>
    ${pers(74, 187, 2.35, { top: '#3f5a74', bottom: '#33475c', hair: '#2f2b2a', hat: 'cap', hc: '#3f5a74' })}<path d="M74 132V158" stroke="${CH}" stroke-width="3" stroke-dasharray="3 5"/>
    ${box(99, 162, 21, 4, BRN)}${box(101, 166, 3, 22, BRN)}${box(115, 166, 3, 22, BRN)}${box(101, 153, 17, 9, '#a83c34')}${box(103, 154.500, 13, 4, WHITE)}<circle cx="109.500" cy="156.500" r="1.500" fill="${RED}"/>
    ${[[152, 1.28, KA], [188, 1.34, KC], [224, 1.24, KB], [259, 1.32, { ...GEN2, top: '#6b7d5c' }], [293, 1.26, KD]].map(([x, s, o]) => shadow(x, 201, 13, 2.5) + stand([x, 200], s, { flip: -1, armN: [[0, -13], [3, -8], [7, -5]], ...o })).join('')}
    ${tg(74, 24, 'エレベーターの かかり', 74, 96, 12)}${tg(226, 100, 'ならぶ おきゃくさん', null, null, 12)}${tg(228, 40, '1911ねん しろきや', null, null, 14)}
    ${band2(256, 208, 'ごはんを たべる ひまも なかった', 'のりたい ひとが おおすぎて', NAVY, 16.5)}`);

  // ---------- ざうり ----------
  {
    const roll = (x, y, c, d) => box(x, y, 20, 7, c) + `<circle cx="${x + 20}" cy="${y + 3.5}" r="3.500" fill="${d}"/><circle cx="${x + 20}" cy="${y + 3.5}" r="1.200" fill="${WHITE}"/>`;
    const G = ['#c96a78', '#6a98bd', '#e0b040', '#5f9f7f', '#e58f86', '#e09a4a', '#8b77ad', '#a9794f'];
    add('esc-h-zauri', '320 268', 'めいじのなかごろまで、みせではたたみにすわって、くらからしなものをだしてもらう「ざうり」だった。めいじのおわりごろ、しなものをならべるうりかたにかわった', `
    ${bg(268, '#ecdcbd')}${box(0, 0, 160, 14, BRN)}${box(0, 14, 10, 150, '#8a6449')}${box(16, 62, 54, 90, '#5f5147')}${mt('M22 152V82L43 66L64 82V152Z', '#f6f1e6')}${mt('M18 84L43 64L68 84L64 88L43 71L22 88Z', '#55606a')}${box(35, 104, 16, 48, '#54636b')}${box(37, 106, 5.5, 46, '#75838b')}
    <path d="M92 14V150M126 14V150M92 60H160M92 105H160" stroke="#a97c52" stroke-width="2.500"/>${box(0, 148, 160, 74, '#b9bf7c')}${box(0, 148, 160, 4, '#7d8650')}<path d="M82 152L68 222M0 180H160" stroke="#7d8650" stroke-width="2.500"/>
    ${stand([84, 157], 0.95, { ...KD, flip: 1, armN: [[1, -13], [6, -8], [12, -9]] })}${roll(88, 126, '#6a98bd', '#4f7fa8')}${roll(89, 119, '#c96a78', '#a84c5a')}
    ${kid(32, 187, 1.35, { ...KC, hat: '', sit: 1, armN: [[1, -12], [8, -8], [15, -4]] })}${kid(132, 187, 1.35, { ...KA, sit: 1, flip: -1, armN: [[1, -12], [6, -6], [11, -4]] })}${mt('M62 186L106 186L112 197H56Z', '#e58f86')}<path d="M70 189l5 5M84 188l5 5M98 189l4 5" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>${roll(74, 180, '#e58f86', '#b35f66')}
    <g transform="translate(160 0)">${box(0, 0, 160, 222, '#f6ecd8')}${box(0, 0, 160, 10, '#c9b48c')}${box(0, 176, 160, 46, '#c79a6c')}${[56, 90].map((y, r) => box(14, y, 132, 5, '#a97c52') + G.slice(r * 4, r * 4 + 4).map((c, i) => r ? box(20 + i * 33, y - 12, 24, 4, WHITE) + box(20 + i * 33, y - 8, 24, 8, c) + box(20 + i * 33, y - 18, 24, 6, c) : mt(`M${22 + i * 33} ${y}v-22h20v22zM${18 + i * 33} ${y - 22}h28v8h-28z`, c) + box(22 + i * 33, y - 11, 20, 4, WHITE)).join('')).join('')}
    ${box(12, 134, 136, 48, '#8a6449')}${box(16, 126, 128, 34, '#d5e8ea')}${G.map((c, i) => box(21 + i * 15, 146, 11, 12, c)).join('')}<path d="M24 156L46 128M100 156L122 128" stroke="${WHITE}" stroke-width="4" opacity=".6"/>${box(12, 158, 136, 5, '#a97c52')}
    ${stand([52, 203], 1.35, { ...KB, armN: [[1, -13], [6, -8], [10, -12]] })}${stand([116, 203], 1.35, { ...GENT, flip: -1, armN: [[1, -13], [4, -7], [6, -2]] })}</g>${box(158.5, 0, 3, 222, WHITE)}
    ${tg(43, 46, 'くら', 43, 78, 12)}${tg(122, 82, 'しなもの', 100, 126, 11.6)}${tg(82, 210, 'たたみ', null, null, 11.6)}
    ${box(0, 222, 320, 46, NAVY)}${box(158.5, 222, 3, 46, WHITE)}${B(80, 241, 'ざうり', WHITE, 15)}${T(80, 259, 'すわって みせて もらう', 12, GOLD, 'middle', 700)}${B(241, 241, 'ならべて うる', WHITE, 15)}${T(241, 259, 'めいじの おわりごろ', 12, GOLD, 'middle', 700)}`);
  }

  // ---------- ふたつの アイデア ----------
  {
    const r = ramp(34, 104, 96, 40, 34, 40), e = simple(194, 104, 5, 17.32, 10, STD, 34, 50), m = simple(88, 226, 5, 19.05, 11, STD, 40, 44);
    add('esc-h-two-ideas', '320 282', 'リノのうごくさか（はしにくし）と、シーバーガーのたいらなだんを、オーチスがひとつにして、いまのエスカレーターになった', `
    ${bg(282, '#dfe9e4')}<defs><clipPath id="esc-h-two-ideas-a"><rect width="158" height="122"/></clipPath><clipPath id="esc-h-two-ideas-b"><rect x="162" width="158" height="122"/></clipPath></defs>
    <g clip-path="url(#esc-h-two-ideas-a)">${box(0, 0, 160, 122, '#f0dfc2')}${mt('M0 107H34L130 67H160V122H0Z', '#cdb591')}${r.rail(26)}${r.body}${stand(r.foot(0.72), 0.78, LADY)}</g>
    <g clip-path="url(#esc-h-two-ideas-b)">${box(160, 0, 160, 122, '#e6dbe4')}${mt('M160 107H194L280 57H320V122H160Z', '#c4b0b8')}${oldRail(e, 26)}${e.body}${stand(e.foot(1), 0.78, GENT)}</g>
    ${box(0, 122, 320, 4, WHITE)}${mt('M0 229H88L183 174H320V240H0Z', '#cdb591')}${m.rail(34)}${m.body}${box(66, 222, 22, 6, CH)}${box(184, 168, 24, 6, CH)}
    ${stand(m.foot(1), 0.82, P1)}${stand(m.foot(3), 0.74, P2)}${going(36, 132, 62, 158, ORG, 8)}${going(286, 134, 258, 158, ORG, 8)}
    ${tg(42, 18, 'リノ', null, null, 13.5)}${tg(218, 18, 'シーバーガー', null, null, 13.5)}${tg(48, 42, 'うごく さか', 70, 87, 11.6)}${tg(124, 109, 'くし', 128, 63, 11.6)}${tg(268, 109, 'たいらな だん', 254, 75, 11.6)}
    ${tg(252, 198, 'オーチス 1919ねん', null, null, 12)}${tg(30, 206, 'くし', 78, 225, 11.6)}
    ${band(282, 240, 'ふたつを あわせて いまの かたち', NAVY, 17)}`);
  }

  // ---------- エイムズの え ----------
  {
    const N = 7, a = 30 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), X = 88, Y = 160, U = [...Array(N)].map((_, i) => [X + i * 23, Y - i * 23 * s / c]);
    add('esc-h-ames', '320 256', '1859ねん、エイムズは、ななめのわっかのベルトにだんをならべる「まわるかいだん」のとっきょをとった。でもつくられなかった', `
    ${bg(256, '#8a5f42')}<path d="M0 44H320M0 98H320M0 152H320" stroke="#7a5238" stroke-width="2.500"/>${at(160, 104, -2, 1, box(-114, -88, 236, 188, '#5f402c') + box(-120, -94, 236, 188, '#f4e6c4') + box(-120, 86, 236, 8, '#e0cda2'))}
    <path d="M56 176H100M222 88H262M222 88V176H56M222 176H262" stroke="#8a765a" stroke-width="3" fill="none"/><path d="M56 181h206M222 93h40" stroke="#c9b58c" stroke-width="3" stroke-dasharray="4 4"/>
    <path d="M${X - 6} ${Y - 2}L${X + 146} ${n1(Y - 88)}A11 11 0 0 1 ${X + 158} ${n1(Y - 68)}L${X + 6} ${Y + 18}A11 11 0 0 1 ${X - 6} ${Y - 2}Z" stroke="#6f7f88" stroke-width="4" fill="#dfd2ae"/>${[[X + 1, Y + 8], [X + 151, n1(Y - 78)]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#a9b8be"/><circle cx="${x}" cy="${y}" r="2.500" fill="#54636b"/>`).join('')}
    ${U.slice(0, 6).map(([x, y]) => mt(`M${x} ${n1(y - 3)}v-13h21v2z`, '#9aa8ad') + box(x, n1(y - 17), 22, 3, '#6f7f88') + mt(`M${n1(x + 12)} ${n1(y + 16)}v11h20l-1 -22z`, '#c3bda2')).join('')}
    ${going(108, 104, 146, 82, '#b5603f', 5)}${going(212, 134, 176, 155, '#b5603f', 5)}
    ${at(290, 176, 24, 1, mt('M-3 14L0 26L3 14Z', INK) + mt('M-3 14Q-16 -30 4 -72Q20 -30 3 14Z', '#eef0ec') + mt('M0 14Q-2 -30 4 -72Q20 -30 3 14Z', '#cfd8d8'))}${box(8, 180, 26, 22, '#36424a')}${box(13, 172, 16, 9, '#54636b')}
    ${tg(112, 36, '1859ねん とっきょ', null, null, 13.5)}${tg(220, 64, 'まわる かいだん', 188, 92, 12.5)}
    ${band2(256, 208, 'えに かいた だけ', 'つくられなかった', NAVY, 17)}`);
  }

  // ---------- コニーアイランド ----------
  {
    const r = ramp(92, 148, 130, 56, 28, 40);
    add('esc-h-reno-coney', '320 262', '1896ねん、リノのうごくさかが、ニューヨークのコニーアイランドのさんばしで2しゅうかん、のりものとしてうごいた', `
    ${bg(262, '#cfe5ea')}${sun(296, 22, 11)}${cloud(196, 24, 0.7)}<circle cx="40" cy="80" r="33" fill="none" stroke="#c9849a" stroke-width="4"/><path d="M7 80H73M40 47V113M16.700 56.700L63.300 103.300M63.300 56.700L16.700 103.300M40 80L22 150M40 80L58 150" stroke="#d9a3b2" stroke-width="2.500"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => box(n1(40 + 33 * Math.cos(a / 57.3) - 5), n1(80 + 33 * Math.sin(a / 57.3)), 10, 7, ['#e0b040', '#6a98bd', '#c9634e', '#5f9f7f'][i % 4])).join('')}
    ${box(0, 146, 320, 70, '#6aa3c8')}${box(0, 146, 320, 5, '#a9d3e6')}<path d="M14 186q8 -5 16 0t16 0M130 196q8 -5 16 0t16 0M232 184q8 -5 16 0t16 0" stroke="#a9d3e6" stroke-width="2.500" fill="none"/>${[20, 74, 128, 182, 236, 290].map(x => box(x, 160, 9, 54, '#7a5238') + box(x, 160, 3, 54, '#a9794f')).join('')}
    ${box(0, 150, 320, 12, '#a9794f')}${box(0, 150, 320, 4, '#c79a6c')}<path d="M232 106V150M258 106V150M232 106L258 150M258 106L232 150M160 134V150M192 120V150M160 150L192 120" stroke="#7a5238" stroke-width="4"/>
    ${r.rail(27, '#d9b98a')}${r.body}${stand(r.foot(0.2), 0.95, { ...LADY, happy: true })}${stand(r.foot(0.5), 0.95, { ...GENT, happy: true })}${stand(r.foot(0.79), 0.95, { ...LAD2, happy: true })}
    ${stand([292, 150], 0.95, { ...GEN2, flip: -1, armN: [[0, -13], [3, -7], [6, -2]] })}${going(94, 72, 130, 56, ORG, 7)}
    ${tg(150, 24, 'リノの うごく さか', null, null, 13)}${tg(214, 180, 'だんは ない', 146, 125, 12.5)}${tg(48, 182, 'さんばし', 52, 156, 12)}
    ${band2(262, 212, '1896ねん コニーアイランド', '2しゅうかんの のりもの', NAVY, 17)}`);
  }

  // ---------- ハロッズ ----------
  {
    const r = ramp(44, 192, 146, 66, 24, 24), col = (x, y, h) => box(x, y, 14, h, '#f3ead6') + box(x + 9, y, 5, h, '#d9c9a4') + box(x - 3, y, 20, 6, '#c9a86a');
    add('esc-h-harrods', '320 262', '1898ねん、ロンドンのハロッズに、うごくさかができた。こわかったおきゃくさんに、うえでブランデーをくばったとつたえられている', `
    ${bg(262, '#c7d6c4')}${box(0, 0, 320, 12, '#a98a4e')}${col(150, 12, 130)}${col(296, 12, 114)}<path d="M100 12V26" stroke="#a98a4e" stroke-width="2"/>${mt('M86 38Q100 14 114 38Z', '#f2cf6b')}
    ${mt('M0 196H44L190 130H320V262H0Z', '#b48a64')}${box(206, 126, 114, 8, '#8a6449')}${box(206, 126, 114, 3, '#c79a6c')}${[222, 254, 286].map(x => `<rect x="${x}" y="146" width="24" height="56" rx="2" fill="#a07852"/>`).join('')}
    ${r.rail(32, '#a9713f', '#4a2f22')}${r.body}${stand(r.foot(0.18), 1.12, GENT)}${stand(r.foot(0.52), 1.12, { ...LADY, armN: [[1, -13], [6, -9], [4, -13]], happy: true })}
    ${stand([266, 126], 1.55, { flip: -1, top: '#3f4a55', bottom: '#33393f', hair: '#4a3a30', armN: [[0, -12], [5, -6], [13, -8]], ex: box(-2, -13, 6, 11, WHITE) })}${box(222, 81, 32, 4, '#dfe6e8')}${mt('M241 81V70L243 66V60H248V66L250 70V81Z', '#8a4a28')}${box(241, 72, 9, 5, '#f2d9a6')}${[227, 236].map(x => mt(`M${x - 4} 70Q${x - 5} 77 ${x} 77T${x + 4} 70Z`, '#e8f2f3') + mt(`M${x - 4.2} 73Q${x - 3} 77 ${x} 77T${x + 4.2} 73Z`, '#c9763a') + box(x - 0.8, 77, 1.6, 4, '#dfe6e8')).join('')}
    ${bub(14, 58, 88, 42, 112, 116)}${T(58, 76, 'ふう、', 13)}${T(58, 92, 'こわかった', 13)}${tg(222, 32, 'ブランデー', 246, 71, 12.5)}${tg(240, 172, 'うごく さか', 150, 145, 12)}
    ${band2(262, 212, '1898ねん ロンドンの ハロッズ', 'うえで ブランデーを くばった と いわれる', NAVY, 16)}`);
  }

  // ---------- パリ ----------
  {
    const e = simple(66, 194, 8, 20.8, 12, '#a98a63', 26, 60);
    add('esc-h-paris', '320 262', '1900ねんのパリばんぱくで、オーチスのうごくかいだんがさいこうしょうをとった。シーバーガーがオーチスとくみ、エスカレーターというなまえをつくった', `
    ${bg(262, '#f3ddc0')}${cloud(126, 64, 0.6)}${mt('M66 22L69 60L78 96L98 150H82Q66 122 50 150H34L54 96L63 60Z', '#a9866a')}${mt('M66 22L69 60L78 96L98 150H90L70 96Z', '#8a6a52')}${box(50, 94, 32, 5, '#7a5a46')}${box(59, 62, 14, 4, '#7a5a46')}<path d="M57 104L73 92M75 104L59 92" stroke="#f3ddc0" stroke-width="1.500"/>
    ${box(0, 144, 320, 70, '#d9c49c')}${mt('M176 214V74Q246 10 320 74V214Z', '#cfe0dc')}${mt('M170 78Q246 6 326 78L322 84Q246 18 174 84Z', '#7f9f98')}<path d="M210 54V214M246 44V214M282 54V214M176 92H320" stroke="${WHITE}" stroke-width="2.500"/>
    ${mt('M0 197H66L232 101H320V262H0Z', '#c19f72')}${oldRail(e, 34)}${e.body}${stand(e.foot(1), 1.02, LADY)}${stand(e.foot(3), 1.06, { ...GENT, hat: 'top' })}${stand(e.foot(6), 1, LAD2)}
    ${mt('M262 130L254 158L264 153L271 161L276 136ZM282 130L290 158L280 153L273 161L268 136Z', '#c9634e')}<circle cx="272" cy="126" r="21" fill="#b98d2c"/><circle cx="271" cy="125" r="18.500" fill="#f2cf6b"/><circle cx="271" cy="125" r="14" fill="none" stroke="#d1a63a" stroke-width="2"/>${B(271, 132, '1', '#8a6420', 20)}
    ${tg(258, 176, 'さいこうしょう', null, null, 13)}${tg(222, 24, 'なまえは「エスカレーター」', null, null, 12)}${tg(150, 192, 'たいらな だん', 160, 135, 11.6)}
    ${band2(262, 212, '1900ねん パリばんぱく', 'シーバーガーと オーチスが くんだ', NAVY, 17)}`);
  }

  // ---------- ななめの しきり ----------
  add('esc-h-shunt', '320 256', 'シーバーガーのたいらなだんは、おりぐちでななめのしきりにあたり、よこへおりるかたちだった', `
    ${bg(256, '#d8bd97')}<path d="M0 18H320M0 178H320M250 0V212M300 0V212M60 160V212M150 160V212" stroke="#c9ab82" stroke-width="2"/>
    ${box(0, 58, 266, 92, '#6f7f88')}${[0, 1, 2, 3, 4, 5].map(i => box(i * 45 - 6, 58, 43, 92, '#b98f64') + box(i * 45 - 6, 58, 5, 92, '#d9b78c') + `<path d="M${i * 45 + 8} 58V150M${i * 45 + 18} 58V150M${i * 45 + 28} 58V150" stroke="#a57c52" stroke-width="1.200"/>`).join('')}
    ${mt('M168 46H290V160H252Z', '#c9ab82')}${mt('M168 46H182L262 160H248Z', '#5c3b28')}${mt('M170 46H176L256 160H250Z', '#a9713f')}
    ${box(0, 46, 176, 13, '#7a5238')}${box(0, 49, 176, 4, '#a97c52')}${box(0, 149, 174, 13, '#7a5238')}${box(0, 152, 174, 4, '#a97c52')}
    ${topP(46, 106, 1, '#5a6472', '#3f3a3a', 1).replace('M4 12Q12 22 16 34', 'M2 10Q8 18 12 20').replace('cx="17" cy="36"', 'cx="14" cy="21"')}${at(196, 118, 40, 1, topP(0, 0, 1, '#b0708a', '#7c4860', 1).replace('M4 12Q12 22 16 34', 'M2 10Q8 18 12 20').replace('cx="17" cy="36"', 'cx="14" cy="21"'))}
    ${going(76, 104, 146, 104, '#ffce7a', 8)}${going(208, 146, 230, 186, ORG, 8)}
    ${tg(84, 22, 'うえから みた おりぐち', null, null, 12.5)}${tg(254, 78, 'ななめの しきり', 208, 100, 12.5)}${tg(154, 190, 'よこへ おりる', null, null, 13)}${tg(62, 74, 'たいらな だん', null, null, 12)}
    ${band(256, 212, 'シーバーガーがたの おりぐち', NAVY, 17)}`);

  // ---------- 1911 ----------
  {
    const sg = (x, c, d, l) => box(x, 24, 108, 44, d) + box(x, 24, 105, 40, c) + l.map((s, i) => B(x + 52, 49 + (i - (l.length - 1) / 2) * 17, s, WHITE, 14)).join('');
    add('esc-h-1911', '320 256', '1911ねん、オーチスがリノのかいしゃととっきょをかい、はしにくしのあるのりおりぐちをてにいれた', `
    ${bg(256, '#dccba8')}${box(0, 0, 320, 10, '#8a6449')}${box(0, 120, 320, 92, '#a97c58')}${box(0, 120, 320, 5, '#8a6449')}${sg(20, '#4f8a6c', '#386a50', ['オーチス'])}${sg(192, '#d08a48', '#a4672c', ['リノの', 'かいしゃ'])}
    ${stand([54, 212], 2.15, { ...GENT, hat: '', armN: [[1, -13], [9, -11], [18, -13]] })}${stand([266, 212], 2.15, { ...GEN2, hat: '', hair: '#8a7a69', flip: -1, armN: [[1, -13], [9, -11], [16, -12]] })}
    ${box(74, 160, 172, 9, '#6b4a33')}${box(74, 160, 172, 4, '#8f6748')}${box(84, 169, 152, 46, '#7a5238')}
    ${at(208, 142, 8, 1, box(-17, -20, 34, 40, '#cbb98e') + box(-19, -22, 34, 40, '#fbf3dc') + '<path d="M-14 -12H10M-14 -5H10M-14 2H4" stroke="#8a765a" stroke-width="2"/><circle cx="6" cy="11" r="4" fill="#c9403a"/>')}
    ${mt('M122 138H178L184 154H116Z', '#c3ced2')}${box(116, 154, 68, 6, STD)}${combs(122, 138, 56, 8, 14, '#c3ced2')}<path d="M126 143H174M124 149H176" stroke="${STD}" stroke-width="2"/>
    ${going(180, 106, 126, 106, ORG, 10)}${tg(160, 190, 'くしの のりおりぐち', 150, 148, 13)}${tg(206, 86, 'とっきょ', 208, 126, 12)}
    ${band2(256, 208, '1911ねん リノの かいしゃを かう', 'くしの のりおりぐちを てに いれた', NAVY, 16)}`);
  }

  // ---------- 1919 ----------
  {
    const Y = 122, H = 84, n = 7, p = H / n;
    add('esc-h-1919', '320 266', '1919ねん6がつ、ニューヨークのちかてつのえきで、たいらなだんにみぞをつけ、くしとかみあわせるかたちがためされた。いまのかたち', `
    ${bg(266, '#e8e2d0')}<path d="M0 18H320M0 36H320M0 54H320M0 72H320M30 0V90M90 0V90M150 0V90M210 0V90M270 0V90" stroke="#d3ccb6" stroke-width="1.500"/>${box(0, 8, 320, 8, '#4f8a8a')}
    <rect x="-20" y="34" width="190" height="64" rx="6" fill="#6b3f36"/><rect x="-20" y="34" width="190" height="8" rx="4" fill="#8a574a"/>${[8, 44, 112].map(x => box(x, 48, 28, 20, '#fbeeb4')).join('')}${box(78, 46, 26, 52, '#54302a')}${box(82, 50, 18, 20, '#fbeeb4')}${box(-20, 80, 190, 4, '#c9a24e')}
    ${box(0, 98, 320, 20, '#b9b2a0')}${box(0, 98, 320, 3, '#e5b844')}${stand([206, 110], 1.3, { ...LADY, armN: [[0, -13], [3, -7], [6, -2]] })}${stand([246, 110], 1.35, { ...GENT, armN: [[0, -13], [3, -7], [6, -2]] })}
    ${box(0, Y - 8, 320, H + 20, '#7a5238')}${box(0, Y - 8, 320, 3, '#a97c52')}${box(0, Y, 214, H, '#d9b78c')}<path d="${[...Array(n)].map((_, i) => `M0 ${n1(Y + (i + 0.5) * p)}H214`).join('')}" stroke="#6b4a33" stroke-width="5"/><path d="M8 ${Y}V${Y + H}M98 ${Y}V${Y + H}M188 ${Y}V${Y + H}" stroke="#4a3426" stroke-width="3"/>
    ${box(206, Y, 114, H, '#a9b8be')}${box(206, Y, 114, 6, '#d3dcdf')}${[...Array(n)].map((_, i) => mt(`M210 ${n1(Y + (i + 0.5) * p - 3.8)}H172Q164 ${n1(Y + (i + 0.5) * p)} 172 ${n1(Y + (i + 0.5) * p + 3.8)}H210Z`, i % 2 ? '#c3ced2' : '#d3dcdf')).join('')}<path d="M232 ${Y + 14}V${Y + H - 14}M250 ${Y + 14}V${Y + H - 14}M268 ${Y + 14}V${Y + H - 14}M286 ${Y + 14}V${Y + H - 14}M304 ${Y + 14}V${Y + H - 14}" stroke="${STD}" stroke-width="3"/>
    ${going(24, 188, 86, 188, '#ffb95e', 9)}${tg(66, 138, 'みぞの ある だん', 118, 152, 12.5)}${tg(262, 164, 'くし', 184, 164, 13.5)}${tg(88, 23, 'ちかてつの えき', null, null, 12)}
    ${band2(266, 216, '1919ねん ニューヨークの えき', 'いまの かたちが そろう', NAVY, 17)}`);
  }

  // ---------- たいしょう はくらんかい ----------
  {
    const e = simple(118, 194, 8, 15.6, 9, '#a98a63', 22, 24), sak = (x, y, s) => at(x, y, 0, s, mt('M-3 0L-2 -24H2L3 0Z', '#7a5a46') + '<circle cx="-10" cy="-28" r="11" fill="#efb9c4"/><circle cx="9" cy="-28" r="12" fill="#e8a9b8"/><circle cy="-38" r="12" fill="#f6cdd5"/>');
    add('esc-h-taisho', '320 262', '1914ねん3がつ、うえののとうきょうたいしょうはくらんかいで、にっぽんではじめてエスカレーターがうごいた。のるのはおかねがいった', `
    ${bg(262, '#d3e6ea')}${cloud(60, 34, 0.8)}${sak(26, 112, 1)}${sak(76, 104, 0.8)}${box(0, 102, 320, 112, '#a9c08c')}
    ${mt('M212 64Q212 40 256 34Q300 40 300 64Z', '#5f8f8a')}${mt('M256 34Q300 40 300 64H270Q270 44 256 34Z', '#4a7571')}${box(254, 20, 4, 16, '#b98d2c')}${mt('M258 20h16l-4 5l4 5h-16z', RC)}${box(206, 64, 100, 9, '#fbf3dc')}${box(212, 73, 88, 49, '#efe0c0')}${[222, 246, 270].map(x => `<path d="M${x} 122V92a8 8 0 0 1 16 0V122Z" fill="#8a7a69"/>`).join('')}${box(206, 119, 114, 5, '#d9c49c')}
    ${mt('M96 197H118L243 125H320V214H96Z', '#8a9f70')}${oldRail(e, 27)}${e.body}${stand(e.foot(1), 0.84, KC)}${stand(e.foot(3), 0.84, KA)}${stand(e.foot(5), 0.84, KD)}
    ${box(0, 198, 320, 16, '#cdb591')}${box(8, 142, 44, 58, '#b5603f')}${box(12, 156, 36, 20, '#5c3b28')}${pers(30, 184, 1, { top: '#4f6f8c', hair: '#2f2b2a', legs: false, robe: 0 })}${box(8, 176, 44, 24, '#c9734e')}${box(6, 174, 48, 5, '#e2a27c')}${mt('M2 142L10 130H50L58 142Z', '#f3e6d6')}${mt('M14 142L18 130H26L25 142ZM36 142L34 130H42L47 142Z', RC)}
    ${stand([80, 202], 1.2, { ...KB, flip: -1, armN: [[1, -12], [8, -12], [14, -13]] })}<circle cx="61" cy="162" r="4.500" fill="#f2cf6b"/><circle cx="61" cy="162" r="2.800" fill="#d1a63a"/>
    <circle cx="272" cy="172" r="23" fill="#b98d2c"/><circle cx="271" cy="171" r="21" fill="#f2cf6b"/><circle cx="271" cy="171" r="17" fill="none" stroke="#d1a63a" stroke-width="1.500"/>${B(271, 175.5, 'おかね', '#6b4a1c', 11.6)}
    ${tg(190, 24, 'はくらんかい', 228, 48, 12.5)}
    ${band2(262, 212, '1914ねん3がつ うえの', 'にっぽんで はじめて・おかねが いる', NAVY, 17)}`);
  }

  // ---------- みつこし ----------
  {
    const e = simple(58, 196, 9, 17.32, 10, '#a98a63', 26, 30);
    add('esc-h-mitsukoshi', '320 262', '1914ねん10がつ、にほんばしのみつこしにデパートではじめてのエスカレーター。オーチスせいで、のるのはただだった', `
    ${bg(262, '#f3e8d2')}${box(0, 0, 320, 10, '#c9a86a')}${[14, 268].map(x => box(x, 10, 20, 190, '#fbf5e6') + box(x + 13, 10, 7, 190, '#ddcfb0') + box(x - 4, 10, 28, 8, '#c9a86a')).join('')}<path d="M160 10V24" stroke="#a98a4e" stroke-width="2.500"/><path d="M136 28Q136 40 160 40T184 28" stroke="#c9a24e" stroke-width="3" fill="none"/>${[136, 152, 168, 184].map(x => `<circle cx="${x}" cy="26" r="5.500" fill="#fbeeb4"/>`).join('')}
    ${mt('M0 199H58L214 109H320V262H0Z', '#d2b48a')}${box(214, 106, 106, 8, '#a9794f')}${box(214, 106, 106, 3, '#d9b78c')}<path d="M252 80H320M258 82V106M272 82V106M286 82V106M300 82V106M314 82V106" stroke="#b98d2c" stroke-width="2.500"/>
    ${oldRail(e, 32, '#8f5a3a', '#3f2a20')}${e.body}${stand(e.foot(1), 0.98, KB)}${stand(e.foot(3), 1, KC)}${stand(e.foot(5), 0.98, { ...KA, robe: '#4f8f9f' })}${stand([304, 106], 1, { ...KD, hat: 'bun', armN: [[0, -13], [3, -7], [6, -2]] })}
    ${box(46, 38, 76, 28, '#5c3b28')}${box(49, 41, 70, 22, '#fbf3dc')}${B(84, 57, 'みつこし', INK, 14)}${tg(212, 188, 'オーチスせい', 158, 146, 12.5)}${tg(258, 150, 'のるのは ただ', null, null, 13)}
    ${band2(262, 212, '1914ねん10がつ みつこし', 'デパートで はじめて', NAVY, 17)}`);
  }

  // ---------- てんろくビル ----------
  {
    const e = simple(120, 196, 7, 13.86, 8, STD, 20, 24), W = [0, 1, 2, 3].map(r => [...Array(8)].map((_, i) => box(100 + i * 19, 34 + r * 18, 11, 11, '#a9cbd6')).join('')).join('');
    add('esc-h-1928', '320 262', '1928ねん、おおさかのしんけいはんでんてつてんろくビルに、にっぽんでつくったエスカレーターがはじめてついた', `
    ${bg(262, '#d5e6ec')}${cloud(48, 46, 0.8)}${box(-4, 96, 40, 110, '#bfae95')}${box(40, 116, 40, 90, '#cdbda2')}<path d="M8 110V196M22 110V196M52 130V196M66 130V196" stroke="#a99a80" stroke-width="6" stroke-dasharray="9 9"/>${box(282, 104, 44, 100, '#bfae95')}<path d="M296 118V196M310 118V196" stroke="#a99a80" stroke-width="6" stroke-dasharray="9 9"/>
    ${box(84, 28, 172, 174, '#d3b99a')}${box(248, 28, 12, 174, '#b0967a')}${box(80, 22, 184, 7, '#efe0c4')}${W}${box(96, 5, 2.5, 18, '#8a6449')}${box(98, 5, 22, 14, WHITE)}<circle cx="109" cy="12" r="4.200" fill="${RED}"/>
    ${box(92, 106, 156, 96, '#8a6f58')}${box(96, 110, 148, 90, '#fbf1da')}${mt('M96 199H120L217 143H244V200H96Z', '#cdb591')}${e.rail(25).replace('#cde2e8', '#a9794f').replace('.75', '1')}${e.body}${stand(e.foot(1), 0.78, { top: '#c9634e', skirt: '#a84c39', hair: '#2f2b2a', hat: 'clo', hc: '#7c4860' })}${stand(e.foot(3), 0.78, { ...GENT, hair: '#2f2b2a' })}
    ${box(0, 200, 320, 14, '#8d9ca4')}${stand([32, 208], 1.1, { ...KA, armN: [[0, -13], [3, -7], [6, -2]] })}${stand([286, 208], 1.15, { ...GEN2, hair: '#2f2b2a', flip: -1, armN: [[0, -13], [3, -7], [6, -2]] })}
    ${tg(42, 24, 'おおさか', null, null, 13)}${tg(194, 14, 'てんろくビル', 190, 28, 12.5)}
    ${band2(262, 212, '1928ねん はじめて', 'にっぽんで つくった エスカレーター', NAVY, 17)}`);
  }

  // ---------- どれが はじめて ----------
  {
    const mini = (y, a) => `<g transform="translate(8 ${y})"><g clip-path="url(#esc-h-first-claims-c)">${a}</g></g>`, es = (c) => { const e = simple(18, 48, 5, 10.4, 6, '#a98a63', 14, 20); return oldRail(e, 16, c) + e.body + stand(e.foot(2), 0.5, KA); };
    const A = [box(0, 0, 84, 54, '#d3e6ea') + box(0, 44, 84, 10, '#a9c08c') + mt('M44 20Q44 6 62 4Q80 6 80 20Z', '#5f8f8a') + box(46, 20, 32, 16, '#efe0c0') + es('#b98a5c'), box(0, 0, 84, 54, '#f3e8d2') + box(0, 0, 84, 5, '#c9a86a') + box(6, 5, 8, 44, '#fbf5e6') + box(68, 5, 8, 44, '#fbf5e6') + es('#8f5a3a'), box(0, 0, 84, 54, '#8a5f42') + at(42, 29, -5, 1, box(-22, -23, 48, 48, '#5f402c') + box(-25, -25, 48, 48, '#f4e6c4') + '<path d="M-18 -4H16M-18 4H16M-18 12H6" stroke="#a9987a" stroke-width="2.500"/>' + B(-1, -10, '1923', RC, 13))];
    const R = [['1914ねん 3がつ', 'はくらんかい', '（ひらいた きかんだけ）', RED], ['1914ねん 10がつ', 'みつこし', '（デパートで はじめて）', '#c97f2c'], ['1923ねん', 'ぎんざ まつや', 'と かいた しりょうも ある', '#6f7a80']];
    add('esc-h-first-claims', '320 262', '「にっぽんではじめて」は、しりょうでくいちがう。はくらんかいが7かげつはやい。みつこしはデパートではじめて。1954ねんのしりょうには1923ねんのぎんざまつやとかいたものもある', `
    <defs><clipPath id="esc-h-first-claims-c"><rect width="84" height="54" rx="7"/></clipPath></defs>${bg(262, '#ead9bd')}${box(0, 72, 320, 72, '#dfe3cf')}${box(0, 144, 320, 72, '#d5dce0')}
    ${R.map(([y, a, b, c], i) => mini(i * 72 + 9, A[i]) + label(104, i * 72 + 24, y, 15.5, c) + label(104, i * 72 + 43, a, 13.5) + T(104, i * 72 + 60, b, 12, INK, 'start')).join('')}
    ${tg(268, 18, '7かげつ はやい', null, null, 11.6)}
    ${band(262, 216, 'どれが「はじめて」？', NAVY, 18)}`);
  }

  // ---------- くしと みぞを みる ----------
  {
    const x0 = 116, W = 190, cx = x0 + W / 2, G = 13, tread = (y, w, y2, w2) => mt(`M${cx - w / 2} ${y}H${cx + w / 2}L${cx + w2 / 2} ${y2}H${cx - w2 / 2}Z`, '#d3dcdf') + `<path d="${[...Array(G)].map((_, i) => { const u = (i + 0.5) / G - 0.5; return `M${n1(cx + u * w)} ${y}L${n1(cx + u * w2)} ${y2}`; }).join('')}" stroke="#5f6e76" stroke-width="5"/>`, riser = (y, h, w) => box(cx - w / 2, y - h, w, h, '#7d8e97') + `<path d="${[...Array(G)].map((_, i) => `M${n1(cx + ((i + 0.5) / G - 0.5) * w)} ${y - h}V${y}`).join('')}" stroke="#93a4ac" stroke-width="2.500"/>` + box(cx - w / 2, y - h, w, 3, CH);
    add('esc-look-history', '320 262', 'おりぐちのくしと、だんのみぞをくらべてみる。くしはリノのさかから、たいらなだんはシーバーガーから', `
    ${bg(262, '#f1e4cf')}${box(0, 0, 320, 7, '#dcc8a8')}${box(0, 142, 320, 74, '#d8bd97')}${box(0, 142, 320, 4, '#c0a077')}<rect x="22" y="64" width="54" height="50" rx="3" fill="${WHITE}"/>${box(26, 68, 46, 42, '#bfe0ec')}
    ${mt(`M${x0 - 16} 216L${cx - 78} 20H${cx + 78}L${x0 + W + 16} 216Z`, '#a9b8be')}${riser(48, 20, 146)}${tread(48, 146, 60, 150)}${riser(82, 22, 152)}${tread(82, 152, 98, 160)}${riser(122, 24, 162)}${tread(122, 162, 176, 184)}
    ${mt(`M${cx - 93} 172H${cx + 93}L${cx + 99} 216H${cx - 99}Z`, '#c9a24e')}${mt(`M${cx - 93} 172H${cx + 93}L${cx + 94} 178H${cx - 94}Z`, '#f0cf78')}${[...Array(G)].map((_, i) => { const x = n1(cx + ((i + 0.5) / G - 0.5) * 183); return mt(`M${x - 3.5} 174L${x - 2.5} 157Q${x} 153 ${x + 2.5} 157L${x + 3.5} 174Z`, '#ffd34d'); }).join('')}<path d="M${cx - 86} 190H${cx + 86}M${cx - 88} 200H${cx + 88}" stroke="#a9842f" stroke-width="3" stroke-dasharray="10 6"/>
    ${mt(`M${x0 - 20} 170L${cx - 86} 20h12L${x0 - 4} 170Z`, '#2b2a27')}<rect x="${x0 - 24}" y="160" width="22" height="50" rx="9" fill="#2b2a27"/>
    ${shadow(46, 208, 22, 3)}${stand([44, 207], 1.8, { top: '#e58f86', bottom: '#4f6f8c', long: true, hair: '#6b4a35', armN: [[0, -13], [2, -7], [4, -1]] })}
    ${tg(160, 22, 'たいらな だん（シーバーガー）', 190, 54, 12)}${tg(272, 108, 'みぞ', 246, 140, 12.5)}${tg(212, 196, 'くし（リノ）', cx, 163, 13)}
    ${band2(262, 214, 'くしと みぞを くらべて みよう', 'のる まえに みるだけ', NAVY, 16)}`);
  }

  // ========== ことば ==========
  {
    const e = simple(222, 128, 4, 15.6, 9, '#c9a27c', 14, 18);
    add('esc-w-coined', '320 256', 'エスカレーターということばは、1900ねんごろ、シーバーガーがつくったオーチスのしょうひんのなまえ', `
    ${bg(256, '#d5dcc6')}${box(0, 0, 320, 10, '#8a6449')}${box(0, 168, 320, 46, '#a97c58')}${box(0, 164, 320, 5, '#f3ead6')}
    ${box(190, 76, 122, 80, '#7a5238')}${box(195, 81, 112, 70, '#f4e6c4')}${oldRail(e, 20)}${e.body}
    ${stand([64, 226], 2.7, { ...GENT, hat: '', armN: [[1, -13], [9, -10], [15, -14]], happy: true })}
    ${box(96, 180, 224, 9, '#6b4a33')}${box(96, 180, 224, 3, '#8f6748')}${box(108, 189, 200, 30, '#7a5238')}${at(160, 172, -6, 1, box(-26, -4, 54, 12, '#fbf3dc') + '<path d="M-20 0H18M-20 4H8" stroke="#8a765a" stroke-width="1.800"/>')}${box(214, 162, 16, 18, '#36424a')}${mt('M222 164Q226 138 240 130Q240 150 225 164Z', '#eef0ec')}
    ${bub(112, 20, 196, 40, 96, 98)}${B(210, 46, 'エスカレーター！', RC, 19)}${tg(48, 28, 'シーバーガー', 60, 90, 12)}
    ${band2(256, 208, 'オーチスの しょうひんの なまえ', '1900ねんごろ', TEAL, 16.5)}`);
  }

  // ---------- もとの せつめい ----------
  {
    const bk = (y, c, d, a, b, z, k) => box(106, y + 3, 210, 52, '#8f8672') + box(104, y, 210, 52, '#fbf3dc') + box(104, y, 12, 52, d) + box(104, y, 5, 52, c) + label(124, y + 20, a, 13, d) + label(124, y + 41, b, z);
    add('esc-w-roots', '320 256', 'もとについてのせつめいは3つある。オーチスは「ラテンごから」、ごげんじてんは「エスカレード＋エレベーター」、にっぽんのひゃっかじてんは「ラテンごのスカーラ（はしご）」', `
    ${bg(256, '#cfe5ea')}${mt('M58 24V12H78V24H98V12H118V24H138V12H158V24H178V12H198V24H218V12H238V24H258V12H278V24H298V12H320V214H58Z', '#b9ae98')}<path d="M58 44H320M58 74H320M58 104H320M58 134H320M58 164H320M58 194H320M90 24V44M76 44V74M92 74V104M76 104V134M92 134V164M76 164V194" stroke="#a2967e" stroke-width="2"/>${box(0, 200, 320, 16, '#9cbf84')}
    <path d="M20 204L62 26M44 208L86 30" stroke="#a9713f" stroke-width="5" stroke-linecap="round"/><path d="${[...Array(9)].map((_, i) => { const t = 0.08 + i * 0.1; return `M${n1(20 + 42 * t)} ${n1(204 - 178 * t)}l24 4`; }).join('')}" stroke="#c98f55" stroke-width="4"/>
    ${back(46, 160, 1.3, { top: '#c9634e', hair: '#3f3a36', arm: [[-7, -30], [11, -28]] })}
    ${bk(34, '#6fae8c', '#38795a', 'オーチス', 'ラテンごから', 14.5)}${bk(92, '#e58a72', '#b04a36', 'ごげんじてん', 'エスカレード＋エレベーター', 13.6)}${bk(150, '#7fa8cc', '#3f6f9c', 'ひゃっかじてん', 'スカーラ（はしご）', 14.5)}
    ${tg(32, 188, 'はしご', null, null, 12)}
    ${band(256, 212, 'もとの せつめいは 3つ', TEAL, 18)}`);
  }

  // ---------- みんなの ことば ----------
  {
    const e = simple(26, 160, 5, 17.32, 10, STD, 20, 22), sm = (x, y, c, p, s) => { const q = simple(x, y, 4, 13.86, 8, c, 12, 12); return q.rail(22) + q.body + stand(q.foot(1), 0.68, p); };
    add('esc-w-generic', '320 266', 'しょうひんのなまえだったエスカレーターは、みんながふつうのことばとしてつかうようになり、1950ねんにしょうひょうがとりけされた', `
    ${bg(266, '#e9dcc4')}${box(152, 0, 168, 218, '#d3e2dc')}${box(0, 178, 152, 40, '#cdb591')}${box(152, 178, 168, 40, '#a9bfb4')}
    ${mt('M0 163H26L113 113H152V180H0Z', '#bda37c')}${e.rail(28).replace('#cde2e8', '#b98a5c').replace('.75', '1')}${e.body}${stand(e.foot(1), 0.86, GENT)}
    ${box(14, 44, 124, 42, '#386a50')}${box(14, 44, 121, 39, '#4f8a6c')}${B(75, 61, 'エスカレーター', WHITE, 14)}${T(75, 77, '（オーチスだけ）', 12, GOLD, 'middle', 700)}
    ${sm(178, 118, '#c98a7c', P2)}${sm(246, 118, '#7fa8cc', P1)}
    ${pers(188, 204, 1.25, { top: '#6a98bd', bottom: '#4a4f5c', suit: RC })}${pers(236, 204, 1.25, { top: '#e58f86', skirt: '#c96a78', hair: '#6b4a35', long: true })}${pers(284, 204, 1.2, { top: '#e0b040', bottom: '#4f6f8c' })}
    ${bub(182, 128, 110, 22, 236, 157)}${T(237, 143.500, 'エスカレーター', 12.5, INK, 'middle', 700)}
    ${going(136, 128, 172, 128, ORG, 9)}${tg(75, 22, 'しょうひんの なまえ', null, null, 12.5)}${tg(236, 22, 'みんなの ことば', null, null, 12.5)}
    ${band2(266, 218, '1950ねん しょうひょうの とりけし', 'オーチスも ふつうの ことばとして つかっていた', TEAL, 15.5).replace('13.500', '12.500')}`);
  }

  // ---------- エスカレート ----------
  {
    const e = simple(30, 184, 6, 17.32, 10, STD, 24, 30), bl = (x, y, r, c, d) => `<path d="M${x} ${y}V184" stroke="#8a7a69" stroke-width="1.500"/><ellipse cx="${x}" cy="${y - r}" rx="${n1(r * 0.88)}" ry="${r}" fill="${d}"/><ellipse cx="${n1(x - r * 0.08)}" cy="${n1(y - r * 1.05)}" rx="${n1(r * 0.76)}" ry="${n1(r * 0.88)}" fill="${c}"/><ellipse cx="${n1(x - r * 0.35)}" cy="${n1(y - r * 1.4)}" rx="${n1(r * 0.17)}" ry="${n1(r * 0.25)}" fill="${WHITE}" opacity=".7"/>`;
    add('esc-w-escalate', '320 262', 'どうしのエスカレートは、エスカレーターからぎゃくにうまれた。1922ねんは「エスカレーターにのる」、1959ねんから「だんだんおおきくなる」', `
    ${bg(262, '#ead9bd')}${mt('M0 187H30L134 127H160V210H0Z', '#c7a87c')}${oldRail(e, 30)}${e.body}${stand(e.foot(2), 0.95, { ...LADY, hat: 'clo', skirt: '#8f5670' })}${going(24, 108, 58, 88, ORG, 7)}
    ${box(160, 0, 160, 212, '#d5e6ec')}${box(160, 182, 160, 30, '#a9c08c')}${bl(177, 172, 8, '#ee8b78', RC)}${bl(203, 162, 13, '#ee8b78', RC)}${bl(237, 146, 20, '#ee8b78', RC)}${bl(285, 132, 30, '#ee8b78', RC)}${box(158.5, 0, 3, 212, WHITE)}
    ${going(176, 126, 218, 82, ORG, 6)}${box(0, 0, 320, 38, TEAL)}<g class="lb">${B(160, 25, 'escalator → escalate', WHITE, 17)}</g>
    ${box(0, 208, 320, 54, TEAL)}${box(158.500, 208, 3, 54, WHITE)}${B(80, 230, '1922ねん', GOLD, 15.5)}${B(80, 250, 'エスカレーターに のる', WHITE, 12.8)}${B(241, 230, '1959ねん〜', GOLD, 15.5)}${B(241, 250, 'だんだん おおきく なる', WHITE, 12.6)}`);
  }

  // ---------- エスカレーターしき ----------
  {
    const X = i => 14 + i * 72, Y = i => 186 - i * 34, C = [['#f0c558', '#c9962c'], ['#eba264', '#c0702f'], ['#7fa8cc', '#4f7fa8'], ['#a08cc2', '#77629c']], N = ['しょう', 'ちゅう', 'こう', 'だい'], S = [0.85, 1.05, 1.2, 1.3];
    add('esc-w-shiki', '320 262', 'エスカレーターしきは、いちどのれば、あとはじどうてきにすすんでいくこと。しんがくでよくつかう', `
    ${bg(262, '#dcebee')}${cloud(40, 60, 0.8)}${mt('M0 214V170Q80 120 180 150T320 110V214Z', '#b5cfa8')}
    <path d="M6 ${Y(0) - 34}H22L${X(3) + 34} ${Y(3) - 48}H330V214H6Z" fill="#cde2e8" opacity=".85"/><path d="M8 ${Y(0) - 2}Q0 ${Y(0) - 4} 2 ${Y(0) - 22}Q4 ${Y(0) - 34} 16 ${Y(0) - 34}H22L${X(3) + 34} ${Y(3) - 48}H330" stroke="#2b2a27" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map(i => box(X(i), Y(i), i === 3 ? 100 : 72, 216 - Y(i), C[i][0]) + box(X(i), Y(i), i === 3 ? 100 : 72, 5, '#eef2f3') + box(X(i), Y(i) + 5, i === 3 ? 100 : 72, 3, CH) + `<path d="M${X(i)} ${Y(i) + 8}H${X(i) + 6}V216H${X(i)}Z" fill="${C[i][1]}"/>`).join('')}${box(0, 192, 14, 24, '#a98a63')}
    ${[0, 1, 2, 3].map(i => stand([X(i) + 36, Y(i)], S[i], { top: '#6a98bd', bottom: i ? '#3f4a5c' : '#8a7a69', hair: '#3f3a36', happy: true, armN: [[0, -13], [2, -7], [4, -1]], ex: i < 3 ? `<rect x="-10" y="-15" width="7" height="13" rx="3" fill="${i ? '#5a4a40' : RED}"/>` : '' }) + B(X(i) + 38, 207, N[i], i ? WHITE : INK, 15)).join('')}
    ${going(28, 102, 176, 32, ORG, 8)}${tg(72, 26, 'エスカレーターしき', null, null, 13.5)}
    ${band(262, 216, 'のれば あとは すすんで いく', TEAL, 17)}`);
  }

})();
