// 場面の図：まちのなか その34（しんかんせんの トンネルの ドンと ながい はな・トンネルの ひじょうの どうぐ）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const sec = (vx, vy, k, c = 0) => hs(n1(vx + c * k), n1(vy + 1.5 * k), n1(5 * k), n1(1.8 * k));
  const tube = (vx, vy, K, C, R, c = 0) => K.map((k, i) => `<path d="${sec(vx, vy, k, c)}" fill="${C[i]}"/>`).join('') + K.map((k, i) => { const q = K[i + 1]; return q ? `<path d="M${n1(vx + (c - 5) * k)} ${n1(vy + 1.5 * k)}H${n1(vx + (c + 5) * k)}L${n1(vx + (c + 5) * q)} ${n1(vy + 1.5 * q)}H${n1(vx + (c - 5) * q)}Z" fill="${R[i]}"/>` : ''; }).join('');
  const dash = (vx, vy, L, c = 0, col = WHITE) => `<path d="${L.map(([a, b]) => `M${n1(vx + (c - 0.1) * a)} ${n1(vy + 1.5 * a)}L${n1(vx + (c - 0.1) * b)} ${n1(vy + 1.5 * b)}H${n1(vx + (c + 0.1) * b)}L${n1(vx + (c + 0.1) * a)} ${n1(vy + 1.5 * a)}Z`).join('')}" fill="${col}"/>`;
  const edge = (vx, vy, a, b, c = 0, col = WHITE) => `<path d="${[-3.6, 3.6].map(e => `M${n1(vx + (c + e - 0.1) * a)} ${n1(vy + 1.5 * a)}L${n1(vx + (c + e) * b)} ${n1(vy + 1.5 * b)}L${n1(vx + (c + e + 0.1) * a)} ${n1(vy + 1.5 * a)}Z`).join('')}" fill="${col}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const gate = (cx, base, w, h, r, leg) => mt(`M${cx - w / 2 - 8} ${base}L${cx - w / 2} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}Z`, '#c3c9c8') + mt(`M${cx + w / 2 - 10} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}H${cx + w / 2 - 6}Z`, '#aab2b2') + mt(`M${cx - w / 2 - 4} ${base - h - 5}H${cx + w / 2 + 4}V${base - h + 4}H${cx - w / 2 - 4}Z`, '#e3e6e3') + mt(hs(cx, base, r + 6, leg), '#e3e6e3') + deep(cx, base, r, leg);
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const NAVY = '#36506b', BROWN = '#6b4a33', GOLD = '#fbe08a', AIR = '#a9d6ea', RC = '#c9634e', RD = '#a84c39', BC = '#6a98bd', BD = '#4f7fa8', YC = '#e0b040', YD = '#b98d2c';
  const run = c => `<circle cx="4.500" cy="-14.500" r="3.700" fill="${c}"/><g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 -8L-2 1" stroke-width="6"/><path d="M2 -8.500L8 -4L12 -7M0 -9L-7 -8L-10 -2" stroke-width="3"/><path d="M-1 1L6 5L4 13M-3 1L-6 8L-14 9" stroke-width="3.800"/></g>`;
  // ---------- この ファイルの ぶひん ----------
  const inn = (y0, y1, y2, x = 0, w = 320) => box(x, y0, w, y1 - y0, '#66747c') + box(x, n1(y0 + (y1 - y0) * 0.55), w, n1((y1 - y0) * 0.45), '#7a8890') + box(x, y0, w, 6, '#c9cfcf') + box(x, y0 + 5, w, 2.5, '#9aa5aa') + box(x, y1, w, y2 - y1, '#4d585e') + box(x, y1 - 3, w, 5, '#b7bdbf');
  const RED = '#e0703e', GRN = '#2f8f5b', GRD = '#26734a';
  // しんかんせん。(x, y) は はなの さきの した。s は 1メートルの おおきさ、L は はなの ながさ、W は どうたいの ながさ
  const nose = (x, y, s, L, W, c = '#5f9f7f') => {
    const H = 3.6 * s, f = u => 0.24 + 0.76 * (1 - (1 - u) ** 2), X = u => n1(-u * L * s), E = n1(-(L + W) * s), a = 0.4, b = a + 3 / L, h = k => n1(-k * H);
    return at(x, y, 0, 1, mt(`M${E} 0V${h(1)}H${X(1)}Q${X(0.5)} ${h(1)} 0 ${h(0.24)}Q${n1(0.4 * s)} ${h(0.05)} ${n1(-0.5 * s)} 0Z`, '#fffdf8') + mt(`M${E} 0V${h(0.36)}H${X(0.085)}L0 ${h(0.24)}Q${n1(0.4 * s)} ${h(0.05)} ${n1(-0.5 * s)} 0Z`, '#dfe6e8') + mt(`M${E} ${h(0.47)}H${X(0.164)}L${X(0.09)} ${h(0.37)}H${E}Z`, c)
      + mt('M' + [0, 0.25, 0.5, 0.75, 1].map(t => a + (b - a) * t).map(u => `${X(u)} ${h(f(u) - 0.07)}`).join('L') + `L${X(b + 0.3 / L)} ${h(f(a) - 0.1)}L${X(a + 0.4 / L)} ${h(f(a) - 0.17)}Z`, '#36424a')
      + (W > 2.4 ? `<path d="${[...Array(Math.floor((W - 1) / 1.7))].map((_, i) => `M${n1(-(L + 1.9 + i * 1.7) * s)} ${h(0.82)}h${n1(0.9 * s)}v${n1(0.2 * H)}h${n1(-0.9 * s)}z`).join('')}" fill="#5d7f94"/>` : '')
      + [L * 0.45, L + W * 0.55].map(k => box(n1(-k * s), 0, n1(3.2 * s), n1(0.6 * s), '#54636b')).join('') + `<circle cx="${X(0.075)}" cy="${h(0.3)}" r="${n1(0.045 * H)}" fill="#f2cf6b"/>`);
  };
  const rail = (y, b = 14) => box(0, y, 320, 4, '#8d9ca4') + box(0, y + 4, 320, b, '#d9d5c9');
  // あかい ランプと ボタンと しょうかきの はこ。(x, y) は はこの したの まんなか
  const unit = (x, y, s = 1, glow = 1) => at(x, y, 0, s, `${glow ? '<circle cy="-68" r="19" fill="#e2604c" opacity=".28"/>' : ''}<path d="M-9 -60V-68A9 9 0 0 1 9 -68V-60Z" fill="#e2604c"/><path d="M-5 -68A5 5 0 0 1 0 -73" stroke="#ffd9cf" stroke-width="2.500" fill="none" stroke-linecap="round"/><rect x="-12" y="-60" width="24" height="4" fill="#b7bdbf"/><rect x="-17" y="-56" width="34" height="56" rx="2" fill="#a84c39"/><rect x="-17" y="-56" width="31" height="53" rx="2" fill="#c9634e"/><circle cx="-1.500" cy="-42" r="8" fill="${WHITE}"/><circle cx="-1.500" cy="-42" r="5" fill="#d9503f"/><path d="M-13 -29H10V-6H-13Z" fill="#e9ded0"/><path d="M-5 -21q0 -3 4 -3t4 3v12h-8z" fill="#c9403a"/><path d="M-1 -24v-3h5M-5 -22q-4 3 -3 9" stroke="${INK}" stroke-width="1.500" fill="none"/>`);
  const phone = (x, y, s = 1) => at(x, y, 0, s, `<rect x="-22" y="-74" width="44" height="74" rx="3" fill="#2e7a5c"/><rect x="-22" y="-74" width="40" height="71" rx="3" fill="#3f9a75"/><rect x="-17" y="-68" width="30" height="34" rx="2" fill="${WHITE}"/><path d="M-12 -57Q-2 -66 8 -57V-52H3V-56Q-2 -59 -7 -56V-52H-12Z" fill="#2e7a5c"/><path d="M-8 -50H4L7 -39H-11Z" fill="#2e7a5c"/><circle cx="-2" cy="-44.500" r="3" fill="${WHITE}"/><path d="M12 -24v10" stroke="#dfe6e8" stroke-width="3" stroke-linecap="round"/>`);
  // みどりの でぐちの しるし（はしる ひとと ドア）。dir=-1 で ひだりむき
  const exit = (x, y, s = 1, dir = 1) => at(x, y, 0, s, `<rect x="-38" y="-22" width="76" height="44" rx="4" fill="#dfe6e8"/><rect x="-35" y="-20" width="70" height="40" rx="2.500" fill="${GRN}"/><g transform="scale(${dir} 1)"><path d="M8 17V-14H27V17" stroke="${WHITE}" stroke-width="3.600" fill="none"/><g transform="translate(-11 3)">${run(WHITE)}</g></g>`);
  const ext = (x, y, s = 1) => at(x, y, 0, s, `<path d="M-8 0V-26Q-8 -34 0 -34T8 -26V0Z" fill="#c9403a"/><path d="M3 -33.500Q8 -32 8 -26V0H3Z" fill="#a5322c"/><path d="M-6 -26Q-6 -31 -2 -32" stroke="#e98a7d" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="-5" y="-22" width="9" height="10" fill="${WHITE}"/><path d="M-3 -34V-38H4V-34ZM-2 -39H11M-2 -42L10 -45" stroke="${INK}" stroke-width="2.500" fill="${INK}" stroke-linecap="round"/><path d="M-3 -37Q-15 -36 -13 -20L-12 -8" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`);
  const fire = (x, y, s = 1) => at(x, y, 0, s, '<path d="M-14 0Q-22 -12 -11 -22Q-10 -14 -4 -16Q-4 -26 5 -32Q7 -22 12 -18Q22 -8 14 0Z" fill="#e0793f"/><path d="M-6 0Q-11 -8 -3 -14Q3 -10 5 -16Q13 -6 7 0Z" fill="#f6d36b"/>');
  const walk = (x, y, s, t, h, l, f = 1) => kid(x, n1(y - 19 * s), s, { flip: f, top: t, hair: h, long: l, legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], armN: [[0, -13], [5, -8], [8, -4]], armF: [[0, -13], [-5, -7], [-6, -2]] });
  const carT = (x, y, s, c, d, f = 1) => at(x, y, 0, `${n1(s * f * 10) / 10} ${s}`, `<rect x="-20" y="-9" width="40" height="18" rx="6" fill="${d}"/><rect x="-20" y="-9" width="40" height="15.500" rx="5.500" fill="${c}"/><path d="M4 -7Q10 -7 11 0Q10 6 4 6ZM-13 -6H-9V5H-13ZM-6 -7H2V-5H-6Z" fill="#dcebee"/><path d="M17 -7h3v3h-3zM17 3h3v3h-3z" fill="#fbeeb4"/>`);
  const step = (h, y, n, s, z = 17) => { const w = s.replace(/ /g, '').length * z + (s.split(' ').length - 1) * z * 0.35, x = n1(160 - (w + 34) / 2 + 12); return box(0, y, 320, h - y, NAVY) + `<circle cx="${x}" cy="${n1((y + h) / 2)}" r="13" fill="${GOLD}"/>` + B(x, n1((y + h) / 2 + 6), n, INK, 17) + T(n1(x + 22), n1((y + h) / 2 + z * 0.36), s, z, WHITE, 'start', 700); };
  const arcs = (x, y, l, c, w = 4, k = 1) => `<path d="${l.map(([d, r]) => `M${x + d * k} ${y - r}Q${n1(x + (d + r * 0.6) * k)} ${y} ${x + d * k} ${y + r}`).join('')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const mark = (x, y, ok, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? GRN : '#d9503f'}"/><path d="${ok ? `M${x - 5.5} ${y + 0.5}l4 4.500l7.500 -9` : `M${x - 4.5} ${y - 4.5}l9 9M${x + 4.5} ${y - 4.5}l-9 9`}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label = (x, y, s, z, c = INK, a = 'start') => T(x, y, s, z, c, a, 700);

  // ---------- ドン！ ----------
  add('tn-sh-don', '320 244', 'びきあつはは、ドンというはれつおんをだしたり、でぐちのちかくのいえのとやまどガラスをがたがたゆらしたりする', `
    ${bg(244, '#cfe5ea')}${cloud(290, 26, 0.6)}${mt('M150 150Q230 116 320 136V206H150Z', '#a9ccb0')}${mt('M0 70Q40 22 88 24Q150 30 176 150L186 206H0Z', '#8cc17f')}${mt('M88 24Q150 30 176 150L186 206H156Q152 70 88 24Z', '#76ab6c')}${tree(24, 62, 0.9)}${tree(52, 42, 0.8)}
    ${gate(78, 186, 118, 96, 38, 34)}${box(0, 184, 320, 24, '#a9cf95')}${mt('M46 186H110L150 208H6Z', '#d9d5c9')}<path d="M64 186L40 208M92 186L116 208" stroke="#7d8d96" stroke-width="3.500"/>
    ${arcs(124, 140, [[0, 20], [14, 28], [28, 36], [42, 44]], '#d9503f', 5)}
    ${shadow(256, 198, 52, 4)}${mt('M212 116H300V198H212Z', '#f3e6d6')}${mt('M284 116H300V198H284Z', '#dcc8ae')}${mt('M202 118L224 80H290L312 118Z', '#4f7fa8')}${mt('M202 118L205 112H309L312 118Z', '#3d678b')}
    ${at(236, 146, -7, 1, `${box(-14, -14, 28, 27, WHITE)}${box(-11, -11, 22, 21, '#a9d0e0')}<path d="M0 -11V10M-11 0H11" stroke="${WHITE}" stroke-width="2.500"/>`)}${at(275, 171, 4, 1, `${box(-12, -27, 24, 54, '#b0835a')}${box(-9, -23, 18, 47, '#c09468')}<circle cx="6" cy="2" r="2" fill="#6b4a33"/>`)}
    <path d="M214 130q-5 7 0 13M221 126q-5 -2 -7 -1M255 137q5 7 0 13M258 150q-5 9 0 17M292 150q5 9 0 17M258 176q-5 8 0 15M292 176q5 8 0 15" stroke="#d9503f" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${B(202, 48, 'ドン！', '#d9503f', 32)}${tg(76, 74, 'でぐち', 78, 104, 13)}${tg(262, 68, 'がたがた', 244, 138, 14)}
    ${band(244, 206, 'とや まどガラスが ゆれる', NAVY, 17)}`);

  // ---------- 1975ねん ----------
  {
    const L = 'M209 132L170 143L132 147L100 158L79 166L53 178L30 196';
    add('tn-sh-1975', '320 262', 'もんだいになったのは1975ねん3がつ、さんようしんかんせんがおかやまからはかたまでのびたとき', `
    ${bg(262, '#a9d0e0')}${mt('M54 171V150L79 146L104 126L139 99L159 75L179 81L219 78L269 66L284 81L309 69L320 40V168Q312 176 297 203L280 196L267 171L269 153L279 135L264 132L239 128L209 140L179 146L159 153L134 152L119 168L99 176L79 173Z', '#9cc98e')}
    ${mt('M109 210L139 192L149 171L169 174L189 159L219 149L242 159L247 183L219 216L194 201L174 210L165 226H130Z', '#9cc98e')}${mt('M56 177L62 195L94 192L89 213L104 226H0V205L9 201L29 192Z', '#9cc98e')}
    ${[[112, 134, 13], [146, 118, 15], [178, 108, 16], [214, 104, 14], [250, 98, 15], [298, 118, 14], [196, 180, 11], [72, 160, 8], [48, 212, 10]].map(([x, y, r]) => mt(`M${x - r} ${y + r * 0.5}L${x} ${n1(y - r * 0.8)}L${x + r} ${y + r * 0.5}Z`, '#7dac73') + mt(`M${x} ${n1(y - r * 0.8)}L${x + r} ${y + r * 0.5}H${x + r * 0.2}Z`, '#669660')).join('')}
    <path d="M209 132L239 122L284 128" stroke="${WHITE}" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M209 132L239 122L284 128" stroke="#5f6d75" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="${L}" stroke="${WHITE}" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="${L}" stroke="#d9503f" stroke-width="6.500" fill="none" stroke-linejoin="round"/>
    ${[[30, 196], [209, 132], [284, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/><circle cx="${x}" cy="${y}" r="4.500" fill="${WHITE}"/>`).join('')}
    ${tg(34, 160, 'はかた', 30, 196, 13)}${tg(216, 158, 'おかやま', 209, 132, 13)}${tg(270, 102, 'しんおおさか', 284, 128, 13)}
    <rect x="12" y="12" width="180" height="48" rx="10" fill="${WHITE}"/>${B(102, 34, '1975ねん 3がつ', '#c8412f', 19)}${T(102, 52, 'おかやまから はかたまで のびた', 11.5)}<path d="M92 58L110 148L112 58Z" fill="${WHITE}"/>${going(192, 122, 134, 131, '#d9503f', 5)}
    ${band(262, 222, 'トンネルの でぐちで もんだいに', NAVY, 17)}`);
  }

  // ---------- あつりょくの さか ----------
  {
    const house = (x, y, sh) => at(x, y, sh ? -5 : 0, 1, `${box(-13, -18, 26, 18, '#f3e6d6')}${mt('M-18 -17L0 -32L18 -17Z', '#4f7fa8')}${box(-5, -13, 10, 9, '#a9d0e0')}`) + (sh ? `<path d="M${x - 21} ${y - 20}q-4 7 0 14M${x + 21} ${y - 20}q4 7 0 14" stroke="#d9503f" stroke-width="2.600" fill="none" stroke-linecap="round"/>` : '');
    add('tn-sh-gradient', '320 240', 'ドンのつよさは、あつりょくがどれだけきゅうにあがるかでほぼきまる。あつりょくのあがりかたをゆるやかにする', `
    ${bg(240, '#f0dcc4')}${box(160, 0, 160, 240, '#d3e8ee')}
    ${mt('M30 170H76L84 86H150V186H30Z', '#e58f7c')}${mt('M30 170H76L84 86H150V92H89L81 176H30Z', '#c9503f')}${mt('M190 170C236 170 240 90 306 86V186H190Z', '#8bbad6')}${mt('M190 170C236 170 240 90 306 86V92C246 96 240 176 190 176Z', '#4f7fa8')}
    <path d="M30 186V62M190 186V62" stroke="${INK}" stroke-width="2.500"/><path d="M30 54L24 66H36ZM190 54L184 66H196Z" fill="${INK}"/><path d="M28 186H152M188 186H308" stroke="${INK}" stroke-width="2.500"/>
    ${house(122, 86, 1)}${house(286, 88)}${going(64, 158, 72, 96, WHITE, 5)}${going(212, 156, 258, 100, WHITE, 5)}
    ${T(5, 48, 'あつりょく', 12, INK, 'start')}${T(166, 48, 'あつりょく', 12, INK, 'start')}
    ${B(108, 40, 'ドン！', '#d9503f', 25)}${B(268, 40, 'しずか', '#36648c', 20)}${B(112, 150, 'きゅう', WHITE, 17)}${B(270, 175, 'ゆるやか', WHITE, 17)}
    ${box(158.500, 0, 3, 200, WHITE)}${band(240, 200, 'あつりょくの さかを ゆるやかに', NAVY, 17)}`);
  }

  // ---------- いりぐちの フード ----------
  const HL = '#e9e6dd', HM = '#cfccc1', HD = '#b2aea2';
  const holes = (l, y, w, h) => l.map(x => `<rect x="${n1(x)}" y="${y}" width="${w}" height="${h}" rx="2" fill="#8f8b80"/>` + mt(`M${n1(x + w * 0.16)} ${n1(y + h * 0.13)}H${n1(x + w)}V${y + h}H${n1(x + w * 0.16)}Z`, '#36424a')).join('');
  add('tn-sh-hood', '320 256', 'いりぐちのフードは、ふつうのトンネルよりだんめんがやく1.4ばいひろいはこで、よこにくうきをぬくあながある', `
    ${bg(256, '#cfe5ea')}${cloud(36, 30, 0.8)}${mt('M0 142Q50 116 120 132V206H0Z', '#a9ccb0')}${mt('M196 190Q196 66 252 26Q290 6 320 12V206H196Z', '#8cc17f')}${mt('M274 10Q300 6 320 12V206H290Q300 90 274 10Z', '#76ab6c')}${tree(236, 44, 0.8)}
    ${mt('M212 106H320V190H212Z', '#a88863')}${box(206, 112, 114, 78, '#c9cfcf')}${box(206, 119, 114, 71, '#57636b')}${box(206, 156, 114, 34, '#65727a')}
    ${mt('M88 92H212V190H88Z', HM)}${mt('M88 92H212V101H88Z', HL)}${mt('M88 172H212V190H88Z', HD)}${mt('M206 92H212V190H206Z', HD)}${holes([104, 139, 174], 116, 24, 26)}
    ${[116, 151, 186].map(x => `<path d="M${x} 130Q${x + 2} 104 ${x - 8} 82" stroke="#5b9bc4" stroke-width="6" fill="none" stroke-linecap="round"/><path transform="translate(${x - 11} 70) rotate(-14)" d="M0 0L9 15H-9Z" fill="#5b9bc4"/>`).join('')}
    ${rail(190, 14)}${nose(82, 187, 9, 11, 4)}<path d="M8 142H50M20 130H62" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
    ${tg(128, 26, 'くうきが ぬける', 138, 74, 13.5)}${tg(50, 104, 'フード', 96, 108, 13)}
    <rect x="222" y="60" width="92" height="106" rx="9" fill="${WHITE}"/><path d="${hs(268, 136, 33, 27)}" fill="${HD}"/><path d="${hs(268, 136, 27.9, 22.8)}" fill="#57636b"/>${B(268, 118, 'トンネル', WHITE, 11.6)}${B(268, 156, '1.4ばい', '#c8412f', 16)}
    ${band(256, 208, 'トンネルより やく 1.4ばい ひろい', NAVY, 17)}`);

  // ---------- フードの ながさ ----------
  add('tn-sh-hood-lengths', '320 256', 'フードのながさは10、17、25、30メートルなどがあり、49メートルのれいもある', `
    ${bg(256, '#d3e8ee')}${box(0, 0, 320, 218, '#b9d8b2')}${[[10, 1], [17, 2], [25, 3], [30, 4], [49, 6]].map(([m, k], i) => { const y = 38 + i * 42, w = n1(m * 4.4), x = n1(306 - w); return box(0, y - 38, 320, 42, i % 2 ? '#c6e0bd' : '#b3d5aa') + mt(`M270 ${y - 2}Q276 ${y - 34} 300 ${y - 37}Q314 ${y - 38} 320 ${y - 36}V${y}H270Z`, '#6fa583') + box(0, y - 3, 320, 7, '#d9d5c9') + box(0, y - 5, 320, 2.5, '#8d9ca4') + box(x, y - 27, w, 24, HM) + box(x, y - 27, w, 4, HL) + box(x, y - 7, w, 4, HD) + box(x, y - 27, 3, 24, '#8f8b80') + holes([...Array(k)].map((_, j) => x + (w - k * 12) / (k + 1) * (j + 1) + j * 12), y - 20, 12, 10) + mt(`M302 ${y - 34}Q298 ${y - 16} 304 ${y}H320V${y - 36}Z`, '#5c9274') + label(n1(x - 7), y - 9, m + 'メートル', 14.5, INK, 'end'); }).join('')}
    ${band(256, 212, 'トンネルごとに あわせる', NAVY, 17)}`);

  // ---------- でぐちの フード ----------
  add('tn-sh-exit-hood', '320 236', 'でぐちのがわに、さきをとじたフードじょうのこうぞうをつけるほうほうもある', `
    ${bg(236, '#cfe5ea')}${cloud(284, 34, 0.8)}${mt('M220 146Q270 116 320 130V196H220Z', '#a9ccb0')}${mt('M0 30Q40 8 90 22Q160 48 178 180H0Z', '#8cc17f')}${tree(34, 30, 0.9)}${tree(80, 26, 0.8)}${mt('M0 82Q90 70 164 92V184H0Z', '#a88863')}${rock([[40, 92, 6], [110, 94, 5]], '#7d6040', 0.8)}
    ${box(0, 104, 164, 80, '#c9cfcf')}${box(0, 111, 164, 73, '#57636b')}${box(0, 148, 164, 36, '#65727a')}
    ${box(156, 82, 104, 9, HL)}${box(156, 90, 98, 94, '#6f7f88')}${box(156, 148, 98, 36, '#7d8d96')}${box(156, 82, 7, 29, HD)}${box(248, 82, 12, 34, '#c9634e')}${box(256, 82, 4, 34, '#a84c39')}
    ${rail(184, 14)}${arcs(94, 146, [[0, 26], [10, 26], [20, 26]], '#bfe4f3', 4.5)}${going(26, 146, 82, 146, '#bfe4f3', 7)}${going(122, 146, 152, 146, '#bfe4f3', 5)}${arcs(180, 142, [[0, 26]], '#bfe4f3', 2.6)}
    ${tg(150, 60, 'でぐちの フード', 182, 86, 13.5)}${tg(270, 60, 'とじた さき', 254, 98, 13)}${tg(48, 126, 'トンネル', null, null, 13)}
    ${band(236, 198, 'でぐちに つける フードも ある', NAVY, 17)}`);

  // ---------- さきの ふとさ ----------
  add('tn-sh-nose-area', '320 254', 'せんとうのふとさがきゅうにかわると、くうきをいきなりおす。なめらかにふえるかたちがよい', `
    ${bg(254, '#57636b')}${[0, 108].map(y => box(0, y, 320, 108, y ? '#5f7f8c' : '#75706c') + box(0, y, 320, 8, '#c9cfcf') + box(0, y + 90, 320, 4, '#a3b0b6') + box(0, y + 94, 320, 14, '#c3beb1')).join('')}
    ${mt('M0 42H118Q122 42 122 46V87H0Z', '#fffdf8')}${box(0, 70, 122, 17, '#dfe6e8')}${box(0, 64, 122, 5, RC)}<path d="M108 48H122V60H108Z" fill="#36424a"/><path d="M8 48h11v10h-11zM30 48h11v10h-11zM52 48h11v10h-11zM74 48h11v10h-11z" fill="#5d7f94"/>${box(14, 87, 30, 4, '#54636b')}${box(78, 87, 30, 4, '#54636b')}
    ${[[138, 12], [150, 12], [163, 13], [177, 14]].map(([x]) => `<path d="M${x} 40V86" stroke="#f0a898" stroke-width="5" stroke-linecap="round"/>`).join('')}${going(192, 52, 236, 52, '#f0a898', 9)}${going(192, 76, 236, 76, '#f0a898', 9)}
    ${nose(222, 194, 12, 14, 6, '#5f9f7f')}<path d="M300 184Q252 176 210 154T96 134H20M300 170Q256 158 206 140T90 122H20" stroke="#cdeaf4" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M12 134L24 127V141ZM12 122L24 115V129Z" fill="#cdeaf4"/>
    ${mark(300, 28, 0)}${mark(300, 130, 1)}${tg(206, 24, 'きゅうに ふとい', 121, 52, 13.5)}${tg(212, 130, 'なめらかに ふとく', 160, 158, 13)}
    ${band(254, 214, 'くうきを そっと おしのける', NAVY, 17)}`);

  // ---------- じっけん ----------
  {
    const R = [[9.1, '9.1メートル', 15, 'やく 15パーセント'], [13, '13メートル', 22, '20すうパーセント'], [16, '16メートル', 32, 'とどかない'], [24, '24メートル', 40, '40パーセント']];
    add('tn-sh-nose-test', '320 262', 'じっけんでは、せんとうのながさ9.1メートルでやく15パーセント、13メートルで20すうパーセントへり、16メートルは40パーセントにとどかず、24メートルで40パーセントへった', `
    ${bg(262, '#e3d3b4')}${box(0, 0, 320, 30, BROWN)}${B(72, 20, 'さきの ながさ', WHITE, 14)}${B(228, 20, 'へった わりあい', WHITE, 14)}
    ${R.map(([L, t, p, s], i) => { const y = 30 + i * 48; return box(0, y, 320, 48, i % 2 ? '#d3e2dc' : '#c3d9d6') + box(0, y + 42, 142, 6, '#b5b0a3') + box(0, y + 40.500, 142, 2, '#7d8d96') + nose(n1(12 + L * 4.9), y + 38, 4.9, L, 3, BC) + label(8, y + 15, t, 13) + `<rect x="150" y="${y + 13}" width="${n1(p * 2.6)}" height="24" rx="3" fill="${p === 32 ? '#a9c4d8' : BC}"/>` + label(i < 2 ? n1(155 + p * 2.6) : 156, y + 29.5, s, i < 2 ? 12 : 13, i < 2 ? INK : i < 3 ? '#2f4a63' : WHITE); }).join('')}
    <path d="M254 134V222" stroke="#d9503f" stroke-width="2.500" stroke-dasharray="6 4"/>${tg(258, 128, 'もくひょう 40', null, null, 12)}
    ${band(262, 222, 'ながいほど ドンが ちいさい', NAVY, 17)}`);
  }

  // ---------- ロングノーズ ----------
  add('tn-sh-e5', '320 236', 'イーごけいのせんとうのながさはやく15メートル。トンネルびきあつはをへらすロングノーズ', `
    ${bg(236, '#cfe5ea')}${sun(34, 30, 12)}${cloud(230, 34, 0.9)}${mt('M0 118L60 74L104 104L150 66L214 116L262 92L320 122V200H0Z', '#a9ccb0')}${mt('M150 66L214 116H168ZM60 74L104 104L112 118H72Z', '#94bd9d')}${mt('M0 128Q80 112 160 126T320 122V200H0Z', '#8cc17f')}${tree(20, 130, 0.7)}
    ${box(0, 148, 320, 5, '#7d8d96')}${box(0, 153, 320, 22, '#dcd8cc')}${box(0, 153, 320, 5, '#eeebe2')}${box(0, 170, 320, 5, '#b5b0a3')}${[30, 130, 230].map(x => box(x, 175, 26, 24, '#c4c0b3') + box(x + 18, 175, 8, 24, '#a9a497')).join('')}
    ${nose(294, 144, 14.4, 15, 6)}<path d="M308 118Q250 88 190 78M314 104Q256 74 196 64" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M78 156V174M294 156V174M80 165H292" stroke="#c8412f" stroke-width="3"/><rect x="116" y="153" width="140" height="24" rx="5" fill="#fbe08a"/>${B(186, 171, 'やく 15メートル', INK, 16.5)}
    ${tg(96, 58, 'ロングノーズ', 182, 100, 14.5)}
    ${band(236, 196, 'イーごけいの ながい はな', NAVY, 17)}`);

  // ---------- はなの ながさの ひょう ----------
  add('tn-sh-nose-table', '320 270', 'せんとうのながさ。イーにけい9.1メートル、イーごけいやく15メートル、アルファエックス16メートルと22メートル', `
    ${bg(270, '#cfe5ea')}${[[9.1, 'イーにけい', '9.1メートル', '#c9634e'], [15, 'イーごけい', 'やく 15メートル', '#5f9f7f'], [16, 'アルファエックス', '16メートル', '#5f97c4'], [22, 'アルファエックス', '22メートル', '#5f97c4']].map(([L, a, b, c], i) => { const y = i * 58, X = 96, t = n1(X + L * 9.2); return box(0, y, 320, 58, i % 2 ? '#c2dcc0' : '#b3d3b4') + box(0, y + 53, 320, 5, '#d9d5c9') + box(0, y + 50, 320, 3, '#7d8d96') + nose(t, y + 49, 9.2, L, 12, c) + label(8, y + 13, a, 12.5) + label(n1(X + 20), y + 13, b, 14.5, '#b43a2a'); }).join('')}
    ${[9.1, 15, 16, 22].map((L, i) => `<path d="M96 ${i * 58 + 15}V${i * 58 + 50}" stroke="#d9503f" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}
    ${band(270, 232, 'せんとうの ながさくらべ', NAVY, 17)}`);

  // ---------- みみが ツーン ----------
  add('tn-sh-ear', '320 256', 'トンネルのなかではきあつがかわりみみがツーンとする。しゃたいのすきまをなくし、とじたままくうきをいれかえるそうちがつくられた', `
    ${bg(256, '#f3e6d6')}${box(0, 0, 160, 18, '#e3d3bb')}<rect x="58" y="38" width="90" height="68" rx="10" fill="${WHITE}"/><rect x="63" y="43" width="80" height="58" rx="7" fill="#3b454b"/><path d="M72 58H100M108 74H138M70 90H94" stroke="#7d8d96" stroke-width="3" stroke-linecap="round"/>
    ${mt('M4 212V120Q4 104 20 104H34Q46 106 46 120V170H94Q104 172 104 182V212Z', '#4f7fa8')}${mt('M4 212V120Q4 104 20 104H26Q18 110 18 124V212Z', '#3d678b')}${mt('M14 104V94Q26 88 38 94V106Z', WHITE)}
    ${kid(56, 168, 2.1, { top: YC, bottom: '#c9634e', legN: [[1, 0], [13, 0], [14, 14]], legF: [[0, 0], [11, 0], [11, 14]], armN: [[1, -12], [6, -12], [0, -21]], armF: [[1, -12], [8, -8], [11, -4]] })}
    ${B(116, 140, 'ツーン', '#d9503f', 19)}<path d="M48 104q-7 7 -4 16M41 100q-9 10 -5 24" stroke="#d9503f" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <g transform="translate(160 0)">${box(0, 0, 160, 212, '#57636b')}<path d="M-10 212V96A90 86 0 0 1 170 96V212Z" fill="#6f7f88"/>${box(0, 196, 160, 16, '#c3beb1')}<path d="M44 196h12M104 196h12" stroke="#4d585e" stroke-width="5"/>
    ${mt('M26 176V74Q28 40 80 38Q132 40 134 74V176Q134 184 126 184H34Q26 184 26 176Z', '#fffdf8')}${mt('M33 146V76Q36 47 80 45Q124 47 127 76V146Z', '#dcebee')}${box(33, 140, 94, 7, '#c9a27c')}${mt('M134 96V176Q134 184 126 184H34Q26 184 26 176V170H122Q127 168 127 160V96Z', '#c9d3d6')}
    ${box(38, 152, 84, 22, '#4f7fa8')}${box(38, 152, 84, 5, '#8bbad6')}${box(40, 186, 24, 11, '#54636b')}${box(96, 186, 24, 11, '#54636b')}
    ${person(52, 141, 1.15, { top: '#5f97c4' })}${person(109, 141, 1.05, { top: '#e58f86', long: true, hair: '#6b4a35' })}
    ${going(4, 163, 34, 163, '#8fd0ea', 7)}${going(74, 150, 74, 104, '#5b9bc4', 5)}${going(88, 104, 88, 150, '#e09d62', 5)}${going(126, 163, 156, 163, '#f0b27a', 7)}
    ${tg(80, 20, 'すきまの ない しゃたい', 92, 41, 12)}</g>
    ${B(240, 170, 'いれかえ', WHITE, 14)}
    ${box(158.500, 0, 3, 212, WHITE)}${cap2(256, 210, 'きあつが かわる', 'とじた まま かんき', BROWN, NAVY, 15.5)}`);

  // ---------- まどから みる ----------
  add('tn-look-hood', '320 262', 'しんかんせんにのったら、トンネルにはいるちょくぜんにまどからいりぐちをみる。はこがとびだしているか、よこにあながあるか', `
    ${bg(262, '#f0e2cc')}${mt('M0 0H320V14H0Z', '#dcc8a8')}<rect x="14" y="16" width="292" height="158" rx="20" fill="${WHITE}"/><rect x="21" y="23" width="278" height="144" rx="15" fill="#c9e2ec"/><clipPath id="tn-look-hood-c"><rect x="21" y="23" width="278" height="144" rx="15"/></clipPath><g clip-path="url(#tn-look-hood-c)">${cloud(58, 48, 0.8)}${mt('M0 128Q60 98 140 118V170H0Z', '#a9ccb0')}${mt('M166 170Q186 50 250 30Q290 18 320 26V170Z', '#6fa583')}${mt('M262 28Q290 18 320 26V170H280Q290 80 262 28Z', '#5c9274')}${tree(214, 62, 0.8)}${tree(242, 42, 0.8)}
    ${mt('M0 156H320V170H0Z', '#8fb98a')}${mt('M0 148H240V157H0Z', '#d9d5c9')}
    ${mt('M100 76L122 70H238V82H122Z', HL)}${mt('M120 80H238V150H120Z', HM)}${mt('M120 136H238V150H120Z', HD)}${mt('M98 74L120 82V150L98 144Z', '#e3e0d6')}${mt('M102 145V100Q104 88 109 89Q116 92 117 104V149Z', '#36424a')}${holes([134, 166, 198], 94, 21, 21)}${mt('M232 58Q220 104 232 160H320V50Z', '#6fa583')}${tree(276, 110, 1, '#4f8f6e')}</g>
    <ellipse cx="166" cy="110" rx="82" ry="50" fill="none" stroke="#d9503f" stroke-width="3.500" stroke-dasharray="9 6"/>
    ${tg(56, 84, 'はこ', 122, 88, 14)}${tg(262, 78, 'あな', 212, 104, 14)}
    ${box(0, 180, 320, 44, '#dcc8a8')}${box(0, 180, 320, 5, '#c2a97f')}${back(104, 256, 2, { top: YC, arm: [[-10, -10], [15, -41]] })}${back(230, 254, 1.8, { top: '#e58f86', hair: '#6b4a35', arm: [[-10, -24], [10, -24]] })}
    ${band(262, 222, 'はこと あなを さがす', NAVY, 17)}`);

  // ---------- はなは どこから ----------
  add('tn-look-nose', '320 270', 'えきでしんかんせんのせんとうをよこからみて、とがったぶぶんがどこからはじまるかをみる。しゃしゅごとにくらべる', `
    ${bg(270, '#d3e4e8')}${mt('M0 0H320V20H0Z', '#8d9ca4')}${mt('M0 16H320V22H0Z', '#6f7f88')}${[60, 250].map(x => box(x, 20, 9, 64, '#a3b0b6') + box(x + 6, 20, 3, 64, '#7d8d96')).join('')}${box(0, 84, 320, 10, '#c3beb1')}${box(0, 144, 320, 14, '#c3beb1')}${box(0, 94, 320, 50, '#c9d6d4')}
    ${box(0, 82, 320, 3, '#7d8d96')}${nose(219, 80, 13, 9.1, 9, RC)}${box(0, 146, 320, 3, '#7d8d96')}${nose(300, 144, 13, 15, 9, '#5f9f7f')}
    <path d="M100.700 26V84M105 90V148" stroke="#d9503f" stroke-width="3" stroke-dasharray="6 4"/>
    ${tg(236, 34, 'みじかい はな', 178, 52, 13)}${tg(258, 104, 'ながい はな', 200, 118, 13)}
    ${box(0, 158, 320, 74, '#b9b2a4')}${box(0, 158, 320, 5, '#dcd6c8')}${box(0, 174, 320, 9, '#e8b923')}<path d="${[...Array(27)].map((_, i) => `M${4 + i * 12} 178.500h.1`).join('')}" stroke="#c4971a" stroke-width="4" stroke-linecap="round"/>
    ${shadow(100, 228, 22, 3)}${back(82, 229, 1.35, { top: '#e58f86', hair: '#6b4a35', arm: [[-8.6, -13.5], [14, -39]] })}${back(126, 229, 1.7, { top: '#5f97c4', hair: '#3a3833' })}${tg(238, 200, 'きいろい せんの うちがわ', null, null, 12)}
    ${band(270, 230, 'はなは どこから？ くらべる', NAVY, 17)}`);

  // ---------- かこまれた くうかん ----------
  add('tn-em-closed', '320 240', 'トンネルはまわりがかべでかこまれたほそながいくうかん。けむりがひろがり、にげみちもかぎられる', `
    ${bg(240, '#cfe5ea')}${cloud(36, 32, 0.7)}${mt('M12 196Q36 62 126 24Q190 4 240 50Q292 98 308 196Z', '#8cc17f')}${mt('M160 14Q206 14 240 50Q292 98 308 196H282Q268 80 160 14Z', '#76ab6c')}${tree(112, 40, 0.9)}${tree(176, 34, 0.8)}${tree(234, 58, 0.9)}${mt('M34 86Q100 58 160 68T286 86V200H34Z', '#a88863')}${rock([[72, 84, 6], [150, 80, 6], [240, 84, 6]], '#7d6040', 0.8)}
    ${box(0, 176, 320, 26, '#77828a')}${inn(100, 176, 200, 28, 264)}
    ${mt('M158 146Q150 128 118 128Q92 134 80 122Q60 122 58 107H266Q262 122 242 122Q226 134 204 128Q176 130 172 146Z', '#b3b1a8').replace('/>', ' opacity=".85"/>')}${mt('M100 107H230Q214 118 190 114T140 117Q116 118 100 107Z', '#cbc9c0')}
    ${mt('M20 98H32V200H20ZM288 98H300V200H288Z', '#e3e6e3')}${mt('M28 98H32V200H28ZM296 98H300V200H296Z', '#b9c0bf')}
    ${car(166, 190, 0.72, '#8fa3ad', '#6f7f88')}${fire(170, 168, 0.55)}${walk(116, 194, 0.85, '#5f97c4', '#5a4334', false, -1)}${walk(92, 194, 0.85, '#e58f86', '#6b4a35', true, -1)}${walk(222, 194, 0.85, '#5f9f7f', '#3f3a36')}${walk(246, 194, 0.85, YC, '#6b4a35', true)}
    ${going(74, 166, 8, 166, GOLD, 7)}${going(262, 166, 312, 166, GOLD, 7)}${tg(160, 60, 'かべに かこまれた ほそながい なか', null, null, 12.5)}${tg(166, 86, 'けむりが ひろがる', 166, 118, 13)}
    ${band(240, 200, 'にげみちは かぎられる', NAVY, 17)}`);

  // ---------- 4つの はたらき ----------
  {
    const P = (x, y, c, s, art) => `<g transform="translate(${x} ${y})">${box(0, 0, 160, 104, '#c4cac6')}${box(0, 0, 160, 8, '#dfe3df')}<path d="M0 40H160M50 8V70M112 8V70" stroke="#b0b8b4" stroke-width="1.500"/>${art}${box(0, 76, 160, 28, c)}${B(80, 96, s, WHITE, 17)}</g>`;
    add('tn-em-four', '320 244', 'せつびは、しらせる、けす、にげる、そとのくるまをとめる、の4つのはたらき', `
    ${bg(244, NAVY)}${P(0, 0, '#c4513e', 'しらせる', unit(46, 74, 0.8) + phone(110, 74, 0.8))}${P(160, 0, '#c0702a', 'けす', `<rect x="22" y="20" width="58" height="52" rx="3" fill="${RD}"/><rect x="22" y="20" width="55" height="49" rx="3" fill="${RC}"/><circle cx="50" cy="44" r="19" fill="#e9ded0"/><circle cx="50" cy="44" r="13" fill="none" stroke="#b8a27c" stroke-width="5"/><circle cx="50" cy="44" r="6" fill="${RC}"/>` + ext(118, 74, 1.2))}
    ${P(0, 104, GRN, 'にげる', exit(46, 34, 0.9) + `${box(102, 14, 38, 62, '#dfe6e8')}${box(106, 18, 30, 58, '#3f9a68')}<circle cx="131" cy="48" r="2.500" fill="${WHITE}"/>${box(120.500, 18, 1.500, 58, GRD)}`)}
    ${P(160, 104, '#a87d1c', 'とめる', `${box(0, 0, 160, 76, '#cfe5ea')}${mt('M60 76Q70 12 120 6Q150 6 160 20V76Z', '#8cc17f')}${deep(122, 70, 22, 14)}${mt('M0 68H160V76H0Z', '#77828a')}${box(42, 38, 5, 34, '#8fa3ad')}<rect x="8" y="10" width="76" height="30" rx="3" fill="#2b3236"/>${B(46, 30, 'とまれ', '#ff8a6b', 16)}<circle cx="94" cy="24" r="10" fill="#e2604c" opacity=".3"/>${box(91.500, 30, 5, 42, '#8fa3ad')}<circle cx="94" cy="24" r="8" fill="#2b3236"/><circle cx="94" cy="24" r="5.500" fill="#f0523d"/>${car(24, 75, 0.62, BC, BD)}`)}
    ${box(158.500, 0, 3, 208, WHITE)}${box(0, 102.500, 320, 3, WHITE)}${band(244, 208, '4つの はたらき', NAVY, 17)}`);
  }

  // ---------- 1 しらせる ----------
  add('tn-em-flow-report', '320 250', 'しらせる。じこをみたひとがかべのおしボタンをおすか、ひじょうでんわでどうろのかんりしゃにしらせる', `
    ${bg(250, '#c4cac6')}${box(0, 0, 200, 14, '#8fa0a6')}<path d="M0 50H200M0 100H200M66 14V150M134 14V150" stroke="#b0b8b4" stroke-width="1.500"/>${box(0, 172, 200, 12, '#dfe3df')}${box(0, 182, 200, 28, '#4d585e')}
    ${unit(34, 146, 1.15)}${phone(146, 150, 1.15)}
    ${kid(70, 158, 1.9, { flip: -1, top: '#5f97c4', armN: [[0, -13], [9, -20], [17, -29]] })}${kid(112, 158, 1.9, { flip: 1, top: '#e58f86', long: true, hair: '#6b4a35', armN: [[0, -12], [6, -14], [6, -22]] })}<path d="M124 108Q129 113 125 122" stroke="#2e7a5c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M125 122Q134 138 160 130" stroke="${INK}" stroke-width="1.800" fill="none"/>
    <g transform="translate(200 0)">${box(0, 0, 120, 210, '#dbe6e6')}${box(0, 0, 4, 210, WHITE)}${[[14, 44], [66, 44], [14, 80], [66, 80]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="46" height="31" rx="3" fill="#36424a"/>${box(x + 3, y + 3, 40, 25, '#75828a')}${mt(`M${x + 19} ${y + 12}H${x + 27}L${x + 40} ${y + 28}H${x + 6}Z`, '#4d585e')}`).join('')}<circle cx="104" cy="50" r="5" fill="#f0523d"/>${box(0, 184, 120, 26, '#b9a68c')}
    ${person(62, 196, 1.9, { top: '#4f7fa8', hair: '#3a3430' })}<path d="M46 132A17 17 0 0 1 78 132" stroke="${INK}" stroke-width="3" fill="none"/><circle cx="45" cy="138" r="5" fill="${INK}"/><path d="M45 142Q48 150 57 147" stroke="${INK}" stroke-width="2" fill="none"/>${box(10, 172, 104, 9, '#c99a66')}${box(10, 181, 104, 29, '#a97b55')}${tg(62, 22, 'かんりする ひと', null, null, 12.5)}</g>
    ${going(180, 126, 222, 126, RED, 9)}
    ${tg(42, 26, 'ボタン', 32, 98, 13.5)}${tg(142, 26, 'ひじょう でんわ', 144, 84, 12.5)}
    ${step(250, 210, 1, 'しらせる')}`);

  // ---------- 2 とめる ----------
  add('tn-em-flow-stop', '320 254', 'はいるくるまをとめる。いりぐちのてまえのけいほうひょうじばんにしんにゅうきんしとでて、しんごうはあかのてんめつになる', `
    ${bg(254, '#d3e8ee')}${cloud(40, 34, 0.7)}${mt('M0 150Q30 60 130 26Q200 10 262 48Q308 82 320 132V190H0Z', '#8cc17f')}${mt('M170 20Q220 20 262 48Q308 82 320 132V190H286Q270 80 170 20Z', '#76ab6c')}${tree(286, 78, 0.9)}
    ${gate(206, 160, 118, 84, 38, 20)}${box(0, 158, 320, 56, '#a9cf95')}${mt('M170 158H242L306 214H62Z', '#77828a')}<path d="M206 160L196 180M194 186L184 214" stroke="${WHITE}" stroke-width="3.500"/><path d="M174 158L74 214M238 158L294 214" stroke="${WHITE}" stroke-width="2.500"/>
    ${box(66, 90, 7, 92, '#8fa3ad')}${box(71, 90, 2, 92, '#6f7f88')}<rect x="8" y="34" width="124" height="62" rx="5" fill="#8d9ca4"/><rect x="12" y="38" width="116" height="54" rx="3" fill="#22282c"/>${B(70, 60, 'じこ はっせい', '#ffd26b', 14.5)}${B(70, 83, 'しんにゅう きんし', '#ff7a5c', 12.8)}
    ${[18, 122].map(x => `<circle cx="${x}" cy="27" r="11" fill="#e8b923" opacity=".35"/><circle cx="${x}" cy="27" r="6" fill="#f2c230"/>`).join('')}
    ${box(272, 96, 5, 76, '#8fa3ad')}<circle cx="274.500" cy="98" r="22" fill="#e2604c" opacity=".3"/><rect x="262" y="86" width="25" height="25" rx="6" fill="#36424a"/><circle cx="274.500" cy="98.500" r="9" fill="#f0523d"/><circle cx="272" cy="96" r="3" fill="#ffc2b5"/><path d="M250 80l-6 -5M274 72v-8M299 80l6 -5" stroke="#d9503f" stroke-width="3" stroke-linecap="round"/>
    ${shadow(136, 210, 30, 4)}${carF(136, 211, 1.15, BC, BD, true)}<path d="M112 191h8v5h-8zM152 191h8v5h-8z" fill="#ff6a50"/>
    ${tg(256, 48, 'あかの てんめつ', 275, 90, 12.5)}${tg(230, 196, 'そとで とまる', 158, 190, 13)}
    ${step(254, 212, 2, 'はいる くるまを とめる', 16.5)}`);

  // ---------- 3 ラジオ ----------
  {
    const vx = 150, vy = 84, c = 1.4, K = [60, 34, 21, 13.5, 9, 6];
    add('tn-em-flow-radio', '320 256', 'なかのくるまにつたえる。トンネルのなかでラジオがきこえるせつびがあり、ひじょうのときはほうそうにわりこむ', `
    <clipPath id="tn-em-flow-radio-c"><rect width="320" height="160"/></clipPath>${bg(256, '#4a555b')}<g clip-path="url(#tn-em-flow-radio-c)">${box(0, 0, 320, 160, '#7a878e')}${tube(vx, vy, K, K.map((_, i) => mix('#7a878e', '#57636b', i / 5)), K.map((_, i) => mix('#59656c', '#4a555b', i / 5)), c)}<path d="${sec(vx, vy, 6, c)}" fill="#3b454b"/>${edge(vx, vy, 60, 6, c)}${dash(vx, vy, [[52, 36], [27, 21], [16, 13]], c)}
    <path d="${[26, 17, 11, 7.6].flatMap(k => [-4.4, 4.4].map(d => `M${n1(vx + (c + d) * k)} ${n1(vy - 1.6 * k)}L${n1(vx + (c + d) * k * 0.82)} ${n1(vy - 1.6 * k * 0.82)}`)).join('')}" stroke="#fff3bd" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M0 0H20L4 150H0ZM320 0H300L316 150H320Z" fill="#36424a"/><path d="M0 142Q160 124 320 142V216H0Z" fill="#4a555b"/><path d="M0 142Q160 124 320 142V149Q160 131 0 149Z" fill="#6b7880"/>
    <rect x="112" y="156" width="82" height="40" rx="6" fill="#2b3236"/><rect x="118" y="161" width="70" height="19" rx="3" fill="#3f6b5a"/>${B(153, 175.500, 'ラジオ', '#d9f5c8', 13)}<circle cx="124" cy="188" r="4" fill="#8d9ca4"/><circle cx="182" cy="188" r="4" fill="#8d9ca4"/><path d="M134 188H172" stroke="#6b7880" stroke-width="3"/>
    <circle cx="246" cy="172" r="29" fill="none" stroke="#22282c" stroke-width="7"/><path d="M220 174H272M246 174V198" stroke="#22282c" stroke-width="6"/>
    ${back(56, 262, 2.3, { top: YC, hair: '#6b4a35', arm: [[-9, -14], [9, -14]] })}${back(246, 256, 2.3, { top: '#5f97c4', hair: '#3a3833', arm: [[-11, -31], [11, -31]] })}
    <path d="M128 148Q120 138 128 128M118 152Q106 138 118 122M178 148Q186 138 178 128M188 152Q200 138 188 122" stroke="${GOLD}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M146 104L153 150L166 104Z" fill="${WHITE}"/><rect x="66" y="30" width="188" height="76" rx="14" fill="${WHITE}"/><path d="M84 58v18h9l13 11V47L93 58z" fill="#d9503f"/><path d="M112 58q6 9 0 18" stroke="#d9503f" stroke-width="3" fill="none" stroke-linecap="round"/>${B(182, 62, 'おしらせ です', INK, 17)}${T(182, 86, 'ほうそうに わりこむ', 12.5)}
    ${step(256, 214, 3, 'ラジオで つたえる')}`);
  }

  // ---------- 4 けす ----------
  add('tn-em-flow-extinguish', '320 254', 'ひをちいさいうちにけす。しょうかきやしょうかせんで、もえはじめのひをけす', `
    ${bg(254, '#c4cac6')}${box(0, 0, 320, 14, '#8fa0a6')}${box(0, 14, 320, 5, '#dfe3df')}<path d="M0 62H320M0 112H320M92 19V160M214 19V160" stroke="#b0b8b4" stroke-width="1.500"/>${box(0, 156, 320, 10, '#dfe3df')}${box(0, 166, 320, 48, '#4d585e')}
    <rect x="226" y="48" width="84" height="84" rx="4" fill="${RD}"/><rect x="226" y="48" width="80" height="80" rx="4" fill="${RC}"/><rect x="233" y="55" width="66" height="66" rx="3" fill="#7d352a"/><circle cx="266" cy="88" r="29" fill="#e9ded0"/><path d="M266 88m-23 0a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M266 88m-15 0a15 15 0 1 0 30 0a15 15 0 1 0 -30 0" stroke="#b8a27c" stroke-width="6" fill="none"/><circle cx="266" cy="88" r="7" fill="${RC}"/>
    ${shadow(154, 204, 30, 4)}${mt('M134 166H176L172 200H138Z', '#8a7a5f')}${mt('M162 166H176L172 200H160Z', '#6f614a')}<path d="M132 163H178V169H132Z" fill="#a5937a"/>${fire(155, 166, 0.95)}
    ${mt('M100 152Q128 136 148 144Q160 156 146 170Q126 172 100 158Z', WHITE).replace('/>', ' opacity=".9"/>')}<circle cx="138" cy="150" r="9" fill="${WHITE}" opacity=".9"/><circle cx="142" cy="164" r="8" fill="${WHITE}" opacity=".9"/>
    ${shadow(50, 206, 26, 4)}${ext(82, 186, 1)}<path d="M80 149Q94 142 98 154" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${kid(48, 166, 2.15, { top: '#5f97c4', armN: [[0, -13], [8, -8], [17, -10]], armF: [[0, -13], [9, -13], [20, -8]] })}
    <path d="M238 112Q220 150 246 160T238 176" stroke="#d8c7a0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M238 176L222 170" stroke="#8d9ca4" stroke-width="7" stroke-linecap="round"/>
    ${tg(108, 98, 'しょうかき', 84, 162, 14)}${tg(266, 34, 'しょうかせん', 266, 60, 14)}${tg(168, 122, 'もえはじめ', 158, 148, 13)}
    ${step(254, 212, 4, 'ちいさい うちに けす', 16.5)}`);

  // ---------- 5 にげる ----------
  add('tn-em-flow-escape', '320 254', 'にげる。ゆうどうのひょうじにしたがって、ひなんつうろからトンネルのそとへでる', `
    ${bg(254, '#66747c')}${inn(0, 178, 214)}${box(0, 96, 320, 80, '#93a0a6')}
    ${mt('M200 58H312V180H200Z', '#dfe6e8')}${mt('M208 66H304V180H208Z', '#8a979e')}${mt('M208 66L232 88V160L208 180ZM304 66L284 88V160L304 180Z', '#a9b5ba')}${mt('M208 66H304L284 88H232Z', '#b9c4c8')}${mt('M208 180L232 160H284L304 180Z', '#6f7f88')}
    ${box(232, 88, 52, 72, '#cfe9f4')}${mt('M232 142Q250 126 284 138V160H232Z', '#8cc17f')}${tree(270, 142, 0.7)}<circle cx="246" cy="104" r="7" fill="#f2cf6b"/>${mt('M248 160L256 144H262L272 160Z', '#e3d3b4')}
    ${mt('M200 60L176 72V190L200 180Z', '#3f9a68')}${mt('M200 60L195 62V182L200 180Z', GRD)}<circle cx="182" cy="132" r="3" fill="${WHITE}"/>
    ${exit(256, 34, 1.05)}
    <rect x="16" y="24" width="112" height="44" rx="4" fill="#dfe6e8"/><rect x="19" y="27" width="106" height="38" rx="3" fill="${WHITE}"/><g transform="translate(42 47) scale(.95)">${run(GRN)}</g>${going(64, 46, 114, 46, GRN, 7)}
    ${shadow(92, 208, 80, 4)}${walk(34, 208, 1.6, '#5f9f7f', '#3f3a36')}${walk(84, 210, 1.6, '#e58f86', '#6b4a35', true)}${walk(118, 209, 1.15, YC, '#6b4a35')}${walk(152, 208, 1.6, '#5f97c4', '#5a4334')}
    ${going(70, 114, 130, 114, GOLD, 7)}${tg(52, 88, 'ひょうじ', 60, 63, 13)}${tg(154, 88, 'ひなん つうろ', 222, 118, 12.5)}${tg(276, 196, 'そと', 262, 128, 13.5)}
    ${step(254, 214, 5, 'ひなんつうろから そとへ', 16)}`);

  // ---------- なんメートルおき ----------
  {
    const X = i => 28 + i * 66;
    add('tn-em-spacing-table', '320 262', 'おしボタンとしょうかき・しょうかせんは50メートルおき。ひじょうでんわは200メートルいか', `
    ${bg(262, '#c4cac6')}${box(0, 0, 320, 12, '#5f6c74')}${box(0, 12, 320, 5, '#dfe3df')}<path d="M0 48H320M0 84H320${[0, 1, 2, 3].map(i => `M${X(i) + 33} 17V116`).join('')}" stroke="#b0b8b4" stroke-width="1.500"/>${box(0, 112, 320, 8, '#dfe3df')}
    ${box(0, 118, 320, 58, '#4d585e')}
    ${[0, 1, 2, 3, 4].map(i => unit(X(i) - (i % 4 ? 0 : i ? -10 : 10), 106, 0.82)).join('')}${phone(50, 106, 0.72)}${phone(270, 106, 0.72)}
    ${car(61, 170, 0.62, BC, BD)}${car(193, 170, 0.62, YC, YD)}<path d="M24 134H296${[0, 1, 2, 3, 4].map(i => `M${X(i)} 127V141`).join('')}" stroke="${GOLD}" stroke-width="2.500"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${X(i) - 15}" y="141" width="30" height="17" rx="4" fill="#36424a"/>` + B(X(i), 154.500, i * 50, GOLD, 14)).join('')}${T(312, 170, 'メートル', 11.6, GOLD, 'end', 700)}
    ${box(0, 176, 320, 86, NAVY)}${unit(26, 214, 0.5, 0)}${T(46, 196, 'ボタン・しょうかき・しょうかせん', 13.5, WHITE, 'start', 700)}${T(46, 213, '50メートル おき', 14.5, GOLD, 'start', 700)}${box(12, 219, 296, 1.500, '#6d86a0')}${phone(27, 255, 0.4)}${T(46, 244, 'ひじょう でんわ', 13.5, WHITE, 'start', 700)}${T(156, 244, '200メートル いか', 14.5, GOLD, 'start', 700)}`);
  }

  // ---------- おおとうげ ----------
  {
    const X = i => 30 + i * 52;
    add('tn-em-otoge', '320 262', 'ふくしまけんのおおとうげどうろでは、おしボタンはやく50メートルおきにのぼりとくだりこうご、ひじょうでんわはやく200メートルおきにかたがわ', `
    ${bg(262, '#8cc17f')}${tg(80, 18, 'ふくしまけん おおとうげ', null, null, 12)}${tg(262, 18, 'うえから みた ず', null, null, 12)}
    ${box(0, 66, 320, 110, '#5f6c74')}${box(0, 66, 320, 9, '#c9cfcf')}${box(0, 167, 320, 9, '#c9cfcf')}${box(0, 75, 320, 7, '#8f9893')}${box(0, 160, 320, 7, '#8f9893')}<path d="M0 121H320" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 9"/>
    ${carT(98, 101, 0.95, BC, BD)}${carT(268, 101, 0.95, YC, YD)}${carT(150, 141, 0.95, RC, RD, -1)}${carT(222, 141, 0.95, '#7fa88a', '#5f8a6c', -1)}
    ${[0, 1, 2, 3, 4, 5].map(i => { const y = i % 2 ? 171.5 : 70.5; return `<circle cx="${X(i)}" cy="${y}" r="14" fill="#e2604c" opacity=".35"/><rect x="${X(i) - 9}" y="${y - 9}" width="18" height="18" rx="3" fill="${RC}"/><circle cx="${X(i)}" cy="${y}" r="6" fill="${WHITE}"/><circle cx="${X(i)}" cy="${y}" r="3.800" fill="#d9503f"/>`; }).join('')}
    ${phone(54, 80, 0.5)}${phone(262, 80, 0.5)}
    ${going(130, 50, 72, 50, '#26734a', 4)}${going(186, 50, 246, 50, '#26734a', 4)}${tg(158, 50, '200メートル', null, null, 12.5)}
    <path d="M30 190V204M82 190V204M30 197H82" stroke="#a83425" stroke-width="2.500"/>${tg(134, 197, '50メートル', null, null, 12.5)}
    ${box(0, 210, 320, 52, NAVY)}<rect x="12" y="215" width="17" height="17" rx="3" fill="${RC}"/><circle cx="20.500" cy="223.500" r="5" fill="${WHITE}"/><circle cx="20.500" cy="223.500" r="3" fill="#d9503f"/>${T(40, 229, 'ボタンは のぼりと くだり こうご', 14.5, WHITE, 'start', 700)}${phone(21, 258, 0.28)}${T(40, 254, 'でんわは かたがわ', 14.5, WHITE, 'start', 700)}`);
  }

  // ---------- となりへ ぬける ----------
  add('tn-em-crossway', '320 254', 'のぼりとくだりがべつべつのトンネルでは、1500メートルをこえるととなりのトンネルへぬけるひなんれんらくこうがある', `
    ${bg(254, '#a88863')}${rock([[42, 112, 8], [130, 128, 7], [214, 108, 7], [296, 124, 8], [120, 106, 5]], '#8a6d4a', 1)}${box(0, 0, 320, 36, '#8cc17f')}${tree(20, 34, 0.7)}${tree(300, 34, 0.7)}${tree(48, 32, 0.6)}${tree(274, 33, 0.6)}
    ${[36, 142].map(y => box(0, y, 320, 62, '#c9cfcf') + box(0, y + 7, 320, 48, '#57636b') + `<path d="M0 ${y + 31}H320" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="14 9"/>`).join('')}
    ${[80, 160, 240].map(x => box(x - 16, 90, 32, 60, '#c9cfcf') + box(x - 11, 88, 22, 64, '#7fc09a') + box(x - 11, 91, 22, 5, GRN) + box(x - 11, 144, 22, 5, GRN)).join('')}
    ${carT(36, 82, 0.9, BC, BD)}${carT(126, 55, 0.9, YC, YD)}${going(52, 55, 92, 55, WHITE, 5)}${going(252, 55, 292, 55, WHITE, 5)}
    ${carT(294, 185, 0.9, RC, RD, -1)}${carT(110, 185, 0.9, '#7fa88a', '#5f8a6c', -1)}${going(68, 160, 28, 160, WHITE, 5)}${going(292, 160, 252, 160, WHITE, 5)}
    ${person(196, 92, 0.72, { top: '#5f9f7f' })}${person(160, 117, 0.6, { top: '#e58f86', long: true, hair: '#6b4a35' })}${person(160, 146, 0.6, { top: '#5f97c4' })}${going(186, 80, 172, 80, GOLD, 5)}${going(80, 100, 80, 140, GOLD, 5)}${going(240, 100, 240, 140, GOLD, 5)}
    ${tg(160, 18, '1500メートルを こえる トンネル', null, null, 12.5)}${tg(204, 176, 'ひなん れんらくこう', 168, 138, 12.5)}
    ${band(254, 204, 'となりの トンネルへ ぬける', NAVY, 17)}`);

  // ---------- とうきゅう ----------
  {
    const G = [['ディー', '#7d8d96', 13, 1], ['シー', '#3f9a68', 17, 2], ['ビー', '#4f7fa8', 21, 3], ['エー', '#c97f3e', 25, 4], ['エーエー', '#c4513e', 30, 5]], C = [[RC, RD], [BC, BD], [YC, YD], ['#7fa88a', '#5f8a6c'], ['#e9e4d8', '#b9c0bf']];
    add('tn-em-grade', '320 268', 'せつびをどこまでそろえるかは、トンネルのながさとこうつうりょうできめるとうきゅうでかわる。ながくてくるまがおおいほどうえ', `
    ${bg(268, '#d3e8ee')}${cloud(150, 26, 0.8)}
    ${G.map(([s, c, r, n], i) => { const x = 26 + i * 56, y = 160 - i * 25; return box(x, y, 56, 208 - y, c) + box(x, y, 56, 5, mix(c, '#ffffff', 0.35)) + box(x + 51, y + 5, 5, 203 - y, mix(c, '#000000', 0.15)) + B(x + (i === 4 ? 26 : 27), y + 21, s, WHITE, i === 4 ? 12 : 14.5) + mt(`M${x + 2} ${y}Q${x + 6} ${n1(y - r * 1.5)} ${x + 28} ${n1(y - r * 1.6)}T${x + 54} ${y}Z`, '#8cc17f') + `<path d="${hs(x + 28, y, n1(r * 0.62 + 2.5), n1(r * 0.36))}" fill="#e3e6e3"/><path d="${hs(x + 28, y, n1(r * 0.62), n1(r * 0.36))}" fill="#4a555b"/>`; }).join('')}
    ${G.map(([, , , n], i) => [...Array(n)].map((_, j) => { const X = 26 + i * 56 + 26, Y = 202 - j * 16; return car(X, Y + 3, 0.42, ...C[j]); }).join('')).join('')}
    <path d="M22 210V30M20 209H304" stroke="${INK}" stroke-width="3"/><path d="M22 22L15 36H29ZM314 209L300 202V216Z" fill="${INK}"/>${T(34, 34, 'くるまの かず', 13.5, INK, 'start', 700)}${T(298, 227, 'トンネルの ながさ', 13.5, INK, 'end', 700)}
    ${band(268, 234, 'ながくて おおいほど うえの とうきゅう', NAVY, 15.5)}`);
  }
})();
