// 場面の図：まちのなか その30（トンネルの つくりかた）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const band = (h, y, s, c = '#36424a', z = 15) => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z)}`;
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const at = (x, y, r, s, p) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${p}</g>`;
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const back = (x, y, s, o = {}) => { const { top = '#5f97c4', bottom = '#4a5a70', hair = '#5a4334', skin = '#f3cfae', arm = [[-8.6, -13.5], [8.6, -13.5]] } = o; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L${arm[0].join(' ')}M6 -21.500L${arm[1].join(' ')}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/>${arm.map(a => `<circle cx="${a[0]}" cy="${a[1] + (a[1] < -21 ? -1.3 : 1.3)}" r="1.900" fill="${skin}"/>`).join('')}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-8.900 -30C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -30C8.500 -25.500 5 -23.800 0 -23.800S-8.500 -25.500 -8.900 -30Z" fill="${hair}"/></g>`; };
  const brk = (d, c = '#f2c230', w = 3) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = (x, y, w, h, n, seed, c = '#8a969c', z = 2.4) => { const R = rng(seed); return `<path d="${[...Array(n)].map(() => `M${Math.round(x + 2 + R() * (w - 4))} ${n1(y + 2 + R() * (h - 4))}h.1`).join('')}" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`; };
  const hs = (cx, base, r, leg) => `M${cx - r} ${base}V${base - leg}A${r} ${r} 0 0 1 ${cx + r} ${base - leg}V${base}Z`;
  const rock = (l, c = '#93754f', o = 0.6) => `<g fill="${c}" opacity="${o}">${l.map(([x, y, r]) => `<path d="M${x - r} ${n1(y + r * 0.5)}L${n1(x - r * 0.4)} ${n1(y - r * 0.6)}L${n1(x + r * 0.6)} ${n1(y - r * 0.5)}L${x + r} ${n1(y + r * 0.6)}Z"/>`).join('')}</g>`;
  const under = (h, s = 0) => `${bg(h, '#b99a76')}<path d="M0 ${40 + s}Q90 ${18 + s} 170 ${40 + s}T320 ${24 + s}V${74 + s}Q240 ${88 + s} 170 ${78 + s}T0 ${92 + s}Z" fill="#c7ab88"/><path d="M0 ${150 + s}Q80 ${120 + s} 160 ${136 + s}T320 ${120 + s}V${160 + s}Q240 ${174 + s} 160 ${166 + s}T0 ${184 + s}Z" fill="#a88863"/><path d="M0 ${24 + s}Q80 ${4 + s} 160 ${12 + s}T320 ${10 + s}V-2H0Z" fill="#cfe5ea"/><path d="M0 ${24 + s}Q80 ${4 + s} 160 ${12 + s}T320 ${10 + s}" stroke="#6fa583" stroke-width="13" fill="none"/><path d="M0 ${20 + s}Q80 ${s} 160 ${8 + s}T320 ${6 + s}" stroke="#8fbf8a" stroke-width="5" fill="none"/>`;
  const deep = (cx, base, r, leg) => [['#57636b', 1], ['#657279', 0.85], ['#75828a', 0.64], ['#8a979e', 0.44]].map(([c, k]) => `<path d="${hs(cx, base, n1(r * k), n1(leg * k))}" fill="${c}"/>`).join('');
  const push = (cx, cy, R, a, l = 26, c = '#e0703e', w = 9) => { const t = a * Math.PI / 180; return arrow(n1(cx + R * Math.sin(t)), n1(cy - R * Math.cos(t)), a + 180, l, c, w); };
  const helm = (x, y, s, o) => person(x, y, s, o) + at(x, y, 0, s, '<path d="M-9.800 -33Q-10 -43 0 -43T9.800 -33Z" fill="#fff3d6"/><path d="M-11 -34.500H11V-32H-11Z" fill="#dcc79c"/>');
  const RED = '#e0703e';
  const bolts = (cx, cy, r0, r1, as) => as.map(a => at(cx, cy, a, 1, `<path d="M0 ${-r0}V${-r1}" stroke="#66757c" stroke-width="5.500" stroke-linecap="round"/><path d="M-1 ${-r0}V${-r1}" stroke="#dfe6e8" stroke-width="2" stroke-linecap="round"/><path d="M-6 ${-r0 - 1}H6" stroke="#66757c" stroke-width="4" stroke-linecap="round"/>`)).join('');
  const metro = (x, y, s) => at(x, y, 0, s, `<path d="M-24 -56Q-24 -64 -16 -64H16Q24 -64 24 -56V-6H-24Z" fill="#e6eaea"/><path d="M12 -64H16Q24 -64 24 -56V-6H14Z" fill="#c9d1d2"/><path d="M-24 -28H24V-20H-24Z" fill="#e0703e"/><path d="M-19 -56H-5V-34H-19ZM5 -56H19V-34H5ZM-3 -56H3V-30H-3Z" fill="#8fb9c9"/><circle cx="-16" cy="-14" r="3" fill="#fbeeb4"/><circle cx="16" cy="-14" r="3" fill="#fbeeb4"/><path d="M-20 -6H20V-1H-20Z" fill="${INK}"/>`);
  // ---------- この ファイルの ぶひん ----------
  const Y = '#e5b844', YD = '#c4972c', STEEL = '#8fa3ad', NAVY = '#36506b';
  const boom = (p, w = 6) => `<path d="M${p.map(q => q.join(' ')).join('L')}" stroke="${YD}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // うしろから みた きかい
  const rig = (x, y, s) => at(x, y, 0, s, `<path d="M-24 -4h13v8h-13zM11 -4h13v8h-13z" fill="${INK}"/><path d="M-22 0V-24Q-22 -28 -18 -28H18Q22 -28 22 -24V0Z" fill="${Y}"/><path d="M-22 -8H22V0H-22Z" fill="${YD}"/>${box(-14, -24, 28, 11, '#cfe3ea')}<path d="M-19 -6h6v3h-6zM13 -6h6v3h-6z" fill="#d0533f"/>`);
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.42)}" fill="#b7bdbf"/>`;
  // よこから みた きかい（みぎむき）。原点は じめん
  const rigS = (x, y, s, g = '') => at(x, y, 0, s, `${g}<path d="M-40 -8V-24H-6V-38Q-6 -40 -4 -40H16L22 -24H34V-8Z" fill="${Y}"/><path d="M-40 -14H34V-7H-40Z" fill="${YD}"/><path d="M0 -35H13L17 -24H0Z" fill="#cfe3ea"/>${wheel(-26, -8, 8)}${wheel(20, -8, 8)}`);
  // 土や いわの くず
  const PILE = '<path d="M-36 0L-30 -12L-20 -16L-14 -28L0 -32L10 -44L24 -40L36 -46V0Z" fill="#8a6b48"/><path d="M-30 -12L-20 -16L-10 -8L-24 -2ZM-14 -28L0 -32L6 -20L-8 -16ZM10 -44L24 -40L26 -26L12 -28ZM8 -12L22 -16L28 -4L10 -2Z" fill="#b08d60"/><path d="M0 -32L6 -20L-2 -18ZM24 -40L26 -26L20 -28ZM22 -16L28 -4L20 -6Z" fill="#6f5438"/>';
  const truck = (x, y, s) => at(x, y, 0, s, `<path d="M-14 -40L-6 -52L6 -50L14 -58L28 -54L36 -48L46 -42L50 -36H-14Z" fill="#a5835a"/><path d="M-6 -52L6 -50L8 -40L-10 -40ZM14 -58L28 -54L26 -44L14 -44Z" fill="#c4a175"/><path d="M-20 -42H56L48 -14H-14Z" fill="#e09d62"/><path d="M-4 -38V-18M12 -38V-18M28 -38V-18" stroke="#c07f45" stroke-width="3"/><path d="M-50 -10V-28L-42 -44H-22V-10Z" fill="#e09d62"/><path d="M-45 -28L-39 -40H-27V-28Z" fill="#cfe3ea"/>${box(-52, -14, 104, 6, '#b06f38')}${wheel(-36, -9, 9)}${wheel(14, -9, 9)}${wheel(36, -9, 9)}`);
  const loader = (x, y, s) => at(x, y, 0, s, `<path d="M-38 -10V-28H-10V-46H12V-28H18V-10Z" fill="${Y}"/><path d="M-38 -16H18V-9H-38Z" fill="${YD}"/>${box(-6, -42, 14, 14, '#cfe3ea')}<path d="M8 -20L36 -14" stroke="${YD}" stroke-width="6" stroke-linecap="round"/><path d="M34 -28Q32 -4 56 -2L42 -14Z" fill="#6b7276"/>${wheel(-24, -10, 10)}${wheel(8, -10, 10)}`);
  const earth = (h, l = []) => `${bg(h, '#a88863')}<path d="M0 60Q90 24 170 44T320 34V92Q240 108 170 98T0 116Z" fill="#b99a76"/><path d="M0 170Q80 150 160 160T320 146V190Q240 200 160 196T0 206Z" fill="#997a56"/>${rock(l, '#7d6040', 0.7)}`;
  const spray = (l) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eef0ee"/>`).join('');
  // なかから みた トンネル。k は おくゆき（ちいさいほど とおい）
  const sec = (vx, vy, k, c = 1.75) => hs(n1(vx + c * k), n1(vy + 1.5 * k), n1(5 * k), n1(1.8 * k));
  const KS = [22.9, 13.3, 9.4, 7.3, 5.9, 5];
  const inside = (vx, vy, h, s = 1, c = 1.75, line = '#59656c') => {
    const K = KS.map(k => n1(k * s)), X = (x, k) => n1(vx + x * k), G = k => n1(vy + 1.5 * k), e = 2 * s, N = 90 * s;
    return `<path d="M0 0H320V${h}H0Z" fill="#a9b3b7"/>${K.map((k, i) => `<path d="${sec(vx, vy, k, c)}" fill="${['#9ba6ab', '#a3adb2', '#8f9ba1', '#98a3a8', '#848f95', '#7a868c'][i]}" stroke="${line}" stroke-width="${n1(3.6 - i * 0.45)}"/>`).join('')}<path d="${sec(vx, vy, e, c)}" fill="#dcebee"/>
    <path d="M${X(c - 5, N)} ${G(N)}L${X(c - 5, e)} ${G(e)}H${X(c + 5, e)}L${X(c + 5, N)} ${G(N)}Z" fill="#59646b"/><path d="M${X(c - 3.4, N)} ${G(N)}L${X(c - 3.4, e)} ${G(e)}M${X(c + 3.4, N)} ${G(N)}L${X(c + 3.4, e)} ${G(e)}" stroke="${WHITE}" stroke-width="2"/><path d="${[[24, 17], [13, 10.5], [8.5, 7.2], [6, 5.2]].map(([a, b]) => `M${X(c - 0.09, a * s)} ${G(a * s)}L${X(c - 0.09, b * s)} ${G(b * s)}H${X(c + 0.09, b * s)}L${X(c + 0.09, a * s)} ${G(a * s)}Z`).join('')}" fill="${WHITE}"/>`;
  };
  // よこから みた まちの した
  const soil = (h, y = 0) => `${bg(h, '#c9a878')}<path d="M0 ${y + 50}Q90 ${y + 34} 180 ${y + 48}T320 ${y + 40}V${y + 78}Q230 ${y + 90} 150 ${y + 78}T0 ${y + 90}Z" fill="#d6b98c"/>${dots(4, y + 10, 312, h - y - 20, 60, 11, '#b08f60', 3.5)}`;
  const streets = y => box(0, 0, 320, y, '#d3e6ea') + [[10, 30, 22], [36, 20, 26], [70, 32, 20], [226, 24, 24], [254, 32, 20], [280, 18, 28]].map(([x, t, w], i) => { const d = Math.round(y * t / 52); return box(x, d, w, y - d, ['#b7c4cc', '#9fb0ba', '#c3cfd4'][i % 3]) + `<path d="M${x + 5} ${d + 7}h${w - 10}${y - d > 20 ? `M${x + 5} ${d + 14}h${w - 10}` : ''}" stroke="#e6f0f2" stroke-width="3" stroke-dasharray="4 3"/>`; }).join('') + box(0, y - 2, 320, 7, '#8d979b');
  const ring = (cx, cy, R, r, n, c = ['#dfe3e2', '#cbd2d3'], skip = -1, off = 0) => [...Array(n)].map((_, i) => { if (i === skip) return ''; const p = (a, q) => { const t = (a + off) * 2 * Math.PI / n; return `${n1(cx + q * Math.sin(t))} ${n1(cy - q * Math.cos(t))}`; }; return `<path d="M${p(i + 0.03, r)}L${p(i + 0.03, R)}A${R} ${R} 0 0 1 ${p(i + 0.97, R)}L${p(i + 0.97, r)}A${r} ${r} 0 0 0 ${p(i + 0.03, r)}Z" fill="${c[i % 2]}"/>`; }).join('');

  // ---------- かたちを かぞえる ----------
  add('tn-look-count', '320 256', 'てんじょうがしかくいトンネルはあるかな。よそうしてから、いりぐちのかたちをかぞえる', `
    ${bg(256, '#cfe5ea')}${cloud(160, 24, 0.8)}<path d="M-20 120V92Q10 30 58 30Q100 32 112 96V120Z" fill="#7dac73"/><path d="M102 120Q108 34 160 32Q204 36 216 120Z" fill="#8fbf8a"/>${tree(16, 62, 0.6)}${tree(196, 62, 0.6)}
    ${box(222, 50, 98, 70, '#a9b3b7')}${box(218, 44, 102, 9, '#d9d5c9')}<path d="M222 88H320M222 70H320" stroke="#98a4a9" stroke-width="1.500"/>
    ${[60, 160].map(x => `<path d="${hs(x, 120, 33, 26)}" fill="#dfe3e2"/>${deep(x, 120, 27, 26)}`).join('')}${box(238, 58, 66, 62, '#dfe3e2')}${box(245, 65, 52, 55, '#57636b')}${box(251, 74, 40, 46, '#75828a')}${box(258, 84, 26, 36, '#8a979e')}
    ${box(0, 118, 320, 30, '#6f7b82')}<path d="M0 133H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="14 10"/>
    ${box(0, 146, 320, 70, '#b8c7a0')}${box(0, 144, 320, 5, '#d9d5c9')}
    <path d="M92 156H300V210H92Z" fill="#c9634e"/><path d="M96 153H296V206H96Z" fill="#fff6df"/><path d="M196 153h3v53h-3z" fill="#e2d3ae"/>
    <path d="${hs(120, 196, 12, 14)}" fill="#57636b"/><path d="M214 172H238V196H214Z" fill="#57636b"/><path d="M146 174V196M155 174V196" stroke="#d0533f" stroke-width="4" stroke-linecap="round"/>${B(262, 193, '？', '#d0533f', 25)}
    ${person(48, 213, 1.35, { top: '#5f97c4', arm: '<path d="M-6 -21.500L-9 -13M6 -21.500L17 -22" stroke="#5f97c4" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9" cy="-12" r="1.800" fill="#f3cfae"/><circle cx="18" cy="-22" r="2" fill="#f3cfae"/><path d="M15 -16L25 -30" stroke="#eebb3c" stroke-width="2.600" stroke-linecap="round"/>' })}
    ${tg(60, 104, 'まる', null, null, 13)}${tg(160, 104, 'まる', null, null, 13)}${tg(271, 104, 'しかく？', null, null, 13)}
    ${band(256, 216, 'のる たびに かぞえて みる', NAVY, 17)}`);

  // ---------- 1. はっぱ ----------
  {
    const cx = 86, b = 142, r = 62, leg = 60, hole = []; for (let y = b - 9; y > 16; y -= 12.3) { const w = y > b - leg ? r - 8 : Math.sqrt(Math.max(0, (r - 8) ** 2 - (b - leg - y) ** 2)), n = Math.floor(w / 6.05); for (let i = -n; i <= n; i += 2) hole.push(`M${n1(cx + i * 6.05)} ${n1(y)}h.1`); }
    add('tn-step-blast', '320 262', 'いわにほそいあなをたくさんあけ、かやくをつめてはっぱする。1かいに70から83この、あなのれい', `
    ${earth(262, [[298, 20, 7]])}<path d="${hs(cx, b, 70, leg)}" fill="#c9cfcf"/><path d="${hs(cx, b, r, leg)}" fill="#8a6b48"/><path d="M24 100L60 84L92 96L130 78L148 92V142H24ZM34 48L70 60L100 44L122 32Q90 8 54 30Z" fill="#987854"/><path d="${hole.join('')}" stroke="#2f2922" stroke-width="4.600" stroke-linecap="round"/>
    <circle cx="240" cy="88" r="46" fill="${WHITE}"/><clipPath id="tn-step-blast-c"><circle cx="240" cy="88" r="42"/></clipPath><g clip-path="url(#tn-step-blast-c)">${box(194, 40, 100, 100, '#a07e55')}<path d="M194 60L230 50L290 66V40H194ZM210 130L250 118L290 126V140H200Z" fill="#8a6b48"/>${box(196, 78, 76, 20, '#2f2922')}${[212, 233, 254].map(x => `<rect x="${x - 4}" y="81" width="19" height="14" rx="3" fill="#d0533f"/><rect x="${x - 4}" y="82" width="19" height="4" rx="2" fill="#ea8a76"/>`).join('')}<path d="M208 88Q198 92 192 84" stroke="#f2c230" stroke-width="2.500" fill="none"/></g>
    ${tg(234, 22, '1かいに 70〜83この れい', 140, 72, 12)}${tg(240, 128, 'かやくを つめる', 246, 90, 12.5)}
    ${box(0, 146, 320, 76, '#8f7252')}${box(0, 146, 320, 4, WHITE)}${box(0, 150, 58, 58, '#cfe5ea')}<path d="M58 150Q46 164 50 208H58Z" fill="#7dac73"/>${box(56, 160, 206, 48, '#4a555b')}${box(56, 156, 196, 5, '#c9cfcf')}${box(50, 152, 9, 56, '#d9d5c9')}${box(0, 206, 320, 6, '#6b5442')}
    <clipPath id="tn-step-blast-d"><rect x="150" y="152" width="170" height="54"/></clipPath><g clip-path="url(#tn-step-blast-d)">${[[44, 24, '#f2c230'], [31, 17, '#e0703e'], [17, 9, '#fbeeb4']].map(([a, b, c]) => `<path d="M${[...Array(22)].map((_, i) => { const t = i * Math.PI / 11 + 0.1, q = i % 2 ? b : a * (i % 4 ? 0.85 : 1); return `${n1(254 + q * Math.cos(t))} ${n1(182 + q * Math.sin(t))}`; }).join('L')}Z" fill="${c}"/>`).join('')}</g><path d="M196 178l7 -4l3 6zM184 194l7 -5l5 6zM200 200l6 -4l4 5zM188 170l5 -3l3 5z" fill="#b08d60"/>
    ${helm(18, 208, 0.92, { top: '#e09d62', arm: '<path d="M-6 -21.500L-11 -26L-8.500 -31M6 -21.500L11 -26L8.500 -31" stroke="#e09d62" stroke-width="3.400" fill="none" stroke-linecap="round"/><circle cx="-8.500" cy="-31" r="2.400" fill="#f3cfae"/><circle cx="8.500" cy="-31" r="2.400" fill="#f3cfae"/>' })}
    ${B(142, 191, 'ドーン！', '#fbeeb4', 19)}
    ${band(262, 222, 'あなを あけて ばくはつで くだく', '#6b4a33', 16.5)}`);
  }

  // ---------- 2. ずり ----------
  add('tn-step-muck', '320 230', 'くだけたいわ「ずり」をじゅうきでそとへはこびだす', `
    ${bg(230, '#cfe5ea')}<path d="M30 190Q34 70 84 26Q120 4 180 6L320 0V230H30Z" fill="#7dac73"/><path d="M38 190Q44 78 92 38Q126 18 180 18L320 12V230H38Z" fill="#b99a76"/><path d="M62 74Q180 40 320 60V84Q200 68 52 96Z" fill="#c7ab88"/>${rock([[120, 50, 8], [200, 38, 7], [280, 34, 8], [306, 120, 7]])}
    <path d="M50 84H262L276 98L300 104L306 130L298 156L308 184H50Z" fill="#4a555b"/><path d="M50 78H262V87H50Z" fill="#c9cfcf"/><path d="M50 78H262V80.500H50Z" fill="#e6eae9"/><path d="M42 70H58V186H42Z" fill="#d9d5c9"/><path d="M54 70H58V186H54Z" fill="#b3afa3"/>${[88, 138, 188, 238].map(x => box(x, 90, 18, 4, '#fbeeb4')).join('')}
    ${box(0, 183, 320, 12, '#7d6345')}<path d="M306 184L298 156L290 150L282 130L270 134L262 152L250 156L242 184Z" fill="none"/>${at(276, 185, 0, 0.95, PILE)}${loader(210, 185, 0.88)}${truck(110, 185, 0.96)}
    ${going(42, 150, 8, 150, RED, 8)}
    ${tg(284, 116, 'ずり', 284, 148, 14)}
    ${band(230, 191, 'ずりを そとへ はこぶ', '#6b4a33', 17)}`);

  // ---------- 3. ふきつけ ----------
  add('tn-step-shotcrete', '320 250', 'ほったばかりのいわに、すぐコンクリートをふきつける。あつさはかたいいわで5センチ、よわいいわで20センチ', `
    ${earth(250, [[14, 40, 7], [196, 30, 7], [14, 190, 6]])}<path d="M22 212V110L30 78L50 48L80 34L112 30L146 38L172 62L186 92L190 212Z" fill="#7d6040"/>
    <path d="M26 212V112Q28 36 106 34L112 46Q38 48 38 112V212Z" fill="#c9cfcf"/><path d="M38 212V112Q40 48 112 46L142 50L164 70L176 98L179 212Z" fill="#4a555b"/><path d="${hs(108, 212, 54, 84)}" fill="#5f6b72"/><path d="${hs(108, 212, 36, 70)}" fill="#75828a"/>${box(24, 206, 166, 8, '#6b5442')}
    ${boom([[92, 180], [84, 128], [112, 92]], 7)}<path d="M112 92L121 78" stroke="#4a4f52" stroke-width="7" stroke-linecap="round"/><path d="M122 77L116 40Q138 36 158 58Z" fill="#e4e8e6" opacity=".8"/>${spray([[122, 43, 5], [132, 45, 5], [143, 50, 5], [151, 57, 5], [136, 56, 3], [128, 58, 3]])}${rig(96, 206, 1.05)}${helm(152, 209, 0.95, { top: '#e09d62' })}
    ${box(206, 0, 114, 212, '#e2d5b8')}${box(206, 0, 3, 212, WHITE)}
    ${[[32, 6, '#8d7a66', 'かたい いわ', '5センチ', 0], [142, 24, '#c29a68', 'よわい いわ', '20センチ', 1]].map(([y, t, c, a, b, k]) => `${T(263, y - 12, a, 13, INK, 'middle', 700)}${box(218, y, 90, 36, c)}${rock([[238, y + 16, 7], [266, y + 12, 7], [292, y + 20, 7]], k ? '#a57f50' : '#6f5f4e', 1)}${box(218, y + 36, 90, t, '#dfe3e2')}${box(218, y + 36 + t * 0.7, 90, n1(t * 0.3), '#aab4b7')}${brk(`M216 ${y + 36}h-5M216 ${y + 36 + t}h-5M213 ${y + 36}v${t}`, INK, 1.6)}${B(263, y + (k ? 53 : 60), b, INK, 14)}`).join('')}
    ${band(250, 212, 'すぐ シューッと ふきつける', NAVY, 17)}`);

  // ---------- 4. はがねの アーチ ----------
  {
    const f = [1, 0.78, 0.61], P = k => [128, n1(208 - (1 - k) * 36), n1(90 * k), n1(78 * k)];
    const rib = k => { const [cx, b, r, l] = P(k), w = 12 * k, a = (d, c, v) => `<path d="M${n1(cx - r + d)} ${b}V${n1(b - l)}A${n1(r - d)} ${n1(r - d)} 0 0 1 ${n1(cx + r - d)} ${n1(b - l)}V${b}" stroke="${c}" stroke-width="${n1(v)}" fill="none"/>`; return a(w / 2, '#4f6f86', w) + a(w * 0.18, '#a3c0d0', w * 0.3) + a(w * 0.85, '#7f9fb3', w * 0.3); };
    add('tn-step-steel', '320 256', 'いわがよわいところでは、Hのかたちのはがねをアーチにまげてたて、もういちどふきつける', `
    ${earth(256, [[16, 60, 8], [18, 180, 7], [296, 24, 8], [232, 40, 6], [298, 196, 7]])}<path d="${hs(128, 208, 98, 78)}" fill="#c9cfcf"/>${f.map((k, i) => { const [cx, b, r, l] = P(k); return `<path d="${hs(cx, b, r, l)}" fill="${['#b3bcbe', '#a3adb0', '#939ea2'][i]}"/>`; }).join('')}<path d="${hs(128, 188, 44, 38)}" fill="#7d6040"/><path d="M100 150l14 -8l16 6l-10 12zM132 128l16 -8l12 12l-16 8zM140 166l16 -6l8 12l-18 6z" fill="#987854"/>
    <path d="M38 208L82 187H174L218 208Z" fill="#6b5442"/>${rib(f[2])}${rib(f[1])}${rib(1)}
    ${shadow(104, 206, 14, 3)}${helm(104, 206, 1.15, { top: '#e09d62' })}${shadow(152, 206, 14, 3)}${helm(152, 206, 1.15, { top: '#5f97c4' })}
    <path d="M238 86H306V98H279V140H306V152H238V140H265V98H238Z" fill="#7f9fb3"/><path d="M238 86H306V90H238ZM265 98H269V140H265ZM238 140H265V143H238ZM279 140H306V143H279Z" fill="#c3d6e0"/><path d="M306 86l8 -7v12l-8 7zM306 140l8 -7v12l-8 7zM279 98l8 -7H314V91L306 98ZM238 86l8 -7H314L306 86Z" fill="#4f6f86"/>
    ${tg(272, 62, 'Hの かたち', null, null, 13)}${tg(272, 176, 'はがね', 272, 146, 13)}${tg(92, 20, 'もういちど ふきつける', 128, 60, 12.5)}
    ${band(256, 212, 'よわい いわには はがねの アーチ', NAVY, 16.5)}`);
  }

  // ---------- 5. ロックボルト ----------
  {
    // 1メートル＝19。ぼう 3.5メートル、かんかく やく 1.3メートル
    const cx = 160, cy = 200;
    add('tn-step-bolt', '320 254', 'ながさ3から4メートルのてつのぼうを、1.0から1.5メートルおきにいわへうちこむ', `
    ${earth(254, [[24, 40, 9], [292, 30, 8], [20, 128, 7], [250, 60, 6], [300, 132, 7], [96, 24, 6]])}
    <path d="M59 214V200A101 101 0 0 1 261 200V214Z" fill="#c9cfcf"/><path d="M65 214V200A95 95 0 0 1 255 200V214Z" fill="#4a555b"/><path d="M85 214V200A75 75 0 0 1 235 200V214Z" fill="#5f6b72"/><path d="M110 214V200A50 50 0 0 1 210 200V214Z" fill="#75828a"/>
    ${bolts(cx, cy, 96, 162, [-90, -75, -60, -45, -30, -15, 0, 15, 45, 60, 75, 90])}
    ${boom([[150, 184], [146, 150], [189, 150]], 7)}${at(cx, cy, 30, 1, '<path d="M0 -42V-88" stroke="#6b7276" stroke-width="8"/><path d="M0 -80V-128" stroke="#66757c" stroke-width="5.500"/><path d="M-1 -80V-128" stroke="#dfe6e8" stroke-width="2"/>')}${arrow(241, 60, 30, 22, RED, 8)}
    ${rig(150, 208, 1.05)}${helm(210, 211, 1, { top: '#e09d62' })}
    ${at(cx, cy, 7.5, 1, brk('M-22 -167V-172H22V-167', WHITE, 2.4))}${at(cx, cy, -37.5, 1, brk('M-5 -98H5M-5 -162H5M0 -98V-162', '#f2c230', 3))}
    ${tg(240, 13, '1〜1.5メートル おきに', 182, 29.500, 12.5)}${tg(74, 13, 'ながさ 3〜4メートル', 69, 81, 12.5)}
    ${band(254, 213, 'てつの ぼうを いわへ うちこむ', NAVY, 17)}`);
  }

  // ---------- くりかえし ----------
  {
    const cell = (x, y, u, g) => `<g transform="translate(${x} ${y})">${box(0, 0, 160, 118, '#a88863')}<path d="M0 14Q60 4 160 12V22Q80 16 0 26Z" fill="#b99a76"/>${rock([[146, 34, 6], [150, 78, 6]], '#7d6040', 0.7)}<path d="M0 32H124L132 44L128 66L134 84L130 96H0Z" fill="#4a555b"/>${box(0, 28, u, 6, '#c9cfcf')}${box(0, 95, 160, 23, '#6b5442')}${g}</g>`;
    const go = (x, y, r) => `<circle cx="${x}" cy="${y}" r="15" fill="${WHITE}"/>${arrow(n1(x + 11 * Math.sin(r * Math.PI / 180)), n1(y - 11 * Math.cos(r * Math.PI / 180)), r, 18, RED, 9)}`;
    add('tn-cycle', '320 280', 'ほる、はこびだす、ふきつける、ボルトをうつ、をくりかえす。24じかんで4から5メートルすすむ', `
    ${bg(280, '#6b5442')}
    ${cell(0, 0, 92, `${rigS(50, 96, 0.72, boom([[30, -24], [54, -40]], 6) + '<path d="M44 -44L108 -44" stroke="#66757c" stroke-width="5" stroke-linecap="round"/>')}<path d="M126 58l8 -6M126 68l8 5" stroke="#f2c230" stroke-width="2.500" stroke-linecap="round"/>`)}
    ${cell(160, 0, 92, `${at(126, 96, 0, 0.55, PILE)}${truck(77, 96, 0.62)}${going(36, 50, 10, 50, '#f2c230', 6)}`)}
    ${cell(160, 118, 92, `${rigS(50, 96, 0.72, boom([[24, -24], [40, -52]], 6))}<path d="M80 58L88 50" stroke="#dfe3e2" stroke-width="5" stroke-linecap="round"/><path d="M89 50L94 34H120Z" fill="#e4e8e6" opacity=".85"/>${spray([[97, 35, 4], [105, 35, 4], [113, 36, 4], [120, 38, 4]])}`)}
    ${cell(0, 118, 124, `${rigS(50, 96, 0.72, boom([[24, -24], [70, -44]], 6))}${[22, 48, 74].map(x => at(x, 34, 0, 1, '<path d="M0 0V-26" stroke="#66757c" stroke-width="4.500"/><path d="M-.8 0V-26" stroke="#dfe6e8" stroke-width="1.600"/><path d="M-5 0H5" stroke="#66757c" stroke-width="3.500"/>')).join('')}<path d="M100 62V6" stroke="#66757c" stroke-width="4.500"/><path d="M99.200 62V6" stroke="#dfe6e8" stroke-width="1.600"/>${box(96, 52, 8, 16, '#6b7276')}`)}
    <path d="M158 0h4v236h-4zM0 116H320v4H0Z" fill="${WHITE}"/>
    ${[[14, 14, 1, 50, 'ほる'], [306, 14, 2, 250, 'はこびだす'], [306, 222, 3, 250, 'ふきつける'], [14, 222, 4, 60, 'ボルト']].map(([x, y, n, tx, s]) => num(x, y, n) + tg(tx, y, s, null, null, 13)).join('')}
    ${go(160, 30, 90)}${go(290, 118, 180)}${go(160, 210, 270)}${go(30, 118, 0)}
    <circle cx="160" cy="118" r="43" fill="${WHITE}"/><circle cx="160" cy="118" r="39" fill="#f6e3b4"/>${B(160, 106, '1メートル', INK, 13)}${B(160, 123, 'ごとに', INK, 13)}${B(160, 140, 'くりかえす', INK, 12.5)}
    ${band(280, 236, '24じかんで 4〜5メートル', NAVY, 18)}`);
  }

  // ---------- いわの かたさ ----------
  {
    // すすむ ながさ 1メートル＝42、あつさ 1センチ＝1.2
    const row = (y, c, cd, n, len, len0, s, t, ts, mn) => `${box(0, y, 320, 58, c)}${rock([[70, y + 10, 6], [150, y + 9, 7], [206, y + 50, 6], [120, y + 52, 6], [14, y + 50, 6]], cd, 1)}${box(80, y + 16, len, 28, '#4a555b')}${len0 < len ? `<path d="M${80 + len0} ${y + 16}V${y + 44}" stroke="#b7c1c5" stroke-width="2" stroke-dasharray="3 3"/>` : ''}${rigS(100, y + 44, 0.42)}${brk(`M81 ${y + 49}H${79 + len}M81 ${y + 46}V${y + 52}M${79 + len} ${y + 46}V${y + 52}`, '#f2c230', 2.4)}${T(80 + len + 4, y + 35, s, 11.6, WHITE, 'start', 700)}${box(241, y, 79, 58, '#ece0c4')}${box(252, y, 57, 14, c)}${box(252, y + 14, 57, t, '#aab4b7')}${mn ? `<path d="M252 ${y + 14 + mn}h57" stroke="#5d686e" stroke-width="1.500" stroke-dasharray="3 3"/>` : ''}${T(280.5, y + 53, ts, 11.6, INK, 'middle', 700)}${tg(40, y + 29, n, null, null, n.length > 4 ? 11.5 : 13)}`;
    add('tn-pattern-table', '320 250', 'かたいいわは1かいに2メートルすすみふきつけ5センチ。ふつうのいわは1.2から1.5メートルで10センチ。やわらかいいわは1メートルいかで15から20センチ', `
    ${bg(250, '#36424a')}${T(154, 20, 'いちどに すすむ ながさ', 12.5, WHITE, 'middle', 700)}${T(280.5, 20, 'ふきつけ', 12.5, WHITE, 'middle', 700)}
    ${row(30, '#7f7265', '#6b5f53', 'かたい', 84, 84, '2.0メートル', 6, '5センチ')}${row(90, '#9d7f5c', '#83684a', 'ふつう', 63, 50.4, '1.2〜1.5メートル', 12, '10センチ')}${row(150, '#b58a56', '#977044', 'やわらかい', 42, 42, '1.0メートル いか', 24, '15〜20センチ', 18)}
    ${band(250, 210, 'よわい いわほど みじかく あつく', NAVY, 16.5)}`);
  }

  // ---------- はかる ----------
  add('tn-measure', '320 250', 'ほりながら、かべがどれくらいうちがわへうごいたかをはかり、つぎのささえかたをきめる', `
    ${earth(250, [[24, 50, 9], [22, 180, 8], [296, 40, 8], [298, 184, 7], [262, 22, 6]])}<path d="${hs(160, 212, 90, 92)}" fill="#7d6040"/><path d="${hs(160, 212, 87, 92)}" fill="none" stroke="#f6e3b4" stroke-width="2.500" stroke-dasharray="6 5"/>
    <path d="M84 212Q88 160 86 118Q92 50 160 50T234 118Q232 160 236 212Z" fill="#c9cfcf"/><path d="M93 212Q97 160 95 118Q100 59 160 59T225 118Q223 160 227 212Z" fill="#4a555b"/><path d="${hs(160, 212, 50, 84)}" fill="#5f6b72"/><path d="${hs(160, 212, 32, 70)}" fill="#75828a"/>${box(92, 206, 136, 8, '#6b5442')}
    <path d="M160 156L160 66M160 156L100 128M160 156L220 128" stroke="#e2604a" stroke-width="2" stroke-dasharray="5 4"/>${[[160, 63], [99, 127], [221, 127]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2c230"/><circle cx="${x}" cy="${y}" r="2.800" fill="#d0533f"/>`).join('')}
    ${arrow(160, 46, 180, 26, RED, 9)}${arrow(82, 127, 90, 26, RED, 9)}${arrow(238, 127, 270, 26, RED, 9)}
    <path d="M160 170L148 208M160 170L172 208M160 170V204" stroke="${Y}" stroke-width="3.500" stroke-linecap="round"/><rect x="151" y="146" width="18" height="24" rx="4" fill="#4f7fa8"/><circle cx="160" cy="156" r="5" fill="#dcebee"/>${shadow(196, 208, 14, 3)}${helm(196, 209, 1.2, { top: '#e09d62' })}
    ${tg(276, 58, 'まえの かべ', 229, 67, 12.5)}${tg(46, 172, 'いまの かべ', 90, 164, 12.5)}
    ${band(250, 212, 'うちがわへ どれだけ うごいた？', '#6b4a33', 16.5)}`);

  // ---------- はやい きろく ----------
  add('tn-record', '320 236', 'きろくてきにはやかったれいでは、1かげつで232.5メートルほった', `
    ${bg(236, '#cfe5ea')}${cloud(276, 26, 0.8)}<path d="M20 172Q40 92 96 74Q150 34 206 52Q270 58 320 92V200H20Z" fill="#7dac73"/><path d="M30 172Q50 104 100 88Q152 50 204 66Q266 72 320 106V200H30Z" fill="#b99a76"/><path d="M60 122Q170 84 320 118V136Q180 112 48 142Z" fill="#c7ab88"/>${rock([[150, 82, 7], [214, 86, 7], [270, 104, 6], [302, 152, 6]])}${tree(120, 62, 0.6)}${tree(172, 48, 0.7)}${tree(236, 58, 0.6)}
    <path d="M36 128H280L288 140L284 156L290 170H36Z" fill="#4a555b"/>${box(36, 124, 244, 5, '#c9cfcf')}${box(30, 118, 12, 54, '#d9d5c9')}${box(0, 169, 320, 34, '#8f7252')}${rigS(252, 170, 0.62, boom([[30, -24], [46, -34]], 6))}
    ${going(50, 144, 218, 144, '#f2c230', 11)}${helm(16, 171, 0.9, { top: '#e09d62' })}
    <rect x="16" y="14" width="76" height="66" rx="5" fill="#d9cbb0"/><rect x="14" y="11" width="76" height="66" rx="5" fill="${WHITE}"/><path d="M14 30V16Q14 11 19 11H85Q90 11 90 16V30Z" fill="#c9634e"/>${B(52, 25.5, '1かげつ', WHITE, 13)}<path d="${[0, 1, 2, 3, 4].map(i => `M21 ${37 + i * 8.5}h${i < 4 ? 63 : 18}`).join('')}" stroke="#8fb0c4" stroke-width="5" stroke-dasharray="6 3.500"/>
    ${tg(160, 186, 'しん くわだい トンネル（こくどう 45ごう）', null, null, 12)}
    ${band(236, 200, '1かげつで 232.5メートル', NAVY, 18)}`);

  // ---------- ぼうすい シート ----------
  add('tn-waterproof', '320 254', 'ほりおわったくかんには、ぼうすいシートをぜんめんにはって、やまからしみでるみずがもれないようにする', `
    ${earth(254, [[22, 40, 8], [20, 180, 8], [298, 60, 8], [298, 186, 7], [70, 26, 6]])}<path d="${hs(160, 214, 98, 92)}" fill="#c9cfcf"/><path d="${hs(160, 214, 88, 92)}" fill="#4f8fbf"/><path d="${hs(160, 214, 82, 92)}" fill="#8fc0dc"/><path d="${hs(160, 206, 66, 78)}" fill="#7db2d2"/><path d="${hs(160, 198, 52, 64)}" fill="#6ca3c6"/><path d="${hs(160, 192, 40, 52)}" fill="#c9cfcf"/><path d="${hs(160, 190, 28, 44)}" fill="#75828a"/>
    <path d="M160 40V128M102 64L123 90M218 64L197 90M78 122H108M242 122H212" stroke="#d3e8f1" stroke-width="2"/><path d="M78 214L120 190H200L242 214Z" fill="#6b5442"/>
    ${[[160, 10, 0], [116, 18, -20], [206, 18, 20], [80, 48, -40], [242, 50, 40], [52, 92, 0], [270, 96, 0]].map(([x, y, r]) => at(x, y, -r * 0.6, 1.5, '<path d="M0 -5C3 -1 3.500 1 3.500 2.500A3.500 3.500 0 0 1 -3.500 2.500C-3.500 1 -3 -1 0 -5Z" fill="#3f86b8"/>')).join('')}
    <path d="M150 28Q66 34 67 122V200M170 28Q254 34 253 122V200" stroke="#3f86b8" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 7"/><path d="M60 196H74L67 208ZM246 196H260L253 208Z" fill="#3f86b8"/>
    ${shadow(134, 211, 16, 3)}${helm(134, 212, 1.25, { top: '#e09d62' })}${shadow(186, 211, 16, 3)}${helm(186, 212, 1.25, { top: '#5f9f7f' })}
    ${tg(160, 112, 'シート', 160, 76, 14)}${tg(40, 144, 'みず', 67, 128, 13)}
    ${band(254, 214, 'しみでる みずを とめる', '#2f6a94', 17)}`);

  // ---------- セントル ----------
  {
    const body = (cx, b, r, l, dx, dy, c) => `<path d="M${cx} ${b - l - r}L${cx + dx} ${b - l - r + dy}A${r} ${r} 0 0 1 ${cx + dx + r} ${b - l + dy}V${b + dy}L${cx + r} ${b}Z" fill="${c}"/>`;
    const cx = 92, b = 194, l = 62;
    add('tn-centle', '320 262', 'トンネルのかたちをしたてつのおおきなかたわく「セントル」で、あつさ30センチのコンクリートのうちばりをつくる。ながさは10.5メートルがひょうじゅん', `
    ${earth(262, [[20, 40, 8], [298, 30, 8], [302, 100, 6], [12, 150, 6]])}<path d="M0 194L320 176V262H0Z" fill="#6b5442"/><path d="${hs(cx, 200, 82, 68)}" fill="#7d6040"/>
    ${body(cx, 196, 76, l + 2, 150, -10, '#dfe3e2')}<path d="M170 134L318 124V186L168 196Z" fill="#c3cbcd"/>
    ${body(cx + 10, 193, 67, l, 146, -10, '#6f93ab')}<path d="M102 64L248 54Q262 55 273 60L126 71Z" fill="#a3c0d0"/><path d="M169 131L315 121V183L169 193Z" fill="#587b93"/><path d="${[1, 2, 3, 4, 5].map(i => `M${102 + i * 24.4} ${n1(64 - i * 1.7)}A67 67 0 0 1 ${169 + i * 24.4} ${n1(131 - i * 1.7)}V${n1(193 - i * 1.7)}`).join('')}" stroke="#48687e" stroke-width="2" fill="none"/><path d="M160 98L306 88M169 131L315 121M169 162L315 152" stroke="#48687e" stroke-width="2"/>
    <path d="${hs(cx, 196, 76, l + 2)}" fill="#dfe3e2"/><path d="${hs(cx, 196, 68, l + 2)}" fill="#4f6f86"/><path d="${hs(cx, 196, 62, l + 2)}" fill="#4a3f36"/><path d="${hs(cx, 196, 46, l - 8)}" fill="#5d5045"/>
    <path d="M56 194V104M128 194V104M36 132H148M44 104H140M56 132L74 104M128 132L110 104M92 104V72M56 104L48 88M128 104L136 88" stroke="${STEEL}" stroke-width="6" stroke-linecap="round"/><path d="M54 192V104M126 192V104M36 130H148M44 102H140" stroke="#c9d6db" stroke-width="2"/>${wheel(56, 196, 6)}${wheel(128, 196, 6)}
    ${shadow(92, 199, 14, 3)}${helm(92, 200, 1.2, { top: '#e09d62' })}
    ${brk('M170 210L316 200M170 204V216M316 194V206', '#f2c230', 3)}
    ${tg(258, 24, 'セントル', 236, 80, 13)}${tg(88, 20, 'コンクリート 30センチ', 58, 74, 11.8)}
    ${B(246, 224, 'ながさ 10.5メートル', WHITE, 13)}
    ${band(262, 230, 'トンネルの かたちの おおきな かた', NAVY, 16)}`);
  }

  add('tn-centle-move', '320 246', 'コンクリートをながしこみ、12から20じかんでかたまったらかたわくをはずしてつぎのばしょへ。2かに1かい', `
    ${earth(246, [[30, 30, 8], [120, 20, 7], [220, 28, 8], [296, 20, 7]])}${box(0, 52, 320, 120, '#4a555b')}${box(0, 46, 320, 7, '#8fc0dc')}
    ${[0, 78].map((x, i) => `${box(x, 53, 76, 119, i ? '#cbd2d3' : '#d5dadb')}${box(x, 53, 76, 16, '#e9edec')}<path d="M${x} 118H${x + 76}" stroke="#bcc5c7" stroke-width="2"/>`).join('')}<path d="M77 53V172M155 53V172" stroke="#7d8b92" stroke-width="2.500"/>
    ${box(156, 53, 78, 12, '#e9edec')}${box(156, 65, 78, 107, '#5b6970')}
    <path d="M240 72H314V152H240Z" fill="none" stroke="#f2c230" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${box(157, 68, 76, 12, '#6f93ab')}${box(157, 68, 76, 4, '#a3c0d0')}<path d="M166 80V160M195 80V160M224 80V160M160 112H230M160 152H230M166 112L195 82L224 112" stroke="${STEEL}" stroke-width="5" fill="none"/><path d="M164.500 80V160M193.500 80V160M222.500 80V160M160 110.500H230M160 150.500H230" stroke="#c9d6db" stroke-width="1.600"/>${wheel(170, 165, 7)}${wheel(220, 165, 7)}
    ${box(0, 172, 320, 6, '#8d979b')}${box(0, 178, 320, 30, '#6b5442')}${going(242, 134, 308, 134, RED, 10)}${helm(118, 172, 1.05, { top: '#e09d62' })}
    ${tg(38, 92, 'できた', null, null, 13)}${tg(117, 92, 'できた', null, null, 13)}${tg(195, 134, 'セントル', null, null, 12.5)}${tg(277, 102, 'つぎへ', null, null, 13)}${tg(195, 24, 'コンクリート', 195, 59, 12.5)}
    ${B(160, 196, '12〜20じかんで はずす', '#fbeeb4', 14.5)}
    ${band(246, 206, 'かたまったら つぎへ・2かに 1かい', NAVY, 16)}`);

  add('tn-joint-lines', '320 256', 'となりあうコンクリートのあいだにめじをつける。てんじょうにおなじかんかくでならぶよこのせんは、このつなぎめ', `
    ${inside(124, 142, 216)}${carF(124, 172, 0.62, '#c9634e', '#a84c39', true)}${carF(173, 165, 0.42, Y, YD)}
    ${tg(82, 20, 'よこの せん ＝ つなぎめ', 147, 74, 12.5)}${tg(258, 66, 'めじ', 214, 32, 13)}
    ${band(256, 216, 'コンクリートの つなぎめが ならぶ', NAVY, 16.5)}`);

  // ---------- むかしと ナトム ----------
  {
    const g = 200;
    add('tn-old-vs-natm-lining', '320 242', 'むかしのやいたこうほうは、アーチとよこのかべをべつべつにうった。ナトムはつなぎめがなく、うすい', `
    ${earth(242, [[14, 30, 6], [144, 40, 6], [178, 34, 6], [306, 40, 6]])}
    <path d="${hs(80, g, 66, 76)}" fill="#a9b0ae"/><path d="M14 124A66 66 0 0 1 146 124H124A44 44 0 0 0 36 124Z" fill="#dfe3e2"/><path d="${hs(80, g, 44, 76)}" fill="#4a555b"/><path d="${hs(80, g, 30, 72)}" fill="#657279"/><path d="${hs(80, g, 18, 64)}" fill="#8a979e"/><path d="M13 124H37M123 124H147" stroke="#d0533f" stroke-width="4"/>
    <path d="${hs(240, g, 66, 76)}" fill="#dfe3e2"/><path d="${hs(240, g, 58, 76)}" fill="#4a555b"/><path d="${hs(240, g, 40, 72)}" fill="#657279"/><path d="${hs(240, g, 24, 64)}" fill="#8a979e"/>${box(0, 194, 320, 8, '#59646b')}
    ${carF(80, 199, 0.82, '#5f97c4', '#38719c')}${carF(240, 199, 0.82, '#5f97c4', '#38719c')}
    <path d="M158 0h4v202h-4z" fill="${WHITE}"/>
    ${tg(80, 24, 'アーチ', 80, 68, 13)}${tg(80, 146, 'つなぎめ', 126, 124, 12.5)}<g class="lb"><path d="M80 146L34 124" stroke="${INK}" stroke-width="1.300"/><circle cx="34" cy="124" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>${tg(80, 146, 'つなぎめ', null, null, 12.5)}${tg(34, 184, 'かべ', 25, 156, 12.5)}${tg(240, 24, 'うすい', 240, 62, 13)}${tg(240, 146, 'つなぎめ なし', null, null, 12.5)}
    ${cap2(242, 202, 'むかし：べつべつ', 'ナトム：ひとつづき', '#7a5a3e', '#38617f', 14.5)}`);
  }

  // ---------- シールド ----------
  {
    const cx = 108, cy = 128, r = 70, sp = [0, 60, 120, 180, 240, 300];
    add('tn-shield-cutter', '320 264', 'シールドマシンのさきの、かたいきんぞくのはがついたえんばんをまわして、つちをけずる', `
    ${soil(264, 34)}${streets(34)}
    <path d="M${cx} ${cy - r}H256A34 70 0 0 1 256 ${cy + r}H${cx}Z" fill="#4f8fbf"/><path d="M${cx} ${cy - r}H256Q270 60 280 82H160Z" fill="#7fb0d2"/><path d="M160 176H281Q272 194 256 198H${cx}Z" fill="#38719c"/><path d="M204 58Q236 128 204 198" stroke="#38719c" stroke-width="3" fill="none"/>
    <path d="M250 58H320V198H250Q292 128 250 58Z" fill="#d5dadb"/><path d="M262 60Q300 128 262 196M286 58Q322 128 286 198" stroke="#98a4a9" stroke-width="2.500" fill="none"/><path d="M276 100H320M276 156H320" stroke="#98a4a9" stroke-width="2.500"/>
    <circle cx="${cx + 6}" cy="${cy}" r="${r + 1}" fill="#8a6420"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${YD}"/><circle cx="${cx}" cy="${cy}" r="62" fill="#6b5a36"/>${sp.map(a => at(cx, cy, a, 1, `${box(-9, -64, 18, 64, Y)}${box(3, -64, 6, 64, YD)}<path d="M-17 -56l7 -4v9zM-17 -42l7 -4v9zM-17 -28l7 -4v9zM17 -56l-7 -4v9zM17 -42l-7 -4v9z" fill="#dfe6e8"/>`)).join('')}<circle cx="${cx}" cy="${cy}" r="15" fill="${Y}"/><circle cx="${cx - 3}" cy="${cy - 3}" r="8" fill="#f2d27e"/>
    <path d="M78 51.600A82 82 0 0 1 100 46" stroke="${RED}" stroke-width="8" fill="none"/><path d="M96 34L116 46L98 58Z" fill="${RED}"/><path d="M175 174A82 82 0 0 1 116 210" stroke="${RED}" stroke-width="8" fill="none"/><path d="M120 198L100 210L118 222Z" fill="${RED}"/>
    <path d="M22 150l8 -5l5 8l-9 4zM16 176l9 -4l4 9l-9 3zM36 196l8 -4l5 7l-9 4zM18 200l5 -3l4 5zM60 206l7 -4l4 6l-7 4z" fill="#8a6b48"/>
    ${tg(238, 76, 'シールド マシン', 224, 112, 12.5)}${tg(38, 62, 'かたい は', 71, 113, 12.5)}
    ${band(264, 226, 'まわる はで つちを けずる', '#6b4a33', 17)}`);
  }

  {
    const n = 11, ax = (t) => [n1(78 + t * 154), n1(170 - t * 76)], ang = -26.3;
    add('tn-shield-screw', '320 246', 'けずったつちはきかいのなかへとりこみ、らせんのコンベアではこびだす', `
    ${soil(246, 26)}${streets(26)}
    ${box(222, 62, 98, 134, '#d5dadb')}${box(222, 72, 98, 114, '#4a555b')}<path d="M246 62V72M272 62V72M298 62V72M246 186V196M272 186V196M298 186V196" stroke="#98a4a9" stroke-width="2.500"/>
    ${box(40, 56, 190, 146, '#4f8fbf')}${box(40, 56, 190, 6, '#7fb0d2')}${box(40, 194, 190, 8, '#38719c')}${box(74, 66, 156, 126, '#5f6b72')}${box(42, 66, 28, 126, '#9a7750')}${dots(44, 70, 24, 118, 22, 7, '#7a5c3a', 5)}${box(68, 66, 7, 126, '#7fb0d2')}
    <rect x="26" y="54" width="14" height="150" rx="4" fill="${Y}"/>${box(34, 56, 6, 146, YD)}<path d="${[62, 82, 102, 122, 142, 162, 182].map(y => `M26 ${y}l-9 6l9 6z`).join('')}" fill="#8a6420"/>
    <g transform="translate(66 176) rotate(${ang})"><rect x="0" y="-15" width="188" height="30" rx="6" fill="#dcebee"/><path d="M0 9H188Q188 15 182 15H6Q0 15 0 9Z" fill="#a9b9c0"/><path d="${[...Array(n)].map((_, i) => `M${n1(4 + i * 16)} 12Q${n1(10 + i * 16)} 14 ${n1(12 + i * 16)} 3L${n1(17 + i * 16)} 12Z`).join('')}" fill="#9a7750"/><path d="M-4 0H196" stroke="#6b7276" stroke-width="5"/><path d="${[...Array(n)].map((_, i) => `M${n1(6 + i * 16)} 13Q${n1(12 + i * 16)} 0 ${n1(14 + i * 16)} -13`).join('')}" stroke="#4f6f86" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="186" y="-12" width="14" height="24" rx="3" fill="#c9634e"/></g>
    <path d="M222 112H238L240 146H226Z" fill="#6b7276"/><path d="M228 146l8 1l2 9l-9 2zM232 160l7 -1l1 7l-7 1z" fill="#9a7750"/>
    ${box(224, 172, 96, 6, '#36424a')}<path d="M230 172L238 165L252 167L264 164L280 167L296 164L310 167L320 165V172Z" fill="#9a7750"/>${[236, 262, 288, 312].map(x => `<circle cx="${x}" cy="180" r="4" fill="#b7bdbf"/>`).join('')}
    ${going(266, 148, 308, 148, RED, 8)}${going(120, 128, 156, 110, '#f2c230', 6)}
    ${tg(132, 80, 'らせんの コンベア', 160, 130, 12.5)}${tg(134, 180, 'けずった つち', 56, 180, 12.5)}
    ${band(246, 208, 'らせんで つちを はこぶ', '#6b4a33', 17)}`);
  }

  {
    const cx = 160, cy = 112;
    add('tn-shield-segment', '320 252', 'ほったぶぶんのうしろで、コンクリートのブロック「セグメント」をわのかたちにくみたてる', `
    ${soil(252, 0)}<circle cx="${cx}" cy="${cy}" r="104" fill="#4f8fbf"/><path d="M160 8A104 104 0 0 1 160 216Q240 190 240 112T160 8Z" fill="#38719c"/><circle cx="${cx}" cy="${cy}" r="97" fill="#36424a"/>
    <circle cx="${cx}" cy="${cy}" r="76" fill="#57636b"/><circle cx="${cx}" cy="${cy}" r="58" fill="#657279"/>${ring(cx, cy, 95, 76, 12, undefined, 1)}
    <circle cx="${cx}" cy="${cy}" r="24" fill="${YD}"/><circle cx="${cx}" cy="${cy}" r="19" fill="${Y}"/>${at(cx, cy, 45, 1, `${box(-7, -52, 14, 40, Y)}${box(2, -52, 5, 40, YD)}${box(-13, -56, 26, 7, '#6b7276')}`)}<g transform="translate(-14 14)">${ring(cx, cy, 95, 76, 12, ['#f2c230', '#f2c230']).match(/<path[^>]*>/g)[1]}</g>${at(cx, cy, 45, 1, arrow(0, -112, 0, 13, RED, 9).replace('translate(0 -112)', 'translate(0 -98)'))}
    <path d="M88 160H232A86 86 0 0 1 88 160Z" fill="#8d979b"/>${box(88, 158, 144, 5, '#c9cfcf')}${helm(120, 159, 1.1, { top: '#e09d62' })}${helm(196, 159, 1.1, { top: '#5f9f7f' })}
    ${tg(276, 24, 'セグメント', 210, 70, 12.5)}${tg(160, 176, 'ブロックで わ', null, null, 13)}
    ${band(252, 214, 'セグメントを くみたてる', NAVY, 17)}`);
  }

  {
    const rg = x => `${box(x, 58, 34, 134, '#dfe3e2')}${box(x, 58, 34, 18, '#eef1f0')}${box(x, 160, 34, 32, '#b9c1c3')}<path d="M${x} ${92}h34M${x} 142h34" stroke="#98a4a9" stroke-width="2"/><path d="M${x + 33} 58V192" stroke="#7d8b92" stroke-width="2.500"/>`;
    const jk = y => `${box(114, y - 7, 5, 14, '#6b7276')}<path d="M118 ${y}H146" stroke="#dfe6e8" stroke-width="7"/><path d="M118 ${y + 2}H146" stroke="#98a4a9" stroke-width="2.500"/><rect x="144" y="${y - 8}" width="42" height="16" rx="3" fill="#f2c230"/><path d="M144 ${y + 2}H186V${y + 5}Q186 ${y + 8} 183 ${y + 8}H147Q144 ${y + 8} 144 ${y + 5}Z" fill="${YD}"/>`;
    add('tn-shield-jack', '320 246', 'くんだわをあしばにして、うしろのジャッキでおして、きかいをまえへすすめる', `
    ${soil(246, 26)}${streets(26)}
    ${box(108, 54, 170, 142, '#4f8fbf')}${box(108, 54, 170, 8, '#7fb0d2')}${box(108, 187, 170, 9, '#38719c')}${box(106, 64, 90, 122, '#57636b')}${box(190, 62, 8, 125, '#7fb0d2')}
    ${[10, 44, 78].map(rg).join('')}<path d="M0 58H8V192H0Z" fill="#dfe3e2"/>
    ${[78, 104, 146, 172].map(jk).join('')}
    <rect x="278" y="50" width="16" height="150" rx="4" fill="${Y}"/>${box(288, 52, 6, 146, YD)}<path d="${[60, 80, 100, 120, 140, 160, 180].map(y => `M294 ${y}l9 6l-9 6z`).join('')}" fill="#8a6420"/>
    ${going(208, 126, 270, 126, RED, 13)}${going(142, 125, 122, 125, WHITE, 5)}
    ${tg(152, 46, 'ジャッキで おす', 164, 76, 12.5)}${tg(56, 124, 'くんだ わ', null, null, 13)}${tg(238, 88, 'きかい', null, null, 13)}${tg(238, 158, 'まえへ', null, null, 13)}
    ${band(246, 208, 'わを おして きかいが すすむ', NAVY, 17)}`);
  }

  {
    // わ：1メートル＝10。ブロック：1メートル＝27
    add('tn-segment-size', '320 256', 'リニアのトンネルはそとのちょっけいやく14メートル。12このセグメントで1つのわ。1こはあつさ60センチ、はば1.85メートル、ながさやく3.8メートル', `
    ${soil(256, 0)}${box(158, 0, 162, 218, '#dbe4e0')}${box(158, 172, 162, 46, '#b9b2a0')}${box(156, 0, 4, 218, WHITE)}
    <circle cx="80" cy="104" r="72" fill="#7d8b92"/><circle cx="80" cy="104" r="64" fill="#57636b"/><circle cx="80" cy="104" r="46" fill="#657279"/>${ring(80, 104, 70, 63, 12, ['#eef1f0', '#c9d1d2'], 2)}${ring(80, 104, 70, 63, 12, ['#f2c230', '#f2c230']).match(/<path[^>]*>/g)[2]}
    ${going(80, 104, 14, 104, WHITE, 3)}${going(80, 104, 146, 104, WHITE, 3)}${tg(80, 104, 'やく 14メートル', null, null, 12.5)}
    <path d="M176 144h14v32h-14zM264 144h14v32h-14z" fill="#a98a63"/><g transform="translate(0 8)"><path d="M186 124Q237 106 288 124L302 74Q251 56 200 74Z" fill="#f2c230" transform="translate(-10 0)"/><path d="M176 124Q227 106 278 124L276 140Q227 123 178 140Z" fill="#c4972c"/><path d="M278 124L292 74L290 90L276 140Z" fill="#a87d1c"/><path d="M200 112l5 -20M253 112l5 -20" stroke="#c4972c" stroke-width="5" stroke-linecap="round"/>
    ${brk('M190 60Q241 42 292 60M190 55V65M292 55V65', INK, 2)}${brk('M284 126L299 76M279 126H289M294 76H304', INK, 2)}${brk('M170 125L172 141M165 125H175M167 141H177', INK, 2)}</g>
    ${tg(240, 20, 'ながさ やく 3.8メートル', null, null, 12)}${tg(254, 180, 'はば 1.85メートル', 291, 110, 11.8)}${tg(212, 203, 'あつさ 60センチ', 171, 141, 12)}
    ${B(80, 204, '12こで 1つの わ', INK, 14.5)}
    ${band(256, 216, 'リニアの トンネルの ブロック', NAVY, 16.5)}`);
  }

  // ---------- みてみよう ----------
  add('tn-look-joints', '320 262', 'のっているときに、てんじょうのよこのせんをながめる。せんとせんのあいだはなんメートルくらいかよそうする', `
    ${inside(150, 128, 220, 1.05)}
    ${brk('M190 5L172 53', '#f2c230', 4)}<path d="M183 5h14M165 53h14" stroke="#f2c230" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 0H22L4 166H0ZM320 0H298L316 166H320Z" fill="#36424a"/><path d="M0 160Q160 138 320 160V222H0Z" fill="#4a555b"/><path d="M0 160Q160 138 320 160V167Q160 145 0 167Z" fill="#6b7880"/>
    <circle cx="232" cy="184" r="27" fill="none" stroke="#2b3236" stroke-width="7"/><path d="M207 184H257" stroke="#2b3236" stroke-width="6"/>
    ${back(88, 261, 2.2, { top: '#e0b040', arm: [[-8.6, -13.5], [17, -36]] })}${back(232, 257, 2.2, { top: '#5f97c4', hair: '#3a3833', arm: [[-11, -30], [11, -30]] })}
    ${tg(258, 30, 'なんメートル？', 181, 29, 13)}
    ${band(262, 222, 'ひょうじゅんは 10.5メートルごと', NAVY, 16.5)}`);

  {
    const K = [1.55, 0.98, 0.7, 0.53, 0.42], cx = 80, cy = 96, R = 72;
    add('tn-look-segment', '320 242', 'ちかてつのトンネルはまんまるで、ブロックをくんだせんがみえることがある。やまのトンネルのせんとくらべる', `
    <clipPath id="tn-look-segment-a"><rect width="159" height="202"/></clipPath><clipPath id="tn-look-segment-b"><rect x="161" width="159" height="202"/></clipPath>
    <g clip-path="url(#tn-look-segment-a)">${bg(202, '#8d999f', 160)}${K.map((k, i) => `<circle cx="${cx}" cy="${cy}" r="${n1(R * k)}" fill="${['#87939a', '#7c888f', '#717d84', '#667279', '#5b676e'][i]}" stroke="#d5dadb" stroke-width="${n1(2.6 - i * 0.35)}"/>`).join('')}<path d="${K.slice(0, 4).map((k, j) => [...Array(8)].map((_, i) => { const t = (i + (j % 2) * 0.5) * Math.PI / 4, c = Math.cos(t), s = Math.sin(t); return `M${n1(cx + R * k * c)} ${n1(cy + R * k * s)}L${n1(cx + R * K[j + 1] * c)} ${n1(cy + R * K[j + 1] * s)}`; }).join('')).join('')}" stroke="#d5dadb" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="26" fill="#2f373c"/>
    <path d="M65 114H95L150 202H10Z" fill="#59646b"/><path d="M73 114L46 202M87 114L114 202" stroke="#c9d1d2" stroke-width="3"/><path d="M69 122H91M64 134H96M57 150H103M48 172H112" stroke="#8a6b48" stroke-width="4"/></g>
    <g clip-path="url(#tn-look-segment-b)"><g transform="translate(160 0)">${inside(66, 122, 202, 0.72)}</g>${carF(226, 146, 0.5, '#c9634e', '#a84c39', true)}</g>
    <path d="M158 0h4v202h-4z" fill="${WHITE}"/>${tg(80, 20, 'まんまる', null, null, 13)}
    ${cap2(242, 202, 'ちかてつ：ブロックの せん', 'やま：よこの せん', '#38617f', '#4a6e4c', 11.7)}`);
  }

  // ---------- いりぐち ----------
  const road = (h, y, v, g) => `<path d="M${v - 15} ${y}H${v + 15}L330 ${h}H-10Z" fill="#7d8a91"/>`;
  add('tn-black-hole', '320 250', 'あかるいそとからみると、トンネルのなかがくろいあなのようにみえる。ブラックホールげんしょう', `
    ${bg(250, '#d9eef4')}${sun(276, 34, 17)}${cloud(44, 28, 0.9)}<path d="M0 150V96Q50 18 150 14Q250 20 320 104V150Z" fill="#8cc17f"/><path d="M150 14Q250 20 320 104V150H230Q240 60 150 14Z" fill="#76ab6c"/>${tree(52, 78, 0.8)}${tree(92, 48, 0.7)}${tree(250, 70, 0.8)}${tree(286, 98, 0.8)}
    ${box(0, 144, 320, 72, '#a9cf95')}<path d="${hs(160, 150, 66, 44)}" fill="#f3f1e8"/><path d="M160 40A66 66 0 0 1 226 106V150H214V106A54 54 0 0 0 160 52Z" fill="#d9d5c9"/><path d="${hs(160, 150, 54, 44)}" fill="#15181b"/>
    <path d="M106 150H214L300 216H20Z" fill="#9aa6ab"/><path d="M112 150L36 216M208 150L284 216" stroke="${WHITE}" stroke-width="3"/><path d="M159 153h2l.6 9h-3.200zM157.500 170h5l1 14h-7zM156 194h8l1 22h-10z" fill="${WHITE}"/>
    ${shadow(104, 205, 34, 5)}${carF(104, 206, 1.35, '#c9634e', '#a84c39', true)}
    ${B(160, 118, '？', '#fbeeb4', 38)}${tg(262, 176, 'そとは あかるい', null, null, 12)}
    ${band(250, 214, 'くろい あなに みえる', '#2b3236', 17)}`);

  {
    const eye = (x, y, p) => `<path d="M${x - 34} ${y}Q${x} ${y - 32} ${x + 34} ${y}Q${x} ${y + 28} ${x - 34} ${y}Z" fill="${WHITE}"/><circle cx="${x}" cy="${y - 1}" r="14.500" fill="#8a5f3e"/><circle cx="${x}" cy="${y - 1}" r="${p}" fill="#1f1c19"/><circle cx="${x - 5}" cy="${y - 6}" r="2.800" fill="${WHITE}"/><path d="M${x - 34} ${y}Q${x} ${y - 32} ${x + 34} ${y}" stroke="#5a4334" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const lane = (x, c, l) => `<path d="M${x + 44} 84H${x + 60}L${x + 104} 136H${x}Z" fill="${c}"/><path d="M${x + 51} 88h2l.6 8h-3.200zM${x + 50} 104h4l1 12h-6zM${x + 48.500} 124h7l1 12h-9z" fill="${l}"/>`;
    add('tn-adapt-delay', '320 250', 'あかるいところからくらいところへはいると、めがくらさになれるまでじかんがかかる', `
    ${bg(250, '#f3cfae')}
    ${box(0, 0, 104, 136, '#d9eef4')}${sun(22, 24, 11)}<path d="M0 84V60Q40 26 104 44V84Z" fill="#8cc17f"/>${box(0, 84, 104, 52, '#a9cf95')}<path d="${hs(52, 88, 20, 16)}" fill="#f3f1e8"/><path d="${hs(52, 88, 15, 16)}" fill="#15181b"/>${lane(0, '#9aa6ab', WHITE)}
    ${box(108, 0, 104, 136, '#14171a')}${lane(108, '#1b1f23', '#2a3035')}
    ${box(216, 0, 104, 136, '#5f6b72')}<path d="${hs(268, 136, 51, 60)}" fill="#6b777e"/><path d="${hs(268, 112, 38, 40)}" fill="#75828a"/><path d="${hs(268, 90, 18, 24)}" fill="#8a979e"/>${lane(216, '#4a555b', WHITE)}<path d="M238 46l8 -11M298 46l-8 -11M250 62l4 -6M286 62l-4 -6" stroke="#fbeeb4" stroke-width="4" stroke-linecap="round"/>${carF(248, 124, 0.62, '#c9634e', '#a84c39', true)}
    <path d="M104 0h4v136h-4zM212 0h4v136h-4zM0 134H320v4H0Z" fill="${WHITE}"/>
    ${eye(52, 172, 4)}${eye(160, 172, 7)}${eye(268, 172, 11.5)}${going(90, 172, 118, 172, RED, 7)}${going(198, 172, 226, 172, RED, 7)}
    ${tg(66, 20, 'そと', null, null, 13)}${tg(160, 66, 'まっくら？', null, null, 13)}${tg(268, 20, 'なれた', null, null, 13)}
    ${band(250, 206, 'なれるまで じかんが かかる', '#36424a', 17)}`);
  }
})();
