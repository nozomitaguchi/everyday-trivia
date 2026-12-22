// 説明図：そらとけしき その3（はなび・くも・かみなり）
(() => {
  const { INK, WHITE, T, tag, arrow, next, shadow, cloud, tree, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const stars = (c, l) => `<path d="${l.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;
  // うしろをむいた子
  const behind = (x, y, s, top, hair = '#5a4334', arm = 'M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-4.600 -1h2.600M2 -1h2.600" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="${arm}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.800 -31C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.800 -31C8.600 -26 5 -23.600 0 -23.600S-8.600 -26 -8.800 -31Z" fill="${hair}"/></g>`;
  // よこをむいた子。dir=1 で 右むき、tilt で うえを みる
  const side = (x, y, s, dir, top, { hair = '#5a4334', bottom = '#4f6f8c', tilt = 0, hand = [3, -12] } = {}) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})"><path d="M-4 -14H4.200L3.600 -2H-3.400Z" fill="${bottom}"/><path d="M-3.600 -3H3.600Q7 -2.600 7 0H-3.600Z" fill="${INK}"/><path d="M-3.500 -24H3.500Q6 -22 6 -12.500Q0 -11 -5.500 -12.500Q-6 -22 -3.500 -24Z" fill="${top}"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${INK}" stroke-width="4.600" stroke-linecap="round" opacity=".18"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${hand[0]}" cy="${hand[1]}" r="2" fill="#f3cfae"/><g transform="rotate(${-tilt} 0 -25)"><path d="M7.400 -33q4 2 .6 4z" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M6.500 -36.500C3 -42 -9 -42 -9.300 -31C-9.300 -26 -6 -23.300 -3 -23C-4 -27 -3.400 -29.500 -1.500 -31C-1.200 -34.500 3 -35 6.500 -36.500Z" fill="${hair}"/><circle cx="4.600" cy="-31" r="1.100" fill="${INK}"/><circle cx="2.800" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M4.600 -26.600q1.600 .8 2.600 -.4" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`;
  // ひらいた はなび。cols[0] が そとがわ、cols[1] が うちがわ
  const burst = (x, y, r, n, cols, w = 3) => { const ring = (a, b, c, k, ww, off) => { let d = '', e = ''; for (let i = 0; i < k; i++) { const t = (i + off) / k * 6.2832, p = q => `${f1(Math.cos(t) * q)} ${f1(Math.sin(t) * q)}`; d += `M${p(a)}L${p(b)}`; e += `M${p(b + ww * 1.6)}h.1`; } return `<path d="${d}" stroke="${c}" stroke-width="${ww}" stroke-linecap="round" opacity=".85"/><path d="${e}" stroke="${c}" stroke-width="${ww * 2}" stroke-linecap="round"/>`; }; return `<g transform="translate(${x} ${y})"><circle r="${f1(r * 1.15)}" fill="${cols[0]}" opacity=".12"/><circle r="${f1(r * 0.7)}" fill="${cols[0]}" opacity=".14"/>${ring(r * 0.5, r * 0.86, cols[0], n, w, 0)}${ring(r * 0.2, r * 0.44, cols[1], Math.round(n * 0.6), w * 0.85, 0.5)}<circle r="${f1(r * 0.1)}" fill="#fff6d8"/></g>`; };
  // もくもくした くも（あかるい めんと かげの めん）
  const puff = (x, y, s, a = WHITE, b = '#cfdce5') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 -22 -24 -28 -15 -18C-8 -36 20 -34 24 -16C38 -22 50 -8 44 2C54 6 50 14 42 14Z" fill="${a}"/><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 3 -26 7 -12 3C2 9 26 8 44 2C54 6 50 14 42 14Z" fill="${b}"/></g>`;
  const N1 = [[0, '#1f2745'], [1, '#4d5184']];

  // ---------- はなびの いろ ----------
  add('fireworks-colors', '320 226', 'よるの そらに、あか・みどり・きいろの はなびが ひらいて いる', `${back('fireworks-colors-s', 226, N1)}${stars('#eef0f6', [[14, 22], [120, 12], [212, 10], [306, 24], [8, 116], [150, 118], [312, 128]])}
    <path d="M70 170Q74 140 70 124M165 170Q160 130 165 104M252 170Q248 150 252 134" stroke="#f0d9a0" stroke-width="2.500" stroke-dasharray="1 6" stroke-linecap="round" fill="none" opacity=".7"/>
    ${burst(68, 72, 50, 18, ['#e2705c', '#f4b19c'])}${burst(164, 56, 41, 16, ['#5fc08f', '#bfe6c8'])}${burst(254, 84, 52, 18, ['#f0c653', '#fbeeb8'])}
    <path d="M0 166H22V152H48V162H70V148H92V166H120V156H146V166H188V150H214V164H236V154H262V164H290V150H320V226H0Z" fill="#2b3054"/><path d="M28 157h5M38 157h5M76 153h5M84 160h5M126 161h5M194 155h5M204 161h5M242 159h5M296 155h5M306 161h5" stroke="#f2cf7a" stroke-width="4"/>
    <path d="M0 176Q80 166 170 174T320 170V226H0Z" fill="#33594d"/><path d="M0 194Q110 184 200 192T320 190V226H0Z" fill="#2a4b43"/>
    ${behind(52, 206, 1.15, '#cf5a4a', '#5a4334', 'M-6 -21.500L-8.600 -13.500M6 -21.500L12 -29')}${behind(86, 206, 1.5, '#5b8fb8', '#3f342d')}${behind(120, 206, 1.05, '#e0b24c', '#8a5c3a', 'M-6 -21.500L-12 -29M6 -21.500L12 -29')}
    ${tag(230, 208, 'どうして いろんな いろ？', null, null, 12.5)}`);

  // ---------- ひかりと おと ----------
  add('fireworks-sound', '320 226', 'はなびは ひかってから すこし おくれて「ドーン」と きこえる', `${back('fireworks-sound-s', 226, N1)}${stars('#eef0f6', [[16, 20], [150, 16], [206, 34], [300, 18], [306, 84], [12, 130], [190, 116]])}
    <path d="M76 176Q70 140 76 124" stroke="#f0d9a0" stroke-width="2.500" stroke-dasharray="1 6" stroke-linecap="round" fill="none" opacity=".7"/>${burst(76, 74, 56, 20, ['#f0c653', '#f39a82'], 3.200)}
    <path d="M146 78L206 106" stroke="#fbeeb8" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/>${arrow(236, 120, 115, 18, "#fbeeb8", 9)}
    <path d="M128 112Q138 128 130 146M150 118Q160 134 152 152M172 124Q182 140 174 158M194 130Q204 146 196 164" stroke="#b9a9dc" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M0 184Q60 160 130 176T320 172V226H0Z" fill="#33594d"/><path d="M0 200Q110 186 200 196T320 192V226H0Z" fill="#2a4b43"/>
    ${shadow(264, 208, 22, 4, 0.3)}${side(264, 208, 2, -1, '#cf5a4a', { tilt: 8, hand: [6, -14] })}
    ${tag(196, 74, 'ピカッ', null, null, 15)}${tag(130, 186, '…ドーン', null, null, 15)}`);

  // ---------- せんこうはなびの 4つの すがた ----------
  const sx = [42, 121, 200, 279];
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#f0a24c" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="#e2603c"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.25}" r="${f1(r * 0.55)}" fill="#fbc56a"/>`;
  const rad = (x, y, l) => l.map(([a, r0, r1, k]) => { const t = a * Math.PI / 180, X = Math.cos(t), Y = Math.sin(t), p = r => [f1(x + X * r), f1(y + Y * r)], e = p(r1), b = (d, r) => `M${e[0]} ${e[1]}L${f1(e[0] + Math.cos(t + d) * r)} ${f1(e[1] + Math.sin(t + d) * r)}`; return `M${p(r0).join(' ')}L${e.join(' ')}${k ? b(-0.7, k) + b(0, k * 1.1) + b(0.7, k) : ''}`; }).join('');
  add('fireworks-senko', '320 226', 'せんこうはなびは、つぼみ、ぼたん、まつば、ちりぎくの 4つの すがたに かわる', `${back('fireworks-senko-s', 226, [[0, '#232947'], [1, '#50507c']])}
    <path d="M0 0H320V20Q160 30 0 20Z" fill="#191e38" opacity=".5"/>
    ${sx.map(x => `<rect x="${x - 37}" y="10" width="74" height="206" rx="13" fill="#181d36" opacity=".55"/><path d="M${x - 2.500} 16L${x + 2.500} 16L${x + 1.2} 104H${x - 1.2}Z" fill="#d79ab8"/><path d="M${x - 2} 28l4 4M${x - 2} 40l4 4M${x - 2} 52l3.500 4M${x - 1.500} 64l3 4" stroke="#fbe1ea" stroke-width="1.500"/><path d="M${x - 2.500} 16H${x + 2.500}L${x + 2} 36H${x - 2}Z" fill="#6fae93"/>`).join('')}
    ${ball(42, 110, 7.500)}
    <path d="${rad(121, 110, [[-160, 9, 24], [-110, 9, 20], [-60, 9, 23], [-15, 9, 27], [30, 9, 24], [75, 9, 28], [115, 9, 24], [165, 9, 27]])}" stroke="#f6cf6a" stroke-width="3.200" stroke-linecap="round"/><path d="${rad(121, 110, [[-135, 9, 16], [-35, 9, 16], [8, 9, 17], [52, 9, 18], [95, 9, 17], [140, 9, 17]])}" stroke="#ee8f4e" stroke-width="2.600" stroke-linecap="round"/>${ball(121, 110, 7.500)}
    <path d="${rad(200, 110, [[-165, 10, 25, 8], [-125, 10, 24, 8], [-65, 10, 25, 8], [-22, 10, 26, 8], [12, 10, 26, 8], [45, 10, 27, 9], [80, 10, 30, 10], [118, 10, 28, 9], [155, 10, 26, 8]])}" stroke="#fbe08c" stroke-width="1.900" stroke-linecap="round"/>${ball(200, 110, 6.500)}
    <path d="M274 114Q262 122 260 142M277 116Q270 130 270 154M279 117V160M281 116Q288 130 288 150M284 114Q296 122 299 140M273 110Q258 112 254 126M285 110Q300 112 304 124" stroke="#f0b45e" stroke-width="1.800" stroke-linecap="round" fill="none"/><path d="M260 148h.1M270 161h.1M279 167h.1M288 157h.1M299 146h.1" stroke="#e88a4e" stroke-width="3" stroke-linecap="round"/>${ball(279, 110, 4.500)}
    ${[81.5, 160.5, 239.5].map(x => next(x - 3, 188, '#f0c653')).join('')}
    ${['つぼみ', 'ぼたん', 'まつば', 'ちりぎく'].map((s, i) => tag(sx[i], 188, s, null, null, s.length > 3 ? 12 : 13)).join('')}`);

  // ---------- りょうごくの はなび ----------
  const boat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 -4H34L26 8H-26Z" fill="#7d553a"/><path d="M-34 -4H34L32 -1H-32Z" fill="#a5754f"/><path d="M-22 -18H22V-4H-22Z" fill="#f3cf82"/><path d="M-22 -18V-4M-11 -18V-4M0 -18V-4M11 -18V-4M22 -18V-4" stroke="#6b4632" stroke-width="2"/><path d="M-28 -18L-22 -25H22L28 -18Z" fill="#5b4a52"/><path d="M-27 -15h.1M-9 -15h.1M9 -15h.1M27 -15h.1" stroke="#e2705c" stroke-width="5" stroke-linecap="round"/><path d="M-24 11H24" stroke="#f3cf82" stroke-width="2.500" stroke-dasharray="8 6" stroke-linecap="round" opacity=".6"/></g>`;
  add('fireworks-history', '320 230', 'えどじだい、りょうごくの すみだがわで はなびが うちあげられた。かぎやと たまやが うけもった', `${back('fireworks-history-s', 230, N1)}${stars('#eef0f6', [[14, 26], [160, 14], [156, 66], [306, 20], [10, 98], [312, 100]])}
    ${burst(84, 54, 42, 16, ['#ee9a56', '#fbe3a6'])}${burst(238, 54, 42, 16, ['#ee9a56', '#fbe3a6'])}
    <path d="M0 144V128H14L22 120H44L52 128H66V144ZM254 144V128H266L274 120H298L306 128H320V144Z" fill="#262b4c"/><path d="M26 134h6M40 134h6M278 134h6M292 134h6" stroke="#f2cf7a" stroke-width="6"/>
    <path d="M0 142H320V230H0Z" fill="#33507d"/><path d="M0 142H320V150H0Z" fill="#4a6a96"/><path d="M60 158h48M66 166h34M72 174h22M214 158h48M220 166h34M226 174h22" stroke="#ee9a56" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M84 134V168M124 124V172M196 124V172M236 134V168" stroke="#5d402f" stroke-width="7"/><path d="M80 150H128M192 150H240M120 146H200" stroke="#5d402f" stroke-width="4"/>
    <path d="M22 148Q160 96 298 148V159Q160 108 22 159Z" fill="#a5754f"/><path d="M22 154Q160 103 298 154V159Q160 108 22 159Z" fill="#7d553a"/>
    ${[[44, 139], [120, 120], [136, 118], [158, 117], [180, 118], [202, 120], [280, 139]].map(([x, y], i) => `<path d="M${x - 5} ${y + 5}V${y - 4}Q${x} ${y - 9} ${x + 5} ${y - 4}V${y + 5}Z" fill="${['#c9634e', '#5b8fb8', '#d8b05a', '#6fae93'][i % 4]}"/><circle cx="${x}" cy="${y - 10}" r="4.400" fill="#4a3a30"/><circle cx="${x}" cy="${y - 14.500}" r="2" fill="#4a3a30"/>`).join('')}
    <path d="M22 141Q160 89 298 141" stroke="#c08e62" stroke-width="3" fill="none" transform="translate(0 2)"/><path d="M40 137V146M82 124V134M125 117V126M160 115V124M195 117V126M238 124V134M280 137V146" stroke="#c08e62" stroke-width="3"/>
    ${boat(76, 206, 1)}${boat(246, 204, 1.1)}
    ${tag(84, 105, 'たまや', null, null, 13)}${tag(238, 105, 'かぎや', null, null, 13)}`);

  // ---------- ひの はな ----------
  const petals = (r0, r1, n, w, c, off = 0) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${f1((i + off) * 360 / n)})" d="M0 ${-r0}C${w} ${-r0 - (r1 - r0) * 0.4} ${w} ${-r1} 0 ${-r1}C${-w} ${-r1} ${-w} ${-r0 - (r1 - r0) * 0.4} 0 ${-r0}Z" fill="${c}"/>`).join('');
  add('fireworks-words', '320 226', 'はなびは「ひの はな」と かく。ひが はなの ように ひらく', `${back('fireworks-words-s', 226, N1)}${stars('#eef0f6', [[14, 24], [172, 16], [304, 18], [168, 150], [310, 170], [10, 170]])}
    <path d="M84 176Q78 164 84 150" stroke="#f0d9a0" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/><circle cx="84" cy="88" r="76" fill="#e2705c" opacity=".13"/><g transform="translate(84 88)">${petals(38, 70, 16, 6, '#e2705c')}${petals(24, 50, 12, 6, '#f0a457', 0.5)}${petals(9, 30, 10, 5, '#fbe08c')}<circle r="8" fill="#fffdf2"/></g><path d="${rad(84, 88, Array.from({ length: 16 }, (_, i) => [i * 22.5 + 11.25, 66, 74]))}" stroke="#fbe08c" stroke-width="3" stroke-linecap="round"/>
    <rect x="172" y="40" width="58" height="86" rx="12" fill="${WHITE}"/><rect x="254" y="40" width="58" height="86" rx="12" fill="${WHITE}"/>
    <path d="M201 82V96" stroke="#5f9f7f" stroke-width="3.500" stroke-linecap="round"/><path d="M201 95Q190 95 189 86Q199 85 201 95ZM201 95Q212 95 213 86Q203 85 201 95Z" fill="#6fae8c"/><g transform="translate(201 66)">${petals(3, 17, 8, 7, '#e58fa2')}<circle r="5.500" fill="#f0c653"/></g>
    <path d="M283 48C286 60 302 66 302 82A19 17 0 0 1 264 82C264 72 270 70 272 62C278 64 279 68 279 70C283 64 284 56 283 48Z" fill="#e2703f"/><path d="M284 72C286 79 294 82 294 89A11 10 0 0 1 272 89C272 83 279 81 284 72Z" fill="#fbd06a"/>
    <g class="lb">${T(201, 117, 'はな', 17, '', 'middle', 700)}${T(283, 117, 'ひ', 17, '', 'middle', 700)}${T(242, 91, '＋', 20, '#fffdf8', 'middle', 700)}</g>
    <path d="M0 190Q90 178 180 188T320 184V226H0Z" fill="#33594d"/>${tag(160, 206, 'ひの はなと かく', null, null, 15)}`);

  // ---------- くもの しゅるい ----------
  const SKY = [[0, '#5f9ccc'], [0.55, '#a9d0e4'], [1, '#e6f1ee']];
  const curl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${WHITE}" stroke-linecap="round"><path d="M-46 12Q-10 12 14 -4Q30 -16 20 -20Q12 -20 14 -12" stroke-width="4.500"/><path d="M-38 22Q4 22 34 4Q48 -6 40 -10" stroke-width="5"/><path d="M-22 31Q14 31 46 16" stroke-width="3.500"/></g>`;
  add('cloud-kinds', '320 256', 'たかい ところの すじぐもと うろこぐも、まんなかの ひつじぐも、ひくい ところの わたぐもと にゅうどうぐも', `${back('cloud-kinds-s', 256, SKY)}
    <path d="M0 82H320M0 146H320" stroke="#fffdf8" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" opacity=".75"/>
    ${curl(128, 30, 0.92)}
    ${[[214, 18, 7], [231, 15, 7], [248, 17, 7], [265, 14, 7], [282, 17, 6], [222, 29, 7], [240, 27, 7.5], [257, 29, 7], [274, 27, 7], [291, 29, 6], [232, 41, 7], [249, 40, 7], [267, 41, 7], [284, 40, 6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 0.62)}" fill="${WHITE}"/>`).join('')}
    ${[[176, 104, 0.4], [214, 98, 0.42], [254, 104, 0.42], [294, 98, 0.4], [192, 124, 0.42], [236, 124, 0.42], [280, 124, 0.4]].map(a => puff(...a)).join('')}
    <path d="M52 104C44 98 60 92 84 94C112 88 152 92 146 101C140 107 126 106 122 110C130 118 124 128 116 130C130 138 128 152 118 156C130 164 130 182 122 200H70C58 190 60 170 72 164C58 158 60 142 74 138C64 130 66 116 76 110C66 108 58 108 52 104Z" fill="${WHITE}"/><path d="M146 101C140 107 126 106 122 110C130 118 124 128 116 130C130 138 128 152 118 156C130 164 130 182 122 200H106C116 188 116 172 108 162C118 154 116 140 106 134C113 126 112 116 104 109C118 108 134 106 146 101Z" fill="#cfdce5"/>
    ${puff(244, 188, 0.95)}
    <path d="M0 206Q80 194 170 202T320 198V256H0Z" fill="#a5cf90"/><path d="M0 222Q110 212 200 220T320 216V256H0Z" fill="#8cbf78"/>${tree(300, 212, 0.8)}
    <g class="lb"><rect x="6" y="30" width="24" height="46" rx="8" fill="#33679c"/><rect x="6" y="88" width="24" height="54" rx="8" fill="#5b90bd"/><rect x="6" y="152" width="24" height="42" rx="8" fill="#7fb0cc"/>${[['た', 46], ['か', 58], ['い', 70], ['ま', 100], ['ん', 112], ['な', 124], ['か', 136], ['ひ', 165], ['く', 177], ['い', 189]].map(([s, y]) => T(18, y, s, 12, '#fff', 'middle', 700)).join('')}</g>
    ${tag(110, 70, 'すじぐも', null, null, 12)}${tag(252, 62, 'うろこぐも', null, null, 12)}${tag(236, 145, 'ひつじぐも', null, null, 12)}${tag(94, 206, 'にゅうどうぐも', null, null, 12)}${tag(244, 212, 'わたぐも', null, null, 12)}${tag(160, 240, 'くもは たかさと かたちで わける', null, null, 13)}`);

  // ---------- にゅうどうぐも ----------
  add('cloud-cumulonimbus', '320 260', 'なつの そらに そびえる おおきな にゅうどうぐも。したでは あめと かみなり', `${back('cloud-cumulonimbus-s', 260, [[0, '#4f93c8'], [0.6, '#a5d0e6'], [1, '#e2f0ee']])}<circle cx="34" cy="34" r="24" fill="#f2cf6b" opacity=".35"/><circle cx="34" cy="34" r="15" fill="#f6d673"/>
    ${puff(38, 150, 0.45)}${puff(292, 128, 0.4)}
    <path d="M70 34C60 22 92 14 120 18C150 8 210 8 236 18C264 16 282 28 266 36C248 44 226 42 214 50C234 58 234 80 220 88C246 96 250 122 234 132C258 142 258 172 240 182H86C64 172 66 144 88 136C70 124 76 98 102 92C88 78 96 56 116 50C100 44 80 44 70 34Z" fill="${WHITE}"/>
    <path d="M266 36C248 44 226 42 214 50C234 58 234 80 220 88C246 96 250 122 234 132C258 142 258 172 240 182H176C204 176 214 152 196 136C214 122 208 98 188 90C202 76 196 58 180 50C214 46 244 44 266 36Z" fill="#cfdde7"/>
    <path d="M124 64q8 -9 20 -5M106 108q8 -12 24 -8M98 154q8 -13 26 -9M150 114q10 -10 22 -3M136 160q12 -10 26 -2" stroke="#d9e5ec" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M80 170Q90 162 110 168Q130 160 160 168Q190 160 212 168Q236 162 246 172Q250 186 236 186H90Q76 186 80 170Z" fill="#8397a8"/><path d="M84 178Q160 170 244 178Q246 186 236 186H90Q80 186 84 178Z" fill="#6b8092"/>
    <path d="M100 190l-6 26M118 190l-7 32M136 190l-6 27M154 190l-7 32M172 190l-6 24M224 190l-6 28M238 190l-5 22" stroke="#4f8dbd" stroke-width="3" stroke-linecap="round"/>
    <path d="M196 180H211L203 197H213L190 226L196 204H186Z" fill="#f0c33f"/><path d="M203 180H211L203 197H213L190 226L200 200H193Z" fill="#dda52c"/>
    <path d="M0 216Q80 208 170 218T320 212V260H0Z" fill="#8cbf78"/><path d="M0 234Q110 226 200 234T320 230V260H0Z" fill="#74ab66"/>
    <path d="M30 206H48V222H30Z" fill="#f6ead2"/><path d="M26 208L39 197L52 208Z" fill="#c9634e"/><path d="M270 204H290V222H270Z" fill="#f6ead2"/><path d="M266 206L280 194L294 206Z" fill="#6a98bd"/><path d="M36 214h6v8h-6ZM277 214h6v8h-6Z" fill="#8a6449"/>${tree(66, 222, 0.6)}${tree(306, 222, 0.6)}
    ${tag(160, 242, 'そびえる にゅうどうぐも', null, null, 14)}`);

  // ---------- くもに なまえ ----------
  const two = (x, y, a, b, w) => `<g class="lb"><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="36" rx="11" fill="${WHITE}"/>${T(x, y - 2, a, 13, '', 'middle', 700)}${T(x, y + 13.500, b, 12)}</g>`;
  add('cloud-history', '320 246', 'ハワードが くもを 3つの かたちに わけた。すじ、もくもく、そう', `${back('cloud-history-s', 246, SKY)}
    ${curl(54, 40, 0.92)}${puff(160, 50, 0.92)}
    <path d="M222 28Q224 21 236 23Q262 16 288 22Q310 20 312 30Q310 37 298 36Q264 41 236 37Q222 37 222 28Z" fill="${WHITE}"/><path d="M216 47Q220 40 238 42Q266 37 292 42Q314 40 314 50Q312 58 296 56Q262 61 234 57Q216 57 216 47Z" fill="${WHITE}"/><path d="M222 29Q250 35 312 30Q310 37 298 36Q264 41 236 37Q223 37 222 29ZM216 49Q250 55 314 50Q312 58 296 56Q262 61 234 57Q217 57 216 49Z" fill="#cfdce5"/>
    ${two(54, 88, 'シーラス', 'すじ', 78)}${two(160, 88, 'キュムラス', 'もくもく', 88)}${two(264, 88, 'ストラタス', 'そう', 88)}
    <path d="M0 182Q80 166 170 176T320 172V246H0Z" fill="#a5cf90"/><path d="M0 204Q110 192 200 202T320 198V246H0Z" fill="#8cbf78"/>${tree(34, 192, 1)}${tree(292, 190, 1.1)}${tree(262, 194, 0.7)}
    ${shadow(150, 211, 24)}<path d="M145 183V208M157 183V208" stroke="#d8c9a8" stroke-width="8"/><path d="M144 200V209M158 200V209" stroke="#4a3a30" stroke-width="9" stroke-linecap="round"/><path d="M137 148H165Q170 150 170 158L172 192Q166 196 162 192L158 180H144L140 192Q136 196 130 192L132 158Q132 150 137 148Z" fill="#4f6b5c"/><path d="M165 148Q170 150 170 158L172 192Q166 196 162 192L156 176L158 148Z" fill="#3d5648"/><path d="M144 148H158L155 176H147Z" fill="#e6cf95"/><path d="M145 146H157L155 155L151 151L147 155Z" fill="${WHITE}"/>
    <circle cx="151" cy="131" r="17" fill="#f3cfae"/><path d="M134 131C131 114 140 109 151 109S171 114 168 131C167 124 162 119 154 119C146 121 138 122 134 131Z" fill="#7a5233"/><path d="M133 129h5v10q-5 -2 -5 -10ZM164 129h5q0 8 -5 10Z" fill="#7a5233"/><circle cx="145" cy="132" r="1.900" fill="${INK}"/><circle cx="157" cy="132" r="1.900" fill="${INK}"/><circle cx="141" cy="138" r="3" fill="#e3aab2"/><circle cx="161" cy="138" r="3" fill="#e3aab2"/><path d="M147.500 140Q151 143 154.500 140" stroke="${INK}" stroke-width="1.600" fill="none" stroke-linecap="round"/>
    <path d="M136 154L128 170L142 176M166 154L178 164L176 172" stroke="#4f6b5c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M144 168L168 164L172 184L148 188Z" fill="#8a5c3a"/><path d="M146 169L166 166L170 182L150 185Z" fill="#fffdf4"/><path d="M151 175q3 -4 6 -1q4 -1 4 3h-9ZM152 180l12 -2" stroke="#6a98bd" stroke-width="1.500" fill="none"/><path d="M164 174L174 160" stroke="#c98a3e" stroke-width="2.500" stroke-linecap="round"/><circle cx="144" cy="177" r="4" fill="#f3cfae"/><circle cx="175" cy="173" r="4" fill="#f3cfae"/>
    ${tag(160, 230, '1802ねん、くもに なまえが ついた', null, null, 13)}`);

  // ---------- 雲の じ ----------
  add('cloud-words', '320 226', 'かんじの 雲。うえが 雨、したが 云', `${back('cloud-words-s', 226, SKY)}${puff(40, 30, 0.6)}${puff(292, 40, 0.5)}
    <path d="M0 184Q80 172 170 180T320 176V226H0Z" fill="#a5cf90"/><path d="M0 200Q110 190 200 198T320 194V226H0Z" fill="#8cbf78"/>
    <rect x="32" y="40" width="136" height="136" rx="16" fill="#3f6b90" opacity=".2"/><rect x="28" y="34" width="136" height="136" rx="16" fill="${WHITE}"/><rect x="38" y="44" width="116" height="51" rx="8" fill="#d6e6f0"/><rect x="38" y="97" width="116" height="63" rx="8" fill="#f7e7cd"/><g class="lb">${T(96, 143, '雲', 112, '#33507d', 'middle', 700)}</g>
    <path d="M154 66H206M154 134H206" stroke="${INK}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>
    <rect x="208" y="32" width="72" height="66" rx="13" fill="#d6e6f0"/><rect x="208" y="114" width="72" height="58" rx="13" fill="#f7e7cd"/><g class="lb">${T(244, 83, '雨', 48, '#33507d', 'middle', 700)}${T(244, 160, '云', 46, '#8a5c30', 'middle', 700)}${T(244, 113, '＋', 18, INK, 'middle', 700)}</g>
    ${tag(160, 204, '「くも」は ふるい ことば', null, null, 14)}`);

  // ---------- ピカッと ゴロゴロ ----------
  add('thunder-light-sound', '320 236', 'かみなりは、ピカッとひかってから、すこしたってゴロゴロときこえる', `${back('thunder-light-sound-s', 236, [[0, '#4a5474'], [1, '#a3b0c4']])}
    <circle cx="226" cy="96" r="66" fill="#fbe9a6" opacity=".22"/><circle cx="226" cy="96" r="42" fill="#fbe9a6" opacity=".3"/>
    ${puff(118, 20, 0.9, '#7f8aa2', '#697490')}${puff(290, 26, 0.9, '#7f8aa2', '#697490')}${puff(222, 30, 1.5, '#98a2b8', '#75809a')}
    <path d="M216 44H244L230 78H248L206 144L217 98H200Z" fill="#f4cd4f"/><path d="M232 44H244L230 78H248L206 144L224 88H212Z" fill="#e0a932"/>
    <path d="M0 146Q70 134 160 144T320 138V236H0Z" fill="#7fae7c"/><path d="M0 162Q110 150 200 160T320 156V236H0Z" fill="#6b9a6c"/>
    <path d="M22 100H78V156H22Z" fill="#f3e6d0"/><path d="M62 100H78V156H62Z" fill="#dcc8a6"/><path d="M12 104L50 70L88 104Z" fill="#c9634e"/><path d="M50 70L88 104H74Z" fill="#a84b3b"/><rect x="29" y="110" width="17" height="16" rx="2" fill="#f8dd8e"/><path d="M37.500 110V126M29 118H46" stroke="#fffdf8" stroke-width="2"/><path d="M54 126H70V156H54Z" fill="#8a6449"/>
    ${shadow(112, 160, 14)}${side(112, 160, 1.45, 1, '#e0b24c', { tilt: 10, hand: [6, -14] })}
    <path d="M188 84Q178 98 184 114M170 82Q158 98 166 118M152 82Q138 100 148 122" stroke="#c6b6e6" stroke-width="4.500" stroke-linecap="round" fill="none"/>
    <rect x="14" y="172" width="292" height="54" rx="16" fill="${WHITE}"/><path d="M62 212H226" stroke="#a9a79e" stroke-width="3" stroke-linecap="round"/>${arrow(290, 212, 90, 56, '#a9a79e', 6)}<circle cx="54" cy="212" r="7" fill="#eebf3c"/><circle cx="230" cy="212" r="7" fill="#8f7fc4"/>
    <g class="lb">${T(54, 196, 'ピカッ', 15, '', 'middle', 700)}${T(230, 196, 'ゴロゴロ', 15, '', 'middle', 700)}${T(140, 203, 'すこし あと', 12.5)}</g>`);
})();
