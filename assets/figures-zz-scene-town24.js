// 場面の図：まちのなか その24（どうろの かんばん・ガードレール・マンホール・てんじブロック）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, next, arrow, bg, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  // 遠近の みち：(vx, vy) が きえる点、yb の たかさでの x で かく
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  // しゃりん（木の わ）
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ROAD = '#6f7b82', YEL = '#eebf3f';
  // 上から みた くるま（上むき。ながさ 44）
  const carT = (x, y, s, c, d, r = 0) => at(x, y, r, s, `<rect x="-10" y="-20" width="24" height="44" rx="7" fill="${INK}" opacity=".18"/><path d="M-13 -9h26v3h-26z" fill="${d}"/><rect x="-11" y="-22" width="22" height="44" rx="6.500" fill="${c}"/><path d="M5 -22Q11 -22 11 -15.500V15.500Q11 22 5 22Z" fill="${d}"/><path d="M-8.500 -10Q0 -14 8.500 -10L7 -3H-7Z" fill="#dcebee"/><path d="M-7 12H7L8.500 17Q0 19 -8.500 17Z" fill="#bcd3da"/><path d="M-9 -21h5v2.500h-5zM4 -21h5v2.500h-5z" fill="#fbeeb4"/>`);
  // 遠近の はせん（よこ x、はば w。D が 1くみの ながさ）
  const pd = (P, vy, yb, x, w, y0, D, c = WHITE, o = 0, y1 = 999) => { let d = ''; const H = yb - vy, Y = z => vy + H / (1 + z); for (let i = 0; i < 40; i++) { const a = Math.min(Y(o + i * D), y1), b = Math.max(Y(o + i * D + D / 2), y0); if (a <= y0) break; if (b >= a) continue; d += `M${P.p(x - w, a)} ${n1(a)}L${P.p(x + w, a)} ${n1(a)}L${P.p(x + w, b)} ${n1(b)}L${P.p(x - w, b)} ${n1(b)}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  // うしろむきの トラック
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const vbar = h => `<path d="M158.500 0h3v${h}h-3z" fill="${WHITE}"/>`;
  const nx = y => `<circle cx="160" cy="${y}" r="11" fill="${WHITE}"/>${next(157, y, '#d9753f')}`;
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };
  const SB = '#2f68a8', SG = '#2f7f5b';
  // こくどう（かどの まるい さかさの さんかく）・とどうふけんどう（ろっかっけい）
  const oni = (x, y, s, n, z = 30) => at(x, y, 0, s, `<path d="M-29 -31Q0 -36 29 -31Q41 -28 37 -15Q29 12 10 30Q0 38 -10 30Q-29 12 -37 -15Q-41 -28 -29 -31Z" fill="${SB}"/><path d="M-28 -27.500Q0 -32 28 -27.500Q36.500 -25.500 33.500 -15Q26 9.500 8 27Q0 33.500 -8 27Q-26 9.500 -33.500 -15Q-36.500 -25.500 -28 -27.500Z" fill="none" stroke="${WHITE}" stroke-width="1.800"/>${B(0, n1(z * 0.36 - 7), n, WHITE, z)}`);
  const hex = (x, y, s, n, z = 26) => at(x, y, 0, s, `<path d="M-40 0L-20 -34H20L40 0L20 34H-20Z" fill="${SB}" stroke="${SB}" stroke-width="3" stroke-linejoin="round"/><path d="M-36 0L-18 -30.500H18L36 0L18 30.500H-18Z" fill="none" stroke="${WHITE}" stroke-width="1.800" stroke-linejoin="round"/>${B(0, n1(z * 0.36), n, WHITE, z)}`);
  const post = (x, y0, y1) => `<path d="M${x - 3} ${y0}h6V${y1}h-6z" fill="#aab6bc"/><path d="M${x + 0.5} ${y0}h2.500V${y1}h-2.500z" fill="#7d8b92"/>`;
  // あんないの かんばん。l は [よこ, たて, じ, 大きさ]
  const sg = (x, y, w, h, bgc, fg, l) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="6" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${bgc}"/><rect x="${x + 3.5}" y="${y + 3.5}" width="${w - 7}" height="${h - 7}" rx="4" fill="none" stroke="${fg}" stroke-width="1.800"/>${l.map(([a, b, s, z]) => B(a, b, s, fg, z)).join('')}`;
  const ar = (x, y, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -3H15V-9L27 0L15 9V3H0Z" fill="${c}"/>`;
  const BLU = '#3f78a6', WAT = '#6fb0d2', SOIL = '#a77c57', DSOIL = '#7f5a3e';
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };

  // ========== どうろの かんばん（つづき） ==========
  {
    const P = PV(196, 96, 196);
    add('rd-sign-michinoeki', '320 232', '2014ねんから、こうそくどうろのなかでも、みちのえきをあんないするひょうしきはあお。みちのえきはいっぱんどうろぞいにあるから', `
    ${bg(232, '#cfe5ec')}${cloud(40, 22, 0.7)}<path d="M0 104L46 78L96 100L150 82L210 102L270 80L320 98V130H0Z" fill="#94b59d"/><path d="M0 104H320V200H0Z" fill="#a9c990"/>
    <path d="M0 158Q60 150 122 158V171Q60 164 0 172Z" fill="${ROAD}"/><path d="M0 164.500Q60 157 116 164" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="8 6" fill="none"/>
    ${P.s(66, 330, 101, 200, ROAD)}<path d="M160 124C142 132 128 152 98 157V171C122 170 136 160 146 148Z" fill="${ROAD}"/><path d="M158 126C140 134 128 154 98 159" stroke="${WHITE}" stroke-width="1.500" fill="none"/>
    ${P.s(74, 80, 101, 124, WHITE)}${P.s(74, 80, 152, 200, WHITE)}${P.s(318, 324, 101, 200, WHITE)}${pd(P, 96, 196, 198, 3, 101, 0.6)}
    ${shadow(46, 154, 44, 3)}${box(8, 124, 78, 28, '#fbf1d9')}${box(68, 124, 18, 28, '#e2cfa8')}<path d="M2 126L16 108H78L92 126Z" fill="#b5503e"/><path d="M2 126L16 108H22L10 126Z" fill="#d07a66"/>${box(14, 131, 16, 12, '#cfe3ea')}${box(38, 131, 14, 21, '#8a5f42')}${box(58, 131, 14, 12, '#cfe3ea')}${car(28, 169, 0.42, '#d9a441', '#a8782a')}
    <path d="M286 34h6v104h-6z" fill="#93a1a8"/>${sg(168, 16, 144, 54, SG, WHITE, [[240, 49, 'つぎの でぐち', 17]])}
    ${post(76, 70, 104)}${sg(12, 34, 130, 46, SB, WHITE, [[77, 63, 'みちのえき', 18]])}
    ${carF(240, 184, 1.1, '#c9634e', '#9f4536', true)}${carF(182, 142, 0.5, '#f3ead8', '#cdbf9f', true)}
    ${tg(238, 88, 'こうそくどうろの あんない', null, null, 11.5)}${tg(74, 187, 'ふつうの みちに ある', 54, 145, 12)}
    ${yr(66, 17, '2014ねんから', 14, '#36506b')}
    ${band(232, 202, 'みちのえきは あおい かんばん', '#2f5580', 15.5)}`);
  }

  add('rd-look-sign-guess', '320 240', 'くるまやでんしゃのまどからばんごうのひょうしきをさがし、かたちだけでこくどうかけんどうかあててから、すうじをよむ', `
    ${bg(240, '#e7d6b8')}<rect x="14" y="16" width="292" height="146" rx="18" fill="#b9a27c"/><clipPath id="rd-look-sign-guess-w"><rect x="22" y="24" width="276" height="130" rx="12"/></clipPath>
    <g clip-path="url(#rd-look-sign-guess-w)">${box(22, 24, 276, 130, '#cfe5ec')}${cloud(160, 48, 0.8)}<path d="M0 104Q80 72 170 98T320 90V160H0Z" fill="#94b59d"/><path d="M0 118Q160 104 320 118V160H0Z" fill="#a9c990"/>${house(214, 120, 34, 24, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(36, 124, 0.9)}${box(0, 136, 320, 24, ROAD)}${box(0, 132, 320, 5, '#d8d0bd')}<path d="M28 148h22M70 148h22M112 148h22M154 148h22M196 148h22" stroke="${WHITE}" stroke-width="3"/>
    ${post(82, 90, 134)}${oni(80, 68, 1.05, '？', 34)}${post(176, 88, 134)}${hex(176, 68, 0.92, '？', 34)}<path d="M22 24H78L30 154H22Z" fill="${WHITE}" opacity=".18"/></g>
    ${box(0, 172, 320, 34, '#cdb78f')}${box(0, 168, 320, 6, '#f2e6cc')}
    <path d="M262 206V120Q262 104 280 104H320V206Z" fill="#4f7fa8"/><path d="M296 104H320V206H304V120Q304 108 296 104Z" fill="#3c658a"/><path d="M206 206V184Q206 176 216 176H290V206Z" fill="#5f8fb8"/>
    ${kid(250, 172, 2.1, { flip: -1, top: '#e0b040', bottom: '#4f6f8c', head: 6, happy: true, armN: [[0, -13], [8, -13], [15, -18]], legN: [[1, 0], [13, 1], [14, 12]], legF: [[-1, 0], [10, 1], [10, 12]] })}
    ${tg(74, 189, 'まどから みる', null, null, 13)}
    ${band(240, 206, 'すうじの まえに かたちで あてる', '#36506b', 15.5)}`);

  add('rd-look-sign-color', '320 250', 'こうそくどうろのちかくで、みどりのかんばんとあおのかんばんがりょうほうみえるばしょをさがしてくらべる', `
    ${bg(250, '#cfe5ec')}${cloud(290, 20, 0.6)}${town(140, '#bcd2d8', [[30, 30], [56, 52], [96, 38], [150, 56], [210, 34], [262, 50], [320, 36]])}<path d="M0 134H320V214H0Z" fill="#a9c990"/>
    <path d="M40 96h16v52h-16zM196 100h16v48h-16z" fill="#b7bdb8"/><path d="M50 96h6v52h-6zM206 100h6v48h-6z" fill="#98a19c"/><path d="M0 74H214Q270 78 320 118V136Q270 98 214 94H0Z" fill="#c4cac6"/><path d="M0 74H214Q270 78 320 118V123Q270 83 214 79H0Z" fill="#eef1ee"/><path d="M0 89H214Q270 93 320 131V136Q270 98 214 94H0Z" fill="#98a19c"/>
    ${car(186, 75, 0.7, '#d9a441', '#a8782a')}
    ${post(28, 64, 76)}${post(128, 64, 76)}${sg(12, 14, 136, 54, SG, WHITE, [[80, 37, 'こうそくの', 16], [80, 57, 'あんない', 16]])}
    ${box(0, 148, 320, 34, ROAD)}${box(0, 144, 320, 5, '#d8d0bd')}<path d="M8 165h24M54 165h24M100 165h24M146 165h24M192 165h24M238 165h24M284 165h24" stroke="${WHITE}" stroke-width="3"/>
    ${car(60, 160, 0.85, '#5f97c4', '#44769f')}
    ${sg(178, 92, 136, 54, SB, WHITE, [[246, 115, 'ふつうの みちの', 15], [246, 135, 'あんない', 15]])}<path d="M249 146h6v40h-6z" fill="#aab6bc"/><path d="M252.500 146h2.500v40h-2.500z" fill="#7d8b92"/>
    ${box(0, 182, 320, 36, '#d8c8a8')}${box(0, 182, 320, 5, '#efe6d0')}
    ${shadow(126, 213, 15, 3)}${man(126, 213, 1.3, { top: '#c9634e', head: -12, armN: [[0, -13], [8, -17], [14, -22]], happy: true })}${shadow(166, 213, 13, 3)}${man(166, 213, 1.1, { flip: -1, long: true, top: '#5f9f7f', bottom: '#5a4a3c', head: -14, armN: [[0, -13], [7, -18], [11, -25]] })}
    ${band(250, 218, 'どっちの みちを あんない してる？', '#36424a', 15.5)}`);

  // ========== ガードレール ==========
  const GW = ['#fffdf8', '#dfe0da', '#a9b1b3'], GB = ['#8a6248', '#6b4a35', '#4a3223'], GE = ['#d6cbb6', '#b9ad98', '#948872'];
  // なみがたの いた（よこから。たかさ 52）
  const beam = (x, w, y, c = GW, k = 1) => [[0, 5, 1], [5, 8, 0], [13, 5, 1], [18, 11, 2], [29, 5, 1], [34, 8, 0], [42, 5, 1], [47, 5, 2]].map(([a, h, i]) => box(x, n1(y + a * k), w, n1(h * k + 0.3), c[i])).join('');
  const bolt = (x, y) => `<circle cx="${x}" cy="${y + 0.8}" r="3.200" fill="#8f999d"/><circle cx="${x}" cy="${y}" r="2.600" fill="#d5d9d6"/>`;
  const gp = (x, y0, y1, w = 12, c = ['#c4c9c8', '#98a2a5']) => box(x - w / 2, y0, w, y1 - y0, c[0]) + box(n1(x + w * 0.1), y0, n1(w * 0.4), y1 - y0, c[1]);
  const lip = (x, y, k = 1) => at(x, y, 0, k, '<path d="M-5 0H0Q6 5 0 12Q-6 18 -6 26Q-6 34 0 41Q6 47 0 52H-5Q1 47 -4 41Q-10 34 -10 26Q-10 18 -4 12Q1 5 -5 0Z" fill="#5d6c75"/>');
  // うえから みた いた
  const brd = (x1, y1, x2, y2, h, e = '') => `<path d="M${x1} ${y1}L${x2} ${y2}V${y2 + h}L${x1} ${y1 + h}Z" fill="#fffdf8"/><path d="M${x1} ${n1(y1 + h * 0.6)}L${x2} ${n1(y2 + h * 0.6)}V${y2 + h}L${x1} ${y1 + h}Z" fill="#a9b1b3"/>${e}`;
  const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d0533f" stroke-width="2.600"/>`;

  add('rd-gr-rule', '320 238', 'てまえ（くるまがくるがわ）のいたがしゃどうがわ、さきのいたがそのそとがわ（うら）になるようにかさねる', `
    ${bg(238, '#cfe5ec')}${cloud(160, 22, 0.7)}<path d="M0 84Q70 48 160 74T320 62V140H0Z" fill="#a3c4b0"/>${tree(20, 84, 1.1)}${tree(300, 84, 1.2)}<path d="M0 78Q160 66 320 78V140H0Z" fill="#94bb83"/>${box(0, 134, 320, 10, '#b9b493')}${box(0, 142, 320, 96, ROAD)}${box(0, 142, 320, 4, '#5d6970')}${box(0, 154, 320, 4, WHITE)}
    ${gp(50, 60, 138)}${gp(176, 56, 138)}${gp(296, 56, 138)}
    ${beam(140, 180, 62, ['#dfe3e2', '#c3cbcc', '#8b979c'])}<path d="M204 72h10v54h-10z" fill="#2a2924" opacity=".2"/>${beam(0, 206, 72)}${lip(206, 72)}${[[166, 82], [190, 82], [166, 114], [190, 114], [50, 98]].map(b => bolt(...b)).join('')}
    <path d="M140 76V122" stroke="#d0533f" stroke-width="2" stroke-dasharray="4 4"/><path d="M140 62V72" stroke="#d0533f" stroke-width="2"/>
    ${shadow(70, 200, 50, 4)}${car(70, 199, 1.5, '#5f97c4', '#44769f')}${going(132, 182, 186, 182, '#f0b45e', 7)}
    ${tg(66, 40, 'てまえの いた', 84, 82, 13)}${tg(240, 36, 'さきの いたは うら', 262, 78, 13)}${tg(66, 136, 'しゃどうがわ', 100, 116, 13)}${tg(242, 182, 'すすむ むき', null, null, 13)}
    ${box(0, 206, 320, 32, '#4d5a62')}${B(160, 227.5, 'てまえの いたを まえに かさねる', WHITE, 15)}`);

  add('rd-gr-step', '320 232', 'うえからみたガードレール。くるまのすすむむきにあわせて、てまえのいたをしゃどうがわにかさねる。つなぎめのだんさはくるまのすすむむきとぎゃくをむく', `
    ${bg(232, '#a3c295')}<circle cx="20" cy="18" r="22" fill="#6fa97f"/><circle cx="15" cy="13" r="13" fill="#8cc09a"/><circle cx="302" cy="14" r="24" fill="#6fa97f"/><circle cx="297" cy="9" r="14" fill="#8cc09a"/>${box(0, 46, 320, 40, '#cdbf9c')}${box(0, 84, 320, 118, ROAD)}${box(0, 84, 320, 3, '#5d6970')}${box(0, 95, 320, 4, WHITE)}<path d="M-10 172h34M52 172h34M114 172h34M176 172h34M238 172h34M300 172h34" stroke="${WHITE}" stroke-width="4"/>
    ${[32, 116, 200, 284].map(x => box(x - 5, 52, 10, 9, '#7d8b92')).join('')}
    ${[[242, 336], [158, 252], [74, 168], [-10, 84]].map(([a, b]) => `<path d="M${a} 65L${b} 77v11L${a} 76Z" fill="${INK}" opacity=".18"/>` + brd(a, 60, b, 74, 9, `<path d="M${b - 3} 73.500h3v9.500h-3z" fill="#5d6c75"/>`)).join('')}
    ${ring(84, 76, 13)}${ring(168, 76, 13)}${ring(252, 76, 13)}
    ${carT(110, 134, 1.45, '#5f97c4', '#44769f', 90)}${going(158, 134, 226, 134, '#f0b45e', 7)}
    ${tg(160, 30, 'だんさは うしろむき', 168, 63, 13.5)}${tg(272, 134, 'すすむ むき', null, null, 12.5)}
    ${band(232, 202, 'うえから みた ところ（おおげさに かいた）', '#4d5a62', 13)}`);

  add('rd-gr-wrong', '320 232', 'ぎゃくにかさねると、いたのきりくちがむかってくるくるまのほうにでて、ひっかかってしまう', `
    ${bg(232, '#a3c295')}<circle cx="296" cy="8" r="26" fill="#6fa97f"/><circle cx="290" cy="2" r="15" fill="#8cc09a"/>${box(0, 42, 320, 62, '#cdbf9c')}${box(0, 100, 320, 102, ROAD)}${box(0, 100, 320, 4, '#5d6970')}<path d="M-20 192h60M76 192h60M172 192h60M268 192h60" stroke="${WHITE}" stroke-width="6"/>
    ${box(60, 56, 18, 15, '#7d8b92')}${box(186, 52, 18, 14, '#7d8b92')}${box(290, 56, 18, 15, '#7d8b92')}
    ${brd(-10, 84, 216, 56, 15)}<path d="M166 92L330 72V90L166 112Z" fill="${INK}" opacity=".2"/>${brd(166, 82, 330, 62, 17)}<path d="M166 82h6v17h-6z" fill="#d0533f"/>
    ${carT(108, 138, 2.6, '#5f97c4', '#44769f', 82)}<path d="M168 72l5 -9M157 72l-1 -10M147 77l-7 -7" stroke="#f2cf6b" stroke-width="3.500" stroke-linecap="round"/>
    ${ring(168, 90, 20)}${ngm(284, 134, 17)}${going(190, 142, 240, 134, '#f0b45e', 7)}
    ${tg(206, 24, 'きりくちに ひっかかる', 172, 85, 14)}
    ${band(232, 202, 'ぎゃくに かさねた ばあい', '#8f3b30', 15.5)}`);

  {
    // しかくい つつ。おくゆきは みぎ うえ
    const tube = (x1, x2, y, a, b, c, e) => `<path d="M${x1} ${y}H${x2}L${x2 + 16} ${y - 13}H${x1 + 16}Z" fill="${a}"/><path d="M${x1} ${y}H${x2}v34H${x1}Z" fill="${b}"/><path d="M${x1} ${y + 26}H${x2}v8H${x1}Z" fill="${c}"/>${e}`;
    add('rd-gr-boxbeam', '320 236', 'しかくいつつのかたちのぼうごさく（ボックスビーム）も、くるまのすすむむきからきりくち（こぐち）がみえないようにかさねる', `
    ${bg(236, '#cfe5ec')}${cloud(40, 46, 0.7)}<path d="M0 78L60 46L118 74L190 42L260 72L320 50V130H0Z" fill="#a3c4be"/><path d="M0 84Q160 70 320 84V136H0Z" fill="#94bb83"/>${box(0, 130, 320, 12, '#b9b493')}${box(0, 140, 320, 66, ROAD)}${box(0, 140, 320, 4, '#5d6970')}${box(0, 150, 320, 4, WHITE)}
    ${gp(46, 92, 136, 13)}${gp(190, 80, 134, 13)}${gp(296, 80, 134, 13)}
    ${tube(150, 330, 74, '#fffdf8', '#dfe3e2', '#a9b4b7', '')}<path d="M206 88l14 -11v33l-14 13z" fill="${INK}" opacity=".18"/>
    ${tube(-20, 200, 89, '#fffdf8', '#e9e8e0', '#b7bdbc', '<path d="M200 89L216 76V110L200 123Z" fill="#7d8b92"/><path d="M203.500 91.500L212.500 84V108L203.500 115.500Z" fill="#3f4a50"/>')}
    ${bolt(166, 106)}${bolt(184, 106)}
    ${shadow(62, 200, 48, 4)}${car(62, 199, 1.45, '#c9634e', '#9f4536')}${going(118, 184, 160, 184, '#f0b45e', 7)}
    <path d="M78 164L118 142L150 124" stroke="#f2cf6b" stroke-width="2.500" stroke-dasharray="5 4" fill="none"/>
    ${tg(250, 141, 'きりくち（こぐち）', 208, 100, 12)}${tg(238, 180, 'くるまから みえない', null, null, 13)}${tg(160, 24, 'ボックスビーム', 120, 82, 14)}
    ${band(236, 206, 'こぐちが みえない ように かさねる', '#4d5a62', 15)}`);
  }

  {
    const L3 = [0, 107, 214];
    const pipe = (x, w, y, c) => box(x, y, w, 7, c[1]) + box(x, y, w, 2.5, c[0]) + box(x, y + 5, w, 2, c[2]);
    const nm = (i, y, a, b, c = WHITE) => B(L3[i] + 53, y, a, c, 13.5) + T(L3[i] + 53, y + 18, b, 12, c);
    add('rd-gr-family', '320 226', 'なみがたのいたのガードレール、パイプをよこにならべたガードパイプ、ワイヤーロープをはったガードケーブル', `
    ${bg(226, '#cfe5ec')}${cloud(40, 24, 0.6)}${cloud(280, 28, 0.6)}
    <path d="M0 78L34 44L66 70L106 48V150H0Z" fill="#94b59d"/><path d="M0 90Q50 80 106 90V150H0Z" fill="#a9c990"/>${tree(20, 100, 1)}${tree(88, 98, 0.9)}
    ${box(107, 0, 106, 150, '#dbe6dc')}${house(114, 118, 38, 44, '#f0d9b5', '#8f6a52', '#d8bd8d')}${house(168, 118, 40, 50, '#fbf1d9', '#b5503e', '#e2cfa8')}${box(107, 116, 106, 34, '#d8c8a8')}${tree(160, 146, 0.9)}
    ${box(214, 70, 106, 50, '#6fa9c4')}${box(214, 70, 106, 4, '#a9d0de')}<path d="M226 84h20M270 80h24M240 96h26M286 100h20" stroke="#b9dbe6" stroke-width="2.500" stroke-linecap="round"/><path d="M258 78h28l-6 9h-18z" fill="${WHITE}"/><path d="M271 76V54L286 74Z" fill="#c9634e"/>${box(214, 116, 106, 34, '#cdbf9c')}
    ${box(0, 148, 320, 32, ROAD)}${box(0, 146, 320, 5, '#d8d0bd')}${box(0, 160, 320, 3, WHITE)}
    ${gp(22, 90, 148, 9)}${gp(84, 90, 148, 9)}${beam(0, 106, 92, GW, 0.75)}
    ${gp(122, 84, 148, 8)}${gp(198, 84, 148, 8)}${[90, 104, 118].map(y => pipe(107, 106, y, GW)).join('')}
    ${gp(232, 82, 148, 9)}${gp(302, 82, 148, 9)}<path d="M214 89h106M214 100h106M214 111h106M214 122h106" stroke="#5d6970" stroke-width="3"/><path d="M214 88.500h106M214 99.500h106M214 110.500h106M214 121.500h106" stroke="#e6e9e6" stroke-width="1.600" stroke-dasharray="4 2"/>
    ${box(0, 178, 106, 48, '#4f6f58')}${box(107, 178, 106, 48, '#5f4a36')}${box(214, 178, 106, 48, '#2f5b70')}<path d="M105 0h3v226h-3zM212 0h3v226h-3z" fill="${WHITE}"/>
    ${nm(0, 198, 'ガードレール', 'なみがたの いた')}${nm(1, 198, 'ガードパイプ', 'すきまが ある')}${nm(2, 198, 'ガードケーブル', 'ロープ')}`);

    add('rd-gr-colors', '320 250', '2003ねん、くにはしろをひょうじゅんとするのをみなおした。ガードパイプはダークブラウン（こげちゃいろ）、ガードレールはグレーベージュ（うすいはいちゃいろ）をきほんのいろとした', `
    ${bg(250, '#d9d3b8')}${box(107, 0, 213, 250, '#cfe5ec')}
    <path d="M0 104L40 78L106 98V160H0Z" fill="#b3b58f"/>${box(0, 128, 106, 36, '#a8a878')}${tree(84, 126, 0.9, '#8a9a6a')}
    ${box(107, 124, 106, 40, '#dccfb0')}<path d="M112 100L126 84H194L208 100Z" fill="#5a6066"/><path d="M112 100L126 84H132L122 100Z" fill="#7a8087"/>${box(120, 100, 80, 34, '#fbf1d9')}${box(120, 118, 80, 16, '#8a6248')}<path d="M140 100h24v34h-24z" fill="#6b4a35"/><path d="M144 104h16v28h-16z" fill="#f2dfb0"/><path d="M152 104v28M144 118h16" stroke="#6b4a35" stroke-width="1.500"/>
    <path d="M214 100L246 62L276 92L300 70L320 88V164H214Z" fill="#7fa98f"/><path d="M214 118Q270 104 320 118V164H214Z" fill="#9dbf86"/>${tree(232, 130, 1.1)}${tree(300, 128, 1)}
    ${box(0, 162, 320, 32, ROAD)}${box(0, 160, 320, 5, '#d8d0bd')}${box(0, 174, 320, 3, WHITE)}
    ${gp(22, 114, 162, 9)}${gp(84, 114, 162, 9)}${beam(0, 106, 112, GW, 0.7)}
    ${gp(122, 104, 162, 8, [GB[1], GB[2]])}${gp(198, 104, 162, 8, [GB[1], GB[2]])}${[110, 123, 136].map(y => pipe(107, 106, y, GB)).join('')}
    ${gp(236, 114, 162, 9, [GE[1], GE[2]])}${gp(298, 114, 162, 9, [GE[1], GE[2]])}${beam(214, 106, 112, GE, 0.7)}
    ${box(0, 190, 106, 60, '#6b6a50')}${box(107, 190, 106, 60, '#5a3e2b')}${box(214, 190, 106, 60, '#b9ad98')}<path d="M105 48h3v202h-3zM212 48h3v202h-3z" fill="${WHITE}"/>
    ${B(53, 209, 'しろ', WHITE, 15)}${T(53, 226, 'むかしの', 12, WHITE)}${T(53, 241, 'ひょうじゅん', 12, WHITE)}${B(160, 215, 'こげちゃ', WHITE, 15)}${T(160, 235, 'ガードパイプ', 12.5, WHITE)}${B(267, 215, 'はいちゃ', '#3a3126', 15)}${T(267, 235, 'ガードレール', 12.5, '#3a3126')}
    ${yr(160, 26, '2003ねん ちいきの いろへ', 16, '#36506b')}${`<circle cx="106.500" cy="68" r="11" fill="${WHITE}"/>`}${next(103.5, 68, '#d9753f')}`);
  }

  add('rd-gr-white', '320 250', 'くるまようぼうごさくのいろは、しせんゆうどうのためしろがひょうじゅん。しろいガードレールがみちのまがりかたをおしえる', `
    ${bg(250, '#cfe5ec')}${cloud(70, 40, 0.8)}<path d="M0 96L60 50L120 84L190 44L250 76L320 48V110H0Z" fill="#94b59d"/><path d="M0 96Q160 74 320 78V200H0Z" fill="#7fa870"/>${tree(40, 100, 1.4)}${tree(108, 90, 1.1)}${tree(190, 82, 0.9)}${tree(262, 80, 0.8)}
    <path d="M-10 214C50 146 160 108 320 101V214Z" fill="${ROAD}"/><path d="M4 214C60 150 166 113 320 105" stroke="${WHITE}" stroke-width="3" fill="none"/><path d="M252 214C252 172 276 140 320 126" stroke="${WHITE}" stroke-width="5" stroke-dasharray="26 12" fill="none"/>
    <path d="M10 160v32M62 128v24M120 108v18M182 95v13M246 88v10M300 85v9" stroke="#98a2a5" stroke-width="5"/>
    <path d="M0 146C70 104 180 82 320 81V89C180 92 70 122 0 182Z" fill="${WHITE}"/><path d="M0 160C70 113 180 86 320 84.500V86.500C180 89 70 117 0 167Z" fill="#aab4b7"/><path d="M0 178C70 120 180 91 320 88V89.500C180 93 70 124 0 184Z" fill="#c9cec9"/>
    <path d="M110 170Q124 146 156 136" stroke="#f0b45e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M174 130L155 127L161 145Z" fill="#f0b45e"/>
    <path d="M0 0H14L0 60ZM320 0H306L320 60Z" fill="#4a5459"/>${box(0, 0, 320, 10, '#4a5459')}<rect x="136" y="6" width="62" height="20" rx="7" fill="#36424a"/><rect x="140" y="9" width="54" height="13" rx="5" fill="#a9c3cc"/>
    <path d="M0 196Q160 178 320 196V220H0Z" fill="#4a5459"/><path d="M0 196Q160 178 320 196V201Q160 183 0 201Z" fill="#66737a"/><rect x="96" y="199" width="48" height="16" rx="4" fill="#36424a"/>
    <circle cx="236" cy="224" r="38" fill="none" stroke="#262b2e" stroke-width="8"/><path d="M200 214Q236 200 272 214L262 224H210Z" fill="#262b2e"/><circle cx="203" cy="204" r="8" fill="#f3cfae"/><circle cx="269" cy="204" r="8" fill="#f3cfae"/>
    ${band(250, 218, 'しろで まがりかたが わかる', '#36424a', 16)}`);

  add('rd-look-gr', '320 250', 'ほどうから、ガードレールのつなぎめをみて、いたのきりくちがむいているほうこうと、そばのくるまがはしっていくほうこうがおなじか、よそうしてからたしかめる', `
    ${bg(250, '#cfe5ec')}${cloud(30, 24, 0.7)}<path d="M0 74Q90 50 170 66T320 58V120H0Z" fill="#94b59d"/>${tree(24, 76, 1.1)}${tree(296, 72, 1.1)}${house(66, 74, 40, 28, '#fbf1d9', '#b5503e', '#e2cfa8')}${box(0, 74, 320, 44, '#a9c990')}
    ${box(0, 112, 320, 84, ROAD)}${box(0, 110, 320, 5, '#d8d0bd')}${box(0, 121, 320, 3, WHITE)}<path d="M-6 172h30M54 172h30M114 172h30M174 172h30M234 172h30M294 172h30" stroke="${WHITE}" stroke-width="4"/>
    ${gp(40, 62, 112, 9)}${gp(170, 62, 112, 9)}${gp(286, 62, 112, 9)}${beam(150, 170, 62, GW, 0.72)}<path d="M190 66h7v37h-7z" fill="${INK}" opacity=".25"/>${beam(0, 192, 66, GW, 0.72)}${lip(192, 66, 0.72)}${bolt(164, 74)}${bolt(180, 74)}${bolt(164, 97)}${bolt(180, 97)}
    ${going(206, 84, 246, 84, '#d0533f', 6)}${shadow(84, 162, 40, 3)}${car(84, 161, 1.2, '#c9634e', '#9f4536')}${going(136, 148, 190, 148, '#f0b45e', 7)}
    ${box(0, 188, 320, 34, '#d8c8a8')}${box(0, 188, 320, 5, '#efe6d0')}
    ${shadow(224, 217, 15, 3)}${man(224, 217, 1.35, { flip: -1, top: '#5f97c4', head: -8, armN: [[0, -13], [7, -9], [5, -19]] })}${shadow(262, 217, 14, 3)}${man(262, 217, 1.2, { flip: -1, long: true, top: '#e0b040', bottom: '#5a4a3c', head: -8, happy: true })}
    ${tg(196, 34, 'きりくちの むき', 194, 80, 13)}
    ${band(250, 220, 'おなじ むき？ さわらずに みる', '#4f6f58', 16)}`);

  add('rd-look-gr-color', '320 240', 'まちのなかで、しろ・こげちゃ・はいちゃいろのガードレールやガードパイプをさがして、ばしょによっていろがちがうかくらべる', `
    ${bg(240, '#cfe5ec')}${cloud(150, 26, 0.7)}<path d="M176 120L226 62L254 88L286 50L320 84V130H176Z" fill="#7fa98f"/><path d="M286 50L320 84V130H280Q300 90 286 50Z" fill="#6b957d"/>
    ${box(8, 64, 34, 66, '#d9c3a0')}${box(32, 64, 10, 66, '#c0a57c')}${box(48, 78, 40, 52, '#e6d9c2')}${box(76, 78, 12, 52, '#cdb994')}<path d="M13 72h6v7h-6zM23 72h6v7h-6zM13 86h6v7h-6zM23 86h6v7h-6zM13 100h6v7h-6zM23 100h6v7h-6zM54 86h7v8h-7zM66 86h7v8h-7zM54 102h7v8h-7zM66 102h7v8h-7z" fill="#a9d0de"/>
    <path d="M90 130Q150 104 216 130Z" fill="#a9c990"/>${tree(110, 128, 1.2)}${tree(202, 126, 1.1)}<path d="M136 128L142 98H152M178 128L172 98H152" stroke="#c9634e" stroke-width="3.500" fill="none"/><path d="M151 98V118M163 98V118" stroke="#8a949a" stroke-width="1.500"/><path d="M147 118h20v3.500h-20z" fill="#d9a441"/>
    <path d="M210 130Q260 108 320 122V132H210Z" fill="#8fb583"/>${tree(236, 128, 0.9)}${tree(304, 124, 1.1)}
    ${box(0, 128, 320, 34, '#d8c8a8')}
    ${gp(20, 126, 160, 7)}${gp(80, 126, 160, 7)}${beam(6, 88, 124, GW, 0.5)}
    ${gp(124, 122, 160, 6, [GB[1], GB[2]])}${gp(192, 122, 160, 6, [GB[1], GB[2]])}${[126, 136, 146].map(y => box(112, y, 92, 5, GB[1]) + box(112, y, 92, 1.8, GB[0])).join('')}
    ${gp(238, 126, 160, 7, [GE[1], GE[2]])}${gp(300, 126, 160, 7, [GE[1], GE[2]])}${beam(224, 90, 124, GE, 0.5)}
    ${box(0, 160, 320, 46, ROAD)}${box(0, 158, 320, 4, '#efe6d0')}${box(0, 168, 320, 3, WHITE)}
    ${shadow(160, 202, 58, 4)}${car(160, 200, 1.45, '#5f9f7f', '#477f63').replace('<circle', '<circle cx="-5" cy="-24" r="3.200" fill="#f3cfae"/><path d="M-8.400 -24Q-8 -28.200 -4.500 -28T-1.800 -25Z" fill="#5a4334"/><circle cx="7" cy="-24" r="3.200" fill="#f3cfae"/><path d="M3.600 -24Q4 -28.200 7.500 -28T10.200 -25Z" fill="#6b4a35"/><circle')}
    ${tg(48, 48, 'まちなか？', null, null, 13)}${tg(155, 62, 'こうえん？', null, null, 13)}${tg(262, 40, 'やまの みち？', null, null, 13)}
    ${band(240, 206, 'どこに どの いろ？', '#4f6f58', 17)}`);

  // ========== マンホール ==========
  const IR = ['#a9b5ba', '#7f8c92', '#5b666d'];
  // もようの ある まるい ふた（正面）
  const lid = (x, y, r, sy = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1 ${sy})"><circle r="${r}" fill="${IR[2]}"/><circle r="${n1(r * 0.93)}" fill="${IR[1]}"/>${[[0.76, 0.09], [0.52, 0.09], [0.28, 0.08]].map(([k, w]) => `<circle r="${n1(r * k)}" fill="none" stroke="${IR[0]}" stroke-width="${n1(r * w)}" stroke-dasharray="${n1(r * k * 0.262)}"/>`).join('')}<circle r="${n1(r * 0.1)}" fill="${IR[0]}"/><path d="M${n1(-r * 0.75)} ${n1(-r * 0.43)}A${n1(r * 0.865)} ${n1(r * 0.865)} 0 0 1 ${n1(-r * 0.15)} ${n1(-r * 0.85)}" stroke="#d3dbde" stroke-width="${n1(r * 0.05)}" fill="none" stroke-linecap="round"/></g>`;
  // じめんの だんめん。あな (cx, はんぶんの はば a, 地面 y, そこ b)
  const pit = (cx, a, y, b, k = 0.22) => `<path d="M${cx - a} ${y}A${a} ${n1(a * k)} 0 0 1 ${cx + a} ${y}V${b}H${cx - a}Z" fill="#4a4541"/><path d="M${cx + n1(a * 0.35)} ${y - 6}L${cx + a} ${y}V${b}H${cx + n1(a * 0.35)}Z" fill="#3a3633"/><path d="M${cx - a - 8} ${y}h8V${b}h-8zM${cx + a} ${y}h8V${b}h-8z" fill="#b7bdb8"/><path d="M${cx - a - 8} ${y}h11v7h-11zM${cx + a - 3} ${y}h11v7h-11z" fill="${IR[2]}"/>`;
  const soil = (x, w, y, h, seed) => box(x, y, w, h, SOIL) + box(x, y, w, 9, '#59646b') + box(x, y + 9, w, 7, '#b7b6ab') + dots(x + 2, y + 22, w - 4, h - 26, Math.round(w / 12), seed, '#8d6646', 5);
  const cone = (x, y, s) => at(x, y, 0, s, '<path d="M-10 -2L-2.500 -26H2.500L10 -2Z" fill="#e07b3c"/><path d="M-5.500 -16H5.500L7.500 -9.500H-7.500Z" fill="#fffdf8"/><path d="M-13 -3h26v4h-26z" fill="#b85a26"/>');
  // ヘルメットの ひと（よこむき）
  const wk = (x, y, s, o = {}) => man(x, y, s, { top: '#e0a23c', bottom: '#4f5d6e', ...o }).replace(/<\/g>(<path[^>]*\/><circle[^>]*\/><\/g>)(.*)$/, '<path d="M-10 -4Q-9.500 -13 0 -13T9.500 -5L12.500 -3.500Z" fill="#f2cf6b"/><path d="M-10 -4L-9 -8H10L12.500 -3.500Z" fill="#d9ae3e"/></g>$1$2');

  add('mh-fall', '320 240', 'マンホールの ふたが まるいのは、ふたが あなの なかに おちない ため', `
    ${bg(240, '#cfe5ec')}${cloud(40, 28, 0.8)}${town(84, '#bcd2d8', [[30, 40], [58, 24], [230, 0], [258, 34], [288, 50], [320, 30]])}<path d="M0 82H320V96H0Z" fill="#d8c8a8"/>${box(0, 94, 320, 40, '#747f86')}${box(0, 94, 320, 4, '#efe6d0')}${cone(34, 122, 1)}${cone(288, 122, 1)}
    ${soil(0, 320, 130, 76, 11)}${pit(160, 64, 130, 206)}
    ${lid(160, 100, 71)}<path d="M160 29A71 71 0 0 1 160 171A67 71 0 0 0 160 29Z" fill="${INK}" opacity=".12"/>
    <path d="M88 130h14v8h-14zM218 130h14v8h-14z" fill="#3a4349"/><path d="M82 120l-9 -5M84 111l-7 -8M238 120l9 -5M236 111l7 -8" stroke="#f0b45e" stroke-width="3.500" stroke-linecap="round"/>
    ${ok(266, 40, 16)}${tg(44, 170, 'ひっかかる', 95, 134, 13)}${tg(270, 176, 'あな', 216, 180, 13)}
    ${band(240, 206, 'たてても、まるい ふたは おちない', '#4d5a62', 15)}`);

  add('mh-circle-width', '320 226', 'まるは、どの むきで はかっても はばが おなじ。だから どう かたむけても、あなの くちより ほそい むきが できない', `
    ${bg(226, '#7b868d')}${dots(4, 40, 312, 150, 40, 5, '#8f9aa0', 3)}${box(0, 0, 320, 36, '#36424a')}${B(160, 23.5, 'どの むきでも はばは おなじ', WHITE, 16)}
    ${[[57, -45], [160, 0], [263, 45]].map(([x, r], i) => `<ellipse cx="${x + 3}" cy="122" rx="47" ry="46" fill="${INK}" opacity=".22"/>${lid(x, 114, 45)}${at(x, 114, r, 1, `<path d="M-45 -14V14M45 -14V14" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round"/><rect x="-45" y="-7" width="90" height="14" fill="#f2cf6b"/><path d="M-45 3H45V7H-45Z" fill="#d9ae3e"/><path d="${[-36, -27, -18, -9, 0, 9, 18, 27, 36].map((k, j) => `M${k} -7v${j % 2 ? 7 : 4.5}`).join('')}" stroke="#6b4a33" stroke-width="1.500"/>`)}`).join('')}
    
    ${band(226, 192, 'あなを とおりぬける むきが ない', '#4f6f58', 15.5)}`);

  add('mh-square-fall', '320 246', 'しかくの ふたは、かどから かどまで（たいかくせん）の ほうが いっぺんより ながい。ななめに たてると、あなに ストンと おちる', `
    ${bg(246, '#7b868d')}${dots(4, 4, 142, 200, 16, 5, '#8f9aa0', 3)}
    <rect x="33" y="35" width="88" height="88" rx="3" fill="${INK}" opacity=".25"/><rect x="28" y="28" width="88" height="88" rx="2" fill="${IR[2]}"/><rect x="31" y="31" width="82" height="82" fill="${IR[1]}"/><path d="${[42, 57, 72, 87, 102].map(k => `M38 ${k}H106`).join('')}" stroke="${IR[0]}" stroke-width="5" stroke-dasharray="8 7"/>
    <path d="M30 114L114 30" stroke="#d0533f" stroke-width="5"/><path d="M30 104V114H40M104 30H114V40" stroke="#d0533f" stroke-width="4" fill="none"/><path d="M28 128H116M28 122v12M116 122v12" stroke="#f2cf6b" stroke-width="4"/>
    ${tg(72, 14, 'かどから かど', 98, 46, 12.5, '#a5402e')}${tg(72, 150, 'いっぺん', 72, 128, 12.5)}
    <rect x="8" y="168" width="130" height="32" rx="8" fill="#a5402e"/>${B(73, 189, 'やく 1.4ばい ながい', WHITE, 12.5)}
    <g transform="translate(148 0)">${box(0, 0, 172, 214, '#cfe5ec')}${cloud(34, 28, 0.6)}<path d="M0 74H172V88H0Z" fill="#a9c990"/>${tree(18, 82, 0.8)}${box(0, 84, 172, 40, '#747f86')}${soil(0, 172, 120, 94, 7)}
    <path d="M32 120L86 102L140 120V214H32Z" fill="#4a4541"/><path d="M86 102L140 120V214H86Z" fill="#3a3633"/><path d="M24 120h8v94h-8zM140 120h8v94h-8z" fill="#b7bdb8"/><path d="M24 120h11v7h-11zM137 120h11v7h-11z" fill="${IR[2]}"/>
    ${box(46, 112, 80, 80, IR[2])}${box(49, 115, 74, 74, IR[1])}<path d="${[126, 139, 152, 165, 178].map(k => `M56 ${k}H116`).join('')}" stroke="${IR[0]}" stroke-width="4.500" stroke-dasharray="7 6"/>
    <path d="M54 76V96M118 76V96M66 82V98M106 82V98" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${arrow(86, 101, 180, 34, '#e07b3c', 11)}</g>
    ${tg(204, 40, 'ストン', null, null, 15)}${ngm(292, 40, 16)}<path d="M146.500 0h3v214h-3z" fill="${WHITE}"/>
    ${band(246, 212, 'しかくは ななめで おちる', '#8f3b30', 16)}`);

  add('mh-handhole', '320 246', 'しかくい ふたも ある。でんわなどの つうしんの せつびで、ひとが なかに はいらない「ハンドホール」など', `
    ${bg(246, '#cfe5ec')}${house(8, 74, 46, 34, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(140, 76, 1)}${house(262, 74, 48, 36, '#f0d9b5', '#4f7fa8', '#d8bd8d')}${box(0, 72, 320, 14, '#a9c990')}${box(0, 82, 320, 28, '#747f86')}${box(162, 82, 158, 28, '#d8c8a8')}${soil(0, 320, 106, 96, 23)}
    ${pit(66, 38, 106, 200)}<path d="M80 112V200M96 112V200M80 124H96M80 138H96M80 152H96M80 166H96M80 180H96" stroke="#c9d2d5" stroke-width="3"/>${wk(70, 176, 1.15, { armN: [[0, -13], [8, -12], [13, -17]], legN: [[1, 0], [8, 5], [7, 14]], legF: [[-1, 0], [5, 8], [6, 18]] })}
    ${lid(130, 92, 23, 0.36)}${cone(16, 100, 0.8)}
    <path d="M206 106L216 98H266L256 106Z" fill="#3a3633"/>${box(206, 106, 50, 40, '#4a4541')}<path d="M200 106h6v40h50v-40h6v46h-62z" fill="#b7bdb8"/><path d="M200 124H162M262 124H320M200 134H162M262 134H320" stroke="#8b979c" stroke-width="7"/><path d="M206 124Q231 140 256 124M206 134Q231 118 256 134" stroke="#e0b040" stroke-width="3" fill="none"/><path d="M206 127Q231 146 256 130" stroke="#5f97c4" stroke-width="3" fill="none"/>
    <path d="M268 97L276 89H316L309 97Z" fill="${IR[1]}"/><path d="M268 97H309V100H268Z" fill="${IR[2]}"/><path d="M279 94.500h26M283 91.500h26" stroke="${IR[0]}" stroke-width="1.500" stroke-dasharray="4 3"/>
    ${wk(188, 105, 1.15, { rot: 24, head: 12, armN: [[0, -13], [12, -2], [19, 11]], legN: [[1, 0], [10, 0], [1, 9]], legF: [[-1, 0], [7, 4], [-3, 9]] })}
    ${tg(99, 20, 'マンホール', null, null, 13.5)}${tg(203, 20, 'ハンドホール', null, null, 13.5)}${tg(276, 176, 'つうしん', 246, 131, 12.5)}
    ${cap2(246, 200, 'ひとが はいる あな', 'ひとは はいらない', '#4d5a62', '#6b4a33', 14.5)}<path d="M158.500 200h3v46h-3z" fill="${WHITE}"/>`);

  add('mh-iron', '320 236', 'ふたは つよくて ながもちする ちゅうてつ。とかした てつを かたに ながして かためて つくる', `
    ${bg(236, '#6b5a50')}<path d="M0 0H320V150H0Z" fill="#7a675a"/><path d="M0 30H320M0 62H320M0 94H320M40 0V30M120 0V30M200 0V30M280 0V30M80 30V62M160 30V62M240 30V62M40 62V94M120 62V94M200 62V94M280 62V94" stroke="#6b5a4e" stroke-width="2"/>${box(0, 150, 320, 56, '#b39a7c')}${box(0, 150, 320, 5, '#8f7860')}
    <circle cx="100" cy="100" r="86" fill="#f0a24a" opacity=".16"/><circle cx="110" cy="110" r="54" fill="#f0a24a" opacity=".2"/>
    <path d="M12 26H150" stroke="#4a4f52" stroke-width="7"/><path d="M64 26V44" stroke="#8d9ca4" stroke-width="4"/>${at(66, 74, 24, 1, '<path d="M-34 0Q-36 -36 0 -36T34 0" stroke="#8d9ca4" stroke-width="4.500" fill="none"/><path d="M-32 -20H30L42 -24L36 -10L26 26Q24 32 16 32H-18Q-26 32 -28 26Z" fill="#5d6c75"/><path d="M12 -20H30L42 -24L36 -10L26 26Q24 32 16 32H4Q14 6 12 -20Z" fill="#465158"/><ellipse cx="0" cy="-20" rx="32" ry="6" fill="#f0852f"/><ellipse cx="-2" cy="-21" rx="23" ry="3.500" fill="#fbd36b"/>')}
    <path d="M112 68Q132 78 134 104V152H124V108Q122 86 108 78Z" fill="#f0852f"/><path d="M114 72Q128 82 129.500 106V152H126.500V108Q124 86 110 76Z" fill="#fbd36b"/>
    ${shadow(134, 192, 66, 5)}<path d="M72 150L88 138H184L198 150Z" fill="#d9b27c"/>${box(72, 150, 126, 38, '#b5845a')}${box(168, 150, 30, 38, '#97693f')}<path d="M72 166H198" stroke="#97693f" stroke-width="2"/><ellipse cx="135" cy="145" rx="46" ry="5.500" fill="#d9622b"/><ellipse cx="133" cy="145" rx="36" ry="3.500" fill="#fbb84c"/>
    ${going(204, 146, 228, 146, '#f0b45e', 7)}${shadow(272, 180, 42, 5)}${lid(270, 138, 40)}<path d="M270 98A40 40 0 0 1 270 178A37 40 0 0 0 270 98Z" fill="${INK}" opacity=".18"/>
    ${tg(214, 52, 'とかした てつ', 128, 92, 13)}${tg(40, 190, 'かた', 88, 176, 13)}
    ${tg(253, 84, 'ちゅうてつの ふた', null, null, 12)}
    ${band(236, 204, 'てつを かたに ながして かためる', '#4a3a30', 15.5)}`);

  add('mh-roll', '320 230', 'まるい ふたは たてて ころがして はこべる、むきを きに せず はめられる とも いわれる。しりょうで たしかめられたのは「おちない」まで', `
    ${bg(230, '#cfe5ec')}${cloud(40, 62, 0.8)}${town(118, '#bcd2d8', [[36, 30], [70, 54], [120, 36], [190, 22], [240, 44], [284, 60], [320, 34]])}${box(0, 114, 320, 22, '#d8c8a8')}${box(0, 134, 320, 66, '#747f86')}${box(0, 134, 320, 5, '#efe6d0')}${dots(6, 146, 308, 50, 18, 8, '#8f9aa0', 3)}${tree(18, 122, 1)}${cone(300, 160, 1.1)}
    <ellipse cx="252" cy="178" rx="42" ry="12" fill="${IR[2]}"/><ellipse cx="252" cy="178" rx="37" ry="10" fill="#3a3633"/>
    ${shadow(146, 184, 40, 4)}<circle cx="152" cy="143" r="40" fill="#465158"/>${lid(146, 143, 40, 1, 18)}
    ${shadow(78, 187, 18, 3)}${wk(76, 187, 1.7, { rot: 10, armN: [[0, -13], [10, -13], [20, -16]], armF: [[1, -13], [10, -9], [19, -8]], ...WALK })}
    <path d="M150 88Q184 84 202 106" stroke="#e07b3c" stroke-width="6.500" fill="none" stroke-linecap="round"/><path d="M210 118L194 111L208 100Z" fill="#e07b3c"/>
    ${tg(160, 22, 'すうじゅっキロの てつの ふた', null, null, 14)}${tg(206, 64, 'ころがせる？', null, null, 14)}
    ${band(230, 198, 'ころがせる とも いわれる', '#4d5a62', 16)}`);

  {
    // ふたと うけわくの だんめん。t で かたむく
    const cut = (cx, t) => `${box(cx - 80, 128, 160, 12, '#59646b')}${box(cx - 80, 138, 160, 66, SOIL)}${dots(cx - 78, 164, 30, 38, 5, 9, '#8d6646', 5)}${dots(cx + 50, 164, 28, 38, 5, 4, '#8d6646', 5)}${box(cx - 42, 128, 84, 76, '#3a3633')}<path d="M${cx - 54} 128h${t ? 8 : 12}l3 15h9v61h-${t ? 20 : 24}zM${cx + 54} 128h-${t ? 8 : 12}l-3 15h-9v61h${t ? 20 : 24}z" fill="#a9b5ba"/>${at(cx, 128, t, 1, `<path d="M${t ? -41 : -41.5} 0H${t ? 41 : 41.5}L38 14H-38Z" fill="${IR[2]}"/><path d="M-41 0H41V4H-41Z" fill="${IR[0]}"/><path d="M-26 14h52v5h-52z" fill="#465158"/>`)}`;
    const tyre = (cx, y) => `<circle cx="${cx}" cy="${y}" r="31" fill="#2f3336"/><circle cx="${cx}" cy="${y}" r="27" fill="none" stroke="#4a4f52" stroke-width="2.500"/><circle cx="${cx}" cy="${y}" r="17" fill="#c4c9c8"/><circle cx="${cx}" cy="${y}" r="13" fill="#98a2a5"/><circle cx="${cx}" cy="${y}" r="4.500" fill="#e6e9e6"/>`;
    add('mh-rattle', '320 240', 'くるまが とおるたびに ふたが ガタガタ うごくと おとが でる。ふたと うけわくを ぴったり あわせて おさえる', `
    ${bg(240, '#e9d9c0')}${box(160, 0, 160, 240, '#cfe5ec')}
    ${cut(80, 7)}${cut(240, 0)}
    <path d="M22 0H138V56Q126 58 122 74H38Q34 58 22 56Z" fill="#c9634e"/><path d="M22 34H138V56Q126 58 122 74H38Q34 58 22 56Z" fill="#9f4536"/>${tyre(80, 92)}<path d="M182 0H298V60Q286 62 282 78H198Q194 62 182 60Z" fill="#c9634e"/><path d="M182 34H298V60Q286 62 282 78H198Q194 62 182 60Z" fill="#9f4536"/>${tyre(240, 96.500)}
    <path d="M28 112l-9 -7M24 121l-11 -2M132 112l9 -7M136 121l11 -2" stroke="#d0533f" stroke-width="4" stroke-linecap="round"/>${ngm(142, 88, 11)}${ok(302, 100, 11)}
    ${tg(80, 20, 'くるまの タイヤ', 80, 68, 13)}${tg(240, 156, 'ふた', 240, 136, 12.5)}${tg(254, 186, 'うけわく', 204, 170, 12.5)}${tg(80, 176, 'ガタガタ？', null, null, 14)}
    ${cap2(240, 204, 'すきまで おとが でる', 'ぴったり あわせる', '#8f3b30', '#3d5f4c', 14)}${vbar(240)}`);
  }

  add('mh-pattern', '320 246', 'ふたの ひょうめんの もようは すべりどめ。それでも あめの ひの ふたは すべりやすい', `
    ${bg(246, '#aebfc8')}${cloud(44, 24, 1.1, '#94a7b1')}${cloud(150, 18, 0.9, '#94a7b1')}${town(76, '#9db0ba', [[34, 20], [70, 34], [120, 14], [190, 30], [250, 22], [320, 36]])}${box(0, 74, 320, 16, '#b9ad94')}${box(0, 88, 320, 124, '#626d74')}${box(0, 88, 320, 4, '#d8cfba')}<ellipse cx="280" cy="192" rx="46" ry="9" fill="#8fa9b6"/><ellipse cx="20" cy="112" rx="34" ry="6" fill="#8fa9b6"/>
    <ellipse cx="122" cy="156" rx="104" ry="47" fill="#465158"/>${lid(122, 151, 100, 0.44)}<path d="M52 144Q66 122 104 116M150 184Q188 178 202 158" stroke="#e6f0f4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="148" cy="138" rx="22" ry="5" fill="#cfe3ea" opacity=".65"/><ellipse cx="84" cy="168" rx="18" ry="4.500" fill="#cfe3ea" opacity=".65"/>
    ${shadow(266, 178, 18, 3)}${man(266, 178, 1.4, { flip: -1, top: '#e0b040', bottom: '#4f6f8c', head: 14, armN: [[0, -13], [7, -9], [13, -16]], legN: [[1, 0], [4, 8], [4, 17]], legF: [[-1, 0], [-3, 9], [-3, 17]] })}<path d="M247.500 138V72" stroke="#6b4a33" stroke-width="3"/><path d="M212 82Q218 46 256 46T300 82Q289 76 278 82Q267 76 256 82Q245 76 234 82Q223 76 212 82Z" fill="#c9634e"/><path d="M256 46Q296 48 300 82Q289 76 278 82Q276 58 256 46Z" fill="#9f4536"/>
    <path d="${[[20, 50], [60, 64], [104, 44], [140, 72], [186, 56], [196, 96], [36, 90], [90, 96], [310, 60], [304, 110], [206, 118], [14, 180], [232, 206], [156, 98]].map(([x, y]) => `M${x} ${y}l-3 12`).join('')}" stroke="#e6f0f4" stroke-width="2.200" stroke-linecap="round"/><path d="M72 134q4 -6 0 -9M176 154q5 -5 1 -9M116 176q5 -5 1 -9" stroke="#e6f0f4" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tg(102, 104, 'でこぼこの もようは すべりどめ', 70, 145, 12)}
    ${band(246, 210, 'あめの ひは すべりやすい', '#36506b', 16.5)}`);

  add('mh-pipe', '320 256', 'ふたの したの げすいかんも まるい。でも わけは ちがって、そとからの ちからに つよく、みずを ながしやすい から', `
    ${bg(256, '#cfe5ec')}${cloud(40, 20, 0.6)}${house(240, 44, 46, 26, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(300, 46, 0.8)}${tree(22, 46, 0.8)}${box(0, 40, 320, 18, '#747f86')}${soil(0, 320, 54, 170, 31)}
    <path d="M136 54V130H184V54Z" fill="#4a4541"/><path d="M166 54V130H184V54Z" fill="#3a3633"/><path d="M128 54h8v84h-8zM184 54h8v84h-8z" fill="#b7bdb8"/><path d="M146 66h14M146 78h14M146 90h14M146 102h14" stroke="#c9d2d5" stroke-width="3" stroke-linecap="round"/><ellipse cx="160" cy="51" rx="32" ry="6" fill="${IR[2]}"/><ellipse cx="160" cy="49.500" rx="30" ry="5" fill="${IR[1]}"/><ellipse cx="160" cy="49.500" rx="19" ry="2.800" fill="none" stroke="${IR[0]}" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="160" cy="160" r="50" fill="#b7bdb8"/><path d="M160 110A50 50 0 0 1 160 210A44 50 0 0 0 160 110Z" fill="#98a19c"/><circle cx="160" cy="160" r="40" fill="#5f5850"/><path d="M160 120A40 40 0 0 1 200 160H176Q176 134 160 120Z" fill="#4a4541"/><path d="M122.500 174Q141 169 160 174T197.500 174A40 40 0 0 1 122.500 174Z" fill="#6fa9c4"/><path d="M122.500 174Q141 169 160 174T197.500 174" stroke="#cfe3ea" stroke-width="2.500" fill="none"/><path d="M144 186h20M156 193h16" stroke="#a9d0de" stroke-width="2.500" stroke-linecap="round"/>
    ${going(56, 160, 106, 160, '#f0b45e', 9)}${going(264, 160, 214, 160, '#f0b45e', 9)}${going(74, 100, 116, 128, '#f0b45e', 7)}${going(246, 100, 204, 128, '#f0b45e', 7)}
    ${tg(80, 24, 'ふた', 138, 49, 13)}${tg(34, 160, 'ちから', null, null, 13)}${tg(286, 160, 'ちから', null, null, 13)}${tg(262, 206, 'げすいかん', 202, 184, 13)}${tg(56, 206, 'みず', 140, 184, 13)}
    ${band(256, 224, 'ちからに つよく、みずが ながれやすい', '#5f4030', 14.5)}`);

  {
    // あなの あいた かみを たてて、おなじ かたちを さしこむ
    const sheet = (x, c, d, hole) => `<path d="M${x} 48h124v116h-124z" fill="${INK}" opacity=".15" transform="translate(5 5)"/><path fill-rule="evenodd" d="M${x} 46h124v118h-124z${hole}" fill="${c}"/><path d="M${x} 158h124v6h-124z" fill="${d}"/>`;
    const hand = (x, y, r, c, f = 1) => at(x, y, r, 0.8, `<g transform="scale(${f} 1)"><path d="M10 -9H62V9H10Z" fill="${c}"/><path d="M-6 -8Q-2 -12 12 -9V9Q2 11 -4 7Q-10 4 -9 0Q-12 -5 -6 -8Z" fill="#f3cfae"/><path d="M-8 -1Q-2 2 4 0" stroke="#dba982" stroke-width="2" fill="none" stroke-linecap="round"/></g>`);
    add('mh-look', '320 250', 'かみで まると しかくを きりぬいて、おなじ かたちの あなを とおるか ななめに して ためす。みちの ふたは あけない', `
    ${bg(250, '#e9d9c0')}${box(0, 150, 320, 66, '#c9985c')}${box(0, 150, 320, 5, '#dcb27a')}<path d="M0 180H320M0 202H320" stroke="#b5845a" stroke-width="1.500"/>
    ${sheet(20, '#8fc0dc', '#6fa3c2', 'M46 102a36 36 0 1 0 72 0a36 36 0 1 0 -72 0z')}<circle cx="82" cy="102" r="36" fill="#d8c5a5"/><path d="M46 102a36 36 0 0 1 72 0a36 32 0 0 0 -72 0z" fill="${INK}" opacity=".16"/>
    ${at(82, 102, 24, 1, '<ellipse rx="19" ry="40" fill="#e07b3c"/><path d="M0 -40A19 40 0 0 1 0 40A14 40 0 0 0 0 -40Z" fill="#b85a26"/>')}
    ${sheet(176, '#a9c990', '#8aad72', 'M208 72h60v60h-60z')}<path d="M208 72h60v60h-60z" fill="#d8c5a5"/><path d="M208 72h60v7h-53v53h-7z" fill="${INK}" opacity=".16"/>
    <path d="M216 124L260 80L272 100L228 144Z" fill="#e07b3c"/><path d="M216 124L260 80L264 86.500L220 130.500Z" fill="#b85a26"/>
    ${hand(92, 146, 62, '#5f97c4')}${hand(256, 134, 52, '#5f97c4')}
    ${ok(134, 58, 12)}${ngm(290, 58, 12)}
    ${tg(160, 22, 'かみで ためす', null, null, 14)}
    ${T(160, 208, 'みちの ふたは あけない', 13, '#4a3120', 'middle', 700)}
    ${cap2(250, 216, 'まる：とおらない', 'しかく：ななめで とおる', '#3d5f4c', '#8f3b30', 13)}<path d="M158.500 216h3v34h-3z" fill="${WHITE}"/>`);
  }

  // ========== てんじブロック ==========
  // せんの ブロック（(x, y) が ひだり うえ、いっぺん w、たての すじ）
  const bar = (x, y, w) => `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${w - 2}" rx="2" fill="#eebb3c"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k + 2)} ${n1(y + w * 0.14)}V${n1(y + w * 0.86)}`).join('')}" stroke="#c18f22" stroke-width="${n1(w * 0.11)}" stroke-linecap="round"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k)} ${n1(y + w * 0.14)}V${n1(y + w * 0.85)}`).join('')}" stroke="#ffdc7e" stroke-width="${n1(w * 0.1)}" stroke-linecap="round"/>`;
  {
    // よこに のびる せんの ブロック（ななめ うえから）
    const X = (u, v) => n1(u + (164 - v) * 0.5), US = [-40, 12, 64, 116, 168, 220, 272, 324], VS = [169, 176, 183, 190], strip = `<path d="${US.map(u => `M${X(u, 164)} 164h50l-15 30h-50z`).join('')}" fill="#eebb3c"/>` + [[1.5, '#c18f22', 4], [-0.5, '#ffdc7e', 3.5]].map(([d, c, w]) => `<path d="${VS.map(v => US.map(u => `M${X(u + 7, v)} ${v + d}h36`).join('')).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
    add('tb-who', '320 246', 'てんじブロックは、めの みえない ひとや みえにくい ひとが、あんぜんに あるく ための みちしるべ', `
    ${bg(246, '#dcebee')}${cloud(150, 28, 0.6)}${box(0, 40, 104, 100, '#e6cfa6')}<path d="M0 40H110V52H0Z" fill="#b5503e"/><path d="M0 58h104v14H0z" fill="#fffdf8"/><path d="M0 58h17v14H0zM34 58h17v14H34zM68 58h17v14H68z" fill="#5f9f7f"/>${box(10, 80, 50, 44, '#a9d0de')}${box(70, 80, 26, 60, '#8a5f42')}${box(226, 62, 94, 78, '#d3dbd8')}${[236, 262, 288].map(x => box(x, 72, 18, 22, '#a9d0de') + box(x, 106, 18, 22, '#a9d0de')).join('')}${tree(206, 142, 1.5)}
    ${box(0, 136, 320, 76, '#ddd0b6')}${box(0, 136, 320, 4, '#c4b594')}<path d="M0 154H320M52 140L14 212M132 140L94 212M212 140L174 212M292 140L254 212" stroke="#c9b998" stroke-width="1.500"/>
    ${strip}
    ${shadow(142, 182, 24, 3.5)}${man(142, 181, 2.05, { top: '#5f97c4', bottom: '#4a5a70', armF: [[1, -13], [-4, -7], [-7, -2]], armN: [[0, -13], [5, -8], [13, -7]], ...WALK })}<path d="M165.500 124L215 176" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round"/><path d="M206 166.500L215 176" stroke="#d0533f" stroke-width="4.500" stroke-linecap="round"/><path d="M163 121.500L171 130" stroke="#3a4043" stroke-width="5.500" stroke-linecap="round"/><circle cx="168" cy="127" r="4.600" fill="#f3cfae"/><path d="M154 90.500h6l-1 5h-5z" fill="#3a4043"/><path d="M146 91h9" stroke="#3a4043" stroke-width="1.500"/>
    ${going(226, 152, 274, 152, '#4f9a74', 8)}
    ${tg(254, 116, 'しろい つえ', 192, 151, 13)}${tg(66, 122, 'あしの うら', 129, 182, 13)}
    ${band(246, 212, 'でこぼこを かんじて あるく', '#36506b', 16)}`);
  }

  add('tb-line', '320 256', 'せんの ブロックは「この むきに すすむ」。せんの むきが すすむ むき', `
    ${bg(256, '#ddd0b6')}<path d="M0 62H320M0 142H320M20 0V256M242 0V256M302 0V256" stroke="#c9b998" stroke-width="1.800"/>
    <path d="M64 0h84v256h-84z" fill="#c99a2a"/>${[-60, 21, 102, 183].map(y => bar(65, y, 81)).join('')}
    ${at(106, 184, 0, 1, `<ellipse cx="2" cy="10" rx="34" ry="32" fill="${INK}" opacity=".22"/>${[[-1, -17, 6], [1, 17, -12]].map(([f, x, y]) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-8 36Q-13 24 -11 6Q-10 -20 0 -22Q12 -20 13 2Q13 24 9 36Q1 41 -8 36Z" fill="#4f6f8c"/><path d="M-8 -6Q0 -18 9 -6Q2 -12 -8 -6Z" fill="#7f9db6"/><path d="M-6 2H8M-6 9H8" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/><path d="M-9 20Q0 12 10 20L9 36Q1 41 -8 36Z" fill="#3c5670"/></g>`).join('')}`)}
    <path d="M182 200L140 108" stroke="${INK}" stroke-width="5" opacity=".2"/><path d="M179 196L136 102" stroke="${WHITE}" stroke-width="5.500" stroke-linecap="round"/><path d="M142 115L136 102" stroke="#d0533f" stroke-width="5.500" stroke-linecap="round"/><path d="M188 216L178 194" stroke="#3a4043" stroke-width="7.500" stroke-linecap="round"/>
    ${arrow(106, 34, 0, 72, '#2f8f6b', 15)}
    ${arrow(236, 26, 0, 62, '#2f8f6b', 15)}<rect x="178" y="112" width="130" height="62" rx="12" fill="${WHITE}"/>${B(243, 138, 'この むきに', INK, 18)}${B(243, 162, 'すすむ', '#2f7f5b', 19)}
    ${tg(36, 84, 'せん', 79, 60, 13.5)}${box(0, 222, 320, 34, '#8a6420')}${B(160, 244.5, 'せんの むきが すすむ むき', WHITE, 16)}`);
})();
