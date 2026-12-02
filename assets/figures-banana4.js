// バナナ（4）: れきし（trivia/banana-history.md）。クックしっち → やせいの そせん → アフリカ → 1516ねん → ベイカー → ひやして はこぶ → にっぽんへ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const B = window.AHA_BANANA || {};
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = B.C || { peel: '#e9c84a', peelD: '#b8952e', seed: '#3a3328', stem: '#7fb48f', stemD: '#4f8a63', leaf: '#2e8a63', leafL: '#9cc9a6', corm: '#b0835a', cormD: '#7d5a3a', soil: '#e6d3b3', soilD: '#c9a77e', paper: '#faf6ec', sky: '#eef5f7' };
  const none = () => '';
  const slice = B.slice || none, fruit = B.fruit || none, plant = B.plant || none, ground = B.ground || none, sucker = B.sucker || none, eye = B.eye || none, arrow = B.arrow || none, cross = B.cross || none;
  const panel = B.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const f1 = n => (+n).toFixed(1);
  const sea = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:#cde2e8"/>`;
  const land = d => `<path d="${d}" style="fill:#c9dcae;stroke:#8fae6e;stroke-width:1.2"/>`;
  const sail = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0h60l-10 12h-40z" style="fill:#b0835a;stroke:#7d5a3a;stroke-width:1.2"/><path d="M0 0V-44" style="stroke:#7d5a3a;stroke-width:2"/><path d="M2 -42q22 18 0 38z" style="fill:#f4f1e6;stroke:#9b9a92;stroke-width:1"/><path d="M-2 -38q-18 16 0 32z" style="fill:#f4f1e6;stroke:#9b9a92;stroke-width:1"/></g>`;
  const basket = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 0h32l-4 22h-24z" style="fill:#d9b98c;stroke:#9a7b52;stroke-width:1.2"/><path d="M-14 7h28M-13 14h26" style="stroke:#9a7b52;stroke-width:1"/>${fruit(-12, -2, 26, -20, { green: true })}</g>`;
  const person = (x, g, s = 1, c = '#6a98bd') => `<g transform="translate(${x} ${g}) scale(${s})"><circle cx="0" cy="-34" r="6" style="fill:#f2d2b6;stroke:#9b7d63;stroke-width:1"/><path d="M-6 -27h12l2 15h-3l-1 12h-3l-1 -9l-1 9h-3l-1 -12h-3z" style="fill:${c};stroke:#5b5a52;stroke-width:1"/></g>`;
  const yen = (x, y, s) => `<circle cx="${x}" cy="${y}" r="16" style="fill:#e5b844;stroke:#b8952e;stroke-width:1.4"/>${T(x, y + 5, s, 'tx-k')}`;

  F['banana-history'] = TL([
    { y: '7000ねんまえ', t: 'ニューギニアで バナナの はたけ', c: 'green' },
    { y: '2500ねんまえ', t: 'アフリカの カメルーンにも', c: 'green' },
    { y: '1516', t: 'カナリアしょとうから カリブかいへ', c: 'yellow' },
    { y: '1870', t: 'ベイカーが ジャマイカから はこぶ', c: 'yellow' },
    { y: '1899', t: 'ユナイテッド・フルーツが できる', c: 'yellow' },
    { y: '1903', t: 'たいわんから こうべへ 7かご', c: 'red' },
    { y: '1950ねんだい', t: 'キャベンディッシュに いれかわる', c: 'yellow' },
    { y: '1963', t: 'にっぽんで ゆにゅうが じゆうに', c: 'red' },
  ], 'バナナの れきしの ねんぴょう。7000ねん まえの ニューギニアの はたけから、1963ねんの にっぽんの ゆにゅう じゆうか まで');

  F['bnh-kuk'] = {
    alt: 'ニューギニアの こうちの クックしっち。6950から 6440ねん まえの はたけの あなの つちから、バナナの なかまの プラント・オパールが たくさん でた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.sky, 0.7)}
      <path d="M10 90l50 -50l40 36l50 -56l60 60l40 -30l60 40v0z" style="fill:#c9dcae;stroke:#8fae6e;stroke-width:1.2"/>
      ${ground(90, 6, 314, 100)}
      ${plant(70, 90, 46, { w: 10, corm: false, leafLen: 26 })}${plant(116, 90, 40, { w: 9, corm: false, leafLen: 24 })}
      <path d="M180 90h60v50h-60z" style="fill:#c9a77e"/><path d="M180 90v50h60v-50" style="fill:none;stroke:#7d5a3a;stroke-width:1.4"/>
      ${[[194, 110], [210, 124], [226, 106], [202, 132], [230, 128]].map(([x, y]) => `<path d="M${x} ${y}l4 -6l4 6l-4 4z" style="fill:#f4f7f8;stroke:#6a98bd;stroke-width:1"/>`).join('')}
      ${T(210, 162, 'プラント・オパール', 'tx-s')}
      ${T(160, 186, '6950〜6440ねん まえの はたけの あと', 'tx-s')}
      ${T(90, 130, 'ニューギニアの こうち', 'tx-s')}`,
  };

  F['bnh-ancestors'] = {
    alt: 'やせいの ムサ・アクミナータと ムサ・バルビシアーナ。たねが ぎっしりの みから、ひとは たねの ない みを えらんで、きゅうがで ふやした',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${slice(60, 60, 34, { wild: true })}${T(60, 112, 'アクミナータ', 'tx-s')}${T(60, 126, '（エー）', 'tx-s')}
      ${slice(170, 60, 34, { wild: true })}${T(170, 112, 'バルビシアーナ', 'tx-s')}${T(170, 126, '（ビー）', 'tx-s')}
      ${arrow(100, 134, 232, 158, '#5b5a52')}${arrow(206, 134, 240, 144, '#5b5a52')}
      ${slice(266, 160, 28, { dots: true })}${T(266, 50, 'たべる', 'tx')}${T(266, 68, 'バナナ', 'tx')}
      ${T(110, 186, 'たねの ない みを えらぶ', 'tx-s')}`,
  };

  F['bnh-africa'] = {
    alt: 'アフリカの カメルーンの ンカンいせきの ごみあなから、やく 2500ねん まえの バナナの プラント・オパール。ひがしアフリカに いつ きたかは まだ わからない',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.sky, 0.7)}
      ${land('M90 30q50 -10 90 6q30 20 26 60q-10 40 -40 70q-20 20 -34 0q-10 -30 -30 -50q-30 -10 -34 -40q0 -30 22 -46z')}
      <circle cx="140" cy="110" r="7" style="fill:#c9634e"/>${T(16, 24, 'カメルーン 2500ねん まえ', 'tx-s', 'start')}<path d="M60 30L136 104" style="stroke:#c9634e;stroke-width:1.4"/>
      <circle cx="200" cy="110" r="10" style="fill:none;stroke:#8f83bf;stroke-width:2;stroke-dasharray:3 3"/>${T(220, 104, 'ひがしは？', 'tx-s', 'start')}${T(220, 120, 'まだ わからない', 'tx-s', 'start')}
      ${T(160, 190, 'もっと しょうこが ほしいと けんきゅうしゃ', 'tx-s')}`,
  };

  F['bnh-1516'] = {
    alt: '1516ねん、ドミニコかいの しゅうどうし ベルランガが、グラン・カナリアとうから サント・ドミンゴへ バナナを はこんだ と オビエドが かいた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.7)}
      ${sea(10, 14, 300, 140)}
      <circle cx="270" cy="70" r="8" style="fill:#c9dcae;stroke:#8fae6e;stroke-width:1.2"/>${T(270, 96, 'カナリア', 'tx-s')}
      ${land('M30 100q20 -10 50 -4q10 10 -10 16q-20 6 -40 -12z')}${T(56, 132, 'サント・ドミンゴ', 'tx-s')}
      <path d="M262 74Q170 40 84 98" style="fill:none;stroke:#c9634e;stroke-width:2.4;stroke-dasharray:6 4"/>
      ${sail(170, 70, 0.7)}
      ${T(160, 178, '1516ねん ベルランガが はこぶ', 'tx')}`,
  };

  F['bnh-legend'] = {
    alt: 'いいつたえと きろくの くらべ。「フランスじんの しんぷが ハイチへ」と かく かいせつも あるが、とうじの きろくでは スペインの しゅうどうし ベルランガが サント・ドミンゴへ',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <rect x="14" y="20" width="140" height="120" rx="8" style="fill:#f0e2b0"/>
      ${T(84, 44, 'にっぽんの かいせつ', 'tx-k')}${T(84, 76, 'フランスじんの', 'tx-k')}${T(84, 94, 'しんぷ → ハイチ', 'tx-k')}
      <rect x="166" y="20" width="140" height="120" rx="8" style="fill:#cde2e8"/>
      ${T(236, 44, 'とうじの きろく', 'tx-k')}${T(236, 76, 'スペインの', 'tx-k')}${T(236, 94, 'ベルランガ', 'tx-k')}${T(236, 112, '→ サント・ドミンゴ', 'tx-k')}
      ${T(160, 166, 'きろくに ある なまえで くらべる', 'tx-s')}`,
  };

  F['bnh-baker'] = {
    alt: '1870ねん、ほかけぶねの せんちょう ベイカーが ジャマイカで バナナを 160ふさ かい、じゅくす まえに ジャージーシティで 1ふさ 2ドルで うった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.7)}
      ${sea(10, 110, 300, 40)}
      ${land('M14 110q20 -30 60 -24q10 14 0 24z')}${T(46, 168, 'ジャマイカ', 'tx-s')}
      ${land('M250 110q20 -50 60 -60v60z')}${T(276, 168, 'ジャージーシティ', 'tx-s')}
      ${sail(160, 110, 0.9)}${[0, 1, 2].map(i => fruit(140 + i * 12, 106, 16, -70, { green: true })).join('')}
      ${arrow(200, 90, 240, 90, '#5b5a52')}
      ${T(160, 40, '160ふさ', 'tx-b')}${T(160, 182, '1ふさ 2ドル', 'tx')}`,
  };

  F['bnh-coldchain'] = {
    alt: 'ボストン・フルーツは ひやして とって おく そうこを つなげて、おおきな きぼで ひやして はこぶ しくみを つくった。じゅくす まえの みどりの まま はこぶ',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${[0, 1, 2].map(i => `<rect x="${20 + i * 104}" y="50" width="70" height="56" rx="4" style="fill:#e8f1f4;stroke:#6a98bd;stroke-width:1.6"/><path d="M${30 + i * 104} 60l8 8m0 -8l-8 8M${34 + i * 104} 58v12M${28 + i * 104} 64h12" style="stroke:#6a98bd;stroke-width:1.4"/>${fruit(46 + i * 104, 92, 34, -6, { green: true })}${i < 2 ? arrow(94 + i * 104, 78, 120 + i * 104, 78, '#6a98bd') : ''}`).join('')}
      ${T(160, 136, 'ひやす そうこを つなげる', 'tx')}${T(160, 156, 'みどりの まま とおくへ', 'tx-s')}`,
  };

  F['bnh-unitedfruit'] = {
    alt: '1899ねん、ボストン・フルーツと ほかの いくつかの かいしゃが あわさって ユナイテッド・フルーツに なった。しゃちょうは プレストン',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      <rect x="12" y="30" width="112" height="40" rx="6" style="fill:#f0e2b0"/>${T(68, 55, 'ボストン・フルーツ', 'tx-k')}
      ${[0, 1, 2].map(i => `<rect x="${24 + i * 32}" y="90" width="26" height="26" rx="4" style="fill:#e3aab2"/>`).join('')}${T(68, 136, 'ほかの かいしゃ', 'tx-s')}
      ${arrow(124, 74, 176, 74, '#5b5a52', 2.6)}
      <rect x="184" y="40" width="120" height="64" rx="8" style="fill:#2e8a63"/>${T(244, 68, 'ユナイテッド', 'tx-w')}${T(244, 88, 'フルーツ', 'tx-w')}
      ${T(244, 128, '1899ねん', 'tx')}${T(244, 148, 'しゃちょう プレストン', 'tx-s')}`,
  };

  F['bnh-grosmichel'] = {
    alt: '20せいきの はじめは グロスミッチェルが ちゅうしん。つちの なかの カビの びょうきに よわく、1950ねんだいの おわりに キャベンディッシュに いれかわった',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${fruit(20, 60, 110, 0)}${T(76, 104, 'グロスミッチェル', 'tx')}
      ${ground(124, 14, 150, 30)}${[[40, 136], [70, 142], [100, 134], [124, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:#8f83bf"/>`).join('')}${T(82, 170, 'つちの なかの カビ', 'tx-s')}
      ${arrow(156, 70, 190, 70, '#5b5a52', 2.4)}
      ${fruit(198, 60, 100, 0)}${T(244, 104, 'キャベンディッシュ', 'tx-s')}${T(244, 124, '1950ねんだいの おわり', 'tx-s')}`,
  };

  F['bnh-people'] = TL([
    { y: '7000ねんまえ', t: 'ニューギニアの ひとびと', t2: 'はたけで そだてる', c: 'green' },
    { y: '1516', t: 'ベルランガ', t2: 'カナリアから カリブかいへ', c: 'yellow' },
    { y: '1870', t: 'ベイカー', t2: 'ジャマイカから ふねで うりに', c: 'yellow' },
    { y: '1885・1899', t: 'プレストン', t2: 'ひやして はこぶ かいしゃ', c: 'yellow' },
    { y: '1903', t: 'こうしゅんまるの せんいん', t2: 'たいわんから こうべへ', c: 'red' },
  ], 'すこしずつ いまの バナナに した ひとたち。ニューギニアの ひとびと、ベルランガ、ベイカー、プレストン、こうしゅんまるの せんいん');

  F['bnh-bashofu'] = {
    alt: 'にっぽんには ちかい なかまの バショウが あった。みは たべられない。おきなわでは イトバショウの かわの せんいで ばしょうふを おる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${ground(130, 14, 150, 30)}${plant(80, 130, 80, { w: 14, corm: false, leafLen: 44 })}
      ${T(80, 176, 'バショウ', 'tx')}
      ${arrow(156, 80, 186, 80, '#5b5a52')}
      <rect x="196" y="40" width="100" height="90" rx="4" style="fill:#efe3c2;stroke:#b0835a;stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${206 + i * 16} 44V126" style="stroke:#c9b48a;stroke-width:1"/><path d="M200 ${52 + i * 14}H292" style="stroke:#c9b48a;stroke-width:1"/>`).join('')}
      ${T(246, 152, 'ばしょうふ', 'tx')}${T(246, 170, 'かわの せんいで おる', 'tx-s')}`,
  };

  F['bnh-1860'] = {
    alt: '1860ねんに アメリカへ わたった ひとの にっき「こうべいにちろく」に「バナナと いう、わが くにの ばしょうの みなり」',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      <rect x="40" y="20" width="110" height="130" rx="4" style="fill:#f4ecd6;stroke:#b0835a;stroke-width:1.4"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${130 - i * 22} 34V136" style="stroke:#9b9a92;stroke-width:3;stroke-dasharray:8 5"/>`).join('')}
      ${T(214, 50, 'バナナと いうは', 'tx')}${T(214, 74, 'わが くにの', 'tx')}${T(214, 98, 'ばしょうの み', 'tx')}
      ${T(214, 140, '1860ねん こうべいにちろく', 'tx-s')}`,
  };

  F['bnh-1903'] = {
    alt: '1903ねん 4がつ 10にち、たいわんの キールンこうから こうべこうへ、7かごの バナナ。1かご 10.8キログラム。こうしゅんまるの せんいんが はこんだ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.sky, 0.7)}
      ${sea(10, 14, 300, 140)}
      ${land('M40 120q10 -40 24 -50q10 20 4 54z')}${T(54, 146, 'キールン', 'tx-s')}
      ${land('M230 60q30 -30 70 -36v40q-30 10 -60 10z')}${T(270, 92, 'こうべ', 'tx-s')}
      <path d="M70 96Q150 60 236 66" style="fill:none;stroke:#c9634e;stroke-width:2.4;stroke-dasharray:6 4"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => basket(100 + (i % 4) * 36, 108 + Math.floor(i / 4) * 30)).join('')}
      ${T(160, 182, '1903ねん 7かご（1かご 10.8kg）', 'tx')}`,
  };

  F['bnh-tatakiuri'] = {
    alt: 'もじこうの さんばしどおりで、はこぶ あいだに じゅくした バナナを ろてんの しょうにんが はやく うりさばいた。バナナの たたきうりの はじまり',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <rect x="90" y="96" width="140" height="18" rx="3" style="fill:#b0835a"/><path d="M100 114v40M220 114v40" style="stroke:#7d5a3a;stroke-width:4"/>
      ${[0, 1, 2].map(i => `${fruit(110 + i * 36, 92, 32, -10)}`).join('')}
      ${person(160, 90, 1.2, '#c9634e')}
      <path d="M176 44l20 -10M178 52l22 0" style="stroke:#c9634e;stroke-width:2.4;stroke-linecap:round"/>
      ${person(50, 170, 1)}${person(270, 170, 1)}${person(250, 176, 0.9, '#8f83bf')}
      ${T(160, 182, 'もじこう さんばしどおり', 'tx-s')}`,
  };

  F['bnh-luxury'] = {
    alt: 'めいじ・たいしょうの ころ バナナは たかねの はな。しょうわ30ねんごろも 1ふさ 250えん ほど、2010ねんの おかねで 7500えん ほど',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <rect x="30" y="100" width="100" height="10" rx="4" style="fill:#f4f7f8;stroke:#9b9a92;stroke-width:1.2"/>
      ${fruit(46, 96, 60, -10)}${fruit(52, 92, 60, -16)}
      ${T(80, 140, 'しょうわ30ねんごろ', 'tx-s')}${T(80, 158, '1ふさ 250えん', 'tx')}
      ${arrow(150, 100, 180, 100, '#5b5a52')}
      ${yen(214, 80, '7500')}${T(250, 84, 'えん', 'tx', 'start')}
      ${T(240, 140, '2010ねんの おかねで', 'tx-s')}${T(240, 158, '7500えん ほど', 'tx')}
      ${T(160, 30, 'たかねの はな', 'tx-b')}`,
  };

  F['bnh-japan-timeline'] = TL([
    { y: '1903', t: 'たいわんから はじめて', c: 'red' },
    { y: '1908', t: 'もじで おおきな ゆにゅう', c: 'red' },
    { y: 'たいしょう', t: 'もじで たたきうりが はじまる', c: 'orange' },
    { y: '1963', t: 'ゆにゅうが じゆうに', c: 'yellow' },
    { y: '1970', t: 'エクアドルが 1い', c: 'yellow' },
    { y: '1973〜', t: 'フィリピンが ずっと 1い', c: 'green' },
  ], 'にっぽんの バナナの ねんぴょう。1903ねん たいわんから、1963ねん ゆにゅう じゆうか、1970ねん エクアドル、1973ねんから フィリピンが 1い');

  F['bnh-look-origin'] = {
    alt: 'みせの バナナの ふくろや ねふだで、どこの くにから きたかを みる。フィリピン、エクアドル、メキシコ',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${['フィリピン', 'エクアドル', 'メキシコ'].map((n, i) => `<rect x="${16 + i * 100}" y="40" width="88" height="74" rx="6" style="fill:#e8f1f4;stroke:#9fb4be;stroke-width:1.2"/>${fruit(26 + i * 100, 70, 60, -6)}<rect x="${22 + i * 100}" y="88" width="76" height="20" rx="3" style="fill:#fff;stroke:#c9634e;stroke-width:1.2"/>${T(60 + i * 100, 103, n, 'tx-s')}`).join('')}
      ${eye(160, 22)}${T(160, 150, 'どこの くにから きた？', 'tx')}`,
  };

  F['bnh-look-monument'] = {
    alt: 'もじこうえきの ちかくに ある「バナナの たたきうり はっしょうの ち」の きねんひ。いったら ひの もじを よんで みる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.sky, 0.7)}
      <path d="M10 150H310" style="stroke:#9b9a92;stroke-width:3"/>
      <rect x="120" y="50" width="80" height="100" rx="6" style="fill:#c9c3b3;stroke:#7d776a;stroke-width:1.6"/>
      ${T(160, 80, 'バナナの', 'tx-k')}${T(160, 100, 'たたきうり', 'tx-k')}${T(160, 120, 'はっしょうの ち', 'tx-k')}
      ${person(250, 150, 1.1)}${eye(250, 40)}
      ${T(160, 172, 'もじこうえきの ちかく', 'tx-s')}`,
  };
})();
