// たまご（3）: あかい たまごと しろい たまご、きみの いろ（trivia/egg-colors.md）。
// しゅるい → みみたぶ → あおい たまご → いろの もと → さいごの 5じかん → うちがわは しろい → としで うすく
// → えさの いろ → キサントフィル → こめの ひょう → こめと きみ → カラーファン → えいようは おなじ → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, panel, arrow, f1, egg, bird, cracked, cross, check } = window.AHA_EGG;
  const { eggH, L, tag, bowl } = window.AHA_EGG2;
  const BR = { shell: '#c98f5e', shellD: '#9a6a40', hen: '#b97a4a', blue: '#a9cfd0', blueD: '#6f9ea0' };
  const brownBird = (x, y, s, o) => bird(x, y, s, o).split(C.hen).join(BR.hen).split(C.henD).join('#8a5a34');
  const bEgg = (cx, cy, r, fill = BR.shell) => `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r * 0.78)}" ry="${r}" style="fill:${fill};stroke:${BR.shellD};stroke-width:1.4"/>`;
  const wEgg = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r * 0.78)}" ry="${r}" style="fill:#fbfaf6;stroke:#bdb6a4;stroke-width:1.4"/>`;
  const yolkDish = (cx, cy, col, r = 20) => `<ellipse cx="${cx}" cy="${cy + 4}" rx="${r * 2}" ry="${r * 1.2}" style="fill:#f4f1e8;stroke:#d8d1bc;stroke-width:1.2"/><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${col};stroke:#b98a2a;stroke-width:1"/>`;
  const fanCol = n => ['#fbf3c6', '#f9ec9e', '#f7e27a', '#f5d65c', '#f3c94a', '#f1bc3d', '#f0ae33', '#ee9f2c', '#ec9027', '#e98223', '#e6741f', '#e2661c', '#de5a1a', '#d94f18', '#d34616', '#cc3e14'][Math.max(0, Math.min(15, Math.round(n) - 1))];
  window.AHA_EGG3 = { brownBird, bEgg, wEgg, yolkDish, fanCol, BR };

  F['egg-colors'] = {
    alt: 'しろい たまご（しろだま）と、ちゃいろい たまご（あかだま）。きみの いろも こい ものと うすい ものが ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${wEgg(60, 76, 34)}${bEgg(140, 76, 34)}
      ${T(60, 132, 'しろだま', 'tx-s')}${T(140, 132, 'あかだま', 'tx-s')}
      ${yolkDish(244, 60, fanCol(13), 18)}${yolkDish(244, 134, fanCol(4), 18)}
      ${T(244, 30, 'こい きみ', 'tx-s')}${T(244, 178, 'うすい きみ', 'tx-s')}
      ${T(100, 172, 'なにで きまる？', 'tx')}`,
  };

  F['ec-breed'] = {
    alt: 'から の いろは ニワトリの しゅるいで きまる。はねが しろい ニワトリは しろだま、ちゃいろや くろっぽい ニワトリは あかだまを うむ ことが おおい',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${bird(70, 74, 1.2)}${wEgg(130, 112, 16)}
      ${brownBird(214, 74, 1.2)}${bEgg(274, 112, 16)}
      ${T(90, 160, 'はねが しろい', 'tx-s')}${T(234, 160, 'はねが ちゃいろ', 'tx-s')}
      ${T(90, 178, '→ しろだま', 'tx-s')}${T(234, 178, '→ あかだま', 'tx-s')}`,
  };

  F['ec-earlobe'] = {
    alt: 'ニワトリの みみたぶを みると、どの いろの たまごを うむかの ヒントに なる。しろっぽい みみたぶの ニワトリは しろい たまごが おおい。でも きまりでは ない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <g transform="translate(90 90) scale(2.4)"><circle cx="0" cy="0" r="16" style="fill:${C.hen};stroke:${C.henD};stroke-width:0.8"/><path d="M-6 -15Q-3 -24 0 -16Q3 -25 6 -16Q10 -22 11 -13Z" style="fill:${C.comb}"/><path d="M14 -3L22 0L14 3Z" style="fill:${C.beak}"/><circle cx="6" cy="-4" r="1.6" style="fill:#3a3a36"/><path d="M14 6Q16 14 12 15Q10 10 12 6Z" style="fill:${C.comb}"/><ellipse cx="-4" cy="5" rx="4" ry="3.2" style="fill:#ffffff;stroke:#bdb6a4;stroke-width:0.6"/></g>
      <circle cx="80" cy="102" r="16" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>
      ${tag(70, 116, 46, 160, 'みみたぶ', 'middle')}
      ${wEgg(216, 80, 22)}${T(216, 124, 'しろい ことが おおい', 'tx-s')}
      ${T(230, 160, 'きまりでは ない', 'tx')}`,
  };

  F['ec-blue'] = {
    alt: 'あおや あおみどりの たまごを うむ アラウカナなどの しゅるいも いる。いろの もとは ビリベルジンと いう べつの しきそ',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${wEgg(60, 80, 30)}${bEgg(160, 80, 30)}${bEgg(260, 80, 30, BR.blue).split(BR.shellD).join(BR.blueD)}
      ${T(60, 134, 'しろ', 'tx-s')}${T(160, 134, 'ちゃいろ', 'tx-s')}${T(260, 134, 'あお', 'tx-s')}
      ${T(260, 160, 'ビリベルジン', 'tx-s')}${T(160, 160, 'プロトポルフィリン', 'tx-s')}`,
  };

  F['ec-pigment'] = {
    alt: 'あかだまの いろは、からだの なかで つくられる ちゃいろの しきそ「プロトポルフィリン」が から に はいった もの。から を つくる ところで つくられると かんがえられて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M40 60c40-30 90 10 120 0s80-20 110 10c20 20 10 60-30 70s-150 10-190-10c-30-16-30-50-10-70Z" style="fill:#f6e3dc;stroke:#c99a8a;stroke-width:1.4"/>
      ${bEgg(200, 96, 30, '#e7c9a6')}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${110 + i * 12}" cy="${80 + (i % 2) * 18}" r="5" style="fill:#9a6a40"/>`).join('')}
      ${arrow(160, 90, 176, 92, '#9a6a40', 2)}
      ${T(130, 132, 'ちゃいろの しきそ', 'tx-s')}
      ${T(160, 176, 'から を つくる ところ', 'tx')}`,
  };

  F['ec-last-hours'] = {
    alt: 'から づくりは 20じかん いじょう。ちゃいろの しきその はんぶんから 4ぶんの 3くらいは、うまれる まえの さいごの 5じかんで ぬられる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <rect x="20" y="70" width="280" height="24" rx="6" style="fill:#efe7d6;stroke:#a9a28f"/>
      <rect x="230" y="70" width="70" height="24" rx="6" style="fill:#b97a4a"/>
      ${T(125, 87, 'から を つくる 20じかん いじょう', 'tx-k')}
      ${T(265, 87, '5じかん', 'tx-w')}
      ${[0, 1, 2, 3].map(i => wEgg(40 + i * 60, 140, 14).replace('#fbfaf6', ['#fbfaf6', '#f7efe4', '#efdcc4', BR.shell][i])).join('')}
      ${T(265, 54, 'さいご', 'tx-s')}${T(40, 54, 'はじめ', 'tx-s')}
      ${T(160, 180, 'さいごに いろを ぬる', 'tx')}`,
  };

  F['ec-inside-white'] = {
    alt: 'しきその おおくは から の いちばん そとがわと クチクラに あつまる。だから あかだまを わると、から の うちがわは しろい ことが おおい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M40 120c0-40 30-70 70-70s70 30 70 70l-14-10-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12Z" style="fill:${BR.shell};stroke:${BR.shellD};stroke-width:1.4"/>
      <path d="M50 118c2-34 28-58 60-58s58 24 60 58l-4-4-14 10-14-12-14 12-14-12-14 12-14-12-14 12Z" style="fill:#fbfaf6"/>
      ${T(110, 150, 'うちがわは しろい', 'tx-s')}
      <rect x="210" y="56" width="90" height="70" rx="4" style="fill:#fbfaf6;stroke:#bdb6a4"/>
      <rect x="210" y="56" width="90" height="12" style="fill:${BR.shell}"/>
      <rect x="210" y="52" width="90" height="4" style="fill:#9a6a40"/>
      ${T(255, 46, 'いろは そとだけ', 'tx-s')}
      ${T(255, 146, 'から の きりくち', 'tx-s')}
      ${T(160, 186, 'しろい から に いろが のる', 'tx')}`,
  };

  F['ec-age-pale'] = {
    alt: 'あかだまの いろは、ふつう ニワトリが としを とるほど うすく なる。おおきくて いろの うすい たまごを うむ ことも ある',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${brownBird(60, 60, 0.8)}${brownBird(250, 60, 0.9)}
      ${bEgg(60, 122, 18, '#b97a4a')}${bEgg(160, 122, 20, '#cf9f74')}${bEgg(250, 122, 22, '#e2c3a2')}
      ${arrow(90, 122, 128, 122, '#5b5a52', 2)}${arrow(190, 122, 218, 122, '#5b5a52', 2)}
      ${T(60, 166, 'わかい', 'tx-s')}${T(250, 166, 'としを とると うすい', 'tx-s')}`,
  };

  F['ec-yolk-feed'] = {
    alt: 'きみの いろは ニワトリが たべる えさで きまる。トウモロコシや きいろい くさが おおいと こく、こめや マイロが おおいと うすく、パプリカで あかく なる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <g transform="translate(56 54)"><path d="M-8 22c-6-14-4-36 8-44 12 8 14 30 8 44Z" style="fill:#f0b429;stroke:#b98a2a"/><path d="M-8 22c4-12 8-14 16 0" style="fill:#2e8a63"/></g>
      <g transform="translate(160 54)">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${-14 + (i % 3) * 14}" cy="${-8 + Math.floor(i / 3) * 14}" rx="5" ry="3" style="fill:#fbf8ee;stroke:#bdb6a4"/>`).join('')}</g>
      <g transform="translate(264 54)"><path d="M-12 -10c8-10 20-8 22 4 2 16-8 26-16 26-10 0-14-18-6-30Z" style="fill:#c9634e;stroke:#8f3e2e"/><path d="M-2 -16v-8" style="stroke:#2e8a63;stroke-width:3"/></g>
      ${T(56, 96, 'トウモロコシ', 'tx-s')}${T(160, 96, 'こめ', 'tx-s')}${T(264, 96, 'パプリカ', 'tx-s')}
      ${[56, 160, 264].map(x => arrow(x, 104, x, 120, '#5b5a52', 2)).join('')}
      ${yolkDish(56, 146, fanCol(10), 16)}${yolkDish(160, 146, fanCol(4), 16)}${yolkDish(264, 146, fanCol(14), 16)}
      ${T(56, 190, 'きいろ', 'tx-s')}${T(160, 190, 'うすい', 'tx-s')}${T(264, 190, 'あかっぽい', 'tx-s')}`,
  };

  F['ec-xanthophyll'] = {
    alt: 'えさに ふくまれる あぶらに とける きいろい しきそ（キサントフィル）が きみに うつる。たりないと きみが うすく なる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <path d="M30 120h80l-10 26H40Z" style="fill:#d8c9a6;stroke:#9a8a64"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${44 + i * 10}" cy="${112 - (i % 2) * 6}" r="5" style="fill:${i % 2 ? '#f0b429' : '#d8b46a'}"/>`).join('')}
      ${T(70, 168, 'えさ', 'tx-s')}
      ${[0, 1, 2].map(i => `<circle cx="${130 + i * 22}" cy="${96 - i * 6}" r="5" style="fill:#f0b429"/>`).join('')}
      ${arrow(130, 110, 196, 96, '#c98f2a', 2.4)}
      ${T(150, 60, 'きいろい しきそ', 'tx-s')}
      ${yolkDish(254, 96, fanCol(11), 24)}
      ${T(254, 150, 'きみに うつる', 'tx-s')}`,
  };

  const rows = [[0, 9.2], [35, 7.2], [50, 5.3], [61.5, 3.5]];
  F['ec-rice-table'] = {
    alt: 'えさの トウモロコシを こめに かえる りょうを ふやすほど、きみの いろの ばんごうが さがる。0パーセントで 9.2、35で 7.2、50で 5.3、ぜんぶ（61.5）で 3.5',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${rows.map(([p, v], i) => `${yolkDish(46 + i * 76, 74, fanCol(v), 18)}${T(46 + i * 76, 124, v, 'tx-b')}${T(46 + i * 76, 150, p === 61.5 ? 'ぜんぶ' : p, 'tx-s')}`).join('')}
      ${T(160, 30, 'こめに かえた りょう（パーセント）→', 'tx-s')}
      ${T(160, 186, 'きみの いろの ばんごう', 'tx')}`,
  };

  F['ec-rice-yolk'] = {
    alt: 'こめに かえて きみが うすく なっても、たまごを うむ わりあいは ほとんど かわらず、えいようも おおきくは かわらない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${yolkDish(70, 70, fanCol(9), 20)}${yolkDish(250, 70, fanCol(3.5), 20)}
      ${T(70, 30, 'トウモロコシ', 'tx-s')}${T(250, 30, 'こめ', 'tx-s')}
      ${arrow(124, 70, 196, 70, '#5b5a52', 2.4)}
      ${T(160, 128, 'うむ わりあい', 'tx-s')}${T(160, 148, 'ほとんど おなじ', 'tx')}
      ${check(80, 150, 9)}${check(240, 150, 9)}
      ${T(160, 176, 'いろだけが かわる', 'tx-s')}`,
  };

  F['ec-color-fan'] = {
    alt: 'きみの いろは「カラーファン」と いう いろの みほんで はかる。1956ねんは 12いろ、1965ねんに 15いろ、2016ねんに もっと こい 16ばんが ふえた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${Array.from({ length: 16 }, (_, i) => { const a = -150 + i * 8; return `<g transform="translate(110 168) rotate(${a + 90})"><rect x="-7" y="-116" width="14" height="98" rx="4" style="fill:${fanCol(i + 1)};stroke:#9a8a64;stroke-width:0.6"/></g>`; }).join('')}
      <circle cx="110" cy="168" r="6" style="fill:#5b5a52"/>
      ${T(232, 60, '1956ねん 12いろ', 'tx-s', 'start')}
      ${T(232, 84, '1965ねん 15いろ', 'tx-s', 'start')}
      ${T(232, 108, '2016ねん 16ばん', 'tx-s', 'start')}
      ${T(232, 140, 'ふつうは', 'tx-s', 'start')}${T(232, 158, '10〜13', 'tx', 'start')}`,
  };

  F['ec-no-nutrition'] = {
    alt: 'から の いろも きみの いろも、たまごの えいようとは かんけいが ない',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${wEgg(46, 70, 24)}${T(90, 76, '＝', 'tx-b')}${bEgg(134, 70, 24)}
      ${yolkDish(200, 70, fanCol(4), 14)}${T(242, 76, '＝', 'tx-b')}${yolkDish(280, 70, fanCol(13), 14)}
      ${T(160, 140, 'えいようは かわらない', 'tx')}`,
  };

  F['ec-look-shell'] = {
    alt: 'うりばで しろだまと あかだまの パックを くらべる。あかだまは いろに むらが あるか。おとなが わったら、から の うちがわは しろいか ちゃいろか よそうして みる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M20 100h130l-6 30H26z" style="fill:#e6edf0;stroke:#a9b8bf"/>
      ${[0, 1, 2, 3, 4].map(i => bEgg(34 + i * 26, 94, 12, ['#c98f5e', '#d6a072', '#b97a4a', '#d9aa80', '#c3885a'][i])).join('')}
      ${T(85, 154, 'いろの むらは？', 'tx-s')}
      <path d="M190 120c0-30 20-50 46-50s46 20 46 50l-10-8-10 10-10-10-10 10-8-10-10 10-10-10-10 10Z" style="fill:${BR.shell};stroke:${BR.shellD}"/>
      <path d="M198 118c2-24 18-40 38-40s36 16 38 40" style="fill:#e9e4da"/>
      ${T(236, 106, '？', 'tx-b')}
      ${T(236, 154, 'うちがわの いろは？', 'tx-s')}
      ${T(160, 188, 'わるのは おとな', 'tx-s')}`,
  };

  F['ec-look-yolk'] = {
    alt: '「こい きみ」「おこめで そだてた」などと かいた たまごが あれば、いえの たまごと きみの いろを くらべる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <rect x="24" y="40" width="110" height="60" rx="5" style="fill:#e6edf0;stroke:#a9b8bf"/><rect x="34" y="50" width="90" height="20" rx="3" style="fill:#fbfaf6;stroke:#bdb6a4"/>${T(79, 64, 'おこめで', 'tx-k')}
      <rect x="186" y="40" width="110" height="60" rx="5" style="fill:#e6edf0;stroke:#a9b8bf"/><rect x="196" y="50" width="90" height="20" rx="3" style="fill:#fbfaf6;stroke:#bdb6a4"/>${T(241, 64, 'いえの たまご', 'tx-k')}
      ${yolkDish(79, 130, fanCol(4), 14)}${yolkDish(241, 130, fanCol(11), 14)}
      ${T(160, 136, '？', 'tx-b')}`,
  };
})();
