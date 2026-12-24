// 説明図：そらとけしき その46（はなび・そらの くも）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const two = (x, y, a, b, c = INK, z = 12.5) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : 1), 0))) * z + 18; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="12" fill="${WHITE}"/>${T(x, y - 4, a, z, c, 'middle', 700)}${T(x, y + 13, b, z)}</g>`; };
  const hills = (y, a, b, h) => `<path d="M0 ${y}Q60 ${y - 26} 130 ${y - 6}T250 ${y - 14}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y - 2} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  // わたぐも：そこが たいら（x まんなか、y そこ、はば 100*s）
  const cum = (x, y, s, a = '#ffffff', b = '#c0cedd', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})"${o < 1 ? ` opacity="${o}"` : ''}><path d="M-46 0C-60 0 -61 -19 -46 -21C-47 -38 -27 -45 -17 -35C-11 -57 18 -57 23 -36C37 -43 50 -32 45 -20C60 -19 60 0 47 0Z" fill="${b}"/><path d="M-46 -5C-56 -7 -55 -19 -43 -20C-44 -36 -27 -41 -17 -32C-10 -54 14 -54 19 -34C32 -40 42 -30 38 -20C30 -26 20 -22 18 -14C8 -20 -6 -16 -8 -9C-18 -14 -32 -12 -34 -5C-38 -7 -43 -6 -46 -5Z" fill="${a}"/></g>`;
  // にゅうどうぐも（y そこ、たかさ 150*s）
  const nyu = (x, y, s, b = '#a9b9cc', a = '#ffffff') => {
    const rows = [[[-4, -106, 19], [18, -104, 14]], [[-24, -80, 20], [14, -80, 23]], [[-38, -48, 21], [0, -50, 25], [36, -48, 21]], [[-46, -16, 17], [-18, -18, 20], [16, -18, 20], [46, -16, 17]]];
    const disc = (r, k, d, c) => `<path d="${r.map(([p, q, z]) => `M${f1(p + d - z * k)} ${q + d}a${f1(z * k)} ${f1(z * k)} 0 1 0 ${f1(2 * z * k)} 0a${f1(z * k)} ${f1(z * k)} 0 1 0 ${f1(-2 * z * k)} 0Z`).join('')}" fill="${c}"/>`;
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

  // ---------- 1574ねんの きろく ----------
  add('fww-old', '320 290', '1574ねんの だてけの きろくに「はなび」と でて くる', `${bg(290, '#d8c6a0')}<path d="M0 0H320V20H0ZM0 20H10V170H0ZM310 20H320V170H310Z" fill="#8a6449"/><path d="M10 20H112V170H10ZM208 20H310V170H208Z" fill="#f6eedb"/><path d="M61 20V170M10 57H112M10 95H112M10 132H112M259 20V170M208 57H310M208 95H310M208 132H310" stroke="#a88460" stroke-width="3"/><path d="M112 20H208V170H112Z" fill="#c9b184"/><path d="M106 20H113V170H106ZM207 20H214V170H207Z" fill="#7a563c"/>
    <path d="M0 170H320V246H0Z" fill="#a9ac70"/><path d="M0 170H320V175H0Z" fill="#8a6449"/><path d="M106 175L76 246M214 175L244 246" stroke="#7a8050" stroke-width="4"/>
    <path d="M34 196H286L300 214V226H20V214Z" fill="#7a4a34"/><path d="M34 196H286L300 214H20Z" fill="#a06a48"/><path d="M34 226H50V244H34ZM270 226H286V244H270Z" fill="#5f3828"/>
    <path d="M74 60H238V200H74Z" fill="${INK}" opacity=".14"/><path d="M68 54H232V194H68Z" fill="#f4e8c8"/><path d="M160 54H232V194H160Z" fill="#ead9b0"/><path d="M56 48Q48 48 48 56V194Q48 204 58 204H72V48ZM228 48H244Q252 48 252 56V194Q252 204 242 204H228Z" fill="#dcc592"/><path d="M50 60H72M50 192H72M228 60H250M228 192H250" stroke="#b8985c" stroke-width="3"/>
    <path d="M214 68V180M198 68V164M182 68V176M116 68V170M100 68V182M84 68V150" stroke="#8a7a5c" stroke-width="3.500" stroke-dasharray="11 5 7 4 14 5" stroke-linecap="round" opacity=".6"/><rect x="128" y="64" width="42" height="116" rx="6" fill="#f7cf7a"/>
    <g class="lb">${['は', 'な', 'び'].map((c, i) => T(149, 95 + i * 35, c, 29, '#5a2f28', 'middle', 700)).join('')}</g>
    <path d="M262 208L274 178" stroke="#a87c54" stroke-width="5" stroke-linecap="round"/><path d="M258 216Q256 208 262 204L266 206Q266 214 258 216Z" fill="#33343c"/><path d="M276 204H302V214H276Z" fill="#4a4c58"/><path d="M279 204H299V207H279Z" fill="#1f2028"/>
    ${tag(160, 34, 'だてけの きろく', null, null, 14.5)}
    ${cap(246, '#5a4434', '1574ねんの きろくに「はなび」', 15)}`);

  // ---------- くもの なか ----------
  add('cld-what', '320 300', 'くもの なかは、みずの つぶ、こおりの つぶ、ときどき ちりや けむりの つぶ', `${back('x-cld-what-s', 256, DAY)}${cum(96, 96, 1.45)}${cum(278, 60, 0.6)}${hills(232, '#8fb894', '#6f9f78', 256)}
    ${lens('x-cld-what-c', 176, 138, 76, `${bg(300, '#dcebf6')}<path d="M100 60H252V120Q180 90 100 128Z" fill="#eef6fb"/>${[[124, 112, 11], [150, 84, 8], [140, 150, 9], [168, 128, 12], [122, 178, 8], [196, 164, 10], [160, 190, 10], [178, 96, 6], [232, 146, 9], [146, 118, 5], [186, 200, 6]].map(p => wat(...p)).join('')}${[[202, 88, 12], [226, 118, 10], [150, 168, 9], [204, 132, 11], [224, 178, 10], [180, 160, 7], [118, 144, 8]].map(p => ice(...p)).join('')}${dust(176, 178, 8)}${dust(194, 110, 6)}${dust(134, 130, 5)}`, 40)}
    ${tag(46, 128, 'みずの つぶ', 122, 114, 13)}${tag(266, 38, 'こおりの つぶ', 204, 84, 13)}${two(56, 212, 'ときどき', 'ちりや けむり', '#7a5c3c', 12.5)}<path class="lb" d="M112 206L172 181" stroke="${INK}" stroke-width="1.300"/><circle cx="174" cy="180" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    ${cap(256, '#4a6f7f', 'くもは ちいさな つぶが うかんだ もの', 14)}`);

  // ---------- くもと きり ----------
  add('cld-fog', '320 300', 'そらに うかぶ つぶは くも、じめんの ところで みとおしを わるく する つぶは きり', `${back('x-cld-fog-s', 256, [[0, '#8fbcd6'], [1, '#e4ecec']])}<path d="M0 136L52 88L96 122L160 70L220 124L262 96L320 138V256H0Z" fill="#9ab4b4"/><path d="M160 70L220 124L190 130L168 100Z" fill="#7f9c9e"/>
    ${cum(222, 60, 1.05)}${cum(64, 50, 0.7)}<path d="M0 168H320V256H0Z" fill="#8aa688"/><path d="M134 256L154 170H168L196 256Z" fill="#cfc4ac"/>
    ${tree(36, 190, 1.3, '#7fa58f')}${house(94, 186, 1, '#ece4d4', '#b89488')}${house(218, 188, 1.05, '#ece4d4', '#94a4b0')}${tree(276, 192, 1.5, '#7fa58f')}${tree(130, 178, 0.8, '#94b0a0')}${tree(190, 178, 0.8, '#94b0a0')}
    <path d="M0 158Q50 140 100 154T200 150T320 156V256H0Z" fill="#f2f5f4" opacity=".62"/><path d="M0 186Q70 170 140 184T270 178T320 184V256H0Z" fill="#f7f9f8" opacity=".6"/>
    ${dots(Array.from({ length: 70 }, (_, i) => [f1(6 + ((i + 1) * 0.75488 % 1) * 308), f1(162 + ((i + 1) * 0.56984 % 1) * 86)]), 1.7, '#8fb4c8')}${dots(Array.from({ length: 18 }, (_, i) => [f1(186 + ((i + 1) * 0.75488 % 1) * 72), f1(30 + ((i + 1) * 0.56984 % 1) * 26)]), 1.5, '#8fb4c8')}
    ${shadow(158, 246, 14)}${person(158, 246, 1.35, { top: '#d9775c', bottom: '#4f6f8c' })}
    ${tag(284, 26, 'くも', 246, 36, 15)}${tag(56, 224, 'きり', 90, 206, 15)}${tag(256, 224, 'みとおしが わるい', null, null, 12)}
    ${cap(256, '#4f6a6a', 'じめんの ところの つぶは「きり」', 14.5)}`);

  // ---------- かみの けと くらべる ----------
  add('cld-size', '320 300', 'かみの けの ふとさと くらべると、くもの つぶは ずっと ちいさい', `${back('x-cld-size-s', 256, [[0, '#cfe2ee'], [1, '#eef4f2']])}
    <defs><linearGradient id="x-cld-size-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a48"/><stop offset=".25" stop-color="#a88870"/><stop offset=".45" stop-color="#5a4234"/><stop offset="1" stop-color="#33241d"/></linearGradient><clipPath id="x-cld-size-c"><circle cx="196" cy="120" r="112"/></clipPath></defs>
    <path d="M54 172L106 56M68 190L150 222" stroke="${WHITE}" stroke-width="3"/><path d="M60 180L110 70L150 222Z" fill="${WHITE}" opacity=".45"/>
    <g clip-path="url(#x-cld-size-c)">${bg(256, '#f6f3e6')}<path d="M60 112Q190 40 330 44V126Q196 122 60 198Z" fill="url(#x-cld-size-h)"/>${[[140, 206, 6], [170, 192, 4], [196, 208, 5], [214, 180, 7], [240, 200, 4], [262, 176, 5], [284, 158, 4], [236, 158, 3.5], [186, 164, 4.500], [272, 144, 3]].map(p => wat(...p)).join('')}</g><circle cx="196" cy="120" r="112" fill="none" stroke="${WHITE}" stroke-width="6"/>
    ${person(44, 296, 3, { top: '#d9775c', long: true, legs: false })}<circle cx="60" cy="183" r="9" fill="none" stroke="${WHITE}" stroke-width="3"/><path d="M56 187Q60 180 64 181" stroke="#33241d" stroke-width="1.500" fill="none"/>
    ${two(196, 98, 'かみの け', '（おおきく した ところ）', INK, 12)}${tag(260, 224, 'くもの つぶ', 216, 184, 13)}
    ${cap(256, '#5a4a40', 'かみの けより ずっと ちいさい', 15)}`);

  // ---------- おちる はやさ ----------
  add('cld-fall', '320 326', 'つぶが おおきいほど はやく おちる。ちいさい つぶは 1びょうに すこししか おちない', `${back('x-cld-fall-s', 282, DAY)}<path d="M0 0H320V46Q300 60 276 50Q250 66 220 52Q190 66 160 52Q130 66 100 52Q70 66 44 50Q20 60 0 48Z" fill="${WHITE}"/><path d="M0 40Q20 52 44 42Q70 58 100 44Q130 58 160 44Q190 58 220 44Q250 58 276 42Q300 52 320 40V48Q300 62 276 50Q250 66 220 52Q190 66 160 52Q130 66 100 52Q70 66 44 50Q20 60 0 48Z" fill="#b8cad8"/>
    <path d="M22 102H300" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 5"/>
    ${[[62, 5, 0.3, '0.3センチ'], [160, 9, 1.2, '1.2センチ'], [258, 16, 4.7, '4.7センチ']].map(([x, r, v, s]) => { const l = v * 28, y = f1(102 + l); return `<path d="M${x - r} 102H${x + r}V${y}H${x - r}Z" fill="#5f9fd0" opacity=".25"/><circle cx="${x}" cy="102" r="${r}" fill="#5f9fd0" opacity=".35"/>${v > 1 ? arrow(x, f1(+y - r - 1), 180, f1(l - 2 * r - 4 > 4 ? l - r * 1.2 - 6 : 5), '#e09d62', r * 0.62) : ''}${wat(x, y, r)}<path d="M${x + r + 6} 102V${y}M${x + r + 2} 102H${x + r + 10}M${x + r + 2} ${y}H${x + r + 10}" stroke="${INK}" stroke-width="1.600" fill="none"/>${tag(x, +y + r + 20, s, null, null, 13.5)}`; }).join('')}
    ${tag(160, 20, '1びょうに おちる ながさ', null, null, 14)}${tag(62, 74, 'ちいさい つぶ', null, null, 12)}${tag(258, 72, 'おおきい つぶ', null, null, 12)}
    ${cap(282, '#46708a', 'ちいさい つぶほど ゆっくり おちる', 14.5)}`);

  // ---------- 23じかん ----------
  add('cld-fall-time', '320 312', 'たかさ 1000メートルから、1びょうに 1.2センチで おちると、やく 23じかん かかる', `${back('x-cld-fall-time-s', 268, [[0, '#6fa8d0'], [1, '#e2eee8']])}${hills(226, '#9fc09c', '#7fa87f', 268)}<path d="M0 246Q160 236 320 246V268H0Z" fill="#6a9468"/>
    ${cum(110, 62, 1.1)}<path d="M112 74V228" stroke="${WHITE}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>${[[74, 9, 1], [128, 9, 0.6], [182, 9, 0.6]].map(([y, r, o]) => `<g opacity="${o}">${wat(112, y, r)}</g>`).join('')}${arrow(112, 236, 180, 22, '#e09d62', 9)}
    ${tree(26, 250, 0.7)}${house(284, 252, 0.7)}${tree(250, 252, 0.6)}
    <path d="M160 62V244M152 62H168M152 244H168M156 107.500H164M156 153H164M156 198.500H164" stroke="${INK}" stroke-width="2.500"/>${tag(222, 62, '1000メートル', 160, 62, 13.5)}${tag(190, 236, '0', 160, 244, 13.5)}
    <circle cx="244" cy="136" r="40" fill="${INK}" opacity=".12"/><circle cx="242" cy="132" r="40" fill="#c9785c"/><circle cx="242" cy="132" r="33" fill="${WHITE}"/><path d="M242 103V109M242 155V161M213 132H219M265 132H271" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M242 132V114M242 132L228 124" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="242" cy="132" r="3.500" fill="#c9785c"/>
    ${tag(242, 194, 'やく 23じかん', null, null, 15.5)}${two(50, 150, '1びょうに', '1.2センチ', INK, 11.5)}
    ${cap(268, '#4a6a50', 'じめんまで まる1にち ちかく かかる', 14.5)}`);

  // ---------- したからの かぜ ----------
  add('cld-updraft', '320 300', 'くもの したから うえへ ふく かぜが、くもを ささえて いる', `${back('x-cld-updraft-s', 256, DAY)}${hills(214, '#a4c79a', '#83b07c', 256)}<path d="M0 238Q160 226 320 238V256H0Z" fill="#6f9f68"/><path d="M36 246Q90 226 150 234" stroke="#c9b98a" stroke-width="7" fill="none"/>
    ${tree(30, 236, 0.9)}${tree(288, 238, 1.1)}${house(262, 240, 0.75)}${tree(54, 240, 0.7, '#74ac84')}
    ${[[92, 140, 74], [126, 134, 88], [160, 132, 92], [194, 134, 88], [228, 140, 74]].map(([x, y, l], i) => `${arrow(x, y, 0, l, '#f0a860', 10)}`).join('')}
    <path d="M76 226Q70 206 78 190T74 156M244 226Q250 206 242 190T246 156" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>
    ${cum(160, 124, 1.95)}${dots([[96, 104], [118, 112], [140, 100], [162, 112], [184, 102], [206, 112], [226, 104], [130, 88], [174, 86], [152, 72]], 2.4, '#7fb0d4')}
    ${two(280, 172, 'うえへ', 'ふく かぜ', '#b8683c', 13)}${tag(42, 40, 'くも', 100, 72, 14)}
    ${cap(256, '#4a7050', 'したからの かぜが くもを ささえる', 14.5)}`);

  // ---------- のぼって ひえる ----------
  add('cld-rise-cool', '320 312', 'くうきが のぼると ふくらんで ひえる。みえない みずが つぶに なって くもに なる', `${back('x-cld-rise-cool-s', 268, [[0, '#5f94c4'], [0.6, '#b4d4e2'], [1, '#f0e2c4']])}<path d="M0 240Q160 230 320 240V268H0Z" fill="#8fae78"/>${tree(24, 250, 0.8)}${tree(300, 250, 0.9)}
    ${cum(160, 90, 1.7)}${[[104, 70, 5], [126, 78, 6], [150, 66, 5], [174, 78, 6], [198, 68, 5], [214, 80, 4], [140, 48, 4.500], [166, 42, 5]].map(p => wat(...p)).join('')}${[[186, 54, 6], [118, 58, 5.500], [156, 82, 5]].map(p => ice(...p)).join('')}
    ${[[226, 20, '#f2a07a', '#c9603c'], [178, 30, '#ecd0a8', '#a8845c']].map(([y, r, c, d]) => `<circle cx="160" cy="${y}" r="${r}" fill="${c}" opacity=".85"/><circle cx="160" cy="${y}" r="${r}" fill="none" stroke="${WHITE}" stroke-width="2.500" opacity=".8"/>`).join('')}<circle cx="160" cy="116" r="0"/><ellipse cx="160" cy="117" rx="40" ry="24" fill="#8fbfe0" opacity=".8"/><ellipse cx="160" cy="117" rx="40" ry="24" fill="none" stroke="${WHITE}" stroke-width="2.500" opacity=".8"/>
    ${arrow(160, 164, 0, 24, '#c97f3e', 9)}${arrow(160, 104, 0, 20, '#4a7fae', 9)}${arrow(160, 214, 0, 20, '#c9583c', 8)}
    ${tag(84, 226, 'あたたかい', 142, 226, 13.5)}${tag(240, 180, 'ふくらむ', 188, 180, 13.5)}${tag(68, 124, 'ひえる', 124, 118, 13.5)}${two(272, 128, 'みずや', 'こおりの つぶ', '#33618a', 12)}<path d="M252 110L200 70" stroke="${INK}" stroke-width="1.300"/><circle cx="199" cy="69" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    ${cap(268, '#5a6a4a', 'のぼって ひえると つぶが できる', 14.5)}`);

  // ---------- ちりが しんに なる ----------
  add('cld-dust', '320 290', 'ちりが あると、みずが ちりに くっついて つぶに なりやすい。ちりが ないと なかなか つぶに ならない', `${bg(290, '#a9cbe0')}<path d="M160 0H320V246H160Z" fill="#8fb8d4"/>${cum(60, 262, 1.6, '#c4dbe8', '#b4cfdf')}${cum(262, 262, 1.6, '#aacade', '#9cc0d6')}
    <circle cx="80" cy="122" r="68" fill="#dcecf5"/><circle cx="240" cy="122" r="68" fill="#dcecf5"/><circle cx="80" cy="122" r="68" fill="none" stroke="${WHITE}" stroke-width="5"/><circle cx="240" cy="122" r="68" fill="none" stroke="${WHITE}" stroke-width="5"/>
    ${dots([[40, 98], [58, 80], [84, 72], [110, 88], [126, 112], [104, 118], [70, 106], [44, 130], [62, 148], [90, 142], [118, 146], [82, 170], [54, 168], [106, 168], [88, 100], [30, 118]], 3, '#7fb4dc')}
    ${[[214, 98, 17], [262, 92, 14], [246, 136, 20], [206, 150, 13], [276, 150, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9fd0" opacity=".75"/>${dust(x, y, f1(r * 0.42), '#6f5238')}<path d="M${f1(x - r * 0.72)} ${f1(y - r * 0.1)}A${f1(r * 0.72)} ${f1(r * 0.72)} 0 0 1 ${f1(x - r * 0.1)} ${f1(y - r * 0.72)}" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" fill="none"/>`).join('')}${dots([[236, 72], [190, 122], [224, 124], [286, 118], [232, 172], [262, 174], [282, 82]], 3, '#7fb4dc')}
    <path d="M160 0V246" stroke="${WHITE}" stroke-width="3" opacity=".7"/>
    ${tag(80, 32, 'ちり なし', null, null, 16)}${tag(240, 32, 'ちり あり', null, null, 16)}${two(80, 218, 'なかなか', 'つぶに ならない', INK, 13)}${two(240, 218, 'つぶに', 'なりやすい', '#33618a', 13)}
    ${tag(196, 60, 'ちり', 213, 96, 12)}${tag(290, 184, 'みず', 257, 147, 12)}
    ${cap(246, '#4a6478', 'ちりが つぶの しんに なる', 15.5)}`);

  // ---------- 1りっぽうメートルの みず ----------
  add('cld-water', '320 318', '1りっぽうメートルの なかの みずは、うすい くもは すこし、にゅうどうぐもは たくさん', `${back('x-cld-water-s', 274, DAY)}<path d="M107 34V270M213 34V270" stroke="${WHITE}" stroke-width="2.500" opacity=".7"/>
    <path d="M10 82Q30 72 54 78T98 74Q100 84 90 88Q60 84 40 90T10 92Z" fill="${WHITE}" opacity=".9"/><path d="M16 98Q44 90 94 96Q78 104 50 102T16 104Z" fill="${WHITE}" opacity=".65"/>${cum(160, 104, 0.8)}${nyu(267, 110, 0.5)}
    ${two(53, 136, 'うすく ひろがる', 'くも', INK, 11.5)}${tag(160, 136, 'わたぐも', null, null, 14)}${tag(267, 136, 'にゅうどうぐも', null, null, 12)}
    ${[[53, 0.05, 0.5, '0.05〜0.5'], [160, 0.3, 0.4, '0.3〜0.4'], [267, 1, 3, '1〜3']].map(([x, a, b, s]) => { const k = 15, y = 224, u = v => f1(y - v * k); return `<path d="M${x - 30} 170L${x - 18} 161H${x + 42}L${x + 30} 170Z" fill="#eef8fc" opacity=".8"/><path d="M${x + 30} 170L${x + 42} 161V215L${x + 30} 224Z" fill="#a9cddf" opacity=".8"/><path d="M${x - 30} 170H${x + 30}V224H${x - 30}Z" fill="#dff0f7" opacity=".85"/><path d="M${x - 30} ${u(b)}H${x + 30}V${y}H${x - 30}Z" fill="#8fc0e4"/><path d="M${x + 30} ${u(b)}L${x + 42} ${f1(+u(b) - 9)}V215L${x + 30} 224Z" fill="#6fa4cc"/><path d="M${x - 30} ${u(a)}H${x + 30}V${y}H${x - 30}Z" fill="#4f8fc4"/><path d="M${x + 30} ${u(a)}L${x + 42} ${f1(+u(a) - 9)}V215L${x + 30} 224Z" fill="#3f76a8"/><path d="M${x - 30} 170H${x + 30}V224H${x - 30}ZM${x + 30} 170L${x + 42} 161V215L${x + 30} 224M${x - 30} 170L${x - 18} 161H${x + 42}" stroke="${WHITE}" stroke-width="2" fill="none"/><g class="lb"><rect x="${x - 46}" y="231" width="92" height="38" rx="12" fill="${WHITE}"/>${T(x, 247, s, 14, '#33618a', 'middle', 700)}${T(x, 263, 'グラム', 12.5)}</g>`; }).join('')}
    ${tag(160, 18, '1りっぽうメートルの なかの みず', null, null, 14)}
    ${cap(274, '#46708a', 'にゅうどうぐもは みずが おおい', 15)}`);
})();
