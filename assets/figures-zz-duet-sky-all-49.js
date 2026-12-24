// 説明図：そらとけしき その49（そらの くも）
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
  const house = (x, y, s, w = '#f0e4cc', r = '#b8705a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0V-20H16V0Z" fill="${w}"/><path d="M8 -20H16V0H8Z" fill="${INK}" opacity=".1"/><path d="M-21 -19L-11 -34H11L21 -19Z" fill="${r}"/><path d="M-10 -14h8v8h-8Z" fill="#7fa8bd"/><path d="M3 -14H10V0H3Z" fill="#8a6449"/></g>`;
  // 10しゅるいの くも（100×70 の なかに かく）
  const rain = (x0, x1, y0, y1, n, c = '#5f8fbc', w = 2) => `<path d="${Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * (i + 0.5) / n, y = y0 + (i * 0.618 % 1) * (y1 - y0 - 12); return `M${f1(x)} ${f1(y)}l-3 11`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // なふだ（ひろさを きめる・なんぎょうでも）
  const plate = (x, y, w, ls, z = 12, c = INK) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${ls.length * (z + 3) + 7}" rx="9" fill="${WHITE}"/>${ls.map((s, i) => T(x, y + (i + 1) * (z + 3), s, z, i ? '' : c, 'middle', i ? '' : 700)).join('')}</g>`;
  // よこむき（みぎ）の ひと
  const side = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31" r="8.600" fill="${o.skin || '#f3cfae'}"/><path d="M8 -31L10.200 -29.500L8 -28Z" fill="#f3cfae"/><path d="M7.600 -34.500C6 -40 2 -41.500 -2 -41.200C-8 -41 -11 -36 -9.600 -28C-9 -24 -6 -22 -3 -22.600L-2.500 -31C0 -34 4 -35.500 7.600 -34.500Z" fill="${o.hair || '#5a4334'}"/><circle cx="-1.500" cy="-30" r="1.700" fill="#e8bd98"/><circle cx="5" cy="-31" r="1" fill="${INK}"/><circle cx="4" cy="-28" r="1.500" fill="#e3aab2"/>${o.mouth2 || `<path d="M5.500 -26Q6.800 -25.500 7.500 -26.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}</g>`;

  // あたまの まるい にゅうどうぐも（n だんめまで、たかさ n4=146 n3=122 n2=94 n1=60 の s ばい）
  const moku = (x, y, s, n = 4, b = '#a9b9cc', a = '#ffffff', c = '#dfe7ef') => {
    const rows = [[[-14, -104, 19], [10, -118, 22], [22, -98, 17]], [[-28, -76, 22], [2, -86, 24], [28, -74, 21]], [[-42, -46, 21], [-12, -54, 26], [20, -52, 25], [44, -42, 19]], [[-54, -18, 17], [-28, -22, 21], [4, -22, 24], [34, -20, 21], [56, -15, 15]]].slice(4 - n);
    const disc = (r, k, dx, dy, c) => `<path d="${r.map(([p, q, z]) => { const m = Math.round(z * k); return `M${p + dx - m} ${q + dy}a${m} ${m} 0 1 0 ${2 * m} 0a${m} ${m} 0 1 0 ${-2 * m} 0`; }).join('')}" fill="${c}"/>`;
    return `<svg x="${f1(x - 84 * s)}" y="${f1(y - 150 * s)}" width="${f1(168 * s)}" height="${f1(150 * s)}" viewBox="-84 -150 168 150">${rows.map(r => disc(r, 1.18, 2, 2, b) + disc(r, 1.08, 0, 0, c) + disc(r, 0.92, -2, -2, a)).join('')}<path d="M-72 -10Q-44 -4 -20 -9T26 -8T74 -12V-4Q74 0 66 0H-64Q-72 0 -72 -4Z" fill="${b}"/></svg>`;
  };
  // うしろむきの ひと
  const rear = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31.200" r="9.200" fill="${o.hair || '#5a4334'}"/><path d="M-5 -37Q-1 -39.500 3 -38" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".25"/>${o.long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${o.hair || '#5a4334'}"/>` : ''}</g>`;
  // とけい（h じ m ふん）
  // ひこうき（みぎむき）
  // むかしの ふくの ひと（まえむき・よこむき）
  const coat = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.300 -7H-.9L-.8 -1.800H-5ZM.9 -7H5.300L5 -1.800H.8Z" fill="#f1ece0"/><path d="M-7.200 -14L-9 -5.500H-3.600L-1.400 -13.500ZM7.200 -14L9 -5.500H3.600L1.400 -13.500Z" fill="${o.top}"/><path d="M-5.200 -23.800L-1.200 -13L-3.200 -12.300L-6 -20ZM5.200 -23.800L1.200 -13L3.200 -12.300L6 -20Z" fill="${INK}" opacity=".16"/><path d="M-3.400 -24H3.400L2.200 -20L.8 -20.500L0 -16.500L-1.200 -20.500L-2.600 -20Z" fill="${WHITE}"/></g>`;
  const gent = (x, y, s, o = {}) => `${person(x, y, s, o)}${coat(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-8.300" cy="-30" r="2.500" fill="${o.hair}"/><circle cx="8.300" cy="-30" r="2.500" fill="${o.hair}"/><circle cx="-7.800" cy="-26.800" r="1.900" fill="${o.hair}"/><circle cx="7.800" cy="-26.800" r="1.900" fill="${o.hair}"/></g>`;
  // ひらいた ほん（x y ひだりうえ、w h ぜんたい）
  const book = (x, y, w, h, l = '', r = '', c = '#a8644c') => `<rect x="${x - 4}" y="${y - 3}" width="${w + 8}" height="${h + 8}" rx="4" fill="${c}"/><path d="M${x} ${y}H${x + w / 2}V${y + h}H${x}Z" fill="#fbf4e2"/><path d="M${x + w / 2} ${y}H${x + w}V${y + h}H${x + w / 2}Z" fill="#f6ecd4"/><path d="M${x + w / 2 - 9} ${y}H${x + w / 2}V${y + h}H${x + w / 2 - 9}Z" fill="#b89a6c" opacity=".22"/><path d="M${x + w / 2} ${y}H${x + w / 2 + 5}V${y + h}H${x + w / 2}Z" fill="#b89a6c" opacity=".38"/>${l}${r}`;
  const lines = (x, y, w, n, d = 8, c = '#c8b48c') => `<path d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * d}h${f1(i === n - 1 ? w * 0.6 : w)}`).join('')}" stroke="${c}" stroke-width="2.400" stroke-linecap="round"/>`;
  const bolt = (x, y, s, c = '#ffd84f') => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 0L-10 22H-1L-9 44L13 15H3L12 0Z" fill="${c}"/>`;
  const wind = (x, y, s, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0H44Q56 0 56 -9T46 -17Q39 -17 39 -11M8 9H66M0 18H36Q46 18 46 26T37 33Q31 33 31 28" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/>`;

  // ---------- みずの りょう ----------
  add('cld-cb-water', '320 300', 'にゅうどうぐもの なかの みずは、うすく ひろがる くもの なんばいも ある', `${back('x-cld-cb-water-s', 256, [[0, '#6aa7d2'], [1, '#dbeaec']])}<path d="M0 236Q160 224 320 236V256H0Z" fill="#8fb886"/>${house(36, 246, 0.6)}${tree(62, 246, 0.6)}${tree(300, 248, 0.6)}
    <path d="M8 116Q30 104 62 110T128 106V142Q96 152 62 146T8 150Z" fill="#ffffff" opacity=".85"/><path d="M8 126Q50 118 128 124V134Q70 128 8 138Z" fill="#cad8e2"/>
    ${moku(230, 222, 1.12)}
    ${[[46, 128], [90, 130]].map(([x, y]) => drop(x, y, 7, 0, '#4f8fc4')).join('')}${[[230, 92], [204, 118], [250, 122], [226, 146], [276, 158], [186, 162], [252, 178], [212, 186], [168, 196], [286, 196], [236, 206]].map(([x, y]) => drop(x, y, 8, 0, '#4f8fc4')).join('')}
    <g class="lb">${T(144, 140, '＜', 30, INK, 'middle', 700)}</g>
    ${tag(66, 176, 'うすい くも', 66, 146, 13.5)}${tag(108, 30, 'にゅうどうぐも', 220, 74, 13.5)}
    ${cap(256, '#46708a', 'にゅうどうぐもは みずを たくさん もつ', 14)}`);

  // ---------- はげしい てんき ----------
  add('cld-cb-danger', '320 312', 'にゅうどうぐもは、おおあめ、かみなり、ひょう、たつまきを つれて くる', `${back('x-cld-cb-danger-s', 268, [[0, '#6f93b4'], [0.45, '#8fa6b6'], [1, '#c9d3cf']])}
    ${dots([[120, 26], [160, 20], [200, 28], [92, 42], [232, 44]], 25, '#b9c6d4')}${dots([[118, 24], [158, 18], [198, 26], [90, 40], [230, 42]], 22, '#eef2f5')}
    ${dots([[10, 74], [48, 62], [90, 66], [132, 58], [176, 62], [220, 60], [264, 64], [308, 74]], 30, '#8291a3')}${dots([[8, 70], [46, 58], [88, 62], [130, 54], [174, 58], [218, 56], [262, 60], [306, 70]], 25, '#a3b0be')}<path d="M0 84Q14 72 30 80Q48 68 68 80Q88 70 108 82Q130 68 152 80Q174 70 196 82Q218 68 240 80Q262 70 284 82Q304 72 320 80V102Q300 112 280 104Q262 114 240 105Q220 114 200 105Q180 114 160 105Q140 114 120 105Q100 114 80 105Q60 114 40 105Q20 113 0 104Z" fill="#66758a"/>
    <path d="M0 222Q160 212 320 222V268H0Z" fill="#7f9f78"/><path d="M80 112V226M160 112V226M240 112V226" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 6" opacity=".6"/>
    ${rain(6, 80, 112, 224, 26, '#3f6fa4', 3)}<ellipse cx="40" cy="228" rx="28" ry="5" fill="#7fa8c8"/><path d="M26 224l-4 -6M40 222v-7M54 224l4 -6" stroke="#5f8fbc" stroke-width="2.200" stroke-linecap="round"/>
    ${bolt(118, 108, 2.4)}<ellipse cx="102" cy="226" rx="14" ry="3" fill="#ffe9a0" opacity=".7"/>
    ${[[178, 124, 6], [200, 136, 7.5], [224, 122, 5.5], [184, 156, 7], [212, 166, 6], [230, 150, 7], [194, 188, 7.5], [222, 196, 6.5], [176, 206, 5.5], [184, 226, 7], [204, 229, 6], [224, 226, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b4c9d8"/><circle cx="${x - 1}" cy="${y - 1}" r="${f1(r * 0.78)}" fill="${WHITE}"/>`).join('')}
    <path d="M250 104H312Q302 128 296 142Q304 160 288 178Q292 198 280 224H272Q276 200 268 184Q276 164 264 146Q264 126 250 104Z" fill="#77859a"/><path d="M250 104H276Q276 126 276 144Q282 164 274 182Q280 200 274 224H272Q276 200 268 184Q276 164 264 146Q264 126 250 104Z" fill="#a9b5c2"/><path d="M262 124Q284 132 303 124M267 152Q284 158 298 150M270 180Q280 184 288 178M273 204Q279 206 283 203" stroke="#dbe2e8" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M254 226Q276 214 300 226Q276 234 254 226Z" fill="#b8a888"/>
    ${[['おおあめ', 40], ['かみなり', 120], ['ひょう', 200], ['たつまき', 280]].map(([s, x]) => tag(x, 250, s, null, null, 13)).join('')}
    ${cap(268, '#46586e', 'はげしい てんきを つれて くる', 15)}`);

  // ---------- せまい ところ・みじかい じかん ----------
  add('cld-cb-life', '320 312', 'ひとつの にゅうどうぐもの はげしい あめは 30ぷんから 1じかんくらい。となりの まちは はれて いる ことも', `${back('x-cld-cb-life-s', 268, [[0, '#6fb0dc'], [1, '#dff0ee']])}${sun(284, 36, 18)}
    <path d="M0 214Q80 204 160 214T320 210V268H0Z" fill="#a4cf90"/><path d="M0 240Q160 228 320 240V268H0Z" fill="#86b878"/><path d="M8 214Q84 202 156 214L166 256Q80 268 0 258V216Z" fill="#5f8a68" opacity=".55"/>
    <path d="M24 122H140L152 236H6Z" fill="#5f86ac" opacity=".4"/>${rain(16, 150, 122, 236, 34, '#3f6fa4', 2.6)}${nyu(82, 128, 0.82, '#7f8fa6', '#f3f5f8')}
    ${house(34, 240, 0.85)}${house(76, 248, 0.8, '#ece4d4', '#6f8aa4')}${tree(110, 242, 0.75)}${house(138, 250, 0.6, '#f0e4cc', '#a86a5a')}
    ${house(208, 238, 0.85, '#f7ecd4', '#cf7f62')}${tree(240, 236, 0.75, '#6fb084')}${house(270, 244, 0.85, '#f7f0e0', '#7f9fbc')}${tree(302, 240, 0.65, '#6fb084')}${shadow(232, 254, 7)}${person(232, 254, 0.8, { top: '#e0a24c' })}
    ${[[194, `<path d="M194 86V70A16 16 0 0 1 194 102Z" fill="#e8a25c"/>`], [256, `<circle cx="256" cy="86" r="16" fill="#e8a25c"/>`]].map(([x, g]) => `<circle cx="${x}" cy="86" r="21" fill="#7a5a44"/><circle cx="${x}" cy="86" r="17.500" fill="${WHITE}"/>${g}<path d="M${x} 71v4M${x} 97v4M${x - 15} 86h4M${x + 11} 86h4" stroke="#8a7a66" stroke-width="1.800"/><circle cx="${x}" cy="86" r="2.200" fill="${INK}"/>`).join('')}<path d="M194 86V73M194 86V97M256 86V73M256 86V79" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>${next(222, 86)}${tag(225, 126, '30ぷん〜1じかん', null, null, 14, '#33618a')}${tag(250, 190, 'となりの まちは はれ', null, null, 12)}
    ${cap(268, '#46708a', 'せまい ところで みじかい じかん', 15)}`);

  // ---------- 3つの サイン ----------
  add('cld-cb-signs', '320 300', 'ちかづく サインは 3つ。くろい くも、かみなりの おと、つめたい かぜ', (() => {
    const P = [
      ['#c4d4da', `${dots([[14, 34], [44, 26], [74, 36], [98, 26]], 26, '#4a5466')}${dots([[10, 28], [40, 20], [70, 30], [96, 20]], 21, '#6b768a')}<path d="M0 48Q14 36 30 46Q48 36 64 47Q82 36 98 46V64Q84 74 70 66Q54 76 38 66Q20 74 0 64Z" fill="#3f4858"/><path d="M0 160Q50 150 98 158V200H0Z" fill="#8fae80"/>${house(28, 176, 0.75)}${tree(62, 176, 0.75)}`],
      ['#9fb0c0', `${dots([[16, 28], [48, 20], [82, 30]], 26, '#66738a')}<path d="M0 40Q18 28 34 38Q54 28 70 39Q86 30 98 37V56Q80 66 62 58Q44 68 26 58Q12 64 0 58Z" fill="#525e74"/>${bolt(76, 58, 1.2)}<path d="M0 166Q50 158 98 166V200H0Z" fill="#8fae80"/>${shadow(40, 186, 14)}${person(40, 186, 1.75, { top: '#e0a24c', bottom: '#4f6f8c', mouth: 'M-1.500 -27Q0 -28 1.500 -27', arm: arms('M-6 -21.500L-12.500 -24L-9.500 -29.500M6 -21.500L12.500 -24L9.500 -29.500', '#e0a24c', [[-9.4, -30.4], [9.4, -30.4]]) })}`],
      ['#a9c4d4', `<path d="M0 160Q50 152 98 160V200H0Z" fill="#8fae80"/><path d="M80 174Q80 150 68 132" stroke="#8a6449" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M88 128Q82 104 58 106Q34 104 26 118Q36 120 32 128Q48 130 50 138Q72 146 88 128Z" fill="#5f9f7f"/><path d="M80 116Q66 108 46 112" stroke="${WHITE}" stroke-width="4" opacity=".25" fill="none" stroke-linecap="round"/><g transform="translate(94 0) scale(-1 1)">${wind(6, 56, 1.05)}</g><path d="M20 150l-7 3M34 172l-7 3M52 160l-7 2" stroke="#6fa06a" stroke-width="4" stroke-linecap="round"/>${[[14, 88], [84, 94], [64, 22]].map(([x, y]) => `<path d="M${x - 6} ${y}h12M${x - 3} ${y - 5}l6 10M${x + 3} ${y - 5}l-6 10" stroke="#e9f6fb" stroke-width="1.800" stroke-linecap="round"/>`).join('')}`],
    ];
    return `${bg(300, '#dbe4e4')}${P.map(([c, s], i) => `<defs><clipPath id="x-cld-cb-signs-${i}"><rect width="98" height="196" rx="11"/></clipPath></defs><g transform="translate(${5 + i * 106} 12)"><g clip-path="url(#x-cld-cb-signs-${i})"><rect width="98" height="196" fill="${c}"/>${s}</g></g>`).join('')}
    ${tag(145, 96, 'ゴロゴロ', null, null, 13)}${tag(54, 230, 'くろい くも', null, null, 13)}${tag(160, 230, 'かみなりの おと', null, null, 12)}${tag(266, 230, 'つめたい かぜ', null, null, 12)}${num(18, 24, 1)}${num(124, 24, 2)}${num(230, 24, 3)}
    ${cap(256, '#46586e', 'この 3つで すぐ たてものへ', 15.5)}`;
  })());

  // ---------- たてものの なかで まつ ----------
  add('cld-cb-shelter', '320 300', 'サインに きが ついたら、すぐ たてものの なかに はいって とおりすぎるのを まつ', `${back('x-cld-cb-shelter-s', 256, [[0, '#4a5a70'], [1, '#9fb0b8']])}${dots([[8, 18], [52, 10], [96, 18], [150, 8], [206, 16], [262, 8], [312, 18]], 32, '#77859a')}${dots([[4, 8], [50, 0], [98, 8], [150, -4], [206, 4], [262, -2], [312, 8]], 26, '#7a889c')}
    ${bolt(36, 46, 2)}<path d="M0 226Q160 216 320 226V256H0Z" fill="#6f8f6c"/>${rain(2, 108, 56, 222, 36, '#c3d8e6', 2.2)}${rain(296, 322, 66, 222, 10, '#c3d8e6', 2.2)}${tree(30, 234, 1.1, '#4a7f66')}
    <path d="M96 100L142 48H272L312 100Z" fill="#a8604e"/><path d="M96 100L142 48H156L116 100Z" fill="#c47a62"/><rect x="108" y="98" width="192" height="138" fill="#e8d8bc"/><rect x="116" y="104" width="176" height="124" fill="#f8e8c4"/><rect x="116" y="212" width="176" height="16" fill="#c99f70"/>
    <rect x="132" y="122" width="58" height="50" rx="3" fill="${WHITE}"/><rect x="136" y="126" width="50" height="42" fill="#6f8298"/>${rain(136, 188, 126, 168, 9, '#d3e2ec', 1.8)}<path d="M161 126V168M136 147H186" stroke="${WHITE}" stroke-width="3"/>
    <path d="M250 104V118" stroke="#8a7a66" stroke-width="2"/><path d="M238 128Q240 117 250 117T262 128Z" fill="#e0a24c"/><path d="M238 128H262L280 212H220Z" fill="#ffe9a0" opacity=".4"/><rect x="266" y="150" width="26" height="70" fill="#b98a5c"/><rect x="270" y="154" width="22" height="66" fill="#a37548"/><circle cx="274" cy="188" r="2.200" fill="#f0d080"/>
    ${shadow(216, 224, 30, 4)}${person(204, 224, 2, { top: '#5a8f7c', bottom: '#4a566c', long: true, hair: '#6a4a38' })}${person(238, 224, 1.45, { top: '#d9785e', bottom: '#4f6f8c' })}${plant(150, 222)}
    ${cap(256, '#3f4f66', 'すぐ たてものに はいって まつ', 15.5)}`);

  // ---------- まどから くらべる ----------
  add('cld-cb-look', '320 312', 'いえの まどから とおくの にゅうどうぐもを みる。10ぷんごとに てっぺんの かたちを くらべる', `${room(268, 226, '#f0e2cc', '#cfae82')}<rect x="26" y="12" width="268" height="176" rx="5" fill="#b98a5c"/>
    ${[36, 166].map((x, i) => `<defs><clipPath id="x-cld-cb-look-${i}"><rect x="${x}" y="22" width="118" height="154"/></clipPath></defs><g clip-path="url(#x-cld-cb-look-${i})"><rect x="${x}" y="22" width="118" height="154" fill="#5fa8d8"/><rect x="${x}" y="110" width="118" height="66" fill="#a9d4e8"/>${moku(x + 59, 158, i ? 0.8 : 0.72, i ? 4 : 2)}<path d="M${x} 156Q${x + 40} 146 ${x + 118} 154V176H${x}Z" fill="#8fbf86"/><path d="M${x} 166Q${x + 60} 158 ${x + 118} 164V176H${x}Z" fill="#74a86e"/>${house(x + 18, 172, 0.3)}${house(x + 32, 173, 0.3, '#f0e4cc', '#6f8aa4')}${tree(x + 104, 174, 0.35)}</g>`).join('')}
    <path d="M36 84H284" stroke="#c9583c" stroke-width="2.200" stroke-dasharray="6 5"/><path d="M156 12H164V188H156Z" fill="#a37548"/><rect x="18" y="186" width="284" height="9" rx="3" fill="#cf9f6c"/>
    <path d="M0 0H30Q26 90 12 200H0ZM320 0H290Q294 90 308 200H320Z" fill="#dd8f76"/><path d="M12 0Q14 100 4 200M308 0Q306 100 316 200" stroke="#c47a62" stroke-width="3" fill="none"/>
    ${shadow(160, 262, 26)}${rear(160, 262, 2.1, { top: '#5a8fb8', bottom: '#5a4a44', long: false, hair: '#4a3b30' })}
    ${tag(84, 216, 'いま', null, null, 14)}${tag(238, 216, '10ぷん あと', null, null, 14)}
    ${cap(268, '#7a5a44', 'まどから のびるのを くらべる', 15)}`);

  // ---------- しの ことば ----------
  add('cld-h-poem', '320 300', 'むかしは、くもを しの ことばで かたって いた。きまった なまえは なかった', `${back('x-cld-h-poem-s', 256, [[0, '#8fb0c4'], [0.7, '#ecdcc0'], [1, '#f0d8b0']])}${cum(56, 74, 0.86, '#fffaf0', '#d6c8b8')}${cum(270, 156, 0.62, '#fffaf0', '#d6c8b8')}<path d="M110 26Q140 14 176 20M120 36Q160 24 204 28" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M0 196Q80 170 160 186T320 176V256H0Z" fill="#a9ad78"/><path d="M0 222Q100 196 190 214T320 214V256H0Z" fill="#8c9660"/>${tree(24, 206, 0.8, '#7a9460')}${tree(302, 212, 1.1, '#6f8a58')}${tree(280, 208, 0.7, '#84995f')}
    ${shadow(104, 244, 26)}${side(104, 244, 2.7, { top: '#7a5a78', bottom: '#5a5048', hair: '#5a4334', mouth2: `<ellipse cx="6.300" cy="-26.200" rx="1.200" ry="1.300" fill="#8a4a42"/>`, arm: arms('M-6 -21.500L-9 -13.500M5 -21.500L15 -26', '#7a5a78', [[-9.2, -12.4], [16.4, -26.6]]) })}${coat(104, 244, 2.7, { top: '#7a5a78' })}<path d="M126 160L114 174L78 172Q84 160 126 160Z" fill="none"/>
    <path d="M140 148L128 162L156 152Z" fill="${WHITE}"/>${plate(218, 96, 176, ['ふわふわ ながれる…'], 15.5)}<path d="M150 122Q140 140 128 160Q150 146 172 126Z" fill="${WHITE}"/>
    ${tag(238, 192, 'なまえは？', 268, 150, 14)}
    ${cap(256, '#6a5a50', 'むかしは きまった なまえが なかった', 14.5)}`);

  // ---------- よびかたが ちがう ----------
  add('cld-h-problem', '320 300', 'よびかたが ちがうと、ふたりが みた くもを くらべられない', `${bg(256, '#8fbcd4')}<path d="M160 0H320V256H160Z" fill="#a9c8b8"/>${cum(80, 92, 0.92)}${cum(240, 92, 0.92, '#ffffff', '#bccfc8')}
    <path d="M0 206Q80 194 160 204V256H0Z" fill="#7fa878"/><path d="M160 204Q240 192 320 206V256H160Z" fill="#b0a870"/>${tree(20, 214, 0.8)}${house(296, 218, 0.8, '#ece0c8', '#a87058')}
    <path d="M160 0V256" stroke="${WHITE}" stroke-width="4" stroke-dasharray="9 7"/>
    ${shadow(78, 246, 22)}${gent(78, 246, 2.2, { top: '#4f6f94', bottom: '#8a7a5c', hair: '#6a4a38', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L13 -30', '#4f6f94', [[-8.9, -12.2], [13.8, -31.3]]) })}${shadow(242, 246, 22)}${gent(242, 246, 2.2, { top: '#a8604e', bottom: '#5a6470', hair: '#8a7a6a', arm: arms('M-6 -21.500L-13 -30M6 -21.500L8.600 -13.500', '#a8604e', [[-13.8, -31.3], [8.9, -12.2]]) })}
    <path d="M52 126L70 152L74 126ZM268 126L250 152L246 126Z" fill="${WHITE}"/>${plate(80, 106, 124, ['ふわふわぐも'], 15, '#33618a')}${plate(240, 106, 124, ['もこもこぐも'], 15, '#a0563a')}
    ${tag(160, 22, 'おなじ くも？', null, null, 14)}
    ${cap(256, '#56707a', 'なまえが ちがうと くらべられない', 15)}`);

  // ---------- ラマルク ----------
  add('cld-h-lamarck', '320 300', '1801ねん、フランスの ラマルクが なまえを かんがえたが、ひろまらなかった', `${room(256, 214, '#dcc9b0', '#a9825c')}<path d="M0 0H320V8H0Z" fill="#c4a884"/>
    <rect x="16" y="20" width="60" height="78" rx="30" fill="#f3e8d2"/><rect x="21" y="25" width="50" height="68" rx="25" fill="#8fbcd4"/>${cum(46, 74, 0.4)}<path d="M46 25V93M21 62H71" stroke="#f3e8d2" stroke-width="3"/>
    ${shadow(70, 246, 26)}${gent(70, 246, 2.8, { top: '#7a6aa0', bottom: '#5a5260', hair: '#b8b0a4', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L15 -19', '#7a6aa0', [[-8.9, -12.2], [16.3, -18.8]]) })}
    <path d="M118 194H222V204H118Z" fill="#8a6040"/><path d="M126 204H136V246H126ZM204 204H214V246H204Z" fill="#74502f"/>${book(124, 126, 92, 62, lines(130, 138, 32, 5, 9), lines(178, 138, 30, 5, 9))}<g class="lb"><rect x="136" y="142" width="68" height="36" rx="8" fill="${WHITE}"/>${T(170, 157, 'くもの', 13, '#33618a', 'middle', 700)}${T(170, 173, 'なまえ', 13, '#33618a', 'middle', 700)}</g>
    <g>${gent(262, 240, 1.35, { top: '#8a8a88', bottom: '#77736e', hair: '#8a7a6a' })}${gent(298, 246, 1.35, { top: '#8a8a88', bottom: '#77736e', hair: '#8a7a6a' })}</g>${arrow(272, 156, 90, 40, '#b9a58c', 10)}<path d="M236 142L262 170M262 142L236 170" stroke="#c9583c" stroke-width="6" stroke-linecap="round"/>
    ${tag(170, 36, '1801ねん', null, null, 15.5)}${tag(156, 72, 'フランスの ラマルク', 78, 141, 13)}${tag(272, 118, 'ひろまらない', null, null, 12.5, '#a0432c')}
    ${cap(256, '#6a5648', 'ラマルクの なまえは ひろまらない', 14.5)}`);

  // ---------- ハワード ----------
  add('cld-h-howard', '320 312', '1772ねん ロンドン うまれの ハワード。くすりの しごとを ならい、てんきを しらべるのが すきだった', `${room(268, 226, '#cbd6cc', '#a07a56')}
    <rect x="8" y="50" width="88" height="126" rx="4" fill="#8a6040"/><rect x="14" y="56" width="76" height="114" fill="#6f4c30"/><path d="M14 92H90M14 131H90" stroke="#a87a50" stroke-width="5"/>${[[24, 89, '#7fb0a0'], [43, 89, '#d9a45c'], [62, 89, '#8f9fc4'], [80, 89, '#c98474'], [24, 128, '#c9b45c'], [43, 128, '#8fbcd4'], [62, 128, '#b0846c'], [80, 128, '#8fb886'], [26, 170, '#a88fb8'], [50, 170, '#7fa8b8'], [75, 170, '#d99a6c']].map(([x, y, c]) => `<path d="M${x - 7} ${y}V${y - 15}Q${x - 7} ${y - 19} ${x - 3} ${y - 20}V${y - 24}H${x + 3}V${y - 20}Q${x + 7} ${y - 19} ${x + 7} ${y - 15}V${y}Z" fill="${c}"/><rect x="${x - 5}" y="${y - 13}" width="10" height="7" fill="${WHITE}"/><rect x="${x - 4}" y="${y - 27}" width="8" height="4" rx="1.500" fill="#d8bd97"/>`).join('')}
    <rect x="212" y="40" width="100" height="124" rx="4" fill="${WHITE}"/><defs><clipPath id="x-cld-h-howard-w"><rect x="218" y="46" width="88" height="112"/></clipPath></defs><g clip-path="url(#x-cld-h-howard-w)"><rect x="218" y="46" width="88" height="112" fill="#7fb4d8"/>${cum(252, 96, 0.5)}${cum(292, 118, 0.42)}<path d="M224 62Q246 52 274 56M232 70Q250 62 268 64" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" fill="none"/><path d="M218 158V136L230 128L242 136V130H248V138L262 128L276 138V132H282V140L294 132L306 140V158Z" fill="#8a7468"/></g><path d="M262 46V158M218 102H306" stroke="${WHITE}" stroke-width="4"/>
    ${shadow(154, 260, 30)}${gent(154, 260, 3.5, { top: '#4a6a58', bottom: '#7a6a54', hair: '#7a5a40', arm: arms('M-6 -21.500L-8 -15L-2.500 -13.500M6 -21.500L8 -15L3.500 -13.500', '#4a6a58', [[-2, -13.3], [3, -13.3]]) })}<g transform="translate(155 206) rotate(-3)"><rect x="-19" y="-13" width="38" height="26" rx="2" fill="#a8644c"/><rect x="-17" y="-11" width="34" height="22" fill="#fbf4e2"/>${cum(0, 7, 0.24, '#8fbcd4', '#6f9cbc')}</g>
    ${tag(154, 24, 'ハワード', null, null, 16)}${tag(52, 192, 'くすり', 50, 160, 13.5)}${tag(262, 180, 'てんき', 254, 86, 13.5)}${plate(262, 206, 108, ['1772ねん うまれ', 'ロンドン'], 12.5)}
    ${cap(268, '#4a6054', 'くすりを まなび、てんきが すき', 15)}`);
})();
