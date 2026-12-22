// 説明図：そらとけしき その8（みちかけと ひるの つき）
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
  // ひだりが ひかる つき（もようの むきは そのまま）
  const phaseL = (x, y, r, k, rot = 0, c = YEL, dark = '#454c6b') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="40" fill="${c[0]}"/>${maria(c)}<path d="M0 -40.300A40.300 40.300 0 0 1 0 40.300A${f1(Math.abs(1 - 2 * k) * 40)} 40.300 0 0 ${k < 0.5 ? 1 : 0} 0 -40.300Z" fill="${dark}"/></g>`;
  // ひるの つきの 色
  const PALE = ['#fdfbf2', '#d5dfe0', '#ffffff'];
  const STARS = [[18, 20, 1.2], [58, 12, 1], [104, 28, 1.2], [150, 14, 1], [198, 24, 1.2], [246, 12, 1], [304, 24, 1.2], [310, 74, 1], [12, 66, 1]];
  const house = (x, y, s, w, r, l = '#8fb4c8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -24H17V0H-17Z" fill="${w}"/><path d="M8 -24H17V0H8Z" fill="${INK}" opacity=".12"/><path d="M-22 -23L0 -41L22 -23Z" fill="${r}"/><path d="M0 -41L22 -23H8Z" fill="${INK}" opacity=".14"/><path d="M-10 -18H-1V-9H-10Z" fill="${l}"/><path d="M3 -14H11V0H3Z" fill="#8a6246"/></g>`;

  // ---------- 1かげつの つき ----------
  add('mn-cycle', '320 210', 'しんげつからつぎのしんげつまでやく29.5にち', `${back('mn-cycle-s', 210, NIGHT)}${dots([...STARS, [84, 60, 1], [236, 56, 1.2], [160, 128, 1]])}
    <path d="M0 176Q60 158 130 172T320 164V210H0Z" fill="#26324f"/>
    <path d="M24 112Q160 20 296 112" stroke="#aeb7dc" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>
    ${glow(160, 66, 21)}${[[24, 112, 0.001], [55, 94, 0.14], [88, 80, 0.5], [123, 70, 0.85], [160, 66, 1]].map(([x, y, k]) => phase(x, y, k === 1 ? 21 : 15, k, 0, YEL, '#565e82')).join('')}${[[197, 70, 0.85], [232, 80, 0.5], [265, 94, 0.14], [296, 112, 0.001]].map(([x, y, k]) => phaseL(x, y, 15, k, 0, YEL, '#565e82')).join('')}
    <path d="M62 146H104M206 146H210" stroke="#e9a35f" stroke-width="3" stroke-linecap="round"/><path d="M104 140l8 6l-8 6zM209 140l8 6l-8 6z" fill="#e9a35f"/>
    <g class="lb">${[[34, 48, '0にち'], [160, 86, 'やく 15にち'], [267, 94, 'やく 29.5にち']].map(([x, w, t]) => `<rect x="${x - w / 2}" y="136" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(x, 150.5, t, 13)}`).join('')}</g>${note(188, 'しんげつ → まんげつ → しんげつ', 13.5)}`);

  // ---------- 27.3にちと 29.5にち ----------
  const lit = (x, y, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${+(r / 40).toFixed(3)})"><circle r="46" fill="#f4e6ae" opacity=".25"/><circle r="40" fill="#efe4bd"/><circle cx="-18" cy="-10" r="8" fill="#d3c394"/><circle cx="-12" cy="16" r="6" fill="#d3c394"/><path d="M0 -40.300A40.300 40.300 0 0 1 0 40.300Z" fill="#59608a"/></g>`;
  add('mn-synodic', '320 252', 'つきがちきゅうを1しゅうするのはやく27.3にち。でもそのあいだにちきゅうもたいようのまわりをすすむので、しんげつにもどるにはさらにまわってやく29.5にちかかる', `${back('mn-synodic-s', 252, [[0, '#1b2140'], [1, '#3d4570']])}${dots([[20, 24, 1.2], [70, 14, 1], [102, 52, 1], [230, 20, 1.2], [300, 30, 1], [14, 180, 1], [306, 212, 1.2], [160, 96, 1], [44, 224, 1]])}
    <circle cx="160" cy="34" r="36" fill="#f2b64f" opacity=".16"/><circle cx="160" cy="34" r="29" fill="#f2b64f" opacity=".3"/><circle cx="160" cy="34" r="23" fill="#f4c65c"/><circle cx="155" cy="30" r="16" fill="#fbdc86"/>
    <path d="M58 158Q160 224 262 158" stroke="#aeb7dc" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/><path d="M112 184Q160 198 204 185" stroke="#e9a35f" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M201 177L216 180L206 192Z" fill="#e9a35f" stroke="#e9a35f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 158L139 60M262 158L181 60" stroke="#f6d98a" stroke-width="2" stroke-dasharray="5 5"/><path d="M262 158L296 117" stroke="#aeb7dc" stroke-width="2" stroke-dasharray="5 5"/>
    <circle cx="58" cy="158" r="38" stroke="#8f98c4" stroke-width="1.300" fill="none" opacity=".7"/><circle cx="262" cy="158" r="38" stroke="#8f98c4" stroke-width="1.300" fill="none" opacity=".7"/>
    ${earth(58, 158, 18)}${earth(262, 158, 18)}${lit(82.2, 128.7, 10, 130)}${lit(286.2, 128.7, 10, 37)}${lit(237.8, 128.7, 10, 50)}
    <path d="M276 122Q263 115 253 119" stroke="#e9a35f" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M256 112.500L247 121.500L259 124Z" fill="#e9a35f" stroke="#e9a35f" stroke-width="1.500" stroke-linejoin="round"/>
    ${tag(42, 108, 'しんげつ', 74, 122, 13)}
    <g class="lb"><path d="M280 96L287 119" stroke="${WHITE}" stroke-width="1.300"/><circle cx="287" cy="120" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="222" y="42" width="94" height="60" rx="13" fill="${WHITE}"/>${T(269, 59, '27.3にち', 13, '', 'middle', 700)}${T(269, 76, 'まだ しんげつ', 12)}${T(269, 93, 'じゃない', 12)}</g>
    <g class="lb"><path d="M176 136L229 131" stroke="${WHITE}" stroke-width="1.300"/><circle cx="229" cy="131" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="120" y="118" width="82" height="40" rx="13" fill="${WHITE}"/>${T(161, 135, '29.5にちで', 13, '', 'middle', 700)}${T(161, 151, 'しんげつ', 12)}</g>
    ${note(224, 'ちきゅうも すすむ', 13.5)}`);

  // ---------- みちかけと げっしょく ----------
  add('mn-eclipse-vs-phase', '320 246', 'ちきゅうのかげにはいるのはげっしょくで、みちかけとはべつ。げっしょくはかけぎわのカーブがいつもまるいが、みちかけはひによってかわり、はんげつではまっすぐ', `<defs><clipPath id="mn-eclipse-vs-phase-m"><circle cx="246" cy="84" r="44.500"/></clipPath><clipPath id="mn-eclipse-vs-phase-r"><path d="M162 0H320V246H162Z"/></clipPath></defs>${back('mn-eclipse-vs-phase-s', 246, NIGHT)}<path d="M160 0H320V246H160Z" fill="#2a1f3c" opacity=".55"/>
    ${dots([[16, 20, 1.2], [48, 14, 1], [140, 24, 1.2], [18, 120, 1], [146, 116, 1], [300, 18, 1.2], [310, 128, 1], [178, 158, 1]])}
    ${glow(80, 84, 44)}${phase(80, 84, 44, 0.5)}<path d="M80 34V134" stroke="#8fd0c0" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
    <g clip-path="url(#mn-eclipse-vs-phase-r)"><circle cx="138" cy="84" r="112" fill="#7a4038" opacity=".5"/></g>${phase(246, 84, 44, 1)}<g clip-path="url(#mn-eclipse-vs-phase-m)"><circle cx="138" cy="84" r="112" fill="#7a3a33" opacity=".9"/><circle cx="138" cy="84" r="100" fill="#4f2a35" opacity=".45"/></g>
    <path d="M235.600 29Q264 84 235.600 139" stroke="#8fd0c0" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/>
    <path d="M158 0H162V246H158Z" fill="${WHITE}"/>${two(80, 176, 'みちかけ', 'はんげつは まっすぐ', 136, 14)}${two(240, 176, 'げっしょく', 'かげの ふちは まるい', 142, 14)}${note(222, 'ちきゅうの かげ ＝ げっしょく', 13.5)}`);

  // ---------- ひかる がわは たいようの ほう ----------
  const DUSK = [[0, '#3f4f86'], [0.45, '#a98bab'], [0.72, '#f6c28c']];
  add('mn-litside', '320 240', 'ひかっているがわは、たいようのあるほうをむいている。みなみをむいてたつと、しんげつからまんげつまでは、つきのにしがわ（みぎ）がひかる', `${back('mn-litside-s', 240, DUSK)}${dots([[22, 20, 1.2], [150, 18, 1], [40, 96, 1], [176, 40, 1]])}
    <circle cx="266" cy="150" r="50" fill="#fde2a0" opacity=".35"/><circle cx="266" cy="150" r="36" fill="#fbd27e" opacity=".5"/><circle cx="266" cy="150" r="23" fill="#f2a04c"/>
    <path d="M0 146L36 128L74 148L112 136L160 152H320V168H0Z" fill="#6c6588"/><path d="M0 158Q80 148 160 156T320 152V240H0Z" fill="#4a6a68"/><path d="M0 184Q100 172 200 180T320 176V240H0Z" fill="#3d5b56"/>
    ${glow(92, 72, 34)}${phase(92, 72, 34, 0.5, 24, YEL, '#5b5f8c')}
    <path d="M238 137L140 93" stroke="#fdeab0" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/><path d="M142 84.500L130 88.500L137 99Z" fill="#fdeab0" stroke="#fdeab0" stroke-width="2" stroke-linejoin="round"/>
    <g transform="translate(166 204) scale(1.500)"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4f6f8c"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="#c9634e"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.900 -29C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.900 -29Q7 -23 0 -23T-8.900 -29Z" fill="#5a4334"/></g>
    ${tag(40, 190, 'ひがし', null, null, 13)}${tag(256, 190, 'にし（たいよう）', null, null, 13)}${note(222, 'ひかる がわは たいようの ほうを むく', 13.5)}`);

  // ---------- よそうして みる ----------
  add('mn-look-phase', '320 240', 'ゆうがたのはんげつのひかっているがわが、たいようがしずんだにしをむいているか、よそうしてからたしかめる', `${back('mn-look-phase-s', 240, [[0, '#4d5f98'], [0.45, '#d59a9c'], [0.75, '#fbcf8c']])}${dots([[24, 22, 1.2], [176, 20, 1], [30, 104, 1]])}
    <path d="M196 30q26 -8 60 0q-28 7 -60 0ZM222 62q30 -7 66 1q-32 6 -66 -1Z" fill="#f3b9a8" opacity=".8"/>
    <circle cx="278" cy="166" r="52" fill="#fde2a0" opacity=".35"/><circle cx="278" cy="166" r="38" fill="#fbd27e" opacity=".5"/><circle cx="278" cy="166" r="25" fill="#ef9145"/>
    <path d="M0 160Q90 146 180 158T320 154V240H0Z" fill="#6d8a62"/><path d="M0 188Q120 174 320 184V240H0Z" fill="#587752"/>
    ${house(30, 168, 1, '#e9d8c0', '#8a5f62', '#fbdc8e')}${tree(68, 172, 1, '#4f7d5c')}${house(228, 166, 0.75, '#d9c6b4', '#6f6488', '#fbdc8e')}
    ${glow(106, 74, 31)}${phase(106, 74, 31, 0.5, 26, YEL, '#8580a4')}
    ${shadow(160, 206, 18)}${person(160, 206, 1.75, { top: '#e09d62', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-13 -29M6 -21.500L8.600 -13.500" stroke="#e09d62" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-30" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    <g class="lb"><path d="M184 116L176 134L198 122Z" fill="${WHITE}"/><circle cx="198" cy="106" r="18" fill="${WHITE}"/>${T(198, 114, '？', 22, '#c97f3e', 'middle', 700)}</g>
    ${tag(286, 206, 'にし', 278, 148, 13)}${note(224, 'ひかる がわは どっち？', 14)}`);

  // ---------- でて いる じかん ----------
  const row = (i, id, st, g, m, a, b, c) => { const y = 6 + i * 81; return `<linearGradient id="mn-day-table-${id}">${st.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient><clipPath id="mn-day-table-c${id}"><rect x="6" y="${y}" width="308" height="76" rx="14"/></clipPath><g clip-path="url(#mn-day-table-c${id})"><rect x="6" y="${y}" width="308" height="76" fill="url(#mn-day-table-${id})"/><path d="M6 ${y + 47}Q80 ${y + 40} 160 ${y + 46}T314 ${y + 44}V${y + 76}H6Z" fill="${g}"/></g><path d="M34 ${y + 44}Q160 ${y - 2} 286 ${y + 44}" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/><circle cx="34" cy="${y + 44}" r="4" fill="${WHITE}"/><path transform="translate(291 ${y + 43}) rotate(110)" d="M0 0L6 11H-6Z" fill="${WHITE}"/>${m(y + 23)}${tag(58, y + 18, a, null, null, 13)}<g class="lb"><rect x="14" y="${y + 51}" width="292" height="21" rx="10.500" fill="${WHITE}"/>${T(82, y + 66, b, 12.5)}${T(160, y + 66, '→', 13, '#c97f3e', 'middle', 700)}${T(238, y + 66, c, 12.5)}</g>`; };
  const DK = '#4a5178';
  add('mn-day-table', '320 250', 'つきがでているじかんはかたちできまる。はんげつはひるにのぼり、まんげつはひのいりにのぼり、かげんのつきはまよなかにのぼる', `${bg(250, '#dfe7e6')}
    ${row(0, 'a', [[0, '#8fcbe4'], [0.38, '#a9cfe0'], [0.52, '#eeb389'], [0.68, '#5a5f92'], [1, '#232a4a']], '#5d8a72', y => glow(160, y, 16) + phase(160, y, 17, 0.5, 0, YEL, '#7d7f9c'), 'じょうげん', 'ひるごろに のぼる', 'まよなかに しずむ')}
    ${row(1, 'b', [[0, '#f0a878'], [0.2, '#5a5f92'], [0.5, '#232a4a'], [0.8, '#5a5f92'], [1, '#f6c9a0']], '#3a5668', y => glow(160, y, 16) + phase(160, y, 17, 1), 'まんげつ', 'ひの いりに のぼる', 'ひの でに しずむ')}
    ${row(2, 'c', [[0, '#232a4a'], [0.32, '#5a5f92'], [0.48, '#f0bf9c'], [0.62, '#a9cfe0'], [1, '#8fcbe4']], '#5d8a72', y => glow(160, y, 16) + phaseL(160, y, 17, 0.5, 0, YEL, '#8c8ba4'), 'かげん', 'まよなかに のぼる', 'しょうごに しずむ')}`);

  // ---------- つきの とおりみち ----------
  const path = c => `<path d="M26 164Q160 -42 286 150" stroke="${c}" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/><path transform="translate(293 160) rotate(147)" d="M0 0L8 15H-8Z" fill="${c}"/>`;
  const land = (a, b) => `<path d="M0 166Q80 154 160 163T320 160V240H0Z" fill="${a}"/><path d="M0 194Q120 182 320 190V240H0Z" fill="${b}"/>`;
  const ends = (a, b, c) => `${tag(40, 193, a, null, null, 13)}${tag(160, 193, b, null, null, 13)}${tag(280, 193, c, null, null, 13)}`;
  add('mn-day-first', '320 240', 'じょうげんのつきはひるごろひがしからのぼり、ひのいりのころみなみのそらにみえる。ごごのあおぞらにみえる', `${back('mn-day-first-s', 240, [[0, '#5da7d3'], [0.7, '#e6efdf']])}${cloud(268, 40, 0.9)}${cloud(40, 62, 0.7)}${path(WHITE)}
    ${land('#a3cb8c', '#8cbd78')}${house(76, 172, 0.9, '#f3e6d6', '#c9634e')}${tree(110, 174, 0.9)}${tree(222, 172, 1.1)}${tree(243, 174, 0.8, '#6fae88')}
    <circle cx="108" cy="79" r="33" fill="#fff" opacity=".22"/>${phase(108, 79, 27, 0.5, -20, PALE, '#8fc0dc')}
    ${shadow(176, 178, 12)}${person(176, 178, 1.2, { top: '#e5b844', arm: '<path d="M-6 -21.500L-13 -29M6 -21.500L8.600 -13.500" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14" cy="-30" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${ends('ひがし', 'みなみ', 'にし')}${note(221, 'じょうげん：ごごの あおぞらに', 13.5)}`);
  add('mn-day-full', '320 240', 'まんげつはひのいりのころのぼり、ひのでのころしずむ。ひとばんじゅうでていて、ひるはみえない', `<defs><linearGradient id="mn-day-full-h"><stop offset="0" stop-color="#e9926a"/><stop offset=".26" stop-color="#5f5a90" stop-opacity=".4"/><stop offset=".5" stop-color="#232a4a" stop-opacity="0"/><stop offset=".76" stop-color="#6d6fa4" stop-opacity=".4"/><stop offset="1" stop-color="#f7c79a"/></linearGradient></defs>${back('mn-day-full-s', 240, [[0, '#1b2140'], [1, '#39436e']])}<rect width="320" height="240" fill="url(#mn-day-full-h)" opacity=".85"/>${dots([[92, 26, 1.2], [122, 86, 1], [206, 30, 1.4], [228, 72, 1], [184, 104, 1.2], [134, 122, 1], [74, 60, 1], [250, 38, 1]])}${path('#f0e2b0')}
    ${land('#3c5a5e', '#33504f')}${house(88, 172, 0.9, '#a99fae', '#6f4a58', '#fbdc8e')}${house(222, 172, 0.8, '#a99fae', '#4f5480', '#fbdc8e')}${tree(118, 174, 0.8, '#3f6f5f')}${tree(196, 174, 0.8, '#3f6f5f')}
    <g opacity=".45">${phase(56, 125, 15, 1)}${phase(264, 125, 15, 1)}</g>${glow(160, 61, 27)}${phase(160, 61, 27, 1)}
    ${ends('ひの いり', 'まよなか', 'ひの で')}${note(221, 'まんげつ：ひとばんじゅう', 13.5)}`);
  add('mn-day-last', '320 240', 'かげんのつきはまよなかにのぼり、ひのでのころみなみ、しょうごごろにしにしずむ。あさのあおぞらにみえる', `${back('mn-day-last-s', 240, [[0, '#7db8dc'], [0.5, '#d3e8ee'], [0.72, '#fbe3c0']])}<circle cx="0" cy="150" r="80" fill="#fff0c0" opacity=".5"/>${cloud(66, 44, 0.8)}${cloud(284, 78, 0.6)}${path(WHITE)}
    ${land('#a9cf9a', '#93c084')}${tree(58, 172, 1)}${tree(82, 174, 0.8, '#6fae88')}${house(224, 172, 1, '#f3e6d6', '#6a98bd')}${tree(190, 174, 0.8)}
    <circle cx="212" cy="79" r="33" fill="#fff" opacity=".25"/>${phaseL(212, 79, 27, 0.5, 20, PALE, '#a3cde0')}
    ${shadow(140, 178, 12)}${person(140, 178, 1.2, { top: '#c9634e', bottom: '#5a6a8c', long: true, arm: '<path d="M6 -21.500L13 -29M-6 -21.500L-8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="14" cy="-30" r="1.900" fill="#f3cfae"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${ends('ひがし', 'みなみ', 'にし')}${note(221, 'かげん：あさの あおぞらに', 13.5)}`);

  // ---------- みつけにくい ひるの つき ----------
  add('mn-day-hard', '320 236', 'ひるはたいようがまぶしくて、つきはめだたない。ほそいつきはたいようのちかくにあってみつけにくい。はんげつよりおおきいつきはみつけやすい', `${back('mn-day-hard-s', 236, [[0, '#5da7d3'], [0.8, '#dcedee']])}
    <circle cx="60" cy="70" r="92" fill="#fff6d0" opacity=".2"/><circle cx="60" cy="70" r="66" fill="#fff6d0" opacity=".3"/><circle cx="60" cy="70" r="44" fill="#fdeaa0" opacity=".55"/><circle cx="60" cy="70" r="27" fill="#fbd45e"/><circle cx="54" cy="64" r="18" fill="#fde596"/>
    <path d="M142 44A25 25 0 0 0 142 94A31 31 0 0 1 142 44Z" fill="#fffef8" opacity=".85"/>
    <circle cx="240" cy="66" r="41" fill="#fff" opacity=".22"/>${phaseL(240, 66, 34, 0.78, 0, PALE, '#86bddb')}${cloud(184, 26, 0.7)}
    <circle cx="158" cy="94" r="11" fill="#d9584a"/><path d="M153.500 89.500l9 9M162.500 89.500l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="274" cy="96" r="11" fill="#3f9068"/><path d="M268.500 96.500l4 4l7 -8" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M0 172Q80 158 160 168T320 164V236H0Z" fill="#a3cb8c"/><path d="M0 198Q120 186 320 194V236H0Z" fill="#8cbd78"/>${tree(26, 178, 1.1)}${tree(298, 177, 0.9)}${house(262, 178, 0.8, '#f3e6d6', '#c9634e')}
    ${shadow(160, 200, 15)}${person(160, 200, 1.45, { top: '#6a98bd', bottom: '#5a5f78', arm: '<path d="M-6 -21.500L-10 -29M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><path d="M-11 -33.500L-3 -35.500" stroke="#f3cfae" stroke-width="3.200" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
    ${tag(100, 126, 'ほそい つき', 125, 87, 13)}${tag(238, 126, 'はんげつより おおきい', null, null, 13)}${note(217, 'たいようが まぶしくて めだたない', 13.5)}`);
})();
