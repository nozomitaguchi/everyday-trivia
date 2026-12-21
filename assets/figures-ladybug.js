// テントウムシの絵（ldb- きほん、ldw- はね、ldc- いろと しる、ldl- そだちかた、ldh- れきし、ldn- ことば）。部品は figures-kit2.js。
// 色の約束：テントウムシの さやばね＝あか（ほしは くろ）、うしろばね＝うすい みずいろ、アブラムシ＝きみどり、ようちゅう＝こい はいいろに だいだいの てん、は・くき＝みどり、しる＝きいろ、どく＝むらさき。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, chip, bar, ok, ng, clock, say, sun, drop, flow } = window.AHA_KIT2;
  const RED = '#d9533c', INK = '#2f2f2f', WING = '#dcebf2', APH = '#9ccf6a', LARVA = '#4d5257', LEAF = '#5fa86f', JUICE = '#f2c230', TOX = '#8f83bf';
  const SEVEN = [[0, -6, 4.2], [-9, 1, 3.6], [9, 1, 3.6], [-11, 12, 3.4], [11, 12, 3.4], [-5, 19, 3], [5, 19, 3]];
  // テントウムシ（うえから。あたまが うえ）。o.col: せなかの いろ、o.spots: ほしの ならび、o.open: はねを ひろげる
  const lady = (x, y, s = 1, o = {}) => {
    const col = o.col || RED, spots = o.spots || SEVEN, rot = o.rot || 0;
    const legs = `<path d="M-14 -4L-24 -10M-16 6L-26 6M-14 16L-23 24M14 -4L24 -10M16 6L26 6M14 16L23 24" style="stroke:${INK};stroke-width:2.4;stroke-linecap:round"/>`;
    const head = `<ellipse cx="0" cy="-15" rx="11" ry="7" style="fill:${INK}"/><circle cx="-6" cy="-16" r="2.4" style="fill:#ffffff"/><circle cx="6" cy="-16" r="2.4" style="fill:#ffffff"/>`;
    const spot = spots.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" style="fill:${INK}"/>`).join('');
    if (o.open) {
      const half = sgn => `<g transform="rotate(${sgn * 38} 0 -8)"><path d="M0 -8C${sgn * 20} -8 ${sgn * 22} 20 0 28Z" style="fill:${col}"/></g>`;
      return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><ellipse cx="-24" cy="16" rx="14" ry="30" transform="rotate(25 -24 16)" style="fill:${WING};stroke:#9fb9c6;stroke-width:1.2"/><ellipse cx="24" cy="16" rx="14" ry="30" transform="rotate(-25 24 16)" style="fill:${WING};stroke:#9fb9c6;stroke-width:1.2"/>
        <ellipse cx="0" cy="8" rx="10" ry="16" style="fill:${INK}"/>${head}${half(-1)}${half(1)}</g>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">${legs}<ellipse cx="0" cy="6" rx="18" ry="20" style="fill:${col}"/>${spot}${head}<path d="M0 -9V26" style="stroke:${INK};stroke-width:1.4"/></g>`;
  };
  const aphid = (x, y, s = 1, col = APH) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="5" ry="7" style="fill:${col}"/><circle cx="0" cy="-7" r="3" style="fill:${col}"/><path d="M-3 -9L-6 -14M3 -9L6 -14" style="stroke:${col};stroke-width:1"/></g>`;
  const aphids = (x, y, n = 5, s = 1) => Array.from({ length: n }, (_, i) => aphid(x + (i % 3) * 11 * s, y + Math.floor(i / 3) * 14 * s, s)).join('');
  // ようちゅう（うえから、あたまが うえ）
  const larva = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M0 -26C10 -24 12 -6 9 8C7 20 3 28 0 30C-3 28 -7 20 -9 8C-12 -6 -10 -24 0 -26Z" style="fill:${LARVA}"/>
      ${[-14, -4, 6, 16].map(v => `<path d="M-10 ${v}l-6 -3M10 ${v}l6 -3" style="stroke:${LARVA};stroke-width:2"/><circle cx="-5" cy="${v}" r="2" style="fill:${C.orange}"/><circle cx="5" cy="${v}" r="2" style="fill:${C.orange}"/>`).join('')}
      <path d="M-8 -18L-14 -22M8 -18L14 -22M-9 -8L-15 -10M9 -8L15 -10" style="stroke:${INK};stroke-width:2"/><circle cx="0" cy="-26" r="5" style="fill:${INK}"/></g>`;
  const pupa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="14" style="fill:${C.orange}"/>${[[-5, -4], [5, -4], [0, 5]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.5" style="fill:${INK}"/>`).join('')}<path d="M-6 14H6" style="stroke:${INK};stroke-width:3"/></g>`;
  const eggs = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-8, 0], [0, -2], [8, 0], [-4, 8], [4, 8], [-12, 8], [12, 8], [0, 16]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3" ry="5" style="fill:${C.yellow}"/>`).join('')}</g>`;
  const stem = (x, y0, y1, w = 6) => `<path d="M${x} ${y0}V${y1}" style="stroke:${LEAF};stroke-width:${w};stroke-linecap:round"/>`;
  const leafP = (x, y, s = 1, rot = 0) => `<path transform="translate(${x} ${y}) scale(${s}) rotate(${rot})" d="M0 0C20 -14 46 -10 60 0C46 10 20 14 0 0Z" style="fill:${LEAF}"/>`;
  const bird = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="15" style="fill:#8a7a6a"/><circle cx="-20" cy="-12" r="10" style="fill:#8a7a6a"/><circle cx="-23" cy="-14" r="2" class="coal"/><path d="M-30 -12L-40 -9L-30 -7Z" style="fill:${C.orange}"/><path d="M14 -4L32 -12L26 6Z" style="fill:#6f6257"/><path d="M-4 14V24M6 14V24" style="stroke:#6f6257;stroke-width:2"/></g>`;
  const thermo = (x, y, lvl, col) => `<g transform="translate(${x} ${y})"><rect x="-6" y="-56" width="12" height="56" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-2.5" y="${-52 + 48 * (1 - lvl)}" width="5" height="${48 * lvl}" style="fill:${col}"/><circle cx="0" cy="4" r="9" style="fill:${col}"/></g>`;
  const citrus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-40" width="10" height="40" style="fill:${C.brown}"/><circle cx="0" cy="-62" r="34" style="fill:${LEAF}"/>${[[-14, -70], [12, -54], [-4, -44], [18, -78]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" style="fill:${C.orange}"/>`).join('')}</g>`;
  const scale = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="6" style="fill:#c46a4a"/><path d="M-6 3Q0 16 6 3" style="fill:#f4f1ea;stroke:#d8d2c4"/></g>`;
  const ground = (y = 170, x0 = 0, x1 = 320) => `<path d="M${x0} ${y}H${x1}" style="stroke:${C.gray};stroke-width:2"/>`;
  const ring = (x, y, r = 16, col = C.red) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${col};stroke-width:3;stroke-dasharray:5 4"/>`;
  const label = (x, y, s, w) => `<rect x="${x - (w || s.length * 12 + 12) / 2}" y="${y - 14}" width="${w || s.length * 12 + 12}" height="20" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/>${T(x, y + 1, s, 'tx-s')}`;
  const grass = `<path d="M0 172H320" style="stroke:${LEAF};stroke-width:6"/>`;
  const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-34" width="90" height="34" rx="5" style="fill:#d9442e"/><path d="M30 -26H50L60 -8V0H30Z" style="fill:#d9442e"/><rect x="36" y="-22" width="14" height="10" style="fill:#e8eef2"/><circle cx="-38" cy="2" r="9" style="fill:#333"/><circle cx="36" cy="2" r="9" style="fill:#333"/></g>`;

  // ---------- きほん（ldb-） ----------
  F['ladybug-basics'] = {
    alt: 'ナナホシテントウを うえから みた ところ。あかい まるい せなかに くろい ほし',
    svg: `${leafP(70, 140, 2.6, -8)}${lady(160, 92, 2.4)}${cap('まるい せなかの ちいさな こうちゅう')}`,
  };
  F['ldb-beetle'] = {
    alt: 'テントウムシも カブトムシも、まえの はねが かたい「さやばね」の こうちゅうの なかま',
    svg: `${lady(90, 86, 2)}${T(90, 160, 'テントウムシ', 'tx-s')}
      <g transform="translate(232 96)"><ellipse cx="0" cy="10" rx="30" ry="40" style="fill:#6b4a2f"/><path d="M0 -30V50" style="stroke:#3a2a1a;stroke-width:2"/><ellipse cx="0" cy="-38" rx="18" ry="10" style="fill:#5a3d26"/><path d="M0 -46Q-4 -70 8 -80" style="fill:none;stroke:#5a3d26;stroke-width:6;stroke-linecap:round"/></g>${T(232, 160, 'カブトムシ', 'tx-s')}
      ${cap('かたい さやばねの「こうちゅう」')}`,
  };
  F['ldb-size'] = {
    alt: 'テントウムシの せいちゅうは やく 7ミリで はんきゅうけい、あしは みじかい。ようちゅうは ほそながくて とげの ような けが ある',
    svg: `<g transform="translate(90 96)"><path d="M-52 20A52 52 0 0 1 52 20Z" style="fill:${RED}"/><path d="M-60 20H60" style="stroke:${C.gray};stroke-width:2"/><path d="M-52 34H52" style="stroke:${C.red};stroke-width:2"/><path d="M-52 28V40M52 28V40" style="stroke:${C.red};stroke-width:2"/></g>${T(90, 150, 'やく 7ミリ', 'tx')}${T(90, 60, 'よこから', 'tx-s')}
      ${larva(240, 96, 1.5)}${T(240, 160, 'ようちゅう', 'tx-s')}${cap('はんきゅうの せいちゅう、ほそながい ようちゅう')}`,
  };
  F['ldb-wings'] = {
    alt: 'かたい まえばね（さやばね）を ひらくと、したに たたんだ うすい うしろばねが ある',
    svg: `${lady(90, 96, 2.2)}${T(90, 172, 'とじて いる', 'tx-s')}${A('M138 96H166')}${lady(236, 90, 1.8, { open: true })}${T(236, 172, 'ひらく', 'tx-s')}
      ${cap('さやばねの したに うすい はね')}`,
  };
  F['ldb-aphid'] = {
    alt: 'くさの くきに むらがる アブラムシを、テントウムシが たべる',
    svg: `${stem(160, 172, 10, 8)}${aphids(168, 40, 6, 1.1)}${aphids(132, 96, 4, 1)}${lady(140, 136, 1.2, { rot: -20 })}${T(250, 56, 'アブラムシ', 'tx-s')}${L('M200 52H222', 'thin')}
      ${cap('アブラムシを たべる')}`,
  };
  F['ldb-eat'] = {
    alt: 'ナミテントウは アブラムシが おおいと 1にちに 100ぴき いじょう たべる ことも。ナナホシテントウの せいちゅうは やく 25ひき',
    svg: `${lady(56, 76, 1.2, { col: '#e09d62', spots: [[-8, 4, 4], [8, 4, 4]] })}${T(56, 118, 'ナミテントウ', 'tx-s')}${bar(100, 64, 190, 22, APH, '', '')}${T(196, 80, '100ぴき いじょう', 'tx-s')}
      ${lady(56, 146, 1.2)}${bar(100, 136, 48, 22, APH, '', '25ひき')}${T(56, 184, 'ナナホシ', 'tx-s')}${T(196, 36, '1にちに たべる アブラムシ', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['ldb-fungus'] = {
    alt: 'しょくぶつの びょうきの もと（カビの なかま）を たべる テントウムシも いる',
    svg: `${leafP(40, 110, 4, -6)}${[[90, 96], [120, 108], [150, 92], [180, 104], [210, 96]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9" style="fill:#f4f4ee;opacity:.9"/>`).join('')}${lady(250, 70, 1.2, { col: C.yellow, spots: [] })}
      ${T(150, 150, 'しろい こなの ような びょうき', 'tx-s')}${cap('びょうきの もとを たべる なかまも')}`,
  };
  F['ldb-pest'] = {
    alt: 'ニジュウヤホシテントウの なかまは、ジャガイモや ナス、トマトの はを たべる',
    svg: `${leafP(30, 110, 4.4, -4)}<path d="M120 96q8 10 16 0q8 10 16 0" style="fill:none;stroke:#f5efe0;stroke-width:6"/>${lady(200, 104, 1.6, { col: '#d99a56', spots: [[-10, -2, 2], [10, -2, 2], [-6, 4, 2], [6, 4, 2], [-12, 10, 2], [12, 10, 2], [-6, 14, 2], [6, 14, 2], [-10, 20, 2], [10, 20, 2], [0, 22, 2]] })}
      <g transform="translate(276 64)"><path d="M0 6Q-22 40 0 70Q22 40 0 6Z" style="fill:${TOX}"/><path d="M-8 8L0 0L8 8" style="fill:${LEAF}"/></g>${T(276, 154, 'ナス', 'tx-s')}${cap('やさいの はを たべる なかまも')}`,
  };
  F['ldb-life'] = {
    alt: 'たまご やく 3にち、ようちゅう やく 10にち、さなぎ やく 6にち。25どなら やく 19にちで せいちゅう',
    svg: `${eggs(40, 80, 1.3)}${T(40, 130, '3にち', 'tx-s')}${A('M64 90H80')}${larva(112, 90, 1)}${T(112, 130, '10にち', 'tx-s')}${A('M136 90H152')}${pupa(182, 90, 1.3)}${T(182, 130, '6にち', 'tx-s')}${A('M206 90H222')}${lady(262, 86, 1.3)}${T(262, 130, 'せいちゅう', 'tx-s')}
      ${T(160, 40, '25どの とき', 'tx-s')}${cap('やく 19にちで おやに なる')}`,
  };
  F['ldb-summer'] = {
    alt: '「てんとうむし」は はいくでは なつの きご',
    svg: `${sun(70, 70, 24)}${leafP(140, 120, 2.4, -10)}${lady(200, 108, 1.3)}${box(220, 40, 80, 40, '#ffffff')}<rect x="220" y="40" width="80" height="40" rx="10" style="fill:none;stroke:${C.gray}"/>${T(260, 66, 'なつ', 'tx')}
      ${cap('はいくでは なつの ことば')}`,
  };
  F['ldb-look'] = {
    alt: 'こうえんで アブラムシの ついた くきを さわらずに みて、テントウムシや ようちゅう、アリを さがす',
    svg: `${grass}${stem(150, 172, 30, 7)}${aphids(156, 50, 6, 1)}${lady(132, 110, 1.1, { rot: 10 })}${larva(168, 132, 0.7)}<g transform="translate(150 80)"><ellipse rx="4" ry="3" style="fill:${INK}"/><ellipse cx="7" rx="4" ry="3" style="fill:${INK}"/></g>${ring(150, 100, 52)}${kid(268, 104, 0.8)}
      ${cap('さわらずに さがそう')}`,
  };

  // ---------- はね（ldw-） ----------
  F['ldw-two'] = {
    alt: 'あかい まえばね（さやばね）は かたい おおい。はばたくのは したの うすい うしろばね',
    svg: `${lady(160, 86, 2.0, { open: true })}${label(60, 40, 'かたい さやばね', 110)}${A('M84 52L126 70')}${label(262, 160, 'うすい うしろばね', 110)}${A('M244 146L212 126')}
      ${cap('はばたくのは うすい はね')}`,
  };
  F['ldw-close'] = {
    alt: 'とまると さきに さやばねを とじる。さやばねの ふちと したの めんに うしろばねを あてて おりめを いれる',
    svg: `<g transform="translate(160 78) scale(2.0)"><ellipse cx="0" cy="24" rx="7" ry="16" style="fill:${WING};stroke:#9fb9c6;stroke-width:.8"/>${lady(0, 0, 1)}</g><path d="M146 134L174 134" style="stroke:${C.red};stroke-width:3;stroke-dasharray:4 3"/>${T(250, 140, 'おりめ', 'tx-s')}${L('M222 136H182', 'thin')}
      ${cap('さきに ふたを しめて おりめを つける')}`,
  };
  F['ldw-pull'] = {
    alt: 'おなかを もちあげる うごきで せなかを こすりつけ、うしろばねを すこしずつ ふたの したへ ひきこむ',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${60 + i * 100} 92) scale(1.5)"><ellipse cx="0" cy="${26 - i * 9}" rx="6" ry="${16 - i * 5}" style="fill:${WING};stroke:#9fb9c6;stroke-width:.8"/>${lady(0, 0, 1)}</g>`).join('')}${A('M100 96H116')}${A('M200 96H216')}
      ${T(160, 160, 'おなかを うごかして ひきこむ', 'tx-s')}${cap('すこしずつ したへ しまう')}`,
  };
  F['ldw-clear'] = {
    alt: 'ほんものの さやばねから シリコンで かたを とり、ひかりで かたまる とうめいな じゅしで さやばねを つくる',
    svg: `${lady(56, 90, 1.5)}${A('M90 90H110')}<rect x="114" y="66" width="60" height="48" rx="8" style="fill:#f3c6c6"/>${T(144, 130, 'シリコンの かた', 'tx-s')}${A('M180 90H200')}
      <g transform="translate(250 90) scale(1.6)"><ellipse cx="0" cy="6" rx="18" ry="20" style="fill:#e7f4fb;opacity:.8;stroke:#7fa9bf;stroke-width:1.2"/><ellipse cx="0" cy="10" rx="8" ry="14" style="fill:${WING};stroke:#9fb9c6"/><ellipse cx="0" cy="-15" rx="11" ry="7" style="fill:${INK}"/></g>${T(250, 150, 'とうめいな ふた', 'tx-s')}
      ${cap('すけて みえる さやばねを つくった')}`,
  };
  F['ldw-camera'] = {
    alt: 'こうそくどカメラで うごきを とり、マイクロCTスキャナで はねの かたちを りったいで しらべた',
    svg: `<g transform="translate(70 90)"><rect x="-36" y="-24" width="60" height="44" rx="6" style="fill:#555"/><circle cx="-6" cy="-2" r="14" style="fill:#9fb9c6;stroke:#333;stroke-width:3"/><rect x="24" y="-12" width="18" height="20" style="fill:#555"/></g>${T(70, 140, 'こうそくど カメラ', 'tx-s')}
      ${lady(160, 90, 1)}<g transform="translate(250 90)"><rect x="-40" y="-40" width="80" height="80" rx="16" style="fill:#e8ebec;stroke:${C.gray};stroke-width:2"/><circle r="20" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/></g>${T(250, 150, 'マイクロ CT', 'tx-s')}
      ${cap('うごきと かたちを しらべた')}`,
  };
  F['ldw-tape'] = {
    alt: 'うしろばねの みかづきがたの すじは、まきじゃくと おなじ「テープ・スプリング」。ひろげると かたく、まげると おれる',
    svg: `<g transform="translate(70 90)"><ellipse cx="0" cy="0" rx="40" ry="58" style="fill:${WING};stroke:#9fb9c6"/><path d="M-24 -40Q20 -10 -6 50" style="fill:none;stroke:#5c7f93;stroke-width:4"/></g>${T(70, 168, 'はねの すじ', 'tx-s')}
      <g transform="translate(220 60)"><rect x="-40" y="-20" width="44" height="44" rx="8" style="fill:${C.yellow}"/><path d="M4 0H80" style="stroke:#c9a43a;stroke-width:8"/><path d="M40 -4Q44 0 40 4" style="fill:none;stroke:#8a6d1f;stroke-width:2"/></g>${T(240, 110, 'まきじゃく', 'tx-s')}<path d="M200 140Q240 132 280 140" style="fill:none;stroke:#8a6d1f;stroke-width:3"/>${T(240, 160, 'だんめんが まがって いる', 'tx-s')}
      ${cap('まきじゃくと おなじ つくり')}`,
  };
  F['ldw-compare'] = {
    alt: 'おおきな こうちゅうの はねは じょうぶだが ちいさく たためない。1ミリの こうちゅうは 5〜7かい おるが きゃしゃ。テントウムシは まんなか',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${chip(50, 100, 'おおきい', '#e0cfb9', 30)}${chip(160, 100, 'テントウ', '#f5c7bd', 30)}${chip(270, 100, '1ミリ', C.waterL, 30)}
      ${T(50, 150, 'じょうぶ', 'tx-s')}${T(50, 168, 'たためない', 'tx-s')}${T(160, 150, 'じょうぶ', 'tx-s')}${T(160, 168, 'ちいさく たためる', 'tx-s')}${T(270, 150, '5〜7かい おる', 'tx-s')}${T(270, 168, 'きゃしゃ', 'tx-s')}
      ${T(160, 46, 'まんなかで りょうほう できる', 'tx')}`,
    box: '0 0 320 200',
  };
  F['ldw-use'] = {
    alt: 'おりたたんで ひろげると かたく なる つくりは、じんこうえいせいの アンテナや かさ、せんすへの おうようが きたいされて いる',
    svg: `<g transform="translate(70 80)"><rect x="-14" y="-14" width="28" height="28" style="fill:#c9cfd2;stroke:#666"/><rect x="-54" y="-8" width="36" height="16" style="fill:#6a98bd"/><rect x="18" y="-8" width="36" height="16" style="fill:#6a98bd"/><path d="M0 14V44" style="stroke:#666;stroke-width:3"/></g>${T(70, 150, 'えいせいの アンテナ', 'tx-s')}
      <g transform="translate(170 90)"><path d="M-40 0A40 40 0 0 1 40 0Z" style="fill:${C.blue}"/><path d="M0 -40V40Q0 50 -10 46" style="fill:none;stroke:#555;stroke-width:3"/></g>${T(170, 150, 'かさ', 'tx-s')}
      <g transform="translate(260 110)"><path d="M0 0L-40 -50A64 64 0 0 1 40 -50Z" style="fill:${C.pale};stroke:${C.brown}"/></g>${T(260, 150, 'せんす', 'tx-s')}${cap('ひとの どうぐにも いかせる')}`,
  };
  F['ldw-look'] = {
    alt: 'テントウムシが とまった すぐ あと、あかい ふたの はしから うすい はねが みえるか さわらずに みる',
    svg: `${leafP(30, 120, 4.4, -4)}<g transform="translate(160 78) scale(1.8)"><ellipse cx="0" cy="24" rx="6" ry="12" style="fill:${WING};stroke:#9fb9c6;stroke-width:.8"/>${lady(0, 0, 1)}</g>${ring(160, 132, 20)}${kid(282, 100, 0.7)}
      ${cap('おしりの さきに はねが みえる？')}`,
  };

  // ---------- いろと しる（ldc-） ----------
  F['ladybug-color'] = {
    alt: 'みどりの くさの なかで、あかと くろの テントウムシは よく めだつ',
    svg: `${[20, 60, 100, 200, 240, 280].map((x, i) => leafP(x - 20, 60 + (i % 3) * 40, 1.4, i * 20 - 30)).join('')}${lady(160, 100, 2.2)}${cap('くさの なかで よく めだつ')}`,
  };
  F['ldc-signal'] = {
    alt: 'めだつ いろで てきに「たべると ひどい めに あう」と しらせる。これを けいこくしょく と いう',
    svg: `${bird(80, 110, 1.4)}${say(20, 26, 120, 30, 'たべたいな…')}${lady(220, 110, 2)}${say(170, 26, 130, 30, 'まずいよ！')}
      ${cap('「まずいよ」の あいず ＝ けいこくしょく')}`,
  };
  F['ldc-seven'] = {
    alt: 'ナナホシテントウの あざやかな あかと くろの もようは、てきへの けいこくしょく',
    svg: `${lady(160, 92, 3)}${cap('あかに くろい ほしが ななつ')}`,
  };
  F['ldc-bleed'] = {
    alt: 'さわると、あしの すねと ももの つなぎめから くさい きいろの しる（ち）を だす。はんしゃしゅっけつ',
    svg: `<g transform="translate(110 96) scale(2.4)">${lady(0, 0, 1)}</g>${[[48, 74], [50, 120], [172, 74], [168, 120]].map(([a, b]) => drop(a, b, 1.1, JUICE)).join('')}
      <g transform="translate(250 90)"><path d="M-30 -30L0 0L30 -10" style="fill:none;stroke:${INK};stroke-width:6;stroke-linecap:round"/>${drop(2, 18, 1.4, JUICE)}${T(-30, -38, 'もも', 'tx-s')}${T(30, -18, 'すね', 'tx-s')}</g>
      ${cap('あしの つなぎめから きいろい しる')}`,
  };
  F['ldc-joint'] = {
    alt: 'つつかれた ばしょに いちばん ちかい かんせつから しるを だす。ようちゅうも だす',
    svg: `<g transform="translate(100 96) scale(2.2)">${lady(0, 0, 1)}</g><path class="arw" d="M30 150L52 120"/>${drop(54, 118, 1.3, JUICE)}${T(36, 166, 'つつく', 'tx-s')}
      ${larva(240, 96, 1.6)}${drop(212, 100, 1.1, JUICE)}${T(240, 160, 'ようちゅうも', 'tx-s')}${cap('ちかい かんせつから だす')}`,
  };
  F['ldc-alkaloid'] = {
    alt: 'しるには アルカロイドと いう どくが ある。すこしなら まずい、たくさんだと からだに わるい。たまごにも ようちゅうにも せいちゅうにも ある',
    svg: `${drop(70, 92, 4, JUICE)}${T(70, 150, 'アルカロイド', 'tx-s')}${bar(150, 60, 60, 22, '#e7dcf3', 'すこし', '')}${T(220, 76, 'まずい', 'tx-s', 'start')}${bar(150, 100, 120, 22, TOX, 'たくさん', '')}${T(210, 116, 'からだに わるい', 'tx-w')}
      ${eggs(160, 140, 0.7)}${larva(210, 152, 0.5)}${lady(262, 152, 0.7)}${cap('たまごにも ようちゅうにも ある')}`,
  };
  F['ldc-smell'] = {
    alt: 'てきは、どくに においや さわった かんじで きづく',
    svg: `${bird(100, 110, 1.6)}${lady(240, 112, 1.6)}<path d="M200 90q-10 -10 0 -20t0 -20M216 84q-10 -10 0 -20t0 -20" style="fill:none;stroke:${TOX};stroke-width:3"/>${T(208, 40, 'くさい', 'tx-s')}
      ${cap('においで きづく')}`,
  };
  F['ldc-2015'] = {
    alt: '2015ねんの けんきゅう：めだつ しゅるいほど どくが つよく、とりに おそわれにくかった',
    svg: `${lady(70, 76, 1.4, { col: '#a08a74', spots: [[-8, 4, 2], [8, 4, 2]] })}${T(70, 134, 'めだたない', 'tx-s')}${bar(40, 144, 30, 14, TOX, '', '')}
      ${A('M120 90H190')}${lady(250, 76, 1.4)}${T(250, 134, 'めだつ', 'tx-s')}${bar(210, 144, 90, 14, TOX, '', '')}${T(160, 172, 'どくの つよさ', 'tx-s')}${T(160, 40, '2015ねん', 'tx')}
      ${cap('めだつ ほど どくが つよい')}`,
  };
  F['ldc-model'] = {
    alt: 'とりに みえる しがいせんまで うつる カメラで とり、にんげんの つくった テントウムシを やちょうの まえに おいて しらべた',
    svg: `<g transform="translate(70 80)"><rect x="-34" y="-22" width="56" height="40" rx="6" style="fill:#555"/><circle cx="-6" cy="-2" r="12" style="fill:${TOX};stroke:#333;stroke-width:3"/></g>${T(70, 128, 'しがいせん カメラ', 'tx-s')}
      ${bird(220, 80, 1.1)}${[0, 1, 2].map(i => lady(196 + i * 34, 146, 0.7, i === 1 ? { col: '#a08a74', spots: [] } : {})).join('')}${T(230, 180, 'つくりものの テントウムシ', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['ldc-carotene'] = {
    alt: 'あかい いろは カロテンで つく。カロテンは おなかの なかの びせいぶつが つくる。えさが すくないと いろも どくも へる',
    svg: `${lady(70, 90, 2)}${A('M114 90H136')}${chip(176, 90, 'カロテン', '#f5c7bd', 32)}${T(176, 146, 'おなかの びせいぶつ', 'tx-s')}
      ${T(270, 70, 'えさ すくない', 'tx-s')}${A('M270 80V104')}${T(270, 124, 'いろ・どく へる', 'tx-s')}${cap('あかい いろの もと')}`,
  };
  F['ldc-firetruck'] = {
    alt: 'テントウムシは てきに「たべるな」、しょうぼうしゃは ひとに「きを つけて」と、おなじ めだつ あかを つかう',
    svg: `${lady(80, 78, 1.7)}${T(80, 160, 'てきに「たべるな」', 'tx-s')}${fire(240, 110, 1.1)}${T(236, 160, 'ひとに「きを つけて」', 'tx-s')}
      ${cap('めだたせたい ものは あか')}`,
  };
  F['ldc-look'] = {
    alt: 'くさむらで テントウムシと はの いろを くらべ、どれくらい とおくから みつかるか、さわらずに みる',
    svg: `${grass}${[30, 80, 130, 230, 280].map((x, i) => leafP(x - 20, 120 - (i % 2) * 30, 1.2, -20 + i * 15)).join('')}${lady(180, 120, 1.1)}${ring(180, 122, 30)}${kid(290, 110, 0.7)}
      ${cap('どれくらい とおくから みつかる？')}`,
  };

  // ---------- そだちかた（ldl-） ----------
  F['ladybug-life'] = {
    alt: 'テントウムシの ようちゅうは ほそながく とげの ような けが あり、おやと まるで ちがう かたち',
    svg: `${leafP(20, 130, 4.6, -6)}${larva(110, 100, 1.8, -20)}${lady(230, 96, 1.8)}${T(110, 170, 'ようちゅう', 'tx-s')}${T(230, 170, 'おや', 'tx-s')}${cap('おやと まるで ちがう かたち')}`,
  };
  F['ldl-stages'] = {
    alt: 'たまご→ようちゅう→さなぎ→せいちゅう と すがたを かえる。ナミテントウは 25どで やく 19にち',
    svg: `${eggs(40, 84, 1.3)}${T(40, 136, 'たまご', 'tx-s')}${A('M64 94H80')}${larva(112, 94, 1)}${T(112, 136, 'ようちゅう', 'tx-s')}${A('M136 94H152')}${pupa(182, 94, 1.3)}${T(182, 136, 'さなぎ', 'tx-s')}${A('M206 94H222')}${lady(262, 90, 1.3)}${T(262, 136, 'せいちゅう', 'tx-s')}
      ${T(160, 40, '3にち → 10にち → 6にち', 'tx-s')}${cap('4つの すがたで おやに なる')}`,
  };
  F['ldl-adult'] = {
    alt: 'せいちゅうに なってから 30〜50にちほど いきる',
    svg: `${lady(70, 96, 2)}${bar(130, 84, 90, 24, C.green, '', '')}${bar(130, 84, 150, 24, '#cfe6d8', '', '')}${bar(130, 84, 90, 24, C.green, '', '')}${T(130, 72, '30にち', 'tx-s', 'start')}${T(280, 72, '50にち', 'tx-s', 'end')}
      ${cap('おやに なってから 30〜50にち')}`,
  };
  F['ldl-eggs'] = {
    alt: 'ナナホシテントウは たまごを ぎっしり かためて うむ',
    svg: `${leafP(20, 110, 4.6, -4)}${eggs(150, 92, 2.4)}${lady(250, 80, 1.3, { rot: 20 })}${cap('たまごを かためて うむ')}`,
  };
  F['ldl-larva'] = {
    alt: 'ようちゅうは からだが ながく、はりの ような けが ちらばって いる。はねは まだ ない',
    svg: `${larva(160, 96, 2.6)}${label(60, 50, 'とげの ような け', 110)}${A('M84 62L124 80')}${cap('ほそながくて とげとげ')}`,
  };
  F['ldl-sell'] = {
    alt: 'ようちゅうも おやも アブラムシを たべる。はたけの てんてきとして うる ときは 2れいようちゅうで うる',
    svg: `${stem(70, 170, 20, 6)}${aphids(76, 40, 6, 1)}${larva(64, 110, 0.9, 10)}
      <g transform="translate(220 100)"><rect x="-22" y="-56" width="44" height="100" rx="6" style="fill:#d9c09a;stroke:${C.brown}"/>${T(0, -10, 'テン', 'tx-s')}${T(0, 8, 'トップ', 'tx-s')}</g>${T(220, 170, '2れい ようちゅう', 'tx-s')}
      ${cap('ようちゅうで うられる てんてき')}`,
  };
  F['ldl-defend'] = {
    alt: 'ようちゅうも、あしの かんせつから どくを ふくむ しるを だして みを まもる',
    svg: `${larva(130, 96, 2.2)}${[[96, 70], [98, 110], [164, 70], [162, 110]].map(([a, b]) => drop(a, b, 1.1, JUICE)).join('')}${bird(270, 110, 1)}${ng(270, 60, 12)}
      ${cap('ようちゅうも しるで まもる')}`,
  };
  F['ldl-temp'] = {
    alt: 'ナミテントウが よく はたらくのは 20〜25ど。15どでは アブラムシを たべる かずが 30どの はんぶん ちかくまで へる',
    svg: `${thermo(40, 136, 0.35, C.blue)}${bar(70, 100, 80, 24, APH, '', '')}${T(110, 140, '15ど', 'tx-s')}${thermo(190, 136, 0.9, C.red)}${bar(220, 100, 90, 24, APH, '', '')}${bar(220, 70, 90, 24, APH, '', '')}${T(265, 140, '30ど', 'tx-s')}
      ${T(160, 40, 'たべる かず', 'tx-s')}${cap('さむいと たべる かずが へる')}`,
  };
  F['ldl-winter'] = {
    alt: 'ナナホシテントウの せいちゅうは なんぜんびきも あつまって ふゆを こす',
    svg: `<path d="M0 170L80 70L140 120L200 50L320 170Z" style="fill:#c9cfd2"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => lady(150 + (i % 4) * 16, 116 + Math.floor(i / 4) * 16, 0.4, { rot: i * 30 })).join('')}
      <path d="M40 40l4 4M60 30l4 4M260 36l4 4M290 60l4 4" style="stroke:#9fb9c6;stroke-width:3"/>${cap('みんなで あつまって ふゆを こす')}`,
  };
  F['ldl-look'] = {
    alt: 'はるの こうえんで、アブラムシの ついた くきに おやと ようちゅうが いるか、はの うらに たまごや さなぎが ないか、さわらずに みる',
    svg: `${grass}${stem(110, 172, 30, 7)}${aphids(116, 48, 6, 1)}${lady(96, 100, 1)}${larva(128, 130, 0.6)}${leafP(180, 90, 1.8, 10)}${eggs(220, 100, 0.6)}${pupa(250, 104, 0.7)}${kid(296, 110, 0.6)}
      ${cap('おやと ようちゅうを さがそう')}`,
  };

  // ---------- れきし（ldh-） ----------
  F['ladybug-history'] = {
    alt: 'かんきつの きに ついた がいちゅうを、ベダリアテントウが たべて すくった',
    svg: `${citrus(110, 176, 1.6)}${[[86, 90], [124, 104], [104, 70]].map(([a, b]) => scale(a, b, 1)).join('')}${lady(220, 96, 1.4, { spots: [[-8, 0, 4], [8, 0, 4], [0, 14, 4]] })}${A('M196 96H150')}
      ${cap('ミカンの きを すくった テントウムシ')}`,
  };
  F['ldh-1911'] = {
    alt: '1911ねん 5がつ、しずおかけん おきつの かんきつばたけに みなれない がいちゅう。10がつ 8にちに イセリアカイガラムシと わかる',
    svg: `${citrus(80, 176, 1.4)}${[[64, 96], [96, 110]].map(([a, b]) => scale(a, b, 1.1)).join('')}${adult(200, 70, 0.7, { shirt: '#5b4636' })}<circle cx="226" cy="112" r="12" style="fill:none;stroke:#555;stroke-width:3"/><path d="M234 120L244 130" style="stroke:#555;stroke-width:4"/>
      ${T(270, 40, '1911ねん', 'tx')}${cap('しずおかで がいちゅうが みつかる')}`,
  };
  F['ldh-burn'] = {
    alt: 'がいちゅうを けす ために、きを やく、きりたおす、あおさんガスで いぶす、せきゆの くすりを まいた',
    svg: `${citrus(70, 170, 1.1)}<path d="M50 170Q60 120 70 150Q80 110 92 170Z" style="fill:#e09d62"/>${T(70, 190, 'やく', 'tx-s')}
      <g transform="translate(170 170)"><rect x="-5" y="-30" width="10" height="30" style="fill:${C.brown}"/><path d="M-30 -2L30 -2" style="stroke:${C.brown};stroke-width:8"/></g>${T(170, 190, 'きる', 'tx-s')}
      <g transform="translate(260 150)"><path d="M-36 20V-50H36V20Z" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:5 4"/>${citrus(0, 20, 0.6)}<path d="M-26 -30q6 -8 12 0t12 0" style="fill:none;stroke:${TOX};stroke-width:2"/></g>${T(260, 190, 'ガスで いぶす', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['ldh-gas'] = {
    alt: '1924ねんの ヤノネカイガラムシでは、あおさんガスで いぶすのが ゆいいつの ほうほうで、1955ねんごろまで つかわれた',
    svg: `<g transform="translate(110 150)"><path d="M-60 20V-100H60V20Z" style="fill:#f3f1ec;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 4"/>${citrus(0, 20, 0.9)}<path d="M-40 -80q8 -10 16 0t16 0t16 0" style="fill:none;stroke:${TOX};stroke-width:3"/></g>
      ${T(250, 70, '1924ねん〜', 'tx')}${T(250, 100, '1955ねんごろ', 'tx')}${T(250, 130, 'まで', 'tx-s')}${cap('ガスで いぶすしか なかった')}`,
  };
  F['ldh-1868'] = {
    alt: 'イセリアカイガラムシは 1868ねんに カリフォルニアに はいり、1887ねんごろ かんきつの さんぎょうが つぶれかけた',
    svg: `${citrus(80, 170, 1.4)}${[[56, 90], [80, 80], [100, 100], [70, 112], [110, 70]].map(([a, b]) => scale(a, b, 1.1)).join('')}${T(230, 60, '1868ねん はいる', 'tx-s')}${T(230, 90, '1887ねん', 'tx')}${T(230, 112, 'つぶれかける', 'tx-s')}
      ${cap('カリフォルニアの かんきつが ピンチ')}`,
  };
  F['ldh-1888'] = {
    alt: '1888ねん、ケーベルが オーストラリアから ベダリアテントウを おくり、ふやして はたけに はなした。せかいで はじめての せいこう',
    svg: `<path d="M30 120Q60 90 110 110Q120 140 80 150Q40 150 30 120Z" style="fill:#e0cfb9"/>${T(70, 170, 'オーストラリア', 'tx-s')}<path class="arw" d="M110 104Q170 40 230 90"/>${citrus(260, 170, 1)}${lady(250, 120, 0.8, { spots: [[-8, 0, 4], [8, 0, 4], [0, 14, 4]] })}${T(270, 40, '1888ねん', 'tx')}
      ${T(170, 50, 'ベダリアテントウ', 'tx-s')}${cap('てんてきで がいちゅうを とめた')}`,
  };
  F['ldh-taiwan'] = {
    alt: '1911ねん 10がつから よくとし 1がつ、たいわんから ベダリアテントウ すうひゃっぴきが はこばれ、しずおかの しけんじょうで そだてた',
    svg: `<path d="M60 130q10 -40 24 -20q6 30 -10 40z" style="fill:#e0cfb9"/>${T(70, 170, 'たいわん', 'tx-s')}<path class="arw" d="M90 120Q160 60 220 100"/>${[0, 1, 2].map(i => lady(140 + i * 22, 80, 0.5, { spots: [[-8, 0, 4], [8, 0, 4]] })).join('')}
      <rect x="220" y="100" width="76" height="50" rx="4" style="fill:#e8ebec;stroke:${C.gray}"/>${T(258, 130, 'しけんじょう', 'tx-s')}${T(258, 170, 'しずおか', 'tx-s')}${cap('たいわんから すうひゃっぴき')}`,
  };
  F['ldh-345'] = {
    alt: '1912ねんから 2003ねんまで 91ねんかん、くにの ほじょで ベダリアを ふやして くばった。1955ねんまでに 345まんびき',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/><rect x="30" y="98" width="260" height="24" rx="6" style="fill:#f5c7bd"/>${T(30, 90, '1912', 'tx-s', 'start')}${T(290, 90, '2003', 'tx-s', 'end')}${T(160, 115, '91ねんかん くばる', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5].map(i => lady(70 + i * 36, 156, 0.6, { spots: [[-8, 0, 4], [8, 0, 4]] })).join('')}${T(160, 50, '1955ねんまでに 345まんびき', 'tx')}`,
    box: '0 0 320 200',
  };
  F['ldh-resist'] = {
    alt: 'アブラムシは のうやくに つよく なりやすく、のうやくの しゅるいを たびたび かえる ひつようが あった',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${50 + i * 40} 90)"><rect x="-12" y="-30" width="24" height="50" rx="5" style="fill:${[C.blue, C.green, C.orange][i]}"/><rect x="-5" y="-38" width="10" height="8" style="fill:#555"/></g>`).join('')}${A('M170 90H196')}${aphids(220, 70, 6, 1.5)}${T(250, 140, 'つよく なる', 'tx-s')}
      ${cap('のうやくに つよく なる アブラムシ')}`,
  };
  F['ldh-fly'] = {
    alt: 'おんしつに はなすと うえへ とんで てんじょうに あつまり、さくもつの そばに いて くれなかった',
    svg: `<path d="M20 180V60L160 20L300 60V180" style="fill:none;stroke:${C.gray};stroke-width:3"/>${[0, 1, 2, 3].map(i => lady(110 + i * 30, 52 + (i % 2) * 10, 0.6, { open: true })).join('')}${A('M90 140L120 80')}
      ${[60, 140, 220].map(x => `<path d="M${x} 180V140" style="stroke:${LEAF};stroke-width:5"/><circle cx="${x}" cy="136" r="10" style="fill:${LEAF}"/>`).join('')}${cap('てんじょうへ とんで いって しまう')}`,
  };
  F['ldh-2014'] = {
    alt: 'とぶ ちからの よわい ものを えらんで かけあわせる ことを 30せだい くりかえし、2014ねんに とばない ナミテントウを うりだした',
    svg: `${[0, 1, 2, 3].map(i => `<g transform="translate(${40 + i * 60} 90)">${lady(0, 0, 0.9, { col: '#e09d62', spots: [[-8, 4, 4], [8, 4, 4]] })}${i < 3 ? `<path class="arw" d="M22 0H38"/>` : ''}</g>`).join('')}${T(130, 140, '30せだい くりかえす', 'tx-s')}
      ${lady(280, 90, 1.2, { col: '#e09d62', spots: [[-8, 4, 4], [8, 4, 4]] })}${ng(280, 50, 10)}${T(280, 140, 'とばない', 'tx-s')}${T(200, 36, '2014ねん', 'tx')}${cap('とばない ナミテントウ')}`,
  };
  F['ldh-invade'] = {
    alt: 'アメリカに はなした ナナホシテントウや ナミテントウが ひろがり、もとから いた テントウムシが へった ところが ある',
    svg: `${lady(70, 90, 1.4)}${lady(110, 120, 1.2, { col: '#e09d62', spots: [[-8, 4, 4], [8, 4, 4]] })}${T(90, 160, 'はなした しゅるい', 'tx-s')}${A('M150 100H180')}
      ${lady(230, 90, 1, { col: C.yellow, spots: [[0, 6, 4]] })}<g transform="translate(270 110)">${lady(0, 0, 0.7, { col: C.yellow, spots: [[0, 6, 4]] })}</g><path d="M220 130l40 14" style="stroke:${C.red};stroke-width:3"/>${T(250, 160, 'もとの しゅるいが へる', 'tx-s')}
      ${cap('ほかの くにでは こまった ことも')}`,
  };
  F['ldh-table'] = {
    alt: 'ねんぴょう：1888 ケーベル、1911 しずおかで ベダリア、1912〜2003 くばる、2014 とばない ナミテントウ',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>${[['1888', 'ケーベル'], ['1911', 'しずおか'], ['1912〜', 'くばる'], ['2014', 'とばない']].map(([y, s], i) => `<circle cx="${50 + i * 74}" cy="100" r="8" style="fill:${i === 3 ? C.green : RED}"/>${T(50 + i * 74, 80, y, 'tx-s')}${T(50 + i * 74, 130, s, 'tx-s')}`).join('')}
      ${cap('てんてきで まもる れきし')}`,
  };
  F['ldh-look'] = {
    alt: 'こうえんや にわの ミカンや レモンの きを さわらずに みて、ちいさな むしと テントウムシを さがす',
    svg: `${grass}${citrus(110, 172, 1.4)}${[[90, 100], [126, 116]].map(([a, b]) => scale(a, b, 1)).join('')}${lady(140, 80, 0.8)}${ring(116, 100, 40)}${kid(260, 110, 0.8)}
      ${cap('みかんの きで さがそう')}`,
  };

  // ---------- ことば（ldn-） ----------
  F['ladybug-words'] = {
    alt: 'テントウムシは かんじで「天道虫」。てんとうは たいようの こと',
    svg: `${sun(80, 80, 30)}${lady(220, 96, 2)}<path class="arw" d="M190 76Q150 40 120 60"/>${cap('てんとう ＝ おてんとさま')}`,
  };
  F['ldn-sun'] = {
    alt: '「てんとう」は たいようの こと。「おてんとさま」の てんとう',
    svg: `${sun(90, 90, 34)}${box(170, 60, 120, 60, '#ffffff')}<rect x="170" y="60" width="120" height="60" rx="10" style="fill:none;stroke:${C.gray}"/>${T(230, 96, 'てんとう', 'tx-b')}${T(230, 146, '＝ たいよう', 'tx')}
      ${cap('「おてんとさま」の てんとう')}`,
  };
  F['ldn-twig'] = {
    alt: 'えだの さきまで のぼり、たいようへ むかって とびたつ から、と いう せつ',
    svg: `${sun(266, 50, 24)}<path d="M40 180L120 110L150 70" style="fill:none;stroke:${C.brown};stroke-width:6;stroke-linecap:round"/>${lady(132, 100, 0.7, { rot: 40 })}${lady(190, 70, 0.8, { open: true, rot: 40 })}<path class="arw" d="M156 68Q190 40 236 46" style="stroke-dasharray:4 4"/>
      ${cap('えだの さきから たいようへ？')}`,
  };
  F['ldn-missionary'] = {
    alt: '16せいきの おわりから きた キリストきょうの せんきょうしが、せいようから つたえた なまえ、と いう せつも ある',
    svg: `<path d="M20 120Q60 108 100 120" style="fill:none;stroke:${C.blue};stroke-width:3"/><g transform="translate(60 100)"><path d="M-30 10H30L20 24H-20Z" style="fill:${C.brown}"/><path d="M0 10V-40M0 -36L24 -10H0" style="fill:#f4f1ea;stroke:#777"/></g>${A('M110 100H150')}
      ${adult(200, 60, 0.7, { shirt: '#3b3b3b' })}<path d="M232 80V104M224 88H240" style="stroke:${C.yellow};stroke-width:3"/>${T(200, 160, '16せいき', 'tx-s')}${lady(280, 120, 1)}
      ${cap('せいようから きた なまえ？')}`,
  };
  F['ldn-mary'] = {
    alt: 'えいごの レディバード、レディバグの レディは、せいぼ マリアの こと',
    svg: `<g transform="translate(90 96)"><path d="M-30 50Q-34 -10 0 -30Q34 -10 30 50Z" style="fill:${C.blue}"/><circle cx="0" cy="-36" r="16" style="fill:${C.skin}"/><path d="M-20 -40Q0 -66 20 -40" style="fill:none;stroke:${C.blue};stroke-width:6"/></g>${T(90, 172, 'マリアさま', 'tx-s')}
      ${lady(230, 90, 1.8)}${label(230, 40, 'レディバード', 100)}${T(230, 150, '「レディ」の むし', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['ldn-names'] = {
    alt: 'レディバードは 1590ねんだいに「かわいい ひと」、むしの いみは 1670ねんだい。レディバグは 1690ねんだい',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>${[['1590ねんだい', 'かわいい ひと', 60], ['1670ねんだい', 'レディバード', 160], ['1690ねんだい', 'レディバグ', 260]].map(([y, s, x]) => `<circle cx="${x}" cy="100" r="8" style="fill:${RED}"/>${T(x, 80, y, 'tx-s')}${T(x, 130, s, 'tx-s')}`).join('')}
      ${T(160, 40, 'レディカウ（うし）・レディフライ（はえ）とも', 'tx-s')}${cap('むしの なまえは 1670ねんだいから')}`,
  };
  F['ldn-german'] = {
    alt: 'ドイツごでは マリーエンケーファー、「マリアの こうちゅう」と いう いみ',
    svg: `${label(160, 50, 'マリーエン ＋ ケーファー', 180)}${T(100, 84, 'マリアの', 'tx-s')}${T(220, 84, 'こうちゅう', 'tx-s')}${lady(160, 130, 1.4)}
      ${cap('ドイツごも「マリアの こうちゅう」')}`,
  };
  F['ldn-species'] = {
    alt: '「テントウムシ」は なかまの よびなでも あり、ナミテントウ 1しゅるいの せいしきな なまえでも ある。にほんに 150〜160しゅ ぜんご',
    svg: `<rect x="20" y="30" width="280" height="110" rx="14" style="fill:#fbf1ee;stroke:${C.gray}"/>${T(160, 52, 'テントウムシか（150〜160しゅ）', 'tx-s')}
      ${lady(70, 96, 1, { col: C.yellow, spots: [] })}${lady(120, 96, 1)}<g transform="translate(220 96)">${lady(0, 0, 1.4, { col: '#e09d62', spots: [[-8, 4, 4], [8, 4, 4]] })}</g>${ring(220, 98, 34, C.green)}
      ${T(220, 160, 'しゅの なまえも テントウムシ', 'tx-s')}${cap('ナミテントウの なまえも テントウムシ')}`,
  };
  F['ldn-season'] = {
    alt: '「てんとうむし」は なつの きご。ナミテントウの せいちゅうは 4〜10がつに みられる',
    svg: `${['4', '5', '6', '7', '8', '9', '10', '11'].map((m, i) => `<rect x="${24 + i * 34}" y="86" width="30" height="30" rx="5" style="fill:${i < 7 ? '#f5c7bd' : C.grayL}"/>${T(39 + i * 34, 106, m, 'tx-s')}`).join('')}${T(160, 140, '（がつ）', 'tx-s')}
      ${sun(160, 46, 16)}${lady(122, 46, 0.7)}${cap('なつの ことば')}`,
  };
  F['ldn-look'] = {
    alt: 'テントウムシが くさの さきまで のぼって とびたつか、さわらずに みる',
    svg: `${grass}<path d="M140 172Q150 110 170 50" style="fill:none;stroke:${LEAF};stroke-width:6"/>${lady(162, 90, 0.8, { rot: 15 })}${A('M170 70V40')}${sun(270, 40, 18)}${kid(60, 110, 0.8)}
      ${cap('くさの さきから とぶかな')}`,
  };
})();
