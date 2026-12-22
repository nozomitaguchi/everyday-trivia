// 場面の図：まちのなか その29（エスコートゾーン・トンネルの かたち）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, arrow, next, bg, shadow, cloud, tree, person, add } = window.AHA_SCENE;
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
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const topP = (x, y, s, c, r = 0, hair = '#5a4334') => at(x, y, r, s, `<ellipse cx="2" cy="3" rx="13" ry="8" fill="${INK}" opacity=".2"/><path d="M-6 -5V-11M6 5V10" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${c}"/><circle cx="-11" cy="-5" r="3" fill="#f3cfae"/><circle cx="11" cy="-3" r="3" fill="#f3cfae"/><circle r="7.500" fill="${hair}"/><circle cx="-2" cy="-2" r="3.500" fill="${WHITE}" opacity=".12"/>`);
  const pole = (x, a, b) => box(x - 2.5, a, 5, b - a, '#a3b0b6') + box(x + 0.5, a, 2, b - a, '#7d8b92');
  const barP = (cx, w, y0, y, h, k = 0.16) => { const f = v => w + (v - y0) * k; return `M${n1(cx - f(y))} ${n1(y)}H${n1(cx + f(y))}L${n1(cx + f(y + h))} ${n1(y + h)}H${n1(cx - f(y + h))}Z`; };
  const bars = (cx, w, y0, n, d, h, k) => [...Array(n)].map((_, i) => barP(cx, w, y0, y0 + i * d, h, k)).join('');
  const BW = (...a) => `<path d="${bars(...a)}" fill="${WHITE}"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${n1(x - r * 0.4)} ${n1(y - r * 0.4)}l${n1(r * 0.8)} ${n1(r * 0.8)}m0 ${n1(-r * 0.8)}l${n1(-r * 0.8)} ${n1(r * 0.8)}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const brk = (d, c = '#f2c230', w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const YB = ['#eebb3c', '#c18f22', '#ffdc7e', '#c99a2a'];
  const bar = (x, y, w) => `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${w - 2}" rx="2" fill="#eebb3c"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k + 2)} ${n1(y + w * 0.14)}V${n1(y + w * 0.86)}`).join('')}" stroke="#c18f22" stroke-width="${n1(w * 0.11)}" stroke-linecap="round"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k)} ${n1(y + w * 0.14)}V${n1(y + w * 0.85)}`).join('')}" stroke="#ffdc7e" stroke-width="${n1(w * 0.1)}" stroke-linecap="round"/>`;
  const dotB = (x, y, w, n = 5, k = 0.5, c = YB) => { const d = w / n, r = n1(d * k), row = o => [...Array(n)].map((_, i) => `M${n1(x + d / 2)} ${n1(y + d * (i + 0.5) + o)}h${n1(d * (n - 1) + 0.3)}`).join(''); return `<rect x="${n1(x + 0.8)}" y="${n1(y + 0.8)}" width="${n1(w - 1.6)}" height="${n1(w - 1.6)}" rx="1.500" fill="${c[0]}"/><path d="${row(w * 0.03)}" stroke="${c[1]}" stroke-width="${n1(r * 1.12)}" stroke-linecap="round" stroke-dasharray="0 ${d.toFixed(2)}"/><path d="${row(0)}" stroke="${c[2]}" stroke-width="${r}" stroke-linecap="round" stroke-dasharray="0 ${d.toFixed(2)}"/>`; };
  const CANE = (x0, y0, x1, y1, w = 4) => { const p = k => `${n1(x0 + (x1 - x0) * k)} ${n1(y0 + (y1 - y0) * k)}`; return `<path d="M${p(0)}L${p(1)}" stroke="${WHITE}" stroke-width="${w}" stroke-linecap="round"/><path d="M${p(0.8)}L${p(1)}" stroke="#d0533f" stroke-width="${w}" stroke-linecap="round"/><path d="M${p(-0.04)}L${p(0.12)}" stroke="#3a4043" stroke-width="${n1(w * 1.25)}" stroke-linecap="round"/>`; };
  const blind = (x, y, s, cane, o = {}) => { const f = o.flip || 1, X = v => n1(x + v * s * f), Yy = v => n1(y - 19 * s + v * s), h = [11, -7]; return man(x, y, s, { top: '#5f97c4', bottom: '#4a5a70', armF: [[1, -13], [-4, -7], [-7, -2]], armN: [[0, -13], [5, -8], h], ...WALK, ...o }) + CANE(X(h[0]), Yy(h[1]), cane[0], cane[1], n1(s * 2)) + `<circle cx="${X(h[0])}" cy="${Yy(h[1])}" r="${n1(s * 2.3)}" fill="#f3cfae"/><path d="M${X(4.2)} ${Yy(-26.8)}H${X(9)}L${X(8)} ${Yy(-23.8)}H${X(5)}ZM${X(0)} ${Yy(-26.4)}H${X(5)}V${Yy(-25.6)}H${X(0)}Z" fill="#3a4043"/>`; };
  const shoes = (x, y, s, c = ['#4f6f8c', '#7f9db6', '#3c5670'], r = 0) => at(x, y, r, s, `<ellipse cx="2" cy="10" rx="34" ry="32" fill="${INK}" opacity=".2"/>${[[-1, -17, 0], [1, 17, 0]].map(([f, a, b]) => `<g transform="translate(${a} ${b}) scale(${f} 1)"><path d="M-8 36Q-13 24 -11 6Q-10 -20 0 -22Q12 -20 13 2Q13 24 9 36Q1 41 -8 36Z" fill="${c[0]}"/><path d="M-8 -6Q0 -18 9 -6Q2 -12 -8 -6Z" fill="${c[1]}"/><path d="M-6 2H8M-6 9H8" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/><path d="M-9 20Q0 12 10 20L9 36Q1 41 -8 36Z" fill="${c[2]}"/></g>`).join('')}`);
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };
  const slant = (us, dt = []) => { const X = (u, v) => n1(u + (164 - v) * 0.5), dd = u => dt.includes(u), ln = us.filter(u => !dd(u)); return `<path d="${us.map(u => `M${X(u, 164)} 164h50l-15 30h-50z`).join('')}" fill="${YB[0]}"/>` + [[1.5, YB[1], 4], [-0.5, YB[2], 3.5]].map(([d, c, w]) => `<path d="${[169, 176, 183, 190].map(v => ln.map(u => `M${X(u + 7, v)} ${v + d}h36`).join('')).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + (dt.length ? `<path d="${[168, 174, 180, 186, 191].map(v => dt.map(u => `M${X(u + 7, v)} ${v + d}h36.1`).join('')).join('')}" stroke="${c}" stroke-width="${w + 1}" stroke-linecap="round" stroke-dasharray="0 9"/>` : '')).join(''); };

  // ---------- この ファイルの ぶひん ----------
  const row0 = (x0, x1, y, r, g, c = WHITE) => `<path d="M${n1(x0)} ${n1(y)}H${n1(x1 + 0.2)}" stroke="${c}" stroke-width="${n1(r)}" stroke-dasharray="0 ${g.toFixed(2)}" stroke-linecap="round"/>`;
  // うえから みた エスコートゾーン。ひだり うえが (x, y)
  const ezT = (x, y, w, h, n = 5, dy = 9, r = 3.4) => { const g = (w - 16) / (n - 1), m = Math.floor((h - 6) / dy) + 1, z = r * 0.72; let d = ''; for (let i = 0; i < m; i++) d += `M${n1(x + 8)} ${n1(y + 4 + i * dy)}h${n1(w - 15.8)}`; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5b666d"/><path d="${d}" stroke="${WHITE}" stroke-width="${r}" stroke-dasharray="0 ${g.toFixed(2)}" stroke-linecap="round"/><path d="M${x + 2.5} ${y + 2}V${y + h - 1}M${x + w - 2.5} ${y + 2}V${y + h - 1}" stroke="${WHITE}" stroke-width="${n1(z)}" stroke-dasharray="0 ${n1(z * 1.6)}" stroke-linecap="round"/>`; };
  // おくへ のびる エスコートゾーン。f(y) が はんぶんの はば
  const ezP = (cx, y0, y1, f, n = 11) => `<path d="M${n1(cx - f(y0))} ${y0}H${n1(cx + f(y0))}L${n1(cx + f(y1))} ${y1}H${n1(cx - f(y1))}Z" fill="#5b666d"/>` + [...Array(n)].map((_, i) => { const t = (i + 0.6) / n, y = y0 + (y1 - y0) * (t * 0.7 + t * t * 0.3), w = f(y) * 0.68; return row0(cx - w, cx + w, y, f(y) * 0.125, w / 2); }).join('') + `<path d="M${n1(cx - f(y0) * 0.9)} ${y0 + 2}L${n1(cx - f(y1) * 0.9)} ${y1 - 2}M${n1(cx + f(y0) * 0.9)} ${y0 + 2}L${n1(cx + f(y1) * 0.9)} ${y1 - 2}" stroke="${WHITE}" stroke-width="${n1(f(y1) * 0.08)}" stroke-dasharray="0 ${n1(f(y1) * 0.14)}" stroke-linecap="round"/>`;
  const far = (y = 56) => `${town(y, '#c3d8de', [[40, 20], [90, 34], [140, 16], [200, 30], [250, 40], [320, 24]])}`;
  const cane = (x, y, s) => at(x, y, 0, s, `<path d="M10 -14L23.500 5" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/><path d="M20 0L22.800 4" stroke="#d0533f" stroke-width="2.200"/><circle cx="10" cy="-14" r="2" fill="#f3cfae"/>`);
  const PUR = { top: '#7d6a97', bottom: '#4a5a70', hair: '#3f362f' };

  // ---------- エスコートゾーン ----------
  {
    const st = [...Array(8)].map((_, i) => `M12 ${64 + i * 18}h160v9h-160z`).join('');
    const lab = (n, y, s, tx, ty, c) => `<path d="M182 ${y}H${tx}V${ty}" stroke="${c}" stroke-width="1.400" fill="none"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${num(182, y, n)}${T(197, y + 4.7, s, 13, c, 'start', 700)}`;
    add('cw-ez-flow', '320 282', 'わたるながれ。ほどうのてんじブロック、てまえのてんのブロックでとまる、エスコートゾーンをたどる、むこうのてんじブロックへ', `
    ${bg(282, PAV)}<path d="M0 26H320M0 246H320M40 0V56M160 0V56M280 0V56M40 208V282M160 208V282M280 208V282" stroke="${PAVD}" stroke-width="1.500"/>${box(0, 56, 320, 152, ROAD)}${box(0, 50, 320, 6, CURB)}${box(0, 208, 320, 6, CURB)}
    <path d="${st}" fill="${WHITE}"/>${ezT(70, 59, 44, 146)}
    ${dotB(66, 24, 26)}${dotB(92, 24, 26)}${bar(79, -2, 26)}${dotB(66, 214, 26)}${dotB(92, 214, 26)}${bar(79, 240, 26)}${bar(79, 266, 26)}
    ${going(92, 124, 92, 78, '#e08a3e', 7)}<path d="M107 150L98 128" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><path d="M100 133L98 128" stroke="#d0533f" stroke-width="3.500" stroke-linecap="round"/>${topP(92, 154, 1.15, '#7d6a97', 0, '#3f362f')}
    ${lab(4, 37, 'むこうへ', 113, 37, INK)}${lab(3, 132, 'たどって わたる', 110, 132, WHITE)}${lab(2, 226, 'てんで とまる', 113, 226, INK)}${lab(1, 258, 'きいろい ブロック', 101, 258, INK)}`);
  }

  add('cw-ez-before', '320 256', 'まえは、しんごうのおとや、ひとのながれをたよりにわたっていた。むきがずれることもあった', `
    ${bg(256, '#dcebee')}${far(62)}${box(0, 60, 320, 18, PAV)}${box(0, 76, 320, 4, CURB)}${box(0, 80, 320, 120, ROAD)}${BW(150, 74, 86, 7, 16.5, 9, 0.28)}${box(0, 200, 320, 6, CURB)}${box(0, 206, 320, 50, PAV)}
    ${pole(44, 24, 78)}${box(20, 22, 26, 10, '#4a555b')}<circle cx="27" cy="27" r="3" fill="#7a4a42"/><circle cx="38" cy="27" r="3.200" fill="#4fc08d"/><path d="M47 40h9l9 -6v20l-9 -6h-9z" fill="#5d6c75"/><path d="M70 38Q75 44 70 50M76 34Q84 44 76 54M82 30Q93 44 82 58" stroke="#7d6a97" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${box(279, 42, 7, 34, '#8a6449')}<circle cx="282" cy="30" r="22" fill="#5f9f7f"/><circle cx="275" cy="23" r="11" fill="#7fb497"/>
    ${shadow(124, 112, 11, 2)}${back(124, 112, 0.92, { top: '#e0b040' })}${shadow(152, 106, 10, 2)}${back(152, 106, 0.85, { top: '#5f9f7f', hair: '#3a3833' })}
    <path d="M186 146C206 122 236 104 268 84" stroke="#e2604a" stroke-width="5" fill="none" stroke-dasharray="9 6"/><path d="M279 77L263 80L271 92Z" fill="#e2604a"/>
    ${shadow(172, 196, 24, 4)}${back(172, 196, 1.75, { ...PUR, arm: [[-8.6, -13.5], [10, -14]] })}${cane(172, 196, 1.75)}
    ${tg(128, 38, 'おと？', null, null, 13)}${tg(52, 138, 'ひとの ながれ', 121, 101, 12)}${tg(268, 122, 'ずれた！', null, null, 14, '#a34a38')}
    ${band(256, 218, 'むきが ずれる ことも あった', '#6b5a78', 16)}`);

  add('cw-ez-paint-bumps', '320 240', 'しろいせんのとりょうのでこぼこも、あしでかんじるてがかりになっている', `
    ${bg(240, '#dcebee')}${far(92)}${tree(34, 94, 1)}${tree(292, 94, 1)}${box(0, 92, 320, 12, PAV)}${box(0, 102, 320, 4, CURB)}${box(0, 106, 320, 50, '#7c888f')}
    ${box(0, 150, 320, 54, '#59646b')}${box(0, 150, 320, 5, '#8b979d')}${dots(2, 158, 316, 42, 60, 7, '#75828a', 4)}
    ${[-30, 72, 174, 276].map(x => `<path d="M${x} 150L${x + 14} 132H${x + 66}L${x + 52} 150Z" fill="#e9ebe6"/><path d="M${x} 140h52v11h-52z" fill="${WHITE}"/><path d="M${x + 52} 140L${x + 66} 122L${x + 66} 132L${x + 52} 151Z" fill="#c9cfcf"/><path d="M${x} 140L${x + 14} 122H${x + 66}L${x + 52} 140Z" fill="${WHITE}"/>`).join('')}
    ${shadow(150, 146, 48, 4)}<path d="M112 0H152L146 92H112Z" fill="#4a5a70"/><path d="M112 0H122L120 92H112Z" fill="${INK}" opacity=".15"/>
    <g transform="translate(104 147) rotate(-5)"><path d="M0 -8Q-2 -34 4 -54H42Q46 -38 66 -32Q92 -26 92 -8Z" fill="#a8603f"/><path d="M0 -8Q-2 -34 4 -54H16Q8 -30 12 -8Z" fill="#8a4b30"/><path d="M42 -50L52 -36M46 -44l10 -4M52 -36l10 -5" stroke="#f3e0c0" stroke-width="3" stroke-linecap="round"/><path d="M-2 -9H93Q94 0 88 0H0Q-4 -2 -2 -9Z" fill="#f3e0c0"/></g>
    <path d="M194 116l7 -9M203 122l11 -5M96 118l-9 -7M94 128l-11 -2" stroke="#e08a3e" stroke-width="3.500" stroke-linecap="round"/>
    ${brk('M248 139V150M243 139H253M243 151H253', '#f2c230', 2.6)}
    ${tg(242, 32, 'あしの うらで かんじる', null, null, 12)}${tg(248, 172, 'あつさ 1.5ミリ', null, null, 13)}${tg(78, 180, 'しろい せんの だんさ', 74, 146, 12)}
    ${band(240, 204, 'せんの でこぼこも てがかり', '#36506b', 16)}`);

  {
    const st = (x, w) => `<rect x="${x}" y="62" width="${w}" height="122" fill="${ROAD}"/><path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M${x} ${68 + i * 17}h${w}v8h-${w}z`).join('')}" fill="${WHITE}"/>`, X = [13, 60, 107], Y = [183, 229, 275], s = x => box(x, 62, 32, 122, '#5b666d');
    add('cw-ez-2007', '320 252', '2007ねん5がつ25にち、けいさつちょうがししんをだして、ばらばらだったかたちをそろえた', `
    ${bg(252, PAV)}<path d="M0 52H320M80 0V52M240 0V52" stroke="${PAVD}" stroke-width="1.500"/>${st(0, 148)}${st(172, 148)}${box(0, 57, 148, 5, CURB)}${box(172, 57, 148, 5, CURB)}${box(148, 62, 24, 122, '#d8d0bd')}
    ${X.map(s).join('')}<path d="M21 74V178M37 74V178" stroke="${WHITE}" stroke-width="8" stroke-linecap="round" stroke-dasharray="0 17"/>${box(69, 66, 5, 114, WHITE)}${box(78, 66, 5, 114, WHITE)}<path d="M115 68l16 13l-16 13l16 13l-16 13l16 13l-16 13l16 13l-16 13l8 6" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linejoin="round"/>
    ${Y.map(x => ezT(x - 2, 62, 34, 122, 4, 9, 3.4)).join('')}<circle cx="160" cy="123" r="14" fill="${WHITE}"/>${next(157, 123, '#d9753f')}
    ${yr(82, 21, '2007ねん 5がつ25にち', 12)}${T(242, 25.5, 'けいさつちょうの ししん', 12.8, INK, 'middle', 700)}
    ${cap2(252, 200, 'ばらばら', 'そろえた', '#8a6a52', '#2f7d62', 17)}${box(0, 184, 320, 16, PAV)}`);
  }

  add('cw-ez-tenji', '320 260', 'てんじブロックはみやけせいいちがかんがえ、1967ねん3がつ18にちにおかやまでせかいではじめてしかれた', `
    ${bg(260, '#ecdfc4')}${cloud(150, 58, 0.7, '#f7eedb')}<path d="M0 112L50 78L98 104L160 72L224 102L276 80L320 100V130H0Z" fill="#b8c4a4"/>${house(10, 126, 62, 38, '#e2c998', '#6b7276', '#c2a672')}${house(238, 126, 70, 40, '#dcc090', '#8f6a52', '#bd9f70')}${tree(96, 126, 0.9)}${tree(222, 126, 0.8)}
    ${box(0, 124, 320, 34, '#8d9598')}<path d="${[0, 1, 2, 3, 4].map(i => `M${252 - i * 3} ${127 + i * 6.2}h${44 + i * 2}v3.400h-${44 + i * 2}z`).join('')}" fill="${WHITE}"/>${box(0, 157, 320, 5, CURB)}${box(0, 162, 320, 98, '#d9c9a6')}
    ${slant([-46, 4, 54, 104, 154, 204, 254], [254])}
    ${shadow(132, 186, 24, 4)}${blind(126, 186, 1.6, [178, 184])}
    ${shadow(40, 210, 22, 4)}${man(40, 210, 1.6, { top: '#6f8f73', bottom: '#5a4a3c', head: -4, happy: true, armN: [[0, -13], [7, -10], [13, -13]] })}
    ${yr(88, 22, '1967ねん 3がつ18にち', 14)}${tg(238, 22, 'おかやま', null, null, 15)}${tg(102, 52, 'みやけ せいいちさんが かんがえた', 34, 134, 11.5)}
    ${band(260, 222, 'せかいで はじめての てんじブロック', '#8a6420', 15.5)}`);

  add('cw-ez-layout', '320 262', 'まんなかあたりにまっすぐおく。はしはえんせきから30センチはなす。はばは45センチか60センチ', `
    ${bg(262, PAV)}<path d="M40 0V48M280 0V48" stroke="${PAVD}" stroke-width="1.500"/>${box(0, 48, 320, 160, ROAD)}${box(0, 38, 320, 12, CURB)}${box(0, 38, 320, 4, '#d8d0bd')}
    ${dotB(130, 8, 30)}${dotB(160, 8, 30)}<path d="M0 94H320V139H0ZM0 184H320V208H0Z" fill="${WHITE}"/>${ezT(130, 80, 60, 128, 6, 10, 4.4)}
    <path d="M130 80H222" stroke="#f2c230" stroke-width="2" stroke-dasharray="4 4"/>${brk('M206 52V79M200 51H212M200 80H212', '#f2c230', 3)}${B(256, 70, '30センチ', WHITE, 15)}
    ${shoes(66, 164, 0.42)}${tg(66, 24, 'えんせき', 66, 44, 12)}${tg(62, 74, 'まんなか あたり', 134, 104, 12)}
    ${box(0, 208, 320, 54, '#36506b')}${brk('M130 220H190M130 214V226M190 214V226', '#f2c230', 3)}${B(160, 249, 'はば 45センチ か 60センチ', WHITE, 16)}`);

  {
    const k = 7, X = 146, Y = 168, bump = (x, y, s, c1, c2, c3) => { const a = 11.5 * k * s, t = 3 * k * s, h = 5 * k * s, q = v => n1(v); return `<path d="M${q(x - a)} ${y}Q${q(x - a * 0.62)} ${q(y - h * 0.2)} ${q(x - a * 0.46)} ${q(y - h * 0.68)}Q${q(x - t * 1.2)} ${q(y - h)} ${q(x - t)} ${q(y - h)}H${q(x + t)}Q${q(x + t * 1.2)} ${q(y - h)} ${q(x + a * 0.46)} ${q(y - h * 0.68)}Q${q(x + a * 0.62)} ${q(y - h * 0.2)} ${q(x + a)} ${y}Z" fill="${c1}"/><path d="M${q(x + t)} ${q(y - h)}Q${q(x + t * 1.2)} ${q(y - h)} ${q(x + a * 0.46)} ${q(y - h * 0.68)}Q${q(x + a * 0.62)} ${q(y - h * 0.2)} ${q(x + a)} ${y}H${q(x + t * 0.2)}Q${q(x + t * 1.4)} ${q(y - h * 0.5)} ${q(x + t)} ${q(y - h)}Z" fill="${c2}"/>`; };
    add('cw-ez-dots', '320 262', 'とっきはうえのちょっけい6ミリ、したのちょっけい23ミリ、たかさ5ミリ', `
    ${bg(262, '#8b989f')}${box(0, 96, 320, 80, '#7a878e')}${[34, 90, 146, 202, 258, 314].map(x => bump(x, 112, 0.3, '#dfe3e2', '#bcc5c8')).join('')}${[-36, 146, 328].map((x, i) => i === 1 ? '' : bump(x, Y, 0.98, '#e9ebe6', '#c3cbcd')).join('')}
    ${box(0, Y, 320, 94, '#59646b')}${box(0, Y, 320, 4, '#7d8a91')}${dots(2, Y + 8, 316, 44, 46, 11, '#717e86', 5)}
    ${bump(X, Y, 1, WHITE, '#d3d8d8')}
    ${brk(`M${X - 21} 120H${X + 21}M${X - 21} 114V126M${X + 21} 114V126`)}${tg(X, 99, '6ミリ', null, null, 14)}
    ${brk(`M${X - 80.5} 182H${X + 80.5}M${X - 80.5} 176V188M${X + 80.5} 176V188`)}${tg(X, 202, '23ミリ', null, null, 14)}
    <path d="M${X + 24} 133H252" stroke="#f2c230" stroke-width="1.500" stroke-dasharray="4 4"/>${brk('M246 134.500V167M240 133H252M240 168H252')}${tg(262, 116, '5ミリ', null, null, 14)}
    <clipPath id="cw-ez-dots-c"><circle cx="48" cy="46" r="36"/></clipPath><circle cx="48" cy="46" r="39" fill="${WHITE}"/><g clip-path="url(#cw-ez-dots-c)">${box(8, 6, 80, 80, ROAD)}<path d="M8 18h80v15h-80zM8 50h80v15h-80z" fill="${WHITE}"/>${ezT(26, 6, 44, 80, 5, 9, 4)}</g><circle cx="48" cy="46" r="7" fill="none" stroke="#e08a3e" stroke-width="3"/><path d="M54 51L117 126" stroke="#e08a3e" stroke-width="2" stroke-dasharray="4 4"/>
    ${band(262, 222, 'でこぼこ ひとつの かたち', '#36506b', 17)}`);
  }

  add('cw-ez-color', '320 240', 'エスコートゾーンのいろはおうだんほどうとおなじしろ。てんじブロックのきいろではない', `
    ${bg(240, PAV)}${box(0, 0, 160, 196, ROAD)}<path d="${[0, 1, 2, 3, 4].map(i => `M0 ${10 + i * 40}h160v20h-160z`).join('')}" fill="${WHITE}"/>${ezT(52, 0, 56, 196, 6, 10, 4.4)}
    <path d="M160 48H320M160 150H320M200 0V48M280 0V48M182 48V150M298 48V150M200 150V196M280 150V196" stroke="${PAVD}" stroke-width="1.500"/>${bar(220, -34, 40)}${bar(220, 6, 40)}${dotB(200, 46, 40)}${dotB(240, 46, 40)}${dotB(200, 86, 40)}${dotB(240, 86, 40)}${bar(220, 126, 40)}${bar(220, 166, 40)}
    ${shoes(80, 146, 0.72)}${shoes(240, 146, 0.72, ['#a8603f', '#c98a66', '#8a4b30'])}
    ${tg(80, 28, 'エスコートゾーン', null, null, 12.5)}${tg(240, 28, 'てんじブロック', null, null, 12.5)}
    ${box(157, 0, 6, 196, '#efe6d0')}${cap2(240, 196, 'しろ', 'きいろ', '#4d5d68', '#a87414', 18)}`);

  {
    const f = y => 9 + (y - 124) * 0.17;
    add('cw-ez-where', '320 252', 'えきや、やくしょなど、めのみえないひとがよくつかうばしょのちかくのおうだんほどうがゆうせん', `
    ${bg(252, '#dcebee')}${cloud(162, 26, 0.7)}${town(104, '#c3d8de', [[130, 0], [150, 40], [172, 52], [190, 34], [320, 0]])}
    ${box(6, 52, 126, 56, '#efe0c4')}${box(104, 52, 28, 56, '#d9c6a2')}<path d="M0 52L16 32H122L138 52Z" fill="#5f8fb0"/><path d="M0 52H138V57H0Z" fill="#436f8f"/><circle cx="69" cy="42" r="8" fill="${WHITE}"/><path d="M69 37V42L73 44" stroke="${INK}" stroke-width="1.600" fill="none"/>${box(50, 76, 38, 32, '#6f7b82')}${box(68, 76, 2, 32, '#efe0c4')}${box(14, 78, 26, 16, '#b5d5de')}${box(98, 78, 26, 16, '#b5d5de')}
    ${box(200, 28, 106, 80, '#d5dadb')}${box(284, 28, 22, 80, '#b3bcbf')}${box(196, 24, 114, 6, '#98a4a9')}<path d="${[0, 1].map(j => [0, 1, 2, 3].map(i => `M${209 + i * 19} ${38 + j * 28 - j * 8}h12v10h-12z`).join('')).join('')}" fill="#8fb9c9"/>${box(230, 84, 30, 24, '#6f8f9c')}${box(224, 80, 42, 5, '#98a4a9')}${pole(188, 40, 108)}<path d="M190 42H212V54H190Z" fill="${WHITE}"/><circle cx="201" cy="48" r="3.500" fill="#5f9f7f"/>
    ${box(0, 106, 320, 14, PAV)}${box(0, 118, 320, 4, CURB)}${box(0, 122, 320, 76, ROAD)}${BW(160, 52, 127, 5, 14.500, 8, 0.45)}${ezP(160, 124, 197, f, 8)}<path d="M0 158H74M246 158H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 9"/>
    <path d="M152 106H168L169 118H151Z" fill="${YB[0]}"/>${car(284, 192, 0.95, '#c9634e', '#a84c39', -1)}${shadow(160, 186, 18, 3)}${back(160, 186, 1.3, { ...PUR, arm: [[-8.6, -13.5], [10, -14]] })}${cane(160, 186, 1.3)}
    ${box(0, 198, 320, 5, CURB)}${tg(69, 66, 'えき', null, null, 14)}${tg(246, 70, 'やくしょ', null, null, 14)}
    ${band(252, 203, 'ちかくの おうだんほどうに ゆうせん', '#36506b', 16)}`);
  }

  {
    const f = y => 12 + (y - 74) * 0.17;
    add('cw-look-ez', '320 268', 'みてみよう。えきのちかくのおうだんほどうで、まんなかのおびと、ほどうのてんじブロックがつながっているかみる', `
    ${bg(268, '#dcebee')}${cloud(290, 20, 0.6)}${town(62, '#c3d8de', [[180, 0], [220, 30], [262, 44], [320, 22]])}${box(28, 28, 116, 36, '#efe0c4')}<path d="M20 28L34 12H138L152 28Z" fill="#5f8fb0"/>${box(20, 28, 132, 4, '#436f8f')}${box(72, 42, 28, 22, '#6f7b82')}${box(36, 42, 26, 12, '#b5d5de')}${box(110, 42, 26, 12, '#b5d5de')}${tree(240, 64, 0.9)}${tree(296, 64, 0.9)}
    ${box(0, 62, 320, 10, PAV)}${box(0, 70, 320, 3, CURB)}${box(0, 73, 320, 80, ROAD)}${BW(160, 82, 78, 6, 13, 7, 0.5)}${ezP(160, 75, 151, f, 8)}<path d="M152 62H168L169 70H151Z" fill="${YB[0]}"/>${box(0, 153, 320, 6, CURB)}${box(0, 159, 320, 109, PAV)}<path d="M46 159L10 228M274 159L310 228" stroke="${PAVD}" stroke-width="1.500"/>
    ${dotB(134, 160, 26)}${dotB(160, 160, 26)}${bar(146, 186, 28)}${bar(145, 214, 30)}
    <ellipse cx="160" cy="156" rx="46" ry="27" fill="none" stroke="#e2604a" stroke-width="4"/>
    ${shadow(66, 224, 28, 4)}${man(42, 222, 1.8, { top: '#5f9f7f', bottom: '#4a5a70', head: 8 })}${man(84, 224, 1.35, { top: '#e0b040', bottom: '#4f6f8c', head: 6, happy: true, armN: [[0, -13], [8, -13], [16, -15]] })}
    ${tg(86, 20, 'えき', null, null, 12.5)}${tg(254, 186, 'つながってる？', 203, 164, 14)}
    ${band(268, 230, 'まんなかの おびと ブロックを みる', '#36506b', 16)}`);
  }

  // ---------- トンネルの ぶひん ----------
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  // やまの なか（だんめん）。うえに すこし そら
  const under = (h, s = 0) => `${bg(h, '#b99a76')}<path d="M0 ${40 + s}Q90 ${18 + s} 170 ${40 + s}T320 ${24 + s}V${74 + s}Q240 ${88 + s} 170 ${78 + s}T0 ${92 + s}Z" fill="#c7ab88"/><path d="M0 ${150 + s}Q80 ${120 + s} 160 ${136 + s}T320 ${120 + s}V${160 + s}Q240 ${174 + s} 160 ${166 + s}T0 ${184 + s}Z" fill="#a88863"/><path d="M0 ${24 + s}Q80 ${4 + s} 160 ${12 + s}T320 ${10 + s}V-2H0Z" fill="#cfe5ea"/><path d="M0 ${24 + s}Q80 ${4 + s} 160 ${12 + s}T320 ${10 + s}" stroke="#6fa583" stroke-width="13" fill="none"/><path d="M0 ${20 + s}Q80 ${s} 160 ${8 + s}T320 ${6 + s}" stroke="#8fbf8a" stroke-width="5" fill="none"/>`;
  // あな の おく（だんだん とおく）
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  // まんなかへ むかう やじるし。a は うえから とけいまわりの かくど
  const push = (cx, cy, R, a, l = 26, c = '#e0703e', w = 9) => { const t = a * Math.PI / 180; return arrow(n1(cx + R * Math.sin(t)), n1(cy - R * Math.cos(t)), a + 180, l, c, w); };
  const helm = (x, y, s, o) => person(x, y, s, o) + at(x, y, 0, s, '<path d="M-9.800 -33Q-10 -43 0 -43T9.800 -33Z" fill="#fff3d6"/><path d="M-11 -34.500H11V-32H-11Z" fill="#dcc79c"/>');
  const RED = '#e0703e';

  {
    add('tn-over-vs-through', '320 250', 'やまをこえるみちはのぼってくだってとおまわり。トンネルはやまのしたをまっすぐくぐる', `
    <clipPath id="tn-over-vs-through-c"><path d="M32 190Q70 150 96 104Q126 44 160 40T226 104Q252 156 290 190Z"/></clipPath>
    ${bg(250, '#cfe5ea')}${cloud(278, 46, 0.9)}<path d="M0 160Q50 116 100 146T220 130T320 140V200H0Z" fill="#b5d2c4"/>
    <path d="M32 190Q70 150 96 104Q126 44 160 40T226 104Q252 156 290 190Z" fill="#b99a76"/><g clip-path="url(#tn-over-vs-through-c)"><path d="M0 130Q90 90 170 112T320 90V122Q240 144 170 136T0 164Z" fill="#c7ab88"/>${rock([[130, 90, 7], [170, 74, 8], [200, 118, 7], [106, 132, 6], [150, 146, 7], [238, 150, 6]])}</g>
    <path d="M0 190H32Q70 150 96 104Q126 44 160 40T226 104Q252 156 290 190H320" fill="none" stroke="#7dac73" stroke-width="16"/><path d="M0 184H30Q68 146 92 101Q122 38 160 34T230 101Q256 150 292 184H320" fill="none" stroke="#6f7b82" stroke-width="7"/><path d="M0 184H30Q68 146 92 101Q122 38 160 34T230 101Q256 150 292 184H320" fill="none" stroke="${WHITE}" stroke-width="1.300" stroke-dasharray="6 5"/>
    ${box(0, 186, 320, 64, '#8f7252')}${box(36, 156, 250, 32, '#57636b')}${box(36, 152, 250, 6, '#d5dadb')}${box(36, 157, 250, 3, '#aab4b7')}<path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${56 + i * 29} 161h12v3h-12z`).join('')}" fill="#fbeeb4"/><path d="M28 146H42V188H28ZM280 146H294V188H280Z" fill="#d9d5c9"/><path d="M38 146H42V188H38ZM280 146H284V188H280Z" fill="#b3afa3"/>
    ${box(0, 186, 320, 9, '#5d6a72')}${box(0, 195, 320, 3, '#7d6345')}
    ${going(178, 177, 256, 177, '#f2c230', 6)}${car(128, 189, 0.72, '#4f8fbf', '#38719c')}
    ${at(78, 125, -61, 0.68, car(0, 0, 1, '#c9634e', '#a84c39'))}${going(82, 97, 98, 68, RED, 5)}${going(212, 60, 232, 92, RED, 5)}
    ${tg(56, 24, 'とうげ みち', 119, 58, 13)}${tg(58, 50, 'のぼって くだる', null, null, 12)}${tg(226, 128, 'トンネル', 216, 158, 13)}
    ${band(250, 206, 'トンネルは ちかくて たいら', '#36506b', 17)}`);
  }

  {
    const pt = (id, g) => `<g id="tn-count-${id}"><path d="${hs(0, 0, 14, 16)}" fill="#e6e2d6"/><path d="M0 -30A14 14 0 0 1 14 -16V0H11V-16A11 11 0 0 0 0 -27Z" fill="#b9b2a0"/><path d="${hs(0, 0, 11, 16)}" fill="#4a555b"/>${g}</g>`, use = (id, x, y) => `<use href="#tn-count-${id}" x="${x}" y="${y}"/>`;
    add('tn-count', '320 276', 'にっぽんのどうろのトンネルはやく1まん1せんから1まん2せん。てつどうのトンネルは4899か', `
    <defs>${pt('a', carF(0, 0, 0.42, '#c9634e', INK))}${pt('b', carF(0, 0, 0.42, '#e0b040', INK))}${pt('c', `<rect x="-7.500" y="-20" width="15" height="18" rx="4" fill="${WHITE}"/><rect x="-5.500" y="-16.500" width="11" height="6" rx="1.500" fill="#4f7fa8"/><path d="M-7.500 -7.500h15v3h-15z" fill="#4f8fbf"/>`)}</defs>
    ${bg(276, '#dbe8d6')}${box(0, 160, 320, 86, '#e6dcc0')}${B(160, 21, 'にっぽんの トンネルの かず', INK, 14.5)}
    ${[84, 142].map(y => `<path d="M0 ${y - 26}Q30 ${y - 52} 62 ${y - 40}T126 ${y - 42}T184 ${y - 30}L190 ${y}H0Z" fill="#7dac73"/>${box(0, y, 190, 8, '#6f7b82')}<path d="M4 ${y + 4}H190" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="7 6"/>${[0, 1, 2, 3, 4, 5].map(i => use(i % 2 ? 'b' : 'a', 20 + i * 30, y)).join('')}`).join('')}
    ${B(257, 84, 'どうろ', '#3f7350', 17)}${T(257, 108, 'やく 1まん1せん〜', 13, INK, 'middle', 700)}${T(257, 127, '1まん2せん', 13, INK, 'middle', 700)}
    <path d="M0 196Q30 168 64 178T126 176T158 196L164 222H0Z" fill="#b99a76"/>${box(0, 222, 176, 3, '#8a6449')}<path d="M2 228H176" stroke="#a97b55" stroke-width="5" stroke-dasharray="5 6"/>${[0, 1, 2, 3, 4].map(i => use('c', 20 + i * 30, 222)).join('')}
    ${B(248, 188, 'てつどう', '#38719c', 17)}${T(248, 210, '4899か', 13.5, INK, 'middle', 700)}${T(248, 231, 'あわせて やく 3833キロ', 11.6)}
    ${band(276, 246, 'ひとつの え ＝ やく 1000か', '#4d5d68', 14)}`);
  }

  add('tn-ground-push', '320 250', 'あなをあけると、まわりのつちやいわが、あなをつぶそうとしてしほうからおしてくる', `
    ${under(250, 14)}${tree(40, 28, 0.7)}${tree(250, 24, 0.7)}${tree(290, 23, 0.6)}
    ${rock([[36, 70, 9], [30, 130, 8], [60, 178, 9], [96, 52, 7], [286, 64, 9], [292, 136, 9], [262, 184, 8], [222, 48, 7], [212, 196, 6], [110, 200, 7]])}
    <path d="M160 74L182 78L200 90L211 106L213 126L206 144L192 159L172 167L150 166L129 160L113 146L106 126L109 104L122 87L140 77Z" fill="#8a6b48"/><path d="M160 81L180 85L195 95L205 109L206 125L200 141L188 153L170 160L151 159L133 154L119 142L113 126L115 107L126 92L142 83Z" fill="#4a4f52"/><path d="M160 81L180 85L195 95L205 109Q180 92 150 94Q128 96 115 107L126 92L142 83Z" fill="#363b3f"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => push(160, 121, 58, a, a % 180 ? 32 : 25, RED, 10)).join('')}
    ${B(160, 128, 'あな', WHITE, 20)}
    ${band(250, 212, 'まわりから おして くる', '#6b4a33', 17)}`);

  add('tn-square-bend', '320 250', 'しかくいあなは、てんじょうがうちがわにたわんで、コンクリートがひっぱられてわれやすい', `
    ${under(250)}${rock([[36, 60, 9], [30, 150, 9], [60, 186, 8], [290, 58, 8], [286, 190, 8], [60, 100, 6], [262, 96, 6]])}
    <path d="M88 70Q160 92 232 70Q222 134 232 204H88Q98 134 88 70Z" fill="#c9cfcf"/><path d="M88 70Q160 92 232 70Q231 78 229 84Q160 106 91 84Q89 78 88 70Z" fill="#dfe3e2"/>
    <path d="M106 88Q160 116 214 88Q205 138 214 190H106Q115 138 106 88Z" fill="#4a555b"/><path d="M120 108Q160 124 200 108Q194 142 200 190H120Q126 142 120 108Z" fill="#5f6b72"/>${box(106, 187, 108, 5, '#8d979b')}
    <path d="M156 103.500L159 96L155.500 92L161 85L158.500 80.500L163 80.800L165.500 86L160.500 92L164 96L163.500 103.500Z" fill="#a83c2a"/>
    ${going(151, 111, 124, 105, '#e2604a', 4.500)}${going(169, 111, 196, 105, '#e2604a', 4.500)}
    ${[[112, 68], [160, 76], [208, 68]].map(([x, y]) => arrow(x, y, 180, 30, RED, 10)).join('')}${[[88, 134, 90], [232, 134, 270]].map(([x, y, r]) => arrow(x, y, r, 28, RED, 10)).join('')}
    <path d="M144 128l7 -5l5 6zM170 134l6 -4l4 5zM156 184l8 -6l6 6z" fill="#c9cfcf"/>
    ${tg(160, 152, 'ひっぱられる', null, null, 13)}${ngm(280, 172, 17)}
    ${band(250, 212, 'てんじょうが まがって われる', '#a34a38', 17)}`);

  {
    const cx = 160, cy = 122, R = 65, fl = f => { let s = ''; for (const a of [18, 48, 78]) { const t = a * Math.PI / 180; s += at(n1(cx + f * R * Math.sin(t)), n1(cy - R * Math.cos(t)), f > 0 ? a : 180 - a, 1, `<path d="M-11 -4.200H1V-8.500L13 0L1 8.500V4.200H-11Z" fill="#2f7fb5"/>`); } return s + [152, 188].map(y => at(cx + f * R, y, 90, 1, '<path d="M-11 -4.200H1V-8.500L13 0L1 8.500V4.200H-11Z" fill="#2f7fb5"/>')).join(''); };
    add('tn-arch-action', '320 254', 'まるいかたちだと、おすちからがかべにそってながれ、コンクリートをおしちぢめるちからとしてちらばる', `
    ${under(254)}${rock([[34, 64, 9], [28, 150, 9], [50, 196, 8], [292, 62, 8], [290, 196, 8], [60, 112, 6], [268, 118, 6]])}
    <path d="${hs(cx, 210, 77, 88)}" fill="#dfe3e2"/><path d="M160 45A77 77 0 0 1 237 122V210H213V122A53 53 0 0 0 160 69Z" fill="#c9cfcf"/><path d="${hs(cx, 210, 53, 88)}" fill="#4a555b"/><path d="${hs(cx, 210, 40, 82)}" fill="#5f6b72"/><path d="${hs(cx, 210, 24, 74)}" fill="#75828a"/>${box(107, 206, 106, 5, '#8d979b')}
    ${fl(-1)}${fl(1)}${[-90, -56, -24, 24, 56, 90].map(a => push(cx, cy, 80, a, 24, RED, 9)).join('')}${push(cx, cy, 79, 0, 22, RED, 9)}
    ${shadow(160, 206, 24, 3)}${carF(160, 206, 0.95, '#e5b844', '#c4972c')}${ok(284, 160, 16)}
    ${band(254, 214, 'かべに そって ながれて ちらばる', '#2f7d62', 16.5)}`);
  }

  {
    const cx = 80, cy = 146, n = 11, st = [...Array(n)].map((_, i) => { const p = (a, r) => { const t = Math.PI * (1 - a / n); return `${n1(cx + r * Math.cos(t))} ${n1(cy - r * Math.sin(t))}`; }, m = i === 5; return `<path d="M${p(i + 0.05, 42)}L${p(i + 0.05, 64)}A64 64 0 0 1 ${p(i + 0.95, 64)}L${p(i + 0.95, 42)}A42 42 0 0 0 ${p(i + 0.05, 42)}Z" fill="${m ? '#dcd6c6' : i % 2 ? '#a9b0ae' : '#bcc2bf'}"/>`; }).join('');
    add('tn-stone-arch', '320 250', 'いしのはしのアーチや、たまごのからがうえからおされてもわれにくいのとおなじかんがえかた', `
    ${bg(250, '#cfe5ea')}${cloud(34, 30, 0.7)}<path d="M0 100Q40 74 80 92T160 84V150H0Z" fill="#a9cbb0"/>${box(0, 138, 160, 74, '#7fb4d6')}<path d="M44 160H70M88 172H116M50 190H84M100 200H124" stroke="#d3e8f1" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 74H160V160H122V146A42 42 0 0 0 38 146V160H0Z" fill="#8e9693"/><path d="M4 92H22M136 92H156M2 110H14M146 108H158M4 128H12M150 128H158" stroke="#7b8481" stroke-width="3"/>${box(0, 70, 160, 9, '#c9c4b4')}<path d="M0 146H38V166H0ZM122 146H160V166H122Z" fill="#a0a8a5"/>${st}
    ${shadow(36, 71, 12, 2)}${person(36, 71, 0.9, { top: '#5f97c4' })}${shadow(124, 71, 12, 2)}${person(124, 71, 0.9, { top: '#c9634e', long: true })}
    ${arrow(80, 68, 180, 30, RED, 11)}
    ${box(160, 0, 160, 212, '#f3e6d6')}${box(160, 176, 160, 36, '#c99f70')}${box(160, 176, 160, 5, '#deb98c')}
    ${shadow(240, 198, 34, 5)}<path d="M212 182H268L262 200H218Z" fill="#5f97c4"/><path d="M252 182H268L262 200H248Z" fill="#457ba7"/><path d="M240 92C262 92 276 126 276 150C276 174 260 186 240 186S204 174 204 150C204 126 218 92 240 92Z" fill="#f6ead2"/><path d="M252 95C268 104 276 130 276 150C276 174 260 186 240 186Q262 170 262 140Q262 112 252 95Z" fill="#e0cba6"/><ellipse cx="224" cy="126" rx="7" ry="14" fill="${WHITE}" transform="rotate(16 224 126)"/><path d="M212 182H268L266 188Q240 196 214 188Z" fill="#7fb0d2"/>
    <path d="M318 40L286 52L270 76L320 82Z" fill="#c9634e"/><path d="M288 56Q262 60 234 80Q214 88 212 92Q216 98 232 94Q246 93 262 94Q284 92 296 78Z" fill="#f3cfae"/><path d="M212 92Q216 98 232 94Q246 93 262 94Q284 92 296 78Q270 88 212 92Z" fill="#dba982"/>
    ${arrow(230, 74, 180, 28, RED, 11)}
    <path d="M158 0h4v212h-4z" fill="${WHITE}"/>${tg(80, 188, 'いしの アーチ', null, null, 13)}${tg(292, 166, 'たまご', 262, 150, 13)}
    ${band(250, 212, 'まるいと おされても われにくい', '#36506b', 16.5)}`);
  }

  {
    // おくへ つづく アーチと いた
    const bp = (k) => ({ cx: 160, r: 84 * k, leg: 74 * k, b: 208 - (1 - k) * 34 }), fr = [1, 0.8, 0.64, 0.51], pt = (f, u) => { const { cx, r, leg, b } = bp(f); if (u < 0.25) return [cx - r, b - leg * u / 0.25]; if (u > 0.75) return [cx + r, b - leg * (1 - u) / 0.25]; const t = Math.PI * (u - 0.25) / 0.5; return [cx - r * Math.cos(t), b - leg - r * Math.sin(t)]; };
    const N = 20, wd = ['#c99a66', '#b98753', '#d3a878'], brd = [0, 1, 2].map(j => [...Array(N)].map((_, i) => { const q = (f, u) => pt(f, u).map(n1).join(' '); return `<path d="M${q(fr[j], (i + 0.06) / N)}L${q(fr[j], (i + 0.94) / N)}L${q(fr[j + 1], (i + 0.94) / N)}L${q(fr[j + 1], (i + 0.06) / N)}Z" fill="${wd[(i * 2 + j) % 3]}"/>`; }).join('')).join('');
    const rib = k => { const { cx, r, leg, b } = bp(k), w = 9 * k; return `<path d="M${n1(cx - r + w / 2)} ${n1(b)}V${n1(b - leg)}A${n1(r - w / 2)} ${n1(r - w / 2)} 0 0 1 ${n1(cx + r - w / 2)} ${n1(b - leg)}V${n1(b)}" stroke="#4f6f86" stroke-width="${n1(w)}" fill="none"/><path d="M${n1(cx - r + w * 0.3)} ${n1(b)}V${n1(b - leg)}A${n1(r - w * 0.3)} ${n1(r - w * 0.3)} 0 0 1 ${n1(cx + r - w * 0.3)} ${n1(b - leg)}V${n1(b)}" stroke="#8fb0c4" stroke-width="${n1(w * 0.35)}" fill="none"/>`; };
    add('tn-yaita', '320 260', 'むかしのやいたこうほう。はがねやきのアーチをたて、すきまにいたをはさんで、おちてくるいわのおもさをうけとめた', `
    ${bg(260, '#a88863')}<path d="M0 60Q90 24 170 44T320 34V92Q240 108 170 98T0 116Z" fill="#b99a76"/>${rock([[34, 60, 9], [28, 196, 8], [56, 120, 7], [292, 40, 8], [40, 24, 7], [296, 182, 8]], '#7d6040', 0.7)}
    <path d="M92 84Q104 24 160 18T228 84Q200 44 160 46T92 84Z" fill="#6b5036" opacity=".75"/>
    <path d="${hs(160, 208, 87, 74)}" fill="#4a3a2c"/>${brd}<path d="${hs(160, 191, 43, 38)}" fill="#3f474c"/><path d="M76 208L117 191H203L244 208Z" fill="#7d6345"/>${rib(0.51)}${rib(0.64)}${rib(0.8)}${rib(1)}
    <g transform="translate(0 15)"><g fill="#b08d60"><path d="M120 34l5 -11l14 -3l8 9l-6 9l-15 3z"/><path d="M152 27l7 -12l14 1l6 11l-10 7h-13z"/><path d="M186 33l8 -8l12 4l3 10l-11 4z"/></g><g fill="#d0b083"><path d="M125 23l14 -3l8 9l-12 -2z"/><path d="M159 15l14 1l6 11l-12 -5z"/><path d="M194 25l12 4l3 10l-9 -7z"/></g></g>
    ${[[104, 66, 145], [216, 66, 215]].map(([x, y, r]) => arrow(x, y, r, 24, RED, 9)).join('')}${arrow(160, 28, 180, 18, RED, 9)}
    ${shadow(142, 207, 14, 3)}${helm(142, 207, 1.25, { top: '#6a98bd', bottom: '#5a5f70' })}
    ${tg(288, 92, 'いた', 216, 88, 14)}${tg(286, 146, 'アーチ', 240, 160, 14)}${tg(38, 72, 'いわ', 126, 42, 14)}
    ${band(260, 216, 'おちて くる いわを うけとめる', '#6b4a33', 17)}`);
  }

  // ナトム：いわに さした ぼう
  const bolts = (cx, cy, r0, r1, as) => as.map(a => at(cx, cy, a, 1, `<path d="M0 ${-r0}V${-r1}" stroke="#66757c" stroke-width="5.500" stroke-linecap="round"/><path d="M-1 ${-r0}V${-r1}" stroke="#dfe6e8" stroke-width="2" stroke-linecap="round"/><path d="M-6 ${-r0 - 1}H6" stroke="#66757c" stroke-width="4" stroke-linecap="round"/>`)).join('');
  add('tn-natm-idea', '320 262', 'ナトムでは、ほったらすぐにいわにコンクリートをふきつけ、てつのぼうロックボルトをなんぼんもうちこむ', `
    ${bg(262, '#a88863')}<path d="M0 60Q90 24 170 44T320 34V92Q240 108 170 98T0 116Z" fill="#b99a76"/><path d="M0 170Q80 150 160 160T320 146V190Q240 200 160 196T0 206Z" fill="#997a56"/>${rock([[34, 50, 9], [28, 196, 8], [52, 100, 7], [292, 96, 8], [106, 20, 6], [296, 186, 8], [214, 20, 6]], '#7d6040', 0.7)}
    <path d="M78 214V130Q80 62 128 50Q160 40 196 52Q242 70 242 130V214Z" fill="#7d6040"/><path d="M82 214V130Q82 66 130 54Q160 46 194 56Q238 72 238 130V214Z" fill="#c9cfcf"/><path d="M194 56Q238 72 238 130V214H226V130Q226 80 188 68Z" fill="#aab4b7"/>
    <path d="M94 214V130Q96 76 134 66Q160 60 188 68Q226 80 226 130V214Z" fill="#4a555b"/><path d="M112 214V136Q112 94 160 84Q208 94 208 136V214Z" fill="#5f6b72"/><path d="M100 206H220V216H94Z" fill="#7d6345"/>
    ${bolts(160, 130, 64, 112, [-90, -60, -30, 0, 30, 60, 90])}
    <path d="M186 140L176 74Q200 68 219 104Z" fill="#dfe3e2" opacity=".75"/>${[[186, 84, 4], [196, 82, 5], [205, 92, 5], [212, 102, 4], [194, 98, 3], [200, 110, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eef0ee"/>`).join('')}
    ${shadow(158, 210, 22, 4)}${helm(156, 210, 1.65, { top: '#e09d62', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L2 -13M6 -21.500L13 -31" stroke="#e09d62" stroke-width="3.600" stroke-linecap="round"/>' })}<path d="M116 210Q124 176 156 186L188 134" stroke="#36424a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 147L188 134" stroke="#8d979b" stroke-width="8" stroke-linecap="round"/><circle cx="178" cy="156" r="3.200" fill="#f3cfae"/><circle cx="160" cy="184" r="3.200" fill="#f3cfae"/>
    ${tg(268, 32, 'ロックボルト', 213, 38, 12.5)}${tg(50, 166, 'コンクリート', 88, 184, 11.8)}
    ${band(262, 218, 'ふきつけ ＋ ロックボルト', '#36506b', 17)}`);

  {
    const cx = 160, cy = 130, blk = [...Array(9)].map((_, i) => { const p = (a, r) => { const t = Math.PI * (1 - a / 9); return `${n1(cx + r * Math.cos(t))} ${n1(cy - r * Math.sin(t))}`; }; return `<path d="M${p(i + 0.05, 68)}L${p(i + 0.05, 112)}A112 112 0 0 1 ${p(i + 0.95, 112)}L${p(i + 0.95, 68)}A68 68 0 0 0 ${p(i + 0.05, 68)}Z" fill="${i % 2 ? '#e2ad72' : '#d99f61'}"/>`; }).join('');
    const ch = (x, y, r) => at(x, y, r, 1, '<path d="M-13 -5H1V-10.500L15 0L1 10.500V5H-13Z" fill="#b5542a"/>'), fl = f => [40, 72].map(a => { const t = a * Math.PI / 180; return ch(n1(cx + f * 90 * Math.sin(t)), n1(cy - 90 * Math.cos(t)), f > 0 ? a : 180 - a); }).join('') + ch(cx + f * 90, 176, 90);
    add('tn-rock-ring', '320 258', 'まわりのいわがひとかたまりになって、まるいアーチになってあなをささえる', `
    ${bg(258, '#a88863')}<path d="M0 50Q90 14 170 24T320 24V72Q240 88 170 78T0 96Z" fill="#b99a76"/>${rock([[26, 60, 9], [24, 150, 8], [294, 52, 8], [298, 150, 8], [60, 20, 7], [270, 22, 7]], '#7d6040', 0.7)}
    ${blk}<path d="M48 134H92V214H48ZM228 134H272V214H228Z" fill="#d99f61"/><path d="M48 172H92M228 172H272" stroke="#c08a50" stroke-width="2"/>${rock([[70, 118, 6], [252, 118, 6], [116, 56, 6], [204, 56, 6], [62, 200, 6], [260, 200, 6]], '#c08a50', 1)}
    ${bolts(cx, cy, 66, 104, [-90, -54, -20, 20, 54, 90])}
    <path d="${hs(cx, 214, 67, 84)}" fill="#c9cfcf"/><path d="${hs(cx, 214, 58, 84)}" fill="#4a555b"/><path d="${hs(cx, 214, 44, 78)}" fill="#5f6b72"/><path d="${hs(cx, 214, 28, 70)}" fill="#75828a"/>${box(102, 208, 116, 7, '#6b5442')}
    ${fl(-1)}${fl(1)}
    ${shadow(142, 209, 14, 3)}${helm(142, 209, 1.2, { top: '#6a98bd', bottom: '#5a5f70' })}${shadow(178, 209, 14, 3)}${helm(178, 209, 1.2, { top: '#e09d62', bottom: '#4f6f8c' })}
    ${tg(160, 21, 'いわが アーチに なる', null, null, 14)}
    ${band(258, 214, 'いわ そのものが ささえる', '#8a4a26', 17)}`);
  }

  add('tn-two-methods', '320 268', 'やまのしたはさんがくこうほう。まちやかわのしたのやわらかいつちはシールドこうほう', `
    ${bg(268, '#cfe5ea')}<path d="M0 120Q30 70 60 46Q84 26 108 52Q136 84 160 100V214H0Z" fill="#7dac73"/><path d="M0 134Q30 84 62 60Q84 42 106 66Q132 98 160 114V214H0Z" fill="#a08a72"/><path d="M0 160Q60 116 160 146V166Q70 140 0 184Z" fill="#b39c82"/>${rock([[84, 78, 8], [50, 104, 7], [118, 104, 8], [22, 134, 7], [138, 136, 7], [20, 200, 7]], '#7f6c58', 0.9)}${tree(34, 78, 0.6)}${tree(122, 70, 0.6)}
    <path d="M30 206H0V212H160V206Z" fill="#6b5442"/><path d="${hs(80, 208, 42, 42)}" fill="#dfe3e2"/>${deep(80, 208, 36, 42)}${bolts(80, 166, 41, 58, [-90, -45, 0, 45, 90])}
    <path d="M64 200V184Q64 180 68 180H92Q96 180 96 184V200Z" fill="#e5b844"/><path d="M64 194H96V200H64Z" fill="#c4972c"/>${box(70, 183, 20, 8, '#cfe3ea')}<path d="M62 199h9v8h-9zM89 199h9v8h-9z" fill="${INK}"/><path d="M74 180L70 160M86 180L91 158" stroke="#c4972c" stroke-width="4" stroke-linecap="round"/><path d="M70 160L68 142M91 158L94 141" stroke="#66757c" stroke-width="3" stroke-linecap="round"/>
    ${box(160, 0, 160, 268, '#d3e6ea')}${box(168, 44, 24, 48, '#b7c4cc')}${box(196, 24, 26, 68, '#9fb0ba')}${box(226, 54, 20, 38, '#c3cfd4')}<path d="M173 50h5v6h-5zM182 50h5v6h-5zM173 62h5v6h-5zM182 62h5v6h-5zM201 32h6v6h-6zM211 32h6v6h-6zM201 46h6v6h-6zM211 46h6v6h-6zM201 60h6v6h-6zM211 60h6v6h-6zM231 62h10v6h-10zM231 74h10v6h-10z" fill="#e6f0f2"/>
    ${box(160, 90, 160, 124, '#c9a878')}<path d="M160 130Q240 120 320 136V158Q240 144 160 154Z" fill="#d6b98c"/>${box(160, 88, 90, 6, '#8d979b')}<path d="M250 88H320V122H270Q262 100 250 94Z" fill="#7fb4d6"/><path d="M262 98h18M286 98h22M274 110h20" stroke="#d3e8f1" stroke-width="2.500" stroke-linecap="round"/>${dots(164, 100, 80, 40, 14, 5, '#b08f60', 3.5)}${dots(164, 200, 150, 14, 14, 9, '#b08f60', 3.5)}
    ${box(160, 146, 86, 50, '#d5dadb')}${box(160, 154, 86, 34, '#57636b')}<path d="M176 146V154M192 146V154M208 146V154M224 146V154M240 146V154M176 188V196M192 188V196M208 188V196M224 188V196M240 188V196" stroke="#98a4a9" stroke-width="2"/>${box(160, 184, 86, 4, '#8d979b')}
    ${box(238, 142, 50, 58, '#4f8fbf')}${box(238, 142, 50, 10, '#7fb0d2')}${box(238, 188, 50, 12, '#38719c')}<path d="M288 141H296Q300 171 296 201H288Z" fill="#e0b040"/><path d="M297 146l6 4l-5 4zM299 162l6 4l-6 4zM299 178l6 4l-6 4zM297 191l6 4l-6 3z" fill="#8a6420"/>${helm(202, 184, 0.7, { top: '#e09d62' })}
    <path d="M158 0h4v214h-4z" fill="${WHITE}"/>${tg(80, 22, 'やま：かたい いわ', null, null, 12.5)}${tg(240, 14, 'まち：やわらかい つち', null, null, 12)}${tg(292, 72, 'かわ', 292, 92, 12)}
    ${cap2(268, 214, 'さんがく こうほう', 'シールド こうほう', '#4a6e4c', '#38617f', 15.5)}`);

  const metro = (x, y, s) => at(x, y, 0, s, `<path d="M-24 -56Q-24 -64 -16 -64H16Q24 -64 24 -56V-6H-24Z" fill="#e6eaea"/><path d="M12 -64H16Q24 -64 24 -56V-6H14Z" fill="#c9d1d2"/><path d="M-24 -28H24V-20H-24Z" fill="#e0703e"/><path d="M-19 -56H-5V-34H-19ZM5 -56H19V-34H5ZM-3 -56H3V-30H-3Z" fill="#8fb9c9"/><circle cx="-16" cy="-14" r="3" fill="#fbeeb4"/><circle cx="16" cy="-14" r="3" fill="#fbeeb4"/><path d="M-20 -6H20V-1H-20Z" fill="${INK}"/>`);
  add('tn-shape-horseshoe-circle', '320 240', 'やまのトンネルはうえがまるいばていけい。シールドのトンネルはまんまる', `
    ${bg(240, '#cfe5ea')}<path d="M0 74Q36 26 84 18Q130 24 160 58V200H0Z" fill="#7dac73"/><path d="M0 90Q36 42 84 34Q130 40 160 72V200H0Z" fill="#b99a76"/><path d="M0 130Q50 90 160 110V136Q60 120 0 158Z" fill="#c7ab88"/>${rock([[18, 116, 7], [22, 174, 6], [140, 96, 6], [146, 164, 6], [78, 44, 6]])}${tree(28, 52, 0.6)}${tree(136, 44, 0.6)}
    ${box(0, 180, 160, 20, '#8f7252')}<path d="${hs(80, 184, 59, 62)}" fill="#dfe3e2"/><path d="M80 63A59 59 0 0 1 139 122V184H130V122A50 50 0 0 0 80 72Z" fill="#b9c1c3"/>${deep(80, 184, 50, 62)}<path d="M30 184L62 162H98L130 184V200H30Z" fill="#59646b"/><path d="M80 165v5M80 176v8M80 190v9" stroke="${WHITE}" stroke-width="2.500"/>${carF(104, 192, 0.8, '#c9634e', '#a84c39')}
    ${box(160, 0, 160, 200, '#c9a878')}<path d="M160 50Q240 34 320 56V96Q240 78 160 92Z" fill="#d6b98c"/>${box(160, 0, 160, 16, '#8d979b')}${box(160, 14, 160, 4, '#b7ab94')}${dots(162, 22, 156, 22, 16, 5, '#b08f60', 3.5)}${dots(162, 180, 30, 18, 6, 9, '#b08f60', 3.5)}${dots(290, 176, 28, 22, 6, 13, '#b08f60', 3.5)}
    <circle cx="240" cy="122" r="67" fill="#dfe3e2"/><path d="M240 55A67 67 0 0 1 240 189Z" fill="#c3cbcd"/><circle cx="240" cy="122" r="58" fill="#4a555b"/><circle cx="240" cy="118" r="43" fill="#5f6b72"/><path d="${[0, 60, 120, 180, 240, 300].map(a => { const t = (a + 20) * Math.PI / 180; return `M${n1(240 + 58 * Math.cos(t))} ${n1(122 + 58 * Math.sin(t))}L${n1(240 + 67 * Math.cos(t))} ${n1(122 + 67 * Math.sin(t))}`; }).join('')}" stroke="#8d979b" stroke-width="2"/><path d="M193 156H287A58 58 0 0 1 193 156Z" fill="#a3adb0"/>${box(193, 154, 94, 4, '#c9cfcf')}${box(222, 151, 4, 4, '#6b5a4c')}${box(254, 151, 4, 4, '#6b5a4c')}${metro(240, 152, 1.05)}
    <path d="M158 0h4v200h-4z" fill="${WHITE}"/>
    ${cap2(240, 200, 'ばていけい（やま）', 'まんまる（シールド）', '#4a6e4c', '#38617f', 14.5)}`);

  {
    // 1メートル＝15.5。なかの はば 163 ＝ やく 10.5メートル
    const g = 198;
    add('tn-size', '320 268', '2しゃせんのトンネルは、なかのはばがやく8.5から12.5メートル。くるまのうえには4.5メートルのくうかんをあける', `
    ${bg(268, '#b99a76')}<path d="M0 60Q90 20 170 40T320 30V84Q240 100 170 88T0 110Z" fill="#c7ab88"/>${rock([[24, 60, 8], [26, 150, 8], [296, 46, 8], [298, 170, 7], [56, 24, 6], [262, 22, 7]])}${box(0, g, 320, 70, '#8f7252')}
    <path d="${hs(150, g, 91.5, 88)}" fill="#dfe3e2"/><path d="M150 18.500A91.500 91.500 0 0 1 241.500 110V${g}H231.500V110A81.500 81.500 0 0 0 150 28.500Z" fill="#c3cbcd"/>${deep(150, g, 81.5, 88)}
    <path d="M68.500 ${g}L128 166H172L231.500 ${g}V206H68.500Z" fill="#59646b"/><path d="M150 169v5M150 180v7M150 192v14" stroke="${WHITE}" stroke-width="3"/><path d="M84 ${g}L132 167M216 ${g}L168 167" stroke="${WHITE}" stroke-width="1.800"/>${box(68.5, 190, 13, 9, '#a3adb0')}${box(218.5, 190, 13, 9, '#a3adb0')}
    ${[[104, 70, 40], [196, 70, -40]].map(([x, y, r]) => at(x, y, r - 90 + (r > 0 ? 0 : 180), 1, '<path d="M-9 0H9" stroke="#fbeeb4" stroke-width="5" stroke-linecap="round"/>')).join('')}
    <path d="M86 ${g - 69.8}H214V${g}H86Z" fill="#f2c230" opacity=".16"/><path d="M86 ${g}V${g - 69.8}H214V${g}" fill="none" stroke="#f2c230" stroke-width="2.500" stroke-dasharray="6 5"/>
    <path d="M100 ${g - 8}h7v8h-7zM126 ${g - 8}h7v8h-7z" fill="${INK}"/><rect x="98" y="${g - 52}" width="37" height="44" rx="2" fill="#6a98bd"/><path d="M126 ${g - 52}h7q2 0 2 2v42h-9z" fill="#4f7fa8"/><path d="M116.500 ${g - 48}v36" stroke="#4f7fa8" stroke-width="1.500"/>${box(98, g - 12, 37, 5, '#4a555b')}${box(100, g - 11, 5, 3, '#d0533f')}${box(128, g - 11, 5, 3, '#d0533f')}
    ${carF(184, g, 0.68, '#e5b844', '#c4972c')}
    ${brk(`M252 ${g - 69.8}V${g}M246 ${g - 69.8}H258M246 ${g}H258`, WHITE, 2.6)}<path d="M214 ${g - 69.8}H246" stroke="${WHITE}" stroke-width="1.300" stroke-dasharray="3 3"/>${B(289, 160, '4.5', WHITE, 15)}${B(289, 177, 'メートル', WHITE, 12.5)}
    ${box(0, 212, 320, 56, '#36506b')}${brk('M69 224H231M69 218V230M231 218V230', '#f2c230', 3)}${B(160, 254, 'はば やく 8.5〜12.5メートル', WHITE, 16)}`);
  }

  {
    // 1メートル＝8.4。はば 10.75 → 90、だんめん 70.7 になる たかさ
    add('tn-size-example', '320 256', 'しずおかけんのトンネルのれい。はば10.75メートル、だんめん70.7へいほうメートルのあなが、1177メートルつづく', `
    <clipPath id="tn-size-example-c"><path d="M20 196Q30 90 96 52Q150 24 200 50Q240 70 262 58Q296 60 320 84V210H20Z"/></clipPath>
    ${bg(256, '#cfe5ea')}${cloud(48, 28, 0.8)}<path d="M20 196Q30 90 96 52Q150 24 200 50Q240 70 262 58Q296 60 320 84V210H20Z" fill="#8fbf8a"/><g clip-path="url(#tn-size-example-c)"><path d="M112 210V122Q124 84 190 88T320 86V210Z" fill="#b99a76"/><path d="M112 122Q124 84 190 88T320 86V112Q220 134 112 122Z" fill="#c7ab88"/>${rock([[150, 100, 6], [308, 118, 7], [300, 190, 6]])}</g>${tree(112, 50, 0.7)}${tree(158, 40, 0.8)}${tree(206, 54, 0.7)}${tree(276, 60, 0.7)}
    <path d="M78 118Q180 118 290 137V176H78Z" fill="#6d7a82"/><path d="M78 118Q180 118 290 137V145Q190 129 78 130Z" fill="#aab4b7"/><path d="${[130, 158, 186, 214, 242, 268].map((x, i) => `M${x} ${n1(120 + i * 2.6)}Q${x + 6} 150 ${x} ${n1(183 - i * 1.4)}`).join('')}" stroke="#57636b" stroke-width="2" fill="none"/><path d="M78 188L290 172V178L78 200Z" fill="#59646b"/>
    <path d="${hs(292, 176, 16, 18)}" fill="#d9d5c9"/><path d="${hs(292, 176, 12.5, 18)}" fill="#dcebee"/><path d="M280 168Q292 160 304 168V176H280Z" fill="#8fbf8a"/>
    ${box(0, 196, 320, 60, '#8f7252')}<path d="${hs(78, 196, 53, 20)}" fill="#dfe3e2"/><path d="M78 123A53 53 0 0 1 131 176V196H123V176A45 45 0 0 0 78 131Z" fill="#b9c1c3"/><path d="${hs(78, 196, 45, 20)}" fill="#e9b85e"/><path d="M36 162L66 132M33 180L82 131M40 190L98 134M52 194L110 146M68 194L118 158M84 194L122 172M102 194L123 182" stroke="#d99f3e" stroke-width="2.500"/>
    ${going(142, 160, 266, 160, '#f2c230', 8)}${tg(226, 106, 'ながさ 1177メートル', 206, 160, 13.5)}
    ${brk('M33 205H123M33 200V210M123 200V210', WHITE, 2.6)}${B(78, 226, 'はば 10.75メートル', WHITE, 13)}${tg(102, 78, 'だんめん 70.7へいほうメートル', 78, 156, 12)}
    ${box(0, 232, 320, 24, '#36506b')}${B(160, 249, 'しずおかけんの トンネルの れい', WHITE, 14)}`);
  }

  add('tn-look-shape', '320 258', 'のりもののまどからトンネルのいりぐちのかたちをみる。やまはばていけい、ちかてつはまんまる', `
    <clipPath id="tn-look-shape-a"><rect x="14" y="14" width="140" height="138" rx="14"/></clipPath><clipPath id="tn-look-shape-b"><rect x="166" y="14" width="140" height="138" rx="14"/></clipPath>
    ${bg(258, '#e6d9bd')}${box(0, 160, 320, 12, '#c3b594')}${box(0, 160, 320, 4, '#f3e6d6')}<rect x="6" y="6" width="156" height="154" rx="20" fill="#a3b0b6"/><rect x="158" y="6" width="156" height="154" rx="20" fill="#a3b0b6"/>
    <g clip-path="url(#tn-look-shape-a)">${box(14, 14, 140, 138, '#cfe5ea')}<path d="M14 100Q46 46 88 36Q130 42 160 90V160H14Z" fill="#7dac73"/><path d="M88 36Q130 42 160 90V160H120Q130 80 88 36Z" fill="#669660"/>${tree(40, 78, 0.6)}${tree(134, 72, 0.6)}<path d="${hs(86, 132, 37, 34)}" fill="#dfe3e2"/>${deep(86, 132, 31, 34)}${box(14, 130, 140, 24, '#8f7252')}<path d="M55 132H117L132 154H40Z" fill="#59646b"/><path d="M86 134v5M86 144v8" stroke="${WHITE}" stroke-width="2.500"/></g>
    <g clip-path="url(#tn-look-shape-b)">${box(166, 14, 140, 138, '#7a858b')}<path d="M166 14H306V26H166Z" fill="#5d686e"/>${box(180, 18, 34, 4, '#fff6cf')}${box(258, 18, 34, 4, '#fff6cf')}<path d="M166 60H306M166 96H306" stroke="#6b767c" stroke-width="2"/><circle cx="236" cy="86" r="49" fill="#dfe3e2"/><path d="M236 37A49 49 0 0 1 236 135Z" fill="#c3cbcd"/><circle cx="236" cy="86" r="42" fill="#333b40"/><circle cx="236" cy="84" r="29" fill="#454f55"/><circle cx="236" cy="83" r="17" fill="#57636b"/><path d="M196 100H276L290 154H182Z" fill="#8d979b"/><path d="M224 100L212 154M248 100L260 154" stroke="#4a4038" stroke-width="3.500"/><path d="M219 112H253M216 126H256M212 142H260" stroke="#6b5a4c" stroke-width="3"/>${box(166, 126, 24, 28, '#c9c4b4')}${box(186, 126, 4, 28, '#eebb3c')}</g>
    ${at(100, 220, 0, 1, back(0, 0, 1.5, { top: '#e0b040' }))}${at(220, 220, 0, 1, back(0, 0, 1.5, { top: '#5f97c4', hair: '#3a3833' }))}<path d="M66 198Q66 188 76 188H124Q134 188 134 198V226H66ZM186 198Q186 188 196 188H244Q254 188 254 198V226H186Z" fill="#5f7f9c"/><path d="M66 198Q66 188 76 188H124Q134 188 134 198V200H66ZM186 198Q186 188 196 188H244Q254 188 254 198V200H186Z" fill="#7f9db6"/>
    ${tg(84, 28, 'やま：ばていけい', null, null, 12.5)}${tg(236, 28, 'ちかてつ：まる', null, null, 12.5)}
    ${band(258, 220, 'まどから かたちを みる', '#36506b', 17)}`);
})();
