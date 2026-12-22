// 場面の図 その2：いえの もの・バナナ（「きほん」の図の描き直し）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;

  // バナナの株：葉の付け根が重なった「茎」、下へたれる花、上へそる実
  const leaf = (r, l, c = '#4f9a74', d = '#3d8260') => `<g transform="translate(150 92) rotate(${r})"><path d="M0 0C${l * 0.2} -24 ${l * 0.75} -24 ${l} 8C${l * 0.7} 10 ${l * 0.25} 12 0 0Z" fill="${c}"/><path d="M0 0C${l * 0.3} -8 ${l * 0.7} -8 ${l} 8C${l * 0.7} 10 ${l * 0.25} 12 0 0Z" fill="${d}"/></g>`;
  const hand = (x, y, n, s) => Array.from({ length: n }, (_, i) => `<path transform="translate(${x + i * 6.2 * s} ${y}) scale(${s})" d="M-3 9C-7 0 -5 -9 1 -14L4 -13C1 -6 2 1 5 8Z" fill="${i % 2 ? '#e5b844' : '#efc95f'}"/>`).join('') + `<path d="M${x - 4 * s} ${y + 9 * s}H${x + (n * 6.2 - 2) * s}" stroke="#9aa655" stroke-width="${3.4 * s}" stroke-linecap="round"/>`;
  add('banana-basics', '320 270', 'バナナの かぶ。きのように みえるけれど おおきな くさ。はなの くきは したへ たれ、みは うえへ そりかえる', `
    ${bg(270, '#dcebee')}${sun(38, 38)}${cloud(268, 32, 0.9)}
    <path d="M0 214Q80 196 160 208T320 202V270H0Z" fill="#a9c79a"/><path d="M0 232Q90 218 190 228T320 224V270H0Z" fill="#8fb583"/>
    ${leaf(-158, 96, '#3d8260', '#33704f')}${leaf(-24, 104, '#3d8260', '#33704f')}
    ${shadow(150, 240, 42)}
    <path d="M136 242C140 190 140 140 142 90H160C161 140 163 190 167 242Z" fill="#8fbf8a"/><path d="M152 90H160C161 140 163 190 167 242H155C157 190 155 140 152 90Z" fill="#72a673"/>
    <path d="M141 118Q152 128 160 112M140 158Q152 170 162 150M138 200Q152 212 165 192" stroke="#5c8f63" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${leaf(-118, 82)}${leaf(-62, 84)}${leaf(162, 84)}${leaf(8, 60)}
    <path d="M152 92C176 84 196 92 196 118V178" stroke="#72a673" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${hand(179, 116, 6, 1)}${hand(181, 138, 5, 0.95)}${hand(184, 158, 4, 0.9)}
    <path d="M196 176C186 186 186 202 196 212C206 202 206 186 196 176Z" fill="#8f5f8c"/><path d="M196 176C192 188 192 200 196 212C206 202 206 186 196 176Z" fill="#754a74"/>
    ${person(66, 244, 1, { top: '#6a98bd' })}
    ${tag(270, 100, 'みは うえへ', 211, 112)}${tag(264, 194, 'はな', 203, 194)}${tag(70, 172, 'はっぱの かさなり', 143, 180, 11.5)}
    ${T(170, 261, 'きに みえるけど、おおきな くさ', 13)}`);

  // 冷蔵庫：断面。中の熱を外へ運ぶ
  const wavy = (x, y, c, k = 1) => `<path d="M${x} ${y}q${5 * k} -7 ${10 * k} 0t${10 * k} 0t${10 * k} 0" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const milk = (x, y) => `<path d="M${x} ${y}v-18l3 -6h8l3 6v18z" fill="${WHITE}"/><path d="M${x} ${y - 13}h14v7h-14z" fill="#6a98bd"/><path d="M${x + 3} ${y - 24}h8v-3h-8z" fill="#6a98bd"/>`;
  const veg = (x, y) => `<circle cx="${x}" cy="${y - 7}" r="7" fill="#c9634e"/><path d="M${x} ${y - 14}l-3 -2M${x} ${y - 14}l3 -2" stroke="#2e8a63" stroke-width="2" stroke-linecap="round"/><path d="M${x + 12} ${y}c-5 -9 -1 -15 5 -15s10 6 5 15z" fill="#7fb58f"/>`;
  add('fridge-basics', '320 262', 'れいぞうこは、なかの ねつを そとへ はこぶ きかいと、そとの ねつを なかへ いれない あつい かべの はこの くみあわせ', `
    ${room(262, 222, '#f3e6d6')}${shadow(162, 242, 66)}
    <rect x="102" y="26" width="116" height="214" rx="12" fill="#7d99a6"/><rect x="106" y="30" width="108" height="206" rx="9" fill="#efdfae"/>
    ${[...Array(13)].map((_, i) => `<circle cx="112" cy="${44 + i * 14}" r="1.700" fill="#d9c27c"/><circle cx="208" cy="${44 + i * 14}" r="1.700" fill="#d9c27c"/>`).join('')}
    <rect x="118" y="42" width="84" height="146" rx="5" fill="#dff0f5"/><rect x="118" y="42" width="84" height="8" rx="4" fill="${WHITE}"/>
    <path d="M118 90H202M118 138H202" stroke="#a9c6d2" stroke-width="3"/>
    ${milk(128, 88)}<rect x="152" y="72" width="40" height="16" rx="3" fill="#e5b844"/><rect x="152" y="72" width="40" height="5" rx="2.500" fill="#f0cf73"/>
    ${veg(134, 136)}<path d="M172 136a13 13 0 0 1 24 0z" fill="#e09d62"/><path d="M168 134h32v3h-32z" fill="${WHITE}"/>
    <path d="M128 186h64l-4 -22h-56z" fill="#bcdbe6"/><path d="M140 176c6 -8 14 -8 20 0zM162 176c5 -8 13 -8 18 0z" fill="#7fb58f"/>
    <rect x="118" y="196" width="84" height="34" rx="5" fill="#5d6c75"/><circle cx="142" cy="213" r="11" fill="#c9634e"/><circle cx="139" cy="210" r="6" fill="#d98472"/>
    <path d="M160 206h34M160 213h34M160 220h34" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/>
    ${arrow(236, 213, 90, 12, '#c9634e', 8)}${wavy(244, 206, '#c9634e')}${wavy(244, 221, '#c9634e')}
    ${wavy(40, 92, '#e09d62')}${wavy(40, 108, '#e09d62')}<path d="M80 90v20" stroke="${WHITE}" stroke-width="10" stroke-linecap="round"/><path d="M75 94l11 12M86 94l-11 12" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>
    ${tag(268, 62, 'あつい かべ', 209, 76)}${tag(262, 176, 'ねつを だす')}${tag(52, 132, 'ねつを いれない', null, null, 11.5)}${tag(50, 206, 'ねつを はこぶ', 140, 213, 11.5)}`);

  // トイレの水の行き先：地面の断面
  add('toilet-basics', '320 250', 'トイレで ながした みずは、いえの そとの ます、みちの したの げすいどうかん、みずさいせいセンターを とおって、きれいに なって かわへ もどる', `
    ${bg(250, '#dcebee')}${cloud(150, 28, 0.8)}
    <rect y="124" width="320" height="126" fill="#c4a67c"/><path d="M0 124H320V131H0Z" fill="#8fb583"/><path d="M96 124H176V131H96Z" fill="#8d9ca4"/>
    ${[[24, 224], [70, 232], [120, 236], [200, 230], [292, 234], [150, 150], [232, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.500" fill="#b09165"/>`).join('')}
    <path d="M52 112V152H86V196H226V148H262" fill="none" stroke="#8fa3ad" stroke-width="19" stroke-linejoin="round"/><path d="M52 112V152H86V196H226V148H262" fill="none" stroke="#cfe3ea" stroke-width="13" stroke-linejoin="round"/>
    <path d="M52 112V155H86V199H226V151H262" fill="none" stroke="#a88a5c" stroke-width="6" stroke-linejoin="round"/>
    <rect x="74" y="126" width="24" height="34" rx="2" fill="#8d9ca4"/><rect x="78" y="124" width="16" height="4" rx="2" fill="#5d6c75"/><rect x="78" y="146" width="16" height="11" fill="#a88a5c"/>
    <rect x="12" y="62" width="74" height="62" fill="#f8efdc"/><path d="M4 64L49 30L94 64Z" fill="#c9634e"/><path d="M49 30L94 64H84L49 38Z" fill="#a84c39"/>
    <rect x="20" y="70" width="16" height="16" rx="2" fill="#a9cfe0"/><path d="M28 70v16M20 78h16" stroke="${WHITE}" stroke-width="2"/>
    <rect x="60" y="80" width="13" height="22" rx="3" fill="${WHITE}"/><path d="M38 100H64V105Q60 112 57 113L58 124H45L47 114Q39 109 38 100Z" fill="${WHITE}"/><rect x="36" y="97" width="27" height="5" rx="2.500" fill="#cfd9dc"/><path d="M66 102h7v14h-9z" fill="#e3e6e6"/>
    ${tree(122, 125, 0.95)}
    <rect x="188" y="76" width="78" height="50" fill="#e9e2d2"/><rect x="184" y="70" width="86" height="8" rx="2" fill="#4f7fa8"/><rect x="196" y="86" width="12" height="12" rx="1.500" fill="#a9cfe0"/><rect x="214" y="86" width="12" height="12" rx="1.500" fill="#a9cfe0"/><rect x="232" y="86" width="12" height="12" rx="1.500" fill="#a9cfe0"/>
    <path d="M190 128H266V166H190Z" fill="#7d8d96"/><path d="M195 134H225V161H195Z" fill="#a98e63"/><path d="M231 134H261V161H231Z" fill="#8dc3dc"/><path d="M231 136q7 -4 15 0t15 0" stroke="${WHITE}" stroke-width="2" fill="none"/>${[[203, 148], [212, 142], [217, 153]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${WHITE}" opacity=".7"/>`).join('')}
    <path d="M262 142H284V136" stroke="#8fa3ad" stroke-width="12" fill="none"/><path d="M262 142H284V134" stroke="#8dc3dc" stroke-width="7" fill="none"/>
    <path d="M274 124H320V158Q298 162 280 146Z" fill="#6a98bd"/><path d="M284 131q8 -4 16 0t20 0M290 141q8 -4 16 0t14 0" stroke="#cde2e8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    ${arrow(150, 178, 90, 18, '#fffdf8', 6)}
    ${tag(86, 183, 'ます', 86, 153)}${tag(156, 224, 'げすいどうかん', 156, 201)}${tag(226, 52, 'みずさいせいセンター')}${tag(294, 184, 'かわ', 300, 150)}${T(49, 22, 'いえ', 13)}`);

  // かさ：ひらいたかさの各部。人がさしている
  add('umbrella-basics', '320 262', 'ひらいた かさを よこから みた え。てっぺんの いしづき、ぬの、ほねの さきの つゆさき、まんなかの なかぼう、したの てもと', `
    ${bg(262, '#cfdde3')}${cloud(56, 30, 1.200, '#a9b9c4')}${cloud(272, 34, 1.100, '#a9b9c4')}${cloud(166, 14, 1, '#bccad2')}
    ${[[22, 74], [48, 104], [30, 146], [70, 62], [292, 80], [270, 62], [300, 132], [276, 196], [40, 204], [120, 40], [208, 42], [290, 224]].map(([x, y]) => drop(x, y, 3, 12, '#7fabc9')).join('')}
    <rect y="236" width="320" height="26" fill="#8d9ca4"/><ellipse cx="96" cy="250" rx="42" ry="6" fill="#a9c6d6"/><ellipse cx="250" cy="248" rx="34" ry="5" fill="#a9c6d6"/>
    <path d="M160 70C108 74 70 104 62 142Q78 130 95 142Q111 130 128 142Q144 131 160 142Q176 131 192 142Q209 130 225 142Q242 130 258 142C250 104 212 74 160 70Z" fill="#c9634e"/>
    <path d="M160 70C132 78 100 106 95 142Q111 130 128 142C130 112 142 84 160 70ZM160 70C178 84 190 112 192 142Q209 130 225 142C220 106 188 78 160 70Z" fill="#d98472"/>
    <path d="M95 142C100 106 132 78 160 70C142 84 130 112 128 142M192 142C190 112 178 84 160 70C188 78 220 106 225 142M160 70V140" stroke="#a84c39" stroke-width="1.600" fill="none"/>
    <path d="M160 72V58" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/>
    ${[62, 95, 128, 192, 225, 258].map(x => `<circle cx="${x}" cy="143" r="3" fill="#fffdf8"/>`).join('')}
    ${shadow(142, 244, 26)}
    ${person(140, 246, 1.850, { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M160 140V214" stroke="#5d6c75" stroke-width="4"/><path d="M160 200V222Q160 232 169 232T178 224" stroke="#8a6449" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M150 208L157 211" stroke="#e5b844" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="211" r="4.500" fill="#f3cfae"/>
    ${tag(228, 58, 'いしづき', 162, 60)}${tag(268, 100, 'ぬの', 226, 112)}${tag(44, 172, 'つゆさき', 62, 145)}${tag(238, 176, 'なかぼう', 161, 176)}${tag(232, 224, 'てもと', 176, 228)}`);

  // グランドピアノを上から
  add('piano-basics', '320 262', 'グランドピアノを うえから のぞくと、きんいろの てつの わくと たくさんの げんが みえる', `
    ${bg(262, '#e2c9a4')}${[...Array(6)].map((_, i) => `<path d="M0 ${22 + i * 44}H320M${40 + (i % 2) * 90} ${22 + i * 44}v44M${220 + (i % 2) * 50} ${22 + i * 44}v44" stroke="#d3b58b" stroke-width="1.500"/>`).join('')}
    <path d="M66 224V32Q66 14 90 14C124 14 132 34 134 62C138 104 176 108 204 122C228 134 236 150 236 172V224Z" transform="translate(5 6)" fill="#2a2924" opacity=".18"/>
    <path d="M66 224V32Q66 14 90 14C124 14 132 34 134 62C138 104 176 108 204 122C228 134 236 150 236 172V224Z" fill="#2f3336"/>
    <path d="M74 190V34Q75 22 90 22C117 22 124 38 126 62C130 111 172 116 200 129C222 140 228 152 228 172V190Z" fill="#c98f4c"/>
    <path d="M78 186V36Q79 27 90 27C112 27 119 40 121 62C126 115 170 121 198 134C218 143 223 154 223 172V186Z" fill="#e8c25c"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(i => { const x = 86 + i * 6.900, y = [34, 34, 36, 42, 54, 78, 96, 106, 113, 118, 122, 125, 128, 132, 135, 139, 144, 149, 156, 164][i]; return `<path d="M${x} 184V${y}" stroke="${i < 5 ? '#b5733a' : '#f7f1df'}" stroke-width="${i < 5 ? 2.200 : 1.300}"/>`; }).join('')}
    <path d="M78 110L121 78M78 150L166 122M118 186L150 116M168 186L186 130" stroke="#c99a35" stroke-width="5"/><path d="M78 172H223" stroke="#8a2f2a" stroke-width="5"/>
    <rect x="70" y="190" width="162" height="9" fill="#3f4448"/>
    <rect x="72" y="199" width="158" height="24" fill="${WHITE}"/>${[...Array(22)].map((_, i) => `<path d="M${79.200 + i * 7.180} 199V223" stroke="#c4c2b8" stroke-width="1"/>`).join('')}${[...Array(22)].map((_, i) => ([0, 1, 3, 4, 5].includes(i % 7) ? `<rect x="${77.200 + i * 7.180}" y="199" width="4.200" height="14" rx="1" fill="#2f3336"/>` : '')).join('')}
    <rect x="112" y="238" width="78" height="22" rx="5" fill="#2f3336"/><rect x="116" y="241" width="70" height="16" rx="4" fill="#5d5049"/>
    ${tag(212, 44, 'たくさんの げん', 111, 64)}${tag(258, 92, 'てつの わく', 172, 126)}${tag(276, 212, 'けんばん', 222, 214)}`);

  // えんぴつ：木のじくと芯。紙に黒い粉が残る
  add('pencil-basics', '320 236', 'えんぴつは、くろいしんと、それをくるむきのじくのふたつでできている。かみにかくと、しんがくだけてくろいこながかみにのこる', `
    ${bg(236, '#d9b98f')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#cba87a" stroke-width="2"/>
    <path d="M26 88L286 74L298 214L38 228Z" fill="#2a2924" opacity=".12"/><path d="M22 82L282 68L294 208L34 222Z" fill="${WHITE}"/>
    <path d="M60 176C78 140 92 142 90 166S106 190 120 160S146 148 142 170S156 184 168 168" stroke="#4a4844" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${[[158, 178], [174, 178], [180, 171], [150, 186], [166, 187], [136, 184]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.300 + (i % 3) * 0.500}" fill="#4a4844"/>`).join('')}
    <path d="M176 176L306 66" stroke="#2a2924" stroke-width="22" opacity=".12"/>
    <g transform="translate(169 167) rotate(-42)"><path d="M0 0L38 -15H190V15H38Z" fill="#e8c9a0"/><path d="M0 0L38 5V15Z" fill="#d3ab7a"/><path d="M0 0L11 -4.400Q13 0 11 4.400Z" fill="#33322e"/>
    <path d="M38 -15Q31 -10 38 -5Q30 0 38 5Q31 10 38 15H190V-15Z" fill="#6a98bd"/><path d="M38 -15Q31 -10 38 -5H190V-15Z" fill="#8fb6d3"/><path d="M38 5Q31 10 38 15H190V5Z" fill="#4f7fa8"/></g>
    ${tag(84, 38, 'くろい しん', 172, 163)}${tag(190, 32, 'きの じく', 236, 104)}${T(150, 212, 'くろい こなが かみに のこる', 13)}`);

  // 電子レンジ
  add('microwave-basics', '320 236', 'でんきがマグネトロンでマイクロはになり、どうはかんをとおってきんぞくのはこにはいり、たべものにあたる', `
    ${room(236, 196, '#dfe9dc', '#c9a27c')}
    <rect x="24" y="44" width="272" height="150" rx="12" fill="#5d6c75"/><rect x="30" y="50" width="260" height="138" rx="8" fill="#e9e4d8"/>
    <rect x="36" y="196" width="26" height="6" rx="2" fill="#3f4a50"/><rect x="258" y="196" width="26" height="6" rx="2" fill="#3f4a50"/>
    <rect x="116" y="60" width="164" height="118" rx="6" fill="#8fa3ad"/><rect x="122" y="66" width="152" height="106" rx="3" fill="#f7e8c4"/><path d="M122 66H274V78H122Z" fill="#fff6d8"/>
    <path d="M66 72H122V88H86V112H66Z" fill="#a9b9c0"/><path d="M71 77H122V83H81V112H71Z" fill="#e6d9f0"/>
    <rect x="50" y="110" width="52" height="46" rx="5" fill="#c9634e"/>${[0, 1, 2, 3].map(i => `<rect x="44" y="${115 + i * 10}" width="64" height="5" rx="2" fill="${i % 2 ? '#a84c39' : '#d98472'}"/>`).join('')}
    <path d="M40 174V146H50" stroke="#e5b844" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 160L36 172H42L38 184L52 168H45L49 160Z" fill="#e5b844"/>
    ${[[130, 86, 8], [136, 108, 14], [220, 84, 100]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q5 -9 10 0t10 0t10 0t10 0" stroke="#8f83bf" stroke-width="3.200" fill="none" stroke-linecap="round"/>`).join('')}
    <ellipse cx="198" cy="164" rx="58" ry="6" fill="#cde2e8"/><path d="M160 142H236Q234 162 216 162H180Q162 162 160 142Z" fill="#6a98bd"/><path d="M160 142H236L235 148H161Z" fill="#4f7fa8"/><path d="M164 142C166 122 184 116 198 116S230 122 232 142Z" fill="${WHITE}"/><circle cx="198" cy="121" r="5" fill="#c9634e"/>
    <path d="M182 110q-4 -6 0 -11M214 110q4 -6 0 -11" stroke="#d9c4a2" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(72, 28, 'どうはかん', 96, 80)}${tag(228, 28, 'きんぞくの はこ', 236, 63)}${tag(82, 216, 'マグネトロン', 78, 154)}${tag(216, 216, 'でんぱが たべものに あたる', null, null, 11.5)}`);

  // エアコン：室内機と室外機がくだでつながる
  add('air-conditioner-basics', '320 250', 'エアコンは、かべのたかいところのしつないきと、そとのしつがいきでひとくみ。かべのあなをとおるくだでつながっている', `
    ${bg(250, '#f3e6d6')}<rect x="190" width="130" height="250" fill="#cfe3ea"/>${cloud(272, 40, 0.9)}<rect x="190" y="214" width="130" height="36" fill="#8fb583"/>
    <rect y="214" width="176" height="36" fill="#d8bd97"/><rect y="210" width="176" height="5" fill="${WHITE}"/><rect x="176" width="16" height="250" fill="#a98e6c"/><rect x="190" width="5" height="250" fill="#c4ab86"/>
    <path d="M176 74h19v13h-19z" fill="#f3e6d6"/>
    <path d="M150 80H212V160H228" stroke="${WHITE}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M150 78H214V158H228" stroke="#6a98bd" stroke-width="3.400" fill="none" stroke-linejoin="round"/><path d="M150 83H209V164H228" stroke="#c9634e" stroke-width="3.400" fill="none" stroke-linejoin="round"/>
    <rect x="46" y="54" width="112" height="38" rx="9" fill="${WHITE}"/><path d="M46 78H158V83Q158 92 149 92H55Q46 92 46 83Z" fill="#dfe6e8"/><rect x="58" y="82" width="88" height="5" rx="2.500" fill="#5d6c75"/><circle cx="148" cy="64" r="2.200" fill="#5f9f7f"/>
    ${[[68, 4], [96, 0], [124, -4]].map(([x, d]) => `<path d="M${x} 98q${-6 + d} 10 ${d} 20t${d} 20" stroke="#8dc3dc" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <rect x="24" y="190" width="96" height="16" rx="6" fill="#4f9a74"/>${person(56, 206, 1.250, { top: '#e09d62', legs: false })}${person(90, 206, 1, { top: '#c9634e', long: true, legs: false })}<path d="M16 196Q16 184 26 184V206H118V184Q128 184 128 196V222H16Z" fill="#5f9f7f"/><path d="M26 204H118V214H26Z" fill="#7fb58f"/>
    <rect x="232" y="206" width="10" height="9" fill="#5d6c75"/><rect x="290" y="206" width="10" height="9" fill="#5d6c75"/><rect x="224" y="138" width="86" height="70" rx="5" fill="#f1eee4"/><rect x="298" y="138" width="12" height="70" rx="5" fill="#d8d3c4"/>
    <circle cx="262" cy="173" r="28" fill="#5d6c75"/><circle cx="262" cy="173" r="25" fill="#8fa3ad"/>${[0, 120, 240].map(r => `<path transform="rotate(${r} 262 173)" d="M262 173C254 162 256 152 264 150C274 154 272 166 262 173Z" fill="#e3e6e6"/>`).join('')}<circle cx="262" cy="173" r="4.500" fill="#5d6c75"/><path d="M237 161H287M237 173H287M237 185H287" stroke="#5d6c75" stroke-width="1.200"/>
    ${tag(72, 28, 'しつないき', 84, 62)}${tag(260, 118, 'しつがいき', 272, 142)}${tag(254, 76, 'くだ', 213, 100)}${tag(140, 152, 'かべの あな', 184, 82, 11.5)}${T(88, 240, 'へやの なか', 13)}${T(256, 240, 'そと', 13)}`);
})();
