// 場面の図：まちのなか その20（エレベーターの みて みよう・どうろの しくみ・アスファルト）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, bg, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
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
  const ng = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const steel = (x, y, w, h) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8d9ca4"/><rect x="${x}" y="${y}" width="${w - 3}" height="${h - 3}" rx="8" fill="#c3cdd1"/><path d="M${x + 5} ${y + h - 14}V${y + 12}q0 -7 7 -7h${w - 30}" stroke="#e2e9eb" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const face = (x, y, r, rot) => { const z = n1(Math.max(11.5, r * 0.34)), k = n1(r * 0.48); return `<circle cx="${n1(x + r * 0.05)}" cy="${n1(y + r * 0.08)}" r="${n1(r * 1.1)}" fill="#6b7a82"/><circle cx="${x}" cy="${y}" r="${n1(r * 1.07)}" fill="#e6ecee"/><circle cx="${x}" cy="${y}" r="${r}" fill="#24292d"/>${B(n1(x - k), n1(y - k + z * 0.42), '切', WHITE, z)}${B(n1(x + k), n1(y - k + z * 0.42), '入', WHITE, z)}<circle cx="${x}" cy="${y}" r="${n1(r * 0.36)}" fill="#8d9ca4"/><circle cx="${n1(x - r * 0.02)}" cy="${n1(y - r * 0.03)}" r="${n1(r * 0.32)}" fill="#cfd8db"/><path transform="translate(${x} ${y}) rotate(${rot}) scale(${n1(r)})" d="M-.045 -.08A.1 .1 0 1 1 .045 -.08V.24H-.045Z" fill="#1c2023"/>`; };
  const nameT = (x, y, s, z = 12) => `<rect x="${n1(x - [...s].length * z / 2 - 6)}" y="${n1(y - z * 0.36 - 9)}" width="${n1([...s].length * z + 12)}" height="18" rx="3" fill="#24292d"/>${T(x, y, s, z, WHITE)}`;
  // 名札（数字の はばを せまく かぞえる）
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const RED = '#c0452f', BLU = '#3f78a6', WAT = '#6fb0d2', SOIL = '#a77c57', DSOIL = '#7f5a3e';
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // かどの ある いしを つめる。ok(x, y, r) で 場所を しぼる
  const pack = (x, y, w, h, a, b, n, cols, seed, fit = () => true) => {
    const R = rng(seed), st = [];
    for (let k = 0; k < 2500 && st.length < n; k++) { const r = b - (b - a) * Math.min(1, k / 1200) * (0.6 + R() * 0.4), px = x + r + R() * (w - 2 * r), py = y + r + R() * (h - 2 * r); if (h >= 2 * r && fit(px, py, r) && st.every(q => Math.hypot(q[0] - px, q[1] - py) > (q[2] + r) * 0.98)) st.push([px, py, r]); }
    const poly = ([px, py, r], i, f = 1) => { const m = 5 + i % 2, t = i * 1.7; let u = 0, v = 0; return [...Array(m)].map((_, j) => { const a = Math.round(px * 2 + Math.cos(t + j / m * 6.283) * r * f * 2) / 2, b2 = Math.round(py * 2 + Math.sin(t + j / m * 6.283) * r * f * 2) / 2, o = j ? `${j > 1 ? ' ' : 'l'}${n1(a - u)} ${n1(b2 - v)}` : `M${a} ${b2}`; u = a; v = b2; return o; }).join('') + 'z'; };
    return cols.map((c, i) => `<path d="${st.map((q, k) => k % cols.length === i ? poly(q, k) : '').join('')}" fill="${c}"/>`).join('') + (b > 4 ? `<path d="${st.filter((q, k) => q[2] > 5 && k % 2 < 1).map(([px, py, r], k) => `M${Math.round(px - r * 0.5)} ${Math.round(py - r * 0.3)}l${n1(r * 0.7)} ${n1(-r * 0.3)}`).join('')}" stroke="${WHITE}" stroke-width="${n1(b * 0.28)}" stroke-linecap="round" opacity=".4"/>` : '');
  };
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };
  const GR = ['#9da5a6', '#b7b6ab', '#868f92'], RC = ['#c4b79c', '#aeb3b0', '#b8916f'];
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  // みちの そう：s ひょうそう、b きそう、u うえの ろばん、l したの ろばん、e つち
  const lay = (k, x, y, w, h, seed = 5) => ({
    s: () => box(x, y, w, h, '#3b4347') + box(x, y, w, 3, '#69757c') + dots(x, y + 3, w, h - 3, Math.round(w * h / 90), seed),
    b: () => box(x, y, w, h, '#525c61') + dots(x, y + 1, w, h - 2, Math.round(w * h / 70), seed, '#8f999d', 4.6),
    u: () => box(x, y, w, h, '#ddd3bf') + pack(x, y, w, h, 5, 8.5, Math.round(w * h / 190), GR, seed),
    l: () => box(x, y, w, h, '#e6d8b8') + pack(x, y, w, h, 4, 7, Math.round(w * h / 190), RC, seed),
    e: () => box(x, y, w, h, SOIL) + dots(x, y + 4, w, h - 4, Math.round(w * h / 500), seed, '#8d6646', 5)
  })[k]();
  const rain = (l, c = '#7fa9c4') => `<path d="${l.map(([x, y]) => `M${x} ${y}l-3 11`).join('')}" stroke="${c}" stroke-width="2.400" stroke-linecap="round"/>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const bar = `<path d="M158.500 0h3v400h-3z" fill="${WHITE}"/>`;
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2f32"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.86)}" fill="#3e4549"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.55)}" fill="#8d9ca4"/><circle cx="${n1(x - r * 0.05)}" cy="${n1(y - r * 0.05)}" r="${n1(r * 0.47)}" fill="#cfd8db"/><path d="${[0, 1, 2, 3, 4].map(i => { const a = i * 1.257 - 1.57; return `M${x} ${y}L${n1(x + Math.cos(a) * r * 0.42)} ${n1(y + Math.sin(a) * r * 0.42)}`; }).join('')}" stroke="#8d9ca4" stroke-width="${n1(r * 0.12)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.13)}" fill="#5d6c75"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  // かさ（もつ手の 上）
  const umb = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -16V20" stroke="#6b5a4c" stroke-width="2"/><path d="M-26 0Q-24 -22 0 -24Q24 -22 26 0Q19.500 -5 13 0Q6.500 -5 0 0Q-6.500 -5 -13 0Q-19.500 -5 -26 0Z" fill="${c}"/><path d="M0 -24Q24 -22 26 0Q19.500 -5 13 0Q11 -15 0 -24Z" fill="${d}"/></g>`;
  const EV = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-56" y="-19" width="112" height="38" rx="6" fill="#fff6c9" opacity=".7"/><rect x="-50" y="-14" width="100" height="28" rx="3" fill="#4f5d57"/><rect x="-47" y="-11.500" width="94" height="23" rx="2" fill="#ffffff"/>${T(0, 6, '非常用ＥＶ', 16.5, '#1f7a3a', 'middle', 700)}</g>`;

  // ========== ひじょうようの ひょうじを さがす ==========
  add('fire-look-ev-sign', '320 246', 'たかいビルののりばで、ひじょうようとかいたひょうじをさがそう', `
    ${bg(246, '#ecdfc6')}<path d="M0 0H320V12H0Z" fill="#f8f0dd"/><path d="M0 184H320V246H0Z" fill="#c4b196"/><path d="M0 178H320V185H0Z" fill="#b39a78"/>
    <path d="M8 34H88V146H8Z" fill="#9aa8af"/><path d="M12 38H84V142H12Z" fill="#cfe6ee"/><path d="M12 142V112h14v-12h12v20h12v-30h14v22h8v-14h12v44z" fill="#a9c6d2"/>${cloud(40, 62, 0.6)}<path d="M46.500 38h3v104h-3z" fill="#9aa8af"/>
    ${ent(208, 184, 104, 104, 0)}${EV(208, 46, 1.12)}
    <rect x="286" y="120" width="13" height="30" rx="3" fill="#8d9ca4"/><rect x="286" y="120" width="11" height="30" rx="3" fill="#c3cdd1"/><path d="M288 132l3.500 -6l3.500 6zM288 138l3.500 6l3.500 -6z" fill="#5d6c75"/>
    ${shadow(108, 197, 24, 4)}${kid(106, 160, 1.9, { head: -22, top: '#5f9f7f', bottom: '#4f6f8c', long: true, happy: true, armN: [[0, -13], [7, -20], [14, -28]] })}
    ${tg(48, 20, 'ひじょうよう', 152, 46, 12.5)}
    ${band(246, 208, 'のりばの うえや よこを みる', '#4a6455')}`);

  add('fire-look-sign', '320 246', 'たかいビルののりばで、ひじょうようのひょうじをさがそう。かぎあなはみるだけ', `
    <path d="M0 0H160V246H0Z" fill="#ecdfc6"/><path d="M0 172H160V246H0Z" fill="#c4b196"/><path d="M0 167H160V173H0Z" fill="#b39a78"/><path d="M160 0H320V246H160Z" fill="#f3e3bf"/><path d="M160 0H320V8H160Z" fill="#fff8dc"/><path d="M160 178H320V246H160Z" fill="#a87c55"/><path d="M160 173H320V179H160Z" fill="#d8bd87"/>
    ${ent(82, 172, 78, 96, 0)}${EV(82, 38, 1)}${plant(17, 176)}<rect x="137" y="112" width="11" height="26" rx="3" fill="#c3cdd1"/><path d="M139.500 123l3 -5l3 5zM139.500 128l3 5l3 -5z" fill="#5d6c75"/>
    ${steel(228, 18, 78, 176)}${face(265, 62, 28, 45)}${face(265, 126, 28, 0)}${[[248, 174], [267, 174], [286, 174]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.500" fill="#74848c"/><circle cx="${x - 0.5}" cy="${y - 0.7}" r="6.500" fill="${WHITE}"/>`).join('')}
    ${shadow(192, 200, 19, 3.5)}${kid(191, 166, 1.75, { head: -10, top: '#5f9f7f', bottom: '#4f6f8c', long: true, happy: true, armN: [[0, -13], [-6, -7], [-7, 0]], armF: [[0, -13], [-5, -6], [-6, 0]] })}
    <path d="M212 108L226 98M214 122L227 123" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="4 4" stroke-linecap="round"/>
    <path d="M0 208H160V246H0Z" fill="#4a6455"/><path d="M160 208H320V246H160Z" fill="#7a4f2e"/>${bar}${B(80, 232.500, 'のりば', WHITE, 16)}${B(240, 232.500, 'みる だけ', WHITE, 16)}`);

  // ========== どうろの したの そう ==========
  add('rd-basic-layers', '320 264', 'どうろのだんめん。うえから、ひょうそう、きそう、ろばん、ろしょう（つち）。かさなっている', `
    ${bg(264, '#d3e7ed')}${cloud(236, 26, 0.8)}<path d="M0 74Q90 48 180 66T320 58V264H0Z" fill="#a9c79a"/><path d="M190 90Q250 74 320 84V230H190Z" fill="#8fb583"/>${tree(214, 68, 0.8)}${tree(288, 66, 1)}
    ${lay('e', 0, 206, 320, 58, 9)}${box(0, 206, 320, 3, '#bd9168')}
    ${lay('l', 0, 170, 198, 36, 11)}${lay('u', 0, 130, 184, 40, 3)}${lay('b', 0, 102, 170, 28, 4)}${lay('s', 0, 78, 156, 24, 5)}
    <path d="M170 130h14v3h-14zM184 170h14v3h-14z" fill="${WHITE}" opacity=".6"/><path d="M156 102h14v3h-14z" fill="#8a969c"/>
    ${shadow(82, 79, 42, 3)}${car(82, 79, 1.35, '#c9634e', '#a84c39')}
    ${tg(218, 91, 'ひょうそう', 150, 91)}${tg(222, 117, 'きそう', 164, 117)}${tg(254, 151, 'ろばん（うえ）', 178, 151)}${tg(262, 189, 'ろばん（した）', 192, 189)}${tg(250, 225, 'ろしょう（つち）', 176, 225)}
    ${tg(62, 91, 'アスファルト', null, null, 11.5)}${tg(62, 117, 'アスファルト', null, null, 11.5)}${tg(62, 169, 'くだいた いし', null, null, 11.5)}${tg(62, 225, 'つち', null, null, 11.5)}
    ${T(160, 254, 'なんまいも かさなって いる', 13.5, WHITE, 'middle', 700)}`);

  add('rd-basic-spread', '320 264', 'タイヤがおすちからは、そうをとおるごとにひろがり、つちにとどくころには1かしょあたりのちからがちいさくなる', `
    ${bg(264, '#d3e7ed')}<path d="M0 78Q80 58 160 70T320 62V120H0Z" fill="#a9c79a"/>
    <path d="M0 0H320V48Q318 60 300 60H216A56 56 0 0 0 104 60H0Z" fill="#c9634e"/><path d="M0 34H112Q104 46 104 60H0ZM208 34H320V48Q318 60 300 60H216Q216 46 208 34Z" fill="#a84c39"/><path d="M0 8H320" stroke="#d98472" stroke-width="5"/><path d="M102 60A58 58 0 0 1 218 60Z" fill="#2b2f32"/>
    ${wheel(160, 58, 44)}
    ${lay('s', 0, 100, 320, 20, 5)}${lay('b', 0, 120, 320, 20, 4)}${lay('u', 0, 140, 320, 52, 3)}${lay('e', 0, 192, 320, 72, 9)}
    <path d="M148 100H172L292 216H28Z" fill="#e8705a" opacity=".42"/><path d="M148 100L28 216M172 100L292 216" stroke="#d0533f" stroke-width="3" stroke-linecap="round"/>
    ${going(160, 104, 160, 150, RED, 13)}${[48, 104, 160, 216, 272].map(x => going(x, 197, x, 216, RED, 4)).join('')}
    ${tg(58, 20, 'せまい ところを', null, null, 12)}${tg(58, 44, 'つよく おす', null, null, 12)}
    ${B(160, 247, 'つちでは ひろく、よわく おす', WHITE, 15)}`);

  add('rd-basic-subbase', '320 250', 'ろばんはうえとしたにわける。したのろばんでどだいをつくってから、つよいうえのろばんをのせる。したはうけるちからがちいさいので、さいせいのいしもつかえる', `
    ${bg(250, '#d3e7ed')}${cloud(46, 24, 0.7)}<path d="M0 66Q90 44 190 60T320 54V136H0Z" fill="#a9c79a"/>${tree(28, 62, 0.8)}${tree(300, 60, 0.9)}
    ${lay('e', 0, 180, 320, 70, 9)}${lay('l', 0, 132, 320, 48, 11)}${lay('u', 0, 84, 262, 48, 3)}${lay('s', 0, 66, 84, 18, 5)}
    <path d="M262 84l22 48h-22z" fill="#c3c1b4"/>${pack(262, 96, 22, 36, 3.5, 6, 6, GR, 8, (x, y, r) => y - r > 86 + (x + r - 262) * 2)}
    ${shadow(176, 85, 40, 3)}<g transform="translate(176 84)"><path d="M-34 -30H6V-13H-34Z" fill="#e5b844"/><path d="M-34 -18H6V-13H-34Z" fill="#c4972c"/><path d="M-26 -54H2V-50H-26ZM-24 -50h3v20h-3zM-3 -50h3v20h-3z" fill="#c4972c"/><path d="M4 -24H20L27 -14" stroke="#c4972c" stroke-width="5" fill="none"/><circle cx="-22" cy="-12" r="12" fill="#2b2f32"/><circle cx="-22" cy="-12" r="5" fill="#b7bdbf"/><circle cx="26" cy="-13" r="13" fill="#7d8b93"/><circle cx="25" cy="-14" r="11" fill="#aab6bc"/><circle cx="26" cy="-13" r="3" fill="#5d6c75"/></g>
    ${at(162, 70, 0, 0.72, person(0, 0, 1, { legs: false, top: '#4f7fa8' }) + '<path d="M-9.600 -34Q-9.800 -43 0 -43T9.600 -34Z" fill="#fffdf8"/>')}
    ${going(20, 90, 20, 126, RED, 10)}${going(20, 142, 20, 166, RED, 5)}
    ${num(48, 156, 1)}${tg(182, 156, 'したの ろばん（さいせいの いし）', null, null, 12.5)}${num(48, 108, 2)}${tg(160, 108, 'うえの ろばん（つよい いし）', null, null, 12.5)}${tg(160, 196, 'つち')}
    ${B(160, 224, '1 したで どだい → 2 うえを のせる', WHITE, 13)}${T(160, 242, 'したほど うける ちからが ちいさい', 12.5, WHITE)}`);

  // 1センチ = 1.8
  add('rd-basic-thickness', '320 300', 'くるまのすくないみちは、ぜんぶで32センチ。おおがたしゃがとてもおおいみちは95センチ', (() => {
    const K = 1.8, Y = 82, dim = (x, h) => `<path d="M${x} ${Y + 1}V${n1(Y + h * K - 1)}M${x - 4} ${Y + 1}h8M${x - 4} ${n1(Y + h * K - 1)}h8" stroke="#ffe9a8" stroke-width="2.600" stroke-linecap="round"/>`;
    const t = (x, y, s) => T(x, y, s, 12, WHITE, 'start');
    return `<path d="M0 0H160V300H0Z" fill="#dcebdf"/><path d="M160 0H320V300H160Z" fill="#cfe0ea"/><path d="M0 82V66Q60 50 160 60V82Z" fill="#a9c79a"/>${tree(20, 68, 1)}${tree(146, 68, 0.9)}<path d="M160 82V38h26v18h18V26h30v26h22V34h26v20h38V82Z" fill="#a9c2d0"/>
    ${lay('e', 0, Y, 320, 300 - Y, 9)}
    ${lay('u', 0, Y + 9, 64, 27 * K, 3)}${lay('s', 0, Y, 64, 9, 5)}${lay('u', 160, Y + 27, 62, 80 * K, 7)}${lay('b', 160, Y + 9, 62, 18, 4)}${lay('s', 160, Y, 62, 9, 6)}
    ${box(64, Y, 96, 4, '#8fb583')}${box(222, Y, 98, 4, '#8fa3ad')}
    ${car(34, Y, 0.85, '#6a98bd', '#4f7fa8')}
    <path d="M163 28H208V74H163Z" fill="#f3ead6"/><path d="M163 28H208V34H163Z" fill="${WHITE}"/><path d="M163 66H208V74H163Z" fill="#cbbf9f"/><path d="M210 44H224Q230 46 231 58V74H210Z" fill="#5f9f7f"/><path d="M214 48H223Q226 50 227 59H214Z" fill="#dcebee"/><path d="M163 72H232V76H163Z" fill="#48555c"/>${[172, 187, 220].map(x => `<circle cx="${x}" cy="75" r="7" fill="#2b2f32"/><circle cx="${x}" cy="75" r="2.800" fill="#b7bdbf"/>`).join('')}
    ${dim(71, 32)}${dim(229, 95)}
    ${t(79, 99, 'ひょうそう 5')}${t(79, 124, 'ろばん 27')}${t(237, 99, 'ひょうそう 5')}${t(237, 115, 'きそうなど 10')}${t(237, 190, 'ろばん 80')}
    ${B(72, 178, '32センチ', '#ffe9a8', 20)}${B(278, 236, '95センチ', '#ffe9a8', 17)}
    ${tg(80, 18, 'くるまが すくない', null, null, 12)}${tg(240, 14, 'おおがたしゃが おおい', null, null, 11.5)}
    <path d="M158.500 0h3v272h-3z" fill="${WHITE}"/><path d="M0 268H320V300H0Z" fill="${DSOIL}"/>${T(160, 289, '（センチ。ちいさく かいた）', 12.5, WHITE)}`;
  })());

  // ========== かたむき ==========
  add('rd-basic-camber', '320 256', 'みちのよこのかたむきは1.5から2パーセント。よこへ1メートルいくと1.5から2センチさがる', `
    ${bg(256, '#d3e7ed')}${town(84, '#b9d1da', [[34, 20], [70, 38], [104, 14], [230, 0], [262, 30], [292, 46], [320, 24]])}<path d="M0 84H320V160H0Z" fill="#a9c79a"/>${tree(304, 96, 1)}
    <path d="M0 256V127L70 114L295 156V161H320V256Z" fill="${SOIL}"/><path d="M0 145L70 132L295 174V206L70 164L0 177Z" fill="#ddd3bf"/>${pack(0, 128, 295, 78, 4.5, 7, 60, GR, 3, (x, y, r) => { const s = x < 70 ? 114 + (70 - x) * 0.186 : 114 + (x - 70) * 0.187; return y - r > s + 18 && y + r < s + 50; })}
    <path d="M0 127L70 114L295 156V174L70 132L0 145Z" fill="#3b4347"/><path d="M0 127L70 114L295 156V160L70 118L0 131Z" fill="#69757c"/><path d="M66 114.700L70 114L74 114.700V118L70 117L66 118Z" fill="${WHITE}"/>
    ${box(295, 156, 25, 8, '#cfd3d0')}
    ${at(32, 121, -10.6, 0.95, carF(0, 0, 1, '#c9634e', '#a84c39', true))}
    <path d="M70 114H306" stroke="${INK}" stroke-width="1.800" stroke-dasharray="6 5"/>
    ${going(72, 100, 145, 100, '#d9753f', 5)}<path d="M145 104V128" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><path d="M291 114V155" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    ${tg(112, 78, 'よこへ 1メートル', null, null, 12)}${tg(216, 98, '1.5〜2センチ さがる', 145, 121, 12)}
    ${tg(160, 22, 'かたむき 1.5〜2％', null, null, 16)}
    ${T(160, 216, 'はば 3メートルの しゃせんなら', 12.5, WHITE)}${B(160, 234, 'はしは 4.5〜6センチ ひくい', '#ffe9a8', 14)}${T(160, 250, '（かたむきは おおげさに かいた）', 11.5, WHITE)}`);

  add('rd-basic-drain', '320 246', 'あめのみずは、まんなかからはしのみぞやますへながれる', `
    ${bg(246, '#b9cbd4')}${cloud(60, 26, 1.3, '#91a4ae')}${cloud(170, 18, 1.5, '#9eafb8')}${cloud(270, 28, 1.2, '#91a4ae')}
    <path d="M0 88Q80 72 160 80T320 76V160H0Z" fill="#8fab8c"/>${tree(28, 96, 1)}${tree(294, 94, 1.1)}${tree(62, 88, 0.6)}${tree(252, 86, 0.6)}
    <path d="M0 162L138 84H182L320 162Z" fill="#d6cbb4"/><path d="M40 162L148 84H172L280 162Q160 118 40 162Z" fill="#6b777e"/><path d="M160 84L172 84L280 162Q220 141 160 140Z" fill="#5e6a71"/>
    <path d="M40 162L148 84H151L58 156ZM280 162L172 84H169L262 156Z" fill="#8dc3dc"/>
    <path d="M160 86v4M160 96v7M160 110v10" stroke="${WHITE}" stroke-width="3"/>
    ${lay('e', 0, 162, 320, 84, 9)}<path d="M40 176Q160 132 280 176V200H40Z" fill="#ddd3bf"/>${pack(40, 150, 240, 50, 4.5, 7.5, 60, GR, 3, (x, y, r) => y - r > 158 + ((x - 160) / 120) ** 2 * 22)}
    <path d="M40 162Q160 118 280 162V180Q160 136 40 180Z" fill="#3b4347"/><path d="M40 162Q160 118 280 162V165.500Q160 121.500 40 165.500Z" fill="#8dc3dc"/>
    <path d="M8 160H40V200H8Z" fill="#cfd3d0"/><path d="M15 160H34V193H15Z" fill="#6f7f88"/><path d="M15 174q5 -3 9.500 0t9.500 0V193H15Z" fill="#8dc3dc"/>
    <path d="M280 160H312V212H280Z" fill="#cfd3d0"/><path d="M286 166H306V205H286Z" fill="#6f7f88"/><path d="M286 184q5 -3 10 0t10 0V205H286Z" fill="#8dc3dc"/><path d="M282 160h28v5h-28z" fill="#48555c"/><path d="M286 160v5M291 160v5M296 160v5M301 160v5M306 160v5" stroke="#aab6bc" stroke-width="2"/>
    ${going(142, 122, 66, 144, '#2f7fae', 8)}${going(178, 122, 254, 144, '#2f7fae', 8)}
    ${rain([[22, 52], [52, 60], [84, 48], [108, 66], [136, 46], [190, 60], [214, 48], [240, 64], [272, 52], [302, 58], [96, 90], [226, 92], [18, 118], [306, 120]], '#eef5f8')}
    ${tg(28, 222, 'みぞ', 24, 183, 13)}${tg(292, 230, 'ます', 296, 194, 13)}${B(160, 230, 'みずは まんなかから はしへ', WHITE, 14.5)}`);

  // うえが とがった みちの だんめん。c まんなか、w はんぶんの はば、d さがり
  const crown = (c, y, w, d, top, body, h = 246) => `<path d="M${c - 80} ${y + d}H${c - w}L${c} ${y}L${c + w} ${y + d}H${c + 80}V${h}H${c - 80}Z" fill="${SOIL}"/><path d="M${c - w} ${y + d}L${c} ${y}L${c + w} ${y + d}V${y + d + 14}L${c} ${y + 14}L${c - w} ${y + d + 14}Z" fill="${body}"/><path d="M${c - w} ${y + d}L${c} ${y}L${c + w} ${y + d}V${y + d + 4}L${c} ${y + 4}L${c - w} ${y + d + 4}Z" fill="${top}"/>`;
  add('rd-basic-too-steep', '320 246', 'かたむきがちょうどならまっすぐはしれる。かたむきすぎると、ゆきやあめでくるまがななめにすべりやすい', `
    <path d="M0 0H160V246H0Z" fill="#d3e7ed"/><path d="M160 0H320V246H160Z" fill="#a9bcc7"/>${cloud(200, 74, 0.9, '#c6d3da')}${cloud(290, 84, 0.8, '#c6d3da')}
    <path d="M0 126Q80 104 160 118V170H0Z" fill="#a9c79a"/><path d="M160 122Q240 104 320 120V200H160Z" fill="#dfe8ec"/>${tree(20, 124, 1)}${tree(142, 126, 0.8)}
    ${crown(80, 146, 72, 8, '#69757c', '#3b4347')}${crown(240, 122, 72, 52, '#aebcc4', '#3b4347')}
    ${shadow(114, 150, 25, 3)}${at(114, 150, 6, 1.15, carF(0, 0, 1, '#6a98bd', '#4f7fa8'))}
    ${at(281, 150, 36, 1.05, carF(0, 0, 1, '#6a98bd', '#4f7fa8'))}${going(284, 100, 310, 119, RED, 6)}
    <path d="M232 124l-30 22M224 122l-14 10" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${rain([[176, 92], [196, 108], [226, 88], [184, 140], [252, 74], [310, 150], [272, 80]], '#6f97b2')}<path d="M186 104h.1M210 92h.1M172 124h.1M240 100h.1M260 96h.1M312 90h.1M198 126h.1M300 72h.1M168 82h.1" stroke="${WHITE}" stroke-width="5.500" stroke-linecap="round"/>
    ${tg(80, 22, 'ちょうど', null, null, 14.5)}${B(80, 56, '1.5〜2％', '', 15)}${tg(240, 22, 'かたむきすぎ', null, null, 14.5)}${T(240, 54, 'すべって ななめに', 13.5, '', 'middle', 700)}
    ${bar}${ok(80, 216, 15)}${ng(240, 216, 15)}`);

  add('rd-basic-sidewalk', '320 240', 'ほどうにも2パーセントくらいのかたむきがあり、みずはしゃどうとのさかいのみぞへながれる', `
    ${bg(240, '#c3d3da')}${cloud(60, 26, 1.2, '#9eafb8')}${cloud(260, 22, 1.4, '#9eafb8')}
    <path d="M170 128V70H238V128Z" fill="#ead9b8"/><path d="M162 72L204 44L246 72Z" fill="#8a7a69"/><rect x="182" y="82" width="18" height="18" fill="#a9cfe0"/><path d="M246 140V56H320V140Z" fill="#dfc9a4"/><path d="M256 70h20v18h-20zM290 70h20v18h-20z" fill="#a9cfe0"/><path d="M0 122Q70 104 170 116V150H0Z" fill="#8fab8c"/>${tree(24, 118, 0.9)}${tree(134, 118, 0.8)}
    <path d="M0 164L138 146V240H0Z" fill="${SOIL}"/><path d="M0 128L138 148V170L0 150Z" fill="#3b4347"/><path d="M0 128L138 148V152L0 132Z" fill="#7fb4cf"/><path d="M0 150L138 170V240H0Z" fill="${SOIL}"/><path d="M0 150L138 170V186L0 172Z" fill="#ddd3bf"/>
    <path d="M168 240V130L320 112V240Z" fill="${SOIL}"/><path d="M168 130L320 112V126L168 144Z" fill="#d3b58f"/><path d="M168 130L320 112V116L168 134Z" fill="#9cc6d8"/><path d="${[190, 214, 238, 262, 286, 310].map(x => `M${x} ${n1(130 - (x - 168) * 0.1184)}v14`).join('')}" stroke="#b0916b" stroke-width="2"/>
    ${box(130, 184, 46, 56, SOIL)}<path d="M138 148H146V178H162V126H172V190H138Z" fill="#cfd3d0"/><path d="M146 148H162V178H146Z" fill="#6f7f88"/><path d="M146 160q4 -3 8 0t8 0V178H146Z" fill="#6fb0d2"/>
    ${shadow(266, 119, 20, 2.500)}${kid(266, 84, 1.7, { flip: -1, top: '#e0a83c', bottom: '#4f6f8c', long: true, armN: [[0, -13], [6, -8], [9, -15]], legN: [[1, 0], [5, 9], [6, 17]], legF: [[-1, 0], [-2, 9], [-7, 16]] })}${umb(250, 42, 1.45, '#c9634e', '#a84c39')}
    ${at(52, 135, 8, 1.05, carF(0, 0, 1, '#6a98bd', '#4f7fa8', true))}
    ${going(240, 134, 178, 141.500, '#2f7fae', 7)}${going(84, 130, 134, 137, '#2f7fae', 6)}
    ${rain([[18, 50], [40, 72], [88, 52], [104, 90], [118, 62], [148, 48], [150, 92], [190, 28], [300, 40], [310, 76], [206, 104], [14, 92], [180, 100]], '#5f93b3')}
    ${tg(62, 176, 'しゃどう', null, null, 13)}${tg(154, 204, 'みぞ', 154, 170, 13)}${tg(256, 170, 'ほどう 2％', null, null, 13)}
    ${B(160, 231, 'ほどうの みずも みぞへ', WHITE, 14.5)}`);


  add('rd-basic-superelevation', '320 260', 'カーブでは、まんなかをたかくするかわりに、みちぜんたいをカーブのうちがわへかたむける', `
    ${bg(260, '#d3e7ed')}${cloud(54, 30, 0.8)}${cloud(272, 24, 0.7)}<path d="M0 62Q70 34 150 52T320 40V260H0Z" fill="#8fb583"/><path d="M0 84Q120 60 220 82T320 110V260H0Z" fill="#a9c79a"/>${tree(19, 170, 0.8)}${tree(296, 88, 1)}${tree(262, 74, 0.8)}${tree(64, 72, 0.6)}
    <path d="M22 192C52 140 54 108 0 96V76C120 78 224 96 298 146Z" fill="#6f7b82"/><path d="M0 76C120 78 224 96 298 146L286 148.500C214 102 116 84 0 82Z" fill="#7f8b92"/>
    <path d="M160 168C146 122 86 92 0 86" stroke="${WHITE}" stroke-width="3.500" stroke-dasharray="13 9" fill="none"/>
    <path d="M22 196V260H298V150Z" fill="${SOIL}"/><path d="M0 192H24V260H0ZM296 146H320V260H296Z" fill="${SOIL}"/><path d="M0 189H24V194H0ZM296 143H320V148H296Z" fill="#79a06f"/>
    <path d="M22 192L298 146V166L22 212Z" fill="#3b4347"/><path d="M22 192L298 146V150L22 196Z" fill="#69757c"/>
    ${shadow(101, 162, 22, 3)}${at(100, 163, -9.5, 1.25, carF(0, 0, 1, '#c9634e', '#a84c39', true))}
    ${going(238, 176, 92, 200.500, '#f0b27a', 7)}
    ${tg(160, 26, 'カーブ', 128, 88, 14.5)}${tg(48, 226, 'うちがわ', null, null, 13)}${tg(272, 190, 'そとがわ', null, null, 13)}
    ${B(160, 250, 'みちぜんたいが うちへ かたむく', WHITE, 14)}`);

  add('rd-basic-porous-flat', '320 246', 'すきまのおおいほそうでは、あめのみずがしみこんでよこへながれるので、かたむきをつけないこともある', `
    ${bg(246, '#b9cbd4')}${cloud(50, 22, 1.2, '#91a4ae')}${cloud(150, 16, 1.4, '#9eafb8')}${cloud(262, 24, 1.3, '#91a4ae')}${town(82, '#a3b9c4', [[30, 18], [62, 34], [100, 12], [176, 0], [210, 26], [250, 40], [320, 16]])}<path d="M0 78H320V96H0Z" fill="#8fab8c"/>${tree(30, 88, 0.9)}${tree(292, 88, 0.9)}
    ${lay('e', 0, 162, 320, 84, 9)}
    ${box(0, 94, 278, 40, '#8dc3dc')}${pack(0, 94, 278, 40, 5, 8.5, 64, ['#4a5358', '#5d686e', '#3b4347'], 21)}<path d="M0 94H278V97H0Z" fill="#69757c" opacity=".55"/>
    ${box(0, 134, 278, 28, '#3b4347')}${dots(0, 136, 278, 26, 70, 6, '#6f7b82', 2.4)}
    <path d="M278 90H320V190H278Z" fill="#cfd3d0"/><path d="M286 94H312V182H286Z" fill="#6f7f88"/><path d="M278 122h10v12h-10z" fill="#8dc3dc"/><path d="M286 124Q296 124 297 156H303Q303 118 286 120Z" fill="#8dc3dc"/><path d="M286 156q6 -3 13 0t13 0V182H286Z" fill="#8dc3dc"/><path d="M282 90h34v5h-34z" fill="#48555c"/>
    ${shadow(84, 95, 34, 3)}${car(84, 95, 1.15, '#e5b844', '#c4972c')}
    ${[150, 196, 242].map(x => going(x, 70, x, 112, '#2f7fae', 6)).join('')}${going(130, 127, 282, 127, '#2f7fae', 7)}
    ${rain([[20, 44], [42, 60], [74, 42], [112, 58], [128, 40], [168, 46], [180, 66], [218, 48], [222, 72], [262, 54], [286, 44], [304, 60], [270, 72]], '#eef5f8')}
    ${tg(128, 148, 'すきまから しみこむ', null, null, 13)}
    ${B(160, 206, 'だから たいらでも', WHITE, 14.5)}${B(160, 228, 'よい ことが ある', WHITE, 14.5)}`);

  // ========== 200ねんまえの みち ==========
  // 馬車の うしろ
  const coach = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-22 -10a3.500 10 0 1 0 7 0a3.500 10 0 1 0 -7 0M15 -10a3.500 10 0 1 0 7 0a3.500 10 0 1 0 -7 0" fill="#5b4636"/><path d="M-18 -11H18V-8H-18Z" fill="#3a2f28"/><path d="M-14 -12Q-18 -24 -17 -42H17Q18 -24 14 -12Z" fill="#7a4038"/><path d="M4 -12Q8 -24 7 -42H17Q18 -24 14 -12Z" fill="#622f29"/><path d="M-19 -42Q0 -49 19 -42V-39H-19Z" fill="#3a2f28"/><rect x="-9" y="-36" width="18" height="12" rx="2" fill="#e9d9a8"/><path d="M0 -36v12" stroke="#5b4636" stroke-width="1.500"/><path d="M-13 -20H13" stroke="#d9b45a" stroke-width="1.500"/><circle cx="-18.500" cy="-28" r="2.400" fill="#f7d774"/><circle cx="18.500" cy="-28" r="2.400" fill="#f7d774"/></g>`;
  const topHat = '<path d="M-6.500 -36L-7.500 -50H7.500L6.500 -36Z" fill="#3a3833"/><path d="M-11 -36H11" stroke="#3a3833" stroke-width="2.600" stroke-linecap="round"/><path d="M-6.800 -39H6.800" stroke="#8a7a69" stroke-width="2"/>';
  add('rd-basic-mcadam-slope', '320 270', '1819ねんのマカダム。はば30フィート（やく9メートル）のみちで、まんなかからはしまで3インチ（やく7.6センチ）。やく1.7パーセントで、いまとほぼおなじ', `
    ${bg(270, '#e2dcc4')}${cloud(270, 48, 0.9, '#f3efe0')}<path d="M0 96Q50 52 104 82Q170 44 226 78Q280 58 320 84V160H0Z" fill="#a8b48c"/><path d="M0 126Q90 100 180 116T320 108V170H0Z" fill="#8ea376"/>
    <g transform="translate(-232 0)"><path d="M250 116V88H292V116Z" fill="#cbbfa6"/><path d="M245 90L256 72H286L297 90Z" fill="#6b6358"/><path d="M266 100h10v16h-10z" fill="#6b5a4c"/><path d="M280 64h6v12h-6z" fill="#8a7a69"/></g>
    <path d="M0 144H24L160 134L296 144H320V270H0Z" fill="${SOIL}"/><path d="M24 144L160 134L296 144V166H24Z" fill="#cfc7b4"/>${pack(24, 134, 272, 32, 3.6, 5.6, 62, GR, 13, (x, y, r) => y - r > 135 + Math.abs(x - 160) * 0.074)}<path d="M24 144L160 134L296 144V146.500L160 136.500L24 146.500Z" fill="#e9e2d2"/>
    ${coach(100, 139.500, 1.05, -4)}${at(222, 139, 0, 1.25, person(0, 0, 1, { top: '#4f5d6e', bottom: '#6b5a4c', hair: '#8a7a69' }) + topHat)}
    <path d="M160 134H306" stroke="${INK}" stroke-width="1.500" stroke-dasharray="5 4"/><path d="M292 134V143.500" stroke="${RED}" stroke-width="4"/>
    <path d="M24 176H296M24 170v12M296 170v12" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round"/>
    ${tg(94, 22, '1819ねん マカダムの しじ', null, null, 13)}${tg(214, 50, '3インチ（やく 7.6センチ）', 292, 138, 12, RED)}
    ${T(160, 198, 'はば 30フィート（やく 9メートル）', 12.5, WHITE)}
    <path d="M0 210H320V270H0Z" fill="#6b4a33"/>${B(160, 234, '→ やく 1.7％', '#ffe9a8', 17)}${T(160, 257, 'いまの 1.5〜2％と ほぼ おなじ', 13, WHITE)}`);

  add('rd-basic-roof-road', '320 240', 'マカダムは、やねのようにまんなかをたかくしすぎたみちをわるいといい、できるだけたいらにといった', `
    <path d="M0 0H160V240H0Z" fill="#dcd0bd"/><path d="M160 0H320V240H160Z" fill="#dfe3c8"/>
    <path d="M0 160V104H18V88H42V110H64V80l8 -10l8 10V108H104V92H132V110H160V170H0Z" fill="#c2b296"/><path d="M160 130Q200 104 246 122T320 112V170H160Z" fill="#a8b48c"/>${tree(180, 128, 0.9, '#7d9c68')}${tree(306, 122, 1, '#7d9c68')}
    ${crown(80, 118, 72, 46, '#e9e2d2', '#b7ad98', 240)}${crown(240, 152, 72, 9, '#e9e2d2', '#b7ad98', 240)}
    <path d="${[-60, -46, -32, -18, 18, 32, 46, 60].map(d => `M${80 + d} ${n1(127 + Math.abs(d) * 0.639)}h.1`).join('')}${[-60, -44, -28, -12, 4, 20, 36, 52].map(d => `M${240 + d} ${n1(161 + Math.abs(d) * 0.125)}h.1`).join('')}" stroke="#8d8778" stroke-width="6" stroke-linecap="round"/>
    ${coach(113, 139, 0.95, 32.5)}${coach(214, 154.500, 1.05, -4)}${at(278, 158, 0, 1.15, person(0, 0, 1, { top: '#4f5d6e', bottom: '#6b5a4c', hair: '#8a7a69' }) + topHat)}
    ${tg(80, 24, 'やねのような みち', null, null, 13)}${tg(240, 24, 'できるだけ たいら', null, null, 13)}${bar}${ng(80, 210, 15)}${ok(240, 210, 15)}`);

  // ========== みて みよう ==========
  add('rd-look-puddle', '320 246', 'あめあがりに、みずたまりがみちのまんなかとはしのどちらにできるか、よそうしてからほどうからみる', `
    ${bg(246, '#cfe6ee')}${cloud(44, 26, 0.9)}<path d="M70 88A92 92 0 0 1 254 88" stroke="#e79a86" stroke-width="5" fill="none" opacity=".7"/><path d="M75 88A87 87 0 0 1 249 88" stroke="#f0d27c" stroke-width="5" fill="none" opacity=".7"/><path d="M80 88A82 82 0 0 1 244 88" stroke="#8fc0dc" stroke-width="5" fill="none" opacity=".7"/>
    ${town(92, '#b2cbd5', [[26, 26], [58, 44], [90, 20], [128, 0], [214, 0], [240, 30], [274, 52], [320, 34]])}<path d="M0 90H320V246H0Z" fill="#a9c79a"/>${tree(22, 104, 1)}${tree(62, 98, 0.7)}${tree(292, 104, 1)}
    <path d="M0 210V178L122 90H130L18 210Z" fill="#dccfb6"/><path d="M130 90H190L262 210H18Z" fill="#6f7b82"/><path d="M190 90H210L320 176V210H262Z" fill="#e5dac4"/><path d="M190 90H194L274 210H262Z" fill="#b7ab94"/><path d="M130 90H127L8 210H18Z" fill="#b7ab94"/>
    <path d="M159.500 92v5M158 103v9M155 120v15M150 146v22M144 182v28" stroke="${WHITE}" stroke-width="4"/>
    <path d="M32 198C44 176 60 164 74 156C84 156 80 166 72 176C66 190 56 204 40 206C32 206 29 203 32 198Z" fill="#8dc3dc"/><path d="M42 194Q54 176 66 168" stroke="#dff0f6" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M221 146C212 146 210 158 216 170C222 188 228 202 246 204C256 204 252 194 246 184Z" fill="#8dc3dc"/><path d="M220 160Q226 182 238 194" stroke="#dff0f6" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M213 128L222 143L231 141L222 127Z" fill="#48555c"/><path d="M216 131l7 -1M218 135l8 -1.500M221 139l8 -1.500" stroke="#aab6bc" stroke-width="1.600"/>
    ${shadow(286, 200, 20, 3.500)}${kid(287, 161, 1.95, { flip: -1, head: 10, top: '#e5b844', bottom: '#4f6f8c', long: true, happy: true, armN: [[0, -13], [7, -8], [5, -17]], armF: [[0, -13], [3, -5], [5, 0]] })}
    <path d="M262 112L228 156" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 5" stroke-linecap="round"/>
    <circle cx="146" cy="142" r="18" fill="${WHITE}"/>${B(146, 151, '？', RED, 24)}
    ${tg(106, 26, 'まんなか？')}${tg(214, 26, 'はし？')}${band(246, 208, 'よそうしてから みて みよう', '#4f7257', 15)}`);

  add('rd-look-cut', '320 250', 'どうろこうじであながほられていたら、さくのそとから、くろいそうとはいいろのいしのそうのちがいをみる', (() => {
    const cone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0H11V-3.500H-11Z" fill="#a84c39"/><path d="M-7.500 -3.500L-2 -28H2L7.500 -3.500Z" fill="#e0764a"/><path d="M-5.800 -11L-4.300 -18H4.300L5.800 -11Z" fill="${WHITE}"/></g>`;
    const bars = (x1, x2, y, s) => `<path d="M${x1} ${y}H${x2}" stroke="#e5b844" stroke-width="${7 * s}"/><path d="M${x1} ${y}H${x2}" stroke="${INK}" stroke-width="${7 * s}" stroke-dasharray="${9 * s} ${9 * s}"/>`;
    return `${bg(250, '#cfe6ee')}${town(70, '#b2cbd5', [[36, 22], [70, 40], [130, 16], [190, 36], [236, 20], [284, 44], [320, 26]])}<path d="M0 66H320V90H0Z" fill="#a9c79a"/>${tree(18, 82, 0.9)}${tree(300, 82, 0.9)}
    <path d="M0 86H320V250H0Z" fill="#6f7b82"/><path d="M0 86H320V91H0Z" fill="#7f8b92"/><path d="M0 206L74 86H60L0 180Z" fill="#b7ab94"/><path d="M0 86H60L0 180Z" fill="#e5dac4"/>
    ${box(112, 110, 188, 90, DSOIL)}${lay('s', 116, 110, 184, 22, 5)}${lay('u', 116, 132, 184, 44, 3)}${lay('e', 116, 176, 184, 24, 9)}
    <path d="M300 110V200L318 212V110Z" fill="#59483a"/><path d="M116 110L98 118V212L116 200Z" fill="#59483a"/><path d="M116 110L98 118V140L116 132Z" fill="#2b3033"/><path d="M116 132L98 140V188L116 176Z" fill="#a39b88"/><path d="M98 212L116 200H300L318 212Z" fill="#8d6646"/><path d="M116 110H300V113H116Z" fill="#8a969c"/>
    ${cone(112, 106, 0.95)}${cone(172, 106, 0.95)}${cone(232, 106, 0.95)}${cone(294, 106, 0.95)}${bars(112, 294, 88, 0.8)}
    ${shadow(46, 205, 22, 4)}${kid(44, 164, 2, { head: 6, top: '#c9634e', bottom: '#4f6f8c', happy: true, armN: [[0, -13], [4, -6], [6, 1]] })}
    ${at(86, 184, -78, 1, bars(0, 82, 0, 0.9))}${cone(88, 212, 1.35)}<path d="M66 120L128 126M68 126L128 152" stroke="#ffe9a8" stroke-width="2.600" stroke-dasharray="5 5" stroke-linecap="round"/>
    ${tg(226, 121, 'くろい そう', 152, 121, 12.5)}${tg(232, 158, 'いしの そう', 158, 158, 12.5)}
    <path d="M0 212H320V250H0Z" fill="#36424a"/>${B(160, 236, 'さくの そとから みるだけ', WHITE, 15)}`;
  })());

  // ========== アスファルトは げんゆから ==========
  const BLK = '#26282a';
  add('rd-asp-crude', '320 302', 'げんゆをあたためて、かるいものからじゅんにとりだすと、さいごにいちばんおもいアスファルトがのこる', `
    ${bg(302, '#dbe8ea')}${cloud(40, 28, 0.8)}<path d="M0 252V206h16v-24h20v24h30v-14h22v60zM236 252" fill="#bdd0d6"/><path d="M0 246H320V302H0Z" fill="#5b6a62"/><path d="M0 242H320V248H0Z" fill="#a9b795"/>
    <path d="M122 34Q122 16 152 16T182 34V246H122Z" fill="#8d9ca4"/><path d="M122 34Q122 16 152 16V246H122Z" fill="#c3cdd1"/><path d="M129 36Q130 23 152 23T175 36V240H129Z" fill="#f2e3bd"/>
    <path d="M129 180H175V240H129Z" fill="#eaa56d"/><path d="M129 140H175V180H129Z" fill="#efb985"/><path d="M129 100H175V140H129Z" fill="#f3cf9f"/><path d="M129 208q6 -4 11.500 0t11.500 0t11.500 0t11.500 0V240H129Z" fill="${BLK}"/>
    <path d="M129 62H162M142 100H175M129 140H162M142 180H175" stroke="#74848c" stroke-width="4"/>
    ${[[152, 56, 5], [140, 88, 4], [160, 84, 3], [146, 128, 5], [162, 122, 3], [150, 168, 4], [138, 160, 3], [158, 198, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".7"/>`).join('')}
    <path d="M182 40H214M182 84H214M182 124H214M182 164H214M182 224H214" stroke="#8d9ca4" stroke-width="7"/>${[40, 84, 124, 164, 224].map(y => going(188, y, 214, y, '#d9753f', 5)).join('')}
    <path d="M222 32a6 6 0 0 1 6 -6h6a6 6 0 0 1 6 6v20h-18z" fill="#8fc0dc"/><path d="M228 22h6v5h-6z" fill="#5d6c75"/><path d="M234 26a6 6 0 0 1 6 6v20h-5z" fill="#6a9fc0"/>
    <path d="M221 70h16v28h-16z" fill="#c9634e"/><path d="M224 74h10v7h-10z" fill="#fbf1d9"/><path d="M237 78h4v13q3 1 3 -3v-10" stroke="${INK}" stroke-width="2" fill="none"/><path d="M219 97h20v3h-20z" fill="#74848c"/>
    <path d="M220 116l5 -6h15v30h-20z" fill="#c94f43"/><path d="M225 118l10 14M235 118l-10 14" stroke="#e58a7c" stroke-width="2.500"/><path d="M221 110h5v4h-5z" fill="#fbf1d9"/>
    <path d="M217 170H246L241 180H221Z" fill="#a84c39"/><path d="M219 164h20v6h-20z" fill="#e9e2d2"/><path d="M232 154h6v10h-6z" fill="#48555c"/><path d="M215 180q4 -3 8 0t8 0t8 0t8 0" stroke="#6a98bd" stroke-width="3" fill="none"/>
    <path d="M219 210h24v32h-24z" fill="#48555c"/><path d="M236 210h7v32h-7z" fill="#36424a"/><ellipse cx="231" cy="210" rx="12" ry="4" fill="${BLK}"/><path d="M222 211v12q3 4 5 0v-10z" fill="${BLK}"/><path d="M219 224h24M219 234h24" stroke="#74848c" stroke-width="2"/>
    <path d="M56 200H122V212H56Z" fill="#74848c"/><path d="M12 176H64V244H12Z" fill="#b0653f"/><path d="M50 176H64V244H50Z" fill="#8f4d2e"/><path d="M22 154h12v22h-12z" fill="#8a7a69"/><path d="M20 206q0 -4 4 -4h22q4 0 4 4v30H20Z" fill="#3a2f28"/><path d="M23 236q-3 -10 5 -17q1 5 3 5q0 -9 7 -13q-1 7 4 11q5 6 2 14z" fill="#f2a65e"/><path d="M29 236q-1 -6 4 -10q6 5 4 10z" fill="#ffe08a"/>${going(74, 206, 116, 206, '#e0a060', 5)}
    ${tg(88, 186, 'げんゆ', 92, 204, 12.5)}${tg(48, 261, 'あたためる', null, null, 12.5)}
    ${tg(88, 40, 'かるい', null, null, 12.5)}${tg(94, 236, 'おもい', null, null, 12.5)}<path d="M88 54V172" stroke="#74848c" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${[['ガス', 45], ['ガソリン', 89]].map(([s, y]) => T(252, y, s, 12.5, '', 'start')).join('')}${T(250, 122, 'とうゆ・', 12.5, '', 'start')}${T(250, 138, 'けいゆ', 12.5, '', 'start')}${T(252, 175, 'じゅうゆ', 12.5, '', 'start')}${T(252, 190, 'など', 12.5, '', 'start')}${T(246, 230, 'アスファルト', 11.5, '', 'start', 700)}
    ${T(152, 230, 'のこり', 12.5, WHITE)}${B(160, 291, 'いちばん おもい のこりが アスファルト', WHITE, 14)}`);

  const pan = (x, y, w, goo) => `${shadow(x, y + 3, w * 0.52, 5)}<path d="M${x - w / 2} ${y - 36}H${x + w / 2}L${x + w / 2 - 7} ${y}H${x - w / 2 + 7}Z" fill="#aab6bc"/><path d="M${x + w / 2 - 22} ${y - 36}H${x + w / 2}L${x + w / 2 - 7} ${y}H${x + w / 2 - 25}Z" fill="#8d9ca4"/><ellipse cx="${x}" cy="${y - 36}" rx="${w / 2 + 2}" ry="11" fill="#d3dbde"/><ellipse cx="${x}" cy="${y - 35}" rx="${w / 2 - 3}" ry="8.500" fill="${BLK}"/><path d="M${x - w / 2 + 12} ${y - 38}q12 -5 26 -5" stroke="#6b757a" stroke-width="3" fill="none" stroke-linecap="round"/>${goo || ''}`;
  add('rd-asp-straight', '320 246', 'げんあつじょうりゅうののこりがストレートアスファルト。ポリマーをたすと、なつのあつさにつよいポリマーかいしつアスファルト', `
    ${bg(246, '#e3ead9')}<path d="M196 0H320V160H196Z" fill="#bfe0ec"/><path d="M196 96Q256 82 320 92V160H196Z" fill="#a9c79a"/><path d="M196 160L236 92H262L320 160Z" fill="#4f575c"/><path d="M248 94v7M250 108v12M252 128v18" stroke="${WHITE}" stroke-width="3"/>${sun(290, 34, 15)}<path d="M222 82q4 -5 0 -10t0 -10M240 78q4 -5 0 -10t0 -10M258 80q4 -5 0 -10t0 -10" stroke="#e08a4a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M192 0H198V164H192Z" fill="${WHITE}"/><path d="M192 158H320V164H192Z" fill="${WHITE}"/>
    <path d="M0 176H320V246H0Z" fill="#b98f63"/><path d="M0 172H320V180H0Z" fill="#d3ab7c"/>
    ${pan(56, 186, 88)}${pan(262, 186, 96, `<path d="M232 150h.1M246 146h.1M260 153h.1M274 147h.1M289 152h.1M248 156h.1M277 156h.1" stroke="#a48bd0" stroke-width="7" stroke-linecap="round"/>`)}
    ${shadow(154, 189, 28, 4)}<path d="M132 156Q128 186 154 187T176 156Z" fill="#e9e2d2"/><path d="M160 187Q178 182 176 156H166Z" fill="#cfc4ac"/><ellipse cx="154" cy="156" rx="22" ry="7" fill="#fffdf8"/><path d="M140 154h.1M148 150h.1M157 152h.1M166 154h.1M144 158h.1M153 158h.1M162 158h.1M152 146h.1M160 147h.1" stroke="#a48bd0" stroke-width="8.500" stroke-linecap="round"/><path d="M139 152h.1M147 148h.1M156 150h.1M165 152h.1M151 144h.1" stroke="#cdbdea" stroke-width="3" stroke-linecap="round"/>
    ${B(117, 176, '＋', RED, 24)}${going(182, 168, 206, 168, '#d9753f', 6)}
    ${tg(60, 44, 'ふつうの みちの')}${tg(60, 68, 'アスファルト')}${tg(56, 124, 'ストレート', 56, 150, 12.5)}${tg(150, 124, 'ポリマー', 154, 147, 12.5)}
    ${B(56, 220, 'のこりの まま', WHITE, 13)}${B(258, 214, 'かいしつ', WHITE, 14)}${B(258, 234, 'あつさに つよい', '#ffe9a8', 14)}`);

  const tower = (x, y, h, lv) => `<path d="M${x - 22} ${y - h + 14}Q${x - 22} ${y - h} ${x} ${y - h}T${x + 22} ${y - h + 14}V${y}H${x - 22}Z" fill="#8d9ca4"/><path d="M${x - 22} ${y - h + 14}Q${x - 22} ${y - h} ${x} ${y - h}V${y}H${x - 22}Z" fill="#c3cdd1"/><path d="M${x - 16} ${y - 58}H${x + 16}V${y - 6}H${x - 16}Z" fill="#f2e3bd"/><path d="M${x - 16} ${y - 6 - lv}q4 -3 8 0t8 0t8 0t8 0V${y - 6}H${x - 16}Z" fill="${BLK}"/><path d="M${x - 24} ${y - h + 24}h48M${x - 24} ${y - h + 44}h48" stroke="#74848c" stroke-width="3"/>`;
  const worker = (x, y, s, c, arm) => at(x, y, 0, s, person(0, 0, 1, { top: c, bottom: '#4f5d6e', arm }) + '<path d="M-9.600 -34.500Q-9.800 -43 0 -43T9.600 -34.500Z" fill="#fffdf8"/><path d="M-10.500 -34.500H10.500" stroke="#d6dcd8" stroke-width="2" stroke-linecap="round"/>');
  add('rd-asp-byproduct', '320 246', 'むかしはげんゆのせいせいでのこったものだった。2010ねんのほうりつのあとは、アスファルトをつくることをめあてにつくっている', `
    <path d="M0 0H160V246H0Z" fill="#e6dcc3"/><path d="M160 0H320V246H160Z" fill="#cfe5ec"/><path d="M0 188V140h20v-16h22v30h40v-20h30v24h48v30z" fill="#d1c4a4"/><path d="M160 188V136h26v20h34v-34h22v28h46v-16h32v54z" fill="#b5cfd9"/>
    <path d="M0 184H160V246H0Z" fill="#a08a68"/><path d="M160 184H320V246H160Z" fill="#7a8a80"/>
    ${tower(42, 186, 130, 14)}<path d="M64 92H96V108" stroke="#8d9ca4" stroke-width="7" fill="none"/><path d="M96 104l0 14" stroke="#e5b844" stroke-width="4" stroke-linecap="round"/>
    ${shadow(100, 188, 24, 3)}<path d="M84 122h32v64h-32z" fill="#c9634e"/><path d="M106 122h10v64h-10z" fill="#a84c39"/><path d="M84 142h32M84 164h32" stroke="#d98472" stroke-width="3"/><path d="M93 146h13v14h-13z" fill="#fbf1d9"/><path d="M99.500 148q4 5 4 7a4 4 0 0 1 -8 0q0 -2 4 -7z" fill="#e5a83c"/>
    ${worker(140, 192, 1.15, '#6a98bd')}
    ${tower(190, 186, 130, 40)}<path d="M212 164H236" stroke="#8d9ca4" stroke-width="8"/>${going(214, 164, 238, 164, '#d9753f', 5)}
    ${shadow(268, 191, 42, 3)}<path d="M238 150H282Q288 150 288 156V174Q288 180 282 180H238Z" fill="#48555c"/><path d="M238 150H282Q288 150 288 156V160H238Z" fill="#6b7a82"/><path d="M234 176H314V183H234Z" fill="#2b2f32"/><path d="M290 158H302Q309 159 311 170V180H290Z" fill="#e5b844"/><path d="M294 161H301Q305 162 306 170H294Z" fill="#dcebee"/>${[246, 262, 300].map(x => `<circle cx="${x}" cy="184" r="7" fill="#2b2f32"/><circle cx="${x}" cy="184" r="2.800" fill="#b7bdbf"/>`).join('')}
    <circle cx="263" cy="116" r="19" fill="#f7d774"/><path d="M263 104V118" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="263" cy="126" r="3" fill="${INK}"/>
    ${tg(80, 22, 'むかし', null, null, 14)}${tg(240, 22, '2010ねんより あと', null, null, 13)}${bar}<circle cx="160" cy="80" r="12" fill="${WHITE}"/><path d="M157 73L164 80L157 87Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M42 172V206" stroke="${WHITE}" stroke-width="1.500"/><circle cx="42" cy="172" r="2.800" fill="${WHITE}"/><path d="M190 164V206" stroke="${WHITE}" stroke-width="1.500"/><circle cx="190" cy="164" r="2.800" fill="${WHITE}"/>
    ${B(80, 224, 'のこった もの', WHITE, 15)}${B(240, 224, 'めあてに つくる', WHITE, 15)}`);

  add('rd-asp-natural', '320 250', 'じめんからしみだすてんねんのアスファルト。じょうもんじだいのひとは、いしのやじりをやのえにとめるせっちゃくざいにつかった', `
    <path d="M0 0H160V250H0Z" fill="#d3e7ed"/><path d="M0 92Q40 66 86 84T160 74V140H0Z" fill="#8fb583"/>${tree(20, 100, 1.1)}${tree(48, 94, 0.8)}${tree(142, 98, 1)}
    <path d="M0 126Q80 116 160 124V250H0Z" fill="${SOIL}"/><path d="M0 126Q80 116 160 124V130Q80 122 0 132Z" fill="#79a06f"/><path d="M0 178Q80 168 160 180V210H0Z" fill="#8d6646"/>
    <path d="M74 250C64 220 88 196 76 170C70 152 76 142 74 128H92C90 146 98 152 94 172C90 200 104 222 98 250Z" fill="#35383a"/><path d="M36 128Q46 118 82 117T130 127Q132 135 84 136T36 128Z" fill="${BLK}"/><path d="M54 124Q68 120 86 120.500" stroke="#7a868c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M78 118a7 5 0 0 1 14 0z" fill="#35383a"/>${going(85, 232, 85, 150, '#e0a060', 6)}
    <path d="M160 0H320V250H160Z" fill="#dcc39a"/><path d="M160 0H320V8H160Z" fill="#e9d6b4"/>
    <path d="M160 180L262 96L268 103L160 193Z" fill="#a9783f"/><path d="M160 180L262 96L264.500 99L160 185Z" fill="#c79a5e"/>
    <path d="M256 90L268 98L312 58Q276 62 256 90Z" fill="#7d8b93"/><path d="M264 110L268 98L312 58Q300 92 264 110Z" fill="#5d6c75"/><path d="M256 90Q262 84 272 88L268 98Z" fill="#a9b5ba"/><path d="M280 70l8 7M294 64l3 7M291 88l-7 -4" stroke="#aebabf" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M250 92Q257 86 264 90Q274 95 274 103Q273 112 264 113Q254 114 247 107Q243 99 250 92Z" fill="${BLK}"/><path d="M252 96Q257 91 263 94" stroke="#7a868c" stroke-width="3" fill="none" stroke-linecap="round"/>
    
    ${bar}${tg(80, 22, 'じめんから しみだす', null, null, 12.5)}${T(80, 48, '（あきた など）', 12.5)}
    ${tg(240, 22, 'くろい のりで とめる', 256, 103, 12)}${tg(240, 220, 'じょうもんの やじり', null, null, 12.5)}
    <path d="M300 208L300 80" stroke="${INK}" stroke-width="1.300"/><circle cx="300" cy="78" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`);

  // ========== なかみ ==========
  const heap = (x, y, w, h, a, b2, c, seed) => `<path d="M${x - w} ${y}Q${x - w * 0.5} ${y - h * 0.55} ${x} ${y - h}Q${x + w * 0.5} ${y - h * 0.55} ${x + w} ${y}Z" fill="${a}"/><path d="M${x + w * 0.1} ${y}Q${x + w * 0.2} ${y - h * 0.5} ${x} ${y - h}Q${x + w * 0.5} ${y - h * 0.55} ${x + w} ${y}Z" fill="${b2}"/>${c}`;
  add('rd-asp-mix', '320 246', 'みちにしくアスファルトこんごうぶつは、ほとんどがいしとすな。アスファルトはおもさですうパーセント（4から8パーセントのなかからきめる）', `
    ${bg(246, '#d3e7ed')}${cloud(150, 28, 0.7)}<path d="M0 70Q90 52 180 66T320 60V130H0Z" fill="#a9c79a"/><path d="M0 116H320V246H0Z" fill="#c9b491"/>
    ${shadow(70, 124, 66, 5)}${heap(70, 124, 62, 74, '#aab0ae', '#8d9594', pack(12, 54, 116, 70, 4.5, 7, 38, ['#c6cac6', '#7f898c', '#b7b6ab'], 5, (x, y, r) => y - r * 0.6 > 54 + Math.abs(x - 70) * 1.05))}
    ${shadow(168, 124, 40, 4)}${heap(168, 124, 40, 50, '#e6cd98', '#cfb27c', dots(140, 92, 56, 30, 18, 4, '#b8955e', 2.4))}${shadow(238, 124, 28, 3)}${heap(238, 124, 27, 30, '#ece9e0', '#cfcbc0', '')}
    ${shadow(293, 124, 17, 3)}<path d="M280 98H306V124H280Z" fill="#8d9ca4"/><path d="M298 98H306V124H298Z" fill="#74848c"/><ellipse cx="293" cy="98" rx="13" ry="4.500" fill="${BLK}"/><path d="M284 100v11q3 4 5 0v-10z" fill="${BLK}"/>
    ${tg(70, 40, 'いし', 70, 72, 13)}${tg(168, 62, 'すな', 168, 90, 13)}${tg(232, 40, 'いしの こな', 238, 106, 12.5)}
    ${box(16, 164, 288, 32, '#8a7a5e')}${box(16, 162, 265, 32, '#d8cfb8')}${pack(16, 162, 265, 32, 3.5, 7, 60, GR, 8)}${box(281, 162, 23, 32, BLK)}
    
    ${tg(146, 178, 'いし・すな・いしの こな', null, null, 12.5)}${tg(244, 144, 'アスファルト 4〜8％', 293, 172, 12.5)}
    ${B(150, 216, '9わり いじょうが いしと すな', '', 14)}${T(160, 236, '（おもさで くらべた）', 12)}`);

  add('rd-asp-gaps', '320 256', 'おおきないしのすきまをちいさないしが、そのすきまをすなとこながうめ、くろいアスファルトがぜんたいをくっつける', (() => {
    const big = [[48, 82, 27], [118, 74, 24], [188, 86, 29], [262, 76, 26], [84, 142, 27], [160, 150, 25], [236, 146, 28], [22, 140, 17], [300, 126, 18], [36, 190, 21], [122, 196, 20], [196, 198, 19], [288, 188, 23]];
    const sm = [[84, 98, 8], [150, 104, 10], [118, 112, 9], [226, 106, 9], [152, 60, 7], [222, 62, 7], [84, 58, 7], [122, 166, 8], [196, 128, 7], [196, 166, 9], [66, 178, 8], [84, 194, 9], [158, 190, 9], [240, 190, 11], [270, 162, 7], [50, 124, 8], [276, 112, 8], [54, 158, 6], [12, 108, 8], [310, 82, 9], [11, 170, 6]];
    const R = rng(77), sd = [];
    const near = (x, y, m) => [...big, ...sm].every(q => Math.hypot(q[0] - x, q[1] - y) > q[2] * 1.02 + m);
    for (let k = 0; k < 4000 && sd.length < 150; k++) { const x = 4 + R() * 312, y = 54 + R() * 156; if (near(x, y, 2.2) && sd.every(q => Math.hypot(q[0] - x, q[1] - y) > 4.6)) sd.push([x, y]); }
    const sp = sd.filter(q => q[0] > 225 && q[1] > 62 && q[1] < 110).sort((a, b) => a[1] - b[1])[0];
    const po = ([x, y, r], i, f = 1, dx = 0) => { const m = 7; return 'M' + [...Array(m)].map((_, j) => { const a = i * 0.9 + j / m * 6.283, q = r * f * (j % 2 ? 0.93 : 1.04); return `${n1(x + dx + Math.cos(a) * q)} ${n1(y + dx + Math.sin(a) * q)}`; }).join('L') + 'Z'; };
    const C = ['#a9aeb0', '#b9b3a6', '#8d9599'];
    return `${bg(256, '#d3e7ed')}${town(34, '#b9d1da', [[40, 12], [80, 24], [150, 8], [210, 22], [270, 14], [320, 26]])}<path d="M0 32H320V60H0Z" fill="#a9c79a"/>
    <path d="M0 52Q20 46 48 51T118 47T188 53T262 47T320 50V256H0Z" fill="${BLK}"/>
    ${C.map((c, i) => `<path d="${big.map((q, k) => k % 3 === i ? po(q, k) : '').join('')}" fill="${c}"/>`).join('')}<path d="${big.map((q, k) => po([q[0], q[1], q[2]], k, 0.55, -q[2] * 0.2)).join('')}" fill="${WHITE}" opacity=".22"/>
    <path d="${sm.map((q, k) => po(q, k)).join('')}" fill="#d3a978"/>
    <path d="${sd.map(([x, y]) => `M${Math.round(x)} ${Math.round(y)}h.1`).join('')}" stroke="#f0e2b8" stroke-width="2.800" stroke-linecap="round"/>
    ${tg(56, 20, 'おおきい いし', 48, 76, 12.5)}${tg(166, 20, 'ちいさい いし', 152, 60, 12.5)}${tg(270, 20, 'すなと こな', Math.round(sp[0]), Math.round(sp[1]), 12.5)}
    <path d="M0 214H320V256H0Z" fill="#4b3a30"/>${B(160, 241, 'くろい ところが のり', WHITE, 16)}`;
  })());

  // ========== しきかた ==========
  const thermo = (x, y, s) => `<rect x="${x - 24}" y="${y - 14}" width="48" height="98" rx="10" fill="${WHITE}"/><rect x="${x - 6}" y="${y + 10}" width="12" height="52" rx="6" fill="#dfe6e8"/><path d="M${x + 9} ${y + 18}h6M${x + 9} ${y + 28}h4M${x + 9} ${y + 38}h6M${x + 9} ${y + 48}h4" stroke="#8d9ca4" stroke-width="1.800"/><path d="M${x - 2.500} ${y + 20}h5v46h-5z" fill="${RED}"/><circle cx="${x}" cy="${y + 68}" r="9.500" fill="${RED}"/><circle cx="${x - 3}" cy="${y + 65}" r="2.800" fill="#e8907c"/>${T(x, y + 3, s, 13.5, RED, 'middle', 700)}`;
  const steam = (l, c = WHITE) => `<path d="${l.map(([x, y]) => `M${x} ${y}q5 -6 0 -12t0 -12`).join('')}" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>`;
  add('rd-asp-step-plant', '320 246', '①こうじょうで、いしとアスファルトをねっしてまぜ、165どくらいでダンプカーではこぶ', `
    ${bg(246, '#cfe5ec')}${cloud(200, 26, 0.8)}<path d="M0 176Q100 150 200 164T320 156V200H0Z" fill="#a9c79a"/><path d="M0 188H320V246H0Z" fill="#8a9290"/>
    <path d="M0 190V176L52 60H62L20 190Z" fill="#8d9ca4"/><path d="M4 178L56 62" stroke="#5d6c75" stroke-width="4"/><path d="M12 158h.1M20 140h.1M28 122h.1M36 104h.1M44 86h.1M52 70h.1" stroke="#c6cac6" stroke-width="8" stroke-linecap="round"/>
    <path d="M56 188V56H64V188ZM136 188V56H144V188Z" fill="#74848c"/><path d="M52 34H148V96H52Z" fill="#5f9f7f"/><path d="M118 34H148V96H118Z" fill="#4a8367"/><path d="M52 34H148V41H52Z" fill="#8cc0a4"/><path d="M52 96H148L126 118H74Z" fill="#aab6bc"/><path d="M112 96H148L126 118H108Z" fill="#8d9ca4"/>
    <circle cx="100" cy="70" r="22" fill="#e6ecee"/><circle cx="100" cy="70" r="18.500" fill="#e08a4a"/>${pack(82, 56, 36, 32, 3, 4.500, 11, ['#b7bdbf'], 5, (x, y, r) => Math.hypot(x - 100, y - 70) + r < 18)}<path d="M84 74q8 8 16 0t16 0q-2 14 -16 14.500T84 74Z" fill="${BLK}"/><path d="M90 60A14 14 0 0 1 111 62" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M115 67l-7 -3l6 -5z" fill="${WHITE}"/>
    <path d="M92 118h18v10l3 18h-24l3 -18z" fill="${BLK}"/>
    ${shadow(134, 209, 76, 4)}<path d="M66 150Q100 128 146 150Z" fill="${BLK}"/><path d="M84 144h.1M98 140h.1M112 143h.1M126 146h.1M104 147h.1" stroke="#8d9599" stroke-width="5" stroke-linecap="round"/><path d="M58 150H156L150 186H68Z" fill="#e0884a"/><path d="M58 150H156L155 157H60Z" fill="#eda86f"/><path d="M82 157l3 29M106 157v29M130 157l-2 29" stroke="#c06f35" stroke-width="4"/><path d="M62 186H200V195H62Z" fill="#48555c"/><path d="M160 146H186Q194 147 198 166L202 170V191H160Z" fill="#e5b844"/><path d="M160 178H202V191H160Z" fill="#c4972c"/><path d="M168 151H184Q189 152 192 168H168Z" fill="#dcebee"/>${[82, 106, 182].map(x => `<circle cx="${x}" cy="196" r="12" fill="#2b2f32"/><circle cx="${x}" cy="196" r="5" fill="#b7bdbf"/>`).join('')}
    ${steam([[78, 138], [128, 136], [62, 132]])}${going(212, 182, 246, 182, '#d9753f', 8)}
    ${thermo(284, 76, '165℃')}<path d="M260 118L140 146" stroke="${RED}" stroke-width="1.800" stroke-dasharray="4 4"/>
    ${tg(200, 72, 'プラント', 143, 72, 13)}
    ${band(246, 212, 'まぜて はこぶ', '#48555c', 16)}${num(92, 229, 1)}`);

  add('rd-asp-step-finisher', '320 250', '②アスファルトフィニッシャで、きまったあつさにたいらにしく。150どくらい。110どよりさめるまえにしきおえる', `
    ${bg(250, '#cfe5ec')}${cloud(130, 26, 0.7)}${town(116, '#b9d1da', [[60, 20], [96, 40], [140, 24], [232, 0], [262, 44], [320, 30]])}<path d="M0 114H320V174H0Z" fill="#a9c79a"/>${tree(96, 128, 0.9)}
    ${lay('u', 0, 172, 320, 26, 3)}${box(0, 196, 320, 54, SOIL)}<path d="M126 172H320V175H126Z" fill="#efe8d8"/>
    <path d="M0 158H122V172H0Z" fill="${BLK}"/><path d="M0 158H122V161H0Z" fill="#7a868c"/>${dots(0, 162, 122, 10, 34, 5, '#8d9599', 3)}${steam([[20, 152], [48, 154], [76, 152]])}
    ${shadow(186, 173, 74, 4)}<path d="M112 150H134V172H112Z" fill="#74848c"/><path d="M106 146H134V153H106Z" fill="#aab6bc"/><path d="M112 172L122 158V150H112Z" fill="#48555c"/>
    <path d="M132 118H222V156H132Z" fill="#e5b844"/><path d="M132 142H222V156H132Z" fill="#c4972c"/><path d="M132 118H222V123H132Z" fill="#f2cf6b"/><path d="M150 128h26M150 134h26" stroke="#a97d20" stroke-width="2.500"/>
    <path d="M140 74H198V79H140Z" fill="#c4972c"/><path d="M146 79h4v40h-4zM188 79h4v40h-4z" fill="#8a7a69"/>${at(170, 131, 0, 1.15, person(0, 0, 1, { legs: false, top: '#4f7fa8' }) + '<path d="M-9.600 -34.500Q-9.800 -43 0 -43T9.600 -34.500Z" fill="#fffdf8"/>')}<path d="M132 118H222V123H132Z" fill="#f2cf6b"/>
    <path d="M218 128H264L256 158H222Z" fill="#8d9ca4"/><path d="M218 128H264L262 134H220Z" fill="#c3cdd1"/><path d="M222 128Q242 110 262 128Z" fill="${BLK}"/><path d="M232 124h.1M243 120h.1M252 125h.1" stroke="#8d9599" stroke-width="4.500" stroke-linecap="round"/>
    <rect x="138" y="152" width="96" height="21" rx="10.500" fill="#2b2f32"/><path d="M150 162.500h.1M168 162.500h.1M186 162.500h.1M204 162.500h.1M222 162.500h.1" stroke="#8d9ca4" stroke-width="12" stroke-linecap="round"/>
    ${thermo(32, 22, '150℃')}<path d="M36 100L44 160" stroke="${RED}" stroke-width="1.800" stroke-dasharray="4 4"/>
    ${going(266, 86, 306, 86, '#d9753f', 8)}${tg(284, 64, 'すすむ', null, null, 13)}${tg(56, 186, 'たいらに しく', 98, 166, 12.5)}
    <path d="M0 202H320V250H0Z" fill="#48555c"/>${B(172, 222, 'フィニッシャで しく', WHITE, 16)}${num(76, 217, 2)}${T(160, 242, '110どより さめる まえに しきおえる', 12.5, '#ffe9a8')}`);
})();
