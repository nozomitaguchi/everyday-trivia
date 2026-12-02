// バナナ（2）: きほん（trivia/banana-basics.md）。おおきな くさ → ベリー → ふさ・て・ゆび → なぜ そる → みどりから きいろ → せかいの バナナ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const B = window.AHA_BANANA || {};
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = B.C || { peel: '#e9c84a', peelD: '#b8952e', pulp: '#fbf1cf', pulpD: '#e8d9a6', seed: '#3a3328', dot: '#5a4a35', stem: '#7fb48f', stemD: '#4f8a63', leaf: '#2e8a63', leafL: '#9cc9a6', corm: '#b0835a', cormD: '#7d5a3a', soil: '#e6d3b3', soilD: '#c9a77e', bud: '#8f83bf', paper: '#faf6ec', sky: '#eef5f7' };
  const none = () => '';
  const slice = B.slice || none, fruit = B.fruit || none, plant = B.plant || none, ground = B.ground || none, sucker = B.sucker || none, eye = B.eye || none;
  const panel = B.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const arrow = B.arrow || none, cross = B.cross || none;
  const f1 = n => (+n).toFixed(1);
  const GREEN = '#a9cf8a', GREEND = '#5f9447';
  // ひとの かげえ（たかさ h）
  const person = (x, g, h = 40) => {
    const s = h / 40;
    return `<g transform="translate(${x} ${g}) scale(${f1(s)})"><circle cx="0" cy="-34" r="6" style="fill:#f2d2b6;stroke:#9b7d63;stroke-width:1"/><path d="M-6 -27h12l2 15h-3l-1 12h-3l-1 -9l-1 9h-3l-1 -12h-3z" style="fill:#6a98bd;stroke:#4b6f8c;stroke-width:1"/></g>`;
  };
  // ふさ：くきが ななめ したへ、て が なんだんも
  const bunch = (x, y, hands = 5, sc = 1, o = {}) => {
    let s = `<path d="M${x} ${y}Q${x + 10 * sc} ${y + 60 * sc} ${x + 4 * sc} ${y + (hands * 20 + 40) * sc}" style="fill:none;stroke:${C.stemD};stroke-width:${f1(4 * sc)};stroke-linecap:round"/>`;
    for (let i = 0; i < hands; i++) {
      const yy = y + (24 + i * 20) * sc, xx = x + 8 * sc - i * 0.6 * sc;
      for (let j = -2; j <= 2; j++) s += fruit(xx + j * 3 * sc, yy, 30 * sc, -100 + j * 16 + (j < 0 ? -40 : 40) * 0.6, { green: o.green });
    }
    s += `<path d="M${x + 4 * sc} ${y + (hands * 20 + 40) * sc}q-7 10 0 20q7 -10 0 -20z" style="fill:${C.bud};stroke:#6f63a0;stroke-width:1"/>`;
    return s;
  };

  F['banana-basics'] = {
    alt: 'バナナの かぶ。きのように みえるけれど おおきな くさ。はなの くきは したへ たれ、みは うえへ そりかえる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.sky, 0.7)}
      ${ground(170, 6, 314, 36)}
      ${plant(120, 170, 110, { w: 22, corm: false, bunch: true, leafLen: 70 })}
      ${person(250, 170, 46)}
      ${T(250, 196, 'ひと', 'tx-s')}
      ${T(120, 196, 'おおきな くさ', 'tx-s')}
      ${T(214, 40, 'みは うえへ そる', 'tx-s')}`,
  };

  F['bnb-herb'] = {
    alt: 'たかさくらべ。ひと、さいばいの バナナは 2から 9メートル、やせいの ムサ・インゲンスは 15メートル。それでも しょくぶつがくでは くさ',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, C.sky, 0.7)}
      ${ground(182, 6, 314, 34)}
      ${[0, 5, 10, 15].map(m => `<path d="M30 ${182 - m * 10}H300" style="stroke:#9fb4be;stroke-width:0.8;stroke-dasharray:3 4"/>${T(26, 186 - m * 10, m + 'm', 'tx-s', 'end')}`).join('')}
      ${person(60, 182, 17)}${T(60, 202, 'ひと', 'tx-s')}
      ${plant(130, 182, 28, { w: 9, corm: false, leafLen: 20 })}${plant(170, 182, 88, { w: 14, corm: false, leafLen: 40 })}
      <path d="M130 196H170" style="stroke:#5b5a52;stroke-width:1.2"/>${T(150, 210, 'たべる バナナ 2〜9m', 'tx-s')}
      ${plant(260, 182, 148, { w: 20, corm: false, leafLen: 44 })}${T(262, 210, 'やせい 15m', 'tx-s')}
      ${T(110, 34, 'これでも「くさ」', 'tx')}`,
  };

  F['bnb-berry'] = {
    alt: 'ぶどう、トマト、バナナを ならべて きった ところ。どれも みの かべが やわらかい かにくに なる「ベリー（えきか）」の なかま',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      <circle cx="60" cy="78" r="30" style="fill:#8f83bf;stroke:#6f63a0;stroke-width:1.6"/><circle cx="60" cy="78" r="22" style="fill:#d9d1ef"/>
      <ellipse cx="54" cy="80" rx="4" ry="3" style="fill:#7d5a3a"/><ellipse cx="66" cy="76" rx="4" ry="3" style="fill:#7d5a3a"/>
      ${T(60, 132, 'ぶどう', 'tx')}
      <circle cx="160" cy="78" r="36" style="fill:#c9634e;stroke:#a24a38;stroke-width:1.6"/><circle cx="160" cy="78" r="28" style="fill:#f0a08f"/>
      ${[0, 1, 2].map(k => { const a = k * 2.09; return `<ellipse cx="${f1(160 + 14 * Math.cos(a))}" cy="${f1(78 + 14 * Math.sin(a))}" rx="7" ry="5" style="fill:#f6e3a6"/>`; }).join('')}
      ${T(160, 132, 'トマト', 'tx')}
      ${slice(260, 78, 36, { dots: true })}
      ${T(260, 132, 'バナナ', 'tx')}
      ${T(160, 156, 'どれも ベリー（えきか）の なかま', 'tx-s')}`,
  };

  F['bnb-bunch-hand-finger'] = {
    alt: 'くきに ついた み ぜんぶが ふさ（バンチ）、1だんが て（ハンド）、1ぽんが ゆび（フィンガー）',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, C.paper, 0.9)}
      ${bunch(80, 14, 6, 1)}
      <path d="M44 30V170" style="stroke:#c9634e;stroke-width:2"/><path d="M40 30H48M40 170H48" style="stroke:#c9634e;stroke-width:2"/>
      ${T(36, 104, 'ふさ', 'tx-s', 'end')}
      <rect x="62" y="74" width="50" height="26" rx="6" style="fill:none;stroke:#2e8a63;stroke-width:2;stroke-dasharray:4 3"/>
      ${arrow(116, 88, 160, 88, '#2e8a63')}
      ${fruit(178, 70, 60, -150 + 180, {})}${fruit(178, 80, 62, 20, {})}${fruit(178, 90, 62, 34, {})}${fruit(178, 100, 60, 48, {})}
      ${T(196, 170, 'て（ハンド）', 'tx')}
      <circle cx="222" cy="118" r="16" style="fill:none;stroke:#e09d62;stroke-width:2;stroke-dasharray:4 3"/>
      ${T(270, 40, 'ゆび', 'tx')}${T(270, 56, '（フィンガー）', 'tx-s')}<path d="M262 62L230 104" style="stroke:#e09d62;stroke-width:1.4"/>
      ${T(200, 196, 'くきに ついた ぜんぶが ふさ（バンチ）', 'tx-s')}`,
  };

  F['bnb-hand-15'] = {
    alt: 'じてんの ことば。ふさは かぼう、ては かだん（かしょう）、ゆびは かし。1つの かだんには 15ほん ほどの かしが つく',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${Array.from({ length: 15 }, (_, i) => fruit(40 + i * 15, 60 + (i % 2) * 22, 50, 70, {})).join('')}
      <path d="M36 54H270" style="stroke:${C.stemD};stroke-width:5;stroke-linecap:round"/>
      ${T(160, 40, '1つの かだん（て）に 15ほん ほど', 'tx')}
      ${[['かぼう', 'ふさ ぜんぶ'], ['かだん・かしょう', 'て（1だん）'], ['かし', 'ゆび（1ぽん）']].map(([a, b], i) => `<rect x="${14 + i * 100}" y="128" width="94" height="40" rx="6" style="fill:#f0e2b0"/>${T(61 + i * 100, 145, a, 'tx-k')}${T(61 + i * 100, 161, b, 'tx-s')}`).join('')}`,
  };

  F['bnb-bunch-weight'] = {
    alt: 'ふつうの ふさは 150から 200ぽんで、35から 50キログラム。ジャイアント・キャベンディッシュは 1ふさに 7から 14だん',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${bunch(70, 12, 7, 0.95)}
      ${T(200, 50, '150〜200ぽん', 'tx-b')}
      ${T(200, 76, 'おもさ 35〜50kg', 'tx')}
      ${T(200, 156, 'おおきな キャベンディッシュ', 'tx-s')}
      ${T(200, 176, '1ふさに 7〜14だん', 'tx')}`,
  };

  F['bnb-peduncle-bend'] = {
    alt: 'はなの くきは にせの みきの まんなかを とおって うえへ のび、てっぺんから でて、おもさで したへ たれる',
    box: '0 0 320 220',
    svg: `${panel(4, 4, 312, 212, C.sky, 0.7)}
      ${ground(186, 6, 314, 30)}
      <path d="M140 186L146 70L174 70L180 186Z" style="fill:${C.stem};stroke:${C.stemD};stroke-width:1.4;opacity:0.55"/>
      <path d="M160 186V62" style="stroke:#c9634e;stroke-width:3;stroke-dasharray:5 4"/>
      ${arrow(160, 120, 160, 70, '#c9634e')}
      <path d="M160 62Q164 30 196 34Q226 40 232 92L234 140" style="fill:none;stroke:${C.stemD};stroke-width:4;stroke-linecap:round"/>
      ${arrow(232, 100, 234, 140, '#5b5a52')}
      <path d="M234 142q-8 12 0 24q8 -12 0 -24z" style="fill:${C.bud};stroke:#6f63a0;stroke-width:1"/>
      ${T(96, 120, 'みきの なかを', 'tx-s')}${T(96, 136, 'うえへ', 'tx-s')}
      ${T(268, 110, 'おもさで', 'tx-s')}${T(268, 126, 'したへ', 'tx-s')}`,
  };

  F['bnb-geotropism'] = {
    alt: 'ふの じゅうりょく くっせい。じゅうりょくは したむき。はなと みは、それと はんたいの うえへ むきを かえる。たおれた くさの くきが おきあがるのと おなじ むき',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${arrow(40, 40, 40, 140, '#6a98bd', 3)}${T(40, 160, 'じゅうりょく', 'tx-s')}
      <path d="M90 120Q120 118 128 70" style="fill:none;stroke:${C.stemD};stroke-width:3"/>${fruit(96, 120, 60, -40, { green: true })}
      ${arrow(140, 110, 150, 60, '#c9634e', 2.6)}
      ${T(120, 160, 'みは うえへ', 'tx-s')}
      <path d="M200 140H300" style="stroke:${C.soilD};stroke-width:3"/>
      <path d="M210 138Q240 136 250 120Q256 100 256 76" style="fill:none;stroke:${C.leaf};stroke-width:3"/>
      <path d="M256 76q-10 -6 -14 -16q10 2 14 16zM256 76q10 -6 14 -16q-10 2 -14 16z" style="fill:${C.leaf}"/>
      ${T(250, 160, 'たおれた くさも', 'tx-s')}${T(250, 176, 'うえへ おきる', 'tx-s')}`,
  };

  F['bnb-two-ways'] = {
    alt: 'くきは したへ たれ、みは うえへ むく。2つの むきが あわさって、1ぽん 1ぽんが ゆみなりに なる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.sky, 0.7)}
      <path d="M150 14Q156 80 152 190" style="fill:none;stroke:${C.stemD};stroke-width:5;stroke-linecap:round"/>
      ${[50, 90, 130].map(y => `<path d="M150 ${y}q-24 6 -34 -16" style="fill:none;stroke:${C.peelD};stroke-width:0"/>${fruit(146, y + 4, 54, -130, { green: true })}${fruit(158, y + 4, 54, -50, { green: true })}`).join('')}
      ${arrow(200, 150, 200, 196, '#5b5a52', 2.6)}${T(244, 180, 'くきは したへ', 'tx-s')}
      ${arrow(240, 70, 240, 26, '#c9634e', 2.6)}${T(270, 60, 'みは うえへ', 'tx-s')}
      ${T(70, 196, 'だから ゆみなり', 'tx')}`,
  };

  F['bnb-harvest-green'] = {
    alt: 'うりものに する バナナは、みどりの うちに とりいれて、とどいた さきで じゅくさせる',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${bunch(54, 20, 4, 0.8, { green: true })}${T(60, 156, 'みどりで とる', 'tx-s')}
      ${arrow(110, 80, 180, 80, '#5b5a52', 2.6)}
      <path d="M190 60h60l14 20h-88z" style="fill:#cde2e8;stroke:#6a98bd;stroke-width:1.2"/><path d="M176 80h104l-10 24h-84z" style="fill:#6a98bd"/>
      ${T(228, 128, 'はこんで', 'tx-s')}
      ${fruit(262, 140, 44, -10)}${T(260, 160, 'ついてから きいろに', 'tx-s')}`,
  };

  F['bnb-starch-sugar'] = {
    alt: 'じゅくして いない バナナは でんぷんが いっぱい。じゅくすと でんぷんが ばらばらに なって とうに かわり、あまく なる',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${fruit(30, 50, 90, 0, { green: true })}
      ${Array.from({ length: 6 }, (_, i) => `<circle cx="${50 + i * 13}" cy="98" r="5" style="fill:#fff;stroke:#9b9a92;stroke-width:1.2"/>`).join('')}
      <path d="M50 98H115" style="stroke:#9b9a92;stroke-width:1.5"/>${T(82, 124, 'でんぷん（くさり）', 'tx-s')}
      ${arrow(140, 80, 186, 80, '#5b5a52', 2.6)}${T(163, 70, 'じゅくす', 'tx-s')}
      ${fruit(200, 50, 90, 0)}
      ${[[214, 96], [232, 108], [250, 94], [268, 110], [286, 98]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" style="fill:#fff;stroke:#e09d62;stroke-width:1.4"/>`).join('')}
      ${T(250, 134, 'とう（ばらばら）', 'tx-s')}${T(250, 152, 'あまい', 'tx')}`,
  };

  F['bnb-chlorophyll'] = {
    alt: 'かわの みどりは クロロフィルの いろ。じゅくすと クロロフィルが こわれて、かわが きいろく なる',
    box: '0 0 320 150',
    svg: `${panel(4, 4, 312, 142, C.paper, 0.9)}
      ${fruit(20, 60, 80, 0, { green: true })}${T(60, 108, 'クロロフィル', 'tx-s')}${T(60, 124, 'みどり', 'tx-s')}
      ${arrow(110, 64, 140, 64, '#5b5a52')}
      <path d="M150 50h20v28h-20z" style="fill:${C.leafL};opacity:0.5"/>${cross(160, 64, 10)}
      ${T(160, 108, 'こわれる', 'tx-s')}
      ${arrow(180, 64, 210, 64, '#5b5a52')}
      ${fruit(220, 60, 80, 0)}${T(260, 108, 'きいろ', 'tx-s')}
      ${T(160, 140, 'かわの いろが かわる', 'tx-s')}`,
  };

  F['bnb-ethylene'] = {
    alt: 'クライマクテリックがたの くだもの。エチレンが ふえると こきゅうが さかんに なり、エチレンが さらに エチレンを よんで、いっきに じゅくす',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${fruit(30, 70, 90, 0, { green: true })}
      ${[[140, 50], [160, 34], [180, 56], [200, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:#e5b844;opacity:0.7"/>${T(x, y + 4, 'エ', 'tx-s')}`).join('')}
      ${T(170, 84, 'エチレン', 'tx-s')}
      <path d="M210 90a40 40 0 1 1 -80 0" style="fill:none;stroke:#e09d62;stroke-width:2.4"/>${arrow(134, 104, 130, 92, '#e09d62')}
      ${T(170, 140, 'エチレンが エチレンを よぶ', 'tx-s')}
      ${fruit(230, 110, 70, 0)}${T(264, 160, 'いっきに じゅくす', 'tx-s')}
      ${T(66, 120, 'こきゅう アップ', 'tx-s')}`,
  };

  F['bnb-world-fruit'] = {
    alt: '2022ねんの せかいの せいさんりょう。バナナ 1おく3500まんトン、すいか 1おくトン、りんご 9600まんトン。バナナが 1ばん',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${[['バナナ', 135, '#e5b844'], ['すいか', 100, '#2e8a63'], ['りんご', 96, '#c9634e']].map(([n, v, c], i) => `<rect x="80" y="${30 + i * 40}" width="${v * 1.6}" height="26" rx="4" style="fill:${c}"/>${T(72, 48 + i * 40, n, 'tx', 'end')}${T(74 + v * 1.6, 48 + i * 40, (v >= 100 ? (v === 100 ? '1おく' : '1おく3500まん') : '9600まん') + 'トン', 'tx-w', 'end')}`).join('')}
      ${T(160, 160, '2022ねん せかいで つくられた りょう', 'tx-s')}`,
  };

  F['bnb-dessert-cooking'] = {
    alt: 'デザートようと りょうりよう。キャベンディッシュは なまで たべ、プランテンは かねつして たべる。キャベンディッシュは せかいの ほぼ はんぶん',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      ${fruit(30, 60, 90, 0)}${T(76, 110, 'デザートよう', 'tx')}${T(76, 128, 'キャベンディッシュ', 'tx-s')}${T(76, 146, 'なまで', 'tx-s')}
      ${fruit(184, 54, 110, 4, { green: true })}
      <path d="M200 120h80l-8 16h-64z" style="fill:#9b9a92"/><path d="M216 112q4 -8 0 -14M240 112q4 -8 0 -14M264 112q4 -8 0 -14" style="fill:none;stroke:#e09d62;stroke-width:1.6"/>
      ${T(240, 154, 'りょうりよう プランテン', 'tx-s')}${T(240, 170, 'かねつして', 'tx-s')}
      ${T(76, 168, 'せかいの ほぼ はんぶん', 'tx-s')}`,
  };

  F['bnb-trade'] = {
    alt: 'せかいの バナナの おおくは つくった くにで たべられる。インドと ちゅうごくが じぶんの くにの ぶんを いちばん つくる。ゆしゅつは ねんに やく 2せんまんトンで、9わり いじょうが ちゅうなんべいと フィリピンから',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <rect x="20" y="30" width="280" height="30" rx="5" style="fill:#f0e2b0"/>
      <rect x="20" y="30" width="41" height="30" rx="5" style="fill:#6a98bd"/>
      ${T(40, 24, 'ゆしゅつ', 'tx-s')}${T(180, 50, 'つくった くにで たべる', 'tx-k')}
      ${T(160, 82, 'ゆしゅつは ねんに やく 2せんまんトン', 'tx-s')}
      <circle cx="76" cy="130" r="30" style="fill:#e09d62"/>${T(76, 134, 'インド', 'tx-k')}
      <circle cx="146" cy="130" r="34" style="fill:#e09d62"/>${T(146, 134, 'ちゅうごく', 'tx-k')}
      ${T(112, 176, 'じぶんの くにの ぶん', 'tx-s')}
      <rect x="196" y="106" width="104" height="48" rx="6" style="fill:#cde2e8;stroke:#6a98bd;stroke-width:1.2"/>
      ${T(248, 124, 'ちゅうなんべいと', 'tx-s')}${T(248, 142, 'フィリピン', 'tx-s')}
      ${T(248, 176, 'ゆしゅつの 9わり いじょう', 'tx-s')}`,
  };

  F['bnb-look-curve'] = {
    alt: 'みせの バナナを、くきの きりくちを したに して おく。みの さきが うえへ そりかえる。これが きに なって いた ときの むき。うえに した ときと くらべる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <path d="M20 140H150" style="stroke:#b0835a;stroke-width:3"/>
      <rect x="74" y="124" width="14" height="14" rx="3" style="fill:${C.cormD}"/>
      ${fruit(84, 130, 64, -70)}${fruit(80, 130, 64, -110)}
      ${T(84, 162, 'つけねが した', 'tx-s')}${T(84, 22, 'きの うえの むき', 'tx-s')}
      <path d="M170 140H300" style="stroke:#b0835a;stroke-width:3"/>
      <rect x="228" y="40" width="14" height="14" rx="3" style="fill:${C.cormD}"/>
      ${fruit(238, 50, 64, 70)}${fruit(232, 50, 64, 110)}
      ${T(236, 162, 'つけねが うえ', 'tx-s')}
      ${eye(160, 80)}`,
  };

  F['bnb-look-count'] = {
    alt: '1つの ての ゆびを かぞえる。なんぼんも 1つの つけねから でて いる。ほうちょうは つかわず みて かぞえる だけ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <rect x="44" y="70" width="18" height="22" rx="4" style="fill:${C.cormD}"/>
      ${[-30, -15, 0, 15, 30].map((a, i) => fruit(60, 84, 100, a, {}) + T(f1(60 + 124 * Math.cos(a / 57.3)), f1(88 + 124 * Math.sin(a / 57.3)), String(i + 1), 'tx-b', 'start')).join('')}
      ${T(54, 112, 'つけね', 'tx-s')}
      ${T(160, 188, 'なんぼん？ じてんは 15ほん ほど', 'tx-s')}`,
  };

  F['bnb-cavendish-half'] = {
    alt: 'せかいで つくられる バナナの ほぼ はんぶんが キャベンディッシュ。ねんに やく 5せんまんトン',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      <circle cx="100" cy="84" r="60" style="fill:#f0e2b0"/>
      <path d="M100 84V24A60 60 0 0 1 104 144Z" style="fill:#e5b844"/>
      ${T(130, 90, 'ほぼ', 'tx-k')}${T(130, 106, 'はんぶん', 'tx-k')}
      ${fruit(190, 60, 100, 0)}
      ${T(240, 110, 'キャベンディッシュ', 'tx')}${T(240, 132, 'ねんに やく', 'tx-s')}${T(240, 150, '5せんまんトン', 'tx')}`,
  };
})();
