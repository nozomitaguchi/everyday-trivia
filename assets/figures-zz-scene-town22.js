// 場面の図：まちのなか その22（どうろの れきし・「みち」の ことば）。部品は figures-zz-0kit.js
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
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  // かさ（もつ手の 上）
  const umb = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -16V20" stroke="#6b5a4c" stroke-width="2"/><path d="M-26 0Q-24 -22 0 -24Q24 -22 26 0Q19.500 -5 13 0Q6.500 -5 0 0Q-6.500 -5 -13 0Q-19.500 -5 -26 0Z" fill="${c}"/><path d="M0 -24Q24 -22 26 0Q19.500 -5 13 0Q11 -15 0 -24Z" fill="${d}"/></g>`;
  const BLK = '#26282a';
  // 遠近の みち：(vx, vy) が きえる点、yb の たかさでの x で かく
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const pine = (x, y, s) => at(x, y, 0, s, '<path d="M-3 0Q0 -20 -5 -34L0 -36Q6 -20 4 0Z" fill="#8a5f42"/><path d="M-22 -28Q-24 -36 -14 -37Q-8 -44 2 -40Q12 -42 15 -34Q22 -30 16 -26Q-4 -22 -22 -28Z" fill="#4a8367"/><path d="M-15 -42Q-16 -50 -6 -51Q0 -58 8 -52Q18 -50 14 -43Q0 -38 -15 -42Z" fill="#5f9f7f"/><path d="M-13 -34Q-8 -40 0 -37M-7 -48Q-2 -53 4 -50" stroke="#8cc0a4" stroke-width="2.500" fill="none" stroke-linecap="round"/>');
  // きものの 人（よこむき、右むき。(x, y) は 足もと）。geta で たかげた
  const edo = (x, y, s, o = {}) => { const { robe = '#5f7f9f', dark = '#48657f', obi = '#c9634e', flip = 1, kasa = false, geta = 0, arm = [[0, -34], [8, -28], [13, -34]], lean = 0, pack: pk = false } = o, e = arm[arm.length - 1], g = geta;
    const foot = (a, b) => `<path d="M${a} ${-13 - g}L${b} ${-3 - g}" stroke="#f3cfae" stroke-width="4" stroke-linecap="round"/><path d="M${b - 1} ${-2 - g}h4.500" stroke="#f3cfae" stroke-width="3.500" stroke-linecap="round"/>${g ? `<path d="M${b - 5} ${-g - 0.6}h12v2.400h-12zM${b - 3} ${1 - g}h2.400V0h-2.400zM${b + 3} ${1 - g}h2.400V0h-2.400z" fill="#8a5a34"/>` : `<path d="M${b - 3.500} -0.500h8" stroke="#a9834f" stroke-width="2" stroke-linecap="round"/>`}`;
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${foot(-3, -5)}${foot(3, 5)}<g transform="rotate(${lean} 0 ${-14 - g})"><g transform="translate(0 ${-g})">${pk ? '<path d="M-14 -36h9v14h-9z" fill="#a9834f"/><path d="M-14 -36h9v4h-9z" fill="#c9a566"/>' : ''}<path d="M-6 -38Q0 -41 6 -37L8 -11H-8Z" fill="${robe}"/><path d="M-6 -38Q-2 -40 0 -39L-2 -11H-8Z" fill="${dark}"/><path d="M-6.500 -26H7V-21.500H-7Z" fill="${obi}"/><circle cx="1" cy="-47" r="8.500" fill="#f3cfae"/><path d="M8.500 -47l1.800 1.600l-2 1.200z" fill="#f3cfae"/><path d="M2 -55Q-7 -57 -8 -47Q-8 -41 -4 -40Q-2 -44 -1 -48Q1 -52 2 -55Z" fill="#3f342c"/><path d="M-6 -56Q-2 -60 3 -57.500L2 -54.500Q-2 -56 -5 -53Z" fill="#3f342c"/><circle cx="5" cy="-47" r="1.100" fill="${INK}"/><circle cx="3.500" cy="-43.500" r="1.700" fill="#e3aab2"/><path d="M5.500 -42.200Q6.800 -41.500 7.800 -42.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>${kasa ? '<path d="M-13 -50L1 -61L15 -50Q1 -46 -13 -50Z" fill="#d9b978"/><path d="M1 -61L15 -50Q8 -48 3 -47.800Z" fill="#b8955e"/>' : ''}<path d="${pl(arm)}" stroke="${robe}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(arm)}" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".18"/><circle cx="${e[0]}" cy="${e[1]}" r="2.800" fill="#f3cfae"/></g></g></g>`; };
  // ひとの うえに ぼうし・うわぎを たす（よこむき。(x, y) は 足もと）
  const HAT = { top: '<path d="M-7 -5L-7.500 -20H8.500L8 -5Z" fill="#3a3f45"/><path d="M-7 -9H8V-5H-7Z" fill="#6b7276"/><path d="M-11 -6.500H12V-4H-11Z" fill="#2b2f33"/>', bowl: '<path d="M-8 -5Q-8 -14.500 .5 -14.500T9 -5Z" fill="#4a4038"/><path d="M-11 -6.500H12.500V-4H-11Z" fill="#36302a"/>', cap: '<path d="M-9.500 -4Q-9 -12.500 0 -12.500T9 -5L13 -4Z" fill="#7a6a58"/>', straw: '<path d="M-7 -5Q-6 -13 .5 -13T8 -5Z" fill="#e2c98f"/><path d="M-13 -6.500H14V-4H-13Z" fill="#c9a566"/>' };
  const man = (x, y, s, o = {}) => { const { flip = 1, hat = '', coat = '', beard = '', extra = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})">${kid(0, -19, 1, { ...o, flip: 1 }).replace(/<\/g>(?=<path[^>]*\/><circle[^>]*\/><\/g>$)/, `${beard ? `<path d="M-3 2Q-4 10 3 11Q9 10 8.600 3Q6 6.500 2 4Z" fill="${beard}"/>` : ''}${hat ? HAT[hat] : ''}</g>${coat ? `<path d="M-5 -6L-7.500 8H7L5.500 -6Z" fill="${coat}"/><path d="M-5 -6L-7.500 8H-2.500L-1 -6Z" fill="${INK}" opacity=".12"/>` : ''}`)}${extra}</g>`; };
  // しゃりん（木の わ）
  const spw = (x, y, r, c = '#6b4c36', d = '#a9834f') => `<path d="${[0, 1, 2, 3].map(i => { const a = i * 0.785, p = n1(Math.cos(a) * r), q = n1(Math.sin(a) * r); return `M${n1(x - p)} ${n1(y - q)}L${n1(x + p)} ${n1(y + q)}`; }).join('')}" stroke="${d}" stroke-width="${n1(r * 0.13)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.92)}" fill="none" stroke="${c}" stroke-width="${n1(r * 0.19)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.2)}" fill="${c}"/>`;
  const horse = (x, y, s, c = '#a9744a', d = '#7f5232', flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-20 -30L-16 -16L-19 -2M16 -30L20 -17L17 -2" stroke="${d}" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M-27 -42Q-38 -36 -34 -18" stroke="${d}" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M-24 -32L-26 -17L-23 -2M21 -32L27 -20L23 -8" stroke="${c}" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-28 -42Q-31 -27 -20 -25Q0 -21 18 -25Q28 -27 28 -39L35 -53L45 -48Q50 -48 50 -53L41 -65L37 -71L34 -65Q24 -59 18 -47Q0 -44 -14 -48Q-25 -50 -28 -42Z" fill="${c}"/><path d="M-28 -36Q-28 -26 -20 -25Q0 -21 18 -25Q26 -27 28 -36Q0 -28 -28 -36Z" fill="${d}" opacity=".6"/><path d="M36 -69Q24 -63 17 -47L22 -48Q27 -58 36 -64Z" fill="#4a3527"/><circle cx="40" cy="-59" r="1.400" fill="${INK}"/><path d="M-26 -2h5M20 -7h5M-21 -1.500h5M15 -1.500h5" stroke="#3a3027" stroke-width="3"/></g>`;
  // のりあいばしゃ（右むき）
  const coach = (x, y, s) => at(x, y, 0, s, `<path d="M-30 -12H34" stroke="#4a3527" stroke-width="3"/><path d="M-24 -58h14v-7h-14zM-6 -58h16v-5h-16z" fill="#8a5f42"/><path d="M-28 -52H26L30 -32Q28 -15 12 -14H-12Q-28 -15 -30 -34Z" fill="#b5503e"/><path d="M-29.500 -34H30Q28 -15 12 -14H-12Q-28 -15 -29.500 -34Z" fill="#8f3b30"/><path d="M-32 -57H30V-51H-32Z" fill="#4a3527"/><path d="M-23 -48h11v12h-11zM-7 -48h13v12h-13zM11 -48h11v12h-11z" fill="#dcebee"/><path d="M-7 -33h13v17h-13z" fill="#a4473a"/><path d="M28 -36H44V-32L38 -14H34L36 -32H28Z" fill="#4a3527"/>${spw(-20, -13, 13)}${spw(24, -11, 11)}`);
  // すきまなく ならぶ 多角形の いし。pr(u, t) で 絵の 場所に うつす
  const paving = (N, M, pr, cols, seed, k = 0.92, j = 0.26) => { const J = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5; return (q - Math.floor(q) - 0.5) * j; }, d = cols.map(() => ''); for (let r = 0; r < M; r++) for (let c = 0; c <= N; c++) { const cx = c + (r % 2 ? 0 : 0.5); if (cx > N) continue; const V = [[cx, r - 0.17], [cx + 0.5, r + 0.17], [cx + 0.5, r + 0.83], [cx, r + 1.17], [cx - 0.5, r + 0.83], [cx - 0.5, r + 0.17]].map(([a, b]) => { const u = Math.round(a * 2), w = Math.round(b * 6); a += J(u, w); b += J(w + 50, u); a = cx + (a - cx) * k; b = r + 0.5 + (b - r - 0.5) * k; return pr(Math.max(0, Math.min(N, a)) / N, Math.max(0, Math.min(M, b)) / M).map(n1).join(' '); }); d[(c * 2 + r * 3 + (r * c) % 3) % cols.length] += 'M' + V.join('L') + 'Z'; } return d.map((p, i) => `<path d="${p}" fill="${cols[i]}"/>`).join(''); };
  // ねんごうの ふだ
  const yr = (x, y, s, z = 15, c = '#6b4a33') => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 20); return `<rect x="${n1(x - w / 2)}" y="${y - 13}" width="${w}" height="26" rx="6" fill="${c}"/>${B(x, n1(y + z * 0.36), s, WHITE, z)}`; };
  const spray = (l, w = 4, c = '#eaf5fa') => `<path d="${l.map(([x, y, a, b]) => `M${x} ${y}q${n1(a * 0.35)} ${n1(-b * 0.75)} ${a} ${-b}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const ngm = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;

  // ========== はしりだしの じだい ==========
  add('rd-hist-coach-mud', '320 250', '18せいきから19せいきのはじめのイギリスでは、たびはあるくか、うまか、のりあいばしゃ。とてもおそく、どろだらけだった', `
    ${bg(250, '#c6d3d4')}${cloud(46, 28, 1.2, '#dfe6e4')}${cloud(180, 22, 1, '#e8edea')}<path d="M0 96Q70 70 150 92T320 78V140H0Z" fill="#9dbb8b"/><path d="M0 112Q90 98 190 110T320 104V150H0Z" fill="#86a877"/><path d="M12 98V78L22 68L32 78V98ZM32 98V84H58V98Z" fill="#c9b99c"/><path d="M32 84L37 76H58L62 84Z" fill="#8f6a52"/>${tree(80, 104, 0.8)}${tree(296, 104, 0.9)}
    <path d="M0 126Q110 116 210 122T320 118V250H0Z" fill="#8a6446"/><path d="M0 158Q110 150 210 158T320 152V250H0Z" fill="#76533a"/>
    ${horse(218, 134, 0.78, '#8f7a68', '#6b594b')}${at(216, 96, 0, 0.82, kid(0, 0, 1, { top: '#4f7fa8', bottom: '#6b5a4c', armN: [[0, -13], [6, -8], [12, -9]], legN: [[0, 0], [6, 6], [4, 15]], legF: [[0, 0], [5, 6], [3, 14]] }) + at(1, -25, 0, 1, HAT.top))}
    ${man(36, 164, 1.1, { hat: 'straw', top: '#6f8f78', bottom: '#5a4a3c', coat: '#577460', legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], extra: '<path d="M10 -26L13 0" stroke="#6b4c36" stroke-width="2"/>' })}
    ${horse(256, 203, 1.02, '#8a5a3c', '#66402a')}${horse(216, 206, 1.05)}<path d="M160 180H262" stroke="#3a3027" stroke-width="2.500"/>
    ${at(159, 143, 0, 1.05, kid(0, 0, 1, { top: '#5f6f7f', bottom: '#4a4038', armN: [[0, -13], [7, -9], [13, -11]], legN: [[0, 0], [8, 2], [9, 12]], legF: [[0, 0], [7, 2], [8, 12]] }) + at(1, -25, 0, 1, HAT.top))}${coach(112, 206, 1.28)}<path d="M173 131Q210 150 252 146" stroke="#3a3027" stroke-width="1.500" fill="none"/>
    <path d="M66 208q8 -10 20 -8t24 2 30 0 24 6v6H66ZM184 208q10 -8 22 -4t30 0 30 -2 30 6v6H184Z" fill="#8f694a"/>${spray([[78, 200, -16, 12], [72, 204, -22, 7], [132, 202, -9, 11]], 4, '#a57c5a')}<path d="M12 210q10 -5 22 0q-10 5 -22 0z" fill="#a9bcc0"/>
    ${tg(38, 190, 'あるく', 39, 152, 13)}${tg(286, 60, 'うま', 252, 92, 13)}${tg(94, 92, 'のりあいばしゃ', 92, 140, 13)}
    ${band(250, 214, 'とても おそく、どろだらけ', '#4a3527', 16)}`);

  add('rd-hist-babylon', '320 250', 'こだいバビロンの「ぎょうれつのみち」は、やいたれんがといしを、れきせい（てんねんのアスファルト）のモルタルでしきならべた', `
    ${bg(250, '#f2dfb8')}${sun(286, 26, 13)}
    <path d="M0 110V50h8v-8h10v8h10v-8h10v8h10v-8h10v8h10v-8h10v8h10V34h8v-8h9v8h9v-8h9v8h9v-8h9v8H196V26h9v8h9v-8h9v8h9v-8h9v8H250V50h8v-8h10v8h10v-8h10v8h10v-8h10v8H320V110Z" fill="#3f78a6"/><path d="M96 34H124V110H96ZM196 34H224V110H196Z" fill="#5f97c4"/><path d="M0 58H96V63H0ZM224 58H320V63H224Z" fill="#e5b844"/><path d="M96 44H250V48H96Z" fill="#e5b844"/><path d="M138 110V78Q160 50 182 78V110Z" fill="#2c4f6e"/><path d="M146 110V82Q160 62 174 82V110Z" fill="#f2dfb8"/>
    ${[22, 62, 248, 288].map(x => at(x, 92, 0, x < 160 ? 1 : -1, '<path d="M-12 0V-8Q-12 -12 -8 -12H5L9 -17Q15 -17 15 -11L10 -7V0H7V-6H-7V0Z" fill="#e8cf8f"/>').replace('scale(-1)', 'scale(-1 1)')).join('')}
    <path d="M0 106H320V150H0Z" fill="#d8bd8d"/><path d="M130 106H190L300 150H20Z" fill="#c9b99c"/>
    ${man(54, 150, 1.2, { skin: '#d9a77c', hair: '#3f342c', beard: '#3f342c', top: '#fbf1d9', bottom: '#d9a77c', coat: '#e6d3a8', armN: [[0, -13], [7, -8], [13, -6]], legN: [[1, 0], [3, 9], [3, 17]] })}<path d="M62 112h22v8h-22z" fill="#c9764a"/><path d="M62 112h22v2.500h-22z" fill="#dd9468"/>
    ${man(256, 150, 1.2, { flip: -1, skin: '#c98f64', hair: '#3f342c', beard: '#3f342c', top: '#c9634e', bottom: '#c98f64', coat: '#a84c39', armN: [[0, -13], [7, -7], [13, -4]] })}<path d="M224 118h18l-3 16h-12z" fill="#8a5f42"/><ellipse cx="233" cy="118" rx="9" ry="2.600" fill="${BLK}"/><path d="M225 120Q222 132 224 150" stroke="${BLK}" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${box(0, 148, 320, 62, '#26282a')}${[[-20, 60], [44, 56], [104, 66], [174, 58], [236, 64], [304, 40]].map(([x, w], i) => box(x, 150, w, 17, i % 2 ? '#cbbfa8' : '#d9cfba') + box(x, 150, w, 4, '#ece4d2') + box(x, 164, w, 3, '#ab9f88')).join('')}
    ${[172, 191].map((y, r) => [...Array(9)].map((_, i) => { const x = i * 40 - 30 + r * 20, c = (i + r) % 3; return box(x, y, 35, 14, ['#c9764a', '#b9643c', '#d38558'][c]) + box(x, y, 35, 3, '#e2a47a'); }).join('')).join('')}
    ${tg(100, 130, 'いし', 138, 157, 13)}${tg(56, 186, 'やいた れんが', 122, 178, 13)}${tg(226, 186, 'くろい れきせい', 168.5, 182, 13)}
    ${band(250, 210, 'てんねんの アスファルトで しきならべる', '#4a3a2e', 15)}`);

  {
    const p = PV(150, 74, 158);
    const pr = (u, t) => { const y = 82 + (150 - 82) * Math.pow(t, 1.7); return [p.p(24 + u * 272, y), y]; };
    add('rd-hist-appia', '320 262', 'きげんぜん312ねん、ローマのアッピアかいどう。せっかいのモルタルでかためたいしのどだいのうえに、ようがんのいしをすきまなくならべた', `
    ${bg(262, '#cfe5ec')}${cloud(250, 50, 0.8)}<path d="M0 84Q80 70 160 80T320 74V160H0Z" fill="#b5c79a"/>
    <path d="M0 58H92V64H0ZM4 64h6v18h-6zM22 64h6v18h-6zM40 64h6v17h-6zM58 64h6v16h-6zM76 64h6v15h-6z" fill="#d3b58e"/>${[[196, 86, 0.7], [232, 98, 1], [284, 122, 1.45]].map(([x, y, s]) => at(x, y, 0, s, '<path d="M-2 0V-32H2V0Z" fill="#8a6449"/><path d="M-20 -30Q-18 -42 0 -43T20 -30Q0 -26 -20 -30Z" fill="#4a8367"/><path d="M-15 -35Q-8 -41 4 -40" stroke="#8cc0a4" stroke-width="3" fill="none" stroke-linecap="round"/>')).join('')}
    <path d="M${p.p(24, 82)} 82H${p.p(296, 82)}L${p.p(296, 152)} 152H${p.p(24, 152)}Z" fill="#48504f"/>${paving(7, 7, pr, ['#8f9896', '#a3aba6', '#7d8785'], 3)}
    ${shadow(144, 122, 12, 2)}${man(144, 123, 0.95, { top: '#c9634e', bottom: '#f3cfae', coat: '#fbf1d9', armN: [[0, -13], [5, -7], [10, -12]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], extra: '<path d="M11 -45V0" stroke="#6b4c36" stroke-width="2"/>' })}
    ${box(0, 150, 320, 76, '#a9855f')}<path d="M36 151H284V218H36Z" fill="#efe6d2"/>
    ${[36, 66, 104, 134, 170, 204, 232, 262].map((x, i, a) => { const w = (a[i + 1] || 285) - x - 2; return `<path d="M${x} 151h${w}l-3 15h${-w + 7}z" fill="${['#7d8785', '#8f9896', '#6d7776'][i % 3]}"/><path d="M${x} 151h${w}l-1 4h${-w + 2}z" fill="#b5bcb7"/>`; }).join('')}
    ${[38, 88, 138, 188, 236].map((x, i) => box(x, 182, 45, 34, i % 2 ? '#b3a994' : '#c1b7a1') + box(x, 182, 45, 5, '#d8cfba') + box(x, 211, 45, 5, '#968c78')).join('')}
    ${tg(58, 128, 'ようがんの いし', 84, 157, 12.5)}${tg(222, 174, 'せっかいの モルタル', 135, 176, 12.5)}${tg(160, 199, 'おもい いしの どだい', null, null, 12.5)}
    ${yr(126, 22, 'まえ 312ねん アッピアかいどう', 14.5)}
    ${band(262, 224, 'ローマから カプアまで 212キロ', '#6b5236', 16)}`);
  }

  {
    const c = (x, y0, k = 0.0013) => y0 + (x - 160) * (x - 160) * k, arc = (y0, a = 20, b = 300) => `M${a} ${n1(c(a, y0))}Q160 ${n1(2 * y0 - c(a, y0))} ${b} ${n1(c(b, y0))}`;
    add('rd-hist-telford', '320 250', 'テルフォードは、みちのどだいのまんなかをたかくしてみずがながれるようにし、おおきないしのうえにちいさないしをかみあわせてかさねた', `
    ${bg(250, '#cbdde2')}${cloud(60, 30, 1.2, '#a9bcc4')}${cloud(250, 26, 1.3, '#a9bcc4')}<path d="M0 112Q60 74 130 96T320 86V160H0Z" fill="#a3bf93"/>${tree(24, 120, 1.1)}${tree(300, 122, 1)}
    <path d="M0 132H20L300 132H320V250H0Z" fill="${SOIL}"/><path d="M0 128H22V136H0ZM298 128H320V136H298Z" fill="#86a877"/>
    <path d="${arc(108)}V186H20Z" fill="#dcd0b8"/>${pack(20, 104, 280, 46, 3, 5, 230, ['#a9aeb0', '#bdb7a8', '#8d9599'], 7, (x, y, r) => y - r > c(x, 109) && y + r < c(x, 132))}
    ${[...Array(12)].map((_, i) => { const x = 22 + i * 23.2, a = c(x, 133), b = c(x + 21, 133), t = i % 3; return `<path d="M${n1(x)} ${n1(a + 3)}L${n1(x + 5)} ${n1(Math.min(a, b))}L${n1(x + 17)} ${n1(Math.min(a, b) + 1)}L${n1(x + 21)} ${n1(b + 4)}V${n1(b + 32)}H${n1(x)}Z" fill="${['#8a9698', '#9da5a6', '#7a8789'][t]}"/><path d="M${n1(x + 4)} ${n1(a + 8)}v16" stroke="#c9d0cf" stroke-width="2.500" stroke-linecap="round"/>`; }).join('')}
    <path d="${arc(164.500)}V214H20Z" fill="${SOIL}"/><path d="${arc(166)}" stroke="#8d6646" stroke-width="3" fill="none"/>
    ${rain([[104, 52], [126, 72], [196, 56], [218, 78], [160, 40], [40, 66], [284, 60], [262, 84], [70, 80]])}
    ${man(142, 110, 1.05, { hat: 'top', top: '#4f6f8c', bottom: '#5a4a3c', coat: '#3f5a73', hair: '#8a7a69', armN: [[0, -13], [6, -14], [13, -17]] })}${man(186, 111, 1, { flip: -1, hat: 'cap', top: '#c9a27c', bottom: '#6b5a4c', armN: [[0, -13], [7, -8], [10, -2]], extra: '<path d="M10 -36V-2" stroke="#8a5f42" stroke-width="2.500"/><path d="M6 -3h8v6h-8z" fill="#74848c"/>' })}
    ${going(116, 103, 44, 115, BLU, 5.5)}${going(212, 105, 276, 115, BLU, 5.5)}
    ${tg(160, 121, 'ちいさい いし', null, null, 12.5)}${tg(160, 150, 'おおきい いし', null, null, 12.5)}${tg(66, 84, 'みずが ながれる', null, null, 12.5)}${tg(232, 196, 'たかい どだい', 164, 168, 12.5)}
    ${band(250, 212, 'まんなかを たかく', '#5f452f', 16.5)}`);
  }

  {
    const cart = (y, c = '') => `<path d="M34 ${y - 38}H126V${y - 20}H34Z" fill="#a9744a"/><path d="M34 ${y - 38}H126V${y - 33}H34Z" fill="#c9985c"/><path d="M34 ${y - 26}H126V${y - 20}H34Z" fill="#8a5a34"/><path d="M42 ${y - 38}q2 -18 14 -17q4 -8 14 -4q12 -6 18 4q14 -2 14 8q8 0 10 9z" fill="#d8c6a0"/><path d="M70 ${y - 59}q-2 10 4 21M92 ${y - 54}q-6 6 -4 16" stroke="#b39f76" stroke-width="2" fill="none"/>${spw(80, y - 16, 21)}${c}`;
    add('rd-hist-mcadam-idea', '320 250', 'マカダムのかんがえ。おもさをささえるのはもとのつち。いしのふたでみずをとめて、つちをかわかしておけば、どんなおもさでもしずまない', `
    ${bg(250, '#b9c6c8')}${box(160, 0, 160, 250, '#cbdde2')}${cloud(40, 44, 1, '#94a5ab')}${cloud(112, 48, 1.1, '#a3b1b5')}${cloud(206, 44, 1.1, '#a3b1b5')}${cloud(280, 48, 1, '#94a5ab')}
    ${rain([[20, 70], [36, 86], [136, 66], [148, 90], [12, 108], [128, 104]], '#5f94b5')}${rain([[176, 70], [190, 92], [294, 66], [308, 88], [172, 112], [302, 110]], '#5f94b5')}
    ${cart(158)}<path d="M0 132Q40 128 56 134Q62 160 80 160T104 134Q124 128 160 132V216H0Z" fill="#7a563c"/><path d="M0 132Q40 128 56 134L58 141Q40 134 0 138ZM104 134Q124 128 160 132V138Q124 134 102 141Z" fill="#94704f"/>${[[18, 156], [40, 172], [120, 158], [142, 174], [28, 192], [66, 180], [100, 184], [130, 194]].map(([x, y]) => drop(x, y, 4.5, 0, '#6fb0d2')).join('')}<path d="M10 134q10 -4 24 0q-12 5 -24 0zM120 134q12 -5 26 0q-12 5 -26 0z" fill="#93b8c8"/>
    <g transform="translate(160 0)">${cart(119)}<path d="M0 134L20 126Q80 112 140 126L160 134V216H0Z" fill="#c69c6c"/>${dots(4, 146, 152, 58, 26, 8, '#b0855a', 4)}<path d="M14 142L22 127Q80 111 138 127L146 142Q80 128 14 142Z" fill="#dcd0b8"/>${pack(14, 116, 132, 28, 2.4, 4.4, 110, ['#a9aeb0', '#bdb7a8', '#8d9599'], 4, (x, y, r) => y - r > 119 + (x - 80) ** 2 * 0.0023 && y + r < 134.500 + (x - 80) ** 2 * 0.0019)}${going(40, 114, 12, 122, BLU, 4.5)}${going(120, 114, 148, 122, BLU, 4.5)}</g>
    ${bar}${yr(80, 20, 'みずが しみると', 14, '#5f4632')}${yr(240, 20, 'いしの ふた', 14, '#48666a')}
    ${going(80, 164, 80, 186, RED, 6)}${tg(80, 200, 'しずむ', null, null, 13)}${tg(240, 172, 'かわいた つち', null, null, 13)}
    ${box(0, 214, 160, 36, '#5f3b2c')}${box(160, 214, 160, 36, '#3d5f4c')}${bar.replace('v400', 'v250')}${ngm(22, 232)}${ok(182, 232)}${B(90, 237, 'ぬれた つち', WHITE, 14.5)}${B(250, 237, 'しずまない', WHITE, 14.5)}`);
  }

  add('rd-hist-6oz', '320 250', 'マカダムは、みちのいしは1つ6オンス（やく170グラム）をこえないように、どのむきでも1インチ（やく2.5センチ）をこえるいしはがいになる、とかいた', `
    ${bg(250, '#dfe8dc')}<path d="M0 66Q80 48 170 62T320 54V120H0Z" fill="#b5cba4"/>${tree(150, 76, 0.8)}<path d="M0 126L18 108H302L320 126V214H0Z" fill="#b98f63"/><path d="M0 126H320V136H0Z" fill="#8f6a48"/><path d="M0 136H320V214H0Z" fill="#a47b51"/><path d="M18 108H302L305 111H15Z" fill="#d3ab7c"/>
    <path d="M76 116V46h6v70z" fill="#b8893c"/><path d="M56 122Q60 112 79 112T102 122Z" fill="#c99a44"/><path d="M32 48L126 48" stroke="#c99a44" stroke-width="4" stroke-linecap="round"/><circle cx="79" cy="46" r="6" fill="#e5b844"/><path d="M34 48L20 88M34 48L48 88M124 48L110 88M124 48L138 88" stroke="#8a6a3c" stroke-width="1.500"/><path d="M14 88H54Q50 99 34 99T14 88ZM104 88H144Q140 99 124 99T104 88Z" fill="#c99a44"/><path d="M14 88H54L53 91H15ZM104 88H144L143 91H105Z" fill="#edd08a"/>
    <path d="M22 87L20 74L28 65L41 66L48 76L45 87Z" fill="#9da5a6"/><path d="M20 74L28 65L41 66L36 74Z" fill="#c9d0cf"/><path d="M36 74L41 66L48 76L45 87L38 87Z" fill="#7a8789"/><path d="M113 88V72H135V88Z" fill="#74848c"/><path d="M113 72H135V76H113Z" fill="#aab6bc"/><path d="M120 72v-5h8v5z" fill="#74848c"/>
    ${tg(124, 26, '6オンス', 124, 80, 13)}
    <path d="M176 112H306V122H176Z" fill="#f2dfae"/><path d="M190 112v6M224 112v6M258 112v6M292 112v6" stroke="${INK}" stroke-width="1.600"/><path d="M207 112v4M241 112v4M275 112v4" stroke="${INK}" stroke-width="1"/>
    <path d="M193 111L191 98L198 86L212 83L222 93L222 108L216 111Z" fill="#a9aeb0"/><path d="M191 98L198 86L212 83L208 95Z" fill="#ccd2d1"/><path d="M208 95L212 83L222 93V108L216 111H211Z" fill="#868f92"/>
    <path d="M238 111L234 90L246 72L268 66L288 78L292 98L284 111Z" fill="#a9aeb0"/><path d="M234 90L246 72L268 66L260 86Z" fill="#ccd2d1"/><path d="M260 86L268 66L288 78L292 98L284 111H266Z" fill="#868f92"/>
    <path d="M190 74V80M224 74V80" stroke="${INK}" stroke-width="1.600"/><path d="M191 77H223" stroke="${INK}" stroke-width="1.600"/>${tg(207, 58, '1インチ', 207, 77, 13)}${ngm(286, 64, 14)}${ok(182, 98, 9)}
    ${B(80, 160, '1つ 6オンス まで', WHITE, 14.5)}${T(80, 181, '（やく 170グラム）', 13, WHITE)}${B(240, 160, '1インチを こえたら だめ', WHITE, 12.8)}${T(240, 181, '（やく 2.5センチ）', 13, WHITE)}<path d="M160 146v44" stroke="#d3ab7c" stroke-width="2"/>
    ${band(250, 204, '', '#48555c')}${pack(0, 206, 320, 44, 5, 7, 0, GR, 3)}${B(160, 233, 'おなじ ちいささの いしが かみあう', WHITE, 15.5)}`);

  add('rd-hist-macadam-name', '320 250', 'ちいさなくだいたいしをそうにしておしかためたみちは、なまえをとって「マカダム」とよばれた。いまのどうろのろばんにもおなじかんがえがいきている', `
    ${bg(250, '#efe0c2')}${box(160, 0, 160, 250, '#cfe5ec')}<path d="M0 92Q40 72 90 84T160 76V130H0Z" fill="#b9bf92"/>${tree(24, 122, 1.1)}${tree(146, 122, 0.8)}<path d="M160 122V74H186V58H214V84H240V66H268V92H292V76H320V122Z" fill="#b3cbd6"/><path d="M166 80h6M176 80h6M192 66h6M202 66h6M192 76h6M202 76h6M246 74h6M256 74h6M246 84h6M298 84h6M308 84h6" stroke="#dcebee" stroke-width="4"/>
    ${horse(116, 121, 0.72)}${coach(56, 122, 0.8)}<path d="M84 104H112" stroke="#3a3027" stroke-width="2"/>${car(238, 124, 1.15, '#5f97c4', '#3f78a6')}
    ${box(0, 120, 160, 52, '#dcd0b8')}${pack(0, 121, 160, 50, 3.6, 5.4, 170, ['#a9aeb0', '#bdb7a8', '#8d9599'], 5)}${box(160, 121, 160, 14, '#3b4347')}${dots(162, 124, 156, 9, 36, 5, '#8d9599', 2.6)}${box(160, 135, 160, 37, '#ddd3bf')}${pack(160, 135, 160, 37, 3.6, 5.4, 125, ['#a9aeb0', '#bdb7a8', '#8d9599'], 9)}
    ${box(0, 172, 320, 78, SOIL)}${bar}${yr(80, 24, 'マカダム', 15)}${yr(240, 24, 'いまの どうろ', 15, '#48666a')}
    ${tg(80, 192, 'くだいた いしの そう', 80, 150, 12)}${tg(240, 192, 'ろばんも くだいた いし', 240, 156, 12)}
    ${band(250, 210, 'おなじ かんがえ', '#5f452f', 17)}`);

  add('rd-hist-desmedt', '320 250', '1870ねん、デスメットがアメリカのニューアークのとおりに、アメリカでさいしょのアスファルトほそうをしいた。トリニダードのアスファルトのみずうみのアスファルトをつかった', `
    ${bg(250, '#f6dcb4')}${box(136, 0, 184, 250, '#cfe5ec')}
    <path d="M0 104Q30 84 66 96T136 88V130H0Z" fill="#7fab6c"/>${[[14, 118, 1], [118, 114, 0.9]].map(([x, y, s]) => at(x, y, 0, s, '<path d="M-2 0Q0 -20 4 -34L7 -34Q4 -18 3 0Z" fill="#a9834f"/><path d="M5 -34Q-8 -44 -14 -30Q-4 -36 5 -34Q-2 -50 -12 -46Q-2 -44 5 -34Q10 -50 20 -44Q10 -42 5 -34Q18 -40 22 -26Q14 -34 5 -34Z" fill="#4f8f6b"/>')).join('')}
    <path d="M0 116H136V214H0Z" fill="#c9a76c"/><path d="M4 160Q2 124 70 122T134 158Q132 200 66 200T4 160Z" fill="#26282a"/><path d="M14 150Q24 130 68 129T122 146Q98 136 66 138T14 150Z" fill="#4a5257"/><path d="M36 168q14 -7 30 0M80 180q14 -6 28 0M88 154q10 -5 20 0" stroke="#5d666b" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${man(52, 172, 1.05, { hat: 'straw', skin: '#c98f64', top: '#fbf1d9', bottom: '#6b5a4c', armN: [[0, -13], [7, -7], [13, -3]], extra: '<path d="M4 -34L22 -8" stroke="#8a5f42" stroke-width="2.500"/><path d="M19 -10l8 6l-6 6l-6 -8z" fill="#74848c"/>' })}<path d="M78 172l6 -9 12 -1 7 10zM92 173l4 -7 11 1 4 6z" fill="#4a5257"/><path d="M84 163l12 -1 2 4h-14z" fill="#7a868c"/>
    <path d="M166 122V74H296V122Z" fill="#d9c4a2"/><path d="M160 74L231 46L302 74Z" fill="#b99b76"/><path d="M220 46V30H242V46L231 50Z" fill="#c9b18c"/><path d="M216 30L231 14L246 30Z" fill="#5f7f78"/><path d="M174 80h7v42h-7zM196 80h7v42h-7zM260 80h7v42h-7zM282 80h7v42h-7z" fill="#f3e6d6"/><path d="M220 122V94Q231 82 242 94V122Z" fill="#8a5f42"/><path d="M184 86h8v14h-8zM206 86h8v14h-8zM248 86h8v14h-8zM270 86h8v14h-8z" fill="#8fb0c0"/>
    <path d="M136 122H320V214H136Z" fill="#c4b79c"/><path d="M136 164H320V214H136Z" fill="#b39c78"/><path d="M136 164H258L250 214H136Z" fill="#33393c"/><path d="M136 164H258L257 169H136Z" fill="#69757c"/>${dots(140, 172, 108, 38, 40, 6, '#5d666b', 3)}
    ${man(196, 172, 1.2, { hat: 'bowl', beard: '#6b4a35', top: '#4f6f8c', bottom: '#48424a', coat: '#3f5a73', armN: [[0, -13], [7, -12], [13, -15]] })}${man(290, 184, 1.2, { flip: -1, hat: 'cap', top: '#c9634e', bottom: '#5a4a3c', armN: [[0, -13], [7, -7], [13, -5]], extra: '<path d="M4 -36L30 -2" stroke="#8a5f42" stroke-width="2.500"/><path d="M26 -4h12v4h-12z" fill="#74848c"/>' })}<path d="M232 190q10 -14 24 -4q8 -2 10 6z" fill="#26282a"/>
    <path d="M134.500 0h3v214h-3z" fill="${WHITE}"/><circle cx="136" cy="160" r="16" fill="${WHITE}"/>${going(126, 160, 147, 160, '#d9753f', 6)}
    ${T(68, 24, 'トリニダードの', 13)}${T(68, 42, 'アスファルトの', 13)}${T(68, 60, 'みずうみ', 13)}${tg(184, 198, 'デスメット', 197, 154, 12.5)}${yr(177, 22, '1870ねん', 13)}
    ${band(250, 212, 'ニューアークで アメリカ さいしょの ほそう', '#48555c', 14.5)}`);

  // ========== くろい みちへ ==========
  {
    // まえの わが 大きい むかしの じてんしゃ（右むき）
    const wh = (x, y, r) => `<path d="${[0, 1, 2, 3, 4, 5].map(i => { const a = i * 0.524, p = n1(Math.cos(a) * r), q = n1(Math.sin(a) * r); return `M${n1(x - p)} ${n1(y - q)}L${n1(x + p)} ${n1(y + q)}`; }).join('')}" stroke="#9aa8af" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2f3336" stroke-width="3"/>`;
    const penny = (x, y, s, o) => at(x, y, 0, s, `${wh(8, -26, 25)}${wh(-29, -9, 8)}<path d="M-29 -9Q-28 -46 2 -55L8 -26M2 -55L5 -62H12" stroke="#5d4a3c" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M-10 -56h13v3.500h-13z" fill="#4a3527"/>${at(-3, -58, 8, 0.95, kid(0, 0, 1, { bottom: '#5a4a3c', armN: [[0, -13], [7, -9], [13, -6]], legN: [[0, 0], [9, 9], [10, 23]], legF: [[0, 0], [10, 14], [13, 31]], ...o }) + at(1, -25, 0, 1, HAT[o.hat]))}`);
    add('rd-hist-bicycle', '320 250', '1880ねん、アメリカの31のじてんしゃクラブがあつまってアメリカじてんしゃれんめいをつくり、いいみちをもとめた', `
    ${bg(250, '#cfe5ec')}${cloud(286, 66, 0.9)}${cloud(28, 64, 0.8)}<path d="M0 126Q70 104 150 120T320 110V180H0Z" fill="#b5c79a"/><path d="M254 124V100L272 88L290 100V124Z" fill="#c0563f"/><path d="M250 102L272 86L294 102L291 105L272 91L253 105Z" fill="#8f3b30"/><path d="M265 124V108H279V124Z" fill="#fbf1d9"/><path d="M0 142h320M10 134v18M50 134v18M90 134v18M250 134v18M290 134v18" stroke="#a9834f" stroke-width="3"/>
    <path d="M0 160Q160 150 320 158V214H0Z" fill="#a47b51"/><path d="M0 186Q160 178 320 184V214H0Z" fill="#8a6446"/><path d="M18 178q16 -7 34 0q-14 8 -34 0zM232 200q18 -7 40 0q-18 8 -40 0zM118 172q12 -5 26 0q-12 5 -26 0z" fill="#6b4a33"/><path d="M24 177q12 -4 22 0q-10 4 -22 0zM240 199q14 -4 26 0q-14 5 -26 0z" fill="#93b8c8"/>${dots(0, 164, 320, 46, 34, 5, '#c9a27c', 4)}
    <path d="M52 34V108M268 34V122" stroke="#8a5f42" stroke-width="3.500" stroke-linecap="round"/>
    ${[[60, 192, '#c9634e', 'cap'], [160, 200, '#5f9f7f', 'bowl'], [262, 192, '#5f97c4', 'straw']].map(([x, y, c, hat]) => shadow(x - 2, y, 30, 3) + penny(x, y, 0.98, { top: c, hat, happy: true })).join('')}
    <path d="M50 16Q160 28 270 16V52Q160 64 50 52Z" fill="#fbf1d9"/><path d="M50 46Q160 58 270 46V52Q160 64 50 52Z" fill="#e6d3a8"/><path d="M50 16Q160 28 270 16V20Q160 32 50 20Z" fill="#c9634e"/>${B(160, 48, 'いい みちを！', '#8f3b30', 19)}
    ${tg(160, 74, '31の じてんしゃクラブ', null, null, 12.5)}
    ${band(250, 212, '1880ねん アメリカじてんしゃれんめい', '#5f452f', 15.5)}`);
  }

  // たる（ねかせた むき）
  const barrel = (x, y, s, r = 0) => at(x, y, r, s, '<path d="M-20 -16Q0 -23 20 -16V16Q0 23 -20 16Z" fill="#9a6a44"/><path d="M-20 -16Q0 -23 20 -16V-6Q0 -12 -20 -6Z" fill="#b98457"/><path d="M-20 6Q0 12 20 6V16Q0 23 -20 16Z" fill="#7a5032"/><path d="M-13 -18.500v37M13 -18.500v37" stroke="#5d6c75" stroke-width="3.500"/>');
  add('rd-hist-hooley', '320 250', '1902ねん、イギリスのどうろぎしフーリーが、くだいたこうさいやいしをタールでつつむほうほうのとっきょをとり、ターマックとなづけた', `
    ${bg(250, '#e2d3ba')}<path d="M0 0H320V10H0Z" fill="#c9b48f"/><path d="M0 40H320M0 76H320M0 112H320M40 10V40M120 10V40M200 10V40M280 10V40M80 40V76M160 40V76M240 40V76M40 76V112M120 76V112M200 76V112M280 76V112" stroke="#d4c2a2" stroke-width="2.500"/><path d="M0 146H320V250H0Z" fill="#a98a63"/><path d="M0 146H320V151H0Z" fill="#8f7250"/>
    ${pack(14, 92, 92, 78, 6, 9.5, 60, ['#a9aeb0', '#bdb7a8', '#8d9599', '#8c7f86'], 5, (x, y, r) => y - r > 92 + Math.abs(x - 60) * 1.25)}
    ${B(119, 156, '＋', INK, 24)}${shadow(160, 174, 30, 5, 0.25)}<path d="M136 112Q133 142 138 172H182Q187 142 184 112Z" fill="#8a5f42"/><path d="M136 112Q133 142 138 172H148Q144 142 146 112Z" fill="#a9764f"/><path d="M135 122H185V127H135ZM136 156H184V161H136Z" fill="#5d6c75"/><ellipse cx="160" cy="112" rx="24" ry="7" fill="#6b4a33"/><ellipse cx="160" cy="113" rx="20" ry="5" fill="#1f2123"/><path d="M168 114Q176 118 174 128T178 146Q178 151 174 150T170 136 164 117Z" fill="#1f2123"/><path d="M150 112q6 -2 12 0" stroke="#69757c" stroke-width="2" stroke-linecap="round"/>
    ${going(192, 152, 216, 152, '#d9753f', 7)}
    ${pack(222, 126, 90, 48, 9, 13, 14, ['#26282a', '#33393c', '#3e4549'], 8, (x, y, r) => y - r > 124 + Math.abs(x - 267) * 0.7)}
    ${man(262, 131, 1.4, { flip: -1, hat: 'bowl', beard: '#6b4a35', top: '#5f6f7f', bottom: '#48424a', coat: '#48555c', armN: [[0, -13], [7, -12], [13, -18]] })}<path d="M182 60L238 52L242 84L186 92Z" fill="#fbf1d9"/><path d="M182 60L238 52L239 57L183 65Z" fill="#e6d3a8"/><path d="M190 81l20 -3M190 87l14 -2" stroke="#a9977a" stroke-width="2"/><circle cx="232" cy="83" r="5" fill="${RED}"/><g transform="rotate(-8 212 72)">${T(210, 74.500, 'とっきょ', 12)}</g>
    ${tg(266, 36, 'フーリー', null, null, 12.5)}${tg(86, 192, 'くだいた こうさいや いし', 60, 146, 12)}${tg(148, 86, 'タール', 154, 112, 12.5)}${tg(268, 190, 'ターマック', 268, 158, 13)}
    ${band(250, 208, '1902ねん フーリーの とっきょ', '#48555c', 16)}`);

  {
    // まるい 顔：正面。(x, y) が 顔の まんなか
    const pic = (x, y, bgc, hair, top, neck, extra = '', mouth = true) => `<g transform="translate(${x} ${y})"><circle r="26" fill="${bgc}"/><path d="M-21 15Q-18 9 -8 8H8Q18 9 21 15A26 26 0 0 1 -21 15Z" fill="${top}"/>${neck}<circle cy="-2" r="13.500" fill="#f3cfae"/><path d="M-14 -1C-15.500 -13 -9 -18 0 -18S15.500 -13 14 -1C12 -7 8 -9 2 -9C-4 -8.500 -10.500 -8 -14 -1Z" fill="${hair}"/><path d="M-4.800 -1h.1M4.800 -1h.1" stroke="${INK}" stroke-width="3.200" stroke-linecap="round"/><path d="M-8.300 3h.1M8.300 3h.1" stroke="#e3aab2" stroke-width="4.600" stroke-linecap="round"/>${mouth ? `<path d="M-3 4Q0 6.500 3 4" stroke="${INK}" stroke-width="1.400" fill="none" stroke-linecap="round"/>` : ''}${extra}<circle r="26" fill="none" stroke="${WHITE}" stroke-width="2.500"/></g>`;
    const collar = '<path d="M-6 8L0 19L6 8Z" fill="#fffdf8"/><path d="M-1.500 13h3l1 9h-5z" fill="#48424a"/>', kim = '<path d="M-8 8L1 22L8 8L4 8L0 14L-4 8Z" fill="#fffdf8"/>';
    const mus = c => `<path d="M0 2.500Q-7 2 -9 6Q-3 7 0 4.500Q3 7 9 6Q7 2 0 2.500Z" fill="${c}"/>`;
    const H = 66, rows = [
      ['まえ312', '#e3cf9f', 'アッピウス', 'いしを かさねた かいどう', y => pic(106, y, '#f0dcae', '#6b4a35', '#fbf1d9', '<path d="M-14 26L-10 11Q0 8 9 8L16 12L-4 26Z" fill="#c9634e"/>', '<path d="M-13.500 -7Q-15 -14 -7 -17M13.500 -7Q15 -14 7 -17" stroke="#5f9f7f" stroke-width="4" fill="none" stroke-linecap="round"/>')],
      ['1815ごろ', '#b5cba4', 'マカダム', 'ちいさな いしの そう', y => pic(106, y, '#d5e2c4', '#b7b1a6', '#4f6f8c', collar)],
      ['1870', '#c8bba4', 'デスメット', 'てんねんアスファルトの ほそう', y => pic(106, y, '#e8dfcd', '#6b4a35', '#5a4a3c', collar, '<path d="M-13.500 0Q-14 15 0 15T13.500 0Q10 6 5 5Q0 1 -5 5Q-10 6 -13.500 0Z" fill="#6b4a35"/><path d="M-2.500 7.500Q0 9 2.500 7.500" stroke="#c98a78" stroke-width="1.500" fill="none"/>', false)],
      ['1878', '#a9cdd6', 'ゆりきみまさ・くろさわりはち', 'にっぽん さいしょの ほそう', y => at(100, y, 0, 0.8, pic(0, 0, '#cfe5ec', '#3f342c', '#48424a', kim, mus('#3f342c'), false)) + at(127, y, 0, 0.8, pic(0, 0, '#dcebee', '#3f342c', '#5f7f9f', kim))],
      ['1902', '#a9b2b6', 'フーリー', 'タールで いしを かためる', y => pic(106, y, '#d8dedf', '#5a4334', '#48555c', collar, mus('#5a4334') + '<path d="M-14 -9Q-14 -23 0 -23T14 -9Z" fill="#4a4038"/><path d="M-19 -11H19V-7H-19Z" fill="#36302a"/>', false)]];
    const surf = [
      y => paving(9, 1, (u, t) => [u * 320, y + H - 13 + t * 13], ['#8f9896', '#a3aba6', '#7d8785'], 4).replace(/^/, box(0, y + H - 13, 320, 13, '#efe6d2')),
      y => box(0, y + H - 13, 320, 13, '#dcd0b8') + pack(0, y + H - 13, 320, 13, 3.6, 5, 70, ['#a9aeb0', '#bdb7a8', '#8d9599'], 5),
      y => box(0, y + H - 13, 320, 13, '#33393c') + box(0, y + H - 13, 320, 3, '#69757c'),
      y => box(0, y + H - 13, 320, 13, '#33393c') + box(0, y + H - 13, 320, 3, '#69757c'),
      y => box(0, y + H - 13, 320, 13, '#26282a') + dots(0, y + H - 12, 320, 11, 46, 6, '#8d9599', 3.6)];
    add('rd-hist-people', '320 330', 'すこしずついまのみちにしたひとたち。アッピウス、マカダム、デスメット、ゆりきみまさとくろさわりはち、フーリー', rows.map(([yy, c, nm, tx, f], i) => { const y = i * H, x = i === 3 ? 151 : 139; return box(0, y, 320, H, c) + surf[i](y) + f(y + 28) + yr(41, y + 27, yy, 12) + T(x, y + 24, nm, i === 3 ? 11.5 : 14.5, INK, 'start', 700) + T(x, y + 44, tx, 11.8, INK, 'start'); }).join(''));
  }

  add('rd-hist-tar-legend', '320 250', 'いいつたえ。1901ねん、みちにタールのたるがおちてわれ、だれかがこうさいをまいた。そこだけかたくなっていた', `
    ${bg(250, '#ecd9b4')}${sun(276, 34, 13)}${cloud(188, 34, 0.9, '#f8ecd2')}<path d="M0 104Q80 82 170 98T320 90V160H0Z" fill="#bfb983"/><path d="M0 118Q100 106 200 116T320 110V170H0Z" fill="#a9ab74"/>${tree(20, 122, 1, '#7f9a66')}${tree(300, 116, 1.1, '#7f9a66')}
    <path d="M0 134Q160 126 320 132V214H0Z" fill="#d3b07c"/><path d="M0 134Q160 126 320 132V137Q160 131 0 139Z" fill="#b8955e"/>${dots(0, 144, 320, 66, 40, 3, '#b8955e', 4)}
    <path d="M66 160Q90 144 140 148T216 156Q246 170 214 186Q160 202 108 192Q58 186 66 160Z" fill="#26282a"/><path d="M76 162Q96 150 138 152T200 158Q150 154 110 160T76 162Z" fill="#4a5257"/>${pack(112, 154, 116, 34, 3.4, 5.6, 85, ['#9aa3a8', '#b3aeb0', '#827b84'], 6, (x, y, r) => ((x - 170) / 56) ** 2 + ((y - 172) / 17) ** 2 < 1)}
    ${barrel(66, 148, 1.15, -12)}<path d="M84 128L92 138L86 144L94 150L88 158L92 164Q92 146 84 128Z" fill="#26282a"/><path d="M88 156Q104 154 110 166T88 172Q78 166 88 156Z" fill="#26282a"/><path d="M96 134l12 -7 3 5 -12 7zM98 146l14 1 -1 5 -13 -1z" fill="#9a6a44"/>
    ${shadow(262, 187, 18, 3)}${man(262, 187, 1.7, { flip: -1, hat: 'bowl', beard: '#6b4a35', top: '#5f6f7f', bottom: '#48424a', coat: '#48555c', armN: [[0, -13], [6, -8], [6, -18]] })}
    ${B(222, 100, '？', '#8f3b30', 26)}${tg(66, 96, 'タールの たる', 64, 142, 13)}${tg(150, 122, 'こうさい', 158, 168, 13)}${tg(166, 201, 'ここだけ かたい', 176, 178, 12.5)}
    ${yr(54, 24, '1901ねん', 14.5)}${T(54, 54, '（いいつたえ）', 13)}
    ${band(250, 215, 'こぼれた タールに こうさい？', '#6b4a33', 16)}`);

  add('rd-hist-legend-vs-fact', '320 250', 'いいつたえは、しりょうによってばしょがちがい、ほんとうかうたがうれきしかもいる。たしかなのは1902ねんにだしたとっきょと1903ねんのかいしゃ', `
    ${bg(250, '#d8c9ae')}${box(160, 0, 160, 250, '#d3e2d6')}
    <path d="M26 98C2 98 2 70 22 68C18 44 48 38 58 50C70 34 100 38 104 52C128 44 146 62 136 76C152 88 140 104 122 100Z" fill="${WHITE}"/><circle cx="66" cy="110" r="5" fill="${WHITE}"/><circle cx="72" cy="121" r="3.500" fill="${WHITE}"/>
    ${T(80, 66, 'せいてつじょ？', 13.5)}${T(80, 88, 'ダービー？', 13.5)}
    <path d="M0 188H160V214H0Z" fill="#8a5f42"/><path d="M0 184H160V190H0Z" fill="#b0835a"/>${at(80, 194, 0, 1.55, person(0, 0, 1, { legs: false, hair: '#9a948a', top: '#6b5a70', mouth: 'M-1.800 -26.500H1.800', arm: '<path d="M-6 -21.500L-9 -14L-4 -9M6 -21.500L9.500 -17L7 -25" stroke="#6b5a70" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="-26" r="1.900" fill="#f3cfae"/>' }) + '<circle cx="-3" cy="-30.400" r="2.800" fill="none" stroke="#5d6c75" stroke-width=".8"/><circle cx="3" cy="-30.400" r="2.800" fill="none" stroke="#5d6c75" stroke-width=".8"/>')}
    <path d="M10 180L44 174V186H10ZM44 174L50 180V186H44ZM114 174L150 180V186H114Z" fill="#f3e6d6"/><path d="M14 183h26M118 179l26 4" stroke="#a9977a" stroke-width="1.600"/>
    <path d="M180 48H242V112H180Z" fill="#fbf1d9"/><path d="M180 48H242V53H180Z" fill="#e6d3a8"/><path d="M188 82h40M188 90h46M188 98h26" stroke="#b39f76" stroke-width="2.500"/><circle cx="231" cy="100" r="7" fill="${RED}"/><path d="M227 105l-2 11 6 -3 6 3 -2 -11z" fill="#a4382a"/>${T(211, 72, 'とっきょ', 13)}${yr(281, 80, '1902', 15, '#2f7a5c')}
    <path d="M160 186H320V214H160Z" fill="#8fb583"/><path d="M178 188V140H246V188Z" fill="#c0705a"/><path d="M178 140H188V188H178Z" fill="#d38a72"/><path d="M174 134H250V141H174Z" fill="#8f3b30"/><path d="M232 134V118H242V134Z" fill="#8f3b30"/><path d="M188 160h12v12h-12zM226 160h12v12h-12z" fill="#dcebee"/><path d="M206 162H220V188H206Z" fill="#6b4a33"/><rect x="184" y="144" width="58" height="14" rx="2" fill="#fbf1d9"/>${T(213, 155.5, 'かいしゃ', 11.8)}${yr(281, 164, '1903', 15, '#2f7a5c')}
    ${bar}${yr(80, 20, 'いいつたえ', 14)}${yr(240, 20, 'たしかな こと', 14, '#2f7a5c')}
    ${box(0, 208, 160, 42, '#6b4a33')}${box(160, 208, 160, 42, '#2b5f49')}${T(80, 225, 'ほんとうか', 12.5, WHITE)}${T(80, 242, 'うたがう れきしかも', 12.5, WHITE)}${B(240, 234, 'きろくが ある', WHITE, 14.5)}`);

  // ========== にっぽんの くろい みち ==========
  add('rd-hist-shoheibashi', '320 262', 'にっぽんでさいしょのアスファルトほそうは、とうきょう・かんだのしょうへいばしとされる。あきたのてんねんアスファルトをつかった', `
    ${bg(262, '#cfe5ec')}${cloud(286, 60, 0.7)}<path d="M0 124V104H14L24 92H64L74 104H86V124ZM238 124V104H246L256 92H300L310 104H320V124Z" fill="#6f7b82"/><path d="M0 104H86V124H0ZM238 104H320V124H238Z" fill="#e6d8bd"/><path d="M8 110h14v14H8zM30 110h20v14H30zM60 110h16v14H60zM248 110h16v14h-16zM274 110h24v14h-24z" fill="#8a6a48"/>${tree(104, 122, 0.8)}${tree(224, 122, 0.7)}
    <path d="M0 122H320V214H0Z" fill="#a9c79a"/><path d="M30 152Q160 128 290 152L300 214H20Z" fill="#5f9fc0"/><path d="M44 196q20 -6 40 0M130 204q24 -6 48 0M232 194q20 -6 40 0" stroke="#a9d0de" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 138H36L52 214H0ZM320 138H284L268 214H320Z" fill="#9a9486"/><path d="M0 138H36L38 146H0ZM320 138H284L282 146H320Z" fill="#c1baa8"/>
    <path d="M30 156Q160 116 290 156V172H262Q236 152 214 178H200Q160 140 120 178H106Q84 152 58 172H30Z" fill="#b7b09e"/><path d="M58 172Q84 152 106 178L108 214H98V184Q82 162 60 178ZM262 172Q236 152 214 178L212 214H222V184Q238 162 260 178Z" fill="#8f897b"/><path d="M106 176h14v38h-14zM200 176h14v38h-14z" fill="#a39c8b"/>
    <path d="M0 140H30Q160 102 290 140H320V152H290Q160 114 30 152H0Z" fill="#33393c"/><path d="M0 140H30Q160 102 290 140H320V143H290Q160 105 30 143H0Z" fill="#69757c"/>
    ${edo(120, 126, 0.9, { robe: '#6f8f78', dark: '#577460' })}${edo(196, 125, 0.9, { flip: -1, robe: '#a97a9a', dark: '#875f7c', obi: '#e5b844' })}${man(158, 122, 1, { hat: 'bowl', top: '#4f5d6e', bottom: '#48424a', coat: '#48555c' })}
    <path d="M30 152Q160 114 290 152" stroke="#8a5f42" stroke-width="4" fill="none"/><path d="M40 134V150M70 127V143M100 121V137M130 118V134M160 117V133M190 118V134M220 121V137M250 127V143M280 134V150" stroke="#a9764f" stroke-width="3.500"/><path d="M36 136Q160 98 284 136" stroke="#a9764f" stroke-width="3.500" fill="none"/>
    ${yr(106, 20, '1878ねん しょうへいばし', 14.5)}${tg(74, 48, 'にっぽん さいしょ', null, null, 12)}${tg(160, 192, 'あきたの てんねん アスファルト', 246, 142, 12.5)}
    ${box(0, 212, 320, 50, '#48555c')}<path d="M20 252V234L36 224L52 234V252Z" fill="#c9b48f"/><path d="M16 236L36 222L56 236L53 239L36 227L19 239Z" fill="#8a6a48"/><path d="M36 252Q24 250 27 240Q31 243 32 236Q40 238 40 244Q43 242 43 239Q49 250 36 252Z" fill="#e8743c"/><path d="M36 252Q30 250 33 244Q38 243 40 248Q40 252 36 252Z" fill="#f2cf6b"/>
    ${T(112, 233, 'はくらんかいでは', 12, WHITE)}${T(112, 250, 'かじで しっぱい', 12, WHITE)}${next(172, 238, '#f0a04b')}${B(250, 243, 'よくとし せいこう', WHITE, 13.5)}`);

  add('rd-hist-taisho', '320 250', '1903ねんごろ、とうきょうにじどうしゃがあらわれ、じどうしゃのためのほそうがはじまった。1919ねんからとうきょうやおおさかでアスファルトほそうがほんかくてきになった', `
    ${bg(250, '#f0dfbd')}${box(160, 0, 160, 250, '#cfe5ec')}
    <path d="M0 134V88H8L18 70H70L80 88H88V134ZM96 134V96H104L112 82H150L158 96V134Z" fill="#6f7b82"/><path d="M4 90H84V134H4ZM100 98H160V134H100Z" fill="#dcc9a4"/><path d="M10 100h20v34H10zM38 100h38v20H38zM108 108h18v26h-18zM134 108h20v16h-20z" fill="#8a6a48"/><path d="M42 100v20M48 100v20M54 100v20M60 100v20M66 100v20M72 100v20M14 100v34M20 100v34M26 100v34" stroke="#e6d3a8" stroke-width="2"/>
    <path d="M0 132H160V214H0Z" fill="#d3b07c"/><path d="M0 132H160V138H0Z" fill="#b8955e"/>${dots(0, 142, 160, 66, 60, 5, '#a98d5f', 4)}${dots(0, 142, 160, 66, 30, 9, '#efe0bd', 3)}
    ${edo(30, 152, 0.95, { robe: '#5f7f9f', dark: '#48657f', arm: [[0, -34], [6, -36], [11, -44]] })}
    <path d="M44 176H128V164H112L108 146H96V164H84L82 142H56L52 164H42Z" fill="#b5503e"/><path d="M42 168H128V178H42Z" fill="#8f3b30"/><path d="M58 146H80L82 158H56Z" fill="#6b4a33"/><path d="M96 164L104 140" stroke="#3a3f45" stroke-width="2.500"/><path d="M99 141h10" stroke="#3a3f45" stroke-width="3" stroke-linecap="round"/><circle cx="131" cy="162" r="5" fill="#e5b844"/><circle cx="133" cy="162" r="3" fill="#fbeeb4"/>${at(72, 156, 0, 1, kid(0, 0, 1, { top: '#4f5d6e', bottom: '#48424a', armN: [[0, -13], [10, -9], [28, -13]], legN: [[0, 0], [9, 2], [13, 13]], legF: [[0, 0], [8, 2], [12, 12]] }) + at(1, -25, 0, 1, HAT.cap))}<path d="M44 164H92V176H44Z" fill="#c9634e"/>${spw(58, 180, 14, '#3a3f45', '#c9a566')}${spw(114, 180, 14, '#3a3f45', '#c9a566')}${shadow(86, 195, 44, 3)}
    <path d="M166 134V66H200V134ZM206 134V48H252V134ZM258 134V74H320V134Z" fill="#c4a98c"/><path d="M206 48H252V54H206ZM163 64H203V70H163ZM256 72H320V78H256Z" fill="#8f7a68"/><path d="M172 78h8v12h-8zM186 78h8v12h-8zM172 98h8v12h-8zM186 98h8v12h-8zM213 62h9v14h-9zM236 62h9v14h-9zM213 84h9v14h-9zM236 84h9v14h-9zM266 86h9v14h-9zM282 86h9v14h-9zM298 86h9v14h-9zM266 108h9v14h-9zM298 108h9v14h-9z" fill="#8fb0c0"/><path d="M223 134V110Q229 104 235 110V134Z" fill="#6b4a33"/>
    <path d="M160 132H320V148H160Z" fill="#cfc6b4"/><path d="M160 146H320V150H160Z" fill="#9a9486"/><path d="M160 150H320V214H160Z" fill="#3b4347"/>${dots(164, 154, 152, 52, 44, 7, '#5d666b', 3)}${edo(290, 146, 0.8, { flip: -1, robe: '#a97a9a', dark: '#875f7c', obi: '#e5b844' })}
    ${shadow(236, 197, 46, 4, 0.35)}<path d="M196 186V168H216V146H258V168H274Q280 168 280 174V186Z" fill="#3f78a6"/><path d="M212 142H262V148H212Z" fill="#2c4f6e"/><path d="M220 150h15v16h-15zM240 150h14v16h-14z" fill="#dcebee"/><path d="M196 178H280V187H196Z" fill="#2c5a80"/><circle cx="281" cy="171" r="4" fill="#fbeeb4"/>${[212, 264].map(x => `<circle cx="${x}" cy="186" r="11" fill="#1f2325"/><circle cx="${x}" cy="186" r="6.500" fill="#e5b844"/><circle cx="${x}" cy="186" r="2.500" fill="#1f2325"/>`).join('')}
    ${bar}${yr(80, 20, '1903ねんごろ', 14)}${yr(240, 19, '1919ねんから', 14, '#48666a')}
    ${box(0, 208, 160, 42, '#6b4a33')}${box(160, 208, 160, 42, '#36424a')}${B(80, 234, 'じどうしゃが あらわれる', WHITE, 12.5)}${T(240, 225, 'とうきょう・おおさかで', 12.5, WHITE)}${B(240, 243, 'アスファルト', WHITE, 14)}`);

  {
    const x0 = 28, w = 264, cut = x0 + w * 0.136;
    add('rd-hist-watkins', '320 262', '1956ねん、ワトキンスちょうさだんは「にっぽんのどうろはしんじがたいほどわるい」とかいた。1955ねんのいっぱんこくどうのほそうりつは13.6パーセント', `
    ${bg(262, '#cfe0dc')}<path d="M0 118L40 84L84 112L140 76L200 114L256 90L320 116V160H0Z" fill="#94b0a0"/><path d="M0 116H320V160H0Z" fill="#b5c79a"/><path d="M0 122h60M20 128h80M250 124h70M226 130h80" stroke="#8fb583" stroke-width="3"/>
    <path d="M0 138H320V204H0Z" fill="#a47b51"/><path d="M0 138H320V143H0Z" fill="#8a6446"/><path d="M4 162q24 -9 50 0q-22 9 -50 0zM214 172q26 -9 60 0q-26 10 -60 0zM98 148q14 -5 30 0q-14 6 -30 0z" fill="#7a563c"/><path d="M12 161q18 -5 34 0q-16 6 -34 0zM224 171q22 -6 42 0q-18 7 -42 0z" fill="#9fc0cc"/>${dots(0, 146, 320, 40, 40, 5, '#c9a27c', 4)}
    ${at(208, 166, -5, 1, `<path d="M-46 -12V-38H8V-12Z" fill="#6f8f78"/><path d="M-46 -38H8V-33H-46Z" fill="#8cad94"/><path d="M-30 -38v26M-12 -38v26" stroke="#577460" stroke-width="2.500"/><path d="M11 -10V-44Q11 -48 15 -48H28L36 -30H46Q50 -30 50 -25V-10Z" fill="#5f97c4"/><path d="M11 -17H50V-10H11Z" fill="#3f78a6"/><path d="M17 -43H26L31 -30H17Z" fill="#dcebee"/><circle cx="48" cy="-22" r="3" fill="#fbeeb4"/>${[-30, 34].map(x => `<circle cx="${x}" cy="-8" r="10" fill="#2b2f32"/><circle cx="${x}" cy="-8" r="4.500" fill="#b7bdbf"/>`).join('')}`)}<path d="M164 170q14 -7 30 0t20 0v6h-50zM226 164q14 -5 30 2v6h-30z" fill="#8a6446"/>
    ${man(84, 176, 1.3, { hat: 'bowl', top: '#5f6f7f', bottom: '#48555c', coat: '#4f5d6e', armN: [[0, -13], [6, -9], [12, -12]], extra: '<path d="M10 -36l10 -3 3 10 -10 3z" fill="#fbf1d9"/>' })}${man(44, 178, 1.25, { hat: 'bowl', top: '#8a6a4c', bottom: '#5a4a3c', coat: '#7a5a3e' })}
    <path d="M94 78L88 100L112 78Z" fill="${WHITE}"/><rect x="26" y="34" width="268" height="48" rx="12" fill="${WHITE}"/>${B(160, 54, '「にっぽんの どうろは', INK, 14)}${B(160, 73, 'しんじがたい ほど わるい」', INK, 14)}
    ${yr(160, 17, '1956ねん ワトキンス ちょうさだん', 13.5, '#48666a')}
    ${box(0, 186, 320, 76, '#5f452f')}${T(160, 202, '1955ねん いっぱんこくどうの ほそう', 12.5, WHITE)}
    ${box(x0, 208, w, 26, '#c69c6c')}${dots(cut + 2, 210, w - (cut - x0) - 4, 22, 46, 7, '#a47b51', 4)}<path d="M${x0} 208h${n1(cut - x0)}v26h${-n1(cut - x0)}z" fill="#26282a"/><path d="M${x0 + 3} 221h9m5 0h9m4 0h4" stroke="${WHITE}" stroke-width="2.500"/><path d="M${n1(cut - 1)} 205h2v32h-2z" fill="${WHITE}"/>
    ${T(180, 225.500, 'つちや じゃりの まま', 13.5)}${B(46, 253, '13.6％', '#f2cf6b', 15)}`);
  }

  {
    const r = PV(240, 92, 206), coin = (x, y) => `<ellipse cx="${x}" cy="${y + 3}" rx="11" ry="4.500" fill="#b8893c"/><ellipse cx="${x}" cy="${y}" rx="11" ry="4.500" fill="#f2cf6b"/>`;
    add('rd-hist-meishin', '320 250', '1953ねん、ガソリンのぜいきんをどうろをつくるおかねにあてるしくみができた。1963ねん、めいしんこうそくどうろのあまがさき〜りっとうがかいつうした', `
    ${bg(250, '#f0dfbd')}${box(160, 0, 160, 250, '#cfe5ec')}
    <path d="M8 38H112V56H8Z" fill="#b5503e"/><path d="M8 38H112V41H8Z" fill="#c9634e"/><path d="M92 54h7v60h-7z" fill="#b7ab97"/><path d="M0 112H160V126H0Z" fill="#c9c0ae"/><path d="M0 124H160V208H0Z" fill="#b98f63"/><path d="M0 124H160V129H0Z" fill="#8f897b"/>
    <path d="M22 114V68Q22 64 26 64H46Q50 64 50 68V114Z" fill="#c9634e"/><path d="M42 64H46Q50 64 50 68V114H42Z" fill="#a84c39"/><path d="M27 70h13v11H27z" fill="#fbf1d9"/><path d="M50 76Q60 76 58 92T68 100L74 97" stroke="#3a3f45" stroke-width="3" fill="none" stroke-linecap="round"/>${car(104, 119, 0.92, '#6f8f78', '#577460')}
    ${going(38, 124, 38, 143, '#c9634e', 5.500)}${[[27, 171], [27, 165], [27, 159], [50, 171], [50, 165], [39, 153]].map(c => coin(...c)).join('')}${going(68, 163, 88, 163, '#c9634e', 5.500)}
    <path d="M100 150H160V178H92Z" fill="#33393c"/><path d="M100 150H160V153H99Z" fill="#69757c"/><path d="M118 165h12m8 0h12" stroke="${WHITE}" stroke-width="2.500"/>${man(116, 172, 0.95, { flip: -1, hat: 'cap', top: '#5f97c4', bottom: '#5a4a3c', armN: [[0, -13], [7, -7], [12, -5]], extra: '<path d="M4 -34L20 -2" stroke="#8a5f42" stroke-width="2.500"/><path d="M16 -4h9v4h-9z" fill="#74848c"/>' })}
    ${B(60, 51.5, 'ガソリン', WHITE, 12.5)}${tg(40, 193, 'ぜいきん', null, null, 12.5)}${tg(124, 193, 'どうろ', null, null, 12.5)}
    ${cloud(292, 74, 0.6)}<path d="M160 100Q196 76 236 96T320 84V130H160Z" fill="#8fb583"/><path d="M160 104H320V210H160Z" fill="#a9c79a"/>
    ${r.s(162, 318, 98, 208, '#b7b5aa')}${r.s(167, 235, 98, 208, '#3b4347')}${r.s(245, 313, 98, 208, '#3b4347')}${r.s(236, 244, 98, 208, '#7fa873')}${r.g(200, 202.5, 100, 206, WHITE, 0.24)}${r.g(278, 280.5, 100, 206, WHITE, 0.24)}
    <path d="M178 124V78M302 124V78" stroke="#8a969c" stroke-width="3"/><path d="M172 58H308V82H172Z" fill="#2f7a5c"/><path d="M174.500 60.500H305.500V79.500H174.500Z" fill="none" stroke="${WHITE}" stroke-width="1.300"/>${T(240, 74.500, 'あまがさき〜りっとう', 11.8, WHITE)}
    ${carF(196, 180, 0.86, '#5f97c4', '#3f78a6', true)}${carF(229, 126, 0.3, '#e5b844', '#c99a44', true)}${carF(268, 152, 0.6, '#c9634e', '#a84c39')}
    ${bar}${yr(50, 19, '1953ねん', 14)}${yr(240, 19, '1963ねん', 14, '#48666a')}
    ${box(0, 206, 160, 44, '#6b4a33')}${box(160, 206, 160, 44, '#36424a')}${T(80, 224, 'ガソリンの ぜいきんで', 12.5, WHITE)}${B(80, 242, 'どうろを つくる', WHITE, 13.5)}${B(240, 233, 'めいしん こうそく', WHITE, 14.5)}`);
  }

  {
    const X = 72, W = 180, bars = (y, l, v, c) => { const p = n1(W * v / 100), cy = y + 11; return box(X, y, W, 22, '#c69c6c') + (v < 95 ? dots(X + p, y, W - p, 22, Math.round((W - p) / 5), 7, '#a47b51', 3.6) : '') + box(X, y, p, 22, '#26282a') + box(X, y, p, 3, '#69757c') + `<path d="M${X + 5} ${cy + 1}H${n1(X + p - 4)}" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="10 7"/>` + T(X - 8, y + 16, l, 13, INK, 'end') + T(X + W + 7, y + 16.5, v + '％', 14.5, INK, 'start', 700) + c; };
    add('rd-hist-pave-rate', '320 262', 'ほそうりつ（かんいほそうをふくむ）。1970ねんはいっぱんどうろぜんたいでやく15パーセント、いっぱんこくどうは78.6パーセント。2023ねんはやく82.9パーセントと99.5パーセント', `
    ${bg(262, '#ecd9b4')}${box(0, 132, 320, 98, '#cfe0dc')}<path d="M0 56Q80 36 170 50T320 42V132H0Z" fill="#dcc391"/><path d="M0 150V230H320V146H300V138H278V150H262V142H236V150Z" fill="#bcd3d3"/><path d="M0 170Q120 158 320 166V230H0Z" fill="#b9d0b4"/>
    ${tree(300, 60, 0.62)}${tree(212, 168, 0.55)}${tree(228, 168, 0.65)}
    ${car(150, 60, 0.52, '#6f8f78', '#577460')}<path d="M124 57q-8 -7 -14 -1q-9 -2 -9 4h24z" fill="#c9a878"/>${car(196, 165, 0.52, '#5f97c4', '#3f78a6').replace('translate(196', 'translate(170')}
    ${bars(60, 'ぜんたい', 15, '')}${bars(98, 'こくどう', 78.6, '')}${bars(165, 'ぜんたい', 82.9, '')}${bars(200, 'こくどう', 99.5, '')}
    ${yr(52, 40, '1970ねん', 14)}${yr(52, 146, '2023ねん', 14, '#48666a')}
    ${box(0, 0, 320, 24, '#36424a')}${T(160, 16.5, 'くろい ところが ほそうずみ', 13, WHITE)}
    ${box(0, 230, 320, 32, '#5f452f')}${T(160, 250.5, '（かんいほそうを ふくむ）', 13, WHITE)}`);
  }

  {
    // うえから したへ、みちの かたさが かわって いく
    const X = 83, W = 52, H = 48, cx = X + W / 2, gravel = (y, h) => box(X, y, W, h, '#dcd0b8') + pack(X, y, W, h, 4, 6, 26, ['#a9aeb0', '#bdb7a8', '#8d9599'], 5), asp = (y, h, c = '#33393c') => box(X, y, W, h, c), mini = (x, y, k, c, d, back = true) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -3V-16L-17 -21L-13 -33H13L17 -21L21 -16V-3Z" fill="${c}"/><path d="M-21 -9H21V-3H-21Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/><path d="M-18 -14h7M11 -14h7" stroke="${back ? '#8f3b30' : '#fbeeb4'}" stroke-width="4.500"/></g>`, dirt = y => box(X, y, W, H, '#c69c6c') + dots(X, y, W, H, 14, 5, '#a9804f', 3.4), dash = y => `<path d="M${cx} ${y + 4}v11m0 10v11" stroke="${WHITE}" stroke-width="2.500"/>`;
    const rows = [
      ['まえ312', ['ローマの', 'アッピアかいどう'], y => box(X, y, W, H, '#48504f') + paving(3, 3, (u, t) => [X + u * W, y + t * H], ['#8f9896', '#a3aba6', '#7d8785'], 3), y => `<path d="M${cx - 13} ${y + 45}v-7h4V${y + 13}h-4V${y + 6}h26v7h-4v25h4v7z" fill="#f3e6d6"/><path d="M${cx + 3} ${y + 13}h6v25h4v7h-10z" fill="#d3c6a8"/><path d="M${cx - 4} ${y + 16}v19M${cx + 2} ${y + 16}v19" stroke="#c4b397" stroke-width="2"/>`],
      ['1605', ['えどの かいどうを', 'ととのえる'], dirt, y => edo(cx, y + 45, 0.72, { kasa: true, pack: true })],
      ['1815ごろ', ['マカダムの', 'ちいさな いしの みち'], y => gravel(y, H), y => at(cx, y + 42, 0, 0.62, `<path d="M-30 -36H30V-16H-30Z" fill="#a9744a"/><path d="M-30 -36H30V-31H-30Z" fill="#c9985c"/><path d="M-26 -36q4 -16 16 -13q12 -8 20 1q14 0 14 12z" fill="#fbf1d9"/>${spw(0, -15, 17)}`)],
      ['1870', ['アメリカで', 'アスファルトの ほそう'], y => asp(y, H), y => `<path d="M${X} ${y}h20l6 14 -4 12 8 22h-30z" fill="#c69c6c"/><path d="M${X + 42} ${y + 5}L${X + 25} ${y + 30}" stroke="#c9985c" stroke-width="3.500" stroke-linecap="round"/><path d="M${X + 21} ${y + 26}l9 6 -6 9q-8 2 -11 -5z" fill="#aab6bc"/>`],
      ['1878', ['にっぽん さいしょの', 'アスファルト'], y => asp(y, H), y => `<path d="M${X + 4} ${y}v48M${X + W - 4} ${y}v48" stroke="#a9764f" stroke-width="5"/><path d="M${X + 4} ${y + 6}h.1m0 18h.1m0 18h.1M${X + W - 4} ${y + 6}h.1m0 18h.1m0 18h.1" stroke="#c9985c" stroke-width="9" stroke-linecap="round"/>`],
      ['1902', ['ターマックの', 'とっきょ'], y => asp(y, H, '#26282a') + dots(X, y, W, H, 18, 6, '#8d9599', 3.6), y => at(cx, y + 26, 90, 0.8, '<path d="M-20 -16Q0 -23 20 -16V16Q0 23 -20 16Z" fill="#9a6a44"/><path d="M-20 6Q0 12 20 6V16Q0 23 -20 16Z" fill="#b98457"/><path d="M-13 -18.500v37M13 -18.500v37" stroke="#aab6bc" stroke-width="3.500"/>')],
      ['1956', ['「しんじがたい ほど', 'わるい」'], y => dirt(y) + `<path d="M${X + 3} ${y + 36}q14 -9 26 0q-12 9 -26 0zM${X + 32} ${y + 12}q9 -6 17 0q-8 6 -17 0z" fill="#93b8c8"/>`, y => at(cx + 3, y + 42, -8, 1, mini(0, 0, 0.86, '#6f8f78', '#577460', true))],
      ['1963', ['めいしん', 'こうそく'], y => asp(y, H, '#3b4347') + box(X + 2, y, 2, H, WHITE) + box(X + W - 4, y, 2, H, WHITE) + dash(y) + dash(y + 21).replace(/m0 10v11/, ''), y => mini(X + 14, y + 36, 0.52, '#5f97c4', '#3f78a6', true)],
      ['2023', ['ほそうりつ', 'やく 83％'], y => asp(y, H) + dash(y) + dash(y + 21).replace(/m0 10v11/, ''), y => mini(X + 14, y + 38, 0.52, '#fbf1d9', '#d3c6a8', true) + mini(X + 38, y + 28, 0.5, '#c9634e', '#a84c39', false)]];
    add('rd-hist-timeline', '320 436', 'どうろのれきしのねんぴょう。まえ312ねんアッピアかいどう、1605ねんえどのかいどう、1815ねんごろマカダム、1870ねんアメリカのアスファルト、1878ねんにっぽんさいしょ、1902ねんターマック、1956ねんワトキンス、1963ねんめいしん、2023ねんほそうりつやく83パーセント', `
    ${rows.map(([, , ,], i) => box(0, i * H + (i ? 4 : 0), 320, i ? H : H + 4, ['#d9cf9f', '#bdd0a4', '#cfdcb4', '#e3d3ac', '#bcd6cf', '#d3d6c4', '#e3cba4', '#b9d3bd', '#bfd9e2'][i])).join('')}
    ${box(X - 5, 0, W + 10, 436, '#a99a78')}${rows.map(([, , sf], i) => sf(i * H + 4)).join('')}${box(X, 0, W, 4, '#7d8785')}
    ${at(292, 48, 0, 0.9, '<path d="M-2 0V-24H2V0Z" fill="#8a6449"/><path d="M-20 -22Q-18 -34 0 -35T20 -22Q0 -18 -20 -22Z" fill="#4a8367"/>')}${pine(294, 98, 0.75)}${tree(300, 146, 0.8)}<path d="M284 244V230H280L290 221H308L318 230H314V244Z" fill="#e6d8bd"/><path d="M278 231L289 219H309L320 231Z" fill="#6f7b82"/>${tree(302, 386, 0.85)}<path d="M268 436V404H284V394H300V410H314V436Z" fill="#8fb0bc"/><path d="M272 409h4v5h-4zM288 400h4v5h-4zM288 411h4v5h-4zM304 416h4v5h-4z" fill="#fbeeb4"/>
    <path d="${rows.map((_, i) => `M8 ${i * H + 17}h64v23h-64z`).join('')}" fill="#6b4a33" stroke="#6b4a33" stroke-width="4" stroke-linejoin="round"/>${rows.map(([yy, tx, , f], i) => { const y = i * H + 4; return f(y) + B(40, y + 28.500, yy, WHITE, 11.8) + T(147, y + 21, `${tx[0]}<tspan x="147" dy="17">${tx[1]}</tspan>`, 12.8, '', 'start'); }).join('')}`);
  }

  {
    const c = [[0, 76], [76, 76], [152, 82], [234, 86]], Y = 112, E = 194;
    const pud = (x, y, a, b) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#7fb0c8"/><path d="M${x - a * 0.6} ${y - b * 0.2}q${a * 0.5} ${-b * 0.5} ${a} ${-b * 0.1}" stroke="#d5e9f0" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    add('rd-look-old-new', '320 250', 'つちのみち、じゃりのみち、いしだたみ、アスファルトのみちをさがして、あめのあとのみずたまりのでき方をくらべる', `
    ${bg(250, '#cfe0e6')}${cloud(28, 52, 0.8, '#eef3f2')}${cloud(292, 50, 0.9, '#eef3f2')}<path d="M0 92Q50 72 110 86T220 82T320 86V116H0Z" fill="#9dbb8b"/>${tree(22, 110, 0.9)}${tree(134, 108, 0.7)}
    <path d="M168 110V74M206 110V74" stroke="#c0563f" stroke-width="5"/><path d="M158 66Q187 72 216 66V72Q187 78 158 72ZM164 82H210V86H164Z" fill="#c0563f"/><path d="M250 112V72H282V112ZM286 112V58H320V112Z" fill="#c4b39a"/><path d="M256 80h8v9h-8zM269 80h8v9h-8zM256 96h8v9h-8zM269 96h8v9h-8zM293 66h8v9h-8zM307 66h8v9h-8zM293 84h8v9h-8zM307 84h8v9h-8z" fill="#8fb0c0"/>
    ${box(0, Y, 76, E - Y, '#b98a5c')}${dots(0, Y + 4, 76, E - Y - 6, 26, 5, '#9a7046', 4)}<path d="M4 158Q8 138 38 138T72 156Q70 178 38 178T4 158Z" fill="#8a6040"/>${pud(38, 158, 29, 15)}
    ${box(76, Y, 76, E - Y, '#cfc3aa')}${pack(76, Y, 76, E - Y, 3.4, 6, 125, ['#a9aeb0', '#bdb7a8', '#8d9599'], 9, (x, y) => ((x - 116) / 21) ** 2 + ((y - 160) / 12) ** 2 > 1)}${pud(116, 160, 18, 9)}
    ${box(152, Y, 82, E - Y, '#6d7371')}${paving(3, 4, (u, t) => [152 + u * 82, Y + t * (E - Y)], ['#a3aba6', '#b5bcb7', '#8f9896'], 3)}<path d="M178 151Q188 141 200 150L212 154Q206 166 194 162Q180 166 178 151Z" fill="#7fb0c8"/><path d="M185 151q8 -4 14 1" stroke="#d5e9f0" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${box(234, Y, 86, E - Y, '#3b4347')}${dots(234, Y, 76, E - Y, 34, 6, '#5d666b', 3)}${box(309, Y, 11, E - Y, '#b7b5aa')}<ellipse cx="301" cy="157" rx="7" ry="22" fill="#7fb0c8"/><path d="M300 143q-4 10 -1 20" stroke="#d5e9f0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M248 ${Y}h4v${E - Y}h-4z" fill="${WHITE}" opacity=".85"/>
    ${box(0, Y, 320, 3, '#7fa06f')}${kid(62, 111, 1.1, { flip: -1, top: '#e5b844', bottom: '#4f6f8c', head: 14, armN: [[0, -13], [7, -9], [13, -4]] })}${kid(100, 111, 1.1, { top: '#c9634e', bottom: '#5a4a3c', head: 14, long: true, armN: [[0, -13], [6, -6], [9, -1]] })}
    ${box(0, E, 320, 22, '#fbf1d9')}${['つち', 'じゃり', 'いしだたみ', 'アスファルト'].map((s, i) => T(c[i][0] + c[i][1] / 2, E + 15.5, s, 12.3)).join('')}<path d="M75 ${Y}h2v${E + 22 - Y}h-2zM151 ${Y}h2v${E + 22 - Y}h-2zM233 ${Y}h2v${E + 22 - Y}h-2z" fill="${WHITE}"/>
    ${yr(160, 20, 'みずたまりは どこに できる？', 14, '#48666a')}${band(250, 216, 'えどの みちは どれに ちかい？', '#5f452f', 15)}`.replace(box(0, E, 320, 22, '#fbf1d9'), box(0, E, 320, 22, '#e6d3a8')));
  }

  // ========== 「みち」の ことば ==========
  // 木の ふだ（大きな 字と よみ）
  const plate = (x, y, w, s, yomi, c = '#d9b27c', d = '#b98a56', z = 40) => `<path d="M${x - 4} ${y + 30}h8v60h-8z" fill="#8a6449"/><rect x="${x - w / 2}" y="${y - 32}" width="${w}" height="64" rx="7" fill="${d}"/><rect x="${x - w / 2}" y="${y - 32}" width="${w}" height="59" rx="7" fill="${c}"/><path d="M${x - w / 2 + 8} ${y - 26}H${x + w / 2 - 8}" stroke="${WHITE}" stroke-width="2" opacity=".35" stroke-linecap="round"/>${B(x, y + z * 0.36 - 3, s, INK, z)}${yomi ? `<circle cx="${x}" cy="${y + 42}" r="13" fill="${WHITE}"/>${B(x, y + 47.500, yomi, '#8f3b30', 16)}` : ''}`;
  add('rd-w-michi', '320 230', 'にほんこくごだいじてんは「みち」は「ち」に せっとうご「み」が ついた ことば と かく。だいじせんは「御（み）路（ち）」の いみ と かく', `
    ${bg(230, '#d5e8ea')}${cloud(170, 26, 0.9)}<path d="M0 104Q60 66 130 92T250 78T320 92V140H0Z" fill="#a3c295"/><path d="M0 120Q120 100 320 116V196H0Z" fill="#8fb583"/>
    <path d="M296 100Q262 108 282 122T250 146Q214 164 216 196H306Q296 164 306 146T304 116Q292 108 304 100Z" fill="#d8bd8d"/><path d="M296 100Q262 108 282 122T250 146Q214 164 216 196H226Q226 166 258 148T288 122Q274 108 300 100Z" fill="#c4a472"/>${tree(312, 116, 0.7)}${tree(212, 118, 0.9)}
    ${plate(46, 76, 62, '御', 'み')}${B(90, 86, '＋', '#6b4a33', 26)}${plate(134, 76, 62, '路', 'ち')}${going(174, 78, 200, 78, '#d9753f', 7)}${plate(256, 66, 88, 'みち', '', '#f2cf6b', '#c99a44', 33)}
    ${shadow(92, 188, 13, 2.500)}${man(92, 188, 1.25, { top: '#5f97c4', bottom: '#4f6f8c', rot: 14, head: 12, armN: [[0, -13], [3, -6], [6, 0]], happy: true })}${shadow(286, 186, 13, 2.500)}${man(286, 186, 1.25, { flip: -1, long: true, top: '#c9634e', bottom: '#5a4a3c', armN: [[0, -13], [6, -14], [10, -20]], happy: true })}
    ${band(230, 194, '「み」は ことばを ていねいに する', '#4f6f58', 15)}`);

  add('rd-w-kojiki', '320 250', '712ねんの こじきの うたに「当芸麻知（たぎまち）」。「ち」だけでも みちの こと', `
    ${bg(250, '#e3ddc0')}${sun(292, 60, 12)}<path d="M120 122Q150 64 184 74Q200 80 212 100Q226 64 248 62Q284 66 320 118V150H120Z" fill="#a9bb93"/><path d="M184 74Q200 80 212 100Q200 104 196 122H150Q164 78 184 74ZM248 62Q284 66 320 118V122H262Q262 80 248 62Z" fill="#94a97f"/><path d="M0 116Q160 104 320 114V216H0Z" fill="#b5c484"/>
    <path d="M250 118Q222 128 252 140T214 176Q160 190 110 178V206Q210 216 262 184Q290 156 270 138Q252 128 264 118Z" fill="#d8bd8d"/><path d="M110 200V206Q210 216 262 184Q286 160 272 142Q276 158 254 180Q206 208 110 200Z" fill="#c4a472"/>
    ${[[236, 118, 0.8], [282, 120, 0.9]].map(([x, y, s]) => at(x, y, 0, s, '<path d="M-13 0V-10H13V0Z" fill="#c9a566"/><path d="M-18 -8L-6 -22H6L18 -8Z" fill="#a9834f"/><path d="M-18 -8L-6 -22H0L-8 -8Z" fill="#c9a566"/><path d="M-4 0V-8H4V0Z" fill="#6b4a33"/>')).join('')}${tree(306, 160, 1)}${tree(196, 134, 0.8)}
    ${shadow(226, 188, 14, 2.500)}${man(226, 188, 1.3, { hair: '#3f342c', top: '#fbf1d9', bottom: '#e6d3a8', armN: [[0, -13], [6, -8], [11, -10]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], extra: '<path d="M11 -42V0" stroke="#8a5f42" stroke-width="2.200"/><path d="M-5 -28H5V-25.500H-5Z" fill="#c9634e"/><circle cx="-4" cy="-45" r="5" fill="#3f342c"/>' })}
    ${shadow(66, 208, 56, 4)}<path d="M20 20H112V200H20Z" fill="#f3e2b8"/><path d="M96 20H112V200H96Z" fill="#e2cc98"/><path d="M34 34V188M96 34V188" stroke="#c9634e" stroke-width="1.200" opacity=".6"/><path d="M14 12H118V24H14ZM14 196H118V208H14Z" fill="#8a5f42"/><path d="M14 12H118V16H14ZM14 196H118V200H14Z" fill="#b0835a"/>
    <rect x="44" y="149" width="42" height="42" rx="7" fill="#f2cf6b"/>${['当', '芸', '麻', '知'].map((s, i) => B(65, 58 + i * 41, s, INK, 32)).join('')}<path d="M92 34H97V144H92" stroke="${BLU}" stroke-width="2.500" fill="none"/>
    <g class="lb"><path d="M97 60H132" stroke="${BLU}" stroke-width="2"/><rect x="130" y="44" width="124" height="28" rx="12" fill="${WHITE}"/>${B(192, 63, 'たぎま（ちめい）', INK, 14)}</g><g class="lb"><path d="M86 170H124" stroke="${RED}" stroke-width="2"/><rect x="122" y="155" width="78" height="30" rx="12" fill="${WHITE}"/>${B(161, 176, 'ち＝みち', '#8f3b30', 16)}</g>
    ${band(250, 214, '712ねん こじきの うた', '#6b5236', 16)}`);

  {
    const cap = (x, y, a, b, c) => `<rect x="${x + 6}" y="${y + 6}" width="148" height="26" rx="8" fill="${WHITE}"/>${T(x + 80, y + 24, `${a} ＋ ち ＝ <tspan style="font-weight:700">${b}<tspan style="fill:#b23c28">${c}</tspan></tspan>`, a.length > 2 ? 12.2 : 13.5)}`;
    add('rd-w-ji', '320 256', '「ち」は ことばの あとに つくと にごって「ぢ」「じ」に なる。あづまぢ、やまじ、いえじ、たびじ', `
    ${bg(256, '#cfe5ec')}<path d="M0 110L48 46Q56 38 66 48L92 76L112 60Q118 56 126 64L160 98V110Z" fill="#8fb39a"/><path d="M56 42Q62 42 66 48L92 76L112 60Q118 56 126 64L160 98V110H70Q88 78 56 42Z" fill="#74a085"/><path d="M0 94Q80 84 160 96V110H0Z" fill="#a9c79a"/><path d="M52 110Q62 98 92 98Q118 94 88 88Q58 82 74 76Q90 70 66 64Q54 58 60 50" stroke="#e6cf9c" stroke-width="6" fill="none"/><path d="M34 110H76L84 101H52Z" fill="#e6cf9c"/>${tree(22, 106, 0.9)}${tree(136, 104, 0.9)}
    ${box(160, 0, 160, 110, '#f0c79a')}${sun(300, 52, 9)}<path d="M160 84Q240 70 320 82V110H160Z" fill="#a3ab78"/><path d="M196 110Q214 98 244 96T276 88H290Q292 100 262 102T236 110Z" fill="#e6cf9c"/><path d="M256 90V64H302V90Z" fill="#fbf1d9"/><path d="M288 64H302V90H288Z" fill="#e6d3a8"/><path d="M248 66L266 46H292L310 66Z" fill="#b5503e"/><path d="M280 90V72H292V90Z" fill="#8a5f42"/><path d="M262 71h11v10h-11z" fill="#f2cf6b"/>${kid(206, 88, 0.95, { top: '#5f97c4', armN: [[0, -13], [6, -14], [10, -20]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], happy: true })}
    <g transform="translate(0 110)">${box(0, 0, 160, 112, '#d3e6e6')}<path d="M0 66Q30 48 70 62T160 54V80H0Z" fill="#9dbb8b"/>${box(0, 74, 160, 38, '#a9c79a')}<path d="M0 88Q80 80 160 88V106Q80 98 0 106Z" fill="#e6cf9c"/>${tree(144, 80, 0.8)}<path d="M112 84V52" stroke="#8a5f42" stroke-width="3.500"/><path d="M100 46H124L131 52L124 58H100Z" fill="#d9b27c"/>${kid(64, 76, 1.15, { hair: '#5a4334', top: '#5f9f7f', bottom: '#5a4a3c', armN: [[0, -13], [6, -9], [10, -13]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], happy: true })}<path d="M46 56Q46 50 52 50H58V78H50Q46 78 46 74Z" fill="#c9634e"/><path d="M46 66H58V78H50Q46 78 46 74Z" fill="#a84c39"/></g>
    <g transform="translate(160 110)">${box(0, 0, 160, 112, '#f3dfb8')}${sun(126, 48, 10)}<path d="M0 60H160V80H0Z" fill="#7fb0c8"/><path d="M106 65h40M112 71h28" stroke="#f8ecc8" stroke-width="2.500" stroke-linecap="round"/>${box(0, 78, 160, 34, '#b5c484')}<path d="M0 90Q80 82 160 90V106Q80 98 0 106Z" fill="#e6cf9c"/>${pine(26, 88, 0.85)}${pine(142, 90, 0.75)}${edo(74, 100, 0.86, { kasa: true, pack: true })}</g>
    <path d="M158.500 0h3v222h-3zM0 108.500h320v3H0z" fill="${WHITE}"/>${cap(0, 0, 'やま', 'やま', 'じ')}${cap(160, 0, 'いえ', 'いえ', 'じ')}${cap(0, 111, 'たび', 'たび', 'じ')}${cap(160, 111, 'あづま', 'あづま', 'ぢ')}
    ${band(256, 222, '「ち」が にごって 「ぢ」「じ」', '#4f6f58', 15)}`);
  }

  {
    // おもちゃの かしゃ。(x, y) は 線路の 上、w は はば
    const wag = (x, y, w, s, c, d, z = 24) => `<path d="M${x - w / 2 + 4} ${y - 10}H${x + w / 2 - 4}V${y - 5}H${x - w / 2 + 4}Z" fill="#5d4a3c"/><rect x="${x - w / 2}" y="${y - 50}" width="${w}" height="42" rx="6" fill="${d}"/><rect x="${x - w / 2}" y="${y - 50}" width="${w}" height="36" rx="6" fill="${c}"/><path d="M${x - w / 2 + 7} ${y - 46}H${x + w / 2 - 7}" stroke="${WHITE}" stroke-width="2" opacity=".5" stroke-linecap="round"/>${[-1, 1].map(k => `<circle cx="${x + k * (w / 2 - 13)}" cy="${y - 7}" r="7" fill="#8a5f42"/><circle cx="${x + k * (w / 2 - 13)}" cy="${y - 7}" r="3" fill="#e6cf9c"/>`).join('')}${B(x, y - 22, s, INK, z)}`;
    const rail = y => `<path d="${[...Array(11)].map((_, i) => `M${i * 32 - 6} ${y}h14v7h-14z`).join('')}" fill="#a9764f"/><path d="M0 ${y}H320V${y + 3}H0Z" fill="#8a969c"/>`, hook = (x, y) => `<circle cx="${x}" cy="${y - 12}" r="4.500" fill="none" stroke="#74848c" stroke-width="3"/>`;
    add('rd-w-rendaku', '320 250', 'まえの ことばに くっつくと おとが にごる（れんだく）。「ち」が「ぢ」「じ」に なる', `
    ${bg(250, '#e0c79c')}<path d="M0 34H320M0 116H320M0 198H320M90 0V34M230 34V116M60 116V198" stroke="#cdb081" stroke-width="2"/>${shadow(98, 92, 44, 4)}${shadow(236, 92, 30, 4)}
    ${rail(86)}${wag(96, 86, 88, 'たび', '#8fb9d6', '#5f97c4')}${hook(145, 86)}${wag(236, 86, 58, 'ち', '#fbf1d9', '#d8c6a0', 26)}${hook(202, 86)}${going(191, 58, 160, 58, '#d9753f', 6)}
    ${shadow(140, 186, 86, 4)}${rail(180)}${wag(96, 180, 88, 'たび', '#8fb9d6', '#5f97c4')}${hook(143, 180)}${wag(177, 180, 58, 'じ', '#d9a441', '#a8782a', 26)}<path d="M148 122l-5 -8M156 119v-9M140 129l-9 -4" stroke="#d9753f" stroke-width="3" stroke-linecap="round"/>
    ${tg(160, 18, 'まえの ことばに くっつくと…', null, null, 13)}${tg(258, 136, 'おとが にごる', 200, 146, 13)}${B(262, 172, 'たびじ', '#8f3b30', 18).replace('class="tx"', 'class="tx"')}
    ${band(250, 210, 'ち → ぢ・じ', '#6b4a33', 19)}`);
  }
})();
