// 場面の図 home39：かがみ（みぎと ひだり・みどりいろ・カーブミラー）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const RAY = '#dd962a', GL = '#b9dce8', GH = '#dcf0f5', SV = '#bcc5cf', SD = '#8f9ca8', RED = '#c9523e', FR = '#8aa0a8', HAIR = '#5a4334', SKIN = '#f3cfae', BLUE = '#6a98bd', YEL = '#e5b844';
  const f = n => +n.toFixed(1);
  const ray = (x1, y1, x2, y2, w = 3, c = RAY, head = 1) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = head ? w * 2.6 + 2 : 0, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), k = h * 0.55;
    return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${head ? `<path d="M${f(x2)} ${f(y2)}L${f(bx - k * Math.sin(a))} ${f(by + k * Math.cos(a))}L${f(bx + k * Math.sin(a))} ${f(by - k * Math.cos(a))}Z" fill="${c}"/>` : ''}`;
  };
  // まがった 矢印（d の おわりが 先、rot=0 で 上むき）
  const turn = (d, x, y, rot, c = '#d9793a') => `<path d="${d}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${rot})" d="M0 -7L7 5H-7Z" fill="${c}"/>`;
  const shine = (x, y, s = 1) => `<path d="M${x} ${y + 26 * s}L${x + 26 * s} ${y}M${x + 4 * s} ${y + 40 * s}L${x + 40 * s} ${y + 4 * s}" stroke="${WHITE}" stroke-width="${4 * s}" stroke-linecap="round" opacity=".75"/>`;
  // みて いる ひとから みて みぎがわの てを あげる（うしろすがたでも かがみの なかでも おなじ）
  const up = c => `<path d="M-6 -21.500L-8.600 -13.500M5.500 -21.500L12 -38" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><circle cx="12.600" cy="-40" r="2.100" fill="${SKIN}"/>`;
  const back = (x, y, s, top, o = {}) => person(x, y, s, { top, ...o }) + `<circle cx="${x}" cy="${f(y - 31.8 * s)}" r="${f(9 * s)}" fill="${o.hair || HAIR}"/><path d="M${f(x - 5 * s)} ${f(y - 36 * s)}q${f(3 * s)} ${f(-3 * s)} ${f(7 * s)} ${f(-2 * s)}" stroke="#80604b" stroke-width="${f(1.2 * s)}" fill="none" stroke-linecap="round"/>`;
  // わくの ある かがみ。c は なかに うつる もの
  const mirror = (id, x, y, w, h, c, r = 6, glass = '#d3e8ee', fr = FR) => `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="${r + 4}" fill="${fr}"/><path d="M${x + r} ${y - 3}H${x + w - r}" stroke="${WHITE}" stroke-width="2" opacity=".5" stroke-linecap="round"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${glass}"/><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${c}</g>`;
  // ゆびさす こども（みぎむき、あしが原点、せ 100）
  const pointer = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="M-7 -35H7L8 -3H-5Z" fill="#4f6f8c"/><path d="M-5 -35H-1L0 -3H-5Z" fill="#41607c"/><path d="M-6 -5H7Q14 -4 14 0H-6Z" fill="${INK}"/><path d="M-6 -67H4Q10 -62 10 -48V-32H-9V-48Q-10 -62 -6 -67Z" fill="${BLUE}"/><path d="M-6 -67Q-10 -62 -9 -48V-32H-4V-56Z" fill="#2a2924" opacity=".12"/><path d="M1 -57L20 -60" stroke="#5684a9" stroke-width="7.500" stroke-linecap="round"/><circle cx="25" cy="-60.500" r="3.600" fill="${SKIN}"/><path d="M26 -61.500L34 -62" stroke="${SKIN}" stroke-width="2.600" stroke-linecap="round"/><circle cy="-82" r="16" fill="${SKIN}"/><circle cx="15.500" cy="-79.500" r="2.400" fill="${SKIN}"/><path d="M12.500 -93C8 -101 -4 -102 -11 -97C-20 -91 -20 -76 -13 -69C-9 -70 -7 -76 -6 -82C-4 -90 4 -92 12.500 -93Z" fill="${HAIR}"/><circle cx="-3" cy="-80" r="3" fill="#e9bd99"/><circle cx="9" cy="-83" r="1.700" fill="${INK}"/><circle cx="6.500" cy="-76.500" r="2.500" fill="#e3aab2"/><path d="M9.500 -73Q12 -71.500 13.500 -73" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>`;
  // 字の ある かみ。sx, sy = -1 で うらがえしに うつる
  const sheet = (x, y, w, h, s, size, sx = 1, sy = 1, c = '') => `<rect x="${x - w / 2 + 2}" y="${y - h / 2 + 3}" width="${w}" height="${h}" rx="2" fill="#2a2924" opacity=".14"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="2" fill="#fbf6ea"/><g transform="translate(${x} ${y}) scale(${sx} ${sy})">${T(0, f(size * 0.37), s, size, c, 'middle', 700)}</g>`;

  // ---------- かんじ「鑑」を さがす ----------
  {
    const k = (c, clip) => `<g${clip ? ` clip-path="url(#mr-look-words-${clip})"` : ''}>${T(236, 122, '鑑', 108, c, 'middle', 700)}</g>`;
    const book = (x, c, d, s) => `<path d="M${x} 44H${x + 60}V112H${x}Z" fill="${c}"/><path d="M${x} 44H${x + 7}V112H${x}Z" fill="${d}"/><rect x="${x + 7}" y="54" width="53" height="19" fill="#fbf6ea"/>${T(x + 33.5, 68, s, 11.5, '', 'middle', 700)}`;
    add('mr-look-words', '320 220', 'ずかん、ねんかん、いんかんのかんのじをさがす。ひだりのかねはきんぞく、みぎのしたにさらがかくれている', `
      ${bg(220, '#cfdccb')}
      ${book(10, '#5f9f7f', '#4b856a', 'ずかん')}<circle cx="44" cy="92" r="10" fill="#f0cf73"/><path d="M44 82V102M34 92H54" stroke="#4b856a" stroke-width="2"/>
      ${book(76, '#c9634e', '#a94d3b', 'ねんかん')}<path d="M92 100V90M102 100V84M112 100V94M122 100V80" stroke="#f3d9c4" stroke-width="5"/>
      <rect x="4" y="112" width="140" height="8" fill="#b08a5e"/><rect x="4" y="112" width="140" height="3" fill="#cda77a"/><path d="M4 120H144V125H4Z" fill="#2a2924" opacity=".1"/>
      <rect y="186" width="320" height="34" fill="#c9a678"/><rect y="186" width="320" height="4" fill="#dcbd92"/>
      <path d="M30 150Q30 144 37 144T44 150V188H30Z" fill="#8a6449"/><path d="M30 150Q30 144 36 144V188H30Z" fill="#a87d5c"/><path d="M29 182H45V190H29Z" fill="#6d4c37"/><rect x="62" y="178" width="56" height="13" rx="3" fill="#5d6c75"/><ellipse cx="90" cy="179" rx="24" ry="4.500" fill="${RED}"/>
      <rect x="163" y="15" width="150" height="150" rx="4" fill="#2a2924" opacity=".14"/><rect x="160" y="11" width="150" height="150" rx="4" fill="#fbf6ea"/><circle cx="235" cy="18" r="3.500" fill="${RED}"/>
      <clipPath id="mr-look-words-a"><rect x="176" y="20" width="56.500" height="130"/></clipPath><clipPath id="mr-look-words-b"><rect x="232.500" y="100" width="70" height="50"/></clipPath>
      ${k('#3a3833')}${k('#fbf6ea', 'a')}${k('#c08a1e', 'a')}${k('#fbf6ea', 'b')}${k('#3f7fb5', 'b')}
      ${tag(74, 22, 'みのまわり')}${tag(88, 158, 'いんかん', 38, 158)}
      ${tag(142, 204, 'ひだり ＝ かね（きんぞく）', 196, 130, 11.5)}${tag(260, 176, 'みぎの したに さら', 268, 127, 11.5)}`);
  }

  // ---------- みぎと ひだり ----------
  add('mr-lr-depth', '320 222', 'かがみがはんたいにするのは、かがみのめんにすいちょくなむき、まえとうしろ。かがみをゆびさすと、なかのゆびはこちらをさす', `
    ${room(222, 180, '#f0ddcb')}<rect x="0" y="40" width="26" height="56" fill="#b7d7e2"/><path d="M0 40H26V96H0M0 68H26" stroke="${WHITE}" stroke-width="3" fill="none"/>
    <rect x="294" y="40" width="26" height="56" fill="#b7d7e2"/><path d="M320 40H294V96H320M294 68H320" stroke="${WHITE}" stroke-width="3" fill="none"/>
    ${shadow(66, 190, 26, 4)}${shadow(254, 190, 26, 4)}${pointer(64, 189, 1.34, 1.34)}${pointer(256, 189, -1.34, 1.34)}
    <rect x="160" width="160" height="222" fill="#cfe5ec" opacity=".42"/>
    <path d="M150 20H168V192H150Z" fill="${FR}"/><path d="M153 24H160V188H153Z" fill="${GH}"/><path d="M160 24H165V188H160Z" fill="${SV}"/>
    ${arrow(148, 106, 90, 22, '#d9793a', 8)}${arrow(170, 106, -90, 22, '#d9793a', 8)}
    ${tag(78, 24, 'むこうを さす')}${tag(242, 24, 'こちらを さす')}${T(160, 212, 'まえ ⇄ うしろ が いれかわる', 14, '', 'middle', 700)}`);

  add('mr-lr-same-side', '320 250', 'みぎては、かがみのなかでもみぎがわ。あたまはうえ、あしはした', `
    ${room(250, 178, '#dbe5d6', '#cfae82')}
    <path d="M140 214L148 204H300L306 214Z" fill="#2a2924" opacity=".15"/>
    ${mirror('mr-lr-same-side-c', 154, 36, 138, 166, `<rect x="150" y="30" width="150" height="130" fill="#e6efe4"/><rect x="150" y="160" width="150" height="50" fill="#dcc4a0"/><rect x="150" y="157" width="150" height="4" fill="${WHITE}"/>${shadow(220, 190, 24, 4)}${person(220, 190, 2.6, { top: BLUE, arm: up(BLUE) })}${shine(160, 42, 0.7)}`, 8, '#e6efe4', '#a87a4d')}
    ${shadow(76, 226, 36, 5)}${back(76, 226, 3.7, BLUE, { arm: up(BLUE) })}
    <path d="M132 76L240 84" stroke="${RED}" stroke-width="2.600" stroke-dasharray="2 6" stroke-linecap="round"/>
    ${tag(196, 60, 'みぎがわ', 252.800, 86)}${tag(56, 22, 'うえは うえ', 76, 78)}${tag(160, 236, 'したは した', 88, 222)}`);

  add('mr-lr-viewpoint', '320 236', 'かがみのなかのひとになったつもりでかんがえると、そのひとはひだりてをあげている。じぶんのむきのままみれば、みぎてはみぎがわ', `
    ${bg(236, '#d9d3e4')}<path d="M0 50H320M0 100H320M0 150H320M50 0V196M110 0V196" stroke="#e6e1ee" stroke-width="2"/>
    ${mirror('mr-lr-viewpoint-c', 138, 44, 168, 142, `<rect x="130" y="40" width="190" height="150" fill="#e8e4ef"/>${person(222, 252, 3.5, { top: '#5f9f7f', long: true, legs: false, arm: up('#5f9f7f') })}`, 8)}
    <rect y="196" width="320" height="40" fill="#c9b595"/><rect y="196" width="320" height="6" fill="#ddccb0"/><ellipse cx="226" cy="204" rx="58" ry="10" fill="${WHITE}"/><ellipse cx="226" cy="205" rx="47" ry="6" fill="#c9d9dd"/>
    ${back(74, 298, 4.7, '#5f9f7f', { long: true, legs: false, arm: up('#5f9f7f') })}<path d="M31 156Q24 192 34 210Q74 218 114 210Q124 192 117 156Z" fill="${HAIR}"/>
    ${turn('M200 98C202 66 238 64 243 92', 244, 97, 172)}
    ${tag(226, 20, 'この ひとの ひだりて？', 266, 112)}${tag(62, 54, 'わたしの みぎて', 133, 110)}`);

  {
    const duck = (x, k) => `<g transform="translate(${x} 104) scale(${k} 1)"><path d="M-17 -4Q-20 -12 -15 -11Q-10 -7 -3 -8Q8 -9 11 -2Q12 9 0 10H-8Q-16 8 -17 -4Z" fill="${YEL}"/><circle cx="7" cy="-14" r="8" fill="#efc95f"/><path d="M14 -16L21 -13L14 -10Z" fill="#d9793a"/><circle cx="9" cy="-16" r="1.400" fill="${INK}"/><path d="M-9 -2Q-2 4 3 -2Q0 5 -4 4Q-8 3 -9 -2Z" fill="#cf9f2f"/></g>`;
    add('mr-lr-three', '320 214', '3つのきょうえいはんてん。かがみのなかのじぶん、かがみにうつしたもじ、まえとうしろ', `
      ${bg(214, '#ead3c6')}<path d="M0 0H320V8H0Z" fill="#d9bcab"/>
      ${mirror('mr-lr-three-a', 14, 26, 84, 100, `${person(62, 138, 2.3, { top: BLUE, legs: false })}`)}
      <clipPath id="mr-lr-three-d"><rect x="0" y="20" width="106" height="111"/></clipPath><g clip-path="url(#mr-lr-three-d)">${back(30, 178, 2.3, BLUE, { legs: false })}</g>
      ${mirror('mr-lr-three-b', 118, 26, 84, 100, `${sheet(160, 72, 56, 56, 'あ', 40, -1, 1, '#4f6f8c')}<path d="M136 126V100Q138 94 142 98V126ZM184 126V100Q182 94 178 98V126Z" fill="${SKIN}"/>`)}
      <rect x="217" y="21" width="94" height="110" rx="10" fill="#cfe0dd"/><path d="M264 21H301Q311 21 311 31V121Q311 131 301 131H264Z" fill="#dcecf1"/><path d="M217 114H311V121Q311 131 301 131H227Q217 131 217 121Z" fill="#b89268"/><path d="M264 114H311V121Q311 131 301 131H264Z" fill="#cdb595"/><rect x="261" y="30" width="6" height="88" rx="1" fill="${FR}"/><rect x="261" y="30" width="2.500" height="88" fill="${GH}"/>
      ${duck(238, 1)}<g opacity=".75">${duck(290, -1)}</g>${arrow(257, 62, 90, 18, '#d9793a', 6)}${arrow(271, 62, -90, 18, '#d9793a', 6)}
      <rect y="136" width="320" height="78" fill="#b98f63"/><rect y="136" width="320" height="5" fill="#d3ad80"/><path d="M0 144H320V206H0Z" fill="#f0dfc2"/><path d="M108 148V202M212 148V202" stroke="#d3ad80" stroke-width="2"/>
      ${T(56, 162, 'じぶん', 14, '', 'middle', 700)}${T(160, 162, 'もじ', 14, '', 'middle', 700)}${T(264, 162, 'まえ うしろ', 14, '', 'middle', 700)}
      ${T(56, 180, 'してん', 12)}${T(56, 196, 'はんてん', 12)}${T(160, 180, 'ひょうしょう', 12)}${T(160, 196, 'はんてん', 12)}${T(264, 180, 'こうがく', 12)}${T(264, 196, 'はんてん', 12)}`);
  }

  {
    const peg = (x, y) => `<rect x="${x - 2.5}" y="${y}" width="5" height="13" rx="1.500" fill="#c98f4e"/>`;
    const stand = (id, x, c) => `<path d="M${x - 30} 190L${x - 22} 178H${x + 22}L${x + 30} 190Z" fill="#8a6449"/>${mirror(id, x - 46, 112, 92, 64, c, 5, '#cfe5ec', '#a87a4d')}`;
    add('mr-lr-letters', '320 224', 'かみをよこにまわしてかがみにむけるとひだりみぎが、うえしたにひっくりかえしてむけるとうえしたがはんたいにみえる', `
      ${bg(224, '#d5e2ea')}<rect x="160" width="160" height="224" fill="#ecdccb"/><rect y="184" width="320" height="40" fill="#d3b48a"/><rect y="184" width="320" height="4" fill="#e6cda8"/>
      <path d="M0 38Q80 46 160 40T320 38" stroke="#8f8371" stroke-width="2" fill="none"/>
      ${sheet(80, 64, 70, 40, 'あい', 25)}${peg(56, 37)}${peg(104, 37)}${sheet(240, 64, 70, 40, 'あい', 25)}${peg(216, 36)}${peg(264, 36)}
      ${turn('M50 90Q80 106 108 92', 111, 89, 48)}${turn('M284 48Q302 64 288 82', 285, 85, 222)}
      ${stand('mr-lr-letters-a', 80, sheet(80, 144, 70, 40, 'あい', 25, -1, 1))}${stand('mr-lr-letters-b', 240, sheet(240, 144, 70, 40, 'あい', 25, 1, -1))}
      ${tag(80, 18, 'よこに まわす', null, null, 13)}${tag(240, 18, 'うえしたに かえす', null, null, 13)}${T(80, 209, 'ひだりみぎが はんたい', 13)}${T(240, 209, 'うえしたが はんたい', 13)}`);
  }
  {
    const kid = (x, y, c, h) => `<g transform="translate(${x} ${y})"><path d="M-6 -15H6V-1H1V-8H-1V-1H-6Z" fill="#4f6f8c"/><path d="M-6 -30H6Q10 -28 10 -14H-10Q-10 -28 -6 -30Z" fill="${c}"/><circle cy="-38" r="9.500" fill="${SKIN}"/><path d="M-10 -37Q-11 -49 0 -49T10 -37Q6 -43 0 -43T-10 -37Z" fill="${h}"/><path d="M-3.500 -37.500v.1M3.500 -37.500v.1" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/></g>`;
    const row = (y, c) => [...Array(10)].map((_, i) => kid(84 + i * 24.5, y, c(i), ['#5a4334', '#3f3a36', '#7a5236'][i % 3])).join('');
    add('mr-lr-percent', '320 236', 'かがみのなかのじぶんをひだりみぎはんたいとかんじないひとが2から4わりいた。でもかがみのもじは、みんなはんたいとかんじた', `
      ${bg(236, '#dbe8e0')}<rect y="86" width="320" height="46" fill="#a9c5b0"/><rect y="132" width="320" height="104" fill="#f0dccb"/><rect y="204" width="320" height="32" fill="#d6b18f"/>
      ${mirror('mr-lr-percent-a', 14, 42, 44, 48, person(36, 104, 1.6, { top: BLUE, legs: false }), 4)}${mirror('mr-lr-percent-b', 14, 166, 44, 48, sheet(36, 190, 32, 32, 'あ', 23, -1), 4)}
      ${row(98, i => (i < 2 ? '#3f9168' : i < 4 ? '#7dbb95' : BLUE))}${row(222, () => RED)}
      <path d="M74 103V107H168V103" stroke="#2f7552" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(160, 26, 'じぶんの かがみ：はんたいと かんじない ひとも', 13)}${T(121, 124, '2〜4わり', 15, '#24583e', 'middle', 700)}${T(160, 153, 'かがみの もじ：みんな はんたいと かんじる', 13)}`);
  }
  {
    const hm = (x, y, c) => `<path d="M${x} ${y + 2}V${y - 10}" stroke="${c}" stroke-width="3.500" stroke-linecap="round"/><circle cx="${x}" cy="${y - 19}" r="10.500" fill="${c}"/><circle cx="${x}" cy="${y - 19}" r="8" fill="#dcecf1"/><path d="M${x - 4} ${y - 18}l6 -6" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>`;
    const col = x => `<rect x="${x}" y="52" width="16" height="122" fill="#f3ecdc"/><path d="M${x + 11} 52H${x + 16}V174H${x + 11}Z" fill="#d6cbb4"/><path d="M${x + 5} 56V172" stroke="#dfd5c0" stroke-width="2"/><path d="M${x - 4} 46H${x + 20}V54H${x - 4}ZM${x - 4} 170H${x + 20}V178H${x - 4}Z" fill="#e6dcc6"/>`;
    add('mr-lr-plato', '320 218', 'このなぞは、きげんぜんのプラトンからいままで、たくさんのがくしゃがせつめいしようとしてきた', `
      <rect width="107" height="218" fill="#bcdbe6"/><path d="M0 150Q50 132 107 148V178H0Z" fill="#a8c09a"/><path d="M-6 38H107V47H0Z" fill="#e6dcc6"/>${col(4)}${col(84)}<rect y="178" width="107" height="40" fill="#d8c8a6"/>
      <rect x="107" width="106" height="218" fill="#8f6f57"/><path d="M113 62H207M113 98H207" stroke="#6d5240" stroke-width="5"/>${[116, 125, 134, 178, 187, 196].map((x, i) => `<rect x="${x}" y="${72 + (i % 3) * 2}" width="7" height="${24 - (i % 3) * 2}" fill="${['#c9634e', '#d9b45f', '#5f8a78'][i % 3]}"/>`).join('')}<path d="M194 118v26" stroke="#efe2c4" stroke-width="7"/><path d="M194 102c6 7 4 12 0 12s-6 -5 0 -12z" fill="#f3c65b"/><circle cx="194" cy="110" r="15" fill="#f3c65b" opacity=".2"/><rect x="178" y="143" width="35" height="6" fill="#5a4030"/><rect x="107" y="178" width="106" height="40" fill="#c39e78"/>
      <rect x="213" width="107" height="218" fill="#dfe8dc"/><rect x="219" y="60" width="36" height="42" fill="#b7d7e2"/><path d="M219 60H255V102H219ZM237 60V102" stroke="${WHITE}" stroke-width="3" fill="none"/><rect x="284" y="106" width="32" height="24" rx="2" fill="#4d5a63"/><rect x="287" y="109" width="26" height="18" fill="#a9d0dd"/><path d="M299 130v8" stroke="#4d5a63" stroke-width="4"/><path d="M280 138H320V144H280ZM286 144H291V180H286Z" fill="#a87a4d"/><rect x="213" y="178" width="107" height="40" fill="#cdb48e"/>
      ${shadow(52, 188, 24, 4)}${shadow(158, 188, 24, 4)}${shadow(264, 188, 24, 4)}
      ${person(52, 188, 2.2, { top: '#f7f1e2', bottom: '#f7f1e2', hair: '#cfc9bd' })}<path d="M36 156H68L71 184H33Z" fill="#f7f1e2"/><path d="M41 138Q52 150 66 184H56Q48 156 37 146Z" fill="#dccfb2"/><path d="M36 123Q36 146 52 148Q68 146 68 123Q64 129 58 128.500Q52 126 46 128.500Q40 129 36 123Z" fill="#dcd6ca"/><path d="M49 131Q52 133 55 131" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/>${hm(72, 161, '#c58f3c')}
      ${person(158, 188, 2.2, { top: '#6f3f4a', bottom: '#6f3f4a', hair: '#7a5236' })}<path d="M142 158H174L177 184H139Z" fill="#6f3f4a"/><path d="M158 137V184" stroke="#8d5a66" stroke-width="3"/><path d="M148 136L158 144L168 136V141L158 149L148 141Z" fill="#f3ecdc"/><path d="M139 110Q138 94 158 93T177 110Q158 102 139 110Z" fill="#3a3340"/>${hm(178, 161, '#a87a4d')}
      ${person(264, 188, 2.2, { top: '#4f8f8a', hair: '#3f3a36' })}<circle cx="257.400" cy="121.500" r="4.600" fill="none" stroke="#4d5a63" stroke-width="1.600"/><circle cx="270.600" cy="121.500" r="4.600" fill="none" stroke="#4d5a63" stroke-width="1.600"/><path d="M262 121h4" stroke="#4d5a63" stroke-width="1.600"/>${hm(284, 161, '#5d6c75')}
      ${arrow(120, 146, 90, 16, '#e08a45', 8)}${arrow(226, 146, 90, 16, '#e08a45', 8)}
      ${tag(160, 22, 'なぜ はんたい？', null, null, 15)}${T(53, 208, 'プラトン', 12.5)}${T(160, 208, 'むかしの がくしゃ', 11.5)}${T(267, 208, 'いまの がくしゃ', 12)}`);
  }
  {
    const L = (x, s, c, k) => `<g transform="translate(${x} 112) scale(${k} 1)">${T(0, 0, s, 44, c, 'middle', 700)}</g>`;
    add('mr-lr-child', '320 226', '3、4さいからしょうがっこうのていがくねんのこどもは、かがみもじをかくことがある。ふつうはいちじてきなもの', `
      ${room(226, 186, '#f2e0b8', '#c9a583')}
      <path d="M84 186L98 40M250 186L236 40" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/><path d="M74 146H260V154H74Z" fill="#a87a4d"/><path d="M74 146H260V149H74Z" fill="#c79a6a"/>
      <rect x="80" y="48" width="178" height="98" fill="#2a2924" opacity=".12"/><rect x="77" y="44" width="178" height="100" fill="#fbf6ea"/><path d="M225 144H255V114Z" fill="#ebe3d0"/>
      ${L(108, 'さ', '#c9634e', -1)}${L(159, 'し', '#4f7fa8', 1)}${L(208, 'ち', '#4f9a74', -1)}
      <circle cx="96" cy="142" r="0"/><path d="M100 140h16" stroke="#4f7fa8" stroke-width="6" stroke-linecap="round"/><path d="M128 141h14" stroke="#4f9a74" stroke-width="6" stroke-linecap="round"/>
      ${shadow(288, 206, 26, 4)}<path d="M261 115L246 103" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>${person(288, 206, 2.4, { top: '#e0a13c', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-10 -34" stroke="#cf8f2c" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><circle cx="-10.800" cy="-36" r="2.100" fill="${SKIN}"/>` })}
      <path d="M22 186V160H52V186Z" fill="#7ba7bd"/><path d="M22 160H52V166H22Z" fill="#9cc2d3"/><circle cx="31" cy="154" r="8" fill="#c9634e"/><path d="M38 160L46 140" stroke="#5f9f7f" stroke-width="6" stroke-linecap="round"/>
      ${tag(160, 22, 'よく ある こと', null, null, 13)}${T(134, 212, 'ちいさい ころの かがみもじ', 14)}`);
  }
  {
    // みぎはしを そろえて、ひだりへ すすむ じ
    const line = (y, x2, seed) => { let o = `M200 ${y}`, x = 200, i = seed; while (x > x2) { const g = i % 4 === 3; o += g ? 'm-6 0' : `q-3 ${-5 - i % 3 * 2} -5 0t-5 0`; x -= g ? 6 : 10; i++; } return o; };
    add('mr-lr-leonardo', '320 226', 'レオナルド・ダ・ヴィンチのノートは、みぎからひだりへよむかがみもじでかかれている。なぜかはわかっていない', `
      ${bg(226, '#7a5a45')}<path d="M0 60H320M0 124H320M0 188H320" stroke="#6b4d3a" stroke-width="3"/>
      <path d="M26 52H214V188H26Z" fill="#2a2924" opacity=".25"/><path d="M20 44H212V182H20Z" fill="#5d3f2e"/><path d="M26 48H208V176H26Z" fill="#d6c092"/><path d="M26 46H206V173H26Z" fill="#eddcb4"/><path d="M26 46H36V173H26Z" fill="#d9c596"/>
      <path d="${line(82, 108, 0)}${line(98, 100, 2)}${line(114, 112, 1)}${line(130, 46, 3)}${line(146, 54, 0)}${line(162, 88, 2)}" stroke="#7a4c33" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 112Q50 82 92 78Q88 92 78 96Q76 106 66 104Q58 114 46 112Z" fill="#c9a56c" opacity=".7"/><path d="M46 112Q50 82 92 78M48 104L78 96M54 94L66 104M46 112L58 108" stroke="#7a4c33" stroke-width="1.600" fill="none" stroke-linecap="round"/>
      ${arrow(56, 60, -90, 136, '#d9693a', 7)}
      <path d="M249 192V164Q249 158 260 158T271 164V192Q260 197 249 192Z" fill="#3f4f5c"/><ellipse cx="260" cy="163" rx="9" ry="3" fill="#22292f"/><path d="M262 162Q276 130 304 112Q306 134 284 146Q274 152 266 163Z" fill="#f3ecdc"/><path d="M262 162Q278 134 303 114" stroke="#c9bb9c" stroke-width="1.600" fill="none"/>
      ${tag(118, 26, 'みぎから ひだりへ', null, null, 13)}${T(264, 34, 'なぜ？', 19, '#fbe9bd', 'middle', 700)}${tag(264, 58, 'ひみつ？', null, null, 13)}${tag(264, 84, 'ひだりきき？', null, null, 13)}${T(264, 212, 'わかって いない', 13, '#fbf0d6')}${T(118, 208, 'レオナルドの ノート', 14, '#fbf0d6')}`);
  }

  // きゅうきゅうしゃの まえ（はば 104、したの まんなかが 原点）。k=-1 で かがみに うつった すがた
  const amb = (x, y, s, k = 1) => `<g transform="translate(${x} ${y}) scale(${f(s * k * 100) / 100} ${s})"><path d="M-44 -10H-26V2H-44ZM26 -10H44V2H26Z" fill="${INK}"/><rect x="-34" y="-122" width="68" height="12" rx="4" fill="#c9423a"/><path d="M-30 -120H-6V-114H-30Z" fill="#ec7d6c"/><path d="M-46 -100Q-46 -112 -34 -112H34Q46 -112 46 -100L50 -54V-12Q50 -6 44 -6H-44Q-50 -6 -50 -12V-54Z" fill="${WHITE}"/><path d="M34 -112Q46 -112 46 -100L50 -54V-12Q50 -6 44 -6H38V-112Z" fill="#d9dedf"/><path d="M-38 -96Q-38 -100 -34 -100H34Q38 -100 38 -96L42 -64H-42Z" fill="#48606d"/><path d="M-32 -96H-14L-24 -68H-36Z" fill="#7f9dab"/><path d="M-50 -52H50V-46H-50Z" fill="#d8493c"/><g transform="scale(-1 1)">${T(0, -25, '救急', 22, '#c9322a', 'middle', 700)}</g><path d="M-24 -18H24V-12H-24Z" fill="#8d9ca4"/><rect x="-47" y="-34" width="14" height="13" rx="4" fill="#fbe9a8"/><rect x="33" y="-34" width="14" height="13" rx="4" fill="#fbe9a8"/><path d="M-50 -14H50V-8Q50 -4 46 -4H-46Q-50 -4 -50 -8Z" fill="#b9c3c7"/><path d="M-58 -86H-50V-68H-58ZM50 -86H58V-68H50Z" fill="#5d6c75"/></g>`;
  add('mr-lr-ambulance', '320 226', 'きゅうきゅうしゃのまえのもじはひだりみぎがはんたい。まえのくるまのルームミラーでみると、ふつうのもじによめる', `
    <rect width="142" height="226" fill="#cfe5ec"/>${cloud(34, 66, 0.6)}<path d="M0 128Q70 108 142 126V160H0Z" fill="#9cc4a2"/><path d="M0 152H142V226H0Z" fill="#8d9aa1"/><path d="M0 152H142V157H0Z" fill="#c9c3b4"/>
    ${shadow(70, 192, 56, 6, 0.25)}${amb(70, 190, 1.02)}
    <path d="M146 0H320V226H146Z" fill="#a9d0dd"/><path d="M146 118Q230 104 320 118V180H146Z" fill="#9cc4a2"/><path d="M214 114H252L320 178H146Z" fill="#9aa6ac"/><path d="M232 118V124M232 132V142" stroke="${WHITE}" stroke-width="3"/>
    <path d="M146 0H320V16Q232 6 146 16Z" fill="#5d5650"/><path d="M146 166Q232 146 320 166V226H146Z" fill="#4d5a63"/><path d="M146 166Q232 146 320 166V174Q232 154 146 174Z" fill="#6b7a84"/><path d="M252 230A36 36 0 0 1 320 206" stroke="#2f383e" stroke-width="9" fill="none"/>
    <path d="M232 8V28" stroke="#3a3833" stroke-width="7"/><rect x="154" y="24" width="158" height="78" rx="16" fill="#3a3833"/><clipPath id="mr-lr-ambulance-c"><rect x="160" y="30" width="146" height="66" rx="11"/></clipPath><g clip-path="url(#mr-lr-ambulance-c)"><rect x="160" y="30" width="146" height="66" fill="#d9ecf1"/><path d="M160 58Q230 46 306 58V96H160Z" fill="#a9cdb0"/><path d="M160 88H306V98H160Z" fill="#98a4aa"/>${amb(233, 101, 0.86, -1)}<rect x="160" y="30" width="146" height="66" fill="#cfe5ec" opacity=".12"/></g>
    <path d="M168 44Q170 36 180 35" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>
    ${arrow(157, 128, 62, 26, '#e08a45', 8)}
    ${tag(70, 211, 'まえの もじ', 97, 164)}${tag(236, 130, 'ルームミラーで', 236, 99)}${T(214, 208, 'ふつうに よめる', 14, WHITE, 'middle', 700)}`);

  add('mr-look-letters', '320 226', 'なまえをかいたかみをかがみにむける。よこにまわしたときと、うえしたにかえしたときでくらべる', `
    ${bg(226, '#d9e3c9')}<rect x="14" y="0" width="70" height="52" fill="#b7d7e2"/><path d="M14 0V52H84V0M49 0V52" stroke="${WHITE}" stroke-width="4" fill="none"/>
    ${person(84, 194, 2.9, { top: '#c9634e', legs: false, arm: ' ' })}<rect y="164" width="320" height="62" fill="#cba77a"/><rect y="164" width="320" height="5" fill="#e2c69c"/>
    <path d="M204 196L216 178H280L292 196Z" fill="#8a6449"/><path d="M204 196H292V202H204Z" fill="#6d4c37"/>${mirror('mr-look-letters-c', 194, 40, 108, 134, shine(200, 48, 1.1) + T(250, 126, '？', 48, '#5d86a0', 'middle', 700), 40, '#cfe5ec', '#a87a4d')}
    ${sheet(92, 150, 88, 46, 'なまえ', 24)}<circle cx="48" cy="153" r="7" fill="${SKIN}"/><circle cx="136" cy="153" r="7" fill="${SKIN}"/>
    ${turn('M58 184Q90 200 122 186', 126, 183, 52)}${turn('M150 128Q170 150 154 172', 151, 176, 222, '#4f7fa8')}
    ${tag(94, 212, 'よこ？ うえした？', null, null, 13)}${tag(248, 20, 'よそうして みる', null, null, 13)}`);

  add('mr-look-ambulance', '320 236', 'きゅうきゅうしゃをみかけたら、まえのもじがかがみもじかどうかをみる。どうろではみるだけ', `
    ${bg(236, '#cfe5ec')}${cloud(284, 60, 0.7)}<path d="M0 54H92V134H0Z" fill="#e6d5bd"/><path d="M0 48H96V56H0Z" fill="#b98f6a"/><path d="M12 70h24v22h-24zM52 70h24v22h-24zM12 102h24v22h-24z" fill="#8fb6c8"/><path d="M52 102h22v32h-22z" fill="#a87a4d"/>${tree(276, 134, 1.7)}${tree(234, 134, 1.3, '#6fae8b')}
    <path d="M0 130H320V138H0Z" fill="#c9c3b4"/><path d="M0 138H320V196H0Z" fill="#8d9aa1"/><path d="M0 186H320V196H0Z" fill="#dcd5c4"/><path d="M0 196H320V236H0Z" fill="#c8bda6"/>
    ${shadow(166, 164, 56, 6, 0.25)}${amb(166, 162, 1)}
    <path d="M0 184H320" stroke="${WHITE}" stroke-width="7"/><path d="M0 187H320" stroke="#c3ccd0" stroke-width="2.500"/><path d="M20 184V204M108 184V204M212 184V204M300 184V204" stroke="#dfe5e8" stroke-width="5"/>
    ${shadow(50, 230, 22, 4)}${back(66, 226, 1.55, '#e0a13c')}${back(36, 228, 2.2, '#4f8f8a', { long: true, hair: '#4a3a30' })}
    ${tag(160, 20, 'まえの もじは かがみもじ？', null, null, 13)}<rect x="135" y="114" width="62" height="30" rx="9" fill="none" stroke="#e08a45" stroke-width="3.500"/>${T(202, 222, 'みるだけ・ちかづかない', 14, '', 'middle', 700)}`);

  // ---------- みどりいろの かがみ ----------
  {
    const gc = ['#cfe5ec', '#bfdcd3', '#a8cdb8', '#8cb99d', '#6b9b7e', '#4a775d', '#2f5342'];
    // むかいあう かがみ。なかに わくが つぎつぎと ちいさく うつる
    const tun = (k, x0) => { let o = ''; for (let i = 0; i < 7; i++) { const t = 1 - Math.pow(0.76, i), X = u => f(x0 + k * (u + (20 - u) * t)), Y = v => f(v + (112 - v) * t), p = e => `M${X(0 + e)} ${Y(26 + e)}L${X(74 - e)} ${Y(56 + e * 0.7)}V${Y(164 - e * 0.7)}L${X(0 + e)} ${Y(204 - e)}Z`; o += `<path d="${p(0)}" fill="${i ? '#b08a5e' : '#a87a4d'}"/><path d="${p(5)}" fill="${gc[i]}"/>`; } return o; };
    add('mr-g-tunnel', '320 226', '2まいのかがみをむかいあわせると、くりかえしはねかえったひかりが、おくへつづくトンネルをつくる', `
      ${bg(226, '#ead9e0')}<path d="M0 178L82 158H238L320 178V226H0Z" fill="#c9a583"/><path d="M82 0V158H238V0" fill="#f1e4e8"/>
      ${tun(1, 10)}${tun(-1, 310)}
      ${shadow(160, 200, 24, 4)}${person(160, 200, 2, { top: YEL })}
      ${ray(72, 70, 248, 80, 3.4)}${ray(248, 82, 72, 92, 3.4)}${ray(72, 94, 248, 104, 3.4)}
      ${tag(160, 28, 'むかいあわせの かがみ', null, null, 13)}`);
  }
  {
    const X = l => 40 + (l - 400) * 0.8, pts = [[400, 96], [430, 108], [470, 122], [510, 131], [545, 134], [580, 131], [620, 122], [660, 113], [700, 106]].map(([l, h]) => [f(X(l)), 188 - h]);
    let c = `M${pts[0].join(' ')}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = i === pts.length - 1 ? 0 : 0; c += `L${x1} ${y1 + m}`; }
    const sm = 'M40 92C72 78 112 54 156 54S246 72 280 82';
    add('mr-g-peak', '320 236', 'いえのかがみは、へいきんすると545ナノメートルのきみどりのひかりをいちばんよくはねかえす', `
      ${bg(236, '#48576b')}<path d="M0 206H320V236H0Z" fill="#8a6f58"/><path d="M0 206H320V210H0Z" fill="#a98a6e"/>
      <defs><linearGradient id="mr-g-peak-s" x1="40" x2="280" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5a62c8"/><stop offset=".22" stop-color="#3f8fd8"/><stop offset=".36" stop-color="#3fb58a"/><stop offset=".48" stop-color="#a8d04a"/><stop offset=".6" stop-color="#f0cf4a"/><stop offset=".74" stop-color="#ea8a3c"/><stop offset="1" stop-color="#c93f38"/></linearGradient></defs>
      <path d="${sm}V186H40Z" fill="url(#mr-g-peak-s)"/><path d="M40 150V186H280V150Z" fill="${WHITE}" opacity=".12"/>
      <path d="${[68, 97, 127, 186, 215, 246].map(x => `M${x} 182V${x > 90 && x < 220 ? 88 : 104}`).join('')}M156 182V72" stroke="${WHITE}" stroke-width="2" opacity=".5"/><path d="${[68, 97, 127, 186, 215, 246].map(x => { const y = x > 90 && x < 220 ? 82 : 98; return `M${x} ${y}l5 9h-10z`; }).join('')}M156 64l7 12h-14z" fill="${WHITE}" opacity=".85"/>
      <path d="${sm}" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <rect x="22" y="186" width="276" height="14" fill="${GL}"/><rect x="22" y="186" width="276" height="4" fill="${GH}"/><rect x="22" y="200" width="276" height="5" fill="${SD}"/>
      ${T(160, 23, 'はねかえす りょう', 14, WHITE, 'middle', 700)}${tag(232, 44, '545ナノ（きみどり）', 156, 54)}${T(58, 226, 'あお', 14, WHITE)}${T(262, 226, 'あか', 14, WHITE)}${tag(160, 222, 'かがみ')}`);
  }
  {
    // ねかせた かがみの だんめん。n こ の てつぶん、かえる ひかりの ふとさ w
    const pane = (x, dots, gl, gh, c, w, w2) => `<rect x="${x}" y="112" width="132" height="62" fill="${gl}"/><rect x="${x}" y="112" width="132" height="7" fill="${gh}"/><rect x="${x}" y="174" width="132" height="8" fill="${SD}"/><rect x="${x}" y="174" width="132" height="3" fill="#eef2f5"/><path d="M${x + 14} 58L${x + 40} 112L${x + 66} 174" stroke="#fffbe6" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M${x + 66} 174L${x + 92} 112" stroke="${c}" stroke-width="${w2}"/>${ray(x + 92, 112, x + 117, 60, w, c)}${dots.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="4" fill="#9a5a38"/><circle cx="${x + a - 1}" cy="${b - 1.2}" r="1.500" fill="#cf9068"/>`).join('')}`;
    add('mr-g-iron', '320 226', 'いたガラスのてつぶんがうすいみどりをつける。てつぶんがおおいほど、かがみがはねかえすひかりはすくなくなる', `
      ${bg(226, '#6d7f8c')}<rect y="182" width="320" height="44" fill="#a88a68"/><rect y="182" width="320" height="4" fill="#c2a581"/>
      ${pane(18, [[18, 140], [110, 152], [66, 130]], '#cfe8dc', '#e2f3ea', '#dff0c8', 8, 9)}
      ${pane(170, [[14, 134], [26, 160], [40, 146], [64, 132], [66, 156], [90, 146], [104, 164], [118, 134], [108, 128], [20, 122]], '#9fceb2', '#bfe0cb', '#9fd08f', 4, 5)}
      ${tag(160, 20, 'ガラスを とおすと', null, null, 13)}${tag(98, 42, 'うすい みどり', 128, 76)}<path d="M160 96L128 152" stroke="${INK}" stroke-width="1.300"/><circle cx="128" cy="152" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${T(84, 206, 'てつぶん すくない', 13)}${T(236, 206, 'てつぶん おおい', 13)}
      <path d="M160 96L184 134" stroke="${INK}" stroke-width="1.300"/><circle cx="184" cy="134" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${tag(160, 96, 'てつぶん')}`);
  }
  {
    const set = (x, m, ml, md, beam, spot) => `<path d="M${x + 26} 78L${x + 62} 146H${x + 96}L${x + 38} 70Z" fill="#fff8dc" opacity=".6"/><path d="M${x + 62} 146L${x + 100} 66H${x + 132}L${x + 96} 146Z" fill="${beam}" opacity=".7"/><rect x="${x + 92}" y="50" width="46" height="34" fill="#f3efe6"/><ellipse cx="${x + 115}" cy="67" rx="17" ry="13" fill="${spot}"/>
      <g transform="translate(${x + 30} 72) rotate(-30)"><path d="M-8 -26H8V-6L12 4H-12L-8 -6Z" fill="#c9634e"/><path d="M-8 -26H-3V-6L-6 4H-12L-8 -6Z" fill="#dc8573"/><path d="M-12 4H12V8H-12Z" fill="#fbe9a8"/></g>
      <path d="M${x + 22} 160L${x + 44} 138H${x + 124}L${x + 136} 160Z" fill="${m}"/><path d="M${x + 22} 160H${x + 136}V167H${x + 22}Z" fill="${md}"/><path d="M${x + 40} 154L${x + 54} 142H${x + 70}L${x + 58} 154Z" fill="${ml}"/>`;
    add('mr-g-metal', '320 226', 'ぎんは、あおよりながいなみのひかりをほぼおなじようにはねかえす。アルミはわずかにあおっぽい', `
      ${bg(226, '#75707f')}<rect y="150" width="320" height="76" fill="#b39470"/><rect y="150" width="320" height="4" fill="#cbb08c"/>
      ${set(4, '#c9ccce', '#f3f4f4', '#94999c', '#fbf8ee', '#fffef8')}${set(164, '#b7c5d8', '#e3ebf6', '#8492a8', '#d9e6f8', '#c9dcf5')}
      ${T(160, 24, 'みどりの はんにんは きんぞくでは ない', 14, WHITE, 'middle', 700)}
      ${T(82, 189, 'ぎん', 15, '', 'middle', 700)}${T(82, 209, 'ほぼ いろなし', 13)}${T(242, 189, 'アルミ', 15, '', 'middle', 700)}${T(242, 209, 'すこし あお', 13)}`);
  }
  {
    // たてかけた ガラスの いた。ふち（だんめん）を こちらに むける
    const plate = (x, face, e1, e2, tp) => `<path d="M${x + 20} 182H${x + 104}L${x + 96} 192H${x + 4}Z" fill="#2a2924" opacity=".16"/><path d="M${x + 24} 58L${x + 96} 44V166L${x + 24} 186Z" fill="${face}" opacity=".5"/><path d="M${x + 36} 104L${x + 70} 66M${x + 42} 122L${x + 84} 76" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M${x} 52L${x + 72} 40L${x + 96} 44L${x + 24} 58Z" fill="${tp}"/><path d="M${x} 52L${x + 24} 58V186L${x} 178Z" fill="${e1}"/><path d="M${x} 52L${x + 8} 54V180.700L${x} 178Z" fill="${e2}"/>`;
    const flower = x => `<path d="M${x} 164V118" stroke="#5f9f7f" stroke-width="4"/><path d="M${x} 146q-14 -2 -15 -14q13 0 15 14zM${x} 152q13 -2 14 -13q-13 0 -14 13z" fill="#5f9f7f"/><path d="M${x} 118Q${x - 14} 114 ${x - 11} 94L${x - 4} 101L${x} 92L${x + 4} 101L${x + 11} 94Q${x + 14} 114 ${x} 118Z" fill="#c9634e"/><path d="M${x - 12} 156H${x + 12}L${x + 9} 176H${x - 9}Z" fill="#b0835a"/>`;
    add('mr-g-lowiron', '320 226', 'てつぶんをへらしたこうとうかガラスは、ふつうのいたガラスよりみどりみがすくない', `
      ${bg(226, '#f0dfd0')}<path d="M0 0H320V10H0Z" fill="#dcc4b0"/><rect y="162" width="320" height="64" fill="#c49e74"/><rect y="162" width="320" height="4" fill="#dcbb93"/>
      ${flower(98)}${flower(276)}
      ${plate(30, '#cfe6da', '#63a883', '#4f9470', '#8fc7a7')}${plate(208, '#e8f3f5', '#cfe2e4', '#bdd3d7', '#e6f2f4')}
      ${T(164, 100, 'ふちの', 13)}${T(164, 117, 'いろを', 13)}${T(164, 134, 'くらべる', 13)}${arrow(133, 152, -90, 14, '#d9793a', 7)}${arrow(195, 152, 90, 14, '#d9793a', 7)}
      ${tag(84, 24, 'ふつう', 44, 82, 13)}${tag(262, 24, 'てつ すくない', 222, 82, 13)}`);
  }
  {
    // 1かいで 0.841ばい（50かいで 1/5780）。みための あかるさは 2.2じょうこん
    const N = [1, 2, 5, 10, 20, 50], W = [44, 42, 40, 37, 34, 31];
    const fr = N.map((n, i) => {
      const v = Math.pow(Math.pow(5780, -n / 50), 1 / 2.2), g = Math.min(1, n / 14), rgb = (a, m) => `rgb(${[1 - 0.42 * g, 1, 1 - 0.34 * g].map(q => Math.round(18 * (1 - v) * m + 253 * v * q * a)).join(',')})`;
      const w = W[i], h = w * 1.7, y = 98 - h / 2, cx = f(32 + i * 51.2), x = cx - w / 2, k = w / 50;
      const o = `<rect x="${x - 2.5}" y="${f(y - 2.5)}" width="${w + 5}" height="${f(h + 5)}" rx="4" fill="#a87a4d"/><rect x="${x}" y="${f(y)}" width="${w}" height="${f(h)}" rx="2" fill="${rgb(0.72, 0.6)}"/><g transform="translate(${cx} 98) scale(${f(k * 100) / 100})"><path d="M-9 -22L-22 -14L-17 0L-12 -3V24H12V-3L17 0L22 -14L9 -22Q0 -14 -9 -22Z" fill="${rgb(1, 1)}"/><path d="M4 24H12V-3L17 0L22 -14L9 -22Q10 0 4 24Z" fill="${rgb(0.88, 1)}"/></g>${T(cx, 158, `${n}かい`, 13, '', 'middle', 700)}`;
      return o;
    }).join('');
    add('mr-g-fifty', '320 206', '1かいでは8わりから9わりあまりをはねかえすのできづかないが、50かいはねかえすとあかるさは5780ぶんの1になる', `
      ${bg(206, '#e3d3c0')}<path d="M0 36H320V142H0Z" fill="#cdb9a4"/><rect y="168" width="320" height="38" fill="#b9966e"/><rect y="168" width="320" height="4" fill="#d0ae86"/>${fr}
      ${T(160, 23, 'はねかえる たびに かけざんで へる', 14)}${T(160, 193, '50かいで 5780ぶんの 1', 15, '', 'middle', 700)}`);
  }
  {
    const sh = ['#f0cf73', '#d3c868', '#a9b35a', '#7a934c', '#4d6d3c'], bgc = ['#e8efe9', '#cfe0d2', '#aecab4', '#86a98f', '#5b7f68'], sk = ['#f3cfae', '#d9c79c', '#b3b083', '#879068', '#5d6b4e'], hr = ['#5a4334', '#4f4030', '#43392b', '#373225', '#2b2a1e'];
    const wing = k => { let o = '', dx = 0; for (let i = 0; i < 4; i++) { const s = Math.pow(0.6, i), j = i ? i + 1 : 0; o += `<g transform="translate(${f(160 + k * (106 + dx))} 104) scale(${(k * s).toFixed(3)} ${s.toFixed(3)})"><path d="M-39 -66L39 -84V84L-39 66Z" fill="#a87a4d"/><path d="M-34 -60L34 -76V76L-34 60Z" fill="${bgc[j]}"/><path d="M-34 60V34Q-32 24 -26 23H-18Q-9 26 -7 65Z" fill="${sh[j]}"/><circle cx="-22" cy="10" r="11" fill="${sk[j]}"/><path d="M-33 8Q-33 -4 -21 -4Q-9 -4 -10 12Q-12 20 -15 20Q-15 8 -23 5Q-29 3 -33 8Z" fill="${hr[j]}"/></g>`; dx += s * 9; } return o; };
    add('mr-look-tunnel', '320 240', 'さんめんきょうであわせかがみをつくり、おくのじぶんのふくのいろを、てまえとくらべる', `
      ${bg(240, '#e5cfd0')}<rect y="184" width="320" height="56" fill="#b98f63"/><rect y="184" width="320" height="5" fill="#d3ad80"/>
      ${mirror('mr-look-tunnel-c', 116, 42, 88, 128, `<rect x="110" y="40" width="100" height="140" fill="#e8efe9"/>${person(160, 212, 3, { top: '#f0cf73', legs: false })}`, 3, '#e8efe9', '#a87a4d')}
      ${wing(-1)}${wing(1)}<path d="M108 34V178M212 34V178" stroke="#8a6449" stroke-width="3"/>
      ${back(160, 262, 2.9, '#f0cf73', { legs: false })}
      ${tag(160, 18, 'さんめんきょう', null, null, 13)}
      ${tag(44, 199, 'てまえ', 75, 146)}${tag(280, 199, 'おく', 278, 112)}<path d="M0 214H320V240H0Z" fill="#cfa87b"/><path d="M0 214H320V217H0Z" fill="#e2c39c"/>${T(160, 232, 'てまえと おくの いろを くらべる', 13.5)}`);
  }
  add('mr-look-glass-edge', '320 230', 'ガラスのいたやかがみのふちをななめからみる。まんなかはいろがないのに、ふちはみどりにみえる', `
    ${bg(230, '#e9dcc6')}<path d="M0 0H320V84H0Z" fill="#efe5d3"/>
    <path d="M0 170H320V230H0Z" fill="#c9a583"/><path d="M0 168H320V172H0Z" fill="${WHITE}"/><ellipse cx="160" cy="192" rx="140" ry="16" fill="#b98d72"/><ellipse cx="160" cy="191" rx="124" ry="12" fill="#c99f86"/><path d="M58 122V200M262 122V200" stroke="#8a6449" stroke-width="10" stroke-linecap="round"/><path d="M106 72V180M214 72V180" stroke="#a5805d" stroke-width="7" stroke-linecap="round"/>
    
    <path d="M24 112L86 58H234L296 112Z" fill="#e6f3f5" opacity=".72"/><path d="M106 104L156 62M126 104L172 66" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M24 112H296V124H24Z" fill="#6fb58f"/><path d="M24 112H296V115.500H24Z" fill="#a5d6bb"/><path d="M24 120H296V124H24Z" fill="#4f9470"/>
    ${shadow(226, 84, 16, 4)}<path d="M214 60H238L235 84H217Z" fill="#6a98bd"/><path d="M214 60H221L222 84H217Z" fill="#8fb6d2"/><path d="M226 60V40M226 52q-12 -2 -12 -13q11 1 12 13zM226 48q11 -1 12 -12q-11 1 -12 12z" stroke="#5f9f7f" stroke-width="2.500" fill="#5f9f7f"/><circle cx="226" cy="34" r="7" fill="${YEL}"/>
    ${tag(74, 34, 'まんなか', 128, 80, 13)}${tag(160, 150, 'ふちは みどり', 160, 118, 13)}${T(160, 224, 'みるだけ（ふちは するどい）', 13.5)}`);

  // ---------- カーブミラー ----------
  // うえから みた くるま（rot=0 で うえむき）
  const car = (x, y, rot, c, d, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-13" y="-22" width="30" height="48" rx="7" fill="#2a2924" opacity=".18"/><rect x="-14" y="-25" width="28" height="50" rx="8" fill="${c}"/><path d="M6 -25Q14 -25 14 -17V17Q14 25 6 25Z" fill="${d}"/><path d="M-10 -10Q0 -15 10 -10L8 -2H-8Z" fill="#dff0f5"/><path d="M-9 17H9L7 11H-7Z" fill="#b5d3df"/><rect x="-8" y="-1" width="16" height="11" rx="2" fill="${WHITE}" opacity=".28"/><path d="M-10 -23h5M5 -23h5" stroke="#fbe9a8" stroke-width="3" stroke-linecap="round"/></g>`;
  add('mr-c-what', '320 240', 'みとおしのわるいこうさてんで、かどのむこうからくるくるまやひとを、かがみでみえるようにする', `
    ${bg(240, '#a9c79a')}<path d="M0 46H320V62H0Z" fill="#dcd2bd"/>${tree(28, 52, 1.2)}${tree(76, 50, 1)}${tree(286, 52, 1.2)}
    <path d="M0 62H320V138H0Z" fill="#8d9aa1"/><path d="M122 130H200V240H122Z" fill="#8d9aa1"/><path d="M0 100H112M210 100H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="14 10"/><path d="M126 146H158" stroke="${WHITE}" stroke-width="5"/>
    <path d="M0 138H122V240H0ZM200 138H320V240H200Z" fill="#b9ac94"/>
    <path d="M0 144H108V156H0Z" fill="#e8dfcd"/><path d="M0 156H96V164H0Z" fill="#a39478"/><path d="M96 144H108V240H96Z" fill="#e8dfcd"/><path d="M108 144H114V240H108Z" fill="#a39478"/><path d="M0 164H96V240H0Z" fill="#9bbd8e"/><path d="M10 200L48 176L86 200V240H10Z" fill="#c9634e"/><path d="M48 176L86 200V240H48Z" fill="#a94d3b"/>
    <path d="M214 144H320V156H214Z" fill="#e8dfcd"/><path d="M224 156H320V164H224Z" fill="#a39478"/><path d="M212 144H224V240H212Z" fill="#e8dfcd"/><path d="M224 164H320V240H224Z" fill="#9bbd8e"/><path d="M238 200L276 176L314 200V240H238Z" fill="#6a98bd"/><path d="M276 176L314 200V240H276Z" fill="#527fa3"/>
    ${car(50, 82, 90, BLUE, '#527fa3')}${car(142, 192, 0, '#d8604c', '#b54a39')}${person(188, 212, 0.95, { top: YEL })}
    ${ray(143, 164, 158, 52, 3, '#f0b53c', 0)}${ray(158, 52, 82, 80, 3, '#f0b53c')}
    <path d="M168 42V66" stroke="#c9702c" stroke-width="6"/><circle cx="168" cy="33" r="24" fill="#d98238"/><circle cx="167" cy="32" r="21.500" fill="#efa35c"/><clipPath id="mr-c-what-c"><circle cx="168" cy="33" r="18"/></clipPath><g clip-path="url(#mr-c-what-c)"><rect x="148" y="13" width="40" height="40" fill="#cfe5ec"/><path d="M148 30H188V53H148Z" fill="#c4b79f"/><path d="M164 26H172L184 53H152Z" fill="#8d9aa1"/><path d="M162 46V39L164 34H172L174 39V46Z" fill="#d8604c"/><path d="M164.500 38L166 35.500H170L171.500 38Z" fill="#dff0f5"/></g><path d="M154 26Q158 18 166 17" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
    ${tag(56, 168, 'みえない かべ', 102, 190)}${tag(232, 24, 'ミラー', 190, 30)}`);

  // よこから みた くるま（みぎむき）
  const sideCar = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 2, 56, 5, 0.25)}<path d="M-52 -8V-24Q-52 -30 -44 -31L-32 -48Q-29 -52 -23 -52H12Q18 -52 22 -48L36 -31Q52 -29 53 -20V-8Q53 -5 49 -5H-48Q-52 -5 -52 -8Z" fill="${BLUE}"/><path d="M-52 -14H53V-8Q53 -5 49 -5H-48Q-52 -5 -52 -8Z" fill="#527fa3"/><path d="M-36 -31L-27 -45Q-26 -47 -22 -47H-7V-31ZM-2 -47H11Q15 -47 17 -45L29 -31H-2Z" fill="#dff0f5"/><circle cx="8" cy="-36" r="6" fill="${SKIN}"/><path d="M2 -35Q1 -44 9 -43Q14 -42 13 -39Q7 -40 5 -34Z" fill="${HAIR}"/><circle cx="11" cy="-36" r="1" fill="${INK}"/><path d="M-2 -31H16V-29H-2Z" fill="${BLUE}"/><path d="M-12 -25h7" stroke="#3f6b92" stroke-width="2.500" stroke-linecap="round"/><rect x="-53" y="-27" width="5" height="9" rx="2" fill="#e8402f"/><path d="M46 -25H52V-18H47Z" fill="#fbe9a8"/>${[-31, 32].map(a => `<circle cx="${a}" cy="-5" r="10.500" fill="${INK}"/><circle cx="${a}" cy="-5" r="5" fill="#c3ccd0"/>`).join('')}</g>`;
  add('mr-c-step1', '320 226', 'みとおしのわるいかどにちかづいたら、とまるか、ゆっくりにする', `
    ${bg(226, '#d5e8ee')}${cloud(62, 32, 0.8)}<path d="M206 106Q260 92 320 104V142H206Z" fill="#9cc4a2"/><path d="M34 60L84 34L134 60V84H34Z" fill="#c9634e"/>
    <path d="M232 142L250 104H268L320 142Z" fill="#9aa6ac"/>
    <path d="M0 76H216V146H0Z" fill="#cfc3ac"/><path d="M0 76H216V83H0Z" fill="#e6dcc8"/><path d="M216 76L226 82V141L216 146Z" fill="#a39478"/><path d="M0 100H216M0 122H216M30 83V100M84 83V100M138 83V100M192 83V100M56 100V122M110 100V122M164 100V122M30 122V146M84 122V146M138 122V146M192 122V146" stroke="#b7aa91" stroke-width="2"/>
    <path d="M0 142H232L222 152H0Z" fill="#dcd5c4"/><path d="M0 152H320V226H0Z" fill="#8d9aa1"/><path d="M232 142H320V154H222Z" fill="#8d9aa1"/><path d="M0 214H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 12"/><path d="M192 158H201L195 200H184Z" fill="${WHITE}"/>
    <path d="M296 150V84" stroke="#d98238" stroke-width="6"/><circle cx="296" cy="72" r="18" fill="#d98238"/><circle cx="295.500" cy="71.500" r="13.500" fill="${GL}"/><path d="M286 69Q288 61 296 60" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M208 150V60" stroke="#c3ccd0" stroke-width="5"/><path d="M176 18Q174 13 180 13H236Q242 13 240 18L212 66Q208 71 204 66Z" fill="${WHITE}"/><path d="M181 17H235L208 63Z" fill="#c9322a"/>${T(208, 31, 'とまれ', 11.5, '#fff', 'middle', 700)}
    ${sideCar(118, 186, 1.12)}<path d="M50 160H34M50 172H26" stroke="#dfe6e9" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(262, 178, 'とまる', 193, 178, 14)}${tag(48, 112, 'ゆっくり', null, null, 14)}`);

  add('mr-c-step2', '320 240', 'カーブミラーで、かどのむこうからくるまやじてんしゃやひとがきていないかをみる', `
    ${bg(240, '#cfe5ec')}${cloud(40, 40, 0.8)}${cloud(284, 66, 0.8)}<path d="M0 158Q40 146 80 156T160 154 240 154T320 152V206H0Z" fill="#8fbd96"/><path d="M0 150H70V206H0Z" fill="#cfc3ac"/><path d="M0 150H70V157H0Z" fill="#e6dcc8"/><path d="M0 180H70M34 157V180M16 180V206M54 180V206" stroke="#b7aa91" stroke-width="2"/><path d="M0 204H320V240H0Z" fill="#d9ceb8"/><path d="M0 204H320V207H0Z" fill="#c2b59b"/>
    <rect x="154" y="160" width="12" height="50" fill="#d98238"/><rect x="154" y="160" width="4" height="50" fill="#efa35c"/>
    <circle cx="160" cy="92" r="81" fill="#d98238"/><circle cx="159" cy="91" r="77" fill="#efa35c"/><clipPath id="mr-c-step2-c"><circle cx="160" cy="92" r="69"/></clipPath>
    <g clip-path="url(#mr-c-step2-c)"><rect x="90" y="22" width="140" height="140" fill="#d9ecf1"/><path d="M90 74Q160 52 230 74V162H90Z" fill="#9cc4a2"/><path d="M144 62H172Q206 104 224 162H96Q118 104 144 62Z" fill="#8d9aa1"/><path d="M158 66Q159 74 159 80M160 92Q160 104 160 114M160 128V146" stroke="${WHITE}" stroke-width="2.500" fill="none"/><path d="M90 50Q112 52 136 66V80Q112 104 90 124Z" fill="#cfc3ac"/><path d="M90 50Q112 52 136 66V69Q112 58 90 57Z" fill="#e6dcc8"/><path d="M230 56Q204 58 182 68V80Q208 96 230 116Z" fill="#e2c9a0"/>
      <g transform="translate(138 118)">${shadow(0, 13, 20, 3, 0.25)}<path d="M-15 6H-8V14H-15ZM8 6H15V14H8Z" fill="${INK}"/><path d="M-18 10V-4Q-17 -9 -12 -10L-8 -20Q-7 -22 -4 -22H4Q7 -22 8 -20L12 -10Q17 -9 18 -4V10Z" fill="#d8604c"/><path d="M-10 -10L-6 -19H6L10 -10Z" fill="#dff0f5"/><circle cx="-12" cy="-2" r="3" fill="#fbe9a8"/><circle cx="12" cy="-2" r="3" fill="#fbe9a8"/><path d="M-7 1H7V5H-7Z" fill="#a94234"/></g>
      <g transform="translate(179 108)"><path d="M0 -2V16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -5H7" stroke="#5d6c75" stroke-width="2.500" stroke-linecap="round"/>${person(0, 6, 0.75, { top: '#5f9f7f', legs: false })}<path d="M-3 -2L-3 8M3 -2L3 8" stroke="#4f6f8c" stroke-width="3" stroke-linecap="round"/></g>
      ${person(207, 130, 0.85, { top: YEL })}</g>
    <path d="M100 76Q110 44 144 32" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M92 50Q160 -28 228 50L221 56Q160 -2 99 56Z" fill="#c9702c"/>
    ${T(160, 229, 'くるま・じてんしゃ・ひとが うつって いないか', 13)}`);
})();
