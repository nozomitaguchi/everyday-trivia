// 場面の図：まちのなか その27（おうだんほどうの れきし・ことば・かたち）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const ROAD = '#6f7b82', YEL = '#eebf3f';
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };
  const PAV = '#ddd0b6', PAVD = '#c9b998', CURB = '#b3a98f';
  const HOOF = '<path d="M-29.500 -4h7v4h-7zM-22.500 -4h6v4h-6zM10.500 -4h6v4h-6zM16.500 -4h7v4h-7z" fill="#3a3833"/>';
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
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const carT = (x, y, s, c, d, r = 0) => at(x, y, r, s, `<rect x="-10" y="-20" width="24" height="44" rx="7" fill="${INK}" opacity=".18"/><path d="M-13 -9h26v3h-26z" fill="${d}"/><rect x="-11" y="-22" width="22" height="44" rx="6.500" fill="${c}"/><path d="M5 -22Q11 -22 11 -15.500V15.500Q11 22 5 22Z" fill="${d}"/><path d="M-8.500 -10Q0 -14 8.500 -10L7 -3H-7Z" fill="#dcebee"/><path d="M-7 12H7L8.500 17Q0 19 -8.500 17Z" fill="#bcd3da"/><path d="M-9 -21h5v2.500h-5zM4 -21h5v2.500h-5z" fill="#fbeeb4"/>`);
  const pd = (P, vy, yb, x, w, y0, D, c = WHITE, o = 0, y1 = 999) => { let d = ''; const H = yb - vy, Y = z => vy + H / (1 + z); for (let i = 0; i < 40; i++) { const a = Math.min(Y(o + i * D), y1), b = Math.max(Y(o + i * D + D / 2), y0); if (a <= y0) break; if (b >= a) continue; d += `M${P.p(x - w, a)} ${n1(a)}L${P.p(x + w, a)} ${n1(a)}L${P.p(x + w, b)} ${n1(b)}L${P.p(x - w, b)} ${n1(b)}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const topP = (x, y, s, c, r = 0, hair = '#5a4334') => at(x, y, r, s, `<ellipse cx="2" cy="3" rx="13" ry="8" fill="${INK}" opacity=".2"/><path d="M-6 -5V-11M6 5V10" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${c}"/><circle cx="-11" cy="-5" r="3" fill="#f3cfae"/><circle cx="11" cy="-3" r="3" fill="#f3cfae"/><circle r="7.500" fill="${hair}"/><circle cx="-2" cy="-2" r="3.500" fill="${WHITE}" opacity=".12"/>`);
  const roof = (x, y, w, h, c, d) => box(x, y, w, h, d) + box(x, y, w, n1(h / 2), c);
  const bush = (x, y, r) => `<circle cx="${x + 2}" cy="${y + 4}" r="${r}" fill="${INK}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.55)}" fill="#7fb497"/>`;
  const walker = (x, y, s) => at(x, y, 0, s, `<circle cx="0" cy="-9" r="3" fill="${INK}"/><path d="M0 -4V3M0 3L4 11M0 3L-4 11M0 -3.500L5 2M0 -3.500L-5 2" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>`);
  const sign = (x, y, s, kids) => at(x, y, 0, s, `<path d="M-22 -4L0 -25L22 -4V28H-22Z" fill="${WHITE}"/><path d="M-19 -3L0 -21L19 -3V25H-19Z" fill="#2f6fb0"/><path d="M0 -15L16 21H-16Z" fill="${WHITE}"/>${kids ? walker(-3.500, 9, 0.72) + walker(5, 11.500, 0.54) : walker(0, 7, 0.85)}<path d="M-11 18.500h4m3 0h3m3 0h3m3 0h3" stroke="${INK}" stroke-width="1.500"/>`);
  const pole = (x, a, b) => box(x - 2.5, a, 5, b - a, '#a3b0b6') + box(x + 0.5, a, 2, b - a, '#7d8b92');
  const barP = (cx, w, y0, y, h, k = 0.16) => { const f = v => w + (v - y0) * k; return `M${n1(cx - f(y))} ${n1(y)}H${n1(cx + f(y))}L${n1(cx + f(y + h))} ${n1(y + h)}H${n1(cx - f(y + h))}Z`; };
  const bars = (cx, w, y0, n, d, h, k) => [...Array(n)].map((_, i) => barP(cx, w, y0, y0 + i * d, h, k)).join('');
  const quad = (x, y, s, c, o = {}) => { const { flip = 1, ear = 0, over = '', legs = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><path d="M-22 -30L-21 -14L-22 0H-17L-15 -14L-12 -28ZM10 -28L12 -14L11 0H16L17 -14L19 -28Z" fill="${c[1]}"/><path d="M-27 -42Q-36 -38 -33 -20Q-29 -26 -26 -36Z" fill="${c[2]}"/><path d="M-27 -36Q-28 -48 -16 -48Q0 -45 12 -48L22 -66Q24 -72 30 -71L45 -61Q48 -56 43 -54L33 -55Q28 -44 24 -36Q20 -25 10 -26H-12Q-25 -25 -27 -36ZM-26 -34L-28 -16L-29 0H-23L-21 -15L-14 -28ZM12 -30L18 -15L17 0H23L24 -15L23 -34Z" fill="${c[0]}"/>${over}<path d="M10 -49L21 -68L26 -72L20 -58L15 -47Z" fill="${c[2]}"/><path d="M24 -69L${23 - ear * 0.4} ${-78 - ear}L29 -71Z" fill="${c[0]}"/><circle cx="33" cy="-65" r="1.500" fill="${INK}"/>${legs}</g>`; };
  const terr = (y, h, c, d, x0 = 0, n = 5, w = 64) => [...Array(n)].map((_, i) => { const x = x0 + i * w; return box(x, y - h, w, h, i % 2 ? d : c) + box(x, y - h, w, 4, '#e2d3b5') + box(x + 8, y - h + 12, 13, 18, '#dcebee') + box(x + 28, y - h + 12, 13, 18, '#dcebee') + box(x + 48, y - h + 12, 9, 18, '#dcebee') + box(x + 10, y - 30, 14, 30, i % 2 ? '#4f7a64' : '#5b4a66') + box(x + 32, y - 28, 20, 18, '#dcebee'); }).join('');
  const old = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-32 -8V-20H-26V-37Q-26 -40 -22 -40H4Q7 -40 8 -37L11 -22L29 -20Q32 -19 32 -15V-8Z" fill="${c}"/><path d="M-32 -12H32V-7H-32Z" fill="${d}"/><path d="M-22 -36H-10V-23H-22ZM-7 -36H3L7 -23H-7Z" fill="#dcebee"/><path d="M-32 -4Q-30 -17 -19 -17T-7 -6H7Q8 -17 19 -17T32 -5H28Q26 -12 19 -12T11 -3H-10Q-11 -12 -19 -12T-28 -4Z" fill="${d}"/><circle cx="29" cy="-21" r="3.800" fill="#d8dcd8"/><circle cx="30.500" cy="-21" r="2.500" fill="#fbeeb4"/>${[-19, 19].map(a => `<circle cx="${a}" cy="-7" r="7" fill="${INK}"/><circle cx="${a}" cy="-7" r="4" fill="#d9cfae"/><circle cx="${a}" cy="-7" r="1.400" fill="${INK}"/>`).join('')}</g>`;
  const beacon = (x, y, h, w, o = 1) => { const u = h / 7; return `<ellipse cx="${x}" cy="${y}" rx="${n1(w * 1.3)}" ry="${n1(w * 0.4)}" fill="${INK}" opacity=".2"/>${box(n1(x - w / 2), n1(y - h), w, h, WHITE)}<path d="${[0, 2, 4, 6].map(i => `M${n1(x - w / 2)} ${n1(y - h + i * u)}h${w}v${n1(u)}h${-w}z`).join('')}" fill="#33383d"/>${box(n1(x + w * 0.2), n1(y - h), n1(w * 0.3), h, 'rgba(58,56,51,.2)')}${o ? `<circle cx="${x}" cy="${n1(y - h - w * 1.5)}" r="${n1(w * 1.75)}" fill="#e5893a"/><circle cx="${n1(x - w * 0.5)}" cy="${n1(y - h - w * 2)}" r="${n1(w * 0.7)}" fill="#f6b878"/>` : ''}`; };

  const OLDC = (x, y, s, c, d, k) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -5h7v5h-7zM10 -5h7v5h-7z" fill="${INK}"/><path d="M-19 -5V-14Q-19 -20 -13 -21L-11 -30Q-10 -34 0 -34T11 -30L13 -21Q19 -20 19 -14V-5Q19 -3 17 -3H-17Q-19 -3 -19 -5Z" fill="${c}"/><path d="M-11 -21L-9 -29Q0 -32 9 -29L11 -21Z" fill="#cfe3ea"/><path d="M-6 -16H6L4 -8H-4Z" fill="${d}"/><circle cx="-13" cy="-14" r="3.200" fill="#fbeeb4"/><circle cx="13" cy="-14" r="3.200" fill="#fbeeb4"/><path d="M-20 -7H20V-4H-20Z" fill="#d8dcd8"/></g>`;
  // おくへ のびる みちの しま。x0 から pitch ごとに はば w が n ほん
  const zb = (P, x0, pitch, w, n, y0, y1, c = WHITE) => `<path d="${[...Array(n)].map((_, i) => { const a = x0 + i * pitch, b = a + w; return `M${P.p(a, y0)} ${y0}L${P.p(b, y0)} ${y0}L${P.p(b, y1)} ${y1}L${P.p(a, y1)} ${y1}Z`; }).join('')}" fill="${c}"/>`;
  // イギリスの しんごうつきの ばしょ：しろい つぶの れつ（よこ）
  const row = (x0, x1, y, d, r) => `<path d="M${x0} ${y}H${x1}" stroke="${WHITE}" stroke-width="${r}" stroke-dasharray="${r * 1.3} ${d}"/>`;
  const BW = (...a) => `<path d="${bars(...a)}" fill="${WHITE}"/>`;
  const plus = (x, y, c = '#d9753f') => `<circle cx="${x}" cy="${y}" r="14" fill="${WHITE}"/><path d="M${x - 7.5} ${y}h15M${x} ${y - 7.5}v15" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/>`;
  const down = (x, y, c = '#d9753f') => `<circle cx="${x}" cy="${y}" r="13" fill="${WHITE}"/><path d="M${x - 8} ${y - 4}h16l-8 11z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  // あるく ひとの しんごう（うえが あか、したが みどり）
  const psig = (x, y, s, go) => at(x, y, 0, s, `<rect x="-10" y="-20" width="20" height="40" rx="3" fill="#2b2f33"/><rect x="-7.500" y="-17.500" width="15" height="16" rx="2" fill="${go ? '#5a2f2a' : '#d0533f'}"/><rect x="-7.500" y="1.500" width="15" height="16" rx="2" fill="${go ? '#2f9f74' : '#234a3c'}"/><g transform="translate(0 -8.500) scale(.52)" opacity="${go ? 0.35 : 1}"><circle cy="-9" r="3.400" fill="${WHITE}"/><path d="M0 -4V3M-1.500 3V11M1.500 3V11" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(0 10.500) scale(.52)" opacity="${go ? 1 : 0.35}"><circle cy="-9" r="3.400" fill="${WHITE}"/><path d="M0 -4V3M0 3L5 11M0 3L-5 11M0 -3L5 2M0 -3L-5 2" stroke="${WHITE}" stroke-width="3.400" stroke-linecap="round" fill="none"/></g>`);
  const bike = (x, y, s, o = {}) => { const { flip = 1, c = '#3f7fa8' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><circle cx="-17" cy="-11" r="11" fill="none" stroke="${INK}" stroke-width="2.600"/><circle cx="17" cy="-11" r="11" fill="none" stroke="${INK}" stroke-width="2.600"/><path d="M-17 -1V-21M-27 -11H-7M17 -1V-21M7 -11H27" stroke="#aab4b7" stroke-width=".8"/><path d="M-17 -11L-9 -25H11L0 -11ZM-9 -25L0 -11M17 -11L10 -29" stroke="${c}" stroke-width="2.800" fill="none" stroke-linejoin="round"/><path d="M-14 -28H-4" stroke="#4a4038" stroke-width="3.500" stroke-linecap="round"/><path d="M10 -29L14 -32" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>${kid(-8, -31, 1, { armN: [[0, -13], [11, -9], [21, -2]], legN: [[1, 0], [12, 6], [9, 17]], legF: [[-1, 0], [9, 7], [5, 13]], ...o, flip: 1 })}</g>`; };
  const ZEB = '<path d="M-10 -50Q-6 -38 -9 -26M-2 -46Q1 -38 -1 -27M6 -46Q9 -38 7 -27M13 -47Q18 -40 15 -28M-17 -47Q-14 -40 -19 -30M-26 -40Q-22 -38 -18 -31M-28 -28L-18 -24M-28 -20H-20M-28 -12H-22M13 -20H23M18 -12H23M16 -55L26 -48M19 -62L31 -54M23 -68L34 -58M31 -70L36 -61M20 -38L26 -34" stroke="#33383d" stroke-width="3.200" fill="none"/><path d="M41 -63.500L45 -61Q48 -56 43 -54L40 -54.500Q38 -60 41 -63.500Z" fill="#4a4a4a"/>';
  const zebra = (x, y, s, f = 1) => quad(x, y, s, ['#fffdf8', '#c9c9c4', '#33383d'], { flip: f, over: ZEB, legs: HOOF });
  // どうぶつ
  const pel = (x, y, s) => at(x, y, 0, s, `<path d="M-37 -36Q-45 -44 -49 -40Q-43 0 3 0Q43 0 43 -26Q43 -42 31 -52Q25 -64 35 -74L23 -84Q5 -68 11 -48Q-15 -54 -37 -36Z" fill="${WHITE}"/><path d="M-37 -36Q-45 -44 -49 -40Q-43 0 3 0Q29 0 38 -13Q-5 -4 -37 -36Z" fill="#d3d3c8"/><path d="M-27 -34Q-5 -44 17 -30Q3 -10 -21 -18Z" fill="#e4e0d2"/><circle cx="31" cy="-82" r="13" fill="${WHITE}"/><path d="M39 -80Q43 -54 65 -56Q89 -62 97 -70L41 -86Z" fill="#e9a94c"/><path d="M40 -89L98 -73Q100 -68 95 -69L39 -80Z" fill="#f2cf6b"/><circle cx="34" cy="-85" r="2" fill="${INK}"/><path d="M23 -93Q17 -98 15 -94Q19 -90 22 -88Z" fill="${WHITE}"/>`);
  const puf = (x, y, s) => at(x, y, 0, s, `<path d="M-3 -4V2H5M6 -4V2H14" stroke="#e0783a" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 -10L-25 -3L-10 -3Z" fill="#2b2f33"/><path d="M-14 -8Q-21 -30 -6 -46Q4 -52 13 -44Q21 -28 14 -10Q7 -2 -4 -3Q-11 -3 -14 -8Z" fill="#33383d"/><path d="M4 -38Q18 -40 17 -24Q15 -3 1 -3Q-7 -6 -3 -20Z" fill="${WHITE}"/><path d="M-10 -38Q1 -32 -2 -16Q-9 -7 -18 -5Q-21 -24 -10 -38Z" fill="#4d565c"/><circle cx="6" cy="-53" r="12.500" fill="#33383d"/><ellipse cx="10" cy="-51.500" rx="8" ry="8.500" fill="${WHITE}"/><path d="M15 -61Q30 -59 33 -47L16 -44Z" fill="#e0783a"/><path d="M15 -61L20 -60.300V-44.700L16 -44Z" fill="#5f7480"/><path d="M20 -60.300l2.500 .6v14.600l-2.500 .4z" fill="#f2cf6b"/><path d="M20 -51.500L32 -49" stroke="#b85a26" stroke-width="1.200"/><circle cx="10" cy="-54" r="3" fill="#e0783a"/><circle cx="10" cy="-54" r="1.900" fill="${INK}"/>`);
  const tou = (x, y, s) => at(x, y, 0, s, `<path d="M-12 -8L-25 20L-13 24L-3 -3Z" fill="#23272b"/><path d="M-12 -4Q-22 -26 -8 -42Q10 -48 15 -28Q15 -8 1 0Q-7 3 -12 -4Z" fill="#33383d"/><path d="M-10 -36Q2 -28 -2 -12Q-8 -4 -15 -4Q-20 -22 -10 -36Z" fill="#4d565c"/><circle cx="3" cy="-46" r="13" fill="#33383d"/><path d="M4 -46Q18 -50 16 -33Q12 -20 3 -26Q-2 -36 4 -46Z" fill="#fbf1d0"/><path d="M12 -58Q40 -66 54 -44Q58 -35 51 -34Q38 -44 14 -41Z" fill="#eb9a3c"/><path d="M12 -58Q40 -66 54 -44Q34 -56 13 -52Z" fill="#f6b95c"/><path d="M46 -52.500Q56 -44 56 -38Q55 -34 51 -34L43.500 -38.500Q48 -45 46 -52.500Z" fill="#33383d"/><path d="M12 -58l3 -.6l1.500 17.300l-3 .3z" fill="#33383d"/><circle cx="7" cy="-50" r="4.600" fill="#5f97c4"/><circle cx="7.500" cy="-50" r="2.200" fill="${INK}"/><path d="M-3 0v4M4 -1v5" stroke="#7d8b92" stroke-width="3.500" stroke-linecap="round"/>`);
  const peg = (x, y, s, f = 1) => quad(x, y, s, ['#fffdf8', '#cfd6da', '#a9c3d3'], { flip: f, over: '<path d="M8 -42Q4 -74 -30 -88Q-26 -79 -30 -76Q-22 -73 -25 -67Q-17 -65 -20 -58Q-12 -56 -14 -48Q-4 -36 8 -42Z" fill="#a9d0de"/><path d="M4 -46Q-2 -68 -22 -79M-1 -45Q-6 -58 -17 -66M-6 -45Q-9 -52 -13 -56" stroke="#dcebee" stroke-width="2.500" fill="none" stroke-linecap="round"/>' });
  const capB = (h, y, c, a, b, z1 = 15.5, z2 = 13.5) => box(0, y, 320, h - y, c) + B(160, y + 23, a, WHITE, z1) + T(160, y + 45, b, z2, WHITE);
  const pvb = '#cfc6b2', cub = '#a79f8c', UKR = '#6c777d';

  // ---------- れきし ----------
  {
    const Y = [0, 66, 132], N = ['1960', '1967', '1971'], C = ['#6b4a33', '#4f6b5a', '#36506b'], S = ['#e4dfcc', '#d5e5ea', '#cfe0ec'];
    // y0 が みちの おく、したへ すこし ひろがる
    const mark = k => { const g = (a, b, c) => `M${a} 40H${b}L${b + c} 66H${a + c}Z`; return `<path d="${g(88, 92, -9)}${g(146, 150, 5)}${k ? [0, 1, 2, 3].map(i => `M${n1(92 - i * 0.9)} ${42 + i * 6.3}H${n1(147 + i * 0.6)}v3.200H${n1(91.500 - i * 0.9)}Z`).join('') : ''}" fill="${WHITE}"/>`; };
    const r = [
      shadow(112, 57, 9, 2) + man(110, 57, 0.86, { top: '#5f97c4', hat: 'cap' }) + shadow(222, 61, 30, 3) + old(222, 62, 0.84, '#5f8573', '#33383d', -1) + going(188, 50, 162, 50, '#f2cf6b', 4, '6 6') + tg(236, 14, 'とまる か ゆっくり', null, null, 13),
      shadow(120, 57, 9, 2) + man(118, 57, 0.86, { top: '#c9634e', long: true, ...WALK }) + shadow(196, 61, 30, 3) + car(196, 62, 0.88, '#e0d8c2', '#b9b19c', -1) + box(158, 42, 4, 24, WHITE) + tg(236, 14, 'かならず とまる', null, null, 13.5),
      shadow(106, 57, 9, 2) + man(104, 57, 0.86, { top: '#e0b040', ...WALK }) + shadow(276, 61, 30, 3) + car(276, 62, 0.88, '#c9634e', '#9f4536', -1) + box(158, 42, 4, 24, WHITE) + going(238, 54, 170, 54, '#f2cf6b', 4, '6 7') + tg(228, 14, 'とまれる はやさで', null, null, 13.5)];
    add('cw-jp-law', '320 232', '1960ねんは「いちじていしまたはじょこう」、1967ねんにいちじていしがぎむに、1971ねんにとまれるはやさでちかづくきまりがくわわった', `
    ${bg(232, WHITE)}${Y.map((y, i) => `<g transform="translate(0 ${y})">${box(70, 0, 250, 64, S[i])}${house(76, 34, 30, 16, '#d8bd8d', '#6b7276', '#bd9f70')}${tree(136, 35, 0.6)}${tree(306, 35, 0.6)}${box(70, 32, 250, 6, PAV)}${box(70, 37, 250, 2, CURB)}${box(70, 39, 250, 25, ROAD)}<svg style="overflow:hidden" x="70" y="0" width="250" height="64" viewBox="70 0 250 64">${mark(i)}${r[i]}</svg>${box(0, 0, 70, 64, C[i])}${B(35, 32, N[i], WHITE, 18)}${T(35, 50, 'ねん', 12.5, WHITE)}</g>`).join('')}
    ${band(232, 198, 'くるまの きまりが つよく なった', '#8f3b30', 16)}`);
  }

  {
    const P = PV(160, 72, 222);
    add('cw-abbey', '320 276', '1969ねんにアルバムのしゃしんがとられたロンドンのおうだんほどうは、2010ねんにイギリスのぶんかざいになった', `
    ${bg(276, '#d5e5ec')}${cloud(160, 52, 0.7)}${box(0, 40, 104, 60, '#ece4d0')}${box(0, 36, 108, 6, '#d3c8ae')}${[8, 34, 60, 86].map(x => box(x, 50, 12, 18, '#a9c3cc') + box(x, 76, 12, 18, '#a9c3cc')).join('')}${box(222, 46, 98, 54, '#c08a6c')}${box(218, 42, 102, 6, '#e2d3b5')}${[232, 260, 288].map(x => box(x, 54, 14, 17, '#dcebee') + box(x, 78, 14, 17, '#dcebee')).join('')}
    ${box(0, 88, 320, 138, pvb)}${tree(120, 92, 1.1, '#7a9f6a')}${tree(208, 92, 1.1, '#7a9f6a')}${tree(88, 104, 1.6, '#6b9468')}${tree(240, 104, 1.6, '#6b9468')}
    ${P.s(-88, 408, 88, 226, cub)}${P.s(-80, 400, 88, 226, UKR)}${pd(P, 72, 222, 160, 3, 90, 0.5, WHITE, 0.9, 140)}
    ${P.s(-80, 400, 146, 190, '#2f3438')}${zb(P, -80, 48, 24, 10, 146, 190)}${row(8, 312, 195, 8, 5)}${row(P.p(-60, 141), P.p(385, 141), 141, 5, 3)}
    ${carF(P.p(280, 132), 132, 0.85, '#4f7a64', '#3c5f4e')}
    ${beacon(22, 160, 66, 7)}${beacon(296, 160, 66, 7)}
    ${shadow(118, 178, 16, 3)}${person(118, 178, 1.45, { top: '#e0b040', long: true, arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10.500 -33" stroke="#e0b040" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="11.200" cy="-35" r="2" fill="#f3cfae"/>' })}${shadow(152, 178, 13, 3)}${person(152, 178, 1.15, { top: '#c9634e', hair: '#3f362f' })}
    ${shadow(214, 220, 20, 4)}${back(214, 220, 1.6, { top: '#5f97c4', hair: '#8a6449', arm: [[-9, -31], [9, -31]] })}
    ${tg(150, 18, 'ロンドン', null, null, 13)}
    ${capB(276, 224, '#36506b', '1969ねんの しゃしんの ばしょ', '2010ねん イギリスの ぶんかざい')}`);
  }

  {
    const y = [44, 63, 84, 107, 132, 159, 188], q = i => barP(196, 66, 44, y[i], (y[i + 1] - y[i]) / 2, 0.24);
    add('cw-look-history', '320 256', 'みてみよう。しろいせんと、あいだのくろいアスファルトのはばをくらべる。しまうまにみえるか', `
    ${bg(256, '#b9d3a6')}${box(0, 22, 320, 16, PAV)}${box(0, 36, 320, 4, CURB)}${tree(300, 26, 0.7)}${tree(150, 24, 0.7)}${box(0, 40, 320, 148, '#4a545a')}<path d="M0 108H112M290 108H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="16 10"/>
    <path d="${[0, 1, 2, 3, 4, 5].map(q).join('')}" fill="${WHITE}"/>${box(0, 188, 320, 5, CURB)}${box(0, 193, 320, 32, PAV)}<path d="M130 193L122 225M220 193L226 225" stroke="${PAVD}" stroke-width="1.500"/>
    <path d="M168 159.500V187M161 159.500h14M161 173.500h14M161 187h14" stroke="#d9753f" stroke-width="3" stroke-linecap="round"/>
    ${tg(214, 146, 'しろ', 168, 166, 14)}${tg(250, 181, 'くろ', 168, 181, 14)}
    <circle cx="64" cy="124" r="4" fill="${WHITE}"/><circle cx="66" cy="112" r="6" fill="${WHITE}"/><rect x="8" y="10" width="112" height="96" rx="24" fill="${WHITE}"/><rect x="13" y="15" width="102" height="86" rx="20" fill="#e6d59a"/>${zebra(60, 95, 0.76)}${T(52, 33, 'しまうま？', 13)}
    ${shadow(56, 220, 22, 4)}${back(56, 219, 2, { top: '#e0b040' })}
    ${band(256, 224, 'しろと くろ、どっちが ひろい？', '#36506b', 16)}`);
  }

  // ---------- ことば ----------
  add('cww-parts', '320 262', 'おうだんはよこぎること、ほどうはあるくひとのためにくぎったみち、あわせて、あるくひとがみちをよこぎるばしょ', `
    ${bg(262, '#b9d3a6')}${box(0, 0, 160, 116, '#a3c295')}${box(0, 40, 160, 6, PAV)}${box(0, 46, 160, 44, ROAD)}${box(0, 90, 160, 8, PAV)}<path d="M0 68H160" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 9"/>${carT(30, 57, 0.72, '#c9634e', '#9f4536', 90)}<path d="M80 108V54" stroke="#f2c230" stroke-width="9"/><path d="M80 36L66 57H94Z" fill="#f2c230"/>
    ${box(160, 0, 160, 116, '#dcebee')}${house(172, 66, 40, 24, '#fbf1d9', '#5f9f7f', '#e2cfa8')}${house(262, 66, 44, 26, '#f0d9b5', '#b5503e', '#d8bd8d')}${box(160, 64, 160, 32, PAV)}<path d="M190 64L184 96M236 64V96M282 64L290 96" stroke="${PAVD}" stroke-width="1.500"/>${box(160, 95, 160, 5, CURB)}${box(160, 100, 160, 16, ROAD)}${shadow(216, 91, 12, 2)}${man(214, 91, 1.05, { top: '#e0b040', ...WALK })}${shadow(254, 91, 12, 2)}${man(252, 91, 1.05, { top: '#5f9f7f', long: true, ...WALK })}
    ${tg(80, 17, 'おうだん', null, null, 15.5)}${tg(116, 104, 'よこぎる', null, null, 12.5)}${tg(240, 17, 'ほどう', null, null, 15.5)}${tg(250, 107, 'あるく ひとの みち', null, null, 11.5)}
    ${box(0, 118, 320, 16, PAV)}${box(0, 132, 320, 3, CURB)}${box(0, 135, 320, 76, ROAD)}<path d="M0 172H92M226 172H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="16 10"/>${BW(160, 48, 138, 5, 15, 8, 0.2)}<path d="M104 138L101 168M222 176L226 208" stroke="${WHITE}" stroke-width="5"/>${box(0, 211, 320, 4, CURB)}${box(0, 215, 320, 16, PAV)}
    ${shadow(54, 166, 32, 3)}${car(54, 167, 1, '#5f97c4', '#44769f')}${shadow(270, 204, 34, 3)}${car(272, 206, 1.1, '#e0b040', '#b98a2c', -1)}
    ${shadow(160, 196, 15, 3)}${back(160, 196, 1.3, { top: '#c9634e', arm: [[-8.6, -13.5], [9.5, -36]] })}
    <path d="M0 115h320v4H0zM158 0h4v116h-4z" fill="${WHITE}"/>${plus(160, 52)}${down(160, 118)}
    ${band(262, 230, 'みちを よこぎる ばしょ', '#36506b', 16)}`);

  add('cww-compound', '320 244', 'えいごをまなぶひとむけのじてんは、おうだんほどうを、おうだん（クロッシング）とほどう（サイドウォーク）のくみあわせとしている', `
    ${bg(244, '#b98a5e')}<path d="M0 50H320M0 128H320M0 200H320" stroke="#a97b50" stroke-width="2"/><path d="M0 0H320V14H0Z" fill="#a97b50"/>
    <path d="M22 42H298V216H22Z" fill="${INK}" opacity=".2" transform="translate(4 6)"/><rect x="20" y="40" width="280" height="176" rx="5" fill="#36506b"/><path d="M28 44H292V207H28Z" fill="#e2d3ae"/><path d="M160 50Q120 38 32 44V202Q120 196 160 208Q200 196 288 202V44Q200 38 160 50Z" fill="#f8eed6"/><path d="M160 50Q148 45 132 43V199Q150 202 160 208Q170 202 188 199V43Q172 45 160 50Z" fill="#e6d8b6"/><path d="M160 50V208" stroke="#c9b68c" stroke-width="2"/>
    <svg style="overflow:hidden" x="42" y="58" width="96" height="60"><rect width="96" height="60" fill="${ROAD}"/><path d="M0 0h96v8H0zM0 52h96v8H0z" fill="${PAV}"/><path d="M0 30H96" stroke="${WHITE}" stroke-width="2" stroke-dasharray="10 7"/><path d="M48 56V20" stroke="#f2c230" stroke-width="7"/><path d="M48 4L37 22H59Z" fill="#f2c230"/></svg>
    <svg style="overflow:hidden" x="182" y="58" width="96" height="60"><rect width="96" height="60" fill="#dcebee"/><path d="M0 28H96V52H0Z" fill="${PAV}"/><path d="M0 50H96V54H0Z" fill="${CURB}"/><path d="M0 54H96V60H0Z" fill="${ROAD}"/><path d="M20 28L16 50M74 28L80 50" stroke="${PAVD}" stroke-width="1.500"/>${tree(16, 30, 0.7)}${tree(80, 30, 0.7)}${man(48, 48, 0.82, { top: '#c9634e', ...WALK })}</svg>
    ${plus(160, 90)}
    ${B(88, 143, 'おうだん', INK, 17)}${T(88, 164, 'クロッシング', 13.5, '#a34a38')}${T(88, 185, '（よこぎる）', 12.5)}${B(230, 143, 'ほどう', INK, 17)}${T(230, 164, 'サイドウォーク', 13.5, '#a34a38')}${T(230, 185, '（あるく みち）', 12.5)}
    <path d="M286 226L306 60l7 1l-19 166l-5 7z" fill="#e0b040"/><path d="M310 60.500l3 .5l-19 166l-3 -.4z" fill="#b98a2c"/><path d="M306 60l1 -9l7 1l-1 9z" fill="#c9634e"/>
    ${yr(160, 24, 'わえい じてん', 15, '#36506b')}`);

  {
    const P = PV(196, 62, 222), rail = (z) => { const y = 62 + 160 / (1 + z), k = (y - 62) / 160, x = P.p(124, y); return box(n1(x - 3 * k), n1(y - 44 * k), n1(6 * k), n1(44 * k), '#e9ece8'); };
    const pole2 = (h, w, c) => { const Y = z => 62 + 160 / (1 + z), a = Y(0), b = Y(6); return `<path d="M${P.p(124, a)} ${a - h}L${P.p(124, b)} ${n1(b - h * (b - 62) / 160)}V${n1(b - (h - w) * (b - 62) / 160)}L${P.p(124, a)} ${a - h + w}Z" fill="${c}"/>`; };
    add('cww-hodou', '320 256', 'ほどうは、ひとがあんぜんにあるけるように、どうろをくぎってきめたぶぶん', `
    ${bg(256, '#dcebee')}${cloud(270, 24, 0.8)}${town(78, '#c3d8de', [[120, 0], [150, 30], [186, 18], [214, 34], [260, 22], [320, 30]])}${box(0, 74, 320, 150, '#a3c295')}${house(8, 88, 70, 46, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(110, 86, 1)}${tree(140, 82, 0.8)}${tree(292, 98, 1.3)}
    ${P.s(-120, 124, 76, 224, PAV)}<path d="M${P.p(-120, 100)} 100H${P.p(124, 100)}M${P.p(-120, 130)} 130H${P.p(124, 130)}M0 176H${P.p(124, 176)}M${P.p(2, 76)} 76L0 ${n1(62 + 160 * 196 / 194)}" stroke="${PAVD}" stroke-width="1.500"/>${P.s(116, 130, 76, 224, CURB)}${P.s(130, 420, 76, 224, ROAD)}${pd(P, 62, 222, 270, 4, 78, 0.5, WHITE, 0.2)}
    ${carF(P.p(200, 160), 160, 1.15, '#5f97c4', '#44769f', true)}${carF(P.p(350, 126), 126, 0.85, '#c9634e', '#9f4536')}
    ${[4, 2.4, 1.4, 0.75, 0.3, 0].map(rail).join('')}${pole2(42, 5, '#f7f8f4')}${pole2(24, 5, '#cfd6d4')}
    ${shadow(38, 206, 22, 4)}${person(38, 206, 1.75, { top: '#5f9f7f', long: true })}${shadow(80, 206, 17, 3)}${person(80, 206, 1.35, { top: '#e0b040', hair: '#3f362f' })}
    ${tg(60, 116, 'ほどう', null, null, 15)}${tg(256, 196, 'くるまの みち', null, null, 13)}
    ${band(256, 224, 'みちを くぎって ひとの ばしょに', '#3d5f4c', 16)}`);
  }

  add('cww-law', '320 254', 'どうろこうつうほうでは、ほどうはえんせきやさくでくぎったぶぶん、おうだんほどうはひょうしきとどうろのしろいひょうじでしめしたぶぶん', `
    ${bg(254, '#dcebee')}${town(96, '#c3d8de', [[34, 34], [70, 50], [112, 28], [160, 42], [206, 30], [250, 48], [320, 32]])}${house(12, 100, 48, 30, '#fbf1d9', '#5f9f7f', '#e2cfa8')}${tree(92, 100, 1.1)}${tree(140, 100, 0.9)}
    ${box(0, 98, 160, 72, PAV)}<path d="M0 126H160M40 98L28 170M88 98L84 170M136 98L144 170" stroke="${PAVD}" stroke-width="1.500"/>${shadow(48, 142, 15, 3)}${man(46, 142, 1.3, { top: '#e0b040', ...WALK })}${shadow(94, 142, 15, 3)}${man(92, 142, 1.3, { top: '#c9634e', long: true, ...WALK })}
    ${box(0, 170, 160, 7, '#cfc6ae')}${box(0, 177, 160, 7, CURB)}${box(0, 184, 160, 32, ROAD)}<path d="M8 128h5v46H8zM55 128h5v46h-5zM102 128h5v46h-5zM149 128h5v46h-5z" fill="#d9dedb"/><path d="M0 132H160v5H0zM0 148H160v5H0z" fill="#f7f8f4"/><path d="M0 136H160v1.500H0zM0 152H160v1.500H0z" fill="#aab4b2"/>
    ${box(160, 98, 160, 14, PAV)}${box(160, 110, 160, 4, CURB)}${box(160, 114, 160, 76, ROAD)}${BW(222, 38, 117, 5, 15, 8, 0.18)}<path d="M176 116L172 150M274 154L280 188" stroke="${WHITE}" stroke-width="4.500"/>${box(160, 190, 160, 5, CURB)}${box(160, 195, 160, 21, PAV)}${pole(290, 80, 110)}${sign(290, 60, 0.92)}
    <path d="M158 0h4v216h-4z" fill="${WHITE}"/>
    ${tg(80, 20, 'ほどう', null, null, 15.5)}${tg(238, 20, 'おうだんほどう', null, null, 15.5)}${tg(130, 112, 'さく', 104, 134, 13)}${tg(80, 199, 'えんせき', 104, 176, 13)}${tg(206, 60, 'ひょうしき', 276, 64, 13)}${tg(214, 203, 'しろい せん', 222, 181, 13)}
    ${cap2(254, 216, 'えんせき・さく', 'ひょうしき・しろい せん', '#3d5f4c', '#36506b', 13)}`);

  add('cww-not-hodou', '320 254', 'おうだんほどうは、くるまもとおるどうろのうえにあり、えんせきでくぎられていない。なまえはにていてもほどうとはべつのばしょ', `
    ${bg(254, '#dcebee')}${cloud(30, 22, 0.7)}${box(196, 14, 124, 46, '#d5c7e0')}${[204, 228, 252, 276, 300].map(x => box(x, 22, 14, 14, '#f4f0f6') + box(x, 42, 14, 18, '#f4f0f6')).join('')}${house(60, 60, 56, 30, '#f0d9b5', '#8f6a52', '#d8bd8d')}${tree(26, 62, 1)}${tree(150, 62, 1)}
    ${box(0, 58, 320, 26, PAV)}<path d="M40 58L34 80M110 58L107 80M210 58L214 80M280 58L288 80" stroke="${PAVD}" stroke-width="1.500"/>${box(0, 80, 320, 6, CURB)}${box(0, 80, 320, 2, '#d8d0bd')}
    ${box(0, 86, 320, 94, ROAD)}<path d="M0 132H84M246 132H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="16 10"/>${BW(164, 52, 88, 6, 15.6, 8.4, 0.2)}<path d="M99 88L94 127M234 137L243 178" stroke="${WHITE}" stroke-width="5"/>
    ${box(0, 180, 320, 3, '#d8d0bd')}${box(0, 183, 320, 5, CURB)}${box(0, 188, 320, 34, PAV)}<path d="M50 188L42 222M130 188L126 222M210 188L216 222M280 188L290 222" stroke="${PAVD}" stroke-width="1.500"/>
    ${shadow(50, 124, 42, 4)}${car(50, 126, 1.3, '#c9634e', '#9f4536')}
    ${shadow(122, 214, 18, 3)}${man(124, 214, 1.4, { flip: -1, top: "#e0b040", ...WALK })}
    ${tg(44, 72, 'ほどう', null, null, 13.5)}${tg(44, 206, 'ほどう', null, null, 13.5)}${tg(250, 110, 'くるまの みちの うえ', 208, 154, 11.5)}${tg(274, 204, 'えんせき', 250, 184, 12.5)}
    ${band(254, 222, 'ほどうとは べつの ばしょ', '#8f3b30', 16)}`);

  {
    const P = PV(160, 50, 214);
    add('cww-1920', '320 262', '1920ねん、とうきょうのさいしょのおうだんほどうは、しでんのせんろをよこぎるためで「でんしゃろせんおうだんせん」とよばれた', `
    ${bg(262, '#e6dcc4')}<path d="M0 34L112 62V88L0 132Z" fill="#b99874"/><path d="M0 14L116 54V64L0 44Z" fill="#5d686f"/><path d="M320 34L208 62V88L320 132Z" fill="#a98766"/><path d="M320 14L204 54V64L320 44Z" fill="#4e585e"/><path d="M0 62L52 68V84L0 94ZM60 69L104 73V80L60 83Z" fill="#36506b"/><path d="M320 62L268 68V84L320 94ZM260 69L216 73V80L260 83Z" fill="#8f3b30"/><path d="M14 94V124L30 118V91ZM66 86V104L78 100V84Z" fill="#f3e6cb"/><path d="M306 94V124L290 118V91ZM254 86V104L242 100V84Z" fill="#f3e6cb"/>
    <path d="M0 132L112 86H208L320 132V216H0Z" fill="#b5a384"/>${P.s(76, 244, 84, 216, '#93836a')}${P.g(90, 230, 86, 214, '#7b624b', 0.13, 0.45)}${P.s(104, 112, 84, 216, '#c9d1d2')}${P.s(112, 115, 84, 216, '#5d686f')}${P.s(208, 216, 84, 216, '#c9d1d2')}${P.s(205, 208, 84, 216, '#5d686f')}
    <path d="M12 144H308L311 151H9ZM-2 196H322L324 206H-6Z" fill="${WHITE}"/>
    ${shadow(160, 132, 44, 5)}<path d="M122 46Q160 34 198 46L196 54H124Z" fill="#d8cba8"/><path d="M126 52H194V94H126Z" fill="#f1e4c4"/><path d="M131 58h17v27h-17zM152 58h16v27h-16zM172 58h17v27h-17z" fill="#b9d3da"/><path d="M124 92H196V124H124Z" fill="#7a4a35"/><path d="M124 92H196V97H124Z" fill="#a8694a"/><path d="M180 97H196V124H180Z" fill="#683d2b"/><circle cx="160" cy="108" r="6.500" fill="#fbeeb4"/><path d="M130 124H190V130H130Z" fill="#4a4038"/><path d="M134 130h7v5h-7zM179 130h7v5h-7z" fill="#3a4043"/><path d="M160 40V24M148 24H172" stroke="#5d686f" stroke-width="2.500"/><path d="M160 24V0" stroke="#6b6458" stroke-width="1.500"/>
    ${shadow(96, 188, 18, 3)}${man(94, 188, 1.55, { top: '#b3697a', hair: '#33302c', armN: [[0, -13], [6, -9], [4, -5]], extra: '<circle cx="-5" cy="-55" r="5" fill="#33302c"/><path d="M-6 -20L-7.500 -3H7.500L6 -20Z" fill="#b3697a"/><path d="M-6 -20L-7.500 -3H-2L-1 -20Z" fill="#96546a"/><path d="M-6.500 -27H6.500V-19H-6.500Z" fill="#e2c060"/><path d="M-10 -28h5v10h-5z" fill="#c9a13e"/>' })}${shadow(222, 188, 18, 3)}${man(224, 188, 1.6, { flip: -1, hat: 'bowl', top: '#5b6f82', bottom: '#4a4038', coat: '#5b6f82', ...WALK })}
    ${going(122, 176, 158, 176, '#e0a23c', 6)}
    ${yr(80, 19, '1920ねん とうきょう', 13.5)}${tg(278, 168, 'せん', 262, 148, 13)}
    ${capB(262, 210, '#5f4a36', '「でんしゃろせん おうだんせん」', 'しでんの せんろを よこぎる ため')}`);
  }

  add('cww-1949', '320 254', '1949ねんのほうりつのかいせいで、「おうだんほどう」ということばがほうりつのぶんにでてくる', `
    ${bg(254, '#e4dfcc')}${town(120, '#d3cbb0', [[40, 40], [90, 60], [230, 44], [280, 62], [320, 40]])}${house(-14, 156, 60, 44, '#b99874', '#5d686f', '#9f7f5e')}${house(276, 156, 60, 44, '#c9a67c', '#6b7276', '#ad8a62')}${box(0, 152, 320, 72, '#cbb78f')}${dots(4, 164, 312, 54, 18, 14, '#b9a279', 3.500)}
    <path d="M62 34h7v144h-7zM251 34h7v144h-7z" fill="#6b4a35"/><path d="M54 32L160 12L266 32V40H54Z" fill="#5d686f"/>${box(66, 40, 188, 104, '#a97b55')}${box(66, 40, 188, 5, '#8a6449')}<path d="M80 50H240V138H80Z" fill="${INK}" opacity=".16" transform="translate(3 3)"/>${box(80, 50, 160, 88, '#f8eed6')}
    <path d="M94 82H226M94 92H206M94 128H214" stroke="#a89a7c" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="9 5"/><rect x="88" y="98" width="144" height="24" rx="4" fill="#f2cf6b"/>${B(160, 116.5, 'おうだんほどう', INK, 18)}${T(160, 70, '1949ねんの ほうりつ', 14, '#8f3b30', 'middle', 700)}<circle cx="86" cy="55" r="2.500" fill="#c9634e"/><circle cx="234" cy="55" r="2.500" fill="#c9634e"/>
    ${shadow(104, 216, 22, 4)}${back(104, 216, 1.75, { top: '#6b7276', bottom: '#5a4a3c' })}<path d="M88 159Q87 143 104 143T120 159Z" fill="#7a6a58"/><path d="M84 157H124V161H84Z" fill="#5f5142"/>
    ${shadow(160, 218, 20, 3)}${back(160, 218, 1.35, { top: '#c9a05a', bottom: '#4f5d6e' })}
    ${shadow(216, 216, 22, 4)}${back(216, 216, 1.7, { top: '#7f9a86', bottom: '#5f7a68', hair: '#33302c' })}
    ${band(254, 222, 'ほうりつの ぶんに でて くる', '#5f4a36', 16)}`);

  {
    const cd = [
      `${box(0, 0, 100, 66, '#d5e0b8')}<path d="M0 40Q30 30 60 38T100 34V66H0Z" fill="#a9c27f"/>${quad(46, 62, 0.72, ['#a97b55', '#86603f', '#4a382c'], { legs: HOOF })}`,
      `${box(0, 0, 100, 66, '#f0dcc0')}<path d="M0 46Q26 32 52 44T100 40V66H0Z" fill="#b9b57a"/><path d="M12 48L16 20H34V48Z" fill="#d8a97c"/><path d="M12 21L25 9L38 21Z" fill="#b5503e"/><path d="M22 28h6v8h-6z" fill="#8f6a52"/><path d="M86 48Q78 26 86 12Q94 26 86 48Z" fill="#5f7f5a"/><path d="M42 42L58 45L74 42V58L58 61L42 58Z" fill="#8f3b30"/><path d="M44 39Q52 37 58 42Q64 37 72 39V55Q64 53 58 58Q52 53 44 55Z" fill="${WHITE}"/><path d="M48 44h6M48 49h6M62 44h6M62 49h6" stroke="#a89a7c" stroke-width="1.800"/>`,
      `${box(0, 0, 100, 66, '#cfdde6')}${box(0, 46, 100, 20, '#7fa9ba')}<path d="M60 46V24H70V18H76V24H86V46Z" fill="#b8a48a"/><path d="M58 24L65 14L72 24ZM76 24L82 14L88 24Z" fill="#7f6a5a"/><path d="M50 46H100V50H50Z" fill="#8fae7a"/><path d="M12 50H46L41 59H18Z" fill="#8a6449"/><path d="M28 50V22" stroke="#6b4a35" stroke-width="2.500"/><path d="M16 26Q28 22 42 26Q45 36 42 45Q28 41 16 45Q20 36 16 26Z" fill="${WHITE}"/><path d="M28 22L38 19L28 16Z" fill="#c9634e"/>`];
    add('cww-zebra-word', '320 270', 'ゼブラはしまうま。えいごにはいったのは1600ねんごろで、イタリアごのゼブラから。ラテンごの「やせいのうま」からきたのかもしれない', `
    ${bg(270, '#cfe5ec')}${sun(34, 30, 12)}<path d="M0 84Q60 66 130 80T320 72V134H0Z" fill="#c2a866"/>${box(0, 92, 320, 44, '#d9bf7c')}<path d="M262 96V62" stroke="#8a6449" stroke-width="5"/><path d="M220 62Q232 42 264 45T308 61Q264 71 220 62Z" fill="#7a9a5c"/><path d="M40 122l3 -9l3 9M214 126l3 -9l3 9M286 118l3 -9l3 9" stroke="#a88f4e" stroke-width="2.500" fill="none"/>
    ${shadow(120, 124, 46, 5)}${zebra(118, 124, 1.45)}${tg(250, 22, 'しまうま＝ゼブラ', null, null, 13.5)}
    ${box(0, 134, 320, 136, '#8a6420')}<clipPath id="cww-zebra-word-c"><rect width="100" height="66" rx="8"/></clipPath>
    ${cd.map((c, i) => `<g transform="translate(${5 + i * 105} 142)"><g clip-path="url(#cww-zebra-word-c)">${c}</g>${B(50, 84, ['ラテンご', 'イタリアご', 'えいご'][i], WHITE, 14.5)}${T(50, 104, ['「やせいの うま」', 'ゼブラ', '1600ねんごろ'][i], 12.5, WHITE)}</g>`).join('')}
    ${[107.5, 212.5].map(x => `<circle cx="${x}" cy="175" r="10" fill="${WHITE}"/>${next(x - 3, 175, '#d9753f')}`).join('')}${T(55, 262, 'かも しれない', 11.5, '#f6dc9c')}`);
  }

  {
    const bk = (x, c, d, a, b, z) => `<path d="M${x + 4} 48h128v114h-128z" fill="${INK}" opacity=".18"/><rect x="${x}" y="42" width="128" height="114" rx="4" fill="${c}"/><path d="M${x + 5} 47Q${x + 40} 42 ${x + 64} 52Q${x + 88} 42 ${x + 123} 47V149Q${x + 88} 144 ${x + 64} 154Q${x + 40} 144 ${x + 5} 149Z" fill="#f8eed6"/><path d="M${x + 64} 52Q${x + 56} 47 ${x + 48} 46V146Q${x + 58} 148 ${x + 64} 154Q${x + 70} 148 ${x + 80} 146V46Q${x + 72} 47 ${x + 64} 52Z" fill="#e6d8b6"/><path d="M${x + 14} 58h30M${x + 14} 66h26M${x + 86} 58h28M${x + 86} 66h22M${x + 14} 128h28M${x + 14} 136h22M${x + 86} 128h28M${x + 86} 136h18" stroke="#b5a684" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 4.500"/><rect x="${x + 5}" y="80" width="118" height="36" rx="4" fill="${d}"/>${B(x + 64, 98 + z * 0.36, b, INK, z)}${yr(x + 64, 24, a, 14, c)}`;
    add('cww-zebra-year', '320 254', 'ゼブラ・クロッシングということばがいつからかはじしょでちがう。1934ねんとするじしょと、1950〜55ねんとするじしょがある', `
    ${bg(254, '#e9dcc0')}${box(0, 0, 320, 8, '#8a6449')}${[0, 1, 2, 3].map(i => box(148 + i * 6, 118 - i % 2 * 6, 6, 44 + i % 2 * 6, ['#5f9f7f', '#c9634e', '#e0b040', '#5f97c4'][i])).join('')}
    ${bk(16, '#36506b', '#cfe0ec', 'じしょ ア', '1934ねん', 20)}${bk(176, '#8f3b30', '#f2d6b8', 'じしょ イ', '1950〜55ねん', 15)}
    ${box(0, 160, 320, 64, '#a9744a')}${box(0, 160, 320, 6, '#c9935f')}<path d="M0 194H320" stroke="#9a6740" stroke-width="2"/>
    ${person(160, 234, 1.9, { top: '#5f9f7f', mouth: 'M-1.800 -27L1.800 -27', arm: '<path d="M-6 -21.500L-12 -17L-7 -24M6 -21.500L8.600 -13.500" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-7" cy="-25" r="2" fill="#f3cfae"/>' })}${tg(218, 184, 'あれ？', null, null, 15)}
    ${band(254, 222, 'はじまりの としが ちがう', '#5f4a36', 16)}`);
  }

  {
    const P = PV(80, 74, 220), rd = c => P.s(-90, 250, 88, 222, c) + P.s(-74, 234, 88, 222, ROAD);
    const uk = `${box(0, 0, 160, 92, '#d5e2e6')}${terr(90, 66, '#c08a6c', '#ae7a60', -76, 2, 64)}${terr(90, 66, '#c08a6c', '#ae7a60', 108, 1, 64)}${box(0, 86, 160, 140, pvb)}${rd(cub)}${pd(P, 74, 220, 80, 3, 90, 0.5, WHITE, 0.9, 150)}${P.s(-74, 234, 156, 200, '#2f3438')}${zb(P, -74, 44, 22, 7, 156, 200)}${row(4, 156, 151, 5, 3.5)}${row(-4, 164, 206, 7, 5)}
      <g transform="translate(102 142) scale(.8)"><path d="M-17 -5h7v5h-7zM10 -5h7v5h-7z" fill="${INK}"/><rect x="-19" y="-64" width="38" height="61" rx="4" fill="#c0392f"/><path d="M12 -64H15Q19 -64 19 -60V-7Q19 -3 15 -3H12Z" fill="#99291f"/><path d="M-15 -58H15V-42H-15ZM-15 -30H15V-14H-15Z" fill="#cfe3ea"/><circle cx="-13" cy="-8.500" r="2.500" fill="#fbeeb4"/><circle cx="13" cy="-8.500" r="2.500" fill="#fbeeb4"/></g>${beacon(13, 160, 62, 6)}${beacon(148, 160, 62, 6)}${shadow(62, 188, 13, 3)}${man(60, 188, 1.25, { top: '#e0b040', ...WALK })}`;
    const us = `${box(0, 0, 160, 92, '#cfe3f0')}<path d="M0 90V30H22V46H36V14H42V8H48V14H54V60H64V90ZM98 90V54H106V22H126V40H138V6H160V90Z" fill="#9db4c4"/><path d="M4 36h14v4H4zM4 46h14v4H4zM4 56h14v4H4zM40 22h10v4H40zM40 32h10v4H40zM40 42h10v4H40zM110 30h12v4h-12zM110 40h12v4h-12zM110 50h12v4h-12zM142 16h14v4h-14zM142 26h14v4h-14zM142 36h14v4h-14z" fill="#dbe8ef"/>${box(0, 86, 160, 140, '#d5d3cb')}${rd('#a9a79f')}${P.s(76, 79, 88, 150, '#eebf3f')}${P.s(81, 84, 88, 150, '#eebf3f')}${zb(P, -62, 36, 18, 8, 156, 200)}<path d="M${P.p(-70, 148)} 148H${P.p(76, 148)}V151H${P.p(-70, 151)}Z" fill="${WHITE}"/>
      ${carF(P.p(4, 142), 142, 1.02, '#eebf3f', '#c9972a')}<rect x="${n1(P.p(4, 142) - 9)}" y="101.500" width="18" height="7" rx="2" fill="${WHITE}"/><path d="M137 170v-20q0 -8 7 -8t7 8v20z" fill="#c9634e"/><path d="M146 143q5 1 5 7v20h-5z" fill="#a34a38"/><path d="M133 154h22v5h-22zM134 168h20v5h-20z" fill="#a34a38"/>${shadow(100, 188, 13, 3)}${man(102, 188, 1.25, { flip: -1, top: '#5f9f7f', long: true, ...WALK })}`;
    add('cww-us-uk', '320 262', 'イギリスではゼブラ・クロッシング、アメリカではクロスウォークとよぶのがふつう', `
    ${bg(262, ROAD)}<svg style="overflow:hidden" width="160" height="222">${uk}</svg><svg style="overflow:hidden" x="160" width="160" height="222">${us}</svg><path d="M158 0h4v222h-4z" fill="${WHITE}"/>
    ${tg(80, 18, 'イギリス', null, null, 15)}${tg(240, 18, 'アメリカ', null, null, 15)}
    ${cap2(262, 222, 'ゼブラ クロッシング', 'クロスウォーク', '#8f3b30', '#36506b', 14.5)}`);
  }

  // ---------- どうぶつの なまえ ----------
  {
    const leaf = (x, y, r, s = 1, c = '#5f9f7f') => at(x, y, r, s, `<path d="M0 0Q14 -16 38 -10Q26 8 0 0Z" fill="${c}"/>`);
    const sea = `<path d="M0 74q9 -5 18 0t18 0M100 96q9 -5 18 0t18 0" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".8"/>`;
    add('cww-animals', '320 266', 'イギリスのおうだんほどうには、ペリカン、パフィン、トゥーカン、ペガサスと、どうぶつのなまえがついている', `
    ${bg(266, '#cfe5ec')}<svg style="overflow:hidden" width="160" height="116">${box(0, 0, 160, 116, '#cfe5ec')}${box(0, 54, 160, 62, '#7fb0c6')}<path d="M0 54Q50 42 160 52V58H0Z" fill="#94bb83"/>${sea}<ellipse cx="68" cy="90" rx="42" ry="5" fill="#5f93ab"/>${pel(64, 90, 0.8)}</svg>
    <svg style="overflow:hidden" x="160" width="160" height="116">${box(0, 0, 160, 116, '#dfe9e4')}${box(0, 50, 160, 66, '#6a98bd')}<path d="M0 74Q40 60 74 76Q120 72 160 84V116H0Z" fill="#8f9a86"/><path d="M0 74Q40 60 74 76Q120 72 160 84V90Q120 80 72 84Q40 70 0 84Z" fill="#94bb83"/>${puf(70, 84, 1.05)}</svg>
    <svg style="overflow:hidden" y="118" width="160" height="116">${box(0, 0, 160, 116, '#a9cf9f')}${leaf(-4, 30, 20, 1.6, '#5f9f7f')}${leaf(164, 20, 150, 1.6, '#4a8066')}${leaf(168, 84, 190, 1.500, '#5f9f7f')}<path d="M0 82Q80 72 160 82V90Q80 80 0 92Z" fill="#8a6449"/>${tou(62, 75, 1)}${leaf(16, 84, 40, 0.8, '#4a8066')}</svg>
    <svg style="overflow:hidden" x="160" y="118" width="160" height="116">${box(0, 0, 160, 116, '#c9b8dc')}${cloud(24, 26, 0.7)}${cloud(144, 56, 0.7)}${cloud(40, 98, 1.6)}${cloud(110, 100, 1.6)}${peg(66, 95, 0.84)}</svg>
    <path d="M158 0h4v234h-4zM0 115h320v4H0z" fill="${WHITE}"/>
    ${tg(42, 15, 'ペリカン', null, null, 13)}${tg(276, 104, 'パフィン', null, null, 13)}${tg(50, 217, 'トゥーカン', null, null, 13)}${tg(281, 131, 'ペガサス', null, null, 13)}
    ${band(266, 234, 'おうだんほどうに どうぶつの なまえ', '#36506b', 15.5)}`);
  }

  add('cww-pelican', '320 260', 'ペリカンは、ほこうしゃようのしんごうでうごかすおうだんほどう。いまはあたらしいパフィンにかわってきている', `
    ${bg(260, '#d5e2e6')}${terr(96, 72, '#c08a6c', '#ae7a60', -12, 6, 62)}${box(0, 92, 320, 14, pvb)}${box(0, 104, 320, 4, cub)}${box(0, 108, 320, 74, UKR)}<path d="M0 144H96M242 144H320" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 9"/><path d="M126 111L112 180M208 111L222 180" stroke="${WHITE}" stroke-width="4" stroke-dasharray="4 5"/><path d="M106 110L101 140M232 148L238 180" stroke="${WHITE}" stroke-width="5"/>${box(0, 182, 320, 5, cub)}${box(0, 187, 320, 40, pvb)}
    ${shadow(54, 138, 34, 3)}${car(58, 139, 1.12, '#4a5f7e', '#36475f')}${shadow(284, 172, 36, 4)}${car(280, 174, 1.25, '#5f9f7f', '#4a8066', -1)}
    ${box(219, 60, 4, 44, '#4d5a62')}${psig(221, 50, 0.95, 1)}
    ${shadow(158, 132, 11, 2)}${back(158, 132, 1.05, { top: '#c9634e' })}${shadow(182, 164, 14, 3)}${back(182, 164, 1.3, { top: '#e0b040', hair: '#3f362f' })}
    ${box(90, 160, 5, 56, '#4d5a62')}<rect x="82" y="162" width="21" height="26" rx="4" fill="#e9bb45"/><circle cx="92.500" cy="175" r="6" fill="${WHITE}"/><circle cx="92.500" cy="175" r="3.500" fill="#d9dedb"/>${shadow(62, 218, 18, 3)}${man(60, 218, 1.45, { top: '#7d6a97', long: true, armN: [[0, -13], [9, -12], [18, -12]] })}
    <rect x="38" y="6" width="156" height="62" rx="16" fill="${WHITE}"/><rect x="42" y="10" width="148" height="54" rx="12" fill="#b4d3e0"/>${pel(74, 46, 0.34)}${puf(154, 45, 0.5)}${next(113, 32, '#d9753f')}${T(80, 60, 'ペリカン', 12)}${T(154, 60, 'パフィンへ', 12)}
    ${band(260, 226, 'しんごうで わたる', '#36506b', 16)}`);

  add('cww-puffin', '320 260', 'パフィンは、あるくひとにやさしい、かしこいおうだんほどう、ということばのあたまのおとから', `
    ${bg(260, '#dfe9e4')}<svg style="overflow:hidden" width="140" height="210">${box(0, 0, 140, 210, '#dfe9e4')}${cloud(110, 58, 0.6)}${box(0, 92, 140, 118, '#6a98bd')}<path d="M80 112q8 -5 16 0t16 0M96 134q8 -5 16 0t16 0" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".7"/><path d="M0 146Q50 132 92 150Q112 160 104 210H0Z" fill="#8f9a86"/><path d="M0 146Q50 132 92 150L90 160Q46 142 0 158Z" fill="#94bb83"/><path d="M30 168l10 20M66 166l-6 26" stroke="#7d8774" stroke-width="4"/>${puf(54, 150, 1.6)}</svg>
    <svg style="overflow:hidden" x="140" width="180" height="210">${box(0, 0, 180, 210, '#d5e2e6')}${box(0, 74, 180, 34, '#a9c990')}${tree(20, 98, 1)}${tree(150, 98, 1.100)}${box(0, 98, 180, 12, pvb)}${box(0, 108, 180, 4, cub)}${box(0, 112, 180, 72, UKR)}${box(0, 184, 180, 5, cub)}${box(0, 189, 180, 21, pvb)}<path d="M34 115L22 182M98 115L108 182" stroke="${WHITE}" stroke-width="4" stroke-dasharray="4 5"/><path d="M116 148L121 182" stroke="${WHITE}" stroke-width="5"/>
      ${shadow(156, 178, 34, 4)}${car(158, 180, 1.1, '#c9634e', '#9f4536', -1)}
      ${shadow(66, 172, 22, 4)}${man(64, 172, 1.5, { hair: '#d9d6cc', top: '#7d6a97', bottom: '#5a4a5e', head: 8, armN: [[0, -13], [5, -8], [11, -5]] })}<path d="M81 135Q88 131 88 139V171" stroke="#8a6449" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="80.500" cy="136" r="3.400" fill="#f3cfae"/>${box(13, 128, 4, 74, '#4d5a62')}${psig(15, 128, 0.85, 1)}</svg>
    <path d="M138 0h4v210h-4z" fill="${WHITE}"/>
    ${tg(69, 22, 'パフィン', null, null, 15.5)}${tg(69, 190, '（ツノメドリ）', null, null, 12.5)}${tg(231, 20, 'あるく ひとに やさしい', null, null, 12.5)}${tg(231, 46, 'かしこい', null, null, 13.5)}
    ${capB(260, 208, '#3d5f4c', 'やさしくて かしこい おうだんほどう', 'ことばの あたまの おとから「パフィン」', 15, 12.5)}`);

  {
    const P = PV(196, 60, 214);
    add('cww-toucan', '320 254', 'トゥーカンは「ふたりともわたれる」のしゃれ。あるくひととじてんしゃがわたれるおうだんほどう', `
    ${bg(254, '#d5e2e6')}${cloud(190, 26, 0.7)}${box(0, 60, 320, 164, '#a9c990')}${terr(82, 64, '#c08a6c', '#ae7a60', 230, 2, 60)}${tree(140, 80, 1.1)}${tree(112, 92, 1.5, '#6b9468')}${tree(300, 104, 1.6)}
    ${P.s(-300, 640, 76, 224, pvb)}${P.s(-176, 548, 76, 224, cub)}${P.s(-160, 532, 76, 224, UKR)}${pd(P, 60, 214, 190, 4, 78, 0.5, WHITE, 1, 124)}
    <path d="M${P.p(194, 130)} 130H${P.p(526, 130)}V134H${P.p(528, 134)}H${P.p(194, 134)}Z" fill="${WHITE}"/>${row(28, 320, 142, 6, 4)}${row(0, 320, 210, 9, 6)}
    ${carF(P.p(350, 126), 126, 1.05, '#e0b040', '#b98a2c')}
    ${shadow(104, 196, 24, 4)}${man(104, 196, 1.85, { top: '#5f97c4', happy: true, ...WALK })}${shadow(202, 198, 48, 4)}${bike(198, 198, 1.62, { top: '#c9634e', c: '#4f9a74', long: true, happy: true })}
    <circle cx="48" cy="54" r="42" fill="${WHITE}"/><circle cx="48" cy="54" r="38" fill="#a9cf9f"/><path d="M13 70Q48 62 83 70V76Q48 68 13 78Z" fill="#8a6449"/>${tou(38, 66, 0.72)}
    ${tg(48, 104, 'トゥーカン', null, null, 13)}${tg(45, 172, 'あるく ひと', null, null, 12)}${tg(277, 160, 'じてんしゃ', null, null, 12.5)}
    ${band(254, 222, 'ふたりとも わたれる', '#36506b', 17)}`);
  }

  add('cww-pegasus', '320 260', 'ペガサスは、うまにのったひとも、あるくひとやじてんしゃといっしょにわたれるおうだんほどう', `
    ${bg(260, '#dbe6ee')}${cloud(100, 26, 0.8)}<path d="M0 84Q70 58 150 76T320 66V120H0Z" fill="#a9c990"/><path d="M0 100Q90 84 180 96T320 90V124H0Z" fill="#8fb57c"/>${tree(24, 112, 1.2)}${tree(196, 104, 1.1)}${tree(168, 108, 0.9, '#6b9468')}${tree(306, 112, 1.3)}<path d="M50 96v24M80 96v24M110 96v24M140 96v24M42 102H150M42 111H150" stroke="#a97b55" stroke-width="3.500"/>
    ${box(0, 118, 320, 108, pvb)}${box(0, 132, 320, 94, UKR)}${box(0, 129, 320, 4, cub)}${row(0, 320, 142, 6, 4)}${row(0, 320, 217, 9, 6)}
    ${shadow(76, 196, 56, 6)}${quad(76, 198, 1.24, ['#9a6a48', '#7c5338', '#4a382c'], { over: '<path d="M-10 -47H9L7 -34H-7Z" fill="#c9634e"/><path d="M43 -58L20 -50" stroke="#4a382c" stroke-width="1.800"/>', legs: HOOF })}${kid(74, 140, 1.24, { top: '#4f6f8c', bottom: '#e6dcc4', armN: [[0, -13], [7, -7], [15, -6]], legN: [[1, 0], [8, 7], [4, 17]] })}<path d="M64 104Q64 95 75 95T86 103L91 105H64Z" fill="#33383d"/>
    ${shadow(184, 208, 20, 4)}${man(182, 208, 1.55, { top: '#e0b040', long: true, happy: true, ...WALK })}${shadow(266, 206, 40, 4)}${bike(264, 206, 1.32, { top: '#5f9f7f', c: '#c9634e' })}
    <circle cx="272" cy="44" r="38" fill="${WHITE}"/><circle cx="272" cy="44" r="34" fill="#c9b8dc"/>${cloud(262, 69, 0.6)}${cloud(284, 69, 0.6)}${peg(270, 69, 0.52)}
    ${tg(196, 44, 'ペガサス', null, null, 13)}${tg(26, 142, 'うま', null, null, 13)}${tg(186, 107, 'あるく ひと', null, null, 12.5)}${tg(270, 103, 'じてんしゃ', null, null, 12.5)}
    ${band(260, 226, 'うまに のった ひとも わたれる', '#5b4a66', 16)}`);

  // ---------- ゼブラゾーン ----------
  {
    // うえから。みぎへ すすむ くるまは うえがわ（ひだりがわ つうこう）
    const hat = (id, d, l) => `<clipPath id="${id}"><path d="${d}"/></clipPath><path clip-path="url(#${id})" d="${l}" stroke="${WHITE}" stroke-width="7"/><path d="${d}" fill="none" stroke="${WHITE}" stroke-width="3.500" stroke-linejoin="round"/>`;
    add('cww-zebrazone', '320 254', 'にほんで「ゼブラゾーン」とよばれるしまは、せいしきには「どうりゅうたい」。おうだんほどうとはべつのもの', `
    ${bg(254, '#a3c295')}${roof(10, 0, 62, 14, '#8aa0ab', '#74898f')}${bush(102, 10, 10)}${bush(300, 210, 12)}
    <path d="M0 58H40L128 14H320V34H132L44 78H0Z" fill="${PAV}"/><path d="M0 76H43L131 32H320V190H0Z" fill="${CURB}"/><path d="M0 80H44L132 36H320V186H0Z" fill="${ROAD}"/>${box(0, 186, 320, 4, CURB)}${box(0, 190, 320, 32, PAV)}<path d="M50 190V222M130 190V222M210 190V222" stroke="${PAVD}" stroke-width="1.500"/>
    <path d="M0 131H266" stroke="${WHITE}" stroke-width="4"/>${hat('cww-zebrazone-c', 'M52 128L142 82H176V128Z', [...Array(9)].map((_, i) => `M${40 + i * 20} 134L${70 + i * 20} 74`).join(''))}
    <path d="M178 82H262" stroke="${WHITE}" stroke-width="3"/><path d="M264 38V129" stroke="${WHITE}" stroke-width="6"/><path d="M196 60H226" stroke="${WHITE}" stroke-width="4"/><path d="M240 60L224 52V68Z" fill="${WHITE}"/><path d="M202 101H224V114" stroke="${WHITE}" stroke-width="4" fill="none"/><path d="M224 125L216 111H232Z" fill="${WHITE}"/>
    <path d="${[...Array(10)].map((_, i) => `M276 ${39 + i * 15}h36v8h-36z`).join('')}" fill="${WHITE}"/>
    ${carT(36, 104, 1.45, '#5f97c4', '#44769f', 90)}${carT(222, 160, 1.45, '#c9634e', '#9f4536', -90)}
    ${tg(74, 40, 'ゼブラゾーン', 134, 104, 14.5)}${tg(92, 160, 'おうだんほどうでは ない', null, null, 12)}${tg(256, 204, 'おうだんほどう', 294, 167, 12.5)}
    ${band(254, 222, 'ほんとうの なまえは「どうりゅうたい」', '#36506b', 15)}`);

    add('cww-zebrazone-purpose', '320 268', 'どうりゅうたいは、くるまをしまにそってはしらせ、うせつレーンなどにあんぜんにいれるためのもの', `
    ${bg(268, '#a3c295')}${bush(20, 40, 16)}${bush(26, 190, 18)}${bush(304, 30, 14)}${bush(300, 176, 17)}${roof(0, 86, 40, 50, '#d9a066', '#b98246')}
    <path d="M48 0H70V112L126 206V236H98V212L48 128Z" fill="${PAV}"/>${box(270, 0, 22, 236, PAV)}<path d="M66 0H274V236H122V206L66 112Z" fill="${CURB}"/><path d="M70 0H270V236H126V205L70 111Z" fill="${ROAD}"/>
    <path d="M203 24V236" stroke="${WHITE}" stroke-width="4"/>${hat('cww-zebrazone-purpose-c', 'M200 208L140 108V96H200Z', [...Array(9)].map((_, i) => `M130 ${84 + i * 18}L210 ${120 + i * 18}`).join(''))}<path d="M138.500 28V96" stroke="${WHITE}" stroke-width="3.500"/><path d="M74 24H202" stroke="${WHITE}" stroke-width="6"/><path d="M104 74V50" stroke="${WHITE}" stroke-width="4"/><path d="M104 36L96 52H112Z" fill="${WHITE}"/><path d="M80 5h10v13H80zM102 5h10v13h-10zM124 5h10v13h-10zM146 5h10v13h-10zM168 5h10v13h-10zM190 5h10v13h-10zM212 5h10v13h-10zM234 5h10v13h-10zM256 5h10v13h-10z" fill="${WHITE}"/>
    ${carT(237, 118, 1.6, '#5f97c4', '#44769f', 180)}
    <path d="M152 176L117 118Q108 98 126 90Q170 78 170 60" stroke="#f2c230" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M170 36L157 60H183Z" fill="#f2c230"/>${carT(160, 200, 1.6, '#c9634e', '#9f4536', -28)}
    ${tg(258, 48, 'うせつレーン', 186, 66, 13)}${tg(262, 160, 'しま', 184, 146, 13.5)}
    ${band(268, 234, 'しまに そって すすむ', '#36506b', 16.5)}`);

    const pan = (x, m, kidC) => `<svg style="overflow:hidden" x="${x}" width="160" height="212">${box(0, 0, 160, 212, '#dcebee')}${town(58, '#c3d8de', x ? [[30, 34], [70, 22], [110, 40], [160, 26]] : [[44, 26], [90, 40], [130, 22], [160, 34]])}${tree(x ? 24 : 136, 60, 0.9)}${house(x ? 104 : 14, 60, 40, 22, '#fbf1d9', x ? '#5f97c4' : '#b5503e', '#e2cfa8')}${box(0, 56, 160, 12, PAV)}${box(0, 66, 160, 4, CURB)}${box(0, 70, 160, 88, ROAD)}${m}${box(0, 158, 160, 5, CURB)}${box(0, 163, 160, 50, PAV)}<path d="M40 163L30 212M120 163L130 212" stroke="${PAVD}" stroke-width="1.500"/>${kidC}</svg>`;
    add('cww-look', '320 256', 'ほどうから、おうだんほどうのしまと、こうさてんのてまえのどうりゅうたいのしまをくらべる。どうろにはでずにみるだけ', `
    ${bg(256, PAV)}${pan(0, `<path d="M0 112H26M138 112H160" stroke="${WHITE}" stroke-width="3"/>${BW(80, 36, 73, 6, 14.3, 7.5, 0.2)}`, shadow(80, 200, 20, 3) + back(80, 200, 1.4, { top: '#e0b040' }))}
    ${pan(160, `<path d="M0 144H160" stroke="${WHITE}" stroke-width="3.500"/>${hat('cww-look-c', 'M10 141L74 98H142L150 141Z', [...Array(9)].map((_, i) => `M${-8 + i * 22} 146L${30 + i * 20} 92`).join(''))}<path d="M144 98H160" stroke="${WHITE}" stroke-width="3"/>`, shadow(80, 200, 20, 3) + back(80, 200, 1.4, { top: '#5f97c4', hair: '#3f362f' }))}
    <path d="M158 0h4v212h-4z" fill="${WHITE}"/>${tg(80, 20, 'おうだんほどう', null, null, 14)}${tg(240, 20, 'ゼブラゾーン', null, null, 14)}
    ${capB(256, 204, '#3d5f4c', 'しまの むきは おなじかな？', 'ほどうから みるだけ', 15.5, 13.5)}`);
  }

  // ---------- かたちの うつりかわり ----------
  {
    const G = 1, ps = (n, x0, d, y, h, w) => `<path d="${[...Array(n)].map((_, i) => `M${n1(x0 + i * d)} ${y}h${w}v${h}h${-w}z`).join('')}" fill="${WHITE}"/>`;
    const carO = (x, y, s, c, d, r) => carT(x, y, s, c, d, r);
    const pan = (x, m, a, b) => `<svg style="overflow:hidden" x="${x}" width="160" height="222">${box(0, 0, 160, 222, '#b9a985')}${box(16, 0, 128, 222, '#9b8f78')}${box(19, 0, 122, 222, '#7d8486')}<path d="M80 0V74M80 172V222" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="12 8"/>${m}${carT(48, 206, 1.15, a[0], a[1])}${carT(112, 52, 1.15, b[0], b[1], 180)}</svg>`;
    const side = box(20, 80, 120, 7, WHITE) + box(20, 159, 120, 7, WHITE);
    add('cw-1960-two', '320 262', '1960ねんのさいしょのかたちは2しゅるい。2ほんせんと、りょうがわにせんがありしまがまんなかでくいちがうもの', `
    ${bg(262, '#b9a985')}${pan(0, side + topP(54, 112, 1.05, '#5f97c4', 90, '#3f362f') + topP(100, 136, 1.05, '#c9634e', -90), ['#6f9a86', '#527864'], ['#e0d8c2', '#b9b19c'])}
    ${pan(160, side + ps(6, 22, 20, 87, 36, 10) + ps(6, 32, 20, 123, 36, 9) + topP(76, 126, 1.05, '#e0b040', 90), ['#4a5f7e', '#36475f'], ['#b5503e', '#8f3b30'])}
    ${bush(6, 40, 8)}${bush(154, 200, 8)}${bush(314, 60, 8)}<path d="M158 0h4v262h-4z" fill="${WHITE}"/>${yr(160, 19, '1960ねん', 15.5)}
    ${cap2(262, 222, '2ほんせん', 'くいちがう しま', '#6b4a33', '#4f6b5a', 15.5)}<path d="M158 222h4v40h-4z" fill="${WHITE}"/>`);

    const P = PV(176, 62, 220), lad = `<path d="M282 58L291 130M298 58L307 130" stroke="#a97b55" stroke-width="5" stroke-linecap="round"/><path d="M283.500 68H299M285 80H301M286.500 92H302M288 104H304M289.500 116H305" stroke="#c9935f" stroke-width="4"/>`;
    add('cw-1965-ladder', '320 256', '1965ねん、くいちがうしまから、たんじゅんなはしごがたにかわった', `
    ${bg(256, '#d5e5ea')}${cloud(150, 24, 0.7)}${town(80, '#bcd2d8', [[110, 0], [140, 24], [180, 14], [230, 30], [250, 0]])}${box(0, 76, 320, 148, '#b9bfa4')}${house(236, 108, 80, 56, '#d8bd8d', '#6b7276', '#bd9f70')}${tree(124, 82, 0.9)}${tree(100, 90, 1.200)}
    ${P.s(-52, 420, 78, 224, CURB)}${P.s(-40, 408, 78, 224, ROAD)}${P.s(182, 187, 78, 126, WHITE)}${P.s(-30, 398, 138, 146, WHITE)}${P.s(-30, 398, 196, 206, WHITE)}${zb(P, -30, 46.2, 24, 10, 142, 200)}
    ${shadow(208, 124, 22, 3)}${OLDC(208, 124, 1.05, '#e9e2cf', '#b9b19c')}
    ${lad}${shadow(166, 184, 18, 3)}${man(164, 184, 1.5, { top: '#5f97c4', ...WALK })}
    <rect x="8" y="42" width="84" height="76" rx="10" fill="${WHITE}"/><svg style="overflow:hidden" x="13" y="47" width="74" height="48"><rect width="74" height="48" fill="${ROAD}"/>${box(0, 3, 74, 4, WHITE)}${box(0, 41, 74, 4, WHITE)}${ps(5, 3, 15, 7, 17, 7)}${ps(5, 10.5, 15, 24, 17, 7)}</svg>${T(50, 111, 'まえの かたち', 11.5)}<circle cx="50" cy="128" r="11" fill="${WHITE}"/><path d="M43 125h14l-7 9z" fill="#d9753f" stroke="#d9753f" stroke-width="2" stroke-linejoin="round"/>
    ${yr(50, 21, '1965ねん', 15, '#4f6b5a')}${tg(262, 26, 'はしご', 291, 68, 14)}
    ${band(256, 222, 'はしごの かたち', '#4f6b5a', 17)}`);

    const Q = PV(150, 58, 222), dash = (a, b) => `<path d="M${Q.p(-86, a)} ${a}H${Q.p(386, a)}L${Q.p(388, b)} ${b}H${Q.p(-88, b)}Z" fill="none" stroke="#f2cf6b" stroke-width="2.200" stroke-dasharray="6 5"/>`;
    add('cw-1992-intl', '320 256', '1992ねん、りょうがわのせんをなくしたせかいとおなじゼブラになった', `
    ${bg(256, '#cfe0ec')}${[[0, 40, 40, '#b3c4cf'], [44, 56, 30, '#c5d2da'], [78, 34, 26, '#a5b9c6'], [186, 50, 30, '#c5d2da'], [220, 24, 40, '#a5b9c6'], [264, 44, 56, '#b3c4cf']].map(([x, y, w, c]) => box(x, y, w, 84 - y, c) + [0, 1, 2].map(i => y + 6 + i * 11 < 74 ? box(x + 5, y + 6 + i * 11, w - 10, 5, '#e3eef2') : '').join('')).join('')}${box(0, 76, 320, 148, PAV)}${tree(112, 82, 0.9)}${tree(190, 82, 0.9)}
    ${Q.s(-104, 404, 78, 224, CURB)}${Q.s(-94, 394, 78, 224, ROAD)}${Q.s(148, 153, 78, 122, WHITE)}${dash(129, 137)}${zb(Q, -84, 48, 25, 10, 142, 194)}${dash(199, 208)}
    ${carF(Q.p(290, 120), 120, 0.95, '#5f97c4', '#44769f')}
    ${shadow(152, 180, 18, 3)}${man(150, 180, 1.5, { top: '#e0b040', ...WALK })}
    <circle cx="44" cy="72" r="34" fill="${WHITE}"/><circle cx="44" cy="72" r="30" fill="#7fb0d0"/><path d="M22 52Q34 42 46 46Q50 54 40 58Q42 66 32 68Q24 64 22 52ZM36 76Q48 72 52 82Q48 94 40 100Q34 90 36 76ZM56 50Q68 52 73 66Q70 76 62 72Q54 62 56 50Z" fill="#7fb07a"/><path d="M44 42a30 30 0 0 1 0 60q18 -30 0 -60z" fill="${INK}" opacity=".1"/>
    ${yr(160, 20, '1992ねん', 15.5, '#36506b')}${tg(66, 118, 'せかいと おなじに', null, null, 13)}${tg(254, 164, 'せんが ない', 232, 203, 13)}
    ${band(256, 222, 'りょうがわの せんを なくした', '#36506b', 16.5)}`);
  }
})();
