// 説明図：そらとけしき その50（そらの くも）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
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
  // うしろむきの ひと
  const rear = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31.200" r="9.200" fill="${o.hair || '#5a4334'}"/><path d="M-5 -37Q-1 -39.500 3 -38" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".25"/>${o.long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${o.hair || '#5a4334'}"/>` : ''}</g>`;
  // とけい（h じ m ふん）
  // ひこうき（みぎむき）
  // むかしの ふくの ひと（まえむき・よこむき）
  const coat = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.300 -7H-.9L-.8 -1.800H-5ZM.9 -7H5.300L5 -1.800H.8Z" fill="#f1ece0"/><path d="M-7.200 -14L-9 -5.500H-3.600L-1.400 -13.500ZM7.200 -14L9 -5.500H3.600L1.400 -13.500Z" fill="${o.top}"/><path d="M-5.200 -23.800L-1.200 -13L-3.200 -12.300L-6 -20ZM5.200 -23.800L1.200 -13L3.200 -12.300L6 -20Z" fill="${INK}" opacity=".16"/><path d="M-3.400 -24H3.400L2.200 -20L.8 -20.500L0 -16.500L-1.200 -20.500L-2.600 -20Z" fill="${WHITE}"/></g>`;
  const gent = (x, y, s, o = {}) => `${person(x, y, s, o)}${coat(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-8.300" cy="-30" r="2.500" fill="${o.hair}"/><circle cx="8.300" cy="-30" r="2.500" fill="${o.hair}"/><circle cx="-7.800" cy="-26.800" r="1.900" fill="${o.hair}"/><circle cx="7.800" cy="-26.800" r="1.900" fill="${o.hair}"/></g>`;
  // ひらいた ほん（x y ひだりうえ、w h ぜんたい）
  const lines = (x, y, w, n, d = 8, c = '#c8b48c') => `<path d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * d}h${f1(i === n - 1 ? w * 0.6 : w)}`).join('')}" stroke="${c}" stroke-width="2.400" stroke-linecap="round"/>`;

  // ---------- ラテンごの なまえ ----------
  add('cld-h-latin', '320 312', 'シーラスは まきげ、キュムラスは つみかさなり、ストラタスは そう、ニンバスは あめぐも', `${bg(312, '#d9cdb4')}<path d="M0 0H320V136H0Z" fill="#c9bb9e"/>
    ${[['suji', 'シーラス', 'まきげ', `<path d="M-20 -18Q-4 -22 0 -8Q3 6 -9 6Q-17 5 -15 -3Q-12 -9 -6 -4M-6 -22Q14 -24 17 -6Q19 12 5 14Q-5 14 -4 5Q-1 -2 6 3" stroke="#7a5038" stroke-width="4.500" stroke-linecap="round" fill="none"/><path d="M4 -24Q22 -20 24 -4" stroke="#a3714a" stroke-width="3.500" stroke-linecap="round" fill="none"/>`],
      ['wata', 'キュムラス', 'つみかさね', [[-22, 4, '#c9705a'], [-7, 4, '#5f8fb8'], [8, 4, '#e0b04c'], [-14, -10, '#7fae78'], [1, -10, '#c9705a'], [-7, -24, '#5f8fb8']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="14" height="13" rx="2" fill="${c}"/><path d="M${x + 2} ${y + 2.5}h10" stroke="${WHITE}" stroke-width="1.800" opacity=".45"/>`).join('')],
      ['une', 'ストラタス', 'そう', ['#8fae80', '#d8b47c', '#b98a5c', '#8a6449'].map((c, i) => `<path d="M-24 ${-20 + i * 10}Q-10 ${-24 + i * 10} 2 ${-20 + i * 10}T24 ${-20 + i * 10}V${-9 + i * 10}H-24Z" fill="${c}"/>`).join('')],
      ['ama', 'ニンバス', 'あめぐも', `<path d="M-20 0H-20Q-28 0 -28 -8Q-28 -16 -19 -17Q-15 -28 -3 -25Q6 -32 14 -22Q27 -22 27 -10Q26 0 17 0Z" fill="#7d8a99"/><path d="M-19 -5Q-25 -8 -20 -13Q-12 -23 -3 -21Q6 -27 11 -18Q3 -19 0 -11Q-9 -14 -12 -6Z" fill="#a5b1be"/>${[[-14, 9], [0, 13], [14, 9]].map(([x, y]) => drop(x, y, 4, 0, '#4f8fc4')).join('')}`]].map(([k, a, b, g], i) => { const x = 4 + i * 79; const sky = k === 'une' ? `<defs><clipPath id="x-cld-h-latin-s"><rect x="${x + 4}" y="16" width="67" height="82" rx="8"/></clipPath></defs><g clip-path="url(#x-cld-h-latin-s)"><rect x="${x + 4}" y="16" width="67" height="82" fill="#6fabd6"/>${[34, 54, 74].map((y, j) => `<path d="M${x} ${y}Q${x + 20} ${y - 6} ${x + 40} ${y - 1}T${x + 78} ${y - 2}V${y + 10}Q${x + 50} ${y + 14} ${x + 30} ${y + 9}T${x} ${y + 11}Z" fill="${j % 2 ? '#d3dfe8' : '#ffffff'}" opacity=".9"/>`).join('')}</g>` : kumo(k, x + 4, 16, 67, 82, `x-cld-h-latin-${k}`, 8); return `<rect x="${x}" y="12" width="75" height="242" rx="11" fill="${WHITE}"/>${sky}<g class="lb">${T(x + 37.5, 122, a, 13.5, '#33618a', 'middle', 700)}</g>${next(x + 34, 141).replace('<path', `<path transform="rotate(90 ${x + 37.5} 141)"`)}<circle cx="${x + 37.5}" cy="190" r="33" fill="#f3e6cc"/><g transform="translate(${x + 37.5} 194)">${g}</g><g class="lb">${T(x + 37.5, 243, b, 13, '', 'middle', 700)}</g>`; }).join('')}
    ${cap(268, '#6a5a50', 'ラテンごの なまえと いみ', 15.5)}`);

  // ---------- くみあわせる ----------
  add('cld-h-combine', '320 312', 'シーラスと キュムラスを くみあわせて シーロ・キュムラス。あいだの くもも よべる', `${bg(268, '#b98f66')}<path d="M0 34H320M0 92H320M0 150H320M0 208H320" stroke="#a37a52" stroke-width="2"/>
    ${[[14, 'suji', 'シーラス'], [186, 'wata', 'キュムラス']].map(([x, k, s], i) => `<path d="M${x + 4} 16H${x + 124}V112H${x + 4}Z" fill="#3a2a1c" opacity=".2"/><rect x="${x}" y="10" width="120" height="98" rx="7" fill="#fbf4e2"/>${kumo(k, x + 6, 16, 108, 64, `x-cld-h-combine-${i}`, 5)}<g class="lb">${T(x + 60, 100, s, 15, '#33618a', 'middle', 700)}</g>`).join('')}
    <circle cx="160" cy="58" r="15" fill="${WHITE}"/><path d="M160 49V67M151 58H169" stroke="#c9583c" stroke-width="4.500" stroke-linecap="round"/>
    ${arrow(160, 166, 180, 24, WHITE, 11)}
    <path d="M62 174H266V264H62Z" fill="#3a2a1c" opacity=".2"/><rect x="56" y="168" width="208" height="92" rx="8" fill="#fbf4e2"/><defs><clipPath id="x-cld-h-combine-c"><rect x="62" y="174" width="196" height="56" rx="5"/></clipPath></defs><g clip-path="url(#x-cld-h-combine-c)"><rect x="62" y="174" width="196" height="56" fill="#6fabd6"/>${puff(grid(14, 4, 68, 200, 13.5, 13, 2), 4.2, '#ffffff', '#b4cce0')}</g><g class="lb">${T(160, 250, 'シーロ・キュムラス', 16.5, '#a0432c', 'middle', 700)}</g>
    ${tag(160, 129, 'くみあわせて あいだの くもを よぶ', null, null, 12.5)}
    ${cap(268, '#6a4c38', '2つを くみあわせて なまえに', 15.5)}`);

  // ---------- 1803ねん ----------
  add('cld-h-1803', '320 300', '1803ねん、ざっしに 2かいに わけて のせ、2かいめに くもの え', `${bg(256, '#8a6246')}<path d="M0 62H320M0 126H320M0 190H320" stroke="#7a543a" stroke-width="2.500"/><path d="M0 0H320V20Q160 34 0 20Z" fill="#a3785a" opacity=".5"/>
    <g transform="rotate(-3 82 122)"><path d="M20 44H152V206H20Z" fill="#2a1c12" opacity=".25"/><rect x="14" y="36" width="132" height="164" rx="3" fill="#fbf4e2"/><path d="M14 36H24V200H14Z" fill="#d9c49c"/><path d="M42 56H128" stroke="#8a7a5c" stroke-width="4"/>${lines(36, 72, 98, 7, 9)}${lines(36, 142, 98, 6, 9)}</g>
    <g transform="rotate(3 238 122)"><path d="M178 44H310V206H178Z" fill="#2a1c12" opacity=".25"/><rect x="172" y="36" width="132" height="164" rx="3" fill="#fbf4e2"/><path d="M172 36H182V200H172Z" fill="#d9c49c"/><rect x="190" y="48" width="106" height="140" fill="#e6dcc0" stroke="#a89468" stroke-width="2"/><g><path d="M198 74Q222 72 240 60Q250 53 260 58M206 80Q230 78 250 66Q260 60 272 62M196 66Q212 64 226 56" stroke="#7a7466" stroke-width="2.500" stroke-linecap="round" fill="none"/>${cum(243, 124, 0.7, '#f6f0de', '#8f8a7c')}<path d="M194 142Q220 136 243 141T292 139V150Q266 155 243 150T194 152ZM194 160Q220 155 243 159T292 157V170Q266 175 243 170T194 172Z" fill="#a8a294"/><path d="M194 142Q220 136 243 141T292 139V144Q266 148 243 144T194 146Z" fill="#f6f0de"/></g></g>
    ${tag(82, 24, '1かいめ', null, null, 14.5, '#33618a')}${tag(238, 24, '2かいめ', null, null, 14.5)}${tag(82, 220, 'ぶんしょう', null, null, 14)}${tag(238, 220, 'くもの え', null, null, 14)}<circle cx="159" cy="118" r="11" fill="${WHITE}"/>${next(156, 118)}
    <path d="M148 250V236Q148 232 154 231V226H166V231Q172 232 172 236V250Z" fill="#33485e"/><path d="M160 228Q172 196 176 168Q160 184 156 206Z" fill="#f1ece0"/><path d="M160 228Q168 200 174 176" stroke="#b8b0a0" stroke-width="1.500" fill="none"/>
    ${cap(256, '#5a4030', '1803ねん、ざっしに のせた', 16)}`);

  // ---------- ゲーテ ----------
  add('cld-h-goethe', '320 300', 'ドイツの しじん ゲーテが ハワードの わけかたに しを ささげた', `${back('x-cld-h-goethe-s', 256, [[0, '#7fa8c8'], [0.6, '#f0d9b8'], [1, '#f3e2c4']])}${cum(236, 70, 1.1, '#fffaf0', '#dcc4b0')}<path d="M10 40Q50 34 84 16Q100 8 118 14M24 54Q64 46 100 26" stroke="#fffaf0" stroke-width="4.500" stroke-linecap="round" fill="none"/>
    <path d="M0 200Q80 184 160 196T320 188V256H0Z" fill="#a9b480"/><path d="M0 226Q160 212 320 226V256H0Z" fill="#8fa068"/>${tree(24, 208, 1.1, '#7a9a5c')}${tree(298, 206, 0.9, '#7a9a5c')}
    ${shadow(98, 248, 30)}${gent(98, 248, 3.3, { top: '#a8504a', bottom: '#5a5048', hair: '#9a8a78', mouth: 'M-1.800 -27.600Q0 -25.500 1.800 -27.600', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -18.500', '#a8504a', [[-8.9, -12.2], [15.5, -18.4]]) })}
    <path d="M160 128H284V214H160Z" fill="#6a5030" opacity=".2"/><path d="M154 122H280V206H154Z" fill="#fbf4e2"/><path d="M150 116H284Q290 122 284 129H150Q144 122 150 116Z" fill="#e6d3a8"/><path d="M150 200H284Q290 206 284 213H150Q144 206 150 200Z" fill="#e6d3a8"/><g class="lb">${T(217, 152, 'ハワードに しを', 14.5, '#a0432c', 'middle', 700)}</g>${lines(172, 166, 90, 3, 11, '#c8b48c')}
    ${plate(62, 64, 112, ['ゲーテ', 'ドイツの しじん'], 13.5, '#33618a')}
    ${cap(256, '#7a5a4c', 'しじんも くもの なまえを たたえた', 14.5)}`);

  // ---------- たして いった なまえ ----------
  add('cld-h-added', '320 312', 'ほかの ひとたちが なまえを たして いった。1840ねん うねぐも、1870ねん ひつじぐも、1877ねん おぼろぐも、1880ねん にゅうどうぐも、1930ねん あまぐも', `${back('x-cld-h-added-s', 268, [[0, '#a9c8d8'], [1, '#e8e4d0']])}
    ${[['1840', 'une', 'うね', '#5f8fb0'], ['1870', 'hitsuji', 'ひつじ', '#6f9f88'], ['1877', 'oboro', 'おぼろ', '#8a8fb0'], ['1880', 'nyu', 'にゅうどう', '#c98a5c'], ['1930', 'ama', 'あま', '#7a8494']].map(([n, k, s, c], i) => { const x = 2 + i * 63.5, y = 82 - i * 19; return `<path d="M${x} ${y + 156}H${x + 63.5}V268H${x}Z" fill="${c}"/><path d="M${x} ${y + 156}H${x + 63.5}V${y + 162}H${x}Z" fill="${WHITE}" opacity=".35"/><rect x="${x + 1}" y="${y + 24}" width="61" height="128" rx="9" fill="${WHITE}"/>${kumo(k, x + 4, y + 27, 55, 78, `x-cld-h-added-${k}`, 7)}<g class="lb"><rect x="${x + 6}" y="${y}" width="51" height="22" rx="11" fill="${INK}"/>${T(f1(x + 31.7), y + 16, n, 14, '#fff', 'middle', 700)}${T(f1(x + 31.7), y + 124, s, 12, '', 'middle', 700)}${T(f1(x + 31.7), y + 141, 'ぐも', 12)}</g>`; }).join('')}
    ${tag(74, 24, '＋ なまえを たす', null, null, 14, '#33618a')}
    ${cap(268, '#56606e', 'なまえを たして いった 100ねん', 15)}`);

  // ---------- 1896ねんの ずかん ----------
  add('cld-h-1896', '320 312', '1896ねん、いろつきの え 28まいの こくさい くもずちょう。3つの ことばで かいて ある', `${room(268, 216, '#c9d6cc', '#a87f58')}
    <rect x="10" y="10" width="300" height="134" rx="6" fill="#8a6a4c"/><rect x="15" y="15" width="290" height="124" rx="3" fill="#efe4c8"/>
    ${Array.from({ length: 28 }, (_, i) => { const x = 21 + i % 7 * 40.4, y = 20 + (i / 7 | 0) * 29.5, c = ['#6fabd6', '#f0b888', '#8fb8d0', '#e6cf9c', '#5f8fbc'][(i * 3 + (i / 7 | 0)) % 5], q = (i * 5 + (i / 7 | 0)) % 4; return `<path d="M${f1(x)} ${y}h36v25h-36z" fill="${c}"/><path transform="translate(${f1(x)} ${y})" d="${['M7 18Q4 11 11 11Q14 4 21 9Q29 8 29 18Z', 'M4 9Q18 5 32 9V13Q18 10 4 14ZM4 17Q18 14 32 17V20Q18 18 4 21Z', 'M4 18Q18 16 30 6L31 8Q20 19 4 20ZM4 12Q14 10 22 4L23 6Q14 13 4 14Z', 'M6 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M16 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M25 9a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M9 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M20 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0'][q]}" fill="${WHITE}"/>`; }).join('')}
    ${tag(160, 156, 'いろつきの え 28まい', null, null, 14.5, '#a0432c')}
    ${shadow(76, 256, 62, 6)}<path d="M20 178H124L134 186V254H30L20 246Z" fill="#e9dcbc"/><path d="M20 178H124V246H20Z" fill="#3f6a86"/><path d="M20 178H32V246H20Z" fill="#33566e"/><g class="lb">${T(78, 208, 'こくさい', 14, '#fffdf8', 'middle', 700)}${T(78, 228, 'くもずちょう', 13.5, '#fffdf8', 'middle', 700)}</g>
    ${[['フランスご', '#5f7fb0', 190], ['ドイツご', '#c98a4c', 218], ['えいご', '#6f9f78', 246]].map(([s, c, y]) => `<path d="M136 217L186 ${y}" stroke="${WHITE}" stroke-width="2.500"/><rect x="184" y="${y - 12}" width="112" height="24" rx="6" fill="${c}"/><g class="lb"><rect x="188" y="${y - 10}" width="104" height="20" rx="10" fill="${WHITE}"/>${T(240, y + 5, s, 13.5, '', 'middle', 700)}</g>`).join('')}
    ${cap(268, '#4a6054', '1896ねん、せかいで おなじ ずかん', 14.5)}`);

  // ---------- しゃしんの ずかん ----------
  add('cld-h-wmo', '320 300', 'しゃしんが ふえて ずかんが おおきく なった。1939ねんは 174まい', `${bg(256, '#dcd3c0')}<path d="M0 196H320V256H0Z" fill="#a87f58"/><path d="M0 196H320V204H0Z" fill="#c49a6c"/>
    ${[[47, 104, -14, 'wata'], [80, 74, -7, 'suji'], [118, 66, 4, 'nyu'], [160, 84, 13, 'hitsuji']].map(([x, y, a, k], i) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-31 -25H35V29H-31Z" fill="#5a4630" opacity=".16"/><rect x="-34" y="-28" width="66" height="54" rx="2" fill="${WHITE}"/>${kumo(k, -30, -24, 58, 42, `x-cld-h-wmo-${i}`, 1, ['#8a949c', '#76828c', '#9aa4aa', '#828c96'][i])}</g>`).join('')}
    ${shadow(104, 226, 78, 7)}<path d="M28 146H172L184 154V220H40L28 212Z" fill="#f3e8cc"/><path d="M174 160H184M174 168H184M174 176H184M174 184H184M174 192H184M174 200H184M174 208H184" stroke="#d3c096" stroke-width="1.600"/><path d="M28 146H172V212H28Z" fill="#7a4a48"/><path d="M28 146H42V212H28Z" fill="#643a3a"/><path d="M52 154H162V204H52Z" fill="none" stroke="#c9a468" stroke-width="2"/><g class="lb">${T(107, 174, '1939ねん', 15, '#fffdf8', 'middle', 700)}${T(107, 195, '174まい', 17, '#ffe2a0', 'middle', 700)}</g>
    ${shadow(256, 226, 48, 6)}${[[216, '#3f6a86', '#33566e'], [258, '#4f8078', '#3f6a62']].map(([x, c, d]) => `<path d="M${x} 118H${x + 34}L${x + 40} 124V222H${x + 6}L${x} 218Z" fill="#f3e8cc"/><rect x="${x}" y="118" width="35" height="100" rx="2" fill="${c}"/><path d="M${x} 118H${x + 7}V218H${x}Z" fill="${d}"/><path d="M${x + 12} 132H${x + 30}M${x + 12} 204H${x + 30}" stroke="#e6cf9c" stroke-width="2.500"/>${cum(x + 21, 176, 0.24, '#ffffff', '#c4d2da')}`).join('')}
    ${plate(258, 66, 86, ['1956ねん', '2さつ くみ'], 14, '#33618a')}
    ${cap(256, '#6a4c44', 'しゃしんの ずかんに なった', 16)}`);

  // ---------- インターネットの ずかん ----------
  add('cld-h-2017', '320 312', '2017ねん、ずかんは インターネットで みられるように なり、あたらしい くもの とくちょう アスペリタスが くわわった', `${bg(268, '#cfe0e4')}<path d="M0 212H320V268H0Z" fill="#b9956c"/><path d="M0 212H320V219H0Z" fill="#cfae82"/>
    ${shadow(108, 234, 104, 7)}<rect x="14" y="20" width="188" height="176" rx="9" fill="#4a5666"/><defs><clipPath id="x-cld-h-2017-c"><rect x="22" y="28" width="172" height="156" rx="3"/></clipPath></defs><g clip-path="url(#x-cld-h-2017-c)"><rect x="22" y="28" width="172" height="156" fill="#d9e2e2"/><rect x="22" y="28" width="172" height="118" fill="#6f7f90"/>
    ${[[44, '#a9b6c2', '#8492a2'], [66, '#8f9dad', '#6a798a'], [88, '#b9c4cc', '#7f8d9c'], [112, '#9aa8b6', '#66758a']].map(([y, a, b], i) => { const o = i % 2 * 22 - 20; return `<path d="M${o} ${y}Q${o + 24} ${y - 18} ${o + 50} ${y}T${o + 100} ${y}T${o + 150} ${y}T${o + 200} ${y}T${o + 250} ${y}V${y + 16}Q${o + 224} ${y + 32} ${o + 200} ${y + 15}T${o + 150} ${y + 15}T${o + 100} ${y + 15}T${o + 50} ${y + 15}T${o} ${y + 15}Z" fill="${b}"/><path d="M${o} ${y}Q${o + 24} ${y - 18} ${o + 50} ${y}T${o + 100} ${y}T${o + 150} ${y}T${o + 200} ${y}T${o + 250} ${y}V${y + 5}Q${o + 224} ${y + 20} ${o + 200} ${y + 4}T${o + 150} ${y + 4}T${o + 100} ${y + 4}T${o + 50} ${y + 4}T${o} ${y + 4}Z" fill="${a}"/>`; }).join('')}<path d="M22 136Q100 128 194 136V146H22Z" fill="#5a7a68"/>
    ${['suji', 'hitsuji', 'wata', 'nyu'].map((k, i) => kumo(k, 27 + i * 41.5, 151, 38, 28, `x-cld-h-2017-${k}`, 3)).join('')}</g>
    <path d="M6 198H210L224 226Q224 232 216 232H0Q-8 232 -6 226Z" fill="#7a8898"/><path d="M18 204H198L204 218H12Z" fill="#5a6676"/><path d="M84 221H132L134 228H82Z" fill="#94a2b0"/>
    ${plate(262, 34, 104, ['アスペリタス', '（あたらしい）'], 13.5, '#33618a')}<g class="lb"><path d="M212 54L168 76" stroke="${INK}" stroke-width="1.300"/><circle cx="168" cy="76" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${[[244, 244, '#d9785e', '#6a4a38', true], [288, 246, '#5a8f7c', '#4a3b30', false]].map(([x, y, c, h, l]) => `${shadow(x, y, 16)}${person(x, y, 1.95, { top: c, hair: h, long: l, arm: arms('M-6 -21.500L-8.500 -16L-4 -17M6 -21.500L8.500 -16L4 -17', c, [[-4, -17], [4, -17]]) })}<g transform="translate(${x} ${y - 34})"><rect x="-8" y="-6" width="16" height="11" rx="2" fill="#33404e"/><rect x="-4" y="-9" width="8" height="4" fill="#33404e"/><circle r="4" cy="-.500" fill="#9fc4d8"/><circle r="2" cy="-.500" fill="#4a6478"/></g>`).join('')}
    ${plate(264, 106, 106, ['しゃしんを', 'おくった ひと'], 13)}
    ${cap(268, '#46607a', '2017ねん、インターネットの ずかん', 14.5)}`);

  // ---------- ねんぴょう ----------
  add('cld-h-table', '320 316', 'ねんぴょう：1801ねん ラマルク、1802ねん ハワード、1880ねん なまえ、1896ねん こくさい くもずちょう、2017ねん インターネットの ずかん', `${back('x-cld-h-table-s', 272, [[0, '#8fbcd4'], [1, '#e6e8d8']])}<path d="M48 22V250" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
    ${[['1801', 'ラマルク', '#7a6aa0', `<g transform="translate(0 41)">${gent(0, 0, 1.25, { top: '#7a6aa0', bottom: '#5a5260', hair: '#b8b0a4' })}</g>`],
      ['1802', 'ハワード', '#4a7a60', `<g transform="translate(0 41)">${gent(0, 0, 1.25, { top: '#4a6a58', bottom: '#7a6a54', hair: '#7a5a40' })}</g>`],
      ['1880', 'なまえ', '#c07a48', nyu(0, 21, 0.27)],
      ['1896', 'こくさい くもずちょう', '#3f6a86', `<path d="M-15 -13H13L17 -10V17H-11L-15 14Z" fill="#f3e8cc"/><path d="M-15 -13H13V14H-15Z" fill="#3f6a86"/><path d="M-15 -13H-11V14H-15Z" fill="#2f5068"/>${cum(1, 6, 0.2)}`],
      ['2017', 'インターネットの ずかん', '#5a6a7c', `<rect x="-16" y="-14" width="32" height="23" rx="2.500" fill="#4a5666"/><rect x="-13.500" y="-11.500" width="27" height="18" fill="#7fb4d8"/>${cum(0, 4, 0.2)}<path d="M-20 10H20L22 15H-22Z" fill="#7a8898"/>`]].map(([n, s, c, g], i) => { const y = 32 + i * 52; return `<rect x="76" y="${y - 23}" width="238" height="46" rx="14" fill="${WHITE}"/><defs><clipPath id="x-cld-h-table-${i}"><circle r="20.500"/></clipPath></defs><g transform="translate(103 ${y})"><circle r="20.500" fill="#cfe2ea"/><g clip-path="url(#x-cld-h-table-${i})">${g}</g></g><g class="lb"><rect x="14" y="${y - 13}" width="68" height="26" rx="13" fill="${c}"/>${T(48, y + 5.5, n, 15.5, '#fff', 'middle', 700)}${T(134, y + 5, s, 14.5, '', 'start', 700)}</g>`; }).join('')}
    ${cap(272, '#46607a', 'くもの なまえの ねんぴょう', 16)}`);

  // ---------- 3つに わける ----------
  add('cld-h-look', '320 312', 'そらの くもを、すじ、もくもく、ひろがる の 3つに わけて みる', `${back('x-cld-h-look-s', 268, [[0, '#4f96cc'], [0.75, '#cfe6ec'], [1, '#e4eedf']])}
    <path d="M12 58Q42 52 66 34Q80 24 96 28M20 70Q52 62 78 44Q90 36 104 38M36 78Q60 72 84 56" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M16 64Q46 58 72 40M28 74Q56 66 88 48" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>
    ${cum(156, 118, 0.96)}<path d="M212 40Q246 30 280 38T330 34V74Q292 82 262 75T206 80Z" fill="#ffffff" opacity=".7"/><path d="M208 52Q250 46 330 52V62Q262 58 208 68Z" fill="#c6d6e0"/>
    <path d="M0 190Q80 178 160 186T320 182V268H0Z" fill="#9fca90"/><path d="M0 212H320V232H0Z" fill="#7fb8d0"/><path d="M20 219h40M96 225h52M210 218h46M270 226h34" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" opacity=".7"/><path d="M0 230Q160 222 320 230V268H0Z" fill="#7fb072"/>${tree(24, 200, 0.6)}${tree(294, 198, 0.75)}
    ${shadow(134, 260, 18)}${shadow(192, 260, 18)}${rear(134, 260, 2.1, { top: '#e07a5c', bottom: '#4f6f8c', long: true, hair: '#5a4334', arm: arms('M-6 -21.500L-13.500 -29M6 -21.500L8.600 -13.500', '#e07a5c', [[-14.6, -30], [8.9, -12.2]]) })}${rear(192, 260, 1.8, { top: '#f0c85c', bottom: '#5a5a6c', hair: '#3f342c', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L13.500 -29', '#f0c85c', [[-8.9, -12.2], [14.6, -30]]) })}
    ${tag(58, 108, 'すじ？', null, null, 14.5)}${tag(158, 146, 'もくもく？', null, null, 14.5)}${tag(270, 98, 'ひろがる？', null, null, 14.5)}
    ${cap(268, '#3f6a5a', '3つの かたちに わけて みよう', 15.5)}`);
})();
