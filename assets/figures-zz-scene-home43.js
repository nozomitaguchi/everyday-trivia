// 場面の図：おうちのなか その43（ペットボトルの そこと くち）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;

  // ---------- 部品 ----------
  const SODA = ['#e6b15c', '#c98f3a'], TEA = ['#b3bd68', '#8f9a48'], WATER = ['#a6d6e6', '#7fb9ce'], COLA = ['#7a4632', '#4f2a1e'], FRUIT = ['#eda05a', '#cd7c37'], SOY = ['#4a2c22', '#2f1b15'];
  const RED = ['#c9634e', '#a84c39'], BLUE = ['#4f7fa8', '#3b6285'], GREEN = ['#5f9f7f', '#46806a'], PAPER = [WHITE, '#d5dadb'];
  // そこの かたち：[みぎから ひだりへの せん, かげの はし]
  const FOOT = {
    flat: ['V-6Q28 0 22 0H-22Q-28 0 -28 -6', 'V-6Q28 0 22 0H12'],
    petal: ['V-12C28 -4 25 0 21 0H15C12 0 12 -9 9 -9S7 0 4 0H-4C-7 0 -6 -9 -9 -9S-12 0 -15 0H-21C-25 0 -28 -4 -28 -12', 'V-12C28 -4 25 0 21 0H15'],
    round: ['V-26C28 8.700 -28 8.700 -28 -26', 'V-26C28 -10 18 -1 8 -.5'],
    dent: ['C17 -64 17 -34 28 -14V-6Q28 0 22 0H-22Q-28 0 -28 -6V-14C-17 -34 -17 -64 -28 -86', 'C17 -64 17 -34 28 -14V-6Q28 0 22 0H12'],
  };
  const BUB = [[-16, -20, 2.4], [-6, -36, 2], [8, -24, 2.8], [-14, -52, 2.2], [4, -58, 2.4], [-4, -74, 2.6], [12, -44, 1.8], [-18, -72, 1.8]];
  // ペットボトル。(x, y) は そこの まんなか、高さ 138*s、はば 56*s。cap なしなら ねじが 見える。w で しろい くち
  const btl = (x, y, s, o = {}) => {
    const { l = SODA, lv = -86, cap = null, w = 0, foot = 'flat', ribs = 0, label = null, r = 0, bub = 0, thick = 0 } = o;
    const [f, sh] = FOOT[foot], n = w ? ['#fffdf6', '#d3cec0', '#bdb6a6'] : ['#d9eef5', '#a5cddb', '#7fb0c2'];
    const lq = lv < -86 ? `M-24 ${lv}H24Q28 -92 28 -86${f}V-86Q-28 -92 -24 ${lv}Z` : `M-28 ${lv}H28${f}Z`;
    return `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})"><path d="M-9 -117H9C9 -104 28 -103 28 -86${f}V-86C-28 -103 -9 -104 -9 -117Z" fill="#d3eaf1"/>${l ? `<path d="${lq}" fill="${l[0]}"/>` : ''}<path d="M9 -112C11 -103 28 -102 28 -86${sh}Q18 -40 16 -86Q14 -100 9 -112Z" fill="${l ? l[1] : '#8fbfd0'}" opacity=".62"/>${foot === 'petal' ? `<path d="M-9 -8Q-10 -18 -14 -24M9 -8Q10 -18 14 -24" stroke="${l ? l[1] : '#8fbfd0'}" stroke-width="2.200" fill="none" stroke-linecap="round"/>` : ''}${bub ? BUB.map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="${c}" fill="#fff" opacity=".8"/>`).join('') : ''}${label ? `<path d="M-28.500 -66H28.500V-34H-28.500Z" fill="${label[0]}"/><path d="M15 -66H28.500V-34H15Z" fill="${label[1]}"/>` : ''}${ribs ? [-76, -60, -44, -28].map(a => `<path d="M-28.500 ${a}Q0 ${a + 7} 28.500 ${a}" stroke="${l ? l[1] : '#8fbfd0'}" stroke-width="4" fill="none"/><path d="M-28 ${a + 3.6}Q0 ${a + 10.6} 28 ${a + 3.6}" stroke="#fff" stroke-width="1.500" fill="none" opacity=".6"/>`).join('') : ''}<path d="M-21 -88V-74" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M-9 -130H9V-116H-9Z" fill="${n[0]}"/><path d="M4 -130H9V-116H4Z" fill="${n[1]}"/>${cap ? `<path d="M-11 -137Q-11 -138 -10 -138H10Q11 -138 11 -137V-121H-11Z" fill="${cap[0]}"/><path d="M4 -138H10Q11 -138 11 -137V-121H4Z" fill="${cap[1]}"/>` : `<path d="M-10 -124.500L10 -127.500M-10 -119.500L10 -122.500" stroke="${n[2]}" stroke-width="1.800" stroke-linecap="round"/>`}<rect x="-12" y="-117" width="24" height="4" rx="1.500" fill="${n[0]}"/><path d="M4 -117H10.500Q12 -117 12 -115.500V-114.500Q12 -113 10.500 -113H4Z" fill="${n[1]}"/>${thick ? `<path d="M-9 -115C-9 -104 -26 -102 -26 -86V-6Q-26 -2 -22 -2H22Q26 -2 26 -6V-86C26 -102 9 -104 9 -115" stroke="#6fa3b8" stroke-width="6" fill="none"/>` : ''}</g>`;
  };
  // したから 見た はなびらの そこ。半径 58*s
  const PET5 = [0, 72, 144, 216, 288];
  const under = (x, y, s, c = ['#5f9fbd', '#8cc6dc', '#bfe3ee', '#e6f5f9']) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="58" fill="${c[0]}"/>${PET5.map(r => `<g transform="rotate(${r})"><path d="M0 -12C-10 -18 -25 -30 -23 -44C-20 -57 20 -57 23 -44C25 -30 10 -18 0 -12Z" fill="${c[1]}"/><path d="M0 -16C-7 -22 -17 -32 -15 -42C-12 -50 12 -50 15 -42C17 -32 7 -22 0 -16Z" fill="${c[2]}"/><ellipse cy="-41" rx="11" ry="5.500" fill="${c[3]}"/></g>`).join('')}<circle r="11" fill="${c[1]}"/><circle r="4" fill="${c[3]}"/></g>`;
  const arm = (c, a, b, d, e, sk = '#f3cfae') => `<path d="M-6 -21.500L${a} ${b}M6 -21.500L${d} ${e}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="2" fill="${sk}"/><circle cx="${d}" cy="${e}" r="2" fill="${sk}"/>`;
  const kid = (x, y, s, c, a, o = {}) => person(x, y, s, { top: c, bottom: '#5a5f70', arm: arm(c, ...a, o.skin), ...o });
  const steam = (x, y, c = WHITE, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0q-6 -7 0 -14t0 -14" stroke="${c}" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
  const B = (x, y, s, z = 13, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const say = (x, y, w, h, tx, ty) => `<path d="M${tx - 9} ${y + h - 3}L${tx} ${ty}L${tx + 9} ${y + h - 3}Z" fill="${WHITE}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${WHITE}"/>`;
  const table = (y, h, c = '#d2a274', d = '#a9763f') => `<rect y="${y}" width="320" height="${h}" fill="${c}"/><rect y="${y + h - 14}" width="320" height="14" fill="${d}"/>`;
  const lens = (x, y, r, a = 45) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M${r} -4H${r + 24}Q${r + 29} -4 ${r + 29} 0T${r + 24} 4H${r}Z" fill="#8a5a34"/><circle cx="${x}" cy="${y}" r="${r + 5}" fill="#5d6c75"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f7fbfb"/>`;
  const flower = (x, y, s, c = '#e3949c', d = '#c96f7c') => `<g transform="translate(${x} ${y}) scale(${s})">${PET5.map(r => `<g transform="rotate(${r})"><path d="M0 -8C-10 -18 -25 -30 -23 -44C-20 -57 20 -57 23 -44C25 -30 10 -18 0 -8Z" fill="${c}"/><path d="M0 -12V-38M0 -14L-9 -32M0 -14L9 -32" stroke="${d}" stroke-width="2.400" stroke-linecap="round" opacity=".6"/></g>`).join('')}<circle r="13" fill="#e5b844"/><circle cx="-3" cy="-3" r="7" fill="#f2cf6b"/></g>`;
  // まるい そこに はめる だい。btl と おなじ めもり
  const cup = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -32H30V-4Q30 0 26 0H-26Q-30 0 -30 -4Z" fill="#46535a"/><path d="M15 -32H30V-4Q30 0 26 0H15Z" fill="#2f393f"/><path d="M-22 -26V-7" stroke="#8495a0" stroke-width="4" stroke-linecap="round"/></g>`;

  // ---------- えいごでは ----------
  add('pb-word-english', '320 220', 'えいごでいちばんよくつかわれるのはプラスチックボトル。こくさいてきなばめんなどではペットボトルともいう', `
    ${bg(220, '#d9cfbb')}<rect y="16" width="320" height="140" fill="#b9dbe6"/>${cloud(40, 118, 0.9)}${cloud(286, 108, 0.7)}<path d="M0 136Q160 122 320 136V156H0Z" fill="#9fbf93"/>
    <path d="M113 118L128 112H196Q212 113 216 121Q210 128 192 128H138Q126 126 113 118Z" fill="#fdfaf0"/><path d="M138 128H192Q210 128 216 121H126Q130 126 138 128Z" fill="#cdd6d9"/><path d="M113 118L108 98H119L132 113Z" fill="#c9634e"/>
    <path d="M106 16V156M214 16V156" stroke="#f3ead8" stroke-width="5"/><rect y="154" width="320" height="6" fill="#f3ead8"/><rect y="160" width="320" height="60" fill="#c0ad8c"/>
    <path d="M118 172H202L208 186H112Z" fill="#cf9a66"/><path d="M112 186H208V193H112Z" fill="#a06c40"/><path d="M122 193h7v21h-7zM191 193h7v21h-7z" fill="#8a5a34"/>${shadow(160, 180, 20, 3)}${btl(160, 180, 0.82, { l: WATER, cap: BLUE, label: PAPER })}
    ${kid(58, 208, 2.1, '#e09d62', [-9, -13, 15, -22], { hair: '#3f3a36' })}${kid(262, 208, 2.1, '#5f9f7f', [-15, -22, 9, -13], { hair: '#c98f4a', long: true })}
    ${say(8, 34, 112, 38, 58, 98)}${T(64, 58, 'ペットボトル', 14)}${say(194, 34, 122, 46, 262, 102)}${T(255, 53, 'プラスチック', 14)}${T(255, 71, 'ボトル', 14)}
    ${tag(64, 20, 'にほん')}${tag(255, 20, 'えいご')}${tag(160, 204, 'ペット ボトル とも', null, null, 11.5)}`);

  // ---------- 三角の マークの した ----------
  add('pb-look-words', '320 230', 'さんかくのマークのしたのピー・イー・ティーの3もじをさがす', `
    ${room(230, 168, '#dfe9dc', '#cfa878')}
    ${kid(44, 222, 2.5, '#6a98bd', [-9, -13, 14, -22], { hair: '#6b4a35' })}
    ${shadow(120, 200, 36, 5)}${btl(120, 200, 1.200, { l: WATER, cap: BLUE, label: PAPER })}<circle cx="80" cy="168" r="6" fill="#f3cfae"/>
    <path d="M117 131L109 145H125Z" fill="none" stroke="#6f7f88" stroke-width="2" stroke-linejoin="round"/>${`<path d="M110 153h14" stroke="#6f7f88" stroke-width="3" stroke-dasharray="3.500 1.700"/>`}
    <circle cx="117" cy="143" r="15" fill="none" stroke="#c9634e" stroke-width="3"/><path d="M125 130L172 60M129 153L182 156" stroke="#c9634e" stroke-width="1.600"/>
    ${lens(226, 104, 66, 48)}
    <g fill="none" stroke="#4a5a63" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M231 58L249 90"/><path d="M243 101H207"/><path d="M201 91L218 60"/></g><path d="M254 99L243 93L254 86.500ZM200 106L210 101L201 94.500ZM224 52L213 58L224.500 65Z" fill="#4a5a63"/>
    ${B(226, 95, '1', 19)}${B(226, 141, 'PET', 28, '#a84c39')}
    ${tag(160, 17, 'さんかくの マークの した', null, null, 13)}${tag(208, 215, 'ピー・イー・ティーは なんの もじ？', null, null, 12)}`);

  // ---------- ポリを さがす ----------
  {
    const chain = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${110 + i * 16}" cy="238" r="7" fill="${i % 2 ? '#e5b844' : '#6a98bd'}"/><circle cx="${108 + i * 16}" cy="236" r="2.200" fill="#fff" opacity=".7"/>`).join('');
    add('pb-look-poly', '320 252', 'ポリエステル、ポリエチレンテレフタレート、ポリぶくろ。ポリがつくなまえをいえのなかでさがす', `
      ${room(252, 178, '#f1e0cb', '#c99e6b')}
      <path d="M14 34H118" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><path d="M66 34v8" stroke="#6b5a4c" stroke-width="2.400"/><path d="M66 40L88 52H44Z" fill="#c98f5c"/><path d="M54 48Q66 58 78 48L96 56L106 84L92 89L88 80V126H44V80L40 89L26 84L36 56Z" fill="#6a98bd"/><path d="M78 48L96 56L106 84L92 89L88 80V126H76Q82 80 72 53Z" fill="#4f7fa8"/><path d="M54 48Q66 58 78 48L74 46H58Z" fill="#3b6285"/><path d="M59 55H73V68H59Z" fill="${WHITE}"/><path d="M62 59h8M62 63h6" stroke="#8d9ca4" stroke-width="1.500"/>
      <circle cx="262" cy="36" r="4" fill="#8a6449"/><path d="M243 74Q246 38 262 38T281 74" stroke="#cfdfe2" stroke-width="6" fill="none"/><path d="M234 68H290L296 126Q262 134 228 126Z" fill="#e6f0f1"/><path d="M276 68H290L296 126Q288 129 278 130Z" fill="#bfd3d8"/><path d="M242 78L238 118M256 80V122" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="268" cy="112" r="11" fill="#e0705c" opacity=".55"/><circle cx="250" cy="114" r="9" fill="#e5b844" opacity=".55"/>
      <path d="M134 160H226V168H134Z" fill="#b98458"/><path d="M140 168h7v30h-7zM213 168h7v30h-7z" fill="#8a5a34"/>${btl(196, 160, 0.78, { l: WATER, cap: GREEN, label: GREEN })}
      ${kid(52, 214, 1.7, '#e09d62', [-9, -13, 15, -22], { hair: '#5a4334', long: true })}<path d="M78 177l10 -7" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><circle cx="96" cy="162" r="11" fill="#dceff4" stroke="#5d6c75" stroke-width="3.500"/>
      ${tag(66, 16, 'ポリエステル', 66, 58)}${tag(262, 16, 'ポリぶくろ', 262, 86)}${tag(222, 190, 'ポリエチレン テレフタレート', 196, 150, 12)}
      ${tag(182, 215, '「ポリ」＝ たくさん つながる', null, null, 13)}<path d="M110 238H254" stroke="#8a6449" stroke-width="3"/>${chain}`);
  }

  // ---------- はなびらの ような ----------
  add('pb-petal-name', '320 232', 'まるみのある5まいのはなびらにみえるので、ペタロイドがたとよぶ。ペタロイドはえいごではなびらのような', `
    ${bg(232, '#bfdde8')}${cloud(150, 26, 0.8)}<path d="M0 128Q80 104 170 122T320 112V232H0Z" fill="#9cc08c"/><path d="M0 170Q120 150 320 172V232H0Z" fill="#7fa973"/>
    <path d="M238 150C236 176 240 200 242 232" stroke="#4f8a5c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M240 192Q266 168 288 180Q272 202 241 200Z" fill="#5f9f7f"/><path d="M239 184Q214 166 200 178Q212 194 240 194Z" fill="#4f8a5c"/>${flower(238, 100, 1.08)}
    <path d="M36 0H132L144 96H22Z" fill="#cfe6ee"/><path d="M106 0H132L144 96H112Z" fill="#8fbfd0"/><path d="M44 8L38 50" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="83" cy="100" r="66" fill="#4f8fae"/>${under(83, 100, 1.08)}
    ${B(160, 112, '＝', 26)}
    ${tag(83, 188, 'そこ', null, null, 13)}${tag(246, 188, 'はなびらの ような', null, null, 13)}${tag(83, 213, 'ペタロイドがた', null, null, 12)}`);

  // ---------- おんどと あつりょく ----------
  {
    const col = (x, t, p, c, d) => { const h = p * 14; return `<rect x="${x + 2}" y="${178 - h}" width="32" height="${h}" fill="${c}"/><rect x="${x + 23}" y="${178 - h}" width="11" height="${h}" fill="${d}"/><rect x="${x + 2}" y="${178 - h}" width="32" height="4" fill="#fff" opacity=".4"/>${shadow(x - 26, 180, 22, 3)}${btl(x - 26, 180, 0.72, { foot: 'petal', cap: RED, bub: 1 })}${tag(x + 18, 166 - h, `やく ${p}`, null, null, 13)}${tag(x, 200, `${t}ど`, null, null, 14)}`; };
    add('pb-pressure-temp', '320 220', 'つくりたてのたんさんいんりょうのなかは、20どでやく4きあつ、30どでやく5きあつ、50どでやく8きあつ', `
      ${bg(220, '#cfe3ea')}<path d="M107 0H214V180H107Z" fill="#f3e0b4"/><path d="M214 0H320V180H214Z" fill="#f3c39c"/><path d="M0 178H320V220H0Z" fill="#b98458"/><path d="M0 178H320V183H0Z" fill="#d2a274"/>${col(53.5, 20, 4, '#e0a066', '#c47f45')}${col(160, 30, 5, '#dd8452', '#bd6536')}${col(266.5, 50, 8, '#c9634e', '#a84c39')}
      ${tag(112, 20, 'なかの あつりょく（きあつ）', null, null, 13)}`);
  }

  // ---------- はれつ ----------
  add('pb-burst', '320 230', 'たいあつようのボトルは、やく19から23きあつではれつした。ふだんのなかのあつりょくより、ずっとつよい', `
    ${bg(230, '#c9d6d8')}<path d="M0 0H130V190H0Z" fill="#e8dcc6"/><rect y="186" width="320" height="44" fill="#8d9ca4"/><rect y="186" width="320" height="5" fill="#dfe6e8"/><path d="M0 186H130V230H0Z" fill="#b98458"/><path d="M0 186H130V191H0Z" fill="#d2a274"/>
    ${shadow(40, 190, 26, 3)}${btl(40, 190, 0.86, { foot: 'petal', cap: RED, bub: 1, label: RED })}
    <path d="M78 138H110V186H78Z" fill="#e0a066"/><path d="M99 138H110V186H99Z" fill="#c47f45"/>${tag(94, 124, '〜8', null, null, 13)}
    <path d="M140 26H250V186H140Z" fill="#6f7f88"/><path d="M147 33H243V186H147Z" fill="#46535a"/>
    <path d="M195 62L204 88L226 72L217 98L242 104L219 116L236 140L209 132L203 160L191 134L166 148L175 122L149 114L174 102L160 76L184 88Z" fill="#f2cf6b"/>
    <path d="M186 74H204V92H186Z" fill="#d9eef5" transform="rotate(18 195 74) translate(4 -16)"/><path d="M185 40H209V56H185Z" fill="#c9634e" transform="rotate(20 197 48)"/>
    <path d="M176 84Q184 90 184 100L178 108L186 118L174 128L170 116V98Q170 90 176 84Z" fill="#d3eaf1"/><path d="M212 88Q222 92 222 104V126L212 130L215 118L206 110L213 100Z" fill="#8fbfd0"/><path d="M168 150L174 142L184 152L194 144L204 153L214 146L224 154V174C224 182 221 186 216 186H209C206 186 206 176 203 176S201 186 198 186H190C187 186 188 176 185 176S183 186 180 186H174C170 186 168 180 168 172Z" fill="#e6b15c"/><path d="M212 148L214 146L224 154V174C224 182 221 186 216 186H209Q214 170 212 148Z" fill="#c98f3a"/>
    ${[[158, 66, 4], [232, 62, 5], [156, 134, 4], [236, 122, 4], [214, 72, 3], [190, 128, 4], [200, 106, 5], [160, 94, 3], [228, 152, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6b15c"/>`).join('')}
    <path d="M147 33H243V186H147Z" fill="#cfe6ee" opacity=".14"/><path d="M160 33L147 60V90L178 33Z" fill="#fff" opacity=".2"/>
    <path d="M264 72H298V186H264Z" fill="#c9634e"/><path d="M287 72H298V186H287Z" fill="#a84c39"/><path d="M264 48H298V72H264Z" fill="#e39a88"/><path d="M264 56L272 48M264 68L284 48M272 72L296 48M284 72L298 58" stroke="#c9634e" stroke-width="2.400"/>${tag(273, 32, '19〜23', null, null, 13)}
    ${tag(64, 210, 'ふだん', null, null, 13)}${tag(222, 210, 'はれつ', null, null, 13)}${tag(65, 20, 'なかの きあつ', null, null, 13)}`);

  // ---------- たいらな そこだと ----------
  add('pet-flat-bulge', '320 230', 'そこがたいらだと、たんさんにおされてまるくふくらみ、ぐらぐらしてたてなくなる', `
    ${bg(230, '#d5e3dc')}<path d="M24 0H132V78H24Z" fill="${WHITE}"/><path d="M29 0H75V73H29ZM81 0H127V73H81Z" fill="#b9dbe6"/>${table(172, 58)}
    ${shadow(76, 188, 38, 5)}${btl(76, 188, 1.12, { cap: RED, bub: 1 })}${arrow(76, 180, 180, 20, '#c9634e', 8)}${arrow(56, 180, 180, 14, '#c9634e', 6)}${arrow(96, 180, 180, 14, '#c9634e', 6)}
    ${arrow(178, 128, 90, 30, '#e09d62', 9)}${tag(151, 104, 'おされる', null, null, 13)}
    ${shadow(238, 189, 34, 5)}${btl(238, 188, 1.12, { foot: 'round', cap: RED, bub: 1, r: 13 })}${arrow(238, 184, 180, 26, '#c9634e', 8)}
    <path d="M202 66q-12 12 -12 28M210 80q-8 8 -8 18M300 54q10 14 8 30M290 62q7 10 6 21" stroke="#6b5a4c" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(76, 210, 'たいらな そこ', 90, 187, 13)}${tag(238, 210, 'ふくらんで ぐらぐら', null, null, 13)}`);

  // ---------- あつい そこと 5ほんの あし ----------
  {
    const nums = PET5.map((a, i) => { const r = a * Math.PI / 180; return B(+(240 + 45 * Math.sin(r)).toFixed(1), +(108 - 45 * Math.cos(r) + 5).toFixed(1), i + 1, 15); }).join('');
    add('pet-bottom-thick-legs', '320 220', 'たんさんのボトルは、そこをあつくして、5ほんのあしでたつ', `
      ${bg(220, '#f3dcc0')}<path d="M164 0H320V220H164Z" fill="#dbe6da"/><path d="M0 172H164V220H0Z" fill="#c98f5c"/><path d="M0 172H164V177H0Z" fill="#dcae80"/>
      ${shadow(84, 180, 62, 6)}<path d="M28 0H140V144C140 166 136 178 126 178H112C104 178 106 158 100 158S96 178 92 178H76C72 178 74 158 68 158S64 178 56 178H42C32 178 28 166 28 144Z" fill="#5f9fbd"/><path d="M33 0H135V136C135 152 131 162 122 162H117C109 162 110 141 100 141S92 162 88 162H80C76 162 78 141 68 141S59 162 51 162H46C37 162 33 152 33 136Z" fill="#e6b15c"/><path d="M116 0H135V136C135 152 131 162 122 162H117Q120 80 116 0Z" fill="#c98f3a"/><path d="M44 10V56" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>
      ${[[60, 88, 4], [84, 60, 5], [98, 104, 4], [54, 124, 3], [106, 74, 3], [76, 116, 4], [90, 26, 4], [66, 40, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/>`).join('')}${arrow(84, 132, 180, 18, '#c9634e', 8)}
      <circle cx="240" cy="108" r="67" fill="${WHITE}"/>${under(240, 108, 1.08)}${nums}
      ${tag(84, 202, 'そこを あつく', 68, 150, 13)}${tag(240, 20, 'したから みると', null, null, 12)}${tag(240, 202, 'あしは 5ほん', null, null, 13)}`);
  }

  // ---------- しょうゆから のみものへ ----------
  add('pb-soy-to-drink', '320 220', '1977ねんにしょうゆ、5ねんごの1982ねんにのみものにもつかえるようになった', `
    ${bg(220, '#f0ddc0')}<path d="M160 0H320V220H160Z" fill="#bfdde8"/>${cloud(296, 34, 0.7)}<path d="M160 132Q240 112 320 128V220H160Z" fill="#9cc08c"/><path d="M8 24H112V30H8Z" fill="#b98458"/><path d="M20 24V8H34V24ZM40 24V12H52V24Z" fill="#6a98bd"/><path d="M60 24Q60 10 74 10T88 24Z" fill="#c9634e"/>
    <path d="M0 160H160V220H0Z" fill="#c98f5c"/><path d="M0 160H160V166H0Z" fill="#dcae80"/>
    ${shadow(62, 178, 30, 4)}${btl(62, 178, 0.96, { l: SOY, cap: RED, label: ['#e5b844', '#b98a2c'], lv: -96 })}${B(60, 134, 'しょうゆ', 11.5, '#4a2c22')}
    ${shadow(122, 182, 26, 3)}<path d="M96 172H148Q146 184 130 184H114Q98 184 96 172Z" fill="#fdfaf0"/><path d="M106 158H138V173H106Z" fill="#fffdf4"/><path d="M130 158H138V173H130Z" fill="#dcd8c8"/><path d="M114 158q8 -5 16 0v5h-16z" fill="#5a3524"/>
    <path d="M196 180L306 172L320 190H186Z" fill="#e3949c"/>${shadow(252, 184, 30, 4)}${btl(252, 184, 0.96, { l: FRUIT, foot: 'petal', cap: PAPER, label: BLUE })}${B(250, 138, 'のみもの', 11.5, '#fff')}
    ${arrow(190, 96, 90, 48, '#e09d62', 10)}${tag(158, 72, '5ねん', null, null, 14)}
    ${tag(68, 203, '1977 しょうゆ', null, null, 13)}${tag(250, 203, '1982 のみもの', null, null, 13)}`);

  // ---------- ベースカップを はめる ----------
  add('pb-base-cup', '320 230', '1977ねんのさいしょのペットのペプシのボトルは、べつにつくったポリエチレンのベースカップをはめてたたせていた', `
    ${bg(230, '#cbd6d3')}<path d="M0 0H320V34H0Z" fill="#a9b8b5"/><path d="M0 178H320V230H0Z" fill="#5d6c75"/><path d="M0 172H320V184H0Z" fill="#8d9ca4"/><path d="M0 172H320V175H0Z" fill="#c3ced2"/>${[20, 76, 132, 188, 244, 300].map(x => `<circle cx="${x}" cy="193" r="7" fill="#46535a"/><circle cx="${x}" cy="193" r="3" fill="#8d9ca4"/>`).join('')}
    <path d="M46 34H70V42H46Z" fill="#6f7f88"/><path d="M40 42H76V48H72V56H67V48H49V56H44V48H40Z" fill="#46535a"/>${btl(58, 164, 0.84, { l: COLA, foot: 'round', cap: PAPER, label: BLUE })}<path d="M44 50h28v5h-28z" fill="#46535a"/>
    ${B(106, 128, '＋', 24)}${shadow(154, 175, 34, 4)}${cup(154, 174, 1)}<ellipse cx="154" cy="142" rx="30" ry="6" fill="#2f393f"/><ellipse cx="154" cy="143.500" rx="24" ry="3.600" fill="#1f272b"/>
    ${arrow(218, 124, 90, 20, '#e09d62', 10)}${shadow(268, 175, 36, 4)}${btl(268, 173, 1, { l: COLA, foot: 'round', cap: PAPER, label: BLUE })}${cup(268, 174, 1)}
    ${tag(176, 18, '1977ねん さいしょの ボトル', null, null, 13)}${tag(58, 212, 'ボトル', 58, 160, 13)}${tag(154, 212, 'ベースカップ', 154, 160, 13)}${tag(268, 212, 'はめて たつ', null, null, 13)}`);

  // ---------- ベースカップを なくした わけ ----------
  {
    const coin = (x, y) => `<ellipse cx="${x}" cy="${y + 4}" rx="13" ry="4.500" fill="#a87a2c"/><path d="M${x - 13} ${y}h26v4h-26z" fill="#b98a2c"/><ellipse cx="${x}" cy="${y}" rx="13" ry="4.500" fill="#e5b844"/><ellipse cx="${x}" cy="${y}" rx="8" ry="2.400" fill="#f2cf6b"/>`;
    add('pb-base-cup-why', '320 230', 'ベースカップは、おかねがよけいにかかり、リサイクルのときにはずしてわけなければならなかった。だからボトルにあしをつけてなくした', `
      ${bg(230, '#f0ddc0')}<path d="M100 0H214V230H100Z" fill="#d6e2dc"/><path d="M214 0H320V230H214Z" fill="#cbdfe8"/><rect y="178" width="320" height="52" fill="#b99a72"/><rect y="178" width="320" height="4" fill="#d6bb94"/>
      ${shadow(50, 192, 42, 4)}${cup(36, 192, 0.86)}${tag(50, 212, 'ベースカップ', 40, 180, 12)}${[190, 183, 176, 169, 162, 155].map(y => coin(80, y - 1)).join('')}${coin(76, 142)}<path d="M76 128v-9M64 132l-5 -7M88 132l5 -7" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/>
      ${T(50, 30, 'おかねが', 13)}${T(50, 48, 'かかる', 13)}
      ${kid(157, 196, 2.35, '#5f9f7f', [-13, -26, 13, -26], { hair: '#5a4334', mouth: 'M-1.500 -26.800H1.500' })}<g transform="translate(3 2)">${btl(121, 138, 0.52, { l: null, foot: 'round' })}</g>${cup(190, 144, 0.56)}<path d="M136 120H168M136 120l5 -4M136 120l5 4" stroke="none"/>
      <path d="M104 164H142L138 200H108Z" fill="#6a98bd"/><path d="M131 164H142L138 200H128Z" fill="#4f7fa8"/><path d="M172 164H210L206 200H176Z" fill="#8d9ca4"/><path d="M199 164H210L206 200H196Z" fill="#6f7f88"/>${arrow(123, 161, 180, 12, '#e09d62', 6)}${arrow(191, 161, 180, 10, '#e09d62', 6)}
      ${T(157, 30, 'リサイクルで', 13)}${T(157, 48, 'はずす', 13)}
      ${arrow(236, 110, 90, 18, '#e09d62', 10)}${shadow(276, 194, 32, 4)}${btl(276, 193, 0.94, { l: COLA, foot: 'petal', cap: PAPER, label: BLUE })}
      ${T(267, 30, 'ボトルに', 13)}${T(267, 48, 'あしを つける', 13)}${tag(262, 214, 'あし', 260, 189, 12)}`);
  }

  // ---------- 1971ねんの とっきょ ----------
  add('pb-1971-legs', '320 230', '1971ねんのとっきょ。はんきゅうにちかいそこから、なかがからのあしがなんぼんもでて、あしのさきのたいらなところでたつボトル', `
    ${bg(230, '#a9763f')}<path d="M0 176H320V230H0Z" fill="#c98f5c"/><path d="M0 176H320V181H0Z" fill="#dcae80"/><path d="M22 0H298V176H22Z" fill="#8a5a34" opacity=".5"/><path d="M30 0H290V170H30Z" fill="#3f6a8c"/>
    <path d="M30 34H290M30 68H290M30 102H290M30 136H290M64 0V170M98 0V170M132 0V170M166 0V170M200 0V170M234 0V170M268 0V170" stroke="#5c87a8" stroke-width="1"/>
    ${shadow(160, 196, 74, 7)}
    <path d="M126 128L122 190H142L146 140ZM174 140L178 190H198L194 128Z" fill="#7fb5c9"/>
    <path d="M100 0H220V100C220 176 100 176 100 100Z" fill="#cfe6ee"/><path d="M196 0H220V100C220 130 202 148 178 154Q200 110 196 36Z" fill="#8fbfd0"/><path d="M112 46V96" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <g fill="#b0d8e5"><path d="M100 104L94 188Q94 192 98 192H118Q122 192 122 188L128 146Q106 134 100 104Z"/><path d="M144 154L148 192Q148 196 152 196H168Q172 196 172 192L176 154Q160 160 144 154Z"/><path d="M220 104L226 188Q226 192 222 192H202Q198 192 198 188L192 146Q214 134 220 104Z"/></g>
    <g fill="#eef8fb"><path d="M105 134L100 184H116L121 150Q111 144 105 134Z"/><path d="M151 162L154 189H166L169 162Q160 164 151 162Z"/><path d="M215 134L220 184H204L199 150Q209 144 215 134Z"/></g>
    <path d="M94 186H122V190Q121 192 118 192H98Q94 192 94 188ZM148 190H172V194Q171 196 168 196H152Q148 196 148 192ZM198 186H226V190Q225 192 222 192H202Q198 192 198 188Z" fill="#5f9fbd"/>
    ${tag(160, 18, '1971ねんの とっきょ', null, null, 14)}${tag(272, 104, 'まるい そこ', 204, 130, 12)}${tag(50, 140, 'なかは から', 110, 166, 12)}${tag(160, 215, 'あしで たつ', 160, 193, 13)}`);

  // ---------- だいから あしへ ----------
  {
    const st = (x, y, c, d) => `<path d="M${x - 46} ${y}H${x + 46}V190H${x - 46}Z" fill="${c}"/><path d="M${x + 32} ${y}H${x + 46}V190H${x + 32}Z" fill="${d}"/><path d="M${x - 49} ${y - 4}H${x + 49}V${y + 3}H${x - 49}Z" fill="#fdfaf0"/>${shadow(x, y - 3, 32, 3)}`;
    add('pet-bottom-history', '320 240', 'さいしょのころのたんさんのボトルは、べつのだいをはめてたてた。まるいそこにあしをはやしたかたちをへて、いまのはなびらのかたちになった', `
      ${bg(240, '#d9d3c4')}<path d="M0 0H320V12H0Z" fill="#c4bba6"/>${[54, 160, 266].map(x => `<path d="M${x - 8} 12H${x + 8}L${x + 48} 174H${x - 48}Z" fill="#fff8dc" opacity=".5"/><path d="M${x - 9} 8h18v7h-18z" fill="#6f7f88"/>`).join('')}<path d="M0 178H320V240H0Z" fill="#a98a63"/>
      ${st(54, 170, '#8fa39b', '#74887f')}${st(160, 170, '#8fa39b', '#74887f')}${st(266, 170, '#8fa39b', '#74887f')}
      ${btl(54, 164, 0.96, { l: COLA, foot: 'round', cap: PAPER, label: BLUE })}${cup(54, 166, 0.96)}
      ${btl(160, 153, 0.9, { l: COLA, foot: 'round', cap: PAPER, label: BLUE })}<path d="M134.500 128L132 166H146L149 149.500Q137 145 134.500 128ZM185.500 128L188 166H174L171 149.500Q183 145 185.500 128ZM153 150L153.500 167H166.500L167 150Q160 153 153 150Z" fill="#a9d3e1"/><path d="M185.500 128L188 166H182L181 143Q184.500 137 185.500 128Z" fill="#7fb0c2"/><path d="M138 142L137 162M157 156V163" stroke="#eef8fb" stroke-width="3" stroke-linecap="round"/>
      ${btl(266, 166, 0.96, { l: COLA, foot: 'petal', cap: RED, label: BLUE })}
      ${arrow(118, 96, 90, 16, '#e09d62', 9)}${arrow(224, 96, 90, 16, '#e09d62', 9)}
      ${T(54, 207, 'べつの だいを', 13, WHITE)}${T(54, 225, 'はめる', 13, WHITE)}${T(160, 207, 'まるい そこに', 13, WHITE)}${T(160, 225, 'あしを はやす', 13, WHITE)}${T(266, 207, 'いまの', 13, WHITE)}${T(266, 225, 'はなびらがた', 13, WHITE)}`);
  }

  // ---------- おすと ひっぱる ----------
  add('pet-push-vs-pull', '320 240', 'たんさんはなかからおす。あついままつめたおちゃは、ひえるとなかからひっぱられる', `
    ${bg(240, '#f6dfbb')}<path d="M160 0H320V240H160Z" fill="#c3dbe6"/><path d="M0 174H160V240H0Z" fill="#c98f5c"/><path d="M160 174H320V240H160Z" fill="#7f9dac"/><path d="M0 174H160V179H0Z" fill="#dcae80"/><path d="M160 174H320V179H160Z" fill="#a9c3cf"/>
    ${shadow(80, 188, 38, 5)}${btl(80, 188, 1.22, { foot: 'petal', cap: RED, bub: 1 })}${arrow(38, 124, -90, 28, '#c9634e', 9)}${arrow(122, 124, 90, 28, '#c9634e', 9)}${arrow(80, 90, 0, 22, '#c9634e', 9)}
    ${shadow(240, 188, 38, 5)}${btl(240, 188, 1.22, { l: TEA, foot: 'dent', cap: PAPER, w: 1 })}${arrow(234, 124, 90, 32, '#4f7fa8', 9)}${arrow(246, 124, -90, 32, '#4f7fa8', 9)}
    <path d="M182 26v16M175 30l14 8M189 30l-14 8M298 46v16M291 50l14 8M305 50l-14 8M296 150v12M291 153l10 6M301 153l-10 6" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/>
    ${tag(80, 215, 'たんさん：おす', null, null, 13)}${tag(240, 204, 'あつい おちゃ：', null, null, 12)}${tag(240, 227, 'ひえると ひっぱる', null, null, 13)}`);

  // ---------- あつい まま つめる ボトル ----------
  const fill = (x, y) => `<path d="M${x - 24} 0H${x + 24}V${y - 26}H${x - 24}Z" fill="#8d9ca4"/><path d="M${x + 10} 0H${x + 24}V${y - 26}H${x + 10}Z" fill="#6f7f88"/><path d="M${x - 14} ${y - 26}H${x + 14}L${x + 6} ${y - 10}H${x - 6}Z" fill="#b7c3c8"/><path d="M${x + 5} ${y - 26}H${x + 14}L${x + 6} ${y - 10}H${x + 1}Z" fill="#8d9ca4"/>`;
  add('pb-hotfill-ribs', '320 236', 'あついままつめるボトルは、おもくつくるか、へこみをうけとめるでこぼこをつける。くちもしろくけっしょうか', `
    ${bg(236, '#b5c9c6')}<path d="M0 0H320V14H0Z" fill="#93aaa6"/><path d="M0 194H320V236H0Z" fill="#5d6c75"/><path d="M0 188H320V198H0Z" fill="#8d9ca4"/><path d="M0 188H320V191H0Z" fill="#c3ced2"/>
    ${fill(84, 34)}${shadow(84, 191, 44, 5)}${btl(84, 190, 1.18, { l: TEA, w: 1, ribs: 1 })}<path d="M62 188Q84 170 106 188Z" fill="#8f9a48"/><path d="M62 188Q84 170 106 188" stroke="#e3ecb8" stroke-width="2.200" fill="none"/>
    ${steam(44, 70)}${steam(30, 96, WHITE, 0.8)}${steam(128, 72)}
    ${tag(236, 44, 'くち：しろい', 88, 45, 13)}${tag(236, 106, 'どう：でこぼこ', 112, 121, 13)}${tag(236, 162, 'そこ：へこみを うける', 98, 183, 13)}
    ${T(160, 220, 'おもく つくるか、でこぼこを つける', 13, WHITE)}`);

  // ---------- おもい ボトルと かるい ボトル ----------
  add('pet-aseptic-light', '320 256', 'あついままつめるボトルはあつくておもい。ふつうのおんどできんがはいらないようにつめれば、かるいボトルでよい', `
    ${bg(256, '#f3d9b8')}<path d="M160 0H320V256H160Z" fill="#cfe3e6"/><path d="M0 194H320V256H0Z" fill="#a9764a"/><path d="M0 194H320V199H0Z" fill="#c98f5c"/>
    ${shadow(160, 200, 40, 5)}<path d="M156 32H164V192H156Z" fill="#b98a2c"/><path d="M160 32H164V192H160Z" fill="#94691d"/><path d="M128 200Q130 188 160 188T192 200Z" fill="#b98a2c"/><path d="M160 188Q190 188 192 200H164Z" fill="#94691d"/>
    <path d="M66 46L254 16" stroke="#d3a53f" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="31" r="8" fill="#e5b844"/>
    <path d="M66 46L26 172M66 46L106 172M254 16L214 142M254 16L294 142" stroke="#8d7a55" stroke-width="1.800"/>
    ${btl(66, 172, 0.86, { l: null, w: 1, ribs: 1, thick: 1 })}${btl(254, 142, 0.86, { l: null })}
    <path d="M20 171H112Q108 184 66 184T20 171Z" fill="#d3a53f"/><path d="M84 171H112Q108 182 78 184Q86 178 84 171Z" fill="#b98a2c"/><path d="M208 141H300Q296 154 254 154T208 141Z" fill="#d3a53f"/><path d="M272 141H300Q296 152 266 154Q274 148 272 141Z" fill="#b98a2c"/>
    ${steam(30, 96, '#d0573f')}${steam(106, 100, '#d0573f')}${tag(134, 142, 'おもい', 92, 132, 13)}${tag(196, 78, 'かるい', 236, 98, 13)}
    ${T(80, 226, 'あつい まま つめる', 13, WHITE)}${T(240, 219, 'きんを いれずに', 13, WHITE)}${T(240, 238, 'ふつうの おんどで', 13, WHITE)}`);

  // ---------- したから くらべる ----------
  {
    const body = (x, c, d) => `<path d="M${x - 44} 0H${x + 44}L${x + 56} 96H${x - 56}Z" fill="${c}"/><path d="M${x + 20} 0H${x + 44}L${x + 56} 96H${x + 26}Z" fill="${d}"/><path d="M${x - 34} 8L${x - 40} 44" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
    add('pet-look-compare', '320 240', 'たんさんとおちゃのボトルをならべて、そこをしたからのぞいてくらべよう', `
      ${bg(240, '#f1e0cb')}<path d="M0 0H320V6H0Z" fill="#dcc6a6"/>
      ${body(76, SODA[0], SODA[1])}${under(76, 104, 1.03, ['#c08430', '#dda54c', '#f0c67c', '#fbe6bd'])}
      ${body(244, TEA[0], TEA[1])}<circle cx="244" cy="104" r="60" fill="#87924a"/><circle cx="244" cy="104" r="50" fill="#a5b05c"/><circle cx="244" cy="104" r="42" fill="#7c8742"/><circle cx="244" cy="106" r="38" fill="#94a04e"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path transform="rotate(${r} 244 105)" d="M244 89V73" stroke="#c5cf86" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle cx="244" cy="105" r="9" fill="#c5cf86"/><path d="M196 84A52 52 0 0 1 226 55" stroke="#dfe6ae" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${kid(160, 246, 1.75, '#6a98bd', [-15, -40, 15, -40], { hair: '#5a4334', mouth: 'M-1.500 -27.600Q0 -24.500 1.500 -27.600Z' })}
      ${tag(160, 22, 'そこを したから のぞこう', null, null, 13)}${tag(66, 184, 'たんさん：あしは？', null, null, 12)}${tag(251, 184, 'おちゃ：どう ちがう？', null, null, 11.5)}`);
  }

  // ---------- よそうしてから ----------
  {
    const think = (x, y) => `<path d="M${x - 44} ${y + 38}Q${x - 66} ${y + 36} ${x - 64} ${y + 14}Q${x - 74} ${y - 10} ${x - 56} ${y - 22}Q${x - 50} ${y - 44} ${x - 24} ${y - 40}Q${x} ${y - 54} ${x + 24} ${y - 40}Q${x + 50} ${y - 44} ${x + 56} ${y - 22}Q${x + 74} ${y - 10} ${x + 64} ${y + 14}Q${x + 66} ${y + 36} ${x + 44} ${y + 38}Q${x} ${y + 50} ${x - 44} ${y + 38}Z" fill="${WHITE}"/>`;
    add('pb-look-predict', '320 250', 'このボトルはなかからおされる？ひっぱられる？とよそうしてから、ラベルのたんさんのもじやホットようかをたしかめる', `
      ${room(250, 178, '#c5dbd6', '#cda474')}
      ${think(78, 76)}${think(242, 76)}<circle cx="100" cy="130" r="6" fill="${WHITE}"/><circle cx="104" cy="145" r="4" fill="${WHITE}"/>
      ${btl(78, 113, 0.4, { foot: 'petal', cap: RED })}${arrow(38, 92, -90, 18, '#c9634e', 8)}${arrow(118, 92, 90, 18, '#c9634e', 8)}
      ${btl(242, 113, 0.4, { l: TEA, foot: 'dent', cap: PAPER, w: 1 })}${arrow(228, 92, 90, 24, '#4f7fa8', 8)}${arrow(256, 92, -90, 24, '#4f7fa8', 8)}
      ${kid(108, 238, 2.05, '#e09d62', [-9, -13, 18, -17], { hair: '#5a4334', mouth: 'M-1.500 -27H1.500' })}
      ${shadow(172, 226, 28, 4)}${btl(172, 226, 0.8, { l: ['#c9b48c', '#a48f68'], cap: BLUE, label: PAPER })}${B(169, 193, '？', 19, '#a84c39')}<circle cx="147" cy="203" r="4.200" fill="#f3cfae"/>
      ${T(78, 50, 'おされる？', 13)}${T(242, 50, 'ひっぱられる？', 13)}${tag(160, 18, 'よそうしてから ラベルを みる', null, null, 13)}
      ${tag(264, 162, 'たんさん？', 189, 180)}${tag(264, 196, 'ホットよう？', 189, 192)}`);
  }

  // ---------- くちの いろ ----------
  add('pb-neck-kinds', '320 230', 'たいねつようはくちがしろい、むきんじゅうてんようはとうめい、たいあつようはとうめい、たいねつあつようはしろい', `
    ${bg(230, '#5f8f95')}<path d="M0 0H320V16H0Z" fill="#a9763f"/><path d="M0 16H320V22H0Z" fill="#487479"/><path d="M0 174H320V230H0Z" fill="#a9763f"/><path d="M0 170H320V182H0Z" fill="#d2a274"/><path d="M80 184V230M160 184V230M240 184V230" stroke="#8a5a34" stroke-width="2"/>
    ${[40, 120, 200, 280].map(x => shadow(x, 174, 32, 4, 0.25)).join('')}
    ${btl(40, 174, 1.02, { l: TEA, w: 1, ribs: 1 })}${btl(120, 174, 1.02, { l: WATER })}${btl(200, 174, 1.02, { foot: 'petal', bub: 1 })}${btl(280, 174, 1.02, { l: FRUIT, foot: 'petal', bub: 1, w: 1 })}
    ${T(40, 201, 'たいねつ', 12, WHITE)}${T(120, 201, 'むきん', 12, WHITE)}${T(200, 201, 'たいあつ', 12, WHITE)}${T(280, 201, 'たいねつあつ', 12, WHITE)}
    ${B(40, 219, 'くち しろ', 12, '#ffe9b8')}${T(120, 219, 'くち とうめい', 11.5, '#d8f1f7')}${T(200, 219, 'くち とうめい', 11.5, '#d8f1f7')}${B(280, 219, 'くち しろ', 12, '#ffe9b8')}`);

  // ---------- 80どを こえると ----------
  {
    const X = t => 40 + t * 1.6;
    add('pb-neck-soft', '320 226', 'ペットはやく80どをこえるとやわらかくなりはじめる', `
      ${bg(226, '#c9e0e8')}<path d="M168 0H320V226H168Z" fill="#f3c08f"/><path d="M0 138H168V226H0Z" fill="#8fb3c1"/><path d="M168 138H320V226H168Z" fill="#c77a4c"/><path d="M0 138H168V143H0Z" fill="#b5d1dc"/><path d="M168 138H320V143H168Z" fill="#e09d62"/>
      ${shadow(96, 146, 32, 4)}${btl(96, 146, 0.98, { l: null })}
      ${shadow(240, 146, 48, 5)}<path d="M206 62C196 54 190 66 198 74C206 82 212 78 214 90C216 104 200 112 198 126C196 142 200 147 210 147H272C290 147 292 134 284 122C274 108 270 96 256 86C240 76 226 80 218 72C214 68 212 64 206 62Z" fill="#dbeef4"/><path d="M256 86C270 96 274 108 284 122C292 134 290 147 272 147H254C270 138 268 104 246 81Z" fill="#96c3d3"/><path d="M212 118Q216 104 224 98" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M194 70L209 60" stroke="#96c3d3" stroke-width="4" stroke-linecap="round"/>
      ${steam(276, 92, '#d0573f', 0.9)}${steam(300, 106, '#d0573f', 0.9)}
      <rect x="28" y="160" width="264" height="30" rx="15" fill="${WHITE}"/><path d="M40 165H168V185H40Q33 185 33 175T40 165Z" fill="#8fc3dc"/><path d="M168 165H280Q287 165 287 175T280 185H168Z" fill="#e0825a"/>
      ${[0, 50, 100, 150].map(t => `<path d="M${X(t)} 186v9" stroke="${WHITE}" stroke-width="2.400"/>${T(X(t), 211, `${t}ど`, 13, WHITE)}`).join('')}
      ${T(102, 180, 'かたい', 13)}${T(230, 180, 'やわらかく', 13)}<path d="M168 28V192" stroke="#c9634e" stroke-width="3"/>${tag(168, 20, 'やく 80ど', null, null, 14)}`);
  }

  // ---------- あつい おちゃを つめる ----------
  add('pb-neck-hot-fill', '320 230', 'つめるおんどは83から91どで、やわらかくなりはじめるおんどよりたかい。だからくちをあついおんどにたえるようにしておく', `
    ${bg(230, '#e9cda6')}<path d="M0 0H320V14H0Z" fill="#cfae82"/><path d="M0 194H320V230H0Z" fill="#6f7f88"/><path d="M0 190H320V201H0Z" fill="#a9b8be"/>
    <path d="M36 28Q36 20 44 20T52 28V160A17 17 0 1 1 36 160Z" fill="${WHITE}"/><circle cx="44" cy="174" r="12" fill="#c9634e"/><path d="M44 174V56" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/><path d="M36 51.700H52V62H36Z" fill="#e5b844" opacity=".7"/><path d="M34 66H58" stroke="#4f7fa8" stroke-width="3"/>
    ${tag(106, 40, '83〜91ど', 48, 57, 13)}${tag(96, 78, '80ど', 56, 66, 13)}
    ${fill(196, 44)}<path d="M193 34H199V122H193Z" fill="#b3bd68"/>${shadow(196, 194, 42, 5)}${btl(196, 193, 1.14, { l: TEA, w: 1, ribs: 1, lv: -80 })}<path d="M193 34H199V44H193Z" fill="#b3bd68"/>
    ${steam(166, 58, '#d0573f')}${steam(228, 58, '#d0573f')}${steam(152, 84, '#d0573f', 0.8)}
    <path d="M276 110L206 54" stroke="${INK}" stroke-width="1.300"/><circle cx="206" cy="54" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="246" y="100" width="62" height="66" rx="14" fill="${WHITE}"/>${T(277, 119, 'くちを', 13)}${T(277, 138, 'ねつに', 13)}${T(277, 157, 'つよく', 13)}`);

  // ---------- くちだけ けっしょうに ----------
  {
    const nk = (x, w) => { const [a, b, c] = w ? ['#fffdf6', '#d3cec0', '#bdb6a6'] : ['#cfe9f1', '#9ccbdb', '#7fb0c2']; return `<path d="M${x - 24} 98H${x + 24}C${x + 26} 112 ${x + 46} 116 ${x + 50} 136H${x - 50}C${x - 46} 116 ${x - 26} 112 ${x - 24} 98Z" fill="#cfe9f1"/><path d="M${x + 14} 98H${x + 24}C${x + 26} 112 ${x + 46} 116 ${x + 50} 136H${x + 32}Q${x + 20} 118 ${x + 14} 98Z" fill="#9ccbdb"/><rect x="${x - 26}" y="46" width="52" height="46" fill="${a}"/><rect x="${x + 11}" y="46" width="15" height="46" fill="${b}"/><path d="M${x - 28} 65L${x + 28} 58M${x - 28} 80L${x + 28} 73" stroke="${c}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${x}" cy="46" rx="26" ry="6" fill="${a}"/><ellipse cx="${x}" cy="46" rx="20" ry="4" fill="${c}"/><rect x="${x - 35}" y="90" width="70" height="9" rx="4" fill="${a}"/><path d="M${x + 15} 90H${x + 31}Q${x + 35} 90 ${x + 35} 94.500T${x + 31} 99H${x + 15}Z" fill="${b}"/>`; };
    add('pb-neck-crystal', '320 230', 'くちだけを150から200どでねっすると、くさりがきちんとならんだけっしょうがふえ、かたくねつにつよくなり、しろくなる', `
      ${bg(230, '#7d9aa0')}<path d="M106 0H214V230H106Z" fill="#d98a5c"/><path d="M0 136H320V146H0Z" fill="#4f5d65"/>
      ${nk(54, 0)}${nk(266, 1)}
      <path d="M130 40H190V54H144V92H190V106H130Z" fill="#5d6c75"/><path d="M176 50V96M164 50V96M152 54V92" stroke="#f7b04a" stroke-width="5" stroke-linecap="round"/><path d="M130 40H190V44H130Z" fill="#8d9ca4"/>${arrow(208, 73, 90, 20, '#fbe3b0', 9)}
      ${steam(148, 34, '#fbe3b0', 0.7)}${steam(172, 34, '#fbe3b0', 0.7)}${tag(160, 121, '150〜200ど', null, null, 11.5)}
      <path d="M54 84V150M266 84V150" stroke="${INK}" stroke-width="1.300"/><circle cx="54" cy="84" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><circle cx="266" cy="84" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
      <circle cx="54" cy="180" r="33" fill="#4f5d65"/><circle cx="54" cy="180" r="29" fill="#e2f1f5"/><path d="M32 180c4 -20 14 -14 12 -2s10 18 16 4s-14 -18 -6 -22s26 8 18 20s-26 22 -34 12M36 166c10 6 30 24 38 12M38 194c10 -10 20 4 30 2" stroke="#4f8fae" stroke-width="3.200" fill="none" stroke-linecap="round"/>
      <circle cx="266" cy="180" r="33" fill="#4f5d65"/><circle cx="266" cy="180" r="29" fill="#fffdf6"/><path d="M247 162H285M241 171H291M239 180H293M241 189H291M247 198H285" stroke="#c9634e" stroke-width="3.200" stroke-linecap="round"/>
      ${tag(54, 20, 'まえ', null, null, 13)}${tag(266, 20, 'しろく かたく', null, null, 12)}${T(160, 176, 'くさりが', 13)}${T(160, 194, 'きちんと', 13)}${T(160, 212, 'ならぶ', 13)}${next(210, 188, '#fbe3b0')}`);
  }

  // ---------- おなじ ペット ----------
  add('pb-neck-same', '320 230', 'くちもどうもおなじペット。のみくちのいろはつめかたでちがう', `
    ${room(230, 164, '#a9c3b4', '#c99e6b')}
    ${shadow(130, 192, 40, 5)}${btl(130, 192, 1.24, { l: TEA, w: 1, ribs: 1 })}
    ${tag(50, 44, 'ペット', 126, 41, 14)}${tag(50, 120, 'ペット', 104, 126, 14)}
    ${shadow(250, 188, 38, 5)}<path d="M222 138H278V182Q278 188 250 188T222 182Z" fill="#8d9ca4"/><path d="M262 138H278V182Q278 186 262 187.500Z" fill="#6f7f88"/><ellipse cx="250" cy="138" rx="28" ry="7" fill="#c3ced2"/><ellipse cx="250" cy="138" rx="23" ry="5" fill="#fffdf6"/><path d="M228 141Q228 158 233 158T238 143Z" fill="#fffdf6"/>
    <g transform="rotate(28 262 100)"><path d="M257 56H267L265 98H259Z" fill="#c9634e"/><path d="M253 97H271V108H253Z" fill="#b7c3c8"/><path d="M253 108H271L268 132Q262 138 256 132Z" fill="#fffdf6"/></g>
    <path d="M222 86L280 168M280 86L222 168" stroke="#c9634e" stroke-width="7" stroke-linecap="round"/>
    ${tag(160, 212, 'いろを ぬったのでは ない', null, null, 14)}`);

  // ---------- たいねつの そこ ----------
  add('pb-cono-base', '320 240', 'たいねつボトルのそこは、ねつでかたちがかわらないように、はなびらのようなでこぼこ。どうにもでこぼこをつけることがある', `
    ${bg(240, '#f0cfa6')}<path d="M0 176H320V240H0Z" fill="#a9764a"/><path d="M0 176H320V181H0Z" fill="#c98f5c"/>
    ${shadow(74, 194, 40, 5)}${btl(74, 194, 1.18, { l: TEA, foot: 'petal', w: 1, ribs: 1 })}${steam(40, 76, '#d0573f')}
    <path d="M96 190L184 176M92 180L190 86" stroke="#fff8e6" stroke-width="2"/>
    <circle cx="232" cy="130" r="64" fill="${WHITE}"/><g transform="translate(232 130)"><circle r="58" fill="#87924a"/>${PET5.map(r => `<g transform="rotate(${r})"><path d="M0 -14L-20 -47Q0 -60 20 -47Z" fill="#b3bd68" stroke="#b3bd68" stroke-width="6" stroke-linejoin="round"/><path d="M0 -22L-12 -44Q0 -51 12 -44Z" fill="#d3db97" stroke="#d3db97" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}<circle r="10" fill="#a5b05c"/></g>
    ${tag(208, 20, 'ねつで かたちが かわらない', null, null, 13)}${tag(150, 52, 'どう：でこぼこ', 100, 108, 12)}${tag(232, 212, 'そこ：でこぼこ', 232, 178, 13)}${T(76, 218, 'たいねつボトル', 13, WHITE)}`);
})();
