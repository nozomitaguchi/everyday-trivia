// 場面の図：せいざの しびれ と しんけいの れきし（2026-12-26）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const SK = ['#f3cfae', '#e0ab84'], NV = ['#e5b844', '#b98f2c', '#f6dd8d'], RED = '#c9634e', PUR = '#8f83bf', GRN = ['#5f9f7f', '#477d63'], JEAN = ['#4f6f8c', '#355672'], FL = ['#f7dcc6', '#efc7aa'];
  const ink = (d, c = INK, w = 2.4, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const zig = (x, y, r = 0, s = 1, c = PUR) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-10 4L-5 -5L0 4L5 -5L10 4" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cap = (cy, s, size = 13, cx = 160) => tag(cx, cy, s, undefined, undefined, size);
  // 2行の名札
  const tag2 = (cx, cy, a, b, w, tx, ty, size = 12) => `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${cx - w / 2}" y="${cy - 18}" width="${w}" height="36" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 12, b, size)}</g>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="${r - 1}" fill="none" stroke="#2f8a5c" stroke-width="3.4"/>`;
  const ng = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${WHITE}"/>${ink(`M${x - r * .6} ${y - r * .6}l${r * 1.2} ${r * 1.2}m0 ${-r * 1.2}l${-r * 1.2} ${r * 1.2}`, RED, 4)}`;
  // しんけい（きいろい いと）
  const nerve = (d, w = 10) => ink(d, NV[1], w) + ink(d, NV[0], w * .74) + `<g transform="translate(0 ${f1(-w * .17)})">${ink(d, NV[2], w * .2)}</g>`;
  const dots = (a, c = PUR, r = 4.5) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - 1.3}" cy="${y - 1.4}" r="${f1(r * .3)}" fill="${WHITE}" opacity=".7"/>`).join('');
  const feather = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-12 -8 -12 -30 0 -42C12 -30 12 -8 0 0Z" fill="${WHITE}"/><path d="M0 0C12 -8 12 -30 0 -42Z" fill="#cfe0ea"/>${ink('M0 10V-36M0 -10L-7 -17M0 -10L7 -17M0 -20L-7 -27M0 -20L7 -27', '#7fa3bd', 1.4)}</g>`;
  const burr = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${ink([...Array(16)].map((_, i) => { const a = i * Math.PI / 8; return `M0 0L${f1(Math.cos(a) * 15)} ${f1(Math.sin(a) * 15)}`; }).join(''), '#7d6a34', 2.2)}<circle r="10" fill="#a48c46"/><circle cx="-3" cy="-3" r="5" fill="#c2aa62"/></g>`;
  // よこむきの あたま（みぎむき、はんけい やく50）
  const side = (x, y, s, o = {}) => {
    const { hair = '#5a4334', hl = '#7d604c', eye = 'open', mouth = 'smile', rot = 0, flip = false, extra = '', tail = '' } = o;
    const m = { smile: ink('M25 25Q31 31 38 25', INK, 3), o: '<ellipse cx="37" cy="28" rx="4.5" ry="6" fill="#8e3b30"/>', wave: ink('M24 28q3 -4 6 0t6 0', INK, 3), flat: ink('M27 27H37', INK, 3) }[mouth];
    const e = { open: `<ellipse cx="24" cy="2" rx="4.5" ry="6.2" fill="${INK}"/><circle cx="24.5" cy="-.8" r="1.8" fill="${WHITE}"/>`, shut: ink('M17 4Q24 -5 30 4', INK, 3.4), down: ink('M17 1Q24 8 30 1', INK, 3.4), tight: ink('M18 -4L28 2L18 7', INK, 3.4) }[eye];
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot} 0 40)">${tail}<path d="M0 -52C30 -52 46 -34 46 -10C46 -4 48 0 52 6C56 12 53 17 47 17C45 18 45 20 45 24C44 40 28 51 4 51C-28 51 -50 30 -50 0C-50 -32 -28 -52 0 -52Z" fill="${SK[0]}"/><path d="M45 24C44 40 28 51 4 51C-16 51 -32 43 -41 30C0 44 30 38 45 24Z" fill="${SK[1]}" opacity=".6"/><circle cx="17" cy="19" r="8.5" fill="#eda9a0" opacity=".75"/>${e}${m}<path d="M46 -14C36 -20 28 -28 24 -36C16 -24 6 -18 -6 -17C-6 -6 -10 0 -12 6C-24 6 -22 26 -10 24C-12 36 -20 43 -30 42C-48 34 -56 16 -56 -4C-56 -40 -30 -60 4 -60C30 -60 48 -40 46 -14Z" fill="${hair}"/>${ink('M-40 -24C-34 -40 -20 -50 0 -51', hl, 6)}<ellipse cx="-12" cy="14" rx="9" ry="11.5" fill="${SK[0]}"/>${ink('M-15 8Q-7 9 -11 19', SK[1], 3)}${extra}</g>`;
  };
  // あしを のばして すわる こ（みぎむき）。おしりの ゆかが原点、つまさきは x=128
  const stretch = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(44, 1, 86, 6)}<path d="M108 -8C106 -20 106 -34 112 -37Q121 -38 121 -28L126 -8Q127 1 118 1H108Z" fill="${SK[0]}"/><path d="M121 -28L126 -8Q127 1 118 1H108Q118 -8 116 -37Q121 -36 121 -28Z" fill="${SK[1]}"/>${ink('M70 -9H112', SK[1], 18)}${ink('M70 -11H112', SK[0], 14)}${ink('M-6 -12H78', JEAN[1], 24)}${ink('M-6 -15H78', JEAN[0], 18)}<path d="M-26 0C-32 -34 -24 -62 -10 -68H10C24 -58 26 -28 20 -2Q0 2 -26 0Z" fill="${GRN[0]}"/><path d="M-26 0C-32 -34 -24 -62 -10 -68H-2C-16 -52 -18 -24 -12 1Z" fill="${GRN[1]}"/><path d="M-6 -78H10V-64Q2 -58 -6 -64Z" fill="${SK[1]}"/>${side(4, -98, .5, o)}${ink('M4 -54L14 -34L38 -27', GRN[1], 13)}<circle cx="43" cy="-26" r="6.5" fill="${SK[0]}"/>${o.over || ''}</g>`;
  // せいざの こ（みぎむき）。まんなかの ゆかが原点、つまさきは x=-56
  const seiza = (x, y, s, o = {}) => { const [a, b] = o.top || GRN, [c, d] = o.pants || JEAN; return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 1, 62, 5)}<path d="M-36 -16C-52 -20 -62 -12 -57 -3Q-55 0 -48 0H-34Z" fill="${SK[1]}"/>${ink('M-38 -8H42', SK[1], 16)}${ink('M-38 -10H42', SK[0], 11)}<path d="M-44 -24C-46 -42 -32 -48 -18 -46L36 -36Q52 -32 50 -20Q48 -13 38 -13H-32Q-43 -14 -44 -24Z" fill="${c}"/><path d="M-44 -24Q-43 -14 -32 -13H38Q48 -13 50 -20Q10 -20 -44 -32Z" fill="${d}"/><path d="M-40 -28C-46 -52 -42 -76 -30 -84H-8C2 -74 4 -50 -2 -30Q-20 -22 -40 -28Z" fill="${a}"/><path d="M-40 -28C-46 -52 -42 -76 -30 -84H-22C-32 -66 -32 -44 -28 -25Z" fill="${b}"/><path d="M-26 -94H-10V-80Q-18 -74 -26 -80Z" fill="${SK[1]}"/>${side(-16, -114, .5, o)}${o.arm || `${ink('M-16 -70L-10 -50L12 -42', b, 12)}<circle cx="17" cy="-41" r="6" fill="${SK[0]}"/>`}</g>`; };
  const tatami = (y, h) => `<rect y="${y}" width="320" height="${h - y}" fill="#c2c084"/><rect y="${y}" width="320" height="5" fill="#8a6449"/>${ink([...Array(Math.ceil((h - y) / 14))].map((_, i) => `M0 ${y + 14 + i * 14}H320`).join(''), '#b0ae70', 1.6)}`;
  const shoji = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a8764c"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 5}" fill="#fbf3e2"/>${ink(`M${x + w / 2} ${y + 5}V${y + h}M${x + 5} ${y + h * .36}H${x + w - 5}M${x + 5} ${y + h * .7}H${x + w - 5}`, '#c9a077', 2.2)}`;

  // ---------- ちの くだと しんけい ----------
  {
    const leg = y => `<path d="M46 ${y + 26}Q34 ${y + 26} 34 ${y + 14}L30 ${y - 30}Q29 ${y - 42} 39 ${y - 42}Q49 ${y - 42} 53 ${y - 30}L66 ${y - 14}C110 ${y - 20} 150 ${y - 32} 210 ${y - 30}H320V${y + 30}H200C140 ${y + 32} 110 ${y + 24} 70 ${y + 26}Z" fill="${SK[1]}"/><path d="M48 ${y + 20}Q40 ${y + 19} 40 ${y + 10}L36 ${y - 30}Q38 ${y - 37} 43 ${y - 35}L48 ${y - 26}Q56 ${y - 8} 68 ${y - 8}C112 ${y - 14} 150 ${y - 26} 210 ${y - 24}H320V${y + 24}H200C140 ${y + 26} 110 ${y + 18} 70 ${y + 20}Z" fill="${FL[0]}"/>`;
    const o2 = a => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${WHITE}"/>`).join('');
    add('ns-nerve-blood', '320 264', 'あしの しんけいは、ほそい ちの くだから さんそを もらって、あたまへ あいずを おくる。おされて ちが とどかないと、あいずが おかしく なる', `
      ${bg(264, '#dfe9dc')}<rect y="132" width="320" height="132" fill="#e6dfee"/><rect y="106" width="320" height="26" fill="#c2c084"/><rect y="238" width="320" height="26" fill="#a9a08f"/>
      ${leg(80)}${nerve('M50 88H320', 13)}${ink('M320 66H210C150 64 110 72 66 74', RED, 9)}${ink('M112 70Q104 76 100 84M176 65Q168 74 164 84M244 66Q236 74 232 84', RED, 4)}${o2([[90, 72], [130, 68], [200, 65.5], [268, 66], [300, 66], [101, 83], [165, 82], [233, 82]])}
      ${dots([[74, 88], [128, 88], [190, 88]])}${arrow(306, 88, 90, 28, PUR, 8)}
      ${leg(212)}${nerve('M50 220H320', 13)}${ink('M320 198H236', RED, 9)}${ink('M236 198Q214 199 196 201', RED, 4)}${ink('M186 201C150 200 110 204 70 206', RED, 2, ' stroke-dasharray="4 6"')}${o2([[250, 198], [274, 198], [300, 198]])}
      <path d="M150 132H262V168Q262 190 240 190Q206 196 172 190Q150 190 150 168Z" fill="${JEAN[0]}"/><path d="M150 168Q150 190 172 190Q206 196 240 190Q262 190 262 168Q206 184 150 168Z" fill="${JEAN[1]}"/>${arrow(206, 182, 180, 26, '#e09d62', 9)}
      ${zig(72, 220, 0, .9)}${zig(106, 217, 16, .8)}${zig(140, 222, -12, .9)}
      ${tag(28, 18, 'ふつう')}${tag(170, 30, 'ちの くだ', 190, 64)}${tag(108, 118, 'しんけい', 108, 90)}${tag(234, 118, 'あいずを おくる')}
      ${tag(52, 150, 'おされた とき')}${tag(82, 180, 'さんそが とどかない', 118, 203)}${tag(66, 250, 'おかしな あいず')}`);
  }

  // ---------- ひこつしんけい ----------
  add('ns-peroneal', '320 250', 'ひこつしんけいは、ふとももの うしろから ひざの そとがわの ほねの でっぱりを とおって すねへ おりる。ここは ひふの すぐ したなので おされやすい', `
    ${room(250, 206, '#dcebee', '#d8bd97')}
    <rect x="8" y="104" width="140" height="16" rx="6" fill="#b98a5c"/><rect x="8" y="104" width="140" height="6" rx="3" fill="#d0a274"/><path d="M22 120H34V214H22ZM122 120H134V214H122Z" fill="#a0744a"/>${shadow(182, 216, 60, 5)}
    <path d="M150 34C186 34 200 52 200 76C202 110 194 140 190 176V188C206 192 226 198 232 206Q236 216 224 216H156Q150 214 152 200L154 176C144 150 142 130 144 108L0 104V34Z" fill="${SK[0]}"/><path d="M144 108L0 104V94C60 98 130 98 150 92C158 120 156 150 164 178L162 216H156Q150 214 152 200L154 176C144 150 142 130 144 108Z" fill="${SK[1]}"/>
    <path d="M0 32H78L82 106H0Z" fill="${JEAN[0]}"/><path d="M0 92Q40 98 81 92L82 106H0Z" fill="${JEAN[1]}"/><path d="M74 32H82L86 106H78Z" fill="#7f9ab2"/><path d="M0 58H150Q176 50 180 66Q180 82 160 80Q150 76 144 72H0Z" fill="#f7ecd0"/><path d="M168 86Q184 82 190 90Q190 98 184 104L180 190H170L172 104Q164 98 168 86Z" fill="#f7ecd0"/><path d="M151 92Q160 86 165 94Q166 102 162 106L164 188H159L156 108Q149 102 151 92Z" fill="#e9d6a6"/>
    ${nerve('M0 88H128Q146 90 153 104Q160 114 168 124Q176 140 176 162L178 192', 6)}
    <circle cx="158" cy="98" r="18" fill="none" stroke="${PUR}" stroke-width="2.6" stroke-dasharray="5 4"/>
    ${tag(48, 20, 'ふともも')}${tag(68, 136, 'ひこつしんけい', 84, 89)}${tag(236, 160, 'すね', 182, 160)}
    ${tag2(252, 86, 'ひざの そとの', 'ほねの でっぱり', 110, 160, 96)}${cap(236, 'ほねと ひふの あいだで おされやすい')}`);

  // ---------- ふとい いとと ほそい いと ----------
  {
    const z = (x, y, s) => T(x, y, 'Z', s, '#6f629f', 'middle', 700);
    add('ns-fibers', '320 238', 'しんけいには、さやで おおわれた ふとくて はやい いとと、ほそい いとが ある。ちが たりないと、ふれた かんじや あしの いちを はこぶ ふとい いとが さきに おやすみ する', `
      ${bg(238, FL[0])}<path d="M0 0H320V20Q240 32 160 22T0 26Z" fill="${FL[1]}"/><rect y="104" width="320" height="8" fill="${FL[1]}"/><path d="M0 186Q80 176 160 186T320 184V238H0Z" fill="#d9a884"/>
      ${ink('M44 72H320', '#c9b06a', 7)}${[0, 1, 2, 3].map(i => `<rect x="${56 + i * 66}" y="55" width="60" height="34" rx="16" fill="#c3cdd3"/><path d="M${60 + i * 66} 74Q${86 + i * 66} 82 ${112 + i * 66} 74V76Q${112 + i * 66} 89 ${100 + i * 66} 89H${72 + i * 66}Q${60 + i * 66} 89 ${60 + i * 66} 76Z" fill="#a9b6be"/>`).join('')}
      ${ink('M140 70q4 4 8 0M156 70q4 4 8 0M149 78q3 2 6 0')}<path d="M130 58Q148 30 178 42Q170 46 172 58Z" fill="#8f83bf"/><circle cx="178" cy="43" r="4.500" fill="${WHITE}"/>${ink('M129 58H173', WHITE, 5)}${z(192, 52, 12)}${z(204, 46, 15)}
      ${feather(26, 80, 18, .9)}${burr(24, 156, .9)}${nerve('M44 156H292', 5)}${dots([[72, 156], [120, 156], [168, 156], [216, 156], [264, 156]])}<path d="M290 147L306 156L290 165Z" fill="${PUR}"/>
      ${tag(160, 16, 'ふとくて はやい いと（ふれる・あしの いち）')}${tag(272, 41, 'おやすみ')}${tag(110, 130, 'ほそい いと（いたい など）')}${tag(284, 130, 'とどく')}
      ${T(160, 206, 'ちが たりないと ふとい ほうが さきに やすむ', 13)}${T(160, 226, 'さわっても よく わからない', 13)}`);
  }

  // ---------- あしの うら ----------
  {
    const foot = (x, g) => { const [a, b] = g ? ['#d9d2ca', '#bdb4ab'] : SK; return `${shadow(x + 24, 172, 52, 5)}<path d="M${x - 14} 70H${x + 22}V122Q${x + 24} 138 ${x + 44} 144L${x + 70} 152Q${x + 80} 158 ${x + 78} 172H${x - 14}Q${x - 24} 170 ${x - 20} 154Q${x - 14} 142 ${x - 14} 128Z" fill="${a}"/><path d="M${x - 14} 70H${x - 2}V130Q${x - 4} 160 ${x + 40} 164L${x + 78} 165L${x + 78} 172H${x - 14}Q${x - 24} 170 ${x - 20} 154Q${x - 14} 142 ${x - 14} 128Z" fill="${b}"/><path d="M${x - 22} 36H${x + 30}L${x + 27} 92H${x - 19}Z" fill="${JEAN[0]}"/><path d="M${x - 22} 36H${x - 6}L${x - 4} 92H${x - 19}Z" fill="${JEAN[1]}"/><rect x="${x - 21}" y="86" width="50" height="9" rx="4" fill="#7f9ab2"/>`; };
    const col = (x, c) => [0, 1, 2].map(i => ink(`M${x + i * 24 - 5} 182q5 -6 10 0`, c, 2.6) + arrow(x + i * 24, 184, 0, 12, c, 5)).join('');
    add('ns-sole-sense', '320 226', 'ふだんは あしの うらで ゆかを ふむ かんじが わかる。しびれて いると、ふんで いる かんじや あしの いちが よく わからない', `
      ${bg(226, '#f3e6d6')}<rect x="162" width="158" height="226" fill="#e6dfee"/><rect y="172" width="160" height="54" fill="#c99f6c"/><rect x="162" y="172" width="158" height="54" fill="#b3a594"/>${ink('M0 190H160M50 172V190M110 190V226', '#b58a58', 1.6)}${ink('M162 190H320M212 172V190M272 190V226', '#9d8f7e', 1.6)}<rect x="159" width="3" height="226" fill="${WHITE}"/>
      ${foot(56, 0)}${nerve('M118 166H64Q48 164 48 146V36', 5)}${dots([[104, 166], [74, 166], [48, 140], [48, 112]], '#2f8a5c', 4)}${arrow(48, 12, 0, 20, '#2f8a5c', 7)}${col(58, '#2f8a5c')}
      ${foot(216, 1)}<path d="M200 98V128Q200 144 193 156Q188 176 206 177H298Q300 154 286 147L262 139Q244 134 244 120V98" fill="none" stroke="#8a8197" stroke-width="2.2" stroke-dasharray="4 4"/>${T(278, 120, '？', 26, '#6f629f', 'middle', 700)}${T(180, 130, '？', 21, '#6f629f', 'middle', 700)}${zig(272, 70, 0, 1)}
      ${tag(112, 20, 'ふだん')}${tag(240, 20, 'しびれ')}${tag(80, 211, 'ふんで いる かんじ')}${tag(240, 211, 'よく わからない')}`);
  }

  // ---------- ジンジンの じかん ----------
  add('ns-tingle-timeline', '320 246', 'せいざの あいだは ジーン。やめて 3ぷんごろに ジンジン・ピリピリ・チクチクが いちばん つよく なり、5〜10ぷんで きえて いく', `
    ${bg(246, '#efe3cb')}<rect x="132" width="188" height="246" fill="#e4ecdf"/>${tatami(180, 246)}
    <path d="M0 180V170Q60 166 100 154Q124 146 140 116Q160 66 176 66Q190 66 204 104Q226 160 276 177L320 180Z" fill="#b9aedb"/><path d="M176 66Q190 66 204 104Q226 160 276 177L320 180H176Z" fill="#a498cd"/>${ink('M0 170Q60 166 100 154Q124 146 140 116Q160 66 176 66Q190 66 204 104Q226 160 276 177L320 179', '#7568a8', 3.4)}
    ${ink('M132 30V196', '#7d6f60', 2)}${ink('M176 72V196', '#6f629f', 1.6, ' stroke-dasharray="3 4"')}${zig(158, 60, -24, .9)}${zig(196, 60, 24, .9)}
    ${seiza(64, 156, .74, { eye: 'tight', mouth: 'wave' })}${stretch(222, 156, .62, { eye: 'shut' })}
    ${tag(104, 74, 'ジーン')}${tag(218, 34, 'ジンジン・ピリピリ・チクチク')}
    ${tag(64, 206, 'せいざ')}${tag(126, 206, 'やめる')}${tag(186, 206, '3ぷん')}${tag(246, 230, '5〜10ぷんで きえる')}${arrow(286, 206, 90, 56, '#8f83bf', 6)}`);

  // ---------- ちが もどる ----------
  add('ns-blood-back', '320 226', 'たったり あしを のばしたり すると、あしの さきへ ちが どっと もどり、やすんで いた しんけいが いっせいに あいずを だして ジンジン する', `
    ${bg(226, '#cfe4ea')}<path d="M0 116Q80 92 160 110T320 100V160H0Z" fill="#8fbb8c"/>${tree(284, 122, 1.4)}${tree(28, 116, 1)}${cloud(216, 30, .9)}<rect y="152" width="320" height="74" fill="#b98a5c"/><rect y="152" width="320" height="38" fill="#d3a878"/>${ink('M0 164H320M0 177H320', '#bf9363', 1.6)}<rect y="188" width="320" height="5" fill="#8f6640"/>
    ${stretch(84, 176, 1.3, { eye: 'tight', mouth: 'wave' })}
    <path d="M92 158H222Q232 158 232 138" fill="none" stroke="${FL[0]}" stroke-width="13" stroke-linecap="round"/>${nerve('M94 163H226Q236 161 236 138', 4)}${ink('M92 156H220Q230 156 230 136', RED, 6)}
    ${[120, 152, 184, 214].map(x => `<path d="M${x} 150L${x + 9} 156L${x} 162Z" fill="${WHITE}"/>`).join('')}${arrow(208, 128, 90, 54, RED, 10)}
    ${zig(258, 158, 90)}${zig(256, 124, 60)}${zig(232, 112, 0)}${zig(272, 140, 90, .9)}
    ${tag(166, 104, 'ちが もどる')}${tag(270, 88, 'ジンジン', undefined, undefined, 14)}${cap(208, 'しんけいが いっせいに うごきだす')}`);

  // ---------- ふらつく ----------
  add('ns-wobble', '320 236', 'しびれた まま すぐに あるくと ふらついて ころびやすい。すわった まま しばらく まつ', `
    ${bg(236, '#f2dcd2')}<rect x="162" width="158" height="236" fill="#dfe9dc"/>${tatami(168, 236)}<rect x="159" width="3" height="236" fill="${WHITE}"/>
    ${shadow(78, 192, 40, 5)}<g transform="translate(80 192) rotate(-13)">${person(0, 0, 3.1, { top: GRN[0], bottom: JEAN[0], mouth: 'M-2.200 -27q1.100 -1.400 2.200 0t2.200 0', arm: `<path d="M-6 -21.500L-14 -24M6 -21.500L14 -18" stroke="${GRN[1]}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.500" cy="-24.500" r="1.900" fill="${SK[0]}"/><circle cx="15.500" cy="-17.500" r="1.900" fill="${SK[0]}"/>` })}</g>
    ${ink('M14 60q-8 10 0 20t0 20M140 80q8 10 0 20t0 20', '#a9775c', 3)}${zig(48, 178, -20, .9)}${zig(116, 180, 20, .9)}${ng(140, 22)}
    ${shoji(176, 0, 70, 96)}${stretch(206, 190, .78)}${ok(298, 22)}${zig(302, 150, 80, .6)}
    ${tag(80, 217, 'すぐ あるくと ふらふら')}${tag(240, 217, 'すわった まま まつ')}`);

  // ---------- おいしゃさん ----------
  add('ns-doctor', '320 250', 'しんけいが ながく おされると、あしくびが うえに あがらなく なる ことが ある。いつまでも きえない しびれは おいしゃさんに みて もらう', `
    ${room(250, 206, '#dcebee', '#c9d3cf')}<rect x="256" y="66" width="50" height="38" rx="4" fill="${WHITE}"/><path d="M277 72h8v9h9v8h-9v9h-8v-9h-9v-8h9z" fill="#6fae8e"/>
    <rect x="0" y="136" width="108" height="16" rx="5" fill="#8fb8cc"/><rect x="0" y="136" width="108" height="6" rx="3" fill="#b4d3e0"/><path d="M12 152H22V210H12ZM88 152H98V210H88Z" fill="#8f9ca3"/>
    ${ink('M126 132L128 168', SK[1], 17)}${ink('M127 130L129 170', SK[0], 12)}<path d="M120 170Q128 162 137 170L160 193Q163 202 153 202Q134 196 122 182Z" fill="${SK[0]}"/><path d="M122 182Q134 196 153 202Q163 202 160 193Q144 190 122 176Z" fill="${SK[1]}"/>${ink('M58 126H122', JEAN[1], 24)}${ink('M58 123H124L126 142', JEAN[0], 18)}
    <path d="M34 136C28 106 34 78 48 72H70C82 82 84 110 78 134Q56 140 34 136Z" fill="${GRN[0]}"/><path d="M34 136C28 106 34 78 48 72H58C44 88 42 114 48 138Z" fill="${GRN[1]}"/><path d="M52 62H68V76Q60 82 52 76Z" fill="${SK[1]}"/>${side(62, 42, .52, { mouth: 'flat' })}${ink('M62 86L74 108L94 112', GRN[1], 13)}<circle cx="99" cy="112" r="6.500" fill="${SK[0]}"/>
    <rect x="222" y="170" width="46" height="9" rx="4" fill="#6f7f88"/><path d="M242 179h6v28h-6zM228 206h34v5h-34z" fill="#8f9ca3"/>${ink('M246 160H206L202 204', '#5a5f70', 18)}<path d="M194 200H210V213H182Q182 204 194 200Z" fill="${INK}"/>
    <path d="M270 170C278 134 272 108 258 102H234C222 112 220 144 224 172Z" fill="${WHITE}"/><path d="M270 170C278 134 272 108 258 102H250C260 120 262 146 256 171Z" fill="#cdd8dc"/><path d="M238 94H254V106Q246 112 238 106Z" fill="${SK[1]}"/>${side(244, 74, .52, { flip: true, hair: '#4a4a4c', hl: '#6f6f72', extra: ink('M14 2A11 11 0 1 0 36 2A11 11 0 1 0 14 2M14 0L-10 4', '#5f6b73', 2.6) })}${ink('M244 118L214 142L176 164', '#e6edef', 13)}<circle cx="169" cy="168" r="7" fill="${SK[0]}"/>
    <path d="M160 184Q172 170 160 146" fill="none" stroke="#6f629f" stroke-width="2.600" stroke-dasharray="5 4"/><path d="M152 150L158 138L167 147Z" fill="#6f629f"/>${ng(160, 122, 8)}
    ${tag2(140, 22, 'あしくびが', 'あがらない', 84)}${tag2(258, 24, 'ながく きえない', 'しびれ', 110)}${cap(232, 'おいしゃさんに みて もらう', 13.5)}`);

  // ---------- とけいで みる ----------
  add('ns-look-clock', '320 246', 'せいざを やめたら すわった まま あしを のばし、ジンジンが なんぷんで きえるか とけいを みる。たつ ときは かべや おとなに つかまる', `
    ${bg(246, '#dfe9dc')}<rect x="218" width="102" height="246" fill="#f3e6d6"/><rect x="214" width="8" height="180" fill="#a8764c"/>${tatami(174, 246)}
    ${stretch(44, 198, .98, { rot: -14 })}${zig(178, 178, 80, .8)}${zig(170, 150, 40, .8)}
    <circle cx="148" cy="54" r="38" fill="#8a6449"/><circle cx="147" cy="53" r="35" fill="#a8764c"/><circle cx="148" cy="54" r="31" fill="${WHITE}"/><path d="M148 54V26A28 28 0 0 1 172.200 40Z" fill="${PUR}" opacity=".45"/>${ink([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `M${f1(148 + Math.sin(a) * 27)} ${f1(54 - Math.cos(a) * 27)}L${f1(148 + Math.sin(a) * (i % 3 ? 25 : 22))} ${f1(54 - Math.cos(a) * (i % 3 ? 25 : 22))}`; }).join(''), INK, 2)}${ink('M148 54L168 42.500', INK, 3)}${ink('M148 54L160 66', INK, 4)}<circle cx="148" cy="54" r="3.400" fill="${RED}"/>
    ${person(290, 198, 2.7, { top: '#e08a4a', bottom: '#6f629f', long: true, hair: '#6b4a35', arm: `<path d="M-6 -21.500L-11 -14M6 -21.500L8 -13" stroke="#c0702f" stroke-width="3.600" stroke-linecap="round"/>` })}${person(244, 198, 1.95, { top: GRN[0], bottom: JEAN[0], arm: `<path d="M6 -21.500L10 -25M-6 -21.500L-10 -25" stroke="${GRN[1]}" stroke-width="3.600" stroke-linecap="round"/><circle cx="10.500" cy="-26" r="2.200" fill="${SK[0]}"/><circle cx="-11.500" cy="-27" r="2" fill="${SK[0]}"/>` })}
    ${tag(148, 110, 'なんぷんで きえる？')}${cap(225, 'たつ ときは かべや おとなに つかまる')}`);

  // ================= しんけいの れきし =================
  // しょうめんの むねから うえ。かおの はんけい やく50、(x, y) が かおの まんなか
  const FACE = `<ellipse cx="-49" cy="6" rx="9" ry="12" fill="${SK[0]}"/><ellipse cx="49" cy="6" rx="9" ry="12" fill="${SK[1]}"/><path d="M-49 -8C-49 -40 -28 -56 0 -56S49 -40 49 -8C49 30 28 50 0 50S-49 30 -49 -8Z" fill="${SK[0]}"/><path d="M40 -36C46 -28 49 -20 49 -8C49 30 28 50 0 50C-10 50 -19 47 -27 42C14 44 46 12 40 -36Z" fill="${SK[1]}" opacity=".6"/><circle cx="-31" cy="18" r="8" fill="#eda9a0" opacity=".7"/><circle cx="31" cy="18" r="8" fill="#eda9a0" opacity=".7"/>`;
  const EYES = `<ellipse cx="-19" cy="2" rx="5" ry="6" fill="${INK}"/><ellipse cx="19" cy="2" rx="5" ry="6" fill="${INK}"/>`, NOSE = ink('M-3 12Q0 15 3 12', SK[1], 3);
  const bust = (x, y, s, o = {}) => {
    const { hair = '#5a4334', hl = '#7d604c', style = 'short', beard = '', stache = '', glass = false, top = '#4f6f8c', topD = '#355672', wear = '', eye = 'open', mouth = 'smile', rot = 0, extra = '', lite = false } = o;
    const F = { short: 'M-52 2C-62 -44 -36 -70 2 -70S62 -44 52 2C50 -10 47 -18 41 -27C28 -22 8 -23 -6 -36C-12 -25 -32 -21 -42 -19C-47 -13 -50 -7 -52 2Z', part: 'M-52 4C-60 -40 -38 -68 0 -68S60 -40 52 4C50 -12 46 -26 36 -36C14 -34 -12 -38 -24 -48C-26 -36 -36 -26 -44 -20C-49 -12 -51 -6 -52 4Z', back: 'M-52 6C-62 -40 -40 -66 0 -66S62 -40 52 6C50 -14 44 -32 30 -42Q0 -52 -30 -42C-44 -32 -50 -14 -52 6Z', long: 'M-50 4C-58 -44 -34 -68 0 -68S58 -44 50 4C48 -18 40 -36 4 -52C-32 -38 -46 -20 -50 4Z', bald: 'M-52 8C-60 -10 -58 -28 -46 -36C-46 -22 -48 -8 -44 8ZM52 8C60 -10 58 -28 46 -36C46 -22 48 -8 44 8Z' }[style];
    const back = style === 'long' ? `<path d="M-50 -30C-70 -6 -64 24 -70 58C-50 78 50 78 70 58C64 24 70 -6 50 -30Z" fill="${hair}"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${back}<path d="M-66 122C-66 80 -40 66 0 66S66 80 66 122Z" fill="${top}"/>${lite ? '' : `<path d="M34 70C56 78 66 92 66 122H30C40 102 42 84 34 70Z" fill="${topD}"/>`}<path d="M-15 40H15V68Q0 80 -15 68Z" fill="${SK[1]}"/>${wear}<g transform="rotate(${rot} 0 40)">${lite ? '<use href="#f-nh-people-f"/>' : FACE}${beard ? `<path d="M-49 0C-46 16 -30 14 -16 16Q0 10 16 16C30 14 46 16 49 0C54 34 36 ${beard} 0 ${beard}S-54 34 -49 0Z" fill="${hair}"/>` : ''}${lite ? '' : eye === 'down' ? ink('M-26 1Q-19 8 -12 1M12 1Q19 8 26 1', INK, 3.4) : EYES}${lite ? '' : NOSE}${mouth === 'o' ? '<ellipse cy="29" rx="6" ry="7" fill="#8e3b30"/>' : ink('M-10 25Q0 33 10 25', beard ? '#8e3b30' : INK, 3)}${stache ? `<path d="M0 17C-8 12 -20 16 -24 26C-14 28 -6 26 0 21C6 26 14 28 24 26C20 16 8 12 0 17Z" fill="${hair}"/>` : ''}<path d="${F}" fill="${hair}"/>${style === 'bald' || lite ? '' : ink('M-38 -42C-30 -54 -18 -60 -4 -61', hl, 6)}${glass ? `<g fill="none" stroke="#5f6b73" stroke-width="3"><circle cx="-19" cy="3" r="13"/><circle cx="19" cy="3" r="13"/><path d="M-6 3H6M-32 1L-46 -2M32 1L46 -2"/></g>` : ''}${extra}</g></g>`;
  };
  // えり：うわぎ、スカーフ、はくい
  const suit = (c, sh = WHITE) => `<path d="M-20 66L0 100L20 66Q0 82 -20 66Z" fill="${sh}"/><path d="M-22 66L-34 78L-4 122L0 100ZM22 66L34 78L4 122L0 100Z" fill="${c}"/>`;
  const tie = `<path d="M-5 84H5L7 122H-7Z" fill="${RED}"/>`, bow = `<path d="M0 80L-16 72V90ZM0 80L16 72V90Z" fill="#4a4a4c"/>`;
  const ruff = `<path d="M-28 62Q0 80 28 62L22 82Q0 92 -22 82Z" fill="${WHITE}"/><path d="M-10 82H10L14 112Q0 118 -14 112Z" fill="#eee7da"/>`;
  const LAB = { top: WHITE, topD: '#cdd8dc' }, GREY = { hair: '#b9b3a8', hl: '#d6d1c7' };
  // それぞれの ひとの すがた（どの図でも おなじ）
  const galen = (x, y, s, e = {}) => bust(x, y, s, { ...GREY, style: 'back', beard: 74, top: '#efe6d2', topD: '#d2c4a6', wear: ink('M-44 78Q-6 96 40 122M-56 96Q-20 110 0 122', '#c9b78f', 4), ...e });
  const descartes = (x, y, s, e = {}) => bust(x, y, s, { hair: '#4a3b34', hl: '#6f5b50', style: 'long', stache: 1, top: '#4b4852', topD: '#35333b', wear: `<path d="M-34 66Q0 84 34 66L38 92L0 98L-38 92Z" fill="${WHITE}"/>${ink('M0 82V98', '#cfc8ba', 2)}`, ...e });
  const galvani = (x, y, s, e = {}) => bust(x, y, s, { hair: '#e6e1d6', hl: WHITE, style: 'back', top: '#8a5a48', topD: '#6b4436', wear: ruff, ...e, extra: `<path d="M-50 -4q-16 0 -14 12q-4 14 12 14q8 -12 2 -26ZM50 -4q16 0 14 12q4 14 -12 14q-8 -12 -2 -26Z" fill="#d3ccbe"/>${e.extra || ''}` });
  const helm = (x, y, s, e = {}) => bust(x, y, s, { hair: '#5a4334', style: 'back', stache: 1, top: '#4f6f8c', topD: '#355672', wear: suit('#3f5b75') + bow, ...e });
  const erl = (x, y, s, e = {}) => bust(x, y, s, { hair: '#8a8278', hl: '#aaa297', style: 'bald', stache: 1, glass: true, ...LAB, wear: suit('#dfe7ea', '#dcebee') + tie, ...e });
  const gas = (x, y, s, e = {}) => bust(x, y, s, { hair: '#4a4038', hl: '#6f6257', style: 'part', ...LAB, wear: suit('#dfe7ea', '#dcebee') + bow, ...e });
  const tasaki = (x, y, s, e = {}) => bust(x, y, s, { hair: '#33302f', hl: '#5c5856', style: 'part', glass: true, top: '#6a98bd', topD: '#4f7b9e', wear: suit('#5b88ad') + tie, ...e });
  const lewis = (x, y, s, e = {}) => bust(x, y, s, { hair: '#6f6257', hl: '#91847a', style: 'back', stache: 1, top: '#5a5f70', topD: '#434757', wear: suit('#4d5162') + tie, ...e });
  const duo = (x, y, s, c, e = {}) => bust(x, y, s, { hair: '#3f3834', hl: '#6a5f58', style: 'long', ...LAB, wear: suit('#dfe7ea', c), ...e });
  // からっぽの くだ（たてに きった ところ）
  const tube = (x, y, w, h) => `<path d="M${x} ${y}H${x + w}V${y + h}H${x}A${h * .28} ${h / 2} 0 0 1 ${x} ${y}Z" fill="#d9c08a"/><path d="M${x} ${y + h * .72}H${x + w}V${y + h}H${x}Q${x - h * .1} ${y + h * .9} ${x} ${y + h * .72}Z" fill="#bd9f62"/><path d="M${x + 2} ${y + 6}H${x + w}V${y + h - 6}H${x + 2}Z" fill="#6f5a48"/><ellipse cx="${x + w}" cy="${y + h / 2}" rx="${f1(h * .28)}" ry="${h / 2}" fill="#ecd9a8"/><ellipse cx="${x + w}" cy="${y + h / 2}" rx="${f1(h * .28 - 4)}" ry="${h / 2 - 5}" fill="#6f5a48"/>`;
  const wisp = (x, y, s = 1) => ink(`M${x} ${y}q${8 * s} ${-9 * s} ${16 * s} 0t${16 * s} 0`, '#c9c0ea', 3.4);
  const think = (x, y, tx, ty) => [[.35, 5], [.75, 3]].map(([k, r]) => `<circle cx="${f1(x + (tx - x) * k)}" cy="${f1(y + (ty - y) * k)}" r="${r}" fill="${WHITE}"/>`).join('');

  // ---------- ガレノス ----------
  add('nh-galen-tube', '320 226', 'むかしの いしゃ ガレノスは、しんけいは なかが からっぽの くだで、その なかを からだを うごかす「せいき」が ながれると かんがえた', `
    ${bg(226, '#cfe4ea')}<path d="M0 150Q60 120 130 142T320 126V200H0Z" fill="#a9c79c"/>
    ${[[8, 22], [300, 22]].map(([x, w]) => `<rect x="${x - 5}" y="0" width="${w + 10}" height="16" fill="#e5d8bd"/><rect x="${x}" y="16" width="${w}" height="162" fill="#f3ead6"/><rect x="${x + w * .6}" y="16" width="${w * .4}" height="162" fill="#dccdae"/>${ink(`M${x + 6} 18V176M${x + 12} 18V176`, '#dccdae', 1.6)}<rect x="${x - 5}" y="172" width="${w + 10}" height="10" fill="#e5d8bd"/>`).join('')}
    ${galen(78, 98, .72)}<rect y="178" width="320" height="48" fill="#d9c6a0"/><rect y="178" width="320" height="6" fill="#efe3cc"/>${think(108, 82, 134, 88)}<rect x="128" y="24" width="166" height="122" rx="26" fill="${WHITE}"/>
    ${tube(144, 64, 126, 42)}${wisp(150, 86)}${wisp(190, 86)}${wisp(230, 86)}${arrow(262, 124, 90, 92, PUR, 9)}
    ${T(211, 48, 'からっぽの くだ', 13)}${tag(212, 166, 'なかを「せいき」が ながれる')}${cap(206, 'ガレノス（2せいきごろ）の かんがえ')}`);

  // ---------- デカルト ----------
  add('nh-descartes', '320 226', '17せいきの デカルトも、しんけいは なかが からっぽの くだだと かんがえて いた。しんけいと でんきが むすびつくのは 18せいきの おわりから', `
    ${bg(226, '#e3d0b2')}<rect x="162" width="158" height="226" fill="#4e5f7c"/><path d="M8 20H46V100H8Z" fill="#a8764c"/><path d="M12 24H42V96H12Z" fill="#cfe0e4"/>${ink('M27 24V96M12 58H42', '#a8764c', 3)}
    ${descartes(74, 104, .66)}${think(100, 78, 108, 64)}<rect x="66" y="8" width="88" height="54" rx="18" fill="${WHITE}"/>${tube(80, 32, 54, 20)}${T(110, 26, 'まだ くだ', 12)}
    <rect y="172" width="162" height="54" fill="#8f6640"/><rect y="172" width="162" height="7" fill="#b0835a"/><path d="M34 170L52 160H104L92 172H36Z" fill="#fbf3dc"/>${ink('M50 166H88', '#a99a80', 1.6)}<path d="M112 168C112 146 126 128 140 122C140 142 130 156 116 170Z" fill="${WHITE}"/><path d="M140 122C140 142 130 156 116 170L112 170Z" fill="#cfd9dc"/><path d="M118 172v-9h18v9z" fill="#4a4a4c"/>
    ${cloud(206, 34, 1.3, '#8a97ad')}${cloud(276, 26, 1.2, '#a3afc2')}<path d="M232 34L212 74H228L216 112L254 62H237L250 34Z" fill="#f3cf5e"/><path d="M237 62H254L216 112L230 74Z" fill="#e0ab38"/>
    <path d="M162 176Q240 160 320 176V226H162Z" fill="#3b4963"/>${nerve('M170 126Q210 112 244 126T320 122', 12)}<circle cx="216" cy="118" r="13" fill="#fff3bd" opacity=".75"/>${ink('M216 102V96M203 110L198 106M230 108L235 104M204 128L199 133', '#fff3bd', 2.6)}${dots([[250, 128], [278, 129], [304, 125]])}
    <rect x="159" width="3" height="226" fill="${WHITE}"/>${tag(80, 206, 'デカルト（17せいき）')}${tag2(241, 186, 'でんきと つながるのは', '18せいきの おわり', 146)}`);

  // ---------- おまじない ----------
  add('nh-charm', '320 236', 'しくみが わからなかった ころ、しびれたら「しびれ しびれ きょうへ のぼれ」と となえて、おでこに 3ど つばを つける おまじないを した', `
    ${bg(236, '#ead9b8')}${shoji(228, 0, 84, 164)}${tatami(164, 236)}
    <path d="M268 178L300 172L308 194L276 200Z" fill="#355672"/><path d="M270 176L300 170L307 191L277 197Z" fill="#4f6f8c"/><path d="M276 177L284 175.500L289 190L281 191.500Z" fill="#fbf3dc"/>
    ${seiza(82, 194, 1.18, { hair: '#3f3834', hl: '#6a5f58', eye: 'shut', mouth: 'o', top: ['#6a98bd', '#4f7b9e'], pants: ['#8a7a69', '#6b5d4f'], tail: '<path d="M-20 -54Q-30 -76 -8 -78Q12 -80 14 -68Q0 -66 -4 -54Z" fill="#3f3834"/>', arm: `${ink('M-14 -70L18 -76L22 -112', '#4f7b9e', 13)}<circle cx="19" cy="-120" r="7" fill="${SK[0]}"/>${ink('M17 -122L10 -130', SK[0], 5)}` })}
    ${drop(100, 26, 3.4, -20)}${drop(116, 30, 3.4, 10)}${drop(128, 42, 3.4, 35)}${zig(14, 176, -60)}${zig(26, 160, -20)}
    <path d="M150 74L122 84L154 92Z" fill="${WHITE}"/><rect x="146" y="50" width="162" height="62" rx="18" fill="${WHITE}"/>${T(227, 77, 'しびれ しびれ', 16, RED, 'middle', 700)}${T(227, 99, 'きょうへ のぼれ', 16, RED, 'middle', 700)}
    ${tag(196, 26, 'おでこに 3ど つば')}${cap(218, 'えどじだいの ほんに でて くる')}`);

  // ---------- ガルヴァーニ ----------
  add('nh-galvani', '320 236', '1780ねんだい、イタリアの いしゃ ガルヴァーニは、カエルの あしを つかって、でんきが きんにくや しんけいに どう はたらくかを しらべた', `
    ${bg(236, '#dcd3e2')}<path d="M118 0H196V84H118Z" fill="#a8764c"/><path d="M124 0H190V78H124Z" fill="#cfe4ea"/>${ink('M157 0V78M124 38H190', '#a8764c', 4)}
    ${galvani(56, 82, .7)}<rect y="164" width="320" height="72" fill="#8f6640"/><rect y="164" width="320" height="9" fill="#b98a5c"/>
    ${shadow(128, 167, 34, 4)}<path d="M100 158H156V166H100Z" fill="#6b4a35"/><path d="M124 92H132V160H124Z" fill="#8a6449"/><circle cx="128" cy="118" r="30" fill="#8fb8cc"/><circle cx="126" cy="116" r="26" fill="#c3dde6"/><path d="M108 104A22 22 0 0 1 126 94" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="128" cy="118" r="5" fill="#c99a35"/>${ink('M158 118H180', '#c99a35', 5)}<circle cx="183" cy="118" r="6.500" fill="#e5b844"/>
    <path d="M190 112L206 118L201 122L218 132L198 127L203 123Z" fill="#f3cf5e" stroke="${WHITE}" stroke-width="1.500"/>
    ${shadow(270, 167, 48, 4)}<g transform="translate(516 0) scale(-1 1)"><path d="M252 150C274 128 288 140 280 154C294 146 304 126 310 108L316 112C312 134 300 156 280 164H250Z" fill="#528a50"/><path d="M308 112L304 100L311 104L315 97L316 106L320 104L317 114Z" fill="#528a50"/>
    <path d="M208 146C206 128 226 122 238 128C262 132 278 148 270 160Q264 166 234 165C218 164 208 158 208 146Z" fill="#6fae6c"/><path d="M212 154Q230 160 250 157Q262 156 270 160Q264 166 234 165C222 164 214 160 212 154Z" fill="#cfe2b4"/>${ink('M234 154L228 164H219', '#528a50', 6)}<circle cx="224" cy="126" r="8" fill="#6fae6c"/><circle cx="223" cy="125" r="5.500" fill="${WHITE}"/><circle cx="222" cy="125.500" r="2.800" fill="${INK}"/>${ink('M210 145Q218 149 228 145', '#3f6b45', 2)}
    ${ink('M292 98q-5 -6 -1 -13M302 92q-3 -7 2 -13', '#6f629f', 2.4)}</g>${T(262, 88, 'ピクッ', 22, '#6f629f', 'middle', 700)}
    ${tag(258, 24, '1780ねんだい')}${cap(206, 'ガルヴァーニ「どうぶつでんき」（1791ねん）', 12)}`);

  // ---------- ミュラーと ヘルムホルツ ----------
  add('nh-helmholtz', '320 248', 'ミュラーは、あいずは ひかりくらい はやくて はかれないと かんがえた。1850ねん、ヘルムホルツは 1びょうに やく 27メートルと はかった', `
    ${bg(248, '#e6dcc4')}<rect x="162" width="158" height="248" fill="#d3e3e2"/>
    <path d="M22 34Q30 18 38 34Q40 48 30 50Q20 48 22 34Z" fill="#f3cf5e"/><circle cx="30" cy="40" r="26" fill="#fff3bd" opacity=".55"/><path d="M26 50H34V146H26Z" fill="#fbf6e6"/>${ink('M58 34L148 34M58 46H124', '#e5b844', 3, ' stroke-dasharray="14 7"')}<path d="M144 26L156 34L144 42Z" fill="#e5b844"/>
    ${bust(88, 104, .56, { ...GREY, style: 'part', top: '#4a4a4c', topD: '#363638', wear: suit('#5c5c5f') + bow })}${helm(218, 104, .56)}
    <rect y="150" width="320" height="98" fill="#8f6640"/><rect y="150" width="320" height="7" fill="#b98a5c"/><path d="M20 146H40V152H20Z" fill="#c99a35"/>
    <path d="M262 112H308V152H262Z" fill="#a8764c"/><path d="M262 112H308V118H262Z" fill="#c99a6c"/><circle cx="285" cy="95" r="25" fill="#c99a35"/><circle cx="285" cy="95" r="20.500" fill="${WHITE}"/><path d="M285 95V77A18 18 0 0 1 302 90Z" fill="${PUR}" opacity=".5"/>${ink('M285 78V81M302 95H299M285 112V109M268 95H271', INK, 1.8)}${ink('M285 95L299 90', RED, 2.6)}<circle cx="285" cy="95" r="2.600" fill="${INK}"/>
    <rect x="170" y="162" width="142" height="18" rx="4" fill="#e6e0d0"/>${nerve('M180 171H302', 8)}${dots([[196, 171], [222, 171], [248, 171]])}${arrow(284, 171, 90, 18, PUR, 6)}
    <rect x="159" width="3" height="212" fill="${WHITE}"/>${tag(88, 16, 'ミュラー', undefined, undefined, 13)}${tag(228, 16, 'ヘルムホルツ', undefined, undefined, 13)}
    ${tag(80, 196, 'ひかりくらい はやい？')}${tag(241, 196, '1びょうに 27メートル')}${T(160, 233, '1850ねん、はじめて はかれた', 14, WHITE)}`);

  // ---------- くるまと おなじくらい ----------
  add('nh-speed-car', '320 220', '1びょうに 27メートルは、じそく やく 97キロ。こうそくどうろの くるまくらいで、ひかりとは くらべものに ならないほど おそい', `
    ${bg(220, '#cfe4ea')}<path d="M0 84Q50 56 110 78T230 70T320 82V120H0Z" fill="#a9c79c"/>${tree(296, 98, .8)}${tree(264, 98, .6)}
    <circle cx="26" cy="30" r="25" fill="#f2cf6b" opacity=".3"/><circle cx="26" cy="30" r="16" fill="#f2cf6b"/>${ink('M52 30H296', '#fff3bd', 9)}${ink('M52 30H296', '#f0c24e', 3.4)}<path d="M294 19L314 30L294 41Z" fill="#f0c24e"/>
    <rect y="96" width="320" height="50" fill="#7f8a90"/><rect y="92" width="320" height="5" fill="#dfe4e4"/>${ink('M0 97H320', '#a3adb1', 2)}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${8 + i * 42}" y="84" width="4" height="10" fill="#b7bdbf"/>`).join('')}${ink('M0 116H320', WHITE, 2.4, ' stroke-dasharray="22 16"')}
    <rect y="146" width="320" height="74" fill="#c4a27c"/><rect y="146" width="320" height="5" fill="#8fb27e"/>
    ${shadow(98, 139, 58, 4)}<path d="M42 132Q38 112 56 109L72 90Q76 86 84 86H112Q120 86 126 92L142 108Q160 110 160 122V132Z" fill="${RED}"/><path d="M42 132Q40 124 42 120H160V132Z" fill="#a34a38"/><path d="M66 108L78 94Q80 92 84 92H96V108ZM102 92H112Q117 92 121 96L132 108H102Z" fill="#dcebee"/>${[68, 134].map(x => `<circle cx="${x}" cy="132" r="11" fill="${INK}"/><circle cx="${x}" cy="132" r="5" fill="#b7bdbf"/>`).join('')}<path d="M154 113H160V119H154Z" fill="#f7e6a8"/>${ink('M30 108H10M32 120H4M30 131H14', WHITE, 3)}
    ${nerve('M0 170H320', 12)}${dots([[60, 170], [98, 170], [136, 170]])}${arrow(174, 170, 90, 22, PUR, 8)}
    ${tag(236, 124, 'じそく やく 97キロ', undefined, undefined, 13)}${tag(238, 170, 'しんけいの あいず')}${tag(160, 54, 'ひかり')}${cap(202, 'ひかりより ずっと おそい')}`);

  // ---------- オシロスコープ ----------
  add('nh-oscilloscope', '320 226', 'アーランガーと ガッサーは、ブラウンかんを つかう「いんきょくせん オシロスコープ」で、はやくて ちいさい しんけいの でんきの へんかを みた', `
    ${bg(226, '#dfe6dc')}<rect y="26" width="320" height="7" fill="#b0835a"/>${[[24, '#8fc0dc'], [42, '#e5b844'], [262, '#d98472'], [282, '#8fb27e']].map(([x, c]) => `<path d="M${x} 8h8v5l4 6v7h-16v-7l4 -6z" fill="${WHITE}" opacity=".8"/><path d="M${x - 4} 19h16v7h-16z" fill="${c}"/>`).join('')}
    ${erl(54, 98, .56)}${gas(266, 98, .56)}<rect y="156" width="320" height="70" fill="#8a7a69"/><rect y="156" width="320" height="7" fill="#b3a288"/>
    ${shadow(160, 159, 64, 4)}<path d="M104 44H212L220 38V150L212 158H104Z" fill="#4f5d65"/><rect x="100" y="44" width="112" height="114" rx="6" fill="#7f8e96"/><path d="M100 50Q100 44 106 44H206Q212 44 212 50V52H100Z" fill="#a5b2b8"/>
    <circle cx="156" cy="90" r="37" fill="#4f5d65"/><circle cx="156" cy="90" r="32" fill="#1f3b36"/><path d="M130 78A30 30 0 0 1 148 61" stroke="#5d8a7d" stroke-width="4" fill="none" stroke-linecap="round"/>${ink('M127 96H142L148 72L155 106L160 92Q166 88 172 95H185', '#5fae83', 5, ' opacity=".45"')}${ink('M127 96H142L148 72L155 106L160 92Q166 88 172 95H185', '#c3f0c8', 2.4)}
    ${[118, 143, 168, 193].map((x, i) => `<circle cx="${x}" cy="143" r="7.500" fill="#e9dcb8"/>${ink(`M${x} 143l${[3, -4, 0, 4][i]} ${[-5, -4, -6, -3][i]}`, INK, 2)}`).join('')}
    ${tag(160, 178, 'オシロスコープ', undefined, undefined, 13)}${tag(52, 178, 'アーランガー')}${tag(268, 178, 'ガッサー')}${T(160, 212, 'セントルイス・ワシントンだいがく（1921ねん〜）', 12.5, WHITE)}`);

  // ---------- A・B・C ----------
  add('nh-abc', '320 262', 'しんけいの いとは ふとさで A・B・Cの 3しゅるいに わかれ、ふといほど はやい。さわった かんじは ふとい いと、いたいのは おもに ほそい いと', `
    ${bg(262, FL[0])}<rect y="82" width="320" height="6" fill="${FL[1]}"/><rect y="136" width="320" height="6" fill="${FL[1]}"/><rect y="212" width="320" height="50" fill="#4f6f8c"/>
    ${nerve('M46 62H300', 22)}${nerve('M46 118H300', 11)}${nerve('M46 176H300', 4)}
    ${feather(24, 76, 14, .8)}${burr(24, 176, .8)}
    ${ink('M150 62H232M160 56H214', '#c9c0ea', 3)}${dots([[244, 62]], PUR, 8)}<path d="M258 52L276 62L258 72Z" fill="${PUR}"/>
    ${ink('M142 118H168', '#c9c0ea', 3)}${dots([[176, 118]], PUR, 6)}<path d="M186 111L198 118L186 125Z" fill="${PUR}"/>
    ${dots([[72, 176]], PUR, 5)}<path d="M80 170L90 176L80 182Z" fill="${PUR}"/>
    ${tag(96, 32, 'A：ふとい（さわる など）')}${tag(74, 100, 'B：なか')}${tag(100, 154, 'C：ほそい（いたい など）')}
    ${T(248, 18, '1びょうに すすむ', 12)}${tag(251, 36, '5〜100メートル', undefined, undefined, 13)}${tag(246, 195, '2メートルより おそい')}
    <g transform="translate(0 12)"><path d="M50 204H60L66 218H56ZM76 204H66L60 218H70Z" fill="${RED}"/><circle cx="63" cy="230" r="14" fill="#c99a35"/><circle cx="62" cy="229" r="11" fill="#f3cf5e"/><path d="M62 222L64 227L69 227.500L65 231L66.500 236L62 233L57.500 236L59 231L55 227.500L60 227Z" fill="#c99a35"/>${T(184, 231, '1944ねん ノーベルしょう', 14, WHITE)}</g>`);

  // ---------- ルイス ----------
  add('nh-lewis', '320 252', 'ルイスたちが うでの しんけいへの ちの ながれを とめると、てで さわった かんじは なくなるのに、あたたかい・つめたい・いたいは まだ わかった', `
    ${bg(252, '#dcebee')}<rect y="124" width="320" height="128" fill="#b98a5c"/><rect y="124" width="320" height="7" fill="#d3a878"/>${lewis(50, 72, .5)}
    ${shadow(140, 197, 130, 6)}<path d="M0 146H120Q150 148 166 152Q172 140 184 142Q190 146 182 156L236 158Q244 162 238 167L246 168Q252 173 245 177L242 178Q248 183 240 186L228 187Q230 193 222 194Q186 200 164 192Q140 190 118 192H0Z" fill="${SK[0]}"/><path d="M0 180Q80 184 120 182Q170 190 222 187Q230 193 222 194Q186 200 164 192Q140 190 118 192H0Z" fill="${SK[1]}"/>${ink('M188 167H238M188 177H242M192 187H228', SK[1], 2)}
    ${nerve('M0 166H176', 7)}${ink('M0 156H46', RED, 6)}${ink('M100 157Q140 158 172 163', RED, 2, ' stroke-dasharray="4 5"')}
    <path d="M46 140Q46 134 54 134H92Q100 134 100 140V198Q100 204 92 204H54Q46 204 46 198Z" fill="#6a98bd"/><path d="M46 186Q72 194 100 186V198Q100 204 92 204H54Q46 204 46 198Z" fill="#4f7b9e"/><path d="M50 142Q50 138 56 138H88" stroke="#a9cbe0" stroke-width="3" fill="none" stroke-linecap="round"/>${ink('M80 204Q84 224 112 218', '#5f6b73', 4)}<ellipse cx="122" cy="213" rx="13" ry="8" fill="#8a5a48"/>
    <rect x="112" y="8" width="200" height="106" rx="14" fill="${WHITE}"/>${feather(136, 40, 16, .6)}${ng(162, 28, 7)}${T(180, 33, 'さわる', 13, '', 'start')}
    <path d="M124 54H140V66Q132 74 124 66Z" fill="${RED}"/>${ink('M128 51q-3 -3 0 -6M135 51q-3 -3 0 -6', '#e09d62', 1.800)}<rect x="138" y="60" width="13" height="13" rx="3" fill="#a9d3e8"/><rect x="140" y="62" width="5" height="4" rx="1.500" fill="${WHITE}"/>${ok(162, 62, 7)}${T(180, 67, 'あたたかい・つめたい', 12.5, '', 'start')}${burr(134, 95, .75)}${ok(162, 95, 7)}${T(180, 100, 'いたい', 13, '', 'start')}
    ${tag(146, 132, 'ちを とめる', 88, 152)}${cap(237, 'さわった かんじから さきに きえる')}`);

  // ---------- せいざと つながる ----------
  add('nh-link-seiza', '320 236', 'せいざで あしの かんじが わからなく なっても、つねると いたいのは、ふとい いとが さきに やすみ、ほそい いとは まだ はたらいて いるから', `
    ${bg(236, '#efe3cb')}${tatami(156, 236)}${shoji(8, 0, 74, 100)}
    <path d="M42 180L186 48L200 156Z" fill="${WHITE}" opacity=".45"/>${seiza(96, 188, 1.05, { eye: 'tight', mouth: 'wave' })}
    <circle cx="38" cy="179" r="17" fill="none" stroke="#7d6f60" stroke-width="3"/>${ink('M-8 158H4', '#e08a4a', 26)}<ellipse cx="14" cy="160" rx="13" ry="11" fill="${SK[0]}"/>${ink('M16 154L30 160L37 173', SK[0], 8)}${ink('M12 166L22 182L34 184', SK[1], 8)}
    <circle cx="240" cy="94" r="72" fill="#7d6f60"/><circle cx="240" cy="94" r="67" fill="${FL[0]}"/>
    ${ink('M175 76H305', '#c9b06a', 5)}${[0, 1, 2].map(i => `<rect x="${184 + i * 38}" y="63" width="35" height="26" rx="12" fill="#c3cdd3"/><path d="M${186 + i * 38} 78Q${201 + i * 38} 84 ${217 + i * 38} 78Q${216 + i * 38} 89 ${207 + i * 38} 89H${196 + i * 38}Q${187 + i * 38} 89 ${186 + i * 38} 78Z" fill="#a9b6be"/>`).join('')}${ink('M231 74q3 3 6 0M243 74q3 3 6 0M237 81q3 2 6 0', INK, 2)}${T(262, 62, 'Z', 11.5, '#6f629f', 'middle', 700)}${T(273, 60, 'Z', 14, '#6f629f', 'middle', 700)}
    ${nerve('M177 116H303', 4)}${dots([[194, 116], [222, 116], [250, 116]])}<path d="M272 108L286 116L272 124Z" fill="${PUR}"/>
    ${tag(240, 34, 'ふとい：おやすみ')}${tag(240, 138, 'ほそい：まだ とどく')}${tag(136, 62, 'せいざ')}${T(160, 222, 'さわっても わからないけれど、いたいは わかる', 13)}`);

  // ---------- さやを とびとびに ----------
  add('nh-tasaki', '320 236', 'ふとい しんけいは、でんきを ほとんど とおさない「さや」で おおわれて いる。あいずは さやの きれめから きれめへ、とびとびに すすむ', `
    ${bg(236, FL[0])}<path d="M0 0H320V34Q240 46 160 36T0 42Z" fill="${FL[1]}"/><path d="M0 152Q80 162 170 152T320 156V236H0Z" fill="${FL[1]}"/><path d="M0 184H320V236H0Z" fill="#b97f62"/>
    ${nerve('M0 118H320', 12)}${[30, 106, 182, 258].map(x => `<rect x="${x}" y="98" width="62" height="40" rx="18" fill="#a9cbe0"/><path d="M${x} 120Q${x + 31} 130 ${x + 62} 120V121Q${x + 62} 138 ${x + 46} 138H${x + 16}Q${x} 138 ${x} 121Z" fill="#7fa9c4"/>${ink(`M${x + 14} 106H${x + 44}`, '#dcebf3', 4)}`).join('')}
    ${[23, 99, 175].map(x => ink(`M${x} 102Q${x + 38} 34 ${x + 70} 92`, RED, 3.4, ' stroke-dasharray="7 6"') + `<path d="M${x + 76} 103L${x + 63} 95L${x + 76} 88Z" fill="${RED}"/>`).join('')}
    ${dots([[23, 116], [99, 116], [175, 116]], '#e0d8f5', 6)}${dots([[251, 116]], PUR, 8.5)}${ink('M251 101V96M241 105L237 101M261 105L265 101', PUR, 2.600)}
    ${tag(160, 20, 'ピョン ピョンと とびうつる', undefined, undefined, 13)}${tag(62, 164, 'さや', 62, 130)}${tag(134, 164, 'きれめ', 99, 122)}
    <circle cx="280" cy="194" r="32" fill="${WHITE}"/><clipPath id="f-nh-tasaki-x"><circle cx="280" cy="194" r="29"/></clipPath><g clip-path="url(#f-nh-tasaki-x)"><circle cx="280" cy="194" r="29" fill="#dcebee"/>${tasaki(280, 190, .4)}</g>
    ${tag(138, 212, 'たさき いちじ（1939ねん）', undefined, undefined, 13)}`);

  // ---------- せいざの けんきゅう ----------
  add('nh-seiza-study', '320 240', '2007ねん、やまなし だいがくの けんきゅうで、せいざを やめて 3ぷんごに ジンジン・ピリピリが いちばん つよく なった', `
    ${bg(240, '#b98a5c')}${ink('M0 46H320M0 110H320M0 172H320', '#a87a4e', 1.6)}
    <rect x="17" y="17" width="292" height="190" rx="8" fill="#2a2924" opacity=".16"/><rect x="12" y="10" width="292" height="190" rx="8" fill="#6a98bd"/><rect x="20" y="18" width="276" height="176" fill="#fbf6e6"/><rect x="132" y="4" width="52" height="14" rx="5" fill="#8f9ca3"/><rect x="138" y="6" width="40" height="4" rx="2" fill="#c3cdd3"/>
    ${ink('M56 60H284M56 86H284M56 112H284M56 138H284', '#d9dfd6', 1.4)}
    <path d="M56 152Q90 146 118 138Q136 68 150 64Q164 66 180 100Q206 148 258 158H284V164H56Z" fill="#cfc6ea"/>${ink('M56 152Q90 146 118 138Q136 68 150 64Q164 66 180 100Q206 148 258 158H284', '#7568a8', 3.6)}
    ${ink('M56 48V164H286', '#5f6b73', 2.4)}${ink('M118 56V168', '#7d6f60', 1.6, ' stroke-dasharray="4 4"')}${ink('M150 66V168M258 158V168', '#6f629f', 1.6, ' stroke-dasharray="3 4"')}<circle cx="150" cy="64" r="5" fill="${RED}" stroke="${WHITE}" stroke-width="1.600"/>
    ${T(48, 40, 'つよさ', 12)}${T(110, 182, 'やめる', 12)}${T(154, 182, '3ぷん', 12.5, RED, 'middle', 700)}${T(258, 182, '10ぷん', 12)}
    <g transform="translate(88 134) scale(.52)">${seiza(0, 0, 1, { eye: 'tight', mouth: 'wave' })}</g><g transform="translate(226 118)">${stretch(0, 0, .4, { eye: 'shut' })}</g>
    ${tag(214, 40, 'ジンジン いちばん', 154, 61)}
    <g transform="translate(314 222)"><path d="M-70 -6H0V6H-70Z" fill="#e5b844"/><path d="M-70 1H0V6H-70Z" fill="#c99a35"/><path d="M-70 -6L-84 0L-70 6Z" fill="#f3dcb8"/><path d="M-79 -2L-84 0L-79 2Z" fill="${INK}"/></g>
    ${cap(222, 'やまなし だいがく（2007ねん）', 12, 114)}`);

  // ---------- ひとたち ----------
  {
    const P = [[galen, 'ガレノス', '#cfe0d2'], [galvani, 'ガルヴァーニ', '#dcd3e2'], [helm, 'ヘルムホルツ', '#efe0bd'], [erl, 'アーランガー', '#cfe0ea'], [gas, 'ガッサー', '#cfe0ea'], [tasaki, 'たさき いちじ', '#f2dcd2'], [lewis, 'ルイス', '#efe0bd'], [(x, y, s, e) => duo(x, y, s, '#e3aab2', e), 'さとうさん', '#d9e6cf'], [(x, y, s, e) => duo(x, y, s, '#8fc0dc', { ...e, hair: '#5a4334', hl: '#7d604c', glass: true }), 'なかむらさん', '#d9e6cf']];
    add('nh-people', '320 312', 'しびれと しんけいを すこしずつ あきらかに した ひとたち。ガレノス、ガルヴァーニ、ヘルムホルツ、アーランガーと ガッサー、たさき いちじ、ルイス、さとうさんと なかむらさん', `
      ${bg(312, '#8fa79a')}<rect y="286" width="320" height="26" fill="#a0744a"/><rect y="282" width="320" height="6" fill="#efe3cc"/><defs><g id="f-nh-people-f">${FACE}${EYES}${NOSE}</g><g id="f-nh-people-w"><rect x="-36" y="-32" width="78" height="74" rx="3" fill="#2a2924" opacity=".14"/><rect x="-39" y="-37" width="78" height="74" rx="3" fill="#a8764c"/><path d="M-39 -34Q-39 -37 -36 -37H39L32 -30H-32V30L-39 37Z" fill="#c99a6c"/></g></defs><clipPath id="f-nh-people-x"><rect x="-32" y="-30" width="64" height="60"/></clipPath>
      ${P.map(([f, n, c], i) => { const x = 58 + (i % 3) * 102, y = 42 + Math.floor(i / 3) * 93; return `<use href="#f-nh-people-w" x="${x}" y="${y}"/><g transform="translate(${x} ${y})" clip-path="url(#f-nh-people-x)"><rect x="-32" y="-30" width="64" height="60" fill="${c}"/>${f(0, 0, .36, { lite: true })}</g>${tag(x, y + 41, n)}`; }).join('')}`);
  }

  // ---------- コードと さや ----------
  add('nh-look-cord', '320 236', 'でんきの コードは、どうの せんの まわりを でんきを とおしにくい おおいが つつんで いる。しんけいの さやと くらべて みる。コンセントや こわれた コードには さわらない', `
    ${bg(236, '#dfe9dc')}<rect x="162" width="158" height="236" fill="${FL[0]}"/><path d="M162 0H320V22Q240 34 162 24Z" fill="${FL[1]}"/><path d="M162 160Q240 150 320 162V236H162Z" fill="#d9a884"/><rect y="156" width="160" height="80" fill="#b98a5c"/><rect y="156" width="160" height="7" fill="#d3a878"/>${[24, 56, 88, 120].map(x => `<circle cx="${x}" cy="20" r="2" fill="#a9bfa9"/>`).join('')}
    ${shadow(70, 158, 66, 4)}<path d="M0 66H88V142H0Z" fill="#5f6f79"/><path d="M0 116H88V142H0Z" fill="#46545c"/>${ink('M0 76H78', '#8b9aa3', 5)}<ellipse cx="88" cy="104" rx="26" ry="38" fill="#8b9aa3"/><ellipse cx="88" cy="104" rx="16" ry="25" fill="#a3603a"/>
    ${[[84, 90], [94, 92], [79, 102], [89, 104], [98, 106], [83, 116], [93, 117]].map(([x, y]) => `<path d="M${x} ${y - 5}H${x + 32}V${y + 5}H${x}Z" fill="#d98a4e"/><path d="M${x} ${y + 1}H${x + 32}V${y + 5}H${x}Z" fill="#b96f3a"/><ellipse cx="${x + 32}" cy="${y}" rx="3.600" ry="5" fill="#f3b685"/>`).join('')}
    <path d="M162 66H250V142H162Z" fill="#a9cbe0"/><path d="M162 116H250V142H162Z" fill="#7fa9c4"/>${ink('M168 76H240', '#dcebf3', 5)}<ellipse cx="250" cy="104" rx="26" ry="38" fill="#c9e0ed"/><g fill="none" stroke="#8fb5cc" stroke-width="2"><ellipse cx="250" cy="104" rx="21" ry="31"/><ellipse cx="250" cy="104" rx="16" ry="24"/></g><path d="M248 90H292V118H248Z" fill="${NV[0]}"/><path d="M248 109H292V118H248Z" fill="${NV[1]}"/><ellipse cx="292" cy="104" rx="8" ry="14" fill="${NV[2]}"/>
    <rect x="159" width="3" height="236" fill="${WHITE}"/>
    ${tag(80, 22, 'コード', undefined, undefined, 13)}${tag(240, 22, 'しんけい', undefined, undefined, 13)}${tag(38, 50, 'おおい', 50, 88)}${tag(124, 60, 'どう', 116, 90)}${tag(204, 50, 'さや', 212, 88)}${tag(290, 62, 'いと', 276, 97)}
    ${tag(80, 184, 'でんきを とおしにくい')}${cap(214, 'みるだけ。コンセントに さわらない')}`);

  // ---------- いちばん ふるい れい ----------
  add('nw-oldest', '320 226', 'にほんこくごだいじてんで いちばん ふるい れいは、1458〜60ねんの『かんじょれつでんちくとうしょう』の「ひは しびるる やまいぞ」', `
    ${bg(226, '#d9c6a0')}${shoji(218, 0, 96, 92)}<path d="M20 0H104V96H20Z" fill="#c2ad86"/><path d="M42 0H82V84H42Z" fill="#f3ead6"/><rect x="38" y="82" width="48" height="5" rx="2" fill="#6b4a35"/>
    <path d="M0 96H320V226H0Z" fill="#8f6640"/><path d="M0 96H320V104H0Z" fill="#b0835a"/>${ink('M0 140H320M0 184H320', '#7f5936', 1.600)}
    <path d="M58 50L252 50L266 182H50Z" fill="#2a2924" opacity=".18"/><path d="M52 44H254L262 176H46Z" fill="#355672"/><path d="M58 40H155V170H50Z" fill="#efe0b8"/><path d="M155 40H250L258 170H155Z" fill="#f8efd6"/><path d="M146 40H155V170H142Z" fill="#d6c391"/><path d="M155 40H162L164 170H155Z" fill="#e5d6aa"/>
    ${ink('M72 54L68 156M88 54L85 156M104 54L102 156M120 54L119 156', '#a99a80', 3, ' stroke-dasharray="7 5 11 4"')}
    ${[['ひは', 232, 62], ['しびるる', 206, 62], ['やまいぞ', 180, 62]].map(([w, x, y]) => [...w].map((c, i) => T(x, y + i * 26, c, 21, x === 206 ? RED : INK, 'middle', 700)).join('')).join('')}
    <path d="M276 176H312V188Q294 194 276 188Z" fill="#4a4a4c"/><ellipse cx="294" cy="176" rx="18" ry="5" fill="#2f2f31"/><g transform="translate(286 172) rotate(24)"><path d="M-2.500 -66H2.500V-16H-2.500Z" fill="#c99a5c"/><path d="M-4 -18H4Q4 -6 0 2Q-4 -6 -4 -18Z" fill="${INK}"/></g>
    ${cap(204, '1458〜60ねんの ほん（むろまちじだい）')}`);
})();
