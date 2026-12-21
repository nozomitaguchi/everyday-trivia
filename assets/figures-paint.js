// えのぐの絵（enb- きほん、enm- なにでできてる、enx- まぜる、enl- あおい いし、enh- れきし、enw- ことば）。部品は figures-kit2.js。
// 色の約束：えのぐの いろ＝その いろ、つなぎ（アラビアゴム）＝うすい こはくいろ、かみ＝しろ、チューブ＝ぎんいろ、ひかり＝きいろの やじるし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun } = window.AHA_KIT2;
  const INK = '#4a4a4a', GUM = '#e8c98a', SILVER = '#d5dadc', CY = '#3fb0c9', MG = '#cf5a9e', YE = '#e5b844', LAPIS = '#2f4fa0', WAX = '#f3ead2';
  // えのぐの チューブ（よこ、みぎが ふた）。はば 約120
  const tube = (x, y, s = 1, col = C.red, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 4L8 0H86Q96 0 100 10V22Q96 32 86 32H8L0 28Z" style="fill:${SILVER};stroke:${C.gray};stroke-width:1.5"/>
      <path d="M0 4V28" style="stroke:${C.gray};stroke-width:4"/>
      <rect x="20" y="6" width="54" height="20" rx="3" style="fill:${col}"/>
      <rect x="100" y="10" width="8" height="12" style="fill:${SILVER};stroke:${C.gray}"/>
      ${o.open ? '' : `<rect x="108" y="6" width="14" height="20" rx="3" style="fill:${o.cap || '#ffffff'};stroke:${C.gray};stroke-width:1.5"/>`}</g>`;
  const pile = (x, y, col, w = 34) => `<path d="M${x - w} ${y}Q${x} ${y - w * 1.1} ${x + w} ${y}Z" style="fill:${col}"/>`;
  const grains = (x, y, col, n = 14, r = 3, sp = 9) => Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 5) * sp + (Math.floor(i / 5) % 2) * 4}" cy="${y + Math.floor(i / 5) * sp}" r="${r}" style="fill:${col}"/>`).join('');
  const paper = (x, y, w = 90, h = 110) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>`;
  const brush = (x, y, rot = -35, col = C.blue) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-3" y="-80" width="6" height="56" rx="3" style="fill:${C.brown}"/><rect x="-4" y="-26" width="8" height="10" style="fill:${SILVER}"/><path d="M-4 -16Q-6 -2 0 6Q6 -2 4 -16Z" style="fill:${col}"/></g>`;
  const palette = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 0H130Q140 0 140 10V80Q140 90 130 90H10Q0 90 0 80V10Q0 0 10 0Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${8 + i * 26}" y="8" width="20" height="16" rx="3" style="fill:${[C.red, YE, C.blue, C.green, '#ffffff'][i]};stroke:${C.gray}"/>`).join('')}<circle cx="120" cy="66" r="9" style="fill:${C.pale};stroke:${C.gray};stroke-width:2"/></g>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const look = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.orange};stroke-width:4"/><path d="M${x + r * 0.7} ${y + r * 0.7}l${r * 0.7} ${r * 0.7}" style="stroke:${C.orange};stroke-width:6;stroke-linecap:round"/>`;
  const big = (x, y, s, size = 72, col = '#3a3532') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;
  const ray = (x1, y1, x2, y2, col = C.yellow) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${col};stroke-width:5;stroke-linecap:round"/><path d="M${x2} ${y2}l${(x2 - x1) > 0 ? -8 : 8} ${(y2 - y1) > 0 ? -9 : 9}" style="stroke:${col};stroke-width:5;stroke-linecap:round"/>`;
  const acacia = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0V-60M0 -40L-30 -70M0 -46L28 -74" style="stroke:${C.brown};stroke-width:7;stroke-linecap:round"/><ellipse cx="0" cy="-86" rx="60" ry="18" style="fill:${C.green}"/></g>`;

  // ---------- きほん（enb-） ----------
  F['paint-basics'] = {
    alt: 'えのぐの チューブから、いろの こなと つなぎが まざった えのぐが でる',
    svg: `${tube(30, 70, 1.4, C.red, { open: true })}<path d="M190 92Q214 86 226 100Q240 116 220 122Q196 128 190 112Z" style="fill:${C.red}"/>${palette(220, 40, 0.65)}
      ${cap('いろの こなと つなぎ')}`,
  };
  F['enb-parts'] = {
    alt: 'えのぐは、いろの こな「がんりょう」と、こなを つないで かみに とめる「つなぎ」で できて いる',
    svg: `${pile(70, 120, C.blue)}${T(70, 146, 'がんりょう', 'tx-s')}${T(130, 104, '＋', 'tx-b')}
      <path d="M164 120Q166 84 196 80Q226 84 228 120Z" style="fill:${GUM}"/>${T(196, 146, 'つなぎ', 'tx-s')}${T(250, 104, '＝', 'tx-b')}
      ${tube(262, 90, 0.45, C.blue)}${cap('こな ＋ つなぎ ＝ えのぐ')}`,
  };
  F['enb-pigment'] = {
    alt: 'がんりょうは みずにも あぶらにも とけない いろの こな。とけないまま つぶが ちらばる',
    svg: `<rect x="40" y="50" width="100" height="100" rx="10" style="fill:${C.waterL};stroke:${C.gray}"/>${grains(60, 80, C.blue, 15, 4, 14)}${T(90, 172, 'がんりょう', 'tx-s')}
      <rect x="180" y="50" width="100" height="100" rx="10" style="fill:#c7d3ef;stroke:${C.gray}"/>${T(230, 172, 'とける もの', 'tx-s')}
      ${cap('とけないで ちらばる', 196)}`,
  };
  F['enb-water'] = {
    alt: 'すいさい えのぐは、がんりょうを みずに とける アラビアゴムで まぜ、グリセリンを くわえた もの',
    svg: `${grains(30, 70, C.red, 15, 4, 12)}${T(60, 130, 'がんりょう', 'tx-s')}${T(110, 92, '＋', 'tx-b')}${chip(156, 90, 'ゴム', GUM, 26)}${T(200, 92, '＋', 'tx-b')}${chip(250, 90, 'グリセリン', C.waterL, 36, 'tx-s')}
      ${cap('すいさい えのぐの なかみ')}`,
  };
  F['enb-oil'] = {
    alt: 'あぶら えのぐは、かわく あぶらで ねる。うすく ぬると くうきの さんそを とりこんで かたまる',
    svg: `${paper(40, 50, 120, 100)}<path d="M56 90Q100 70 144 92Q120 120 60 116Z" style="fill:${C.green}"/>${T(100, 170, 'あぶらで ねる', 'tx-s')}
      ${chip(232, 70, 'さんそ', C.waterL, 26)}${A('M214 92L170 102')}${chip(232, 136, 'かたまる', C.pale, 30)}
      ${cap('くうきで かたまる', 196)}`,
  };
  F['enb-kinds'] = {
    alt: 'つなぎで なまえが かわる。すいさいは アラビアゴム、あぶらえのぐは あぶら、にほんがは にかわ、アクリルは ごうせい じゅし',
    svg: `${[['すいさい', 'ゴム', GUM], ['あぶら', 'あぶら', '#e2c06a'], ['にほんが', 'にかわ', '#d9b48a'], ['アクリル', 'じゅし', '#e6eef2']].map(([n, b, c], i) => `${chip(46 + i * 76, 80, b, c, 30, 'tx-s')}${T(46 + i * 76, 140, n, 'tx-s')}`).join('')}
      ${cap('つなぎで なまえが かわる')}`,
  };
  F['enb-crayon'] = {
    alt: 'クレヨンの つなぎは ろう。ろうは みずを はじくので、うえから ぬった すいさい えのぐが はじかれる',
    svg: `${paper(60, 30, 200, 130)}<rect x="70" y="40" width="180" height="110" style="fill:${C.blue};opacity:0.55"/><path d="M90 100Q130 60 170 100T240 90" style="fill:none;stroke:${WAX};stroke-width:12;stroke-linecap:round"/>
      ${drop(150, 76, 1.2, C.blue)}${drop(206, 112, 1.2, C.blue)}${T(160, 172, 'クレヨンの せん', 'tx-s')}
      ${cap('ろうが みずを はじく', 192)}`,
  };
  F['enb-binder'] = {
    alt: 'こなを つなぎで かためる つくりかたは、えのぐ・おうだんほどうの しろい せん・えんぴつの しんにも ある',
    svg: `${tube(10, 60, 0.55, C.red)}${T(42, 110, 'えのぐ', 'tx-s')}
      <rect x="118" y="56" width="20" height="40" style="fill:#ffffff;stroke:${C.gray}"/><rect x="144" y="56" width="20" height="40" style="fill:#ffffff;stroke:${C.gray}"/><rect x="104" y="40" width="74" height="72" style="fill:none;stroke:#7a7a7a;stroke-width:2"/>${T(142, 130, 'しろい せん', 'tx-s')}
      <path d="M214 80H290L304 76L290 72H214Z" style="fill:#e5b844;stroke:${INK}"/><path d="M290 72L304 76L290 80Z" style="fill:#3a3a3a"/>${T(256, 110, 'えんぴつの しん', 'tx-s')}
      ${cap('こなを つなぎで かためる')}`,
  };
  F['enb-school'] = {
    alt: 'すいさい えのぐは、しょうがっこうの 3・4ねんせい ごろから。かさねる・まぜる・にじませる・ぼかす',
    svg: `${kid(50, 50, 0.9)}${paper(110, 40, 180, 120)}<circle cx="160" cy="90" r="26" style="fill:${C.yellow};opacity:0.8"/><circle cx="184" cy="100" r="26" style="fill:${C.blue};opacity:0.7"/><path d="M220 120Q250 80 280 120" style="fill:none;stroke:${C.red};stroke-width:12;opacity:0.5"/>
      ${cap('かさねる・まぜる・にじませる')}`,
  };
  F['enb-look'] = {
    alt: 'チューブの うらの「がんりょう」「アラビアゴム」の じを さがす。かわく まえと あとで つやを くらべる',
    svg: `${tube(20, 60, 1, C.green)}${look(150, 70, 18)}${paper(200, 40, 100, 110)}<rect x="212" y="60" width="34" height="70" style="fill:${C.green};opacity:0.95"/><rect x="254" y="60" width="34" height="70" style="fill:${C.green};opacity:0.6"/>
      ${T(229, 146, 'ぬれ', 'tx-s')}${T(271, 146, 'かわき', 'tx-s')}${cap('かわく まえと あと')}`,
  };

  // ---------- なにでできてる（enm-） ----------
  F['paint-materials'] = {
    alt: 'すいさい えのぐの なかみ。いろの こな、アカシアの きの しる、グリセリン',
    svg: `${acacia(70, 160, 0.9)}${tube(150, 70, 1.1, C.blue)}${cap('きの しるが つなぎ')}`,
  };
  F['enm-acacia'] = {
    alt: 'アラビアゴムは、アフリカの アカシアの なかまの きから しみでた しるを かわかした もの',
    svg: `${acacia(110, 170, 1.1)}<path d="M108 120q6 6 0 12q-6 -6 0 -12Z" style="fill:${GUM};stroke:#b98d3c"/>${A('M150 126H200')}
      ${[0, 1, 2].map(i => `<circle cx="${230 + i * 20}" cy="${126 - (i % 2) * 8}" r="10" style="fill:${GUM};stroke:#b98d3c"/>`).join('')}${T(250, 160, 'かわかす', 'tx-s')}
      ${cap('アカシアの きの しる', 196)}`,
  };
  F['enm-gum'] = {
    alt: 'アラビアゴムは とうの なかま。みずに まざると ねばる。おかしや きってのりにも つかう',
    svg: `<rect x="30" y="60" width="70" height="90" rx="8" style="fill:${C.waterL};stroke:${C.gray}"/><path d="M40 110H90V140H40Z" style="fill:${GUM};opacity:0.8"/>${T(65, 172, 'ねばる', 'tx-s')}
      <rect x="140" y="60" width="60" height="74" style="fill:#ffffff;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(170, 104, 'きって', 'tx-s')}${T(170, 156, 'のり', 'tx-s')}
      <circle cx="260" cy="100" r="30" style="fill:${C.pink}"/>${T(260, 156, 'おかし', 'tx-s')}
      ${cap('いろいろな ところで つかう', 194)}`,
  };
  F['enm-stick'] = {
    alt: 'かわくと アラビアゴムが いろの こなを かみに とめる。みずで ぬらすと また とける',
    svg: `${paper(30, 40, 120, 110)}${grains(50, 70, C.red, 15, 4, 14)}<path d="M40 120H140" style="stroke:${GUM};stroke-width:10;opacity:0.7"/>${T(90, 170, 'かわくと とまる', 'tx-s')}
      ${brush(250, 130, -30, C.waterL)}${drop(210, 80, 1.4)}${T(240, 170, 'みずで とける', 'tx-s')}`,
  };
  F['enm-glycerin'] = {
    alt: 'グリセリンは、あぶらから せっけんを つくる ときに、せっけんと いっしょに できる',
    svg: `${chip(50, 90, 'あぶら', '#e2c06a', 30)}${A('M86 90H120')}<rect x="130" y="60" width="70" height="60" rx="10" style="fill:${C.waterL};stroke:${C.gray}"/>${A('M206 70L236 54')}${A('M206 110L236 126')}
      <rect x="240" y="30" width="60" height="40" rx="8" style="fill:#ffffff;stroke:${C.gray}"/>${T(270, 56, 'せっけん', 'tx-s')}${chip(270, 140, 'グリセリン', C.waterL, 34, 'tx-s')}
      ${cap('せっけんと いっしょに できる', 196)}`,
  };
  F['enm-1835'] = {
    alt: '1835ねん、はちみつの かわりに グリセリンを つかい、ぬれた ふででも すぐ とける すいさい えのぐ',
    svg: `${yearTag(60, 34, '1835')}${chip(70, 110, 'はちみつ', YE, 30, 'tx-s')}${A('M106 110H150')}${chip(196, 110, 'グリセリン', C.waterL, 36, 'tx-s')}${brush(286, 150, -20, C.red)}
      ${cap('ぬれた ふでで とける')}`,
  };
  F['enm-clear'] = {
    alt: 'とうめい すいさいは こなが すくなく ゴムが おおい。みずで うすめると したの かみの しろが すける',
    svg: `${paper(40, 40, 240, 110)}<path d="M60 96H260" style="stroke:#2f2f2f;stroke-width:3"/><rect x="70" y="60" width="180" height="70" style="fill:${C.blue};opacity:0.35"/>${grains(90, 76, C.blue, 5, 3, 26)}
      ${cap('したの せんが すける')}`,
  };
  F['enm-opaque'] = {
    alt: 'ふとうめい すいさい（ガッシュ）は こなが おおく ゴムが すくない。したの いろを かくす',
    svg: `${paper(40, 40, 240, 110)}<path d="M60 96H260" style="stroke:#2f2f2f;stroke-width:3"/><rect x="70" y="60" width="180" height="70" style="fill:${C.blue}"/>${grains(80, 70, '#3c6d96', 15, 4, 32)}
      ${cap('したの せんを かくす')}`,
  };
  F['enm-table'] = {
    alt: 'とうめい すいさいと ふとうめい すいさいの くらべ。こなと ゴムの わりあいが ぎゃく',
    svg: `${T(90, 40, 'とうめい', 'tx')}${T(230, 40, 'ふとうめい', 'tx')}
      ${bar(60, 60, 30, 20, C.blue, 'こな', '')}${bar(60, 90, 80, 20, GUM, 'ゴム', '')}${bar(200, 60, 80, 20, C.blue, '', '')}${bar(200, 90, 30, 20, GUM, '', '')}
      ${T(90, 140, 'みずで あかるく', 'tx-s')}${T(230, 140, 'しろで あかるく', 'tx-s')}${cap('わりあいが ぎゃく')}`,
  };
  F['enm-oil'] = {
    alt: 'あぶらえのぐは、こなと あぶらの ひかりの まがりかたが ちかいので、はねかえりが すくなく すきとおって みえる',
    svg: `<rect x="30" y="60" width="110" height="80" style="fill:#e2c06a;opacity:0.6"/>${grains(44, 80, C.green, 10, 6, 20)}${ray(40, 20, 80, 100)}${T(86, 164, 'あぶら：すける', 'tx-s')}
      <rect x="180" y="60" width="110" height="80" style="fill:#ffffff;stroke:${C.gray}"/>${grains(194, 80, C.green, 10, 6, 20)}${ray(190, 20, 220, 70)}${ray(220, 70, 252, 24)}${T(236, 164, 'みず：はねかえる', 'tx-s')}
      ${cap('ひかりの まがりかた', 194)}`,
  };
  F['enm-look'] = {
    alt: 'くろい せんの うえに、うすく ぬった ところ・こく ぬった ところ・しろを まぜた ところを つくって くらべる',
    svg: `${paper(30, 40, 260, 110)}<path d="M40 96H280" style="stroke:#2f2f2f;stroke-width:3"/>${[[50, 0.3], [130, 0.75], [210, 1]].map(([x, o], i) => `<rect x="${x}" y="60" width="64" height="70" style="fill:${i === 2 ? '#a9c3d9' : C.blue};opacity:${o}"/>`).join('')}
      ${T(82, 170, 'うすい', 'tx-s')}${T(162, 170, 'こい', 'tx-s')}${T(242, 170, 'しろ いり', 'tx-s')}`,
  };

  // ---------- まぜる（enx-） ----------
  const circ = (x, y, r, col, o = 0.75) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};opacity:${o};mix-blend-mode:multiply"/>`;
  const circA = (x, y, r, col) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};opacity:0.85;mix-blend-mode:screen"/>`;
  F['paint-mix'] = {
    alt: 'えのぐを まぜると あたらしい いろが できる。きいろと あおっぽい いろで みどり',
    svg: `${palette(30, 50, 1)}${A('M180 96H210')}<circle cx="260" cy="96" r="34" style="fill:${C.green}"/>${cap('まぜて あたらしい いろ')}`,
  };
  F['enx-absorb'] = {
    alt: 'しろい ひかりが えのぐに あたると、きまった いろの ひかりが すいとられ、のこった ひかりが めに とどく',
    svg: `${sun(40, 40, 14)}${ray(60, 56, 140, 120, C.red)}${ray(70, 50, 150, 114, C.green)}${ray(80, 44, 160, 108, C.blue)}
      <rect x="110" y="120" width="120" height="30" style="fill:${C.red}"/>${ray(170, 116, 250, 60, C.red)}<circle cx="276" cy="50" r="14" style="fill:#ffffff;stroke:${INK}"/><circle cx="276" cy="50" r="6" style="fill:#3a3532"/>
      ${T(140, 176, 'みどり・あおは すわれる', 'tx-s')}`,
  };
  F['enx-cmy'] = {
    alt: 'いろの さんげんしょくは、シアン（あおみどり）・マゼンタ（あかむらさき）・きいろ',
    svg: `${chip(70, 90, 'シアン', CY, 34, 'tx-s')}${chip(160, 90, 'マゼンタ', MG, 34, 'tx-s')}${chip(250, 90, 'きいろ', YE, 34, 'tx-s')}
      ${cap('いろの さんげんしょく')}`,
  };
  F['enx-green'] = {
    alt: 'シアンと きいろを まぜると、あかと あおむらさきが すわれて、みどりが のこる',
    svg: `${circ(120, 96, 50, CY)}${circ(190, 96, 50, YE)}${T(70, 170, 'シアン', 'tx-s')}${T(240, 170, 'きいろ', 'tx-s')}${T(155, 100, 'みどり', 'tx-s')}
      ${cap('かさなると みどり', 196)}`,
  };
  F['enx-subtract'] = {
    alt: 'まぜる いろが ふえるほど すわれる ひかりが ふえ、くらく なる。3しょく おなじだけ まぜると くろに ちかづく',
    svg: `${circ(130, 76, 46, CY, 0.8)}${circ(190, 76, 46, MG, 0.8)}${circ(160, 124, 46, YE, 0.8)}${T(160, 98, 'くろ', 'tx-w')}
      ${cap('まぜるほど くらく', 196)}`,
  };
  F['enx-add'] = {
    alt: 'ひかりの さんげんしょく あか・みどり・あおは、かさねるほど あかるく なり、しろに なる',
    svg: `<rect x="40" y="10" width="240" height="170" rx="12" style="fill:#2b2b2b"/>${circA(130, 76, 44, '#e04a3a')}${circA(190, 76, 44, '#3fae5a')}${circA(160, 124, 44, '#4a7ad8')}${T(160, 100, 'しろ', 'tx-s')}
      ${cap('ひかりは まぜると あかるい', 196)}`,
  };
  F['enx-table'] = {
    alt: 'えのぐは シアン・マゼンタ・きいろで まぜると くろへ。ひかりは あか・みどり・あおで まぜると しろへ',
    svg: `${chip(50, 70, '', CY, 14)}${chip(80, 70, '', MG, 14)}${chip(110, 70, '', YE, 14)}${A('M130 70H170')}<circle cx="200" cy="70" r="16" style="fill:#3a3532"/>${T(266, 76, 'えのぐ', 'tx-s')}
      <rect x="30" y="100" width="110" height="40" rx="8" style="fill:#2b2b2b"/>${chip(50, 120, '', '#e04a3a', 12)}${chip(80, 120, '', '#3fae5a', 12)}${chip(110, 120, '', '#4a7ad8', 12)}${A('M150 120H170')}<circle cx="200" cy="120" r="16" style="fill:#ffffff;stroke:${C.gray}"/>${T(266, 126, 'ひかり', 'tx-s')}
      ${cap('くろへ と しろへ')}`,
  };
  F['enx-cmyk'] = {
    alt: 'ほんものの えのぐは 3しょく まぜても まっくろに ならない。プリンターは くろの インクを たす',
    svg: `<circle cx="90" cy="90" r="40" style="fill:#5a4a4a"/>${T(90, 156, 'まっくろでは ない', 'tx-s')}
      ${[CY, MG, YE, '#2b2b2b'].map((c, i) => `<rect x="${180 + i * 26}" y="60" width="20" height="60" rx="4" style="fill:${c}"/>`).join('')}${T(220, 156, 'くろを たす', 'tx-s')}
      ${cap('プリンターは 4しょく')}`,
  };
  F['enx-printer'] = {
    alt: 'がめんは ひかりで、プリンターは インクで いろを つくるので、なかで いろを けいさんしなおす',
    svg: `<rect x="30" y="50" width="100" height="70" rx="6" style="fill:#2b2b2b"/><rect x="38" y="58" width="84" height="54" style="fill:${C.blue}"/>${T(80, 142, 'ひかり', 'tx-s')}
      ${A('M140 86H180')}<rect x="190" y="70" width="100" height="50" rx="8" style="fill:${C.grayL};stroke:${C.gray}"/>${paper(214, 40, 52, 40)}${T(240, 142, 'インク', 'tx-s')}
      ${cap('つくりかたが ちがう')}`,
  };
  F['enx-look'] = {
    alt: 'きいろに あおっぽい いろを すこしずつ まぜて みる。3しょく・4しょく まぜると どうなるか よそうする',
    svg: `${['#e5b844', '#b9be4f', '#8ab35a', '#5f9e60', '#4f7f5a'].map((c, i) => `<circle cx="${50 + i * 55}" cy="80" r="22" style="fill:${c}"/>`).join('')}${A('M40 124H280')}
      ${T(160, 150, 'どこから くらく なる？', 'tx-s')}${cap('すこしずつ まぜる')}`,
  };

  // ---------- あおい いし（enl-） ----------
  const rock = (x, y, col, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-30 10L-20 -18L6 -26L30 -8L26 16L-6 24Z" style="fill:${col};stroke:#2a2a2a;stroke-width:1.5"/>`;
  F['paint-blue'] = {
    alt: 'あおい いし ラピスラズリを くだいて、あおい えのぐ「ウルトラマリン（ぐんじょう）」に した',
    svg: `${rock(70, 90, LAPIS, 1.4)}${[0, 1, 2].map(i => `<circle cx="${60 + i * 12}" cy="${84 + (i % 2) * 8}" r="2" style="fill:${YE}"/>`).join('')}${A('M116 90H146')}${pile(184, 120, LAPIS, 30)}${A('M220 100H236')}${tube(240, 84, 0.5, LAPIS)}
      ${cap('あおい いしの こな')}`,
  };
  F['enl-lapis'] = {
    alt: 'むかしの ウルトラマリンは、ラピスラズリ（るり）を せいせいして つくった たかい えのぐ',
    svg: `${rock(90, 100, LAPIS, 1.8)}${[0, 1, 2, 3].map(i => `<circle cx="${70 + i * 14}" cy="${96 + (i % 2) * 10}" r="2.5" style="fill:${YE}"/>`).join('')}${T(90, 164, 'ラピスラズリ', 'tx-s')}
      ${chip(230, 90, 'たかい！', C.pale, 40)}${cap('ほうせきの こな')}`,
  };
  F['enl-sea'] = {
    alt: 'ラピスラズリは アジアから うみを こえて ヨーロッパへ。だから「うみの むこう」と いう なまえ',
    svg: `<path d="M0 130Q40 120 80 130T160 130T240 130T320 130V200H0Z" style="fill:${C.waterL}"/><path d="M10 120Q30 80 70 96L90 120Z" style="fill:#b9a27a"/>${T(50, 70, 'アジア', 'tx-s')}
      <path d="M230 120Q260 80 310 96V120Z" style="fill:#b9a27a"/>${T(270, 70, 'ヨーロッパ', 'tx-s')}${A('M100 110Q160 80 220 110')}${rock(160, 104, LAPIS, 0.4)}
      ${cap('うみの むこうから きた')}`,
  };
  F['enl-iwa'] = {
    alt: 'いわえのぐは、てんねんの こうぶつを こまかく くだいた こな。にかわの みずで ねって つかう',
    svg: `${rock(60, 90, '#3d6db0', 1.3)}${A('M100 90H130')}${pile(170, 120, '#3d6db0', 30)}${T(210, 96, '＋', 'tx-b')}${chip(260, 100, 'にかわ', '#d9b48a', 30)}
      ${cap('いしの こなを にかわで')}`,
  };
  F['enl-minerals'] = {
    alt: 'ぐんじょうは らんどうこう、ろくしょうは くじゃくせき、しゅは しんしゃ から つくる',
    svg: `${rock(60, 80, '#2f5fa8', 1.1)}${T(60, 130, 'ぐんじょう', 'tx-s')}${rock(160, 80, '#3f9a6a', 1.1)}${T(160, 130, 'ろくしょう', 'tx-s')}${rock(260, 80, '#c0453a', 1.1)}${T(260, 130, 'しゅ', 'tx-s')}
      ${cap('いしの いろが えのぐの いろ')}`,
  };
  F['enl-grain'] = {
    alt: 'いわえのぐは つぶを こまかく するほど うすい いろ。ぐんじょうを こまかく すると びゃくぐん',
    svg: `${grains(30, 70, '#2f5fa8', 6, 10, 26)}${T(70, 150, 'あらい', 'tx-s')}${A('M130 90H170')}${grains(190, 76, '#8fb0dc', 20, 3, 9)}${T(220, 150, 'こまかい', 'tx-s')}
      ${cap('こまかいほど しろっぽい')}`,
  };
  F['enl-1828'] = {
    alt: '1828ねん、ひとの てで ウルトラマリンを つくる ほうほうが できて、ねだんが さがった',
    svg: `${yearTag(70, 34, '1828')}<path d="M60 70H90V100L110 150H40L60 100Z" style="fill:#c7d3ef;stroke:${C.gray}"/><path d="M48 136L102 136L110 150H40Z" style="fill:${LAPIS}"/>
      ${bar(170, 70, 120, 24, C.red, '', '')}${bar(170, 116, 30, 24, C.green, '', '')}${T(160, 86, 'まえ', 'tx-s', 'end')}${T(160, 132, 'あと', 'tx-s', 'end')}${T(230, 60, 'ねだん', 'tx-s')}
      ${cap('つくれて やすく なった')}`,
  };
  F['enl-1800s'] = {
    alt: '1800ねんだいに ひとが つくった あたらしい いろの こなが ふえた。きいろや みどり',
    svg: `${yearTag(160, 34, '1800ねんだい')}${tube(20, 80, 0.8, '#e8c020')}${tube(120, 110, 0.8, '#2ea36e')}${tube(210, 80, 0.8, LAPIS)}
      ${cap('あたらしい いろが ふえる')}`,
  };
  F['enl-look'] = {
    alt: 'えのぐの はこで「ぐんじょう」と「あお」を ならべて ぬり、どちらが あかっぽいか くらべる',
    svg: `${paper(40, 40, 240, 110)}<rect x="70" y="60" width="80" height="70" style="fill:${LAPIS}"/><rect x="170" y="60" width="80" height="70" style="fill:#3a7fc0"/>
      ${T(110, 170, 'ぐんじょう', 'tx-s')}${T(210, 170, 'あお', 'tx-s')}`,
  };

  // ---------- れきし（enh-） ----------
  F['paint-history'] = {
    alt: 'チューブの まえ、えのぐは ブタの ぼうこうの ふくろに いれて いた。1841ねんに きんぞくの チューブ',
    svg: `<ellipse cx="80" cy="100" rx="44" ry="36" style="fill:#e8c9a8;stroke:#b98d6a;stroke-width:2"/><path d="M60 66Q80 58 100 66" style="stroke:${C.brown};stroke-width:4;fill:none"/>${A('M136 100H170')}${tube(180, 84, 1, C.red)}
      ${cap('ふくろから チューブへ')}`,
  };
  F['enh-cave'] = {
    alt: 'どうくつの かべに、つちの こなで どうぶつの えを かいた',
    svg: `<path d="M0 0H320V200H0Z" style="fill:#8a6a4a"/><path d="M20 30Q160 -10 300 30V170Q160 200 20 170Z" style="fill:#c9a27a"/>
      <path d="M100 100Q110 76 150 80Q190 74 210 96L214 124M206 112L210 130M120 104L118 130M134 106L136 130" style="fill:none;stroke:#7a3a2a;stroke-width:6;stroke-linecap:round"/><path d="M100 100Q90 92 92 84" style="stroke:#7a3a2a;stroke-width:6;fill:none"/>
      ${pile(70, 170, '#a0522d', 20)}${pile(250, 170, '#e0b050', 20)}${cap('つちの こなで かく', 196)}`,
  };
  F['enh-fresco'] = {
    alt: 'フレスコは、ぬれた しっくいの かべに いろを ぬる。しっくいが かわくと いろが かべに とまる',
    svg: `<rect x="40" y="30" width="200" height="140" style="fill:#efe9dc;stroke:${C.gray}"/><rect x="40" y="30" width="110" height="140" style="fill:#e0d8c6"/>${T(95, 100, 'ぬれた', 'tx-s')}${T(95, 120, 'しっくい', 'tx-s')}
      ${brush(150, 130, -20, C.red)}${adult(280, 60, 0.7)}${cap('かわく まえに ぬる', 192)}`,
  };
  F['enh-fresco-hard'] = {
    alt: 'フレスコは しっくいが かわく まえに いそいで かかないと いけない。あとで なおすのも むずかしい',
    svg: `<circle cx="80" cy="90" r="44" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><path d="M80 90V60M80 90L104 100" style="stroke:${INK};stroke-width:4;stroke-linecap:round"/>${T(80, 160, 'いそいで', 'tx-s')}
      <rect x="170" y="50" width="110" height="90" style="fill:#efe9dc;stroke:${C.gray}"/><path d="M190 70L260 120M260 70L190 120" style="stroke:${C.red};stroke-width:3"/>${T(226, 160, 'なおしにくい', 'tx-s')}
      ${cap('いそがしい かきかた')}`,
  };
  F['enh-1400s'] = {
    alt: '1400ねんだい、フランドルで あぶらえのぐの わざが まとまった',
    svg: `${yearTag(80, 34, '1400ねんだい')}<rect x="150" y="30" width="130" height="140" style="fill:#7a5236;stroke:#4a3220;stroke-width:4"/><rect x="160" y="40" width="110" height="120" style="fill:#3a4a3a"/><circle cx="215" cy="90" r="24" style="fill:${C.skin}"/><path d="M180 160Q215 110 250 160Z" style="fill:#8a2a2a"/>
      ${chip(80, 110, 'あぶら', '#e2c06a', 32)}${cap('フランドルの あぶらえ', 196)}`,
  };
  F['enh-1835'] = {
    alt: '1790ねんだいの イギリスで すいさい えのぐ。1835ねんに グリセリンで とけやすく',
    svg: `${yearTag(70, 34, '1790ねんだい')}${yearTag(240, 34, '1835')}${A('M130 34H190')}
      <rect x="40" y="80" width="120" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray}"/>${[0, 1, 2, 3].map(i => `<rect x="${50 + i * 27}" y="96" width="20" height="16" rx="2" style="fill:${[C.red, YE, C.blue, C.green][i]}"/>`).join('')}
      ${brush(240, 160, -15, C.blue)}${drop(270, 110, 1.4)}${cap('ぬれた ふでで とける')}`,
  };
  F['enh-bladder'] = {
    alt: 'チューブの まえ、あぶらえのぐは ブタの ぼうこうに つめて ひもで しばり、びょうで あなを あけた。もちあるくと やぶれやすい',
    svg: `<ellipse cx="100" cy="104" rx="56" ry="44" style="fill:#e8c9a8;stroke:#b98d6a;stroke-width:2"/><path d="M76 62Q100 50 124 62" style="stroke:${C.brown};stroke-width:5;fill:none"/>
      <path d="M150 100L180 96" style="stroke:${C.gray};stroke-width:3"/><circle cx="184" cy="96" r="5" style="fill:${C.gray}"/><path d="M152 112q10 6 4 16" style="stroke:#7a8a3a;stroke-width:6;fill:none;stroke-linecap:round"/>
      ${ng(260, 100, 16)}${T(260, 140, 'やぶれる', 'tx-s')}${cap('ふくろに いれて いた')}`,
  };
  F['enh-1841'] = {
    alt: '1841ねん、ジョン・ランドが スズの つぶせる チューブを かんがえた。しぼると つぶれて くうきが はいらない',
    svg: `${yearTag(60, 34, '1841')}${tube(30, 80, 1.1, C.red)}${A('M180 96H200')}
      <g transform="translate(200 84) scale(1)"><path d="M0 10L8 6H40Q50 0 60 6H86Q96 6 100 12V20Q96 26 86 26H60Q50 32 40 26H8L0 22Z" style="fill:${SILVER};stroke:${C.gray};stroke-width:1.5"/></g>
      ${cap('つぶせる チューブ')}`,
  };
  F['enh-outdoor'] = {
    alt: 'チューブの おかげで、そとで その ばで あぶらえを しあげられるように なった',
    svg: `<rect x="0" y="130" width="320" height="70" style="fill:#9cc28a"/>${sun(270, 40, 16)}<path d="M120 70L100 160M120 70L140 160M120 70V170" style="stroke:${C.brown};stroke-width:4"/><rect x="86" y="60" width="70" height="56" style="fill:#ffffff;stroke:${C.gray}"/><path d="M92 104Q120 80 150 104" style="fill:${C.green}"/>
      ${adult(200, 50, 0.85, { shirt: C.blue })}${tube(30, 150, 0.4, C.red)}${cap('そとで かける', 196)}`,
  };
  F['enh-1904'] = {
    alt: '1904ねんに ねじで しめる ふた。20せいきに アクリル えのぐ',
    svg: `${yearTag(80, 34, '1904')}${tube(20, 80, 1, C.blue)}<path d="M128 86l4 4M128 94l4 4M128 102l4 4" style="stroke:${INK};stroke-width:2"/>
      ${yearTag(240, 34, '1900ねんだい')}${chip(240, 104, 'アクリル', '#e6eef2', 36, 'tx-s')}${cap('ねじぶたと アクリル')}`,
  };
  F['enh-table'] = {
    alt: 'えのぐの れきし。おおむかし つちの こな、1400ねんだい あぶらえ、1835ねん すいさい、1841ねん チューブ、1900ねんだい アクリル',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, 'おおむかし', 'つちの こな'], [100, '1400ねんだい', 'あぶらえ'], [165, '1835', 'すいさい'], [228, '1841', 'チューブ'], [286, '1900ねんだい', 'アクリル']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, '#e2c06a', C.blue, C.gray, C.green][i]}"/>${T(x, i % 2 ? 66 : 82, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの えのぐに')}`,
  };
  F['enh-look'] = {
    alt: 'えのぐの チューブと はみがきこの チューブを ならべて、かたちを くらべる',
    svg: `${tube(20, 60, 1, C.red)}${T(80, 120, 'えのぐ', 'tx-s')}<g transform="translate(160 50) scale(1.2)">${tube(0, 0, 1, '#ffffff', { cap: C.blue })}</g>${T(226, 120, 'はみがきこ', 'tx-s')}
      ${cap('かたちを くらべよう')}`,
  };

  // ---------- ことば（enw-） ----------
  F['paint-words'] = {
    alt: '「えのぐ」の「ぐ」は つかう もの、どうぐや ざいりょうの こと',
    svg: `${T(160, 90, 'え ＋ の ＋ ぐ', 'tx-b')}${tube(110, 116, 0.8, C.red)}${cap('「ぐ」は つかう もの')}`,
  };
  F['enw-gu'] = {
    alt: '「ぐ」は かぐ・こうぐ・しんぐの どうぐ、りょうりの「ぐ」も おなじ ことば',
    svg: `<rect x="30" y="70" width="70" height="60" style="fill:#c89b6a;stroke:#8a6440"/><rect x="40" y="80" width="50" height="16" style="fill:#e8c9a0"/>${T(64, 160, 'かぐ', 'tx-s')}
      <path d="M130 130V80Q130 70 140 70H170Q180 70 180 80V130Z" style="fill:#ffffff;stroke:${C.gray}"/><path d="M132 96H178" style="stroke:${C.gray}"/>${T(155, 160, 'ぶんぼうぐ', 'tx-s')}
      <path d="M220 90H300Q296 134 260 134Q224 134 220 90Z" style="fill:#c9634e"/>${dot(250, 100, 5, '#f0e2b0')}${dot(270, 104, 5, C.green)}${T(260, 160, 'おわんの ぐ', 'tx-s')}
      ${cap('つかう ものや ざいりょう', 194)}`,
  };
  F['enw-gu-paint'] = {
    alt: 'にほんこくごだいじてんは「ぐ」の いみの ひとつに「がんりょうに しろい つちを くわえた もの」を あげる',
    svg: `${pile(80, 130, C.blue, 34)}${T(130, 110, '＋', 'tx-b')}${pile(180, 130, '#f2efe6', 34)}<path d="M146 130Q180 92 214 130" style="fill:none;stroke:${C.gray}"/>${T(180, 156, 'しろい つち', 'tx-s')}
      ${A('M224 110H250')}${pile(280, 130, '#8fb0dc', 26)}${T(280, 156, 'ぐ', 'tx-b')}
      ${cap('これも「ぐ」と よんだ', 194)}`,
  };
  F['enw-gu-kanji'] = {
    alt: '「具」の じは、りょうての うえに かなえと いう うつわを ささげもつ すがた',
    svg: `${big(90, 130, '具', 96)}<path d="M200 70H270V110Q270 124 256 124H214Q200 124 200 110Z" style="fill:${C.gray}"/><path d="M210 124V140M260 124V140" style="stroke:${C.gray};stroke-width:5"/>
      <path d="M190 150Q200 168 220 160M280 150Q270 168 250 160" style="stroke:${C.skinD};stroke-width:8;fill:none;stroke-linecap:round"/>${T(236, 60, 'かなえ', 'tx-s')}
      ${cap('りょうてで うつわを もつ', 194)}`,
  };
  F['enw-1275'] = {
    alt: '1275ねんの「みょうごき」に「えのぐ」と いう ことばが でて くる',
    svg: `${yearTag(70, 34, '1275')}<rect x="120" y="40" width="100" height="130" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${200 - i * 20} 56V150" style="stroke:${C.brown};stroke-width:2"/>`).join('')}
      ${T(270, 100, 'えのぐ', 'tx-b')}${A('M246 100H222')}${cap('ふるい ほんにも ある', 192)}`,
  };
  F['enw-paint'] = {
    alt: 'えいごの ペイントは ラテンごの ピンゲレ「いろを ぬる、しるしを つける」から',
    svg: `${T(70, 80, 'ピンゲレ', 'tx-b')}${A('M126 74H170')}${T(240, 80, 'ペイント', 'tx-b')}${brush(150, 170, -60, C.red)}<path d="M180 150Q220 130 260 150" style="stroke:${C.red};stroke-width:8;fill:none;stroke-linecap:round"/>
      ${cap('いろを ぬる', 196)}`,
  };
  F['enw-palette'] = {
    alt: 'パレットは もとは「ちいさな シャベル」と いう いみ。おやゆびを とおす あなが ある',
    svg: `<path d="M40 60H100L120 80V130Q120 140 110 140H50Q40 140 40 130Z" style="fill:${C.gray}"/><rect x="74" y="20" width="12" height="42" style="fill:${C.brown}"/>${T(80, 170, 'シャベル', 'tx-s')}
      ${palette(160, 50, 0.95)}${T(226, 170, 'パレット', 'tx-s')}`,
  };
  F['enw-gouache'] = {
    alt: 'ガッシュは イタリアごの「しぶき、みずたまり」から',
    svg: `<ellipse cx="100" cy="130" rx="70" ry="18" style="fill:${C.water}"/>${drop(70, 80, 1.6)}${drop(110, 66, 1.3)}${drop(140, 90, 1.5)}${T(100, 170, 'みずたまり', 'tx-s')}
      ${A('M180 110H210')}${tube(214, 92, 0.8, '#f0a0b0')}${T(262, 150, 'ガッシュ', 'tx-s')}`,
  };
  F['enw-colors'] = {
    alt: 'いろの なまえにも ひみつ。ウルトラマリンは「うみの むこう」、クレヨンの「はだいろ」は「うすだいだい」に',
    svg: `<rect x="20" y="66" width="140" height="50" rx="25" style="fill:${LAPIS}"/>${T(90, 97, 'ウルトラマリン', 'tx-w')}<rect x="180" y="66" width="124" height="50" rx="25" style="fill:#f6cfa6"/>${T(242, 97, 'うすだいだい', 'tx')}
      ${cap('いろの なまえの ひみつ')}`,
  };
  F['enw-look'] = {
    alt: 'いえの なかで「ぐ」が つく ものを さがす。かぐ、ぶんぼうぐ、あまぐ',
    svg: `${chip(60, 80, 'かぐ', C.pale, 32)}${chip(160, 80, 'ぶんぼうぐ', C.waterL, 40, 'tx-s')}${chip(260, 80, 'あまぐ', C.pink, 32)}${look(160, 150, 16)}`,
  };
})();
