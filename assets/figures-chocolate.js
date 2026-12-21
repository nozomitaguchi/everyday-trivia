// チョコレートの絵（接頭辞 cho-：きほんは cho-、つくりかた cho-mk-、ブルーム cho-bl-、れきし cho-hi-、ことば cho-wd-）。部品は figures-kit2.js。
// 色の約束：ふつうの チョコ＝こげちゃ、ミルクチョコ＝ちゃいろ、ホワイトチョコ＝クリームいろ、カカオの み＝だいだいと きいろ、
// カカオまめ＝むらさきがかった ちゃいろ、かにく（パルプ）＝しろ、さとう＝しろ、ミルク＝みずいろ、ねつ＝あか、つめたい＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, sun, chip, bar, say, flow } = window.AHA_KIT2;
  const DK = '#6b4a35', MK = '#9a6a45', WH = '#f3ead2', BEAN = '#7a5246', PULP = '#fbf6ea', MILK = '#ffffff', LINE = '#4a3426';
  // いたチョコ（よこ nx・たて ny の くぎり）
  const choc = (x, y, w, h, col = DK, nx = 4, ny = 3, rot = 0) => {
    let g = '';
    for (let i = 1; i < nx; i++) g += `<path d="M${x + (w * i) / nx} ${y + 3}V${y + h - 3}" style="stroke:${LINE};stroke-width:1.5;opacity:.45"/>`;
    for (let j = 1; j < ny; j++) g += `<path d="M${x + 3} ${y + (h * j) / ny}H${x + w - 3}" style="stroke:${LINE};stroke-width:1.5;opacity:.45"/>`;
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col};stroke:${LINE};stroke-width:1.5"/>${g}<path d="M${x + 6} ${y + 5}H${x + w * 0.45}" style="stroke:#ffffff;stroke-width:2.5;opacity:.35;stroke-linecap:round"/></g>`;
  };
  // カカオまめ
  const bean = (x, y, s = 1, col = BEAN, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse rx="10" ry="6.5" style="fill:${col};stroke:${LINE};stroke-width:1"/><path d="M-7 0Q0 -2 7 0" style="fill:none;stroke:${LINE};stroke-width:1;opacity:.6"/></g>`;
  // カカオの み（ポッド）。rot は かたむき
  const pod = (x, y, s = 1, col = C.orange, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M-34 0Q-30 -18 0 -19Q30 -18 36 0Q30 18 0 19Q-30 18 -34 0Z" style="fill:${col};stroke:#a8642e;stroke-width:1.5"/>
      ${[-12, -4, 4, 12].map(k => `<path d="M-28 ${k * 0.9}Q0 ${k * 1.5} 32 ${k * 0.6}" style="fill:none;stroke:#a8642e;stroke-width:1;opacity:.55"/>`).join('')}
      <path d="M-34 0h-6" style="stroke:#6b8a3a;stroke-width:3"/></g>`;
  // わった み（なかに まめと かにく）
  const podOpen = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-60 0Q-54 -34 0 -36Q54 -34 62 0Q54 34 0 36Q-54 34 -60 0Z" style="fill:${C.orange};stroke:#a8642e;stroke-width:2"/>
      <path d="M-50 0Q-45 -26 0 -27Q45 -26 52 0Q45 26 0 27Q-45 26 -50 0Z" style="fill:${PULP};stroke:#e0d6c0;stroke-width:1.5"/>
      ${[-36, -24, -12, 0, 12, 24, 36].map(dx => `${bean(dx, -9, 0.75, '#c9a78f', 90)}${bean(dx, 9, 0.75, '#c9a78f', 90)}`).join('')}</g>`;
  // カカオの き（みきに みが なる）
  const ctree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="-110" rx="62" ry="40" style="fill:${C.green}"/><ellipse cx="-36" cy="-96" rx="30" ry="22" style="fill:#3c9a72"/><ellipse cx="36" cy="-98" rx="30" ry="22" style="fill:#3c9a72"/>
      <path d="M-8 0V-80L-30 -100M8 0V-82L30 -102" style="fill:none;stroke:${C.brown};stroke-width:10;stroke-linecap:round"/>
      ${pod(-18, -36, 0.42, C.orange, 80)}${pod(18, -52, 0.42, C.yellow, 100)}${pod(-16, -66, 0.36, C.red, 75)}</g>`;
  // おんどけい
  const thermo = (x, y, h = 80, lvl = 0.5, col = C.red) => `<rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="${x - 3}" y="${y - h * lvl}" width="6" height="${h * lvl}" style="fill:${col}"/><circle cx="${x}" cy="${y + 6}" r="10" style="fill:${col};stroke:${C.gray};stroke-width:1.5"/>`;
  // わりあいの ぼう（p は 0〜1）
  const pbar = (x, y, w, h, p, col, label, val) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" style="fill:${C.grayL};stroke:${C.gray};stroke-width:1"/><rect x="${x}" y="${y}" width="${w * p}" height="${h}" rx="5" style="fill:${col}"/>${label ? T(x - 6, y + h / 2 + 4, label, 'tx-s', 'end') : ''}${val ? T(x + w + 6, y + h / 2 + 4, val, 'tx-s', 'start') : ''}`;
  // カップ
  const cup = (x, y, s = 1, fill = DK) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -30H24L20 20Q0 28 -20 20Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M-22 -22H22L20 -16H-20Z" style="fill:${fill}"/><path d="M24 -18q16 0 14 14q-2 12 -16 12" style="fill:none;stroke:${C.gray};stroke-width:3"/></g>`;
  // ゆげ
  const steam = (x, y) => `<path d="M${x} ${y}q-6 -8 0 -16t0 -16M${x + 12} ${y}q-6 -8 0 -16t0 -16" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-linecap:round"/>`;
  // ふくろ・はこの ラベル
  const label = (x, y, w, h, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${lines.map((s, i) => T(x + 10, y + 20 + i * 18, s, i === 0 ? 'tx' : 'tx-s', 'start')).join('')}`;
  // さとう（しろい つぶの やま）
  const sugar = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 10L0 -14L22 10Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${[[-8, 4], [0, -4], [8, 4], [-2, 6]].map(([a, b]) => `<rect x="${a - 2}" y="${b - 2}" width="4" height="4" style="fill:${C.grayL};stroke:${C.gray};stroke-width:.6"/>`).join('')}</g>`;
  // ミルクの びん
  const milkb = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -26H10V-18L16 -8V22H-16V-8L-10 -18Z" style="fill:${MILK};stroke:${C.water};stroke-width:2"/><rect x="-16" y="0" width="32" height="12" style="fill:${C.waterL}"/></g>`;
  // あぶらの しずく（ココアバター）
  const fat = (x, y, s = 1) => drop(x, y, s, C.yellow);
  // けっしょう（むき・おおきさ）
  const xtal = (x, y, r = 6, col = '#d9c4a8', rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M${-r} 0L0 ${-r * 0.6}L${r} 0L0 ${r * 0.6}Z" style="fill:${col};stroke:${LINE};stroke-width:.8"/>`;
  // ちきゅう（せきどうの おび）
  const globe = (x, y, r = 60, band = true) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.waterL};stroke:${C.water};stroke-width:2"/>
      <path d="M${x - r * 0.6} ${y - r * 0.5}q20 -14 40 -4q10 18 -6 30q-24 6 -34 -26Z" style="fill:#a9cf9a"/><path d="M${x + 8} ${y - r * 0.2}q24 -10 36 6q4 30 -14 46q-20 -10 -22 -52Z" style="fill:#a9cf9a"/>
      ${band ? `<rect x="${x - r}" y="${y - r * 0.33}" width="${2 * r}" height="${r * 0.66}" style="fill:${C.orange};opacity:.35"/>` : ''}
      <path d="M${x - r} ${y}H${x + r}" style="stroke:${C.red};stroke-width:1.5;stroke-dasharray:4 3"/>`;
  // おんどの グラフ（てんの ならび）
  const tline = (pts, col = C.red) => `<path d="M${pts.map(p => p.join(' ')).join('L')}" style="fill:none;stroke:${col};stroke-width:3;stroke-linejoin:round"/>`;

  // ================= きほん（cho-） =================
  F['chocolate-basics'] = {
    alt: 'カカオの みと まめから、いたチョコが できる',
    svg: `${pod(62, 84, 1.1, C.orange, -15)}${bean(54, 128, 1.2)}${bean(82, 136, 1.2, BEAN, 30)}${A('M118 104H150')}
      ${choc(166, 52, 120, 90, DK, 4, 3, 6)}
      ${cap('カカオの まめから できる')}`,
  };
  F['cho-four'] = {
    alt: 'カカオマス、ココアバター、さとう、ミルクの 4つを まぜる',
    svg: `${box(14, 40, 66, 80, '#f4ece6')}<path d="M24 92q24 -24 46 0v16h-46z" style="fill:${DK}"/>${T(47, 138, 'カカオマス', 'tx-s')}
      ${box(90, 40, 66, 80, '#fbf3d8')}${fat(123, 84, 2.2)}${T(123, 138, 'ココアバター', 'tx-s')}
      ${box(166, 40, 66, 80, C.grayL)}${sugar(199, 88, 1.3)}${T(199, 138, 'さとう', 'tx-s')}
      ${box(242, 40, 66, 80, '#e8f1f4')}${milkb(275, 84, 1.2)}${T(275, 138, 'ミルク', 'tx-s')}
      ${T(85, 84, '＋', 'tx-b')}${T(161, 84, '＋', 'tx-b')}${T(237, 84, '＋', 'tx-b')}
      ${cap('4つを まぜて つくる')}`,
  };
  F['cho-butter55'] = {
    alt: 'カカオまめの なかみの はんぶんより おおくは あぶら（やく55パーセント）',
    svg: `${bean(80, 92, 5.2)}${A('M150 92H178')}
      ${pbar(190, 80, 110, 26, 0.55, C.yellow)}${T(220, 98, 'あぶら', 'tx-s')}${T(245, 130, 'やく 55％', 'tx')}
      ${cap('まめの はんぶん いじょうは あぶら')}`,
  };
  F['cho-rule35'] = {
    alt: '「チョコレート」と なのれるのは、カカオぶんが 35パーセントいじょう。そのうち ココアバターは 18パーセントいじょう',
    svg: `${choc(12, 62, 66, 56, DK, 3, 3)}
      ${pbar(180, 60, 120, 24, 0.35, DK, 'カカオぶん', '')}${T(240, 52, '35％いじょう', 'tx-s')}
      ${pbar(180, 112, 120, 24, 0.18, C.yellow, 'あぶら', '')}${T(240, 104, 'うち 18％いじょう', 'tx-s')}
      ${cap('カカオぶん 35％いじょうで チョコレート')}`,
  };
  F['cho-milk'] = {
    alt: 'ミルクいりは、カカオぶん 21パーセントいじょうと、ミルクの こたいぶん 14パーセントいじょうで よい',
    svg: `${choc(20, 56, 90, 70, MK, 3, 3)}
      <rect x="170" y="70" width="120" height="30" rx="5" style="fill:${C.grayL};stroke:${C.gray}"/>
      <rect x="170" y="70" width="${120 * 0.21}" height="30" style="fill:${DK}"/><rect x="${170 + 120 * 0.21}" y="70" width="${120 * 0.14}" height="30" style="fill:${C.waterL};stroke:${C.water}"/>
      ${T(184, 122, 'カカオ', 'tx-s')}${T(184, 138, '21％', 'tx-s')}${T(222, 122, 'ミルク', 'tx-s')}${T(222, 138, '14％', 'tx-s')}
      ${L('M192 100V110')}${L('M216 100V110')}
      ${cap('カカオが すくない ぶんを ミルクで')}`,
  };
  F['cho-jun'] = {
    alt: 'じゅんチョコレートは カカオぶん 15パーセントいじょう。チョコレートの 35パーセントより すくない',
    svg: `${pbar(110, 56, 170, 26, 0.35, DK, 'チョコレート', '')}${T(250, 74, '35％', 'tx-s')}
      ${pbar(110, 108, 170, 26, 0.15, MK, 'じゅんチョコ', '')}${T(250, 126, '15％', 'tx-s')}
      ${sub('カカオぶん の ちがい', 160)}
      ${cap('カカオが すくないと「じゅん」')}`,
  };
  F['cho-60'] = {
    alt: 'チョコの きじが ぜんたいの 60パーセントいじょうなら「チョコレート」、60パーセントみまんなら「チョコレートがし」',
    svg: `${choc(30, 50, 100, 70, DK, 4, 3)}${T(80, 140, 'チョコレート', 'tx')}${T(80, 158, 'きじ 60％いじょう', 'tx-s')}
      <rect x="190" y="74" width="100" height="40" rx="6" style="fill:#e6c07a;stroke:#b98d3e;stroke-width:1.5"/><path d="M190 80q0 -16 16 -16h68q16 0 16 16v8h-100z" style="fill:${DK}"/>
      ${T(240, 140, 'チョコレートがし', 'tx')}${T(240, 158, 'きじ 60％みまん', 'tx-s')}
      ${cap('きじの おもさで なまえが かわる')}`,
  };
  F['cho-white'] = {
    alt: 'ホワイトチョコは、カカオマスを つかわず、ココアバター・さとう・ミルクで つくる',
    svg: `${box(16, 46, 60, 70, '#f4ece6')}<path d="M24 96q22 -22 44 0v12h-44z" style="fill:${DK}"/>${ng(46, 82, 22)}${T(46, 134, 'カカオマス', 'tx-s')}
      ${fat(110, 80, 1.8)}${sugar(146, 86, 1)}${milkb(182, 82, 1)}${A('M206 82H226')}
      ${choc(232, 50, 74, 64, WH, 3, 2)}${T(269, 134, 'ホワイト', 'tx-s')}
      ${cap('ちゃいろの ペーストが はいって いない')}`,
  };
  F['cho-melt'] = {
    alt: 'ココアバターの けっしょうは やく 34ど で とける。たいおんより すこし ひくいので、くちの なかで とける',
    svg: `${thermo(60, 150, 110, 0.62)}${T(84, 90, '34ど', 'tx-b', 'start')}
      ${face(200, 86, 1.6, { mouth: 'open' })}${choc(186, 112, 30, 22, DK, 2, 1)}
      ${cap('くちの なかで とろりと とける')}`,
  };
  F['cho-keep'] = {
    alt: 'チョコは 28ど いかの すずしい ところに おく。れいぞうこなら ふくろに いれて やさいしつへ',
    svg: `${thermo(46, 150, 100, 0.45, C.blue)}${T(64, 98, '28ど いか', 'tx', 'start')}
      <rect x="190" y="30" width="96" height="140" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M190 120H286" style="stroke:${C.gray};stroke-width:2"/>
      <rect x="204" y="128" width="68" height="34" rx="4" style="fill:${C.waterL}"/>${choc(220, 136, 36, 20, DK, 2, 1)}<rect x="216" y="132" width="44" height="28" rx="6" style="fill:none;stroke:${C.blue};stroke-width:1.5;stroke-dasharray:3 2"/>
      ${T(238, 110, 'やさいしつ', 'tx-s')}
      ${cap('すずしい ところに しまう')}`,
  };
  F['cho-asphalt'] = {
    alt: 'チョコも アスファルトも、あついうちに ながして、ひえると かたまる',
    svg: `${box(14, 34, 140, 120, '#f6efe9')}<path d="M40 70h80l-10 40h-60z" style="fill:#ffffff;stroke:${C.gray}"/><path d="M56 60q10 10 0 22" style="fill:none;stroke:${DK};stroke-width:6;stroke-linecap:round"/>${choc(50, 116, 60, 26, DK, 3, 1)}${T(84, 52, 'チョコ', 'tx-s')}
      ${box(166, 34, 140, 120, '#eeeeee')}<rect x="180" y="114" width="112" height="24" style="fill:#3d3d3d"/>${[0, 1, 2, 3, 4, 5].map(i => dot(190 + i * 18, 126, 3, '#9a9a9a')).join('')}${steam(220, 108)}${T(236, 52, 'アスファルト', 'tx-s')}
      ${cap('あついうちに かたちを きめる')}`,
  };
  F['cho-look'] = {
    alt: 'はこの うらの「めいしょう」の らんを みる。いたチョコと ビスケットの おかしで くらべる',
    svg: `${label(20, 36, 150, 92, ['めいしょう', 'チョコレート', 'げんざいりょう…'])}<rect x="14" y="46" width="160" height="30" rx="6" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${choc(196, 40, 100, 56, DK, 4, 2)}<rect x="196" y="116" width="100" height="36" rx="6" style="fill:#e6c07a;stroke:#b98d3e"/><path d="M196 122q0 -14 14 -14h72q14 0 14 14v4h-100z" style="fill:${DK}"/>
      ${T(246, 172, 'どっちが どれ？', 'tx-s')}
      ${cap('はこの うらの なまえを よむ')}`,
  };

  // ================= カカオ（cho-） =================
  F['chocolate-cacao'] = {
    alt: 'カカオの きの みきに、ラグビーボールの かたちの みが なって いる',
    svg: `${ctree(110, 178, 1.15)}${podOpen(252, 100, 0.8)}
      ${cap('みきに なる カカオの み')}`,
  };
  F['cho-belt'] = {
    alt: 'カカオが そだつのは、せきどうから きたと みなみへ 20どの あいだの「カカオベルト」',
    svg: `${globe(100, 94, 72)}${T(100, 84, 'せきどう', 'tx-s')}
      ${T(184, 74, 'きた 20ど', 'tx-s', 'start')}${T(184, 124, 'みなみ 20ど', 'tx-s', 'start')}${L('M172 70H180')}${L('M172 118H180')}
      ${sun(282, 40, 13)}${T(282, 74, '27ど', 'tx-s')}${drop(270, 120, 1.3)}${drop(286, 132, 1.3)}${drop(302, 120, 1.3)}${T(286, 156, 'あめ', 'tx-s')}
      ${cap('あつくて あめの おおい ところ')}`,
  };
  F['cho-tree'] = {
    alt: 'カカオの きは たかさ 6〜7メートル。うえて 3〜4ねんで みが なる',
    svg: `${ctree(90, 176, 1.1)}${L('M172 176V40')}${L('M166 40H178')}${L('M166 176H178')}${T(184, 100, '6〜7', 'tx', 'start')}${T(184, 118, 'メートル', 'tx', 'start')}
      ${adult(286, 108, 0.6)}${T(286, 186, 'ひと', 'tx-s')}
      ${cap('たかさ 6〜7メートル')}`,
  };
  F['cho-flower'] = {
    alt: '1センチほどの ちいさな はなが みきから じかに さき、ちいさな むし ヌカカが かふんを はこぶ',
    svg: `<rect x="40" y="20" width="40" height="170" style="fill:${C.brown}"/>
      ${[[84, 60], [84, 96], [84, 132], [36, 80], [36, 116]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3" ry="7" transform="rotate(${a}) translate(0 -6)" style="fill:#f7e3e3;stroke:#d9a0a8;stroke-width:.8"/>`).join('')}<circle r="2.5" style="fill:#d98a96"/></g>`).join('')}
      <circle cx="210" cy="92" r="40" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="210" cy="92" rx="9" ry="20" transform="rotate(${a} 210 92) translate(0 -18)" style="fill:#f7e3e3;stroke:#d9a0a8"/>`).join('')}<circle cx="210" cy="92" r="7" style="fill:#d98a96"/>
      ${L('M94 96L170 92')}${T(270, 60, '1センチ', 'tx-s')}
      <g transform="translate(262 124)"><ellipse rx="6" ry="3.5" style="fill:#555"/><path d="M-2 -3l-6 -6M2 -3l6 -6" style="stroke:#888;stroke-width:1.5"/></g>${T(270, 150, 'ヌカカ', 'tx-s')}
      ${cap('はなは みきから じかに さく')}`,
  };
  F['cho-pod'] = {
    alt: 'カカオの みは ラグビーボールの かたち。1こ 250グラム〜1キロ、からの あつさ 1センチ。1ねんに 10〜40こ',
    svg: `${pod(110, 88, 1.9, C.orange, -8)}
      ${T(238, 64, '250グラム〜', 'tx-s')}${T(238, 82, '1キロ', 'tx-s')}${T(238, 116, 'からは 1センチ', 'tx-s')}${T(238, 140, '1ぽんに 10〜40こ', 'tx-s')}
      ${cap('ラグビーボールの かたちの み')}`,
  };
  F['cho-pulp'] = {
    alt: 'みを わると、しろくて あまい かにくに つつまれた まめが 30〜40つぶ',
    svg: `${podOpen(100, 94, 1.3)}${T(270, 78, 'まめ', 'tx-s')}${T(270, 96, '30〜40つぶ', 'tx-s')}${L('M236 88L150 88')}
      ${T(270, 140, 'しろい かにく', 'tx-s')}${L('M230 136L156 118')}
      ${cap('あまい かにくに まめが ならぶ')}`,
  };
  F['cho-ferment'] = {
    alt: 'まめを かにくごと つんで はっこう させる。はじめの 1〜2にちは こうぼが はたらく',
    svg: `<path d="M40 150Q110 70 180 150Z" style="fill:${PULP};stroke:#d8cdb4;stroke-width:2"/>${[[80, 136], [100, 124], [120, 120], [140, 126], [160, 138], [96, 142], [126, 140]].map(([x, y]) => bean(x, y, 0.8, '#c9a78f', 20)).join('')}
      ${[0, 1, 2].map(i => `<circle cx="${236 + i * 22}" cy="${70 + (i % 2) * 14}" r="8" style="fill:#f0e2b0;stroke:#c9b06a"/>`).join('')}${T(258, 112, 'こうぼ', 'tx-s')}${T(258, 140, '6にち くらい', 'tx-s')}
      ${cap('かにくごと はっこう させる')}`,
  };
  F['cho-dry'] = {
    alt: 'はっこう した まめを ひに ほして、みずを 40パーセントいじょうから 7パーセントいかへ へらす',
    svg: `${sun(270, 40, 16)}<rect x="20" y="120" width="200" height="14" rx="3" style="fill:${C.brown}"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => bean(36 + i * 24, 112, 0.9, BEAN, i * 25)).join('')}
      ${T(60, 70, 'みず 40％', 'tx')}${A('M108 66H150')}${T(194, 70, '7％いか', 'tx')}
      ${cap('ほして くさりにくく する')}`,
  };
  F['cho-kinds'] = {
    alt: 'カカオの ひんしゅは 3つ。フォラステロが 80〜90パーセント、トリニタリオ 10〜15パーセント、クリオロは やく 0.5パーセント',
    svg: `${bar(120, 46, 170, 26, C.orange, 'フォラステロ', '')}${T(205, 64, '80〜90％', 'tx-s')}
      ${bar(120, 88, 26, 26, C.yellow, 'トリニタリオ', '10〜15％')}
      ${bar(120, 130, 3, 26, C.red, 'クリオロ', 'やく 0.5％')}
      ${cap('ほとんどが フォラステロ')}`,
  };
  F['cho-world'] = {
    alt: 'せかいの カカオの やく 77パーセントは アフリカで とれる。にほんの ゆにゅうは せかいの やく 1パーセント',
    svg: `${globe(80, 96, 56, false)}
      ${pbar(170, 56, 130, 26, 0.77, C.orange)}${T(235, 48, 'アフリカ やく 77％', 'tx-s')}
      ${pbar(170, 118, 130, 26, 0.01, C.red)}${T(235, 110, 'にほんの ゆにゅう やく 1％', 'tx-s')}
      ${cap('カカオの おおくは アフリカから')}`,
  };
  F['cho-look-map'] = {
    alt: 'はこに かいて ある くにを ちきゅうぎで さがし、せきどうに ちかいか たしかめる',
    svg: `${globe(100, 96, 64)}${kid(230, 84, 1.1)}${label(250, 24, 64, 40, ['くに？'])}
      ${A('M212 96Q180 96 150 98')}
      ${cap('せきどうの ちかくに ある？')}`,
  };

  // ================= つくりかた（cho-mk-） =================
  const belt = (y = 130) => `<rect x="10" y="${y}" width="300" height="10" rx="5" style="fill:${C.gray}"/>${[30, 80, 130, 180, 230, 280].map(x => `<circle cx="${x}" cy="${y + 5}" r="3" style="fill:#ffffff"/>`).join('')}`;
  const tank = (x, y, w = 90, h = 80, fill = DK) => `<path d="M${x} ${y}h${w}v${h - 16}q0 16 -16 16h${-(w - 32)}q-16 0 -16 -16z" style="fill:#dfe5e7;stroke:${C.gray};stroke-width:2"/><path d="M${x + 6} ${y + h * 0.4}h${w - 12}v${h * 0.6 - 18}q0 12 -12 12h${-(w - 36)}q-12 0 -12 -12z" style="fill:${fill}"/>`;
  F['chocolate-making'] = {
    alt: 'カカオまめを やいて、すりつぶし、まぜて、かたに ながして いたチョコに する',
    svg: `${flow(['やく', 'つぶす', 'まぜる', 'かた'], 70, 44, 77, 30, ['#f6d9c8', '#e9d6c8', '#f4ece6', '#e8e1da'])}
      ${bean(44, 124, 1.4)}<path d="M108 124q14 -10 28 0q-14 10 -28 0z" style="fill:${DK}"/>${tank(176, 108, 50, 36)}${choc(254, 110, 50, 34, DK, 3, 2)}
      ${cap('まめから いたチョコへ')}`,
  };
  F['cho-mk-sort'] = {
    alt: 'とどいた まめから、わるい まめや いし・ごみを とりのぞく',
    svg: `${belt(120)}${[0, 1, 2, 3, 4, 5].map(i => bean(40 + i * 44, 112, 1.1, BEAN, i * 20)).join('')}
      <path d="M150 104l10 -6l10 4l-4 8l-12 2z" style="fill:#9a9a9a"/>${ng(160, 74, 14)}${T(160, 52, 'いし', 'tx-s')}
      ${bean(250, 74, 1.1, '#3c3c3c', 30)}${ng(250, 74, 14)}${T(250, 52, 'わるい まめ', 'tx-s')}
      ${cap('わるい まめや ごみを よける')}`,
  };
  F['cho-mk-roast'] = {
    alt: 'まめを 100〜140どで やく。カカオの かおりと あじが でる',
    svg: `<ellipse cx="130" cy="110" rx="76" ry="40" style="fill:#5a5a5a"/><ellipse cx="130" cy="104" rx="66" ry="30" style="fill:#7a6a5c"/>
      ${[[90, 100], [112, 96], [134, 104], [156, 98], [176, 106], [120, 112], [146, 114]].map(([x, y], i) => bean(x, y, 0.9, '#5a3a2a', i * 30)).join('')}
      ${[100, 130, 160].map(x => `<path d="M${x} 160q-8 -6 0 -12q8 -6 0 -12" style="fill:none;stroke:${C.red};stroke-width:3"/>`).join('')}
      ${T(260, 90, '100〜140ど', 'tx')}${steam(110, 64)}${steam(150, 64)}
      ${cap('こんがり やいて かおりを だす')}`,
  };
  F['cho-mk-nib'] = {
    alt: 'やいた まめを くだいて、かわを ふきとばすと、なかみの かけら「カカオニブ」が のこる',
    svg: `${bean(50, 90, 2.4)}${A('M86 90H112')}
      ${[[130, 80], [146, 98], [160, 82], [140, 110]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 40})" d="M-7 -4L6 -6L8 4L-4 7Z" style="fill:${BEAN}"/>`).join('')}
      ${[[200, 50], [222, 42], [236, 62]].map(([x, y]) => `<path d="M${x} ${y}q8 -4 14 2" style="fill:none;stroke:#c9a78f;stroke-width:3"/>`).join('')}${A('M176 70L200 56')}${T(232, 32, 'かわ', 'tx-s')}
      ${T(150, 146, 'カカオニブ', 'tx')}
      ${cap('かわを とって なかみだけに')}`,
  };
  F['cho-mk-mass'] = {
    alt: 'カカオニブを すりつぶすと、あぶらが おおいので、どろりと した「カカオマス」に なる',
    svg: `<ellipse cx="100" cy="120" rx="70" ry="24" style="fill:#cfcfcf"/><path d="M40 112q60 -30 120 0" style="fill:#bdbdbd"/>
      <ellipse cx="100" cy="110" rx="50" ry="14" style="fill:${DK}"/>
      <path d="M236 40v70" style="stroke:${C.gray};stroke-width:8"/><path d="M200 110q36 -14 72 0q-10 40 -36 50q-26 -10 -36 -50z" style="fill:${DK}"/>
      ${T(236, 176, 'どろり', 'tx-s')}
      ${cap('すりつぶすと どろどろの カカオマス')}`,
  };
  F['cho-mk-mix'] = {
    alt: 'カカオマスに、さとう・ココアバター・ミルクを まぜる',
    svg: `${tank(110, 80, 110, 90, MK)}<path d="M165 40V140M140 130H190" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/>
      ${sugar(46, 70, 1.3)}${A('M70 74L104 96')}${fat(46, 126, 1.6)}${A('M62 124L104 120')}${milkb(270, 72, 1.2)}${A('M252 82L226 98')}
      ${cap('さとうや ミルクを まぜる')}`,
  };
  F['cho-mk-roll'] = {
    alt: 'ローラーに かけて、つぶを 20ミクロン いかに する。したで ざらざらを かんじない おおきさ',
    svg: `${[0, 1, 2, 3].map(i => `<circle cx="${70 + i * 26}" cy="${150 - i * 28}" r="16" style="fill:#d6dcdf;stroke:${C.gray};stroke-width:2"/>`).join('')}
      <path d="M58 168q30 -4 40 -18" style="fill:none;stroke:${MK};stroke-width:6"/>
      <circle cx="236" cy="86" r="50" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[[214, 70], [240, 66], [258, 88], [228, 96], [244, 110], [210, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:${MK}"/>`).join('')}
      ${T(236, 156, '20ミクロン いか', 'tx-s')}
      ${cap('したで わからない こまかさに')}`,
  };
  F['cho-mk-conche'] = {
    alt: 'ながい じかん ねりつづける「コンチング」で、なめらかに し、すっぱい においを とばす',
    svg: `${tank(80, 70, 160, 90, MK)}<path d="M120 130q40 -20 80 0" style="fill:none;stroke:#ffffff;stroke-width:4"/><path d="M200 130l-8 -8M200 130l-10 2" style="stroke:#ffffff;stroke-width:4;stroke-linecap:round"/>
      ${[0, 1, 2].map(i => `<path d="M${130 + i * 30} 62q-6 -10 0 -18t0 -18" style="fill:none;stroke:${C.yellow};stroke-width:2.5"/>`).join('')}${T(160, 28, 'すっぱい におい', 'tx-s')}
      ${cap('ながい じかん ねる')}`,
  };
  F['cho-mk-lindt'] = {
    alt: '1879ねん、リンツの きかいが 3にち うごきつづけて、とろける チョコが できた という はなし',
    svg: `${tank(30, 80, 120, 80, MK)}<path d="M60 130q30 -16 60 0" style="fill:none;stroke:#ffffff;stroke-width:4"/>
      ${[0, 1, 2].map(i => `<g>${box(170 + i * 46, 60, 40, 40, '#ffffff', 6)}${T(190 + i * 46, 86, `${i + 1}にち`, 'tx-s')}</g>`).join('')}
      ${T(236, 130, 'とろける チョコ', 'tx')}${T(60, 50, '1879ねん', 'tx')}
      ${cap('とめわすれて 3にち？')}`,
  };
  F['cho-mk-temper'] = {
    alt: 'テンパリング：50〜55どで とかし、27〜29どまで さげ、31〜32どまで あげる',
    svg: `${L('M40 30V160H300')}
      ${tline([[50, 46], [120, 46], [180, 130], [210, 130], [250, 104], [296, 104]])}
      ${T(84, 38, '50〜55ど', 'tx-s')}${T(196, 150, '27〜29ど', 'tx-s')}${T(274, 96, '31〜32ど', 'tx-s')}
      ${cap('おんどを さげて、すこし あげる')}`,
  };
  F['cho-mk-mold'] = {
    alt: 'かたに ながしこみ、かたを ゆすって なかの あわを ぬく',
    svg: `<rect x="60" y="110" width="200" height="40" rx="4" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${70 + i * 48}" y="116" width="40" height="28" rx="3" style="fill:${DK}"/>`).join('')}
      <path d="M130 40v60" style="stroke:${DK};stroke-width:10;stroke-linecap:round"/>
      <path d="M44 130l-12 0M276 130l12 0" style="stroke:${C.orange};stroke-width:3;stroke-linecap:round"/><path d="M36 122l-8 8l8 8M284 122l8 8l-8 8" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${[0, 1, 2].map(i => `<circle cx="${200 + i * 10}" cy="${96 - i * 12}" r="3" style="fill:none;stroke:${C.water};stroke-width:1.5"/>`).join('')}${T(240, 60, 'あわ', 'tx-s')}
      ${cap('かたを ゆすって あわを ぬく')}`,
  };
  F['cho-mk-cool'] = {
    alt: 'ちょうど よい おんどで ひやして かため、かたを うらがえして はがし、つつんで はこに つめる',
    svg: `<rect x="20" y="70" width="110" height="70" rx="6" style="fill:#e6f0f4;stroke:${C.blue};stroke-width:2"/>${[0, 1, 2].map(i => `<path d="M${40 + i * 30} 60l6 -8l6 8" style="fill:none;stroke:${C.blue};stroke-width:2"/>`).join('')}${choc(40, 92, 70, 34, DK, 3, 2)}
      ${A('M140 106H166')}${choc(176, 90, 56, 40, DK, 3, 2, -10)}${A('M240 106H254')}<rect x="258" y="84" width="48" height="44" rx="4" style="fill:${C.red}"/><path d="M258 96h48" style="stroke:#d9d9d9;stroke-width:4"/>
      ${cap('ひやして はがして つつむ')}`,
  };
  F['cho-mk-look'] = {
    alt: 'いたチョコを わって、パキッと いう おとと、ひょうめんの つやを たしかめる',
    svg: `${choc(60, 70, 80, 60, DK, 2, 2, -12)}${choc(150, 76, 80, 60, DK, 2, 2, 12)}
      ${star(146, 60, 10)}${T(150, 40, 'パキッ', 'tx-b')}
      <path d="M70 80l10 -6" style="stroke:#ffffff;stroke-width:3;opacity:.7;stroke-linecap:round"/>
      ${T(272, 110, 'つや？', 'tx-s')}
      ${cap('わる おとと つやを たしかめる')}`,
  };

  // ================= ブルーム（cho-bl-） =================
  const bloomBar = (x, y, w, h) => `${choc(x, y, w, h, DK, 3, 2)}${[...Array(26)].map((_, i) => `<circle cx="${x + 8 + ((i * 37) % (w - 16))}" cy="${y + 8 + ((i * 23) % (h - 16))}" r="${2 + (i % 3)}" style="fill:#e8e2d8;opacity:.85"/>`).join('')}`;
  F['chocolate-bloom'] = {
    alt: 'ひょうめんが しろく なった チョコと、つやの ある チョコ',
    svg: `${choc(30, 56, 110, 80, DK, 3, 2)}${bloomBar(180, 56, 110, 80)}
      ${T(85, 156, 'ピカピカ', 'tx-s')}${T(235, 156, 'しろい こな', 'tx-s')}
      ${cap('チョコが しろく なる')}`,
  };
  F['cho-bl-notmold'] = {
    alt: 'しろい こなは カビでは ない。たべても がいは ない',
    svg: `${bloomBar(30, 60, 110, 70)}${ok(85, 95, 44)}
      <g transform="translate(236 96)">${[0, 1, 2, 3, 4].map(i => `<circle cx="${(i - 2) * 12}" cy="${(i % 2) * 8}" r="9" style="fill:#9fb08a"/>`).join('')}</g>${ng(236, 96, 30)}${T(236, 146, 'カビ', 'tx-s')}
      ${cap('カビでは ない')}`,
  };
  F['cho-bl-six'] = {
    alt: 'ココアバターは 6とおりの けっしょうの かたちに なれる。とける おんどは 1がたが ひくく、6がたが たかい',
    svg: `${[17, 23, 26, 28, 34, 36].map((t, i) => `${bar(40 + i * 46, 150 - (t - 10) * 4.4, 34, (t - 10) * 4.4, i === 4 ? DK : '#c9a78f', '', '')}${T(57 + i * 46, 166, ['1', '2', '3', '4', '5', '6'][i] + 'がた', 'tx-s')}${T(57 + i * 46, 142 - (t - 10) * 4.4, t + 'ど', 'tx-s')}`).join('')}
      ${cap('ならびかたで とける おんどが ちがう')}`,
  };
  F['cho-bl-v'] = {
    alt: '5がた（ブイがた）の けっしょうだと、つやが あり、パキッと われて、くちで ちょうど よく とける',
    svg: `${choc(30, 50, 100, 80, DK, 3, 2)}<path d="M40 58l30 -2" style="stroke:#ffffff;stroke-width:4;opacity:.6;stroke-linecap:round"/>
      ${T(214, 62, 'つや', 'tx')}${T(214, 98, 'パキッ', 'tx')}${T(214, 134, 'くちどけ', 'tx')}${[62, 98, 134].map(y => ok(168, y - 5, 9)).join('')}
      ${cap('5がたの けっしょうが いい')}`,
  };
  F['cho-bl-temper'] = {
    alt: 'いちど ひやして ふあんていな けっしょうを つくり、すこし あたためて とかし、あんていな かたちに かえる',
    svg: `${L('M30 40V150H300')}${tline([[40, 50], [110, 50], [170, 132], [200, 132], [240, 104], [296, 104]])}
      ${[[180, 124], [192, 120], [186, 140]].map(([x, y], i) => xtal(x, y, 6, '#c9a78f', i * 50)).join('')}
      ${[[262, 96], [276, 96], [290, 96]].map(([x, y]) => xtal(x, y, 6, DK, 0)).join('')}
      ${T(186, 166, 'ばらばら', 'tx-s')}${T(276, 78, 'そろう', 'tx-s')}
      ${cap('さげて、あげて、けっしょうを そろえる')}`,
  };
  F['cho-bl-fat'] = {
    alt: 'あつい ところで とけた チョコが また ひえて かたまると、ココアバターの けっしょうが あらく なって しろく なる',
    svg: `${sun(36, 40, 14)}${choc(20, 80, 70, 50, DK, 2, 2)}${A('M98 104H120')}
      <path d="M128 90q30 -10 60 0q4 30 -30 40q-34 -4 -30 -40z" style="fill:${DK}"/>${T(158, 150, 'とける', 'tx-s')}${A('M196 104H218')}
      ${bloomBar(226, 80, 74, 50)}${T(263, 150, 'しろく なる', 'tx-s')}
      ${cap('とけて また かたまると しろく')}`,
  };
  F['cho-bl-scatter'] = {
    alt: 'おおきな けっしょうが ひょうめんに できると、ひかりが あちこちに ちって しろく みえる',
    svg: `<rect x="20" y="120" width="280" height="50" style="fill:${DK}"/>
      ${[[70, 120], [150, 116], [230, 120]].map(([x, y], i) => xtal(x, y, 22, '#efe6da', i * 15)).join('')}
      ${[70, 150, 230].map(x => `<path class="arw" d="M${x - 30} 40L${x - 4} 108"/><path class="arw" d="M${x} 104L${x - 34} 80"/><path class="arw" d="M${x + 4} 104L${x + 36} 76"/>`).join('')}
      ${sun(28, 30, 10)}
      ${cap('ひかりが ちらばって しろく みえる')}`,
  };
  F['cho-bl-gap'] = {
    alt: 'ミルクチョコでは、とけた ココアバターが なかへ すいこまれ、ひょうめんに すきまが できて しろく みえる',
    svg: `<rect x="20" y="80" width="280" height="90" style="fill:${MK}"/>
      ${[[60, 80], [120, 80], [190, 80], [250, 80]].map(([x, y]) => `<path d="M${x - 12} ${y}q12 22 24 0z" style="fill:#ffffff"/>`).join('')}
      ${[60, 120, 190, 250].map(x => A(`M${x} 108V140`)).join('')}${[[70, 150], [140, 156], [210, 150]].map(([x, y]) => fat(x, y, 1.2)).join('')}
      ${T(160, 60, 'ひょうめんに すきま', 'tx-s')}
      ${cap('すきまが ひかりを ちらす')}`,
  };
  F['cho-bl-sugar'] = {
    alt: 'れいぞうこから だした チョコに みずてきが つき、さとうが とけて、かわくと しろく のこる',
    svg: `<rect x="14" y="40" width="70" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(49, 100, 'れいぞうこ', 'tx-s')}${A('M90 96H112')}
      ${choc(118, 74, 70, 50, DK, 2, 2)}${[[130, 84], [150, 96], [170, 82], [160, 112], [136, 110]].map(([x, y]) => drop(x, y, 0.8)).join('')}${A('M196 96H218')}
      ${choc(224, 74, 70, 50, DK, 2, 2)}${[[236, 84], [256, 96], [276, 82], [266, 112], [242, 110]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" style="fill:#ffffff"/>`).join('')}
      ${T(153, 146, 'みずてき', 'tx-s')}${T(259, 146, 'さとう', 'tx-s')}
      ${cap('みずてきで さとうが うきでる')}`,
  };
  F['cho-bl-keep'] = {
    alt: 'ファットブルームは とかして テンパリングしなおせば もどせる。シュガーブルームは もどせない。28ど いかの すずしい ところに おく',
    svg: `${bloomBar(20, 40, 70, 44)}${A('M96 62H118')}${choc(124, 40, 70, 44, DK, 2, 2)}${ok(232, 62, 14)}${T(270, 66, 'あぶら', 'tx-s')}
      ${choc(20, 106, 70, 44, DK, 2, 2)}${[[30, 116], [50, 130], [70, 118], [80, 138]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" style="fill:#ffffff"/>`).join('')}${A('M96 128H118')}${T(158, 133, '？', 'tx-b')}${ng(232, 128, 14)}${T(270, 132, 'さとう', 'tx-s')}
      ${cap('すずしい ところで しろく させない')}`,
  };
  F['cho-bl-ice'] = {
    alt: 'いえで つくった こおりの まんなかが しろいのも、ちいさな あわが ひかりを ちらすから',
    svg: `<rect x="40" y="40" width="110" height="110" rx="10" style="fill:#e3f1f6;stroke:${C.water};stroke-width:2"/>
      <ellipse cx="95" cy="95" rx="30" ry="30" style="fill:#ffffff;opacity:.9"/>${[[85, 85], [100, 92], [92, 106], [106, 104], [96, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:none;stroke:${C.water}"/>`).join('')}
      ${T(95, 170, 'こおり', 'tx-s')}${T(170, 100, '＝', 'tx-b')}
      ${bloomBar(196, 66, 100, 60)}${T(246, 170, 'チョコ', 'tx-s')}
      ${cap('どちらも ひかりを ちらして しろい')}`,
  };
  F['cho-bl-look'] = {
    alt: 'しろく なった ところと つやの ある ところを ルーペで みくらべる',
    svg: `${choc(30, 60, 170, 90, DK, 4, 2)}${[...Array(14)].map((_, i) => `<circle cx="${120 + ((i * 29) % 70)}" cy="${70 + ((i * 17) % 70)}" r="${2 + (i % 3)}" style="fill:#e8e2d8"/>`).join('')}
      <circle cx="250" cy="80" r="38" style="fill:#ffffff;opacity:.6;stroke:${C.gray};stroke-width:5"/><path d="M276 108l24 26" style="stroke:${C.brown};stroke-width:10;stroke-linecap:round"/>
      ${T(70, 52, 'ピカピカ', 'tx-s')}${T(160, 52, 'しろい', 'tx-s')}
      ${cap('ルーペで みくらべる')}`,
  };

  // ================= れきし（cho-hi-） =================
  const yr = (x, y, s) => `<rect x="${x - 38}" y="${y - 16}" width="76" height="24" rx="12" style="fill:${C.pale}"/>${T(x, y + 1, s, 'tx')}`;
  F['chocolate-history'] = {
    alt: 'カカオは むかし のみもの。いまは たべる いたチョコ',
    svg: `${cup(76, 104, 1.5, DK)}${steam(66, 50)}${T(76, 160, 'むかし', 'tx-s')}${A('M128 100H184')}
      ${choc(196, 62, 100, 74, MK, 4, 3)}${T(246, 160, 'いま', 'tx-s')}
      ${cap('のみものから たべる チョコへ')}`,
  };
  F['cho-hi-ancient'] = {
    alt: 'むかしの なかなんべいでは、カカオに トウモロコシの こなや とうがらしを まぜて のんだ',
    svg: `<path d="M60 150q50 -10 100 0l-10 -40h-80z" style="fill:#c98a5a"/>${cup(110, 94, 1.1, DK)}
      <path d="M186 90q10 -30 20 0q-4 44 -10 50q-6 -6 -10 -50z" style="fill:${C.yellow}"/>${T(196, 160, 'トウモロコシ', 'tx-s')}
      <path d="M274 70q20 10 14 60q-4 6 -10 0q4 -40 -4 -60z" style="fill:${C.red}"/>${T(282, 160, 'とうがらし', 'tx-s')}
      ${T(110, 40, '5000ねんいじょう まえ', 'tx-s')}
      ${cap('からい のみもの だった')}`,
  };
  F['cho-hi-money'] = {
    alt: 'アステカでは、カカオまめが おかねや みつぎものとして つかわれた',
    svg: `${[0, 1, 2, 3, 4].map(i => bean(60 + i * 20, 110 - (i % 2) * 8, 1.3, BEAN, i * 30)).join('')}${T(100, 150, 'カカオまめ', 'tx-s')}
      ${T(170, 106, '＝', 'tx-b')}
      <circle cx="240" cy="100" r="32" style="fill:${C.yellow};stroke:#b98d3e;stroke-width:3"/>${T(240, 106, 'おかね', 'tx')}
      ${cap('まめが おかねの かわり')}`,
  };
  F['cho-hi-columbus'] = {
    alt: '1502ねん、コロンブスは カヌーに つんで あった カカオまめを「アーモンド」と かいた',
    svg: `<path d="M20 120q60 24 140 0l-12 18h-116z" style="fill:${C.brown}"/>${[0, 1, 2, 3].map(i => bean(54 + i * 22, 112, 1, BEAN, i * 25)).join('')}
      <path d="M0 150q40 -8 80 0t80 0t80 0t80 0V200H0z" style="fill:${C.waterL}"/>
      ${say(176, 40, 130, 40, '「アーモンド」？', 140, 100)}${T(240, 120, '1502ねん', 'tx')}
      ${cap('はじめは きょうみを もたなかった', 186)}`,
  };
  F['cho-hi-drink'] = {
    alt: '1521ねん、コルテスが あまく ない からい のみもの「ショコラトル」を スペインへ つたえた',
    svg: `${cup(80, 106, 1.6, DK)}${T(80, 170, 'ショコラトル', 'tx-s')}
      <path d="M150 100h80" class="arw"/>${T(190, 86, '1521ねん', 'tx-s')}
      <rect x="244" y="64" width="56" height="40" style="fill:${C.red}"/><rect x="244" y="76" width="56" height="16" style="fill:${C.yellow}"/><path d="M244 64v80" style="stroke:${C.gray};stroke-width:3"/>${T(272, 162, 'スペイン', 'tx-s')}
      ${cap('あまく ない からい のみもの', 192)}`,
  };
  F['cho-hi-sugar'] = {
    alt: 'ヨーロッパで さとうや シナモンを いれた あまい のみものに なり、にんきに なった',
    svg: `${cup(110, 110, 1.6, MK)}${steam(98, 56)}${sugar(210, 90, 1.4)}<rect x="240" y="110" width="50" height="10" rx="5" transform="rotate(-20 265 115)" style="fill:#a0683c"/>${T(240, 150, 'さとう・シナモン', 'tx-s')}
      ${cap('あまい のみものに なった')}`,
  };
  F['cho-hi-press'] = {
    alt: '1828ねん、ヴァン・ホーテンの しぼりきで あぶらを 55パーセントから 28パーセントへ へらし、こなの ココアに',
    svg: `<rect x="40" y="30" width="100" height="14" style="fill:${C.gray}"/><path d="M90 44v26" style="stroke:${C.gray};stroke-width:8"/><rect x="56" y="70" width="68" height="14" style="fill:${C.gray}"/>
      <rect x="56" y="86" width="68" height="40" style="fill:${DK}"/><rect x="50" y="126" width="80" height="10" style="fill:${C.gray}"/>${fat(140, 150, 1.6)}${fat(152, 162, 1.2)}
      ${pbar(196, 56, 100, 20, 0.55, C.yellow)}${T(246, 50, '55％', 'tx-s')}${A('M246 82V100')}${pbar(196, 104, 100, 20, 0.28, C.yellow)}${T(246, 140, '28％', 'tx-s')}
      ${T(90, 20, '1828ねん', 'tx-s')}
      ${cap('あぶらを しぼって ココアに')}`,
  };
  F['cho-hi-fry'] = {
    alt: '1847ねん、フライが カカオマスに ココアバターを たして かため、たべる チョコを つくった',
    svg: `<path d="M30 110q30 -16 60 0q-6 24 -30 26q-24 -2 -30 -26z" style="fill:${DK}"/>${T(60, 156, 'カカオマス', 'tx-s')}${T(104, 112, '＋', 'tx-b')}
      ${fat(140, 108, 2)}${T(140, 156, 'ココアバター', 'tx-s')}${A('M172 104H196')}
      ${choc(206, 70, 90, 64, DK, 3, 2)}${T(251, 156, 'たべる チョコ', 'tx-s')}${T(160, 40, '1847ねん', 'tx')}
      ${cap('あぶらを たして かためた')}`,
  };
  F['cho-hi-milk'] = {
    alt: '1875ねん、ペーターが ネスレの れんにゅうを つかって、たべる ミルクチョコを つくった',
    svg: `<rect x="40" y="70" width="60" height="70" rx="6" style="fill:#ffffff;stroke:${C.water};stroke-width:2"/><rect x="40" y="94" width="60" height="22" style="fill:${C.waterL}"/>${T(70, 160, 'れんにゅう', 'tx-s')}
      ${T(124, 110, '＋', 'tx-b')}${choc(150, 80, 50, 40, DK, 2, 2)}${A('M210 100H230')}${choc(238, 70, 66, 58, MK, 3, 2)}${T(271, 150, 'ミルクチョコ', 'tx-s')}
      ${T(160, 40, '1875ねん', 'tx')}
      ${cap('ミルクの チョコが できた')}`,
  };
  F['cho-hi-lindt'] = {
    alt: '1879ねん、スイスの リンツが コンチングで なめらかに とける チョコを つくった',
    svg: `<path d="M40 130q0 -50 60 -50h40q60 0 60 50z" style="fill:#c9cfd2;stroke:${C.gray};stroke-width:2"/><path d="M60 126q0 -30 50 -32h20q50 2 50 32z" style="fill:${MK}"/>
      <path d="M120 70v50" style="stroke:${C.gray};stroke-width:5"/>${T(120, 50, '1879ねん', 'tx')}
      ${A('M212 110H232')}${choc(240, 84, 62, 46, MK, 2, 2)}${T(271, 152, 'とける チョコ', 'tx-s')}
      ${cap('ねりつづけて なめらかに')}`,
  };
  F['cho-hi-1797'] = {
    alt: '1797ねん、ながさきの きろくに「しょくらあと むっつ」と かかれて いる',
    svg: `<rect x="70" y="30" width="180" height="140" rx="4" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/>
      ${T(214, 70, 'しょくらあと', 'tx')}${T(214, 96, 'むっつ', 'tx')}
      <path d="M110 56v100M140 56v100" style="stroke:#c9b48a;stroke-width:1"/>
      ${T(160, 190, '1797ねん ながさき', 'tx-s')}`,
  };
  F['cho-hi-iwakura'] = {
    alt: '1873ねん、いわくら しせつだんが フランスの チョコこうじょうを みた',
    svg: `<rect x="150" y="70" width="150" height="90" style="fill:#e8e1da;stroke:${C.gray}"/><path d="M150 70l30 -24l30 24l30 -24l30 24l30 -24v24" style="fill:#d9cfc4;stroke:${C.gray}"/><rect x="270" y="30" width="14" height="40" style="fill:${C.gray}"/>
      ${T(225, 124, 'チョコこうじょう', 'tx-s')}
      ${adult(60, 80, 0.8, { shirt: '#3c3c3c' })}${adult(100, 84, 0.75, { shirt: '#3c3c3c' })}
      ${T(80, 40, '1873ねん', 'tx')}
      ${cap('フランスの こうじょうを けんがく')}`,
  };
  F['cho-hi-1878'] = {
    alt: '1878ねん、とうきょうの ふうげつどうが チョコを うりだした。「ちょこれいとう」などの かんじを あてた',
    svg: `<rect x="30" y="50" width="120" height="100" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/><path d="M30 50l60 -26l60 26" style="fill:#c9b48a"/>${T(90, 110, 'ふうげつどう', 'tx-s')}
      ${box(180, 50, 120, 100, '#ffffff')}${T(240, 92, 'ちょこれいとう', 'tx')}${T(240, 120, '（かんじで）', 'tx-s')}
      ${cap('1878ねん とうきょうで うりだす')}`,
  };
  F['cho-hi-1918'] = {
    alt: '1918ねん、もりながが カカオまめから つくる こくさんの ミルクチョコを うりだした',
    svg: `${bean(50, 100, 1.8)}${A('M76 100H100')}<rect x="108" y="60" width="100" height="80" style="fill:#e8e1da;stroke:${C.gray}"/><rect x="180" y="30" width="14" height="30" style="fill:${C.gray}"/>${T(158, 106, 'こうじょう', 'tx-s')}
      ${A('M214 100H236')}${choc(242, 72, 62, 56, MK, 2, 2)}${T(160, 40, '1918ねん', 'tx', 'end')}
      ${cap('まめから にほんで つくった')}`,
  };
  F['cho-hi-war'] = {
    alt: '1940〜1950ねんは せんそうで カカオまめが はいらなかった。1960ねんに ゆにゅうが じゆうに なった',
    svg: `${L('M20 110H300')}
      ${yr(70, 80, '1937')}${yr(160, 80, '1950')}${yr(250, 80, '1960')}
      <rect x="80" y="106" width="70" height="8" style="fill:${C.red}"/>${T(115, 140, 'はいらない', 'tx-s')}
      ${bean(250, 140, 1.4)}${ok(250, 140, 20)}${T(250, 176, 'じゆうに', 'tx-s')}
      ${sub('せんそうで まめが とだえた', 194)}`,
  };
  F['cho-hi-table'] = {
    alt: 'ねんぴょう：1521 スペインへ、1828 ココア、1847 たべる チョコ、1875 ミルクチョコ、1879 コンチング、1918 にほんの まめから',
    svg: `${L('M20 100H300')}
      ${[['1521', 'スペインへ'], ['1828', 'ココア'], ['1847', 'たべる'], ['1875', 'ミルク'], ['1879', 'なめらか'], ['1918', 'にほん']].map(([y, s], i) => `<circle cx="${36 + i * 50}" cy="100" r="6" style="fill:${i < 5 ? MK : C.red}"/>${T(36 + i * 50, i % 2 ? 132 : 80, y, 'tx-s')}${T(36 + i * 50, i % 2 ? 150 : 62, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの チョコに')}`,
  };
  F['cho-hi-look'] = {
    alt: 'ココアの かんと いたチョコの はこの「げんざいりょうめい」を くらべる',
    svg: `<rect x="40" y="40" width="80" height="110" rx="8" style="fill:${C.red}"/><rect x="40" y="70" width="80" height="40" style="fill:#ffffff"/>${T(80, 96, 'ココア', 'tx-s')}
      ${label(150, 40, 150, 110, ['げんざいりょう', 'さとう、カカオマス、', 'ココアバター…'])}
      ${cap('げんざいりょうを くらべる')}`,
  };

  // ================= ことば（cho-wd-） =================
  F['chocolate-words'] = {
    alt: 'チョコレート・カカオ・ココアの ことばは、メキシコの あたりの むかしの ことばから きた',
    svg: `${globe(70, 96, 52, false)}${A('M128 96H154')}
      ${box(160, 40, 140, 112, '#ffffff')}${T(230, 72, 'チョコレート', 'tx')}${T(230, 102, 'カカオ', 'tx')}${T(230, 132, 'ココア', 'tx')}
      ${cap('とおい くにの ことばから')}`,
  };
  F['cho-wd-atl'] = {
    alt: 'ナワトルごの「アトル（みず）」が ついた のみものの なまえ かもしれない',
    svg: `${cup(80, 104, 1.5, DK)}${say(150, 40, 150, 44, 'チョコラ＋アトル？', 120, 80)}
      ${drop(220, 130, 2.4)}${T(250, 136, '＝みず', 'tx', 'start')}
      ${cap('「みず」が ついた なまえ？')}`,
  };
  F['cho-wd-theory'] = {
    alt: 'まえの ぶぶんには「にがくする」という せつや、マヤごの「あつい」の えいきょうと いう せつが ある',
    svg: `${chip(70, 90, 'にがい？', '#f4ece6', 40, 'tx')}${chip(160, 90, 'あつい？', '#f6d9c8', 40, 'tx')}${chip(250, 90, '？', C.grayL, 40, 'tx-b')}
      ${cap('せつが いくつも ある')}`,
  };
  F['cho-wd-cacao'] = {
    alt: 'カカオは ナワトルごの「カカワトル（カカオの きの まめ）」から スペインごを とおって きた。マヤごが もとと いう しりょうも ある',
    svg: `${bean(60, 96, 2.6)}${flow(['カカワトル', 'カカオ'], 96, 160, 110, 40, ['#f6d9c8', '#f4ece6'])}
      ${T(160, 156, 'ナワトルご', 'tx-s')}${T(270, 156, 'スペインご', 'tx-s')}
      ${cap('もとは まめの なまえ')}`,
  };
  F['cho-wd-cocoa'] = {
    alt: 'ココアは カカオが なまった ことば。ココナッツの「ココ」と まざった',
    svg: `${chip(60, 90, 'カカオ', '#f4ece6', 40, 'tx')}${A('M104 90H132')}${chip(176, 90, 'ココア', '#f6d9c8', 40, 'tx')}
      <circle cx="270" cy="90" r="32" style="fill:#8a6a4a"/><circle cx="270" cy="90" r="22" style="fill:#ffffff"/>${T(270, 146, 'ココナッツ', 'tx-s')}${L('M238 90H218', 's-red')}
      ${cap('カカオが なまって ココア')}`,
  };
  F['cho-wd-theobroma'] = {
    alt: 'カカオの きの がくめい「テオブロマ」は ギリシャごで「かみさまの たべもの」。1753ねんに リンネが なづけた',
    svg: `${ctree(70, 176, 0.9)}${box(150, 40, 150, 100, '#ffffff')}${T(225, 76, 'テオブロマ', 'tx-b')}${T(225, 104, '＝かみさまの', 'tx')}${T(225, 126, 'たべもの', 'tx')}
      ${T(225, 160, '1753ねん リンネ', 'tx-s')}
      ${cap('かみさまの たべもの')}`,
  };
  F['cho-wd-kanji'] = {
    alt: 'えどじだいは「しょくらあと」、めいじじだいは かんじで「ちょこれいとう」などと かいた',
    svg: `<rect x="20" y="40" width="130" height="110" rx="4" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/>${T(85, 90, 'しょくらあと', 'tx')}${T(85, 118, '1797ねん', 'tx-s')}
      <rect x="170" y="40" width="130" height="110" rx="4" style="fill:#f5ecd6;stroke:#c9b48a;stroke-width:2"/>${T(235, 90, 'ちょこれいとう', 'tx')}${T(235, 118, '1878ねんごろ', 'tx-s')}
      ${cap('むかしの にほんの かきかた')}`,
  };
  F['cho-wd-nama'] = {
    alt: 'なまチョコは チョコの きじ 60パーセントいじょう、クリーム 10パーセントいじょう。ハイカカオは カカオぶん 70パーセントいじょう',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${30 + (i % 2) * 40}" y="${50 + Math.floor(i / 2) * 40}" width="36" height="36" rx="4" style="fill:${DK}"/><rect x="${30 + (i % 2) * 40}" y="${50 + Math.floor(i / 2) * 40}" width="36" height="36" rx="4" style="fill:#8a6a4a;opacity:.5"/>`).join('')}
      ${T(70, 150, 'なまチョコ', 'tx')}${T(70, 168, 'クリーム 10％いじょう', 'tx-s')}
      ${choc(196, 56, 100, 70, '#4a3020', 3, 2)}${T(246, 150, 'ハイカカオ', 'tx')}${T(246, 168, 'カカオ 70％いじょう', 'tx-s')}
      ${sub('なまえにも きまりが ある', 194)}`,
  };
  F['cho-wd-nosebleed'] = {
    alt: '「チョコを たべると はなぢが でる」は いがくてきには かんけい ない',
    svg: `${face(80, 96, 2)}${choc(50, 140, 60, 30, DK, 2, 1)}${ng(130, 96, 16)}
      ${say(170, 50, 136, 50, 'はなぢ？ かんけいなし', 130, 90)}
      ${cap('いがくてきには かんけい ない')}`,
  };
  F['cho-wd-look'] = {
    alt: 'ココアの かんと チョコの はこを ならべて、「ココア」「カカオ」「チョコレート」の じを さがす',
    svg: `<rect x="40" y="40" width="80" height="110" rx="8" style="fill:${C.red}"/><rect x="40" y="70" width="80" height="40" style="fill:#ffffff"/>${T(80, 96, 'ココア', 'tx-s')}
      <rect x="160" y="60" width="130" height="80" rx="6" style="fill:${DK}"/><rect x="170" y="72" width="110" height="30" rx="4" style="fill:#ffffff"/>${T(225, 92, 'カカオ 70％', 'tx-s')}${T(225, 126, 'チョコレート', 'tx-w')}
      ${cap('どこに どの ことば？')}`,
  };
})();
// みてみよう の 2つめ（ほかの もので たしかめる）
(() => {
  const F = window.AHA_FIGURES;
  const { C, T, A, L, cap, box, kid, drop, ok, chip, say } = window.AHA_KIT2;
  const DK = '#6b4a35';
  const plate = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="56" ry="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>`;
  F['cho-look-butter'] = {
    alt: 'おさらに チョコと バターを のせて、どちらが さきに やわらかく なるか くらべる',
    svg: `${plate(90, 130)}<rect x="62" y="100" width="56" height="26" rx="3" style="fill:${DK}"/>${T(90, 160, 'チョコ', 'tx-s')}
      ${plate(230, 130)}<rect x="204" y="98" width="52" height="28" rx="3" style="fill:#f3dc8a;stroke:#d6b75a"/>${T(230, 160, 'バター', 'tx-s')}
      ${T(160, 60, 'どっちが さき？', 'tx')}
      ${cap('やわらかく なるのは どっち？')}`,
  };
  F['cho-look-banana'] = {
    alt: 'バナナの シールの くにと、チョコの はこの くにを くらべる',
    svg: `<path d="M40 120q50 50 120 -10q-10 30 -60 40q-50 0 -60 -30z" style="fill:${C.yellow};stroke:#c9a23a;stroke-width:2"/><rect x="80" y="122" width="34" height="18" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>${T(97, 135, 'くに', 'tx-s')}
      <rect x="196" y="70" width="100" height="70" rx="6" style="fill:${DK}"/><rect x="206" y="82" width="80" height="22" rx="4" style="fill:#ffffff"/>${T(246, 98, 'くに', 'tx-s')}
      ${T(160, 50, 'どっちが あつい くに？', 'tx')}
      ${cap('バナナと チョコの くにを くらべる')}`,
  };
  F['cho-mk-look-road'] = {
    alt: 'みちの こうじで、あつい アスファルトを しいて ローラーで かためる ところを とおくから みる',
    svg: `<rect x="0" y="140" width="320" height="30" style="fill:#3d3d3d"/><rect x="150" y="96" width="90" height="34" rx="4" style="fill:${C.yellow}"/><circle cx="170" cy="140" r="18" style="fill:#8a8a8a"/><circle cx="228" cy="140" r="18" style="fill:#8a8a8a"/>
      ${[0, 1].map(i => `<path d="M${60 + i * 20} 132q-6 -8 0 -16t0 -16" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${kid(290, 70, 0.7)}
      ${cap('とおくから みるだけ')}`,
  };
  F['cho-bl-look-ice'] = {
    alt: 'れいとうこの こおりの しろい ところと とうめいな ところを みくらべる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="10" style="fill:#e3f1f6;stroke:${C.water};stroke-width:2"/><ellipse cx="160" cy="95" rx="40" ry="32" style="fill:#ffffff;opacity:.9"/>
      ${[[150, 86], [166, 94], [158, 106], [172, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:none;stroke:${C.water}"/>`).join('')}
      ${T(160, 172, 'しろい ところに あわ', 'tx-s')}
      ${cap('こおりの しろい ところを みる')}`,
  };
  F['cho-hi-look-mw'] = {
    alt: 'でんしレンジも、ポケットの チョコが とけた ことが きっかけと いわれる',
    svg: `<rect x="40" y="50" width="150" height="100" rx="10" style="fill:#e9ecee;stroke:${C.gray};stroke-width:2"/><rect x="54" y="64" width="100" height="72" rx="6" style="fill:#3d4a55"/><circle cx="172" cy="80" r="6" style="fill:${C.gray}"/>
      <rect x="220" y="80" width="70" height="60" rx="4" style="fill:#c9d4da"/><path d="M234 92q10 14 0 26q14 0 20 -10" style="fill:${DK}"/>${T(255, 160, 'ポケット', 'tx-s')}
      ${cap('レンジも チョコから？')}`,
  };
  F['cho-wd-look-ketchup'] = {
    alt: 'ケチャップの びんと チョコの はこで、えいごの つづりを さがす',
    svg: `<path d="M60 50h40v20l10 10v70q0 10 -10 10h-40q-10 0 -10 -10v-70l10 -10z" style="fill:${C.red}"/><rect x="56" y="96" width="48" height="26" style="fill:#ffffff"/>${T(80, 114, 'えいご', 'tx-s')}
      <rect x="170" y="70" width="120" height="70" rx="6" style="fill:${DK}"/><rect x="180" y="84" width="100" height="26" style="fill:#ffffff"/>${T(230, 102, 'えいご', 'tx-s')}
      ${cap('とおい くにの ことばを さがす')}`,
  };
})();
