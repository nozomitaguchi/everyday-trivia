// 場面の図：おうちのなか その19（せんたくき・ふく・タオル・くつの、各話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const B = (x, y, s, z = 14, c = '') => T(x, y, s, z, c, 'middle', 700);
  const skin = '#f3cfae', skinD = '#e8b993';
  const tiles = (h, c = '#c8dde0') => `<path d="M0 34H320M0 82H320M0 130H320M0 178H320M40 0V${h}M120 0V${h}M200 0V${h}M280 0V${h}" stroke="${c}" stroke-width="2"/>`;
  const shirt = (x, y, r, s, c, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-6 -11L-17 -5L-13 4L-8 2V13H8V2L13 4L17 -5L6 -11Q0 -6 -6 -11Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M3 -8L13 4L17 -5L6 -11ZM3 -2H8V13H3Z" fill="${d}"/><path d="M-6 -11Q0 -5 6 -11" stroke="${d}" stroke-width="2" fill="none"/></g>`;
  const sock = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-4 -9H4V2L10 6Q12 11 6 11L-2 8Q-4 6 -4 2Z" fill="${c}"/><rect x="-4.500" y="-10" width="9" height="4" rx="1" fill="${d}"/></g>`;
  const wavy = (x, y, l, c, r = 0, w = 3) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0q${l / 8} -6 ${l / 4} 0t${l / 4} 0t${l / 4} 0t${l / 4} 0" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${l + 7} 0l-8 -5.500v11z" fill="${c}"/></g>`;
  // Tシャツ。原点は えりの まんなか、幅 約 100、丈 約 96
  const tee = (c, l, d) => `<path d="M-20 0L-52 18L-40 42L-27 35V96H27V35L40 42L52 18L20 0Q0 14 -20 0Z" fill="${c}"/><path d="M-20 0L-52 18L-46 30L-18 14V96H-27V35L-40 42L-46 30Z" fill="${l}" opacity=".7"/><path d="M12 6L20 0L52 18L40 42L27 35V96H14Q20 50 12 6Z" fill="${d}"/><path d="M-20 0Q0 14 20 0L16 -2Q0 7 -16 -2Z" fill="${d}"/>`;

  // ---------- せんたくき：たてがたと ドラムしき ----------
  add('washing-machine-drum', '320 268', 'たてがたは そこの はねで みずを かきまわして もみあらい。ドラムしきは ふくを もちあげて おとす たたきあらい', `
    <defs><clipPath id="washing-machine-drum-a"><path d="M36 70H128V170Q128 182 116 182H48Q36 182 36 170Z"/></clipPath><clipPath id="washing-machine-drum-b"><circle cx="238" cy="132" r="46"/></clipPath></defs>
    ${bg(268, '#dcebee')}${tiles(208)}<rect y="206" width="320" height="62" fill="#dcc39c"/><rect y="203" width="320" height="4" fill="${WHITE}"/>
    ${shadow(84, 216, 70, 6)}${shadow(240, 216, 70, 6)}
    <path d="M30 56L38 42H126L134 56Z" fill="#b9c7cc"/>
    <rect x="22" y="54" width="120" height="160" rx="8" fill="#fbfaf4"/><path d="M130 54H134Q142 54 142 62V206Q142 214 134 214H130Z" fill="#dcdcd4"/><path d="M22 68V62Q22 54 30 54H134Q142 54 142 62V68Z" fill="#cfd9dc"/><path d="M22 188H142V206Q142 214 134 214H30Q22 214 22 206Z" fill="#a9b9c0"/>
    <path d="M31 68H133V171Q133 187 117 187H47Q31 187 31 171Z" fill="#7d8f99"/>
    <g clip-path="url(#washing-machine-drum-a)"><rect x="36" y="68" width="92" height="116" fill="#eef3f3"/><path d="M36 98Q58 116 82 116T128 96V184H36Z" fill="#a9cfe0"/><path d="M36 120Q82 150 128 118V184H36Z" fill="#8dc3dc"/>
      ${shirt(56, 126, -34, 1, '#c9634e', '#a84c39')}${shirt(104, 134, 40, 0.95, '#5f9f7f', '#46806a')}${sock(82, 148, 70, '#e5b844', '#c4972c')}
      <path d="M52 182Q56 170 74 172Q82 160 90 172Q108 170 112 182Z" fill="#4f7fa8"/><path d="M82 163Q90 166 90 172Q108 170 112 182H82Z" fill="#3f688c"/></g>
    <path d="M50 158C62 170 102 170 114 156" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M118 148L119 160L108 157Z" fill="${WHITE}"/><path d="M112 112C102 124 66 124 54 110" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M49 103L60 106L51 115Z" fill="${WHITE}"/>
    <rect x="178" y="54" width="120" height="160" rx="8" fill="#fbfaf4"/><path d="M286 54H290Q298 54 298 62V206Q298 214 290 214H286Z" fill="#dcdcd4"/><path d="M178 72V62Q178 54 186 54H290Q298 54 298 62V72Z" fill="#cfd9dc"/><circle cx="282" cy="63" r="4" fill="#c9634e"/><rect x="190" y="60" width="34" height="6" rx="3" fill="#8fa3ad"/><path d="M178 188H298V206Q298 214 290 214H186Q178 214 178 206Z" fill="#a9b9c0"/>
    <circle cx="238" cy="132" r="55" fill="#b9c7cc"/><circle cx="238" cy="132" r="48" fill="#7d8f99"/><circle cx="238" cy="132" r="46" fill="#4f6470"/>
    <g clip-path="url(#washing-machine-drum-b)"><circle cx="234" cy="128" r="38" fill="#5f7682"/><path d="M190 163Q214 158 238 163T286 162V180H190Z" fill="#8dc3dc"/>${[[192, 132, 90], [238, 178, 0], [284, 132, -90], [238, 86, 180]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-8 2L-4 -8H4L8 2Z" fill="#cfd9dc"/>`).join('')}</g>
    ${shirt(208, 142, 60, 0.85, '#5f9f7f', '#46806a')}${shirt(219, 107, 24, 0.9, '#c9634e', '#a84c39')}${sock(250, 108, 30, '#e5b844', '#c4972c')}${shirt(246, 160, 170, 0.8, '#d9869a', '#b9677d')}
    <path d="M190 151A52 52 0 0 1 213 86" stroke="#e09d62" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M222 80L208 80L215 93Z" fill="#e09d62"/>
    ${arrow(262, 148, 180, 20, '#f0b27a', 7)}
    ${tag(82, 24, 'たてがた', null, null, 13.5)}${tag(238, 24, 'ドラムしき', null, null, 13.5)}
    ${tag(82, 201, 'そこの はね', 82, 176, 11.5)}${T(238, 205, 'もちあげて おとす', 11.5)}
    ${B(82, 234, 'もみあらい', 15)}${B(238, 234, 'たたきあらい', 15)}${T(160, 257, 'あらいかたが ちがう', 13)}`);

  // ---------- せんたくき：かんそう ----------
  add('washing-machine-dryer', '320 246', 'かんそうの できる せんたくきは、あたたかい かぜを あてて ふくを かわかす', `
    ${bg(246, '#f3e6d6')}<rect y="198" width="320" height="48" fill="#d8bd97"/><rect y="194" width="320" height="5" fill="${WHITE}"/>
    <rect x="12" y="36" width="60" height="74" rx="3" fill="${WHITE}"/><rect x="17" y="41" width="50" height="64" fill="#8fa3b3"/><path d="M17 52Q26 42 36 50Q48 40 67 52V41H17Z" fill="#74899a"/>${[[25, 62], [37, 72], [50, 60], [60, 76], [28, 88], [44, 94], [57, 98]].map(([x, y]) => drop(x, y, 2.4, 10, '#cde2e8')).join('')}<path d="M42 41V105" stroke="${WHITE}" stroke-width="3"/><rect x="8" y="108" width="68" height="6" rx="2" fill="#c9a27c"/>
    ${shadow(150, 210, 78, 7)}
    <rect x="84" y="26" width="132" height="184" rx="10" fill="#fbfaf4"/><path d="M202 26H206Q216 26 216 36V200Q216 210 206 210H202Z" fill="#dcdad0"/><path d="M84 54V36Q84 26 94 26H206Q216 26 216 36V54Z" fill="#cfd9dc"/><rect x="96" y="34" width="38" height="12" rx="3" fill="#5d6c75"/><circle cx="184" cy="40" r="8" fill="#e09d62"/><path d="M184 34V40" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    <circle cx="148" cy="128" r="62" fill="#b9c7cc"/><path d="M148 66A62 62 0 0 1 148 190A56 62 0 0 0 148 66Z" fill="#97a8b0"/><circle cx="148" cy="128" r="52" fill="#6b4a3c"/><circle cx="146" cy="126" r="46" fill="#a8674a"/><circle cx="144" cy="122" r="36" fill="#d18a5c"/><circle cx="142" cy="118" r="24" fill="#eab27c"/>
    ${shirt(126, 148, -22, 1.300, '#6a98bd', '#4f7fa8')}${shirt(166, 142, 28, 1.250, '#f2cf6b', '#d6ab3c')}${shirt(146, 166, 172, 1.050, '#5f9f7f', '#46806a')}${sock(176, 166, -40, '#fffdf8', '#c9634e')}
    ${wavy(122, 86, 34, '#fbe3b0', 84, 3.600)}${wavy(146, 80, 38, '#fbe3b0', 90, 3.600)}${wavy(170, 86, 32, '#fbe3b0', 96, 3.600)}
    <path d="M104 106A48 48 0 0 1 118 90" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M238 172H308L300 212H246Z" fill="#c99b62"/><path d="M286 172H308L300 212H282Z" fill="#ad8049"/><path d="M242 186H304M244 199H302" stroke="#b58850" stroke-width="3"/><path d="M242 172Q240 158 254 158H292Q306 158 304 172Z" fill="#e59f9b"/><path d="M246 160Q246 146 258 146H288Q300 146 300 160Z" fill="#8fb6d3"/><path d="M250 153H294M248 166H298" stroke="${WHITE}" stroke-width="2" opacity=".6" stroke-linecap="round"/><rect x="236" y="170" width="74" height="6" rx="3" fill="#dcb47c"/>
    ${tag(264, 84, 'あたたかい かぜ', 170, 102)}${tag(258, 124, 'ふく', 172, 140)}
    ${T(160, 234, 'あたたかい かぜで かわかす', 14)}`);

  // ---------- せんたくき：れきし ----------
  {
    const arm = `<path d="M-6 -21L-3 -12M6 -21L4 -12" stroke="#4f6f8c" stroke-width="4" stroke-linecap="round"/>`;
    add('washing-machine-history', '320 350', 'せんたくの うつりかわり：たらいと せんたくいた から、でんきせんたくき、ぜんじどうへ', `
    ${bg(350, '#dfc9a3')}
    <rect x="10" y="10" width="300" height="148" rx="10" fill="#cfe3df"/><path d="M10 92Q80 74 160 88T310 80V148Q310 158 300 158H20Q10 158 10 148Z" fill="#a9c79a"/><path d="M10 122Q120 110 310 120V148Q310 158 300 158H20Q10 158 10 148Z" fill="#c9b088"/>
    <path d="M22 98V58L56 34L94 58V98Z" fill="#b98f62"/><path d="M14 62L56 28L102 62L94 66L56 38L22 66Z" fill="#7d6a58"/><rect x="46" y="66" width="26" height="32" fill="#f3e6cf"/><path d="M59 66V98M46 82H72" stroke="#9a7350" stroke-width="2"/>
    ${tree(282, 98, 1.100)}
    ${shadow(158, 146, 66, 6)}
    ${person(158, 122, 2, { top: '#4f6f8c', long: true, legs: false, hair: '#3f3530', arm: ' ' })}
    <path d="M104 116H212L204 144Q202 148 196 148H120Q114 148 112 144Z" fill="#c9975c"/><path d="M178 116H212L204 144Q202 148 196 148H180Z" fill="#a97a45"/><ellipse cx="158" cy="116" rx="54" ry="11" fill="#ddb57c"/><ellipse cx="158" cy="117" rx="48" ry="8.500" fill="#8dc3dc"/><path d="M108 132H208" stroke="#7d5a35" stroke-width="3.500"/><path d="M109 140H206" stroke="#7d5a35" stroke-width="2.500"/>
    <path d="M144 84H172L175 122H141Z" fill="#e8c795"/><path d="M144 90H172M144 95H172M143 100H173M143 106H173M142 112H174" stroke="#b98d57" stroke-width="2.400"/>
    <path d="M147 101Q158 96 169 101L174 118Q160 124 143 117Z" fill="#fffdf8"/><path d="M160 98L169 101L174 118Q168 121 162 121Z" fill="#dfe4e5"/>
    <path d="M146 80Q130 96 149 105M170 80Q186 96 168 105" stroke="#4f6f8c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="151" cy="106" r="5.500" fill="${skin}"/><circle cx="166" cy="106" r="5.500" fill="${skin}"/>
    ${[[122, 116, 5], [131, 119, 4], [188, 117, 5], [197, 115, 3.500], [181, 121, 3.500]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".9"/>`).join('')}
    ${tag(52, 138, 'たらい', 113, 128)}${tag(240, 40, 'せんたくいた', 169, 88)}
    ${arrow(82, 178, 180, 14, '#b8703a', 8)}
    <rect x="10" y="184" width="145" height="134" rx="10" fill="#f1dfc0"/><path d="M10 266H155V308Q155 318 145 318H20Q10 318 10 308Z" fill="#c9a27c"/>
    ${shadow(82, 278, 40, 5)}
    <path d="M56 252L50 277M108 252L114 277M82 254V278" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/><rect x="66" y="252" width="32" height="14" rx="4" fill="#4a5a63"/>
    <path d="M48 214H116V244Q116 256 104 256H60Q48 256 48 244Z" fill="#8fb0a4"/><path d="M98 214H116V244Q116 256 104 256H94Q99 240 98 214Z" fill="#6d9084"/><path d="M52 218H60V250Q53 250 52 244Z" fill="#b5cfc5"/><ellipse cx="82" cy="214" rx="36" ry="7" fill="#b5cfc5"/><path d="M48 232H116" stroke="#6d9084" stroke-width="2"/>
    <path d="M90 212V192M118 212V192" stroke="#5d6c75" stroke-width="4"/><rect x="88" y="193" width="32" height="7" rx="3.500" fill="${WHITE}"/><rect x="88" y="201" width="32" height="7" rx="3.500" fill="#d5d5cc"/><path d="M120 200H130V210" stroke="#5d6c75" stroke-width="3" fill="none"/>
    <path d="M66 264Q36 270 26 250V222" stroke="#5a4334" stroke-width="2.500" fill="none"/><rect x="21" y="212" width="10" height="13" rx="2" fill="#7d6a58"/>
    ${B(82, 293, '1930ねん', 14)}${T(82, 310, 'でんきせんたくき', 12.5)}
    ${next(157, 250, '#b8703a')}
    <rect x="167" y="184" width="143" height="134" rx="10" fill="#cfe3ea"/><path d="M167 266H310V308Q310 318 300 318H177Q167 318 167 308Z" fill="#d8bd97"/>
    ${shadow(238, 278, 42, 5)}
    <rect x="202" y="196" width="72" height="82" rx="6" fill="#fbfaf4"/><path d="M264 196H268Q274 196 274 202V272Q274 278 268 278H264Z" fill="#dcdad0"/><path d="M202 212V202Q202 196 208 196H268Q274 196 274 202V212Z" fill="#cfd9dc"/><rect x="208" y="201" width="20" height="6" rx="2" fill="#5d6c75"/><circle cx="256" cy="204" r="3.500" fill="#c9634e"/><circle cx="266" cy="204" r="3.500" fill="#5f9f7f"/>
    <circle cx="237" cy="244" r="26" fill="#a9b9c0"/><circle cx="237" cy="244" r="21" fill="#4f6470"/><path d="M217 250Q227 245 237 250T257 250A21 21 0 0 1 217 250Z" fill="#8dc3dc"/>${shirt(231, 243, -30, 0.7, '#c9634e', '#a84c39')}${shirt(245, 251, 60, 0.6, '#e5b844', '#c4972c')}
    <path d="M222 235A18 18 0 0 1 231 227" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${B(238, 302, 'ぜんじどう', 14)}
    ${T(160, 338, 'せんたくの うつりかわり', 13.5)}`);
  }

  // ---------- せんたく：ことば ----------
  {
    const sui = `<path d="M8 9L16 15M4 25L12 31M5 55Q13 48 18 37" stroke="#3f86b8" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const k = (x, d) => `<g transform="translate(${x} 47)">${sui}<path d="${d}" stroke="#4a4844" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const sheet = x => `<path d="M${x} 36H${x + 88}V118Q${x + 66} 124 ${x + 44} 118T${x} 118Z" fill="#fbfaf4"/><path d="M${x + 78} 36H${x + 88}V118Q${x + 82} 120 ${x + 76} 121Z" fill="#dfe0da"/><path d="M${x} 36H${x + 88}V41H${x}Z" fill="#e6e6df"/>${[x + 10, x + 76].map(p => `<rect x="${p - 3}" y="28" width="7" height="16" rx="2" fill="#e5b844"/>`).join('')}`;
    add('washing-machine-words', '320 288', '「せんたく」の じには どちらも みずの しるしが ついて いる。みずで あらう ことを あらわす', `
    ${bg(288, '#cfe3ea')}${cloud(292, 24, 0.8)}<path d="M0 148Q90 128 190 142T320 136V288H0Z" fill="#a9c79a"/><path d="M0 196Q120 182 320 192V288H0Z" fill="#c9b78f"/>
    <path d="M18 34V214M302 34V208" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/><path d="M18 32Q160 42 302 32" stroke="#7d6f60" stroke-width="2.500" fill="none"/>
    ${sheet(54)}${sheet(178)}
    ${k(68, 'M30 10L24 22M27 20H54M41 5V34M22 34H58M34 34Q34 48 22 57M46 34V50Q46 56 52 56H55Q58 56 58 48')}${k(192, 'M25 5H38V21H25M27 13H38M44 5H57V21H44M46 13H57M32 26L23 41M29 35V59M43 26L41 34M29 35H57M29 42.500H55M29 50H55M29 58H58M43 35V58')}
    <g transform="translate(0 24)">${shadow(160, 228, 74, 7)}
    ${person(160, 190, 1.700, { top: '#e5b844', legs: false, arm: ' ' })}
    <path d="M94 188H226L216 224Q214 230 206 230H114Q106 230 104 224Z" fill="#c9975c"/><path d="M184 188H226L216 224Q214 230 206 230H182Z" fill="#a97a45"/><ellipse cx="160" cy="188" rx="66" ry="13" fill="#ddb57c"/><ellipse cx="160" cy="189" rx="59" ry="10" fill="#8dc3dc"/><path d="M99 207H221" stroke="#7d5a35" stroke-width="4"/>
    <path d="M146 182Q160 174 176 183Q184 194 176 197Q160 202 144 196Q138 190 146 182Z" fill="#d98472"/><path d="M149 156Q136 168 149 181M171 156Q184 168 172 181" stroke="#e5b844" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="151" cy="183" r="4.500" fill="${skin}"/><circle cx="170" cy="183" r="4.500" fill="${skin}"/>
    ${[[118, 188, 5], [127, 193, 4], [198, 189, 5], [190, 194, 3.600], [207, 185, 3.500]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".92"/>`).join('')}</g>
    ${tag(160, 134, 'みずの しるし', 79, 100)}<g class="lb"><path d="M190 126L200 104" stroke="${INK}" stroke-width="1.300"/><circle cx="202" cy="98" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    ${tag(50, 184, 'みず', 112, 210, 13)}${tag(270, 184, 'あらう', 172, 206, 13)}
    ${T(160, 276, 'せんたく＝みずで あらう', 14)}`);
  }

  // ---------- ふく：なにから ----------
  {
    const boll = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 6L-20 13M13 6L20 13M0 8V18" stroke="#a8784c" stroke-width="5" stroke-linecap="round"/><circle cx="-9" cy="0" r="10" fill="#f2efe6"/><circle cx="9" cy="1" r="10" fill="#dcd8cb"/><circle cx="0" cy="-8" r="11" fill="${WHITE}"/><circle cx="0" cy="4" r="9" fill="${WHITE}"/></g>`;
    const th = (d, hx, hy, r) => `<path d="${d}" stroke="#a8784c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f3e6cf" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="5 2.500"/><path transform="translate(${hx} ${hy}) rotate(${r})" d="M9 0L-3 -7V7Z" fill="#b8703a"/>`;
    add('clothes-fibers', '320 270', 'ふくの いとは、わたの たねの けや、ひつじの けや、ペットボトルと おなじ ポリエステルから できて いる', `
    ${bg(270, '#cfe3ea')}${cloud(268, 28, 0.8)}<path d="M0 118Q80 100 170 114T320 104V270H0Z" fill="#a9c79a"/><path d="M0 176Q120 160 320 172V270H0Z" fill="#8fb583"/>
    <path d="M52 132Q50 90 50 56M51 104Q34 98 28 82M51 96Q68 90 76 76" stroke="#6b8f5a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 118Q28 118 22 104Q42 100 50 118ZM52 122Q74 122 82 106Q60 104 52 122Z" fill="#5f9f7f"/>${boll(26, 70, 0.8)}${boll(52, 44, 1.050)}${boll(78, 68, 0.85)}
    <path d="M100 26H224" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M106 26V122M218 26V122" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><path d="M162 28V40M138 52L162 40L186 52" stroke="#c99b62" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(162 50) scale(1.120)">${tee('#d9869a', '#eeb4bf', '#bf6c82')}</g>
    <rect x="148" y="84" width="28" height="32" rx="2" fill="${WHITE}"/><path d="M153 91H171M153 97H171M153 103H165" stroke="#b9b3a4" stroke-width="2" stroke-linecap="round"/>
    <path d="M36 224V240M50 226V242M74 226V242M88 224V240" stroke="#5a4c44" stroke-width="6" stroke-linecap="round"/>${shadow(62, 242, 44, 5)}
    <path d="M26 214C14 206 18 190 30 190C32 178 48 174 56 180C66 172 82 176 86 186C100 186 106 202 98 212C98 226 82 232 74 226C62 234 48 232 42 226C32 228 26 222 26 214Z" fill="${WHITE}"/><path d="M26 214C34 220 48 214 56 218C70 222 88 216 98 212C98 226 82 232 74 226C62 234 48 232 42 226C32 228 26 222 26 214Z" fill="#dcd8cb"/>
    <path d="M94 184Q112 178 116 192Q118 208 106 210Q94 208 94 196Z" fill="#5a4c44"/><path d="M94 188Q84 184 84 192Q88 198 95 194Z" fill="#6f5f55"/><path d="M92 184Q100 174 110 182Q104 190 94 190Z" fill="${WHITE}"/><circle cx="106" cy="194" r="1.800" fill="${WHITE}"/>
    <path d="M234 150H314V160H234Z" fill="#c9a27c"/><path d="M240 160H248V206H240ZM300 160H308V206H300Z" fill="#a97a55"/><path d="M234 156H314V160H234Z" fill="#a97a55"/>
    <path d="M266 72H282V82Q294 88 294 102V144Q294 150 288 150H260Q254 150 254 144V102Q254 88 266 82Z" fill="#a9d3df"/><path d="M282 82Q294 88 294 102V144Q294 150 288 150H280Q286 116 282 82Z" fill="#82b8c8"/><path d="M260 98V142" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="254" y="108" width="40" height="18" fill="#f2cf6b"/><path d="M284 108H294V126H283Z" fill="#d6ab3c"/><rect x="264" y="62" width="20" height="11" rx="2" fill="#4f7fa8"/>
    ${th('M92 72Q98 82 104 80T116 80', 119, 80, 0)}${th('M104 178Q112 160 118 158T128 144', 131, 137, -62)}${th('M250 116Q236 124 226 116T206 118', 202, 118, 180)}
    ${tag(32, 146, 'わた', 24, 68, 13)}${tag(62, 258, 'ひつじの け', 56, 206)}${tag(162, 180, 'タグ', 168, 112, 12)}
    ${T(250, 226, 'ペットボトルと おなじ', 12.5)}${B(250, 246, 'ポリエステル', 14)}`);
  }

  // ---------- ふく：ぬれると こい ----------
  add('clothes-wet-dark', '320 252', 'うすい あおの Tシャツに コップの みずを こぼすと、ぬれた ところだけ こい あおに みえる', `
    ${bg(252, '#d9b98f')}<path d="M0 52H320M0 112H320M0 172H320M0 232H320M80 0V52M240 52V112M50 112V172M270 172V232" stroke="#c6a273" stroke-width="2"/>
    <g transform="translate(118 30) scale(1.900)"><path transform="translate(3 4)" d="M-20 0L-52 18L-40 42L-27 35V96H27V35L40 42L52 18L20 0Q0 14 -20 0Z" fill="#2a2924" opacity=".15"/>${tee('#a9c8e2', '#c6dcee', '#92b4d2')}<path d="M-48 24L-37 45M48 24L37 45M-27 92H27" stroke="#7fa3c4" stroke-width="1" fill="none"/></g>
    <path d="M169 128Q158 118 146 124Q134 116 126 128Q112 130 116 144Q106 154 116 164Q114 180 130 180Q140 192 152 184Q162 190 169 184Z" fill="#4576a3"/><path d="M169 136Q156 128 148 134Q136 128 132 138Q122 144 128 152Q122 164 134 168Q144 178 156 172Q164 176 169 172Z" fill="#38658f"/>
    <path d="M168 132Q190 124 214 132L218 170Q194 182 168 178Z" fill="#8fc3da" opacity=".85"/><path d="M180 142Q194 137 206 142" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(248 144) rotate(-14)"><path d="M-36 -26L36 -32Q44 0 36 32L-36 26Z" fill="#2a2924" opacity=".12" transform="translate(4 7)"/><path d="M-36 -26L36 -32Q44 0 36 32L-36 26Z" fill="#dff0f5" opacity=".92"/><path d="M-36 6Q0 14 39 8Q40 20 36 32L-36 26Z" fill="#9fcde0"/><ellipse cx="-36" cy="0" rx="9" ry="26" fill="#f3fafb"/><ellipse cx="-36" cy="2" rx="6" ry="21" fill="#b5dae8"/><path d="M36 -32Q44 0 36 32Q30 0 36 -32Z" fill="#a9c6d2"/><path d="M-18 -20L22 -24" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/></g>
    ${drop(178, 200, 4.500, 40, '#8fc3da')}${drop(202, 192, 3.500, 0, '#8fc3da')}
    ${tag(254, 40, 'かわいた ところ', 152, 78)}${tag(240, 222, 'ぬれた ところは こい', 150, 158)}`);

  // ---------- ふく：いとの れきし ----------
  {
    const sci = (x, y, s, o) => person(x, y, s, { top: '#f3f3ec', bottom: '#5a5f70', legs: false, ...o });
    const spool = (x, y, c, d) => `<rect x="${x - 11}" y="${y - 30}" width="22" height="30" fill="${c}"/><rect x="${x + 4}" y="${y - 30}" width="7" height="30" fill="${d}"/><path d="M${x - 11} ${y - 24}H${x + 11}M${x - 11} ${y - 17}H${x + 11}M${x - 11} ${y - 10}H${x + 11}" stroke="${WHITE}" stroke-width="1.400" opacity=".7"/><rect x="${x - 14}" y="${y - 34}" width="28" height="5" rx="2" fill="#a97a55"/><rect x="${x - 14}" y="${y - 3}" width="28" height="5" rx="2" fill="#8a6449"/>`;
    const desk = (x, y) => `<rect x="${x}" y="${y}" width="140" height="8" fill="#b98f62"/><rect x="${x}" y="${y + 6}" width="140" height="4" fill="#97704a"/>`;
    const flask = (x, y, c) => `<path d="M${x - 4} ${y - 26}H${x + 4}V${y - 15}L${x + 13} ${y - 3}Q${x + 14} ${y} ${x + 10} ${y}H${x - 10}Q${x - 14} ${y} ${x - 13} ${y - 3}L${x - 4} ${y - 15}Z" fill="#e8f3f5"/><path d="M${x - 8} ${y - 10}H${x + 8}L${x + 13} ${y - 3}Q${x + 14} ${y} ${x + 10} ${y}H${x - 10}Q${x - 14} ${y} ${x - 13} ${y - 3}Z" fill="${c}"/>`;
    const X = [10, 170], Y = [10, 146, 282];
    const cell = (i, wall, floor, art, a, b, c) => { const x = X[i % 2], y = Y[i >> 1]; return `<g transform="translate(${x} ${y})"><rect width="140" height="124" rx="9" fill="${floor}"/><path d="M0 76V9Q0 0 9 0H131Q140 0 140 9V76Z" fill="${wall}"/>${art}</g>${B(x + 70, y + (c ? 90 : 95), a, 13)}${T(x + 70, y + (c ? 105 : 112), b, 12)}${c ? T(x + 70, y + 119, c, 12) : ''}`; };
    const flax = (x, y, h) => `<path d="M${x} ${y}Q${x - 3} ${y - h / 2} ${x} ${y - h}" stroke="#6b8f5a" stroke-width="2.200" fill="none"/><path d="M${x} ${y - h * 0.4}l-7 -7M${x - 1} ${y - h * 0.55}l7 -7" stroke="#6b8f5a" stroke-width="2.500" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(r => `<ellipse transform="translate(${x} ${y - h}) rotate(${r})" cy="-4" rx="2.800" ry="4.200" fill="#7f94cf"/>`).join('')}<circle cx="${x}" cy="${y - h}" r="2" fill="#f2cf6b"/>`;
    add('clothes-history', '320 418', 'ふくの いとの れきし。3まんねんまえの あまから、1884ねんの ひとの つくる きぬ、1892ねんの ビスコース、1935ねんの ナイロン、1939ねんの ビニロン、1941ねんの ポリエステルへ', `
    ${bg(418, '#d9c4a2')}
    <path d="M150 62Q160 54 172 62M240 130V136Q240 141 200 140H120Q80 139 80 148M150 198Q160 190 172 198M240 266V272Q240 277 200 276H120Q80 275 80 284M150 334Q160 326 172 334" stroke="#c9634e" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${cell(0, '#b7a78f', '#e3d3b4', `<path d="M18 76V52Q22 12 72 12T126 52V76Z" fill="#6b5a4c"/><path d="M0 64H140V76H0Z" fill="#9c8a70"/>${flax(16, 72, 50)}${flax(30, 74, 40)}${flax(8, 74, 32)}
      ${person(68, 78, 1.300, { top: '#a8784c', legs: false, hair: '#3f3530', long: true, arm: '<path d="M-6 -20.500L-4 -13M6 -20.500L12 -17" stroke="#f3cfae" stroke-width="3.600" stroke-linecap="round"/>' })}
      <path d="M62 60Q74 66 84 56Q98 52 104 66" stroke="#c9634e" stroke-width="3" fill="none"/><path d="M62 60Q74 66 84 56Q98 52 104 66" stroke="#e8a08f" stroke-width="3" stroke-dasharray="2 3" fill="none"/><path d="M100 60Q100 74 112 74T124 60Z" fill="#a8674a"/><ellipse cx="112" cy="60" rx="12" ry="3.500" fill="#c9634e"/>`, '3まんねんまえ', 'やせいの あまを', 'よって そめる')}
    ${cell(1, '#f1dfc0', '#e8dcc4', `<rect x="8" y="10" width="30" height="36" rx="15" fill="#cfe3ea"/><path d="M23 10V46M8 30H38" stroke="${WHITE}" stroke-width="2"/>${sci(46, 78, 1.300, { top: '#4a4f5c', hair: '#6b5a4c', mouth: 'M-4.500 -28.500Q-2 -31 0 -29Q2 -31 4.500 -28.500' })}${desk(0, 66)}
      <path d="M84 16V60" stroke="#7d6f60" stroke-width="3"/><path d="M80 18H104" stroke="#7d6f60" stroke-width="3"/><path d="M96 12H108V30L104 40H100L96 30Z" fill="#e8f3f5"/><path d="M96 20H108V30L104 40H100L96 30Z" fill="#e5cf8e"/><path d="M102 40V50Q102 60 112 58" stroke="${WHITE}" stroke-width="2" fill="none"/>${spool(122, 66, '#f7efdc', '#dfd2b4')}`, '1884ねん', 'シャルドネ：', 'ひとの つくる きぬ')}
    ${cell(2, '#cfe0d2', '#dfe3c8', `<path d="M0 60Q60 50 140 58V76H0Z" fill="#8fb583"/>${tree(24, 66, 1.350)}<path d="M8 60" /><ellipse cx="54" cy="66" rx="7" ry="8" fill="#e8c795"/><path d="M54 58H78V74H54A7 8 0 0 0 54 58Z" fill="#8a6449"/><ellipse cx="54" cy="66" rx="6" ry="8" fill="#e8c795"/><ellipse cx="54" cy="66" rx="3" ry="4" fill="#c99b62"/>
      <path d="M88 30H112V52L104 60H96L88 52Z" fill="#cfd9dc"/><path d="M90 36H110V51L103 58H97L90 51Z" fill="#d99a4e"/>${next(80, 44, '#b8703a')}<path d="M98 60V70M102 60V70M100 60V72H122" stroke="${WHITE}" stroke-width="1.800" fill="none"/>${spool(125, 74, '#e59f9b', '#c97d79')}`, '1892ねん', 'ビスコース：', 'きから いと')}
    ${cell(3, '#cfe3ea', '#dbe4e4', `<rect x="92" y="10" width="40" height="22" fill="${WHITE}"/><rect x="96" y="14" width="7" height="14" rx="1" fill="#c9634e"/><rect x="107" y="14" width="7" height="14" rx="1" fill="#5f9f7f"/><rect x="118" y="14" width="7" height="14" rx="1" fill="#e5b844"/><rect x="90" y="29" width="44" height="4" fill="#a97a55"/>
      ${sci(48, 78, 1.400, { hair: '#6b4a35', arm: '<path d="M-6 -21L-9 -13M6 -20.500L15 -23" stroke="#f3f3ec" stroke-width="3.600" stroke-linecap="round"/><circle cx="17" cy="-23.500" r="1.900" fill="#f3cfae"/>' })}<path d="M44 45L48 53L52 45Z" fill="#4f7fa8"/>${desk(0, 66)}${flask(84, 66, '#a9cfe0')}<path d="M74 44Q84 38 84 58" stroke="${WHITE}" stroke-width="2.200" fill="none"/>${spool(120, 66, '#dfe9f2', '#b3c8da')}`, '1935ねん', 'カロザース：', 'ナイロン')}
    ${cell(4, '#e9d9d2', '#ecdccb', `<rect x="10" y="10" width="36" height="28" rx="2" fill="#5f7f6d"/><path d="M16 18H32M16 24H40M16 30H28" stroke="#dfe9dc" stroke-width="2" stroke-linecap="round"/>${sci(68, 78, 1.400, { hair: '#2f2a28' })}<path d="M64 45L68 53L72 45Z" fill="#8a4a44"/><path d="M61 35.500a3.600 3.600 0 1 0 .1 0M75 35.500a3.600 3.600 0 1 0 .1 0M66 37H70" stroke="#3a3833" stroke-width="1.200" fill="none" transform="translate(-.2 -3)"/>${desk(0, 66)}${flask(28, 66, '#e5b844')}${spool(114, 66, '#8fb6d3', '#6a98bd')}`, '1939ねん', 'さくらだ いちろう：', 'ビニロン')}
    ${cell(5, '#c6d1d8', '#d5d9d4', `<path d="M8 76V34L30 22V34L52 22V34L74 22V76Z" fill="#b5705a"/><path d="M58 76V31L74 22V76Z" fill="#96573f"/><path d="M58 8H66V28H58Z" fill="#96573f"/><path d="M62 6Q70 -2 80 5" stroke="#eef1f2" stroke-width="5" fill="none" stroke-linecap="round"/>${[14, 28, 42].map(p => `<rect x="${p}" y="44" width="9" height="12" fill="#f2cf6b"/>`).join('')}<path d="M0 70H140V76H0Z" fill="#8f9b94"/>
      ${person(90, 75, 1.050, { top: '#f3f3ec', bottom: '#4a4f5c', hair: '#8a6449' })}${spool(122, 73, '#9fcf9f', '#79b07c')}`, '1941ねん', 'イギリスで', 'ポリエステル')}`);
  }

  // ---------- ふく：ことば ----------
  add('clothes-words', '320 262', 'ワイシャツの ワイは えいごの ホワイト（しろい）が なまった もの。ティーシャツは ひろげると ティーの もじの かたち', `
    ${bg(262, '#9fb9b0')}<rect x="0" y="0" width="320" height="14" fill="#8a6449"/><rect x="0" y="14" width="320" height="5" fill="#6f4e38"/><rect x="156" y="19" width="8" height="180" fill="#8a6449"/><rect x="161" y="19" width="3" height="180" fill="#6f4e38"/>
    <rect y="196" width="320" height="66" fill="#dcc39c"/><rect y="194" width="320" height="6" fill="#a97a55"/>
    <path d="M0 32H156M164 32H320" stroke="#dfe4e5" stroke-width="5"/>
    <path d="M78 46V38Q78 28 86 32" stroke="#5d6c75" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 62L78 46L104 62" stroke="#a97a55" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M60 56L40 66Q32 70 30 80L18 152L36 156L46 104V182H110V104L120 156L138 152L126 80Q124 70 116 66L96 56L78 74Z" fill="${WHITE}"/><path d="M96 56L116 66Q124 70 126 80L138 152L120 156L110 104V182H94Q100 116 90 62Z" fill="#dcdcd4"/><path d="M46 104L40 86M110 104L116 86" stroke="#cfcfc6" stroke-width="2" stroke-linecap="round"/>
    <path d="M60 56L78 76L66 88L52 60ZM96 56L78 76L90 88L104 60Z" fill="#eceae0"/><path d="M60 56L78 76L66 88M96 56L78 76L90 88" stroke="#c9c8bd" stroke-width="1.600" fill="none"/><path d="M78 76V182" stroke="#c9c8bd" stroke-width="2"/>${[96, 116, 136, 156].map(y => `<circle cx="78" cy="${y}" r="2.400" fill="#a9aaa2"/>`).join('')}<path d="M88 104H104V120H88Z" fill="#d2d2c8"/><path d="M18 146L37 150M138 146L119 150" stroke="#c9c8bd" stroke-width="2"/>
    <rect x="176" y="46" width="134" height="140" rx="6" fill="#c3a57c"/><rect x="180" y="50" width="126" height="132" rx="4" fill="#ead8b8"/>
    <path d="M226 62L184 72V104L214 100V174H272V100L302 104V72L260 62Q243 76 226 62Z" fill="#d9869a"/><path d="M260 62L302 72V104L272 100V174H256Q264 116 250 69Z" fill="#bf6c82"/><path d="M226 62Q243 76 260 62L256 60Q243 70 230 60Z" fill="#a8566c"/>
    <path d="M192 88H294M243 88V166" stroke="${WHITE}" stroke-width="13" stroke-linecap="round" opacity=".88"/>
    ${T(80, 219, 'ホワイト シャツ', 12.500)}${B(80, 245, '→ ワイシャツ', 15)}
    ${T(240, 219, 'ティーの もじの かたち', 12.500)}${B(240, 245, '→ ティーシャツ', 15)}`);

  // ---------- あみもの：いとの わ ----------
  {
    const cols = [['#4f86b4', '#a9cbe3', '#3a6a94'], ['#c9634e', '#e8a08f', '#9c4636']];
    const W = 38, P = 36;
    const loop = (x, y) => `M${x - W / 2} ${y}Q${x - 5} ${y + 2} ${x - 8} ${y - 14}C${x - 10} ${y - 26} ${x - 17} ${y - 30} ${x - 17} ${y - 43}C${x - 17} ${y - 64} ${x + 17} ${y - 64} ${x + 17} ${y - 43}C${x + 17} ${y - 30} ${x + 10} ${y - 26} ${x + 8} ${y - 14}Q${x + 5} ${y + 2} ${x + W / 2} ${y}`;
    const xs = [156, 194, 232, 270, 308], ys = [58, 94, 130, 166, 202, 238];
    const defs = `<path id="knit-loops-r" d="${xs.map(x => loop(x, 0)).join('')}"/><path id="knit-loops-l" d="${xs.map(x => `M${x - 6} -7C${x - 8} -18 ${x - 10} -25 ${x - 13} -29M${x + 6} -7C${x + 8} -18 ${x + 10} -25 ${x + 13} -29`).join('')}"/>`;
    const line = (id, y, c) => [[c[2], 11, 0], [c[0], 8.5, 0], [c[1], 2, -1.5]].map(([k, w, o]) => `<use href="#knit-loops-${id}" x="${o}" y="${y + o}" stroke="${k}" stroke-width="${w}"/>`).join('');
    let k = '';
    ys.forEach((y, i) => { k += line('r', y, cols[i % 2]); if (i) k += line('l', y - P, cols[(i - 1) % 2]); });
    add('knit-loops', '320 256', 'セーターは どうして よく のびるの？ あみもの', `
    <defs><clipPath id="knit-loops-a"><circle cx="232" cy="118" r="74"/></clipPath>${defs}</defs>
    ${bg(256, '#dfe9dc')}<rect y="196" width="320" height="60" fill="#d8bd97"/><path d="M0 196H320V201H0Z" fill="#ecd6b4"/>
    <path d="M34 46H124" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M79 46V30Q79 22 87 25" stroke="#5d6c75" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 44Q79 56 98 44L122 56Q132 62 134 76L142 150L122 154L112 100V178H46V100L36 154L16 150L24 76Q26 62 36 56Z" fill="#c9634e"/><path d="M98 44L122 56Q132 62 134 76L142 150L122 154L112 100V178H98Q106 110 92 48Z" fill="#a84c39"/>
    <path d="M47 92H111V104H47ZM46 118H112V130H46Z" fill="#6a98bd"/><path d="M101 92H111V104H101ZM101 118H112V130H101Z" fill="#4f7fa8"/>
    <path d="M58 43Q79 60 100 43L95 39Q79 50 63 39Z" fill="#8e3b30"/>
    ${[66, 80, 111, 142, 154].map(y => `<path d="M50 ${y}${'l3 4l3 -4'.repeat(9)}" stroke="#e8a08f" stroke-width="1.300" fill="none"/>`).join('')}
    <path d="M46 166H112V180H46ZM15 143L37 147L35 160L13 156ZM143 143L121 147L123 160L145 156Z" fill="#6a98bd"/><path d="M52 167V179M59 167V179M66 167V179M73 167V179M80 167V179M87 167V179M94 167V179M101 167V179M107 167V179M20 145L18 156M26 146L24 157M32 147L30 158M138 145L140 156M132 146L134 157M126 147L128 158" stroke="#4f7fa8" stroke-width="2.200"/>
    ${arrow(20, 178, 270, 14, '#e09d62', 9)}${arrow(138, 178, 90, 14, '#e09d62', 9)}
    <path d="M112 111L190 58L176 164Z" fill="${WHITE}" opacity=".5"/>
    <circle cx="235" cy="122" r="80" fill="#2a2924" opacity=".14"/><circle cx="232" cy="118" r="80" fill="${WHITE}"/><g clip-path="url(#knit-loops-a)"><rect x="150" y="36" width="166" height="166" fill="#f3e6d6"/><g fill="none">${k}</g></g>
    ${tag(79, 218, 'よく のびる', null, null, 13)}${tag(66, 18, 'セーター', null, null, 12)}${tag(206, 234, 'いとの わ', 230, 146, 13)}${T(280, 238.500, 'あみもの', 14)}`);
  }

  // ---------- タオル：みずを すう ----------
  {
    const L = (x, y, h, c, d, w = 7) => `<path d="M${x - 8} ${y}C${x - 15} ${y - h * 0.5} ${x - 13} ${y - h} ${x} ${y - h}S${x + 15} ${y - h * 0.5} ${x + 8} ${y}" stroke="${d}" stroke-width="${w + 2}" fill="none"/><path d="M${x - 8} ${y}C${x - 15} ${y - h * 0.5} ${x - 13} ${y - h} ${x} ${y - h}S${x + 15} ${y - h * 0.5} ${x + 8} ${y}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
    const wet = x => Math.abs(x - 160) < 62;
    add('towel-absorb', '320 250', 'タオルの わに、みずの つぶが すいこまれて いく', `
    ${bg(250, '#dcebee')}${tiles(200)}
    <path d="M160 0V22" stroke="#8fa3ad" stroke-width="26"/><path d="M168 0V22" stroke="#6f8490" stroke-width="10"/><path d="M143 20H177V36Q177 42 171 42H149Q143 42 143 36Z" fill="#b9c7cc"/><path d="M166 20H177V36Q177 42 171 42H164Z" fill="#8fa3ad"/><ellipse cx="160" cy="41" rx="12" ry="3" fill="#5d6c75"/>
    ${drop(160, 58, 6)}${drop(150, 82, 7)}${drop(171, 90, 7.500)}${drop(158, 112, 6)}${drop(134, 106, 5)}${drop(188, 112, 5.500)}
    ${[...Array(12)].map((_, i) => { const x = 2 + i * 29; return L(x, 184, 52, wet(x) ? '#b77f93' : '#d59aa6', wet(x) ? '#9c667b' : '#bd7f8d'); }).join('')}
    <path d="M92 188Q100 150 160 146T228 188Z" fill="#6aa7cc" opacity=".55"/>
    ${[...Array(12)].map((_, i) => { const x = -12 + i * 29; return L(x, 192, 54, wet(x) ? '#cf8fa2' : '#ecb6bf', wet(x) ? '#a96f85' : '#cf919d', 8); }).join('')}
    ${[[133, 168, 4.500], [162, 160, 5], [162, 178, 4], [190, 170, 4.500], [118, 182, 3.500], [204, 184, 3.500], [147, 184, 3.500], [177, 186, 3.500]].map(([x, y, r]) => drop(x, y, r, 0, '#3f86b8')).join('')}
    <rect y="190" width="320" height="60" fill="#d78f9c"/><path d="M0 190H320V196H0Z" fill="#ecb6bf"/><path d="M84 196H236Q226 216 160 216T84 196Z" fill="#b0708a"/><path d="M0 202H320" stroke="#c27a89" stroke-width="2" stroke-dasharray="10 5"/>
    ${arrow(116, 150, 180, 20, '#4f7fa8', 6)}${arrow(206, 150, 180, 20, '#4f7fa8', 6)}
    ${tag(60, 62, 'みずの つぶ', 148, 84, 13)}${tag(264, 92, 'タオルの わ', 249, 139, 13)}
    ${T(160, 236, 'みずが すいこまれて いく', 14)}`);
  }

  // ---------- タオル：おりき ----------
  {
    const xs = [...Array(16)].map((_, i) => 72 + i * 10);
    add('towel-making', '320 268', 'おりきで、わの ある タオルが おられて いく', `
    ${bg(268, '#efe0c8')}<path d="M0 60H320M0 120H320M0 180H320" stroke="#e2cfb0" stroke-width="2"/><rect y="212" width="320" height="56" fill="#bfa27a"/><rect y="209" width="320" height="4" fill="#dcc39c"/>
    <rect x="272" y="26" width="38" height="50" rx="3" fill="${WHITE}"/><rect x="276" y="30" width="30" height="42" fill="#a9cfe0"/><path d="M291 30V72M276 51H306" stroke="${WHITE}" stroke-width="2.500"/>
    ${shadow(146, 238, 118, 7)}
    <rect x="66" y="34" width="162" height="17" rx="8" fill="#f7efdc"/><path d="M66 43H228Q226 51 220 51H74Q67 50 66 43Z" fill="#d9ccae"/><rect x="66" y="55" width="162" height="17" rx="8" fill="#e59f9b"/><path d="M66 64H228Q226 72 220 72H74Q67 71 66 64Z" fill="#c97d79"/>
    <path d="${xs.map(x => `M${x} 51V152`).join('')}" stroke="#fffaf0" stroke-width="2.600"/><path d="${xs.map(x => `M${x + 5} 72q-4 8 0 16t0 16t0 16V152`).join('')}" stroke="#d17f86" stroke-width="2.600" fill="none"/>
    <rect x="58" y="104" width="178" height="7" rx="3" fill="#a97a55"/><rect x="58" y="128" width="178" height="7" rx="3" fill="#8a6449"/><path d="${[...Array(33)].map((_, i) => `M${66.500 + i * 5} 111V128`).join('')}" stroke="#7d6a58" stroke-width="1.300"/>
    <path d="M62 146H214" stroke="#6a98bd" stroke-width="3"/><path d="M206 146Q216 138 232 146Q216 154 206 146Z" fill="#4f7fa8"/><path d="M210 146Q218 141 226 146" stroke="#a9cbe3" stroke-width="2" fill="none"/>
    <rect x="66" y="152" width="162" height="62" fill="#e8a5ae"/><path d="M208 152H228V214H208Z" fill="#cf8792"/>
    ${[158, 169, 180, 191].map((y, k) => `<path d="M${68 + (k % 2) * 4} ${y + 5}${'c-3 -9 11 -9 8 0'.repeat(1)}${[...Array(18)].map(() => 'm0 0c-3 -9 11 -9 8 0').join('')}" stroke="#fbe0e2" stroke-width="2.200" fill="none"/>`).join('')}
    <rect x="60" y="200" width="174" height="24" rx="12" fill="#d98d99"/><path d="M60 212H234Q234 224 222 224H72Q60 224 60 212Z" fill="#b96f7d"/><path d="M72 208${[...Array(18)].map(() => 'm0 0c-3 -9 11 -9 8 0').join('')}" stroke="#fbe0e2" stroke-width="2.200" fill="none"/>
    <path d="M44 24H60V240H44ZM234 24H250V240H234Z" fill="#b98352"/><path d="M54 24H60V240H54ZM244 24H250V240H244Z" fill="#94633a"/><rect x="38" y="16" width="218" height="14" rx="3" fill="#c99563"/><rect x="38" y="24" width="218" height="6" rx="3" fill="#a56f42"/>
    ${[[52, 43], [52, 64], [52, 212], [242, 43], [242, 64], [242, 212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#8d9ca4"/><circle cx="${x - 1}" cy="${y - 1}" r="2.400" fill="#cfd9dc"/>`).join('')}
    ${person(286, 240, 2.050, { top: '#5f9f7f', bottom: '#4f6f8c', hair: '#4a3a30', long: true, arm: '<path d="M-6 -21.500L-15 -24M6 -21.500L8.600 -13.500" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16" cy="-24.200" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${arrow(28, 206, 180, 36, '#e09d62', 9)}
    ${tag(32, 96, 'おりき', 51, 122, 12)}${tag(134, 250, 'わの ある タオル', 134, 188, 13)}`);
  }

  // ---------- タオル：ごわごわ ----------
  {
    const tw = (x, c, l, d, e) => `<path d="M${x} 62H${x + 78}L${x + 82} 104L${x + 77} 142L${x + 84} 172L${x + 52} 168L${x + 28} 173L${x - 5} 167L${x + 2} 130L${x - 3} 96Z" fill="${c}"/><path d="M${x} 62H${x + 24}L${x + 16} 100L${x + 26} 136L${x + 16} 171L${x - 5} 167L${x + 2} 130L${x - 3} 96Z" fill="${l}"/><path d="M${x + 60} 62H${x + 78}L${x + 82} 104L${x + 77} 142L${x + 84} 172L${x + 58} 169L${x + 66} 136L${x + 56} 102Z" fill="${d}"/><path d="M${x + 24} 62L${x + 16} 100L${x + 26} 136L${x + 16} 171M${x + 60} 62L${x + 56} 102L${x + 66} 136L${x + 58} 169M${x + 26} 136L${x + 45} 128L${x + 66} 136M${x + 16} 100L${x + 36} 106L${x + 56} 102" stroke="${e}" stroke-width="1.600" fill="none"/><path d="M${x - 1} 149L${x + 20} 153L${x + 62} 150L${x + 80} 154" stroke="${WHITE}" stroke-width="4" fill="none"/><path d="M${x} 56H${x + 78}V72H${x}Z" fill="${l}"/><path d="M${x} 70H${x + 78}V73H${x}Z" fill="${e}"/>`;
    add('towel-stiff', '320 246', 'ものほしで かわいて、ごわごわに なった タオル', `
    ${bg(246, '#cfe6ee')}${sun(282, 38, 17)}<path d="M282 6V0M310 38H318M302 18L308 12M302 58L308 64M262 18L256 12" stroke="#e5b844" stroke-width="3" stroke-linecap="round"/>${cloud(48, 26, 1)}${cloud(196, 22, 0.7)}
    <path d="M0 150Q80 132 180 146T320 138V246H0Z" fill="#a9c79a"/><path d="M0 196Q140 182 320 194V246H0Z" fill="#8fb583"/>${tree(14, 160, 1.200)}
    <path d="M26 44V214M240 44V214" stroke="#8d9ca4" stroke-width="6" stroke-linecap="round"/><path d="M27.500 44V214M241.500 44V214" stroke="#6f7f88" stroke-width="2.500"/><path d="M12 218H40M226 218H254" stroke="#6f7f88" stroke-width="8" stroke-linecap="round"/><path d="M12 58H254" stroke="#b9a06a" stroke-width="6" stroke-linecap="round"/>
    ${tw(40, '#e3a3ad', '#f0bcc4', '#c98491', '#b8717f')}${tw(142, '#8fb6d3', '#b0cde2', '#6a98bd', '#5583a8')}
    ${shadow(278, 222, 24)}${person(278, 222, 2.100, { top: '#e5b844', bottom: '#4f7fa8', mouth: 'M-1.500 -27Q0 -28.500 1.500 -27', arm: '<path d="M-6 -21.500L-19 -25M6 -21.500L8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-21" cy="-25.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <path d="M222 158L214 152M220 170L212 172M224 182L218 189" stroke="#c97f3e" stroke-width="3" stroke-linecap="round"/>
    ${B(132, 206, 'ごわごわ', 22, '#7a4a30')}${T(132, 233, 'ものほしで かわいた タオル', 13)}`);
  }

  // ---------- タオル：れきし ----------
  {
    const teN = (x, y, w, h) => `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="#5f8fb8"/><path d="M${x + w * 0.76} ${y}H${x + w}V${y + h}H${x + w * 0.7}Z" fill="#49779e"/>${[...Array(Math.round(h / 21))].map((_, j) => [0.2, 0.5, 0.8].map(f => `<circle cx="${(x + w * f).toFixed(1)}" cy="${y + 12 + j * 21}" r="5" fill="${WHITE}" opacity="${f > 0.7 ? 0.8 : 1}"/>`).join('')).join('')}`;
    add('towel-history', '320 256', 'たいらな てぬぐいから、わの ある タオルへ', `
    <defs><clipPath id="towel-history-a"><circle cx="118" cy="150" r="31"/></clipPath><clipPath id="towel-history-b"><circle cx="278" cy="150" r="31"/></clipPath></defs>
    ${bg(256, '#dcebee')}<path d="M160 34H320M160 78H320M160 122H320M160 166H320M200 0V204M250 0V204M300 0V204" stroke="#c4dade" stroke-width="2"/>
    <rect width="156" height="256" fill="#c99f6c"/><path d="M26 0V204M56 0V204M88 0V204M120 0V204" stroke="#b58a58" stroke-width="2"/><rect x="152" width="8" height="256" fill="#7d5a3f"/>
    <rect y="200" width="152" height="56" fill="#dcc39c"/><rect x="160" y="200" width="160" height="56" fill="#c9d6d4"/><rect y="198" width="152" height="4" fill="#a97a55"/><rect x="160" y="198" width="160" height="4" fill="${WHITE}"/>
    <path d="M100 192H146L142 170H104Z" fill="#b07c48" transform="translate(-86 8)"/><path d="M12 178H62V184H12Z" fill="#8a6035"/><ellipse cx="37" cy="178" rx="24" ry="4" fill="#8dc3dc"/>
    <path d="M10 32H140" stroke="#a7a35a" stroke-width="7" stroke-linecap="round"/><path d="M42 29V35M100 29V35" stroke="#7f7b3f" stroke-width="2.500"/>
    <path d="M30 34H78V166H30Z" fill="#2a2924" opacity=".14" transform="translate(5 4)"/>${teN(28, 32, 50, 130)}<path d="M28 28H78V38H28Z" fill="#7ba6c9"/>
    <path d="M176 32H306" stroke="#8fa3ad" stroke-width="6" stroke-linecap="round"/><circle cx="176" cy="32" r="6" fill="#6f8490"/><circle cx="306" cy="32" r="6" fill="#6f8490"/>
    <path d="M194 34H254V172H194Z" fill="#2a2924" opacity=".12" transform="translate(5 4)"/><rect x="190" y="26" width="62" height="142" rx="5" fill="#e3a3ad"/><path d="M234 26H247Q252 26 252 31V163Q252 168 247 168H230Z" fill="#c98491"/><rect x="190" y="26" width="62" height="11" rx="5" fill="#f0bcc4"/>
    ${[48, 60, 72, 84, 96, 108, 120, 132].map((y, i) => `<path d="M${194 + (i % 2) * 4} ${y}${'q3.500 -7 7 0'.repeat(7)}" stroke="#fbe0e2" stroke-width="2" fill="none"/>`).join('')}<path d="M190 146H252M190 154H252" stroke="${WHITE}" stroke-width="3.500"/>
    <path d="M66 128L98 126L92 168Z" fill="${WHITE}" opacity=".55"/><path d="M236 128L256 126L252 168Z" fill="${WHITE}" opacity=".6"/>
    <circle cx="118" cy="150" r="35" fill="${WHITE}"/><g clip-path="url(#towel-history-a)"><rect x="84" y="116" width="70" height="70" fill="#3f688c"/>${[...Array(6)].map((_, i) => [...Array(6)].map((_, j) => (i + j) % 2 ? `<rect x="${86 + i * 11}" y="${117 + j * 11}" width="9.500" height="12" rx="2.500" fill="#8fb6d3"/>` : `<rect x="${84.500 + i * 11}" y="${118 + j * 11}" width="12.500" height="9.500" rx="2.500" fill="#6a98bd"/>`).join('')).join('')}</g>
    <circle cx="278" cy="150" r="35" fill="${WHITE}"/><g clip-path="url(#towel-history-b)"><rect x="244" y="116" width="70" height="70" fill="#f8e6e4"/><rect x="244" y="164" width="70" height="20" fill="#c98491"/>${[250, 264, 278, 292, 306].map(x => `<path d="M${x - 4} 166C${x - 11} 146 ${x - 8} 130 ${x} 130S${x + 11} 146 ${x + 4} 166" stroke="#c98491" stroke-width="6.500" fill="none"/><path d="M${x - 4} 166C${x - 11} 146 ${x - 8} 130 ${x} 130S${x + 11} 146 ${x + 4} 166" stroke="#e8a5ae" stroke-width="4.500" fill="none"/>`).join('')}</g>
    <circle cx="156" cy="100" r="15" fill="${WHITE}"/>${arrow(165, 100, 90, 16, '#c97f3e', 8)}
    ${B(76, 224, 'てぬぐい', 15)}${T(76, 244, 'たいら', 13)}${B(240, 224, 'タオル', 15)}${T(240, 244, 'わが ある', 13)}`);

  // ---------- タオル：ことば ----------
    add('towel-words', '320 260', 'タオルの もとは「あらう」、てぬぐいの もとは「ぬぐう」', `
    ${bg(260, '#dcebee')}<path d="M0 44H158M0 92H158M0 140H158M34 0V200M84 0V200M134 0V200" stroke="#c4dade" stroke-width="2"/><rect x="158" width="162" height="260" fill="#f1dfc0"/><rect x="160" y="204" width="160" height="56" fill="#cba774"/><rect x="156" width="6" height="260" fill="${WHITE}"/>
    <rect x="50" y="10" width="62" height="58" rx="6" fill="#b9d3da"/><path d="M58 60L88 16H104L70 62Z" fill="${WHITE}" opacity=".45"/>
    <path d="M118 60H154" stroke="#8fa3ad" stroke-width="5" stroke-linecap="round"/><path d="M121 58H151V124H121Z" fill="#e3a3ad"/><path d="M142 58H151V124H140Z" fill="#c98491"/>${[72, 82, 92, 102].map(y => `<path d="M122 ${y}${'q3.500 -6 7 0'.repeat(4)}" stroke="#fbe0e2" stroke-width="1.800" fill="none"/>`).join('')}<path d="M121 113H151" stroke="${WHITE}" stroke-width="3"/><rect x="120" y="55" width="32" height="8" rx="3" fill="#f0bcc4"/>
    ${person(76, 176, 2.300, { top: '#e5b844', long: true, hair: '#5a4334', legs: false, arm: ' ' })}
    <path d="M62 128Q50 150 70 154M90 128Q102 150 82 154" stroke="#e5b844" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M62 146L71 154M90 146L81 154" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
    ${[[70, 152, 6], [78, 148, 7], [85, 153, 5.500], [76, 158, 6], [66, 146, 3.500], [90, 144, 3], [96, 134, 2.500]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.35).toFixed(1)}" fill="#a9cfe0"/>`).join('')}
    <path d="M24 166V138Q24 128 34 128H44V136H36V166Z" fill="#8fa3ad"/><path d="M40 138V166" stroke="#8dc3dc" stroke-width="5"/>
    <path d="M0 164H156V178H0Z" fill="#fbfaf4"/><path d="M28 164H124Q120 182 100 182H52Q32 182 28 164Z" fill="#cfd9dc"/><ellipse cx="76" cy="166" rx="48" ry="5" fill="#8dc3dc"/><path d="M0 178H156V260H0Z" fill="#a9c5c4"/><path d="M0 178H156V184H0Z" fill="#8fafae"/>
    <rect x="176" y="18" width="46" height="46" rx="3" fill="#a97a55"/><rect x="180" y="22" width="38" height="38" fill="#cfe3ea"/><path d="M199 22V60M180 41H218" stroke="#a97a55" stroke-width="3"/>${plant(296, 204)}
    ${shadow(240, 206, 34)}${person(240, 206, 2.700, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3530', arm: ' ' })}
    <path d="M225 150Q206 146 212 128M255 150Q274 146 268 128" stroke="#5f9f7f" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M208 122Q222 128 240 127T272 122L276 156Q264 150 258 141Q240 146 222 141Q216 150 204 156Z" fill="#5f8fb8"/><path d="M250 126.500Q262 125 272 122L276 156Q264 150 258 141Q254 142 250 143Z" fill="#49779e"/>${[[215, 131], [212, 145], [229, 134], [243, 135], [257, 133], [268, 131], [270, 145]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.200" fill="${WHITE}"/>`).join('')}<circle cx="212" cy="126" r="5.500" fill="${skin}"/><circle cx="268" cy="126" r="5.500" fill="${skin}"/>
    ${drop(204, 100, 3.500, 20)}${drop(276, 100, 3.500, -20)}
    ${B(78, 214, 'タオル', 16)}${T(78, 240, 'もとは「あらう」', 13.500)}${B(240, 230, 'てぬぐい', 16)}${T(240, 251, 'もとは「ぬぐう」', 13.500)}`);
  }

  // ---------- くつ ----------
  const UP = 'M42 168C38 140 38 112 44 90Q46 84 54 86Q82 96 104 84C118 104 140 120 170 128C212 134 254 136 266 168Z';
  const sole = (g = '') => `<path d="M38 162H268Q280 162 280 178Q280 194 266 194H46Q34 194 34 178Q34 162 38 162Z" fill="${WHITE}"/><path d="M34 180H280Q279 194 266 194H46Q35 194 34 180Z" fill="#d2c9b4"/><path d="M35 172H279" stroke="#c9634e" stroke-width="4"/>${g}`;
  add('shoes-kids', '320 262', 'こどもの くつ。かかとが しっかり、つまさきに すきま、まんなかより まえで まがる', `
    ${bg(262, '#cfe6ee')}${cloud(280, 26, 0.8)}<path d="M0 128Q80 110 170 124T320 114V200H0Z" fill="#a9c79a"/>
    <path d="M262 62V126M304 62V126" stroke="#8d9ca4" stroke-width="4"/><path d="M256 62H310" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/><path d="M276 64V104M290 64V104" stroke="#6f7f88" stroke-width="1.500"/><path d="M272 104H294" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/>
    <rect y="182" width="320" height="80" fill="#dcc79c"/><path d="M0 182H320V187H0Z" fill="#ecdcb8"/>${shadow(158, 206, 126, 9)}
    <g transform="translate(0 10)">
    <path d="M56 0H108V70H56Z" fill="${skin}"/><path d="M94 0H108V70H94Z" fill="${skinD}"/><path d="M50 0H114V22H50Z" fill="#4f6f8c"/><path d="M50 16H114V24H50Z" fill="#3f5a73"/>
    <path d="M95 86Q104 68 122 74Q136 96 148 112L120 118Z" fill="#f0bcc4"/><path d="${UP}" fill="#e3a3ad"/>
<g opacity=".62"><path d="M56 56H108C110 92 130 116 168 130C196 136 232 136 238 148Q242 160 230 161H70Q56 160 55 146Q58 116 56 92Z" fill="${skin}" /><path d="M94 56H108C110 92 130 116 168 130C196 136 232 136 238 148C214 142 172 146 144 132Q106 112 94 56Z" fill="${skinD}"/><path d="M221 147Q229 143 236 148" stroke="#fbead3" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M56 56H108Q109 72 113 82L104 84Q82 96 56 87Z" fill="${skin}"/><path d="M94 56H108Q109 72 113 82L104 84Q98 74 94 56Z" fill="${skinD}"/>
    <path d="M42 168C38 140 38 112 44 90Q46 84 54 86C52 112 50 142 58 168Z" fill="#8f4f63"/><path d="M42 168C38 140 38 112 44 90Q46 85 50 85.500C44 112 44 142 49 168Z" fill="#b0708a"/>
    <path d="M54 86Q82 96 104 84L110 93Q84 108 53 98Z" fill="#d38a97"/><path d="M118 104L138 94L170 162H146Z" fill="#e5b844"/><path d="M132 97L138 94L170 162H160Z" fill="#c4972c"/>
    ${sole('<path d="M196 162L200 194M204 162L208 194" stroke="#a89f88" stroke-width="3"/>' + [48, 62, 76, 90, 104, 118, 132, 146, 160, 174, 188, 222, 236, 250, 264].map(x => `<path d="M${x} 194v-5" stroke="#8a7a69" stroke-width="7"/>`).join(''))}
    <path d="M242 153H258" stroke="#4f7fa8" stroke-width="3"/><path d="M245 149L240 153L245 157M255 149L260 153L255 157" stroke="#4f7fa8" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M226 208Q216 214 200 212" stroke="#c97f3e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M244 192Q240 202 226 208" stroke="#c97f3e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M250 186L250 199L239 193Z" fill="#c97f3e"/></g>
    ${tag(196, 38, 'かかとが しっかり', 48, 126, 12.500)}${tag(246, 124, 'つまさきに すきま', 251, 163, 12)}${tag(114, 230, 'まんなかより まえで まがる', 201, 192, 12)}
    ${T(160, 255, 'こどもの あしに あわせた くつ', 13)}`);

  add('shoes-making', '320 268', 'アッパーを くつがたに かぶせ、ゴムの そこを ぎゅっと おしつけて はる', `
    ${bg(268, '#d5dfdc')}<path d="M0 60H320M0 120H320M80 0V210M240 0V210" stroke="#c4d1cd" stroke-width="2"/><rect y="222" width="320" height="46" fill="#c4b594"/><rect y="219" width="320" height="4" fill="#e0d5ba"/>
    <rect x="6" y="0" width="20" height="224" fill="#7d9a94"/><rect x="18" y="0" width="8" height="224" fill="#63807a"/><rect x="294" y="0" width="20" height="224" fill="#7d9a94"/><rect x="306" y="0" width="8" height="224" fill="#63807a"/><rect x="0" y="0" width="320" height="20" fill="#8fada6"/><rect x="0" y="14" width="320" height="7" fill="#63807a"/>
    <rect x="62" y="20" width="34" height="16" fill="#5d6c75"/><rect x="70" y="34" width="18" height="20" fill="#a9b7bd"/><rect x="81" y="34" width="7" height="20" fill="#81929b"/>
    <path d="M52 104V60Q52 52 60 52H98Q106 52 107 62L112 100Q118 112 128 118L100 124Z" fill="#cfd9dc"/><path d="M92 52H98Q106 52 107 62L112 100Q118 112 128 118L112 120Q94 100 92 52Z" fill="#97a8b0"/><path d="M60 60V84" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(0 -14)"><path d="${UP}" fill="#6a98bd"/><path d="M42 168C38 140 38 112 44 90Q46 84 54 86C52 112 56 142 66 168Z" fill="#4f7fa8"/><path d="M104 84C118 104 140 120 170 128L160 140C132 132 108 114 94 88Z" fill="#8fb6d3"/><path d="M66 150Q120 162 214 154L216 168H66Z" fill="#4f7fa8" opacity=".5"/><path d="M212 168C210 146 220 134 232 134.500C252 139 262 150 268 168Z" fill="${WHITE}"/><path d="M238 136C254 141 262 150 268 168H252C252 154 248 144 238 136Z" fill="#ddd8cb"/>${[[108, 96], [121, 109], [136, 120], [152, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#dfe4e5"/><circle cx="${x}" cy="${y}" r="1.800" fill="#5d6c75"/>`).join('')}</g>
    <g transform="translate(0 6)">${sole([...Array(16)].map((_, i) => `<path d="M${50 + i * 14} 194v-6" stroke="#a89f88" stroke-width="3"/>`).join(''))}</g>
    <rect x="30" y="201" width="256" height="12" rx="3" fill="#8d9ca4"/><rect x="30" y="207" width="256" height="6" rx="3" fill="#6f7f88"/><rect x="138" y="213" width="40" height="12" fill="#5d6c75"/>
    ${arrow(48, 48, 180, 14, '#e09d62', 9)}${arrow(112, 48, 180, 14, '#e09d62', 9)}
    <path d="M52 160H262" stroke="#f2cf6b" stroke-width="3" stroke-dasharray="7 5"/>
    ${arrow(100, 216, 0, 14, '#e09d62', 9)}${arrow(216, 216, 0, 14, '#e09d62', 9)}
    ${tag(196, 46, 'くつがた', 97, 72, 13)}${tag(226, 86, 'アッパー', 184, 126, 13)}${tag(248, 238, 'ゴムの そこ', 262, 192, 12)}
    ${B(108, 255, 'そこを ぎゅっと はる', 14)}`);

  add('shoes-size', '320 262', 'くつの なかに かいて ある「19」と「E」。あしの ながさと まわりの しるし', `
    ${bg(262, '#c9b896')}<path d="M0 62H320M0 124H320M0 186H320M54 0V62M164 62V124M54 124V186M250 0V62M286 124V186" stroke="#b8a681" stroke-width="2"/>
    <path d="M62 60C62 26 86 14 106 18C134 22 146 54 144 88C142 118 130 134 130 168C130 204 120 222 98 222S66 204 68 172C70 138 62 104 62 60Z" fill="#2a2924" opacity=".18" transform="translate(6 6)"/>
    <path d="M56 60C56 24 84 10 106 14C138 18 152 52 149 88C146 118 135 134 135 168C135 208 122 228 98 228S62 208 63 172C64 138 56 104 56 60Z" fill="#fbfaf4"/><path d="M106 14C138 18 152 52 149 88C146 118 135 134 135 168C135 208 122 228 98 228C120 214 124 190 124 164C126 126 142 98 138 62C134 34 122 20 106 14Z" fill="#d2cbb8"/>
    <path d="M62 60C62 28 86 17 105 20C132 24 145 54 143 86C141 116 129 134 129 168C129 202 119 221 98 221S68 204 69 172C70 138 62 104 62 60Z" fill="#6a98bd"/><path d="M118 25C137 36 145 60 143 86C141 116 129 134 129 168C129 202 119 221 98 221C114 204 116 184 116 162C118 122 134 96 131 62C129 44 124 32 118 25Z" fill="#4f7fa8"/>
    <path d="M76 108C76 92 88 86 102 86S130 92 129 110C128 130 121 146 121 168C121 196 114 212 98 212S77 196 77 172C78 146 76 130 76 108Z" fill="#8a4a44"/><path d="M80 116C80 104 90 98 102 98S125 104 124 116C122 134 117 148 117 168C117 192 111 206 98 206S81 192 81 172C82 150 80 134 80 116Z" fill="#f3e3c4"/><path d="M80 116C80 104 90 98 102 98S125 104 124 116L123 122Q102 108 81 124Z" fill="#cfb88e"/>
    <path d="M64 56C66 34 84 22 104 24C126 26 138 46 138 60Q100 46 64 56Z" fill="#fbfaf4"/><path d="M116 27C130 34 138 48 138 60Q130 56 122 54Q124 38 116 27Z" fill="#ddd8cb"/>
    <path d="M82 68L122 74M80 80L124 84" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    ${B(100, 158, '19', 27, '#2f6a9c')}${B(99, 185, 'E', 20, '#b8602a')}
    <path d="M190 34H306V214H190Z" fill="${WHITE}"/><path d="M306 34L310 38V218H194L190 214H306Z" fill="#a8966f"/>
    <path d="M221 212H291M209 46H288" stroke="#a9c3d6" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M228 96C228 76 246 72 262 74C282 78 292 90 289 112C286 134 278 148 278 176C278 200 270 212 257 212S236 200 237 178C238 150 228 124 228 96Z" fill="${skin}"/><path d="M276 80C290 88 291 102 289 112C286 134 278 148 278 176C278 200 270 212 257 212C268 196 266 178 267 160C268 128 284 110 276 80Z" fill="${skinD}"/>
    <rect x="226" y="46" width="20" height="42" rx="10" fill="${skin}"/><rect x="247" y="50" width="12" height="32" rx="6" fill="${skin}"/><rect x="260" y="55" width="11" height="28" rx="5.500" fill="${skin}"/><rect x="271.500" y="63" width="10" height="24" rx="5" fill="${skin}"/><rect x="281" y="73" width="9" height="22" rx="4.500" fill="${skinD}"/><rect x="230" y="49" width="12" height="10" rx="5" fill="#fbead3"/>
    <path d="M226 104Q258 120 291 106" stroke="#d98a4a" stroke-width="7" fill="none"/><path d="M226 104Q258 120 291 106" stroke="#f2c083" stroke-width="2" fill="none" stroke-dasharray="3 5"/>
    <path d="M209 52V206" stroke="#4f7fa8" stroke-width="4"/><path d="M209 46L202 57H216ZM209 212L202 201H216Z" fill="#4f7fa8"/>
    ${tag(249, 22, 'あしの ながさ', null, null, 13)}${tag(259, 144, 'まわり', 258, 112, 13)}
    ${T(160, 250, 'くつの なかの かず', 14)}`);

})();
