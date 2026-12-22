// 場面の図 まちのなか その11（しんごうの ことば・いろ・ならびじゅん）
(() => {
  const { INK, WHITE, T, tag, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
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
  const cop = (x, y, s, l, r, jp = false) => `${shadow(x, y, 11 * s, 2.4 * s)}${person(x, y, s, { top: '#3f5a7c', bottom: '#34435a', arm: arms('#3f5a7c', WHITE, l, r) })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -23V-13M-7 -15.500H7" stroke="#e5b844" stroke-width="1.300" stroke-dasharray="1.300 1.600"/>${jp ? `<path d="M-10 -39Q-10 -45 0 -45T10 -39L8.500 -35H-8.500Z" fill="#34435a"/><path d="M-8.500 -37.500H8.500V-34.500H-8.500Z" fill="#c9634e"/><path d="M-8 -34.500H8Q5 -31.500 0 -31.500T-8 -34.500Z" fill="#23303c"/>` : `<path d="M-9 -35Q-9 -49 0 -49T9 -35Z" fill="#34435a"/><path d="M-9 -35Q-9 -49 0 -49Q-5 -46 -4 -35Z" fill="#4f6a8c"/><path d="M-11 -34.500Q0 -38 11 -34.500" stroke="#23303c" stroke-width="2.600" stroke-linecap="round" fill="none"/>`}<circle cy="-40" r="1.700" fill="#e5b844"/></g>`;
  const knight = (x, y, s, a, c, two = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-6 -14H6L9 0Z" fill="#46806a"/><path d="M-3.500 -118H3.500V-14H-3.500Z" fill="#5f9f7f"/><path d="M.8 -118H3.500V-14H.8Z" fill="#46806a"/><path d="M-6 -62H6V-58H-6ZM-6 -104H6V-100H-6Z" fill="#46806a"/>${(two ? [a, -180 - a] : [a]).map(r => `<g transform="translate(0 -92) rotate(${r})"><path d="M0 -5H48V5H0Z" fill="#c9634e"/><path d="M0 1H48V5H0Z" fill="#a84c39"/><path d="M36 -5h5V5h-5z" fill="${WHITE}"/></g>`).join('')}<circle cy="-92" r="5" fill="#46806a"/>${c ? `<circle cy="-130" r="30" fill="${LC[c][0]}" opacity=".3"/>` : ''}<path d="M-11 -142H11V-118H-11Z" fill="#4a5a63"/><path d="M-14 -141L0 -152L14 -141Z" fill="#36424a"/><circle cy="-130" r="8.500" fill="${c ? LC[c][0] : '#8d9ca4'}"/><circle cx="-2.500" cy="-132.500" r="3" fill="${c ? LC[c][1] : '#c3ccd0'}"/></g>`;
  const brick = (y, c, l) => l.map(([x, w, h, k]) => { let o = `<path d="M${x} ${y}V${y - h}H${x + w}V${y}Z" fill="${c[k]}"/><path d="M${x + w - 6} ${y}V${y - h}h6V${y}Z" fill="${INK}" opacity=".08"/><path d="M${x} ${y - h}h${w}v-4h${-w}zM${x + 6} ${y - h - 4}v-9h8v9z" fill="${c[2]}"/>`, p = ''; for (let j = y - h + 9; j < y - 24; j += 22) for (let i = x + 8; i < x + w - 14; i += 17) p += `M${i} ${j}h8v12h-8z`; return `${o}<path d="${p}" fill="${c[3]}"/>`; }).join('');
  const BRK = ['#d9b59a', '#cfa58a', '#a97b66', '#f3e6d6'];
  const stand = c => `<g fill="${c}"><circle cy="-15" r="4.500"/><path d="M-6 -9.500H6Q7.500 -9 7.500 -7V4H5V-5H4.500V19H.6V6H-.6V19H-4.500V-5H-5V4H-7.500V-7Q-7.500 -9 -6 -9.500Z"/></g>`;
  const walk = c => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-15" r="4.500" fill="${c}" stroke="none"/><path d="M.5 -7V3" stroke-width="7"/><path d="M1 3L6 9.500L8 17.500M-.5 3L-3 10L-9 16.500" stroke-width="4"/><path d="M1.500 -7L6.500 -1L11 .5M-1 -7L-6 -2L-7.500 3.500" stroke-width="3.200"/></g>`;
  const ped = (x, y, s, red) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-31" y="-59" width="62" height="118" rx="7" fill="#74848c"/><rect x="-31" y="-59" width="57" height="118" rx="7" fill="#8d9ca4"/><circle cy="${red ? -27 : 28}" r="40" fill="${red ? '#d9503f' : '#25a58c'}" opacity=".22"/><path d="M-25 -52H25V-2H-25ZM-25 3H25V53H-25Z" fill="#23282c"/><path d="M-28 -52H28L25 -47H-25ZM-28 3H28L25 8H-25Z" fill="#4a5a63"/><g transform="translate(0 -26) scale(1.150)">${stand(red ? '#f0604d' : '#4a4240')}</g><g transform="translate(0 29) scale(1.150)">${walk(red ? '#3b4a47' : '#3fd0b2')}</g></g>`;
  const carT = (x, y, r, c, d, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-9" y="-16" width="20" height="35" rx="6" fill="#2a2924" opacity=".18"/><rect x="-10" y="-18" width="20" height="35" rx="6" fill="${d}"/><rect x="-10" y="-18" width="17.500" height="35" rx="6" fill="${c}"/><path d="M-7.500 -7Q0 -11 7.500 -7L6 -2H-6ZM-6 9H6L7 13H-7Z" fill="#dcebee"/><path d="M-8 -16.500h4M4 -16.500h4" stroke="#fbeeb4" stroke-width="2.400" stroke-linecap="round"/></g>`;
  const NIGHT = '#34435a', NFAR = '#28354a';
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  // 3しょくの いろを ぜんぶ 見せる しんごう。l は ならび、v なら たて
  const sig3 = (x, y, s, l, v = false, on = 'gyr') => `<g transform="translate(${x} ${y}) scale(${s})">${v ? '<rect x="-19" y="-52" width="38" height="104" rx="18" fill="#48555c"/><rect x="-19" y="-52" width="33" height="104" rx="16.500" fill="#5d6c75"/>' : '<rect x="-52" y="-19" width="104" height="38" rx="18" fill="#48555c"/><rect x="-52" y="-19" width="104" height="33" rx="16.500" fill="#5d6c75"/>'}${[...l].map((c, i) => v ? lamp(0, i * 31 - 31, 12, c, on.includes(c), on.length < 2 && c === on) : lamp(i * 31 - 31, 0, 12, c, on.includes(c), on.length < 2 && c === on)).join('')}</g>`;
  // てつどうの ランプ（はこがた）。c は [こい, あかるい]、h は ひかりの 大きさ
  const WL = ['#fdf3cf', WHITE], OFF = ['#56616a', '#6d7982'], VI = ['#8f78c0', '#cbbbe8'];
  const col = c => typeof c === 'string' ? LC[c] : c;
  const box = (x, y, r, c, h = 2) => `${h ? `<circle cx="${x}" cy="${y}" r="${n1(r * h)}" fill="${col(c)[0]}" opacity=".28"/>` : ''}<path d="M${n1(x - r * 0.5)} ${n1(y - r * 1.75)}h${n1(r)}v${n1(r * 0.6)}h${n1(-r)}z" fill="#23303c"/><rect x="${n1(x - r * 1.35)}" y="${n1(y - r * 1.35)}" width="${n1(r * 2.7)}" height="${n1(r * 2.7)}" rx="${n1(r * 0.3)}" fill="#23303c"/><rect x="${n1(x - r * 1.35)}" y="${n1(y - r * 1.35)}" width="${n1(r * 2.4)}" height="${n1(r * 2.45)}" rx="${n1(r * 0.3)}" fill="#4a5a63"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)[0]}"/><circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${col(c)[1]}"/>`;
  const stars = l => `<path d="${l.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="#fbeeb4" stroke-width="2.600" stroke-linecap="round"/>`;
  // よこに のびる せんろ
  const rail = (y, c = '#8a6449') => `<path d="${[...Array(14)].map((_, i) => `M${i * 24 + 2} ${y}h12l-3 9h-14z`).join('')}" fill="${c}"/><path d="M0 ${y + 1}H320M0 ${y + 7}H320" stroke="#b7bdbf" stroke-width="2.200"/>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;

  // ---------- みどりいろしんごう → あおしんごう ----------
  add('word-ao-1947', '320 236', '1930ねんにはほうれいで「みどりいろしんごう」とよんだ。「あおしんごう」のよびながひろまり、1947ねんにはほうれいも「あおしんごう」になった', `
    ${bg(236, '#f3e2c4')}<rect x="160" width="160" height="236" fill="${SKY}"/>${town(160, '#dcc39c', [[0, 30], [24, 54], [60, 40], [96, 66], [128, 44], [160, 58]])}${town(160, FAR, [[160, 0], [186, 60], [214, 84], [246, 50], [282, 92], [320, 70]])}<rect y="158" width="320" height="78" fill="#cdb78f"/><rect y="158" width="320" height="4" fill="#a98f66"/>
    ${shadow(160, 204, 18, 3)}${pole(160, 204, 120, 9)}${hsig(160, 76, 1, 'g')}
    ${cop(56, 198, 1.4, DOWN, [[6, -21], [13, -26], [18, -34]], true)}${cop(264, 198, 1.4, [[-6, -21], [-13, -26], [-18, -34]], DOWNR, true)}
    ${say(51, 86, 88, 44, 56, 128, ['みどりいろ', 'しんごう'])}${say(269, 86, 88, 44, 264, 128, ['あお', 'しんごう'])}
    ${B(56, 222, '1930ねん', '', 15)}${B(264, 222, '1947ねん', '', 15)}${going(120, 217, 200, 217, '#c97f3e', 6)}
    ${tag(160, 26, 'おなじ ひかりの よびかた', 129, 72, 13)}`);

  // ---------- あおに ちかい みどりに ----------
  {
    const unit = (x, c, d) => `${shadow(x, 143, 26, 3)}<path d="M${x - 12} 143l3 -24h18l3 24z" fill="#74848c"/><circle cx="${x}" cy="92" r="31" fill="#48555c"/><circle cx="${x - 1}" cy="90.500" r="29" fill="#5d6c75"/><circle cx="${x}" cy="92" r="23" fill="${c}"/><circle cx="${x - 7}" cy="85" r="9" fill="${d}"/><path d="M${x - 26} 86A26 26 0 0 1 ${x + 26} 86Q${x + 18} 73 ${x} 72T${x - 26} 86Z" fill="#36424a"/>`;
    add('word-ao-1973', '320 204', '1973ねんいこうにつくったとうきは、よびなにあわせてあおにちかいいろにした。でも、くにをこえたきまりの「みどり」のはんいからははみださない', `
      ${bg(204, '#f3e6d6')}<defs><linearGradient id="word-ao-1973-g"><stop offset="0" stop-color="#a8d08a"/><stop offset=".45" stop-color="#7cc7a0"/><stop offset="1" stop-color="#6cc3c4"/></linearGradient></defs>
      <rect x="17" y="43" width="236" height="104" rx="8" fill="#8a6449"/><rect x="14" y="40" width="236" height="104" rx="8" fill="#a97b55"/><rect x="20" y="46" width="224" height="98" rx="4" fill="url(#word-ao-1973-g)"/>
      <rect y="140" width="320" height="64" fill="#d8bd97"/><rect y="140" width="320" height="6" fill="#e8d3b2"/>
      ${unit(74, '#3fa85a', '#b5e6bc')}${unit(204, '#16a39a', '#a0e8e0')}${going(112, 94, 164, 94, '#fffdf8', 7)}
      ${shadow(286, 143, 20, 3)}<path d="M268 108H304V138Q304 143 298 143H274Q268 143 268 138Z" fill="#b7bdbf"/><path d="M292 108H304V138Q304 143 298 143H292Z" fill="#98a2a6"/><ellipse cx="286" cy="108" rx="18" ry="5.500" fill="#e6eaea"/><ellipse cx="286" cy="108.500" rx="14.500" ry="3.800" fill="#3f78c9"/><path d="M270 118h32v14h-32z" fill="#3f78c9"/><path d="M293 107L304 74L309 76L298 107Z" fill="#a97b55"/>
      ${T(160, 27, 'くにを こえた きまりの みどりの はんい', 13.5, '', 'middle', 700)}
      ${B(74, 167, 'まえ')}${B(204, 167, '1973ねん から')}${T(204, 187, 'あおに ちかく', 13)}${B(287, 167, 'あお')}`);
  }

  // ---------- みどりは あんぜん ----------
  add('word-green-safety', '320 224', 'あんぜんしょくのきかくでは、みどりは「あんぜん・すすめ」のいろ。しんごうのすすめと、ひじょうぐちのひょうしきはおなじなかま', `
    ${bg(224, SKY)}${cloud(30, 64, 0.5)}${town(170, FAR, [[0, 30], [26, 62], [52, 40], [104, 74], [134, 50], [160, 86]])}<rect y="168" width="160" height="56" fill="${WALK}"/><rect y="168" width="160" height="4" fill="${CURB}"/>
    <rect x="160" width="160" height="224" fill="#f3e6d6"/><path d="M160 0H320V14H160Z" fill="#e2d2bb"/><rect x="160" y="184" width="160" height="40" fill="#c9b08c"/><rect x="160" y="180" width="160" height="5" fill="${WHITE}"/><rect x="158.500" width="3" height="224" fill="${WHITE}"/>
    ${shadow(104, 188, 13, 2.500)}${pole(104, 188, 128, 8)}${bar(72, 104, 74, 5)}${vsig(66, 116, 0.95, 'g')}
    <path d="M214 124H272V184H214Z" fill="#8d9ca4"/><path d="M219 129H267V184H219Z" fill="#b7c3c8"/><path d="M245 129H267V184H245Z" fill="#a3b1b7"/><circle cx="260" cy="158" r="2.800" fill="#5d6c75"/>
    <path d="M212 14h3v50h-3zM271 14h3v50h-3z" fill="#8d9ca4"/><rect x="194" y="64" width="98" height="50" rx="4" fill="#176f50"/><rect x="194" y="64" width="98" height="46" rx="4" fill="#1f9d6b"/><path d="M204 70h30v36h-30z" fill="${WHITE}"/><g transform="translate(256 87) scale(-1.050 1.050)">${walk(WHITE)}</g>
    <path d="M118 40L74 134M208 40L232 62" stroke="#1f7a57" stroke-width="2.400" stroke-dasharray="5 4"/><rect x="88" y="12" width="144" height="30" rx="15" fill="#1f7a57"/>${B(160, 32.5, 'あんぜん・すすめ', WHITE, 15)}
    ${tag(74, 206, 'しんごうの すすめ', null, null, 13)}${tag(243, 206, 'ひじょうぐち', null, null, 13)}`);

  // ---------- えの しんごうと ほんもの ----------
  add('words-look', '320 244', 'みてみよう。こうさてんのてまえのきいろいひしがたのひょうしきに、しんごうきのえがあるかさがし、そのさきのほんもののしんごうとくらべる', `
    ${bg(244, SKY)}${cloud(176, 26, 0.7)}${town(132, FAR, [[130, 0], [158, 30], [186, 18], [222, 44], [262, 26], [296, 60], [320, 40]])}<rect y="130" width="320" height="114" fill="${GRASS}"/><path d="M196 130H204L170 244H0V226Z" fill="${WALK}"/><path d="M204 130H232L400 244H170Z" fill="${ROAD}"/><path d="M204 130L170 244H164L201 130Z" fill="${CURB}"/><path d="M218 130L284 244" stroke="${WHITE}" stroke-width="3" stroke-dasharray="12 9"/><path d="M120 134H320V141H120Z" fill="${ROAD}"/>
    ${tree(26, 146, 1.3)}${pole(196, 138, 92, 5)}${bar(196, 212, 56, 4)}${hsig(246, 56, 0.82, 'r')}
    ${shadow(88, 214, 14, 3)}${pole(88, 214, 100, 8)}<path d="M88 12L150 74L88 136L26 74Z" fill="#c4972c" stroke="#c4972c" stroke-width="6" stroke-linejoin="round"/><path d="M87 11L148 72L87 133L26 72Z" fill="#edc04a" stroke="#edc04a" stroke-width="6" stroke-linejoin="round"/><path d="M87 20L139 72L87 124L35 72Z" fill="none" stroke="${INK}" stroke-width="4"/><rect x="72" y="38" width="30" height="68" rx="6" fill="${INK}"/>${['r', 'y', 'g'].map((c, i) => `<circle cx="87" cy="${52 + i * 20}" r="8" fill="${LC[c][0]}"/>`).join('')}
    ${shadow(136, 234, 17, 3)}${kid(136, 202, 1.55, { head: -16, armN: [[0, -13], [9, -14], [18, -20]], happy: true, top: '#6a98bd', bottom: '#5a5f70' })}
    ${tag(50, 162, 'えの しんごう', 87, 82)}${tag(248, 96, 'ほんもの', 246, 72)}${say(232, 164, 84, 26, 172, 172, ['おなじ？'], 14)}`);

  // ---------- 1841ねんの ランプ ----------
  {
    const man = (x, c) => `${shadow(x, 180, 17, 3)}${person(x, 180, 1.45, { top: '#4f6f8c', bottom: '#28354a', arm: arms('#4f6f8c', '#f3cfae', ...DOWN.length ? [DOWN] : [], [[6, -21], [12, -27], [17, -36]]) })}<path transform="translate(${x} 180) scale(1.450)" d="M-9 -35Q-10 -44 0 -44T9 -35H11.500V-33H-9Z" fill="#23303c"/><path d="M${x + 25} 128V108" stroke="#b7bdbf" stroke-width="3.500"/>${box(x + 25, 94, 13, c, 2.1)}`;
    add('rail-1841-colors', '320 246', '1841ねんの てつどうの よるの あいず。しろは あんぜん、あかは きけん、みどりは ちゅうい', `
      ${bg(246, NIGHT)}${stars([[20, 44], [48, 18], [112, 60], [214, 52], [302, 24], [276, 48], [12, 84]])}<path d="M0 150Q80 112 170 138T320 120V170H0Z" fill="${NFAR}"/><rect y="158" width="320" height="88" fill="#4a5468"/>${rail(162, '#5c4a40')}
      ${man(42, WL)}${man(146, 'r')}${man(250, 'g')}
      ${B(160, 28, '1841ねんの てつどう', WHITE, 16)}
      ${[['しろ', 'あんぜん', '（すすめ）'], ['あか', 'きけん', '（とまれ）'], ['みどり', 'ちゅうい', '']].map((l, i) => B(54 + i * 104, 203, l[0], ['#fdf3cf', '#f7a99c', '#8fe3cd'][i], 16) + T(54 + i * 104, 221, l[1], 13.5, WHITE) + (l[2] ? T(54 + i * 104, 238, l[2], 13, WHITE) : '')).join('')}`);
  }

  // ---------- レンズが われると ----------
  {
    const lan = x => `<path d="M${x - 16} 48h32v10h-32zM${x - 22} 56h44v6h-44z" fill="#23303c"/><path d="M${x - 22} 50Q${x} 24 ${x + 22} 50" stroke="#b7bdbf" stroke-width="3.500" fill="none"/><rect x="${x - 46}" y="60" width="92" height="92" rx="9" fill="#23303c"/><rect x="${x - 46}" y="60" width="85" height="86" rx="9" fill="#4a5a63"/><circle cx="${x}" cy="105" r="38" fill="#8d9ca4"/>`;
    add('broken-red-lens', '320 232', 'あかい レンズが われると、なかの ランプの しろい ひかりが みえて「すすめ」と まちがえる', `
      ${bg(232, NIGHT)}${stars([[14, 60], [146, 50], [170, 76], [306, 70], [152, 128]])}<path d="M0 156Q90 128 180 146T320 134V180H0Z" fill="${NFAR}"/><path d="M0 152H320V158H0Z" fill="#a97b55"/><path d="M0 158H320V232H0Z" fill="#5c4a40"/>
      <circle cx="78" cy="105" r="66" fill="#d9503f" opacity=".22"/>${lan(78)}<circle cx="78" cy="105" r="33" fill="#d9503f"/><path d="M78 124Q66 116 78 90Q90 116 78 124Z" fill="#f3a295"/><path d="M52 96A28 28 0 0 1 68 79" stroke="#f3a295" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="242" cy="105" r="74" fill="#fdf3cf" opacity=".28"/>${lan(242)}<circle cx="242" cy="105" r="33" fill="#fdf3cf"/><circle cx="242" cy="107" r="20" fill="${WHITE}"/><path d="M242 126Q228 116 242 88Q256 116 242 126Z" fill="#f2cf6b"/><path d="M242 124Q235 117 242 103Q249 117 242 124Z" fill="${WHITE}"/><path d="M212 119A33 33 0 0 1 231 74L237 88L226 92L230 102L217 104Z" fill="#d9503f"/><path d="M262 131A33 33 0 0 0 274 97L264 106L267 116L257 121Z" fill="#d9503f"/><path d="M231 74L237 88L226 92L230 102L217 104L212 119M262 131L257 121L267 116L264 106L274 97" stroke="#f3a295" stroke-width="1.800" fill="none"/><path d="M206 151l12 -6l3 8zM226 154l5 -9l8 9zM262 152l10 -5l-2 8z" fill="#d9503f"/>
      ${going(136, 105, 184, 105, '#e09d62', 7)}
      ${B(78, 24, 'ふつう', WHITE)}${B(242, 24, 'レンズが われると', WHITE)}${B(78, 182, 'あか＝とまれ', '#f7b3a7', 15)}${B(242, 182, 'しろ＝すすめ？', '#fdf3cf', 15)}
      ${T(160, 213, 'きけんの あいずが「あんぜん」に みえて しまう', 12.5, WHITE)}`);
  }

  // ---------- ウィッテントン ----------
  add('whittenton-white-light', '320 240', '1898ねん、しんごうの ランプが きえて いて、きかんしは ふみきりの しろい あかりを「すすめ」と みまちがえた', `
    ${bg(240, NIGHT)}${stars([[186, 22], [206, 50], [16, 54], [54, 74], [308, 40], [84, 92]])}<path d="M0 160Q90 126 180 146T320 128V190H0Z" fill="${NFAR}"/><rect y="180" width="320" height="60" fill="#4a5468"/><path d="M238 180H284L306 240H226Z" fill="#6e7488"/>${rail(186, '#5c4a40')}
    <path d="M166 38h7v148h-7z" fill="#8d9ca4"/><path d="M170 38h3v148h-3z" fill="#74848c"/><path d="M170 38H214V50H170Z" fill="#c9634e"/><path d="M200 38h6v12h-6z" fill="${WHITE}"/>${box(169, 72, 10, OFF, 0)}
    <path d="M252 186V140h12v46z" fill="#8d9ca4"/><path d="M259 186V140h5v46z" fill="#74848c"/><g transform="translate(258 146) rotate(14)"><path d="M-4 0V-84H4V0Z" fill="${WHITE}"/><path d="M-4 -12h8v-12h-8zM-4 -36h8v-12h-8zM-4 -60h8v-12h-8z" fill="#c9634e"/></g><circle cx="280" cy="58" r="30" fill="#fdf3cf" opacity=".28"/><path d="M272 47h16v22h-16z" fill="#23303c"/><circle cx="280" cy="58" r="9" fill="#fdf3cf"/><circle cx="278" cy="56" r="4" fill="${WHITE}"/>
    <path d="M37 136L268 60" stroke="#f7e08a" stroke-width="2.200" stroke-dasharray="6 5"/>
    <g><path d="M4 118H50V172H4Z" fill="#46806a"/><path d="M0 112H54V119H0Z" fill="#2f5c4c"/><path d="M12 124H42V150H12Z" fill="#f3d9a0"/><circle cx="30" cy="138" r="8" fill="#f3cfae"/><path d="M37 137l3 2l-3 1.500z" fill="#f3cfae"/><path d="M21 135Q22 127 31 128Q37 129 38 134Z" fill="#23303c"/><circle cx="34.500" cy="137.500" r="1.100" fill="${INK}"/><path d="M20 150Q21 145 30 146Q38 146 39 150Z" fill="#6a98bd"/><path d="M50 134H116Q122 134 122 146V168H50Z" fill="#5f9f7f"/><path d="M50 154H122V168H50Z" fill="#46806a"/><path d="M66 134V122H80V134ZM98 134L95 108H115L112 134Z" fill="#36424a"/><path d="M64 134h4v34h-4zM86 134h4v34h-4z" fill="#e5b844"/><path d="M112 136h12v10h-12z" fill="#36424a"/><circle cx="124" cy="141" r="4" fill="#fbeeb4"/><path d="M4 168H126L138 186H122L118 176H4Z" fill="#36424a"/><circle cx="24" cy="178" r="11" fill="#23303c"/><circle cx="54" cy="178" r="11" fill="#23303c"/><circle cx="24" cy="178" r="6" fill="#8d9ca4"/><circle cx="54" cy="178" r="6" fill="#8d9ca4"/><circle cx="84" cy="182" r="7" fill="#23303c"/><circle cx="106" cy="182" r="7" fill="#23303c"/><path d="M24 178H54" stroke="#c3ccd0" stroke-width="3"/></g>
    <path d="M104 101q-7 -9 1 -15" stroke="#8a97ab" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>
    ${T(12, 29, '1898ねん ウィッテントン', 13.5, WHITE, 'start', 700)}${tag(110, 60, 'きえて いる', 168, 74)}${tag(255, 24, 'ふみきりの あかり', 279, 54)}
    ${T(160, 224, 'これを「すすめ」と みまちがえた', 14, WHITE, 'middle', 700)}`);

  // ---------- まちの しろい あかり ----------
  {
    const gas = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-88" r="24" fill="#fdf3cf" opacity=".26"/><path d="M-6 0L-3 -12V-74H3V-12L6 0Z" fill="#23303c"/><path d="M-10 -68H10" stroke="#23303c" stroke-width="2.500"/><path d="M-6 -76L-10 -98H10L6 -76Z" fill="#fdf3cf"/><path d="M-3 -80L-5 -95H1L0 -80Z" fill="${WHITE}"/><path d="M-12 -98L0 -108L12 -98Z" fill="#23303c"/></g>`;
    add('white-lights-city', '320 236', 'まちに ガスとうや でんとうの しろい あかりが ふえ、しろい あいずは まぎれる。そこで みどりが すすめに なった', `
      ${bg(236, NIGHT)}${town(166, NFAR, [[0, 84], [44, 112], [92, 70], [136, 98], [204, 60], [232, 116], [276, 88], [320, 104]])}<path d="${[[54, 66], [72, 66], [54, 88], [10, 92], [26, 116], [104, 108], [142, 82], [216, 118], [242, 62], [258, 84], [242, 106], [288, 90], [304, 112]].map(([x, y]) => `M${x} ${y}h9v12h-9z`).join('')}" fill="#fdf3cf"/>
      <rect y="164" width="320" height="72" fill="#4a5468"/>${rail(172, '#5c4a40')}
      ${gas(26, 170, 0.92)}${gas(84, 168, 0.84)}${gas(232, 168, 0.88)}${gas(292, 170, 0.96)}
      ${shadow(160, 170, 12, 2)}<path d="M156.500 102h7v68h-7z" fill="#8d9ca4"/><path d="M160.500 102h3v68h-3z" fill="#74848c"/>${box(160, 86, 11, WL, 2.4)}
      ${tag(160, 32, 'どれが あいず？', null, null, 15)}
      ${T(12, 214, '1893ねんごろ イギリス', 13, WHITE, 'start', 700)}${going(158, 209, 180, 209, '#e09d62', 5)}${box(200, 210, 9, 'g', 1.7)}${T(218, 214, 'みどりが すすめ', 12, WHITE, 'start', 700)}`);
  }

  // ---------- いろの うつりかわり ----------
  {
    const row = [
      ['1841', ['しろ＝すすめ、あか＝とまれ', 'みどり＝ちゅうい'], y => [[-20, WL], [0, 'r'], [20, 'g']].map(([d, c]) => box(84 + d, y, 6.3, c, 0)).join('')],
      ['1893', ['イギリスで みどりが すすめに'], y => box(84, y, 11, 'g', 1.8)],
      ['1894', ['アメリカで むらさきの ちゅうい', 'を かんがえて やめる'], y => `${box(84, y, 11, VI, 0)}<path d="M70 ${y - 14}L98 ${y + 14}M98 ${y - 14}L70 ${y + 14}" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/><path d="M70 ${y - 14}L98 ${y + 14}M98 ${y - 14}L70 ${y + 14}" stroke="#c0503c" stroke-width="4" stroke-linecap="round"/>`],
      ['1899', ['ニューヘイブンてつどうが', 'あか・きいろ・みどりに'], y => [[-20, 'r'], [0, 'y'], [20, 'g']].map(([d, c]) => box(84 + d, y, 6.3, c, 0)).join('')],
      ['1905', ['チャーチルの あたらしい ガラス'], y => [[-17, 'r', 1], [17, 'y', 1], [0, 'g', -4]].map(([d, c, e]) => `<circle cx="${84 + d}" cy="${y + e}" r="13" fill="${WHITE}"/><circle cx="${84 + d}" cy="${y + e}" r="11" fill="${LC[c][0]}"/><path d="M${84 + d - 6} ${y + e - 1}q1 -6 7 -6" stroke="${LC[c][1]}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')],
      ['1908', ['あかと みどりの いろが', 'ぜんこくで そろう'], y => [[-14, 'r'], [14, 'g']].map(([d, c]) => box(84 + d, y, 9, c, 0)).join('')],
      ['1917', ['イギリスでも きいろが ちゅういに'], y => box(84, y, 11, 'y', 1.8)],
      ['1920', ['どうろの しんごうも 3しょくに'], y => sig3(84, y, 0.41, 'ryg', true)]
    ];
    const Y = i => 34 + i * 50;
    add('rail-color-timeline', '320 420', 'しんごうの いろの うつりかわり。しろが すすめ → みどりが すすめ → きいろが ちゅうい', `
      ${bg(420, '#c3d3ae')}${row.map((_, i) => i % 2 ? `<rect y="${Y(i) - 25}" width="320" height="50" fill="#b7c9a0"/>` : '').join('')}
      <path d="M62 0H106V420H62Z" fill="#cdbfa3"/><path d="${[...Array(30)].map((_, i) => `M66 ${i * 14 + 4}h36v6h-36z`).join('')}" fill="#a98563"/><path d="M73 0V420M95 0V420" stroke="#8d9ca4" stroke-width="3"/>
      ${row.map(([yr, l, f], i) => `${f(Y(i))}<rect x="5" y="${Y(i) - 11}" width="42" height="22" rx="4" fill="#4f7fa8"/>${T(26, Y(i) + 5, yr, 14, WHITE, 'middle', 700)}${l.map((s, j) => T(118, n1(Y(i) + 4.5 + (j - (l.length - 1) / 2) * 17), s, 12, '', 'start')).join('')}`).join('')}`);
  }

  // ---------- しろと あかの あいだ ----------
  add('yellow-between', '320 226', 'きいろは しろい あかりより ずっと こく、あかと まちがえるほど くらくない', `
    ${bg(226, '#56677c')}<defs><linearGradient id="yellow-between-g"><stop offset="0" stop-color="#fdf3cf"/><stop offset=".5" stop-color="#e5b844"/><stop offset="1" stop-color="#c0402f"/></linearGradient></defs>
    <path d="M0 40H320M0 76H320M0 112H320" stroke="#4e5f74" stroke-width="2"/><rect y="0" width="320" height="10" fill="#8a6449"/><rect y="8" width="320" height="4" fill="#6b4d38"/>${[54, 160, 266].map(x => `<path d="M${x} 10V62" stroke="#23303c" stroke-width="3"/>`).join('')}
    <circle cx="54" cy="84" r="50" fill="#fdf3cf" opacity=".22"/>${box(54, 84, 17, WL, 2.1)}<circle cx="160" cy="84" r="44" fill="#e5b844" opacity=".2"/>${box(160, 84, 17, 'y', 1.9)}${box(266, 84, 17, ['#c0402f', '#e58474'], 1.6)}
    <rect y="136" width="320" height="24" fill="url(#yellow-between-g)"/><rect y="156" width="320" height="4" fill="${INK}" opacity=".18"/><rect y="160" width="320" height="66" fill="#d8bd97"/>
    ${tag(54, 37, 'しろ', null, null, 14)}${tag(160, 37, 'きいろ', null, null, 14)}${tag(266, 37, 'あか', null, null, 14)}
    ${going(146, 148, 74, 148, '#6b4d38', 5)}${going(174, 148, 246, 148, '#6b4d38', 5)}${T(84, 180, 'しろより こい', 13)}${T(236, 180, 'あかより あかるい', 13)}${B(160, 209, 'どちらとも まちがえにくい', '', 15)}`);

  // ---------- みどりが 32とおり ----------
  {
    let d = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const k = j * 8 + i, x = 26 + i * 20, y = 55 + j * 23; d += `<circle cx="${x}" cy="${y}" r="8.500" fill="hsl(${95 + (k * 37) % 88},${42 + (k * 7) % 18}%,${30 + (k * 11) % 28}%)"/>`; }
    const gl = [...Array(32)].map((_, k) => `M${22 + (k % 8) * 20} ${54 + (k >> 3) * 23}q.5 -4 4 -4`).join('');
    const mini = (x, c, s) => `<rect x="${x - 3}" y="149" width="74" height="42" rx="3" fill="#8a6449"/><rect x="${x}" y="152" width="68" height="36" fill="${c}"/>${lamp(x + 22, 170, 7, 'r', 1)}${lamp(x + 46, 170, 7, 'g', 1)}${s}`;
    add('corning-32-greens', '320 234', 'むかしは みどりだけで 32とおりの いろあいが あった。いろを そろえて みわけやすく した', `
      ${bg(234, '#f3e6d6')}<rect y="196" width="320" height="38" fill="#d8bd97"/><rect y="194" width="320" height="4" fill="${WHITE}"/>
      <rect x="10" y="38" width="172" height="104" rx="4" fill="#8a6449"/><rect x="14" y="42" width="164" height="96" fill="#f8efdc"/>${d}<path d="${gl}" stroke="${WHITE}" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".75"/><path d="M14 65h164v3h-164zM14 88h164v3h-164zM14 111h164v3h-164zM14 134h164v4h-164z" fill="#a97b55"/>
      ${mini(16, '#5d6f82', `<path d="M24 154l-5 12M38 153l-6 15M52 155l-7 16M68 153l-6 14M82 156l-7 16M34 172l-5 13M60 172l-5 13M76 174l-5 12" stroke="#c9dbe4" stroke-width="1.600" stroke-linecap="round"/>`)}${mini(106, '#b9c3c8', `<path d="M106 164h68v5h-68zM106 176h68v6h-68zM106 154h68v4h-68z" fill="#eef2f3" opacity=".62"/>`)}
      ${going(188, 90, 220, 90, '#e09d62', 7)}
      ${shadow(262, 206, 20, 3.500)}${person(262, 206, 1.6, { top: '#f4f8fa', bottom: '#5a5f70', hair: '#8d8a82', arm: arms('#dfe8ec', '#f3cfae', [[-6, -21], [-12, -30], [-10, -44]], [[6, -21], [12, -30], [10, -44]]) })}<path transform="translate(262 206) scale(1.600)" d="M-6 -13H6L7 -5H-7ZM-1 -24L0 -20L1 -24Z" fill="#f4f8fa"/>
      <circle cx="262" cy="92" r="42" fill="#25a58c" opacity=".2"/><circle cx="262" cy="92" r="35" fill="#8d9ca4"/><circle cx="262" cy="92" r="30" fill="#1c8f77"/><circle cx="260" cy="90" r="25" fill="#25a58c"/><path d="M243 88Q245 74 259 72" stroke="#a5ebd9" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${B(96, 27, 'みどりが 32とおり')}${B(251, 27, 'ひとつに そろえる')}${T(160, 224, 'あらしでも きりでも みわけやすい いろを さがした', 12)}`);
  }

  // ---------- てつどうから どうろへ ----------
  add('rail-to-road', '320 238', '1868ねんの ロンドンの しんごうは てつどうと おなじで、あかが とまれ、みどりが ちゅうい。1920ねんに 3しょくに', `
    ${bg(238, '#4a5a78')}<rect x="160" width="160" height="238" fill="${SKY}"/>${stars([[18, 52], [132, 56], [30, 100]])}${town(196, '#3c4a66', [[0, 40], [20, 74], [46, 50], [90, 64], [112, 92], [138, 56], [160, 80]])}<path d="M8 164h6v9h-6zM30 132h6v9h-6zM120 116h6v9h-6zM144 150h6v9h-6z" fill="#e5b844"/>${town(196, FAR, [[160, 0], [182, 88], [204, 128], [226, 70], [286, 146], [320, 104]])}
    <rect y="192" width="160" height="46" fill="#6e7488"/><rect x="160" y="192" width="160" height="46" fill="#c9b89a"/><rect x="158.500" width="3" height="238" fill="${WHITE}"/>
    ${shadow(52, 202, 15, 3)}${knight(52, 202, 1, 0, '')}<circle cx="52" cy="66" r="34" fill="#d9503f" opacity=".2"/><path d="M36 48H68V96H36Z" fill="#23303c"/><path d="M36 48H64V96H36Z" fill="#4a5a63"/><path d="M32 49L52 37L72 49Z" fill="#23303c"/>${lamp(51, 62, 9, 'r', 1, 0)}${lamp(51, 84, 9, 'g', 1, 0)}
    ${shadow(246, 202, 18, 3)}<path d="M240 160h12v42h-12z" fill="#8d9ca4"/><path d="M247 160h5v42h-5z" fill="#74848c"/><path d="M216 56H262V164H216Z" fill="#5d6c75"/><path d="M262 56L278 63V157L262 164Z" fill="#36424a"/><path d="M212 56L246 43L282 62L262 57Z" fill="#48555c"/>${lamp(239, 77, 13, 'r', 1)}${lamp(239, 110, 13, 'y', 1, 0)}${lamp(239, 143, 13, 'g', 1, 0)}
    ${going(134, 134, 190, 134, '#e09d62', 7)}
    ${B(80, 25, '1868ねん ロンドン', WHITE, 14)}${B(240, 25, '1920ねん デトロイト', '', 14)}
    ${tag(114, 62, 'とまれ', 55, 62, 13)}${tag(120, 86, 'ちゅうい', 55, 85, 13)}${tag(240, 220, '3しょく', null, null, 14)}${tag(80, 220, 'てつどうと おなじ', null, null, 13)}`);

  // ---------- いろの ちず ----------
  {
    const pin = (x, y, c, d) => `<ellipse cx="${x + 5}" cy="${y + 3}" rx="9" ry="4" fill="#2a2924" opacity=".2"/><path d="M${x} ${y}L${x - 1.5} ${y - 12}h3z" fill="#74848c"/><circle cx="${x}" cy="${y - 19}" r="11" fill="${c}"/><circle cx="${x - 3}" cy="${y - 22}" r="4" fill="${d}"/>`;
    add('color-map-far', '320 236', 'いろの ちずの うえで、あかと みどりは いちばん はなれて いて、きいろと しろは その まんなか', `
      ${bg(236, '#a97b55')}<path d="M0 46H320M0 112H320M0 178H320" stroke="#97694a" stroke-width="2.500"/><defs><linearGradient id="color-map-far-g" x1="0" y1=".25" x2="1" y2=".7"><stop offset="0" stop-color="#7ccf9e"/><stop offset=".3" stop-color="#cfe3b0"/><stop offset=".52" stop-color="#f6e3a4"/><stop offset=".78" stop-color="#f0b48c"/><stop offset="1" stop-color="#e58474"/></linearGradient><linearGradient id="color-map-far-b" x1=".3" y1="1" x2=".45" y2=".35"><stop offset="0" stop-color="#8f8fd6"/><stop offset="1" stop-color="#a9c8ea" stop-opacity="0"/></linearGradient></defs>
      <path d="M22 20H306V196H22Z" fill="#2a2924" opacity=".2"/><path d="M16 14H300V190H16Z" fill="#f8f0de"/><path d="M106 14V190M206 14V190" stroke="#eadfc8" stroke-width="2"/>
      <path d="M100 178C78 150 58 82 72 44Q82 20 112 40C164 74 228 122 268 150Z" fill="url(#color-map-far-g)"/><path d="M100 178C78 150 58 82 72 44Q82 20 112 40C164 74 228 122 268 150Z" fill="url(#color-map-far-b)"/>
      <path d="M92 78L252 143" stroke="${INK}" stroke-width="2.400" stroke-dasharray="6 5"/>
      ${pin(92, 78, ...LC.g)}${pin(180, 111, ...LC.y)}${pin(160, 118, '#fffaf0', '#ffffff')}${pin(252, 143, ...LC.r)}
      ${tag(42, 50, 'みどり', null, null, 13)}${tag(218, 62, 'きいろ', 184, 90, 13)}${tag(146, 154, 'しろ', 159, 102, 13)}${tag(270, 102, 'あか', null, null, 13)}
      ${T(160, 218, 'あかと みどりが いちばん とおい', 15, WHITE, 'middle', 700)}`);
  }

  // ---------- きりの なか ----------
  {
    const Y = [58, 100, 142], C = ['r', 'y', 'g'];
    let w = ''; for (let i = 0; i < 46; i++) { const x = 98 + (i * 47) % 126, y = 40 + (i * 29) % 122; w += `<circle cx="${x}" cy="${y}" r="${2.5 + i % 3}"/>`; }
    add('fog-scatter', '320 226', 'きりの みずの つぶは、どの いろの ひかりも おなじように ちらす。あかだけ とおりやすい わけでは ない', `
      ${bg(226, '#8b9ba6')}${town(182, '#7f909b', [[0, 50], [40, 84], [86, 60], [130, 100], [178, 70], [232, 110], [276, 64], [320, 90]])}<rect y="180" width="320" height="46" fill="#5f6b73"/>
      ${pole(34, 186, 40, 9)}<rect x="14" y="36" width="42" height="128" rx="20" fill="#36424a"/><rect x="14" y="36" width="37" height="128" rx="18" fill="#4a5a63"/>
      <path d="M94 34Q160 20 232 36V164Q160 178 94 166Q82 100 94 34Z" fill="#dfe6e8" opacity=".45"/>
      ${Y.map((y, i) => `<path d="M52 ${y - 7}H124V${y + 7}H52Z" fill="${LC[C[i]][0]}"/><path d="M124 ${y - 5}H176V${y + 5}H124Z" fill="${LC[C[i]][0]}" opacity=".55"/><path d="M176 ${y - 3}H232V${y + 3}H176Z" fill="${LC[C[i]][0]}" opacity=".3"/><path d="M122 ${y - 7}l12 -10M124 ${y + 7}l12 9M160 ${y - 6}l11 -10M160 ${y + 6}l11 9" stroke="${LC[C[i]][0]}" stroke-width="3" stroke-linecap="round"/>${lamp(34, y, 14, C[i], 1, 0)}`).join('')}
      <g fill="#f4f8fa" opacity=".8">${w}</g>
      ${cloud(282, 44, 0.95)}${shadow(280, 190, 15, 3)}${kid(280, 160, 1.45, { flip: -1, head: -6, top: '#e5b844', bottom: '#4f6f8c' })}
      ${tag(160, 24, 'きりの なか', null, null, 13)}${tag(266, 82, 'どれも おなじ', null, null, 12)}${T(160, 211, 'くもが しろく みえるのと おなじ', 13.5, WHITE, 'middle', 700)}`);
  }

  // ---------- なんにんに ひとり ----------
  {
    let boys = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if (!(j === 2 && i === 3)) boys += `<use href="#cvd-ratio-b" x="${26 + i * 26}" y="${70 + j * 34}"/>`;
    add('cvd-ratio', '320 226', 'うまれつき いろの みえかたが ちがう ひとは、おとこの こ 20にんに 1にん、おんなの こ 500にんに 1にん', `
      ${bg(226, '#dcc9a4')}<rect x="8" y="38" width="142" height="142" rx="8" fill="#cdb78f"/><rect x="164" y="38" width="148" height="142" rx="8" fill="#cdb78f"/>
      <defs><g id="cvd-ratio-b">${person(0, 0, 0.74, { top: '#8fa9bd', bottom: '#74848c' })}</g></defs>${boys}<circle cx="104" cy="122" r="18" fill="#f8e3a0"/>${person(104, 138, 0.74, { top: '#d9703f', bottom: '#74848c' })}
      <path d="${[...Array(20)].map((_, j) => `M173 ${49.5 + j * 6.4}h132`).join('')}" stroke="#6f8ba3" stroke-width="4.200" stroke-linecap="round" stroke-dasharray="0 5.417"/><circle cx="227.200" cy="107.100" r="6" fill="#f8e3a0"/><circle cx="227.200" cy="107.100" r="3.800" fill="#d9703f"/>
      ${B(79, 26, 'おとこの こ')}${B(238, 26, 'おんなの こ')}${B(79, 206, '20にんに 1にん', '', 15)}${B(238, 206, '500にんに 1にん', '', 15)}`);
  }

  // ---------- いろが わからなくても ----------
  {
    const G = (x, y, on) => on ? `<circle cx="${x}" cy="${y}" r="23" fill="#fff" opacity=".28"/><circle cx="${x}" cy="${y}" r="14" fill="#c9cbca"/><circle cx="${x - 4}" cy="${y - 4}" r="6" fill="#f1f2f1"/>` : `<circle cx="${x}" cy="${y}" r="14" fill="#66696a"/>`;
    const H = (x, y) => `<path d="M${x - 15} ${y - 4}a15.500 15.500 0 0 1 30 0" stroke="#2f3233" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    add('position-helps', '320 230', 'いろが みわけにくくても、あかは よこなら みぎ、たてなら うえ、と ばしょで わかる', `
      ${bg(230, '#d3d6d6')}${town(166, '#bfc3c4', [[0, 34], [30, 66], [64, 42], [110, 78], [150, 30], [190, 58], [216, 90], [270, 48], [300, 74], [320, 60]])}<rect y="164" width="320" height="66" fill="#c4c4c0"/><path d="M0 168H320V196H0Z" fill="#8a8e90"/><path d="M0 182H320" stroke="#eceeee" stroke-width="2.400" stroke-dasharray="14 10"/><rect y="196" width="320" height="4" fill="#a6a8a6"/>
      <path d="M14 70h8v98h-8z" fill="#989c9d"/><path d="M22 72H40" stroke="#989c9d" stroke-width="6"/><rect x="32" y="54" width="120" height="44" rx="21" fill="#4a4e50"/><rect x="32" y="54" width="120" height="39" rx="19" fill="#5c6163"/>${G(56, 76)}${G(92, 76)}${G(128, 76, 1)}${H(56, 76)}${H(92, 76)}${H(128, 76)}
      <path d="M282 34h8v134h-8z" fill="#989c9d"/><path d="M262 60H284M262 126H284" stroke="#989c9d" stroke-width="5"/><rect x="222" y="34" width="44" height="120" rx="21" fill="#4a4e50"/><rect x="222" y="34" width="39" height="120" rx="19" fill="#5c6163"/>${G(243, 58, 1)}${G(243, 94)}${G(243, 130)}${H(243, 58)}${H(243, 94)}${H(243, 130)}
      ${B(92, 38, 'よこ', '', 15)}${B(243, 24, 'たて', '', 15)}${tag(112, 124, 'みぎが あか', 129, 80, 13)}${tag(182, 42, 'うえが あか', 239, 60, 12)}
      ${B(160, 219, 'いろが わからなくても ばしょで わかる', '', 14)}`);
  }

  // ---------- あおしんごうの はば ----------
  {
    const V = [['#2f8fc4', '#b5dcf2', SKY, FAR], ['#1f9d8b', '#a5ebd9', '#f3d9b4', '#d9b48c'], ['#2ea36b', '#b0ebc6', '#c3cdd6', '#a3b1bd'], ['#7cb342', '#dcf2ae', '#dfe9dc', '#a9c9a4']];
    add('jp-green-range', '320 214', 'まちの あおしんごうは、あおっぽい ものから きみどりっぽい ものまで はばが ある', `
      ${bg(214, WALK)}<defs><linearGradient id="jp-green-range-g"><stop offset="0" stop-color="#2f8fc4"/><stop offset=".37" stop-color="#1f9d8b"/><stop offset=".62" stop-color="#2ea36b"/><stop offset="1" stop-color="#7cb342"/></linearGradient></defs>
      ${V.map(([c, d, s, f], i) => { const x = i * 80; return `<rect x="${x}" width="80" height="128" fill="${s}"/>${i === 3 ? tree(x + 16, 122, 1.3) + tree(x + 64, 122, 1) : `<path d="M${x} 122V${74 + i * 8}h22v-22h24v34h16v-18h18V122z" fill="${f}"/>`}${i === 1 ? sun(x + 64, 22, 9) : ''}${i === 2 ? `<path d="M${x + 12} 14l-4 12M${x + 34} 8l-4 12M${x + 66} 14l-4 12M${x + 14} 92l-4 12M${x + 70} 92l-4 12" stroke="#8fa9bd" stroke-width="2" stroke-linecap="round"/>` : ''}<path d="M${x} 114h80v14h-80z" fill="${ROAD}"/><path d="M${x + 37} 84h6v34h-6z" fill="#8d9ca4"/><circle cx="${x + 40}" cy="60" r="36" fill="${c}" opacity=".2"/><circle cx="${x + 40}" cy="60" r="27" fill="#48555c"/><circle cx="${x + 39}" cy="59" r="25" fill="#5d6c75"/><circle cx="${x + 40}" cy="60" r="20" fill="${c}"/><circle cx="${x + 34}" cy="54" r="8" fill="${d}"/><path d="M${x + 17} 55A23 23 0 0 1 ${x + 63} 55Q${x + 56} 43 ${x + 40} 42T${x + 17} 55Z" fill="#36424a"/>`; }).join('')}<path d="M80 0V128M160 0V128M240 0V128" stroke="${WHITE}" stroke-width="3"/>
      <rect y="128" width="320" height="22" fill="url(#jp-green-range-g)"/><rect y="146" width="320" height="4" fill="${INK}" opacity=".15"/>
      ${T(10, 172, 'あおっぽい', 14, '', 'start', 700)}${T(310, 172, 'きみどりっぽい', 14, '', 'end', 700)}${going(96, 167, 200, 167, '#8d9ca4', 4)}${T(160, 199, 'しんごうに よって ちがう', 14)}`);
  }

  // ---------- 3しょくを くらべる ----------
  add('colors-look', '320 250', 'ほどうから しんごうの 3しょくを くらべて、きいろが あかと みどりの あいだの いろか みる', `
    ${bg(250, SKY)}${cloud(24, 88, 0.6)}${town(160, FAR, [[0, 26], [40, 50], [72, 30], [116, 58], [160, 20], [200, 46], [250, 70], [290, 34], [320, 56]])}<rect y="154" width="320" height="96" fill="${GRASS}"/><path d="M0 160H320V194H0Z" fill="${ROAD}"/><path d="M0 177H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/><rect y="194" width="320" height="56" fill="${WALK}"/><rect y="194" width="320" height="4" fill="${CURB}"/>
    ${pole(296, 202, 170, 9)}${bar(250, 296, 60, 6)}${sig3(166, 60, 1.75, 'gyr')}
    ${shadow(70, 236, 18, 3)}${kid(70, 202, 1.65, { head: -18, top: '#6a98bd', bottom: '#5a5f70', armN: [[0, -13], [9, -14], [18, -20]], happy: true })}
    ${say(184, 146, 144, 48, 100, 160, ['あいだの', 'いろかな？'], 15)}
    ${tag(104, 16, 'みどり', 112, 54, 12)}${tag(166, 16, 'きいろ', 166, 54, 12)}${tag(224, 16, 'あか', 220, 54, 12)}`);

  // ---------- まんなかに ちかい ほうが あか ----------
  add('left-traffic-right-center', '320 240', 'にほんのくるまはひだりがわをはしるので、しんごうのみぎはしはみちのまんなかにちかいほうになる', `
    ${bg(240, SKY)}${cloud(268, 32, 0.8)}${town(110, FAR, [[14, 26], [44, 48], [76, 20], [120, 38], [150, 0], [190, 0], [214, 40], [250, 22], [284, 50], [320, 30]])}<rect y="104" width="320" height="136" fill="${GRASS}"/><path d="M144 104H196L376 240H-36Z" fill="${WALK}"/><path d="M150 104H190L340 240H0Z" fill="${ROAD}"/><path d="M169 104H171L173.500 240H166.500Z" fill="#e5b844"/>
    ${tree(288, 146, 1.2)}${tree(248, 122, 0.7, '#7fb08a')}
    ${pole(46, 172, 136, 8)}${bar(46, 70, 52, 6)}${hsig(120, 52, 1, 'r')}
    <path d="M160 58Q170 68 170 98" stroke="#d9503f" stroke-width="2.600" fill="none" stroke-dasharray="4 4"/>
    ${shadow(206, 140, 14, 2.500)}${carF(206, 140, 0.68, ...BLUE)}${shadow(104, 206, 32, 5)}${carF(104, 206, 1.4, ...RED, true)}${going(134, 156, 145, 128, '#f0b27a', 6)}
    ${tag(242, 76, 'あかは まんなかがわ', 155, 53, 13)}${tag(92, 223, 'ひだりがわを はしる', null, null, 13)}`);

  // ---------- きに かくれる ----------
  add('tree-hides-left', '320 240', 'うんてんせきからみると、ひだりはしはみちばたのきにかくれやすい。みぎはしのあかはみえる', `
    ${bg(240, SKY)}${town(136, FAR, [[120, 0], [146, 26], [170, 14], [190, 0], [226, 30], [262, 18], [292, 44], [320, 24]])}<rect y="130" width="320" height="110" fill="${GRASS}"/><path d="M168 130H200L330 200H40Z" fill="${ROAD}"/><path d="M168 130L40 200H20L163 130Z" fill="${WALK}"/><path d="M184 130L188 200" stroke="${WHITE}" stroke-width="3" stroke-dasharray="10 8"/>
    ${pole(66, 176, 130, 8)}${bar(66, 110, 66, 6)}${hsig(170, 66, 1.45, 'r')}
    <path d="M56 180L61 120L40 96L46 92L64 108L66 80H76L77 106L96 90L100 95L80 120L86 180Z" fill="#8a6449"/><path d="M76 180L74 110L77 106L96 90L100 95L80 120L86 180Z" fill="#74523b"/><g fill="#46806a"><circle cx="34" cy="74" r="28"/><circle cx="74" cy="84" r="30"/><circle cx="114" cy="78" r="26"/></g><g fill="#5f9f7f"><circle cx="50" cy="42" r="30"/><circle cx="92" cy="40" r="32"/><circle cx="118" cy="62" r="25"/><circle cx="26" cy="62" r="22"/><circle cx="76" cy="66" r="28"/></g><g fill="#7fb795"><circle cx="42" cy="34" r="14"/><circle cx="84" cy="28" r="15"/><circle cx="112" cy="54" r="10"/><circle cx="66" cy="62" r="11"/></g>
    <path d="M0 0H14L6 176H0ZM320 0H308L316 176H320Z" fill="#48555c"/><path d="M0 190Q160 160 320 190V240H0Z" fill="#36424a"/><path d="M0 190Q160 160 320 190V197Q160 167 0 197Z" fill="#56656e"/>
    <path d="M206 240Q208 194 246 194T286 240" stroke="#1f272c" stroke-width="10" fill="none"/><path d="M228 240Q230 222 246 222T264 240Z" fill="#23303c"/><path d="M203 222q2 -14 12 -12q6 4 2 14l-4 12h-10zM289 222q-2 -14 -12 -12q-6 4 -2 14l4 12h10z" fill="#f3cfae"/>
    ${tag(34, 150, 'き', 62, 86, 14)}${tag(248, 122, 'あかは みえる', 215, 72, 13)}${tag(104, 216, 'ひだりはしは かくれやすい', null, null, 12)}`);

  // ---------- たては うえが あか ----------
  add('vertical-red-top', '320 240', 'たてのしんごうは、くるまようの3しょくも、ほこうしゃようの2しょくも、いちばんうえがあか', `
    ${bg(240, '#e6efe6')}${cloud(160, 26, 0.6)}<path d="M0 140Q70 108 160 128T320 116V170H0Z" fill="#a9c9a4"/>${tree(20, 162, 1.2)}${tree(164, 160, 1.1, '#7fb08a')}${tree(304, 162, 1.3)}<rect y="158" width="320" height="82" fill="${WALK}"/><path d="M0 166H150L118 240H0Z" fill="${ROAD}"/><path d="M150 166L118 240H126L156 166Z" fill="${CURB}"/><path d="M0 194H28M44 194H72M88 194H116" stroke="${WHITE}" stroke-width="2.600"/>
    ${pole(136, 184, 150, 8)}${bar(96, 136, 54, 5)}${bar(96, 136, 126, 5)}${vsig(86, 90, 1.18, 'r')}
    ${shadow(268, 196, 12, 2.500)}${pole(268, 196, 160, 8)}${bar(240, 268, 60, 5)}${bar(240, 268, 136, 5)}${ped(222, 98, 1, true)}
    ${B(86, 22, 'くるま', '', 15)}${B(222, 26, 'ひと', '', 15)}
    <path d="M118 60H182" stroke="#d9503f" stroke-width="2.600" stroke-dasharray="5 4"/>${tag(160, 217, 'どちらも うえが あか', null, null, 15)}`);

  // ---------- ならびじゅんの きまり ----------
  add('signal-order-law', '320 240', 'ほうれいで、よこは みぎから あか・きいろ・あお、たては うえから あか・きいろ・あお、と きまって いる', `
    ${bg(240, '#f6dcb8')}${town(172, '#e6bf95', [[0, 40], [34, 70], [70, 48], [112, 88], [150, 54], [180, 76], [232, 40], [270, 92], [320, 60]])}<rect y="170" width="320" height="70" fill="${WALK}"/><path d="M0 176H320V204H0Z" fill="${ROAD}"/><path d="M0 190H320" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="14 10"/>
    <path d="M6 72h8v104h-8z" fill="#8d9ca4"/>${bar(10, 24, 76, 6)}${sig3(88, 76, 1.35, 'gyr')}<path d="M302 30h8v146h-8z" fill="#8d9ca4"/>${bar(236, 304, 42, 5)}${bar(236, 304, 146, 5)}${sig3(228, 94, 1.15, 'ryg', true)}
    ${T(46, 39, 'あお', 13.5)}${T(88, 39, 'きいろ', 13.5)}${T(130, 39, 'あか', 13.5)}${tag(276, 58, 'あか', null, null, 13)}${tag(278, 94, 'きいろ', null, null, 13)}${tag(276, 130, 'あお', null, null, 13)}
    ${going(140, 114, 34, 114, '#c97f3e', 7)}${tag(76, 137, 'みぎから じゅんに', null, null, 13)}${going(190, 44, 190, 142, '#c97f3e', 7)}${tag(174, 163, 'うえから', null, null, 13)}
    ${B(160, 226, 'どこの こうさてんでも おなじ じゅん', '', 14.5)}`);

  // ---------- みぎを はしる くにでは ----------
  {
    const road = (m, x, c) => `<rect x="${m - 58}" y="80" width="116" height="128" fill="${WALK}"/><rect x="${m - 50}" y="80" width="100" height="128" fill="${ROAD}"/><path d="M${m} 104V208" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="11 8"/><path d="M${x < m ? m - 50 : m} 100H${x < m ? m : m + 50}" stroke="${WHITE}" stroke-width="4"/>${carT(x, 172, 0, ...c, 1.15)}${going(x, 144, x, 116, '#f0b27a', 5)}`;
    const bush = (x, y) => `<circle cx="${x + 2}" cy="${y + 3}" r="11" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="11" fill="#5f9f7f"/><circle cx="${x - 3}" cy="${y - 3}" r="6" fill="#7fb795"/>`;
    add('vienna-red-opposite', '320 238', 'ひだりがわつうこうのにほんでは、あかはみぎはし。みぎがわつうこうのくにでは、あかはひだりはし。どちらもみちのまんなかにちかいがわ', `
      ${bg(238, '#a9c592')}<rect x="160" width="160" height="238" fill="#c9cf98"/><rect width="320" height="80" fill="${SKY}"/><path d="M0 80V72Q40 60 90 70T190 66T320 72V80Z" fill="#a9c9a4"/>
      ${road(80, 54, RED)}${road(240, 266, BLUE)}${bush(10, 110)}${bush(10, 180)}${bush(310, 130)}${bush(310, 196)}${bush(149, 150)}${bush(171, 104)}
      <path d="M80 60V102M240 60V102" stroke="#d9503f" stroke-width="3" stroke-dasharray="5 4"/>${sig3(55.200, 52, 0.8, 'gyr', false, 'r')}${sig3(264.800, 52, 0.8, 'ryg', false, 'r')}
      <rect x="158.500" y="34" width="3" height="204" fill="${WHITE}"/>
      ${B(160, 24, 'あかは まんなか がわ', '', 15)}${tag(80, 222, 'ひだりを はしる', null, null, 13)}${tag(240, 222, 'みぎを はしる', null, null, 13)}`);
  }

  // ---------- にほんと アメリカ ----------
  add('us-red-left', '320 240', 'アメリカのきまりでは、よこにならべたしんごうはひだりからあか・きいろ・みどり。にほんはみぎからあか。みためはぎゃくでもかんがえかたはおなじ', `
    ${bg(240, SKY)}<rect x="160" width="160" height="240" fill="#f3dcc0"/>${town(144, FAR, [[0, 30], [26, 46], [50, 24], [110, 36], [134, 52], [160, 30]])}<path d="M160 144V120L186 108H204V122L226 116V144ZM256 144V112H270L276 100H306L312 112H320V144Z" fill="#dcae86"/>
    <rect y="142" width="160" height="56" fill="${GRASS}"/><rect x="160" y="142" width="160" height="56" fill="#dcc08e"/><path d="M68 142H92L142 198H18ZM228 142H252L302 198H178Z" fill="${ROAD}"/><path d="M80 142V198" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="8 6"/><path d="M240 142V198" stroke="#e5b844" stroke-width="3"/>
    ${shadow(57, 191, 17, 3)}${carF(57, 191, 0.78, ...RED, true)}${shadow(263, 191, 17, 3)}${carF(263, 191, 0.78, ...BLUE, true)}
    <path d="M6 66h7v84h-7z" fill="#8d9ca4"/>${bar(10, 24, 70, 5)}${sig3(82, 70, 1.25, 'gyr', false, 'r')}<path d="M162 42Q240 50 320 42" stroke="#5d6c75" stroke-width="2.500" fill="none"/><path d="M200 45h4v8h-4zM276 45h4v8h-4z" fill="#5d6c75"/>${sig3(240, 70, 1.25, 'ryg', false, 'r')}
    <rect x="158.500" width="3" height="198" fill="${WHITE}"/><rect y="198" width="320" height="42" fill="#c9b08c"/>
    ${B(80, 27, 'にほん', '', 15)}${B(240, 27, 'アメリカ', '', 15)}${tag(82, 116, 'みぎはしが あか', 121, 74, 13)}${tag(238, 116, 'ひだりはしが あか', 201, 74, 13)}
    ${B(160, 224, 'さゆう ぎゃく でも おなじ かんがえ')}`);
})();
