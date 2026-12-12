// はな: はなげと はなみずが ゴミを つかまえる → せんもうで のどへ → かわくと はなくそ。はなの あなは かわりばんこに つまる。
// 色の約束：ゴミ＝ちゃいろの つぶ、はなみず＝みずいろ、はなげ＝こげちゃ、ふくらむ ひだ＝ピンク、いき＝みずいろの やじるし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, drop, dot, bug, ng, ok, clock, mirror, bar, chip, adult } = window.AHA_KIT2;
  // はなの だんめん（よこから、ひだりが そと）。はなの あなの いりぐちは x0
  const noseSec = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-10 -60Q40 -70 120 -50Q150 -40 160 0Q150 40 120 50Q40 60 0 40Q-30 30 -40 10Q-30 -10 -10 -60Z" style="fill:#f7dde0;stroke:#c9634e;stroke-width:1.5"/>
      <path d="M-40 10Q-20 -4 0 0" style="fill:none;stroke:#c9634e;stroke-width:1.5"/>
      ${o.hair !== false ? [0, 1, 2, 3, 4].map(i => `<path d="M${-20 + i * 6} ${14 - i * 2}q4 -10 10 -14" style="fill:none;stroke:#5b4636;stroke-width:2"/>`).join('') : ''}
      ${o.mucus ? `<path d="M10 -52Q60 -60 120 -44M10 44Q60 52 118 42" style="fill:none;stroke:${C.waterL};stroke-width:8;stroke-linecap:round"/>` : ''}
      </g>`;
  const dust = (pts, r = 3) => pts.map(([x, y]) => dot(x, y, r, C.brown)).join('');

  F['nose-booger'] = {
    alt: 'はなを ゆびさす こども。はなくそは なにで できて いるの？',
    svg: `${face(160, 86, 2.4, { mouth: 'o' })}<circle cx="148" cy="104" r="5" style="fill:#c9b48a"/>
      ${cap('はなくそは なにで できてる？')}`,
  };
  F['nb-filter'] = {
    alt: 'すいこむ くうきには、ほこり・かふん・さいきんなどの ちいさな ゴミが まじって いる',
    svg: `${face(260, 90, 2)}${A('M30 90H200')}${dust([[60, 80], [90, 100], [120, 84], [150, 96], [176, 82]], 4)}
      ${T(90, 60, 'ほこり・かふん・さいきん', 'tx-s')}
      ${cap('くうきには ゴミが まじる')}`,
  };
  F['nb-hair-mucus'] = {
    alt: 'はなの いりぐちの はなげに おおきな ゴミが ひっかかる。ちいさな ゴミは すりぬける',
    svg: `${noseSec(90, 100, 1)}${A('M10 116H60')}${dust([[72, 110], [78, 104]], 5)}${dust([[130, 96], [160, 100]], 2)}
      ${L('M76 108L60 150')}${T(60, 162, 'はなげで とまる', 'tx-s')}${T(200, 162, 'ちいさい のは すりぬける', 'tx-s')}
      ${cap('はなげは フィルター', 194)}`,
  };
  F['nb-mucus'] = {
    alt: 'はなの なかの ねばねばの はなみずが、すりぬけた ちいさな ゴミを くっつけて つかまえる',
    svg: `${noseSec(80, 100, 1, { mucus: true })}${dust([[110, 52], [150, 54], [180, 58], [140, 144], [176, 142]], 3)}
      ${T(160, 96, 'はなみずが くっつける', 'tx-s')}
      ${cap('すりぬけた ゴミを つかまえる')}`,
  };
  F['nb-cilia'] = {
    alt: 'ねんまくの ひょうめんの こまかい け（せんもう）が、はなみずを すこしずつ のどの ほうへ おくる',
    svg: `<rect x="20" y="110" width="280" height="30" style="fill:#f7dde0"/>
      ${[...Array(20)].map((_, i) => `<path d="M${30 + i * 14} 110q4 -14 10 -18" style="fill:none;stroke:#c9634e;stroke-width:1.5"/>`).join('')}
      <path d="M30 88H290" style="stroke:${C.waterL};stroke-width:10;stroke-linecap:round"/>${dust([[80, 88], [160, 88], [230, 88]], 3)}
      ${A('M120 60H240')}${T(200, 50, 'のどへ', 'tx-s')}${T(60, 160, 'せんもう', 'tx-s')}
      ${cap('こまかい けが のどへ はこぶ')}`,
  };
  F['nb-dry'] = {
    alt: 'でききらなかった はなみずが はなの なかで かわいて かたまり、はなくそに なる。かわいた くうきで たまりやすい',
    svg: `${drop(70, 90, 2.2, C.waterL)}${A('M100 90H140')}<path d="M170 80q10 -10 22 -4q14 -6 18 8q8 10 -4 18q-12 8 -24 2q-16 2 -16 -10q-6 -8 4 -14z" style="fill:#c9b48a"/>${dust([[184, 88], [196, 96]], 3)}
      ${T(70, 140, 'はなみず', 'tx-s')}${T(190, 140, 'かわくと はなくそ', 'tx-s')}
      ${cap('かわいて かたまる')}`,
  };
  F['nb-age'] = {
    alt: 'はなげは としを とると しぜんに ながく ふとく なる',
    svg: `${face(90, 90, 2)}${face(230, 90, 2, { mouth: 'flat' })}
      ${[0, 1, 2].map(i => `<path d="M${84 + i * 5} 104v6M${224 + i * 5} 104v14" style="stroke:#5b4636;stroke-width:1.5"/>`).join('')}
      ${T(90, 150, 'こども', 'tx-s')}${T(230, 150, 'としを とると', 'tx-s')}
      ${cap('はなげは ながく ふとく なる')}`,
  };
  F['nb-no-pluck'] = {
    alt: 'はなげを ぬくと、ばいきんが はいって はれる ことが ある。ぬかない',
    svg: `${noseSec(110, 100, 1)}${ng(70, 100, 26)}
      ${T(230, 90, 'ぬかない', 'tx-b')}${T(230, 120, 'はれる ことが ある', 'tx-s')}
      ${cap('はなげは ぬかない')}`,
  };
  F['nb-blow'] = {
    alt: 'ゆびで ほじらない。おふろあがりに ティッシュで やさしく はなを かむ',
    svg: `${face(80, 86, 1.6)}<rect x="66" y="96" width="10" height="16" rx="4" style="fill:${C.skin}"/>${ng(80, 104, 20)}
      ${face(230, 86, 1.6)}<path d="M206 96h48l-6 24h-36z" style="fill:#ffffff;stroke:${C.gray}"/>${ok(230, 30, 14)}
      ${T(80, 150, 'ほじらない', 'tx-s')}${T(230, 150, 'やさしく かむ', 'tx-s')}
      ${cap('はなを かもう')}`,
  };
  F['nb-look'] = {
    alt: 'かがみで はなの いりぐちを のぞき、はなげの むきを みる。ゆびや めんぼうを おくに いれない',
    svg: `${mirror(100, 14, 120, 150)}${face(160, 88, 2.2)}
      ${[0, 1, 2].map(i => `<path d="M${152 + i * 4} 104l2 -6" style="stroke:#5b4636;stroke-width:1.2"/>`).join('')}
      ${cap('はなの いりぐちを みる')}`,
  };

  // はなの あなの こうたい
  const nostrils = (lOpen, rOpen, x = 160, y = 90, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-50 30Q-60 -10 -30 -40Q0 -60 30 -40Q60 -10 50 30Q30 44 0 40Q-30 44 -50 30Z" style="fill:${C.skin};stroke:${C.skinD}"/>
      <ellipse cx="-20" cy="20" rx="${lOpen ? 12 : 6}" ry="${lOpen ? 9 : 4}" style="fill:#5b4636"/><ellipse cx="20" cy="20" rx="${rOpen ? 12 : 6}" ry="${rOpen ? 9 : 4}" style="fill:#5b4636"/></g>`;
  F['nose-cycle'] = {
    alt: 'はなの あなの かたほうは よく とおり、もう かたほうは すこし つまって いる',
    svg: `${nostrils(true, false, 160, 86, 1.5)}
      ${T(110, 30, 'よく とおる', 'tx-s')}${T(214, 30, 'すこし つまる', 'tx-s')}
      ${cap('かわりばんこ？', 196)}`,
  };
  F['nc-swell'] = {
    alt: 'はなの おくの ひだに ちが たまって ふくらむと、くうきの とおりみちが せまく なる',
    svg: `${[[80, false, 'しぼむ'], [240, true, 'ふくらむ']].map(([x, big, n]) => `<rect x="${x - 50}" y="40" width="100" height="100" rx="12" style="fill:#fbe9ec"/>
        <ellipse cx="${x}" cy="90" rx="${big ? 34 : 18}" ry="${big ? 38 : 22}" style="fill:${C.pink}"/>
        <path d="M${x - 46} ${big ? 50 : 60}V${big ? 128 : 118}" style="stroke:${C.water};stroke-width:${big ? 3 : 8}"/>${T(x, 160, n, 'tx-s')}`).join('')}
      ${cap('ひだが ふくらむと つまる')}`,
  };
  F['nc-nerve'] = {
    alt: 'かたがわで けっかんが ちぢみ、はんたいがわで ひろがる。からだを じどうで ととのえる しんけいが かかわる',
    svg: `${[[80, 6, 'ちぢむ'], [240, 16, 'ひろがる']].map(([x, w, n]) => `<path d="M${x - 50} 90H${x + 50}" style="stroke:${C.red};stroke-width:${w};stroke-linecap:round"/>${T(x, 130, n, 'tx-s')}`).join('')}
      ${cap('みぎと ひだりで はんたいに')}`,
  };
  F['nc-graph'] = {
    alt: 'いちにちの グラフ。みぎと ひだりの はなの とおりやすさが、やく 2じかんごとに いれかわる',
    svg: `<path d="M30 30V150H300" class="ln thin"/>
      <path d="M30 70Q60 40 90 70T150 70T210 70T270 70" style="fill:none;stroke:${C.blue};stroke-width:3"/>
      <path d="M30 110Q60 140 90 110T150 110T210 110T270 110" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${T(290, 64, 'みぎ', 'tx-s', 'end')}${T(290, 128, 'ひだり', 'tx-s', 'end')}${T(90, 168, 'やく 2じかん', 'tx-s')}
      ${cap('こうたいは やく 2じかんごと', 194)}`,
  };
  F['nc-lying'] = {
    alt: 'よこむきに ねると、うえに なった がわの はなが よく とおり、したに なった がわが つまりやすい',
    svg: `<rect x="30" y="110" width="260" height="30" rx="8" style="fill:${C.pale}"/><rect x="40" y="96" width="60" height="18" rx="8" style="fill:#ffffff;stroke:${C.gray}"/>
      <g transform="translate(70 76) rotate(-90)">${face(0, 0, 1.4, { eyes: 'closed' })}</g><rect x="96" y="66" width="160" height="40" rx="16" style="fill:${C.shirt}"/>
      ${T(70, 40, 'うえ：とおる', 'tx-s')}${T(70, 162, 'した：つまりやすい', 'tx-s')}
      ${cap('したの ほうが つまりやすい')}`,
  };
  F['nc-why'] = {
    alt: 'なんの ための こうたいかは、くうきを しめらせる、よごれを とる、などの せつが あるが まだ きまって いない',
    svg: `${face(160, 80, 2.2, { mouth: 'flat' })}${T(160, 30, '？', 'tx-b')}
      ${T(60, 140, 'しめらせる？', 'tx-s')}${T(160, 150, 'よごれを とる？', 'tx-s')}${T(260, 140, 'においを かぐ？', 'tx-s')}
      ${cap('まだ わかって いない')}`,
  };
  F['nc-look'] = {
    alt: 'かたほうの はなの あなを そっと おさえて、つめたい かがみに いきを かけ、くもりの おおきさを みぎと ひだりで くらべる',
    svg: `${mirror(190, 20, 100, 130)}<ellipse cx="226" cy="90" rx="22" ry="12" style="fill:#ffffff;opacity:.8"/>
      ${face(100, 90, 2)}<rect x="104" y="92" width="8" height="18" rx="4" style="fill:${C.skin}"/>${A('M140 100H190')}
      ${cap('くもりを くらべる')}`,
  };
  // ---------- みがき（きほん・はなくそ・はなの サイクル・ことば） ----------
  F['nsb-cells'] = {
    alt: 'においを かんじる さいぼうは ひとで やく500まんこ、いぬでは 1おく〜2おくこ',
    svg: `${bar(110, 60, 8, 24, '#e3aab2', 'ひと', '500まん')}${bar(110, 110, 160, 24, '#b0835a', 'いぬ', '1〜2おく')}${sub('においの さいぼうの かず', 192)}`,
  };
  F['nsb-nare'] = {
    alt: 'おなじ においを かぎつづけると、すぐに かんじなく なる',
    svg: `${face(80, 96, 1)}${[0, 1, 2].map(i => `<path d="M${130 + i * 20} ${80 - i * 4}q8 -10 0 -20q-8 -10 0 -20" style="fill:none;stroke:${C.purple};stroke-width:3;opacity:${1 - i * 0.35}"/>`).join('')}${T(250, 70, 'くさい！', 'tx-s')}${T(250, 120, '…あれ？', 'tx-s')}${A('M250 80V104')}${sub('においには すぐ なれる', 192)}`,
  };
  F['nb-beat'] = {
    alt: 'せんもうは 1びょうに すうかいから すうじっかい うごいて ねんえきを はこぶ',
    svg: `<rect x="30" y="120" width="260" height="40" style="fill:#f0c0c0"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${42 + i * 20} 120q6 -14 ${i % 2 ? 10 : -2} -24" style="fill:none;stroke:#c97c86;stroke-width:2.5"/>`).join('')}<rect x="30" y="74" width="260" height="20" rx="8" style="fill:#d8ecc0;opacity:.85"/>${A('M60 64H260')}${T(160, 52, '1びょうに すうかい〜すうじっかい', 'tx-s')}${sub('ちいさな けが はこぶ', 192)}`,
  };
  F['nc-1895'] = {
    alt: 'はなの サイクルは 1895ねんに はじめて かきのこされた。げんきな おとなの 70〜80パーセントに ある',
    svg: `${nostrils(true, false, 100, 96, 1)}${T(100, 160, 'かたほうずつ', 'tx-s')}<rect x="200" y="50" width="80" height="100" rx="4" style="fill:#f3e6c8;stroke:#b89a64;stroke-width:2"/>${[74, 94, 114].map(y => `<path d="M214 ${y}H266" style="stroke:#b89a64;stroke-width:2"/>`).join('')}${T(240, 170, '1895ねん', 'tx-s')}${sub('100ねんいじょう まえから', 192)}`,
  };
  F['nc-72'] = {
    alt: '50にんを しらべたら 72パーセントの ひとに はっきりした はなの サイクルが あった',
    svg: `${Array.from({ length: 50 }, (_, i) => `<circle cx="${50 + (i % 10) * 22}" cy="${50 + Math.floor(i / 10) * 22}" r="8" style="fill:${i < 36 ? '#6a98bd' : '#d0d6da'}"/>`).join('')}${T(160, 172, '50にん中 36にん', 'tx-s')}${sub('72パーセント', 192)}`,
  };
  F['nsw-takai'] = {
    alt: '「はなが たかい」は とくいで ほこらしい きもち',
    svg: `${kid(110, 80, 1)}<path d="M120 62l18 4l-16 4" style="fill:${C.skin};stroke:${C.skinD}"/>${adult(240, 64, 0.8)}${T(240, 36, 'よく できたね', 'tx-s')}${sub('はなが たかい ＝ ほこらしい', 192)}`,
  };
})();
