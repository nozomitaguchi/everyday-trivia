// 説明図：そらとけしき その48（そらの くも）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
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
  // むしめがね
  const house = (x, y, s, w = '#f0e4cc', r = '#b8705a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0V-20H16V0Z" fill="${w}"/><path d="M8 -20H16V0H8Z" fill="${INK}" opacity=".1"/><path d="M-21 -19L-11 -34H11L21 -19Z" fill="${r}"/><path d="M-10 -14h8v8h-8Z" fill="#7fa8bd"/><path d="M3 -14H10V0H3Z" fill="#8a6449"/></g>`;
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

  // あたまの まるい にゅうどうぐも（n だんめまで、たかさ n4=146 n3=122 n2=94 n1=60 の s ばい）
  const moku = (x, y, s, n = 4, b = '#a9b9cc', a = '#ffffff', c = '#dfe7ef') => {
    const rows = [[[-14, -104, 19], [10, -118, 22], [22, -98, 17]], [[-28, -76, 22], [2, -86, 24], [28, -74, 21]], [[-42, -46, 21], [-12, -54, 26], [20, -52, 25], [44, -42, 19]], [[-54, -18, 17], [-28, -22, 21], [4, -22, 24], [34, -20, 21], [56, -15, 15]]].slice(4 - n);
    const disc = (r, k, dx, dy, c) => `<path d="${r.map(([p, q, z]) => { const m = Math.round(z * k); return `M${p + dx - m} ${q + dy}a${m} ${m} 0 1 0 ${2 * m} 0a${m} ${m} 0 1 0 ${-2 * m} 0`; }).join('')}" fill="${c}"/>`;
    return `<svg x="${f1(x - 84 * s)}" y="${f1(y - 150 * s)}" width="${f1(168 * s)}" height="${f1(150 * s)}" viewBox="-84 -150 168 150">${rows.map(r => disc(r, 1.18, 2, 2, b) + disc(r, 1.08, 0, 0, c) + disc(r, 0.92, -2, -2, a)).join('')}<path d="M-72 -10Q-44 -4 -20 -9T26 -8T74 -12V-4Q74 0 66 0H-64Q-72 0 -72 -4Z" fill="${b}"/></svg>`;
  };
  // うしろむきの ひと
  const rear = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31.200" r="9.200" fill="${o.hair || '#5a4334'}"/><path d="M-5 -37Q-1 -39.500 3 -38" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".25"/>${o.long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${o.hair || '#5a4334'}"/>` : ''}</g>`;
  // とけい（h じ m ふん）
  const clock = (x, y, r, h, m) => { const p = (a, l) => `${f1(x + Math.sin(a) * l * r)} ${f1(y - Math.cos(a) * l * r)}`; const H = (h + m / 60) * Math.PI / 6, M = m * Math.PI / 30; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a4f"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.82)}" fill="${WHITE}"/><path d="${[0, 1, 2, 3].map(i => `M${p(i * Math.PI / 2, 0.66)}L${p(i * Math.PI / 2, 0.74)}`).join('')}" stroke="#8a93a0" stroke-width="2"/><path d="M${x} ${y}L${p(H, 0.4)}" stroke="${INK}" stroke-width="${f1(r * 0.13)}" stroke-linecap="round"/><path d="M${x} ${y}L${p(M, 0.62)}" stroke="${INK}" stroke-width="${f1(r * 0.09)}" stroke-linecap="round"/>`; };
  // ひこうき（みぎむき）
  const plane = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -3L-34 -15H-28L-18 -4Z" fill="#c9634e"/><path d="M-30 -2Q-28 -7 -18 -7H18Q28 -6 30 0Q26 5 16 5H-16Q-26 5 -30 -2Z" fill="${WHITE}"/><path d="M-29 0Q0 3 30 0Q26 5 16 5H-16Q-26 5 -29 0Z" fill="#c4ced8"/><path d="M4 1L-10 15H-16L-8 1Z" fill="#9fb0c0"/><path d="M-14 -3h.1M-7 -3h.1M0 -3h.1M7 -3h.1M14 -3h.1" stroke="#5f8fb0" stroke-width="3.200" stroke-linecap="round"/><path d="M21 -5Q26 -4 28 -2H21Z" fill="#5f8fb0"/></g>`;

  // ---------- したから うえまで ----------
  add('cld-tall', '320 312', 'にゅうどうぐもは、そこは ひくい ところ、てっぺんは たかい ところまで とどく', `<rect width="320" height="82" fill="#4f8abf"/><rect y="82" width="320" height="84" fill="#84b6da"/><rect y="166" width="320" height="102" fill="#bfdcea"/><path d="M0 82H320M0 166H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="6 6"/>
    ${hills(256, '#a4c79a', '#7fae78', 268)}${house(118, 264, 0.5)}${tree(142, 264, 0.45)}${tree(296, 264, 0.55)}
    ${nyu(194, 240, 1.52)}${cum(44, 226, 0.62)}
    ${tag(38, 18, 'たかい', null, null, 13)}${tag(38, 100, 'まんなか', null, null, 13)}${tag(38, 184, 'ひくい', null, null, 13)}${tag(44, 242, 'わたぐも', null, null, 12)}
    ${cap(268, '#3f6a86', 'にゅうどうぐもは うえまで つきぬける', 14)}`);

  // ---------- よびな ----------
  add('cld-nick', '320 312', 'ひつじの むれのような ひつじぐも、さかなの うろこのような うろこぐも、わたのような わたぐも', (() => {
    const it = {
      hitsuji: `<path d="M-9 8V20M-4 9V21M5 9V21M10 8V20" stroke="#6f5d50" stroke-width="2.800" stroke-linecap="round"/>${puff([[-10, 2], [-4, -4], [4, -5], [10, 0], [8, 6], [-1, 7], [-8, 7], [0, 1]], 7, '#ffffff', '#d3d6d2')}<ellipse cx="-15" cy="-3" rx="6" ry="7.500" fill="#6f5d50"/><path d="M-10 -8L-5 -9L-9 -4Z" fill="#5d4d42"/><circle cx="-17" cy="-4" r="1.200" fill="${WHITE}"/>`,
      uroko: `<path d="M12 0L23 -9Q20 0 23 9Z" fill="#4f7f9c"/><path d="M-21 0Q-12 -13 3 -12Q14 -8 16 0Q14 8 3 12Q-12 13 -21 0Z" fill="#7fb0c8"/><path d="${[[-6, -5], [-6, 1], [-6, 7], [0, -8], [0, -2], [0, 4], [0, 10], [6, -5], [6, 1], [6, 7], [11, -2], [11, 4]].map(([x, y]) => `M${x} ${y - 3}a3 3 0 0 0 0 6`).join('')}" stroke="${WHITE}" stroke-width="1.400" fill="none"/><path d="M-11 -9Q-7 0 -11 9" stroke="#4f7f9c" stroke-width="1.600" fill="none"/><circle cx="-15" cy="-2" r="1.700" fill="${INK}"/>`,
      wata: `<path d="M0 6V24" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>${puff([[-8, -1], [0, -8], [8, -1], [0, 2], [-4, -4], [5, -4]], 9, '#ffffff', '#d9d6cc')}<path d="M0 15Q-10 13 -13 4Q-5 6 0 13Q5 6 13 4Q10 13 0 15Z" fill="#a37a52"/>`,
    };
    return `${bg(312, '#cfdfe4')}<path d="M0 0H320V134H0Z" fill="#bcd4de"/>${[['hitsuji', 'ひつじぐも'], ['uroko', 'うろこぐも'], ['wata', 'わたぐも'], ['suji', 'すじぐも']].map(([k, s], i) => { const x = 8 + i % 2 * 156, y = i < 2 ? 8 : 138; return `<rect x="${x - 3}" y="${y - 3}" width="154" height="126" rx="13" fill="${WHITE}"/>${kumo(k, x, y, 148, 96, `x-cld-nick-${k}`, 10)}${it[k] ? `<circle cx="${x + 119}" cy="${y + 72}" r="31" fill="${WHITE}"/><circle cx="${x + 119}" cy="${y + 72}" r="28" fill="#f0dfb8"/><g transform="translate(${x + 119} ${y + 71})">${it[k]}</g>` : ''}<g class="lb">${T(x + (it[k] ? 50 : 74), y + 115, s, 14, '', 'middle', 700)}</g>`; }).join('')}
    ${cap(268, '#46708a', 'みた かたちで よびなが ついた', 15)}`;
  })());

  // ---------- くもが ふえると あめ ----------
  add('cld-front', '320 300', 'さいしょは たかい くもだけ。くもが ふえて ひくく なると、あめが ちかい', (() => {
    const g = `<path d="M0 176Q50 166 98 174V200H0Z" fill="#7fae78"/>${house(34, 192, 0.8)}${tree(72, 192, 0.7)}`;
    const p = [
      ['#5f9fce', `<g transform="translate(6 4) scale(.86)">${KUMO.suji()}</g>${g}`],
      ['#8fb8d0', `<g transform="translate(6 0) scale(.86)">${KUMO.suji()}</g><g transform="translate(3 48) scale(.9)">${KUMO.hitsuji()}</g><g transform="translate(0 104)" opacity=".95"><path d="M-4 14Q20 4 48 11T104 8V30Q70 38 44 32T-4 36Z" fill="#b4c2ce"/><path d="M-4 18Q30 10 104 16V22Q50 18 -4 26Z" fill="#d6dfe6"/></g>${g}`],
      ['#b7c6d0', `<path d="M0 0H98V104Q86 114 74 106Q60 116 46 107Q32 116 20 106Q10 112 0 106Z" fill="#7d8a99"/><path d="M0 0H98V72Q80 82 62 73Q42 84 24 73Q10 80 0 73Z" fill="#94a1af"/><path d="M0 0H98V36Q70 46 44 37Q20 46 0 36Z" fill="#aab6c2"/>${g}${rain(4, 98, 112, 190, 18, '#4f7fae', 2.2)}`],
    ];
    return `${bg(300, '#dbe6e8')}${p.map(([c, s], i) => `<defs><clipPath id="x-cld-front-${i}"><rect width="98" height="196" rx="10"/></clipPath></defs><g transform="translate(${5 + i * 106} 12)"><g clip-path="url(#x-cld-front-${i})"><rect width="98" height="196" fill="${c}"/>${s}</g></g>`).join('')}${[103.5, 209.5].map(x => `<circle cx="${x + 3.5}" cy="110" r="12" fill="${WHITE}"/>${next(x + 1, 110)}`).join('')}
    ${tag(54, 232, 'たかい くもだけ', null, null, 12)}${tag(160, 232, 'ふえて くる', null, null, 13)}${tag(266, 232, 'あめ', null, null, 13)}
    ${cap(256, '#4a6478', 'くもが ふえて くると あめが ちかい', 14)}`;
  })());

  // ---------- かさぐも ----------
  add('cld-kasa', '320 300', 'やまの てっぺんに かさのような くもが かかる「かさぐも」', `${back('x-cld-kasa-s', 256, [[0, '#7ba9cc'], [0.7, '#e4e6dc'], [1, '#f0e2c8']])}
    <path d="M-10 226Q70 190 112 116Q124 94 138 88H186Q200 94 212 116Q252 190 330 226V256H-10Z" fill="#6f8fae"/><path d="M186 88Q200 94 212 116Q252 190 330 226V256H190Q214 170 186 88Z" fill="#587898"/><path d="M112 116Q124 94 138 88H186Q200 94 212 116L218 128L206 122L198 138L186 122L174 142L162 124L148 140L138 122L122 134L106 127Z" fill="${WHITE}"/><path d="M186 88Q200 94 212 116L218 128L206 122L198 138L191 128Q194 106 186 88Z" fill="#d3dee8"/>
    <path d="M70 92Q84 62 160 56Q240 60 256 92Q214 106 162 105Q110 106 70 92Z" fill="#b4c4d4"/><path d="M70 92Q84 62 160 56Q226 60 246 84Q206 92 158 92Q108 96 70 92Z" fill="#ffffff"/><path d="M104 60Q118 40 162 38Q206 41 220 61Q190 68 162 67Q128 68 104 60Z" fill="#b4c4d4"/><path d="M104 60Q118 40 162 38Q198 41 212 55Q186 60 160 59Q128 62 104 60Z" fill="#ffffff"/><path d="M96 80Q130 72 176 74" stroke="#dbe4ec" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M0 214Q90 200 170 212T320 206V256H0Z" fill="#8fb27c"/><path d="M0 234Q150 220 320 232V256H0Z" fill="#76a06a"/>${tree(288, 232, 0.9, '#4f8a6c')}${tree(262, 226, 0.6, '#5c9676')}${tree(236, 224, 0.5)}
    ${shadow(60, 250, 24)}${rear(48, 249, 1.6, { top: '#5a7fa8', bottom: '#46566c', hair: '#4a3b30', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -31', '#5a7fa8', [[-8.9, -12.2], [15, -32.2]]) })}${rear(84, 250, 1.25, { top: '#c9785e', bottom: '#6a5a54', hair: '#5a4334' })}
    ${tag(272, 40, 'かさぐも', 226, 74, 14)}${cap(256, '#4a6a50', 'やまの かさぐもで てんきを よんだ', 14.5)}`);

  // ---------- わけて みる ----------
  add('cld-look-kinds', '320 312', 'そらを みあげて、もくもくか ひろがって いるかを わけて みる。1じかん あとに また みる', `${back('x-cld-look-kinds-s', 268, [[0, '#6fabd6'], [1, '#dcebec']])}
    ${cum(78, 78, 1.25)}${cum(38, 168, 0.5)}<path d="M176 42Q214 32 252 40T330 34V82Q290 90 250 83T170 88Z" fill="#ffffff" opacity=".75"/><path d="M170 58Q220 48 330 54V68Q240 64 170 76Z" fill="#c6d4de" opacity=".9"/><path d="M196 96Q250 88 330 92V104Q260 102 196 106Z" fill="#ffffff" opacity=".6"/>
    ${hills(206, '#a4c79a', '#83b07c', 268)}${tree(22, 214, 0.6)}
    <path d="M141 132Q124 124 118 112M179 132Q198 126 206 114" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" fill="none"/>
    ${shadow(160, 258, 30)}${rear(160, 258, 2.8, { top: '#e0a24c', bottom: '#4f6f8c', long: true, hair: '#6a4a38', arm: arms('M-6 -21.500L-15 -29M6 -21.500L15 -29', '#e0a24c', [[-16.2, -30], [16.2, -30]]) })}
    ${tag(70, 104, 'もくもく？', 74, 66, 14)}${tag(250, 126, 'ひろがる？', 254, 62, 14)}
    <rect x="212" y="152" width="102" height="72" rx="14" fill="${WHITE}"/>${clock(237, 178, 19, 2, 0)}${next(260, 178)}${clock(290, 178, 19, 3, 0)}<g class="lb">${T(263, 216, '1じかん あと', 13, '', 'middle', 700)}</g>
    ${cap(268, '#46708a', 'もくもくか ひろがるか わけて みよう', 14)}`);

  // ---------- にゅうどうぐも ----------
  add('cld-cb-what', '320 312', 'にゅうどうぐもは、せきらんうんの よびな。あたまが まるく もりあがって いる', `${back('x-cld-cb-what-s', 268, [[0, '#2f7fc0'], [0.8, '#a9d8ec'], [1, '#d4ecee']])}${moku(108, 218, 1.4)}
    <path d="M0 212Q80 200 160 208T320 202V268H0Z" fill="#7fb87a"/><path d="M0 230Q160 216 320 230V268H0Z" fill="#69a468"/>
    ${[[196, 262, 1.05], [226, 256, 0.85], [252, 264, 1.15], [282, 256, 0.9], [308, 264, 1.05]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-34M0 -12Q-10 -20 -13 -12Q-8 -6 0 -10M0 -18Q9 -26 13 -18Q8 -12 0 -16" stroke="#4f8a4c" stroke-width="3" fill="#5f9f5c"/>${dots(Array.from({ length: 10 }, (_, i) => [f1(Math.cos(i * 0.628) * 10), f1(-38 + Math.sin(i * 0.628) * 10)]), 4, '#f0c040')}<circle cy="-38" r="7.500" fill="#8a5a38"/><circle cx="-2" cy="-40" r="3" fill="#a3714a"/></g>`).join('')}
    ${shadow(40, 260, 18)}${rear(40, 260, 1.7, { top: '#f0ead8', bottom: '#4f7fa8', hair: '#4a3b30' })}<g transform="translate(40 260) scale(1.7)"><path d="M-9 -34Q-8 -43 0 -43T9 -34Z" fill="#e6c98a"/><ellipse cy="-34" rx="13" ry="3" fill="#d6b36e"/><path d="M-9 -35.500Q0 -33 9 -35.500V-37.500Q0 -35 -9 -37.500Z" fill="#c9634e"/></g>
    ${plate(254, 58, 118, ['にゅうどうぐも', '＝せきらんうん'], 14.5, '#33618a')}${tag(262, 134, 'なつの くも', null, null, 14)}
    ${cap(268, '#3f6f5a', 'むくむく もりあがる なつの くも', 15)}`);

  // ---------- うえむきの かぜ ----------
  add('cld-cb-updraft', '320 312', 'つよい うえむきの かぜで、くもが たてに のびて いく', `${back('x-cld-cb-updraft-s', 268, [[0, '#3f7ab4'], [0.75, '#b9d9e6'], [1, '#e6e4c8']])}
    <path d="M0 246Q160 236 320 246V268H0Z" fill="#8fb27c"/>${tree(20, 262, 0.5)}${house(92, 264, 0.5)}${tree(118, 264, 0.45)}${tree(300, 264, 0.55)}
    ${moku(38, 200, 0.42, 1)}${moku(122, 200, 0.56, 2)}${moku(236, 200, 1.02, 4)}
    ${[[27, 206, 18], [49, 206, 18], [102, 206, 26], [122, 204, 28], [142, 206, 26]].map(([x, y, l]) => arrow(x, y, 0, l, '#e08a4c', 8)).join('')}${[[200, 204, 34], [236, 202, 38], [272, 204, 34]].map(([x, y, l]) => arrow(x, y, 0, l, '#d9703c', 11)).join('')}<g opacity=".85">${arrow(236, 82, 0, 98, '#e9a06a', 12)}${arrow(207, 122, 0, 58, '#e9a06a', 9)}${arrow(265, 122, 0, 58, '#e9a06a', 9)}</g>
    ${[78, 164].map(x => `<circle cx="${x}" cy="150" r="11" fill="${WHITE}"/>${next(x - 3, 150)}`).join('')}
    ${plate(84, 40, 118, ['つよい', 'うえむきの かぜ'], 14, '#b8583c')}<g class="lb"><path d="M143 76L207 136" stroke="${INK}" stroke-width="1.300"/><circle cx="207" cy="136" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${cap(268, '#3f6a86', 'つよく のぼる くうきで たてに のびる', 14)}`);

  // ---------- うえが つめたく したが あたたかい ----------
  add('cld-cb-unstable', '320 312', 'うえに つめたい くうき、したに あたためられた くうき。あたたかい くうきが うえへ のぼる', `${back('x-cld-cb-unstable-s', 268, [[0, '#5f97c8'], [0.36, '#a9cfe4'], [0.62, '#f3dcb4'], [1, '#eeb27c']])}
    <path d="M18 62Q34 52 50 62T82 62M120 74Q136 64 152 74T184 74M236 60Q252 50 268 60T300 60M54 94Q70 84 86 94T118 94M206 98Q222 88 238 98T270 98" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".75"/>
    ${[[66, 128, 0.9], [160, 104, 1.15], [254, 128, 0.9]].map(([x, y, k]) => `<path d="M${x - 26} 236Q${x - 40} 200 ${x - 24} 176T${x - 22} ${y}Q${x} ${y - 26 * k} ${x + 22} ${y}Q${x + 38} ${y + 26} ${x + 24} 176T${x + 26} 236Z" fill="#e98a52" opacity=".4"/>`).join('')}
    <path d="M0 230Q80 220 160 228T320 224V268H0Z" fill="#a9b878"/><path d="M0 246Q160 236 320 246V268H0Z" fill="#94a866"/>${house(44, 250, 0.8)}${tree(80, 250, 0.7)}${tree(286, 250, 0.85)}${house(248, 252, 0.65, '#ece4d4', '#6f8aa4')}
    ${arrow(66, 122, 0, 66, '#d9663c', 10)}${arrow(160, 96, 0, 94, '#d9663c', 13)}${arrow(254, 122, 0, 66, '#d9663c', 10)}
    ${tag(160, 24, 'うえ：つめたい くうき', null, null, 14, '#33618a')}${tag(160, 212, 'した：あたたまった しめった くうき', null, null, 13.5)}
    ${cap(268, '#a0563a', 'したが あたたかいと くうきが のぼる', 14)}`);

  // ---------- たかさ ----------
  add('cld-cb-size', '320 312', 'にゅうどうぐもの たかさは 10キロを こえる。ひこうきが とぶ たかさより たかい', `${back('x-cld-cb-size-s', 268, [[0, '#2f5f9c'], [0.5, '#7fb4d8'], [1, '#d9ecee']])}
    <path d="M58 44H320" stroke="${WHITE}" stroke-width="2" stroke-dasharray="6 6"/><path d="M58 146H320" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 6" opacity=".7"/>
    <path d="M0 248Q160 240 320 248V268H0Z" fill="#7fae78"/>${nyu(188, 232, 1.42)}
    <path d="M68 12V248M61 44H75M61 146H75M61 248H75" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
    ${[78, 96, 250, 268].map((x, i) => house(x, 256 + i % 2 * 3, 0.36, '#f0e4cc', ['#b8705a', '#6f8aa4'][i % 2])).join('')}${tree(292, 260, 0.4)}
    ${plane(286, 86, 0.85)}
    <g class="lb">${[[44, '10キロ'], [146, '5キロ'], [248, '0']].map(([y, s]) => `<rect x="4" y="${y - 11}" width="52" height="22" rx="11" fill="${WHITE}"/>${T(30, y + 5, s, 13, INK, 'middle', 700)}`).join('')}</g>
    ${tag(278, 118, 'ひこうき', 284, 90, 13)}
    ${cap(268, '#33567a', 'たかさは 10キロを こえる', 15.5)}`);

  // ---------- じぶんの たかさ ----------
  // たての ながい にゅうどうぐも（y そこ、たかさ 228）
  const tall = (x, y) => { const row = (y0, xs, r) => { const d = (k, q, c) => dots(xs.map((p, i) => [x + p + q, y + y0 + q + (i % 2 ? -9 : 3)]), f1(r * k), c); return d(1.14, 2, '#a9b9cc') + d(1.05, 0, '#dfe7ef') + d(0.9, -2, '#ffffff'); }; const a = c => `M${x - 72} ${y - 212}Q${x - 40} ${y - 226} ${x} ${y - 226}T${x + 72} ${y - 213}Q${x + 44} ${y - c} ${x + 14} ${y - c + 6}H${x - 16}Q${x - 48} ${y - c} ${x - 72} ${y - 212}Z`; return `<path d="${a(192)}" fill="#a9b9cc"/><path d="${a(200)}" fill="#ffffff"/>${row(-178, [-8, 10], 17)}${row(-142, [-20, 2, 24], 21)}${row(-98, [-32, -4, 28], 25)}${row(-58, [38, 6, -30], 25)}${row(-26, [-48, -22, 8, 32, 50], 19)}<path d="M${x - 66} ${y - 12}Q${x - 30} ${y - 6} ${x} ${y - 11}T${x + 70} ${y - 12}Q${x + 72} ${y} ${x + 58} ${y}H${x - 54}Q${x - 68} ${y} ${x - 66} ${y - 12}Z" fill="#a9b9cc"/>`; };
  add('cld-cb-levels', '320 312', 'ほかの くもは じぶんの たかさに とどまる。にゅうどうぐもは したから うえまで', `${bg(312, '#c4d8dc')}
    ${[['たかい', '#4f8abf', `<g transform="translate(0 14) scale(.7)">${KUMO.suji()}</g><g transform="translate(74 14) scale(.7)">${KUMO.uroko()}</g>`], ['まんなか', '#7fb4d8', `<g transform="translate(4 14) scale(.68)">${KUMO.hitsuji()}</g><g transform="translate(76 20)"><path d="M0 8Q20 0 40 6T76 4V34Q50 42 30 36T0 40Z" fill="#c3ced8"/><path d="M0 16Q30 10 76 16V24Q40 18 0 28Z" fill="#e6ecf0"/></g>`], ['ひくい', '#b4d6e4', `${cum(38, 66, 0.62)}<g transform="translate(74 6) scale(.74)">${KUMO.une()}</g><path d="M0 72Q75 66 150 72V84H0Z" fill="#7fae78"/>`]].map(([s, c, g], i) => `<defs><clipPath id="x-cld-cb-levels-${i}"><rect width="148" height="80" rx="10"/></clipPath></defs><g transform="translate(8 ${8 + i * 86})"><g clip-path="url(#x-cld-cb-levels-${i})"><rect width="148" height="80" fill="${c}"/>${g}</g></g>${tag(i === 1 ? 46 : 38, 18 + i * 86, s, null, null, 12.5)}`).join('')}
    <defs><clipPath id="x-cld-cb-levels-n"><rect x="164" y="8" width="148" height="252" rx="10"/></clipPath></defs><g clip-path="url(#x-cld-cb-levels-n)"><rect x="164" y="8" width="148" height="86" fill="#4f8abf"/><rect x="164" y="91" width="148" height="86" fill="#7fb4d8"/><rect x="164" y="177" width="148" height="86" fill="#b4d6e4"/><path d="M164 252Q240 246 312 252V262H164Z" fill="#7fae78"/>${tall(238, 246)}</g>
    ${cap(268, '#3f6a86', 'したから うえまで ひとつの くも', 15)}`);
})();
