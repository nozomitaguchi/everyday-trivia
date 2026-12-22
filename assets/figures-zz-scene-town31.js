// 場面の図：まちのなか その31（トンネルの あかりと れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };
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
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const brk = (d, c = '#f2c230', w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const RED = '#e0703e';
  // ---------- この ファイルの ぶひん ----------
  const NAVY = '#36506b', LAMP = '#fff3bd', OFF = '#79858c';
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  // よこから みた しょうめい。d は ひかりの はば
  const beam = (x, y, y1, d, o = 0.3, c = LAMP) => `<path d="M${x - 5} ${y}H${x + 5}L${x + d} ${y1}H${x - d}Z" fill="${c}" opacity="${o}"/>`;
  const lampS = (x, y, on = 1, c = LAMP) => box(x - 5, y - 4, 10, 4, '#4f5d65') + box(x - 4, y, 8, 3, on ? c : OFF);
  // おくへ つづく トンネル。k は 1メートルの おおきさ。c は トンネルの まんなかの ずれ
  const sec = (vx, vy, k, c = 0) => hs(n1(vx + c * k), n1(vy + 1.5 * k), n1(5 * k), n1(1.8 * k));
  const tube = (vx, vy, K, C, R, c = 0) => K.map((k, i) => `<path d="${sec(vx, vy, k, c)}" fill="${C[i]}"/>`).join('') + K.map((k, i) => { const q = K[i + 1]; return q ? `<path d="M${n1(vx + (c - 5) * k)} ${n1(vy + 1.5 * k)}H${n1(vx + (c + 5) * k)}L${n1(vx + (c + 5) * q)} ${n1(vy + 1.5 * q)}H${n1(vx + (c - 5) * q)}Z" fill="${R[i]}"/>` : ''; }).join('');
  const dash = (vx, vy, L, c = 0, col = WHITE) => `<path d="${L.map(([a, b]) => `M${n1(vx + (c - 0.1) * a)} ${n1(vy + 1.5 * a)}L${n1(vx + (c - 0.1) * b)} ${n1(vy + 1.5 * b)}H${n1(vx + (c + 0.1) * b)}L${n1(vx + (c + 0.1) * a)} ${n1(vy + 1.5 * a)}Z`).join('')}" fill="${col}"/>`;
  const edge = (vx, vy, a, b, c = 0, col = WHITE) => `<path d="${[-3.6, 3.6].map(e => `M${n1(vx + (c + e - 0.1) * a)} ${n1(vy + 1.5 * a)}L${n1(vx + (c + e) * b)} ${n1(vy + 1.5 * b)}L${n1(vx + (c + e + 0.1) * a)} ${n1(vy + 1.5 * a)}Z`).join('')}" fill="${col}"/>`;
  // てんじょうの しょうめい。t は てっぺんからの かくど
  const lampP = (vx, vy, k, t, c = 0, len = 0.13) => { const q = k / (1 + len * k / 10), p = (z, a) => { const r = a * Math.PI / 180; return `${n1(vx + z * (c + 4.75 * Math.sin(r)))} ${n1(vy + z * (-0.3 - 4.75 * Math.cos(r)))}`; }; return `M${p(k, t - 4)}L${p(k, t + 4)}L${p(q, t + 4)}L${p(q, t - 4)}Z`; };
  // k0 から k1 まで n こ、おなじ かんかく
  const span = (k0, k1, n) => [...Array(n)].map((_, i) => 1 / (1 / k0 + (1 / k1 - 1 / k0) * (i + 0.5) / n));
  const lamps = (d, c = LAMP) => `<path d="${d.join('')}" fill="${c}"/>`;
  const RC = '#c9634e', RD = '#a84c39', BC = '#4f8fbf', BD = '#38719c';
  const moon = (x, y, r = 12) => `<path d="M${x + r * 0.3} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${n1(y + r * 0.35)}A${n1(r * 0.85)} ${n1(r * 0.85)} 0 0 1 ${x + r * 0.3} ${y - r}Z" fill="#f2dc8c"/>`;
  const stars = l => `<path d="${l.map(p => `M${p.join(' ')}h.1`).join('')}" stroke="#e8e4c8" stroke-width="2.200" stroke-linecap="round"/>`;

  // ---------- すこしずつ くらく ----------
  {
    const vx = 160, vy = 126, K = [17, 11.6, 8.2, 6, 4.5, 3.4], C = K.map((_, i) => mix('#fbe9a6', '#3b454b', i / 5)), R = K.map((_, i) => mix('#d8cd9c', '#30383d', i / 5));
    const L = [[0, 6], [1, 5], [2, 3], [3, 2], [4, 1]].flatMap(([i, n]) => span(K[i], K[i + 1], n)).flatMap(k => [-38, 38].map(t => lampP(vx, vy, k, t, 0, 0.055)));
    add('tn-step-down', '320 250', 'いりぐちのちかくにしょうめいをたして、おくへいくほどすこしずつくらくする', `
    ${bg(250, '#d9eef4')}${cloud(40, 28, 0.8)}${sun(286, 30, 14)}<path d="M0 150V84Q60 14 150 10Q260 14 320 96V152Z" fill="#8cc17f"/><path d="M150 10Q260 14 320 96V152H230Q244 60 150 10Z" fill="#76ab6c"/>${tree(38, 78, 0.8)}${tree(282, 84, 0.8)}
    ${box(0, 148, 320, 70, '#a9cf95')}<path d="${hs(160, 152, 96, 31)}" fill="#f3f1e8"/><path d="M160 25A96 96 0 0 1 256 121V152H245V121A85 85 0 0 0 160 36Z" fill="#d9d5c9"/>
    ${tube(vx, vy, K, C, R)}${lamps(L, '#fffdf0')}<path d="${L.join('')}" fill="none" stroke="#a08a4a" stroke-width=".5"/>
    <path d="M75 151.500H245L300 216H20Z" fill="none"/><path d="M99 151.500H221L320 208V216H0V208Z" fill="#9aa6ab"/>${edge(vx, vy, 60, 3.4)}${dash(vx, vy, [[56, 38], [28, 21], [17, 14], [11.6, 9.4]])}
    ${shadow(100, 187, 34, 5)}${carF(100, 188, 1.4, RC, RD, true)}
    ${tg(44, 118, 'いりぐち', 88, 108, 13)}${tg(272, 132, 'おく', 165, 114, 13)}
    ${band(250, 212, 'おくへ いくほど すこしずつ くらく', NAVY, 16.5)}`);
  }

  // ---------- 3つの くかん ----------
  add('tn-three-zones', '320 262', 'いりぐちしょうめいは、きょうかいぶ、いこうぶ、かんわぶの3つのくかん', `
    <linearGradient id="tn-three-zones-g"><stop offset=".25" stop-color="#fbe9a6"/><stop offset=".61" stop-color="#77806f"/><stop offset="1" stop-color="#4a555b"/></linearGradient>
    ${bg(262, '#d3e8ee')}<path d="M34 60Q60 14 130 12T320 6V60Z" fill="#7dac73"/><path d="M48 60Q74 28 134 24T320 18V60Z" fill="#b99a76"/>
    <path d="M0 40H320V104H0Z" fill="url(#tn-three-zones-g)"/>${box(0, 40, 54, 64, '#d3e8ee')}<path d="M0 104V84Q26 74 54 82V104Z" fill="#a9cf95"/>${box(56, 36, 264, 7, '#d5dadb')}${box(48, 28, 10, 78, '#ece8dc')}
    ${[66, 76, 86, 96, 106, 116, 129, 144, 162, 183, 208, 240, 282].map(x => lampS(x, 47)).join('')}
    ${box(0, 103, 320, 9, '#6f7b82')}${car(27, 106, 0.62, RC, RD)}${box(95, 88, 17, 16, '#8a5f42')}${box(95, 88, 5, 16, '#6b4630')}
    ${box(0, 112, 320, 150, '#36424a')}<path d="M56 180V124H122L218 164L320 174V180Z" fill="#f2cf6b"/><path d="M56 124H122L218 164L320 174" stroke="#fff3bd" stroke-width="3" fill="none"/><path d="M122 40V240M218 40V240" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="4 4"/>${box(52, 179, 268, 2.500, WHITE)}
    ${T(4, 136, 'あかるさ', 11.6, '#fff3bd', 'start', 700)}
    ${[[81, 'きょうかいぶ', 'みわける'], [170, 'いこうぶ', 'くらく'], [269, 'かんわぶ', 'おくに つなぐ']].map(([x, a, b]) => B(x, 202, a, '#f2cf6b', a.length > 5 ? 11.8 : 15) + T(x, 224, b, 13, WHITE)).join('')}
    ${T(160, 251, 'いりぐち しょうめいは 3つの くかん', 13, '#d3e8ee', 'middle', 700)}`);

  // ---------- 10メートルの さきから ----------
  // 1メートル＝10.8
  add('tn-start-10m', '320 238', 'ながさ50メートルいじょうのトンネルにつける。いりぐちから10メートルほどはそとのひかりがはいるので、そこからしょうめいがはじまる', `
    ${bg(238, '#d3e8ee')}${sun(26, 28, 14)}<path d="M50 90Q70 22 140 20T320 14V90Z" fill="#7dac73"/><path d="M64 90Q82 36 142 32T320 26V90Z" fill="#b99a76"/>
    <path d="M0 158V136Q30 122 62 134V158Z" fill="#a9cf95"/>${box(62, 84, 258, 74, '#57636b')}
    <path d="M62 84L170 158H62Z" fill="#fbe9a6" opacity=".85"/><path d="M62 84H112L190 158H170Z" fill="#fbe9a6" opacity=".3"/>
    ${[178, 199, 220, 241, 262, 283, 304].map(x => beam(x, 95, 158, 24, 0.24) + lampS(x, 93)).join('')}
    ${box(62, 80, 258, 7, '#d5dadb')}${box(54, 70, 11, 90, '#ece8dc')}${box(61, 87, 4, 73, '#c3beb0')}
    ${box(0, 157, 320, 45, '#6f7b82')}${box(0, 157, 320, 3, '#cfd4d2')}${car(100, 163, 0.8, RC, RD)}${going(134, 143, 162, 143, RED, 6)}
    ${brk('M65 176H170M65 170V182M170 170V182', '#f2c230', 3)}${T(117, 195, '10メートル', 13.5, WHITE, 'middle', 700)}
    ${tg(192, 54, '50メートル いじょうの トンネル', null, null, 12.5)}${tg(250, 185, 'ここから しょうめい', 178, 97, 12)}${tg(38, 112, 'ひかり', 84, 116, 12)}
    ${band(238, 202, 'いりぐちは そとの ひかりが とどく', NAVY, 16)}`);

  // ---------- あかるさの ひょう ----------
  {
    const row = (y, v, a, b, bs) => `${box(0, y, 320, 54, y % 2 ? '#4a555b' : '#57636b')}<circle cx="36" cy="${y + 27}" r="21" fill="#d0533f"/><circle cx="36" cy="${y + 27}" r="15.500" fill="${WHITE}"/>${B(36, y + 33, v, '#2f5f92', v.length > 2 ? 14 : 17)}
    <rect x="68" y="${y + 8}" width="${n1(a * 1.7)}" height="22" fill="#fbdf7c"/><rect x="68" y="${y + 8}" width="${n1(a * 1.7)}" height="7" fill="#fff3bd"/><rect x="68" y="${y + 34}" width="${n1(b * 1.7)}" height="13" fill="#b9c3c7"/>${T(n1(74 + a * 1.7), y + 24, `いりぐち ${a}`, 12.5, '#fff3bd', 'start', 700)}${T(n1(74 + b * 1.7), y + 45, `おく ${bs}`, 12.5, '#dfe6e8', 'start', 700)}`;
    add('tn-luminance-table', '320 238', '100キロのみちは、いりぐちのいちばんあかるいところが95、おくは9.0。60キロは58と2.3、40キロは29と1.5', `
    ${bg(238, '#57636b')}${box(0, 0, 320, 36, NAVY)}${B(160, 23.5, 'みちの あかるさ（そとが 3300の とき）', WHITE, 14)}
    ${row(37, '100', 95, 9, '9.0')}${row(92, '60', 58, 2.3, '2.3')}${row(147, '40', 29, 1.5, '1.5')}<path d="M68 36V201" stroke="${WHITE}" stroke-width="2"/>
    ${band(238, 202, 'いりぐちは おくより ずっと あかるい', '#6b4a33', 15.5)}`);
  }

  // ---------- はやい みちほど ながい ----------
  {
    // 1メートル＝0.58
    const row = (y, s, m, c, d, l) => { const w = n1(m * 0.58); return `${box(0, y, 320, 58, '#cfe5ea')}<path d="M72 ${y + 18}Q90 ${y} 130 ${y + 3}T320 ${y + 1}V${y + 20}H72Z" fill="#7dac73"/>${box(78, y + 14, 242, 36, '#4a555b')}${box(82, y + 14, w, 36, l)}${[...Array(Math.round(w / 14))].map((_, i) => lampS(n1(89 + i * 14), y + 19)).join('')}${box(78, y + 11, 242, 5, '#d5dadb')}${box(74, y + 5, 8, 46, '#ece8dc')}${box(0, y + 49, 320, 9, '#6f7b82')}${car(36, y + 53, 0.72, c, d)}${B(36, y + 20, s, INK, 13)}${brk(`M83.500 ${y + 44}H${n1(80.5 + w)}M83.500 ${y + 40}V${y + 48}M${n1(80.5 + w)} ${y + 40}V${y + 48}`, '#b5542a', 2.5)}${m > 200 ? B(n1(82 + w / 2), y + 37, `${m}メートル`, INK, 13) : B(n1(82 + w + 47), y + 37, `${m}メートル`, WHITE, 13)}`; };
    add('tn-length-speed', '320 212', 'いりぐちしょうめいのながさは、100キロで340メートル、60キロで220メートル、40キロで130メートル。はやいみちほどながい', `
    ${row(0, '100キロ', 340, RC, RD, '#fbe08a')}${row(58, '60キロ', 220, BC, BD, '#e6cf88')}${row(116, '40キロ', 130, '#5f9f7f', '#47805f', '#c9b988')}
    ${band(212, 174, 'はやい みちほど ながく あかるく', NAVY, 16.5)}`);
  }

  // ---------- 150メートル てまえ ----------
  add('tn-outdoor-150m', '320 238', 'そとのあかるさは、いりぐちの150メートルてまえ、たかさ1.5メートルからいりぐちをみたときのあかるさできめる', `
    ${bg(238, '#d3e8ee')}${sun(30, 28, 14)}${cloud(112, 30, 0.9)}<path d="M0 158V136Q60 110 130 134T320 120V158Z" fill="#b5d2a8"/>
    <path d="M170 158Q200 40 262 30Q300 28 320 44V158Z" fill="#7dac73"/><path d="M262 30Q300 28 320 44V158H296Q304 80 262 30Z" fill="#669660"/>${tree(210, 80, 0.6)}${tree(304, 58, 0.7)}
    <path d="M76 134L262 46A60 60 0 0 1 262 158Z" fill="#f2cf6b" opacity=".38"/><path d="M76 134L262 46M76 134L262 158" stroke="#e0a53c" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="${hs(262, 160, 32, 24)}" fill="#f3f1e8"/>${deep(262, 160, 26, 24)}<path d="${hs(262, 160, 26, 24)}" fill="#1d2225" opacity=".72"/>
    ${box(0, 157, 320, 45, '#8d999e')}${box(0, 157, 320, 3, '#cfd4d2')}
    <path d="M62 138L54 160M62 138L70 160M62 138V159" stroke="#4a4f52" stroke-width="2.600" stroke-linecap="round"/><rect x="50" y="127" width="22" height="13" rx="3" fill="#4f7fa8"/><path d="M72 129h5v9h-5z" fill="#2b3236"/>
    ${person(28, 161, 1.02, { top: '#e09d62' })}${brk('M88 134V158M84 134H92M84 158H92', '#b5542a', 2.5)}
    ${brk('M62 172H230M62 166V178M230 166V178', '#f2c230', 3)}${B(146, 194, '150メートル てまえ', WHITE, 14)}
    ${tg(70, 92, 'たかさ 1.5メートル', 88, 146, 12)}${tg(262, 87, 'いりぐち', null, null, 12.5)}
    ${band(238, 202, 'ここから みた あかるさで きめる', NAVY, 16)}`);

  // ---------- はれ・くもり・よる ----------
  {
    const p = (x, sky, hill, hd, n, inn, top, a, b, night) => `<g transform="translate(${x} 0)">${box(0, 0, 106, 178, sky)}${top}<path d="M0 146V96Q18 54 54 50Q92 54 106 100V146Z" fill="${hill}"/><path d="M54 50Q92 54 106 100V146H86Q92 80 54 50Z" fill="${hd}"/><path d="${hs(53, 150, 41, 36)}" fill="${night ? '#8d97a0' : '#f3f1e8'}"/><path d="${hs(53, 150, 35, 36)}" fill="${inn}"/><path d="${hs(53, 136, 15, 16)}" fill="#3b454b"/><path d="M18 150L38 136H68L88 150Z" fill="${night ? '#2b3338' : '#77807e'}"/>
    <path d="${[-44, -9, -62, -26].flatMap(t => [t, -t]).map((t, i) => { const r = t * Math.PI / 180; return `M${n1(53 + 29 * Math.sin(r))} ${n1(114 - 29 * Math.cos(r))}h.1`; }).slice(0, n).join('')}" stroke="#fffdf0" stroke-width="7" stroke-linecap="round"/><path d="${[-44, -9, -62, -26].flatMap(t => [t, -t]).map(t => { const r = t * Math.PI / 180; return `M${n1(53 + 29 * Math.sin(r))} ${n1(114 - 29 * Math.cos(r))}h.1`; }).slice(n).join('')}" stroke="#66727a" stroke-width="5.500" stroke-linecap="round"/>
    <path d="M12 150H94L106 178H0Z" fill="${night ? '#49545b' : '#8d999e'}"/><path d="M52 153h2l1 8h-4zM50.500 167h5l1 11h-7z" fill="${WHITE}"/>${tg(53, 22, a, null, null, 13)}${box(0, 178, 106, 40, '#36424a')}${B(53, 195, b, '#fbdf7c', 18)}${T(53, 211, 'パーセント', 12, WHITE)}</g>`;
    add('tn-dimming', '320 254', 'いりぐちのしょうめいは、はれが100、くもりが50、よるは0。そとのあかるさでじどうできりかわる', `
    ${bg(254, WHITE)}${p(0, '#cfe8f1', '#8cc17f', '#76ab6c', 8, '#f7e39a', sun(90, 48, 9), 'はれ', '100', 0)}${p(107, '#c3cdd1', '#84ab7c', '#71986a', 4, '#b0a980', cloud(26, 46, 0.8, '#98a5ab') + cloud(86, 50, 0.7, '#aab5ba'), 'くもり', '50', 0)}${p(214, '#27354a', '#3b5a4c', '#30493f', 0, '#2a3237', moon(88, 48, 9) + stars([[14, 44], [28, 56], [70, 40]]), 'よる', '0', 1)}
    ${band(254, 217, 'そとに あわせて じどうで かわる', NAVY, 16.5)}`);
  }

  // ---------- よる ----------
  add('tn-night', '320 230', 'よるはそとのほうがくらいので、いりぐちのしょうめいはけす。おくのしょうめいもへらすことがある', `
    ${bg(230, '#1f2c40')}${moon(28, 28, 13)}${stars([[60, 18], [84, 40], [14, 66], [120, 14], [30, 90], [250, 10], [300, 18]])}<path d="M42 90Q66 34 140 30T320 26V90Z" fill="#3b5a4c"/><path d="M56 90Q78 46 142 42T320 38V90Z" fill="#6b5a48"/>
    <path d="M0 156V128Q24 116 54 126V156Z" fill="#30493f"/>${box(54, 82, 266, 74, '#333d43')}
    ${[104, 188, 260].map(x => beam(x, 93, 156, 30, 0.34)).join('')}
    ${[68, 80, 92, 116, 128, 140, 152, 224, 296].map(x => lampS(x, 91, 0)).join('')}${[104, 188, 260].map(x => lampS(x, 91)).join('')}
    ${box(54, 78, 266, 7, '#9aa5aa')}${box(46, 68, 11, 90, '#a9b0b3')}
    ${box(0, 155, 320, 41, '#3f4a51')}${box(0, 155, 320, 3, '#7d898f')}<path d="M0 178H320" stroke="#aab4b7" stroke-width="2.500" stroke-dasharray="16 12"/>
    <path d="M42 149L112 140V160L42 153Z" fill="#fbeeb4" opacity=".45"/>${car(20, 163, 0.78, RC, RD)}
    ${tg(98, 58, 'いりぐちは けす', 116, 93, 13)}${tg(248, 58, 'おくは へらす', 224, 93, 13)}
    ${band(230, 194, 'よるは そとの ほうが くらい', '#36506b', 17)}`);

  // ---------- しろい あな ----------
  {
    const vx = 160, vy = 122, K = [42, 27, 19, 14.5, 11.5], C = ['#3d474d', '#465157', '#515c62', '#606b70', '#7b8586'], R = ['#343d43', '#3c464c', '#4a5459', '#666f72'];
    const far = [-34, 34].flatMap(t => span(26, 11.8, 7).map(k => lampP(vx, vy, k, t, 0, 0.05)));
    add('tn-white-hole', '320 238', 'いっぽうつうこうのトンネルでは、でぐちがしろくまぶしいあなにみえ、まえのくるまがくろいかげになる', `
    <clipPath id="tn-white-hole-c"><rect width="320" height="202"/></clipPath><radialGradient id="tn-white-hole-g"><stop offset=".4" stop-color="#fffef6"/><stop offset="1" stop-color="#fffef6" stop-opacity="0"/></radialGradient>
    ${bg(238, '#343d43')}<g clip-path="url(#tn-white-hole-c)">${tube(vx, vy, K, C, R)}<path d="${sec(vx, vy, 11.5)}" fill="#fffef6"/>${edge(vx, vy, 60, 11.5, 0, '#c9d1d2')}${dash(vx, vy, [[52, 38], [30, 24], [20, 17]], 0, '#c9d1d2')}${lamps(far, '#fff3bd')}
    <circle cx="160" cy="98" r="96" fill="url(#tn-white-hole-g)" opacity=".75"/><path d="M103 139H217L250 176H70Z" fill="#fffef6" opacity=".22"/>
    ${at(126, 160, 0, 1.15, `<path d="M-19 -5h8v5h-8zM11 -5h8v5h-8zM-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="#14171a"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#4a5358"/>`)}</g>
    ${B(168, 88, 'まぶしい', '#8a6a1f', 17)}${tg(160, 16, 'でぐちの てまえ 80メートルに しょうめい', 189, 62, 12)}${tg(48, 186, 'くろい かげ', 112, 146, 13)}
    ${band(238, 202, 'でぐちが しろい あなに みえる', '#6b4a33', 16.5)}`);
  }

  // ---------- オレンジの ひかり ----------
  {
    const vx = 176, vy = 118, c = 1.2, K = [40, 25, 16.5, 11.5, 8, 5.6], C = ['#d98a3a', '#c97a30', '#b96c2a', '#a86026', '#965422', '#7f461e'], R = ['#a3602a', '#985827', '#8c5024', '#7f4821', '#73411e'];
    const L = [-40, 40].flatMap(t => span(32, 5.8, 9).map(k => lampP(vx, vy, k, t, c, 0.06)));
    add('tn-sodium', '320 242', 'むかしのトンネルはオレンジいろのナトリウムランプがおおかった。すくないでんきでたくさんひかり、きりでもひかりがとおりやすい', `
    <clipPath id="tn-sodium-c"><rect width="320" height="206"/></clipPath>${bg(242, '#a3602a')}<g clip-path="url(#tn-sodium-c)">${box(0, 0, 320, 206, '#d98a3a')}<path d="M${n1(vx + (c - 5) * 60)} 208L${n1(vx + (c - 5) * 39)} 176.500H330V208Z" fill="#a3602a"/>${tube(vx, vy, K, C, R, c)}<path d="${sec(vx, vy, 5.6, c)}" fill="#5e3a22"/>${edge(vx, vy, 60, 5.6, c, '#ffd9a0')}${dash(vx, vy, [[56, 40], [31, 23], [18, 14.5], [11.5, 9.5]], c, '#ffd9a0')}
    ${lamps(L, '#ffe3a3')}<path d="${L.join('')}" stroke="#ffc25e" stroke-width="2" fill="none"/>
    <g fill="#ffe0b0" opacity=".34"><path d="M96 122Q104 106 124 112Q138 98 158 108Q180 98 196 112Q220 106 226 122Q220 136 196 131Q170 140 150 131Q118 138 96 122Z"/><path d="M200 146Q212 132 234 138Q256 128 276 142Q288 158 262 158Q232 164 210 158Q196 156 200 146Z"/></g>
    ${carF(136, 184, 1.35, '#a8602c', '#874a20', true)}</g>
    ${tg(62, 28, 'ナトリウムランプ', 137, 49, 12.5)}${tg(240, 106, 'きりでも とおる', 204, 121, 12.5)}
    ${band(242, 206, 'すくない でんきで よく ひかる', '#7a4320', 16.5)}`);
  }

  // ---------- LED へ ----------
  {
    const p = (x, wall, dk, lamp, glow, yr, nm, fit) => `<g transform="translate(${x} 0)">${box(0, 0, 106, 142, '#8f7252')}<path d="${hs(53, 142, 49, 50)}" fill="#d9d5c9"/><path d="${hs(53, 142, 44, 50)}" fill="${wall}"/><path d="M29 66L4 142H102L77 66Z" fill="${glow}" opacity=".45"/><path d="${hs(53, 118, 17, 18)}" fill="${dk}"/><path d="M36 118H70L97 142H9Z" fill="${dk}"/><path d="M52 122h2l1 6h-4zM51 132h4l1 10h-6z" fill="${WHITE}"/>${fit}${carF(34, 139, 0.62, lamp ? '#a8602c' : RC, lamp ? '#874a20' : RD, true)}<rect x="4" y="5" width="98" height="21" rx="5" fill="#36424a"/>${B(53, 20.5, yr, WHITE, 14)}${T(53, 160, nm, 12, INK, 'middle', 700)}</g>`;
    const coin = (x, y, n) => [...Array(n)].map((_, i) => { const X = x + (i % 5) * 16, Y = y + (i > 4 ? 0 : 17); return `<circle cx="${X}" cy="${Y}" r="7.500" fill="#c4972c"/><circle cx="${X}" cy="${Y - 1}" r="7" fill="#f2c94f"/><circle cx="${X}" cy="${Y - 1}" r="4" fill="#e0b03a"/>`; }).join('');
    add('tn-led', '320 262', '2008ねん、かんえつトンネルのしょうめいはけいこうとうにかわり、でんきだいはやく30パーセントへるみこみ。いまはLEDがおおい', `
    ${bg(262, '#ece0c4')}
    ${p(0, '#c97a30', '#8c5024', 1, '#ffb347', 'むかし', 'ナトリウムランプ', box(24, 60, 16, 6, '#ffe3a3') + box(66, 60, 16, 6, '#ffe3a3'))}${p(107, '#98a3a5', '#5f6b72', 0, '#f4faf6', '2008ねん', 'けいこうとう', box(18, 58, 26, 8, '#5f6b72') + box(20, 60, 22, 3, WHITE) + box(62, 58, 26, 8, '#5f6b72') + box(64, 60, 22, 3, WHITE))}${p(214, '#a9b5b8', '#66737a', 0, '#fdfffb', 'いま', 'エルイーディー', box(22, 58, 20, 8, '#4a555b') + box(64, 58, 20, 8, '#4a555b') + `<path d="M25.500 62.500h13.500M67.500 62.500h13.500" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="0 4.400"/>`)}
    <path d="M105 0h3v142h-3zM212 0h3v142h-3z" fill="${WHITE}"/>
    ${coin(21, 182, 10)}${coin(128, 182, 7)}${going(99, 190, 114, 190, RED, 5)}<circle cx="106.500" cy="84" r="10" fill="${WHITE}"/><circle cx="213.500" cy="84" r="10" fill="${WHITE}"/>${going(99, 84, 114, 84, RED, 5)}${going(206, 84, 221, 84, RED, 5)}
    ${B(264, 187, 'でんきだい', '#8a4a26', 13)}${B(264, 206, 'やく 3わり へる', '#8a4a26', 13)}
    ${band(262, 217, 'でんきだい やく 30パーセント へる みこみ', NAVY, 14.5)}`);
  }

  // ---------- いろの みえかた ----------
  {
    const p = (x, o) => { const [w, d, r, l, a, ad, b, bd, rg, bl, gl] = o; return `<g transform="translate(${x} 0)"><rect width="159" height="186" fill="${w}"/><path d="M0 40H159M0 74H159" stroke="${d}" stroke-width="2"/>${box(0, 0, 159, 14, d)}${[30, 80, 130].map(X => `<path d="M${X - 14} 19H${X + 14}L${X + 38} 186H${X - 38}Z" fill="${gl}" opacity=".22"/>` + box(X - 14, 13, 28, 6, l)).join('')}${box(0, 128, 159, 58, r)}${box(0, 126, 159, 4, d)}
    ${box(77, 62, 4, 66, d)}<circle cx="79" cy="66" r="21" fill="${rg}"/><circle cx="79" cy="66" r="15" fill="${l}"/>${B(79, 72.5, '40', bl, 17)}
    ${carF(40, 172, 1.45, a, ad)}${carF(119, 172, 1.45, b, bd)}</g>`; };
    add('tn-color-compare', '320 224', 'オレンジのひかりのなかではくるまのいろがみわけにくい。しろいひかりではいろがそのままみえる', `
    ${bg(224, WHITE)}${p(0, ['#c97f38', '#a8652a', '#8f5526', '#ffe0a0', '#8a5228', '#6f4020', '#80502c', '#673f22', '#a0602c', '#7d4a24', '#ffcf80'])}${p(161, ['#9ba7ab', '#7e8b91', '#5f6b72', WHITE, RC, RD, BC, BD, '#d0533f', '#2f5f92', WHITE])}
    ${tg(79, 32, 'にて みえる', null, null, 13)}${tg(241, 32, 'いろが わかる', null, null, 13)}
    ${cap2(224, 184, 'オレンジの ひかり', 'しろい ひかり', '#7a4320', NAVY, 15)}`);
  }

  // ---------- ならべかた ----------
  {
    const top = (x, y, r, c, d) => at(x, y, r, 1, `<rect x="-13" y="-6" width="27" height="13" rx="4" fill="#2b3236" opacity=".25"/><rect x="-14" y="-6.500" width="27" height="12" rx="4" fill="${c}"/><path d="M3 -5Q7 0 3 4L-1 3.500V-4.500ZM-11 -4.500H-8V3.500H-11Z" fill="#cfe3ea"/><path d="M11 -5h2v3h-2zM11 1h2v3h-2z" fill="#fbeeb4"/>`);
    const p = (x, y, nm, l) => `<g transform="translate(${x} ${y})">${box(0, 0, 156, 74, '#a9b3b7')}${box(0, 9, 156, 56, '#57636b')}<path d="M0 37H156" stroke="${WHITE}" stroke-width="2" stroke-dasharray="11 8"/>${l.map(([a, b]) => `<ellipse cx="${a}" cy="${b < 20 ? 19 : b > 50 ? 55 : 37}" rx="${17}" ry="${b > 20 && b < 50 ? 17 : 10}" fill="#fff3bd" opacity=".4"/>`).join('')}${top(66, 23, 0, RC, RD)}${top(96, 51, 180, BC, BD)}${l.map(([a, b]) => `<rect x="${a - 8}" y="${b - 3.5}" width="16" height="7" rx="2" fill="#fffdf0" stroke="#c4972c" stroke-width="1.500"/>`).join('')}${B(78, 93, nm, INK, 14)}</g>`, X = [18, 58, 98, 138];
    add('tn-layout', '320 238', 'しょうめいのならべかたは、むかいあわせ、ちどり、まんなか、かたがわの4つ', `
    ${bg(238, '#e2d5b8')}${p(0, 0, 'むかいあわせ', X.flatMap(a => [[a, 5], [a, 69]]))}${p(164, 0, 'ちどり', X.map((a, i) => [a, i % 2 ? 69 : 5]))}${p(0, 101, 'まんなか', X.map(a => [a, 37]))}${p(164, 101, 'かたがわ', X.map(a => [a, 5]))}
    ${band(238, 203, 'うえから みた しょうめいの ならべかた', NAVY, 15.5)}`);
  }

  // ---------- カウンタービーム ----------
  {
    const lm = x => `<path d="M${x - 7} 50H${x + 7}V56L${x - 6} 61Z" fill="#4f5d65"/><path d="M${x - 6} 61L${x + 7} 56L${x + 6} 59L${x - 5} 64Z" fill="${LAMP}"/>`;
    const bm = x => `<path d="M${x - 6} 62L${x + 6} 58L${x - 28} 158H${x - 92}Z" fill="${LAMP}" opacity=".3"/>`;
    add('tn-counter-beam', '320 246', 'カウンタービームは、くるまのすすむむきとぎゃくにひかりをあてる。まえのしょうがいぶつのてまえのめんがくらく、くろいかげでみつけやすい', `
    ${bg(246, '#57636b')}${box(0, 0, 320, 44, '#b99a76')}${rock([[40, 14, 7], [286, 18, 7]])}${box(0, 42, 320, 8, '#d5dadb')}
    <clipPath id="tn-counter-beam-c"><rect y="50" width="320" height="108"/></clipPath><g clip-path="url(#tn-counter-beam-c)">${[118, 206, 294, 382].map(bm).join('')}</g>
    ${box(0, 156, 320, 54, '#a39f86')}${box(0, 156, 320, 3, '#e6dcae')}
    <path d="M186 158H206V166H174Z" fill="#4a4c48"/><path d="M206 124H240V166H206Z" fill="#c99a5c"/><path d="M206 124L212 116H246L240 124Z" fill="#fbe9a6"/><path d="M240 124L246 116V158L240 166Z" fill="#f0cf8c"/>${box(196, 124, 10, 42, '#17191b')}<path d="M196 124L202 116H212L206 124Z" fill="#17191b"/>
    ${[118, 206, 294].map(lm).join('')}${car(40, 168, 1.05, RC, RD)}${going(76, 140, 106, 140, RED, 7)}
    ${going(180, 76, 156, 116, '#f2c230', 6)}${going(268, 76, 253, 101, '#f2c230', 6)}
    ${tg(78, 82, 'ひかりは ぎゃくむき', 163, 104, 12.5)}
    ${tg(148, 194, 'てまえが くらい', 200, 150, 13)}
    ${band(246, 210, 'くろい かげで みつかる', NAVY, 17)}`);
  }

  // ---------- かぞえて みよう ----------
  {
    const vx = 172, vy = 116, c = 1.75, K = [44, 27, 17, 11, 7, 4.6], C = K.map((_, i) => mix('#e9d9a2', '#3f494f', i / 5)), R = K.map((_, i) => mix('#a39d80', '#343d42', i / 5));
    const rows = (k0, k1, n, as) => as.flatMap(t => span(k0, k1, n).map(k => lampP(vx, vy, k, t, c, 0.045)));
    const L = [...rows(38, 13, 7, [-48, -32, 32, 48]), ...rows(12, 4.8, 4, [-40, 40])];
    add('tn-look-count-lights', '320 270', 'ひるにトンネルにはいるとき、いりぐちのしょうめいのかずと、おくのしょうめいのかずをくらべる', `
    <clipPath id="tn-look-count-lights-c"><rect width="320" height="170"/></clipPath>${bg(270, '#4a555b')}<g clip-path="url(#tn-look-count-lights-c)">${box(0, 0, 320, 170, '#e9d9a2')}${tube(vx, vy, K, C, R, c)}<path d="${sec(vx, vy, 4.6, c)}" fill="#2f373c"/>${edge(vx, vy, 60, 4.6, c)}${dash(vx, vy, [[36, 25], [18, 14], [10.5, 8.6]], c)}${lamps(L, '#fffdf0')}<path d="${L.join('')}" stroke="#a08a4a" stroke-width=".7" fill="none"/></g>
    <path d="M0 0H22L4 166H0ZM320 0H298L316 166H320Z" fill="#36424a"/><path d="M0 160Q160 138 320 160V226H0Z" fill="#4a555b"/><path d="M0 160Q160 138 320 160V167Q160 145 0 167Z" fill="#6b7880"/>
    <circle cx="232" cy="186" r="27" fill="none" stroke="#2b3236" stroke-width="7"/><path d="M207 186H257" stroke="#2b3236" stroke-width="6"/>
    ${back(88, 263, 2.2, { top: '#e0b040', arm: [[-8.6, -13.5], [17, -36]] })}${back(232, 259, 2.2, { top: '#5f97c4', hair: '#3a3833', arm: [[-11, -30], [11, -30]] })}
    ${tg(66, 52, 'いりぐち', 129, 40, 13)}${tg(278, 104, 'おく', 203, 87, 13)}
    ${box(0, 222, 320, 48, NAVY)}${B(160, 242, 'どこから へるかな？', WHITE, 16.5)}${T(160, 261, 'のって いる ひとが みる', 12.5, '#dfe9ee')}`);
  }

  // ---------- ひると よる ----------
  {
    const w = (id, x, sky, hill, hd, wall, inn, on, sun0, nt) => `<clipPath id="tn-look-day-night-${id}"><rect x="${x}" y="14" width="140" height="138" rx="14"/></clipPath><rect x="${x - 8}" y="6" width="156" height="154" rx="20" fill="#a3b0b6"/><g clip-path="url(#tn-look-day-night-${id})"><g transform="translate(${x} 14)">${box(0, 0, 140, 138, sky)}${sun0}<path d="M0 118V62Q30 14 72 10Q114 14 140 66V118Z" fill="${hill}"/><path d="M72 10Q114 14 140 66V118H112Q120 40 72 10Z" fill="${hd}"/><path d="${hs(70, 118, 53, 32)}" fill="${nt ? '#8d97a0' : '#f3f1e8'}"/><path d="${hs(70, 118, 46, 32)}" fill="${wall}"/><path d="${hs(70, 106, 28, 26)}" fill="${inn}"/><path d="${hs(70, 100, 14, 16)}" fill="#343d42"/>
    <path d="${[0, 1].flatMap(j => [-60, -36, -12, 12, 36, 60].map(t => { const r = t * Math.PI / 180, q = [39, 24][j], cy = [86, 80][j]; return `M${n1(70 + q * Math.sin(r))} ${n1(cy - q * Math.cos(r))}h.1`; })).join('')}" stroke="${on}" stroke-width="6.500" stroke-linecap="round"/>${box(0, 117, 140, 24, hill)}<path d="M24 118H116L136 140H4Z" fill="${nt ? '#3f4a51' : '#8d999e'}"/><path d="M69 121h2l1 5h-4zM67.500 130h5l1 8h-7z" fill="${WHITE}"/></g></g>`;
    add('tn-look-day-night', '320 258', 'おなじトンネルをよるにとおったら、いりぐちのしょうめいがついているかきえているかをみる', `
    ${bg(258, '#e6d9bd')}${box(0, 160, 320, 12, '#c3b594')}${box(0, 160, 320, 4, '#f3e6d6')}
    ${w('a', 14, '#cfe8f1', '#8cc17f', '#76ab6c', '#f0dc9a', '#a39d80', '#fffdf0', sun(126, 33, 8), 0)}${w('b', 166, '#27354a', '#3b5a4c', '#30493f', '#3a444a', '#333c42', '#7d8990', moon(125, 34, 8) + stars([[12, 20], [30, 12], [98, 8]]), 1)}
    ${B(236, 118, '？', '#fbeeb4', 30)}
    ${back(84, 220, 1.5, { top: '#e0b040' })}${back(236, 220, 1.5, { top: '#5f97c4', hair: '#3a3833' })}<path d="M50 198Q50 188 60 188H108Q118 188 118 198V226H50ZM202 198Q202 188 212 188H260Q270 188 270 198V226H202Z" fill="#5f7f9c"/><path d="M50 198Q50 188 60 188H108Q118 188 118 198V200H50ZM202 198Q202 188 212 188H260Q270 188 270 198V200H202Z" fill="#7f9db6"/>
    ${tg(76, 28, 'ひる：いっぱい', null, null, 12.5)}${tg(226, 28, 'よる：ついてる？', null, null, 12.5)}
    ${band(258, 220, 'オレンジの ひかりも さがす', NAVY, 17)}`);
  }

  // ---------- れきしの ひと ----------
  // しょうめんを むいた むかしの ひと。robe は ふくの すその ながさ（0 が くつまで）
  const old = (x, y, s, o = {}) => { const { robe = -4, top = '#7f9db6', bottom = '#5a5f70', coat = '', beard = '', hat = '', sash = '' } = o, L = robe != null; return person(x, y, s, { ...o, bottom }) + at(x, y, 0, s, `${L ? `<path d="M-7 -14H7L8.500 ${robe}Q0 ${robe + 1.5} -8.500 ${robe}Z" fill="${top}"/><path d="M3 -14H7L8.500 ${robe}Q6 ${robe + 1} 4 ${robe + 1}Z" fill="${INK}" opacity=".12"/>` : ''}${coat ? `<path d="M-5 -24L-7.200 -20L-7.600 -8H-3L-1 -17L-3 -24ZM5 -24L7.200 -20L7.600 -8H3L1 -17L3 -24Z" fill="${coat}"/><path d="M-3 -23.500H3L1.500 -21H-1.500Z" fill="${WHITE}"/>` : ''}${sash ? `<path d="M-7.200 -15.500H7.200V-12.500H-7.200Z" fill="${sash}"/>` : ''}${beard ? `<path d="M-8 -29Q-8 -21.500 0 -20.500T8 -29Q6 -25.500 3 -26.200Q0 -27.400 -3 -26.200Q-6 -25.500 -8 -29Z" fill="${beard}"/>` : ''}${hat === 'top' ? '<path d="M-7 -37L-7.500 -50H7.500L7 -37Z" fill="#3a3f45"/><path d="M-7 -40H7V-37H-7Z" fill="#6b7276"/><path d="M-11 -38H11V-35.500H-11Z" fill="#2b2f33"/>' : hat === 'straw' ? '<path d="M-14 -35L0 -45L14 -35Z" fill="#d9bd82"/><path d="M0 -45L14 -35H5Z" fill="#c2a262"/>' : hat === 'bun' ? '<path d="M-2 -44Q0 -47 2 -44L1.500 -40H-1.500Z" fill="#3a3430"/>' : ''}`); };
  // よこむきの ひと。すそを かさねる
  const side = (x, y, s, f, o = {}) => kid(x, n1(y - 19 * s), s, { ...o, flip: f }) + (o.hem != null ? at(x, y, 0, s, `<g transform="scale(${f} 1)"><path d="M-5.200 -24H5.700L${n1(6 + o.hem * 0.2)} ${n1(-19 + o.hem)}H${n1(-6 - o.hem * 0.2)}Z" fill="${o.top}"/><path d="M-5.200 -24H-2L${n1(-3 - o.hem * 0.1)} ${n1(-19 + o.hem)}H${n1(-6 - o.hem * 0.2)}Z" fill="${INK}" opacity=".12"/><path d="M-5.300 -23H5.700V-20.500H-5.300Z" fill="${o.sash || INK}" opacity=".7"/></g>`) : '');
  // つるはし。にぎる ところが 原点で、さきは みぎうえ
  const pick = (x, y, s, r, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s}) rotate(${r})"><path d="M0 4V-22" stroke="#a5713f" stroke-width="3" stroke-linecap="round"/><path d="M-9 -17Q0 -25 13 -17L13.500 -15.500Q0 -20 -9 -14.500Z" fill="#6f7f88"/></g>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;

  // ---------- ごてんば まわり ----------
  add('tn-hist-detour', '320 246', 'トンネルができるまえ、とうかいどうせんはきゅうなさかのあるごてんばまわりをはしっていた', `
    ${bg(246, '#cfe5ea')}${cloud(40, 30, 0.8)}${mt('M0 120Q40 74 90 86T190 78T320 104V210H0Z', '#b5d2c4')}
    ${mt('M44 178Q76 130 104 104Q132 58 162 54Q196 58 220 104Q250 136 282 178Z', '#7dac73')}${mt('M162 54Q196 58 220 104Q250 136 282 178H204Q210 104 162 54Z', '#669660')}${box(0, 172, 320, 34, '#a9cf95')}${mt('M0 206V196Q160 178 320 196V206Z', '#8fbf8a')}
    ${tree(120, 118, 0.6)}${tree(196, 108, 0.6)}${tree(92, 150, 0.7)}${tree(150, 84, 0.5)}${tree(238, 154, 0.7)}
    <path d="M4 184C30 176 22 118 60 92C96 62 116 44 160 42S238 66 262 94C296 122 290 176 316 184" stroke="#e6d9bd" stroke-width="11" fill="none"/><path d="M4 184C30 176 22 118 60 92C96 62 116 44 160 42S238 66 262 94C296 122 290 176 316 184" stroke="#c9634e" stroke-width="5" fill="none"/><path d="M4 184C30 176 22 118 60 92C96 62 116 44 160 42S238 66 262 94C296 122 290 176 316 184" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="4 5" fill="none"/>
    <path d="M0 184H62M264 184H320" stroke="#e6d9bd" stroke-width="11"/><path d="M0 184H66M260 184H320" stroke="#4f7fa8" stroke-width="6"/><path d="M72 184H254" stroke="#4f7fa8" stroke-width="4" stroke-dasharray="7 6"/>
    ${[68, 258].map(x => mt(hs(x, 190, 14, 10), '#dfe3e2') + mt(hs(x, 190, 9.5, 10), '#3b454b')).join('')}
    ${at(72, 79, -39, 0.75, `<path d="M-46 -4V-20H-22V-4ZM-20 -4V-22H-6V-16H18V-4Z" fill="#3f474c"/><path d="M-48 -22H-20V-19H-48ZM-22 -25H-4V-21H-22Z" fill="#2b3236"/><path d="M8 -16V-25H14V-16Z" fill="#2b3236"/><path d="M-17 -19h8v6h-8zM-42 -17h6v6h-6zM-33 -17h6v6h-6z" fill="#cfe3ea"/>${[-40, -28, -14, -3, 8].map(x => `<circle cx="${x}" cy="-3" r="4" fill="#8a4438"/>`).join('')}`)}
    ${cloud(64, 46, 0.45, '#eef0ee')}${cloud(48, 58, 0.32, '#eef0ee')}
    ${tg(160, 18, 'ごてんば まわり', 160, 42, 13)}${tg(266, 42, 'きゅうな さか', 243, 77, 12.5)}${tg(160, 148, 'たんな トンネル（1934ねん）', 160, 184, 12)}
    ${band(246, 206, 'まえは さかみちを とおまわり', '#6b4a33', 16.5)}`);

  // ---------- れんらくせん ----------
  {
    const hut = (x, y, w, c, r) => box(x, y - 11, w, 11, c) + mt(`M${x - 3} ${y - 11}L${x + w / 2} ${y - 19}L${x + w + 3} ${y - 11}Z`, r);
    add('tn-hist-ferry', '320 226', 'あおもりとはこだてのあいだは、1908ねんからせいかんれんらくせんがむすんでいた', `
    ${bg(226, '#d3e8ee')}${cloud(214, 30, 0.9)}${cloud(60, 24, 0.7)}${mt('M0 104V74Q30 58 56 84Q76 92 86 108V120H0Z', '#8fbf8a')}${mt('M320 112V60Q292 40 270 66Q250 92 230 108V120H320Z', '#7dac73')}${mt('M320 112V60Q306 50 296 50Q310 84 300 120H320Z', '#669660')}
    ${hut(8, 108, 16, '#e6d9bd', '#8a5f42')}${hut(32, 110, 14, '#d9c4a2', '#5d6a72')}${hut(276, 108, 14, '#e6d9bd', '#c9634e')}${hut(298, 110, 15, '#d9c4a2', '#5d6a72')}
    ${box(0, 106, 320, 84, '#6fa5c8')}${box(0, 106, 320, 16, '#8bbad6')}${box(0, 106, 64, 9, '#b9b2a0')}${box(262, 106, 58, 9, '#b9b2a0')}<path d="M10 115v9M34 115v9M56 115v9M270 115v9M292 115v9M314 115v9" stroke="#8a6b48" stroke-width="4"/>
    <path d="M52 166H218Q210 176 180 176H76Q56 176 52 166Z" fill="#5689ad"/>
    ${mt('M50 128H226L210 166H64Z', '#36424a')}${mt('M60 154H215L210 166H64Z', '#a84c39')}${mt('M50 128H226L224 133H52Z', WHITE)}${box(78, 112, 112, 16, '#fbf6ea')}${box(92, 99, 82, 13, '#fbf6ea')}${box(78, 124, 112, 4, '#d9d2c0')}${box(156, 88, 20, 11, '#fbf6ea')}<path d="M159 93h14" stroke="#4f7fa8" stroke-width="4"/>
    <path d="M85 118H184M98 105H150" stroke="#4f7fa8" stroke-width="4" stroke-dasharray="4 5"/>
    ${[108, 134].map(x => mt(`M${x} 99L${x + 2} 66H${x + 14}L${x + 14} 99Z`, '#e0b040') + mt(`M${x + 2} 66H${x + 14}V75H${x + 1.500}Z`, '#2b3236')).join('')}<path d="M70 128V70M204 128V74" stroke="#8a6b48" stroke-width="3" stroke-linecap="round"/>
    ${cloud(96, 56, 0.6, '#a9b3b7')}${cloud(70, 44, 0.42, '#bcc5c8')}
    <path d="M20 146H44M240 140H268M26 180H70M206 182H250M280 164H310" stroke="#d3e8f1" stroke-width="3" stroke-linecap="round"/><path d="M212 164Q228 156 240 164M50 160Q38 154 30 162" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${going(236, 150, 276, 150, RED, 8)}
    ${tg(36, 58, 'あおもり', 36, 90, 13.5)}${tg(282, 32, 'はこだて', 284, 88, 13.5)}
    ${band(226, 188, 'ふねで わたった（1908ねんから）', NAVY, 16)}`);
  }

  // ---------- おかねの いる トンネル ----------
  {
    const w = { hem: 14, legN: [[1, 0], [4, 9], [5, 17]], legF: [[-1, 0], [-3, 9], [-6, 16]], bottom: '#e8b993' };
    add('tn-hist-toll-pass', '320 250', 'うつのやとうげには1876ねんにトンネルができたが、おかねをとるトンネルだったので、おおくのひとはとうげみちをあるいた', `
    ${bg(250, '#d3e8ee')}${cloud(282, 28, 0.8)}${mt('M0 150Q50 96 110 120T230 100T320 124V190H0Z', '#b5d2c4')}
    ${mt('M0 190Q40 150 76 104Q112 52 160 50T244 104Q284 154 320 184V214H0Z', '#7dac73')}${mt('M160 50Q208 52 244 104Q284 154 320 184V214H236Q232 100 160 50Z', '#669660')}
    <path d="M0 186Q40 146 76 100Q112 48 160 46T244 100Q284 150 320 180" stroke="#d9c08e" stroke-width="10" fill="none"/>
    ${tree(112, 108, 0.7)}${tree(210, 112, 0.7)}${tree(70, 160, 0.8)}${tree(262, 164, 0.7)}
    ${side(62, 118, 0.85, 1, { ...w, top: '#4f7fa8', sash: '#e6d9bd', hair: '#3a3430' })}${side(104, 72, 0.85, 1, { ...w, top: '#a8607a', sash: '#f2cf6b', hair: '#3a3430', long: true })}${side(218, 72, 0.85, 1, { ...w, top: '#8a6b9c', sash: '#e6d9bd', hair: '#3a3430' })}${side(262, 124, 0.85, 1, { ...w, top: '#b0713c', sash: '#36424a', hair: '#3a3430' })}
    ${mt('M0 214V202Q160 186 320 202V214Z', '#d9c08e')}
    ${mt('M126 206V152H194V206Z', '#2f373c')}${mt('M136 206V162H184V206Z', '#434d53')}${mt('M118 206V146H128V206ZM192 206V146H202V206ZM112 142H208V153H112Z', '#a5713f')}${mt('M112 142H208V145H112ZM118 153H121V206H118ZM192 153H195V206H192Z', '#c4925a')}
    ${old(218, 208, 1, { top: '#5f6f86', sash: '#e6d9bd', hair: '#3a3430', skin: '#f3cfae' })}${box(234, 188, 34, 20, '#b0835a')}${box(230, 184, 42, 5, '#cba06f')}${[241, 249, 257].map(x => `<ellipse cx="${x}" cy="182.500" rx="5" ry="2.200" fill="#a88434"/><ellipse cx="${x}" cy="181" rx="5" ry="2.200" fill="#e0b84a"/>`).join('')}
    ${tg(160, 128, 'トンネル', null, null, 12)}${tg(272, 164, 'おかね', 250, 181, 13)}${tg(50, 26, 'とうげみち', 92, 82, 13)}
    ${band(250, 212, 'おかねが いるので とうげを あるいた', '#6b4a33', 15.5)}`);
  }

  // ---------- エウパリノス ----------
  {
    const worker = (x, y, s, f, c) => side(x, y, s, f, { top: c, bottom: '#e8b993', hem: 8, hair: '#4a382c', armN: [[0, -13], [6, -11], [11, -9]], armF: [[0, -13], [-5, -19], [2, -24]] }) + `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M10 -28H20" stroke="#6f7f88" stroke-width="2.600" stroke-linecap="round"/><path d="M2 -43L9 -37" stroke="#a5713f" stroke-width="2.400" stroke-linecap="round"/><path d="M6 -41L13 -35L10 -32L4 -37Z" fill="#6f7f88"/></g>`;
    add('tn-hist-eupalinos', '320 256', 'ぎりしゃのサモスとうで、まちにみずをひくためのながさ1036メートルのトンネルを、やまのりょうがわからほり、まんなかでであった', `
    ${bg(256, '#cfe5ea')}${sun(288, 28, 13)}${mt('M0 154Q20 128 40 112Q90 30 146 24Q206 26 262 112Q288 134 320 154V256H0Z', '#8fae78')}${mt('M14 154Q30 128 52 112Q98 40 146 35Q200 38 252 112Q276 134 306 154V256H0V154Z', '#c2a57c')}${mt('M58 104Q140 74 244 102L258 118Q150 96 46 124Z', '#d0b78f')}${rock([[120, 68, 7], [180, 74, 7], [92, 96, 6], [222, 116, 6]], '#a2845b')}
    ${mt('M0 138H161V174H0Z', '#4f4336')}${mt('M159 129H320V166H159Z', '#4f4336')}${mt('M0 138H161V141H0ZM159 129H320V132H159Z', '#7d6a50')}${box(0, 173, 161, 5, '#e0cda4')}${box(160, 165, 160, 5, '#e0cda4')}${box(0, 178, 160, 38, '#b3946a')}${box(160, 170, 160, 46, '#b3946a')}
    ${mt('M0 178V120Q14 116 24 138V178Z', '#cfe5ea')}${mt('M0 178V166Q18 162 34 173V182H0Z', '#5b9bc4')}<path d="M4 171H20" stroke="#cfe5f0" stroke-width="2.500" stroke-linecap="round"/>
    ${mt('M320 165V110Q302 106 292 129V165Z', '#cfe5ea')}${box(300, 142, 20, 23, '#fbf6ea')}${mt('M296 142L310 132L320 138V142Z', '#c9634e')}${box(306, 150, 6, 15, '#8a5f42')}
    ${worker(134, 174, 0.72, 1, '#e6e0cc')}${worker(186, 166, 0.72, -1, '#d99a5c')}<path d="M160 142l2 -5M154 141l-3 -4M167 140l4 -4" stroke="#fbe08a" stroke-width="2" stroke-linecap="round"/>
    ${going(58, 157, 108, 157, '#f2c230', 6)}${going(262, 148, 212, 148, '#f2c230', 6)}
    ${brk('M168 165.500H198M168 173.500H198', '#d0533f', 2)}${tg(222, 189, 'たかさの ちがい やく 60センチ', 183, 170, 11.6)}
    ${brk('M26 206H292M26 201V211M292 201V211', WHITE, 2.4)}<rect x="28" y="184" width="96" height="18" rx="9" fill="#b3946a"/>${B(76, 198, '1036メートル', WHITE, 13)}
    ${tg(48, 40, 'サモスとう', null, null, 13)}${tg(30, 106, 'みず', 12, 168, 12.5)}${tg(294, 94, 'まち', 306, 140, 12.5)}
    ${band(256, 216, 'りょうがわから ほって であう', '#6b4a33', 17)}`);
  }

  // ---------- ヒゼキヤ ----------
  {
    const dig = (x, f, c, sk) => side(x, 194, 1.55, f, { top: c, bottom: sk, hem: 9, sash: '#6b4a33', hair: '#3f322a', skin: sk, armN: [[0, -13], [6, -15], [11, -17]], armF: [[0, -13], [6, -11], [9, -12]] }) + pick(x + 16 * f, 142, 1.55, 24, f) + `<circle cx="${x + 17 * f}" cy="139" r="3.700" fill="${sk}"/>`;
    add('tn-hist-hezekiah', '320 254', 'エルサレムでは、しろのそとのいずみのみずをまちのなかへひくトンネルをほった。つるはしとつるはしをうちあわせてであった', `
    ${bg(254, '#d9e8ea')}${mt('M0 74Q50 50 110 62T210 60V90H0Z', '#c9c29a')}
    ${[[214, 30, 24, '#e2cfa2'], [242, 22, 26, '#d3bd8c'], [272, 32, 22, '#e6d6ae'], [296, 24, 24, '#d3bd8c']].map(([x, y, w, c]) => box(x, y, w, 60 - y, c) + box(x + w / 2 - 3, y + 8, 6, 8, '#7d6a50')).join('')}
    ${mt('M194 74V42H204V48H212V42H222V48H230V42H240V48H248V42H258V48H266V42H276V48H284V42H294V48H302V42H312V48H320V88H194Z', '#cdb27c')}<path d="M194 58H320M206 66H320" stroke="#b2965f" stroke-width="1.500"/>${mt('M186 80V34H190V29H196V34H200V29H206V34H210V80Z', '#dcc594')}${mt('M202 34H210V80H202Z', '#b89d68')}
    ${mt('M0 86Q40 72 90 80T200 76H320V214H0Z', '#c7a877')}${mt('M0 100Q80 86 180 100T320 92V112Q220 118 140 110T0 122Z', '#d4b98a')}
    ${mt('M0 214V128Q20 112 44 124Q90 134 120 122Q160 108 200 124Q240 134 276 122Q300 116 320 124V214Z', '#4f4336')}${mt('M0 214V146Q22 132 44 140Q90 146 124 138Q160 126 198 138Q240 146 276 138Q300 134 320 140V214Z', '#63543f')}${rock([[96, 104, 6], [254, 100, 6]], '#a88a58')}
    ${mt('M0 194H320V216H0Z', '#8a7350')}${mt('M0 216V188Q34 178 62 196V216Z', '#5b9bc4')}<path d="M6 194H34M16 203H50" stroke="#cfe5f0" stroke-width="2.600" stroke-linecap="round"/>
    ${mt('M266 194H320V216H274Z', '#d4b98a')}${mt('M278 194H320V214H284Z', '#43535c')}
    ${dig(112, 1, '#d9cba6', '#e3b48c')}${dig(208, -1, '#b5714a', '#dba982')}
    ${mt('M160 98L164 109L174 104L170 114L181 119L169 121L172 131L162 124L155 132L154 121L142 121L152 114L146 104L157 109Z', '#fbe08a')}
    ${rock([[150, 192, 7], [166, 194, 6], [178, 191, 5]], '#c7a877', 1)}
    ${B(160, 90, 'カン！', '#8a3a26', 19)}${tg(40, 54, 'いずみ', 24, 188, 13)}${tg(276, 86, 'まち', 262, 58, 13)}
    ${band(254, 214, 'つるはしと つるはしで であう', '#6b4a33', 17)}`);
  }

  // ---------- 6にん ----------
  {
    const c = (i, col, nm, wh, g) => { const x = (i % 3) * 107, y = i > 2 ? 116 : 0; return `<g transform="translate(${x} ${y})">${box(0, 0, 106, 66, col)}${g}${B(53, 84, nm, '#fbe08a', 13)}${T(53, 104, wh, 12.5, WHITE)}</g>`; };
    const man = (o) => old(32, 66, 1.12, { robe: null, ...o });
    add('tn-hist-people', '320 231', 'すこしずついまのかたちにしたひとたち。エウパリノス、ブルネル、ゾンメイエ、ノーベル、グレートヘッド、ラブセビッツ', `
    ${bg(231, '#36424a')}
    ${c(0, '#d9c08e', 'エウパリノス', 'りょうがわから', old(26, 66, 1.12, { robe: -6, top: '#f3ecd8', bottom: '#e8b993', sash: '#c9634e', beard: '#5a4334' }) + mt('M42 64Q50 18 74 16T104 60V66H42Z', '#a88863') + box(42, 46, 26, 14, '#4a3a2c') + box(78, 44, 28, 14, '#4a3a2c') + going(46, 53, 68, 53, '#f2c230', 4) + going(102, 51, 80, 51, '#f2c230', 4))}
    ${c(1, '#b9cdd6', 'ブルネル', 'シールド', man({ top: '#e6d9bd', coat: '#36506b', hat: 'top', bottom: '#8a7a69' }) + box(56, 14, 44, 50, '#5d6a72') + `<path d="M59 24H98M59 39.500H98M59 55H98" stroke="#c7a877" stroke-width="13" stroke-dasharray="11 2.500"/>` + `<path d="M56 14H100V17H56Z" fill="#8fa3ad"/>`)}
    ${c(2, '#c8d3bd', 'ゾンメイエ', 'さくがんき', man({ top: '#e6d9bd', coat: '#5a6b4f', beard: '#8a6a4c', hair: '#8a6a4c', bottom: '#5a5f70' }) + mt('M98 6H106V62H94L98 48L92 30Z', '#8f7252') + box(58, 34, 22, 11, '#6f7f88') + box(58, 34, 22, 4, '#a3b0b6') + `<path d="M80 40H96" stroke="#4a4f52" stroke-width="3"/><path d="M68 45L60 64M70 45L78 64" stroke="#8a5f42" stroke-width="3" stroke-linecap="round"/><path d="M58 40Q50 42 50 56T46 64" stroke="#3a4043" stroke-width="3" fill="none"/>`)}
    ${c(3, '#e6c3a8', 'ノーベル', 'ダイナマイト', man({ top: '#e6d9bd', coat: '#4a4038', beard: '#6b4a35', hair: '#6b4a35', bottom: '#4a5a70' }) + box(54, 46, 48, 18, '#b0835a') + box(54, 46, 48, 4, '#cba06f') + '<path d="M64 26V46M74 26V46M84 26V46M94 26V46" stroke="#d0533f" stroke-width="8"/><path d="M62 26V46M72 26V46M82 26V46M92 26V46" stroke="#ea8a76" stroke-width="2.500"/><path d="M64 26q0 -10 4 -11M74 26q0 -10 4 -11M84 26q0 -10 4 -11M94 26q0 -10 4 -11" stroke="#4a4038" stroke-width="1.500" fill="none"/>')}
    ${c(4, '#c3c9d6', 'グレートヘッド', 'まるい シールド', man({ top: '#e6d9bd', coat: '#5d5470', hair: '#4a382c', bottom: '#5a5f70' }) + `<circle cx="78" cy="38" r="25" fill="#5d6a72"/><path d="M78 13A25 25 0 0 1 78 63A32 32 0 0 0 78 13Z" fill="#46525a"/><circle cx="78" cy="38" r="19" fill="#c7a877"/><path d="M78 19V57M59 38H97" stroke="#5d6a72" stroke-width="3"/><circle cx="78" cy="38" r="22" fill="none" stroke="#a3b0b6" stroke-width="1.500"/>`)}
    ${c(5, '#d8cba6', 'ラブセビッツ', 'ナトム', man({ top: '#e6e6e2', coat: '#6b7276', hair: '#9a9a94', bottom: '#4a5a70' }) + mt('M50 66V34Q52 4 78 4T106 34V66Z', '#a88863') + mt(hs(78, 66, 19, 18), '#c9cfcf') + mt(hs(78, 66, 15, 18), '#4a555b') + `<path d="${[-80, -45, -15, 15, 45, 80].map(t => { const r = t * Math.PI / 180; return `M${n1(78 + 17 * Math.sin(r))} ${n1(48 - 17 * Math.cos(r))}L${n1(78 + 27 * Math.sin(r))} ${n1(48 - 27 * Math.cos(r))}`; }).join('')}" stroke="#4f6f86" stroke-width="2.600" stroke-linecap="round"/>`)}<path d="M106.500 0V231M213.500 0V231M0 115.500H320" stroke="${WHITE}"/>`);
  }

  // ---------- フナクイムシ ----------
  // みぎむき。あたまの さきが 原点
  const worm = (x, y, s, len = 60) => at(x, y, 0, s, `<path d="M-8 0Q${-len * 0.3} -7 ${-len * 0.55} 0T${-len} 0" stroke="#f3dcc0" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-10 -2.500Q${-len * 0.3} -9 ${-len * 0.55} -2.500" stroke="#fdf1e0" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-13 -6Q-8 -9 -2 -6Q4 0 -2 6Q-8 9 -13 6Q-9 0 -13 -6Z" fill="${WHITE}"/><path d="M-9 -7Q-4 0 -9 7M-5 -7Q0 0 -5 7" stroke="#b9b2a0" stroke-width="1.300" fill="none"/><path d="M-2 -6Q4 0 -2 6Q0 0 -2 -6Z" fill="#c9b78f"/>`);
  const hole = (d, w) => `<path d="${d}" stroke="#6b4427" stroke-width="${w + 4}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#4a2f1d" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  add('tn-hist-shipworm', '320 252', '1812ねんごろ、ブルネルはぞうせんじょで、フナクイムシにたべられてあながあいたふねのきをみた', `
    ${bg(252, '#d3e3e6')}${cloud(36, 26, 0.7)}${box(0, 96, 320, 30, '#8bb4c9')}
    ${mt('M120 98Q128 62 112 40H290Q306 74 262 110H140Z', '#a5794e')}${mt('M112 40H290L292 47H114Z', '#c99a66')}<path d="M120 60H292M123 76H284M121 92H274" stroke="#8a6039" stroke-width="2"/><path d="M150 40V4M206 40V0M256 40V6" stroke="#8a6b48" stroke-width="4"/><path d="M134 18H166M188 14H224M240 20H272" stroke="#8a6b48" stroke-width="3" stroke-linecap="round"/><path d="M168 47V110M214 47V110M258 47V108" stroke="#7d6a50" stroke-width="3"/>
    ${box(0, 110, 320, 106, '#c9b48c')}${box(0, 110, 320, 5, '#dccba6')}
    ${shadow(200, 206, 118, 8)}${mt('M92 130L104 120H316V190L306 202H92Z', '#8a5f3a')}${mt('M92 130L104 120H316L306 130Z', '#d3a56e')}${box(92, 130, 214, 72, '#b98753')}<path d="M92 146Q190 140 306 148M92 188Q180 194 306 186M92 172Q130 168 160 172" stroke="#a37445" stroke-width="2" fill="none"/>
    ${hole('M102 156C134 146 156 164 186 158S238 150 262 157', 15)}${hole('M112 184C150 176 176 188 214 181', 11)}${[[238, 180], [262, 186], [286, 176], [290, 140], [116, 137]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#4a2f1d"/>`).join('')}
    ${worm(266, 157, 1.15, 74)}
    ${old(44, 214, 2, { robe: null, top: '#e6d9bd', coat: '#36506b', hat: 'top', bottom: '#8a7a69', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -19" stroke="#36506b" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17" cy="-18.800" r="2" fill="#f3cfae"/>' })}
    ${tg(268, 100, 'フナクイムシ', 256, 156, 13)}${tg(150, 120, 'きに あいた トンネル', 146, 155, 12)}
    ${band(252, 214, 'チャタムの ぞうせんじょ（1812ねんごろ）', NAVY, 14.5)}`);

  // ---------- ひらめき ----------
  add('tn-hist-shipworm-idea', '320 270', 'このちいさないきものがちいさなトンネルをほったのなら、みをまもるしかけをつかえばわたしたちにもできる、とブルネルはかいた', `
    <clipPath id="tn-hist-shipworm-idea-a"><rect x="22" y="16" width="124" height="96" rx="12"/></clipPath><clipPath id="tn-hist-shipworm-idea-b"><rect x="174" y="16" width="124" height="96" rx="12"/></clipPath>
    ${bg(270, '#cdb58e')}${box(0, 0, 320, 218, '#b9a07a')}<path d="M0 0H320V218H0Z" fill="#c9b18a"/><path d="M40 0V218M120 0V218M200 0V218M280 0V218" stroke="#bfa57c" stroke-width="10"/>
    <rect x="8" y="6" width="304" height="138" rx="26" fill="${WHITE}"/><circle cx="126" cy="150" r="7" fill="${WHITE}"/><circle cx="110" cy="161" r="4.500" fill="${WHITE}"/>
    <g clip-path="url(#tn-hist-shipworm-idea-a)">${box(22, 16, 124, 96, '#b98753')}<path d="M22 34Q80 28 146 36M22 98Q80 104 146 94M22 82Q50 78 70 84" stroke="#a37445" stroke-width="2.500" fill="none"/>${hole('M10 64C40 54 60 72 104 64', 24)}${worm(112, 64, 1.9, 60)}</g>
    <g clip-path="url(#tn-hist-shipworm-idea-b)">${box(174, 16, 124, 96, '#a88863')}${box(174, 16, 124, 20, '#6fa5c8')}<path d="M182 24H200M226 28H250M270 23H290" stroke="#d3e8f1" stroke-width="2.500" stroke-linecap="round"/>${rock([[286, 56, 6], [280, 92, 6]], '#7d6040', 0.8)}${box(174, 48, 62, 60, '#4a3a2c')}<path d="M174 48H232V53H174ZM174 103H232V108H174Z" fill="#c9634e"/><path d="M174 48H232M190 48v5M206 48v5M222 48v5M190 103v5M206 103v5M222 103v5" stroke="#e6b7a4" stroke-width="1"/>
    ${box(232, 44, 32, 67, '#5d6a72')}${[0, 1, 2].map(i => box(235, 47 + i * 21.500, 29, 18.500, '#8a7350') + side(245, 65.5 + i * 21.500, 0.4, 1, { top: ['#5f97c4', '#e0b040', '#5f9f7f'][i], armN: [[0, -13], [6, -13], [11, -14]] }) + `<path d="M248 ${59.500 + i * 21.500}L262 ${57 + i * 21.500}" stroke="#dfe3e2" stroke-width="1.800"/>`).join('')}<path d="M232 44H236V111H232Z" fill="#8fa3ad"/></g>
    ${B(84, 131, 'むしが ほれるなら', INK, 13)}${B(236, 131, 'ひとにも ほれる！', '#b5452f', 13)}${going(150, 64, 171, 64, RED, 8)}
    ${tg(226, 27, 'まもる しかけ', 240, 48, 12.5)}
    ${box(0, 206, 320, 16, '#8a5f42')}${box(0, 202, 320, 6, '#a87650')}
    ${old(84, 233, 1.75, { robe: null, top: '#e6d9bd', coat: '#36506b', hair: '#d9d5c9', arm: '<path d="M-6 -21.500L-11 -19M6 -21.500L19 -19.500" stroke="#36506b" stroke-width="3.600" stroke-linecap="round"/>' })}
    ${box(0, 202, 320, 20, '#8a5f42')}${box(0, 202, 320, 6, '#a87650')}<path d="M122 202L130 195H174L170 202Z" fill="${WHITE}"/><path d="M130 199.500H160M132 197H156" stroke="#9a9a94" stroke-width="1"/><circle cx="120" cy="198" r="4" fill="#f3cfae"/><path d="M122 201Q120 182 134 172Q135 188 124 202Z" fill="#fbf6ea" stroke="#c9c4b4" stroke-width="1"/>
    ${T(232, 180, 'ブルネルの てがみ', 13, INK, 'middle', 700)}
    ${box(0, 220, 320, 50, NAVY)}${B(160, 240, 'むしが ちいさな トンネルを ほれるなら', WHITE, 14)}${B(160, 260, 'まもる しかけで ひとにも ほれる！', '#fbe08a', 14)}`);
})();
