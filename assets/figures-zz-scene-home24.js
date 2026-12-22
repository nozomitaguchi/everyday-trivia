// 場面の図 おうちの なか（各話の1枚目）：こおり・きゅうばん・テープ・かさ・ファスナー
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#dfae86';
  // 人さしゆびの 先が (0, 0)。下むき。手くびは 上
  const finger = (x, y, rot, s = 1, sleeve = '#6a98bd', flip = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})"><path d="M-6 -66H26V-92H-6Z" fill="${sleeve}"/><path d="M-6 -66H26V-73H-6Z" fill="${WHITE}" opacity=".45"/><path d="M-6 -6V-44Q-6 -56 -3 -66H23Q30 -54 29 -40Q28 -30 21 -30H6V-6Q6 0 0 0T-6 -6Z" fill="${SK}"/><path d="M6 -32Q6 -25 10 -25T14 -32Q14 -26 18 -26T22 -33Q22 -29 25.500 -30T29 -40L24 -44H6Z" fill="${SD}"/><path d="M-3.600 -5Q-3.600 -11 0 -11T3.600 -5Q0 -2 -3.600 -5Z" fill="#fbe6d6"/><path d="M-6 -40Q-16 -36 -14 -28Q-10 -24 -6 -30Z" fill="${SK}"/></g>`;

  // ---------- こおる → こおり ----------
  {
    const flake = (x, y, r) => `<path d="M${x - r} ${y}H${x + r}M${x - r * 0.5} ${y - r * 0.87}L${x + r * 0.5} ${y + r * 0.87}M${x + r * 0.5} ${y - r * 0.87}L${x - r * 0.5} ${y + r * 0.87}" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round"/>`;
    add('ice-words', '320 250', '「こおる」と いう ことばから「こおり」と いう なまえが できた', `
      ${bg(250, '#a9c3d6')}<path d="M0 118Q50 92 110 112T220 104T320 116V170H0Z" fill="#8fadc4"/>
      <g transform="translate(46 2)"><path d="M196 150V100L232 74L268 100V150Z" fill="#8a6f5c"/><path d="M188 104L232 68L276 104L268 108L232 80L196 108Z" fill="#f4f8fa"/><rect x="222" y="112" width="20" height="18" rx="2" fill="#f2cf6b"/><path d="M232 112v18M222 121h20" stroke="#8a6f5c" stroke-width="2"/></g>
      <path d="M0 146Q80 134 170 146T320 142V250H0Z" fill="#e6eef2"/><path d="M0 206Q90 196 180 208T320 204V250H0Z" fill="#d3e0e8"/>
      ${[[20, 70, 5], [60, 92, 4], [118, 74, 4], [150, 96, 5], [184, 80, 4], [206, 104, 5], [308, 78, 4], [140, 126, 3.5]].map(a => flake(...a)).join('')}
      ${shadow(78, 208, 64, 9)}
      <path d="M18 160L28 202Q78 218 128 202L138 160Z" fill="#c08a5a"/><path d="M106 164L104 208Q120 206 128 202L138 160Z" fill="#a06f45"/><path d="M44 166L48 207M68 168L69 210M90 168L89 210" stroke="#a06f45" stroke-width="1.600"/><path d="M21 174Q78 192 135 174L133 182Q78 200 23 182Z" fill="#7d8a90"/>
      <ellipse cx="78" cy="160" rx="60" ry="17" fill="#d9a876"/><ellipse cx="78" cy="160.500" rx="54" ry="13.500" fill="#4f8db0"/>
      <path d="M78 147C108 147 132 153 132 160.500S108 174 78 174S24 168 24 160.500S48 147 78 147ZM60 158L72 153L82 157L98 154L104 161L94 164L90 169L76 166L62 168L56 163Z" fill="#e3f3f8" fill-rule="evenodd"/>
      <path d="M36 158L52 162M44 153L56 158M112 154L104 160M120 163L104 162M96 171L92 167M58 171L64 167" stroke="#a9d2e2" stroke-width="1.600" stroke-linecap="round"/><path d="M34 153Q50 149 66 149" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${arrow(176, 176, 90, 22, '#c9634e', 9)}
      ${shadow(244, 216, 34, 6)}
      ${person(244, 216, 2.15, { top: '#c9634e', bottom: '#4f6f8c', arm: `<path d="M-6 -21L-13.500 -13M6 -21L13.500 -13" stroke="#a84c39" stroke-width="4" stroke-linecap="round"/>` })}
      <g transform="translate(244 189) scale(.95 .74) translate(-244 -178)"><path d="M210 176Q208 158 226 156Q246 151 264 156Q282 160 278 178Q280 194 262 198Q242 203 224 198Q208 194 210 176Z" fill="#cbe6f0" opacity=".93"/><path d="M278 178Q280 194 262 198Q242 203 224 198Q212 195 210 184Q226 194 246 193Q268 191 278 172Z" fill="#8fc3d8" opacity=".9"/><path d="M220 168Q224 162 236 161" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M252 172l10 6l-3 9M262 178l9 -3" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".9"/></g>
      <circle cx="211" cy="189" r="5.500" fill="${SK}"/><circle cx="277" cy="189" r="5.500" fill="${SK}"/>
      ${tag(78, 26, 'うごきの ことば')}${T(78, 58, 'こおる', 23, '#2f4f68', 'middle', 700)}${tag(244, 26, 'ものの なまえ')}${T(244, 58, 'こおり', 23, '#2f4f68', 'middle', 700)}
      ${T(160, 238, 'こおる → こおり', 14)}`);
  }

  // ---------- まんなかが しろい こおり ----------
  {
    const cube = (x, y, core) => { const w = 92, d = 26, e = 18; return `<path d="M${x + 4} ${y + w + 5}H${x + w + 26}L${x + w + 46} ${y + w - 12}H${x + 30}Z" fill="#7f5f42" opacity=".25"/>
      <path d="M${x} ${y}L${x + d} ${y - e}H${x + w + d}V${y + w - e}L${x + w} ${y + w}H${x}Z" fill="#cfe9f2" opacity=".68"/>
      <path d="M${x + d} ${y - e}V${y + w - e}H${x + w + d}M${x + d} ${y + w - e}L${x} ${y + w}" stroke="#f4fbfd" stroke-width="1.400" fill="none" opacity=".5"/>
      ${core}
      <path d="M${x} ${y}L${x + d} ${y - e}H${x + w + d}L${x + w} ${y}Z" fill="#f4fbfd" opacity=".62"/><path d="M${x + w} ${y}L${x + w + d} ${y - e}V${y + w - e}L${x + w} ${y + w}Z" fill="#6fa9c4" opacity=".5"/>
      <path d="M${x} ${y}H${x + w}V${y + w}M${x + w} ${y}L${x + w + d} ${y - e}" stroke="#fff" stroke-width="1.800" fill="none" stroke-linejoin="round" opacity=".7"/><path d="M${x + 10} ${y + 14}V${y + 46}M${x + 10} ${y + 56}v5" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M${x - 5} ${y + w}Q${x + 30} ${y + w + 7} ${x + w} ${y + w + 3}Q${x + w + 14} ${y + w} ${x + w + 22} ${y + w - 12}L${x + w} ${y + w}Z" fill="#bfe0ec" opacity=".8"/>`; };
    let dots = ''; const P = [[-19, -6, 2], [-12, 8, 1.6], [-8, -14, 2.2], [0, 2, 2], [6, -17, 1.6], [8, 12, 2.4], [14, -5, 2], [20, 5, 1.6], [-2, 17, 1.8], [-24, 4, 1.4], [18, -15, 1.4], [-15, 19, 1.5], [26, -4, 1.3]];
    P.forEach(([a, b, r]) => { dots += `<circle cx="${77 + a}" cy="${128 + b}" r="${r}" fill="#fff" stroke="#c3d4da" stroke-width=".8"/>`; });
    const core = `<ellipse cx="77" cy="128" rx="36" ry="33" fill="#fff" opacity=".35"/><path d="M77 100Q98 98 104 116Q112 134 98 148Q82 162 62 153Q42 146 46 126Q50 102 77 100Z" fill="#fdfefe" opacity=".75"/><ellipse cx="77" cy="128" rx="21" ry="19" fill="#fff"/>${dots}`;
    add('ice-white', '320 244', 'いえの れいとうこで つくった こおりは、まわりが すきとおって いて、まんなかだけ しろく にごって いる', `
      ${bg(244, '#c97a62')}<path d="M0 62H320M0 118H320M56 0V62M136 0V62M216 0V62M296 0V62M16 62V118M96 62V118M176 62V118M256 62V118M56 118V150M136 118V150M216 118V150M296 118V150" stroke="#dc9a84" stroke-width="3"/>
      <rect y="150" width="320" height="94" fill="#d8b083"/><rect y="150" width="320" height="6" fill="#e8c9a0"/><path d="M0 214Q80 208 160 214T320 212M0 176Q100 182 200 176T320 180" stroke="#c89c6c" stroke-width="2" fill="none"/>
      ${cube(24, 92, core)}${cube(186, 92, '')}
      ${tag(74, 28, 'まんなかが しろい', 77, 118, 13)}${tag(236, 28, 'すきとおって いる', 236, 118, 13)}
      ${T(80, 226, 'いえの こおり', 14.5)}${T(240, 226, 'おみせの こおり', 14.5)}`);
  }

  // ---------- きゅうばんの ざいりょう ----------
  {
    const cup = (x, y, c, l, d, o = 1) => `<ellipse cx="${x + 5}" cy="${y + 6}" rx="42" ry="42" fill="#2a4a58" opacity=".18"/><circle cx="${x}" cy="${y}" r="42" fill="${c}" opacity="${o}"/><path d="M${x + 30} ${y - 29}A42 42 0 1 1 ${x - 34} ${y + 25}A46 46 0 0 0 ${x + 30} ${y - 29}Z" fill="${d}" opacity="${o < 1 ? 0.55 : 0.8}"/><circle cx="${x}" cy="${y}" r="27" fill="${l}" opacity="${o * 0.55}"/><circle cx="${x + 1.500}" cy="${y + 2}" r="13" fill="${d}"/><circle cx="${x}" cy="${y}" r="12" fill="${l}"/><circle cx="${x}" cy="${y}" r="5" fill="${d}" opacity=".7"/><path d="M${x - 33} ${y - 8}A34 34 0 0 1 ${x - 9} ${y - 33}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`;
    add('suction-cup-materials', '320 236', 'きゅうばんの ざいりょう。すきとおった えんビ、いろの ついた ゴム、ゴムのように のびる エラストマー', `
      ${bg(236, '#8fb7c4')}<path d="M0 46H320M0 104H320M0 162H320M30 0V46M88 0V46M146 0V46M204 0V46M262 0V46M59 46V104M117 46V104M175 46V104M233 46V104M291 46V104M30 104V162M88 104V162M146 104V162M204 104V162M262 104V162" stroke="#b4d2db" stroke-width="3"/>
      <rect y="172" width="320" height="64" fill="#e6d3b3"/><rect y="168" width="320" height="7" fill="#f4e6cd"/>
      ${cup(56, 90, '#e4f5f8', '#f4fcfd', '#8dbccb', 0.5)}
      ${cup(160, 90, '#c9634e', '#dd8470', '#a04635')}
      ${cup(264, 82, '#e3aab2', '#f2cbd0', '#c4808b')}
      <path d="M234 108Q250 126 256 146Q258 152 264 152T272 146Q278 126 294 108Q264 132 234 108Z" fill="#e3aab2"/><path d="M264 122Q276 122 294 108Q278 126 272 146Q270 152 264 152Z" fill="#c4808b" opacity=".6"/>
      <g transform="translate(264 148)"><path d="M-22 26Q-20 8 -8 -4Q-2 -8 0 -1Q2 -8 8 -4Q20 8 22 26Z" fill="${SK}"/><path d="M0 -1Q3 10 0 24" stroke="${SD}" stroke-width="2" fill="none"/><path d="M-9 -2q3 -5 7 -1q-1 5 -4 5zM9 -2q-3 -5 -7 -1q1 5 4 5z" fill="#fbe6d6"/><path d="M-26 27H26V38H-26Z" fill="none"/></g>
      <rect y="172" width="320" height="64" fill="#e6d3b3"/><rect y="168" width="320" height="7" fill="#f4e6cd"/>
      ${T(56, 194, 'えんビ', 15, '', 'middle', 700)}${T(160, 194, 'ゴム', 15, '', 'middle', 700)}${T(264, 194, 'エラストマー', 15, '', 'middle', 700)}
      ${T(56, 213, 'すきとおった', 12)}${T(160, 213, 'いろの ついた', 12)}${T(264, 213, 'ゴムのように', 12)}${T(264, 228, 'のびる', 12)}`);
  }

  // きゅうばんの よこがお。面に つく ところが x=0、右へ のびる
  const side = (gap = 0) => `<path d="M24 -8H40V8H24Z" fill="#b9707c"/><path d="M24 2H40V8H24Z" fill="#a05a67"/><path d="M0 -40C10 -38 27 -24 27 0S10 38 0 40Z" fill="#e3aab2"/><path d="M0 40C10 38 27 24 27 0C20 18 8 28 0 30Z" fill="#c4808b"/><path d="M0 ${-33 + gap}C6 -28 17 -16 17 0S6 28 0 ${33 - gap}Z" fill="#fbead3"/><path d="M6 -31Q18 -22 21 -10" stroke="#f7dadd" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="42" cy="0" r="7" fill="#8f9ba2"/><circle cx="40" cy="-2" r="3" fill="#c6d0d4"/><path d="M42 5V20Q42 30 51 30T60 22" stroke="#8f9ba2" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M41 6V20" stroke="#c6d0d4" stroke-width="1.600" stroke-linecap="round"/>`;
  // ---------- くっつく・おちる ----------
  add('suction-cup-sticks', '320 256', 'ひだり：つるつるの まどガラスに きゅうばんが くっつき、フックに ふくろを かけても おちない。みぎ：おなじ きゅうばんを ざらざらの かべに おしつけると、ポロッと おちる', `
      <rect width="160" height="256" fill="#f3e6d6"/><rect x="160" width="160" height="256" fill="#dfe9dc"/><rect y="222" width="320" height="34" fill="#c9a27c"/><rect y="219" width="320" height="4" fill="${WHITE}"/>
      <rect y="36" width="30" height="176" fill="#a9d3e6"/><path d="M0 170Q14 158 30 168V212H0Z" fill="#7fb08f"/>${cloud(10, 76, 0.55)}
      <rect x="26" y="36" width="12" height="176" fill="#d5eef5"/><rect x="35" y="36" width="3" height="176" fill="#9ccadb"/><path d="M29 52V84M29 150V190" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>
      <rect y="28" width="44" height="10" fill="#b0835a"/><rect y="210" width="48" height="10" fill="#b0835a"/><rect y="28" width="44" height="3" fill="#cfa47b"/>
      <g transform="translate(38 92)">${side()}</g>
      <path d="M78 146Q82 120 93 120T110 146" stroke="#c4972c" stroke-width="4" fill="none"/><path d="M68 144H122L128 206Q96 212 62 206Z" fill="#e5b844"/><path d="M108 144H122L128 206Q120 209 108 209Z" fill="#c4972c"/><path d="M74 150V198" stroke="#f3d98a" stroke-width="4" stroke-linecap="round"/><path d="M86 176q6 -8 12 0t-6 12q-8 -6 -6 -12z" fill="#fbead3"/>
      <path d="M160 0H186L182 14L189 30L183 46L190 62L184 80L190 98L183 116L189 134L184 150L190 168L183 186L189 204L185 220H160Z" fill="#b9a88b"/><path d="M186 0L182 14L189 30L183 46L190 62L184 80L190 98L183 116L189 134L184 150L190 168L183 186L189 204L185 220H179L183 204L177 186L184 168L178 150L183 134L177 116L184 98L178 80L184 62L177 46L183 30L176 14L180 0Z" fill="#9c8a6d"/>
      ${[[166, 20], [172, 50], [165, 78], [173, 104], [166, 132], [172, 158], [165, 186], [173, 208], [169, 66], [168, 118], [170, 174]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.800" fill="#d5c7ab"/>`).join('')}
      <g opacity=".28"><g transform="translate(191 88)">${side()}</g></g>
      ${shadow(252, 224, 34, 5)}
      <g transform="translate(224 156) rotate(38)">${side(2)}</g>
      <path d="M262 96V122M280 104V126M244 104V116" stroke="#6f8f80" stroke-width="3" stroke-linecap="round"/>
      ${T(284, 156, 'ポロッ', 17, '#b8503c', 'middle', 700)}
      ${tag(102, 20, 'つるつるの まど', null, null, 13)}${tag(248, 20, 'ざらざらの かべ', null, null, 13)}
      <circle cx="136" cy="60" r="11" fill="#2e8a63"/><circle cx="136" cy="60" r="5" fill="none" stroke="#fff" stroke-width="2.600"/><circle cx="296" cy="60" r="11" fill="#c9634e"/><path d="M291.500 55.500l9 9M300.500 55.500l-9 9" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>
      ${T(80, 244, 'くっつく', 14)}${T(240, 244, 'おちる', 14)}`);

  // ---------- きゅうばんの れきし ----------
  {
    const P = (x, y, w, f) => `<rect x="${x}" y="${y}" width="160" height="200" fill="${w}"/><rect x="${x}" y="${y + 134}" width="160" height="66" fill="${f}"/>`;
    const cap = (x, y, a, b, c) => T(x, y, a, 15, '#8c4030', 'middle', 700) + T(x, y + 18, b, 12) + (c ? T(x, y + 34, c, 12) : '');
    const glass = `<path d="M-19 0C-25 -14 -20 -34 0 -36C20 -34 25 -14 19 0Z"`;
    add('suction-cup-history', '320 400', 'きゅうばんの れきし。ひで くうきを ぬいた すいだま、くうきの おもさの はっけん、1868ねんの ゴムの とって、そして いまの フックへ', `
      ${P(0, 0, '#e3c59c', '#c99f70')}${P(160, 0, '#c8d3c0', '#a9b594')}${P(0, 200, '#d9b8a6', '#c4957e')}${P(160, 200, '#a9ccd6', '#d8bd97')}
      <path d="M0 134V112Q30 82 84 86Q130 88 160 106V134Z" fill="${SK}"/><path d="M0 134V126Q60 108 160 120V134Z" fill="${SD}"/>
      <ellipse cx="96" cy="88" rx="19" ry="7" fill="#e8b08f"/><g transform="translate(96 91)">${glass} fill="#8a6a4a" opacity=".85"/><path d="M-15 -6C-18 -20 -10 -30 -2 -31" stroke="#c9a27c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 0Q0 -12 13 0Z" fill="#f3cfae"/><path d="M-19 -1H19" stroke="#6a4e36" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="translate(38 74)">${glass} fill="#8a6a4a" opacity=".55"/><path d="M-19 -1H19" stroke="#6a4e36" stroke-width="4" stroke-linecap="round"/><path d="M0 -4Q-11 -8 -6 -18Q-3 -20 -1 -29Q9 -20 9 -12Q8 -5 0 -4Z" fill="#e5803e"/><path d="M0 -4Q-5 -8 -1 -13Q1 -15 2 -18Q7 -10 4 -6Q3 -4 0 -4Z" fill="#f7e08a"/></g>
      <rect x="172" y="122" width="136" height="8" rx="2" fill="#8a6449"/><path d="M184 130v14M296 130v14" stroke="#6f4d36" stroke-width="7"/><rect x="160" y="146" width="160" height="54" fill="#a9b594"/>
      <path d="M206 104H274L266 122H214Z" fill="#d3e6ea"/><path d="M209 109H271L265 120H215Z" fill="#8f9ba2"/><ellipse cx="240" cy="109" rx="31" ry="4" fill="#b7c2c8"/>
      <rect x="234" y="20" width="12" height="92" rx="6" fill="#e9f5f7"/><path d="M234 46H246V108Q240 112 234 108Z" fill="#8f9ba2"/><path d="M236.500 48V104" stroke="#d3dce0" stroke-width="2.400"/>
      ${arrow(217, 102, 180, 16, '#4f7fa8', 6)}${arrow(263, 102, 180, 16, '#4f7fa8', 6)}
      <rect x="14" y="226" width="132" height="108" rx="3" fill="#8a5a3c"/><rect x="20" y="232" width="120" height="44" rx="2" fill="#b37a50"/><rect x="20" y="282" width="120" height="46" rx="2" fill="#a56d46"/><path d="M20 234H140M20 284H140" stroke="#cf9b70" stroke-width="3"/>
      <g transform="translate(80 254)"><ellipse cx="4" cy="4" rx="20" ry="20" fill="#5a3420" opacity=".3"/><circle r="20" fill="#55504e"/><path d="M14 -14A20 20 0 0 1 -14 14A23 23 0 0 0 14 -14Z" fill="#3d3938"/><path d="M-14 -5Q-12 -12 -5 -14" stroke="#9a9491" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="4" cy="4" r="10" fill="#37322f"/><circle r="10" fill="#6d6664"/><circle cx="-3" cy="-3" r="3.500" fill="#aaa4a1"/></g><circle cx="80" cy="305" r="3.500" fill="#6f4a30"/><path d="M76 308l8 4" stroke="#6f4a30" stroke-width="2"/>
      <path d="M160 236H320M160 276H320M160 316H320M200 200V236M250 200V236M300 200V236M176 236V276M226 236V276M276 236V276M200 276V316M250 276V316M300 276V316" stroke="#c6dfe6" stroke-width="2.600"/><rect x="160" y="330" width="160" height="70" fill="#d8bd97"/><rect x="160" y="327" width="160" height="5" fill="#f2e2c6"/>
      <circle cx="243" cy="245" r="23" fill="#4f7886" opacity=".3"/><circle cx="240" cy="242" r="23" fill="#d6eef4" opacity=".9"/><path d="M257 227A23 23 0 0 1 226 260A27 27 0 0 0 257 227Z" fill="#8dbccb"/><circle cx="240" cy="242" r="10" fill="#c9634e"/><path d="M240 242V262Q240 270 248 270T256 262" stroke="#b04f3c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M224 236Q227 227 235 225" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      <circle cx="248" cy="273" r="5" stroke="#6f7f88" stroke-width="2.600" fill="none"/><path d="M248 278V302" stroke="#6f7f88" stroke-width="4"/><path d="M232 300H264Q264 318 248 318T232 300Z" fill="#8fa3ad"/><path d="M237 303Q239 311 246 313" stroke="#d5dfe3" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      <path d="M0 200H320M160 0V400" stroke="#fbead3" stroke-width="3"/>
      ${cap(80, 154, 'むかし', 'すいだま', 'ひで くうきを ぬく')}${cap(240, 160, '1600ねんだい', 'くうきの おもさの', 'はっけん')}
      ${cap(80, 354, '1868ねん', 'ゴムの きゅうばんの', 'とって')}${cap(240, 354, 'いま', 'きゅうばんの フック')}
      ${[[160, 70], [160, 290]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" fill="#fbead3"/>${next(a - 3, b)}`).join('')}<g transform="translate(160 200) rotate(135)"><circle r="12" fill="#fbead3"/>${next(-3, 0)}</g>`);
  }

  // ---------- 吸＋盤 ----------
  add('suction-cup-words', '320 288', '「きゅうばん」は かんじで「吸（すう）」と「盤（さら）」。すいつく ひらたい おさら という いみ', `
      <rect width="160" height="160" fill="#f0cfa8"/><rect x="160" width="160" height="160" fill="#c5d8c4"/><rect y="126" width="320" height="40" fill="#b98a5f"/><rect y="124" width="320" height="5" fill="#d4a87c"/>
      <rect y="158" width="320" height="130" fill="#86adc9"/><path d="M0 200H320M0 244H320M40 158V200M120 158V200M200 158V200M280 158V200M80 200V244M160 200V244M240 200V244M320 200V244" stroke="#a9c8dc" stroke-width="3"/><rect y="156" width="320" height="5" fill="#8a6040"/>
      ${person(44, 156, 2.4, { top: '#c9634e', legs: false, mouth: 'M-.900 -27.200h1.800', arm: '<path d="M-6 -21L-9 -14" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/>' })}<rect y="126" width="160" height="30" fill="#b98a5f"/><rect y="124" width="160" height="5" fill="#d4a87c"/>
      <path d="M72 98H100L96 136H76Z" fill="#e8f4f6" opacity=".75"/><path d="M73 110H99L96 134H76Z" fill="#e5a13e"/><path d="M86 132L82 90L46 91" stroke="#fffdf8" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M86 130L82 90L48 91" stroke="#e5a13e" stroke-width="2.400" fill="none" stroke-linejoin="round"/>
      <ellipse cx="222" cy="136" rx="50" ry="11" fill="#7d5a3d" opacity=".35"/><ellipse cx="220" cy="130" rx="50" ry="12" fill="#dfe6e4"/><ellipse cx="220" cy="128" rx="50" ry="11.500" fill="#fbfcf9"/><ellipse cx="220" cy="129" rx="35" ry="7" fill="#dfe8e6"/><ellipse cx="220" cy="128" rx="43" ry="9.200" fill="none" stroke="#6a98bd" stroke-width="2"/>
      ${T(124, 66, '吸', 44, '#8c4030', 'middle', 700)}${T(124, 90, 'すう', 15)}
      ${T(280, 66, '盤', 44, '#2f6b52', 'middle', 700)}${T(280, 90, 'さら', 15)}
      <circle cx="160" cy="54" r="14" fill="${WHITE}"/><path d="M160 47v14M153 54h14" stroke="#c97f3e" stroke-width="4" stroke-linecap="round"/>
      ${arrow(160, 176, 180, 14, '#fbead3', 9)}
      <circle cx="165" cy="221" r="33" fill="#3f6480" opacity=".3"/><circle cx="160" cy="216" r="33" fill="#e3aab2"/><path d="M184 193A33 33 0 0 1 135 238A37 37 0 0 0 184 193Z" fill="#c4808b"/><circle cx="160" cy="216" r="21" fill="#efc4ca"/><circle cx="160" cy="216" r="9" fill="#c4808b"/><circle cx="158" cy="214" r="6" fill="#e3aab2"/><path d="M134 210Q137 195 150 189" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      ${tag(56, 216, 'きゅうばん', 134, 217, 13)}
      ${tag(160, 270, 'すいつく ひらたい おさら', null, null, 14)}`);

  // ---------- テープは こすると くっつく ----------
  add('tape-sticky', '320 246', 'ひだり：かみの うえに テープを のせた だけ。みぎ：ゆびで うえから こすると、ペタッと くっつく。のりの ように かわくのを またなくても、すぐ くっつく', `
      <rect width="160" height="246" fill="#8fb0a4"/><rect x="160" width="160" height="246" fill="#d9a57e"/><path d="M0 62H160M0 132H160M0 202H160" stroke="#83a598" stroke-width="2"/><path d="M160 62H320M160 132H320M160 202H320" stroke="#cd966d" stroke-width="2"/>
      ${[8, 168].map(x => `<path d="M${x + 5} 82L${x + 142} 76L${x + 150} 202L${x + 12} 208Z" fill="#3a3833" opacity=".18"/><path d="M${x} 76L${x + 137} 72L${x + 143} 196L${x + 5} 201Z" fill="#fdf9ec"/>`).join('')}
      ${[0, 1].map(k => `<path d="M${22 + k * 160} 180l24 -20l16 12l12 -8l20 14z" fill="#b9d3bf"/><circle cx="${96 + k * 160}" cy="164" r="6" fill="#f2cf6b"/>`).join('')}
      <path d="M22 138Q46 130 70 134T116 126L140 112L136 126L118 142Q94 140 72 146T24 150Z" fill="#7d8f8a" opacity=".28"/>
      <path d="M18 116Q42 106 68 113T112 106Q130 102 143 84L152 101Q138 122 116 126Q94 126 72 133T22 136Z" fill="#cfe6ec" opacity=".85"/><path d="M112 106Q130 102 143 84L152 101Q138 122 116 126Z" fill="#a9cfdb" opacity=".8"/><path d="M24 119Q44 111 66 117M76 118Q96 116 110 111" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M143 84l2.500 2l-.5 4l3 1l0 4l3 2l1 4" stroke="#7fb0c0" stroke-width="1.500" fill="none"/>
      <path d="M184 116L298 110L299 131L185 137Z" fill="#cfe6ec" opacity=".8"/><path d="M184 116l2 3l-1.500 4l2 3.500l-1.500 4l1 6.500" stroke="#8fbccb" stroke-width="1.500" fill="none"/><path d="M298 110l1.500 4l-2 3.500l2 4l-1.500 4l1 5.500" stroke="#8fbccb" stroke-width="1.500" fill="none"/><path d="M190 120L236 118" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="262" cy="128" rx="12" ry="5" fill="#5f8a98" opacity=".35"/>
      ${finger(260, 124, 14, 0.94)}
      ${arrow(236, 104, 90, 26, '#c9634e', 7)}
      ${T(204, 64, 'ペタッ！', 20, '#a03c2a', 'middle', 700)}
      ${tag(80, 24, 'のせた だけ', null, null, 13)}${tag(218, 24, 'ゆびで こする', null, null, 13)}
      ${T(80, 228, 'うきあがって いる', 13.5)}${T(240, 228, 'すぐ くっつく', 13.5)}`);

  // テープの わっか（正面）
  const roll = (x, y, r, c = '#e6d7a8', d = '#cdb877', k = '#c9634e', kd = '#a04635', hole = '#6f5a48') => `<circle cx="${x + r * 0.07}" cy="${y + r * 0.07}" r="${r}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.8}" fill="none" stroke="${d}" stroke-width="1.200"/><circle cx="${x}" cy="${y}" r="${r * 0.58}" fill="${kd}"/><circle cx="${x - r * 0.02}" cy="${y - r * 0.02}" r="${r * 0.54}" fill="${k}"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="${hole}"/><path d="M${x - r * 0.84} ${y - r * 0.2}A${r * 0.86} ${r * 0.86} 0 0 1 ${x - r * 0.3} ${y - r * 0.8}" stroke="#fffdf0" stroke-width="${(r * 0.1).toFixed(1)}" fill="none" stroke-linecap="round"/>`;

  // ---------- テープの れきし ----------
  {
    const R = [
      ['1906ねん', 'みずで ぬらして はる かみの テープ', '（アメリカの とっきょ）', '#ecd3ae', `<path d="M-26 -8L8 -16L28 -6V16L-6 24L-26 12Z" fill="#b98a5f"/><path d="M-26 -8L8 -16L28 -6L-6 2Z" fill="#d9ab7c"/><path d="M-6 2L28 -6V16L-6 24Z" fill="#a27349"/><path d="M-14 -11L16 -1V19L10 20.500V.5L-20 -9.500Z" fill="#f3e2bd"/>${drop(-16, -20, 3.5)}${drop(-4, -23, 3)}${drop(22, -18, 3.5)}`],
      ['1908ねん', 'セロハンが うまれる', '（ブランデンベルガー）', '#d5dfd2', `<path d="M-28 20H28V4Q0 -4 -28 4Z" fill="#fbf4e4"/><path d="M-18 9Q-8 2 6 6T22 14Q8 20 -6 17T-18 9Z" fill="#b0506a"/><path d="M-26 -14L-6 -20L-2 -8L-20 0Z" fill="#8a3550"/><path d="M-4 -22L26 -18L22 12L-8 6Z" fill="#cfe9f2" opacity=".78"/><path d="M1 -16L-1 0M8 -15L6 -6" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`],
      ['1925ねん', 'はがせる マスキングテープ', '（3Mの ドリュー）', '#ecd3ae', `<path d="M-30 12V2Q-28 -3 -18 -4L-10 -16H12L20 -4Q29 -3 30 3V12Z" fill="#4f7fa8"/><path d="M-30 12V5H30V12Z" fill="#e8d9b0"/><path d="M-13 -5L-7 -13H0V-5ZM3 -5V-13H10L15 -5Z" fill="#d5e8ee"/><path d="M-30 1H22Q30 -6 27 -16" stroke="#c9a468" stroke-width="5" fill="none"/><circle cx="-17" cy="13" r="7" fill="#3a3833"/><circle cx="17" cy="13" r="7" fill="#3a3833"/><circle cx="-17" cy="13" r="3" fill="#d3dade"/><circle cx="17" cy="13" r="3" fill="#d3dade"/>`],
      ['1930ねん', 'すきとおった テープが できる', '（ドリュー）', '#cfdfe6', `<path d="M2 -20H30V-4H8Z" fill="#e2f1f4" opacity=".95"/><path d="M30 -20l-2 4l2 4l-2 4l2 4" stroke="#8fb8c6" stroke-width="1.500" fill="none"/>${roll(-4, 1, 21, '#e4eee6', '#a9c4c4', '#e5b844', '#c4972c', '#cfdfe6')}`],
      ['1935ねん', 'にほんで すきとおった テープを うる', '', '#ecd3ae', `<rect x="-28" y="-8" width="56" height="30" fill="#b98a5f"/><rect x="-28" y="8" width="56" height="4" fill="#8a6449"/><path d="M-32 -8L-27 -23H27L32 -8Z" fill="#fbf4e4"/><path d="M-22 -8L-19 -23H-10L-12 -8ZM-3 -8V-23H6L7 -8ZM17 -8L15 -23H24L28 -8Z" fill="#c9634e"/>${[-17, 0, 17].map(x => roll(x, 0, 7.5, '#e4eee6', '#a9c4c4')).join('')}<rect x="-24" y="14" width="48" height="6" fill="#a27349"/>`],
      ['1939ねん', 'かたつむりの テープだい', '', '#d5dfd2', `<path d="M-26 16Q-30 -20 -2 -21Q18 -21 19 -2Q20 6 31 9V16Z" fill="#a84c39"/><path d="M-26 13Q-30 -20 -3 -21Q16 -21 17 -3Q18 7 31 10V13Z" fill="#c9634e"/><circle cx="-5" cy="-2" r="12" fill="#e4eee6"/><circle cx="-5" cy="-2" r="6" fill="#a84c39"/><path d="M-19 -8Q-16 -16 -7 -17" stroke="#e59d8b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M27 9L30 4L31 10Z" fill="#8f9ba2"/>`],
      ['1948ねん', 'にほんで「セロテープ」を うる', '（ばんそうこうの かいしゃ）', '#ecd3ae', `<rect x="-29" y="-6" width="30" height="28" rx="2" fill="#5f9f7f"/><rect x="-29" y="-6" width="30" height="8" rx="2" fill="#83ba9c"/><rect x="-29" y="8" width="30" height="8" fill="#fbf4e4"/><g transform="rotate(-28 -10 -14)"><rect x="-26" y="-20" width="32" height="10" rx="5" fill="#e8b98e"/><rect x="-15" y="-20" width="10" height="10" fill="#f8e6d2"/></g>${roll(13, 5, 17, '#efe2b4', '#cdb877', '#6a98bd', '#4f7fa8', '#ecd3ae')}`],
    ];
    add('tape-origins', '320 420', 'セロハンテープのれきし。1906ねんみずでぬらすかみのテープ、1908ねんセロハン、1925ねんマスキングテープ、1930ねんすきとおったテープ、1935ねんにほんではじめてうる、1939ねんかたつむりのテープだい、1948ねんセロテープ', `
      ${R.map((a, i) => `<rect y="${i * 60}" width="320" height="60.500" fill="${a[3]}"/><rect y="${i * 60 + 53}" width="96" height="7.500" fill="#2a2924" opacity=".09"/>`).join('')}
      <path d="M90 0H106V412l-4 -3l-4 4l-4 -4l-4 3Z" fill="#fffdf0" opacity=".72"/><path d="M103 0V410" stroke="#b9a877" stroke-width="2" opacity=".6"/>
      ${R.map((a, i) => { const y = i * 60; return `<g transform="translate(44 ${y + 32})">${a[4]}</g><circle cx="98" cy="${y + 30}" r="6.500" fill="${WHITE}"/><circle cx="98" cy="${y + 30}" r="4.500" fill="#c9634e"/>${T(116, y + (a[2] ? 19 : 27), a[0], 14, '#8c4030', 'start', 700)}${T(116, y + (a[2] ? 36 : 45), a[1], 11.5, '', 'start')}${a[2] ? T(112, y + 52, a[2], 11.5, '', 'start') : ''}`; }).join('')}`);
  }

  // ---------- セロテープと セロハンテープ ----------
  add('tape-words', '320 250', 'みんなが「セロテープ」とよぶものは、いっぱんのなまえは「セロハンテープ」。セロテープはかいしゃのしょうひんのなまえ', `
      ${bg(250, '#c9dcd2')}<rect x="14" y="0" width="292" height="164" fill="#b98a5f"/><rect x="22" y="0" width="276" height="156" fill="#e8d2ac"/><path d="M22 0H298V14H22Z" fill="#c9a97c"/>
      <rect y="156" width="320" height="94" fill="#c08f63"/><rect y="154" width="320" height="8" fill="#dbb084"/>
      ${shadow(160, 158, 56, 6)}
      <path d="M170 154H262l-3 -3.500l3 -3.500H186Z" fill="#efe2b4"/>${roll(160, 104, 52, '#efe2b4', '#cdb877', '#6a98bd', '#4f7fa8', '#e8d2ac')}
      <path d="M121 78Q96 68 82 176M199 78Q226 66 238 176" stroke="#8c4030" stroke-width="2" fill="none"/>
      <path d="M22 172H142L150 180V222H14V180Z" fill="#7a5232" opacity=".3" transform="translate(3 4)"/><path d="M178 172H298L306 180V222H170V180Z" fill="#7a5232" opacity=".3" transform="translate(3 4)"/>
      <path d="M22 172H142L150 180V222H14V180Z" fill="#f4d98a"/><path d="M178 172H298L306 180V222H170V180Z" fill="#fdf6e6"/><circle cx="82" cy="178" r="3" fill="#8c4030"/><circle cx="238" cy="178" r="3" fill="#8c4030"/>
      ${T(82, 199, 'セロテープ', 17, '', 'middle', 700)}${T(82, 215, 'かいしゃの しょうひん', 12)}${T(238, 199, 'セロハンテープ', 17, '', 'middle', 700)}${T(238, 215, 'いっぱんの なまえ', 12)}
      ${T(160, 241, 'おなじ ものに ふたつの なまえ', 13.5, '#fffaf0', 'middle', 700)}`);

  // ---------- ふるい テープ ----------
  add('tape-yellowing', '320 240', 'ふるいセロハンテープは、きいろやちゃいろになり、ぽろっとはがれて、ちゃいろいしみがのこる', `
      ${bg(240, '#7d5f4c')}<path d="M0 40H320M0 210H320" stroke="#6d5141" stroke-width="3"/>
      <path d="M16 24L308 20L312 224L12 226Z" fill="#3a2c22" opacity=".35"/><path d="M12 18H308V214H12Z" fill="#f1e3c3"/><path d="M12 18H308V26H20V214H12Z" fill="#e3cd9f"/>
      <path d="M34 44H180M34 60H180M34 172H170" stroke="#d3bf95" stroke-width="2"/>
      <g fill="none" stroke="#b9a075" stroke-width="1.600"><path d="M63 72l-3 12l4 12l-3 14"/></g>
      <path d="M30 86L96 83L97 105L31 108Z" fill="#cfe6e6" opacity=".9"/><path d="M36 91L74 89" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><path d="M30 86l2 5l-1.500 5l2 5l-1.500 7M96 83l1.500 5l-1.500 5l2 5l-1 7" stroke="#8fbcc4" stroke-width="1.400" fill="none"/>
      <path d="M126 108L192 104L193 110L128 113Z" fill="#8a6a3a" opacity=".35"/><path d="M125 86L180 83Q190 82 197 76L198 97Q191 105 181 105L126 108Z" fill="#e3b645" opacity=".88"/><path d="M180 83Q190 82 197 76L198 97Q191 105 181 105Z" fill="#c4932c"/><path d="M131 91L168 89" stroke="#f7e09a" stroke-width="3" stroke-linecap="round"/><path d="M125 86l2 5l-1.500 5l2 5l-1.500 7" stroke="#b58a2a" stroke-width="1.400" fill="none"/>
      <path d="M224 86L290 83L291 105L225 108Z" fill="#b07a42" opacity=".62"/><path d="M224 86L290 83L291 105L225 108Z" fill="none" stroke="#8a5a2c" stroke-width="2" opacity=".5"/><path d="M236 95q8 -5 14 0t10 4q-10 5 -18 2zM268 90q10 -2 14 4q-6 6 -14 2z" fill="#8a5a2c" opacity=".35"/>
      <g transform="translate(258 150) rotate(16)"><path d="M-30 -5Q0 -16 32 -6L33 10Q2 2 -29 13Z" fill="#6d5141" opacity=".25" transform="translate(3 6)"/><path d="M-32 -8Q0 -20 32 -9L33 9Q2 -1 -31 11Z" fill="#c98f3c"/><path d="M14 -12.500Q24 -12 32 -9L33 9Q24 4 14 3Z" fill="#a4702a"/><path d="M-26 -5Q-10 -11 4 -11" stroke="#ecc27e" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <path d="M232 116V128M246 114V124" stroke="#a5814f" stroke-width="2.600" stroke-linecap="round"/>
      ${arrow(119, 96, 90, 14, '#c9634e', 6)}${arrow(218, 96, 90, 12, '#c9634e', 6)}
      ${T(63, 130, 'あたらしい', 13)}${T(150, 130, 'きいろい', 13)}${T(194, 160, 'ぽろっ', 14, '#a03c2a', 'middle', 700)}${tag(252, 48, 'しみだけ のこる', 262, 91)}
      ${T(84, 196, 'としつきで かわる', 14)}`);

  // ---------- かさが ひらく しくみ ----------
  {
    const B = '#4f7fa8', O = '#e08a42', RED = '#c9634e';
    const line = (x1, y1, x2, y2, c, w) => `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const shaft = (x, y) => `<path d="M${x} ${y - 12}V${y + 124}" stroke="#7f8c94" stroke-width="4.500" stroke-linecap="round"/><path d="M${x - 1} ${y - 10}V${y + 122}" stroke="#c6d0d4" stroke-width="1.300"/><path d="M${x} ${y + 116}V${y + 130}Q${x} ${y + 142} ${x - 10} ${y + 142}T${x - 20} ${y + 131}" stroke="#8a5a3c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    const ring = (x, y, h = 14) => `<rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="3" fill="${RED}"/><rect x="${x - 5}" y="${y + 1}" width="3.500" height="${h - 2}" rx="1.500" fill="#e59d8b"/><rect x="${x - 8}" y="${y}" width="16" height="4" rx="2" fill="#a84c39"/>`;
    const X = 224, Y = 80, W = 56;
    // 長さは とじた とき・ひらいた ときで おなじ（ながい ほね88、つけね40、みじかい ほね38）
    const ribs = [-0.36, 0.36, -1, 1].map(k => { const tx = X + 79 * k, ty = Y + 38.6 + (Math.abs(k) < 1 ? 9 : 0), ax = X + 36 * k, ay = Y + 17.5 + (Math.abs(k) < 1 ? 4 : 0); return line(X, Y + 32, ax, ay, O, 4) + line(X, Y, tx, ty, B, 4.2); }).join('');
    add('umbrella-open', '320 268', 'ひだり：とじた ながい かさの てもとの あかい つつ（したろくろ）を てで うえへ おしあげる。みぎ：つつが うえに あがると、だいだいの みじかい ほねが おきあがって、あおい ながい ほねが ぜんぶ いっしょに ひろがり、ぬのが はる', `
      <rect width="118" height="268" fill="#ecd9c0"/><rect x="118" width="202" height="268" fill="#b9d0d9"/><rect y="226" width="118" height="42" fill="#c09a74"/><rect y="222" width="118" height="5" fill="${WHITE}"/><path d="M118 226H320V268H118Z" fill="#95a3a8"/><ellipse cx="282" cy="236" rx="30" ry="4" fill="#bdd6e0"/><ellipse cx="156" cy="233" rx="22" ry="3" fill="#bdd6e0"/>
      ${[[134, 70], [140, 108], [308, 72], [306, 164], [134, 206], [292, 200], [260, 214]].map(a => drop(...a)).join('')}
      <path d="M${W} ${Y - 4}C${W - 7} ${Y + 20} ${W - 15} ${Y + 60} ${W - 12} ${Y + 90}Q${W} ${Y + 96} ${W + 12} ${Y + 90}C${W + 15} ${Y + 60} ${W + 7} ${Y + 20} ${W} ${Y - 4}Z" fill="#f2cf6b" opacity=".75"/>
      ${shaft(W, Y)}${line(W, Y + 78, W - 3.5, Y + 40, O, 4)}${line(W, Y + 78, W + 3.5, Y + 40, O, 4)}${line(W, Y, W - 8, Y + 87.6, B, 4.2)}${line(W, Y, W + 8, Y + 87.6, B, 4.2)}<rect x="${W - 6}" y="${Y - 5}" width="12" height="8" rx="2" fill="#7d8f98"/>
      ${ring(W, Y + 78)}
      <path d="M118 ${Y + 122}L78 ${Y + 100}L70 ${Y + 116}L118 ${Y + 150}Z" fill="#5f9f7f"/><path d="M84 ${Y + 104}L62 ${Y + 91}Q48 ${Y + 89} 46 ${Y + 97}V${Y + 111}Q50 ${Y + 119} 64 ${Y + 116}L76 ${Y + 120}Z" fill="${SK}"/><path d="M47 ${Y + 97.5}H62M46.500 ${Y + 104}H62M48 ${Y + 111}H61" stroke="${SD}" stroke-width="1.800" stroke-linecap="round"/>
      ${arrow(96, 128, 0, 34, RED, 9)}
      <path d="M${X} ${Y - 5}Q${X - 58} ${Y - 1} ${X - 81} ${Y + 40}Q${X - 56} ${Y + 32} ${X - 29} ${Y + 49}Q${X} ${Y + 38} ${X + 29} ${Y + 49}Q${X + 56} ${Y + 32} ${X + 81} ${Y + 40}Q${X + 58} ${Y - 1} ${X} ${Y - 5}Z" fill="#f7dc8c" opacity=".78"/>
      ${shaft(X, Y)}${ribs}<rect x="${X - 6}" y="${Y - 5}" width="12" height="8" rx="2" fill="#7d8f98"/>${ring(X, Y + 30)}
      ${arrow(136, 128, 245, 14, B, 6)}${arrow(312, 128, 115, 14, B, 6)}
      ${tag(59, 24, 'とじた かさ', null, null, 13)}${tag(219, 24, 'ぜんぶ いっしょに ひらく', null, null, 13)}${T(150, 62, 'パッ', 18, '#a03c2a', 'middle', 700)}
      ${tag(265, 52, 'ながい ほね', 275, 105)}${tag(264, 158, 'みじかい ほね', 242, 103.5)}${tag(164, 158, 'つつ', 218, 118)}
      ${T(59, 251, 'つつを うえへ', 14)}${T(219, 251, 'ぬのが はる', 14)}`);
  }

  // かさの ぬの。(x, y) てっぺん、rx 半分の はば、h たかさ、n まい
  const dome = (x, y, rx, h, n, cs, line = '', sc = 0.12, o = 1) => {
    const px = i => x + rx * Math.sin((i / n - 0.5) * Math.PI), py = i => y + h + rx * 0.09 * Math.cos((i / n - 0.5) * Math.PI);
    const f = v => v.toFixed(1), k = 0.62; let out = '';
    const side = i => `Q${f(x + (px(i) - x) * 0.92)} ${f(y + h * (1 - k) * 0.55)} ${f(px(i))} ${f(py(i))}`;
    const back = i => `Q${f(x + (px(i) - x) * 0.92)} ${f(y + h * (1 - k) * 0.55)} ${x} ${y}`;
    for (let i = 0; i < n; i++) out += `<path d="M${x} ${y}${side(i)}Q${f((px(i) + px(i + 1)) / 2)} ${f((py(i) + py(i + 1)) / 2 - rx * sc)} ${f(px(i + 1))} ${f(py(i + 1))}${back(i + 1)}Z" fill="${cs[i % cs.length]}"${o < 1 ? ` opacity="${o}"` : ''}${line ? ` stroke="${line}" stroke-width="1"` : ''}/>`;
    return out;
  };

  // ---------- ぬのの うえの あめつぶ ----------
  {
    const bead = (x, y, r) => `<ellipse cx="${x + r * 0.35}" cy="${y + r * 0.75}" rx="${r}" ry="${r * 0.5}" fill="#7a3325" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#a9d6ea"/><path d="M${x + r * 0.87} ${y - r * 0.5}A${r} ${r} 0 0 1 ${x - r * 0.87} ${y + r * 0.5}A${r * 1.3} ${r * 1.3} 0 0 0 ${x + r * 0.87} ${y - r * 0.5}Z" fill="#5f9cc0"/><ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${r * 0.28}" ry="${r * 0.18}" fill="#fff"/>`;
    add('umbrella-fabric', '320 256', 'かさの ぬのの うえで、あめつぶが まるい たまに なって、コロコロ ころがって おちる', `
      ${bg(256, '#b3c6d0')}${cloud(56, 32, 1.3, '#8fa3ae')}${cloud(268, 26, 1.2, '#9db0ba')}<rect y="236" width="320" height="20" fill="#84949b"/><ellipse cx="60" cy="246" rx="44" ry="5" fill="#a9c9d8"/><ellipse cx="284" cy="247" rx="32" ry="4" fill="#a9c9d8"/>
      ${[[24, 74], [70, 66], [112, 40], [204, 38], [20, 200], [60, 224], [262, 222], [40, 164]].map(a => drop(...a, 4)).join('')}
      <path d="M160 100V200" stroke="#5f6f78" stroke-width="5"/><path d="M18 160Q90 178 160 174T302 160Q300 178 160 184T18 160Z" fill="#7a3325"/>
      ${dome(160, 56, 144, 104, 6, ['#c9634e', '#d98472', '#c9634e', '#d57a66', '#b9553f', '#a84c39'], '', 0.09)}
      <path d="M160 46V58" stroke="#5f6f78" stroke-width="6" stroke-linecap="round"/>
      ${bead(116, 92, 9)}${bead(82, 128, 7.5)}${bead(148, 128, 8)}${bead(178, 84, 8)}${bead(48, 142, 5.5)}${bead(112, 154, 6)}
      ${bead(202, 100, 11)}${bead(240, 122, 10)}${bead(276, 147, 9)}
      <path d="M216 88Q240 97 256 112M262 116Q278 126 288 140" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M289 131L291 145L279 139.500Z" fill="${WHITE}"/>
      ${drop(306, 188, 6)}${drop(300, 222, 5)}<path d="M305 164V176" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/>
      <path d="M160 176V212" stroke="#5f6f78" stroke-width="4.500"/>${shadow(142, 240, 32, 4)}
      ${person(142, 240, 1.45, { top: '#e5b844', bottom: '#4f6f8c', arm: `<path d="M-6 -21L-9 -13M6 -21L12 -22" stroke="#c4972c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12" r="1.800" fill="${SK}"/><circle cx="12.600" cy="-22.500" r="2.400" fill="${SK}"/>` })}
      ${T(272, 66, 'コロコロ', 17, '#2f4f68', 'middle', 700)}${tag(230, 206, 'まるい たまに なる', 241, 129)}`);
  }

  // ---------- かさの れきし ----------
  {
    const rain = (x, y) => [[12, 12], [40, 6], [146, 16], [10, 60], [150, 72], [22, 98], [140, 112], [100, 8]].map(([a, b]) => drop(x + a, y + b, 2.6)).join('');
    const up = (c, x = 11, y = -21) => `<path d="M-6 -21L-9 -13M6 -21L${x} ${y}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12" r="1.800" fill="${SK}"/><circle cx="${x}" cy="${y}" r="2.300" fill="${SK}"/>`;
    const cap = (x, y, a, b, c) => T(x, y, a, 15, '#7c3425', 'middle', 700) + T(x, y + 18, b, 12.5) + T(x, y + 34, c, 11.5);
    const hook = (x, y1, y2, c) => `<path d="M${x} ${y1}V${y2}" stroke="#6f7f88" stroke-width="2.600"/><path d="M${x} ${y2 - 6}V${y2 + 2}q0 5 -4.500 5t-4.500 -5" stroke="${c}" stroke-width="3.600" fill="none" stroke-linecap="round"/>`;
    add('umbrella-history', '320 404', 'かさの うつりかわり。おうさまに さしかける ひよけ → えどじだいの かみと たけの わがさ → めいじの ようがさ（こうもりがさ）→ ビニールがさ', `
      <rect width="160" height="202" fill="#f4dfae"/><rect x="160" width="160" height="202" fill="#b7c8c3"/><rect y="202" width="160" height="202" fill="#c3c0cd"/><rect x="160" y="202" width="160" height="202" fill="#b5d3df"/>
      ${sun(24, 26, 11)}<path d="M100 136L142 78L184 136Z" fill="#e3c07f"/><path d="M142 78L160 103V136H134Z" fill="#cda463"/><rect y="132" width="160" height="70" fill="#dcb271"/>
      <path d="M8 132V70H24V132Z" fill="#d9a76c"/><path d="M4 62H28V72H4ZM5 128H27V136H5Z" fill="#c08a50"/><path d="M12 72V128" stroke="#eac594" stroke-width="3"/>
      ${shadow(72, 141, 18, 3)}${shadow(108, 141, 18, 3)}
      <path d="M100 118L82 36" stroke="#7d5a3a" stroke-width="3.200"/><path d="M40 48Q46 28 80 24Q116 26 124 46Z" fill="#c9634e"/><path d="M80 24Q116 26 124 46L104 47Q100 32 80 24Z" fill="#a84c39"/><path d="M80 24Q64 30 60 48H82Z" fill="#d98472"/><path d="M39 46L125 44V50L39 53Z" fill="#e5b844"/>${[44, 54, 64, 74, 84, 94, 104, 114, 121].map(x => `<path d="M${x} 50v7" stroke="#e5b844" stroke-width="2.400" stroke-linecap="round"/>`).join('')}<circle cx="80" cy="23" r="4" fill="#e5b844"/>
      ${person(68, 140, 1.4, { top: '#fbf4e4', bottom: '#fbf4e4', skin: '#dba67c', hair: '#3a3230' })}<path d="M56 86L55 76L61 81L68 73L75 81L81 76L80 86Q68 82 56 86Z" fill="#e5b844"/><path d="M58 108Q68 116 78 108L76 104Q68 109 60 104Z" fill="#4f7fa8"/>
      ${person(112, 140, 1.25, { top: '#b9835a', bottom: '#fbf4e4', skin: '#dba67c', hair: '#3a3230', arm: `<path d="M-6 -21L-11 -19M6 -21L-8 -15" stroke="#9a6a45" stroke-width="3.400" stroke-linecap="round"/><circle cx="-11" cy="-20" r="2.300" fill="#dba67c"/><circle cx="-9" cy="-14" r="2.300" fill="#dba67c"/>` })}
      <rect x="236" y="56" width="84" height="80" fill="#8a6a50"/><path d="M226 58L242 34H320V58Z" fill="#5f6b70"/><path d="M226 54H320V60H226Z" fill="#4c575c"/><rect x="264" y="78" width="42" height="58" fill="#efe3c6"/><path d="M278 78V136M292 78V136M264 97H306M264 116H306" stroke="#a98a63" stroke-width="2"/><path d="M262 74H308V90H296V76H294V90H282V76H280V90H262Z" fill="#4f6f8c"/>
      <rect x="160" y="132" width="160" height="70" fill="#bba98a"/>${rain(160, 0)}${shadow(212, 141, 20, 3)}
      <path d="M212 118V36" stroke="#b59a55" stroke-width="3.400"/>
      ${person(200, 140, 1.4, { top: '#5f9f7f', bottom: '#5f9f7f', hair: '#3a3230', arm: up('#46806a', 8.5) })}<path d="M190 121H210L212 137H188Z" fill="#5f9f7f"/><path d="M194 106L201 114L208 106" stroke="#fbf4e4" stroke-width="2.400" fill="none"/><path d="M190 118H210V123H190Z" fill="#e5b844"/><path d="M212 118V100" stroke="#b59a55" stroke-width="3.400"/><circle cx="212" cy="111" r="3.400" fill="${SK}"/>
      <path d="M168 74Q180 48 212 38Q244 48 256 74Q212 84 168 74Z" fill="#c9634e"/><path d="M212 38Q244 48 256 74Q240 79 224 79.500Q224 56 212 38Z" fill="#a84c39"/><path d="M179 60Q212 69 245 60L250 67Q212 76 174 67Z" fill="#f7ead0" opacity=".9"/>${[-40, -32, -24, -16, -8, 0, 8, 16, 24, 32, 40].map(d => `<path d="M212 38Q${212 + d * 0.7} 52 ${212 + d} ${79 - Math.abs(d) * 0.1}" stroke="#7d3a2c" stroke-width=".9" fill="none" opacity=".6"/>`).join('')}<path d="M207 40L212 32L217 40Z" fill="#4a3a30"/>
      <rect y="256" width="60" height="82" fill="#b5654f"/><path d="M0 252H64V260H0Z" fill="#e9dcc4"/><path d="M8 280Q8 270 17 270T26 280V300H8ZM36 280Q36 270 45 270T54 280V300H36Z" fill="#f2dfa2"/><path d="M0 312H60M0 324H60" stroke="#9c503c" stroke-width="2"/>
      <rect y="334" width="160" height="70" fill="#bbb0a8"/>${rain(0, 202)}${shadow(92, 343, 20, 3)}
      ${hook(100, 238, 318, '#8a5a3c')}
      ${person(86, 342, 1.4, { top: '#4f5f78', bottom: '#3f4858', hair: '#3a3230', arm: up('#3f4d63', 9.5) })}
      ${dome(100, 238, 46, 32, 6, ['#3f4f63', '#52647a', '#3f4f63', '#4a5b70', '#34424f', '#2c3844'], '', 0.16)}<path d="M100 230V240" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/>
      <path d="M160 338V262H190V280H214V248H246V272H276V256H320V338Z" fill="#8fb3c4"/><path d="M168 272h14M168 284h14M222 260h16M222 272h16M222 284h16M286 268h24M286 280h24M286 292h24" stroke="#d5e8ee" stroke-width="4"/>
      <rect x="160" y="334" width="160" height="70" fill="#b1bcbe"/>${[168, 196, 224, 252, 280, 308].map(x => `<path d="M${x} 337h16l-3 5h-16z" fill="#e8eeee"/>`).join('')}${rain(160, 202)}${shadow(246, 345, 20, 3)}
      ${hook(254, 240, 320, '#fbfcf9')}
      ${person(240, 344, 1.4, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', arm: up('#c4972c', 9.5) })}
      ${dome(254, 240, 46, 34, 6, ['#f2fafc', '#e3f1f5', '#f2fafc', '#dcecf1', '#cfe3ea', '#c4dbe3'], '#fff', 0.16, 0.62)}<path d="M254 232V242" stroke="#8f9ba2" stroke-width="3" stroke-linecap="round"/><path d="M222 262Q230 250 242 246" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M0 202H320M160 0V404" stroke="#fbead3" stroke-width="3"/>
      ${cap(80, 160, 'むかし', 'ひよけ', 'おうさまに さしかける')}${cap(240, 160, 'えどじだい', 'わがさ', 'かみと たけ')}${cap(80, 362, 'めいじ', 'ようがさ', '（こうもりがさ）')}${T(240, 362, 'いま', 15, '#7c3425', 'middle', 700)}${T(240, 380, 'ビニールがさ', 12.5)}
      ${[[160, 100], [160, 300]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" fill="#fbead3"/>${next(a - 3, b)}`).join('')}<g transform="translate(160 202) rotate(135)"><circle r="12" fill="#fbead3"/>${next(-3, 0)}</g>`);
  }

  // ---------- 傘と 笠 ----------
  add('umbrella-words', '320 272', 'てに もつ「傘」と、あたまに かぶる「笠」は、どちらも「かさ」と よむ。もとは おなじ ことば', `
      <rect width="160" height="272" fill="#b4c8d2"/><rect x="160" width="160" height="272" fill="#c5d3bd"/><path d="M0 196V120H34V136H66V108H98V196Z" fill="#9db4c0"/><path d="M10 134h14M10 148h14M74 122h16M74 136h16" stroke="#d3e2e8" stroke-width="5"/><path d="M160 160Q210 118 262 142T320 132V200H160Z" fill="#8fae8c"/>
      <rect y="192" width="160" height="80" fill="#a7b2b4"/><rect x="160" y="184" width="160" height="88" fill="#a9bca8"/>${[[172, 206], [196, 200], [290, 202], [308, 212], [180, 222], [304, 230], [276, 194]].map(([x, y]) => `<path d="M${x} ${y}Q${x - 5} ${y - 8} ${x - 7} ${y - 12}M${x} ${y}V${y - 15}M${x} ${y}Q${x + 5} ${y - 8} ${x + 7} ${y - 12}" stroke="#5f8f5f" stroke-width="2.600" fill="none" stroke-linecap="round"/>`).join('')}
      ${[[14, 96], [146, 96], [18, 160], [142, 150], [172, 70], [190, 104], [180, 150], [300, 132], [226, 62], [128, 180]].map(a => drop(...a)).join('')}
      <g class="k">${shadow(76, 222, 34, 5)}<path d="M96 78V188" stroke="#6f7f88" stroke-width="4"/><path d="M96 184V192q0 8 -7 8t-7 -8" stroke="#8a5a3c" stroke-width="5.500" fill="none" stroke-linecap="round"/>
      ${person(74, 222, 2, { top: '#e5b844', bottom: '#4f6f8c', arm: `<path d="M-6 -21L-9 -13M6 -21L10.500 -20" stroke="#c4972c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-9.200" cy="-12" r="1.800" fill="${SK}"/><circle cx="11" cy="-20.500" r="2.300" fill="${SK}"/>` })}
      ${dome(92, 76, 60, 44, 6, ['#c9634e', '#d98472', '#c9634e', '#d57a66', '#b9553f', '#a84c39'], '', 0.14)}<path d="M92 67V78" stroke="#6f7f88" stroke-width="4" stroke-linecap="round"/></g>
      ${shadow(240, 222, 34, 5)}${person(240, 222, 2, { top: '#6a98bd', bottom: '#5a6f80', hair: '#3a3230' })}
      <path d="M222 182L214 206Q240 214 266 206L258 182Z" fill="#c8a45c"/><path d="M224 186L219 207M232 186L230 209M240 186V210M248 186L250 209M256 186L261 207" stroke="#a5813f" stroke-width="1.800"/>
      <g transform="translate(0 -10)"><path d="M192 156Q216 138 240 108Q264 138 288 156Q240 166 192 156Z" fill="#dcbd78"/><path d="M240 108Q264 138 288 156Q270 160 252 160.500Q252 130 240 108Z" fill="#b8944c"/><path d="M226 125Q240 129 254 125M213 140Q240 147 267 140M202 150Q240 159 278 150" stroke="#a5813f" stroke-width="1.600" fill="none"/><path d="M222 166Q224 182 238 187.500M258 166Q256 182 242 187.500" stroke="#a84c39" stroke-width="2" fill="none"/></g>
      ${tag(160, 22, 'どちらも「かさ」', null, null, 15)}
      ${T(26, 60, '傘', 34, '#8c4030', 'middle', 700)}${T(284, 100, '笠', 34, '#5f4a1c', 'middle', 700)}
      ${T(80, 243, 'てに もつ', 13.5)}${T(240, 243, 'あたまに かぶる', 13.5)}${T(160, 264, 'もとは おなじ ことば', 13)}`);

  // ファスナー。cx まんなか、yT うえ、yS スライダー、yB した、sp うえの ひらき
  const zip = (cx, yT, yS, yB, sp, o = {}) => {
    const { L = ['#6a98bd', '#4f7fa8'], R = ['#e09d62', '#bf7a3f'], tape = '#f0e2b0', td = '#d6c386', k = 1, pull = '#c9634e', pd = '#a04635' } = o;
    const f = v => Number(v.toFixed(1)), P = 9 * k, g = 8 * k; let z = '';
    const ln = Math.hypot(sp, yS - yT), ux = sp / ln, uy = (yS - yT) / ln, deg = Math.atan2(ux, uy) * 180 / Math.PI;
    const W = 13 * k;
    z += `<path d="M${f(cx - g)} ${yB}V${yS}L${f(cx - g - sp)} ${yT}H${f(cx - g - sp - W)}L${f(cx - g - W)} ${yS}V${yB}ZM${f(cx + g)} ${yB}V${yS}L${f(cx + g + sp)} ${yT}H${f(cx + g + sp + W)}L${f(cx + g + W)} ${yS}V${yB}Z" fill="${tape}"/><path d="M${f(cx - g - W / 2)} ${yB}V${yS}L${f(cx - g - sp - W / 2)} ${yT}M${f(cx + g + W / 2)} ${yB}V${yS}L${f(cx + g + sp + W / 2)} ${yT}" stroke="${td}" stroke-width="${1.6 * k}" fill="none" stroke-dasharray="4 3"/>`;
    const lite = [[], []], tooth = o.lite ? (x, y, rot, q) => { lite[q > 0 ? 0 : 1].push(`M${f(x - 3 * q * k)} ${f(y)}h${f(14 * q * k)}`); return ''; } : (x, y, rot, s, c) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s * k} ${k})"><path d="M-4 -2.100H11Q13 0 11 2.100H-4Z" fill="${c[0]}"/><path d="M-4 .7H12L11 2.100H-4Z" fill="${c[1]}"/></g>`;
    for (let y = yS + 14 * k; y < yB; y += P) z += tooth(cx - g, y, 0, 1, L) + (y + P / 2 < yB ? tooth(cx + g, y + P / 2, 0, -1, R) : '');
    for (let d = 14 * k; d < ln; d += P) z += tooth(cx - g - ux * d, yS - uy * d, -deg, 1, L) + (d + P / 2 < ln ? tooth(cx + g + ux * (d + P / 2), yS - uy * (d + P / 2), deg, -1, R) : '');
    if (o.lite) z += `<path d="${lite[0].join('')}" stroke="${L[0]}" stroke-width="${4 * k}"/><path d="${lite[1].join('')}" stroke="${L[1]}" stroke-width="${4 * k}"/>`;
    return z + `<g transform="translate(${cx} ${yS}) scale(${k})"><path d="M-24 -16Q-12 -20 0 -10Q12 -20 24 -16L17 18Q0 22 -17 18Z" fill="#5a4a30" opacity=".25" transform="translate(3 4)"/><path d="M-24 -16Q-12 -20 0 -10Q12 -20 24 -16L17 18Q0 22 -17 18Z" fill="#b9c4c9"/><path d="M24 -16L17 18Q12 19.500 7 20L10 -17Q18 -19 24 -16Z" fill="#8c9aa1"/><path d="M-19 -13L-14 13" stroke="#edf3f5" stroke-width="3" stroke-linecap="round"/><rect x="-5" y="-6" width="10" height="13" rx="3" fill="#5f6d75"/><path d="M-6 2H6L10 40Q10 47 0 47T-10 40Z" fill="${pull}"/><path d="M1 2H6L10 40Q10 47 0 47Q5 44 4 38Z" fill="${pd}"/><rect x="-4" y="29" width="8" height="10" rx="4" fill="#5f3226" opacity=".55"/></g>`;
  };

  // ---------- スライダー ----------
  add('zipper-slider', '320 270', 'まえから みた ファスナー。あかい ひきての ついた スライダーを うえへ ひくと、したでは あおと だいだいの はが たがいちがいに かみあい、うえでは みぎと ひだりに わかれて いる', `
      ${bg(270, '#e8d3b6')}<path d="M86 22Q130 60 174 22L190 60V270H70V60Z" fill="#fbf4e4"/><path d="M108 0H152V30Q130 44 108 30Z" fill="${SD}"/><path d="M92 0H168Q162 18 130 20T92 0Z" fill="${SK}"/><path d="M76 74H184M74 98H186M80 122H180" stroke="#a9c9d8" stroke-width="7"/>
      <path d="M57 12L109 146V270H0V54Q24 32 57 12Z" fill="#5f9f7f"/><path d="M203 12L151 146V270H260V54Q236 32 203 12Z" fill="#5f9f7f"/><path d="M260 54V270H226Q240 160 228 26Q246 40 260 54Z" fill="#46806a"/><path d="M57 12Q40 18 24 38L84 150L103 146Z" fill="#7bb596"/><path d="M203 12Q220 18 236 38L176 150L157 146Z" fill="#528f72"/>
      <path d="M14 214H74M186 214H246" stroke="#46806a" stroke-width="3.400" stroke-linecap="round"/><path d="M22 226V270M238 226V270" stroke="#46806a" stroke-width="2" stroke-dasharray="4 3"/>
      ${zip(130, 10, 150, 270, 50, { k: 1.15 })}
      ${arrow(204, 116, 0, 50, '#c9634e', 9)}
      ${tag(262, 30, 'わかれて いる', 180, 43)}${tag(258, 112, 'ひっぱると', null, null, 13)}${tag(270, 240, 'かみあう', 143, 240)}`);

  // ---------- はの つくりかた ----------
  {
    const Y = (x, y, t = 5) => `<g transform="translate(${x} ${y})"><path d="M-20 -32L${-20 - t} ${-32 - t * 0.35}L${-8 - t} ${4 - t * 0.35}V${32 - t * 0.35}L-8 32V4Z" fill="#a8842f"/><path d="M-20 -32l${-t} ${-t * 0.35}h14l${t} ${t * 0.35}zM6 -32l${-t} ${-t * 0.35}h14l${t} ${t * 0.35}z" fill="#f4dc92"/><path d="M-20 -32H-6L0 -12L6 -32H20L8 4V32H-8V4Z" fill="#dcb552"/><path d="M-16 -28L-6 2" stroke="#f4dc92" stroke-width="2.400" stroke-linecap="round"/></g>`;
    add('zipper-making', '320 268', 'ワイの じの かたちの ながい はりがねを うすく わぎりに すると、ファスナーの はが できる', `
      ${bg(268, '#c9d6d4')}<path d="M0 34H320M0 88H320" stroke="#b7c7c5" stroke-width="3"/><rect x="236" y="20" width="60" height="44" rx="3" fill="#e9f3f4"/><path d="M266 20V64M236 42H296" stroke="#aebfbd" stroke-width="3"/>
      <rect y="196" width="320" height="72" fill="#8fa0a2"/><rect y="188" width="320" height="10" fill="#a9b8b9"/>
      <rect x="12" y="128" width="190" height="60" fill="#6f8187"/><rect x="12" y="128" width="190" height="8" fill="#8a9ca2"/><circle cx="40" cy="162" r="8" fill="#e5b844"/><circle cx="64" cy="162" r="8" fill="#c9634e"/><path d="M96 154h60M96 166h60" stroke="#8a9ca2" stroke-width="5" stroke-linecap="round"/>
      <path d="M170 88L184 88L34 35.500L20 35.500Z" fill="#f4dc92"/><path d="M190 108L196 88L46 35.500L40 55.500Z" fill="#a8842f"/><path d="M196 88L210 88L60 35.500L46 35.500Z" fill="#f4dc92"/><path d="M182 152L182 124L32 71.500L32 99.500Z" fill="#94712a"/><path d="M182 124L170 88L20 35.500L32 71.500Z" fill="#bd9540"/>
      <path d="M20 35.500L170 88" stroke="#fdf0c0" stroke-width="2"/><path d="M170 88H184L190 108L196 88H210L198 124V152H182V124Z" fill="#dcb552"/><path d="M175 92L186 124V148" stroke="#f4dc92" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <path d="M194 0H226V28H194Z" fill="#7a4438"/><path d="M194 0H203V28H194Z" fill="#c9634e"/><path d="M203 0H226V28H203Z" fill="#a84c39"/><path d="M206 28H222V70L212 86L206 80Z" fill="#d5dee1"/><path d="M216 28H222V70L212 86Z" fill="#9dabb1"/>
      ${arrow(238, 80, 180, 26, '#c9634e', 7)}
      <path d="M214 150H320V166H214Z" fill="#5f6d73"/><path d="M214 146H320V152H214Z" fill="#7d8d93"/><circle cx="226" cy="168" r="8" fill="#4c595f"/><circle cx="260" cy="168" r="8" fill="#4c595f"/><circle cx="294" cy="168" r="8" fill="#4c595f"/><path d="M232 176V190M290 176V190" stroke="#4c595f" stroke-width="6"/>
      ${Y(243, 114)}${Y(286, 114)}
      ${tag(86, 116, 'ワイの じの はりがね', 96, 70)}${tag(271, 24, 'うすく きる', 219, 62, 13)}
      <g transform="translate(40 234) scale(.56)">${Y(0, 0, 4)}</g><path d="M64 232H76" stroke="#fbead3" stroke-width="4" stroke-linecap="round"/>${next(78, 232, '#fbead3')}
      <rect x="94" y="226" width="86" height="14" rx="2" fill="#f0e2b0"/><rect x="94" y="222" width="86" height="6" rx="3" fill="#fbf4e4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${99 + i * 12} 234V222l2 -8h3l2 8v12z" fill="#dcb552"/><path d="M${104 + i * 12} 214l2 8v12h-2.500z" fill="#a8842f"/>`).join('')}
      ${tag(250, 233, 'ファスナーの は', 179, 226)}`);
  }

  // ---------- くつの ファスナー ----------
  {
    const boot = (x, f) => `<g transform="translate(${x} 58)"><ellipse cx="50" cy="150" rx="62" ry="7" fill="#2a2924" opacity=".18"/><path d="M4 0H62Q66 0 66 6V82Q67 98 84 104L100 110Q112 116 111 138H2Q-2 138 -1 132Q8 100 0 8Q-1 0 4 0Z" fill="#8a5a3c"/><path d="M4 0H18Q12 60 22 138H2Q-2 138 -1 132Q8 100 0 8Q-1 0 4 0Z" fill="#a8734f"/><path d="M66 82Q67 98 84 104L100 110Q112 116 111 138H62Q92 128 70 104Q62 96 66 82Z" fill="#6f452c"/><path d="M0 0H66V9H0Z" fill="#c9996f"/><path d="M-3 138H112V148H40V146H30V150H-3Z" fill="#4a3426"/>${f}</g>`;
    const eye = (y, on) => on ? `<path d="M26 ${y}L46 ${y - 3}" stroke="#f0e2b0" stroke-width="3.600" stroke-linecap="round"/><circle cx="25" cy="${y}" r="3.600" fill="#e5c25a"/><circle cx="47" cy="${y - 3}" r="3.600" fill="#c4972c"/>` : `<path d="M22 ${y}q8 1 7 6" stroke="#f0e2b0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="21" cy="${y}" r="3.600" fill="#e5c25a"/><circle cx="52" cy="${y - 3}" r="3.600" fill="#c4972c"/>`;
    add('zipper-history', '320 256', 'ひもや かぎを 1つずつ とめる くつから、ファスナーで いちどに しめる くつへ', `
      <rect width="160" height="256" fill="#e3c9a4"/><rect x="160" width="160" height="256" fill="#b9d0c6"/><rect y="186" width="160" height="70" fill="#b98f66"/><rect x="160" y="186" width="160" height="70" fill="#8fae9e"/><path d="M0 184H320" stroke="${WHITE}" stroke-width="4"/>
      <path d="M14 40H66M84 40H146" stroke="#d3b588" stroke-width="5"/><path d="M200 34H250M270 34H312" stroke="#a5c0b4" stroke-width="5"/>
      ${boot(16, `<path d="M22 9H52L44 46L42 128H32L30 46Z" fill="#4f3322"/>${[128, 114, 100, 86, 72, 58].map(y => eye(y, 1)).join('')}${[43, 29, 16].map(y => eye(y, 0)).join('')}`)}
      ${finger(75, 107, 62, 1.08, '#c9634e')}<rect x="160" y="40" width="24" height="90" fill="#b9d0c6"/>
      ${boot(186, `<path d="M24 9H52L38 50Z" fill="#4f3322"/><path d="M31 48H45V128H31Z" fill="#e8d9ae"/>${Array.from({ length: 14 }, (_, i) => `<path d="M32 ${54 + i * 5.4}h${i % 2 ? 9 : 12}" stroke="${i % 2 ? '#a8842f' : '#d1a53c'}" stroke-width="3"/>`).join('')}<path d="M24 9L36 48M52 9L40 48" stroke="#dcb552" stroke-width="4" stroke-dasharray="3 2.400"/><path d="M29 42H47L44 60H32Z" fill="#b9c4c9"/><path d="M41 42H47L44 60H39Z" fill="#8c9aa1"/><path d="M36 50L58 44L60 50L38 57Z" fill="#c9634e"/>`)}
      <g transform="translate(244 104)"><path d="M80 26L30 6L24 24L80 53Z" fill="#6a98bd"/><path d="M32 4L10 -8Q0 -12 -2 -6L-4 2Q-4 8 4 9L8 18Q14 22 26 22Z" fill="${SK}"/><path d="M4 0L14 4M5 8L15 11" stroke="${SD}" stroke-width="2" stroke-linecap="round"/></g>
      ${arrow(205, 82, 0, 76, '#c9634e', 8)}
      <circle cx="160" cy="120" r="15" fill="${WHITE}"/>${next(157, 120)}
      ${tag(76, 26, 'ひもや かぎ', null, null, 13)}${tag(240, 26, 'ファスナー', null, null, 13)}
      ${T(76, 238, '1つずつ', 16, '', 'middle', 700)}${T(242, 238, 'いちどに', 16, '', 'middle', 700)}`);
  }

  // ---------- 3つの なまえ ----------
  {
    const say = (x, s, tx) => { const w = 88; return `<g class="lb"><rect x="${x - w / 2}" y="16" width="${w}" height="28" rx="14" fill="${WHITE}"/><path d="M${tx - 6} 42H${tx + 6}L${tx} 53Z" fill="${WHITE}"/>${T(x, 35, s, 14.5, '', 'middle', 700)}</g>`; };
    add('zipper-words', '320 264', 'おなじ ものに 3つの なまえ。ファスナー、チャック、ジッパー', `
      ${bg(264, '#a9c6c0')}<path d="M20 0V130M100 0V130M220 0V130M300 0V130" stroke="#9bbab3" stroke-width="10"/><rect y="124" width="320" height="140" fill="#c99a6b"/>
      ${person(56, 146, 2.1, { top: '#6a98bd', legs: false, mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}${person(160, 146, 2.1, { top: '#5f9f7f', legs: false, long: true, hair: '#6b4a35', mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}${person(264, 146, 2.1, { top: '#e5b844', legs: false, hair: '#3a3230', mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}
      <rect y="122" width="320" height="142" fill="#c99a6b"/><rect y="120" width="320" height="6" fill="#e0b98c"/><path d="M0 172H320M0 226H320" stroke="#bb8b5c" stroke-width="2"/>
      <path d="M50 142H278Q290 142 290 154V212Q290 226 276 226H52Q38 226 38 212V154Q38 142 50 142Z" fill="#5f4027" opacity=".3" transform="translate(4 5)"/>
      <path d="M50 138H270Q282 138 282 150V208Q282 222 268 222H52Q38 222 38 208V150Q38 138 50 138Z" fill="#c9634e"/><path d="M38 196V208Q38 222 52 222H268Q282 222 282 208V150Q282 141 274 138.500Q276 200 262 206H52Q42 206 38 196Z" fill="#a84c39"/>
      <path d="M196 148Q236 148 268 152Q271 160 268 168Q236 172 196 172Z" fill="#5a2a20"/>
      <g transform="translate(160 160) rotate(90)">${zip(0, -106, -30, 108, 3.5, { k: 0.72, lite: 1, L: ['#edc860', '#c4972c'], R: ['#f0cd72', '#c4972c'], tape: '#f7ead0', td: '#d6c386', pull: '#6a98bd', pd: '#4f7fa8' })}</g>
      ${say(56, 'ファスナー', 56)}${say(160, 'チャック', 160)}${say(264, 'ジッパー', 264)}
      ${T(160, 247, 'おなじ ものに 3つの なまえ', 14.5)}`);
  }
})();
