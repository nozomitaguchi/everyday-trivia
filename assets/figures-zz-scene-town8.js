// 場面の図：まちの のこり その8（すべりだい・すなば・ポスト・てつぼうの 各話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  // 横をむいた子（town2 と同じ部品）
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false } = o;
    const leg = (l, c) => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF, bottom)}${leg(legN, bottom)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/><g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${arm(armN)}</g>`;
  };
  const park = (h, y) => `${bg(h, '#dcebee')}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;

  const pave = (y, h, a = '#d9c08f', b = '#c4a873') => `<path d="M0 ${y}Q160 ${y - 10} 320 ${y}V${h}H0Z" fill="${a}"/><path d="M0 ${h - 40}Q160 ${h - 48} 320 ${h - 40}V${h}H0Z" fill="${b}"/>`;
  // ことばの たしざん：a ＋ b → c
  const eq = (y, a, b, c, xs) => `${tag(xs[0], y, a, null, null, 14)}${T(xs[1], y + 6, '＋', 17, INK, 'middle', 700)}${tag(xs[2], y, b, null, null, 14)}${next(xs[3], y)}${tag(xs[4], y, c, null, null, 15)}`;
  // すなばの わく（上から ななめに 見た形）
  const box = (y, h) => `<path d="M52 ${y + 4}H268L316 ${y + h - 8}V${y + h + 6}H4V${y + h - 8}Z" fill="#8a9293"/><path d="M52 ${y}H268L316 ${y + h - 12}V${y + h - 4}H4V${y + h - 12}Z" fill="#cfd5d3"/><path d="M59 ${y + 9}H261L302 ${y + h - 14}H18Z" fill="#b89a63"/><path d="M58 ${y + 15}H262L302 ${y + h - 14}H18Z" fill="#e3cd97"/>`;
  const env = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-11" y="-7.500" width="22" height="15" rx="1" fill="${WHITE}"/><path d="M-10 -6.500L0 1.500L10 -6.500" stroke="#c9bda4" stroke-width="1.500" fill="none"/></g>`;
  const yubin = (x, y, s, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-6 -6H6M-6 -1H6M0 -1V7" stroke="${c}" stroke-width="2.600" fill="none"/>`;
  // いまの 四角い ポスト。(x, y) は あしの下
  const post = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(2, 1, 32, 5)}<path d="M-10 -20H10V0H-10Z" fill="#8d9ca4"/><path d="M3 -20H10V0H3Z" fill="#6f7f88"/><path d="M-28 -84Q-28 -96 -16 -96H18Q28 -96 28 -84V-16H-28Z" fill="#cb4436"/><path d="M18 -96Q28 -96 28 -84V-16H18Z" fill="#a33428"/><path d="M-28 -84Q-28 -96 -16 -96H18Q22 -96 22 -91H-14Q-22 -91 -23 -84Z" fill="#dc7060"/><rect x="-23" y="-84" width="18" height="5" rx="1.500" fill="#3a1f1b"/><rect x="-2" y="-84" width="18" height="5" rx="1.500" fill="#3a1f1b"/><rect x="-21" y="-72" width="34" height="13" rx="1.500" fill="${WHITE}"/><path d="M-17 -67.500h22M-17 -63.500h15" stroke="#b7ab94" stroke-width="1.600"/><rect x="-22" y="-53" width="36" height="31" rx="2" fill="#d85a49"/>${yubin(-4, -38, 1.2)}</g>`;

  // ---------- すべりだいの ことば ----------
  {
    const ch = 'M206 74C160 84 128 150 84 176Q72 182 44 181';
    add('slide-words', '320 270', '「すべりだい」は「すべる」と「だい」を あわせた ことば', `
      ${park(270, 146)}${cloud(48, 36, 0.8)}${cloud(150, 24, 0.55)}${tree(24, 160, 1.1)}${tree(300, 156, 1.1)}
      <path d="M6 208Q50 188 170 188T316 206Q280 226 160 226T6 208Z" fill="#d9c08f"/>
      ${shadow(230, 204, 60, 6)}${shadow(62, 202, 36, 5)}
      <path d="M264 206L240 76M282 206L252 76" stroke="#3f6f94" stroke-width="5" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${245 + i * 3.700} ${98 + i * 19}h${11 + i * 1}" stroke="#7fa9c9" stroke-width="4.500" stroke-linecap="round"/>`).join('')}
      <path d="M208 78V204M242 78V204" stroke="#5a8bb0" stroke-width="8" stroke-linecap="round"/><path d="M210.500 78V204M244.500 78V204" stroke="#3f6f94" stroke-width="3"/><path d="M212 124L238 166M238 124L212 166" stroke="#5a8bb0" stroke-width="3.500"/>
      <path d="M100 166V204M54 184V204" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/>
      <path d="M208 74V34Q208 29 213 29H237Q242 29 242 34V74M208 50H242" stroke="#5a8bb0" stroke-width="4.500" fill="none"/>
      <path d="${ch}" transform="translate(-5 -9)" stroke="#a84c39" stroke-width="9" fill="none" stroke-linecap="round"/>
      ${kid(139, 126, 1.45, { flip: -1, rot: -4, top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35', legN: [[1, 1], [9, 8], [17, 16]], legF: [[1, 0], [10, 7], [18, 14]], toe: 10, armF: [[1, -14], [8, -20], [13, -28]], armN: [[0, -14], [-7, -20], [-11, -27]], happy: true })}
      <path d="${ch}" stroke="#d98472" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(1 2)"/><path d="${ch}" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(3 7)"/>
      <rect x="201" y="74" width="54" height="9" rx="2" fill="#e5b844"/><rect x="201" y="79.500" width="54" height="3.500" rx="1" fill="#c4972c"/>
      <path d="M94 92Q80 118 52 138" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M42 145L48 130L59 142Z" fill="${WHITE}" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"/>
      ${tag(60, 82, 'すべる', null, null, 14)}${tag(286, 98, 'だい', 249, 79, 14)}
      ${eq(246, 'すべる', 'だい', 'すべりだい', [42, 86, 124, 158, 228])}`);
  }

  // ---------- すなの つぶ ----------
  {
    const g = (x, y, r, s, k) => { const [a, b, c] = { q: ['#d3e6ea', '#f3fafa', '#a9c8d0'], w: ['#fbf8ef', '#fffdf8', '#d8d0bd'], k: ['#45413d', '#6d6761', '#2b2826'], p: ['#dfa88f', '#efc7b3', '#bd8268'], y: ['#d6b877', '#ead39c', '#b08f50'] }[k]; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 0L-6 -12L10 -10L14 3L4 12L-11 8Z" fill="${a}"/><path d="M-14 0L-6 -12L10 -10L-1 -3Z" fill="${b}"/><path d="M14 3L4 12L-11 8L-1 -3Z" fill="${c}"/>${k === 'q' ? `<path d="M-1 -3L4 12M-7 -5L-3 -9" stroke="#fff" stroke-width="1.600" opacity=".9"/>` : ''}</g>`; };
    const dots = (n, x0, y0, w, h) => [...Array(n)].map((_, i) => `<circle cx="${x0 + (i * 53) % w}" cy="${y0 + (i * 37) % h}" r="${1 + i % 3 * 0.3}" fill="${['#b08f50', '#fff8e4', '#6d6250', '#c9907a'][i % 4]}"/>`).join('');
    const G = [[182, 62, 10, 1.05, 'q'], [215, 48, 60, 0.95, 'y'], [248, 62, 30, 1.05, 'w'], [160, 92, 80, 0.95, 'p'], [196, 92, 150, 1.15, 'w'], [233, 90, 200, 0.95, 'k'], [264, 94, 250, 1.05, 'q'], [153, 124, 20, 0.9, 'y'], [183, 128, 100, 1.1, 'q'], [218, 124, 0, 1.2, 'q'], [253, 126, 140, 1.05, 'p'], [170, 158, 40, 0.95, 'w'], [202, 160, 170, 1, 'k'], [236, 158, 75, 1.05, 'y'], [264, 152, 10, 0.7, 'w'], [216, 184, 30, 0.8, 'p'], [188, 182, 90, 0.6, 'q'], [150, 68, 0, 0.6, 'w'], [280, 118, 50, 0.6, 'k']];
    add('sandbox-sand', '320 270', 'すなを おおきく みると、すきとおった つぶ、しろい つぶ、くろい つぶ など いろいろな つぶが まざって いる', `
      ${park(270, 40)}${tree(110, 54, 0.8)}
      <path d="M0 78H320V88H0Z" fill="#e6e9e6"/><path d="M0 86H320V96H0Z" fill="#a4acac"/><path d="M0 96H320V270H0Z" fill="#e3cd97"/><path d="M0 96H320V103H0Z" fill="#b89a63"/><path d="M0 214Q90 194 190 212T320 206V270H0Z" fill="#d6ba80"/>
      ${dots(46, 6, 110, 312, 128)}
      ${shadow(222, 224, 70, 9)}
      <path d="M272 172L312 214" stroke="#7a5a42" stroke-width="15" stroke-linecap="round"/><path d="M270 169L309 210" stroke="#a97b55" stroke-width="5" stroke-linecap="round"/>
      <circle cx="214" cy="116" r="85" fill="#5d6c75"/><circle cx="212.500" cy="114.500" r="83" fill="#8d9ca4"/><clipPath id="sandbox-sand-l"><circle cx="214" cy="116" r="77"/></clipPath><g clip-path="url(#sandbox-sand-l)"><circle cx="214" cy="116" r="77" fill="#c2a468"/>${G.map(a => g(...a)).join('')}</g>
      <path d="M150 92Q160 60 190 48" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M322 196Q300 184 288 190Q280 196 290 201L296 204Q284 206 290 214Q284 220 294 224Q300 236 322 236Z" fill="#f3cfae"/><path d="M296 204Q302 206 308 205M290 214Q300 216 306 214M294 224Q302 224 306 222" stroke="#e0b08a" stroke-width="1.800" fill="none" stroke-linecap="round"/>
      ${tag(61, 128, 'すきとおった つぶ', 178, 126, 12)}${tag(52, 62, 'しろい つぶ', 192, 88, 12)}${tag(52, 180, 'くろい つぶ', 198, 161, 12)}
      ${T(160, 256, 'いろいろな つぶが まざって いる', 14)}`);
  }

  // ---------- すなの しろ ----------
  {
    const A = '#b98f55', L = '#cfa96f', D = '#96703c';
    const tower = (x, y, w, h) => `<path d="M${x - w} ${y}L${x - w + 3} ${y - h}H${x + w - 3}L${x + w} ${y}Q${x} ${y + 6} ${x - w} ${y}Z" fill="${A}"/><path d="M${x - w} ${y}L${x - w + 3} ${y - h}H${x - w * 0.4}V${y + 2}Z" fill="${L}"/><path d="M${x + w * 0.45} ${y + 2}V${y - h}H${x + w - 3}L${x + w} ${y}Z" fill="${D}"/>${[0, 1, 2].map(i => `<rect x="${(x - w + 2 + i * (w * 2 - 4) * 0.37).toFixed(1)}" y="${y - h - 6}" width="${((w * 2 - 4) * 0.26).toFixed(1)}" height="8" fill="${[L, A, D][i]}"/>`).join('')}`;
    add('sandbox-castle', '320 270', 'しめった すなで つくった すなの しろ。かわいた すなでは この かたちは つくれない', `
      ${park(270, 78)}${cloud(66, 30, 0.8)}${tree(28, 92, 1)}${tree(290, 90, 1.1)}
      ${box(96, 132)}
      ${shadow(78, 196, 50, 8, 0.1)}<path d="M28 196Q60 186 78 162Q96 186 130 196Q78 206 28 196Z" fill="#f0dfb2"/><path d="M78 162Q96 186 130 196Q108 200 88 200Q90 180 78 162Z" fill="#d2b67c"/>
      <path d="M70 138L64 152M78 134V150M86 138L91 152" stroke="#f0dfb2" stroke-width="2.600" stroke-dasharray="2 3.500" stroke-linecap="round"/>
      <g transform="translate(86 118) rotate(148)"><ellipse cx="0" cy="-14" rx="15" ry="4.500" fill="#e3cd97"/><path d="M-15 -14Q0 -6 15 -14L10 15Q0 19 -10 15Z" fill="#c9634e"/><path d="M-15 -14Q-10 -10.500 -5 -10L-3 17Q-7 17 -10 15Z" fill="#a84c39"/><path d="M-14 -4Q0 3 13.500 -4L12.500 2Q0 9 -13 2Z" fill="#fffdf8" opacity=".75"/></g>
      ${shadow(214, 200, 74, 9)}<path d="M146 202Q152 190 170 190H258Q276 190 284 202Q214 214 146 202Z" fill="${A}"/>
      ${tower(214, 178, 25, 72)}${tower(178, 198, 21, 46)}${tower(250, 198, 21, 46)}<path d="M194 200V176H234V200Q214 205 194 200Z" fill="${A}"/><path d="M205 203V188A9 9 0 0 1 223 188V203Z" fill="#6d5029"/><path d="M209 140V131A5 5 0 0 1 219 131V140Z" fill="#6d5029"/>
      <path d="M214 102V72" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/><path d="M215 72L236 79L215 87Z" fill="#c9634e"/>
      ${tag(76, 218, 'かわいた すな', 70, 184)}${tag(234, 218, 'しめった すな', 250, 184)}
      ${T(160, 257, 'しめった すなで しろが たつ', 14)}`);
  }

  // ---------- よるの シート ----------
  add('sandbox-hygiene', '320 262', 'よるの あいだ、すなばに あおい シートを かけて ある', `
    ${bg(262, '#33476a')}<rect width="320" height="60" fill="#2a3c5c"/><circle cx="262" cy="40" r="26" fill="#f2e2a8" opacity=".18"/><circle cx="262" cy="40" r="17" fill="#f4e6b4"/><circle cx="256" cy="35" r="3.500" fill="#dccb92"/><circle cx="267" cy="45" r="2.500" fill="#dccb92"/>
    ${[[40, 30], [84, 52], [116, 22], [184, 30], [214, 18], [14, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#f4e6b4"/>`).join('')}
    <path d="M0 112Q80 92 170 106T320 100V262H0Z" fill="#46675f"/><path d="M0 132Q100 118 200 128T320 124V262H0Z" fill="#3c5b54"/>${tree(28, 126, 1.4, '#355a50')}${tree(296, 120, 1.2, '#355a50')}
    <path d="M196 116V64M224 116V64M196 68H224M196 82h28M196 96h28" stroke="#5b7796" stroke-width="4" stroke-linecap="round"/><path d="M224 70Q240 74 250 96T274 112" stroke="#8b5a58" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${shadow(160, 216, 146, 8, 0.25)}
    <path d="M56 138H254L300 200V214H12V200Z" fill="#7d8896"/><path d="M12 200H300V214H12Z" fill="#646f7e"/>
    <path d="M60 134Q108 126 158 133T250 134L292 192Q290 204 280 199Q268 206 252 200Q226 208 200 200Q170 208 144 200Q114 208 88 200Q62 207 44 200Q24 206 20 192Z" fill="#4f83b8"/>
    <path d="M60 134Q108 126 158 133T250 134L258 145Q200 138 158 146T52 145Z" fill="#79a7d2"/><path d="M20 192Q90 184 156 192T292 192Q290 204 280 199Q268 206 252 200Q226 208 200 200Q170 208 144 200Q114 208 88 200Q62 207 44 200Q24 206 20 192Z" fill="#386793"/>
    <path d="M98 150Q92 170 82 188M160 150Q164 168 162 188M216 146Q228 168 240 188" stroke="#3f709f" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[62, 137], [248, 137], [34, 190], [280, 190], [158, 192]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 2}" rx="9" ry="4" fill="#4d5561"/><ellipse cx="${x - 1}" cy="${y - 1}" rx="8" ry="5" fill="#a2abb3"/>`).join('')}
    <g transform="translate(294 236)">${shadow(0, 1, 16, 3, 0.3)}<path d="M12 -2Q22 -6 18 -18" stroke="#b98254" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M-10 0Q-12 -20 -2 -24Q12 -20 13 0Z" fill="#c99265"/><path d="M-9 0h7v-8h-6z" fill="#e8c9a4"/><path d="M-15 -30L-14 -43L-7 -37H1L8 -43L9 -30Q8 -20 -3 -20T-15 -30Z" fill="#c99265"/><circle cx="-8" cy="-30" r="1.700" fill="#2a2924"/><circle cx="2" cy="-30" r="1.700" fill="#2a2924"/><path d="M-4.500 -26.500h3l-1.500 1.600z" fill="#e59f9b"/></g>
    ${tag(120, 104, 'あおい シート', 126, 162)}${tag(150, 44, 'よる')}
    ${T(142, 246, 'すなばに シートを かける', 14, '#fdf6e3')}`);

  // ---------- すなばの れきし ----------
  {
    const win = (x, y) => `<rect x="${x}" y="${y}" width="16" height="26" fill="#e8dcc4"/><rect x="${x + 2.500}" y="${y + 2.500}" width="11" height="21" fill="#7f97a2"/><path d="M${x + 2} ${y + 13}h12" stroke="#e8dcc4" stroke-width="2"/>`;
    add('sandbox-history', '320 280', 'むかしの アメリカの すなの やま。こどもたちが すなを ほって あそび、おとなが みまもる', `
      ${bg(280, '#ead9bb')}${cloud(258, 30, 0.8, '#f8eed8')}
      <path d="M0 150V24H112V150Z" fill="#b5705a"/><path d="M112 24L126 36V150H112Z" fill="#94573f"/><path d="M0 20H116V28H0Z" fill="#d8b48f"/><path d="M126 150V62H214V150Z" fill="#c48a6c"/><path d="M122 58H218V65H122Z" fill="#dcc09a"/><path d="M214 150V84H320V150Z" fill="#a9765f"/><path d="M210 80H320V87H210Z" fill="#d8b48f"/>
      <path d="M0 48h112M0 76h112M0 104h112M126 88h88M126 114h88M214 106h106M214 128h106" stroke="#fff" stroke-width="1" opacity=".16"/>
      ${[[12, 36], [42, 36], [72, 36], [138, 72], [164, 72], [190, 72], [228, 94], [262, 94], [294, 94]].map(a => win(...a)).join('')}
      <path d="M0 130H320V156H0Z" fill="#9a7a57"/><path d="${[...Array(23)].map((_, i) => `M${i * 14 + 6} 130V156`).join('')}" stroke="#7d6043" stroke-width="1.500"/><path d="M0 128H320V133H0Z" fill="#b8956c"/>
      <path d="M0 156H320V280H0Z" fill="#c2a67c"/><path d="M0 236Q160 222 320 236V280H0Z" fill="#ad9067"/>
      ${shadow(136, 218, 122, 12)}<path d="M18 218Q62 204 90 160Q118 124 148 128T206 176Q226 206 254 218Q136 234 18 218Z" fill="#e6cc92"/><path d="M148 128Q180 134 206 176Q226 206 254 218Q220 224 176 225Q196 176 148 128Z" fill="#cba968"/><path d="M90 160Q118 124 148 128Q120 142 108 170T52 212Q70 192 90 160Z" fill="#f2dfb2"/>
      <ellipse cx="116" cy="208" rx="15" ry="6" fill="#a98448"/><path d="M130 210Q137 198 146 211Z" fill="#dfc284"/>
      ${kid(74, 184, 1.45, { top: '#6a98bd', bottom: '#6b5a4c', rot: 16, legN: [[1, 0], [10, 1], [8, 13]], legF: [[0, 0], [8, 3], [3, 14]], armN: [[2, -13], [11, -9], [19, -5]], armF: [[2, -13], [12, -12], [22, -10]], happy: true })}
      <path d="M96 174L112 202" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><path d="M107 198L115 194L121 206L114 211Z" fill="#7d8b92"/>
      ${kid(184, 186, 1.4, { flip: -1, top: '#c9634e', bottom: '#8a7a69', long: true, hair: '#8a5f3c', rot: 14, legN: [[1, 0], [10, 1], [8, 13]], legF: [[0, 0], [8, 3], [3, 14]], armN: [[2, -13], [11, -8], [19, -3]], armF: [[2, -13], [11, -12], [21, -7]], happy: true })}
      ${kid(142, 112, 1.2, { top: '#e5b844', bottom: '#5f7a68', rot: 6, legN: [[1, 0], [10, 0], [9, 11]], legF: [[0, 0], [8, 2], [4, 13]], armN: [[1, -13], [9, -19], [13, -27]], armF: [[1, -13], [-6, -18], [-9, -26]], happy: true })}
      <g transform="translate(284 230)">${shadow(0, 0, 24, 4)}<path d="M-9 -50H9L20 -2Q0 5 -20 -2Z" fill="#6d6796"/><path d="M3 -50H9L20 -2Q14 1 8 2Z" fill="#544f78"/><path d="M-7 -44H6L9 -8Q0 -4 -11 -8Z" fill="#f4ead6"/><path d="M-9 -50Q-11 -68 0 -69Q11 -68 9 -50Z" fill="#7d77a8"/><path d="M-8 -64Q-16 -56 -9 -47L-2 -46M8 -64Q16 -56 9 -47L2 -46" stroke="#6d6796" stroke-width="5.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-46" r="3.200" fill="#f3cfae"/><circle cx="0" cy="-94" r="6" fill="#6b4a35"/><circle cy="-80" r="11.500" fill="#f3cfae"/><path d="M-12 -80Q-13 -93 0 -93T12 -80Q8 -88 0 -88T-12 -80Z" fill="#6b4a35"/><circle cx="-6" cy="-79" r="1.400" fill="${INK}"/><circle cx="2" cy="-79" r="1.400" fill="${INK}"/><circle cx="-8" cy="-75" r="2" fill="#e3aab2"/><circle cx="5" cy="-75" r="2" fill="#e3aab2"/><path d="M-4.500 -74.500Q-2 -72.500 .5 -74.500" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>
      ${tag(66, 14, 'むかしの アメリカ')}${tag(263, 120, 'みまもる おとな', null, null, 12)}${tag(50, 116, 'ほって あそぶ', 72, 142, 12)}
      ${T(160, 262, 'すなの やまで あそぶ', 14)}`);
  }

  // ---------- すなばの ことば ----------
  add('sandbox-words', '320 270', '「すなば」は「すな」と「ば（ばしょ）」を あわせた ことば', `
    ${park(270, 70)}${cloud(280, 26, 0.7)}${cloud(40, 24, 0.6)}${tree(22, 88, 1.1)}${tree(300, 90, 1.1)}
    ${box(98, 116)}
    <path d="M40 188Q130 170 210 186T294 190L302 200H18Z" fill="#d6ba80"/>
    ${[[80, 128], [140, 124], [250, 130], [230, 180], [120, 190], [262, 160], [60, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#b89a63"/>`).join('')}
    ${shadow(98, 186, 40, 6)}<path d="M54 186Q78 176 92 154Q100 142 110 154Q124 176 144 186Q98 196 54 186Z" fill="#cfab6a"/><path d="M103 148Q124 176 144 186Q124 191 106 191Q114 168 103 148Z" fill="#b38f52"/><path d="M103 148Q88 160 82 176Q94 164 103 148Z" fill="#e6cc92"/>
    ${shadow(206, 158, 24, 6, 0.2)}<path d="M206 156C190 128 178 112 178 92A28 28 0 0 1 234 92C234 112 222 128 206 156Z" fill="#c9634e"/><path d="M206 156C218 128 220 112 220 92A28 28 0 0 0 206 64A28 28 0 0 1 234 92C234 112 222 128 206 156Z" fill="#a84c39"/><circle cx="206" cy="92" r="12" fill="${WHITE}"/><path d="M186 84Q190 72 200 70" stroke="#e39a89" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${tag(66, 116, 'すな', 98, 164, 14)}${tag(266, 118, 'ばしょ', 206, 156, 14)}
    ${eq(244, 'すな', 'ば（ばしょ）', 'すなば', [34, 72, 146, 214, 264])}`);
  // === PART2 ===

  // ---------- てがみの たび ----------
  {
    // ゆうびんばんごうの わくが 7つ ある てがみ（正面）
    const letter = (x, y, s, c = '#d8d0bd') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-14" width="44" height="28" rx="1.500" fill="${WHITE}"/><path d="M-22 11H22V14H-22Z" fill="#d8d0bd"/><path d="M-19 -10h4v5h-4zM-13.500 -10h4v5h-4zM-8 -10h4v5h-4zM-2.500 -10h4v5h-4zM3 -10h4v5h-4zM8.500 -10h4v5h-4zM14 -10h4v5h-4z" fill="none" stroke="#c9634e" stroke-width="1"/><path d="M-15 0h26M-15 5h18" stroke="${c}" stroke-width="2"/></g>`;
    const roomIn = (x, y, w, h) => `<path d="M${x - 6} ${y - 14}H${x + w + 6}V${y}H${x - 6}Z" fill="#c9634e"/><path d="M${x - 6} ${y - 4}H${x + w + 6}V${y}H${x - 6}Z" fill="#a84c39"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f3e6d6"/><rect x="${x}" y="${y}" width="${w}" height="6" fill="#dcc9ae"/><rect x="${x}" y="${y + h - 10}" width="${w}" height="10" fill="#b7ab94"/>`;
    const belt = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.500" fill="#4a565d"/><rect x="${x + 2}" y="${y}" width="${w - 4}" height="2.500" rx="1" fill="#8d9ca4"/><path d="M${x + 12} ${y + 9}v16M${x + w - 12} ${y + 9}v16" stroke="#6f7f88" stroke-width="5"/>`;
    add('post-letter-journey', '320 340', 'ポストに いれた てがみは、ゆうびんきょくの きかいで よまれて、くばる じゅんに ならんで とどく', `
      ${bg(340, '#dcebee')}${cloud(40, 46, 0.7)}
      <path d="M0 150H320V188H0Z" fill="#e5dac4"/><path d="M0 184H320V190H0Z" fill="#b7ab94"/><path d="M0 190H320V214H0Z" fill="#cfe0dd"/><path d="M0 296H320V340H0Z" fill="#c9b993"/><path d="M0 292H320V298H0Z" fill="#a9c79a"/>
      ${post(42, 176, 0.96)}${env(24, 96, -20, 0.95)}
      ${roomIn(110, 58, 196, 116)}
      ${belt(120, 142, 176)}
      <rect x="180" y="82" width="58" height="30" rx="4" fill="#6a98bd"/><path d="M226 82H234Q238 82 238 86V108Q238 112 234 112H226Z" fill="#4f7fa8"/><rect x="186" y="88" width="24" height="12" rx="2" fill="#2f3f4d"/><path d="M190 94h6l3 -3l3 5l2 -2h3" stroke="#a9d8c0" stroke-width="1.600" fill="none"/><circle cx="219" cy="94" r="3" fill="#e5b844"/><path d="M198 112H220V117H198Z" fill="#2f3f4d"/><path d="M230 112V142H236V112Z" fill="#4f7fa8"/>
      <path d="M201 117H217L232 142H186Z" fill="#f2cf6b" opacity=".55"/>
      ${letter(146, 129, 0.88)}${letter(209, 129, 0.88)}${letter(271, 129, 0.88)}
      ${arrow(103, 128, 90, 16, '#c97f3e', 8)}
      ${roomIn(168, 226, 138, 76)}${belt(176, 278, 122)}
      ${[[280, '#6a98bd', 3], [240, '#5f9f7f', 2], [200, '#c9634e', 1]].map(([x, c, n]) => `${letter(x, 266, 0.8)}<g transform="translate(${x} 246)"><path d="M-8 -1L0 -8L8 -1V7H-8Z" fill="${c}"/><path d="M-2 7V1H2V7Z" fill="${WHITE}"/></g>`).join('')}
      ${arrow(292, 210, 180, 14, '#c97f3e', 8)}
      <path d="M10 296V250H62V296Z" fill="#f8efdc"/><path d="M52 250H62V296H52Z" fill="#e3d4b8"/><path d="M2 252L36 224L70 252Z" fill="#5f9f7f"/><path d="M36 224L70 252H60L36 232Z" fill="#46806a"/><rect x="16" y="264" width="14" height="32" fill="#a97b55"/><rect x="36" y="262" width="13" height="12" fill="#a9cfe0"/>
      <path d="M76 300V284" stroke="#8a6449" stroke-width="4"/><path d="M66 273Q66 268 71 268H81Q86 268 86 273V285H66Z" fill="#c9634e"/><path d="M80 268H81Q86 268 86 273V285H80Z" fill="#a84c39"/><path d="M69 274.500h9" stroke="${INK}" stroke-width="2"/>
      ${shadow(114, 304, 16, 3)}${kid(116, 278, 1.2, { flip: -1, top: '#4f7fa8', bottom: '#3f5068', armN: [[1, -13], [9, -10], [18, -11]], happy: true })}<path d="M124.500 246Q125 235.500 114 235.500Q104 236.500 104.500 244.500L100 247Q112 243 124.500 246Z" fill="${WHITE}"/><path d="M104.500 244.500Q114 242 124.500 246" stroke="#c9634e" stroke-width="2" fill="none"/><rect x="117" y="262" width="13" height="16" rx="2.500" fill="#8a5a3c"/><path d="M117 262H130V268H117Z" fill="#a97b55"/>${env(91, 262, 10, 0.85)}
      ${arrow(140, 270, 270, 14, '#c97f3e', 8)}
      ${num(16, 70, '1')}${tag(54, 70, 'ポスト')}${num(122, 51, '2')}${tag(186, 51, 'ゆうびんきょく')}${tag(268, 92, 'よむ')}
      ${num(179, 219, '3')}${tag(236, 219, 'くばる じゅん')}${num(16, 214, '4')}${tag(54, 214, 'とどく')}
      ${T(160, 27, 'てがみは どう とどく？', 15)}${T(160, 326, 'きかいで よんで、くばる じゅんに ならべる', 13)}`);
  }

  // ---------- きって ----------
  {
    const stamp = (x, y, s) => { const w = 23, h = 29; let d = ''; for (let i = 0; i <= 6; i++) d += `M${(-w + i * w / 3).toFixed(1)} ${-h}v.01M${(-w + i * w / 3).toFixed(1)} ${h}v.01`; for (let i = 1; i < 8; i++) d += `M${-w} ${(-h + i * h / 4).toFixed(1)}v.01M${w} ${(-h + i * h / 4).toFixed(1)}v.01`; return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-23" y="-29" width="46" height="58" fill="#fffdf8"/><path d="${d}" stroke="#efe3c8" stroke-width="4.200" stroke-linecap="round"/><rect x="-17" y="-23" width="34" height="46" fill="#a9cfe0"/><path d="M-17 8Q0 -2 17 6V23H-17Z" fill="#8fb583"/><path d="M0 14V-4" stroke="#46806a" stroke-width="2.600"/><path d="M0 8Q-9 8 -10 0Q-2 0 0 8ZM0 11Q9 10 10 3Q2 3 0 11Z" fill="#5f9f7f"/><path d="M-8 -14Q-4 -10 -3 -14Q0 -20 3 -14Q4 -10 8 -14Q10 -1 0 -1T-8 -14Z" fill="#cb4436"/><path d="M3 -14Q4 -10 8 -14Q10 -1 0 -1Q5 -6 3 -14Z" fill="#a33428"/></g>`; };
    const coin = (x, y, c, d, hole) => `<ellipse cx="${x}" cy="${y + 3}" rx="11" ry="6" fill="${d}"/><ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="${c}"/>${hole ? `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.600" fill="#7d9aa8"/>` : `<ellipse cx="${x}" cy="${y}" rx="7.500" ry="3.800" fill="none" stroke="${d}" stroke-width="1.200"/>`}`;
    add('post-stamp', '320 270', 'きっては、ゆうびんの おかねを さきに はらった しるし', `
      ${bg(270, '#e9dcc4')}<rect y="0" width="320" height="16" fill="#cb4436"/><rect y="13" width="320" height="4" fill="#a33428"/>
      <g transform="translate(8 0)"><rect x="186" y="34" width="118" height="66" rx="2" fill="#c9a27c"/>${[0, 1, 2, 3].map(i => `<rect x="${191 + i * 28}" y="39" width="24" height="26" fill="#a97b55"/><rect x="${191 + i * 28}" y="69" width="24" height="26" fill="#a97b55"/><path d="M${193 + i * 28} ${58 - i % 2 * 5}h20v${7 + i % 2 * 5}h-20zM${193 + i * 28} ${84 + i % 3 * 3}h20v${11 - i % 3 * 3}h-20z" fill="#fbf4e2"/>`).join('')}</g>
      ${person(74, 156, 2.7, { legs: false, top: '#4f7fa8', hair: '#4a3b30', arm: '<path d="M-6 -21L-9.500 -13M6 -21L10.500 -14L8 -9" stroke="#3f6b90" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}
      <path d="M70 92H78L76 112L74 116L72 112Z" fill="#c9634e"/>
      <path d="M0 124H320V270H0Z" fill="#c99f70"/><path d="M0 124H320V131H0Z" fill="#dcb98c"/><path d="M0 226Q160 216 320 226V270H0Z" fill="#b5895a"/><path d="M0 160H320M0 196H320" stroke="#b98d5e" stroke-width="1.500" opacity=".6"/>
      <path d="M30 152H112L122 188H20Z" fill="#4a6675"/><path d="M36 156H106L113 183H29Z" fill="#7d9aa8"/><path d="M20 188H122V194H20Z" fill="#38505d"/>
      <ellipse cx="96" cy="131" rx="6" ry="5" fill="#f3cfae"/>
      ${coin(54, 166, '#c98a5a', '#9a6238')}${coin(80, 162, '#dfe4e6', '#a5b0b5')}${coin(76, 176, '#e2be5c', '#b28f34', true)}
      <path d="M146 158L294 150L302 238L154 246Z" fill="#6d5029" opacity=".25"/><path d="M142 152L290 144L298 230L150 238Z" fill="#fffdf8"/><path d="M149 230L297.500 222L298 230L150 238Z" fill="#e0d6c0"/>
      <path d="M164 186L226 182.500M165 199L238 195M166 212L212 209.500" stroke="#c9bda4" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(-3 264 182)">${stamp(265, 184, 1.02)}</g>
      <path d="M94 144Q160 92 232 138" stroke="#c97f3e" stroke-width="4" stroke-dasharray="8 5" fill="none"/><path d="M243 146L228 143L238 130Z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>
      ${tag(146, 98, 'さきに はらう')}${tag(70, 212, 'ゆうびんの おかね', 66, 171)}${tag(290, 124, 'きって', 268, 164)}
      ${T(160, 258, 'きっては おかねを はらった しるし', 14)}`);
  }

  // ---------- ポストの うつりかわり ----------
  add('post-history', '320 290', 'ポストの うつりかわり。きの はこ、くろい はこ、あかい まるい ポスト、いまの しかくい ポスト', `
    <rect width="80" height="290" fill="#e6d3ae"/><rect x="80" width="80" height="290" fill="#e8dcc0"/><rect x="160" width="80" height="290" fill="#d9e3d6"/><rect x="240" width="80" height="290" fill="#d3e6ec"/>
    <path d="M0 176V108L-4 108L36 78L84 108H80V176Z" fill="#c2a27a"/><path d="M-4 108L36 78L84 108Z" fill="#94754f"/><path d="M8 176V124H30V176ZM36 124H72V152H36Z" fill="#8a6a47"/><path d="M42 124v28M48 124v28M54 124v28M60 124v28M66 124v28" stroke="#d9c3a0" stroke-width="2"/>
    <path d="M80 176V104H160V176Z" fill="#cbb391"/><path d="M80 108L92 86H150L160 108Z" fill="#7d7468"/><path d="M80 108H160V113H80Z" fill="#665e54"/><path d="M88 122h16v22h-16zM136 122h16v22h-16z" fill="#8e8069"/>
    <path d="M160 176V96H240V176Z" fill="#d8b99a"/><path d="M160 96L166 82H240V96Z" fill="#7f97a8"/><path d="M160 112H240V122H160Z" fill="#5f9f7f"/><path d="M160 122l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6v-2h-80z" fill="#fbf4e2"/>
    <path d="M240 176V74H278V98H320V176Z" fill="#a9c4d0"/><path d="M247 82h9v10h-9zM262 82h9v10h-9zM247 100h9v10h-9zM262 100h9v10h-9zM286 106h11v9h-11zM303 106h11v9h-11z" fill="#e4f1f5"/>
    <path d="M0 172H80V230H0Z" fill="#c2a273"/><path d="M80 172H160V230H80Z" fill="#c4ab80"/><path d="M160 172H240V230H160Z" fill="#c9bfa8"/><path d="M240 172H320V230H240Z" fill="#bcc3c2"/><path d="M160 200H240M200 172V200M180 200V230M222 200V230" stroke="#b5a98f" stroke-width="1.500"/><path d="M240 200H320M280 172V200M262 200V230M300 200V230" stroke="#a5aeae" stroke-width="1.500"/>
    <path d="M0 228H320V290H0Z" fill="#7a6650"/><path d="M0 228H320V232H0Z" fill="#927c63"/>
    ${shadow(42, 214, 28, 5)}<path d="M20 212V168M62 212V168" stroke="#7d5c3b" stroke-width="6"/><path d="M22 194H60" stroke="#7d5c3b" stroke-width="4"/><path d="M14 142H62V188H14Z" fill="#c0925f"/><path d="M62 142L70 137V182L62 188Z" fill="#8a6239"/><path d="M14 157H62M14 172H62" stroke="#a67a4a" stroke-width="1.600"/><path d="M8 143L20 131H72L76 137L68 143Z" fill="#a87a49"/><path d="M8 143H68V147H8Z" fill="#7d5c3b"/><rect x="24" y="150" width="28" height="5" rx="1" fill="#4a3420"/>
    ${shadow(122, 214, 24, 5)}<path d="M102 210V134H132V210Z" fill="#45423f"/><path d="M132 134L141 129V205L132 210Z" fill="#282624"/><path d="M98 134L119 117L143 128L134 135Z" fill="#5d5955"/><path d="M98 134H134V139H98Z" fill="#33302e"/><path d="M106 143h3v62h-3z" fill="#6a6560"/><rect x="109" y="148" width="18" height="5" rx="1" fill="#0f0e0d"/><rect x="112" y="162" width="12" height="30" fill="#efe6d2"/><path d="M118 167v20" stroke="#8a8172" stroke-width="2.400" stroke-dasharray="5 3"/>
    ${shadow(202, 214, 27, 5)}<path d="M180 202H222V212H180Z" fill="#6f6a66"/><path d="M210 202H222V212H210Z" fill="#524e4b"/><path d="M182 136H220V204H182Z" fill="#cb4436"/><path d="M208 136H220V204H208Z" fill="#a33428"/><path d="M186 138H191V202H186Z" fill="#e07c6b"/><path d="M178 132Q180 114 201 114T224 132Z" fill="#cb4436"/><path d="M206 114Q222 117 224 132H210Q211 120 206 114Z" fill="#a33428"/><path d="M182 128Q186 118 196 117" stroke="#e9988a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="176" y="130" width="50" height="7" rx="3.500" fill="#b43a2d"/><circle cx="201" cy="113" r="3.500" fill="#b43a2d"/><rect x="190" y="146" width="22" height="5" rx="2" fill="#3a1f1b"/>${yubin(201, 168, 0.95)}<rect x="192" y="181" width="18" height="16" rx="1.500" fill="#d85a49"/>
    ${post(281, 212, 0.94)}
    ${next(77, 162, '#a85f28')}${next(155, 162, '#a85f28')}${next(236, 162, '#a85f28')}
    ${tag(160, 30, 'ポストの うつりかわり', null, null, 13)}
    ${T(41, 251, 'きの', 13, '#fdf3dd')}${T(41, 269, 'はこ', 13, '#fdf3dd')}${T(121, 251, 'くろい', 13, '#fdf3dd')}${T(121, 269, 'はこ', 13, '#fdf3dd')}${T(201, 251, 'あかい', 13, '#fdf3dd')}${T(201, 269, 'まるい', 13, '#fdf3dd')}${T(281, 251, 'いまの', 13, '#fdf3dd')}${T(281, 269, 'しかくい', 13, '#fdf3dd')}`);

  // ---------- ポストの ことば ----------
  add('post-words', '320 270', 'えいごの ポストは「ゆうびん」の こと。にほんでは ゆうびんを いれる はこを ポストと よぶ', `
    <rect width="160" height="270" fill="#e4d5bd"/><path d="M0 0H160V186H0Z" fill="#cfdccb"/>${[10, 34, 126, 150].map(x => `<path d="M${x} 0V178" stroke="#bccdb9" stroke-width="7"/>`).join('')}
    <path d="M36 186V58H124V186Z" fill="#f4ead6"/><path d="M43 186V65H117V186Z" fill="#4f7fa8"/><path d="M108 65H117V186H108Z" fill="#3b6386"/><path d="M51 74H76V104H51ZM82 74H105V104H82Z" fill="#f2dfa4"/><path d="M51 140H76V176H51ZM82 140H105V176H82Z" fill="#3f6b90"/><rect x="59" y="114" width="40" height="13" rx="2" fill="#e5b844"/><rect x="64" y="118" width="30" height="5" fill="#6d5029"/><circle cx="111" cy="132" r="3.500" fill="#e5b844"/>
    <path d="M0 180H36V186H0ZM124 180H160V186H124Z" fill="${WHITE}"/><path d="M0 186H160V230H0Z" fill="#b98d62"/><path d="M0 206H160" stroke="#a67a50" stroke-width="1.500"/><path d="M34 192H126L138 222H22Z" fill="#7d6a4e"/><path d="M40 196H120L129 218H31Z" fill="#94805f"/>
    <g transform="translate(80 124) rotate(8)"><path d="M-14 -4H14V20H-14Z" fill="${WHITE}"/><path d="M-13 19L0 8L13 19" stroke="#c9bda4" stroke-width="1.600" fill="none"/></g>${env(62, 168, -24, 1)}
    ${env(56, 206, -12, 1.35)}${env(84, 211, 6, 1.35)}${env(74, 200, 14, 1.35)}<path d="M96 188H122V208H96Z" fill="#c99b67"/><path d="M96 188L101 183H127L122 188Z" fill="#dcb98c"/><path d="M122 188L127 183V203L122 208Z" fill="#a37745"/><path d="M107 188h4v20h-4z" fill="#efe0c0"/>
    <path d="M160 0H320V230H160Z" fill="#dcebee"/>${cloud(280, 62, 0.6)}<path d="M160 190V112H188V96H222V130H250V104H292V122H320V190Z" fill="#bdd3da"/><path d="M168 122h10M168 136h10M196 106h8M208 106h8M196 120h8M258 114h10M274 114h10M258 128h10" stroke="#dcebee" stroke-width="7"/>
    <path d="M160 184H320V230H160Z" fill="#dccfb6"/><path d="M160 184H320V188H160Z" fill="#8fb583"/>
    ${post(212, 216, 1.18)}${env(194, 114, -10, 0.95)}
    ${shadow(268, 217, 16, 3)}${kid(270, 186, 1.5, { flip: -1, top: '#e5b844', bottom: '#5f9f7f', long: true, hair: '#6b4a35', armN: [[2, -13], [13, -20], [24, -32]], happy: true })}
    <path d="M0 228H160V270H0Z" fill="#8a6a4c"/><path d="M160 228H320V270H160Z" fill="#6f7b82"/><path d="M158 0H162V270H158Z" fill="#fbf4e2"/>
    <path d="M58 40L66 54L78 40ZM250 40L240 54L230 40Z" fill="${WHITE}"/><rect x="24" y="14" width="272" height="28" rx="14" fill="${WHITE}"/>${T(160, 34, '「ポスト」って なに？', 15)}
    ${T(80, 255, 'えいご：ゆうびん', 14, '#fff8e6')}${T(240, 255, 'にほん：いれる はこ', 14, '#fff8e6')}`);

  // ---------- てつくさい ----------
  {
    const smell = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q7 -7 0 -14t0 -14M13 2q7 -7 0 -14t0 -14M-13 2q7 -7 0 -14t0 -14" stroke="#8a78b0" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
    const pole = (x, y, b) => `<ellipse cx="${x}" cy="${b}" rx="11" ry="3" fill="#a98f6b"/><path d="M${x - 5} ${y}h10V${b}h-10z" fill="#5f9f7f"/><path d="M${x + 1} ${y}h4V${b}h-4z" fill="#46806a"/><path d="M${x - 6} ${y - 4}h12v5h-12z" fill="#8fc0a8"/>`;
    add('iron-bar-smell', '320 270', 'てつぼうで あそんだ あと、てを かぐと てつくさい', `
      ${park(270, 126)}${cloud(46, 34, 0.8)}${cloud(290, 26, 0.6)}${tree(18, 140, 1)}${tree(304, 134, 1.1)}
      ${pave(178, 270)}
      ${shadow(80, 200, 56, 5, 0.1)}
      <path d="M26 92H132" stroke="#8d9ca4" stroke-width="8"/><path d="M26 90H132" stroke="#dfe5e7" stroke-width="2.600"/>${pole(26, 88, 196)}${pole(134, 88, 196)}
      <path d="M142 236Q144 184 166 170Q184 160 206 166Q230 176 232 236Z" fill="#c9634e"/><path d="M142 236Q144 184 166 170Q172 166 178 165Q160 196 164 236Z" fill="#a84c39"/><path d="M174 152H200V170Q188 180 174 168Z" fill="#e8b993"/>
      <g transform="translate(192 116) rotate(6)"><circle r="44" fill="#f3cfae"/><path d="M41 3Q52 9 49 14Q46 17 38 15Z" fill="#f3cfae"/><path d="M39 -23C16 -20 0 -14 -6 4C-10 24 -20 38 -30 34C-52 18 -54 -16 -38 -36C-18 -58 32 -58 39 -23Z" fill="#5a4334"/><path d="M-36 -20Q-24 -42 4 -44" stroke="#7d6048" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="9" rx="8" ry="9" fill="#f3cfae"/><path d="M-5 6Q1 7 -1 13" stroke="#e0b08a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M20 0Q25 5 30 0" stroke="${INK}" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M18 -13Q24 -16 30 -10" stroke="#5a4334" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="17" cy="17" r="8" fill="#e3aab2"/><path d="M26 28Q31 24 37 27" stroke="${INK}" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>
      <path d="M176 196Q204 232 226 216Q246 200 258 176" stroke="#d98472" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M256 180L262 166" stroke="#f3cfae" stroke-width="16" stroke-linecap="round"/>
      <path d="M250 164Q246 148 253 140L252 116Q256 111 260 116L261 134L263 108Q267 103 271 108L271 134L275 112Q279 108 282 113L280 138L285 122Q290 120 291 125L286 152Q282 172 266 174Q254 174 250 164Z" fill="#f3cfae"/><path d="M250 164L244 146Q240 138 244 135Q249 134 254 146" fill="#f3cfae"/><path d="M258 152Q268 146 280 150M260 161Q268 156 276 160" stroke="#e0b08a" stroke-width="1.800" fill="none" stroke-linecap="round"/>
      ${smell(270, 100, 1)}
      ${tag(80, 64, 'てつぼう', 84, 90)}${tag(292, 194, 'て', 272, 166)}${tag(268, 56, 'てつくさい')}
      <path d="M0 232Q160 226 320 232V270H0Z" fill="#c4a873"/>${T(160, 257, 'どうして てつくさい？', 15)}`);
  }

  // ---------- つめたい てつぼう ----------
  {
    const hand = (x, f) => `<g transform="translate(${x} 0) scale(${f} 1)"><path d="M-14 118Q-16 108 -8 107H16Q22 108 21 116V140Q20 152 8 152H-6Q-15 150 -15 140Z" fill="#f3cfae"/><path d="M-13 118H19M-14 128.500H20M-14 139H19" stroke="#dfa98a" stroke-width="2" stroke-linecap="round"/><path d="M14 134Q26 128 30 136Q30 144 18 147Z" fill="#f0c4a2"/><path d="M-12 113Q0 108 16 112" stroke="#fbe3cd" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-13 146Q0 154 17 147" stroke="#e58f86" stroke-width="3" opacity=".6" fill="none"/></g>`;
    const flake = (x, y, r) => `<path d="M${x - r} ${y}h${2 * r}M${x - r / 2} ${y - r * 0.87}l${r} ${r * 1.74}M${x + r / 2} ${y - r * 0.87}l${-r} ${r * 1.74}" stroke="${WHITE}" stroke-width="1.700" stroke-linecap="round"/>`;
    add('iron-bar-cold', '320 270', 'ふゆの てつぼうが つめたいのは、てつが てから ねつを どんどん うばうから', `
      <linearGradient id="iron-bar-cold-g"><stop offset="0" stop-color="#9fb6c4"/><stop offset=".18" stop-color="#d9a37c"/><stop offset=".32" stop-color="#e08a5c"/><stop offset=".5" stop-color="#d0ab93"/><stop offset=".68" stop-color="#e08a5c"/><stop offset=".82" stop-color="#d9a37c"/><stop offset="1" stop-color="#9fb6c4"/></linearGradient>
      ${bg(270, '#c3d6e2')}<path d="M0 132Q70 104 160 122T320 112V270H0Z" fill="#dfeaf0"/><path d="M0 200Q160 182 320 198V270H0Z" fill="#eef4f7"/><path d="M0 232Q160 222 320 232V270H0Z" fill="#cddde7"/>
      <path d="M30 128V74M30 98L16 82M30 90L44 74M292 122V68M292 92L278 78M292 86L306 70" stroke="#8a7a70" stroke-width="4" stroke-linecap="round"/><path d="M15 80l5 -1M29 72h3M41 72l6 0M277 76l5 -1M291 66h3M303 68l6 0" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
      ${[[62, 30, 5], [104, 62, 4], [240, 88, 4], [16, 40, 4], [306, 36, 5], [84, 180, 4], [246, 178, 4], [40, 176, 3.500]].map(a => flake(...a)).join('')}
      ${shadow(160, 224, 60, 6, 0.1)}
      <path d="M118 226Q114 160 134 142H186Q206 160 202 226Z" fill="#4f7fa8"/><path d="M118 226Q114 160 134 142H146Q132 170 136 226Z" fill="#3b6386"/><path d="M160 150V226" stroke="#3b6386" stroke-width="2.500"/>
      <path d="M124 160Q96 172 94 144" stroke="#5a8bb8" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M196 160Q224 172 226 144" stroke="#5a8bb8" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M84 152H105M215 152H236" stroke="#dce8ef" stroke-width="8" stroke-linecap="round"/>
      <g transform="translate(160 84)"><circle r="36" fill="#f3cfae"/><path d="M-37 -2Q-40 -42 0 -42T37 -2Q18 -10 0 -10T-37 -2Z" fill="#c9634e"/><path d="M8 -41Q38 -36 37 -2Q30 -6 22 -8Q22 -28 8 -41Z" fill="#a84c39"/><path d="M-38 -4Q0 -20 38 -4L37 6Q0 -9 -37 6Z" fill="#fbf4e2"/><circle cy="-44" r="8" fill="#fbf4e2"/><circle cx="-13" cy="7" r="3" fill="${INK}"/><circle cx="13" cy="7" r="3" fill="${INK}"/><circle cx="-23" cy="15" r="6.500" fill="#e58f86" opacity=".8"/><circle cx="23" cy="15" r="6.500" fill="#e58f86" opacity=".8"/><ellipse cy="20" rx="4.500" ry="5.500" fill="#8e3b30"/></g>
      <path d="M124 112Q160 130 196 112L198 124Q160 144 122 124Z" fill="#e5b844"/><path d="M122 124Q160 144 198 124L197 128Q160 149 123 128Z" fill="#c4972c"/>
      <rect y="121" width="320" height="18" fill="url(#iron-bar-cold-g)"/><rect y="123" width="320" height="4" fill="#fff" opacity=".5"/><rect y="134" width="320" height="5" fill="#3f5462" opacity=".3"/>
      ${hand(92, 1)}${hand(228, -1)}
      ${arrow(24, 130, 270, 28, '#c9543c', 9)}${arrow(296, 130, 90, 28, '#c9543c', 9)}${arrow(156, 130, 90, 20, '#c9543c', 9)}${arrow(164, 130, 270, 20, '#c9543c', 9)}
      ${tag(238, 32, 'ひやっ！', null, null, 16)}<path d="M206 40L196 52L216 41Z" fill="${WHITE}"/>
      ${tag(50, 100, 'ての ねつ', 82, 118)}${tag(280, 166, 'てつ', 308, 134)}
      ${T(160, 256, 'ての ねつが てつへ にげる', 15)}`);
  }

  // ---------- たいそうの てつぼう ----------
  const two = (x, y, a, b) => `<g class="lb"><rect x="${x - 35}" y="${y - 18}" width="70" height="37" rx="12" fill="${WHITE}"/>${T(x, y - 3, a, 12)}${T(x, y + 13, b, 12)}</g>`;
  add('iron-bar-gym', '320 290', 'たいそうきょうぎの てつぼうは、ゆかから 280センチ、ながさ 240センチ、ぼうの ふとさ 2.8センチ', `
    ${bg(290, '#5b7590')}<path d="M0 0H320V26H0Z" fill="#48617b"/><path d="M40 0L-20 190H130L70 0ZM250 0L190 190H340L280 0Z" fill="#fff" opacity=".07"/><path d="M36 0h40v8H36zM244 0h40v8h-40z" fill="#fbf1c8"/>
    <path d="M0 120H320V196H0Z" fill="#4a627b"/>${[0, 1, 2].map(j => [...Array(20)].map((_, i) => `<circle cx="${8 + i * 16 + j % 2 * 8}" cy="${132 + j * 20}" r="5" fill="${['#c9a48a', '#b98f77', '#d6b79f', '#a98272'][(i * 3 + j) % 4]}"/><path d="M${i * 16 + j % 2 * 8} ${146 + j * 20}q8 -14 16 0z" fill="${['#7f93a8', '#a8756a', '#8fa68f', '#b09a68', '#7d759c'][(i * 2 + j) % 5]}"/>`).join('')).join('')}
    <rect y="184" width="320" height="16" fill="#38506a"/><rect y="198" width="320" height="92" fill="#d9bd92"/><path d="M0 238H320V290H0Z" fill="#c5a577"/>
    <path d="M84 60L20 226M84 60L52 214M228 60L300 226M228 60L262 214" stroke="#dfe5e7" stroke-width="1.500"/>
    <path d="M20 226h.1M52 214h.1M300 226h.1M262 214h.1" stroke="#4a565d" stroke-width="7" stroke-linecap="round"/>
    <path d="M66 214H246L262 234H50Z" fill="#6a98bd"/><path d="M50 234H262V241H50Z" fill="#4f7fa8"/>
    ${shadow(156, 226, 34, 4, 0.2)}
    <path d="M80 232V58h8V232zM224 232V58h8V232z" fill="#c3ccd0"/><path d="M85 232V58h3V232zM229 232V58h3V232z" fill="#8d9ca4"/><path d="M74 230h20v5H74zM218 230h20v5h-20z" fill="#5d6c75"/>
    <path d="M146 62L150 100M166 62L162 100" stroke="#f3cfae" stroke-width="7" stroke-linecap="round"/><path d="M147 98H165L164 132H148Z" fill="${WHITE}"/><path d="M159 98H165L164 132H158Z" fill="#dcd6c8"/><path d="M147 104L165 116V122L147 110Z" fill="#c9634e"/><circle cx="156" cy="88" r="9.500" fill="#f3cfae"/><path d="M146 87Q145 76 156 76T166 87Q160 82 156 83T146 87Z" fill="#5a4334"/><circle cx="152.500" cy="89" r="1.100" fill="${INK}"/><circle cx="159.500" cy="89" r="1.100" fill="${INK}"/><path d="M154 93Q156 94.500 158 93" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M148 131H164L161 178H157L156 140L155 178H151Z" fill="#fbf6ea"/><path d="M151 177h4l0 7h-3zM157 177h4l-1 7h-3z" fill="#f3cfae"/>
    <path d="M84 60H228" stroke="#eef1f2" stroke-width="4"/><path d="M84 61.500H228" stroke="#9aa9b0" stroke-width="1.500"/><circle cx="146" cy="60.500" r="4" fill="#f3cfae"/><circle cx="166" cy="60.500" r="4" fill="#f3cfae"/>
    <path d="M84 44H228M84 38V50M228 38V50" stroke="#f2cf6b" stroke-width="2.400"/><path d="M84 44l8 -4v8zM228 44l-8 -4v8z" fill="#f2cf6b"/>
    <path d="M278 60V234M271 60H285M271 234H285" stroke="#fffdf8" stroke-width="6" stroke-linecap="round"/><path d="M278 60V234M271 60H285M271 234H285" stroke="#b8503c" stroke-width="2.400"/><path d="M278 60l-5 9h10zM278 234l-5 -9h10z" fill="#b8503c"/><path d="M232 60H270" stroke="#f2cf6b" stroke-width="1.500" stroke-dasharray="3 3"/>
    <path d="M58 96L106 62" stroke="${WHITE}" stroke-width="1.600"/><circle cx="106" cy="60" r="6" fill="none" stroke="${WHITE}" stroke-width="1.800"/><circle cx="42" cy="104" r="25" fill="${WHITE}"/><circle cx="42" cy="104" r="22" fill="#7f9ab2"/><circle cx="42" cy="104" r="12" fill="#c3ccd0"/><path d="M33 96A12 12 0 0 1 52 97" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M30 104H54" stroke="#a84c39" stroke-width="2"/><path d="M30 104l5 -3v6zM54 104l-5 -3v6z" fill="#a84c39"/>
    ${tag(156, 24, 'ながさ 240センチ')}${two(279, 128, 'ゆかから', '280センチ')}${two(41, 152, 'ふとさ', '2.8センチ')}
    ${T(160, 270, 'たいそうきょうぎの てつぼう', 15)}`);

  // ---------- てつぼうの れきし ----------
  {
    const yr = (x, y, s) => `<rect x="${x}" y="${y}" width="82" height="24" rx="12" fill="#4f7fa8"/>${T(x + 41, y + 17.500, s, 14, '#fff', 'middle', 700)}`;
    const fig = (x, y, d) => `<g transform="translate(${x} ${y})" stroke="#6d5a42" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cy="-10" r="2.400" fill="#6d5a42" stroke="none"/><path d="${d}"/></g>`;
    add('iron-bar-history', '320 416', '1793ねんに ドイツの グーツムーツが たいそうの きょうかしょを かき、1811ねんに ヤーンが はじめての てつぼうを つくった', `
      <rect width="320" height="208" fill="#ead8b8"/><path d="M0 0H320V10H0Z" fill="#b89468"/>
      <rect x="196" y="28" width="96" height="86" fill="#fbf4e2"/><rect x="202" y="34" width="84" height="74" fill="#cfe3ea"/><path d="M202 90Q230 76 286 86V108H202Z" fill="#8fb583"/>${tree(262, 96, 0.9)}<path d="M244 34V108M202 70H286" stroke="#fbf4e2" stroke-width="4"/><path d="M190 114H298V121H190Z" fill="#c9a27c"/>
      <rect x="12" y="50" width="58" height="96" fill="#8a6449"/><path d="M17 55H65V80H17ZM17 85H65V110H17Z" fill="#6b4a35"/><path d="M20 60h6v20h-6zM34 62h7v18h-7zM22 90h7v20h-7zM44 88h6v22h-6z" fill="#c9634e"/><path d="M27 58h6v22h-6zM48 60h6v20h-6zM30 92h6v18h-6z" fill="#5f9f7f"/><path d="M42 60h5v20h-5zM56 64h6v16h-6zM37 90h6v20h-6zM52 92h7v18h-7z" fill="#d9b45c"/>
      ${person(130, 172, 2.6, { legs: false, top: '#4f7a62', hair: '#d9d2c4', arm: '<path d="M-6 -21L-10 -13L-6 -9M6 -21L11 -14L16 -11" stroke="#3f6551" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8.800 -32Q-12.500 -31 -11 -27.500Q-12 -24.500 -8 -24.500ZM8.800 -32Q12.500 -31 11 -27.500Q12 -24.500 8 -24.500Z" fill="#c4bcac"/>' })}<path d="M122 110H138L134 128L130 122L126 128Z" fill="${WHITE}"/>
      <path d="M58 138H284L306 162H36Z" fill="#b98c5e"/><path d="M36 162H306V171H36Z" fill="#8f6640"/><path d="M50 171H64V208H50ZM278 171H292V208H278Z" fill="#7d5735"/>
      <path d="M118 143L166 143Q172 139 178 143L230 143L240 158Q206 154 180 159Q150 154 108 158Z" fill="#7d4f38"/><path d="M120 140Q148 135 173 141L175 156Q146 150 111 155Z" fill="${WHITE}"/><path d="M173 141Q200 135 228 140L237 155Q204 150 175 156Z" fill="#f1e8d4"/><path d="M128 143.500l34 0M126 147l38 .5" stroke="#a89b84" stroke-width="1.500"/>
      <ellipse cx="172" cy="142" rx="6" ry="5" fill="#f3cfae"/><ellipse cx="115" cy="148" rx="6" ry="5" fill="#f3cfae"/><path d="M174 143Q184 118 198 108Q196 124 177 145Z" fill="#fbf6ea"/><path d="M174 144L196 110" stroke="#c9bda4" stroke-width="1.200"/>
      <path d="M262 152V140H276V152Z" fill="#3a3f55"/><ellipse cx="269" cy="140" rx="7" ry="2.200" fill="#5d6480"/><path d="M80 154V128h7v26z" fill="#fbf4e2"/><path d="M83.500 118q5 7 0 10q-5 -3 0 -10z" fill="#e5b844"/><ellipse cx="83.500" cy="155" rx="10" ry="3" fill="#c4972c"/>
      <rect y="180" width="320" height="28" fill="#5f4a35"/>
      ${yr(10, 16, '1793ねん')}${tag(130, 28, 'ドイツ')}
      ${T(160, 199, 'グーツムーツが きょうかしょを かく', 14, '#fdf3dd')}
      <g transform="translate(0 208)"><rect width="320" height="208" fill="#cfe3ea"/><rect width="320" height="4" fill="#fbf4e2"/>${cloud(222, 32, 0.9)}
        <path d="M0 96Q80 70 160 86T320 78V208H0Z" fill="#8fb583"/>${tree(20, 98, 1.3, '#4f8a6a')}${tree(52, 94, 1, '#5f9f7f')}${tree(296, 92, 1.4, '#4f8a6a')}${tree(268, 90, 1, '#5f9f7f')}
        <path d="M0 128Q160 112 320 126V208H0Z" fill="#a3c290"/><path d="M96 164Q190 140 306 162Q200 182 96 164Z" fill="#d3bd8c"/>
        <path d="M150 166V70M262 166V70" stroke="#8a6449" stroke-width="10" stroke-linecap="round"/><path d="M153 166V70M265 166V70" stroke="#6b4a35" stroke-width="4" stroke-linecap="round"/>
        ${shadow(208, 164, 20, 3)}
        <g transform="translate(208 0)"><path d="M-9 76L-7 100M9 76L7 100" stroke="#f3cfae" stroke-width="6.500" stroke-linecap="round"/><path d="M-10 97H10L9 124H-9Z" fill="#f4ead6"/><path d="M3 97H10L9 124H3Z" fill="#dccfb6"/><path d="M-9 122H9L7 150H2L0 130L-2 150H-7Z" fill="#8a7a69"/><path d="M-6 150.500h3M3.500 150.500h3" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cy="90" r="10.500" fill="#f3cfae"/><path d="M-11 90Q-12 78 0 78T11 90Q6 84 0 84T-11 90Z" fill="#8a5f3c"/><circle cx="-4" cy="91" r="1.200" fill="${INK}"/><circle cx="4" cy="91" r="1.200" fill="${INK}"/><path d="M-3 95Q0 98 3 95" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>
        <path d="M144 72H268" stroke="#7d8b92" stroke-width="7" stroke-linecap="round"/><path d="M146 70.500H266" stroke="#c9d2d6" stroke-width="2" stroke-linecap="round"/><path d="M196 72h6M214 72h6" stroke="#f3cfae" stroke-width="10" stroke-linecap="round"/>
        ${shadow(94, 172, 22, 4)}${person(94, 172, 2, { top: '#4a4f66', bottom: '#8a7a69', hair: '#6b4a35', arm: '<path d="M-6 -21L-10 -13L-6 -9M6 -21L13 -23L20 -28" stroke="#3b4056" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="-28.600" r="2" fill="#f3cfae"/>' })}<path d="M80 114Q80 130 86 136Q94 144 102 136Q108 130 108 114Q104 120 100 119Q94 116 88 119Q84 120 80 114Z" fill="#6b4a35"/><path d="M90.500 123Q94 126 97.500 123" stroke="#f3cfae" stroke-width="2" fill="none" stroke-linecap="round"/>
        <rect y="180" width="320" height="28" fill="#4f6b4c"/>
        ${yr(10, 14, '1811ねん')}${tag(82, 60, 'ヤーン')}${tag(206, 46, 'はじめての てつぼう', 180, 72, 12)}
        ${T(160, 199, 'ヤーンが てつぼうを つくる', 14, '#fdf3dd')}</g>`);
  }
})();
