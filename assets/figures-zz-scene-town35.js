// 場面の図：まちのなか その35（トンネルの ひじょうの どうぐの つづき・エスカレーターの しくみ・てすりの しくみ）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const sec = (vx, vy, k, c = 0) => hs(n1(vx + c * k), n1(vy + 1.5 * k), n1(5 * k), n1(1.8 * k));
  const tube = (vx, vy, K, C, R, c = 0) => K.map((k, i) => `<path d="${sec(vx, vy, k, c)}" fill="${C[i]}"/>`).join('') + K.map((k, i) => { const q = K[i + 1]; return q ? `<path d="M${n1(vx + (c - 5) * k)} ${n1(vy + 1.5 * k)}H${n1(vx + (c + 5) * k)}L${n1(vx + (c + 5) * q)} ${n1(vy + 1.5 * q)}H${n1(vx + (c - 5) * q)}Z" fill="${R[i]}"/>` : ''; }).join('');
  const edge = (vx, vy, a, b, c = 0, col = WHITE) => `<path d="${[-3.6, 3.6].map(e => `M${n1(vx + (c + e - 0.1) * a)} ${n1(vy + 1.5 * a)}L${n1(vx + (c + e) * b)} ${n1(vy + 1.5 * b)}L${n1(vx + (c + e + 0.1) * a)} ${n1(vy + 1.5 * a)}Z`).join('')}" fill="${col}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const gate = (cx, base, w, h, r, leg) => mt(`M${cx - w / 2 - 8} ${base}L${cx - w / 2} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}Z`, '#c3c9c8') + mt(`M${cx + w / 2 - 10} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}H${cx + w / 2 - 6}Z`, '#aab2b2') + mt(`M${cx - w / 2 - 4} ${base - h - 5}H${cx + w / 2 + 4}V${base - h + 4}H${cx - w / 2 - 4}Z`, '#e3e6e3') + mt(hs(cx, base, r + 6, leg), '#e3e6e3') + deep(cx, base, r, leg);
  const unit = (x, y, s = 1, glow = 1) => at(x, y, 0, s, `${glow ? '<circle cy="-68" r="19" fill="#e2604c" opacity=".28"/>' : ''}<path d="M-9 -60V-68A9 9 0 0 1 9 -68V-60Z" fill="#e2604c"/><path d="M-5 -68A5 5 0 0 1 0 -73" stroke="#ffd9cf" stroke-width="2.500" fill="none" stroke-linecap="round"/><rect x="-12" y="-60" width="24" height="4" fill="#b7bdbf"/><rect x="-17" y="-56" width="34" height="56" rx="2" fill="#a84c39"/><rect x="-17" y="-56" width="31" height="53" rx="2" fill="#c9634e"/><circle cx="-1.500" cy="-42" r="8" fill="${WHITE}"/><circle cx="-1.500" cy="-42" r="5" fill="#d9503f"/><path d="M-13 -29H10V-6H-13Z" fill="#e9ded0"/><path d="M-5 -21q0 -3 4 -3t4 3v12h-8z" fill="#c9403a"/><path d="M-1 -24v-3h5M-5 -22q-4 3 -3 9" stroke="${INK}" stroke-width="1.500" fill="none"/>`);
  const phone = (x, y, s = 1) => at(x, y, 0, s, `<rect x="-22" y="-74" width="44" height="74" rx="3" fill="#2e7a5c"/><rect x="-22" y="-74" width="40" height="71" rx="3" fill="#3f9a75"/><rect x="-17" y="-68" width="30" height="34" rx="2" fill="${WHITE}"/><path d="M-12 -57Q-2 -66 8 -57V-52H3V-56Q-2 -59 -7 -56V-52H-12Z" fill="#2e7a5c"/><path d="M-8 -50H4L7 -39H-11Z" fill="#2e7a5c"/><circle cx="-2" cy="-44.500" r="3" fill="${WHITE}"/><path d="M12 -24v10" stroke="#dfe6e8" stroke-width="3" stroke-linecap="round"/>`);
  const label = (x, y, s, z, c = INK, a = 'start') => T(x, y, s, z, c, a, 700);
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const NAVY = '#36506b', GOLD = '#fbe08a', RC = '#c9634e', RD = '#a84c39', BC = '#6a98bd', BD = '#4f7fa8', YC = '#e0b040', YD = '#b98d2c', RED = '#d9503f', GRN = '#2f8f5b', CH = '#e5b844';
  const ast = (x, y, r, l, d = '6 4', c = RED, w = 2.5) => `<path d="${l}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" fill="none"/>`;
  // もくもくの けむり
  const smoke = (l, c = '#8f8d88') => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  // 2だんの 字の おび
  const band2 = (h, y, a, b, c = NAVY, z = 16) => box(0, y, 320, h - y, c) + B(160, y + 21, a, WHITE, z) + B(160, y + 40, b, GOLD, 13.5);
  // きじゅんの ほん
  const book = (x, y, s, c, d, art = '') => at(x, y, 0, s, `<path d="M-30 -78H28Q32 -78 32 -74V-4Q32 0 28 0H-30Z" fill="${d}"/><path d="M-26 -74H29V-3H-26Z" fill="#fffdf8"/><path d="M-32 -80H24Q28 -80 28 -76V-6Q28 -2 24 -2H-32Q-34 -40 -32 -80Z" fill="${c}"/><path d="M-32 -80H-25V-2H-32Q-34 -40 -32 -80Z" fill="${d}"/>${art}`);
  // タンクローリー（ひだりむき・みぎむき）。(x, y) は タイヤの した
  const tank = (x, y, s, f = 1) => at(x, y, 0, `${s * f} ${s}`, `<rect x="-46" y="-10" width="92" height="5" fill="#54636b"/><rect x="-48" y="-34" width="62" height="25" rx="11" fill="#b9c6ca"/><path d="M-48 -23V-22.500A11 11 0 0 0 -37 -9H3A11 11 0 0 0 14 -20V-23Z" fill="#94a5ad"/><path d="M-37 -30H2" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M-26 -34V-9M-8 -34V-9" stroke="#8496a0" stroke-width="1.500"/><path d="M18 -34H33Q37 -34 39 -30L44 -19Q46 -17 46 -13V-7H18Z" fill="#e08a3c"/><path d="M18 -12H46V-7H18Z" fill="#b96a28"/><path d="M27 -30H33Q35 -30 36 -28L40 -20H27Z" fill="#dcebee"/>${[-37, -23, 32].map(k => `<circle cx="${k}" cy="-6" r="6" fill="${INK}"/><circle cx="${k}" cy="-6" r="2.500" fill="#b7bdbf"/>`).join('')}`);
  const no = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.78)}" fill="none" stroke="${RED}" stroke-width="${n1(r * 0.34)}"/><path d="M${n1(x - r * 0.52)} ${n1(y - r * 0.52)}L${n1(x + r * 0.52)} ${n1(y + r * 0.52)}" stroke="${RED}" stroke-width="${n1(r * 0.34)}"/>`;

  // ---------- 1979ねん ----------
  add('tn-em-nihonzaka', '320 256', '1979ねん7がつ11にち、とうめいこうそくどうろのにほんざかトンネルでじこからかじがおき、173だいのくるまがやけた', `
    ${bg(256, '#f2cfa6')}${mt('M0 0H320V60Q160 40 0 70Z', '#e8b48c')}${mt('M0 150Q30 50 120 30Q190 18 236 60Q290 104 320 118V190H0Z', '#7f9f78')}${mt('M150 24Q206 26 236 60Q290 104 320 118V190H262Q246 84 150 24Z', '#6b8b67')}${tree(34, 104, 0.9, '#5c8468')}${tree(276, 106, 0.9, '#557a60')}
    ${gate(150, 158, 124, 82, 40, 20)}${mt('M112 128Q112 98 150 98T188 128Q176 112 166 118T146 116T128 122T112 128Z', '#8d8983')}
    ${smoke([[178, 24, 19], [198, 10, 20], [162, 46, 16], [186, 52, 16], [152, 70, 15], [172, 76, 14], [148, 92, 14], [164, 96, 13]], '#8d8983')}${smoke([[194, 4, 13], [172, 36, 11], [158, 62, 9]], '#a5a19a')}
    ${box(0, 156, 320, 52, '#a2b482')}${mt('M112 156H188L262 208H38Z', '#77828a')}<path d="M116 156L50 208M184 156L250 208" stroke="${WHITE}" stroke-width="2.500"/><path d="M150 158V168M150 176V190M150 200V208" stroke="${WHITE}" stroke-width="3"/>
    ${carF(133, 176, 0.5, YC, YD, true)}${carF(128, 206, 0.92, BC, BD, true)}${carF(167, 175, 0.48, RC, RD, true)}
    ${tg(80, 20, '1979ねん 7がつ 11にち', null, null, 12)}${tg(240, 190, 'とうめい こうそく どうろ', null, null, 11.6)}
    ${band2(256, 208, 'にほんざか トンネルの かさい', 'くるま 173だいが やけた')}`);

  // ---------- 1981 と 2019 ----------
  {
    const tun = (x, y, r) => `<path d="${hs(x, y, r + 2.5, 3)}" fill="#e3e6e3"/><path d="${hs(x, y, r, 3)}" fill="#4a555b"/>`;
    const row = y => [0, 1, 2].map(i => tun(-14, y + i * 14, 3.5 + i * 1.3) + [...Array(i + 1)].map((_, j) => `<rect x="${-3 + j * 8}" y="${y - 7 + i * 14}" width="5.500" height="7" rx="1" fill="#f0a898"/>`).join('')).join('');
    add('tn-em-1981', '320 240', '1981ねんに、ひじょうようせつびのきじゅんがどくりつしてつよめられた。いまのきじゅんは2019ねんにかいてい', `
    ${bg(240, '#dbe6e6')}${box(0, 0, 320, 10, '#c3d2d2')}<rect x="112" y="18" width="96" height="50" rx="3" fill="${WHITE}"/><rect x="116" y="22" width="88" height="42" fill="#cfe5ea"/>${mt('M116 64V52Q140 26 164 30T204 48V64Z', '#8cc17f')}${tun(160, 64, 11)}
    ${box(0, 160, 320, 38, '#c99a66')}${box(0, 160, 320, 6, '#dcb483')}
    ${shadow(76, 176, 46, 5)}${shadow(250, 176, 46, 5)}
    ${book(74, 176, 1.5, RC, RD, T(0, -62, '1981', 17, WHITE, 'middle', 700) + T(0, -46, 'きじゅん', 11.5, WHITE, 'middle', 700) + row(-32))}${book(248, 176, 1.5, '#4f8f9f', '#38707e', T(0, -62, '2019', 17, WHITE, 'middle', 700) + T(0, -46, 'かいてい', 11.5, WHITE, 'middle', 700) + row(-32))}
    ${going(136, 116, 190, 116, '#e0903e', 9)}${tg(264, 34, 'いまの きじゅん', null, null, 12)}
    ${band(240, 196, 'とうきゅうと せつびを はっきり', NAVY, 17)}`);
  }

  // ---------- ねんぴょう ----------
  {
    const mini = (y, a) => `<g transform="translate(226 ${y})"><g clip-path="url(#tn-em-timeline-c)">${a}</g></g>`;
    const hill = (r, s) => box(0, 0, 84, 48, s) + mt('M4 48Q14 8 44 6T82 48Z', '#8cc17f') + `<path d="${hs(43, 44, r + 4, 5)}" fill="#e3e6e3"/><path d="${hs(43, 44, r, 5)}" fill="#4a555b"/>` + box(0, 42, 84, 6, '#8d9ca4');
    const A = [hill(11, '#d9e6e0') + at(16, 45, 0, 0.36, book(0, 0, 1, '#a98a5a', '#8a6d42')), hill(14, '#f2cfa6') + smoke([[43, 26, 8], [48, 14, 9], [40, 8, 8], [54, 5, 8]], '#8d8983'), box(0, 0, 84, 48, '#c4cac6') + box(0, 40, 84, 8, '#4d585e') + unit(18, 42, 0.5) + phone(42, 42, 0.5) + book(66, 43, 0.42, RC, RD), box(0, 0, 84, 48, '#dbe6e6') + box(0, 40, 84, 8, '#c99a66') + book(42, 43, 0.46, '#4f8f9f', '#38707e')];
    const R = [['1967', '#4f7fa8', ['ひじょうようしせつの', 'きじゅん']], ['1979', RED, ['にほんざか トンネル', 'かさい']], ['1981', GRN, ['きじゅんを どくりつ・', 'つよく']], ['2019', '#3b7f8f', ['かいてい']]];
    add('tn-em-timeline', '320 252', 'ひじょうようせつびのきじゅんのねんぴょう。1967ねんきじゅん、1979ねんにほんざかトンネルかさい、1981ねんどくりつきょうか、2019ねんかいてい', `
    <defs><clipPath id="tn-em-timeline-c"><rect width="84" height="48" rx="7"/></clipPath></defs>${bg(252, '#d3e2dc')}${[1, 3].map(i => box(0, i * 63, 320, 63, '#c3d6cd')).join('')}${box(56, 0, 24, 252, '#5f6c74')}<path d="M68 -4V252" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="10 8"/>
    ${R.map(([y, c, l], i) => { const Y = i * 63 + 31.5; return `<circle cx="68" cy="${Y}" r="10" fill="${WHITE}"/><circle cx="68" cy="${Y}" r="7" fill="${c}"/>` + label(8, Y + 6, y, 17, c) + l.map((s, j) => T(90, n1(Y + 5 + (j - (l.length - 1) / 2) * 17), s, 12.8, INK, 'start', 700)).join('') + mini(i * 63 + 7.5, A[i]); }).join('')}`);
  }

  // ---------- きけんぶつ ----------
  add('tn-em-hazmat', '320 250', 'ながさ5000メートルいじょうのながいトンネルや、かわやうみのそこをとおるトンネルでは、きけんぶつをつんだくるまのつうこうをきんしまたはせいげんしている。くにのいちらんで37かしょ', `
    ${bg(250, '#cfe5ea')}${cloud(30, 28, 0.6)}${mt('M0 146L30 92L64 44L88 66L116 58L158 134V146Z', '#8cc17f')}${mt('M64 44L88 66L84 100L70 80ZM116 58L158 134H130Z', '#76ab6c')}${mt('M0 132H158V200H0Z', '#a88863')}${rock([[30, 186, 6], [104, 188, 7]], '#7d6040', 0.8)}
    ${box(14, 128, 146, 38, '#57636b')}${box(14, 124, 146, 5, '#c9cfcf')}${box(0, 164, 160, 7, '#8f9893')}${box(10, 122, 7, 44, '#e3e6e3')}
    <g transform="translate(160 0)">${box(0, 0, 160, 84, '#d9ebee')}${box(0, 66, 160, 50, '#6aa3c8')}${box(0, 66, 160, 4, '#a9d3e6')}<path d="M10 82q8 -5 16 0t16 0M96 92q8 -5 16 0t16 0" stroke="#a9d3e6" stroke-width="2.500" fill="none"/>${mt('M60 66H104L98 76H68Z', RC)}${box(74, 54, 18, 12, WHITE)}${box(82, 44, 5, 10, '#e0b040')}${mt('M128 98l12 -5l8 5l-8 5zM128 98l-7 -4v8z', '#e09d62')}${mt('M0 112Q40 106 80 112T160 110V200H0Z', '#b0946a')}${box(0, 128, 160, 38, '#57636b')}${box(0, 124, 160, 5, '#c9cfcf')}${box(0, 164, 160, 7, '#8f9893')}${rock([[40, 186, 6], [120, 184, 7]], '#8a6d4a', 0.8)}</g>
    ${tank(88, 165, 0.78)}${tank(236, 165, 0.78)}${no(140, 146, 13)}${no(296, 146, 13)}
    <path d="M18 176H156M18 171V181M156 171V181" stroke="${WHITE}" stroke-width="2.500"/>${tg(84, 190, '5000メートル いじょう', null, null, 12)}${tg(242, 190, 'かわや うみの した', null, null, 12)}${box(158.500, 0, 3, 204, WHITE)}
    ${tg(84, 108, 'きけんぶつの くるま', 74, 144, 11.5)}
    ${band2(250, 202, 'とおるのを きんし・せいげん', 'くにの いちらんで 37かしょ')}`);

  // ---------- 319の ひょうしき ----------
  add('tn-em-sign319', '320 240', 'いりぐちのてまえには、きけんぶつせきさいしゃりょうつうこうどめのひょうしきがたつ。ばんごうは319', `
    ${bg(240, '#d3e8ee')}${mt('M96 160Q130 66 220 44Q290 34 320 70V170H96Z', '#8cc17f')}${mt('M250 42Q296 42 320 70V170H296Q300 90 250 42Z', '#76ab6c')}${tree(302, 72, 0.8)}${tree(160, 104, 0.8)}
    ${gate(238, 152, 86, 60, 28, 14)}${box(0, 150, 320, 46, '#a9cf95')}${mt('M212 150H264L320 186V196H128Z', '#77828a')}<path d="M238 152L232 166M230 172L222 194" stroke="${WHITE}" stroke-width="3"/><path d="M216 150L138 196M260 150L318 188" stroke="${WHITE}" stroke-width="2.200"/>
    ${box(74, 120, 9, 74, '#a3b0b6')}${box(80, 120, 3, 74, '#7d8d96')}${shadow(79, 195, 14, 2.5)}
    <circle cx="80" cy="80" r="64" fill="#aab4b6"/><circle cx="78" cy="78" r="64" fill="${WHITE}"/><circle cx="78" cy="78" r="54" fill="none" stroke="#d0402f" stroke-width="15"/>
    <path d="M44 62H83V88H44ZM86 69H100Q103 69 104 72L108 81Q109 82 109 85V88H86ZM90 73V80H103L100 73Z" fill="${INK}" fill-rule="evenodd"/>${box(44, 88, 65, 4, INK)}${[55, 69, 98].map(x => `<circle cx="${x}" cy="93" r="6.500" fill="${WHITE}"/><circle cx="${x}" cy="93" r="5" fill="${INK}"/>`).join('')}
    ${tg(228, 22, 'トンネルの いりぐち', 238, 116, 12.5)}${tg(112, 172, 'ばんごう 319', null, null, 13)}
    ${band(240, 196, 'きけんぶつの くるまは とおれない', NAVY, 16.5)}`);

  // ---------- かぞえよう ----------
  {
    const X = i => 40 + i * 60;
    add('tn-look-em-count', '320 252', 'ながいトンネルで、かべのあかいランプをかぞえる。ひじょうでんわのはこはボタンのなんこに1つか、よそうしてからたしかめる', `
    ${bg(252, '#e9dcc4')}<rect x="6" y="8" width="308" height="140" rx="20" fill="#36424a"/><clipPath id="tn-look-em-count-c"><rect x="13" y="15" width="294" height="126" rx="15"/></clipPath><g clip-path="url(#tn-look-em-count-c)">${box(0, 0, 320, 150, '#c4cac6')}${box(0, 0, 320, 34, '#5f6c74')}${box(0, 34, 320, 5, '#dfe3df')}${[70, 150, 230, 310].map(x => box(x - 24, 22, 38, 6, '#fbeeb4')).join('')}<path d="M0 72H320M0 100H320" stroke="#b0b8b4" stroke-width="1.500"/>${box(0, 116, 320, 8, '#dfe3df')}${box(0, 123, 320, 30, '#4d585e')}
    ${[0, 1, 2, 3, 4].map(i => unit(X(i), 113, 0.72)).join('')}${phone(70, 113, 0.6)}${phone(256, 113, 0.6)}</g>
    ${box(0, 160, 320, 44, '#cdb893')}${box(0, 160, 320, 5, '#b79f77')}<rect x="28" y="172" width="104" height="60" rx="12" fill="#4f7fa8"/><rect x="186" y="172" width="104" height="60" rx="12" fill="#4f7fa8"/>
    ${kid(86, 202, 1.9, { top: '#e58f86', long: true, hair: '#6b4a35', armN: [[1, -12], [10, -18], [17, -29]], legN: [[0, 0]], legF: [[0, 0]] })}${kid(224, 202, 1.9, { flip: -1, top: '#5f9f7f', hair: '#3f3a36', armN: [[1, -12], [10, -17], [16, -27]], legN: [[0, 0]], legF: [[0, 0]] })}
    ${band2(252, 204, 'でんわは ボタン いくつに 1つ？', 'みる だけ', NAVY, 16.5)}`);
  }

  // ---------- ひょうじばんを さがす ----------
  add('tn-look-em-board', '320 252', 'トンネルのいりぐちのてまえで、でんこうのひょうじばんとしんごうをさがす。せつびはみるだけ', `
    ${bg(252, '#cfe5ea')}${mt('M70 146Q110 58 200 40Q280 30 320 74V160H70Z', '#8cc17f')}${mt('M240 38Q290 40 320 74V160H300Q300 84 240 38Z', '#76ab6c')}${tree(272, 52, 0.8)}
    ${gate(196, 140, 78, 54, 26, 12)}${box(0, 138, 320, 60, '#a9cf95')}${mt('M172 138H220L300 200H60Z', '#77828a')}<path d="M196 140L191 152M189 158L180 178" stroke="${WHITE}" stroke-width="3"/><path d="M176 138L76 198M216 138L290 196" stroke="${WHITE}" stroke-width="2.200"/>
    ${box(66, 88, 6, 78, '#8fa3ad')}<rect x="6" y="42" width="126" height="50" rx="5" fill="#8d9ca4"/><rect x="10" y="46" width="118" height="42" rx="3" fill="#22282c"/>${B(69, 72, 'あんぜん うんてん', '#ffd26b', 12.6)}
    ${box(259, 98, 5, 54, '#8fa3ad')}<circle cx="261.500" cy="96" r="17" fill="#4fbf86" opacity=".35"/><rect x="250" y="84.500" width="23" height="23" rx="5" fill="#36424a"/><circle cx="261.500" cy="96" r="7.500" fill="#3fc183"/>
    ${mt('M0 0H14L0 90Z', '#36424a')}${mt('M320 0H306L320 90Z', '#36424a')}${mt('M0 176Q160 160 320 176V206H0Z', '#3b454b')}${mt('M0 176Q160 160 320 176V181Q160 165 0 181Z', '#55626a')}
    <circle cx="238" cy="206" r="33" fill="none" stroke="#22282c" stroke-width="7"/>
    ${at(94, 212, 0, 1, `<path d="M-20 0Q-18 -12 0 -12T20 0Z" fill="#e58f86"/><circle cy="-22" r="17" fill="#6b4a35"/><path d="M13 -6L24 -26" stroke="#e58f86" stroke-width="8" stroke-linecap="round"/><path d="M24 -29V-39" stroke="#f3cfae" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="-31" r="4.500" fill="#f3cfae"/>`)}
    ${tg(68, 20, 'ひょうじばん', 68, 50, 13)}${tg(258, 60, 'しんごう', 261.5, 92, 13)}
    ${band2(252, 204, 'ふだんの ひょうじを みる', 'さわらないで みる だけ')}`);

  // ---------- あかい ランプが ならぶ ----------
  {
    const vx = 262, vy = 86, K = [1.2, 0.72, 0.46, 0.3, 0.2, 0.13], x = k => n1(vx - 196 * k), P = (k, h) => `${n1(vx - 230 * k)} ${n1(vy + h * k)}`;
    add('tn-em-lamp', '320 236', 'かべにはあかいランプのついたボタンがならんでいる', `
    ${bg(236, '#57636b')}${mt('M0 0H320V40L262 86L0 -20Z', '#4a555b')}${mt(`M${P(1.5, -130)}L${P(0.06, -130)}V${P(0.06, 74).split(' ')[1]}L${P(1.5, 74)}Z`, '#c4cac6')}${mt(`M${P(1.5, -130)}L${P(0.06, -130)}L${P(0.06, -116)}L${P(1.5, -116)}Z`, '#dfe3df')}${mt(`M${P(1.5, 52)}L${P(0.06, 52)}L${P(0.06, 74)}L${P(1.5, 74)}Z`, '#a9b0ac')}${mt(`M${P(1.5, 74)}L${P(0.06, 74)}L320 96V200H-90Z`, '#4d585e')}${mt(`M${P(1.5, 74)}L${P(0.06, 74)}L${P(0.06, 82)}L${P(1.5, 100)}Z`, '#d6d9d4')}
    ${mt('M320 20L268 82V90L320 120Z', '#a9b0ac')}<circle cx="262" cy="86" r="8" fill="#dcebee"/>
    <path d="${[0.95, 0.6, 0.38, 0.25, 0.16].map(k => `M${n1(vx - 110 * k)} ${n1(vy - 128 * k)}l${n1(-38 * k)} 0l${n1(14 * k)} ${n1(14 * k)}h${n1(38 * k)}z`).join('')}" fill="#fbeeb4"/><path d="M258 92L226 200" stroke="${WHITE}" stroke-width="3" stroke-dasharray="22 14"/>
    ${[...K].reverse().map(k => unit(x(k), n1(vy + 52 * k), n1(k * 1.22 * 100) / 100)).join('')}
    ${carF(272, 172, 1.25, BC, BD, true)}
    ${tg(150, 24, 'ランプ', x(0.72), n1(vy + (52 - 84) * 0.72), 13)}${tg(166, 170, 'ボタン', n1(x(0.72) - 1), n1(vy + (52 - 51) * 0.72), 13)}
    ${band(236, 194, 'あかい ランプが ならぶ', NAVY, 17)}`);
  }

  // ========== エスカレーター ==========
  // チェーンは わっか。(ex, ey) は うえの はぐるまの まうえ、p は だんの おくゆき、F・G は したと うえの たいらな ながさ、K は だんの かず
  const COS = Math.cos(Math.PI / 6), SIN = 0.5, STL = '#c3ced2', STD = '#8496a0', TR = '#4f5d65', BLU = '#4f8fc9', ORG = '#e09a4a';
  const mech = ({ ex, ey, p, F, G, r, K, ph = 0 }) => {
    const L = (K * p - 2 * Math.PI * r) / 2 - F - G, x2 = ex - G, x1 = x2 - L * COS, y1 = ey + L * SIN, x0 = x1 - F, d = 0.536 * r, a = 0.72 * p, b = 0.66 * p, tot = K * p, half = Math.PI * r;
    const S = [F, L, G, half, G - d, L, F + d, half];
    const pos = s => {
      s = ((s % tot) + tot) % tot; let i = 0; while (i < 7 && s > S[i]) s -= S[i++];
      const t = s / r;
      return [() => [x0 + s, y1, 0], () => [x1 + s * COS, y1 - s * SIN, 0], () => [x2 + s, ey, 0], () => [ex + r * Math.sin(t), ey + r - r * Math.cos(t), t * 180 / Math.PI], () => [ex - s, ey + 2 * r, 180], () => [x2 + d - s * COS, ey + 2 * r + s * SIN, 180], () => [x1 + d - s, y1 + 2 * r, 180], () => [x0 - r * Math.sin(t), y1 + r + r * Math.cos(t), 180 + t * 180 / Math.PI]][i]();
    };
    const A = [...Array(K)].map((_, i) => pos(i * p + ph)), th = n1(Math.max(2.6, p * 0.1)), k = n1(p * 0.08);
    const dd = (g) => { const q = (u, v) => `${n1(u * g)} ${n1(v * g)}`; return `h${n1(-p * g)}q${q(p * 0.02, b * 0.7)} ${q(p - a + k - 2, b + k)}h${n1(4 * g)}L`; };
    const bod = (x, y, g) => `M${n1(x + k * g)} ${n1(y - k * g)}${dd(g)}${n1(x + k * g)} ${n1(y + th * g)}Z`;
    const vis = ([x, y]) => x > -p && x < 320 + p && y > -p && y < 300;
    const up = A.filter(q => q[2] === 0 && vis(q)), dn = A.filter(q => q[2] === 180 && vis(q)), tn = A.filter(q => q[2] !== 0 && q[2] !== 180 && vis(q));
    const w = (x) => x > x1 - 1 && x < x2 + p * 0.5 ? COS * p : p - 0.8;
    const path = (g, c) => g ? `<path d="${g}" fill="${c}"/>` : '';
    return {
      x0, x1, x2, y1, A, up, dn, pos, a, b, r, p,
      top: path(up.map(q => bod(q[0], q[1], 1)).join(''), STD) + path(up.map(([x, y]) => `M${n1(x + k - p)} ${n1(y - k)}h${n1(w(x))}v${th}h${n1(-w(x))}z`).join(''), '#e6ecee') + path(up.map(([x, y]) => `M${n1(x + k - p)} ${n1(y - k)}h${n1(p * 0.12)}v${th}h${n1(-p * 0.12)}z`).join(''), CH),
      ret: path(dn.map(q => bod(q[0], q[1], -1)).join(''), '#72838c') + path(dn.map(([x, y]) => `M${n1(x - k + p)} ${n1(y + k)}h${n1(-p * 0.86)}v${-th}h${n1(p * 0.86)}z`).join(''), '#b3c0c5'),
      turn: tn.map(([x, y, q]) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(q)})"><path d="${bod(0, 0, 1)}" fill="#7d8e97"/><path d="M${k - p} ${-k}H${k}v${th}H${k - p}z" fill="#cdd6d9"/></g>`).join(''),
      chain: `M${n1(x0)} ${n1(y1)}H${n1(x1)}L${n1(x2)} ${ey}H${ex}A${r} ${r} 0 0 1 ${ex} ${ey + 2 * r}H${n1(x2 + d)}L${n1(x1 + d)} ${n1(y1 + 2 * r)}H${n1(x0)}A${r} ${r} 0 0 1 ${n1(x0)} ${n1(y1)}Z`,
      truss: (m, e = m) => `M${n1(x0 - r - e)} ${n1(y1 - 1)}H${n1(x1)}L${n1(x2)} ${ey - 1}H${ex + r + e}V${ey + 2 * r + m}H${n1(x2 + d + m * 0.27)}L${n1(x1 + d + m * 0.27)} ${n1(y1 + 2 * r + m)}H${n1(x0 - r - e)}Z`,
      foot: i => { const q = up[i]; return [n1(q[0] + k - p * 0.5), n1(q[1] - k)]; },
      rail: (h, l = 10, R = 10) => { const xa = n1(x0 - l), xb = ex + R, ya = n1(y1 - h), yb = ey - h, j = n1(h * 0.27); return `M${xa + 8} ${n1(y1 - 7)}Q${xa} ${n1(y1 - 8)} ${xa} ${n1(y1 - h / 2)}Q${xa} ${ya} ${xa + 12} ${ya}H${n1(x1 - j - 6)}Q${n1(x1 - j)} ${ya} ${n1(x1 - j + 6)} ${n1(ya - 3)}L${n1(x2 - j - 6)} ${n1(yb + 3)}Q${n1(x2 - j)} ${yb} ${n1(x2 - j + 6)} ${yb}H${xb - 12}Q${xb} ${yb} ${xb} ${ey - h / 2}Q${xb} ${ey - 8} ${xb - 8} ${ey - 7}`; }
    };
  };
  const chainL = (d, w = 3) => `<path d="${d}" stroke="${CH}" stroke-width="${w}" stroke-dasharray="${n1(w * 1.4)} ${n1(w * 0.7)}" fill="none"/>`;
  const glass = (m, h, l, R) => { const q = m.rail(h, l, R); return `<path d="${q}L${n1(m.x2)} ${m.ey}L${n1(m.x1)} ${n1(m.y1)}Z" fill="#cde2e8" opacity=".75"/><path d="${q}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const M = o => { const m = mech(o); m.ey = o.ey; m.ex = o.ex; return m; };
  const gear = (x, y, r, c, d, h = 0.28) => `<circle cx="${x}" cy="${y}" r="${n1(r + 1.5)}" fill="none" stroke="${d}" stroke-width="5" stroke-dasharray="${n1(2 * Math.PI * (r + 1.5) / Math.round(r * 0.9) / 2)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><circle cx="${n1(x - r * 0.05)}" cy="${n1(y - r * 0.05)}" r="${n1(r * 0.86)}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${n1(r * h)}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${n1(r * h * 0.5)}" fill="#54636b"/>`;
  const motor = (x, y, s = 1) => at(x, y, 0, s, `<path d="M-22 -16H22V16H-22Z" fill="${RD}"/><path d="M-22 -16H22V9H-22Z" fill="${RC}"/><path d="M-22 -16H22V-10H-22Z" fill="#dd8472"/><path d="M-12 -8V12M-4 -8V12M4 -8V12M12 -8V12" stroke="${RD}" stroke-width="2.500"/><path d="M22 -10H29V10H22Z" fill="#8d9ca4"/><path d="M-20 16H-10V21H-20ZM10 16H20V21H10Z" fill="#54636b"/><path d="M-10 -16h20v-5h-20z" fill="#8d9ca4"/>`);
  const curl = (x, y, r, a0, a1, c = '#e0903e', w = 5) => { const q = a => [n1(x + r * Math.cos(a * Math.PI / 180)), n1(y + r * Math.sin(a * Math.PI / 180))], s = a1 > a0 ? 1 : 0, e = q(a1), t = a1 + (s ? 90 : -90); return `<path d="M${q(a0).join(' ')}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${s} ${e.join(' ')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${e.join(' ')}) rotate(${t})" d="M${n1(w * 1.7)} 0L${n1(-w * 0.3)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/>`; };
  // てすりに つかまって たつ ひと。[x, y] は あしもと
  const stand = ([x, y], s, o = {}) => kid(x, n1(y - 19.3 * s), s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const TEAL = '#35606a', BRN = '#6b4a33', PLUM = '#5b5276';
  const P1 = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' }, P2 = { top: YC, bottom: '#c9634e', long: true, hair: '#6b4a35' }, P3 = { top: '#5f9f7f', bottom: '#8a7a69' };

  // ---------- わっか ----------
  {
    const m = M({ ex: 268, ey: 96, p: 20, F: 50, G: 48, r: 14, K: 30 });
    add('esc-loop', '320 252', 'だんはりょうがわのチェーンでつながり、ひとつながりのわっかになっている', `
    ${bg(252, '#e4ebe8')}<path d="M40 0V170M120 0V170M200 0V170M280 0V100M0 50H320M0 110H200" stroke="#d3dedb" stroke-width="1.500"/>${box(0, 0, 320, 8, '#c3ced2')}
    ${mt(`M0 ${n1(m.y1 - 3)}H60L250 93H320V252H0Z`, '#cdb591')}${box(0, n1(m.y1 - 3), 22, 6, '#9c8059')}${box(290, 93, 30, 6, '#9c8059')}
    ${mt(m.truss(9, 4), TR)}${m.ret}${m.turn}${[[n1(m.x0), n1(m.y1 + 14)], [268, 110]].map(([x, y]) => gear(x, y, 7, '#b7bdbf', '#8496a0')).join('')}
    ${glass(m, 40, 8, 8)}${m.top}${chainL(m.chain, 3)}${stand(m.foot(5), 1.12, P1)}${stand(m.foot(8), 0.9, P2)}
    ${arrow(118, 62, 60, 34, '#d98a3c', 9)}${arrow(150, 200, 240, 34, '#d98a3c', 9)}
    ${tg(76, 42, 'うえへ', null, null, 13)}${tg(250, 200, 'したがわを もどる', null, null, 12.5)}${tg(280, 166, 'チェーン', ...m.pos(50 + 157 + 48 + 44 + 60).slice(0, 2).map(n1), 12.5)}
    ${band(252, 214, 'だんは チェーンで わっかに', TEAL, 17)}`);
  }

  // ---------- モーター ----------
  {
    const m = M({ ex: 196, ey: 96, p: 34, F: 60, G: 62, r: 25, K: 26, ph: 8 }), q = M({ ex: 100, ey: 22, p: 9, F: 18, G: 14, r: 6, K: 28 });
    add('esc-motor', '320 262', 'うえのきかいしつのモーターが、チェーンをとおして、だんをひっぱるはぐるまをまわす', `
    ${bg(262, '#f1e4cf')}${box(0, 0, 320, 6, '#dcc8a8')}${mt(`M0 ${n1(m.y1 - (m.x1) * 0.577 - 3)}L${n1(m.x2)} 93H320V262H0Z`, '#cdb591')}
    ${mt(m.truss(16, 90), TR)}${box(196, 88, 124, 9, '#8d9ca4')}${box(196, 88, 124, 3, '#c9d3d6')}
    ${m.ret}${m.turn}${gear(196, 121, 18, '#6fa3cf', '#3f719c')}${m.top}${chainL(m.chain, 4.5)}
    <path d="M196 111L286 121M196 131L286 137" stroke="${CH}" stroke-width="4" stroke-dasharray="5 2.500"/><circle cx="196" cy="121" r="9" fill="#3f719c"/><circle cx="196" cy="121" r="4" fill="${WHITE}"/>${motor(276, 129, 1)}<circle cx="286" cy="129" r="9" fill="#54636b"/><circle cx="286" cy="129" r="4" fill="${WHITE}"/>
    ${stand([250, 88], 1.25, { ...P2, armN: [[0, -13], [2, -7], [4, -1]] })}
    ${curl(196, 121, 34, -150, -60, '#f0b27a', 5)}${going(56, 143, 92, 122, '#f0b27a', 6)}
    ${tg(276, 170, 'モーター', 272, 134, 13)}${tg(136, 176, 'はぐるま', 184, 128, 13)}
    <g transform="translate(0 2)"><rect x="6" y="8" width="146" height="70" rx="10" fill="${WHITE}"/><path transform="translate(10 0) scale(.92)" d="M8 60H30L104 18H136" stroke="${STD}" stroke-width="11" fill="none" stroke-linejoin="round"/><circle cx="118" cy="19" r="7" fill="${RC}"/><circle cx="72" cy="37" r="7" fill="${RC}"/>${T(104, 58, 'ながい ものは', 11.6)}${T(104, 72, 'とちゅうにも', 11.6)}</g>
    ${band2(262, 214, 'うえの モーターが はぐるまを まわす', 'うえの はしの なか', TEAL, 15)}`);
  }

  // ---------- うらがえって もどる ----------
  {
    const m = M({ ex: 250, ey: 66, p: 32, F: 60, G: 66, r: 24, K: 30, ph: 5 });
    add('esc-return', '320 256', 'うえまではこんだだんは、はしでむきをかえ、ほねぐみのしたがわのレールをとおってもどる', `
    ${bg(256, '#dfe9e4')}${mt(`M0 ${n1(63 + (m.x2) * 0.577)}L${n1(m.x2)} 63H320V256H0Z`, '#cdb591')}${rock([[290, 180, 8], [262, 196, 6]], '#a98d64', 0.7)}
    ${mt(m.truss(18, 14), TR)}<path d="M${n1(m.x2 + 13 + 5)} ${66 + 48 + 14}L0 ${n1(128 + (m.x2 + 18) * 0.577)}M${n1(m.x2 + 18)} 128H288" stroke="#7d8d96" stroke-width="4" fill="none"/>
    ${m.ret}${m.turn}${gear(250, 90, 15, '#6fa3cf', '#3f719c')}${m.top}${chainL(m.chain, 4)}${box(262, 58, 58, 9, '#8d9ca4')}${box(262, 58, 58, 3, '#c9d3d6')}
    ${going(66, 74, 108, 50, '#d98a3c', 8)}${curl(250, 90, 45, -52, 60, '#f0b27a', 6)}
    ${going(180, 170, 138, 194, '#d98a3c', 8)}${tg(262, 26, 'むきを かえる', 288, 74, 12.5)}${tg(232, 152, 'もどりの レール', 196, 128, 12.5)}
    ${band(256, 214, 'うえで むきを かえて したを もどる', TEAL, 15.5)}`);
  }

  // ---------- 2しゅるいの くるま ----------
  const whl = (x, y, r, c, d) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${d}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 0.76)}" fill="${c}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 0.3)}" fill="${WHITE}"/>`;
  {
    const p = 104, st = (x, y) => mt(`M${x + 14} ${y - 20}H${x - 90}Q${x - 91} ${y + 44} ${x - 82} ${y + 70}H${x - 66}L${x + 14} ${y - 4}Z`, STD) + mt(`M${x + 14} ${y - 20}H${x - 90}Q${x - 91} ${y + 44} ${x - 82} ${y + 70}H${x - 74}Q${x - 82} ${y + 40} ${x - 81} ${y - 8}H${x + 14}Z`, STL) + mt(`M${x + 14} ${y - 20}H${x - 90}V${y - 10}H${x + 14}Z`, '#e6ecee') + `<path d="${[...Array(12)].map((_, i) => `M${x - 82 + i * 8} ${y - 20}v5`).join('')}" stroke="#8496a0" stroke-width="2.500"/>` + mt(`M${x - 90} ${y - 20}h11v10h-11z`, CH) + `<path d="M${x} ${y}L${x - 75} ${y + 69}" stroke="#6f7f88" stroke-width="7" stroke-linecap="round"/>`;
    const X = 208, Y = 100, l = (x, y, c, d) => `<path d="M${n1(x - 260)} ${n1(y + 150)}L${n1(x + 200)} ${n1(y - 115.5)}" stroke="${d}" stroke-width="9"/><path d="M${n1(x - 260)} ${n1(y + 148)}L${n1(x + 200)} ${n1(y - 117.5)}" stroke="${c}" stroke-width="5"/>`;
    const C = [[X - 90, Y + 52], [X, Y], [X + 90, Y - 52]];
    add('esc-two-rollers', '320 256', 'ひとつのだんには、まえのくるまとうしろのくるまがあり、それぞれべつのレールをはしる', `
    ${bg(256, '#6b7a82')}${mt('M0 0H320V10L0 194Z', '#d9e6e8')}${mt('M0 196L320 12V24L0 208Z', '#54636b')}
    ${C.map(([x, y], i) => `<g${i === 1 ? '' : ' opacity=".55"'}>${st(x, y)}</g>`).join('')}
    ${l(X, Y + 16, '#8fc0ea', '#3f719c')}${l(X - 75, Y + 85, '#f0a08e', '#a84c39')}
    ${C.map(([x, y], i) => `<g${i === 1 ? '' : ' opacity=".6"'}>${whl(x, y, 11, BLU, '#2f5f8c')}${whl(x - 75, y + 69, 11, '#dd6a55', '#94392a')}</g>`).join('')}
    ${at(162, 80, 0, 1.1, `<path d="M-16 -80H8V-8H-16Z" fill="#4f6f8c"/><path d="M-16 -80H-9V-8H-16Z" fill="#3f5a74"/><path d="M-18 0V-10Q-18 -16 -10 -16H6Q12 -9 24 -7Q29 -5 29 0Z" fill="${RC}"/><path d="M-18 -4H29V0H-18Z" fill="${WHITE}"/>`)}
    ${tg(268, 98, 'まえの くるま', X, Y, 12.5)}${tg(60, 112, 'うしろの くるま', X - 75, Y + 69, 12.5)}
    ${tg(256, 24, 'まえの レール', 296, n1(Y + 16 - 88 / 1.732), 12.5)}${tg(248, 182, 'うしろの レール', 180, n1(Y + 85 - 47 / 1.732), 12.5)}
    ${band(256, 214, 'くるまは 2しゅるい、レールも 2ほん', TEAL, 15.5)}`);
  }

  // ---------- レールと たいら ----------
  {
    const p = 40, x1 = 146, y = 168, U = [-2, -1, 0].map(i => [x1 + i * p - 6, y]).concat([1, 2, 3, 4, 5].map(i => [x1 - 6 + i * p * COS, y - i * p * SIN]));
    const st = ([x, y], i) => { const w = i < 3 ? p - 1 : p * COS; return mt(`M${n1(x + 4)} ${n1(y - 7)}h${-p}q-1 22 6 33h6L${n1(x + 4)} ${n1(y)}Z`, STD) + box(n1(x + 4 - p), n1(y - 7), n1(w), 4.5, '#e6ecee') + box(n1(x + 4 - p), n1(y - 7), 5, 4.5, CH); };
    const a = 29, b = 26, rl = (dx, dy, c) => `<path d="M${-10} ${y + dy}H${x1 - 6 + dx}L${n1(x1 - 6 + dx + 230)} ${n1(y + dy - 132.8)}" stroke="${c}" stroke-width="4" fill="none"/>`;
    add('esc-rails-flat', '320 262', '2ほんのレールのたかさのちがいがかわる。まんなかではだんのたかさがずれて、だんさができる。のりくちではだんのたかさがそろって、たいらにならぶ', `
    ${bg(262, '#efe2cc')}${box(0, 0, 320, 6, '#dcc8a8')}${mt(`M0 ${y - 4}H${x1}L320 ${n1(y - 4 - (320 - x1) * 0.577)}V262H0Z`, TR)}
    ${rl(0, 6, '#7fb5e6')}${rl(-a, b + 6, '#f08f7b')}${U.map(st).join('')}${U.map(([x, y]) => whl(x, y, 5, BLU, '#2f5f8c') + whl(x - a, y + b, 5, '#dd6a55', '#94392a')).join('')}
    ${box(0, y - 10, 26, 9, CH)}${box(0, y - 10, 26, 3, '#f3cf74')}
    ${stand([84, y - 7], 1.4, { ...P1, armN: [[0, -13], [2, -7], [4, -1]] })}${stand([n1(U[5][0] + 4 - p / 2), n1(U[5][1] - 7)], 1.15, P2)}
    ${tg(48, 42, 'のりくち', null, null, 14)}${tg(172, 42, 'まんなか', null, null, 14)}
    ${tg(262, 158, '2ほんの レール', n1(U[6][0] - 6), n1(U[6][1] + 9), 12.5)}
    ${box(0, 218, 320, 44, TEAL)}${box(158.500, 218, 3, 44, WHITE)}${B(79, 236, 'だんの たかさが そろう', WHITE, 13)}${B(79, 254, '→ たいら', GOLD, 14)}${B(241, 236, 'だんの たかさが ずれる', WHITE, 13)}${B(241, 254, '→ かいだん', GOLD, 14)}`);
  }

  // ---------- たいらな だんの かず ----------
  {
    const p = 46, row = (y, n, c, l1, l2, o) => {
      const L = 74, x1 = L + n * p, S = []; for (let x = x1 - p; x > L - p; x -= p) S.push([x, y]); S.reverse();
      const V = [...Array(6)].map((_, i) => [n1(x1 + i * p * COS), n1(y - (i + 1) * 23)]);
      const s = (x, y, w) => mt(`M${x} ${y}h${n1(p)}v5L${n1(x + 14)} ${y + 29}h-6q-8 -14 -8 -29z`, STD) + box(x, y, n1(w), 5, '#e6ecee') + box(x, y, 5, 5, CH);
      return box(0, 0, 320, 230, c) + `<path d="${[0, 1, 2, 3].map(i => `M${40 + i * 80} 0V130`).join('')}" stroke="${WHITE}" stroke-width="2" opacity=".45"/>` + mt(`M0 ${y + 3}H${x1}L320 ${n1(y + 3 - (320 - x1) * 0.577)}V${y + 60}H0Z`, TR) + V.map(([a, b]) => s(a, b, p * COS)).join('') + S.map(([a, b]) => s(n1(a), b, p - 1)).join('') + box(L, y + 9, n * p - 1, 8, '#ffd34d') + `<path d="M${L} ${y + 5}V${y + 21}M${n1(x1 - 1)} ${y + 5}V${y + 21}" stroke="${WHITE}" stroke-width="2"/>` + box(0, y - 2, L, 13, '#b9a88a') + box(0, y - 2, L, 4, '#d9c9aa') + mt(`M${L - 14} ${y - 2}H${L}L${L + 5} ${y + 3}H${L - 14}Z`, CH) + stand([L - 38, y - 2], 1.05, { ...o, armN: [[0, -13], [3, -7], [6, -2]] }) + tg(l1[1], 16, l1[0], null, null, 12.5) + B(n1(L + n * p / 2 + 2), y + 44, l2, GOLD, 14);
    };
    add('esc-flat-count', '320 272', 'のりくちでたいらにならぶだんは、これまで1まいはんくらい。3まいにふやしたものもある', `
    <defs><clipPath id="esc-flat-count-a"><rect width="320" height="116"/></clipPath></defs><g clip-path="url(#esc-flat-count-a)">${row(66, 1.5, '#ead9c4', ['これまで', 112], '1まいはん くらい', P1)}</g>
    <g transform="translate(0 118)"><g clip-path="url(#esc-flat-count-a)">${row(66, 3, '#cfe0dc', ['ふやした もの', 128], '3まい すいへい', P2)}</g></g>${box(0, 115, 320, 4, WHITE)}
    ${band(272, 234, 'きいろ＝たいらな ところ', TEAL, 16.5)}`);
  }

  // よこから みた かんたんな エスカレーター。(x, y) から a どで のぼる。w・h は 1だん
  const simple = (x, y, n, w, h, c = STD, L = 24, R = 24) => { let q = `M${n1(x - L)} ${y}H${x}`; for (let i = 0; i < n; i++) q += `v${n1(-h)}h${n1(w)}`; const X = n1(x + n * w), Y = n1(y - n * h); return { X, Y, foot: i => [n1(x + (i + 0.5) * w), n1(y - (i + 1) * h)], body: `<path d="${q}H${X + R}V${Y + 16}H${n1(X + 5)}L${n1(x + 5)} ${y + 16}H${x - L}Z" fill="${TR}"/><path d="${q}H${X + R}V${Y + 6}H${n1(X + 2)}L${n1(x + 2)} ${y + 6}H${x - L}Z" fill="${c}"/><path d="${q}H${X + R}" stroke="#e6ecee" stroke-width="2.200" fill="none"/>`, rail: (k) => { const g = n1(k * 0.3), l = `M${n1(x - L + 6)} ${y - 5}Q${n1(x - L - 2)} ${y - 6} ${n1(x - L - 2)} ${n1(y - k / 2)}T${n1(x - L + 8)} ${n1(y - k)}H${n1(x - g)}L${n1(X - g)} ${n1(Y - k)}H${X + R - 8}Q${X + R + 2} ${n1(Y - k)} ${X + R + 2} ${n1(Y - k / 2)}T${X + R - 6} ${n1(Y - 5)}`; return `<path d="${l}L${X} ${Y}L${x} ${y}Z" fill="#cde2e8" opacity=".75"/><path d="${l}" stroke="${INK}" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; } }; };
  // まえから みた エスカレーターの したの はし。(cx, y) は 1だんめの したの まんなか、W は だんの はば
  const front = (cx, y, W, n, h, k = 0.95) => { let o = '', w = W, Y = y; const R = []; for (let i = 0; i < n; i++) { const H = h * k ** i; R.push([Y, w]); o += box(n1(cx - w / 2), n1(Y - H), n1(w), n1(H), i % 2 ? '#74858e' : '#7d8e97') + `<path d="${[...Array(Math.round(W / 12))].map((_, j, a) => `M${n1(cx - w / 2 + (j + 0.5) * w / a.length)} ${n1(Y - H)}v${n1(H)}`).join('')}" stroke="#93a4ac" stroke-width="1.500"/>` + box(n1(cx - w / 2), n1(Y - H), n1(w), 3, '#e6ecee') + box(n1(cx - w / 2), n1(Y - H + 3), n1(w), 1.8, CH); Y -= H; w *= k; } return { o, Y, w }; };

  // ---------- はやさ・かたむき・はば ----------
  {
    const e = simple(66, 130, 8, 17.32, 10), fr = (cx, W) => { const f = front(cx, 236, W, 5, 11), g = 9; return mt(`M${cx - W / 2 - 20} 236L${n1(cx - f.w / 2 - 14)} ${n1(f.Y)}H${n1(cx + f.w / 2 + 14)}L${cx + W / 2 + 20} 236Z`, '#a9b8be') + f.o + [-1, 1].map(s => `<path d="M${cx + s * (W / 2 + 12)} 236V206Q${cx + s * (W / 2 + 12)} 196 ${n1(cx + s * (W / 2 + 10))} 192L${n1(cx + s * (f.w / 2 + 8))} ${n1(f.Y - 14)}" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/>`).join(''); };
    add('esc-numbers', '320 280', 'ふつうのエスカレーターは、はやさがまいふん30メートル、かたむきは30ど、はばは0.6メートルか1メートル', `
    ${bg(280, '#e4ebe8')}${box(0, 0, 320, 7, '#c3ced2')}<path d="M70 7V130M150 7V80M230 7V50" stroke="#d3dedb" stroke-width="1.500"/>${mt('M0 130H66L204 50H320V160H0Z', '#cdb591')}${box(0, 130, 44, 5, '#9c8059')}${box(228, 50, 92, 5, '#9c8059')}
    ${e.rail(30)}${e.body}${stand(e.foot(2), 0.85, P1)}${stand(e.foot(5), 0.72, P2)}
    <path d="M84 146H200" stroke="${RED}" stroke-width="2.500"/><path d="M84 146L190 84.800" stroke="${RED}" stroke-width="2.500" stroke-dasharray="6 4"/><path d="M146 146A62 62 0 0 0 137.700 115" stroke="${RED}" stroke-width="3" fill="none"/>${tg(176, 128, '30ど', null, null, 15)}
    ${going(66, 72, 108, 47.8, '#d98a3c', 8)}${tg(76, 24, 'まいふん 30メートル', null, null, 13)}
    ${box(0, 156, 320, 90, '#efe0c6')}${box(0, 156, 320, 4, WHITE)}${box(0, 234, 320, 16, '#b9a88a')}
    ${fr(76, 48)}${fr(222, 80)}${person(76, 225, 1.05, P1)}${person(203, 225, 1.05, P2)}${person(241, 225, 1.05, P3)}
    <path d="M52 243H100M52 238V248M100 238V248M182 243H262M182 238V248M262 238V248" stroke="${RED}" stroke-width="2.500"/>
    ${band(280, 252, '', TEAL)}${B(76, 271, '0.6メートル', WHITE, 14)}${B(222, 271, '1メートル', WHITE, 14)}${B(150, 271, 'はば', GOLD, 14)}`);
  }

  // ---------- はやさの じょうげん ----------
  {
    const row = (i, deg, s, m, c, c2, o, who) => { const y = i * 66, w = m * 3.4, t = Math.tan(deg * Math.PI / 180), g = 66, h = n1(g * t); return box(0, y, 320, 66, i % 2 ? '#d3e2dc' : '#c3d6cd') + mt(`M8 ${y + 60}H${8 + g}V${n1(y + 60 - h)}Z`, STD) + `<path d="M8 ${y + 60}L${8 + g} ${n1(y + 60 - h)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` + who(y) + box(92, y + 30, w, 28, c2) + box(92, y + 30, w, 23, c) + `<path d="${[...Array(Math.floor(m / 5) - 1)].map((_, j) => `M${92 + (j + 1) * 17} ${y + 30}v23`).join('')}" stroke="${c2}" stroke-width="1.500"/>` + label(98, y + 21, s, 14.5) + B(n1(92 + w - 51), y + 47, m + 'メートル', WHITE, 14.5); };
    const pp = (k, o, deg) => y => person(8 + k, n1(y + 60.5 - k * Math.tan(deg * Math.PI / 180)), 0.66, o);
    add('esc-speed-limit', '320 246', 'はやさのじょうげんはかたむきできまる。8どまではまいふん50メートル、30どまでは45メートル。でもふつうは30メートルではしる', `
    ${bg(246, '#c3d6cd')}${row(0, 8, 'じょうげん：8どまで', 50, BC, BD, '', pp(36, P1, 8))}${row(1, 30, 'じょうげん：30どまで', 45, BC, BD, '', pp(30, P2, 30))}${row(2, 30, 'ふつうの はやさ', 30, '#4fa07a', '#357a59', '', pp(30, P3, 30))}
    <path d="M92 4V198" stroke="${INK}" stroke-width="2"/>
    ${band(246, 198, '1ぷんに すすむ ながさ', TEAL, 17)}`);
  }

  // ---------- 30どと 35ど ----------
  {
    const H = 84, y = 140, t35 = Math.tan(35 * Math.PI / 180), a = simple(28, y, 9, H / 9 * Math.sqrt(3), H / 9, STD, 18, 6), b = simple(188, y, 8, H / 8 / t35, H / 8, '#c98a7c', 14, 0);
    const col = (x, w, h, l1, z, art) => `<rect x="${x}" y="161" width="${w}" height="77" rx="8" fill="${WHITE}"/>${art}${T(x + w / 2, 216, h, 12, INK)}${B(x + w / 2, 233, l1, '#b43a2a', z)}`;
    add('esc-30-35', '320 288', '30どより急な35どのエスカレーターは、たかさ6メートルまで、はやさまいふん30メートルまで、だんのおくゆき35センチいじょう', `
    ${bg(288, '#e4ebe8')}${box(0, 0, 320, 7, '#c3ced2')}${mt(`M0 ${y}H28L173.500 56H188V${y}H188L308 56H320V170H0Z`, '#cdb591')}${mt(`M174 ${y}V56L190 56V${y}Z`, '#bda37c')}${box(170, 56, 20, 5, '#9c8059')}${box(300, 56, 20, 5, '#9c8059')}
    ${a.rail(26)}${a.body}${b.rail(26)}${b.body}${stand(a.foot(3), 0.72, P1)}${stand(b.foot(2), 0.72, P2)}
    <path d="M40 ${y + 12}H110M196 ${y + 12}H252" stroke="${WHITE}" stroke-width="2" /><path d="M90 ${y + 12}A50 50 0 0 0 83 ${y - 13}M236 ${y + 12}A44 44 0 0 0 228 ${y - 11}" stroke="${RED}" stroke-width="3" fill="none"/>${tg(120, 128, '30ど', null, null, 14)}${tg(266, 128, '35ど', null, null, 14)}
    <path d="M311 58V${y}M306 58H316M306 ${y}H316" stroke="${RED}" stroke-width="2.500"/>
    ${box(0, 156, 320, 96, '#b9cfc9')}
    ${col(5, 94, 'たかさ', '6メートル まで', 12, `<path d="M24 199h10v-7h10v-7h10v-7h10v-7h12v28z" fill="${STD}"/><path d="M84 171V199M80 171H88M80 199H88" stroke="${RED}" stroke-width="2.500"/>`)}
    ${col(103, 103, 'はやさ まいふん', '30メートル まで', 12.3, `<circle cx="146" cy="188" r="14" fill="#4f7fa8"/><circle cx="146" cy="188" r="11" fill="${WHITE}"/><path d="M146 188V180M146 188L151 191" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>${going(166, 188, 194, 188, '#d98a3c', 7)}`)}
    ${col(210, 105, 'だんの おくゆき', '35センチ いじょう', 11.6, `<path d="M238 178h52v6l-36 20h-6q-10 -12 -10 -26z" fill="${STD}"/><path d="M238 178h52v5h-52z" fill="#dfe6e8"/><path d="M238 172H290M238 168V176M290 168V176" stroke="${RED}" stroke-width="2.500"/>`)}
    ${band2(288, 242, '35どの エスカレーターの じょうけん', 'くるまいすようでは ないもの', TEAL, 15)}`);
  }

  // ---------- たいらな だんを かぞえる ----------
  {
    const m = M({ ex: 336, ey: 46, p: 28, F: 74, G: 20, r: 18, K: 24, ph: 18 });
    add('esc-look-flat', '320 256', 'のるまえに、すこしはなれたよこからみて、のりくちでたいらなだんがなんまいぶんでてくるかかぞえる', `
    ${bg(256, '#f1e4cf')}${box(0, 0, 320, 7, '#dcc8a8')}<rect x="16" y="66" width="62" height="58" rx="3" fill="${WHITE}"/><rect x="20" y="70" width="54" height="50" fill="#bfe0ec"/><path d="M47 70V120" stroke="${WHITE}" stroke-width="3"/>
    ${mt(m.truss(-6, 2), '#6f7f88')}${glass(m, 50, 14, 0)}${m.top}
    ${box(n1(m.x0 - 24), n1(m.y1 + 3), 260, 12, '#8fa0a8')}${box(0, n1(m.y1 + 12), 320, 90, '#d8bd97')}${box(0, n1(m.y1 + 12), 320, 5, '#c0a077')}
    ${box(n1(m.x0 - 12), n1(m.y1 + 1.5), n1(m.x1 - m.x0 + 10), 6, '#ffd34d')}<ellipse cx="${n1((m.x0 + m.x1) / 2)}" cy="${n1(m.y1 - 2)}" rx="54" ry="22" fill="none" stroke="${RED}" stroke-width="3.500" stroke-dasharray="8 5"/>
    ${back(30, 213, 1.95, { top: '#5f9f7f', hair: '#3f3a36' })}${back(74, 213, 1.35, { top: '#e58f86', hair: '#6b4a35', arm: [[-9, -14], [14, -31]] })}
    ${tg(98, 28, 'たいらな だんは なんまい？', null, null, 13)}
    ${band(256, 216, 'はなれた ところから みる だけ', TEAL, 16.5)}`);
  }

  // ========== てすり ==========
  // うえから みた ひと（みぎむき）。d=-1 で ひだりての てすり
  const topP = (x, y, s, c, h, d) => at(x, y, 0, `${s} ${s * d}`, `<path d="M4 12Q12 22 16 34" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="17" cy="36" r="4" fill="#f3cfae"/><path d="M-8 0Q-8 -19 1 -19T9 0T1 19T-8 0Z" fill="${c}"/><circle cx="1" r="11" fill="${h}"/><path d="M8 -8Q13 0 8 8Z" fill="#f3cfae"/><path d="M12 -2l3 2l-3 2z" fill="#f3cfae"/>`);
  {
    const X = [...Array(7)].map((_, i) => 8 + i * 46);
    add('esc-hr-law', '320 256', 'けんちくきじゅんほうのきまりで、だんのりょうがわにてすりをつけ、てすりはだんとおなじむきにおなじはやさでうごく', `
    ${bg(256, '#d8bd97')}<path d="M0 12H320M80 0V32M200 0V32" stroke="#c9ab82" stroke-width="2"/>${box(0, 30, 320, 34, '#a9b8be')}${box(0, 172, 320, 34, '#a9b8be')}${box(0, 62, 320, 112, STD)}
    ${X.map(x => box(x + 1, 64, 44, 108, STL) + box(x + 1, 64, 4, 108, CH)).join('')}<path d="${[...Array(12)].map((_, i) => `M0 ${70 + i * 8.7}H320`).join('')}" stroke="#a3b2b9" stroke-width="2"/>${X.map(x => box(x - 1, 64, 2, 108, '#6f7f88')).join('')}
    ${[47, 189].map(y => box(0, y - 9, 320, 18, '#2b2a27') + box(0, y - 6, 320, 4, '#5f5c55')).join('')}
    ${topP(76, 92, 1.12, '#5f97c4', '#3f3a36', -1)}${topP(168, 147, 1.02, '#e58f86', '#6b4a35', 1)}
    ${going(100, 47, 198, 47, '#ffb95e', 7)}${going(100, 119, 198, 119, '#e07a2c', 7)}${going(196, 189, 294, 189, '#ffb95e', 7)}
    ${tg(259, 47, 'てすり（ひだり）', null, null, 12)}${tg(250, 119, 'だん', null, null, 13)}${tg(70, 189, 'てすり（みぎ）', null, null, 12)}${tg(72, 15, 'うえから みた ところ', null, null, 12)}
    ${band(256, 208, 'おなじ むき・おなじ はやさ', PLUM, 17)}`);
  }

  // ---------- 25センチ ----------
  {
    const f = front(160, 176, 132, 5, 18, 0.94), k = f.w / 132;
    add('esc-hr-25cm', '320 262', 'だんのはばは1.1メートルいか。だんのはしからてすりのまんなかまでは25センチいか', `
    ${bg(262, '#efe2cc')}${box(0, 0, 320, 8, '#dcc8a8')}${box(24, 20, 50, 50, WHITE)}${box(28, 24, 42, 42, '#bfe0ec')}${box(246, 20, 50, 50, WHITE)}${box(250, 24, 42, 42, '#bfe0ec')}
    ${mt(`M82 176V98L${n1(160 - 66 * k - 12)} ${n1(f.Y - 46)}V${n1(f.Y)}Z`, '#cde2e8')}${mt(`M238 176V98L${n1(160 + 66 * k + 12)} ${n1(f.Y - 46)}V${n1(f.Y)}Z`, '#cde2e8')}${mt(`M56 176H264L${n1(160 + 66 * k + 16)} ${n1(f.Y)}H${n1(160 - 66 * k - 16)}Z`, '#a9b8be')}${f.o}
    ${[-1, 1].map(s => mt(`M${160 + s * 80} 100H${160 + s * 112}V178H${160 + s * 80}Z`, '#b7c6cc') + mt(`M${160 + s * 80} 150H${160 + s * 112}V178H${160 + s * 80}Z`, '#8fa0a8') + mt(`M${160 + s * 82} 92L${n1(160 + s * (66 * k + 10))} ${n1(f.Y - 46)}H${n1(160 + s * (66 * k + 21))}L${160 + s * 110} 92Z`, '#2b2a27') + `<rect x="${160 + s * 96 - 15}" y="82" width="30" height="26" rx="12" fill="#2b2a27"/><rect x="${160 + s * 96 - 10}" y="86" width="20" height="6" rx="3" fill="#5f5c55"/>`).join('')}
    ${person(142, 157, 2.7, { ...P1, arm: '<path d="M-6 -21.500L-13 -21L-18.500 -27.500M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-19.300" cy="-28.600" r="2" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${box(0, 176, 320, 40, '#c9ab82')}${box(0, 176, 320, 4, '#9c8059')}
    <path d="M94 192H226M94 178V200M226 178V200" stroke="${INK}" stroke-width="2.500"/><path d="M256 108V200M226 184H256" stroke="${RED}" stroke-width="2.500" stroke-dasharray="none"/><path d="M226 184l6 -4v8zM256 184l-6 -4v8z" fill="${RED}"/>
    ${tg(160, 192, '1.1メートル いか', null, null, 12)}${tg(268, 124, '25センチ いか', 241, 184, 12.5)}${tg(48, 128, 'てすり', 66, 104, 12.5)}
    ${band2(262, 212, 'だんの はばは 1.1メートル いか', 'てすりの まんなかまで 25センチ いか', PLUM, 15.5)}`);
  }

  // ---------- 1・2・3 ----------
  const numb = (h, y, n, s, z) => band(h, y, '', PLUM) + (w => `<circle cx="${n1(160 - w / 2 + 4)}" cy="${n1((y + h) / 2)}" r="12" fill="${GOLD}"/>${B(n1(160 - w / 2 + 4), n1((y + h) / 2 + 5.5), n, INK, 16)}${T(n1(160 - w / 2 + 24), n1((y + h) / 2 + z * 0.36), s, z, WHITE, 'start', 700)}`)(s.replace(/ /g, '').length * z + (s.split(' ').length - 1) * z * 0.35 + 32);
  const pit = (h) => bg(h, '#59676f') + `<path d="M0 60H320M0 130H320M70 0V60M200 0V60M130 60V130M260 60V130M70 130V230M200 130V230" stroke="#65747c" stroke-width="2"/>`;
  const bstep = (x, y, p = 44) => mt(`M${x} ${y}h${p}v5l${-p + 16} 24h-8q-8 -12 -8 -29z`, STD) + box(x, y, p, 5, '#e6ecee') + box(x, y, 5, 5, CH);
  const belt = (d, w = 14) => `<path d="${d}" stroke="#2b2a27" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5f5c55" stroke-width="${n1(w * 0.22)}" fill="none" stroke-linecap="round"/>`;
  const ochain = (d, w = 5) => `<path d="${d}" stroke="#f3cf74" stroke-width="${w}" stroke-dasharray="${n1(w * 1.4)} ${n1(w * 0.7)}" fill="none"/>`;
  {
    const m = M({ ex: 132, ey: 56, p: 46, F: 60, G: 46, r: 46, K: 20, ph: 20 });
    add('esc-hr-step1', '320 248', 'モーターのちからは、チェーンをとおして、だんをうごかすはぐるまにつたわる', `
    ${pit(248)}${box(186, 184, 118, 24, '#3b474e')}${box(186, 184, 118, 4, '#7d8d96')}${m.ret}${m.turn}${m.top}${chainL(m.chain, 6)}
    ${gear(132, 102, 38, '#6fa3cf', '#3f719c', 0.2)}<circle cx="132" cy="102" r="17" fill="#3f719c"/><circle cx="132" cy="102" r="7" fill="${WHITE}"/>${motor(240, 154, 1.4)}
    ${ochain('M135 85L257 143M127 118L250 167')}<circle cx="254" cy="154" r="13" fill="#54636b"/><circle cx="254" cy="154" r="5" fill="${WHITE}"/>
    ${curl(132, 102, 28, 150, 250, WHITE, 5)}${going(200, 170, 158, 153, '#f0b27a', 7)}
    ${tg(262, 100, 'モーター', 246, 140, 13)}${tg(226, 62, 'チェーン', 205, 118, 12.5)}${tg(56, 188, 'だんの はぐるま', 118, 128, 12.5)}${tg(44, 26, 'だん', 72, 57, 13)}
    ${numb(248, 208, 1, 'モーターが だんの はぐるまへ', 15)}`);
  }

  // ---------- 2 おなじ じく ----------
  add('esc-hr-step2', '320 256', 'だんのはぐるまとおなじじくに、てすりようのはぐるまがあり、チェーンでてすりのくるまをまわす', `
    ${bg(256, '#efe2cc')}${box(0, 52, 320, 210, '#59676f')}${box(0, 52, 320, 8, '#b7c6cc')}<path d="M0 130H320M60 60V130M190 130V230M270 60V130" stroke="#65747c" stroke-width="2"/>
    ${gear(92, 146, 54, '#6fa3cf', '#3f719c', 0.12)}<path d="M92 86A60 60 0 0 0 92 206" stroke="${CH}" stroke-width="6" stroke-dasharray="8 4" fill="none"/>
    ${gear(92, 146, 27, '#efb068', '#b9722c', 0.26)}${ochain('M84 118L230 60M102 172L250 110', 5)}${gear(238, 84, 27, '#efb068', '#b9722c', 0.26)}
    ${belt('M-10 46H330', 15)}<path d="M96 0H120L124 28H102Z" fill="#5f97c4"/><path d="M96 0H102L108 28H102Z" fill="#4f7fa8"/><path d="M101 28H125L126 34Q136 36 136 42V46H100V38Z" fill="#f3cfae"/><path d="M104 40V51M113 40V52M122 40V52M131 40V50" stroke="#f3cfae" stroke-width="8" stroke-linecap="round"/><path d="M108.500 43V53M117.500 43V54M126.500 43V53" stroke="#dfae86" stroke-width="1.500" stroke-linecap="round"/>
    ${going(182, 28, 236, 28, '#d98a3c', 8)}${curl(92, 146, 40, 150, 250, WHITE, 5)}${curl(238, 84, 38, 20, 100, '#f0b27a', 5)}${going(134, 88, 172, 73, WHITE, 5)}
    ${tg(278, 25, 'てすり', 284, 46, 13)}${tg(262, 146, 'てすりの くるま', 246, 92, 12.5)}${tg(196, 184, 'おなじ じく', 94, 148, 13)}${tg(66, 80, 'だんの はぐるま', 74, 106, 11.6)}
    ${numb(256, 216, 2, 'おなじ じくから てすりへ', 16)}`);

  // ---------- 3 はさむ ----------
  add('esc-hr-step3', '320 246', 'てすりのベルトをおもてとうらからくるまではさみ、こすれるちからでおくる', `
    ${pit(246)}${box(0, 0, 320, 12, '#b7c6cc')}${box(152, 186, 56, 26, '#45525a')}
    ${box(152, 12, 56, 28, '#45525a')}
    <circle cx="180" cy="60" r="36" fill="#b9722c"/><circle cx="179" cy="59" r="31" fill="#efb068"/><path d="M160 52A21 21 0 0 1 180 38" stroke="#fbe0b4" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="180" cy="60" r="9" fill="${WHITE}"/><circle cx="180" cy="60" r="4.500" fill="#54636b"/>
    <circle cx="180" cy="154" r="36" fill="#7d8d96"/><circle cx="179" cy="153" r="31" fill="#c3ced2"/><path d="M160 146A21 21 0 0 1 180 132" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="180" cy="154" r="9" fill="${WHITE}"/><circle cx="180" cy="154" r="4.500" fill="#54636b"/>
    ${box(0, 95, 320, 24, '#2b2a27')}${box(0, 99, 320, 5, '#5f5c55')}${box(0, 114, 320, 5, '#c9a87a')}
    <path d="M164 91l5 5M172 92l5 5M180 92l5 5M188 92l5 5M164 122l5 -5M172 122l5 -5M180 122l5 -5M188 122l5 -5" stroke="#ffd34d" stroke-width="2.500" stroke-linecap="round"/>
    ${curl(180, 60, 48, 10, -80, '#f0b27a', 6)}${curl(180, 154, 48, -10, 80, '#f0b27a', 6)}${going(28, 107, 92, 107, '#ffb95e', 9)}${going(240, 107, 304, 107, '#ffb95e', 9)}
    ${tg(50, 76, 'てすり', 50, 98, 13.5)}${tg(82, 44, 'うえの くるま', 152, 58, 12.5)}${tg(82, 164, 'したの くるま', 152, 156, 12.5)}
    ${numb(246, 206, 3, 'はさんで こする ちからで おくる', 14.5)}`);

  // ---------- いりこみぐち ----------
  add('esc-hr-inlet', '320 256', 'てすりはわっかになっていて、はしでゆかのちかくのいりこみぐちにもぐってもどる。いりこみぐちにはてやゆびがひきこまれないためのカバーがある', `
    ${bg(256, '#f1e4cf')}${box(0, 0, 320, 8, '#dcc8a8')}${box(0, 196, 320, 60, '#d8bd97')}${box(0, 196, 320, 4, '#c0a077')}
    ${mt('M320 52H150Q112 54 112 92V120Q114 146 140 150H320Z', '#cde2e8')}<path d="M190 140L262 62M214 142L286 64" stroke="${WHITE}" stroke-width="7" opacity=".5"/>
    ${mt('M146 138H320V200H146Q138 200 138 192V146Q138 138 146 138Z', '#a9b8be')}${mt('M146 138H320V146H138Q138 138 146 138Z', '#d3dcdf')}${mt('M138 184H320V200H146Q138 200 138 192Z', '#8496a0')}
    ${belt('M330 50H150Q106 52 106 96V120Q106 162 148 162', 15)}
    <path d="M172 162H306" stroke="${WHITE}" stroke-width="11" stroke-dasharray="12 7" opacity=".55"/>
    <rect x="134" y="146" width="28" height="32" rx="7" fill="#b98d2c"/><rect x="134" y="146" width="24" height="29" rx="6" fill="#ffd34d"/><path d="M139 152V169M145 152V169M151 152V169" stroke="#b98d2c" stroke-width="2.500" stroke-linecap="round"/>
    ${going(256, 32, 196, 32, '#d98a3c', 8)}${curl(148, 104, 62, 190, 128, '#d98a3c', 6)}${going(196, 162, 300, 162, '#d98a3c', 7)}
    ${kid(36, 160, 1.9, { flip: 1, top: '#5f97c4', armN: [[0, -13], [2, -7], [3, -1]] })}
    ${tg(66, 26, 'いりこみぐち', 128, 160, 13)}${tg(230, 194, 'カバー（インレットガード）', 150, 172, 12)}${tg(244, 78, 'てすり', 230, 52, 13)}
    ${band(256, 216, 'てすりは ここから もどる', PLUM, 17)}`);
})();
