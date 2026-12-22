// 場面の図 まちのなか その14（エレベーターの あんぜん・ていいん・ドア）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const arms = (c, skin, ...l) => l.map(a => { const e = a[a.length - 1]; return `<path d="${pl(a)}" stroke="${c}" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.100" fill="${skin}"/>`; }).join('');
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  const wave = (x, y, d, c = '#8f78c0', s = 1) => `<path transform="translate(${x} ${y}) scale(${d * s} ${s})" d="M0 -5Q5 0 0 5M6 -10Q15 0 6 10M12 -15Q25 0 12 15" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const wt = (x, y, w, h, n = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#36424a"/><path d="${[...Array(n)].map((_, i) => `M${x + 4} ${n1(y + 4 + i * (h - 4) / n)}h${w - 8}v${n1((h - 4) / n - 4)}h-${w - 8}z`).join('')}" fill="#5f6c74"/>`;
  const sheave = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#36424a"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.88)}" fill="#98a5ac"/><circle cx="${x - 1}" cy="${y - 1}" r="${n1(r * 0.8)}" fill="#c9d2d6"/>`;
  const spin = (x, y, r, c = '#c9634e', w = 5) => { const a = n1(r * 0.82), b = n1(r * 0.57); return `<path d="M${n1(x - a)} ${n1(y - b)}A${r} ${r} 0 0 1 ${n1(x + a)} ${n1(y - b)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${n1(x + a)} ${n1(y - b)}) rotate(58)" d="M${w * 2} 0L${-w * 0.6} ${-w * 1.4}V${w * 1.4}Z" fill="${c}"/>`; };
  const hall = (h, y, wall, dark, floor) => `${bg(h, wall)}<rect y="${y - 9}" width="320" height="9" fill="${dark}"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/>`;
  const ng = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  // しょうめんから みた でいりぐち。x は まんなか、y は ゆか、g は あいている はば。inn は かごの なか
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const btn = (x, y) => `<rect x="${x - 6}" y="${y - 13}" width="12" height="26" rx="3" fill="#8d9ca4"/><rect x="${x - 6}" y="${y - 13}" width="10" height="26" rx="3" fill="#c3cdd1"/><path d="M${x - 4} ${y - 3}l3 -5l3 5zM${x - 4} ${y + 3}l3 5l3 -5z" fill="#5d6c75"/>`;
  // うえから みた ひと（あたまと かた）
  const topP = (x, y, s, c, arm = '') => `<ellipse cx="${x + 2}" cy="${y + 4}" rx="${17 * s}" ry="${10 * s}" fill="#2a2924" opacity=".15"/>${arm}<ellipse cx="${x}" cy="${y}" rx="${16 * s}" ry="${8.5 * s}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${9 * s}" fill="#5a4334"/><path d="M${x - 5 * s} ${y - 4 * s}q${4 * s} ${-3.5 * s} ${8 * s} ${-1 * s}" stroke="#8a6a55" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // ひょうじの いた
  const plate = (x, y, w, h, l, z = 13) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="5" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#a9b5ba"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="3" fill="#f4f7f7"/>${l.map((s, i) => T(x + w / 2, n1(y + h / 2 + z * 0.36 + (i - (l.length - 1) / 2) * (z + 5)), s, z, '', 'middle', 700)).join('')}`;
  const panel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-40" width="30" height="80" rx="4" fill="#8d9ca4"/><rect x="-15" y="-40" width="27" height="80" rx="4" fill="#c3cdd1"/><rect x="-10" y="-35" width="17" height="11" rx="2" fill="#36424a"/><path d="M-6 -14h0M4 -14h0M-6 -2h0M4 -2h0M-6 10h0M4 10h0" stroke="${WHITE}" stroke-width="8" stroke-linecap="round"/><circle cx="-1" cy="27" r="7.500" fill="#e5b844"/><path d="M-5 29.500q1.500 -1 1.500 -4a2.500 2.500 0 0 1 5 0q0 3 1.500 4z" fill="${INK}"/></g>`;
  const shaft = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#566570"/><rect x="${x + 6}" y="${y}" width="${w - 12}" height="${h}" fill="#6f7e88"/><path d="M${x + 10} ${y}h5v${h}h-5zM${x + w - 15} ${y}h5v${h}h-5z" fill="#98a5ac"/>`;

  // ---------- つるべと シーソー ----------
  const pail = (x, y) => `<path d="M${x - 9} ${y}Q${x} ${y - 18} ${x + 9} ${y}" stroke="#5a4636" stroke-width="2" fill="none"/><path d="M${x - 11} ${y}h22l-3 19h-16z" fill="#a9754c"/><path d="M${x - 11} ${y}h7l2 19h-6z" fill="#c9966b"/><path d="M${x - 10.4} ${y + 5}h20.800" stroke="#6b4c38" stroke-width="2.400"/>`;
  add('elev-same-idea', '320 240', 'いどのつるべは、かたほうのおけをあげると、もうかたほうがさがる。シーソーもおなじかんがえかた', `
    ${bg(240, '#dcebee')}${cloud(168, 58, 0.6)}<path d="M0 142V112Q60 92 130 112T320 104V142Z" fill="#bcd3c0"/>${tree(278, 142, 0.9)}<rect y="138" width="320" height="102" fill="#b59468"/><rect y="138" width="320" height="8" fill="#8fb58a"/>
    <path d="M34 116H126V206H34Z" fill="#9aa29f"/><path d="M34 130h12M114 130h12M34 146h12M114 146h12M34 162h12M114 162h12M34 178h12M114 178h12M34 194h12M114 194h12" stroke="#7b8583" stroke-width="2"/><rect x="46" y="116" width="68" height="84" fill="#46555c"/><rect x="46" y="180" width="68" height="20" fill="#6a98bd"/><path d="M46 181H114" stroke="#a9cbe0" stroke-width="2.500"/><path d="M30 112H46V120H30ZM114 112H130V120H114Z" fill="#c3c9c4"/>
    <path d="M36 44h7v68h-7zM117 44h7v68h-7z" fill="#8a6449"/><path d="M20 46L80 28L140 46V52H20Z" fill="#b0705a"/><path d="M80 28L140 46V52H80Z" fill="#8f5543"/><path d="M80 50V62" stroke="#5a4636" stroke-width="4"/><circle cx="80" cy="66" r="14" fill="#6b4c38"/><circle cx="79" cy="65" r="10.500" fill="#b0835a"/><circle cx="80" cy="66" r="3" fill="#5a4636"/>
    <path d="M66 85V66A14 14 0 0 1 94 66V151" stroke="#e8d9b4" stroke-width="2.800" fill="none"/>${pail(66, 92)}${pail(94, 160)}
    ${arrow(49.5, 80, 0, 24, '#d9753f', 6)}${arrow(76, 172, 180, 26, '#8fc3ea', 6)}
    <path d="M238 112L223 141H253Z" fill="#5d6c75"/><path d="M238 112L223 141H232Z" fill="#8d9ca4"/>
    ${kid(286, 90, 1.25, { flip: -1, rot: -8, top: '#e5b844', long: true, happy: true, legN: [[1, 0], [8, 1], [9, 10]], legF: [[0, 0], [6, 2], [6, 11]], armN: [[0, -12], [5, -7], [10, -3]] })}${kid(192, 118, 1.25, { rot: 8, top: '#6a98bd', happy: true, legN: [[1, 0], [8, 1], [9, 10]], legF: [[0, 0], [6, 2], [6, 11]], armN: [[0, -12], [5, -7], [10, -3]] })}
    <path d="M176 131L300 94" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/><path d="M178 129L299 92.500" stroke="#e08a72" stroke-width="2.400" stroke-linecap="round"/>
    ${arrow(168, 112, 180, 24, '#6a98bd', 6)}${arrow(308, 62, 0, 24, '#d9753f', 6)}
    ${B(80, 20, 'いどの つるべ', '', 15)}${B(236, 24, 'シーソー', '', 15)}${B(160, 228, 'かたほうが あがると、もう かたほうが さがる', '', 13.5)}`);

  // ---------- ロープしきと ゆあつしき ----------
  add('elev-hydraulic', '320 258', 'ロープしきはうえからつりさげる。ゆあつしきはあぶらのちからでしたからおしあげる', `
    ${bg(258, '#f3e0c4')}${town(186, '#e2c9a4', [[0, 60], [18, 40], [150, 70], [176, 96], [204, 60], [320, 80]])}<rect y="184" width="320" height="74" fill="#b59a72"/><rect y="184" width="320" height="6" fill="#8d8065"/>
    <rect x="20" y="42" width="120" height="156" fill="#7fa0b4"/><rect x="128" y="42" width="12" height="142" fill="#66899f"/><rect x="14" y="38" width="132" height="7" fill="#4f7389"/>${shaft(42, 76, 48, 150)}<path d="M25 60h12v16h-12zM25 96h12v16h-12zM25 132h12v16h-12zM123 60h12v16h-12zM123 96h12v16h-12zM123 132h12v16h-12z" fill="#f7e3ad"/>
    ${sheave(80, 64, 13)}<path d="M80 64V112" stroke="#2c3337" stroke-width="4"/><circle cx="80" cy="64" r="4" fill="#48555c"/>${cage(58, 118, 44, 50, person(80, 160, 0.88, { top: '#5f9f7f', bottom: '#5a5f70' }))}
    <rect x="184" y="86" width="118" height="112" fill="#cf9a7c"/><rect x="291" y="86" width="11" height="98" fill="#b67f62"/><path d="M174 88L243 60L312 88Z" fill="#9b5e4a"/>${shaft(206, 74, 94, 104)}<path d="M284 104h12v18h-12zM284 142h12v18h-12zM189 104h12v18h-12zM189 142h12v18h-12z" fill="#f7e3ad"/>
    ${cage(221, 106, 44, 48, person(243, 146, 0.86, { top: '#e5b844', long: true }))}<rect x="236" y="154" width="14" height="60" fill="#aab6bc"/><rect x="236" y="154" width="5" height="60" fill="#dfe6e8"/><path d="M230 180H256V228Q256 231 253 231H233Q230 231 230 228Z" fill="#5d6c75"/><rect x="234" y="184" width="18" height="43" fill="#e5b844"/><rect x="237" y="184" width="12" height="20" fill="#aab6bc"/><rect x="237" y="184" width="4" height="20" fill="#dfe6e8"/>
    ${going(243, 222, 243, 208, WHITE, 4)}${arrow(273, 118, 0, 34, '#f0b27a', 6)}
    ${B(80, 24, 'ロープしき', '', 15)}${B(243, 24, 'ゆあつしき', '', 15)}${tag(288, 214, 'あぶら', 248, 217, 12)}
    ${B(80, 248, 'うえから つる', '', 14.5)}${B(243, 248, 'したから おす', '', 14.5)}`);

  // ---------- ドアと かごの やくそく ----------
  add('elev-door-interlock', '320 236', 'ドアがしまっていないと、かごはうごかない。かごがそのかいにいないと、そとのドアはあかない', `
    ${hall(236, 168, '#dfe6d6', '#b9c4ab', '#c9b18a')}${ent(80, 168, 100, 112, 62, person(80, 163, 1.5, { top: '#6a98bd', bottom: '#5a5f70' }))}${btn(148, 118)}
    <rect x="160" width="160" height="206" fill="#f1dfc6"/><rect x="246" width="74" height="206" fill="#5d6c76"/><path d="M254 0h5v206h-5zM306 0h5v206h-5z" fill="#98a5ac"/><path d="M160 88H246V96H160ZM160 178H246V206H160Z" fill="#b9936a"/><path d="M282 0V38" stroke="#2c3337" stroke-width="3.500"/>${cage(260, 42, 44, 52)}
    <path d="M241 36h6v52h-6zM241 116h6v62h-6z" fill="#8d9ca4"/><path d="M241 36h2.500v52h-2.500zM241 116h2.500v62h-2.500z" fill="#d3dbde"/>${shadow(202, 178, 16, 2.5)}${kid(202, 151, 1.4, { top: '#e09d62', head: -12, long: true })}
    <path d="M235 142v-5a8 8 0 0 1 16 0v5" stroke="#5d5136" stroke-width="3.500" fill="none"/><rect x="231" y="141" width="24" height="19" rx="4" fill="#c4972c"/><rect x="231" y="141" width="20" height="19" rx="4" fill="#edc04a"/><circle cx="243" cy="149" r="2.500" fill="${INK}"/><path d="M243 149v5" stroke="${INK}" stroke-width="2"/>
    <rect x="158.500" width="3" height="206" fill="${WHITE}"/><rect y="206" width="320" height="30" fill="#a98960"/>
    ${B(80, 22, 'ドアが あいて いると', '', 13)}${T(203, 22, 'かごが', 13, '', 'middle', 700)}${T(203, 40, 'いないと', 13, '', 'middle', 700)}
    ${tag(82, 190, 'うごかない', null, null, 14)}${tag(218, 192, 'あかない', null, null, 14)}${ng(26, 190, 11)}${ng(172, 192, 10)}
    ${B(160, 226, 'どちらも「うごかない」が あんぜんな ほう', WHITE, 14)}`);

  // ---------- ロープは 3ぼん いじょう ----------
  add('elev-ropes', '320 226', 'かごは3ぼんいじょうのロープでつりさげている。1ぽんきれても、のこりのロープでささえられる', `
    ${bg(226, '#566570')}<path d="M0 0H12V226H0ZM148 0H172V226H148ZM308 0H320V226H308Z" fill="#a9a08c"/><path d="M148 0h8v226h-8zM0 0h5v226h-5zM308 0h5v226h-5z" fill="#c6bda8"/><path d="M24 0h7v186h-7zM129 0h7v186h-7zM184 0h7v186h-7zM289 0h7v186h-7z" fill="#8d9ca4"/><path d="M31 60H129M31 130H129M191 60H289M191 130H289" stroke="#48555c" stroke-width="4"/>
    ${[66, 80, 94, 226, 254].map(x => `<path d="M${x} 32V92" stroke="#c4a677" stroke-width="5"/><path d="M${x} 32V92" stroke="#e8d3a5" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}<path d="M240 32V48M240 76V92" stroke="#e08a72" stroke-width="5"/><path d="M240 46l-5 8M240 46v9M240 46l5 7M240 78l-5 -6M240 78v-9M240 78l5 -7" stroke="#e08a72" stroke-width="1.800" stroke-linecap="round"/>
    <path d="M54 90H106V99H54ZM214 90H266V99H214Z" fill="#36424a"/>${cage(38, 104, 84, 78, person(63, 172, 1.35, { top: '#6a98bd', bottom: '#5a5f70' }) + person(96, 172, 1.1, { top: '#e5b844', long: true }))}${cage(198, 104, 84, 78, person(223, 172, 1.35, { top: '#6a98bd', bottom: '#5a5f70' }) + person(256, 172, 1.1, { top: '#e5b844', long: true }))}
    <rect y="0" width="320" height="32" fill="#e4d3b2"/><rect y="192" width="320" height="34" fill="#e4d3b2"/><rect x="159" width="2" height="226" fill="${WHITE}"/>
    ${B(80, 22, 'ふだん', '', 14.5)}${B(240, 22, '1ぽん きれても', '', 14.5)}${B(80, 214, '3ぼん いじょう', '', 15)}${B(246, 214, 'のこりで ささえる', '', 15)}${ok(276, 74, 12)}`);

  // ---------- オーチスの しかけ ----------
  {
    const rack = (x, d) => `<rect x="${x - 6}" y="34" width="12" height="164" fill="#8a6449"/><rect x="${x - 6}" y="34" width="4" height="164" fill="#a97f5f"/><path d="M${x + 6 * d} 40${[...Array(15)].map((_, i) => `V${40 + i * 10}l${9 * d} 0l${-9 * d} 10`).join('')}Z" fill="#48555c"/>`;
    const box = (x, y) => `<path d="M${x - 42} ${y}h84v7h-84z" fill="#a97b55"/><path d="M${x - 38} ${y + 7}h7v52h-7zM${x + 31} ${y + 7}h7v52h-7z" fill="#a97b55"/><path d="M${x - 44} ${y + 59}h88v9h-88z" fill="#8a6449"/><path d="M${x - 44} ${y + 59}h88v3h-88z" fill="#c9966b"/><path d="M${x - 26} ${y + 33}h24v26h-24z" fill="#cda06f"/><path d="M${x - 26} ${y + 33}l24 26M${x - 2} ${y + 33}l-24 26" stroke="#a97b55" stroke-width="2.500"/><path d="M${x + 3} ${y + 30}q-4 15 0 29h20q4 -14 0 -29z" fill="#b0705a"/><path d="M${x + 1.500} ${y + 38}h23M${x + 1.500} ${y + 51}h23" stroke="#5d6c75" stroke-width="2.500"/>`;
    add('otis-safety-catch', '320 236', 'ロープでひっぱられているあいだはばねがとじている。ロープがきれるとばねがひらいて、りょうがわのギザギザのぼうにひっかかり、とまる', `
      ${bg(236, '#ecd9b6')}<path d="M0 34H320V200H0Z" fill="#cfa983"/><path d="M0 62H320M0 90H320M0 118H320M0 146H320M0 174H320" stroke="#c0977000"/><path d="${[0, 1, 2, 3, 4, 5].map(i => `M0 ${34 + i * 28}H320M${i % 2 ? 20 : 50} ${34 + i * 28}v28M${i % 2 ? 100 : 70} ${34 + i * 28}v28M${i % 2 ? 220 : 250} ${34 + i * 28}v28M${i % 2 ? 290 : 270} ${34 + i * 28}v28`).join('')}" stroke="#bd9370" stroke-width="1.600"/><rect y="198" width="320" height="38" fill="#ecd9b6"/>
      ${rack(14, 1)}${rack(142, -1)}${rack(178, 1)}${rack(306, -1)}<rect x="158.500" y="0" width="3" height="200" fill="${WHITE}"/>
      ${box(78, 112)}${box(242, 112)}
      <path d="M78 34V84" stroke="#f1e2bd" stroke-width="4.500"/><path d="M78 34V84" stroke="#9c8050" stroke-width="4.500" stroke-dasharray="1.500 4"/><path d="M36 104Q48 82 78 82T120 104" stroke="#4f7fa8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M78 86V112M242 100V112" stroke="#48555c" stroke-width="5"/>
      <path d="M242 34V56" stroke="#f1e2bd" stroke-width="4.500"/><path d="M242 54l-5 8M242 54v10M242 54l5 8" stroke="#f1e2bd" stroke-width="2" stroke-linecap="round"/><path d="M242 98Q246 86 236 84Q230 82 234 76" stroke="#f1e2bd" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M189 103Q216 98 242 98T295 103" stroke="#d0533f" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M198 82l-7 10M286 82l7 10M204 78l-1 -8M280 78l1 -8" stroke="#f2cf6b" stroke-width="3.500" stroke-linecap="round"/>${arrow(108, 42, 0, 26, '#fbeecb', 7)}
      ${B(78, 22, 'ふだん', '', 14.5)}${B(242, 22, 'ロープが きれると', '', 14.5)}${tag(78, 190, 'のぼる', null, null, 13)}${tag(242, 190, 'とまる！', null, null, 13)}${tag(52, 58, 'ばね', 62, 84, 12)}
      ${B(160, 222, 'りょうがわの ギザギザに ひっかかる', '', 14.5)}`);
  }

  // ---------- そとの ひとと はなす ----------
  add('elev-intercom', '320 224', 'エレベーターにとじこめられたら、ベルのボタンをおすと、そとのひととはなせる', `
    ${bg(224, '#d9995f')}<path d="M10 10H156V184H10Z" fill="#f7e6bd"/><path d="M10 10H26V170L10 184Z" fill="#e6cd98"/><path d="M10 184L26 170H156V184Z" fill="#b0835a"/><path d="M26 118H112" stroke="#c4a677" stroke-width="4"/><path d="M50 10H120L112 16H58Z" fill="${WHITE}"/>
    ${panel(132, 78, 1.15)}${shadow(76, 178, 20, 3)}${kid(76, 143, 1.75, { top: '#6a98bd', bottom: '#5a5f70', armN: [[0, -13], [13, -15], [27, -18]] })}
    <rect x="160" width="160" height="224" fill="#cfdde2"/><rect x="184" y="52" width="60" height="40" rx="3" fill="#e9f2f3"/><path d="M192 82l8 -20h12l-6 20zM222 58h14v28h-14z" fill="#b5c8cf"/><rect x="160" y="150" width="160" height="74" fill="#a98960"/>
    <g>${person(268, 178, 2, { top: '#5f9f7f', legs: false, arm: ' ' })}<path d="M250 113A19 19 0 0 1 286 113" stroke="#36424a" stroke-width="4" fill="none"/><rect x="246" y="110" width="8" height="14" rx="4" fill="#36424a"/><path d="M250 122Q252 131 261 130" stroke="#36424a" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
    <rect x="160" y="152" width="160" height="10" fill="#c9a676"/><rect x="188" y="116" width="42" height="30" rx="3" fill="#36424a"/><rect x="191" y="119" width="36" height="24" fill="#8fc3d6"/><path d="M205 146h8v6h-8z" fill="#36424a"/><path d="M236 150q8 -8 16 0z" fill="#5d6c75"/>
    ${wave(168, 104, 1, '#8f78c0', 1)}<rect x="158.500" width="3" height="224" fill="${WHITE}"/>
    ${tag(82, 60, 'ベル', 133, 104, 13)}${say(242, 30, 146, 28, 262, 90, ['だいじょうぶですか'], 13.5)}${B(240, 185, 'そとの ひと', WHITE, 14)}${T(83, 209, 'ボタンで そとと はなせる', 12.500, '', 'middle', 700)}`);

  // ---------- ゆかの ひろさ ----------
  add('elev-floor-area-load', '320 220', 'かごのゆかのひろさから、のせてよいおもさをけいさんする', `
    ${bg(220, '#cfdcd9')}<rect y="150" width="320" height="70" fill="#a9bab5"/><ellipse cx="96" cy="176" rx="88" ry="14" fill="#2a2924" opacity=".12"/>
    <path d="M50 40H160V126H50Z" fill="#fbeecb"/><path d="M50 40L16 62V170L50 126Z" fill="#e6cd98"/><path d="M50 40H160L166 34H46L10 60L16 62Z" fill="#c47f45"/><path d="M52 92H158M48 94L18 124" stroke="#b9945f" stroke-width="4"/>
    <path d="M50 126H160L132 170H16Z" fill="#e5b844"/><path d="M41.500 137H153M33 148H146M24.500 159H139M77.500 126L45 170M105 126L74 170M132.500 126L103 170" stroke="#f8e3a0" stroke-width="2"/><path d="M16 170H132V178H16Z" fill="#b0713f"/><path d="M160 126L132 170V178L160 134Z" fill="#8f5a33"/>
    ${going(174, 134, 206, 134, '#d9753f', 8)}
    <rect x="214" y="146" width="92" height="12" rx="3" fill="#8d9ca4"/><rect x="214" y="146" width="92" height="4" rx="2" fill="#c3cdd1"/><path d="M222 158h76v16h-76z" fill="#5d6c75"/><path d="M240 166h40" stroke="#c3cdd1" stroke-width="4" stroke-dasharray="2 4"/><path d="M236 96H284L296 146H224Z" fill="#48555c"/><path d="M236 96H252L244 146H224Z" fill="#6f7e88"/><path d="M249 96V90a11 11 0 0 1 22 0V96" stroke="#48555c" stroke-width="6" fill="none"/>${B(262, 129, 'キロ', WHITE, 17)}
    ${tag(100, 20, 'かごの ゆかの ひろさ', 100, 148, 13)}${tag(248, 58, 'のせて よい おもさ', null, null, 13)}${B(160, 204, 'ゆかの ひろさから けいさんする', '', 14)}`);

  // ---------- ひとり 65キロ ----------
  add('elev-capacity-65', '320 250', 'のせてよいおもさを、ひとり65キロでわったにんずうがていいん。かごのなかにひょうじがある', `
    ${bg(250, '#f3deb1')}<path d="M0 0H12V250H0ZM308 0H320V250H308Z" fill="#dcbf87"/><rect x="12" y="128" width="296" height="6" fill="#c4a677"/><rect x="12" y="126" width="296" height="3" fill="#fbeecb"/><path d="M0 250L12 208H308L320 250Z" fill="#b0835a"/>
    ${plate(20, 28, 134, 60, ['じょうよう', '11にんのり 750キロ'], 13)}${T(87, 108, 'かごの なかの ひょうじ', 12.5)}
    ${B(232, 42, '750 ÷ 65 ＝ 11.5…', '', 16)}${arrow(232, 78, 180, 20, '#d9753f', 8)}${B(232, 106, '11にん', '#a84c39', 23)}
    ${[3, 4, 5, 0, 1].map((k, i) => `<use href="#elev-capacity-65-${k}" x="${25 + (i - k) * 50}" y="-26"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<g id="elev-capacity-65-${i}">${person(35 + i * 50, 238, 1.42, { top: ['#6a98bd', '#c9634e', '#e09d62', '#5f9f7f', '#a893d3', '#e5b844'][i], long: i % 3 === 1, hair: i === 2 ? '#a5a096' : '#5a4334' })}</g>`).join('')}`);

  // ---------- ひょうじの ばしょ ----------
  add('elev-capacity-sign', '320 232', 'かごのなかのみやすいところに、ようと、つめるおもさ、ていいんのひょうじがある', `
    ${bg(232, '#e9d3a2')}<path d="M0 0H320L292 14H28Z" fill="#fdf6df"/><path d="M28 14H292V190H28Z" fill="#f7e6bd"/><path d="M0 232L28 190H292L320 232Z" fill="#a87c55"/><rect x="28" y="14" width="112" height="176" fill="#74848c"/><rect x="28" y="22" width="104" height="168" fill="#bcc7cc"/><path d="M28 22h14v168h-14zM82 22h16v168h-16z" fill="#d3dbde"/><path d="M80 22v168" stroke="#74848c" stroke-width="2.400"/><path d="M60 10H260" stroke="${WHITE}" stroke-width="4"/>
    ${plate(152, 28, 124, 74, ['じょうよう', '○にんのり', '○キロ'], 14)}${panel(270, 148, 0.95)}
    ${shadow(82, 212, 22, 3)}${kid(82, 175, 1.85, { top: '#c9634e', bottom: '#4f6f8c', head: -22, long: true, armN: [[0, -13], [9, -17], [16, -25]] })}
    ${tag(187, 130, 'みやすい ところに', null, null, 13)}${tag(187, 154, 'かならず ある', null, null, 13)}`);

  // ---------- 2まいの ドア（よこから） ----------
  add('elev-two-doors-sill', '320 236', 'かごのドアとのりばのドアの2まいがいっしょにうごく。あしもとのしきいには、ドアをあんないするみぞがある', `
    ${bg(236, '#46545d')}<path d="M0 30H124V160H0Z" fill="#f7e6bd"/><path d="M0 20H132V32H0Z" fill="#c47f45"/><path d="M0 112H110" stroke="#c4a677" stroke-width="4"/><path d="M0 160H112V172H0Z" fill="#b0835a"/><path d="M0 172H128V182H0Z" fill="#c47f45"/><path d="M186 0H320V160H186Z" fill="#dfe6d6"/><path d="M186 0H204V38H186Z" fill="#a9a08c"/><path d="M202 160H320V236H202Z" fill="#7d7564"/><path d="M202 160H320V168H202Z" fill="#c9b18a"/><path d="M204 151H320V160H204Z" fill="#b9c4ab"/>
    <path d="M112 160H148V176H112ZM166 160H202V176H166Z" fill="#c3cdd1"/><path d="M112 171H148V176H112ZM166 171H202V176H166Z" fill="#8d9ca4"/><path d="M130 159H138V171H130ZM176 159H184V171H176Z" fill="#23282c"/><path d="M132 154h4v14h-4zM178 154h4v14h-4z" fill="#e09d62"/>
    <path d="M127 34H141V157H127Z" fill="#b0713f"/><path d="M127 34H132V157H127Z" fill="#e7b482"/><path d="M173 34H187V157H173Z" fill="#93a1a8"/><path d="M173 34H178V157H173Z" fill="#d3dbde"/><path d="M122 28H146V36H122ZM168 28H204V36H168Z" fill="#36424a"/>
    ${shadow(60, 160, 18, 2.5)}${kid(60, 134, 1.35, { top: '#e5b844', bottom: '#5a5f70' })}${shadow(256, 160, 18, 2.5)}${kid(256, 133, 1.4, { flip: -1, top: '#c9634e', long: true })}
    ${B(56, 50, 'かご', '', 15)}${B(266, 34, 'のりば', '', 15)}${tag(56, 71, 'かごの ドア', 134, 71, 12.5)}${tag(258, 70, 'のりばの ドア', 180, 70, 12.5)}${tag(157, 16, '2まい いっしょに うごく', null, null, 12.5)}
    ${tag(48, 197, 'しきい', 118, 167, 12.5)}${tag(157, 197, 'みぞ', 180, 168, 12.5)}${B(160, 226, 'しきいの みぞで ドアが まっすぐ', WHITE, 14)}`);

  // ---------- みぞと でっぱり ----------
  add('elev-sill-groove', '320 230', 'しきいのみぞに、ドアのしたのでっぱりがはいって、ドアがまっすぐうごく', `
    ${bg(230, '#e3d3ba')}<path d="M0 154L128 90H320V154Z" fill="#c9ab7e"/><path d="M0 154L128 90M250 154L320 119" stroke="#b39366" stroke-width="2"/>
    <path d="M46 154L174 90H342L214 154Z" fill="#cfd8db"/><path d="M58 154L186 90M202 154L330 90" stroke="#aab6bc" stroke-width="2.600"/><path d="M112 154L240 90H268L148 154Z" fill="#2f383d"/>
    <path d="M154 20L268 -37V77L154 134Z" fill="#8a99a1"/><path d="M106 20L220 -37H268L154 20Z" fill="#e3e9eb"/><path d="M106 20H154V134H106Z" fill="#bcc7cc"/><path d="M106 20H118V134H106Z" fill="#d3dbde"/>
    <path d="M121 134H139V176H121Z" fill="#d9753f"/><path d="M121 134H127V176H121Z" fill="#f0a878"/>
    <path d="M0 154H46V230H0ZM214 154H320V230H214Z" fill="#a98960"/><path d="M46 154H112V190H148V154H214V206H46Z" fill="#a3b0b6"/><path d="M46 154H112V160H46ZM148 154H214V160H148Z" fill="#dfe6e8"/><path d="M46 206H214V230H46Z" fill="#8a6c48"/><path d="M112 154H121V176H139V154H148V190H112Z" fill="#23282c"/>
    ${going(262, 100, 204, 129, '#d9753f', 7)}${going(236, 113, 288, 87, '#d9753f', 7)}
    ${tag(52, 48, 'ドア', 128, 60, 13)}${tag(50, 116, 'でっぱり', 130, 146, 13)}${tag(262, 178, 'しきい', 190, 178, 13)}${tag(262, 208, 'みぞ', 144, 184, 13)}${tag(236, 146, 'まっすぐ うごく', null, null, 13)}`);

  // ---------- わって みよう ----------
  add('elev-look-divide', '320 226', 'みてみよう。ひょうじのキロをにんずうでわって、65にちかくなるかたしかめる', `
    ${bg(226, '#d5e3dc')}<path d="M0 0H18V190H0ZM302 0H320V190H302Z" fill="#b5c9bf"/><path d="M0 128H320" stroke="#9db5aa" stroke-width="5"/><path d="M0 226V200L18 186H302L320 200V226Z" fill="#9b7b5a"/>
    ${plate(28, 26, 116, 62, ['○にんのり', '○キロ'], 16)}
    ${shadow(84, 210, 24, 3.500)}${kid(84, 172, 1.95, { top: '#e09d62', bottom: '#4f6f8c', head: -14, armN: [[0, -13], [7, -9], [13, -10]], armF: [[0, -13], [9, -8], [14, -6]] })}<path d="M106 146l20 -7l6 20l-20 7z" fill="${WHITE}"/><path d="M111 150l12 -4M113 156l12 -4" stroke="#8d9ca4" stroke-width="1.800"/><path d="M107 154l10 -14" stroke="#d9a03c" stroke-width="3" stroke-linecap="round"/>
    <circle cx="138" cy="126" r="4" fill="${WHITE}"/><circle cx="150" cy="117" r="6.500" fill="${WHITE}"/><rect x="160" y="26" width="146" height="98" rx="24" fill="${WHITE}"/>
    ${B(233, 56, 'キロ ÷ にんずう', '', 15)}${B(233, 82, '65に', '#a84c39', 19)}${B(233, 107, 'ちかい？', '#a84c39', 19)}${tag(224, 164, 'よそうしてから けいさん', null, null, 13)}`);

  // ---------- ひょうじと しきいを みる ----------
  add('elev-look-sign-sill', '320 236', 'みてみよう。かごのなかのていいんのひょうじと、あしもとのしきいのみぞ', `
    ${bg(236, '#f3deb1')}<rect y="126" width="150" height="5" fill="#c4a677"/><rect y="188" width="150" height="48" fill="#b0835a"/>${plate(18, 36, 114, 58, ['○にんのり', '○キロ'], 15)}${shadow(74, 206, 18, 3)}${back(74, 206, 1.7, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#6b4a38' })}
    <rect x="150" width="170" height="236" fill="#b0835a"/><path d="M150 26H320M150 52H320M206 0V26M262 26V52M190 52V70" stroke="#99704a" stroke-width="2"/><path d="M150 70H320V96H150ZM150 108H320V134H150Z" fill="#c3cdd1"/><path d="M150 70H320V73H150ZM150 108H320V111H150Z" fill="#eef2f3"/><path d="M150 96H320V108H150Z" fill="#1f2629"/><path d="M150 80H320V86H150ZM150 118H320V124H150Z" fill="#48555c"/><rect x="150" y="134" width="170" height="102" fill="#cdbfa3"/><path d="M150 186H320M234 134V186" stroke="#b8a98b" stroke-width="2"/>
    <g>${[[214, -4], [252, 4]].map(([x, r]) => `<g transform="translate(${x} 170) rotate(${r})"><ellipse cx="2" cy="3" rx="14" ry="25" fill="#2a2924" opacity=".18"/><path d="M-12 -8Q-12 -25 0 -25T12 -8L10 12Q9 24 0 24T-10 12Z" fill="#c9634e"/><path d="M-12 -8Q-12 -25 0 -25T12 -8Q0 -14 -12 -8Z" fill="${WHITE}"/><path d="M-6 -7L6 -3M-6 -1L6 3" stroke="${WHITE}" stroke-width="2.200"/><ellipse cy="13" rx="8" ry="8" fill="#4f6f8c"/></g>`).join('')}</g>
    <rect x="148.500" width="3" height="236" fill="${WHITE}"/>${tag(75, 114, 'キロ ÷ にんずう ＝ ？', null, null, 12)}${tag(258, 20, 'あしもとの いた', 296, 76, 12.5)}${tag(208, 46, 'みぞは いくつ？', 182, 83, 12.5)}
    ${tag(235, 218, 'みる だけ', null, null, 15)}`);

  // ---------- ぜんぶ しまってから ----------
  add('door-must-close', '320 220', 'かごのとびらとのりばのとびらが、ぜんぶしまってから、かごがうごきだす', `
    ${hall(220, 172, '#cddbe2', '#9fb4bf', '#8f9aa0')}<path d="M0 220L20 172M110 220L112 172M210 220L208 172M320 220L300 172" stroke="#7d898f" stroke-width="2"/>
    ${ent(82, 172, 112, 112, 58, '', { mid: 11 })}${ent(238, 172, 112, 112, 0, '')}${arrow(309, 82, 0, 60, '#2f8f6b', 7)}${ng(82, 32, 14)}${ok(238, 32, 14)}
    ${tag(82, 78, 'のりばの とびら', 38, 112, 12)}${tag(94, 142, 'かごの とびら', 58, 118, 12)}
    ${B(80, 203, 'あいて いると うごかない', WHITE, 12.8)}${B(240, 203, 'しまったら しゅっぱつ', WHITE, 13.5)}`);

  // ---------- はんたいに うごく ----------
  add('door-reverse', '320 222', 'しまるとちゅうでひとがいると、ドアははんたいむきにうごいて、またひらく', `
    ${hall(222, 170, '#f1dcc4', '#d3b28c', '#b58f68')}
    ${ent(78, 170, 112, 122, 42)}${ent(242, 170, 112, 122, 88)}${going(24, 80, 52, 80, '#d9753f', 6)}${going(132, 80, 104, 80, '#d9753f', 6)}${going(230, 80, 202, 80, '#2f8f6b', 6)}${going(254, 80, 282, 80, '#2f8f6b', 6)}
    ${shadow(78, 180, 16, 3)}${back(78, 180, 1.5, { top: '#e09d62', bottom: '#4f6f8c', long: true })}${shadow(242, 180, 16, 3)}${back(242, 180, 1.5, { top: '#e09d62', bottom: '#4f6f8c', long: true })}
    <path d="M152 100l14 12l-14 12z" fill="#a84c39"/>
    ${B(78, 26, 'しまる とちゅうで…', '', 14)}${B(80, 210, 'ひとが いると', WHITE, 14)}${B(236, 210, 'はんたいに うごいて ひらく', WHITE, 12.2)}`);

  // ---------- セーフティシュー（うえから） ----------
  {
    const row = (y, e, gap, x = 0) => `<rect y="${y - 34}" width="320" height="28" fill="#e9cf9a"/><path d="M0 ${y - 20}H320M60 ${y - 34}v14M180 ${y - 34}v14M120 ${y - 20}v14M250 ${y - 20}v14" stroke="#d3b47a" stroke-width="1.500"/><rect y="${y - 6}" width="320" height="28" fill="#8d9ca4"/><path d="M0 ${y + 8}H320" stroke="#5d6c75" stroke-width="3"/><path d="M0 ${y - 3}H${e}V${y + 19}H0Z" fill="#93a1a8"/><path d="M0 ${y - 3}H${e}V${y + 4}H0Z" fill="#dfe6e8"/><path d="M${e} ${y + 8}h${gap}" stroke="#48555c" stroke-width="5"/><rect x="${e + gap}" y="${y - 7}" width="10" height="30" rx="4" fill="#c4972c"/><rect x="${e + gap}" y="${y - 7}" width="7" height="30" rx="3.500" fill="#edc04a"/>${x}`;
    add('door-safety-shoe', '320 250', 'ドアのさきについたほそながいいた（セーフティシュー）が、ひとにあたっておしこまれると、ドアがひらきなおす', `
      ${bg(250, '#cbd8c8')}${row(66, 150, 14, '')}${row(160, 196, 2, topP(236, 170, 1.7, '#e09d62'))}
      ${going(172, 98, 222, 98, '#d9753f', 7)}${going(166, 200, 112, 200, '#2f8f6b', 7)}
      ${tag(160, 18, 'うえから みた ところ', null, null, 13)}${tag(52, 74, 'ドア', null, null, 13)}${tag(256, 48, 'シュー', 170, 74, 14)}${tag(76, 144, 'あたると おしこまれる', 202, 164, 12.5)}${tag(56, 200, 'ドアが ひらく', null, null, 12.5)}
      ${B(160, 237, 'さわって はじめて きづく', '', 15)}`);
  }

  // ---------- はこを はさまない ----------
  add('door-shoe-box', '320 216', 'ダンボールをシューにはさむと、シューがおされたままになり、ドアがしまらない', `
    ${hall(216, 170, '#e2dbea', '#bfb3cc', '#8b7c9a')}${ent(136, 170, 130, 132, 48, '', { shoe: '#edc04a' })}
    <path d="M112 118H160V170H112Z" fill="#c9966b"/><path d="M112 118H160V124H112Z" fill="#dcb088"/><path d="M131 118h10v52h-10z" fill="#ecd3a8"/><path d="M145 156v-9m-3 3l3 -3l3 3" stroke="#8a6449" stroke-width="2" fill="none"/>
    ${going(68, 88, 100, 88, '#d9753f', 5)}${going(204, 88, 172, 88, '#d9753f', 5)}${shadow(256, 186, 36, 4)}${person(236, 186, 1.85, { top: '#4f7fa8', bottom: '#5a5f70', hair: '#4f7fa8' })}<rect x="260" y="146" width="44" height="38" fill="#c9966b"/><rect x="260" y="146" width="44" height="6" fill="#dcb088"/><path d="M278 146h8v38h-8z" fill="#ecd3a8"/>
    ${tag(38, 62, 'シュー', 114, 72, 13)}${tag(136, 146, 'はこ', null, null, 13)}${ng(222, 40, 13)}${tag(276, 40, 'しまらない', null, null, 13)}${B(160, 204, 'シューに はさまない', WHITE, 15)}`);

  // ---------- 194ほんの ひかり ----------
  add('door-multibeam', '320 246', 'ドアのりょうはしのあいだに、あかいせんのようにたくさんのせきがいせんをはる。おおいものでは194ほん', `
    ${hall(246, 206, '#c6d5dc', '#93a9b5', '#7d8d96')}${ent(106, 206, 168, 178, 116)}
    <path d="M44 28h6v178h-6zM162 28h6v178h-6z" fill="#23282c"/><path d="M${[...Array(28)].map((_, i) => `50 ${34 + i * 6.2}H162`).join('M').replace(/(\.\d)\d+/g, '$1')}" stroke="#e0564a" stroke-width="1.500" opacity=".85"/><path d="M${[...Array(28)].map((_, i) => `47 ${34 + i * 6.2}h0M165 ${34 + i * 6.2}h0`).join('M').replace(/(\.\d)\d+/g, '$1')}" stroke="#ff9c8a" stroke-width="3" stroke-linecap="round"/>
    ${btn(216, 140)}${plant(296, 206)}${tag(260, 48, 'せきがいせん', 150, 70.7, 13)}${B(260, 92, 'さいだい', '', 15)}${B(260, 116, '194ほん', '#a3392b', 22)}${T(160, 233, '（みつびし でんきの ひょうじゅんけい）', 13, WHITE, 'middle', 700)}`);

  // ---------- ひかりを さえぎる ----------
  add('door-beam-blocked', '320 224', 'ひかりのうち1ぽんでもさえぎられると、ひとがいるとわかって、ドアをひらきなおす', `
    ${bg(224, '#fbeecb')}<path d="M0 88H320" stroke="#c4a677" stroke-width="6"/><rect y="178" width="320" height="46" fill="#b0835a"/><path d="M0 0H62V190H0ZM222 0H320V190H222Z" fill="${STEEL[0]}"/><path d="M0 0H22V190H0ZM240 0H272V190H240Z" fill="${STEEL[1]}"/><path d="M62 0h9v190h-9zM213 0h9v190h-9z" fill="#23282c"/><rect y="190" width="320" height="34" fill="#8d9ca4"/><path d="M0 193H320" stroke="#c3cdd1" stroke-width="4"/>
    <path d="${[...Array(15)].map((_, i) => { const y = 12 + i * 12, k = y > 54; return k ? `M71 ${y}H${y < 100 ? 114 : 118}` : `M71 ${y}H213`; }).join('')}" stroke="#e0564a" stroke-width="2"/><path d="${[...Array(15)].map((_, i) => `M66.500 ${12 + i * 12}h0M217.500 ${12 + i * 12}h0`).join('')}" stroke="#ff9c8a" stroke-width="4" stroke-linecap="round"/>
    ${shadow(142, 190, 30, 4)}${person(142, 190, 3.25, { top: '#e09d62', bottom: '#4f6f8c' })}<path d="M102 66l-9 -7M100 78l-11 0M182 66l9 -7M184 78l11 0" stroke="#e5a92c" stroke-width="4.500" stroke-linecap="round"/>
    ${going(52, 130, 14, 130, '#2f8f6b', 8)}${going(232, 130, 270, 130, '#2f8f6b', 8)}
    ${tag(270, 40, 'さえぎった！', null, null, 12.5)}${tag(278, 104, 'ひらく', null, null, 14)}${tag(33, 104, 'ひらく', null, null, 14)}${B(160, 214, 'ぶつかる まえに きづく', '', 15)}`);

  // ---------- のりばまで みる ----------
  add('door-3d-sensor', '320 224', 'よこからみたところ。3Dのセンサーは、ななめまえにひかりをだして、のりばにたっているひとまでみつける', `
    ${bg(224, '#e6e0d0')}<rect x="122" width="30" height="224" fill="#5d6c76"/><path d="M0 40H118V176H0Z" fill="#f7e6bd"/><path d="M0 28H126V42H0ZM0 176H124V190H0Z" fill="#c47f45"/><path d="M0 122H108" stroke="#c4a677" stroke-width="4"/><path d="M148 0H164V44H148Z" fill="#a9a08c"/><path d="M148 176H320V224H148Z" fill="#a9967a"/><path d="M148 176H320V183H148Z" fill="#c9b18a"/><path d="M164 167H320V176H164Z" fill="#c9bfa6"/>
    <path d="M126 50L190 176H286Z" fill="#e0776a" opacity=".32"/><path d="M126 50L190 176M126 50L286 176M126 50L222 176M126 50L254 176" stroke="#d0533f" stroke-width="1.600" stroke-dasharray="6 5"/><path d="M116 42h12v14h-12z" fill="#23282c"/><circle cx="126" cy="51" r="5" fill="#d0533f"/><circle cx="125" cy="50" r="2" fill="#ffc1b4"/>
    ${shadow(230, 176, 20, 3)}${kid(230, 142, 1.75, { flip: -1, top: '#5f9f7f', bottom: '#5a5f70' })}${going(204, 101, 154, 66, '#8f78c0', 5)}
    ${tag(74, 15, 'よこから みた ところ', null, null, 12.5)}${B(54, 90, 'かご', '', 16)}${tag(54, 64, 'センサー', 122, 51, 12.5)}${B(234, 204, 'のりば', '', 15)}${tag(238, 20, 'はねかえりで', null, null, 12.5)}${tag(238, 44, 'のりばの ひとに きづく', null, null, 12.5)}`);

  // ---------- とぶくろ（うえから） ----------
  add('door-pocket', '320 230', 'ドアがひらくとき、ドアはよこのかべのすきま（とぶくろ）にはいっていく。てがちかいと、ひきこまれることがある', `
    ${bg(230, '#d4c3a2')}<path d="M0 0H320V66H0Z" fill="#edd7a5"/><path d="M0 33H320M80 33V66M200 0V33M260 33V66" stroke="#d9bd83" stroke-width="2"/><path d="M0 180H320M110 124V180M230 124V180M60 180V230M170 180V230M280 180V230" stroke="#c2ae89" stroke-width="2"/>
    <path d="M150 66H320V124H150Z" fill="#8d9ca4"/><path d="M150 95H320" stroke="#5d6c75" stroke-width="4"/><path d="M0 62H150V80H0ZM0 110H150V128H0Z" fill="#7a8890"/><path d="M0 62H150V68H0ZM0 110H150V115H0Z" fill="#a3b0b6"/><path d="M0 80H150V110H0Z" fill="#2f383d"/>
    <path d="M72 84H248V106H72Z" fill="#aab6bc"/><path d="M72 84H248V91H72Z" fill="#e3e9eb"/><path d="M244 84h5v22h-5z" fill="#74848c"/>${going(228, 76, 170, 76, '#d9753f', 7)}
    ${topP(214, 168, 1.6, '#c9634e', '<path d="M194 164Q172 156 164 122" stroke="#c9634e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M165 126L162 110" stroke="#f3cfae" stroke-width="10" stroke-linecap="round"/><path d="M158 112L156 107M162 110V105M167 111L168 106" stroke="#f3cfae" stroke-width="3.600" stroke-linecap="round"/>')}
    ${tag(160, 18, 'うえから みた ところ', null, null, 12.5)}${tag(276, 54, 'ひらく', null, null, 13)}${tag(70, 152, 'とぶくろ', 44, 97, 13)}${T(70, 176, '（かべの すきま）', 12.5)}${ng(262, 138, 14)}${B(160, 218, 'ドアに てを つかない', '', 15)}`);

  // ---------- とぶくろの みはり ----------
  add('door-pocket-sensor', '320 236', 'でいりぐちのはしらのしたからうえへひかりをだし、とぶくろにちかづくてでひかりがさえぎられるときづく', `
    ${hall(236, 196, '#dcebdf', '#a9c4b0', '#9c8a6c')}<path d="M126 16H320V196H126Z" fill="#74848c"/><path d="M126 16H320V24H126Z" fill="#9aa8af"/><path d="M126 16H150V196H126Z" fill="#8d9ca4"/><path d="M126 16H134V196H126Z" fill="#b3bfc4"/><rect x="150" y="26" width="170" height="170" fill="#fbeecb"/><path d="M262 110H320" stroke="#c4a677" stroke-width="5"/><path d="M262 196V182H320V196Z" fill="#b0835a"/><rect x="150" y="26" width="112" height="170" fill="${STEEL[0]}"/><rect x="180" y="26" width="34" height="170" fill="${STEEL[1]}"/><rect x="258" y="26" width="4" height="170" fill="${STEEL[2]}"/><rect x="126" y="196" width="194" height="7" fill="#c3cdd1"/>
    <path d="M142 184V44" stroke="#e0564a" stroke-width="3" stroke-dasharray="7 4"/><path d="M134 180h16v15h-16zM134 27h16v15h-16z" fill="#23282c"/><circle cx="142" cy="183" r="3.500" fill="#ff9c8a"/><circle cx="142" cy="40" r="3.500" fill="#8fc3ea"/>
    ${shadow(84, 208, 22, 3.500)}${kid(84, 170, 1.95, { top: '#e5b844', bottom: '#4f6f8c', armN: [[0, -13], [14, -17], [29, -21]] })}<path d="M130 118l-8 -7M154 118l8 -7M156 130h10" stroke="#e5a92c" stroke-width="4" stroke-linecap="round"/>${going(244, 160, 192, 160, '#d9753f', 7)}
    ${tag(64, 36, 'うける', 139, 36, 13)}${tag(206, 222, 'ひかりを だす', 144, 190, 13)}${tag(226, 72, 'てが ちかづくと', null, null, 13)}${tag(226, 97, 'きづく', null, null, 14)}`);

  // ---------- はなれて まつ ----------
  add('door-stand-back', '320 230', 'のりばでは、ドアからはなれてまつ。ドアのまえはあけておく', `
    ${hall(230, 140, '#f0dfcf', '#cfae93', '#c7a987')}<path d="M0 176H320M0 208H320" stroke="#b69673" stroke-width="2"/><rect x="20" y="46" width="46" height="38" fill="#b0835a"/><rect x="24" y="50" width="38" height="30" fill="#cfe3ea"/><path d="M24 80l12 -16l9 9l7 -6l10 13z" fill="#7fae8f"/>
    ${ent(160, 140, 104, 110, 0)}${btn(230, 96)}<path d="M108 148H212L236 192H84Z" fill="#f0c95e"/><path d="M108 148H212L215 153H105Z" fill="#f8e3a0"/><path d="M118 160l-10 22M144 160l-4 22M176 160l4 22M202 160l10 22" stroke="#dba93a" stroke-width="3" stroke-linecap="round"/>
    ${plant(300, 140)}${shadow(50, 200, 18, 3)}${back(50, 200, 1.45, { top: '#e09d62', bottom: '#5a5f70' })}${shadow(272, 204, 22, 3)}${back(272, 204, 1.95, { top: '#6a98bd', bottom: '#5a5f70', long: true })}${ok(50, 118, 13)}
    ${tag(160, 171, 'あけて おく', null, null, 13)}${B(160, 218, 'ドアから はなれて のろう', '', 15)}`);

  // ---------- うんてんする ひと ----------
  {
    const X = [0, 1, 2, 3, 4, 5, 6], gx = 196, st = 13;
    add('door-attendant', '320 238', 'むかしは、かごにのったうんてんするひとが、ドアやこうしどをてであけしめして、かごをうごかしていた', `
      ${bg(238, '#7b4f38')}<path d="M0 0H320L300 16H16Z" fill="#c99b6a"/><rect x="16" y="16" width="150" height="176" fill="#9a6647"/><path d="M26 28H84V100H26ZM96 28H154V100H96ZM26 114H84V182H26ZM96 114H154V182H96Z" fill="#87563b"/><path d="M26 28H84V31H26ZM96 28H154V31H96ZM26 114H84V117H26ZM96 114H154V117H96Z" fill="#b98560"/><path d="M0 238L16 192H320V238Z" fill="#8f3f3a"/><path d="M8 212H320" stroke="#a8544c" stroke-width="3"/><circle cx="120" cy="12" r="15" fill="#f8e3a0" opacity=".3"/><circle cx="120" cy="12" r="8" fill="#fbeeb4"/>
      <rect x="172" y="10" width="140" height="182" fill="#ead9b5"/><path d="M172 176H312V192H172Z" fill="#b39a78"/><path d="M284 192V96H304V192Z" fill="#c9ab7e"/><path d="M166 10h8v182h-8zM306 10h14v182h-14z" fill="#5d3a29"/><path d="M172 10H308V18H172ZM172 188H308V193H172Z" fill="#c4972c"/>
      <path d="${X.map(i => `M${gx + i * st} 18V188`).join('')}" stroke="#a97f28" stroke-width="3.400"/><path d="${[18, 60.5, 103, 145.5].map(y => X.slice(0, 6).map(i => `M${gx + i * st} ${y}L${gx + (i + 1) * st} ${y + 21.2}L${gx + i * st} ${y + 42.5}M${gx + (i + 1) * st} ${y}L${gx + i * st} ${y + 21.2}L${gx + (i + 1) * st} ${y + 42.5}`).join('')).join('')}" stroke="#dcb347" stroke-width="1.700" fill="none"/><path d="M193 18h6v170h-6z" fill="#dcb347"/><path d="M190 110h6v24h-6z" fill="#5d3a29"/>
      <circle cx="52" cy="124" r="19" fill="#a97f28"/><circle cx="51" cy="123" r="16" fill="#dcb347"/><path d="M39 116A14 14 0 0 1 62 114" stroke="#8a6a20" stroke-width="2.500" fill="none"/><path d="M51 123L66 107" stroke="#36424a" stroke-width="5" stroke-linecap="round"/><circle cx="67" cy="106" r="5.500" fill="#a84c39"/>
      ${shadow(124, 208, 28, 4)}${person(124, 208, 2.4, { top: '#4b5f86', bottom: '#36425c', arm: arms('#4b5f86', '#f3cfae', [[-6, -21], [-14, -27], [-22, -41]], [[6, -21], [16, -26], [27, -34]]) })}<path d="M102 125Q102 108 124 108T146 125Z" fill="#36425c"/><path d="M101 122H147V129H101Z" fill="#c4972c"/><path d="M107 129Q124 135 141 129Z" fill="#23282c"/><path d="M124 156h0M124 166h0M124 175h0" stroke="#edc04a" stroke-width="4" stroke-linecap="round"/>
      ${tag(50, 82, 'レバー', 66, 106, 13)}${tag(250, 38, 'てで あけしめ', 197, 100, 13)}${going(204, 150, 246, 150, '#d9753f', 6)}${tag(66, 223, 'うんてんする ひと', null, null, 13)}`);
  }
})();
