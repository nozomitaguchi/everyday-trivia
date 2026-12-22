// 場面の図：まちのなか その4（どうろ・おうだんほどう・トンネルの、各話の1枚目）。部品は figures-zz-0kit.js
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  // 横顔の子。(x, y) は腰
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  // 横から見た車（右むき）。(x, y) はタイヤの下
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  // 前（back なら後ろ）から見た車。(x, y) は地面
  const carF = (x, y, s, c, d, back = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 -5h8v5h-8zM11 -5h8v5h-8z" fill="${INK}"/><path d="M-21 -5V-16Q-21 -20 -17 -21L-13 -31Q-12 -33 -9 -33H9Q12 -33 13 -31L17 -21Q21 -20 21 -16V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${c}"/><path d="M-21 -9H21V-5Q21 -3 19 -3H-19Q-21 -3 -21 -5Z" fill="${d}"/><path d="M-13.500 -21L-10.500 -29.500H10.500L13.500 -21Z" fill="#cfe3ea"/>${back ? `<rect x="-19" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/><rect x="12" y="-17" width="7" height="4" rx="1.500" fill="#8f3b30"/>` : `<circle cx="-15" cy="-14.500" r="3.400" fill="#fbeeb4"/><circle cx="15" cy="-14.500" r="3.400" fill="#fbeeb4"/><rect x="-8" y="-16" width="16" height="3" rx="1.500" fill="${d}"/>`}<rect x="-5.500" y="-9" width="11" height="4" rx="1" fill="${WHITE}"/></g>`;
  const mini = (x, y, s, o = {}) => {
    const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, arm = 'M-6 -21L-8.600 -13M6 -21L8.600 -13', o: open = false } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 -13V-1M3 -13V-1" stroke="${bottom}" stroke-width="5"/>${long ? `<path d="M-9 -32L-8 -19H8L9 -32Z" fill="${hair}"/>` : ''}<path d="${arm}" stroke="${top}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -24H7V-12H-7Z" fill="${top}"/><circle cy="-31" r="8.400" fill="${skin}"/><path d="M-9 -30Q-9 -41 0 -41T9 -30Q4 -36 -9 -30Z" fill="${hair}"/><path d="M-3 -29.500h.1M3 -29.500h.1${open ? 'M0 -26h.1' : ''}" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/></g>`;
  };
  const UP = 'M-6 -21L-11 -29M6 -21L11 -29';
  const f1 = v => +v.toFixed(1);
  const town = (y, c, l) => `<path d="M0 ${y}${l.map(([x, h]) => `V${y - h}H${x}`).join('')}V${y}Z" fill="${c}"/>`;
  const rain = (l, c = '#8fb2c8') => `<path d="${l.map(([x, y]) => `M${x} ${y}l-3 11`).join('')}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;

  // 数字の 多い 名札（はばを きめる）
  const tagW = (cx, cy, s, w, tx, ty, size = 12) => `<g class="lb">${tx ? `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>` : ''}<rect x="${cx - w / 2}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + 4.3, s, size)}</g>`;

  // ---------- どうろの れきし ----------
  {
    const st = [[170, 188, 9], [189, 194, 8], [207, 187, 9], [226, 193, 9], [246, 187, 9], [265, 194, 8], [284, 187, 9], [303, 193, 9], [177, 206, 9], [197, 209, 9], [217, 207, 8], [236, 209, 10], [257, 207, 9], [276, 209, 9], [295, 207, 9], [313, 209, 7]];
    add('road-history', '320 250', 'むかしのみちは、あめがふるとどろんこになるつちのみち。いまは、いしのそうのうえにアスファルトでかためたいしをのせたくろいみち', `
      ${bg(250, '#cfe5ea')}<path d="M0 0H156V160H0Z" fill="#a9b8c0"/><path d="M0 0H156V22Q140 34 122 25Q104 40 84 27Q60 42 40 27Q18 38 0 24Z" fill="#8b9ca6"/>
      <path d="M0 132Q40 112 84 124T156 116V165H0Z" fill="#7d957f"/><path d="M12 142V116H70V142Z" fill="#c9b08a"/><path d="M50 116H70V142H50Z" fill="#b0946c"/><path d="M4 118L24 88H58L78 118Z" fill="#94794f"/><path d="M50 88H58L78 118H62Z" fill="#7c6441"/><path d="M27 124h13v18h-13z" fill="#6b5a4c"/>
      ${rain([[14, 48], [34, 64], [52, 42], [72, 70], [92, 46], [96, 88], [138, 50], [146, 86], [24, 84], [80, 104], [142, 118], [60, 58]], '#e3edf1')}
      <path d="M0 148Q30 142 60 147T120 145T156 147V250H0Z" fill="#8a6246"/><path d="M0 162Q30 156 60 161T120 159T156 161V250H0Z" fill="#a77c57"/><path d="M0 194Q40 188 80 194T156 192V250H0Z" fill="#926a49"/>
      <ellipse cx="34" cy="154" rx="24" ry="4.500" fill="#6f4c36"/><ellipse cx="32" cy="153.500" rx="17" ry="2.800" fill="#b5c6cc"/><ellipse cx="122" cy="155" rx="28" ry="4.500" fill="#6f4c36"/><ellipse cx="136" cy="154.500" rx="13" ry="2.500" fill="#b5c6cc"/>
      <path d="M104 133L103 150M117 133L118 150" stroke="#f3cfae" stroke-width="4.500" stroke-linecap="round"/><path d="M96 153q-5 -6 -9 -5M126 153q5 -7 9 -5M110 154q0 -6 2 -9" stroke="#8a6246" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 152q6 -5 14 0q8 -5 15 0q-14 5 -29 0Z" fill="#7a563c"/>
      <path d="M102 98L95 138Q110 143 126 138L119 98Z" fill="#5f7f9c"/><path d="M113 98L119 98L126 138Q122 140 117 140.500Z" fill="#4c6883"/><path d="M98.500 118Q110 122 122.500 118L123 124Q110 128 97.500 124Z" fill="#c9634e"/><path d="M103 103L93 117M118 103L127 116" stroke="#5f7f9c" stroke-width="7" stroke-linecap="round"/><circle cx="92" cy="119" r="3" fill="#f3cfae"/><circle cx="128.500" cy="118" r="3" fill="#f3cfae"/>
      <circle cx="110.500" cy="88" r="13" fill="#f3cfae"/><circle cx="106" cy="89" r="1.500" fill="${INK}"/><circle cx="115" cy="89" r="1.500" fill="${INK}"/><circle cx="102.500" cy="93" r="2.200" fill="#e3aab2"/><circle cx="118.500" cy="93" r="2.200" fill="#e3aab2"/><path d="M108 95.500q2.500 -2 5 0" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M89 84L110.500 65L132 84Q110 90 89 84Z" fill="#d3ab6a"/><path d="M110.500 65L132 84Q124 86.500 115 87Z" fill="#b98f51"/>
      ${sun(296, 30, 12)}${cloud(208, 40, 0.7)}<path d="M160 146V96H184V78H212V110H232V146ZM266 146V88H296V104H320V146Z" fill="#a9c8d2"/><path d="M190 86h6v6h-6zM201 86h6v6h-6zM190 98h6v6h-6zM201 98h6v6h-6zM273 96h6v6h-6zM284 96h6v6h-6z" fill="#dcebee"/><rect x="160" y="138" width="160" height="12" fill="#a9c49a"/>${tree(180, 146, 0.9)}${tree(306, 146, 1)}
      <rect x="156" y="148" width="164" height="28" fill="#3f474c"/><rect x="156" y="148" width="164" height="5" fill="#59646a"/><path d="M166 160h.1M184 168h.1M204 161h.1M222 169h.1M243 160h.1M262 168h.1M281 161h.1M300 169h.1M312 160h.1M193 157h.1M252 170h.1M234 164h.1" stroke="#7d8a91" stroke-width="3" stroke-linecap="round"/>
      <rect x="156" y="176" width="164" height="42" fill="#cfc7b4"/>${st.map(([x, y, r], i) => `<path d="M${x - r} ${y}L${x - r * 0.4} ${f1(y - r * 0.8)}L${f1(x + r * 0.7)} ${f1(y - r * 0.6)}L${x + r} ${f1(y + r * 0.3)}L${x} ${f1(y + r * 0.8)}Z" fill="${['#a3a9a6', '#b5b3a8', '#929a9b'][i % 3]}"/>`).join('')}<rect x="156" y="218" width="164" height="32" fill="#a77c57"/>
      ${shadow(252, 151, 33, 3)}${car(252, 151, 1.1, '#c9634e', '#a84c39')}
      <path d="M154 0H158V250H154Z" fill="${WHITE}"/><circle cx="156" cy="66" r="12" fill="${WHITE}"/>${next(153.5, 66)}
      ${tag(212, 165, 'アスファルト', 276, 158)}${tag(274, 199, 'いしの そう', 216, 195)}
      ${tag(77, 233, 'むかし：どろの みち', null, null, 13)}${tag(239, 233, 'いま：くろい みち', null, null, 13)}`);
  }

  // ---------- みちの ことば ----------
  {
    const board = (x, y, w, h, s, c, d, k) => `<rect x="${x - 4}" y="${y + h - 4}" width="8" height="46" fill="#8a6449"/><rect x="${x + 1}" y="${y + h - 4}" width="3" height="46" fill="#6f4f39"/><rect x="${x - w / 2}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="${d}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/>${T(x, y + h / 2 + k * 0.36, s, k, '', 'middle', 700)}`;
    add('road-words', '320 240', '「みち」は、ていねいな「み」と、みちを あらわす むかしの ことば「ち」が くっついた ことば', `
      ${bg(240, '#dcebee')}${sun(24, 26, 11)}${cloud(150, 24, 0.7)}${cloud(286, 34, 0.55)}
      <path d="M0 118Q46 74 92 104Q150 60 208 106Q260 76 320 108V170H0Z" fill="#a9c8b8"/><path d="M0 134Q70 112 150 128T320 120V240H0Z" fill="#8fbb83"/><path d="M0 176Q90 160 180 172T320 166V240H0Z" fill="#7dac73"/>
      <path d="M226 124C250 130 262 138 232 148C196 160 130 158 118 176C108 194 150 206 176 240H34C40 206 44 186 74 170C108 152 206 144 216 136C222 131 218 127 218 124Z" fill="#c9a878"/><path d="M224 124C246 130 256 137 228 146C190 158 122 158 108 178C98 196 128 210 146 240H58C60 210 58 190 84 172C116 154 208 146 218 137C224 132 220 127 220 124Z" fill="#e3cba0"/>
      ${tree(18, 152, 1.1)}${tree(304, 146, 0.9)}${tree(286, 150, 0.7, '#6fab86')}
      <ellipse cx="66" cy="152" rx="15" ry="3" fill="#2a2924" opacity=".12"/><ellipse cx="154" cy="152" rx="15" ry="3" fill="#2a2924" opacity=".12"/><ellipse cx="256" cy="160" rx="17" ry="3" fill="#2a2924" opacity=".12"/>
      ${board(66, 54, 56, 56, 'み', '#f0cd78', '#c4972c', 34)}${board(154, 54, 56, 56, 'ち', '#c3dfe9', '#7fa9ba', 34)}${board(256, 56, 88, 62, 'みち', '#fff3d6', '#c9a878', 34)}
      ${T(110, 90, '＋', 22, '', 'middle', 700)}${T(197, 90, '＝', 22, '', 'middle', 700)}
      ${tag(66, 128, 'ていねい', null, null, 13)}${tag(154, 128, 'みち', null, null, 13)}
      ${shadow(100, 226, 16, 3)}${kid(98, 199, 1.4, { top: '#c9634e', bottom: '#4f6f8c', happy: true, head: -10, armN: [[0, -13], [6, -17], [11, -23]], armF: [[0, -13], [-4, -7], [-6, -1]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-3, 9], [-8, 16]] })}
      ${shadow(222, 222, 14, 3)}<path d="M210 220q6 -14 14 0M222 221q5 -10 12 0" fill="none" stroke="#5f9f5f" stroke-width="3" stroke-linecap="round"/><circle cx="217" cy="212" r="3.500" fill="${WHITE}"/><circle cx="217" cy="212" r="1.500" fill="#e5b844"/><circle cx="229" cy="215" r="3" fill="${WHITE}"/><circle cx="229" cy="215" r="1.300" fill="#e5b844"/>`);
  }

  // ---------- まんなかの せん ----------
  add('road-center-line-colors', '320 250', 'きいろいせんは、おいこすためにはんたいがわへはみだしてはいけないしるし', `
    ${bg(250, '#cfe5ea')}${cloud(66, 32, 0.8)}<path d="M0 94Q50 58 104 84Q150 60 200 90V130H0Z" fill="#a9c8b8"/>
    <path d="M0 104Q80 90 170 98L320 100V250H0Z" fill="#9cc38c"/>
    <path d="M-20 250C52 190 126 150 146 112Q152 98 186 92H232L228 102Q196 104 196 118C202 150 280 196 344 250Z" fill="#dcd2ba"/><path d="M4 250C70 190 134 150 154 114Q160 101 190 95H232L226 100Q190 102 188 118C192 150 254 196 318 250Z" fill="#6f7b82"/>
    <path d="M180 96C166 102 170 116 170 122C168 158 164 200 161 250" stroke="none" fill="none"/><path d="M155 250H167L173 122Q172 106 200 98Q170 102 169 122Z" fill="#efbf3f"/>
    <path d="M320 40C278 38 246 62 222 80C204 92 196 104 200 108C214 124 262 146 320 150Z" fill="#7dac73"/><path d="M320 40C278 38 246 62 222 80C240 78 268 82 284 104C294 118 306 128 320 132Z" fill="#94c088"/>${tree(246, 92, 0.9)}${tree(280, 74, 1.1)}${tree(304, 108, 1.2, '#548f6f')}${tree(26, 118, 1.1)}${tree(60, 110, 0.8)}
    ${shadow(143, 152, 17, 2.5)}${carF(143, 152, 0.72, '#6a98bd', '#4f7fa8', true)}
    ${shadow(213, 148, 17, 2.5)}${carF(212, 148, 0.74, '#e5b844', '#c4972c')}
    <path d="M122 190C140 176 170 186 196 174" stroke="${WHITE}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="9 11"/><path d="M122 190C140 176 170 186 196 174" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="9 11"/>
    <path d="M207 169L200 183L190 168Z" fill="#c9634e" stroke="${WHITE}" stroke-width="2"/><circle cx="164" cy="181" r="13" fill="${WHITE}"/><path d="M158 175L170 187M170 175L158 187" stroke="#c9503f" stroke-width="5" stroke-linecap="round"/>
    ${shadow(92, 233, 38, 5)}${carF(92, 233, 1.65, '#c9634e', '#a84c39', true)}
    ${tag(224, 228, 'はみだして おいこさない', null, null, 13)}`);

  // ---------- どうろの ばんごうの かんばん ----------
  {
    const pole = (x, y, b) => `${shadow(x, b, 13, 2.6)}<rect x="${x - 3.5}" y="${y}" width="7" height="${b - y}" fill="#a3b0b6"/><rect x="${x + 0.5}" y="${y}" width="3" height="${b - y}" fill="#82929a"/>`;
    const tri = s => `<path transform="scale(${s})" d="M-30 -30Q0 -38 30 -30Q41 -26 36 -15Q24 12 8 31Q0 39 -8 31Q-24 12 -36 -15Q-41 -26 -30 -30Z"`;
    add('road-route-number-signs', '320 260', 'こくどうはおにぎりがた、けんどうはろっかっけい。こうそくどうろのかんばんはみどり', `
      ${bg(260, '#dcebee')}${cloud(40, 30, 0.7)}${town(176, '#c3d8de', [[20, 40], [44, 62], [70, 34], [104, 50], [140, 30], [180, 44], [320, 24]])}<path d="M0 166Q90 154 180 166T320 162V214H0Z" fill="#9cc38c"/>
      <rect y="206" width="320" height="54" fill="#6f7b82"/><rect y="200" width="320" height="8" fill="#e0d3ba"/><path d="M0 235H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="22 16"/>
      <path d="M196 124H212V202H196ZM292 124H308V202H292Z" fill="#b5b3a8"/><path d="M206 124H212V202H206ZM302 124H308V202H302Z" fill="#9a998f"/><path d="M168 112H320V128H178Q168 128 168 112Z" fill="#c9c6ba"/><path d="M170 121H320V128H178Q172 128 170 121Z" fill="#a9a79c"/><path d="M168 106H320V113H168Z" fill="#e6e2d6"/>
      <path d="M190 72V108M298 72V108" stroke="#8d9ca4" stroke-width="5"/>${car(214, 107, 0.62, '#e5b844', '#c4972c', -1)}
      <rect x="182" y="40" width="126" height="48" rx="6" fill="#2f8a60"/><rect x="185" y="43" width="120" height="42" rx="4" fill="none" stroke="${WHITE}" stroke-width="2"/>${T(233, 70, 'こうそく', 16, '#fff', 'middle', 700)}<path d="M288 54V76M281 61L288 53L295 61" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${pole(252, 180, 206)}<rect x="189" y="138" width="126" height="48" rx="6" fill="#2f6fb0"/><rect x="192" y="141" width="120" height="42" rx="4" fill="none" stroke="${WHITE}" stroke-width="2"/>${T(240, 168, 'ふつう', 16, '#fff', 'middle', 700)}<path d="M294 174V162Q294 154 286 154H279M285 148L278 154L285 160" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${pole(48, 120, 206)}<g transform="translate(48 84)">${tri(1.12)} fill="#2f6fb0"/>${tri(1.02)} fill="none" stroke="${WHITE}" stroke-width="2.200"/></g>${T(48, 91, '1', 26, '#fff', 'middle', 700)}
      ${pole(130, 126, 206)}<path d="M106 58H154L174 92L154 126H106L86 92Z" fill="#2f6fb0" stroke="#2f6fb0" stroke-width="4" stroke-linejoin="round"/><path d="M108 61H152L170.500 92L152 123H108L89.500 92Z" fill="none" stroke="${WHITE}" stroke-width="2.200" stroke-linejoin="round"/>${T(130, 101, '12', 25, '#fff', 'middle', 700)}
      ${tag(48, 150, 'こくどう', null, null, 13)}${tag(130, 150, 'けんどう', null, null, 13)}${tag(245, 20, 'いくさきの かんばん', null, null, 13)}
      ${car(58, 256, 1.05, '#c9634e', '#a84c39', -1)}`);
  }

  // ---------- ガードレールの つなぎめ ----------
  {
    const beam = (x, w, y) => [[0, 5, '#f4f3ec'], [5, 7, '#fffdf8'], [12, 6, '#dfe0da'], [18, 6, '#b3babb'], [24, 5, '#8f999d'], [29, 5, '#c4c9c8'], [34, 7, '#fffdf8'], [41, 6, '#dfe0da'], [47, 5, '#a9b1b3']].map(([a, h, c]) => `<rect x="${x}" y="${y + a}" width="${w}" height="${h + 0.4}" fill="${c}"/>`).join('');
    const bolt = (x, y) => `<circle cx="${x}" cy="${y + 0.8}" r="3.200" fill="#8f999d"/><circle cx="${x}" cy="${y}" r="2.600" fill="#d5d9d6"/>`;
    const post = x => `<rect x="${x - 7}" y="76" width="14" height="96" fill="#c4c9c8"/><rect x="${x + 1}" y="76" width="6" height="96" fill="#98a2a5"/><ellipse cx="${x}" cy="172" rx="13" ry="3.500" fill="#2a2924" opacity=".2"/>`;
    add('road-guardrail-overlap', '320 240', 'ガードレールは、なみがたのいたをなんまいもつないでいる。つなぎめでは2まいのいたがかさなっている', `
      ${bg(240, '#cfe5ea')}${cloud(48, 34, 0.7)}${cloud(286, 26, 0.6)}<path d="M0 92L54 46L96 82L150 38L214 90L262 58L320 96V160H0Z" fill="#a3c4be"/><path d="M150 38L214 90L262 58L320 96V160H176Q170 90 150 38Z" fill="#8fb5af"/>
      <path d="M0 124Q80 100 170 116T320 108V176H0Z" fill="#8fbb83"/>${tree(24, 130, 1.2)}${tree(118, 122, 0.9, '#6fab86')}${tree(204, 124, 1)}${tree(296, 122, 1.2)}
      <rect y="166" width="320" height="16" fill="#b9b493"/><rect y="180" width="320" height="60" fill="#6f7b82"/><rect y="180" width="320" height="5" fill="#5d6970"/><rect y="194" width="320" height="5" fill="${WHITE}"/>
      <path d="M20 168q3 -9 6 0M30 168q4 -7 6 0M236 168q3 -9 6 0M106 169q3 -8 6 0" stroke="#6f9f63" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${[52, 172, 288].map(post).join('')}
      ${beam(146, 180, 92)}<path d="M202 92H210V144H202Z" fill="#4a5459" opacity=".32"/>
      <path d="M0 90H202V93H0Z" fill="${WHITE}"/>${beam(0, 202, 92)}<path d="M198 91H202Q207 96 202 103Q196 109 196 118Q196 126 202 132Q207 139 202 144.500H198Q202 139 198 132Q192 126 192 118Q192 109 198 103Q202 96 198 91Z" fill="#5d6c75"/>
      <path d="M151 94V143" stroke="#c9634e" stroke-width="2" stroke-dasharray="4 4"/>
      ${[[162, 100], [162, 136], [186, 100], [186, 136], [173, 118], [52, 118], [288, 118]].map(b => bolt(...b)).join('')}
      <path d="M151 86V78H202V86" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 78V66" stroke="#c9634e" stroke-width="2.600"/>
      ${tag(176, 56, 'つなぎめで かさなる', null, null, 13)}${tag(160, 219, 'なみがたの いたを つなぐ', null, null, 13)}`);
  }

  // ---------- マンホールは まるい ----------
  add('manhole-round', '320 264', 'みちの マンホールの ふたは、ほとんどが まるい。ドアや まどは しかくいのに', `
    ${bg(264, '#f0e0c6')}<path d="M0 0H320V14H0Z" fill="#b8604c"/><path d="M0 14H320V19H0Z" fill="#94493a"/><path d="M0 104H320V118H0Z" fill="#e2cda9"/><path d="M0 128H320V136H0Z" fill="#dcc7a4"/>
    <rect x="50" y="34" width="66" height="102" rx="2" fill="#fff6e4"/><rect x="55" y="39" width="56" height="97" fill="#a9714c"/><rect x="103" y="39" width="8" height="97" fill="#8d5c3c"/><rect x="62" y="47" width="34" height="34" fill="#8d5c3c"/><rect x="64" y="49" width="32" height="32" fill="#b98360"/><rect x="62" y="90" width="34" height="36" fill="#8d5c3c"/><rect x="64" y="92" width="32" height="34" fill="#b98360"/><circle cx="102" cy="88" r="3" fill="#e5b844"/>
    <rect x="190" y="38" width="88" height="64" rx="2" fill="#fff6e4"/><rect x="196" y="44" width="76" height="52" fill="#a9d0de"/><path d="M196 44H236L212 96H196Z" fill="#c9e3ec"/><path d="M232 44h4v52h-4zM196 68h76v4h-76z" fill="#fff6e4"/><rect x="186" y="101" width="96" height="6" rx="2" fill="#c9a878"/>
    ${[200, 216, 232, 248, 264].map((x, i) => `<path d="M${x} 101v-7" stroke="#5f9f7f" stroke-width="2.500"/><circle cx="${x}" cy="92" r="4.500" fill="${i % 2 ? '#e5b844' : '#d98472'}"/>`).join('')}
    <rect y="136" width="320" height="26" fill="#d9ccb2"/><path d="M60 136L50 162M130 136L124 162M200 136V162M270 136L278 162" stroke="#c4b594" stroke-width="1.500"/><rect y="162" width="320" height="7" fill="#b3a98f"/>
    <rect y="169" width="320" height="95" fill="#747f86"/><path d="M12 180h.1M40 226h.1M66 190h.1M250 184h.1M300 176h.1M228 236h.1M22 206h.1M284 226h.1" stroke="#8f9aa0" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="144" cy="207" rx="80" ry="28" fill="#5b666d"/><ellipse cx="144" cy="205" rx="77" ry="26.500" fill="#99a5aa"/><ellipse cx="144" cy="206" rx="71" ry="23.500" fill="#4c575d"/><ellipse cx="144" cy="204.500" rx="70" ry="23" fill="#7f8c92"/>
    <ellipse cx="144" cy="204.500" rx="58" ry="18.500" fill="none" stroke="#a9b5ba" stroke-width="4" stroke-dasharray="9 6"/><ellipse cx="144" cy="204.500" rx="42" ry="13" fill="none" stroke="#a9b5ba" stroke-width="3.600" stroke-dasharray="8 6"/><ellipse cx="144" cy="204.500" rx="26" ry="7.600" fill="none" stroke="#a9b5ba" stroke-width="3" stroke-dasharray="6 5"/><ellipse cx="144" cy="204.500" rx="10" ry="3" fill="#a9b5ba"/><path d="M80 196q14 -11 40 -13" stroke="#c9d2d5" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${shadow(286, 164, 24, 3)}${kid(288, 142, 1.75, { flip: -1, head: 16, top: '#5f9f7f', bottom: '#4f6f8c', armN: [[0, -13], [7, -7], [9, 0]], armF: [[1, -12], [8, -8], [10, -1]], legN: [[1, 0], [9, 2], [4, 11]], legF: [[-1, 0], [6, 4], [0, 11]] })}
    ${tag(140, 58, 'ドア', 104, 62, 13)}${tag(162, 86, 'まど', 206, 82, 13)}
    ${tag(144, 249, 'ふたは まるい。なぜ？', null, null, 13)}`);

  // ---------- てんじブロック ----------
  {
    const Y = z => f1(18 + 736 / z), W = z => 230 / z, X = (u, z) => f1(150 + u * W(z));
    const quad = (u0, u1, z0, z1, c) => `<path d="M${X(u0, z0)} ${Y(z0)}H${X(u1, z0)}L${X(u1, z1)} ${Y(z1)}H${X(u0, z1)}Z" fill="${c}"/>`;
    const lineB = z0 => quad(-0.49, 0.49, z0, z0 + 0.96, '#eebb3c') + [-0.33, -0.11, 0.11, 0.33].map(u => quad(u - 0.04, u + 0.1, z0 + 0.1, z0 + 0.86, '#c18f22') + quad(u - 0.06, u + 0.06, z0 + 0.1, z0 + 0.86, '#ffdc7e')).join('');
    const dotB = k => quad(k - 0.49, k + 0.49, 5, 5.97, '#eebb3c') + [5.86, 5.67, 5.49, 5.31, 5.13].map(z => { const d = f1(W(z) * 0.19), m = dy => `M${X(k - 0.38, z)} ${f1(+Y(z) + dy)}H${f1(+X(k + 0.38, z) + 1)}`; return `<path d="${m(1)}" stroke="#c18f22" stroke-width="5.200" stroke-linecap="round" stroke-dasharray="0 ${d}"/><path d="${m(0)}" stroke="#ffdc7e" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 ${d}"/>`; }).join('');
    add('tactile-block', '320 270', 'みちの きいろい でこぼこ、てんじブロック。せんの ブロックと てんの ブロックの 2しゅるいが ある', `
      ${bg(270, '#dcebee')}${cloud(58, 24, 0.6)}${town(66, '#c3d8de', [[24, 26], [50, 44], [86, 20], [130, 38], [168, 24], [206, 48], [250, 30], [290, 42], [320, 22]])}<rect y="62" width="320" height="8" fill="#a9c49a"/>${tree(28, 68, 0.8)}${tree(292, 68, 0.8)}${tree(226, 67, 0.6, '#7fb08a')}
      <rect y="70" width="320" height="7" fill="#e0d3ba"/><rect y="76" width="320" height="60" fill="#6f7b82"/>${[6.6, 7.4, 8.3, 9.4, 10.8].map(z => quad(-1.9, 1.9, z, z + z * 0.055, WHITE)).join('')}
      <rect y="133" width="320" height="8" fill="#a9a28c"/><rect y="133" width="320" height="4" fill="#ece5d2"/><rect y="140" width="320" height="130" fill="#ddd0b6"/>
      ${[3, 4, 5].map(z => `<path d="M0 ${Y(z)}H320" stroke="#c9b998" stroke-width="1.500"/>`).join('')}<path d="${[-2.5, -1.5, 1.5, 2.5, -3.5, 3.5].map(u => `M${X(u, 6)} ${Y(6)}L${X(u, 2.8)} ${Y(2.8)}`).join('')}" stroke="#c9b998" stroke-width="1.500"/>
      ${lineB(2.02)}${lineB(3)}${lineB(4)}${[-1, 0, 1].map(dotB).join('')}
      ${shadow(268, 238, 26, 4)}${kid(268, 200, 2, { flip: -1, head: 14, top: '#c9634e', bottom: '#4f6f8c', long: true, hair: '#6b4a35', armN: [[0, -13], [6, -9], [6, -17]] })}
      ${tag(44, 196, 'せん', 130, 199, 14)}${tag(44, 152, 'てん', 96, 157, 14)}
      <g class="lb"><path d="M222 88H306Q314 88 314 96V118Q314 126 306 126H282L274 136L268 126H222Q214 126 214 118V96Q214 88 222 88Z" fill="${WHITE}"/>${T(264, 104, 'なんの', 13)}${T(264, 120, 'ため？', 13)}</g>`);
  }

  // ---------- しろい せんを ひく ----------
  add('crosswalk-paint', '320 250', 'しろいせんは、こなのざいりょうを200どくらいでとかしてながし、うえからガラスのつぶをまいてつくる', `
    ${bg(250, '#dcebee')}${cloud(40, 26, 0.7)}${town(112, '#c3d8de', [[30, 40], [58, 62], [92, 34], [150, 26], [196, 40], [230, 58], [270, 36], [320, 52]])}<rect y="106" width="320" height="10" fill="#a9c49a"/>${tree(20, 112, 1)}${tree(300, 112, 1.1)}
    <rect y="114" width="320" height="14" fill="#e0d3ba"/><rect y="126" width="320" height="5" fill="#b3a98f"/><rect y="130" width="320" height="120" fill="#545e65"/><path d="M18 146h.1M60 222h.1M110 148h.1M290 150h.1M302 224h.1M206 232h.1M144 226h.1M24 236h.1M250 226h.1" stroke="#76828a" stroke-width="3" stroke-linecap="round"/>
    <path d="M-10 142H150L146 158H-18Z" fill="${WHITE}" opacity=".85"/><path d="M-18 158H146V161H-18Z" fill="#c3c6c0"/>
    <path d="M-10 186H214L206 210H-20Z" fill="${WHITE}"/><path d="M-20 210H206V215H-20Z" fill="#c3c6c0"/>
    ${[[20, 202], [34, 193], [48, 205], [62, 196], [76, 190], [84, 203], [98, 195], [110, 204], [118, 192], [10, 191]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#8dbbd3"/>`).join('')}
    ${shadow(60, 180, 18, 3)}${kid(60, 147, 1.75, { head: 10, top: '#e09d62', bottom: '#4f6f8c', armN: [[0, -13], [8, -10], [15, -13]], armF: [[1, -13], [8, -8], [14, -11]] })}<path d="M44 104Q43 82 63 80Q82 80 83 99L86 104H44Z" fill="#fff3d6"/><path d="M44 101H86V104.500H44Z" fill="#dcc79c"/>
    <path d="M80 116L98 114L100 130L84 132Z" fill="#7fa9ba"/><path d="M93 114.500L98 114L100 130L95 131Z" fill="#628ca0"/>
    ${[[98, 138], [104, 146], [96, 152], [108, 156], [101, 164], [112, 168], [93, 170], [106, 178], [98, 182], [115, 182], [90, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#8dbbd3"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r="1" fill="#fff"/>`).join('')}
    ${shadow(168, 180, 18, 3)}${kid(168, 147, 1.75, { head: 8, rot: 6, top: '#5f9f7f', bottom: '#4a5a70', armN: [[0, -13], [9, -9], [17, -11]], legN: [[1, 0], [5, 8], [4, 18]], legF: [[-1, 0], [-4, 9], [-10, 16]] })}<path d="M154 105Q153 84 173 82Q193 82 194 102L198 107H154Z" fill="#fff3d6"/><path d="M154 103H198V107H154Z" fill="#dcc79c"/>
    <path d="M197 129L214 150V186" stroke="#c9634e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="240" cy="209" rx="40" ry="5" fill="#2a2924" opacity=".25"/><path d="M212 148H266V190H212Z" fill="#a9b5ba"/><path d="M254 148H266V190H254Z" fill="#86939a"/><rect x="208" y="188" width="62" height="7" rx="2" fill="#c9634e"/><path d="M208 194H222L214 209H204Z" fill="#74848c"/><path d="M206 207H214V213H204Z" fill="${WHITE}"/><ellipse cx="239" cy="148" rx="27" ry="7" fill="#5d6c75"/><ellipse cx="239" cy="149" rx="22" ry="5" fill="${WHITE}"/>
    <circle cx="228" cy="203" r="8" fill="${INK}"/><circle cx="228" cy="203" r="3" fill="#b7bdbf"/><circle cx="260" cy="203" r="8" fill="${INK}"/><circle cx="260" cy="203" r="3" fill="#b7bdbf"/>
    <path d="M230 138q-5 -6 0 -12t0 -12M246 138q-5 -6 0 -12t0 -12" stroke="#e09d62" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="M284 168Q280 176 283 198H311Q314 176 310 168Q297 173 284 168Z" fill="#e8dcc0"/><path d="M303 170L310 168Q314 176 311 198H304Q306 182 303 170Z" fill="#cdbd98"/><path d="M286 168Q297 160 308 168Q297 173 286 168Z" fill="${WHITE}"/>${T(296, 189, 'こな', 11.5)}
    ${tagW(230, 60, '200どで とかした とりょう', 164, 240, 149)}${tag(74, 60, 'ガラスの つぶ', 103, 145, 12)}
    ${tag(160, 233, 'とかして ながし、つぶを まく', null, null, 13)}`);

  // ---------- おうだんほどうの れきし ----------
  {
    const ukBg = `<rect width="98" height="68" fill="#cfdde6"/><path d="M0 34V14L8 8L16 14V34H18V10H34V34H38V16L47 8L56 16V34H60V12H76V34H80V18L89 10L98 18V34Z" fill="#b98f7c"/><path d="M5 18h5v6h-5zM23 16h5v6h-5zM44 19h5v6h-5zM65 18h5v6h-5zM86 21h5v6h-5z" fill="#f2dfb0"/><rect y="33" width="98" height="5" fill="#d9ccb2"/><rect y="38" width="98" height="30" fill="#6f7b82"/>`;
    const uk = '<use href="#crosswalk-history-u"/>';
    const jp = `<rect width="98" height="68" fill="#dcebee"/><path d="M0 32V16H14V24H30V10H46V24H62V14H80V22H98V32Z" fill="#c3d8de"/><rect y="28" width="98" height="6" fill="#a9c49a"/><rect y="33" width="98" height="5" fill="#e0d3ba"/><rect y="38" width="98" height="30" fill="#6f7b82"/>`;
    const beacon = (x, y, h) => `<path d="M${x} ${y}V${y - h}" stroke="${WHITE}" stroke-width="4"/><path d="M${x} ${y}V${y - h}" stroke="${INK}" stroke-width="4" stroke-dasharray="5 5"/><circle cx="${x}" cy="${y - h - 5}" r="9" fill="#f2a24a" opacity=".3"/><circle cx="${x}" cy="${y - h - 5}" r="6" fill="#ec943a"/><circle cx="${x - 2}" cy="${y - h - 7}" r="2" fill="#fbd9a0"/>`;
    // よこに わたる しま（車は 左右ではなく おくから 手前へ）
    const zeb = (x0, n, w, c = [WHITE], y0 = 40, y1 = 66) => Array.from({ length: n }, (_, i) => { const a = x0 + i * w * 2, k = x => f1(49 + (x - 49) * 1.18); return `<path d="M${a} ${y0}H${a + w}L${k(a + w)} ${y1}H${k(a)}Z" fill="${c[i % c.length]}"/>`; }).join('');
    const sc = [
      `<rect width="98" height="68" fill="#cfe5ea"/><path d="M0 30L30 30L52 10L74 30H98V40H0Z" fill="#93a99f"/><path d="M0 40V14H22V40ZM76 40V18H98V40Z" fill="#e2c49a"/><path d="M0 14H22V19H0ZM76 18H98V23H76Z" fill="#c0704f"/><path d="M8 27h7v13h-7zM84 29h7v11h-7z" fill="#a97b55"/><rect y="38" width="98" height="7" fill="#d9c7a4"/><rect y="45" width="98" height="17" fill="#8fbccc"/><path d="M4 50h12M60 49h12M24 59h14M80 58h12" stroke="#cde2e8" stroke-width="2" stroke-linecap="round"/><rect y="61" width="98" height="7" fill="#c9b694"/>
       <path d="M12 58V52Q12 49 17 49H27Q31 49 31 52V58ZM39 58V52Q39 49 44 49H54Q58 49 58 52V58ZM66 58V52Q66 49 71 49H81Q85 49 85 52V58Z" fill="#8d8a80"/><path d="M12 53Q12 49 17 49H27Q31 49 31 53ZM39 53Q39 49 44 49H54Q58 49 58 53ZM66 53Q66 49 71 49H81Q85 49 85 53Z" fill="#c4c0b2"/>${mini(49, 52, 0.85, { top: '#fff6e4', bottom: '#f3cfae' })}<path d="M43 41.500H55V45H43Z" fill="#c9634e"/>`,
      `<rect width="98" height="68" fill="#56668a"/><path d="M0 58V34H20V28H24V12L30 2L36 12V34H54V58Z" fill="#3f4c6a"/><circle cx="30" cy="16" r="3.500" fill="#f2dfb0"/><path d="M5 40v6M12 40v6M42 40v6M48 40v6" stroke="#e5c56a" stroke-width="3"/><rect y="56" width="98" height="12" fill="#8a8f9c"/><circle cx="66" cy="13" r="12" fill="#f2cf6b" opacity=".3"/><path d="M66 20V62" stroke="#b7bdbf" stroke-width="4"/><path d="M61 62h10l2 3h-14z" fill="#8d9ca4"/><rect x="60" y="6" width="12" height="15" rx="3" fill="#2f3a4d"/><circle cx="66" cy="13" r="4" fill="#d9503f"/><path d="M64 26H42V31H64ZM68 26H90V31H68Z" fill="#c9634e"/><path d="M46 26h4v5h-4zM82 26h4v5h-4z" fill="${WHITE}"/>${mini(85, 66, 0.72, { top: '#3f5a7c', bottom: '#34435a', hair: '#2f3a4d' })}${mini(44, 66, 0.65, { top: '#8a6a7c', bottom: '#4a4052', long: true })}`,
      `<rect width="98" height="68" fill="#f0dfc4"/><path d="M0 34V18L10 10L20 18V34H22V14H42V34ZM66 34V20H80V12H98V34Z" fill="#d5bb98"/><path d="M0 18L10 10L20 18Z" fill="#8a8f9c"/><rect y="32" width="98" height="36" fill="#cbb58f"/><path d="M0 46H98M0 57H98" stroke="#8a7a69" stroke-width="4"/><path d="M0 45H98M0 56H98" stroke="#c4c9c8" stroke-width="1.800"/><path d="M0 4H98" stroke="#5d6c75" stroke-width="1"/><path d="M20 14L25 4H31" stroke="#5d6c75" stroke-width="1.500" fill="none"/>
       <path d="M2 16Q2 13 6 13H40Q44 13 44 16V46H2Z" fill="#c4972c"/><path d="M2 30H44V48H2Z" fill="#3f7a63"/><path d="M6 18h9v11h-9zM18 18h9v11h-9zM30 18h9v11h-9z" fill="#dcebee"/><circle cx="12" cy="49" r="5" fill="${INK}"/><circle cx="33" cy="49" r="5" fill="${INK}"/><path d="M58 36L54 68M80 36L84 68" stroke="${WHITE}" stroke-width="4"/>${mini(69, 60, 0.8, { top: '#6a5f8c', bottom: '#4a4052' })}`,
      `${uk}<path d="M30 40L22 68M66 40L74 68" stroke="#d5dadb" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 6.500"/>${beacon(20, 40, 24)}${beacon(78, 40, 24)}${mini(48, 62, 0.8, { top: '#5f9f7f', bottom: '#4a4052', long: true })}`,
      `${uk}${zeb(10, 3, 6)}<path d="M50 38V68" stroke="#6f7b82" stroke-width="1"/>${zeb(54, 3, 6, ['#d9604c', WHITE])}${mini(47, 56, 0.78, { top: '#e09d62', bottom: '#4a5a70', arm: 'M-6 -21L-11 -13M6 -21L13 -12' })}<path d="M60 46L69 58" stroke="#a97b55" stroke-width="2.500"/><rect x="63" y="57" width="13" height="5" rx="2" fill="#d9604c"/><path d="M80 52h11l-1.500 11h-8z" fill="#b7bdbf"/><ellipse cx="85.500" cy="52" rx="5.500" ry="1.800" fill="#d9604c"/>`,
      `${uk}<path d="M12 38H86L93 68H5Z" fill="#3a3f42"/>${zeb(14, 6, 6.2)}${beacon(8, 40, 24)}${beacon(90, 40, 24)}${mini(38, 62, 0.8, { top: '#c9634e', bottom: '#4f6f8c' })}${mini(58, 62, 0.68, { top: '#e5b844', bottom: '#c9634e', long: true })}`,
      `<rect width="98" height="68" fill="#e6d3b3"/><rect y="54" width="98" height="14" fill="#a97b55"/><path d="M49 14Q30 6 10 12V52Q30 47 49 55Q68 47 88 52V12Q68 6 49 14Z" fill="#8a4a3c"/><path d="M49 12Q31 5 13 10V48Q31 44 49 51Z" fill="${WHITE}"/><path d="M49 12Q67 5 85 10V48Q67 44 49 51Z" fill="#f1eadb"/><path d="M19 17q11 -2 24 3M19 24q11 -2 24 3M19 31q11 -2 24 3M19 38q8 -1 15 1" stroke="#b5b3a8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M55 21Q67 17 80 18V40Q67 39 55 43Z" fill="#6f7b82"/><path d="M57 25Q68 21.500 78 22M57 38Q68 34.500 78 35" stroke="${WHITE}" stroke-width="2.500" fill="none"/>`,
      `${jp}${zeb(54, 3, 7)}<path d="M46 40L45 67" stroke="${WHITE}" stroke-width="4"/>${car(20, 60, 0.7, '#6a98bd', '#4f7fa8')}${mini(72, 41, 0.72, { top: '#e5b844', bottom: '#c9634e', arm: 'M-6 -21L-8.600 -13M6 -21L9 -33' })}`,
      `${jp}<path d="M8 38H90L98 60V68H0V60Z" fill="#5d6970"/>${zeb(13, 6, 6.500)}${tree(12, 34, 0.6)}${tree(86, 34, 0.6)}${mini(46, 60, 0.8, { top: '#6a98bd', bottom: '#5a5f70', arm: 'M-6 -21L-8.600 -13M6 -21L9 -33' })}`];
    const tx = [['79ねんより まえ', 'ポンペイの', 'みちに とびいし'], ['1868', 'ロンドンに', 'ガスとうの', 'しんごう'], ['1920', 'とうきょうに', 'でんしゃろせん', 'おうだんせん'], ['1934', 'イギリスで', 'びょうと', 'オレンジの とう'], ['1949', 'イギリスで', 'しまの ためし'], ['1951', 'しろくろの', '「ゼブラ」が', 'せいしきに'], ['1960', 'にほんで', 'どうろ', 'こうつうほう'], ['1967', 'にほんで', 'いちじていしが', 'ぎむに'], ['1992', 'にほんも', 'しまだけの', 'かたちに']];
    add('crosswalk-history', '320 420', 'おうだんほどうのれきし。ポンペイのとびいし、ロンドンのしんごう、とうきょうのでんしゃろせんおうだんせん、イギリスのびょうととう、しまのためし、ゼブラ、にほんのほうりつ、いちじていし、いまのかたち', `
      <defs><g id="crosswalk-history-u">${ukBg}</g><clipPath id="crosswalk-history-c"><rect width="98" height="68" rx="8"/></clipPath></defs>${bg(420, '#e6dcc4')}<rect y="139" width="320" height="137" fill="#dde4d0"/><rect y="276" width="320" height="144" fill="#d5e2e4"/>
      ${sc.map((s, i) => { const x = 6 + (i % 3) * 105, y = 8 + Math.floor(i / 3) * 137; return `<g transform="translate(${x} ${y})"><g clip-path="url(#crosswalk-history-c)">${s}</g></g>${i % 3 ? next(x - 6.5, y + 34) : ''}${T(x + 2, y + 84, tx[i][0], i ? 15 : 12.5, '#a34a38', 'start', 700)}${tx[i].slice(1).map((t, j) => T(x + 2, y + 99 + j * 14.5, t, 12, '', 'start')).join('')}`; }).join('')}`);
  }

  // ---------- おうだんほどうの ことば ----------
  add('crosswalk-words', '320 260', 'おうだんほどうは、みちをよこぎる「おうだん」と、あるくひとのみち「ほどう」をあわせたことば', `
    ${bg(260, '#dcebee')}${town(134, '#c3d8de', [[24, 24], [54, 44], [84, 20], [128, 36], [170, 18], [204, 50], [240, 28], [288, 40], [320, 20]])}<rect y="126" width="320" height="10" fill="#a9c49a"/>${tree(24, 134, 0.9)}${tree(298, 134, 0.9)}
    <path d="M86 134H234L262 260H58Z" fill="#6f7b82"/><path d="M0 134H78L46 260H0Z" fill="#e0d3ba"/><path d="M78 134H88L60 260H46Z" fill="#b7ab94"/><path d="M242 134H320V260H274Z" fill="#e0d3ba"/><path d="M232 134H242L274 260H260Z" fill="#b7ab94"/><path d="M0 164H70M0 206H59M250 164H320M261 206H320" stroke="#c9b998" stroke-width="1.500"/><path d="M160 134V156M160 226V260" stroke="${WHITE}" stroke-width="3" stroke-dasharray="10 7"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const a = 88 + i * 25.5, k = x => f1(160 + (x - 160) * 1.16); return `<path d="M${a} 162H${a + 14}L${k(a + 14)} 220H${k(a)}Z" fill="${WHITE}"/>`; }).join('')}
    ${shadow(132, 204, 19, 3.500)}${kid(130, 168, 1.8, { top: '#6a98bd', bottom: '#4f6f8c', happy: true, armN: [[0, -13], [5, -7], [8, -2]], armF: [[1, -13], [4, -23], [5, -32]], legN: [[1, 0], [5, 8], [7, 17]], legF: [[-1, 0], [-3, 9], [-9, 16]] })}
    ${arrow(226, 190, 90, 56, '#e09d62', 11)}
    <rect x="14" y="17" width="124" height="54" rx="10" fill="#c4972c"/><rect x="14" y="14" width="124" height="54" rx="10" fill="#f3cf7a"/><rect x="182" y="17" width="124" height="54" rx="10" fill="#7fa9ba"/><rect x="182" y="14" width="124" height="54" rx="10" fill="#b9dbe7"/>
    ${T(76, 38, 'おうだん', 20, '', 'middle', 700)}${T(76, 58, 'みちを よこぎる', 12.5)}${T(244, 38, 'ほどう', 20, '', 'middle', 700)}${T(244, 58, 'あるく ひとの みち', 12.5)}${T(160, 49, '＋', 22, '', 'middle', 700)}
    ${tag(160, 242, '＝ よこぎる ばしょ', null, null, 14)}`);

  // ---------- しましまの うつりかわり ----------
  {
    const bars = (dx, side) => `<path d="${[0, 1, 2, 3, 4].map(i => { const a = 24 + i * 25, k = x => f1(dx + 78 + (x - 78) * 1.18); return `M${dx + a} 116H${dx + a + 11}L${k(a + 11)} 196H${k(a)}Z`; }).join('')}" fill="${WHITE}"/>${side ? `<path d="M${dx + 17} 112H${dx + 142}L${dx + 143} 121H${dx + 15}ZM${dx + 7} 189H${dx + 150}L${dx + 152} 201H${dx + 4}Z" fill="${WHITE}"/>` : ''}`;
    const pud = i => { const x = 35 + i * 25, k = (v, y) => f1(78 + (v - 78) * (1 + 0.18 * (y - 116) / 80)); return `<path d="M${k(x, 138)} 138q3 -5 7 -2t7.500 1L${k(x + 14, 189)} 189H${k(x, 189)}Z" fill="#7db4ce"/>${[150, 164, 178].map((y, j) => `<ellipse cx="${k(x + 5 + (i + j) % 2 * 4, y)}" cy="${y}" rx="4.500" ry="1.900" fill="none" stroke="#dff0f6" stroke-width="1.300"/>`).join('')}`; };
    const brolly = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-30" stroke="#8a6449" stroke-width="2"/><path d="M-24 -24Q-20 -46 0 -46T24 -24Q18 -28 12 -24Q6 -28 0 -24Q-6 -28 -12 -24Q-18 -28 -24 -24Z" fill="${c}"/><path d="M0 -46Q20 -46 24 -24Q18 -28 12 -24Q10 -38 0 -46Z" fill="${d}"/></g>`;
    add('road-crosswalk-stripes', '320 250', 'むかしのはしごがたは、せんにかこまれたところにみずがたまった。いまはしましまだけ', `
      ${bg(250, '#b9c9d1')}<path d="M0 0H320V16Q296 30 272 18Q246 34 216 18Q190 32 160 18Q130 34 104 18Q76 32 48 18Q22 30 0 16Z" fill="#93a5af"/>${town(92, '#a3b7c0', [[22, 26], [50, 44], [86, 22], [118, 38], [158, 26], [186, 46], [222, 24], [262, 40], [320, 26]])}
      <rect y="84" width="320" height="12" fill="#8fae8a"/><rect y="94" width="320" height="10" fill="#cfc4ad"/><rect y="103" width="320" height="5" fill="#a39a86"/><rect y="107" width="320" height="143" fill="#535d64"/>
      ${bars(0, true)}${[0, 1, 2, 3].map(pud).join('')}${bars(160, false)}
      ${rain([[16, 34], [44, 56], [74, 40], [98, 62], [126, 38], [150, 66], [176, 40], [204, 60], [288, 42], [236, 36], [310, 64], [12, 74], [264, 66], [136, 88], [28, 112], [306, 116], [168, 100]], '#e3edf1')}
      ${shadow(60, 104, 13, 2.500)}${person(60, 104, 1, { top: '#e5b844', bottom: '#4f6f8c', long: true })}${brolly(70, 91, 0.95, '#c9634e', '#a84c39')}${shadow(238, 104, 13, 2.500)}${person(238, 104, 1, { top: '#6a98bd', bottom: '#5a5f70' })}${brolly(248, 91, 0.95, '#5f9f7f', '#46806a')}
      <path d="M158 107H162V250H158Z" fill="${WHITE}"/><circle cx="160" cy="154" r="12" fill="${WHITE}"/>${next(157.5, 154)}
      ${tag(79, 226, 'むかし（みずが たまる）', null, null, 12)}${tag(241, 226, 'いま（しましまだけ）', null, null, 12)}`);
  }

  // ---------- ひしがたの しるし ----------
  {
    const dia = y => `<path d="M126 ${y - 15}L135 ${y}L126 ${y + 15}L117 ${y}Z" fill="none" stroke="${WHITE}" stroke-width="4.500" stroke-linejoin="round"/>`;
    const bush = (x, y, r) => `<circle cx="${x + 2}" cy="${y + 4}" r="${r}" fill="#2a2924" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.55}" fill="#7fb497"/>`;
    const topCar = (x, y, c, d, f) => `<g transform="translate(${x} ${y}) scale(1 ${f})"><rect x="-13" y="-22" width="30" height="48" rx="9" fill="#2a2924" opacity=".2"/><rect x="-15" y="-24" width="30" height="48" rx="9" fill="${c}"/><path d="M8 -24Q15 -23 15 -15V15Q15 23 8 24Z" fill="${d}"/><path d="M-11 -9Q0 -14 11 -9L9 0H-9Z" fill="#cfe3ea"/><path d="M-9 13H9L10 18Q0 20 -10 18Z" fill="#cfe3ea"/><path d="M-11 -21h5M6 -21h5" stroke="#fbeeb4" stroke-width="3" stroke-linecap="round"/></g>`;
    add('road-diamond-marking', '320 310', 'おうだんほどうのやく30メートルてまえにひしがたがひとつ、さらに10から20メートルあけてもうひとつ', `
      ${bg(310, '#9cc38c')}<path d="M0 0H60V310H0Z" fill="#8fb97f"/><rect x="80" width="18" height="310" fill="#e0d3ba"/><rect x="96" width="4" height="310" fill="#b7ab94"/><rect x="206" width="18" height="310" fill="#e0d3ba"/><rect x="204" width="4" height="310" fill="#b7ab94"/><path d="M80 40h16M80 100h16M80 160h16M80 220h16M80 280h16M208 40h16M208 100h16M208 160h16M208 220h16M208 280h16" stroke="#c9b998" stroke-width="1.500"/>
      <rect x="100" width="104" height="310" fill="#6f7b82"/><path d="M152 0V28M152 104V310" stroke="${WHITE}" stroke-width="3" stroke-dasharray="15 11"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${104 + i * 17}" y="42" width="10" height="42" fill="${WHITE}"/>`).join('')}<rect x="102" y="93" width="48" height="5" fill="${WHITE}"/><rect x="155" y="28" width="47" height="5" fill="${WHITE}"/>
      ${dia(189)}${dia(233)}${topCar(126, 281, '#6a98bd', '#4f7fa8', 1)}${topCar(179, -4, '#e5b844', '#c4972c', -1)}
      <path d="M4 104H56V150H4Z" fill="#a84c39"/><path d="M4 104H56V127H4Z" fill="#c9634e"/><path d="M4 127H56" stroke="#8f3b30" stroke-width="2"/><path d="M12 166H58V212H12Z" fill="#a9b5ba"/><path d="M12 166H35V212H12Z" fill="#c1cbce"/>${bush(30, 236, 14)}${bush(56, 252, 11)}${bush(20, 290, 15)}${bush(66, 162, 9)}${bush(64, 14, 11)}${bush(24, 22, 15)}${bush(300, 34, 14)}${bush(306, 246, 12)}${bush(262, 294, 13)}${bush(300, 290, 15)}
      ${shadow(88, 76, 9, 2.500)}${person(88, 76, 0.88, { top: '#c9634e', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L9 -31" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="9.500" cy="-33" r="1.800" fill="#f3cfae"/>' })}
      <g class="lb"><path d="M138 189H238M138 233H262" stroke="${WHITE}" stroke-width="2" stroke-dasharray="3 4"/><path d="M205 85H262" stroke="${WHITE}" stroke-width="2" stroke-dasharray="3 4"/><path d="M234 88V186M229 94L234 87L239 94M229 180L234 187L239 180" stroke="#a34a38" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M252 88V230M247 94L252 87L257 94M247 224L252 231L257 224" stroke="#2f5f8c" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${tag(264, 63, 'おうだんほどう', 196, 63, 12)}${tagW(262, 126, 'やく 30メートル', 104)}${tagW(262, 211, '40〜50メートル', 104)}`);
  }

  // ---------- しんごうが なくても とまる ----------
  add('crosswalk-stop-rule', '320 250', 'しんごうのないおうだんほどうでも、わたろうとしているひとがいたら、くるまはとまる', `
    ${bg(250, '#cfe5ea')}${cloud(190, 26, 0.7)}<path d="M0 98V54L26 34L52 54V98Z" fill="#f3e0c0"/><path d="M-4 56L26 32L56 56L52 60L26 40L0 60Z" fill="#b8604c"/><path d="M12 62h14v14h-14z" fill="#a9d0de"/><path d="M262 98V46H320V98Z" fill="#c3d8de"/><path d="M272 56h9v9h-9zM290 56h9v9h-9zM308 56h9v9h-9zM272 74h9v9h-9zM290 74h9v9h-9zM308 74h9v9h-9z" fill="#dcebee"/>
    <rect y="92" width="320" height="10" fill="#9cc38c"/>${tree(80, 98, 1)}${tree(246, 98, 1.1)}${tree(112, 96, 0.7, '#6fab86')}
    <path d="M148 98H214L330 250H70Z" fill="#6f7b82"/><path d="M0 98H140L48 250H0Z" fill="#e0d3ba"/><path d="M140 98H148L74 250H48Z" fill="#b7ab94"/><path d="M214 98H222L346 250H326Z" fill="#b7ab94"/><path d="M222 98H320V250H346Z" fill="#e0d3ba"/>
    <path d="M180.500 98H182L182.500 110H180ZM179.800 118H182.800L183.300 134H179.200ZM179 144H183.600L184.400 168H178.200Z" fill="${WHITE}"/><path d="M185 170H272L276 177H185Z" fill="${WHITE}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = 108 + i * 26, k = x => f1(181 + (x - 181) * 1.22); return `<path d="M${a} 188H${a + 14}L${k(a + 14)} 226H${k(a)}Z" fill="${WHITE}"/>`; }).join('')}
    ${shadow(222, 164, 40, 5)}${carF(222, 163, 1.72, '#c9634e', '#a84c39')}<g transform="translate(-32 0)"><circle cx="238" cy="119.500" r="6.500" fill="#f3cfae"/><path d="M231 119Q230 111.500 238 111.500T245 119Q240 114.500 231 119Z" fill="#5a4334"/><path d="M236 120h.1M240.500 120h.1" stroke="${INK}" stroke-width="1.600" stroke-linecap="round"/><path d="M230 127Q232 124.500 238 125T246 127Z" fill="#6a98bd"/></g><path d="M186 110l-7 -6M183 120l-9 -2M258 110l7 -6M261 120l9 -2" stroke="#fffdf8" stroke-width="2.600" stroke-linecap="round"/>
    <rect x="28" y="70" width="5" height="106" fill="#a3b0b6"/><path d="M10 48L30.500 28L51 48V80H10Z" fill="${WHITE}"/><path d="M13 49L30.500 32L48 49V77H13Z" fill="#2f6fb0"/><path d="M30.500 40L45 73H16Z" fill="${WHITE}"/><circle cx="31" cy="50" r="2.800" fill="${INK}"/><path d="M31 54V61M31 61L35 69M31 61L27 69M31 55L36 60M31 55L27 60" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>
    ${shadow(76, 212, 22, 4)}${person(76, 212, 2, { top: '#e5b844', bottom: '#4f6f8c', hair: '#6b4a35', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L10.500 -33" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="11.200" cy="-35" r="2" fill="#f3cfae"/>' })}
    ${tag(186, 238, 'しんごうが なくても とまる', null, null, 14)}`);

  // ---------- エスコートゾーン ----------
  {
    const dots = (y, d, w) => `<path d="M75 ${y}H246" stroke="#8d979b" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0 ${d}" transform="translate(0.500 1)"/><path d="M75 ${y}H246" stroke="${WHITE}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0 ${d}"/>`;
    const row = Array.from({ length: 13 }, (_, i) => { const x = 78 + i * 13.7; return `<path d="M${x} 151L${x} 172" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 5.200"/>`; }).join('');
    const yl = (x, w, dot) => `<rect x="${x}" y="142" width="${w}" height="38" fill="#eebb3c"/>` + (dot ? [148, 156, 164, 172].map(y => `<path d="M${x + 4} ${y}H${x + w - 3}" stroke="#c18f22" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 8" transform="translate(0 1)"/><path d="M${x + 4} ${y}H${x + w - 3}" stroke="#ffdc7e" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 8"/>`).join('') : `<path d="M${x + 3} 148.500H${x + w - 3}M${x + 3} 157.500H${x + w - 3}M${x + 3} 166.500H${x + w - 3}M${x + 3} 175.500H${x + w - 3}" stroke="#c18f22" stroke-width="4"/><path d="M${x + 3} 147.500H${x + w - 3}M${x + 3} 156.500H${x + w - 3}M${x + 3} 165.500H${x + w - 3}M${x + 3} 174.500H${x + w - 3}" stroke="#ffdc7e" stroke-width="3"/>`);
    add('crosswalk-escort-zone', '320 250', 'おうだんほどうのまんなかに、しろいでこぼこのおびがならぶ。エスコートゾーン', `
      ${bg(250, '#dcebee')}${cloud(200, 30, 0.7)}${town(88, '#c3d8de', [[30, 34], [58, 54], [262, 0], [290, 50], [320, 30]])}<path d="M0 84V46H54V84Z" fill="#e8d3ae"/><path d="M0 40H58V48H0Z" fill="#b8604c"/><path d="M6 56h12v12h-12zM26 56h12v12h-12z" fill="#a9d0de"/><rect y="80" width="320" height="10" fill="#9cc38c"/>${tree(272, 88, 1)}${tree(300, 86, 0.8, '#6fab86')}${tree(62, 88, 0.7)}
      <path d="M70 88H250V250H70Z" fill="#5f6a71"/><path d="M0 88H62V250H0Z" fill="#ddd0b6"/><rect x="62" y="88" width="8" height="162" fill="#b3a98f"/><path d="M258 88H320V250H258Z" fill="#ddd0b6"/><rect x="250" y="88" width="8" height="162" fill="#b3a98f"/><path d="M0 114H62M0 208H62M258 114H320M258 208H320M31 88V142M31 180V250M289 88V142M289 180V250" stroke="#c9b998" stroke-width="1.500"/>
      <path d="M160 88V112M160 212V250" stroke="${WHITE}" stroke-width="3" stroke-dasharray="9 7"/>
      <path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M${79 + i * 24} 116h13v24h-13zM${79 + i * 24} 183h13v24h-13z`).join('')}" fill="${WHITE}"/><rect x="72" y="142" width="176" height="39" fill="#4d575e"/>${dots(146, 5.7, 3.6)}${dots(177, 5.7, 3.6)}${row}
      ${yl(-2, 32)}${yl(30, 32, 1)}${yl(258, 32, 1)}${yl(290, 32)}
      ${shadow(126, 166, 24, 4)}<path d="M144 118L186 163" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><path d="M179 155.500L186 163" stroke="#c9634e" stroke-width="3.500" stroke-linecap="round"/>${kid(124, 121, 2.3, { top: '#5f9f7f', bottom: '#4a5a70', hair: '#4a3a30', armN: [[0, -13], [4, -6], [9, -2]], armF: [[-1, -13], [-4, -6], [-4, 0]], legN: [[1, 0], [6, 8], [7, 17]], legF: [[-1, 0], [-3, 9], [-9, 16]] })}
      ${tag(160, 231, 'まんなかの ぶつぶつの おび', 204, 162, 13)}`);
  }

  // ---------- トンネルを ほる ----------
  {
    const rock = l => l.map(([x, y, r]) => `<path d="M${x - r} ${y}L${x - r * 0.4} ${f1(y - r * 0.7)}L${f1(x + r * 0.7)} ${f1(y - r * 0.5)}L${x + r} ${f1(y + r * 0.4)}Z"/>`).join('');
    add('tunnel-making', '320 282', 'やまのトンネルは、1メートルほどほっては、ふきつけてかためる、をくりかえしてすすむ', `
      ${bg(282, '#cfe5ea')}${cloud(40, 30, 0.7)}<path d="M0 116C40 104 60 50 112 34C160 20 200 44 238 32C276 22 300 36 320 44V282H0Z" fill="#7dac73"/><path d="M0 128C44 114 64 62 114 46C160 32 200 56 238 44C276 34 300 48 320 56V282H0Z" fill="#b98f63"/><path d="M60 98C120 60 220 104 320 78V120C220 140 130 104 30 124Z" fill="#a97f56"/><path d="M0 214H320V282H0Z" fill="#94694a"/>
      <g fill="#8d6847">${rock([[100, 74, 8], [160, 68, 10], [210, 92, 8], [262, 70, 11], [300, 104, 10], [292, 146, 12], [308, 186, 9], [298, 262, 9], [40, 266, 8], [130, 98, 7], [54, 116, 6]])}</g>
      ${tree(74, 62, 0.9)}${tree(126, 42, 0.8)}${tree(196, 46, 0.9, '#6fab86')}${tree(284, 38, 0.8)}
      <path d="M0 118H262L268 134L261 152L269 172L262 192L266 214H0Z" fill="#4a555b"/><path d="M244 118H262L268 134L261 152L269 172L262 192L266 214H244Z" fill="#6b5442"/><path d="M262 118L268 134L261 152L269 172L262 192L266 214H258L261 192L255 172L254 152L260 134L255 118Z" fill="#d9a066"/>
      <rect y="118" width="244" height="96" fill="#8f9a9e"/><rect y="118" width="244" height="10" fill="#d5dadb"/><rect y="128" width="244" height="5" fill="#aab4b7"/><path d="M30 118V214M61 118V214M91 118V214M122 118V214M152 118V214M183 118V214M213 118V214M244 118V214" stroke="#d5dadb" stroke-width="3"/><path d="M32.500 128V214M63.500 128V214M93.500 128V214M124.500 128V214M154.500 128V214M185.500 128V214M215.500 128V214" stroke="#74808a" stroke-width="2"/><path d="M0 206H266V215H0Z" fill="#5d5148"/>
      <path d="M238 146L245 119H262L266 128Z" fill="#dfe3e2" opacity=".9"/>${[[246, 126], [253, 122], [258, 128], [249, 133], [262, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#eef0ee"/>`).join('')}
      ${shadow(176, 208, 40, 4)}<path d="M176 178L200 146L226 156L238 146" stroke="#c4972c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 176L200 144L226 154L238 144" stroke="#efc75c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="146" r="4.500" fill="#5d6c75"/><path d="M232 149L242 141" stroke="#5d6c75" stroke-width="7" stroke-linecap="round"/>
      <path d="M138 196V176Q138 172 142 172H150V160Q150 156 154 156H172L180 172H206Q212 172 212 178V196Z" fill="#e5b844"/><path d="M138 188H212V196H138Z" fill="#c4972c"/><path d="M155 161H169L175 173H155Z" fill="#cfe3ea"/><circle cx="154" cy="198" r="9" fill="${INK}"/><circle cx="154" cy="198" r="4" fill="#b7bdbf"/><circle cx="196" cy="198" r="9" fill="${INK}"/><circle cx="196" cy="198" r="4" fill="#b7bdbf"/>
      ${person(228, 208, 0.95, { top: '#e09d62', bottom: '#4f6f8c' })}<path d="M218.500 176Q218 166.500 228 166.500T237.500 176Z" fill="#fff3d6"/><path d="M217 175H239V177.500H217Z" fill="#dcc79c"/>
      ${person(100, 208, 0.95, { top: '#6a98bd', bottom: '#5a5f70' })}<path d="M90.500 176Q90 166.500 100 166.500T109.500 176Z" fill="#fff3d6"/><path d="M89 175H111V177.500H89Z" fill="#dcc79c"/>
      <path d="M245 224V230H264V224" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(254, 246, '1メートル', 12, WHITE, 'middle', 700)}
      ${arrow(312, 164, 90, 24, '#f0b27a', 9)}
      ${tag(64, 236, 'かためた ところ', 46, 123, 13)}${tag(252, 92, 'ふきつける', 254, 122, 12)}${tag(160, 264, 'すこしずつ すすむ', null, null, 13)}`);
  }

  // ---------- トンネルの いりぐちの あかり ----------
  {
    const lamp = (x, r) => `<path d="M${x - 5} 86H${x + 5}L${x + r} 178H${x - r}Z" fill="#fff0b4" opacity=".2"/><rect x="${x - 5}" y="80" width="10" height="5" rx="2" fill="#5d6c75"/><rect x="${x - 4}" y="84" width="8" height="3.500" rx="1.700" fill="#fff6cf"/>`;
    add('road-tunnel-entrance-lighting', '320 230', 'トンネルのいりぐちはでんきがおおくてあかるく、おくへいくほどでんきがへってふつうのあかるさになる', `
      <defs><linearGradient id="road-tunnel-entrance-lighting-g"><stop offset="0" stop-color="#f3dfa0"/><stop offset=".3" stop-color="#d9c48a"/><stop offset=".62" stop-color="#8f9088"/><stop offset="1" stop-color="#66737b"/></linearGradient></defs>
      ${bg(230, '#cfe5ea')}${sun(26, 30, 13)}<path d="M40 190V94C62 60 96 34 150 26C210 16 280 20 320 28V190Z" fill="#7dac73"/><path d="M58 190V88C78 62 110 46 154 38C210 28 280 32 320 40V190Z" fill="#a97f56"/><path d="M58 190V66H320V190Z" fill="#94694a" opacity=".55"/>${tree(124, 40, 0.6)}${tree(176, 32, 0.7)}${tree(268, 28, 0.6, '#6fab86')}
      <path d="M52 66H320V80H52Z" fill="#c9cfcf"/><path d="M52 76H320V80H52Z" fill="#a3adb0"/><rect x="58" y="80" width="262" height="104" fill="url(#road-tunnel-entrance-lighting-g)"/><path d="M44 62H62V184H44Z" fill="#dcd6c6"/><path d="M56 62H62V184H56Z" fill="#b9b2a0"/>
      ${[72, 85, 98, 111, 124, 137].map(x => lamp(x, 17)).join('')}${[156, 180, 206].map(x => lamp(x, 20)).join('')}${[244, 292].map(x => lamp(x, 24)).join('')}
      <rect y="180" width="320" height="50" fill="#6f7b82"/><rect y="178" width="320" height="4" fill="#b7ab94"/><path d="M58 182H150L170 230H40Z" fill="#fff0b4" opacity=".22"/><path d="M0 207H320" stroke="${WHITE}" stroke-width="3" stroke-dasharray="18 13"/><path d="M0 178H44V166Q20 160 0 168Z" fill="#9cc38c"/>
      ${shadow(104, 199, 34, 3.500)}${car(104, 198, 1.15, '#c9634e', '#a84c39')}${arrow(182, 178, 90, 22, '#f0b27a', 8)}
      ${tagW(88, 52, 'いりぐち：いっぱい', 124, 98, 86, 12.5)}${tagW(262, 52, 'おく：ふつう', 88, 292, 86, 12.5)}`);
  }

  // ---------- トンネルの れきし ----------
  {
    const rk = (c = '#a97f56', d = '#94694a') => `<rect width="148" height="84" fill="${c}"/><path d="M8 14l10 -6l8 7zM60 8l9 -4l6 6zM118 14l11 -7l8 8zM4 66l9 -6l7 8zM134 60l8 -6l6 8z" fill="${d}"/>`;
    const helm = (x, y) => `<path d="M${x - 8.5} ${y}Q${x - 9} ${y - 10} ${x} ${y - 10}T${x + 8.5} ${y}Z" fill="#fff3d6"/><path d="M${x - 10} ${y - 1}H${x + 10}V${y + 1}H${x - 10}Z" fill="#dcc79c"/>`;
    const sc = [
      `${rk()}<path d="M0 26H86L93 38L86 50L92 62L86 74H0Z" fill="#5a4a3c"/><path d="M0 68H88L86 76H0Z" fill="#7a624a"/><path d="M0 72H70" stroke="#8fbccc" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="38" r="17" fill="#f2cf6b" opacity=".2"/><path d="M20 44h8l-2 5h-4z" fill="#c0704f"/><path d="M24 34q5 6 0 10q-5 -4 0 -10z" fill="#f2cf6b"/>${mini(56, 73, 0.98, { top: '#8fa7b5', bottom: '#6b5a4c', arm: 'M-6 -21L-10 -14M6 -21L15 -27' })}<path d="M66 56L77 34" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><path d="M65 32Q78 31 87 44" stroke="#c4c9c8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 74l7 -6l8 2l3 6zM100 60l5 -4l6 5z" fill="#c9a878"/>`,
      `<rect width="148" height="84" fill="#8fc0d6"/><path d="M0 13Q9 9 18 13T36 13T54 13T72 13T90 13T108 13T126 13T148 13V28H0Z" fill="#5f9bbd"/><path d="M14 13L18 4H46L42 13Z" fill="#8a6449"/><path d="M30 4V-6" stroke="#6b5a4c" stroke-width="2"/><path d="M0 26H148V84H0Z" fill="#8d7257"/><path d="M0 40H64V78H0Z" fill="#b8604c"/><path d="M0 49H64M0 58H64M0 67H64M12 40V49M34 40V49M54 40V49M22 49V58M44 49V58M12 58V67M34 58V67M54 58V67" stroke="#d98d78" stroke-width="1.500"/><rect x="64" y="36" width="44" height="44" fill="#4a5459"/><path d="M60 34H112V39H60ZM60 77H112V82H60ZM107 34H112V82H107ZM60 34H65V82H60ZM60 56H110V60H60ZM84 36H88V80H84Z" fill="#a3b0b6"/>${[[75, 56], [98, 56], [75, 77.5], [98, 77.5]].map(([x, y], i) => mini(x, y, 0.46, { top: ['#c9634e', '#e5b844', '#5f9f7f', '#6a98bd'][i], arm: 'M-6 -21L-8 -13M6 -21L14 -22' })).join('')}<path d="M118 58H134" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><path d="M130 52L137 58L130 64" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      `${rk('#8f9a94', '#7b8781')}<path d="M0 18H94L101 32L95 46L102 60L96 76H0Z" fill="#4a5459"/><path d="M0 72H98V84H0Z" fill="#6b6257"/><path d="M0 74H90" stroke="#b7bdbf" stroke-width="2"/><path d="M0 60Q16 70 30 56" stroke="#c9634e" stroke-width="4" fill="none"/><path d="M28 48H72V60H28Z" fill="#c4972c"/><path d="M28 48H72V53H28Z" fill="#e5b844"/><path d="M72 51H84V57H72Z" fill="#8d9ca4"/><path d="M84 54H112" stroke="#d5dadb" stroke-width="3.500"/><path d="M36 60V68M64 60V68" stroke="#5d6c75" stroke-width="5"/><circle cx="36" cy="70" r="5" fill="${INK}"/><circle cx="64" cy="70" r="5" fill="${INK}"/><path d="M100 46l8 -8M103 62l8 8M97 42l1 -9" stroke="#f2cf6b" stroke-width="2.500" stroke-linecap="round"/>${mini(20, 76, 0.95, { top: '#6a98bd', bottom: '#4a4052', arm: 'M-6 -21L-8 -13M6 -21L13 -25' })}`,
      `${rk('#8f9a94', '#7b8781')}<path d="M0 18H78L84 32L78 46L85 60L80 76H0Z" fill="#4a5459"/><path d="M0 72H82V84H0Z" fill="#6b6257"/><path d="M112 12L117 30L132 20L126 36L144 42L127 49L134 66L118 57L110 74L104 57L88 64L96 48L82 40L98 34L90 18L106 28Z" fill="#e09d62"/><path d="M112 24L116 35L125 30L121 39L131 43L120 47L123 57L115 51L110 60L107 50L97 53L102 45L94 40L103 37L99 28L108 34Z" fill="#f7e08a"/><path d="M84 18l5 -5l4 5zM136 74l6 -5l4 6zM84 72l6 -4l4 6z" fill="#c9ceca"/><g transform="translate(47 62)"><path d="M-14 -7H12V-1H-14ZM-14 0H12V6H-14ZM-14 7H12V13H-14Z" fill="#c9634e"/><path d="M-14 -7H12V-5H-14ZM-14 0H12V2H-14ZM-14 7H12V9H-14Z" fill="#df8773"/><path d="M-4 -8H2V14H-4Z" fill="#f3e3c4"/><path d="M12 -4Q20 -6 24 -14" stroke="#c9a878" stroke-width="2" fill="none"/></g>${mini(14, 76, 0.95, { top: '#e5b844', bottom: '#4a4052', arm: 'M-6 -21L-8 -30M6 -21L8 -30' })}`,
      `${rk()}<path d="M36 84V52A38 40 0 0 1 112 52V84Z" fill="#d5dadb"/><path d="M43 84V53A31 33 0 0 1 105 53V84Z" fill="#6f7b82"/><path d="M36 76L14 80M35 58L12 54M41 38L22 25M55 22L44 4M74 15V-4M93 22L104 4M107 38L126 25M113 58L136 54M112 76L134 80" stroke="#7a8890" stroke-width="4" stroke-linecap="round"/><path d="M36 76L14 80M35 58L12 54M41 38L22 25M55 22L44 4M74 15V-4M93 22L104 4M107 38L126 25M113 58L136 54M112 76L134 80" stroke="#c9d2d5" stroke-width="1.500" stroke-linecap="round"/><path d="M36 77H112V84H36Z" fill="#7a624a"/>${mini(74, 79, 0.95, { top: '#e09d62' })}${helm(74, 47)}`,
      `<rect width="148" height="84" fill="#cfe5ea"/><path d="M0 60C24 40 36 8 74 8S124 40 148 60V84H0Z" fill="#7dac73"/><path d="M74 8C112 8 124 40 148 60V84H110Q112 30 74 8Z" fill="#6a9b66"/><path d="M36 74V56A38 36 0 0 1 112 56V74Z" fill="#d9d4c6"/><path d="M44 74V56A30 28 0 0 1 104 56V74Z" fill="#3f4a52"/><path d="M54 74V59A20 18 0 0 1 94 59V74Z" fill="#55626b"/><path d="M57 40l5 5M91 40l-5 5M64 47l3 3M84 47l-3 3" stroke="#fff0b4" stroke-width="3" stroke-linecap="round"/><path d="M50 72H98L122 84H26Z" fill="#6f7b82"/><path d="M0 74H46L26 84H0ZM102 74H148V84H122Z" fill="#dcd2ba"/><path d="M74 66V84" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 4"/>${carF(90, 80, 0.62, '#e5b844', '#c4972c')}${tree(16, 62, 0.7)}${tree(134, 62, 0.7)}`];
    const nm = ['て', 'シールド', 'さくがんき', 'ダイナマイト', 'ナトム', 'いま'];
    add('tunnel-history', '320 402', 'てでほるあなから、シールド、さくがんき、ダイナマイト、そしてナトムへ。すこしずついまのトンネルになった', `
      <defs><clipPath id="tunnel-history-c"><rect width="148" height="84" rx="9"/></clipPath></defs>${bg(402, '#e3d3b4')}<path d="M0 122H320V366H0Z" fill="#d6c19c"/><path d="M0 244H320V402H0Z" fill="#c9b089"/>
      ${sc.map((s, i) => { const x = 8 + (i % 2) * 156, y = 10 + Math.floor(i / 2) * 120; return `<g transform="translate(${x} ${y})"><g clip-path="url(#tunnel-history-c)">${s}</g></g>${tag(x + 74, y + 97, nm[i], null, null, 13)}`; }).join('')}
      <circle cx="160" cy="52" r="9" fill="${WHITE}"/><circle cx="160" cy="172" r="9" fill="${WHITE}"/><circle cx="160" cy="292" r="9" fill="${WHITE}"/>${next(157.5, 52)}${next(157.5, 172)}${next(157.5, 292)}
      ${T(160, 387, '2500ねん いじょう かけて いまの かたちに', 13, '', 'middle', 700)}`);
  }
})();
