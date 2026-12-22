// 場面の図：まちのなか その26（しろい せんの てじゅん・おうだんほどうの れきし）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, num, next, bg, shadow, cloud, sun, tree, add } = window.AHA_SCENE;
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
  const wk = (x, y, s, o = {}) => man(x, y, s, { top: '#e0a23c', bottom: '#4f5d6e', ...o }).replace(/<\/g>(<path[^>]*\/><circle[^>]*\/><\/g>)(.*)$/, '<path d="M-10 -4Q-9.500 -13 0 -13T9.500 -5L12.500 -3.500Z" fill="#f2cf6b"/><path d="M-10 -4L-9 -8H10L12.500 -3.500Z" fill="#d9ae3e"/></g>$1$2');
  const bar = (x, y, w) => `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${w - 2}" rx="2" fill="#eebb3c"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k + 2)} ${n1(y + w * 0.14)}V${n1(y + w * 0.86)}`).join('')}" stroke="#c18f22" stroke-width="${n1(w * 0.11)}" stroke-linecap="round"/><path d="${[0.17, 0.39, 0.61, 0.83].map(k => `M${n1(x + w * k)} ${n1(y + w * 0.14)}V${n1(y + w * 0.85)}`).join('')}" stroke="#ffdc7e" stroke-width="${n1(w * 0.1)}" stroke-linecap="round"/>`;
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const PAV = '#ddd0b6', PAVD = '#c9b998', CURB = '#b3a98f';
  const topP = (x, y, s, c, r = 0, hair = '#5a4334') => at(x, y, r, s, `<ellipse cx="2" cy="3" rx="13" ry="8" fill="${INK}" opacity=".2"/><path d="M-6 -5V-11M6 5V10" stroke="#4f6f8c" stroke-width="5" stroke-linecap="round"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${c}"/><circle cx="-11" cy="-5" r="3" fill="#f3cfae"/><circle cx="11" cy="-3" r="3" fill="#f3cfae"/><circle r="7.500" fill="${hair}"/><circle cx="-2" cy="-2" r="3.500" fill="${WHITE}" opacity=".12"/>`);
  const roof = (x, y, w, h, c, d) => box(x, y, w, h, d) + box(x, y, w, n1(h / 2), c);
  const bead = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8fc0d3"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.42)}" fill="${WHITE}"/>`;

  // ========== しろい せんの とりょう（てじゅん 2〜6） ==========
  // よこながの しま（うえが おく）。cx が まんなか、w が うえの はんぶんの はば
  const barP = (cx, w, y0, y, h, k = 0.16) => { const f = v => w + (v - y0) * k; return `M${n1(cx - f(y))} ${n1(y)}H${n1(cx + f(y))}L${n1(cx + f(y + h))} ${n1(y + h)}H${n1(cx - f(y + h))}Z`; };
  const bars = (cx, w, y0, n, d, h, k) => [...Array(n)].map((_, i) => barP(cx, w, y0, y0 + i * d, h, k)).join('');
  const steam = (x, y, s = 1, o = 0.85) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-5 -6 0 -12t0 -12M14 -3q-5 -6 0 -12t0 -12" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${o}"/>`;
  const field = (y, sky = '#dcebee', l = [[50, 30], [100, 50], [142, 28], [206, 44], [262, 32], [320, 48]]) => `${box(0, 0, 320, y + 2, sky)}${town(y - 8, '#c3d8de', l)}${box(0, y - 12, 320, 12, '#94bb83')}${box(0, y - 2, 320, 12, PAV)}${box(0, y + 8, 320, 5, CURB)}`;
  const SQ = { legN: [[1, 0], [9, 0], [6, 9]], legF: [[-1, 0], [6, 1], [1, 9]] };
  const TAR = '#5d686f';

  add('cw-step-mark', '320 250', 'てじゅん2。せっけいずどおりのいちに、せんをひくばしょのしるしをつける', `
    ${bg(250, TAR)}${field(118)}${cloud(250, 26, 0.8)}${tree(300, 114, 1)}${tree(14, 114, 1)}${dots(4, 136, 312, 78, 26, 9, '#7a868d')}
    <path d="${bars(182, 58, 138, 4, 20, 11)}" fill="none" stroke="${WHITE}" stroke-width="1.800" stroke-dasharray="6 4"/>
    ${shadow(34, 208, 22, 4)}${wk(32, 208, 1.8, { head: 8, armN: [[0, -13], [8, -9], [15, -8]], armF: [[1, -13], [9, -14], [15, -16]] })}
    ${at(82, 154, -6, 1, `<path d="M-25 -21H25V21H-25Z" fill="#2f5f94"/><path d="M-25 -21H-15V21H-25Z" fill="#4377ad"/><path d="M-17 -13H17M-17 13H17" stroke="#9fc0dc" stroke-width="1.500"/><path d="M-13 -8H13M-13 -2.700H13M-13 2.700H13M-13 8H13" stroke="${WHITE}" stroke-width="2.200"/>`)}<circle cx="58" cy="159" r="4.300" fill="#f3cfae"/>
    ${shadow(284, 208, 22, 4)}${wk(284, 224, 1.7, { flip: -1, top: '#5f97c4', head: 16, ...SQ, armN: [[0, -13], [8, -7], [15, -2]] })}<path d="M259 185L252 193" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round"/>
    ${num(18, 18, 2)}${tg(98, 104, 'せっけいず', 92, 136, 13)}${tg(196, 104, 'しるし', 196, 138, 13)}
    ${band(250, 218, 'せっけいず どおりに しるし', '#36506b', 16)}`);

  add('cw-step-primer', '320 250', 'てじゅん3。とりょうがくっつくように、したぬりのせっちゃくざいをぬる', `
    ${bg(250, TAR)}${field(100, '#dcebee', [[70, 44], [120, 26], [190, 40], [240, 52], [320, 24]])}${cloud(40, 54, 0.7)}${tree(60, 96, 1.1)}${dots(4, 116, 312, 98, 30, 5, '#7a868d')}
    <path d="M30 156H292L304 202H18Z" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="8 5"/>
    <path d="M30 156H164L160 202H18Z" fill="#a87443"/><path d="M34 160H164L163 172H31Z" fill="#c9965c"/><path d="M44 165H84M94 165H112M40 190H70" stroke="#ecca94" stroke-width="3" stroke-linecap="round"/>
    ${shadow(226, 156, 22, 4)}${wk(228, 156, 1.75, { flip: -1, head: 14, rot: 4, armN: [[0, -13], [7, -7], [14, -8]], armF: [[1, -13], [8, -13], [12, -17]] })}<path d="M205 90L183 164Q180 172 172 172" stroke="#8b979c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="200" cy="108" r="4.200" fill="#f3cfae"/>
    <path d="M154 158h20l-2 42h-20z" fill="#b98146"/><path d="M154 158h7l-2 42h-7z" fill="#d5a064"/><ellipse cx="164" cy="158" rx="10" ry="4" fill="#8a5c30"/>
    ${shadow(278, 148, 20, 3)}<path d="M260 118H296L292 148H264Z" fill="#8b979c"/><path d="M284 118H296L292 148H282Z" fill="#6c7a80"/><ellipse cx="278" cy="118" rx="18" ry="5" fill="#b7c1c4"/><ellipse cx="278" cy="119" rx="14" ry="3.500" fill="#b98146"/>
    ${num(18, 18, 3)}${tg(172, 26, '1メートルに 20グラム いじょう', null, null, 13)}
    ${band(250, 218, 'したぬりの せっちゃくざい', '#6b4a2c', 16)}`);

  add('cw-step-pour', '320 256', 'てじゅん4。とりょうを180から220どにあたためてとかし、ハンドマーカーでながす。あつさは1.5ミリ', `
    ${bg(256, TAR)}${field(112, '#dcebee', [[36, 48], [90, 30], [150, 44], [230, 26], [320, 40]])}${cloud(52, 28, 0.9)}${tree(22, 108, 1.1)}${tree(120, 108, 0.9)}${dots(4, 128, 312, 40, 18, 5, '#7a868d')}
    <path d="M0 152H178L170 176H0Z" fill="${WHITE}"/><path d="M0 176H170V182H0Z" fill="#d3d6d0"/>${box(0, 182, 320, 42, '#48535a')}${box(170, 176, 150, 8, '#525d64')}${dots(4, 186, 312, 36, 46, 13, '#75828a', 6)}
    ${shadow(280, 172, 24, 4)}${wk(284, 172, 1.8, { flip: -1, rot: -6, armN: [[0, -13], [8, -11], [17, -13]], armF: [[1, -13], [9, -15], [17, -15]], legN: [[1, 0], [4, 9], [8, 17]], legF: [[-1, 0], [-5, 8], [-9, 16]] })}
    <path d="M226 128L250 116H262" stroke="#465158" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="254" cy="116" r="4.300" fill="#f3cfae"/>
    <path d="M172 116H230V158H172Z" fill="#9aa6ab"/><path d="M172 116H184V158H172Z" fill="#c3ccce"/><path d="M218 116H230V158H218Z" fill="#77858c"/><path d="M168 108H234V118H168Z" fill="#b7c1c4"/><ellipse cx="201" cy="108" rx="33" ry="7" fill="#77858c"/><ellipse cx="201" cy="109" rx="28" ry="5" fill="${WHITE}"/>
    <path d="M188 155Q183 145 190 138Q194 143 196 134Q203 140 205 145Q209 142 211 139Q216 148 211 155Z" fill="#e98f4c"/><path d="M194 155Q192 149 197 145Q201 150 205 148Q207 152 205 155Z" fill="#fbd277"/>
    <path d="M160 158H182V175H164Z" fill="#6c7a80"/>${[[194, 170], [226, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${INK}"/><circle cx="${x}" cy="${y}" r="3.500" fill="#b7bdbf"/>`).join('')}${steam(188, 98, 0.95)}
    ${going(196, 203, 296, 203, '#e09d62', 7)}
    ${num(18, 18, 4)}${tg(222, 50, '180〜220ど', 212, 108, 14)}${tg(72, 204, 'あつさ 1.5ミリ', 72, 179, 13)}
    ${band(256, 224, 'ハンドマーカーで ながす', '#8a4a24', 16)}`);

  {
    const R = rng(77), fall = [...Array(15)].map(() => { const t = R(); return bead(n1(206 - t * 28 + (R() - 0.5) * (6 + t * 30)), n1(152 + t * 44), 2.8); }).join('');
    const on = [['#8fc0d3', 5.4, 0], ['#dff1f6', 2, -1]].map(([c, z, o]) => dots(116 + o, 126 + o, 68, 34, 22, 41, c, z) + dots(100 + o, 164 + o, 98, 38, 26, 23, c, z)).join('');
    add('cw-step-beads', '320 256', 'てじゅん5。かたまらないうちに、ひょうめんにガラスビーズをまく', `
    ${bg(256, TAR)}${field(100, '#dcebee', [[80, 28], [130, 46], [180, 32], [250, 50], [320, 30]])}${cloud(118, 52, 0.7)}${tree(34, 96, 1.2)}${dots(4, 116, 312, 108, 34, 15, '#7a868d')}
    <path d="M114 122H186L212 208H88Z" fill="${WHITE}"/><path d="M88 208H212V213H88Z" fill="#d3d6d0"/>${on}
    ${shadow(276, 210, 26, 5)}${wk(276, 210, 2, { flip: -1, top: '#5f9f7f', head: 10, armN: [[0, -13], [9, -13], [18, -13]] })}
    ${at(224, 142, -38, 1, `<path d="M-13 -14H13V14H-13Z" fill="#c9634e"/><path d="M-13 -14H-5V14H-13Z" fill="#e08a72"/><path d="M-13 9H13V14H-13Z" fill="#8f3b30"/>`)}<circle cx="238" cy="147" r="5" fill="#f3cfae"/>${fall}
    <path d="M88 219H212M88 214v10M212 214v10M108 122L79 208M103 120l10 3M74 206l10 3" stroke="#f2c230" stroke-width="2.500"/>
    ${num(18, 18, 5)}${tg(134, 26, 'パラパラ まく', null, null, 15)}${tg(49, 148, 'ガラスの つぶ', 126, 160, 11.5)}
    ${band(256, 226, 'はば15センチ・1メートルに 25グラム', '#36506b', 14.5)}`);
  }

  {
    const slab = (x, hot) => `<path d="M${x + 24} 140H${x + 118}L${x + 134} 172H${x + 8}Z" fill="${hot ? '#fff2dc' : WHITE}"/><path d="M${x + 8} 172H${x + 134}V183H${x + 8}Z" fill="${hot ? '#f0c795' : '#cdd3d1'}"/>` + [[30, 146], [52, 150], [76, 147], [98, 151], [24, 160], [46, 163], [70, 160], [92, 164], [114, 161]].map(([a, b]) => bead(x + a, b, 2.4)).join('');
    add('cw-step-dry', '320 250', 'てじゅん6。ひえるとかたまる。23どで1から3ぷんでかわく', `
    ${bg(250, TAR)}${field(114, '#dcebee', [[46, 34], [96, 50], [160, 30], [220, 46], [272, 30], [320, 42]])}${dots(4, 130, 312, 84, 28, 25, '#7a868d')}${tree(302, 110, 1)}
    ${slab(6, 1)}${steam(42, 134, 1.1)}${steam(94, 134, 1.1)}${slab(174)}
    ${shadow(260, 137, 20, 3)}${wk(262, 151, 1.5, { flip: -1, head: 18, happy: true, ...SQ, armN: [[0, -13], [7, -6], [13, 1]] })}
    <circle cx="160" cy="62" r="33" fill="#4f7fa8"/><circle cx="160" cy="62" r="27" fill="${WHITE}"/><path d="M160 62V35A27 27 0 0 1 183.400 75.500Z" fill="#f2cf6b"/><path d="M160 38v4M160 82v4M136 62h4M180 62h4" stroke="${INK}" stroke-width="2"/><path d="M160 62V43M160 62L172 69" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><circle cx="160" cy="62" r="3" fill="${INK}"/>
    <rect x="31" y="38" width="16" height="50" rx="8" fill="${WHITE}"/><circle cx="39" cy="83" r="8.500" fill="#c9634e"/><path d="M39 80V60" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M42 48h4M42 56h4M42 64h4" stroke="${INK}" stroke-width="1.200"/>
    ${nx(166)}${num(18, 18, 6)}${tg(76, 60, '23ど', null, null, 13)}${tg(240, 34, '1〜3ぷん', null, null, 14)}${tg(76, 202, 'あつくて やわらかい', null, null, 12)}${tg(244, 202, 'かたまった', null, null, 13)}
    ${band(250, 218, 'ひえて かたまる', '#36506b', 16.5)}`);
  }

  // よるの そら
  const night = (h, y) => `${bg(h, '#22314a')}<path d="M24 22h.1M70 44h.1M118 18h.1M176 34h.1M222 16h.1M296 40h.1M48 66h.1M146 60h.1" stroke="#dbe3ee" stroke-width="2.600" stroke-linecap="round"/>${town(y, '#2d3f5a', [[34, 44], [74, 62], [120, 34], [166, 54], [214, 40], [262, 66], [320, 46]])}<path d="M46 ${y - 48}h6M58 ${y - 34}h6M132 ${y - 40}h6M230 ${y - 50}h6M244 ${y - 34}h6" stroke="#e5c56e" stroke-width="5"/>`;

  {
    // ガラスの つぶ。C が まんなか、r が はんけい。10どで はいり、おくの 1てんで はねかえる
    const C = [238, 144], r = 46, a = 10 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), e = q => [C[0] - c * r * Math.sqrt(1 - q * q) - s * q * r, C[1] - s * r * Math.sqrt(1 - q * q) + c * q * r], lo = e(0.16), up = e(-0.16), bk = [C[0] + c * r, C[1] + s * r], f = p => p.map(n1).join(' '), go = (p, d) => [p[0] - c * d, p[1] - s * d];
    const tip = (p, back, col) => `<path transform="translate(${f(p)}) rotate(${back ? 190 : 10})" d="M8 0L-6 -7V7Z" fill="${col}"/>`, IN = '#f7dd7d', OUT = '#f0a050';
    add('cw-retro', '320 250', 'まるいガラスのつぶにはいったひかりは、なかでまがり、おくではねかえって、きたほうこうへもどる', `
    ${night(250, 118)}${box(0, 114, 320, 110, '#46525c')}${box(0, 146, 320, 72, '#59656e')}<path d="M100 146H320V166H100Z" fill="#c9ced1"/>${dots(106, 141, 70, 10, 16, 8, '#a9d0de', 4)}
    <clipPath id="cw-retro-c"><circle cx="238" cy="140" r="70"/></clipPath><circle cx="238" cy="140" r="75" fill="#8b979c"/><g clip-path="url(#cw-retro-c)">${box(160, 60, 160, 160, '#33476a')}${box(160, 146, 160, 80, '#f4f2ea')}${box(160, 146, 160, 6, WHITE)}</g>
    <circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="#8fc0d3"/><circle cx="${C[0]}" cy="${C[1]}" r="${r - 4}" fill="#b4dae6"/><path d="M206 128Q212 108 232 105" stroke="${WHITE}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M90 125L${f(lo)}" stroke="${IN}" stroke-width="5"/><path d="M${f(lo)}L${f(bk)}" stroke="${IN}" stroke-width="5" stroke-linecap="round"/><path d="M${f(bk)}L${f(up)}L${f(go(up, 128))}" stroke="${OUT}" stroke-width="5" fill="none" stroke-linejoin="round"/>
    ${tip(go(lo, 44), 0, IN)}${tip(go(up, 128), 1, OUT)}<circle cx="${n1(bk[0])}" cy="${n1(bk[1])}" r="5" fill="${WHITE}"/>
    ${shadow(46, 151, 54, 4, 0.3)}${car(44, 150, 1.55, '#c9634e', '#9f4536')}<circle cx="53" cy="112" r="6.500" fill="#f3cfae"/><path d="M46.500 112Q46 103 53 103.500T60 111Q55 107 46.500 112Z" fill="#5a4334"/><circle cx="57" cy="112" r="1" fill="${INK}"/><circle cx="90" cy="125" r="6" fill="#fbeeb4"/>
    ${tg(74, 184, 'ライト', 89, 128, 13)}${tg(238, 200, 'ガラスの つぶ', 238, 178, 13)}
    ${band(250, 218, 'きた ほうへ もどる（さいきはんしゃ）', '#8a4a24', 14.5)}`);
  }

  {
    const ray = (x, y) => `<path d="M${x} ${y - 13}v-12M${x - 9} ${y - 10}l-7 -9M${x + 9} ${y - 10}l7 -9" stroke="#f7dd7d" stroke-width="3" stroke-linecap="round"/>`, S = [[30, 121], [80, 122], [130, 121]], dim = [[182, 150], [212, 154]];
    add('cw-beads-two', '320 250', 'つぶは1/3から1/2あたまをださないとひからない。まくつぶははじめから、まぜたつぶはすりへってからひかる', `
    ${bg(250, '#22314a')}${box(0, 92, 320, 126, '#48535a')}${dots(4, 180, 312, 36, 40, 31, '#75828a', 6)}
    <path d="M0 118H158V174H0Z" fill="#f4f2ea"/><path d="M0 118H158V124H0Z" fill="${WHITE}"/><path d="M162 118H226Q234 118 238 126Q242 140 252 140H320V174H162Z" fill="#f4f2ea"/><path d="M162 118H226Q234 118 238 126Q242 140 252 140H320V145H250Q240 145 234 130Q231 124 224 124H162Z" fill="${WHITE}"/>
    ${S.map(([x, y]) => ray(x, y - 1) + bead(x, y, 9)).join('')}${[[40, 154], [76, 158], [108, 152], [140, 156]].map(([x, y]) => `<g opacity=".35">${bead(x, y, 9)}</g>`).join('')}
    ${dim.map(([x, y]) => bead(x, y, 9)).join('')}${[[266, 143], [300, 143]].map(([x, y]) => ray(x, y - 1) + bead(x, y, 9)).join('')}${bead(284, 163, 7)}
    ${next(236, 156, '#d9753f')}<path d="M158 0h4V218h-4z" fill="#5c6f8b"/>
    ${tg(80, 24, 'まく つぶ', null, null, 14.5)}${tg(240, 24, 'まぜた つぶ', null, null, 14.5)}${B(80, 58, 'はじめから ひかる', '#f7dd7d', 14)}${B(240, 58, 'すりへると でて くる', '#f7dd7d', 14)}
    ${tg(197, 94, 'まだ なか', 184, 142, 12)}${tg(280, 98, 'でた！', null, null, 12)}
    ${band(250, 218, 'あたまを 1/3〜1/2 だす', '#36506b', 16)}`);
  }

  {
    const vy = 60, P = PV(160, vy, 214), y0 = 134, y1 = 186, S = [...Array(10)].map((_, i) => 8 + i * 32), track = [70, 134], pat = (x, y, r) => `<path d="M${x} ${y}l${r} -2l${n1(r * 0.6)} 5l${n1(r * -0.4)} 5l${n1(r * -1.1)} -1z" fill="${ROAD}"/>`;
    const bar = (a, y, z, c) => P.s(a, a + 17, y, z, c);
    add('cw-wear', '320 250', 'よこだんほどうのしろいせんは、タイヤにふまれてすりへる。もちは6かげつから2ねん', `
    ${bg(250, '#cfe5ec')}${town(66, '#bcd2d8', [[60, 30], [108, 44], [146, 24], [200, 34], [252, 48], [320, 28]])}${box(0, 62, 320, 156, '#a9c990')}${tree(60, 78, 1)}${tree(272, 80, 1.1)}${P.s(-60, 380, 64, 218, PAV)}${P.s(-10, 330, 64, 218, CURB)}${P.s(-4, 324, 64, 218, ROAD)}
    ${pd(P, vy, 214, 160, 3, 66, 0.3, WHITE, 0.95)}<path d="M${P.p(4, 194)} 194H${P.p(157, 194)}L${P.p(157, 200)} 200H${P.p(4, 200)}Z" fill="${WHITE}"/>
    ${P.s(18, 44, 66, 214, '#626d74')}${P.s(108, 134, 66, 214, '#626d74')}${P.s(186, 212, 66, 214, '#626d74')}${P.s(276, 302, 66, 214, '#626d74')}
    ${S.map(a => { const w = [18, 108, 186, 276].some(t => a + 17 > t + 2 && a < t + 24); return bar(a, y0, y1, w ? '#a4abae' : WHITE); }).join('')}
    ${[[24, 140], [36, 156], [24, 172], [112, 142], [124, 158], [110, 174], [190, 142], [204, 156], [192, 172], [280, 142], [292, 158], [280, 174]].map(([a, y], i) => pat(P.p(a, y), y, 5 + (i % 3) * 2)).join('')}
    ${shadow(121, 124, 30, 3, 0.22)}${carF(121, 124, 1.05, '#5f97c4', '#44769f', true)}
    ${tg(168, 20, 'タイヤが とおる ところから きえる', P.p(200, 162), 162, 12.5)}
    ${band(250, 216, 'もちは 6かげつ〜2ねん', '#36506b', 16)}`);
  }

  {
    const rain = `<path d="${[[14, 24], [44, 60], [70, 14], [98, 44], [130, 20], [146, 72], [24, 98], [120, 100], [176, 30], [204, 62], [226, 12], [262, 26], [290, 54], [308, 90], [180, 96], [300, 14]].map(([x, y]) => `M${x} ${y}l-4 13`).join('')}" stroke="#7fa9c4" stroke-width="2.200" stroke-linecap="round"/>`;
    const umb = (x, y, c, d, r) => at(x, y, r, 1, `<path d="M0 -4V52" stroke="#6b4a35" stroke-width="3" stroke-linecap="round"/><path d="M-36 0Q-32 -28 0 -30Q32 -28 36 0Q27 -6 18 0Q9 -6 0 0Q-9 -6 -18 0Q-27 -6 -36 0Z" fill="${c}"/><path d="M0 -30Q32 -28 36 0Q27 -6 18 0Q16 -20 0 -30Z" fill="${d}"/>`);
    const st = (x, c, d) => `<path d="M${x + 26} 138H${x + 136}L${x + 142} 152H${x + 20}ZM${x + 14} 168H${x + 146}L${x + 152} 192H${x + 4}Z" fill="${c}"/><path d="M${x + 4} 192H${x + 152}V196H${x + 4}Z" fill="${d}"/>`;
    add('cw-slip', '320 250', 'しろいせんはぬれるとすべりやすくなり、すりへるとさらにすべりやすい', `
    ${bg(250, '#b9cbd3')}${town(110, '#a4bac4', [[40, 40], [84, 58], [130, 34], [160, 48], [206, 30], [250, 54], [320, 38]])}${box(0, 106, 320, 14, '#c8bda5')}${box(0, 118, 320, 4, '#9f967f')}${box(0, 122, 320, 96, '#56626a')}
    ${st(0, WHITE, '#cdd3d1')}${st(160, '#dfe3e2', '#aab3b6')}<path d="M206 170l12 2l4 8l-14 4zM290 172l9 0l3 10l-10 2zM196 141l10 0l0 6l-12 0zM274 142l12 0l-2 6l-8 0z" fill="#56626a"/>
    <path d="M28 184q14 -5 30 0q-14 6 -30 0zM112 176q12 -4 24 0q-12 5 -24 0zM30 204q20 -5 44 0q-20 6 -44 0zM190 204q24 -6 60 0q-30 7 -60 0zM174 184q10 -4 22 0q-10 5 -22 0zM258 177q12 -4 24 0q-12 5 -24 0z" fill="#8fb4c4"/><path d="M186 173h12M228 175h22M296 188h10M180 189h8" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${rain}${shadow(82, 186, 22, 4)}${man(78, 186, 1.8, { top: '#e0b040', bottom: '#4f6f8c', armN: [[0, -13], [6, -10], [9, -16]], ...WALK })}${umb(95, 90, '#c9634e', '#a84c39', 4)}<path d="M100 192h10M104 186h8" stroke="#d9753f" stroke-width="2.500" stroke-linecap="round"/>
    ${shadow(242, 186, 26, 4)}${man(232, 188, 1.8, { rot: -9, long: true, top: '#5f9f7f', bottom: '#4a5a70', armF: [[1, -13], [-6, -12], [-12, -16]], armN: [[0, -13], [7, -10], [11, -15]], legN: [[1, 0], [7, 7], [14, 14]], legF: [[-1, 0], [-1, 9], [0, 17]], toe: -6 })}${umb(247, 90, '#5f97c4', '#44769f', 4)}<path d="M272 190h14M276 183h16M274 176h9" stroke="#d9753f" stroke-width="2.800" stroke-linecap="round"/>
    ${vbar(218)}${tg(80, 18, 'ぬれた せん', null, null, 13)}${tg(240, 18, 'すりへった せん', null, null, 13)}
    ${cap2(250, 218, 'すべりやすい', 'もっと つるつる', '#36506b', '#8a4a24', 15)}`);
  }

  {
    const sl = (x, c = WHITE) => `<path d="M${x} 188L${x + 26} 128H${x + 52}L${x + 40} 188Z" fill="${c}"/><path d="M${x} 188H${x + 40}V199H${x}Z" fill="#c3cac9"/><path d="M${x + 40} 188L${x + 52} 128V136L${x + 40} 199Z" fill="#a9b3b5"/>`;
    add('cw-look-paint', '320 250', 'みてみよう。ほどうから、しろいせんのふちがすこしたかいか、すりへってくろいところがないかみる', `
    ${bg(250, ROAD)}${field(112, '#dcebee', [[70, 30], [120, 46], [180, 30], [230, 52], [320, 34]])}${sun(282, 34, 14)}${cloud(214, 30, 0.7)}${tree(240, 108, 1.1)}${house(120, 104, 50, 32, '#fbf1d9', '#b5503e', '#e2cfa8')}${dots(130, 130, 186, 84, 30, 11, '#87939a')}
    ${sl(122)}${sl(190)}${sl(258)}<path d="M205 166l14 -5l10 5l2 10l-6 10l-16 2l-8 -7l5 -6zM222 146l9 -4l6 6l-7 7l-9 -3zM226 188h-18v11h16z" fill="#4a555c"/><path d="M210 170h.1M220 176h.1M226 150h.1M214 183h.1" stroke="#808c93" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 108H92L104 124V130L82 218H0Z" fill="${PAV}"/><path d="M92 108H102L112 124L94 218H82L104 124Z" fill="${CURB}"/><path d="M0 150H97M0 190H88M40 112L22 218" stroke="${PAVD}" stroke-width="1.500"/>
    ${shadow(50, 209, 26, 4)}${man(44, 224, 1.9, { top: '#e0b040', head: 12, ...SQ, armN: [[0, -13], [7, -5], [10, 1]] })}
    <path d="M78 164L126 186" stroke="#d9753f" stroke-width="2.500" stroke-dasharray="5 5"/>
    <circle cx="136" cy="192" r="18" fill="none" stroke="#f2c230" stroke-width="4"/><circle cx="218" cy="171" r="27" fill="none" stroke="#f2c230" stroke-width="4"/>
    ${tg(134, 84, 'ふちの だんさ', 136, 174, 13)}${tg(250, 84, 'すりへった ところ', 222, 144, 13)}
    ${band(250, 218, 'ほどうから よこめで みる', '#3d5f4c', 16)}`);
  }

  {
    const vy = 92, P = PV(150, vy, 210), q = (a, b, y0, y1, c) => P.s(a, b, y0, y1, c), S = [...Array(13)].map((_, i) => -108 + i * 44);
    const seat = (x, h) => `<path d="M${x - 50} 250V188Q${x - 48} 164 ${x - 24} 162H${x + 24}Q${x + 48} 164 ${x + 50} 188V250Z" fill="#2b343d"/><path d="M${x - 50} 250V188Q${x - 48} 164 ${x - 24} 162Q${x - 38} 172 ${x - 38} 192V250Z" fill="#3d4852"/><path d="M${x - 12} 164V148h4v16zM${x + 8} 164V148h4v16z" fill="#7d8b92"/>${h}`;
    add('cw-look-night', '320 256', 'みてみよう。よる、ライトがあたったしろいせんと、あたっていないしろいせんのあかるさをくらべる', `
    ${night(256, 94)}${box(0, 92, 320, 120, '#25332f')}${q(-140, 440, 92, 212, '#3a464f')}
    <path d="M${P.p(70, 104)} 104H${P.p(190, 104)}L${P.p(236, 210)} 210H${P.p(-60, 210)}Z" fill="#7d7a62"/>
    ${S.map(a => { const on = a > -50 && a < 220; return q(a, a + 22, 120, 142, on ? '#fffbe2' : '#66717b'); }).join('')}${q(-60, 196, 152, 157, '#fffbe2')}
    <path d="M0 0H320V256H0ZM18 34Q12 100 8 176Q160 166 312 176Q308 100 302 34Q160 22 18 34Z" fill="#1b232b" fill-rule="evenodd"/><path d="M0 178Q160 164 320 178V230H0Z" fill="#2f3942"/><path d="M0 178Q160 164 320 178V184Q160 170 0 184Z" fill="#46525c"/><rect x="128" y="24" width="60" height="17" rx="7" fill="#0f151b"/><rect x="132" y="27" width="52" height="11" rx="4" fill="#5b6f82"/>
    <path d="M216 220A40 36 0 0 1 296 220" stroke="#10161b" stroke-width="9" fill="none"/>${seat(64, `<rect x="42" y="126" width="44" height="28" rx="9" fill="#33404a"/>`)}${seat(262, `<circle cx="262" cy="136" r="21" fill="#5a4334"/><rect x="240" y="138" width="44" height="26" rx="9" fill="#33404a"/>`)}
    ${back(160, 268, 2.2, { top: '#e0b040' })}
    ${tg(106, 66, 'あたった せん', P.p(94, 131), 131, 12.5)}${tg(234, 58, 'あたって いない せん', P.p(299, 131), 131, 12.5)}
    ${band(256, 224, 'ライトが あたると ひかる？', '#8a6420', 16)}`);
  }

  // ========== おうだんほどうの れきし ==========
  const STONEW = '#d8c9a8';
  // よつあしの どうぶつ（みぎむき）。c は [からだ, かげ, たてがみ]
  const quad = (x, y, s, c, o = {}) => { const { flip = 1, ear = 0, over = '', legs = '' } = o; return `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><path d="M-22 -30L-21 -14L-22 0H-17L-15 -14L-12 -28ZM10 -28L12 -14L11 0H16L17 -14L19 -28Z" fill="${c[1]}"/><path d="M-27 -42Q-36 -38 -33 -20Q-29 -26 -26 -36Z" fill="${c[2]}"/><path d="M-27 -36Q-28 -48 -16 -48Q0 -45 12 -48L22 -66Q24 -72 30 -71L45 -61Q48 -56 43 -54L33 -55Q28 -44 24 -36Q20 -25 10 -26H-12Q-25 -25 -27 -36ZM-26 -34L-28 -16L-29 0H-23L-21 -15L-14 -28ZM12 -30L18 -15L17 0H23L24 -15L23 -34Z" fill="${c[0]}"/>${over}<path d="M10 -49L21 -68L26 -72L20 -58L15 -47Z" fill="${c[2]}"/><path d="M24 -69L${23 - ear * 0.4} ${-78 - ear}L29 -71Z" fill="${c[0]}"/><circle cx="33" cy="-65" r="1.500" fill="${INK}"/>${legs}</g>`; };
  const HOOF = '<path d="M-29.500 -4h7v4h-7zM-22.500 -4h6v4h-6zM10.500 -4h6v4h-6zM16.500 -4h7v4h-7z" fill="#3a3833"/>';
  const gown = (c, d, l = -1) => `<path d="M-5 -20Q-13 -8 -13 ${l}H12Q11 -9 5 -20Z" fill="${c}"/><path d="M-5 -20Q-13 -8 -13 ${l}H-4Q-5 -10 -2 -20Z" fill="${d}"/>`;
  // イギリスの あかい れんがの いえなみ
  const terr = (y, h, c, d, x0 = 0, n = 5, w = 64) => [...Array(n)].map((_, i) => { const x = x0 + i * w; return box(x, y - h, w, h, i % 2 ? d : c) + box(x, y - h, w, 4, '#e2d3b5') + box(x + 8, y - h + 12, 13, 18, '#dcebee') + box(x + 28, y - h + 12, 13, 18, '#dcebee') + box(x + 48, y - h + 12, 9, 18, '#dcebee') + box(x + 10, y - 30, 14, 30, i % 2 ? '#4f7a64' : '#5b4a66') + box(x + 32, y - 28, 20, 18, '#dcebee'); }).join('');
  const old = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-32 -8V-20H-26V-37Q-26 -40 -22 -40H4Q7 -40 8 -37L11 -22L29 -20Q32 -19 32 -15V-8Z" fill="${c}"/><path d="M-32 -12H32V-7H-32Z" fill="${d}"/><path d="M-22 -36H-10V-23H-22ZM-7 -36H3L7 -23H-7Z" fill="#dcebee"/><path d="M-32 -4Q-30 -17 -19 -17T-7 -6H7Q8 -17 19 -17T32 -5H28Q26 -12 19 -12T11 -3H-10Q-11 -12 -19 -12T-28 -4Z" fill="${d}"/><circle cx="29" cy="-21" r="3.800" fill="#d8dcd8"/><circle cx="30.500" cy="-21" r="2.500" fill="#fbeeb4"/>${[-19, 19].map(a => `<circle cx="${a}" cy="-7" r="7" fill="${INK}"/><circle cx="${a}" cy="-7" r="4" fill="#d9cfae"/><circle cx="${a}" cy="-7" r="1.400" fill="${INK}"/>`).join('')}</g>`;
  // オレンジの とうの はしら。(x, y) が ねもと、h が はしらの たかさ、w が ふとさ
  const beacon = (x, y, h, w, o = 1) => { const u = h / 7; return `<ellipse cx="${x}" cy="${y}" rx="${n1(w * 1.3)}" ry="${n1(w * 0.4)}" fill="${INK}" opacity=".2"/>${box(n1(x - w / 2), n1(y - h), w, h, WHITE)}<path d="${[0, 2, 4, 6].map(i => `M${n1(x - w / 2)} ${n1(y - h + i * u)}h${w}v${n1(u)}h${-w}z`).join('')}" fill="#33383d"/>${box(n1(x + w * 0.2), n1(y - h), n1(w * 0.3), h, 'rgba(58,56,51,.2)')}${o ? `<circle cx="${x}" cy="${n1(y - h - w * 1.5)}" r="${n1(w * 1.75)}" fill="#e5893a"/><circle cx="${n1(x - w * 0.5)}" cy="${n1(y - h - w * 2)}" r="${n1(w * 0.7)}" fill="#f6b878"/>` : ''}`; };

  {
    const vy = 62, P = PV(160, vy, 222), rock = (x, y, w) => `<path d="M${x - w} ${y}V${y + 13}Q${x} ${y + 23} ${x + w} ${y + 13}V${y}Z" fill="#8f8672"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="8.500" fill="#cfc5ab"/><path d="M${x - w + 5} ${y - 2}Q${x - 6} ${y - 7} ${x + 5} ${y - 5}" stroke="#e6dec8" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M${x - w - 3} ${y + 15}Q${x} ${y + 25} ${x + w + 3} ${y + 15}" stroke="${WHITE}" stroke-width="2" fill="none" opacity=".8"/>`;
    const wheel = x => `<rect x="${x - 4}" y="104" width="8" height="46" rx="4" fill="#5f4433"/><rect x="${x - 4}" y="104" width="3" height="46" rx="1.500" fill="#8a6449"/><rect x="${x - 6}" y="123" width="12" height="7" rx="2" fill="#a97b55"/>`;
    add('cw-pompeii', '320 254', 'ポンペイのみちにはみずがながれていたので、あしをつけずにわたるとびいしがあった。くるまのわは、いしのあいだをとおった', `
    ${bg(254, '#cfe5ec')}${cloud(196, 14, 0.6)}<path d="M84 74Q124 60 146 36L156 38L166 34Q190 62 240 74Z" fill="#8fae9a"/>
    <path d="M0 0H70L128 38V78L0 156Z" fill="#e8d6ae"/><path d="M0 70L128 60V78L0 156Z" fill="#b5503e"/><path d="M0 0H70L128 38V42L64 8H0Z" fill="#c67a52"/><path d="M22 64L52 64V122L22 140ZM80 63L98 62V97L80 107Z" fill="#6b4a35"/><path d="M320 0H254L192 38V78L320 156Z" fill="#dcc79c"/><path d="M320 70L192 60V78L320 156Z" fill="#a84c39"/><path d="M320 0H254L192 38V42L260 8H320Z" fill="#b06a46"/><path d="M296 64L268 64V122L296 140ZM240 63L222 62V97L240 107Z" fill="#5f4433"/>
    ${P.s(-150, 470, 74, 222, STONEW)}${P.s(10, 310, 74, 222, '#a89a7c')}${P.s(18, 302, 74, 222, '#8f8672')}${P.s(22, 298, 74, 222, '#7fa9ba')}${P.g(24, 296, 80, 220, '#93b9c8', 0.16, 0.22)}${P.s(104, 120, 74, 222, '#6893a8')}${P.s(200, 216, 74, 222, '#6893a8')}
    <path d="M58 200q8 -5 16 0t16 0M206 208q8 -5 16 0t16 0M146 210q8 -5 16 0t16 0" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M142 74Q139 62 143 58L147 66H151L155 58Q158 64 155 76ZM166 74Q163 62 167 58L171 66H175L179 58Q182 64 179 76Z" fill="#8a7a66"/>${wheel(131)}${wheel(189)}${box(134, 100, 52, 34, '#a97b55')}<path d="M134 100h52v7h-52zM134 114h52v3h-52zM134 124h52v3h-52z" fill="#8a6449"/><path d="M140 100V88Q140 80 147 80T154 88V100ZM166 100V88Q166 80 173 80T180 88V100Z" fill="#c9855c"/><path d="M144 80V74h6v6zM170 80V74h6v6z" fill="#a8623f"/>${box(136, 127, 48, 5, '#6b4a35')}
    ${rock(82, 174, 25)}${rock(160, 174, 21)}${rock(238, 174, 25)}
    ${shadow(84, 174, 15, 3)}${man(80, 175, 1.65, { top: '#fbf1d9', bottom: '#e8b98f', hair: '#4a382c', ...WALK, armF: [[1, -13], [-4, -8], [-8, -5]], armN: [[0, -13], [6, -9], [11, -10]], extra: '<path d="M-5.500 -24L-8 -10H8L5.500 -24Z" fill="#fbf1d9"/><path d="M-5.500 -24L-8 -10H-3L-1 -24Z" fill="#dccdaa"/><path d="M-6.500 -20H6.500" stroke="#a84c39" stroke-width="2"/>' })}
    ${tg(262, 204, 'とびいし', 240, 176, 13.5)}${tg(238, 118, 'しゃりんは あいだを', 191, 144, 12)}${tg(86, 208, 'みずが ながれる みち', null, null, 12.5)}
    ${band(254, 222, 'あしを つけずに わたる とびいし', '#5f4a36', 15.5)}`);
  }

  add('cw-sweeper', '320 250', '1851ねんのロンドンでは、ほうきをもったこどもが、わたるひとのまえのみちをはいた', `
    ${bg(250, '#d6d3c4')}${terr(124, 92, '#a87860', '#977062')}<path d="M0 0H320V34H0Z" fill="#d6d3c4"/><path d="M20 32V14h14v18zM150 32V12h14v20zM276 32V16h14v16z" fill="#977062"/><path d="M27 12q8 -6 3 -12M157 10q8 -6 3 -10M283 14q8 -6 3 -14" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    ${box(0, 124, 320, 12, '#c4b79c')}${box(0, 134, 320, 4, '#9c8f76')}${box(0, 138, 320, 80, '#8a745a')}<path d="M116 138H214L236 218H76Z" fill="#b39c7c"/>${dots(4, 144, 108, 70, 20, 5, '#6f5b45', 7)}${dots(232, 144, 84, 70, 16, 9, '#6f5b45', 7)}<path d="M0 162H104M0 190H92M228 170H320M236 196H320" stroke="#75614a" stroke-width="4"/>
    ${box(291, 46, 4, 88, '#33383d')}<path d="M285 46L288 26H298L301 46Z" fill="#f6dc8c"/><path d="M284 24H302L293 16ZM284 46H302V49H284Z" fill="#33383d"/>
    ${shadow(66, 206, 22, 4)}${man(62, 206, 1.55, { hat: 'cap', top: '#7a6a58', bottom: '#5a4a3c', head: 12, armN: [[0, -13], [8, -8], [15, -9]], armF: [[1, -13], [9, -13], [13, -17]] })}<path d="M83 138L110 194" stroke="#a97b55" stroke-width="4" stroke-linecap="round"/><path d="M105 190L116 186L130 204Q118 210 104 207Z" fill="#c9a05a"/><path d="M110 195L113 206M115 193L122 204" stroke="#8a6a35" stroke-width="1.500"/><circle cx="86" cy="160" r="4" fill="#f3cfae"/>${dots(126, 196, 16, 12, 8, 3, '#6f5b45', 4)}
    ${shadow(180, 200, 24, 4)}${man(178, 200, 1.75, { hat: 'top', top: '#4f5d6e', bottom: '#6b7276', coat: '#4f5d6e', beard: '#6b5a48', flip: -1, ...WALK, armN: [[0, -13], [5, -7], [9, -3]] })}${shadow(228, 200, 26, 4)}${man(226, 200, 1.65, { flip: -1, long: true, top: '#7d6a97', extra: gown('#7d6a97', '#66557e') + '<path d="M-10 -43Q-8 -57 4 -56L11 -53L6 -46Q0 -48 -3 -36Q-9 -36 -10 -43Z" fill="#e2c98f"/><path d="M-9 -44Q-5 -48 4 -48L5 -45Q-3 -45 -7 -40Z" fill="#c9634e"/>' })}
    ${tg(62, 102, 'みちを はく こ', null, null, 13)}${tg(206, 72, 'わたる ひと', null, null, 13)}
    ${band(250, 218, '1851ねん ロンドン（メイヒューの きろく）', '#5f4a36', 13.5)}`);

  {
    const win = (x0, n, y, h) => [...Array(n)].map((_, i) => `<path d="M${x0 + i * 13} ${y + h}V${y + 4}Q${x0 + 3.5 + i * 13} ${y - 2} ${x0 + 7 + i * 13} ${y + 4}V${y + h}Z" fill="#8fa3a8"/>`).join('');
    add('cw-gaslight', '320 256', '1868ねん、こっかいぎじどうのまえにガスとうのしんごう。うできがあがるとくるまはとまり、ひとがわたった', `
    ${bg(256, '#e3dcc8')}${box(0, 74, 320, 62, '#cbb488')}<path d="M0 74V68H6V74H18V68H24V74H36V68H42V74H54V68H60V74H150V68H156V74H168V68H174V74H186V68H192V74H204V68H210V74H222V68H228V74H320V80H0Z" fill="#b89f72"/>${win(6, 24, 88, 16)}${win(6, 24, 112, 18)}
    <path d="M262 28L277 2L292 28V136H262Z" fill="#c2a878"/><path d="M282 11L292 28V136H282Z" fill="#a98f62"/><path d="M262 28L277 2L292 28Z" fill="#7f8a80"/><circle cx="277" cy="45" r="11" fill="${WHITE}"/><path d="M277 38V45L282 48" stroke="${INK}" stroke-width="1.800" fill="none"/>
    ${box(0, 134, 320, 12, '#c4b79c')}${box(0, 144, 320, 4, '#9c8f76')}${box(0, 148, 320, 76, '#9a8a72')}<path d="M0 168H320M0 196H320" stroke="#8b7b64" stroke-width="2"/>
    <path d="M86 58h9v112h-9z" fill="#4f7a64"/><path d="M92 58h3v112h-3z" fill="#3c5f4e"/><path d="M80 166h21v8h-21z" fill="#3c5f4e"/><path d="M81 58L79 34H102L100 58Z" fill="#33383d"/><circle cx="90.500" cy="46" r="8.500" fill="#c9634e"/><circle cx="88" cy="43.500" r="3" fill="#f0b0a0"/><path d="M78 34H103L90.500 22Z" fill="#4f7a64"/>
    <path d="M95 72H146V83H95ZM86 72H35V83H86Z" fill="#c9634e"/><path d="M95 79H146V83H95ZM86 79H35V83H86Z" fill="#a34a38"/><path d="M132 72h6v11h-6zM43 72h6v11h-6z" fill="${WHITE}"/><circle cx="90.500" cy="77.500" r="5" fill="#33383d"/>
    ${shadow(56, 212, 16, 3)}${man(54, 212, 1.6, { hat: 'top', top: '#5b6f82', bottom: '#5a4a3c', coat: '#5b6f82', ...WALK })}${shadow(112, 212, 18, 3)}${man(112, 212, 1.55, { long: true, top: '#5f9f7f', extra: gown('#5f9f7f', '#4a8066') + '<path d="M-10 -43Q-8 -57 4 -56L11 -53L6 -46Q0 -48 -3 -36Q-9 -36 -10 -43Z" fill="#e2c98f"/>' })}
    ${shadow(236, 206, 72, 5)}<path d="M206 170L262 172" stroke="#5f4433" stroke-width="3.500"/><path d="M252 142Q252 132 262 132H288Q292 132 292 140V178H262L252 166Z" fill="#3f5a78"/><path d="M280 132H288Q292 132 292 140V178H280Z" fill="#2f455e"/><path d="M256 140H274V158H256Z" fill="#dcebee"/><path d="M290 144h12l4 -14" stroke="#33383d" stroke-width="4" fill="none" stroke-linecap="round"/>${man(301, 146, 0.95, { flip: -1, hat: 'bowl', top: '#4f5d6e', bottom: '#4a4038', ...SQ, armN: [[0, -13], [7, -10], [13, -9]] })}<circle cx="280" cy="186" r="19" fill="none" stroke="#5f4433" stroke-width="4"/><path d="M280 167V205M261 186H299M267 173L293 199M293 173L267 199" stroke="#5f4433" stroke-width="1.800"/><circle cx="280" cy="186" r="4" fill="#d9ae3e"/>
    ${quad(212, 206, 0.92, ['#9a6a48', '#7c5338', '#4a382c'], { flip: -1, over: '<path d="M8 -48L14 -30M-20 -44L-12 -28" stroke="#4a382c" stroke-width="2.500"/>', legs: HOOF })}
    ${tg(196, 28, 'うでぎが あがると', null, null, 12.5)}${tg(196, 52, 'くるまは とまれ', 140, 77, 12.5)}
    ${band(256, 224, '1868ねん ロンドン', '#3c5f4e', 16)}`);
  }

  {
    const Y = i => i * 52, road = `<rect x="86" y="3" width="136" height="46" fill="${PAV}"/><rect x="86" y="8" width="136" height="36" fill="${ROAD}"/>`, mid = `<path d="M88 26H136M174 26H220" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="7 5"/>`;
    const st = (c, d) => box(138, 8, 34, 36, d) + `<path d="${[0, 1, 2, 3].map(i => `M138 ${8 + i * 9}h34v4.500h-34z`).join('')}" fill="${c}"/>`;
    const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#e5893a"/><circle cx="${x - 1.2}" cy="${y - 1.2}" r="1.700" fill="#f6b878"/>`, studs = '<path d="M138 11V43M172 11V43" stroke="#e3e6e4" stroke-width="3.400" stroke-linecap="round" stroke-dasharray="0 6.200"/>';
    const lights = (x, y) => `<rect x="${x - 5}" y="${y - 11}" width="10" height="24" rx="3" fill="#2b2f33"/><circle cx="${x}" cy="${y - 6}" r="2.600" fill="#d0533f"/><circle cx="${x}" cy="${y + 1}" r="2.600" fill="#8a6a2c"/><circle cx="${x}" cy="${y + 8}" r="2.600" fill="#2c5f4c"/>`;
    const R = [['1934', 'びょうと とう', studs + lamp(131, 7) + lamp(179, 45), '#4a3f38'], ['1949', 'しまの ためし', st('#c9634e', WHITE), '#5f7f6b'], ['1951', 'ゼブラ', st(WHITE, '#2f3438') + lamp(131, 7) + lamp(179, 45), '#5f97c4'], ['1962', 'パンダ', box(138, 8, 34, 36, WHITE) + `<path d="${[0, 1, 2].map(i => `M138 ${8 + i * 12}h15v12zM172 ${8 + i * 12}h-15v12z`).join('')}" fill="#2f3438"/>` + lights(130, 14), '#c9634e'], ['1969', 'ペリカン', studs + lights(130, 14) + lights(180, 38), '#e0b040']];
    const col = ['#6b4a33', '#5f6b4a', '#36506b', '#5b4a66', '#3d5f4c'], lt = ['#ecdcc0', '#dfe3cc', '#d5e2ea', '#e0d8e6', '#d5e5da'];
    add('cw-uk-table', '320 260', 'イギリスでしまのおうだんほどうができるまで。1934びょうととう、1949しまのためし、1951ゼブラ、1962パンダ、1969ペリカン', `
    ${bg(260, PAV)}${R.map(([y, n, p, c], i) => `<g transform="translate(0 ${Y(i)})">${box(0, 0, 320, 52, lt[i])}${box(0, 0, 70, 52, col[i])}${B(35, 32, y, WHITE, 17)}${road}${mid}${p}${carT(104, 17, 0.5, c, INK, 90)}${carT(202, 35, 0.5, i % 2 ? '#8aa0ab' : '#a97b55', INK, -90)}${topP(155, 18 + (i % 3) * 7, 0.52, i % 2 ? '#e0b040' : '#c9634e')}${T(272, 31, n, 12.5, INK, 'middle', 700)}</g>`).join('')}
    <path d="M0 52H320M0 104H320M0 156H320M0 208H320" stroke="${WHITE}" stroke-width="2.500"/>`);
  }

  {
    const e = (x, y) => (x < 160 ? -1 : 1) * (y - 102) * 0.18 + x;
    const stud = x => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const y = 106 + i * 10.5 + i * i * 0.18, r = 2.6 + i * 0.22; return `<ellipse cx="${n1(e(x, y))}" cy="${n1(y + 1)}" rx="${n1(r + 0.8)}" ry="${n1(r * 0.75)}" fill="#3f4a51"/><ellipse cx="${n1(e(x, y))}" cy="${n1(y)}" rx="${n1(r + 0.6)}" ry="${n1(r * 0.65)}" fill="#dfe3e1"/>`; }).join('');
    add('cw-belisha', '320 262', '1934ねん、イギリスのおうだんほどうは、2れつのきんぞくのびょうと、りょうがわのオレンジいろのとうのはしら', `
    ${bg(262, '#cfe0e6')}${terr(86, 70, '#c08a6c', '#ae7a60', -10, 6, 62)}${box(0, 84, 320, 14, '#cfc6b2')}${box(0, 96, 320, 5, '#a79f8c')}${box(0, 101, 320, 91, '#6c777d')}${box(0, 190, 320, 5, '#a79f8c')}${box(0, 195, 320, 35, '#cfc6b2')}<path d="M70 195L62 230M250 195L258 230" stroke="#b7ad97" stroke-width="1.500"/>
    ${stud(126)}${stud(194)}
    ${beacon(106, 98, 50, 5)}${shadow(50, 134, 32, 3)}${old(50, 134, 0.95, '#4f7a64', '#33383d')}
    ${shadow(292, 180, 48, 5)}${old(294, 180, 1.45, '#4a5f7e', '#2b2f33', -1)}
    ${shadow(158, 164, 18, 3)}${man(156, 164, 1.45, { hat: 'bowl', top: '#7a6a58', bottom: '#5a4a3c', coat: '#7a6a58', ...WALK })}
    ${beacon(228, 206, 90, 8)}
    <path d="M${n1(e(126, 200))} 208H${n1(e(194, 200))}M${n1(e(126, 200))} 202v12M${n1(e(194, 200))} 202v12" stroke="#8f3b30" stroke-width="3"/>
    ${tg(158, 219, 'やく 2.4メートル', null, null, 12.5)}${tg(172, 20, 'ベリーシャ・ビーコン', 109, 37, 13)}${tg(64, 164, 'びょう', 117, 153, 13)}
    ${band(262, 230, '1934ねん イギリス', '#36506b', 16)}`);
  }

  add('cw-beacon-broken', '320 256', 'さいしょの4かげつで、ロンドンのとう1まん5000ぼんのうち3000ぼんがこわされた', `
    ${bg(256, '#dfe0d6')}${terr(140, 84, '#b98468', '#a8765e', -32, 6, 64)}${box(0, 138, 320, 48, '#cfc6b2')}<path d="M0 160H320M30 140L16 186M94 140L84 186M160 140V186M226 140L236 186M290 140L304 186" stroke="#b7ad97" stroke-width="1.500"/>${box(0, 184, 320, 6, '#a79f8c')}${box(0, 190, 320, 6, '#6c777d')}
    ${beacon(34, 176, 104, 9)}${beacon(97, 176, 104, 9)}${beacon(160, 176, 104, 9, 0)}${beacon(223, 176, 104, 9)}${beacon(286, 176, 104, 9)}
    <path d="M153 72L150 62L157 66L161 58L165 66L171 63L167 72Z" fill="#e5893a"/><path d="M153 72L150 62L157 66L156 72Z" fill="#f6b878"/><path d="M140 176l6 -8l5 7zM170 178l3 -10l8 6zM180 181l8 -4l3 5zM128 181l5 -5l5 5z" fill="#e5893a"/><path d="M140 176l6 -8l0 7zM170 178l3 -10l2 9z" fill="#f6b878"/>
    <path d="M148 40L143 32M160 38V28M172 40L177 32" stroke="#a34a38" stroke-width="3" stroke-linecap="round"/>
    ${box(0, 194, 320, 62, '#8f3b30')}${B(160, 219, '5ほんに 1ぽんが こわされた', WHITE, 16)}${T(160, 243, '1まん5000ぼんの うち 3000ぼん', 14, WHITE)}`);

  {
    const pan = (x, a, b, c, n, cc) => `<g transform="translate(${x} 0)">${box(0, 36, 105, 150, ROAD)}${box(0, 36, 13, 150, '#cfc6b2')}${box(92, 36, 13, 150, '#cfc6b2')}${box(12, 36, 2.5, 150, '#a79f8c')}${box(90.5, 36, 2.5, 150, '#a79f8c')}<path d="M52.500 40V74M52.500 134V186" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="9 7"/>${box(15, 78, 75, 46, b)}<path d="${[0, 1, 2, 3, 4].map(i => `M${n1(15 + i * 16.7)} 78h8.300v46h-8.300z`).join('')}" fill="${a}"/>${carT(33, 156, 1.05, cc[0], cc[1])}${topP(cc[2], 100, 0.95, c, 90, '#4a382c')}</g>`;
    add('cw-stripe-trial', '320 256', '1949ねん、やく1000かしょでしまをぬるためし。しろくろのほか、あかとしろ、あおときいろもためした', `
    ${bg(256, '#8fb07f')}${pan(0, WHITE, '#2f3438', '#e0b040', 0, ['#4f7a64', '#3c5f4e', 44])}${pan(107.5, WHITE, '#c9634e', '#5f97c4', 1, ['#4a5f7e', '#36475f', 60])}${pan(215, '#e9bb45', '#4a84b5', WHITE, 2, ['#8a5f4c', '#6b4638', 48])}
    <path d="M105 34h2.500v190h-2.500zM212.500 34h2.500v190h-2.500z" fill="${WHITE}"/>
    ${box(0, 0, 320, 36, '#36506b')}${B(160, 23, '1949ねん やく 1000かしょで ためす', WHITE, 14.5)}
    ${box(0, 186, 320, 70, '#cfc6b2')}${[[52.5, 'しろ・くろ', WHITE, '#2f3438'], [160, 'あか・しろ', '#c9634e', WHITE], [267.5, 'あお・きいろ', '#4a84b5', '#e9bb45']].map(([x, s, a, b]) => at(x, 206, 0, 1, `<rect x="-29" y="-10" width="58" height="20" rx="4" fill="${b}"/><path d="M-22 -10h8v20h-8zM-6 -10h8v20h-8zM10 -10h8v20h-8z" fill="${a}"/>`) + T(x, 240, s, 14, INK, 'middle', 700)).join('')}`);
  }

  {
    const card = (x, y, w, h, a, b) => `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="3" fill="${WHITE}"/>${box(x, y, w, h, b)}<path d="${[0, 1, 2, 3].map(i => `M${x} ${n1(y + i * h / 4)}h${w}v${n1(h / 8)}h${-w}z`).join('')}" fill="${a}"/>`;
    add('cw-black-yellow', '320 256', 'ぎかいで「くろときいろのほうがみやすい」というぎいんもいたが、けんきゅうのけっかしろくろがえらばれた', `
    ${bg(256, '#e6d7b8')}${box(0, 0, 160, 224, '#8a6449')}<path d="M8 0V140M40 0V140M72 0V140M104 0V140M136 0V140" stroke="#775239" stroke-width="3"/>${box(0, 124, 160, 34, '#a84c39')}${box(0, 124, 160, 6, '#c9634e')}${box(0, 158, 160, 66, '#7a5a45')}${box(0, 186, 160, 14, '#a84c39')}${box(0, 200, 160, 24, '#8f3b30')}
    ${shadow(44, 188, 18, 3)}${man(42, 188, 1.75, { top: '#4a5260', bottom: '#4a5260', coat: '#4a5260', hair: '#8d8a84', armN: [[0, -13], [8, -13], [15, -18]] })}${box(0, 192, 160, 32, '#a84c39')}${box(0, 192, 160, 5, '#c9634e')}
    <circle cx="80" cy="100" r="4" fill="${WHITE}"/><circle cx="86" cy="90" r="5" fill="${WHITE}"/><rect x="58" y="12" width="97" height="70" rx="14" fill="${WHITE}"/>${card(74, 34, 66, 40, '#33383d', '#e9bb45')}${T(106.5, 28, 'くろと きいろ？', 11.5)}
    ${box(160, 0, 160, 150, '#cfe5ec')}${cloud(200, 20, 0.6)}<path d="M160 104Q200 84 250 98T320 88V130H160Z" fill="#94bb83"/>${tree(306, 118, 1)}${box(160, 122, 160, 102, '#7b868c')}<path d="M196 146H296L312 214H180Z" fill="#33383d"/><path d="${[0, 1, 2, 3].map(i => { const y = 150 + i * 16, k = v => (v - 146) * 0.235; return `M${n1(196 - k(y))} ${y}H${n1(296 + k(y))}L${n1(296 + k(y + 8))} ${y + 8}H${n1(196 - k(y + 8))}Z`; }).join('')}" fill="${WHITE}"/>
    ${shadow(194, 142, 14, 3)}${man(192, 142, 1.35, { top: '#fbf6e8', bottom: '#6b7276', coat: '#f4ecd8', armN: [[0, -13], [8, -9], [13, -11]] })}<path d="M204 98h16v20h-16z" fill="#a97b55"/><path d="M206.500 101h11v15h-11z" fill="${WHITE}"/>
    ${ok(292, 136, 15)}${tg(244, 66, 'しろと くろ', 252, 150, 13)}${box(158.5, 0, 3, 224, WHITE)}
    ${band(256, 222, 'どうろけんきゅうじょの じっけんで きまった', '#36506b', 13.5)}`);
  }

  {
    const Z = '<clipPath id="cw-zebra-name-c"><path d="M-27 -36Q-28 -48 -16 -48Q0 -45 12 -48L22 -66Q24 -72 30 -71L45 -61Q48 -56 43 -54L33 -55Q28 -44 24 -36Q20 -25 10 -26H-12Q-25 -25 -27 -36ZM-26 -34L-28 -16L-29 0H-23L-21 -15L-14 -28ZM12 -30L18 -15L17 0H23L24 -15L23 -34Z"/></clipPath><path clip-path="url(#cw-zebra-name-c)" d="M-10 -50Q-6 -38 -9 -24M-2 -48Q1 -38 -1 -24M6 -48Q9 -38 7 -24M13 -50Q18 -40 15 -26M-17 -50Q-14 -40 -20 -30M-30 -40Q-22 -38 -18 -30M-32 -30L-18 -24M-32 -20H-18M-32 -12H-18M-32 -5H-18M10 -20H28M10 -12H28M10 -5H28M15 -56L29 -47M18 -62L33 -53M22 -68L34 -58M31 -74L37 -60M20 -38L28 -32" stroke="#33383d" stroke-width="3.300" fill="none"/><path d="M41 -64L45.500 -61Q48 -56 43 -54L40 -54.500Q38 -60 41 -64Z" fill="#4a4a4a"/>';
    add('cw-zebra-name', '320 250', 'しろとくろのしまがしまうまににているので「ゼブラ」とよばれる', `
    ${bg(250, '#cfe5ec')}${sun(30, 34, 13)}${box(0, 108, 160, 112, '#d9bf7c')}<path d="M0 108Q40 96 90 104T160 100V116H0Z" fill="#c2a866"/><path d="M126 104V74" stroke="#8a6449" stroke-width="4"/><path d="M96 74Q104 60 126 62T156 74Q126 82 96 74Z" fill="#7a9a5c"/><path d="M8 206l3 -10l3 10M140 200l3 -10l3 10M24 152l3 -8l3 8" stroke="#a88f4e" stroke-width="2.500" fill="none"/>
    ${shadow(70, 192, 48, 5)}${quad(68, 192, 1.45, ['#fffdf8', '#c9c9c4', '#33383d'], { over: Z, legs: HOOF })}
    ${box(160, 0, 160, 112, '#dcebee')}${terr(108, 62, '#c08a6c', '#ae7a60', 160, 3, 58)}${box(160, 106, 160, 12, '#cfc6b2')}${box(160, 116, 160, 4, '#a79f8c')}${box(160, 120, 160, 100, ROAD)}<path d="${barP(245, 45, 120, 120, 100, 0.24)}" fill="#2f3438"/>
    <path d="${[0, 1, 2, 3, 4].map(i => barP(245, 45, 120, 124 + i * 19.5, 10, 0.24)).join('')}" fill="${WHITE}"/>${beacon(302, 124, 60, 6)}
    <path d="M157 0h6v220h-6z" fill="${WHITE}"/><circle cx="160" cy="150" r="17" fill="${WHITE}"/><path d="M151 146H169M151 154H169" stroke="#d9753f" stroke-width="4" stroke-linecap="round"/>
    ${tg(96, 22, 'しまうま', null, null, 14)}${tg(240, 22, 'おうだんほどう', null, null, 13.5)}
    ${band(250, 218, 'しまうま（ゼブラ）に にて いる', '#33383d', 16)}`);
  }

  add('cw-pelican', '320 250', 'ペリカンは、えいごの「ほこうしゃようのしんごうつきおうだんほどう」のかしらもじから', `
    ${bg(250, '#cfe5ec')}${cloud(40, 24, 0.6)}${box(0, 112, 160, 108, '#7fb0c6')}<path d="M0 112Q50 96 100 106T160 104V118H0Z" fill="#94bb83"/><path d="M12 140q10 -5 20 0t20 0M104 200q10 -5 20 0t20 0M14 206q8 -4 16 0t16 0" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="66" cy="194" rx="54" ry="7" fill="#5f93ab"/><path d="M18 158Q10 150 6 154Q12 194 58 194Q98 194 98 168Q98 152 86 142Q80 130 90 120L78 110Q60 126 66 146Q40 140 18 158Z" fill="${WHITE}"/><path d="M18 158Q10 150 6 154Q12 194 58 194Q84 194 93 181Q50 190 18 158Z" fill="#dcdcd2"/><path d="M28 160Q50 150 72 164Q58 184 34 176Z" fill="#e9e6da"/><path d="M34 172Q50 178 64 170" stroke="#c9c5b5" stroke-width="2.500" fill="none"/><circle cx="86" cy="112" r="13" fill="${WHITE}"/><path d="M94 114Q98 140 120 138Q144 132 152 124L96 108Z" fill="#e9a94c"/><path d="M95 105L153 121Q155 126 150 125L94 114Z" fill="#f2cf6b"/><circle cx="89" cy="109" r="2" fill="${INK}"/><path d="M78 101Q72 96 70 100Q74 104 77 106Z" fill="${WHITE}"/>
    ${box(160, 0, 160, 112, '#dcebee')}${terr(104, 60, '#c08a6c', '#ae7a60', 160, 3, 58)}${box(160, 102, 160, 12, '#cfc6b2')}${box(160, 112, 160, 4, '#a79f8c')}${box(160, 116, 160, 74, ROAD)}${box(160, 188, 160, 4, '#a79f8c')}${box(160, 192, 160, 30, '#cfc6b2')}<path d="M212 120L198 186M262 120L276 186" stroke="#e3e6e4" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="0 9"/>
    ${box(291, 88, 6, 122, '#4d5a62')}<rect x="276" y="34" width="36" height="78" rx="7" fill="#2b2f33"/><circle cx="294" cy="49" r="9.500" fill="#d0533f"/><circle cx="291" cy="46" r="3" fill="#f0a898"/><circle cx="294" cy="73" r="9.500" fill="#6b5528"/><circle cx="294" cy="97" r="9.500" fill="#234a3c"/><rect x="286" y="152" width="16" height="22" rx="3" fill="#e9bb45"/><circle cx="294" cy="163" r="4.500" fill="${WHITE}"/>
    ${shadow(238, 168, 16, 3)}${man(236, 168, 1.45, { top: '#c9634e', bottom: '#5f6f9c', long: true, ...WALK, happy: true })}
    <path d="M158.500 0h3v220h-3z" fill="${WHITE}"/>${tg(80, 60, 'ペ・リ・カン', null, null, 18)}${tg(218, 22, 'しんごうつき', null, null, 13)}
    ${band(250, 218, 'ほこうしゃ・しんごう・つき の かしらもじ', '#3d5f4c', 13.5)}`);

  add('cw-jp-1920', '320 268', '1920ねん1がつ、とうきょうで、しでんのせんろをわたるための「でんしゃろせんおうだんせん」がにほんのはじまり', `
    ${bg(268, '#e6dcc4')}${[0, 1, 2, 3, 4].map(i => { const x = i * 66 - 6; return box(x, 48, 62, 52, i % 2 ? '#a98766' : '#b99874') + `<path d="M${x - 4} 50L${x + 6} 32H${x + 56}L${x + 66} 50Z" fill="${i % 2 ? '#5d686f' : '#6b7276'}"/>` + box(x + 6, 58, 50, 12, '#f3e6cb') + `<path d="M${x + 16} 58v12M${x + 26} 58v12M${x + 36} 58v12M${x + 46} 58v12" stroke="#8a6449" stroke-width="1.500"/>` + box(x + 6, 76, 50, 11, ['#36506b', '#8f3b30', '#4f7a64', '#6b4a33', '#36506b'][i]); }).join('')}<path d="M0 22Q160 34 320 22" stroke="#6b6458" stroke-width="1.500" fill="none"/>
    ${box(0, 98, 320, 14, '#cbb78f')}${box(0, 110, 320, 94, '#a8967a')}${box(0, 128, 320, 50, '#93836a')}<path d="${[...Array(17)].map((_, i) => `M${i * 20 + 2} 130h9v46h-9z`).join('')}" fill="#7b624b"/><path d="M0 138H320M0 168H320" stroke="#5d686f" stroke-width="5"/><path d="M0 137H320M0 167H320" stroke="#c9d1d2" stroke-width="2"/>
    <path d="M94 112H102L82 204H72ZM180 112H188L210 204H200Z" fill="${WHITE}"/>
    <path d="M268 48L254 25M268 48h12" stroke="#5d686f" stroke-width="2.500"/>${shadow(266, 166, 62, 5)}<path d="M212 48H330V56H208Z" fill="#d8cba8"/><path d="M212 56H330V104H212Z" fill="#f1e4c4"/>${[218, 238, 260, 282, 304].map(x => box(x, 62, 15, 26, '#b9d3da') + box(x, 74, 15, 1.5, '#8a6449')).join('')}${box(212, 96, 118, 44, '#7a4a35')}${box(212, 96, 118, 5, '#a8694a')}<path d="M212 118h118" stroke="#93593f" stroke-width="2"/>${box(210, 140, 120, 7, '#4a4038')}<circle cx="217" cy="110" r="5" fill="#fbeeb4"/><circle cx="238" cy="154" r="11" fill="#3a4043"/><circle cx="238" cy="154" r="5" fill="#8b979c"/><circle cx="290" cy="154" r="11" fill="#3a4043"/><circle cx="290" cy="154" r="5" fill="#8b979c"/><path d="M204 148h10v5h-10z" fill="#4a4038"/>
    ${shadow(120, 156, 14, 3)}${man(118, 156, 1.35, { hat: 'bowl', top: '#5b6f82', bottom: '#5b6f82', extra: '<path d="M-6 -20L-7.500 -3H7.500L6 -20Z" fill="#5b6f82"/><path d="M-6 -20L-7.500 -3H-2L-1 -20Z" fill="#4a5c6e"/><path d="M-6 -21H6" stroke="#33383d" stroke-width="3"/>' })}${shadow(152, 192, 16, 3)}${man(150, 192, 1.5, { long: false, top: '#b3697a', hair: '#33302c', armN: [[0, -13], [6, -9], [4, -5]], extra: '<circle cx="-5" cy="-55" r="5" fill="#33302c"/><path d="M-6 -20L-7.500 -3H7.500L6 -20Z" fill="#b3697a"/><path d="M-6 -20L-7.500 -3H-2L-1 -20Z" fill="#96546a"/><path d="M-6.500 -27H6.500V-19H-6.500Z" fill="#e2c060"/><path d="M-10 -28h5v10h-5z" fill="#c9a13e"/>' })}
    ${tg(36, 124, 'せん', 90, 140, 13)}${yr(84, 17, '1920ねん とうきょう', 13.5)}
    ${box(0, 204, 320, 64, '#5f4a36')}${B(160, 229, '2ほんの せんの あいだを わたる', WHITE, 15.5)}${T(160, 253, '「でんしゃろせん おうだんせん」', 14, WHITE)}`);

  add('cw-jp-1949', '320 256', '1949ねんのほうりつのかいせいで「おうだんほどう」ということばがほうりつのぶんにでてくる', `
    ${bg(256, '#e9dcc0')}${box(0, 0, 320, 6, '#8a6449')}<path d="M24 14H150V112H24Z" fill="#8a6449"/><path d="M31 21H143V105H31Z" fill="#cfe5ec"/><path d="M31 74L60 58L92 72L120 60L143 70V105H31Z" fill="#a9c2a0"/>${box(31, 80, 112, 25, '#8d938e')}<path d="${[0, 1, 2].map(i => barP(66, 12, 82, 83 + i * 8, 4, 0.2)).join('')}" fill="${WHITE}"/>${old(112, 101, 0.62, '#4f7a64', '#33383d', -1)}${man(66, 96, 0.72, { top: '#5f97c4', bottom: '#5a4a3c', ...WALK })}<path d="M84.500 21h5v84h-5zM31 60h112v4h-112z" fill="#8a6449"/>
    ${box(0, 150, 320, 74, '#a9744a')}${box(0, 150, 320, 6, '#c9935f')}<path d="M0 180H320M0 204H320" stroke="#9a6740" stroke-width="2"/>
    <path d="M24 196L30 150Q34 136 48 136H56Q70 136 72 150L74 196Z" fill="#33383d"/><path d="M24 196H86V206H24Z" fill="#2b2f33"/><circle cx="50" cy="170" r="17" fill="#d8d3c2"/><circle cx="50" cy="170" r="7" fill="#33383d"/><path d="M38 170h.1M41 161h.1M50 157.500h.1M59 161h.1M62 170h.1M59 179h.1M50 182.500h.1M41 179h.1" stroke="#33383d" stroke-width="5" stroke-linecap="round"/><path d="M26 140Q48 122 74 140L72 148L62 146V140H38V146L28 148Z" fill="#33383d"/>
    <path d="M112 206L128 40H292L308 206Z" fill="${INK}" opacity=".18" transform="translate(4 5)"/><path d="M118 206V32H302V206Z" fill="#f6ecd2"/><path d="M118 206V32H128V206Z" fill="#e2d3ae"/>
    <path d="M286 78V194M268 58V194M160 58V194M142 58V150" stroke="#a89a7c" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 4"/><rect x="180" y="62" width="70" height="132" rx="6" fill="#f2cf6b"/><g class="lb">${[...'おうだん'].map((c, i) => T(232, 92 + i * 27, c, 21, INK, 'middle', 700)).join('')}${[...'ほどう'].map((c, i) => T(200, 105 + i * 27, c, 21, INK, 'middle', 700)).join('')}</g>
    ${yr(214, 32, '1949ねん', 15)}
    ${band(256, 222, 'ほうりつの ぶんに でて くる', '#5f4a36', 15)}`);

  {
    const sed = (x, y, s, c, d, k) => k === 2 ? carF(x, y, s, c, d) : `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -5h7v5h-7zM10 -5h7v5h-7z" fill="${INK}"/><path d="M-19 -5V-14Q-19 -20 -13 -21L-11 -30Q-10 -${k ? 33 : 35} 0 -${k ? 33 : 35}T11 -30L13 -21Q19 -20 19 -14V-5Q19 -3 17 -3H-17Q-19 -3 -19 -5Z" fill="${c}"/><path d="M-11 -21L-9 -29Q0 -${k ? 31 : 32.5} 9 -29L11 -21Z" fill="#cfe3ea"/>${k ? `<path d="M-17 -17H17V-10H-17Z" fill="${d}"/>${[-14, 14].map(a => `<circle cx="${a}" cy="-13.500" r="2.800" fill="#fbeeb4"/>`).join('')}` : `<path d="M-6 -16H6L4 -8H-4Z" fill="${d}"/>${[-13, 13].map(a => `<circle cx="${a}" cy="-14" r="3.800" fill="#e6e6de"/><circle cx="${a}" cy="-14" r="2.800" fill="#fbeeb4"/>`).join('')}`}<path d="M-20 -7H20V-4H-20Z" fill="#d8dcd8"/></g>`;
    const pan = (x, k, sc, cc) => { const P = PV(52.5, 60, 190), r = [...Array(k ? 7 : 0)].map((_, i) => P.s(-17 + i * 20.5, -8.5 + i * 20.5 + 1.5, 128, 176, WHITE)).join(''), ln = (a, b) => P.s(-22, 127, a, b, WHITE); return `<svg x="${x}" width="105" height="190" style="overflow:hidden">${box(0, 0, 105, 190, ['#dfe6da', '#d5e5ea', '#cfe0ec'][k])}${sc}${box(0, 72, 105, 118, ['#c9b88f', '#b9bfa4', PAV][k])}${P.s(-40, 145, 72, 190, CURB)}${P.s(-34, 139, 72, 190, ROAD)}${P.s(51, 54, 72, 116, WHITE)}${k < 2 ? ln(k ? 121 : 124, k ? 128 : 131) + ln(176, 184) : ''}${r}${shadow(68, 114, 18, 3)}${sed(69, 114, 0.85, ...cc, k)}</svg>`; };
    add('cw-jp-1960', '320 256', '1960ねんにどうろこうつうほうができ、12がつにおうだんほどうのかたちがぜんこくできまった', `
    ${bg(256, WHITE)}
    ${pan(0, 0, house(4, 74, 36, 22, '#c9a67c', '#5d686f', '#ad8a62') + house(74, 74, 34, 20, '#b99874', '#6b7276', '#9f7f5e') + '<path d="M62 74V26M54 34h16" stroke="#7a6048" stroke-width="3"/>', ['#8fb3a0', '#5f8573'])}
    ${pan(107.5, 1, box(6, 34, 38, 40, '#d8cdb4') + '<path d="M10 40h30v5h-30zM10 51h30v5h-30zM10 62h30v5h-30z" fill="#8fb0bd"/>' + house(70, 74, 36, 24, '#f0d9b5', '#8f6a52', '#d8bd8d'), ['#e9e2cf', '#b9b19c'])}
    ${pan(215, 2, box(2, 20, 28, 54, '#b3c4cf') + box(34, 34, 20, 40, '#c5d2da') + box(76, 14, 28, 60, '#a5b9c6') + '<path d="M6 26h20v5h-20zM6 38h20v5h-20zM6 50h20v5h-20zM80 22h20v5h-20zM80 34h20v5h-20zM80 46h20v5h-20z" fill="#e3eef2"/>', ['#c9634e', '#9f4536'])}
    ${box(0, 190, 105, 34, '#6b4a33')}${box(107.5, 190, 105, 34, '#4f6b5a')}${box(215, 190, 105, 34, '#36506b')}${B(52.5, 213, '1960', WHITE, 18)}${B(160, 213, '1965', WHITE, 18)}${B(267.5, 213, '1992', WHITE, 18)}
    ${band(256, 224, 'かたちの うつりかわり', '#36424a', 16)}`);
  }
})();
