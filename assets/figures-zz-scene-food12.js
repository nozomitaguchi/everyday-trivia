// 場面の図：おこめの つぶ・でんぷん・しゅるい（rice-basics / rice-types の説明図）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // おこめの 1つぶ（よこ 44、たて 26 が もと）。はいがは ひだりはし
  const BODY = 'M-22 1C-22 -9 -10 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-12 13 -22 10 -22 1Z', LOW = 'M-22 1C-22 10 -12 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-10 8 -18 6 -22 1Z';
  const CUT = 'M-20 -3C-18 -10 -9 -13 1 -13C13 -13 22 -8 22 0C22 9 12 13 0 13C-6 13 -10 12.500 -13 11.500C-12 6 -15 0 -20 -3Z', CUTLOW = 'M-13 11.500C-10 12.500 -6 13 0 13C12 13 22 9 22 0C17 6 9 8 0 8C-6 8 -10 7.500 -13 7Z';
  const GERM = `<path d="M-22 1C-22 7 -18 10.500 -13 11.700C-10 6 -13 -1 -21.500 -3Z" fill="#e8b84a"/><path d="M-20 1Q-15.500 3 -15 8" stroke="#f7dc8e" stroke-width="1.500" fill="none" stroke-linecap="round"/>`;
  const shine = (c, w = 2.2) => `<path d="M-13 -7Q-4 -10.500 8 -8.500" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const KIND = {
    momi: `<path d="M-25 1C-22 -9 -10 -15 2 -15C14 -15 23 -8 29 -1C24 10 13 15 1 15C-11 15 -22 10 -25 1Z" fill="#dcb65c"/><path d="M-25 1C-22 10 -11 15 1 15C13 15 24 10 29 -1C20 6 10 9 0 9C-10 9 -19 6 -25 1Z" fill="#bd9440"/><path d="M-19 -3Q2 -12 23 -3M-20 3Q2 9 23 2" stroke="#a87f34" stroke-width="1.100" fill="none" stroke-linecap="round"/>${shine('#efd792')}`,
    gen: `<path d="${BODY}" fill="#c0905a"/><path d="${LOW}" fill="#a06a3a"/>${shine('#dcb688')}${GERM}`,
    haiga: `<path d="${BODY}" fill="#fbf8ec"/><path d="${LOW}" fill="#e2dac2"/>${GERM}`,
    white: `<path d="${CUT}" fill="#fbf8ec"/><path d="${CUTLOW}" fill="#e2dac2"/>`
  };
  const grain = (k, x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${KIND[k]}</g>`;
  // こまかい つぶ：みじかい まるい せん。色ごとに 1本の path に まとめる
  const TONE = { gen: ['#c0905a', '#a8743f', '#d3a873'], white: ['#fffdf8', '#e9e2cc', '#f5efdf'], momi: ['#dcb65c', '#bd9440', '#e9c877'] };
  const strokes = (pts, cols, l, w) => cols.map((c, i) => `<path d="${pts.filter((_, j) => j % cols.length === i).map(([x, y, a]) => `M${f1(x)} ${f1(y)}l${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  // やま もり
  const heap = (cx, cy, w, h, n, k, l = 4, sw = 3.4) => { const r = rnd(97 + n + w); const pts = Array.from({ length: n }, () => { const u = r() * 1.76 - .88; return [cx + u * w, cy - 2 - r() * (h - 5) * Math.sqrt(1 - u * u), r() * 3]; }); return `<path d="M${cx - w} ${cy}C${cx - w * .9} ${cy - h * .8} ${cx - w * .45} ${cy - h} ${cx} ${cy - h}S${cx + w * .9} ${cy - h * .8} ${cx + w} ${cy}Z" fill="${TONE[k][1]}"/>${strokes(pts, TONE[k], l, sw)}`; };
  // しかくい いれもの いっぱい
  const fill = (x, y, w, h, n, cols, l = 4, sw = 3.4, seed = 31) => { const r = rnd(seed + n); return strokes(Array.from({ length: n }, () => [x + 3 + r() * (w - 8), y + 3 + r() * (h - 6), r() * 1.2 - .6]), cols, l, sw); };
  const bowl = (x, y, s = 1, c = ['#6a98bd', '#4f7fa8', '#cde2e8']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 26H12L10 33H-10Z" fill="${c[1]}"/><path d="M-36 0H36C34 18 22 28 10 29H-10C-22 28 -34 18 -36 0Z" fill="${c[0]}"/><path d="M14 0H36C34 18 22 28 10 29H4C12 22 15 12 14 0Z" fill="${c[1]}"/><path d="M-36 0H36L35 5H-35Z" fill="${c[2]}"/></g>`;
  const steam = (x, y, c = WHITE) => `<path d="M${x} ${y}c-6 -8 6 -12 0 -20M${x + 18} ${y}c-6 -8 6 -12 0 -20" stroke="${c}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>`;
  // きの つくえ
  const table = (h, y, wall, top = '#d8bd97', line = '#c9a97e') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${top}"/><rect y="${y}" width="320" height="4" fill="#ead5b3"/><path d="M0 ${y + 22}H130M170 ${y + 22}H320M40 ${y + 44}H260" stroke="${line}" stroke-width="1.500"/>`;
  // ブドウとうの たま
  const beads = (pts, c, d, w = 13) => { const p = pts.map(([x, y]) => `M${f1(x)} ${f1(y)}h.1`).join(''), q = pts.map(([x, y]) => `M${f1(x - w * .16)} ${f1(y - w * .18)}h.1`).join(''); return `<path d="${p}" stroke="${d}" stroke-width="${w}" stroke-linecap="round"/><path d="${pts.map(([x, y]) => `M${f1(x - w * .05)} ${f1(y - w * .06)}h.1`).join('')}" stroke="${c}" stroke-width="${f1(w * .84)}" stroke-linecap="round"/><path d="${q}" stroke="#fff6d6" stroke-width="${f1(w * .28)}" stroke-linecap="round"/>`; };
  const chain = (x, y, dx, dy, n) => Array.from({ length: n }, (_, i) => [x + dx * i, y + dy * i]);
  const link = (p, w = 3, c = '#8a7a69') => `<path d="M${p.map(q => q.map(f1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const YEL = ['#efc95f', '#cf9f35'], ORG = ['#e8a76e', '#c97f3e'];

  // もみ → げんまい：のうかの にわ、むしろの うえ
  add('rice-husk', '320 212', 'もみから かたい もみがらを とる「もみすり」を すると、ちゃいろい げんまいに なる', `
    ${bg(212, '#dcebee')}${cloud(150, 26, .8)}<path d="M0 54Q70 30 150 50T320 44V80H0Z" fill="#a9c79a"/><rect y="66" width="320" height="22" fill="#dcc47e"/><path d="M0 70H320M0 77H320" stroke="#cbb56a" stroke-width="3" stroke-dasharray="5 4"/>
    <rect y="86" width="320" height="126" fill="#c4a67c"/><path d="M18 96H302L318 200H2Z" fill="#e6d09a"/><path d="M15 115H305M12 134H308M9 153H311M6 172H314M3 191H317" stroke="#d3b877" stroke-width="2"/><path d="M18 96H302L303 101H17Z" fill="#a98a5c"/>
    ${shadow(72, 153, 48, 8)}${grain('momi', 68, 127, 1.8, -4)}
    ${arrow(172, 127, 90, 34, '#c97f3e', 9)}
    ${shadow(248, 149, 44, 8)}${grain('gen', 248, 124, 1.8, -4)}
    <g transform="translate(182 176) rotate(-8)"><path d="M-30 0C-22 16 18 17 32 -2C18 -8 -16 -8 -30 0Z" fill="#bd9440"/><path d="M-30 0C-16 -8 18 -8 32 -2C18 6 -16 7 -30 0Z" fill="#f0dca4"/></g>
    <g transform="translate(248 184) rotate(10)"><path d="M-28 0C-20 -17 18 -17 31 1C16 8 -14 8 -28 0Z" fill="#dcb65c"/><path d="M-20 -5Q2 -13 23 -3M-22 0Q2 -4 26 1" stroke="#a87f34" stroke-width="1.500" fill="none"/></g>
    ${tag(68, 172, 'もみ', null, null, 13)}${tag(154, 104, 'もみすり', null, null, 13)}${tag(248, 84, 'げんまい', null, null, 13)}${tag(112, 194, 'もみがら', 164, 180)}`);

  // いね → おこめ と わら（なっとう）
  {
    const stem = (x, y, l, b) => `<path d="M${x} ${y}Q${x + b * .1} ${y - l * .6} ${x + b * .4} ${y - l}Q${x + b * .8} ${y - l - 14} ${x + b * 1.5} ${y - l + 14}" stroke="#c9a653" stroke-width="3.500" fill="none" stroke-linecap="round"/>${strokes(Array.from({ length: 11 }, (_, i) => { const t = i / 10; return [x + b * (.55 + t * .95) + (i % 2 ? 3 : -4), y - l - 6 + t * t * 34 + (i % 2) * 3, 1.2]; }), ['#dcb65c', '#bd9440'], 6, 5.5)}`;
    add('rice-natto-straw', '320 226', 'いねの ほからは おこめ、のこった わらには なっとうきんが すんで いる', `
      ${bg(226, '#dcebee')}${sun(292, 30, 12)}${cloud(188, 30, .8)}<path d="M0 78Q60 52 150 70T320 62V120H0Z" fill="#a9c79a"/>
      <rect y="98" width="320" height="128" fill="#dcc47e"/><path d="M0 102H320M4 110H320M0 118H320" stroke="#c9ad5c" stroke-width="4" stroke-dasharray="4 5"/>
      <path d="M0 192Q160 180 320 192V226H0Z" fill="#a8865e"/>
      ${stem(52, 200, 104, -26)}${stem(58, 202, 116, 20)}${stem(66, 202, 96, 34)}<path d="M48 200Q42 150 22 136M66 202Q76 160 98 150" stroke="#b5a14f" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M124 164L62 160L133 132Z" fill="${WHITE}" opacity=".6"/><circle cx="152" cy="142" r="31" fill="#8a6449"/><circle cx="152" cy="142" r="27" fill="#ecd9a0"/><path d="M127 133H177M125 146H179M131 158H173" stroke="#d9bd74" stroke-width="5"/>
      ${strokes([[137, 136, .5], [153, 130, -.4], [163, 142, .9], [142, 150, -.6], [156, 157, .2], [134, 146, 1.3]], ['#7a9f6a'], 7, 5)}
      ${arrow(204, 150, 90, 14, '#c97f3e', 7)}
      ${shadow(262, 194, 48, 7)}<path d="M212 164C206 154 204 146 206 140L216 150L220 138L227 154C246 146 278 146 296 154L304 138L307 150L317 142C318 152 312 160 306 166C306 186 288 196 261 196S216 186 212 164Z" fill="#dcb65c"/>
      <path d="M212 164C218 186 240 188 261 188S302 186 306 166C306 186 288 196 261 196S216 186 212 164Z" fill="#bd9440"/><path d="M226 162C240 150 282 150 296 162C284 176 238 176 226 162Z" fill="#7d5a35"/>
      ${strokes([[236, 162, .3], [246, 158, 0], [256, 156, .2], [267, 157, 0], [278, 159, .3], [286, 163, 0], [244, 167, 0], [254, 165, .4], [264, 166, 0], [275, 167, -.2]], ['#c08a4e', '#d3a267'], 2.5, 8)}<path d="M240 164Q250 160 260 165T284 163" stroke="#f3e6c8" stroke-width="1.200" fill="none"/>
      <path d="M222 178Q230 186 238 190M284 190Q294 186 300 178" stroke="#efd792" stroke-width="2" fill="none"/>
      ${tag(124, 64, 'おこめ', 87, 95)}${tag(98, 188, 'わら', 60, 176)}${tag(34, 212, 'いね', null, null, 12)}${tag(170, 98, 'なっとうきん', 157, 131)}${tag(222, 212, 'わらで つつむと なっとう', null, null, 12)}`);
  }

  // ぬかそう：むしめがねで みる 3まいの かわ
  {
    const ring = (y, c) => `<path d="M100 ${y}Q172 ${y - 26} 244 ${y}V190H100Z" fill="${c}"/>`;
    add('rice-bran-layers', '320 226', 'げんまいの ちゃいろい かわ（ぬかそう）は、かひ、しゅひ、こふんそうの 3まいが かさなって いる', `
      ${bg(226, '#c98f6a')}<path d="M0 52H320M0 112H320M0 172H320" stroke="#b87e5a" stroke-width="2"/>
      <path d="M-8 178C40 160 100 176 176 240H-8Z" fill="#e6d3b4"/>
      ${shadow(52, 128, 42, 9)}${grain('gen', 50, 104, 1.6, -8)}<circle cx="68" cy="86" r="9" fill="none" stroke="${WHITE}" stroke-width="2"/><path d="M71 77L148 30L118 142Z" fill="${WHITE}" opacity=".3"/>
      <path d="M212 158L254 208" stroke="#7a4f34" stroke-width="17" stroke-linecap="round"/><path d="M211 154L250 201" stroke="#9c6a48" stroke-width="7" stroke-linecap="round"/>
      <circle cx="172" cy="102" r="75" fill="#5d6c75"/><circle cx="172" cy="100" r="72" fill="#9fb0b8"/><clipPath id="rice-bran-layers-a"><circle cx="172" cy="101" r="66"/></clipPath>
      <g clip-path="url(#rice-bran-layers-a)"><rect x="100" y="30" width="144" height="140" fill="#dcebee"/>${ring(72, '#8f5a2e')}${ring(91, '#b87f48')}${ring(110, '#dcc08c')}${ring(129, '#fbf8ec')}
      ${fill(112, 130, 124, 38, 24, ['#ece5d0'], .1, 9)}<path d="M100 72Q172 46 244 72" stroke="#ab7443" stroke-width="3" fill="none"/></g>
      <path d="M118 74Q132 48 158 42" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
      ${tag(285, 38, 'かひ', 206, 74)}${tag(285, 78, 'しゅひ', 210, 93)}${tag(279, 138, 'こふんそう', 200, 109, 11.5)}${T(168, 146, 'はいにゅう', 13)}
      ${tag(50, 150, 'げんまい', null, null, 12)}${tag(98, 208, 'ぬかは おもさの 5〜6%', null, null, 12)}`);
  }

  // はいが：めと ねに なる
  add('rice-germ', '320 226', 'つぶの はしの ちいさな ふくらみが はいが。めと ねに なる ところで、げんまいの おもさの 2〜3%', `
    ${bg(226, '#dcebee')}${sun(286, 32, 13)}${cloud(214, 28, .8)}<path d="M0 84Q90 58 180 80T320 70V140H0Z" fill="#a9c79a"/>
    <path d="M0 122Q80 116 160 122T320 118V226H0Z" fill="#a8865e"/><path d="M0 122Q80 116 160 122T320 118V127Q240 125 160 130T0 131Z" fill="#8f6f4a"/><path d="M0 178Q160 166 320 178V226H0Z" fill="#967551"/>
    ${[[24, 158], [160, 186], [292, 160], [30, 194], [270, 186]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.500" fill="#c2a27a"/>`).join('')}
    <path d="M122 118C106 130 100 146 104 162S96 184 88 194M103 150C94 152 88 158 84 166M104 164C112 168 116 174 118 182" stroke="#f3ead4" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${grain('gen', 194, 108, 3.3)}
    <path d="M124 112C112 104 106 92 106 74" stroke="#8fbf6a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M106 80C94 66 94 46 104 30C112 46 114 64 110 80Z" fill="#7fae5c"/><path d="M106 80C102 62 102 46 104 30C112 46 114 64 110 80Z" fill="#5f9f5f"/>
    ${tag(56, 52, 'め', 101, 58, 14)}${tag(46, 146, 'ね', 101, 148, 14)}${tag(182, 164, 'はいが', 138, 124, 14)}${tag(170, 208, 'はいがは、めと ねに なる（2〜3%）', null, null, 13)}`);

  // ぬかと はいがを けずる：せいまいき
  add('rice-endosperm', '320 240', 'げんまいの ぬかと はいがを けずると、はいにゅうだけが のこって、しろい おこめに なる', `
    ${table(240, 104, '#dfe9dc')}<rect x="14" y="18" width="70" height="44" rx="3" fill="${WHITE}"/><rect x="18" y="22" width="62" height="36" fill="#bcdbe6"/><path d="M49 22V58" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(162, 200, 56, 8)}
    ${heap(160, 56, 34, 18, 34, 'gen')}<path d="M118 54H202L184 88H136Z" fill="#b7bdbf"/><path d="M172 54H202L184 88H170Z" fill="#8d9ca4"/><rect x="115" y="51" width="90" height="6" rx="3" fill="#dfe6e8"/>
    <rect x="120" y="86" width="80" height="112" rx="8" fill="#c9634e"/><path d="M178 86H192Q200 86 200 94V190Q200 198 192 198H178Z" fill="#a84c39"/><rect x="126" y="92" width="46" height="4" rx="2" fill="#e09a8a"/>
    <circle cx="154" cy="122" r="20" fill="#f3e6d6"/>${grain('white', 154, 122, .72)}<path d="M138 118C140 109 148 106 156 107" stroke="#a8743f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M167 134A18 18 0 0 1 143 136" stroke="#c97f3e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M137 131L146 131L141 140Z" fill="#c97f3e"/>
    <rect x="128" y="158" width="52" height="36" rx="3" fill="#7d3a2d"/><path d="M132 190C136 170 148 166 156 167S174 172 176 190Z" fill="#a8743f"/>${fill(138, 172, 32, 18, 26, ['#c08a52', '#e8b84a', '#8f5a2e'], .1, 3.500)}
    ${shadow(56, 142, 34, 5)}${grain('gen', 56, 116, 1.45, -4)}${next(98, 116)}
    ${next(212, 116)}${shadow(266, 142, 34, 5)}${grain('white', 266, 116, 1.45, -4)}
    ${tag(56, 82, 'げんまい', null, null, 13)}${tag(238, 66, 'けずる', 176, 112, 13)}${tag(266, 160, 'しろい おこめ', null, null, 13)}${T(266, 187, '（はいにゅう）', 13)}${tag(70, 206, 'ぬかと はいが', 146, 184, 12)}`);

  // げんまいの おもさの うちわけ：280 の はばの ますを わける
  {
    const X = 20, W = 280, a = W * .915, b = W * .055, c = W * .03, y = 92, h = 50;
    add('rice-brown-share', '320 212', 'げんまいの おもさの うち、はいにゅうが 91〜92%、ぬかそうが 5〜6%、はいがが 2〜3%', `
      ${table(212, 78, '#efdccb')}${shadow(160, 152, 152, 7)}
      ${heap(160, 66, 30, 17, 34, 'gen')}${bowl(160, 65, .9, ['#5f9f7f', '#4b8467', '#cfe3cf'])}
      <rect x="12" y="84" width="296" height="66" rx="4" fill="#b0835a"/><rect x="12" y="84" width="296" height="5" rx="2" fill="#cda476"/><rect x="12" y="144" width="296" height="6" rx="2" fill="#8f6643"/>
      <rect x="${X}" y="${y}" width="${a}" height="${h}" fill="#f1ebda"/>${fill(X, y, a, h, 230, ['#fffdf8', '#e6dec7', '#f8f3e5'], 5, 4)}
      <rect x="${f1(X + a)}" y="${y}" width="${f1(b)}" height="${h}" fill="#a06a3a"/>${fill(X + a - 1, y, b + 2, h, 36, ['#8f5a2e', '#c08a52'], .1, 3)}
      <rect x="${f1(X + a + b)}" y="${y}" width="${f1(c)}" height="${h}" fill="#e8b84a"/>${fill(X + a + b - 1, y, c + 3, h, 12, ['#f7dc8e', '#cf9f35'], .1, 3)}
      <path d="M${f1(X + a)} ${y}v${h}M${f1(X + a + b)} ${y}v${h}" stroke="#6b4a35" stroke-width="1"/>
      ${tag(62, 54, 'げんまいの おもさ', null, null, 12)}${tag(136, 117, 'はいにゅう 91〜92%', null, null, 14)}${tag(156, 186, 'ぬか 5〜6%', f1(X + a + b / 2), 130)}${tag(264, 186, 'はいが 2〜3%', f1(X + a + b + c / 2), 130)}`);
  }

  // しろい おこめの でんぷん
  {
    const X = 22, W = 276, a = W * .756, p = chain(38, 176, 27.2, 0, 10).map(([x, y], i) => [x, y + (i % 2 ? -5 : 5)]);
    add('rice-starch-share', '320 246', 'たく まえの しろい おこめ 100グラムの うち 75.6グラムが からだの エネルギーに なる たんすいかぶつで、その ほとんどが でんぷん。でんぷんは ブドウとうが たくさん つながった もの', `
      ${bg(246, '#a9c0c9')}<rect y="100" width="320" height="146" fill="#c98f6a"/><rect y="100" width="320" height="4" fill="#dcae8c"/>
      ${shadow(160, 106, 146, 6)}<rect x="16" y="40" width="288" height="64" rx="6" fill="#dff0f5"/><rect x="${X}" y="46" width="${f1(a)}" height="52" fill="#f1ebda"/>${fill(X, 46, a, 52, 190, ['#fffdf8', '#e6dec7', '#f8f3e5'], 5, 4)}
      <rect x="${f1(X + a)}" y="46" width="${f1(W - a)}" height="52" fill="#c3b9a6"/>${fill(X + a, 46, W - a, 52, 60, ['#d8d0bf', '#b3a890'], 5, 4, 53)}<path d="M${f1(X + a)} 42V102" stroke="#5d6c75" stroke-width="2.500"/><rect x="12" y="36" width="296" height="6" rx="3" fill="${WHITE}"/><path d="M22 50V94" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <path d="M112 90L22 146H300L122 90Z" fill="#fff1c9" opacity=".45"/><rect x="14" y="140" width="292" height="70" rx="14" fill="#fbeecb"/><rect x="14" y="196" width="292" height="14" rx="7" fill="#efdcab"/>
      ${link(p, 4)}<path d="M15 172L38 181M283 171L305 180" stroke="#8a7a69" stroke-width="4"/>${beads(p, YEL[0], YEL[1], 22)}
      ${tag(160, 19, 'たく まえの しろい おこめ 100グラム', null, null, 13)}${tag(122, 72, 'たんすいかぶつ 75.6グラム', null, null, 12.5)}${tag(265, 72, 'ほか', null, null, 12.5)}
      ${tag(74, 228, 'ブドウとう', p[2][0], p[2][1] + 4, 12.5)}${tag(212, 228, 'つながると でんぷん', null, null, 12.5)}`);
  }

  // ビタミン ビーワン：つつの たかさで くらべる（0.41 → 123、0.08 → 24）
  {
    const tube = (x, h) => { const y = 176 - h; return `<rect x="${x - 17}" y="44" width="34" height="136" rx="8" fill="${WHITE}" opacity=".6"/><rect x="${x - 13}" y="${y}" width="26" height="${h}" rx="3" fill="#e5b844"/><path d="M${x + 5} ${y}h5q3 0 3 3v${h - 6}q0 3 -3 3h-5z" fill="#c99a30"/><rect x="${x - 13}" y="${y}" width="26" height="5" rx="2.500" fill="#f7dc8e"/>${fill(x - 11, y + 5, 20, h - 6, Math.round(h / 6), ['#f7dc8e'], .1, 4)}<rect x="${x - 21}" y="176" width="42" height="7" rx="3" fill="#5d6c75"/>`; };
    add('rice-b1', '320 240', 'ビタミンビーワンは、げんまいの 0.41ミリグラムが、しろい おこめでは 0.08ミリグラム。やく 5ぶんの1に なる', `
      ${table(240, 162, '#cfe0dd')}
      ${shadow(66, 196, 44, 6)}${heap(60, 164, 34, 22, 44, 'gen')}${bowl(60, 163, 1.05, ['#c9634e', '#a84c39', '#e3a595'])}
      ${shadow(130, 183, 26, 4)}${tube(130, 123)}
      ${shadow(218, 196, 44, 6)}${heap(214, 164, 34, 22, 44, 'white')}${bowl(214, 163, 1.05)}
      ${shadow(284, 183, 26, 4)}${tube(284, 24)}
      ${T(160, 24, 'ビタミン ビーワン（100グラムあたり）', 13.5)}
      ${tag(60, 126, 'げんまい', null, null, 12)}${tag(212, 126, 'しろい おこめ', null, null, 12)}
      ${T(62, 66, '0.41ミリグラム', 13)}${T(216, 106, '0.08ミリグラム', 13)}${T(216, 84, 'やく 5ぶんの1', 13, '#b8503c', 'middle', 700)}
      ${T(160, 223, 'はいがと ぬかに おおいので、けずると へる', 13)}`);
  }

  // 1かぶの ほと もみ：ほ 23ぼん、みぎの ほは もみ 76つぶ
  {
    let st = '', ear = ['', ''];
    for (let i = 0; i < 23; i++) { const k = i - 11, tx = 78 + k * 4.6, ty = 74 + Math.abs(k) * 2.6 + (i % 3) * 9, d = k < 0 || (k === 0) ? -1 : 1; st += `M${f1(78 + k * .9)} 196Q${f1(78 + k * 1.6)} ${f1(ty + 50)} ${f1(tx)} ${ty}`; ear[i % 2] += `M${f1(tx)} ${ty}q${3 * d} -9 ${8 * d} -4q${5 * d} 5 ${6 * d} 24`; }
    const P = t => { const a = [212, 176], b = [196, 30], c = [262, 22], e = [288, 124], u = 1 - t; return [0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * e[j]); };
    const gr = Array.from({ length: 76 }, (_, i) => { const t = .34 + Math.floor(i / 4) / 18 * .66, [x, y] = P(t), [x2, y2] = P(t + .01), an = Math.atan2(y2 - y, x2 - x), o = [-11, -4, 4, 11][i % 4]; return [x - Math.sin(an) * o, y + Math.cos(an) * o, an + (o > 0 ? .35 : -.35)]; });
    add('rice-plant-count', '320 262', 'いね 1かぶに ほが 23ぼんくらい、1ぽんの ほに もみが 76つぶくらい。1かぶで 1700つぶあまり', `
      ${bg(262, '#dcebee')}<path d="M0 108Q70 80 150 100T320 92V150H0Z" fill="#a9c79a"/><rect y="126" width="320" height="136" fill="#dcc47e"/><path d="M0 131H320M3 140H320M0 150H320" stroke="#c9ad5c" stroke-width="5" stroke-dasharray="4 5"/>
      <path d="M0 176Q160 166 320 176V262H0Z" fill="#a8865e"/><path d="M0 224H320V262H0Z" fill="#8f6f4a"/>${shadow(78, 197, 40, 6)}
      <path d="M72 194Q50 140 24 126M84 194Q104 142 132 128M78 194Q70 130 52 104" stroke="#8fae5c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${st}" stroke="#7da35c" stroke-width="2" fill="none"/>
      <path d="${ear[0]}" stroke="#bd9440" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 4.500"/><path d="${ear[1]}" stroke="#dcb65c" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 4.500"/>
      <path d="M138 90L200 40V170Z" fill="${WHITE}" opacity=".45"/><circle cx="244" cy="106" r="70" fill="#8fb583"/><circle cx="244" cy="106" r="66" fill="#f8efdc"/>
      <clipPath id="rice-plant-count-a"><circle cx="244" cy="106" r="66"/></clipPath><g clip-path="url(#rice-plant-count-a)"><path d="M212 176C196 30 262 22 288 124" stroke="#7da35c" stroke-width="3.500" fill="none"/></g>${strokes(gr, ['#dcb65c', '#bd9440', '#e9c877'], 4.5, 4.600)}
      ${tag(72, 34, 'ほ 23ぼんくらい', 73, 72, 12.5)}${tag(244, 18, 'もみ 76つぶくらい', 247, 58, 12.5)}${tag(78, 212, 'いね 1かぶ', null, null, 12.5)}
      ${T(160, 248, 'ほ 23 × もみ 76 ＝ 1700つぶ あまり', 14.5, WHITE, 'middle', 700)}`);
  }

  // おちゃわん 1ぱいの つぶ：はかる → たく → よそう
  add('rice-bowl-grains', '320 222', 'おこめ やく 65グラムを たくと、ごはん やく 150グラム。おちゃわん 1ぱいに、つぶが やく 3250つぶ', `
    ${table(222, 128, '#f3e0cf')}<path d="M0 34H320" stroke="#e6cdb6" stroke-width="2"/>
    ${shadow(54, 164, 40, 6)}${heap(54, 126, 27, 14, 28, 'white')}<path d="M24 124H84L80 162H28Z" fill="#dff0f5" opacity=".8"/><path d="M27 128H81L78 159H30Z" fill="#ece5d0"/>${fill(30, 128, 48, 30, 60, TONE.white)}<path d="M70 124H84L80 162H67Z" fill="#a9c6d2" opacity=".5"/><rect x="22" y="121" width="64" height="4" rx="2" fill="${WHITE}"/>
    ${next(98, 142)}
    ${shadow(155, 166, 44, 6)}<rect x="116" y="102" width="78" height="62" rx="14" fill="#5d6c75"/><path d="M168 102H180Q194 102 194 116V150Q194 164 180 164H168Z" fill="#4a5860"/><path d="M116 116C116 92 194 92 194 116Z" fill="#8d9ca4"/><rect x="116" y="114" width="78" height="4" fill="#38444a"/><rect x="138" y="126" width="34" height="22" rx="4" fill="#cfe3ea"/><circle cx="148" cy="137" r="4" fill="#c9634e"/><path d="M157 134h10M157 140h7" stroke="#5d6c75" stroke-width="2"/>
    ${next(203, 142)}
    ${shadow(262, 172, 46, 6)}${steam(253, 84)}${heap(262, 134, 40, 38, 74, 'white', 5, 4.200)}${bowl(262, 132, 1.22)}
    ${tag(62, 188, 'おこめ 65グラム', null, null, 12)}${tag(155, 78, 'たく', null, null, 13)}${tag(252, 188, 'ごはん 150グラム', null, null, 12)}${tag(253, 38, 'やく 3250つぶ', 262, 104, 13)}`);

  // 1ねんに たべる おこめ：ふくろ 1つ＝10キロ
  {
    const U = 19, one = `<path d="M2 3Q9.500 6 17 3L18.500 33Q9.500 36 .5 33Z" fill="#e9d6b0"/><path d="M12 4.500L17 3L18.500 33L13 34.700Z" fill="#cdb486"/><path d="M4 1H15L13 5H6Z" fill="#c9634e"/><rect x="4.500" y="15" width="7.500" height="9" rx="1" fill="#c9634e"/>`;
    const row = (id, x, y, kg) => `<clipPath id="rice-consumption-${id}"><rect x="${x}" y="${y}" width="${f1(kg / 10 * U)}" height="38"/></clipPath><g clip-path="url(#rice-consumption-${id})">${Array.from({ length: Math.ceil(kg / 10) }, (_, i) => `<g transform="translate(${x + i * U} ${y})">${one}</g>`).join('')}</g>`;
    const bw = (x, y, id = '') => `${id ? `<clipPath id="rice-consumption-${id}"><rect x="${x - 14}" y="${y - 20}" width="14" height="36"/></clipPath><g clip-path="url(#rice-consumption-${id})">` : ''}<path d="M${x - 10} ${y}C${x - 9} ${y - 12} ${x + 9} ${y - 12} ${x + 10} ${y}Z" fill="#fffdf8"/>${bowl(x, y - 1, .34)}${id ? '</g>' : ''}`;
    const shelf = y => `<rect y="${y}" width="320" height="8" fill="#b0835a"/><rect y="${y}" width="320" height="2.500" fill="#d0a87a"/><rect y="${y + 8}" width="320" height="5" fill="#2a2924" opacity=".1"/>`;
    add('rice-consumption', '320 250', 'にほんじん 1にんが 1ねんに たべる おこめは、1962ねんどは 118.3キロ、2016ねんどは 54.4キロ。はんぶんより すくなく なった', `
      ${bg(250, '#cdd9cf')}<rect width="320" height="38" fill="#b7c8bb"/>
      ${row('a', 60, 62, 118.3)}${shelf(97)}${row('b', 60, 166, 54.4)}${shelf(201)}
      ${T(160, 24, '1にんが 1ねんに たべる おこめ', 14)}
      ${T(30, 84, '1962', 15, '', 'middle', 700)}${T(30, 188, '2016', 15, '', 'middle', 700)}
      ${tag(124, 51, '118.3キロ', null, null, 13)}${tag(214, 184, '54.4キロ', null, null, 13)}
      ${T(12, 131, '1にち やく', 12, '', 'start')}${[90, 120, 150, 180, 210].map(x => bw(x, 126)).join('')}${T(272, 131, 'やく 5はい', 12)}
      ${T(12, 235, '1にち やく', 12, '', 'start')}${[90, 120].map(x => bw(x, 230)).join('')}${bw(150, 230, 'c')}${T(272, 235, 'やく 2.5はい', 12)}`);
  }

  // うりば：3つの ふくろ
  {
    const bag = (x, k, c, d) => `${shadow(x, 166, 46, 5)}<path d="M${x - 42} 56Q${x} 62 ${x + 42} 56L${x + 45} 160Q${x} 170 ${x - 45} 160Z" fill="${c}"/><path d="M${x + 30} 58L${x + 42} 56L${x + 45} 160L${x + 31} 163Z" fill="${d}"/><path d="M${x - 42} 48H${x + 42}V57Q${x} 63 ${x - 42} 57Z" fill="${d}"/><rect x="${x - 36}" y="72" width="70" height="62" rx="8" fill="#a5b7a4"/>${[[-17, 86, -14], [15, 84, 10], [-14, 105, 12], [17, 104, -16], [0, 122, 4]].map(([a, y, r]) => grain(k, x + a, y, .68, r)).join('')}<path d="M${x - 30} 80V110" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    add('rice-look-polish', '320 222', 'うりばで、げんまい、はいがせいまい、せいはくまいの ふくろを ならべて、つぶの いろを くらべる。はいがせいまいは つぶの はしに はいがが ついて いる', `
      ${bg(222, '#e9dfcb')}<rect y="32" width="320" height="160" fill="#d6c7a8"/><g transform="translate(0 18)"><rect y="164" width="320" height="13" fill="#b0835a"/><rect y="164" width="320" height="3" fill="#d0a87a"/><rect y="177" width="320" height="49" fill="#c4a67c"/>
      ${bag(56, 'gen', '#c9634e', '#a84c39')}${bag(160, 'haiga', '#e0b04a', '#c08f30')}${bag(264, 'white', '#6a98bd', '#4f7fa8')}</g>
      ${T(160, 21, 'つぶの いろを くらべる', 14)}
      ${tag(56, 168, 'げんまい', null, null, 12)}${tag(160, 168, 'はいがせいまい', null, null, 11.5)}${tag(264, 168, 'せいはくまい', null, null, 11.5)}
      ${tag(160, 48, 'はしに はいがは ある？', 131, 110, 13)}`);
  }

  // でんぷんの 2つの かたち
  const starchBg = (h, c, d) => { const r = rnd(h); return `${bg(h, c)}<path d="${Array.from({ length: 30 }, () => `M${f1(r() * 320)} ${f1(r() * h)}h.1`).join('')}" stroke="${d}" stroke-width="34" stroke-linecap="round"/>`; };
  const src = (x, y, s = 1.1) => `<circle cx="${x}" cy="${y}" r="32" fill="#8a6449"/><circle cx="${x}" cy="${y}" r="28" fill="#c98f6a"/>${shadow(x, y + 15, 24, 4, .2)}${grain('white', x, y, s, -8)}`;
  {
    const p = chain(16, 74, 18, 0, 17);
    add('rice-amylose', '320 184', 'アミロースは、ブドウとうが まっすぐ ながい くさりのように つながった もの', `
      ${starchBg(184, '#bcd3d6', '#b1cacf')}<path d="M40 122L4 86H316L58 122Z" fill="${WHITE}" opacity=".4"/>
      <path d="M0 87H320" stroke="#2a2924" stroke-width="9" opacity=".1"/>${link([[0, 74], [320, 74]], 5)}${beads(p, YEL[0], YEL[1], 16)}
      ${src(48, 142)}${tag(238, 36, 'ブドウとう', p[11][0], 74, 12.5)}${tag(196, 128, 'アミロース', null, null, 14)}${T(196, 160, 'まっすぐな ながい くさり', 14)}`);
  }
  {
    const mk = (x, y, deg, n, d = 14) => chain(x, y, Math.cos(deg * Math.PI / 180) * d, -Math.sin(deg * Math.PI / 180) * d, n + 1);
    const m = chain(10, 170, 13.8, -3.2, 22), A = mk(...m[5], 62, 8), B = mk(...m[10], 70, 7), C = mk(...m[15], 60, 5), D = mk(...m[8], -42, 4), E = mk(...m[13], -45, 5), A2 = mk(...A[3], 22, 3), A3 = mk(...A[5], 108, 3), B2 = mk(...B[3], 26, 4), B3 = mk(...B[4], 112, 3), C2 = mk(...C[2], 12, 3), all = [A, B, C, D, E, A2, A3, B2, B3, C2];
    add('rice-amylopectin', '320 244', 'アミロペクチンは、くさりの とちゅうから えだわかれして、きの えだのように ひろがった もの', `
      ${starchBg(244, '#cfdcc4', '#c5d4b8')}
      <g transform="translate(3 6)" opacity=".12">${link(m, 13, '#2a2924')}${all.map(q => link(q, 13, '#2a2924')).join('')}</g>
      ${link(m, 5)}${all.map(q => link(q, 5)).join('')}${beads([...m, ...all.flatMap(q => q.slice(1))], ORG[0], ORG[1], 12.5)}
      ${src(42, 48, 1.05)}${tag(258, 212, 'アミロペクチン', null, null, 13.5)}${tag(90, 212, 'きの えだのように ひろがる', null, null, 12)}${tag(236, 26, 'えだわかれ', B[3][0], B[3][1], 12.5)}`);
  }

  // でんぷんの わりあい：1つの ます＝1わり
  {
    const cell = (x, y, k) => k ? `<path d="M${x + 11} ${y + 33}V${y + 7}M${x + 11} ${y + 25}L${x + 4} ${y + 15}M${x + 11} ${y + 20}L${x + 18} ${y + 10}" stroke="#fbe3c8" stroke-width="3.500" stroke-linecap="round" stroke-dasharray=".1 5.200" fill="none"/>` : `<path d="M${x + 7.5} ${y + 7}V${y + 34}M${x + 15} ${y + 7}V${y + 34}" stroke="#fff6d6" stroke-width="3.500" stroke-linecap="round" stroke-dasharray=".1 5.200"/>`;
    const bar = (y, n) => `<rect x="86" y="${y - 5}" width="228" height="50" rx="6" fill="#8a6449"/><rect x="90" y="${y}" width="${22 * n}" height="40" fill="#d58c4e"/>${n < 10 ? `<rect x="${90 + 22 * n}" y="${y}" width="${22 * (10 - n)}" height="40" fill="#dba93a"/>` : ''}${Array.from({ length: 10 }, (_, i) => cell(90 + i * 22, y, i < n)).join('')}<path d="M90 ${y + 40}H310" stroke="#2a2924" stroke-width="4" opacity=".12"/>`;
    add('rice-starch-ratio', '320 236', 'にほんの うるちまいの でんぷんは、アミロペクチンが やく 8わり、アミロースが やく 2わり。もちまいは ほとんどが アミロペクチン', `
      ${bg(236, '#dfe5ea')}<rect y="106" width="320" height="12" fill="#c9a27c"/><rect y="106" width="320" height="3" fill="#e2c39e"/><rect y="118" width="320" height="4" fill="#2a2924" opacity=".08"/><rect y="214" width="320" height="22" fill="#c9a27c"/><rect y="214" width="320" height="3" fill="#e2c39e"/>
      ${heap(43, 72, 26, 20, 36, 'white')}${bowl(43, 71, .82)}${bar(58, 8)}
      ${shadow(43, 207, 36, 4)}<path d="M8 198H78Q74 208 58 209H28Q12 208 8 198Z" fill="#a84c39"/><path d="M16 198C14 180 26 174 38 174S58 180 58 198Z" fill="#fffdf8"/><path d="M34 198C40 190 56 186 58 198Z" fill="#e6dec7"/><path d="M42 199C42 186 50 182 58 182S72 187 71 199Z" fill="#f5efdf"/>${bar(160, 10)}
      ${tag(43, 28, 'うるちまい', null, null, 12)}${T(178, 26, 'アミロペクチン', 13)}${T(178, 44, 'やく 8わり', 13)}${T(281, 26, 'アミロース', 13)}${T(281, 44, 'やく 2わり', 13)}
      ${tag(43, 140, 'もちまい', null, null, 12)}${tag(200, 138, 'ほとんど アミロペクチン', 200, 162, 12)}`);
  }

  // ふだんの ごはんと おもち
  add('rice-uruchi-mochi', '320 244', 'うるちまいは ふだんの ごはん。もちまいは ほとんどが アミロペクチンで、よく のびて ねばり、おもちや おせきはんに なる', `
    ${bg(244, '#d98f74')}<rect width="156" height="244" fill="#a9c3b0"/><path d="M0 128H156V244H0Z" fill="#e2cba4"/><path d="M156 128H320V244H156Z" fill="#c9a27c"/><rect y="128" width="156" height="4" fill="#f0dfc0"/><rect x="156" y="128" width="164" height="4" fill="#dcbb98"/>
    ${shadow(78, 172, 46, 6)}${steam(68, 70)}${heap(76, 128, 40, 40, 76, 'white', 5, 4.200)}${bowl(76, 126, 1.22)}<path d="M22 184L130 178M24 190L131 183" stroke="#8a4a3a" stroke-width="3" stroke-linecap="round"/>
    ${shadow(212, 170, 46, 6)}<path d="M164 152H262Q256 170 236 171H190Q170 170 164 152Z" fill="#4f7fa8"/><path d="M164 152H262L260 157H166Z" fill="#a9cfe0"/>
    <path d="M174 153C172 132 188 124 206 125C214 118 214 86 219 52L241 54C240 92 236 116 238 126C250 130 254 140 253 153Z" fill="#fffdf8"/><path d="M196 153C214 150 226 140 228 122C230 100 232 76 233 53L241 54C240 92 236 116 238 126C250 130 254 140 253 153Z" fill="#e6dec7"/>
    <path d="M216 44C214 58 246 60 246 46C244 36 218 34 216 44Z" fill="#fffdf8"/><path d="M212 49L316 24M214 56L318 36" stroke="#7a4f34" stroke-width="4" stroke-linecap="round"/>
    ${shadow(290, 190, 28, 5)}<rect x="264" y="160" width="52" height="28" rx="3" fill="#3a3336"/><rect x="264" y="160" width="52" height="5" rx="2" fill="#b8503c"/><path d="M267 160C270 148 280 146 290 146S310 148 313 160Z" fill="#d9a095"/>${strokes([[274, 154, .4], [282, 150, 0], [291, 153, 1], [299, 150, .3], [306, 155, 0], [285, 157, .6]], ['#e9bdb2'], 3, 3)}<path d="M278 153h2M295 156h2M288 149h2M303 153h2" stroke="#7d3a35" stroke-width="4.500" stroke-linecap="round"/>
    ${T(187, 80, 'びよーん', 13, WHITE, 'middle', 700)}${tag(278, 118, 'おせきはん', 290, 148, 12)}${tag(190, 184, 'おもち', null, null, 12)}
    ${tag(76, 208, 'うるちまい', null, null, 13)}${tag(240, 208, 'もちまい', null, null, 13)}${T(76, 234, 'ふだんの ごはん', 13)}${T(240, 234, 'よく のびて ねばる', 13)}`);

  // ひえると：くさりが ぎゅっと まとまる
  {
    const lens = (x, y, c) => `<circle cx="${x}" cy="${y}" r="47" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="43" fill="${c}"/>`;
    const w = pts => `<path d="${pts.map(([x, y]) => `M${x} ${y - 6}q5 6 5 9a5 5 0 0 1 -10 0q0 -3 5 -9z`).join('')}" fill="#4f86b4"/>`;
    const rows = [0, 1, 2, 3, 4].map(i => chain(56 + (i % 2) * 4, 66 + i * 8.6, 8.6, 0, 6));
    const tr = [chain(214, 104, 7.6, -5, 7), chain(229.2, 94, -2, -8.6, 4), chain(244.4, 84, -3, -8.6, 4), chain(252, 79, 8.6, 3, 4), chain(236.800, 89, 6, 7, 4)];
    add('rice-cool-hard', '320 256', 'ひえると でんぷんから みずが ぬけて かたく なる。アミロースは はやく、アミロペクチンは ゆっくりなので、もちまいは ひえても かたく なりにくい', `
      ${bg(256, '#aebfd0')}<rect x="132" y="42" width="56" height="78" rx="4" fill="${WHITE}"/><rect x="137" y="47" width="46" height="68" fill="#56708c"/><circle cx="170" cy="64" r="7" fill="#f7e7ae"/><path d="M160 47V115M137 81H183" stroke="${WHITE}" stroke-width="3"/>
      <rect y="166" width="320" height="90" fill="#a98f7c"/><rect y="166" width="320" height="4" fill="#c4ab97"/>
      <path d="M44 114L78 160L116 114Z" fill="${WHITE}" opacity=".45"/><path d="M204 114L240 160L276 114Z" fill="${WHITE}" opacity=".45"/>
      ${lens(80, 82, '#e4eaee')}${rows.map(q => link(q, 2)).join('')}${beads(rows.flat(), YEL[0], YEL[1], 8)}
      ${w([[28, 60], [20, 90], [31, 122]])}${arrow(20, 74, 270, 10, '#4f86b4', 4)}${arrow(12, 104, 270, 10, '#4f86b4', 4)}
      ${lens(240, 82, '#e4eaee')}${tr.map(q => link(q, 2)).join('')}${beads(tr.flat(), ORG[0], ORG[1], 8)}${w([[212, 82], [236, 110], [262, 108], [258, 60], [222, 58]])}
      ${shadow(80, 196, 40, 5)}${heap(80, 168, 33, 24, 48, 'white')}${bowl(80, 167, 1)}
      ${shadow(240, 194, 46, 5)}<path d="M194 180H286Q280 194 262 195H218Q200 194 194 180Z" fill="#a84c39"/><path d="M194 180H286L284 185H196Z" fill="#e3a595"/><path d="M206 181C202 164 216 158 228 158C242 157 252 165 250 181Z" fill="#fffdf8"/><path d="M232 181C230 168 242 163 254 163C268 163 278 170 275 181Z" fill="#efe8d5"/>
      ${T(160, 26, 'ひえると…', 16, '', 'middle', 700)}${tag(28, 34, 'みず', 28, 57, 12)}
      ${tag(80, 215, 'うるちまい', null, null, 13)}${tag(240, 215, 'もちまい', null, null, 13)}${T(80, 243, 'はやく かたく なる', 13.5, WHITE, 'middle', 700)}${T(240, 243, 'かたく なりにくい', 13.5, WHITE, 'middle', 700)}`);
  }

  // さんちの ちず（東アジア〜南アジア＋カリフォルニア）
  {
    const pr = ([a, b]) => `${f1((a - 64) * 2.65)} ${f1((55 - b) * 3.15 - 4)}`, poly = s => 'M' + s.split(' ').map(q => pr(q.split(',').map(Number))).join('L') + 'Z';
    const land = ['55,60 55,25.5 66.5,25 68,23.5 69,22.2 70.5,20.8 72.5,21.8 72.8,19 73.5,16 74.8,13 76.3,10 77.5,8.1 78.2,9 79.8,10.3 80.2,13 80.1,15.5 82.3,16.7 85,19.5 87,21.3 89,21.8 91.8,22.4 92.3,20.8 94.3,18 94.3,16 96,16.5 97.6,16.5 98.6,13 98.5,10 98.3,8 100.3,6 101.3,3 103.5,1.4 104.2,1.4 103.4,4.5 102,6.3 100.5,7.3 99.3,9.4 99.9,12 100.5,13.4 102,12.5 104,10.5 105,8.7 106.8,10.4 109,11.5 109.3,13.5 108.3,16 106,18.8 106.7,20.6 108.5,21.7 110,20.4 110.5,21.3 113.6,22.3 116.5,23 118.5,24.8 120,26.7 121.8,29 121.5,31 120.3,33.5 119.3,35 122.4,37 120.8,37.7 119,37.3 117.8,38.8 121,40.8 121.5,39 124,39.8 125.2,38.5 124.8,37.9 126.5,37 126.4,34.5 129,35.2 129.4,37 127.5,39.5 129.7,41.2 131,42.6 135,44 140,48.5 141,53 137,54 136,60',
      '156,51 160,53 163,58 155,58 155.5,54', '80,9.8 81.8,7.5 80.5,6 79.8,7.5', '95.3,5.6 98,4 103.5,-1 106,-3 105.8,-5.8 102,-4 98.7,1.7', '105.2,-6.8 108.5,-6.5 112.6,-6.8 114.4,-7.8 114,-8.6 108,-7.7', '109,1.5 111,1.8 113,3.2 116.7,7 119,5.2 117.8,1 116,-3.8 114.5,-4 110.2,-2.9', '119.5,0 120.5,1.2 125,1.5 121,.4 121.5,-1 123,-4.5 121,-2.8 120.3,-5.5 119.5,-3.5', '120.6,18.5 122.2,18.4 121.6,15.8 124,12.8 120.7,13.8 119.9,16', '122,7 123.5,8.6 125.5,9.7 126.5,7.3 125.4,5.7 124,7', '121.6,25.2 120.9,22 120.1,23.3', '108.7,19.3 110.9,20 110,18.4', '142,46 143.5,49 142.8,54 142,50', '131,-1 135,-3 141,-2.6 148,-6 150,-10 141,-9 138,-8 133,-4'].map(poly).join('');
    const jp = ['130,33.5 131.8,33.5 131.4,31.4 130.3,31.2', '132.5,33.8 134.6,34.2 133.3,32.9', '131,34.3 132.7,35.5 136,35.7 137,37.3 138.7,37.8 140,40 140.5,41.2 141.5,41.2 142,39.5 141,38 140.8,35.7 139.5,35.2 137,34.6 135.8,33.5 135,34.6 132.3,33.9', '140,41.5 140.3,43.2 141.7,45.4 145.3,43.3 143.3,42'].map(poly).join('');
    const J = '#df8a4c', I = '#5f9f7f', el = (a, b, rx, ry, c, r = 0) => `<ellipse transform="translate(${pr([a, b])}) rotate(${r})" rx="${rx}" ry="${ry}" fill="${c}"/>`;
    const cal = s => s.split(' ').map(q => { const [a, b] = q.split(',').map(Number); return `${f1(250 + (a + 125) * 4.6)} ${f1(118 + (43 - b) * 5.6)}`; }).join('L');
    add('rice-japonica-areas', '320 262', 'ジャポニカは にほん、ちょうせんはんとう、ちゅうごくの とうほくぶ、アメリカの カリフォルニアなど。インディカは インド、ちゅうごくの なんぶ、とうなんアジアなどで そだてる', `
      ${bg(262, '#a9cfe0')}<clipPath id="rice-japonica-areas-a"><path d="${land}"/></clipPath>
      <path d="${land}${jp}" transform="translate(1.500 3)" fill="#7fb0c6"/><path d="${land}" fill="#f0e4c8"/>
      <g clip-path="url(#rice-japonica-areas-a)">${el(78.5, 19, 27, 42, I)}${el(111, 25.5, 32, 15, I)}${el(100, 14, 24, 32, I)}${el(112, -1, 60, 32, I)}${el(123, 12, 12, 26, I)}${el(126, 45, 21, 13, J, 12)}${el(127.5, 37.500, 9, 14, J)}</g>
      <path d="${jp}" fill="${J}"/>
      <rect x="236" y="106" width="78" height="82" rx="8" fill="${WHITE}"/><clipPath id="rice-japonica-areas-b"><rect x="239" y="109" width="72" height="76" rx="6"/></clipPath><g clip-path="url(#rice-japonica-areas-b)"><rect x="236" y="106" width="80" height="84" fill="#8fc0d6"/><path d="M${cal('-124.500,48 -124.2,42 -123.8,39.5 -122.5,37.5 -120.6,34.6 -118.4,33.9 -117.1,32.5 -115,29 -105,29 -105,48')}Z" fill="#f0e4c8"/><path d="M${cal('-124.2,42 -120,42 -120,39 -114.6,35 -114.7,32.7 -117.1,32.5 -118.4,33.9 -120.6,34.6 -122.5,37.5 -123.8,39.5')}Z" fill="${J}"/></g>
      <rect y="212" width="320" height="50" fill="#d8c49c"/>
      <ellipse cx="20" cy="237" rx="10" ry="6.500" fill="${J}"/>${T(35, 242, 'ジャポニカ', 13.5, '', 'start', 700)}<rect x="122" y="233" width="30" height="7.500" rx="3.700" fill="${I}"/>${T(159, 234, 'インディカ', 13.5, '', 'start', 700)}${T(159, 252, 'せかいで いちばん おおい', 12, '', 'start')}
      ${tag(76, 22, 'ちゅうごくの とうほく', 166, 33, 11.5)}${tag(262, 76, 'にほん', 201, 58, 12)}${tag(72, 48, 'ちょうせんはんとう', 168, 56, 11.5)}${tag(266, 200, 'カリフォルニア', 274, 146, 11.5)}
      ${tag(32, 164, 'インド', 40, 112, 12)}${tag(80, 76, 'ちゅうごくの みなみ', 124, 92, 11.5)}${tag(178, 142, 'とうなんアジア', 102, 122, 11.5)}`);
  }
})();
