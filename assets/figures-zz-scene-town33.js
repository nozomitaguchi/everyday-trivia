// 場面の図：まちのなか その33（トンネルの なまえ・ジェットファン・しんかんせんの なみ）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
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
  const RED = '#e0703e';
  const old = (x, y, s, o = {}) => { const { robe = -4, top = '#7f9db6', bottom = '#5a5f70', coat = '', beard = '', hat = '', sash = '' } = o, L = robe != null; return person(x, y, s, { ...o, bottom }) + at(x, y, 0, s, `${L ? `<path d="M-7 -14H7L8.500 ${robe}Q0 ${robe + 1.5} -8.500 ${robe}Z" fill="${top}"/><path d="M3 -14H7L8.500 ${robe}Q6 ${robe + 1} 4 ${robe + 1}Z" fill="${INK}" opacity=".12"/>` : ''}${coat ? `<path d="M-5 -24L-7.200 -20L-7.600 -8H-3L-1 -17L-3 -24ZM5 -24L7.200 -20L7.600 -8H3L1 -17L3 -24Z" fill="${coat}"/><path d="M-3 -23.500H3L1.500 -21H-1.500Z" fill="${WHITE}"/>` : ''}${sash ? `<path d="M-7.200 -15.500H7.200V-12.500H-7.200Z" fill="${sash}"/>` : ''}${beard ? `<path d="M-8 -29Q-8 -21.500 0 -20.500T8 -29Q6 -25.500 3 -26.200Q0 -27.400 -3 -26.200Q-6 -25.500 -8 -29Z" fill="${beard}"/>` : ''}${hat === 'top' ? '<path d="M-7 -37L-7.500 -50H7.500L7 -37Z" fill="#3a3f45"/><path d="M-7 -40H7V-37H-7Z" fill="#6b7276"/><path d="M-11 -38H11V-35.500H-11Z" fill="#2b2f33"/>' : hat === 'straw' ? '<path d="M-14 -35L0 -45L14 -35Z" fill="#d9bd82"/><path d="M0 -45L14 -35H5Z" fill="#c2a262"/>' : hat === 'bun' ? '<path d="M-2 -44Q0 -47 2 -44L1.500 -40H-1.500Z" fill="#3a3430"/>' : ''}`); };
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const brick = (x, y, w, h, c = '#a5533f', st = 9) => `<path d="${[...Array(Math.floor(h / st))].map((_, i) => `M${x} ${n1(y + (i + 1) * st)}H${x + w}`).join('')}${[...Array(Math.floor(h / st))].map((_, i) => [...Array(Math.floor(w / 18))].map((_, j) => `M${x + j * 18 + (i % 2 ? 15 : 6)} ${n1(y + i * st)}v${st}`).join('')).join('')}" stroke="${c}" stroke-width="1.200" fill="none"/>`;
  const plate = (x, y, w, h, s, z, c = '#d3c7aa', f = '#4a4038', e = '#8d7f66') => box(x - 3, y - 3, w + 6, h + 6, e) + box(x, y, w, h, c) + B(x + w / 2, n1(y + h / 2 + z * 0.36), s, f, z);
  const net = (x, y, s) => { const H = [[0, 34], [34, 27], [68, 20], [102, 13], [132, 7]]; return at(x, y, 0, s, `<path d="M0 -34L132 -7L150 0L132 7L0 34Z" fill="${WHITE}" opacity=".45"/><path d="M0 -20L132 -4M0 -7L132 -1.500M0 7L132 1.500M0 20L132 4${[...Array(12)].map((_, i) => { const a = 11 + i * 11, h = 34 - a * 0.205; return `M${a} ${n1(-h)}Q${a + 6} 0 ${a} ${n1(h)}`; }).join('')}" stroke="#8a7350" stroke-width=".9" fill="none"/><path d="M0 -34L132 -7L150 0L132 7L0 34" stroke="#8a6b48" stroke-width="1.800" fill="none"/>${H.map(([a, h]) => `<ellipse cx="${a}" rx="${n1(h * 0.24)}" ry="${h}" fill="none" stroke="#a5713f" stroke-width="3"/>`).join('')}`); };
  const bird = (x, y, s, c = '#b5794a') => at(x, y, 0, s, `<path d="M-12 -4L-24 -9L-22 -2L-10 2Z" fill="#8a5a36"/><path d="M-14 -3Q-8 -12 4 -10Q8 -17 14 -14Q19 -11 17 -5Q12 6 0 6Q-10 5 -14 -3Z" fill="${c}"/><path d="M-8 -3Q0 -9 8 -3Q0 4 -8 -3Z" fill="#8a5a36"/><path d="M0 6Q12 5 16 -4Q8 1 -4 2Z" fill="#e6c9a0"/><path d="M17 -11L23 -9L17 -7Z" fill="#e0a53c"/><circle cx="13" cy="-10" r="1.400" fill="${INK}"/><path d="M-2 6V11M4 6V11" stroke="#c9843c" stroke-width="1.600"/>`);
  // ---------- この ファイルの ぶひん ----------
  const NAVY = '#36506b', BROWN = '#6b4a33', GOLD = '#fbe08a', AIR = '#a9d6ea', RC = '#c9634e', RD = '#a84c39', BC = '#6a98bd', BD = '#4f7fa8', YC = '#e0b040', YD = '#b98d2c';
  const cap2 = (h, y, a, b, c1, c2, z = 14.5) => box(0, y, 160, h - y, c1) + box(160, y, 160, h - y, c2) + B(80, n1((y + h) / 2 + z * 0.36), a, WHITE, z) + B(240, n1((y + h) / 2 + z * 0.36), b, WHITE, z);
  const cards = (y, h, l) => l.map(([x, w, s, z = 13]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${WHITE}"/>${B(x + w / 2, n1(y + h / 2 + z * 0.36), s, INK, z)}`).join('');
  // コンクリートの こうもん
  const gate = (cx, base, w, h, r, leg) => mt(`M${cx - w / 2 - 8} ${base}L${cx - w / 2} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}Z`, '#c3c9c8') + mt(`M${cx + w / 2 - 10} ${base - h}H${cx + w / 2}L${cx + w / 2 + 8} ${base}H${cx + w / 2 - 6}Z`, '#aab2b2') + mt(`M${cx - w / 2 - 4} ${base - h - 5}H${cx + w / 2 + 4}V${base - h + 4}H${cx - w / 2 - 4}Z`, '#e3e6e3') + mt(hs(cx, base, r + 6, leg), '#e3e6e3') + deep(cx, base, r, leg);
  // むこうへ のびる みち
  const road = (cx, y0, y1, a, b) => mt(`M${cx - a} ${y0}H${cx + a}L${cx + b} ${y1}H${cx - b}Z`, '#77828a') + `<path d="M${cx} ${y0 + 3}V${y1}" stroke="${WHITE}" stroke-width="3" stroke-dasharray="9 7"/>`;
  const steel = (cx, y0, y1) => mt(`M${cx - 30} ${y1}L${cx - 9} ${y0}H${cx + 9}L${cx + 30} ${y1}Z`, '#8d7f66') + `<path d="M${cx - 19} ${y1}L${cx - 5} ${y0}M${cx + 19} ${y1}L${cx + 5} ${y0}" stroke="#5f6d75" stroke-width="3"/>`;

  // ---------- こうこうと こうもん ----------
  add('tn-w-portal', '320 250', 'トンネルのでいりぐちはこうこう、いりぐちをかこむかべはこうもん。こうもんはらくせきやなだれからこうこうをまもる', `
    ${bg(250, '#d3e8ee')}${cloud(34, 26, 0.7)}${mt('M0 150Q50 40 130 18Q180 6 226 30Q290 66 320 140V214H0Z', '#8cc17f')}<clipPath id="tn-w-portal-c"><path d="M0 150Q50 40 130 18Q180 6 226 30Q290 66 320 140V214H0Z"/></clipPath><g clip-path="url(#tn-w-portal-c)">${mt('M150 12Q190 8 226 30Q290 66 320 140V214H262Q266 80 150 12Z', '#76ab6c')}
    ${mt('M176 12Q206 14 232 34Q256 50 270 70L252 74L240 62L226 70L214 54L200 58L190 40L178 38Z', '#fbfdfd')}${mt('M232 34Q256 50 270 70L252 74L244 60Z', '#dbe8ec')}</g>
    ${mt('M66 60Q78 44 96 34L104 52L88 64Z', '#9b7f5c')}${rock([[92, 76, 10], [112, 60, 7], [106, 82, 6], [122, 78, 5]], '#7d6040', 1)}${rock([[90, 74, 5]], '#a98a63', 1)}
    <path d="M226 78a6 6 0 1 0 .1 0M242 84a4.500 4.500 0 1 0 .1 0M212 84a4 4 0 1 0 .1 0" fill="#fbfdfd"/>${tree(136, 60, 0.8)}${tree(166, 62, 0.8)}
    ${gate(160, 194, 156, 92, 45, 26)}${mt('M0 194H78V214H0ZM242 194H320V214H242Z', '#a9cf95')}${road(160, 176, 214, 38, 74)}${carF(136, 205, 0.7, RC, RD, true)}
    ${plate(122, 102, 76, 18, 'なまえ', 13.5)}${going(84, 62, 96, 88, RED, 5)}${going(256, 66, 240, 88, RED, 5)}
    ${tg(42, 92, 'らくせき', 86, 78, 12.5)}${tg(284, 96, 'なだれ', 244, 90, 12.5)}${tg(40, 160, 'こうもん', 94, 152, 13.5)}${tg(278, 168, 'こうこう', 198, 160, 13.5)}
    ${band(250, 212, 'らくせき・なだれから まもる', NAVY, 17)}`);

  // ---------- なまえの つけかた ----------
  add('tn-w-naming', '320 246', 'なまえは、そこのとうげやちめいからとることがおおい。こうぼできめることもある', `
    ${bg(246, '#d3e8ee')}${cloud(34, 28, 0.6)}${mt('M0 100Q28 60 56 42Q74 32 86 52Q98 34 116 42Q142 60 160 92V210H0Z', '#8cc17f')}${mt('M116 42Q142 60 160 92V210H142Q146 90 116 42Z', '#76ab6c')}
    <path d="M10 118Q50 106 40 90T74 72Q82 64 86 52" stroke="#d9c9a0" stroke-width="5" fill="none" stroke-linecap="round"/>${box(84.500, 30, 3, 24, '#8a6449')}<rect x="50" y="10" width="72" height="23" rx="4" fill="#a5713f"/><rect x="52" y="12" width="68" height="19" rx="3" fill="#f3e2bd"/>${B(86, 26.500, '〇〇とうげ', INK, 13)}
    ${gate(86, 192, 112, 82, 31, 20)}${plate(35, 116, 102, 21, '〇〇トンネル', 14.5, NAVY, WHITE, '#dfe3e2')}${box(0, 190, 160, 20, '#a9cf95')}${road(86, 178, 210, 25, 50)}${going(134, 40, 128, 108, RED, 6)}
    <g transform="translate(160 0)">${box(0, 0, 160, 210, '#f0dfc0')}${box(0, 158, 160, 52, '#c99a66')}${box(0, 154, 160, 6, '#e0b98a')}
    ${mt('M30 96H122V166H30Z', '#5f97c4')}${mt('M106 96H122V166H106Z', '#4a7ca6')}${mt('M24 88H128V98H24Z', '#8bbad6')}${box(50, 90, 52, 5, '#36424a')}${at(76, 78, -8, 1, box(-19, -23, 38, 34, WHITE) + '<path d="M-12 -14H12M-12 -7H12M-12 0H4" stroke="#8fa3ad" stroke-width="2.500"/>')}${box(50, 93, 52, 5, '#8bbad6')}
    ${B(68, 126, 'なまえ', WHITE, 15)}${B(68, 146, 'ぼしゅう', WHITE, 15)}${[[22, 176, -14], [48, 184, 8], [112, 180, 14], [140, 172, -10], [84, 178, -5]].map(([x, y, r]) => at(x, y, r, 1, box(-15, -8, 30, 17, WHITE) + '<path d="M-9 -2H9M-9 3H4" stroke="#8fa3ad" stroke-width="2"/>')).join('')}
    ${tg(80, 22, 'こうぼ 102けん', null, null, 14)}${tg(80, 46, 'よこはま', null, null, 12.5)}</g>
    ${box(158.500, 0, 3, 210, WHITE)}${cap2(246, 208, 'とうげ・ちめいから', 'こうぼで', NAVY, BROWN, 15)}`);

  // ---------- めいじの へんがく ----------
  {
    const V = (x, y, s) => box(x - 14, y - 4, 28, 78, '#c9b48c') + box(x - 13, y - 3, 26, 76, '#fbf6ea') + [...s].map((k, i) => B(x, y + 13 + i * 17.5, k, INK, 16)).join('');
    const scene = (cx, br, a, m, k) => mt(`M${cx - 72} 194V40H${cx + 72}V194Z`, br[0]) + brick(cx - 72, 42, 144, 144, br[1], 10) + mt(`M${cx - 78} 32H${cx + 78}V42H${cx - 78}Z`, '#ddd0b4') + mt(`M${cx - 78} 39H${cx + 78}V42H${cx - 78}Z`, '#b3a283') + mt(hs(cx + 14, 194, 50, 48), '#ddd0b4') + deep(cx + 14, 194, 42, 48) + steel(cx + 14, 166, 206) + `<rect x="${cx - 30}" y="50" width="88" height="25" fill="#8d7f66"/><rect x="${cx - 27}" y="53" width="82" height="19" fill="${GOLD}"/>` + a + V(cx + 32, 112, k) + going(cx + 32, 106, cx + 24, 78, '#2f5f96', 6) + tg(cx, 16, m, null, null, 13);
    add('tn-w-hengaku-meiji', '320 262', 'めいじのてつどうトンネルのへんがくは、せいじかがかいた。おうさかやまはさんじょうさねとみ、やながせはいとうひろぶみ', `
    ${bg(262, '#7dac73')}${mt('M0 0H320V20Q240 30 160 18T0 24Z', '#d3e8ee')}
    ${scene(80, ['#c9b99a', '#ae9d7c'], old(52, 206, 2, { robe: null, top: '#e6d9bd', coat: '#3f474c', bottom: '#4a4f58', hair: '#3a3430', arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L18 -20" stroke="#3f474c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="20" cy="-20" r="2" fill="#f3cfae"/>' }), 'さんじょう さねとみ', '楽成頼功')}
    ${scene(240, ['#b5735a', '#d9a08a'], old(212, 206, 2, { robe: null, top: '#e6d9bd', coat: '#4f5d7a', bottom: '#4a4f58', hair: '#5a534c', beard: '#6f675e', arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L18 -20" stroke="#4f5d7a" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="20" cy="-20" r="2" fill="#f3cfae"/>' }), 'いとう ひろぶみ', '萬世永頼')}
    ${box(158.500, 0, 3, 210, WHITE)}${cap2(236, 208, 'おうさかやま（1880）', 'やながせ（1884）', BROWN, BROWN, 13.5)}
    ${box(0, 234, 320, 28, NAVY)}${B(160, 253, 'せいじかが かいた じ', WHITE, 15.5)}`);
  }

  // ---------- しょうがくせいが かいた ----------
  add('tn-w-kids-wrote', '320 250', 'いまのどうろトンネルでも、ちじやしちょうがじをかくことがある。いわてけんのたちまるトンネルは、しょうがく6ねんせい5にんがかいた', `
    ${bg(250, '#d3e8ee')}${cloud(292, 30, 0.7)}${mt('M0 116Q60 20 160 14T320 110V212H0Z', '#8cc17f')}${mt('M160 14Q266 18 320 110V212H284Q280 70 160 14Z', '#76ab6c')}${tree(24, 112, 0.9)}${tree(298, 112, 0.9)}
    ${gate(160, 190, 196, 136, 62, 26)}${mt('M0 188H60V212H0ZM260 188H320V212H260Z', '#a9cf95')}${mt('M106 172H214L268 212H52Z', '#77828a')}
    ${plate(76, 62, 168, 32, 'たちまる トンネル', 19, '#f3ead2', INK, '#8d7f66')}
    ${shadow(160, 208, 110, 5)}${[[74, '#5f97c4', '#5a4334', 0], [117, '#e58f86', '#6b4a35', 1], [160, '#5f9f7f', '#3f3a36', 0], [203, '#e0b040', '#5a4334', 1], [246, '#8a6b9c', '#3a3430', 0]].map(([x, t, h, l], i) => person(x, 208, 1.5, { top: t, hair: h, long: !!l, bottom: i % 2 ? '#c9634e' : '#4f6f8c', arm: i % 2 ? '' : `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -26" stroke="${t}" stroke-width="3.600" stroke-linecap="round"/><path d="M14 -19V-36" stroke="#b5713f" stroke-width="2.400" stroke-linecap="round"/><path d="M12 -36H16Q17 -41 14 -46Q11 -41 12 -36Z" fill="#36302c"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="14" cy="-27" r="2" fill="#f3cfae"/>` })).join('')}
    ${tg(160, 28, 'ふでで かいた じ', 160, 66, 13)}${tg(44, 24, 'いわてけん', null, null, 12)}
    ${band(250, 210, '6ねんせい 5にんが かいた', NAVY, 17)}`);

  // ---------- いたを みる ----------
  add('tn-look-plate', '320 262', 'トンネルのいりぐちのうえのなまえのいたをみる。ふでのじか、ずいどうかトンネルか', `
    ${bg(262, '#d3e8ee')}${cloud(48, 28, 0.7)}${mt('M0 104Q60 14 166 10T320 96V190H0Z', '#7dac73')}${mt('M166 10Q276 16 320 96V190H270Q276 60 166 10Z', '#669660')}${tree(34, 100, 0.8, '#4f8a6a')}${tree(290, 96, 0.8, '#4f8a6a')}
    ${mt('M76 172V46H256V172Z', '#c9b99a')}${brick(76, 50, 180, 120, '#ae9d7c', 12)}${mt('M68 38H264V50H68Z', '#ddd0b4')}${mt('M68 47H264V50H68Z', '#a8987a')}${mt(hs(166, 172, 50, 28), '#ddd0b4')}${deep(166, 172, 41, 28)}${box(0, 168, 320, 30, '#a9cf95')}${road(166, 162, 200, 30, 110)}
    ${plate(116, 58, 100, 30, '〇〇隧道', 21)}<ellipse cx="166" cy="73" rx="70" ry="30" fill="none" stroke="#d9503f" stroke-width="3" stroke-dasharray="7 5"/>
    <path d="M0 0H20L4 190H0ZM320 0H300L316 190H320Z" fill="#36424a"/><path d="M0 184Q160 166 320 184V226H0Z" fill="#4a555b"/><path d="M0 184Q160 166 320 184V190Q160 172 0 190Z" fill="#6b7880"/><circle cx="236" cy="196" r="22" fill="none" stroke="#2b3236" stroke-width="6"/>
    ${back(80, 256, 2, { top: YC, arm: [[-8.6, -13.5], [15, -42]] })}${back(236, 252, 2, { top: '#5f97c4', hair: '#3a3833', arm: [[-10, -28], [10, -28]] })}
    ${box(0, 216, 320, 46, NAVY)}${cards(223, 32, [[6, 100, 'ずいどう？', 15], [110, 100, 'トンネル？', 15], [214, 100, 'ふでの じ？', 15]])}`);

  // ---------- なまえを くらべる ----------
  add('tn-look-name-map', '320 262', 'トンネルのなまえと、ちかくのやまやとうげのなまえを、あんないひょうしきやちずでくらべる', `
    ${bg(262, '#d3e8ee')}${cloud(196, 22, 0.6)}${mt('M0 128Q50 96 110 112T200 60Q250 22 320 66V178H0Z', '#8cc17f')}${mt('M268 51Q292 50 320 66V178H300Q304 80 250 38Z', '#76ab6c')}${tree(300, 72, 0.7)}
    ${gate(240, 170, 118, 88, 33, 22)}${plate(188, 90, 104, 23, '〇〇トンネル', 15, NAVY, WHITE, '#dfe3e2')}${box(0, 168, 320, 60, '#a9cf95')}${mt('M213 168H267Q272 202 200 228H0V202Q196 196 213 168Z', '#77828a')}
    ${box(76, 88, 5, 98, '#8fa3ad')}${box(80, 88, 2, 98, '#6f7f88')}<rect x="16" y="36" width="126" height="60" rx="6" fill="${WHITE}"/><rect x="19" y="39" width="120" height="54" rx="4" fill="#2f69a8"/>${B(88, 72.500, '〇〇とうげ', WHITE, 17)}${arrow(34, 48, 0, 26, WHITE, 8)}
    ${tg(74, 20, 'あんない ひょうしき', null, null, 12.5)}<circle cx="164" cy="82" r="15" fill="${WHITE}"/>${B(164, 89, '？', '#d9503f', 19)}
    ${mt('M96 180L156 170L214 180V226L156 218L96 226Z', '#fbf6ea')}${mt('M156 170L214 180V226L156 218Z', '#e9dfc6')}${mt('M106 206L124 184L142 204Z', '#8cc17f')}<path d="M100 216Q150 194 182 200T210 188" stroke="#e09d62" stroke-width="3.500" fill="none"/><path d="M166 197H186" stroke="#4a555b" stroke-width="6" stroke-dasharray="4 2"/>
    <path d="M86 226L95 208M224 226L215 208" stroke="#e0b040" stroke-width="13" stroke-linecap="round"/><path d="M95 208L101 201M215 208L209 201" stroke="#f3cfae" stroke-width="9" stroke-linecap="round"/>${tg(252, 200, 'ちず', 200, 190, 13)}
    ${band(262, 222, 'おなじ なまえかな？', NAVY, 17)}`);

  // ---------- どっちも つつ ----------
  add('tn-w-tube-shape', '320 226', 'とりのあみも、トンネルも、ほそながいつつのかたち', `
    ${bg(226, '#d3e8ee')}${cloud(40, 28, 0.7)}${mt('M0 92Q60 70 160 86V188H0Z', '#b5d2a8')}${mt('M0 116Q80 104 160 114V188H0Z', '#a9cf95')}${tree(130, 88, 0.8)}${mt('M0 160Q80 150 160 160V188H0Z', '#8fbf8a')}
    ${shadow(80, 154, 62, 4)}${net(16, 116, 0.92)}${bird(40, 134, 0.8)}
    <g transform="translate(160 0)">${mt('M0 96Q30 26 90 22T160 70V188H0Z', '#7dac73')}${mt('M90 22Q140 24 160 70V188H140Q146 70 90 22Z', '#669660')}${tree(64, 32, 0.7, '#4f8a6a')}${tree(120, 36, 0.7, '#4f8a6a')}${mt('M0 74Q30 62 60 66L160 88V188H0Z', '#a88863')}${rock([[104, 164, 7], [132, 152, 6], [128, 84, 5]], '#7d6040', 0.8)}
    <path d="M20 82L146 107V125L20 150Z" fill="#8fa3ad"/><path d="M20 82L146 107V112L20 98Z" fill="#c3cfd3"/><path d="M20 134L146 120V125L20 150Z" fill="#6f7f88"/>${[[50, 28], [80, 22], [108, 16]].map(([x, r]) => `<path d="M${x} ${116 - r}Q${x + 7} 116 ${x} ${116 + r}" stroke="#6f7f88" stroke-width="2" fill="none"/>`).join('')}<ellipse cx="146" cy="116" rx="3" ry="9" fill="#6f7f88"/><ellipse cx="20" cy="116" rx="12" ry="34" fill="#dfe3e2"/><ellipse cx="20" cy="116" rx="9" ry="29" fill="#3b454b"/><path d="M12.500 132H27.500Q25 144 20 145Q15 144 12.500 132Z" fill="#8a979e"/></g>
    ${box(158.500, 0, 3, 188, WHITE)}<circle cx="160" cy="58" r="16" fill="${WHITE}"/><path d="M152 54H168M152 62H168" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    ${tg(82, 60, 'あみ', 78, 98, 14.5)}${tg(252, 56, 'トンネル', 248, 102, 14.5)}
    ${band(226, 186, 'どっちも ほそながい つつ', BROWN, 17)}`);

  // ---------- ジェットファンの ぶひん ----------
  // よこから。(x, y) が まんなか、ひだりから すって みぎへ ふく。h は つりかなぐの ながさ
  const fan = (x, y, s, h = 24) => at(x, y, 0, s, `<path d="M-20 -14V${-15 - h}M20 -14V${-15 - h}" stroke="#a3b0b6" stroke-width="4"/><path d="M-40 -16H38Q43 0 38 16H-40Z" fill="#b7c3c8"/><path d="M-40 -16H38L40 -8H-40Z" fill="#dfe6e8"/><path d="M-40 7H40L38 16H-40Z" fill="#8d9ca4"/><path d="M-16 -16v32M14 -16v32" stroke="#7d8d96" stroke-width="2"/><ellipse cx="-40" rx="8" ry="17" fill="#dfe6e8"/><ellipse cx="-40" rx="6" ry="13.500" fill="#36424a"/><path d="M-40 -12V12M-45 -6L-35 6M-45 6L-35 -6" stroke="#9fb0b8" stroke-width="2"/><ellipse cx="-40" rx="2" ry="4" fill="#dfe6e8"/>`);
  // しょうめんから。blur は まわって いる
  const fanF = (x, y, r, blur) => `<g transform="translate(${x} ${y}) scale(${n1(r / 20 * 100) / 100})"><circle r="20" fill="#8d9ca4"/><circle cx="-.8" cy="-.8" r="18.600" fill="#dfe6e8"/><circle r="16" fill="#2f393f"/>${blur ? '<circle r="14.500" fill="#8fa3ad"/><circle r="11" fill="none" stroke="#b7c3c8" stroke-width="3" stroke-dasharray="22 12"/><circle r="7" fill="none" stroke="#a3b0b6" stroke-width="2.500" stroke-dasharray="14 9"/>' : `<path d="${[0, 45, 90, 135, 180, 225, 270, 315].map(t => { const p = (r, a) => `${n1(r * Math.cos((t + a) * Math.PI / 180))} ${n1(r * Math.sin((t + a) * Math.PI / 180))}`; return `M${p(3, 0)}L${p(14.5, -9)}L${p(14.5, 14)}Z`; }).join('')}" fill="#b7c3c8"/>`}<circle r="4.500" fill="#dfe6e8"/><circle r="2" fill="#8d9ca4"/></g>`;
  const jet = (x, y, l, s = 1) => at(x, y, 0, s, [-9, 0, 9].map((d, i) => { const k = l - Math.abs(d) * 0.9; return `<path d="M0 ${d}q${n1(k / 4)} -4 ${n1(k / 2)} 0t${n1(k / 2)} 0" stroke="${AIR}" stroke-width="3" fill="none" stroke-linecap="round"/>${i === 1 ? `<path d="M${k - 3} -7L${k + 7} 0L${k - 3} 7Z" fill="${AIR}"/>` : ''}`; }).join(''));
  // よこから みた トンネルの なか。y0 てんじょう、y1 みち、y2 した
  const inn = (y0, y1, y2, x = 0, w = 320) => box(x, y0, w, y1 - y0, '#66747c') + box(x, n1(y0 + (y1 - y0) * 0.55), w, n1((y1 - y0) * 0.45), '#7a8890') + box(x, y0, w, 6, '#c9cfcf') + box(x, y0 + 5, w, 2.5, '#9aa5aa') + box(x, y1, w, y2 - y1, '#4d585e') + box(x, y1 - 3, w, 5, '#b7bdbf');
  const puff = (x, y, s, o = 0.7, c = '#b3b1a8') => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M-24 9C-32 9 -32 -1 -24 -2C-24 -11 -12 -14 -7 -8C-2 -18 14 -15 14 -4C24 -6 28 9 18 9Z" fill="${c}"/>`;
  const soot = l => `<path d="${l.map(p => `M${p.join(' ')}h.1`).join('')}" stroke="#4a4640" stroke-width="3" stroke-linecap="round" opacity=".75"/>`;
  const GREY = K => [K.map((_, i) => mix('#7a878e', '#57636b', i / (K.length - 1))), K.map((_, i) => mix('#59656c', '#4a555b', i / (K.length - 1)))];

  // ---------- はいきガスで かすむ ----------
  {
    const vx = 160, vy = 104, c = 1.4, K = [60, 34, 21, 13.5, 9, 6], [C] = GREY(K), H = '#b9b6aa', f = C.map((k, i) => mix(k, H, [0, 0.2, 0.42, 0.62, 0.8, 0.92][i])), R = C.map((_, i) => mix('#4d585e', '#a9a69a', i / 5));
    add('tn-jf-smoke', '320 250', 'くるまのはいきガスには、すすといっさんかたんそがふくまれる。たまるとかすんでまえがみえにくくなる', `
    <clipPath id="tn-jf-smoke-c"><rect width="320" height="212"/></clipPath>${bg(250, NAVY)}<g clip-path="url(#tn-jf-smoke-c)">${box(0, 0, 320, 212, C[0])}${box(0, 170, 320, 42, '#4d585e')}${tube(vx, vy, K, f, R, c)}${edge(vx, vy, 60, 10, c)}${dash(vx, vy, [[58, 42], [31, 24], [18, 15]], c)}
    <g opacity=".32">${carF(152, 121, 0.36, RC, RD, true)}</g>${puff(166, 118, 0.6, 0.6, '#cbc8bc')}<g opacity=".65">${carF(140, 143, 0.72, YC, YD, true)}</g>${puff(172, 140, 0.9, 0.6, '#c4c1b5')}${puff(122, 100, 1.3, 0.5, '#c4c1b5')}${puff(204, 84, 1.7, 0.5, '#c4c1b5')}${puff(162, 66, 1.4, 0.45, '#c4c1b5')}
    ${shadow(100, 199, 44, 5)}${carF(100, 200, 1.75, '#5f97c4', '#4a7ca6', true)}${puff(146, 196, 0.8, 0.85)}${puff(174, 184, 1, 0.75)}${puff(208, 166, 1.2, 0.6)}${soot([[140, 193], [150, 199], [166, 186], [178, 190], [186, 178], [202, 170], [214, 164], [194, 160]])}</g>
    ${tg(252, 194, 'はいきガス', 178, 184, 13.5)}${tg(64, 26, 'すす', null, null, 13.5)}${tg(226, 26, 'いっさんかたんそ', null, null, 13.5)}
    ${band(250, 210, 'かすんで まえが みえにくい', NAVY, 17)}`);
  }

  // ---------- ひかりの とおりぐあい ----------
  add('tn-jf-transmit', '320 254', 'すすは100メートルさきまでひかりがなんパーセントとおるかできめる。はやいみちでは50パーセント。いっさんかたんそは100ppm', `
    <linearGradient id="tn-jf-transmit-g"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b0" stop-opacity=".5"/></linearGradient>${bg(254, '#66747c')}${inn(0, 150, 186)}
    ${mt('M52 72H270V100H52Z', 'url(#tn-jf-transmit-g)')}${puff(118, 88, 1.1, 0.5, '#8a867b')}${puff(168, 92, 1.4, 0.5, '#8a867b')}${puff(218, 86, 1.1, 0.5, '#8a867b')}${soot([[104, 82], [122, 94], [136, 78], [150, 90], [166, 84], [178, 96], [192, 80], [206, 92], [220, 82], [236, 94]])}
    ${box(32, 100, 6, 52, '#a3b0b6')}<path d="M18 74H42L54 68V104L42 98H18Z" fill="#e0b040"/><path d="M18 90H42L54 96V104L42 98H18Z" fill="#b98d2c"/><ellipse cx="54" cy="86" rx="5" ry="18" fill="#fffdf0"/>
    ${box(281, 100, 6, 52, '#a3b0b6')}<rect x="270" y="66" width="28" height="40" rx="4" fill="#4f7fa8"/><rect x="270" y="70" width="7" height="32" rx="2" fill="#d6cf9c"/>
    ${T(38, 54, 'ひかり', 13, WHITE, 'middle', 700)}${tg(248, 38, 'はんぶん とおる', 273, 74, 13)}${tg(110, 128, 'すす', 122, 94, 13)}
    <path d="M54 160V174M274 160V174M54 167H274" stroke="${GOLD}" stroke-width="2.500"/>${`<rect x="112" y="156" width="104" height="22" rx="4" fill="#4d585e"/>`}${B(164, 172.500, '100メートル', GOLD, 15.5)}
    ${box(0, 184, 320, 70, NAVY)}${B(160, 204, 'すす：はやい みちでは 50パーセント', WHITE, 14)}${box(16, 213, 288, 1.500, '#6d86a0')}${B(160, 230, 'いっさんかたんそ', GOLD, 13)}${B(160, 247, '100まんの うち 100まで', WHITE, 14)}`);

  // ---------- ながい むきに ながす ----------
  add('tn-jf-longitudinal', '320 236', 'しゃどうそのものをくうきのとおりみちにして、トンネルのながいむきにくうきをながす。じゅうりゅうかんき', `
    ${bg(236, '#cfe5ea')}${cloud(34, 36, 0.7)}${sun(292, 30, 12)}${mt('M14 196Q40 60 130 22Q190 6 236 50Q290 100 306 196Z', '#8cc17f')}${mt('M160 14Q206 12 236 50Q290 100 306 196H280Q268 80 160 14Z', '#76ab6c')}${tree(108, 40, 0.9)}${tree(172, 36, 0.8)}${tree(232, 56, 0.9)}
    ${mt('M34 92Q100 66 160 76T284 92V200H34Z', '#a88863')}${rock([[70, 90, 6], [150, 86, 6], [234, 92, 6]], '#7d6040', 0.8)}${box(0, 186, 320, 14, '#a9cf95')}
    ${inn(104, 172, 196, 30, 262)}${box(0, 172, 30, 24, '#77828a')}${box(292, 172, 28, 24, '#77828a')}${mt('M22 94H34V196H22ZM288 94H300V196H288Z', '#e3e6e3')}${mt('M30 94H34V196H30ZM296 94H300V196H296Z', '#b9c0bf')}
    ${fan(82, 126, 0.52, 14)}${fan(206, 126, 0.52, 14)}${jet(106, 126, 40, 0.8)}${jet(230, 126, 40, 0.8)}
    ${[[40, 78], [102, 140], [166, 204], [230, 268]].map(([a, b]) => going(a, 151, b, 151, AIR, 6)).join('')}${going(288, 151, 314, 151, AIR, 6)}
    ${car(74, 186, 0.6, RC, RD)}${car(176, 186, 0.6, BC, BD)}${car(258, 186, 0.6, YC, YD)}
    ${tg(36, 82, 'いりぐち', 27, 104, 12.5)}${tg(288, 82, 'でぐち', 294, 104, 12.5)}
    ${band(236, 198, 'ながい むきに ながす', NAVY, 17)}`);

  // ---------- まわりの くうきも ひっぱる ----------
  add('tn-jf-jet', '320 236', 'ジェットファンはびょうそく30メートルをこえるはやいかぜをふきだし、そのいきおいでまわりのくうきをひっぱる', `
    ${bg(236, '#66747c')}${inn(0, 176, 200)}${fan(76, 74, 1.35, 30)}
    ${mt('M130 54L304 36V112L130 94Z', '#a9d6ea').replace('/>', ' opacity=".28"/>')}<path d="M136 62Q180 54 224 58T284 52M136 74H290M136 86Q180 94 224 90T284 96" stroke="#e4f5fb" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M284 62L306 74L284 86Z" fill="#e4f5fb"/>
    ${[[26, 150, 98, 122], [104, 154, 172, 116], [180, 158, 246, 120]].map(([a, b, c, d]) => `<path d="M${a} ${b}Q${a + 40} ${b} ${c - 8} ${d + 7}" stroke="${GOLD}" stroke-width="6" fill="none" stroke-linecap="round"/><path transform="translate(${c} ${d}) rotate(-38)" d="M2 0L-13 -9V9Z" fill="${GOLD}"/>`).join('')}
    ${tg(212, 22, 'びょうそく 30メートルを こえる', 212, 57, 12.5)}${tg(262, 166, 'まわりの くうき', 214, 150, 12.5)}
    ${car(56, 190, 0.7, RC, RD)}${car(180, 190, 0.7, BC, BD)}
    ${band(236, 196, 'まわりの くうきも ひっぱる', NAVY, 17)}`);

  // ---------- おおきさと おもさ ----------
  add('tn-jf-size', '320 262', 'ひろしまのれいでは、くちのちょっけい1030ミリ、ふきだすかぜのへいきんのはやさびょうそく35メートルいじょう、おもさ950キロいか', `
    ${bg(262, '#66747c')}${inn(0, 182, 206)}${fan(192, 84, 1.9, 23)}${jet(276, 84, 28, 1.1)}
    <path d="M104 58V110M98 58H110M98 110H110" stroke="${GOLD}" stroke-width="2.500"/>
    <path d="M30 150L68 176M68 150L30 176M24 150H74" stroke="#e0b040" stroke-width="4"/>${box(20, 146, 58, 6, '#e0b040')}<path d="M22 146V112H34M76 146V112H66M22 130H76" stroke="#b98d2c" stroke-width="3" fill="none"/>${box(18, 174, 62, 14, '#5f97c4')}<circle cx="30" cy="190" r="6" fill="${INK}"/><circle cx="68" cy="190" r="6" fill="${INK}"/>
    ${person(48, 146, 2.3, { top: '#e09d62', bottom: '#4f6f8c' })}${at(48, 146, 0, 2.3, '<path d="M-9.500 -34Q-9 -43 0 -43T9.500 -34Z" fill="#fbf6ea"/><path d="M-10.500 -35H10.500V-33H-10.500Z" fill="#d5dadb"/>')}
    <path d="M22 130H76" stroke="#b98d2c" stroke-width="3"/>
    ${tg(48, 24, 'おとな', null, null, 13)}${tg(150, 136, 'ちょっけい 1030ミリ', 104, 100, 13)}${tg(232, 160, 'おもさ 950キロ いか', 216, 104, 13)}
    ${box(0, 204, 320, 58, NAVY)}${B(160, 225, 'かぜは びょうそく 35メートル いじょう', WHITE, 14.5)}${B(160, 248, 'ひろしまの れい', GOLD, 14)}`);

  // ---------- まを あける ----------
  add('tn-jf-spacing', '320 220', 'ファンどうしはまをあけてならべる。くちのちょっけい1000ミリなら140メートルほどはなす', `
    ${bg(220, '#66747c')}${mt('M0 0H320V20H0Z', '#a88863')}${rock([[70, 10, 6], [190, 11, 7], [286, 9, 5]], '#7d6040', 0.8)}${inn(18, 146, 182)}<path d="M0 164H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="14 10"/>
    ${fan(56, 54, 0.7, 16)}${fan(256, 54, 0.7, 16)}${jet(88, 54, 34, 0.9)}${jet(287, 54, 22, 0.9)}
    <path d="M56 72V102M256 72V102" stroke="${GOLD}" stroke-width="2" stroke-dasharray="4 3"/>${going(92, 94, 58, 94, GOLD, 4)}${going(220, 94, 254, 94, GOLD, 4)}${B(156, 100, 'やく 140メートル', GOLD, 15)}
    ${[[34, RC, RD], [104, BC, BD], [182, YC, YD], [252, '#7fa88a', '#5f8a6c']].map(([x, c, d], i) => car(x, i % 2 ? 176 : 158, 0.42, c, d)).join('')}
    ${tg(160, 126, 'ちょっけい 1000ミリの ファン', null, null, 12.5)}
    ${band(220, 180, 'まを あけて ならべる', NAVY, 17)}`);

  // ---------- つるす だけ ----------
  {
    const coin = (x, y, n) => [...Array(n)].map((_, i) => `<ellipse cx="${x}" cy="${y - i * 5}" rx="10" ry="4" fill="#b98d2c"/><ellipse cx="${x}" cy="${y - 2 - i * 5}" rx="10" ry="4" fill="#f0cf73"/>`).join('');
    add('tn-jf-cheap', '320 262', 'ダクトやかんきじょがいらないので、せつびのおかねがやすく、あとからたすこともできる', `
    ${bg(262, '#cfe5ea')}${mt('M0 60Q60 30 110 40T160 48V80H0Z', '#8cc17f')}${mt('M160 66Q220 50 320 60V80H160Z', '#8cc17f')}${tree(28, 50, 0.7)}${tree(124, 42, 0.7)}${box(0, 74, 320, 130, '#a88863')}
    ${inn(92, 170, 190, 0, 160)}${fan(46, 118, 0.62, 10)}<g opacity=".55">${fan(118, 118, 0.62, 10)}</g><rect x="87" y="103" width="62" height="29" rx="5" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="148" cy="104" r="8" fill="${RED}"/><path d="M144 104H152M148 100V108" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${car(44, 182, 0.6, RC, RD)}${tg(103, 150, 'あとから たせる', 118, 126, 12)}
    <g transform="translate(160 0)">${box(94, 24, 58, 46, '#dcd6c6')}${box(138, 24, 14, 46, '#b9b2a0')}${box(90, 18, 66, 8, '#8d9ca4')}${[34, 44, 54].map(y => box(100, y, 32, 5, '#6f7f88')).join('')}
    ${inn(118, 170, 190, 0, 160)}${box(0, 92, 160, 26, '#b7c3c8')}${box(0, 92, 160, 6, '#dfe6e8')}${box(0, 112, 160, 6, '#8d9ca4')}${box(108, 68, 28, 28, '#b7c3c8')}${box(108, 68, 7, 28, '#dfe6e8')}${box(129, 68, 7, 28, '#8d9ca4')}<path d="M30 98v14M62 98v14M94 98v14M126 98v14" stroke="#8d9ca4" stroke-width="2"/>${[22, 54, 86, 118, 146].map(x => box(x - 6, 116, 12, 4, '#36424a')).join('')}
    ${car(56, 182, 0.6, BC, BD)}${tg(44, 74, 'ダクト', 48, 104, 12.5)}${tg(46, 32, 'かんきじょ', 98, 40, 12.5)}</g>
    ${tg(60, 74, 'つるす だけ', 46, 116, 12.5)}${box(158.500, 0, 3, 190, WHITE)}
    ${box(0, 188, 160, 36, '#e3d3b4')}${box(160, 188, 160, 36, '#d6c39c')}${coin(80, 214, 2)}${[196, 224, 252, 280].map((x, i) => coin(x, 216, [4, 5, 5, 4][i])).join('')}
    ${cap2(262, 224, 'おかねが やすい', 'おおがかり', NAVY, BROWN, 16)}`);
  }

  // ---------- ピストン ----------
  add('tn-jf-piston', '320 256', 'くるまがはしると、まわりのくうきをまえへおす。ちゅうしゃきのピストンのようなのでピストンさよう', `
    ${bg(256, '#dbe6e6')}${mt('M0 0H320V14H0Z', '#a88863')}${inn(12, 92, 116)}${car(54, 106, 1, RC, RD)}${car(152, 106, 1, BC, BD)}
    ${[[88, 43], [88, 62], [186, 36], [186, 56]].map(([x, y]) => `<path d="M${x} ${y}q8 8 0 16" stroke="${AIR}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}${going(206, 42, 252, 42, AIR, 6)}${going(206, 64, 252, 64, AIR, 6)}${going(268, 53, 312, 53, AIR, 6)}
    ${tg(92, 30, 'くるまが くうきを おす', null, null, 13)}
    ${box(0, 116, 320, 102, '#e3d3b4')}${box(0, 200, 320, 18, '#c99a66')}${shadow(150, 203, 100, 4)}
    <rect x="24" y="140" width="10" height="44" rx="4" fill="#5f97c4"/>${box(34, 157, 76, 10, '#8bbad6')}${box(34, 163, 76, 4, '#5f97c4')}<rect x="90" y="134" width="8" height="56" rx="3" fill="#b5ccd5"/>
    <path d="M96 140H226Q234 141 236 154H252V170H236Q234 183 226 184H96Z" fill="#fbfdfd" opacity=".8"/><path d="M96 142H226V148H96Z" fill="${WHITE}"/>${box(110, 142, 16, 40, '#4a555b')}${box(110, 142, 16, 7, '#6b7880')}<path d="M150 184v-8M170 184v-8M190 184v-8M210 184v-8" stroke="#8fa3ad" stroke-width="2"/>
    ${[138, 180].map(x => going(x, 162, x + 34, 162, '#5b9bc4', 6)).join('')}${going(258, 162, 306, 162, '#5b9bc4', 7)}${going(4, 162, 22, 162, RED, 6)}
    ${tg(118, 128, 'ピストン', 118, 158, 13)}${tg(238, 200, 'ちゅうしゃき', 212, 180, 13)}
    ${band(256, 218, 'ピストンさよう', NAVY, 17)}`);

  // ---------- きかいが いるか ----------
  {
    const row = (y, two, w, s, a) => `<path d="${hs(56, y + 58, 42, 14)}" fill="#e3e6e3"/><path d="${hs(56, y + 58, 37, 14)}" fill="#57636b"/><path d="${hs(56, y + 44, 16, 6)}" fill="#8a979e"/>` + mt(`M42 ${y + 44}H70L93 ${y + 58}H19Z`, '#4a555b') + `<path d="M56 ${y + 46}V${y + 58}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>` + carF(39, y + 57, 0.62, RC, RD, true) + carF(73, y + 57, 0.62, BC, BD, !two) + `<rect x="116" y="${y + 24}" width="192" height="30" rx="4" fill="#b7ab8c"/><rect x="116" y="${y + 24}" width="${w}" height="30" rx="4" fill="${two ? '#d9793f' : '#d9793f'}"/><path d="M122 ${y + 39}H${116 + w - 4}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="8 6" opacity=".7"/>` + `<path d="M${116 + w} ${y + 18}V${y + 60}" stroke="${INK}" stroke-width="2"/>` + B(212, y + 14, a, INK, 14.5) + (two ? B(128, y + 74, s, INK, 14).replace('middle', 'start') : B(308, y + 74, s, INK, 14).replace('middle', 'end'));
    add('tn-jf-need', '320 256', 'かんきのせつびがいるかは、ながさかける1じかんのくるまのかずでだいたいきまる。むかいあうトンネルは1000、いっぽうつうこうは3000くらいをこえるとき', `
    ${bg(256, '#e3d3b4')}${box(0, 0, 320, 36, NAVY)}${B(160, 23.500, 'ながさ（キロ）× 1じかんの だいすう', WHITE, 15)}
    ${mt('M0 36H108V128H0Z', '#8cc17f')}${mt('M0 128H108V220H0Z', '#9cc98e')}${row(46, 1, 64, '1000くらい', 'むかいあう')}${box(0, 128, 320, 2, WHITE)}${row(140, 0, 192, '3000くらい', 'いっぽうつうこう')}
    ${band(256, 220, 'これを こえると きかいで かんき', NAVY, 16)}`);
  }

  // ---------- ふたつの やりかた ----------
  add('tn-jf-types', '320 264', 'じゅうりゅうしきはしゃどうをとおりみちにしてながいむきにながす。おうりゅうしきはおくるくだとすうくだをつけ、しゃどうをよこぎるようにながす', `
    ${bg(264, '#a88863')}${box(0, 0, 320, 28, NAVY)}${B(160, 20, 'じゅうりゅうしき：ながい むきに', WHITE, 15)}
    ${inn(28, 100, 118)}${fan(48, 52, 0.55, 14)}${fan(206, 52, 0.55, 14)}${jet(74, 52, 34, 0.85)}${jet(232, 52, 34, 0.85)}${[[16, 74], [96, 154], [176, 234], [256, 310]].map(([a, b]) => going(a, 80, b, 80, AIR, 6)).join('')}${car(140, 111, 0.55, RC, RD)}${car(260, 111, 0.55, YC, YD)}
    ${box(0, 118, 320, 28, BROWN)}${B(160, 138, 'おうりゅうしき：よこぎって', WHITE, 15)}
    ${box(0, 146, 320, 26, '#b7c3c8')}${box(0, 146, 320, 5, '#dfe6e8')}${inn(170, 222, 236)}${box(0, 236, 320, 28, '#b7c3c8')}${box(0, 236, 320, 5, '#8d9ca4')}${box(0, 259, 320, 5, '#8d9ca4')}
    ${[26, 86, 146, 206, 266].map(x => box(x - 9, 168, 18, 9, '#36424a') + box(x - 9, 220, 18, 17, '#36424a')).join('')}${car(56, 231, 0.55, BC, BD)}${car(236, 231, 0.55, '#7fa88a', '#5f8a6c')}${[26, 86, 146, 206, 266].map(x => going(x, 242, x, 164, AIR, 6)).join('')}
    ${tg(56, 159, 'すう くだ', null, null, 13)}${tg(56, 251, 'おくる くだ', null, null, 13)}${going(184, 158, 250, 158, '#5b9bc4', 5)}${going(120, 252, 186, 252, '#5b9bc4', 5)}`);

  // ---------- かんえつの たてこう ----------
  add('tn-jf-shaft', '320 268', 'ながさやく11キロのかんえつトンネルには、たかさ180メートルのたてこうとちかのかんきじょがある。600だんのかいだん', `
    ${bg(268, '#cfe5ea')}${cloud(46, 28, 0.8)}${mt('M0 196Q30 110 84 80Q110 28 158 22Q212 26 236 84Q290 120 320 190V236H0Z', '#8cc17f')}${mt('M0 214Q50 128 96 100Q124 48 158 46Q196 48 224 100Q276 134 320 210V236H0Z', '#a88863')}${mt('M158 46Q196 48 224 100Q276 134 320 210V236H236Q220 100 158 46Z', '#997a56')}${rock([[70, 160, 7], [96, 132, 6], [250, 184, 7], [104, 182, 6]], '#7d6040', 0.8)}
    ${mt('M136 52V28Q136 24 140 24H176Q180 24 180 28V52Z', '#dcd6c6')}${box(170, 24, 10, 28, '#b9b2a0')}${box(142, 30, 24, 4, '#6f7f88')}${box(142, 38, 24, 4, '#6f7f88')}
    ${box(138, 50, 40, 132, '#c9cfcf')}${box(142, 50, 32, 132, '#4a555b')}<path d="M144 58${[...Array(9)].map((_, i) => `L${i % 2 ? 145 : 171} ${58 + (i + 1) * 13.5}`).join('')}" stroke="${GOLD}" stroke-width="3.500" fill="none" stroke-linejoin="round"/>
    ${box(108, 172, 100, 32, '#c9cfcf')}${box(112, 176, 92, 26, '#7a8890')}${fanF(128, 189, 11)}${fanF(156, 189, 11)}${fanF(184, 189, 11)}
    ${box(0, 204, 320, 28, '#c9cfcf')}${box(0, 208, 320, 24, '#57636b')}${box(0, 224, 320, 8, '#3f4a50')}${box(148, 200, 16, 9, '#57636b')}${[24, 76, 214, 280].map((x, i) => car(x, 230, 0.36, [RC, BC, YC, WHITE][i], [RD, BD, YD, '#cfd9dc'][i])).join('')}
    <path d="M190 52V172M184 52H196M184 172H196" stroke="${WHITE}" stroke-width="2.500"/>
    ${tg(48, 62, 'たてこう', 141, 78, 13.5)}${tg(255, 88, 'たかさ 180メートル', 190, 112, 12)}${tg(67, 114, '600だんの かいだん', 156, 118, 11.6)}${tg(256, 158, 'ちかの かんきじょ', 200, 182, 12)}
    ${band(268, 230, 'かんえつ トンネル やく 11キロ', NAVY, 16.5)}`);

  // ---------- 13だいから 0だいへ ----------
  {
    const Y = [43, 71, 99, 127], N = [4, 3, 3, 3];
    const pane = (x, c, d) => box(x, 28, 160, 162, c) + Y.map(y => box(x, y - 13, 160, 4, '#c9cfcf') + '').join('');
    add('tn-jf-13to0', '320 268', 'くにのしさんでは、ながさ3000メートル・1にち1まんだいのトンネルにいるジェットファンは、2001ねんごろのせっけいで13だい、2013ねんいこうは0だい', `
    ${bg(268, '#66747c')}${pane(0, '#5d6a72', '#4d585e')}${pane(160, '#8a9aa2', '#6f7f88')}
    ${Y.map((y, r) => [...Array(N[r])].map((_, i) => fan(n1((N[r] === 4 ? 22 : 27) + i * (N[r] === 4 ? 37 : 52)), y + 3, 0.38, 16)).join('')).join('')}
    ${box(0, 172, 320, 20, '#4d585e')}${puff(70, 182, 0.55, 0.8)}${car(116, 188, 0.85, '#a5795a', '#80583c')}${car(242, 188, 0.85, '#7fc0a0', '#569a7a')}<path d="M286 160l2.500 6l6 2.500l-6 2.500l-2.500 6l-2.500 -6l-6 -2.500l6 -2.500zM196 156l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z" fill="${WHITE}"/>
    ${box(158.500, 0, 3, 192, WHITE)}<circle cx="160" cy="156" r="14" fill="${WHITE}"/>${going(151, 156, 170, 156, RED, 6)}
    ${box(0, 0, 160, 28, BROWN)}${box(160, 0, 160, 28, NAVY)}${B(80, 19.500, '2001ねんごろ', WHITE, 14.5)}${B(240, 19.500, '2013ねん いこう', WHITE, 14.5)}
    ${tg(41, 156, '13だい', null, null, 18).replace('height="20"', 'height="26"').replace('y="146"', 'y="143"')}${tg(240, 90, '0だい', null, null, 22).replace('height="20"', 'height="30"').replace('y="80"', 'y="75"').replace('rx="10"', 'rx="13"')}
    ${box(0, 190, 320, 78, NAVY)}${B(160, 212, 'くるまの はいきガスが きれいに なった', WHITE, 14.5)}${B(160, 236, 'ながさ 3000メートル', GOLD, 13.5)}${B(160, 256, '1にち 1まんだいの トンネルで', GOLD, 13.5)}`);
  }

  // ---------- かじの とき ----------
  {
    const w = (x, y, s, t, h, l) => kid(x, n1(y - 19 * s), s, { flip: -1, top: t, hair: h, long: l, legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 8], [-8, 16]], armN: [[0, -13], [5, -8], [8, -4]], armF: [[0, -13], [-5, -7], [-6, -2]] });
    add('tn-jf-fire', '320 254', 'かじのときは、ファンをとめるか、かさいようのうんてんにかえる。けむりをてんじょうのちかくにとどめ、ひとがしたをとおってにげやすくする', `
    ${bg(254, '#66747c')}${inn(0, 176, 216)}${box(0, 96, 320, 78, '#93a0a6')}${fan(58, 46, 0.95, 20)}
    <path d="M320 8H132Q96 12 104 28Q92 40 112 48Q130 60 150 50Q168 62 190 52Q206 66 226 56Q236 70 244 84L250 128H282L290 84Q300 66 320 62Z" fill="#b3b1a8" opacity=".9"/><path d="M320 8H150Q136 20 160 26T214 24T262 36T320 30Z" fill="#cbc9c0" opacity=".9"/>
    ${car(268, 188, 1.05, '#8fa3ad', '#6f7f88', -1)}<path d="M246 156Q240 144 250 134Q252 142 258 140Q258 130 266 124Q268 134 274 138Q284 148 276 156Z" fill="#e0793f"/><path d="M254 156Q250 148 258 142Q264 146 266 140Q274 150 268 156Z" fill="#f6d36b"/>
    ${box(12, 107, 52, 71, '#dfe6e8')}${box(17, 112, 42, 66, '#3f9a68')}${box(38, 112, 1.500, 66, '#2f7f54')}<circle cx="43" cy="146" r="2.500" fill="${WHITE}"/><rect x="10" y="84" width="56" height="20" rx="3" fill="#2f8f5b"/>${B(38, 98.500, 'でぐち', WHITE, 13)}
    ${shadow(146, 202, 70, 4)}${w(100, 202, 1.25, '#5f97c4', '#5a4334')}${w(142, 204, 1.25, '#e58f86', '#6b4a35', true)}${w(184, 202, 1.25, '#5f9f7f', '#3f3a36')}${going(116, 126, 76, 126, '#f2c230', 7)}
    <circle cx="96" cy="26" r="10" fill="#d9503f"/><path d="M92 22L100 30M100 22L92 30" stroke="${WHITE}" stroke-width="2.800" stroke-linecap="round"/>
    ${tg(58, 71, 'ファンを とめる', 58, 52, 12.5)}${tg(206, 34, 'けむりは うえ', null, null, 14)}${tg(172, 108, 'ひとは したを にげる', null, null, 13)}
    ${band(254, 214, 'けむりを かきまぜない', NAVY, 17)}`);
  }

  // ---------- なんくみ あるかな ----------
  {
    const vx = 146, vy = 104, c = 1.4, K = [60, 34, 21, 13.5, 9, 6], [C, R] = GREY(K);
    const pr = (k, r) => [-1.3, 1.3].map(d => { const x = n1(vx + (c + d) * k), y = n1(vy - 3.6 * k), h = n1(k * 1.35); return `<path d="M${n1(x - k * 0.4)} ${n1(y - h)}V${y}M${n1(x + k * 0.4)} ${n1(y - h)}V${y}" stroke="#a3b0b6" stroke-width="${n1(k * 0.14)}"/>` + `<path d="M${n1(x - r)} ${y}L${n1(x - r * 0.72 - (x - vx) * 0.17)} ${n1(y + r * 0.7)}H${n1(x + r * 0.72 - (x - vx) * 0.17)}L${n1(x + r)} ${y}Z" fill="#6f7f88"/>` + fanF(x, y, r); }).join('');
    add('tn-look-jf-count', '320 270', 'ながいトンネルにはいったら、てんじょうをみて、ジェットファンがなんくみあるかかぞえる', `
    <clipPath id="tn-look-jf-count-c"><rect width="320" height="176"/></clipPath>${bg(270, '#4a555b')}<g clip-path="url(#tn-look-jf-count-c)">${box(0, 0, 320, 176, C[0])}${tube(vx, vy, K, C, R, c)}<path d="${sec(vx, vy, 6, c)}" fill="#3b454b"/>${edge(vx, vy, 60, 6, c)}${dash(vx, vy, [[52, 36], [27, 21], [16, 13]], c)}${carF(145, 131, 0.62, RC, RD, true)}
    <path d="${[26, 17, 11, 7.6].flatMap(k => [-4.4, 4.4].map(d => `M${n1(vx + (c + d) * k)} ${n1(vy - 1.6 * k)}L${n1(vx + (c + d) * k * 0.82)} ${n1(vy - 1.6 * k * 0.82)}`)).join('')}" stroke="#fff3bd" stroke-width="4" stroke-linecap="round"/>${pr(9.5, 9)}${pr(18.5, 18)}</g>
    <path d="M0 0H20L4 172H0ZM320 0H300L316 172H320Z" fill="#36424a"/><path d="M0 166Q160 146 320 166V230H0Z" fill="#4a555b"/><path d="M0 166Q160 146 320 166V173Q160 153 0 173Z" fill="#6b7880"/><circle cx="236" cy="190" r="27" fill="none" stroke="#2b3236" stroke-width="7"/>
    ${back(88, 266, 2.2, { top: YC, arm: [[-8.6, -13.5], [16, -43]] })}${back(236, 262, 2.2, { top: '#5f97c4', hair: '#3a3833', arm: [[-11, -30], [11, -30]] })}
    ${tg(54, 40, 'ファン', 134, 40, 13)}${box(0, 224, 320, 46, NAVY)}${B(160, 244, 'なんくみ あるかな？', WHITE, 16.5)}${T(160, 262, 'のって いる ひとが みる', 12.5, '#dfe9ee')}`);
  }

  // ---------- まわって いるかな ----------
  add('tn-look-jf-spin', '320 256', 'ファンはまわっているかな、とよそうしてから、つつのなかのはねがみえるかをみる', `
    ${bg(256, '#66747c')}${mt('M0 0H320V34Q160 6 0 34Z', '#4a555b')}${mt('M0 34Q160 6 320 34V41Q160 13 0 41Z', '#8a979e')}${box(0, 150, 320, 66, '#57636b')}
    <path d="M56 22V60M104 16V60M216 16V60M264 22V60" stroke="#a3b0b6" stroke-width="7"/>${[80, 240].map(x => mt(`M${x - 46} 84Q${x - 46} 128 ${x + (x < 160 ? 14 : -14)} 128T${x + 46} 84Z`, '#6f7f88')).join('')}${fanF(80, 82, 48)}${fanF(240, 82, 48, 1)}
    <path d="M184 74A58 58 0 0 1 200 40M296 90A58 58 0 0 1 280 124" stroke="${GOLD}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M208 33L203 46L194 37ZM272 131L277 118L286 127Z" fill="${GOLD}"/>
    ${tg(80, 148, 'はねが みえる？', null, null, 13.5)}${tg(240, 148, 'まわって ぼやける？', null, null, 13)}
    ${back(120, 238, 1.6, { top: '#e58f86', hair: '#6b4a35' })}${back(200, 238, 1.6, { top: '#5f9f7f', hair: '#3f3a36', arm: [[-8.6, -13.5], [13, -34]] })}${mt('M0 216V204Q0 198 8 198H312Q320 198 320 204V216Z', '#4f8f7f')}${mt('M0 204Q0 198 8 198H312Q320 198 320 204V206H0Z', '#73ab9b')}
    ${band(256, 214, 'よそう してから みる', NAVY, 17)}`);

  // ---------- しんかんせんと くうきの なみ ----------
  // (x, y) は はなの さきの した。みぎむき
  const train = (x, y, s) => at(x, y, 0, s, `<path d="M-190 -42H-60Q-22 -40 -4 -12Q2 -2 -6 0H-190Z" fill="#fffdf8"/><path d="M-190 -16H-7Q1 -2 -6 0H-190Z" fill="#dfe6e8"/><path d="M-190 -19H-10L-6 -13H-190Z" fill="#5f9f7f"/><path d="M-50 -38Q-36 -36 -26 -27H-46Q-51 -28 -52 -33Z" fill="#36424a"/><path d="${[...Array(9)].map((_, i) => `M${-72 - i * 14} -35h8v8h-8z`).join('')}" fill="#5d7f94"/><path d="M-100 0h34v6h-34zM-46 0h28v6h-28zM-170 0h34v6h-34z" fill="#54636b"/><circle cx="-13" cy="-9" r="2.300" fill="#f2cf6b"/>`);
  add('tn-sh-compress', '320 240', 'はやいれっしゃがトンネルにとびこむと、なかのくうきがいきなりおされて、あっしゅくされたくうきのなみができる', `
    ${bg(240, '#cfe5ea')}${cloud(42, 34, 0.9)}${mt('M0 130Q50 104 130 120V200H0Z', '#a9ccb0')}${mt('M96 190Q112 70 190 34Q250 8 320 24V200H96Z', '#8cc17f')}${tree(156, 58, 0.9)}${tree(222, 32, 0.7)}${tree(290, 30, 0.7)}${mt('M112 192V104Q170 66 320 60V200H112Z', '#a88863')}${rock([[296, 78, 7], [240, 186, 5]], '#7d6040', 0.7)}
    ${mt('M108 96H320V190H108Z', '#c9cfcf')}${mt('M108 104H320V184H108Z', '#57636b')}${mt('M108 146H320V184H108Z', '#65727a')}
    ${mt('M176 104H262Q276 144 262 176H176Z', '#5b9bc4').replace('/>', ' opacity=".45"/>')}<path d="${[[190, 7], [199, 6], [209, 5], [221, 4], [235, 3]].map(([x]) => `M${x} 108Q${x + 13} 142 ${x} 174`).join('')}" stroke="#bfe4f3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M254 108Q268 142 254 174" stroke="#bfe4f3" stroke-width="3" fill="none" stroke-linecap="round"/>${going(272, 142, 310, 142, '#bfe4f3', 7)}
    ${mt('M96 90H112V190H96Z', '#e3e6e3')}${mt('M106 90H112V190H106Z', '#b9c0bf')}${box(0, 182, 320, 6, '#8d9ca4')}${box(0, 188, 320, 16, '#d9d5c9')}<clipPath id="tn-sh-compress-c"><path d="M0 0H98V190H0ZM112 0H320V190H112Z"/></clipPath><g clip-path="url(#tn-sh-compress-c)">${train(178, 176, 1.12)}</g><path d="M8 116H54M24 104H70" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
    ${B(206, 90, 'ぎゅっ！', WHITE, 21)}${tg(268, 52, 'くうきの なみ', 257, 126, 13)}
    ${band(240, 202, 'くうきが いきなり おされる', NAVY, 17)}`);

  add('tn-sh-travel', '320 244', 'このなみはおとのはやさででぐちへはしる。ほとんどははねかえるが、ごくいちぶがそとへとびだす。びきあつは', `
    ${bg(244, '#cfe5ea')}${cloud(40, 30, 0.8)}${mt('M10 196Q40 74 130 30Q180 12 220 46Q256 84 262 196Z', '#8cc17f')}${mt('M164 28Q196 26 220 46Q256 84 262 196H236Q236 74 158 22Z', '#76ab6c')}${tree(108, 48, 0.9)}${tree(172, 36, 0.8)}${mt('M30 196V104Q130 66 256 104V196Z', '#a88863')}${rock([[90, 96, 5], [190, 98, 6]], '#7d6040', 0.7)}
    ${box(26, 112, 230, 72, '#c9cfcf')}${box(26, 118, 230, 60, '#57636b')}${box(26, 150, 230, 28, '#65727a')}${mt('M20 106H30V186H20ZM252 106H262V186H252Z', '#e3e6e3')}${mt('M27 106H30V186H27ZM259 106H262V186H259Z', '#b9c0bf')}
    ${box(0, 176, 320, 5, '#8d9ca4')}${box(0, 181, 320, 25, '#d9d5c9')}${mt('M266 206V181H320V206Z', '#a9cf95')}<clipPath id="tn-sh-travel-c"><path d="M0 0H20V190H0ZM30 0H252V190H30Z"/></clipPath><g clip-path="url(#tn-sh-travel-c)">${train(76, 172, 0.66)}</g>
    <path d="M142 124Q154 148 142 172M151 124Q163 148 151 172M160 124Q172 148 160 172" stroke="#bfe4f3" stroke-width="4" fill="none" stroke-linecap="round"/>${going(96, 134, 136, 134, '#bfe4f3', 6)}${going(174, 134, 244, 134, '#bfe4f3', 6)}${going(246, 160, 178, 160, GOLD, 9)}
    <path d="M270 138Q277 148 270 158M279 134Q288 148 279 162" stroke="#d9503f" stroke-width="3" fill="none" stroke-linecap="round"/>${going(290, 148, 308, 148, '#d9503f', 4)}
    ${tg(94, 90, 'おとの はやさ', 150, 128, 13)}${tg(194, 90, 'はねかえる', 214, 160, 13)}${tg(276, 92, 'すこし でる', 283, 143, 12)}${tg(276, 68, 'びきあつは', null, null, 12)}
    ${band(244, 204, 'ほとんど はねかえり、すこし でる', NAVY, 16.5)}`);
})();
