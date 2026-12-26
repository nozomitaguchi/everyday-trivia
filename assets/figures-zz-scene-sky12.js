// 場面の図：うみ（しおの みちひき・しおを はかる れきし・ことば）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SEA = '#5b9fca', DEEP = '#4482b4', PALE = '#cfe6ef', SAND = '#ecd5a3', SAND2 = '#dcbf85', WOOD = '#c9a27c', WOOD2 = '#a97f5a';
  const wave = (y, c, h, x = 0, w = 320) => `<path d="M${x} ${y}${`q10 -5 20 0t20 0`.repeat(Math.ceil(w / 40))}V${h}H${x}Z" fill="${c}"/>`;
  const glint = a => `<path d="${a.map(([x, y, l]) => `M${x} ${y}h${l}`).join('')}" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" opacity=".45"/>`;
  const salt = (a, s = 5, c = WHITE, d = '#c4d6de') => a.map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${[18, -14, 32, 6][i % 4]})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" fill="${c}"/><path d="M${-s / 2} ${s / 2}h${s}v${-s}h${-s * 0.3}v${s * 0.7}h${-s * 0.7}z" fill="${d}"/></g>`).join('');
  // ビーカー：x=まんなか y=そこ l=みずの たかさ
  const jar = (x, y, w, h, l, c, inside = '') => `${shadow(x + 3, y + 1, w * 0.62, 4)}<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="6" fill="${WHITE}" opacity=".5"/><path d="M${x - w / 2 + 3} ${y - l}H${x + w / 2 - 3}V${y - 8}Q${x + w / 2 - 3} ${y - 3} ${x + w / 2 - 8} ${y - 3}H${x - w / 2 + 8}Q${x - w / 2 + 3} ${y - 3} ${x - w / 2 + 3} ${y - 8}Z" fill="${c}"/><path d="M${x + w * 0.24} ${y - l}H${x + w / 2 - 3}V${y - 8}Q${x + w / 2 - 3} ${y - 3} ${x + w / 2 - 8} ${y - 3}H${x + w * 0.18}Z" fill="#2f6f9c" opacity=".16"/><rect x="${x - w / 2 + 3}" y="${y - l - 1}" width="${w - 6}" height="3" fill="${WHITE}" opacity=".7"/>${inside}<path d="M${x - w / 2 + 8} ${y - h + 10}V${y - 16}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".75"/><rect x="${x - w / 2 - 3}" y="${y - h - 2}" width="${w + 6}" height="4.500" rx="2.200" fill="${WHITE}"/>`;
  const desk = (y, h, c = WOOD, d = WOOD2) => `<rect y="${y}" width="320" height="${h - y}" fill="${c}"/><rect y="${y}" width="320" height="5" fill="#dcbb96"/><path d="M0 ${y + 26}H320" stroke="${d}" stroke-width="1.200" opacity=".5"/>`;
  const beard = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-8 -30Q-8.500 -20 0 -18Q8.500 -20 8 -30Q6 -26 2.500 -26.500Q0 -28 -2.500 -26.500Q-6 -26 -8 -30Z" fill="${c}"/>`;
  const greek = (x, y, s) => `${person(x, y, s, { top: '#f2ead8', bottom: '#f2ead8', hair: '#b9b4aa' })}<path transform="translate(${x} ${y}) scale(${s})" d="M-7 -14H7L9 -1.500Q0 .5 -9 -1.500Z" fill="#f2ead8"/><path transform="translate(${x} ${y}) scale(${s})" d="M6 -22L-7 -12L-9 -1.500Q-3 0 0 -.6Q-1 -12 7.200 -19Z" fill="#c9785e"/>${beard(x, y, s, '#cbc6bc')}`;
  const wig = { hair: '#7a5a40', long: true, top: '#6b5570', bottom: '#4a4454' };
  const books = (x, y, a) => a.map(([w, h, c], i) => { const r = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1" fill="${c}"/><rect x="${x}" y="${y - h + 5}" width="${w}" height="2" fill="${WHITE}" opacity=".5"/>`; x += w + 1; return r; }).join('');
  const LIB = [[9, 30, '#a5624f'], [7, 26, '#5f8a78'], [10, 32, '#5a7694'], [8, 28, '#c79a4b'], [7, 31, '#7d6480'], [10, 27, '#a5624f'], [8, 32, '#5f8a78']];
  const shelf = (x, y, w, n = 7) => `${books(x + 4, y, LIB.slice(0, n))}<rect x="${x}" y="${y}" width="${w}" height="5" rx="1" fill="${WOOD2}"/>`;
  const lab = (h, y, wall = '#dfe8e2') => `${bg(h, wall)}<path d="M0 0H320V${y - 40}H0Z" fill="${WHITE}" opacity=".18"/>${desk(y, h)}`;
  // うきの ロボット（アルゴフロート）
  const argo = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -20V-34" stroke="#3f4a52" stroke-width="2" stroke-linecap="round"/><rect x="-7" y="-20" width="14" height="42" rx="6" fill="#efc24f"/><path d="M2 -20Q7 -19 7 -14V16Q7 21 2 22Z" fill="#cf9b35"/><rect x="-9" y="-9" width="18" height="4" rx="2" fill="#5d6c75"/><path d="M-4 -15V-12M-4 0V12" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
  const smos = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -5H40V5H-40Z" fill="#5f8fc0"/><path d="M-40 0H40M-30 -5V5M-20 -5V5M20 -5V5M30 -5V5" stroke="#a9c9e4" stroke-width="1"/><path d="M0 8L-26 24M0 8L26 24M0 8V32" stroke="#e8e2d2" stroke-width="6" stroke-linecap="round"/><path d="M-10 -11H10V9L0 14L-10 9Z" fill="#e0b24c"/><path d="M3 -11H10V9L3 12.500Z" fill="#b98a34"/></g>`;
  const aqua = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -6H-12V6H-44ZM12 -6H44V6H12Z" fill="#5f8fc0"/><path d="M-44 0H-12M12 0H44M-34 -6V6M-23 -6V6M23 -6V6M34 -6V6" stroke="#a9c9e4" stroke-width="1"/><rect x="-11" y="-13" width="22" height="25" rx="2" fill="#f0ece0"/><path d="M4 -13H9Q11 -13 11 -11V10Q11 12 9 12H4Z" fill="#c9c4b6"/><path d="M0 12V20" stroke="#c9c4b6" stroke-width="4"/><path d="M-19 30Q0 10 19 30Q0 24 -19 30Z" fill="${WHITE}"/><path d="M4 21Q12 23 19 30Q12 27 3 26.500Z" fill="#c9c4b6"/></g>`;

  // ---------- しおの みちひき ----------
  {
    const px = [6, 110, 214], P = ['#e6dcc6', '#d6e2dc', '#d9dfe8'];
    add('stide-japan', '320 208', 'にほんでは かいぐんの すいろぶが 1899ねんに しおの よほうの けいさんを はじめ、1907ねんの ほんが ちょうせきひょうの はじまり。1916ねんばんから ケルビンしきの きかいで けいさんした', `
      ${bg(208, '#a9c6d2')}${wave(150, '#7fb0cb', 208)}${wave(182, '#6a9fc0', 208)}
      ${px.map((x, i) => `<rect x="${x}" y="10" width="100" height="146" rx="10" fill="${P[i]}"/><path d="M${x} 118H${x + 100}V146Q${x + 100} 156 ${x + 90} 156H${x + 10}Q${x} 156 ${x} 146Z" fill="${WOOD}"/><path d="M${x} 118H${x + 100}V123H${x}Z" fill="#dcbb96"/>`).join('')}
      <rect x="14" y="44" width="30" height="32" rx="2" fill="${WHITE}"/><path d="M17 47H41V73H17Z" fill="#b9dbe6"/><path d="M17 62q6 -3 12 0t12 0V73H17Z" fill="${SEA}"/>
      ${person(68, 143, 1.6, { top: '#33445f', bottom: '#33445f', hair: '#2f2c2a', legs: false })}
      <path d="M6 118H106V146Q106 156 96 156H16Q6 156 6 146Z" fill="${WOOD}"/><rect x="6" y="118" width="100" height="5" fill="#dcbb96"/>
      <path d="M36 128L78 126L84 148L32 150Z" fill="${WHITE}"/><path d="M41 133h28M40 138h32M39 143h26" stroke="#8b98a2" stroke-width="1.600" stroke-dasharray="5 2"/><path d="M78 141L92 120" stroke="#3f4a52" stroke-width="2.600" stroke-linecap="round"/><circle cx="91" cy="123" r="4" fill="#f3cfae"/>
      ${shadow(162, 141, 42, 6)}<path d="M118 78Q140 70 160 80Q180 70 202 78V136Q180 129 160 139Q140 129 118 136Z" fill="#8c4a40"/><path d="M122 75Q142 67 160 78V135Q142 125 122 131Z" fill="${WHITE}"/><path d="M198 75Q178 67 160 78V135Q178 125 198 131Z" fill="#ece4d2"/>
      <path d="M128 86q12 -4 25 1M128 95q12 -4 25 1M128 104q12 -4 25 1M128 113q12 -4 25 1M136 81V122M145 81V124" stroke="#9aa7ae" stroke-width="1.300" fill="none"/><path d="M166 104q4 -18 8 -2t8 -2t9 -4" stroke="${SEA}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M166 118q12 -5 25 -3" stroke="#b9ae98" stroke-width="1.300" fill="none"/>
      <path d="M224 62H304V68H224ZM226 68H232V128H226ZM296 68H302V128H296Z" fill="#8a6449"/><rect x="220" y="124" width="88" height="8" rx="2" fill="#7a553c"/>
      ${[[244, 82, 11], [264, 82, 11], [284, 82, 11], [254, 108, 9], [274, 108, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9963f"/><circle cx="${x - 1}" cy="${y - 1}" r="${r - 2.5}" fill="#e6bf66"/><path d="M${x - r + 3} ${y}H${x + r - 3}M${x} ${y - r + 3}V${y + r - 3}" stroke="#a5762c" stroke-width="1.800"/><circle cx="${x}" cy="${y}" r="2" fill="#7a553c"/>`).join('')}
      <path d="M233 82V120M255.500 82V108M263 108V82M273 108V82M295 82V120" stroke="#5d4a3a" stroke-width="1"/>
      ${next(105, 100)}${next(209, 100)}
      ${T(56, 32, '1899', 17, '', 'middle', 700)}${T(160, 32, '1907', 17, '', 'middle', 700)}${T(264, 32, '1916', 17, '', 'middle', 700)}
      ${T(56, 175, 'けいさんを', 12.5)}${T(56, 191, 'はじめる', 12.5)}${T(160, 175, 'ほんに', 12.5)}${T(160, 191, 'のせる', 12.5)}${T(264, 175, 'きかいで', 12.5)}${T(264, 191, 'けいさん', 12.5)}`);

    const bucket = (x, y) => `<path d="M${x - 7} ${y - 12}Q${x} ${y - 26} ${x + 7} ${y - 12}" stroke="#7d8793" stroke-width="1.500" fill="none"/><path d="M${x - 8} ${y - 13}H${x + 8}L${x + 6} ${y}H${x - 6}Z" fill="#c9634e"/><path d="M${x + 2} ${y - 13}H${x + 8}L${x + 6} ${y}H${x + 2}Z" fill="#a84b3a"/>`;
    add('stide-safety', '320 232', 'しおひがりでは、かんちょうから まんちょうに むかう とき しおが きゅうに みちて くる。かんちょうの じこくを たしかめ、じかんに よゆうを もって ひきあげる', `
      ${bg(232, '#cfe6ec')}${cloud(60, 30, 0.9)}${cloud(150, 22, 0.6)}
      <rect y="62" width="320" height="40" fill="${DEEP}"/><path d="M190 62Q220 44 250 54T320 46V80H190Z" fill="#7fae82"/><path d="M176 80Q240 66 320 68V232H100Z" fill="${SAND}"/><path d="M0 86H176L150 232H0Z" fill="${SEA}"/>
      <path d="M120 80H196C214 104 186 124 196 150S216 196 204 232H90Z" fill="${SAND2}"/><path d="M120 80H182C200 104 172 124 182 150S202 196 190 232H90Z" fill="${WHITE}"/><path d="M0 80H174C192 104 164 124 174 150S194 196 182 232H0Z" fill="${SEA}"/>
      ${glint([[20, 98, 30], [80, 112, 26], [24, 132, 22], [104, 200, 26], [30, 190, 34], [120, 96, 20]])}
      <path d="M224 220h.1M300 196h.1M236 118h.1M292 222h.1M216 98h.1" stroke="#c9a668" stroke-width="5" stroke-linecap="round"/>
      <path d="M212 206q6 -8 12 0q-6 5 -12 0Z" fill="#b98a72"/><path d="M300 214q6 -8 12 0q-6 5 -12 0Z" fill="#8f7a6c"/>
      ${arrow(166, 152, 90, 58, WHITE, 14)}${arrow(312, 132, 90, 26, '#e09d62', 9)}
      <path d="M262 60V98" stroke="#8a6449" stroke-width="5"/><rect x="206" y="24" width="106" height="40" rx="5" fill="#8a6449"/><rect x="209" y="27" width="100" height="34" rx="3" fill="${WHITE}"/>
      ${shadow(238, 187, 14)}${shadow(272, 187, 18)}${person(272, 186, 1.6, { top: '#5f9f7f', bottom: '#5a5f70', long: true })}${person(236, 186, 1.05, { top: '#e5b844', bottom: '#4f6f8c' })}${bucket(300, 187)}
      ${T(259, 41, 'かんちょう', 12)}${T(259, 56, '11:30', 14, '', 'middle', 700)}
      ${tag(92, 118, 'きゅうに みちる')}${tag(158, 214, 'じかんに よゆうを もって もどる', null, null, 13)}`);

    const moon = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3dd92"/><path d="M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}A${(r * k).toFixed(1)} ${r} 0 0 1 ${x} ${y - r}Z" fill="#3b4666"/>`;
    add('stide-look', '320 236', 'みてみよう。ちょういひょうで まんちょうの じこくを なんにちか つづけて みる。まいにち なんぷん おそく なるか よそうして くらべる。つきの かたちも みる', `
      ${room(236, 176, '#dfe3ea', '#c9a27c')}
      <rect x="232" y="16" width="78" height="82" rx="5" fill="#a97f5a"/><path d="M237 21H305V93H237Z" fill="#33406a"/><path d="M237 82q11 -4 22 0t22 0t24 0V93H237Z" fill="#4f7fae"/><path d="M248 32h.1M256 62h.1M298 70h.1M296 30h.1" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>${moon(276, 50, 15, 0.76)}
      ${shadow(272, 212, 22)}${person(272, 211, 2, { top: '#e5b844', bottom: '#4f6f8c' })}
      <path d="M12 24H222L228 200H8Z" fill="#8a5f45" opacity=".25"/><rect x="10" y="18" width="212" height="174" rx="6" fill="#5f8a78"/><rect x="16" y="22" width="200" height="164" rx="3" fill="${WHITE}"/>
      <path d="M26 58H206" stroke="#7d8793" stroke-width="2"/><path d="M26 98H206M26 138H206" stroke="#cfd6d4" stroke-width="1.500"/>
      ${T(38, 47, 'ひ', 13)}${T(106, 47, 'まんちょう', 13)}${T(182, 47, 'つき', 13)}
      ${T(38, 84, '1', 17)}${T(106, 84, '6:10', 18)}${T(38, 124, '2', 17)}${T(106, 124, '7:00', 18)}${T(38, 164, '3', 17)}
      <circle cx="106" cy="159" r="16" fill="#fbe9df" stroke="#c9634e" stroke-width="2.500"/>${T(106, 165, '？', 17, '#c9634e', 'middle', 700)}
      ${moon(182, 78, 13, 0.4)}${moon(182, 118, 13, 0.6)}${moon(182, 158, 13, 0.76)}
      <path d="M150 180L190 200" stroke="#e0a24c" stroke-width="7"/><path d="M150 176.500L143 176.500L147 183Z" fill="#f3cfae" stroke="#f3cfae" stroke-width="2"/><path d="M187 198.500L193 201.500" stroke="#d98a80" stroke-width="7"/>
      ${T(130, 224, 'つぎの ひは なんじかな？（れい）', 13.5)}`);

    add('stide-look-rock', '320 232', 'みてみよう。はまべに ついた ときと かえる ときに、なみうちぎわが すなはまの どこまで きて いるかを、おなじ ばしょから とおくに みて くらべる。みずぎわには ちかづかない', `
      ${bg(232, '#cfe6ec')}${sun(44, 26, 11)}${cloud(212, 24, 0.8)}
      <path d="M232 50Q262 26 288 38T320 34V54H232Z" fill="#7fae82"/><rect y="50" width="320" height="60" fill="${DEEP}"/><path d="M0 66q40 -5 80 0t80 0t80 0t80 0V120H0Z" fill="${SEA}"/>${glint([[30, 60, 26], [120, 58, 30], [220, 74, 24], [70, 78, 20]])}
      <path d="M0 98Q80 84 160 92T320 84V200H0Z" fill="${SAND}"/><path d="M0 98Q80 84 160 92T320 84V92Q240 92 160 100T0 107Z" fill="${WHITE}"/>
      <path d="M0 107Q80 92 160 100T320 92V126Q240 124 160 132T0 138Z" fill="${SAND2}" opacity=".55"/>
      <path d="M0 138Q80 124 160 132T320 126" stroke="#c9634e" stroke-width="3" stroke-dasharray="8 6" fill="none"/>
      <path d="M40 150h.1M130 148h.1M290 146h.1M196 110h.1" stroke="#c9a668" stroke-width="5" stroke-linecap="round"/><path d="M262 104l2.500 5.500 6 .6-4.500 4 1.300 6-5.300-3.200-5.300 3.200 1.300-6-4.500-4 6-.6Z" fill="#d9805f"/>
      <rect y="166" width="320" height="66" fill="#a9b0b2"/><rect y="166" width="320" height="9" fill="#cdd2d2"/><path d="M80 175V232M214 175V232" stroke="#949c9f" stroke-width="1.500"/>
      ${shadow(48, 198, 18)}${shadow(84, 198, 12)}${person(48, 197, 1.55, { top: '#6a98bd', bottom: '#5a5f70' })}${person(84, 197, 1.05, { top: '#e5b844', bottom: '#c9634e', long: true })}
      <path d="M0 184H320M0 200H320" stroke="#6f7f88" stroke-width="4"/><path d="M12 176V216M112 176V216M212 176V216M310 176V216" stroke="#5d6c75" stroke-width="5" stroke-linecap="round"/>
      ${tag(268, 70, 'ついた とき', 220, 90)}${tag(238, 152, 'かえる とき？', 184, 131)}
      ${tag(206, 219, 'とおくから くらべる', null, null, 13)}`);
  }

  // ---------- しおを はかる れきし ----------
  const steam = (x, y, c = WHITE) => `<path d="M${x} ${y}c-9 -14 9 -20 0 -34s6 -18 2 -26" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`;
  add('shist-aristotle', '320 226', 'アリストテレスは、きれいな みずだけが まいにち そらへ のぼって じょうきに なり、みずを しおからく する つちっぽい ものが こされるように のこる と かんがえた', `
    ${bg(226, '#d8eaee')}${sun(284, 34, 16)}${cloud(192, 26, 0.9)}
    <rect y="116" width="320" height="110" fill="${SEA}"/><rect x="96" y="116" width="224" height="10" fill="#8fc3de"/><path d="M96 170H320V226H96Z" fill="${DEEP}"/>
    <path d="M0 104H78Q104 108 112 140T152 226H0Z" fill="#cdb892"/><path d="M0 104H78Q100 107 109 130Q60 120 0 124Z" fill="#a9b87f"/><path d="M60 124Q100 120 109 130T152 226H110Q100 160 60 124Z" fill="#b39c74"/>
    <path d="M8 50H40V56H8Z" fill="#efe8d8"/><path d="M12 56H19V104H12ZM29 56H36V104H29Z" fill="${WHITE}"/><path d="M16.500 56H19V104H16.500ZM33.500 56H36V104H33.500Z" fill="#d8cfbb"/><path d="M4 50L24 38L44 50Z" fill="#dccfb4"/>
    ${shadow(66, 112, 18)}${greek(66, 111, 1.55)}
    ${steam(142, 112)}${steam(190, 112)}${steam(238, 112)}${arrow(166, 58, 0, 34, '#7fb6d6', 9)}${arrow(214, 58, 0, 34, '#7fb6d6', 9)}
    ${salt([[140, 150], [172, 142], [206, 152], [242, 142], [276, 154], [304, 144], [164, 168], [226, 166], [262, 172], [176, 212], [204, 216], [236, 211], [262, 216], [292, 210]], 7, '#d6b27c', '#a9814f')}
    ${tag(192, 46, 'みずだけ のぼる', null, null, 13)}${tag(228, 191, 'つちっぽい ものが のこる', null, null, 13)}`);

  add('shist-wax', '320 236', 'アリストテレスは、ろうで つくった うつわを うみに しずめると、ろうの かべから しみこんだ みずは まみずに なる、とも かいた', `
    ${bg(236, '#d8eaee')}${cloud(270, 20, 0.7)}${wave(52, SEA, 236)}<path d="M0 130Q80 122 160 130T320 128V236H0Z" fill="${DEEP}"/><path d="M0 206Q90 194 170 204T320 200V236H0Z" fill="${SAND2}"/>
    <path d="M62 38H156L144 58H76Z" fill="#a5754f"/><path d="M118 38H156L144 58H108Z" fill="#7d553a"/><path d="M60 35H158V40H60Z" fill="#c08e62"/>${`<g>${person(94, 54, 1.15, { top: '#f2ead8', hair: '#b9b4aa', legs: false })}${beard(94, 54, 1.15, '#cbc6bc')}</g>`}<path d="M66 38H152L144 58H76Z" fill="#a5754f"/><path d="M112 38H152L144 58H106Z" fill="#7d553a"/>
    <path d="M150 38Q160 40 160 54V90" stroke="#e8dcc0" stroke-width="2.500" fill="none"/>
    <path d="M146 92H174V102Q198 112 198 142Q198 180 176 184H144Q122 180 122 142Q122 112 146 102Z" fill="#f0dc9c"/><path d="M168 92H174V102Q198 112 198 142Q198 180 176 184H160Q186 174 186 142Q186 114 166 104Z" fill="#d4b768"/><path d="M142 86H178V95H142Z" fill="#c9a45a"/>
    <path d="M133 142H187Q186 172 172 175H148Q134 172 133 142Z" fill="#d9f0f5"/><path d="M133 142Q160 136 187 142Q160 148 133 142Z" fill="${WHITE}"/><path d="M133 141Q134 118 148 110H172Q186 118 187 141Q160 135 133 141Z" fill="#8f7440" opacity=".35"/>
    ${salt([[34, 92], [70, 112], [96, 88], [48, 142], [92, 186], [30, 184], [226, 92], [256, 146], [290, 118], [226, 186], [300, 172], [104, 122], [214, 124]], 6)}
    ${arrow(119, 158, 90, 30, WHITE, 8)}${arrow(201, 158, -90, 30, WHITE, 8)}
    ${tag(258, 104, 'ろうの うつわ', 190, 122)}${T(160, 225, '「なかの みずは まみず」と かいた', 14)}`);

  add('shist-boyle-book', '320 216', '1674ねん、イギリスの ボイルが うみの しおからさに ついての ほんを だした。かがくで うみを しらべた さいしょの ほんの ひとつ', `
    ${bg(216, '#c7b79c')}<path d="M0 0H320V128H0Z" fill="#d6c8ae"/>
    <rect x="222" y="16" width="82" height="86" rx="4" fill="#8a6449"/>${shelf(226, 56, 74)}${shelf(226, 98, 74, 5)}
    <g transform="translate(30 0)"><path d="M118 18H182V96H118Z" fill="#8a6449"/><path d="M122 22H178V92H122Z" fill="#bcdbe6"/><path d="M122 70q7 -4 14 0t14 0t14 0t14 0V92H122Z" fill="${SEA}"/><path d="M150 22V92M122 50H178" stroke="#8a6449" stroke-width="2.500"/></g>
    ${person(62, 186, 2.6, { ...wig, legs: false })}<path d="M54 123H70L66 138H58Z" fill="${WHITE}"/>
    ${desk(148, 216, '#a97f5a', '#7d553a')}
    ${shadow(196, 196, 82, 8)}<path d="M112 134Q156 122 196 138Q236 122 280 134L290 194Q240 184 196 200Q152 184 102 194Z" fill="#7a3f38"/><path d="M118 130Q158 119 196 134V194Q152 178 109 188Z" fill="${WHITE}"/><path d="M274 130Q234 119 196 134V194Q240 178 283 188Z" fill="#efe6d2"/>
    <path d="M128 139q30 -6 58 3M126 149q30 -6 60 3M124 159q30 -6 62 3M122 169q32 -6 64 4M206 142q28 -9 58 -3M206 151q28 -8 60 -3" stroke="#a8a08e" stroke-width="2.200" fill="none"/>
    <path d="M207 162Q236 152 270 157L272 176Q238 171 207 182Z" fill="#a9d2e4"/><path d="M207 172q8 -7 16 -4t16 -3t16 -1t16 0L272 176Q238 171 207 182Z" fill="${SEA}"/>
    <path d="M24 186H44L40 194H28Z" fill="#c9963f"/><rect x="30" y="160" width="8" height="27" fill="${WHITE}"/><path d="M34 144Q41 154 34 160Q27 154 34 144Z" fill="#f0a94a"/>
    ${tag(74, 24, '1674ねん ボイル', null, null, 13)}`);

  const flt = (x, y) => `<rect x="${x - 4.5}" y="${y - 58}" width="9" height="62" rx="4" fill="${WHITE}"/><path d="M${x + 1} ${y - 58}Q${x + 4.5} ${y - 58} ${x + 4.5} ${y - 54}V${y}H${x + 1}Z" fill="#d5dfe2"/><path d="M${x - 4} ${y - 48}h5M${x - 4} ${y - 40}h5M${x - 4} ${y - 32}h5M${x - 4} ${y - 24}h5M${x - 4} ${y - 16}h5" stroke="#c9634e" stroke-width="1.800"/><circle cx="${x}" cy="${y + 14}" r="15" fill="${WHITE}" opacity=".85"/><path d="M${x - 13.5} ${y + 20}A15 15 0 0 0 ${x + 13.5} ${y + 20}Z" fill="#6f7f88"/><circle cx="${x - 5}" cy="${y + 8}" r="4" fill="${WHITE}"/>`;
  add('shist-hydrometer', '320 246', 'ボイルは じょうはつさせて しおを はかる やりかたに まんぞく できず、ガラスの うき（ひじゅうけい）で みつどを くらべた。しおからい みずほど うきが たかく うく', `
    ${bg(246, '#d6c8ae')}<path d="M0 0H320V84H0Z" fill="#ded2bb"/>${desk(190, 246, '#a97f5a', '#7d553a')}
    ${person(162, 230, 2.7, { ...wig, legs: false })}<path d="M154 165H170L166 180H158Z" fill="${WHITE}"/><rect y="190" width="320" height="56" fill="#a97f5a"/><rect y="190" width="320" height="5" fill="#c79d76"/>
    ${jar(72, 208, 70, 136, 112, PALE, flt(72, 143))}
    ${jar(248, 208, 70, 136, 112, SEA, salt([[226, 116], [272, 128], [224, 150], [274, 166], [228, 186], [256, 192], [242, 172], [268, 196]], 5) + flt(248, 119))}
    <path d="M37 96H107M213 96H283" stroke="${WHITE}" stroke-width="2" opacity=".8"/>
    ${arrow(300, 62, 0, 30, '#c9634e', 8)}
    ${tag(248, 26, 'たかく うく', null, null, 13)}${tag(162, 58, 'ガラスの うき', 76, 90)}
    ${T(72, 232, 'まみず', 14)}${T(248, 232, 'しおみず', 14)}`);

  add('shist-halley', '320 232', 'ハレーの かんがえ。おなじ ばしょで おなじ おもさの みずの しおを はかって おき、なんびゃくねんか たってから また はかれば、しおが ふえた ぶんから ちきゅうの としが わかる', `
    ${bg(232, '#cfe6ec')}${cloud(30, 24, 0.7)}${wave(82, SEA, 232)}${wave(112, DEEP, 232, -10, 330)}${glint([[76, 100, 20], [222, 98, 20]])}
    <path d="M0 158Q80 148 160 156T320 152V232H0Z" fill="${SAND}"/><path d="M0 200Q80 194 160 200T320 196V232H0Z" fill="${SAND2}"/>
    ${jar(44, 190, 58, 82, 58, '#6fb0d6', salt([[34, 152], [54, 168], [36, 176]], 7))}
    ${jar(186, 190, 58, 82, 58, '#6fb0d6', salt([[174, 146], [196, 144], [184, 158], [204, 160], [170, 166], [192, 172], [174, 180], [206, 178], [186, 184]], 7))}
    ${person(114, 194, 1.6, { ...wig, top: '#8c4a40' })}<path d="M109 155H119L116 164H112Z" fill="${WHITE}"/>
    ${arrow(150, 98, 90, 72, '#e09d62', 9)}
    <path d="M268 164L258 194M284 164L294 194" stroke="#8a6449" stroke-width="6" stroke-linecap="round"/><circle cx="276" cy="130" r="38" fill="#a5754f"/><circle cx="275" cy="129" r="32" fill="${WHITE}"/><path d="M243.500 134q8 -5 16 0t16 0t16 0t15.700 0A32 32 0 0 1 243.500 134Z" fill="#8fc3de"/><path d="M275 100v6M275 152v6M246 129h6M298 129h6" stroke="#7a553c" stroke-width="2.500" stroke-linecap="round"/><path d="M275 129V109M275 129L288 137" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><circle cx="275" cy="129" r="3.500" fill="#c9634e"/>
    ${tag(114, 74, 'なんびゃくねん', null, null, 12.5)}${T(44, 220, 'いま', 14)}${T(186, 220, 'のち', 14)}${tag(262, 64, 'うみの とけい？', null, null, 12.5)}`);

  add('shist-joly', '320 226', '1899ねん、アイルランドの ジョリーが うみに たまった ナトリウムの りょうから、ちきゅうの としを 8000まん〜9000まんねんと みつもった', `
    ${bg(226, '#d5e4e4')}${cloud(40, 28, 0.8)}<path d="M0 84Q50 66 100 78T200 74T320 72V120H0Z" fill="#7fae82"/><path d="M0 98q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0V226H0Z" fill="${SEA}"/><path d="M0 146Q90 138 190 148V226H0Z" fill="${DEEP}"/>
    ${salt([[22, 116], [56, 124], [92, 114], [128, 126], [36, 142], [76, 148], [112, 144], [18, 168], [52, 172], [92, 170], [134, 164], [30, 212], [70, 215], [110, 212], [146, 216]], 7)}
    <path d="M320 92H206Q184 95 178 126T150 226H320Z" fill="#c9b48a"/><path d="M206 92Q184 95 178 126T150 226H172Q184 170 206 92Z" fill="#a98f66"/><path d="M320 92H206Q188 94 182 108Q240 101 320 106Z" fill="#8fb583"/>
    <rect x="198" y="26" width="116" height="66" rx="4" fill="#8a6449"/><rect x="203" y="31" width="106" height="56" rx="2" fill="#3f5f55"/><path d="M212 92L204 130M300 92L308 130" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/>
    ${shadow(256, 186, 26)}${person(256, 186, 2, { top: '#4a5a6c', bottom: '#5b5148', hair: '#6b4a35' })}<path d="M246 152L256 158L266 152V166L256 170L246 166Z" fill="${WHITE}"/><path d="M256 158V170" stroke="#b9ae98" stroke-width="1.500"/>
    ${T(256, 55, '8000まん〜', 15, '#fffdf8', 'middle', 700)}${T(256, 76, '9000まんねん', 15, '#fffdf8', 'middle', 700)}
    ${tag(82, 192, 'たまった ナトリウム', 92, 170, 12.5)}${T(248, 212, '1899ねん ジョリー', 13.5)}`);

  add('shist-joly-wrong', '320 236', 'ほんとうの ちきゅうの としは なんじゅうおくねんで、ジョリーの かずは 45ぶんの 1ほど。しおの いちぶが うみの そこに つもって でて いく ことを かんがえて いなかった', `
    ${bg(236, '#cfe6ec')}${cloud(236, 24, 0.9)}<path d="M0 60L34 18L74 62L96 78H0Z" fill="#8d9690"/><path d="M34 18L48 34L38 38L30 32L22 34Z" fill="${WHITE}"/>
    <path d="M100 78H320V200H60Z" fill="${SEA}"/><path d="M100 78q10 -4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0v5H100Z" fill="#a9d6e8"/><path d="M90 128H320V190H90Z" fill="${DEEP}"/>
    <path d="M0 58Q50 56 84 72Q106 82 116 112Q132 158 200 166T320 168V236H0Z" fill="#c4a67c"/><path d="M0 58Q50 56 84 72L92 77Q50 74 0 76Z" fill="#8fb583"/>
    <path d="M132 142Q154 162 200 166T320 168V180Q240 180 196 178T132 142Z" fill="#eee9dc"/><path d="M0 206Q120 192 320 204V236H0Z" fill="#a98a63"/>
    <path d="M22 60Q56 62 82 72L104 80Q96 84 88 78Q56 68 18 66Z" fill="#6fb0d6"/>
    ${salt([[44, 64], [68, 69], [92, 79], [120, 96], [164, 118], [168, 94], [196, 104], [230, 98], [268, 108], [300, 98], [246, 128], [262, 140], [240, 150], [272, 156]], 6)}
    ${salt([[192, 172], [208, 171], [224, 174], [240, 172], [256, 175], [272, 173], [288, 175], [306, 173]], 6, '#fffdf8', '#b9ae98')}
    ${arrow(150, 108, 116, 34, '#e09d62', 8)}${arrow(222, 164, 180, 36, '#c9634e', 9)}
    ${tag(150, 48, 'かわから はいる', 74, 69, 12.5)}${tag(158, 132, 'そこに つもる', null, null, 12.5)}
    ${T(160, 224, 'でて いく しおを わすれて いた', 14, '#fffdf8', 'middle', 700)}`);

  add('shist-marcet', '320 236', 'マルセは、かいすいの なかの えんそを しょうさんぎんと いう くすりで しろい つぶに して しずめ、はかった。どこの うみでも なかみの わりあいは おなじでは ないかと さいしょに いった', `
    ${lab(236, 176, '#cfd9d8')}
    <rect x="212" y="78" width="96" height="6" fill="${WOOD2}"/>${[['#c9634e', 224], ['#5f8a78', 248], ['#d9b45a', 272], ['#7d6480', 294]].map(([c, x]) => `<path d="M${x - 4} 48H${x + 4}V56Q${x + 9} 60 ${x + 9} 66V78H${x - 9}V66Q${x - 9} 60 ${x - 4} 56Z" fill="${WHITE}" opacity=".75"/><path d="M${x - 9} 66H${x + 9}V78H${x - 9}Z" fill="${c}"/><rect x="${x - 5}" y="44" width="10" height="5" rx="1" fill="#8a6449"/>`).join('')}
    ${person(76, 226, 2.8, { top: '#4f6472', hair: '#8a7a66', legs: false, arm: '<path d="M-6 -21L-8.600 -13" stroke="#4f6472" stroke-width="4" stroke-linecap="round"/><path d="M6 -21L15 -22L22.500 -43" stroke="#4f6472" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}<path d="M68 159H84L80 174H72Z" fill="${WHITE}"/><rect y="176" width="320" height="60" fill="${WOOD}"/><rect y="176" width="320" height="5" fill="#dcbb96"/>
    ${jar(186, 204, 96, 82, 58, '#7fb8d8', salt([[158, 190], [170, 194], [182, 189], [194, 195], [206, 190], [216, 194], [176, 198], [200, 199], [164, 199], [212, 199], [188, 197]], 7, WHITE, '#d3dde0') + salt([[172, 166], [190, 172], [178, 180], [202, 164], [198, 182], [168, 156]], 5))}
    <g transform="translate(-4 -26)"><path d="M152 122H166V134L161 142V146H157V142L152 134Z" fill="${WHITE}"/><path d="M153 130H165V134L161 141H157L153 134Z" fill="#d5dbe0"/><rect x="151" y="106" width="16" height="17" rx="6" fill="#c9634e"/><path d="M161 106Q167 106 167 112V118Q167 123 161 123Z" fill="#a84b3a"/><circle cx="147" cy="119" r="6" fill="#f3cfae"/></g>
    ${drop(155, 131, 3.5, 0, '#f4f7f8')}
    ${tag(206, 26, 'しょうさんぎん', 157, 107, 13)}${T(172, 226, 'えんそが しろい つぶに なって しずむ', 13.5)}`);

  {
    const col = (x, h) => { const b = 184, a = [h * 0.1, h * 0.3, h * 0.6], c = ['#e09d62', '#a9cfe4', '#4f86b8'], d = ['#bf7c42', '#86b3cd', '#3b6d9c']; let y = b, s = ''; a.forEach((q, i) => { y -= q; s += `<rect x="${x - 25}" y="${y.toFixed(1)}" width="50" height="${q.toFixed(1)}" fill="${c[i]}"/><rect x="${x + 11}" y="${y.toFixed(1)}" width="14" height="${q.toFixed(1)}" fill="${d[i]}"/>`; }); return `${shadow(x + 3, b + 4, 36, 5)}<rect x="${x - 30}" y="38" width="60" height="150" rx="6" fill="${WHITE}" opacity=".6"/>${s}<path d="M${x - 20} 50V176" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round" opacity=".55"/><rect x="${x - 33}" y="35" width="66" height="5" rx="2.500" fill="${WHITE}"/>`; };
    add('shist-forchhammer', '320 250', 'しおの こさは うみに よって ちがっても、しおの なかの せいぶんどうしの わりあいは どこでも ほぼ おなじ（いっていひの げんり）', `
      ${bg(250, '#cfe6ec')}${wave(84, '#a5cfe2', 250)}${wave(116, '#86bcd8', 250, -10, 330)}<path d="M108 82L122 62V82Z" fill="${WHITE}"/><path d="M104 82H130L125 90H109Z" fill="#a5754f"/><path d="M206 74Q212 62 224 66T236 76Z" fill="#7fae82"/>
      ${desk(172, 250)}
      ${col(54, 70)}${col(160, 100)}${col(266, 130)}
      ${T(54, 208, 'うすい うみ', 13)}${T(160, 208, 'ふつう', 13)}${T(266, 208, 'こい うみ', 13)}
      ${tag(160, 232, 'ぜんぶの りょうは ちがう、わりあいは おなじ', null, null, 12.5)}`);
  }

  {
    const mast = (x, y, h, w, n) => `<path d="M${x} ${y}V${y - h}" stroke="#6b4a35" stroke-width="2.600"/>${Array.from({ length: n }, (_, i) => { const t = y - h + 5 + i * (h - 8) / n, q = (h - 8) / n - 3, a = w * (0.7 + i * 0.15), b = a + 3; return `<path d="M${x - a} ${t}H${x + a}Q${x + b + 4} ${t + q / 2} ${x + b} ${t + q}H${x - b}Q${x - a + 4} ${t + q / 2} ${x - a} ${t}Z" fill="${WHITE}"/><path d="M${x + a * 0.4} ${t}H${x + a}Q${x + b + 4} ${t + q / 2} ${x + b} ${t + q}H${x + a * 0.5}Z" fill="#dcd5c4"/>`; }).join('')}`;
    let b = '', w = '';
    for (let r = 0; r < 7; r++) for (let c = 0; c < 11; c++) { b += `M${197 + c * 10} ${146 + r * 11.5}v3`; w += `M${197 + c * 10} ${142.5 + r * 11.5}v3`; }
    add('shist-challenger', '320 240', '1872〜1876ねん、イギリスの ちょうさせん チャレンジャーごうが せかいの うみを めぐり、あつめた 77の かいすいを ディトマーが 1884ねんに しらべた。どこの うみでも わりあいは ほとんど おなじだった', `
      ${bg(240, '#cfe6ec')}${cloud(286, 28, 0.9)}${cloud(28, 24, 0.7)}${wave(106, SEA, 240)}<path d="M0 150Q80 142 160 150T320 148V240H0Z" fill="${DEEP}"/><path d="M0 196Q80 188 160 196T320 192V240H0Z" fill="#336a9c"/>
      <path d="M44 88L20 62L44 46M196 88L228 74" stroke="#6b4a35" stroke-width="1.500" fill="none"/><path d="M196 86L226 74L166 36Z" fill="#efe8d8"/>
      ${mast(62, 88, 58, 15, 3)}<rect x="84" y="62" width="11" height="26" fill="#4a4f52"/><rect x="84" y="62" width="11" height="5" fill="#c9634e"/>${mast(118, 88, 70, 19, 3)}${mast(164, 88, 60, 15, 3)}
      <path d="M38 84H200Q194 104 184 112H56Q44 104 38 84Z" fill="#3f4a52"/><path d="M39 87H199L196 94H42Z" fill="${WHITE}"/><path d="M54 90.500h.1M72 90.500h.1M90 90.500h.1M108 90.500h.1M126 90.500h.1M144 90.500h.1M162 90.500h.1M180 90.500h.1" stroke="#3f4a52" stroke-width="4" stroke-linecap="square"/>
      <path d="M46 107q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0V118H46Z" fill="${SEA}"/>
      <path d="M50 88H34V196" stroke="#efe8d8" stroke-width="1.800" fill="none"/><rect x="27" y="194" width="14" height="26" rx="4" fill="#e0b24c"/><path d="M36 194Q41 194 41 199V215Q41 220 36 220Z" fill="#b98a34"/><rect x="29" y="201" width="10" height="11" rx="2" fill="#a9d6e8"/>
      <rect x="184" y="134" width="126" height="92" rx="6" fill="#7a553c"/><rect x="188" y="138" width="118" height="84" rx="4" fill="#e9d6b4"/><path d="${w}" stroke="#a97f5a" stroke-width="3"/><path d="${b}" stroke="#4f9ccb" stroke-width="6.500" stroke-linecap="round"/>
      ${tag(246, 121, '77の かいすい', null, null, 13)}${tag(110, 136, 'チャレンジャーごう', 110, 104, 13)}`);
  }

  add('shist-knudsen', '320 226', 'わりあいが おなじなら、えんその りょうだけ はかれば ぜんたいが わかる。えんぶん ＝ 1.805 × えんそりょう ＋ 0.030。この しきは やく 65ねん つかわれた', `
    ${lab(226, 176, '#d8e0d6')}
    <rect x="134" y="28" width="176" height="96" rx="5" fill="#8a6449"/><rect x="140" y="34" width="164" height="84" rx="2" fill="#3f5f55"/><path d="M140 34H304V44Q220 50 140 90Z" fill="${WHITE}" opacity=".06"/><path d="M146 120H190" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <rect x="20" y="186" width="84" height="7" rx="3" fill="#5d6c75"/><path d="M28 188V22" stroke="#6f7f88" stroke-width="5" stroke-linecap="round"/><path d="M28 56H60" stroke="#6f7f88" stroke-width="4"/>
    <rect x="57" y="20" width="14" height="84" rx="3" fill="${WHITE}" opacity=".85"/><rect x="59" y="44" width="10" height="58" fill="#c9d6dc"/><path d="M59 30h5M59 40h5M59 50h5M59 60h5M59 70h5M59 80h5M59 90h5" stroke="#7d8793" stroke-width="1.200"/><path d="M62 104H66V116H62Z" fill="${WHITE}"/><path d="M55 109H73" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>${drop(64, 124, 3.2, 0, '#eef3f5')}
    <path d="M56 130H72V146L94 180Q97 186 90 186H38Q31 186 34 180L56 146Z" fill="${WHITE}" opacity=".7"/><path d="M50 156H78L92 180Q94 184 89 184H39Q34 184 36 180Z" fill="#7fb8d8"/><path d="M70 156H78L92 180Q94 184 89 184H76Z" fill="#5b9fca"/>${salt([[50, 180], [60, 177], [70, 180], [80, 178], [58, 168], [70, 166]], 6)}<rect x="53" y="127" width="22" height="4.500" rx="2" fill="${WHITE}"/>
    ${person(272, 215, 2.1, { top: '#5a5f70', hair: '#8a7a66', legs: false, arm: '<path d="M-6 -21.500L-13 -26L-20 -36M6 -21.500L8.600 -13.500" stroke="#5a5f70" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-21" cy="-38" r="1.900" fill="#f3cfae"/>' })}<rect y="176" x="120" width="200" height="50" fill="${WOOD}"/><rect y="176" x="120" width="200" height="5" fill="#dcbb96"/><path d="M120 202H320" stroke="${WOOD2}" stroke-width="1.200" opacity=".5"/>
    ${T(222, 66, 'えんぶん ＝', 15, '#fffdf8')}${T(222, 94, '1.805×えんそ＋0.030', 14, '#fffdf8', 'middle', 700)}
    ${T(64, 212, 'えんそだけ はかる', 12.5)}${T(222, 212, 'やく 65ねん つかわれた', 13)}
    `);

  {
    const cell = (x, c, on, s) => `${on ? `<circle cx="${x}" cy="46" r="30" fill="#f8dc7c" opacity=".35"/><path d="M${x} 10V17M${x - 27} 22L${x - 22} 27M${x + 27} 22L${x + 22} 27M${x - 37} 46H${x - 30}M${x + 37} 46H${x + 30}" stroke="#e5a93a" stroke-width="3" stroke-linecap="round"/>` : ''}
      <path d="M${x - 8} 70H${x - 15}V56H${x - 24}V92M${x + 8} 70H${x + 24}V92" stroke="#c9634e" stroke-width="2.500" fill="none"/><rect x="${x - 30}" y="64" width="12" height="20" rx="2" fill="#3f4a52"/><rect x="${x - 30}" y="64" width="12" height="7" rx="2" fill="#e0b24c"/><rect x="${x - 27}" y="61" width="6" height="4" fill="#b7bdbf"/>${jar(x, 204, 86, 90, 68, c, s)}<rect x="${x - 28}" y="90" width="8" height="98" rx="2" fill="#5d6c75"/><rect x="${x + 20}" y="90" width="8" height="98" rx="2" fill="#5d6c75"/><path d="M${x - 26} 92V186M${x + 22} 92V186" stroke="#93a3ab" stroke-width="2"/>
      <path d="M${x} 30A16 16 0 0 1 ${x + 9} 59V64H${x - 9}V59A16 16 0 0 1 ${x} 30Z" fill="${on ? '#f6cf5c' : '#eef0ea'}"/><path d="M${x - 5} 60L${x - 4} 48L${x} 53L${x + 4} 48L${x + 5} 60" stroke="${on ? '#fffdf8' : '#8b98a2'}" stroke-width="1.800" fill="none"/><rect x="${x - 9}" y="63" width="18" height="11" rx="2" fill="#6f7f88"/>`;
    const bolt = (x, y) => `<path d="M${x + 3} ${y - 11}L${x - 6} ${y + 2}H${x}L${x - 3} ${y + 11}L${x + 7} ${y - 3}H${x + 1}Z" fill="#f6cf5c"/>`;
    add('shist-conductivity', '320 244', 'しおが とけた みずほど でんきを とおしやすい。いまの えんぶんは、でんきの とおりやすさで きめる（じつようえんぶん）。たんいは ない', `
      ${bg(244, '#b9c5cc')}<path d="M0 0H320V120H0Z" fill="#c5d0d5"/>${desk(184, 244, '#c9a27c')}
      ${cell(82, '#d9edf4', 0, '')}${cell(238, SEA, 1, salt([[204, 150], [272, 144], [206, 182], [274, 190], [238, 194], [204, 196]], 6) + bolt(230, 164) + bolt(247, 164))}
      ${T(82, 221, 'まみず', 13.5, '', 'middle', 700)}${T(82, 237, 'とおしにくい', 12.5)}${T(238, 221, 'しおみず', 13.5, '', 'middle', 700)}${T(238, 237, 'とおしやすい', 12.5)}`);
  }

  {
    const scale = (x, w) => `<path d="M${x - w / 2} 158H${x + w / 2}L${x + w / 2 + 6} 184H${x - w / 2 - 6}Z" fill="#e8ebe8"/><path d="M${x + w * 0.3} 158H${x + w / 2}L${x + w / 2 + 6} 184H${x + w * 0.34}Z" fill="#c3ccce"/><rect x="${x - w / 2 - 4}" y="152" width="${w + 8}" height="7" rx="3" fill="#8b9aa2"/><rect x="${x - 27}" y="163" width="54" height="16" rx="3" fill="#35505a"/>`;
    add('shist-teos', '320 226', '2009ねん、あたらしい かいすいの しき TEOS-10 が きまり、えんぶんは ふたたび かいすい 1キログラムあたり なんグラムで あらわす ことに なった', `
      ${lab(226, 184, '#d3e0e6')}<rect x="14" y="44" width="292" height="66" rx="4" fill="${WHITE}"/><path d="M18 48H302V106H18Z" fill="#cfe6ec"/><path d="M18 80q10 -4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t24 0V106H18Z" fill="#8fc3de"/><path d="M160 46V108" stroke="${WHITE}" stroke-width="5"/>
      ${scale(82, 86)}${jar(82, 152, 62, 78, 58, SEA, salt([[64, 112], [96, 108], [78, 124], [100, 130], [66, 138], [88, 142]], 5))}
      ${arrow(178, 140, 90, 34, '#e09d62', 9)}
      ${scale(240, 86)}<path d="M200 140H280Q276 152 262 152H218Q204 152 200 140Z" fill="${WHITE}"/><path d="M252 140H280Q276 152 262 152H246Z" fill="#cfd8da"/><path d="M212 140Q226 118 240 116Q256 118 268 140Z" fill="${WHITE}"/><path d="M240 116Q256 118 268 140H244Q250 128 240 116Z" fill="#dbe4e7"/>${salt([[226, 134], [238, 125], [240, 136], [252, 133]], 5)}
      ${T(82, 175.500, '1kg', 13, '#c8f0d0', 'middle', 700)}${T(240, 175.500, '？g', 13, '#c8f0d0', 'middle', 700)}
      ${tag(160, 23, '2009ねん TEOS-10', null, null, 14)}${T(82, 209, 'かいすい 1キログラム', 13)}${T(240, 209, 'しおは なんグラム？', 13)}`);
  }

  add('shist-argo', '320 284', 'アルゴフロートは やく 10にちごとに ふかさ 2000メートルまで しずみ、すいおん・えんぶん・あつりょくを はかりながら 7じかんほどで うきあがる。せかいで 3000だい いじょう', `
    <defs><linearGradient id="shist-argo-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb4d8"/><stop offset=".45" stop-color="#3a78ac"/><stop offset="1" stop-color="#1f3f6c"/></linearGradient></defs>
    ${bg(284, '#d8eaee')}${sun(286, 22, 10)}${cloud(150, 20, 0.7)}${wave(48, 'url(#shist-argo-w)', 284)}<path d="M0 48q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0v4q-10 -4 -20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0Z" fill="${WHITE}" opacity=".7"/>
    <path d="M58 70V222Q58 240 78 240H214Q232 240 232 222V72" stroke="#d6ecf5" stroke-width="2.500" stroke-dasharray="5 6" fill="none" stroke-linecap="round"/>
    <path d="M8 240H44M276 240H312" stroke="#d6ecf5" stroke-width="2" opacity=".6"/>
    <path d="M106 92q8 -9 17 0q-9 9 -17 0ZM106 92l-7 -5v10Z" fill="#f0a457"/><path d="M146 108q8 -9 17 0q-9 9 -17 0ZM146 108l-7 -5v10Z" fill="#f0a457"/>
    ${arrow(58, 178, 180, 34, WHITE, 9)}${arrow(232, 92, 0, 32, '#f6cf5c', 9)}
    ${argo(58, 62)}${argo(145, 240, 1.1)}${argo(232, 176)}
    <path d="M246 164q7 -5 7 -12M250 170q12 -6 13 -20" stroke="#f6cf5c" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    ${tag(146, 178, 'はかりながら うく', null, null, 13)}${tag(272, 257, '2000m', null, null, 13)}${tag(58, 126, '10にちごと', null, null, 13)}`);

  add('shist-satellite', '320 236', '2009ねんに ヨーロッパの えいせい SMOS、2011ねんに アメリカと アルゼンチンの えいせい アクエリアスが うちあげられ、うちゅうから うみの ひょうめんの えんぶんを はかった', `
    ${bg(236, '#28345a')}<path d="M16 60h.1M52 14h.1M120 24h.1M160 58h.1M196 14h.1M306 66h.1M148 104h.1M18 120h.1M300 128h.1M208 46h.1" stroke="${WHITE}" stroke-width="2.400" stroke-linecap="round"/>
    <path d="M0 176Q160 116 320 176V236H0Z" fill="#7fb6da"/><path d="M0 182Q160 122 320 182V236H0Z" fill="${SEA}"/><path d="M0 206Q160 150 320 206V236H0Z" fill="${DEEP}"/>
    <path d="M0 182Q24 172 46 167Q50 178 36 184T22 204T0 208Z" fill="#8fb583"/><path d="M320 182Q300 173 284 169Q276 180 290 186T300 200T320 204Z" fill="#8fb583"/>
    <path d="M82 100L58 176Q84 184 116 174Z" fill="#f6cf5c" opacity=".35"/><path d="M238 100L206 174Q236 184 264 176Z" fill="#f6cf5c" opacity=".35"/><ellipse cx="87" cy="174" rx="29" ry="7" fill="#f6cf5c" opacity=".55"/><ellipse cx="235" cy="174" rx="29" ry="7" fill="#f6cf5c" opacity=".55"/>
    ${smos(82, 72, 1.1)}${aqua(238, 70, 1.1)}
    ${salt([[78, 174], [94, 171], [104, 176], [222, 175], [236, 171], [250, 176]], 5)}
    ${tag(80, 30, '2009 スモス', null, null, 13)}${tag(238, 30, '2011 アクエリアス', null, null, 13)}
    ${tag(160, 214, 'うみの ひょうめんの えんぶん', null, null, 13)}`);

  add('shist-people', '320 280', 'うみの しおの はかりかたを すこしずつ かえた ひとたち。むかしは かんがえる・おもさで くらべる、1800ねんだいは ぎんで せいぶんを わける、1900ねんだい いこうは えんその しき・でんき・ロボット・えいせい', `
    ${bg(90, '#ead9b4')}<rect y="70" width="320" height="22" fill="#cdb07c"/><rect y="90" width="320" height="92" fill="#c9d3d6"/><rect y="160" width="320" height="22" fill="#a97f5a"/><rect y="182" width="320" height="98" fill="#33406a"/>${wave(250, DEEP, 280)}
    ${greek(200, 82, 1.35)}${person(244, 82, 1.35, wig)}${jar(290, 82, 32, 58, 40, SEA, `<rect x="288" y="26" width="5" height="26" rx="2" fill="${WHITE}"/><circle cx="290.500" cy="58" r="7" fill="${WHITE}" opacity=".9"/><path d="M284 61A7 7 0 0 0 297 61Z" fill="#6f7f88"/>`)}
    ${person(212, 172, 1.35, { top: '#4f6472', hair: '#8a7a66' })}${jar(272, 172, 50, 48, 34, '#7fb8d8', salt([[256, 164], [266, 166], [276, 163], [286, 166], [262, 157], [280, 156], [271, 150]], 5))}<path d="M266 100H278V112L274 118H270L266 112Z" fill="${WHITE}"/><rect x="265" y="95" width="14" height="8" rx="3" fill="#c9634e"/>${drop(272, 126, 3, 0, WHITE)}
    <path d="M176 196h.1M210 204h.1M312 200h.1M238 192h.1" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round"/>${smos(276, 204, 0.72)}<path d="M276 226L262 252H290Z" fill="#f6cf5c" opacity=".4"/>${argo(236, 247, 0.72)}
    <path d="M192 214A9 9 0 0 1 197 230V234H187V230A9 9 0 0 1 192 214Z" fill="#f6cf5c"/><rect x="187" y="233" width="10" height="6" rx="1.500" fill="#93a3ab"/><path d="M189 239V266M195 239V266" stroke="#c9634e" stroke-width="2"/>
    ${T(14, 32, '〜1700ねんだい', 15, '', 'start', 700)}${T(14, 56, 'かんがえる・おもさ', 13.5, '', 'start')}
    ${T(14, 122, '1800ねんだい', 15, '', 'start', 700)}${T(14, 146, 'ぎんで わける', 13.5, '', 'start')}
    ${T(14, 204, '1900ねん〜', 15, '#fffdf8', 'start', 700)}${T(14, 223, 'でんき・ロボット・', 13.5, '#fffdf8', 'start')}${T(14, 241, 'えいせい', 13.5, '#fffdf8', 'start')}`);

  {
    const mini = [
      `<path d="M-10 6q-3 -6 0 -11M0 6q-3 -6 0 -11M10 6q-3 -6 0 -11" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M-15 9q7.500 -4 15 0t15 0L10 15H-10Z" fill="${SEA}"/><circle cy="-11" r="4" fill="#f2b84a"/>`,
      `<path d="M-9 -4H9V13H-9Z" fill="${SEA}"/><path d="M-9 -9V14H9V-9" stroke="${WHITE}" stroke-width="2" fill="none"/><path d="M0 -14V2" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/><circle cy="4" r="5" fill="${WHITE}"/>`,
      `<circle r="12" fill="${WHITE}"/><path d="M-12 1q6 -4 12 0t12 0A12 12 0 0 1 -12 1Z" fill="#8fc3de"/><path d="M0 0V-8M0 0L5 3" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`,
      `<path d="M-10 -2H10V13H-10Z" fill="#7fb8d8"/><path d="M-10 -5V13H10V-5" stroke="${WHITE}" stroke-width="2" fill="none"/>${salt([[-5, 9], [1, 10], [6, 8], [-1, 4]], 4)}<path d="M-3 -15H3V-9L0 -5L-3 -9Z" fill="#c9634e"/>`,
      `${[[-9, 11], [0, 16], [9, 21]].map(([x, h]) => `<rect x="${x - 3.5}" y="${11 - h}" width="7" height="${(h * 0.6).toFixed(1)}" fill="#4f86b8"/><rect x="${x - 3.5}" y="${(11 - h * 0.4).toFixed(1)}" width="7" height="${(h * 0.3).toFixed(1)}" fill="${WHITE}"/><rect x="${x - 3.5}" y="${(11 - h * 0.1).toFixed(1)}" width="7" height="${(h * 0.1).toFixed(1)}" fill="#c9634e"/>`).join('')}`,
      `<path d="M-13 3H13L9 10H-9Z" fill="#3f4a52"/><path d="M-6 3V-12M4 3V-13" stroke="#6b4a35" stroke-width="1.800"/><path d="M-11 -10H-2L-1 0H-12ZM0 -11H9L10 0H-1Z" fill="${WHITE}"/><path d="M-15 11q5 -3 10 0t10 0t10 0" stroke="${WHITE}" stroke-width="2" fill="none"/>`,
      `<circle r="12" fill="${SEA}"/><path d="M-10 -5Q-4 -12 2 -9Q4 -3 -2 -1T-6 6Q-11 2 -10 -5ZM4 3Q10 0 11 4Q8 10 4 10Z" fill="#8fb583"/><path d="M6 -14L14 -6M14 -14L6 -6" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/>`,
      `<path d="M-4 -12H4V-4L11 10Q12 13 9 13H-9Q-12 13 -11 10L-4 -4Z" fill="${WHITE}"/><path d="M-7 3H7L10 10Q11 12 9 12H-9Q-11 12 -10 10Z" fill="${SEA}"/>`,
      `<path d="M0 -13A9 9 0 0 1 5 3V6H-5V3A9 9 0 0 1 0 -13Z" fill="#f6cf5c"/><rect x="-5" y="6" width="10" height="7" rx="2" fill="${WHITE}"/><path d="M1 -9L-3 -3H0L-1 2L4 -5H1Z" fill="${WHITE}"/>`,
      argo(0, 4, 0.52), smos(0, -4, 0.4)];
    const rows = [['まえ4せいき', 'アリストテレス', 'みずだけ のぼり つちが のこる', '#d3a05a'], ['1674', 'ボイル', 'おもさ（みつど）で くらべる', '#a5754f'], ['1715', 'ハレー', 'うみの しおを とけいに', '#a5754f'], ['1819', 'マルセ', 'わりあいは どこも おなじ？', '#6d8896'], ['1865', 'フォルヒハンマー', 'いっていひの げんり', '#e0b87c'], ['1884', 'ディトマー', 'チャレンジャーごうの 77の みず', '#7fb0cb'], ['1899', 'ジョリー', 'ちきゅうの とし（まちがい）', '#c9634e'], ['1902ごろ', 'クヌーセン', 'えんそりょうの しき', '#6d8896'], ['1978', 'じつようえんぶん', 'でんきで はかる', '#4f8a72'], ['2000', 'アルゴけいかく', 'ロボットで はかる', '#2f5f8c'], ['2009', 'スモス・TEOS-10', 'えいせい・グラムに もどる', '#28345a']];
    const B = ['#ecdcb8', '#e6d2ab', '#e6d2ab', '#d5dedd', '#d5dedd', '#d5dedd', '#d5dedd', '#c3dce6', '#c3dce6', '#b3d2e2', '#b3d2e2'];
    add('shist-timeline', '320 562', 'うみの しおの はかりかたの ねんぴょう。まえ4せいき アリストテレス、1674ねん ボイル、1715ねん ハレー、1819ねん マルセ、1865ねん フォルヒハンマー、1884ねん ディトマー、1899ねん ジョリー、1902ねんごろ クヌーセン、1978ねん じつようえんぶん、2000ねん アルゴ、2009ねん スモスと TEOS-10', `
      ${rows.map((_, i) => `<rect y="${i * 49}" width="320" height="${i > 9 ? 73 : 50}" fill="${B[i]}"/>`).join('')}${wave(544, '#7fb0cb', 562)}
      <path d="M102 26V518" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>
      ${rows.map(([y, n, t, c], i) => { const Y = 27 + i * 49; return `<circle cx="102" cy="${Y}" r="20" fill="${WHITE}"/><circle cx="102" cy="${Y}" r="18" fill="${c}"/><g transform="translate(102 ${Y})">${mini[i]}</g>${T(78, Y + 5, y, i ? 14.5 : 12, '', 'end', 700)}${T(129, Y - 3, n, 13.5, '', 'start', 700)}${T(129, Y + 14, t, 12, '', 'start')}`; }).join('')}`);
  }

  {
    const egg = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -17C8 -17 13 -5 13 3A13 13 0 0 1 -13 3C-13 -5 -8 -17 0 -17Z" fill="#f3dcc0"/><path d="M4 -15.500C10 -12 13 -3 13 3A13 13 0 0 1 -4 15.500C8 12 9 -4 4 -15.500Z" fill="#dcb992"/><ellipse cx="-5" cy="-5" rx="3" ry="5" fill="${WHITE}" opacity=".6"/></g>`;
    add('shist-look', '320 238', 'みてみよう。おとなと いっしょに、みずだけの コップと しおを とかした コップに なまたまごを そっと いれ、どちらで うくか よそうしてから みる。さわったら てを あらい、しおみずは のまない', `
      ${bg(238, '#e9ddc9')}<rect x="112" y="14" width="96" height="58" rx="4" fill="${WHITE}"/><path d="M117 19H203V67H117Z" fill="#cfe6ec"/><path d="M160 17V69" stroke="${WHITE}" stroke-width="4"/>${plant(188, 68)}
      <path d="M0 96H320V178H0Z" fill="#d6e2dc"/><path d="M64 96V178M128 96V178M192 96V178M256 96V178M0 136H320" stroke="${WHITE}" stroke-width="2" opacity=".7"/>
      ${person(130, 212, 2.7, { top: '#5f9f7f', long: true, legs: false })}${person(192, 212, 2.05, { top: '#e5b844', legs: false })}
      ${desk(168, 238)}
      ${jar(68, 196, 72, 94, 74, '#d3eaf2', egg(70, 178, 78))}${jar(256, 196, 72, 94, 74, '#7fb8d8', salt([[232, 152], [278, 158], [236, 178], [262, 170], [276, 184], [250, 186], [284, 140]], 4) + egg(256, 124, 8) + `<path d="M223 128H289V122Q256 126 223 122Z" fill="#7fb8d8" opacity=".45"/>`)}
      <path d="M150 182Q160 178 170 182L168 192H152Z" fill="${WHITE}"/><path d="M154 182q6 -10 12 0z" fill="#f7f9f9"/><path d="M164 178L184 170" stroke="#8b9aa2" stroke-width="3" stroke-linecap="round"/><ellipse cx="163" cy="179" rx="5" ry="3" fill="#aeb9be"/>
      ${T(68, 213, 'みずだけ', 13.5, '', 'middle', 700)}${T(256, 213, 'しおみず', 13.5, '', 'middle', 700)}${T(160, 230, 'どっちで うくかな？ てを あらおう', 13)}`);
  }

  // ---------- 「うみ」の ことば ----------
  const board = (x, y, w, h) => `<path d="M${x - w * 0.28} ${y + h - 4}V${y + h + 24}M${x + w * 0.28} ${y + h - 4}V${y + h + 24}" stroke="#7d553a" stroke-width="7" stroke-linecap="round"/><rect x="${x - w / 2 + 3}" y="${y + 4}" width="${w}" height="${h}" rx="6" fill="#7d553a" opacity=".5"/><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="6" fill="#e6c898"/><path d="M${x - w / 2 + 6} ${y + 12}H${x + w / 2 - 14}M${x - w / 2 + 16} ${y + h - 9}H${x + w / 2 - 6}" stroke="#cda876" stroke-width="2" stroke-linecap="round"/>`;
  add('sword-oomi', '320 226', '「うみ」は「おおみ（おおきな みず）」が つまった ことば、と いう せつが ある。たしかな ことは わかって いない', `
    ${bg(226, '#cfe6ec')}${sun(160, 28, 12)}${cloud(40, 26, 0.9)}${cloud(270, 22, 0.8)}
    <path d="M0 58H320V170H0Z" fill="${DEEP}"/>${wave(82, SEA, 180)}${wave(116, '#7ab6d8', 190, -10, 330)}${glint([[8, 70, 30], [150, 74, 26], [262, 72, 34], [142, 104, 30]])}
    <path d="M0 164Q80 146 160 156T320 150V226H0Z" fill="${WHITE}"/><path d="M0 171Q80 153 160 163T320 157V226H0Z" fill="${SAND}"/><path d="M0 200Q80 190 160 196T320 192V226H0Z" fill="${SAND2}"/>
    ${board(66, 92, 112, 68)}${board(262, 98, 92, 56)}
    ${arrow(206, 134, 90, 62, '#e09d62', 11)}
    ${person(167, 196, 1.15, { top: '#f2ead8', bottom: '#8a6f58', hair: '#2f2c2a' })}
    ${T(66, 125, 'おおみ', 27, '', 'middle', 700)}${T(66, 148, 'おおきな みず', 13)}${T(262, 136, 'うみ', 28, '', 'middle', 700)}
    ${tag(168, 108, 'つまる？', null, null, 13)}${T(160, 217, 'せつの ひとつ（たしかでは ない）', 13.5)}`);

  add('sword-kojiki', '320 240', '712ねんの こじきの うたには、うみを「宇美」と かいた れいが ある。「う」と「み」の おとの かんじを かりて いる', `
    ${bg(240, '#e2d3b6')}<path d="M0 0H12V130H0ZM308 0H320V130H308ZM0 0H320V10H0Z" fill="#8a6449"/><path d="M20 18H112V112H20Z" fill="#8a6449"/><path d="M24 22H108V108H24Z" fill="#cfe6ec"/><path d="M24 78q7 -4 14 0t14 0t14 0t14 0t14 0t14 0V108H24Z" fill="${SEA}"/><path d="M66 20V110" stroke="#8a6449" stroke-width="3"/>
    <rect y="130" width="320" height="110" fill="#c3a878"/><path d="M0 130H320V135H0Z" fill="#a98a5c"/><path d="M0 188H320" stroke="#a98a5c" stroke-width="2"/>
    ${person(64, 206, 2.4, { top: '#5f8a78', bottom: '#5f8a78', hair: '#2f2c2a', legs: false })}<path d="M53 109Q52 98 64 98T75 109Z" fill="#2f2c2a"/><path d="M66 100Q63 84 72 84Q78 88 71 101Z" fill="#2f2c2a"/><path d="M54 150L64 162L74 150" stroke="${WHITE}" stroke-width="3" fill="none"/>
    <rect x="12" y="178" width="106" height="9" rx="2" fill="#a5754f"/><path d="M20 187H30V206H20ZM100 187H110V206H100Z" fill="#7d553a"/><path d="M36 170H60V178H34Z" fill="#3f4a52"/><path d="M40 172H52" stroke="#1f2428" stroke-width="3" stroke-linecap="round"/><path d="M78 176L98 148" stroke="#c9a45a" stroke-width="4" stroke-linecap="round"/><path d="M79 175L74 180L77 172Z" fill="#2f2c2a" stroke="#2f2c2a" stroke-width="2"/>
    ${shadow(222, 214, 88, 6)}<rect x="146" y="28" width="150" height="180" fill="#fbf3dc"/><path d="M146 28H296V34H146Z" fill="#e2d2a8"/><path d="M182 34V208M260 34V208" stroke="#dcc99c" stroke-width="1.500"/><rect x="138" y="20" width="14" height="196" rx="6" fill="#a5754f"/><path d="M147 20Q152 20 152 26V210Q152 216 147 216Z" fill="#7d553a"/><rect x="290" y="20" width="14" height="196" rx="6" fill="#a5754f"/><path d="M299 20Q304 20 304 26V210Q304 216 299 216Z" fill="#7d553a"/>
    <rect x="203" y="130" width="38" height="72" rx="8" fill="#a9d2e4" opacity=".7"/>
    ${'伊勢の宇美'.split('').map((c, i) => T(222, 62 + i * 33 + (i > 2 ? 2 : 0), c, 27, i > 2 ? '#2f5f8c' : '#2f2c2a', 'middle', 700)).join('')}
    ${T(252, 158, 'う', 15, '#2f5f8c', 'middle', 700)}${T(252, 191, 'み', 15, '#2f5f8c', 'middle', 700)}
    ${tag(72, 224, '712ねん こじき', null, null, 13.5)}`);
  })();
