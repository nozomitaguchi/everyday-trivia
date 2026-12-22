// 場面の図 まちのなか その17（エレベーターの ボタン・けんさの しるし）
(() => {
  const { INK, WHITE, T, tag, bg, shadow, cloud, tree, plant, drop, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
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
  const shaft = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#566570"/><rect x="${x + 6}" y="${y}" width="${w - 12}" height="${h}" fill="#6f7e88"/><path d="M${x + 10} ${y}h5v${h}h-5zM${x + w - 15} ${y}h5v${h}h-5z" fill="#98a5ac"/>`;
  const at = (x, y, s, p) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${p}</g>`;
  const clip = (id, x, y, w, h, p, rx = 0) => `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${p}</g></g>`;
  const panel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-40" width="30" height="80" rx="4" fill="#8d9ca4"/><rect x="-15" y="-40" width="27" height="80" rx="4" fill="#c3cdd1"/><rect x="-10" y="-35" width="17" height="11" rx="2" fill="#36424a"/><path d="M-6 -14h0M4 -14h0M-6 -2h0M4 -2h0M-6 10h0M4 10h0" stroke="${WHITE}" stroke-width="8" stroke-linecap="round"/><circle cx="-1" cy="27" r="7.500" fill="#e5b844"/><path d="M-5 29.500q1.500 -1 1.500 -4a2.500 2.500 0 0 1 5 0q0 3 1.500 4z" fill="${INK}"/></g>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  // くるまいす（よこから、f=1 で みぎむき）。(x, y) は ゆか
  const wcSide = (x, y, s, f = 1, o = {}) => `${shadow(x + 6 * f * s, y, 38 * s, 4 * s)}<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-8 -66H-18M-8 -66V-24H22L32 -6H42" stroke="#48555c" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${kid(7, -28, 1.35, { top: '#c9634e', bottom: '#4f6f8c', armN: [[0, -13], [2, -6], [7, -3]], legN: [[0, 0], [13, 0], [17, 14]], legF: [[0, 0], [12, 0], [15, 14]], ...o })}<circle cy="-20" r="20" fill="none" stroke="#2f3336" stroke-width="4"/><circle cy="-20" r="15.500" fill="none" stroke="#b7bdbf" stroke-width="1.800"/><path d="M0 -35V-5M-15 -20H15M-10.600 -30.600L10.600 -9.400M10.600 -30.600L-10.600 -9.400" stroke="#b7bdbf" stroke-width="1.200"/><circle cy="-20" r="4" fill="#48555c"/><circle cx="27" cy="-6" r="6" fill="#2f3336"/><circle cx="27" cy="-6" r="2.500" fill="#b7bdbf"/></g>`;
  const wheels2 = '<path d="M-14.500 -26V-2M14.500 -26V-2" stroke="#2f3336" stroke-width="4" stroke-linecap="round"/>';
  // まえから
  const wcFront = (x, y, s) => shadow(x, y, 19 * s, 3 * s) + at(x, y, s, `<path d="M-11 -44V-16M11 -44V-16" stroke="#48555c" stroke-width="2.400"/>${person(0, -13, 1, { legs: false, top: '#c9634e' })}<path d="M-12 -26H12V-21H-12Z" fill="#3f6b92"/><path d="M-4 -24V-7M4 -24V-7" stroke="#4f6f8c" stroke-width="6" stroke-linecap="round"/><path d="M-9 -4H9" stroke="#8d9ca4" stroke-width="2.500"/><path d="M-5.500 -5.500h3M2.500 -5.500h3" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${wheels2}`);
  // うしろから
  const wcBack = (x, y, s) => shadow(x, y, 19 * s, 3 * s) + at(x, y, s, `<path d="M-6 -14H6V-4H-6Z" fill="#4f6f8c"/>${person(0, -13, 1, { legs: false, top: '#c9634e' })}<path d="M-9 -44Q-9.500 -54 0 -54T9 -44Q9 -37 5 -35.500H-5Q-9 -37 -9 -44Z" fill="#5a4334"/><path d="M-5 -51Q-1 -53 3 -52" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/><path d="M-10 -33H10V-17H-10Z" fill="#4f7fa8"/><path d="M-10 -23H10V-17H-10Z" fill="#3f6b92"/><path d="M-11 -38V-14M11 -38V-14" stroke="#c3cdd1" stroke-width="2.400"/><path d="M-11 -39V-36M11 -39V-36" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${wheels2}`);
  const dim = (x1, y1, x2, y2, c) => { const v = x1 === x2; return `<path d="M${x1} ${y1}L${x2} ${y2}M${v ? `${x1 - 6} ${y1}h12M${x2 - 6} ${y2}h12` : `${x1} ${y1 - 6}v12M${x2} ${y2 - 6}v12`}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`; };
  const RED = '#b8503c', BLU = '#3f78a6';
  const CR = '#a83f3f';
  const girl = (x, y, s) => shadow(x, y, 13 * s, 2.4 * s) + at(x, y, s, `<path d="M-3 -9V-2M3 -9V-2" stroke="#f3cfae" stroke-width="3.200"/><path d="M-4.500 -1.200h3M1.500 -1.200h3" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -16H6L8.500 -6Q0 -4 -8.500 -6Z" fill="#852f31"/>${person(0, 0, 1, { legs: false, top: CR, long: false, hair: '#3f322c', arm: `<path d="M-6 -21.500L-14 -20L-19 -25" stroke="${CR}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-19.500" cy="-26" r="2" fill="${WHITE}"/><path d="M6 -21.500L8.600 -13.500" stroke="${CR}" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.900" fill="${WHITE}"/>` })}<path d="M-8.800 -33Q-9.500 -26 -6.500 -25.500M8.800 -33Q9.500 -26 6.500 -25.500" stroke="#3f322c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-8.500 -36Q-8 -44 0 -44T8.500 -36Z" fill="${CR}"/><path d="M-10.500 -35.500Q0 -39 10.500 -35.500" stroke="#852f31" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M-4 -24L0 -19L4 -24Z" fill="${WHITE}"/><path d="M0 -17v0M0 -13.500v0" stroke="#edc04a" stroke-width="2" stroke-linecap="round"/>`);
  // うしろを けした パネルの いた
  const steel = (x, y, w, h) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8d9ca4"/><rect x="${x}" y="${y}" width="${w - 3}" height="${h - 3}" rx="8" fill="#c3cdd1"/><path d="M${x + 5} ${y + h - 14}V${y + 12}q0 -7 7 -7h${w - 30}" stroke="#e2e9eb" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cap = (x, y, r, on = 0) => `<circle cx="${x + r * 0.06}" cy="${y + r * 0.12}" r="${n1(r * 1.14)}" fill="#74848c"/><circle cx="${x}" cy="${y}" r="${r}" fill="${on ? '#d9a835' : '#dfe3de'}"/><circle cx="${n1(x - r * 0.04)}" cy="${n1(y - r * 0.06)}" r="${n1(r * 0.86)}" fill="${on ? '#f7d774' : WHITE}"/>`;
  const key = (x, y, r, n, on) => cap(x, y, r, on) + T(x, n1(y + r * 0.4), n, n1(Math.max(11.5, r * 1.15)), '', 'middle', 700);
  // ひらく（そとむき）・しめる（うちむき）
  const oc = (x, y, r, open, on) => { const a = r * 0.6, b = r * 0.17, h = r * 0.36, [t, e] = open ? [a, b] : [b, a]; return `${cap(x, y, r, on)}<path d="M${n1(x - t)} ${y}L${n1(x - e)} ${n1(y - h)}V${n1(y + h)}ZM${n1(x + t)} ${y}L${n1(x + e)} ${n1(y - h)}V${n1(y + h)}Z" fill="${INK}"/><path d="M${x} ${n1(y - h * 1.3)}V${n1(y + h * 1.3)}" stroke="${INK}" stroke-width="${n1(r * 0.1)}"/>`; };
  // てんじの かず（すうふ＋かず）。(x, y) が ひだりうえ、g は てんの あいだ
  const BR = { 1: [0], 2: [0, 1], 3: [0, 3], 4: [0, 3, 4], 5: [0, 4] };
  const br = (x, y, g, n) => { const d = [], c = (i, o) => d.push(`M${n1(x + o + (i > 2 ? g : 0))} ${n1(y + (i % 3) * g)}h0`); [2, 3, 4, 5].forEach(i => c(i, 0)); BR[n].forEach(i => c(i, g * 2.4)); return `<path d="${d.join('')}" stroke="${INK}" stroke-width="${n1(g * 0.66)}" stroke-linecap="round"/>`; };
  const wmark = (x, y, s) => at(x, y, s, `<rect x="-12" y="-12" width="24" height="24" rx="4" fill="#3f78a6"/><circle cx="-2" cy="-7.500" r="2.200" fill="${WHITE}"/><path d="M-2 -4V2H4L7 8M-2 -1.500H3" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.500 -1A5.500 5.500 0 1 0 3.500 6" stroke="${WHITE}" stroke-width="1.900" fill="none" stroke-linecap="round"/>`);
  // たって つかう そうさばん・ひくい そうさばん
  const stand = (x, y, w, h, ns, r, dots) => steel(x, y, w, h) + ns.map((n, i) => { const cy = n1(y + h * (i + 0.5) / ns.length); return key(dots ? x + w * 0.67 : x + w / 2, cy, r, n) + (dots ? br(x + w * 0.67 - r - 24, cy - 5, 5, n) : ''); }).join('');
  const low = (x, y, w, h, ns, r) => steel(x, y, w, h) + ns.map((n, i) => key(n1(x + w * (i + 0.5) / ns.length), y + h / 2, r, n)).join('');
  // ゆびさす て。さきが (x, y)、rot=0 で うえむき
  const hand = (x, y, rot, s, c = '#c9634e', d = '#a84c39') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-9 58H13L18 230H-14Z" fill="${c}"/><path d="M5 58H13L18 230H5Z" fill="${d}"/><path d="M-11 54H15V66H-11Z" fill="${WHITE}"/><path d="M-5 5Q-5 0 0 0T5 5V28H-5Z" fill="#f3cfae"/><path d="M-11 34Q-11 24 -5 24H10Q16 24 16 31V48Q15 57 9 57H-6Q-11 52 -11 34Z" fill="#f3cfae"/><path d="M5 27V40M10.500 27V40" stroke="#dba987" stroke-width="1.500" stroke-linecap="round"/><path d="M16 31V48Q15 57 9 57H3Q12 52 12 40V25Q16 26 16 31Z" fill="#dba987" opacity=".5"/><path d="M-9 47Q-3 36 6 42" stroke="#dba987" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-2.500 2.500Q0 .5 2.500 2.500V7H-2.500Z" fill="#fbe5d2"/></g>`;
  // かごの なか：おくの かべと ゆか
  const car = (h, y, wall = '#f0dfba', floor = '#a87c55', side = '#dfc793', rail = '#d6bd8a') => `${bg(h, wall)}<path d="M0 0H320V10H0Z" fill="#fff6dc"/><path d="M0 0H18V${y}L0 ${y + 20}Z" fill="${side}"/><path d="M18 ${y - 44}H320" stroke="${rail}" stroke-width="4"/><path d="M0 ${h}V${y + 20}L18 ${y}H320V${h}Z" fill="${floor}"/><path d="M18 ${y - 5}H320V${y}H18Z" fill="${side}"/>`;
  const step = (x, y, n) => `<circle cx="${x}" cy="${y}" r="15" fill="#4f7fa8"/>${T(x, y + 7, n, 19, WHITE, 'middle', 700)}`;
  // ほうこくずみしょう
  const seal = (x, y, s = 1, c = '#f2cf6b', d = '#c4972c') => at(x, y, s, `<rect x="-44" y="-26" width="92" height="57" rx="6" fill="${INK}" opacity=".16"/><rect x="-46" y="-29" width="92" height="58" rx="6" fill="${d}"/><rect x="-43.500" y="-26.500" width="87" height="53" rx="4" fill="${c}"/>${T(0, -3, 'ていきけんさ', 12.5, '', 'middle', 700)}${T(0, 15, 'ほうこくずみ', 12.5, '', 'middle', 700)}`);
  const doc = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-10 -13H5L11 -7V15H-10Z" fill="${INK}" opacity=".15" transform="translate(1.500 2)"/><path d="M-10 -14H5L11 -8V14H-10Z" fill="${WHITE}"/><path d="M5 -14L11 -8H5Z" fill="#c3cdd1"/><path d="M-6 -6H4M-6 -1H7M-6 4H7M-6 9H3" stroke="#8d9ca4" stroke-width="1.500"/></g>`;
  const armP = (l, r, c, skin = '#f3cfae') => [[l, -1], [r, 1]].map(([p]) => `<path d="${pl(p)}" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${p[p.length - 1][0]}" cy="${p[p.length - 1][1]}" r="2" fill="${skin}"/>`).join('');
  const DL = [[-6, -21.5], [-8.6, -13.5]], DR = [[6, -21.5], [8.6, -13.5]];
  // けんさいん（ヘルメット）
  const insp = (x, y, s, l = DL, r = DR, more = '') => `${shadow(x, y, 11 * s, 1.8 * s)}${person(x, y, s, { top: '#5f9f7f', bottom: '#5a5f70', arm: armP(l, r, '#5f9f7f') })}${at(x, y, s, `<path d="M-9.500 -33.500Q-9.500 -43 0 -43T9.500 -33.500Z" fill="#edc04a"/><path d="M-11 -33.500H11" stroke="#c4972c" stroke-width="2.200" stroke-linecap="round"/><path d="M-3 -42V-36" stroke="#f8e3a0" stroke-width="2"/>${more}`)}`;
  const own = (x, y, s, l = DL, r = DR, more = '') => `${shadow(x, y, 11 * s, 1.8 * s)}${person(x, y, s, { top: '#8f78c0', bottom: '#4a4a58', hair: '#4a3b32', arm: armP(l, r, '#8f78c0') })}${more && at(x, y, s, more)}`;
  const clerk = (x, y, s, l = DL, r = DR, more = '') => `${person(x, y, s, { top: '#6a98bd', bottom: '#4a5560', long: true, arm: armP(l, r, '#6a98bd') })}${more && at(x, y, s, more)}`;
  const yaku = (x, y, s = 1, name = 'やくしょ', roof = '#8a7a69', wall = '#e6d6b8', dk = '#cdb98f') => at(x, y, s, `<path d="M-39 -70h78v70h-78z" fill="${wall}"/><path d="M31 -70h8v70h-8z" fill="${dk}"/><path d="M-45 -76L0 -98L45 -76V-69H-45Z" fill="${roof}"/><path d="M-45 -76L0 -98V-69H-45Z" fill="${WHITE}" opacity=".12"/><path d="M-31 -60h12v14h-12zM19 -60h9v14h-9zM-31 -30h12v16h-12zM19 -30h9v16h-9z" fill="#7fa0b4"/><path d="M-11 -31h22v31h-22z" fill="#6b4c38"/><path d="M0 -31V0" stroke="${wall}" stroke-width="1.500"/>${name ? T(-2, -37, name, 11.5, '', 'middle', 700) : ''}`);
  const split = h => `<rect x="158.500" width="3" height="${h}" fill="${WHITE}"/>`;
  const ring = (x, y, rx, ry = rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#c0402c" stroke-width="2.800" stroke-dasharray="7 5"/>`;

  // ---------- ボタンの ならびかた ----------
  add('btn-open-left', '320 226', 'にほんエレベーターきょうかいのひょうじゅんでは、ひらくボタンがひだり、しめるボタンがみぎ', `
    ${car(226, 176)}${steel(84, 12, 176, 146)}
    ${hand(106, 92, 90, 0.95)}${oc(128, 86, 30, 1, 1)}${oc(214, 86, 30, 0)}
    ${B(128, 42, 'ひだり', BLU, 16)}${B(214, 42, 'みぎ', '', 16)}${B(128, 143, 'ひらく', BLU, 17)}${B(214, 143, 'しめる', '', 17)}
    ${T(160, 198, 'きょうかいの ならべかた', 14, WHITE, 'middle', 700)}${T(160, 216, '（ほうりつでは ない）', 12.5, WHITE)}`);

  {
    const pan = (x, up) => { const f = up ? [84, 116, 148] : [38, 70, 102], o = up ? 42 : 144; return steel(x, 18, 76, 152) + f.map((y, i) => key(x + 38, y, 13, 3 - i)).join('') + oc(x + 20, o, 15, 1) + oc(x + 56, o, 15, 0); };
    add('btn-open-position', '320 226', 'ひらく・しめるのボタンを、かいのボタンのうえにおくか、したにおくかは、たてものによってちがう', `
      <path d="M0 0H160V190H0Z" fill="#f0dfba"/><path d="M160 0H320V190H160Z" fill="#cfdfe0"/><path d="M0 146H160" stroke="#d6bd8a" stroke-width="4"/><path d="M160 146H320" stroke="#a9bfc2" stroke-width="4"/><path d="M0 188H160V226H0Z" fill="#a87c55"/><path d="M160 188H320V226H160Z" fill="#64808a"/><path d="M0 184H160V189H0Z" fill="#dfc793"/><path d="M160 184H320V189H160Z" fill="#a9bfc2"/>
      ${pan(66, 1)}${pan(228, 0)}<rect x="67" y="22" width="74" height="40" rx="8" fill="none" stroke="#c0402c" stroke-width="2.600"/><rect x="229" y="124" width="74" height="40" rx="8" fill="none" stroke="#c0402c" stroke-width="2.600"/>
      ${shadow(32, 198, 17, 3)}${kid(31, 167, 1.6, { top: '#5f9f7f', head: -20 })}${shadow(194, 198, 17, 3)}${kid(192, 167, 1.6, { top: '#c9634e', bottom: '#5a5f70', long: true, armN: [[0, -13], [8, -13], [17, -13]] })}
      ${split(226)}${B(88, 217, 'うえに ある', WHITE, 14.5)}${B(248, 217, 'したに ある', WHITE, 14.5)}`);
  }

  // ---------- てんじ ----------
  add('btn-braille-left', '320 224', 'てんじは、ふつうボタンのひだりかうえにつける', `
    ${bg(224, '#dccaa0')}${steel(14, 14, 292, 156)}<path d="M207 28V156" stroke="#9aa8af" stroke-width="2"/>
    ${key(158, 88, 32, 5)}${br(66, 72, 12, 5)}${hand(76, 104, 24, 0.85, '#5f9f7f', '#4a8468')}
    ${key(256, 106, 32, 5)}${br(235, 34, 12, 5)}
    ${tag(46, 40, 'てんじ', 66, 72, 13)}${B(158, 40, 'ひだり', BLU, 16)}${B(256, 160, 'うえ', BLU, 16)}
    <path d="M0 184H320V224H0Z" fill="#8a6a4c"/>${hand(76, 104, 24, 0.85, '#5f9f7f', '#4a8468')}${B(194, 210, 'ゆびで さわって よむ もじ', WHITE, 14.5)}`);

  add('btn-raised-number', '320 226', 'かいのすうじがうきでていて、さわってわかるボタンなら、てんじをはぶいてもよい', `
    ${bg(226, '#e8d6ad')}
    <path d="M286 0H320V190H286Z" fill="#b0835a"/><path d="M276 0H288V190H276Z" fill="#8d9ca4"/><path d="M276 0H280V190H276Z" fill="#c3cdd1"/>
    <path d="M256 66h22v72h-22q-6 0 -6 -6v-60q0 -6 6 -6z" fill="${WHITE}"/><path d="M250 112h28v26h-22q-6 0 -6 -6z" fill="#cfd5d1"/><path d="M239 84h11v9h-11zM239 97h11v9h-11zM239 111h11v9h-11z" fill="${INK}"/><path d="M239 84h11v3h-11zM239 97h11v3h-11zM239 111h11v3h-11z" fill="#6b685f"/>
    ${hand(238, 102, 90, 0.75, '#4f7fa8', '#3f6b92')}<path d="M0 0H128V180H0Z" fill="#d6cfae"/><path d="M128 0h3v180h-3z" fill="${WHITE}"/>${steel(12, 38, 104, 120)}${cap(62, 98, 36)}${T(65, 117, 5, 50, '#a9b1ac', 'middle', 700)}${T(62, 114, 5, 50, INK, 'middle', 700)}
    ${tag(200, 50, 'すうじが うきでる', 244, 87, 13)}${B(62, 27, 'まえ', '', 14.5)}${B(204, 27, 'よこから みると', '', 14.5)}
    <path d="M0 176H320V226H0Z" fill="#8a6a4c"/>${B(160, 197, 'さわって かいが わかる', WHITE, 15)}${T(160, 216, 'てんじは はぶいても よい', 12.5, WHITE)}`);

  // ---------- おす・さわる ----------
  add('btn-push-not-touch', '320 236', 'おすとへこむボタンはおしたとわかる。さわるだけではんのうするタッチしきは、おしたかわかりにくい', `
    <path d="M0 0H160V236H0Z" fill="#dfe6d6"/><path d="M160 0H320V236H160Z" fill="#f0dcc8"/>
    <path d="M0 140H160V188H0Z" fill="#8d9ca4"/><path d="M0 140H160V147H0Z" fill="#c3cdd1"/><path d="M40 140H120V172H40Z" fill="#566570"/><path d="M50 146H110V166H50Z" fill="#f7d774"/><path d="M50 158H110V166H50Z" fill="#d9a835"/><path d="M50 140V126Q50 122 54 122H106Q110 122 110 126V140" stroke="#74848c" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
    ${hand(80, 146, 180, 0.95)}${going(132, 106, 132, 134, '#d9753f', 5)}
    <path d="M160 140H320V188H160Z" fill="#8d9ca4"/><path d="M160 140H320V147H160Z" fill="#c3cdd1"/><path d="M210 140H270V145H210Z" fill="#cfe6ee"/><path d="M216 156H264" stroke="#7f8e96" stroke-width="3" stroke-dasharray="3 5"/>
    ${hand(240, 139, 180, 0.95)}${B(286, 128, '？', RED, 26)}${ok(30, 30, 15)}${ng(190, 30, 15)}
    <path d="M0 188H160V236H0Z" fill="#5d7a5f"/><path d="M160 188H320V236H160Z" fill="#94654a"/>${split(236)}
    ${B(80, 217, 'おすと へこむ', WHITE, 15)}${B(240, 208, 'タッチしき', WHITE, 15)}${T(240, 226, 'おしたか わかりにくい', 12.5, WHITE)}`);

  add('btn-voice', '320 236', 'かごのなかでは、ついたかいやドアがしまることをこえでしらせる。ドアがあくと、のぼりかくだりかをこえでしらせる', `
    <path d="M0 0H160V236H0Z" fill="#f0dfba"/><path d="M0 0H160V9H0Z" fill="#fff6dc"/><path d="M0 150H160" stroke="#d6bd8a" stroke-width="4"/><path d="M0 196H160V236H0Z" fill="#a87c55"/>
    <rect x="14" y="22" width="30" height="30" rx="5" fill="#8d9ca4"/><path d="M21 31h0M29 31h0M37 31h0M21 38h0M29 38h0M37 38h0M21 45h0M29 45h0M37 45h0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    ${say(103, 30, 98, 28, 47, 36, ['3がいです'], 14)}${say(99, 68, 112, 26, 41, 48, ['ドアが しまります'], 11.5)}
    ${shadow(82, 204, 24, 4)}${person(82, 203, 2.2, { top: '#6a98bd', bottom: '#5a5f70' })}
    <path d="M160 0H320V196H160Z" fill="#d5e0e2"/><path d="M160 186H320V196H160Z" fill="#a9bfc2"/><path d="M160 196H320V236H160Z" fill="#64808a"/>
    ${ent(268, 196, 78, 106, 46)}<rect x="246" y="66" width="44" height="17" rx="4" fill="#36424a"/><path d="M268 69l7 11h-14z" fill="#f2cf6b"/>${say(240, 30, 142, 30, 258, 66, ['うえに まいります'], 14)}
    ${shadow(196, 204, 18, 3)}<path d="M212 172L233 203" stroke="${WHITE}" stroke-width="3.400" stroke-linecap="round"/><path d="M228 196L233 203" stroke="#d0533f" stroke-width="3.400" stroke-linecap="round"/>${kid(194, 168, 1.8, { top: '#8f78c0', bottom: '#4f6f8c', hair: '#4a3b32', long: true, armN: [[0, -13], [4, -5], [10, 1]] })}
    ${split(236)}${B(80, 222, 'かごの なか', WHITE, 14)}${B(240, 222, 'ドアが あくと', WHITE, 14)}`);

  // ---------- ひくい ボタン ----------
  add('btn-wheelchair-panel', '320 236', 'よこのかべのひくいところに、よこながのボタンがある。ゆかから100センチくらいのたかさ', `
    ${bg(236, '#f0dfba')}<path d="M0 0H320V10H0Z" fill="#fff6dc"/><path d="M0 187H320V193H0Z" fill="#dfc793"/><path d="M0 193H320V236H0Z" fill="#a87c55"/><path d="M0 0H12V193H0Z" fill="#8d9ca4"/>
    ${low(100, 92, 136, 40, [1, 2, 3, 4, 5], 11)}${wmark(120, 72, 1.1)}
    ${wcSide(58, 200, 1.3, 1, { armN: [[0, -13], [9, -16], [18, -22]] })}
    ${dim(246, 112, 246, 194, BLU)}<path d="M236 112H246" stroke="${BLU}" stroke-width="2" stroke-dasharray="3 3"/>
    ${tag(202, 44, 'くるまいすの マーク', 133, 66, 12.5)}${B(284, 142, 'ゆかから', '', 12.5)}${B(284, 162, '100センチ', BLU, 12.5)}${B(284, 179, 'くらい', BLU, 12.5)}${B(160, 224, 'よこの かべの ひくい ところ', WHITE, 14.5)}`);

  {
    const door = (x, y, o) => `<rect x="${x - 17}" y="${y - 50}" width="34" height="50" fill="#74848c"/><rect x="${x - 14}" y="${y - 47}" width="28" height="47" fill="${o ? '#fbeecb' : '#c3cdd1'}"/>${o ? `<path d="M${x - 14} ${y - 47}h5v47h-5zM${x + 9} ${y - 47}h5v47h-5z" fill="#c3cdd1"/>` : `<path d="M${x} ${y - 47}v47" stroke="#74848c" stroke-width="2"/>`}`;
    add('btn-longer-open', '320 250', 'ひくいボタンでいきさきをおすと、ドアがあいているじかんがながくなる。10びょうくらいがのぞましい', `
      <path d="M0 0H320V106H0Z" fill="#e3e6d6"/><path d="M0 106H320V214H0Z" fill="#d5e3e8"/><path d="M0 80H320V106H0Z" fill="#c9bd9b"/><path d="M0 184H320V214H0Z" fill="#a8bcc2"/><path d="M0 212H320V250H0Z" fill="#5f6f78"/>
      ${steel(14, 28, 30, 56)}${[41, 56, 71].map(y => cap(29, y, 5.5)).join('')}${door(78, 80, 1)}${door(154, 80, 0)}<path d="M62 82H132V100H62Z" fill="#4f7fa8"/>${shadow(112, 80, 10, 2)}${person(112, 80, 1.15, { top: '#d9a441' })}
      ${T(97, 96, 'あく', 13, WHITE, 'middle', 700)}
      ${steel(8, 156, 42, 20)}${[16, 24.5, 33, 41.5].map(x => cap(x, 166, 3.300)).join('')}${wmark(28, 142, 0.7)}${door(78, 184, 1)}${door(290, 184, 0)}<path d="M62 186H268V207H62Z" fill="#2f8f6b"/>${wcSide(130, 185, 0.72)}${going(180, 160, 212, 160, '#d9753f', 5)}
      ${T(165, 202, 'ながく あく', 14, WHITE, 'middle', 700)}
      ${B(58, 19, 'ふつうの ボタン', '', 13)}${B(52, 126, 'ひくい ボタン', '', 13)}${B(208, 136, '10びょうくらい', '#24705a', 16)}
      ${going(62, 224, 268, 224, '#f2cf6b', 4)}${B(165, 243, 'ドアが あいて いる じかん', WHITE, 13)}`);
  }

  add('btn-braille-standing', '320 240', 'てんじは、たってつかうそうさばんにつけるのがきほん。ひくいところのてんじはよみにくいことがある', `
    ${car(240, 194, '#dbe4e2', '#6b7f86', '#b7c8c8', '#b3c4c4')}
    ${stand(22, 34, 82, 126, [3, 2, 1], 15, 1)}${low(196, 132, 112, 34, [1, 2, 3, 4], 10.5)}
    ${shadow(150, 208, 26, 4)}${kid(152, 158, 2.55, { flip: -1, top: '#d9a441', bottom: '#5a4d44', head: -4, armN: [[0, -13], [9, -14], [19, -18]] })}
    ${tag(63, 20, 'たって つかう', null, null, 13)}${tag(252, 118, 'ひくい ほう', null, null, 13)}${tag(38, 178, 'てんじ', 42, 151, 13)}${ok(105, 158, 13)}
    ${B(160, 229, 'てんじは たって つかう ほうに', WHITE, 14.5)}`);

  // ---------- とりけし ----------
  {
    const k = (x, s, on, m) => `${steel(x - 36, 34, 72, 68)}${key(x, 68, 23, 5, on)}`;
    add('btn-double-press', '320 238', 'まちがえておしたかいのボタンを、もういちどおすと、とりけせる', `
      ${car(238, 180)}${k(54, 0, 1)}${k(160, 0, 1)}${k(266, 0, 0)}
      ${shadow(54, 194, 20, 3)}${shadow(266, 194, 20, 3)}${person(54, 193, 1.5, { top: '#6a98bd', mouth: 'M-1 -26.500a1.200 1.400 0 1 0 2 0a1.200 1.400 0 1 0 -2 0' })}${drop(71, 141, 3, 20)}${person(266, 193, 1.5, { top: '#6a98bd', mouth: 'M-2.200 -27.800Q0 -25 2.200 -27.800' })}
      ${hand(166, 80, -14, 0.8, '#6a98bd', '#4f7fa8')}<path d="M133 44l-7 -7M129 56l-9 -3M187 44l7 -7M191 56l9 -3" stroke="#d9753f" stroke-width="3" stroke-linecap="round"/>
      ${going(95, 68, 118, 68, '#d9753f', 6)}${going(202, 68, 225, 68, '#d9753f', 6)}
      ${B(160, 26, 'ポン ポン', RED, 16)}${B(54, 124, 'まちがえた！', '', 13.5)}${tag(124, 150, 'もう いちど', null, null, 12.5)}${B(273, 26, 'きえた', '', 14)}
      <path d="M0 200H320V238H0Z" fill="#7a5a40"/>${B(160, 224, '2006ねんに きょうかいが きめた', WHITE, 14)}`);
  }

  add('btn-microcomputer', '320 232', 'エレベーターがちいさなコンピューター（マイコン）でうごくようになって、とりけしができるようになった', `
    ${bg(232, '#d9ddcf')}<path d="M0 184H320V232H0Z" fill="#6f7568"/><path d="M0 178H320V185H0Z" fill="#b4bba6"/>
    ${shadow(98, 188, 84, 5)}<path d="M18 18H178V186H18Z" fill="#74848c"/><path d="M26 26H170V178H26Z" fill="#48555c"/><path d="M178 18L196 28V192L178 186Z" fill="#a9b5ba"/><path d="M18 18H178V23H18Z" fill="#a9b5ba"/>
    <rect x="38" y="38" width="120" height="104" rx="4" fill="#2f8f6b"/><rect x="38" y="38" width="120" height="4" fill="#6cb795"/><path d="M58 90H40M58 78H50V48M58 102H50V132M138 90H156M138 78H148V50M138 102H148V130M86 66V48H70M110 66V50H124M86 114V132H70M110 114V130H124" stroke="#e5b844" stroke-width="2" fill="none"/><path d="M50 48h0M50 132h0M148 50h0M148 130h0M70 48h0M124 50h0M70 132h0M124 130h0" stroke="#f7d774" stroke-width="6" stroke-linecap="round"/>
    <path d="M70 62v56M80 62v56M90 62v56M100 62v56M110 62v56M120 62v56M130 62v56" stroke="#c3cdd1" stroke-width="3.500"/><rect x="58" y="68" width="80" height="44" rx="4" fill="#2f3336"/><rect x="58" y="68" width="80" height="6" rx="3" fill="#565c60"/>${B(98, 97, 'マイコン', WHITE, 16)}
    <path d="M44 154h20v14h-20zM72 154h20v14h-20z" fill="#8d9ca4"/><path d="M106 161h0M122 161h0" stroke="#8fd0a8" stroke-width="8" stroke-linecap="round"/><path d="M148 142V162H214V96H226" stroke="#d9753f" stroke-width="4" fill="none" stroke-linejoin="round"/>
    ${steel(226, 26, 76, 134)}${key(264, 58, 19, 5)}${key(264, 116, 19, 4)}${hand(270, 126, -10, 0.75, '#6a98bd', '#4f7fa8')}
    ${tag(262, 14, 'とりけし', 279, 48, 12.5)}
    <path d="M0 196H320V232H0Z" fill="#565c50"/>${B(160, 219, 'ちいさな コンピューターで とりけしが できた', WHITE, 13)}`);

  // ---------- むかし・いま ----------
  add('btn-then-now', '320 240', 'むかしはかかりのひとにいきたいかいをつたえた。いまはのるひとがじぶんでボタンをおす', `
    <path d="M0 0H160V200H0Z" fill="#a87650"/><path d="M14 44h36v52h-36zM62 44h36v52h-36zM110 44h36v52h-36zM14 110h36v60h-36zM62 110h36v60h-36zM110 110h36v60h-36z" fill="#966644"/><path d="M0 0H160V32H0Z" fill="#efd9a8"/><path d="M0 188H160V200H0Z" fill="#7a3433"/><path d="M0 200H160V240H0Z" fill="#6d5140"/>
    <circle cx="19" cy="134" r="12" fill="#b8923a"/><circle cx="18" cy="133" r="9.500" fill="#e5c363"/><path d="M19 133L20 148" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${girl(58, 206, 2.05)}${shadow(122, 204, 20, 3)}${person(122, 204, 1.75, { top: '#6a98bd', bottom: '#5a5f70' })}${say(120, 70, 60, 28, 122, 126, ['5かい'], 15)}
    <path d="M160 0H320V200H160Z" fill="#d5e0e2"/><path d="M160 0H320V32H160Z" fill="#eaf1f1"/><path d="M160 146H320" stroke="#b3c4c4" stroke-width="4"/><path d="M160 192H320V200H160Z" fill="#a9bfc2"/><path d="M160 200H320V240H160Z" fill="#64808a"/>
    ${stand(254, 50, 46, 110, [3, 2, 1], 13)}${shadow(212, 206, 22, 3)}${kid(210, 168, 1.9, { top: '#6a98bd', bottom: '#5a5f70', head: -10, armN: [[0, -13], [12, -20], [25, -25]] })}
    ${split(240)}${B(80, 22, 'むかし', '', 16)}${B(240, 22, 'いま', '', 16)}<path d="M0 210H320V240H0Z" fill="#4d4a42"/>${B(160, 230, 'だれでも まちがえにくい くふうが いる', WHITE, 14)}`);

  // ---------- みてみよう ----------
  add('btn-look-panel', '320 250', 'ひらくとしめる、どちらがひだりかよそうしてからみる。てんじがボタンのひだりにあるかもみる', `
    ${car(250, 208)}${steel(128, 10, 104, 190)}
    ${[4, 3, 2, 1].map((n, i) => key(196, 32 + i * 33, 13.5, n) + br(149, 26 + i * 33, 5.5, n)).join('')}${oc(158, 172, 17, 1)}${oc(202, 172, 17, 0)}
    ${ring(156, 65, 20, 17)}${ring(180, 172, 49, 25)}
    ${shadow(60, 226, 24, 4)}${kid(60, 183, 2.2, { top: '#c9634e', bottom: '#4f6f8c', long: true, head: -10, armN: [[0, -13], [3, -9], [9, -18]], armF: [[0, -13], [-2, -7], [2, -4]] })}
    ${tag(67, 46, 'てんじは どっち？', 136, 65, 12.5, RED)}<path d="M274 140L230 166" stroke="${RED}" stroke-width="1.600"/>${tag(276, 108, 'ひらくは', null, null, 13)}${tag(276, 131, 'どっち？', null, null, 13)}${B(196, 236, 'よそうしてから みる', WHITE, 14.5)}`);

  add('btn-look-low', '320 244', 'よこのかべのひくいところに、くるまいすのマークのついたボタンがあるかさがして、たってつかうボタンとたかさをくらべる', `
    ${car(244, 196, '#e4dccb', '#8c7763', '#cbbd9f', '#cfc3a9')}
    ${stand(28, 30, 46, 108, [3, 2, 1], 13)}${low(188, 126, 118, 36, [1, 2, 3, 4], 11)}${wmark(247, 101, 1)}
    <path d="M78 84H176" stroke="${BLU}" stroke-width="2.400" stroke-dasharray="5 4"/><path d="M166 144H188" stroke="${BLU}" stroke-width="2.400" stroke-dasharray="5 4"/>${going(172, 90, 172, 138, BLU, 4)}
    ${ring(247, 131, 68, 49)}
    ${shadow(124, 214, 26, 4)}${kid(122, 172, 2.15, { top: '#5f9f7f', bottom: '#4f6f8c', head: 8, armN: [[0, -13], [-3, -7], [-7, -4]], legN: [[1, 0], [3, 9], [1, 17]] })}
    ${tag(62, 18, 'たって つかう', null, null, 12.5)}${tag(247, 58, 'くるまいすの マーク', 247, 87, 12.5)}${B(168, 233, 'みるだけ、おさない', WHITE, 15)}`);

  // ---------- けんさの きまり ----------
  const sky = (h, y, g = '#a9a48f', hill = '#a3c2a2') => `${bg(h, '#cfe5ec')}<path d="M0 ${y - 34}Q80 ${y - 62} 170 ${y - 34}T320 ${y - 44}V${y}H0Z" fill="${hill}"/><rect y="${y}" width="320" height="${h - y}" fill="${g}"/><rect y="${y}" width="320" height="5" fill="#d3cbb4"/>`;
  add('insp-law', '320 240', 'エレベーターのもちぬしは、しかくのあるひとにけんさしてもらい、けっかをやくしょにほうこくする', `
    ${sky(240, 186, '#8a8571')}${cloud(150, 58, 0.8)}
    <path d="M0 64H88V186H0Z" fill="#d9a88c"/><path d="M78 64H88V186H78Z" fill="#bd8a70"/><path d="M0 58H92V66H0Z" fill="#9b6a54"/><path d="M8 76h16v18h-16zM8 106h16v18h-16zM8 136h16v18h-16z" fill="#cfe5ec"/><path d="M34 72H70V186H34Z" fill="#566570"/><path d="M52 72V82" stroke="${INK}" stroke-width="2"/>${cage(38, 90, 28, 30)}
    ${own(48, 200, 1.7)}${insp(158, 200, 1.7, DL, [[6, -21.5], [12, -15], [14, -18]], '<path d="M9 -27H20V-13H9Z" fill="#8a6449"/><path d="M10.500 -25H18.500V-14.500H10.500Z" fill="#fffdf8"/><path d="M12 -22.500h5M12 -19.500h5M12 -16.500h3" stroke="#8d9ca4" stroke-width="1"/>')}${yaku(272, 186, 1)}
    ${going(80, 168, 124, 168, '#d9753f', 7)}${going(200, 168, 224, 168, '#d9753f', 7)}${tag(107, 144, 'たのむ', null, null, 12.5)}${tag(196, 110, 'ほうこく', null, null, 12.5)}${doc(206, 142, 1)}
    <path d="M0 0H320V34H0Z" fill="#e9cf8d"/>${B(160, 23, 'けんちく きじゅんほう 12じょう3こう', '', 14.5)}
    ${B(48, 224, 'もちぬし', WHITE, 13.5)}${B(158, 224, 'しかくの ある ひと', WHITE, 13.5)}${B(272, 224, 'やくしょ', WHITE, 13.5)}`);

  add('insp-inspector', '320 240', 'けんさできるのは、1きゅう・2きゅうけんちくしか、しょうこうきとうけんさいん', `
    ${hall(240, 196, '#dfe6d6', '#b9c4ab', '#8f7657')}${ent(160, 196, 66, 112, 0)}
    ${shadow(66, 212, 26, 4)}${person(66, 212, 2.35, { top: '#4f7fa8', bottom: '#4a4a58', hair: '#4a3b32', arm: armP([[-6, -21.5], [-11, -15], [-8, -11]], [[6, -21.5], [11, -15], [8, -11]], '#4f7fa8') })}${at(66, 212, 2.35, `<path d="M-12 -19H12V-5H-12Z" fill="#3f6b92"/><path d="M-11 -18H11V-6H-11Z" fill="#6a98bd"/><path d="M-8 -8V-14L-3 -16.500L2 -14V-8ZM-5 -8V-12H-2V-8M5 -16V-8M5 -12H9" stroke="${WHITE}" stroke-width="1" fill="none"/><circle cx="-12" cy="-11" r="2" fill="#f3cfae"/><circle cx="12" cy="-11" r="2" fill="#f3cfae"/>`)}
    ${insp(252, 212, 2.35, [[-6, -21.5], [-13, -16], [-10, -11]], [[6, -21.5], [13, -18], [16, -24]], '<path d="M-10 -20H6V-6H-10Z" fill="#8a6449"/><path d="M-8.500 -18H4.500V-7.500H-8.500Z" fill="#fffdf8"/><path d="M-6.500 -15h9M-6.500 -12.500h9M-6.500 -10h6" stroke="#8d9ca4" stroke-width="1"/><circle cx="-10" cy="-11" r="2" fill="#f3cfae"/><path d="M15 -23L18 -28" stroke="#3a3833" stroke-width="3.400" stroke-linecap="round"/><path d="M16 -29.500L20.500 -27" stroke="#f7d774" stroke-width="2.600" stroke-linecap="round"/>')}
    ${tag(108, 22, '1きゅう・2きゅう けんちくし', 62, 120, 12.5)}${tag(218, 52, 'しょうこうきとう けんさいん', 254, 116, 12.5)}
    ${B(160, 232, 'しかくの ある ひとだけ', WHITE, 15)}`);

  {
    const cal = (y, on, c) => Array.from({ length: 12 }, (_, i) => { const x = 13 + i * 24.6, o = on.includes(i + 1); return `<rect x="${n1(x)}" y="${y}" width="22" height="30" rx="3" fill="${o ? c : WHITE}"/><path d="M${n1(x)} ${y + 7}V${y + 3}q0 -3 3 -3h16q3 0 3 3v4z" fill="${o ? '#a8572f' : '#8fa3ab'}"/>${T(n1(x + 11), y + 23, i + 1, 13, '', 'middle', 700)}`; }).join('');
    const wheel = (x, y, r) => { let p = '', g = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, u = n1(x + r * Math.cos(a)), v = n1(y + r * Math.sin(a)); p += `M${x} ${y}L${u} ${v}`; g += `<rect x="${n1(u - 4.5)}" y="${n1(v - 2)}" width="9" height="8" rx="2.500" fill="${['#d0533f', '#edc04a', '#6a98bd', '#5f9f7f'][i % 4]}"/>`; } return `<path d="M${x} ${y}L${x - 14} ${y + r + 12}M${x} ${y}L${x + 14} ${y + r + 12}" stroke="#7d6aa8" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#a893d3" stroke-width="3"/><path d="${p}" stroke="#a893d3" stroke-width="1.600"/><circle cx="${x}" cy="${y}" r="4" fill="#7d6aa8"/>${g}`; };
    add('insp-every-year', '320 262', 'エレベーターのけんさは、まいとし1かい（とうきょうとえどがわく）。ゆうえんちののりものははんとしごと', `
      <path d="M0 0H320V118H0Z" fill="#e6dcc4"/><path d="M0 64H320V72H0Z" fill="#c9b78f"/><path d="M0 72H320V118H0Z" fill="#b99c74"/>${ent(40, 70, 36, 50, 0)}${insp(84, 72, 1.12)}
      ${B(208, 30, 'エレベーター', '', 15)}${B(208, 52, 'まいとし 1かい', RED, 16)}${cal(79, [4], '#f2a65e')}
      <path d="M0 118H320V230H0Z" fill="#cfe5ec"/><path d="M0 182H320V262H0Z" fill="#8fb58a"/><path d="M0 230H320V262H0Z" fill="#5d7a5f"/>${wheel(44, 151, 23)}${insp(88, 186, 1.12)}
      ${B(212, 144, 'ゆうえんちの のりもの', '', 14.5)}${B(212, 167, 'はんとしごと', RED, 16)}${cal(192, [4, 10], '#f2a65e')}
      ${B(160, 251, '（えどがわくの れい）', WHITE, 13)}`);
  }

  // ---------- けんさから しるしまで ----------
  add('insp-step-check', '320 250', 'しかくのあるひとが、エレベーターをすみずみまでけんさする', `
    ${bg(250, '#e6dcc4')}<path d="M0 206H320V250H0Z" fill="#a4835c"/><path d="M0 199H176V207H0Z" fill="#c9b78f"/><path d="M168 0H292V250H168Z" fill="#b09a78"/><path d="M178 14H282V232H178Z" fill="#566570"/><path d="M188 14H272V232H188Z" fill="#6f7e88"/><path d="M192 56h5v176h-5zM263 56h5v176h-5z" fill="#98a5ac"/><path d="M178 54H282V60H178Z" fill="#3a4348"/>
    <circle cx="226" cy="36" r="17" fill="#3a4348"/><circle cx="226" cy="36" r="13.500" fill="#b7c2c6"/><circle cx="226" cy="36" r="6" fill="#c9634e"/><path d="M212 40V128M209 40V128M240 40V96" stroke="#2f3336" stroke-width="1.800"/><path d="M232 94h22v56h-22z" fill="#3a4348"/><path d="M235 98h16v10h-16zM235 112h16v10h-16zM235 126h16v10h-16z" fill="#74848c"/>
    ${cage(188, 136, 46, 68)}<path d="M184 210h54" stroke="#3a4348" stroke-width="3"/>
    <path d="M124 116L203 36M126 124L206 158" stroke="#f7d774" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
    ${shadow(84, 218, 28, 4)}${kid(84, 168, 2.6, { top: '#5f9f7f', bottom: '#5a5f70', head: -12, armN: [[0, -13], [7, -13], [13, -18]] })}<g transform="translate(86.600 103) rotate(-12) scale(2.600)"><path d="M-9.600 -2.500Q-9.500 -12 0 -12T9.500 -2.500Z" fill="#edc04a"/><path d="M-10 -2.500H12.500" stroke="#c4972c" stroke-width="2.200" stroke-linecap="round"/><path d="M-2 -11.500V-6" stroke="#f8e3a0" stroke-width="2"/></g>
    <path d="M118 121L113 133" stroke="#6b4c38" stroke-width="6" stroke-linecap="round"/><circle cx="122" cy="108" r="14" fill="#cfe6ee" opacity=".85"/><circle cx="122" cy="108" r="14" fill="none" stroke="#6b4c38" stroke-width="4"/><path d="M114 106q2 -6 8 -7" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${step(26, 28, 1)}${B(76, 35, 'けんさ', '', 19)}${B(84, 240, 'すみずみまで みる', WHITE, 14.5)}`);

  {
    const paper = (x, y, s, r = 0) => doc(x, y, s, r);
    add('insp-step-report', '320 240', 'けんさのけっかをかいたほうこくしょを、うけつけのだんたいにだす', `
      ${bg(240, '#d9e2dc')}<path d="M178 40h84v44h-84z" fill="${WHITE}"/><path d="M182 44h76v36h-76z" fill="#cfe5ec"/><path d="M182 72q20 -16 40 -6t36 -6v20h-76z" fill="#a3c2a2"/><path d="M278 56h36v110h-36z" fill="#b99c74"/><path d="M282 60h28v28h-28zM282 92h28v28h-28zM282 124h28v28h-28z" fill="#8a6a4c"/><path d="M284 66h5v22h-5zM290 64h5v24h-5zM297 68h5v20h-5zM286 98h5v22h-5zM293 100h5v20h-5zM299 97h6v23h-6z" fill="#c98f7e"/><path d="M286 132h20v20h-20z" fill="#6a98bd"/>
      ${clerk(228, 188, 2.25, [[-6, -21.5], [-13, -18], [-19, -19]])}
      <path d="M154 146H320V194H154Z" fill="#a4835c"/><path d="M148 140H320V149H148Z" fill="#cda97c"/><path d="M154 149h10v45h-10z" fill="#8a6a4c"/><path d="M0 190H154V198H0Z" fill="#b4c2b8"/><path d="M0 192H320V240H0Z" fill="#5c6f69"/>
      ${own(70, 206, 2.35, DL, [[6, -21.5], [13, -20], [22, -23]])}${paper(141, 145, 1.75, 6)}<circle cx="122" cy="151" r="4.700" fill="#f3cfae"/>
      ${step(26, 28, 2)}${tag(120, 102, 'ほうこくしょ', 136, 128, 13)}${tag(238, 170, 'うけつけの だんたい', null, null, 13)}
      ${T(160, 214, 'とうきょうなら', 12.5, WHITE)}${B(160, 232, 'しょうこうき あんぜん きょうぎかい', WHITE, 13.5)}`);

    const dan = (x, y) => at(x, y, 1, `<path d="M-38 -96h76v96h-76z" fill="#b9cdb9"/><path d="M29 -96h9v96h-9z" fill="#94ad97"/><path d="M-42 -102h84v8h-84z" fill="#6f8c78"/><path d="M-29 -84h13v15h-13zM-8 -84h13v15h-13zM12 -84h12v15h-12zM-29 -58h13v15h-13zM-8 -58h13v15h-13zM12 -58h12v15h-12z" fill="#e8f3f3"/><path d="M-12 -30h22v30h-22z" fill="#566570"/><path d="M-1 -30v30" stroke="#b9cdb9" stroke-width="1.500"/><path d="M-18 -34h34v5h-34z" fill="#6f8c78"/>`);
    add('insp-step-city', '320 226', 'うけつけのだんたいが、とくていぎょうせいちょう（とどうふけんやし）にほうこくする', `
      ${sky(226, 172, '#7d8078')}${cloud(150, 44, 0.9)}${tree(114, 174, 1)}${tree(210, 174, 0.85)}${dan(60, 172)}
      ${at(262, 172, 1, '<path d="M-48 -78h96v78h-96z" fill="#e6d6b8"/><path d="M38 -78h10v78h-10z" fill="#cdb98f"/><path d="M-22 -110h40v110h-40z" fill="#efe2c8"/><path d="M10 -110h8v110h-8z" fill="#cdb98f"/><path d="M-26 -116h48v8h-48zM-52 -84h28v7h-28zM20 -84h32v7h-32z" fill="#8a7a69"/><circle cx="-3" cy="-92" r="9" fill="#fffdf8"/><path d="M-3 -97v5l4 2" stroke="#3a3833" stroke-width="1.600" fill="none"/><path d="M-42 -66h13v15h-13zM24 -66h11v15h-11zM-42 -38h13v15h-13zM24 -38h11v15h-11zM-15 -72h9v14h-9zM0 -72h9v14h-9z" fill="#7fa0b4"/><path d="M-14 -36h24v36h-24z" fill="#6b4c38"/><path d="M-2 -36v36" stroke="#e6d6b8" stroke-width="1.500"/><path d="M-22 -42h40v6h-40z" fill="#8a7a69"/>')}
      ${shadow(156, 188, 22, 3)}${clerk(156, 188, 1.75, DL, [[6, -21.5], [12, -18], [15, -20]])}${doc(184, 150, 1.15, 8)}<circle cx="182" cy="157" r="3.400" fill="#f3cfae"/>
      ${going(104, 100, 202, 100, '#d9753f', 8)}${tag(152, 78, 'ほうこく', null, null, 12.5)}
      ${step(24, 26, 3)}${B(68, 214, 'うけつけの だんたい', WHITE, 13)}${B(258, 214, 'とどうふけんや し', WHITE, 13)}`);

    add('insp-step-sticker', '320 238', 'ほうこくしたひとに「ほうこくずみしょう」がわたされる', `
      ${hall(238, 186, '#efe0cf', '#cdb598', '#8f7657')}${ent(272, 186, 60, 118, 0)}<path d="M0 60h28v126H0z" fill="#b99c74"/><path d="M0 64h24v34H0zM0 102h24v34H0z" fill="#8a6a4c"/><path d="M2 74h6v24h-6zM10 70h6v28h-6zM4 110h6v26h-6zM13 112h6v24h-6z" fill="#6a98bd"/>
      ${shadow(62, 206, 24, 4)}${clerk(62, 206, 2.25, DL, [[6, -21.5], [13, -23], [18, -31]])}${own(222, 206, 2.35, [[-6, -21.5], [-14, -22], [-18.5, -30]], DR)}
      ${seal(138, 98, 1.12)}<circle cx="103" cy="133" r="5" fill="#f3cfae"/><circle cx="178" cy="134" r="5" fill="#f3cfae"/>${going(114, 156, 162, 156, '#d9753f', 8)}
      ${step(26, 28, 4)}${tag(138, 44, 'ほうこくずみしょう', 138, 69, 13)}${tag(232, 98, 'もちぬし', null, null, 12.5)}${B(160, 229, 'しるしが わたされる', WHITE, 15)}`);
  }

  // ---------- ちいきで ちがう ----------
  add('insp-regions', '320 226', 'ほうこくずみしょうをだすだんたいはちいきでちがうので、みためがちがうことがある', `
    ${bg(226, '#cfe5ec')}<path d="M0 170V84L34 46L58 74L74 60L107 98V170Z" fill="#8fb08f"/><path d="M34 46L22 59L30 64L36 58L43 63L45 59Z" fill="${WHITE}"/>
    <path d="M107 0H213V170H107Z" fill="#d9ecf0"/><path d="M107 76H213V170H107Z" fill="#6a98bd"/><path d="M114 90q6 -5 12 0t12 0M178 86q6 -5 12 0t12 0" stroke="#cfe5ec" stroke-width="2.400" fill="none"/><path d="M146 76L172 76L166 86H152Z" fill="#c9634e"/><path d="M158 74V48L174 72Z" fill="${WHITE}"/><path d="M155 74V54L145 72Z" fill="#f0dfba"/>
    <path d="M213 0H320V170H213Z" fill="#e8dcd2"/><path d="M218 58h22v112h-22zM246 38h26v132h-26zM280 64h32v106h-32z" fill="#b9a9ae"/><path d="M223 66h5v6h-5zM231 66h5v6h-5zM252 46h5v6h-5zM261 46h5v6h-5zM252 58h5v6h-5zM261 58h5v6h-5zM287 72h6v6h-6zM299 72h6v6h-6z" fill="#f7e6bd"/>
    <path d="M0 168H320V226H0Z" fill="#6f6a5c"/>
    ${[[54, '#f2cf6b', 0], [160, '#8fbbe0', 1], [266, '#9fd0a8', 2]].map(([x, c, k]) => `<path d="M${x - 37} 82h74v90h-74z" fill="#74848c"/><path d="M${x - 32} 87h64v83h-64z" fill="#c3cdd1"/><path d="M${x - 32} 87h7v83h-7zM${x + 2} 87h7v83h-7z" fill="#dce3e5"/><path d="M${x} 87v83" stroke="#74848c" stroke-width="2.400"/>${k === 1 ? `<circle cx="${x}" cy="124" r="22" fill="#3f78a6"/><circle cx="${x}" cy="124" r="19.500" fill="${c}"/>` : k ? `<path d="M${x} 100L${x + 26} 110V126Q${x + 22} 142 ${x} 150Q${x - 22} 142 ${x - 26} 126V110Z" fill="#2f8f6b"/><path d="M${x} 103L${x + 23} 112V126Q${x + 19} 139 ${x} 147Q${x - 19} 139 ${x - 23} 126V112Z" fill="${c}"/>` : `<rect x="${x - 26}" y="106" width="52" height="36" rx="4" fill="#c4972c"/><rect x="${x - 23.5}" y="108.500" width="47" height="31" rx="3" fill="${c}"/>`}<path d="M${x - 12} 118h24M${x - 12} 125h24M${x - 7} 132h14" stroke="${INK}" stroke-width="2.600" stroke-linecap="round" opacity=".75"/>`).join('')}
    <path d="M105.500 0h3v170h-3zM211.500 0h3v170h-3z" fill="${WHITE}"/>
    ${tag(54, 20, 'ちいき 1', null, null, 13)}${tag(160, 20, 'ちいき 2', null, null, 13)}${tag(266, 20, 'ちいき 3', null, null, 13)}
    ${B(160, 196, 'だす だんたいが ちいきで ちがう', WHITE, 14.5)}${T(160, 216, '（いろや かたちは たとえ）', 12.5, WHITE)}`);

  add('insp-try-to-post', '320 246', 'しるしをはるのは「つとめる」きまり。のるひとに、けんさしたことをしらせる', `
    ${car(246, 200, '#f0dfba')}${seal(138, 72, 1.25)}
    ${shadow(48, 216, 28, 4)}${kid(48, 165, 2.6, { top: '#8f78c0', bottom: '#4a4a58', hair: '#4a3b32', head: -10, armN: [[0, -13], [8, -21], [14, -29]] })}
    ${shadow(176, 214, 20, 3)}${kid(176, 177, 1.85, { flip: -1, top: '#6a98bd', bottom: '#5a5f70', head: -26, happy: true })}
    ${say(262, 118, 100, 44, 194, 126, ['けんさ', 'したんだね'], 13)}
    ${B(258, 34, 'はるように', '', 14.5)}${B(258, 60, 'つとめる', RED, 20)}${T(258, 82, '（2016ねんの ししん）', 11.5)}
    ${tag(110, 146, 'もちぬし', 58, 148, 12)}${tag(236, 178, 'のる ひと', 184, 172, 12)}${B(160, 235, 'のる ひとに しらせる', WHITE, 14.5)}`);

  add('insp-safety-mark', '320 250', 'ドアがあいたままうごきだすのをとめるそうちなどをつけたら、そのしるしもはれる', `
    ${bg(250, '#d5e0e2')}<path d="M0 200H320V250H0Z" fill="#4d6670"/><path d="M0 192H132V201H0Z" fill="#a9bfc2"/>
    ${ent(66, 200, 96, 172, 0)}<circle cx="67.500" cy="97" r="39" fill="${INK}" opacity=".2"/><circle cx="66" cy="94" r="39" fill="${WHITE}"/><circle cx="66" cy="94" r="35.500" fill="#2f8f6b"/><path d="M57 76l7 7l12 -14" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${B(66, 102, 'あんぜん', WHITE, 13)}${B(66, 119, 'そうち', WHITE, 13)}
    ${[0, 100].map(y => `<path d="M132 ${y}H320V${y + 98}H132Z" fill="#e6d9bd"/><path d="M142 ${y}H198V${y + 98}H142Z" fill="#566570"/><path d="M148 ${y}h4v98h-4zM188 ${y}h4v98h-4z" fill="#98a5ac"/><path d="M170 ${y}V${y + 24}" stroke="#2f3336" stroke-width="2.400"/>`).join('')}
    <path d="M198 78H320V98H198Z" fill="#b99c74"/>${cage(152, 26, 36, 52, person(170, 71, 0.95, { top: '#c9634e' }))}<path d="M184 34h5v36h-5z" fill="#fbeecb"/><path d="M198 26h6v52h-6z" fill="#8d9ca4"/>
    <path d="M198 178H320V200H198Z" fill="#b99c74"/>${cage(152, 126, 36, 52, person(170, 171, 0.95, { top: '#6a98bd' }))}<path d="M184 134h5v36h-5z" fill="#fbeecb"/><path d="M198 126h6v52h-6z" fill="#8d9ca4"/><path d="M212 189l6 -6l6 10l6 -10l6 10l6 -10l6 10l6 -10l6 10l6 -10l6 10l6 -10l6 6" stroke="#b8503c" stroke-width="2.400" fill="none" stroke-linejoin="round"/>
    <path d="M130 0h3v200h-3zM132 98h188v3h-188z" fill="${WHITE}"/>
    ${B(262, 34, 'ドアが あいたまま', '', 13)}${B(262, 54, 'うごかない そうち', '', 13)}${B(262, 132, 'じしんの ときに', '', 13)}${B(262, 152, 'とまる そうち', '', 13)}
    ${B(160, 222, 'つけたら しるしを はれる', WHITE, 15)}${T(160, 241, '（さっぽろしの あんない）', 12.5, WHITE)}`);
})();
