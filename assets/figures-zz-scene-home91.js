// 場面の図：リモコンと ブルートゥースの れきし（remote-bluetooth-history の 24枚）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, plant, person, add } = window.AHA_SCENE;
  const lb = s => `<g class="lb">${s}</g>`;
  const RED = '#c9634e', LIT = '#ee8a78', BLUE = '#4f8fc4', GOLD = '#e5b844', GREEN = '#5f9f7f', SKIN = '#f3cfae', SK2 = '#dfb08e', PUR = '#8f7fc0', ALU = '#dfe6e8';
  const f1 = n => +n.toFixed(1);
  const R = (x, y, w, h, c, rx = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${rx}"` : ''} fill="${c}"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const G = (x, y, s, r, b) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${b}</g>`;
  const wave = (x, y, r, c = BLUE, w = 3) => `<path d="M${x} ${y - r}Q${f1(x + r * 0.7)} ${y} ${x} ${y + r}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const waves = (x, y, c, r = [7, 12, 17], d = 10, w = 3) => r.map((q, i) => wave(x + i * d, y, q, c, w)).join('');
  // うで。l と r は 手の ばしょ（person の 中の ざひょう）
  const arms = (c, l, r) => `<path d="M-6 -21.500L${l[0]} ${l[1]}M6 -21.500L${r[0]} ${r[1]}" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="2.200" fill="${SKIN}"/><circle cx="${r[0]}" cy="${r[1]}" r="2.200" fill="${SKIN}"/>`;
  const man = (x, y, s, o = {}, ex = '') => person(x, y, s, o) + (ex ? G(x, y, s, 0, ex) : '');
  const suit = (tie = RED) => `<path d="M-3 -24H3L0 -16.500Z" fill="${WHITE}"/><path d="M-.8 -23.500H.8L1.200 -18.500L0 -17L-1.200 -18.500Z" fill="${tie}"/>`;
  const must = c => `<path d="M-2.800 -28.300Q0 -29.700 2.800 -28.300" stroke="${c}" stroke-width="1.500" fill="none" stroke-linecap="round"/>`;
  const remote = (x, y, s, r = 0, lit = LIT) => G(x, y, s, r, `<path d="M-6 -56H6V-51H-6Z" fill="${lit}"/><path d="M-16 -44Q-16 -52 -8 -52H8Q16 -52 16 -44V44Q16 52 8 52H-8Q-16 52 -16 44Z" fill="#4a5056"/><path d="M8 -52Q16 -52 16 -44V44Q16 52 8 52Q12 48 12 42V-44Q12 -50 8 -52Z" fill="#33383d"/><circle cy="-38" r="5" fill="${RED}"/>${rep(3, i => [-8, 0, 8].map(a => `<circle cx="${a}" cy="${-22 + i * 11}" r="3.400" fill="#dfe5e7"/>`).join(''))}<rect x="-10" y="14" width="7" height="18" rx="3.500" fill="#6a98bd"/><rect x="3" y="14" width="7" height="18" rx="3.500" fill="${GOLD}"/>`);
  // むかしの テレビ。右に つまみ。画面は 白黒（col で カラー）
  const tvR = (x, y, w, h, o = {}) => {
    const { col = false, legs = 14, c = ['#a8744f', '#c08d64', '#7d5438'] } = o, sw = w * 0.68, sx = x + w * 0.05, sy = y + h * 0.1, sh = h * 0.8, px = x + w * 0.87, r = Math.min(w * 0.075, h * 0.12);
    const p = col ? ['#9fd0e4', '#7fb27c', '#f2cf6b', '#d9694f'] : ['#ccd4d2', '#8f9c9d', '#f1f2ec', '#6d797b'];
    const knob = (cy, q) => `<circle cx="${f1(px)}" cy="${f1(cy)}" r="${f1(q)}" fill="#e8dcc0"/><circle cx="${f1(px)}" cy="${f1(cy)}" r="${f1(q * 0.62)}" fill="#b9a27c"/><path d="M${f1(px)} ${f1(cy)}l${f1(q * 0.5)} ${f1(-q * 0.7)}" stroke="${INK}" stroke-width="${f1(Math.max(1, q * 0.2))}"/>`;
    return `${legs ? `<path d="M${f1(x + w * 0.12)} ${y + h - 1}l${-legs * 0.35} ${legs + 1}M${f1(x + w * 0.88)} ${y + h - 1}l${legs * 0.35} ${legs + 1}" stroke="${c[2]}" stroke-width="${f1(w * 0.035)}" stroke-linecap="round"/>` : ''}${R(x, y, w, h, c[0], 5)}${R(x + 1, y, w - 2, h * 0.05 + 1, c[1], 2)}${R(x, y + h * 0.94, w, h * 0.06, c[2], 2)}${R(x + w * 0.76, y + h * 0.1, w * 0.2, h * 0.8, c[2], 3)}
    ${R(sx, sy, sw, sh, '#2f3336', f1(h * 0.14))}<rect x="${f1(sx + 3)}" y="${f1(sy + 3)}" width="${f1(sw - 6)}" height="${f1(sh - 6)}" rx="${f1(h * 0.11)}" fill="${p[0]}"/><path d="M${f1(sx + 3)} ${f1(sy + sh * 0.66)}Q${f1(sx + sw * 0.35)} ${f1(sy + sh * 0.44)} ${f1(sx + sw - 3)} ${f1(sy + sh * 0.7)}V${f1(sy + sh - 3 - h * 0.11)}Q${f1(sx + sw - 3)} ${f1(sy + sh - 3)} ${f1(sx + sw - 3 - h * 0.11)} ${f1(sy + sh - 3)}H${f1(sx + 3 + h * 0.11)}Q${f1(sx + 3)} ${f1(sy + sh - 3)} ${f1(sx + 3)} ${f1(sy + sh - 3 - h * 0.11)}Z" fill="${p[1]}"/><circle cx="${f1(sx + sw * 0.74)}" cy="${f1(sy + sh * 0.28)}" r="${f1(h * 0.08)}" fill="${p[2]}"/><path d="M${f1(sx + sw * 0.3)} ${f1(sy + sh * 0.62)}v${f1(-h * 0.13)}l${f1(h * 0.12)} ${f1(-h * 0.1)}l${f1(h * 0.12)} ${f1(h * 0.1)}v${f1(h * 0.13)}z" fill="${p[3]}"/><path d="M${f1(sx + sw * 0.14)} ${f1(sy + 6)}H${f1(sx + sw * 0.36)}L${f1(sx + sw * 0.1)} ${f1(sy + sh * 0.6)}V${f1(sy + sh * 0.14)}Z" fill="${WHITE}" opacity=".22"/>
    ${knob(y + h * 0.27, r)}${knob(y + h * 0.53, r * 0.75)}<path d="M${f1(x + w * 0.8)} ${f1(y + h * 0.71)}H${f1(x + w * 0.94)}M${f1(x + w * 0.8)} ${f1(y + h * 0.78)}H${f1(x + w * 0.94)}M${f1(x + w * 0.8)} ${f1(y + h * 0.85)}H${f1(x + w * 0.94)}" stroke="${c[1]}" stroke-width="1.500"/>`;
  };
  // つまみが まわる しるし
  const spin = (x, y, r, c = RED, w = 3.5) => `<path d="M${f1(x - r)} ${y}A${r} ${r} 0 1 1 ${f1(x + r * 0.7)} ${f1(y + r * 0.7)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(${f1(x + r * 0.62)} ${f1(y + r * 0.78)}) rotate(135)" d="M-${w * 1.7} -${w * 1.5}L${w * 1.7} 0L-${w * 1.7} ${w * 1.5}Z" fill="${c}"/>`;
  // 1950年の リモコン（小さな はこ）。下から せんが でる
  const box50 = (x, y, s, r = 0) => G(x, y, s, r, `<path d="M-11 -18Q-11 -22 -7 -22H7Q11 -22 11 -18V18Q11 22 7 22H-7Q-11 22 -11 18Z" fill="#7a4f3a"/><path d="M7 -22Q11 -22 11 -18V18Q11 22 7 22Z" fill="#5c3a2a"/><circle cy="-9" r="5" fill="#f1e3c4"/><circle cy="7" r="5" fill="#f1e3c4"/>`);
  // 1955年の ひかりの リモコン。右むき、先が (0,0)
  const gun = (x, y, s, r = 0) => G(x, y, s, r, `<path d="M-36 4L-30 30Q-29 34 -33 34H-43Q-47 34 -46 30L-48 4Z" fill="#3f7a60"/><path d="M-54 -8Q-54 -12 -49 -12H-14L-4 -15V15L-14 10H-48Q-54 10 -54 4Z" fill="${GREEN}"/><path d="M-54 3H-14L-4 5V15L-14 10H-48Q-54 10 -54 4Z" fill="#478268"/><path d="M-6 -16H-1Q3 0 -1 16H-6Z" fill="${GOLD}"/><path d="M-27 10Q-23 18 -31 19" stroke="#c9d2d6" stroke-width="3" fill="none"/>`);
  // 1956年の 音の リモコン
  const box56 = (x, y, s, r = 0) => G(x, y, s, r, `<path d="M-15 -26H15Q18 -26 18 -22V24Q18 28 14 28H-14Q-18 28 -18 24V-22Q-18 -26 -15 -26Z" fill="#d9c08a"/><path d="M12 -26H15Q18 -26 18 -22V24Q18 28 14 28H10Q13 26 13 22Z" fill="#b2955c"/>${rep(4, i => `<rect x="-11" y="${-20 + i * 11}" width="19" height="7" rx="2" fill="#5a4334"/>`)}`);
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a74' : RED}"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0l4 4.500l7 -8.500' : 'M-4.500 -4.500l9 9M4.500 -4.500l-9 9'}" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // むせんの 船。(x,y) は 水めんの まんなか、右むき
  const boat = (x, y, s) => G(x, y, s, 0, `<path d="M-40 -8H34L46 -10Q42 6 30 6H-32Q-40 4 -40 -8Z" fill="#7d8b93"/><path d="M-40 -8H34L46 -10L45 -6H-40Z" fill="#a9b6bc"/><path d="M-38 1H41Q37 6 30 6H-32Q-37 5 -38 1Z" fill="#5d6c75"/><path d="M-16 -8V-18H12V-8Z" fill="#8a5a3c"/><path d="M-16 -18H12V-15H-16Z" fill="#b0835a"/><path d="M-22 -8V-40M4 -18V-48" stroke="#4a5056" stroke-width="2.200"/><circle cx="4" cy="-50" r="3.200" fill="${GOLD}"/><circle cx="-22" cy="-41" r="2.600" fill="${GOLD}"/>`);
  const sofa = (x, y, w, c, d) => `${R(x, y - 46, w, 40, c, 9)}${R(x + 6, y - 22, w - 12, 17, d, 4)}${R(x - 6, y - 32, 15, 30, c, 6)}${R(x + w - 9, y - 32, 15, 30, d, 6)}`;
  const win = (x, y, w, h, c = '#cde4ee') => `${R(x - 4, y - 4, w + 8, h + 8, WHITE, 2)}${R(x, y, w, h, c)}`;
  const bars = (x, y, w, h) => `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${WHITE}" stroke-width="3"/>`;

  // ---------- リモコンの れきし ----------
  add('rc-dial-era', '320 214', 'リモコンがなかったころは、テレビほんたいのつまみをまわしてチャンネルをかえた', `
    ${room(214, 158, '#eadbbd', '#b9bd88')}<path d="M0 184H320M110 158V184M214 184V214" stroke="#8f9562" stroke-width="3"/>
    ${R(250, 20, 70, 90, '#b48a5e')}${R(256, 26, 64, 78, '#fbf3df')}<path d="M277 26V104M298 26V104M256 52H320M256 78H320" stroke="#b48a5e" stroke-width="2.500"/>
    ${shadow(110, 190, 96, 8)}<path d="M96 64L64 18M104 64L142 14" stroke="#8d9ca4" stroke-width="2.500" stroke-linecap="round"/><path d="M82 66Q100 50 118 66Z" fill="#4a5056"/>
    ${tvR(26, 64, 168, 104, { legs: 20 })}
    ${shadow(232, 204, 28)}${person(232, 204, 2.4, { top: RED, bottom: '#4f6f8c', arm: arms(RED, [-22, -45], [9, -13]) })}
    ${spin(172.2, 92, 19, GOLD, 4)}
    ${tag(218, 26, 'チャンネルを まわす', 172, 84, 13)}`);

  {
    const lamp = x => `<path d="M${x} 0V16" stroke="#7d6f60" stroke-width="1.500"/><circle cx="${x}" cy="23" r="13" fill="#ffe9a8" opacity=".5"/><circle cx="${x}" cy="22" r="6" fill="#f7d978"/>`;
    const hat = '<path d="M-10 -36.500H10V-35H-10ZM-6.500 -48H6.500V-36H-6.500Z" fill="#3a3f4a"/>', bon = '<path d="M-11 -36Q0 -48 11 -36Q0 -39 -11 -36Z" fill="#8f7fc0"/><circle cx="6" cy="-40" r="2.500" fill="#f0c95a"/>';
    add('rc-tesla-boat', '320 240', '1898ねん、テスラはでんぱでうごかすちいさなふねをみせた。こころでうごかしているとおもったひともいた', `
      ${bg(240, '#d9c6a4')}${rep(4, i => `<path d="M${18 + i * 78} 128V66A28 28 0 0 1 ${74 + i * 78} 66V128Z" fill="#c4ab82"/>`)}${lamp(122)}${lamp(300)}
      ${R(0, 124, 320, 116, '#a9825c')}
      ${man(166, 160, 1.45, { top: '#4f6f8c' }, hat)}${man(204, 160, 1.4, { top: '#b0708a', long: true }, bon)}${man(242, 160, 1.5, { top: '#6f7a58', hair: '#3f3a36' }, hat)}${man(282, 160, 1.4, { top: '#8a6449', long: true, hair: '#8a5a3c' }, bon)}
      <path d="M120 146H320V240H96Z" fill="#8a6449"/><path d="M127 153H320V226H107Z" fill="#7fb4cf"/><path d="M127 153H320V160H125Z" fill="#5f97b5"/><path d="M96 232H320V240H94Z" fill="#6d4c36"/>
      <path d="M176 214Q206 220 236 214T300 214M140 218h22M286 176h24" stroke="#c4e2ee" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      ${boat(228, 206, 1.25)}
      ${shadow(46, 232, 32)}${man(46, 232, 2.5, { top: '#3d4659', bottom: '#33383f', hair: '#33302e', arm: arms('#3d4659', [-4, -13], [10, -14]) }, suit('#7a8590') + must('#33302e'))}
      ${R(56, 186, 34, 22, '#8a5a3c', 2)}${R(56, 186, 34, 5, '#b0835a', 2)}<circle cx="73" cy="199" r="6" fill="${GOLD}"/><path d="M73 199L79 190" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/><path d="M84 186V160" stroke="#4a5056" stroke-width="2.500"/><circle cx="84" cy="158" r="3.500" fill="${GOLD}"/>
      ${waves(98, 160, BLUE)}
      <circle cx="222" cy="86" r="4" fill="${WHITE}"/><circle cx="214" cy="76" r="6" fill="${WHITE}"/><rect x="122" y="38" width="190" height="32" rx="16" fill="${WHITE}"/>${lb(T(217, 59, '「こころで うごかしてる？」', 13))}
      ${tag(60, 58, 'テスラ', 46, 128, 13)}${tag(60, 32, '1898ねん', null, null, 13)}${tag(262, 226, 'でんぱで うごく', 250, 200, 12)}`);
  }

  add('rc-tesla-patent', '320 220', 'テスラのとっきょ613809ごう。1898ねん7がつにだして、11がつにみとめられた', `
    ${bg(220, '#b98d63')}<path d="M0 54H320M0 112H320M0 168H320" stroke="#a57a52" stroke-width="2"/>
    <path d="M103 18H229V204H103Z" fill="#2a2924" opacity=".18"/><path d="M97 12H223V198H97Z" fill="#f8efd6"/><path d="M215 12H223V198H97V192H215Z" fill="#e2d2aa"/>
    ${lb(T(158, 38, '613,809', 19, '', 'middle', 700))}<path d="M112 48H206" stroke="#8a7a62" stroke-width="2"/>
    ${boat(156, 108, 1)}<path d="M108 114q6 4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0" stroke="#8fb0c0" stroke-width="2" fill="none"/>
    <path d="M110 134H204M110 145H204M110 156H204M110 167H186M110 178H204" stroke="#cdbb95" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(46 100) rotate(-7)"><path d="M-33 -22H37V28H-33Z" fill="#2a2924" opacity=".16"/><path d="M-36 -25H34V24H-36Z" fill="#ecd9ae"/><path d="M-36 -25L-1 6L34 -25Z" fill="#d6bd88"/><circle cx="-1" cy="4" r="7" fill="${RED}"/><circle cx="-2.500" cy="2.500" r="3.500" fill="${LIT}"/></g>
    ${arrow(92, 146, 90, 34, '#f0c98f', 8)}${arrow(265, 146, 90, 34, '#f0c98f', 8)}
    <g transform="translate(268 104)">${shadow(2, 22, 28, 6)}<circle r="26" fill="#4f9a74"/><circle r="21" fill="none" stroke="${WHITE}" stroke-width="2"/><path d="M-10 0l8 8l13 -16" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    ${tag(48, 24, '1898ねん', null, null, 12)}${tag(48, 54, '7がつ だす', null, null, 12)}<rect x="228" y="30" width="86" height="40" rx="14" fill="${WHITE}"/>${lb(T(271, 47, '11がつ', 12.5) + T(271, 63, 'みとめられた', 12))}`);

  {
    const X = [40, 120, 200, 280], W = ['#eadbbd', '#d3e0dd', '#e6d5d9', '#dce3cf'], F = ['#c9a27c', '#b9a27c', '#b98d7c', '#a9a27c'];
    const s = (i, y, n, k) => tag(X[i], 18, y, null, null, 11.5) + lb(T(X[i], 212, n, i > 1 ? 11.5 : 13, '', 'middle', 700));
    add('remote-four-eras', '320 250', 'リモコンは、ひもでつながる、ひかり、ちょうおんぱ、せきがいせんとかわってきた', `
      ${X.map((x, i) => R(x - 40, 0, 80, 92, W[i]) + R(x - 40, 88, 80, 162, F[i]) + R(x - 40, 86, 80, 4, WHITE)).join('')}
      ${[0, 1, 2].map(i => shadow(X[i], 101, 32, 4) + tvR(X[i] - 32, 40, 64, 48, { legs: 10 })).join('')}
      ${R(248, 88, 64, 13, '#8a6449')}${R(248, 86, 64, 4, '#a9825c')}${R(270, 82, 20, 5, '#4a5056')}${R(248, 38, 64, 45, '#33383d', 3)}${R(251, 41, 58, 35, '#9fd0e4')}<path d="M251 66Q272 54 309 66V76H251Z" fill="#7fb27c"/><circle cx="297" cy="50" r="5" fill="#f2cf6b"/><circle cx="280" cy="79.500" r="2.200" fill="${LIT}"/>
      <path d="M22 86V100Q22 112 42 112T62 124T40 136T40 152" stroke="#3a3833" stroke-width="3" fill="none"/>${box50(40, 170, 1, 0)}
      <path d="M116 142L92 46L112 46L124 142Z" fill="#ffe58a" opacity=".85"/><circle cx="101" cy="47" r="5" fill="#fff3b8"/>${gun(120, 144, 0.95, -90)}
      ${waves(0, 0, PUR, [7, 11, 15], 9).replace(/^/, '<g transform="translate(200 138) rotate(-90)">')}</g>${box56(200, 170, 0.9)}
      <path d="M280 140V84" stroke="#d9694f" stroke-width="4" stroke-dasharray="5 5"/>${remote(280, 170, 0.48)}
      ${s(0, '1950', 'ひも')}${s(1, '1955', 'ひかり')}${s(2, '1956', 'ちょうおんぱ')}${s(3, '1980〜', 'せきがいせん')}
      ${R(0, 222, 320, 28, '#8a6449')}${lb(T(160, 241, 'ひも → ひかり → おと → せきがいせん', 13, WHITE))}`);
  }

  add('rc-lazy-bones', '320 226', '1950ねんのレイジー・ボーンは、テレビとせんでつながっていて、あしをひっかけるひとがいた', `
    ${room(226, 138, '#d5dfd3', '#c9a27c')}${win(146, 22, 48, 52)}${bars(146, 22, 48, 52)}
    <ellipse cx="170" cy="186" rx="134" ry="26" fill="#d98472"/><ellipse cx="170" cy="184" rx="118" ry="20" fill="#e3a394"/>
    ${shadow(66, 163, 58, 6)}${tvR(12, 62, 108, 84, { legs: 16 })}
    ${shadow(272, 178, 50, 6)}${R(236, 170, 6, 9, '#6d4c36')}${R(304, 170, 6, 9, '#6d4c36')}${sofa(232, 174, 82, '#6a98bd', '#4f7fa8')}
    ${person(276, 170, 1.75, { top: GOLD, legs: false, arm: arms(GOLD, [-11, -15], [8, -13]) })}<path d="M262 148h12v10h-12zM278 148h12v10h-12z" fill="#5a5f70"/><path d="M263 152Q259 166 262 180M289 152Q292 166 289 180" stroke="#5a5f70" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M257 184h8M285 184h8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    ${box50(255, 141, 0.55, -20)}
    <path d="M110 144Q118 176 142 188T196 190Q236 196 246 172Q250 160 253 152" stroke="#3a3833" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <g transform="translate(182 186) rotate(-20)">${person(0, 0, 1.9, { top: GREEN, bottom: '#8a7a69', hair: '#3f3a36', arm: arms(GREEN, [-16, -26], [15, -29]), mouth: 'M-1.500 -26.500a1.500 1.600 0 0 1 3 0a1.500 1.600 0 0 1 -3 0' })}</g>
    <path d="M168 198L160 204M176 202L174 211M190 201L196 208" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${tag(52, 28, '1950ねん', null, null, 13)}${tag(82, 208, 'せんに つまずく', 158, 190, 13)}`);

  add('rc-flashmatic', '320 246', 'フラッシュ・マチックは、がめんのよすみのひかりセンサーにひかりをあてた。にっこうがあたるとかってにチャンネルがまわった', `
    ${room(246, 170, '#d3e0dd', '#c19a72')}
    ${win(258, 38, 50, 76, '#a9d6ea')}<circle cx="284" cy="62" r="23" fill="#f7e39a" opacity=".7"/><circle cx="284" cy="62" r="14" fill="#f2cf6b"/>${bars(258, 38, 50, 76)}
    ${shadow(154, 187, 84, 7)}${tvR(76, 58, 156, 110, { legs: 18 })}
    <path d="M278 76L184 66L184 80L286 98Z" fill="#ffe58a" opacity=".62"/>
    ${[[90, 74], [184, 74], [90, 151], [184, 151]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#ffe9a8"/><circle cx="${x}" cy="${y}" r="5" fill="${GOLD}"/>`).join('')}
    <path d="M55 178L83 146L95 156L65 190Z" fill="#ffe58a" opacity=".85"/><circle cx="90" cy="151" r="5" fill="${GOLD}"/>
    ${gun(62, 184, 0.86, -45)}<g transform="translate(62 184) rotate(-45) scale(.86)"><path d="M-54 14Q-54 8 -46 8L-34 10Q-28 12 -29 17Q-30 21 -36 20L-32 23Q-29 27 -34 29Q-30 34 -36 36L-50 38Q-58 30 -54 14Z" fill="${SKIN}"/><path d="M-60 22L-46 40L-70 74L-104 40Z" fill="${RED}"/></g>
    ${spin(211.7, 88, 17)}
    ${tag(54, 20, '1955ねん', null, null, 13)}${tag(154, 38, 'よすみの センサー', 184, 71, 12.5)}${tag(282, 16, 'にっこう', null, null, 13)}${tag(252, 206, 'かってに まわる', 214, 96, 13)}`);

  {
    const L = [84, 70, 57, 45];
    const rod = i => { const x = 52 + i * 34, hit = i === 0; const hy = hit ? 100 : 90; return `${R(x - 7, 108, 14, L[i], ALU, 2)}${R(x + 2, 108, 5, L[i], '#a9b6bc', 2)}${R(x - 4, 110, 3, L[i] - 4, WHITE, 1)}${R(x - 11, 108 + L[i] / 2 - 3, 22, 6, '#6d4c36', 2)}<path d="M${x} ${hy - 6}V66" stroke="#7d8b93" stroke-width="4"/>${R(x - 9, hy - 6, 18, 11, '#3f464b', 2)}${R(x - 9, hy - 6, 18, 3, '#6b7680', 1.5)}${R(x - 11, hit ? 63 : 53, 22, 12, '#5a4334', 3)}`; };
    add('rc-space-command', '320 236', 'スペース・コマンドは、ボタンをおすとちいさなハンマーがアルミのぼうをたたき、きこえないたかいおとをだした。カチッとなるのでクリッカーとよばれた', `
      ${room(236, 180, '#e6d5d9', '#b98d63')}${shadow(108, 214, 92, 8)}
      ${shadow(262, 190, 50, 6)}${tvR(218, 104, 92, 70, { legs: 14 })}
      <path d="M22 80Q22 66 36 66H176Q190 66 190 80V202Q190 214 178 214H34Q22 214 22 202Z" fill="#d9c08a"/><path d="M178 66Q190 67 190 80V202Q190 214 178 214H168Q180 212 180 200V80Q180 68 174 66Z" fill="#b2955c"/><rect x="32" y="77" width="142" height="126" rx="6" fill="#7a5c45"/><rect x="32" y="77" width="142" height="6" rx="3" fill="#634834"/>
      ${rep(4, rod)}<path d="M36 101L29 97M37 107L28 109M68 101L75 97M67 107L76 109" stroke="#ffe08a" stroke-width="2.600" stroke-linecap="round"/>
      <g transform="translate(52 64)"><path d="M-14 -70C-15 -36 -15 -22 -12 -11Q-8 0 1 0T13 -11C16 -22 15 -36 14 -70Z" fill="${SKIN}"/><path d="M7 -70C9 -36 9 -14 3 -.3Q11 -2 13 -11C16 -22 15 -36 14 -70Z" fill="${SK2}"/><path d="M-7 -17Q-7 -25 0 -25T7 -17L5 -8Q0 -3 -5 -8Z" fill="#f9e3d6"/></g>
      ${waves(196, 138, PUR, [9, 15], 9, 3)}
      ${tag(106, 24, 'カチッ', 60, 97, 14, '#6d5fa0')}${tag(262, 22, '1956ねん', null, null, 13)}
      ${tag(174, 40, 'ハンマー', 160, 91, 12)}
      <rect x="208" y="52" width="104" height="40" rx="14" fill="${WHITE}"/>${lb(T(260, 69, 'きこえない', 13) + T(260, 85, 'たかい おと', 13))}
      ${tag(98, 224, 'アルミの ぼう', 86, 166, 13)}`);
  }

  {
    const coin = (x, y, r, a) => `<ellipse cx="${x}" cy="${y + 3}" rx="${r}" ry="${r * a}" fill="#a8842f"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * a}" fill="${GOLD}"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.66}" ry="${f1(r * a * 0.66)}" fill="#f2d27c"/>`;
    const key = (r, c, d) => `<g transform="translate(96 84) rotate(${r})"><path d="M-4 22H4V68L0 73L-4 68ZM4 44H13V50H4ZM4 56H11V62H4Z" fill="${c}"/><path d="M1 22H4V68L0 73Z" fill="${d}"/><circle cy="14" r="13" fill="${c}"/><path d="M0 1A13 13 0 0 1 0 27Q8 14 0 1Z" fill="${d}"/><circle cy="7" r="3.500" fill="#7d5f45"/></g>`;
    add('rc-ultrasonic-coins', '320 220', 'かぎやこぜにがジャラジャラなるおとに、テレビがはんのうすることがあった', `
      ${room(220, 134, '#eadbbd', '#c9a27c')}${shadow(254, 158, 62, 7)}${tvR(196, 50, 114, 86, { legs: 20 })}${spin(295.2, 73.2, 15, RED, 3)}
      <path d="M0 172H192L214 220H0Z" fill="#a9744f"/><path d="M0 172H192L195 179H0Z" fill="#c08d64"/>
      <path d="M0 14L58 30L46 74L0 66Z" fill="#6a98bd"/><path d="M0 46L52 54L46 74L0 66Z" fill="#4f7fa8"/>
      <circle cx="96" cy="78" r="15" fill="none" stroke="#8d9ca4" stroke-width="4"/>
      ${key(34, '#b9c4c8', '#8d9ca4')}${key(4, GOLD, '#b98f3a')}${key(-28, '#c98d62', '#a06a45')}
      <path d="M52 32Q70 26 88 34L102 48Q108 58 102 66Q96 72 90 66L84 60Q86 72 76 78L48 74Z" fill="${SKIN}"/><path d="M84 60L74 54M76 78Q86 72 84 60" stroke="${SK2}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 78Q76 80 90 82Q98 80 95 73Q86 70 76 71Z" fill="${SK2}"/>
      ${coin(36, 192, 15, 0.45)}${coin(66, 202, 15, 0.45)}${coin(154, 196, 15, 0.45)}${coin(124, 188, 13, 0.7)}<path d="M108 178L104 172M140 178L144 172" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>
      ${waves(140, 104, PUR, [10, 17, 24], 12, 3.500)}
      ${tag(158, 26, 'ジャラジャラ', null, null, 14)}${tag(240, 196, 'チャンネルが かわる？', null, null, 12.5)}`);
  }

  add('rc-ir-solves-sun', '320 226', 'せきがいせんをこまかくてんめつさせるのは、ひかりのリモコンがにっこうでまちがえたもんだいをとくため', `
    ${bg(226, '#d3e0dd')}${R(0, 113, 320, 113, '#e6d9c4')}
    ${win(14, 26, 58, 64, '#a9d6ea')}<circle cx="43" cy="58" r="25" fill="#f7e39a" opacity=".7"/><circle cx="43" cy="58" r="16" fill="#f2cf6b"/>
    <path d="M62 48H222V68H62Z" fill="#ffe08a"/><path d="M62 62H222V68H62Z" fill="#eec45e"/>
    <path d="M228 0H320V226H228Z" fill="#33383d"/><path d="M228 0H236V226H228Z" fill="#50585f"/>
    <path d="M250 56Q250 42 262 42H298Q310 42 310 56V170Q310 184 298 184H262Q250 184 250 170Z" fill="#1f2326"/><circle cx="280" cy="113" r="24" fill="#5a2f2f"/><circle cx="280" cy="113" r="17" fill="#8d4a4a"/><circle cx="273" cy="106" r="5" fill="${LIT}"/>
    <path d="M222 58Q250 60 262 92" stroke="#eec45e" stroke-width="4" fill="none" stroke-dasharray="1 8" stroke-linecap="round"/><path d="M222 166Q250 164 260 136" stroke="${LIT}" stroke-width="4" fill="none"/><path d="M255 141L262 129L266 143Z" fill="${LIT}"/>
    ${remote(44, 166, 0.62, 90)}<path d="${rep(11, i => `M${86 + i * 12.4} 154h6v24h-6z`)}" fill="#d9694f"/>
    ${mark(236, 58, false, 13)}${mark(236, 166, true, 13)}
    ${tag(146, 90, 'ずっと ひかる', null, null, 13)}${tag(146, 200, 'こまかい てんめつ', null, null, 13)}${tag(275, 206, 'ききわける', null, null, 13)}${tag(280, 20, 'テレビ', null, null, 13)}`);

  {
    const spot = x => `<path d="M160 -10L${x - 44} 192H${x + 44}Z" fill="#fff3c8" opacity=".16"/>`;
    const bow = `<path d="M-3 -24H3L0 -15Z" fill="${WHITE}"/><path d="M0 -22.500L-3 -24.300V-20.700ZM0 -22.500L3 -24.300V-20.700Z" fill="${RED}"/>`;
    add('rc-emmy', '320 230', '1997ねん、アドラーとポリーはリモコンのかいはつでエミーしょうをうけた', `
      ${bg(230, '#5b3a4c')}${rep(9, i => `<path d="M${i * 40 - 14} 0h14q-4 90 0 182h-14z" fill="#6f485d"/>`)}
      ${R(104, 40, 112, 66, '#3d4659', 4)}${R(108, 44, 104, 58, '#7fb4cf', 2)}${remote(136, 73, 0.44, 40)}${tvR(162, 53, 46, 36, { legs: 7 })}
      ${R(0, 182, 320, 48, '#a9744f')}${R(0, 182, 320, 5, '#c9966b')}${spot(68)}${spot(252)}${spot(160)}
      <path d="M134 146H186V204H134Z" fill="#8a6449"/><path d="M130 140H190V148H130Z" fill="#b0835a"/><path d="M174 148H186V204H174Z" fill="#6d4c36"/>
      <path d="M146 132H174V140H146Z" fill="#33383d"/><path d="M156 120H164L168 132H152Z" fill="#b98f3a"/><path d="M144 92Q134 92 136 102Q139 111 149 111M176 92Q186 92 184 102Q181 111 171 111" stroke="#b98f3a" stroke-width="4" fill="none"/><path d="M142 86H178Q178 122 160 122T142 86Z" fill="${GOLD}"/><path d="M168 86H178Q178 122 160 122Q170 110 168 86Z" fill="#b98f3a"/><path d="M148 91Q149 104 154 111" stroke="#fbe9b0" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      ${[[68, '#c9c4bc'], [252, '#dedad2']].map(([x, h], i) => shadow(x, 204, 30) + man(x, 204, 2.6, { top: i ? '#39465c' : '#33383d', bottom: '#2c3035', hair: h }, bow)).join('')}
      ${tag(160, 20, '1997ねん エミーしょう', null, null, 13.5)}${tag(68, 218, 'アドラー', null, null, 13)}${tag(252, 218, 'ポリー', null, null, 13)}`);
  }

  {
    const set = (x, y, w) => tvR(x, y, w, w * 0.66, { col: true, legs: 0, c: ['#8a5a3c', '#a8744f', '#5c3a2a'] });
    add('rc-japan-1959', '320 226', 'にほんのテレビでは1959ねんにリモコンがあらわれはじめ、1970ねんだいこうはんにリモコンつきがふえた', `
      ${bg(226, '#eadbbd')}${R(0, 134, 152, 92, '#b9bd88')}<path d="M0 166H152M74 134V166M50 166V226" stroke="#8f9562" stroke-width="3"/>${R(0, 130, 152, 5, '#a9825c')}
      ${R(152, 0, 168, 226, '#d2dfe0')}${R(152, 186, 168, 40, '#b0a08a')}<path d="M150 0H154V226H150Z" fill="#a9825c"/>
      ${shadow(62, 150, 54, 6)}${tvR(12, 56, 100, 74, { legs: 18 })}
      ${shadow(108, 192, 36, 5)}<path d="M84 176V190M132 176V190" stroke="#6d4c36" stroke-width="5"/><ellipse cx="108" cy="176" rx="38" ry="10" fill="#8a5a3c"/><ellipse cx="108" cy="173" rx="38" ry="10" fill="#b0835a"/>${box56(108, 170, 0.42, 70)}
      ${[0, 1].map(j => { const y = 52 + j * 66; return `${set(170, y, 66)}${set(246, y, 66)}${R(162, y + 43.5, 158, 6, '#8a6449')}${R(162, y + 49, 158, 3, '#6d4c36')}`; }).join('')}
      ${[0, 1].map(j => [203, 279].map(x => box56(x, 98.5 + j * 66, 0.34, 90)).join('')).join('')}
      ${next(150, 100, '#d9694f').replace(/stroke-width="2"/, 'stroke-width="8"')}
      ${tag(62, 22, '1959ねん', null, null, 13.5)}${tag(236, 22, '1970ねんだい こうはん', null, null, 11.5)}${tag(62, 210, 'あらわれる', null, null, 13)}${tag(236, 208, 'ふえる', null, null, 13)}`);
  }

  add('rc-zubacon', '320 224', '1971ねん、さんようでんきがカラーテレビようにさいしょのリモコン「ズバコン」をだした', `
    ${room(224, 158, '#e9c79a', '#a9744f')}${rep(4, j => rep(6, i => `<circle cx="${(j % 2 ? 0 : 32) + i * 64}" cy="${14 + j * 42}" r="15" fill="#dca66c"/><circle cx="${(j % 2 ? 0 : 32) + i * 64}" cy="${14 + j * 42}" r="7" fill="#f2dcb4"/>`))}${R(0, 156, 320, 68, '#a9744f')}${R(0, 153, 320, 5, WHITE)}
    ${shadow(212, 184, 94, 8)}${tvR(122, 50, 184, 116, { col: true, legs: 16, c: ['#8a5a3c', '#a8744f', '#5c3a2a'] })}
    <path d="M20 224L30 168Q34 152 48 152H76Q92 154 94 172L98 224Z" fill="${SK2}"/>
    ${box56(62, 138, 1.7)}
    <path d="M24 224Q16 184 24 162Q28 146 34 144Q42 142 42 152L38 182L46 224Z" fill="${SKIN}"/>${rep(3, i => `<rect x="80" y="${140 + i * 16}" width="24" height="13" rx="6.500" fill="${SKIN}"/>`)}
    ${tag(62, 66, 'ズバコン', 62, 98, 15)}${tag(214, 28, '1971ねん カラーテレビ', null, null, 13)}`);

  add('rc-smk-1977', '320 220', 'にほんでさいしょのせきがいせんリモコンは、1977ねんにぶひんメーカーのエスエムケーがつくった', `
    ${room(220, 140, '#d3dfe0', '#8d9a94')}
    ${R(14, 22, 92, 62, '#7d9aa5', 3)}${rep(3, j => rep(4, i => `${R(19 + i * 21.5, 27 + j * 18.5, 18, 14.5, '#b9ccd2', 2)}<circle cx="${28 + i * 21.5}" cy="${36.5 + j * 18.5}" r="2.200" fill="#5d7782"/>`))}
    ${man(196, 176, 2.5, { top: '#f1f3f0', bottom: '#5a5f70', hair: '#3f3a36', arm: arms('#e2e7e4', [-14, -17], [13, -17]) }, `<path d="M-2.500 -24H2.500L0 -19Z" fill="#6a98bd"/><path d="M-4.500 -30.400a1.900 1.900 0 1 0 3.800 0a1.900 1.900 0 1 0 -3.800 0M.7 -30.400a1.900 1.900 0 1 0 3.800 0a1.900 1.900 0 1 0 -3.800 0" stroke="#6d6255" stroke-width=".7" fill="none"/>`)}
    ${R(0, 148, 320, 72, '#c9a27c')}${R(0, 148, 320, 6, '#dcbb95')}
    ${shadow(76, 185, 44, 6)}${box56(76, 172, 1.15, 90)}${R(107, 165, 7, 14, '#5a2f2f', 2)}
    <path d="M120 172H252" stroke="#d9694f" stroke-width="5" stroke-dasharray="7 6"/>
    ${shadow(276, 187, 28, 5)}${R(258, 156, 36, 30, '#33383d', 4)}<circle cx="272" cy="171" r="10" fill="#8d4a4a"/><circle cx="269" cy="168" r="3.500" fill="${LIT}"/>${R(258, 180, 36, 6, '#23272a', 2)}
    ${tag(262, 40, 'エスエムケー', null, null, 13.5)}${tag(262, 68, '1977ねん', null, null, 13.5)}${tag(160, 206, 'にほん さいしょの せきがいせん', null, null, 13.5)}`);

  {
    const row = (y, a, b, p, r1, r2) => `<rect x="24" y="${y}" width="116" height="48" rx="16" fill="#e5dbe6"/><path d="M36 ${y + 44}L30 ${y + 57}L52 ${y + 46}Z" fill="#e5dbe6"/><g transform="translate(-8)">${R(180, y - 4, 58, 58, '#bcd8d2', 6)}${p}</g>${lb(T(82, y + 21, a, 12.5) + T(82, y + 38, b, 12.5) + T(268, y + 21, r1, r1.length > 5 ? 11.5 : 13, '', 'middle', 700) + T(268, y + 40, r2, 13.5, '#3f7a60', 'middle', 700))}${next(153, y + 25, '#c97f3e')}`;
    add('rc-myth-fact', '320 256', 'よくきくはなしと、きろくをくらべる。さいしょのリモコンはせんつき、ひかりはみえるひかり、テスラはでんぱ', `
      ${bg(256, '#b98d63')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#a57a52" stroke-width="2"/>
      <path d="M8 14H312V250H8Z" fill="#4f7fa8"/><path d="M14 10H157Q160 12 163 10H306V244H163Q160 247 157 244H14Z" fill="#fbf3df"/><path d="M148 10H157Q160 12 160 14V246Q159 244 157 244H148Z" fill="#e9dcbc"/><path d="M160 14Q161 11 163 10H168V244H163Q161 245 160 246Z" fill="#dccca6"/>
      ${lb(T(82, 34, 'よく きく はなし', 14, '', 'middle', 700) + T(238, 34, 'きろく', 14, '#3f7a60', 'middle', 700))}
      ${row(50, 'さいしょは', 'ワイヤレス', `<path d="M209 82Q208 96 196 92T184 98" stroke="${INK}" stroke-width="2.600" fill="none"/>${box50(209, 68, 0.75)}`, 'せん つき', '1950')}
      ${row(116, 'ひかり ＝', 'いまと おなじ', `<path d="M212 137L237 126V158L212 147Z" fill="#ffe58a"/>${gun(212, 142, 0.52)}`, 'みえる ひかり', '1955')}
      ${row(182, 'こころで', 'うごかす', `<path d="M180 218H238V230Q238 236 232 236H186Q180 236 180 230Z" fill="#7fb4cf"/>${boat(203, 219, 0.5)}${waves(216, 194, BLUE, [4, 7, 10], 6, 2.4)}`, 'でんぱ', '1898')}`);
  }

  {
    const cell = (i, yr, a, b, wall, p) => { const x = (i % 2) * 160, y = Math.floor(i / 2) * 104; return `${R(x, y, 160, 66, wall)}${R(x, y + 58, 160, 46, i % 2 ? '#b98d63' : '#c39a70')}<g transform="translate(${x} ${y})">${p}</g>${tag(x + 116, y + 14, yr, null, null, 13)}${lb(T(x + 80, y + 82, a, a.length > 8 ? 11.5 : 13, '', 'middle', 700) + T(x + 80, y + 98, b, 12.5))}`; };
    // からだの ところは 1つだけ かいて つかいまわす
    const base = `<defs><g id="rc-people-p"><path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="#4a5056"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-3 -24H3L0 -17Z" fill="${WHITE}"/><circle cy="-31" r="8.400" fill="${SKIN}"/><path d="M-3 -30.400h.01M3 -30.400h.01" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M-5.200 -28h.01M5.200 -28h.01" stroke="#e3aab2" stroke-width="3" stroke-linecap="round"/><path d="M-1.800 -27.600Q0 -26 1.800 -27.600" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></defs>`;
    const p2 = (x, y, k, top, hair, l, r, ex = '') => G(x, y, k, 0, `${arms(top, l, r)}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><use href="#rc-people-p"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="${hair}"/>${ex}`);
    add('rc-people', '320 312', 'リモコンをいまのかたちにしたひとたち', `
      ${base}${cell(0, '1898', 'テスラ', 'でんぱで ふね', '#d9c6a4', `${R(74, 48, 86, 14, '#7fb4cf', 3)}${boat(114, 54, 0.58)}${waves(56, 40, BLUE, [4, 7, 10], 6, 2.4)}${p2(34, 66, 1.4, '#3d4659', '#33302e', [-8, -13], [13, -18], must('#33302e'))}`)}
      ${cell(1, '1950', 'ゼニス', 'せんの リモコン', '#d5dfd3', `<path d="M24 54L21 62M70 54L73 62" stroke="#7d5438" stroke-width="3" stroke-linecap="round"/>${R(16, 14, 62, 42, '#a8744f', 4)}${R(20, 18, 40, 34, '#2f3336', 6)}${R(22, 20, 36, 30, '#ccd4d2', 5)}<path d="M22 40Q36 32 58 42V46Q58 50 54 50H26Q22 50 22 46Z" fill="#8f9c9d"/><circle cx="69" cy="26" r="4.500" fill="#e8dcc0"/><circle cx="69" cy="38" r="3.500" fill="#e8dcc0"/><path d="M70 56Q78 70 94 62T118 60" stroke="${INK}" stroke-width="2.600" fill="none"/>${box50(124, 46, 0.72, -14)}`)}
      ${cell(2, '1955', 'ポリー', 'ひかり', '#d3e0dd', `<path d="M94 37L160 26V60L94 47Z" fill="#ffe58a" opacity=".85"/>${p2(34, 66, 1.4, '#8a7a69', '#6b4a35', [-8, -13], [18, -17])}${gun(94, 42, 0.62)}`)}
      ${cell(3, '1956', 'アドラー', 'ちょうおんぱ', '#e6d5d9', `${p2(34, 66, 1.4, '#4f6f8c', '#4a4038', [-8, -13], [15, -18])}${box56(66, 40, 0.62, 20)}${waves(90, 42, PUR, [6, 10, 14], 9, 2.8)}`)}
      ${cell(4, '1977', 'エスエムケー', 'せきがいせん', '#cfdde2', `${p2(34, 66, 1.4, '#eef1ec', '#3f3a36', [-8, -13], [12, -15])}${box56(70, 45, 0.55, 90)}<path d="M90 45H134" stroke="#d9694f" stroke-width="3.500" stroke-dasharray="5 4"/>${R(136, 36, 16, 18, '#33383d', 3)}<circle cx="142" cy="45" r="5" fill="#8d4a4a"/>`)}
      ${cell(5, '1987', 'かでんせいひんきょうかい', 'ごどうさを ふせぐ', '#dfe6cd', `${p2(24, 64, 1.25, '#4f6f8c', '#5a4334', [-8.5, -13], [8.5, -13])}${p2(54, 66, 1.25, '#b0708a', '#6b4a35', [-8.5, -13], [8.5, -13])}${R(84, 30, 54, 34, '#a84c39', 2)}${R(82, 28, 54, 34, '#f6ecd4', 2)}${R(82, 28, 54, 6, RED, 2)}<path d="M89 42H114M89 49H114M89 56H108" stroke="#cdbb95" stroke-width="2.500"/>${mark(125, 50, true, 8)}`)}
      <path d="M0 104H320M0 208H320M160 0V312" stroke="${WHITE}" stroke-width="4"/>`);
  }

  // ---------- ブルートゥース ----------
  const crown = '<path d="M-8 -37L-9.500 -47L-4.500 -42.500L0 -49L4.500 -42.500L9.500 -47L8 -37Q0 -39 -8 -37Z" fill="#e5b844"/><path d="M-8 -37Q0 -39 8 -37L8.300 -39.500Q0 -41.500 -8.300 -39.500Z" fill="#b98f3a"/><circle cy="-43" r="1.300" fill="#c9634e"/>';
  const beard = '<path d="M-8.300 -30C-9 -22 -5 -16.500 0 -16.500S9 -22 8.300 -30C6.500 -27 5 -28.800 0 -28.800S-6.500 -27 -8.300 -30Z" fill="#a8683c"/>';
  const king = (x, y, s) => G(x, y, s, 0, '<path d="M-7 -24Q-14 -14 -13 0H13Q14 -14 7 -24Z" fill="#7a3a3a"/>') + man(x, y, s, { top: RED, bottom: '#6d5a48', hair: '#a8683c', arm: arms('#a84c39', [-10, -13], [10, -13]) }, `${R(-7, -16, 14, 2.4, GOLD)}${beard}<path d="M-3.200 -26.400Q0 -27.200 3.200 -26.400Q2.800 -22 0 -22T-3.200 -26.400Z" fill="#8e3b30"/><path d="M-2.700 -26.500h1.700v1.900h-1.700zM1 -26.700h1.700v1.900H1z" fill="${WHITE}"/><path d="M-.8 -26.800H.8V-24.300H-.8Z" fill="#3f6d94"/>${crown}`);
  add('bt-harald', '320 240', '10せいきのデンマークおうハーラルは、958ねんごろデンマークとノルウェーをまとめた。はがあおぐろかったので「あおばおう」', `
    ${bg(240, '#8a6449')}${rep(8, i => R(i * 41, 0, 38, 200, i % 2 ? '#9a7352' : '#a37b58'))}${R(0, 196, 320, 44, '#6d5a48')}
    <path d="M136 22L150 16L300 14L312 26L308 178L296 188L146 186L134 176Z" fill="#6d4c36" opacity=".4"/><path d="M132 18L146 12L296 10L308 22L304 174L292 184L142 182L130 172Z" fill="#cfe0e2"/>
    <path d="M222 104Q236 98 240 70L262 30L296 11L308 22L304 174L292 184L262 183Q250 160 256 146Q244 134 236 122Z" fill="#e0d2b0"/>
    <path d="M176 104Q164 92 170 78Q180 66 194 62Q212 50 226 28L240 11L292 10L262 32L240 72Q238 96 224 106Q214 98 206 106Q190 116 176 104Z" fill="${RED}"/><path d="M176 104Q164 92 170 78Q176 71 184 67Q176 92 206 106Q190 116 176 104Z" fill="#a84c39"/>
    <path d="M190 182L188 146Q190 132 208 126L212 134Q206 142 212 150Q206 164 208 182Z" fill="${RED}"/><ellipse cx="222" cy="163" rx="7" ry="9" fill="${RED}"/><path d="M234 148Q248 144 250 158Q250 172 240 176Q230 168 234 148Z" fill="${RED}"/>
    <path d="M206 116V122" stroke="${GOLD}" stroke-width="5"/><circle cx="206" cy="119" r="9" fill="${GOLD}"/><path d="M206 114v10M201 119h10" stroke="${WHITE}" stroke-width="2.800"/>
    ${shadow(70, 218, 46)}${king(70, 216, 3.3)}
    ${tag(66, 24, 'ハーラル おう', null, null, 13.5)}${tag(92, 196, 'あおぐろい は', 70, 131.5, 12.5)}
    ${tag(184, 46, 'ノルウェー', 208, 74, 12.5)}${tag(272, 134, 'デンマーク', 242, 160, 12.5)}${tag(228, 218, '958ねん ごろ まとめた', null, null, 13)}`);

  add('bt-kardach', '320 240', '1996ねん、インテルのカーダックさんが、ぎょうかいをひとつにまとめるのを、おうさまにたとえて、かりのなまえ「ブルートゥース」をていあんした', `
    ${room(240, 160, '#dfe3d6', '#a98a6a')}
    <circle cx="152" cy="106" r="4" fill="${WHITE}"/><rect x="88" y="34" width="144" height="66" rx="24" fill="${WHITE}"/>${king(160, 97, 1.15)}
    ${plant(20, 160)}
    ${shadow(160, 216, 150, 10)}${man(160, 188, 1.7, { top: '#6a98bd', arm: arms('#6a98bd', [-11, -25], [11, -25]) }, suit())}
    ${man(108, 184, 1.5, { top: '#8a7a69', hair: '#3f3a36' })}${man(214, 184, 1.5, { top: GREEN, long: true })}
    <path d="M20 168H300L314 214H6Z" fill="#b0835a"/><path d="M20 168H300L302 174H18Z" fill="#cfa67a"/><path d="M6 214H314V222H6Z" fill="#8a6449"/>
    ${shadow(54, 197, 40, 5)}<path d="M22 184H88V197H22Z" fill="#cfc6b0"/><path d="M22 192H88V197H22Z" fill="#a89f88"/>${R(66, 187, 17, 3, '#6d6759')}<path d="M44 178H66V184H44Z" fill="#a89f88"/>${R(27, 132, 56, 47, '#e3dbc6', 4)}${R(77, 132, 6, 47, '#b9b098', 3)}${R(32, 137, 43, 33, '#33485c', 4)}${R(35, 140, 37, 27, '#7fb4cf', 3)}<path d="M38 146h20M38 152h26M38 158h15" stroke="${WHITE}" stroke-width="2"/>
    ${shadow(268, 198, 20, 4)}<path d="M276 142V122" stroke="#23272a" stroke-width="5" stroke-linecap="round"/><path d="M254 146Q254 140 260 140H278Q284 140 284 146V192Q284 198 278 198H260Q254 198 254 192Z" fill="#4a5056"/><path d="M278 140Q284 140 284 146V192Q284 198 278 198Q280 196 280 190V146Q280 142 278 140Z" fill="#2f3336"/>${R(258, 148, 20, 15, '#b9cf9a', 2)}${rep(4, j => rep(3, i => R(259 + i * 7, 168 + j * 6.5, 5, 4, '#dfe5e7', 1.5)))}
    ${arrow(138, 196, 90, 32, '#f0c95a', 8)}${arrow(182, 196, 270, 46, '#f0c95a', 8)}<circle cx="160" cy="196" r="13" fill="${BLUE}"/><circle cx="156" cy="192" r="6" fill="#8fc0dc"/>
    ${tag(160, 18, '「ひとつに まとめよう」', null, null, 13.5)}${tag(45, 114, 'パソコン', 52, 134, 13)}${tag(276, 106, 'けいたい', 270, 142, 13)}
    ${tag(160, 226, 'かりの なまえ ブルートゥース', null, null, 13)}`);

  {
    const card = (y, s, ok, a, b, c, d) => `<path d="M31 ${y + 3}h130v32h-130z" fill="#2a2924" opacity=".14"/>${R(28, y, 130, 32, c, 3)}${R(28, y + 27, 130, 5, d, 2)}<circle cx="93" cy="${y + 1}" r="4" fill="${ok ? '#4f9a74' : RED}"/>${lb(T(93, y + 21.5, s, 14.5, ok ? '#fff' : '', 'middle', 700) + (b ? T(244, y + 13, a, 13) + T(244, y + 30, b, 13) : T(244, y + 21, a, 13, ok ? '#3f7a60' : '', 'middle', ok ? 700 : '')))}${mark(178, y + 16, ok, 12)}`;
    add('bt-name-left', '320 236', 'ほんとうはラジオワイヤーかパンにするつもりだったが、どちらもつかえず、ブルートゥースがのこった', `
      ${room(236, 190, '#cfdcd9', '#a98a6a')}${R(12, 12, 296, 150, '#8d9ca4', 5)}${R(18, 18, 284, 138, '#eef3f1', 2)}${R(18, 18, 284, 4, '#d3dcda')}${R(120, 158, 80, 6, '#6f7f88', 2)}${R(130, 154, 18, 4, RED, 2)}${R(154, 154, 18, 4, '#4f7fa8', 2)}
      ${card(28, 'ラジオワイヤー', false, 'しらべが', 'まにあわない', '#f4e2b4', '#dcc48a')}
      ${card(70, 'パン', false, 'つかわれすぎ', '', '#f4e2b4', '#dcc48a')}
      ${card(112, 'ブルートゥース', true, 'のこった', '', '#4f7fa8', '#3f6788')}
      ${man(74, 236, 1.7, { top: GOLD, hair: '#3f3a36', arm: arms(GOLD, [-9, -12], [9, -12]) })}${man(160, 236, 1.7, { top: '#6a98bd', arm: arms('#6a98bd', [-15, -26], [9, -12]) }, suit())}${man(246, 236, 1.7, { top: GREEN, long: true })}`);
  }

  {
    const O = '#c9634e', B = '#3f7fae', H = 'M0 -36V36M-19 -18L19 18M-19 18L19 -18', BB = 'M0 -36V36M0 -36L19 -18L0 0L19 18L0 36';
    const cut = (d, c) => `<path d="${d}" transform="translate(1.500 1.800)" stroke="#eceae0" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="6.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    const stone = (x, w, p, i) => `${shadow(x + 6, 170, w * 0.66, 7)}<path d="M${x - w / 2} 172L${x - w / 2 - 3} 92Q${x - w / 2 + 2} 58 ${x - 4 + i * 3} 52Q${x + w / 2 - 4} 54 ${x + w / 2} 88L${x + w / 2 + 3} 172Z" fill="#b9bdb2"/><path d="M${x + 6 + i * 3} 53Q${x + w / 2 - 2} 58 ${x + w / 2} 88L${x + w / 2 + 3} 172H${x + w / 2 - 9}L${x + w / 2 - 9} 92Q${x + w / 2 - 12} 64 ${x + 6 + i * 3} 53Z" fill="#93988d"/><path d="M${x - w / 2 + 8} 160h9M${x - w / 2 + 6} 84l6 -7" stroke="#d6d9cf" stroke-width="3" stroke-linecap="round"/>${G(x - 3, 118, 1, 0, p)}<path d="M${x - w / 2 - 7} 174q5 -12 8 -1q5 -10 8 1zM${x + w / 2 - 8} 175q5 -12 8 -1q5 -10 8 1z" fill="#5f9a5c"/>`;
    add('bluetooth-rune', '320 232', 'ブルートゥースのマークは、おうさまのかしらもじHとBを、ふるいきたヨーロッパのルーンもじでかさねたもの', `
      ${bg(232, '#cfe3ea')}<path d="M0 112Q50 84 104 108T210 100T320 106V232H0Z" fill="#a8c8cf"/><path d="M0 140Q80 118 170 134T320 128V232H0Z" fill="#a9c78f"/><path d="M0 170Q160 156 320 170V232H0Z" fill="#8bb376"/>
      ${stone(56, 70, cut(H, O), 0)}${stone(160, 70, cut(BB, B), 1)}${stone(264, 76, cut(H, O) + `<path d="${BB}" stroke="${B}" stroke-width="6.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`, 0)}
      ${lb(T(108, 126, '＋', 24, '', 'middle', 700) + T(211, 126, '＝', 24, '', 'middle', 700))}
      ${tag(56, 34, 'ハガル H', null, null, 13)}${tag(160, 34, 'ビャルカン B', null, null, 12.5)}${tag(264, 34, 'かさねる', null, null, 13)}
      ${lb(T(160, 198, 'おうさま ハーラル・ブルートゥースの', 13.5, '', 'middle', 700) + T(160, 217, 'かしらもじ', 13.5, '', 'middle', 700))}`);
  }

  const ship = (x, y, s, c, d) => G(x, y, s, 0, `<path d="M-38 -12H40L32 8H-30Z" fill="${c}"/><path d="M-34 0H36L32 8H-30Z" fill="${d}"/><path d="M-22 -12V-24H16V-12Z" fill="#e3e6e2"/><path d="M8 -24H16V-12H8Z" fill="#b9c0bf"/><path d="M-10 -24V-34H6V-24Z" fill="${c}"/><path d="M-2 -34V-52" stroke="#4a5056" stroke-width="2.500"/><circle cx="-2" cy="-53" r="3" fill="${GOLD}"/><circle cx="-14" cy="-18" r="2.200" fill="#6f7f88"/><circle cx="-5" cy="-18" r="2.200" fill="#6f7f88"/>`);
  const fish = (x, y, s) => G(x, y, s, 0, `<path d="M-40 -5L-54 -13V13L-40 5Z" fill="#4a5860"/><path d="M-44 -8Q-30 -10 28 -10Q46 -8 46 0T28 10Q-30 10 -44 8Z" fill="#8d9ca4"/><path d="M-44 2H46Q44 9 28 10Q-30 10 -44 8Z" fill="#6b7a82"/><path d="M28 -10Q46 -8 46 0T28 10Q34 0 28 -10Z" fill="${GOLD}"/><path d="M-34 -5H18" stroke="#c4ced2" stroke-width="2.500" stroke-linecap="round"/>`);
  {
    const Y = [44, 60, 76, 92], hop = [2, 0, 3, 1, 3, 0, 3], cx = i => 88 + i * 21;
    add('bt-jamming', '320 240', 'でんぱであやつるぎょらいは、あいてのぼうがいでんぱであやつれなくなる。みちをのりかえつづければぼうがいされにくい', `
      ${bg(240, '#d9e4e4')}${Y.map(y => R(84, y - 6, 152, 12, '#bccfd6', 6)).join('')}
      ${R(0, 146, 320, 94, '#6fa3be')}<path d="M0 146q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0V152H0Z" fill="#a9d0e0"/><path d="M0 200H320V240H0Z" fill="#5688a5"/>
      ${ship(44, 144, 1, '#5f8fb0', '#466f8c')}${ship(278, 144, 1, '#b5685a', '#8f4c40')}
      <path d="M232 76l-9 -6l-9 12l-9 -12l-9 12l-9 -12l-9 12l-9 -12l-9 12l-9 -12l-9 12l-9 -12l-9 12l-6 -6" stroke="#d9694f" stroke-width="3.500" fill="none" stroke-linejoin="round"/>
      <path d="M${hop.map((h, i) => `${cx(i)} ${Y[h]}H${cx(i) + 16}`).join('L')}" stroke="#8fc0dc" stroke-width="2.500" fill="none"/>${hop.map((h, i) => R(cx(i), Y[h] - 5, 16, 10, BLUE, 3)).join('')}
      ${wave(56, 84, 7, BLUE)}${wave(65, 84, 12, BLUE)}<g transform="translate(320 0) scale(-1 1)">${wave(58, 84, 7, '#d9694f')}${wave(67, 84, 12, '#d9694f')}</g>
      <path d="M160 106V170" stroke="${BLUE}" stroke-width="4" stroke-dasharray="4 6" stroke-linecap="round"/><path d="M152 166H168L160 178Z" fill="${BLUE}"/>
      ${fish(158, 190, 1)}<path d="M98 184h-16M98 191h-24M98 198h-12" stroke="#c4e2ee" stroke-width="2.500" stroke-linecap="round"/>
      ${tag(40, 56, 'みかた', null, null, 13)}${tag(280, 56, 'ぼうがい', null, null, 13)}${tag(262, 192, 'ぎょらい', 200, 192, 13)}${tag(160, 18, 'みちを のりかえて にげる', null, null, 13)}`);
  }

  // がくふ ロール（あなの あいた かみ）。pat は 0〜7 の みち
  const PAT = [1, 4, 6, 3, 5, 0, 2, 7, 4, 1];
  const roll = (x, y, w, h, n = 10) => `${R(x, y, w, h, '#f6ebcd')}${R(x + w - 5, y, 5, h, '#dccba0')}<path d="${PAT.slice(0, n).map((p, i) => `M${f1(x + 5 + p * (w - 16) / 7.6)} ${f1(y + 6 + i * (h - 10) / n)}h${f1((w - 16) / 8 + 1)}v${f1(h / n * 0.5)}h-${f1((w - 16) / 8 + 1)}z`).join('')}" fill="#4a3f38"/>${R(x - 6, y - 8, w + 12, 11, '#a8744f', 5)}${R(x - 6, y - 8, w + 12, 4, '#c9966b', 2)}${R(x - 6, y + h - 3, w + 12, 11, '#8a5a3c', 5)}`;
  add('lamarr-piano-hop', '320 250', 'じどうピアノのがくふロールをつかって、88のしゅうはすうをおなじじゅんばんでのりかえれば、ぼうがいされにくい', `
    ${room(250, 190, '#e6d5c0', '#b98d63')}${R(172, 0, 148, 250, '#c5dbe2')}${R(172, 140, 148, 110, '#6fa3be')}${R(172, 138, 148, 5, '#a9d0e0')}
    ${shadow(82, 204, 80, 8)}${R(8, 34, 148, 166, '#7a4a35', 4)}${R(4, 28, 156, 10, '#a06a4c', 3)}${R(18, 44, 128, 88, '#5c3626', 3)}
    ${roll(50, 54, 64, 68)}
    ${R(4, 138, 156, 8, '#a06a4c', 2)}${R(8, 146, 148, 20, '#f8f3e6')}<path d="${rep(20, i => `M${15.4 + i * 7.05} 146V166`)}" stroke="#bdb39c" stroke-width="1"/><path d="${rep(20, i => [2, 6].includes(i % 7) ? '' : `M${f1(13.2 + i * 7.05)} 146h4.400v12h-4.400z`)}" fill="#33302e"/>${R(4, 166, 156, 6, '#8a5a40', 2)}<path d="M14 172H24V200H14ZM140 172H150V200H140Z" fill="#5c3626"/>
    ${ship(216, 138, 1.05, '#5f8fb0', '#466f8c')}${roll(268, 72, 34, 48, 6)}<path d="M264 100V118H232" stroke="#4a5056" stroke-width="2.500" fill="none"/>
    ${fish(216, 196, 0.8)}${roll(268, 170, 34, 48, 6)}<path d="M262 196H254" stroke="#4a5056" stroke-width="2.500"/>
    <path d="M285 134V158" stroke="${GOLD}" stroke-width="5"/><path d="M285 128L293 138H277ZM285 163L293 153H277Z" fill="${GOLD}"/>
    ${tag(82, 16, 'がくふ ロール', 82, 60, 13)}${tag(87, 188, 'けんばん 88 → みちも 88', 96, 157, 11.5)}${tag(246, 42, 'おくる がわ', null, null, 13)}${tag(214, 166, 'ぎょらい', null, null, 12.5)}
    ${R(0, 226, 320, 24, '#4f6f8c')}${lb(T(160, 243, 'おなじ じゅんで のりかえる', 13.5, WHITE, 'middle', 700))}`);

  {
    const file = (x, y, w, h, c, d) => `${R(x, y, w, h, c, 1.5)}${R(x + w - 4, y, 4, h, d)}${R(x + 3, y + 8, w - 9, 12, '#f1e6cb', 1)}`;
    const C = [['#8aa6b0', '#6b8791'], ['#b98d7c', '#96695a'], ['#a3ae84', '#808b62'], ['#c9ae78', '#a68b56']];
    const files = (x, y, n, o = 0) => rep(n, i => file(x + i * 17, y - 40 - (i + o) % 3 * 4, 16, 40 + (i + o) % 3 * 4, ...C[(i * 3 + o) % 4]));
    add('bt-patent-shelf', '320 240', 'このとっきょはせんそうではつかわれず、1950ねんだいにみつけなおされた', `
      ${bg(240, '#8d8474')}${R(0, 200, 320, 40, '#a3866a')}
      ${R(8, 8, 196, 196, '#7d5a42')}${R(16, 16, 180, 188, '#543d2e')}
      ${files(20, 70, 10)}${R(12, 70, 188, 8, '#a8744f')}${R(12, 76, 188, 3, '#7a5138')}
      ${files(20, 138, 3, 1)}${files(146, 138, 3, 2)}${R(12, 138, 188, 8, '#a8744f')}${R(12, 144, 188, 3, '#7a5138')}
      ${files(20, 200, 10, 2)}
      <path d="M206 142L78 76V144L206 152Z" fill="#fff0b0" opacity=".3"/>
      ${R(80, 86, 58, 52, '#f8efd6', 2)}${R(132, 86, 6, 52, '#dccba0', 1)}${lb(T(107, 105, '1942', 15, '', 'middle', 700))}<path d="M88 114H126M88 121H126M88 128H114" stroke="#cdbb95" stroke-width="2.500" stroke-linecap="round"/><path d="M80 87Q92 81 104 86T138 86L138 90Q120 88 110 91T80 91Z" fill="#c4beb2"/>
      <path d="M16 16L46 16M16 16L40 30M16 16L16 44M34 16Q30 26 34 27M24 16Q22 24 16 28" stroke="#d9d4c8" stroke-width="1.300" fill="none"/>
      ${shadow(256, 224, 34)}${man(256, 224, 2.7, { top: '#6f7a58', bottom: '#5a5f70', hair: '#5a4334', arm: arms('#6f7a58', [-15, -28], [9, -13]) }, suit('#8f4c40'))}
      <g transform="translate(211 147) rotate(-100)"><path d="M-3 -10H3L6 4V10H-6V4Z" fill="#c9d2d6" transform="rotate(10)"/></g>
      ${tag(104, 170, 'つかわれず しまわれて いた', null, null, 12.5)}<rect x="210" y="14" width="104" height="58" rx="14" fill="${WHITE}"/>${lb(T(262, 33, '1950ねんだいに', 12.5) + T(262, 49, 'みつけ', 13, '', 'middle', 700) + T(262, 65, 'なおされた', 13, '', 'middle', 700))}`);
  }

  {
    const Y = [68, 84, 100, 116], hop = [0, 3, 1, 3, 0];
    add('bt-not-same', '320 226', 'ラマーのとっきょはがくふロールのきかい。いまのブルートゥースはじゃまなみちをさけてのりかえる、ずっとあとのぎじゅつ', `
      ${bg(226, '#e3d0ab')}${R(0, 160, 160, 66, '#a9744f')}${R(0, 160, 160, 5, '#c08d64')}${R(160, 0, 160, 226, '#cfdce6')}${R(160, 160, 160, 66, '#9fb3bf')}${R(160, 160, 160, 5, WHITE)}
      ${shadow(80, 172, 56, 5)}${R(24, 56, 112, 114, '#7a4a35', 5)}${R(24, 56, 112, 6, '#a06a4c', 3)}${R(34, 68, 92, 92, '#5c3626', 3)}${roll(46, 78, 68, 72)}<circle cx="136" cy="80" r="6" fill="${GOLD}"/><path d="M136 80H148V92" stroke="#b98f3a" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${Y.map(y => R(188, y - 6, 122, 12, '#b3c5d2', 6)).join('')}${R(188, 94, 122, 12, '#d98472', 6)}<path d="${rep(9, i => `M${194 + i * 13} 104l6 -8`)}" stroke="#f3c4b6" stroke-width="3"/>
      <path d="M${hop.map((h, i) => `${196 + i * 22} ${Y[h]}H${212 + i * 22}`).join('L')}" stroke="${BLUE}" stroke-width="2.500" fill="none"/>${hop.map((h, i) => R(196 + i * 22, Y[h] - 5, 16, 10, BLUE, 3)).join('')}
      ${shadow(216, 184, 18, 4)}<rect x="201" y="134" width="28" height="50" rx="4" fill="#4a5056"/><rect x="204" y="139" width="22" height="39" fill="#8fc0dc"/><path d="M204 139H215L204 166Z" fill="${WHITE}" opacity=".4"/>
      ${waves(236, 154, BLUE, [5, 9], 8)}${shadow(280, 184, 24, 4)}<path d="M262 164V156A18 18 0 0 1 298 156V164" stroke="#6d5fa0" stroke-width="5" fill="none"/><rect x="255" y="160" width="13" height="23" rx="6" fill="${PUR}"/><rect x="292" y="160" width="13" height="23" rx="6" fill="${PUR}"/>
      <circle cx="160" cy="132" r="17" fill="${RED}"/><path d="M151 127H169M151 137H169M166 121L154 143" stroke="${WHITE}" stroke-width="3.200" stroke-linecap="round"/>
      ${tag(80, 18, '1942', null, null, 14)}${tag(80, 42, 'がくふ ロール', null, null, 13)}${tag(80, 200, 'きまった じゅん', null, null, 13)}
      ${tag(240, 18, 'いまの ブルートゥース', null, null, 13)}${tag(248, 46, 'じゃまな みち', 262, 100, 12.5)}${tag(240, 206, 'じゃまを さけて のりかえ', null, null, 11.5)}`);
  }

  add('rc-look-era', '320 220', 'みてみよう：テレビほんたいのよこやしたに、チャンネルやおとのボタンがあるか、みるだけでさがす', `
    ${room(220, 150, '#f0dfc6', '#b98d63')}
    ${shadow(120, 186, 118, 9)}<path d="M4 158H218V182H4Z" fill="#8a6449"/><path d="M4 154H218V160H4Z" fill="#a9825c"/><path d="M80 142H132L140 155H72Z" fill="#4a5056"/>
    <path d="M8 34L176 18V148L8 136Z" fill="#33383d"/><path d="M14 40L170 25V139L14 129Z" fill="#8dbbd3"/><path d="M14 106Q60 82 104 100T170 96V139L14 129Z" fill="#8fb583"/><path d="M14 40L84 33L50 113L14 116Z" fill="${WHITE}" opacity=".2"/>
    <path d="M176 18L204 27V140L176 148Z" fill="#6b7680"/><path d="M176 18L204 27V32L176 24Z" fill="#8d9ca4"/>
    ${rep(4, i => { const y = 52 + i * 17; return `<path d="M185 ${y}L196 ${y - 1.5}V${y + 9.5}L185 ${y + 9}Z" fill="#dfe5e7"/><path d="M185 ${y + 6.5}L196 ${y + 6.8}V${y + 9.5}L185 ${y + 9}Z" fill="#a9b6bc"/>`; })}
    <ellipse cx="190" cy="82" rx="21" ry="44" fill="none" stroke="${GOLD}" stroke-width="4"/>
    ${shadow(268, 206, 32)}${person(268, 206, 2.6, { top: '#6a98bd', bottom: '#c9634e', long: true, hair: '#6b4a35', arm: '<path d="M-6 -21.500L-9 -17L-5 -14M6 -21.500L9 -17L5 -14" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M250 124L220 100" stroke="${INK}" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>
    ${tag(112, 202, 'ほんたいの ボタンは いくつ？', null, null, 13)}`);
})();
