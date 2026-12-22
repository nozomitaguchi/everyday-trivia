// 場面の図 まちのなか その13（しんごうの おと・やじるし・じさしき、エレベーターの ロープ）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const LC = { r: ['#d9503f', '#f3a295', '#7a4a42'], y: ['#e5b844', '#f8e3a0', '#85724a'], g: ['#25a58c', '#a5ebd9', '#3f6b62'] };
  const n1 = v => +v.toFixed(1);
  const lamp = (x, y, r, c, on, halo = on) => `${halo ? `<circle cx="${x}" cy="${y}" r="${n1(r * 1.9)}" fill="${LC[c][0]}" opacity=".25"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${LC[c][on ? 0 : 2]}"/>${on ? `<circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${LC[c][1]}"/>` : ''}<path d="M${n1(x - r * 1.05)} ${n1(y - r * 0.3)}a${n1(r * 1.09)} ${n1(r * 1.09)} 0 0 1 ${n1(r * 2.1)} 0" stroke="#36424a" stroke-width="${n1(r * 0.3)}" fill="none" stroke-linecap="round"/>`;
  const hsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>${['g', 'y', 'r'].map((c, i) => lamp(i * 31 - 31, 0, 12, c, c === on)).join('')}</g>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const pole = (x, y, h, w = 7) => `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w}z" fill="#8d9ca4"/><path d="M${n1(x + w * 0.1)} ${y - h}h${n1(w * 0.4)}v${h}h${n1(-w * 0.4)}z" fill="#74848c"/>`;
  const bar = (x1, x2, y, w = 6) => `<path d="M${x1} ${y}H${x2}" stroke="#8d9ca4" stroke-width="${w}" stroke-linecap="round"/>`;
  const SKY = '#dcebee', FAR = '#c3d8de', WALK = '#e0d3ba', CURB = '#b7ab94', ROAD = '#6f7b82', GRASS = '#b9c9a8';
  const RED = ['#c9634e', '#a84c39'], BLUE = ['#6a98bd', '#4f7fa8'], GREEN = ['#5f9f7f', '#46806a'], YEL = ['#e5b844', '#c4972c'];
  const arms = (c, skin, ...l) => l.map(a => { const e = a[a.length - 1]; return `<path d="${pl(a)}" stroke="${c}" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.100" fill="${skin}"/>`; }).join('');
  const DOWN = [[-6, -21], [-8.6, -13]], DOWNR = [[6, -21], [8.6, -13]];
  const stand = c => `<g fill="${c}"><circle cy="-15" r="4.500"/><path d="M-6 -9.500H6Q7.500 -9 7.500 -7V4H5V-5H4.500V19H.6V6H-.6V19H-4.500V-5H-5V4H-7.500V-7Q-7.500 -9 -6 -9.500Z"/></g>`;
  const walk = c => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-15" r="4.500" fill="${c}" stroke="none"/><path d="M.5 -7V3" stroke-width="7"/><path d="M1 3L6 9.500L8 17.500M-.5 3L-3 10L-9 16.500" stroke-width="4"/><path d="M1.500 -7L6.500 -1L11 .5M-1 -7L-6 -2L-7.500 3.500" stroke-width="3.200"/></g>`;
  const NIGHT = '#34435a', NFAR = '#28354a';
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const stars = l => `<path d="${l.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fbeeb4" stroke-width="2.600" stroke-linecap="round"/>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  // ひとの しんごう。old は でんきゅうの かた（まど ぜんたいが ひかる）。on は r / g
  const win = (y, c, on, old) => { const g = c === 'r' ? stand : walk, L = LC[c]; return `<path d="M-25 ${y - 25}H25V${y + 25}H-25Z" fill="${old ? (on ? L[0] : L[2]) : '#23282c'}"/>${old && on ? `<circle cy="${y}" r="22" fill="${L[1]}" opacity=".45"/>` : ''}<path d="M-28 ${y - 25}H28L25 ${y - 20}H-25Z" fill="#4a5a63"/><g transform="translate(0 ${y + 1}) scale(1.120)">${g(old ? (on ? WHITE : '#a5a69d') : on ? (c === 'r' ? '#f0604d' : '#3fd0b2') : c === 'r' ? '#4a4240' : '#3b4a47')}</g>`; };
  const ped = (x, y, s, on, old = false, halo = true) => `<g transform="translate(${x} ${y}) scale(${s})">${on && halo ? `<circle cy="${on === 'r' ? -27 : 28}" r="41" fill="${LC[on][0]}" opacity=".2"/>` : ''}<rect x="-31" y="-59" width="62" height="118" rx="7" fill="#74848c"/><rect x="-31" y="-59" width="57" height="118" rx="7" fill="#8d9ca4"/>${win(-27, 'r', on === 'r', old)}${win(28, 'g', on === 'g', old)}</g>`;
  const OR = '#f0913e', G = '#3fd0b2', R = '#f0604d';
  const wave = (x, y, d, c = '#8f78c0', s = 1) => `<path transform="translate(${x} ${y}) scale(${d * s} ${s})" d="M0 -5Q5 0 0 5M6 -10Q15 0 6 10M12 -15Q25 0 12 15" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const spk = (x, y, d = 1) => `<path transform="translate(${x} ${y}) scale(${d} 1)" d="M-9 -6H-2L6 -11V11L-2 6H-9Z" fill="#36424a"/>`;
  const post = (x, y, h) => `${shadow(x, y, 12, 2.200)}${pole(x, y, h, 7)}`;
  const zeb = (x1, x2, y1, y2, n, k = 0) => { const w = (x2 - x1) / (n * 2 - 1); return `<path d="${[...Array(n)].map((_, i) => { const a = x1 + i * 2 * w; return `M${n1(a)} ${y1}H${n1(a + w)}L${n1(a + w + k)} ${y2}H${n1(a + k)}Z`; }).join('')}" fill="${WHITE}"/>`; };
  const cane = (x, y, s, o = {}) => `${shadow(x + 3 * s, y, 17 * s, 2.500)}<path d="M${x + 9 * s} ${y - 28 * s}L${x + 26 * s} ${y - 1}" stroke="${WHITE}" stroke-width="${n1(2.4 * s)}" stroke-linecap="round"/><path d="M${n1(x + 23 * s)} ${n1(y - 6 * s)}L${n1(x + 26 * s)} ${y - 1}" stroke="#c9634e" stroke-width="${n1(2.4 * s)}" stroke-linecap="round"/>${kid(x, y - 20 * s, s, { armN: [[0, -13], [4, -8], [9, -8]], legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 8], [-9, 15]], ...o })}`;
  const carT = (x, y, r, c, d, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-9" y="-16" width="20" height="35" rx="6" fill="#2a2924" opacity=".18"/><rect x="-10" y="-18" width="20" height="35" rx="6" fill="${d}"/><rect x="-10" y="-18" width="17.500" height="35" rx="6" fill="${c}"/><path d="M-7.500 -7Q0 -11 7.500 -7L6 -2H-6ZM-6 9H6L7 13H-7Z" fill="#dcebee"/><path d="M-8 -16.500h4M4 -16.500h4" stroke="#fbeeb4" stroke-width="2.400" stroke-linecap="round"/></g>`;
  const chip = (x, y, w, s, c) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${c}"/>${T(x + w / 2, y + 17, s, 13, '', 'middle', 700)}`;
  const PY = '#e5b844', PP = '#a893d3';
  // やじるしの ひかる まど。k は g / y / 0、r=0 で みぎむき
  const arw = (x, y, s, k = 'g', r = 0) => `${k ? `<circle cx="${x}" cy="${y}" r="${n1(20 * s)}" fill="${LC[k][0]}" opacity=".25"/>` : ''}<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-15" width="30" height="30" rx="7" fill="#48555c"/><rect x="-15" y="-15" width="30" height="26" rx="7" fill="#5d6c75"/><circle r="12" fill="#1f2629"/><path transform="rotate(${r})" d="M-8 -2.600H0V-7.500L9 0L0 7.500V2.600H-8Z" fill="${k === 'g' ? G : k === 'y' ? '#f5c94a' : '#46514f'}"/><path d="M-12.500 -3.500a13 13 0 0 1 25 0" stroke="#36424a" stroke-width="3.200" fill="none" stroke-linecap="round"/></g>`;
  // よこの しんごう＋あかの したの やじるし
  const sigA = (x, y, s, on, k, r = 0) => `<path d="M${n1(x + 26 * s)} ${y}h${n1(10 * s)}v${n1(26 * s)}h${n1(-10 * s)}z" fill="#74848c"/>${hsig(x, y, s, on)}${arw(n1(x + 31 * s), n1(y + 34 * s), s, k, r)}`;
  const roof = (x, y, w, h, c, d) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y + h / 2}" width="${w}" height="${h / 2}" fill="${d}"/>`;
  const tr = (x, y, r = 12) => `<circle cx="${x + 2}" cy="${y + 3}" r="${r}" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${x - r / 4}" cy="${y - r / 4}" r="${r / 2}" fill="#7fb795"/>`;
  const ORG = ['#e09d62', '#c47f45'];
  const no = (x, y, r, w = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d0463a" stroke-width="${w}"/><path d="M${n1(x - r * 0.7)} ${n1(y - r * 0.7)}L${n1(x + r * 0.7)} ${n1(y + r * 0.7)}" stroke="#d0463a" stroke-width="${w}"/>`;
  // ろめんの やじるし（まっすぐ / みぎ）
  const mark = (x, y, right, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="${right ? 'M-7 16V-4Q-7 -9 -2 -9H3V-15L13 -6.500L3 2V-4H-2V16Z' : 'M-2.500 16V-4H-8L0 -17L8 -4H2.500V16Z'}" fill="${WHITE}" opacity=".9"/>`;
  const curve = (d, ex, ey, r, c = '#f7c77f', w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path transform="translate(${ex} ${ey}) rotate(${r})" d="M${w * 2} 0L${-w * 0.4} ${-w * 1.4}V${w * 1.4}Z" fill="${c}"/>`;
  // よこから みた くるま（みぎむき）
  const carS = (x, y, s, c, d) => `${shadow(x, y, 30 * s, 3 * s)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-29 -6V-15Q-29 -19 -24 -20L-15 -30Q-13 -32 -10 -32H6Q9 -32 11 -30L18 -20L26 -18Q30 -17 30 -12V-6Q30 -4 27 -4H-26Q-29 -4 -29 -6Z" fill="${c}"/><path d="M-29 -10H30V-6Q30 -4 27 -4H-26Q-29 -4 -29 -6Z" fill="${d}"/><path d="M-17 -20L-11 -28H-3V-20ZM0 -28H7L13 -20H0Z" fill="#cfe3ea"/><path d="M27 -16h3v4h-3z" fill="#fbeeb4"/><path d="M-29 -17h3v5h-3z" fill="#8f3b30"/><circle cx="-16" cy="-5" r="5.500" fill="${INK}"/><circle cx="17" cy="-5" r="5.500" fill="${INK}"/><circle cx="-16" cy="-5" r="2.300" fill="#b7bdbf"/><circle cx="17" cy="-5" r="2.300" fill="#b7bdbf"/></g>`;
  const brake = (x, y, s) => `<path d="M${n1(x - 15.5 * s)} ${n1(y - 15 * s)}h0M${n1(x + 15.5 * s)} ${n1(y - 15 * s)}h0" stroke="#f0604d" stroke-width="${n1(6 * s)}" stroke-linecap="round"/>`;
  const house = (x, y, w, h, c, r) => `<path d="M${x} ${y}v${-h}h${w}v${h}z" fill="${c}"/><path d="M${x + w * 0.7} ${y}v${-h}h${w * 0.3}v${h}z" fill="${INK}" opacity=".08"/><path d="M${x - 7} ${y - h}L${x + w / 2} ${y - h - w * 0.42}L${x + w + 7} ${y - h}Z" fill="${r}"/>`;

  // ---------- おとの うつりかわり ----------
  add('sound-history', '320 276', 'おとのでるしんごうのうつりかわり。1975ねんに4しゅるいのおとをえらび、2003ねんにかわりばんこのほうしき、2026ねんにはきょくはわずかになった', `
    ${bg(276, '#efdcb6')}${town(76, '#dcc39c', [[0, 24], [30, 44], [70, 30], [110, 52], [170, 36], [230, 56], [280, 34], [320, 46]])}<rect y="74" width="320" height="18" fill="#cdb78f"/>
    <rect y="92" width="320" height="92" fill="#dfe9d8"/>${town(162, '#c0d2bf', [[0, 30], [40, 50], [84, 34], [130, 46], [190, 28], [240, 48], [290, 34], [320, 44]])}<rect y="160" width="320" height="24" fill="${ROAD}"/>
    <rect y="184" width="320" height="92" fill="#cfe0ea"/>${town(258, '#b1c7d5', [[0, 34], [30, 58], [66, 40], [110, 62], [160, 30], [210, 56], [262, 40], [320, 64]])}<rect y="256" width="320" height="20" fill="${WALK}"/><path d="M0 92H320M0 184H320" stroke="${WHITE}" stroke-width="3"/>
    ${post(40, 84, 40)}<rect x="31" y="35" width="18" height="26" rx="5" fill="#36424a"/><circle cx="40" cy="48" r="5.500" fill="#8d9ca4"/>${wave(54, 48, 1, '#a1683a')}
    ${chip(88, 10, 82, 'ピヨピヨ', PY)}${chip(178, 10, 82, 'カッコー', PY)}${chip(88, 40, 104, 'とおりゃんせ', '#e9a48f')}${chip(198, 40, 116, 'ふるさとのそら', '#e9a48f')}${T(196, 87, '4しゅるいの おと', 13, '', 'middle', 700)}
    ${zeb(98, 284, 164, 180, 9)}${post(87, 166, 44)}${post(300, 166, 44)}${spk(87, 122)}${spk(300, 122, -1)}${chip(104, 104, 60, 'ピヨ', PY)}${chip(208, 104, 78, 'ピヨピヨ', PP)}
    ${tag(192, 145, 'こちらと むこうで かわりばんこ', null, null, 12)}
    <path d="M72 208H310V226H72Z" fill="${PY}"/><path d="M306.600 208H310V226H306.600Z" fill="#c9563f"/>${T(188, 201, 'ぜんこくで やく 2まん1600き', 13, '', 'middle', 700)}${T(158, 222, 'とりの こえの ような おと', 12.500, '', 'middle', 700)}${tag(236, 246, 'きょくは 266きだけ', 308, 224, 12)}
    ${B(38, 24, '1975ねん', '', 14.500)}${B(38, 112, '2003ねん', '', 14.500)}${B(38, 204, '2026ねん', '', 14.500)}`);

  // ---------- ボタンの はこ ----------
  add('sound-button-box', '320 226', 'おしボタンのはこは、はこのばしょをしらせるピッピッというおとと、おしたことをしらせるおとをだす', `
    ${bg(226, '#dfe9e4')}${town(158, '#c2d5cd', [[0, 50], [36, 84], [80, 60], [126, 96], [180, 50], [230, 88], [280, 66], [320, 90]])}<rect y="156" width="320" height="14" fill="${ROAD}"/><rect y="170" width="320" height="56" fill="${WALK}"/><rect y="168" width="320" height="4" fill="${CURB}"/><path d="M0 200H196V212H0Z" fill="#e5b844"/><path d="M4 203H194M4 209H194" stroke="#c4972c" stroke-width="2.200" stroke-dasharray="9 5"/>
    ${shadow(218, 208, 18, 3)}${pole(218, 208, 208, 12)}<rect x="190" y="78" width="56" height="82" rx="8" fill="#c4972c"/><rect x="190" y="78" width="51" height="82" rx="8" fill="#edc04a"/><circle cx="216" cy="132" r="16" fill="#a84c39"/><circle cx="215" cy="130" r="14" fill="#d9503f"/><circle cx="211" cy="126" r="5" fill="#f3a295"/><path d="M203 91h26M203 97h26M203 103h26" stroke="#8a6a20" stroke-width="2.600" stroke-linecap="round"/>
    ${wave(182, 98, -1, '#8f78c0', 1.3)}${wave(254, 98, 1, '#8f78c0', 1.3)}
    ${cane(66, 206, 2.1, { top: '#6a98bd', bottom: '#5a5f70', armF: [[0, -13], [9, -12], [18, -16]] })}
    ${say(98, 42, 104, 52, 160, 86, ['ピッ、ピッ', 'はこの ばしょ'], 13.5)}
    ${tag(272, 184, 'おした ことも', null, null, 12)}${tag(265, 208, 'おとで しらせる', null, null, 12)}`);

  // ---------- よるの おと ----------
  add('sound-night', '320 252', 'よるはきんじょへのおとがきになるが、よるほどおとがひつようというこえもある。おとのおおきさ、タイマー、おしたときだけならすをつかいわける', `
    ${bg(252, NIGHT)}${stars([[20, 60], [104, 18], [150, 34], [206, 16], [300, 58], [236, 48]])}<path d="M296 8a16 16 0 1 0 14 24a13 13 0 1 1 -14 -24z" fill="#f2cf6b"/>${town(126, NFAR, [[0, 0], [104, 0], [104, 26], [140, 44], [190, 24], [230, 50], [280, 30], [320, 44]])}<rect y="124" width="320" height="22" fill="#5b6478"/>
    ${house(18, 128, 74, 54, '#8d8496', '#5d5470')}<rect x="30" y="86" width="26" height="24" fill="#f2cf6b"/><path d="M43 86v24M30 98h26" stroke="#8d8496" stroke-width="2.500"/><path d="M66 94h16v34h-16z" fill="#4a4358"/>
    ${post(152, 134, 78)}${spk(152, 72, -1)}${wave(136, 72, -1, '#c3b2ea')}${wave(168, 72, 1, '#c3b2ea')}<circle cx="236" cy="104" r="34" fill="#f2cf6b" opacity=".12"/>${cane(232, 136, 1.4, { top: '#6fb091', bottom: '#8d9ca4' })}
    ${tag(66, 22, 'きんじょに ひびく', null, null, 12)}${tag(222, 48, 'よるも おとが いる', null, null, 12)}
    <rect y="146" width="320" height="106" fill="#b9aed0"/><rect x="6" y="152" width="100" height="70" rx="8" fill="#f1e9f5"/><rect x="110" y="152" width="100" height="70" rx="8" fill="#f1e9f5"/><rect x="214" y="152" width="100" height="70" rx="8" fill="#f1e9f5"/>
    <circle cx="56" cy="180" r="20" fill="#5d6c75"/><circle cx="55" cy="179" r="17" fill="#8d9ca4"/><path d="M55 179L45 169" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M31 196h4M29 183h3M80 183h4M78 172h5M75 196h9" stroke="#8f78c0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="180" r="21" fill="#4f7fa8"/><circle cx="160" cy="180" r="17" fill="${WHITE}"/><path d="M160 169v11l8 5" stroke="${INK}" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 162v-2M160 200v-2M178 180h2M140 180h2" stroke="${INK}" stroke-width="2"/>
    <rect x="236" y="159" width="36" height="42" rx="6" fill="#edc04a"/><circle cx="253" cy="182" r="11" fill="#a84c39"/><circle cx="253" cy="181" r="9" fill="#d9503f"/><path d="M296 200L276 190L258 184Q253 181 256 178Q258 176 264 178L282 180Q292 184 300 192Z" fill="#f3cfae"/>
    ${T(56, 215, 'おとの おおきさ', 12)}${T(160, 215, 'タイマー', 12.500)}${T(264, 215, 'おした ときだけ', 12)}${B(160, 242, 'ちょうどよく つかいわける', '', 14.5)}`);

  // ---------- てんめつの おと ----------
  add('sound-flash', '320 214', 'あおがてんめつするあいだ、もうすぐあかになるとしらせるために、ちがうおとをだしてもよい', `
    ${bg(214, '#f3d9b4')}${sun(296, 100, 13)}${town(150, '#dcb68c', [[0, 60], [30, 36], [70, 80], [130, 48], [176, 70], [226, 40], [270, 56], [320, 30]])}<rect y="146" width="320" height="68" fill="#c9b08c"/><rect y="146" width="320" height="5" fill="#a98f66"/>
    ${post(76, 172, 160)}${ped(76, 74, 1.08, 'g')}<g stroke="#25a58c" stroke-width="4.500" stroke-linecap="round"><path d="M118 84l12 -6M120 104h14M118 124l12 6M34 84l-12 -6M32 104h-14M34 124l-12 6"/></g>
    ${post(176, 172, 90)}${spk(176, 88)}${wave(190, 88, 1, '#c9563f', 1.2)}
    ${say(262, 48, 100, 50, 212, 84, ['もうすぐ', 'あかだよ'], 14)}${shadow(262, 178, 14, 2.500)}${kid(262, 152, 1.35, { flip: -1, armN: [[0, -13], [7, -15], [1, -22]], top: '#6a98bd', bottom: '#5a5f70' })}
    ${tag(76, 158, 'あおの てんめつ', null, null, 12.5)}${B(160, 203, 'ちがう おとに しても よい', '', 15)}`);

  // ---------- みみを すます ----------
  add('sound-look', '320 246', 'みてみよう。おとのなるしんごうのおうだんほどうで、たちどまってみみをすます。こちらとむこうでおとがちがうか、あかでとまるか', `
    ${bg(246, '#dcebee')}${cloud(150, 58, 0.6)}${house(120, 126, 34, 14, '#e8d3b2', '#b0705a')}${tree(172, 128, 0.62)}<rect y="124" width="320" height="122" fill="${WALK}"/><path d="M96 138H262L286 206H72Z" fill="${ROAD}"/>${zeb(110, 252, 146, 192, 6, 0)}<path d="M96 138L72 206H66L91 138ZM262 138L286 206H292L267 138Z" fill="${CURB}"/><path d="M0 206H320V246H0Z" fill="#d3c2a2"/>
    ${post(294, 190, 130)}${ped(294, 72, 0.62, 'g')}${spk(294, 126, -1)}${wave(280, 126, -1, '#8f78c0')}${post(78, 176, 112)}${spk(78, 84)}${wave(92, 84, 1, '#c99a26')}
    ${chip(118, 72, 52, 'ピヨ', PY)}${chip(184, 100, 72, 'ピヨピヨ', PP)}
    ${shadow(30, 232, 17, 3)}${kid(30, 198, 1.7, { head: -6, long: true, top: '#5f9f7f', bottom: '#5a5f70', armN: [[0, -13], [7, -15], [1, -22]] })}${shadow(74, 238, 14, 2.500)}${kid(74, 214, 1.2, { head: -8, top: '#e09d62', armN: [[0, -13], [7, -15], [1, -22]] })}
    ${B(160, 26, 'たちどまって みみを すます', '', 15.5)}${tag(208, 226, 'あかに なると とまるかな？', null, null, 13)}`);

  // ---------- あかで とまる ----------
  add('sound-stop-red', '320 206', 'ほこうしゃのしんごうがあかになると、おとはとまる', `
    ${bg(206, '#d3dfe6')}${town(120, '#b9cbd6', [[0, 40], [44, 66], [90, 46], [140, 0], [200, 0], [220, 60], [262, 36], [320, 70]])}<rect y="118" width="320" height="10" fill="${WALK}"/><rect y="128" width="320" height="34" fill="${ROAD}"/><path d="M0 145H320" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="14 10"/>${carS(258, 143, 0.62, ...BLUE)}<rect y="162" width="320" height="44" fill="${WALK}"/><rect y="160" width="320" height="4" fill="${CURB}"/>
    ${post(160, 172, 160)}${ped(160, 68, 1.02, 'r')}
    ${post(64, 172, 120)}<path transform="translate(64 66) scale(1.500)" d="M-9 -6H-2L6 -11V11L-2 6H-9Z" fill="#36424a"/><path d="M82 58L98 74M98 58L82 74" stroke="#d0463a" stroke-width="4.500" stroke-linecap="round"/>
    ${B(254, 74, 'しーん', '#4a5a63', 22)}
    ${back(110, 180, 1.3, { top: '#e5b844', bottom: '#5a5f70' })}
    ${B(222, 192, 'あかの ときは ならない', '', 15)}`);

  // ---------- やじるしの いみ ----------
  add('arrow-meaning', '320 252', 'あおい やじるしは、しんごうが きいろや あかでも、やじるしの ほうこうに すすめる と いう いみ', `
    ${bg(252, SKY)}${cloud(286, 124, 0.6)}${town(148, FAR, [[0, 50], [40, 84], [84, 60], [120, 30], [196, 0], [206, 44], [244, 66], [288, 38], [320, 56]])}<rect y="146" width="320" height="106" fill="${GRASS}"/><path d="M118 140H204L404 252H-14Z" fill="${ROAD}"/><rect y="150" width="320" height="32" fill="${ROAD}"/><path d="M182 184L216 226" stroke="${WHITE}" stroke-width="3.500"/><path d="M62 186H178" stroke="${WHITE}" stroke-width="4"/>
    ${pole(24, 150, 116, 8)}${bar(24, 80, 46, 6)}${sigA(134, 46, 1.25, 'r', 'g')}
    ${curve('M156 176Q158 164 182 164H266', 266, 164, 0, '#5fd6bd', 7)}${shadow(144, 226, 30, 4)}${carF(144, 226, 1.35, ...ORG, true)}
    ${tag(272, 38, 'あかでも', 176, 48, 13)}${tag(258, 92, 'あおい やじるし', 176, 90, 13)}${tag(160, 237, 'やじるしの ほうへ すすめる', null, null, 14)}`);

  // ---------- じてんしゃは すすめない ----------
  {
    const bike = (x, y, s) => `${shadow(x, y + 10 * s, 24 * s, 2.5 * s)}<g transform="translate(${x} ${y}) scale(${s})"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-14 0m-9.500 0a9.500 9.500 0 1 0 19 0a9.500 9.500 0 1 0 -19 0M14 0m-9.500 0a9.500 9.500 0 1 0 19 0a9.500 9.500 0 1 0 -19 0" stroke="${INK}" stroke-width="2.600"/><path d="M-14 0L-7 -13H9L-1 0H-14M-1 0L-8 -17M14 0L8 -19H12" stroke="#4f7fa8" stroke-width="2.800"/><path d="M-12 -18H-4" stroke="${INK}" stroke-width="3.600"/></g></g>${kid(x - 7 * s, y - 21 * s, s, { rot: 6, top: '#6d8fae', bottom: '#5a5f70', armN: [[0, -12], [7, -7], [16, 1]], legN: [[1, 1], [9, 8], [7, 19]], legF: [[0, 1], [6, 12], [-3, 25]] })}`;
    add('arrow-bike-no', '320 240', 'みぎむきの やじるしで、くるまは Uターンも できるが、じてんしゃは すすめない', `
      ${bg(240, GRASS)}<rect x="22" width="116" height="240" fill="${CURB}"/><rect x="26" width="108" height="240" fill="${ROAD}"/><path d="M80 96V240" stroke="${WHITE}" stroke-width="2.600"/><path d="M28 138H78" stroke="${WHITE}" stroke-width="4"/>
      <rect x="160" width="160" height="240" fill="${SKY}"/>${town(140, FAR, [[160, 0], [184, 40], [220, 30], [258, 66], [290, 48], [320, 70]])}<rect x="160" y="138" width="160" height="102" fill="${ROAD}"/><rect x="160" y="182" width="160" height="58" fill="${WALK}"/><rect x="160" y="180" width="160" height="4" fill="${CURB}"/><rect x="158.500" width="3" height="240" fill="${WHITE}"/>
      ${carT(53, 172, 0, ...ORG, 1.15)}${curve('M53 142V118Q53 98 80 98T107 118V156', 107, 156, 90, '#5fd6bd', 6)}
      ${bike(208, 162, 1.25)}${curve('M250 150H286', 286, 150, 0, '#c3ccd0', 6)}<path d="M259 139L281 161M281 139L259 161" stroke="#d0463a" stroke-width="5.500" stroke-linecap="round"/>
      ${pole(160, 24, 24, 8)}${sigA(160, 34, 1.05, 'r', 'g')}
      ${B(52, 28, 'くるま', WHITE, 15)}${B(270, 28, 'じてんしゃ', '', 15)}${tag(80, 218, 'Uターンも できる', null, null, 12.5)}${B(240, 206, 'みぎやじるしでは', '', 14)}${B(240, 226, 'すすめない', '', 14)}`);
  }

  // ---------- きいろい やじるし ----------
  add('yellow-arrow-tram', '320 246', 'きいろい やじるしは ろめんでんしゃ だけの あいず。くるまは すすめない', `
    ${bg(246, '#f0e2c9')}${town(138, '#d9c4a2', [[0, 70], [36, 96], [70, 60], [112, 40], [214, 0], [222, 50], [262, 88], [292, 64], [320, 100]])}<rect y="136" width="320" height="110" fill="${WALK}"/><path d="M118 136H226L352 246H-26Z" fill="${ROAD}"/><path d="M164 136L134 246M182 136L212 246" stroke="#b7bdbf" stroke-width="3"/><path d="M150 136L98 246" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="12 9"/><path d="M173 118V0" stroke="#74848c" stroke-width="1.600"/>
    ${pole(16, 150, 112, 7)}${bar(16, 40, 38, 5)}${sigA(84, 38, 1.05, 'r', 'y', -90)}
    ${shadow(173, 210, 40, 4)}<path d="M173 84L160 96M173 84L186 96M160 84H186" stroke="#5d6c75" stroke-width="2.600" fill="none"/><path d="M140 204h66v8h-66z" fill="#3a4348"/><path d="M137 112Q137 98 151 98H195Q209 98 209 112V206H137Z" fill="#5f9f7f"/><path d="M200 99Q209 102 209 112V206H200Z" fill="#46806a"/><path d="M137 160H209V184H137Z" fill="#f3e6d6"/><path d="M145 118H201V152H145Z" fill="#cfe3ea"/><path d="M171.500 118h3v34h-3z" fill="#46806a"/><rect x="156" y="103" width="34" height="9" rx="2" fill="#36424a"/><circle cx="147" cy="194" r="4" fill="#d9503f"/><circle cx="199" cy="194" r="4" fill="#d9503f"/>
    ${arrow(236, 112, 0, 58, '#f0b429', 11)}
    ${shadow(78, 206, 28, 4)}${carF(78, 206, 1.25, ...RED, true)}${brake(78, 206, 1.25)}${no(26, 178, 14, 4.5)}
    ${tag(246, 50, 'きいろい やじるし', 118, 74, 13)}${tag(66, 230, 'くるまは だめ', null, null, 13)}${tag(222, 230, 'ろめんでんしゃ すすめる', null, null, 13)}`);

  // ---------- まがれない ----------
  add('right-turn-stuck', '320 244', 'むこうから くる くるまが おおいと、みぎに まがる くるまが こうさてんに たまって しまう', `
    ${bg(244, GRASS)}<path d="M0 64H320V168H0ZM96 0H224V244H96Z" fill="${WALK}"/><path d="M0 74H320V158H0ZM108 0H212V244H108Z" fill="${ROAD}"/><path d="M0 116H100M220 116H320M160 0V66M160 166V244" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="11 8"/><path d="M110 170H158M162 62H210" stroke="${WHITE}" stroke-width="4"/>
    ${roof(10, 8, 52, 40, '#c98d6e', '#b27a5e')}${tr(80, 26)}${tr(20, 186, 10)}${roof(250, 192, 52, 40, '#7f9fb5', '#6a8aa0')}${tr(240, 184, 9)}
    ${curve('M160 100Q170 92 190 94H262', 262, 94, 0, '#e8d6a8', 5)}
    ${[-4, 42, 88, 136].map(y => carT(186, y, 180, ...RED, 1.1)).join('')}${going(186, 172, 186, 214, '#f3a295', 7)}
    ${carT(146, 122, 30, ...ORG, 1.1)}${carT(134, 193, 0, ...ORG, 1.1)}${carT(134, 238, 0, ...ORG, 1.1)}
    ${tag(266, 22, 'まっすぐの', null, null, 13)}${tag(262, 46, 'くるまが つづく', 196, 44, 12)}${tag(48, 186, 'まがれない', null, null, 13)}${tag(57, 210, 'くるまが たまる', 126, 200, 12)}`);

  // ---------- つける ばしょ ----------
  add('arrow-conditions', '320 236', 'みぎやじるしを つけるのは、みぎに まがる くるまが おおい とき、ぶつかる じこを ふせぎたい とき。みぎせんようの しゃせんが いる', `
    ${bg(236, '#cdbf9e')}<path d="M0 0H320V40H0Z" fill="${ROAD}"/><path d="M24 40H236V236H24Z" fill="${WALK}"/><path d="M34 30H226V236H34Z" fill="${ROAD}"/><path d="M98 44H162V236H98Z" fill="#8a7a63"/><path d="M98 52V236" stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 9"/><path d="M162 46V236" stroke="${WHITE}" stroke-width="3.500"/><path d="M36 46H160" stroke="${WHITE}" stroke-width="5"/>
    ${mark(66, 76, 0, 1.2)}${mark(128, 74, 1, 1.2)}${carT(66, 162, 0, ...BLUE, 1.15)}${[122, 168, 214].map(y => carT(130, y, 0, ...ORG, 1.15)).join('')}${carT(194, 84, 180, ...RED, 1.15)}${carT(194, 176, 180, ...RED, 1.15)}
    ${tr(280, 62, 15)}${roof(258, 180, 48, 44, '#c98d6e', '#b27a5e')}
    ${tag(236, 20, 'みぎせんよう しゃせん', 132, 62, 12.5)}${T(276, 104, 'まがる', 14, '', 'middle', 700)}${T(276, 123, 'くるまが', 14, '', 'middle', 700)}${T(276, 142, 'おおい', 14, '', 'middle', 700)}${going(244, 118, 152, 124, WHITE, 4)}`);

  // ---------- むだに またされる ----------
  add('arrow-cost', '320 246', 'みぎに まがる くるまが すくない ところに やじるしを つけると、ほかの くるまや ひとが むだに またされる', `
    ${bg(246, '#dfe7dc')}${town(134, '#c2d0be', [[0, 60], [34, 36], [70, 70], [104, 20], [190, 0], [200, 40], [240, 74], [280, 46], [320, 66]])}<rect y="132" width="320" height="114" fill="${WALK}"/><path d="M92 132H182L262 246H-30Z" fill="${ROAD}"/><path d="M182 132L262 246H269L185 132Z" fill="${CURB}"/><rect y="138" width="320" height="16" fill="${ROAD}"/><path d="M122 158L96 246" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="12 8"/><path d="M160 157L200 246" stroke="${WHITE}" stroke-width="3.200"/><path d="M78 157H160" stroke="${WHITE}" stroke-width="3.500"/>
    ${pole(20, 146, 108, 7)}${bar(20, 100, 38, 5)}${sigA(150, 38, 1.05, 'r', 'g')}
    ${mark(146, 188, 1, 1.35)}
    ${carF(94, 180, 0.85, ...GREEN, true)}${brake(94, 180, 0.85)}${shadow(52, 232, 28, 4)}${carF(52, 232, 1.3, ...BLUE, true)}${brake(52, 232, 1.3)}
    ${shadow(262, 196, 12, 2)}${person(262, 196, 1.15, { top: '#c9634e', long: true })}${shadow(294, 200, 12, 2)}${person(294, 200, 1.25, { top: '#5f9f7f', bottom: '#5a5f70' })}
    ${say(36, 158, 56, 26, 48, 186, ['まつ…'], 14)}${say(276, 118, 56, 26, 282, 144, ['まつ…'], 14)}${tag(208, 228, 'まがる くるまは 0だい', 148, 200, 13)}`);

  // ---------- みぎやじるしが でる じゅんばん ----------
  // ひだりに くるまから みた しんごう、みぎに うえから みた こうさてん
  const LAMP = (x, y, c) => `<rect x="${x - 8}" y="${y - 15}" width="16" height="30" rx="4" fill="#36424a"/>${[['r', -7], ['g', 7]].map(([k, d]) => `${k === c ? `<circle cx="${x}" cy="${y + d}" r="11" fill="${LC[k][0]}" opacity=".3"/>` : ''}<circle cx="${x}" cy="${y + d}" r="5" fill="${k === c ? LC[k][0] : '#56616a'}"/>`).join('')}`;
  const step = (on, k, n, l, cars, over = '', h = 184) => `
    ${bg(h, SKY)}${town(112, FAR, [[0, 34], [20, 18], [46, 44], [80, 26], [112, 50], [132, 30]])}<rect y="110" width="132" height="${h - 110}" fill="#d3c2a2"/>${pole(8, 116, 80, 6)}${bar(8, 20, 40, 5)}${sigA(68, 40, 1, on, k)}
    ${num(16, 130, n)}${l}
    <rect x="132" width="188" height="${h}" fill="${GRASS}"/><path d="M132 44H320V136H132ZM180 0H272V${h}H180Z" fill="${WALK}"/><path d="M132 52H320V128H132ZM188 0H264V${h}H188Z" fill="${ROAD}"/><path d="M132 90H184M288 90H320M226 0V46M226 134V${h}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="8 6"/><path d="M190 134H224M228 46H262" stroke="${WHITE}" stroke-width="3.500"/><path d="${[0, 1, 2, 3, 4, 5].map(i => `M268 ${55 + i * 12.4}h16v7h-16z`).join('')}" fill="${WHITE}"/>
    ${roof(140, 8, 30, 26, '#c98d6e', '#b27a5e')}${tr(156, 158, 10)}${roof(286, 150, 28, 24, '#7f9fb5', '#6a8aa0')}<rect x="131" width="2.500" height="${h}" fill="${WHITE}"/>${cars}${over}`;
  const L2 = (a, ...m) => T(31, 135, a, a.length > 6 ? 13.5 : 15, '', 'start', 700) + m.map((s, i) => T(66, 157 + i * 17, s, 12.5)).join('');
  const bl = carT(207, 157, 0, ...BLUE, 0.9);
  add('arrow-step1', '320 184', '1. あお。みぎに まがる くるまは むこうの くるまが とぎれるのを まつ', step('g', 0, 1, L2('あお', 'きれめを まつ'), `${bl}${carT(245, 20, 180, ...RED, 0.9)}${carT(245, 72, 180, ...RED, 0.9)}${going(245, 98, 245, 122, '#f3a295', 5)}${carT(214, 98, 25, ...ORG, 0.9)}`));
  add('arrow-step2', '320 184', '2. きいろ。こうさてんの なかに みぎに まがる くるまが のこって いる', step('y', 0, 2, L2('きいろ', 'まだ のこって いる'), `${bl}${carT(245, 22, 180, ...RED, 0.9)}<circle cx="215" cy="96" r="25" fill="#f8e3a0" opacity=".45"/>${carT(215, 96, 32, ...ORG, 0.9)}`));
  add('arrow-step3', '320 184', '3. あかに なると どうじに みぎやじるし。まっすぐの くるまは とまり、みぎに まがる くるまが ながれる。まがった さきの ほこうしゃしんごうは あか', step('r', 'g', 3, L2('あか＋やじるし', 'まがった さきの', 'ひとは あか'), `${bl}${carT(245, 24, 180, ...RED, 0.9)}${curve('M212 118Q214 71 252 71H300', 300, 71, 0, '#5fd6bd', 5)}${carT(236, 72, 78, ...ORG, 0.9)}${LAMP(296, 24, 'r')}`));
  {
    const mini = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-7" width="34" height="14" rx="6.500" fill="#36424a"/><circle cx="-10" r="4" fill="#56616a"/><circle r="4" fill="#56616a"/><circle cx="10" r="8.500" fill="#d9503f" opacity=".35"/><circle cx="10" r="4.600" fill="#e8604d"/></g>`;
    add('arrow-step4', '320 184', '4. やじるしが おわる ときは、きいろの あと、ぜんぶの ほうこうを あかに する', step('y', 0, 4, L2('きいろの あと', 'やじるしが おわる'), `${bl}${carT(245, 22, 180, ...RED, 0.9)}${carT(154, 71, 90, ...GREEN, 0.9)}`, `${mini(198, 60, 0)}${mini(248, 120, 180)}${mini(256, 61, 90)}${mini(197, 127, -90)}${going(114, 97, 170, 97, '#e09d62', 6)}<rect x="184" y="78" width="84" height="20" rx="10" fill="${WHITE}"/>${T(226, 93, 'ぜんぶ あか', 13)}`));
  }

  // ---------- かんちき ----------
  add('right-turn-sensor', '320 248', 'みぎに まがりたい くるまを かんちきで みつけて、くるまの おおさに あわせて やじるしの じかんを かえる', `
    ${bg(248, SKY)}${cloud(60, 58, 0.6)}${town(128, FAR, [[0, 24], [40, 44], [86, 30], [130, 50], [180, 28], [230, 56], [272, 34], [320, 48]])}<rect y="126" width="320" height="26" fill="${ROAD}"/><path d="M0 129H320" stroke="${WHITE}" stroke-width="2"/>
    <path d="M192 52L112 142H238Z" fill="#a893d3" opacity=".3"/><path d="M192 52L112 142M192 52L238 142" stroke="#8f78c0" stroke-width="2" stroke-dasharray="6 5"/>
    ${pole(288, 142, 112, 8)}${bar(186, 288, 36, 6)}<path d="M184 38h16v7h-16z" fill="#5d6c75"/><rect x="176" y="43" width="32" height="13" rx="4" fill="#36424a"/><circle cx="192" cy="54" r="4.500" fill="#cbbbe8"/>
    ${carS(46, 144, 0.98, ...ORG)}${carS(120, 144, 0.98, ...ORG)}${carS(194, 144, 0.98, ...ORG)}
    ${tag(88, 26, 'かんちきが かぞえる', 184, 49, 13)}
    <rect y="152" width="320" height="96" fill="#d8c6a3"/><path d="M0 200H320" stroke="${WHITE}" stroke-width="2.500"/>
    ${B(38, 181, 'おおい', '', 14)}${B(38, 229, 'すくない', '', 14)}${[88, 114, 140].map(x => carT(x, 176, 0, ...ORG, 0.85)).join('')}${carT(88, 224, 0, ...ORG, 0.85)}
    ${arw(174, 176, 0.9, 'g')}${arw(174, 224, 0.9, 'g')}<rect x="196" y="164" width="114" height="24" rx="5" fill="#1f8a74"/><rect x="196" y="212" width="64" height="24" rx="5" fill="#1f8a74"/>${T(253, 181, 'やじるし ながく', 13, WHITE, 'middle', 700)}${T(228, 229, 'みじかく', 13, WHITE, 'middle', 700)}`);

  // ---------- じさしき ----------
  add('jisa-shiki', '320 252', 'じさしきしんごうは、むかいあう 2つの ほうこうの うち、かたほうの あおを ながく する。じぶんが あかでも むこうは まだ あお', `
    ${bg(252, SKY)}${town(116, FAR, [[0, 40], [30, 60], [70, 30], [112, 50], [152, 70], [200, 36], [240, 56], [290, 40], [320, 60]])}<rect y="114" width="320" height="42" fill="${ROAD}"/><rect y="110" width="320" height="6" fill="${WALK}"/><rect x="158.500" width="3" height="156" fill="${WHITE}"/>
    ${pole(16, 118, 66, 6)}${bar(16, 40, 58, 5)}${hsig(84, 58, 1, 'r')}${pole(304, 118, 66, 6)}${bar(280, 304, 58, 5)}${hsig(236, 58, 1, 'g')}
    <path d="M38 118H122" stroke="${WHITE}" stroke-width="4"/>${shadow(80, 150, 24, 3)}${carF(80, 150, 0.95, ...ORG, true)}${brake(80, 150, 0.95)}${shadow(226, 148, 24, 3)}${carF(226, 148, 0.95, ...RED)}${going(268, 120, 268, 148, '#5fd6bd', 6)}
    ${B(80, 26, 'じぶんの がわ', '', 14.5)}${B(240, 26, 'むこうの がわ', '', 14.5)}
    <rect y="156" width="320" height="96" fill="#d8c6a3"/>${B(42, 180, 'じぶん', '', 13.5)}${B(42, 214, 'むこう', '', 13.5)}
    <rect x="76" y="164" width="232" height="24" rx="4" fill="#d9503f"/><path d="M80 164H170V188H80Q76 188 76 184V168Q76 164 80 164Z" fill="#1f8a74"/><rect x="76" y="198" width="232" height="24" rx="4" fill="#d9503f"/><path d="M80 198H256V222H80Q76 222 76 218V202Q76 198 80 198Z" fill="#1f8a74"/>
    ${T(123, 181, 'あお', 13.5, WHITE, 'middle', 700)}${T(262, 181, 'あか', 13.5, WHITE, 'middle', 700)}${T(140, 215, 'あおを ながく', 13.5, WHITE, 'middle', 700)}${T(282, 215, 'あか', 13.5, WHITE, 'middle', 700)}
    <path d="M212 160V230" stroke="${INK}" stroke-width="2.600" stroke-dasharray="5 4"/>${tag(212, 239, 'いま', null, null, 13)}`);

  // ---------- じさしきの いた ----------
  add('jisa-board', '320 240', 'しんごうの よこに「じさしき」の いたを つけて、むこうは まだ あおかも しれないと しらせる', `
    ${bg(240, '#d9e6dc')}${town(136, '#bcd0bd', [[0, 40], [40, 60], [84, 36], [120, 10], [210, 0], [220, 30], [256, 56], [296, 36], [320, 50]])}<rect y="134" width="320" height="106" fill="${GRASS}"/><path d="M116 134H214L372 240H-40Z" fill="${ROAD}"/><path d="M168 134L186 240" stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 9"/>
    ${pole(16, 150, 134, 8)}${bar(16, 300, 40, 6)}${hsig(98, 42, 1.25, 'r')}
    <rect x="186" y="18" width="112" height="46" rx="4" fill="#b7bdbf"/><rect x="184" y="16" width="112" height="46" rx="4" fill="${WHITE}"/><rect x="188" y="20" width="104" height="38" rx="2" fill="none" stroke="#2f5f9a" stroke-width="2.500"/>${T(240, 46, 'じさしき', 20, '#2f5f9a', 'middle', 700)}
    ${tag(238, 86, '「じさしき」の いた', 240, 60, 13)}
    ${shadow(218, 178, 24, 3)}${carF(218, 178, 1.05, ...RED)}${going(256, 158, 276, 184, '#f3a295', 6)}${shadow(110, 206, 28, 4)}${carF(110, 206, 1.25, ...ORG, true)}
    ${say(88, 110, 164, 28, 194, 142, ['むこうは まだ あおかも'], 13.5)}
    <rect y="214" width="320" height="26" fill="#8a4a3e"/>${T(160, 232, 'あかだと おもって まがると あぶない', 14, WHITE, 'middle', 700)}`);

  // ---------- じさしきで やじるしを ださない ----------
  add('jisa-no-arrow', '320 240', 'じさしきでは、あおが みじかく なる がわからは いちにちじゅう みぎに まがれない。ながく なる がわに やじるしは ださない', `
    ${bg(240, '#e9e2cf')}${town(150, '#d3c8ac', [[0, 60], [30, 84], [70, 50], [116, 70], [160, 40]])}<rect y="148" width="160" height="92" fill="${WALK}"/><path d="M66 148H132L160 186H10Z" fill="${ROAD}"/><rect x="160" width="160" height="240" fill="${SKY}"/>${town(150, FAR, [[160, 0], [160, 70], [200, 44], [240, 80], [280, 56], [320, 74]])}<rect x="160" y="148" width="160" height="92" fill="${WALK}"/><path d="M196 148H274L312 186H160V184Z" fill="${ROAD}"/><path d="M0 184H320V240H0Z" fill="${WALK}"/><rect y="184" width="320" height="3" fill="${CURB}"/><rect x="158.500" width="3" height="240" fill="${WHITE}"/>
    ${post(36, 178, 112)}<circle cx="37" cy="80" r="31" fill="#b7bdbf"/><circle cx="36" cy="78" r="31" fill="${WHITE}"/><circle cx="36" cy="78" r="28.500" fill="#2f62ab"/><path d="M39 98V77H26M39 80V66" stroke="${WHITE}" stroke-width="6.500" fill="none"/><path d="M39 54L48.500 68H29.500ZM14 77L27 67.500V86.500Z" fill="${WHITE}"/>
    ${shadow(98, 182, 22, 3)}${carF(98, 182, 0.95, ...ORG, true)}${curve('M98 142V122Q98 104 116 104H132', 132, 104, 0, '#9a968a', 6)}<path d="M107 93L129 115M129 93L107 115" stroke="#d0463a" stroke-width="5.500" stroke-linecap="round"/>
    ${pole(306, 178, 126, 7)}${bar(280, 306, 66, 5)}${hsig(234, 66, 1, 'g')}<rect x="250" y="85" width="30" height="30" rx="7" fill="#f4f8fa" stroke="#74848c" stroke-width="2.200" stroke-dasharray="4 3"/><path transform="translate(265 100)" d="M-8 -2.600H0V-7.500L9 0L0 7.500V2.600H-8Z" fill="#b7bdbf"/>${no(265, 100, 18, 4)}${shadow(226, 178, 22, 3)}${carF(226, 178, 0.95, ...RED, true)}
    ${B(80, 26, 'みじかく なる がわ', '', 14)}${B(240, 26, 'ながく なる がわ', '', 14)}
    ${B(80, 208, 'いちにちじゅう', '', 13.5)}${B(80, 228, 'みぎに まがれない', '', 13.5)}${B(240, 208, 'やじるしは ださない', '', 13.5)}${B(240, 228, '（まよう から）', '', 13.5)}`);

  // ---------- まがった さきの しんごう ----------
  add('arrow-look', '320 260', 'やじるしが でて いる あいだ、みぎに まがった さきの よこだんほどうの ほこうしゃしんごうが あかか みる', `
    ${bg(260, SKY)}${cloud(196, 28, 0.7)}${town(130, FAR, [[0, 30], [26, 50], [60, 0], [128, 0], [136, 40], [170, 60], [210, 36], [250, 54], [320, 40]])}<rect y="126" width="320" height="134" fill="${WALK}"/><path d="M62 126H122L128 138H320V198H112L84 260H-60L0 198V138H52Z" fill="${ROAD}"/><path d="M112 198H320V202H116L90 260H83Z" fill="${CURB}"/><path d="M150 168H190M286 168H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="12 8"/><path d="${[0, 1, 2, 3, 4].map(i => { const y = 141 + i * 11.6, k = i * 3; return `M${208 - k} ${n1(y)}H${262 + k}L${264 + k} ${n1(y + 6.5)}H${206 - k}Z`; }).join('')}" fill="${WHITE}"/>
    ${pole(20, 132, 110, 6)}${sigA(72, 42, 1.02, 'r', 'g')}
    ${post(288, 134, 126)}${ped(288, 70, 0.92, 'r')}
    ${curve('M156 154H256', 256, 154, 0, '#1f9d86', 6)}${carS(142, 164, 0.98, ...ORG)}
    <path d="M232 200L282 58" stroke="${INK}" stroke-width="2.200" stroke-dasharray="5 5"/>${shadow(226, 250, 20, 3)}${back(226, 250, 1.55, { top: '#6a98bd', bottom: '#5a5f70' })}
    ${say(146, 226, 92, 30, 206, 218, ['あかかな？'], 15)}`);

  // ---------- かごと おもり ----------
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const wt = (x, y, w, h, n = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#36424a"/><path d="${[...Array(n)].map((_, i) => `M${x + 4} ${n1(y + 4 + i * (h - 4) / n)}h${w - 8}v${n1((h - 4) / n - 4)}h-${w - 8}z`).join('')}" fill="#5f6c74"/>`;
  const sheave = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#36424a"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.88)}" fill="#98a5ac"/><circle cx="${x - 1}" cy="${y - 1}" r="${n1(r * 0.8)}" fill="#c9d2d6"/>`;
  const spin = (x, y, r, c = '#c9634e', w = 5) => { const a = n1(r * 0.82), b = n1(r * 0.57); return `<path d="M${n1(x - a)} ${n1(y - b)}A${r} ${r} 0 0 1 ${n1(x + a)} ${n1(y - b)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${n1(x + a)} ${n1(y - b)}) rotate(58)" d="M${w * 2} 0L${-w * 0.6} ${-w * 1.4}V${w * 1.4}Z" fill="${c}"/>`; };
  add('elev-counterweight', '320 274', 'かごとおもりは1ぽんのロープのりょうはしにつながっている。かごがあがると、おもりはさがる', `
    ${bg(274, '#f0e2c9')}<rect x="10" width="180" height="244" fill="#566570"/><rect x="18" width="164" height="244" fill="#6f7e88"/><path d="M34 82H40V244H34ZM118 82H122V244H118ZM170 82H174V244H170Z" fill="#8d9ca4"/><rect width="320" height="8" fill="#a97b55"/><rect x="10" y="74" width="180" height="9" fill="#b7ab94"/><path d="M62 74h16v9h-16zM138 74h16v9h-16z" fill="#4a5a63"/>
    <path d="M190 88H320V96H190ZM190 164H320V172H190ZM190 240H320V248H190Z" fill="#c98f66"/><rect y="244" width="320" height="30" fill="#c3ad86"/>
    ${plant(302, 240)}${plant(302, 88)}
    <path d="M94 74L100 52H128L134 74Z" fill="#4a5a63"/>${sheave(108, 42, 36)}<circle cx="108" cy="42" r="15" fill="#a84c39"/><circle cx="107" cy="41" r="13" fill="#d9634f"/>${spin(108, 42, 23)}
    <path d="M70 138V42A38 38 0 0 1 146 42V112" stroke="#2c3337" stroke-width="4" fill="none"/><path d="M69 138V42A39 39 0 0 1 108 3" stroke="#6f7a80" stroke-width="1.300" fill="none"/>
    ${cage(38, 144, 66, 74, person(59, 210, 1.12, { top: '#6a98bd', bottom: '#5a5f70' }) + person(85, 210, 0.95, { top: '#e5b844', long: true }))}${wt(131, 112, 30, 66, 5)}
    ${arrow(26, 146, 0, 48, '#f0b27a', 8)}${arrow(146, 236, 180, 44, '#8fc3ea', 8)}
    ${tag(238, 34, 'まきあげき（モーター）', 112, 42, 12.5)}${tag(236, 124, 'おもり', 150, 136, 13)}${tag(236, 190, 'かご', 98, 194, 13)}${tag(218, 222, 'さがる', null, null, 13)}${tag(43, 118, 'あがる', null, null, 13)}
    ${T(160, 264, 'おもさが つりあうので、ちいさな ちからで うごく', 12.8)}`);

  // ---------- こすれる ちから ----------
  add('elev-traction-friction', '320 246', 'ロープはくるまにかけてあるだけ。くるまとロープがこすれるちからで、ロープがおくられる', `
    ${bg(246, '#dfe4e2')}<path d="M0 34H320M0 70H320M0 106H320M0 142H320" stroke="#cfd6d4" stroke-width="2"/><rect y="164" width="320" height="82" fill="#5f6e78"/><rect y="164" width="320" height="16" fill="#a9a08c"/><rect y="164" width="320" height="4" fill="#c6bda8"/><path d="M66 164H96V180H66ZM176 164H206V180H176Z" fill="#3f4c54"/>
    <path d="M102 164L118 96H154L170 164Z" fill="#48555c"/><path d="M102 164L118 96H132L122 164Z" fill="#5d6c75"/>${sheave(136, 84, 54)}<circle cx="136" cy="84" r="12" fill="#48555c"/><circle cx="135" cy="83" r="8" fill="#7f8f98"/>${spin(136, 84, 28, '#c97f3e', 7)}
    <path d="M81 194V84A55 55 0 0 1 191 84V188" stroke="#8a6f4a" stroke-width="9" fill="none"/><path d="M81 194V84A55 55 0 0 1 191 84V188" stroke="#c4a677" stroke-width="5" fill="none" stroke-dasharray="4 4"/>
    <path d="M${[-62, -36, -10, 16, 42].map(a => { const t = a * Math.PI / 180, p = r => `${n1(136 + r * Math.sin(t))} ${n1(84 - r * Math.cos(t))}`, q = (r, e) => { const u = (a + e) * Math.PI / 180; return `${n1(136 + r * Math.sin(u))} ${n1(84 - r * Math.cos(u))}`; }; return `${p(50)}L${q(44, 7)}M${q(50, 9)}L${q(44, 16)}`; }).join('M')}" stroke="#d0463a" stroke-width="3" stroke-linecap="round"/>
    ${arrow(56, 108, 0, 34, '#e09d62', 8)}${arrow(216, 150, 180, 34, '#6a98bd', 8)}
    ${cage(46, 200, 70, 60)}${wt(174, 188, 34, 70, 4)}${tag(81, 228, 'かご', null, null, 13)}${tag(250, 224, 'おもり', 194, 214, 13)}
    ${tag(258, 24, 'こすれる ちから', 164, 45, 13)}${T(253, 55, '（まさつ）で おくる', 12.5)}${tag(267, 128, 'まきとらない', null, null, 13)}`);

  // ---------- トラクションしきと まきどうしき ----------
  add('elev-traction-vs-drum', '320 278', 'トラクションしきは、まわるくるまにロープをかけて、こすれるちからでおくる。まきどうしきは、ドラムにロープをまきとる。ひくいたてものむけ', `
    ${bg(278, SKY)}<rect x="160" width="160" height="278" fill="#e4ebd9"/>${cloud(282, 78, 0.6)}${town(228, FAR, [[0, 60], [20, 90], [34, 0], [134, 0], [134, 110], [160, 60]])}${tree(178, 230, 1.2)}${tree(306, 230, 1)}<rect y="226" width="320" height="52" fill="#c9b78f"/><rect x="158.500" width="3" height="278" fill="${WHITE}"/>
    <rect x="22" y="48" width="118" height="180" fill="#dcc39c"/><rect x="130" y="48" width="10" height="180" fill="#c4a87e"/><rect x="16" y="44" width="130" height="6" fill="#a97b55"/><rect x="42" y="54" width="82" height="174" fill="#6f7e88"/><path d="M26 70h11v16h-11zM26 106h11v16h-11zM26 142h11v16h-11zM26 178h11v16h-11z" fill="#cfe3ea"/><path d="M42 106H124" stroke="#a9a08c" stroke-width="5"/>
    ${sheave(83, 81, 21)}<circle cx="83" cy="81" r="4" fill="#48555c"/><path d="M61 152V81A22 22 0 0 1 105 81V140" stroke="#2c3337" stroke-width="3.500" fill="none"/>${spin(83, 82, 13, '#d9634f', 3.5)}
    ${cage(45, 158, 32, 42, person(61, 192, 0.72, { top: '#6a98bd' }))}${wt(96, 140, 18, 44)}
    <rect x="196" y="112" width="100" height="116" fill="#e3b79a"/><rect x="287" y="112" width="9" height="116" fill="#c98f72"/><path d="M188 114L246 88L304 114Z" fill="#b0705a"/><rect x="206" y="118" width="74" height="110" fill="#6f7e88"/><path d="M206 156H280" stroke="#a9a08c" stroke-width="5"/>
    <path d="M216 124h5v26h-5zM265 124h5v26h-5z" fill="#36424a"/><rect x="221" y="125" width="44" height="24" rx="4" fill="#98a5ac"/><path d="M227 125v24M232 125v24M237 125v24M242 125v24" stroke="#2c3337" stroke-width="3.500"/><path d="M243 137V174" stroke="#2c3337" stroke-width="3.500"/>${cage(224, 180, 38, 42, person(243, 214, 0.72, { top: '#c9634e', long: true }))}
    ${B(80, 20, 'トラクションしき', '', 15)}${T(80, 38, '（いちばん おおい）', 12.5)}${B(240, 20, 'まきどうしき', '', 15)}${T(240, 38, '（ひくい たてもの）', 12.5)}
    ${tag(61, 214, 'かご', null, null, 12)}${tag(119, 202, 'おもり', 105, 176, 12)}${tag(290, 172, 'ドラム', 262, 142, 12)}${tag(188, 200, 'かご', 228, 200, 12)}
    ${B(80, 250, 'かけて こすって', '', 13.5)}${B(80, 269, 'おくる', '', 13.5)}${B(240, 250, 'ドラムに', '', 13.5)}${B(240, 269, 'まきとる', '', 13.5)}`);
})();
