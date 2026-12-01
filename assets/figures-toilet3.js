// トイレ 3: the history of the flush toilet (れきし) and the words for it (ことば).
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const W = 'class="blue" style="opacity:.72"';
  const pipe = (d, w = 10, fill = '#f1eee6') => `<path d="${d}" style="fill:none;stroke:#6b7078;stroke-width:${w + 3};stroke-linejoin:round;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:${fill};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round"/>`;
  const smell = d => `<path d="${d}" style="fill:none;stroke:#8f83bf;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:2 5"/>`;
  const person = (x, y, s = 1, c = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-30" r="9"/><circle class="ln thin" cx="0" cy="-30" r="9"/>
      <path class="${c}" d="M-10 -18H10L12 12H-12Z"/><path class="ln thin" d="M-10 -18H10L12 12H-12Z"/><path class="ln thin" d="M-6 12V28M6 12V28"/></g>`;
  const loo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect class="white" x="34" y="-2" width="22" height="34" rx="3"/><rect class="ln thin" x="34" y="-2" width="22" height="34" rx="3"/>
      <path class="white" d="M0 30H40V40Q40 62 22 62H14Q2 50 0 30Z"/><path class="ln thin" d="M0 30H40V40Q40 62 22 62H14Q2 50 0 30Z"/>
      <rect class="pale" x="-2" y="27" width="40" height="5" rx="2"/><rect class="ln thin" x="-2" y="27" width="40" height="5" rx="2"/>
      <path class="ln thin" d="M14 62V70H28V62"/></g>`;
  const book = (x, y, title, c = 'red') => `<g transform="translate(${x} ${y})"><rect class="${c}" x="0" y="0" width="96" height="78" rx="3"/><rect class="ln" x="0" y="0" width="96" height="78" rx="3"/><path class="ln thin" d="M8 0V78"/>${T(52, 44, title, 'tx-w')}</g>`;
  const veg = (x, y) => `<g transform="translate(${x} ${y})"><path class="orange" d="M0 0L6 24L12 0Z"/><path class="ln thin" d="M0 0L6 24L12 0Z"/><path class="green" d="M6 0l-6 -10M6 0l0 -12M6 0l6 -10" style="stroke:#2e8a63;stroke-width:3"/></g>`;
  const tub = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M0 0H28L24 26H4Z"/><path class="ln thin" d="M0 0H28L24 26H4Z"/><path class="ln thin" d="M2 8H26M3 18H25"/></g>`;
  const cart = (x, y, load) => `<g transform="translate(${x} ${y})"><rect class="brown" x="0" y="0" width="60" height="16" rx="2"/><rect class="ln thin" x="0" y="0" width="60" height="16" rx="2"/>
      <circle class="white" cx="14" cy="22" r="8"/><circle class="ln thin" cx="14" cy="22" r="8"/><circle class="white" cx="46" cy="22" r="8"/><circle class="ln thin" cx="46" cy="22" r="8"/><path class="ln thin" d="M60 8H80"/>${load}</g>`;
  // S-shaped trap: an inverted-siphon bend that keeps water
  const strap = (x, y, s = 1, water = true) => {
    const d = 'M0 0V40C0 70 40 70 40 40V30C40 14 50 10 70 10H90';
    return `<g transform="translate(${x} ${y}) scale(${s})">${pipe(d, 14)}${water ? `<path ${W} d="M-7 34V40C-7 76 47 76 47 40V34H33V40C33 60 7 60 7 40V34Z"/>` : ''}</g>`;
  };

  // ---------- れきし ----------
  F['toilet-history'] = {
    alt: 'むかしは うんちを はたけの こやしに した。1775ねん、くだを エスじに まげて みずで においに ふたを した。いまの べんきにも その まがった みちが ある',
    box: '0 0 340 190',
    svg: `${tub(20, 70, 1.3)}${veg(70, 76)}${veg(88, 76)}${T(55, 150, 'むかし', 'tx')}${T(55, 168, 'こやしに した', 'tx-s')}
      ${A('M110 100H130')}${strap(150, 50, .9)}${T(190, 150, '1775ねん', 'tx')}${T(190, 168, 'エスじの くだ', 'tx-s')}
      ${A('M246 100H262')}${loo(270, 66, .9)}${T(296, 150, 'いま', 'tx')}`,
  };

  F['toilet-h-edo-cycle'] = {
    alt: 'えどの まちの うんちと おしっこは、にぐるまや こぶねで のうそんに はこばれ、こやしで そだった やさいを えどの ひとが たべた',
    box: '0 0 320 190',
    svg: `<rect class="pale" x="14" y="50" width="90" height="70" rx="8"/><rect class="ln thin" x="14" y="50" width="90" height="70" rx="8"/>${T(59, 90, 'えどの まち', 'tx')}
      <rect class="green" x="216" y="50" width="90" height="70" rx="8" style="opacity:.6"/><rect class="ln thin" x="216" y="50" width="90" height="70" rx="8"/>${T(261, 90, 'のうそん', 'tx-k')}
      <path class="arw" d="M110 66C150 40 180 40 210 66"/>${T(160, 30, 'うんちと おしっこ', 'tx-s')}
      <path class="arw" d="M210 108C180 136 150 136 110 108"/>${veg(146, 132)}${veg(162, 132)}${T(160, 180, 'やさい', 'tx-s')}`,
  };

  F['toilet-h-shimogoe'] = {
    alt: 'しもごえは、のうかの ほうが おかねを はらって かった。あさ やさいを つんで えどへ、かえりに しもごえを つんで むらへ',
    box: '0 0 320 180',
    svg: `${cart(30, 40, `${veg(8, -24)}${veg(24, -24)}${veg(40, -24)}`)}${A('M120 50H180')}${T(150, 36, 'あさ えどへ', 'tx-s')}
      ${cart(30, 120, `${tub(6, -26, .8)}${tub(30, -26, .8)}`)}<path class="arw" d="M180 130H120"/>${T(150, 116, 'かえりに むらへ', 'tx-s')}
      <circle class="yellow" cx="240" cy="90" r="22"/><circle class="ln" cx="240" cy="90" r="22"/><rect class="white" x="234" y="84" width="12" height="12"/><rect class="ln thin" x="234" y="84" width="12" height="12"/>
      ${T(240, 132, 'のうかが かう', 'tx')}${T(240, 150, 'しもごえ', 'tx-s')}`,
  };

  F['toilet-h-matsue'] = {
    alt: 'まつえでは、やく 20けんぶんの 1ねんかんの うんちと おしっこを もらう かわりに、ごくじょうの こめ 7ひょうを わたす やくそくが あった',
    box: '0 0 320 170',
    svg: `${Array.from({ length: 20 }, (_, i) => `<path class="orange" d="M${16 + (i % 5) * 22} ${36 + Math.floor(i / 5) * 22}l9 -8l9 8v10h-18z"/><path class="ln thin" d="M${16 + (i % 5) * 22} ${36 + Math.floor(i / 5) * 22}l9 -8l9 8v10h-18z"/>`).join('')}
      ${T(66, 140, 'やく 20けんぶん', 'tx-s')}${T(66, 156, '1ねんかん', 'tx-s')}
      <path class="arw" d="M140 60H176"/><path class="arw" d="M176 96H140"/>
      ${Array.from({ length: 7 }, (_, i) => `<ellipse class="pale" cx="${210 + (i % 4) * 26}" cy="${60 + Math.floor(i / 4) * 30}" rx="12" ry="14"/><ellipse class="ln thin" cx="${210 + (i % 4) * 26}" cy="${60 + Math.floor(i / 4) * 30}" rx="12" ry="14"/>`).join('')}
      ${T(250, 140, 'こめ 7ひょう', 'tx-s')}`,
  };

  F['toilet-h-stink'] = {
    alt: '1858ねんの なつ、ロンドンは 30ど ちかい ひが なんしゅうかんも つづき、すいせん トイレの よごれた みずが ながれこむ テムズがわが ひどく におった',
    box: '0 0 320 180',
    svg: `<circle class="red" cx="276" cy="36" r="18"/>${T(276, 72, '30ど', 'tx-s')}
      ${[30, 80, 130].map(x => `<rect class="white" x="${x}" y="40" width="40" height="50"/><rect class="ln thin" x="${x}" y="40" width="40" height="50"/>${pipe(`M${x + 20} 90V120`, 5, '#b0835a')}`).join('')}
      <path style="fill:#9c8a5a" d="M0 120Q80 110 160 120T320 120V170H0Z"/><path class="ln thin" d="M0 120Q80 110 160 120T320 120"/>
      ${smell('M60 112C54 96 66 84 60 70M150 112C144 96 156 84 150 70M220 116C214 100 226 88 220 74')}
      ${T(160, 160, 'テムズがわ', 'tx-w')}${T(110, 26, 'すいせん トイレから かわへ', 'tx-s')}`,
  };

  F['toilet-h-cholera'] = {
    alt: '1853ねん、よごれた みずで うつる びょうき コレラで、ロンドンの 1まん5せんにんが なくなった',
    box: '0 0 320 150',
    svg: `${Array.from({ length: 15 }, (_, i) => person(30 + (i % 8) * 36, 56 + Math.floor(i / 8) * 54, .62, 'gray')).join('')}
      ${T(310, 16, '1つ ＝ 1000にん', 'tx-s', 'end')}${T(160, 144, '1853ねん コレラ 1まん5せんにん', 'tx')}`,
  };

  F['toilet-h-people'] = window.AHA_TIMELINE([
    { y: '1596', t: 'ハリントン', t2: 'みずで ながす トイレを ほんに' },
    { y: '1775', t: 'カミング', t2: 'エスじの トラップの とっきょ', c: 'orange' },
    { y: '1778', t: 'ブラマー', t2: 'ちょうつがいの べん' },
    { y: '1851', t: 'ジェニングス', t2: 'ばんぱくで すいせんの こうしゅう トイレ' },
    { y: '1858〜', t: 'バザルジェット', t2: 'ロンドンの げすいどう', c: 'blue' },
    { y: '1914', t: 'おおくら かずちか たち', t2: 'こくさん はじめての すわる べんき', c: 'red' },
  ], 'すいせん トイレを すこしずつ いまの かたちに した ひとたち。1596ねん ハリントン、1775ねん カミング、1778ねん ブラマー、1851ねん ジェニングス、1858ねんから バザルジェット、1914ねん おおくら かずちか たち');

  F['toilet-h-harington'] = {
    alt: '1596ねん、ハリントンは ほん「エイジャックスの へんしん」で、みずを ためる すいそうと よごれた みずの でぐちの ある すいせん トイレを かいた',
    box: '0 0 320 170',
    svg: `${book(20, 40, 'エイジャックス')}${T(68, 140, '1596ねん', 'tx')}
      <rect class="white" x="170" y="20" width="60" height="40" rx="3"/><rect ${W} x="174" y="32" width="52" height="24"/><rect class="ln" x="170" y="20" width="60" height="40" rx="3"/>
      ${pipe('M200 60V84', 6)}<path class="white" d="M160 84H240V100Q240 130 200 130Q160 130 160 100Z"/><path class="ln" d="M160 84H240V100Q240 130 200 130Q160 130 160 100Z"/>
      ${pipe('M200 130V156H290', 6)}${T(250, 40, 'すいそう', 'tx-s', 'start')}${T(270, 148, 'でぐち', 'tx-s')}`,
  };

  F['toilet-h-200years'] = {
    alt: 'ハリントンは バースの じぶんの いえに トイレを つけた。でも うまく かいりょう されるまで ほぼ 200ねん かかった',
    box: '0 0 320 140',
    svg: `<path class="ln s-soft" d="M30 70H290" style="stroke-width:3"/>
      <circle class="yellow" cx="40" cy="70" r="9"/><circle class="ln thin" cx="40" cy="70" r="9"/><circle class="orange" cx="270" cy="70" r="9"/><circle class="ln thin" cx="270" cy="70" r="9"/>
      ${T(40, 46, '1596', 'tx')}${T(270, 46, '1775', 'tx')}${T(155, 100, 'ほぼ 200ねん', 'tx-b')}${T(155, 124, 'においが こまった まま', 'tx-s')}`,
  };

  F['toilet-h-cumming'] = {
    alt: '1775ねん、とけいしょくにんの カミングは、くだを エスじに まげた トラップの とっきょを とった。まがった ところに たまる みずが においに ふたを する',
    box: '0 0 320 180',
    svg: `${strap(60, 30, 1.3)}${smell('M240 44H200M190 50C176 56 172 64 170 70')}<path class="ln s-red" d="M164 68l12 12M176 68l-12 12"/>
      ${T(240, 36, 'げすい', 'tx-s')}${T(90, 172, 'まがった ところの みずが ふた', 'tx-s')}
      <circle class="white" cx="270" cy="120" r="22"/><circle class="ln" cx="270" cy="120" r="22"/><path class="ln" d="M270 120V104M270 120L280 126"/>${T(270, 162, 'とけいしょくにん', 'tx-s')}`,
  };

  F['toilet-h-cumming-valve'] = {
    alt: 'カミングの トイレは、よごれを おしながす みずを だす べんが まだ うまく はたらかなかった',
    box: '0 0 320 150',
    svg: `<rect class="white" x="110" y="20" width="100" height="50" rx="4"/><rect ${W} x="114" y="34" width="92" height="32"/><rect class="ln" x="110" y="20" width="100" height="50" rx="4"/>
      <rect class="gray" x="150" y="64" width="20" height="10"/>${T(160, 100, 'ちょろちょろ', 'tx-s')}
      <path class="ln thin" d="M158 80q-4 6 0 12"/><path class="ln thin s-red" d="M204 82l20 20M224 82l-20 20"/>
      ${T(160, 134, 'みずを だす べんが いまひとつ', 'tx')}`,
  };

  F['toilet-h-bramah'] = {
    alt: '1778ねん、ブラマーは ちょうつがいで ひらく べんを つけた。しめると みずを ためた ままに して においを たつ',
    box: '0 0 320 170',
    svg: `<path class="white" d="M40 30H140V60Q140 110 90 110Q40 110 40 60Z"/><path class="ln" d="M40 30H140V60Q140 110 90 110Q40 110 40 60Z"/>
      <path ${W} d="M54 70H126Q122 102 90 104Q58 102 54 70Z"/><path class="ln" d="M76 108H104" style="stroke-width:4"/><circle class="gray" cx="76" cy="108" r="4"/>
      ${T(90, 140, 'しめる：みずが たまる', 'tx-s')}
      <path class="white" d="M190 30H290V60Q290 110 240 110Q190 110 190 60Z"/><path class="ln" d="M190 30H290V60Q290 110 240 110Q190 110 190 60Z"/>
      <path class="ln" d="M226 108L240 128" style="stroke-width:4"/><circle class="gray" cx="226" cy="108" r="4"/>
      <path d="M240 112V146" style="fill:none;stroke:#3f86c8;stroke-width:3;marker-end:url(#ah)"/>${T(240, 162, 'ひらく：ながれる', 'tx-s')}
      ${T(160, 20, 'ちょうつがいの べん', 'tx')}`,
  };

  F['toilet-h-jennings'] = {
    alt: '1851ねん、ロンドンの すいしょうきゅうの ばんこくはくらんかいに、ジェニングスの すいせんの こうしゅう トイレ。べんきと トラップを 1つの かたまりで つくった',
    box: '0 0 320 180',
    svg: `<path class="glass" d="M20 90Q90 20 160 90Z"/><path class="ln" d="M20 90Q90 20 160 90Z"/>${[50, 90, 130].map(x => `<path class="ln thin" d="M${x} ${x === 90 ? 56 : 72}V90"/>`).join('')}
      <rect class="glass" x="20" y="90" width="140" height="30"/><rect class="ln" x="20" y="90" width="140" height="30"/>${T(90, 144, 'すいしょうきゅう', 'tx-s')}${T(90, 162, '1851ねん', 'tx')}
      <path class="white" d="M200 50H290V70Q290 100 250 104L250 120Q250 136 266 136H290V148H260Q236 148 236 124V104Q200 100 200 70Z"/>
      <path class="ln" d="M200 50H290V70Q290 100 250 104L250 120Q250 136 266 136H290V148H260Q236 148 236 124V104Q200 100 200 70Z"/>
      ${T(246, 36, 'べんきと トラップが ひとつづき', 'tx-s')}`,
  };

  F['toilet-h-law'] = {
    alt: '1858ねんの だいあくしゅうの あと、げすいどうの ほうりつは わずか 18にちで できた',
    box: '0 0 320 150',
    svg: `<rect class="white" x="40" y="30" width="110" height="90" rx="4"/><rect class="ln" x="40" y="30" width="110" height="90" rx="4"/>${T(95, 60, 'ほうりつ', 'tx')}${[78, 92, 106].map(y => `<path class="ln thin s-soft" d="M56 ${y}H134"/>`).join('')}
      <rect class="white" x="190" y="30" width="90" height="90" rx="4"/><rect class="red" x="190" y="30" width="90" height="22" rx="4"/><rect class="ln" x="190" y="30" width="90" height="90" rx="4"/>
      ${T(235, 96, '18にち', 'tx-b')}${T(160, 142, 'わずか 18にちで せいりつ', 'tx-s')}`,
  };

  F['toilet-h-bazalgette'] = {
    alt: 'バザルジェットは、かわへ ながれこむ よごれた みずを よこどりして あつめる げすいどうを 6ぽん つくり、ロンドンから コレラが なくなった',
    box: '0 0 320 190',
    svg: `<path class="blue" d="M0 130Q80 120 160 130T320 130V180H0Z" style="opacity:.6"/>${T(270, 172, 'テムズがわ', 'tx-s')}
      ${[40, 100, 160, 220].map(x => `${pipe(`M${x} 26V96`, 5, '#b0835a')}`).join('')}
      ${pipe('M20 100H300', 14, '#b0835a')}${A('M240 100H290')}
      ${T(160, 14, 'よこどりして あつめる げすいどう', 'tx-s')}${T(300, 118, 'まちの そとへ', 'tx-s', 'end')}`,
  };

  F['toilet-h-crapper'] = {
    alt: 'トーマス・クラッパーは すいせん トイレを はつめいして いない。カミングの エスじの くだを ユーじに かえるなど、ふぞくひんを はつめいした',
    box: '0 0 320 170',
    svg: `${person(60, 90, 1.3, 'purple')}${T(60, 150, 'クラッパー', 'tx')}
      <path class="ln s-red" d="M96 30l40 40M136 30l-40 40" style="stroke-width:3"/>${T(116, 92, 'はつめいしゃ', 'tx-s')}${T(116, 108, 'では ない', 'tx-s')}
      ${pipe('M190 30V60C190 90 230 90 230 60V40', 10)}${T(250, 120, 'ユーじの くだ', 'tx')}${T(250, 138, '（ふぞくひん）', 'tx-s')}`,
  };

  F['toilet-h-crap'] = {
    alt: 'えいごの クラップ（うんち）は、クラッパーの なまえから うまれた ことばでは ない。1846ねんには もう つかわれて いた',
    box: '0 0 320 140',
    svg: `<rect class="pale" x="20" y="40" width="110" height="50" rx="8"/><rect class="ln thin" x="20" y="40" width="110" height="50" rx="8"/>${T(75, 72, 'クラップ', 'tx')}
      <rect class="pale" x="190" y="40" width="110" height="50" rx="8"/><rect class="ln thin" x="190" y="40" width="110" height="50" rx="8"/>${T(245, 72, 'クラッパー', 'tx')}
      <path class="ln s-red" d="M140 65H180" style="stroke-width:3"/><path class="ln s-red" d="M152 54l16 22M168 54l-16 22"/>
      ${T(75, 114, '1846ねんには ある', 'tx-s')}${T(245, 114, 'ひとの なまえ', 'tx-s')}`,
  };

  F['toilet-h-kanda'] = {
    alt: '1884ねん、とうきょうで にほん はじめての きんだいてきな げすいどう「かんだげすい」の こうじが はじまった',
    box: '0 0 320 150',
    svg: `<path class="brown" d="M0 40H320V140H0Z" style="opacity:.35"/><path class="ln thin" d="M0 40H320"/>
      <path class="pale" d="M100 70H220V110Q160 130 100 110Z"/><path class="ln" d="M100 70H220V110Q160 130 100 110Z"/>
      ${[110, 130, 150, 170, 190, 210].map(x => `<path class="ln thin" d="M${x} 70V${x === 110 || x === 210 ? 108 : 116}"/>`).join('')}
      ${T(160, 30, '1884ねん かんだげすい', 'tx')}${T(160, 144, 'まちの したの げすいどう', 'tx-s')}`,
  };

  F['toilet-h-okura'] = {
    alt: '1912ねんに けんきゅうじょ、1914ねんに こくさん はじめての すわる かたちの すいせん べんき、1917ねんに とうようとうき（いまの トートー）',
    box: '0 0 320 170',
    svg: [['1912', 'けんきゅうじょ'], ['1914', 'すわる べんき'], ['1917', 'かいしゃ']].map(([y, t], i) => {
      const x = 56 + i * 104;
      const pic = i === 1 ? loo(x - 26, 40, .9) : i === 0
        ? `<rect class="white" x="${x - 30}" y="50" width="60" height="44" rx="3"/><rect class="ln" x="${x - 30}" y="50" width="60" height="44" rx="3"/><path class="ln thin" d="M${x - 14} 62v20h8v-20M${x + 6} 70h12v14h-12z"/>`
        : `<rect class="white" x="${x - 34}" y="46" width="68" height="50"/><rect class="ln" x="${x - 34}" y="46" width="68" height="50"/><rect class="gray" x="${x + 16}" y="26" width="10" height="20"/><rect class="ln thin" x="${x + 16}" y="26" width="10" height="20"/>`;
      return `${pic}${T(x, 130, y, 'tx')}${T(x, 150, t, 'tx-s')}${i < 2 ? A(`M${x + 38} 70H${x + 62}`) : ''}`;
    }).join(''),
  };

  F['toilet-h-coverage'] = {
    alt: 'とうきょう23くの げすいどうの ふきゅうりつは 1956ねん 100の うち 35、1995ねんに ほぼ 100。ぜんこくでは 1970ねんごろ 8、いまは 82',
    box: '0 0 320 170',
    svg: [['23く 1956', 35], ['23く 1995', 100], ['ぜんこく 1970', 8], ['ぜんこく 2026', 82.2]].map(([n, v], i) => {
      const y = 22 + i * 36;
      return `${T(110, y + 15, n, 'tx-s', 'end')}<rect class="pale" x="118" y="${y}" width="150" height="20" rx="3"/><rect class="${i < 2 ? 'blue' : 'green'}" x="118" y="${y}" width="${1.5 * v}" height="20" rx="3"/><rect class="ln thin" x="118" y="${y}" width="150" height="20" rx="3"/>${T(274, y + 15, v + '%', 'tx-s', 'start')}`;
    }).join(''),
  };

  F['toilet-h-1977'] = {
    alt: 'トートーの しゅっかでは、1977ねんに ようしきが わしきより おおく なった。2020ねんには わしきは ぜんたいの 0.3% いか',
    box: '0 0 320 170',
    svg: `<path class="white" d="M30 70H110V84Q110 100 70 100Q30 100 30 84Z"/><path class="ln" d="M30 70H110V84Q110 100 70 100Q30 100 30 84Z"/><path class="ln thin" d="M40 76H100"/>${T(70, 136, 'わしき', 'tx')}
      ${loo(200, 40, 1.1)}${T(230, 136, 'ようしき', 'tx')}
      ${T(150, 90, '→', 'tx-b')}${T(160, 26, '1977ねんに ぎゃくてん', 'tx')}${T(160, 162, '2020ねん わしきは 0.3% いか', 'tx-s')}`,
  };

  F['toilet-h-look-sink'] = {
    alt: 'せんめんだいの したの とを おとなに あけて もらい、はいすいの くだが エスじや ユーじに まがって いるかを みるだけ みる。くだには さわらない',
    box: '0 0 320 200',
    svg: `<rect class="white" x="60" y="20" width="200" height="30" rx="6"/><rect class="ln" x="60" y="20" width="200" height="30" rx="6"/><ellipse class="glass" cx="160" cy="34" rx="50" ry="8"/>
      <rect class="pale" x="70" y="50" width="180" height="140"/><rect class="ln" x="70" y="50" width="180" height="140"/>
      ${pipe('M160 50V100C160 130 196 130 196 100V96', 10)}${pipe('M196 96V80', 10)}${pipe('M160 120', 1)}
      <path ${W} d="M155 104V100C155 136 201 136 201 100V104H191V100C191 122 165 122 165 100V104Z"/>
      <circle class="ln s-red" cx="178" cy="112" r="34" style="stroke-dasharray:4 4"/>
      ${T(110, 160, 'みるだけ', 'tx')}${T(110, 178, 'さわらない', 'tx-s')}`,
  };

  const sign = (x, y, kind) => `<g transform="translate(${x} ${y})"><rect class="white" x="0" y="0" width="60" height="60" rx="6"/><rect class="ln" x="0" y="0" width="60" height="60" rx="6"/>
      ${kind === 'w' ? '<path class="ln" d="M14 30H46V36Q46 46 30 46Q14 46 14 36Z"/>' : '<path class="ln" d="M20 18H38V24H46V34H20Z"/><path class="ln" d="M22 34Q22 48 32 48Q42 48 42 34"/>'}</g>`;
  F['toilet-h-look-signs'] = {
    alt: 'えきや こうえんの トイレで、あんないの えを みて、ようしきと わしきの べんきが いくつずつ あるか かぞえて くらべる',
    box: '0 0 320 160',
    svg: `${sign(40, 30, 'y')}${sign(110, 30, 'y')}${sign(200, 30, 'w')}
      ${T(105, 116, 'ようしき', 'tx')}${T(230, 116, 'わしき', 'tx')}${T(160, 146, 'いくつずつ あるかな', 'tx-s')}`,
  };

  // ---------- ことば ----------
  const cloth = (x, y, w, h, c = 'pink') => `<path class="${c}" d="M${x} ${y}H${x + w}L${x + w - 6} ${y + h}H${x + 6}Z"/><path class="ln thin" d="M${x} ${y}H${x + w}L${x + w - 6} ${y + h}H${x + 6}Z"/>${[1, 2, 3].map(i => `<path class="ln thin s-soft" d="M${x + 6 + i * (w - 12) / 4} ${y + 4}V${y + h - 4}"/>`).join('')}`;
  F['toilet-words'] = {
    alt: 'トイレの もとの ことばは フランスごの トワレット、「ちいさな ぬの」。それが べんきの なまえに なった',
    box: '0 0 320 170',
    svg: `${cloth(30, 50, 80, 50)}${T(70, 130, 'ちいさな ぬの', 'tx')}${T(70, 148, 'トワレット', 'tx-s')}
      ${A('M126 76H186')}${loo(210, 40, 1.1)}${T(240, 130, 'トイレ', 'tx')}`,
  };

  F['toilet-w-toile'] = {
    alt: 'フランスごの トワルは ぬの。ちいさいを あらわす エットを つけて トワレット、ちいさな ぬの',
    box: '0 0 320 150',
    svg: `${cloth(20, 30, 90, 60)}${T(65, 116, 'トワル（ぬの）', 'tx')}
      ${T(162, 66, '＋ ちいさい', 'tx')}${A('M200 62H222')}
      ${cloth(230, 40, 50, 36)}${T(255, 116, 'トワレット', 'tx')}${T(255, 134, '（ちいさな ぬの）', 'tx-s')}`,
  };

  F['toilet-w-cape'] = {
    alt: 'えいごに はいった 16せいきごろは、かみを ととのえたり ひげを そったり する ときに、かたに かける ぬのの ことだった',
    box: '0 0 320 170',
    svg: `<circle class="pale" cx="160" cy="54" r="28"/><circle class="ln" cx="160" cy="54" r="28"/><path class="brown" d="M132 50Q140 20 160 22Q182 20 188 50Q170 34 132 50Z"/>
      <path class="pink" d="M110 100Q160 76 210 100L220 150H100Z"/><path class="ln" d="M110 100Q160 76 210 100L220 150H100Z"/>
      ${T(160, 166, 'かたに かける ちいさな ぬの', 'tx-s')}`,
  };

  F['toilet-w-table'] = {
    alt: 'いみが ずれて いった。みじたくの だいに かける ぬの、だいの うえの どうぐ、だい そのもの、みじたく ぜんたい',
    box: '0 0 320 170',
    svg: `<rect class="pink" x="40" y="70" width="110" height="16"/><rect class="ln thin" x="40" y="70" width="110" height="16"/><path class="ln" d="M50 86V140M140 86V140"/>
      <ellipse class="glass" cx="95" cy="40" rx="24" ry="28"/><ellipse class="ln" cx="95" cy="40" rx="24" ry="28"/>
      <rect class="purple" x="56" y="58" width="10" height="12"/><circle class="yellow" cx="128" cy="64" r="5"/>
      ${T(240, 50, 'ぬの', 'tx', 'start')}${T(240, 74, '→ どうぐ', 'tx', 'start')}${T(240, 98, '→ だい', 'tx', 'start')}${T(240, 122, '→ みじたく', 'tx', 'start')}
      ${A('M228 46L152 74')}`,
  };

  F['toilet-w-shift'] = window.AHA_TIMELINE([
    { y: '16せいき', t: 'かたに かける ちいさな ぬの' },
    { y: 'そのあと', t: 'みじたくの だい、みじたく' },
    { y: '18せいき', t: 'みじたくを する へや', c: 'orange' },
    { y: '19せいき', t: 'べんき そのもの', c: 'blue' },
  ], 'トイレットの いみの うつりかわり。16せいきは かたに かける ぬの、そのあと みじたくの だい、18せいきの おわりに へや、19せいきの おわりに べんき');

  F['toilet-w-room'] = {
    alt: '18せいきの おわりに みじたくを する へやが トイレットに、19せいきの おわりに べんきが トイレットに。にほんごの トイレは トイレットを みじかく した ことば',
    box: '0 0 320 170',
    svg: `<rect class="white" x="20" y="30" width="120" height="90" rx="4"/><rect class="ln" x="20" y="30" width="120" height="90" rx="4"/>
      <ellipse class="glass" cx="60" cy="62" rx="14" ry="18"/><ellipse class="ln thin" cx="60" cy="62" rx="14" ry="18"/><rect class="ln thin" x="40" y="84" width="40" height="10"/>
      ${T(80, 140, 'へや（18せいき）', 'tx-s')}${A('M150 76H180')}${loo(200, 40, 1.1)}${T(230, 140, 'べんき（19せいき）', 'tx-s')}
      ${T(160, 164, 'トイレット → トイレ', 'tx')}`,
  };

  F['toilet-w-lavatory'] = {
    alt: 'ラヴァトリーは ラテンごの ラワーレ（あらう）から。さいしょは あらう ための うつわの ことだった',
    box: '0 0 320 150',
    svg: `<path class="white" d="M40 60H150Q146 110 95 110Q44 110 40 60Z"/><path class="ln" d="M40 60H150Q146 110 95 110Q44 110 40 60Z"/><path ${W} d="M52 70H138Q132 100 95 100Q58 100 52 70Z"/>
      ${T(95, 136, 'あらう うつわ', 'tx-s')}${T(230, 66, 'ラワーレ', 'tx')}${T(230, 88, '＝ あらう', 'tx')}${T(230, 120, '14せいきから', 'tx-s')}`,
  };

  F['toilet-w-wc'] = {
    alt: 'ダブリューシーは ウォーター・クローゼット、みずの こべやの りゃく。さいしょの きろくは 1736ねん',
    box: '0 0 320 160',
    svg: `<rect class="white" x="30" y="30" width="90" height="100" rx="4"/><rect class="ln" x="30" y="30" width="90" height="100" rx="4"/>${loo(48, 60, .8)}
      ${T(75, 150, 'みずの こべや', 'tx-s')}${T(220, 70, 'ウォーター', 'tx')}${T(220, 92, 'クローゼット', 'tx')}${T(220, 128, '1736ねん', 'tx-s')}`,
  };

  F['toilet-w-kawaya'] = {
    alt: 'かわやは にほんしょきにも でて くる ふるい ことば。もとおり のりながは、かわの うえで ようを たす「かわや（河屋）」と かんがえた',
    box: '0 0 320 170',
    svg: `<path class="blue" d="M0 120Q80 110 160 120T320 120V170H0Z" style="opacity:.6"/>
      <path class="ln" d="M120 120V86M200 120V86" style="stroke-width:3"/><rect class="brown" x="110" y="80" width="100" height="8"/>
      <path class="pale" d="M120 80V40H200V80Z"/><path class="ln" d="M120 80V40H200V80Z"/><path class="brown" d="M112 40L160 18L208 40Z"/><path class="ln thin" d="M112 40L160 18L208 40Z"/>
      ${T(160, 160, 'かわの うえの こや？', 'tx')}`,
  };

  F['toilet-w-two-theories'] = {
    alt: 'かわやの 2つの せつ。かわの うえに たてた かわや（河屋）と、いえの そばの こや かわや（側屋）',
    box: '0 0 320 170',
    svg: `<path class="blue" d="M10 110Q50 104 90 110T150 110V140H10Z" style="opacity:.6"/><rect class="pale" x="54" y="62" width="50" height="40"/><rect class="ln thin" x="54" y="62" width="50" height="40"/><path class="ln thin" d="M60 102V112M98 102V112"/>
      ${T(80, 160, 'かわの うえ', 'tx')}
      <path class="orange" d="M176 70L216 44L256 70Z"/><path class="ln thin" d="M176 70L216 44L256 70Z"/><rect class="white" x="184" y="70" width="64" height="50"/><rect class="ln thin" x="184" y="70" width="64" height="50"/>
      <rect class="pale" x="262" y="88" width="34" height="32"/><rect class="ln thin" x="262" y="88" width="34" height="32"/>${A('M286 76L280 88')}
      ${T(240, 160, 'いえの そば', 'tx')}<path class="ln thin s-soft" d="M160 20V150"/>`,
  };

  F['toilet-w-setchin'] = {
    alt: 'せっちんは、もとは ぜんでらの べんじょ「せいちん」。そうの せっちょうが りんにんじで べんじょ そうじの かかりを した ことから、という せつが ある',
    box: '0 0 320 170',
    svg: `<path class="brown" d="M40 60L110 30L180 60Z"/><path class="ln" d="M40 60L110 30L180 60Z"/><rect class="pale" x="54" y="60" width="112" height="70"/><rect class="ln" x="54" y="60" width="112" height="70"/>
      ${person(240, 110, 1.1, 'gray')}<path class="ln" d="M262 80V136M256 136H268" />
      ${T(110, 150, 'ぜんでらの べんじょ', 'tx-s')}${T(250, 160, 'そうじの かかり', 'tx-s')}`,
  };

  F['toilet-w-otearai'] = {
    alt: 'おてあらいは「てあらい」を ていねいに いう ことば。1889ねんの しょうせつに「おてあらいで ございますか」と でて くる',
    box: '0 0 320 150',
    svg: `<rect class="yellow" x="20" y="44" width="50" height="50" rx="8"/><rect class="ln" x="20" y="44" width="50" height="50" rx="8"/>${T(45, 76, 'お', 'tx-b')}
      ${T(90, 76, '＋', 'tx-b')}<rect class="pale" x="110" y="44" width="110" height="50" rx="8"/><rect class="ln" x="110" y="44" width="110" height="50" rx="8"/>${T(165, 76, 'てあらい', 'tx')}
      ${T(270, 66, 'ていねい', 'tx')}${T(270, 86, 'に いう', 'tx-s')}${T(160, 130, '1889ねんの しょうせつにも', 'tx-s')}`,
  };

  F['toilet-w-names'] = {
    alt: 'いまは トイレ、おてあらい、けしょうしつ。むかしは はばかり、せっちん、こうか、とうす、せいちん とも いった',
    box: '0 0 320 170',
    svg: `${['トイレ', 'おてあらい', 'けしょうしつ'].map((n, i) => `<rect class="yellow" x="${14 + i * 100}" y="30" width="92" height="36" rx="8"/><rect class="ln thin" x="${14 + i * 100}" y="30" width="92" height="36" rx="8"/>${T(60 + i * 100, 53, n, 'tx-k')}`).join('')}
      ${T(160, 20, 'いま', 'tx-s')}${T(160, 92, 'むかし', 'tx-s')}
      ${['はばかり', 'せっちん', 'こうか', 'とうす', 'せいちん'].map((n, i) => `<rect class="pale" x="${8 + i * 62}" y="102" width="56" height="30" rx="6"/><rect class="ln thin" x="${8 + i * 62}" y="102" width="56" height="30" rx="6"/>${T(36 + i * 62, 122, n, 'tx-s')}`).join('')}`,
  };

  F['toilet-w-look'] = {
    alt: 'えきや おみせの あんないの ひょうじで、トイレ、おてあらい、けしょうしつ、ダブリューシーの どれが かいて あるか あつめて くらべる',
    box: '0 0 320 170',
    svg: `${['トイレ', 'おてあらい', 'けしょうしつ', 'ダブリューシー'].map((n, i) => {
      const x = 16 + (i % 2) * 150, y = 26 + Math.floor(i / 2) * 56;
      return `<rect class="green" x="${x}" y="${y}" width="138" height="40" rx="6"/><rect class="ln thin" x="${x}" y="${y}" width="138" height="40" rx="6"/>${T(x + 69, y + 26, n, 'tx-w')}`;
    }).join('')}${T(160, 160, 'どれが おおいかな？', 'tx')}`,
  };
})();
