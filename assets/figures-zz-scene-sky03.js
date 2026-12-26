// 説明図：そらとけしき（ほしの またたき・ほしの れきし・ほしの ことば）
(() => {
  const { INK, WHITE, T, tag, arrow, room, shadow, cloud, person, add } = window.AHA_SCENE;
  const GOLD = '#f3d36b', PALE = '#eef0f6', SKIN = '#f3cfae';
  const grad = (id, h, a, b, y2 = h) => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${y2}" fill="url(#${id})"/>`;
  const night = (id, h) => grad(id, h, '#1b2440', '#4d4d80');
  const dots = (l, c = PALE, w = 2.4) => `<path d="${l.map(([x, y]) => `M${x} ${y}h.1`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const spark = (x, y, r, c = GOLD, glow = 1) => `${glow ? `<circle cx="${x}" cy="${y}" r="${(r * 1.15).toFixed(1)}" fill="${c}" opacity=".2"/>` : ''}<path transform="translate(${x} ${y}) scale(${r})" d="M0 -1Q.14 -.14 1 0Q.14 .14 0 1Q-.14 .14 -1 0Q-.14 -.14 0 -1Z" fill="${c}"/>`;
  const lb = (...t) => `<g class="lb">${t.join('')}</g>`;
  // くらい ところ用の 名札（線が しろい）
  const line = (x, y, tx, ty) => `<g class="lb"><path d="M${x} ${y}L${tx} ${ty}" stroke="${PALE}" stroke-width="1.400"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>`;
  const ltag = (x, y, t, tx, ty, size = 12) => line(x, y, tx, ty) + tag(x, y, t, null, null, size);
  const box = (x, y, w, h, s, size = 12, c = WHITE) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}"/>${s.map((t, i) => T(x, y + h / 2 + size * 0.36 + (i - (s.length - 1) / 2) * (size + 4.5), t, size)).join('')}</g>`;
  // ふきだし。(tx, ty) が くちの ほう
  const say = (x, y, w, h, s, tx, ty, size = 12) => `<g class="lb"><path d="M${x + (tx > x ? 4 : -16)} ${y + h - 3}L${tx} ${ty}L${x + (tx > x ? 16 : -4)} ${y + h - 3}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="10" fill="${WHITE}"/>${s.map((t, i) => T(x, y + h / 2 + size * 0.36 + (i - (s.length - 1) / 2) * (size + 4.5), t, size)).join('')}</g>`;
  const wavy = (x, y, n, c, r = 0, w = 2.4, a = 5) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q5 ${-a} 10 0${'t10 0'.repeat(n - 1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  // 人に 服や ひげを かさねる（person と おなじ めもり）
  const who = (x, y, s, o, ex = '') => `${shadow(x, y, 9 * s)}${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})">${ex}</g>`;
  const beard = c => `<path d="M-8.300 -30Q-8 -20 0 -18.500Q8 -20 8.300 -30Q5 -25 0 -25.400Q-5 -25 -8.300 -30Z" fill="${c}"/>`;
  const whisk = c => `<path d="M-8.300 -32Q-9.400 -26 -5.600 -24.400Q-7 -28 -6.600 -32ZM8.300 -32Q9.400 -26 5.600 -24.400Q7 -28 6.600 -32Z" fill="${c}"/>`;
  const coat = (c, tie = '#7f3a33') => `<path d="M-7 -13.500L-7.600 -6H-2.200L0 -13L2.200 -6H7.600L7 -13.500Z" fill="${c}"/><path d="M-3 -22.800L0 -13L3 -22.800Z" fill="${WHITE}"/><path d="M-2.600 -22.400L2.600 -19.800V-22.400L-2.600 -19.800Z" fill="${tie}"/>`;
  const robe = (c, d, belt = '', hands = [[-9.5, -11.5], [9.5, -11.5]]) => `<path d="M-5.500 -22.700H5.500Q8.500 -13 9 -1.200Q0 .8 -9 -1.200Q-8.500 -13 -5.500 -22.700Z" fill="${c}"/><path d="M2 -12Q4 -6 3.500 0L9 -1.200Q8.500 -13 7 -18Z" fill="${d}"/>${hands.map(([a, b], i) => `<path d="M${i ? 5.6 : -5.6} -20L${a * 0.94} ${b > -20 ? b - 1.6 : b + 1}" stroke="${i ? d : c}" stroke-width="4.600" stroke-linecap="round"/><circle cx="${a * (b > -20 ? 1 : 1.12)}" cy="${b}" r="1.900" fill="${SKIN}"/>`).join('')}${belt}`;
  const eri = c => `<path d="M-3.600 -22.700L1 -16M3.600 -22.700L-1.600 -14.500" stroke="${c}" stroke-width="1.700" fill="none"/><path d="M-7.600 -14Q0 -12.400 7.600 -14L7.900 -11Q0 -9.400 -7.900 -11Z" fill="${c}"/>`;
  const mage = `<path d="M-6 -36.500Q0 -41.800 6 -36.500Q0 -34.600 -6 -36.500Z" fill="${SKIN}"/><path d="M-1.700 -44Q0 -45.600 1.700 -44L1.500 -38H-1.500Z" fill="#3a3330"/>`;
  // よこむきの人。dir=1 で右むき、tilt で うえを むく
  const side = (x, y, s, dir, top, { hair = '#5a4334', bottom = '#4f6f8c', tilt = 0, hand = [3, -12], ex = '', hex = '' } = {}) => `${shadow(x, y, 9 * s)}<g transform="translate(${x} ${y}) scale(${dir * s} ${s})"><path d="M-4 -14H4.200L3.600 -2H-3.400Z" fill="${bottom}"/><path d="M-3.600 -3H3.600Q7 -2.600 7 0H-3.600Z" fill="${INK}"/><path d="M-3.500 -24H3.500Q6 -22 6 -12.500Q0 -11 -5.500 -12.500Q-6 -22 -3.500 -24Z" fill="${top}"/>${ex}<path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${INK}" stroke-width="4.600" stroke-linecap="round" opacity=".18"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${hand[0]}" cy="${hand[1]}" r="2" fill="${SKIN}"/><g transform="rotate(${-tilt} 0 -25)"><path d="M7.400 -33q4 2 .6 4z" fill="${SKIN}"/><circle cy="-31" r="8.400" fill="${SKIN}"/><path d="M6.500 -36.500C3 -42 -9 -42 -9.300 -31C-9.300 -26 -6 -23.300 -3 -23C-4 -27 -3.400 -29.500 -1.500 -31C-1.200 -34.500 3 -35 6.500 -36.500Z" fill="${hair}"/>${hex}<circle cx="4.600" cy="-31" r="1.100" fill="${INK}"/><circle cx="2.800" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M4.600 -26.600q1.600 .8 2.600 -.4" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`;
  // にじの おび。左（うえ）が むらさき、v なら うえが あか
  const RB = [[0, '#8f7fc4'], [0.2, '#5f8fc8'], [0.45, '#74b87c'], [0.63, '#efd955'], [0.78, '#e79a54'], [1, '#cf5b4a']];
  const rainbow = (id, x, y, w, h, v) => `<defs><linearGradient id="${id}" ${v ? 'x1="0" y1="1" x2="0" y2="0"' : ''}>${RB.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#${id})"/>`;
  const ball = (x, y, r, c, d, l = WHITE) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/><path d="M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r * 0.7} ${y - r * 0.714}A${r * 1.25} ${r * 1.25} 0 0 1 ${x - r * 0.714} ${y + r * 0.7}A${r} ${r} 0 0 1 ${x - r} ${y}Z" fill="${c}"/><circle cx="${x - r * 0.4}" cy="${y - r * 0.42}" r="${r * 0.2}" fill="${l}" opacity=".6"/>`;
  const sunny = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.4}" fill="#f2b94e" opacity=".25"/>${ball(x, y, r, '#f6cd62', '#e8a243')}`;
  const earth = (x, y, r) => `${ball(x, y, r, '#6fa5cc', '#4f7fa8')}<path transform="translate(${x} ${y}) scale(${r / 10})" d="M-6 -4Q-2 -8 1 -5Q2 -1 -2 0Q-3 4 -5 1ZM3 1Q7 -1 7 3Q5 7 2 6Z" fill="#7fb58c"/>`;
  const caution = (y, c = PALE) => `<g class="lb">${T(160, y, 'よるは おとなと いっしょに', 12.5, c, 'middle', 700)}${T(160, y + 17, 'くるまの とおる みちや、ベランダの てすりの', 11.5, c)}${T(160, y + 33, 'ちかくでは みない', 11.5, c)}</g>`;

  // ---------- ほしょう こうがく ----------
  {
    const rods = [0, 1, 2].map(r => Array.from({ length: 12 }, (_, i) => { const x = 82 + i * 10 + r * 4, y = 153 + r * 5 + [0, -2, -3, -1, 1, 2, 1, -1, -3, -2, 0, 1][i]; return `<path d="M${x} ${y}V${y + 19}" stroke="${['#74838c', '#9fb0b8', '#d5dfe3'][r]}" stroke-width="4" stroke-linecap="round"/>`; }).join('')).join('');
    add('tw-ao', '320 252', 'すばる ぼうえんきょうの「ほしょう こうがく」。ひかりの なみの みだれを センサーで はかり、36この ちいさな おしぼう（アクチュエーター）で かたちを かえられる かがみで、みだれを なおす。2000ねん12がつに はじめて ほしを とらえた', `
      <rect width="320" height="252" fill="#33405c"/><path d="M0 0H112L62 62H0Z" fill="#1b2440"/><path d="M112 0H122L68 68H0V62H62Z" fill="#8c9bab"/>
      ${dots([[14, 40], [66, 14], [44, 50], [84, 8]])}${spark(28, 20, 14)}
      <rect y="196" width="320" height="56" fill="#222c44"/><rect x="18" y="188" width="284" height="13" rx="3" fill="#8595a2"/><rect x="18" y="188" width="284" height="4" rx="2" fill="#aebcc6"/>
      <path d="M36 34L146 136L170 124L66 20Z" fill="${GOLD}" opacity=".14"/>
      ${[0, 11, 22].map(i => wavy(38 + i, 40 - i * 0.7, 13, GOLD, 43 - i * 0.05)).join('')}
      <path d="M130 140L232 50H320V82H246L172 142Z" fill="${GOLD}" opacity=".18"/><path d="M136 139L236 56H316M147 139L240 66H316M160 139L245 76H316" stroke="${GOLD}" stroke-width="2.400" fill="none" stroke-linejoin="round"/>
      <path d="M224 44L256 88" stroke="#b8d8e4" stroke-width="5" stroke-linecap="round"/>
      ${rods}<path d="M72 146Q92 137 110 144T150 146T190 140L212 148L206 158Q180 151 158 156T112 154T80 158Z" fill="#7f97a5"/><path d="M72 146Q92 137 110 144T150 146T190 140L212 148Q190 146 160 151T104 149Z" fill="#e2eef2"/>
      <path d="M266 88V132" stroke="${GOLD}" stroke-width="2.400" stroke-dasharray="4 4"/>
      <rect x="236" y="134" width="60" height="54" rx="5" fill="#566a78"/><rect x="236" y="134" width="60" height="8" rx="4" fill="#7f929e"/><rect x="246" y="146" width="40" height="24" rx="2" fill="#1b2440"/>${wavy(250, 159, 3, '#8fd0b0', 0, 1.8, 7)}
      ${arrow(214, 172, 270, 18, '#e09d62', 6)}
      ${ltag(180, 22, 'ゆれた ひかり', 82, 64)}${lb(T(284, 44, 'まっすぐに', 12, PALE))}
      ${ltag(278, 116, 'センサー', 278, 137)}${ltag(82, 214, 'おしぼう 36こ', 100, 176)}${line(60, 130, 94, 147)}${box(52, 98, 92, 38, ['かたちを', 'かえる かがみ'])}
      ${lb(T(238, 218, 'はかって なおす', 12, PALE), T(160, 243, '2000ねん12がつ、はじめて ほしを とらえた', 12, PALE))}`);
  }

  // ---------- レーザーガイドせい ----------
  add('tw-laser', '320 268', 'みだれを はかるには あかるい ほしが いる。そこで、じょうくう 90キロメートルに ある ナトリウムの そうを レーザーで ひからせて、じんこうの ほし（レーザーガイドせい）を つくる。すばる ぼうえんきょうでは 2006ねん10がつに はじめて せいこうし、しりょくが 10ばいに', `
    ${grad('tw-laser-s', 268, '#151c36', '#3e4a7a')}
    <path d="M0 36Q80 28 160 35T320 32V58Q240 64 160 57T0 60Z" fill="#e5b844" opacity=".32"/>
    ${dots([[24, 14], [92, 12], [206, 16], [300, 84], [36, 92], [84, 118], [200, 108], [120, 76], [280, 18]])}
    <path d="M0 146Q80 136 160 146T320 142V268H0Z" fill="#6a98bd" opacity=".32"/>${[[20, 164], [84, 212], [210, 160]].map(([x, y]) => wavy(x, y, 4, '#a9c8dc')).join('')}
    <path d="M155 206L158.500 46H161.500L165 206Z" fill="#f7c04e"/><path d="M147 206L157 46H163L173 206Z" fill="#f7c04e" opacity=".25"/>
    ${spark(160, 46, 19, '#ffe08a')}<circle cx="160" cy="46" r="4" fill="${WHITE}"/>
    <path d="M0 252Q70 246 108 230H212Q250 244 320 250V268H0Z" fill="#6b5a4e"/><path d="M0 252Q70 246 108 230H150Q100 250 0 262Z" fill="#857060"/>
    <path d="M136 200Q160 192 184 200V234H136Z" fill="#b9c4cb"/><path d="M136 200Q148 195 154 194.500V234H136Z" fill="#e3e9ec"/><path d="M170 196Q178 197 184 200V234H170Z" fill="#8f9da6"/><path d="M154 194.500H168V222H154Z" fill="#2a3350"/><path d="M136 212H154M168 212H184" stroke="#8f9da6" stroke-width="1.500"/><path d="M155 212L156 192H164L165 212Z" fill="#f7c04e"/>
    ${tag(248, 45, 'ナトリウムの そう')}${lb(T(248, 76, 'じょうくう', 12, PALE), T(248, 93, '90キロメートル', 12, PALE))}${ltag(62, 78, 'じんこうの ほし', 154, 49)}
    ${ltag(98, 134, 'レーザー', 157, 134)}
    ${box(68, 176, 118, 40, ['ゆれを はかって', 'なおす めじるし'])}${box(252, 176, 116, 40, ['2006ねん10がつ', 'しりょく 10ばいに'])}
    ${lb(T(160, 257, 'すばる ぼうえんきょう', 12, WHITE))}`);

  // ---------- みくらべよう ----------
  add('tw-look', '320 282', 'みてみよう。はれた よる、おとなと いっしょに、そらの たかい ところの ほしと、ちへいせんの ちかくの ほしを みくらべて、どちらが よく またたくか よそうしてから たしかめる。あかるくて あまり またたかない ものは わくせいかも。くるまの とおる みちや ベランダの てすりの ちかくでは みない', `
    ${night('tw-look-s', 282)}
    ${dots([[20, 22], [92, 16], [130, 84], [250, 24], [298, 60], [196, 90], [16, 148], [150, 120], [214, 134]])}
    ${spark(176, 30, 14)}
    <circle cx="54" cy="58" r="13" fill="#f6e3b4" opacity=".2"/>${ball(54, 58, 7, '#fbedc8', '#e6c98c')}
    ${spark(278, 158, 16)}${[[-90, 0], [-30, 0], [30, 0], [90, 0], [150, 0], [210, 0]].map(([a]) => `<path transform="translate(278 158) rotate(${a})" d="M20 0q3 -4 6 0" stroke="${GOLD}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M150 226L196 190L228 206L262 186L320 210V240H150Z" fill="#2d345a"/>
    <path d="M0 214Q90 192 190 212T320 210V282H0Z" fill="#3c6152"/><path d="M0 230Q120 214 320 226V282H0Z" fill="#2c4c42"/>
    ${side(96, 218, 1.45, 1, '#e09d62', { hair: '#6b4a35', tilt: 8, hand: [11, -25] })}${side(138, 220, 2, 1, '#5f9f7f', { tilt: 14 })}
    ${ltag(238, 30, 'たかい ほし', 180, 30)}${ltag(274, 122, 'ひくい ほし', 278, 151)}
    ${box(66, 78, 124, 56, ['あかるくて あまり', 'またたかない ものは', 'わくせいかも'])}
    ${lb(T(212, 78, 'どっちが よく', 14, PALE, 'middle', 700), T(212, 97, 'キラキラする？', 14, PALE, 'middle', 700))}
    ${caution(241)}`);

  // ---------- むかしの そら ----------
  add('sth-old-sky', '320 288', 'むかしは、ほしは そらの てんじょうの ひかりの てんの ようで、どれくらい とおいか、なにで できて いるかは わからなかった。にほんでは、ちゅうごくから きた「がいてんせつ」「こんてんせつ」や、ぶっきょうの「しゅみかいせつ」が しられて いた', `
    <rect width="320" height="288" fill="#8f86a8"/><path d="M0 176V150A160 142 0 0 1 320 150V176Z" fill="#1b2440"/><path d="M14 176V152A146 128 0 0 1 306 152V176Z" fill="#2c3563"/><path d="M36 176V158A124 106 0 0 1 284 158V176Z" fill="#3f477a"/>
    <path d="M160 9V52M86 28Q74 60 72 80M234 28Q246 60 248 80" stroke="#4d5788" stroke-width="1.600" fill="none"/>
    ${[[160, 26, 9], [104, 40, 7], [216, 42, 7], [60, 78, 8], [262, 80, 8], [128, 66, 6], [194, 70, 6], [34, 124, 6], [288, 126, 6]].map(([x, y, r]) => spark(x, y, r)).join('')}
    <path d="M0 160Q80 142 170 154T320 152V200H0Z" fill="#5c8168"/><path d="M0 172Q150 160 320 168V200H0Z" fill="#48694f"/>
    <path d="M226 158V140H278V158Z" fill="#c9a27c"/><path d="M216 142Q238 134 246 122H258Q266 134 288 142Z" fill="#7a6242"/><rect x="244" y="144" width="14" height="14" fill="#5a4334"/>
    ${who(112, 176, 1.35, { legs: false, top: '#6a98bd', hair: '#3a3330' }, robe('#6a98bd', '#4f7fa8', eri('#f3e6d6')) + '<circle cy="-41.500" r="3" fill="#3a3330"/>')}${who(146, 177, 1, { legs: false, top: '#d98472', hair: '#3a3330' }, robe('#d98472', '#c9634e', eri('#f3e6d6')))}
    ${tag(160, 88, 'てんじょうの ひかり？')}${lb(T(160, 111, 'とおさは？ なにで できてる？', 12.5, PALE))}
    <rect y="186" width="320" height="102" fill="#e2cfa6"/><rect y="186" width="320" height="4" fill="#a98a63"/><rect y="284" width="320" height="4" fill="#a98a63"/>
    <path d="M22 250Q58 238 94 250L90 256H26Z" fill="#9c7f58"/><path d="M14 236Q58 178 102 236Q58 218 14 236Z" fill="#3f477a"/>${dots([[40, 214], [58, 208], [76, 214]], GOLD, 3)}
    <ellipse cx="160" cy="229" rx="38" ry="28" fill="#3f477a"/><path d="M123 235Q160 240 197 235A38 28 0 0 1 123 235Z" fill="#7fb0cc"/><ellipse cx="160" cy="233" rx="15" ry="9" fill="#b08a5c"/>${dots([[140, 215], [160, 208], [180, 215]], GOLD, 3)}
    <ellipse cx="262" cy="246" rx="44" ry="10" fill="#7fb0cc"/><ellipse cx="262" cy="244" rx="26" ry="6" fill="#d9c08c"/><path d="M250 244L255 224L244 208H280L269 224L274 244Z" fill="#b08a5c"/><path d="M262 244V208H280L269 224L274 244Z" fill="#8f6d45"/>${dots([[234, 212], [290, 212], [262, 200]], GOLD, 3)}
    ${lb(T(58, 274, 'がいてんせつ', 12), T(160, 274, 'こんてんせつ', 12), T(262, 274, 'しゅみかいせつ', 12))}`);

  // ---------- コント ----------
  add('sth-comte', '320 224', '1835ねん、フランスの てつがくしゃ オーギュスト・コントは「にんげんは ほしが なにで できて いるかを けっして しる ことは ない」と いいきった', `
    ${room(224, 186, '#8a6f6a', '#6b4f42')}<rect y="126" width="320" height="58" fill="#765b57"/><rect y="123" width="320" height="4" fill="#a68a80"/>
    <path d="M196 156V72Q196 30 246 30T296 72V156Z" fill="#e3d2b4"/><path d="M203 150V74Q203 37 246 37T289 74V150Z" fill="#1f2949"/>
    <path d="M203 150V128L218 118L230 128V120H238V110L246 104L254 110V124H268L280 116L289 124V150Z" fill="#39436b"/>
    ${spark(247, 72, 19)}${dots([[216, 78], [276, 66], [222, 102], [272, 98], [232, 52]])}
    <path d="M246 37V150M203 96H289" stroke="#e3d2b4" stroke-width="3" opacity=".85"/><rect x="190" y="152" width="112" height="7" rx="2" fill="#f0e2c6"/>
    ${who(76, 206, 2.35, { top: '#3f4a63', bottom: '#5a5f70', hair: '#4a3830' }, coat('#3f4a63') + whisk('#4a3830'))}
    <g transform="translate(-14 0)"><path d="M130 180H222V186H130Z" fill="#a87b52"/><path d="M137 186V214M215 186V214" stroke="#8a6040" stroke-width="6"/><path d="M144 174H178V180H144ZM148 168H176V174H148Z" fill="#c9634e"/><path d="M148 168H176V170H148Z" fill="${WHITE}"/><path d="M196 180V164H202V180Z" fill="${WHITE}"/><path d="M199 164Q194 158 199 151Q204 158 199 164Z" fill="${GOLD}"/></g>
    ${say(100, 14, 176, 58, ['ほしが なにで できて', 'いるか、にんげんは', 'けっして しる ことは ない'], 88, 104)}
    ${box(262, 196, 100, 20, ['1835ねん コント'])}${tag(247, 116, '？', null, null, 15)}`);

  // ---------- ヒッパルコス ----------
  {
    const n = [2, 3, 4, 2, 3, 4];
    add('sth-hipparchus', '320 244', 'むかしの ギリシャの ヒッパルコス（きげんぜん190ねんごろ〜120ねんごろ）は、やく850この ほしの ひょうを つくった。その ほしの ひょうでは、ほしが 1とうせいから 6とうせいまでに わけられて いた', `
      ${night('sth-hipparchus-s', 244)}${dots([[60, 20], [92, 40], [46, 62], [104, 70], [74, 84], [112, 16]])}${spark(82, 60, 7)}${spark(52, 36, 5)}
      <path d="M0 160Q60 152 130 160H320V190H0Z" fill="#4f6fa0"/><rect y="184" width="320" height="60" fill="#c8b48e"/><rect y="184" width="320" height="6" fill="#ded0ae"/>
      <rect x="4" y="30" width="30" height="150" fill="#d9d2c2"/><path d="M12 30V180M20 30V180" stroke="#b9b09d" stroke-width="3"/><rect x="27" y="30" width="7" height="150" fill="#b9b09d"/><rect x="-2" y="20" width="42" height="11" rx="3" fill="#ece6d8"/><rect x="-2" y="177" width="42" height="11" rx="3" fill="#ece6d8"/>
      <path d="M150 36H304V194H150Z" fill="#a98a5c" opacity=".5"/><rect x="146" y="30" width="154" height="158" fill="#ecd9ac"/><path d="M286 30H300V188H286Z" fill="#dcc492"/>${[1, 2, 3, 4, 5].map(i => `<path d="M154 ${41 + i * 24}H292" stroke="#d2b880" stroke-width="1.200"/>`).join('')}
      <rect x="136" y="20" width="174" height="13" rx="6" fill="#b08a5c"/><rect x="136" y="20" width="174" height="4" rx="2" fill="#cba97a"/><rect x="136" y="185" width="174" height="13" rx="6" fill="#b08a5c"/><rect x="136" y="185" width="174" height="4" rx="2" fill="#cba97a"/>
      ${n.map((k, i) => lb(T(170, 57 + i * 24, `${i + 1}とう`, 12.5)) + Array.from({ length: k }, (_, j) => spark(206 + j * 24, 53 + i * 24, [11, 9, 7.2, 5.6, 4.2, 3][i], '#b8762a', 0)).join('')).join('')}
      ${who(88, 214, 2.3, { legs: false, top: '#efe7d6', hair: '#b8b2a6' }, robe('#efe7d6', '#d5cab2', '<path d="M-6 -22L7.500 -6L8.600 -1.500Q-2 -10 -6 -22Z" fill="#6a98bd"/>', [[-9.5, -11.5], [14, -23]]) + beard('#c9c3b7'))}
      <path d="M118 164L136 150" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>
      ${tag(86, 104, 'ヒッパルコス')}${tag(226, 209, 'やく850この ほしの ひょう')}${lb(T(160, 236, 'きげんぜん190ねんごろ〜120ねんごろ', 12))}`);
  }

  // ---------- ポグソン ----------
  {
    const r = [17, 12.5, 9.5, 7, 5, 3.4], x = i => 32 + i * 51.2;
    add('sth-pogson', '320 262', '1856ねん、ポグソンは、1とうせいと 6とうせいの あかるさが ほぼ100ばい ちがう ことに きづいた。そこで 1とうきゅう ちがうごとに やく2.512ばい（5かい かけると ちょうど100ばい）に なるように、とうきゅうを かずで きめた', `
      ${night('sth-pogson-s', 262)}
      ${r.map((q, i) => spark(x(i), 58, q, '#ffe9ad') + lb(T(x(i), 92, `${i + 1}とう`, 12, PALE))).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${x(i) + 9} 34Q${x(i) + 26} 22 ${x(i) + 42} 34" stroke="#e09d62" stroke-width="2" fill="none" stroke-linecap="round"/>` + lb(T(x(i) + 25.6, 20, '×2.5', 11.5, '#ffd9a8'))).join('')}
      <path d="M32 100V106H288V100M160 106V111" stroke="${PALE}" stroke-width="1.600" fill="none"/>${lb(T(160, 126, '5かい かけて ちょうど 100ばい', 13.5, PALE, 'middle', 700))}
      <path d="M0 214Q110 202 320 212V262H0Z" fill="#3c6152"/><path d="M0 232Q150 220 320 230V262H0Z" fill="#2c4c42"/>
      ${spark(124, 172, 30, '#ffe9ad')}<path d="M168 167H184M168 177H184" stroke="${PALE}" stroke-width="3.400" stroke-linecap="round"/>
      <rect x="200" y="136" width="106" height="74" rx="8" fill="#1b2440"/>${dots(Array.from({ length: 100 }, (_, i) => [208 + (i % 10) * 10, 142 + Math.floor(i / 10) * 6.8]), '#ffe9ad', 2.7)}
      ${who(48, 238, 1.95, { top: '#6b5a4c', bottom: '#4a4f5c', hair: '#6b4a35' }, coat('#6b5a4c', '#4f7fa8') + whisk('#6b4a35'))}
      ${tag(128, 220, '1とうせい 1こ')}${tag(249, 222, '6とうせい 100こ')}${lb(T(160, 253, '1856ねん ポグソン（ばいりつは やく2.512）', 12, PALE))}`);
  }

  // ---------- ねんしゅうしさ ----------
  add('sth-parallax', '320 276', 'ちきゅうは 1ねんで たいようの まわりを まわるので、はんとしごとに みる ばしょが かわる。そのため、ちかい ほしは とおい ほしを はいけいに すこし ずれて みえる。この ずれの かくどを「ねんしゅうしさ」と いう', `
    ${night('sth-parallax-s', 276)}
    ${[[20, 44], [58, 30], [82, 52], [142, 34], [252, 32], [284, 52], [304, 30], [40, 60], [198, 34]].map(([x, y], i) => spark(x, y, 4 + i % 3, '#c9d3ee', 0)).join('')}
    ${dots([[24, 110], [60, 136], [296, 116], [262, 146], [84, 98], [240, 92]])}
    <path d="M48 212L160 128L216 86" stroke="#f0a66a" stroke-width="2.200" fill="none"/>
    <path d="M272 212L160 128L104 86" stroke="#8fc3dc" stroke-width="2.200" fill="none"/>
    <circle cx="226" cy="78.500" r="11" fill="none" stroke="#f0a66a" stroke-width="2" stroke-dasharray="3 3"/>${spark(226, 78.5, 8, '#f0a66a', 0)}
    <circle cx="94" cy="78.500" r="11" fill="none" stroke="#8fc3dc" stroke-width="2" stroke-dasharray="3 3"/>${spark(94, 78.5, 8, '#8fc3dc', 0)}
    <path d="M112 78.500H208" stroke="${WHITE}" stroke-width="2.400"/><path d="M118 72L110 78.500L118 85ZM202 72L210 78.500L202 85Z" fill="${WHITE}"/>
    ${spark(160, 128, 17)}
    <ellipse cx="160" cy="212" rx="112" ry="26" fill="#5b6199" opacity=".45"/><ellipse cx="160" cy="212" rx="112" ry="26" fill="none" stroke="${PALE}" stroke-width="1.600" stroke-dasharray="5 4"/>
    ${sunny(160, 210, 15)}${earth(48, 212, 11)}${earth(272, 212, 11)}
    <path d="M100 234Q130 241 158 241" stroke="#e5b844" stroke-width="3" fill="none"/><path d="M156 235L167 241L156 247Z" fill="#e5b844"/><path d="M220 190Q190 183 164 183" stroke="#e5b844" stroke-width="3" fill="none"/><path d="M165 177L154 183L165 189Z" fill="#e5b844"/>
    ${lb(T(160, 17, 'とおくの ほし（はいけい）', 12, PALE))}${tag(160, 58, 'ずれ＝ねんしゅうしさ')}${ltag(246, 126, 'ちかい ほし', 166, 128)}
    ${lb(T(42, 242, '1がつ', 12.5, PALE), T(278, 242, '7がつ', 12.5, PALE), T(160, 266, 'はんとしで、みる ばしょが かわる', 12.5, PALE))}`);

  // ---------- ベッセル ----------
  {
    const p = (a, b) => [246 + a * 6.4, 62 + (b + 38) * 5];
    const [de, sa, gi, al, fa, s61] = [p(-4.2, -45.3), p(-0.5, -40.3), p(-5, -34), p(9.5, -28), p(6.8, -45.1), p(-9, -38.7)];
    const j = q => q.map(n => +n.toFixed(1)).join(' ');
    add('sth-bessel', '320 256', 'ベッセルは はくちょうざ61ばんせいを えらび、100ばん ちかく ぼうえんきょうで はかりつづけ、1838ねんに ねんしゅうしさ 0.314びょうかく、きょり やく10こうねんと はっぴょうした', `
      ${night('sth-bessel-s', 256)}${dots([[24, 28], [66, 14], [110, 40], [20, 80], [300, 60], [140, 16], [90, 72], [190, 110], [286, 14]])}
      <path d="M${j(de)}L${j(sa)}L${j(al)}M${j(fa)}L${j(sa)}L${j(gi)}" stroke="#a9b4dc" stroke-width="1.500" fill="none"/>
      ${[de, sa, gi, al, fa].map((q, i) => spark(...q.map(n => +n.toFixed(1)), i ? 5 : 8, PALE, 0)).join('')}${spark(+s61[0].toFixed(1), +s61[1].toFixed(1), 9, '#f0a66a')}
      <path d="M0 204Q100 194 320 202V256H0Z" fill="#3c6152"/><path d="M0 218Q160 208 320 216V256H0Z" fill="#2c4c42"/>
      <path d="M122 168L104 224M122 168L140 224M122 168V220" stroke="#8a6040" stroke-width="4.500" stroke-linecap="round"/>
      <g transform="rotate(-41 122 160)"><rect x="70" y="153" width="92" height="15" rx="3" fill="#b98a45"/><rect x="70" y="153" width="92" height="5" rx="2" fill="#dcb46c"/><rect x="158" y="149" width="18" height="23" rx="3" fill="#8a6430"/><rect x="60" y="157" width="12" height="8" rx="2" fill="#5a4334"/></g><circle cx="122" cy="164" r="6" fill="#6b4a30"/>
      ${side(52, 226, 2, 1, '#3f4a63', { hair: '#6b5a4c', bottom: '#5a5f70', tilt: 18, hand: [11, -17] })}
      <path d="M168 222V160Q187 152 206 160V222Q187 214 168 222Z" fill="#efe0bc"/><path d="M206 160Q250 150 308 160V222Q250 212 206 222Z" fill="#f7ecd2"/><path d="M168 222Q187 214 206 222Q250 212 308 222V228Q250 219 206 228Q187 219 168 228Z" fill="#a8583f"/>
      ${lb(...[0, 1, 2, 3].map(i => `<path d="M174 ${171 + i * 10}h28" stroke="#9c7f58" stroke-width="3" stroke-dasharray="2 3"/>`), T(257, 175, '1838ねん', 12.5, '', 'middle', 700), T(257, 192, '0.314びょうかく', 11.5), T(257, 208, 'やく10こうねん', 11.5))}
      ${line(120, 80, +s61[0].toFixed(1), +s61[1].toFixed(1))}${box(116, 58, 92, 38, ['はくちょうざ', '61ばんせい'])}${box(243, 131, 142, 20, ['100ばん ちかく はかる'])}${lb(T(160, 247, 'ベッセルが はかった ほしまでの きょり', 12.5, PALE))}`);
  }

  // ---------- フラウンホーファー ----------
  add('sth-fraunhofer', '320 234', 'フラウンホーファーは、レンズに する ガラスの せいしつを はかる ために、プリズムで ひかりを わける どうぐを つくった。たいようの ひかりを にじに わけると、1814ねんごろ、たくさんの くらい せんを みつけた', `
    ${room(234, 196, '#4a4a5e', '#5f4a40')}
    <rect x="8" y="22" width="56" height="78" rx="3" fill="#8a6449"/><rect x="14" y="28" width="44" height="66" fill="#bfe0ec"/>${sunny(30, 44, 9)}<path d="M36 28H58V94H36Z" fill="#6b4a35"/><path d="M36 28H58V94H36M40 34h14M40 42h14M40 50h14M40 82h14M40 88h14" stroke="#7f5a42" stroke-width="2.500" fill="none"/><path d="M36 60H58V68H36Z" fill="#fff3c4"/>
    <path d="M40 60L160 108V116L40 68Z" fill="#fff3c4" opacity=".9"/>
    <path d="M172 112L250 62V77L172 114Z" fill="#cf5b4a" opacity=".8"/><path d="M172 113L250 77V92L172 114.500Z" fill="#e79a54" opacity=".8"/><path d="M172 113L250 92V108L172 115Z" fill="#efd955" opacity=".8"/><path d="M172 114L250 108V126L172 116Z" fill="#74b87c" opacity=".8"/><path d="M172 115L250 126V145L172 117Z" fill="#5f8fc8" opacity=".8"/><path d="M172 116L250 145V162L172 118Z" fill="#8f7fc4" opacity=".8"/>
    <rect x="244" y="54" width="66" height="116" rx="3" fill="#d8cbb4"/>${rainbow('sth-fraunhofer-r', 250, 62, 54, 100, 1)}
    <path d="M250 70H304M250 80H304M250 97H304M250 116H304M250 121H304M250 135H304M250 149H304M250 153H304" stroke="#26242c" stroke-width="2"/>
    <path d="M128 150H212V157H128Z" fill="#b98a5c"/><path d="M136 157V214M204 157V214" stroke="#8a6040" stroke-width="6"/><rect x="152" y="136" width="30" height="14" rx="2" fill="#b98a45"/><rect x="152" y="136" width="30" height="4" fill="#dcb46c"/>
    <path d="M167 88L191 136H143Z" fill="#cfe6ee" opacity=".92"/><path d="M167 88L191 136H176Z" fill="#9fc4d3"/>
    ${who(84, 218, 2.1, { top: '#5f7f6f', bottom: '#4a4f5c', hair: '#5a4334' }, coat('#5f7f6f') + whisk('#5a4334'))}
    ${ltag(124, 32, 'たいようの ひかり', 72, 76)}${ltag(174, 66, 'プリズム', 167, 104)}${ltag(268, 34, 'くらい せん', 280, 70)}
    ${box(266, 173, 86, 20, ['1814ねんごろ'])}${lb(T(210, 224, 'フラウンホーファーの みつけた せん', 12, WHITE))}`);

  // ---------- キルヒホッフと ブンゼン ----------
  add('sth-kirchhoff', '320 280', 'キルヒホッフと ブンゼンは、たいようの ひかりの くらい せんが、ちじょうの げんそを もやした ときの あかるい せんと おなじ ばしょに ある ことを しめした。たとえば D せんは ナトリウム。そらも ちきゅうと おなじ げんそで できて いた', `
    ${room(280, 232, '#46506a', '#7a5f4a')}
    <rect x="10" y="22" width="68" height="62" rx="4" fill="#d8cbb4"/><rect x="15" y="27" width="58" height="52" fill="#a9d3e4"/>${sunny(44, 52, 14)}
    <rect x="90" y="36" width="220" height="46" rx="4" fill="#2a3048"/>${rainbow('sth-kirchhoff-r', 94, 40, 212, 38)}
    <rect x="90" y="124" width="220" height="46" rx="4" fill="#2a3048"/><rect x="94" y="128" width="212" height="38" fill="#11131d"/>
    <rect x="226" y="40" width="3.600" height="38" fill="#1b1a22"/><rect x="224" y="128" width="8" height="38" fill="#ffd84a" opacity=".35"/><rect x="226" y="128" width="3.600" height="38" fill="#ffd84a"/>
    <path d="M227.800 84V122" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M44 128Q26 112 44 88Q62 112 44 128Z" fill="#f0a63c"/><path d="M44 128Q35 116 44 102Q53 116 44 128Z" fill="#ffe27a"/><path d="M39 128H49V160H39Z" fill="#a9b4bb"/><path d="M39 128H42.500V160H39Z" fill="#d5dde1"/><path d="M28 168Q30 158 44 158T60 168Z" fill="#6f7f88"/><path d="M8 168H80V174H8Z" fill="#a87b52"/><path d="M14 174V240M74 174V240" stroke="#8a6040" stroke-width="5"/>
    ${who(122, 252, 1.55, { top: '#5a4c5e', bottom: '#4a4f5c', hair: '#4a3830' }, coat('#5a4c5e', '#4f7fa8') + beard('#4a3830'))}${who(280, 252, 1.6, { top: '#6b6a4c', bottom: '#5a4f47', hair: '#6b5a4c' }, coat('#6b6a4c') + whisk('#6b5a4c'))}
    ${lb(T(150, 28, 'たいようの ひかり', 12, PALE), T(92, 101, 'ナトリウムを', 12, PALE, 'start'), T(92, 117, 'もやした ひかり', 12, PALE, 'start'))}
    ${ltag(268, 24, 'くらい せん', 227.8, 48)}${tag(228, 104, 'おなじ ばしょ')}
    ${lb(T(270, 151, 'あかるい せん', 11.5, '#ffe27a'), T(252, 64, 'D せん', 12, INK, 'middle', 700))}
    ${box(200, 184, 116, 40, ['たいようにも', 'ナトリウムが ある'])}
    ${lb(T(160, 271, '1850ねんだいの おわり　キルヒホッフと ブンゼン', 11.5, WHITE))}`);

  // ---------- OBAFGKM ----------
  {
    const C = [['O', '#9dbcf0', '#7d9fdc'], ['B', '#b9d2f5', '#97b5e0'], ['A', '#e4edfa', '#c3d1e6'], ['F', '#fbf8ea', '#e0d9c0'], ['G', '#f8df7e', '#e3bd52'], ['K', '#f2a862', '#d98a45'], ['M', '#e27660', '#c25744']];
    const L = [[9, 30], [7, 19, 30], [6, 14, 22, 30], [6, 11, 15, 24, 31], [5, 9, 14, 20, 26, 32], [4, 8, 11, 17, 21, 25, 31], [4, 7, 10, 13, 18, 21, 26, 29, 32]];
    const x = i => 28 + i * 44;
    add('stc-obafgkm', '320 274', 'ほしの ひかりの もようで ほしを わける「OBAFGKM」。ハーバードだいがくの キャノンが 1901ねんに だした。O から M へ、ひょうめんの おんどが たかい じゅんに ならび、O がたは あおじろく、M がたは あかい', `
      ${night('stc-obafgkm-s', 274)}${dots([[12, 14], [70, 10], [140, 16], [204, 9], [296, 14], [246, 18]])}
      ${C.map(([k, c, d], i) => `<circle cx="${x(i)}" cy="48" r="21" fill="${c}" opacity=".2"/>${ball(x(i), 48, 15, c, d)}` + lb(T(x(i), 53.5, k, 16, INK, 'middle', 700)) + `<rect x="${x(i) - 19}" y="76" width="38" height="20" rx="2" fill="${c}"/><path d="${L[i].map(q => `M${x(i) - 19 + q} 76v20`).join('')}" stroke="#2a2f4a" stroke-width="1.500"/>`).join('')}
      <defs><linearGradient id="stc-obafgkm-g">${C.map((q, i) => `<stop offset="${(i / 6).toFixed(2)}" stop-color="${q[1]}"/>`).join('')}</linearGradient></defs><path transform="translate(0 22)" d="M8 116L22 105V111H308V121H22V127Z" fill="url(#stc-obafgkm-g)"/>
      ${lb(T(12, 166, 'おんどが たかい', 12, PALE, 'start'), T(308, 166, 'ひくい', 12, PALE, 'end'))}
      <g transform="translate(0 18)"><rect y="222" width="320" height="34" fill="#6b4f42"/><rect y="219" width="320" height="4" fill="#8f6d56"/>
      ${who(160, 236, 1.85, { legs: false, top: '#7f6ba3', hair: '#6b5a4c' }, `${robe('#7f6ba3', '#69578c', '<path d="M-3.400 -22.700Q0 -18 3.400 -22.700Z" fill="#fffdf8"/>', [[-11, -14], [11, -14]])}<circle cy="-41" r="3.600" fill="#6b5a4c"/>`)}
      <g transform="rotate(-6 196 200)"><rect x="180" y="188" width="42" height="24" rx="2" fill="#dcebee"/><path d="M186 193V207M192 193V207M200 193V207M204 193V207M213 193V207" stroke="#4a4f5c" stroke-width="1.600"/></g>
      <path d="M58 214H136V220H58Z" fill="#a87b52"/><path d="M64 220V246M130 220V246" stroke="#8a6040" stroke-width="5"/>${[0, 1, 2].map(i => `<rect x="${70 + i * 3}" y="${208 - i * 6}" width="44" height="6" rx="1" fill="${['#8fa9b8', '#b9ced8', '#dcebee'][i]}"/>`).join('')}
      ${box(274, 172, 80, 38, ['1901ねん', 'キャノン'])}${tag(66, 180, 'ハーバードだいがく', null, null, 11.5)}</g>${tag(160, 112, 'ひかりの もよう')}`);
  }

  // ---------- ペイン ----------
  {
    const bits = []; let k = 0;
    for (let ry = -48; ry <= 48; ry += 12) for (let rx = -54 + (Math.abs(ry / 12) % 2) * 6; rx <= 54; rx += 12) if (Math.hypot(rx, ry) < 53) bits.push([84 + rx, 96 + ry, k++]);
    const he = q => q % 11 === 3, ot = q => q === 40;
    const c = f => bits.filter(([, , q]) => f(q));
    add('sth-payne', '320 268', '1925ねん、セシリア・ペインは、ほしには すいそと ヘリウムが それまでの かんがえより はるかに おおい ことを しめした。じぶんでも「ほぼ まちがいなく ほんとうでは ない」と かいたが、1929ねんに ラッセルが みとめた', `
      <rect width="320" height="268" fill="#3d3a5c"/><path d="M0 0H172V206H0Z" fill="#1f2745"/><path d="M172 0H180V206H172Z" fill="#8a6449"/>${dots([[14, 18], [156, 24], [20, 172], [150, 168], [160, 100], [8, 90]])}
      <rect y="204" width="320" height="64" fill="#6b4f42"/><rect y="202" width="320" height="4" fill="#8f6d56"/>
      <circle cx="84" cy="96" r="72" fill="#f2b94e" opacity=".22"/>${ball(84, 96, 62, '#f3c65c', '#e39c40')}
      ${dots(c(q => !he(q) && !ot(q)), '#fff6d6', 8.5)}${dots(c(he), '#cf5b4a', 9.5)}${dots(c(ot), '#5f8fc8', 8)}
      ${who(214, 226, 1.9, { top: '#8f7fc4', bottom: '#5b4f86', hair: '#7a5236' }, '<path d="M-6.500 -14H6.500L9 -4H-9Z" fill="#5b4f86"/><path d="M-3.400 -23L0 -19L3.400 -23Z" fill="#fffdf8"/><path d="M-8 -14H8L8 -21L0 -18.500L-8 -21Z" fill="#a8583f"/><path d="M-7 -14.800V-19.400L-.4 -17.300V-14.800ZM7 -14.800V-19.400L.4 -17.300V-14.800Z" fill="#fffdf8"/>')}
      ${who(284, 226, 1.95, { top: '#4a5568', bottom: '#3c4250', hair: '#a9a398' }, coat('#4a5568') + '<path d="M-3.600 -28.200Q0 -30 3.600 -28.200Q0 -26.600 -3.600 -28.200Z" fill="#a9a398"/>')}
      ${say(250, 14, 128, 58, ['ほぼ まちがいなく', 'ほんとうでは', 'ない…？'], 218, 138)}${say(280, 104, 66, 24, ['みとめる'], 286, 142)}
      ${ltag(40, 20, 'すいそ', c(q => !he(q) && !ot(q))[2][0], c(q => !he(q) && !ot(q))[2][1])}${ltag(134, 184, 'ヘリウム', c(he)[c(he).length - 1][0], c(he)[c(he).length - 1][1])}
      ${lb(T(214, 243, '1925ねん', 12, WHITE), T(214, 259, 'ペイン', 12, WHITE), T(284, 243, '1929ねん', 12, WHITE), T(284, 259, 'ラッセル', 12, WHITE), T(94, 238, 'ほとんど すいそと ヘリウム', 12, WHITE))}`);
  }

  // ---------- ケルビン ----------
  add('sth-kelvin', '320 244', '19せいきには、たいようは すこしずつ ちぢむ ときの ねつで ひかって いる、という かんがえが あった。でも ケルビンの けいさんでは、それだと たいようが うまれたのは やく2000まんねん まえに なって しまう', `
    ${grad('sth-kelvin-s', 244, '#e9b184', '#f6dcae')}<path d="M0 176L40 160L84 172L130 156L188 172L250 158L320 170V200H0Z" fill="#c98f6c"/><path d="M0 190Q160 172 320 188V244H0Z" fill="#7f9468"/><path d="M0 208Q160 194 320 206V244H0Z" fill="#657a54"/>
    <circle cx="86" cy="96" r="70" fill="#fbe9bd" opacity=".55"/><circle cx="86" cy="96" r="69" fill="none" stroke="#c9634e" stroke-width="2" stroke-dasharray="5 5"/><circle cx="86" cy="96" r="56" fill="#f8d98a" opacity=".6"/>${ball(86, 96, 42, '#f8c94f', '#eaa03c')}
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 86 96)">${arrow(86, 51, 180, 15, '#c9634e', 6)}</g>`).join('')}
    ${who(206, 230, 2.1, { top: '#4a5568', bottom: '#5a5f70', hair: '#d9d5cb' }, coat('#4a5568') + beard('#e6e2d8'))}
    <path d="M280 236L268 176M280 236L294 176M280 230V176" stroke="#8a6040" stroke-width="4" stroke-linecap="round"/>
    <rect x="164" y="14" width="150" height="82" rx="4" fill="#8a6040"/><rect x="169" y="19" width="140" height="72" fill="#3f5a50"/>
    ${lb(T(239, 37, 'それなら たいようは', 12, PALE), T(239, 60, 'やく2000まんねん', 15, GOLD, 'middle', 700), T(239, 80, 'まえに うまれた？', 12, PALE))}
    <rect x="256" y="128" width="50" height="50" rx="2" fill="#f7ecd2"/><path d="M263 138h30M263 146h36M263 154h24M263 162h32M263 170h18" stroke="#9c7f58" stroke-width="2" stroke-dasharray="6 3"/>
    ${tag(84, 184, 'ちぢむ ねつで ひかる？')}${tag(206, 118, 'ケルビン')}${lb(T(92, 219, 'エディントンは、べつの', 12, WHITE), T(92, 235, 'こたえを さがした', 12, WHITE))}`);

  // ---------- エディントン ----------
  {
    const a = (x, y, r, c, d) => ball(x, y, r, c, d);
    add('sth-eddington', '320 262', '1920ねん、エディントンは、ヘリウムの げんし 1この おもさが、すいその げんし 4こ ぶんより すこし かるい（やく120ぶんの1）ことに めを つけた。すいそから ヘリウムが できる とき、なくなった おもさが エネルギーに なる', `
      ${room(262, 206, '#d9e0d2', '#a87b52')}<path d="M0 0H22Q30 90 10 202H0ZM320 0H298Q290 90 310 202H320Z" fill="#a8583f"/><path d="M0 0H10Q18 90 0 180ZM320 0H310Q302 90 320 180Z" fill="#c9634e"/>
      <rect x="20" y="180" width="214" height="9" rx="2" fill="#8a6040"/><rect x="28" y="189" width="198" height="42" fill="#9c6f4a"/><rect x="28" y="189" width="198" height="6" fill="#7a5236"/>
      ${shadow(128, 181, 44, 4)}<path d="M98 180Q102 168 124 168V50H132V168Q154 168 158 180Z" fill="#c69a4c"/><path d="M124 168V50H127V168Q108 170 104 180H98Q102 168 124 168Z" fill="#e6c47c"/>
      <path d="M66 73L190 57" stroke="#b98a45" stroke-width="6" stroke-linecap="round"/><path d="M66 71.500L190 55.500" stroke="#e6c47c" stroke-width="2" stroke-linecap="round"/><circle cx="128" cy="64" r="7" fill="#8a6430"/><circle cx="126" cy="62" r="3" fill="#e6c47c"/>
      <path d="M66 73L36 138M66 73L96 138M190 57L160 122M190 57L220 122" stroke="#8a6430" stroke-width="1.600"/>
      ${a(66, 113, 9.5, '#a9d3e8', '#6fa5c8')}${a(48, 129, 9.5, '#a9d3e8', '#6fa5c8')}${a(84, 129, 9.5, '#a9d3e8', '#6fa5c8')}${a(66, 130, 9.5, '#a9d3e8', '#6fa5c8')}${a(190, 107, 15, '#f0b27a', '#d98a45')}
      <path d="M32 137H100Q92 153 66 153T32 137Z" fill="#c69a4c"/><path d="M32 137H100L98 141H34ZM156 121H224L222 125H158Z" fill="#f0d79c"/><path d="M158 125H222Q212 137 190 137T158 125Z" fill="#c69a4c"/>
      ${who(272, 236, 2.05, { top: '#4f5d74', bottom: '#4a4f5c', hair: '#4a3830' }, coat('#4f5d74'))}
      ${tag(68, 167, 'すいそ 4こ')}${tag(182, 152, 'ヘリウム 1こ')}
      ${tag(234, 24, 'やく120ぶんの1 かるい', 196, 95)}${box(274, 108, 84, 38, ['1920ねん', 'エディントン'])}
      ${spark(204, 206, 13, '#ffd84a')}${lb(T(112, 210, 'なくなった おもさ →', 12, WHITE), T(160, 251, 'へった ぶんが、ひかりと ねつの エネルギーに', 12.5, WHITE))}`);
  }

  // ---------- ベーテ ----------
  add('sth-bethe', '320 240', '1938ねん、ハンス・ベーテは、かくゆうごうが ほしの だす おおきな エネルギーを うむ ことを しめした。この けんきゅうで 1967ねんに ノーベル ぶつりがくしょうを うけた', `
    ${room(240, 200, '#e3d5bc', '#a88560')}
    <rect x="10" y="12" width="176" height="164" rx="4" fill="#8a6040"/><rect x="16" y="18" width="164" height="152" fill="#34504a"/><path d="M16 170L90 18H140L66 170Z" fill="${WHITE}" opacity=".05"/>
    <g stroke-linecap="round" fill="none"><circle cx="98" cy="88" r="46" fill="#e8a243" opacity=".45"/><circle cx="98" cy="88" r="46" stroke="#f3d36b" stroke-width="3"/><circle cx="98" cy="88" r="21" fill="#cf5b4a" stroke="#ffd9a8" stroke-width="2.500"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a} 98 88)" d="M124 88H136M132 84L137 88L132 92M150 88H160" stroke="${GOLD}" stroke-width="2.600"/>`).join('')}</g>
    ${[[92, 82, '#a9d3e8'], [104, 83, '#a9d3e8'], [93, 94, '#f0b27a'], [104, 94, '#f0b27a']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${c}"/>`).join('')}
    <rect x="16" y="174" width="164" height="5" fill="#a87b52"/><path d="M40 173h12M60 173h9" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${who(218, 224, 2.35, { top: '#6a7f9c', bottom: '#5a5f70', hair: '#5a4334' }, coat('#6a7f9c', '#a8583f'))}
    <rect x="252" y="34" width="60" height="76" rx="3" fill="#8a6449"/><rect x="257" y="39" width="50" height="66" fill="#3f4a63"/><path d="M274 42L282 58L290 42Z" fill="#6a98bd"/>${ball(282, 76, 17, '#edc65c', '#c9973a')}<circle cx="282" cy="76" r="12" fill="none" stroke="#a87b2a" stroke-width="1.400"/>${spark(282, 76, 8, '#a87b2a', 0)}
    ${tag(98, 156, 'ほしが ひかる わけ')}${ltag(66, 34, 'かくゆうごう', 104, 74)}${tag(249, 18, '1938ねん ベーテ')}${box(282, 114, 66, 20, ['1967ねん'])}${lb(T(99, 224, 'ノーベル ぶつりがくしょう', 12.5))}`);

  // ---------- ほしを しらべた ひとたち ----------
  {
    const head = (x, y, c, b = '') => `<circle cx="${x}" cy="${y}" r="7" fill="${SKIN}"/><path d="M${x - 7.4} ${y + 1}C${x - 8.4} ${y - 10} ${x + 8.4} ${y - 10} ${x + 7.4} ${y + 1}Q${x + 4} ${y - 4} ${x} ${y - 3.4}Q${x - 4} ${y - 4} ${x - 7.4} ${y + 1}Z" fill="${c}"/>${b ? `<path d="M${x - 6.8} ${y + 1.5}Q${x - 5} ${y + 9.5} ${x} ${y + 9.5}T${x + 6.8} ${y + 1.5}Q${x} ${y + 6.5} ${x - 6.8} ${y + 1.5}Z" fill="${b}"/>` : ''}<path d="M${x - 2.4} ${y + 1}h.1M${x + 2.4} ${y + 1}h.1" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>`;
    const man = (x, y, n, c, b) => head(x, y, c, b) + lb(T(x + 11, y + 4.4, n, 11.5, '', 'start'));
    const row = (y, h, c, d, t, ic, p) => `<rect x="8" y="${y}" width="304" height="${h}" rx="10" fill="#f3e6cf"/><path d="M18 ${y}H104V${y + h}H18Q8 ${y + h} 8 ${y + h - 10}V${y + 10}Q8 ${y} 18 ${y}Z" fill="${c}"/><circle cx="25" cy="${y + h / 2}" r="13" fill="${d}"/><g transform="translate(25 ${y + h / 2})">${ic}</g>${lb(T(72, y + h / 2 + 4.2, t, 11.5, INK, 'middle', 700))}${p}`;
    add('sth-people', '320 342', 'すこしずつ ほしの しょうたいを あきらかに した ひとたち。あかるさを かぞえる（ヒッパルコス、ポグソン）、うごきに きづく（ハレー）、きょりを はかる（ベッセルたち）、ざいりょうを よむ（フラウンホーファー、キルヒホッフと ブンゼン、キャノン、ペイン）、ひかる わけ（エディントン、ベーテ）', `
      ${night('sth-people-s', 342)}${dots([[4, 60], [316, 104], [4, 200], [316, 250], [60, 290], [30, 304], [250, 300], [120, 284]])}
      ${row(8, 42, '#ecc964', '#2c3563', 'あかるさ', spark(-4, 0, 7) + spark(6, -4, 4.5) + spark(6, 5, 3), man(116, 29, 'ヒッパルコス', '#b8b2a6', '#c9c3b7') + man(212, 29, 'ポグソン', '#6b4a35'))}
      ${row(56, 42, '#eab07c', '#2c3563', 'うごき', `<path d="M-9 6L2 -2" stroke="${PALE}" stroke-width="2" stroke-dasharray="2.500 3"/>` + spark(6, -5, 7), man(116, 77, 'ハレー', '#d9d5cb'))}
      ${row(104, 42, '#8db6d4', '#2c3563', 'きょり', `<path d="M-10 9L0 -5L10 9" stroke="${PALE}" stroke-width="1.600" fill="none"/>` + spark(0, -6, 6), head(116, 125, '#6b5a4c') + head(134, 125, '#8a6449') + man(152, 125, 'ベッセルたち', '#4a3830'))}
      ${row(152, 90, '#86bd9f', '#2c3563', 'ざいりょう', RB.map(([, c], i) => `<rect x="${-10.5 + i * 3.5}" y="-6" width="3.600" height="12" fill="${c}"/>`).join('') + '<path d="M-5 -6V6M1 -6V6M5 -6V6" stroke="#26242c" stroke-width="1.200"/>', man(116, 171, 'フラウンホーファー', '#5a4334') + man(116, 200, 'キルヒホッフ', '#4a3830', '#4a3830') + man(212, 200, 'ブンゼン', '#6b5a4c') + man(116, 228, 'キャノン', '#6b5a4c') + man(212, 228, 'ペイン', '#7a5236'))}
      ${row(248, 42, '#e39581', '#2c3563', 'ひかる わけ', sunny(0, 0, 8), man(116, 269, 'エディントン', '#4a3830') + man(212, 269, 'ベーテ', '#5a4334'))}
      ${arrow(160, 312, 180, 13, GOLD, 8)}${spark(66, 323, 14)}${lb(T(168, 330, 'いまの ほしの すがた', 13.5, PALE, 'middle', 700))}${spark(270, 323, 14)}`);
  }

  // ---------- てんもんぶんやのず ----------
  {
    const chart = (x, y, r, c, l) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.800"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="none" stroke="${c}" stroke-width="1.200"/>${l}`;
    const st = [[-32, -34], [-20, -26], [-8, -32], [18, -14], [28, -2], [-36, 6], [-24, 22], [8, 30], [20, 38], [-12, 4], [4, -8]];
    add('sth-japan-map', '320 262', '1677ねん、えどの てんもんがくしゃ しぶかわはるみは、ちゅうごくの せいずを もとに「てんもんぶんやのず」を つくった。えど じだいの うしろの ほうに なると、せいようの てんもんがくが はいり、もっと せいかくな せいずが つくられた', `
      <rect width="206" height="262" fill="#d9c7a2"/><rect y="196" width="206" height="66" fill="#a9b07c"/><path d="M0 212H206M70 196L52 262M150 196L164 262" stroke="#7d8656" stroke-width="2.500"/><rect y="192" width="206" height="6" fill="#8a6449"/>
      <rect x="72" y="16" width="128" height="8" rx="4" fill="#6b4a35"/><rect x="77" y="22" width="118" height="138" fill="#8f9f8a"/><rect x="84" y="30" width="104" height="122" fill="#f5e9cb"/><rect x="72" y="156" width="128" height="8" rx="4" fill="#6b4a35"/>
      <g transform="translate(136 90)">${chart(0, 0, 47, '#c9634e', '')}<path d="M-32 -34L-20 -26L-8 -32M18 -14L28 -2M-36 6L-24 22M8 30L20 38M-12 4L4 -8" stroke="${INK}" stroke-width="1.300" fill="none"/>${dots(st, INK, 5)}</g>
      ${who(42, 232, 2.05, { legs: false, top: '#5a6a8c', hair: '#3a3330' }, robe('#5a6a8c', '#46557a', eri('#e3dcc8'), [[-9.5, -11.5], [12, -22]]) + mage)}<path d="M66 188L80 168" stroke="#a87b52" stroke-width="3" stroke-linecap="round"/><path d="M80 168L84 160L77 164Z" fill="${INK}"/>
      <rect x="206" width="114" height="262" fill="#2c3563"/><rect x="204" width="5" height="262" fill="#8a6449"/>${dots([[222, 16], [306, 24], [220, 118], [310, 122]])}
      <rect x="218" y="30" width="92" height="84" fill="#f7efd9"/><g transform="translate(264 72)">${chart(0, 0, 36, '#6a98bd', '<path d="M-36 0H36M0 -36V36M-25.500 -25.500L25.500 25.500M-25.500 25.500L25.500 -25.500" stroke="#6a98bd" stroke-width=".8"/>')}${dots(st.concat([[30, 14], [-28, -10], [12, -34], [-6, 28], [32, -16], [-14, -14], [14, 14], [-2, 12]]).map(([a, b]) => [a * 0.74, b * 0.74]), INK, 3)}</g>
      <path d="M266 188L252 226M266 188L282 226M266 188V226" stroke="#a87b52" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 9) rotate(-28 266 178)"><rect x="232" y="171" width="56" height="13" rx="3" fill="#c69a4c"/><rect x="232" y="171" width="56" height="4" fill="#e6c47c"/><rect x="286" y="168" width="14" height="19" rx="3" fill="#8a6430"/></g><path d="M208 222H320V262H208Z" fill="#3c6152"/>
      ${tag(136, 178, 'てんもんぶんやのず')}${box(136, 194, 104, 38, ['1677ねん', 'しぶかわはるみ'])}
      ${lb(T(264, 131, 'せいようの', 12, PALE), T(264, 146, 'てんもんがく', 12, PALE), T(264, 238, 'もっと', 12, WHITE), T(264, 254, 'せいかくな せいず', 12, WHITE), T(103, 254, 'えど じだい', 12))}`);
  }

  // ---------- ちどうせつ ----------
  add('sth-japan-motoki', '320 272', 'ながさきの つうやくだった もときよしながは、にほんで はじめて ちどうせつ（ちきゅうが たいようの まわりを まわる かんがえ）を しょうかいした。でしの しづきただおは「れきしょうしんしょ」（1798〜1802ねん）を かいた', `
    <rect width="320" height="272" fill="#e2cfa6"/><rect x="182" y="18" width="126" height="94" fill="#8a6449"/><rect x="188" y="24" width="114" height="82" fill="#bcdce6"/><path d="M188 72H302V106H188Z" fill="#6fa5c0"/><path d="M188 74L206 60L228 70L250 58L280 70L302 62V76H188Z" fill="#7fa58c"/>
    <path d="M222 86H270L262 96H230Z" fill="#7a5236"/><path d="M246 86V48M232 86V56M260 86V58" stroke="#5a4334" stroke-width="2"/><path d="M238 52H254Q258 62 254 72H238Q242 62 238 52ZM226 58H237Q240 66 237 74H226Q229 66 226 58ZM256 60H266Q269 67 266 75H256Q259 67 256 60Z" fill="${WHITE}"/>
    <rect y="196" width="320" height="76" fill="#a9b07c"/><path d="M0 214H320M96 196L68 272" stroke="#7d8656" stroke-width="2.500"/><rect y="192" width="320" height="6" fill="#8a6449"/>
    <ellipse cx="88" cy="72" rx="74" ry="30" fill="#f7ecd2" opacity=".75"/><ellipse cx="88" cy="72" rx="68" ry="26" fill="none" stroke="#8a6040" stroke-width="2" stroke-dasharray="5 4"/>${sunny(88, 70, 15)}${earth(152, 81, 10)}<path d="M160 64Q160 50 144 42" stroke="#c9634e" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M149 36L135 39L145 49Z" fill="#c9634e"/>
    ${who(68, 226, 2, { legs: false, top: '#8a6f5c', hair: '#7a756c' }, robe('#8a6f5c', '#745a48', eri('#e3dcc8'), [[-9.5, -11.5], [11, -25]]) + mage.replace('#3a3330', '#7a756c'))}
    ${who(200, 226, 1.85, { legs: false, top: '#5f8f7f', hair: '#3a3330' }, robe('#5f8f7f', '#4a7567', eri('#e3dcc8'), [[-9.5, -11.5], [12, -13]]) + mage)}
    <g transform="rotate(5 268 172)"><rect x="236" y="134" width="66" height="82" rx="2" fill="#354a6e"/><rect x="236" y="134" width="9" height="82" fill="#27385a"/><path d="M302 138H306V218H242V216H302Z" fill="#f7ecd2"/><path d="M236 146H245M236 162H245M236 178H245M236 194H245M236 206H245" stroke="${WHITE}" stroke-width="1.400"/><rect x="252" y="142" width="16" height="56" fill="#f7ecd2"/><path d="M260 147V193" stroke="${INK}" stroke-width="4" stroke-dasharray="5 3.500"/></g>
    
    ${tag(88, 22, 'ちどうせつ', null, null, 13)}${tag(112, 122, 'もときよしなが')}${tag(236, 126, 'でしの しづきただお')}${lb(T(238, 247, '「れきしょうしんしょ」', 12.5), T(238, 264, '1798〜1802ねん', 12))}`);

  // ---------- シリウス ----------
  {
    const O = [[176, 34], [214, 42], [186, 70], [195, 67], [204, 64], [180, 104], [216, 98]];
    add('sth-look', '320 286', 'みてみよう。ふゆの よる、おとなと いっしょに よぞらで いちばん あかるい ほし シリウスを さがす。いま みて いる シリウスの ひかりは、8.6ねん まえに ほしを でた ひかり。くるまの みちや ベランダの てすりの ちかくでは みない', `
      ${grad('sth-look-s', 286, '#141c38', '#465089')}
      ${dots([[22, 30], [60, 22], [130, 24], [252, 20], [300, 44], [40, 150], [120, 158], [286, 96], [262, 72], [146, 66], [18, 100]])}
      <path d="M176 34L186 70L180 104M214 42L204 64L216 98M176 34L214 42M186 70L204 64M180 104L216 98" stroke="#7f8cc0" stroke-width="1.200" fill="none"/>${O.map(([x, y], i) => spark(x, y, i > 1 && i < 5 ? 4.5 : 6.5, i === 0 ? '#f0a66a' : PALE, 0)).join('')}
      <path d="M96 106L212 176" stroke="${GOLD}" stroke-width="2.600" stroke-dasharray="7 5"/><path d="M222 182L208.500 180L214 171Z" fill="${GOLD}"/>
      ${spark(80, 96, 24, '#dfeaff')}<circle cx="80" cy="96" r="4" fill="${WHITE}"/>
      <path d="M0 212L30 190L46 204L70 182L98 208L320 200V240H0Z" fill="#2c3a5c"/><path d="M0 222Q120 204 320 218V286H0Z" fill="#dfe8f2"/><path d="M0 234Q170 218 320 232V286H0Z" fill="#c3d2e4"/>
      ${side(240, 230, 1.45, -1, '#c9634e', { hair: '#6b4a35', tilt: 16, hand: [10, -26], ex: '<path d="M-4 -23.500H4V-20.500H-4Z" fill="#e5b844"/>', hex: '<path d="M7 -36.500C5 -44 -9 -43 -9.400 -32Q-2 -33 7 -36.500Z" fill="#e5b844"/><circle cx="-4" cy="-43" r="2.600" fill="#fffdf8"/>' })}${side(276, 232, 2, -1, '#4f7f6a', { tilt: 14, ex: '<path d="M-4 -23.500H4V-20.500H-4Z" fill="#e09d62"/>' })}
      ${tag(80, 58, 'シリウス', null, null, 13)}${box(84, 138, 118, 40, ['8.6ねん かかって', 'とどいた ひかり'])}
      ${caution(247, INK)}`);
  }

  // ---------- まんようしゅう ----------
  add('stw-manyo', '320 268', 'まんようしゅう（8せいき）の うた「きたやまに たなびく くもの あおくもの ほし はなれゆき つきを はなれて」。ほしと つきが、くもから はなれて いく', `
    ${grad('stw-manyo-s', 268, '#1b2440', '#52608f')}${dots([[20, 20], [120, 16], [180, 34], [300, 70], [150, 70], [40, 90], [220, 16]])}
    <path d="M0 160L46 118L84 140L142 92L196 136L240 112L320 156V200H0Z" fill="#3b4c60"/><path d="M142 92L196 136L240 112L320 156V200H170Z" fill="#2f3e52"/>
    <path d="M36 122Q30 108 52 108Q58 92 84 98Q104 80 130 94Q152 82 172 96Q196 90 206 104Q240 100 238 118Q260 124 246 132H52Q28 134 36 122Z" fill="#7f9cc4"/><path d="M36 122Q60 116 88 120T150 114T246 120Q256 126 246 132H52Q28 134 36 122Z" fill="#5f7ca8"/>
    ${spark(64, 52, 13)}${spark(104, 36, 8)}
    <path d="M250 34A23 23 0 1 0 276 66A19 19 0 0 1 250 34Z" fill="#f6ecc6"/>
    <path d="M84 90L75 74M112 80L109 58M200 86L216 74" stroke="${WHITE}" stroke-width="2.400" stroke-dasharray="4 3"/><path d="M71 67L81 72L72 78ZM108 50L114 60H103ZM224 68L219 78L212 70Z" fill="${WHITE}"/>
    <path d="M0 186Q100 166 200 178T320 172V268H0Z" fill="#3c6152"/><path d="M0 206Q160 190 320 200V268H0Z" fill="#2c4c42"/>
    ${who(38, 244, 1.8, { legs: false, top: '#b8503c', hair: '#2f2b28' }, robe('#b8503c', '#9c4031', '<path d="M-7.500 -14Q0 -12.400 7.500 -14V-12Q0 -10.400 -7.500 -12Z" fill="#e5b844"/><path d="M-3.400 -22.700L0 -17L3.400 -22.700Z" fill="#fffdf8"/>') + '<path d="M-6 -38H6L4.500 -44Q0 -46.500 -4.500 -44Z" fill="#2f2b28"/>')}
    <rect x="78" y="160" width="230" height="92" fill="#ecd9ac"/><rect x="70" y="155" width="9" height="102" rx="4" fill="#8a6040"/><rect x="306" y="155" width="9" height="102" rx="4" fill="#8a6040"/>
    ${lb(T(192, 181, 'きたやまに たなびく くもの', 13), T(192, 201, 'あおくもの ほし はなれゆき', 13), T(192, 221, 'つきを はなれて', 13), T(192, 243, 'まんようしゅう（8せいき）', 11.5, '#8a5a30'))}
    ${ltag(30, 34, 'ほし', 60, 50)}${ltag(288, 26, 'つき', 254, 62)}${ltag(286, 104, 'くも', 234, 112)}`);

  // ---------- じしょの「ほし」 ----------
  add('stw-meaning', '320 278', 'じしょでは「ほし」は、ふつう、たいようと ちきゅうと つきを のぞいた こうせい・わくせい・すいせい・せいだん、あるいは せいざを いう', `
    <rect width="320" height="278" fill="#b98f63"/><path d="M0 60H320M0 140H320M0 220H320" stroke="#a67d52" stroke-width="2"/>
    <path d="M10 26H310V244H10Z" fill="#2a2924" opacity=".18" transform="translate(4 5)"/><rect x="8" y="20" width="304" height="226" rx="6" fill="#a8483a"/>
    <path d="M14 22Q110 8 206 22V236Q110 224 14 238Z" fill="#f7efd9"/><path d="M206 22Q256 10 306 22V238Q256 226 206 236Z" fill="#efe3c4"/><path d="M196 21L206 22V236L196 235Z" fill="#d9caa4"/><path d="M206 22L216 20V235L206 236Z" fill="#d5c59c"/>
    <path d="M24 46Q110 34 194 45V222Q110 212 24 224Z" fill="#232c50"/>${dots([[40, 60], [104, 56], [178, 64], [108, 104], [36, 130], [184, 140], [106, 190], [34, 204]])}
    ${spark(64, 74, 15)}
    ${ball(150, 74, 12, '#f0b884', '#d0905c')}<path d="M139 71Q150 75 161 70M139 79Q150 82 160 78" stroke="#b9774a" stroke-width="2" fill="none"/>
    <path d="M48 134Q70 116 92 116Q76 126 56 140Z" fill="#a9d3e8" opacity=".7"/><circle cx="51" cy="138" r="6" fill="#e6f3f8"/>
    <circle cx="150" cy="128" r="19" fill="#8fa3e0" opacity=".25"/>${dots([[150, 128], [143, 122], [156, 121], [146, 134], [158, 131], [139, 130], [151, 114], [162, 124], [152, 140]], '#dfeaff', 4)}
    <path d="M74 178L90 172L104 180L118 176L122 194L146 192L142 176L118 176" stroke="#a9b4dc" stroke-width="1.400" fill="none"/>${dots([[74, 178], [90, 172], [104, 180], [118, 176], [122, 194], [146, 192], [142, 176]], GOLD, 5)}
    ${sunny(258, 62, 15)}${earth(258, 124, 14)}${ball(258, 180, 12, '#e6e0cc', '#c3bba2')}<circle cx="262" cy="183" r="2.600" fill="#b0a78c"/><circle cx="254" cy="185" r="1.800" fill="#b0a78c"/>
    ${lb(T(110, 34, '「ほし」', 15, INK, 'middle', 700), T(64, 104, 'こうせい', 12, PALE), T(150, 101, 'わくせい', 12, PALE), T(66, 160, 'すいせい', 12, PALE), T(150, 161, 'せいだん', 12, PALE), T(110, 210, 'せいざ', 12, PALE), T(258, 98, 'たいよう', 12), T(258, 155, 'ちきゅう', 12), T(258, 207, 'つき', 12))}${tag(252, 259, 'ふつうは いれない')}`);

  // ---------- かんじの ほし ----------
  add('stw-kanji', '320 222', 'かんじの「星」の おと（セイ）を あらわす ぶぶんは「生」。もとの ただしい かたちは「晶」を ふくみ、「晶」は ほしの ひかりの かたち（「じつう」より）', `
    <rect width="320" height="222" fill="#a9805a"/><path d="M0 40H320M0 188H320" stroke="#96704c" stroke-width="2"/><path d="M8 54H312V178H8Z" fill="#7d5c3e"/><path d="M12 54H308V172H12Z" fill="#c9634e"/>
    ${[[18, 80, '#232c50'], [118, 80, '#f7efd9'], [222, 80, '#f7efd9']].map(([x, w, c]) => `<rect x="${x + 3}" y="67" width="${w}" height="96" fill="#2a2924" opacity=".2"/><rect x="${x}" y="62" width="${w}" height="96" fill="${c}"/>`).join('')}
    ${spark(58, 82, 24, '#7d6f4c')}${spark(39, 116, 20, '#7d6f4c')}${spark(77, 116, 20, '#7d6f4c')}
    ${lb(T(58, 125, '晶', 58, '#fff6d6', 'middle', 700), T(158, 125, '生', 58, INK, 'middle', 700), T(262, 126, '星', 62, INK, 'middle', 700), T(108, 116, '＋', 20, WHITE, 'middle', 700), T(58, 150, 'ほしの ひかり', 11.5, PALE), T(158, 150, 'セイの おと', 12), T(262, 150, 'ほし', 13))}
    ${arrow(220, 110, 90, 17, WHITE, 6)}
    <g transform="rotate(8 230 28)"><rect x="176" y="24" width="112" height="8" rx="4" fill="#8a5a3a"/><rect x="176" y="24" width="112" height="3" rx="1.500" fill="#b98560"/><path d="M176 23H164Q152 24 142 30Q154 34 164 33H176Z" fill="#f0e6d2"/><path d="M156 26Q148 27 142 30Q150 33 156 32.500Z" fill="${INK}"/></g><rect x="24" y="14" width="66" height="30" rx="5" fill="#3a3f48"/><rect x="30" y="19" width="54" height="20" rx="4" fill="#1f2229"/><path d="M34 24Q50 20 66 23" stroke="#6b7480" stroke-width="2" fill="none"/>
    ${lb(T(160, 210, '「じつう」の せつめい', 12.5, WHITE))}`);

  // ---------- こうせい ----------
  {
    const S = [[36, 60], [78, 78], [118, 48], [60, 124], [112, 132]];
    add('stw-kousei', '320 262', '「こうせい」は、みかけの いちや あかるさが ほとんど かわらない ことから、つきや わくせいと くべつして なづけられた。でも ほんとうは こうせいも すこしずつ うごいて いる（こゆううんどう）', `
      ${night('stw-kousei-s', 262)}${dots([[10, 40], [158, 12], [20, 100], [152, 100], [196, 18], [304, 20], [170, 154], [300, 178]])}
      <path d="M36 60L78 78L118 48M78 78L60 124M78 78L112 132" stroke="#a9b4dc" stroke-width="1.500" stroke-dasharray="4 3" fill="none"/>${S.map(([x, y]) => spark(x, y, 10)).join('')}
      <path d="M122 44L134 35" stroke="#f0a66a" stroke-width="3" stroke-linecap="round"/><path d="M141 29.500L129 31L136 40Z" fill="#f0a66a"/>
      <path d="M178 170Q206 128 232 142Q250 154 238 164Q222 168 228 148Q240 126 280 124" stroke="#f0b884" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M291 122L279 117L281 130Z" fill="#f0b884"/>${ball(178, 172, 7, '#f0b884', '#d0905c')}
      <path d="M0 212Q110 192 200 208T320 202V262H0Z" fill="#3c6152"/><path d="M0 226Q160 212 320 222V262H0Z" fill="#2c4c42"/>
      ${ball(200, 98, 12, '#f6ecc6', '#dccf9e')}<path d="M218 94Q238 88 256 90" stroke="#f6ecc6" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M268 92L257 84L256 97Z" fill="#f6ecc6"/>
      ${side(40, 226, 1.4, 1, '#c9634e', { hair: '#6b4a35', tilt: 14 })}
      ${lb(T(240, 48, '恒星', 32, GOLD, 'middle', 700), T(240, 70, 'つね（いつも）の ほし', 12, PALE))}
      ${tag(180, 122, 'つき')}${tag(196, 192, 'わくせい')}${lb(T(86, 21, 'ほんとうは すこし うごく', 12, '#ffc995'))}
      ${lb(T(160, 251, 'ほしの ならびは、ほとんど かわらない', 12.5, PALE))}`);
  }
})();
