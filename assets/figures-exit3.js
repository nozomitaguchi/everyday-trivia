// ひじょうぐち (3): ひじょうぐちの ことば（ひじょう＝いつもと ちがう、ゆうどう、ひじょうとうとの ちがい、EXIT と emergency）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const G = '#1f9d6b';
  // はしる ひとの マーク（120x80 を はば w に）。green: みどりの じ＋ドア。arrow: しろい じ＋やじるし
  const sign = (x, y, w, green = true, arrow = false) => {
    const bg = green ? G : '#fff', fg = green ? '#fff' : G;
    const s = w / 120;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect width="120" height="80" rx="6" style="fill:${bg};stroke:#2b2b2b;stroke-width:2"/>
      ${green ? `<rect x="78" y="10" width="30" height="60" style="fill:none;stroke:${fg};stroke-width:4"/>` : ''}
      <circle cx="${green ? 54 : 40}" cy="20" r="7" style="fill:${fg}"/>
      <path d="M${green ? 46 : 32} 30l14 2 8 14-10 4 8 18h-8l-8-16-10 8-8-6 12-12-6-6-10 6-4-6Z" style="fill:${fg}"/>
      ${arrow ? `<path d="M70 40h34l-10-10M104 40l-10 10" style="fill:none;stroke:${fg};stroke-width:6;stroke-linecap:round"/>` : ''}
    </g>`;
  };
  const lamp = (x, y, w) =>
    `<rect class="gray" x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${w * 2 / 3 + 10}" rx="4"/><rect class="ln thin" x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${w * 2 / 3 + 10}" rx="4"/>${sign(x, y, w)}`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-34" r="8"/><circle class="ln thin" cx="0" cy="-34" r="8"/>
    <path class="${cls}" d="M-9 -24h18l3 22h-24Z"/><path class="ln thin" d="M-9 -24h18l3 22h-24Z"/>
    <path class="ln thin" d="M-5 -2v16M5 -2v16"/></g>`;
  const door = (x, y, w = 40, h = 70) => `<rect class="brown" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><circle class="coal" cx="${x + w - 8}" cy="${y + h / 2}" r="3"/>`;
  const card = (x, y, w, h, cls = 'white') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  // ほん（ひらいた じしょ）
  const dict = (x, y) => `<path class="white" d="M${x} ${y}h60v80h-60Z M${x + 60} ${y}h60v80h-60Z"/><path class="ln thin" d="M${x} ${y}h120v80h-120Z M${x + 60} ${y}v80"/>
    <path class="ln thin s-soft" d="M${x + 8} ${y + 16}h44M${x + 8} ${y + 28}h44M${x + 8} ${y + 40}h36M${x + 68} ${y + 16}h44M${x + 68} ${y + 28}h44M${x + 68} ${y + 40}h30"/>`;
  // てんじょうの しろい あかり（ひじょうよう しょうめい）
  const ceilLight = (x, y, on = true, len = 120) => `
    ${on ? `<path d="M${x - 14} ${y + 10}L${x - 50} ${y + len}H${x + 50}L${x + 14} ${y + 10}Z" style="fill:#f6e7a3;opacity:.55"/>` : ''}
    <rect class="white" x="${x - 16}" y="${y}" width="32" height="10" rx="3"/><rect class="ln thin" x="${x - 16}" y="${y}" width="32" height="10" rx="3"/>`;
  // ぶたい（まく つき）
  const stage = (x, y, w, h) => `<rect class="pale" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="red" x="${x}" y="${y}" width="22" height="${h}"/><rect class="red" x="${x + w - 22}" y="${y}" width="22" height="${h}"/>
    <rect class="red" x="${x}" y="${y}" width="${w}" height="14"/><path class="ln thin" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="ln" d="M${x - 6} ${y + h}h${w + 12}"/>`;
  // なみ（みず）
  const water = (x, y, w, h) => `<rect class="glass" x="${x}" y="${y}" width="${w}" height="${h}"/><path class="ln thin s-soft" d="M${x} ${y}q${w / 8} -8 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0"/>`;

  // ================= ことば =================
  F['emergency-exit-words'] = {
    alt: 'ひじょうぐちのはこのしたに「ひじょうぐち」と「イーエックスアイティー（でぐち）」のじ。「ひじょう」は「いつもとちがう」、エグジットは「でていく」',
    box: '0 0 320 200',
    svg: `
      ${lamp(110, 20, 100)}
      ${card(40, 112, 110, 40, 'pale')}${T(95, 138, 'ひじょう ぐち', 'tx-k')}
      ${card(170, 112, 110, 40, 'pale')}${T(225, 138, 'EXIT', 'tx-k')}
      ${T(95, 176, 'いつもと ちがう', 'tx-s')}${T(225, 176, 'でて いく', 'tx-s')}`,
  };
  F['ew-hijo-meaning'] = {
    alt: '「ひじょう」は、いつもとかわること。ふだんのひと、じしんやかじのような、おもいがけないときをくらべる',
    box: '0 0 320 190',
    svg: `
      ${card(20, 30, 125, 110, 'white')}
      <circle class="yellow" cx="82" cy="70" r="16"/>${person(82, 128, .8, 'blue')}
      ${T(82, 162, 'いつも', 'tx')}
      ${A('M152 85h18')}
      ${card(175, 30, 125, 110, 'white')}
      <path class="orange" d="M215 120c-8-20 6-26 2-46 14 10 24 24 18 46Z"/><path class="red" d="M222 120c-2-12 4-16 4-26 8 8 10 16 6 26Z"/>
      <path class="ln thin" d="M250 60l10 12-10 12 10 12" />
      ${T(237, 162, 'いつもと ちがう', 'tx')}
      ${T(237, 182, '＝ ひじょう', 'tx-s')}`,
  };
  F['ew-711'] = {
    alt: '711ねんのきろくに、きゅうでんをまもる「えじ」は「ひじょうのそなえ」とかいてある。1300ねんいじょうまえからあることば',
    box: '0 0 320 190',
    svg: `
      <path class="brown" d="M60 70l60-30 60 30Z"/><path class="ln thin" d="M60 70l60-30 60 30Z"/>
      <rect class="red" x="74" y="70" width="10" height="60"/><rect class="red" x="156" y="70" width="10" height="60"/>
      <path class="ln" d="M40 130h160"/>
      ${person(120, 117, .9, 'green')}
      <path class="ln" d="M134 74v56"/><path class="gray" d="M130 66l4-10 4 10Z"/>
      ${card(214, 50, 90, 64, 'pale')}${T(259, 78, 'ひじょうの', 'tx-k')}${T(259, 98, 'そなえ', 'tx-k')}
      ${T(120, 160, '711ねんの きろく', 'tx')}${T(120, 180, 'きゅうでんを まもる えじ', 'tx-s')}`,
  };
  F['ew-hijo-ni'] = {
    alt: '「ひじょうに おおきい」の「ひじょう」もおなじことば。「なみのていどでない」といういみ',
    box: '0 0 320 180',
    svg: `
      <circle class="pale" cx="70" cy="100" r="18"/><circle class="ln thin" cx="70" cy="100" r="18"/>
      ${T(70, 146, 'ふつう', 'tx-s')}
      ${A('M100 100h30')}
      <circle class="orange" cx="200" cy="90" r="48"/><circle class="ln thin" cx="200" cy="90" r="48"/>
      ${T(200, 96, 'ひじょうに', 'tx-k')}${T(200, 112, 'おおきい', 'tx-k')}
      ${T(160, 168, 'なみの ていどで ない ＝ ひじょう', 'tx')}`,
  };
  F['ew-hizau'] = {
    alt: 'むかしは、かなで「ひざう」とかいたものもある',
    box: '0 0 320 170',
    svg: `
      <rect class="pale" x="60" y="24" width="80" height="110" rx="4"/><rect class="ln thin" x="60" y="24" width="80" height="110" rx="4"/>
      ${T(100, 66, 'ひ', 'tx-b')}${T(100, 90, 'ざ', 'tx-b')}${T(100, 114, 'う', 'tx-b')}
      ${A('M150 80h30')}
      ${card(190, 56, 90, 46, 'white')}${T(235, 85, 'ひじょう', 'tx')}
      ${T(100, 156, 'むかしの かきかた', 'tx-s')}${T(235, 156, 'いまの よみ', 'tx-s')}`,
  };
  F['ew-yudo'] = {
    alt: '「ゆうどう」は「さそいみちびくこと」。ゆうどうとうは、ひとをひなんぐちへみちびくあかり',
    box: '0 0 320 190',
    svg: `
      <path class="ln" d="M10 170h300"/>
      ${door(250, 100, 40, 70)}
      ${lamp(240, 50, 60)}
      ${person(60, 156, 1, 'blue')}${person(110, 156, 1, 'pink')}
      ${A('M135 140h90')}
      ${T(180, 130, 'みちびく', 'tx')}
      ${T(270, 30, 'ゆうどう とう', 'tx-s')}`,
  };
  F['ew-law26'] = {
    alt: 'ゆうどうとうとゆうどうひょうしきのつけかたは、しょうぼうほうのせいれいの26じょうできまっている',
    box: '0 0 320 180',
    svg: `
      <rect class="white" x="40" y="24" width="110" height="130" rx="4"/><rect class="ln thin" x="40" y="24" width="110" height="130" rx="4"/>
      ${T(95, 52, 'しょうぼうほう', 'tx-s')}${T(95, 70, 'の せいれい', 'tx-s')}
      <rect class="yellow" x="56" y="84" width="78" height="30" rx="4"/>${T(95, 104, '26じょう', 'tx-k')}
      <path class="ln thin s-soft" d="M56 128h78M56 140h60"/>
      ${A('M160 90h24')}
      ${sign(196, 40, 90, true)}
      ${sign(196, 112, 90, false, true)}`,
  };
  F['ew-two-lights'] = {
    alt: 'みどりのゆうどうとうは、でぐちとにげるむきをしめす。てんじょうのしろいひじょうようのしょうめいは、ていでんのときにゆかをてらす。べつのもの',
    box: '0 0 320 210',
    svg: `
      <path class="ln" d="M10 20h300M10 190h300"/>
      ${door(40, 120, 40, 70)}
      ${lamp(30, 70, 60)}
      ${ceilLight(220, 20, true, 170)}
      ${T(60, 206, 'でぐちを しめす', 'tx-s')}${T(220, 206, 'ゆかを てらす', 'tx-s')}
      ${T(220, 100, 'ひじょうとう', 'tx-s')}
      <path class="ln thin s-soft" d="M140 30v150"/>`,
  };
  F['ew-1lux'] = {
    alt: 'ひじょうようのしょうめいは、ていでんしてもよびのでんきで30ぷんいじょうつき、ゆかで1ルクス（けいこうとうやエルイーディーなら2ルクス）いじょうのあかるさをたもつ',
    box: '0 0 320 200',
    svg: `
      <path class="ln" d="M10 20h300M10 170h300"/>
      ${ceilLight(110, 20, true, 146)}
      <ellipse cx="110" cy="166" rx="56" ry="8" style="fill:#e5b844;opacity:.7"/>
      ${T(110, 192, 'ゆかで 1ルクス いじょう', 'tx-s')}
      <circle class="white" cx="250" cy="90" r="40"/><circle class="ln" cx="250" cy="90" r="40"/>
      <path class="green" d="M250 90V50A40 40 0 0 1 290 90Z"/><path class="ln thin" d="M250 50v40h40"/>
      ${T(250, 150, '30ぷん いじょう', 'tx')}`,
  };
  F['ew-two-laws'] = {
    alt: 'ゆうどうとうはしょうぼうほう、ひじょうようのしょうめいはけんちくきじゅんほう。きめているほうりつがちがう',
    box: '0 0 320 180',
    svg: `
      ${sign(40, 30, 90, true)}
      ${ceilLight(240, 46, false)}<path d="M226 56l-14 30h56l-14-30Z" style="fill:#f6e7a3;opacity:.7"/>
      ${card(26, 110, 118, 40, 'green')}${T(85, 136, 'しょうぼうほう', 'tx-k')}
      ${card(176, 110, 128, 40, 'blue')}${T(240, 136, 'けんちく きじゅんほう', 'tx-k')}
      ${T(160, 172, 'きめて いる ほうりつが ちがう', 'tx-s')}`,
  };
  F['ew-exit-stage'] = {
    alt: 'えいごのエグジットは、ラテンごで「そのひとがでていく」。げきのだいほんで、やくしゃがぶたいからさがるしじだった',
    box: '0 0 320 200',
    svg: `
      ${stage(20, 30, 180, 120)}
      ${person(150, 140, 1, 'purple')}
      ${A('M168 110h44')}
      <rect class="white" x="222" y="40" width="84" height="110" rx="3"/><rect class="ln thin" x="222" y="40" width="84" height="110" rx="3"/>
      <path class="ln thin s-soft" d="M232 60h64M232 74h50M232 116h64M232 130h40"/>
      ${T(264, 98, 'EXIT', 'tx')}
      ${T(110, 176, 'その ひとが でて いく', 'tx')}${T(264, 176, 'だいほん', 'tx-s')}`,
  };
  F['ew-exeunt'] = {
    alt: 'ひとりがさがるときはエグジット、なんにんもがさがるときはエクセウント（「かれらがでていく」）',
    box: '0 0 320 180',
    svg: `
      ${person(70, 110, 1, 'purple')}${A('M90 90h30')}
      ${T(80, 150, 'ひとり', 'tx-s')}${T(80, 170, 'EXIT', 'tx')}
      ${person(190, 110, 1, 'blue')}${person(220, 110, 1, 'pink')}${person(250, 110, 1, 'green')}${A('M270 90h30')}
      ${T(230, 150, 'なんにんも', 'tx-s')}${T(230, 170, 'EXEUNT', 'tx')}`,
  };
  F['ew-exit-years'] = {
    alt: 'エグジットは、1530ねんだいにぶたいのしじ、1690ねんだいに「でていくみち」、1786ねんに「でていくためのとぐち」のいみでつかわれたきろくがある',
    box: '0 0 320 170',
    svg: `
      <path class="ln" d="M30 80h260"/>
      ${[[60, '1530ねんだい', 'ぶたいから', 'さがる', 'purple'], [160, '1690ねんだい', 'でて いく', 'みち', 'blue'], [262, '1786ねん', 'でて いく', 'とぐち', 'green']].map(([x, y, a, b, c]) => `
        <circle class="${c}" cx="${x}" cy="80" r="10"/><circle class="ln thin" cx="${x}" cy="80" r="10"/>
        ${T(x, 58, y, 'tx-s')}${T(x, 114, a, 'tx-s')}${T(x, 132, b, 'tx-s')}`).join('')}
      ${door(246, 136, 32, 30)}`,
  };
  F['ew-emerge'] = {
    alt: 'エマージェンシーは、ラテンごの「うかびあがる」から。そと（エクス）と、しずむ（メルゲレ）をあわせて、みずのなかからうきでてくるようす',
    box: '0 0 320 200',
    svg: `
      ${water(30, 90, 260, 90)}
      <circle class="orange" cx="110" cy="150" r="12" style="opacity:.5"/>
      ${A('M110 136V96')}
      <circle class="orange" cx="110" cy="74" r="14"/><circle class="ln thin" cx="110" cy="74" r="14"/>
      ${T(110, 40, 'うかびあがる', 'tx')}
      ${card(190, 30, 104, 44, 'pale')}${T(242, 49, 'そとへ ＋', 'tx-k')}${T(242, 66, 'しずむ', 'tx-k')}
      ${T(160, 196, 'おもいがけず でて くる こと', 'tx-s')}`,
  };
  F['ew-iso-name'] = {
    alt: 'こくさいきかく（アイエスオー 7010）では、はしるひとのマークのなまえは「エマージェンシー エグジット」',
    box: '0 0 320 180',
    svg: `
      ${sign(40, 30, 108, true)}
      <g transform="translate(280 30) scale(-1 1)">${sign(0, 0, 108, true)}</g>
      ${card(40, 120, 240, 40, 'white')}${T(160, 146, 'Emergency exit', 'tx')}`,
  };
  F['ew-compare'] = {
    alt: 'ひじょうぐちは「いつもとちがうとき」のでぐち。エマージェンシーエグジットは「おもいがけずでてきたこと」のときのでぐち。エグジットは「でていく」',
    box: '0 0 320 200',
    svg: `
      ${[[30, 'ひじょう ぐち', 'いつもと ちがう とき', 'green'], [92, 'Emergency exit', 'おもいがけず でて きた とき', 'orange'], [154, 'EXIT', 'でて いく', 'blue']].map(([y, a, b, c]) => `
        ${card(16, y, 130, 44, c)}${T(81, y + 27, a, 'tx-k')}
        ${A(`M152 ${y + 22}h18`)}
        ${T(176, y + 27, b, 'tx-s', 'start')}`).join('')}`,
  };
  F['ew-look-letters'] = {
    alt: 'えきやくうこうで、ひじょうぐちのはこのちかくのじをみる。「ひじょうぐち」「イーエックスアイティー」、はしるひとだけ、のどれかな',
    box: '0 0 320 200',
    svg: `
      ${lamp(26, 40, 72)}${T(62, 118, 'ひじょうぐち', 'tx-s')}
      ${lamp(126, 40, 72)}${T(162, 118, 'EXIT', 'tx-s')}
      ${lamp(226, 40, 72)}${T(262, 118, 'じは なし', 'tx-s')}
      <circle class="ln" cx="160" cy="160" r="14"/><path class="ln" d="M170 170l14 14"/>
      ${T(160, 196, 'どれが あるかな', 'tx')}`,
  };
  F['ew-look-ceiling'] = {
    alt: 'おみせのてんじょうで、みどりのはことしろいあかりがどこにあるか、でぐちとのいちをくらべる（みるだけ）',
    box: '0 0 320 200',
    svg: `
      <path class="ln" d="M10 24h300M10 180h300"/>
      ${door(250, 110, 40, 70)}
      ${lamp(240, 60, 60)}
      <rect class="white" x="44" y="24" width="32" height="10" rx="3"/><rect class="ln thin" x="44" y="24" width="32" height="10" rx="3"/>
      <rect class="white" x="144" y="24" width="32" height="10" rx="3"/><rect class="ln thin" x="144" y="24" width="32" height="10" rx="3"/>
      ${person(110, 166, 1, 'blue')}
      <path class="ln thin s-soft" d="M110 120L60 40M110 120L160 40M110 120L240 90"/>
      ${T(110, 196, 'みあげて くらべる', 'tx-s')}`,
  };
})();
