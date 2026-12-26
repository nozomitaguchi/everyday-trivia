// 場面の図：ひやけ（れきし・ことば・SPF）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const UV = '#8468b5', TAN = '#c08a5c', SKIN = '#f3cfae', RED = '#c9634e';
  const W = '#fff';
  // 紫外線の波。(x, y) から rot のむきへ（0 で下）、長さ 12n
  const uv = (x, y, rot, n, c = UV, w = 2.4) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 0${'q4 3 0 6t0 6'.repeat(n)}M-4 ${12 * n - 1}L0 ${12 * n + 5}L4 ${12 * n - 1}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rays = (x, y, r, l = 6, n = 8, c = '#e5b844') => `<path d="${[...Array(n)].map((_, i) => { const a = i * 2 * Math.PI / n; return `M${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * (r + l)).toFixed(1)} ${(y + Math.sin(a) * (r + l)).toFixed(1)}`; }).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  const shine = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8bd45"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.2}" r="${r * 0.65}" fill="#f5d77d"/>${rays(x, y, r + 5, r * 0.4)}`;
  // こま。中身は左上が (0, 0)
  const panel = (id, x, y, w, h, s) => `<clipPath id="f-${id}-x"><rect width="${w}" height="${h}" rx="7"/></clipPath><g transform="translate(${x} ${y})" clip-path="url(#f-${id}-x)">${s}</g>`;
  // ひやけどめのチューブ。(x, y) はキャップの下のまん中。高さ 90
  const tube = (x, y, s, l1 = '', l2 = '', c = ['#e9bd52', '#cf9b32', '#fbe3a0'], f = 12) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-27 -86H27L18 -15H-18Z" fill="${c[0]}"/><path d="M17 -86H27L18 -15H11Z" fill="${c[1]}"/><path d="M-28 -91H28V-83H-28Z" fill="${c[2]}"/><path d="M-22 -78L-19 -56" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/><rect x="-15" y="-16" width="30" height="16" rx="3" fill="${WHITE}"/><path d="M8 -16H12Q15 -16 15 -13V-3Q15 0 12 0H8Z" fill="#d5dadb"/>${l1 ? `<path d="M-24.500 -70H24.500L20 -30H-20Z" fill="${WHITE}"/>` : ''}</g>${l1 ? `<g class="lb">${T(x, y - (l2 ? 51 : 45) * s, l1, f, '#b8503c', 'middle', 700)}${l2 ? T(x, y - 36 * s, l2, f, '#80532f', 'middle', 700) : ''}</g>` : ''}`;
  // うで。左がひじ、長さ 128、あつみ 36
  const arm = (x, y, s = 1, more = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q46 -5 84 5Q98 1 114 4Q130 7 128 14Q130 24 108 28Q96 30 84 27Q46 37 0 36Z" fill="${SKIN}"/><path d="M0 24Q46 27 84 20Q104 24 127 18Q126 26 108 28Q96 30 84 27Q46 37 0 36Z" fill="#e2b48e"/><path d="M106 12H127M105 18.500H126" stroke="#d6a57f" stroke-width="1.600" stroke-linecap="round"/><path d="M86 8Q98 -7 110 -4Q114 -1 104 6Z" fill="${SKIN}"/>${more}</g>`;
  const no = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${RED}"/><path d="M${x - 3.2} ${y - 3.2}l6.400 6.400M${x + 3.2} ${y - 3.2}l-6.400 6.400" stroke="${W}" stroke-width="2.200" stroke-linecap="round"/>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#2e8a63"/><circle cx="${x}" cy="${y}" r="3.600" fill="none" stroke="${W}" stroke-width="2.200"/>`;
  const sea = (y, h) => `<rect y="${y}" width="320" height="${h}" fill="#7fb5cf"/><path d="M20 ${y + 10}h22M130 ${y + 14}h30M250 ${y + 9}h26" stroke="#cfe6ee" stroke-width="2.400" stroke-linecap="round"/>`;
  const wood = (y, h, a = '#c99a6b', b = '#b5854f') => `<rect y="${y}" width="320" height="${h}" fill="${a}"/><rect y="${y}" width="320" height="5" fill="#dfb78a"/><path d="M0 ${y + h * 0.45}H320M0 ${y + h * 0.75}H320" stroke="${b}" stroke-width="1.200" opacity=".6"/>`;

  // ========== れきし ==========
  add('hyh-green', '320 244', '1944ねん、だい2じ せかいたいせんで ひこうきに のって いた やくざいしの グリーンは、どうぶつようの あかい ワセリンを ひざしよけに ぬった。せんそうの あと、ココアバターと ココナッツオイルを まぜて つかいやすく した', `
    ${bg(244, '#a9d3e4')}${shine(292, 28, 13)}${cloud(40, 104, 1)}${cloud(286, 108, 0.9)}
    <g transform="translate(150 66)"><path d="M84 -6L112 -36H124L118 2Z" fill="#6f7f6d"/><path d="M-92 -2Q-90 -18 -60 -20Q20 -26 118 -6Q122 2 116 5Q20 30 -60 22Q-90 18 -92 -2Z" fill="#8fa08a"/><path d="M-90 6Q10 12 118 1Q120 4 116 5Q20 30 -60 22Q-86 18 -90 6Z" fill="#6f7f6d"/><path d="M-96 -8Q-92 -12 -88 -12V12Q-94 10 -96 6Z" fill="#c9634e"/><ellipse cx="-98" cy="0" rx="3.500" ry="38" fill="#e6eef0" opacity=".75"/>
    <path d="M-34 -21Q-26 -48 0 -48Q24 -46 36 -21Z" fill="#dcedf2"/></g>
    <g transform="translate(150 65)">${person(0, 0, 1, { top: '#8a6a48', legs: false, hair: '#7a5a3f', arm: ' ' }).replace('</g>', '<path d="M-6 -28.500h1.600M4.400 -28.500h1.600" stroke="#c23f35" stroke-width="2.600" stroke-linecap="round"/><path d="M-6.500 -34.500H6.500" stroke="#4a4643" stroke-width="2.400"/><circle cx="-3.200" cy="-35" r="2.600" fill="#cfe6ee"/><circle cx="3.200" cy="-35" r="2.600" fill="#cfe6ee"/></g>')}</g>
    <path d="M118 44Q150 40 186 45L188 56Q150 62 114 56Z" fill="#8fa08a"/><path d="M118 76L162 74L206 100Q206 106 190 104Z" fill="#7d8f7a"/><path d="M118 76L162 74L172 80Q140 82 118 76Z" fill="#a9b8a3"/>
    ${wood(130, 114)}
    ${shadow(58, 200, 30)}<path d="M34 160H82V194Q82 200 76 200H40Q34 200 34 194Z" fill="#c9443a"/><path d="M70 160H82V194Q82 200 76 200H70Z" fill="#a4332c"/><path d="M38 164V192" stroke="#e2776a" stroke-width="3" stroke-linecap="round"/><ellipse cx="58" cy="160" rx="24" ry="6" fill="#f0dccb"/><ellipse cx="58" cy="160" rx="20" ry="4.500" fill="#d9594c"/>
    ${arrow(124, 180, 90, 20, '#fbe3a0', 8)}
    ${shadow(174, 200, 28)}<path d="M150 176L190 170L200 182V198L160 204L150 194Z" fill="#f0d9a0"/><path d="M150 176L190 170L200 182L160 188Z" fill="#fbeec6"/><path d="M160 188V204L150 194V176Z" fill="#d9bc7c"/>
    <g class="lb">${T(216, 192, '＋', 18, INK, 'middle', 700)}</g>
    ${shadow(264, 201, 34)}<circle cx="246" cy="180" r="19" fill="#80573a"/><path d="M230 171q4 -8 12 -9M232 187q6 8 14 9" stroke="#a87a55" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="253" cy="181" rx="13" ry="16" fill="${WHITE}"/><ellipse cx="254" cy="181" rx="9" ry="11.500" fill="#e4e6dc"/>
    <path d="M280 166H290V174Q298 178 298 186V198Q298 202 294 202H276Q272 202 272 198V186Q272 178 280 174Z" fill="#f3e7b5"/><path d="M290 174Q298 178 298 186V198Q298 202 294 202H289Z" fill="#dccb8a"/><rect x="278" y="160" width="14" height="8" rx="2" fill="#8a6449"/>
    ${tag(222, 18, '1944ねん', null, null, 13)}${tag(58, 146, 'あかい ワセリン')}${tag(164, 152, 'ココアバター')}${tag(262, 146, 'ココナッツオイル', null, null, 11.5)}
    ${T(160, 230, 'せんそうの あと、まぜて つかいやすく した', 13)}`);

  add('hyh-spf-origin', '320 226', 'SPFの はじまり。1956ねん シュルツェが ひとの はだで ききめを はかる ほうほうを はっぴょう。1962ねん グライターが SPFの かんがえを うんだと される。1974ねん「サン・プロテクション・ファクター」と いう ことばが ひろまる', `
    ${bg(226, '#d9c39a')}
    ${panel('spfo1', 6, 8, 98, 176, `<rect width="98" height="176" fill="#cfe2e6"/><rect y="118" width="98" height="58" fill="#b9a183"/><path d="M30 34H68L76 52H22Z" fill="#5f6b73"/><path d="M56 34H68L76 52H62Z" fill="#4a545b"/><path d="M24 54H74L82 102H16Z" fill="#c9b6e6" opacity=".7"/>${uv(34, 58, 6, 3)}${uv(49, 58, 0, 3)}${uv(64, 58, -6, 3)}${arm(-34, 104, 1, `<ellipse cx="62" cy="14" rx="6" ry="6" fill="#f3b8a2"/><ellipse cx="80" cy="14" rx="6" ry="6" fill="#e58f7c"/><ellipse cx="44" cy="14" rx="6" ry="6" fill="#f3cbb5"/>`)}`)}
    ${panel('spfo2', 111, 8, 98, 176, `<rect width="98" height="176" fill="#bcdcea"/><path d="M-6 132L24 86L44 112L66 76L108 132V176H-6Z" fill="#8fa9b5"/><path d="M66 76L108 132V176H70Z" fill="#7893a0"/><path d="M24 86L33 98L25 103L15 100ZM66 76L78 92L68 98L56 92Z" fill="${WHITE}"/><rect y="130" width="98" height="46" fill="#94b98a"/><path d="M50 76a3 3 0 1 0 .1 0M44 68a5.500 5.500 0 1 0 .1 0" fill="${WHITE}"/><ellipse cx="50" cy="52" rx="38" ry="19" fill="${WHITE}"/>${shine(33, 52, 7)}${next(50, 52)}<path d="M62 40H80L76 60H66Z" fill="#e9bd52"/><rect x="67" y="60" width="8" height="5" fill="#b9c3c6"/>${person(49, 138, 1.3, { top: '#5f7f6b', bottom: '#5a5f70', hair: '#8a7a69' })}`)}
    ${panel('spfo3', 216, 8, 98, 176, `<rect width="98" height="176" fill="#f0cfc2"/><rect y="126" width="98" height="50" fill="#c99a6b"/><rect y="126" width="98" height="5" fill="#dfb78a"/>${shadow(49, 140, 26)}`)}
    ${tube(265, 148, 1.08, 'SPF', '', undefined, 17)}
    ${tag(55, 24, '1956ねん', null, null, 12.5)}${tag(160, 24, '1962ねん', null, null, 12.5)}${tag(265, 24, '1974ねん', null, null, 12.5)}
    <g class="lb">${T(55, 161, 'シュルツェ', 13)}${T(55, 177, 'はかりかた', 13)}${T(160, 161, 'グライター', 13)}${T(160, 177, 'かんがえ', 13)}${T(265, 161, 'グライター', 13)}${T(265, 177, 'ことば「SPF」', 12.5)}</g>
    ${next(104, 96)}${next(209, 96)}
    ${T(160, 209, 'だれが はじめたかは しりょうで ちがう', 13.5)}`);

  {
    const sheet = (x, c, c2) => `<path d="M${x - 58} 48H${x + 58}V138H${x - 58}Z" fill="#8a6a48" opacity=".22" transform="translate(4 5)"/><rect x="${x - 58}" y="48" width="116" height="90" rx="3" fill="${WHITE}"/><rect x="${x - 58}" y="48" width="116" height="26" rx="3" fill="${c}"/><path d="M${x - 2} 88H${x + 48}M${x - 2} 100H${x + 48}M${x - 2} 112H${x + 30}" stroke="#cfc8b6" stroke-width="3" stroke-linecap="round"/><circle cx="${x - 52}" cy="54" r="3" fill="${c2}"/><circle cx="${x + 52}" cy="54" r="3" fill="${c2}"/>`;
    add('hyh-japan-std', '320 226', 'にほんでは、1992ねん1がつに SPFの きじゅん、1995ねん11がつに UV-Aを ふせぐ ちからの きじゅん（PA）が きまった。PAは せかいで さいしょ', `
      ${bg(226, '#dfe7d6')}<rect x="8" y="34" width="304" height="122" rx="5" fill="#a87c52"/><rect x="13" y="39" width="294" height="112" fill="#d3b083"/>
      ${sheet(84, '#f0b9a6', RED)}${sheet(236, '#c8b7e0', '#6f56a0')}
      ${wood(166, 60)}${shadow(52, 184, 24)}${shadow(204, 184, 24)}
      ${tube(52, 184, 0.94, 'SPF', '', undefined, 14)}${tube(204, 184, 0.94, 'PA', '', ['#8fb8d6', '#6a98bd', '#cfe3ee'], 14)}
      <path d="M262 122l-5 24l9 -6l7 7l1 -25z" fill="#b8503c"/><circle cx="266" cy="117" r="15" fill="#e5b844"/><circle cx="266" cy="117" r="10.500" fill="#f5d77d"/>
      <g class="lb">${T(266, 122, '1', 14, '#80532f', 'middle', 700)}${T(84, 66, 'SPFの きじゅん', 13.5)}${T(236, 66, 'PAの きじゅん', 13.5)}</g>
      ${tag(84, 20, '1992ねん 1がつ', null, null, 12.5)}${tag(236, 20, '1995ねん 11がつ', null, null, 12.5)}
      ${T(84, 210, 'にほんで きまった', 13)}${T(236, 210, 'せかいで さいしょ', 13.5, '', 'middle', 700)}${next(156, 94)}`);
  }

  add('hyh-ozone', '320 268', 'オゾンそうは そらの たかい ところで がいの ある しがいせんを すいこむ みえない たて。1984ねん、なんきょくの うえの オゾンそうは いぜんの 3ぶんの2ほどに うすく なって いた。1985ねんに はっぴょうされ、1987ねんの モントリオールぎていしょに つながった', `
    ${bg(268, '#35466a')}${[[120, 14], [206, 22], [300, 58], [290, 108], [30, 188], [96, 208], [306, 196], [250, 14], [14, 120]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.2 : 1.8}" fill="#f5e6b0"/>`).join('')}
    <circle cx="16" cy="22" r="50" fill="#f2cf6b" opacity=".22"/><circle cx="16" cy="22" r="34" fill="#f2cf6b"/><circle cx="12" cy="17" r="24" fill="#fae39a"/>
    <circle cx="176" cy="116" r="84" fill="#9d88d0" opacity=".25"/>
    <path d="M176 32A84 84 0 0 1 206 194.500L202 183.500A72 72 0 1 0 150 183.500L146 194.500A84 84 0 0 1 176 32Z" fill="#a893dc"/><path d="M146 191.200Q176 201.500 206 191.200L202.500 183.500Q176 193 149.500 183.500Z" fill="#cbbdea"/>
    <circle cx="176" cy="116" r="62" fill="#6fa9cb"/><path d="M176 54A62 62 0 0 1 176 178Q214 116 176 54Z" fill="#5a92b6"/>
    <path d="M138 80Q150 62 172 62Q184 72 172 84Q176 96 160 102Q152 118 142 108Q128 100 138 80ZM190 72Q214 74 226 92Q230 110 214 112Q214 132 202 142Q190 128 194 112Q180 100 190 72ZM150 122Q166 122 166 136Q158 156 150 148Q144 132 150 122Z" fill="#8fb583"/><path d="M137 164.500Q152 157 176 160Q202 157 215 164.500Q198 178 176 178T137 164.500Z" fill="${WHITE}"/>
    ${uv(52, 50, -58, 4)}${uv(44, 68, -72, 4)}${uv(70, 38, -52, 3)}
    ${tag(278, 40, 'オゾンそう', 234, 57)}${tag(52, 142, 'しがいせんを', null, null, 12)}${tag(52, 164, 'すいこむ', null, null, 12)}${tag(258, 176, 'なんきょく', 190, 170)}${tag(228, 209, '1984ねん：うすく なった', 184, 191.500, 12)}
    <rect y="224" width="320" height="44" fill="#d9c39a"/><g class="lb">${T(160, 242, '1985ねん はっぴょう', 13)}${T(160, 260, '→ 1987ねん モントリオールぎていしょ', 13)}</g>`);

  add('hyh-boshi', '320 232', 'にほんでも 1980ねんだいに オゾンそうの はかいを きっかけに しがいせんの がいが ちゅうもくされ、1998ねん、ぼしけんこうてちょうから「にっこうよく」の こうもくが きえた', `
    ${bg(232, '#f1e2cf')}<rect x="14" y="12" width="96" height="76" rx="3" fill="${WHITE}"/><rect x="19" y="17" width="86" height="66" fill="#bfe0ea"/>${shine(86, 36, 10)}${cloud(48, 64, 0.8, '#eef7f8')}<path d="M62 17V83" stroke="${WHITE}" stroke-width="4"/><path d="M110 17L170 104H80L19 83H105Z" fill="#fbecc0" opacity=".55"/>
    ${person(256, 136, 2.3, { top: '#7fae9a', long: true, hair: '#6b4a35', legs: false, arm: ' ' })}
    <path d="M231 104Q242 88 262 90Q286 94 284 108Q270 124 246 120Q232 116 231 104Z" fill="#fbe9a8"/><path d="M234 111Q256 118 284 106Q284 112 278 116Q264 124 246 120Q236 117 234 111Z" fill="#e3c876"/><circle cx="244" cy="99" r="10.500" fill="${SKIN}"/><path d="M234.500 95Q238 87 246 89Q242 92 240 95Z" fill="#6b4a35"/><path d="M240 100q1.500 1.500 3 0M246 100q1.500 1.500 3 0" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>
    <path d="M280 90Q288 106 264 116" stroke="#6b9a87" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="262" cy="116" r="5" fill="${SKIN}"/>
    ${wood(130, 102)}
    <path d="M24 122L112 116L118 194L30 200Z" fill="#8a5f3c" opacity=".35" transform="translate(4 5)"/><path d="M24 122L112 116L118 194L30 200Z" fill="#eda9b3"/><path d="M24 122L32 121.500L38 199.500L30 200Z" fill="#cf7f8d"/><circle cx="75" cy="176" r="11" fill="${SKIN}"/><path d="M65 171Q70 162 79 165Q74 168 73 171Z" fill="#6b4a35"/><circle cx="71" cy="177" r="1.200" fill="${INK}"/><circle cx="79" cy="176.500" r="1.200" fill="${INK}"/>
    <path d="M134 116L298 116L306 200H130Z" fill="#8a5f3c" opacity=".35" transform="translate(3 5)"/><path d="M134 116H298L306 200H130Z" fill="${WHITE}"/><path d="M134 116H298L298.800 124H133.600Z" fill="#f3c5cd"/>
    <path d="M160 138H270M160 189H250" stroke="#d6cfbf" stroke-width="4" stroke-linecap="round"/><rect x="144" y="132" width="11" height="11" rx="2" fill="none" stroke="#b9ab93" stroke-width="1.800"/><rect x="142" y="183" width="11" height="11" rx="2" fill="none" stroke="#b9ab93" stroke-width="1.800"/>
    <rect x="141" y="151" width="150" height="25" rx="4" fill="#fdf0c4" stroke="#d9a94a" stroke-width="1.600" stroke-dasharray="4 3"/>
    <g class="lb">${T(216, 169, 'にっこうよく', 15, '#5f5a50')}${`<g transform="rotate(-4 70 143)">${T(71, 139, 'ぼしけんこう', 12.5)}${T(71, 155, 'てちょう', 12.5)}</g>`}</g><path d="M160 164.500H272" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${T(160, 222, '1998ねん、この こうもくが きえた', 14)}`);

  {
    const cols = ['#6fae7a', '#e8c64f', '#e59a4c', '#cf5f4b', '#8f6fb5'];
    const gauge = (x, y, r) => `<g transform="translate(${x} ${y})">${cols.map((c, i) => { const a = Math.PI * (1 + i / 5), b = Math.PI * (1 + (i + 1) / 5), p = (q, k) => `${(Math.cos(q) * k).toFixed(1)} ${(Math.sin(q) * k).toFixed(1)}`; return `<path d="M${p(a, r)}A${r} ${r} 0 0 1 ${p(b, r)}L${p(b, r * 0.58)}A${r * 0.58} ${r * 0.58} 0 0 0 ${p(a, r * 0.58)}Z" fill="${c}"/>`; }).join('')}<path d="M-3 0L${(r * 0.55).toFixed(1)} ${(-r * 0.62).toFixed(1)}L3 1Z" fill="${INK}"/><circle r="4" fill="${INK}"/></g>`;
    add('hyh-uvindex', '320 220', 'UVインデックスは 1992ねんに カナダかんきょうしょうの かがくしゃが つくった。1994ねんに せかい ほけん きかんなどが こくさいてきな しくみに した。にほんの きしょうちょうは 2005ねん5がつ17にちから しがいせんの じょうほうを はじめた', `
      ${bg(220, '#c9d9c4')}
      ${panel('uvi1', 6, 8, 98, 174, `<rect width="98" height="174" fill="#bfe0ea"/>${shine(80, 48, 8)}<path d="M0 100L26 62L50 96L68 74L98 104V130H0Z" fill="#8fa9b5"/><path d="M26 62L35 75L26 80L17 75Z" fill="${WHITE}"/><rect y="104" width="98" height="18" fill="#7fb5cf"/><rect y="118" width="98" height="56" fill="#a8c08a"/>${tree(12, 124, 1, '#d9734e')}${tree(88, 122, 0.8, '#e0954e')}${gauge(66, 112, 20)}<path d="M64 112H68V146H64Z" fill="#6f7f88"/>${person(34, 148, 1.3, { top: WHITE, bottom: '#5a5f70', hair: '#8a5a3a' })}`)}
      ${panel('uvi2', 111, 8, 98, 174, `<rect width="98" height="174" fill="#d9e4f0"/><circle cx="49" cy="88" r="37" fill="#6fa9cb"/><path d="M49 51A37 37 0 0 1 49 125Q74 88 49 51Z" fill="#5a92b6"/><path d="M18 74Q26 58 42 58Q48 66 38 74Q36 86 28 88Q18 86 18 74ZM32 92Q44 92 42 104Q36 116 32 108ZM56 60Q74 62 82 78Q84 92 72 92Q72 106 64 112Q56 100 60 88Q48 78 56 60Z" fill="#8fb583"/>`)}
      ${panel('uvi3', 216, 8, 98, 174, `<rect width="98" height="174" fill="#f1e2cf"/><rect y="136" width="98" height="38" fill="#c99a6b"/><rect x="8" y="42" width="82" height="66" rx="5" fill="#4a545b"/><rect x="13" y="47" width="72" height="56" fill="#cfe6ee"/><path d="M64 51Q74 49 78 55Q72 63 66 61ZM60 66Q66 64 65 73Q62 84 52 87Q40 88 33 93L31 89Q40 82 50 80Q58 76 60 66ZM38 94L44 92L43 97ZM25 91L32 94L29 101L24 97Z" fill="#8fb583"/><path d="M42 108H56V116H42Z" fill="#4a545b"/><rect x="24" y="115" width="50" height="5" rx="2" fill="#5f6b73"/><rect x="14" y="120" width="70" height="18" fill="#a87c52"/>${gauge(29, 70, 13)}`)}
      ${[[24, 78], [74, 78], [49, 96]].map(([x, y]) => gauge(111 + x, 8 + y, 9)).join('')}
      ${tag(55, 24, '1992ねん', null, null, 12.5)}${tag(160, 24, '1994ねん', null, null, 12.5)}${tag(265, 24, '2005ねん', null, null, 12.5)}
      <g class="lb">${T(55, 175, 'カナダ', 13.5)}${T(160, 158, 'せかいへ', 13.5)}${T(265, 160, 'にほんの', 12.5)}${T(265, 176, 'きしょうちょう', 12.5)}</g>${next(104, 96)}${next(209, 96)}
      ${T(160, 206, 'しがいせんの つよさを しらせる', 13.5)}`);
  }

  add('hyh-look', '320 240', 'いえに ある ひやけどめの ラベルで「SPF」と「PA」の もじを さがす。SPFは 1950〜70ねんだいの ヨーロッパ、PAは 1995ねんの にほんで うまれた。なかみは ださない。おとなと いっしょに みるだけ', `
    ${bg(240, '#dce9e4')}<path d="M0 40H320M0 80H320M0 120H320M40 0V150M80 0V150M120 0V150M160 0V150M200 0V150M240 0V150M280 0V150" stroke="#cbdcd6" stroke-width="1.500"/>
    ${person(40, 194, 3, { top: '#7fae9a', long: true, hair: '#6b4a35', legs: false })}${person(98, 200, 2.3, { top: '#e5b844', legs: false, hair: '#4a3a30' })}
    ${wood(156, 84)}${shadow(170, 186, 42)}${tube(170, 186, 1.5, 'SPF', 'PA', undefined, 17)}
    ${tag(252, 58, 'SPF：ヨーロッパ', 188, 103)}${tag(264, 134, 'PA：にほん', 185, 127)}${tag(74, 22, 'どっちが さき？', null, null, 13)}
    ${no(18, 217)}${ok(174, 217)}${T(31, 221.5, 'なかみを ださない', 13, '', 'start')}${T(187, 221.5, 'おとなと みるだけ', 13, '', 'start')}`);


  // ========== ことば ==========
  const crack = (y, h) => `<rect y="${y}" width="320" height="${h}" fill="#c9a06f"/><rect y="${y}" width="320" height="5" fill="#dcb987"/><path d="M0 ${y + 22}L34 ${y + 14}L60 ${y + 26}L104 ${y + 12}L150 ${y + 24}L196 ${y + 12}L238 ${y + 26}L284 ${y + 13}L320 ${y + 22}M34 ${y + 14}L28 ${y}M104 ${y + 12}L112 ${y}M196 ${y + 12}L190 ${y}M284 ${y + 13}L290 ${y}M60 ${y + 26}L46 ${y + 52}L0 ${y + 60}M46 ${y + 52}L92 ${y + 62}L132 ${y + 48}L150 ${y + 24}M132 ${y + 48}L178 ${y + 62}L226 ${y + 50}L238 ${y + 26}M226 ${y + 50}L274 ${y + 62}L320 ${y + 50}M92 ${y + 62}L88 ${y + 90}M178 ${y + 62}L182 ${y + 90}M274 ${y + 62}L268 ${y + 90}" stroke="#936a43" stroke-width="2.600" fill="none" stroke-linejoin="round"/>`;
  const dead = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-4 -16 -16 -20Q-22 -20 -24 -10M0 0Q0 -20 8 -28Q16 -32 20 -20M0 0Q6 -14 18 -10" stroke="#b39a4a" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  // 着物のうしろすがた。(0, 0) が くびの うしろ、はば 120。a=あせた色、b=もとの色、c=えり・ぬい目、m=あいだの色
  const kimono = (a, b, c, m) => `<path d="M-60 -4L-12 -8H12L60 -4V42Q60 47 54 47H36V26H30V96H-30V26H-36V47H-54Q-60 47 -60 42Z" fill="${b}"/><path d="M-60 -4L-12 -8H12L60 -4V20Q30 26 0 22T-60 20Z" fill="${m}"/><path d="M-60 -4L-12 -8H12L60 -4V11Q30 17 0 13T-60 11Z" fill="${a}"/><path d="M0 0V96M-33 -5V26M33 -5V26" stroke="${c}" stroke-width="1.200" opacity=".7"/><path d="M-13 -9H13Q12 3 0 3T-13 -9Z" fill="${c}"/><path d="M-8 -9H8Q7 -3 0 -3T-8 -9Z" fill="#fbf1d9"/>`;

  add('hyw-three', '320 220', 'にほんこくごだいじてんの「ひやけ」の 3つの いみと ふるい れい。①ひでりで みずが かれる（1499ねん）②はだが くろく なる（1590ねん）③いろが あせる（1911ねん）', `
    ${bg(220, '#e3cfa8')}
    ${panel('three1', 6, 8, 98, 132, `<rect width="98" height="132" fill="#f0dcae"/>${shine(72, 28, 10)}<path d="M0 66L30 48L62 64L98 50V80H0Z" fill="#b3a566"/><g transform="translate(0 74)">${crack(0, 60).replace(/320/g, '100')}</g><ellipse cx="58" cy="112" rx="24" ry="7" fill="#7fb5cf"/><path d="M12 88L48 82Q46 98 34 100H22Q12 98 12 88Z" fill="#8a6449"/><path d="M12 88L48 82L47 86L13 92Z" fill="#b0835a"/>`)}
    ${panel('three2', 111, 8, 98, 132, `<rect width="98" height="132" fill="#bfe0ea"/>${shine(76, 28, 10)}<rect y="78" width="98" height="54" fill="#8fb583"/><path d="M0 92H98M0 108H98" stroke="#76a06c" stroke-width="3"/>${person(46, 148, 2.3, { skin: TAN, top: '#6a86a8', legs: false, hair: '#3f3027' })}`)}
    ${panel('three3', 216, 8, 98, 132, `<rect width="98" height="132" fill="#efdcc4"/><rect y="112" width="98" height="20" fill="#b9bb82"/><path d="M8 26H90V31H8ZM16 31H20V118H16ZM78 31H82V118H78Z" fill="#8a6449"/><g transform="translate(49 37) scale(.52 .72)">${kimono('#c3d1da', '#4f7294', '#33506d', '#87a1b6')}</g>${shine(82, 13, 6)}`)}
    ${num(20, 22, 1)}${num(125, 22, 2)}${num(230, 22, 3)}
    <g class="lb">${T(55, 158, 'みずが かれる', 13)}${T(160, 158, 'はだが くろく', 13)}${T(265, 158, 'いろが あせる', 13)}${T(55, 177, '1499ねん', 13.5, '#8a4a34', 'middle', 700)}${T(160, 177, '1590ねん', 13.5, '#8a4a34', 'middle', 700)}${T(265, 177, '1911ねん', 13.5, '#8a4a34', 'middle', 700)}</g>
    ${arrow(312, 192, 90, 296, '#c97f3e', 7)}${T(160, 212, 'ふるい れいの じゅん', 12.5)}`);

  add('hyw-drought', '320 236', 'いちばん ふるい れいは、1499ねんの くしゅう『ちくばきょうぎんしゅう』の「みずなすびさへ ひやけするなり」。ひでりで いけや たんぼの みずが かれる いみ', `
    ${bg(236, '#f3dfae')}${shine(52, 42, 18)}<path d="M0 100Q40 66 88 84Q130 58 190 86Q250 62 320 92V120H0Z" fill="#b8ab6c"/>
    <g transform="translate(250 104)"><path d="M-34 0V-22H34V0Z" fill="#d9bf92"/><path d="M-44 -20L-20 -48H20L44 -20Z" fill="#a08050"/><path d="M20 -48L44 -20H18Z" fill="#856841"/><rect x="-8" y="-17" width="16" height="17" fill="#7a5a3f"/></g>
    ${crack(104, 90)}<rect y="100" width="320" height="6" fill="#a8925a"/>
    ${dead(40, 134, 0.9)}${dead(96, 146)}${dead(56, 178, 1.1)}${dead(300, 142, 0.9)}
    ${shadow(222, 184, 34)}<path d="M222 184Q218 150 226 124M223 158Q204 150 196 160M223 150Q246 138 256 148M225 132Q212 118 202 128" stroke="#8a8a4e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M202 126Q184 126 182 146Q196 146 204 130ZM226 124Q240 110 252 124Q246 138 230 132ZM196 158Q180 162 184 180Q196 176 200 164Z" fill="#a9a558"/><path d="M202 126Q190 134 182 146Q196 146 204 130ZM252 124Q240 124 230 132Q246 138 252 124Z" fill="#8b8845"/>
    <path d="M254 150Q266 152 266 166Q264 180 254 180Q244 178 246 164Q247 152 254 150Z" fill="#7a5a86"/><path d="M258 152Q266 156 266 166Q264 180 254 180Q262 168 258 152Z" fill="#5f4469"/><path d="M247 154Q254 144 261 154L256 157L254 153L250 158Z" fill="#8a8a4e"/><path d="M250 165q3 3 1 8M257 162q-2 4 1 9" stroke="#a585b0" stroke-width="1.400" fill="none" stroke-linecap="round"/>
    ${person(140, 172, 1.45, { top: '#6a86a8', bottom: '#7a6a55', mouth: 'M-1.800 -26.400Q0 -28 1.800 -26.400' })}
    ${tag(218, 24, 'ひでりで たんぼが からから', null, null, 12.5)}
    <rect y="194" width="320" height="42" fill="#e3c894"/><g class="lb">${T(160, 211, '「みずなすびさへ ひやけするなり」', 14)}${T(160, 229, '1499ねん『ちくばきょうぎんしゅう』', 12.5)}</g>`);

  add('hyw-skin', '320 228', '1590ねんの『さごろもしたひも』は「ゆきやけ」を せつめいして「ぞくに ひやけと いう こころ なるべし」と かいた。はだの ひやけは、ゆきやけの いいかえとして きろくに でて くる', `
    ${bg(228, '#a9ad73')}<path d="M0 0H320V228H0Z" fill="#b9bb82"/><path d="M0 62H320M0 66H320" stroke="#5f6b4a" stroke-width="3"/><path d="M0 20H320M0 110H320M0 150H320" stroke="#a5a86e" stroke-width="1.200"/>
    <path d="M30 24H290L304 176H16Z" fill="#8a6a40"/><path d="M36 20H160V170H22Z" fill="#fbf1d9"/><path d="M160 20H284L298 170H160Z" fill="#fbf1d9"/><path d="M148 20H172V170H146Z" fill="#dccda6" opacity=".7"/><path d="M160 20V170" stroke="#b9a679" stroke-width="1.500"/>
    ${panel('skin1', 42, 34, 100, 82, `<rect width="100" height="82" fill="#b8cfdc"/><path d="M0 52L30 22L52 46L74 28L100 52V82H0Z" fill="#8fa9b8"/><path d="M30 22L42 35L30 41L19 34ZM74 28L85 38L74 44L64 37Z" fill="${WHITE}"/><path d="M0 60Q50 46 100 60V82H0Z" fill="${WHITE}"/><path d="M0 72Q50 60 100 74V82H0Z" fill="#dde7ec"/><path d="M62 62V48H86V62Z" fill="#a87c52"/><path d="M57 50L74 34L91 50Z" fill="#f4f7f7"/>${[[10, 12], [28, 8], [48, 14], [66, 8], [88, 14], [16, 32], [50, 30], [94, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200" fill="${WHITE}"/>`).join('')}`)}
    ${panel('skin2', 178, 34, 100, 82, `<rect width="100" height="82" fill="#f7dfa6"/>${shine(76, 22, 11)}<path d="M0 54Q40 40 100 54V82H0Z" fill="#8fb583"/>${person(38, 92, 1.7, { skin: TAN, top: '#6a86a8', legs: false, hair: '#3f3027' })}`)}
    ${arrow(172, 76, 90, 18, '#c97f3e', 9)}
    <g class="lb">${T(91, 140, 'ゆきやけ', 17, '', 'middle', 700)}${T(229, 140, 'ひやけ', 17, '#a5542f', 'middle', 700)}${T(160, 199, '「ぞくに ひやけと いう こころ」', 14)}${T(160, 218, '1590ねん『さごろもしたひも』', 12.5)}</g>
    <path d="M300 60L309 156" stroke="#6b4a35" stroke-width="5" stroke-linecap="round"/><path d="M306.500 152H312L311 170Z" fill="${INK}"/>`);

  add('hyw-fade', '320 236', 'ひに あたって いろが あせる ことも「ひやけ」。1911ねんの とくだ しゅうせいの しょうせつ『かび』に、きものの かたの あたりが「もう ひやけの した」と ある。いまも カーテンや ほんの せの いろが かわる ことを いう', `
    ${bg(236, '#e9d5b8')}<rect y="184" width="320" height="52" fill="#b9bb82"/><path d="M0 198H320" stroke="#5f6b4a" stroke-width="3"/><rect y="178" width="320" height="7" fill="#8a6449"/>
    <rect x="12" y="24" width="82" height="104" fill="#8a6449"/><rect x="17" y="29" width="72" height="94" fill="#bfe0ea"/>${shine(48, 56, 13)}<path d="M53 29V123M17 76H89" stroke="#8a6449" stroke-width="3.500"/>
    <path d="M94 30L250 58V88L128 176H70L94 124Z" fill="#fbecc0" opacity=".6"/>
    <path d="M112 44H298V50H112ZM124 50H130V182H124ZM282 50H288V182H282ZM114 180H140V186H114ZM272 180H298V186H272Z" fill="#6b4a35"/>
    <g transform="translate(206 60) scale(1.2)">${kimono('#c3ced6', '#4f6f94', '#33506d', '#8aa1b7')}<path d="M-30 96V68L-6 96Z" fill="#b9bb82"/><path d="M-30 68L-6 96L-7 70Z" fill="#2c4468"/></g>
    <path d="M24 206L72 200L82 220L32 227Z" fill="#a4332c" transform="translate(1 4)"/><path d="M24 206L72 200L82 220L32 227Z" fill="#c9634e"/><path d="M35 209L63 205.500L67 214L39 217.500Z" fill="#fbf1d9"/>
    ${tag(214, 24, 'ひの あたる おもて', 160, 64)}${tag(82, 154, 'うら', 189, 151)}
    ${T(98, 219, '1911ねん『かび』', 13, '', 'start')}`);

  add('hyw-snow', '320 226', '「ゆきやけ」は、へいあん じだいの『さごろも ものがたり』では さむさで できる しもやけの こと。1929ねんの こばやし たきじの しょうせつでは、ゆきに はねかえった しがいせんで はだが くろく なる こと', `
    ${bg(226, '#c3d3dc')}
    ${panel('snow1', 6, 8, 151, 164, `<rect width="151" height="164" fill="#8ba3b8"/><path d="M0 92Q60 76 151 92V164H0Z" fill="#dfe8ee"/><path d="M0 0H26V130H0Z" fill="#a87c52"/><path d="M18 0H26V130H18Z" fill="#80573a"/><path d="M0 122H151V140H0Z" fill="#b98a5c"/><path d="M0 122H151V126H0Z" fill="#d8b07e"/><rect y="140" width="151" height="24" fill="#6f5138"/>
      <g transform="translate(0 9)"><path d="M58 26Q48 60 50 110H104Q106 60 96 26Z" fill="#2f2a28"/><path d="M42 118Q46 76 66 68H88Q108 76 112 118Q78 128 42 118Z" fill="#8f6fa8"/><path d="M50 118Q56 84 70 68H77L62 121ZM104 118Q98 84 84 68H77L92 121Z" fill="#c98aa0"/><path d="M57 120Q63 88 74 68H77L68 121ZM97 120Q91 88 80 68H77L86 121Z" fill="#f0dcc0"/>
      <circle cx="77" cy="46" r="20" fill="${SKIN}"/><path d="M56 48Q54 22 77 22T98 48Q94 34 77 29Q60 34 56 48Z" fill="#2f2a28"/><circle cx="70" cy="47" r="2" fill="${INK}"/><circle cx="84" cy="47" r="2" fill="${INK}"/><path d="M73 58Q77 55 81 58" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="64" cy="53" r="4" fill="#e58f86"/><circle cx="90" cy="53" r="4" fill="#e58f86"/>
      <path d="M62 86Q70 78 77 84Q84 78 92 86Q88 98 77 94Q66 98 62 86Z" fill="#df7565"/><path d="M68 87l5 3M86 87l-5 3" stroke="#b8503c" stroke-width="1.500" stroke-linecap="round"/><path d="M62 117Q70 111 75 118V123H60ZM92 117Q84 111 79 118V123H94Z" fill="#df7565"/></g>
      ${[[38, 34], [44, 66], [122, 40], [138, 66], [116, 80], [132, 98], [36, 96], [110, 32], [142, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${WHITE}"/>`).join('')}`)}
    ${panel('snow2', 163, 8, 151, 164, `<rect width="151" height="164" fill="#a5d0e6"/>${shine(26, 46, 12)}<path d="M0 104L40 72L70 96L108 66L151 100V130H0Z" fill="#9db7c6"/><path d="M40 72L54 83L40 89L27 82ZM108 66L125 80L109 87L94 78Z" fill="${WHITE}"/><path d="M0 112Q70 100 151 114V164H0Z" fill="${WHITE}"/><path d="M0 146Q80 130 151 148V164H0Z" fill="#dce7ee"/>
      ${person(112, 142, 2, { skin: '#a9744c', top: '#5f7f6b', bottom: '#4a4f60', hair: '#3a2e28' })}${uv(34, 66, -24, 5)}${uv(58, 124, -133, 4)}`)}
    ${tag(82, 24, 'へいあん じだい', null, null, 12.5)}${tag(238, 24, '1929ねん', null, null, 12.5)}
    <g class="lb">${T(82, 192, 'さむさで', 13)}${T(82, 211, 'しもやけ', 13)}${T(238, 192, 'ゆきの てりかえしで', 13)}${T(238, 211, 'くろく なる', 13)}</g>`);

  const ear = (x, y) => `<path d="M${x} ${y}v40M${x} ${y - 24}v-14M${x - 4} ${y - 20}l-3 -13M${x + 4} ${y - 20}l3 -13" stroke="#b98f42" stroke-width="1.600"/><path d="M${x} ${y}${'q-7 -2 -5 -9q5 2 5 9q7 -2 5 -9q-5 2 -5 9m0 -6'.repeat(3)}q-5 -6 0 -11q5 5 0 11" fill="#d39f45"/>`;
  add('hyw-komugi', '320 236', '「こむぎいろ」は こむぎの つぶのような、つやの ある うすい ちゃいろ。とくに けんこうそうに ひやけした はだの いろに いう。1926ねんの しょうせつには、こむぎいろの かおを おしろいで かくしたい と いう せりふが ある', `
    ${bg(236, '#cfe6ea')}${shine(156, 34, 12)}<path d="M0 92Q80 78 160 90T320 86V200H0Z" fill="#e6c477"/>${[...Array(16)].map((_, i) => ear(8 + i * 20, 112 + (i % 3) * 5)).join('')}<path d="M0 140Q160 128 320 140V200H0Z" fill="#cda455"/>
    <rect y="184" width="320" height="52" fill="#dcc08c"/>
    ${shadow(74, 176, 50, 8)}<path d="M22 134H126Q124 174 92 178H56Q24 174 22 134Z" fill="#a87c52"/><path d="M126 134Q124 174 92 178H84Q112 168 114 134Z" fill="#80573a"/><ellipse cx="74" cy="134" rx="52" ry="12" fill="#80573a"/>
    ${[[40, 134, 20], [56, 130, -30], [74, 134, 15], [92, 131, 40], [108, 134, -15], [48, 124, 50], [66, 121, -10], [84, 121, 30], [100, 125, -40], [76, 111, 10]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="7" fill="#cf9552"/><ellipse cx="-1" cy="-1.500" rx="9" ry="4.500" fill="#e0ae6c"/><path d="M-8 1H8" stroke="#a8713a" stroke-width="1.300"/><ellipse cx="-4" cy="-3" rx="2.600" ry="1.300" fill="#fbe9c4"/></g>`).join('')}
    ${arrow(164, 134, 90, 24, '#c97f3e', 9)}
    ${person(224, 226, 3.1, { skin: '#d49a5f', top: WHITE, long: true, hair: '#3f3027', legs: false, arm: ' ' })}
    <ellipse cx="213" cy="122" rx="5" ry="2.500" fill="#f0c794" transform="rotate(-20 213 122)"/>
    <rect y="184" width="320" height="52" fill="#dcc08c"/><rect y="184" width="320" height="4" fill="#ecd7ac"/>
    <ellipse cx="292" cy="176" rx="21" ry="7" fill="#b8737f"/><path d="M271 172V180Q292 192 313 180V172Z" fill="#cf8592"/><ellipse cx="292" cy="171" rx="21" ry="7" fill="${WHITE}"/><ellipse cx="292" cy="164" rx="13" ry="7" fill="#f6d5d8"/><path d="M288 158q4 -8 8 0" stroke="#cf8592" stroke-width="3" fill="none"/>
    ${tag(74, 84, 'こむぎの つぶ', 76, 108)}${tag(258, 54, 'こむぎいろの はだ', 240, 124)}
    <g class="lb">${T(160, 206, '1926ねんの しょうせつ', 12.5)}${T(160, 225, '「おしろいで かくしたい」', 14)}</g>`);


  // 虹の色のならび（むらさき→あか）
  const SP = ['#7a5aa8', '#4f6db8', '#5a9fd0', '#5fa870', '#e8c64f', '#e59a4c', '#cf5f4b'];

  add('hyw-shigaisen', '320 240', '「しがいせん」は えいごの ultraviolet rays を やくした ことば。めいじには「かがくせん」「せいみせん」、たいしょうには「きんがいせん」とも よばれ、しょうわの はじめごろに「しがいせん」に おちついた', `
    ${bg(240, '#5a5f78')}<path d="M0 0H320V6H0Z" fill="#474b61"/><path d="M0 46L92 62V70L0 56Z" fill="#fff6d2"/>
    <path d="M112 60L250 14V28L114 63Z" fill="${SP[6]}"/>${[5, 4, 3, 2, 1, 0].map((n, i) => `<path d="M${112 + i * 1.5} ${62 + i * 2.6}L250 ${28 + i * 13}V${41 + i * 13}L${113 + i * 1.5} ${64.6 + i * 2.6}Z" fill="${SP[n]}"/>`).join('')}
    <path d="M122 78L250 106V132L122 81Z" fill="#a78fdc" opacity=".45"/><path d="M250 12H258V108H250Z" fill="#e6e0d2"/><path d="M250 108H258V136H250Z" fill="#c4b3ea"/>
    <path d="M98 26L132 96H64Z" fill="#d5e8ee" opacity=".88"/><path d="M98 26L132 96H112Z" fill="#a9c6d2" opacity=".9"/><path d="M96 38L74 86" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="56" y="96" width="84" height="8" rx="2" fill="#8a6449"/>
    ${wood(138, 102)}<path d="M84 104H112V139H84Z" fill="#6b4a35"/>
    <path d="M8 152H100V208H8Z" fill="#f3ead2"/><path d="M114 152H206V208H114Z" fill="#e3d8f0"/><path d="M220 152H312V208H220Z" fill="#c4b0e2"/><path d="M8 152H100V157H8Z" fill="#cbb98e"/><path d="M114 152H206V157H114Z" fill="#a993c6"/><path d="M220 152H312V157H220Z" fill="#7a5aa8"/>
    ${next(104, 182)}${next(210, 182)}
    <g class="lb">${T(54, 171, 'めいじ', 12.5)}${T(54, 187, 'かがくせん', 12.5)}${T(54, 202, 'せいみせん', 12.5)}${T(160, 174, 'たいしょう', 12.5)}${T(160, 195, 'きんがいせん', 13)}${T(266, 174, 'しょうわ', 12.5)}${T(266, 195, 'しがいせん', 14.5, '', 'middle', 700)}</g>
    ${tag(284, 74, 'むらさき', 251, 98, 11.5)}${tag(194, 124, 'むらさきの そと', 253, 123, 12)}
    ${T(160, 229, 'しがい＝むらさきの そと（えいごの やくご）', 13)}`);

  add('hyw-sekigaisen', '320 228', '「せきがいせん」は えいごの infrared rays の やくご。1893ねんの れいが ある。めいじの なかごろまでは「ねっせん」と よばれて いた', `
    ${bg(228, '#e6d3b5')}<rect y="150" width="320" height="78" fill="#b9bb82"/><path d="M0 162H320" stroke="#5f6b4a" stroke-width="3"/><rect y="146" width="320" height="6" fill="#8a6449"/>
    <rect x="176" y="40" width="132" height="98" rx="3" fill="#6b4a35"/><rect x="182" y="46" width="120" height="86" fill="#4b4a5c"/>
    <g transform="translate(0 14)"><path d="M182 72L206 80V86L182 80Z" fill="#fff6d2"/>${[6, 5, 4, 3, 2, 1, 0].map((n, i) => `<path d="M214 ${79 + i * 1.6}L276 ${66 + i * 7}V${73 + i * 7}L214 ${80.6 + i * 1.6}Z" fill="${SP[n]}"/>`).join('')}<path d="M214 78.500L276 50V66L214 79.500Z" fill="#f08a62" opacity=".5"/>
    <path d="M211 66L224 98H198Z" fill="#d5e8ee" opacity=".9"/><path d="M211 66L224 98H215Z" fill="#a9c6d2"/></g>
    ${person(40, 188, 2.3, { top: '#6f7f9c', legs: false, hair: '#2f2a28', arm: '<path d="M6 -21Q12 -20 17 -21" stroke="#5a6a88" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="19" cy="-21.500" r="2.200" fill="#f3cfae"/>' })}<path d="M16 160H66L74 188H8Z" fill="#4f5d7c"/>
    ${shadow(114, 198, 40)}<path d="M80 158H148L140 196H88Z" fill="#6a98a8"/><path d="M130 158H148L140 196H124Z" fill="#4f7888"/><path d="M84 170H144" stroke="#a9c6d2" stroke-width="2.600"/><ellipse cx="114" cy="158" rx="34" ry="8.500" fill="#d9d2c4"/><path d="M96 158l6 -8l10 -2l6 -3l10 6l4 7q-18 6 -36 0Z" fill="#4a3a36"/><path d="M100 156l6 -6l8 3l8 -4l7 7q-14 5 -29 0Z" fill="#e2603f"/><path d="M108 155l5 -3l7 3q-6 2 -12 0Z" fill="#f7c36a"/>
    ${[100, 114, 128].map(x => `<path d="M${x} 142q-5 -6 0 -12t0 -12" stroke="#e07a4e" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    ${tag(82, 22, 'めいじの なかごろまで', null, null, 11.5)}${tag(114, 96, 'ねっせん', null, null, 14)}${tag(242, 22, '1893ねんの れい', null, null, 12.5)}${arrow(170, 96, 90, 14, '#c97f3e', 8)}
    ${tag(229, 58, 'せきがいせん', 272, 74, 12)}
    ${T(238, 190, 'せきがい＝あかの そと', 13.5)}`);

  add('hyw-ultra', '320 224', 'えいごの ultraviolet は 1840ねんからの ことばで、めに みえる ひかりの むらさきの はしを こえた と いう いみ。ultra は ラテンごの「こえて」', `
    ${bg(224, '#dcd3ee')}<path d="M0 0H124V224H0Z" fill="#c9bbe6"/>${[[20, 96], [44, 128], [84, 72], [20, 60], [104, 112]].map(([x, y]) => `<path d="M${x} ${y - 5}L${x + 1.5} ${y - 1.5}L${x + 5} ${y}L${x + 1.5} ${y + 1.5}L${x} ${y + 5}L${x - 1.5} ${y + 1.5}L${x - 5} ${y}L${x - 1.5} ${y - 1.5}Z" fill="${WHITE}" opacity=".8"/>`).join('')}
    <path d="M0 158H124V224H0Z" fill="#a892d2"/><path d="M0 158H124" stroke="#efe8fb" stroke-width="3" stroke-dasharray="7 6"/>
    ${SP.map((c, i) => `<path d="M${124 + i * 28} 134H${152 + i * 28}V224H${124 + i * 28}Z" fill="${c}"/><path d="M${124 + i * 28} 134H${152 + i * 28}V140H${124 + i * 28}Z" fill="${W}" opacity=".35"/>`).join('')}
    ${shadow(58, 170, 20)}
    <path d="M196 124Q140 36 72 88" stroke="#e09d62" stroke-width="4.500" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/><path d="M60 101L66 84L78 97Z" fill="#e09d62"/>
    <g transform="translate(126 118) rotate(-10)">${person(0, 0, 1.7, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-2.200 -28Q0 -24.500 2.200 -28Z', arm: '<path d="M-6 -21.500L-12 -28M6 -21.500L12 -27" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13" cy="-29.200" r="1.800" fill="#f3cfae"/><circle cx="13" cy="-28.200" r="1.800" fill="#f3cfae"/>' })}</g>
    ${tag(74, 22, 'ウルトラ＝こえて', null, null, 13)}${tag(228, 22, 'バイオレット＝むらさき', null, null, 12)}${tag(240, 112, 'むらさき', 139, 146, 13)}
    ${tag(62, 182, 'はしを こえた', null, null, 13)}<g class="lb"><rect x="150" y="178" width="152" height="24" rx="12" fill="${WHITE}"/>${T(226, 195, '1840ねんからの ことば', 12.5)}</g>`);

  add('hyw-sunburn', '320 226', 'えいごの sunburn は sun（たいよう）と burn（やく、こがす）。1520ねんだいから「たいようで ひふを こがす」いみで つかわれて いる', `
    ${bg(226, '#bfe0ea')}${sea(98, 40)}<path d="M0 132Q90 122 180 130T320 128V226H0Z" fill="#ecd6a2"/><path d="M0 190H320V226H0Z" fill="#dfc58c"/>
    ${shine(56, 70, 25)}
    <g class="lb">${T(108, 124, '＋', 24, INK, 'middle', 700)}${T(214, 124, '＝', 24, INK, 'middle', 700)}</g>
    ${shadow(160, 150, 30)}<path d="M136 146L184 136L186 142L138 153ZM136 136L186 146L184 153L134 143Z" fill="#80573a"/><path d="M160 66Q186 92 184 116Q182 140 160 140Q136 140 136 116Q136 100 147 92Q148 102 154 104Q152 82 160 66Z" fill="#dd6a45"/><path d="M162 94Q176 110 174 122Q172 138 160 138Q146 138 147 122Q148 114 154 110Q158 114 159 116Q158 104 162 94Z" fill="#f0a94f"/><path d="M161 116Q168 124 166 130Q164 137 160 137Q153 137 154 129Q155 122 161 116Z" fill="#fbe39a"/>
    ${person(268, 178, 2.35, { skin: '#e58d78', top: '#6a98bd', legs: false, hair: '#4a3a30', mouth: 'M-2 -26.600Q0 -28.200 2 -26.600' })}<path d="M242 102q-5 -4 0 -8t0 -8M296 102q5 -4 0 -8t0 -8" stroke="${RED}" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M0 166Q90 158 180 164T320 160V226H0Z" fill="#dfc58c"/>
    ${tag(56, 22, 'サン', null, null, 14)}${tag(160, 22, 'バーン', null, null, 14)}${tag(266, 22, 'サンバーン', null, null, 13)}
    <g class="lb">${T(56, 184, 'たいよう', 13.5)}${T(160, 184, 'やく・こがす', 13.5)}${T(266, 184, 'ひやけ', 13.5)}${T(160, 212, '1520ねんだいから つかわれて いる', 13.5)}</g>`);

  add('hyw-tan', '320 236', 'えいごの tan は、どうぶつの かわを かわに かえる「なめし」の こと。もとは くだいた カシの きの かわ（tannum）。カシの かわは かわなめしに つかわれた。はだを ちゃいろに する いみは 1520ねんだいから', `
    ${bg(236, '#d3e4d2')}<path d="M0 104Q70 78 150 98T320 88V150H0Z" fill="#a9c79a"/><path d="M0 136Q160 124 320 136V236H0Z" fill="#c9b078"/>
    ${shadow(54, 164, 38)}<path d="M40 164Q46 140 42 96H66Q62 140 70 164Z" fill="#8a6449"/><path d="M58 96H66Q62 140 70 164H58Q62 130 58 96Z" fill="#6b4a35"/><path d="M42 118Q50 116 53 122L52 142L44 143Z" fill="#dcb98c"/><path d="M14 92Q2 74 18 62Q18 38 42 40Q60 24 76 42Q98 42 96 66Q108 82 92 96Q76 106 62 98Q36 110 14 92Z" fill="#5f9f7f"/><path d="M14 92Q30 86 48 90Q78 92 96 66Q108 82 92 96Q76 106 62 98Q36 110 14 92Z" fill="#477d63"/><path d="M28 60q8 -10 18 -9M60 54q8 -4 14 0M34 78q8 -4 14 -1" stroke="#86bd9d" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${arrow(118, 128, 90, 14, '#c97f3e', 8)}
    ${shadow(160, 166, 34)}<path d="M126 130H194L188 164H132Z" fill="#a9b1b0"/><path d="M178 130H194L188 164H174Z" fill="#8a9493"/><ellipse cx="160" cy="130" rx="34" ry="8" fill="#6f7a7a"/><path d="M132 130l8 -9l9 3l7 -8l9 7l9 -5l6 8l8 4q-28 10 -56 0Z" fill="#7a5238"/><path d="M138 128l7 -4l3 5zM152 122l7 -3l4 6zM168 126l7 -4l5 6zM154 131l8 -3l4 5z" fill="#a87c52"/><path d="M168 122L190 84L198 88L178 126Z" fill="#d8b07e"/><path d="M190 84L198 88L195 94L187 89Z" fill="#b98a5c"/>
    ${arrow(218, 128, 90, 14, '#c97f3e', 8)}
    <path d="M228 60H308V67H228ZM230 60H237V170H230ZM299 60H306V170H299Z" fill="#6b4a35"/><path d="M246 76Q268 84 290 76Q296 82 288 92Q286 112 292 130Q296 140 288 144Q278 138 268 142Q258 138 248 144Q240 140 244 130Q250 112 248 92Q240 82 246 76Z" fill="#b87b45"/><path d="M290 76Q296 82 288 92Q286 112 292 130Q296 140 288 144Q280 140 276 140Q284 110 278 80Z" fill="#94602f"/><path d="M246 76L238 68M290 76L298 68M248 144L238 152M288 144L298 152" stroke="#e8d9b8" stroke-width="1.800"/><path d="M256 92Q254 112 257 130" stroke="#d29a63" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(54, 22, 'カシの き', null, null, 12.5)}${tag(158, 66, 'くだいた きの かわ', 158, 121, 11.5)}${tag(249, 34, 'なめした かわ＝タン', 268, 96, 11.5)}
    <rect y="184" width="320" height="52" fill="#b98f5c"/><g class="lb">${T(160, 205, 'どうぶつの かわを「なめす」＝タン', 13.5)}${T(160, 225, 'はだを ちゃいろに：1520ねんだいから', 13)}</g>`);

  {
    const book = (x, y, w, h, c, d) => `<path d="M${x} ${y - h}h${w}v${h}h${-w}z" fill="${c}"/><path d="M${x + w - 4} ${y - h}h4v${h}h-4z" fill="${d}"/><path d="M${x + 3} ${y - h + 8}h${w - 9}M${x + 3} ${y - 9}h${w - 9}" stroke="${WHITE}" stroke-width="2" opacity=".7"/>`;
    add('hyw-look', '320 250', 'いえの なかで「ひやけ」を さがす。まどぎわの カーテンの おもてと うら、ほんだなの ほんの せと、ほんと ほんの あいだに かくれて いた ところ。いろが ちがうかな？ みるだけに して、たかい ところの ほんを とりださない', `
      ${room(250, 176, '#f0dfca', '#cda677')}
      <rect x="16" y="26" width="92" height="118" fill="${WHITE}"/><rect x="21" y="31" width="82" height="108" fill="#bfe0ea"/>${shine(44, 58, 12)}<path d="M62 31V139M21 86H103" stroke="${WHITE}" stroke-width="4"/><rect x="6" y="16" width="124" height="6" rx="3" fill="#8a6449"/>
      <path d="M66 20H126Q122 90 130 164H70Q74 90 66 20Z" fill="#4f7fa8"/><path d="M78 20Q82 90 80 164H86Q88 90 85 20ZM98 20Q101 90 100 164H107Q107 90 105 20ZM118 20Q117 90 122 164H130Q122 90 126 20Z" fill="#3c6789"/>
      <path d="M69.500 78Q73 120 70 164H104Q90 124 69.500 78Z" fill="#c7d8e2"/><path d="M73 104Q78 130 78 164H84Q82 134 73 104Z" fill="#a9c0ce"/>
      <path d="M186 20H310V186H186Z" fill="#a87c52"/><path d="M193 27H303V72H193ZM193 80H303V122H193ZM193 130H303V178H193Z" fill="#7a5838"/>
      ${book(198, 72, 16, 36, '#7fa58f', '#5f8571')}${book(215, 72, 14, 32, '#8f83bf', '#7065a0')}${book(230, 72, 18, 38, '#d9a94a', '#b9862f')}
      <g transform="translate(284 50)">${no(0, 0)}</g>
      ${book(198, 122, 16, 34, '#e6bfb2', '#d3a596')}${book(215, 122, 16, 34, '#e6bfb2', '#d3a596')}${book(232, 122, 16, 34, '#e6bfb2', '#d3a596')}${book(280, 122, 16, 34, '#e6bfb2', '#d3a596')}
      ${book(198, 178, 18, 40, '#bdd0c2', '#a3baa9')}${book(217, 178, 15, 36, '#cfc7e0', '#b5abcc')}
      <path d="M242 142L252 139V180L242 184Z" fill="#e6bfb2"/><path d="M252 139L288 143V178L252 180Z" fill="${RED}"/><path d="M252 139L288 143V148L252 144Z" fill="#a34a38"/><path d="M262 154L280 155V162L262 162Z" fill="#fbe9c8"/>
      ${person(158, 206, 1.7, { top: '#e5b844', long: true, hair: '#6b4a35' })}
      ${tag(150, 44, 'おもて', 113, 60)}${tag(30, 162, 'うら', 88, 147)}${tag(155, 98, 'ほんの せ', 206, 104)}${tag(251, 200, 'かくれて いた ところ', 272, 170, 11.5)}
      <g class="lb">${T(160, 225, 'いろが ちがう？ よそう してから みよう', 13)}${T(172, 243, 'たかい ところの ほんは とりださない', 12.5)}</g><g transform="translate(46 238.500) scale(.85)">${no(0, 0)}</g>`);
  }


  // ========== SPF ==========
  {
    const beach = (id, x, s) => panel(id, x, 8, 151, 186, `<rect width="151" height="186" fill="#c4e2ec"/><rect y="92" width="151" height="30" fill="#7fb5cf"/><path d="M0 118Q76 108 151 118V186H0Z" fill="#ecd6a2"/>${s}`);
    const spot = c => `<ellipse cx="58" cy="15" rx="24" ry="8.500" fill="${c}"/>`;
    add('hys-spf-ratio', '320 232', 'SPFは、ひやけどめを ぬった ときに、ぬらない ときの なんばいの しがいせんで よくじつ かすかに あかく なるかを あらわす。SPF30なら 30ばいで やっと かすかに あかく なる', `
      ${bg(232, '#d9c39a')}
      ${beach('ratio1', 6, `${uv(75, 62, 0, 1)}${arm(10, 126, 1, spot('#efb5a2'))}`)}
      ${beach('ratio2', 163, `${[...Array(30)].map((_, i) => uv(12 + (i % 10) * 14, 32 + Math.floor(i / 10) * 21, 0, 1, UV, 2)).join('')}${arm(10, 126, 1, `<path d="M22 -5Q58 -7 92 1L90 6Q56 0 23 2Z" fill="${WHITE}"/>${spot('#efb5a2')}`)}`)}
      ${tag(82, 24, 'ぬらない', null, null, 13)}${tag(238, 24, 'SPF30を ぬる', null, null, 13)}
      ${tag(82, 104, '1の りょうで', null, null, 12.5)}${tag(238, 112, '30ばいの りょうで', null, null, 12.5)}
      <g class="lb">${T(82, 184, 'かすかに あかく なる', 12.5)}${T(238, 184, 'かすかに あかく なる', 12.5)}</g>
      ${T(160, 217, 'どちらも「かすかに あかく なる」まで', 13.5)}`);
  }

  add('hys-2mg', '320 226', 'SPFを はかる しけんでは、ひやけどめを はだ 1へいほうセンチあたり 2ミリグラム ぬる。たて10センチ よこ10センチなら 0.2グラム', `
    ${bg(226, '#d5e4e2')}<path d="M0 40H320" stroke="#c3d6d3" stroke-width="2"/><rect y="176" width="320" height="50" fill="#b9c9c8"/><rect y="176" width="320" height="5" fill="#e6eeed"/>
    <path d="M12 26Q12 14 24 14H148Q160 14 160 26V176H12Z" fill="${SKIN}"/><path d="M148 14Q160 14 160 26V176H146V26Q146 14 148 14Z" fill="#e2b48e"/>
    <rect x="34" y="42" width="104" height="104" fill="#f9e3cd"/><path d="${[...Array(11)].map((_, i) => `M${36 + i * 10} 44V144M36 ${44 + i * 10}H136`).join('')}" stroke="#cf9f77" stroke-width="1"/>
    <rect x="126" y="44" width="10" height="10" fill="${W}" stroke="#4f7fa8" stroke-width="1.800"/><circle cx="131" cy="49" r="2.600" fill="#cbdbe4"/>
    <path d="M36 34H136M36 30V38M136 30V38M26 44V144M22 44H30M22 144H30" stroke="${INK}" stroke-width="1.500"/>
    ${shadow(238, 190, 62)}<path d="M186 152H290L300 186H176Z" fill="#eef2f1"/><path d="M182 166H294L300 186H176Z" fill="#c5d0d0"/><rect x="194" y="142" width="88" height="9" rx="3" fill="#8fa3ad"/><rect x="194" y="142" width="88" height="3" rx="1.500" fill="#cfdadd"/><rect x="212" y="166" width="52" height="16" rx="3" fill="#3f4d4a"/>
    <path d="M206 134H270L262 143H214Z" fill="#bcdbe6"/><path d="M222 135Q222 126 232 126Q232 118 240 114Q242 122 248 126Q256 128 254 135Z" fill="${W}"/><path d="M240 114Q242 122 248 126Q256 128 254 135H244Q248 128 240 114Z" fill="#dfe7ea"/>
    <g class="lb">${T(238, 179, '0.2g', 13.5, '#cdeccb', 'middle', 700)}</g>
    ${tag(240, 49, '1cm²に 2mg', 132, 49, 14)}${tag(238, 98, 'ぜんぶで 0.2g', 238, 120, 13.5)}
    ${T(86, 165, '10cm × 10cm', 13.5)}${T(160, 209, 'しけんでは、この あつさで ぬる', 13.5)}`);

  add('hys-one-in-15', '320 220', 'SPF15は、はだに くる しがいせんを 15ぶんの1に する。15ぽんの しがいせんの うち、とおるのは 1ぽん', `
    ${bg(220, '#c4e2ec')}${sea(70, 40)}<path d="M0 104Q160 92 320 104V130H0Z" fill="#ecd6a2"/>
    ${[...Array(15)].map((_, i) => uv(20 + i * 20, 16, 0, 6, i === 7 ? '#6a45a8' : UV, 2.400)).join('')}
    <path d="M0 98Q160 88 320 98V118Q160 108 0 118Z" fill="${WHITE}"/><path d="M0 110Q160 100 320 110V118Q160 108 0 118Z" fill="#dfe8ea"/><path d="M0 98Q160 88 320 98V101Q160 91 0 101Z" fill="${W}"/>
    <path d="M0 160Q160 146 320 160V220H0Z" fill="${SKIN}"/><path d="M0 178Q160 164 320 178V220H0Z" fill="#eab7a0"/><path d="M0 118Q160 108 320 118V160Q160 146 0 160Z" fill="#f7ecd0"/>
    ${uv(160, 117, 0, 2, '#6a45a8', 3)}
    ${tag(52, 134, 'ひやけどめ', 74, 105)}${tag(272, 134, 'SPF15', 250, 105, 13)}${tag(30, 184, 'はだ', 60, 162)}
    ${T(160, 207, '15ぽんの うち、1ぽんだけ とおる', 14)}`);

  {
    const row = (y, n, p, c) => `${tube(20, y + 23, 0.52, '', '', c)}<g class="lb">${T(56, y + 5, `SPF${n}`, 12.5, '', 'middle', 700)}</g><rect x="80" y="${y - 14}" width="200" height="28" fill="${WHITE}"/><rect x="${80 + p * 2}" y="${y - 14}" width="${200 - p * 2}" height="28" fill="#e2705a"/><rect x="80" y="${y - 14}" width="${p * 2}" height="28" fill="#a893dc"/><rect x="80" y="${y - 14}" width="${p * 2}" height="6" fill="#c4b3ea"/><g class="lb">${T(178, y + 7, `やく ${p}％ ふせぐ`, 14)}</g><path d="M284 ${y - 14}H300Q306 ${y - 14} 306 ${y - 8}V${y + 8}Q306 ${y + 14} 300 ${y + 14}H284Z" fill="${SKIN}"/><path d="M298 ${y - 14}H300Q306 ${y - 14} 306 ${y - 8}V${y + 8}Q306 ${y + 14} 300 ${y + 14}H298Z" fill="#e2b48e"/>`;
    add('hys-percent', '320 256', 'SPF15は はだに とどく しがいせんを 15ぶんの1に して やく93％を ふせぐ。SPF30は やく97％、SPF50は やく98％。かずが おおきく なっても ふせぐ わりあいは あまり かわらない', `
      ${bg(256, '#c4e2ec')}<rect y="16" width="320" height="26" fill="#7fb5cf"/><path d="M0 40Q90 30 180 38T320 36V256H0Z" fill="#ecd6a2"/><path d="M0 218Q160 208 320 218V256H0Z" fill="#dfc58c"/>
      ${shadow(20, 87, 13)}${shadow(20, 147, 13)}${shadow(20, 207, 13)}
      ${row(64, 15, 93, ['#e9bd52', '#cf9b32', '#fbe3a0'])}${row(124, 30, 97, ['#e59a5a', '#c97f3e', '#f7cfa5'])}${row(184, 50, 98, ['#d9705c', '#b8513f', '#f0b3a4'])}
      ${tag(248, 24, 'はだに とどく ぶん', 273, 56, 11.5)}${tag(120, 24, 'ふせぐ ぶん', 126, 53, 11.5)}
      ${T(160, 241, 'ただしく ぬった ときの せつめい', 13.5)}`);
  }

  add('hys-50plus', '320 226', '50を こえる SPFは、まとめて「SPF50+」と かく。はかった ねの ばらつきを かんがえても 51いじょうと いえる とき', `
    ${bg(226, '#e7efe9')}<path d="M0 0H168V226H0Z" fill="#cfdfe0"/>${wood(166, 60)}<rect x="8" y="84" width="150" height="7" fill="#a87c52"/><rect x="8" y="89" width="150" height="3" fill="#80573a"/>
    ${tube(46, 84, 0.72, 'SPF', '60', ['#e9bd52', '#cf9b32', '#fbe3a0'], 13)}${tube(118, 84, 0.72, 'SPF', '80', ['#8fb8d6', '#6a98bd', '#cfe3ee'], 13)}
    ${shadow(82, 180, 24)}${tube(82, 180, 0.8, 'SPF', '100', ['#8fbfa3', '#5f9f7f', '#cde6d6'], 13.5)}
    ${arrow(198, 98, 120, 26, '#c97f3e', 8)}${arrow(198, 126, 65, 60, '#c97f3e', 8)}
    ${shadow(252, 182, 40)}${tube(252, 182, 1.52, 'SPF50+', '', ['#e2806a', '#c25d49', '#f5bfb2'], 16)}
    ${tag(250, 24, 'まとめて ひょうじ', null, null, 13)}
    ${T(160, 211, '50を こえたら「SPF50+」', 14)}`);

})();
