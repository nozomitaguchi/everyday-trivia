// 説明図：そらとけしき その17（そらの いろと さんらん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (l, c = '#eef0f6') => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const note = (y, s, z = 13, x = 160) => tag(x, y, s, null, null, z);
  const ray = (x1, y1, x2, y2, c, w = 7, tail = '') => { const L = Math.hypot(x2 - x1, y2 - y1), a = f1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI); return tail ? `<path d="M${x1} ${y1}L${f1(x2 - (x2 - x1) / L * w)} ${f1(y2 - (y2 - y1) / L * w)}" stroke="${c}" stroke-width="${f1(w * 0.6)}" stroke-dasharray="${tail}"/>${arrow(x2, y2, a, w * 1.2, c, w)}` : arrow(x2, y2, a, f1(L), c, w); };
  const house = (x, y, s, c = '#c98a72', d = '#7a4a42') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0V-18L0 -30L16 -18V0Z" fill="${c}"/><path d="M6 0V-25.500L16 -18V0Z" fill="${INK}" opacity=".14"/><path d="M-20 -16L0 -33L20 -16L17 -13L0 -27L-17 -13Z" fill="${d}"/><path d="M-10 -14h8v8h-8ZM2 -12h7v12h-7Z" fill="#fbdc8e"/></g>`;
  const bar = (x1, x2, y, c = '#e9a35f') => `<path d="M${x1} ${y - 6}V${y + 6}M${x2} ${y - 6}V${y + 6}M${x1} ${y}H${x2}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const side = (x, y, s, o = {}) => { const { top = '#e0a04e', bottom = '#5a6a8c', hair = '#5a4334', arm = '', tilt = 0, back = '' } = o; return `<g transform="translate(${x} ${y}) scale(${s})">${back}<path d="M-5 -14H5L4.500 -1.500H.500L0 -9L-1 -1.500H-5Z" fill="${bottom}"/><path d="M-4.500 -1.200H0M1.500 -1.200H6" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-3.500 -24.500H3.500Q6 -23 6 -19L5.500 -12.500Q0 -11 -5.500 -12.500L-6 -19Q-6 -23 -3.500 -24.500Z" fill="${top}"/><g transform="rotate(${tilt} 0 -25)"><circle cx=".5" cy="-31" r="8.400" fill="#f3cfae"/><circle cx="9" cy="-29.800" r="1.300" fill="#f3cfae"/><path d="M6 -37.500C2 -42 -9 -41.500 -9.300 -32C-9.500 -26 -7.500 -23.500 -5.500 -23.500C-3 -26 -5 -30 -2.500 -32.500C1 -35 5 -34 7.800 -34.800C7.800 -36 7 -36.800 6 -37.500Z" fill="${hair}"/><circle cx="5.200" cy="-30.800" r="1.100" fill="${INK}"/><circle cx="3.600" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M5.600 -26.400q1.400 .800 2.400 0" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g>${arm || `<path d="M0 -21.500L.500 -13.500" stroke="${top}" stroke-width="3.800" stroke-linecap="round"/><circle cx=".6" cy="-12" r="1.900" fill="#f3cfae"/>`}</g>`; };
  const nape = (x, y, s, top = '#c9634e', hair = '#5a4334') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 14Q-16 0 -5 -1H5Q16 0 17 14Z" fill="${top}"/><path d="M-3.500 -5H3.500V2H-3.500Z" fill="#e5b893"/><circle cx="-9.500" cy="-12" r="2.200" fill="#f3cfae"/><circle cx="9.500" cy="-12" r="2.200" fill="#f3cfae"/><path d="M-9.500 -13C-10.500 -22 -5 -25 0 -25S10.500 -22 9.500 -13C9 -7 6 -4 0 -4S-9 -7 -9.500 -13Z" fill="${hair}"/><path d="M-6 -19Q-3 -22.500 2 -22" stroke="#fffdf8" stroke-width="1.600" opacity=".25" fill="none" stroke-linecap="round"/></g>`;

  const DAY = [[0, '#6aaedb'], [1, '#d3eaf2']];
  const wave = (x, y, n, l, a, c, w = 6) => `<path d="M${x} ${y}q${l / 4} ${-a * 2} ${l / 2} 0t${l / 2} 0${`t${l / 2} 0t${l / 2} 0`.repeat(n - 1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // くうきの つぶ（ぶんし）
  const mol = (x, y, r, c = '#8f9ab8', rot = -25) => `<g transform="translate(${x} ${y}) rotate(${rot})"><circle cx="${f1(r * 0.62)}" r="${r}" fill="${c}"/><circle cx="${f1(-r * 0.62)}" r="${r}" fill="${c}"/><circle cx="${f1(r * 0.62)}" r="${r}" fill="${INK}" opacity=".12"/><circle cx="${f1(-r * 0.85)}" cy="${f1(-r * 0.3)}" r="${f1(r * 0.35)}" fill="${WHITE}" opacity=".55"/></g>`;
  const polar = (x, y, a, r1, r2, c, w) => { const t = a * Math.PI / 180; return ray(f1(x + Math.cos(t) * r1), f1(y + Math.sin(t) * r1), f1(x + Math.cos(t) * r2), f1(y + Math.sin(t) * r2), c, w); };

  // ---------- なみの ながさ ----------
  const torch = (y, c) => `<path d="M0 ${y - 13}H32L52 ${y - 22}V${y + 22}L32 ${y + 13}H0Z" fill="#9aa5b0"/><path d="M0 ${y + 3}H32L52 ${y + 7}V${y + 22}L32 ${y + 13}H0Z" fill="#7a8592"/><rect x="50" y="${y - 24}" width="8" height="48" rx="3" fill="#dfe5ea"/><rect x="56" y="${y - 20}" width="4" height="40" rx="2" fill="${c}"/><rect x="12" y="${y - 17}" width="14" height="6" rx="3" fill="#d0705a"/>`;
  add('sky-wavelength', '320 262', 'ひかりはなみで、いろのちがいはなみのながさのちがい。あおはやく400ナノメートル、あかはやく700ナノメートル', `${bg(262, '#2b3252')}<path d="M0 131H320V262H0Z" fill="#332f4c"/><path d="M58 50L320 34V124L58 98Z" fill="#6fa8e4" opacity=".16"/><path d="M58 180L320 164V254L58 228Z" fill="#e5786a" opacity=".16"/>
    ${torch(74, '#6fa8e4')}${torch(204, '#e5786a')}${wave(68, 74, 7, 32, 17, '#6fa8e4', 6)}${wave(68, 204, 4, 56, 17, '#e5786a', 6)}
    <path d="M172 58V104M204 58V104" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 3"/>${bar(172, 204, 104, '#f2cf6b')}<path d="M166 188V234M222 188V234" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="3 3"/>${bar(166, 222, 234, '#f2cf6b')}
    ${tag(160, 22, 'あお（やく 400ナノメートル）', null, null, 14)}${tag(252, 106, 'みじかい', null, null, 14)}${tag(160, 152, 'あか（やく 700ナノメートル）', null, null, 14)}${tag(264, 236, 'ながい', null, null, 14)}`);

  // ---------- さんらん ----------
  add('sky-scatter-idea', '320 240', 'ひかりがちいさなつぶにぶつかって、すすむむきがあちこちにかわることをさんらんという', `${back('x-sky-scatter-idea-s', 240, DAY)}${cloud(280, 40, 0.7)}${cloud(250, 190, 0.6)}${[[60, 40], [110, 186], [286, 96], [50, 168], [228, 30], [292, 158]].map(([x, y], i) => `<g opacity=".45">${mol(x, y, 6, '#8f9ab8', i * 40)}</g>`).join('')}
    ${sun(14, 102, 22)}${ray(44, 104, 146, 104, '#f6d978', 13)}
    ${[-150, -105, -60, -18, 22, 62, 108, 150].map(a => polar(172, 104, a, 28, 74, '#fbe9a8', 9)).join('')}<circle cx="172" cy="104" r="26" fill="${WHITE}" opacity=".4"/>${mol(172, 104, 13)}
    ${tag(78, 74, 'ひかり', 92, 103, 14)}${tag(262, 64, 'つぶ', 180, 100, 14)}${note(217, 'むきが かわる ＝ さんらん', 15.5)}`);

  // ---------- つぶの おおきさ ----------
  add('sky-molecule-size', '320 262', 'くうきのちっそやさんそのぶんしは、ひかりのなみよりずっとちいさい', `${back('x-sky-molecule-size-s', 262, [[0, '#8fc3e2'], [1, '#e2f1f5']])}${cloud(48, 26, 0.6)}${cloud(284, 128, 0.6)}<path d="M0 78C25 22 65 22 80 78S135 134 160 78S215 22 240 78S295 134 320 78" fill="none" stroke="#3f7fc0" stroke-width="10" stroke-linecap="round"/><path d="M0 75C25 19 65 19 80 75S135 131 160 75S215 19 240 75S295 131 320 75" fill="none" stroke="#7db4e0" stroke-width="3" stroke-linecap="round"/>
    ${[[58, 'ちっそ', '#6f86c0', -25, 98], [160, 'さんそ', '#d0705a', 20, 112], [262, 'ちっそ', '#6f86c0', 40, 66]].map(([x, s, c, r, y]) => `<path d="M${x} ${y}L${x - 25} 164H${x + 25}Z" fill="${WHITE}" opacity=".5"/><circle cx="${x}" cy="${y}" r="2.600" fill="${c}"/><circle cx="${x}" cy="180" r="31" fill="${WHITE}"/><circle cx="${x}" cy="180" r="28" fill="#d6e8ee"/>${mol(x, 174, 11, c, r)}${tag(x, 204, s, null, null, 13)}`).join('')}
    ${tag(160, 24, 'ひかりの なみ', 199, 42, 14)}${note(240, 'つぶは なみより ずっと ちいさい', 14.5)}`);

  // ---------- あらゆる ほうこうから ----------
  add('sky-from-everywhere', '320 252', 'くうきのつぶではねたあおいひかりは、そらのあらゆるほうこうからめにとどく', `${back('x-sky-from-everywhere-s', 252, [[0, '#8cc4e6'], [0.8, '#e6f3f5']])}${sun(286, 34, 17)}
    ${[[34, 132], [66, 72], [124, 36], [196, 36], [252, 84], [286, 138]].map(([x, y], i) => `<path d="M${f1(286 + (x - 286) * 0.13)} ${f1(34 + (y - 34) * 0.13)}L${x} ${y}" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 5" opacity=".95"/>${ray(x, y, f1(x + (160 - x) * 0.68), f1(y + (136 - y) * 0.68), '#3f82c4', 8)}${mol(x, y, 6, '#8f9ab8', i * 35)}`).join('')}
    <path d="M0 196Q80 168 170 182T320 174V252H0Z" fill="#8fb77f"/><path d="M0 210Q160 194 320 208V252H0Z" fill="#6fa06a"/>${tree(34, 204, 1.1)}${house(284, 202, 0.75, '#e2c39a', '#a9604a')}${tree(256, 203, 0.8, '#4d8468')}
    ${shadow(154, 214, 20)}${person(160, 212, 1.75, { top: '#e0a04e', bottom: '#5a6a8c' })}${note(233, 'どこを みても あおい ひかりが とどく', 14)}`);

  // ---------- うみの いろでは ない ----------
  add('sky-not-sea', '320 254', 'そらはうみのいろをうつしてあおいのではない。くうきがひかりをちらすからあおい', `${back('x-sky-not-sea-s', 254, [[0, '#5fa6d8'], [0.6, '#cfe8f1']])}${cloud(140, 118, 0.7)}${sun(296, 62, 13)}<path d="M0 150H320V254H0Z" fill="#3f86b0"/><path d="M0 150H320V160H0Z" fill="#6aa9c8"/><path d="M0 186q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V254H0Z" fill="#33749c"/><path d="M24 172q8 -4 16 0t16 0M200 176q8 -4 16 0t16 0M264 204q8 -4 16 0t16 0M40 206q8 -4 16 0t16 0" stroke="#a5cfe0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M132 170H196L184 188H144Z" fill="#a9604a"/><path d="M132 170H196L193 175H135Z" fill="#c98a72"/><path d="M162 168V112L136 162H162Z" fill="${WHITE}"/><path d="M166 168V120L188 162H166Z" fill="#e4dcc9"/><path d="M164 170V108" stroke="#8a6449" stroke-width="2.500"/>
    ${ray(68, 178, 68, 62, '#e4f0f4', 12, '10 7')}<circle cx="68" cy="112" r="22" fill="${WHITE}"/><path d="M58 102L78 122M78 102L58 122" stroke="#d0604c" stroke-width="7" stroke-linecap="round"/>
    <path d="M284 68L242 90" stroke="#fbe9a8" stroke-width="5" stroke-linecap="round"/>${[-160, -110, -60, 20, 70, 125, 165].map(a => polar(228, 98, a, 14, 40, '#2f6fb4', 7)).join('')}${mol(228, 98, 7)}
    ${tag(80, 26, 'うみを うつしている？', null, null, 13)}${tag(242, 26, 'くうきが ちらす', null, null, 13.5)}${note(230, 'そらと うみは べつの わけで あおい', 14.5)}`);

  // ---------- おひさまに せなか ----------
  add('sky-look-basics', '320 240', 'たいようにせなかをむけてそらをみあげる。たいようのないほうも、そらはあかるくあおい', `${back('x-sky-look-basics-s', 240, [[0, '#559fd6'], [0.85, '#c3e2ef']])}<circle cx="24" cy="62" r="62" fill="#fdf3d0" opacity=".35"/>${sun(24, 62, 22)}${cloud(120, 40, 0.8)}
    <path d="M150 128L214 36L300 96Z" fill="${WHITE}" opacity=".22"/><path d="M0 176Q70 156 150 170T320 158V240H0Z" fill="#8fb77f"/><path d="M0 194Q160 180 320 192V240H0Z" fill="#6fa06a"/>${tree(38, 186, 1)}${tree(292, 184, 1.1, '#4d8468')}${tree(268, 185, 0.8)}<path d="M118 216Q170 208 214 216Q170 224 118 218Z" fill="#2a2924" opacity=".18"/>
    ${side(118, 216, 2.3, { top: '#d0705a', tilt: -26 })}${ray(150, 128, 214, 80, WHITE, 9, '9 6')}
    ${tag(236, 54, 'こっちも あかるい', null, null, 14.5)}${tag(76, 112, 'おひさまは うしろ', 34, 74, 13)}`);

  // ---------- まうえと とおく ----------
  add('sky-dir-look-compare', '320 270', 'たいようにせをむけてたち、まうえのそらと、とおくのたてもののすぐうえのそらのいろをくらべる', `${back('x-sky-dir-look-compare-s', 270, [[0, '#2f78bd'], [0.35, '#7ab6de'], [0.62, '#eaf4f4']])}
    <path d="M0 172Q80 158 160 166T320 160V270H0Z" fill="#a9c884"/>${[[28, 40, 26], [58, 58, 24], [86, 34, 22], [226, 46, 24], [254, 64, 26], [284, 38, 24]].map(([x, h, w], i) => `<rect x="${x}" y="${170 - h}" width="${w}" height="${h}" fill="${i % 2 ? '#a9b4c6' : '#c0b8b0'}"/><rect x="${x + w - 7}" y="${170 - h}" width="7" height="${h}" fill="${INK}" opacity=".12"/>${Array.from({ length: Math.floor((h - 8) / 11) }, (_, k) => `<path d="M${x + 4} ${170 - h + 9 + k * 11}h${w - 14}" stroke="${WHITE}" stroke-width="4" stroke-dasharray="4 3" opacity=".8"/>`).join('')}`).join('')}<path d="M0 170Q160 160 320 168V270H0Z" fill="#8fb77f"/><path d="M0 204Q160 192 320 202V270H0Z" fill="#7fae6a"/>
    ${ray(160, 160, 160, 26, WHITE, 11)}${ray(178, 180, 218, 116, WHITE, 9)}${nape(160, 224, 1.9, '#d0705a')}<path d="M126 252H194V270H126Z" fill="#d0705a"/>
    ${tag(76, 34, 'まうえ：こい？', 154, 44, 14)}${tag(243, 92, 'とおく：しろっぽい？', 217, 119, 12.5)}${note(248, 'おひさまは うしろ（ちょくせつ みない）', 14)}`);

  // ---------- なみが みじかいほど ----------
  add('sky-fourth-power', '320 268', 'なみがみじかいほど、ひかりはよくちらばる。700ナノメートルのあかを1とすると、400ナノメートルはやく9ばい', `${back('x-sky-fourth-power-s', 268, [[0, '#cfe6f0'], [1, '#f3f1e4']])}${cloud(60, 78, 0.9)}${cloud(150, 58, 0.6)}<path d="M0 204H320V268H0Z" fill="#8fb77f"/><path d="M0 204H320V209H0Z" fill="#a9c884"/>
    ${[[50, 700, 1, '1.0ばい', '#d9584a', '#b5443a', 28], [122, 600, 1.85, '1.9ばい', '#ec9a45', '#cb7a2c', 24], [194, 500, 3.84, '3.8ばい', '#5fb08a', '#468f6e', 20], [266, 400, 9.38, '9.4ばい', '#8a66b8', '#6d4c98', 16]].map(([x, n, v, s, c, d, l]) => { const h = f1(v * 14.6), t = f1(204 - h); return `<rect x="${x - 23}" y="${t}" width="46" height="${h}" fill="${c}"/><rect x="${x + 9}" y="${t}" width="14" height="${h}" fill="${d}"/>${v > 3 ? Array.from({ length: Math.round(v) }, (_, k) => `<circle cx="${x - 12 + (k % 2) * 12}" cy="${f1(196 - k * 14.6)}" r="3" fill="${WHITE}" opacity=".55"/>`).join('') : `<circle cx="${x - 12}" cy="196" r="3" fill="${WHITE}" opacity=".55"/>`}<rect x="${x - 29}" y="${f1(t - 26)}" width="58" height="21" rx="10.500" fill="${WHITE}"/><g class="lb">${T(x, f1(t - 11), s, 13.5)}</g><rect x="${x - 25}" y="212" width="50" height="22" rx="11" fill="${WHITE}"/><g class="lb">${T(x, 228, n, 14.5, d, 'middle', 700)}</g>`; }).join('')}
    ${tag(118, 22, 'なみが みじかいほど よく ちらばる', null, null, 13)}${tag(160, 251, 'なみの ながさ（ナノメートル）', null, null, 13)}`);

  // ---------- 1と 9 ----------
  add('sky-ten-times', '320 250', 'あかいひかりが1ちらばるあいだに、あおむらさきのひかりはやく9ちらばる', `${bg(250, '#e9dcd6')}<rect x="160" width="160" height="250" fill="#d3dcee"/>${cloud(30, 60, 0.6, '#f6eeea')}${cloud(286, 160, 0.6, '#e9eef8')}
    <path d="M0 104H150" stroke="#d9584a" stroke-width="13" opacity=".28"/>${ray(4, 104, 62, 104, '#d9584a', 9)}${ray(90, 104, 154, 104, '#d9584a', 9)}${polar(78, 104, -52, 16, 54, '#d9584a', 9)}${mol(78, 104, 10)}
    <path d="M162 104H226" stroke="#7a56ac" stroke-width="13" opacity=".28"/>${ray(166, 104, 206, 104, '#7a56ac', 8)}${Array.from({ length: 9 }, (_, i) => polar(240, 104, i * 40 - 160 + 0, 18, 58, '#7a56ac', 8)).join('')}${mol(240, 104, 10)}<path d="M158 0h4v206h-4z" fill="${WHITE}"/><path d="M0 206H320V250H0Z" fill="#8d95b4"/>
    ${tag(78, 26, 'あか', null, null, 15)}${tag(240, 26, 'あおむらさき', null, null, 15)}<g class="lb">${T(78, 194, '1', 30, '#b5443a', 'middle', 700)}${T(240, 194, 'やく 9', 27, '#6d4c98', 'middle', 700)}</g>${note(228, 'あおむらさきは あかの やく9ばい ちらばる', 13.5)}`);

  // ---------- ひるの みちのり ----------
  add('sky-noon-path', '320 250', 'おひるはおひさまがたかく、ひかりがくうきのなかをとおるみちのりがみじかい。ちらばったあおいひかりがめにとどく', `<defs><radialGradient id="x-sky-noon-path-a" gradientUnits="userSpaceOnUse" cx="160" cy="620" r="532"><stop offset=".8" stop-color="#d6ecf3"/><stop offset=".94" stop-color="#7ab8e0"/><stop offset="1" stop-color="#4a8cc8"/></radialGradient></defs>${bg(250, '#1f2645')}${dots([[20, 20, 1.2], [60, 48, 1], [100, 16, 1.2], [270, 30, 1.2], [304, 64, 1], [240, 56, 1], [130, 52, 1]])}<circle cx="160" cy="620" r="532" fill="url(#x-sky-noon-path-a)"/><circle cx="160" cy="620" r="426" fill="#8fb77f"/><circle cx="160" cy="620" r="410" fill="#6fa06a"/>
    ${sun(176, 34, 21)}<path d="M170 60L158 150H166L182 60Z" fill="#fbe9a8" opacity=".9"/>
    ${[[60, 138, 126, 160], [94, 108, 138, 146], [236, 112, 186, 148], [266, 142, 194, 162]].map(([x, y, a, b], i) => `${ray(x, y, a, b, '#2f6fb4', 8)}${mol(x, y, 6, '#eef2f8', i * 40)}`).join('')}
    ${shadow(158, 204, 14)}${person(160, 203, 1.35, { top: '#e0a04e', bottom: '#5a6a8c' })}${tree(98, 206, 0.85)}${house(262, 211, 0.75, '#e2c39a', '#a9604a')}
    ${tag(222, 84, 'みじかい', 170, 106, 14)}${tag(42, 166, 'くうき', 34, 122, 14)}${note(229, 'ひるは みちのりが みじかい', 15)}`);
})();
