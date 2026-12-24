// 説明図：そらとけしき その36（たいよう）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  // したの おび
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  // しろい カード（なんぎょうか）
  const card = (cx, y, w, rows, c = WHITE) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${rows.length * 21 + 13}" rx="13" fill="${c}"/><g class="lb">${rows.map(([s, z = 14, k = INK], i) => T(cx, y + 23 + i * 21, s, z, k, 'middle', 700)).join('')}</g>`;
  // たいよう（ひょうめんは やわらかい すじ だけ）
  const flame = (x, y, r, c = '#f9b545', o = 0.6, n = 18) => `<path d="${Array.from({ length: n }, (_, i) => { const P = (a, d) => `${f1(x + d * Math.cos(a))} ${f1(y + d * Math.sin(a))}`, t = i * 2 * Math.PI / n, w = Math.PI / n, l = r * (i % 3 ? 1.17 : 1.25); return `${i ? 'L' : 'M'}${P(t - w, r * 1.03)}Q${P(t - w * 0.1, r * 1.05)} ${P(t + w * 0.5, l)}Q${P(t + w * 0.7, r * 1.08)} ${P(t + w, r * 1.03)}`; }).join('')}Z" fill="${c}" opacity="${o}"/>`;
  const sol = (id, x, y, r, g = 1) => `<defs><radialGradient id="${id}" cx=".36" cy=".32" r=".76"><stop offset="0" stop-color="#fff6bc"/><stop offset=".45" stop-color="#ffcf45"/><stop offset=".8" stop-color="#f99a30"/><stop offset="1" stop-color="#ee7429"/></radialGradient></defs>${g ? `<circle cx="${x}" cy="${y}" r="${f1(r * 1.34)}" fill="#f6b84a" opacity=".16"/>${flame(x, y, r)}` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/><g transform="translate(${x} ${y}) scale(${f1(r) / 100})" stroke-linecap="round" fill="none"><path d="M-66 -30Q-44 -48 -20 -36T26 -44M-78 12Q-50 -4 -22 8T34 0T78 8M-52 52Q-24 38 4 50T58 42" stroke="#fff3b8" stroke-width="13" opacity=".16"/><path d="M-34 -68Q-14 -78 8 -70M-6 26Q18 18 40 28M-26 78Q0 70 26 78M44 -26Q58 -30 72 -22" stroke="#ec7a26" stroke-width="8" opacity=".12"/></g>`;
  const stars = (w, h, n, c = '#fbf3d0') => { const a = [[], []]; for (let i = 0; i < n; i++) a[i % 3 ? 0 : 1].push([f1(4 + ((i + 1) * 0.75488 % 1) * (w - 8)), f1(4 + ((i + 1) * 0.56984 % 1) * (h - 8))]); return dots(a[0], 1, c) + dots(a[1], 1.7, c); };
  const NIGHT = [[0, '#1f2f56'], [1, '#46608c']];
  const rays = (x, y, a, b, n, c = '#fbe39a', w = 5) => `<path d="${Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `M${f1(x + a * Math.cos(t))} ${f1(y + a * Math.sin(t))}L${f1(x + b * Math.cos(t))} ${f1(y + b * Math.sin(t))}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // こくてん
  const spot = (x, y, s, q = 1) => `<g transform="translate(${x} ${y}) scale(${f1(s * q * 100) / 100} ${s})"><path d="M-13 -2Q-14 -10 -5 -11Q4 -14 11 -7Q16 1 9 8Q1 13 -8 9Q-14 5 -13 -2Z" fill="#c4622a"/><path d="M-7 -1Q-7 -6 -1 -6Q6 -7 7 -1Q7 5 1 5Q-6 6 -7 -1Z" fill="#54281c"/></g>`;

  // ---------- 4つの すいそが 1つの ヘリウムに ----------
  const ball = (x, y, r, c, d, s, z) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><path d="M${x - r} ${y}A${r} ${r} 0 0 1 ${f1(x + r * 0.7)} ${f1(y - r * 0.7)}Q${f1(x + r * 0.7)} ${f1(y + r * 0.6)} ${f1(x - r * 0.7)} ${f1(y + r * 0.7)}A${r} ${r} 0 0 1 ${x - r} ${y}Z" fill="${c}"/><circle cx="${f1(x - r * 0.4)}" cy="${f1(y - r * 0.5)}" r="${f1(r * 0.17)}" fill="${WHITE}" opacity=".7"/><g class="lb">${T(x, y + z * 0.36, s, z, WHITE, 'middle', 700)}</g>`;
  add('tyo-fusion', '320 260', '4つの すいその つぶ（ようし）が くっついて、1つの ヘリウムの つぶに なり、ひかりと ねつが でる', `<defs><radialGradient id="x-tyo-fusion-b" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#f6b45a"/><stop offset=".55" stop-color="#dc7a3a"/><stop offset="1" stop-color="#a84a30"/></radialGradient></defs><rect width="320" height="260" fill="url(#x-tyo-fusion-b)"/><path d="M-10 30Q50 10 104 28T220 20T330 34M-10 196Q60 180 120 196T330 186" stroke="#fbd58a" stroke-width="12" stroke-linecap="round" fill="none" opacity=".28"/>
    <circle cx="66" cy="100" r="56" fill="#fff0c0" opacity=".3"/>${ball(43, 77, 21, '#d9604a', '#b84436', 'す', 17)}${ball(89, 77, 21, '#d9604a', '#b84436', 'す', 17)}${ball(43, 123, 21, '#d9604a', '#b84436', 'す', 17)}${ball(89, 123, 21, '#d9604a', '#b84436', 'す', 17)}
    ${arrow(144, 100, 90, 17, WHITE, 11)}
    <circle cx="188" cy="100" r="42" fill="#fff0c0" opacity=".3"/>${ball(188, 100, 32, '#8f86c8', '#6c62a8', 'ヘ', 24)}
    <path d="M227 100h14M234 93v14" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${Array.from({ length: 24 }, (_, i) => { const t = i * Math.PI / 12, r = i % 2 ? 19 : 32; return `${f1(284 + r * Math.cos(t))} ${f1(100 + r * Math.sin(t))}`; }).join('L')}Z" fill="#ffe07a" stroke="#ffe07a" stroke-width="3" stroke-linejoin="round"/><circle cx="284" cy="100" r="16" fill="${WHITE}"/>
    ${tag(66, 174, 'すいそ ×4', null, null, 14)}${tag(181, 174, 'ヘリウム ×1', null, null, 14)}${tag(271, 148, 'ひかりと ねつ', null, null, 12)}
    ${cap(216, '#7a3a2c', 'すいそが ヘリウムに かわる')}`);

  // ---------- ちゅうしんかく ----------
  add('tyo-core', '320 290', 'まんなかの「ちゅうしんかく」は やく 1500まんど、あつさ やく 13まん8000キロ', `${back('x-tyo-core-s', 290, NIGHT)}${stars(320, 246, 46)}
    <circle cx="112" cy="122" r="118" fill="#f6b84a" opacity=".18"/><svg x="0" y="0" width="112" height="246">${sol('x-tyo-core-o', 112, 122, 104, 0)}</svg>
    <ellipse cx="112" cy="122" rx="70" ry="104" fill="#ee8430"/><ellipse cx="112" cy="122" rx="65" ry="97" fill="#f7a53a"/><ellipse cx="112" cy="122" rx="49" ry="73" fill="#fbc04a"/><ellipse cx="112" cy="122" rx="34" ry="50" fill="#ffd95e"/>
    <defs><radialGradient id="x-tyo-core-c"><stop offset="0" stop-color="#fffdf0"/><stop offset=".5" stop-color="#fff2a8"/><stop offset="1" stop-color="#e2553c"/></radialGradient></defs><ellipse cx="112" cy="122" rx="23" ry="34" fill="url(#x-tyo-core-c)"/>
    <path d="M100 40Q112 32 128 42M92 204Q112 214 132 200" stroke="#fff3b8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>
    ${tag(252, 46, 'ちゅうしんかく', 118, 116, 14.5)}
    <rect x="198" y="84" width="112" height="124" rx="14" fill="${WHITE}"/><path d="M198 142V98A14 14 0 0 1 212 84H296A14 14 0 0 1 310 98V142Z" fill="#c9503a"/><g class="lb">${T(254, 108, 'やく', 13, WHITE, 'middle', 700)}${T(254, 131, '1500まんど', 17, WHITE, 'middle', 700)}${T(254, 164, 'あつさ やく', 13, INK, 'middle', 700)}${T(254, 189, '13まん8000キロ', 13.5, INK, 'middle', 700)}</g>
    ${cap(246, '#8a4f34', 'まんなかが いちばん あつい')}`);

  // ---------- そとへ でるまで 17まんねん ----------
  add('tyo-170k', '320 280', 'まんなかで うまれた エネルギーが そとがわに つくまで やく 17まんねん', `${back('x-tyo-170k-s', 280, NIGHT)}${stars(320, 236, 60)}
    <circle cx="28" cy="236" r="244" fill="#f6b84a" opacity=".2"/><circle cx="28" cy="236" r="222" fill="#f08c34"/><circle cx="28" cy="236" r="213" fill="#f7a83e"/><circle cx="28" cy="236" r="158" fill="#fbc650"/><defs><radialGradient id="x-tyo-170k-c"><stop offset="0" stop-color="#fffdf0"/><stop offset=".55" stop-color="#ffe58a"/><stop offset="1" stop-color="#e2553c"/></radialGradient></defs><circle cx="28" cy="236" r="62" fill="url(#x-tyo-170k-c)"/>
    <path d="M20 62Q60 58 96 74M154 108Q176 124 192 148M210 178Q218 194 222 214" stroke="#fde2a0" stroke-width="10" stroke-linecap="round" fill="none" opacity=".45"/>
    <path d="M52 210L70 176L92 196L88 154L126 174L112 132L154 154L142 112L182 132L186 98" stroke="${WHITE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M188 76L176 100L200 101Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>
    ${dots([[52, 210], [70, 176], [92, 196], [88, 154], [126, 174], [112, 132], [154, 154], [142, 112], [182, 132]], 4.6, '#d9573c')}<circle cx="52" cy="210" r="11" fill="${WHITE}"/><circle cx="52" cy="210" r="7.500" fill="#d9573c"/>
    <g transform="translate(284 96)"><circle r="25" fill="${WHITE}"/><circle r="20" fill="#dfe8f0"/><path d="M0 -13V0L9 6" stroke="${INK}" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
    <rect x="164" y="14" width="146" height="40" rx="20" fill="${WHITE}"/><g class="lb">${T(237, 41, 'やく 17まんねん', 18, '#a8483c', 'middle', 700)}</g>
    ${cap(236, '#8a4f34', 'そとへ でるまで やく 17まんねん')}`);

  // ---------- たいようの そう ----------
  add('tyo-layers', '320 290', 'たいようの そう。まんなか、ほうしゃそう、たいりゅうそう、いちばん そとの こうきゅう（やく 5500ど）', `${back('x-tyo-layers-s', 290, NIGHT)}${stars(320, 246, 60)}
    <circle cx="160" cy="246" r="224" fill="#f6b84a" opacity=".16"/><circle cx="160" cy="246" r="212" fill="#f8c95c" opacity=".25"/><circle cx="160" cy="246" r="200" fill="#fff0a0"/><circle cx="160" cy="246" r="186" fill="#f3993a"/>
    <g fill="none" stroke-linecap="round" stroke="#fbc876" stroke-width="7" opacity=".85">${[-66, -44, -22, 0, 22, 44, 66].map(a => `<path transform="translate(160 246) rotate(${a}) translate(0 -154)" d="M-15 14Q-24 -18 0 -20Q24 -18 15 14"/>`).join('')}</g>
    <circle cx="160" cy="246" r="128" fill="#fbc650"/>${dots(Array.from({ length: 26 }, (_, i) => { const t = -Math.PI * (0.06 + (i * 0.7549 % 1) * 0.88), r = 70 + (i * 0.5698 % 1) * 48; return [f1(160 + r * Math.cos(t)), f1(246 + r * Math.sin(t))]; }), 3, '#fff2b8')}
    <defs><radialGradient id="x-tyo-layers-c"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#ffe58a"/><stop offset="1" stop-color="#e2553c"/></radialGradient></defs><circle cx="160" cy="246" r="58" fill="url(#x-tyo-layers-c)"/>
    ${tag(160, 224, 'まんなか', null, null, 14)}${tag(160, 160, 'ほうしゃそう', null, null, 14)}${tag(160, 96, 'たいりゅうそう', null, null, 14)}
    ${tag(98, 18, 'こうきゅう（ひょうめん）', 142, 54, 12.5)}${tag(262, 18, 'やく 5500ど', 235, 68, 13)}
    ${cap(246, '#8a4f34', 'みえて いるのは いちばん そと')}`);

  // ---------- 1びょうに 430まんトン ----------
  add('tyo-mass-loss', '320 270', 'たいようは ひかりを だす かわりに、1びょうに やく 430まんトン かるく なる', `${back('x-tyo-mass-loss-s', 270, NIGHT)}${stars(320, 226, 50)}
    <g>${rays(94, 112, 84, 98, 16, '#ffe58a', 6)}</g><g opacity=".6">${rays(94, 112, 110, 124, 16, '#ffe58a', 5)}</g><g opacity=".3">${rays(94, 112, 137, 149, 16, '#ffe58a', 4)}</g>${sol('x-tyo-mass-loss-o', 94, 112, 62)}
    ${tag(178, 196, 'ひかり', 159, 177, 14)}
    ${card(252, 66, 124, [['1びょうに', 14], ['やく 430まんトン', 14, '#a8483c'], ['かるく なる', 14]])}
    ${cap(226, '#8a4f34', 'ひかる ぶん すこしずつ かるく なる', 13.5)}`);

  // ---------- あと 50おくねん ----------
  add('tyo-long', '320 280', 'それでも たいようは とても おもいので、あと やく 50おくねん ひかる', `${back('x-tyo-long-s', 280, NIGHT)}${stars(320, 236, 56)}
    <path d="M6 66L14 66L20 226H8ZM178 66H186L184 226H172Z" fill="#8a6a50"/><path d="M178 66H186L184 226H178Z" fill="#6f5240"/>
    ${sol('x-tyo-long-o', 96, 140, 62)}
    <path d="M10 74Q22 110 34 150Q50 206 96 206T158 150Q170 110 182 74Q180 130 164 172Q146 220 96 220T28 172Q12 130 10 74Z" fill="#7fa9c6"/><path d="M96 206Q142 206 158 150Q170 110 182 74Q180 130 164 172Q146 220 96 220Z" fill="#5f8cb0"/><path d="M40 168Q56 198 96 200" stroke="#cfe6f0" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".8"/>
    ${tag(96, 140, 'とても おもい', null, null, 14.5)}
    ${card(256, 58, 112, [['あと やく', 14], ['50おくねん', 18, '#a8483c']])}
    <path d="M212 150H292" stroke="#fbe39a" stroke-width="7" stroke-linecap="round"/>${next(296, 150, '#fbe39a')}${[216, 242, 268].map(x => `<circle cx="${x}" cy="150" r="12" fill="#f8c95c" opacity=".35"/><circle cx="${x}" cy="150" r="8.500" fill="#ffcf45"/>`).join('')}
    ${cap(236, '#8a4f34', 'まだまだ ひかりつづける')}`);

  // ---------- こくてん ----------
  add('tyo-spots', '320 280', 'たいようの ひょうめんの くろい しみ「こくてん」。まわりより すこし ぬるいので くらく みえる', `${back('x-tyo-spots-s', 280, NIGHT)}${stars(320, 236, 46)}${sol('x-tyo-spots-o', 104, 118, 94)}
    ${spot(62, 82, 0.8, 0.8)}${spot(82, 74, 0.45)}${spot(128, 146, 0.9)}${spot(106, 138, 0.4)}
    <path d="M128 134L206 62M134 156L226 146" stroke="${WHITE}" stroke-width="2.600" stroke-dasharray="5 5" stroke-linecap="round"/><circle cx="128" cy="146" r="16" fill="none" stroke="${WHITE}" stroke-width="2.600"/>
    <defs><clipPath id="x-tyo-spots-k"><circle cx="250" cy="96" r="54"/></clipPath></defs><circle cx="250" cy="96" r="59" fill="${WHITE}"/><g clip-path="url(#x-tyo-spots-k)"><rect x="190" y="36" width="120" height="120" fill="#fbb63e"/><path d="M196 60q10 -8 20 0t20 -2M262 48q12 -8 22 2t18 6M196 128q12 8 22 0M270 142q12 -10 24 -4M292 84q8 8 14 4M192 92q6 6 12 2" stroke="#ffe08a" stroke-width="8" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M216 94Q214 70 238 66Q262 58 280 74Q294 94 278 114Q262 130 238 124Q218 118 216 94Z" fill="#d8742c"/><path d="${Array.from({ length: 22 }, (_, i) => { const t = i * Math.PI / 11; return `M${f1(248 + 17 * Math.cos(t))} ${f1(95 + 14 * Math.sin(t))}L${f1(248 + 30 * Math.cos(t))} ${f1(95 + 26 * Math.sin(t))}`; }).join('')}" stroke="#a84e22" stroke-width="2.600" stroke-linecap="round"/><path d="M230 94Q230 80 246 80Q264 78 266 94Q266 108 250 109Q232 110 230 94Z" fill="#4a241a"/></g>
    ${tag(262, 182, 'こくてん', 250, 98, 15)}${tag(262, 208, 'すこし ぬるい', null, null, 13)}
    ${cap(236, '#8a4f34', 'くろい しみは すこし ぬるい ところ', 14)}`);

  // ---------- 11ねんごと ----------
  const wave = Array.from({ length: 49 }, (_, i) => `${f1(20 + i * 280 / 48)} ${f1(172 - 26 * Math.cos((20 + i * 280 / 48 - 62) * Math.PI / 98))}`);
  add('tyo-cycle', '320 290', 'こくてんの かずは やく 11ねんごとに ふえたり へったり する', `${back('x-tyo-cycle-s', 290, NIGHT)}${stars(320, 130, 36)}
    ${sol('x-tyo-cycle-a', 62, 66, 38)}${sol('x-tyo-cycle-b', 160, 66, 38)}${sol('x-tyo-cycle-c', 258, 66, 38)}
    ${[0, 196].map(d => [[44, 48, 0.42], [58, 44, 0.3], [78, 50, 0.4], [70, 82, 0.46], [50, 80, 0.36], [84, 74, 0.3], [40, 66, 0.28]].map(([x, y, s]) => spot(d ? 320 - x : x, y, s)).join('')).join('')}${spot(168, 56, 0.34)}
    <path d="M20 210L${wave.join('L')}L300 210Z" fill="#7fa9c6" opacity=".45"/><path d="M${wave.join('L')}" stroke="#ffd95e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M14 210H306" stroke="#cfe0f0" stroke-width="3" stroke-linecap="round"/>
    <path d="M62 120V138M160 120V188M258 120V138" stroke="${WHITE}" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
    ${dots([[62, 146], [160, 198], [258, 146]], 6, WHITE)}
    <path d="M72 230H248" stroke="${WHITE}" stroke-width="4"/><path d="M62 230L76 222V238ZM258 230L244 222V238Z" fill="${WHITE}"/><path d="M62 212V240M258 212V240" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>${tag(160, 230, 'やく 11ねん', null, null, 14.5)}
    ${cap(246, '#33456c', 'やく 11ねんで くりかえす')}`);

  // ---------- まわる はやさ ----------
  const spin = (y, rx, w, c, a) => `<path d="M${98 - rx} ${y - 6}Q${98 - rx * 0.6} ${y + 14} 98 ${y + 15}Q${98 + rx * 0.62} ${y + 14} ${98 + rx - 8} ${y - 1}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path transform="translate(${98 + rx} ${y - 9}) rotate(${a})" d="M0 0L${w * 1.5} ${w * 2.1}H${-w * 1.5}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  add('tyo-rotate', '320 280', 'たいようは まんなかの あたりは やく 25にち、きたと みなみは やく 36にちで ひとまわり', `${back('x-tyo-rotate-s', 280, NIGHT)}${stars(320, 236, 50)}${sol('x-tyo-rotate-o', 98, 118, 86)}
    <path d="M12 118A86 86 0 0 1 18.500 85Q98 118 177.500 85A86 86 0 0 1 177.500 151Q98 184 18.500 151A86 86 0 0 1 12 118Z" fill="#f07a2c" opacity=".3"/>
    ${spin(56, 62, 5, WHITE, 46)}${spin(118, 86, 8, '#c9402e', 60)}${spin(174, 62, 5, WHITE, 46)}
    ${[[58, 'きた', 'やく 36にち', '#4f7fa8'], [118, 'まんなか', 'やく 25にち', '#c9402e'], [178, 'みなみ', 'やく 36にち', '#4f7fa8']].map(([y, a, b, c]) => `<rect x="208" y="${y - 24}" width="104" height="48" rx="12" fill="${WHITE}"/><path d="M208 ${y - 2}V${y - 12}A12 12 0 0 1 220 ${y - 24}H300A12 12 0 0 1 312 ${y - 12}V${y - 2}Z" fill="${c}"/><g class="lb">${T(260, y - 8, a, 13, WHITE, 'middle', 700)}${T(260, y + 16, b, 14, INK, 'middle', 700)}</g>`).join('')}
    ${cap(236, '#8a4f34', 'ばしょで まわる はやさが ちがう')}`);

  // ---------- おんどと いろ ----------
  add('tyo-hot-color', '320 270', 'あつい ものほど あおじろく、ぬるい ものほど あかく ひかる。たいようは きいろっぽい しろ', `${back('x-tyo-hot-color-s', 270, [[0, '#17223f'], [1, '#33476e']])}${stars(320, 150, 46)}
    <defs><linearGradient id="x-tyo-hot-color-g"><stop offset="0" stop-color="#d9503c"/><stop offset=".33" stop-color="#ee9a4a"/><stop offset=".66" stop-color="#fff3c4"/><stop offset="1" stop-color="#a9ccf4"/></linearGradient></defs>
    <path d="M22 40H276V30L304 47L276 64V54H22Q15 47 22 40Z" fill="url(#x-tyo-hot-color-g)"/><g class="lb">${T(160, 52, 'あつく なる', 14, INK, 'middle', 700)}</g>
    ${[[44, '#d9503c', '#f0846c', '#a83a30'], [121, '#ee9a4a', '#fbc27e', '#cf7430'], [198, '#fff3c4', '#fffdf2', '#f0dc9a'], [275, '#b4d3f6', '#eaf4ff', '#86aee0']].map(([x, c, l, d], i) => `<circle cx="${x}" cy="120" r="37" fill="${c}" opacity=".16"/><circle cx="${x}" cy="120" r="31" fill="${c}" opacity=".3"/><defs><radialGradient id="x-tyo-hot-color-${i}" cx=".36" cy=".32" r=".78"><stop offset="0" stop-color="${l}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs><circle cx="${x}" cy="120" r="25" fill="url(#x-tyo-hot-color-${i})"/>`).join('')}
    <g class="lb">${T(44, 178, 'あか', 14.5, '#f6a08a', 'middle', 700)}${T(44, 200, 'ぬるい', 13, WHITE)}${T(121, 178, 'だいだい', 14.5, '#fbc27e', 'middle', 700)}${T(198, 178, 'きいろっぽい', 13, '#fff3c4', 'middle', 700)}${T(198, 200, 'しろ（たいよう）', 13, '#fff3c4', 'middle', 700)}${T(280, 178, 'あおじろ', 14.5, '#cfe2fa', 'middle', 700)}${T(280, 200, 'あつい', 13, WHITE)}</g>
    ${cap(226, '#4a5f8c', 'おんどで ひかりの いろが かわる')}`);
})();
