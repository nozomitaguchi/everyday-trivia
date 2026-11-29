// おさら (6): ことば（脚の「皿」・盤と皿）・作り方の跡をくらべる.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, side, top, card } = window.AHA_PLH;
  // a big kanji in a card, with the lower part (the 皿 foot) highlighted
  const K = (x, y, ch, w = 66, hl = true) => `
    ${card(x, y, w, 84, 'white')}
    ${hl ? `<rect class="orange" x="${x + 6}" y="${y + 50}" width="${w - 12}" height="24" rx="4" opacity=".45"/>` : ''}
    <text class="tx-b" x="${x + w / 2}" y="${y + 66}" text-anchor="middle" style="font-size:46px">${ch}</text>`;

  F['pl-wd-ashi'] = {
    alt: '「皿」はかんじのあし（したのぶぶん）にもなる。盆、益、盛、監のしたの「皿」',
    box: '0 0 320 170',
    svg: `
      ${['盆', '益', '盛', '監'].map((c, i) => K(12 + i * 76, 20, c)).join('')}
      ${T(160, 134, 'したの いろの ところが「さら」', 'tx')}
      ${T(160, 156, 'じてんでは「さらぶ」に はいる', 'tx-s')}`,
  };
  F['pl-wd-ban'] = {
    alt: 'むかしはたべものをのせるうつわに「盤」のじもつかった。ちゅうせいから「皿」とかくことがふえ、えどじだいまでに「皿」にかわった',
    box: '0 0 320 170',
    svg: `
      ${K(16, 30, '盤', 70, false)}${T(51, 136, 'むかし', 'tx-s')}
      ${A('M92 72h22')}
      ${card(120, 30, 80, 84, 'white')}
      <text class="tx" x="146" y="82" text-anchor="middle" style="font-size:26px">盤</text>
      <text class="tx-b" x="178" y="90" text-anchor="middle" style="font-size:38px">皿</text>
      ${T(160, 136, 'ちゅうせい', 'tx-s')}
      ${A('M206 72h22')}
      ${K(234, 30, '皿', 70, false)}${T(269, 136, 'えどじだい', 'tx-s')}
      ${T(160, 162, '「皿」と かく ほうが だんだん ふえた', 'tx-s')}`,
  };
  F['pl-wd-ban-now'] = {
    alt: 'いま「皿」とかくときは、おもにやきもののおさら。きやきんぞくのおさらには「盤」もつかう',
    box: '0 0 320 170',
    svg: `
      ${side(80, 70, 110)}
      ${T(80, 120, 'やきもの', 'tx-s')}
      <text class="tx-b" x="80" y="156" text-anchor="middle" style="font-size:30px">皿</text>
      <path class="brown" d="M180 62h56l-6 14h-44Z"/><path class="ln thin" d="M180 62h56l-6 14h-44Z"/>
      <path class="gray" d="M246 62h56l-6 14h-44Z"/><path class="ln thin" d="M246 62h56l-6 14h-44Z"/>
      ${T(208, 100, 'き', 'tx-s')}${T(274, 100, 'きんぞく', 'tx-s')}
      ${T(241, 120, 'これにも', 'tx-s')}
      <text class="tx-b" x="241" y="156" text-anchor="middle" style="font-size:30px">盤</text>`,
  };
  F['pl-look-ashi'] = {
    alt: '「おぼん」「もりつけ」「りえき」のじをみつけたら、したに「皿」がかくれていないかみる',
    box: '0 0 320 170',
    svg: `
      ${[['お', '盆'], ['', '盛'], ['利', '益']].map(([a, c], i) => {
        const x = 14 + i * 102;
        return `${card(x, 24, 90, 84, 'white')}
          <rect class="orange" x="${x + (a ? 46 : 22)}" y="76" width="${a ? 38 : 46}" height="22" rx="4" opacity=".45"/>
          ${a ? `<text class="tx-b" x="${x + 24}" y="90" text-anchor="middle" style="font-size:30px">${a}</text>` : ''}
          <text class="tx-b" x="${x + (a ? 65 : 45)}" y="92" text-anchor="middle" style="font-size:${a ? 36 : 46}px">${c}</text>`;
      }).join('')}
      ${T(65, 128, 'おぼん', 'tx-s')}${T(160, 128, 'もりつけ', 'tx-s')}${T(257, 128, 'りえき', 'tx-s')}
      ${T(160, 158, 'したに「さら」が かくれて いるかな', 'tx')}`,
  };
  F['pl-look-gate'] = {
    alt: 'おさらのこうだいのざらざらは、やくときにいたにのせたあと。ペットボトルのそこのまんなかのてんは、とけたじゅしをながしこんだいりぐちのあと',
    box: '0 0 320 190',
    svg: `
      ${T(160, 18, 'そこに のこる つくりかたの あと', 'tx')}
      <circle class="white" cx="80" cy="90" r="56"/><circle class="ln" cx="80" cy="90" r="56"/>
      <circle class="pale" cx="80" cy="90" r="30"/><circle class="white" cx="80" cy="90" r="24"/><circle class="ln thin" cx="80" cy="90" r="30"/><circle class="ln thin" cx="80" cy="90" r="24"/>
      ${T(80, 164, 'おさら：いたに のせた', 'tx-s')}
      ${T(80, 182, 'ところが ざらざら', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => { const a = (i * 72 - 90) * Math.PI / 180; return `<path class="glass" d="M240 90L${240 + Math.cos(a - .32) * 54} ${90 + Math.sin(a - .32) * 54}Q${240 + Math.cos(a) * 62} ${90 + Math.sin(a) * 62} ${240 + Math.cos(a + .32) * 54} ${90 + Math.sin(a + .32) * 54}Z"/>`; }).join('')}
      <circle class="ln thin" cx="240" cy="90" r="56"/>
      <circle class="coal" cx="240" cy="90" r="5"/>
      ${A('M290 140l-44-44')}
      ${T(240, 164, 'ペットボトル：じゅしの', 'tx-s')}
      ${T(240, 182, 'いりぐちの あと', 'tx-s')}`,
  };
})();
