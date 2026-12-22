// 場面の図：まちのなか その21（アスファルトの しきかた・ゴゴゴと なる みち・むかしの みち）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, arrow, bg, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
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
    const cone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0H11V-3.500H-11Z" fill="#a84c39"/><path d="M-7.500 -3.500L-2 -28H2L7.500 -3.500Z" fill="#e0764a"/><path d="M-5.800 -11L-4.300 -18H4.300L5.800 -11Z" fill="${WHITE}"/></g>`;
  const BLK = '#26282a';
  const worker = (x, y, s, c, arm) => at(x, y, 0, s, person(0, 0, 1, { top: c, bottom: '#4f5d6e', arm }) + '<path d="M-9.600 -34.500Q-9.800 -43 0 -43T9.600 -34.500Z" fill="#fffdf8"/><path d="M-10.500 -34.500H10.500" stroke="#d6dcd8" stroke-width="2" stroke-linecap="round"/>');
  const thermo = (x, y, s) => `<rect x="${x - 24}" y="${y - 14}" width="48" height="98" rx="10" fill="${WHITE}"/><rect x="${x - 6}" y="${y + 10}" width="12" height="52" rx="6" fill="#dfe6e8"/><path d="M${x + 9} ${y + 18}h6M${x + 9} ${y + 28}h4M${x + 9} ${y + 38}h6M${x + 9} ${y + 48}h4" stroke="#8d9ca4" stroke-width="1.800"/><path d="M${x - 2.500} ${y + 20}h5v46h-5z" fill="${RED}"/><circle cx="${x}" cy="${y + 68}" r="9.500" fill="${RED}"/><circle cx="${x - 3}" cy="${y + 65}" r="2.800" fill="#e8907c"/>${T(x, y + 3, s, 13.5, RED, 'middle', 700)}`;
  const steam = (l, c = WHITE) => `<path d="${l.map(([x, y]) => `M${x} ${y}q5 -6 0 -12t0 -12`).join('')}" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>`;
  // 遠近の みち：(vx, vy) が きえる点、yb の たかさでの x で かく
  const PV = (vx, vy, yb) => { const p = (x, y) => n1(vx + (x - vx) * (y - vy) / (yb - vy)); return { p, s: (a, b, y0, y1, c) => `<path d="M${p(a, y0)} ${y0}L${p(b, y0)} ${y0}L${p(b, y1)} ${y1}L${p(a, y1)} ${y1}Z" fill="${c}"/>`,
    // よこすじ（みぞ）を おくほど つめて ならべる
    g: (a, b, y0, y1, c, k = 0.09, f = 0.5) => { let d = ''; for (let y = y1; y > y0;) { const h = (y - vy) * k, q = n1(Math.max(y - h * f, y0)); d += `M${p(a, y)} ${n1(y)}L${p(b, y)} ${n1(y)}L${p(b, q)} ${q}L${p(a, q)} ${q}Z`; y -= h; } return `<path d="${d}" fill="${c}"/>`; } }; };
  const ROAD = '#6f7b82', YEL = '#eebf3f', GROOVE = '#343c40';
  const thermC = (x, y, s, c, lv = 20) => thermo(x, y, s).replaceAll(RED, c).replace('#e8907c', '#a9cde2').replace(/M(\S+) \S+h5v46h-5z/, (m, a) => `M${a} ${y + lv}h5v${66 - lv}h-5z`);
  const ink = (x, y, s, z = 12.5) => T(x, y, s, z, WHITE);
  const wob = l => `<path d="${l.map(([x, y, h = 24]) => `M${x} ${y}q${n1(h / 4)} ${n1(-h / 4)} 0 ${n1(-h / 2)}t0 ${n1(-h / 2)}`).join('')}" stroke="#e08a4a" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const signal = (x, y, s, on = 0) => at(x, y, 0, s, `<path d="M-1.500 0V-44H1.500V0Z" fill="#74848c"/><path d="M-1.500 -44H24V-41H-1.500Z" fill="#74848c"/><rect x="4" y="-50" width="30" height="12" rx="5" fill="#48555c"/>${['#4fa98a', '#e5b844', '#d9503c'].map((c, i) => `<circle cx="${10 + i * 9}" cy="-44" r="3.800" fill="${i === 2 - on * 2 ? c : '#2b3135'}"/>`).join('')}`);
  // しぶき
  const spray = (l, w = 4, c = '#eaf5fa') => `<path d="${l.map(([x, y, a, b]) => `M${x} ${y}q${n1(a * 0.35)} ${n1(-b * 0.75)} ${a} ${-b}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const gloom = (h, c = '#b9cbd4') => `${bg(h, c)}${cloud(50, 22, 1.2, '#91a4ae')}${cloud(160, 14, 1.3, '#9eafb8')}${cloud(268, 24, 1.3, '#91a4ae')}`;
  const helmet = '<path d="M-9.600 -34.500Q-9.800 -43 0 -43T9.600 -34.500Z" fill="#fffdf8"/>';

  // ========== おしかためる ==========
  add('rd-asp-step-roller1', '320 246', '③おもいローラーでおしかためる。はじめのてんあつは140どくらい', `
    ${bg(246, '#cfe5ec')}${cloud(262, 24, 0.8)}${town(118, '#b9d1da', [[70, 0], [104, 34], [130, 18], [236, 0], [270, 40], [320, 22]])}<path d="M0 116H320V174H0Z" fill="#a9c79a"/>${tree(88, 128, 0.8)}
    ${lay('u', 0, 174, 320, 24, 3)}${box(0, 197, 320, 49, SOIL)}
    <path d="M0 160H212L222 156H320V174H0Z" fill="${BLK}"/><path d="M0 160H212L222 156H320V159H222L212 163H0Z" fill="#7a868c"/>${dots(0, 163, 320, 10, 80, 5, '#8d9599', 3)}${steam([[250, 150], [278, 152], [306, 149]])}
    <path d="M92 104H224Q230 104 230 111V136H92Z" fill="#e5b844"/><path d="M92 122H230V136H92Z" fill="#c4972c"/><path d="M92 104H224Q229 104 230 109H92Z" fill="#f2cf6b"/><path d="M196 112h24M196 117h24" stroke="#a97d20" stroke-width="2.500"/>
    <path d="M118 48H190V54H118Z" fill="#c4972c"/><path d="M122 54h4v50h-4zM182 54h4v50h-4z" fill="#8a7a69"/>${at(150, 118, 0, 1.3, person(0, 0, 1, { legs: false, top: '#5f9f7f' }) + helmet)}<path d="M168 104L176 86L170 84" stroke="#48555c" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M92 104H224Q229 104 230 109H92Z" fill="#f2cf6b"/><path d="M118 109H190V136H118Z" fill="#d3a634"/>
    ${[106, 214].map(x => `<circle cx="${x}" cy="131" r="30" fill="#74848c"/><circle cx="${x}" cy="131" r="26.500" fill="#aab6bc"/><path d="M${x - 19} ${118}A23 23 0 0 1 ${x + 6} 109" stroke="#e2e9eb" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x} 131V122" stroke="#5d6c75" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="131" r="6" fill="#5d6c75"/>`).join('')}
    ${[95, 225].map(x => going(x, 164, x, 190, '#e8743c', 8)).join('')}
    ${thermo(34, 22, '140℃')}<path d="M36 100L48 162" stroke="${RED}" stroke-width="1.800" stroke-dasharray="4 4"/>
    ${going(252, 98, 286, 98, '#d9753f', 7)}${tg(252, 72, 'おもい ローラー', 190, 112, 12.5)}${tg(160, 186, 'ぎゅうっと おす', null, null, 12)}
    ${band(246, 208, 'ローラーで おしかためる', '#48555c', 16)}${num(48, 228, 3)}`);

  const P2 = PV(160, 62, 196);
  add('rd-asp-step-roller2', '320 246', '④タイヤのローラーなどで、もういちどおしかためる。110どくらい', `
    ${bg(246, '#f3e3cd')}${cloud(110, 28, 0.9)}${town(98, '#dccdb8', [[60, 20], [100, 44], [214, 0], [246, 36], [282, 16], [320, 46]])}<path d="M0 96H320V246H0Z" fill="#b5c79a"/>${tree(296, 118, 1.1)}${tree(268, 108, 0.8)}
    ${P2.s(-10, 330, 96, 212, '#cdbd9e')}${P2.s(20, 300, 96, 212, BLK)}${P2.s(54, 84, 100, 212, '#4a5257')}${P2.s(98, 128, 100, 212, '#4a5257')}${P2.s(142, 178, 100, 212, '#4a5257')}${P2.s(192, 222, 100, 212, '#4a5257')}${P2.s(236, 266, 100, 212, '#4a5257')}${dots(40, 176, 240, 34, 60, 8, '#7f898e', 3)}
    ${shadow(160, 188, 92, 7, 0.35)}<path d="M108 62H212V68H108Z" fill="#c4972c"/><path d="M114 68h5v46h-5zM201 68h5v46h-5z" fill="#8a7a69"/>${at(160, 128, 0, 1.45, person(0, 0, 1, { legs: false, top: '#4f7fa8' }) + helmet)}<ellipse cx="160" cy="112" rx="15" ry="4.500" fill="none" stroke="#48555c" stroke-width="3"/>
    <path d="M84 118Q84 112 90 112H230Q236 112 236 118V152H84Z" fill="#e5b844"/><path d="M84 138H236V152H84Z" fill="#c4972c"/><path d="M84 118Q84 112 90 112H230Q236 112 236 118Z" fill="#f2cf6b"/><circle cx="98" cy="128" r="6" fill="#fbeeb4"/><circle cx="222" cy="128" r="6" fill="#fbeeb4"/><path d="M124 122H196V133H124Z" fill="#c4972c"/><path d="M128 125.500h64M128 129.500h64" stroke="#8f6c1a" stroke-width="1.800"/>
    ${[88, 120, 152, 184, 216].map(x => `<rect x="${x - 6}" y="142" width="28" height="48" rx="8" fill="#1f2325"/><rect x="${x - 6}" y="142" width="9" height="48" rx="4.500" fill="#4a5257"/><path d="M${x + 5} 144v44M${x + 13} 144v44" stroke="#4a5257" stroke-width="2"/>`).join('')}<path d="M80 140H240V149H80Z" fill="#8f6c1a"/>
    ${going(58, 146, 58, 184, '#e8743c', 8)}${going(262, 146, 262, 184, '#e8743c', 8)}
    ${thermo(34, 22, '110℃')}<path d="M36 100L42 198" stroke="${RED}" stroke-width="1.800" stroke-dasharray="4 4"/>
    ${tg(254, 38, 'タイヤの ローラー', 230, 166, 12.5)}
    ${band(246, 210, 'もう いちど おす', '#48555c', 16)}${num(78, 229, 4)}`);

  const P3 = PV(150, 78, 208);
  add('rd-asp-step-open', '320 246', '⑤ひょうめんのおんどが50どいかにさめたら、くるまをとおしてよい', `
    ${bg(246, '#cfe5ec')}${cloud(118, 30, 0.9)}${cloud(212, 48, 0.7)}<path d="M0 92Q60 58 128 86T320 80V130H0Z" fill="#8fb583"/><path d="M0 98H320V246H0Z" fill="#a9c79a"/>${tree(110, 104, 0.6)}${tree(190, 104, 0.7)}${tree(226, 114, 1)}
    ${P3.s(-40, 340, 98, 210, '#dccfb6')}${P3.s(-10, 296, 98, 210, '#3b4347')}${P3.s(-2, 4, 98, 210, WHITE)}${P3.s(280, 287, 98, 210, WHITE)}${[[99, 103], [108, 114], [122, 132], [146, 162], [184, 208]].map(([a, b]) => P3.s(139, 145, a, b, WHITE)).join('')}
    ${shadow(98, 172, 37, 5, 0.3)}${carF(98, 173, 1.7, '#5f97c4', '#3f78a6', true)}${going(130, 134, 142, 108, '#f2cf6b', 5)}
    ${shadow(178, 122, 14, 2, 0.3)}${carF(178, 123, 0.75, '#c9634e', '#a84c39')}
    ${shadow(286, 205, 20, 3)}${at(284, 206, 0, 2, person(0, 0, 1, { top: '#5f9f7f', bottom: '#4f5d6e', arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-12 -28" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="-12.600" cy="-29" r="1.800" fill="#f3cfae"/>' }) + helmet)}${ok(252, 134, 16)}
    ${thermC(34, 22, '50℃', BLU, 42)}<path d="M36 100L46 186" stroke="${BLU}" stroke-width="1.800" stroke-dasharray="4 4"/>${tg(97, 60, 'さめたよ', 58, 88, 13)}
    ${band(246, 210, '50℃に さめたら とおれる', '#48555c', 16)}${num(42, 229, 5)}`.replace(/<g class="lb"><path d="M97 60L58 88"[^>]*\/><circle[^>]*\/>/, '<g class="lb">'));

  // ========== なつと わだち ==========
  const P4 = PV(120, 84, 206);
  add('rd-asp-summer', '320 240', 'なつは、ふつうのほそうのろめんのおんどが60どくらいになり、アスファルトがやわらかくなる', `
    ${bg(240, '#a9d8ea')}${sun(50, 40, 20)}<path d="M112 104C92 104 94 82 110 82C106 62 130 54 140 64C146 42 178 44 180 64C198 58 208 74 200 84C216 86 214 104 200 104Z" fill="${WHITE}"/><path d="M112 104C102 104 98 98 99 92Q150 100 210 94Q208 104 200 104Z" fill="#dcebee"/>
    <path d="M0 100H320V240H0Z" fill="#8dbb74"/>${P4.s(-60, 300, 100, 206, '#e6d6b4')}${P4.s(-30, 270, 100, 206, '#4a5257')}${P4.s(-22, -16, 100, 206, WHITE)}${P4.s(252, 259, 100, 206, WHITE)}${[[102, 106], [112, 118], [127, 138], [152, 170]].map(([a, b]) => P4.s(116, 123, a, b, WHITE)).join('')}
    ${wob([[68, 156, 36], [104, 128, 28], [140, 132, 28], [28, 180, 40]])}
    <path d="M154 178L196 128M160 186L222 206" stroke="${WHITE}" stroke-width="2"/><circle cx="156" cy="182" r="6" fill="none" stroke="${WHITE}" stroke-width="2.500"/>
    <circle cx="232" cy="156" r="50" fill="${WHITE}"/><clipPath id="rd-asp-summer-c"><circle cx="232" cy="156" r="46"/></clipPath><g clip-path="url(#rd-asp-summer-c)"><path d="M180 100H290V210H180Z" fill="#f6dcb4"/><path d="M180 140Q192 130 206 138T232 138T260 138T290 136V210H180Z" fill="${BLK}"/>${pack(186, 146, 92, 58, 6, 10, 18, ['#a9aeb0', '#b9b3a6', '#8d9599'], 12)}<path d="M190 138Q198 134 206 141M236 141Q246 134 254 139" stroke="#7a868c" stroke-width="3" fill="none" stroke-linecap="round"/>${wob([[214, 132, 20], [234, 132, 20], [254, 132, 20]])}</g>
    ${thermo(292, 22, '60℃')}${tg(206, 26, 'なつの みち', null, null, 13)}
    ${band(240, 206, 'あつい ろめんは やわらかく なる', '#8a4a35', 15)}`);

  const P5 = PV(176, 52, 168);
  add('rd-asp-rut', '320 262', 'くるまがとまりやすいこうさてんのてまえでは、タイヤのとおるところがへこむ「わだち」ができやすい', `
    ${bg(262, '#cfe5ec')}${sun(28, 28, 13)}${town(76, '#b9d1da', [[60, 0], [96, 38], [134, 20], [214, 0], [250, 34], [320, 52]])}<path d="M0 74H320V262H0Z" fill="#a9c79a"/>
    ${P5.s(-50, 372, 74, 168, '#dccfb6')}<path d="M0 78H320V90H0Z" fill="${ROAD}"/>${P5.s(10, 330, 74, 168, ROAD)}${P5.s(172, 179, 97, 168, WHITE)}${P5.s(16, 172, 93, 97, WHITE)}
    ${P5.s(42, 66, 97, 168, '#4c565b')}${P5.s(118, 142, 97, 168, '#4c565b')}${P5.s(42, 47, 97, 168, '#3b4347')}${P5.s(118, 123, 97, 168, '#3b4347')}
    ${shadow(137, 114, 22, 3, 0.3)}${carF(137, 115, 0.86, '#5f97c4', '#3f78a6', true)}${shadow(110, 156, 35, 5, 0.3)}${carF(110, 157, 1.55, '#c9634e', '#a84c39', true)}
    ${signal(42, 98, 1.25)}
    ${box(38, 167, 108, 20, '#4c565b')}<path d="M0 168H42Q54 186 66 168H118Q130 186 142 168H320V262H0Z" fill="${BLK}"/><path d="M0 168H42Q54 186 66 168H118Q130 186 142 168H320V171H143Q130 190 117 171H67Q54 190 41 171H0Z" fill="#7a868c"/>${dots(0, 176, 320, 18, 80, 5, '#8d9599', 3).replace(/M(4\d|5\d|6\d|1[1-4]\d) 17\S+h\.1/g, '')}
    ${lay('u', 0, 196, 320, 24, 4)}${box(0, 219, 320, 43, DSOIL)}
    ${going(54, 142, 54, 178, '#f0a04b', 6)}${going(130, 160, 130, 178, '#f0a04b', 5)}
    ${tg(92, 206, 'わだち', 54, 180, 13, WHITE)}<path d="M112 197L130 180" stroke="${WHITE}" stroke-width="1.300"/><circle cx="130" cy="180" r="2.800" fill="${WHITE}" stroke="${WHITE}" stroke-width="1.200"/>
    ${tg(242, 118, 'とまる せん', 171, 95, 12.5)}${tg(248, 206, 'よこから きると', null, null, 12.5)}
    ${B(160, 247, 'とまって じわじわ おされる', WHITE, 16)}`);

  add('rd-asp-busstop', '320 240', 'わだちができやすいこうさてんのてまえやバスていには、ねつにつよいほそうや、コンクリートのほそうをつかうことがある', `
    ${bg(240, '#cfe5ec')}${cloud(170, 24, 0.8)}${town(88, '#b9d1da', [[40, 46], [84, 26], [120, 52], [170, 0], [206, 30], [262, 0], [320, 0]])}<path d="M0 86H320V112H0Z" fill="#a9c79a"/>${tree(188, 96, 1.1)}${tree(222, 96, 0.9)}
    <path d="M0 104H262L270 112V118H0Z" fill="#e5dac4"/><path d="M0 114H266L270 118V121H0Z" fill="#b7ab94"/><path d="M0 120H320V204H0Z" fill="${ROAD}"/><path d="M274 86H320V204H274Z" fill="${ROAD}"/>
    <path d="M10 121H160V158H4Z" fill="#b5674c"/><path d="M10 121H160V124H9Z" fill="#cf8464"/><path d="M196 121H264V158H196Z" fill="#ccd0cc"/><path d="M196 121H264V124H196Z" fill="#e6e9e5"/><path d="M230 121v37" stroke="#a3aaa8" stroke-width="2"/>
    <path d="M266 121H272V158H266Z" fill="${WHITE}"/><path d="M282 124h32v7h-32zM282 138h32v7h-32zM282 152h32v7h-32zM282 166h32v7h-32zM282 180h32v7h-32z" fill="${WHITE}"/><path d="M0 161H272" stroke="${WHITE}" stroke-width="4" stroke-dasharray="20 14"/>
    ${signal(256, 112, 1.15)}
    <path d="M155 110V70h4v40z" fill="#8d9ca4"/><circle cx="157" cy="66" r="10" fill="${BLU}"/>${B(157, 71, 'B', WHITE, 13)}${at(178, 111, 0, 0.95, person(0, 0, 1, { top: '#e5b844', long: true }))}
    ${shadow(76, 142, 66, 5, 0.3)}<path d="M12 74Q12 66 20 66H130Q138 66 139 76L142 108V134H12Z" fill="#5f9f7f"/><path d="M12 112H142V134H12Z" fill="#fbf1d9"/><path d="M12 112H142V117H12Z" fill="#4a8367"/><path d="M12 74Q12 66 20 66H130Q136 66 138 71H12Z" fill="#8cc0a4"/><path d="M20 78h22v24H20zM46 78h22v24H46zM72 78h22v24H72zM98 78h16v24H98zM119 78h16l3 30h-19z" fill="#dcebee"/><path d="M138 122h4v6h-4z" fill="#f2cf6b"/>${[40, 116].map(x => `<circle cx="${x}" cy="134" r="10" fill="#2b2f32"/><circle cx="${x}" cy="134" r="4.500" fill="#b7bdbf"/>`).join('')}
    ${tg(222, 70, 'バスてい', 165, 66, 12.5)}${tg(80, 183, 'いろの ちがう ほそう', 50, 151, 12.5)}${tg(212, 172, 'コンクリート', 218, 143, 12)}${tg(212, 193, 'こうさてんの てまえ', null, null, 12)}
    ${band(240, 206, 'へこみやすい ところに つよい ほそう', '#48555c', 15)}`);

  // ========== あめを すいこむ みち ==========
  add('rd-asp-porous', '320 250', 'はいすいせいほそうは、ひょうそうにすきまが20パーセントほどあり、しみこんだみずが、したのみずをとおさないそうのうえをよこへながれてみぞへでる', `
    ${gloom(250)}<path d="M0 62H320V90H0Z" fill="#8fab8c"/>${tree(26, 74, 0.8)}${tree(170, 72, 0.7)}<path d="M0 74H232V92H0Z" fill="#5d686e"/><path d="M244 74H320V92H232Z" fill="#dccfb6"/>
    ${box(0, 88, 234, 66, '#8dc3dc')}${pack(0, 89, 234, 65, 8, 13.5, 60, ['#4a5358', '#5d686e', '#3b4347'], 27)}<path d="M0 88H234V91H0Z" fill="#7a868c" opacity=".6"/>
    ${box(0, 154, 234, 34, '#26282a')}${dots(0, 156, 234, 30, 60, 6, '#5d686e', 2.4)}${lay('u', 0, 188, 234, 20, 6)}
    <path d="M232 84H320V212H232Z" fill="#c8b48f"/><path d="M234 84H286V200H234Z" fill="#cfd3d0"/><path d="M242 88H278V192H242Z" fill="#6f7f88"/><path d="M234 142h9v12h-9z" fill="#8dc3dc"/><path d="M242 143Q256 143 257 172H265Q264 138 242 137Z" fill="#8dc3dc"/><path d="M242 170q9 -4 18 0t18 0V192H242Z" fill="#8dc3dc"/><path d="M238 82h44v6h-44z" fill="#48555c"/>
    <path d="M286 90H320V96H286Z" fill="#e5dac4"/>${kid(302, 66, 1.3, { flip: -1, top: '#e5b844', bottom: '#4f6f8c', armN: [[0, -13], [7, -9], [8, -16]] })}${umb(291, 33, 0.95, '#c9634e', '#a84c39')}
    ${[62, 122, 182].map(x => going(x, 54, x, 122, '#2f7fae', 7)).join('')}${going(20, 146, 240, 146, '#2f7fae', 8)}
    ${rain([[18, 40], [38, 56], [88, 44], [100, 66], [146, 40], [150, 60], [208, 44], [222, 62], [250, 58], [264, 70]], '#eef5f8')}
    ${tg(100, 30, 'すきまの ある そう（20％）', 92, 108, 12)}${tg(110, 171, 'みずを とおさない そう', null, null, 12)}${tg(292, 172, 'みぞ', 262, 180, 13)}
    ${band(250, 208, 'しみこんで よこへ ながれる', '#7f5a3e', 16)}`);

  const half = (x, y, c, d) => `<path d="M${x} ${y - 26}V${y - 84}H${x + 12}Q${x + 34} ${y - 84} ${x + 46} ${y - 62}L${x + 58} ${y - 58}Q${x + 68} ${y - 55} ${x + 68} ${y - 44}V${y - 26}Q${x + 68} ${y - 20} ${x + 62} ${y - 20}H${x}Z" fill="${c}"/><path d="M${x} ${y - 36}H${x + 68}V${y - 26}Q${x + 68} ${y - 20} ${x + 62} ${y - 20}H${x}Z" fill="${d}"/><path d="M${x} ${y - 78}H${x + 11}Q${x + 28} ${y - 78} ${x + 36} ${y - 61}H${x}Z" fill="#dcebee"/><path d="M${x + 60} ${y - 54}q8 1 8 8v4h-8z" fill="#e8907c"/>`;
  add('rd-asp-porous-effect', '320 246', 'あめのひ、ふつうのほそうではみずしぶきがたかくあがる。はいすいせいほそうではしぶきがすくなく、タイヤもうきにくい', `
    ${bg(246, '#b9cbd4')}<path d="M160 0H320V246H160Z" fill="#c6d8dc"/><path d="M0 106Q80 92 160 104T320 100V170H0Z" fill="#8fab8c"/>${tree(140, 118, 0.7)}${tree(302, 118, 0.9)}
    ${spray([[62, 156, 60, 104], [66, 158, 74, 84], [70, 160, 82, 60], [72, 162, 82, 36], [58, 154, 40, 112]], 6)}${drop(116, 40, 4, 40, '#eaf5fa')}${drop(136, 58, 4, 40, '#eaf5fa')}${drop(146, 84, 4, 50, '#eaf5fa')}
    ${half(0, 164, '#5f97c4', '#3f78a6')}${wheel(34, 142, 21)}
    <path d="M0 162Q14 158 30 162H160V172H0Z" fill="#8dc3dc"/><path d="M4 165H60M84 167H150" stroke="#dff0f6" stroke-width="2.500" stroke-linecap="round"/><path d="M0 171H160V206H0Z" fill="#3b4347"/>${dots(0, 173, 160, 32, 50, 5, '#6f7b82')}
    ${half(160, 172, '#5f97c4', '#3f78a6')}${wheel(194, 150, 21)}${spray([[226, 170, 24, 16], [230, 172, 34, 8]], 5)}
    ${box(160, 170, 160, 20, '#8dc3dc')}${pack(160, 170, 160, 20, 4, 7, 44, ['#4a5358', '#5d686e', '#3b4347'], 21)}${box(160, 190, 160, 16, '#26282a')}${going(276, 160, 276, 184, '#2f7fae', 5)}${going(300, 160, 300, 184, '#2f7fae', 5)}
    ${rain([[84, 40], [14, 50], [22, 74], [176, 46], [212, 52], [250, 44], [284, 54], [308, 42], [262, 84], [292, 90]], '#eef5f8')}
    <path d="M0 204H160V246H0Z" fill="#48555c"/><path d="M160 204H320V246H160Z" fill="#3f6f70"/>${bar}
    ${tg(80, 20, 'ふつうの みち', null, null, 13)}${tg(240, 20, 'はいすいせい ほそう', null, null, 13)}
    ${B(80, 230, 'しぶきが たかい', WHITE, 14.5)}${B(240, 222, 'しぶきが すくない', WHITE, 14)}${T(240, 240, 'タイヤも うきにくい', 12.5, '#ffe9a8')}${tg(284, 72, 'しずか', null, null, 13)}`);

  // ========== みて みよう ==========
  const P6 = PV(206, 44, 208);
  add('rd-look-rut', '320 246', 'ほどうから、とまるせんのてまえとこうさてんのまんなかのろめんをくらべる。タイヤのとおる2ほんのすじがへこんでいないかみる', `
    ${bg(246, '#d3e7ed')}${cloud(60, 26, 0.9)}${town(72, '#b9d1da', [[34, 40], [80, 22], [120, 46], [168, 14], [244, 0], [276, 32], [320, 44]])}<path d="M0 70H320V246H0Z" fill="#e5dac4"/><path d="M0 70H320V74H0Z" fill="#a9c79a"/>
    <path d="M0 88H320V126H0Z" fill="${ROAD}"/>${P6.s(72, 420, 70, 208, ROAD)}<path d="M320 126V134L309 126Z" fill="#b7ab94"/><path d="M0 126H${P6.p(72, 126)}L72 208H60L${P6.p(60, 131)} 131H0Z" fill="#b7ab94"/>
    ${P6.s(232, 240, 136, 208, WHITE)}${P6.s(76, 232, 131, 139, WHITE)}
    ${P6.s(104, 128, 139, 208, '#4c565b')}${P6.s(104, 109, 139, 208, '#363e42')}${P6.s(182, 206, 139, 208, '#4c565b')}${P6.s(182, 187, 139, 208, '#363e42')}${P6.s(104, 128, 92, 123, '#667279')}${P6.s(182, 206, 92, 123, '#667279')}
    ${signal(268, 88, 1.1, 1)}
    ${shadow(40, 200, 22, 3.5)}${kid(38, 160, 2, { head: 6, top: '#5f9f7f', bottom: '#4f6f8c', long: true, armN: [[0, -13], [7, -12], [7, -20]] })}
    <path d="M64 114L116 162M64 110L172 104" stroke="#c97f3e" stroke-width="2.600" stroke-dasharray="5 5" stroke-linecap="round"/>
    ${tg(158, 180, 'てまえ', null, null, 13)}${tg(272, 107, 'まんなか', 194, 107, 13)}${tg(272, 162, 'とまる せん', 218, 135, 12.5)}
    ${band(246, 208, 'へこみは どっち？', '#4f7257', 16)}`);

  const back = (x, y, s, top, hair, umC, umD) => at(x, y, 0, s, `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10 -20L10 -26" stroke="${top}" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><path d="M10 -58V-24" stroke="#6b5a4c" stroke-width="1.600"/><circle cx="0" cy="-31.500" r="9" fill="${hair}"/><path d="M-18 -44Q-14 -61 5 -62Q24 -61 28 -44Q21 -48 16.500 -44.500Q11 -48 5 -44.500Q-1 -48 -6.500 -44.500Q-12 -48 -18 -44Z" fill="${umC}"/><path d="M5 -62Q24 -61 28 -44Q21 -48 16.500 -44.500Q15 -56 5 -62Z" fill="${umD}"/>`);
  add('rd-look-splash', '320 246', 'あめのひ、くるまがとおるときのみずしぶきが、たかくあがるみちと、あまりあがらないみちをくらべる', `
    ${gloom(246, '#c1d0d6')}${town(84, '#a9bdc7', [[40, 34], [90, 16], [140, 42], [196, 20], [240, 38], [290, 14], [320, 30]])}<path d="M0 82H320V104H0Z" fill="#8fab8c"/><path d="M0 100H160V152H0Z" fill="${ROAD}"/><path d="M160 100H320V152H160Z" fill="#4c565b"/>${dots(162, 102, 156, 48, 110, 9, '#2f3639', 3.4)}
    <path d="M0 136H160V146H0Z" fill="#8dc3dc"/><path d="M8 141H40M112 140H148" stroke="#dff0f6" stroke-width="2.500" stroke-linecap="round"/>
    ${spray([[72, 138, 36, 74], [76, 139, 52, 62], [78, 140, 62, 44], [80, 141, 64, 24], [30, 138, 16, 40], [32, 140, 22, 24]], 4.5)}${car(54, 142, 1.05, '#c9634e', '#a84c39', -1)}
    ${spray([[234, 141, 16, 9], [236, 142, 22, 4]], 4)}${car(214, 142, 1.05, '#c9634e', '#a84c39', -1)}
    <path d="M0 152H320V160H0Z" fill="#b7ab94"/><path d="M0 158H320V246H0Z" fill="#d8c9ad"/><path d="M40 158L16 212M110 158L98 212M210 158L222 212M280 158L304 212" stroke="#c2b190" stroke-width="2"/>
    ${rain([[14, 44], [100, 50], [30, 70], [146, 34], [178, 50], [226, 44], [262, 66], [300, 50], [286, 84], [188, 84], [20, 176], [66, 186], [250, 180], [296, 188]], '#7f9fb0')}
    ${shadow(120, 206, 18, 3)}${back(120, 206, 1.25, '#e5b844', '#5a4334', '#5f9f7f', '#4a8367')}${shadow(180, 206, 18, 3)}${back(180, 206, 1.1, '#6a98bd', '#3f342c', '#e5a83c', '#c4872a')}
    ${tg(80, 22, 'たかい？', null, null, 14)}${tg(240, 22, 'ひくい？', null, null, 14)}<path d="M158.500 0h3v126h-3z" fill="${WHITE}"/>
    ${band(246, 212, 'ほどうの おくから くらべる', '#4f7257', 15)}`);

  // ========== ゴゴゴと なる みち ==========
  const shake = (x, y, w, h, c = '#e8743c') => `<path d="M${x - w} ${y - h}q-7 7 0 14t0 14M${x - w - 10} ${y - h + 4}q-5 5 0 10t0 10M${x + w} ${y - h}q7 7 0 14t0 14M${x + w + 10} ${y - h + 4}q5 5 0 10t0 10" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const P7 = PV(168, 62, 240);
  add('rd-rs-warn', '320 240', 'センターラインのうえのこまかいみぞにタイヤがのると、ゴゴゴとおととゆれがでる', `
    ${bg(240, '#cfe5ec')}${cloud(56, 28, 0.9)}<path d="M0 82L52 52L96 78L150 44L214 82Z" fill="#a8c0cb"/><path d="M0 78Q80 66 168 80T320 72V240H0Z" fill="#a9c79a"/>${tree(24, 104, 1)}${tree(80, 90, 0.6)}${tree(272, 98, 0.9)}${tree(304, 118, 1.3)}
    ${P7.s(-60, 420, 80, 240, '#c9bd9f')}${P7.s(-30, 390, 80, 240, ROAD)}${P7.s(-18, -10, 80, 240, WHITE)}${P7.s(370, 379, 80, 240, WHITE)}
    ${P7.s(170, 200, 80, 240, YEL)}${P7.g(158, 212, 80, 240, GROOVE, 0.1, 0.42)}
    ${shadow(132, 184, 50, 6, 0.3)}${at(132, 186, -3, 1, carF(0, 0, 2.2, '#5f97c4', '#3f78a6', true))}${shake(132, 160, 62, 20)}
    <path d="M214 22H306Q314 22 314 32V54Q314 64 306 64H238L210 84L220 62Q206 62 206 54V32Q206 22 214 22Z" fill="${WHITE}"/>${B(260, 53, 'ゴゴゴ', RED, 26)}
    ${tg(262, 208, 'みぞ', 194, 214, 14)}${tg(48, 214, 'タイヤ', 160, 180, 13)}`);

  // くるまを よこから：まどに こども
  const cab = (x, y, s, r, face) => at(x, y, r, s, `<path d="M-62 -14V-34Q-62 -42 -52 -44L-38 -46L-24 -70Q-20 -76 -12 -76H18Q26 -76 32 -70L46 -46L56 -43Q64 -41 64 -32V-14Z" fill="#e5b844"/><path d="M-62 -24H64V-14H-62Z" fill="#c4972c"/><path d="M-30 -46L-17 -67H2V-46ZM8 -46V-67H17Q22 -67 26 -62L36 -46Z" fill="#eaf3f5"/><g transform="translate(-12 -50)"><path d="M-9 4Q-8 -3 0 -3T9 4Z" fill="#5f9f7f"/><circle cy="-8" r="7.500" fill="#f3cfae"/><path d="M-7.800 -8Q-8 -16.500 0 -16.500T7.800 -8Q4 -12 -1 -12T-7.800 -8Z" fill="#5a4334"/><circle cx="-2.500" cy="-7.500" r="1" fill="${INK}"/><circle cx="3" cy="-7.500" r="1" fill="${INK}"/>${face}</g><path d="M-34 -46H40V-42H-34Z" fill="#c4972c"/><path d="M58 -38h6v7h-6z" fill="#fbeeb4"/><circle cx="-36" cy="-14" r="13" fill="#2b2f32"/><circle cx="38" cy="-14" r="13" fill="#2b2f32"/><circle cx="-36" cy="-14" r="6" fill="#b7bdbf"/><circle cx="38" cy="-14" r="6" fill="#b7bdbf"/>`);
  add('rd-rs-noise', '320 246', 'しゃないのおとは、ふつうのろめんよりも15から17デシベルいじょうおおきく、ゆれも10デシベルいじょうおおきかった', `
    <path d="M0 0H160V246H0Z" fill="#d9e8e4"/><path d="M160 0H320V246H160Z" fill="#f3dcc6"/><path d="M0 146Q80 130 160 142V180H0Z" fill="#b3cda6"/><path d="M160 142Q240 130 320 144V180H160Z" fill="#cdbf95"/>
    <path d="M0 172H320V246H0Z" fill="${ROAD}"/><path d="M160 172${[...Array(16)].map(() => 'h3q3.500 7 7 0').join('')}V246H160Z" fill="${ROAD}"/><path d="M160 164H320V184H160Z" fill="#cdbf95"/><path d="M160 172${[...Array(16)].map(() => 'h3q3.500 8 7 0').join('')}V246H160Z" fill="${ROAD}"/>
    <path d="M0 172H160V175H0Z" fill="#8d9ca4"/>
    ${shadow(66, 173, 52, 4, 0.25)}${cab(66, 172, 0.88, 0, '<path d="M-1.500 -4Q0 -3 1.500 -4" stroke="#3a3833" stroke-width=".9" fill="none"/>')}
    ${cab(220, 172, 0.85, -2, '<ellipse cx="0" cy="-3.600" rx="1.600" ry="2" fill="#8e3b30"/>')}${shake(224, 108, 46, 10)}
    <path d="M132 142H150V172H132Z" fill="#74848c"/><path d="M132 142H138V172H132Z" fill="#9aa8af"/>
    <path d="M290 142H308V172H290Z" fill="#74848c"/><path d="M290 142H296V172H290Z" fill="#9aa8af"/><path d="M290 82H308V142H290Z" fill="${RED}"/><path d="M290 82H296V142H290Z" fill="#dc7a64"/>
    ${T(141, 136, 'おと', 12)}${T(299, 76, 'おと', 12, RED, 'middle', 700)}
    ${tg(80, 22, 'ふつうの みち', null, null, 13)}${tg(240, 22, 'みぞの うえ', null, null, 13)}
    ${T(58, 82, 'サー', 14, '#5d6c75')}${B(222, 70, 'ゴゴゴ', RED, 24)}${bar.replace('v400', 'v172').replace('v400', '')}
    <path d="M0 188H320V246H0Z" fill="#48555c"/>${B(160, 211, 'おとは 15〜17デシベル いじょう おおきい', '#ffe9a8', 14)}${T(160, 234, 'ゆれも 10デシベル いじょう おおきい', 13, WHITE)}`);

  add('rd-rs-snow', '320 240', 'ゆきでせんがみえなくなっても、みぞはおととゆれでしらせつづける', `
    ${bg(240, '#b7cbd8')}${cloud(60, 24, 1.2, '#cfdce3')}${cloud(250, 20, 1.3, '#cfdce3')}<path d="M0 118L60 72L104 104L168 60L240 108L286 80L320 102V150H0Z" fill="#dfe9ee"/><path d="M168 60L240 108L286 80L320 102V150H190Z" fill="#cbd9e1"/>
    ${[[26, 1], [66, 0.7], [280, 0.9], [306, 1.2]].map(([x, s]) => at(x, 146, 0, s, '<path d="M-2 0h4v-8h-4z" fill="#8a6449"/><path d="M0 -44L14 -6H-14Z" fill="#4a8367"/><path d="M0 -44L7 -25Q3 -28 0 -25T-7 -25ZM-10 -17Q-5 -22 0 -17T10 -17L14 -6Q7 -11 0 -7T-14 -6Z" fill="#fffdf8"/>')).join('')}
    <path d="M0 144H320V182H0Z" fill="#f4f8fa"/><path d="M0 172H320V184H0Z" fill="#dbe6ec"/>
    <path d="M0 183H320V188H0Z" fill="${YEL}"/><path d="M0 183${[...Array(16)].map(() => 'h8q6 14 12 0').join('')}V240H0Z" fill="#4a5257"/><path d="M0 183${[...Array(16)].map(() => 'h8m12 0').join('')}" stroke="${YEL}" stroke-width="5"/><path d="${[...Array(16)].map((_, i) => `M${i * 20 + 8} 181.500v1.500q6 14 12 0v-1.500z`).join('')}" fill="#f4f8fa"/>
    ${at(156, 178, -2, 1.75, car(0, 0, 1, '#c9634e', '#a84c39'))}<path d="M96 176q14 -7 26 2t24 0h26q10 -8 22 0t24 -1V182H96Z" fill="#f4f8fa"/>${shake(156, 146, 66, 16)}
    <path d="M22 38h.1M58 66h.1M96 34h.1M112 74h.1M214 40h.1M236 72h.1M262 50h.1M300 34h.1M308 72h.1M16 92h.1M188 22h.1M136 18h.1M276 96h.1M40 116h.1" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
    <rect x="112" y="34" width="92" height="38" rx="14" fill="${WHITE}"/><path d="M150 70h18l-6 14z" fill="${WHITE}"/>${B(158, 62, 'ゴゴゴ', RED, 24)}
    ${tg(36, 162, 'ゆき', null, null, 13)}${tg(270, 162, 'せん', 284, 184, 13)}${tg(36, 208, 'みぞ', 54, 187, 13)}
    ${B(190, 225, 'せんが みえなくても ゴゴゴ', WHITE, 15)}`);

  // ほっかいどう（経度・緯度から）
  const HK = [141.94,45.52,142.1,45.35,142.58,44.94,142.97,44.58,143.36,44.36,143.8,44.18,144.28,44.02,144.67,43.93,145,44.08,145.33,44.34,145.2,44.02,145.13,43.66,145.32,43.57,145.2,43.4,145.35,43.28,145.82,43.38,145.5,43.2,145.1,43.05,144.85,43.02,144.38,42.97,144.05,42.94,143.7,42.7,143.33,42.28,143.25,41.93,142.93,42.12,142.77,42.16,142.3,42.36,141.92,42.56,141.6,42.63,141.35,42.54,141,42.3,140.87,42.46,140.7,42.57,140.38,42.51,140.28,42.26,140.58,42.11,140.83,42.05,141.18,41.81,140.95,41.72,140.72,41.8,140.44,41.67,140.2,41.4,140.05,41.45,140.12,41.87,139.85,42.2,139.85,42.42,140.05,42.68,140.4,42.82,140.5,42.98,140.34,43.33,140.78,43.2,141,43.2,141.35,43.25,141.42,43.4,141.35,43.7,141.63,43.94,141.7,44.36,141.73,44.88,141.67,45.4,141.77,45.4];
  const R5 = [140.73,41.79,140.67,42,140.58,42.1,140.28,42.26,140.38,42.51,140.75,42.9,140.78,43.18,141,43.18,141.35,43.06];
  const geo = (a, x, y, k) => a.reduce((s, v, i) => i % 2 ? s : s + `${i ? 'L' : 'M'}${n1(x + (v - 139.8) * k)} ${n1(y - (a[i + 1] - 41.3) * k * 1.37)}`, '');
  add('rd-rs-yakumo', '320 246', 'ほっかいどうやくもちょうのこくどう5ごうでしょうめんしょうとつのじこがつづいたことがきっかけで、2000ねんにけんきゅうがはじまった', `
    ${bg(246, '#8fc0d6')}<path d="M10 30q8 -5 16 0t16 0M250 60q8 -5 16 0t16 0M20 88q8 -5 16 0t16 0M272 150q8 -5 16 0t16 0" stroke="#c3e0ea" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="${geo(HK, 72, 199, 31)}Z" fill="#6f9a72" transform="translate(3 5)" stroke="#6f9a72" stroke-width="3" stroke-linejoin="round"/><path d="${geo(HK, 72, 199, 31)}Z" fill="#a9c79a" stroke="#a9c79a" stroke-width="3" stroke-linejoin="round"/>
    <path transform="translate(-4 -16)" d="M150 122l10 -20l8 13l8 -18l13 25zM164 78l7 -13l8 13zM206 98l7 -13l8 13z" fill="#7fab7c"/><path transform="translate(-4 -16)" d="M160 102l-4 8l4 -2l4 2zM176 97l-4.500 9l4 -2l5 2z" fill="${WHITE}"/>
    <path d="${geo(R5, 72, 199, 31)}" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${geo(R5, 72, 199, 31)}" stroke="#e08a4a" stroke-width="2.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="86.900" cy="158.200" r="11" fill="${RED}" opacity=".25"/><circle cx="86.900" cy="158.200" r="6" fill="${RED}" stroke="${WHITE}" stroke-width="2"/>
    ${tg(51, 124, 'やくもちょう', 85, 155, 12.5)}${tg(62, 82, 'こくどう 5ごう', 101.5, 131, 12)}${tg(181, 116, 'ほっかいどう', null, null, 12.5)}
    <circle cx="256" cy="170" r="50" fill="${WHITE}"/><clipPath id="rd-rs-yakumo-c"><circle cx="256" cy="170" r="46"/></clipPath><g clip-path="url(#rd-rs-yakumo-c)"><path d="M200 116H310V226H200Z" fill="#a9c79a"/><path d="M200 116H310V146H200Z" fill="#cfe5ec"/><path d="M204 146L228 128L248 142L276 124L310 146Z" fill="#8fb0a0"/><path d="M200 166H310V198H200Z" fill="${ROAD}"/><path d="M200 182H310" stroke="${YEL}" stroke-width="3"/>${car(227, 190, 0.62, '#5f97c4', '#3f78a6')}${car(285, 190, 0.62, '#c9634e', '#a84c39', -1)}</g><path d="M256 160l4 8l9 -3l-4 9l8 5l-9 3l0 9l-8 -5l-8 5l0 -9l-9 -3l8 -5l-4 -9l9 3z" fill="#f2cf6b"/>${B(256, 181, '！', RED, 15)}
    <path d="M92 162Q150 206 206 186" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="5 5" fill="none"/>
    ${tg(258, 26, '2000ねん', null, null, 15)}${band(246, 216, '2000ねん けんきゅう スタート', '#3f6f8c', 15.5)}`);

  // みぞを けずる きかい。(x, y) は ドラムの した
  const cutter = (x, y, s) => at(x, y, 0, s, `<path d="M-46 -30H34Q40 -30 40 -24V-10H-46Z" fill="#e0884a"/><path d="M-46 -18H40V-10H-46Z" fill="#c06f35"/><path d="M-46 -30H34Q39 -30 40 -26H-46Z" fill="#eda86f"/><path d="M-40 -62H6V-57H-40Z" fill="#c06f35"/><path d="M-37 -57h3v27h-3zM0 -57h3v27h-3z" fill="#8a7a69"/>${at(-18, -20, 0, 0.85, person(0, 0, 1, { legs: false, top: '#4f7fa8' }) + helmet)}<path d="M-42 -30H8V-26H-42Z" fill="#eda86f"/><path d="M14 -25h18M14 -21h18" stroke="#a85f2c" stroke-width="2"/><circle cx="28" cy="-9" r="9" fill="#2b2f32"/><circle cx="28" cy="-9" r="4" fill="#b7bdbf"/><circle cx="-36" cy="-9" r="9" fill="#2b2f32"/><circle cx="-36" cy="-9" r="4" fill="#b7bdbf"/><circle cx="-6" cy="-6" r="11" fill="#5d6c75"/><path d="${[...Array(8)].map((_, i) => { const a = i * 0.785 + 0.4; return `M${n1(-6 + Math.cos(a) * 9)} ${n1(-6 + Math.sin(a) * 9)}L${n1(-6 + Math.cos(a) * 13.5)} ${n1(-6 + Math.sin(a) * 13.5)}`; }).join('')}" stroke="#48555c" stroke-width="3.500" stroke-linecap="round"/><circle cx="-6" cy="-6" r="4" fill="#c3cdd1"/>`);
  const P8 = PV(52, 70, 196);
  add('rd-rs-usa', '320 246', 'アメリカでは1955ねんにニュージャージーしゅうで「うたうろかた」としてはじめてつくられた。1980ねんだいのこうはんに、できたみちにみぞをけずるほうほうがひろまった', `
    <clipPath id="rd-rs-usa-c"><path d="M0 0H160V206H0Z"/></clipPath><g clip-path="url(#rd-rs-usa-c)"><path d="M0 0H160V246H0Z" fill="#f0e2c4"/>${cloud(24, 58, 0.6)}<path d="M0 88Q40 76 84 86T160 80V206H0Z" fill="#b9c48e"/>
    ${P8.s(-90, 220, 86, 206, '#cbbd98')}${P8.s(-90, 90, 86, 206, ROAD)}${P8.s(90, 160, 86, 206, '#a7aba6')}${P8.s(87, 92, 86, 206, WHITE)}${P8.g(98, 154, 88, 206, '#6b7478', 0.1, 0.45)}${P8.s(2, 6, 86, 206, WHITE)}</g>
    ${shadow(50, 171, 32, 4, 0.3)}${at(50, 172, 0, 1.45, `<path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-23 -4V-20Q-22 -25 -18 -23L-12 -19H12L18 -23Q22 -25 23 -20V-4Z" fill="#5fa6a0"/><path d="M-14 -19Q-12 -32 -6 -33H6Q12 -32 14 -19Z" fill="#7dbdb6"/><path d="M-10 -20Q-9 -29 -5 -29.500H5Q9 -29 10 -20Z" fill="#dcebee"/><path d="M-23 -9H23V-4H-23Z" fill="#d6dcd8"/><circle cx="-18.500" cy="-15" r="2.600" fill="${RED}"/><circle cx="18.500" cy="-15" r="2.600" fill="${RED}"/><rect x="-5" y="-15" width="10" height="4.500" rx="1" fill="${WHITE}"/>`)}
    <path d="M112 116v-20l12 -3v19M136 104v-18l12 -3v17" stroke="${RED}" stroke-width="2.600" fill="none"/><path d="M109 117h.1M121 113h.1M133 105h.1M145 101h.1" stroke="${RED}" stroke-width="7.500" stroke-linecap="round"/>
    <path d="M160 0H320V246H160Z" fill="#cfe5ec"/><path d="M160 104L196 78L230 98L272 70L320 102V160H160Z" fill="#b9a88f"/><path d="M160 116Q240 104 320 118V170H160Z" fill="#b9c48e"/>
    <path d="M160 164H320V206H160Z" fill="#a7aba6"/><path d="M160 164H320V167H160Z" fill="#c9ccc6"/><path d="M160 182H320V206H160Z" fill="#8a8f8b"/><path d="${[0, 1, 2, 3, 4, 5].map(i => `M${164 + i * 13} 163.500h9q-4.500 10 -9 0z`).join('')}" fill="#4a5257"/>
    ${cutter(252, 162, 1.1)}<path d="M228 154q-8 -4 -12 -12M230 150q-4 -8 -4 -14M224 158q-10 0 -18 -6" stroke="#8d8674" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 6"/>
    ${going(282, 88, 308, 88, '#d9753f', 6)}
    ${tg(80, 20, '1955ねん', null, null, 14)}${T(80, 46, 'ニュージャージーしゅう', 12.5)}${tg(240, 20, '1980ねんだい こうはん', null, null, 12.5)}${T(240, 46, 'できた みちを けずる', 12.5)}
    ${tg(112, 173, 'ろかたの みぞ', 110, 150, 12)}${tg(37, 195, 'しゃどう', null, null, 12)}${bar}
    <path d="M0 206H160V246H0Z" fill="#6b5236"/><path d="M160 206H320V246H160Z" fill="#48555c"/>${B(80, 231, '「うたう ろかた」', WHITE, 15)}${B(240, 231, 'けずる ほうほう', WHITE, 15)}<circle cx="160" cy="226" r="11" fill="${WHITE}"/><path d="M157 219L164 226L157 233Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`);

  const P9 = PV(56, 60, 200), P10 = PV(242, 60, 200);
  const bike = (x, y, s) => at(x, y, 0, s, `<path d="M-2 -20H2V0H-2Z" fill="#2b2f32"/><path d="M-9 -33H9" stroke="#48555c" stroke-width="2.500" stroke-linecap="round"/><path d="M-6 -14L-3 -6M6 -14L3 -4" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><path d="M-7 -36Q0 -42 7 -36L6 -16Q0 -13 -6 -16Z" fill="#e5b844"/><path d="M-6 -35L-9 -31M6 -35L9 -31" stroke="#e5b844" stroke-width="4" stroke-linecap="round"/><circle cy="-45" r="7.500" fill="#5a4334"/><path d="M-8.500 -46Q-8 -55 0 -55T8.500 -46Z" fill="${WHITE}"/><path d="M-4 -53v7M0 -54v8M4 -53v7" stroke="#c3cdd1" stroke-width="1.500"/><path d="M-4 -17H4V-14H-4Z" fill="${INK}"/><circle cy="-11" r="2" fill="${RED}"/>`);
  add('rd-rs-usa-vs-japan', '320 250', 'アメリカのこうそくどうろはろかたのはばが5メートルいじょう。にっぽんのかたがわ1しゃせんのみちにはふかすぎるとしんぱいされた', `
    <clipPath id="rd-rs-usa-vs-japan-a"><path d="M0 0H160V250H0Z"/></clipPath><clipPath id="rd-rs-usa-vs-japan-b"><path d="M160 0H320V250H160Z"/></clipPath>
    <g clip-path="url(#rd-rs-usa-vs-japan-a)"><path d="M0 0H160V250H0Z" fill="#cfe5ec"/>${cloud(110, 52, 0.7)}<path d="M0 76H160V250H0Z" fill="#c9bb8a"/><path d="M0 76L30 66L62 74L104 62L160 76Z" fill="#b89f7e"/>${P9.s(-120, 170, 76, 210, '#b5aa86')}${P9.s(-120, 66, 76, 210, ROAD)}${P9.s(66, 150, 76, 210, '#a7aba6')}${P9.s(63, 68, 76, 210, WHITE)}${P9.g(74, 104, 78, 204, '#5d6c75', 0.1, 0.45)}${P9.s(-36, -32, 76, 210, WHITE)}
    ${shadow(28, 172, 26, 4, 0.3)}${carF(28, 172, 1.2, '#c9634e', '#a84c39', true)}</g>
    <g clip-path="url(#rd-rs-usa-vs-japan-b)"><path d="M160 0H320V250H160Z" fill="#d9e8e4"/><path d="M160 78L206 48L236 74L276 40L320 74V90H160Z" fill="#8fb583"/><path d="M160 76H320V250H160Z" fill="#a9c79a"/>${tree(180, 100, 0.9)}${tree(300, 98, 0.8)}${P10.s(164, 326, 76, 210, '#c9bd9f')}${P10.s(174, 316, 76, 210, ROAD)}${P10.s(178, 181, 76, 210, WHITE)}${P10.s(309, 312, 76, 210, WHITE)}${P10.s(243, 249, 76, 210, YEL)}
    ${shadow(274, 158, 20, 3, 0.3)}${carF(270, 158, 0.92, '#5f97c4', '#3f78a6')}${shadow(204, 190, 13, 3, 0.3)}${bike(204, 190, 1.35)}</g>
    <path d="M71 202H143" stroke="${INK}" stroke-width="2"/><path d="M68 202l8 -4.500v9zM146 202l-8 -4.500v9z" fill="${INK}"/>${tg(110, 184, '5m いじょう', null, null, 12.5)}${tg(124, 128, 'ろかた', 88, 124, 12.5)}
    ${tg(80, 22, 'アメリカ', null, null, 14)}${tg(240, 22, 'にっぽん', null, null, 14)}${bar}
    <path d="M0 210H160V250H0Z" fill="#6b5236"/><path d="M160 210H320V250H160Z" fill="#48555c"/>${B(80, 235, 'ろかたが ひろい', WHITE, 14.5)}${B(240, 227, 'せまい・じてんしゃも', WHITE, 14)}${T(240, 244, 'ふかすぎると しんぱい', 12, '#ffe9a8')}`);

  add('rd-rs-depth', '320 256', 'よこはば350ミリ、ふかさ9・12・15ミリの3しゅるいをためした。12ミリはじてんしゃやバイクにあぶなくなく、しらせるちからもたかいので、きいろの2ほんせんにつかう', `
    ${bg(256, '#d9e8e4')}<path d="M0 74Q80 56 160 70T320 62V256H0Z" fill="#a9c79a"/><path d="M0 206H320V256H0Z" fill="#48555c"/><rect x="111" y="44" width="98" height="156" rx="12" fill="${WHITE}" opacity=".55"/>
    ${[[56, 9], [160, 12], [264, 15]].map(([x, d]) => { const h = d * 1.8, a = x - 46, m = d === 12; return `${shadow(x, 154, 48, 5)}<path d="M${a} 104L${a + 10} 74H${x + 36}L${x + 46} 104Z" fill="${ROAD}"/>${m ? `<path d="M${x - 15} 104L${x - 12} 74h8l-2 30zM${x + 6} 104L${x + 4} 74h8l3 30z" fill="${YEL}"/>` : ''}<path d="M${a} 104H${x + 46}V152H${a}Z" fill="#4a5257"/><path d="M${a} 104H${x + 46}V107H${a}Z" fill="#8d9ca4"/>${dots(a, 134, 92, 17, 22, d, '#7f898e', 2.6)}<path d="M${x - 28} 104L${x - 26} 90H${x + 26}L${x + 28} 104V${104 + h}H${x - 28}Z" fill="#23282b"/><path d="M${x - 26} 90H${x + 26}L${x + 28} 104V${104 + h}L${x + 26} ${n1(90 + h)}H${x - 26}Z" fill="#363e42"/><path d="M${x - 26} ${n1(90 + h)}H${x + 26}L${x + 28} ${104 + h}H${x - 28}Z" fill="#5d6c75"/>
      <path d="M${x + 16} 106V${102 + h}M${x + 11} 105h10M${x + 11} ${103 + h}h10" stroke="#ffe9a8" stroke-width="2.200"/>`; }).join('')}
    <path d="M30 70H82" stroke="${INK}" stroke-width="2"/><path d="M27 70l7 -4v8zM85 70l-7 -4v8z" fill="${INK}"/>${tg(52, 54, 'はば 350ミリ', null, null, 12)}
    ${tg(56, 166, '9ミリ', null, null, 14)}${tg(160, 166, '12ミリ', null, null, 14)}${tg(264, 166, '15ミリ', null, null, 14)}${tg(168, 58, 'きいろの 2ほんせん', null, null, 11.5)}
    ${ok(160, 190, 12)}${at(134, 200, 0, 0.44, bike(0, 0, 1))}
    ${tg(160, 22, 'ふかさを 3しゅるい ためした', null, null, 13.5)}${B(160, 227, '12ミリを えらんだ', WHITE, 16)}${T(160, 246, 'じてんしゃに あぶなくなくて よく しらせる', 12, '#ffe9a8')}`);

  add('rd-rs-first', '320 240', '2002ねん7がつ22にち、こくどう5ごうのやくもちょうではじめてせこうされた', `
    ${bg(240, '#bfe0ec')}${sun(292, 30, 13)}${cloud(30, 62, 0.8)}<path d="M0 96L70 62L128 90L196 52L262 90L320 70V120H0Z" fill="#8fb0a0"/><path d="M0 100H320V116H0Z" fill="#7fb6d0"/><path d="M0 112Q100 106 200 112T320 110V146H0Z" fill="#a9c79a"/>${tree(24, 126, 1)}${tree(284, 122, 0.9)}
    <path d="M0 134H320V206H0Z" fill="${ROAD}"/><path d="M0 138H320" stroke="${WHITE}" stroke-width="2.500"/><path d="M0 201H320" stroke="${WHITE}" stroke-width="3.500"/><path d="M0 167H320V171H0ZM0 176H320V180H0Z" fill="${YEL}"/>
    <path d="${[...Array(14)].map((_, i) => `M${4 + i * 13} 162h7l-1.500 23h-7z`).join('')}" fill="${GROOVE}"/><path d="${[...Array(14)].map((_, i) => `M${4 + i * 13} 162h2.500l-1.500 23h-2.500z`).join('')}" fill="#1f2527"/>
    ${shadow(226, 178, 64, 5, 0.3)}${cutter(226, 176, 1.3)}<path d="M196 170q-10 -4 -14 -14M192 174q-10 0 -18 -8" stroke="#d6dcd8" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/>${going(286, 158, 312, 158, '#f0a04b', 7)}
    ${at(120, 153, 0, 1, person(0, 0, 1.15, { top: '#e0884a', bottom: '#4f5d6e' }) + at(0, 0, 0, 1.15, helmet))}${cone(154, 152, 0.7)}${cone(88, 152, 0.7)}
    ${tg(118, 26, '2002ねん 7がつ22にち', null, null, 15)}${tg(56, 192, 'けずった みぞ', 97, 180, 12)}
    ${band(240, 206, 'こくどう 5ごう やくもちょう', '#4f6b57', 15.5)}`);

  // ========== くらべた けっか ==========
  const flower = (x, y, s) => at(x, y, 0, s, `<path d="M0 0Q2 12 -1 24M0 14q8 -1 9 -8q-8 0 -9 8" stroke="#5f9f7f" stroke-width="2.500" fill="#5f9f7f"/><path d="M0 -9a4 5 0 0 1 4 6a5 4 0 0 1 3 7a5 4 0 0 1 -7 3a5 4 0 0 1 -7 -3a5 4 0 0 1 3 -7a4 5 0 0 1 4 -6z" fill="${WHITE}"/><circle cy="1" r="3" fill="#f2cf6b"/>`);
  add('rd-rs-result24', '320 250', '24かしょでくらべると、じこは42けんから20けんに、なくなったひとは20にんから6にんにへった', `
    ${bg(250, '#d3e7ed')}${cloud(24, 26, 0.6)}${cloud(300, 22, 0.6)}<path d="M0 60Q90 40 170 54T320 46V250H0Z" fill="#b9cfa8"/><path d="M0 136H320V250H0Z" fill="#a9c79a"/><path d="M0 218H320V250H0Z" fill="#4f6b57"/>
    ${[[70, 42, 0, 'けん'], [98, 20, 1, 'けん'], [156, 20, 0, 'にん'], [184, 6, 1, 'にん']].map(([y, v, k, u]) => `<path d="M112 ${y}h${v * 3.3}v22h${-v * 3.3}z" fill="${k ? '#3f8f72' : RED}"/><path d="M112 ${y}h${v * 3.3}v5h${-v * 3.3}z" fill="${WHITE}" opacity=".25"/>${ink(130 > 112 + v * 3.3 ? 0 : 131, y + 16, k || v ? (v > 9 ? (k ? 'あと' : 'まえ') : '') : '', 13)}${T(n1(119 + v * 3.3), y + 17, `${v}${u}`, 15, '', 'start', 700)}`).join('')}
    <path d="M110 64h2.500v62H110zM110 150h2.500v62H110z" fill="${INK}"/>
    ${tg(56, 62, 'じこ', null, null, 14)}${shadow(56, 116, 32, 4)}${car(56, 117, 1.1, '#5f97c4', '#3f78a6')}${tg(56, 150, 'なくなった ひと', null, null, 12)}${flower(44, 180, 1.05)}${flower(66, 176, 1.15)}
    ${tg(160, 24, '24かしょ（2ねんずつ）', null, null, 14)}${B(160, 239, 'みぞを つけたら へった', WHITE, 16)}`.replace(/<text[^>]*><\/text>/g, '') + T(150, 200, '（あと）', 13, '').replace('x="150"', 'x="210"'));

  const P11 = PV(160, 84, 226);
  add('rd-rs-result152', '320 260', '152かしょでくらべても、しょうめんしょうとつのじこは150けんから75けんにはんぶんになり、なくなったひとは46にんから16にんにへった', `
    ${bg(260, '#e9e2cf')}<path d="M0 116L56 66L100 100L160 54L226 104L270 76L320 108V190H0Z" fill="#d3d2bd"/><path d="M160 54L143 67L152 66L160 73L168 65L177 67ZM56 66L45 76L56 74L66 74Z" fill="${WHITE}"/><path d="M0 184H320V260H0Z" fill="#a3b98c"/><path d="M0 200H320V228H0Z" fill="${ROAD}"/><path d="M0 214H320" stroke="${YEL}" stroke-width="4"/><path d="${[...Array(27)].map((_, i) => `M${i * 12 + 3} 210h5v8h-5z`).join('')}" fill="${GROOVE}"/>
    ${[[24, 150, 0, 'けん'], [86, 75, 1, 'けん'], [182, 46, 0, 'にん'], [244, 16, 1, 'にん']].map(([x, v, k, u]) => { const h = n1(v * 0.7); return `<path d="M${x} ${190 - h}h48v${h}h-48z" fill="${k ? '#3f8f72' : RED}"/><path d="M${x} ${190 - h}h12v${h}h-12z" fill="${WHITE}" opacity=".18"/>${B(x + 24, n1(184 - h), `${v}${u}`, '', 14.5)}${T(x + 24, 205, k ? 'あと' : 'まえ', 13, WHITE)}`; }).join('')}
    <path d="M14 190H146M172 190H304" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>
    ${tg(90, 52, 'しょうめん しょうとつ', null, null, 12.5)}${tg(238, 104, 'なくなった ひと', null, null, 12.5)}${flower(268, 128, 0.9)}
    ${going(78, 90, 100, 112, '#c97f3e', 5)}${tg(160, 22, '152かしょ', null, null, 14.5)}
    ${band(260, 226, 'じこは はんぶんに', '#4f6b57', 16)}`.replace(/M14 190H146M172 190H304/, 'M16 190H142M174 190H300'));

  const P12 = PV(150, 74, 206);
  add('rd-look-rs', '320 246', 'ほっかいどうなどのこくどうで、うしろのせきから、センターラインのうえにみじかいみぞがならんでいるかみる', `
    ${bg(246, '#bfe0ec')}${cloud(90, 40, 0.9)}<path d="M0 88L70 52L112 80L176 34L236 82L282 58L320 80V120H0Z" fill="#9db7bf"/><path d="M176 34L158 48L168 46L176 54L184 46L196 50Z" fill="${WHITE}"/><path d="M0 86H320V206H0Z" fill="#a9c79a"/>${tree(66, 104, 0.9)}${tree(262, 104, 1)}
    ${P12.s(-20, 460, 86, 206, '#cbbd98')}${P12.s(0, 440, 86, 206, ROAD)}${P12.s(10, 17, 86, 206, WHITE)}${P12.s(214, 232, 86, 206, YEL)}${P12.g(203, 243, 86, 206, GROOVE, 0.12, 0.42)}
    <path d="M0 0H320V246H0ZM54 26Q40 28 34 44L14 148Q12 158 22 158H298Q308 158 306 148L286 44Q280 28 266 26Z" fill="#4a4f52" fill-rule="evenodd"/><path d="M0 0H320V14H0Z" fill="#5f666a"/><rect x="130" y="20" width="60" height="17" rx="6" fill="#2f3437"/><rect x="134" y="23" width="52" height="11" rx="4" fill="#a9c4cf"/>
    <path d="M0 158H320V180H0Z" fill="#33393c"/><path d="M0 158H320V162H0Z" fill="#6b7478"/><path d="M196 168a34 26 0 0 1 68 0" stroke="#1f2325" stroke-width="6" fill="none"/>
    ${[72, 230].map(x => `<path d="M${x - 9} 146h4v16h-4zM${x + 5} 146h4v16h-4z" fill="#aab6bc"/>`).join('')}<circle cx="230" cy="130" r="19" fill="#5a4334"/><path d="M212 134a5 6 0 0 0 0 8M248 134a5 6 0 0 1 0 8" fill="#f3cfae"/><path d="M196 172L204 156H256L264 172Z" fill="#6a98bd"/>
    ${[72, 230].map(x => `<rect x="${x - 25}" y="124" width="50" height="30" rx="11" fill="#b98f63"/><rect x="${x - 25}" y="124" width="50" height="8" rx="4" fill="#d3ab7c"/><path d="M${x - 46} 214V176Q${x - 46} 160 ${x - 30} 160H${x + 30}Q${x + 46} 160 ${x + 46} 176V214Z" fill="#b98f63"/><path d="M${x - 46} 176Q${x - 46} 160 ${x - 30} 160H${x + 30}Q${x + 46} 160 ${x + 46} 176Q${x + 42} 168 ${x + 30} 168H${x - 30}Q${x - 42} 168 ${x - 46} 176Z" fill="#d3ab7c"/><path d="M${x - 24} 184H${x + 24}V214H${x - 24}Z" fill="#a47b51"/>`).join('')}
    <circle cx="151" cy="188" r="21" fill="#6b4c36"/><path d="M130 190Q126 214 134 218H168Q176 214 172 190Z" fill="#6b4c36"/>
    <path d="M154 164L172 122" stroke="#f0a04b" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round"/>
    ${tg(106, 64, 'みぞ ならんでる？', 173, 113, 12.5)}
    ${band(246, 212, 'うしろの せきから みて みよう', '#4f7257', 15)}`);

  // ========== むかしの みち ==========
  const pine = (x, y, s) => at(x, y, 0, s, '<path d="M-3 0Q0 -20 -5 -34L0 -36Q6 -20 4 0Z" fill="#8a5f42"/><path d="M-22 -28Q-24 -36 -14 -37Q-8 -44 2 -40Q12 -42 15 -34Q22 -30 16 -26Q-4 -22 -22 -28Z" fill="#4a8367"/><path d="M-15 -42Q-16 -50 -6 -51Q0 -58 8 -52Q18 -50 14 -43Q0 -38 -15 -42Z" fill="#5f9f7f"/><path d="M-13 -34Q-8 -40 0 -37M-7 -48Q-2 -53 4 -50" stroke="#8cc0a4" stroke-width="2.500" fill="none" stroke-linecap="round"/>');
  // きものの 人（よこむき、右むき。(x, y) は 足もと）。geta で たかげた
  const edo = (x, y, s, o = {}) => { const { robe = '#5f7f9f', dark = '#48657f', obi = '#c9634e', flip = 1, kasa = false, geta = 0, arm = [[0, -34], [8, -28], [13, -34]], lean = 0, pack: pk = false } = o, e = arm[arm.length - 1], g = geta;
    const foot = (a, b) => `<path d="M${a} ${-13 - g}L${b} ${-3 - g}" stroke="#f3cfae" stroke-width="4" stroke-linecap="round"/><path d="M${b - 1} ${-2 - g}h4.500" stroke="#f3cfae" stroke-width="3.500" stroke-linecap="round"/>${g ? `<path d="M${b - 5} ${-g - 0.6}h12v2.400h-12zM${b - 3} ${1 - g}h2.400V0h-2.400zM${b + 3} ${1 - g}h2.400V0h-2.400z" fill="#8a5a34"/>` : `<path d="M${b - 3.500} -0.500h8" stroke="#a9834f" stroke-width="2" stroke-linecap="round"/>`}`;
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${foot(-3, -5)}${foot(3, 5)}<g transform="rotate(${lean} 0 ${-14 - g})"><g transform="translate(0 ${-g})">${pk ? '<path d="M-14 -36h9v14h-9z" fill="#a9834f"/><path d="M-14 -36h9v4h-9z" fill="#c9a566"/>' : ''}<path d="M-6 -38Q0 -41 6 -37L8 -11H-8Z" fill="${robe}"/><path d="M-6 -38Q-2 -40 0 -39L-2 -11H-8Z" fill="${dark}"/><path d="M-6.500 -26H7V-21.500H-7Z" fill="${obi}"/><circle cx="1" cy="-47" r="8.500" fill="#f3cfae"/><path d="M8.500 -47l1.800 1.600l-2 1.200z" fill="#f3cfae"/><path d="M2 -55Q-7 -57 -8 -47Q-8 -41 -4 -40Q-2 -44 -1 -48Q1 -52 2 -55Z" fill="#3f342c"/><path d="M-6 -56Q-2 -60 3 -57.500L2 -54.500Q-2 -56 -5 -53Z" fill="#3f342c"/><circle cx="5" cy="-47" r="1.100" fill="${INK}"/><circle cx="3.500" cy="-43.500" r="1.700" fill="#e3aab2"/><path d="M5.500 -42.200Q6.800 -41.500 7.800 -42.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>${kasa ? '<path d="M-13 -50L1 -61L15 -50Q1 -46 -13 -50Z" fill="#d9b978"/><path d="M1 -61L15 -50Q8 -48 3 -47.800Z" fill="#b8955e"/>' : ''}<path d="${pl(arm)}" stroke="${robe}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(arm)}" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".18"/><circle cx="${e[0]}" cy="${e[1]}" r="2.800" fill="#f3cfae"/></g></g></g>`; };
  const P13 = PV(150, 62, 206);
  add('rd-hist-edo-road', '320 250', 'えどじだいのかいどうは、じゃりとすなでかためたつちのみち。みちはばはやく9メートル、なみきをうえ、1りごとにいちりづかをきずいた', `
    ${bg(250, '#cfe5ec')}${cloud(40, 34, 0.9)}${cloud(286, 30, 0.7)}<path d="M96 78L144 40H158L206 78Z" fill="#8fb0c0"/><path d="M130 51L144 40H158L172 51L163 49L156 55L149 49L140 54Z" fill="${WHITE}"/><path d="M0 80Q80 66 150 78T320 70V250H0Z" fill="#a9c79a"/><path d="M0 120Q60 110 110 122L60 206H0Z" fill="#b8cf9e"/>
    ${P13.s(46, 254, 78, 206, '#d8bd8d')}${P13.s(46, 62, 78, 206, '#b8955e')}${P13.s(238, 254, 78, 206, '#b8955e')}
    ${dots(118, 124, 64, 24, 16, 3, '#a98d5f', 3)}${dots(90, 150, 120, 50, 34, 5, '#9c8b6c', 4.6)}${dots(90, 146, 120, 54, 34, 11, '#f0dfb8', 3)}
    ${pine(128, 84, 0.42)}${pine(172, 84, 0.42)}${pine(116, 98, 0.75)}${pine(186, 98, 0.75)}${pine(88, 132, 1.25)}${pine(206, 128, 1.15)}
    ${shadow(272, 158, 48, 5)}<path d="M226 158Q236 116 272 114T318 158Z" fill="#7fab6c"/><path d="M272 114Q306 116 318 158H280Q290 130 272 114Z" fill="#6a9659"/><path d="M269 118h7l1 -26h-8z" fill="#8a6449"/><circle cx="272" cy="78" r="20" fill="#5f9f7f"/><circle cx="265" cy="71" r="9" fill="#8cc0a4" opacity=".6"/>
    ${shadow(146, 170, 15, 3)}${edo(146, 170, 0.95, { kasa: true, pack: true, robe: '#6f8f78', dark: '#577460', arm: [[0, -34], [7, -27], [13, -28]] })}<path d="M158 141V171" stroke="#8a5f42" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M50 198H250" stroke="${INK}" stroke-width="2"/><path d="M46 198l9 -5v10zM254 198l-9 -5v10z" fill="${INK}"/>${tg(150, 192, 'はば やく 9メートル', null, null, 13)}
    ${tg(36, 82, 'なみき', 80, 94, 13)}${tg(51, 164, 'じゃりと すな', 104, 176, 12)}${tg(272, 176, 'いちりづか', 272, 136, 12.5)}
    ${band(250, 206, '1りごとに いちりづか', '#6b5236', 16)}`);

  add('rd-hist-geta', '320 246', 'すこしのあめでもふかいどろになり、ひとはたかげたをはいてあるいた', `
    ${bg(246, '#b9c6c8')}${cloud(40, 20, 1.2, '#96a6ab')}${cloud(170, 14, 1.4, '#a3b1b5')}${cloud(286, 22, 1.2, '#96a6ab')}
    <path d="M0 86L16 62H112L128 86Z" fill="#6f7b82"/><path d="M0 86H120V146H0Z" fill="#c9ad82"/><path d="M10 94H50V146H10ZM62 94H108V120H62Z" fill="#8a6a48"/><path d="M18 94v52M26 94v52M34 94v52M42 94v52M70 94v26M78 94v26M86 94v26M94 94v26M102 94v26" stroke="#e6d3a8" stroke-width="3"/>${pine(296, 146, 1.4)}
    <path d="M0 140Q60 132 130 142T320 138V246H0Z" fill="#8a6446"/><path d="M0 164Q90 154 190 166T320 160V246H0Z" fill="#76533a"/>
    <path d="M12 176q16 -8 34 0q-12 8 -34 0zM250 154q16 -7 32 0q-14 7 -32 0zM26 156q10 -5 22 0q-10 5 -22 0z" fill="#93b0b8"/><path d="M60 190q14 -5 26 0M12 200q12 -4 24 0M118 152q10 -4 20 0" stroke="#5f422e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${edo(112, 192, 1.65, { geta: 9, robe: '#5f7f9f', dark: '#48657f', arm: [[0, -34], [8, -29], [12, -37]] })}<path d="M88 192q6 -5 14 -4t24 0t16 4q-12 8 -28 7t-26 -7z" fill="#76533a"/><path d="M92 188q8 -4 14 -1M118 187q8 -4 14 0" stroke="#5f422e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M132 116V44" stroke="#6b4c36" stroke-width="3" stroke-linecap="round"/><path d="M76 70Q92 40 132 36Q172 40 188 70Q160 62 132 62T76 70Z" fill="#d9a24f"/><path d="M132 36Q172 40 188 70Q160 62 132 62Z" fill="#b87f35"/><path d="M132 36Q106 44 100 65M132 36V62M132 36Q158 44 164 65" stroke="#8f5f26" stroke-width="1.500" fill="none"/>
    <path d="M136 188L186 158M136 194L190 184" stroke="${WHITE}" stroke-width="2"/><circle cx="246" cy="148" r="58" fill="${WHITE}"/><clipPath id="rd-hist-geta-c"><circle cx="246" cy="148" r="54"/></clipPath><g clip-path="url(#rd-hist-geta-c)"><path d="M190 90H304V206H190Z" fill="#cdd7d6"/><path d="M190 172H304V206H190Z" fill="#5f422e"/><path d="M222 146h10v44h-10zM262 146h10v44h-10z" fill="#8a5a34"/><path d="M222 146h4v44h-4zM262 146h4v44h-4z" fill="#a9743f"/><path d="M190 176Q206 170 220 176T246 174T274 176T304 172V206H190Z" fill="#76533a"/><path d="M206 136H288V148H206Z" fill="#a9743f"/><path d="M206 136H288V140H206Z" fill="#c9985c"/><path d="M216 90H240Q242 112 262 120Q282 124 280 136H214Q212 118 216 90Z" fill="#f3cfae"/><path d="M216 90H224Q220 116 224 136H214Q212 118 216 90Z" fill="#dfb48f"/><path d="M234 136Q244 112 270 128" stroke="${RED}" stroke-width="4.500" fill="none" stroke-linecap="round"/></g>
    ${rain([[12, 48], [64, 34], [40, 104], [146, 98], [206, 50], [222, 74], [258, 52], [290, 70], [308, 50], [160, 126], [58, 128]], '#e6eef0')}
    ${tg(262, 82, 'たかげた', 267, 154, 13.5)}
    ${band(246, 212, 'どろが ふかくて あるきにくい', '#4a3527', 15.5)}`);

  add('rd-hist-1612', '320 250', '1612ねん、ばくふは「みずたまりやぬかるみのところは、すなといしでしきかためよ」とめいじた', `
    ${bg(250, '#d6e6e4')}${cloud(200, 26, 0.9)}<path d="M0 104Q70 84 150 98T320 88V170H0Z" fill="#a9c79a"/>${pine(304, 122, 0.9)}${pine(150, 108, 0.7)}
    <path d="M0 146H320V250H0Z" fill="#c4a273"/><path d="M0 164H320V250H0Z" fill="${SOIL}"/><path d="M0 160H320V167H0Z" fill="#d8bd8d"/>
    <path d="M26 56h6v96h-6zM102 56h6v96h-6z" fill="#7a5a3e"/><path d="M12 40L67 20L122 40V46L67 28L12 46Z" fill="#5f4632"/><path d="M12 46L67 28L122 46V48H12Z" fill="#7a5a3e"/><path d="M22 50H112V118H22Z" fill="#e6cd98"/><path d="M22 50H112V54H22Z" fill="#c9ad72"/><path d="M102 60v44M91 60v50M80 60v38M69 60v48M58 60v44M47 60v50M35 66v26" stroke="${INK}" stroke-width="3" stroke-dasharray="7 3 4 3 9 3" stroke-linecap="butt"/>
    <path d="M20 152Q24 134 40 142Q52 132 62 144Q74 134 84 146Q98 136 114 152Z" fill="#8fb583"/>
    <path d="M142 163Q176 192 214 163Z" fill="#6fa3bd"/><path d="M142 163H214L210 167H146Z" fill="#a9d0de"/><path d="M156 172q8 3 14 0" stroke="#dff0f6" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M232 163H314Q300 188 273 188T232 163Z" fill="#e2cb98"/>${pack(236, 160, 74, 27, 3, 5.5, 40, GR, 9, (x, y, r) => y + r < 161 + Math.sin(Math.max(0, Math.min(1, (x - 232) / 82)) * 3.14) * 26)}
    ${edo(204, 160, 1.15, { lean: 14, robe: '#6f8f78', dark: '#577460', obi: '#e5b844', arm: [[0, -34], [8, -28], [16, -27]] })}<path d="M222 112L250 122Q246 136 230 136Q216 130 222 112Z" fill="#a9834f"/><path d="M222 112L250 122L247 128L221 119Z" fill="#c9a566"/><path d="M228 112h.1M235 114h.1M242 117h.1" stroke="#b7bdbf" stroke-width="7" stroke-linecap="round"/><path d="M250 128h.1M256 136h.1M260 146h.1M252 142h.1M264 154h.1" stroke="#9da5a6" stroke-width="6" stroke-linecap="round"/><path d="M254 131h.1M261 140h.1M256 150h.1" stroke="#e2cb98" stroke-width="3.500" stroke-linecap="round"/>
    ${edo(294, 160, 1.15, { flip: -1, kasa: true, lean: 8, robe: '#a97a5f', dark: '#8a5f47', obi: '#4f6f8c', arm: [[0, -34], [7, -29], [11, -26]] })}<path d="M281 126V152" stroke="#7a5a3e" stroke-width="3.500"/><path d="M274 150h14v9h-14z" fill="#8a6449"/>
    ${tg(67, 192, '1612ねん おふれ', 67, 110, 13)}${tg(176, 200, 'みずたまり', 178, 173, 12.5)}${tg(272, 200, 'すなと いし', 272, 178, 12.5)}
    ${band(250, 214, 'すなと いしで しきかためる', '#6b4a33', 16)}`);
})();
