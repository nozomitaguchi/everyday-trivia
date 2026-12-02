// たまご（4）: たまごの れきし（trivia/egg-history.md）。
// ひとたち → タイの ほね → いねと アワ → エジプトの かま → かまの きろく → やよい → ほんちょうしょっかん → なんばんがし
// → らんひゃくちん → めいじ → ひよこの みわけかた → もみがらの はこ → せんご → なまで たべる きまり → いま → ねんぴょう → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, panel, arrow, f1, egg, bird, chick, check, cross, barn, pack } = window.AHA_EGG;
  const { L, tag, bowl } = window.AHA_EGG2;
  const TL = window.AHA_TIMELINE;
  const book = (x, y, w, h, col, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col};stroke:#7a6a50;stroke-width:1.2"/><rect x="${x + 8}" y="${y + 10}" width="${w - 16}" height="${h - 20}" style="fill:#fbf6e8;stroke:#c9bd9b"/>${lines.map((t, i) => T(x + w / 2, y + 30 + i * 18, t, 'tx-k')).join('')}`;
  const person = (x, y, s = 1, col = '#6a98bd', hair = '#3a3a36') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="11" style="fill:#f3d9c0;stroke:#b08a6a"/><path d="M-11 -36c0-10 22-10 22 0c-4-4-18-4-22 0Z" style="fill:${hair}"/><path d="M-14 -20h28l4 34h-36Z" style="fill:${col};stroke:#5b5a52;stroke-width:0.8"/></g>`;
  const castella = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-16" width="60" height="30" rx="2" style="fill:#f5d27a;stroke:#b98a2a"/><rect x="-30" y="-20" width="60" height="6" rx="2" style="fill:#9a5a2a"/></g>`;
  const tamagoyaki = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-14" width="60" height="26" rx="6" style="fill:#f7d35a;stroke:#c99a2a"/>${[-15, 0, 15].map(d => `<path d="M${d} -14v26" style="stroke:#d9a82a;stroke-width:1"/>`).join('')}</g>`;
  window.AHA_EGG4 = { book, person, castella, tamagoyaki };

  F['egg-history'] = {
    alt: 'むかし ニワトリは みて たのしむ とりだった。いまは まいにち たまごを たべる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${bird(100, 80, 1.2, { rooster: true })}
      ${person(28, 124, 0.9, '#b0835a')}
      ${T(80, 160, 'むかし：みる とり', 'tx-s')}
      ${arrow(140, 90, 180, 90, '#5b5a52', 2.6)}
      ${pack(196, 104, 100, 4)}
      ${T(246, 160, 'いま：まいにち たべる', 'tx-s')}`,
  };

  F['eh-people'] = {
    alt: 'たまごの れきしの ひとと ほん。15せいき フォン・ハルフ、1697ねん『ほんちょうしょっかん』、1785ねん『らんひゃくちん』、1925ねん ますい きよしら、1999ねん なまで たべる きまり',
    box: '0 0 320 220',
    svg: `${[['15せいき', 'フォン・ハルフ', 'エジプトの かま'], ['1697', 'ほんちょうしょっかん', 'いちばで うれる'], ['1785', 'きどどう', 'らんひゃくちん'], ['1925', 'ますい きよし ら', 'ひよこの みわけかた'], ['1999', 'こうせいしょう', 'なまで たべる きまり']].map(([y, n, d], i) => `
        ${person(24, 44 + i * 40, 0.6, ['#8f83bf', '#b0835a', '#2e8a63', '#6a98bd', '#e09d62'][i])}
        ${T(44, 26 + i * 40, y, 'tx-s', 'start')}${T(44, 42 + i * 40, n, 'tx-k', 'start')}${T(306, 36 + i * 40, d, 'tx-s', 'end')}`).join('')}`,
  };

  F['eh-thailand'] = {
    alt: 'はっきり かちくの ニワトリと いえる ほねは、タイの いせき バンノンワットの もので、やく 3500ねん まえ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M20 140h280" style="stroke:#b0835a;stroke-width:2"/>
      <rect x="20" y="140" width="280" height="40" style="fill:#e8d6b8"/>
      <path d="M140 160c8-6 18-6 26 0s18 6 26 0" style="fill:none;stroke:#fbfaf6;stroke-width:5;stroke-linecap:round"/>
      ${bird(166, 92, 1.1)}
      ${T(80, 60, 'タイ', 'tx-b')}${T(80, 84, 'バンノンワット', 'tx-s')}
      ${T(250, 60, 'やく 3500ねん まえ', 'tx-s')}
      ${tag(180, 160, 260, 120, 'ほね', 'start')}`,
  };

  F['eh-rice'] = {
    alt: 'はやい じきの ニワトリと、いねや アワの さいばいが はじまった じきが かさなって いる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${40 + i * 22} 120)"><path d="M0 0v-40" style="stroke:#2e8a63;stroke-width:2"/><path d="M0 -40q10 6 8 22" style="fill:none;stroke:#c9a646;stroke-width:4;stroke-linecap:round"/></g>`).join('')}
      ${T(84, 150, 'いね・アワ', 'tx-s')}
      ${T(170, 90, '＋', 'tx-b')}
      ${bird(244, 96, 1)}
      ${T(244, 150, 'ニワトリ', 'tx-s')}
      ${T(160, 36, 'おなじ ころに はじまる', 'tx')}`,
  };

  F['eh-oven'] = {
    alt: 'エジプトには、おやどりの かわりに たまごを あたためる「ふらんの かま」の ながい でんとうが あった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M30 150V80q0-30 40-30h180q40 0 40 30v70Z" style="fill:#d9b48a;stroke:#9a6f45;stroke-width:1.6"/>
      <rect x="54" y="96" width="212" height="40" rx="4" style="fill:#f1e2c6;stroke:#9a6f45"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => egg(72 + i * 25, 116, 9)).join('')}
      ${[100, 160, 220].map(x => `<path d="M${x} 76q5 -8 0 -16" style="fill:none;stroke:${C.red};stroke-width:2" opacity="0.7"/>`).join('')}
      ${T(160, 40, 'おやどりの かわりに あたためる', 'tx-s')}
      ${T(160, 174, 'ふらんの かま（エジプト）', 'tx')}`,
  };

  F['eh-oven-records'] = {
    alt: 'たびびとの きろく。15せいき フォン・ハルフ「3しゅうかんで ひよこに」、1687ねん テヴノー「30まんこ いじょう」、1750ねん レオミュール「ピラミッドより ほこるべき」',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${[['15せいき', 'フォン・ハルフ', '3しゅうかんで ひよこに'], ['1687', 'テヴノー', '30まんこ いじょう'], ['1750', 'レオミュール', 'ピラミッドより すごい']].map(([y, n, d], i) => `
        <rect x="16" y="${22 + i * 54}" width="288" height="44" rx="6" style="fill:#fbf6e8;stroke:#c9bd9b"/>
        ${T(26, 40 + i * 54, y, 'tx-s', 'start')}${T(26, 58 + i * 54, n, 'tx-k', 'start')}${T(296, 52 + i * 54, d, 'tx-s', 'end')}`).join('')}`,
  };

  F['eh-yayoi'] = {
    alt: 'ニワトリは やよいじだいに ちょうせんはんとうから つたわり、はじめは みて たのしむ とりだった。675ねんの みことのりで、たまごを たべる ことも さけられた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${bird(80, 84, 1.3, { rooster: true })}
      ${person(150, 124, 1, '#b0835a')}
      ${T(100, 160, 'やよいじだい：みる とり', 'tx-s')}
      ${egg(254, 80, 22)}${cross(254, 80, 22)}
      ${T(254, 140, '675ねん', 'tx')}${T(254, 160, 'たべるのを さける', 'tx-s')}`,
  };

  F['eh-honcho'] = {
    alt: '1697ねんの『ほんちょうしょっかん』には、ニワトリを かうと あさに ときを つげ、たまごを いちばで うれる、と かいて ある。おなじ としの『のうぎょうぜんしょ』は、こくもつを たくさん たべるので くらしを たてるのは むずかしい、と かいた',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${book(16, 20, 136, 110, '#b0835a', ['ほんちょう', 'しょっかん'])}
      ${book(168, 20, 136, 110, '#2e8a63', ['のうぎょう', 'ぜんしょ'])}
      ${T(84, 150, 'ときを つげる', 'tx-s')}${T(84, 168, 'たまごが うれる', 'tx-s')}
      ${T(236, 150, 'こくもつを たべる', 'tx-s')}${T(236, 168, 'くらしは むずかしい', 'tx-s')}
      ${T(160, 192, 'どちらも 1697ねん', 'tx-s')}`,
  };

  F['eh-nanban'] = {
    alt: 'あづちももやまじだい、ポルトガルとの ぼうえきで たまごを つかう なんばんがしが つたわった。とよとみひでよしも カステラなどを たのしんだ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M20 120h120l-16 26H36Z" style="fill:#9a6f45;stroke:#6a4a2a"/><path d="M80 120V50" style="stroke:#6a4a2a;stroke-width:3"/><path d="M82 54q40 18 0 52Z" style="fill:#fbfaf6;stroke:#bdb6a4"/>
      <path d="M20 150c20-6 40 6 60 0s40-6 60 0" style="fill:none;stroke:${C.blue};stroke-width:2"/>
      ${T(80, 176, 'ポルトガルの ふね', 'tx-s')}
      ${castella(236, 76, 1.2)}${egg(206, 130, 12)}${egg(236, 130, 12)}${egg(266, 130, 12)}
      ${T(236, 40, 'カステラ', 'tx')}
      ${T(236, 168, 'たまごを つかう', 'tx-s')}`,
  };

  F['eh-hyakuchin'] = {
    alt: '1785ねん、たまご りょうりだけの ほん『まんぽう りょうり ひみつばこ』（べつの なまえ らんひゃくちん）が でた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${book(24, 24, 130, 140, '#c9634e', ['らん', 'ひゃくちん', '（1785）'])}
      ${tamagoyaki(234, 50, 1)}
      <circle cx="210" cy="110" r="18" style="fill:#fbfaf6;stroke:#cfc8b4"/><circle cx="210" cy="110" r="8" style="fill:${C.yolk}"/>
      <ellipse cx="262" cy="112" rx="16" ry="20" style="fill:#fbfaf6;stroke:#cfc8b4"/>
      ${T(236, 160, 'たまごだけで 1さつ', 'tx-s')}`,
  };

  F['eh-meiji'] = {
    alt: 'めいじじだいには、しょうばいとして たまごを とる ようけいじょうが あらわれ、たまごは からだに ちからを つける たべものとして ひろまった',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${barn(30, 50, 110, 80)}
      ${bird(56, 132, 0.45)}${bird(114, 132, 0.45)}
      ${T(85, 172, 'ようけいじょう', 'tx-s')}
      ${egg(228, 84, 26)}
      ${[0, 1, 2, 3].map(i => `<path d="M${200 + i * 18} 128l4 -8 4 8" style="fill:none;stroke:${C.red};stroke-width:2"/>`).join('')}
      ${T(228, 152, 'からだに ちから', 'tx-s')}`,
  };

  F['eh-sexing'] = {
    alt: '1925ねん、ますい きよしら 3にんが、ひよこの おしりを みて おすと めすを みわける ほうほうを はっぴょう。いまは せかいじゅうで つかわれて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${chick(70, 84, 2)}
      <circle cx="44" cy="96" r="14" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>
      ${T(70, 150, 'おしりを みる', 'tx-s')}
      ${T(214, 50, '1925ねん', 'tx')}
      <circle cx="214" cy="104" r="34" style="fill:#e4eef4;stroke:#6a98bd"/>
      <path d="M190 86c10 6 26 4 40-4M184 110c16-4 34 0 56 6M196 128c10-4 22-4 34 2" style="fill:none;stroke:#2e8a63;stroke-width:3"/>
      ${T(214, 160, 'せかいじゅうへ', 'tx-s')}`,
  };

  F['eh-momigara'] = {
    alt: 'しょうわの はじめから なかごろまで、たまごは もみがらを しいた はこに いれて おくる、きちょうな たべものだった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M60 70h200v80H60z" style="fill:#d9b48a;stroke:#9a6f45;stroke-width:1.6"/>
      <path d="M68 78h184v64H68z" style="fill:#e8d5a6"/>
      ${Array.from({ length: 50 }, (_, i) => `<ellipse cx="${74 + (i * 37) % 176}" cy="${84 + (i * 13) % 54}" rx="3" ry="1.5" transform="rotate(${(i * 47) % 180} ${74 + (i * 37) % 176} ${84 + (i * 13) % 54})" style="fill:#c9a646"/>`).join('')}
      ${[0, 1, 2, 3].map(i => egg(100 + i * 40, 108, 14)).join('')}
      ${tag(240, 132, 280, 170, 'もみがら', 'end')}
      ${T(160, 46, 'きちょうな おくりもの', 'tx')}`,
  };

  F['eh-postwar'] = {
    alt: 'たまごが いえいえに ひろまったのは だいにじせかいたいせんの あと。1960ねんだいには 1にんが 1ねんに 200こ いじょう たべた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M20 150h280" style="stroke:#8c8a80;stroke-width:1.6"/>
      <rect x="60" y="120" width="60" height="30" style="fill:#e8d5a6;stroke:#9a8a64"/>${T(90, 170, 'せんご すぐ', 'tx-s')}
      <rect x="190" y="50" width="60" height="100" style="fill:${C.yolk};stroke:#b98a2a"/>${T(220, 170, '1960ねんだい', 'tx-s')}
      ${T(220, 40, '200こ いじょう', 'tx')}
      ${T(90, 110, 'すくない', 'tx-s')}
      ${T(160, 24, '1にんが 1ねんに たべる かず', 'tx-s')}`,
  };

  F['eh-raw-rule'] = {
    alt: '1999ねん 11がつから、なまで たべる たまごの パックに、きげん・なまで たべられる こと・きげんを すぎたら かねつして たべる ことを かく きまりが はじまった',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${pack(30, 120, 120, 5)}
      <rect x="176" y="40" width="128" height="120" rx="4" style="fill:#fbfaf6;stroke:#a9b8bf"/>
      ${T(240, 64, 'きげん', 'tx-k')}${T(240, 92, 'なまで たべる', 'tx-k')}${T(240, 120, 'すぎたら', 'tx-k')}${T(240, 140, 'かねつ', 'tx-k')}
      ${arrow(152, 110, 172, 100, '#5b5a52', 2)}
      ${T(90, 60, '1999ねん から', 'tx')}
      ${T(160, 190, 'パックに かく', 'tx-s')}`,
  };

  F['eh-now'] = {
    alt: 'いまの にほんは 1にんが 1ねんに やく 338こ たべ、メキシコに つぐ せかい 2い。ねだんは ながく あんていして いたが、ちかごろ 10こ 150えん ぜんごから 250えん ぜんごに あがった',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M20 110h130" style="stroke:#8c8a80"/>
      <rect x="34" y="34" width="40" height="76" style="fill:#e09d62"/><rect x="92" y="41" width="40" height="69" style="fill:${C.yolk}"/>
      ${T(54, 28, '372', 'tx-s')}${T(112, 35, '338', 'tx-s')}
      ${T(54, 128, 'メキシコ', 'tx-s')}${T(112, 128, 'にほん', 'tx-s')}
      ${T(84, 150, 'せかい 2い', 'tx')}
      <path d="M176 140h124" style="stroke:#8c8a80"/>
      <rect x="190" y="95" width="36" height="45" style="fill:#cfc8b4"/><rect x="250" y="65" width="36" height="75" style="fill:${C.red}"/>
      ${T(208, 88, '150', 'tx-s')}${T(268, 58, '250', 'tx-s')}
      ${T(238, 160, '10こ パック（えん）', 'tx-s')}
      ${T(84, 186, '1にん 1ねんの こすう', 'tx-s')}${T(238, 186, 'ちかごろ あがった', 'tx-s')}`,
  };

  F['eh-timeline'] = TL([
    { y: 'やく3500', t: 'タイで かちくの ニワトリ', t2: '（ねん まえ）', c: 'green' },
    { y: '15せいき', t: 'エジプトの ふらんの かま', c: 'orange' },
    { y: 'やよい', t: 'にほんへ（みる とり）', c: 'gray' },
    { y: '675', t: 'たまごを たべるのを さける', c: 'purple' },
    { y: '1500ねんだい', t: 'なんばんがしで たまご', c: 'yellow' },
    { y: '1785', t: '『らんひゃくちん』', c: 'red' },
    { y: '1925', t: 'ひよこの おすめすの みわけかた', c: 'blue' },
    { y: '1960ねんだい', t: '1ねんに 200こ いじょう', c: 'yellow' },
    { y: '1999', t: 'なまで たべる ための きまり', c: 'green' },
  ], 'たまごの ねんぴょう。やく3500ねんまえ タイ、15せいき エジプトの かま、やよいじだい にほんへ、675ねん たべるのを さける、1500ねんだい なんばんがし、1785ねん らんひゃくちん、1925ねん ひよこの みわけかた、1960ねんだい 200こ、1999ねん なまで たべる きまり');

  F['eh-look-pack'] = {
    alt: 'いえの たまごの パックの ひょうじで、きげんの ひづけ、「なまで たべる」の もじ、きげんを すぎたら かねつする ぶんを さがす',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <rect x="30" y="40" width="200" height="110" rx="5" style="fill:#e6edf0;stroke:#a9b8bf"/>
      <rect x="44" y="54" width="120" height="82" rx="3" style="fill:#fbfaf6;stroke:#bdb6a4"/>
      ${[70, 92, 114].map(y => `<rect x="54" y="${y - 8}" width="100" height="10" rx="2" style="fill:#e3dccb"/>`).join('')}
      <circle cx="226" cy="84" r="34" style="fill:none;stroke:#5b5a52;stroke-width:4"/><path d="M250 108l26 26" style="stroke:#5b5a52;stroke-width:7;stroke-linecap:round"/>
      ${T(160, 176, 'きげん・なまで・かねつ', 'tx-s')}`,
  };

  F['eh-look-castella'] = {
    alt: 'みせで カステラを みつけたら、げんざいりょうの ひょうじで「けいらん（たまご）」が なんばんめに かいて あるか、よそうして から みる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${castella(80, 86, 1.5)}
      ${T(80, 140, 'なんばんがし', 'tx-s')}
      <rect x="170" y="34" width="130" height="104" rx="4" style="fill:#fbfaf6;stroke:#bdb6a4"/>
      ${T(235, 54, 'げんざいりょう', 'tx-k')}
      ${[78, 98, 118].map((y, i) => `<rect x="184" y="${y - 9}" width="${[90, 70, 80][i]}" height="11" rx="2" style="fill:#e3dccb"/>`).join('')}
      ${T(235, 162, 'たまごは なんばんめ？', 'tx-s')}`,
  };
})();
