// きほんの図：そらとけしき その2（ほし・にじ・かぜ・うみ・かげ・きせつ）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, sun, tree, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const puff = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const twinkle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".18"/><path transform="translate(${x} ${y})" d="M0 ${-r}Q${f1(r * 0.13)} ${f1(-r * 0.13)} ${r} 0Q${f1(r * 0.13)} ${f1(r * 0.13)} 0 ${r}Q${f1(-r * 0.13)} ${f1(r * 0.13)} ${-r} 0Q${f1(-r * 0.13)} ${f1(-r * 0.13)} 0 ${-r}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.25)}" fill="${WHITE}"/>`;
  // 正面をむいて 手をふる子。c を渡すと一色（かげ用）。(0,0) が足もと、高さ約120
  const kid = (c, top = '#cf5a4a', dark = '#b04235') => { const k = a => c || a; return `<path d="M-9 -34L-10 -4M9 -34L10 -4" stroke="${k('#4f6f8c')}" stroke-width="12" stroke-linecap="round"/><path d="M-15 0h8M7 0h8" stroke="${k('#5a4334')}" stroke-width="9" stroke-linecap="round"/><path d="M-15 -62L-27 -40M15 -64L31 -88" stroke="${k(top)}" stroke-width="10" stroke-linecap="round"/><circle cx="-29" cy="-35" r="5.500" fill="${k('#f3cfae')}"/><circle cx="33" cy="-94" r="5.500" fill="${k('#f3cfae')}"/><path d="M-13 -72H13Q19 -70 19 -60L18 -32Q0 -27 -18 -32L-19 -60Q-19 -70 -13 -72Z" fill="${k(top)}"/><circle cy="-92" r="22" fill="${k('#f3cfae')}"/><path d="M-24 -92C-26 -112 -14 -120 0 -120S26 -112 24 -92C20 -100 12 -104 4 -103C-8 -103 -18 -102 -24 -92Z" fill="${k('#5a4334')}"/>${c ? '' : `<path d="M13 -72Q19 -70 19 -60L18 -32Q12 -30 6 -29.500Q12 -50 6 -72Z" fill="${dark}"/><circle cx="-8" cy="-91" r="2.600" fill="${INK}"/><circle cx="8" cy="-91" r="2.600" fill="${INK}"/><circle cx="-14" cy="-84" r="4" fill="#e3aab2"/><circle cx="14" cy="-84" r="4" fill="#e3aab2"/><path d="M-5 -83Q0 -78 5 -83" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`}`; };

  // ---------- ほし ----------
  add('star-basics', '320 240', 'よぞらの ほしは、たいようと おなじ「じぶんで ひかる」てんたい。とても とおいので ちいさな てんに みえる', `${back('star-basics-s', 240, [[0, '#262b4b'], [1, '#57548a']])}<defs><radialGradient id="star-basics-b" cx=".4" cy=".36" r=".7"><stop offset="0" stop-color="#fbe69a"/><stop offset=".6" stop-color="#f2c14c"/><stop offset="1" stop-color="#e2914a"/></radialGradient></defs>
    <g stroke="#fdf3cf" stroke-linecap="round" stroke-width="2.600"><path d="M22 70h.1M150 22h.1M40 148h.1M306 118h.1M288 180h.1M222 40h.1M100 88h.1M18 194h.1M14 24h.1M206 150h.1M300 152h.1"/></g>
    ${twinkle(58, 44, 12, '#f6d880')}${twinkle(120, 34, 8, '#b9dcec')}${twinkle(212, 100, 9, '#ee9d80')}${twinkle(28, 112, 7, '#fdf6dc')}${twinkle(284, 136, 6, '#b9dcec')}
    <path d="M260.600 24L109 88.500M289.300 60L191.500 193" stroke="#f0e2b0" stroke-width="1.800" stroke-dasharray="5 5"/>
    <circle cx="270" cy="46" r="24" fill="#6d6aa0" opacity=".55"/><circle cx="270" cy="46" r="24" fill="none" stroke="#f0e2b0" stroke-width="2"/>${twinkle(270, 46, 14, '#f6d880')}
    <circle cx="136" cy="152" r="69" fill="#3a3d66"/><circle cx="136" cy="152" r="69" fill="none" stroke="#f0e2b0" stroke-width="3"/><circle cx="136" cy="152" r="58" fill="#f2b34a" opacity=".22"/><circle cx="136" cy="152" r="50" fill="#f2b34a" opacity=".35"/><circle cx="136" cy="152" r="42" fill="url(#star-basics-b)"/>
    <path d="M110 138q8 -6 14 0t14 -1M142 126q7 -5 13 0M120 168q8 6 15 0t15 2" fill="none" stroke="#fbe9ae" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M118 122q6 5 12 0M144 146q7 5 14 0M108 156q5 5 10 1M146 178q6 3 10 -2" fill="none" stroke="#e09d4c" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>
    ${tag(62, 224, 'じぶんで ひかる', null, null, 13)}<g class="lb"><rect x="216" y="196" width="100" height="38" rx="14" fill="${WHITE}"/>${T(266, 212, 'ちかくで みると', 12)}${T(266, 228, 'たいよう', 13)}</g>`);

  // ---------- にじ ----------
  const bow = ['#cf5a4a', '#e39a55', '#ecc452', '#5aa57e', '#5f9cc6', '#4b6aa3', '#8272b4'];
  // 円すいの底のふち（だ円）。(cx,cy) 中心・rx,ry。角度 a は上が 0
  const on = (a, k = 1) => [f1(258 + Math.sin(a) * 40 * k), f1(196 - Math.cos(a) * 148 * k)];
  const drops = [-1.3, -0.7, -0.2, 0.7, 1].map(a => on(a));
  const eye = [98, 153];
  add('rainbow-basics', '320 236', 'にじは、そらにうかんでいるものではない。じぶんのめにむかってくるひかりのむき。めをてっぺんにしたえんすいのうえのあめつぶから、ひかりがとどく', `${back('rainbow-basics-s', 236, [[0, '#a9cbd8'], [1, '#e3efee']])}
    <path d="M214 20H320V200H196Z" fill="#8fb0c0" opacity=".42"/><path d="${[[222, 44], [240, 38], [300, 40], [312, 60], [226, 78], [206, 58], [306, 108], [282, 46], [216, 116], [312, 150], [272, 90], [246, 104], [268, 140], [240, 150]].map(([x, y]) => `M${x} ${y}l-3 9`).join('')}" stroke="#dcebf1" stroke-width="2" stroke-linecap="round"/>
    ${sun(20, 134, 13)}
    <path d="M${eye}L${on(-0.12)}A40 148 0 0 1 298 196H218Z" fill="#fbeebb" opacity=".5"/><path d="M${eye}L${on(-0.12)}A40 148 0 0 0 218 196Z" fill="#fff8dc" opacity=".55"/>
    <g fill="none" stroke-width="3">${bow.map((c, i) => `<path d="M${f1(218 + i * 2)} 196A${f1(40 - i * 2)} ${f1(148 - i * 2.8)} 0 0 1 ${f1(298 - i * 2)} 196" stroke="${c}"/>`).join('')}</g>
    ${puff('#8593a0', [[222, 20, 15], [250, 25, 15], [282, 25, 16], [312, 20, 16]])}${puff('#a9b5bf', [[218, 12, 15], [242, 6, 20], [272, 6, 22], [304, 8, 20]])}
    <path d="M0 194Q80 186 160 192T320 190V236H0Z" fill="#9cc787"/><path d="M0 214Q90 206 180 212T320 208V236H0Z" fill="#83b574"/>
    ${drops.map(([x, y]) => { const d = Math.hypot(x - eye[0], y - eye[1]), u = (x - eye[0]) / d, v = (y - eye[1]) / d; return `<path d="M${f1(x - u * 8)} ${f1(y - v * 8)}L${f1(eye[0] + u * 24)} ${f1(eye[1] + v * 24)}" stroke="#e08a3e" stroke-width="1.800" stroke-dasharray="6 4"/>`; }).join('')}
    <path d="M116 142L107 151L118 155Z" fill="#e08a3e" stroke="#e08a3e" stroke-width="2" stroke-linejoin="round"/>
    ${drops.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="4.600" fill="#7fb8da"/><circle cx="${f1(x - 1.4)}" cy="${f1(y - 1.6)}" r="1.500" fill="${WHITE}"/>`).join('')}
    <g transform="translate(32 0)">${shadow(54, 212, 20, 3.4, 0.16)}<path d="M50 190V208M59 190V208" stroke="#4f6f8c" stroke-width="7" stroke-linecap="round"/><path d="M49 210h7M58 210h7" stroke="#5a4334" stroke-width="5" stroke-linecap="round"/><path d="M46 168H61Q65 170 65 178L66 193Q55 197 43 193L43 178Q43 170 46 168Z" fill="#6a98bd"/><path d="M46 168H52Q48 180 49 195Q46 194 43 193L43 178Q43 170 46 168Z" fill="#4f7fa8"/><path d="M55 174L58 188" stroke="#4f7fa8" stroke-width="6" stroke-linecap="round"/><circle cx="59" cy="192" r="3.400" fill="#f3cfae"/>
    <circle cx="55" cy="154" r="15" fill="#f3cfae"/><path d="M69 153q5 2 1 5z" fill="#f3cfae"/><path d="M62 141C54 134 38 138 38 154C38 164 44 169 50 169C48 163 49 158 52 156C52 150 58 148 62 141Z" fill="#5a4334"/><circle cx="64" cy="153" r="2.300" fill="${INK}"/><circle cx="60" cy="160" r="2.800" fill="#e3aab2"/><path d="M63 163q3 1 5 -1" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>
    ${tag(200, 222, 'めが てっぺんの えんすい', null, null, 13)}`);

  // ---------- かぜ ----------
  add('wind-blow', '320 236', 'おひさまで あたたまった じめんの うえで くうきが のぼる。まわりの くうきが よこから ながれこんで、かぜに なる', `<defs><linearGradient id="wind-blow-s" x1="0" x2="1" y1="0" y2="0"><stop offset=".3" stop-color="#f6dcb8"/><stop offset=".62" stop-color="#cfe3e8"/></linearGradient></defs><rect width="320" height="236" fill="url(#wind-blow-s)"/>
    ${sun(28, 28, 16)}
    ${puff('#8dbb9a', [[214, 178, 22], [244, 172, 26], [282, 170, 28], [312, 178, 24]])}
    <path d="M0 186H176Q190 182 210 182H320V236H0Z" fill="#8fbe7b"/><path d="M0 186H168Q156 198 164 210T152 236H0Z" fill="#dda56e"/><path d="M0 186H168Q163 191 161 196H0Z" fill="#e9bb88"/><path d="M20 206h16M70 202h22M118 208h14" stroke="#c98d55" stroke-width="3" stroke-linecap="round"/>
    ${tree(250, 192, 1.25, '#4f9a6e')}${tree(292, 190, 1.4, '#5fa678')}
    <path d="M32 176q-7 -9 0 -18t0 -18t0 -18t0 -18M86 176q-7 -9 0 -18t0 -18t0 -18t0 -18M140 176q-7 -9 0 -18t0 -18t0 -18t0 -18" stroke="#e8894a" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".45"/>
    ${arrow(62, 78, 0, 94, '#d9704c', 13)}${arrow(110, 78, 0, 94, '#d9704c', 13)}
    ${arrow(178, 118, -78, 104, '#7fb0cf', 11)}${arrow(150, 160, -90, 154, '#4f86b8', 22)}
    <path d="M204 186V126" stroke="#8a6246" stroke-width="4" stroke-linecap="round"/><circle cx="204" cy="125" r="3.400" fill="#e5b844"/><path d="M203 130C192 124 186 138 172 132L176 142L170 150C186 156 192 144 203 148Z" fill="#cf5a4a"/><path d="M203 139C192 134 186 146 176 142L170 150C186 156 192 144 203 148Z" fill="#b04235"/>
    ${tag(96, 52, 'あたたまった くうき', null, null, 13)}${tag(256, 88, 'まわりの くうき', null, null, 13)}<g class="lb">${T(254, 165, 'かぜ', 14.5, '#fff', 'middle', 700)}</g>
    ${tag(78, 222, 'あったかい じめん', null, null, 13)}${tag(248, 222, 'すずしい ところ', null, null, 13)}`);

  // ---------- うみ ----------
  const cup = (x, w, d, salt) => `${shadow(x, 238, 36, 5, 0.18)}<path d="M${x - 34} 150H${x + 34}L${x + 26} 232Q${x} 240 ${x - 26} 232Z" fill="#eef6f8" opacity=".85"/><path d="M${x - 32} 168Q${x} 162 ${x + 32} 168L${x + 25} 229Q${x} 236 ${x - 25} 229Z" fill="${w}"/><path d="M${x + 14} 166Q${x + 24} 166 ${x + 32} 168L${x + 25} 229Q${x + 16} 232 ${x + 8} 232.500Q${x + 16} 200 ${x + 14} 166Z" fill="${d}"/><ellipse cx="${x}" cy="168" rx="32" ry="4.500" fill="${WHITE}" opacity=".45"/><ellipse cx="${x}" cy="150" rx="34" ry="5" fill="none" stroke="${WHITE}" stroke-width="2.500"/><path d="M${x - 24} 160L${x - 18} 222" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".75"/><g fill="${WHITE}">${salt.map(([a, b, r]) => `<rect x="-3.400" y="-3.400" width="6.800" height="6.800" rx="1" transform="translate(${x + a} ${b}) rotate(${r})"/>`).join('')}</g>`;
  add('sea-salty', '320 276', 'かわの みずの コップと うみの みずの コップ。かわの みずは しょっぱくない。うみの みずには しおが たくさん とけて いて しょっぱい', `${back('sea-salty-s', 276, [[0, '#a9d2e2'], [0.4, '#e2f0ee']])}
    <path d="M150 74H320V136H150Z" fill="#4f8fb5"/><path d="M150 74H320V82H150Z" fill="#3f7da3"/><path d="M206 92h24M262 88h26M236 106h30M290 104h18M196 118h20" stroke="#8fc0d6" stroke-width="3" stroke-linecap="round"/>
    <path d="M-10 84L44 20L70 50L88 34L140 84Z" fill="#8a9a94"/><path d="M44 20L70 50L88 34L140 84H76Q70 60 44 20Z" fill="#6f807c"/><path d="M44 20L28 39L37 44L44 38L52 45L59 38ZM88 34L79 42L86 46L92 43L99 45Z" fill="${WHITE}"/>
    <path d="M0 78Q60 70 116 76Q160 84 176 104Q184 122 200 136H0Z" fill="#9cc787"/><path d="M0 108Q60 100 110 118L130 136H0Z" fill="#83b574"/>
    <path d="M53 70C66 82 34 92 60 100C92 108 116 100 184 114Q188 122 194 128C150 124 104 122 58 116C10 106 50 88 49 72Z" fill="#8cc4dc"/><path d="M60 106Q90 113 120 110M136 114Q156 116 172 119" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round" fill="none" opacity=".85"/>
    ${tree(18, 100, 0.8)}${tree(122, 96, 0.7, '#4f8f6c')}
    <rect y="134" width="320" height="142" fill="#e6cba0"/><path d="M0 134H320V142H0Z" fill="#f2dfbd"/><path d="M0 256H320V276H0Z" fill="#d8b683"/>
    ${cup(84, '#a5d3e4', '#8cc1d6', [[4, 206, 20]])}${cup(236, '#5f9fc4', '#4b8ab2', [[-16, 184, 12], [2, 180, 40], [18, 188, 20], [-8, 200, 60], [12, 204, 10], [-18, 214, 34], [2, 218, 18], [16, 220, 50], [-2, 190, 25], [22, 204, 70], [-14, 226, 8], [8, 228, 30]])}
    ${tag(92, 90, 'かわ', 88, 109, 13)}${tag(270, 58, 'うみ', 252, 97, 13)}
    ${tag(84, 257, 'しょっぱくない', null, null, 14)}${tag(236, 257, 'しょっぱい', null, null, 14)}`);

  // ---------- かげ ----------
  add('shadow-shape', '320 240', 'はれた ひ、じめんに じぶんと おなじ かたちの かげが できる', `${back('shadow-shape-s', 240, [[0, '#8fc7dd'], [0.5, '#dff0f0']])}${sun(40, 40, 20)}
    ${puff(WHITE, [[196, 26, 10], [210, 20, 13], [226, 27, 10]])}
    ${puff('#8dbb9a', [[-4, 128, 24], [28, 126, 22], [180, 128, 20], [212, 124, 24], [250, 126, 22], [290, 122, 26], [322, 128, 22]])}
    <path d="M0 128Q160 118 320 128V240H0Z" fill="#a9d08f"/><path d="M0 160Q160 146 320 162V240H0Z" fill="#98c57f"/>
    <g transform="translate(100 172) matrix(1.080 0 -1.100 -.45 0 0)">${kid('#5d8a55')}</g>
    <g transform="translate(100 172)">${kid()}</g>
    <path d="M18 196q3 -10 8 -13M22 197q4 -8 9 -9M60 222q3 -10 8 -13M64 223q4 -8 9 -9M288 190q3 -10 8 -13M292 191q4 -8 9 -9" stroke="#7bab64" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(286, 218, 'かげ', 236, 218, 14)}<g class="lb"><path d="M166 74L146 84L170 86Z" fill="${WHITE}"/><rect x="162" y="44" width="146" height="50" rx="18" fill="${WHITE}"/>${T(235, 65, 'どうして おなじ', 14)}${T(235, 84, 'かたちに なるの？', 14)}</g>`);

  // ---------- きせつ ----------
  // かげの長さ＝せの高さ÷tan（高度）。夏 77.8°・冬 30.9°
  const S = 0.46, H = 120 * S;
  const cast = (x, len, c) => `<g fill="${c}"><path d="M${x - 5} 183L${f1(x + len * 0.72)} ${184}Q${f1(x + len * 0.78)} 190 ${f1(x + len * 0.72)} 193L${x - 3} 189Z"/><ellipse cx="${f1(x + len * 0.86)}" cy="188.500" rx="${f1(Math.max(len * 0.14, 5))}" ry="5.500"/></g>`;
  const L1 = H / Math.tan(77.8 * Math.PI / 180), L2 = H / Math.tan(30.9 * Math.PI / 180);
  add('seasons-summer-winter', '320 240', 'なつの おひさまは たかく、かげは みじかい。ふゆの おひさまは ひくく、かげは ながい。どうして なつは あつくて ふゆは さむいの？', `${bg(240, '#9bd0e4')}<path d="M160 0H320V240H160Z" fill="#c2cfdf"/>
    <path d="M0 176Q80 168 160 174V240H0Z" fill="#a3cb8c"/><path d="M160 174Q240 168 320 176V240H160Z" fill="#f4f6f8"/><path d="M160 206Q240 198 320 208V240H160Z" fill="#dde5ee"/><path d="M0 206Q80 198 160 204V240H0Z" fill="#8cbd78"/>
    <path d="M126 180L124 140H132L134 180Z" fill="#8a6246"/>${puff('#3f8260', [[112, 130, 17], [134, 134, 18], [146, 122, 13]])}${puff('#559f73', [[110, 122, 16], [128, 110, 20], [144, 120, 14]])}
    <path transform="translate(116 -2)" d="M172 180Q177 160 176 138M176 156L166 142M176 150L188 134M176 140L171 126M182 142L183 131" stroke="#7a5a4a" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${sun(47, 36, 15)}<g fill="${WHITE}">${[[196, 48, 3], [222, 22, 3.4], [250, 60, 3], [300, 72, 3], [232, 92, 2.6], [312, 100, 3], [262, 92, 2.6], [176, 150, 2.6], [260, 130, 2.6], [190, 78, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    ${cast(66, L1, '#6fa25f')}${cast(222, L2, '#a3b0c4')}
    <path d="M${f1(66 - (186 - 50) / Math.tan(77.8 * Math.PI / 180) + L1)} 50L${f1(66 + L1)} 186" stroke="#e08a3e" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M${f1(222 + L2 - 116)} ${f1(186 - 116 * Math.tan(30.9 * Math.PI / 180))}L${f1(222 + L2)} 186" stroke="#e08a3e" stroke-width="2" stroke-dasharray="5 4"/>
    ${sun(f1(222 + L2 - 130), f1(186 - 130 * Math.tan(30.9 * Math.PI / 180)), 11)}
    <g transform="translate(66 184) scale(${S})">${kid('', '#e5b844', '#c99a30')}</g><g transform="translate(222 184) scale(${S})">${kid('', '#6a98bd', '#4f7fa8')}<path d="M-17 -72Q0 -64 17 -72V-64Q0 -56 -17 -64ZM6 -62h9v20h-9z" fill="#c9634e"/></g>
    <rect x="158" width="4" height="240" fill="${WHITE}"/>
    ${tag(114, 24, 'なつ', null, null, 15)}${tag(288, 24, 'ふゆ', null, null, 15)}${tag(160, 224, 'どうして なつは あつくて、ふゆは さむいの？', null, null, 12.5)}`);
})();
