// かげ: ことば（trivia/shadow-words.md）
// つきかげは つきの ひかり → ひかり・すがた・くろい かたち → 影と陰 → 日影と日陰 → 景 → ウンブラ → みてみよう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SHADOW;
  if (!S) return;
  const { T, A, sun, ground, kid, lying, standing, ray } = S;
  const SHC = '#4f565b';
  const SH = (o = 0.55) => `style="fill:${SHC};opacity:${o}"`;
  const LY = '#e5b844';
  const INK = '#33322e';
  const card = (x, y, w, h, fill = '#fffdf8', st = '#b0835a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill};stroke:${st};stroke-width:1.6"/>`;
  const BIG = (x, y, s, size = 54, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" style="font: 500 ${size}px 'Zen Kaku Gothic New', sans-serif; fill:${fill}">${s}</text>`;
  // つき（みかづきでは なく まるい つき）
  const moon = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r + 7}" style="fill:#f0e2b0;opacity:.45"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:#f6ecc4;stroke:#b8a46a;stroke-width:1.4"/>`;
  const night = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#3d4a66"/>`;
  const star = (x, y) => `<path d="M${x} ${y - 4}L${x + 1.2} ${y - 1.2}L${x + 4} ${y}L${x + 1.2} ${y + 1.2}L${x} ${y + 4}L${x - 1.2} ${y + 1.2}L${x - 4} ${y}L${x - 1.2} ${y - 1.2}Z" style="fill:#f6ecc4"/>`;
  // き
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-46" width="12" height="46" class="brown"/><circle cx="0" cy="-64" r="30" class="green"/><circle cx="-20" cy="-52" r="18" class="green"/><circle cx="20" cy="-52" r="18" class="green"/></g>`;

  F['shadow-words'] = {
    alt: '「つきかげ」は つきが おとす かげでは なく、つきの ひかりの こと',
    svg: `
      ${night(10, 10, 300, 180)}
      ${moon(250, 50, 18)}
      ${ray(244, 70, 210, 150, true)}${ray(258, 70, 250, 150, true)}
      ${star(60, 40)}${star(110, 28)}${star(180, 56)}
      <rect x="10" y="150" width="300" height="40" rx="0" style="fill:#5a6178"/>
      ${T(104, 110, 'つきかげ ＝', 'tx-w')}${T(104, 132, 'つきの ひかり', 'tx-w')}`,
  };

  F['shw-manyo-light'] = {
    alt: 'まんようしゅうの「わたる ひの かげ」は、そらを わたる たいようの ひかりの こと',
    svg: `
      <path d="M30 150Q160 10 290 150" style="fill:none;stroke:#cfc6b4;stroke-width:2;stroke-dasharray:5 5"/>
      ${sun(160, 62, 16)}
      ${ray(150, 86, 120, 150)}${ray(170, 86, 200, 150)}${ray(160, 88, 160, 150)}
      <rect x="20" y="150" width="280" height="10" rx="4" style="fill:#e6dcc4"/>
      ${T(160, 184, 'わたる ひの かげ ＝ たいようの ひかり', 'tx')}
      ${T(160, 24, 'まんようしゅう（8せいき）', 'tx-s')}`,
  };

  F['shw-nippo'] = {
    alt: '1603〜1604ねんの にっぽじしょも カゲを「たいよう、つきなどの ひかり」と やくして いる',
    svg: `
      ${card(70, 30, 180, 120, '#f8f1e3')}
      <path d="M160 30V150" style="stroke:#b0835a;stroke-width:1.6"/>
      ${T(115, 78, 'Cague', 'tx-b')}${T(115, 100, '（カゲ）', 'tx-s')}
      ${T(205, 78, 'たいよう、', 'tx')}${T(205, 98, 'つきなどの', 'tx')}${T(205, 118, 'ひかり', 'tx')}
      ${T(160, 176, 'にっぽじしょ（1603〜1604ねん）', 'tx')}`,
  };

  F['shw-light-words'] = {
    alt: 'つきかげ、ほしかげ、ほかげ、あさひかげ、ゆうひかげ。どれも その ひかりの こと',
    svg: `
      ${[
        [60, 56, 'つきかげ', moon(60, 28, 9)],
        [160, 56, 'ほしかげ', star(160, 28) + star(150, 22)],
        [260, 56, 'ほかげ', '<path d="M260 18q-8 10 0 20q8-10 0-20Z" style="fill:#e09d62"/>'],
        [95, 140, 'あさひかげ', sun(95, 110, 8)],
        [225, 140, 'ゆうひかげ', sun(225, 114, 8)],
      ].map(([x, y, s, g]) => `${g}${T(x, y, s, 'tx')}`).join('')}
      ${T(160, 186, 'どれも「ひかり」の いみ', 'tx')}`,
  };

  F['shw-three-meanings'] = {
    alt: '「かげ」の いみは、ひかり → ひかりで みえる すがた → ひかりを さえぎった くろい かたち の じゅんに ひろがった',
    svg: `
      ${card(8, 40, 92, 110)}${card(114, 40, 92, 110)}${card(220, 40, 92, 110)}
      ${sun(54, 78, 11)}
      <path d="M140 94h40v28h-40Z" class="glass"/>${kid(160, 106, 0.5)}<g transform="translate(160 122) scale(0.5 -0.35)" style="opacity:.6">${kid(0, 0, 1)}</g>
      ${kid(250, 106, 0.6)}${lying(250, 106, 0.6, 40, 1)}
      ${T(54, 136, 'ひかり', 'tx')}${T(160, 136, 'すがた', 'tx')}${T(266, 136, 'くろい かたち', 'tx-s')}
      ${A('M100 95H112')}${A('M206 95H218')}
      ${T(160, 24, 'いみが ひろがる', 'tx')}
      ${T(160, 180, 'つきかげ → おもかげ → かげぼうし', 'tx-s')}`,
  };

  F['shw-water'] = {
    alt: 'いけの みずに うつった すがたも「かげ」',
    svg: `
      <rect x="20" y="110" width="280" height="70" rx="10" class="glass"/>
      ${kid(160, 110, 1.3, 'red', true)}
      <g transform="translate(160 110) scale(1.3 -1)" style="opacity:.45">${kid(0, 0, 1, 'red')}</g>
      ${[130, 150, 170].map(y => `<path d="M40 ${y}q10 -4 20 0" style="fill:none;stroke:#fff;stroke-width:1.6"/>`).join('')}
      ${T(250, 70, 'みずに うつる', 'tx')}${T(250, 88, 'すがたも かげ', 'tx')}`,
  };

  F['shw-omokage'] = {
    alt: 'おもかげは、こころに おもいうかべる ひとの かおや すがた',
    svg: `
      ${kid(100, 170, 1.8, 'blue', true)}
      <circle cx="210" cy="60" r="44" style="fill:#fffdf8;stroke:#cfc6b4;stroke-width:1.6"/>
      <circle cx="146" cy="96" r="5" style="fill:#fffdf8;stroke:#cfc6b4;stroke-width:1.4"/><circle cx="160" cy="84" r="7" style="fill:#fffdf8;stroke:#cfc6b4;stroke-width:1.4"/>
      ${kid(210, 96, 1, 'pink', true)}
      ${T(230, 140, 'おもかげ', 'tx-b')}${T(240, 162, 'こころに うかぶ すがた', 'tx-s')}`,
  };

  F['shw-boshi'] = {
    alt: 'ひかりを さえぎって できる くろい かたちが「かげぼうし」',
    svg: `
      ${ground(150)}
      ${sun(40, 40, 14)}
      ${kid(130, 150, 1.4)}${lying(130, 150, 1.4, 110, 1)}
      ${T(200, 180, 'かげぼうし', 'tx')}
      ${T(230, 60, 'ひかりを さえぎった', 'tx-s')}${T(230, 76, 'くろい かたち', 'tx-s')}`,
  };

  F['shw-kage-in'] = {
    alt: '「影」は ひかりが さえぎられて できる くろい もの・ひかり・すがた。「陰」は ひかりの あたらない ところ',
    svg: `
      ${card(10, 14, 145, 176)}${card(165, 14, 145, 176)}
      ${BIG(82, 76, '影')}${BIG(237, 76, '陰')}
      ${T(82, 102, 'くろい もの', 'tx')}${T(82, 120, 'ひかり・すがた', 'tx-s')}
      ${T(237, 102, 'ひかりの', 'tx')}${T(237, 120, 'あたらない ところ', 'tx-s')}
      ${T(82, 152, 'しょうじに 影', 'tx-s')}${T(82, 170, 'つき影', 'tx-s')}
      ${T(237, 152, 'こ陰で やすむ', 'tx-s')}${T(237, 170, 'ひ陰に はいる', 'tx-s')}`,
  };

  F['shw-shape-place'] = {
    alt: 'じめんに うつった くろい かたちは「影」、きの したの すずしい ばしょは「陰」',
    svg: `
      ${ground(150)}
      ${sun(296, 26, 11)}
      ${tree(90, 150, 1)}
      <ellipse cx="70" cy="160" rx="56" ry="10" ${SH(0.4)}/>
      ${kid(70, 154, 0.7, 'blue')}
      ${kid(220, 150, 1)}${lying(220, 150, 1, 60, -1)}
      ${T(70, 188, 'ばしょ ＝ 陰', 'tx')}
      ${T(210, 188, 'かたち ＝ 影', 'tx')}`,
  };

  F['shw-same-root'] = {
    alt: '「影」の かげと「陰」の かげは、もとは おなじ ことば',
    svg: `
      ${card(110, 20, 100, 44, '#f8f1e3')}
      ${T(160, 48, 'かげ', 'tx-b')}
      <path d="M140 64L90 112M180 64L230 112" style="fill:none;stroke:#8a8476;stroke-width:2"/>
      ${BIG(80, 160, '影', 48)}${BIG(240, 160, '陰', 48)}
      ${T(160, 190, 'もとは おなじ ことば', 'tx')}`,
  };

  F['shw-hikage'] = {
    alt: '「日影」は たいようの ひかり、「日陰」は ひの あたらない ところ。よみは おなじ',
    svg: `
      ${card(10, 14, 145, 176)}${card(165, 14, 145, 176)}
      ${BIG(82, 66, '日影', 34)}${BIG(237, 66, '日陰', 34)}
      ${sun(82, 112, 14)}
      <rect x="200" y="96" width="74" height="32" ${SH(0.45)}/>
      ${T(82, 156, 'たいようの ひかり', 'tx')}${T(237, 156, 'ひの あたらない', 'tx')}${T(237, 174, 'ところ', 'tx')}
      ${T(82, 36, 'ひかげ', 'tx-s')}${T(237, 36, 'ひかげ', 'tx-s')}`,
  };

  F['shw-two-roots'] = {
    alt: 'ごげんの せつは ふたつ。ひかりの かげは「日気（かげ）」、ひの あたらない ひかげは「ひかくし（日隠）」から',
    svg: `
      ${card(10, 40, 145, 110)}${card(165, 40, 145, 110)}
      ${T(82, 70, 'げんかい', 'tx-s')}${T(237, 70, 'わくんのしおり', 'tx-s')}
      ${BIG(82, 116, '日気', 30)}${BIG(237, 116, '日隠', 30)}
      ${T(82, 140, 'ひかりの かげ', 'tx-s')}${T(237, 140, 'ひの あたらない', 'tx-s')}
      ${T(160, 24, 'ごげんの せつは ふたつ', 'tx')}
      ${T(160, 180, 'ごげんには こじつけも まじる', 'tx-s')}`,
  };

  F['shw-kanji'] = {
    alt: 'かんじの「影」は「景」に「彡」を くみあわせた じ。「景」が もとの じ',
    svg: `
      ${BIG(60, 110, '景', 60)}${T(116, 100, '＋', 'tx-b')}${BIG(160, 110, '彡', 60)}${T(212, 100, '→', 'tx-b')}${BIG(264, 110, '影', 60)}
      ${T(60, 150, 'もとの じ', 'tx-s')}${T(264, 150, 'かげ・ひかり', 'tx-s')}
      ${T(160, 186, '「景」は「影」の もとの じ', 'tx')}`,
  };

  F['shw-mohist'] = {
    alt: 'ぼっけいでは、かげも かがみに うつる ぞうも「景」の じで あらわした',
    svg: `
      ${BIG(160, 80, '景', 56)}
      <path d="M130 96L80 126M190 96L240 126" style="fill:none;stroke:#8a8476;stroke-width:2"/>
      ${kid(70, 176, 0.7)}${lying(70, 176, 0.7, 40, 1)}
      <rect x="226" y="128" width="36" height="50" rx="4" class="glass"/><rect x="226" y="128" width="36" height="50" rx="4" class="ln thin"/>
      ${kid(244, 172, 0.6, 'red')}
      ${T(84, 196, 'かげ', 'tx-s')}${T(244, 196, 'かがみの ぞう', 'tx-s')}`,
  };

  F['shw-umbra'] = {
    alt: 'ラテンごで かげは ウンブラ。かさの アンブレラも、はんえいの ペナンブラも ここから',
    svg: `
      ${card(100, 20, 120, 44, '#f8f1e3')}
      ${T(160, 40, 'ウンブラ', 'tx')}${T(160, 56, '（かげ）', 'tx-s')}
      <path d="M140 64L80 104M180 64L240 104" style="fill:none;stroke:#8a8476;stroke-width:2"/>
      <path d="M40 140Q80 100 120 140Z" class="blue"/><path d="M80 140V170q0 6 6 6" style="fill:none;stroke:${INK};stroke-width:2"/>
      <circle cx="240" cy="140" r="30" ${SH(0.25)}/><circle cx="240" cy="140" r="15" ${SH(0.7)}/>
      ${T(80, 196, 'アンブレラ（かさ）', 'tx-s')}${T(240, 196, 'ペナンブラ（はんえい）', 'tx-s')}`,
  };

  F['shw-look-moon'] = {
    alt: 'あかるい つきの よる、あしもとに うすい かげが できるか みる。つきの ひかりで できた かげ',
    svg: `
      ${night(10, 10, 300, 180)}
      ${moon(60, 46, 16)}
      <rect x="10" y="140" width="300" height="50" style="fill:#5a6178"/>
      ${kid(170, 140, 1.2, 'blue')}${lying(170, 140, 1.2, 70, 1, 0.5)}
      ${T(250, 60, 'つきかげで', 'tx-w')}${T(250, 80, 'できた かげ', 'tx-w')}
      ${T(160, 178, 'おとなと いっしょに', 'tx-w')}`,
  };

  F['shw-look-sign'] = {
    alt: 'ほんや かんばんで「影」と「陰」の じを みつけたら、どの いみか よそうする',
    svg: `
      ${card(20, 30, 130, 70)}${card(170, 30, 130, 70)}
      ${T(85, 72, 'こ陰で ひとやすみ', 'tx')}${T(235, 72, 'つき影の よる', 'tx')}
      ${T(85, 130, 'ばしょ？', 'tx')}${T(235, 130, 'ひかり？', 'tx')}
      ${T(160, 176, 'どの いみか よそうして たしかめる', 'tx-s')}`,
  };
})();
