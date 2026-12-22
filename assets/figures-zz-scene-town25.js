// 場面の図：まちのなか その25（てんじブロック・おうだんほどう・しろい せんの とりょう）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, next, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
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
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ROAD = '#6f7b82', YEL = '#eebf3f';
  const carT = (x, y, s, c, d, r = 0) => at(x, y, r, s, `<rect x="-10" y="-20" width="24" height="44" rx="7" fill="${INK}" opacity=".18"/><path d="M-13 -9h26v3h-26z" fill="${d}"/><rect x="-11" y="-22" width="22" height="44" rx="6.500" fill="${c}"/><path d="M5 -22Q11 -22 11 -15.500V15.500Q11 22 5 22Z" fill="${d}"/><path d="M-8.500 -10Q0 -14 8.500 -10L7 -3H-7Z" fill="#dcebee"/><path d="M-7 12H7L8.500 17Q0 19 -8.500 17Z" fill="#bcd3da"/><path d="M-9 -21h5v2.500h-5zM4 -21h5v2.500h-5z" fill="#fbeeb4"/>`);
  const pd = (P, vy, yb, x, w, y0, D, c = WHITE, o = 0, y1 = 999) => { let d = ''; const H = yb - vy, Y = z => vy + H / (1 + z); for (let i = 0; i < 40; i++) { const a = Math.min(Y(o + i * D), y1), b = Math.max(Y(o + i * D + D / 2), y0); if (a <= y0) break; if (b >= a) continue; d += `M${P.p(x - w, a)} ${n1(a)}L${P.p(x + w, a)} ${n1(a)}L${P.p(x + w, b)} ${n1(b)}L${P.p(x - w, b)} ${n1(b)}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const vbar = h => `<path d="M158.500 0h3v${h}h-3z" fill="${WHITE}"/>`;
  const nx = y => `<circle cx="160" cy="${y}" r="11" fill="${WHITE}"/>${next(157, y, '#d9753f')}`;
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };
  const cone = (x, y, s) => at(x, y, 0, s, '<path d="M-10 -2L-2.500 -26H2.500L10 -2Z" fill="#e07b3c"/><path d="M-5.500 -16H5.500L7.500 -9.500H-7.500Z" fill="#fffdf8"/><path d="M-13 -3h26v4h-26z" fill="#b85a26"/>');
  const wk = (x, y, s, o = {}) => man(x, y, s, { top: '#e0a23c', bottom: '#4f5d6e', ...o }).replace(/<\/g>(<path[^>]*\/><circle[^>]*\/><\/g>)(.*)$/, '<path d="M-10 -4Q-9.500 -13 0 -13T9.500 -5L12.500 -3.500Z" fill="#f2cf6b"/><path d="M-10 -4L-9 -8H10L12.500 -3.500Z" fill="#d9ae3e"/></g>$1$2');
  const bar = (x, y, w) => `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${w - 2}" rx="2" fill="#eebb3c"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k + 2)} ${n1(y + w * 0.14)}V${n1(y + w * 0.86)}`).join('')}" stroke="#c18f22" stroke-width="${n1(w * 0.11)}" stroke-linecap="round"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k)} ${n1(y + w * 0.14)}V${n1(y + w * 0.85)}`).join('')}" stroke="#ffdc7e" stroke-width="${n1(w * 0.1)}" stroke-linecap="round"/>`;
  const YB = ['#eebb3c', '#c18f22', '#ffdc7e', '#c99a2a'];
  // てんの ブロック（うえから。ひだり うえが (x, y)、いっぺん w、1れつ n こ）
  const dotB = (x, y, w, n = 5, k = 0.5, c = YB) => { const d = w / n, r = n1(d * k), row = o => [...Array(n)].map((_, i) => `M${n1(x + d / 2)} ${n1(y + d * (i + 0.5) + o)}h${n1(d * (n - 1) + 0.3)}`).join(''); return `<rect x="${n1(x + 0.8)}" y="${n1(y + 0.8)}" width="${n1(w - 1.6)}" height="${n1(w - 1.6)}" rx="1.500" fill="${c[0]}"/><path d="${row(w * 0.03)}" stroke="${c[1]}" stroke-width="${n1(r * 1.12)}" stroke-linecap="round" stroke-dasharray="0 ${d.toFixed(2)}"/><path d="${row(0)}" stroke="${c[2]}" stroke-width="${r}" stroke-linecap="round" stroke-dasharray="0 ${d.toFixed(2)}"/>`; };
  const barH = (x, y, w) => at(x, n1(y + w), -90, 1, bar(0, 0, w));
  // 遠近の ブロック。z0 から z1、D が 1まいの おくゆき。line なら せん
  const strip = (P, vy, yb, a, b, z0, z1, D, line, c = YB) => {
    const H = yb - vy, Y = z => vy + H / (1 + z), q = (x0, x1, m, n) => { const y0 = Y(m), y1 = Y(n); return `M${P.p(x0, y0)} ${n1(y0)}L${P.p(x1, y0)} ${n1(y0)}L${P.p(x1, y1)} ${n1(y1)}L${P.p(x0, y1)} ${n1(y1)}Z`; };
    let base = '', lo = '', hi = '', dts = ''; const w = b - a;
    for (let z = z0; z < z1 - 0.001; z += D) {
      base += q(a + w * 0.01, b - w * 0.01, z + D * 0.02, z + D * 0.97);
      if (line) for (const k of [0.14, 0.38, 0.62, 0.86]) { lo += q(a + w * (k - 0.055), a + w * (k + 0.08), z + D * 0.1, z + D * 0.88); hi += q(a + w * (k - 0.06), a + w * (k + 0.045), z + D * 0.12, z + D * 0.88); }
      else for (let j = 0; j < 5; j++) { const y = Y(z + D * (0.1 + j * 0.2)), s = (y - vy) / H, d = w * s / 5, x = P.p(a + w / 10, y); for (const [o, cc, k] of [[0.09, c[1], 0.6], [0, c[2], 0.5]]) dts += `<path d="M${x} ${n1(y + d * o)}h${n1(d * 4 + 0.3)}" stroke="${cc}" stroke-width="${n1(d * k)}" stroke-dasharray="0 ${d.toFixed(2)}" stroke-linecap="round"/>`; }
    }
    return `<path d="${q(a, b, z0, z1)}" fill="${c[3]}"/><path d="${base}" fill="${c[0]}"/>` + (line ? `<path d="${lo}" fill="${c[1]}"/><path d="${hi}" fill="${c[2]}"/>` : dts);
  };
  // うしろむきの ひと
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  // めの みえない ひとの めがね（kid の あたまに あわせる）と つえ
  const CANE = (x0, y0, x1, y1, w = 4) => { const p = k => `${n1(x0 + (x1 - x0) * k)} ${n1(y0 + (y1 - y0) * k)}`; return `<path d="M${p(0)}L${p(1)}" stroke="${WHITE}" stroke-width="${w}" stroke-linecap="round"/><path d="M${p(0.8)}L${p(1)}" stroke="#d0533f" stroke-width="${w}" stroke-linecap="round"/><path d="M${p(-0.04)}L${p(0.12)}" stroke="#3a4043" stroke-width="${n1(w * 1.25)}" stroke-linecap="round"/>`; };
  const blind = (x, y, s, cane, o = {}) => { const f = o.flip || 1, X = v => n1(x + v * s * f), Yy = v => n1(y - 19 * s + v * s), h = [11, -7]; return man(x, y, s, { top: '#5f97c4', bottom: '#4a5a70', armF: [[1, -13], [-4, -7], [-7, -2]], armN: [[0, -13], [5, -8], h], ...WALK, ...o }) + CANE(X(h[0]), Yy(h[1]), cane[0], cane[1], n1(s * 2)) + `<circle cx="${X(h[0])}" cy="${Yy(h[1])}" r="${n1(s * 2.3)}" fill="#f3cfae"/><path d="M${X(4.2)} ${Yy(-26.8)}H${X(9)}L${X(8)} ${Yy(-23.8)}H${X(5)}ZM${X(0)} ${Yy(-26.4)}H${X(5)}V${Yy(-25.6)}H${X(0)}Z" fill="#3a4043"/>`; };
  const shoes = (x, y, s, c = ['#4f6f8c', '#7f9db6', '#3c5670'], r = 0) => at(x, y, r, s, `<ellipse cx="2" cy="10" rx="34" ry="32" fill="${INK}" opacity=".2"/>${[[-1, -17, 0], [1, 17, 0]].map(([f, a, b]) => `<g transform="translate(${a} ${b}) scale(${f} 1)"><path d="M-8 36Q-13 24 -11 6Q-10 -20 0 -22Q12 -20 13 2Q13 24 9 36Q1 41 -8 36Z" fill="${c[0]}"/><path d="M-8 -6Q0 -18 9 -6Q2 -12 -8 -6Z" fill="${c[1]}"/><path d="M-6 2H8M-6 9H8" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/><path d="M-9 20Q0 12 10 20L9 36Q1 41 -8 36Z" fill="${c[2]}"/></g>`).join('')}`);
  const PAV = '#ddd0b6', PAVD = '#c9b998', CURB = '#b3a98f';

  // ========== てんじブロック（つづき） ==========
  {
    // かいだん：てまえから みあげる
    const st = [0, 1, 2, 3, 4].map(i => { const y = 74 + i * 19, a = 240 - 46 - i * 4, b = 240 + 46 + i * 4; return box(a, y, b - a, 7, '#efe6d0') + box(a, y + 7, b - a, 12, i % 2 ? '#a8a08c' : '#b0a894'); }).join('');
    add('tb-dot', '320 250', 'てんの ブロックは「あぶない ところや もくてきち。ここで とまって きを つける」。おうだんほどうの てまえや かいだんの うえと した', `
    ${bg(250, PAV)}${box(0, 0, 160, 102, '#6f7b82')}<path d="${[38, 54, 70, 86].map(y => `M34 ${y}h92v8h-92z`).join('')}" fill="${WHITE}"/>${box(0, 100, 160, 8, CURB)}${box(0, 100, 160, 3, '#d8d0bd')}<path d="M0 166H160M18 108V214M142 108V214" stroke="${PAVD}" stroke-width="1.500"/>
    ${dotB(40, 110, 40)}${dotB(80, 110, 40)}${[150, 190].map(y => bar(60, y, 40)).join('')}${shoes(80, 164, 0.78)}
    ${box(160, 0, 160, 250, '#e7dcc6')}${box(160, 34, 160, 42, '#d6cab0')}${box(160, 30, 160, 5, '#c3b594')}${st}<path d="M160 34H194V74L174 169V250H160ZM320 34H286V74L306 169V250H320Z" fill="#c9d6d6"/><path d="M194 40V74L174 169H168L189 72V40ZM286 40V74L306 169H312L291 72V40Z" fill="#a9b9ba"/><path d="M190 58L166 150M290 58L314 150" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
    <path d="M174 169H306V250H174Z" fill="#cbbd9d"/>${[198, 215, 232, 249, 266].map(x => dotB(x - 1, 50, 17, 4, 0.55)).join('')}${[186, 213, 240, 267].map(x => dotB(x, 177, 27)).join('')}
    ${tg(80, 19, 'おうだんほどうの てまえ', null, null, 11.5)}${tg(240, 19, 'かいだんの うえと した', null, null, 12)}<path d="M158.500 0h3v216h-3z" fill="${WHITE}"/>
    ${band(250, 214, 'てんは「とまって きを つける」', '#8a6420', 16)}`);
  }

  {
    const vy = 30, yb = 218, P = PV(230, vy, yb);
    add('tb-path', '320 250', 'せんを たどって すすみ、てんで とまると、そのさきに おうだんほどうが ある', `
    ${bg(250, '#dcebee')}${cloud(40, 20, 0.7)}${town(76, '#c3d8de', [[60, 30], [96, 48], [150, 26], [214, 38], [270, 54], [320, 32]])}${house(8, 76, 44, 30, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(74, 78, 0.9)}${tree(120, 77, 0.8)}${tree(292, 78, 1)}${box(0, 74, 320, 12, '#d8caae')}${box(0, 84, 320, 3, CURB)}
    ${box(0, 87, 320, 60, ROAD)}<path d="M0 113h136M232 113h88" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="16 10"/>${P.g(0, 170, 89, 145, WHITE, 0.125, 0.52)}
    ${box(0, 146, 320, 72, PAV)}${box(0, 146, 320, 5, CURB)}<path d="M0 178H320" stroke="${PAVD}" stroke-width="1.500"/>${P.s(-60, -57, 151, 218, PAVD)}${P.s(240, 243, 151, 218, PAVD)}${P.s(330, 333, 151, 218, PAVD)}
    ${strip(P, vy, yb, 52, 118, 0, 0.36, 0.18, 1)}${strip(P, vy, yb, 28, 142, 0.36, 0.54, 0.18)}${P.s(52, 118, 77, 84, YB[0])}
    ${car(276, 143, 1.05, '#c9634e', '#9f4536', -1)}<path d="M216 121L230 146" stroke="${WHITE}" stroke-width="4"/>
    ${shadow(84, 213, 22, 4)}${CANE(98, 188, 122, 176, 3)}${back(82, 213, 1.7, { arm: [[-8.6, -13.5], [9.500, -15]] })}
    ${tg(36, 186, 'すすむ', null, null, 13)}${tg(208, 170, 'とまる', 160, 160, 13)}${tg(196, 60, 'おうだんほどう', 190, 107, 13)}
    ${band(250, 218, 'せんで すすむ、てんで とまる', '#36506b', 16)}`);
  }

  {
    const G = ['#b3b1a6', '#a5a398', '#bcbab0', '#a5a398'], half = (vx, c) => { const P = PV(vx, 46, 210); return strip(P, 46, 210, vx - 34, vx + 34, 0, 1.75, 0.35, 1, c); };
    add('tb-yellow', '320 246', 'きいろなのは、まわりの みちとの あかるさの ちがいを おおきくして、みえにくい ひとにも みえるように する ため', `
    ${bg(246, '#dcebee')}${town(102, '#c3d8de', [[34, 40], [70, 58], [116, 34], [160, 50], [196, 40], [226, 60], [280, 34], [320, 52]])}${box(0, 98, 320, 10, '#94bb83')}${tree(22, 106, 1.1)}${tree(138, 106, 1)}${tree(184, 106, 1.1)}${tree(300, 106, 1)}
    ${box(0, 105, 320, 110, '#b6b4aa')}<path d="M0 128H320M0 162H320M34 105L-34 211M126 105L194 211M194 105L126 211M286 105L354 211" stroke="#a9a79c" stroke-width="1.500"/>${half(80, G)}${half(240, YB)}
    ${[[30, 'M-1.800 -27L1.800 -27'], [290, 'M-2.400 -28Q0 -25.400 2.400 -28']].map(([x, m], i) => shadow(x, 188, 18, 3) + person(x, 188, 1.6, { top: i ? '#5f9f7f' : '#5f9f7f', bottom: '#4f6f8c', long: true, mouth: m }) + `<path d="M${x - 9} 139.500a4.200 4.200 0 1 0 8.400 0a4.200 4.200 0 1 0 -8.400 0M${x + 0.6} 139.500a4.200 4.200 0 1 0 8.400 0a4.200 4.200 0 1 0 -8.400 0" stroke="#4a4043" stroke-width="1.300" fill="${WHITE}" fill-opacity=".35"/>`).join('')}
    ${tg(56, 104, 'どこ？', null, null, 14)}${tg(270, 104, 'あった', null, null, 14)}
    ${ngm(22, 22, 13)}${ok(298, 22, 13)}${tg(160, 22, 'まわりの みちと くらべる', null, null, 13)}
    ${cap2(246, 210, 'まわりと おなじ いろ', 'きいろ：よく みえる', '#66645a', '#8a6420', 14)}<path d="M158.500 40h3v206h-3z" fill="${WHITE}"/>`);
  }

  {
    const OLD = ['#d9b458', '#b08a34', '#ecd08a', '#a98635'];
    add('tb-jis', '320 246', '2001ねんに、でこぼこの かたちや おおきさが きまりで そろえられた。まえは かたちが まちまちだった', `
    ${bg(246, '#c4bca8')}${box(160, 0, 160, 246, PAV)}<path d="M0 76H20M140 76H160M0 134H20M140 134H160M80 40V46M80 170V204M300 134H320M300 76H320M160 76H180M160 134H180M240 40V46" stroke="#aaa189" stroke-width="1.800"/>
    ${box(16, 44, 128, 128, '#8f7a45')}${dotB(18, 46, 62, 6, 0.42, OLD)}${dotB(80, 46, 62, 3, 0.7, OLD)}${dotB(18, 108, 62, 4, 0.36, OLD)}<g transform="translate(80 108)"><rect x="1" y="1" width="60" height="60" rx="2" fill="${OLD[0]}"/><path d="${[0, 1, 2, 3].map(i => `M${7 + (i % 2) * 5} ${10 + i * 14}`.concat([0, 1, 2].map(j => `m${j ? 9 : 0} 0h8`).join(''))).join('')}" stroke="${OLD[1]}" stroke-width="8" stroke-linecap="round" transform="translate(1 1.500)"/><path d="${[0, 1, 2, 3].map(i => `M${7 + (i % 2) * 5} ${10 + i * 14}`.concat([0, 1, 2].map(j => `m${j ? 9 : 0} 0h8`).join(''))).join('')}" stroke="${OLD[2]}" stroke-width="7" stroke-linecap="round"/></g><path d="M54 170L62 150L56 138M118 46L124 60" stroke="#8a6f35" stroke-width="1.500" fill="none"/>
    ${box(176, 44, 128, 128, YB[3])}${[[178, 46], [240, 46], [178, 108], [240, 108]].map(([x, y]) => dotB(x, y, 62)).join('')}
    <path d="M176 179h128v18h-128z" fill="${INK}" opacity=".18" transform="translate(2 3)"/>${box(176, 178, 128, 18, '#e2b98a')}${box(176, 191, 128, 5, '#c39664')}<path d="${[...Array(21)].map((_, i) => `M${n1(178 + i * 6.2)} 178v${i % 5 ? 5 : 9}`).join('')}" stroke="#6b4a33" stroke-width="1.200"/>
    ${nx(108)}${tg(80, 22, 'まえ：まちまち', null, null, 13.5)}${tg(240, 22, 'いま：おなじ かたち', null, null, 13.5)}
    ${band(246, 210, '2001ねんに きまりで そろえた', '#8a6420', 16)}`);
  }

  {
    const vy = 62, yb = 214, P = PV(204, vy, yb);
    add('tb-inner', '320 250', 'えきの ホームには、てんの ブロックの うちがわに 1ぽん せんを たした ブロックが ある。せんの ある ほうが ホームの うちがわ', `
    ${bg(250, '#cfe5ec')}${cloud(270, 24, 0.7)}${town(80, '#bcd2d8', [[160, 0], [200, 24], [236, 40], [274, 22], [320, 34]])}${box(180, 74, 140, 12, '#94bb83')}
    <path d="M196 78H320V214H216Z" fill="#a3937e"/>${dots(238, 120, 80, 90, 22, 7, '#8d7e6a', 3.5)}${[0.2, 0.5, 0.9, 1.5, 2.3, 3.6].map(z => { const y = vy + 152 / (1 + z); return `<path d="M${P.p(236, y)} ${n1(y)}H${Math.min(P.p(360, y), 330)}" stroke="#7b624b" stroke-width="${n1(11 / (1 + z))}"/>`; }).join('')}${P.s(254, 262, 74, 214, '#dfe5e6')}${P.s(262, 266, 74, 214, '#6a7478')}${P.s(326, 334, 74, 214, '#dfe5e6')}
    <path d="M205 103V74Q205 66 213 66H235Q243 66 243 74V103Q243 106 240 106H208Q205 106 205 103Z" fill="#e9ece8"/><path d="M205 92H243V103Q243 106 240 106H208Q205 106 205 103Z" fill="#4f9a74"/><path d="M209 72H239V86H209Z" fill="#46565e"/><path d="M222.500 72h3v14h-3z" fill="#e9ece8"/><circle cx="211" cy="97" r="2.300" fill="#fbeeb4"/><circle cx="237" cy="97" r="2.300" fill="#fbeeb4"/>
    <path d="M0 78H200L218 214H0Z" fill="${PAV}"/>${P.s(208, 218, 76, 214, WHITE)}${P.s(218, 230, 76, 214, '#7d7568')}<path d="M0 104H197M0 144H200M150 78L0 176" stroke="${PAVD}" stroke-width="1.500"/>
    <path d="M0 0H176L190 58H0Z" fill="#8fa3a8"/><path d="M0 0H60L172 58H0Z" fill="#a9bbbe"/><path d="M128 50h8v52h-8z" fill="#7d8b92"/><path d="M52 40h12v104h-12z" fill="#7d8b92"/><path d="M58 40h6v104h-6z" fill="#65737a"/>
    ${P.s(96, 190, 78, 116, '#dcae42')}${strip(P, vy, yb, 96, 190, 0, 1.8, 0.45)}
    ${P.s(66, 96, 76, 214, YB[0])}${P.s(76, 88, 78, 214, YB[1])}${P.s(75, 85, 78, 214, YB[2])}
    ${shadow(36, 206, 20, 4)}${person(36, 206, 1.75, { top: '#e0b040', bottom: '#4f6f8c', long: true })}
    ${going(118, 122, 74, 122, '#2f8f6b', 8)}${tg(76, 97, 'うちがわ', null, null, 13.5)}
    ${tg(94, 160, 'せん', 116, 170, 13.5)}${tg(276, 194, 'てん', 170, 182, 13.5)}${tg(278, 140, 'せんろ', null, null, 13.5)}
    ${band(250, 214, 'せんの ある ほうが ホームの うちがわ', '#36506b', 15)}`);
  }

  add('tb-miyake', '320 256', 'みやけ せいいちさんは、しろい つえで あるく ともだちを みて「あんぜんに あるける めじるしを つくりたい」と かんがえ、1965ねんに てんじブロックを かんがえた', `
    ${bg(256, '#efe0c0')}${town(150, '#dcc79c', [[60, 60], [100, 40], [220, 54], [262, 78], [320, 58]])}${house(196, 158, 70, 48, '#d8bd8d', '#6b7276', '#bd9f70')}${house(276, 158, 60, 40, '#cfae7c', '#8f6a52', '#b39262')}<path d="M184 60h5v98h-5z" fill="#8a6449"/><path d="M174 68h25v4h-25z" fill="#6b4a35"/><path d="M0 60Q90 76 176 70M198 70Q260 82 320 66" stroke="#8a7a62" stroke-width="1.300" fill="none"/>
    ${box(0, 156, 320, 66, '#cdb78f')}${box(0, 156, 320, 4, '#b39c72')}${dots(4, 168, 312, 48, 20, 12, '#b9a279', 3.5)}
    ${shadow(70, 214, 26, 4)}${man(70, 214, 1.95, { top: '#6f8f73', bottom: '#5a4a3c', hair: '#3f362f', head: -4, armN: [[0, -13], [6, -9], [8, -17]] })}
    ${shadow(218, 214, 28, 4)}${blind(212, 214, 1.95, [270, 213], { top: '#5f97c4' })}
    <circle cx="98" cy="118" r="4.500" fill="${WHITE}"/><circle cx="108" cy="104" r="6.500" fill="${WHITE}"/><rect x="84" y="12" width="228" height="80" rx="26" fill="${WHITE}"/>${dotB(98, 27, 50)}${T(230, 47, 'あんぜんに あるける', 14)}${T(230, 70, 'めじるしを つくりたい', 14)}
    ${yr(44, 28, '1965ねん', 14)}
    ${box(0, 222, 320, 34, '#6b4a33')}${B(92, 244.5, 'みやけ せいいちさん', WHITE, 15)}${B(250, 244.5, 'ともだち', WHITE, 15)}`);

  {
    const W = 150, G = i => [[7, 8], [163, 8], [7, 168], [163, 168]][i], roadY = 58;
    // よこむきの こうさてん
    const pic = [
      `${box(0, 0, W, 100, '#ecd9b4')}${box(0, 62, W, 38, '#b98a5e')}${box(0, 62, W, 4, '#d3a678')}${box(96, 10, 40, 34, '#cfe3ea')}<path d="M94 8h44v38h-44zM98 12v30h36V12zM115 12h3v30h-3z" fill="#8a6449" fill-rule="evenodd"/>${man(38, 92, 1.35, { top: '#6f8f73', bottom: '#5a4a3c', hair: '#3f362f', head: 10, armN: [[0, -13], [9, -9], [17, -11]] })}${box(0, 74, W, 26, '#b98a5e')}${box(0, 74, W, 4, '#d3a678')}<path d="M56 74L64 52H98L94 74Z" fill="${WHITE}"/>${at(63, 55, 0, 1, dotB(6, 0, 18, 4))}<path d="M62 58L70 44" stroke="#c9634e" stroke-width="3" stroke-linecap="round"/>${dotB(106, 58, 16, 4)}`,
      `${box(0, 0, W, 100, '#dcebee')}${cloud(116, 14, 0.5)}<path d="M0 46L34 26L76 44L112 30L150 44V60H0Z" fill="#94b59d"/>${house(6, 52, 32, 22, '#d8bd8d', '#6b7276', '#bd9f70')}${tree(134, 54, 0.8)}${box(0, 50, W, 24, ROAD)}<path d="M52 53h46M50 60h50M48 67h54" stroke="${WHITE}" stroke-width="3.500"/>${box(0, 72, W, 28, PAV)}${box(0, 72, W, 3, CURB)}${[51, 67, 83].map(x => dotB(x, 77, 16, 4)).join('')}${shadow(38, 94, 11, 2)}${blind(36, 94, 1.05, [58, 88])}`,
      `${box(0, 0, W, 100, PAV)}<path d="M0 50H18M132 50H150M75 0V8M75 92V100" stroke="${PAVD}" stroke-width="1.500"/>${box(16, 8, 118, 84, YB[3])}${dotB(17, 9, 41)}${dotB(17, 50, 41)}${bar(58, 9, 41)}${bar(58, 50, 41)}<g transform="translate(108 0)">${box(0, 8, 26, 84, '#e2b98a')}${box(21, 8, 5, 84, '#c39664')}<path d="${[...Array(14)].map((_, i) => `M0 ${12 + i * 6}h${i % 4 ? 6 : 11}`).join('')}" stroke="#6b4a33" stroke-width="1.300"/></g>`,
      `${box(0, 0, W, 100, '#dcebee')}${cloud(30, 14, 0.5)}${house(84, 50, 60, 34, '#fbf1d9', '#5f9f7f', '#e2cfa8')}${tree(14, 52, 1)}${tree(66, 52, 0.8)}${box(0, 48, W, 52, PAV)}${box(0, 48, W, 3, CURB)}${[0, 25, 50, 75, 100, 125].map(x => barH(x, 72, 25)).join('')}${shadow(44, 76, 11, 2)}${man(40, 76, 1.05, { top: '#e0b040', head: 14, happy: true, armN: [[0, -13], [7, -9], [13, -6]] })}<path d="M50 40L66 80" stroke="#a97b55" stroke-width="2.600" stroke-linecap="round"/><path d="M62 77L72 73L75 84L62 88Z" fill="#d9a066"/>${shadow(116, 76, 11, 2)}${man(120, 76, 1.05, { flip: -1, long: true, top: '#c9634e', head: 14, happy: true, armN: [[0, -13], [7, -9], [13, -6]] })}<path d="M110 40L94 80" stroke="#a97b55" stroke-width="2.600" stroke-linecap="round"/><path d="M98 77L88 73L85 84L98 88Z" fill="#d9a066"/>`];
    const txt = [['1965ねん', 'みやけ せいいちさんが', 'かんがえる'], ['1967ねん 3がつ18にち', 'おかやまの こうさてん', 'せかいで はじめて しく'], ['2001ねん', 'でこぼこの かたちを', 'きまりで そろえる'], ['3がつ18にちは', 'てんじブロックの ひ', '']];
    add('tb-history', '320 322', 'てんじブロックのれきし。1965ねんにみやけせいいちさんがかんがえ、1967ねん3がつ18にちにおかやまのこうさてんにせかいではじめてしかれた。2001ねんにかたちをそろえた。3がつ18にちはてんじブロックのひ', `
    ${bg(322, '#e6d5b0')}${box(0, 160, 320, 162, '#d5e0d0')}<clipPath id="tb-history-c"><rect width="${W}" height="98" rx="9"/></clipPath>
    ${pic.map((p, i) => { const [x, y] = G(i); return `<g transform="translate(${x} ${y})"><g clip-path="url(#tb-history-c)">${p}</g>${B(75, 115, txt[i][0], '#a34a38', 14)}${T(75, 131, txt[i][1], 12.5)}${txt[i][2] ? T(75, 146, txt[i][2], 12.5) : ''}</g>`; }).join('')}
    ${[[160, 57], [160, 217]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${WHITE}"/>${next(157.5, y)}`).join('')}`);
  }

  // よこに のびる ブロックの おび（ななめ うえから。y0 の たかさから 26）
  const slant = (us, dt = []) => { const X = (u, v) => n1(u + (164 - v) * 0.5), dd = u => dt.includes(u), ln = us.filter(u => !dd(u)); return `<path d="${us.map(u => `M${X(u, 164)} 164h50l-15 30h-50z`).join('')}" fill="${YB[0]}"/>` + [[1.5, YB[1], 4], [-0.5, YB[2], 3.5]].map(([d, c, w]) => `<path d="${[169, 176, 183, 190].map(v => ln.map(u => `M${X(u + 7, v)} ${v + d}h36`).join('')).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + (dt.length ? `<path d="${[168, 174, 180, 186, 191].map(v => dt.map(u => `M${X(u + 7, v)} ${v + d}h36.1`).join('')).join('')}" stroke="${c}" stroke-width="${w + 1}" stroke-linecap="round" stroke-dasharray="0 9"/>` : '')).join(''); };

  add('tb-dont', '320 252', 'てんじブロックの うえで たちどまったり、じてんしゃや にもつを おいたり しない。つまずいて とても あぶない', `
    ${bg(252, '#dcebee')}${box(0, 30, 320, 112, '#e2d3b4')}${box(0, 24, 320, 8, '#9f7a5a')}${[14, 92, 170, 248].map((x, i) => box(x, 52, 60, 54, '#a9d0de') + `<path d="M${x} 52h60L${x + 24} 106H${x}Z" fill="${WHITE}" opacity=".22"/>`).join('')}${box(0, 120, 320, 18, '#c9b28a')}
    ${box(0, 136, 320, 82, PAV)}${box(0, 136, 320, 3, '#c4b594')}<path d="M0 154H320M52 139L12 218M132 139L92 218M212 139L172 218M292 139L252 218" stroke="${PAVD}" stroke-width="1.500"/>${slant([-40, 12, 64, 116, 168, 220, 272, 324])}
    ${shadow(40, 184, 20, 3)}${blind(34, 183, 1.65, [84, 184])}
    ${shadow(142, 184, 40, 4)}<circle cx="116" cy="165" r="18" fill="none" stroke="${INK}" stroke-width="3.500"/><circle cx="166" cy="165" r="18" fill="none" stroke="${INK}" stroke-width="3.500"/><path d="M116 147V183M98 165H134M103 152L129 178M129 152L103 178M166 147V183M148 165H184M153 152L179 178M179 152L153 178" stroke="#aab4b7" stroke-width=".9"/><path d="M116 165L126 138H156L138 165ZM126 138L138 165M156 138L166 165M154 132L156 138M126 138L123 130" stroke="#c9634e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M116 129Q123 126 131 129" stroke="#4a4038" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M154 132Q156 127 164 128" stroke="#5d6c75" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M160 134h16v11h-14z" fill="#d9b27a"/>
    ${shadow(216, 186, 22, 3)}${box(198, 154, 36, 30, '#c9985c')}<path d="M198 154L205 146H241L234 154Z" fill="#dcb27a"/><path d="M234 154L241 146V176L234 184Z" fill="#a97b45"/>${box(212, 154, 8, 30, '#e8d3a8')}
    ${shadow(284, 187, 18, 3)}${person(284, 186, 1.75, { top: '#5f9f7f', bottom: '#5a4a3c', long: true })}
    ${ngm(141, 112, 12)}${ngm(219, 128, 12)}${ngm(284, 100, 12)}
    ${tg(141, 86, 'じてんしゃ', null, null, 12.5)}${tg(219, 103, 'にもつ', null, null, 12.5)}${tg(284, 76, 'とまる', null, null, 12.5)}${tg(42, 74, 'あぶない', null, null, 13.5, '#a34a38')}
    ${band(252, 218, 'うえに おかない、とまらない', '#8f3b30', 16)}`);

  {
    const cards = [
      `${box(0, 0, 92, 50, ROAD)}${box(0, 0, 92, 9, '#94bb83')}<path d="M34 14h24M31 21.500h30M28 29.500h36M25 38h42M22 47h48" stroke="${WHITE}" stroke-width="4"/>`,
      `${box(0, 0, 92, 50, '#d9e3e0')}${[0, 1, 2, 3, 4].map(i => box(24 - i * 3, i * 10, 44 + i * 6, 4, '#f4ecd8') + box(24 - i * 3, i * 10 + 4, 44 + i * 6, 6, '#a8a08c')).join('')}`,
      `${box(0, 0, 92, 50, '#e9dcc2')}${box(0, 38, 92, 12, '#c9b998')}${[6, 36, 66].map(x => box(x, 18, 18, 26, '#7d8b92') + box(x, 18, 18, 5, '#a9b7bb') + box(x + 4, 27, 10, 6, '#5f9fc4')).join('')}<path d="M24 30h9M57 30h9" stroke="#d9753f" stroke-width="4"/>`];
    add('tb-look', '320 262', 'えきや ほどうで、せんの ブロックが てんの ブロックに かわる ところを さがし、その さきに なにが あるか みる。ブロックの うえでは とまらない', `
    ${bg(262, '#cfe0d6')}<clipPath id="tb-look-c"><rect width="92" height="50" rx="8"/></clipPath>${tg(160, 18, 'てんの さきに なにが ある？', null, null, 14)}
    ${cards.map((c, i) => `<rect x="${6 + i * 104}" y="34" width="100" height="78" rx="11" fill="${WHITE}"/><g transform="translate(${10 + i * 104} 37)"><g clip-path="url(#tb-look-c)">${c}</g></g>${T(56 + i * 104, 104, ['おうだんほどう？', 'かいだん？', 'かいさつ？'][i], 11.5)}`).join('')}
    ${box(0, 136, 320, 92, PAV)}${box(0, 136, 320, 3, '#b9c9bd')}<path d="M0 154H320M52 139L8 228M132 139L88 228M212 139L168 228M292 139L248 228M0 212H320" stroke="${PAVD}" stroke-width="1.500"/>${slant([-40, 12, 64, 116, 168, 220], [168, 220])}
    <ellipse cx="160" cy="179" rx="36" ry="23" fill="none" stroke="#d0533f" stroke-width="4"/>
    ${shadow(60, 222, 20, 3.500)}${man(58, 222, 1.75, { top: '#c9634e', happy: true, head: -4, armN: [[0, -13], [9, -14], [17, -16]] })}${shadow(28, 226, 18, 3)}${man(26, 226, 1.45, { top: '#e0b040', long: true, head: -4 })}
    <path d="M254 176H276" stroke="#2f8f6b" stroke-width="7" stroke-linecap="round"/><path d="M290 176L274 166V186Z" fill="#2f8f6b"/>
    ${tg(206, 212, 'せんが てんに かわる ところ', 172, 199, 13)}
    ${band(262, 228, 'みるだけ。うえでは とまらない', '#36506b', 15.5)}`);
  }

  // ========== おうだんほどうの きまり ==========
  // うえから みた ひと
  const topP = (x, y, s, c, r = 0, hair = '#5a4334') => at(x, y, r, s, `<ellipse cx="2" cy="3" rx="13" ry="8" fill="${INK}" opacity=".2"/><path d="M-6 -5V-11M6 5V10" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${c}"/><circle cx="-11" cy="-5" r="3" fill="#f3cfae"/><circle cx="11" cy="-3" r="3" fill="#f3cfae"/><circle r="7.500" fill="${hair}"/><circle cx="-2" cy="-2" r="3.500" fill="${WHITE}" opacity=".12"/>`);
  const roof = (x, y, w, h, c, d) => box(x, y, w, h, d) + box(x, y, w, n1(h / 2), c);
  const bush = (x, y, r) => `<circle cx="${x + 2}" cy="${y + 4}" r="${r}" fill="${INK}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.55)}" fill="#7fb497"/>`;
  // ひょうしき（がくどうようは こども ふたり）
  const walker = (x, y, s) => at(x, y, 0, s, `<circle cx="0" cy="-9" r="3" fill="${INK}"/><path d="M0 -4V3M0 3L4 11M0 3L-4 11M0 -3.500L5 2M0 -3.500L-5 2" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>`);
  const sign = (x, y, s, kids) => at(x, y, 0, s, `<path d="M-22 -4L0 -25L22 -4V28H-22Z" fill="${WHITE}"/><path d="M-19 -3L0 -21L19 -3V25H-19Z" fill="#2f6fb0"/><path d="M0 -15L16 21H-16Z" fill="${WHITE}"/>${kids ? walker(-3.500, 9, 0.72) + walker(5, 11.500, 0.54) : walker(0, 7, 0.85)}<path d="M-11 18.500h4m3 0h3m3 0h3m3 0h3" stroke="${INK}" stroke-width="1.500"/>`);
  const pole = (x, a, b) => box(x - 2.5, a, 5, b - a, '#a3b0b6') + box(x + 0.5, a, 2, b - a, '#7d8b92');

  add('cw-def', '320 246', 'ほうりつのていぎ。ひょうしきやひょうじで、あるくひとがわたるばしょとしめされたどうろのぶぶん', `
    ${bg(246, '#a3c295')}${roof(6, 0, 78, 30, '#c9634e', '#a84c39')}${roof(224, 0, 84, 28, '#8aa0ab', '#74898f')}${bush(104, 14, 13)}${bush(202, 12, 12)}
    ${box(0, 38, 320, 24, PAV)}${box(0, 60, 320, 4, CURB)}${box(0, 64, 320, 112, ROAD)}${box(0, 176, 320, 4, CURB)}${box(0, 180, 320, 34, PAV)}<path d="M40 38V60M80 38V60M240 38V60M280 38V60M40 182V214M80 182V214M240 182V214M280 182V214" stroke="${PAVD}" stroke-width="1.500"/>
    <path d="M0 120h92M228 120h92" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 12"/><path d="M93 67v50M227 123v50" stroke="${WHITE}" stroke-width="6"/>
    ${box(108, 64, 104, 112, '#7f8272')}<path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M116 ${69 + i * 15.6}h88v8h-88z`).join('')}" fill="${WHITE}"/><rect x="105.500" y="61.500" width="109" height="117" rx="4" fill="none" stroke="#f2c230" stroke-width="5"/>
    ${carT(48, 92, 1.45, '#5f97c4', '#44769f', 90)}${carT(276, 148, 1.45, '#c9634e', '#9f4536', -90)}
    ${topP(140, 146, 1.1, '#e0b040')}${topP(178, 98, 1.1, '#5f9f7f', 180, '#3f362f')}
    ${tg(160, 21, 'みちの この ぶぶんだけが', null, null, 14)}
    ${band(246, 208, 'わたる ための ばしょ（だい2じょう）', '#36506b', 15)}`);

  add('cw-sign-or-mark', '320 246', 'しめしかたは、たてるひょうしきと、ろめんにかくひょうじの2つ。がくどうようのひょうしきもある', `
    ${bg(246, '#cfe5ec')}${cloud(30, 24, 0.6)}${town(130, '#bcd2d8', [[24, 40], [54, 62], [104, 36]])}${tree(14, 138, 1)}${tree(92, 138, 0.9)}
    ${box(104, 0, 108, 200, '#dcebee')}${box(112, 74, 96, 66, '#f3e6cb')}${box(108, 68, 104, 7, '#c9634e')}<path d="M148 74V54H172V74Z" fill="#f3e6cb"/><path d="M144 55L160 42L176 55Z" fill="#c9634e"/><circle cx="160" cy="62" r="5.500" fill="${WHITE}"/><path d="M160 58.500V62L162.500 63.500" stroke="${INK}" stroke-width="1.200" fill="none"/>${[118, 138, 172, 192].map(x => box(x, 82, 12, 12, '#a9d0de') + box(x, 104, 12, 12, '#a9d0de')).join('')}
    ${box(0, 136, 212, 64, PAV)}${box(0, 136, 212, 3, '#c4b594')}<path d="M0 166H212M30 139L16 200M84 139L76 200M190 139L198 200" stroke="${PAVD}" stroke-width="1.500"/>
    ${shadow(52, 184, 13, 3)}${pole(52, 90, 184)}${sign(52, 72, 1.5)}${shadow(158, 184, 13, 3)}${pole(158, 90, 184)}${sign(158, 72, 1.5, 1)}
    ${box(212, 0, 108, 200, ROAD)}${box(212, 0, 108, 22, PAV)}${box(212, 20, 108, 5, CURB)}${box(212, 176, 108, 5, CURB)}${box(212, 180, 108, 20, PAV)}<path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `M228 ${31 + i * 16.2}h76v8.500h-76z`).join('')}" fill="${WHITE}"/>
    ${box(0, 196, 212, 50, '#2f5580')}${box(212, 196, 108, 50, '#4d5a62')}<path d="M104.500 0h3v196h-3z" fill="${WHITE}"/><path d="M210.500 0h3v246h-3z" fill="${WHITE}"/>
    ${B(52, 216, 'ひょうしき', WHITE, 14.5)}${T(52, 235, 'いっぱんよう', 13, WHITE)}${B(158, 216, 'ひょうしき', WHITE, 14.5)}${T(158, 235, 'がくどうよう', 13, WHITE)}${B(267, 216, 'ひょうじ', WHITE, 14.5)}${T(267, 235, 'ろめんの しま', 13, WHITE)}`);

  {
    const dim = (x1, x2, y, c) => `<path d="M${x1} ${y - 9}v18M${x2} ${y - 9}v18M${x1 + 8} ${y}H${x2 - 8}" stroke="${c}" stroke-width="3"/><path d="M${x1 + 1} ${y}l11 -6v12zM${x2 - 1} ${y}l-11 -6v12z" fill="${c}"/>`;
    add('cw-width', '320 254', 'おうだんほどうのはばはげんそく4メートルいじょう、ちぢめても3メートルまで', `
    ${bg(254, PAV)}<path d="M20 0V40M66 0V40M254 0V40M300 0V40M20 194V222M300 194V222" stroke="${PAVD}" stroke-width="1.500"/>${box(0, 40, 320, 4, CURB)}${box(0, 44, 320, 146, ROAD)}${box(0, 190, 320, 4, CURB)}
    <path d="M0 117h92M228 117h92" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 12"/><path d="M95 47v67M225 120v67" stroke="${WHITE}" stroke-width="7"/>
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M110 ${49 + i * 18}h100v9.500h-100z`).join('')}" fill="${WHITE}"/>
    ${carT(38, 80, 2.15, '#5f97c4', '#44769f', 90)}${carT(282, 154, 2.15, '#c9634e', '#9f4536', -90)}
    ${topP(126, 128, 0.95, '#e0b040')}${topP(160, 132, 0.95, '#5f9f7f', 0, '#3f362f')}${topP(194, 128, 0.95, '#c9634e')}
    <path d="M110 24V48M210 24V48" stroke="#a34a38" stroke-width="1.500" stroke-dasharray="3 3"/>${dim(110, 210, 32, '#a34a38')}
    ${tg(160, 14, 'げんそく 4メートル いじょう', null, null, 13)}${dim(122.5, 197.5, 206, '#2f5580')}${T(54, 211, 'ちぢめても', 13)}${T(258, 211, '3メートルまで', 13)}
    ${tg(38, 132, 'くるま', null, null, 12)}
    ${band(254, 222, 'わたる ひとが ならべる はば', '#36506b', 15.5)}`);

    const half = (x, g) => { const n = g === 24 ? [15, 63, 111] : [31, 103]; return `<path d="${n.map(a => `M${x + a} 74h24v112h-24z`).join('')}" fill="${WHITE}"/>`; };
    add('cw-gap', '320 246', 'しろいせんのすきまは45センチから90センチのあいだからえらべる', `
    ${bg(246, ROAD)}${dots(4, 60, 312, 150, 34, 21, '#808c93', 2.6)}${half(0, 24)}${half(160, 48)}
    ${topP(76, 150, 1, '#e0b040', 90)}${topP(236, 150, 1, '#5f9f7f', 90, '#3f362f')}
    ${box(0, 0, 320, 34, '#4d5a62')}${B(80, 22.500, 'すきま 45センチ', WHITE, 14.5)}${B(240, 22.500, 'すきま 90センチ', WHITE, 14.5)}
    ${dim(39, 63, 62, '#f2c230').replace(/M47 62H55/, '')}${dim(215, 263, 62, '#f2c230')}<path d="M39 72V186M63 72V186M215 72V186M263 72V186" stroke="#f2c230" stroke-width="1.500" stroke-dasharray="4 4"/>
    <path d="M158.500 0h3v212h-3z" fill="${PAV}"/>
    ${band(246, 212, '2024ねんから えらべる はばが ひろがった', '#36506b', 14)}`);
  }

  add('cw-ped-rule', '320 250', 'あるくひとは、ちかくにおうだんほどうがあるときは、そこをわたる', `
    ${bg(250, '#dcebee')}${cloud(60, 20, 0.7)}${town(76, '#c3d8de', [[40, 30], [90, 44], [150, 26], [210, 40], [320, 28]])}${house(20, 78, 50, 32, '#fbf1d9', '#5f9f7f', '#e2cfa8')}${house(120, 78, 44, 28, '#f0d9b5', '#8f6a52', '#d8bd8d')}${tree(92, 80, 1)}${tree(184, 80, 0.9)}${tree(306, 80, 1)}
    ${box(0, 76, 320, 18, PAV)}${box(0, 92, 320, 4, CURB)}${box(0, 96, 320, 82, ROAD)}<path d="M0 134h200M294 134h26" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="16 10"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const y = 98 + i * 13.4, k = v => (v - 96) * 0.12; return `<path d="M${n1(216 - k(y))} ${n1(y)}H${n1(276 + k(y))}L${n1(276 + k(y + 7))} ${n1(y + 7)}H${n1(216 - k(y + 7))}Z" fill="${WHITE}"/>`; }).join('')}<path d="M204 98L201 132M288 138L292 176" stroke="${WHITE}" stroke-width="4.500"/>
    ${box(0, 178, 320, 5, CURB)}${box(0, 183, 320, 37, PAV)}<path d="M100 183L92 220M180 183L176 220M310 183L316 220" stroke="${PAVD}" stroke-width="1.500"/>
    ${pole(294, 76, 92)}${sign(294, 50, 0.95)}
    ${car(140, 128, 0.95, '#5f97c4', '#44769f')}
    <path d="M50 144V100" stroke="#d0533f" stroke-width="5" stroke-dasharray="9 7"/>${ngm(50, 122, 14)}
    <path d="M78 202H232Q246 202 246 188V112" stroke="#2f8f6b" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M246 90L234 112H258Z" fill="#2f8f6b"/>
    ${shadow(50, 214, 19, 3)}${person(50, 214, 1.55, { top: '#e0b040', bottom: '#4f6f8c' })}${ok(272, 200, 12)}
    ${band(250, 218, 'ちかくに あれば そこを わたる', '#3d5f4c', 16)}`);

  {
    // うんてんせきから。きえる点は (226, 84)
    const P = PV(226, 84, 200), wheel = `<path d="M186 250A50 46 0 0 1 286 250" stroke="#2f3336" stroke-width="12" fill="none"/><path d="M190 238A46 42 0 0 1 224 206" stroke="#565d61" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M212 250Q214 232 236 232T260 250Z" fill="#43494d"/>`;
    const hand = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-14 34L-6 6L10 12L6 36Z" fill="#5f9f7f"/><path d="M-8 8Q-10 -8 2 -10Q14 -8 12 6Q6 16 -8 8Z" fill="#f3cfae"/><path d="M0 -8Q8 -4 11 4" stroke="#dba982" stroke-width="1.500" fill="none"/></g>`;
    add('cw-car-slow', '320 256', 'わたるひとがいないとはっきりわかるまで、くるまはてまえでとまれるはやさでちかづく', `
    ${bg(256, '#cfe5ec')}${cloud(250, 34, 0.8)}${town(88, '#bcd2d8', [[60, 30], [110, 44], [150, 26], [204, 20], [250, 40], [320, 28]])}${box(0, 84, 320, 120, '#a9c990')}
    ${P.s(-60, 700, 88, 204, PAV)}${P.s(40, 600, 88, 204, CURB)}${P.s(50, 590, 88, 204, ROAD)}${pd(P, 84, 200, 320, 3, 89, 0.4, WHITE, 0.5)}
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => { const a = 60 + i * 37, b = a + 19; return `M${P.p(a, 120)} 120L${P.p(b, 120)} 120L${P.p(b, 138)} 138L${P.p(a, 138)} 138Z`; }).join('')}" fill="${WHITE}"/><path d="M${P.p(54, 147)} 147H${P.p(316, 147)}L${P.p(316, 151)} 151H${P.p(54, 151)}Z" fill="${WHITE}"/>
    ${pole(178, 84, 111)}${sign(178, 70, 0.6)}
    <path d="M0 66Q16 54 34 62Q56 50 74 64Q98 58 108 76Q124 88 116 112L64 146L0 190Z" fill="#5f9f7f"/><path d="M0 66Q16 54 34 62Q56 50 74 64Q92 62 96 74Q76 80 70 100Q50 90 36 108Q18 98 0 116Z" fill="#7fb497"/>
    <rect x="124" y="78" width="21" height="44" rx="10" fill="${WHITE}" opacity=".6"/><rect x="124" y="78" width="21" height="44" rx="10" fill="none" stroke="#d9753f" stroke-width="2.500" stroke-dasharray="4 3"/>${B(134.5, 107, '？', '#a34a38', 18)}
    ${tg(104, 42, 'いるかも しれない', 134, 80, 14)}
    <path d="M0 0H320V256H0ZM22 16Q14 100 8 184Q150 172 312 184Q306 100 298 16Q160 8 22 16Z" fill="#43505a" fill-rule="evenodd"/><path d="M0 188Q160 170 320 188V256H0Z" fill="#5b6973"/><path d="M0 188Q160 170 320 188V194Q160 176 0 194Z" fill="#76858f"/><rect x="132" y="12" width="56" height="17" rx="7" fill="#2f3a42"/><rect x="136" y="15" width="48" height="11" rx="4" fill="#a9c3cc"/>
    ${wheel}${hand(188, 214, 1)}${hand(284, 214, -1)}
    ${box(0, 226, 320, 30, '#36506b')}${B(160, 246.5, 'とまれる はやさで ちかづく', WHITE, 16)}`);
  }

  add('cw-car-stop', '320 250', 'わたろうとしているひとがいたら、くるまはおうだんほどうのてまえでいちじていしする', `
    ${bg(250, '#cfe5ec')}${cloud(196, 22, 0.8)}${house(16, 78, 60, 38, '#f0d9b5', '#b5503e', '#d8bd8d')}${box(196, 24, 124, 54, '#c3d8de')}${[206, 234, 262, 290].map(x => box(x, 34, 16, 14, '#dcebee') + box(x, 56, 16, 14, '#dcebee')).join('')}${tree(100, 80, 1.1)}${tree(180, 80, 0.9)}
    ${box(0, 76, 320, 16, PAV)}${box(0, 90, 320, 4, CURB)}${box(0, 94, 320, 96, ROAD)}<path d="M156 134h164" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="16 10"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const y = 96 + i * 13.6, k = v => (v - 94) * 0.16; return `<path d="M${n1(52 - k(y))} ${n1(y)}H${n1(122 + k(y))}L${n1(122 + k(y + 7.5))} ${n1(y + 7.5)}H${n1(52 - k(y + 7.5))}Z" fill="${WHITE}"/>`; }).join('')}<path d="M147 138L156 188" stroke="${WHITE}" stroke-width="7"/><path d="M38 96L32 132" stroke="${WHITE}" stroke-width="5"/>
    ${box(0, 190, 320, 5, CURB)}${box(0, 195, 320, 25, PAV)}
    ${shadow(236, 178, 66, 5)}${car(236, 178, 2.05, '#c9634e', '#9f4536', -1)}<circle cx="246" cy="126" r="7" fill="#f3cfae"/><path d="M239 126Q238 117 246 117.500T254 126Q249 121 239 126Z" fill="#5a4334"/><path d="M238 137Q240 132 247 132.500T256 137Z" fill="#5f9f7f"/><path d="M174 176h-9M176 183h-12M289 180h12M288 174h9" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${shadow(78, 214, 22, 4)}${person(78, 214, 1.75, { top: '#e0b040', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10.500 -33" stroke="#e0b040" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="11.200" cy="-35" r="2" fill="#f3cfae"/>' })}
    ${tg(182, 104, 'キュッ', null, null, 16)}${tg(238, 205, 'いちじていし', null, null, 14)}
    ${band(250, 218, 'わたろうと する ひとが いたら とまる', '#8f3b30', 14.5)}`);

  add('cw-car-beside', '320 262', 'てまえでとまっているくるまのよこをとおってまえにでるときは、いちどとまる', `
    ${bg(262, '#a3c295')}${bush(16, 30, 15)}${bush(20, 200, 17)}${bush(306, 20, 15)}${bush(308, 214, 14)}
    ${box(38, 0, 44, 262, PAV)}<path d="M38 60H78M38 120H78M38 180H78" stroke="${PAVD}" stroke-width="1.500"/>${box(80, 0, 5, 262, CURB)}${box(85, 0, 197, 262, ROAD)}${box(282, 0, 5, 262, CURB)}${box(287, 0, 33, 262, PAV)}${bush(312, 120, 12)}
    <path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${91 + i * 24} 22h13v48h-13z`).join('')}" fill="${WHITE}"/>${box(87, 82, 133, 6, WHITE)}<path d="M152.500 88V230" stroke="${WHITE}" stroke-width="3" stroke-dasharray="16 10"/><path d="M220 82h4V262h-4z" fill="${WHITE}"/>
    ${carT(119, 138, 1.95, '#5f97c4', '#44769f')}${carT(187, 146, 1.95, '#c9634e', '#9f4536')}
    <path d="M182 118L128 48" stroke="#f2c230" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${topP(118, 46, 1.1, '#e0b040', 90)}<path d="M137 46H160" stroke="#2f8f6b" stroke-width="6" stroke-linecap="round"/><path d="M172 46L157 37V55Z" fill="#2f8f6b"/>
    ${tg(80, 212, 'とまって いる くるま', 112, 170, 12)}${tg(260, 118, 'いちど とまる', 198, 134, 13.5)}
    ${band(262, 230, 'まえに でる まえに いちど とまる', '#36506b', 15.5)}`);

  add('cw-no-pass-30', '320 236', 'おうだんほどうと、そのてまえ30メートルいないでは、おいこしてはいけない', `
    ${bg(236, '#a3c295')}${roof(8, 0, 60, 26, '#c9634e', '#a84c39')}${roof(108, 0, 70, 22, '#8aa0ab', '#74898f')}${roof(284, 0, 36, 28, '#d9a066', '#b98246')}${bush(88, 12, 12)}${bush(196, 10, 11)}${bush(268, 12, 10)}
    ${box(0, 36, 320, 16, PAV)}${box(0, 50, 320, 4, CURB)}${box(0, 54, 320, 104, ROAD)}${box(0, 158, 320, 4, CURB)}${box(0, 162, 320, 42, PAV)}${box(78, 54, 224, 104, '#a9685a')}
    <path d="M0 106h238M306 106h14" stroke="${WHITE}" stroke-width="3" stroke-dasharray="16 11"/><path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M252 ${58 + i * 14.4}h48v7.500h-48z`).join('')}" fill="${WHITE}"/><path d="M241 57v46M311 109v46" stroke="${WHITE}" stroke-width="5"/>
    <path d="M62 80L78 71L94 80L78 89Z" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linejoin="round"/>
    ${carT(164, 80, 1.15, '#5f97c4', '#44769f', 90)}${carT(30, 80, 1.15, '#c9634e', '#9f4536', 90)}
    <path d="M60 88Q84 132 128 132H196" stroke="#f2cf6b" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 10"/><path d="M216 132L197 121V143Z" fill="#f2cf6b"/>${ngm(154, 132, 16)}
    <path d="M78 164V186M252 164V186M88 175H242" stroke="#a34a38" stroke-width="3"/><path d="M79 175l12 -7v14zM251 175l-12 -7v14z" fill="#a34a38"/>
    ${tg(165, 188, 'てまえ 30メートル', null, null, 14)}${topP(286, 176, 0.9, '#e0b040')}
    ${band(236, 204, 'おうだんほどうの ちかくは おいこし きんし', '#8f3b30', 13.5)}`);

  {
    const side = (cx, n, x0, far) => { const vy = 20, yb = 176, P = PV(cx, vy, yb), Y = i => 172 - i * 11.5 + i * i * 0.12, top = n1(Y(n) + 4); let s = box(x0, far - 10, 160, 12, PAV) + box(x0, far, 160, 3, CURB) + box(x0, far + 3, 160, 176 - far - 3, ROAD); for (let i = 0; i < n; i++) s += P.s(cx - 46, cx + 46, n1(Y(i) - 6.5), n1(Y(i)), WHITE); return s; };
    add('cw-look-basics', '320 256', 'みてみよう。ふたつのおうだんほどうで、しろいせんのかずとすきまのひろさをくらべる', `
    ${bg(256, '#dcebee')}${house(14, 96, 54, 38, '#fbf1d9', '#b5503e', '#e2cfa8')}${house(90, 96, 48, 32, '#f0d9b5', '#5f9f7f', '#d8bd8d')}${town(76, '#c3d8de', [[162, 0], [190, 34], [222, 48], [262, 30], [294, 42], [320, 26]])}${tree(178, 74, 0.8)}${tree(300, 74, 0.9)}
    ${side(80, 6, 0, 102)}${side(240, 8, 160, 80)}
    ${box(0, 176, 320, 5, CURB)}${box(0, 181, 320, 43, PAV)}<path d="M36 181L24 224M122 181L128 224M196 181L186 224M284 181L292 224" stroke="${PAVD}" stroke-width="1.500"/>
    ${shadow(30, 216, 18, 3)}${back(30, 216, 1.55, { top: '#e0b040', arm: [[-8.6, -13.5], [12, -27]] })}${shadow(190, 216, 18, 3)}${back(190, 216, 1.55, { top: '#c9634e', bottom: '#4f6f8c', hair: '#3f362f', arm: [[-8.6, -13.5], [12, -27]] })}
    <path d="M158.500 0h3v224h-3z" fill="${WHITE}"/>
    ${tg(80, 18, 'せまい みち', null, null, 14)}${tg(240, 18, 'ひろい みち', null, null, 14)}${tg(98, 202, 'なんぼん？', null, null, 14.5)}${tg(258, 202, 'なんぼん？', null, null, 14.5)}
    ${band(256, 224, 'ほどうから かぞえて くらべる', '#36506b', 16)}`);
  }

  // ========== しろい せんの とりょう ==========
  // こなの やま。c は [あかるい, ふつう, くらい]
  const heap = (x, y, s, c, g = '') => at(x, y, 0, s, `<path d="M-30 0Q-22 -8 -12 -20Q-2 -31 8 -21Q20 -8 30 0Z" fill="${c[1]}"/><path d="M-30 0Q-22 -8 -12 -20Q-2 -31 2 -25Q-8 -10 -10 0Z" fill="${c[0]}"/><path d="M30 0Q20 -8 8 -21Q14 -8 12 0Z" fill="${c[2]}"/>${g}<path d="M-38 -2H38Q34 10 20 11H-20Q-34 10 -38 -2Z" fill="#7fa9ba"/><path d="M-38 -2H38L36.500 2H-36.500Z" fill="#a9cbd6"/>`);
  const STONE = ['#d5d1c4', '#bdb8a9', '#9f9a8b'], RES = ['#e6b566', '#cc9444', '#a97532'], TI = ['#fffdf8', '#eceae2', '#cfd2cc'], GLS = ['#d3ebf3', '#a9d0de', '#7fb0c6'];
  const bead = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8fc0d3"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${WHITE}"/>`;

  {
    const M = [['じゅし', 'のり', RES, '#fbeccb', '#a1692a'], ['いしの こな', 'つめもの', STONE, '#e3e2d6', '#6f6a5b'], ['さんかチタン', 'しろい いろ', TI, '#cfdfe6', '#4d6f86'], ['ガラスビーズ', 'よる ひかる', GLS, '#c9d3e6', '#36506b']];
    const gr = ['<path d="M-14 -8h.1M-4 -16h.1M4 -8h.1M14 -6h.1M-20 -3h.1M-6 -4h.1" stroke="#f7dca0" stroke-width="5" stroke-linecap="round"/>', '<path d="M-12 -10h.1M-2 -18h.1M6 -10h.1M16 -5h.1M-18 -4h.1M-3 -5h.1" stroke="#8a8577" stroke-width="3" stroke-linecap="round"/>', '', [[-16, -5], [-9, -13], [-2, -21], [-3, -8], [5, -14], [12, -7], [20, -4], [4, -4]].map(b => bead(b[0], b[1], 4)).join('')];
    // やくめの え（56 x 46）
    const role = [
      `<rect width="58" height="46" rx="8" fill="#cc9444"/>${[[12, 12], [30, 10], [47, 14], [20, 26], [38, 27], [11, 37], [29, 39], [48, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.500" fill="#a9a493"/><circle cx="${x - 2}" cy="${y - 2}" r="3" fill="#cac6b7"/>`).join('')}`,
      `<rect width="58" height="46" rx="8" fill="#f1efe6"/><path d="M4 6l12 -2l8 7l-5 10l-13 -2zM28 5l14 0l5 8l-9 7l-11 -4zM5 25l12 0l5 9l-9 8l-9 -5zM25 22l13 3l1 13l-12 4l-6 -9zM43 20l11 -4l1 15l-10 4zM44 38l10 -3v7l-10 1z" fill="#a9a493"/><path d="M4 6l12 -2l3 6l-13 2zM28 5l14 0l1 5l-15 2zM5 25l12 0l1 5l-14 1zM25 22l13 3l-2 5l-13 -2z" fill="#cac6b7"/>`,
      `<rect width="58" height="46" rx="8" fill="${ROAD}"/><path d="M8 0h15v46H4ZM36 0h15l4 46H37Z" fill="${WHITE}"/>`,
      `<rect width="58" height="46" rx="8" fill="#2a3a4e"/><path d="M0 30H58V38Q58 46 50 46H8Q0 46 0 38Z" fill="#43505a"/><path d="M20 30H38L46 46H10Z" fill="#fff6cf"/><path d="M29 6V22M15 11L21 24M43 11L37 24" stroke="#f2cf6b" stroke-width="2.600" stroke-linecap="round"/>`];
    add('cw-paint-table', '320 256', 'ざいりょうとやくめ。じゅしはのり、いしのこなはつめもの、さんかチタンはしろいいろ、ガラスビーズはよるひかる', `
    ${bg(256, '#e9d9c0')}${M.map(([a, b, c, w, d], i) => { const x = (i % 2) * 160, y = i > 1 ? 128 : 0; return box(x, y, 160, 128, w) + box(x, y + 82, 160, 46, d) + `<g transform="translate(${x} ${y})">${shadow(43, 81, 32, 3)}${heap(43, 70, 1, c, gr[i])}${next(84, 60, '#d9753f')}<g transform="translate(96 38)">${role[i]}</g>${B(80, 24, a, INK, 14.5)}${B(80, 111, b, WHITE, 17)}</g>`; }).join('')}
    <path d="M158.500 0h3v256h-3zM0 126.500h320v3H0z" fill="${WHITE}"/>`);
  }

  {
    // おもさ 100, 12, 200, 200, 66, 100（ごうけい 678）を 288 の はばに
    const v = [100, 12, 200, 200, 66, 100], c = [RES, ['#e98f4c', '#d9753f', '#b85a26'], STONE, ['#e6e2d4', '#cfcabb', '#aca797'], TI, GLS], k = 288 / 678; let x = 16;
    const seg = v.map((n, i) => { const a = x, w = n * k; x += w; return { a: n1(a), w: n1(w), m: n1(a + w / 2), c: c[i] }; });
    add('cw-paint-recipe', '320 246', 'とっきょのれい。じゅし100、かそざい12、かんすいずな200、たんさんカルシウム200、さんかチタン66、ガラスビーズ100。はんぶんいじょうがいしのこな', `
    ${bg(246, '#dfe6df')}${box(0, 170, 320, 76, '#c9985c')}${box(0, 170, 320, 5, '#dcb27a')}
    ${shadow(160, 172, 156, 6)}<path d="M8 82H16V160H304V82H312V170H8Z" fill="#8a6449"/><path d="M8 82H16V160H12V170H8Z" fill="#a97b55"/>
    ${seg.map((s, i) => box(s.a, 92, s.w, 68, s.c[1]) + box(s.a, 92, s.w, 7, s.c[0]) + box(s.a, 153, s.w, 7, s.c[2])).join('')}${dots(seg[2].a, 101, seg[2].w, 50, 26, 11, '#a5a090', 2.6)}${dots(seg[3].a, 101, seg[3].w, 50, 26, 5, '#e9e5d8', 2.6)}${[[270, 105], [282, 103], [295, 106], [270, 149], [283, 147], [296, 150]].map(b => bead(b[0], b[1], 4)).join('')}<path d="M24 104h.1M36 107h.1M49 103h.1M28 148h.1M42 150h.1" stroke="#f0cf8a" stroke-width="5" stroke-linecap="round"/>
    <g class="lb">${T(seg[0].m, 126, 'じゅし', 12.5, INK, 'middle', 700)}${T(seg[0].m, 142, '100', 13, INK, 'middle', 700)}${T(seg[2].m, 126, 'かんすいずな', 12.5, INK, 'middle', 700)}${T(seg[2].m, 142, '200', 13, INK, 'middle', 700)}${T(seg[3].m, 117, 'たんさん', 12.5, INK, 'middle', 700)}${T(seg[3].m, 131, 'カルシウム', 12.5, INK, 'middle', 700)}${T(seg[3].m, 146, '200', 13, INK, 'middle', 700)}${T(seg[5].m, 119, 'ガラス', 12, INK, 'middle', 700)}${T(seg[5].m, 131, 'ビーズ', 12, INK, 'middle', 700)}${T(seg[5].m, 143, '100', 12, INK, 'middle', 700)}</g>
    ${tg(66, 60, 'かそざい 12', seg[1].m, 97, 13)}${tg(240, 60, 'さんかチタン 66', seg[4].m, 97, 13)}
    ${tg(160, 22, 'しろい とりょうの まぜかた（おもさ）', null, null, 13)}
    <path d="M${n1(seg[2].a + 2)} 179v9H${n1(seg[4].a - 2)}v-9M${seg[3].a} 188v8" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${band(246, 200, 'はんぶん いじょうが いしの こな', '#5f4a36', 16.5)}`);
  }

  {
    const lay = (x, o, n, seed) => `<path d="M${x} 136L${x + 14} 112H${x + 132}L${x + 118} 136Z" fill="${WHITE}" opacity="${o}"/><path d="M${x} 136H${x + 118}V160H${x}Z" fill="${o < 1 ? '#f4f3ec' : '#eceae2'}" opacity="${o}"/><path d="M${x + 118} 136L${x + 132} 112V136L${x + 118} 160Z" fill="#c3c9c6" opacity="${o}"/>${(R => [...Array(n)].map(() => `<circle cx="${n1(x + 7 + R() * 104)}" cy="${n1(141 + R() * 14)}" r="3.200" fill="${WHITE}" stroke="#b9c3c6" stroke-width=".8"/>`).join(''))(rng(seed))}`;
    const ray = (d, x, y, a, c = '#f0a63c') => `<path d="${d}" stroke="${c}" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${x} ${y}) rotate(${a})" d="M7 0L-6 -7V7Z" fill="${c}"/>`;
    add('cw-tio2', '320 250', 'さんかチタンはひかりをつよくまげるので、したのいろをかくすちからがいちばんつよい', `
    ${bg(250, '#cfe5ec')}${sun(160, 58, 15)}${cloud(36, 66, 0.6)}${cloud(286, 66, 0.6)}${box(0, 108, 320, 30, '#8a969c')}${box(0, 126, 320, 90, ROAD)}<path d="M0 108H320V160H0Z" fill="#7d8990"/>${box(0, 160, 320, 52, '#59646b')}${dots(4, 166, 312, 42, 40, 13, '#8f9aa0', 7)}${dots(4, 166, 312, 42, 30, 29, '#737f86', 5)}${dots(170, 142, 118, 15, 12, 17, '#59646b', 6)}
    ${lay(14, 1, 26, 11)}${lay(170, 0.42, 4, 23)}
    ${ray('M136 72L98 126', 98, 128, 125)}${ray('M84 126L58 84', 56, 80, -122)}${ray('M72 128L34 98', 29, 94, -142)}
    ${ray('M184 72L214 126L222 176', 223, 182, 81)}<path d="M228 126L246 98" stroke="#f0a63c" stroke-width="2.200" stroke-linecap="round" stroke-dasharray="4 5"/>
    ${tg(160, 22, 'ひかりを はねかえして したを かくす', null, null, 13)}${tg(272, 194, 'したの みち', 246, 168, 12)}${tg(66, 188, 'みえない', null, null, 12.5)}
    ${cap2(250, 212, 'さんかチタン：まっしろ', 'うすいと すける', '#4d6f86', '#6f6a5b', 13)}<path d="M158.500 100h3v150h-3z" fill="${WHITE}"/>`);
  }

  {
    const sack = (x, y, s, r, t = 1) => at(x, y, r, s, `<path d="M-24 -30Q-28 0 -25 30Q0 35 25 30Q28 0 24 -30Q0 -35 -24 -30Z" fill="#efe3c6"/><path d="M14 -32Q20 -31 24 -30Q28 0 25 30Q19 32 12 33Q17 0 14 -32Z" fill="#d3c19a"/><path d="M-24 -30Q0 -35 24 -30V-24Q0 -29 -24 -24Z" fill="#c9634e"/>${t ? box(-23, -12, 44, 25, WHITE) : ''}`);
    add('cw-bag', '320 250', 'ざいりょうはこなのまま20キロのふくろにはいっている。ふくろごととかせるものもある', `
    ${bg(250, '#cfe5ec')}${cloud(60, 26, 0.8)}${town(120, '#bcd2d8', [[40, 40], [86, 60], [130, 34], [190, 50], [250, 30], [320, 44]])}${box(0, 118, 320, 12, '#94bb83')}${tree(14, 126, 1)}${box(0, 128, 320, 90, '#747f86')}${box(0, 128, 320, 5, '#d8d0bd')}
    ${shadow(60, 208, 50, 5)}${sack(40, 186, 0.72, 0, 0)}${sack(82, 186, 0.72, 0, 0)}${sack(61, 148, 0.92, 0)}<g class="lb">${T(60, 153, '20キロ', 12.5, INK, 'middle', 700)}</g>
    ${shadow(142, 208, 22, 4)}${wk(140, 208, 1.85, { armN: [[0, -13], [10, -14], [18, -20]], armF: [[1, -13], [9, -18], [16, -26]], ...WALK })}${sack(184, 112, 0.62, 28, 0)}
    ${shadow(248, 210, 60, 5)}${box(206, 194, 8, 16, '#465158')}${box(284, 194, 8, 16, '#465158')}<path d="M224 206Q216 192 226 180Q230 190 234 178Q240 168 246 182Q252 170 258 182Q264 176 268 186Q274 196 268 206Z" fill="#e98f4c"/><path d="M232 206Q230 194 238 188Q244 196 248 186Q256 192 258 206Z" fill="#fbd277"/>
    <path d="M200 134H298V170Q298 192 276 194H222Q200 192 200 170Z" fill="#59646b"/><path d="M200 134H214V172Q216 190 230 194H222Q200 192 200 170Z" fill="#87949b"/><path d="M280 134H298V170Q298 192 276 194H268Q280 190 280 170Z" fill="#434d53"/><ellipse cx="249" cy="134" rx="52" ry="11" fill="#87949b"/><ellipse cx="249" cy="135" rx="45" ry="8" fill="#434d53"/><ellipse cx="249" cy="137" rx="41" ry="6" fill="${WHITE}"/><path d="M262 120q-5 -6 0 -12t0 -12M278 122q-5 -6 0 -12t0 -12" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${going(198, 82, 230, 112, '#d9753f', 6)}
    ${tg(62, 98, 'こなの ふくろ', 61, 124, 13)}${B(249, 170, 'かま', WHITE, 17)}
    ${band(250, 216, 'ふくろごと とかせる ものも ある', '#5f4a36', 15.5)}`);
  }

  add('cw-step-clean', '320 250', 'てじゅん1。ほうき、デッキブラシ、ガスバーナーで、ほこりやすなやみずけをとる', `
    ${bg(250, '#dcebee')}${cloud(280, 24, 0.7)}${town(110, '#c3d8de', [[40, 36], [90, 54], [130, 30], [200, 46], [250, 28], [320, 40]])}${box(0, 106, 320, 12, '#94bb83')}${tree(20, 114, 1)}${tree(300, 114, 1.1)}${box(0, 116, 320, 12, PAV)}${box(0, 126, 320, 5, CURB)}${box(0, 130, 320, 90, '#5d686f')}${dots(4, 140, 312, 74, 26, 19, '#7a868d', 2.6)}
    <path d="M0 150H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="26 16" opacity=".35"/>
    ${shadow(44, 204, 22, 4)}${wk(42, 204, 1.75, { head: 10, armN: [[0, -13], [7, -8], [14, -9]], armF: [[1, -13], [8, -13], [12, -17]] })}<path d="M60 128L84 192" stroke="#c9985c" stroke-width="4" stroke-linecap="round"/><path d="M80 188L90 185L104 204Q92 210 78 207Z" fill="#d9a94e"/><path d="M84 192L86 206M89 191L96 205" stroke="#a97b35" stroke-width="1.500"/>${dots(98, 192, 22, 14, 14, 3, '#d8c08e', 3.6)}<circle cx="112" cy="190" r="6" fill="#d8c7a4" opacity=".6"/><circle cx="120" cy="198" r="5" fill="#d8c7a4" opacity=".6"/>
    ${shadow(144, 204, 22, 4)}${wk(142, 204, 1.75, { head: 12, rot: 4, top: '#5f97c4', armN: [[0, -13], [7, -8], [14, -9]], armF: [[1, -13], [8, -13], [12, -17]] })}<path d="M160 128L186 196" stroke="#c9985c" stroke-width="4" stroke-linecap="round"/><path d="M174 194L198 190L200 198L176 202Z" fill="#4f7fa8"/><path d="M177 201L200 197L201 206L178 209Z" fill="#e6e1d0"/><path d="M168 212h12M196 212h12" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>
    ${shadow(240, 204, 22, 4)}<rect x="212" y="166" width="17" height="38" rx="6" fill="#8b979c"/><path d="M223 166q6 0 6 6v26q0 6 -6 6z" fill="#6c7a80"/>${box(217, 160, 7, 7, '#d0533f')}<path d="M221 160Q230 140 256 156" stroke="#d0533f" stroke-width="2.500" fill="none"/>
    ${wk(244, 204, 1.75, { head: 12, top: '#c9634e', armN: [[0, -13], [6, -8], [13, -9]] })}<path d="M258 150L284 184" stroke="#5d6c75" stroke-width="4.500" stroke-linecap="round"/><path d="M280 180L289 190" stroke="#c4972c" stroke-width="8" stroke-linecap="round"/><path d="M286 188Q300 188 306 208Q290 210 284 198Z" fill="#e98f4c"/><path d="M288 191Q296 194 299 204Q291 204 287 197Z" fill="#fbe08a"/><ellipse cx="294" cy="209" rx="18" ry="3.500" fill="#8fb4c4" opacity=".7"/><path d="M308 186q-4 -5 0 -10t0 -10M298 178q-4 -5 0 -10t0 -10" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".9"/>
    ${num(18, 18, 1)}${tg(56, 90, 'ほうき', null, null, 13)}${tg(150, 90, 'デッキブラシ', null, null, 13)}${tg(256, 90, 'ガスバーナー', null, null, 13)}
    ${band(250, 218, 'すな・ほこり・みずけを とる', '#36506b', 16)}`);
})();
