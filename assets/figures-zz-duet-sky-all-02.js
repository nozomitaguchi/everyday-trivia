// 説明図：そらとけしき その2（ゆき・あめ・たいよう）
(() => {
  const { INK, WHITE, T, tag, arrow, shadow, cloud, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const stars = (c, l) => `<path d="${l.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  // ゆきの けっしょう（えだ 6ぽん）
  const flake = (x, y, r, c, w) => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0 0V${-r}M${f1(-r * 0.24)} ${f1(-r * 0.92)}L0 ${f1(-r * 0.7)}L${f1(r * 0.24)} ${f1(-r * 0.92)}M${f1(-r * 0.24)} ${f1(-r * 0.62)}L0 ${f1(-r * 0.4)}L${f1(r * 0.24)} ${f1(-r * 0.62)}"/>`).join('')}</g>`;
  // ひかりの すじが まわりに でる たいよう
  const rays = (x, y, a, b, n, c, w) => `<path d="${Array.from({ length: n }, (_, i) => { const t = i / n * 6.2832; return `M${f1(x + Math.cos(t) * a)} ${f1(y + Math.sin(t) * a)}L${f1(x + Math.cos(t) * b)} ${f1(y + Math.sin(t) * b)}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

  // ---------- ゆきは なぜ しろい ----------
  const grain = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -10L9 -5V5L0 10L-9 5V-5Z" fill="#fffdf8"/><path d="M0 0L9 -5V5L0 10Z" fill="#c3d6e2"/><path d="M0 0L0 10L-9 5V-5Z" fill="#e3edf2"/></g>`;
  add('snow-white', '320 226', 'むしめがねで みた ゆきの ひとつぶは すきとおって いる。でも おなじ つぶが つもった ゆきは まっしろ', `${back('snow-white-s', 226, [[0, '#7d9fbc'], [1, '#c3d6e0']])}
    <path d="M0 150Q60 122 120 142T230 136T320 146V226H0Z" fill="#a9c1d0"/><path d="M0 178Q80 166 170 176T320 172V226H0Z" fill="#dbe7ec"/>
    ${flake(200, 32, 10, WHITE, 1.8)}${flake(246, 20, 8, WHITE, 1.6)}${flake(294, 38, 10, WHITE, 1.8)}${flake(222, 62, 7, WHITE, 1.500)}${flake(270, 60, 7, WHITE, 1.500)}
    <path d="M118 128L146 160" stroke="#8a5c3a" stroke-width="13" stroke-linecap="round"/><path d="M121 128L148 159" stroke="#b0835a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="82" cy="86" r="61" fill="#fffdf8"/><circle cx="82" cy="86" r="53" fill="#6f9cba"/><path d="M29 98Q56 84 84 98T135 92A53 53 0 0 1 31 102Z" fill="#a9c1d0"/>${tree(66, 116, 1.25, "#4f8570")}<path d="M40 118Q82 104 124 118A53 53 0 0 1 40 118Z" fill="#e3edf1"/>
    <path d="M82 50L113 68V104L82 122L51 104V68Z" fill="#e6f4fa" opacity=".42"/><path d="M82 86L113 68V104L82 122Z" fill="#cfe8f3" opacity=".3"/><path d="M82 50L113 68V104L82 122L51 104V68ZM82 86V122M82 86L51 68M82 86L113 68" stroke="#fffdf8" stroke-width="2.600" stroke-linejoin="round" fill="none"/><path d="M60 78V94M90 60L100 66" stroke="#fffdf8" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M41 62Q52 42 72 39" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
    ${arrow(178, 96, 90, 26, '#e09d62', 11)}
    ${shadow(246, 182, 66, 7, 0.16)}<path d="M180 182C186 136 206 92 246 92S306 136 312 182Q246 190 180 182Z" fill="#fffdf8"/><path d="M262 94C294 104 308 146 312 182Q284 187 256 187Q286 142 262 94Z" fill="#dbe6ed"/>
    ${[[232, 112, 0.8, 10], [250, 108, 0.7, 40], [218, 134, 0.9, 25], [240, 130, 0.9, -8], [262, 128, 0.8, 18], [206, 158, 0.9, 5], [228, 154, 1, 34], [250, 152, 1, 12], [274, 150, 0.9, -14], [200, 176, 0.7, 20], [240, 174, 0.8, -10], [264, 172, 0.9, 30], [290, 174, 0.8, 8]].map(a => grain(...a)).join('')}
    ${tag(82, 207, 'ひとつぶ：すきとおる', null, null, 13)}${tag(242, 207, 'つもると：まっしろ', null, null, 13)}`);

  // ---------- あまつぶの かたち ----------
  add('rain-drop-shape', '320 210', 'あまつぶは なみだの かたちでは ない。ちいさい つぶは まるく、おおきい つぶは したが ひらたい おまんじゅうの かたち', `${back('rain-drop-shape-s', 210, [[0, '#8fa9ba'], [1, '#dbe8ea']])}${cloud(50, 8, 2, '#c3cfd6')}${cloud(156, 2, 2.2, '#b3c0c9')}${cloud(268, 8, 2.1, '#c3cfd6')}
    <path d="M22 58v18M102 48v16M120 118v18M204 60v18M216 122v16M306 60v18M14 128v16M308 128v14" stroke="#7ba0bb" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M60 48C68 68 86 82 86 104A26 26 0 0 1 34 104C34 82 52 68 60 48Z" fill="#b4c6d0"/><path d="M60 48C68 68 86 82 86 104A26 26 0 0 1 64 129.700C78 112 70 74 60 48Z" fill="#97aebb"/>
    <path d="M36 66L84 122M84 66L36 122" stroke="#c9584a" stroke-width="9" stroke-linecap="round"/>
    <circle cx="160" cy="98" r="19" fill="#6aabd3"/><path d="M168 80.800A19 19 0 0 1 149 113.500Q172 108 168 80.800Z" fill="#4a88b8"/><ellipse cx="153" cy="90" rx="4.500" ry="6" transform="rotate(35 153 90)" fill="#fffdf8" opacity=".85"/>
    <path d="M216 116C212 74 236 60 260 60S308 74 304 116Q303 124 294 124H226Q217 124 216 116Z" fill="#6aabd3"/><path d="M280 64Q308 78 304 116Q303 124 294 124H240Q296 116 280 64Z" fill="#4a88b8"/><path d="M230 92Q234 76 248 71" stroke="#fffdf8" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>
    ${tag(60, 156, 'なみだがた', null, null, 13)}${[[160, 'ちいさい：', 'まる'], [260, 'おおきい：', 'まんじゅう']].map(([x, a, b]) => `<g class="lb"><rect x="${x - 41}" y="138" width="82" height="37" rx="12" fill="${WHITE}"/>${T(x, 153, a, 13)}${T(x, 169, b, 13)}</g>`).join('')}${tag(160, 194, 'あまつぶの ほんとうの かたち', null, null, 13)}`);

  // ---------- なかや うきちろう ----------
  add('snow-nakaya', '320 226', 'なかや うきちろうは、ゆきの けっしょうを くわしく しらべ、1936ねんに せかいで はじめて じんこうの ゆきを つくった', `${back('snow-nakaya-s', 226, [[0, '#8fb0c6'], [1, '#d3e2e8']])}
    <path d="M0 60H132V150H0Z" fill="#6f93ad"/><path d="M6 66H62V144H6ZM70 66H126V144H70Z" fill="#b7d0dc"/><path d="M6 118Q36 106 62 116V144H6ZM70 114Q98 104 126 118V144H70Z" fill="#f1f5f5"/>${flake(24, 86, 8, WHITE, 1.6)}${flake(108, 84, 8, WHITE, 1.6)}
    <path d="M0 176H320V226H0Z" fill="#9a6d4b"/><path d="M0 176H320V184H0Z" fill="#b98a62"/>
    <path d="M22 180C22 150 34 138 54 136H92C112 138 124 150 124 180Z" fill="#3f7a5f"/><path d="M92 136C112 138 124 150 124 180H100Q104 156 88 136Z" fill="#2f624c"/><path d="M58 134L73 160L88 134Z" fill="#fffdf8"/><path d="M70 144H76L78 170L73 176L68 170Z" fill="#7c4a3c"/><path d="M58 134L50 142L68 172L73 160ZM88 134L96 142L78 172L73 160Z" fill="#54937a"/>
    <path d="M64 120H82V138Q73 148 64 138Z" fill="#dfb48f"/><circle cx="73" cy="98" r="30" fill="#f3cfae"/><path d="M84 70Q103 78 103 98T80 127Q98 104 84 70Z" fill="#e6b994"/><circle cx="43" cy="100" r="6" fill="#f3cfae"/><circle cx="103" cy="100" r="6" fill="#e6b994"/><path d="M42 96C38 68 54 60 74 60S108 68 104 96C100 84 96 80 90 78C78 82 60 80 52 78C48 82 46 88 42 96Z" fill="#3f342d"/>
    <circle cx="62" cy="100" r="2.800" fill="${INK}"/><circle cx="84" cy="100" r="2.800" fill="${INK}"/><path d="M56 92q6 -4 11 -1M79 91q6 -3 11 1" stroke="#3f342d" stroke-width="2.600" stroke-linecap="round" fill="none"/><circle cx="54" cy="110" r="4.500" fill="#e3aab2"/><circle cx="92" cy="110" r="4.500" fill="#e3aab2"/><path d="M66 113Q73 119 80 113" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <path d="M114 176L148 150" stroke="#3f7a5f" stroke-width="17" stroke-linecap="round"/><circle cx="153" cy="147" r="8" fill="#f3cfae"/><path d="M150 151L180 130" stroke="#6b4c36" stroke-width="7" stroke-linecap="round"/>
    <circle cx="232" cy="92" r="70" fill="#c49a5a"/><circle cx="232" cy="92" r="63" fill="#33507d"/><path d="M232 29A63 63 0 0 1 232 155Q276 92 232 29Z" fill="#2b4570"/>${flake(232, 92, 50, '#e9f4f9', 5)}<path d="M232 80L242.400 86V98L232 104L221.600 98V86Z" fill="#a9cde2" stroke="#e9f4f9" stroke-width="3" stroke-linejoin="round"/>
    <path d="M184 62Q194 44 212 38" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>
    ${tag(224, 178, '1936ねん じんこうの ゆき', null, null, 12)}${tag(160, 207, 'ゆきを しらべた なかや うきちろう', null, null, 13)}`);

  // ---------- 雨の よみかた ----------
  const say = (x, y, s, ax, ay) => `<path d="M${ax} ${ay}L${x - 32} ${y}" stroke="#4f86b8" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><path transform="translate(${x} ${y})" d="M0 -44C10 -28 30 -16 30 6A30 30 0 0 1 -30 6C-30 -16 -10 -28 0 -44Z" fill="#6aabd3"/><path transform="translate(${x} ${y})" d="M0 -44C10 -28 30 -16 30 6A30 30 0 0 1 8 34.900C26 14 14 -20 0 -44Z" fill="#5190bd"/><path d="M${x - 21} ${y + 4}Q${x - 21} ${y - 8} ${x - 13} ${y - 16}" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/><g class="lb">${T(x, y + 13, s, 19, '#fffdf8', 'middle', 700)}</g>`;
  add('rain-snow-words', '320 224', 'あめの じは「あめ」「あま」「さめ」と よみかたが かわる', `${back('rain-snow-words-s', 224, [[0, '#a9c3d0'], [1, '#e4eeee']])}${cloud(60, 14, 2, '#c5d2d9')}${cloud(190, 6, 2.2, '#b7c6cf')}${cloud(300, 18, 1.8, '#c5d2d9')}
    <path d="M174 40v14M288 48v14M156 190v14M300 176v14M176 104v12M24 48v12M240 190v14" stroke="#7ba0bb" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <rect x="22" y="56" width="122" height="124" rx="14" fill="#5b7488" opacity=".22"/><rect x="18" y="50" width="122" height="124" rx="14" fill="${WHITE}"/><path d="M28 112H130M79 60V164" stroke="#d9e3e6" stroke-width="2" stroke-dasharray="4 5"/><g class="lb">${T(79, 148, '雨', 100, '#33507d', 'middle', 700)}</g>
    ${say(212, 66, 'あめ', 146, 94)}${say(276, 124, 'あま', 146, 116)}${say(206, 168, 'さめ', 146, 142)}`);

  // ---------- あめの におい ----------
  const puffs = [[30, 134], [52, 112], [44, 84], [84, 128], [104, 98], [92, 70], [132, 134], [150, 108], [142, 80], [176, 124], [184, 92]];
  add('rain-smell', '320 226', 'あめが ふりはじめると、つちっぽい「あめの におい」が する', `${back('rain-smell-s', 226, [[0, '#93adbc'], [1, '#e2e6dc']])}${cloud(46, 12, 2, '#b9c6cd')}${cloud(150, 4, 2.3, '#a7b5be')}${cloud(264, 12, 2.1, '#b9c6cd')}
    <path d="M0 146Q70 134 150 144T320 140V226H0Z" fill="#a9c49a"/><path d="M0 162Q90 152 190 160T320 158V226H0Z" fill="#a87a52"/><path d="M0 162Q90 152 190 160T320 158V166Q250 170 190 169T0 172Z" fill="#c29468"/><g fill="#8a613f"><ellipse cx="36" cy="196" rx="7" ry="5"/><ellipse cx="96" cy="184" rx="6" ry="4"/><ellipse cx="190" cy="186" rx="7" ry="5"/><ellipse cx="292" cy="198" rx="7" ry="5"/></g>
    <g fill="#7a5436" opacity=".7"><ellipse cx="60" cy="164" rx="11" ry="3"/><ellipse cx="118" cy="162" rx="11" ry="3"/><ellipse cx="164" cy="165" rx="11" ry="3"/></g><path d="M50 158l-5 -7M70 158l5 -7M108 156l-5 -7M128 156l5 -7M154 159l-5 -7M174 159l5 -7" stroke="#5f9cc6" stroke-width="2.500" stroke-linecap="round"/>
    ${[[64, 60], [120, 54], [164, 66], [28, 56], [206, 54], [296, 58], [72, 98], [124, 116], [166, 140], [18, 108], [304, 110]].map(([x, y]) => drop(x, y, 5.5, 0, '#5f9cc6')).join('')}
    <path d="M48 146q-9 -12 0 -24t0 -24M108 142q-9 -12 0 -24t0 -24M158 146q-9 -12 0 -24t0 -24" stroke="#9a86bd" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".45"/>
    ${puffs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#8a77b3"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.500" fill="#d8cee8"/>`).join('')}
    <path d="M198 104Q212 92 226 98" stroke="#9a86bd" stroke-width="3.500" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>
    ${shadow(256, 192, 28)}<path d="M247 160V188M266 160V188" stroke="#4f6f8c" stroke-width="13" stroke-linecap="round"/><path d="M238 184H252V192H234Q234 186 238 184ZM260 184H274V192H256Q256 186 260 184Z" fill="#d9a441"/><path d="M243 122H270Q278 125 278 138L281 168Q256 176 232 168L236 138Q236 125 243 122Z" fill="#e0b24c"/><path d="M270 122Q278 125 278 138L281 168Q272 171 264 172Q270 146 262 122Z" fill="#c4922f"/>
    <path d="M242 132L230 152M272 132L284 152" stroke="#c4922f" stroke-width="10" stroke-linecap="round"/><circle cx="229" cy="156" r="5.500" fill="#f3cfae"/><circle cx="285" cy="156" r="5.500" fill="#f3cfae"/>
    <circle cx="256" cy="98" r="27" fill="#f3cfae"/><path d="M229 96C226 74 240 66 256 66S286 74 283 96C278 86 270 82 260 82C246 84 236 84 229 96Z" fill="#5a4334"/><path d="M239 97q5 4 9 0M257 97q5 4 9 0" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M250 103q2.500 3 5 0" stroke="#d79a78" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="238" cy="107" r="4.500" fill="#e3aab2"/><circle cx="270" cy="107" r="4.500" fill="#e3aab2"/><path d="M247 112Q253 117 259 112" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    ${tag(130, 208, 'あめの においの ひみつ', null, null, 14)}`);

  // ---------- たいようの まんなか ----------
  add('sun-shine', '320 236', 'たいようの まんなかで、すいその つぶが くっついて ヘリウムに なり、ひかりが うまれる', `<defs><radialGradient id="sun-shine-g"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#f6cf6a"/><stop offset=".78" stop-color="#ecac48"/><stop offset="1" stop-color="#dd8a3c"/></radialGradient></defs>${back('sun-shine-s', 236, [[0, '#232947'], [1, '#494a78']])}${stars('#fdf3cf', [[20, 30], [48, 92], [14, 150], [58, 190], [296, 28], [262, 14], [310, 96], [278, 190], [304, 160], [90, 12]])}
    <circle cx="160" cy="104" r="100" fill="#ecac48" opacity=".16"/><circle cx="160" cy="104" r="92" fill="#ecac48" opacity=".25"/><circle cx="160" cy="104" r="84" fill="url(#sun-shine-g)"/><path d="M98 66q10 -8 18 0t18 -2M196 44q9 6 18 2M208 140q9 -7 17 0M94 142q9 7 18 0" stroke="#f9e2a0" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
    ${rays(160, 104, 47, 68, 12, '#fffdf2', 5)}
    <circle cx="160" cy="104" r="41" fill="#fffdf2" opacity=".75"/><circle cx="160" cy="104" r="36" fill="#d9583f"/><path d="M160 68A36 36 0 0 1 160 140Q186 104 160 68Z" fill="#bd4433"/>
    <circle cx="160" cy="104" r="26" fill="#ffd98a" opacity=".45"/>${[[150, 94], [170, 94], [150, 114], [170, 114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fffdf8"/><path d="M${x + 4} ${y - 9.2}A10 10 0 0 1 ${x - 5} ${y + 8.7}Q${x + 8} ${y + 4} ${x + 4} ${y - 9.2}Z" fill="#d8dde8"/>`).join('')}
    ${tag(160, 217, 'まんなかで つぶが くっつく', null, null, 14)}`);

  // ---------- あなで うつす ----------
  add('sun-pinhole', '320 226', 'かみの ちいさな あなを とおった ひかりが、じめんに まるい たいようの かたちを うつす', `${back('sun-pinhole-s', 226, [[0, '#8fc3dd'], [1, '#e6f1ee']])}${cloud(262, 40, 1.1)}${cloud(196, 26, 0.7)}
    <circle cx="66" cy="28" r="23" fill="#f2c95c" opacity=".35"/><circle cx="66" cy="28" r="15" fill="#f2c14c"/>
    <path d="M0 158Q80 144 170 154T320 150V226H0Z" fill="#a5cf90"/><path d="M0 172Q90 164 180 168T320 166V226H0Z" fill="#8cbf78"/>
    <path d="M78 198Q140 182 200 181L214 180Q222 170 250 171T278 184T246 197Q214 197 206 190Q150 192 100 202Z" fill="#33503a" opacity=".42"/>
    <path d="M77 38L164 111L162 114Z" fill="#fbeaa8" opacity=".9"/><path d="M163 112L232 184H258Z" fill="#fbeaa8" opacity=".5"/>
    <ellipse cx="245" cy="184" rx="14" ry="6" fill="#fff3bd"/><ellipse cx="245" cy="184" rx="9.500" ry="4" fill="#fffdf2"/>
    <g transform="translate(-22 0)"><path d="M104 160V194M116 160V194" stroke="#4f6f8c" stroke-width="12" stroke-linecap="round"/><path d="M99 197H112M112 197H125" stroke="#5a4334" stroke-width="8" stroke-linecap="round"/>
    <path d="M98 122H120Q127 126 127 138L130 168Q111 174 92 168L93 138Q93 126 98 122Z" fill="#cf5a4a"/><path d="M98 122H107Q98 144 101 171Q96 170 92 168L93 138Q93 126 98 122Z" fill="#b04235"/></g>
    <path d="M90 134L141 131" stroke="#b04235" stroke-width="10" stroke-linecap="round"/><circle cx="145" cy="131" r="5.500" fill="#f3cfae"/>
    <path d="M142 136L187 91.500" stroke="#c9b78f" stroke-width="7"/><path d="M141 133.500L186 89.500" stroke="#fffdf8" stroke-width="6"/><circle cx="163.500" cy="111.500" r="3" fill="#8a6a35"/><circle cx="163.500" cy="111.500" r="1.700" fill="#fff3bd"/>
    <g transform="translate(-22 0) rotate(24 112 112)"><circle cx="112" cy="98" r="25" fill="#f3cfae"/><path d="M136 97q7 2 1 7z" fill="#f3cfae"/><path d="M126 77C112 64 84 70 85 98C85 114 94 122 104 123C100 112 102 104 107 101C106 92 116 88 126 77Z" fill="#5a4334"/><circle cx="127" cy="98" r="2.600" fill="${INK}"/><circle cx="121" cy="108" r="4" fill="#e3aab2"/><path d="M126 112q4 2 7 -1" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M105 102q5 -2 5 4t-6 4" fill="#e6b994"/></g>
    ${tag(160, 212, 'あなを とおして たいようを うつす', null, null, 13)}`);

  // ---------- たいようは なにいろ ----------
  add('sun-color', '320 214', 'うちゅうから みると しろい たいよう、ゆうがたは あかい たいよう、えでは あかや きいろ', `<defs><linearGradient id="sun-color-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2543"/><stop offset="1" stop-color="#3f4270"/></linearGradient><linearGradient id="sun-color-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a739c"/><stop offset=".6" stop-color="#efae84"/></linearGradient></defs>
    <rect width="106" height="214" fill="url(#sun-color-a)"/><rect x="106" width="108" height="214" fill="url(#sun-color-b)"/><rect x="214" width="106" height="214" fill="#c69a6b"/>
    ${stars('#eef0f6', [[14, 40], [92, 34], [88, 128], [12, 118], [26, 140]])}<circle cx="53" cy="86" r="36" fill="#fffdf8" opacity=".14"/><circle cx="53" cy="86" r="30" fill="#fffdf8" opacity=".25"/><circle cx="53" cy="86" r="24" fill="#fffdf8"/><path d="M0 164Q53 134 106 164V214H0Z" fill="#4f8fc2"/><path d="M12 158Q24 150 40 152Q46 160 34 166Q18 168 12 158ZM62 152Q82 152 92 160Q84 170 72 164Z" fill="#6aa874"/>
    <path d="M114 58h34M168 70h38M122 82h22" stroke="#f6c3a2" stroke-width="5" stroke-linecap="round" opacity=".8"/><circle cx="160" cy="118" r="37" fill="#f3a36c" opacity=".5"/><circle cx="160" cy="118" r="26" fill="#d24f3b"/><path d="M106 126H214V214H106Z" fill="#5b7f9e"/><path d="M106 126H214V130H106Z" fill="#7d9cb3"/><path d="M142 136H178M148 144H172M144 152H176M152 160H168" stroke="#e88a63" stroke-width="4" stroke-linecap="round"/><path d="M112 148h12M194 142h12M116 164h14M190 160h14" stroke="#7d9cb3" stroke-width="3" stroke-linecap="round"/>
    <path d="M225 40L308 34L313 154L230 160Z" fill="#8a6440" opacity=".4"/><path d="M222 36L305 30L310 150L227 156Z" fill="#fffdf4"/>
    ${rays(255, 68, 19, 26, 8, '#ecb93f', 4)}<circle cx="255" cy="68" r="14" fill="#ecb93f"/><path d="M247 64l8 -7M248 71l14 -12M253 77l12 -10" stroke="#f6d781" stroke-width="2.500" stroke-linecap="round"/>
    ${rays(277, 114, 20, 27, 8, '#d24f3b', 4)}<circle cx="277" cy="114" r="15" fill="#d24f3b"/><path d="M268 110l9 -8M269 118l15 -13M275 124l12 -10" stroke="#ea8c78" stroke-width="2.500" stroke-linecap="round"/><path d="M234 146q8 -12 16 0M238 134v12M246 134v12" stroke="#5aa57e" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g transform="translate(236 172) rotate(-14)"><rect x="-10" y="-5" width="30" height="10" rx="2" fill="#ecb93f"/><path d="M20 -5L29 -1.500V1.500L20 5Z" fill="#c9952c"/></g><g transform="translate(282 170) rotate(10)"><rect x="-10" y="-5" width="30" height="10" rx="2" fill="#d24f3b"/><path d="M20 -5L29 -1.500V1.500L20 5Z" fill="#a93c2d"/></g>
    <path d="M106 0V214M214 0V214" stroke="${WHITE}" stroke-width="4"/>
    ${tag(53, 18, 'うちゅう', null, null, 13)}${tag(160, 18, 'ゆうがた', null, null, 13)}${tag(267, 18, 'え', null, null, 13)}${tag(160, 197, 'たいようは なにいろ？', null, null, 14)}`);

  // ---------- きんせいで きょりを はかる ----------
  add('sun-history', '320 226', 'ちきゅうの ちがう ばしょから みると、たいようの まえを とおる きんせいの いちが ずれて みえる', `<defs><radialGradient id="sun-history-g" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fbe69a"/><stop offset=".6" stop-color="#f2c14c"/><stop offset="1" stop-color="#e2914a"/></radialGradient></defs>${back('sun-history-s', 226, [[0, '#232947'], [1, '#494a78']])}${stars('#fdf3cf', [[20, 28], [84, 20], [132, 44], [10, 176], [96, 168], [150, 184], [308, 14], [120, 14], [314, 188]])}
    <circle cx="236" cy="100" r="82" fill="#f2b34a" opacity=".2"/><circle cx="236" cy="100" r="74" fill="url(#sun-history-g)"/><path d="M184 60q9 -7 17 0M262 52q9 6 16 1M268 146q8 -6 15 0" stroke="#fbe9ae" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M176 66L300 78M176 122L300 134" stroke="#8a5a2c" stroke-width="2.500" stroke-dasharray="6 5" stroke-linecap="round"/>
    <path d="M52 78L228 128M52 122L228 72" stroke="#fdf3cf" stroke-width="2.200" stroke-dasharray="3 5" stroke-linecap="round"/>
    <circle cx="228" cy="71" r="7.500" fill="#4a3a30"/><circle cx="228" cy="127" r="7.500" fill="#4a3a30"/>
    <circle cx="129.500" cy="100" r="10" fill="#dcb98a"/><path d="M133 90.700A10 10 0 0 1 125 109Q136 102 133 90.700Z" fill="#b98f5e"/>
    <circle cx="38" cy="100" r="30" fill="#5b98c8"/><path d="M20 82Q30 72 44 76Q46 88 34 92Q24 94 20 82ZM34 104Q48 98 58 106Q56 122 44 124Q34 116 34 104Z" fill="#6aa874"/><path d="M50 72.500A30 30 0 0 1 28 128.300Q62 112 50 72.500Z" fill="#26365a" opacity=".28"/><circle cx="52" cy="78" r="4.500" fill="#cf5a4a" stroke="${WHITE}" stroke-width="1.800"/><circle cx="52" cy="122" r="4.500" fill="#cf5a4a" stroke="${WHITE}" stroke-width="1.800"/>
    ${tag(40, 152, 'ちきゅう', null, null, 13)}${tag(122, 72, 'きんせい', null, null, 13)}${tag(160, 207, 'きんせいの ずれで きょりを はかる', null, null, 13)}`);

  // ---------- たいようの よびかた ----------
  const bub = (x, y, w, s, size, tail) => `<g class="lb"><path d="${tail}" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="16" fill="${WHITE}"/>${T(x, y + size * 0.36, s, size, '', 'middle', 700)}</g>`;
  add('sun-words', '320 236', 'たいようの よびかた。ひ、おひさま、おてんとさま、たいよう、サン', `${back('sun-words-s', 236, [[0, '#86bedb'], [1, '#e3f0ec']])}${cloud(24, 78, 0.8)}${cloud(300, 74, 0.8)}
    <circle cx="160" cy="80" r="56" fill="#f2c95c" opacity=".3"/>${rays(160, 80, 44, 55, 12, '#efb544', 6)}<circle cx="160" cy="80" r="36" fill="#f2c14c"/><path d="M174 47A36 36 0 0 1 146 113Q186 98 174 47Z" fill="#e5a53a"/><path d="M137 70Q141 58 152 54" stroke="#fbe9ae" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M0 176Q80 162 170 172T320 168V236H0Z" fill="#8cbf78"/><path d="M0 200Q110 190 200 198T320 196V236H0Z" fill="#74ab66"/>
    ${shadow(56, 203, 18)}${person(56, 204, 1.6, { top: '#c9634e', long: true })}${shadow(160, 203, 18)}${person(160, 204, 1.6, { top: '#5b8fb8', bottom: '#5a5a72', hair: '#3f342d' })}${shadow(264, 203, 18)}${person(264, 204, 1.6, { top: '#e0b24c', hair: '#8a5c3a' })}
    ${bub(36, 32, 38, 'ひ', 16, 'M50 38L66 50L44 46Z')}${bub(268, 32, 86, 'おひさま', 15, 'M236 36L218 50L246 46Z')}${bub(56, 118, 104, 'おてんとさま', 14, 'M48 130L57 143L66 130Z')}${bub(264, 118, 86, 'たいよう', 15, 'M255 130L264 143L273 130Z')}
    <g class="lb"><rect x="194" y="150" width="50" height="26" rx="13" fill="${WHITE}"/><path d="M200 164L182 166L200 172Z" fill="${WHITE}"/>${T(219, 168, 'サン', 14, '', 'middle', 700)}</g>
    ${tag(160, 220, 'たいようの いろいろな よびかた', null, null, 13)}`);
})();
