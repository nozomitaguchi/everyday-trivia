// 場面の図 まちのなか その16（エレベーターの やちん・ことば・かがみ）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, plant, drop, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const n1 = v => +v.toFixed(1);
  const going = (x1, y1, x2, y2, c = '#e09d62', w = 5, dash = '') => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1); return `<g transform="translate(${n1(x2)} ${n1(y2)}) rotate(${n1(a)})"><path d="M${n1(-L)} 0H${n1(-w * 1.6)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><path d="M0 0L${n1(-w * 2)} ${n1(-w * 1.3)}V${n1(w * 1.3)}Z" fill="${c}"/></g>`; };
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const back = (x, y, s, o = {}) => `${shadow(x, y, 10 * s, 2 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -31Q-9.500 -41 0 -41T9 -31Q9 -24 5 -22.500H-5Q-9 -24 -9 -31Z" fill="${o.hair || '#5a4334'}"/><path d="M-5 -38Q-1 -40 3 -39" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;
  const wave = (x, y, d, c = '#8f78c0', s = 1) => `<path transform="translate(${x} ${y}) scale(${d * s} ${s})" d="M0 -5Q5 0 0 5M6 -10Q15 0 6 10M12 -15Q25 0 12 15" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const cage = (x, y, w, h, p = '') => `<path d="M${x + w / 2 - 9} ${y}l5 -8h8l5 8z" fill="#3a4348"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c47f45"/><rect x="${x}" y="${y}" width="${w - 4}" height="${h - 4}" rx="4" fill="#d9995f"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 11}" fill="#fbeecb"/><path d="M${x + 5} ${y + h - 9}h${w - 10}v3h-${w - 10}z" fill="#b0835a"/>${p}`;
  const hall = (h, y, wall, dark, floor) => `${bg(h, wall)}<rect y="${y - 9}" width="320" height="9" fill="${dark}"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/>`;
  const ng = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d0533f" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
  const ok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8f6b" stroke="${WHITE}" stroke-width="2"/><path d="M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4}l${r * 0.6} ${-r * 0.75}" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STEEL = ['#bcc7cc', '#d3dbde', '#93a1a8'];
  // しょうめんから みた でいりぐち。x は まんなか、y は ゆか、g は あいている はば。inn は かごの なか
  const ent = (x, y, w, h, g, inn = '', o = {}) => {
    const { d = STEEL, shoe = '', mid = 0 } = o, l = x - w / 2, r = x + w / 2, p = (w - g) / 2;
    const leaf = (a, b, c, s) => `<rect x="${n1(a)}" y="${y - h}" width="${n1(b)}" height="${h}" fill="${c[0]}"/><rect x="${n1(a)}" y="${y - h}" width="${n1(b * 0.35)}" height="${h}" fill="${c[1]}"/><rect x="${n1(s > 0 ? a + b - 2.4 : a)}" y="${y - h}" width="2.400" height="${h}" fill="${c[2]}"/>`;
    const D = ['#d9995f', '#e7b482', '#b0713f'];
    return `<rect x="${l - 9}" y="${y - h - 9}" width="${w + 18}" height="${h + 9}" fill="#74848c"/><path d="M${l - 9} ${y}V${y - h - 9}H${r + 9}L${r + 4} ${y - h - 4}H${l - 4}V${y}Z" fill="#9aa8af"/><rect x="${l}" y="${y - h}" width="${w}" height="${h}" fill="#efd9a8"/><path d="M${l + 9} ${y - h + 8}H${r - 9}V${y - 13}H${l + 9}Z" fill="#fbeecb"/><path d="M${l} ${y}L${l + 9} ${y - 13}H${r - 9}L${r} ${y}Z" fill="#b0835a"/><path d="M${l + 9} ${y - h * 0.42}H${r - 9}" stroke="#c4a677" stroke-width="2.600"/>${inn}${mid ? leaf(l, p + mid, D, 1) + leaf(r - p - mid, p + mid, D, -1) : ''}${p > 0 ? leaf(l, p, d, 1) + leaf(r - p, p, d, -1) : ''}${shoe && `<path d="M${n1(l + p)} ${y - h}h4.500v${h}h-4.500zM${n1(r - p - 4.5)} ${y - h}h4.500v${h}h-4.500z" fill="${shoe}"/>`}<rect x="${l - 9}" y="${y}" width="${w + 18}" height="6" fill="#8d9ca4"/><path d="M${l} ${y + 3}H${r}" stroke="#48555c" stroke-width="1.600"/>`;
  };
  const btn = (x, y) => `<rect x="${x - 6}" y="${y - 13}" width="12" height="26" rx="3" fill="#8d9ca4"/><rect x="${x - 6}" y="${y - 13}" width="10" height="26" rx="3" fill="#c3cdd1"/><path d="M${x - 4} ${y - 3}l3 -5l3 5zM${x - 4} ${y + 3}l3 5l3 -5z" fill="#5d6c75"/>`;
  const WOOD = ['#b98560', '#cf9f78', '#8a5a3e'], PUR = '#7d6aa8', OTI = '#7a5b45';
  const shaft = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#566570"/><rect x="${x + 6}" y="${y}" width="${w - 12}" height="${h}" fill="#6f7e88"/><path d="M${x + 10} ${y}h5v${h}h-5zM${x + w - 15} ${y}h5v${h}h-5z" fill="#98a5ac"/>`;
  const at = (x, y, s, p) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${p}</g>`;
  const clip = (id, x, y, w, h, p, rx = 0) => `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath><g transform="translate(${x} ${y})"><g clip-path="url(#${id})">${p}</g></g>`;
  const post = (x, y1, y2, w = 12) => `<path d="M${x - w / 2} ${y1}h${w}V${y2}h${-w}z" fill="#8a6449"/><path d="M${x - w / 2} ${y1}h${n1(w / 3)}V${y2}h${n1(-w / 3)}z" fill="#a97f5f"/>`;
  const brick = (x1, x2, y1, y2, c = '#cfa983', d = '#bd9370', h = 22) => { let p = '', i = 0; for (let y = y1; y < y2; y += h, i++) { p += `M${x1} ${y}H${x2}`; for (let x = x1 + (i % 2 ? 18 : 40); x < x2; x += 44) p += `M${x} ${y}V${Math.min(y + h, y2)}`; } return `<path d="M${x1} ${y1}H${x2}V${y2}H${x1}Z" fill="${c}"/><path d="${p}" stroke="${d}" stroke-width="1.400"/>`; };
  const barrel = (x, y, s = 1) => at(x, y, s, '<path d="M-10 -26q-5 13 0 26h20q5 -13 0 -26z" fill="#b0705a"/><path d="M-10 -26q-5 13 0 26h6q-4 -13 0 -26z" fill="#cb8d74"/><path d="M-12 -19h24M-12 -7h24" stroke="#5d6c75" stroke-width="2.500"/>');
  const crate = (x, y, w = 24) => `<path d="M${x} ${y - w}h${w}v${w}h${-w}z" fill="#cda06f"/><path d="M${x} ${y - w}l${w} ${w}M${x + w} ${y - w}l${-w} ${w}M${x + 1} ${y - w + 1}h${w - 2}v${w - 2}h${2 - w}z" stroke="#a97b55" stroke-width="2.200" fill="none"/>`;
  const C = (h, y, c, s, z = 14, t = '') => `<path d="M0 ${y}H320V${h}H0Z" fill="${c}"/>${B(160, n1((y + h) / 2 + z * 0.36), s, t, z)}`;
  const topP = (x, y, s, c, arm = '') => `<ellipse cx="${x + 2}" cy="${y + 4}" rx="${17 * s}" ry="${10 * s}" fill="#2a2924" opacity=".15"/>${arm}<ellipse cx="${x}" cy="${y}" rx="${16 * s}" ry="${8.5 * s}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${9 * s}" fill="#5a4334"/><path d="M${x - 5 * s} ${y - 4 * s}q${4 * s} ${-3.5 * s} ${8 * s} ${-1 * s}" stroke="#8a6a55" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const plate = (x, y, w, h, l, z = 13) => `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="5" fill="${INK}" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#a9b5ba"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="3" fill="#f4f7f7"/>${l.map((s, i) => T(x + w / 2, n1(y + h / 2 + z * 0.36 + (i - (l.length - 1) / 2) * (z + 5)), s, z, '', 'middle', 700)).join('')}`;
  const panel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-40" width="30" height="80" rx="4" fill="#8d9ca4"/><rect x="-15" y="-40" width="27" height="80" rx="4" fill="#c3cdd1"/><rect x="-10" y="-35" width="17" height="11" rx="2" fill="#36424a"/><path d="M-6 -14h0M4 -14h0M-6 -2h0M4 -2h0M-6 10h0M4 10h0" stroke="${WHITE}" stroke-width="8" stroke-linecap="round"/><circle cx="-1" cy="27" r="7.500" fill="#e5b844"/><path d="M-5 29.500q1.500 -1 1.500 -4a2.500 2.500 0 0 1 5 0q0 3 1.500 4z" fill="${INK}"/></g>`;
  const say = (x, y, w, h, tx, ty, l, z = 13) => `<path d="${tx < x - w / 2 ? `M${x - w / 2 + 6} ${y - 7}L${tx} ${ty}L${x - w / 2 + 6} ${y + 7}Z` : `M${x - 7} ${y + h / 2 - 2}L${tx} ${ty}L${x + 7} ${y + h / 2 - 2}Z`}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${WHITE}"/>${l.map((s, i) => T(x, n1(y + z * 0.36 + (i - (l.length - 1) / 2) * (z + 4)), s, z, '', 'middle', 700)).join('')}`;
  // くるまいす（よこから、f=1 で みぎむき）。(x, y) は ゆか
  const wcSide = (x, y, s, f = 1, o = {}) => `${shadow(x + 6 * f * s, y, 38 * s, 4 * s)}<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-8 -66H-18M-8 -66V-24H22L32 -6H42" stroke="#48555c" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${kid(7, -28, 1.35, { top: '#c9634e', bottom: '#4f6f8c', armN: [[0, -13], [2, -6], [7, -3]], legN: [[0, 0], [13, 0], [17, 14]], legF: [[0, 0], [12, 0], [15, 14]], ...o })}<circle cy="-20" r="20" fill="none" stroke="#2f3336" stroke-width="4"/><circle cy="-20" r="15.500" fill="none" stroke="#b7bdbf" stroke-width="1.800"/><path d="M0 -35V-5M-15 -20H15M-10.600 -30.600L10.600 -9.400M10.600 -30.600L-10.600 -9.400" stroke="#b7bdbf" stroke-width="1.200"/><circle cy="-20" r="4" fill="#48555c"/><circle cx="27" cy="-6" r="6" fill="#2f3336"/><circle cx="27" cy="-6" r="2.500" fill="#b7bdbf"/></g>`;
  const wheels2 = '<path d="M-14.500 -26V-2M14.500 -26V-2" stroke="#2f3336" stroke-width="4" stroke-linecap="round"/>';
  // まえから
  const wcFront = (x, y, s) => shadow(x, y, 19 * s, 3 * s) + at(x, y, s, `<path d="M-11 -44V-16M11 -44V-16" stroke="#48555c" stroke-width="2.400"/>${person(0, -13, 1, { legs: false, top: '#c9634e' })}<path d="M-12 -26H12V-21H-12Z" fill="#3f6b92"/><path d="M-4 -24V-7M4 -24V-7" stroke="#4f6f8c" stroke-width="6" stroke-linecap="round"/><path d="M-9 -4H9" stroke="#8d9ca4" stroke-width="2.500"/><path d="M-5.500 -5.500h3M2.500 -5.500h3" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${wheels2}`);
  // うしろから
  const wcBack = (x, y, s) => shadow(x, y, 19 * s, 3 * s) + at(x, y, s, `<path d="M-6 -14H6V-4H-6Z" fill="#4f6f8c"/>${person(0, -13, 1, { legs: false, top: '#c9634e' })}<path d="M-9 -44Q-9.500 -54 0 -54T9 -44Q9 -37 5 -35.500H-5Q-9 -37 -9 -44Z" fill="#5a4334"/><path d="M-5 -51Q-1 -53 3 -52" stroke="${WHITE}" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/><path d="M-10 -33H10V-17H-10Z" fill="#4f7fa8"/><path d="M-10 -23H10V-17H-10Z" fill="#3f6b92"/><path d="M-11 -38V-14M11 -38V-14" stroke="#c3cdd1" stroke-width="2.400"/><path d="M-11 -39V-36M11 -39V-36" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${wheels2}`);
  // うえから（うえむき）。はば 34、ながさ 58
  const wcTop = (x, y, s) => at(x, y, s, `<ellipse cx="2" cy="4" rx="19" ry="27" fill="#2a2924" opacity=".13"/><path d="M-7 -28H7V-20H-7Z" fill="#8d9ca4"/><path d="M-5 -2V-20M5 -2V-20" stroke="#4f6f8c" stroke-width="7" stroke-linecap="round"/><path d="M-5 -24v-3M5 -24v-3" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-13 -8H13V16H-13Z" fill="#3f6b92" opacity=".9"/><path d="M-5 -2V-14M5 -2V-14" stroke="#4f6f8c" stroke-width="7" stroke-linecap="round"/><ellipse cy="6" rx="12.500" ry="7" fill="#c9634e"/><path d="M-11 5L-12 -6M11 5L12 -6" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><circle cx="-12" cy="-8" r="2.600" fill="#f3cfae"/><circle cx="12" cy="-8" r="2.600" fill="#f3cfae"/><circle cy="4" r="8.500" fill="#5a4334"/><path d="M-5 0q4 -3.500 8 -1" stroke="#8a6a55" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-16.500 -9V20M16.500 -9V20" stroke="#2f3336" stroke-width="3.600" stroke-linecap="round"/><path d="M-11 16V26M11 16V26" stroke="#48555c" stroke-width="3" stroke-linecap="round"/>`);
  const GL = '#cfe6ee', GF = '#7d96a3';
  const glass = (x, y, w, h, p = '') => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="3" fill="${GF}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GL}"/>${p || `<path d="M${x + w * 0.15} ${y + h * 0.45}L${x + w * 0.55} ${y + h * 0.1}H${x + w * 0.8}L${x + w * 0.15} ${y + h * 0.7}Z" fill="${WHITE}" opacity=".75"/>`}`;
  const convex = (x, y, r) => `<circle cx="${x + 1}" cy="${y + 3}" r="${r}" fill="#2a2924" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${GF}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.82)}" fill="${GL}"/><path d="M${n1(x - r * 0.55)} ${n1(y + r * 0.1)}A${n1(r * 0.6)} ${n1(r * 0.6)} 0 0 1 ${n1(x + r * 0.1)} ${n1(y - r * 0.55)}" stroke="${WHITE}" stroke-width="${n1(r * 0.2)}" fill="none" stroke-linecap="round"/>`;
  // のぼる かいだん。(x1,y1) から (x2,y2) へ n だん
  const steps = (x1, y1, x2, y2, n, c = '#8a6449') => { const w = (x2 - x1) / n, h = (y1 - y2) / n; return `<path d="M${x1} ${y1}${`v${n1(-h)}h${n1(w)}`.repeat(n)}V${n1(y2 + h + 3)}L${n1(x1 + w)} ${y1}Z" fill="${c}"/>`; };
  const dim = (x1, y1, x2, y2, c) => { const v = x1 === x2; return `<path d="M${x1} ${y1}L${x2} ${y2}M${v ? `${x1 - 6} ${y1}h12M${x2 - 6} ${y2}h12` : `${x1} ${y1 - 6}v12M${x2} ${y2 - 6}v12`}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`; };
  const RED = '#b8503c', BLU = '#3f78a6';

  // ---------- やちん（まえ・あと） ----------
  {
    // 5かいだての だんめん。へや x84〜174、かいだんしつ x180〜238
    const FL = [36, 69, 102, 135, 168], house = (cols, well) => `<path d="M72 34L88 14H234L250 34Z" fill="#7d5a4c"/><path d="M88 14H234L237 18H85Z" fill="#9b7464"/><rect x="76" y="32" width="170" height="169" fill="#b57f64"/><rect x="240" y="32" width="6" height="169" fill="#96644c"/>${FL.map((y, i) => `<rect x="82" y="${y}" width="94" height="28" fill="${cols[i]}"/>`).join('')}${well}`;
    const bed = (x, y, c, w = 34) => `<path d="M${x} ${y - 12}h3v12h-3zM${x + w - 3} ${y - 8}h3v8h-3z" fill="#7b5a42"/><path d="M${x + 3} ${y - 7}h${w - 6}v5h-${w - 6}z" fill="${c}"/><path d="M${x + 3} ${y - 9}h8v4h-8z" fill="${WHITE}"/>`;
    const table = (x, y) => `<path d="M${x} ${y - 9}h20v3h-20zM${x + 3} ${y - 6}h2.500v6h-2.500zM${x + 14} ${y - 6}h2.500v6h-2.500z" fill="#8a6449"/>`;
    const sofa = (x, y, c, d) => `<path d="M${x} ${y - 14}q14 -5 28 0v11h-28z" fill="${c}"/><path d="M${x - 3} ${y - 9}h6v7h22v-7h6v9h-34z" fill="${d}"/>`;
    const pic = (x, y) => `<path d="M${x} ${y}h12v9h-12z" fill="#d9b44a"/><path d="M${x + 2} ${y + 2}h8v5h-8z" fill="#8fb58a"/>`;
    const cand = (x, y) => `<path d="M${x} ${y}v5M${x - 7} ${y + 8}q7 -6 14 0" stroke="#b8923a" stroke-width="1.800" fill="none"/><circle cx="${x - 7}" cy="${y + 7}" r="2.200" fill="#f7d774"/><circle cx="${x + 7}" cy="${y + 7}" r="2.200" fill="#f7d774"/><circle cx="${x}" cy="${y + 6}" r="2.200" fill="#f7d774"/>`;
    const mid = `${table(92, 130)}${person(124, 130, 0.56, { top: '#6a98bd' })}${bed(138, 130, '#8fb58a')}${bed(88, 163, '#c98f7e')}${person(134, 163, 0.56, { top: '#a893d3', long: true })}${table(150, 163)}`;
    const door = '<path d="M150 173h18v23h-18z" fill="#6b4c38"/><circle cx="164" cy="185" r="1.300" fill="#e5b844"/>';
    add('rent-before', '320 238', 'エレベーターができるまえは、かいだんがたいへんなので、いちばんうえのへやがいちばんやすかった', `
      ${bg(238, '#ecd6bd')}<path d="M0 200V104H26V84H58V200ZM320 200V92H286V120H264V200Z" fill="#d9b99c"/><path d="M8 118h9v12h-9zM36 100h9v12h-9zM8 144h9v12h-9zM36 126h9v12h-9zM297 108h9v12h-9zM297 134h9v12h-9zM275 134h8v12h-8z" fill="#eed8be"/>
      ${house(['#cbb8a0', '#ecdcc0', '#ecdcc0', '#ecdcc0', '#f6e6c4'], `<rect x="180" y="36" width="58" height="160" fill="#e8d3b0"/>${[0, 1, 2, 3].map(i => i % 2 ? steps(234, 196 - i * 33, 186, 163 - i * 33, 7) : steps(184, 196 - i * 33, 232, 163 - i * 33, 7)).join('')}<path d="M180 163h8M228 163h10M180 130h8M180 97h8M228 97h10M180 64h12" stroke="#8a6449" stroke-width="3"/>`)}
      <path d="M150 36L176 50V36Z" fill="#a89078"/>${bed(120, 64, '#a5a096', 32)}${sofa(94, 97, '#a9b7a0', '#8c9c84')}${bed(134, 97, '#6a98bd')}${mid}${cand(112, 169)}${sofa(92, 196, '#c9634e', '#a84c39')}${pic(130, 175)}${door}
      ${person(206, 77, 0.72, { top: '#5f9f7f', bottom: '#5a5f70', mouth: 'M-1.500 -26.800h3' })}${drop(197, 46, 2, -20)}<path d="M216 55q6 -4 9 0t8 -1M216 61q5 -2 8 1" stroke="${WHITE}" stroke-width="2.400" fill="none" stroke-linecap="round"/>${person(219, 173, 0.72, { top: '#e5b844', long: true })}
      <rect y="200" width="320" height="38" fill="#8f7a66"/><rect y="200" width="320" height="5" fill="#b8a48c"/>
      ${tag(36, 50, 'やすい', 100, 50, 14, RED)}${tag(284, 66, 'かいだん', 224, 121, 12)}${B(160, 226, 'かいだんで ふうふう', WHITE, 15)}`);
    add('rent-after', '320 238', 'エレベーターができると、においやおとからとおいうえのかいが、いちばんたかいへやになった', `
      ${bg(238, '#cfe3ea')}${cloud(34, 98, 0.8)}${cloud(288, 24, 0.7)}<path d="M0 200V148H30V164H62V200ZM320 200V140H290V158H262V200Z" fill="#b3cad1"/>
      ${house(['#fbeecb', '#f3e2c2', '#ecdcc0', '#ecdcc0', '#ddcdb2'], `${shaft(180, 58, 36, 160)}<path d="M209 36V48" stroke="#2c3337" stroke-width="3"/>${cage(191, 52, 36, 29, person(209, 77, 0.52, { top: '#5f9f7f', bottom: '#5a5f70' }))}`)}
      <path d="M82 36h10q0 14 -10 22zM176 36h-10q0 14 10 22z" fill="#c9634e"/>${cand(122, 37)}${sofa(98, 64, '#8f78c0', '#735ea3')}${person(148, 64, 0.56, { top: '#e09d62', long: true })}${pic(148, 73)}${sofa(98, 97, '#6a98bd', '#4f7fa8')}${bed(134, 97, '#e5b844')}${mid}${barrel(98, 196, 0.8)}${barrel(120, 196, 0.8)}${door}
      ${arrow(209, 112, 0, 54, '#f0b27a', 7)}
      <rect y="200" width="320" height="38" fill="#8f8a80"/><rect y="200" width="320" height="5" fill="#bdb7a8"/>
      <path d="M14 178h26l-3 22h-20z" fill="#74848c"/><path d="M14 178h9l1 22h-7z" fill="#98a5ac"/><path d="M12 174h30v5h-30z" fill="#5d6c75"/><path d="M20 168q-5 -6 0 -11t0 -11M31 168q-5 -6 0 -11t0 -11" stroke="#a08a3c" stroke-width="2.800" fill="none" stroke-linecap="round"/>
      <path d="M262 178h34l-4 14h-28z" fill="#a9754c"/><path d="M262 178h34v4h-34z" fill="#c9966b"/><circle cx="272" cy="193" r="8" fill="#5a4636"/><circle cx="272" cy="193" r="4.500" fill="#b0835a"/><circle cx="290" cy="193" r="8" fill="#5a4636"/><circle cx="290" cy="193" r="4.500" fill="#b0835a"/>${wave(301, 180, 1, RED, 0.75)}
      ${tag(36, 50, 'たかい', 92, 52, 14, RED)}${tag(30, 134, 'におい', null, null, 12)}${tag(294, 160, 'おと', null, null, 12)}${T(284, 62, 'においや', 12.5, '', 'middle', 700)}${T(284, 79, 'おとから', 12.5, '', 'middle', 700)}${T(284, 96, 'とおい', 12.5, '', 'middle', 700)}
      ${B(160, 226, 'エレベーターで らくらく', WHITE, 15)}`);
  }

  // ---------- あんないの いた ----------
  add('elev-look-directory', '320 230', 'たてもののあんないのいたで、いちばんうえのかいになにがあるかみてみよう', `
    ${hall(230, 180, '#e4e0d0', '#c9c2a8', '#b9a585')}<path d="M0 0H320V10H0Z" fill="#f6f3e6"/><path d="M0 230L70 180M120 230L140 180M240 230L218 180" stroke="#a8936f" stroke-width="1.600"/>
    ${ent(268, 180, 70, 112, 0)}${btn(222, 122)}
    <rect x="84" y="21" width="118" height="152" rx="6" fill="#2a2924" opacity=".15"/><rect x="80" y="16" width="118" height="152" rx="6" fill="#a97f5f"/><rect x="80" y="16" width="118" height="4" rx="2" fill="#c9a27c"/><rect x="87" y="23" width="104" height="138" fill="#36545f"/>
    <rect x="87" y="23" width="104" height="29" fill="#e5b844"/>${B(105, 43, '5F', INK, 14)}${B(152, 45, '？', RED, 21)}
    ${[4, 3, 2, 1].map((n, i) => `<path d="M91 ${52 + i * 27}h96" stroke="#5d7f8b" stroke-width="1.200"/>${B(105, 71 + i * 27, `${n}F`, WHITE, 14)}<rect x="126" y="${62 + i * 27}" width="${[52, 40, 56, 46][i]}" height="8" rx="3" fill="#a9c3cb"/>`).join('')}
    ${shadow(46, 212, 22, 3.5)}${kid(46, 176, 1.85, { top: '#c9634e', bottom: '#4f6f8c', head: -28, long: true, armN: [[0, -13], [9, -20], [15, -29]] })}
    ${B(198, 215, 'いちばん うえは なに？', '', 15)}`);

  // ---------- むかしと いまの いちばん うえ ----------
  add('elev-look-top-floor', '320 240', 'エレベーターができるまえは、いちばんうえのへやがいちばんやすかった。いまのたてもののいちばんうえにはなにがあるかな', `
    <path d="M0 0H160V240H0Z" fill="#ecd6bd"/><path d="M160 0H320V240H160Z" fill="#cfe3ea"/>${cloud(304, 70, 0.6)}<path d="M160 200V150H182V200ZM320 200V128H300V200Z" fill="#b3cad1"/><path d="M0 200V130H18V200ZM160 200V142H146V200Z" fill="#d9b99c"/>
    <path d="M12 50L26 34H134L148 50Z" fill="#7d5a4c"/><rect x="16" y="48" width="128" height="153" fill="#b57f64"/><rect x="138" y="48" width="6" height="153" fill="#96644c"/>
    ${[52, 89, 126, 163].map((y, i) => `<rect x="21" y="${y}" width="72" height="32" fill="${i ? '#ecdcc0' : '#cbb8a0'}"/>`).join('')}<rect x="97" y="52" width="41" height="143" fill="#e8d3b0"/>
    ${steps(100, 195, 134, 158, 6)}${steps(135, 158, 101, 121, 6)}${steps(100, 121, 134, 84, 6)}<path d="M97 158h6M130 158h8M97 121h6M130 121h8M97 84h6M130 84h8" stroke="#8a6449" stroke-width="3"/>
    ${person(116, 103, 0.62, { top: '#5f9f7f', mouth: 'M-1.500 -26.800h3' })}${drop(108, 78, 1.8, -20)}${person(38, 121, 0.66, { top: '#6a98bd' })}<path d="M56 110h26v3h-26zM59 113h3v8h-3zM76 113h3v8h-3z" fill="#8a6449"/>${person(76, 158, 0.66, { top: '#e09d62', long: true })}<path d="M28 146h28v4h-28zM28 140h3v18h-3zM53 146h3v12h-3z" fill="#8a6449"/><path d="M30 178q14 -5 28 0v13h-28z" fill="#c9634e"/><path d="M27 184h6v7h22v-7h6v11h-34z" fill="#a84c39"/>
    <rect x="186" y="40" width="112" height="161" fill="#5f8296"/><rect x="186" y="40" width="112" height="5" fill="#8fb0c0"/>${[49, 87, 125, 163].map((y, i) => `<rect x="191" y="${y}" width="66" height="33" fill="${i ? '#dcebef' : '#f7e3ad'}"/>`).join('')}
    <rect x="262" y="45" width="32" height="156" fill="#46555f"/><path d="M265 45v156M291 45v156" stroke="#98a5ac" stroke-width="2"/><path d="M278 45V92" stroke="#2c3337" stroke-width="2.500"/>${cage(266, 92, 24, 34, person(278, 121, 0.56, { top: '#c9634e' }))}${arrow(278, 138, 0, 32, '#f0b27a', 6)}
    ${person(208, 120, 0.66, { top: '#a893d3' })}<path d="M222 109h26v2.500h-26zM225 111h2.500v9h-2.500zM243 111h2.500v9h-2.500zM229 102h12v7h-12z" fill="#5d6c75"/>${person(240, 158, 0.66, { top: '#e5b844', long: true })}${plant(202, 158)}${plant(202, 196)}<path d="M220 163h20v33h-20z" fill="#7fa0b4"/><path d="M230 163v33" stroke="#dcebef" stroke-width="2"/>
    <rect y="200" width="320" height="40" fill="#8f8474"/><rect y="200" width="320" height="5" fill="#b8ab94"/><rect x="158.500" width="3" height="240" fill="${WHITE}"/>
    ${B(80, 23, 'むかし', '', 16)}${B(240, 23, 'いま', '', 16)}${T(57, 67, 'いちばん', 12.5, RED, 'middle', 700)}${T(57, 81, 'やすい', 12.5, RED, 'middle', 700)}${B(224, 75, '？', RED, 25)}
    ${B(80, 226, 'かいだん', WHITE, 14)}${B(240, 226, 'エレベーター', WHITE, 14)}`);

  // ---------- ラテンごの もと ----------
  {
    const col = (x) => `<rect x="${x - 13}" y="0" width="26" height="164" fill="#e9dfca"/><path d="M${x + 4} 0h9v164h-9z" fill="#d2c4a6"/><path d="M${x - 6} 0v164M${x} 0v164M${x + 6} 0v164" stroke="#d2c4a6" stroke-width="1.600"/><rect x="${x - 18}" y="160" width="36" height="10" fill="#dccfb2"/>`;
    const slab = (x, y, w, h, c = '#f4ecd9', d = '#cdbd9b') => `<rect x="${x}" y="${y + 4}" width="${w}" height="${h}" rx="4" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`;
    add('elw-latin', '320 248', 'ラテンごの「エーレウァーレ（もちあげる）」に「〜するもの」がついて「エーレウァートル（もちあげるもの）」。えいごのエレベーターになった', `
      ${bg(248, '#cfe0e4')}<path d="M0 150Q60 118 130 138T320 120V170H0Z" fill="#a9c3a4"/>${col(20)}${col(300)}<rect y="168" width="320" height="80" fill="#c9b48c"/><path d="M0 168H320V174H0Z" fill="#ded0b0"/>
      ${slab(38, 14, 112, 52)}${slab(178, 14, 104, 52)}${T(94, 36, 'エーレウァーレ', 13)}${B(94, 56, 'もちあげる', '', 14)}${T(230, 36, '〜トル', 13)}${B(230, 56, '〜する もの', '', 14)}${B(164, 48, '＋', RED, 20)}
      ${arrow(160, 104, 180, 22, '#e09d62', 9)}
      ${slab(68, 108, 184, 50, '#f2d27a', '#c39d44')}${T(160, 128, 'エーレウァートル', 14)}${B(160, 149, 'もちあげる もの', RED, 16)}
      ${shadow(42, 222, 17, 3)}${person(42, 221, 1.05, { top: '#f4ecd9', bottom: '#e0d3b8', arm: '<path d="M-6 -21.500L-11 -31L-10 -43M6 -21.500L11 -31L10 -43" stroke="#f3cfae" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}<path d="M22 154h40v22h-40z" fill="#8f9a9c"/><path d="M22 154h40v6h-40z" fill="#b5bec0"/>
      ${T(108, 200, 'ラテンご', 13.5, '', 'middle', 700)}${going(144, 196, 172, 196, '#a3532f', 5)}${T(212, 192, 'えいごの', 12.5, '', 'middle', 700)}${T(212, 210, 'エレベーター', 12.5, '', 'middle', 700)}<path d="M282 166V180" stroke="#2c3337" stroke-width="3"/>${cage(260, 180, 44, 46, person(282, 219, 0.8, { top: '#6a98bd' }))}`);
  }

  // ---------- いろいろな エレベーター ----------
  add('elw-muscle', '320 240', 'えいごのエレベーターのいちばんふるいきろくは1646ねん。からだをもちあげるきんにくや、こくもつをあげるそうち、ひこうきのはねもエレベーターという', `
    <path d="M0 0H106V240H0Z" fill="#f1dccb"/><path d="M106 0H213V240H106Z" fill="#d8e8ea"/><path d="M213 0H320V240H213Z" fill="#b9d6e6"/>
    <path d="M10 172Q8 120 34 112L46 106V92H62V106L74 112Q100 120 98 172Z" fill="#f0c6a2"/><path d="M80 116Q100 124 98 172H86Q92 140 80 116Z" fill="#dda981"/><path d="M46 92V106L34 112Q20 116 14 130Q34 124 54 146Q74 124 94 130Q88 116 74 112L62 106V92L54 96Z" fill="#c9634e"/><path d="M50 98V128M58 98V128M42 110Q32 114 24 122M66 110Q76 114 84 122" stroke="#e39a86" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="54" cy="76" r="21" fill="#5a4334"/><path d="M42 64Q50 57 62 60" stroke="#8a6a55" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="33" cy="80" r="4" fill="#f0c6a2"/><circle cx="75" cy="80" r="4" fill="#f0c6a2"/>${arrow(16, 82, 0, 24, '#d9753f', 7)}${arrow(92, 82, 0, 24, '#d9753f', 7)}
    <path d="M106 146Q160 134 213 144V174H106Z" fill="#e0bd5c"/><path d="M112 172v-20M122 172v-22M200 172v-22M208 172v-20" stroke="#b8923a" stroke-width="3"/><path d="M130 70h24v102h-24zM158 70h24v102h-24z" fill="#c3cdd1"/><path d="M130 70h8v102h-8zM158 70h8v102h-8z" fill="#e2e9eb"/><path d="M130 70q12 -14 24 0zM158 70q12 -14 24 0z" fill="#8d9ca4"/><path d="M186 58h12v114h-12z" fill="#b0835a"/><path d="M182 46h20v14h-20z" fill="#8a6449"/><path d="M186 52L170 62" stroke="#8a6449" stroke-width="5"/>${[74, 92, 110, 128, 146].map(y => `<path d="M188 ${y}h8l-1.500 6h-5z" fill="#edc04a"/>`).join('')}${arrow(206, 84, 0, 50, '#d9753f', 5)}
    ${cloud(238, 70, 0.6)}${cloud(300, 150, 0.6)}<path d="M217 128L262 116H271L316 128V132L271 128H262L217 132Z" fill="#8fa3ad"/><circle cx="241" cy="131" r="6" fill="#5d6c75"/><circle cx="292" cy="131" r="6" fill="#5d6c75"/><circle cx="266.500" cy="118" r="15" fill="#f4f6f5"/><path d="M276 107A15 15 0 0 1 262 132Q276 128 276 107Z" fill="#c9d2d6"/><path d="M264 106L265.500 66H268L270 106Z" fill="#6a98bd"/><path d="M232 104L262 106H271L301 104V108L271 113H262L232 108Z" fill="#dfe6e8"/><path d="M232 107L261 111V118L232 113ZM301 107L272 111V118L301 113Z" fill="#e09d62"/>${going(225, 110, 225, 92, '#d9753f', 4)}${going(308, 110, 308, 92, '#d9753f', 4)}
    <rect y="172" width="320" height="68" fill="#a98a63"/><path d="M0 172H320V176H0Z" fill="#c9ab7e"/><path d="M105 34h3v142h-3zM211.500 34h3v142h-3z" fill="${WHITE}"/><rect width="320" height="34" fill="#e5c37a"/>
    ${B(160, 23, '1646ねん「もちあげる もの」', '', 16)}${tag(53, 192, 'きんにく', 53, 134, 12.5)}${tag(160, 192, 'こくもつ', 191, 131, 12.5)}${tag(264, 192, 'ひこうきの はね', 284, 113, 12)}${B(160, 227, 'どれも「エレベーター」', WHITE, 15)}`);

  // ---------- アメリカと イギリス ----------
  add('elw-lift', '320 240', 'おなじのりものを、アメリカではエレベーター、イギリスではリフトとよぶ。どちらも「もちあげる」といういみ', `
    <path d="M0 0H160V240H0Z" fill="#f0dcb8"/><path d="M160 0H320V240H160Z" fill="#cddccf"/><path d="M0 169h160v9H0z" fill="#cfae7c"/><path d="M160 169h160v9H160z" fill="#a3b9a5"/><rect y="176" width="320" height="64" fill="#a4835c"/><rect y="176" width="320" height="4" fill="#c2a27a"/>
    <path d="M8 60h40v66H8z" fill="${WHITE}"/><path d="M11 63h34v60H11z" fill="#bfdcea"/><path d="M11 123V100h7V88h8v14h4V72l3 -7l3 7v32h4v-8h5v27z" fill="#7f9fb2"/><path d="M272 60h40v66h-40z" fill="${WHITE}"/><path d="M275 63h34v60h-34z" fill="#bfd3dc"/><path d="M275 123v-13h9V84l5 -13l5 13v26h15v13z" fill="#b08d5e"/><circle cx="289" cy="91" r="4" fill="${WHITE}"/><path d="M289 91v-3M289 91h2" stroke="${INK}" stroke-width="1"/>
    ${ent(100, 176, 76, 96, 44, person(100, 171, 1.55, { top: '#c9634e', bottom: '#4f6f8c' }))}${ent(220, 176, 76, 96, 44, person(220, 171, 1.55, { top: '#4f7fa8', bottom: '#5a5f70', long: true, hair: '#a5673f' }))}
    <rect x="50" y="36" width="104" height="27" rx="5" fill="#36545f"/>${B(102, 55, 'エレベーター', WHITE, 15)}<rect x="176" y="36" width="88" height="27" rx="5" fill="#36545f"/>${B(220, 55, 'リフト', WHITE, 16)}<circle cx="160" cy="124" r="13" fill="${WHITE}"/>${B(160, 130, '＝', RED, 17)}
    ${B(100, 24, 'アメリカ', '', 15)}${B(220, 24, 'イギリス', '', 15)}${tag(160, 212, 'どちらも「もちあげる」', null, null, 15)}`);

  // ---------- しょうこうき ----------
  {
    const lift = (x, y, w, h, p) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#566570"/><path d="M${x + 4} ${y}h3v${h}h-3zM${x + w - 7} ${y}h3v${h}h-3z" fill="#98a5ac"/>${p}`;
    const ud = (x, y, d = 12) => `${going(x, y + d, x, y - d - 4, '#d9753f', 4)}${going(x + 13, y - d, x + 13, y + d + 4, '#4f7fa8', 4)}`;
    add('elw-law-umbrella', '320 238', 'けんちくきじゅんほうでは、のぼったりおりたりするきかいをまとめて「しょうこうき」とよぶ', `
      ${bg(238, '#cfe3ea')}<rect y="190" width="320" height="48" fill="#a08f74"/><rect x="12" y="56" width="296" height="138" fill="#f3e2c2"/><path d="M302 56h6v138h-6z" fill="#dcc59c"/><path d="M12 190h296v5H12z" fill="#b0835a"/><path d="M4 56L24 16H296L316 56Z" fill="#edc04a"/><path d="M24 16H296L298 21H22Z" fill="#f8dc8c"/><path d="M4 56H316V61H4Z" fill="#c4972c"/>${B(160, 46, 'しょうこうき', '', 23)}
      <path d="M104 61h3v130h-3zM222 61h3v130h-3z" fill="#dcc59c"/>
      ${lift(20, 61, 58, 129, `<path d="M49 61V92" stroke="#2c3337" stroke-width="3"/>${cage(28, 94, 42, 54, person(49, 141, 1, { top: '#6a98bd' }))}`)}${ud(86, 122)}
      <path d="M110 190V184H126L190 106H219V190Z" fill="#74848c"/><path d="M110 184H126L190 106H219V112H193L129 190H110Z" fill="#48555c"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${126 + i * 8} ${184 - i * 9.75}v-9.750h8v3l-5 6.750z" fill="#c9d2d6"/>`).join('')}<path d="M112 168H124L188 90H216" stroke="#2f3336" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${person(146, 155, 0.95, { top: '#e09d62', bottom: '#5a5f70' })}${person(200, 106, 0.8, { top: '#5f9f7f', long: true })}${going(128, 122, 148, 98, '#d9753f', 4)}${going(172, 160, 153, 183, '#8fc3ea', 4)}
      ${lift(238, 82, 46, 108, `<path d="M261 82V122" stroke="#2c3337" stroke-width="2.500"/>${cage(244, 124, 34, 36, crate(251, 154, 19))}`)}${ud(291, 128, 11)}
      ${T(58, 214, 'エレベーター', 12.5, WHITE, 'middle', 700)}${T(164, 214, 'エスカレーター', 12.5, WHITE, 'middle', 700)}${T(267, 212, 'ちいさな', 12.5, WHITE, 'middle', 700)}${T(267, 229, 'にもつよう', 12.5, WHITE, 'middle', 700)}`);

  // ---------- エレベーターと ちいさな にもつよう（1メートル＝62） ----------
    add('elw-three-kinds', '320 256', 'ひとがのるか、にもつようでもゆかが1へいほうメートルよりひろいか、てんじょうが1.2メートルよりたかいものがエレベーター。それより小さいにもつせんようはべつのなまえ', `
      <path d="M0 0H164V256H0Z" fill="#e3e6d6"/><path d="M164 0H320V256H164Z" fill="#f3e0c4"/><path d="M0 190h164v9H0z" fill="#b9c4ab"/><rect y="196" width="320" height="60" fill="#a4835c"/>
      <rect x="16" y="50" width="130" height="146" fill="#74848c"/><path d="M16 196V50H146L142 54H20V196Z" fill="#9aa8af"/><rect x="24" y="58" width="114" height="138" fill="#efd9a8"/><path d="M36 68H126V182H36Z" fill="#fbeecb"/><path d="M24 196L36 182H126L138 196Z" fill="#b0835a"/><path d="M36 132H126" stroke="#c4a677" stroke-width="3"/>${shadow(62, 190, 18, 3)}${person(62, 190, 2.3, { top: '#6a98bd', bottom: '#5a5f70' })}${crate(92, 190, 34)}${crate(98, 156, 22)}
      <path d="M182 62h90v134h-90z" fill="#c3cdd1"/><path d="M182 62h90v4h-90zM182 62h4v134h-4z" fill="#e2e9eb"/><path d="M190 78h74v82h-74z" fill="#74848c"/><path d="M196 82h62v74h-62z" fill="#efd9a8"/><path d="M203 88h48v58h-48z" fill="#fbeecb"/><path d="M196 156L203 146H251L258 156Z" fill="#d9753f"/>${crate(212, 153, 30)}<path d="M200 172h54" stroke="#8d9ca4" stroke-width="3" stroke-linecap="round"/>
      ${dim(282, 82, 282, 156, BLU)}<rect x="162.500" width="3" height="256" fill="${WHITE}"/>
      ${B(82, 24, 'エレベーター', '', 16)}${T(82, 42, 'ひとが のる／おおきい', 12)}${B(243, 24, 'ちいさな にもつよう', '', 14.5)}${tag(243, 45, '1.2メートル いか', 282, 88, 12.5, BLU)}
      ${tag(246, 212, 'ゆか', 227, 154, 12.5, INK)}${T(242, 240, '1へいほうメートル いか', 12.5, WHITE, 'middle', 700)}${T(82, 218, 'ひとと にもつ', 13, WHITE, 'middle', 700)}${T(82, 238, 'おおきな にもつ', 13, WHITE, 'middle', 700)}`);
  }

  // ---------- けんさいん ----------
  add('elw-inspection', '320 232', 'まいとしのけんさをするひとのしかくも「しょうこうきとうけんさいん」。けっかをやくしょにとどける', `
    ${hall(232, 188, '#dfe6d6', '#b9c4ab', '#b99c74')}<path d="M196 0H320V188H196Z" fill="#cfe5ec"/><path d="M196 150Q250 132 320 146V188H196Z" fill="#9fc0a0"/><rect x="190" width="8" height="188" fill="#b9c4ab"/><path d="M196 178H320V188H196Z" fill="#c9c3b4"/>
    ${ent(62, 188, 84, 128, 0)}<rect x="24" y="96" width="30" height="24" rx="2" fill="#f2cf6b"/><path d="M28 102h22M28 108h22M28 114h14" stroke="#a3803a" stroke-width="2"/>
    ${shadow(146, 206, 24, 4)}${person(146, 206, 2.25, { top: '#5f9f7f', bottom: '#5a5f70', arm: '<path d="M-6 -21L-13 -16L-10 -11" stroke="#5f9f7f" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -21L12 -14L7 -13" stroke="#5f9f7f" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}${at(146, 206, 2.25, `<path d="M-9.500 -33.500Q-9.500 -43 0 -43T9.500 -33.500Z" fill="#edc04a"/><path d="M-11 -33.500H11" stroke="#c4972c" stroke-width="2.200" stroke-linecap="round"/><path d="M-3 -42V-36" stroke="#f8e3a0" stroke-width="2"/><path d="M-11 -20H6V-6H-11Z" fill="#8a6449"/><path d="M-9.500 -18H4.500V-7.500H-9.500Z" fill="${WHITE}"/><path d="M-7.500 -15h9M-7.500 -12.500h9M-7.500 -10h6" stroke="#8d9ca4" stroke-width="1"/><circle cx="-11" cy="-11" r="2" fill="#f3cfae"/><circle cx="6.500" cy="-12" r="2" fill="#f3cfae"/>`)}
    <path d="M232 108h78v70h-78z" fill="#e6d6b8"/><path d="M302 108h8v70h-8z" fill="#cdb98f"/><path d="M226 102L271 80L316 102V109H226Z" fill="#8a7a69"/><path d="M240 116h12v16h-12zM290 116h12v16h-12zM240 146h12v16h-12zM290 146h12v16h-12z" fill="#7fa0b4"/><path d="M260 146h22v32h-22z" fill="#6b4c38"/><path d="M271 146v32" stroke="#e6d6b8" stroke-width="1.500"/>${T(271, 139, 'やくしょ', 11.5, '', 'middle', 700)}
    ${going(196, 160, 228, 160, '#d9753f', 7)}
    ${tag(218, 28, 'しょうこうきとう けんさいん', null, null, 13)}${B(246, 217, 'やくしょに とどける', '', 13.5)}${tag(63, 210, 'まいとし けんさ', null, null, 12)}`);

  // ---------- めいじの しゃほう ----------
  add('elw-meiji', '320 232', '1902ねんのにっぽんせいめいのしゃほうは、エレベーターを「イギリスのオーチスがいしゃせいのしょうこうき」とかいた', `
    ${bg(232, '#7f5f4c')}<path d="M0 150H320V232H0Z" fill="#6b4a36"/><path d="M0 150H320V156H0Z" fill="#9b7556"/><path d="M0 0H320V8H0Z" fill="#5f4333"/>
    <path d="M206 18h100v104h-100z" fill="#c49a5c"/><path d="M212 24h88v92h-88z" fill="#efdcb4"/><path d="M212 98h88v18h-88z" fill="#b7a37c"/><path d="M226 54h60v48h-60z" fill="#b0604a"/><path d="M278 54h8v48h-8z" fill="#8f4a38"/><path d="M222 54L236 40H276L290 54Z" fill="#5d6c75"/><path d="M248 40q8 -14 16 0z" fill="#48555c"/><path d="M232 61h9v12h-9zM246 61h9v12h-9zM260 61h9v12h-9zM232 80h9v12h-9zM264 80h9v12h-9z" fill="#f4e6c4"/><path d="M247 82h11v20h-11z" fill="#4b3527"/>
    <path d="M26 20L186 14L204 32L208 204L32 210Z" fill="#2a2924" opacity=".25"/><path d="M22 14H180L200 34V204H22Z" fill="#f4e8cc"/><path d="M180 14V34H200Z" fill="#d6c4a0"/><path d="M30 24H172M30 194H192" stroke="#b39a72" stroke-width="2"/>
    ${B(111, 50, 'しゃほう だい1ごう', '', 15)}<path d="M52 60H170" stroke="#b39a72" stroke-width="1.500"/>${T(111, 88, 'イギリスの オーチス', 14)}${T(111, 110, 'がいしゃせいの', 14)}<rect x="44" y="124" width="134" height="36" rx="5" fill="#f2cf6b"/>${B(111, 149, 'しょうこうき', RED, 19)}<path d="M44 174h134M44 183h96" stroke="#cbb78f" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(0 22)"><path d="M286 172h20l-3 24h-14z" fill="#2f3a44"/><path d="M286 172h7l-1 24h-3z" fill="#5d6c75"/><path d="M290 172L306 128Q316 134 298 172Z" fill="#e8ecec"/></g>
    ${tag(259, 139, '1902ねん', null, null, 16)}${B(240, 182, 'めいじ', WHITE, 16)}`);

  // ---------- しょうこうきガール ----------
  {
    const CR = '#a83f3f', girl = (x, y, s) => shadow(x, y, 13 * s, 2.4 * s) + at(x, y, s, `<path d="M-3 -9V-2M3 -9V-2" stroke="#f3cfae" stroke-width="3.200"/><path d="M-4.500 -1.200h3M1.500 -1.200h3" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -16H6L8.500 -6Q0 -4 -8.500 -6Z" fill="#852f31"/>${person(0, 0, 1, { legs: false, top: CR, long: false, hair: '#3f322c', arm: `<path d="M-6 -21.500L-14 -20L-19 -25" stroke="${CR}" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-19.500" cy="-26" r="2" fill="${WHITE}"/><path d="M6 -21.500L8.600 -13.500" stroke="${CR}" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.900" fill="${WHITE}"/>` })}<path d="M-8.800 -33Q-9.500 -26 -6.500 -25.500M8.800 -33Q9.500 -26 6.500 -25.500" stroke="#3f322c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-8.500 -36Q-8 -44 0 -44T8.500 -36Z" fill="${CR}"/><path d="M-10.500 -35.500Q0 -39 10.500 -35.500" stroke="#852f31" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M-4 -24L0 -19L4 -24Z" fill="${WHITE}"/><path d="M0 -17v0M0 -13.500v0" stroke="#edc04a" stroke-width="2" stroke-linecap="round"/>`);
    add('btn-elevator-girl', '320 236', '1929ねん、とうきょうのまつざかやうえのてんに、エレベーターをうごかすじょせいのかかり「しょうこうきガール」がとうじょうした', `
      ${bg(236, '#d6b98c')}<rect y="196" width="320" height="40" fill="#6d5140"/><rect y="188" width="320" height="8" fill="#b08f60"/><path d="M30 34H290V196H30Z" fill="#6b4c38"/><path d="M36 40H284V196H36Z" fill="#a87650"/><path d="M36 40H284V48H36Z" fill="#f8e6b4"/><path d="M36 48h8v148h-8zM276 48h8v148h-8z" fill="#8a5c3c"/><path d="M56 60h56v48h-56zM132 60h56v48h-56zM208 60h56v48h-56zM56 122h56v56h-56zM132 122h56v56h-56zM208 122h56v56h-56z" fill="#966644"/><path d="M36 184H284V196H36Z" fill="#7a3433"/>
      <path d="M36 48h14v148h-14zM270 48h14v148h-14z" fill="#d9b44a" opacity=".25"/><path d="M39 48v148M45 48v148M275 48v148M281 48v148" stroke="#d9b44a" stroke-width="2"/>
      <circle cx="66" cy="136" r="13" fill="#b8923a"/><circle cx="65" cy="135" r="10" fill="#e5c363"/><path d="M66 136L72 148" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      ${girl(118, 212, 2.35)}${shadow(204, 206, 18, 3)}${person(204, 205, 1.5, { top: '#6a98bd', bottom: '#5a5f70' })}${shadow(248, 210, 22, 3)}${person(248, 209, 2.15, { top: '#7f9a72', bottom: '#5a4d44', hair: '#4a3b32' })}
      ${say(196, 84, 64, 28, 232, 134, ['5かい'], 15)}
      <rect width="320" height="34" fill="#efd9a8"/><path d="M0 32H320V35H0Z" fill="#b8923a"/>${B(160, 23, '1929ねん しょうこうきガール', '', 16)}`);
  }

  // ---------- のばす ぼう ----------
  add('elw-long-vowel', '320 226', 'くにのそとからきたことばのかきかたのきまりでは、ぼうでのばすのがもと。でもならわしで、ぼうをはぶいてもよい。れいに「エレベーター」と「エレベータ」がならぶ', `
    ${bg(226, '#b98f64')}<path d="M0 46H320M0 104H320M0 162H320" stroke="#a87d53" stroke-width="2"/>
    <path d="M10 34Q80 20 160 36Q240 20 310 34V196Q240 184 160 200Q80 184 10 196Z" fill="#2a2924" opacity=".2"/><path d="M8 28H312V188H8Z" fill="#4f7fa8"/><path d="M14 24Q86 12 160 28V184Q86 170 14 182Z" fill="#fbf3df"/><path d="M306 24Q234 12 160 28V184Q234 170 306 182Z" fill="#f3e8cd"/><path d="M160 28V184Q150 178 140 177V25Q152 26 160 28Z" fill="#e2d4b2"/><path d="M160 28V184Q170 178 178 177V25Q168 26 160 28Z" fill="#dccca6"/>
    ${B(78, 48, 'きまり', '#6a5f4c', 13)}${B(240, 48, 'ならわし', '#6a5f4c', 13)}
    <rect x="18" y="68" width="120" height="38" rx="6" fill="#f5dfa0"/><text class="tx" x="78" y="94" text-anchor="middle" style="font-size:18.500px;letter-spacing:0;font-weight:700">エレベータ<tspan style="fill:#c0402c">ー</tspan></text><rect x="182" y="68" width="120" height="38" rx="6" fill="#dfe8d2"/>${T(231, 94, 'エレベータ', 18.5, '', 'middle', 700)}<rect x="280" y="80" width="17" height="15" rx="3" fill="none" stroke="#c0402c" stroke-width="1.600" stroke-dasharray="3 2.500"/>
    ${arrow(130, 108, 0, 14, '#c0402c', 6)}${arrow(288.500, 108, 0, 14, '#c0402c', 6)}${B(78, 145, 'のばすのが もと', '', 14)}${B(242, 142, 'ぼうを', '', 14)}${B(242, 161, 'はぶいても よい', '', 14)}
    <path d="M150 28H160V206L155 200L150 206Z" fill="#c9634e"/>${B(160, 218, 'どちらも つかって よい', INK, 14)}`);

  // ---------- なまえの いた ----------
  {
    const pl8 = (y, h, a, c, d, t, z) => `<rect x="86" y="${y + 3}" width="222" height="${h}" rx="4" fill="#2a2924" opacity=".2"/><rect x="84" y="${y}" width="222" height="${h}" rx="4" fill="${d}"/><rect x="84" y="${y}" width="219" height="${h - 3}" rx="4" fill="${c}"/><path d="M91 ${y + h / 2 - 1}h0M299 ${y + h / 2 - 1}h0" stroke="${d}" stroke-width="5" stroke-linecap="round"/>${T(195, y + h / 2 + 4, a, z, t, 'middle', 700)}`;
    add('elw-company-names', '320 224', 'にほんエレベーターきょうかいは「エレベーター」、かいいんのかいしゃには「にほんオーチス・エレベータ」「とうしばエレベータ」もある', `
      ${brick(0, 320, 0, 182, '#c79a7c', '#b5876a', 23)}<rect y="182" width="320" height="42" fill="#9d968a"/><rect y="182" width="320" height="5" fill="#c4bdae"/><path d="M70 8H320V170H70Z" fill="#dccbb0"/><path d="M70 8H320V12H70Z" fill="#efe2cb"/>
      ${T(90, 32, 'きょうかい', 12.5, '', 'start', 700)}${pl8(38, 38, 'にほん エレベーター きょうかい', '#edc862', '#b8923a', '', 12.5)}
      ${T(90, 95, 'かいしゃ', 12.5, '', 'start', 700)}${pl8(101, 28, 'にほん オーチス・エレベータ', '#d9e1e3', '#8d9ca4', '', 13.5)}${pl8(136, 28, 'とうしば エレベータ', '#d9e1e3', '#8d9ca4', '', 13.5)}
      ${shadow(38, 208, 22, 3.5)}${kid(38, 172, 1.8, { top: '#5f9f7f', bottom: '#4f6f8c', head: -20, armN: [[0, -13], [10, -16], [18, -21]] })}
      ${B(196, 211, '「ー」が ある？ ない？', '', 14)}`);
  }

  // ---------- なまえと シールを みる ----------
  add('elw-look', '320 236', 'エレベーターのなかで、そうさばんのちかくやドアのうえのかいしゃのなまえと、けんさのシールを、みるだけでたしかめる', `
    ${bg(236, '#cfdcd9')}<path d="M0 0H320L300 12H20Z" fill="#f2f7f5"/><path d="M0 0L20 12V192L0 236Z" fill="#b3c5c0"/><path d="M320 0L300 12V192L320 236Z" fill="#b3c5c0"/><path d="M0 236L20 192H300L320 236Z" fill="#8f7a66"/>
    <rect x="30" y="54" width="124" height="138" fill="#74848c"/><rect x="36" y="60" width="112" height="132" fill="#bcc7cc"/><path d="M36 60h18v132h-18zM93 60h18v132h-18z" fill="#d3dbde"/><path d="M92 60v132" stroke="#74848c" stroke-width="2.600"/><rect x="50" y="26" width="84" height="18" rx="3" fill="#8d9ca4"/><rect x="50" y="26" width="82" height="16" rx="3" fill="#f4f7f7"/><path d="M58 34h66" stroke="#7a8a90" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 6"/>
    ${panel(180, 106, 1.05)}<rect x="164" y="153" width="32" height="8" rx="2" fill="#f4f7f7"/><path d="M168 157h24" stroke="#7a8a90" stroke-width="2.600" stroke-dasharray="4 3"/><rect x="164" y="168" width="30" height="20" rx="2" fill="#f2cf6b"/><path d="M168 174h22M168 179h22M168 184h13" stroke="#a3803a" stroke-width="1.600"/>
    ${shadow(98, 218, 26, 4)}${back(98, 217, 2.35, { top: '#e09d62', bottom: '#4f6f8c' })}
    ${tag(196, 26, 'なまえ', 126, 35, 13)}${tag(262, 176, 'シール', 190, 178, 13)}${tag(262, 142, 'なまえ', 193, 157, 13)}
    ${T(254, 76, 'エレベーター？', 13, RED, 'middle', 700)}${T(254, 98, 'エレベータ？', 13, RED, 'middle', 700)}${tag(230, 214, 'みる だけ', null, null, 13)}`);

  // ---------- まえむきに はいる ----------
  add('mirror-enter-forward', '320 232', 'くるまいすのひとは、まえむきにかごへはいる', `
    ${bg(232, '#dfe6d6')}<rect y="181" width="176" height="9" fill="#b9c4ab"/><rect y="190" width="320" height="42" fill="#b99c74"/><rect y="190" width="176" height="5" fill="#d6bf99"/><path d="M168 0H320V232H168Z" fill="#5d6c76"/><path d="M168 0H180V44H168ZM168 196H180V232H168Z" fill="#a9a08c"/>
    <rect x="180" y="38" width="128" height="160" rx="4" fill="#c47f45"/><rect x="180" y="46" width="120" height="142" fill="#fbeecb"/><rect x="180" y="46" width="120" height="8" fill="#fffaf0"/><path d="M180 188H300V194H180Z" fill="#8a6449"/><path d="M196 142H290" stroke="#c4a677" stroke-width="4" stroke-linecap="round"/><rect x="291" y="86" width="9" height="84" fill="${GF}"/><rect x="291" y="89" width="6" height="78" fill="${GL}"/>
    <path d="M170 44h10v14h-10z" fill="#74848c"/><rect x="171" y="58" width="4" height="130" fill="#dbe3e6" opacity=".6"/><path d="M168 190H184V196H168Z" fill="#8d9ca4"/>
    ${plant(24, 190)}${wcSide(92, 192, 1.35, 1, { happy: true })}
    ${going(170, 118, 236, 118, '#d9753f', 9)}${tag(240, 72, 'かご', null, null, 14)}${B(86, 219, 'まえむきに はいる', '', 15)}`);

  // ---------- うしろの ドアが みえない（おくの かべから みた ところ） ----------
  add('mirror-cant-see', '320 244', 'うしろむきのままでは、ドアがあいたか、ゆかのたかさがそろったかが見えない', `
    ${bg(244, '#f0dfba')}<path d="M0 0H320L262 20H58Z" fill="#fff6dc"/><path d="M0 0L58 20V160L0 206Z" fill="#dfc793"/><path d="M320 0L262 20V160L320 206Z" fill="#dfc793"/><path d="M0 206L58 160H262L320 206V244H0Z" fill="#a87c55"/>
    <rect x="94" y="32" width="132" height="128" fill="#74848c"/><rect x="100" y="38" width="120" height="122" fill="#dfe6d6"/><path d="M100 138h120v8h-120z" fill="#b9c4ab"/><path d="M100 146h120v14h-120z" fill="#c9b18a"/>${plant(196, 148)}<path d="M100 38h18v122h-18zM202 38h18v122h-18z" fill="#bcc7cc"/><path d="M100 38h6v122h-6zM202 38h6v122h-6z" fill="#d3dbde"/><path d="M94 159h132v4h-132z" fill="#8d9ca4"/><path d="M6 142L58 112M314 142L262 112" stroke="#c4a677" stroke-width="5" stroke-linecap="round"/>
    ${wcFront(160, 212, 2.25)}
    ${B(82, 96, '？', RED, 30)}${B(238, 96, '？', RED, 30)}${tag(276, 40, 'みえない', 211, 62, 14)}${tag(42, 178, 'ゆか', 114, 161, 13)}${tag(42, 40, 'ドア', 109, 62, 13)}
    ${tag(160, 230, 'ふりむくのは たいへん', null, null, 13)}`);

  // ---------- かがみに うつる もの（うしろから みた ところ） ----------
  {
    const id = 'mirror-what-you-see-m';
    add('mirror-what-you-see', '320 264', 'うしろむきのままではドアが見えない。おくのかがみにドアとゆかのたかさがうつるので、ふりかえらずにたしかめられる', `
      ${bg(264, '#f0dfba')}<path d="M0 0H320L286 14H34Z" fill="#fff6dc"/><path d="M0 0L34 14V184L0 224Z" fill="#dfc793"/><path d="M320 0L286 14V184L320 224Z" fill="#dfc793"/><path d="M0 224L34 184H286L320 224V264H0Z" fill="#a87c55"/><rect x="34" y="180" width="252" height="5" fill="#c9a27c"/>
      <rect x="54" y="32" width="212" height="140" rx="3" fill="${GF}"/><clipPath id="${id}"><path d="M59 37H261V167H59Z"/></clipPath><g clip-path="url(#${id})"><path d="M59 37H261V167H59Z" fill="#e3d5b4"/><path d="M59 150H261V167H59Z" fill="#b08a62"/>
      <rect x="98" y="28" width="124" height="122" fill="#8d9ca4"/><rect x="104" y="28" width="112" height="122" fill="#dfeadb"/><path d="M104 130h112v8h-112z" fill="#b9c9b0"/><path d="M104 138h112v12h-112z" fill="#d6c19a"/><path d="M104 28h16v122h-16zM200 28h16v122h-16z" fill="#bcc7cc"/><path d="M104 28h5v122h-5zM200 28h5v122h-5z" fill="#d9e1e4"/><path d="M98 149h124v3h-124z" fill="#74848c"/>${plant(134, 141)}
      ${wcFront(180, 163, 1.3)}<path d="M59 78L100 37H126L59 104Z" fill="${WHITE}" opacity=".3"/></g>
      ${wcBack(218, 226, 2)}${arrow(276, 236, 180, 34, '#d9753f', 9)}
      ${tag(40, 24, 'かがみ', 57, 54, 13)}${tag(44, 112, 'ドア', 112, 92, 13)}${tag(40, 172, 'ゆか', 130, 150, 13)}${tag(110, 214, 'うしろむきに でる', null, null, 13)}
      ${B(160, 253, 'ドアが あいた？ ゆかは そろった？', WHITE, 14.5)}`);
  }

  // ---------- かがみの たかさ（1センチ＝0.73） ----------
  add('mirror-height-rule', '320 244', 'かがみはゆかから90センチいかのたかさからはじまり、うえへ90センチいじょうある。すわったひとのめのたかさでもうつる', `
    ${bg(244, '#5d6c76')}<rect y="26" width="232" height="192" fill="#c47f45"/><rect y="36" width="220" height="170" fill="#fbeecb"/><rect y="36" width="220" height="8" fill="#fffaf0"/><path d="M0 206H220V212H0Z" fill="#8a6449"/><path d="M232 0H320V244H232Z" fill="#dfe6d6"/><path d="M0 218H320V244H0Z" fill="#8a7a62"/>
    <path d="M10 156H200" stroke="#e2c896" stroke-width="5" stroke-linecap="round"/>
    <rect x="208" y="66" width="12" height="74" fill="${GF}"/><rect x="208" y="69" width="8" height="68" fill="${GL}"/><path d="M209 86l6 -6v14l-6 6z" fill="${WHITE}"/>
    ${wcSide(88, 206, 1.3, 1)}<path d="M112 125H206" stroke="${BLU}" stroke-width="2.600" stroke-dasharray="6 4"/>
    <path d="M222 66H240M222 140H240M222 206H240" stroke="#5d6c75" stroke-width="1.200" stroke-dasharray="3 2"/>${dim(246, 66, 246, 138, BLU)}${dim(246, 142, 246, 206, RED)}
    ${T(285, 98, '90センチ', 13.5, BLU, 'middle', 700)}${T(285, 116, 'いじょう', 13.5, BLU, 'middle', 700)}${T(285, 170, '90センチ', 13.5, RED, 'middle', 700)}${T(285, 188, 'いか', 13.5, RED, 'middle', 700)}
    ${tag(178, 54, 'かがみ', 212, 76, 12.5)}${tag(82, 76, 'すわった めの たかさ', 112, 125, 12.5)}${tag(40, 226, 'ゆか', 40, 208, 12.5)}`);

  // ---------- かごの ひろさ（うえから。1センチ＝1.1） ----------
  add('mirror-car-size', '320 246', 'かごのおくゆきは135センチいじょう、はばは140センチいじょう', `
    ${bg(246, '#c9b18a')}<path d="M0 186H320V246H0Z" fill="#d9c5a0"/><path d="M80 186V246M160 186V246M240 186V246M0 216H320" stroke="#c4ae86" stroke-width="1.500"/><path d="M0 0H320V186H0Z" fill="#a9a08c"/><path d="M24 8H200V186H24Z" fill="#566570"/>
    <path d="M28 14H196V178H28Z" fill="#c47f45"/><path d="M35 21H189V169.500H35Z" fill="#e9cf9c"/><path d="M35 21H189V28H42V169.500H35Z" fill="#d6b87f"/><path d="M80 21V169M130 21V169M35 70H189M35 120H189" stroke="#dcbf87" stroke-width="1.500"/><rect x="58" y="21" width="108" height="6" fill="${GF}"/><rect x="58" y="24" width="108" height="3" fill="${GL}"/>
    <rect x="62" y="169.500" width="100" height="16.500" fill="#d8dfe1"/><path d="M35 171h27v6h-27zM162 171h27v6h-27z" fill="#b0713f"/><path d="M30 180h32v6h-32zM162 180h32v6h-32z" fill="#93a1a8"/>
    ${wcTop(112, 100, 2)}${going(112, 236, 112, 194, '#d9753f', 8)}
    ${dim(212, 21, 212, 169.5, BLU)}${dim(35, 206, 189, 206, RED).replace('M35 206L189 206', 'M35 206H98M126 206H189')}
    ${tag(268, 78, 'おくゆき', null, null, 13)}${B(268, 108, '135センチ〜', '', 15)}${B(257, 211, 'はば 140センチ〜', '', 14)}${tag(64, 48, 'かがみ', 72, 25, 12)}`);

  // ---------- ドアが ふたつの かご ----------
  add('mirror-through-type', '320 246', 'まえとうしろにドアがあるエレベーターや、よこにドアがあるエレベーターでは、ふくらんだかがみでもよい', `
    ${hall(246, 178, '#e4e0d0', '#c9c2a8', '#a98a63')}<path d="M160 0H320V169H160Z" fill="#d5e3dc"/><path d="M160 169H320V178H160Z" fill="#aec4b8"/>
    ${ent(80, 178, 112, 130, 100, `${glass(46, 76, 68, 76, `<path d="M46 76H114V152H46Z" fill="#c5dde5"/><path d="M60 88H100V152H60Z" fill="#8d9ca4"/><path d="M64 92H96V152H64Z" fill="#e4e0d0"/><path d="M64 146H96V152H64Z" fill="#a98a63"/><path d="M46 100L70 76H80L46 112Z" fill="${WHITE}" opacity=".5"/>`)}`)}
    ${ent(240, 178, 112, 130, 100, `<path d="M200 70H262V165H200Z" fill="#74848c"/><path d="M204 74H258V165H204Z" fill="#bcc7cc"/><path d="M204 74h9v91h-9zM232 74h9v91h-9z" fill="#d3dbde"/><path d="M231 74v91" stroke="#74848c" stroke-width="2.200"/>${convex(275, 78, 12.5)}`)}
    <rect x="158.500" width="3" height="246" fill="${WHITE}"/>
    ${B(80, 24, 'おくに かがみ', '', 14.5)}${B(240, 24, 'ドアが 2かしょ', '', 14.5)}
    ${tag(80, 202, 'ドアは まえだけ', null, null, 13)}${tag(240, 202, 'ふくらんだ かがみ', 275, 80, 12.5)}${B(240, 231, 'でも よい', WHITE, 14.5)}`);

  // ---------- ばしょで ちがう ----------
  {
    const box = (x, dw, c, m) => `<path d="M${x - 32} 66h64v110h-64z" fill="#74848c"/><path d="M${x - 27} 71h54v105h-54z" fill="${c}"/><path d="M${x - 27} 176l7 -10h40l7 10z" fill="#b0835a"/><path d="M${x - 20} 78h40v88h-40z" fill="#fbeecb"/>${m}`;
    add('mirror-rules-differ', '320 230', 'かがみのきまりは、ばしょやたてもののしゅるいでちがう', `
      <path d="M0 0H107V230H0Z" fill="#cddde4"/><path d="M107 0H213V230H107Z" fill="#f3dcc4"/><path d="M213 0H320V230H213Z" fill="#dfe6d2"/><path d="M0 176H107V230H0Z" fill="#8d9aa1"/><path d="M107 176H213V230H107Z" fill="#b98f68"/><path d="M213 176H320V230H213Z" fill="#a48a62"/>
      <path d="M0 190H107V199H0Z" fill="#edc04a"/><path d="M4 194.500H107" stroke="#c4972c" stroke-width="3" stroke-dasharray="2 5"/>
      ${box(64, 0, '#efd9a8', glass(50, 92, 28, 62))}<path d="M4 88h20v52h-20z" fill="#4f7fa8"/><path d="M8 96h12v16h-12z" fill="#dcebef"/><path d="M8 118h12M8 124h12M8 130h8" stroke="#dcebef" stroke-width="2"/><path d="M4 140h20l-3 5h-14z" fill="#36545f"/>
      ${box(170, 0, '#efd9a8', glass(156, 92, 28, 62))}<path d="M112 84h22v92h-22z" fill="#a9754c"/><path d="M114 88h18v22h-18zM114 116h18v24h-18zM114 146h18v26h-18z" fill="#7b5238"/><path d="M116 100h5v10h-5zM124 98h5v12h-5zM116 130h5v10h-5zM125 128h5v12h-5zM117 160h12v12h-12z" fill="#e5b844"/><path d="M116 100h5v10h-5zM125 128h5v12h-5z" fill="#c9634e"/>
      ${box(262, 0, '#efd9a8', glass(249, 88, 26, 18))}<path d="M298 118q-3 -14 8 -14t8 14z" fill="#e5b844"/><path d="M305 118h2v50h-2zM299 168h14v4h-14z" fill="#8a6449"/>
      <rect x="105.500" y="44" width="3" height="186" fill="${WHITE}"/><rect x="211.500" y="44" width="3" height="186" fill="${WHITE}"/><rect width="320" height="44" fill="#e5cf9c"/>
      ${B(160, 28, 'きまりは ばしょで ちがう', '', 16)}${tag(53, 214, 'えき', null, null, 14)}${tag(160, 214, 'おみせ', null, null, 14)}${tag(266, 214, 'いえ', null, null, 14)}`);
  }

  // ---------- したの はしと おなか ----------
  add('mirror-look', '320 244', 'かがみのしたのはしが、じぶんのおなかよりひくいか、くらべてみよう', `
    ${bg(244, '#f0dfba')}<path d="M0 0H320V12H0Z" fill="#fff6dc"/><path d="M0 0H22V196L0 222Z" fill="#dfc793"/><path d="M0 244V222L22 196H320V244Z" fill="#a87c55"/><rect x="22" y="192" width="298" height="5" fill="#c9a27c"/>
    ${glass(158, 34, 104, 126, '<path d="M158 34H262V160H158Z" fill="#dcebef"/><path d="M176 48H244V160H176Z" fill="#8d9ca4"/><path d="M181 53H239V160H181Z" fill="#bcc7cc"/><path d="M181 53h11v107h-11zM211 53h10v107h-10z" fill="#d3dbde"/><path d="M210 53v107" stroke="#74848c" stroke-width="2.400"/><path d="M158 82L206 34H226L158 102Z" fill="#fffdf8" opacity=".5"/>')}
    ${shadow(84, 222, 28, 4)}${kid(84, 176, 2.35, { top: '#5f9f7f', bottom: '#4f6f8c', head: 6, armN: [[0, -13], [-1, -6], [5, -4]], armF: [[0, -13], [11, -9], [20, -6]] })}
    <path d="M100 164H300" stroke="#c0402c" stroke-width="3" stroke-dasharray="7 5"/>
    ${tag(268, 184, 'したの はし', 232, 164, 13)}${tag(34, 184, 'おなか', 90, 166, 13)}${tag(286, 26, 'かがみ', 260, 50, 12.5)}${B(204, 226, 'おなかと くらべる', WHITE, 15)}`);

  // ---------- ドアが 2つの かごを みる ----------
  add('mirror-look-through', '320 236', 'まえとうしろにドアがあるエレベーターでは、かがみがどこにあり、どんなかたちかをみる', `
    ${bg(236, '#dfe6d6')}<rect y="194" width="320" height="42" fill="#a98a63"/><rect y="194" width="320" height="4" fill="#c9ab7e"/><path d="M42 0H54V40H42ZM266 0H278V40H266Z" fill="#a9a08c"/><rect x="54" width="212" height="236" fill="#5d6c76"/>
    <rect x="58" y="24" width="204" height="180" rx="4" fill="#c47f45"/><rect x="58" y="34" width="204" height="160" fill="#fbeecb"/><rect x="58" y="34" width="204" height="7" fill="#fffaf0"/><path d="M58 194H262V199H58Z" fill="#8a6449"/><path d="M80 146H240" stroke="#d9bd8a" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 41h13v153h-13zM249 41h13v153h-13z" fill="#93a1a8"/><path d="M58 41h5v153h-5zM249 41h5v153h-5z" fill="#d3dbde"/>
    ${plant(20, 194)}${plant(300, 194)}
    ${shadow(136, 194, 24, 3)}${kid(136, 158, 1.9, { top: '#e5b844', bottom: '#4f6f8c', head: -24, long: true })}
    <circle cx="164" cy="104" r="3.500" fill="${WHITE}" stroke="#c4a677"/><circle cx="174" cy="94" r="5" fill="${WHITE}" stroke="#c4a677"/>
    ${tag(160, 58, 'かがみは どこ？', null, null, 14)}<rect x="182" y="76" width="62" height="56" rx="14" fill="${WHITE}" stroke="#c4a677"/>${glass(191, 88, 13, 30)}${convex(227, 103, 12)}${B(213.5, 90, '？', RED, 13)}
    ${tag(28, 70, 'ドア', 64, 90, 13)}${tag(292, 70, 'ドア', 256, 90, 13)}${tag(160, 218, 'みる だけ', null, null, 14)}`);
})();
