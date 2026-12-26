// 場面の図：ほしの ことば・ほしの いろ・にじの ひかり
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const RED = '#d9705c', GOLD = '#ecd27a', PALE = '#f7f5ec', BLUE = '#a9c6ee', ORG = '#dc9a5c', PAPER = '#f7edd3';
  const lb = s => `<g class="lb">${s}</g>`;
  // よぞら（上から下へ明るくなる）と小さな星
  const night = (n, h, pts = [], a = '#232a4f', b = '#524f86') => `<defs><linearGradient id="${n}-sky" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${n}-sky)"/><path d="${pts.map(([x, y]) => `M${x} ${y}h.01`).join('')}" stroke="#fbf4dc" stroke-width="2.4" stroke-linecap="round"/>`;
  const star = (x, y, r, c = GOLD, o = 0.25) => `<circle cx="${x}" cy="${y}" r="${r * 1.15}" fill="${c}" opacity="${o}"/><path transform="translate(${x} ${y}) scale(${r / 10})" d="M0 -10Q1.500 -1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500 -10 0Q-1.500 -1.500 0 -10Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${(r * 0.26).toFixed(1)}" fill="${WHITE}"/>`;
  // まるく大きくみた星：ふつう・かげ・てり
  const DK = { [RED]: '#b84f42', [GOLD]: '#cfae52', [PALE]: '#d3d9e6', [BLUE]: '#7ea6dc', '#e8b85a': '#c9923c' };
  const orb = (x, y, r, c, halo = 1.7) => `<circle cx="${x}" cy="${y}" r="${(r * halo).toFixed(1)}" fill="${c}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${(r * (1 + (halo - 1) / 2)).toFixed(1)}" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path transform="translate(${x} ${y}) scale(${r / 10})" d="M7 -7.140A10 10 0 1 1 -7.140 7C1 8 7 1 7 -7.140Z" fill="${DK[c]}"/><ellipse transform="translate(${x} ${y}) scale(${r / 10}) rotate(-40)" cx="0" cy="-6" rx="3" ry="1.500" fill="${WHITE}" opacity=".75"/>`;
  const hill = (h, y, a = '#2f5a50', b = '#274a44') => `<path d="M0 ${y}Q80 ${y - 14} 170 ${y}T320 ${y - 6}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 16}Q120 ${y + 2} 320 ${y + 14}V${h}H0Z" fill="${b}"/>`;
  // 2だんの名札
  const two = (x, y, a, b, w = 90, s = 13) => lb(`<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="37" rx="10" fill="${WHITE}"/>${T(x, y - 3, a, s, '', 'middle', 700)}${T(x, y + 13, b, 11.5, '#6b6458')}`);
  // たてがき
  const V = (x, y, s, z = 12, c = INK, w = '') => [...s].map((k, i) => 'ゅょっゃ'.includes(k) ? T(x + 1.5, y + i * (z + 0.5) - 1.5, k, z, c, 'middle', w) : T(x, y + i * (z + 0.5), k, z, c, 'middle', w)).join('');
  // いとで とじた ふるい 本（右とじ）
  const wahon = (x, y, w, h, c, d, l) => `<path d="M${x + 5} ${y + 4}h${w}v${h}h-${w}z" fill="#2a2924" opacity=".16"/><path d="M${x + 3} ${y + 3}h${w}v${h}h-${w}z" fill="#e3d3ae"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.500" fill="${c}"/><rect x="${x + w - 11}" y="${y}" width="11" height="${h}" fill="${d}"/><path d="M${x} ${y}h${w}v4h-${w}z" fill="${l}" opacity=".6"/><path d="M${x + w - 9} ${y + 2}V${y + h - 2}${[0.1, 0.37, 0.63, 0.9].map(k => `M${x + w - 9} ${(y + h * k).toFixed(1)}h9`).join('')}" stroke="${PAPER}" stroke-width="1.400"/>`;
  // ひらいた 本。まんなかが (x)
  const open = (x, y, w, h) => `<path d="M${x - w - 3} ${y + 3}h${w * 2 + 6}v${h + 2}h-${w * 2 + 6}z" fill="#7a5236"/><path d="M${x} ${y + 4}Q${x - w / 2} ${y - 4} ${x - w} ${y}V${y + h}Q${x - w / 2} ${y + h - 4} ${x} ${y + h + 3}Z" fill="${PAPER}"/><path d="M${x} ${y + 4}Q${x + w / 2} ${y - 4} ${x + w} ${y}V${y + h}Q${x + w / 2} ${y + h - 4} ${x} ${y + h + 3}Z" fill="#fbf4e0"/><path d="M${x} ${y + 4}Q${x - 8} ${y} ${x - 13} ${y - 1}V${y + h - 1}Q${x - 6} ${y + h} ${x} ${y + h + 3}Z" fill="#d9c79f" opacity=".6"/>`;
  const aster = (x, y, r, w, c = INK) => `<path transform="translate(${x} ${y})" d="${[0, 60, 120].map(a => { const X = (r * Math.sin(a * Math.PI / 180)).toFixed(1), Y = (r * Math.cos(a * Math.PI / 180)).toFixed(1); return `M${X} ${-Y}L${-X} ${Y}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const five = (x, y, r, c = '#e5b844') => `<path transform="translate(${x} ${y})" d="M${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; return `${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; }).join('L')}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
  const up = (side = 1, c = '#c9634e') => `<path d="M${-6 * side} -21.500L${-8.6 * side} -13.500M${6 * side} -21.500L${13 * side} -29" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${-8.9 * side}" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="${14 * side}" cy="-30" r="1.900" fill="#f3cfae"/>`;
  // ふきだし
  const say = (x, y, s, w = 74, z = 13) => lb(`<path d="M${x - 5} ${y + 10}L${x} ${y + 20}L${x + 6} ${y + 10}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="11" fill="${WHITE}"/>${T(x, y + z * 0.36, s, z, '', 'middle', 700)}`);
  // ちゅういの 2ぎょう
  const care = (y, a, b) => lb(`<rect x="10" y="${y}" width="300" height="42" rx="10" fill="#fbe3c8"/><path d="M29 ${y + 10}l11 20H18Z" fill="#e5b844" stroke="#e5b844" stroke-width="3" stroke-linejoin="round"/><path d="M29 ${y + 16}v7M29 ${y + 27.5}v.01" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>${T(178, y + 17, a, 11.5)}${T(178, y + 34, b, 11.5)}`);

  // ---------- ほしの ことば ----------
  add('stw-kousei-old', '320 224', '「こうせい」は ちゅうごくの ふるい ほん「しゅんじゅう さでん」にも でて くる ことば。にほんの れいで じしょが いちばん ふるく あげるのは、1777ねんの「かんれいひげん」の「ほしは こうせいを いうなり」', `
    <rect width="160" height="224" fill="#e6d3ba"/><rect x="160" width="160" height="224" fill="#dfe3d2"/>
    <circle cx="40" cy="70" r="31" fill="#8a4a3a"/><circle cx="40" cy="70" r="26" fill="#cfe0dc"/><path d="M30 94V50M46 95V46" stroke="#5f9f7f" stroke-width="3.500"/><path d="M30 62q-9 0 -12 8q9 0 12 -8M46 58q10 0 12 9q-9 -1 -12 -9M30 78q8 -1 11 6q-8 1 -11 -6M46 78q9 -2 13 5q-9 2 -13 -5" fill="#4d8a6c"/>
    <rect x="262" y="22" width="52" height="112" fill="#8a6449"/><path d="M266 26h20v24h-20zM290 26h20v24h-20zM266 54h20v24h-20zM290 54h20v24h-20zM266 82h20v24h-20zM290 82h20v24h-20zM266 110h20v24h-20zM290 110h20v24h-20z" fill="#fbf4e0"/>
    <rect y="150" width="320" height="74" fill="#a9774f"/><rect y="150" width="320" height="6" fill="#c4946a"/><path d="M0 186H320" stroke="#956642" stroke-width="1.500"/>
    ${shadow(112, 160, 44)}${shadow(212, 160, 44)}
    ${wahon(74, 30, 70, 126, '#8a4a3a', '#743c30', '#a8614e')}<rect x="82" y="40" width="42" height="104" rx="2" fill="${PAPER}"/>
    ${lb(V(112, 57, 'しゅんじゅう', 13) + V(93, 57, 'さでん', 13))}
    ${wahon(176, 30, 70, 126, '#4d6a8c', '#3d5674', '#6c8aab')}<rect x="184" y="40" width="42" height="104" rx="2" fill="${PAPER}"/>
    ${lb(V(214, 57, 'かんれい', 13) + V(195, 57, 'ひげん', 13))}
    <path d="M20 158h34l-4 9H24Z" fill="#4a4f52"/><ellipse cx="37" cy="158" rx="13" ry="2.500" fill="#2f3336"/><path d="M8 140L30 156" stroke="#b0835a" stroke-width="3.500" stroke-linecap="round"/>
    ${tag(92, 176, 'ちゅうごく', null, null, 13)}${tag(222, 176, 'にほん 1777ねん', null, null, 13)}
    ${tag(211, 204, '「ほしは こうせいを いうなり」', null, null, 11.5)}`);

  add('stw-wakusei', '320 246', 'わくせいは、そらで せいざの あいだを いったり きたり する うごきから、ちゅうごくでは「こうせい」、にほんでは「わくせい」と よばれた。えいごの プラネットも、ギリシャごの プラネタイ（さまよう ひと）から', `
    ${night('stw-wakusei', 246, [[20, 90], [86, 18], [142, 24], [198, 14], [302, 24], [262, 142], [140, 150], [306, 128]])}
    <path d="M38 44L82 62L112 38L150 58M196 38L236 56L276 42L292 78L250 84L236 56" stroke="#aab4dc" stroke-width="1.200" opacity=".7" fill="none"/>
    ${[[38, 44], [82, 62], [112, 38], [150, 58], [196, 38], [236, 56], [276, 42], [292, 78], [250, 84]].map(([x, y]) => star(x, y, 6, '#dfe6fb')).join('')}
    <path d="M16 120C70 112 130 106 176 106C222 106 214 78 180 82C146 86 158 118 206 118C240 118 256 114 274 110" fill="none" stroke="#f0b27a" stroke-width="2.600" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M110 104l9 5l-8 6zM190 77l-9 5l8 6z" fill="#f0b27a"/>
    ${star(290, 107, 15, '#f3c58a', 0.3)}
    ${hill(246, 176)}
    ${person(48, 190, 1.05, { arm: up(1), top: '#c9634e', long: true })}
    ${tag(150, 146, 'いったり きたり', 170, 107, 13, '#f3e2b0')}
    ${two(58, 220, 'わくせい', 'にほん')}${two(160, 220, 'こうせい', 'ちゅうごく')}${two(262, 220, 'プラネット', 'えいご')}`);

  add('stw-motoki', '320 250', '「わくせい」という やくごが はじめて でて くるのは、ながさきの つうやく もときよしながが やくした ほん。こくりつこっかいとしょかんが きろくする うつしは かんせい5ねん（1793ねん）。1805ねんの「おらんだつうはく」には「オランダ これを わくせいと なづく」と ある', `
    ${room(250, 112, '#eadcc0', '#c9bd8a')}
    <rect x="22" y="14" width="150" height="70" fill="#8a6449"/><rect x="27" y="19" width="140" height="60" fill="#cfe3ea"/><path d="M27 60h140v19h-140z" fill="#7faec4"/><path d="M27 60V50Q50 38 74 60ZM132 60Q150 44 167 52V60Z" fill="#7fa487"/>
    <path d="M82 60h36l-5 10H88Z" fill="#7a4a34"/><path d="M92 60V28M106 60V31" stroke="#6b4a35" stroke-width="1.800"/><path d="M84 33h16l2 11H82ZM84 47h17l2 9H82ZM103 36h12l2 9h-14ZM103 48h13l1 8h-14Z" fill="${WHITE}"/><path d="M92 25h9v5h-9z" fill="${RED}"/>
    ${person(236, 142, 2.05, { top: '#5a6f86', bottom: '#5a6f86', hair: '#3f3a36' })}
    <path d="M230 58Q236 47 242 58Z" fill="#3f3a36"/><path d="M228 93L236 106L244 93" stroke="${PAPER}" stroke-width="3" fill="none"/>
    <rect x="6" y="128" width="308" height="82" rx="3" fill="#9a6a44"/><rect x="6" y="128" width="308" height="6" fill="#b98a60"/><path d="M14 210h14v14h-14zM292 210h14v14h-14z" fill="#7a5236"/>
    ${open(82, 116, 58, 86)}
    ${lb(V(129, 134, 'てんち', 12) + V(113, 134, 'にきゅう', 12) + V(97, 134, 'ようほうき', 12))}
    ${lb(V(55, 138, 'わくせい', 16, '#b8503c', 700))}
    ${open(236, 124, 56, 78)}
    ${lb(V(276, 142, 'おらんだ', 12) + V(256, 142, 'つうはく', 12) + V(222, 142, 'わくせいと', 12, '#b8503c', 700) + V(200, 142, 'なづく', 12))}
    ${tag(82, 233, '1793ねんの うつし', null, null, 13)}${tag(238, 233, '1805ねん', null, null, 13)}
    ${tag(237, 26, 'もときよしなが', 236, 56, 13)}`);

  // うすい ざっし
  const mag = (x, y, c, d, a, b) => `<g transform="translate(${x} ${y})"><path d="M3 3h60v46H3z" fill="#2a2924" opacity=".2"/><rect width="60" height="46" rx="2" fill="${c}"/><path d="M0 0h5v46H0z" fill="${d}"/></g>${lb(b ? T(x + 32.5, y + 20, a, 11.5, WHITE) + T(x + 32.5, y + 36, b, 11.5, WHITE) : T(x + 32.5, y + 28, a, 12, WHITE))}`;
  add('stw-yusei', '320 262', 'よびなを くらべる。わくせい：とうきょうていこくだいがく・とうきょうてんもんだい、ざっし「てんもんげっぽう」。ゆうせい：きょうとの やまもといっせいが ひきいた ざっし「てんかい」（1920ねんから）。こうせい：ちゅうごく', `
    ${night('stw-yusei', 262, [[24, 40], [70, 18], [110, 60], [214, 22], [262, 60], [300, 24], [40, 82], [286, 88]])}
    ${orb(160, 44, 19, '#e8b85a')}<path d="M142.500 39Q160 44 177.500 39M143 51Q160 56 177 51" stroke="#c07f42" stroke-width="2.600" fill="none"/>
    ${[[56, 100, 143, 60], [160, 95, 160, 70], [264, 100, 177, 60]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#f3e2b0" stroke-width="1.500" stroke-dasharray="3 5"/>`).join('')}
    ${hill(262, 176)}
    ${person(34, 206, 1.35, { top: '#6a98bd' })}${person(138, 206, 1.35, { top: '#dc9a5c', hair: '#3f3a36' })}${person(264, 206, 1.35, { top: '#8c979b', bottom: '#5a5f70' })}
    ${mag(52, 160, '#4f7fa8', '#3d668a', 'てんもん', 'げっぽう')}${mag(156, 160, '#b8733c', '#96592b', 'てんかい')}
    ${say(48, 124, 'わくせい')}${say(152, 124, 'ゆうせい')}${say(264, 124, 'こうせい', 86)}
    ${tag(56, 224, 'とうきょう', null, null, 13)}${tag(160, 224, 'きょうと', null, null, 13)}${tag(264, 224, 'ちゅうごく', null, null, 13)}
    ${lb(T(160, 252, 'おなじ ほしに 3つの よびな', 13, WHITE))}`);

  add('stw-tokyo-kyoto', '320 250', '1941ねんごろの ざっし「てんかい」の きじは、とうきょうの ながれの ひとは「わくせい」、きょうとの ながれの ひとは「ゆうせい」を つかった と かいて いる。1940ねんの おわりに、てんもんの ようごを そろえる いいんかいが できた', `
    ${bg(250, '#86b4cb')}
    <path d="M0 176Q20 168 44 172Q58 164 62 178Q58 200 78 214Q98 210 104 190Q112 180 118 168Q126 164 130 178Q150 180 184 186Q200 172 212 164Q222 172 224 188Q234 184 234 170Q246 166 254 170Q258 156 266 154Q274 160 270 172Q262 184 268 194Q286 190 296 172Q304 150 320 138V0H0Z" fill="#6f9f78" transform="translate(0 5)"/>
    <path d="M0 176Q20 168 44 172Q58 164 62 178Q58 200 78 214Q98 210 104 190Q112 180 118 168Q126 164 130 178Q150 180 184 186Q200 172 212 164Q222 172 224 188Q234 184 234 170Q246 166 254 170Q258 156 266 154Q274 160 270 172Q262 184 268 194Q286 190 296 172Q304 150 320 138V0H0Z" fill="#a9c99a"/>
    <path d="M0 0H320V34Q240 52 170 40T0 48Z" fill="#cfe3ea"/>
    ${[[128, 66, 1], [158, 78, 1.2], [186, 64, 1], [150, 104, 0.8], [30, 74, 0.8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-24 18L0 -14L24 18Z" fill="#7fae86"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 -14L24 18H4Z" fill="#689671"/>`).join('')}
    <g transform="translate(-18 0)"><path d="M176 154Q196 144 202 122H214Q220 144 240 154Z" fill="#7d93b5"/><path d="M214 122Q220 144 240 154H212Q214 140 209 122Z" fill="#687ea1"/><path d="M200.500 128L202 122H214L215.500 128L211 134L207 129L203 134Z" fill="${WHITE}"/></g>
    <path d="M112 112Q120 118 114 130Q108 142 103 140Q104 126 112 112Z" fill="#86b4cb"/>
    <g transform="translate(0 -16)">${shadow(80, 160, 20)}
    ${[0, 1, 2, 3, 4].map(i => { const y = 152 - i * 12, w = 17 - i * 1.6; return `<rect x="${80 - w * 0.55}" y="${y - 2}" width="${w * 1.1}" height="9" fill="#a8614e"/><path d="M${80 - w} ${y}Q${80 - w * 0.6} ${y - 1} ${80 - w * 0.5} ${y - 5}H${80 + w * 0.5}Q${80 + w * 0.6} ${y - 1} ${80 + w} ${y}Z" fill="#5a5f66"/>`; }).join('')}<path d="M80 99V86" stroke="#c9a04a" stroke-width="2"/></g>
    <g transform="translate(0 -20)">${shadow(266, 150, 24)}<rect x="247" y="124" width="38" height="25" fill="#f3e6d6"/><rect x="272" y="124" width="13" height="25" fill="#d9c8b2"/><path d="M247 124A19 19 0 0 1 285 124Z" fill="#8fa3ad"/><path d="M273 106.500A19 19 0 0 1 285 124H275Z" fill="#74888f"/><path d="M256 108L262 105V124H254Z" fill="#3a4a5e"/><rect x="262" y="135" width="8" height="14" fill="#8a6449"/></g>
    ${say(80, 46, 'ゆうせい', 80, 14)}${say(266, 58, 'わくせい', 80, 14)}
    ${tag(80, 160, 'きょうと', null, null, 13)}${tag(272, 146, 'とうきょう', null, null, 13)}
    ${tag(160, 232, '1940ねん ことばを そろえる いいんかい', null, null, 12)}`);

  add('stw-today', '320 224', 'くにの「がくじゅつ ようごしゅう てんもんがくへん」は 1974ねんに でて、いまの さいしんばんは 1994ねんの かいていばん。いまの がっこうや てんもんがくでは「わくせい」を つかう', `
    ${room(224, 176, '#f0e4cc', '#c9a27c')}
    <rect x="190" y="24" width="122" height="96" rx="3" fill="#a9774f"/><rect x="195" y="29" width="112" height="86" fill="#3f6b5a"/><path d="M195 29h112L215 115h-20z" fill="#4a7867"/><rect x="195" y="116" width="112" height="5" fill="#c4946a"/>
    ${lb(T(251, 56, 'わくせい', 19, WHITE, 'middle', 700))}
    <circle cx="210" cy="90" r="9" fill="${GOLD}"/><path d="M226 72Q234 90 226 108M244 70Q253 90 244 110M266 69Q276 90 266 111" stroke="#a9c9b8" stroke-width="1.200" fill="none"/><circle cx="230" cy="86" r="3" fill="#dc9a5c"/><circle cx="248" cy="98" r="4" fill="${BLUE}"/><circle cx="271" cy="84" r="3.500" fill="${RED}"/>
    <rect y="146" width="180" height="78" fill="#b98a60"/><rect y="142" width="184" height="9" rx="2" fill="#d3a679"/><path d="M0 151h180v6H0z" fill="#956642" opacity=".5"/>
    ${[[6, '#5b9577', '#427a5e', '#79ae91'], [98, '#2e8a63', '#216b4c', '#56a583']].map(([x, c, d, l]) => `<path d="M${x + 82} 46l5 4v92h-5z" fill="#efe3c4"/><rect x="${x}" y="44" width="83" height="98" rx="2" fill="${c}"/><path d="M${x} 44h7v98h-7z" fill="${d}"/><path d="M${x + 7} 44h76v4h-76z" fill="${l}"/><rect x="${x + 9}" y="58" width="72" height="46" rx="2" fill="${PAPER}"/>${star(x + 45, 121, 9, GOLD)}`).join('')}
    ${lb(T(51, 78, 'てんもん', 12) + T(51, 94, 'ようごしゅう', 11.5) + T(143, 78, 'かいてい', 13) + T(143, 95, 'ばん', 13))}
    ${lb(T(48, 175, '1974ねん', 14, WHITE, 'middle', 700) + T(138, 175, '1994ねん', 14, WHITE, 'middle', 700))}${next(90, 170, '#fffdf8')}
    ${tag(94, 204, 'てんもんがく ようごしゅう', null, null, 11.5)}
    ${shadow(288, 211, 20)}${person(288, 210, 1.7, { top: '#e5b844', long: true, arm: up(-1, '#e5b844') })}${shadow(222, 213, 17)}${person(222, 212, 1.3, { top: '#6a98bd', arm: up(1, '#6a98bd') })}`);

  add('stw-ster', '320 262', 'えいごの スターは ふるい えいごの ステオッラから。ギリシャごの アステル・アストロン、ラテンごの ステッラ、ドイツごの シュテルンと しんるいで、もとは「ほし」を あらわす とても ふるい ことばと かんがえられて いる', `
    ${night('stw-ster', 262, [[20, 26], [84, 16], [172, 14], [236, 20], [306, 40], [20, 150], [300, 156], [100, 152]])}
    <path d="M0 192Q160 174 320 192V262H0Z" fill="#7a5d47"/><path d="M0 192Q160 174 320 192V200Q160 182 0 200Z" fill="#4d8a6c"/>
    <path d="M26 250h.01M60 224h.01M286 228h.01M256 250h.01M306 210h.01" stroke="#9a7a5e" stroke-width="8" stroke-linecap="round"/>
    <path d="M148 190C150 160 146 146 132 134C108 120 78 124 56 96M150 160C146 130 134 100 122 62M168 160C174 130 188 100 200 62M170 190C168 160 174 146 190 134C214 120 242 124 264 96" fill="none" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/>
    <path d="M144 194C150 170 146 150 138 138L182 138C172 150 168 170 176 194Q160 188 144 194Z" fill="#8a6449"/><path d="M164 138H182C172 150 168 170 176 194Q170 190 164 190Z" fill="#704e38"/>
    <path d="M148 190C140 206 122 208 104 218M160 190V214M172 190C180 206 198 208 216 218" stroke="#8a6449" stroke-width="6" stroke-linecap="round" fill="none"/>
    ${[[88, 118, -20], [122, 104, 30], [198, 104, -30], [232, 118, 20], [110, 128, 10], [214, 128, -10], [146, 118, -40], [178, 118, 40]].map(([x, y, r]) => `<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="11" ry="6" fill="#5f9f7f"/><path transform="translate(${x} ${y}) rotate(${r})" d="M-11 0Q0 6 11 0Q0 12 -11 0Z" fill="#4d8a6c"/>`).join('')}
    ${star(46, 58, 14)}${star(120, 22, 14)}${star(202, 22, 14)}${star(274, 58, 14)}
    ${two(48, 94, 'スター', 'えいご', 72)}${two(116, 58, 'シュテルン', 'ドイツご', 80)}${two(204, 58, 'アステル', 'ギリシャご', 76)}${two(272, 94, 'ステッラ', 'ラテンご', 76)}
    ${star(160, 214, 12)}${tag(160, 240, 'もとの ことば', null, null, 14)}`);

  add('stw-asterisk', '320 224', 'ぶんの なかの「＊」（アスタリスク）は ギリシャごの アステリスコス「ちいさな ほし」から。さいがいを あらわす ディザスターは イタリアごの ディザストロから で、もとの いみは「ほしまわりの わるい」', `
    <rect width="160" height="224" fill="#c9a27c"/><path d="M0 60H160M0 150H160" stroke="#b98f68" stroke-width="1.500"/>
    <path d="M20 22l122 -6l8 140l-122 6z" fill="#7a5236" opacity=".3"/><path d="M16 16l122 -4l6 138l-122 6z" fill="${PAPER}"/>
    <path d="M30 30l50 -2M31 42l34 -1M28 134l96 -4M29 145l60 -2M100 27l26 -1" stroke="#b3a68a" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M112 118L140 158" stroke="#8a6449" stroke-width="10" stroke-linecap="round"/><circle cx="82" cy="83" r="46" fill="#6f7f88"/><circle cx="82" cy="83" r="40" fill="#fffef6"/><path d="M52 66Q62 50 80 49" stroke="#dcebee" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${aster(82, 83, 24, 8)}
    <rect x="160" width="160" height="224" fill="#6d7a90"/><path d="M160 116Q240 96 320 112V224H160Z" fill="#8995a6"/>
    <path d="M160 156Q240 142 320 154V224H160Z" fill="#64786a"/>
    ${[[194, 150, '#d9c8b2', '#a8614e'], [226, 146, '#c9b8a4', '#8a5a4c'], [268, 149, '#d9c8b2', '#a8614e']].map(([x, y, c, r]) => `<rect x="${x - 12}" y="${y - 20}" width="24" height="22" fill="${c}"/><path d="M${x - 16} ${y - 20}L${x} ${y - 34}L${x + 16} ${y - 20}Z" fill="${r}"/><rect x="${x - 4}" y="${y - 13}" width="8" height="8" fill="#5a6474"/>`).join('')}
    <path d="M294 150q-5 -18 2 -34" stroke="#7a5d47" stroke-width="4" fill="none"/><path d="M296 118q-22 -10 -34 0q14 10 34 0M296 116q-6 -16 -24 -16q4 16 24 16" fill="#4f6f5c"/>
    <g transform="rotate(18 240 48)">${star(240, 48, 23, '#c9cdd6', 0.2)}</g>
    ${cloud(198, 66, 1.25, '#4f5b70')}${cloud(284, 60, 1.15, '#566379')}${cloud(268, 84, 0.8, '#4f5b70')}
    <path d="M186 88l-7 14M206 86l-7 14M226 92l-6 12M262 100l-5 10M284 80l-6 13M306 78l-6 13" stroke="#c3d3e2" stroke-width="2" stroke-linecap="round"/>
    ${two(80, 184, 'アスタリスク', '＝ちいさな ほし', 112, 14)}
    ${two(240, 184, 'ディザスター（さいがい）', '＝ほしまわりが わるい', 150, 11.5)}`);

  add('stw-sutaa', '320 240', 'にんきものを「スター」と よぶのは、えいごで「しゅやくの やくしゃ」の いみが 1824ねんから きろくに ある もの。にほんごでは、ながいかふうの「あめりか ものがたり」（1908ねん）に「はながたやくしゃ（スター）」と ある', `
    ${bg(240, '#3b3350')}<rect y="160" width="320" height="80" fill="#a9774f"/><rect y="186" width="320" height="54" fill="#7a5236"/><rect y="184" width="320" height="5" fill="#c4946a"/>
    <path d="M150 0H170L222 172H98Z" fill="#fff3c0" opacity=".28"/><ellipse cx="160" cy="172" rx="62" ry="9" fill="#fff3c0" opacity=".5"/>
    <path d="M0 0H320V18Q300 34 280 18Q260 34 240 18Q220 34 200 18Q180 34 160 18Q140 34 120 18Q100 34 80 18Q60 34 40 18Q20 34 0 18Z" fill="#b84f42"/><path d="M0 0H320V6H0Z" fill="#96392f"/>
    <path d="M0 10H26Q30 90 14 184H0ZM320 10H294Q290 90 306 184H320Z" fill="#c9634e"/><path d="M8 20Q12 90 5 184M18 24Q22 90 11 182M312 20Q308 90 315 184M302 24Q298 90 309 182" stroke="#96392f" stroke-width="3" fill="none"/>
    ${star(118, 62, 9)}${star(66, 70, 7)}${star(268, 84, 9)}
    ${shadow(160, 173, 26)}${person(160, 172, 2.5, { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-13 -29M6 -21.500L13 -29" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-30" r="1.900" fill="#f3cfae"/><circle cx="14" cy="-30" r="1.900" fill="#f3cfae"/>', mouth: 'M-2.500 -28Q0 -24.500 2.500 -28Z' })}
    ${five(160, 125, 7, WHITE)}
    <path d="${[24, 62, 102, 142, 180, 220, 260, 298].map(x => `M${x - 22} 240Q${x - 20} 222 ${x - 7} 220A11 11 0 1 1 ${x + 7} 220Q${x + 20} 222 ${x + 22} 240Z`).join('')}" fill="#2c2740"/>
    ${two(62, 134, '1824ねん', 'しゅやく＝スター', 104)}${two(260, 134, '1908ねん', 'はながたやくしゃ', 108)}
    ${tag(236, 48, 'にんきもの', 176, 88, 13, '#f3e2b0')}`);

  add('stw-ryusei', '320 236', 'よぞらを すっと はしる ひかりは「りゅうせい」。「ながれぼし」「よばいぼし」とも いい、728ねんの「しょくにほんぎ」に でて くる。りゅうせいは ほしでは なく、うちゅうの ちりが たいきに とびこんで ひかる もの', `
    ${bg(236, '#1f2547')}<path d="M24 74h.01M130 18h.01M176 40h.01M232 20h.01M296 46h.01M204 70h.01M284 14h.01" stroke="#fbf4dc" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M0 98Q160 72 320 98V236H0Z" fill="#3d568a"/><path d="M0 126Q160 100 320 126V236H0Z" fill="#4c6a9e"/><path d="M0 154Q160 130 320 154V236H0Z" fill="#5f80b0"/>
    <path d="M52 34L118 78" stroke="#c9b98a" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M34 22l7 -5l8 3l2 8l-6 6l-9 -3z" fill="#c9b98a"/><path d="M51 28l-6 6l-9 -3l-1 -5q8 5 16 2z" fill="#9a8a62"/>
    <path d="M120 80L226 146L221 153Z" fill="#fff3c0" opacity=".45"/><path d="M140 93L225 148L222 151Z" fill="#fffbe6"/><circle cx="222" cy="148.500" r="10" fill="#fff3c0" opacity=".4"/><circle cx="222" cy="148.500" r="4.500" fill="#fffbe6"/>
    <path d="M0 196Q90 184 180 194T320 190V236H0Z" fill="#2f5a50"/>
    <path d="M250 192v-14h50v14z" fill="#a8504a"/><path d="M240 180Q250 176 256 166H294Q300 176 310 180Z" fill="#343a4a"/><path d="M256 192v-11M267 192v-11M283 192v-11M294 192v-11" stroke="#7a3a34" stroke-width="2"/><rect x="246" y="191" width="58" height="4" fill="#b9b3a4"/>
    ${person(74, 204, 1.05, { arm: up(1, '#e5b844'), top: '#e5b844' })}${person(46, 205, 0.85, { long: true })}
    ${tag(104, 24, 'うちゅうの ちり', 46, 26, 12, '#f3e2b0')}${tag(286, 112, 'たいき', null, null, 13)}${tag(116, 134, 'りゅうせい', 172, 114, 13, '#f3e2b0')}
    ${tag(160, 220, 'ながれぼし・よばいぼし（728ねんの きろく）', null, null, 11.5)}`);

  add('stw-look', '320 296', 'みてみよう。ほんや せつめいしょの なかから「＊」（アスタリスク＝ちいさな ほし）を さがして、いくつ かどが あるか、ほしの え ☆と くらべる。よぞらを みる ときは、ほかの ほしより あかるく、なんにちか たつと いちが かわる「さまよう ほし」が ないか、おとなと たしかめる', `
    ${bg(150, '#c9a27c')}<path d="M0 48H320M0 98H320" stroke="#b98f68" stroke-width="1.500"/>
    <path d="M18 16l128 4l-4 118l-128 -4z" fill="#7a5236" opacity=".35"/><path d="M16 10l128 4l-4 118l-128 -4z" fill="${PAPER}"/>
    <path d="M30 28l60 2M29 44l44 1M28 60l40 1M27 76l50 2M30 92l70 2" stroke="#b3a68a" stroke-width="3.500" stroke-linecap="round"/>
    ${aster(36, 113, 4.5, 1.8)}${lb(T(46, 117.5, 'ちゅうい', 13, '', 'start'))}
    <path d="M128 78L150 104" stroke="#8a6449" stroke-width="9" stroke-linecap="round"/><circle cx="108" cy="54" r="30" fill="#6f7f88"/><circle cx="108" cy="54" r="25" fill="#fffef6"/>${aster(108, 54, 13, 4.5)}
    <g transform="rotate(-3 204 62)"><rect x="172" y="30" width="62" height="68" rx="5" fill="#8a6449" opacity=".3"/><rect x="170" y="26" width="62" height="68" rx="5" fill="${WHITE}"/></g>${aster(201, 60, 20, 7)}
    <g transform="rotate(3 276 62)"><rect x="246" y="30" width="62" height="68" rx="5" fill="#8a6449" opacity=".3"/><rect x="244" y="26" width="62" height="68" rx="5" fill="${WHITE}"/></g>${five(275, 62, 22)}
    ${tag(238, 118, 'かどは いくつ？', null, null, 14)}
    <g transform="translate(0 150)">${night('stw-look', 146, [[22, 22], [60, 46], [96, 16], [140, 34], [214, 20], [250, 14]])}${hill(146, 84)}
    ${star(170, 28, 5, '#dfe6fb')}${star(286, 34, 5, '#dfe6fb')}${star(122, 56, 5, '#dfe6fb')}${star(204, 48, 12, '#f3c58a', 0.35)}
    <path d="M222 48q14 -2 26 -14" stroke="#f0b27a" stroke-width="2.400" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>
    ${person(40, 93, 1.45, { top: '#5f9f7f', hair: '#3f3a36' })}${person(76, 94, 1.05, { arm: up(1), long: true })}</g>
    ${tag(258, 214, 'さまよう ほし', 206, 200, 12, '#f3e2b0')}
    ${care(248, 'よぞらは おとなと。くるまの みちでは みない', 'ベランダの てすりにも ちかよらない')}`);

  // ---------- ほしの いろ ----------
  const grad = (id, st) => `<defs><linearGradient id="${id}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
  const heat = [[0, RED], [0.3, ORG], [0.52, GOLD], [0.75, PALE], [1, BLUE]];
  add('stc-scale', '320 236', 'ほしの いろは ひょうめんの おんどで きまる。あかい ほど おんどが ひくく、あおい ほど たかい。ベテルギウスは あかい がわ、シリウスは あおい がわ', `
    ${night('stc-scale', 236, [[14, 74], [110, 24], [140, 62], [170, 20], [196, 50], [306, 84], [126, 92], [224, 16]])}${grad('stc-scale-g', heat)}
    <path d="M52 62V120M268 62V120" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="2 4"/>
    ${orb(52, 60, 24, RED, 1.5)}${orb(268, 60, 16, BLUE, 1.9)}
    <rect x="17" y="117" width="286" height="26" rx="13" fill="${WHITE}"/><rect x="21" y="121" width="278" height="18" rx="9" fill="url(#stc-scale-g)"/><path d="${Array.from({ length: 12 }, (_, i) => `M${40 + i * 22} 121v${i % 3 ? 5 : 9}`).join('')}" stroke="${INK}" stroke-width="1.200" opacity=".5"/>
    <circle cx="52" cy="130" r="4" fill="${WHITE}"/><circle cx="268" cy="130" r="4" fill="${WHITE}"/>
    ${arrow(22, 162, 270, 84, RED, 8)}${arrow(298, 162, 90, 84, BLUE, 8)}
    ${hill(236, 202)}${person(160, 214, 1.4, { arm: up(1, '#e5b844'), top: '#e5b844' })}
    ${tag(52, 100, 'ベテルギウス', null, null, 13)}${tag(268, 100, 'シリウス', null, null, 13)}
    ${tag(68, 190, 'おんどが ひくい', null, null, 13)}${tag(252, 190, 'おんどが たかい', null, null, 13)}`);

  add('stc-table', '320 270', 'くらべる。ベテルギウスは あかで やく3600ケルビン、たいようは きいろっぽい しろで やく5800ケルビン、シリウスは あおじろくて やく1まん400ケルビン、リゲルは しろで やく1まん1000ケルビン', `
    ${night('stc-table', 270, [[14, 56], [100, 12], [306, 20], [250, 44], [292, 76], [270, 98], [16, 162], [100, 176], [308, 190]])}${hill(270, 242)}
    ${[['ベテルギウス', RED, 3600, '3600'], ['たいよう', '#f3e3a4', 5800, '5800'], ['シリウス', BLUE, 10400, '10400'], ['リゲル', PALE, 11000, '11000']].map(([n, c, k, s], i) => { const y = 36 + i * 54, w = k * 0.015; return `<path d="M128 ${y - 9}h${w - 9}a9 9 0 0 1 0 18H128z" fill="${c}"/><path d="M128 ${y + 3}h${w - 1.5}a9 9 0 0 1 -7.500 6H128z" fill="${DK[c] || '#d6bf72'}"/><path d="M128 ${y - 6}h${w - 12}" stroke="${WHITE}" stroke-width="2" opacity=".6"/>${orb(118, y, 15, c === '#f3e3a4' ? '#e8b85a' : c, 1.4).replaceAll('#e8b85a', c).replaceAll('#c9923c', '#d6bf72')}${lb(T(92, y + 4.5, n, 13, WHITE, 'end') + T(144, y + 24, `やく${s}ケルビン`, 12, WHITE, 'start'))}`; }).join('')}
    ${tag(160, 251, 'ぼうの ながさ＝ひょうめんの おんど', null, null, 12)}`);

  const thermo = (x, y0) => `<rect x="${x - 13}" y="28" width="26" height="150" rx="13" fill="#a7b7bd"/><rect x="${x - 11}" y="28" width="22" height="148" rx="11" fill="${WHITE}"/><rect x="${x - 4}" y="38" width="8" height="122" rx="4" fill="#dcebee"/><rect x="${x - 4}" y="${y0}" width="8" height="${166 - y0}" fill="${RED}"/><circle cx="${x}" cy="172" r="15" fill="${RED}"/><path d="M${x + 14} 167A15 15 0 0 1 ${x - 10} 183Q${x + 8} 182 ${x + 14} 167Z" fill="#b84f42"/><circle cx="${x - 5}" cy="167" r="3.500" fill="${WHITE}" opacity=".6"/><path d="${Array.from({ length: 11 }, (_, i) => `M${x + 11} ${52 + i * 8}h${i % 5 ? -4 : -7}`).join('')}" stroke="${INK}" stroke-width="1.200"/>`;
  add('stc-kelvin', '320 238', 'ケルビン（K）は おんどの たんい。ふだん つかう セッシ（℃）に やく273を たした かず。0℃は やく273ケルビン。ほしの おんどは、はかりかたで すうじが すこし ちがう', `
    ${room(238, 184, '#dfeaea', '#c9a27c')}<rect y="184" width="320" height="6" fill="#dcb890"/>
    ${shadow(62, 189, 24)}${shadow(236, 189, 24)}
    ${thermo(62, 132)}${thermo(236, 132)}
    ${arrow(208, 132, 90, 74, '#e09d62', 9)}
    ${shadow(160, 199, 32)}
    <path d="M132 150H188L183 198H137Z" fill="#f2fafa" opacity=".75"/><path d="M134 164H186L183 196H137Z" fill="#a9d0e0"/><path d="M138 158l16 -4l4 15l-16 4zM162 155l16 5l-5 15l-15 -5zM146 176l15 1l-1 14l-15 -1z" fill="#e4f3f7"/><path d="M142 173l16 -4v4l-15 4zM158 170l15 5l1 -4zM145 190l15 1v-3z" fill="#bddde8"/><path d="M140 154L143 190" stroke="${WHITE}" stroke-width="2.500" opacity=".8"/>
    ${lb(T(82, 56.5, '100', 14, '', 'start') + T(82, 136.500, '0', 14, '#b8503c', 'start', 700) + T(256, 56.5, '373', 14, '', 'start') + T(256, 136.500, '273', 14, '#b8503c', 'start', 700))}
    ${tag(62, 16, 'セッシ（℃）', null, null, 13)}${tag(236, 16, 'ケルビン（K）', null, null, 13)}${tag(152, 108, '＋273', null, null, 15)}
    ${tag(160, 220, 'みずが こおる＝0℃＝やく273ケルビン', null, null, 12)}`);

  const spec = [[0, '#8f79c0'], [0.2, '#5f93cf'], [0.45, '#66ad7c'], [0.62, '#e8d066'], [0.78, ORG], [1, '#cf5c4a']];
  add('stc-wien', '320 246', 'どんな ものも、おんどに あわせた ひかりを だして いて、いちばん つよく でる はちょうが ある。おんどが たかい ほど、いちばん つよい ひかりは はちょうが みじかい あおい がわに うつる（ウィーンの へんいそく）', `
    ${night('stc-wien', 246, [[20, 20], [70, 14], [206, 16], [300, 22], [270, 50], [304, 88]])}${grad('stc-wien-g', spec)}
    <path d="M36 190C52 60 72 46 92 46C126 46 150 104 200 124S280 142 306 146V190Z" fill="${BLUE}" opacity=".45"/><path d="M36 190C52 60 72 46 92 46C126 46 150 104 200 124S280 142 306 146" fill="none" stroke="#c3d8f7" stroke-width="3.500"/>
    <path d="M36 190C90 186 150 152 208 148C250 146 280 152 306 160V190Z" fill="${RED}" opacity=".7"/><path d="M36 190C90 186 150 152 208 148C250 146 280 152 306 160" fill="none" stroke="#f0a08e" stroke-width="3.500"/>
    <path d="M92 60V190M228 162V190" stroke="${WHITE}" stroke-width="1.600" stroke-dasharray="2 4"/>
    <rect y="190" width="320" height="56" fill="#2f3560"/><rect x="36" y="190" width="270" height="14" fill="url(#stc-wien-g)"/>
    <path d="M36 190V34" stroke="${WHITE}" stroke-width="2.500"/><path d="M36 26l-5 10h10z" fill="${WHITE}"/>
    ${orb(92, 46, 11, BLUE)}${orb(228, 148, 11, RED)}
    ${lb(T(18, 66, 'つ', 13, WHITE) + T(18, 81, 'よ', 13, WHITE) + T(18, 96, 'さ', 13, WHITE))}
    ${tag(158, 30, 'あつい ほし', 98, 41, 13, '#f3e2b0')}${tag(250, 108, 'ぬるい ほし', 232, 143, 13, '#f3e2b0')}
    ${lb(`<rect x="28" y="212" width="118" height="22" rx="11" fill="${WHITE}"/><rect x="196" y="212" width="112" height="22" rx="11" fill="${WHITE}"/>` + T(87, 227.5, 'あお（みじかい）', 13) + T(252, 227.5, 'あか（ながい）', 13))}`);

  // なみの ひかり。みじかい なみ＝あお、ながい なみ＝あか
  const wave = (x, y, rot, r0, blue) => { const n = blue ? 6 : 3, l = blue ? 6 : 12; return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${r0} 0${Array.from({ length: n }, (_, i) => `q${l / 2} ${i % 2 ? 8 : -8} ${l} 0`).join('')}" fill="none" stroke="${blue ? '#7fb0f2' : '#ec8270'}" stroke-width="3.200" stroke-linecap="round"/><path d="M${r0 + 38} -5l8 5l-8 5z" fill="${blue ? '#7fb0f2' : '#ec8270'}"/></g>`; };
  add('stc-hot-cool', '320 226', 'おんどの たかい ほしは、はちょうの みじかい あおい ひかりを おおく だし、おんどの ひくい ほしは、はちょうの ながい あかい ひかりを おおく だす', `
    ${night('stc-hot-cool', 226, [[14, 20], [120, 14], [160, 60], [150, 120], [200, 12], [308, 24], [170, 26], [12, 146]])}
    ${orb(80, 82, 20, BLUE, 1.35)}${orb(240, 82, 20, RED, 1.35)}
    ${[[0, 1], [60, 1], [120, 1], [180, 1], [240, 0], [300, 0]].map(([a, b]) => wave(80, 82, a, 29, b)).join('')}
    ${[[0, 0], [60, 0], [120, 0], [180, 0], [240, 1], [300, 1]].map(([a, b]) => wave(240, 82, a, 29, b)).join('')}
    ${hill(226, 178)}
    ${two(82, 184, 'あつい ほし', 'あおい ひかりが おおい', 142, 14)}${two(238, 184, 'ぬるい ほし', 'あかい ひかりが おおい', 142, 14)}`);

  {
    const X = l => 36 + (l - 0.3) / 0.6 * 268, B = l => 1 / (l ** 5 * (Math.exp(14388 / (5780 * l)) - 1)), M = B(0.5);
    const pt = Array.from({ length: 25 }, (_, i) => { const l = 0.3 + i * 0.025; return `${X(l).toFixed(1)} ${(178 - 116 * B(l) / M).toFixed(1)}`; });
    const px = X(0.5).toFixed(1);
    add('stc-sun-peak', '320 246', 'たいようの ひかりは、はちょう やく0.5マイクロメートル（1ミリの 2000ぶんの1）の めに みえる ひかりで いちばん つよく なる。ここから、たいようの ひょうめんの おんどは やく5800ケルビンと わかる', `
      ${bg(246, '#bcdbe6')}${cloud(30, 62, 0.6)}
      <circle cx="286" cy="26" r="70" fill="#f8e7b0" opacity=".5"/><circle cx="286" cy="26" r="48" fill="#f6d983" opacity=".7"/><circle cx="286" cy="26" r="32" fill="#f0bf55"/><path d="M308.500 3.500A32 32 0 1 1 263.500 48.500Q306 46 308.500 3.500Z" fill="#dfa23e"/>
      ${grad('stc-sun-peak-g', [[0.1, '#c9c2dc'], [0.16, '#8f79c0'], [0.27, '#5f7fcf'], [0.33, '#5fa8c4'], [0.4, '#66ad7c'], [0.46, '#e8d066'], [0.51, ORG], [0.58, '#cf5c4a'], [0.76, '#b84f42'], [0.84, '#d9c4bd']])}
      <path d="M36 178L${pt.join('L')}V178Z" fill="url(#stc-sun-peak-g)" opacity=".9"/><path d="M${pt.join('L')}" fill="none" stroke="#fff6d6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M0 178H320V246H0Z" fill="#7fae86"/><path d="M36 178H304" stroke="#5d8b68" stroke-width="3"/>
      <path d="M${px} 62V190" stroke="${INK}" stroke-width="1.600" stroke-dasharray="3 4"/>
      ${tag(108, 24, 'ここが いちばん つよい', px, 62, 12)}
      ${tag(125, 202, 'やく0.5マイクロメートル', null, null, 13)}
      ${next(120, 228, '#fffdf8')}${tag(212, 228, 'やく5800ケルビン', null, null, 14)}`);
  }

  add('stc-no-green', '320 236', 'みどりいろを いちばん つよく だす ほしは おんどが 6000どぐらい。でも あかや あおの ひかりも いっしょに たくさん だす。あか・あお・みどりが まざると しろく みえるので、みどりいろの ほしは ない', `
    ${night('stc-no-green', 236, [[206, 20], [300, 28], [222, 110], [304, 96], [214, 66], [284, 124]])}
    <rect width="186" height="236" fill="#2b2a38"/><rect x="14" y="40" width="158" height="146" rx="4" fill="#3d3b4c"/>
    <g style="isolation:isolate"><circle cx="70" cy="90" r="42" fill="#e23c30" style="mix-blend-mode:screen"/><circle cx="116" cy="90" r="42" fill="#2fb84a" style="mix-blend-mode:screen"/><circle cx="93" cy="130" r="42" fill="#3a58f0" style="mix-blend-mode:screen"/></g>
    <circle cx="93" cy="104" r="15" fill="${WHITE}" opacity=".85"/>
    ${[[24, 40, 60], [162, 40, 120], [93, 206, -90]].map(([x, y, r], i) => `<g transform="translate(${x} ${y - 14}) rotate(${r})"><rect x="-14" y="-8" width="20" height="16" rx="4" fill="#6f7f88"/><path d="M6 -8L13 -11V11L6 8Z" fill="${['#e87a6c', '#7fd08a', '#8fa8f5'][i]}"/></g>`).join('')}
    <path d="M186 204Q250 192 320 202V236H186Z" fill="#2f5a50"/><rect y="210" width="186" height="26" fill="#22212d"/>
    ${arrow(210, 104, 90, 26, '#f0b27a', 9)}
    ${orb(256, 74, 22, PALE, 1.7)}
    ${person(256, 214, 1.4, { arm: up(-1), long: true })}
    ${tag(48, 58, 'あか', null, null, 13)}${tag(138, 58, 'みどり', null, null, 13)}${tag(93, 160, 'あお', null, null, 13)}
    ${tag(256, 132, 'しろく みえる', null, null, 13)}
    ${tag(116, 222, 'みどりだけを だす ほしは ない', null, null, 13)}`);

  add('stc-sun-g2', '320 240', '1918ねんから24ねんに、ピッカリングと キャノンは 30まん ちかい ほしを わけて「ヘンリー・ドレーパー せいひょう」と して だした。たいようは「G2V がた」と かく', `
    ${room(240, 190, '#e2d5bd', '#8a6449')}
    <rect x="206" y="14" width="104" height="104" rx="3" fill="#8a6449"/><rect x="212" y="20" width="92" height="92" fill="#c5dfe8"/><circle cx="258" cy="62" r="38" fill="#f8e7b0" opacity=".7"/><circle cx="258" cy="62" r="24" fill="#f0bf55"/><path d="M275 45A24 24 0 1 1 241 79Q273 77 275 45Z" fill="#dfa23e"/><rect x="200" y="116" width="116" height="7" rx="2" fill="#a57b58"/>
    ${person(122, 172, 2, { top: '#4a5568', bottom: '#4a5568', hair: '#8c8478' })}<path d="M116 125L122 133L128 125Z" fill="${WHITE}"/><path d="M122 128v9" stroke="#a8504a" stroke-width="3"/>
    ${person(172, 172, 1.85, { top: '#e9dfd0', bottom: '#5b5a6b', hair: '#6b4a35' })}<circle cx="172" cy="95" r="8" fill="#6b4a35"/>
    <rect x="4" y="156" width="196" height="12" rx="2" fill="#b98a60"/><path d="M12 168h180v56h-180z" fill="#8f6243"/><path d="M12 168h180v6h-180z" fill="#704a30"/>
    ${[['#7a4a34', 6], ['#8a5a3c', 10], ['#a06a44', 4], ['#7a4a34', 9], ['#b0835a', 6]].map(([c, x], i) => `<rect x="${x + 6}" y="${142 - i * 14}" width="74" height="14" rx="2" fill="${c}"/><rect x="${x + 72}" y="${144 - i * 14}" width="9" height="10" fill="${PAPER}"/><path d="M${x + 16} ${149 - i * 14}h44" stroke="#e5c98a" stroke-width="1.600"/>`).join('')}
    <path d="M112 150l58 0l6 6h-68z" fill="${PAPER}"/><path d="M118 153h.01M126 153.500h.01M136 152.500h.01M146 154h.01M154 152.500h.01M162 153.500h.01" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>
    ${two(102, 200, '30まん ちかい ほしの ひょう', '1918〜24ねん', 178, 12)}
    ${tag(56, 24, 'ピッカリング', 110, 104, 12)}${tag(150, 24, 'キャノン', 170, 104, 12)}
    <rect x="222" y="134" width="72" height="36" rx="5" fill="#a57b58"/><rect x="225" y="137" width="66" height="30" rx="3" fill="${PAPER}"/>${lb(T(258, 159, 'G2V', 20, '', 'middle', 700))}
    ${tag(258, 200, 'たいようの かた', null, null, 13)}`);

  const scope = (x, y) => `<path d="M${x} ${y - 66}L${x - 9} ${y}M${x} ${y - 66}L${x + 14} ${y}M${x} ${y - 66}L${x + 3} ${y - 3}" stroke="#6b6484" stroke-width="3" stroke-linecap="round"/><g transform="translate(${x} ${y - 68}) rotate(-62)"><rect x="-20" y="-6" width="40" height="12" rx="2" fill="#8f79c0"/><path d="M-20 1h40v5h-40z" fill="#7360a4"/><rect x="18" y="-9" width="14" height="18" rx="2" fill="#b3a4da"/><rect x="-28" y="-3.500" width="9" height="7" fill="#6b6484"/></g>`;
  add('stc-dim', '320 240', 'ひとの めは、くらい ひかりほど いろを かんじなく なる。ぼうえんきょうを つかうと、ほしの いろは ぐんと みやすく なる。いろが わかるのは あかるい ほしだけ', `
    ${night('stc-dim', 240, [[16, 20], [106, 30], [108, 80], [212, 24], [214, 92], [306, 16], [16, 92]], '#1b2142', '#3f4278')}
    ${star(56, 48, 26, '#ec8270', 0.3)}
    <path d="M56 80V122M160 62V122" stroke="#f3e2b0" stroke-width="1.500" stroke-dasharray="2 5"/>
    ${star(160, 50, 6, '#cfd3da', 0.18)}
    <path d="M300 80L291 96" stroke="#f3e2b0" stroke-width="1.500" stroke-dasharray="2 5"/>
    <circle cx="264" cy="44" r="30" fill="${WHITE}"/><circle cx="264" cy="44" r="27" fill="#232a4f"/>${star(264, 44, 17, '#f0a35a', 0.35)}<path d="M302 76h.01" stroke="#f0a35a" stroke-width="3" stroke-linecap="round"/>
    ${hill(240, 186, '#2b4d4b', '#223f40')}
    ${person(56, 190, 1.5, { top: '#c9634e', long: true })}${person(160, 190, 1.5, { top: '#6a98bd' })}
    ${scope(272, 192)}${person(243, 192, 1.4, { top: '#5f9f7f', hair: '#3f3a36' })}
    ${two(56, 216, 'あかるい ほし', 'いろが わかる', 96, 12)}${two(160, 216, 'くらい ほし', 'しろっぽい', 92, 12)}${two(264, 216, 'ぼうえんきょう', 'なら みやすい', 100, 12)}`);

  add('stc-prism', '320 236', 'あかるい ほしが ちへいせんの ちかくに ある とき、あか・みどり・しろと いろが すばやく かわって みえる ことが ある。ちきゅうの たいきが プリズムの ように はたらき、いろごとに まがりかたが ちがうから。ちへいせんに ちかい ほど めだつ', `
    ${bg(236, '#1f2547')}<path d="M60 62h.01M176 60h.01M232 40h.01M300 26h.01M262 22h.01M308 112h.01" stroke="#fbf4dc" stroke-width="2.400" stroke-linecap="round"/>
    <circle cx="70" cy="664" r="560" fill="#41598f"/><circle cx="70" cy="664" r="528" fill="#5672a6"/><circle cx="70" cy="664" r="495" fill="#2f5a50"/><circle cx="70" cy="664" r="480" fill="#274a44"/>
    <path d="M286 94L200 119" stroke="${WHITE}" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M200 119L74 147" stroke="#ec7a66" stroke-width="3"/><path d="M200 119L74 153" stroke="#7fcf8c" stroke-width="3"/><path d="M200 119L74 159" stroke="#8fb5ef" stroke-width="3"/>
    ${star(294, 92, 15, '#e8f0ff', 0.35)}
    ${person(56, 192, 1.5, { top: '#e5b844' })}
    ${star(26, 96, 10, '#ec7a66', 0.3)}${star(57, 96, 10, '#7fcf8c', 0.3)}${star(90, 96, 10, PALE, 0.3)}<path d="M40 92l6 4l-6 4zM71 92l6 4l-6 4z" fill="#f3e2b0"/>
    ${tag(108, 30, 'くうきが プリズムの ように', 200, 118, 13, '#f3e2b0')}
    ${tag(250, 164, 'たいき', 226, 140, 13, '#f3e2b0')}
    ${tag(160, 218, 'あか・みどり・しろ…と ちらつく', null, null, 13)}`);

  add('stc-look', '320 300', 'みてみよう。ふゆの よる、おとなと いっしょに オリオンざを さがす。うえの ほうの ベテルギウスと したの ほうの リゲルは、いろの ちがいが はっきりした 2つの 1とうせい。どちらが あかく、どちらが しろいか、よそうしてから たしかめる。くるまの みちや ベランダの てすりの ちかくでは みない', `
    ${night('stc-look', 300, [[20, 30], [64, 84], [90, 20], [236, 22], [300, 40], [260, 70], [30, 130], [100, 118], [176, 24], [226, 104], [308, 180]])}
    <path d="M130 48L154 106L144 164M208 58L180 92L214 156M154 106L167 99L180 92M130 48L208 58M144 164L214 156" stroke="#aab4dc" stroke-width="1.400" stroke-dasharray="3 4" fill="none"/>
    ${star(130, 48, 19, '#ec7a66', 0.32)}${star(214, 156, 19, '#f3f6ff', 0.28)}
    ${star(208, 58, 9, '#dfe6fb')}${star(144, 164, 8, '#dfe6fb')}${star(154, 106, 7, '#dfe6fb')}${star(167, 99, 7, '#dfe6fb')}${star(180, 92, 7, '#dfe6fb')}
    <path d="M0 226Q80 212 170 226T320 220V300H0Z" fill="#dfe7ee"/><path d="M0 240Q120 228 320 238V300H0Z" fill="#c3d0de"/>
    <path d="M282 222v-30" stroke="#6b5a4c" stroke-width="4"/><path d="M282 206l-13 -15M282 200l12 -16M282 194l-4 -15" stroke="#6b5a4c" stroke-width="2.500" stroke-linecap="round"/>
    ${shadow(46, 238, 18)}${shadow(84, 238, 13)}
    ${person(46, 238, 1.75, { top: '#4d8a6c', hair: '#3f3a36' })}<path d="M35.500 197H56.500V203H35.500Z" fill="#e5b844"/>${person(84, 238, 1.25, { long: true, arm: up(1) })}<path d="M76.500 208.500H91.500V213H76.500Z" fill="#6a98bd"/>
    ${tag(62, 48, 'ベテルギウス', 124, 48, 13, '#f3e2b0')}${tag(276, 156, 'リゲル', 220, 156, 13, '#f3e2b0')}
    ${lb(`<rect x="246" y="88" width="68" height="42" rx="12" fill="${WHITE}"/>` + T(280, 105, 'どっちが', 13) + T(280, 122, 'あかい？', 13, '#b8503c', 'middle', 700))}
    ${care(252, 'よるは おとなと。くるまの みちでは みない', 'ベランダの てすりにも ちかよらない')}`);

  // ---------- にじ ----------
  const BOW = ['#cf5c4a', '#dc9a5c', '#e8d066', '#5fa87c', '#5a9bc8', '#4a68a8', '#8468b0'];
  add('rbw-white-mix', '320 226', 'しろくみえるおひさまのひかりには、あかからむらさきまで、いろいろないろのひかりがまざっている', `
    ${bg(226, '#9fcbdc')}${cloud(150, 26, 0.9)}${cloud(286, 40, 1)}
    <path d="M0 190Q90 172 180 186T320 178V226H0Z" fill="#9cc58a"/><path d="M0 206Q140 192 320 204V226H0Z" fill="#7fae76"/>
    <path d="M44 62L236 210L292 190L60 40Z" fill="#fffef0" opacity=".85"/>
    <circle cx="44" cy="44" r="46" fill="#f8e7b0" opacity=".5"/>${sun(44, 44, 27)}<path d="M63 25A27 27 0 1 1 25 63Q61 61 63 25Z" fill="#dfb24a"/>
    <circle cx="222" cy="126" r="66" fill="${WHITE}"/>
    <defs><clipPath id="rbw-white-mix-c"><circle cx="222" cy="126" r="61"/></clipPath></defs>
    <g clip-path="url(#rbw-white-mix-c)"><rect x="150" y="60" width="140" height="140" fill="#dcecf0"/><g transform="translate(222 126) rotate(36)">${BOW.map((c, i) => `<path d="M-70 ${-42 + i * 12}h140v12h-140z" fill="${c}"/><path d="M-70 ${-41 + i * 12}h140v3h-140z" fill="${WHITE}" opacity=".35"/>`).join('')}</g></g>
    ${tree(30, 200, 1)}${tree(56, 206, 0.75)}
    ${tag(84, 136, 'しろい ひかり', 122, 100, 13)}${tag(222, 208, 'いろいろな いろが まざる', null, null, 13)}`);

  const pr = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 22L0 -22L24 22Z" fill="#dff0f4" opacity=".72"/><path d="M0 -22L24 22L4 22Z" fill="#a9cfdb" opacity=".6"/><path d="M-17 17L-1 -13" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round"/></g>`;
  add('rbw-two-prisms', '320 246', 'ニュートンは、プリズムでわけたひかりのうち、いっしょくだけをいたのあなにとおして、2つめのプリズムにいれた。いろはかわらなかった', `
    ${room(246, 206, '#4b4a5c', '#5c4636').replaceAll(WHITE, '#6a6478')}
    <rect width="20" height="206" fill="#6b5240"/><rect x="16" width="5" height="206" fill="#543f31"/><path d="M0 78h21v13H0z" fill="#fff6d0"/>
    <path d="M58 172H312V182H58Z" fill="#a9774f"/><path d="M58 172H312V175H58Z" fill="#c4946a"/><path d="M70 182h10v42h-10zM290 182h10v42h-10z" fill="#7a5236"/>
    <path d="M100 172v-66M228 172v-34" stroke="#8a6f58" stroke-width="5"/><path d="M88 172h24l-4 -5h-16zM216 172h24l-4 -5h-16z" fill="#8a6f58"/><path d="M80 104h40v5H80zM208 136h40v5h-40z" fill="#8a6f58"/>
    <path d="M0 81H92V88H0Z" fill="#fffdf0"/>
    ${BOW.map((c, i) => { const a = 90 + i * 6.5; return `<path d="M104 ${84 + i * 0.7}L168 ${a}v6.500L104 ${84.7 + i * 0.7}Z" fill="${c}"/>`; }).join('')}
    <path d="M90 81H92L104 84V89.600L92 88Z" fill="#fffdf0" opacity=".8"/>
    <rect x="166" y="54" width="10" height="118" fill="#b0835a"/><path d="M173 54h3v118h-3z" fill="#8a6449"/><path d="M166 109.500h10v6.500h-10z" fill="#5fa87c"/>
    <path d="M176 111L221 118.500V123L176 116Z" fill="#5fa87c"/><path d="M221 118.500L237 122V126.500L221 123Z" fill="#8fc7a4"/><path d="M236 121.500L300 146.500V152L236 126.500Z" fill="#5fa87c"/>
    ${pr(100, 82, 0.98)}${pr(228, 117, 0.92)}
    <path d="M300 104h9v68h-9z" fill="#efe3cc"/><path d="M306 104h3v68h-3z" fill="#cbbb9d"/><ellipse cx="301" cy="149" rx="2.500" ry="5" fill="#5fa87c"/>
    ${person(36, 230, 1.8, { top: '#8a4a3a', bottom: '#4a4458', hair: '#a08a72', long: true })}<path d="M31 187h10l-2 9h-6z" fill="${WHITE}"/>
    ${tag(84, 44, '1つめ', 100, 70, 13, '#f3e2b0')}${tag(228, 78, '2つめ', 228, 104, 13, '#f3e2b0')}${tag(204, 26, 'あなの あいた いた', 171, 62, 13, '#f3e2b0')}
    ${tag(190, 226, 'みどりは みどりの まま', null, null, 14)}`);
})();
