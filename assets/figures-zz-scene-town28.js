// 場面の図：まちのなか その28（おうだんほどうの せん・ひしがた・とまる きまり）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, next, bg, shadow, cloud, tree, person, add } = window.AHA_SCENE;
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const ROAD = '#6f7b82', YEL = '#eebf3f';
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };
  const PAV = '#ddd0b6', PAVD = '#c9b998', CURB = '#b3a98f';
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
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const carT = (x, y, s, c, d, r = 0) => at(x, y, r, s, `<rect x="-10" y="-20" width="24" height="44" rx="7" fill="${INK}" opacity=".18"/><path d="M-13 -9h26v3h-26z" fill="${d}"/><rect x="-11" y="-22" width="22" height="44" rx="6.500" fill="${c}"/><path d="M5 -22Q11 -22 11 -15.500V15.500Q11 22 5 22Z" fill="${d}"/><path d="M-8.500 -10Q0 -14 8.500 -10L7 -3H-7Z" fill="#dcebee"/><path d="M-7 12H7L8.500 17Q0 19 -8.500 17Z" fill="#bcd3da"/><path d="M-9 -21h5v2.500h-5zM4 -21h5v2.500h-5z" fill="#fbeeb4"/>`);
  const pd = (P, vy, yb, x, w, y0, D, c = WHITE, o = 0, y1 = 999) => { let d = ''; const H = yb - vy, Y = z => vy + H / (1 + z); for (let i = 0; i < 40; i++) { const a = Math.min(Y(o + i * D), y1), b = Math.max(Y(o + i * D + D / 2), y0); if (a <= y0) break; if (b >= a) continue; d += `M${P.p(x - w, a)} ${n1(a)}L${P.p(x + w, a)} ${n1(a)}L${P.p(x + w, b)} ${n1(b)}L${P.p(x - w, b)} ${n1(b)}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const topP = (x, y, s, c, r = 0, hair = '#5a4334') => at(x, y, r, s, `<ellipse cx="2" cy="3" rx="13" ry="8" fill="${INK}" opacity=".2"/><path d="M-6 -5V-11M6 5V10" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${c}"/><circle cx="-11" cy="-5" r="3" fill="#f3cfae"/><circle cx="11" cy="-3" r="3" fill="#f3cfae"/><circle r="7.500" fill="${hair}"/><circle cx="-2" cy="-2" r="3.500" fill="${WHITE}" opacity=".12"/>`);
  const roof = (x, y, w, h, c, d) => box(x, y, w, h, d) + box(x, y, w, n1(h / 2), c);
  const bush = (x, y, r) => `<circle cx="${x + 2}" cy="${y + 4}" r="${r}" fill="${INK}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.55)}" fill="#7fb497"/>`;
  const walker = (x, y, s) => at(x, y, 0, s, `<circle cx="0" cy="-9" r="3" fill="${INK}"/><path d="M0 -4V3M0 3L4 11M0 3L-4 11M0 -3.500L5 2M0 -3.500L-5 2" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>`);
  const sign = (x, y, s, kids) => at(x, y, 0, s, `<path d="M-22 -4L0 -25L22 -4V28H-22Z" fill="${WHITE}"/><path d="M-19 -3L0 -21L19 -3V25H-19Z" fill="#2f6fb0"/><path d="M0 -15L16 21H-16Z" fill="${WHITE}"/>${kids ? walker(-3.500, 9, 0.72) + walker(5, 11.500, 0.54) : walker(0, 7, 0.85)}<path d="M-11 18.500h4m3 0h3m3 0h3m3 0h3" stroke="${INK}" stroke-width="1.500"/>`);
  const pole = (x, a, b) => box(x - 2.5, a, 5, b - a, '#a3b0b6') + box(x + 0.5, a, 2, b - a, '#7d8b92');
  const barP = (cx, w, y0, y, h, k = 0.16) => { const f = v => w + (v - y0) * k; return `M${n1(cx - f(y))} ${n1(y)}H${n1(cx + f(y))}L${n1(cx + f(y + h))} ${n1(y + h)}H${n1(cx - f(y + h))}Z`; };
  const bars = (cx, w, y0, n, d, h, k) => [...Array(n)].map((_, i) => barP(cx, w, y0, y0 + i * d, h, k)).join('');
  const zb = (P, x0, pitch, w, n, y0, y1, c = WHITE) => `<path d="${[...Array(n)].map((_, i) => { const a = x0 + i * pitch, b = a + w; return `M${P.p(a, y0)} ${y0}L${P.p(b, y0)} ${y0}L${P.p(b, y1)} ${y1}L${P.p(a, y1)} ${y1}Z`; }).join('')}" fill="${c}"/>`;
  const row = (x0, x1, y, d, r) => `<path d="M${x0} ${y}H${x1}" stroke="${WHITE}" stroke-width="${r}" stroke-dasharray="${r * 1.3} ${d}"/>`;
  const BW = (...a) => `<path d="${bars(...a)}" fill="${WHITE}"/>`;
  const bike = (x, y, s, o = {}) => { const { flip = 1, c = '#3f7fa8' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><circle cx="-17" cy="-11" r="11" fill="none" stroke="${INK}" stroke-width="2.600"/><circle cx="17" cy="-11" r="11" fill="none" stroke="${INK}" stroke-width="2.600"/><path d="M-17 -1V-21M-27 -11H-7M17 -1V-21M7 -11H27" stroke="#aab4b7" stroke-width=".8"/><path d="M-17 -11L-9 -25H11L0 -11ZM-9 -25L0 -11M17 -11L10 -29" stroke="${c}" stroke-width="2.800" fill="none" stroke-linejoin="round"/><path d="M-14 -28H-4" stroke="#4a4038" stroke-width="3.500" stroke-linecap="round"/><path d="M10 -29L14 -32" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>${kid(-8, -31, 1, { armN: [[0, -13], [11, -9], [21, -2]], legN: [[1, 0], [12, 6], [9, 17]], legF: [[-1, 0], [9, 7], [5, 13]], ...o, flip: 1 })}</g>`; };
  const capB = (h, y, c, a, b, z1 = 15.5, z2 = 13.5) => box(0, y, 320, h - y, c) + B(160, y + 23, a, WHITE, z1) + T(160, y + 45, b, z2, WHITE);

  // ---------- この ファイルの ぶひん ----------
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${n1(x - r * 0.4)} ${n1(y - r * 0.4)}l${n1(r * 0.8)} ${n1(r * 0.8)}m0 ${n1(-r * 0.8)}l${n1(-r * 0.8)} ${n1(r * 0.8)}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const wl = (d, w = 3, x = '') => `<path d="${d}" stroke="${WHITE}" stroke-width="${w}" fill="none"${x}/>`;
  // うえから みた ひしがた（l は すすむ むきの ながさ）
  const dia = (x, y, w, l, sw = 3.5, x2 = '') => `<path d="M${x} ${n1(y - l / 2)}L${n1(x + w / 2)} ${y}L${x} ${n1(y + l / 2)}L${n1(x - w / 2)} ${y}Z" fill="none" stroke="${WHITE}" stroke-width="${sw}" stroke-linejoin="round"${x2}/>`;
  // おくゆきの ある ひしがた（そとと うちの さんかくで わくに する）
  const diaP = (P, x, y0, y1, w, k = 0.3) => { const m = y0 + (y1 - y0) * 0.42, i0 = y0 + (m - y0) * k, i1 = y1 - (y1 - m) * k, w2 = w * (1 - k); return `<path d="M${P.p(x, y0)} ${y0}L${P.p(x + w, m)} ${n1(m)}L${P.p(x, y1)} ${y1}L${P.p(x - w, m)} ${n1(m)}ZM${P.p(x, i0)} ${n1(i0)}L${P.p(x - w2, m)} ${n1(m)}L${P.p(x, i1)} ${n1(i1)}L${P.p(x + w2, m)} ${n1(m)}Z" fill="${WHITE}" fill-rule="evenodd"/>`; };
  // みちを よこから。おくの ほどう、くるまの みち、てまえの ほどう
  const side = (y0, y1, h, far = 16) => box(0, y0 - far, 320, far, PAV) + box(0, y0 - 3, 320, 4, CURB) + box(0, y0, 320, y1 - y0, ROAD) + box(0, y1, 320, 5, CURB) + box(0, y1 + 5, 320, h - y1 - 5, PAV);
  const rain = (l, c = '#7fa9c4') => `<path d="${l.map(([x, y]) => `M${x} ${y}l-3 12`).join('')}" stroke="${c}" stroke-width="2.200" stroke-linecap="round"/>`;
  const round = (id, x, y, r, s) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  // みちに かく じてんしゃの しるし
  const bmark = (x, y, sx, sy, w = 3) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${WHITE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"><circle cx="-15" cy="6" r="10"/><circle cx="15" cy="6" r="10"/><path d="M-15 6L-7 -9H9L1 6ZM1 6L-9 -14M-14 -14H-4M15 6L8 -14H14"/></g>`;
  const brk = (d, c = '#f2c230', w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const HANDUP = (c, s = '#f3cfae') => `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10.500 -33" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${s}"/><circle cx="11.200" cy="-35" r="2" fill="${s}"/>`;
  const can = (x, y, s = 1) => at(x, y, 0, s, `<rect x="-10" y="-20" width="20" height="20" rx="2" fill="#a9b6bb"/><path d="M3 -20H8Q10 -20 10 -18V-2Q10 0 8 0H3Z" fill="#8a989f"/><rect x="-10" y="-15" width="20" height="9" fill="${WHITE}"/><ellipse cy="-20" rx="10" ry="3.200" fill="#dfe5e6"/><ellipse cy="-20" rx="7.500" ry="2" fill="${WHITE}"/>`);
  // くるまの なか（まえの まど の わく と ダッシュボード）
  const cabin = h => `<path d="M0 0H320V${h}H0ZM22 16Q14 100 8 184Q150 172 312 184Q306 100 298 16Q160 8 22 16Z" fill="#43505a" fill-rule="evenodd"/><path d="M0 188Q160 170 320 188V${h}H0Z" fill="#5b6973"/><path d="M0 188Q160 170 320 188V194Q160 176 0 194Z" fill="#76858f"/><rect x="132" y="12" width="56" height="17" rx="7" fill="#2f3a42"/><rect x="136" y="15" width="48" height="11" rx="4" fill="#a9c3cc"/>`;
  const wheel = `<path d="M186 250A50 46 0 0 1 286 250" stroke="#2f3336" stroke-width="12" fill="none"/><path d="M190 238A46 42 0 0 1 224 206" stroke="#565d61" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M212 250Q214 232 236 232T260 250Z" fill="#43494d"/>`;
  const hand = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-14 34L-6 6L10 12L6 36Z" fill="#5f97c4"/><path d="M-8 8Q-10 -8 2 -10Q14 -8 12 6Q6 16 -8 8Z" fill="#f3cfae"/><path d="M0 -8Q8 -4 11 4" stroke="#dba982" stroke-width="1.500" fill="none"/></g>`;

  // ---------- せんを なくした わけ ----------
  {
    const P = PV(160, 10, 214), pud = [0, 1, 2, 3, 4, 5, 6].map(i => { const a = -44 + i * 60; return `<path d="M${P.p(a + 32, 141)} 141Q${P.p(a + 46, 139)} 138 ${P.p(a + 58, 141)} 141L${P.p(a + 58, 186)} 187Q${P.p(a + 44, 191)} 191 ${P.p(a + 31, 187)} 187Z" fill="#7fb4d6"/><path d="M${P.p(a + 38, 150)} 150H${P.p(a + 48, 150)}M${P.p(a + 41, 172)} 172H${P.p(a + 53, 172)}" stroke="#d3e8f1" stroke-width="2.500" stroke-linecap="round"/>`; }).join('');
    add('cw-ladder-water', '320 250', 'はしごがただと、しろいせんにかこまれたところにあまみずがたまり、すべったりどろがはねたりした', `
    ${bg(250, '#b9cbd3')}${town(92, '#a4bac4', [[110, 30], [146, 44], [178, 26], [214, 40], [320, 30]])}${box(0, 88, 320, 130, '#c8bda5')}${P.s(-90, 410, 88, 218, '#9f967f')}${P.s(-80, 400, 88, 218, '#56626a')}
    ${P.s(-52, 372, 126, 134, WHITE)}${P.s(-52, 372, 192, 204, WHITE)}${zb(P, -44, 60, 30, 7, 133, 193)}${pud}
    ${rain([[104, 18], [128, 52], [150, 78], [188, 48], [210, 86], [112, 104], [226, 118], [16, 128], [302, 130], [60, 150], [252, 160], [150, 116]])}
    ${round('cw-ladder-water-a', 52, 56, 40, `${box(0, 10, 110, 90, '#dcebee')}${box(0, 84, 110, 20, '#56626a')}<ellipse cx="58" cy="89" rx="26" ry="4" fill="#7fb4d6"/>${man(46, 88, 1.25, { rot: -10, top: '#e0b040', armF: [[1, -13], [-6, -12], [-12, -16]], armN: [[0, -13], [7, -10], [11, -15]], legN: [[1, 0], [7, 7], [14, 14]], legF: [[-1, 0], [-1, 9], [0, 17]], toe: -6 })}`)}
    ${round('cw-ladder-water-b', 268, 56, 40, `${box(220, 10, 100, 90, '#dcebee')}${box(220, 82, 100, 20, '#56626a')}<ellipse cx="262" cy="87" rx="40" ry="5" fill="#8a7458"/><path d="M262 10H320V66H262Q262 46 282 42Z" fill="#5f97c4"/><path d="M262 54H320V66H262Z" fill="#44769f"/><circle cx="286" cy="66" r="20" fill="${INK}"/><circle cx="286" cy="66" r="10" fill="#b7bdbf"/><path d="M268 84Q250 74 236 48Q240 72 262 88ZM264 80Q256 62 254 48Q250 66 260 82Z" fill="#a08463"/><circle cx="234" cy="38" r="3" fill="#a08463"/><circle cx="248" cy="36" r="2.500" fill="#a08463"/><circle cx="256" cy="28" r="2" fill="#a08463"/>`)}
    ${tg(52, 108, 'スリップ', null, null, 13)}${tg(268, 108, 'どろはね', null, null, 13)}${tg(160, 22, 'せんに かこまれた', null, null, 12)}${tg(160, 44, 'ところ', P.p(181, 158), 158, 12)}
    ${band(250, 216, 'みずが にげない', '#36506b', 17)}`);
  }

  add('cw-side-wear', '320 252', 'りょうはしのよこせんは、くるまのタイヤによくふまれてきえやすかった', `
    ${bg(252, '#a3c295')}${bush(12, 40, 12)}${bush(10, 190, 13)}${bush(310, 60, 11)}${box(22, 0, 22, 220, PAV)}${box(276, 0, 22, 220, PAV)}${box(41, 0, 4, 220, CURB)}${box(275, 0, 4, 220, CURB)}${box(45, 0, 230, 220, ROAD)}
    <path d="M81.500 0h10.500v220h-10.500zM123.500 0h10.500v220h-10.500zM186.500 0h10.500v220h-10.500zM228.500 0h10.500v220h-10.500z" fill="#5d6870"/>${wl('M160 0V70M160 190V220', 3, ' stroke-dasharray="14 9"')}
    <path d="${[...Array(11)].map((_, i) => `M${50 + i * 21} 95h10.500v70h-10.500z`).join('')}M50 84h220.500v11h-220.500zM50 165h220.500v11h-220.500z" fill="${WHITE}"/>
    ${[81.5, 123.5, 186.5, 228.5].map(x => [84, 165].map(y => box(x - 2, y, 14.5, 11, '#5d6870') + `<path d="M${x + 1} ${y + 2}h3v3h-3zM${x + 8} ${y + 6}h3v3h-3zM${x + 3} ${y + 8}h2v2h-2z" fill="#b5bcbf"/>`).join('')).join('')}
    ${carT(107.8, 40, 1.75, '#c9634e', '#9f4536')}${going(107.8, 162, 107.8, 90, '#f2c230', 5, '8 8')}${going(212.8, 100, 212.8, 164, '#f2c230', 5, '8 8')}${carT(212.8, 214, 1.75, '#5f97c4', '#44769f', 180)}
    ${tg(258, 20, 'よこせん', 254, 89, 14)}${tg(64, 202, 'よこせん', 65, 171, 14)}
    ${band(252, 218, 'よこせんは タイヤに ふまれて きえる', '#36506b', 15)}`);

  {
    const cart = (x, y) => at(x, y, 0, 1, `<path d="M-2 -10L-20 -30H-26" stroke="#4d5a62" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-6" y="-24" width="24" height="18" rx="3" fill="#e0b040"/><rect x="8" y="-24" width="10" height="18" rx="3" fill="#b98a2c"/><path d="M4 -6h7l-1 6h-5z" fill="#6b7276"/><circle cx="-3" cy="-4" r="4" fill="${INK}"/><circle cx="18" cy="-4" r="4" fill="${INK}"/>`);
    const pan = (x, l, w) => `<svg style="overflow:hidden" x="${x}" width="160" height="216">${side(62, 158, 216)}${wl('M0 108H18M142 108H160', 2.5)}${l ? `<path d="M46 64H52L40 156H32ZM108 64H114L128 156H120Z" fill="${WHITE}"/>` : ''}${BW(80, l ? 32 : 32, 68, l ? 6 : 6, 14.6, 7.5, 0.1)}${w}</svg>`;
    const wk = (x, y) => shadow(x + 10, y, 30, 3) + man(x, y, 1.15, { top: '#e07b39', hat: 'cap', armN: [[0, -13], [8, -9], [15, -8]], ...WALK }) + cart(x + 44, y);
    add('cw-less-paint', '320 250', 'せんがへれば、ひくてまとひようもへる', `
    ${bg(250, '#cfe5ec')}${town(50, '#bcd2d8', [[40, 20], [90, 34], [130, 14], [190, 28], [240, 14], [290, 32], [320, 20]])}${tree(18, 50, 0.7)}${tree(302, 50, 0.7)}
    ${pan(0, 1, wk(48, 143) + [[22, 206], [46, 206], [70, 206], [94, 206], [34, 187], [58, 187], [82, 187], [46, 168], [70, 168]].map(([a, b]) => can(a, b, 0.95)).join(''))}${pan(160, 0, wk(48, 143) + [[34, 206], [58, 206], [82, 206], [46, 187], [70, 187]].map(([a, b]) => can(a, b, 0.95)).join(''))}
    <path d="M158 0h4v216h-4z" fill="${WHITE}"/>${tg(80, 20, 'とりょう おおい', null, null, 14)}${tg(240, 20, 'とりょう すくない', null, null, 14)}<circle cx="160" cy="112" r="15" fill="${WHITE}"/>${next(157, 112, '#d9753f')}
    ${band(250, 216, 'ひく てまと ひようが へる', '#36506b', 17)}`);
  }

  {
    // 45センチを 8.7 で。ふたつの だんは おなじ めもり
    const u = 8.7, row = (y, n, p, m) => box(0, y, 320, 84, ROAD) + wl(`M160 ${y}v10M160 ${y + 74}v10`, 2.5) + `<path d="${[...Array(n)].map((_, i) => `M${n1(160 - ((n - 1) * p + u) / 2 + i * p)} ${y + 16}h${u}v52h${-u}z`).join('')}" fill="${WHITE}"/>` + box(0, y, 5, 84, CURB) + box(315, y, 5, 84, CURB) + m;
    const x1 = 160 - (16 * 2 * u + u) / 2, x2 = 160 - (11 * 3 * u + u) / 2, gap = (x, y, w) => `<path d="M${n1(x)} ${y + 10}h${n1(w)}v64h${n1(-w)}z" fill="#f2c230" opacity=".85"/>`;
    add('cw-gap-2024', '320 266', '2024ねん、しろいせんのすきまを90センチまでひろげられるようになった。よこはまでは17ほんが12ほんに', `
    ${bg(266, ROAD)}${box(0, 0, 320, 31, '#6b4a33')}${B(86, 21, 'すきま 45センチ', '#f6dc9c', 15)}${B(252, 22, '17ほん', WHITE, 18)}
    ${row(31, 17, 2 * u, gap(x1 + u + 2 * u * 5, 31, u) + topP(192, 74, 0.85, '#c9634e', 90))}
    ${box(0, 115, 320, 33, '#3d5f4c')}${B(50, 137, '2024ねん', WHITE, 16)}${B(160, 136.5, 'すきま 90センチ', '#f6dc9c', 15)}${B(270, 138, '12ほん', WHITE, 18)}
    ${row(148, 12, 3 * u, gap(x2 + u + 3 * u * 3, 148, 2 * u) + topP(200, 191, 0.85, '#5f97c4', 90, '#3f362f'))}
    ${band(266, 232, 'よこはまの そりまち こうさてん', '#36506b', 16)}`);
  }

  // ---------- じてんしゃおうだんたい ----------
  {
    const P = PV(160, 44, 218);
    add('cw-bike-band', '320 254', '1978ねん、2ほんせんのなかにじてんしゃのマークのじてんしゃおうだんたいができた', `
    ${bg(254, '#d5e5ec')}${cloud(212, 24, 0.7)}${town(74, '#bcd2d8', [[90, 24], [130, 12], [186, 20], [230, 36], [274, 22], [320, 34]])}${box(0, 72, 320, 150, '#a9c990')}${tree(112, 80, 0.9)}${tree(214, 80, 0.9)}${tree(292, 92, 1.2)}
    ${P.s(-260, 580, 72, 222, PAV)}${P.s(-150, 470, 72, 222, CURB)}${P.s(-138, 458, 72, 222, ROAD)}${pd(P, 44, 218, 160, 3, 74, 0.5, WHITE, 1, 100)}<path d="M${P.p(164, 103)} 103H${P.p(452, 103)}V107H${P.p(452, 107)}H${P.p(164, 107)}Z" fill="${WHITE}"/>
    ${zb(P, -130, 47, 24, 13, 114, 142)}${box(0, 156, 320, 5, WHITE)}${box(0, 205, 320, 7, WHITE)}
    ${carF(P.p(300, 98), 98, 0.72, '#5f9f7f', '#4a8066')}${shadow(134, 136, 14, 2)}${man(134, 136, 1.1, { top: '#5f97c4', ...WALK })}
    ${bmark(70, 186, 1.5, 1.05, 3)}${shadow(236, 198, 44, 4)}${bike(232, 198, 1.35, { top: '#c9634e', c: '#4f9a74', happy: true })}
    ${yr(52, 21, '1978ねん', 15.5, '#6b4a33')}${tg(58, 76, 'おうだんほどう', 48, 128, 12.5)}${tg(150, 183, '2ほんせん', 150, 158.5, 13)}${tg(150, 183, '2ほんせん', 150, 208.5, 13)}
    ${band(254, 220, 'じてんしゃおうだんたいは 2ほんせん', '#36506b', 15)}`);
  }

  add('cw-look-stripes', '320 252', 'みてみよう。おうだんほどうとじてんしゃおうだんたいがならぶところで、はしのせんがあるのはどちらかくらべる', `
    ${bg(252, '#dcebee')}${cloud(150, 40, 0.7)}${house(14, 62, 46, 28, '#fbf1d9', '#5f97c4', '#e2cfa8')}${house(256, 62, 48, 28, '#f0d9b5', '#5f9f7f', '#d8bd8d')}${tree(78, 62, 0.8)}${tree(238, 62, 0.8)}${side(76, 172, 220)}
    ${wl('M0 124H28M290 124H320', 3)}${BW(104, 48, 82, 6, 15.2, 8, 0.16)}<path d="M186 78H191L188 170H181ZM258 78H263L271 170H264Z" fill="${WHITE}"/>${bmark(225, 105, 1.05, 0.85, 3.4)}${bmark(226, 146, 1.25, 1, 3.4)}
    <ellipse cx="185" cy="126" rx="11" ry="40" fill="none" stroke="#f2c230" stroke-width="3.500"/><ellipse cx="50" cy="126" rx="11" ry="40" fill="none" stroke="#f2c230" stroke-width="3.500" stroke-dasharray="6 5"/>
    ${shadow(168, 216, 18, 3)}${back(168, 216, 1.25, { top: '#e0b040' })}
    ${tg(100, 20, 'おうだんほどう', null, null, 13)}${tg(234, 20, 'じてんしゃの ところ', null, null, 13)}
    ${band(252, 220, 'はしの せんが あるのは どっち？', '#3d5f4c', 16)}`);

  {
    const card = (x, g, s) => `<rect x="${x}" y="56" width="42" height="46" rx="4" fill="${ROAD}"/><path d="${g.map(y => `M${x + 5} ${56 + y}h32v6h-32z`).join('')}" fill="${WHITE}"/>${T(x + 21, 117, s, 11.5)}`;
    add('cw-look-gap', '320 262', 'みてみよう。しろいせんのすきまがせまいか、ひろいかをみる', `
    ${bg(262, '#a9c990')}${box(0, 0, 320, 12, PAV)}${box(0, 10, 320, 4, CURB)}${box(0, 14, 320, 160, ROAD)}${wl('M0 80H130M258 80H320', 3)}${box(0, 174, 320, 6, CURB)}${box(0, 180, 320, 36, PAV)}<path d="M100 180L92 216M196 180V216M284 180L292 216" stroke="${PAVD}" stroke-width="1.500"/>
    <path d="${barP(192, 50, 18, 18, 14, 0.12)}${barP(192, 50, 18, 48, 15, 0.12)}${barP(192, 50, 18, 80, 17, 0.12)}${barP(192, 50, 18, 115, 18.5, 0.12)}${barP(192, 50, 18, 152, 20, 0.12)}" fill="${WHITE}"/>
    ${brk('M216 116h12M216 133h12M222 116V133', '#d9753f')}${brk('M216 137h12M216 150h12M222 137V150')}${tg(288, 122, 'せん', 222, 124, 12.5)}${tg(289, 146, 'すきま', 222, 143, 12.5)}
    <rect x="8" y="46" width="112" height="80" rx="8" fill="${WHITE}"/>${card(15, [4, 14, 24, 34], 'せまい？')}${card(71, [4, 20, 36], 'ひろい？')}<circle cx="60" cy="135" r="4" fill="${WHITE}"/>
    ${shadow(60, 206, 19, 3)}${back(60, 206, 1.5, { top: '#c9634e', hair: '#3f362f' })}
    ${capB(262, 212, '#36506b', 'すきまは しろい せんと おなじくらい？', 'ひろければ 2024ねんより あと かも', 14.5, 13)}`);
  }

  // ---------- ひしがた ----------
  {
    const P = PV(108, 26, 206);
    add('cw-dia-name', '320 258', 'せいしきなめいは「おうだんほどうまたはじてんしゃおうだんたいあり」。トランプのダイヤとおなじかたち', `
    ${bg(258, '#cfe5ec')}${cloud(236, 26, 0.8)}${town(62, '#bcd2d8', [[40, 22], [80, 36], [120, 18], [170, 30], [220, 16], [320, 28]])}${box(0, 58, 320, 152, '#a9c990')}${tree(166, 72, 0.9)}${tree(196, 84, 1.2)}
    ${P.s(-120, 340, 60, 210, PAV)}${P.s(-48, 268, 60, 210, CURB)}${P.s(-40, 260, 60, 210, ROAD)}${zb(P, -30, 40, 20, 7, 66, 76)}${wl(`M${P.p(-34, 80)} 80H108`, 2.5)}${pd(P, 26, 206, 258, 3, 84, 0.4, WHITE, 0.1)}
    ${diaP(P, 96, 104, 196, 46)}
    <path d="M234 210Q230 184 250 172L300 170Q318 184 320 210Z" fill="#5f97c4"/>${at(258, 128, 8, 1, `<rect x="-35" y="-49" width="76" height="106" rx="8" fill="${INK}" opacity=".18"/><rect x="-38" y="-52" width="76" height="104" rx="8" fill="${WHITE}"/><path d="M0 -34L25 0L0 34L-25 0Z" fill="#c9634e"/><path d="M0 -34L25 0L0 34Z" fill="#b04f3c"/><path d="M-29 -44L-24 -37L-29 -30L-34 -37ZM29 30L34 37L29 44L24 37Z" fill="#c9634e"/>`)}<path d="M240 184Q238 166 250 162Q264 160 268 172Q282 172 286 186L282 210H246Z" fill="#f3cfae"/><path d="M250 164Q262 166 263 178" stroke="#dba982" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${tg(246, 60, 'トランプの ダイヤ', null, null, 13)}${tg(38, 98, 'おなじ', null, null, 12.5)}${tg(38, 122, 'かたち', P.p(62, 138), 138, 12.5)}
    ${capB(258, 206, '#36506b', 'ダイヤマーク', 'おうだんほどう または じてんしゃおうだんたい あり', 17, 11.8)}`);
  }

  {
    // 1メートル＝4。おうだんほどうの はしは x=268
    const D = (x, o = '') => `<path d="M${x - 12} 92L${x} 84L${x + 12} 92L${x} 100Z" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"${o}/>`;
    add('cw-dia-spacing', '320 256', 'げんそくとして、やく30メートルてまえにひとつ、さらに10から20メートルおきにひとつかふたつ', `
    ${bg(256, '#a3c295')}${roof(12, 0, 56, 24, '#c9634e', '#a84c39')}${roof(180, 0, 64, 22, '#8aa0ab', '#74898f')}${bush(86, 12, 11)}${bush(164, 10, 10)}${bush(262, 12, 11)}${roof(290, 0, 30, 26, '#d9a066', '#b98246')}
    ${box(0, 34, 320, 30, PAV)}${box(0, 64, 320, 4, CURB)}${box(0, 68, 320, 96, ROAD)}${box(0, 164, 320, 4, CURB)}${box(0, 168, 320, 56, PAV)}${wl('M0 116H258M314 116H320', 3, ' stroke-dasharray="14 10"')}
    <path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M268 ${71 + i * 13.3}h40v7h-40z`).join('')}" fill="${WHITE}"/>${wl('M260 70V113M316 119V162', 4.5)}
    ${D(148)}${D(88)}${D(28, ' stroke-dasharray="4 4"')}${carT(212, 92, 1.05, '#5f97c4', '#44769f', 90)}${carT(196, 140, 1.05, '#e0b040', '#b98a2c', -90)}${topP(288, 184, 0.9, '#c9634e')}
    <path d="M28 104V214M88 104V214M148 104V214M268 166V214" stroke="#a34a38" stroke-width="1.500" stroke-dasharray="3 3"/><path d="M34 207H82M94 207H142M154 207H262" stroke="#a34a38" stroke-width="2.500"/><path d="M30 207l8 -5v10zM86 207l-8 -5v10zM90 207l8 -5v10zM146 207l-8 -5v10zM150 207l8 -5v10zM266 207l-8 -5v10z" fill="#a34a38"/>
    ${T(208, 193, 'やく 30メートル', 14, '', 'middle', 700)}${[58, 118].map(x => T(x, 183, '10〜20', 12.5, '', 'middle', 700) + T(x, 197, 'メートル', 12, '', 'middle', 700)).join('')}
    ${tg(82, 49, '3こめは ない ことも', 28, 84, 12)}
    ${band(256, 222, 'おうだんほどうの てまえに 2つか 3つ', '#36506b', 15)}`);
  }

  {
    const y0 = 98;
    add('cw-dia-lanes', '320 262', 'かたがわ2しゃせんいじょうのみちでは、しゃせんごとにかく', `
    ${bg(262, '#a3c295')}${bush(14, 30, 14)}${bush(12, 190, 15)}${bush(308, 80, 13)}${bush(306, 216, 14)}${box(28, 0, 24, 230, PAV)}${box(268, 0, 24, 230, PAV)}${box(49, 0, 5, 230, CURB)}${box(266, 0, 5, 230, CURB)}${box(54, 0, 212, 230, ROAD)}
    ${box(158, 0, 4, 84, '#eebf3f')}${box(158, 144, 4, 90, '#eebf3f')}${wl('M107 230V144M213 0V84', 3, ' stroke-dasharray="14 10"')}
    <path d="${[...Array(11)].map((_, i) => `M${59 + i * 19.6} ${y0}h9.500v36h-9.500z`).join('')}" fill="${WHITE}"/>${wl('M56 144H158M162 87H264', 5)}
    ${dia(81, 180, 21, 42, 4)}${dia(133, 180, 21, 42, 4)}${dia(187, 46, 21, 42, 4)}${dia(239, 46, 21, 42, 4)}
    ${carT(81, 58, 1.15, '#c9634e', '#9f4536')}${carT(133, 34, 1.15, '#5f97c4', '#44769f')}${carT(239, 184, 1.15, '#e0b040', '#b98a2c', 180)}
    ${[81, 133].map(x => going(x, 224, x, 207, '#f2cf6b', 4)).join('')}${[187, 239].map(x => going(x, 3, x, 20, '#f2cf6b', 4)).join('')}
    ${band(262, 228, 'しゃせんごとに ひとつずつ', '#36506b', 17)}`);
  }

  {
    const P = PV(46, 60, 220), pan = (x, m) => `<svg style="overflow:hidden" x="${x}" width="160" height="220">${P.s(-130, 330, 74, 220, PAV)}${P.s(-38, 238, 74, 220, CURB)}${P.s(-30, 230, 74, 220, ROAD)}${pd(P, 60, 220, 100, 2.5, 76, 0.5, WHITE, 1.2, 98)}${zb(P, -24, 32, 16, 8, 102, 122)}<path d="M${P.p(-26, 128)} 128H${P.p(100, 128)}V131.500H${P.p(-26, 131.5)}Z" fill="${WHITE}"/>${pd(P, 60, 220, 100, 2.5, 131, 0.4, WHITE, 0.05)}${m}</svg>`;
    const lamp = `<path d="M10 106V42H92" stroke="#8d9aa0" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="52" y="32" width="62" height="23" rx="11.500" fill="#4d5a62"/><circle cx="65" cy="43.500" r="7.500" fill="#2f5d52"/><circle cx="83" cy="43.500" r="7.500" fill="#6b5a2c"/><circle cx="101" cy="43.500" r="7.500" fill="#e0533f"/><path d="M56.500 42a8.500 8.500 0 0 1 17 0M74.500 42a8.500 8.500 0 0 1 17 0M92.500 42a8.500 8.500 0 0 1 17 0" stroke="#2b353c" stroke-width="2.500" fill="none"/>`;
    add('cw-dia-nosignal', '320 260', 'ダイヤマークは、しんごうきのないおうだんほどうのてまえにかく', `
    ${bg(260, '#cfe5ec')}${town(78, '#bcd2d8', [[30, 24], [60, 36], [100, 20], [160, 32], [200, 40], [250, 24], [290, 38], [320, 26]])}${box(0, 74, 320, 150, '#a9c990')}${tree(130, 84, 1)}${tree(300, 84, 1)}
    ${pan(0, `${diaP(P, 38, 137, 160, 26)}${diaP(P, 38, 172, 214, 26)}${pole(16, 84, 104)}${sign(16, 74, 0.6)}`)}${pan(160, lamp + carF(P.p(38, 172), 172, 1.25, '#5f97c4', '#44769f', true))}
    <path d="M158 0h4v260h-4z" fill="${WHITE}"/>${tg(80, 18, 'しんごう なし', null, null, 14)}${tg(240, 18, 'しんごう あり', null, null, 14)}
    ${cap2(260, 220, 'ひしがたを かく', 'ふつうは かかない', '#3d5f4c', '#5b6973', 15.5)}<path d="M158 220h4v40h-4z" fill="${WHITE}"/>`);
  }

  add('cw-dia-30m', '320 276', 'おうだんほどうのてまえ30メートルいないはおいこしきんし。てまえのひしがたもやく30メートル', `
    ${bg(276, '#a3c295')}${bush(20, 28, 16)}${bush(302, 30, 15)}${bush(296, 200, 16)}${bush(300, 118, 14)}${box(86, 0, 22, 244, PAV)}${box(212, 0, 22, 244, PAV)}${box(105, 0, 4, 244, CURB)}${box(211, 0, 4, 244, CURB)}${box(109, 0, 102, 244, ROAD)}${box(109, 48, 102, 122, '#a9685a')}
    ${wl('M160 0V6M160 56V244', 3, ' stroke-dasharray="13 9"')}<path d="${[...Array(7)].map((_, i) => `M${113 + i * 14.4} 10h7.500v38h-7.500z`).join('')}" fill="${WHITE}"/>${wl('M111 55H158', 4.5)}
    ${dia(134, 170, 20, 36, 3.5)}${carT(134, 104, 1.1, '#5f97c4', '#44769f')}${carT(134, 216, 1.1, '#c9634e', '#9f4536')}
    <path d="M146 190Q186 172 186 132V92" stroke="#f2cf6b" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="12 9"/><path d="M186 70L175 90H197Z" fill="#f2cf6b"/>${ngm(184, 134, 15)}
    <path d="M70 48H84M70 170H84" stroke="#8f3b30" stroke-width="3"/><path d="M77 58V160" stroke="#8f3b30" stroke-width="3"/><path d="M77 49l-7 12h14zM77 169l-7 -12h14z" fill="#8f3b30"/>
    ${tg(48, 110, '30メートル', null, null, 13)}${tg(264, 84, 'おいこし きんし', null, null, 11.8)}${tg(42, 198, 'ひしがた', 127, 175, 13)}${tg(57, 222, 'やく 30メートル', null, null, 11.8)}
    ${band(276, 242, '30メートルは おなじ ながさ', '#8f3b30', 16)}`);

  {
    const P = PV(160, 74, 190), seat = (x, w, c, d) => `<rect x="${x + w * 0.28}" y="166" width="${w * 0.44}" height="34" rx="9" fill="${d}"/><path d="M${x} 226V208Q${x} 192 ${x + 16} 192H${x + w - 16}Q${x + w} 192 ${x + w} 208V226Z" fill="${c}"/>`;
    add('cw-look-dia', '320 258', 'みてみよう。くるまのなかから、ひしがたがいくつあるかかぞえて、さきのしんごうをよそうする', `
    ${bg(258, '#cfe5ec')}${town(80, '#bcd2d8', [[50, 24], [96, 38], [140, 22], [200, 14], [250, 34], [320, 24]])}${box(0, 76, 320, 120, '#a9c990')}${tree(246, 86, 0.9)}${tree(284, 98, 1.3)}${tree(120, 88, 0.9)}
    ${P.s(-120, 620, 78, 196, PAV)}${P.s(18, 514, 78, 196, CURB)}${P.s(30, 502, 78, 196, ROAD)}${zb(P, 42, 44, 22, 11, 90, 98)}<path d="M${P.p(34, 101)} 101H${P.p(266, 101)}V103H${P.p(34, 103)}Z" fill="${WHITE}"/>${pd(P, 74, 190, 266, 3, 103, 0.4, WHITE, 0.1)}${diaP(P, 152, 109, 124, 40)}${diaP(P, 152, 134, 172, 40)}
    ${cabin(258)}<path d="M206 214A34 30 0 0 1 274 214" stroke="#2f3336" stroke-width="8" fill="none"/>${seat(196, 90, '#6d5a4a', '#5c4b3d')}${seat(34, 90, '#6d5a4a', '#5c4b3d')}<circle cx="241" cy="162" r="17" fill="#4a3a30"/><circle cx="224" cy="166" r="3.500" fill="#f3cfae"/><circle cx="258" cy="166" r="3.500" fill="#f3cfae"/>
    <svg style="overflow:hidden" width="320" height="228">${back(158, 262, 1.9, { top: '#e0b040', arm: [[-9, -12], [11, -36]] })}</svg>
    <circle cx="86" cy="122" r="6" fill="${WHITE}"/><circle cx="98" cy="142" r="5" fill="${WHITE}"/><circle cx="114" cy="162" r="3.500" fill="${WHITE}"/><rect x="26" y="42" width="112" height="72" rx="24" fill="${WHITE}"/><rect x="46" y="54" width="60" height="22" rx="11" fill="#4d5a62"/><circle cx="58" cy="65" r="7" fill="#3f9a7c"/><circle cx="76" cy="65" r="7" fill="#e0b040"/><circle cx="94" cy="65" r="7" fill="#d0533f"/>${B(122, 74, '？', '#a34a38', 20)}${T(82, 100, 'しんごうは？', 13)}
    ${tg(248, 50, 'いくつ？', null, null, 14)}${band(258, 226, 'いくつ ある？ しんごうは ある？', '#36506b', 16)}`);
  }

  // ---------- とまる きまり ----------
  {
    const P = PV(170, 40, 220);
    add('cw-stop-waiting', '320 256', 'わたっているひとだけでなく、わたろうとしてまっているひともふくまれる', `
    ${bg(256, '#cfe5ec')}${cloud(166, 26, 0.8)}${town(72, '#bcd2d8', [[40, 26], [100, 14], [150, 28], [200, 18], [250, 36], [320, 24]])}${box(0, 68, 320, 156, '#a9c990')}${tree(112, 78, 0.8)}${tree(250, 82, 1)}
    ${P.s(-150, 490, 68, 222, PAV)}${P.s(-24, 364, 68, 222, CURB)}${P.s(-14, 354, 68, 222, ROAD)}${pd(P, 40, 220, 170, 3, 70, 0.5, WHITE, 1, 92)}${zb(P, -8, 40, 20, 9, 98, 128)}<path d="M${P.p(-10, 139)} 139H${P.p(168, 139)}L${P.p(168, 145)} 145H${P.p(-10, 145)}Z" fill="${WHITE}"/>${pd(P, 40, 220, 170, 3, 145, 0.4, WHITE, 0.05)}
    ${shadow(226, 121, 12, 2)}${man(226, 121, 1.15, { flip: -1, top: '#e0b040', long: true, ...WALK })}
    <ellipse cx="52" cy="128" rx="24" ry="8" fill="#f2c230" opacity=".9"/>${shadow(52, 128, 13, 3)}${man(52, 128, 1.45, { top: '#5f97c4' })}
    ${shadow(P.p(82, 206), 207, 46, 4, 0.22)}${carF(P.p(82, 206), 207, 1.75, '#c9634e', '#9f4536', true)}
    ${tg(72, 32, 'まって いる ひと', 51, 52, 13)}${tg(247, 42, 'わたって いる ひと', 227, 62, 12)}${tg(230, 180, 'とまる', P.p(82, 206) + 33, 187, 15.5)}
    ${band(256, 222, '「わたろうと する」ひとも はいる', '#8f3b30', 16)}`);
  }

  add('cw-fine', '320 252', 'まもらないと、ふつうしゃのはんそくきんは9000えん、いはんてんすうは2てん', `
    ${bg(252, '#dcebee')}${town(142, '#c3d8de', [[40, 70], [90, 90], [150, 60], [200, 84], [260, 100], [320, 72]])}${side(150, 196, 220, 14)}${wl('M0 172H64M136 172H320', 2.5, ' stroke-dasharray="14 9"')}${BW(100, 24, 153, 4, 11, 5.5, 0.16)}${wl('M137 176L140 194', 4)}
    ${shadow(212, 192, 40, 4)}${car(212, 192, 1.3, '#5f97c4', '#44769f', -1)}${shadow(42, 214, 16, 3)}${person(42, 214, 1.4, { top: '#3f5f86', bottom: '#2f4560', mouth: 'M-1.500 -27L1.500 -27' })}<path d="M29 169Q28 154 42 154T55 169Z" fill="#2f4560"/><path d="M28 168H56V171H28Z" fill="#23344a"/><circle cx="42" cy="162" r="2.800" fill="#eebf3f"/>
    <rect x="15" y="15" width="142" height="116" rx="10" fill="${INK}" opacity=".12"/><rect x="12" y="11" width="142" height="116" rx="10" fill="${WHITE}"/>${[...Array(9)].map((_, i) => at(83, 88, -40 + i * 10, 1, `<rect x="-13" y="-70" width="26" height="46" rx="2" fill="${i % 2 ? '#8fb5a0' : '#a5c7b3'}"/><circle cx="0" cy="-54" r="6" fill="#d5e5d8"/>`)).join('')}${box(16, 72, 134, 50, WHITE)}${B(83, 94, '9000えん', '#8f3b30', 23)}${T(83, 115, 'はんそくきん', 14)}
    <rect x="169" y="15" width="142" height="116" rx="10" fill="${INK}" opacity=".12"/><rect x="166" y="11" width="142" height="116" rx="10" fill="${WHITE}"/><rect x="194" y="20" width="86" height="50" rx="5" fill="#b4d3e0"/><rect x="194" y="20" width="86" height="9" rx="4" fill="#5f97c4"/><rect x="252" y="34" width="22" height="28" rx="2" fill="${WHITE}"/><circle cx="263" cy="45" r="5.500" fill="#f3cfae"/><path d="M257 45Q256 38 263 38T269 45Q263 41 257 45Z" fill="#5a4334"/><path d="M254 62Q255 52 263 52T272 62Z" fill="#5f9f7f"/><path d="M201 38h42M201 46h36M201 54h40" stroke="#7d99a8" stroke-width="3" stroke-linecap="round"/>${B(237, 94, '2てん', '#8f3b30', 23)}${T(237, 115, 'いはん てんすう', 14)}
    ${band(252, 218, 'ふつうしゃの ばあい', '#36506b', 16.5)}`);

  // ---------- JAF の しらべ ----------
  add('cw-jaf-method', '320 262', 'JAFのしらべかた。ぜんこく94かしょで、しょくいんがわたろうとして、とおったくるまをかぞえる', `
    ${bg(262, '#cfe5ec')}${cloud(56, 24, 0.7)}<path d="M0 66Q50 34 110 58T230 48T320 60V80H0Z" fill="#9fbf97"/>${house(20, 70, 44, 26, '#fbf1d9', '#5f9f7f', '#e2cfa8')}${house(252, 70, 46, 28, '#f0d9b5', '#8f6a52', '#d8bd8d')}${tree(86, 70, 0.8)}${tree(226, 70, 0.8)}
    ${side(82, 160, 216)}${wl('M0 118H112M206 118H320', 2.5, ' stroke-dasharray="14 9"')}${BW(158, 30, 86, 5, 15, 8, 0.16)}${wl('M116 84L113 115M202 121L207 158', 4.5)}
    ${shadow(52, 114, 32, 3)}${car(52, 115, 1, '#e0b040', '#b98a2c')}${shadow(270, 153, 36, 4)}${car(268, 155, 1.15, '#5f97c4', '#44769f', -1)}
    ${shadow(134, 206, 20, 3)}${back(134, 206, 1.4, { top: '#2f8f6b' })}
    ${shadow(54, 209, 18, 3)}${person(54, 209, 1.45, { top: '#4f6f8c', hair: '#3f362f' })}<rect x="41" y="177" width="26" height="19" rx="2" fill="#a97b55"/><rect x="43.500" y="179.500" width="21" height="14" fill="${WHITE}"/><path d="M47 182v9M50.500 182v9M54 182v9M57.500 182v9M45 188L60 184" stroke="${INK}" stroke-width="1.500"/><circle cx="41" cy="189" r="3" fill="#f3cfae"/><circle cx="67" cy="189" r="3" fill="#f3cfae"/>
    ${tg(236, 190, 'わたろうと する しょくいん', 142, 184, 11.8)}${tg(58, 140, 'かぞえる', null, null, 13.5)}
    ${capB(262, 212, '#36506b', 'ぜんこく 94かしょ（かく けん 2かしょ）', 'へいじつ 10〜16じ', 14.5, 13.5)}`);

  add('cw-jaf-road', '320 256', 'しらべるばしょは、センターラインのあるかたがわ1しゃせんのみちで、まえうしろ5メートルいないにこうさてんがないところ', `
    ${bg(256, '#a3c295')}${roof(12, 0, 56, 26, '#c9634e', '#a84c39')}${bush(92, 14, 12)}${bush(178, 14, 11)}${box(0, 60, 320, 12, PAV)}${box(0, 70, 320, 4, CURB)}${box(286, 0, 34, 74, ROAD)}${box(280, 0, 6, 74, PAV)}${box(0, 74, 320, 90, ROAD)}${box(0, 164, 320, 4, CURB)}${box(0, 168, 320, 44, PAV)}
    ${wl('M0 119H128M192 119H286', 3.5, ' stroke-dasharray="15 9"')}<path d="${[0, 1, 2, 3, 4, 5].map(i => `M140 ${78 + i * 14.6}h40v7.500h-40z`).join('')}" fill="${WHITE}"/>${wl('M131 76V116M189 122V162', 4.5)}
    ${carT(48, 97, 1.1, '#5f97c4', '#44769f', 90)}${carT(238, 141, 1.1, '#e0b040', '#b98a2c', -90)}${topP(160, 184, 0.9, '#2f8f6b')}
    ${brk('M70 62V82M140 62V78M180 62V78M250 62V82', '#8f3b30', 2.5)}<path d="M78 66H132M188 66H242" stroke="#8f3b30" stroke-width="3"/><path d="M72 66l10 -6v12zM138 66l-10 -6v12zM182 66l10 -6v12zM248 66l-10 -6v12z" fill="#8f3b30"/>${tg(105, 46, '5メートル', null, null, 13)}${tg(215, 46, '5メートル', null, null, 13)}
    ${tg(74, 188, 'センターライン', 82, 119, 13)}${tg(236, 18, 'こうさてん', 303, 44, 13)}
    ${capB(256, 206, '#36506b', '5メートルいないに こうさてん なし', 'かたがわ 1しゃせん・じそく 40〜60キロ', 15.5, 13)}`);

  {
    // 1パーセント＝1.4
    const bars3 = [[60, 7.6, '2016', '#c9634e', '#a84c39'], [160, 56.7, '2025', '#e0b040', '#b98a2c'], [260, 61.1, '2026', '#5f9f7f', '#4a8066']];
    add('cw-jaf-chart', '320 260', 'とまるくるまのわりあいは、2016ねん7.6パーセント、2025ねん56.7パーセント、2026ねん61.1パーセント', `
    ${bg(260, '#dcebee')}${cloud(64, 40, 0.9)}${town(140, '#cbdde2', [[50, 40], [110, 58], [190, 34], [230, 50], [320, 40]])}${box(0, 130, 320, 12, PAV)}${box(0, 140, 320, 4, CURB)}${box(0, 144, 320, 86, ROAD)}
    ${bars3.map(([x, v, y, c, d]) => { const h = n1(v * 1.4); return box(x - 30, n1(130 - h), 60, h, c) + box(x + 18, n1(130 - h), 12, h, d) + B(x, n1(130 - h - 8), v + '％', INK, 19); }).join('')}<path d="M0 130H320" stroke="#8f8468" stroke-width="2"/>
    ${bars3.map(([x, v, y, c, d], i) => `${BW(x - 28, 12, 148, 4, 11, 5.5, 0.1)}${wl(`M${x - 10} 147L${x - 8} 189`, 3.5)}${shadow(x + 22, 185, 26, 3)}${car(x + 22, 186, 0.85, c, d, -1)}${B(x, 216, y + 'ねん', WHITE, 16)}`).join('')}
    ${band(260, 226, 'とまった くるまの わりあい', '#36506b', 16.5)}`);
  }

  {
    // 100パーセント＝190
    const rows = [['ながの', 93.2, 'いちばん たかい', '#5f9f7f', '#4a8066'], ['ふくおか', 86.2, '2ばん', '#5f97c4', '#44769f'], ['おおいた', 39.4, 'いちばん ひくい', '#e09d62', '#c07a40']];
    add('cw-jaf-pref', '320 256', '2026ねんのけんべつでは、ながのけん93.2パーセント、ふくおかけん86.2パーセント、おおいたけん39.4パーセント', `
    ${bg(256, '#a9c990')}${rows.map(([n, v, s, c, d], i) => { const y = i * 74, w = n1(v * 1.9), r = 116 + w; return box(0, y, 320, 72, i % 2 ? '#dfe9d6' : '#e8dcc0') + box(108, y + 24, 212, 36, ROAD) + box(108, y + 20, 212, 4, CURB) + box(108, y + 60, 212, 4, CURB) + wl(`M${i === 2 ? 268 : 116} ${y + 42}H306`, 2, ' stroke-dasharray="8 7"') + box(116, y + 28, w, 28, c) + box(116, y + 47, w, 9, d) + carT(n1(r - 20), y + 42, 0.72, WHITE, '#c9cfce', 90) + `<path d="M306 ${y + 25}v34" stroke="${WHITE}" stroke-width="3"/>` + B(54, y + 32, n, INK, 18) + T(54, y + 53, s, 12.5) + B(i === 2 ? 232 : 146, y + 48, v + '％', WHITE, 17); }).join('')}
    <path d="M0 72h320v2H0zM0 146h320v2H0z" fill="${WHITE}"/>${band(256, 222, '2026ねん とまった くるまの わりあい', '#36506b', 15)}`);
  }

  // ---------- じこを へらす ----------
  {
    const W = v => n1(v * 284 / 4158), bar = (y, v, c, d) => box(18, y, W(v), 30, c) + box(18, y + 22, W(v), 8, d);
    add('cw-accident', '320 258', 'くるまとあるくひとのしぼうじこ4158けんのうち2843けんはわたっているとき。そのうち1784けんはおうだんほどうではないばしょ', `
    ${bg(258, '#dcebee')}${box(0, 0, 320, 44, '#4d5a62')}${B(160, 19, 'くるまと あるく ひとの しぼうじこ', WHITE, 14.5)}${T(160, 37, '2021〜2025ねんの 5ねんかん', 12.5, WHITE)}
    ${town(210, '#c9dbe0', [[180, 0], [214, 60], [250, 90], [290, 70], [320, 84]])}${tree(226, 196, 0.8)}${tree(300, 212, 1.2)}${box(0, 208, 320, 14, PAV)}${box(0, 220, 320, 4, CURB)}
    ${bar(54, 4158, '#8d9ca4', '#76868e')}${B(160, 73, 'ぜんぶ 4158けん', WHITE, 15.5)}
    <path d="M18 84V104M${18 + W(2843)} 84V104M18 134V160M${18 + W(1784)} 134V160" stroke="#8d9ca4" stroke-width="1.500" stroke-dasharray="3 3"/>
    ${bar(104, 2843, '#d98a50', '#bd7038')}${B(115, 123, 'わたって いる とき 2843けん', WHITE, 12.5)}
    ${bar(160, 1784, '#c9634e', '#a84c39')}${B(79, 179, '1784けん', WHITE, 16)}${tg(112, 206, 'おうだんほどうでは ない ばしょ', null, null, 12.5)}
    ${pole(258, 164, 212)}${sign(258, 146, 0.9)}
    ${band(258, 223, 'わたって いる ときが おおい', '#3d5f4c', 16.5)}`);
  }

  {
    // ひとり＝0.24
    const bk = (x, y, s, o) => back(x, y, s, o) + at(x, y, 0, s, `<rect x="-6.500" y="-24" width="13" height="13" rx="3" fill="${o.bag}"/><path d="M-6.500 -21Q-6.500 -24 -3.500 -24H3.500Q6.500 -24 6.500 -21V-17H-6.500Z" fill="${WHITE}" opacity=".18"/><circle cy="-15.500" r="1.200" fill="#eebf3f"/>`);
    const bar = (x, v) => { const h = n1(v * 0.24); return box(x, n1(172 - h), 48, h, '#e09d62') + box(x + 38, n1(172 - h), 10, h, '#c07a40') + B(x + 24, n1(172 - h - 9), v + 'にん', INK, 17); };
    add('cw-kids-age', '320 256', 'あるいていてけがをしたしょうがくせいは、1ねんせいと2ねんせいがとくにおおい。3ねんせいからはへっていく', `
    ${bg(256, '#dcebee')}${cloud(150, 20, 0.7)}${box(214, 100, 106, 72, '#f0e2c4')}${box(212, 94, 108, 8, '#c9a878')}${[224, 250, 276, 302].map(x => box(x, 110, 16, 16, '#a9cbd6') + box(x, 136, 16, 16, '#a9cbd6')).join('')}${box(0, 168, 320, 14, '#a9c990')}
    ${bar(24, 446)}${bar(120, 453)}${box(0, 172, 320, 52, PAV)}${box(0, 172, 320, 3, CURB)}
    <path d="M196 58Q234 60 270 116" stroke="${WHITE}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M196 58Q234 60 270 116" stroke="#5f97c4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M284 138L258 122L282 107Z" fill="#5f97c4" stroke="${WHITE}" stroke-width="2.500" stroke-linejoin="round"/>
    ${shadow(90, 192, 12, 2)}${bk(90, 192, 1.1, { top: '#5f97c4', bag: '#c9634e' })}${shadow(188, 192, 13, 2)}${bk(188, 192, 1.2, { top: '#e0b040', bag: '#3f7fa8', hair: '#3f362f' })}${shadow(276, 194, 14, 2)}${bk(276, 194, 1.35, { top: '#5f9f7f', bag: '#8a6449' })}
    ${tg(48, 208, '1ねんせい', null, null, 13)}${tg(146, 208, '2ねんせい', null, null, 13)}${tg(245, 38, '3ねんせいから へる', null, null, 12.5)}
    ${box(0, 222, 320, 34, '#36506b')}${B(160, 244, 'じこに あった ひと 2020〜2024ねんの ごうけい', WHITE, 12.8)}`);
  }

  {
    const P = PV(110, 40, 220), cx = P.p(177, 125);
    add('cw-hand', '320 262', 'しんごうのないところでわたるときは、てをあげてうんてんするひとにつたえる', `
    ${bg(262, '#cfe5ec')}${cloud(40, 28, 0.8)}${town(70, '#bcd2d8', [[60, 22], [110, 34], [160, 18], [210, 30], [320, 20]])}${box(0, 66, 320, 150, '#a9c990')}${tree(54, 80, 1)}${tree(18, 98, 1.5)}${house(256, 78, 46, 28, '#fbf1d9', '#5f97c4', '#e2cfa8')}
    ${P.s(-300, 620, 66, 216, PAV)}${P.s(-32, 252, 66, 216, CURB)}${P.s(-20, 240, 66, 216, ROAD)}${pd(P, 40, 220, 110, 3, 68, 0.5, WHITE, 0.7, 128)}<path d="M${P.p(113, 130)} 130H${P.p(236, 130)}L${P.p(236, 135)} 135H${P.p(113, 135)}Z" fill="${WHITE}"/>${zb(P, -14, 32, 16, 8, 146, 192)}
    ${shadow(cx, 125, 36, 3, 0.22)}${carF(cx, 125, 1.25, '#5f97c4', '#44769f')}<circle cx="${n1(cx - 7)}" cy="95" r="4.5" fill="#f3cfae"/><path d="M${n1(cx - 11.5)} 95q0 -6 4.500 -6t4.500 6q-4.500 -3 -9 0z" fill="#5a4334"/>
    ${shadow(296, 200, 16, 3)}${man(296, 200, 1.3, { flip: -1, top: '#e0b040', long: true })}${shadow(260, 204, 20, 4)}${person(260, 204, 1.75, { top: '#c9634e', happy: true, arm: '<path d="M-6 -21.500L-10 -36M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-10.500" cy="-39" r="2.600" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M236 134L${n1(cx + 2)} 98" stroke="#f2c230" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
    <path d="M240 124l2 -18l12 4z" fill="${WHITE}"/><rect x="199" y="80" width="114" height="30" rx="15" fill="${WHITE}"/>${B(256, 101, 'わたります', '#8f3b30', 17)}
    ${capB(262, 212, '#3d5f4c', 'てを あげて つたえる', '2021ねんの きょうそく', 17, 13.5)}`);
  }

  {
    const P = PV(226, 84, 200);
    add('cw-look-stop', '320 256', 'みてみよう。くるまにのっているとき、しんごうのないおうだんほどうのてまえでとまるかみる', `
    ${bg(256, '#cfe5ec')}${cloud(90, 44, 0.8)}${town(88, '#bcd2d8', [[50, 34], [100, 22], [150, 40], [204, 20], [260, 34], [320, 22]])}${box(0, 84, 320, 120, '#a9c990')}${house(36, 104, 54, 34, '#f0d9b5', '#b5503e', '#d8bd8d')}${tree(112, 98, 1.1)}${tree(272, 96, 1)}
    ${P.s(-90, 700, 88, 204, PAV)}${P.s(40, 600, 88, 204, CURB)}${P.s(50, 590, 88, 204, ROAD)}${pd(P, 84, 200, 320, 3, 89, 0.4, WHITE, 1, 110)}${pd(P, 84, 200, 320, 3, 152, 0.4, WHITE, 0.05)}
    ${zb(P, 60, 37, 19, 14, 116, 137)}<path d="M${P.p(54, 146)} 146H${P.p(316, 146)}L${P.p(316, 151)} 151H${P.p(54, 151)}Z" fill="${WHITE}"/>
    ${shadow(116, 141, 14, 3)}${person(116, 141, 1.3, { top: '#e0b040', arm: HANDUP('#e0b040') })}
    ${pole(152, 82, 114)}${sign(152, 70, 0.55)}
    ${cabin(256)}${wheel}${hand(188, 214, 1)}${hand(284, 214, -1)}
    ${tg(244, 50, 'とまるかな？', null, null, 16)}${band(256, 224, 'てまえで とまるか みて みよう', '#36506b', 16)}`);
  }

  // ---------- エスコートゾーン ----------
  {
    const f = y => 26 + (y - 72) * 0.13, ys = [...Array(13)].map((_, i) => 76 + i * 7.6 + i * i * 0.16);
    const dl = (x0, x1, y, r, g) => `<path d="M${n1(x0)} ${n1(y)}H${n1(x1)}" stroke-width="${n1(r)}" stroke-dasharray="0 ${n1(g)}"/>`;
    add('cw-ez-what', '320 260', 'エスコートゾーンは、めのみえないひとがわたるむきのてがかりにするでこぼこのれつ', `
    ${bg(260, '#dcebee')}${town(56, '#c3d8de', [[40, 20], [90, 34], [140, 16], [200, 30], [250, 40], [320, 24]])}${tree(30, 58, 0.9)}${tree(290, 58, 0.9)}${side(70, 190, 230, 18)}<path d="M148 53H172L173 67H147Z" fill="#eebb3c"/>
    ${BW(160, 104, 76, 6, 19.5, 10.5, 0.26)}<path d="M${160 - f(72)} 70H${160 + f(72)}L${160 + f(190)} 190H${160 - f(190)}Z" fill="${ROAD}"/>
    <g stroke="${WHITE}" stroke-linecap="round">${ys.map((y, i) => { const w = f(y), r = 3 + i * 0.12; return dl(160 - w + 9, 160 + w - 7, y, r, (2 * w - 18) / 5); }).join('')}<path d="M${160 - f(74) + 3} 74L${160 - f(188) + 3} 188M${160 + f(74) - 3} 74L${160 + f(188) - 3} 188" stroke-width="3" stroke-dasharray="0 5"/></g>
    <path d="M150 195H170L174 230H146Z" fill="#eebb3c"/>${going(160, 92, 160, 64, '#e08a3e', 7)}
    ${shadow(160, 176, 24, 4)}${back(160, 176, 1.85, { top: '#7d6a97', bottom: '#4a5a70', hair: '#3f362f', arm: [[-8.6, -13.5], [10, -14]] })}<path d="M179 150L204 187" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/><path d="M197 176.600L202 184" stroke="#d0533f" stroke-width="4"/><circle cx="179" cy="150" r="3.600" fill="#f3cfae"/>
    ${tg(58, 208, 'でこぼこの れつ', 130.5, 172, 12.5)}
    ${band(260, 226, 'すすむ むきが わかる', '#36506b', 17)}`);
  }
})();
