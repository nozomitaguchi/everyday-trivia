// 場面の図：まちのなか その49（がいし・とり・コンクリートの でんちゅう）。部品は figures-zz-0kit.js、でんちゅうの 見た目は その48 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, num, drop, arrow, bg, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', TEAL = '#35606a', BRN = '#6b4a33', SK = '#f3cfae', PT = '#4f6f8c';
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  const hatOf = (h, c) => h ? `<path d="M-9.500 -2.500Q-10 -13 0 -13T9 -4.500L12 -3.500V-2Z" fill="${c}"/><path d="M-5 -10.500Q-2 -12 1 -11.500" stroke="#fff" stroke-width="1.500" opacity=".6" fill="none" stroke-linecap="round"/>` : '';
  // よこむきの ひと。原点は こし、あしの うらは y=19.3。har は ハーネス
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const dv = (x, a, b, c = RED, t = 6) => `<path d="M${x} ${n1(a)}V${n1(b)}M${x - t} ${n1(a)}h${2 * t}M${x - t} ${n1(b)}h${2 * t}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const op = (p, o) => p.replace(/\/>/g, ` opacity="${o}"/>`);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const city = (y, c = '#bfd4da') => mt(`M0 ${y}V${y - 66}H26V${y - 44}H50V${y}ZM268 ${y}V${y - 54}H290V${y - 82}H320V${y}Z`, c);
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a', har: 1 }, WG = { ...WK, top: '#7fae8c' };
  const BOYU = { ...BOY, head: -14 }, KIDU = { ...KID, head: -14 };
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const ORG = '#e8742f', HV = '#c9634e', LV = '#e0ae35', CM = '#3f78ab', CT = '#4f9a6b', GW = '#5b666c', SKY = '#cfe5ec', BR = '#7a5140', GN = '#2f5f58';
  const man = (o = {}) => ({ top: '#4a5060', bottom: '#3d4350', hair: '#3f3a36', ...o });
  // ---------- でんちゅうの 部品 ----------
  const pole = (x, t, b, a, c, sh = 1) => (sh ? shadow(x, b, c * 1.3, c * 0.25) : '') + mt(`M${n1(x - a / 2)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x - c / 2)}Z`, '#b9bdbc') + mt(`M${n1(x + a * 0.16)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x + c * 0.16)}Z`, '#92979a') + mt(`M${n1(x - a / 2)} ${t}h${n1(a * 0.22)}L${n1(x - c * 0.28)} ${b}H${n1(x - c / 2)}Z`, '#d5d8d6') + `<ellipse cx="${x}" cy="${t}" rx="${n1(a / 2)}" ry="${n1(a * 0.18)}" fill="#d5d8d6"/>`;
  const ins = (x, y, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><path d="M-2 0V-3H-6V-6H-3V-8H-5V-11H5V-8H3V-6H6V-3H2V0Z" fill="${WHITE}"/><path d="M0 0V-3H6V-6H3V-8H5V-11H2V0Z" fill="#c3cdd1"/></g>`;
  const arm = (x, y, w, t = 5) => box(n1(x - w), n1(y), n1(2 * w), t, '#8d9ca4') + box(n1(x - w), n1(y + t * 0.6), n1(2 * w), n1(t * 0.4), '#6f7f88');
  // へんあつき。(x, y) は ふたの うえの まんなか
  const can = (x, y, w, h, o = {}) => { const a = w / 2, e = w * 0.1; return mt(`M${n1(x - a)} ${y}V${n1(y + h - e)}Q${n1(x - a)} ${y + h} ${x} ${y + h}T${n1(x + a)} ${n1(y + h - e)}V${y}Z`, o.c || '#9aa5a9') + mt(`M${n1(x + a * 0.42)} ${y}H${n1(x + a)}V${n1(y + h - e)}Q${n1(x + a)} ${n1(y + h - e / 3)} ${n1(x + a * 0.42)} ${n1(y + h - e * 0.2)}Z`, '#7d898e') + box(n1(x - a * 0.76), n1(y + e), n1(a * 0.22), n1(h - e * 2.4), '#c5ccce') + mt(`M${n1(x - a * 1.08)} ${y}V${n1(y + e * 1.5)}Q${x} ${n1(y + e * 3.4)} ${n1(x + a * 1.08)} ${n1(y + e * 1.5)}V${y}Z`, '#b0babd') + `<ellipse cx="${x}" cy="${y}" rx="${n1(a * 1.08)}" ry="${n1(e * 1.1)}" fill="#cfd6d8"/><path d="M${n1(x - a)} ${n1(y + h * 0.42)}Q${x} ${n1(y + h * 0.42 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.42)}M${n1(x - a)} ${n1(y + h * 0.66)}Q${x} ${n1(y + h * 0.66 + e * 2)} ${n1(x + a)} ${n1(y + h * 0.66)}" stroke="#7d898e" stroke-width="${n1(Math.max(1, w * 0.04))}" fill="none"/>` + ins(x - a * 0.45, y + 1, w / 48) + ins(x + a * 0.45, y + 1, w / 48); };
  const house = (x, b, s, c = '#c9634e', d = '#a94f3d', lit) => `<g transform="translate(${x} ${b}) scale(${s})">${box(-30, -34, 60, 34, '#f6ecd6') + box(18, -34, 12, 34, '#dccbab') + mt('M-38 -32L-24 -58H24L38 -32Z', c) + mt('M24 -58L38 -32H20L12 -58Z', d) + box(-22, -25, 18, 14, lit ? '#ffe08a' : '#8fb8cb') + box(-14, -25, 2, 14, WHITE) + box(4, -24, 11, 24, '#8a5f3f')}</g>`;
  const hills = (y, c = '#a9cbaa') => mt(`M0 ${y}V${y - 26}Q60 ${y - 48} 130 ${y - 24}T320 ${y - 30}V${y}Z`, c);
  const pylon = (x, b, h, w, c = '#74858d') => { const y = t => n1(b - h * t); return `<path d="M${x - w} ${b}L${x - w * 0.22} ${y(0.62)}L${x - w * 0.16} ${y(1)}H${x + w * 0.16}L${x + w * 0.22} ${y(0.62)}L${x + w} ${b}M${x - w * 0.85} ${y(0.93)}H${x + w * 0.85}M${x - w * 1.05} ${y(0.78)}H${x + w * 1.05}M${x - w * 0.85} ${y(0.63)}H${x + w * 0.85}M${x - w} ${b}L${x + w * 0.5} ${y(0.4)}L${x - w * 0.2} ${y(0.62)}M${x + w} ${b}L${x - w * 0.5} ${y(0.4)}L${x + w * 0.2} ${y(0.62)}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linejoin="round"/>`; };
  // ---------- がいし ----------
  // りんかく（みぎ がわ）。n は かさの かず、R は かさの はば、p は 1だんの たかさ、dr は かさの たれ
  const prof = (n, R, p, dr = 0.72) => { let d = 'M9 -4V6'; for (let i = 0; i < n; i++) { const y = 8 + i * p; d += `L11 ${n1(y)}Q${R} ${n1(y + 1)} ${R} ${n1(y + p * dr)}L12 ${n1(y + p * 0.84)}`; } return d + `L11 ${n1(8 + n * p)}`; };
  const rib = (x, y, s, n = 3, R = 32, p = 22, dr) => { const d = prof(n, R, p, dr), h = n1(8 + n * p), side = (f, c) => `<path transform="scale(${f} 1)" d="${d}H-1V-4Z" fill="${c}"/>`; return `<g transform="translate(${x} ${y}) scale(${s})">${box(-4, h - 1, 8, 10, '#5d6c75')}${side(-1, WHITE)}${side(1, '#cbd5d8')}${rep(n, i => { const e = n1(8 + i * p + p * 0.72), q = n1(8 + i * p + p * (dr || 0.72)); return `<path d="M${-R} ${q}H${R}L12 ${n1(8 + i * p + p * 0.84)}H-12Z" fill="#9fb0b6"/><path d="M${-R + 7} ${n1(q - 4)}Q${-R + 9} ${n1(q - 10)} -13 ${n1(8 + i * p + 3.5)}" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`; })}${box(-11, -8, 22, 5, WHITE)}${box(3, -8, 8, 5, '#cbd5d8')}</g>`; };
  const wire = (d, c = HV, w = 6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(0 ${-w * 0.2})" d="${d}" stroke="#fff" stroke-width="${n1(w * 0.22)}" opacity=".4" fill="none"/>`;
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const dash = (d, c = RED, w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="5 4.500" fill="none"/>`;

  add('insulator-role', '320 240', 'がいしは、でんきをとおさずにでんせんをささえるぶひん。でんせんのでんきが、はしらにながれないようにする', `
    ${bg(240, SKY)}${cloud(46, 118, 0.8)}${hills(206, '#b5d0b4')}
    ${pole(268, -6, 212, 40, 44, 0)}${box(0, 160, 320, 17, '#8d9ca4')}${box(0, 171, 320, 6, '#6f7f88')}${box(252, 156, 32, 25, '#6f7f88')}
    ${wire('M-4 58Q70 72 128 66Q220 58 324 74', HV, 7)}${rib(128, 71, 1.13)}${mt('M117 57H139V69H117Z', '#a94f3d')}
    ${[34, 70, 186].map(x => `<path transform="translate(${x} ${x > 150 ? 64 : 66})" d="M-7 -4L0 0L-7 4M1 -4L8 0L1 4" stroke="${GOLD}" stroke-width="2.500" fill="none"/>`).join('')}
    ${dash('M196 74V118')}${mark(196, 133, 0, 12)}
    ${tg(52, 34, 'でんせん', 52, 65, 13)}${tg(48, 98, 'がいし', 104, 105, 13)}${tg(212, 98, 'ながれない', null, null, 12)}${tg(98, 190, 'うでがね（はしらの かなぐ）', 98, 170, 12)}${tg(268, 28, 'はしら', null, null, 12)}
    ${cap(240, 206, 'でんきを とおさず ささえる', NAVY, 18)}`);

  add('insulator-ribs', '320 240', 'ひだがないと、でんせんからはしらまでのひょうめんのみちのりがみじかい。ひだがあると、みちのりがながくなる', `
    ${bg(240, SKY)}${box(160, 0, 160, 210, '#dcebdf')}${box(0, 150, 320, 14, '#8d9ca4')}${box(0, 159, 320, 5, '#6f7f88')}
    ${box(74, 142, 12, 10, '#5d6c75')}${box(64, 53, 32, 90, WHITE)}${box(82, 53, 14, 90, '#cbd5d8')}${box(69, 59, 4, 78, '#fff')}${rib(240, 62, 1.12, 3, 34, 21)}
    ${wire('M10 48Q80 54 150 48')}${wire('M170 48Q240 54 310 48')}
    ${dash('M100 55V147', RED, 3.5)}<path transform="translate(244 62) scale(1.120)" d="${prof(3, 34, 21)}V76" stroke="${RED}" stroke-width="3.100" stroke-dasharray="4.500 4" fill="none"/>
    ${tg(80, 22, 'ひだ なし', null, null, 14)}${tg(240, 22, 'ひだ あり', null, null, 14)}
    ${B(80, 188, 'みじかい', RED, 17)}${B(240, 188, 'ながい', RED, 17)}
    ${band2(240, 200, 'ひだで みちのりが ながく なる', 'あかい てんせんが ひょうめんの みち', NAVY, 16).replace('y="221"', 'y="218"').replace('y="240"', 'y="234"')}`);

  add('insulator-dirt-water', '320 250', 'しおやほこりのよごれがたまったところにみずがつくと、がいしのひょうめんをでんきがながれやすくなる。うみやこうじょうのちかくでは、ふかいひだにする', `
    ${bg(250, '#c3d2d8')}${cloud(196, 26, 0.9, '#dfe7e8')}
    ${box(0, 150, 320, 66, '#6f9fb8')}<path d="M4 164q8 -6 16 0t16 0M150 170q8 -6 16 0t16 0M196 158q8 -6 16 0t16 0" stroke="#cfe3ea" stroke-width="2.500" fill="none"/>
    ${mt('M238 152V122L252 114V122L266 114V122H320V152Z', '#8c9599')}${box(284, 86, 9, 38, '#a5744f')}${box(302, 92, 9, 32, '#a5744f')}${cloud(296, 74, 0.55, '#a7b0b3')}
    ${box(0, 180, 320, 14, '#8d9ca4')}${box(0, 189, 320, 5, '#6f7f88')}
    ${wire('M-4 46Q40 58 80 54T190 50T324 40')}${rib(80, 62, 1.5, 3, 32, 22)}
    <path d="M52 100h.1M63 90h.1M104 96h.1M50 132h.1M62 123h.1M100 125h.1M54 165h.1M106 158h.1M66 157h.1" stroke="#8a6a48" stroke-width="7" stroke-linecap="round"/>
    ${[[44, 106], [116, 104], [48, 143], [112, 137], [42, 172], [117, 172], [74, 96]].map(p => drop(p[0], p[1], 5, 0, '#3f8fc4')).join('')}
    <path transform="translate(84 62) scale(1.500)" d="${prof(3, 32, 22)}" stroke="${ORG}" stroke-width="2.800" stroke-dasharray="4 3" fill="none"/>
    ${wire('M150 109Q236 117 324 107', HV, 4)}${rib(238, 118, 0.8, 3, 40, 23, 1.02)}
    ${tg(190, 26, 'よごれ ＋ みず', 104, 97, 13)}${tg(236, 86, 'でんきが ながれやすい', 134, 121, 12)}${tg(208, 65, 'ひょうめんを', null, null, 12)}${tg(268, 200, 'ふかい ひだ', 262, 178, 12)}
    ${cap(250, 214, 'うみの ちかくは ふかい ひだ', TEAL, 18)}`);

  const disc = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-5, -8, 10, 10, '#5d6c75')}<path d="M-6 0Q-24 2 -25 11H25Q24 2 6 0Z" fill="${WHITE}"/><path d="M3 0H6Q24 2 25 11H8Z" fill="#c3cdd1"/><path d="M-25 11H25Q14 16 0 16T-25 11Z" fill="#9fb0b6"/></g>`;
  add('insulator-chain', '320 256', 'てっとうのそうでんせんでは、おさらのかたちのがいしをなんこもつなぐ。つなぐかずがおおいほど、たかいでんあつにたえられる', `
    ${bg(256, SKY)}${cloud(262, 128, 0.8)}${hills(222, '#a9cbaa')}
    ${pylon(292, 206, 64, 11, '#8ea0a6')}
    <path d="M10 222L34 28L48 -6M106 222L82 28L68 -6M14 190H102L20 146H96L26 100H90L30 62H86L34 28H82M102 190L20 146M96 146L26 100M90 100L30 62M86 62L34 28" stroke="#74858d" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M34 28H184L75 7M82 28L104 13L124 28L140 19L156 28" stroke="#74858d" stroke-width="5" fill="none" stroke-linejoin="round"/>
    ${box(166, 28, 6, 14, '#5d6c75')}${rep(6, i => disc(169, 46 + i * 19, 1.05))}${box(166, 158, 6, 12, '#5d6c75')}
    <path d="M-4 196Q90 186 169 172Q250 166 300 156" stroke="${HV}" stroke-width="6" fill="none"/><rect x="156" y="167" width="26" height="10" rx="4" fill="#4a5357"/>
    ${dv(208, 42, 158, BLU)}${B(262, 76, 'がいしを', INK, 14)}${B(262, 96, 'なんこも つなぐ', INK, 13)}
    ${tg(50, 210, 'てっとう', null, null, 13)}${tg(236, 196, 'でんせん', 226, 167, 13)}
    ${cap(256, 222, 'おおいほど たかい でんあつに たえる', NAVY, 16)}`);

  {
    const R = [['2まん2000', 2, 4], ['6まん6000', 4, 6], ['11まん', 7, 9], ['22まん', 14, 18], ['50まん', 29, 52]], P = 3.2, X = 84;
    const ds = (a, b, y, o) => `<path d="${rep(b - a, i => `M${n1(X + (a + i + 0.5) * P)} ${y - 9}v18`)}" stroke="${WHITE}" stroke-width="2.100" stroke-linecap="round"${o ? ` opacity="${o}"` : ''}/>`;
    add('insulator-count', '320 262', 'がいしのかずのめやす。2まん2000ボルトいかは2から4こ、6まん6000ボルトは4から6こ、11まんボルトは7から9こ、22まんボルトは14から18こ、50まんボルトは29から52こ', `
    ${bg(262, '#7ba3b7')}${mt('M0 230V206Q80 184 170 204T320 196V230Z', '#6a9684')}
    ${B(42, 25, 'ボルト', WHITE, 13)}${B(184, 25, 'がいしの かず（1かしょ）', WHITE, 13)}
    ${R.map(([s, a, b], i) => { const y = 50 + i * 37, e = X + b * P; return box(0, y - 16, 320, 32, i % 2 ? '#6f97ab' : '#6890a5') + `<path d="M${X - 6} ${y}H${n1(e + 4)}" stroke="#40525b" stroke-width="3"/>` + box(X - 8, y - 6, 5, 12, '#40525b') + ds(0, a, y) + ds(a, b, y, 0.5) + `<circle cx="${n1(e + 5)}" cy="${y}" r="3.500" fill="${HV}"/>` + T(X - 12, i ? y + 5 : y - 1, s, 12.5, WHITE, 'end', 700) + (i ? '' : T(X - 12, y + 12, 'いか', 11.5, WHITE, 'end', 700)) + T(n1(e + 10), y + 4.5, `${a}〜${b}こ`, 12, WHITE, 'start', 700); }).join('')}
    ${cap(262, 228, 'ボルトが たかいほど がいしが おおい', NAVY, 16)}`);
  }

  // ---------- とり ----------
  const bird = (x, y, s, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-20 -21L-45 -10L-41 -4L-14 -12Z" fill="#6b4a33"/><path d="M-1 -7V0M9 -7V0" stroke="#b5764a" stroke-width="2.200"/><path d="M-24 -18Q-20 -34 2 -40Q8 -52 20 -49Q32 -45 29 -32Q27 -7 5 -5Q-16 -4 -24 -18Z" fill="#f1e2c8"/><path d="M-24 -18Q-20 -34 2 -40L10 -38Q8 -20 -10 -9Q-19 -11 -24 -18Z" fill="#b98556"/><path d="M-32 -13Q-16 -34 8 -31Q9 -14 -32 -13Z" fill="#8a5f3f"/><path d="M-20 -17Q-8 -27 4 -28M-14 -15Q-4 -19 5 -22" stroke="#d9b083" stroke-width="1.800" fill="none"/><path d="M1 -38Q5 -52 18 -50Q29 -48 30 -40L20 -42Q10 -42 6 -34Z" fill="#96613c"/><circle cx="14" cy="-35" r="3" fill="#5a4334"/><path d="M29 -41L38 -37L29 -34Z" fill="#4a4f52"/><circle cx="22.500" cy="-39.500" r="2" fill="${INK}"/><circle cx="23.200" cy="-40.200" r=".6" fill="#fff"/><path d="M-4 0h7M6 0h7" stroke="#b5764a" stroke-width="3" stroke-linecap="round"/></g>`;
  add('bird-one-wire', '320 240', 'とりは1ぽんのでんせんだけにとまっている。1ぽんのうえにはでんあつのたかいひくいがないので、とりのからだをでんきがとおらない', `
    ${bg(240, SKY)}${sun(286, 34, 14)}${cloud(40, 74, 0.9)}${cloud(246, 78, 0.6)}${mt('M0 200V172H40V160H74V180H120V166H168V178H226V156H262V174H320V200Z', '#b4ccd5')}
    ${wire('M-4 126Q160 142 324 126', HV, 7)}${bird(142, 131, 1.55)}${bird(264, 127, 0.72, -1)}
    ${tg(98, 28, '1ぽんの せんだけ', null, null, 14)}${tg(150, 164, 'りょうあしは おなじ せんの うえ', 148, 133, 12.5)}
    ${mark(286, 154, 1, 12)}
    ${band2(240, 190, 'たかい ひくいが ない', 'だから でんきが からだを とおらない', NAVY, 18)}`);

  add('bird-two-wires', '320 270', 'おおきなとりがはねをひろげて2ほんのでんせんにどうじにふれると、からだをとおってでんきがながれ、かんでんする', `
    <linearGradient id="bird-two-wires-s" x2="0" y2="1"><stop stop-color="#e9c9a4"/><stop offset="1" stop-color="#f4e6cb"/></linearGradient><rect width="320" height="270" fill="url(#bird-two-wires-s)"/>${cloud(40, 96, 0.8, '#f8efdc')}${hills(228, '#b9b893')}
    ${wire('M-4 58H324', HV, 6)}${wire('M-4 154H324', LV, 6)}
    <g transform="translate(150 152)"><path d="M-13 -14L-17 14L0 20L17 14L13 -14Z" fill="#4a565d"/><path d="M-14 -44C-40 -50 -66 -74 -84 -96C-86 -76 -84 -66 -78 -58L-72 -60L-70 -48L-62 -51L-58 -39L-49 -42L-44 -30L-34 -33C-28 -24 -20 -20 -12 -20ZM14 -44C40 -50 66 -74 84 -96C86 -76 84 -66 78 -58L72 -60L70 -48L62 -51L58 -39L49 -42L44 -30L34 -33C28 -24 20 -20 12 -20Z" fill="#5c6a71"/><path d="M0 -56C14 -54 20 -36 17 -18C15 -6 8 -1 0 -1S-15 -6 -17 -18C-20 -36 -14 -54 0 -56Z" fill="#6f7e85"/><circle cy="-58" r="12.500" fill="#6f7e85"/><path d="M-3 -57H3L0 -49Z" fill="${CH}"/><circle cx="-5" cy="-60" r="1.700" fill="${WHITE}"/><circle cx="5" cy="-60" r="1.700" fill="${WHITE}"/><path d="M-7 -2V2M7 -2V2" stroke="${CH}" stroke-width="4" stroke-linecap="round"/><path d="M80 -90C62 -66 40 -48 12 -36Q7 -24 7 -10" stroke="${GOLD}" stroke-width="4" stroke-dasharray="6 4" fill="none"/><path d="M1 -13H13L7 -4Z" fill="${GOLD}"/><path d="M38 -52L57 -56L46 -69Z" fill="${GOLD}"/></g>
    ${mark(292, 28, 0, 13)}${tg(110, 26, '2ほんに どうじに ふれると', null, null, 13.5)}
    ${tg(230, 181, 'からだを とおって ながれる', 159, 133, 12)}${tg(160, 209, 'でんせんと かなぐでも おなじ', null, null, 12.5)}
    ${cap(270, 226, 'でんきが ながれて かんでん する', '#8a4a34', 17)}`);

  // ---------- みて みよう ----------
  {
    const po = (x, t) => { const y = 34; return pole(x, 18, 200, 8, 12) + arm(x, y + 10, 27, 4) + [-22, 0, 22].map(d => ins(x + d, y + 10, 0.85)).join('') + (t ? box(x - 30, 66, 30, 3, '#6f7f88') + box(x - 30, 80, 30, 3, '#6f7f88') + `<path d="M${x - 22} 32Q${x - 40} 44 ${x - 27} 58" stroke="${HV}" stroke-width="1.800" fill="none"/><path d="M${x - 24} 92Q${x - 20} 106 ${x} 104" stroke="${LV}" stroke-width="2.200" fill="none"/>` + can(x - 24, 62, 24, 36) + `<circle cx="${x + 1}" cy="104" r="3.500" fill="${WHITE}"/>` : ''); };
    add('trans-look', '320 250', 'はいいろのバケツがあるでんちゅうと、ないでんちゅうをくらべる。バケツのあるはしらから、いえへせんがでているかをめでたどる', `
    ${bg(250, SKY)}${cloud(148, 74, 0.8)}${city(196, '#bcd3da')}${GR(192, 58)}
    <path d="${[-22, 0, 22].map((d, i) => `M-4 ${28 + i * 3}Q${30 + d / 2} ${34 + i * 4} ${70 + d} 33Q${154 + d} ${40 + i * 13} ${238 + d} 33Q${290 + d / 2} ${32 + i * 4} 324 ${28 + i * 3}`).join('')}" stroke="${HV}" stroke-width="1.800" fill="none"/>
    ${po(70, 1)}${po(238, 0)}${house(160, 196, 0.95)}
    <path d="M71 104Q104 128 137 144" stroke="${LV}" stroke-width="3.500" fill="none"/><path d="M-5 -6L2 0L-5 6" transform="translate(92 118) rotate(35)" stroke="${ORG}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-5 -6L2 0L-5 6" transform="translate(120 135) rotate(30)" stroke="${ORG}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="137" cy="144" r="3.500" fill="${WHITE}"/>
    ${shadow(284, 206, 13, 3)}${stand([284, 206], 1, { ...KIDU, flip: -1, armN: POINT })}
    ${tg(52, 134, 'バケツ', 49, 88, 12)}${tg(166, 112, 'せんを めで たどる', 104, 126, 12)}
    ${cap(250, 216, '', NAVY)}${B(70, 239, 'バケツ あり', WHITE, 16)}${B(238, 239, 'バケツ なし', WHITE, 16)}`);
  }

  add('insulator-look', '320 250', 'でんせんがはしらにつながるところのしろいがいしを、はなれたところからみる。ひだがあるかたしかめる', `
    ${bg(250, '#d9e8e2')}${hills(200, '#b0cdb2')}${GR(196, 54)}
    ${pole(262, 18, 210, 9, 14)}${wire('M216 25Q270 30 324 26', HV, 2.5)}${arm(262, 38, 34, 5)}${[-28, 0, 28].map(d => ins(262 + d, 38, 1.05)).join('')}
    ${dash('M74 165L228 42', INK, 2)}
    <circle cx="234" cy="31" r="13" fill="none" stroke="${CH}" stroke-width="3"/>${mt('M222 26L148 32L158 118L228 44Z', '#fffdf8').replace('/>', ' opacity=".45"/>')}
    <circle cx="132" cy="78" r="56" fill="${CH}"/><circle cx="132" cy="78" r="51" fill="#a9ccd8"/><path d="M86 56Q132 62 178 54" stroke="${HV}" stroke-width="6" fill="none"/>${rib(132, 60, 0.82, 3, 34, 20)}${mt('M83 116A51 51 0 0 0 181 116Z'.replace(/116/g, 117), '#8d9ca4').replace('M83 117A51 51 0 0 0 181 117', 'M99 117A51 51 0 0 0 165 117')}
    ${shadow(60, 209, 14, 3)}${stand([60, 208], 1, { ...BOYU, armN: POINT })}
    ${tg(212, 142, 'ひだは ある？', 158, 97, 14)}${tg(150, 188, 'とおくから', null, null, 12)}
    ${cap(250, 216, 'はなれて みるだけ', NAVY, 18)}`);

  // ---------- なかは からっぽ ----------
  const CC = '#b9bdbc', C2 = '#92979a', C3 = '#d5d8d6';
  const ring = (x, y, R, r, n = 10, dot = 0.045, hol = '#454d52') => `<circle cx="${x}" cy="${y}" r="${R}" fill="${C3}"/><path d="M${x + R} ${y}A${R} ${R} 0 0 1 ${x - R} ${y}A${R} ${n1(R * 0.92)} 0 0 0 ${x + R} ${y}Z" fill="#aab0b0"/>` + (r ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${hol}"/><path fill="${INK}" d="${rep(n, i => { const a = i * 2 * Math.PI / n + 0.3, q = (R + r) / 2, d = R * dot; return `M${n1(x + q * Math.cos(a) - d)} ${n1(y + q * Math.sin(a))}a${n1(d)} ${n1(d)} 0 1 0 ${n1(2 * d)} 0a${n1(d)} ${n1(d)} 0 1 0 ${n1(-2 * d)} 0z`; })}"/>` : '');
  // よこに ねかせた はしら（ひだりが ねもと）
  const lie = (x0, x1, y, a, b) => mt(`M${x0} ${y - a / 2}L${x1} ${y - b / 2}V${y + b / 2}L${x0} ${y + a / 2}Z`, CC) + mt(`M${x0} ${y + a * 0.16}L${x1} ${y + b * 0.16}V${y + b / 2}L${x0} ${y + a / 2}Z`, C2) + mt(`M${x0} ${y - a / 2}L${x1} ${y - b / 2}V${y - b * 0.28}L${x0} ${y - a * 0.28}Z`, C3);
  add('pole-hollow-section', '320 246', 'でんちゅうをわぎりにすると、ドーナツのかたち。コンクリートのなかに、はがねのせんがたてにとおっている', `
    ${bg(246, SKY)}${cloud(48, 30, 0.7)}${mt('M0 140V112H44V124H96V140ZM250 140V96H320V140Z', '#b4ccd5')}${GR(138, 108, '#c9bb9d', '#b3a17c')}
    ${shadow(170, 192, 130, 9)}${box(208, 144, 26, 42, '#a5744f')}${box(226, 144, 8, 42, '#7a5140')}
    ${mt('M102 46L330 38V146L118 180Z', CC)}${mt('M102 46L330 38V58L110 62Z', C3)}${mt('M140 128L330 104V146L112 182Z', C2)}
    ${box(62, 182, 82, 10, '#a5744f')}${ring(102, 114, 68, 37)}${mt('M102 77A37 37 0 0 0 65 114A37 37 0 0 1 128 88A37 37 0 0 0 102 77Z', '#2f363a')}
    ${T(102, 119, 'からっぽ', 13.5, WHITE, 'middle', 700)}
    ${tg(196, 26, 'コンクリート', 119, 57, 13)}${tg(238, 90, 'はがねの せん', 153, 98, 13).replace('cx="153" cy="98"', 'cx="153" cy="98"')}${T(238, 114, '（くろい てん）', 12, '', 'middle', 700)}
    ${cap(246, 208, 'わぎりに すると ドーナツの かたち', NAVY, 17)}`);

  {
    const bk = (x, y, s) => `<g transform="translate(${x} ${y})">${mt('M0 -28L46 -40V16L0 28Z', CC)}${mt('M0 -28L46 -40V-31L0 -18Z', C3)}${mt('M0 12L46 2V16L0 28Z', C2)}${s ? ring(0, 0, 28, 0) : ring(0, 0, 28, 15.4, 8)}</g>`;
    add('pole-hollow-light', '320 250', 'なかまでつまったはしらはおもい。なかをからっぽにすると、かるくなってはこびやすい', `
    ${bg(250, '#e2e5dc')}${rep(3, i => box(20 + i * 130, 0, 12, 200, '#cfd5cc'))}${box(0, 0, 320, 12, '#8d9ca4')}${box(0, 192, 320, 58, '#b7b3a8')}${box(0, 192, 320, 4, '#8f8d84')}
    ${shadow(160, 206, 58, 5)}${mt('M160 126L190 205H130Z', '#5f8595')}${mt('M160 126L190 205H164Z', '#426475')}
    <path d="M26 158L294 98" stroke="#a5744f" stroke-width="11" stroke-linecap="round"/><path d="M26 155L294 95" stroke="#cfa577" stroke-width="3.500" stroke-linecap="round"/>
    <g transform="rotate(-12.600 62 120)">${bk(46, 118, 1)}</g><g transform="rotate(-12.600 252 78)">${bk(232, 79, 0)}</g>
    ${arrow(30, 188, 180, 13, ORG, 8)}${arrow(292, 112, 0, 16, BLU, 8).replace('112', '112')}
    ${tg(66, 58, 'つまって いる', null, null, 13)}${tg(188, 42, 'からっぽ', null, null, 13)}${B(82, 188, 'おもい', RED, 19)}${B(248, 154, 'かるい', BLU, 19)}
    ${cap(250, 212, 'はこびやすく、さぎょうも しやすい', NAVY, 17)}`);
  }

  {
    const jaw = (x, f, c = '#6f7f88') => `<g transform="translate(${x} 104) scale(${f} 1)">${box(-40, -9, 34, 18, '#8d9ca4')}${box(-40, 2, 34, 7, c)}${box(-8, -29, 8, 58, '#4e5d65')}</g>`;
    const blk = x => box(x - 36, 78, 72, 52, CC) + box(x - 36, 78, 72, 8, C3) + box(x - 36, 118, 72, 12, C2) + `<path d="M${x - 24} 96h.1M${x + 12} 92h.1M${x - 10} 110h.1M${x + 24} 107h.1" stroke="#9aa0a0" stroke-width="5" stroke-linecap="round"/>`;
    add('concrete-push-pull', '320 240', 'コンクリートはおすちからにはつよいが、ひっぱるちからにはよわくて、ひびがはいる', `
    ${bg(240, '#dfe8e4')}${box(160, 0, 160, 240, '#efe2d3')}${box(0, 140, 320, 14, '#a5744f')}${box(0, 140, 320, 4, '#cfa577')}${box(0, 154, 320, 50, '#8a5f3f').replace('/>', ' opacity=".18"/>')}
    ${jaw(43, 1)}${jaw(117, -1)}${blk(80)}${arrow(38, 56, 90, 20, ORG, 9)}${arrow(122, 56, 270, 20, ORG, 9)}
    ${jaw(202, 1)}${jaw(278, -1)}${blk(240)}${mt('M237 78L244 78L240 92L247 102L240 114L246 130H240L234 115L241 103L234 92Z', '#454d52')}${arrow(172, 56, 270, 20, ORG, 9)}${arrow(308, 56, 90, 20, ORG, 9)}
    ${B(80, 32, 'おす', INK, 20)}${B(240, 32, 'ひっぱる', INK, 20)}
    ${mark(44, 180, 1, 13)}${B(92, 187, 'つよい', '#3f7f57', 19)}${mark(198, 180, 0, 13)}${B(246, 187, 'よわい', RED, 19)}
    ${tg(276, 150, 'ひび', 243, 122, 12)}
    ${cap(240, 204, 'ひっぱると ひびが はいる', NAVY, 17)}`);
  }

  // ---------- こうじょうでの つくりかた ----------
  const fac = (h, y, c = '#dde3dd') => bg(h, c) + rep(4, i => box(10 + i * 100, 0, 9, y, '#c6cec8')) + rep(3, i => box(34 + i * 100, 40, 60, 24, '#bcd7df')) + box(0, 0, 320, 12, '#8d9ca4') + box(0, 12, 320, 4, '#6f7f88') + box(0, y, 320, h - y, '#b7b3a8') + box(0, y, 320, 4, '#8f8d84');
  const stp = (h, n, s, c = NAVY, z = 17) => box(0, h - 36, 320, 36, c) + num(24, h - 18, n).replace('#4f7fa8', ORG) + B(172, h - 12, s, WHITE, z);
  const mold = (x0, x1, y, a, b) => mt(`M${x0} ${y - a / 2}L${x1} ${y - b / 2}V${y + b / 2}L${x0} ${y + a / 2}Z`, '#33505c') + mt(`M${x0} ${y + a * 0.28}L${x1} ${y + b * 0.28}V${y + b / 2 + 6}L${x0} ${y + a / 2 + 6}Z`, '#5f8595') + mt(`M${x0} ${y - a / 2 - 4}L${x1} ${y - b / 2 - 4}V${y - b / 2 + 2}L${x0} ${y - a / 2 + 2}Z`, '#86a9b8');
  const stl = (x0, x1, y, a, b, c = '#e6e2d6') => `<path d="${[-0.3, -0.02, 0.24].map(k => `M${x0} ${n1(y + a * k)}L${x1} ${n1(y + b * k)}`).join('')}" stroke="${c}" stroke-width="2.200"/>`;
  const plate = (x, y, h) => box(x, y - h / 2, 9, h, '#a5613f') + box(x, y - h / 2, 3, h, '#cf8a62');
  const legs = (xs, y, b) => xs.map(x => box(x - 8, y, 16, b - y, '#6f7f88') + box(x + 2, y, 6, b - y, '#55646d')).join('');
  const W1 = { ...WK, har: 0 }, W2 = { ...WG, har: 0 };

  add('pole-make-1', '320 236', 'つくりかた1。はがねのせんをたてにとおして、りょうはしをいたにとめる', `
    ${fac(236, 160)}${stand([76, 152], 1.35, { ...W1, armN: [[1, -13], [7, -8], [13, -4]] })}${stand([240, 152], 1.35, { ...W2, flip: -1, armN: [[1, -13], [7, -8], [13, -4]] })}
    ${shadow(160, 190, 140, 5)}${legs([70, 160, 250], 150, 190)}${mold(38, 282, 134, 46, 32)}${stl(30, 290, 134, 44, 30)}${plate(28, 134, 58)}${plate(283, 134, 46)}
    ${tg(160, 82, 'はがねの せん', 160, 128, 13)}${tg(52, 180, 'いた', 32, 156, 12.5)}${tg(270, 180, 'いた', 287, 152, 12.5)}${tg(160, 176, 'かた（うえが ほそい）', 160, 157, 12)}
    ${stp(236, 1, 'せんを りょうはしの いたに とめる', NAVY, 15.5)}`);

  add('pole-make-2', '320 236', 'つくりかた2。ゆあつジャッキでいたをひいて、はがねのせんをぴんとひっぱったままとめる', `
    ${fac(236, 160, '#e6dfd0')}${stand([200, 152], 1.35, { ...W1, armN: [[1, -13], [6, -7], [10, -10]] })}
    ${shadow(160, 190, 145, 5)}${legs([56, 130, 204], 150, 190)}${box(222, 156, 98, 34, '#7d8a90')}${box(222, 156, 98, 5, '#a9b4b8')}${mold(24, 228, 134, 46, 34)}${stl(16, 254, 134, 44, 32, '#fff3c4')}${plate(14, 134, 58)}${plate(247, 134, 50)}
    ${box(256, 128, 22, 12, '#dfe6e8')}${box(256, 135, 22, 5, '#9aa9b0')}${box(276, 114, 40, 42, ORG)}${box(276, 114, 40, 8, '#f39b66')}${box(276, 146, 40, 10, '#b8551c')}
    <path d="M296 114Q300 84 324 80" stroke="#4a4f52" stroke-width="4" fill="none"/>
    ${arrow(272, 96, 90, 34, RED, 10)}
    ${tg(262, 62, 'ジャッキで ひく', 298, 118, 12.5)}${tg(92, 84, 'ひっぱった まま とめる', null, null, 12.5)}${tg(252, 184, 'いた', 251, 154, 12.5)}
    ${stp(236, 2, 'せんを ぴんと ひっぱる')}`);

  add('pole-make-3', '320 262', 'つくりかた3。コンクリートをいれたかたを、よこにねかせたままぐるぐるまわす。じゅうりょくの30ばいほどのちからでそとがわにおしつけられ、まんなかがからっぽになる', `
    ${fac(262, 116)}${box(0, 126, 320, 100, '#d9cdb4')}
    ${shadow(160, 124, 140, 5)}${[64, 160, 256].map(x => box(x - 18, 112, 36, 10, '#55646d')).join('')}
    ${mt('M22 48L298 55V95L22 102Z', '#5f8595')}${mt('M22 48L298 55V64L22 60Z', '#a9c4cf')}${mt('M22 86L298 83V95L22 102Z', '#426475')}<path d="M22 75H298" stroke="#426475" stroke-width="2" stroke-dasharray="4 8"/>
    ${[64, 160, 256].map(x => `<rect x="${x - 8}" y="44" width="16" height="62" rx="4" fill="#8fb3c1"/><rect x="${x - 8}" y="86" width="16" height="20" rx="4" fill="#5f8595"/><circle cx="${x}" cy="112" r="8" fill="#3b4549"/><circle cx="${x}" cy="112" r="3" fill="#c9cdc9"/>`).join('')}
    ${[112, 208].map(x => `<path d="M${x - 8} 96Q${x + 14} 76 ${x - 3} 52" stroke="${GOLD}" stroke-width="6" fill="none"/><path d="M${x - 13} 57L${x - 7} 41L${x + 6} 53Z" fill="${GOLD}"/>`).join('')}
    <circle cx="62" cy="178" r="43" fill="#5f8595"/>${ring(62, 178, 39, 20, 8)}${[0, 90, 180, 270].map(r => `<g transform="rotate(${r} 62 178)">${arrow(62, 144, 0, 13, RED, 7)}</g>`).join('')}
    ${B(210, 152, 'そとがわに おしつけられて', INK, 14)}${B(210, 172, 'まんなかが からっぽに', INK, 14)}
    ${B(212, 202, 'じゅうりょくの 30ばいほどの ちから', '#a5432f', 12)}${tg(222, 28, 'コンクリートを いれた かた', null, null, 12)}
    ${stp(262, 3, 'かたごと ぐるぐる まわす')}`);

  add('pole-make-4', '320 240', 'つくりかた4。じょうきであたためてはやくかためる。いちばんたかいおんどは80ど、4じかんほど', `
    ${bg(240, '#a99a88')}${rep(5, j => rep(9, i => box((j % 2 ? -20 : 0) + i * 40 + 1, j * 34 + 1, 38, 32, (i + j) % 3 ? '#b3a592' : '#bcae9b')))}${box(0, 160, 320, 80, '#8a7d6e')}
    ${box(14, 60, 292, 114, '#6b5a4c')}${box(20, 66, 280, 104, '#d2a77c')}${box(20, 66, 280, 34, '#e0bb93')}
    ${box(20, 158, 280, 12, '#8a6a52')}<path d="M36 162H284" stroke="#5d6c75" stroke-width="5"/>
    ${legs([70, 160, 250], 140, 160)}${mt('M36 108L284 113V135L36 142Z', '#5f8595')}${mt('M36 108L284 113V118L36 115Z', '#a9c4cf')}${mt('M36 132L284 128V135L36 142Z', '#426475')}${[70, 160, 250].map(x => box(x - 5, 106, 10, 37, '#8fb3c1')).join('')}
    ${[40, 100, 128, 192, 220, 282].map((x, i) => `<path d="M${x} 154C${x - 12} 140 ${x + 12} 128 ${x} 112S${x + 8} 88 ${x} 76" stroke="${WHITE}" stroke-width="7" opacity="${i % 2 ? 0.75 : 0.55}" fill="none" stroke-linecap="round"/>`).join('')}${cloud(92, 80, 0.9).replace('/>', ' opacity=".7"/>')}${cloud(224, 78, 1).replace('/>', ' opacity=".7"/>')}
    <rect x="30" y="8" width="118" height="44" rx="10" fill="${WHITE}"/><path d="M50 16V34" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="39" r="7.500" fill="${RED}"/><path d="M57 18h5M57 24h5M57 30h5" stroke="#8a8f92" stroke-width="1.800"/>${B(104, 38, '80ど', RED, 23)}
    <rect x="160" y="8" width="132" height="44" rx="10" fill="${WHITE}"/><circle cx="182" cy="30" r="14" fill="#dfe8ea" stroke="${BLU}" stroke-width="3"/><path d="M182 21V30L189 34" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>${B(243, 36, '4じかんほど', INK, 15)}
    ${tg(160, 186, 'じょうき', 192, 142, 13)}
    ${stp(240, 4, 'じょうきで あたためて かためる', '#7a4a38')}`);

  add('pole-make-5', '320 244', 'つくりかた5。かたをはずして、ひっぱっていたいたをゆるめる。はがねのせんがちぢもうとして、コンクリートをぎゅっとおしちぢめる', `
    ${fac(244, 160, '#dbe4e6')}
    <path d="M100 16V34M220 16V34" stroke="#5d6c75" stroke-width="3"/>${mt('M52 34L268 38V54Q160 49 52 58Z', '#5f8595')}${mt('M52 34L268 38V43L52 40Z', '#a9c4cf')}
    ${shadow(160, 172, 126, 5)}${[90, 230].map(x => box(x - 12, 146, 24, 24, '#a5744f') + box(x + 4, 146, 8, 24, '#7a5140')).join('')}
    ${lie(52, 268, 128, 44, 32)}${dash('M44 116L276 120M44 128H276M44 139L276 136', '#5a4334', 2.2)}<path d="M40 116H52M40 128H52M40 139H52M268 120H280M268 128H280M268 136H280" stroke="${INK}" stroke-width="2.500"/>
    ${arrow(48, 128, 90, 32, RED, 13)}${arrow(272, 128, 270, 32, RED, 13)}
    ${tg(160, 76, 'かたを はずす', 160, 49, 12.5)}
    ${tg(160, 186, 'はがねの せんが ちぢもうと する', 160, 129, 13)}
    ${box(0, 202, 320, 42, NAVY)}${num(24, 223, 5).replace('#4f7fa8', ORG)}${B(176, 220, 'ゆるめると ぎゅっと ちぢむ', WHITE, 16)}${B(176, 237, 'コンクリートを おしちぢめる（プレストレス）', GOLD, 12)}`);

  {
    const E = (x, y, r) => ring(x, y, r, r * 0.55, 6, 0.08);
    add('pole-make-6', '320 244', 'つくりかた6。1しゅうかんから2しゅうかんほどおいて、つよさをたしかめてからだす', `
    ${bg(244, SKY)}${sun(28, 26, 11)}${cloud(286, 78, 0.7)}${mt('M0 134V84L30 72V84L60 72V84L90 72V134Z', '#b7c4c4')}${box(8, 100, 68, 14, '#8fb0c0')}${GR(132, 112, '#c9bb9d', '#b3a17c')}
    ${shadow(126, 196, 116, 6)}${[0, 1, 2].map(i => { const y = 180 - i * 29; return [58, 192].map(x => box(x - 7, y + 10, 14, 7, '#7a5140')).join('') + lie(24, 236, y, 22, 15) + E(24, y, 11); }).join('')}
    ${shadow(276, 200, 22, 4)}${stand([276, 199], 1.45, { ...W1, flip: -1, happy: true, armN: [[1, -13], [7, -9], [12, -12]], ex: `<g transform="rotate(-14 13 -14)">${box(9, -23, 11, 15, '#a5744f')}${box(10.5, -21, 8, 12, WHITE)}</g>` })}
    <rect x="106" y="16" width="134" height="62" rx="6" fill="${WHITE}"/><path d="M112 16H234Q240 16 240 22V32H106V22Q106 16 112 16Z" fill="${RED}"/>${B(173, 62, '1〜2しゅうかん', INK, 16)}<path d="M126 12V22M220 12V22" stroke="#5d6c75" stroke-width="4" stroke-linecap="round"/>
    ${tg(268, 104, 'つよさ', null, null, 13)}${mark(304, 104, 1, 11)}
    ${stp(244, 6, 'おいて、たしかめてから だす', NAVY, 16.5)}`);
  }

  // ---------- さきに おしちぢめて おく ----------
  const gust = (x, y, s = 1, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H44Q56 0 56 -8T46 -15T39 -9M8 9H62Q72 9 72 17T62 24T56 19M-4 18H36" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  add('prestress-cancel', '320 260', 'かぜがでんちゅうをまげると、かたがわがひっぱられる。さきにおしちぢめてあるので、ひっぱるちからがうちけされる', `
    ${bg(260, '#b9cfd8')}${cloud(196, 22, 0.8, '#dbe7ea')}${hills(200, '#9dbfa0')}${GR(196, 64)}
    ${gust(14, 66, 0.95)}
    ${shadow(100, 202, 22, 4)}${mt('M90 202Q90 104 130 26H142Q110 106 112 202Z', CC)}${mt('M104 202Q102 104 138 26H142Q110 106 112 202Z', C2)}${mt('M90 202Q90 104 130 26H133Q95 106 95 202Z', C3)}
    <circle cx="98" cy="136" r="17" fill="none" stroke="${CH}" stroke-width="3"/>${mt('M104 120L212 54V174L106 151Z', WHITE).replace('/>', ' opacity=".4"/>')}
    <circle cx="238" cy="114" r="68" fill="${CH}"/><circle cx="238" cy="114" r="63" fill="#d6e4e6"/>${mt('M222 53A63 63 0 0 1 294 86A63 63 0 0 1 222 175Z', CC)}${mt('M222 53L230 51.500V176L222 175Z', C3)}
    ${arrow(204, 72, 0, 24, ORG, 9)}${arrow(204, 158, 180, 24, ORG, 9)}${arrow(248, 110, 180, 24, BLU, 9)}${arrow(248, 118, 0, 24, BLU, 9)}
    ${B(278, 109, 'おし', '#285a88', 12.5)}${B(278, 126, 'ちぢめ', '#285a88', 12.5)}
    ${tg(44, 36, 'かぜ', null, null, 14)}${tg(62, 178, 'ひっぱられる がわ', 93, 140, 12)}
    ${band2(260, 212, 'さきに おしちぢめて あるので', 'ひっぱる ちからを うちけす', NAVY, 16.5)}`);

  {
    const seg = (x, b) => { const p = (u, v) => b ? `M${x - 24} 172Q${x - 22} 104 ${x + 6} 34H${x + 44}Q${x + 18} 104 ${x + 20} 172Z` : box(x - 22, 34, 44, 138, CC).match(/d="([^"]+)"/)[1]; return mt(p(), CC) + (b ? mt(`M${x + 6} 172Q${x + 4} 104 ${x + 32} 34H${x + 44}Q${x + 18} 104 ${x + 20} 172Z`, C2) + mt(`M${x - 24} 172Q${x - 22} 104 ${x + 6} 34H${x + 14}Q${x - 14} 104 ${x - 16} 172Z`, C3) : box(x + 8, 34, 14, 138, C2) + box(x - 22, 34, 8, 138, C3)); };
    add('prestress-crack', '320 246', 'つよいかぜでひびがはいっても、かぜがやめばひびはとじて、みずがはいりにくい', `
    ${bg(246, '#9db7c4')}${box(160, 0, 160, 246, '#cfdde0')}${cloud(66, 60, 0.7, '#c3d3da')}${cloud(276, 56, 1, '#a9b9c0')}${GR(170, 76)}
    ${gust(10, 74, 0.66)}${shadow(92, 174, 34, 4)}${seg(92, 1)}${mt('M71 122L98 123L88 128L70 134Z', '#3b4549')}
    ${shadow(238, 174, 34, 4)}${seg(238, 0)}<path d="M216 127L228 126L234 128L242 127" stroke="#7f8688" stroke-width="1.200" fill="none"/>
    ${[[178, 62], [196, 90], [184, 108], [200, 52], [288, 84], [304, 108], [286, 136]].map(p => drop(p[0], p[1], 5, 8, '#3f8fc4')).join('')}${drop(206, 126, 6, -60, '#3f8fc4')}<path d="M204 134Q194 142 196 156" stroke="#3f8fc4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M191 153L196 162L201 153Z" fill="#3f8fc4"/>
    ${arrow(172, 178, 90, 24, ORG, 10)}
    ${tg(80, 20, 'つよい かぜ', null, null, 14)}${tg(240, 20, 'かぜが やむ', null, null, 14)}
    ${tg(42, 156, 'ひらく', 78, 128, 13)}${tg(282, 158, 'とじる', 238, 127, 13)}
    ${band2(246, 198, 'かぜが やめば ひびは とじる', 'みずが はいりにくい', NAVY, 17)}`);
  }

  // ---------- つよさの しけん ----------
  add('pole-bend-test', '320 250', 'つよさのしけん。ねもとからながさのやく6ぶんの1のところをとめて、さきをよこにひく。きめたちからでひびが0.25ミリをこえないことをたしかめる', `
    ${bg(250, '#c9c6ba')}${rep(4, i => box(0, 30 + i * 48, 320, 2, '#b8b5a8'))}${rep(4, i => box(40 + i * 80, 0, 2, 214, '#b8b5a8'))}${box(0, 0, 320, 10, '#8d9ca4')}
    <path d="M18 100Q160 98 302 122" stroke="${INK}" stroke-width="18" opacity=".12" fill="none"/>
    ${mt('M18 74H64Q190 76 299 100L297 111Q190 94 64 92H18Z', CC)}${mt('M18 74H64Q190 76 299 100L298.500 103Q190 80 64 78H18Z', C3)}${mt('M18 86H64Q190 88 298 107L297 111Q190 94 64 92H18Z', C2)}
    ${box(12, 58, 53, 15, '#55646d')}${box(12, 58, 53, 5, '#8d9ca4')}${box(12, 93, 53, 15, '#55646d')}${box(12, 93, 53, 5, '#8d9ca4')}${[20, 57].map(x => `<circle cx="${x}" cy="67" r="3" fill="#c9cdc9"/><circle cx="${x}" cy="102" r="3" fill="#c9cdc9"/>`).join('')}
    <path d="M293 98V166" stroke="#4a4f52" stroke-width="3"/>${box(286, 99, 14, 12, '#55646d').replace('<path', '<path transform="rotate(12 293 105)"')}${box(272, 164, 40, 28, ORG)}${box(272, 164, 40, 6, '#f39b66')}${box(272, 185, 40, 7, '#b8551c')}${arrow(276, 154, 180, 28, RED, 9)}
    <path d="M75 74.500L76 82M94 75L94 81" stroke="#454d52" stroke-width="1.500"/><circle cx="85" cy="78" r="14" fill="none" stroke="${CH}" stroke-width="3"/>${mt('M74 88L98 90L176 148L112 176Z', WHITE).replace('/>', ' opacity=".4"/>')}
    <circle cx="144" cy="158" r="38" fill="${CH}"/><circle cx="144" cy="158" r="34" fill="${CC}"/><path d="M141 124.500L144 142L139 158L143 170" stroke="#3b4549" stroke-width="4" fill="none"/>
    ${tg(92, 36, 'ここを とめる（6ぶんの1）', 40, 64, 12)}${tg(246, 60, 'さきを ひく', 293, 104, 13)}
    ${tg(206, 196, 'ひびは 0.25ミリまで', 143, 160, 13)}
    ${cap(250, 214, '2ばいの ちからでも こわれない', NAVY, 17)}`);

  // ---------- かたちと ながさ ----------
  // 1メートル = 18.67。15メートル、ふとさの ちがいは 0.2メートル
  add('pole-taper', '320 256', 'でんちゅうはねもとへむかってふとくなる。ながさ75につきふとさが1ふえる。ながさ15メートルなら、ねもとはさきより20センチふとい', `
    ${bg(256, SKY)}${cloud(196, 26, 0.7)}${hills(92, '#b5d0b4')}${GR(86, 170, '#c9bb9d', '#b3a17c')}
    ${stand([116, 88], 0.6, { ...W1 })}${stand([214, 88], 0.6, { ...W2, flip: -1 })}
    ${shadow(160, 91, 144, 3)}${[60, 160, 262].map(x => box(x - 5, 82, 10, 8, '#7a5140')).join('')}${lie(20, 300, 78.7, 7.3, 3.5)}
    <path d="M20 103H300M20 97V109M300 97V109" stroke="${BLU}" stroke-width="3" stroke-linecap="round"/>${tg(160, 103, '15メートル', null, null, 13.5)}
    ${tg(36, 44, 'ねもと', 22, 77, 13)}${tg(286, 44, 'さき', 298, 78, 13)}
    ${ring(78, 165, 39, 25, 12)}${ring(206, 165, 19, 10, 8)}
    ${T(78, 170, 'ねもと', 13, WHITE, 'middle', 700)}${B(206, 141, 'さき', INK, 13)}
    <circle cx="206" cy="165" r="39" fill="none" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 4"/>
    ${B(281, 160, '20センチ', RED, 14.5)}${B(281, 178, 'ちがう', RED, 14)}
    ${band2(256, 210, 'ねもとは さきより 20センチ ふとい', 'ながさ 75に つき ふとさ 1', NAVY, 16)}`);

  {
    // 1メートル = 15.5
    const k = 15.5, G = 206, y = m => n1(G - m * k), w = m => 7.5 + (10 - m) * 0.42;
    add('pole-embed', '320 280', 'でんちゅうはながさの6ぶんの1がつちにうまっている。12メートルのはしらなら、10メートルがじめんのうえ、2メートルがつちのなか', `
    ${bg(280, SKY)}${sun(294, 28, 12)}${cloud(38, 44, 0.8)}${hills(208, '#a9cbaa')}
    ${box(0, G, 320, 74, '#a98a63')}${box(0, G, 320, 6, '#7fa873')}${mt('M0 246Q80 238 160 246T320 244V280H0Z', '#8a6a48')}<path d="M24 226h.1M66 236h.1M186 232h.1M300 224h.1" stroke="#c4a57c" stroke-width="8" stroke-linecap="round"/>
    ${house(262, G + 1, 1.35, '#7f9f8c', '#648472')}${stand([192, G + 1], 0.42, BOY)}
    ${rep(6, i => { const a = 10 - i * 2, b = a - 2, p = w(a), q = w(b), X = 112; return mt(`M${n1(X - p)} ${y(a)}H${n1(X + p)}L${n1(X + q)} ${y(b)}H${n1(X - q)}Z`, i === 5 ? '#e0a377' : i % 2 ? '#a9afaf' : '#ccd0ce') + mt(`M${n1(X + p * 0.35)} ${y(a)}H${n1(X + p)}L${n1(X + q)} ${y(b)}H${n1(X + q * 0.35)}Z`, i === 5 ? '#b8703f' : i % 2 ? '#8b9294' : '#a5abab') + num(82, n1(y(a - 1)), i + 1).replace(/#4f7fa8/, i === 5 ? ORG : '#4f7fa8'); })}
    ${dv(142, y(10), G - 2, BLU)}${dv(142, G + 3, y(-2), RED)}
    ${tg(200, 92, '10メートル', null, null, 15)}${tg(228, 225, '2メートル（つちの なか）', null, null, 13)}${tg(208, 28, '12メートルの はしら', null, null, 13)}
    ${T(160, 268, '6つに わけた 1つぶんが つちの なか', 15.5, WHITE, 'middle', 700)}`);
  }

  {
    // 1メートル = 52
    const G = 212, s = m => n1(G - m * 52);
    add('pole-steps', '320 256', 'でんちゅうにのぼるためのあしばは、じめんから1.8メートルいじょうのたかさにつける。かんけいのないひとがのぼれないようにするため', `
    ${bg(256, '#d9e8e2')}${cloud(272, 92, 0.8)}${box(0, 132, 320, 72, '#d8c39c')}${rep(6, i => box(i * 56, 132, 54, 72, i % 2 ? '#dcc9a4' : '#e4d3b1'))}${box(0, 126, 320, 7, '#a98a63')}${box(0, 202, 320, 54, '#a9ada6')}${box(0, 202, 320, 4, '#d6ccb6')}
    ${pole(150, -6, G, 20, 24)}
    ${rep(5, i => { const f = i % 2 ? 1 : -1, y = s(1.8 + i * 0.45); return `<g transform="translate(150 ${y}) scale(${f} 1)">${box(8, -2.5, 23, 5, '#55646d')}${box(8, -2.5, 23, 2, '#8d9ca4')}${box(28, -7, 4, 9, '#55646d')}</g>`; })}
    <path d="M100 ${s(1.8)}H222" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>${dv(212, s(1.8), G, RED, 8)}
    ${shadow(68, 213, 16, 3)}${stand([68, 212], 1.17, { ...KIDU, armN: [[1, -13], [7, -21], [11, -30]] })}
    ${tg(262, 158, '1.8メートル', null, null, 14)}${tg(262, 182, 'いじょう', null, null, 13)}${tg(58, 128, 'とどかない', null, null, 13)}
    ${tg(244, 48, 'あしば', 172, 48, 13)}${tg(66, 48, 'たかい ところから', null, null, 12)}
    ${cap(256, 218, 'したには あしばが ない', NAVY, 18)}`);
  }
})();
