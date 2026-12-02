// ふく (2): れきし（あさ → ひとが つくる いと）と ことば（ふく、きもの、ワイシャツ、ティーシャツ…）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const timeline = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const OR = '#e09d62', BL = '#6a98bd', RD = '#c9634e', GR = '#2e8a63', BR = '#b0835a';
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const f1 = v => Math.round(v * 10) / 10;
  const TS = 'M-22 0L-8 -4Q0 6 8 -4L22 0L42 14L32 30L22 22L22 70L-22 70L-22 22L-32 30L-42 14Z';
  const tee = (cx, y, s, cls = 'pink') => `<g transform="translate(${cx} ${y}) scale(${s})"><path class="${cls}" d="${TS}"/><path class="ln thin" d="${TS}"/></g>`;
  const SH = 'M-22 0L-8 -4L0 10L8 -4L22 0L44 60L34 64L22 30L22 76L-22 76L-22 30L-34 64L-44 60Z';
  const shirt = (cx, y, s, cls = 'white') => `<g transform="translate(${cx} ${y}) scale(${s})"><path class="${cls}" d="${SH}"/><path class="ln thin" d="${SH}M0 10V76"/>${[22, 38, 54, 70].map(v => `<circle cx="3" cy="${v}" r="1.6" class="coal"/>`).join('')}</g>`;
  const JN = 'M-24 0H24L28 90H8L0 26L-8 90H-28Z';
  const jeans = (cx, y, s) => `<g transform="translate(${cx} ${y}) scale(${s})"><path class="blue" d="${JN}"/><path class="ln thin" d="${JN}M-24 10H24M0 10V26"/></g>`;
  const cocoon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="13" class="white"/><ellipse class="ln thin" cx="0" cy="0" rx="22" ry="13"/><path class="ln thin s-soft" d="M-14 -6q14 8 28 0M-16 2q16 8 32 0M-12 8q12 5 24 0"/></g>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="12"/><circle class="ln thin" cx="0" cy="-60" r="12"/><path class="${cls}" d="M-13 -45h26l4 40h-34Z"/><path class="ln thin" d="M-13 -45h26l4 40h-34Z"/><path class="ln thin" d="M-7 -5v28M7 -5v28"/></g>`;
  const thread = (d, col = '#8c939b', w = 1.8) => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round"/>`;
  const stocking = (x, y, s = 1, col = '#e6cf9a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0h16v70q0 8 8 12l10 4q6 4 0 10h-26q-8 0-8-10Z" style="fill:${col};opacity:.85"/><path class="ln thin" d="M-8 0h16v70q0 8 8 12l10 4q6 4 0 10h-26q-8 0-8-10Z"/></g>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26q14 12 10 24q-2 10-10 12q-8-2-10-12q-2-8 6-14q0 6 4 6q2-8 0-16Z" style="fill:#e09d62"/><path d="M0 -6q6 4 4 10q-2 4-4 4q-2 0-4-4q0-6 4-10Z" style="fill:#e5b844"/></g>`;
  const flax = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-80M0 -50l-12-10M0 -62l12-10" style="fill:none;stroke:#2e8a63;stroke-width:2.2"/>${[[-12, -60], [12, -72], [0, -84]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" style="fill:#6a98bd"/>`).join('')}</g>`;

  // ================= れきし =================
  F['clothes-history'] = timeline([
    { y: '3まんねんまえ', t: 'やせいの あまを よって そめる', c: 'green' },
    { y: '1884ねん', t: 'シャルドネ：ひとの つくる きぬ', c: 'yellow' },
    { y: '1892ねん', t: 'ビスコース：きから いと', c: 'yellow' },
    { y: '1935ねん', t: 'カロザース：ナイロン', c: 'blue' },
    { y: '1939ねん', t: 'さくらだ いちろう：ビニロン', c: 'red' },
    { y: '1941ねん', t: 'イギリスで ポリエステル', c: 'blue' },
  ], 'ふくの いとの れきし。3まんねんまえの あまから、1884ねんの ひとの つくる きぬ、1892ねんの ビスコース、1935ねんの ナイロン、1939ねんの ビニロン、1941ねんの ポリエステルへ');

  F['ch-flax'] = {
    alt: 'やく 3まんねんまえの ほらあなから、よって そめて むすんだ やせいの あまの せんいが みつかった',
    box: '0 0 320 190',
    svg: `
      <path class="gray" d="M10 170Q20 40 160 30Q300 40 310 170Z" opacity=".6"/><path class="ln thin" d="M10 170Q20 40 160 30Q300 40 310 170"/>
      ${flax(70, 160, 1)}${flax(90, 160, 0.85)}
      ${A('M110 110h30')}
      ${thread('M150 90C170 80 175 110 195 100S220 80 240 95', '#c9634e', 2.4)}${thread('M152 96C172 86 177 116 197 106S222 86 242 101', '#8f83bf', 2.4)}
      <circle cx="244" cy="98" r="5" style="fill:none;stroke:#7d7b74;stroke-width:2"/>
      ${T(196, 134, 'よって・そめて・むすぶ', 'tx-s')}
      ${T(160, 160, 'ジョージアの ほらあな', 'tx-s')}${T(160, 182, 'やく 3まんねんまえ', 'tx')}`,
  };

  F['ch-japan-bast'] = {
    alt: 'にほんでは もめんが ひろまる えどじだいより まえ、あさや こうぞ、ふじの つるの かわの せんいで ぬのを おった',
    box: '0 0 320 190',
    svg: `
      ${[['あさ', 50], ['こうぞ', 120], ['ふじ', 190]].map(([n, x], i) => `<path d="M${x} 120V${50 + i * 6}" style="stroke:#2e8a63;stroke-width:3"/>${[0, 1, 2].map(k => `<ellipse cx="${x + (k % 2 ? 9 : -9)}" cy="${62 + i * 6 + k * 18}" rx="9" ry="4" style="fill:#2e8a63"/>`).join('')}${T(x, 140, n, 'tx-s')}`).join('')}
      ${A('M216 90h24')}
      <rect x="248" y="58" width="56" height="64" style="fill:#e6cf9a"/>${Array.from({ length: 7 }, (_, i) => L(`M${252 + i * 8} 58v64`, 'thin s-soft')).join('')}${L('M248 58h56v64h-56Z')}
      ${T(276, 140, 'ぬの', 'tx-s')}
      ${T(160, 176, 'もめんが ひろまる えどじだいより まえ', 'tx-s')}`,
  };

  F['ch-silkworm'] = {
    alt: 'きぬは かいこが はく いと。シャルドネは パスツールと かいこの びょうきを しらべたことから、ひとの てで きぬを つくろうと した',
    box: '0 0 320 180',
    svg: `
      <path class="white" d="M30 100q10-22 30-20q20-2 30 14q8 12 0 16h-56q-8-2-4-10Z"/><path class="ln thin" d="M30 100q10-22 30-20q20-2 30 14q8 12 0 16h-56q-8-2-4-10Z"/>
      ${cocoon(130, 98, 1.1)}${T(80, 140, 'かいこと まゆ', 'tx-s')}
      <circle cx="232" cy="74" r="26" class="glass"/><circle class="ln" cx="232" cy="74" r="26"/><path class="ln" d="M250 92l20 20"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${222 + (i % 2) * 16}" cy="${66 + (i >> 1) * 14}" r="3" style="fill:#8f83bf"/>`).join('')}
      ${T(240, 140, 'かいこの びょうきを しらべる', 'tx-s')}
      ${T(160, 168, '→ きぬを ひとの てで つくれないか', 'tx-s')}`,
  };

  F['ch-chardonnet'] = {
    alt: '1884ねん、シャルドネは セルロースの えきを ほそい ガラスの くだから おしだして いとを つくり、1889ねんの パリばんぱくで みせた',
    box: '0 0 320 190',
    svg: `
      <path class="pale" d="M20 30h100v40l-40 16h-20l-40-16Z"/><path class="ln thin" d="M20 30h100v40l-40 16h-20l-40-16Z"/>
      ${T(70, 54, 'セルロースの えき', 'tx-s')}
      <rect class="glass" x="66" y="86" width="8" height="40"/><rect class="ln thin" x="66" y="86" width="8" height="40"/>
      ${thread('M70 126C70 150 100 160 140 160')}
      ${A('M88 106h-10')}${T(96, 110, 'ほそい ガラスの くだ', 'tx-s', 'start')}
      ${T(70, 182, '1884ねん とっきょ', 'tx-s')}
      <path class="yellow" d="M210 120h90v40h-90Z"/><path class="ln thin" d="M210 120h90v40h-90Z"/><path class="red" d="M206 120l49-40l49 40Z"/><path class="ln thin" d="M206 120l49-40l49 40Z"/>
      ${T(255, 182, '1889ねん パリばんぱく', 'tx-s')}`,
  };

  F['ch-flammable'] = {
    alt: 'さいしょの ひとの つくる きぬ（しょうさん セルロース）は とても もえやすかった。こうじょうの ひとは「しゅうとめの きぬ」と よんだ',
    box: '0 0 320 170',
    svg: `
      ${thread('M40 110C80 90 120 130 160 110S240 90 280 110', '#f0e2b0', 6)}${thread('M40 110C80 90 120 130 160 110S240 90 280 110', '#b0835a', 1)}
      ${flame(230, 100, 1.4)}
      ${T(160, 40, 'とても もえやすい', 'tx')}
      ${T(160, 150, 'よびな：しゅうとめの きぬ', 'tx-s')}`,
  };

  F['ch-viscose'] = {
    alt: '1892ねん、イギリスの クロス、ベバン、ビードルが ビスコースの とっきょを とった。きの セルロースを とかした えきを あなから かためる えきへ おしだすと いとに なる',
    box: '0 0 320 190',
    svg: `
      <path class="green" d="M40 30l-24 50h48Z"/><path class="ln thin" d="M40 30l-24 50h48Z"/><rect class="brown" x="35" y="80" width="10" height="20"/>
      ${A('M70 70h24')}
      <path class="pale" d="M100 40h68v40l-24 16h-20l-24-16Z"/><path class="ln thin" d="M100 40h68v40l-24 16h-20l-24-16Z"/>${T(134, 64, 'ビスコース', 'tx-s')}
      ${box(110, 124, 150, 40, 'glass', 4)}
      ${[0, 1, 2].map(i => thread(`M${130 + i * 4} 96V144Q${130 + i * 4} 152 ${180 + i * 4} 152H300`, '#7d7b74', 1.4)).join('')}
      ${T(185, 182, 'かためる えきの なかで いとに', 'tx-s')}
      ${T(250, 50, '1892ねん とっきょ', 'tx-s')}`,
  };

  F['ch-rayon-name'] = {
    alt: '「レーヨン」と いう なまえは 1924ねんに アメリカで つくられた。にほんでも いちばん はやく つくられた かがく せんい',
    box: '0 0 320 170',
    svg: `
      ${box(100, 30, 120, 70, 'white', 4)}<circle cx="114" cy="44" r="4" class="ln thin"/>
      ${T(160, 72, 'レーヨン', 'tx-b')}
      ${T(160, 130, '1924ねん アメリカで なまえが できる', 'tx-s')}
      ${T(160, 152, 'にほんで さいしょの かがく せんい', 'tx-s')}`,
  };

  const mol6 = (x, y, col) => `${Array.from({ length: 6 }, (_, i) => `<circle cx="${x + i * 12}" cy="${y + (i % 2 ? 6 : -6)}" r="5" style="fill:${col}"/>`).join('')}${L(`M${x} ${y - 6}${Array.from({ length: 5 }, (_, i) => `L${x + (i + 1) * 12} ${y + (i % 2 ? -6 : 6)}`).join('')}`)}`;
  F['ch-nylon-66'] = {
    alt: '1935ねん、カロザースは アジピンさんと ヘキサメチレンジアミンから あたらしい いとの もとを つくった。どちらも たんそが 6つ なので「66」',
    box: '0 0 320 200',
    svg: `
      ${mol6(26, 50, '#7d7b74')}${T(56, 86, 'アジピンさん', 'tx-s')}${T(56, 102, 'たんそ 6つ', 'tx-s')}
      ${T(160, 56, '＋', 'tx-b')}
      ${mol6(204, 50, BL)}${T(234, 86, 'ヘキサメチレン', 'tx-s')}${T(234, 102, 'ジアミン たんそ 6つ', 'tx-s')}
      ${A('M160 112v16')}
      ${[0, 1, 2, 3].map(i => `${mol6(16 + i * 74, 150, i % 2 ? BL : '#7d7b74')}`).join('')}
      ${T(160, 188, 'つながって ナイロン「66」（1935ねん）', 'tx-s')}`,
  };

  F['ch-stockings'] = {
    alt: '1940ねん5がつ15にち、ナイロンの ストッキングが アメリカじゅうで うりだされ、その ひだけで やく 80まんそく うれた',
    box: '0 0 320 190',
    svg: `
      ${box(200, 40, 100, 110, 'white', 4)}${stocking(230, 56, 0.7)}${stocking(262, 56, 0.7)}
      ${[0, 1, 2, 3].map(i => person(40 + i * 38, 136, 0.75, ['blue', 'red', 'green', 'purple'][i])).join('')}
      ${T(160, 26, '1940ねん5がつ15にち', 'tx')}
      ${T(98, 180, 'その ひだけで やく 80まんそく', 'tx-s')}
      ${T(250, 176, 'ひるまでに うりきれ', 'tx-s')}`,
  };

  F['ch-silk-replace'] = {
    alt: 'それまでの ストッキングは きぬ（にほんの きぬ）。ナイロンは その かわりと して つくられた',
    box: '0 0 320 170',
    svg: `
      ${cocoon(60, 60, 1)}${stocking(60, 80, 0.6, '#fbfaf5')}${T(60, 150, 'きぬ', 'tx-s')}
      <path d="M110 100h100" style="fill:none;stroke:${OR};stroke-width:3" marker-end="url(#ah)"/>
      ${T(160, 88, 'かわりに', 'tx-s')}
      ${stocking(260, 50, 0.8)}${T(260, 150, 'ナイロン', 'tx-s')}`,
  };

  F['ch-parachute'] = {
    alt: '1941ねんに アメリカが せんそうに くわわると、ナイロンは ぐんに まわされ、1942ねんには ほとんどが パラシュートと タイヤの コードに なった',
    box: '0 0 320 190',
    svg: `
      <path class="white" d="M30 70Q100 0 170 70Z"/><path class="ln thin" d="M30 70Q100 0 170 70Z"/>${L('M30 70Q65 56 100 70Q135 56 170 70', 'thin')}
      ${L('M30 70L100 130M100 70V130M170 70L100 130', 'thin')}${person(100, 168, 0.55, 'green')}
      <circle cx="250" cy="100" r="44" class="coal"/><circle cx="250" cy="100" r="20" class="gray"/><circle class="ln thin" cx="250" cy="100" r="20"/>
      ${T(100, 186, 'パラシュート', 'tx-s')}${T(250, 166, 'タイヤの なかの コード', 'tx-s')}`,
  };

  F['ch-polyester'] = {
    alt: '1941ねん、イギリスの ウィンフィールドと ディクソンが さいしょの ポリエステルの せんい「テリレン」を つくった。1951ねん、アメリカで「ダクロン」の スーツが うりだされた',
    box: '0 0 320 190',
    svg: `
      <path class="glass" d="M50 30h20v40l24 50h-68l24-50Z"/><path class="ln thin" d="M50 30h20v40l24 50h-68l24-50Z"/><path class="blue" d="M34 104h52l8 16h-68Z" opacity=".8"/>
      ${T(60, 146, '1941ねん イギリス', 'tx-s')}${T(60, 162, 'テリレン', 'tx-s')}
      ${A('M120 80h40')}
      <path class="gray" d="M210 30l20 16l20-16l26 10l-6 90h-80l-6-90Z"/><path class="ln thin" d="M210 30l20 16l20-16l26 10l-6 90h-80l-6-90ZM230 46v84"/><path class="white" d="M220 34l10 30l10-30Z"/>
      ${T(232, 146, '1951ねん アメリカ', 'tx-s')}${T(232, 162, 'ダクロンの スーツ', 'tx-s')}`,
  };

  F['ch-vinylon'] = {
    alt: '1939ねん、きょうと ていこく だいがくの さくらだ いちろうらが にほんの ぎじゅつで はじめての ごうせい せんい ビニロンを かんせいさせた。1950ねんに クラレが ほんかくてきに つくりはじめた',
    box: '0 0 320 190',
    svg: `
      ${person(70, 124, 0.9, 'gray')}<path class="glass" d="M100 76h14v20l10 22h-34l10-22Z"/><path class="ln thin" d="M100 76h14v20l10 22h-34l10-22Z"/>
      ${T(80, 162, '1939ねん さくらだ いちろう', 'tx-s')}
      ${A('M150 90h30')}
      <rect class="gray" x="200" y="60" width="96" height="60"/><path class="gray" d="M200 60l24-20v20l24-20v20l24-20v20"/><path class="ln thin" d="M200 120V60l24-20v20l24-20v20l24-20v20h24v60Z"/>
      ${T(248, 158, '1950ねん こうじょうで', 'tx-s')}
      ${T(160, 184, 'ビニロン：にほんの ぎじゅつで はじめての ごうせい せんい', 'tx-s')}`,
  };

  F['clothes-ch-people'] = timeline([
    { y: 'やく3まんねんまえ', t: 'ほらあなの ひとびと', t2: 'あまを よって そめる', c: 'green' },
    { y: '1884ねん', t: 'シャルドネ', t2: 'ひとの つくる きぬ', c: 'yellow' },
    { y: '1892ねん', t: 'クロス・ベバン・ビードル', t2: 'ビスコース', c: 'yellow' },
    { y: '1935ねん', t: 'カロザース', t2: 'ナイロン66', c: 'blue' },
    { y: '1939ねん', t: 'さくらだ いちろう', t2: 'ビニロン', c: 'red' },
    { y: '1941ねん', t: 'ウィンフィールドと ディクソン', t2: 'ポリエステル', c: 'blue' },
  ], 'すこしずつ いまの いとに した ひとたち：ほらあなの ひとびと、シャルドネ、クロスと ベバンと ビードル、カロザース、さくらだ いちろう、ウィンフィールドと ディクソン');

  F['clothes-ch-look'] = {
    alt: 'いえの ふくの タグで レーヨン、ナイロン、ポリエステル、アクリルの なまえを さがし、うまれた じゅんに ならべて みる',
    box: '0 0 320 170',
    svg: `
      ${['レーヨン', 'ナイロン', 'ポリエステル', 'アクリル'].map((n, i) => `${box(12 + i * 76, 40, 70, 44, 'white', 3)}${T(47 + i * 76, 67, n, 'tx-s')}`).join('')}
      ${T(160, 120, 'どれが さきに うまれた？', 'tx')}
      ${T(160, 146, 'タグを みて ならべて みよう', 'tx-s')}`,
  };

  // ================= ことば =================
  F['clothes-words'] = {
    alt: 'ワイシャツの ワイは えいごの ホワイト（しろい）が なまった もの。ティーシャツは ひろげると ティーの もじの かたち',
    box: '0 0 320 190',
    svg: `
      ${shirt(80, 30, 1.1, 'white')}
      ${T(80, 140, 'ホワイト シャツ', 'tx-s')}${T(80, 160, '→ ワイシャツ', 'tx')}
      ${tee(240, 40, 1.1, 'pink')}
      <path d="M200 50h80M240 50v70" style="fill:none;stroke:${RD};stroke-width:3;stroke-dasharray:6 4"/>
      ${T(240, 140, 'ティーの もじの かたち', 'tx-s')}${T(240, 160, '→ ティーシャツ', 'tx')}`,
  };

  F['cw-fuku-reading'] = {
    alt: '「ふく」は ちゅうごくから きた かんじの よみかた（おんよみ）。いみは「みに つける もの」と「つきしたがう」',
    box: '0 0 320 170',
    svg: `
      ${box(110, 20, 100, 56, 'pale')}${T(160, 46, 'ふく（かんおん）', 'tx-s')}${T(160, 66, 'ぶく（ごおん）', 'tx-s')}
      ${L('M160 76v14M80 90h160M80 90v12M240 90v12')}
      ${box(20, 104, 120, 44)}${T(80, 124, 'みに つける もの', 'tx-s')}${T(80, 140, '（ようふく）', 'tx-s')}
      ${box(180, 104, 120, 44)}${T(240, 124, 'つきしたがう', 'tx-s')}${T(240, 140, '（ふくじゅう）', 'tx-s')}`,
  };

  F['cw-fuku-origin'] = {
    alt: 'しらかわ しずかの せつでは、「ふく」の じは もとは したがって つかえる ぎしきを あらわした。「みに つける」は あとから ひろがった いみ',
    box: '0 0 320 196',
    svg: `
      <g transform="translate(70 120)"><circle class="pale" cx="14" cy="-46" r="11"/><circle class="ln thin" cx="14" cy="-46" r="11"/><path class="gray" d="M-20 -40q20-6 30 0l10 20h-44Z"/><path class="ln thin" d="M-20 -40q20-6 30 0l10 20h-44Z"/><path class="ln thin" d="M-18 -20l-6 20M14 -20l6 20"/></g>
      <ellipse cx="124" cy="112" rx="20" ry="6" class="brown"/><ellipse class="ln thin" cx="124" cy="112" rx="20" ry="6"/>
      ${T(80, 166, 'したがって つかえる', 'tx-s')}
      ${A('M150 90h30')}
      ${person(240, 130, 0.9, 'pink')}
      ${T(240, 166, 'みに つける', 'tx-s')}
      ${T(160, 186, 'しらかわ しずかの せつ（ほかの せつも ある）', 'tx-s')}`,
  };

  F['cw-kimono'] = {
    alt: '「きもの」は もとは きる もの ぜんぶの こと。ようふくが はいって きてから、それと くべつして わふくの ことに なった',
    box: '0 0 320 190',
    svg: `
      <ellipse cx="80" cy="90" rx="66" ry="56" class="pale"/><ellipse class="ln thin" cx="80" cy="90" rx="66" ry="56"/>
      ${tee(60, 66, 0.5, 'pink')}${shirt(100, 62, 0.45, 'white')}<path class="red" d="M70 104l10 6l10-6v22h-20Z"/><path class="ln thin" d="M70 104l10 6l10-6v22h-20Z"/>
      ${T(80, 166, 'もと：きる もの ぜんぶ', 'tx-s')}
      ${A('M152 90h20')}
      <ellipse cx="216" cy="70" rx="30" ry="30" class="red" opacity=".5"/><ellipse class="ln thin" cx="216" cy="70" rx="30" ry="30"/>${T(216, 74, 'わふく', 'tx-s')}
      <ellipse cx="282" cy="110" rx="30" ry="30" class="blue" opacity=".5"/><ellipse class="ln thin" cx="282" cy="110" rx="30" ry="30"/>${T(282, 114, 'ようふく', 'tx-s')}
      ${T(240, 166, 'いま：きもの＝わふく', 'tx-s')}`,
  };

  F['cw-yofuku-wafuku'] = timeline([
    { y: '1867ねん', t: 'にっきに「ようふく」の ことば', c: 'blue' },
    { y: 'めいじの はじめ', t: '「せいようふく」が ひろまり、', t2: 'りゃくして「ようふく」', c: 'blue' },
    { y: 'めいじ', t: 'それまでの ふくを「わふく」と よぶ', c: 'red' },
    { y: 'いま', t: '「きもの」＝わふくの いみにも', c: 'red' },
  ], '1867ねんの にっきに ようふくの ことばが みえ、めいじの はじめに せいようふくを りゃくした ようふくが ひろまり、それまでの ふくを わふくと よぶように なった');

  F['cw-cloth'] = {
    alt: 'えいごの クローズ（ふく）は、ふるい えいごの クラス（ぬの）の ふくすうの かたちから きた',
    box: '0 0 320 170',
    svg: `
      ${[0, 1, 2].map(i => `<rect x="${24 + i * 30}" y="${50 + i * 6}" width="40" height="60" rx="3" class="${['yellow', 'pink', 'green'][i]}"/><rect class="ln thin" x="${24 + i * 30}" y="${50 + i * 6}" width="40" height="60" rx="3"/>`).join('')}
      ${T(70, 140, 'クラス（ぬの）が いくつも', 'tx-s')}
      ${A('M150 86h30')}
      ${tee(250, 50, 0.95, 'yellow')}
      ${T(250, 140, 'クローズ（ふく）', 'tx-s')}`,
  };

  F['cw-yshirt'] = {
    alt: 'ワイシャツは えいごの ホワイト シャツ（しろい シャツ）が なまった ことば。えりの かたちが ワイの もじに みえるから では ない',
    box: '0 0 320 190',
    svg: `
      ${shirt(90, 30, 1.2, 'white')}
      ${T(90, 150, 'ホワイト シャツ', 'tx')}${T(90, 172, '（しろい シャツ）', 'tx-s')}
      ${A('M160 80h30')}
      ${T(250, 74, 'ワイ シャツ', 'tx-b')}
      ${T(250, 110, 'えりの かたちの', 'tx-s')}${T(250, 128, 'ワイ では ない', 'tx-s')}
      ${T(250, 160, '1915ねんの しょうせつに', 'tx-s')}`,
  };

  F['cw-tshirt'] = {
    alt: 'ティーシャツは たいらに おくと ティーの もじの かたちに みえるので その なまえ。えいごでの きろくは 1920ねんから',
    box: '0 0 320 190',
    svg: `
      ${tee(160, 36, 1.5, 'pink')}
      <path d="M100 46h120M160 46v100" style="fill:none;stroke:${RD};stroke-width:4;stroke-dasharray:8 5"/>
      ${T(160, 176, 'たいらに おくと ティーの もじ（1920ねん〜）', 'tx-s')}`,
  };

  F['cw-zubon'] = {
    alt: 'ズボンは フランスごの ジュポン（ペチコート）から と いわれるが、はっきり しない。ばくまつから つかわれた',
    box: '0 0 320 180',
    svg: `
      <path class="white" d="M40 40h50l14 90h-78Z"/><path class="ln thin" d="M40 40h50l14 90h-78Z"/><path class="ln thin s-soft" d="M34 100q30 10 64 0"/>
      ${T(66, 152, 'ジュポン（ペチコート）', 'tx-s')}
      ${T(160, 90, '？', 'tx-b')}${A('M130 96h56')}
      <path class="brown" d="M220 40h50l4 90h-20l-9-60l-9 60h-20Z"/><path class="ln thin" d="M220 40h50l4 90h-20l-9-60l-9 60h-20Z"/>
      ${T(245, 152, 'ズボン', 'tx-s')}
      ${T(160, 174, 'いみの つながりは はっきり しない', 'tx-s')}`,
  };

  F['cw-jeans'] = {
    alt: 'ジーンズは イタリアの まち ジェノバの ぬの から、デニムは フランスの まち ニームの サージ（ぬの）から きた なまえ',
    box: '0 0 320 190',
    svg: `
      <path class="pale" d="M20 60q40-30 90-20q50-10 100 10q60 0 90 30v70q-60 20-140 10q-90 10-140-20Z" opacity=".7"/>
      <circle cx="96" cy="100" r="6" class="red"/>${T(96, 124, 'ニーム', 'tx-s')}${T(96, 140, '（フランス）', 'tx-s')}
      <circle cx="200" cy="90" r="6" class="red"/>${T(200, 114, 'ジェノバ', 'tx-s')}${T(200, 130, '（イタリア）', 'tx-s')}
      ${jeans(278, 66, 0.7)}
      ${T(96, 172, '→ デニム', 'tx')}${T(220, 172, '→ ジーンズ', 'tx')}`,
  };

  F['cw-sweater'] = {
    alt: 'セーターは えいごの スウェター。もとは あせ（スウェット）を かかせる もの。ウールの うわぎの いみは 1882ねんから、ボートこぎの せんしゅが れんしゅうで きた',
    box: '0 0 320 180',
    svg: `
      <path class="brown" d="M30 130q100 20 200 0l-20 20h-160Z"/><path class="ln thin" d="M30 130q100 20 200 0l-20 20h-160Z"/>
      <g transform="translate(130 128)"><circle class="pale" cx="0" cy="-56" r="11"/><circle class="ln thin" cx="0" cy="-56" r="11"/><path class="green" d="M-16 -44h32l6 30h-44Z"/><path class="ln thin" d="M-16 -44h32l6 30h-44Z"/><path class="ln" d="M-30 -30l60-16"/></g>
      <path d="M150 64q4 6 0 8q-4-2 0-8Z" style="fill:#6a98bd"/><path d="M158 74q4 6 0 8q-4-2 0-8Z" style="fill:#6a98bd"/>
      ${T(250, 60, 'スウェット＝あせ', 'tx-s')}${T(250, 80, 'あせを かかせる もの', 'tx-s')}
      ${T(160, 174, '1882ねん ボートこぎの れんしゅう', 'tx-s')}`,
  };

  F['cw-sebiro'] = {
    alt: 'せびろは あてじで、なまえの もとは わからない。せなかの はばが ひろい から、シビル クローズ（しみんの ふく）から、ロンドンの サヴィル ロウから、などの せつが ある',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M140 60l20 16l20-16l26 10l-6 100h-80l-6-100Z"/><path class="ln thin" d="M140 60l20 16l20-16l26 10l-6 100h-80l-6-100ZM160 76v94"/><path class="white" d="M150 64l10 30l10-30Z"/>
      ${box(10, 20, 110, 40, 'pale', 14)}${T(65, 44, 'せなかが ひろい？', 'tx-s')}
      ${box(200, 20, 110, 40, 'pale', 14)}${T(255, 44, 'シビル クローズ？', 'tx-s')}
      ${box(200, 110, 110, 40, 'pale', 14)}${T(255, 134, 'サヴィル ロウ？', 'tx-s')}
      ${T(160, 192, 'どれも たしかでは ない', 'tx-s')}`,
  };

  F['clothes-cw-look'] = {
    alt: 'ティーシャツを ゆかに たいらに おいて ティーの もじに みえるか、おみせの ワイシャツうりばで しろく ない ワイシャツが どれくらい あるかを みる',
    box: '0 0 320 180',
    svg: `
      ${tee(70, 40, 0.95, 'yellow')}<path d="M32 48h76M70 48v62" style="fill:none;stroke:${RD};stroke-width:3;stroke-dasharray:6 4"/>
      ${T(70, 150, 'ティーに みえる？', 'tx-s')}
      ${L('M170 30h130', 'ln')}
      ${['white', 'blue', 'pink', 'white'].map((c, i) => shirt(186 + i * 34, 40, 0.42, c)).join('')}
      ${T(236, 150, 'しろく ない ワイシャツも？', 'tx-s')}`,
  };
})();
