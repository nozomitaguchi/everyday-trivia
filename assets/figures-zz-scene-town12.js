// 場面の図 まちのなか その12（しんごうの ならび・ゆきぐに・ひとの しんごう・おと）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, drop, person, add } = window.AHA_SCENE;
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
  const vsig = (x, y, s, on) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>${['r', 'y', 'g'].map((c, i) => lamp(0, i * 31 - 31, 12, c, c === on)).join('')}</g>`;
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
  // 3しょくの いろを ぜんぶ 見せる しんごう。l は ならび、v なら たて
  const sig3 = (x, y, s, l, v = false, on = 'gyr') => `<g transform="translate(${x} ${y}) scale(${s})">${v ? '<rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>' : '<rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>'}${[...l].map((c, i) => v ? lamp(0, i * 31 - 31, 12, c, on.includes(c), on.length < 2 && c === on) : lamp(i * 31 - 31, 0, 12, c, on.includes(c), on.length < 2 && c === on)).join('')}</g>`;
  const stars = l => `<path d="${l.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fbeeb4" stroke-width="2.600" stroke-linecap="round"/>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  LC.k = ['#d9cfa2', '#f6f0d6', '#5b584d'];
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  // ゆき
  const SN = '#f4f8fb', SNB = '#d5e2ea';
  const flakes = (l, r = 2.6) => `<path d="${l.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${SN}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const hcap = (x, y, s, h = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-48 -9Q-52 ${-19 - 13 * h} -26 ${-19 - 17 * h}Q0 ${-19 - 24 * h} 26 ${-19 - 17 * h}Q52 ${-19 - 13 * h} 48 -9Q42 -18.500 34 -18.500H-34Q-42 -18.500 -48 -9Z" fill="${SN}"/><path d="M48 -9Q42 -18.500 34 -18.500H-34Q-42 -18.500 -48 -9Q-47 -20 -34 -23H30Q44 -22 48 -9Z" fill="${SNB}"/></g>`;
  const vcap = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 -39Q-21 -57 -9 -61Q0 -65 9 -61Q21 -57 18 -39Q14 -52 0 -52T-18 -39Z" fill="${SN}"/><path d="M-18 -39Q-18 -56 0 -56T18 -39Q14 -52 0 -52T-18 -39Z" fill="${SNB}"/></g>`;
  const fir = (x, y, s, sk = 0) => `<g transform="translate(${x} ${y}) skewX(${sk}) scale(${s})"><path d="M-2.500 0h5v-8h-5z" fill="#8a6449"/><path d="M-15 -6L0 -28L15 -6ZM-12 -20L0 -40L12 -20ZM-9 -33L0 -52L9 -33Z" fill="#46806a"/><path d="M-9 -15L0 -28L9 -15Q4 -18 0 -14T-9 -15ZM-7 -28L0 -40L7 -28Q3 -31 0 -27T-7 -28ZM-6 -39L0 -52L6 -39Q3 -42 0 -38T-6 -39Z" fill="${SN}"/></g>`;
  // ひとの しんごう。old は でんきゅうの かた（まど ぜんたいが ひかる）。on は r / g
  const win = (y, c, on, old) => { const g = c === 'r' ? stand : walk, L = LC[c]; return `<path d="M-25 ${y - 25}H25V${y + 25}H-25Z" fill="${old ? (on ? L[0] : L[2]) : '#23282c'}"/>${old && on ? `<circle cy="${y}" r="22" fill="${L[1]}" opacity=".45"/>` : ''}<path d="M-28 ${y - 25}H28L25 ${y - 20}H-25Z" fill="#4a5a63"/><g transform="translate(0 ${y + 1}) scale(1.120)">${g(old ? (on ? WHITE : '#a5a69d') : on ? (c === 'r' ? '#f0604d' : '#3fd0b2') : c === 'r' ? '#4a4240' : '#3b4a47')}</g>`; };
  const ped = (x, y, s, on, old = false, halo = true) => `<g transform="translate(${x} ${y}) scale(${s})">${on && halo ? `<circle cy="${on === 'r' ? -27 : 28}" r="41" fill="${LC[on][0]}" opacity=".2"/>` : ''}<rect x="-31" y="-59" width="62" height="118" rx="7" fill="#74848c"/><rect x="-31" y="-59" width="57" height="118" rx="7" fill="#8d9ca4"/>${win(-27, 'r', on === 'r', old)}${win(28, 'g', on === 'g', old)}</g>`;
  // ひとつだけの まど
  const one = (x, y, s, art, halo = '', bgc = '#23282c') => `${halo ? `<circle cx="${x}" cy="${y}" r="${n1(46 * s)}" fill="${halo}" opacity=".2"/>` : ''}<g transform="translate(${x} ${y}) scale(${s})"><rect x="-35" y="-35" width="70" height="70" rx="8" fill="#5b6a73"/><rect x="-35" y="-35" width="65" height="70" rx="8" fill="#7f8f98"/><rect x="-29" y="-29" width="58" height="58" rx="3" fill="${bgc}"/><path d="M-33 -31H33L29 -27H-29Z" fill="#4a5a63"/><g transform="translate(0 1.500) scale(.920)">${art}</g></g>`;
  const hatR = c => `<g fill="${c}"><path d="M-6 -20.500Q-6 -26 0 -26T6 -20.500H11V-17.500H-11V-20.500Z"/><circle cy="-13.500" r="5.500"/><path d="M-8 -9H8Q14 -9.500 22 -8.500Q25 -6 22 -3.500L10 -1Q12 6 8 11V22H1V13H-1V22H-8V11Q-12 6 -10 -1L-22 -3.500Q-25 -6 -22 -8.500Q-14 -9.500 -8 -9Z"/></g>`;
  const hatG = c => `<g fill="${c}"><path d="M-5 -20Q-5 -26 1 -26T7 -20.500L12 -20V-17.200L-9 -17.500V-20.300Z"/><circle cx="1.500" cy="-13.500" r="5.300"/><circle cx="7.300" cy="-12.500" r="1.900"/><path d="M-4 -9H5Q12 -3 10 6L9 9L17 19L12 23L1 13L-8 23L-14 20L-6 8Q-10 -4 -4 -9Z"/></g><path d="M1 -5L12 -2L18 -6M-4 -5L-11 1L-13 6" stroke="${c}" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand = c => `<g stroke="${c}" stroke-linecap="round" fill="none"><path d="M-8.500 -2V-14M-2.800 -3V-20M3 -3V-19M8.700 -1V-13" stroke-width="5"/><path d="M9 9L16.500 -1" stroke-width="5.400"/></g><path d="M-11 -5H11.200V8Q10 20 0 20T-11 7Z" fill="${c}"/>`;
  const OR = '#f0913e', G = '#3fd0b2', R = '#f0604d';
  // スピーカーつきの はしらの おと
  const wave = (x, y, d, c = '#8f78c0', s = 1) => `<path transform="translate(${x} ${y}) scale(${d * s} ${s})" d="M0 -5Q5 0 0 5M6 -10Q15 0 6 10M12 -15Q25 0 12 15" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const spk = (x, y, d = 1) => `<path transform="translate(${x} ${y}) scale(${d} 1)" d="M-9 -6H-2L6 -11V11L-2 6H-9Z" fill="#36424a"/>`;

  // ---------- ばしょで おぼえる ----------
  add('order-memory', '320 210', 'しんごうの ならびの じゅんばんを おぼえて、ばしょで いろを みわける ひとも いる', `
    ${bg(210, '#d9d9cb')}${town(160, '#c4c5b8', [[0, 30], [30, 60], [66, 40], [104, 70], [150, 46], [196, 84], [230, 50], [270, 74], [320, 40]])}<rect y="156" width="320" height="54" fill="#8b8c84"/><rect y="186" width="320" height="24" fill="#cfc8ac"/><rect y="184" width="320" height="4" fill="#aba58c"/><path d="M0 170H320" stroke="#e8e6da" stroke-width="2.600" stroke-dasharray="16 12"/>
    ${pole(304, 188, 172, 8)}${bar(270, 304, 50, 6)}${sig3(210, 50, 1.3, 'kkk', false, '')}${lamp(250.300, 50, 15.600, 'k', 1)}
    <circle cx="112" cy="124" r="3" fill="${WHITE}"/><circle cx="104" cy="114" r="4.500" fill="${WHITE}"/>
    ${shadow(136, 202, 18, 3)}${kid(136, 170, 1.55, { head: -20, top: '#6d8fae', bottom: '#5a5f70', armN: [[0, -13], [8, -10], [7, -17]] })}
    <rect x="8" y="56" width="126" height="48" rx="16" fill="${WHITE}"/>${B(71, 76, 'みぎの はしが', '', 13)}${B(71, 94, 'ついて いる＝あか', '', 13)}`);

  // ---------- あかは どっち？ ----------
  add('red-right-look', '320 236', 'みてみよう。ほどうからよこのしんごうをみあげて、あかがどちらがわにあるか、きがどちらがわにあるかくらべる', `
    ${bg(236, SKY)}${cloud(284, 30, 0.7)}${town(142, FAR, [[96, 0], [122, 34], [150, 52], [184, 30], [230, 58], [262, 24], [290, 44], [320, 30]])}<rect y="138" width="320" height="98" fill="${GRASS}"/><path d="M168 138H178L160 236H0V214Z" fill="${WALK}"/><path d="M178 138H222L380 236H160Z" fill="${ROAD}"/><path d="M178 138L160 236H153L175 138Z" fill="${CURB}"/><path d="M200 138L268 236" stroke="${WHITE}" stroke-width="3" stroke-dasharray="11 8"/>
    ${tree(40, 186, 2.5)}${tree(120, 152, 1, '#7fb08a')}${pole(150, 176, 134, 7)}${bar(150, 172, 58, 5)}${hsig(222, 58, 1.1, 'r')}
    ${back(88, 224, 1.85, { top: '#6a98bd', bottom: '#5a5f70' })}${back(126, 226, 1.35, { top: '#c9634e', bottom: '#4f6f8c', long: true })}
    ${tag(222, 98, 'あかは どっち？', null, null, 14)}${tag(60, 28, 'きは どっち？', 42, 104, 14)}`);

  // ---------- あお きいろ あか ----------
  add('signal-horizontal-order', '320 196', 'よこのしんごうは、ひだりからあお、きいろ、あかのじゅん', `
    ${bg(196, '#cfe4ec')}${cloud(46, 34, 1)}${cloud(286, 118, 0.8)}<path d="M0 196V136H26V120H58V146H84V196ZM250 196V150H276V134H320V196Z" fill="#b5cdd6"/><rect y="154" width="320" height="42" fill="#b9ccd3"/>
    <path d="M0 58H40V70H0Z" fill="#8d9ca4"/><path d="M0 66H40V70H0Z" fill="#74848c"/>${sig3(160, 64, 2.4, 'gyr')}
    ${B(85.600, 134, 'あお', '', 17)}${B(160, 134, 'きいろ', '', 17)}${B(234.400, 134, 'あか', '', 17)}
    ${going(72, 172, 248, 172, '#c97f3e', 7)}${T(40, 177, 'ひだり', 14)}${T(276, 177, 'みぎ', 14)}`);

  // ---------- ゆきの のる ひろさ ----------
  add('snow-area-compare', '320 220', 'よこながのしんごうはうえのはばがひろく、ゆきがたくさんのる。たてながははばがせまい', `
    ${bg(220, '#8fa9bd')}${flakes([[16, 22], [58, 40], [122, 18], [178, 36], [204, 78], [300, 24], [18, 100], [192, 132], [286, 122], [302, 78], [234, 16]])}<path d="M0 158Q80 150 160 158T320 152V220H0Z" fill="#dfe8ee"/>
    <path d="M190 40h8v136h-8z" fill="#74848c"/><path d="M190 40h4v136h-4z" fill="#8d9ca4"/>${bar(170, 194, 96, 6)}${bar(194, 226, 62, 5)}${bar(194, 226, 126, 5)}
    ${sig3(102, 96, 1.35, 'gyr', false, '')}${hcap(102, 96, 1.35, 1.25)}${sig3(248, 98, 1.15, 'ryg', true, '')}${vcap(248, 98, 1.15)}
    <path d="M32 134V150M172 134V150M32 142H172M226 164V180M270 164V180M226 172H270" stroke="${INK}" stroke-width="2.400" fill="none"/>
    ${B(102, 180, 'ひろい', '', 17)}${B(248, 202, 'せまい', '', 17)}`);

  // ---------- おもみで こわれる ----------
  add('snow-weight-arm', '320 224', 'ゆきのおもさで、しんごうをつるすアームがこわれることがある。たてながならのるゆきがすくない', `
    ${bg(224, '#a9bfcc')}<path d="M0 156Q60 120 130 148T320 128V190H0Z" fill="#c2d3dc"/>${flakes([[70, 20], [190, 40], [304, 30], [54, 124], [184, 116], [206, 14], [312, 130], [148, 140]])}${fir(214, 178, 0.9)}${fir(192, 182, 0.6)}<path d="M0 180Q90 168 170 178T320 174V224H0Z" fill="#e6eef3"/>
    ${pole(26, 188, 152, 9)}<path d="M26 54L52 58" stroke="#8d9ca4" stroke-width="7" stroke-linecap="round"/><path d="M58 65L82 79" stroke="#8d9ca4" stroke-width="7" stroke-linecap="round"/><path d="M52 48l5 7l-4 5l6 8" stroke="#c0503c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="rotate(16 126 94)">${sig3(126, 94, 1, 'gyr', false, '')}${hcap(126, 94, 1, 1.700)}</g>${arrow(144, 50, 180, 20, '#c97f3e', 8)}
    ${pole(246, 184, 148, 9)}${bar(246, 276, 62, 5)}${bar(246, 276, 118, 5)}${sig3(284, 90, 0.95, 'ryg', true, '')}${vcap(284, 90, 0.95)}
    ${tag(144, 18, 'おもい', null, null, 14)}${tag(92, 158, 'アームが こわれる', 56, 63, 13)}${tag(284, 164, 'へいき', null, null, 14)}
    ${B(92, 208, 'ゆきが いっぱい')}${B(258, 208, 'ゆきが すこし')}`);

  // ---------- かぜと ゆき ----------
  {
    const cover = [-31, 0, 31].map(y => `<path d="M-11.500 ${y + 5}A12.500 12.500 0 1 1 11.500 ${y + 5}Q5 ${y + 9} 0 ${y + 7}T-11.500 ${y + 5}Z" fill="${SN}"/><path d="M-11.500 ${y + 5}Q-6 ${y + 1} 0 ${y + 3}T11.500 ${y + 5}Q5 ${y + 9} 0 ${y + 7}T-11.500 ${y + 5}Z" fill="${SNB}"/>`).join('');
    add('snow-wind-speed', '320 240', 'かぜがびょうそく2メートルよりよわいとゆきはつかず、4.5メートルいじょうではレンズのほぼぜんめんにゆきがついた', `
      ${bg(240, '#9db6c6')}<rect x="160" width="160" height="240" fill="#748fa5"/>${flakes([[18, 26], [52, 14], [44, 62], [16, 96], [120, 22], [146, 58], [124, 92], [140, 128], [50, 118]])}
      <path d="M172 34H206M170 78H198M174 122H204M282 22H312M288 66H316M286 108H312M290 142H314M178 148H196" stroke="${SNB}" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>${flakes([[210, 34], [202, 78], [209, 122], [316, 22], [312, 88], [300, 44], [294, 128], [186, 56], [180, 100], [304, 150], [202, 148], [222, 12]], 3)}
      ${fir(24, 172, 0.8)}${fir(142, 172, 0.7)}${fir(180, 172, 0.8, -17)}${fir(300, 172, 0.7, -17)}<path d="M0 166Q80 158 160 166T320 162V240H0Z" fill="#dfe8ee"/>
      ${pole(84, 170, 26, 7)}${pole(244, 170, 26, 7)}${sig3(84, 88, 1.22, 'ryg', true, 'r')}${sig3(244, 88, 1.22, 'ryg', true, 'r')}<g transform="translate(244 88) scale(1.220)">${cover}</g>
      <rect x="158.500" width="3" height="240" fill="${WHITE}"/>
      ${B(80, 190, 'かぜ よわい', '', 16)}${B(240, 190, 'かぜ つよい', '', 16)}${T(80, 209, 'びょうそく', 13)}${T(240, 209, 'びょうそく', 13)}${T(80, 227, '2メートル みまん', 13)}${T(240, 227, '4.5メートル いじょう', 13)}`);
  }

  // ---------- かぜの むきを かえる いた ----------
  {
    // d は ゆきの したの はし（中心から、半径の わりあい）。面積が 3/4 なら .404、1/2 なら 0
    const lens = (x, d) => { const r = 34, y = 84, w = n1(Math.sqrt(1 - d * d) * r), e = n1(d * r); return `<circle cx="${x}" cy="${y}" r="42" fill="#36424a"/><circle cx="${x - 1}" cy="${y - 1}" r="40" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d9503f"/><path d="M${x - w} ${n1(y + e)}A${r} ${r} 0 ${d > 0 ? 1 : 0} 1 ${x + w} ${n1(y + e)}Q${n1(x + w / 2)} ${n1(y + e + 5)} ${x} ${n1(y + e)}T${x - w} ${n1(y + e)}Z" fill="${SN}"/><path d="M${x - w} ${n1(y + e)}Q${n1(x - w / 2)} ${n1(y + e - 11)} ${x} ${n1(y + e - 6)}T${x + w} ${n1(y + e)}Q${n1(x + w / 2)} ${n1(y + e + 5)} ${x} ${n1(y + e)}T${x - w} ${n1(y + e)}Z" fill="${SNB}"/>`; };
    add('snow-v-plate', '320 240', 'かぜのむきをかえるいたをためした。いたなしはほぼぜんめん、ひらたいいたは4ぶんの3、Vじのいたは2ぶんの1にゆきがついた。かいりょうしたVじでゆきのりょうは6ぶんの1', `
      ${bg(240, '#bccfd9')}<path d="M107 0V170M213 0V170" stroke="#a9c0cc" stroke-width="3"/><rect y="168" width="320" height="72" fill="#93abba"/><rect y="166" width="320" height="4" fill="#dfe8ee"/>
      ${lens(54, 0.86)}${lens(160, 0.404)}${lens(266, 0)}
      <path d="M120 40L200 28V38L120 50Z" fill="#e5b844"/><path d="M120 50L200 38V42L120 54Z" fill="#b8892a"/><path d="M226 24L266 42L306 24V35L266 53L226 35Z" fill="#e5b844"/><path d="M226 35L266 53L306 35V39L266 57L226 39Z" fill="#b8892a"/>
      ${B(54, 144, 'いた なし')}${B(160, 144, 'ひらたい いた')}${B(266, 144, 'Vじの いた')}${T(54, 162, 'ほぼ ぜんぶ', 13)}${T(160, 162, '4ぶんの3', 13)}${T(266, 162, '2ぶんの1', 13)}
      ${B(160, 189, 'かいりょうした Vじ → ゆきの りょう 6ぶんの1', '', 12.5)}
      <path d="M18 226Q74 216 130 226ZM222 226Q246 220 270 226Z" fill="${SNB}"/>${[30, 48, 66, 84, 102, 120].map(x => `<circle cx="${x - 1}" cy="214" r="9" fill="${SN}"/>`).join('')}<circle cx="246" cy="214" r="9" fill="${SN}"/>${going(144, 214, 222, 214, '#f0b27a', 6)}`);
  }

  // ---------- ゆきの たいさく ----------
  {
    const side = (r, d) => `<g transform="rotate(${r})"><path d="M-5 -34H5V34H-5Z" fill="#48555c"/><path d="M-5 -34H1V34H-5Z" fill="#6f7f88"/><path d="M-5 -29h2.500v16h-2.500z" fill="#d9503f"/><path d="M-5 -8h2.500v16h-2.500z" fill="#e5b844"/><path d="M-5 13h2.500v16h-2.500z" fill="#25a58c"/>${d}</g>`;
    const fr = (x, y, a) => `<circle cx="${x}" cy="${y}" r="31" fill="#36424a"/><circle cx="${x - 1}" cy="${y - 1}" r="29.500" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="24" fill="#d9503f"/><circle cx="${x - 7}" cy="${y - 8}" r="8" fill="#f3a295"/>${a}`;
    add('snow-measures', '320 264', 'ゆきのたいさく。でこぼこのすくないひらたいかたち、したむきにつける、レンズをあたためるヒーター、ゆきをはじくかこう', `
      ${bg(264, '#8fa9bd')}<path d="M160 0H320V132H160ZM0 132H160V264H0Z" fill="#7f9bb1"/>${flakes([[18, 20], [142, 26], [140, 84], [178, 22], [206, 66], [302, 18], [300, 80], [18, 154], [140, 160], [22, 212], [178, 160], [304, 158], [146, 206]])}
      ${bar(94, 122, 54, 6)}<path d="M118 8h8v90h-8z" fill="#74848c"/><path d="M52 12L92 18V92L52 98Z" fill="#6f7f88" stroke="#6f7f88" stroke-width="3" stroke-linejoin="round"/><path d="M92 16.500L98 18V91L92 93.500Z" fill="#3c4850"/>${['r', 'y', 'g'].map((c, i) => `<ellipse cx="72" cy="${30 + i * 25}" rx="9.500" ry="10.500" fill="${LC[c][i ? 2 : 0]}"/>`).join('')}<circle cx="69" cy="27" r="3.500" fill="#f3a295"/>
      ${bar(256, 282, 54, 6)}<path d="M278 8h8v90h-8z" fill="#74848c"/><g transform="translate(248 54)">${side(-24, '')}</g>${going(226, 64, 200, 92, '#fbe3a1', 5)}
      ${fr(80, 190, `<path d="M62 182q6 -7 12 0t12 0t12 0M62 194q6 -7 12 0t12 0t12 0M66 206q5 -6 10 0t10 0t10 0" stroke="#fbe3a1" stroke-width="3" fill="none" stroke-linecap="round"/>`)}<path d="M52 158q-5 -5 0 -10t0 -10M80 152q-5 -5 0 -9t0 -8M108 158q-5 -5 0 -10t0 -10" stroke="#f0b27a" stroke-width="3.400" fill="none" stroke-linecap="round"/>${drop(50, 217, 4.5, 0, '#cfe8f5')}${drop(110, 217, 4.5, 0, '#cfe8f5')}
      ${fr(240, 190, `<path d="M222 178Q216 168 206 172M258 176Q264 164 274 168M260 200Q270 200 276 210M221 202Q212 202 206 212" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-dasharray="4 4"/>`)}${flakes([[200, 174], [280, 171], [280, 215], [202, 217]], 4.5)}
      <path d="M0 131H320M160 0V264" stroke="${WHITE}" stroke-width="3"/>
      ${tag(80, 114, 'ひらたい', null, null, 14)}${tag(240, 114, 'したむき', null, null, 14)}${tag(80, 247, 'ヒーター', null, null, 14)}${tag(240, 247, 'はじく', null, null, 14)}`);
  }

  // ---------- たての しんごうを みる ----------
  add('vertical-look', '320 246', 'みてみよう。たてのしんごうをみつけたら、うえにゆきがのるはばや、ひさしがあるか、したをむいているかをみる', `
    ${bg(246, '#cfe0e8')}${cloud(150, 24, 0.7)}<path d="M0 160Q70 118 150 150T320 126V200H0Z" fill="#e6eef3"/><path d="M0 172Q90 150 170 170T320 158V210H0Z" fill="#d5e2ea"/><path d="M0 194Q90 180 180 192T320 188V246H0Z" fill="#eef4f7"/>
    ${pole(28, 212, 190, 9)}${bar(28, 60, 60, 6)}${bar(28, 60, 142, 6)}${sig3(76, 100, 1.45, 'ryg', true, 'r')}${vcap(76, 100, 1.45)}
    ${pole(306, 200, 76, 6)}${bar(284, 306, 144, 5)}${sig3(242, 144, 0.86, 'gyr', false, 'r')}${hcap(242, 144, 0.86, 1.1)}
    ${back(148, 236, 1.7, { top: '#e5b844', bottom: '#5a5f70', hair: '#c9634e' })}<circle cx="148" cy="164" r="6" fill="${WHITE}"/>
    ${tag(162, 48, 'うえの はば', 84, 14, 13)}${tag(170, 78, 'ひさしは ある？', 92, 49, 13)}${tag(176, 107, 'したむき？', 97, 137, 13)}${tag(242, 182, 'よこと くらべる', null, null, 13)}`);

  // ---------- ゆきぐにの まち ----------
  {
    const house = (x, y, w, h, c, d) => `<path d="M${x} ${y}V${y - h}L${x + w / 2} ${y - h - w * 0.4}L${x + w} ${y - h}V${y}Z" fill="${c}"/><path d="M${x + w - 9} ${y}V${y - h}h9V${y}Z" fill="${d}"/><path d="M${x - 7} ${y - h + 3}Q${x - 9} ${y - h - 5} ${x + w * 0.2} ${n1(y - h - w * 0.25)}Q${x + w / 2} ${n1(y - h - w * 0.66)} ${x + w * 0.8} ${n1(y - h - w * 0.25)}Q${x + w + 9} ${y - h - 5} ${x + w + 7} ${y - h + 3}L${x + w / 2} ${n1(y - h - w * 0.36)}Z" fill="${SN}"/><path d="M${x + 10} ${y - h + 10}h16v15h-16zM${x + w - 28} ${y - h + 10}h13v15h-13z" fill="#fbe3a1"/>`;
    add('snow-town-vertical', '320 230', 'ゆきのおおいまちでは、しんごうがたてにならんでいる', `
      ${bg(230, '#8ea9bf')}<path d="M0 132Q60 70 130 112T320 84V160H0Z" fill="#a9c0d0"/>${flakes([[24, 24], [70, 44], [112, 18], [150, 60], [176, 22], [290, 40], [306, 84], [196, 92], [136, 92], [14, 72], [226, 34]], 3)}
      ${house(8, 164, 74, 40, '#c98d6e', '#a97158')}${house(98, 158, 56, 30, '#7f9c8a', '#688472')}${fir(174, 160, 0.9)}${house(262, 160, 60, 34, '#b89a78', '#9a7e60')}
      <path d="M0 158Q80 150 160 156T320 154V230H0Z" fill="#e6eef3"/><path d="M0 176Q160 170 320 176V206Q160 200 0 206Z" fill="#8896a1"/><path d="M0 184Q160 178 320 184M0 198Q160 192 320 198" stroke="#c9d6de" stroke-width="3.500" fill="none"/>
      ${shadow(80, 198, 26, 3)}${carF(80, 199, 1, ...RED)}<path d="M66 167Q80 155 94 167Z" fill="${SN}"/>
      ${pole(214, 216, 184, 9)}${bar(214, 240, 48, 6)}${bar(214, 240, 112, 6)}${sig3(252, 80, 1.15, 'ryg', true, 'r')}${vcap(252, 80, 1.15)}<path d="M0 214Q60 202 120 212T230 210T320 208V230H0Z" fill="${SN}"/>
      ${shadow(154, 222, 13, 2.500)}${kid(154, 194, 1.3, { head: -14, top: '#e5b844', bottom: '#5a5f70', happy: true })}`);
  }

  // ---------- 1965ねんの ひとがた シグナル ----------
  const post = (x, y, h) => `${shadow(x, y, 12, 2.200)}${pole(x, y, h, 7)}`;
  const zeb = (x1, x2, y1, y2, n, k = 0) => { const w = (x2 - x1) / (n * 2 - 1); return `<path d="${[...Array(n)].map((_, i) => { const a = x1 + i * 2 * w; return `M${n1(a)} ${y1}H${n1(a + w)}L${n1(a + w + k)} ${y2}H${n1(a + k)}Z`; }).join('')}" fill="${WHITE}"/>`; };
  add('ped-1965-figures', '320 236', '1965ねん、あかには たちどまった ひと、あおには あるいて いる ひとが うきでる しんごうが くわわった', `
    ${bg(236, '#f3dfc0')}${town(166, '#e2c69f', [[0, 28], [30, 56], [66, 36], [100, 70], [128, 44], [190, 60], [222, 34], [262, 74], [294, 48], [320, 60]])}<rect y="162" width="320" height="74" fill="${ROAD}"/><rect y="162" width="160" height="74" fill="#d9c6a0"/><path d="M156 162h8v74h-8z" fill="#b39f7c"/>${zeb(176, 316, 180, 206, 5)}<rect x="164" y="160" width="156" height="10" fill="#d9c6a0"/>
    ${post(26, 180, 120)}${bar(26, 50, 84, 5)}${one(80, 84, 0.95, `<g transform="scale(1.350)">${stand(WHITE)}</g>`, LC.r[0], LC.r[0])}${post(294, 167, 107)}${bar(270, 294, 84, 5)}${one(240, 84, 0.95, `<g transform="scale(1.350)">${walk(WHITE)}</g>`, LC.g[0], LC.g[0])}
    ${shadow(110, 200, 13, 2.500)}${kid(110, 177, 1.15, { top: '#6a98bd', bottom: '#5a5f70', armN: [[0, -13], [1, -7], [1, -1]], legN: [[1, 0], [1, 9], [1, 17]], legF: [[-1, 0], [-1, 9], [-1, 17]] })}${shadow(226, 204, 16, 2.500)}${kid(226, 181, 1.15, { top: '#c9634e', bottom: '#4f6f8c', long: true, armN: [[0, -13], [5, -7], [10, -5]], armF: [[0, -13], [-6, -8], [-8, -2]], legN: [[1, 0], [6, 8], [8, 17]], legF: [[-1, 0], [-4, 8], [-10, 15]] })}
    ${B(160, 26, '1965ねん「ひとがた シグナル」', '', 15.500)}${tag(80, 221, 'たちどまった ひと', null, null, 13)}${tag(240, 221, 'あるいて いる ひと', null, null, 13)}`);

  // ---------- しんじゅくおいわけ ----------
  add('shinjuku-oiwake-test', '320 232', '1965ねん9がつに しんじゅくおいわけの こうさてんで ためし、1966ねん2がつに しようが きまった', `
    ${bg(232, '#e9d9bd')}${town(140, '#d3bd98', [[0, 50], [26, 84], [62, 60], [108, 92], [134, 66], [160, 80]])}<path d="M8 106h7v9H8zM34 70h7v9h-7zM46 70h7v9h-7zM34 88h7v9h-7zM116 62h7v9h-7zM116 80h7v9h-7zM142 90h7v9h-7z" fill="#f3e6d0"/><rect y="138" width="160" height="40" fill="${ROAD}"/><rect y="174" width="160" height="16" fill="${WALK}"/><rect y="172" width="160" height="3" fill="${CURB}"/><rect y="138" width="160" height="5" fill="${WALK}"/>${zeb(10, 106, 148, 168, 5, -8)}
    ${post(126, 182, 132)}${bar(104, 126, 66, 5)}${bar(104, 126, 112, 5)}${ped(86, 88, 0.74, 'g', true)}${shadow(30, 181, 12, 2)}${person(30, 181, 1.05, { top: '#8f7a5c', bottom: '#5a5f70' })}
    <rect x="160" width="160" height="232" fill="#c9a27a"/><path d="M160 42H320M160 88H320M160 134H320" stroke="#b98f66" stroke-width="2"/><rect x="209" y="45" width="80" height="106" rx="2" fill="#2a2924" opacity=".16"/><rect x="204" y="40" width="80" height="106" rx="2" fill="${WHITE}"/><g transform="translate(228 70) scale(1.050)">${stand('#d9503f')}</g><g transform="translate(260 70) scale(1.050)">${walk('#25a58c')}</g><path d="M214 100H274M214 109H274M214 118H274M214 127H274M214 136H250" stroke="#b9b3a4" stroke-width="2.600" stroke-linecap="round"/><path d="M296 146L306 96L312 97L302 147L298 152Z" fill="#4f7fa8"/>
    <rect y="184" width="320" height="48" fill="#d9c6a0"/><rect x="158.500" width="3" height="184" fill="${WHITE}"/>${going(143, 108, 180, 108, '#c97f3e', 7)}
    ${B(80, 25, '1965ねん9がつ', '', 15)}${B(242, 25, '1966ねん2がつ', '', 15)}${T(80, 203, 'しんじゅくおいわけで', 13)}${T(80, 221, 'ためしに つかう', 13)}${T(242, 203, 'しようしょが', 13)}${T(242, 221, 'きまる', 13)}`);

  // ---------- うえが あか ----------
  add('ped-red-top', '320 226', 'あかと あおの 2つの しんごうは、たてに ならべる ときは うえから あか・あおの じゅん', `
    ${bg(226, '#dfe9e2')}${cloud(36, 34, 0.7)}<path d="M0 158Q70 124 160 146T320 134V180H0Z" fill="#b4cfae"/>${tree(26, 176, 1.1)}<rect y="172" width="320" height="54" fill="${WALK}"/><path d="M0 178H320V204H0Z" fill="${ROAD}"/><path d="M0 204H320V208H0Z" fill="${CURB}"/><path d="M0 191H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/>
    ${post(222, 218, 206)}${bar(196, 222, 50, 6)}${bar(196, 222, 150, 6)}${ped(174, 100, 1.45, 'r')}
    ${going(112, 44, 112, 156, '#c97f3e', 8)}
    ${B(273, 68, 'うえ＝あか', '', 15.500)}${B(273, 147, 'した＝あお', '', 15.500)}${tag(51, 88, 'ほうれいで', null, null, 12.500)}${tag(51, 112, 'きまって いる', null, null, 12)}`);

  // ---------- 3つの いみ ----------
  {
    const col = (x, c, d) => `<rect x="${x - 53}" y="136" width="106" height="60" fill="${ROAD}"/><rect x="${x - 53}" y="136" width="${d}" height="60" fill="${WALK}"/><rect x="${x - 53 + d}" y="136" width="4" height="60" fill="${CURB}"/>${zeb(x - 43 + d, x + 50, 150, 182, d ? 3 : 5)}`;
    const go = { armN: [[0, -13], [5, -7], [10, -5]], armF: [[0, -13], [-6, -8], [-8, -2]], legN: [[1, 0], [6, 8], [8, 17]], legF: [[-1, 0], [-4, 8], [-10, 15]] };
    const st = { armN: [[0, -13], [1, -7], [1, -1]], legN: [[1, 0], [1, 9], [1, 17]], legF: [[-1, 0], [-1, 9], [-1, 17]] };
    add('ped-three-meanings', '320 240', 'あおは すすんで よい、あおの てんめつは わたりはじめない、あかは わたっては いけない', `
      ${bg(240, SKY)}<rect x="107" width="106" height="140" fill="#e9eedd"/><rect x="213" width="107" height="140" fill="#f3e0d2"/>${col(53.500, 'g', 0)}${col(160, 'g', 42)}${col(266.500, 'r', 42)}<rect y="196" width="320" height="44" fill="#d9c6a0"/><path d="M107 0V240M213 0V240" stroke="${WHITE}" stroke-width="3"/>
      ${ped(53, 66, 0.86, 'g')}${ped(160, 66, 0.86, 'g')}${ped(267, 66, 0.86, 'r')}<path d="M125 76L115 71M124 90H114M125 104L115 109M195 76L205 71M196 90H206M195 104L205 109" stroke="#25a58c" stroke-width="3.400" stroke-linecap="round"/>
      ${shadow(53, 187, 15, 2.500)}${kid(53, 164, 1.15, { ...go, top: '#c9634e', bottom: '#4f6f8c' })}${shadow(130, 187, 11, 2.500)}${kid(130, 164, 1.15, { ...st, top: '#6a98bd', bottom: '#5a5f70' })}${shadow(236, 187, 11, 2.500)}${kid(236, 164, 1.15, { ...st, top: '#e5b844', bottom: '#5a5f70', long: true })}
      ${B(53, 214, 'あお', '', 15)}${B(160, 214, 'てんめつ', '', 15)}${B(266, 214, 'あか', '', 15)}${T(53, 231, 'すすんで よい', 12.500)}${T(160, 231, 'わたりはじめない', 12)}${T(266, 231, 'わたらない', 12.500)}`);
  }

  // ---------- まわりを くろく ----------
  add('led-ped-black', '320 236', 'エルイーディーの ほこうしゃしんごうは、まわりを くろく して、ひとの かたちだけを ひからせる', `
    ${bg(236, '#6f86a3')}${town(176, '#5a708d', [[0, 60], [30, 96], [66, 70], [110, 116], [146, 82], [196, 104], [226, 60], [270, 110], [320, 84]])}<path d="M8 128h8v11H8zM40 92h8v11h-8zM120 78h8v11h-8zM154 106h8v11h-8zM170 130h8v11h-8zM300 80h8v11h-8zM10 148h8v11h-8z" fill="#f2cf6b"/><rect y="174" width="320" height="62" fill="#40526b"/>
    ${pole(80, 176, 30, 9)}${pole(240, 176, 30, 9)}${ped(80, 98, 1.08, 'g', true)}${ped(240, 98, 1.08, 'g')}${going(128, 98, 190, 98, '#f0b27a', 8)}
    ${B(80, 25, 'まえの かた', WHITE, 15)}${B(240, 25, 'エルイーディー', WHITE, 15)}
    ${T(80, 202, 'まどぜんたいが', 13.500, WHITE)}${T(80, 221, 'あかるい', 13.500, WHITE)}${T(240, 202, 'まわりが くろく', 13.500, WHITE)}${T(240, 221, 'ひとだけ ひかる', 13.500, WHITE)}`);

  // ---------- 106まん ----------
  add('ped-count', '320 204', 'ほこうしゃようの あかりは ぜんこくに やく106まん。そのうち 10のうち 8くらいが エルイーディー', `
    ${bg(204, '#c9dbe6')}${town(140, '#aec6d4', [[0, 40], [28, 62], [64, 46], [100, 74], [140, 50], [176, 82], [214, 58], [256, 78], [292, 44], [320, 60]])}<rect y="138" width="320" height="66" fill="${WALK}"/><rect y="138" width="320" height="4" fill="${CURB}"/>
    ${[...Array(10)].map((_, i) => { const x = 25 + i * 30; return `${pole(x, 146, 54, 5)}<g transform="translate(${x} 78) scale(.780)"><rect x="-16" y="-22" width="32" height="44" rx="4" fill="#74848c"/><rect x="-16" y="-22" width="29" height="44" rx="4" fill="#8d9ca4"/><path d="M-12.500 -18H12.500V18H-12.500Z" fill="${i < 8 ? '#23282c' : LC.g[0]}"/><g transform="scale(.830)">${walk(i < 8 ? G : WHITE)}</g></g>`; }).join('')}
    <path d="M12 152V164M248 152V164M12 158H248" stroke="${INK}" stroke-width="2.400" fill="none"/>
    ${B(160, 32, 'ほこうしゃようの あかり やく106まん', '', 15)}${B(136, 186, 'エルイーディー 10のうち 8くらい', '', 14)}`);

  // ---------- アンペルマン ----------
  const berlin = (y, c, d) => `<path d="M0 ${y}V${y - 60}H34V${y - 82}L52 ${y - 98}L70 ${y - 82}V${y - 56}H112V${y - 74}H150V${y - 50}H186V${y - 84}L206 ${y - 100}L226 ${y - 84}V${y - 60}H272V${y - 78}H320V${y}Z" fill="${c}"/><path d="${[8, 42, 58, 82, 120, 136, 160, 194, 212, 240, 256, 284, 302].map(x => `M${x} ${y - 46}h8v12h-8zM${x} ${y - 24}h8v12h-8z`).join('')}" fill="${d}"/>`;
  add('ampelmann', '320 220', 'ひがしドイツの アンペルマン。あかは うでを ひろげた しょうめんの ひと、みどりは おおまたで あるく ひと', `
    ${bg(220, '#efe0c6')}${berlin(164, '#dcbf9c', '#f0dcc0')}<rect y="162" width="320" height="58" fill="#c3b191"/><rect y="162" width="320" height="4" fill="#a5936f"/>
    ${post(80, 180, 60)}${post(240, 180, 60)}${one(80, 94, 1.38, `<g transform="translate(0 2) scale(1.080)">${hatR(R)}</g>`, LC.r[0])}${one(240, 94, 1.38, `<g transform="translate(-1 2) scale(1.080)">${hatG(G)}</g>`, LC.g[0])}
    ${B(160, 28, '1961ねん ペグラウの あん', '', 16)}${B(80, 204, 'うでを ひろげて とまれ', '', 12.500)}${B(240, 204, 'おおまたで すすめ', '', 13.500)}`);

  // ---------- ひかる ところが ひろい ----------
  add('ampelmann-area', '320 232', 'ずんぐりした かたちは ひかる ところが ひろく、ひかりが おおく みえる', `
    ${bg(232, NIGHT)}${stars([[16, 24], [58, 14], [150, 22], [176, 54], [306, 18], [12, 90], [310, 96]])}${berlin(180, NFAR, '#4a5a78')}<rect y="178" width="320" height="54" fill="#4a5468"/>
    ${pole(74, 180, 40, 8)}${pole(246, 180, 40, 8)}<circle cx="74" cy="86" r="54" fill="#25a58c" opacity=".14"/><circle cx="246" cy="86" r="72" fill="#25a58c" opacity=".2"/><circle cx="246" cy="86" r="60" fill="#25a58c" opacity=".22"/>
    ${one(74, 86, 1.2, `<g fill="none" stroke="${G}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-17" r="3.800" fill="${G}" stroke="none"/><path d="M.5 -10V3" stroke-width="4.400"/><path d="M1 3L6 11L8 20M0 3L-3 11L-9 19" stroke-width="2.600"/><path d="M1.500 -9L7 -3L11 -1M-.5 -9L-6 -3L-7.500 3" stroke-width="2.200"/></g>`)}${one(246, 86, 1.2, `<g transform="translate(-1 2) scale(1.080)">${hatG(G)}</g>`)}
    ${T(156, 74, 'ひかる', 13, WHITE)}${T(156, 91, 'ところが', 13, WHITE)}${going(128, 105, 186, 105, '#f0b27a', 6)}
    ${tag(74, 157, 'ほそい ひと', null, null, 13)}${tag(246, 157, 'ずんぐり・ぼうし', null, null, 13)}${B(160, 211, 'ひろいほど ひかりが おおく みえる', WHITE, 15)}`);

  // ---------- アメリカ ----------
  add('us-hand-walk', '320 226', 'アメリカの ほこうしゃしんごうは、すすめが しろい あるく ひと、とまれが だいだいいろの てのひら', `
    ${bg(226, '#cfe0ea')}${town(170, '#b1c7d5', [[0, 110], [30, 150], [58, 96], [92, 124], [124, 80], [146, 40], [176, 100], [204, 136], [236, 88], [272, 154], [304, 110], [320, 130]])}<rect y="168" width="320" height="58" fill="#d3c2a2"/><rect y="168" width="320" height="5" fill="#b3a07c"/>
    <path d="M0 173H320V190H0Z" fill="${ROAD}"/><path d="M0 180H320M0 183.500H320" stroke="#e5b844" stroke-width="1.600"/><path d="M0 190H320V194H0Z" fill="#b3a07c"/>${shadow(160, 184, 16, 2)}${carF(160, 184, 0.75, ...BLUE)}
    ${post(80, 199, 70)}${post(240, 199, 70)}${one(80, 92, 1.36, `<g transform="translate(-2 1) scale(1.250)">${hand(OR)}</g>`, OR)}${one(240, 92, 1.36, `<g transform="scale(1.300)">${walk(WHITE)}</g>`, WHITE)}
    ${B(80, 30, 'とまれ＝てのひら', '', 14)}${B(240, 30, 'すすめ＝あるく ひと', '', 14)}${B(160, 217, 'むかしは もじ「ウォーク」だった', '', 14)}`);

  // ---------- 3つの くに ----------
  {
    const cell = (x, y, a, c) => one(x, y, 0.92, a, c);
    add('ped-compare', '320 230', 'にほん・ひがしドイツ・アメリカの とまれと すすめの かたちを くらべる', `
      ${bg(230, '#d5e4e6')}<rect x="145" width="86" height="230" fill="#ecd9bb"/><rect x="231" width="89" height="230" fill="#c6d6e4"/><path d="M145 0V230M231 0V230" stroke="${WHITE}" stroke-width="2.500"/><rect y="206" width="320" height="24" fill="#c3b191"/>${pole(102, 212, 40, 7)}${pole(188, 212, 40, 7)}${pole(275, 212, 40, 7)}
      ${cell(102, 74, `<g transform="scale(1.200)">${stand(R)}</g>`, LC.r[0])}${cell(188, 74, `<g transform="translate(0 2) scale(1.080)">${hatR(R)}</g>`, LC.r[0])}${cell(275, 74, `<g transform="translate(-2 1) scale(1.200)">${hand(OR)}</g>`, OR)}
      ${cell(102, 154, `<g transform="scale(1.200)">${walk(G)}</g>`, LC.g[0])}${cell(188, 154, `<g transform="translate(-1 2) scale(1.080)">${hatG(G)}</g>`, LC.g[0])}${cell(275, 154, `<g transform="scale(1.200)">${walk(WHITE)}</g>`, WHITE)}
      ${B(102, 27, 'にほん')}${B(188, 27, 'ドイツ')}${B(275, 27, 'アメリカ')}${B(32, 79, 'とまれ', '', 15)}${B(32, 159, 'すすめ', '', 15)}`);
  }

  // ---------- あしを くらべる ----------
  add('ped-look', '320 240', 'ほどうから ほこうしゃしんごうを みあげて、とまる ひとと あるく ひとの あしと うでを くらべる', `
    ${bg(240, SKY)}${cloud(292, 26, 0.6)}${town(172, FAR, [[0, 60], [24, 90], [60, 54], [96, 76], [130, 0], [250, 0], [262, 70], [296, 46], [320, 80]])}<rect y="166" width="320" height="74" fill="${ROAD}"/><path d="M0 162H320V170H0Z" fill="${WALK}"/>${zeb(120, 300, 176, 210, 6, 14)}<path d="M0 212H320V240H0Z" fill="${WALK}"/><path d="M0 210H320V214H0Z" fill="${CURB}"/>
    ${pole(236, 170, 160, 7)}${bar(214, 236, 44, 5)}${bar(214, 236, 126, 5)}${ped(190, 84, 1.26, 'r')}
    ${back(270, 232, 1.75, { top: '#e09d62', bottom: '#5a5f70' })}
    ${B(66, 24, 'あしは？', '', 16)}${tag(76, 54, 'そろって いる？', 189, 72, 13)}${tag(76, 124, 'ひらいて いる？', 180, 142, 13)}${tag(76, 89, 'うでも くらべる', null, null, 13)}`);

  // ---------- おと ----------
  const cane = (x, y, s, o = {}) => `${shadow(x + 3 * s, y, 17 * s, 2.500)}<path d="M${x + 9 * s} ${y - 28 * s}L${x + 26 * s} ${y - 1}" stroke="${WHITE}" stroke-width="${n1(2.4 * s)}" stroke-linecap="round"/><path d="M${n1(x + 23 * s)} ${n1(y - 6 * s)}L${n1(x + 26 * s)} ${y - 1}" stroke="#c9634e" stroke-width="${n1(2.4 * s)}" stroke-linecap="round"/>${kid(x, y - 20 * s, s, { armN: [[0, -13], [4, -8], [9, -8]], legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-4, 8], [-9, 15]], ...o })}`;
  add('sound-only-green', '320 230', 'おとは、ほこうしゃのしんごうがあおのあいだだけ、おうだんほどうのりょうはしのスピーカーからなる', `
    ${bg(230, SKY)}${cloud(120, 26, 0.7)}${town(130, FAR, [[0, 30], [40, 56], [80, 36], [130, 60], [170, 34], [210, 52], [250, 28], [290, 60], [320, 40]])}<rect y="126" width="320" height="104" fill="${WALK}"/><path d="M76 126H244L268 230H52Z" fill="${ROAD}"/><path d="M76 126L52 230H46L71 126ZM244 126L268 230H274L249 126Z" fill="${CURB}"/><path d="${[0, 1, 2, 3, 4].map(i => { const a = 82 + i * 34, b = 71 + i * 39; return `M${a} 146H${a + 17}L${b + 20} 196H${b}Z`; }).join('')}" fill="${WHITE}"/>
    ${post(38, 176, 128)}${post(282, 176, 128)}${ped(282, 62, 0.72, 'g')}${spk(38, 92)}${spk(282, 122, -1)}${wave(52, 92, 1)}${wave(268, 122, -1)}
    ${cane(146, 184, 1.4, { top: '#5f9f7f', bottom: '#5a5f70' })}
    ${tag(38, 34, 'ピヨ', null, null, 15)}${tag(214, 88, 'ピヨピヨ', null, null, 15)}${B(160, 218, 'あおの あいだだけ なる', WHITE, 15)}`);

  // ---------- なきかわし ----------
  {
    const PY = '#e5b844', PP = '#a893d3';
    const chip = (x, y, w, s, c) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${c}"/>${T(x + w / 2, y + 17, s, 13, '', 'middle', 700)}`;
    add('naki-kawashi', '320 246', 'いしゅなきかわしほうしき。おうだんほどうのこちらとむこうで、ピヨとピヨピヨを、やく1.5びょうおきにこうごにならす', `
      ${bg(246, '#e4ece0')}${town(66, '#c4d4c4', [[0, 26], [40, 44], [84, 24], [130, 40], [180, 20], [236, 46], [280, 30], [320, 40]])}<rect y="62" width="320" height="18" fill="${WALK}"/><rect y="78" width="320" height="58" fill="${ROAD}"/><path d="${[0, 1, 2, 3].map(i => { const y = 82 + i * 13.5, k = 18 + i * 9; return `M${160 - k - 26} ${y}H${160 + k + 26}L${160 + k + 31} ${y + 7}H${160 - k - 31}Z`; }).join('')}" fill="${WHITE}"/><rect y="136" width="320" height="26" fill="${WALK}"/><rect y="134" width="320" height="4" fill="${CURB}"/>
      ${pole(228, 74, 62, 5)}<rect x="219" y="14" width="18" height="24" rx="5" fill="#36424a"/><circle cx="228" cy="26" r="5.500" fill="#8d9ca4"/><path d="M214 34Q206 42 212 52M206 26Q194 42 202 60" stroke="${PP}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${pole(70, 158, 110, 8)}<rect x="56" y="46" width="28" height="38" rx="7" fill="#36424a"/><circle cx="70" cy="65" r="9" fill="#8d9ca4"/><path d="M92 60Q102 72 94 86M100 50Q118 72 104 96" stroke="#c99a26" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      ${shadow(160, 158, 15, 2.500)}${back(160, 158, 1.3, { top: '#5f9f7f', bottom: '#5a5f70' })}
      ${tag(30, 112, 'こちら', null, null, 13)}${tag(272, 50, 'むこう', null, null, 13)}${chip(12, 14, 52, 'ピヨ', PY)}${chip(246, 12, 68, 'ピヨピヨ', PP)}
      <rect y="162" width="320" height="84" fill="#cfc09a"/><path d="M16 204H308" stroke="#8a7650" stroke-width="3" stroke-linecap="round"/>${chip(18, 174, 64, 'ピヨ', PY)}${chip(90, 174, 64, 'ピヨピヨ', PP)}${chip(162, 174, 64, 'ピヨ', PY)}${chip(234, 174, 64, 'ピヨピヨ', PP)}
      <path d="M18 210V220M90 210V220M18 215H90" stroke="${INK}" stroke-width="2" fill="none"/>${T(58, 236, 'やく1.5びょう', 13)}${B(230, 230, 'かわりばんこ', '', 15)}`);

  // ---------- ほうがくと おと ----------
    const V = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="8" fill="#36424a"/><circle r="4" fill="#8d9ca4"/></g>`;
    const tr = (x, y) => `<circle cx="${x + 2}" cy="${y + 3}" r="12" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="12" fill="#5f9f7f"/><circle cx="${x - 3}" cy="${y - 3}" r="6" fill="#7fb795"/>`;
    const roof = (x, y, w, h, c, d) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y + h / 2}" width="${w}" height="${h / 2}" fill="${d}"/>`;
    add('piyo-kakko-direction', '320 256', 'かがわけんのれい。なんぼくにわたるおうだんほどうはきたがわでピヨ、みなみがわでピヨピヨ。とうざいはにしがわでカッコー、ひがしがわでカカッコー', `
      ${bg(256, '#c3d3ae')}<path d="M0 84H320V188H0ZM116 0H212V256H116Z" fill="${WALK}"/><path d="M0 98H320V174H0ZM130 0H198V256H130Z" fill="${ROAD}"/><path d="M0 136H78M212 136H320M164 0V50M164 176V256" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="10 8"/>
      <path d="${[0, 1, 2, 3, 4, 5].map(i => `M90 ${n1(101 + i * 12.6)}h30v7h-30z`).join('')}${[0, 1, 2, 3, 4].map(i => `M${n1(134 + i * 13.2)} 58h7v30h-7z`).join('')}" fill="${WHITE}"/>
      ${roof(8, 10, 40, 30, '#c98d6e', '#b27a5e')}${roof(240, 206, 32, 36, '#7f9fb5', '#6a8aa0')}${roof(16, 206, 46, 34, '#d0b083', '#b99a70')}${tr(240, 14)}${tr(78, 206)}${tr(86, 20)}
      ${V(105, 91, 0)}${V(105, 181, 0)}${V(123, 73, 0)}${V(205, 73, 0)}
      ${chip(30, 78, 58, 'ピヨ', PY)}${chip(18, 170, 72, 'ピヨピヨ', PY)}${chip(40, 48, 72, 'カッコー', PP)}${chip(218, 58, 88, 'カカッコー', PP)}
      ${going(298, 248, 298, 222, WHITE, 6)}${tag(295, 208, 'きた', null, null, 13)}${tag(164, 236, 'かがわけんの れい', null, null, 14)}`);
  }
})();
