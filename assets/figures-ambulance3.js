// きゅうきゅうしゃ（3）: きまり。しろい くるま、あかい ランプ、サイレン、まわりの くるまの ゆずりかた。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const AMB = window.AHA_AMB || {}, B = window.AHA_AMB2 || {};
  const amb = AMB.amb || (() => ''), kid = AMB.kid || (() => ''), adult = AMB.adult || (() => '');
  const ear = AMB.ear || (() => '');
  const box = B.box || (() => ''), hosp = B.hosp || (() => ''), station = B.station || (() => ''), fire = B.fire || (() => ''), car = B.car || (() => '');
  const ROAD = '#d9d6cc';
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="11" style="fill:none;stroke:#2e8a63;stroke-width:3"/>`;
  const ng = (x, y) => `<path d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18" style="stroke:#c9634e;stroke-width:3;stroke-linecap:round"/>`;
  // うえから みた くるま。(x, y) は まんなか。rot は どちらむき（0 で うえむき）
  const top = (x, y, cls = 'blue', rot = 0, w = 20, h = 34) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect class="${cls}" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5"/><rect class="ln thin" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5"/><rect class="glass" x="${-w / 2 + 3}" y="${-h / 2 + 5}" width="${w - 6}" height="7" rx="2"/></g>`;
  const topAmb = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect class="white" x="-12" y="-22" width="24" height="44" rx="5"/><rect class="ln thin" x="-12" y="-22" width="24" height="44" rx="5"/><rect class="red" x="-6" y="-6" width="12" height="7" rx="2"/><rect class="glass" x="-9" y="-18" width="18" height="7" rx="2"/></g>`;
  // じゅうじの こうさてん（うえから）
  const cross = () => `<rect x="0" y="70" width="320" height="70" style="fill:${ROAD}"/><rect x="125" y="0" width="70" height="200" style="fill:${ROAD}"/><path class="ln thin s-soft" d="M0 105H120M200 105H320M160 0V65M160 145V200" style="stroke-dasharray:8 6"/><path class="ln thin" d="M125 70V0M195 70V0M125 140V200M195 140V200M0 70H125M195 70H320M0 140H125M195 140H320"/>`;

  F['ambulance-rules'] = {
    alt: 'きゅうきゅうしゃは しろ、しょうぼうしゃは しゅいろ。どちらも やねに あかい ランプ',
    svg: `
      ${amb(86, 150, 0.95)}${fire(236, 150, 0.95, -1)}
      ${T(86, 184, 'しろ', 'tx')}${T(236, 184, 'しゅいろ', 'tx')}
      ${T(160, 40, 'いろは きまり', 'tx-b')}`,
  };

  F['amb-r-kinds'] = {
    alt: 'きゅうようじどうしゃは、しちょうそんの しょうぼうの ほかに、びょういんなどの くるまも ある',
    svg: `
      ${station(80, 120, 0.7)}${amb(80, 176, 0.55)}
      ${hosp(240, 120, 0.75)}${amb(240, 176, 0.55)}
      ${T(80, 196, 'しょうぼう', 'tx-s')}${T(240, 196, 'びょういん など', 'tx-s')}
      ${T(160, 26, 'どちらも きゅうきゅうしゃ', 'tx')}`,
  };

  F['amb-r-both'] = {
    alt: 'サイレンを ならし、かつ あかい ランプを つける。ふたつ そろって はじめて きんきゅうじどうしゃ',
    svg: `
      ${amb(160, 160, 1.1)}
      ${[0, 1, 2].map(i => `<path class="ln s-red" d="M${150 - i * 12} ${68 - i * 8}l-10 -8M${178 + i * 12} ${68 - i * 8}l10 -8"/>`).join('')}
      ${box(16, 20, 92, 34, 'あかい ランプ', 'white', 'tx-k')}${box(212, 20, 92, 34, 'サイレン', 'white', 'tx-k')}
      ${T(160, 34, '＋', 'tx-b')}
      ${T(160, 192, 'ふたつ そろって', 'tx')}`,
  };

  F['amb-r-color'] = {
    alt: 'くにの こくじで、しょうぼうじどうしゃは しゅいろ、その ほかの きんきゅうじどうしゃは しろと きまって いる',
    svg: `
      <rect class="red" x="30" y="40" width="110" height="70" rx="8"/><rect class="ln thin" x="30" y="40" width="110" height="70" rx="8"/>
      ${T(85, 80, 'しゅいろ', 'tx-w')}
      <rect class="white" x="180" y="40" width="110" height="70" rx="8"/><rect class="ln thin" x="180" y="40" width="110" height="70" rx="8"/>
      ${T(235, 80, 'しろ', 'tx')}
      ${T(85, 136, 'しょうぼうしゃ', 'tx')}${T(235, 136, 'その ほか', 'tx')}
      ${T(235, 156, '（きゅうきゅうしゃ など）', 'tx-s')}
      ${T(160, 190, 'くるまの だいぶぶんが その いろ', 'tx-s')}`,
  };

  F['amb-r-300'] = {
    alt: 'あかい ランプは、まえ 300メートルから ついて いるのが わかる あかるさ',
    svg: `
      ${amb(50, 150, 0.6)}
      ${car(280, 150, 0.7, -1, 'blue')}
      <path d="M58 104L250 60V150Z" style="fill:#c9634e;opacity:.15"/>
      <path class="ln thin s-soft" d="M50 172v8M270 172v8M50 176H270"/>
      ${T(160, 194, '300メートル', 'tx')}
      ${T(160, 40, 'ここから みえる', 'tx-s')}`,
  };

  F['amb-r-20m'] = {
    alt: 'サイレンの おおきさは、くるまの まえ 20メートルで 90デシベル いじょう 120デシベル いか',
    svg: `
      ${amb(60, 140, 0.7)}
      ${[1, 2, 3, 4].map(i => `<path d="M${104 + i * 22} ${90 - i * 8}q12 ${i * 8 + 10} 0 ${i * 16 + 20}" style="fill:none;stroke:#8f83bf;stroke-width:2.4;stroke-linecap:round"/>`).join('')}
      ${ear(270, 100, 1.4)}
      <path class="ln thin s-soft" d="M100 160v8M268 160v8M100 164H268"/>
      ${T(184, 184, '20メートル', 'tx')}
      ${T(270, 52, '90〜120', 'tx')}${T(270, 70, 'デシベル', 'tx-s')}`,
  };

  F['amb-r-right'] = {
    alt: 'おいこしなど やむを えない ときは、どうろの みぎがわに はみだして とおれる',
    svg: `
      <rect x="20" y="40" width="280" height="120" style="fill:${ROAD}"/>
      <path class="ln thin" d="M20 100H300" style="stroke-dasharray:12 8"/>
      ${T(300, 32, 'ひだりがわ', 'tx-s', 'end')}${T(300, 180, 'みぎがわ', 'tx-s', 'end')}
      ${top(180, 70, 'blue', 90)}
      ${topAmb(80, 70, 90)}
      <path class="ln s-red" d="M100 70C140 70 140 128 190 128H250" style="stroke-width:2.5;stroke-dasharray:6 5"/>
      ${T(40, 112, 'すすむ むき →', 'tx-s', 'start')}
      ${T(160, 196, 'はみだして おいこせる', 'tx')}`,
  };

  F['amb-r-redlight'] = {
    alt: 'あかしんごうでも とまらなくて よい。ただし ほかの くるまに ちゅういして じょこう（すぐ とまれる はやさ）',
    svg: `
      <rect class="coal" x="236" y="20" width="34" height="80" rx="6"/>
      <circle class="red" cx="253" cy="38" r="9"/><circle class="gray" cx="253" cy="60" r="9"/><circle class="gray" cx="253" cy="82" r="9"/>
      <path class="ln" d="M253 100v40"/>
      ${amb(120, 170, 0.9)}
      ${T(120, 40, 'あかでも すすめる', 'tx')}
      ${T(120, 62, 'でも ゆっくり', 'tx-b')}
      ${T(160, 196, 'まわりに きを つけて', 'tx-s')}`,
  };

  F['amb-r-speed'] = {
    alt: 'きゅうきゅうしゃの はやさの うえの きまりは、いっぱんの どうろで じそく 80キロ、こうそくどうろで じそく 100キロ',
    svg: `
      ${[[90, '80', 'いっぱんの どうろ'], [230, '100', 'こうそくどうろ']].map(([x, n, l]) => `
        <circle class="white" cx="${x}" cy="90" r="46"/><circle cx="${x}" cy="90" r="46" style="fill:none;stroke:#c9634e;stroke-width:8"/>
        ${T(x, 100, n, 'tx-b')}${T(x, 160, l, 'tx')}`).join('')}
      ${T(160, 190, 'じそく ○キロまで', 'tx-s')}`,
  };

  F['amb-r-crosswalk'] = {
    alt: 'おうだんほどうで ひとが わたって いたら、きゅうきゅうしゃも てまえで とまる きまりは のこって いる',
    svg: `
      <rect x="0" y="60" width="320" height="100" style="fill:${ROAD}"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect class="white" x="196" y="${66 + i * 19}" width="40" height="11"/>`).join('')}
      ${topAmb(130, 84, 90)}
      <path class="ln s-red" d="M182 70V150" style="stroke-width:3"/>
      ${kid(216, 108, 0.9, 'yellow')}
      ${T(160, 40, 'ひとが いたら とまる', 'tx')}
      ${T(160, 186, 'きゅうきゅうしゃも おなじ', 'tx-s')}`,
  };

  F['amb-r-yield-cross'] = {
    alt: 'こうさてんの ちかくでは、くるまは こうさてんを さけて、みちの ひだりに よって いちじ ていし する',
    svg: `
      ${cross()}
      ${top(137, 166, 'blue', 0)}
      ${topAmb(168, 178, 0)}
      ${top(240, 122, 'green', -90)}
      ${ok(137, 140)}
      ${T(250, 180, 'てまえで ひだりに', 'tx-s')}
      ${T(250, 196, 'よって とまる', 'tx-s')}
      ${T(60, 40, 'こうさてんの なかでは', 'tx-s')}${T(60, 56, 'とまらない', 'tx-s')}`,
  };

  F['amb-r-yield-road'] = {
    alt: 'こうさてんの ない みちでは、くるまは みちの ひだりに よって きゅうきゅうしゃに みちを ゆずる',
    svg: `
      <rect x="0" y="50" width="320" height="100" style="fill:${ROAD}"/>
      <path class="ln thin" d="M0 100H320" style="stroke-dasharray:12 8"/>
      ${top(210, 64, 'blue', 90)}
      ${topAmb(90, 82, 90)}
      ${A('M246 84V60')}
      ${T(160, 32, 'ひだりに よって ゆずる', 'tx')}
      ${T(210, 130, 'ひだりに よる', 'tx-s')}
      ${T(40, 130, 'すすむ むき →', 'tx-s', 'start')}`,
  };

  F['amb-r-bike'] = {
    alt: 'じてんしゃも しゃりょう。こうさてんでは こうさてんを さけて ひだりに よって とまる',
    svg: `
      <rect x="0" y="120" width="320" height="50" style="fill:${ROAD}"/>
      <g transform="translate(110 160)">
        <circle cx="-22" cy="-14" r="14" style="fill:none;stroke:#33322e;stroke-width:3"/><circle cx="22" cy="-14" r="14" style="fill:none;stroke:#33322e;stroke-width:3"/>
        <path class="ln" d="M-22 -14L-4 -38h22L22 -14M-4 -38l8 24M18 -46v8"/>
      </g>
      ${adult(106, 130, 0.9, 'green')}
      ${T(110, 60, 'じてんしゃも', 'tx-b')}
      ${T(220, 100, 'とまって まつ', 'tx')}
      ${T(160, 192, 'しゃりょうの なかま', 'tx-s')}`,
  };

  F['amb-r-hear'] = {
    alt: 'まどを しめたり おんがくを きいて いると、サイレンが きこえなくても、きゅうきゅうしゃが ちかづいて いる ことが ある',
    svg: `
      ${car(200, 150, 1.4, 1, 'blue')}
      ${T(214, 82, '♪', 'tx-b')}
      ${amb(60, 150, 0.6)}
      ${[1, 2].map(i => `<path d="M${88 + i * 14} ${96 - i * 6}q8 ${i * 6 + 8} 0 ${i * 12 + 16}" style="fill:none;stroke:#8f83bf;stroke-width:2;opacity:.5"/>`).join('')}
      ${T(160, 30, 'きこえなくても くる', 'tx')}
      ${T(160, 192, 'まどを しめて いると', 'tx-s')}`,
  };

  F['amb-r-nosilent'] = {
    alt: 'サイレンを とめると きんきゅうじどうしゃの じょうけんに あてはまらなくなり、あかしんごうで すすむ などの とくれいが つかえない',
    svg: `
      ${amb(90, 150, 0.95, 1, false)}
      ${ng(90, 50)}
      ${T(90, 30, 'サイレン なし', 'tx-s')}
      ${box(190, 50, 110, 40, 'とくれい', 'pale')}
      ${ng(245, 110)}
      ${T(245, 150, 'つかえない', 'tx')}
      ${T(160, 192, 'だから けして こられない', 'tx-s')}`,
  };

  F['amb-r-night'] = {
    alt: 'よるは サイレンの おとを ひくく したり、すこしずつ ちいさく して とめる くふうを する まちが ある',
    svg: `
      <rect class="coal" x="10" y="10" width="300" height="110" rx="8"/>
      <circle class="yellow" cx="270" cy="40" r="14"/>
      ${[0, 1, 2].map(i => `<rect class="gray" x="${30 + i * 70}" y="${60 + i * 6}" width="50" height="${60 - i * 6}"/>`).join('')}
      ${[28, 22, 16, 10, 5].map((h, i) => `<rect class="purple" x="${60 + i * 44}" y="${170 - h}" width="24" height="${h}" rx="3"/>`).join('')}
      ${T(160, 194, 'すこしずつ ちいさく', 'tx-s')}
      ${T(40, 140, 'よる', 'tx', 'start')}`,
  };

  F['amb-r-mic'] = {
    alt: 'ふだんは ピーポー、こんだ こうさてんでは ウーを つかう ことも。まがる ときは マイクで しらせる',
    svg: `
      ${box(14, 30, 112, 40, 'ふだん ピーポー', 'white', 'tx-k')}
      ${box(134, 30, 172, 40, 'こんだ こうさてん ウー', 'white', 'tx-k')}
      ${amb(110, 170, 0.85)}
      ${box(190, 110, 110, 40, 'みぎに まがります', 'yellow', 'tx-k')}
      <path class="ln thin" d="M190 130L150 120"/>
      ${T(245, 172, 'マイク', 'tx-s')}`,
  };

  F['amb-r-look'] = {
    alt: 'サイレンが きこえたら ほどうの おくで とまり、まわりの くるまが こうさてんの てまえで ひだりに よって とまるか みる',
    svg: `
      ${cross()}
      ${top(137, 166, 'blue', 0)}
      ${topAmb(168, 178, 0)}
      ${kid(40, 190, 1, 'yellow')}${adult(64, 190, 0.8, 'green')}
      <path class="ln thin s-soft dash" d="M56 160L170 170"/>
      ${T(270, 40, 'どこで とまる？', 'tx')}
      ${T(60, 30, 'ほどうの おく', 'tx-s')}`,
  };

  F['amb-r-look-color'] = {
    alt: 'しょうぼうしょの まえで、しょうぼうしゃの しゅいろと きゅうきゅうしゃの しろを くらべ、やねの あかい ランプを みる',
    svg: `
      ${station(160, 170, 1.4)}
      ${fire(110, 170, 0.5)}${amb(210, 170, 0.5)}
      ${T(160, 30, 'いろと ランプを くらべる', 'tx')}
      ${T(160, 196, 'ほどうから みる', 'tx-s')}`,
  };
})();
