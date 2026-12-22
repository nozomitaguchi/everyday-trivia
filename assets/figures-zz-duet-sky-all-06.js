// 説明図：そらとけしき その6（かげ・きせつ・つき）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const DAY = [[0, '#7fbbdb'], [1, '#e2f0ee']], NIGHT = [[0, '#232a4a'], [1, '#4c5480']];
  const dots = (l, c = '#eef0f6') => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // 2だんの 名札
  const two = (x, y, a, b, w, z = 13) => `<g class="lb"><rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="12" fill="${WHITE}"/>${T(x, y - 3, a, z, '', 'middle', 700)}${T(x, y + 13, b, 12)}</g>`;
  // ちきゅう（半径 r）。side は かげの むき（0=みぎが かげ）
  const earth = (x, y, r, half) => `<g transform="translate(${x} ${y}) scale(${f1(r / 2) / 10})"><circle r="23" fill="#8fc0dc" opacity=".22"/><circle r="20" fill="#5b97c4"/><path d="M-14 -10C-10 -17 -2 -18 3 -15C7 -13 6 -8 2 -7C-2 -5 -3 -1 -7 -1C-11 -2 -16 -5 -14 -10ZM4 1C9 -2 16 1 16 5C14 12 9 17 5 17C2 13 4 9 2 6C1 4 2 2 4 1Z" fill="#6bab78"/><path d="M-7 -18.500Q0 -21.500 7 -18.700Q0 -16 -7 -18.500ZM-15 7Q-9 4 -4 7T4 6Q-1 10 -7 9.500T-15 7ZM5 -6Q10 -9 16 -6Q11 -4 5 -6Z" fill="${WHITE}" opacity=".85"/>${half ? '<path d="M0 -20A20 20 0 0 1 0 20Z" fill="#1c2547" opacity=".55"/>' : '<path d="M8 -18.300A20 20 0 0 1 8 18.300A24 24 0 0 0 8 -18.300Z" fill="#1f2b4f" opacity=".28"/>'}</g>`;
  // つきの もよう（半径 40 の ざひょう）。c = [まるの色, うみの色, あかるい点の色]
  const YEL = ['#f2e2a4', '#d9c27c', '#fbf2cc'], GRY = ['#e4dfd1', '#aaa69c', '#f4f1e6'];
  const maria = c => `<path d="M-14 -29C-4 -32 2 -24 1 -17C0 -9 -8 -6 -14 -8C-18 -4 -17 4 -20 9C-24 13 -33 9 -34 0C-35 -8 -30 -13 -26 -15C-26 -22 -21 -27 -14 -29ZM5 -22C11 -25 17 -20 16 -14C22 -13 26 -7 24 -2C29 1 29 9 24 10C20 9 19 5 16 5C15 10 10 11 9 6C10 1 6 -2 6 -7C2 -10 1 -19 5 -22ZM-13 9C-7 7 0 10 -1 16C-3 22 -10 23 -14 19C-17 23 -24 21 -23 15C-21 11 -17 13 -13 9Z" fill="${c[1]}"/><ellipse cx="29" cy="-13" rx="4" ry="5" fill="${c[1]}"/><circle cx="-4" cy="31" r="2.600" fill="${c[2]}"/><circle cx="-13" cy="-1" r="2" fill="${c[2]}"/><circle cx="14" cy="24" r="2.400" fill="${c[1]}" opacity=".6"/><circle cx="6" cy="-32" r="1.800" fill="${c[1]}" opacity=".6"/>`;
  // みちかけ。k は ひかる わりあい、みぎが ひかる。rot で まわす
  const phase = (x, y, r, k, rot = 0, c = YEL, dark = '#454c6b') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}${k >= 1 ? '' : `<path d="M0 -40.300A40.300 40.300 0 0 0 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 0 : 1} 0 -40.300Z" fill="${dark}"/>`}</g>`;
  const glow = (x, y, r, c = '#f4e6ae') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.5)}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${f1(r * 1.22)}" fill="${c}" opacity=".18"/>`;
  const note = (y, s, z = 13, x = 160) => tag(x, y, s, null, null, z);

  // ---------- かげの れきし ----------
  add('shadow-history', '320 236', 'むかしの ひとは、ぼうの かげで、ピラミッドの たかさや ちきゅうの おおきさを はかろうと した', `${back('shadow-history-s', 236, [[0, '#8cc3dc'], [0.62, '#f6ecd2']])}${sun(286, 34, 17)}${cloud(52, 58, 0.8)}
    <path d="M0 146Q60 134 130 144T320 138V236H0Z" fill="#ecd6a4"/><path d="M0 172Q90 160 190 172T320 166V236H0Z" fill="#e3c68c"/>
    <path d="M36 158L10 184L128 176Z" fill="#a98a58" opacity=".55"/>
    <path d="M106 54L34 158L126 176Z" fill="#c79c5c"/><path d="M106 54L126 176L184 156Z" fill="#efcf8e"/>
    <path d="M90 78L111 84L117 78M74 101L115 109L134 100M58 124L119 134L151 122M45 142L123 155L168 139" stroke="#a97f45" stroke-width="1.300" opacity=".45" fill="none"/>
    <path d="M236 184L238 189L176 199L175 196Z" fill="#a98a58" opacity=".75"/><path d="M233 118H240V188Q236.500 190 233 188Z" fill="#8a5c3a"/><path d="M237 118H240V188L237 189Z" fill="#b98556"/>
    <path d="M268 51L176 197" stroke="#e08a3e" stroke-width="2" stroke-dasharray="5 4"/>
    ${shadow(284, 194, 17)}${person(286, 194, 1.45, { top: '#f1ebdc', bottom: '#d8cdb4', hair: '#4a3a30', arm: '<path d="M-6 -21.500L-13 -17M6 -21.500L8.600 -13.500" stroke="#e2d9c2" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-16.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${tag(160, 22, 'かげで はかる', null, null, 14)}${tag(84, 214, 'ピラミッド', 92, 150, 13)}${tag(232, 220, 'ぼう', 236, 172, 13)}`);

  // ---------- つきかげ ----------
  add('shadow-words', '320 230', '「つきかげ」は つきが おとす かげでは なく、つきの ひかりの こと', `${back('shadow-words-s', 230, [[0, '#1f2748'], [0.6, '#4a5a88']])}
    ${dots([[24, 24, 1.3], [58, 52, 1], [96, 20, 1.2], [140, 40, 1], [178, 18, 1.2], [300, 30, 1.2], [16, 74, 1], [306, 96, 1]])}
    <path d="M214 70L150 230H318L262 66Z" fill="#f6e9b4" opacity=".16"/><path d="M224 74L190 230H286L252 72Z" fill="#f6e9b4" opacity=".2"/>
    ${glow(238, 52, 27)}${phase(238, 52, 27, 1)}
    <path d="M0 146Q50 116 104 140T210 142T320 128V230H0Z" fill="#2f4766"/><path d="M0 170Q90 156 200 164T320 160V230H0Z" fill="#3b5f62"/>
    <ellipse cx="238" cy="194" rx="74" ry="24" fill="#5d7da6"/><ellipse cx="238" cy="196" rx="68" ry="20" fill="#48689a"/>
    <path d="M222 183H254M212 191H264M220 199H258M228 207H250" stroke="#f6e6a8" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M306 212Q304 186 296 172M311 212Q313 188 318 176M300 214Q296 196 288 190" stroke="#c9c48e" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M296 172q-6 -2 -9 4M288 190q-6 -1 -8 5" stroke="#e8dfb0" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${shadow(118, 212, 24)}<path d="M84 200H152V206H84Z" fill="#a9774c"/><path d="M84 206H152V210H84Z" fill="#7d5636"/><path d="M90 210H96V220H90ZM140 210H146V220H140Z" fill="#6b4a30"/>
    ${person(104, 212, 1.35, { top: '#c9634e', bottom: '#4f6f8c' })}${person(133, 212, 1.15, { top: '#e5b844', bottom: '#7a6a9a', long: true })}
    <g class="lb"><path d="M94 96H214" stroke="${WHITE}" stroke-width="1.500"/><circle cx="214" cy="96" r="3.500" fill="${WHITE}"/><rect x="28" y="74" width="132" height="46" rx="14" fill="${WHITE}"/>${T(94, 93, 'つきかげ ＝', 15, '', 'middle', 700)}${T(94, 112, 'つきの ひかり', 15, '', 'middle', 700)}</g>`);

  // ---------- かげの いろ ----------
  const sil = '<path d="M-5 -1H-1L0 -10L1 -1H5L5.600 -13L7 -20L9 -13L10.500 -13.500L7 -23Q4 -24 3 -24A9 9 0 1 0 -3 -24Q-6 -24 -7 -23L-10.500 -13.500L-9 -13L-7 -20L-5.600 -13Z"/>';
  add('shadow-color', '320 236', 'はれた ひの かげは まっくろでは なく、すこし あおっぽい', `${back('shadow-color-s', 236, [[0, '#4f9fd2'], [0.5, '#c9e6f0']])}${sun(44, 38, 19)}${cloud(128, 30, 0.8)}
    <g fill="#7fae8c"><circle cx="8" cy="112" r="20"/><circle cx="38" cy="116" r="16"/><circle cx="276" cy="114" r="18"/><circle cx="306" cy="108" r="22"/></g>
    <path d="M0 122H320V236H0Z" fill="#f4f1e8"/><path d="M0 122H320V127H0Z" fill="#d9d5c8"/><path d="M0 158H320M0 198H320M46 127L4 236M112 127L96 236M178 127L188 236M244 127L282 236" stroke="#dedacd" stroke-width="2"/>
    <g fill="#8fa5d4" transform="translate(92 174) matrix(2.450 0 -3.200 -1.200 0 0)">${sil}</g>
    ${person(92, 174, 2.45, { top: '#e5b844', bottom: '#7a5a45' })}
    <g class="lb"><path d="M156 72L132 86L162 90Z" fill="${WHITE}"/><rect x="152" y="54" width="150" height="54" rx="18" fill="${WHITE}"/>${T(227, 76, 'まっくろ？', 14)}${T(227, 97, 'すこし あおい？', 14)}</g>`);

  // ---------- かげの ながさで とうじを みつける ----------
  add('seasons-history', '320 254', 'まっすぐ たてた ぼうの おひるの かげを まいにち はかる。かげが いちばん ながく なる ひが とうじ', `${back('seasons-history-s', 254, [[0, '#9fc4da'], [0.7, '#eef1ea']])}${sun(32, 27, 15)}${cloud(222, 42, 1)}${cloud(286, 70, 0.7)}
    <path d="M0 136Q50 112 104 130T214 128T320 120V240H0Z" fill="#b9c7c0"/><path d="M0 160Q150 150 320 158V254H0Z" fill="#d9c7a2"/>
    <path transform="translate(292 160)" d="M0 0Q-1 -16 2 -26M0 -14Q-8 -22 -11 -32M1 -20Q9 -26 13 -34M2 -26Q1 -34 4 -40" stroke="#8a6a52" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M118 178H306L312 192H114Z" fill="#efe4c8"/><path d="M114 192H312V197H114Z" fill="#c2ab7c"/><path d="M144 178V192M168 178V192M192 178V192M216 178V192M240 178V192M264 178V192M288 178V192" stroke="#a48c5e" stroke-width="1.800"/>
    <path d="M124 182H287V187.500H124Z" fill="#5f6474" opacity=".8"/>
    <path d="M117 80H127V186H117Z" fill="#a9713f"/><path d="M123 80H127V186H123Z" fill="#7f5230"/><path d="M115 77H129V82H115Z" fill="#c98f56"/><path d="M108 184H136V192H108Z" fill="#8a8d92"/>
    <path d="M52 39L287 184" stroke="#e08a3e" stroke-width="2" stroke-dasharray="5 4"/>
    ${shadow(62, 202, 20)}${person(62, 202, 1.7, { top: '#6f7fa8', bottom: '#5a5f78', hair: '#3f3530' })}<path d="M54 160L63 170L72 160" stroke="${WHITE}" stroke-width="2.500" fill="none"/>
    ${tag(236, 213, 'おひるの かげ', 206, 185, 13)}${note(238, 'かげが いちばん ながい ひ ＝ とうじ', 13.5)}`);

  // ---------- なつと ふゆの ことば ----------
  add('seasons-words', '320 236', '「なつ」と「ふゆ」は、まんようしゅうの ころから ある ことば。「きせつ」「しき」は あとから つかわれた', `<defs><clipPath id="seasons-words-a"><path d="M30 34Q92 20 154 34V166Q92 152 30 166Z"/></clipPath><clipPath id="seasons-words-b"><path d="M166 34Q228 20 290 34V166Q228 152 166 166Z"/></clipPath></defs>
    ${bg(236, '#dcc9a6')}<path d="M0 150H320V236H0Z" fill="#b98d60"/><path d="M0 150H320V155H0Z" fill="#cfa677"/><path d="M0 184H320M0 214H320" stroke="#a87c50" stroke-width="1.500" opacity=".6"/>
    ${shadow(160, 184, 150, 9, 0.2)}<path d="M12 28H308V184H12Z" fill="#33567c"/><path d="M12 178H308V184H12Z" fill="#234060"/>
    <path d="M18 24Q90 6 160 24V178Q90 160 18 178Z" fill="#fbf4e2"/><path d="M302 24Q230 6 160 24V178Q230 160 302 178Z" fill="#f2e8d0"/><path d="M18 172Q90 154 160 172V178Q90 160 18 178ZM302 172Q230 154 160 172V178Q230 160 302 178Z" fill="#d9caa6"/>
    <g clip-path="url(#seasons-words-a)"><path d="M30 18H154V170H30Z" fill="#8fd0e6"/>${sun(54, 52, 13)}<g fill="#d3e6ee"><circle cx="140" cy="106" r="18"/><circle cx="136" cy="84" r="14"/></g><g fill="${WHITE}"><circle cx="98" cy="108" r="17"/><circle cx="120" cy="104" r="20"/><circle cx="110" cy="84" r="15"/><circle cx="126" cy="74" r="15"/><circle cx="130" cy="90" r="12"/></g><path d="M30 118Q90 108 154 118V170H30Z" fill="#7dbb70"/><path d="M50 158V112" stroke="#4f8a4f" stroke-width="4"/><path d="M50 142Q36 142 34 130Q48 128 50 142ZM50 148Q64 148 66 136Q52 134 50 148Z" fill="#4f8a4f"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse transform="translate(50 106) rotate(${a})" cy="-13" rx="5" ry="8" fill="#f1c043"/>`).join('')}<circle cx="50" cy="106" r="8.500" fill="#8a5a34"/></g>
    <g clip-path="url(#seasons-words-b)"><path d="M166 18H290V170H166Z" fill="#a9bdd4"/><path d="M166 120L200 74L226 108L252 80L290 122V150H166Z" fill="#8aa0bc"/><path d="M200 74L188 90L197 87L203 93L212 90ZM252 80L241 93L250 91L256 96L265 94Z" fill="${WHITE}"/><path d="M166 118Q230 106 290 120V170H166Z" fill="#f4f7fa"/>${dots([[180, 50, 3], [204, 40, 2.6], [226, 58, 3], [250, 44, 2.6], [274, 62, 3], [178, 96, 2.6], [234, 90, 2.6], [280, 98, 2.6]], WHITE)}<circle cx="258" cy="140" r="17" fill="#fff"/><circle cx="258" cy="112" r="12" fill="#fff"/><path d="M262 154A17 17 0 0 0 272 130Q274 148 262 154ZM263 122A12 12 0 0 0 269 107Q270 118 263 122Z" fill="#cddae6"/><circle cx="254" cy="110" r="1.500" fill="${INK}"/><circle cx="262" cy="110" r="1.500" fill="${INK}"/><path d="M247 100L250 90H267L269 100Z" fill="#c9634e"/><path d="M248 122Q258 127 268 122V127Q258 132 248 127Z" fill="#5f9f7f"/></g>
    ${tag(98, 138, 'なつ', null, null, 18)}${tag(208, 138, 'ふゆ', null, null, 18)}${note(208, 'いつから ある ことば？', 14.5)}`);

  // ---------- 3つの なつ ----------
  const mx = m => f1(18 + m * 23.7);
  const bar = (y, a, b, c, d, s, r) => `<rect x="${mx(a)}" y="${y - 11}" width="${f1((b - a) * 23.7)}" height="22" rx="7" fill="${c}"/><path d="M${mx(a) + 5} ${y + 11}H${f1(mx(b) - 6)}Q${f1(mx(b) - 1)} ${y + 10} ${mx(b)} ${y + 4}Q${f1(mx(b) - 4)} ${y + 6} ${f1(mx(b) - 8)} ${y + 6}H${mx(a) + 1}Q${mx(a) + 2} ${y + 10} ${mx(a) + 5} ${y + 11}Z" fill="${d}"/><circle cx="${mx(a)}" cy="${y}" r="5" fill="${WHITE}"/><circle cx="${mx(a)}" cy="${y}" r="3" fill="${d}"/><g class="lb">${T(f1(mx(a) - 8), y + 4.5, s, 11.5, '', 'end', 700)}${T(f1(mx(b) + 5), y + 4.5, r, 11.5, '', 'start')}</g>`;
  add('seasons-three-summers', '320 236', 'おなじ 2026ねんでも、「なつ」の はじまりは 3つ ある。6がつ1にち、げし（6がつ21にち）、りっか（5がつ5にち）', `${back('seasons-three-summers-s', 236, [[0, '#6fb6d8'], [1, '#d9eee8']])}
    <path d="M0 196Q80 184 160 194T320 188V236H0Z" fill="#8cc07a"/>
    <rect x="10" y="20" width="304" height="170" rx="12" fill="#2a5a78" opacity=".18"/><rect x="6" y="16" width="308" height="170" rx="12" fill="${WHITE}"/><path d="M6 52V28Q6 16 18 16H302Q314 16 314 28V52Z" fill="#c9634e"/>
    <path d="M40 10V22M120 10V22M200 10V22M280 10V22" stroke="#8a8d92" stroke-width="4" stroke-linecap="round"/>
    <path d="M${mx(4)} 52H${mx(9)}V186H${mx(4)}Z" fill="#fbf1d6"/><path d="M${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(m => `${mx(m)} 52V186`).join('M')}" stroke="#e7e1d2" stroke-width="1"/>
    <g class="lb">${Array.from({ length: 12 }, (_, i) => T(f1(18 + (i + 0.5) * 23.7), 44, i + 1, 13, '#fff', 'middle', 700)).join('')}</g>
    ${bar(80, 5, 8, '#e2705c', '#b94f3e', 'ふだん', '6がつ 1にちから')}${bar(119, 5.67, 8.73, '#e9a35f', '#c97f3e', 'てんもんがく', 'げしから')}${bar(158, 4.13, 7.2, '#e79aae', '#c46f88', 'にじゅうしせっき', 'りっかから')}
    ${note(212, 'なつは いつから？ 3つの こたえ', 14)}`);

  // ---------- いちばん はやい ひので ----------
  const twr = (x, y, w, h, c, lit) => `<path d="M${x} ${y - h}H${x + w}V${y}H${x}Z" fill="${c}"/>${lit.map(([a, b]) => `<path d="M${x + a} ${y - h + b}h3v4h-3z" fill="#f6dc9a"/>`).join('')}`;
  add('seasons-sunrise-earliest', '320 240', 'とうきょうで ひのでが いちばん はやい 4じ25ふんは、6がつ6にちから げしの 21にちまで。げしは その さいごの ひ', `${back('seasons-sunrise-earliest-s', 240, [[0, '#6d7fb0'], [0.42, '#e6a99a'], [0.72, '#fbdc9e']])}
    <circle cx="214" cy="172" r="60" fill="#fdeab0" opacity=".35"/><circle cx="214" cy="172" r="42" fill="#fbdc7e" opacity=".5"/><circle cx="214" cy="172" r="27" fill="#f4b34e"/>
    <path d="M20 34q22 -7 44 0q-20 5 -44 0ZM150 124q26 -7 56 1q-28 6 -56 -1Z" fill="#f7cfc0" opacity=".8"/>
    ${twr(126, 186, 20, 34, '#7d6f92', [])}${twr(282, 186, 24, 44, '#7d6f92', [])}${twr(238, 186, 18, 22, '#7d6f92', [])}
    <path d="M158 186L166 146L168 118H170L172 146L180 186H174L169 164L164 186Z" fill="#c9634e"/><path d="M162 164H176V168H162ZM165 146H173V149H165Z" fill="${WHITE}"/>
    ${twr(-4, 192, 26, 50, '#564e74', [[7, 8], [15, 20]])}${twr(108, 192, 26, 26, '#564e74', [[6, 7]])}${twr(142, 192, 18, 18, '#564e74', [])}${twr(256, 192, 28, 34, '#564e74', [[6, 8], [16, 16]])}${twr(302, 192, 22, 58, '#564e74', [[7, 10], [7, 24]])}
    <path d="M0 190H320V240H0Z" fill="#46506e"/>
    <circle cx="72" cy="86" r="50" fill="#2a2f50" opacity=".22"/><circle cx="68" cy="82" r="50" fill="#4f7fa8"/><circle cx="68" cy="82" r="43" fill="${WHITE}"/><path d="M68 39A43 43 0 0 1 86 121A50 50 0 0 0 68 39Z" fill="#e6e2d6"/>
    <path d="${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, p = r => `${f1(68 + Math.sin(a) * r)} ${f1(82 - Math.cos(a) * r)}`; return `M${p(i % 3 ? 37 : 34)}L${p(39.5)}`; }).join('')}" stroke="#6b7480" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M68 82L${f1(68 + Math.sin(132.5 * Math.PI / 180) * 21)} ${f1(82 - Math.cos(132.5 * Math.PI / 180) * 21)}" stroke="${INK}" stroke-width="5.500" stroke-linecap="round"/><path d="M68 82L${f1(68 + 0.5 * 33)} ${f1(82 + 0.866 * 33)}" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/><circle cx="68" cy="82" r="4.500" fill="${INK}"/>
    ${tag(68, 150, '4じ 25ふん', null, null, 15)}
    <g class="lb"><rect x="136" y="26" width="170" height="78" rx="16" fill="${WHITE}"/>${T(221, 49, '6がつ 6にち', 14.5, '', 'middle', 700)}${T(221, 69, '〜', 14, '#c97f3e', 'middle', 700)}${T(221, 91, '6がつ 21にち（げし）', 14.5, '', 'middle', 700)}</g>
    ${note(217, 'ひのでが いちばん はやい ひ（とうきょう）', 13)}`);

  // ---------- つきで はかる たいじゅう ----------
  const scale = (x, y, s) => `${shadow(x, y + 28, 48, 6, 0.2)}<path d="M${x - 38} ${y}H${x + 38}L${x + 44} ${y + 8}H${x - 44}Z" fill="#eceff0"/><path d="M${x - 44} ${y + 8}H${x + 44}V${y + 24}Q${x + 44} ${y + 28} ${x + 40} ${y + 28}H${x - 40}Q${x - 44} ${y + 28} ${x - 44} ${y + 24}Z" fill="#b9c4ca"/><path d="M${x + 26} ${y + 8}H${x + 44}V${y + 24}Q${x + 44} ${y + 28} ${x + 40} ${y + 28}H${x + 26}Z" fill="#9dabb3"/><rect x="${x - 22}" y="${y + 9.5}" width="44" height="17" rx="4" fill="#35404c"/><g class="lb">${T(x, y + 23, s, 14, '#ffe9a8', 'middle', 700)}</g>`;
  const KID = { top: '#e5b844', bottom: '#4f7fa8' };
  add('mn-weight', '320 264', 'ばねのたいじゅうけいで20キロのこは、つきではかると3.4キロとでる。からだのなかみはかわらない', `<defs><clipPath id="mn-weight-l"><path d="M0 0H158V264H0Z"/></clipPath><clipPath id="mn-weight-r"><path d="M162 0H320V264H162Z"/></clipPath></defs>${bg(264, WHITE)}
    <g clip-path="url(#mn-weight-l)"><path d="M0 0H160V264H0Z" fill="#a5d3e6"/>${cloud(34, 62, 0.8)}<path d="M0 148Q70 134 160 146V264H0Z" fill="#a3cb8c"/><path d="M0 176Q80 166 160 176V264H0Z" fill="#8cbd78"/>${tree(22, 156, 1.1)}</g>
    <g clip-path="url(#mn-weight-r)"><path d="M160 0H320V264H160Z" fill="#262d4c"/>${dots([[176, 52, 1.2], [206, 74, 1], [300, 50, 1.2], [310, 100, 1], [178, 118, 1.2], [274, 132, 1]])}${earth(190, 74, 13)}<path d="M160 150Q230 138 320 152V264H160Z" fill="#b4b0a6"/><path d="M160 178Q240 168 320 180V264H160Z" fill="#cbc7bb"/><g fill="#a19d93"><ellipse cx="180" cy="162" rx="11" ry="3.500"/><ellipse cx="302" cy="170" rx="13" ry="4"/><ellipse cx="312" cy="206" rx="12" ry="4"/></g></g>
    ${scale(80, 172, '20')}${scale(240, 172, '3.4')}${person(80, 175, 2.35, KID)}${person(240, 175, 2.35, KID)}
    ${arrow(134, 166, 180, 72, '#e08a3e', 12)}${arrow(290, 108, 180, 14, '#e08a3e', 7)}
    ${note(24, 'ひっぱる ちからが やく 6ぶんの 1', 13.5)}${tag(80, 216, 'ちきゅうで 20キロ', null, null, 13)}${tag(240, 216, 'つきで 3.4キロ', null, null, 13)}${note(245, 'からだの なかみは おなじ', 13.5)}`);

  // ---------- いつも おなじ かお ----------
  const face = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-9 20L0 34L9 20Z" fill="#f4e2a0" opacity=".45"/><circle r="22" fill="#8d8a88"/><path d="M-22 0A22 22 0 0 0 22 0Q0 -7 -22 0Z" fill="#f0e4bb"/><path d="M-21 6Q0 -1 21 6A22 22 0 0 0 22 0Q0 -7 -22 0A22 22 0 0 0 -21 6Z" fill="#d9cc9f"/><circle cx="-8" cy="-11" r="3.500" fill="#777472"/><circle cx="7" cy="-13" r="2.400" fill="#777472"/><circle cx="-6.500" cy="8" r="2" fill="${INK}"/><circle cx="6.500" cy="8" r="2" fill="${INK}"/><circle cx="-11" cy="11" r="2.300" fill="#e3aab2"/><circle cx="11" cy="11" r="2.300" fill="#e3aab2"/><path d="M-3.500 12Q0 15.500 3.500 12" stroke="${INK}" stroke-width="1.700" fill="none" stroke-linecap="round"/></g>`;
  add('moon-same-face', '320 252', 'つきはちきゅうをいっしゅうするあいだに、じぶんもいっかいまわるので、いつもおなじかおをちきゅうにむける', `${back('moon-same-face-s', 252, NIGHT)}
    ${dots([[20, 22, 1.2], [56, 52, 1], [30, 180, 1.2], [104, 16, 1], [222, 20, 1], [300, 128, 1.2], [288, 196, 1], [46, 214, 1], [18, 104, 1]])}
    <circle cx="150" cy="116" r="84" stroke="#aeb7dc" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>
    ${[[45, 0], [135, 0], [225, 0], [315, 0]].map(([a]) => { const r = a * Math.PI / 180; return `<path transform="translate(${f1(150 + Math.cos(r) * 84)} ${f1(116 + Math.sin(r) * 84)}) rotate(${a})" d="M0 -8L7 5H-7Z" fill="#e9a35f"/>`; }).join('')}
    ${earth(150, 116, 34)}${face(150, 32, 0)}${face(234, 116, 90)}${face(150, 200, 180)}${face(66, 116, 270)}
    ${tag(150, 116, 'ちきゅう', null, null, 13)}<g class="lb"><rect x="222" y="26" width="92" height="42" rx="13" fill="${WHITE}"/>${T(268, 44, '1しゅうで', 13)}${T(268, 60, '1かい くるっ', 13)}</g>${note(237, 'いつも かおが ちきゅうを むく', 14)}`);

  // ---------- つきの ゆれ ----------
  add('mn-libration', '320 236', 'つきはすこしゆれてみえるので、じかんをかけると、ひょうめんのやく59パーセントがみえる。のこりのやく41パーセントはみえない', `<defs><clipPath id="mn-libration-m"><circle cx="86" cy="104" r="42"/></clipPath></defs>${back('mn-libration-s', 236, NIGHT)}
    ${dots([[22, 26, 1.2], [70, 18, 1], [140, 34, 1.2], [156, 90, 1], [300, 22, 1.2], [190, 24, 1], [160, 160, 1], [14, 160, 1], [306, 170, 1]])}
    ${glow(86, 104, 44)}<g opacity=".32">${phase(74, 108, 42, 1, -9)}${phase(98, 100, 42, 1, 9)}</g>${phase(86, 104, 42, 1)}
    <path d="M26 84Q18 104 26 126M146 84Q154 104 146 126" stroke="#e9a35f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20.500 87L28 76L33 88ZM139 122L144 134L151.500 123Z" fill="#e9a35f" stroke="#e9a35f" stroke-width="1.500" stroke-linejoin="round"/><path d="M66 46Q86 38 106 46" stroke="#e9a35f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M69 39.500L58 49L71 52ZM103 39.500L114 49L101 52Z" fill="#e9a35f" stroke="#e9a35f" stroke-width="1.500" stroke-linejoin="round"/>
    ${glow(240, 104, 50)}${phase(240, 104, 50, 1)}<path d="M240 104L240 53.500A50.500 50.500 0 0 0 ${f1(240 + Math.sin(212.4 * Math.PI / 180) * 50.5)} ${f1(104 - Math.cos(212.4 * Math.PI / 180) * 50.5)}Z" fill="#3b4266"/><path d="M240 53.500V104L${f1(240 + Math.sin(212.4 * Math.PI / 180) * 50.5)} ${f1(104 - Math.cos(212.4 * Math.PI / 180) * 50.5)}" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linejoin="round"/>
    ${tag(264, 112, 'みえる', null, null, 13)}<g class="lb">${T(214.5, 98, 'みえない', 11.5, '#fff', 'middle', 700)}</g>
    ${tag(86, 200, 'すこし ゆれて みえる', null, null, 13)}${two(240, 204, 'みえる', 'やく 59パーセント', 122, 13)}`);
})();
