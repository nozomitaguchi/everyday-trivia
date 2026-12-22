// 場面の図：まちのなか その23（「みち」の ことば・まんなかの せん・どうろの かんばん）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, next, arrow, bg, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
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
  const BLU = '#3f78a6', WAT = '#6fb0d2', SOIL = '#a77c57', DSOIL = '#7f5a3e';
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
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  // 遠近の みち：(vx, vy) が きえる点、yb の たかさでの x で かく
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const pine = (x, y, s) => at(x, y, 0, s, '<path d="M-3 0Q0 -20 -5 -34L0 -36Q6 -20 4 0Z" fill="#8a5f42"/><path d="M-22 -28Q-24 -36 -14 -37Q-8 -44 2 -40Q12 -42 15 -34Q22 -30 16 -26Q-4 -22 -22 -28Z" fill="#4a8367"/><path d="M-15 -42Q-16 -50 -6 -51Q0 -58 8 -52Q18 -50 14 -43Q0 -38 -15 -42Z" fill="#5f9f7f"/><path d="M-13 -34Q-8 -40 0 -37M-7 -48Q-2 -53 4 -50" stroke="#8cc0a4" stroke-width="2.500" fill="none" stroke-linecap="round"/>');
  // ひとの うえに ぼうし・うわぎを たす（よこむき。(x, y) は 足もと）
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  // しゃりん（木の わ）
  const spw = (x, y, r, c = '#6b4c36', d = '#a9834f') => `<path d="${[0, 1, 2, 3].map(i => { const a = i * 0.785, p = n1(Math.cos(a) * r), q = n1(Math.sin(a) * r); return `M${n1(x - p)} ${n1(y - q)}L${n1(x + p)} ${n1(y + q)}`; }).join('')}" stroke="${d}" stroke-width="${n1(r * 0.13)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.92)}" fill="none" stroke="${c}" stroke-width="${n1(r * 0.19)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.2)}" fill="${c}"/>`;
  const horse = (x, y, s, c = '#a9744a', d = '#7f5232', flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-20 -30L-16 -16L-19 -2M16 -30L20 -17L17 -2" stroke="${d}" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M-27 -42Q-38 -36 -34 -18" stroke="${d}" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M-24 -32L-26 -17L-23 -2M21 -32L27 -20L23 -8" stroke="${c}" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-28 -42Q-31 -27 -20 -25Q0 -21 18 -25Q28 -27 28 -39L35 -53L45 -48Q50 -48 50 -53L41 -65L37 -71L34 -65Q24 -59 18 -47Q0 -44 -14 -48Q-25 -50 -28 -42Z" fill="${c}"/><path d="M-28 -36Q-28 -26 -20 -25Q0 -21 18 -25Q26 -27 28 -36Q0 -28 -28 -36Z" fill="${d}" opacity=".6"/><path d="M36 -69Q24 -63 17 -47L22 -48Q27 -58 36 -64Z" fill="#4a3527"/><circle cx="40" cy="-59" r="1.400" fill="${INK}"/><path d="M-26 -2h5M20 -7h5M-21 -1.500h5M15 -1.500h5" stroke="#3a3027" stroke-width="3"/></g>`;
  // すきまなく ならぶ 多角形の いし。pr(u, t) で 絵の 場所に うつす
  const paving = (N, M, pr, cols, seed, k = 0.92, j = 0.26) => { const J = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5; return (q - Math.floor(q) - 0.5) * j; }, d = cols.map(() => ''); for (let r = 0; r < M; r++) for (let c = 0; c <= N; c++) { const cx = c + (r % 2 ? 0 : 0.5); if (cx > N) continue; const V = [[cx, r - 0.17], [cx + 0.5, r + 0.17], [cx + 0.5, r + 0.83], [cx, r + 1.17], [cx - 0.5, r + 0.83], [cx - 0.5, r + 0.17]].map(([a, b]) => { const u = Math.round(a * 2), w = Math.round(b * 6); a += J(u, w); b += J(w + 50, u); a = cx + (a - cx) * k; b = r + 0.5 + (b - r - 0.5) * k; return pr(Math.max(0, Math.min(N, a)) / N, Math.max(0, Math.min(M, b)) / M).map(n1).join(' '); }); d[(c * 2 + r * 3 + (r * c) % 3) % cols.length] += 'M' + V.join('L') + 'Z'; } return d.map((p, i) => `<path d="${p}" fill="${cols[i]}"/>`).join(''); };
  // ねんごうの ふだ
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const spray = (l, w = 4, c = '#eaf5fa') => `<path d="${l.map(([x, y, a, b]) => `M${x} ${y}q${n1(a * 0.35)} ${n1(-b * 0.75)} ${a} ${-b}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  // ---- この ファイルの 部品 ----
  const ROAD = '#6f7b82', YEL = '#eebf3f';
  // 上から みた くるま（上むき。ながさ 44）
  const carT = (x, y, s, c, d, r = 0) => at(x, y, r, s, `<rect x="-10" y="-20" width="24" height="44" rx="7" fill="${INK}" opacity=".18"/><path d="M-13 -9h26v3h-26z" fill="${d}"/><rect x="-11" y="-22" width="22" height="44" rx="6.500" fill="${c}"/><path d="M5 -22Q11 -22 11 -15.500V15.500Q11 22 5 22Z" fill="${d}"/><path d="M-8.500 -10Q0 -14 8.500 -10L7 -3H-7Z" fill="#dcebee"/><path d="M-7 12H7L8.500 17Q0 19 -8.500 17Z" fill="#bcd3da"/><path d="M-9 -21h5v2.500h-5zM4 -21h5v2.500h-5z" fill="#fbeeb4"/>`);
  // 遠近の はせん（よこ x、はば w。D が 1くみの ながさ）
  const pd = (P, vy, yb, x, w, y0, D, c = WHITE, o = 0, y1 = 999) => { let d = ''; const H = yb - vy, Y = z => vy + H / (1 + z); for (let i = 0; i < 40; i++) { const a = Math.min(Y(o + i * D), y1), b = Math.max(Y(o + i * D + D / 2), y0); if (a <= y0) break; if (b >= a) continue; d += `M${P.p(x - w, a)} ${n1(a)}L${P.p(x + w, a)} ${n1(a)}L${P.p(x + w, b)} ${n1(b)}L${P.p(x - w, b)} ${n1(b)}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  // うしろむきの トラック
  const truckB = (x, y, s) => at(x, y, 0, s, `<ellipse cy="0" rx="25" ry="3" fill="${INK}" opacity=".2"/><path d="M-19 -6h9v6h-9zM10 -6h9v6h-9z" fill="${INK}"/><path d="M-23 -50H23V-6H-23Z" fill="#d9a441"/><path d="M-23 -50H23V-46H-23Z" fill="#edc577"/><path d="M-1 -46h2v36h-2z" fill="#a8782a"/><path d="M-23 -10H23V-6H-23Z" fill="#8a6322"/><path d="M-21 -14h6v3.500h-6zM15 -14h6v3.500h-6z" fill="#8f3b30"/>`);
  const house = (x, y, w, h, wall, roof, dk) => box(x, y - h, w, h, wall) + box(n1(x + w * 0.75), y - h, n1(w * 0.25), h, dk) + `<path d="M${x - 5} ${y - h}L${x + 6} ${n1(y - h - w * 0.4)}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="${roof}"/>` + box(n1(x + w * 0.14), n1(y - h * 0.68), n1(w * 0.26), n1(h * 0.34), '#cfe3ea') + box(n1(x + w * 0.52), n1(y - h * 0.55), n1(w * 0.2), n1(h * 0.55), '#8a5f42');
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const vbar = h => `<path d="M158.500 0h3v${h}h-3z" fill="${WHITE}"/>`;
  const nx = y => `<circle cx="160" cy="${y}" r="11" fill="${WHITE}"/>${next(157, y, '#d9753f')}`;
  const WALK = { legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]] };

  // ========== 「みち」の ことば ==========
  add('rd-w-chimata', '320 240', '「ちまた」は「みち（ち）の また」。みちの わかれる ところ。まちの にぎやかな ところの いみにも なった', `
    ${bg(240, '#d5e8ea')}${cloud(150, 26, 0.9)}<path d="M0 92L34 56Q44 48 56 58L84 84L104 70Q112 66 122 76L150 98V120H0Z" fill="#94b59d"/><path d="M44 53Q50 52 56 58L84 84L104 70Q112 66 122 76L150 98H66Q64 70 44 53Z" fill="#7da388"/><path d="M0 94Q160 80 320 94V240H0Z" fill="#a3c295"/><path d="M0 130Q160 112 320 130V206H0Z" fill="#8fb583"/>
    <path d="M104 206C112 176 118 162 96 142C76 126 50 122 44 96H62C70 116 108 120 136 136Q146 142 158 136C190 122 226 116 236 96H262C252 124 214 132 196 146C178 162 188 180 200 206Z" fill="#e0c896"/><path d="M200 206C188 180 178 162 196 146C214 132 252 124 262 96H254C246 118 200 126 180 144C166 160 176 182 184 206Z" fill="#c9ad78"/>
    <circle cx="147" cy="138" r="21" fill="#f2cf6b" opacity=".55"/><circle cx="147" cy="138" r="21" fill="none" stroke="#d9753f" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${[[200, 40, 30, '#fbf1d9', '#b5503e', '#e2cfa8'], [234, 46, 32, '#f0d9b5', '#4f7fa8', '#d8bd8d'], [272, 42, 34, '#fbf1d9', '#5f8f72', '#e2cfa8']].map(([x, w, h, a, b, c]) => house(x, 96, w, h, a, b, c)).join('')}<path d="M196 60Q220 70 238 58T278 56T318 54" stroke="#8a5f42" stroke-width="1.300" fill="none"/>${[[208, 66], [226, 67], [250, 60], [268, 62], [292, 62], [310, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.500" ry="5.500" fill="#d9594a"/><path d="M${x - 2.5} ${y - 5}h5M${x - 2.5} ${y + 5}h5" stroke="#5a3a2c" stroke-width="1.500"/>`).join('')}
    ${person(222, 106, 0.6, { top: '#c98a3e' })}${person(238, 108, 0.6, { top: '#4f7fa8', long: true })}${person(286, 110, 0.65, { top: '#5f9f7f' })}${person(302, 111, 0.6, { top: '#c9634e', long: true })}${tree(20, 122, 0.9)}${tree(104, 112, 0.7)}${tree(302, 160, 0.95)}
    ${shadow(134, 203, 11, 2)}${man(134, 203, 0.95, { top: '#5f97c4', armN: [[0, -13], [6, -11], [7, -18]], head: -8 })}
    ${tg(252, 184, 'ち ＝ みち', 188, 186, 13)}${tg(56, 172, 'みちの また', 128, 144, 13)}${tg(256, 28, 'にぎやかな まち', null, null, 13)}
    ${band(240, 206, '「ち」の「また」で ちまた', '#6b4a33', 16)}`);

  add('rd-w-shoku-nihongi', '320 246', '「道路」の いちばん ふるい れいは、712ねんの できごとを かいた しょくにほんぎ。くにへ かえる ひとが たべものが なく、どうろで うえた。ふるくは「とうろ」とも よんだ', `
    ${bg(246, '#f0d8b4')}${sun(262, 34, 13)}<path d="M0 104Q40 62 92 78T190 80T320 92V130H0Z" fill="#c4a98a"/><path d="M0 116Q90 98 170 108T320 104V210H0Z" fill="#b9b27e"/><path d="M0 130Q90 114 170 120T320 116V210H0Z" fill="#a8a36e"/>
    <path d="M300 104Q250 112 276 124T220 148Q120 150 0 160V206H320V164Q262 160 300 136T318 104Z" fill="#dcc08c"/><path d="M0 200Q160 190 320 200V210H0Z" fill="#c4a472"/><path d="M8 178h22M210 168h18M286 184h20M120 200h24" stroke="#c4a472" stroke-width="3" stroke-linecap="round"/>
    ${[[24, 128], [40, 134], [306, 150]].map(([x, y]) => `<path d="M${x} ${y}q-6 -8 -7 -16M${x} ${y}q0 -10 1 -19M${x} ${y}q5 -8 8 -14" stroke="#8a8a52" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}
    ${shadow(104, 192, 22, 3)}<path d="M78 172q2 -14 18 -12q14 0 18 10l4 22h-44z" fill="#9aa09a"/><path d="M106 162q6 2 8 8l4 22h-14z" fill="#7f8782"/>
    ${at(112, 168, 0, 1.25, kid(0, 0, 1, { hair: '#3f342c', top: '#efe2c4', bottom: '#d9c69c', head: 22, rot: 6, armN: [[0, -12], [5, -4], [11, 1]], legN: [[0, 0], [10, 1], [14, 15]], legF: [[0, 0], [8, 2], [10, 15]] }).replace('M5.800 5Q7 5.800 8 4.600', 'M5.800 5.500Q7 4.500 8 5.300'))}<circle cx="109" cy="129" r="6" fill="#3f342c"/>
    ${shadow(196, 194, 17, 3)}${man(196, 194, 1.35, { hair: '#3f342c', top: '#d9c69c', bottom: '#efe2c4', rot: 10, head: 16, armN: [[0, -13], [6, -8], [11, -10]], ...WALK, extra: '<path d="M15 -34L14 0" stroke="#8a5f42" stroke-width="2.200"/>' }).replace('M5.800 5Q7 5.800 8 4.600', 'M5.800 5.500Q7 4.500 8 5.300')}<circle cx="201" cy="134" r="6" fill="#3f342c"/>
    <path d="M142 194Q140 184 150 184H164Q174 186 172 194Z" fill="#c9985c"/><path d="M160 184Q176 184 172 194H162Z" fill="#a9764a"/><ellipse cx="146" cy="189" rx="3.500" ry="5" fill="#5f452f"/>
    ${yr(100, 24, '712ねんの きろく', 15)}${tg(244, 84, 'くにへ かえる みち', 262, 131, 13)}${tg(147, 106, 'たべものが ない', 147, 188, 13)}
    ${box(0, 208, 320, 38, '#6b4a33')}${T(160, 233, '<tspan style="font-weight:700;font-size:19px">どうろ</tspan>（ふるくは「とうろ」とも）', 14, WHITE)}`);

  {
    const oldcar = (x, y, s) => at(x, y, 0, s, `${shadow(0, 0, 34, 3)}<path d="M-28 -34H8V-30H-28Z" fill="#3a3f45"/><path d="M-26 -30V-10M6 -30L10 -14" stroke="#3a3f45" stroke-width="2"/><path d="M-30 -20H4V-24H28L31 -8H-30Z" fill="#3f6f8f"/><path d="M-30 -12H31V-8H-30Z" fill="#2f556f"/><path d="M28 -24h3v16h-3z" fill="#d9b978"/><circle cx="33" cy="-19" r="3" fill="#fbeeb4"/>${spw(-18, -8, 8, '#2b2f32', '#d9b978')}${spw(22, -8, 8, '#2b2f32', '#d9b978')}`);
    add('rd-w-1919', '320 256', '1919ねんの どうろほうで、こくどう・ふけんどう・しちょうそんどうの くべつが きまった', `
    ${bg(256, '#d3e4e6')}${cloud(284, 40, 0.8)}<path d="M0 78Q60 40 120 66T240 60T320 74V110H0Z" fill="#a9c3a4"/><path d="M0 82Q160 66 320 82V256H0Z" fill="#a3c08d"/>
    ${[[170, 0.7], [194, 0.8], [292, 0.8]].map(([x, s]) => at(x, 88, 0, s, '<path d="M-13 0V-10H13V0Z" fill="#c9a566"/><path d="M-18 -8L-6 -22H6L18 -8Z" fill="#8f7040"/><path d="M-18 -8L-6 -22H0L-8 -8Z" fill="#b0905a"/><path d="M-4 0V-8H4V0Z" fill="#6b4a33"/>')).join('')}
    ${box(0, 92, 320, 12, '#dcc597')}${box(0, 101, 320, 3, '#bfa26c')}<path d="M0 104H320V136H0Z" fill="#94b37d"/>${[110, 118, 126].map(y => `<path d="M12 ${y}h110M206 ${y}h104" stroke="#b7cf98" stroke-width="3"/>`).join('')}
    ${box(0, 134, 320, 22, '#dfc794')}${box(0, 152, 320, 4, '#bfa26c')}${box(0, 156, 320, 30, '#86a970')}${tree(150, 178, 0.8)}${tree(298, 180, 0.8)}
    ${box(0, 180, 320, 40, '#e6cf9c')}${box(0, 214, 320, 6, '#c4a472')}<path d="M0 193H320M0 208H320" stroke="#cdb27c" stroke-width="2.500"/>
    ${man(214, 99, 0.62, { hat: 'straw', top: '#5f7f9f', bottom: '#5a4a3c', ...WALK })}${man(232, 99, 0.62, { top: '#c98a3e', bottom: '#5a4a3c', long: true, ...WALK })}
    ${horse(262, 151, 0.52)}<path d="M214 132H248V143H214Z" fill="#a9744a"/><path d="M214 132H248V135H214Z" fill="#c9985c"/><path d="M246 141L270 133" stroke="#6b4c36" stroke-width="2"/>${spw(230, 144, 8)}${man(204, 151, 0.7, { hat: 'cap', top: '#6f8f78', bottom: '#4a4038', ...WALK })}
    ${oldcar(270, 210, 1.15)}${oldcar(188, 206, 1).replace('#3f6f8f', '#b5503e').replace('#2f556f', '#8f3b30')}
    ${yr(160, 24, '1919ねん どうろほう', 16)}
    ${[[98, '3', 'しちょうそんどう', 13], [145, '2', 'ふけんどう', 14.5], [200, '1', 'こくどう', 17]].map(([y, n, s, z]) => { const w = n1(s.length * z + 40); return `<g class="lb"><rect x="12" y="${y - 13}" width="${w}" height="26" rx="13" fill="${WHITE}"/><circle cx="25" cy="${y}" r="10" fill="#4f7fa8"/>${B(25, y + 4.7, n, '#fff', 13)}${B(n1(w / 2 + 25), n1(y + z * 0.36), s, INK, z)}</g>`; }).join('')}
    ${band(256, 220, 'みちに じゅんばんが ついた', '#5f4a36', 16)}`);
  }

  add('rd-w-hoso', '320 236', '「ほそう」の いみには、ほこりと ぬかるみを ふせぐ ことが はいって いる', `
    ${bg(236, '#d8d9c6')}${box(160, 0, 160, 236, '#cfe5ec')}${cloud(250, 30, 1)}<path d="M0 104Q80 86 160 100V150H0Z" fill="#b3b58f"/><path d="M160 100Q240 84 320 98V150H160Z" fill="#a3c79a"/>${house(108, 118, 40, 32, '#e6d3a8', '#8f6a52', '#cdb78a')}${house(272, 118, 40, 32, '#fbf1d9', '#b5503e', '#e2cfa8')}${tree(180, 120, 0.9)}
    <path d="M0 118H160V198H0Z" fill="${SOIL}"/><path d="M0 118H160V123H0Z" fill="#c39a72"/>${dots(4, 128, 152, 66, 34, 9, '#8d6646', 4)}
    ${box(160, 118, 160, 80, '#525c61')}${box(160, 118, 160, 6, '#dfe0d6')}${box(160, 124, 160, 3, '#a9b0ae')}<path d="M168 182h26M212 182h26M256 182h26M300 182h20" stroke="${WHITE}" stroke-width="4"/>
    <path d="M4 158Q-2 142 12 138Q12 122 28 126Q36 114 48 124Q60 122 58 136Q66 146 56 156Z" fill="#dcc39a" opacity=".9"/><path d="M12 156Q8 146 20 144Q24 134 34 140Q46 138 44 150Q48 156 40 158Z" fill="#efdcb8"/>
    <path d="M56 160q30 -9 78 0q14 8 -10 12q-36 6 -66 0q-14 -6 -2 -12z" fill="#7a563c"/><path d="M66 162q26 -6 60 0q10 5 -8 8q-30 4 -52 0q-10 -4 0 -8z" fill="#9db4b8"/>${car(98, 166, 1.15, '#5f97c4', '#44769f')}<path d="M68 158q10 8 18 4t18 0t28 -4v6q-32 8 -64 2z" fill="#7a563c"/>${spray([[74, 166, -14, 14], [124, 166, 12, 12]], 4, '#7a563c')}<path d="M80 148h.1M92 151h.1M104 149h.1M118 151h.1" stroke="#7a563c" stroke-width="5" stroke-linecap="round"/>
    ${shadow(240, 166, 36, 3)}${car(240, 166, 1.15, '#5f97c4', '#44769f')}<path d="M190 146h14M184 154h16" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${tg(48, 100, 'ほこり', 34, 134, 13)}${tg(112, 186, 'ぬかるみ', 118, 168, 13)}${ok(240, 88, 14)}
    ${cap2(236, 198, 'ほそう まえ', 'ほそう', '#5f3b2c', '#3d5f4c', 16)}${vbar(236)}${nx(100)}`);

  add('rd-w-road', '320 250', 'えいごの ロードは、もとは「うまに のって でかけること・たび」。みちの いみに なったのは 1590ねんだい から。それまで みちは ウェイ と いった', `
    ${bg(250, '#dbe6dc')}${box(160, 0, 160, 250, '#cfe5ec')}${cloud(36, 84, 0.7)}${cloud(238, 80, 0.7)}
    <path d="M0 116Q50 84 100 104T160 98V140H0Z" fill="#a9c39a"/><path d="M0 134Q80 118 160 130V214H0Z" fill="#8fb07e"/><path d="M0 176Q80 166 160 176V194Q80 186 0 194Z" fill="#c4ab7a"/>
    ${tree(20, 142, 1.1)}${tree(142, 138, 0.9)}${shadow(76, 190, 32, 3)}
    ${at(84, 190, 0, 1.05, kid(-2, -46, 0.92, { hair: '#7a4a2c', top: '#5f6fa0', bottom: '#5a4a3c', armN: [[0, -13], [7, -9], [14, -8]], legF: [[0, 0], [5, 6], [4, 14]], legN: [[0, 0], [5, 6], [4, 14]] }))}${horse(82, 190, 1.02)}${at(80, 142, 0, 0.97, '<path d="M0 0L6 7L5 17" stroke="#5a4a3c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 19h5" stroke="#3a3833" stroke-width="4" stroke-linecap="round"/><path d="M-20 1q8 -4 12 0v12h-12z" fill="#b5764a"/>')}<path d="M93 131Q112 126 128 133" stroke="#4a3527" stroke-width="1.500" fill="none"/>
    <path d="M160 116Q240 96 320 110V214H160Z" fill="#a3c295"/><path d="M226 112H244Q262 150 306 214H176Q214 150 226 112Z" fill="#dcc08c"/><path d="M238 112H244Q262 150 306 214H284Q250 150 238 112Z" fill="#c9ad78"/>
    ${[[168, 128, 46, 34], [262, 126, 50, 36]].map(([x, y, w, h]) => box(x, y - h, w, h, '#fbf1d9') + `<path d="M${x} ${y - h}h${w}M${x} ${y - h / 2}h${w}M${x + 2} ${y}v${-h}M${x + w / 2} ${y}v${-h}M${x + w - 2} ${y}v${-h}M${x + 2} ${y - h / 2}L${x + w / 2} ${y - h}L${x + w - 2} ${y - h / 2}" stroke="#6b4a33" stroke-width="3" fill="none"/><path d="M${x - 5} ${y - h}L${x + 6} ${y - h - 20}H${x + w - 6}L${x + w + 5} ${y - h}Z" fill="#a98a52"/>` + box(x + w - 16, y - 15, 9, 15, '#6b4a33')).join('')}
    ${man(246, 142, 0.6, { flip: -1, top: '#8f4f5f', bottom: '#5a4a3c', long: true, ...WALK })}${man(222, 196, 1.1, { top: '#c98a3e', bottom: '#5a4a3c', hat: 'cap', ...WALK })}
    ${vbar(214)}${nx(150)}${yr(80, 20, 'むかし', 14)}${yr(240, 20, '1590ねんだい から', 14)}
    ${tg(80, 48, 'ロード ＝ うまで たび', null, null, 12.5)}${tg(240, 48, 'ロード ＝ みち', null, null, 13.5)}
    ${band(250, 210, 'それまで みちは「ウェイ」', '#5f4a36', 16)}`);

  {
    const pr = (u, t) => [-20 + u * 360, 142 + 62 * Math.pow(t, 1.15)];
    add('rd-w-street', '320 246', 'えいごの ストリートは、ラテンごの ヴィア・ストラータ（しきつめた みち）から', `
    ${bg(246, '#f0dfbd')}${box(170, 0, 150, 150, '#cfe5ec')}${cloud(206, 52, 0.7)}
    <path d="M0 74H150V142H0Z" fill="#dcc49a"/><path d="M0 70H156V78H0Z" fill="#efe0bd"/><path d="M0 84H150V88H0Z" fill="#c4a472"/>${[8, 46, 84].map(x => `<path d="M${x} 142V108Q${x + 13} 88 ${x + 26} 108V142Z" fill="#a9834f"/><path d="M${x + 6} 142V110Q${x + 16} 94 ${x + 26} 108V142Z" fill="#8a673c"/>`).join('')}${[0, 38, 76, 114].map(x => box(x, 88, 7, 54, '#f3e6c8') + box(x + 5, 88, 2, 54, '#cdb487')).join('')}${box(124, 100, 26, 42, '#cdb487')}
    ${box(170, 64, 74, 78, '#c9715a')}${box(244, 76, 76, 66, '#e6d3b0')}${box(166, 60, 80, 6, '#8f4a3a')}${box(242, 72, 78, 6, '#8f7a5a')}${[180, 201, 222].map(x => box(x, 74, 13, 18, '#dcebee')).join('')}${[254, 277, 300].map(x => box(x, 84, 12, 14, '#dcebee')).join('')}
    <path d="M172 104H242L246 116H168Z" fill="#4f8f72"/><path d="M186 104h14l-1 12h-15zM214 104h14l3 12h-15z" fill="${WHITE}"/><path d="M248 104H318L322 116H244Z" fill="#4f7fa8"/><path d="M262 104h14l-1 12h-15zM290 104h14l3 12h-15z" fill="${WHITE}"/>${box(178, 118, 34, 24, '#f6e8bd')}${box(218, 118, 18, 24, '#6b4a33')}${box(252, 118, 18, 24, '#6b4a33')}${box(276, 118, 36, 24, '#f6e8bd')}
    ${box(0, 140, 320, 70, '#5f6664')}${paving(8, 4, pr, ['#aab1ad', '#98a09c', '#bcc1ba'], 4, 0.94, 0.2)}
    <path d="M150 74V142H170V60H160Z" fill="#d8c8a8"/>
    ${shadow(40, 184, 14, 2.5)}${man(40, 184, 1.2, { skin: '#eac19a', top: '#fbf1d9', bottom: '#eac19a', coat: '#e6d3a8', hair: '#4a3a2c', ...WALK })}<path d="M35 142L48 164" stroke="#b5503e" stroke-width="5" stroke-linecap="round"/>
    ${shadow(116, 192, 16, 2.5)}${at(110, 182, 0, 1.15, kid(0, 0, 1, { skin: '#eac19a', hair: '#4a3a2c', top: '#c98a3e', bottom: '#eac19a', rot: 24, armN: [[0, -13], [9, -8], [16, 2]], legN: [[0, 0], [8, -2], [8, 9]], legF: [[0, 0], [-6, 8], [-14, 9]] }))}<path d="M126 186h26l4 6l-5 7h-24l-5 -6z" fill="#8d9591"/><path d="M126 186h26l2 3h-29z" fill="#d3d8d2"/>
    ${shadow(220, 186, 14, 2.5)}${man(220, 186, 1.2, { top: '#c9634e', bottom: '#4f6f8c', long: true, happy: true, ...WALK })}${shadow(278, 190, 14, 2.5)}${man(278, 190, 1.2, { flip: -1, top: '#5f9f7f', bottom: '#5a4a3c', ...WALK })}
    ${tg(76, 24, 'ヴィア・ストラータ', null, null, 14)}${tg(248, 24, 'ストリート', null, null, 15)}${going(156, 24, 188, 24, '#d9753f', 6)}
    ${band(246, 210, 'もとは「しきつめた みち」', '#5f4a36', 16)}`);
  }

  {
    const nm = (x, y, w, s, c = '#4f7fa8', z = 13) => `<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="4" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`;
    add('rd-w-look', '320 250', 'ちずや あんないばんで「〜じ」「〜ろ」「〜みち」「〜どおり」の なまえを さがし、「路」を どう よむか よそうする', `
    ${bg(250, '#cfe5ec')}${cloud(24, 26, 0.8)}<path d="M0 130Q160 112 320 130V214H0Z" fill="#a3c295"/>${tree(306, 142, 1.1)}${box(0, 178, 320, 40, '#d8c8a8')}<path d="M0 178H320V182H0Z" fill="#c4b088"/><path d="M40 182L30 212M120 182L116 212M200 182L204 212M280 182L290 212M0 196H320" stroke="#c4b088" stroke-width="2"/>
    ${shadow(168, 192, 92, 5)}${box(88, 140, 9, 52, '#7a5236')}${box(239, 140, 9, 52, '#7a5236')}<rect x="70" y="12" width="196" height="142" rx="6" fill="#8a5f42"/><rect x="70" y="12" width="196" height="5" rx="2.500" fill="#b0835a"/><path d="M78 22H258V146H78Z" fill="#eef0dc"/>
    <path d="M78 22H122V62H78ZM140 22H206V62H140ZM140 84H206V146H140Z" fill="#dfe3c4"/><path d="M224 22H258V62H224Z" fill="#b9d6a8"/><path d="M78 126Q100 112 122 122V146H78Z" fill="#a9d0e2"/><path d="M78 62H258V84H78ZM122 22H140V146H122ZM206 22H224V146H206Z" fill="${WHITE}"/><path d="M84 28h14v12h-14zM104 44h12v12h-12zM146 28h18v14h-18zM182 40h18v16h-18zM232 100h18v16h-18zM86 92h16v14h-16z" fill="#e0b48c"/><circle cx="236" cy="38" r="6" fill="#7fb07a"/><circle cx="248" cy="50" r="6" fill="#7fb07a"/>
    ${nm(168, 73, 66, '〇〇みち')}${nm(212, 134, 82, '〇〇どおり', '#5f8f72')}${nm(131, 107, 78, '〇〇路', '#c0533c', 20).replace('height="22"', 'height="32"').replace('y="96"', 'y="91"')}
    ${shadow(46, 208, 15, 3)}${man(46, 208, 1.65, { top: '#e0b040', bottom: '#4f6f8c', armN: [[0, -13], [8, -18], [16, -22]], happy: true })}${shadow(286, 208, 15, 3)}${man(286, 208, 1.55, { flip: -1, long: true, top: '#c9634e', bottom: '#5a4a3c', armN: [[0, -13], [6, -10], [7, -17]] })}
    <g class="lb"><path d="M6 92Q6 82 16 82H58Q68 82 68 92V112Q68 122 58 122H50L46 130L40 122H16Q6 122 6 112Z" fill="${WHITE}"/>${B(37, 99, 'じ？', '#8f3b30', 15)}${B(37, 117, 'ろ？', '#8f3b30', 15)}</g>
    ${band(250, 214, 'よみかたを よそうしてから たしかめる', '#4f6f58', 14.5)}`);
  }

  // ========== まんなかの せん ==========
  {
    const V = 34, Y = 214, P = PV(160, V, Y);
    add('rd-cl-white-dash', '320 250', 'しろのはせんは、かたがわのはばが6メートルみまんのせまいみち。みとおしがよければ、はみだしておいこしてよい', `
    ${bg(250, '#cfe5ec')}${cloud(60, 22, 0.8)}<path d="M0 46Q60 30 130 42T320 40V60H0Z" fill="#94b59d"/><path d="M0 46Q160 38 320 46V250H0Z" fill="#a9c990"/>${[60, 84, 114, 150].map(y => `<path d="M0 ${y}H${P.p(-10, y)}M${P.p(330, y)} ${y}H320" stroke="#c0d9a4" stroke-width="${n1((y - 34) / 12)}"/>`).join('')}
    ${P.s(28, 292, 46, 214, ROAD)}${P.s(36, 41, 46, 214, WHITE)}${P.s(279, 284, 46, 214, WHITE)}${pd(P, V, Y, 160, 3.5, 46, 0.34)}
    ${tree(36, 88, 0.8)}${tree(290, 94, 0.9)}${tree(262, 66, 0.5)}
    <path d="M118 204C124 176 190 176 196 140C200 112 186 92 152 78" stroke="#e8904a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/><path d="M136 73L157 69L151 88Z" fill="#e8904a"/>
    ${truckB(121, 122, 0.95)}${shadow(204, 158, 30, 3)}${carF(204, 158, 1.35, '#5f97c4', '#44769f', true)}
    ${tg(62, 22, 'しろの はせん', 160, 65, 13)}${ok(286, 128, 15)}
    <path d="M44 203H156M44 197v12M156 197v12" stroke="${WHITE}" stroke-width="2.500"/>${tg(64, 168, '6メートル みまん', 74, 203, 12.5)}
    ${band(250, 214, 'せまい みち。みとおしが よければ おいこせる', '#3d5f4c', 13.5)}`);
  }
  {
    const V = 40, Y = 214, P = PV(176, V, Y);
    add('rd-cl-white-solid', '320 250', 'しろのじっせんは、かたがわのはばが6メートルいじょうのひろいみち。はみださなくてもおいこせるので、はみださないのがきほん', `
    ${bg(250, '#d6e4ec')}${town(52, '#a9bac2', [[0, 14], [22, 26], [44, 18], [70, 32], [92, 20], [120, 12], [200, 8], [226, 24], [250, 34], [276, 20], [298, 28], [320, 16]])}<path d="M0 50H320V250H0Z" fill="#b5c79a"/>
    ${P.s(-160, 512, 50, 214, '#c9c4b4')}${P.s(-130, 482, 50, 214, ROAD)}${P.s(-122, -114, 50, 214, WHITE)}${P.s(466, 474, 50, 214, WHITE)}${P.s(172, 180, 50, 214, WHITE)}${pd(P, V, Y, 26, 3, 50, 0.4)}${pd(P, V, Y, 326, 3, 50, 0.4)}
    ${carF(246, 98, 0.62, '#c9634e', '#9f4536')}${truckB(58, 128, 1.05)}${shadow(120, 186, 32, 3)}${carF(120, 186, 1.45, '#5f97c4', '#44769f', true)}
    ${going(128, 128, 145, 88, '#e8904a', 7)}
    ${ngm(176, 164, 13)}${tg(232, 142, 'はみださない', null, null, 13)}${tg(256, 24, 'しろの じっせん', 176, 96, 13)}
    <path d="M117 76H174M117 71v10M174 71v10" stroke="#f2c25c" stroke-width="2.500"/>${tg(74, 24, '6メートル いじょう', 140, 76, 12.5)}
    ${band(250, 214, 'ひろい みち。はみださずに おいこせる', '#3f5f7a', 14.5)}`);
  }
  {
    const pan = (x, c, line, mk) => `<g transform="translate(${x} 0)">${box(0, 30, 104, 156, '#9dbb85')}${box(9, 30, 86, 156, ROAD)}${box(13, 30, 2, 156, WHITE)}${box(89, 30, 2, 156, WHITE)}${line}${carT(32, 82, 0.8, '#d9a441', '#b07f2a')}${carT(32, 152, 0.8, '#5f97c4', '#44769f')}${mk}</g>`;
    const no = `<path d="M40 130Q54 120 72 108" stroke="#f0a35c" stroke-width="5" fill="none" stroke-dasharray="6 5"/>${ngm(70, 106, 12)}`;
    add('road-center-line-3kinds', '320 236', 'まんなかのせん3しゅるい。しろのてんせんは、ひつようならはみだしておいこせる。しろのじっせんは、はばのひろいみちで、はみださないのがきほん。きいろのじっせんは、おいこすためにはみだしてはいけない', `
    ${bg(236, '#9dbb85')}${pan(0, 0, `<path d="M52 34V186" stroke="${WHITE}" stroke-width="5" stroke-dasharray="17 17"/>`, `<path d="M38 128C74 118 82 72 52 44" stroke="#f0a35c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M42 36L60 40L48 53Z" fill="#f0a35c"/>${ok(78, 112, 11)}`)}${pan(108, 0, box(49.5, 30, 5, 156, WHITE), no)}${pan(216, 0, box(49.5, 30, 5, 156, YEL), no)}
    ${[['しろの てんせん', '#4f6f8c'], ['しろの じっせん', '#4f6f8c'], ['きいろの じっせん', '#a06f14']].map(([s, c], i) => box(i * 108, 0, 104, 30, c) + B(i * 108 + 52, 19.500, s, WHITE, 12)).join('')}
    ${[['ひつようなら', 'はみだせる', '#3d5f4c'], ['ひろい みち。', 'はみださない', '#3f4f5a'], ['おいこす ために', 'はみださない', '#7a3b30']].map(([a, b, c], i) => box(i * 108, 186, 104, 50, c) + T(i * 108 + 52, 206, a, 12.5, WHITE) + B(i * 108 + 52, 225, b, WHITE, 14)).join('')}
    <path d="M104 0h4v236h-4zM212 0h4v236h-4z" fill="${WHITE}"/>`);
  }
  {
    // みちの めんの アップ
    const near = (x, l) => { const P = PV(x + 80, 20, 186); return `<g>${box(x, 0, 160, 186, '#cfe5ec')}<path d="M${x} 66Q${x + 40} 50 ${x + 90} 60T${x + 160} 58V90H${x}Z" fill="#94b59d"/><path d="M${x} 78H${x + 160}V186H${x}Z" fill="#a9c990"/><path d="M${P.p(x + 0, 78)} 78H${P.p(x + 160, 78)}L${x + 160} 186H${x}Z" fill="${ROAD}"/>${P.s(x + 4, x + 9, 78, 186, WHITE)}${P.s(x + 151, x + 156, 78, 186, WHITE)}${dots(x + 38, 130, 84, 54, 16, 11 + x, '#5d686f', 2.4)}${l.map(([a, b, k]) => P.s(x + a, x + b, 78, 186, k)).join('')}</g>`; };
    add('rd-cl-yellow-white', '320 224', 'きいろとしろをくみあわせた「きいろ・しろ・きいろ」のせんも、ルールのうえではきいろのせんとおなじ', `
    ${near(0, [[71, 89, YEL]])}${near(160, [[59, 71, YEL], [74, 86, WHITE], [89, 101, YEL]])}${tree(14, 88, 0.8)}${tree(146, 88, 0.7)}${tree(174, 88, 0.7)}${tree(306, 88, 0.8)}${cloud(80, 44, 0.7)}${cloud(240, 40, 0.8)}
    ${carF(51, 146, 0.95, '#5f97c4', '#44769f', true)}${carF(211, 146, 0.95, '#5f97c4', '#44769f', true)}${vbar(186)}
    ${tg(80, 18, 'きいろ', null, null, 14)}${tg(240, 18, 'きいろ・しろ・きいろ', null, null, 13)}
    <circle cx="160" cy="118" r="21" fill="${WHITE}"/><path d="M149 113h22M149 123h22" stroke="#d9753f" stroke-width="5" stroke-linecap="round"/>
    ${band(224, 186, 'ルールは おなじ', '#8a5f14', 17)}`);
  }

  {
    const rd = 'M58 216C58 124 108 82 200 82H330';
    add('rd-cl-yellow-curve', '320 262', 'きいろのせんは、さきがみえにくいカーブやきゅうなさかにひく。60キロのみちなら、やく180メートルさきまでみえないところ', `
    ${bg(262, '#a9c990')}<path d="M0 0H320V44Q240 60 160 48T0 60Z" fill="#cfe5ec"/><path d="M0 60L40 34L84 52L130 26L190 50L250 30L320 52V70H0Z" fill="#94b59d"/>
    <path d="${rd}" stroke="#dcd0b0" stroke-width="66" fill="none"/><path d="${rd}" stroke="${ROAD}" stroke-width="56" fill="none"/><path d="${rd}" stroke="${WHITE}" stroke-width="51" fill="none"/><path d="${rd}" stroke="${ROAD}" stroke-width="47" fill="none"/><path d="${rd}" stroke="${YEL}" stroke-width="5" fill="none"/>
    <path d="M96 216C98 176 116 128 150 108Q176 92 210 98Q262 102 320 128V216Z" fill="#7fa56c"/><path d="M108 216C116 168 140 124 172 116Q214 100 250 128Q290 150 320 150V216Z" fill="#94bb7e"/><path d="M212 108Q236 112 250 128Q290 150 320 150V216H240Q260 160 212 108Z" fill="#6f9660"/>
    ${[[134, 162, 1], [166, 138, 1.05], [198, 128, 1.1], [150, 194, 1.1], [190, 170, 1.2], [230, 150, 1.05], [264, 172, 1.1], [228, 200, 1.1], [296, 196, 1.1]].map(([x, y, s], i) => tree(x, y, s, i % 2 ? '#4f8a68' : '#5f9f7f')).join('')}
    ${carT(45, 180, 0.8, '#5f97c4', '#44769f')}${carT(264, 96, 0.8, '#c9634e', '#9f4536', -90)}
    <path d="M54 160L104 142" stroke="${WHITE}" stroke-width="3.5" stroke-dasharray="7 5"/><path d="M124 135L240 98" stroke="${WHITE}" stroke-width="3" stroke-dasharray="3 7" opacity=".6"/>${ngm(114, 139, 11)}
    ${tg(222, 176, 'やまで みえない', null, null, 13)}${tg(258, 58, 'むこうから くる', 264, 88, 12.5)}${tg(76, 28, 'きいろの せん', 94.5, 114.5, 13)}
    ${box(0, 214, 320, 48, '#6b5216')}${B(160, 234, 'さきが みえにくい カーブや さか', WHITE, 14.5)}${T(160, 253, '60キロの みちなら 180メートル さきまで みえない', 12.2, WHITE)}`);
  }

  {
    const rd = 'M-10 140H98C134 140 128 84 160 84S186 140 222 140H330';
    add('rd-cl-200m', '320 236', 'きせいするくかんは、カーブやさかのまえとあとに、それぞれおおむね200メートルをくわえたながさ', `
    ${bg(236, '#a9c990')}<path d="M0 0H320V30Q200 44 100 32T0 38Z" fill="#cfe5ec"/><path d="M0 38L30 20L70 34L230 34L280 16L320 34V60H0Z" fill="#94b59d"/>
    <path d="${rd}" stroke="#dcd0b0" stroke-width="42" fill="none"/><path d="${rd}" stroke="${ROAD}" stroke-width="35" fill="none"/>
    <path d="M124 176C146 176 144 110 160 110S174 176 196 176Z" fill="#7fa56c"/><path d="M160 110Q174 114 176 150Q180 176 196 176H164Q172 140 160 110Z" fill="#6f9660"/>${tree(160, 146, 0.75)}${tree(148, 168, 0.8, '#4f8a68')}${tree(172, 168, 0.8, '#4f8a68')}
    <path d="M6 140h16M33 140h11M276 140h16M303 140h16" stroke="${WHITE}" stroke-width="4"/><path d="M44 140H98C134 140 128 84 160 84S186 140 222 140H276" stroke="${YEL}" stroke-width="5" fill="none"/>
    ${carT(16, 131, 0.55, '#5f97c4', '#44769f', 90)}${carT(262, 149, 0.55, '#c9634e', '#9f4536', -90)}${tree(24, 112, 0.9)}${tree(66, 108, 0.8)}${tree(256, 110, 0.9)}${tree(300, 106, 0.8)}
    <path d="M44 172H102M102 166v12M44 166v12M218 172H276M218 166v12M276 166v12" stroke="${INK}" stroke-width="2.200"/><path d="M44 172l7 -4v8zM102 172l-7 -4v8zM218 172l7 -4v8zM276 172l-7 -4v8z" fill="${INK}"/>
    ${tg(73, 189, '200メートル', null, null, 12.5)}${tg(247, 189, '200メートル', null, null, 12.5)}${tg(160, 46, 'カーブ・さか', 160, 78, 13)}
    ${band(236, 202, 'まえと あとにも きいろが つづく', '#8a5f14', 15)}`);
  }

  {
    const V = 74, Y = 208, P = PV(190, V, Y);
    add('rd-cl-30kmh', '320 246', 'さいこうそくど30キロいかのみちでは、げんそくとしてきいろのきせいはしない', `
    ${bg(246, '#d5e8ea')}${cloud(160, 26, 0.9)}<path d="M0 78H320V246H0Z" fill="#b5cba0"/>${tree(150, 84, 0.6)}${tree(218, 84, 0.55)}
    ${house(100, 92, 42, 30, '#fbf1d9', '#5f7f9f', '#e2cfa8')}${house(226, 96, 40, 32, '#f0d9b5', '#8f6a52', '#d8bd8d')}${house(268, 126, 62, 56, '#fbf1d9', '#b5503e', '#e2cfa8')}
    ${P.s(20, 360, 82, 208, '#d8d0bd')}${P.s(66, 314, 82, 208, ROAD)}${P.s(72, 77, 82, 208, WHITE)}${P.s(303, 308, 82, 208, WHITE)}${pd(P, V, Y, 190, 4, 82, 0.5)}
    ${shadow(144, 152, 22, 2.5)}${carF(142, 152, 1, '#d9a441', '#a8782a', true)}
    ${man(298, 172, 1, { flip: -1, long: true, top: '#c9634e', bottom: '#5a4a3c', ...WALK })}
    ${shadow(62, 204, 14, 3)}<path d="M59 60h6v144h-6z" fill="#9aa6ab"/><path d="M62.500 60h2.500v144h-2.500z" fill="#74848c"/><circle cx="64" cy="57" r="46" fill="${INK}" opacity=".15"/><circle cx="62" cy="55" r="46" fill="${WHITE}"/><circle cx="62" cy="55" r="44.500" fill="#cf3b2f"/><circle cx="62" cy="55" r="33" fill="${WHITE}"/><text class="tx" x="62" y="70" text-anchor="middle" style="font-size:42px;letter-spacing:-1px;font-weight:800;fill:#2c5d9c">30</text>
    ${tg(248, 194, 'しろの はせん', 190, 190, 13)}${tg(66, 122, 'ゆっくりの みち', null, null, 13)}
    ${band(246, 208, 'きいろは げんそく なし', '#4f6f58', 16.5)}`);
  }

  add('rd-cl-5m', '320 220', 'しろのはせんは、せんのながさもすきまもげんそく5メートルずつ。はばは15センチ', `
    ${bg(220, '#a9c990')}${box(0, 0, 320, 34, '#a9c990')}${[[20, 14], [60, 8], [210, 6], [300, 12]].map(([x, y]) => `<circle cx="${x + 3}" cy="${y + 4}" r="15" fill="${INK}" opacity=".12"/><circle cx="${x}" cy="${y}" r="15" fill="#5f9f7f"/><circle cx="${x - 4}" cy="${y - 4}" r="8" fill="#7db594"/>`).join('')}
    ${box(0, 34, 320, 116, ROAD)}${box(0, 30, 320, 6, '#d8d0bd')}${box(0, 40, 320, 3, WHITE)}${box(0, 141, 320, 3, WHITE)}${dots(4, 46, 312, 92, 34, 17, '#5d686f', 2.4)}
    ${[-70, 114, 298].map(x => box(x, 88, 92, 8, WHITE)).join('')}
    ${carT(262, 66, 1.7, '#c9634e', '#9f4536', 90)}${carT(60, 118, 1.7, '#5f97c4', '#44769f', -90)}
    ${box(0, 148, 320, 40, '#d8d0bd')}${box(0, 148, 320, 5, '#eee8d8')}
    <path d="M22 88V164M114 88V164M206 88V164" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="4 3"/><path d="M22 160H114M114 160H206" stroke="${INK}" stroke-width="2.200"/><path d="M22 160l8 -4.500v9zM114 160l-8 -4.500v9zM114 160l8 -4.500v9zM206 160l-8 -4.500v9z" fill="${INK}"/><path d="M22 154v12M114 154v12M206 154v12" stroke="${INK}" stroke-width="1.600"/>
    ${tg(60, 175, 'すきま 5メートル', null, null, 11.5)}${tg(164, 175, 'せん 5メートル', null, null, 11.5)}
    <path d="M136 66V80M136 118V104" stroke="#f2c25c" stroke-width="3.500"/><path d="M136 87l-6 -9h12zM136 97l-6 9h12z" fill="#f2c25c"/>${tg(136, 60, 'はば 15センチ', null, null, 13)}
    ${band(220, 188, 'せんも すきまも おなじ ながさ', '#36424a', 14.5)}`);

  {
    const V = 70, Y = 176, P = PV(140, V, Y);
    add('rd-look-cl-change', '320 256', 'くるまのうしろのせきから、まんなかのせんがしろからきいろにかわるところをさがす。そのさきにカーブやさかがあるかよそうする', `
    ${bg(256, '#cfe5ec')}${cloud(96, 44, 0.8)}<path d="M0 74L40 46L84 68L130 40L176 66L230 36L320 74V100H0Z" fill="#94b59d"/><path d="M0 80Q160 68 320 80V200H0Z" fill="#a9c990"/>
    <path d="M150 92C152 82 178 84 214 78L214 74C170 76 134 76 131 92Z" fill="${ROAD}"/><path d="M142.500 92C143 80 170 80 214 76" stroke="${YEL}" stroke-width="2" fill="none"/>
    ${P.s(-20, 340, 90, 190, ROAD)}${P.s(-12, -4, 90, 190, WHITE)}${P.s(324, 332, 90, 190, WHITE)}${P.s(156, 164, 90, 117, YEL)}${pd(P, V, Y, 160, 5, 118, 0.42, WHITE, -0.3, 190)}<path d="M156 90Q176 70 214 70Q250 66 270 88Q226 98 156 90Z" fill="#7fa56c"/>${tree(188, 90, 0.8)}${tree(212, 92, 0.95, '#4f8a68')}${tree(238, 92, 0.8)}${tree(50, 100, 0.9)}
    <path d="M0 0H320V26H40Q30 26 26 38L6 160H0ZM320 20V160H314L294 38Q290 26 280 26V0H320Z" fill="#4a5359"/><path d="M0 158Q160 142 320 158V256H0Z" fill="#3d454a"/><path d="M0 158Q160 142 320 158V166Q160 150 0 166Z" fill="#5d686f"/><rect x="134" y="20" width="52" height="17" rx="6" fill="#2b3135"/><rect x="138" y="23" width="44" height="11" rx="4" fill="#b9ced6"/>
    <circle cx="232" cy="176" r="27" fill="none" stroke="#23282b" stroke-width="6"/>
    ${[[84, 0], [236, 1]].map(([x, d]) => `${d ? `<circle cx="${x}" cy="146" r="21" fill="#f3cfae"/><path d="M${x - 22} 150Q${x - 24} 122 ${x} 122T${x + 22} 150Q${x + 14} 164 ${x} 164T${x - 22} 150Z" fill="#5a4334"/><path d="M${x - 40} 214Q${x - 38} 174 ${x} 170T${x + 40} 214Z" fill="#5f9f7f"/>` : ''}<path d="M${x - 9} 168h3v20h-3zM${x + 6} 168h3v20h-3z" fill="#aab6bc"/><rect x="${x - 23}" y="150" width="46" height="26" rx="9" fill="#b99a72"/><rect x="${x - 23}" y="150" width="46" height="9" rx="4.500" fill="#d3b88f"/><path d="M${x - 44} 226V198Q${x - 44} 184 ${x - 28} 184H${x + 28}Q${x + 44} 184 ${x + 44} 198V226Z" fill="#b99a72"/><path d="M${x + 14} 184H${x + 28}Q${x + 44} 184 ${x + 44} 198V226H${x + 24}Z" fill="#9c7f59"/>`).join('')}
    <path d="M136 226Q136 202 160 200T184 226Z" fill="#c9634e"/><path d="M178 210L190 192" stroke="#c9634e" stroke-width="8" stroke-linecap="round"/><circle cx="191" cy="189" r="5" fill="#f3cfae"/><circle cx="160" cy="186" r="17" fill="#f3cfae"/><path d="M142 190Q139 166 160 166T178 190Q172 201 160 201T142 190Z" fill="#6b4a33"/>
    ${tg(56, 122, 'しろ', 151, 124.5, 13)}${tg(66, 60, 'きいろ', 146, 102, 13)}
    <g class="lb"><path d="M206 34H286Q294 34 294 42V54Q294 62 286 62H232L222 72L220 62H206Q198 62 198 54V42Q198 34 206 34Z" fill="${WHITE}"/>${B(246, 53, 'カーブ？ さか？', '#8f3b30', 12)}</g>
    ${box(0, 222, 320, 34, '#6b4a33')}${B(160, 244, 'うしろの せきから さがそう', WHITE, 15)}`);
  }

  add('rd-look-cl-dash', '320 244', 'ほどうから、しろのはせんの「せんのながさ」と「すきまのながさ」がほぼおなじかみくらべる', `
    ${bg(244, '#cfe5ec')}${cloud(250, 22, 0.8)}<path d="M0 60Q160 44 320 60V84H0Z" fill="#a3c295"/>${house(16, 74, 50, 36, '#fbf1d9', '#4f7fa8', '#e2cfa8')}${house(100, 74, 44, 32, '#f0d9b5', '#b5503e', '#d8bd8d')}${house(196, 74, 54, 38, '#fbf1d9', '#5f8f72', '#e2cfa8')}${tree(84, 76, 0.9)}${tree(168, 76, 1)}${tree(282, 76, 1.1)}
    ${box(0, 74, 320, 9, '#d8d0bd')}${box(0, 83, 320, 80, ROAD)}${box(0, 87, 320, 3, WHITE)}${box(0, 150, 320, 5, WHITE)}
    ${[-34, 74, 182, 290].map(x => `<path d="M${x} 117h54l-3 7h-54z" fill="${WHITE}"/>`).join('')}
    ${shadow(262, 111, 32, 3)}${car(262, 110, 1, '#d9a441', '#a8782a')}
    ${box(0, 160, 320, 50, '#d8c8a8')}${box(0, 160, 320, 7, '#efe6d0')}${box(0, 167, 320, 4, '#b9a985')}<path d="M40 171L22 210M120 171L112 210M200 171L206 210M280 171L298 210" stroke="#c4b088" stroke-width="2"/>
    <path d="M74 134H127M129 134H181" stroke="#f2c25c" stroke-width="3"/><path d="M74 129v10M128 129v10M181 129v10" stroke="#f2c25c" stroke-width="3"/>
    ${shadow(42, 204, 15, 3)}${man(42, 204, 1.35, { top: '#5f97c4', armN: [[0, -13], [8, -15], [15, -19]], happy: true })}${shadow(238, 204, 15, 3)}${man(238, 204, 1.35, { flip: -1, long: true, top: '#c9634e', bottom: '#5a4a3c', armN: [[0, -13], [8, -14], [15, -17]] })}
    ${tg(101, 104, 'せん', null, null, 13)}${tg(155, 104, 'すきま', null, null, 13)}${B(140, 194, 'おなじ？', '#8f3b30', 17)}
    ${band(244, 208, 'ほどうから みくらべよう', '#4f6f58', 15.5)}`);

  // ========== どうろの かんばん ==========
  const SB = '#2f68a8', SG = '#2f7f5b';
  // こくどう（かどの まるい さかさの さんかく）・とどうふけんどう（ろっかっけい）
  const oni = (x, y, s, n, z = 30) => at(x, y, 0, s, `<path d="M-29 -31Q0 -36 29 -31Q41 -28 37 -15Q29 12 10 30Q0 38 -10 30Q-29 12 -37 -15Q-41 -28 -29 -31Z" fill="${SB}"/><path d="M-28 -27.500Q0 -32 28 -27.500Q36.500 -25.500 33.500 -15Q26 9.500 8 27Q0 33.500 -8 27Q-26 9.500 -33.500 -15Q-36.500 -25.500 -28 -27.500Z" fill="none" stroke="${WHITE}" stroke-width="1.800"/>${B(0, n1(z * 0.36 - 7), n, WHITE, z)}`);
  const hex = (x, y, s, n, z = 26) => at(x, y, 0, s, `<path d="M-40 0L-20 -34H20L40 0L20 34H-20Z" fill="${SB}" stroke="${SB}" stroke-width="3" stroke-linejoin="round"/><path d="M-36 0L-18 -30.500H18L36 0L18 30.500H-18Z" fill="none" stroke="${WHITE}" stroke-width="1.800" stroke-linejoin="round"/>${B(0, n1(z * 0.36), n, WHITE, z)}`);
  const post = (x, y0, y1) => `<path d="M${x - 3} ${y0}h6V${y1}h-6z" fill="#aab6bc"/><path d="M${x + 0.5} ${y0}h2.500V${y1}h-2.500z" fill="#7d8b92"/>`;
  // あんないの かんばん。l は [よこ, たて, じ, 大きさ]
  const sg = (x, y, w, h, bgc, fg, l) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="6" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${bgc}"/><rect x="${x + 3.5}" y="${y + 3.5}" width="${w - 7}" height="${h - 7}" rx="4" fill="none" stroke="${fg}" stroke-width="1.800"/>${l.map(([a, b, s, z]) => B(a, b, s, fg, z)).join('')}`;
  const ar = (x, y, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -3H15V-9L27 0L15 9V3H0Z" fill="${c}"/>`;

  add('rd-sign-shapes', '320 246', 'こくどうのばんごうはかどのまるいさかさのさんかく（おにぎり）、とどうふけんどうのばんごうはろっかっけい', `
    ${bg(246, '#cfe5ec')}${cloud(160, 24, 0.9)}<path d="M0 128Q80 96 160 118T320 110V206H0Z" fill="#94b59d"/><path d="M0 146Q160 130 320 146V206H0Z" fill="#a9c990"/>${tree(20, 158, 1)}${tree(300, 156, 1)}
    ${box(0, 166, 320, 42, ROAD)}${box(0, 162, 320, 5, '#d8d0bd')}<path d="M4 188h30M64 188h30M226 188h30M286 188h30" stroke="${WHITE}" stroke-width="4"/>
    ${post(76, 90, 166)}${oni(76, 62, 1.35, '1', 34)}${post(244, 90, 166)}${hex(244, 62, 1.25, '123', 27)}
    ${box(124, 163, 72, 45, '#d8c8a8')}${shadow(160, 202, 16, 3)}${person(160, 202, 1.6, { top: '#e0b040', arm: '<path d="M-6 -21L-11 -15L-7 -11M6 -21L12 -22L13 -29" stroke="#e0b040" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13.500" cy="-30.500" r="2" fill="#f3cfae"/>', mouth: 'M-2 -27.600Q0 -25 2 -27.600' })}<g transform="translate(7 -1)"><path d="M182 121Q185 121 187 124L198 142Q200 148 194 148H170Q164 148 166 142L177 124Q179 121 182 121Z" fill="${WHITE}"/><path d="M182 121Q185 121 187 124L198 142Q200 148 194 148H188Q192 136 182 121Z" fill="#e6e2d6"/><path d="M175 137h14v11h-14z" fill="#38423c"/></g>
    ${tg(74, 134, 'おにぎりの かたち', null, null, 13)}${tg(262, 134, 'ろっかっけい', null, null, 13)}
    ${cap2(246, 208, 'こくどう', 'とどうふけんどう', '#36506b', '#4f5f3f', 16)}${`<path d="M158.500 208h3v38h-3z" fill="${WHITE}"/>`}`);

  add('rd-sign-guide-colors', '320 230', 'いきさきをあんないするおおきなかんばんは、こうそくどうろではみどり、ふつうのみちではあお', (() => {
    const A = PV(80, 96, 192), C = PV(240, 100, 192);
    return `${bg(230, '#cfe5ec')}${cloud(26, 16, 0.6)}<path d="M0 100L40 78L90 98L160 82V130H0Z" fill="#94b59d"/><path d="M0 104H160V192H0Z" fill="#a9c990"/>${A.s(-4, 164, 104, 192, ROAD)}${A.s(3, 8, 104, 192, WHITE)}${A.s(152, 157, 104, 192, WHITE)}${pd(A, 96, 192, 80, 2.4, 104, 0.6)}<path d="M0 134L66 104H70L0 146ZM160 134L94 104H90L160 146Z" fill="#d6dcde"/>
    <path d="M12 26h5v134h-5zM143 26h5v134h-5z" fill="#93a1a8"/><path d="M12 30H148V34H12ZM12 44H148V47H12Z" fill="#aab6bc"/>${sg(22, 18, 116, 60, SG, WHITE, [[80, 45, 'なごや', 20], [80, 67, 'でぐち', 15]])}${carF(110, 178, 0.95, '#c9634e', '#9f4536', true)}${carF(60, 136, 0.5, '#d9a441', '#a8782a', true)}
    <g transform="translate(160 0)">${box(0, 0, 160, 192, '#d5e8ea')}${box(0, 104, 160, 88, '#c9c4b4')}</g>${house(166, 114, 34, 30, '#f0d9b5', '#8f6a52', '#d8bd8d')}${box(272, 70, 44, 50, '#d9c3a0')}${box(302, 70, 14, 50, '#c0a57c')}${[78, 94].map(y => box(278, y, 9, 9, '#cfe3ea') + box(291, y, 9, 9, '#cfe3ea')).join('')}${tree(210, 112, 0.7)}
    ${C.s(170, 310, 106, 192, ROAD)}${C.s(176, 180, 106, 192, WHITE)}${C.s(300, 304, 106, 192, WHITE)}${pd(C, 100, 192, 240, 2.4, 106, 0.6)}${carF(213, 178, 0.95, '#5f97c4', '#44769f', true)}${carF(256, 136, 0.5, '#f3ead8', '#cdbf9f')}
    ${post(174, 30, 170)}<path d="M174 32H190V36H174ZM174 60H190V64H174Z" fill="#93a1a8"/>${sg(188, 18, 122, 56, SB, WHITE, [[233, 52, 'しやくしょ', 14.5]])}${ar(275, 46.5, WHITE, 1.05)}
    ${cap2(230, 192, 'こうそくどうろ', 'ふつうの みち', '#2b5f47', '#2f5580', 15.5)}${vbar(230)}`;
  })());

  add('rd-sign-number-years', '320 246', 'こくどうばんごうのひょうしきは1960ねん、とどうふけんどうばんごうは1971ねんにくわわった。しゅようちほうどうは1から、いっぱんのけんどうは101から', `
    ${bg(246, '#e6e0c6')}${box(130, 0, 190, 246, '#cfe5ec')}<path d="M0 132Q60 108 130 124V210H0Z" fill="#b3bf92"/><path d="M130 128Q220 108 320 128V210H130Z" fill="#a3c295"/>${tree(16, 138, 0.8)}${tree(306, 140, 0.8)}${tree(224, 134, 0.7)}
    ${box(0, 148, 130, 62, '#b9a27c')}${box(130, 148, 190, 62, ROAD)}${box(0, 144, 320, 5, '#d8d0bd')}<path d="M140 166h22M182 166h22M224 166h22M266 166h22M308 166h12" stroke="${WHITE}" stroke-width="3.500"/>
    ${post(65, 100, 148)}${oni(65, 78, 1.05, '1', 30)}${post(180, 100, 148)}${hex(180, 78, 0.95, '12', 28)}${post(270, 100, 148)}${hex(270, 78, 0.95, '101', 26)}
    ${shadow(64, 176, 32, 3)}${car(64, 176, 0.95, '#8fb0a0', '#6b8f7e')}
    ${tg(184, 126, 'しゅよう 1から', null, null, 12)}${tg(258, 150, 'いっぱん 101から', 270, 106, 12)}${tg(65, 126, 'こくどう', null, null, 13)}${tg(225, 191, 'とどうふけんどう', null, null, 13)}
    ${yr(65, 22, '1960ねん', 16, '#6b5a3f')}${yr(225, 22, '1971ねん', 16, '#36506b')}<path d="M128.500 0h3v210h-3z" fill="${WHITE}"/>
    ${band(246, 210, 'かたちで みちの しゅるいが わかる', '#36424a', 15)}`);

  {
    const wood = (x, y0, y1) => `<path d="M${x - 3} ${y0}h7V${y1}h-7z" fill="#8a5f42"/><path d="M${x + 1.5} ${y0}h2.500V${y1}h-2.500z" fill="#6b4a33"/>`, BK = '#2b2f32', SW = '#f8f5ea';
    add('rd-sign-white', '320 232', '1942ねんのあんないひょうしきは、しろじにくろいもじ。1950ねんもしろじにくろいもじで、ローマじをかきたした', `
    ${bg(232, '#d9d3b8')}${box(160, 0, 160, 232, '#cfe0e0')}<path d="M0 120L40 86L80 112L120 94L160 118V140H0Z" fill="#a9ae88"/><path d="M160 116Q220 90 320 112V140H160Z" fill="#a3bd98"/><path d="M0 130Q160 118 320 130V196H0Z" fill="#b5bb84"/><path d="M0 160Q160 150 320 160V196H0Z" fill="#cfb27e"/>${pine(22, 136, 0.8)}${tree(302, 140, 0.9)}${house(236, 134, 40, 26, '#e6d3a8', '#6b7a82', '#cdb78a')}
    ${wood(42, 92, 164)}${wood(118, 92, 164)}${sg(16, 44, 128, 58, SW, BK, [[66, 79, 'とうきょう', 16]])}${ar(112, 73.5, BK, 0.95)}
    ${wood(202, 92, 164)}${wood(278, 92, 164)}${sg(176, 38, 128, 66, SW, BK, [[226, 67, 'とうきょう', 16], [226, 88, 'TOKYO', 14]])}${ar(272, 70, BK, 0.95)}
    ${shadow(78, 188, 13, 2.5)}${man(78, 188, 1, { hat: 'cap', top: '#8a8a62', bottom: '#5a4a3c', ...WALK })}${shadow(214, 190, 13, 2.5)}${man(214, 190, 1, { hat: 'straw', top: '#5f7f9f', bottom: '#5a4a3c', ...WALK })}
    ${tg(270, 132, 'ローマじ', 232, 95, 13)}${yr(80, 21, '1942ねん', 15.5, '#6b5a3f')}${yr(240, 19, '1950ねん', 15.5, '#48666a')}
    ${cap2(232, 196, 'しろに くろい じ', 'ローマじを たした', '#5f4a36', '#48666a', 14.5)}${vbar(232)}`);

    const hard = '<path d="M-9.600 -4.500Q-9.500 -13 0 -13T9.500 -5.500L12.500 -4Z" fill="#f2cf6b"/>';
    add('rd-sign-1962-blue', '320 240', '1962ねん、「ほうめんおよびほうこう」のひょうしきがあおじにしろいもじになった', `
    ${bg(240, '#cfe5ec')}${cloud(40, 44, 0.8)}<path d="M0 126Q60 96 140 114T320 104V210H0Z" fill="#94b59d"/><path d="M0 140Q160 126 320 140V204H0Z" fill="#a9c990"/>${tree(20, 150, 1)}${house(110, 142, 40, 28, '#f0d9b5', '#8f6a52', '#d8bd8d')}
    ${box(0, 176, 320, 28, '#c9b48c')}${box(0, 172, 320, 5, '#d8d0bd')}
    ${shadow(74, 196, 62, 4)}<path d="M112 196l12 -40h5l-10 40z" fill="#6b4a33"/>${at(72, 164, -5, 1, sg(-60, -28, 120, 56, '#efeada', BK, [[-14, 5, 'とうきょう', 15]]) + ar(26, 0, BK, 0.9))}
    ${post(206, 100, 176)}${post(288, 100, 176)}${sg(178, 34, 136, 74, SB, WHITE, [[230, 78, 'とうきょう', 17]])}${ar(277, 72, WHITE, 1.05)}
    <path d="M150 182L170 78M166 182L180 78M153 168h15M155 154h15M158 140h14M160 126h14M163 112h13" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/>${at(158, 126, 0, 1.15, kid(0, 0, 1, { top: '#6f8fa8', bottom: '#4f5d6e', armN: [[0, -13], [9, -17], [16, -22]], legN: [[1, 0], [6, 6], [4, 14]], legF: [[-1, 0], [0, 9], [0, 17]] }) + at(1, -25, 0, 1, hard))}
    ${shadow(256, 196, 13, 2.5)}${man(256, 196, 1.1, { flip: -1, top: '#c98a3e', bottom: '#4f5d6e', head: -14, armN: [[0, -13], [7, -18], [9, -26]] })}
    ${tg(56, 118, 'まえは しろ', 60, 141, 13)}${yr(90, 22, '1962ねん', 16, '#36506b')}
    ${band(240, 204, 'あおに しろい じ', '#2f5580', 17)}`);
  }

  {
    const P = PV(160, 104, 212);
    add('rd-sign-1963-green', '320 248', '1963ねん、こうそくどうろのあんないひょうしきがきまり、じのいろをみどりにした', `
    ${bg(248, '#cfe5ec')}${cloud(40, 62, 0.8)}${cloud(292, 70, 0.7)}<path d="M0 108L50 82L110 106L170 88L240 108L290 86L320 98V130H0Z" fill="#94b59d"/><path d="M0 112H320V212H0Z" fill="#a9c990"/>
    ${P.s(-30, 350, 110, 212, ROAD)}${P.s(-18, -10, 110, 212, WHITE)}${P.s(330, 338, 110, 212, WHITE)}${pd(P, 104, 212, 160, 4, 110, 0.5)}<path d="M0 156L132 110H138L0 170ZM320 156L188 110H182L320 170Z" fill="#d6dcde"/><path d="M0 163L135 110L0 170ZM320 163L185 110L320 170Z" fill="#aab6bc"/>
    <path d="M34 40h7v122h-7zM279 40h7v122h-7z" fill="#93a1a8"/><path d="M34 44H286V49H34ZM34 66H286V70H34Z" fill="#aab6bc"/><path d="M41 49l12 17M279 49l-12 17" stroke="#aab6bc" stroke-width="2.500"/>
    ${sg(62, 34, 196, 82, SG, WHITE, [[160, 70, 'なごや', 26], [160, 100, 'でぐち 1キロ', 19]])}
    ${shadow(96, 194, 36, 3.5)}${carF(96, 194, 1.5, '#f3ead8', '#cdbf9f', true)}${carF(196, 150, 0.75, '#c9634e', '#9f4536', true)}
    ${yr(160, 17, '1963ねん', 15.5, '#2b5f47')}
    ${band(248, 212, 'こうそくどうろは みどり', '#2b5f47', 17)}`);
  }

  add('rd-sign-1971', '320 250', '1971ねん、いっぱんどうろのほうめんをあんないするひょうしきのじのいろをあおにそろえ、ローマじのかきそえをやめた。いっぱんどうろはあお、こうそくどうろはみどりがげんそくになった', `
    ${bg(250, '#cfe5ec')}${cloud(30, 70, 0.7)}<path d="M0 130Q80 104 160 122T320 116V214H0Z" fill="#a3c295"/>${tree(18, 150, 0.9)}${house(100, 150, 38, 28, '#fbf1d9', '#b5503e', '#e2cfa8')}
    <path d="M154 122H320V214H154Z" fill="#8fb583"/><path d="M182 134h12v80h-12zM250 134h12v80h-12z" fill="#b7bdb8"/><path d="M190 134h4v80h-4zM258 134h4v80h-4z" fill="#98a19c"/>${box(154, 118, 166, 8, '#dfe3df')}${box(154, 126, 166, 12, '#c4cac6')}${box(154, 134, 166, 4, '#98a19c')}
    ${post(204, 60, 118)}${post(290, 60, 118)}${sg(182, 40, 130, 58, SG, WHITE, [[247, 65, 'とうきょう', 17], [247, 87, 'でぐち', 14]])}${box(154, 118, 166, 3, '#eef1ee')}
    <path d="M0 160H320V214H0Z" fill="${ROAD}"/>${box(0, 156, 320, 5, '#d8d0bd')}<path d="M182 156h12v6h-12zM250 156h12v6h-12z" fill="#b7bdb8"/><path d="M6 188h26M50 188h26M94 188h26M138 188h26M182 188h26M226 188h26M270 188h26" stroke="${WHITE}" stroke-width="3.500"/>
    ${post(30, 90, 158)}${post(120, 90, 158)}${sg(10, 48, 132, 54, SB, WHITE, [[60, 80, 'とうきょう', 16]])}${ar(104, 74.5, WHITE)}
    ${shadow(150, 180, 34, 3)}${car(150, 180, 0.95, '#e0b040', '#b07f2a')}
    ${tg(76, 118, 'いっぱんどうろ', null, null, 12.5)}${tg(247, 108, 'こうそくどうろ', null, null, 12)}${yr(76, 22, '1971ねん', 16, '#36506b')}
    ${band(250, 212, 'ローマじを やめて あおと みどりに', '#36424a', 15)}`);
})();
