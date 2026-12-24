// 説明図：そらとけしき その47（そらの くも）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const two = (x, y, a, b, c = INK, z = 12.5) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : 1), 0))) * z + 18; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="12" fill="${WHITE}"/>${T(x, y - 4, a, z, c, 'middle', 700)}${T(x, y + 13, b, z)}</g>`; };
  const pan = (x, y, w, h, s) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  const hills = (y, a, b, h) => `<path d="M0 ${y}Q60 ${y - 26} 130 ${y - 6}T250 ${y - 14}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y - 2} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  // わたぐも：そこが たいら（x まんなか、y そこ、はば 100*s）
  const cum = (x, y, s, a = '#ffffff', b = '#c0cedd', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})"${o < 1 ? ` opacity="${o}"` : ''}><path d="M-46 0C-60 0 -61 -19 -46 -21C-47 -38 -27 -45 -17 -35C-11 -57 18 -57 23 -36C37 -43 50 -32 45 -20C60 -19 60 0 47 0Z" fill="${b}"/><path d="M-46 -5C-56 -7 -55 -19 -43 -20C-44 -36 -27 -41 -17 -32C-10 -54 14 -54 19 -34C32 -40 42 -30 38 -20C30 -26 20 -22 18 -14C8 -20 -6 -16 -8 -9C-18 -14 -32 -12 -34 -5C-38 -7 -43 -6 -46 -5Z" fill="${a}"/></g>`;
  // にゅうどうぐも（y そこ、たかさ 150*s）
  const nyu = (x, y, s, b = '#a9b9cc', a = '#ffffff') => {
    const rows = [[[-4, -106, 19], [18, -104, 14]], [[-24, -80, 20], [14, -80, 23]], [[-38, -48, 21], [0, -50, 25], [36, -48, 21]], [[-46, -16, 17], [-18, -18, 20], [16, -18, 20], [46, -16, 17]]];
    const disc = (r, k, d, c) => `<path d="${r.map(([p, q, z]) => `${(m => `M${p + d - m} ${q + d}a${m} ${m} 0 1 0 ${2 * m} 0a${m} ${m} 0 1 0 ${-2 * m} 0`)(Math.round(z * k))}`).join('')}" fill="${c}"/>`;
    return `<svg x="${f1(x - 84 * s)}" y="${f1(y - 150 * s)}" width="${f1(168 * s)}" height="${f1(150 * s)}" viewBox="-84 -150 168 150"><path d="M-80 -133Q-46 -147 0 -147T82 -135Q56 -122 20 -114H-20Q-50 -121 -80 -133Z" fill="${b}"/><path d="M-80 -133Q-46 -147 0 -147T70 -139Q30 -134 8 -120H-18Q-50 -124 -80 -133Z" fill="${a}"/>${rows.map(r => disc(r, 1.2, 0, b) + disc(r, 1.06, -3, a)).join('')}<path d="M-66 -12Q-40 -4 -20 -10T24 -9T66 -14V-4Q66 0 60 0H-60Q-66 0 -66 -4Z" fill="${b}"/></svg>`;
  };
  // みずの つぶ・こおりの つぶ・ちり
  const wat = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9fd0"/><path d="M${f1(x - r * 0.55)} ${f1(y - r * 0.1)}A${f1(r * 0.6)} ${f1(r * 0.6)} 0 0 1 ${x} ${f1(y - r * 0.6)}" stroke="${WHITE}" stroke-width="${f1(Math.max(1.2, r * 0.24))}" stroke-linecap="round" fill="none"/>`;
  const ice = (x, y, r, c = '#8fc4d8') => { const p = k => Array.from({ length: 6 }, (_, i) => `${f1(x + r * k * Math.cos(i * Math.PI / 3 + 0.3))} ${f1(y + r * k * Math.sin(i * Math.PI / 3 + 0.3))}`); return `<path d="M${p(1).join('L')}Z" fill="${c}"/><path d="M${p(0.72).join('L')}Z" fill="#eefafd"/>`; };
  const dust = (x, y, r, c = '#8f7458') => `<path transform="translate(${x} ${y}) scale(${f2(r / 10)})" d="M-9 -3L-3 -9L5 -8L10 -1L7 7L-1 10L-8 6Z" fill="${c}"/><path transform="translate(${x} ${y}) scale(${f2(r / 10)})" d="M-9 -3L-3 -9L5 -8L0 -1Z" fill="${WHITE}" opacity=".25"/>`;
  // むしめがね
  const lens = (id, x, y, r, s, rot = 45, c = '#7a8a9a') => `<path transform="rotate(${rot} ${x} ${y})" d="M${x + r} ${y}H${x + r + r * 0.62}" stroke="#8a6449" stroke-width="${f1(r * 0.2)}" stroke-linecap="round"/><defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5"/>`;
  const house = (x, y, s, w = '#f0e4cc', r = '#b8705a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0V-20H16V0Z" fill="${w}"/><path d="M8 -20H16V0H8Z" fill="${INK}" opacity=".1"/><path d="M-21 -19L-11 -34H11L21 -19Z" fill="${r}"/><path d="M-10 -14h8v8h-8Z" fill="#7fa8bd"/><path d="M3 -14H10V0H3Z" fill="#8a6449"/></g>`;
  const DAY = [[0, '#7fb8dc'], [1, '#d9ecf0']];
  // 10しゅるいの くも（100×70 の なかに かく）
  const puff = (p, r, a = '#ffffff', b = '#c0cedd') => dots(p.map(([x, y]) => [f1(x + r * 0.2), f1(y + r * 0.35)]), r, b) + dots(p, f1(r * 0.88), a);
  const grid = (n, m, x, y, dx, dy, k) => Array.from({ length: n * m }, (_, i) => { const c = i % n, q = i / n | 0; return [f1(x + c * dx + q * k + Math.sin(i * 2.3) * dx * 0.13), f1(y + q * dy + Math.cos(i * 1.7) * dy * 0.16 - c * dy * 0.14)]; });
  const flock = p => puff(p.flatMap(([x, y]) => [[Math.round(x - 5), Math.round(y)], [Math.round(x), Math.round(y - 3)], [Math.round(x + 5), Math.round(y)]]), 5, '#ffffff', '#a3bad0');
  const rain = (x0, x1, y0, y1, n, c = '#5f8fbc', w = 2) => `<path d="${Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * (i + 0.5) / n, y = y0 + (i * 0.618 % 1) * (y1 - y0 - 12); return `M${f1(x)} ${f1(y)}l-3 11`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const KUMO = {
    suji: () => `<path d="M8 40Q34 34 58 18Q72 9 84 14M16 50Q44 44 70 26Q82 19 92 23M30 56Q52 52 76 38M6 30Q22 28 38 16" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M20 44Q46 36 66 20M34 50Q60 40 84 28M12 34Q26 30 44 18" stroke="#ffffff" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".7"/>`,
    uroko: () => puff(grid(9, 4, 9, 22, 10, 11, 1.5), 3.2, '#ffffff', '#b4cce0'),
    usu: () => `<path d="M0 14Q30 8 60 13T100 11V52Q70 58 40 53T0 56Z" fill="#ffffff" opacity=".42"/><path d="M0 24Q36 17 66 22T100 20V42Q66 48 34 43T0 45Z" fill="#ffffff" opacity=".35"/>`,
    hitsuji: () => flock(grid(4, 3, 14, 23, 25, 19, 3)),
    oboro: () => `<path d="M0 6Q50 0 100 6V54Q74 60 50 54T0 56Z" fill="#c3ced8"/><path d="M0 16Q40 10 100 18V30Q50 24 0 32ZM0 42Q50 36 100 42V49Q50 43 0 50Z" fill="#dbe3e9"/>`,
    ama: () => `<path d="M0 0H100V34Q88 42 76 36Q62 44 48 37Q34 44 22 36Q10 42 0 35Z" fill="#8a97a6"/><path d="M0 0H100V20Q86 27 72 21Q56 28 40 21Q22 28 0 20Z" fill="#a5b1be"/>${rain(4, 100, 40, 70, 13, '#4f7fae', 2)}`,
    une: () => [[50, 18, 44, 6], [46, 33, 46, 8], [52, 51, 50, 10]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y + 2}" rx="${a}" ry="${b}" fill="#9fb0c2"/><path d="M${x - a + 2} ${y}Q${x - a * 0.7} ${y - b * 1.2} ${x - a * 0.4} ${y - b * 0.7}Q${x - a * 0.1} ${f1(y - b * 1.5)} ${x + a * 0.2} ${y - b * 0.7}Q${x + a * 0.6} ${f1(y - b * 1.4)} ${x + a - 3} ${y}Q${x} ${y + b * 0.8} ${x - a + 2} ${y}Z" fill="#f1f5f8"/>`).join(''),
    kiri: () => `<path d="M0 60L24 36L42 54L66 30L100 58V70H0Z" fill="#7f9f90"/><path d="M0 34Q26 26 52 33T100 30V52Q70 58 44 52T0 56Z" fill="#e6ecee" opacity=".88"/><path d="M0 44Q30 38 60 44T100 42V48Q60 52 0 50Z" fill="#c9d5da" opacity=".8"/>`,
    wata: () => cum(50, 54, 0.78),
    nyu: () => nyu(50, 67, 0.43),
  };
  const kumo = (k, x, y, w, h, id, r = 8, sky) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky || { ama: '#c4d2dc', oboro: '#9fbdd2', kiri: '#b4d0dc' }[k] || '#6fabd6'}"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice">${KUMO[k]()}</svg></g>`;
  // なふだ（ひろさを きめる・なんぎょうでも）
  const plate = (x, y, w, ls, z = 12, c = INK) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${ls.length * (z + 3) + 7}" rx="9" fill="${WHITE}"/>${ls.map((s, i) => T(x, y + (i + 1) * (z + 3), s, z, i ? '' : c, 'middle', i ? '' : 700)).join('')}</g>`;
  // よこむき（みぎ）の ひと
  const side = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31" r="8.600" fill="${o.skin || '#f3cfae'}"/><path d="M8 -31L10.200 -29.500L8 -28Z" fill="#f3cfae"/><path d="M7.600 -34.500C6 -40 2 -41.500 -2 -41.200C-8 -41 -11 -36 -9.600 -28C-9 -24 -6 -22 -3 -22.600L-2.500 -31C0 -34 4 -35.500 7.600 -34.500Z" fill="${o.hair || '#5a4334'}"/><circle cx="-1.500" cy="-30" r="1.700" fill="#e8bd98"/><circle cx="5" cy="-31" r="1" fill="${INK}"/><circle cx="4" cy="-28" r="1.500" fill="#e3aab2"/>${o.mouth2 || `<path d="M5.500 -26Q6.800 -25.500 7.500 -26.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}</g>`;

  // ---------- 300トン ----------
  add('cld-weight', '320 312', '1ぺん 1キロメートルの はこに はいる わたぐもの みずは、やく 300トン。1リットルの パック やく 30まんぼん ぶん', `${back('x-cld-weight-s', 268, DAY)}${hills(218, '#a4c79a', '#7fae78', 268)}
    ${[18, 42, 66, 96, 124].map((x, i) => house(x, 246 + i % 2 * 5, 0.42, '#f0e4cc', ['#b8705a', '#6f8aa4'][i % 2])).join('')}${tree(150, 250, 0.5)}${tree(82, 256, 0.4)}
    <path d="M14 52L38 30H164V154L140 176H14Z" fill="#ffffff" opacity=".2"/><path d="M38 30V154H164M38 154L14 176" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>${cum(88, 138, 1.12)}<path d="M14 52L38 30H164L140 52Z" fill="#ffffff" opacity=".28"/><path d="M140 52L164 30V154L140 176Z" fill="#4f86ae" opacity=".2"/><path d="M14 52H140V176H14ZM14 52L38 30H164V154L140 176M140 52L164 30" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linejoin="round"/>
    <g class="lb">${T(182, 122, '＝', 26, INK, 'middle', 700)}</g>
    ${shadow(256, 238, 56)}${[[212, 236], [234, 236], [256, 236], [278, 236], [300, 236], [223, 201], [245, 201], [267, 201], [289, 201], [234, 166], [256, 166], [278, 166], [245, 131], [267, 131]].map(([x, y]) => `<path d="M${x - 9} ${y - 24}H${x + 9}V${y}H${x - 9}Z" fill="${WHITE}"/><path d="M${x + 4} ${y - 24}H${x + 9}V${y}H${x + 4}Z" fill="#cfd8de"/><path d="M${x - 9} ${y - 24}L${x - 6} ${y - 31}H${x + 6}L${x + 9} ${y - 24}ZM${x - 6} ${y - 34}H${x + 6}V${y - 31}H${x - 6}Z" fill="#8fbcd8"/><path d="M${x - 9} ${y - 14}H${x + 9}V${y - 6}H${x - 9}Z" fill="#4f8fc4"/>`).join('')}
    ${tag(84, 194, '1ぺん 1キロメートル', null, null, 13)}${plate(256, 44, 112, ['やく 30まんぼん', '1リットルの パック'], 12, '#33618a')}
    ${cap(268, '#46708a', 'わたぐもの なかの みずは やく 300トン', 14)}`);

  // ---------- しろい いき ----------
  add('cld-breath', '320 300', 'さむい ひの しろい いきも、そらの くもも、あたたかく しめった くうきが ひえて できた つぶ', `${back('x-cld-breath-s', 256, [[0, '#86aecb'], [1, '#dfe8ec']])}${cum(238, 78, 1.35)}<path d="M0 176Q60 156 130 170T260 162T320 168V256H0Z" fill="#c4d2da"/><path d="M0 206Q120 192 320 206V256H0Z" fill="#eef3f5"/><path d="M0 232Q160 220 320 234V256H0Z" fill="#dbe5ea"/>
    <path d="M286 206V150M286 176L304 158M286 168L270 152M286 158L294 144" stroke="#7a6a60" stroke-width="4" stroke-linecap="round"/><path d="M299 161L305 155M268 149L273 153" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${shadow(74, 246, 30)}${side(74, 246, 3.6, { top: '#c9634e', bottom: '#4a566c', mouth2: `<ellipse cx="7" cy="-26.200" rx="1.300" ry="1.600" fill="#8a4a42"/>` })}<g transform="translate(74 246) scale(3.6)"><path d="M-8 -24.500Q0 -20.500 7.500 -23.500L7.500 -19.500Q0 -17 -8 -20.500Z" fill="#e6b85c"/><path d="M-7 -22L-11 -13L-6.500 -12L-4 -20Z" fill="#cf9c40"/><path d="M-10 -33Q-10 -43.500 0 -43.500T8.500 -35.500Q0 -38.500 -10 -33Z" fill="#4f7f9c"/><circle cx="-1" cy="-44" r="2.600" fill="${WHITE}"/><circle cx="-8.900" cy="-12.200" r="2.500" fill="#4f7f9c"/><circle cx="8.900" cy="-12.200" r="2.500" fill="#4f7f9c"/></g>
    <path d="M102 151Q116 140 126 146" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>${cum(150, 164, 0.52, '#ffffff', '#d3dfe8', 0.95)}<circle cx="116" cy="153" r="6" fill="${WHITE}" opacity=".85"/>${dots([[134, 150], [146, 144], [158, 152], [168, 156], [150, 158]], 1.6, '#7fb0d4')}${dots([[204, 52], [222, 60], [240, 40], [258, 54], [274, 60], [236, 66], [214, 36]], 2, '#7fb0d4')}
    ${tag(196, 134, 'しろい いき', 160, 148, 13.5)}${tag(262, 98, 'そらの くも', 254, 66, 13.5)}${plate(224, 200, 160, ['あたたかく しめった くうきが', 'ひえて できた つぶ'], 11.5)}
    ${cap(256, '#4f6a7c', 'しろい いきも くもの なかま', 15)}`);

  // ---------- そこの たかさ ----------
  add('cld-look', '320 290', 'たいようを せなかに して、わたぐもの そこの たかさが そろって いるか みる', `${back('x-cld-look-s', 246, DAY)}${sun(32, 40, 17)}${hills(196, '#a4c79a', '#83b07c', 246)}<path d="M0 226Q160 214 320 226V246H0Z" fill="#6f9f68"/>${tree(292, 226, 0.8)}${tree(262, 222, 0.55, '#74ac84')}
    ${cum(136, 104, 0.62)}${cum(208, 104, 0.76)}${cum(284, 104, 0.66)}<path d="M92 106H318" stroke="#c9583c" stroke-width="2.500" stroke-dasharray="7 5"/>
    <path d="M46 58L64 92" stroke="#f2cf6b" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>
    ${shadow(92, 236, 24)}${side(92, 236, 2.7, { top: '#5a7fb8', bottom: '#4a4a5c', arm: arms('M-6 -21.500L-8.600 -13.500M5 -21.500L16 -29', '#5a7fb8', [[-8.9, -12.2], [17.3, -30]]) })}
    ${tag(44, 162, 'せなかがわ', 78, 188, 12.5)}${tag(226, 134, 'そこの たかさは？', 208, 106, 13.5)}
    ${cap(246, '#4a7050', 'そこが そろって いるか みよう', 15)}`);

  // ---------- 10しゅるい ----------
  add('cld-ten', '320 290', 'くもの かたちは 10しゅるい', `${bg(290, '#cfdfe4')}<path d="M0 0H320V122H0Z" fill="#bcd4de"/>
    ${[['suji', 'すじ'], ['uroko', 'うろこ'], ['usu', 'うす'], ['hitsuji', 'ひつじ'], ['oboro', 'おぼろ'], ['ama', 'あま'], ['une', 'うね'], ['kiri', 'きり'], ['wata', 'わた'], ['nyu', 'にゅうどう']].map(([k, s], i) => { const x = 3 + (i % 5) * 63, y = i < 5 ? 8 : 130; return `<rect x="${x}" y="${y}" width="62" height="108" rx="9" fill="${WHITE}"/>${kumo(k, x + 3, y + 3, 56, 68, `x-cld-ten-${k}`, 7)}<g class="lb">${T(x + 31, y + 85, s, 11.5, '', 'middle', 700)}${T(x + 31, y + 100, 'ぐも', 11.5)}</g>`; }).join('')}
    ${cap(246, '#46708a', 'くもは 10しゅるいに わける', 15.5)}`);

  // ---------- たかさで 3つ ----------
  add('cld-levels', '320 312', 'たかさで 3つに わける。たかい くもは 5〜13キロ、まんなかは 2〜7キロ、ひくい くもは 2キロまで', (() => {
    const Y = k => f1(250 - k * 17.5);
    return `${back('x-cld-levels-s', 268, [[0, '#4f8abf'], [1, '#d4e8ec']])}<path d="M0 250Q160 244 320 250V268H0Z" fill="#7fae78"/>${house(66, 258, 0.5)}${tree(92, 258, 0.5)}${tree(150, 260, 0.45)}
    ${[[56, 13, 5], [146, 7, 2], [236, 2, 0]].map(([x, a, b]) => `<rect x="${x}" y="${Y(a)}" width="80" height="${f1(Y(b) - Y(a))}" fill="#ffffff" opacity=".26"/><path d="M${x} ${Y(a)}H${x + 80}M${x} ${Y(b)}H${x + 80}" stroke="${WHITE}" stroke-width="2.500"/>`).join('')}
    <path d="M44 14V250${[0, 2, 5, 7, 13].map(k => `M38 ${Y(k)}H50`).join('')}" stroke="${WHITE}" stroke-width="3"/><path d="M50 ${Y(5)}H56M50 ${Y(7)}H146M50 ${Y(2)}H146M136 ${Y(2)}H236" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 4"/>
    ${pan(56, 30, 80, 56, `<g transform="scale(.8)">${KUMO.suji()}</g>`)}${pan(146, 144, 80, 66, `<g transform="translate(1 6) scale(.76)">${KUMO.hitsuji()}</g>`)}${cum(276, 246, 0.6)}
    <g class="lb">${[0, 2, 5, 7, 13].map(k => `<rect x="4" y="${Y(k) - 9}" width="33" height="18" rx="9" fill="${WHITE}"/>${T(20.5, +Y(k) + 4.5, k, 13, INK, 'middle', 700)}`).join('')}${T(22, 48, 'キロ', 12, '#ffffff', 'middle', 700)}</g>
    ${plate(96, 92, 78, ['たかい', '（じょうそう）', '5〜13キロ'], 11.5, '#33618a')}${plate(186, 66, 92, ['まんなか', '（ちゅうそう）', '2〜7キロ'], 11.5, '#33618a')}${plate(274, 150, 82, ['ひくい', '（かそう）', '2キロまで'], 11.5, '#33618a')}
    ${cap(268, '#3f6a86', 'たかさで 3つに わける', 15.5)}`;
  })());

  // ---------- たかさごとの なかま ----------
  add('cld-table', '320 312', 'たかい ところに 3しゅるい、まんなかに 3しゅるい、ひくい ところに 4しゅるい', `${bg(312, '#5f9acb')}<path d="M0 88H320V178H0Z" fill="#8fbfdc"/><path d="M0 178H320V268H0Z" fill="#c4dfe6"/><path d="M0 254Q160 244 320 254V268H0Z" fill="#8fb886"/>
    ${[['たかい', '3しゅるい', ['suji', 'uroko', 'usu'], 'すじ・うろこ・うすぐも'], ['まんなか', '3しゅるい', ['hitsuji', 'oboro', 'ama'], 'ひつじ・おぼろ・あまぐも'], ['ひくい', '4しゅるい', ['une', 'kiri', 'wata', 'nyu'], 'うね・きり・わた・にゅうどうぐも']].map(([a, b, ks, t], i) => { const y = 6 + i * 88, n = ks.length, w = n > 3 ? 54 : 74, g = (236 - n * w) / (n - 1 || 1); return `${plate(40, y + 20, 68, [a, b], 13, '#33618a')}${ks.map((k, j) => { const x = f1(80 + j * (w + g)); return `<rect x="${x - 2.5}" y="${y - 0.5}" width="${w + 5}" height="57" rx="9" fill="${WHITE}"/>${kumo(k, x, y + 2, w, 52, `x-cld-table-${k}`, 7)}`; }).join('')}${tag(198, y + 70, t, null, null, 12.5)}`; }).join('')}
    ${cap(268, '#3f6a86', 'たかさごとの くもの なかま', 15.5)}`);

  // ---------- すじぐも ----------
  add('cld-high', '320 300', 'いちばん たかい すじぐもは、こおりの つぶで できて いる', `${back('x-cld-high-s', 256, [[0, '#3f7ab4'], [1, '#cfe4ea']])}
    <path d="M-10 92Q60 80 118 44Q148 26 178 34M10 112Q82 98 146 58Q176 42 204 50M40 124Q100 112 152 84M-10 66Q36 60 78 30M96 22Q124 6 156 10" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M0 102Q72 88 134 48M30 118Q96 104 160 68M0 78Q50 68 96 34M70 26Q104 8 140 4M118 108Q160 90 190 70" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/>
    <path d="M0 206L44 172L78 196L118 162L166 204L214 184L320 214V256H0Z" fill="#86a5a4"/><path d="M118 162L166 204L140 206L122 184Z" fill="#6f908f"/><path d="M0 226Q160 212 320 226V256H0Z" fill="#7fa876"/>${tree(20, 240, 0.6)}${tree(82, 244, 0.5)}${house(52, 246, 0.6)}
    <circle cx="150" cy="70" r="13" fill="none" stroke="${WHITE}" stroke-width="3"/><path d="M140 79L180 164M163 66L236 82" stroke="${WHITE}" stroke-width="2.500"/>
    ${lens('x-cld-high-c', 236, 148, 66, `${bg(256, '#a9d0e6')}${[[204, 118, 14], [240, 104, 11], [270, 124, 13], [222, 150, 17], [258, 156, 15], [194, 158, 9], [234, 186, 13], [282, 164, 10], [208, 188, 10], [264, 190, 11], [244, 130, 8]].map(p => ice(...p, '#5fa4c8')).join('')}`, 50, WHITE)}
    ${tag(64, 146, 'いちばん たかい', null, null, 12.5)}${tag(250, 46, 'すじぐも', 200, 50, 14)}${tag(156, 232, 'こおりの つぶ', 226, 192, 13.5)}
    ${cap(256, '#3f6a86', 'すじぐもは こおりで できて いる', 15)}`);

  // ---------- せき と そう ----------
  add('cld-two', '320 320', 'もくもくの「せき」の なかまと、うすく ひろがる「そう」の なかま', `${back('x-cld-two-s', 276, [[0, '#4f8abf'], [1, '#cfe4e8']])}<path d="M160 0V276" stroke="${WHITE}" stroke-width="2.500" opacity=".6"/>${hills(262, '#a4c79a', '#83b07c', 276)}
    ${puff(grid(12, 4, 20, 62, 9.8, 9, 2), 3.1, '#ffffff', '#a9c4dc')}<g transform="translate(10 118) scale(1.3)">${flock(grid(4, 3, 14, 9, 26, 16, 2))}</g>${cum(76, 252, 1.15)}
    <path d="M168 58Q206 48 246 56T314 52V92Q276 100 240 93T168 98Z" fill="#ffffff" opacity=".4"/><path d="M168 70Q210 62 250 68T314 64V80Q270 86 168 84Z" fill="#ffffff" opacity=".35"/><path d="M168 122Q206 112 250 120T314 116V156Q270 166 236 158T168 162Z" fill="#c3ced8"/><path d="M168 132Q220 124 314 134V142Q230 134 168 144Z" fill="#dfe6eb"/><path d="M160 206Q200 196 246 204T320 200V250Q280 258 240 251T160 256Z" fill="#eef2f3" opacity=".9"/><path d="M160 226Q220 218 320 228V238Q240 230 160 240Z" fill="#cfd9dd"/>
    ${plate(80, 6, 118, ['もくもく', '「せき」の なかま'], 13, '#b8583c')}${plate(240, 6, 118, ['うすく ひろがる', '「そう」の なかま'], 13, '#33618a')}
    ${tag(160, 78, 'たかい', null, null, 13)}${tag(160, 214, 'ひくい', null, null, 13)}
    ${cap(276, '#46708a', 'もくもくと ひろがる の 2つの なかま', 14)}`);

  // ---------- のこりの 4つ ----------
  add('cld-four', '320 312', 'うねぐもは あいだ、あまぐもは あめ、にゅうどうぐもは かみなり、すじぐもは たかい すじ', `${bg(312, '#a9c4d0')}
    ${[['une', 'うねぐも', 'あいだ'], ['ama', 'あまぐも', 'あめ'], ['nyu', 'にゅうどうぐも', 'かみなり'], ['suji', 'すじぐも', 'たかい すじ']].map(([k, a, b], i) => { const x = 8 + i % 2 * 156, y = i < 2 ? 8 : 138; return `<rect x="${x - 3}" y="${y - 3}" width="154" height="128" rx="13" fill="${WHITE}"/>${k === 'nyu' ? `<defs><clipPath id="x-cld-four-n"><rect x="${x}" y="${y}" width="148" height="88" rx="10"/></clipPath></defs><g clip-path="url(#x-cld-four-n)"><rect x="${x}" y="${y}" width="148" height="88" fill="#5f8fb8"/>${nyu(x + 74, y + 66, 0.42, '#8a9ab0')}<path d="M${x} ${y + 82}Q${x + 74} ${y + 76} ${x + 148} ${y + 82}V${y + 90}H${x}Z" fill="#7fa876"/><path d="M${x + 78} ${y + 62}L${x + 66} ${y + 74}H${x + 74}L${x + 68} ${y + 86}L${x + 86} ${y + 70}H${x + 78}L${x + 86} ${y + 62}Z" fill="#ffd84f"/></g>` : kumo(k, x, y, 148, 88, `x-cld-four-${k}`, 10)}<g class="lb">${T(x + 74, y + 103, a, 13.5, '', 'middle', 700)}${T(x + 74, y + 119, b, 12.5, '#33618a', 'middle', 700)}</g>`; }).join('')}
    ${cap(268, '#46708a', 'のこりの 4つの くも', 16)}`);

  // ---------- 「らん」の つく くも ----------
  add('cld-rain', '320 312', 'なまえに「らん」が つく あまぐもと にゅうどうぐもが、あめを ふらせる', `${back('x-cld-rain-s', 268, [[0, '#9fb4c4'], [1, '#dbe5e6']])}<path d="M160 0H320V268H160Z" fill="#6fa4c8"/><path d="M160 150H320V268H160Z" fill="#a9c8d8"/><path d="M0 232Q80 222 160 232T320 230V268H0Z" fill="#7fa57c"/><path d="M0 248Q160 238 320 248V268H0Z" fill="#6b9169"/>
    <path d="M0 0H160V106Q146 118 130 108Q112 122 92 110Q74 122 54 110Q36 120 20 108Q8 114 0 108Z" fill="#7d8a99"/><path d="M0 0H160V70Q138 82 116 72Q90 84 62 72Q32 84 0 70Z" fill="#94a1af"/><path d="M0 0H160V34Q120 46 84 36Q40 48 0 34Z" fill="#aab6c2"/>
    ${rain(6, 158, 118, 236, 26, '#4f7fae', 2.4)}${rain(204, 280, 152, 236, 24, '#3f76a8', 2.8)}${nyu(240, 152, 0.92, '#8fa0b5')}
    ${house(34, 250, 0.8)}${tree(74, 250, 0.8)}${house(118, 252, 0.75, '#ece4d4', '#6f8aa4')}${tree(296, 248, 0.8)}${house(240, 252, 0.8, '#f0e4cc', '#a86a5a')}<path d="M160 0V268" stroke="${WHITE}" stroke-width="3"/>
    ${plate(80, 146, 128, ['あまぐも', '（らんそううん）'], 13, '#33618a')}${plate(240, 176, 128, ['にゅうどうぐも', '（せきらんうん）'], 13, '#33618a')}
    ${cap(268, '#4a6478', '「らん」の つく くもが あめを ふらせる', 13.5)}`);
})();
