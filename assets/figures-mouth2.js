// くちと した（きほん mob-・みらい mtb-・あじの れきし mth-）の絵。部品は figures-kit2.js。（したの ちず・つばは figures-mouth-breath.js）
// 色の約束：くちびる＝あか、は＝しろ、した＝ピンク、つば＝みずいろ、みらい＝きいろの つぶ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, chip, flow, ok, ng, bar, say } = window.AHA_KIT2;
  const LIP = '#c9634e', TONGUE = '#e88f99', TOOTH = '#ffffff', SPIT = '#9cc8e0', BUD = '#e5b844';
  // ひらいた くち（まえから）
  const mouth = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse rx="70" ry="44" style="fill:${LIP}"/><ellipse rx="60" ry="34" style="fill:#7a2f2a"/>
      ${[-45, -27, -9, 9, 27].map(t => `<rect x="${t}" y="-34" width="16" height="14" rx="3" style="fill:${TOOTH}"/>`).join('')}
      ${[-36, -18, 0, 18].map(t => `<rect x="${t}" y="20" width="16" height="12" rx="3" style="fill:${TOOTH}"/>`).join('')}
      <ellipse cx="0" cy="12" rx="40" ry="18" style="fill:${TONGUE}"/></g>`;
  // した（うえから）
  const tongue = (x, y, s = 1, buds = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-50 -60Q-56 40 0 70Q56 40 50 -60Z" style="fill:${TONGUE}"/><path d="M0 -55V50" class="ln thin" style="fill:none"/>
      ${buds ? [[-30, 30], [-20, 0], [20, -10], [30, 25], [-10, 45], [12, 50], [-35, -30], [35, -35], [0, 20], [-15, -40], [18, -45]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" style="fill:#f4b9c0"/>`).join('') : ''}</g>`;
  // みらい（つぼみの かたち）
  const bud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -40Q36 -30 34 10Q30 40 0 40Q-30 40 -34 10Q-36 -30 0 -40Z" style="fill:${BUD}"/>
      ${[-20, -10, 0, 10, 20].map(t => `<path d="M${t} 36Q${t * 0.6} 0 0 -36" style="fill:none;stroke:#c99a2e;stroke-width:2"/>`).join('')}<circle cx="0" cy="-40" r="5" style="fill:#fffaf0;stroke:#c99a2e"/></g>`;
  const rice = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-30 0Q-30 30 0 30Q30 30 30 0Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><ellipse cx="0" cy="0" rx="26" ry="8" style="fill:#f7f3e8"/></g>`;

  // ---------- きほん ----------
  F['mouth-basics'] = {
    alt: 'くちの なかには、かむ は、たべものを うごかす した、たべものを やわらかく する つばが ある',
    svg: `${mouth(120, 96, 1)}${T(250, 52, 'は：かむ', 'tx-s')}${T(250, 102, 'した：うごかす', 'tx-s')}${T(250, 152, 'つば：ぬらす', 'tx-s')}${L('M212 48L152 64')}${L('M206 98L150 108')}${L('M212 148L176 130')}${drop(176, 126, 0.9, SPIT)}`,
  };
  F['mob-teeth'] = {
    alt: 'まえの はで かみきり、おくの はで すりつぶす',
    svg: `${mouth(160, 86, 1)}${T(70, 170, 'まえ：かみきる', 'tx-s')}${T(250, 170, 'おく：すりつぶす', 'tx-s')}`,
  };
  F['mob-tongue'] = {
    alt: 'したは ほとんどが きんにく。たべものを うごかして、かむのと のみこむのを たすける',
    svg: `${tongue(100, 90, 0.9)}${A('M60 90q40 -40 80 0')}${chip(240, 70, 'かむ', C.grayL, 28)}${chip(240, 140, 'のみこむ', C.grayL, 30)}${sub('したは きんにくで できて いる', 192)}`,
  };
  F['mob-talk'] = {
    alt: 'したは、ことばの おとを はっきり つくるのにも つかう',
    svg: `${face(100, 90, 2.2, { mouth: 'open' })}<rect x="170" y="56" width="120" height="50" rx="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(230, 88, 'らりるれろ')}${sub('ことばの おとも つくる', 180)}`,
  };
  F['mob-spit'] = {
    alt: 'つばは、たべかすを あらいながし、のみこみやすく し、むしばを ふせぎ、でんぷんを あまく する',
    svg: `${chip(70, 70, 'あらう', '#dcecf5', 32)}${chip(170, 70, 'のみこむ', '#dcecf5', 34)}${chip(270, 70, 'むしば', '#dcecf5', 32)}${ok(270, 70, 38)}${chip(120, 140, 'あまく', '#dcecf5', 32)}${chip(220, 140, 'あじ', '#dcecf5', 32)}${sub('つばの はたらき', 192)}`,
  };
  F['mob-rice'] = {
    alt: 'ごはんを よく かむと、つばの なかの こうそが でんぷんを わけて、あまく なる',
    svg: `${rice(70, 90)}${A('M110 100H150')}${face(195, 96, 1.4, { mouth: 'flat' })}${A('M235 100H260')}${T(285, 104, 'あまい！')}${sub('よく かむと あまく なる', 180)}`,
  };
  F['mob-look'] = {
    alt: 'みてみよう。ごはんを ひとくち、ゆっくり なんかいも かんで、あじが かわるか たしかめる',
    svg: `${rice(90, 96)}${kid(220, 50, 1, { mouth: 'flat' })}${sub('ゆっくり かんで みよう', 186)}`,
  };

  // ---------- みらい（あじを かんじる しくみ） ----------
  F['tongue-taste-buds'] = {
    alt: 'したの つぶつぶの なかに、あじを かんじる「みらい」が ある。おとなで やく 2000〜10000こ',
    svg: `${tongue(90, 96, 0.9, true)}<circle cx="70" cy="122" r="10" style="fill:none;stroke:${C.gray};stroke-width:2"/>${L('M80 120L180 100')}${bud(225, 90, 1.1)}${T(225, 160, 'みらい', 'tx-s')}`,
  };
  F['mtb-papillae'] = {
    alt: 'みらいは、したの さきと よこ、おくの つぶつぶ（にゅうとう）の なかに ある',
    svg: `${tongue(160, 90, 1, true)}${T(60, 40, 'おく', 'tx-s')}${T(60, 160, 'さき', 'tx-s')}${T(260, 100, 'よこ', 'tx-s')}${L('M74 36L118 36')}${L('M74 156L142 150')}${L('M246 96L210 90')}`,
  };
  F['mtb-cells'] = {
    alt: 'ひとつの みらいの なかには、あじを かんじる さいぼうが 50〜150こ ある',
    svg: `${bud(110, 100, 1.6)}${T(240, 80, 'さいぼう', 'tx-s')}${T(240, 104, '50〜150こ', 'tx-s')}${L('M200 90L140 96')}`,
  };
  F['mtb-renew'] = {
    alt: 'あじを かんじる さいぼうは、やく 10にちで あたらしく いれかわる',
    svg: `${bud(80, 96, 1)}${A('M130 96H190')}${T(160, 80, '10にち', 'tx-s')}${bud(240, 96, 1)}${sub('あたらしく いれかわる', 180)}`,
  };
  F['mtb-five'] = {
    alt: 'したで かんじる きほんの あじは いつつ。あまい、しおからい、すっぱい、にがい、うまみ',
    svg: `${chip(50, 90, 'あまい', '#f6e1b0', 30)}${chip(105, 140, 'しおからい', '#e4e4e4', 32)}${chip(160, 80, 'すっぱい', '#f3ec9c', 32)}${chip(215, 140, 'にがい', '#d8e2c8', 30)}${chip(270, 90, 'うまみ', '#f0d2b8', 30)}${sub('きほんの あじは いつつ', 192)}`,
  };
  F['mtb-kids'] = {
    alt: 'こどもは おとなより みらいが おおい。としを とると へって いく',
    svg: `${kid(90, 46, 1.1)}${adult(230, 40, 1)}${T(90, 180, 'おおい', 'tx-s')}${T(230, 180, 'すこし へる', 'tx-s')}`,
  };
  F['mtb-look'] = {
    alt: 'みてみよう。かがみで したを みて、さきの ほうの あかい つぶつぶを さがす',
    svg: `<rect x="40" y="30" width="110" height="140" rx="55" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/>${tongue(95, 100, 0.6, true)}${face(230, 90, 1.8, { mouth: 'open' })}${sub('かがみで つぶつぶを さがそう', 192)}`,
  };

  // ---------- あじの れきし ----------
  F['taste-history'] = {
    alt: 'むかしは、あじは よっつと かんがえられて いた。1908ねんに いけだ きくなえが うまみを みつけて、いまは いつつ',
    svg: `${chip(40, 80, 'あまい', '#f6e1b0', 24)}${chip(95, 80, 'しお', '#e4e4e4', 24)}${chip(40, 135, 'すっぱい', '#f3ec9c', 26)}${chip(95, 135, 'にがい', '#d8e2c8', 24)}${A('M135 108H185')}${chip(240, 108, 'うまみ', '#f0d2b8', 40)}${T(240, 50, '＋ひとつ', 'tx-s')}`,
  };
  F['mth-greek'] = {
    alt: 'むかしの ギリシャの デモクリトスは、あじを あまい、すっぱい、しおからい、にがいの よっつと かんがえた',
    svg: `${adult(70, 50, 1, { shirt: '#f2efe6' })}${chip(170, 70, 'あまい', '#f6e1b0', 26)}${chip(250, 70, 'すっぱい', '#f3ec9c', 28)}${chip(170, 140, 'しお', '#e4e4e4', 26)}${chip(250, 140, 'にがい', '#d8e2c8', 26)}`,
  };
  F['mth-buds'] = {
    alt: '1800ねんだいに、したの みらいが みつかった',
    svg: `${tongue(90, 90, 0.8, true)}<circle cx="210" cy="96" r="44" style="fill:none;stroke:${C.gray};stroke-width:4"/>${bud(210, 96, 0.8)}<path d="M242 128L280 166" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${sub('みらいが みつかった', 192)}`,
  };
  F['mth-ikeda'] = {
    alt: '1908ねん、いけだ きくなえは こんぶだしの あじの もとが グルタミンさんだと みつけ、「うまみ」と なづけた',
    svg: `${adult(70, 50, 1)}<path d="M150 90Q150 130 190 130Q230 130 230 90Z" style="fill:#f7f3e8;stroke:${C.gray};stroke-width:2"/><path d="M162 92H218" style="stroke:#6f7a3a;stroke-width:6"/>${T(270, 80, 'うまみ', 'tx')}${sub('こんぶだしから', 186)}`,
  };
  F['mth-receptor'] = {
    alt: '2000ねんだいの はじめに、したに うまみを うけとる しくみが みつかり、うまみは いつつめの あじに なった',
    svg: `${bud(90, 96, 1.2)}<path d="M140 96h40" class="arw"/>${chip(240, 96, 'いつつめ', '#f0d2b8', 40)}${sub('うけとる しくみが みつかった', 186)}`,
  };
  F['mth-more'] = {
    alt: 'あぶらの あじなど、ほかにも きほんの あじが ないか、いまも しらべられて いる',
    svg: `${chip(80, 90, 'あぶら？', C.grayL, 34)}${chip(170, 90, 'カルシウム？', C.grayL, 40)}${chip(260, 90, '？', C.grayL, 30)}${sub('いまも しらべて いる', 180)}`,
  };
  F['mth-look'] = {
    alt: 'みてみよう。こんぶを みずに つけた だしを のんで、うまみを あじわって みる',
    svg: `<path d="M60 80Q60 140 120 140Q180 140 180 80Z" style="fill:#f7f3e8;stroke:${C.gray};stroke-width:2"/><path d="M80 84H160" style="stroke:#6f7a3a;stroke-width:8"/>${face(250, 96, 1.6, { mouth: 'smile' })}${sub('だしを あじわって みよう', 186)}`,
  };
  // ---------- したの ちずの ほそく ----------
  F['mtm-paper'] = {
    alt: '1901ねん、ドイツの ヘーニッヒが、したの ばしょごとに どれくらい うすい あじまで わかるかを しらべて グラフに した',
    svg: `${box(60, 30, 140, 130, '#ffffff')}<rect x="60" y="30" width="140" height="130" rx="10" style="fill:none;stroke:${C.gray};stroke-width:2"/><path d="M80 140H185M80 140V50" class="ln"/><path d="M84 120Q110 60 130 100T180 80" style="fill:none;stroke:${C.blue};stroke-width:3"/>${tongue(260, 96, 0.55)}${sub('1901ねん ドイツの ろんぶん', 192)}`,
  };
  // ---------- みがき（きほん・みらい・れきし） ----------
  F['mob-size'] = {
    alt: 'おとなの したは、ながさ やく7センチ、はば やく4.7センチ。うごかす きんにくは 7つ',
    svg: `${tongue(110, 100, 1)}<path d="M178 40V170" class="ln"/><path d="M172 40H184M172 170H184" class="ln"/>${T(236, 100, 'やく7センチ', 'tx-s')}<path d="M60 20H160" class="ln"/>${T(110, 14, 'やく4.7センチ', 'tx-s')}${sub('おとなの したの おおきさ', 192)}`,
  };
  F['mob-glands'] = {
    alt: 'つばは おとなで 1にち やく1から1.5リットル。あごの したから いちばん おおく でる',
    svg: `${face(90, 90, 1)}<circle cx="64" cy="100" r="8" style="fill:${SPIT}"/><circle cx="96" cy="128" r="10" style="fill:${SPIT}"/><circle cx="90" cy="118" r="5" style="fill:${SPIT}"/>${T(40, 70, 'みみの した', 'tx-s')}${T(130, 150, 'あごの した', 'tx-s')}
      <rect x="196" y="56" width="70" height="100" rx="8" style="fill:#eef6fb;stroke:${C.gray};stroke-width:2"/><rect x="200" y="80" width="62" height="72" rx="6" style="fill:${SPIT}"/>${T(231, 48, '1にち', 'tx-s')}${T(231, 120, '1リットル', 'tx-s')}${sub('つばは 1にち やく1リットルいじょう', 192)}`,
  };
  F['mtb-v'] = {
    alt: 'したの おくには おおきな つぶが ななめに ならぶ。かずは 8から15こ',
    svg: `${tongue(110, 100, 1)}${[[-34, -36], [-22, -28], [-10, -20], [10, -20], [22, -28], [34, -36]].map(([a, b]) => `<circle cx="${110 + a}" cy="${100 + b}" r="6" style="fill:${BUD};stroke:#c99a2e;stroke-width:2"/>`).join('')}${L('M150 66L206 60')}${T(250, 56, 'おおきな つぶ', 'tx-s')}${T(250, 80, '8〜15こ', 'tx-s')}${T(110, 26, 'のど がわ', 'tx-s')}${sub('おくに ならぶ おおきな つぶ', 192)}`,
  };
  F['mtb-bud'] = {
    alt: 'みらいは はなの つぼみの かたち。ながさは やく0.07ミリで めでは みえない',
    svg: `${bud(100, 96, 1.3)}${T(100, 160, 'つぼみの かたち', 'tx-s')}<circle cx="236" cy="96" r="2" style="fill:#333"/><circle cx="236" cy="96" r="34" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:5 4"/>${T(236, 150, 'やく0.07ミリ', 'tx-s')}${sub('めでは みえない ちいささ', 192)}`,
  };
  F['mth-2002'] = {
    alt: '2002ねん、2つの たんぱくしつが くみに なって うまみの もとを うけとる しくみが みつかった',
    svg: `<rect x="100" y="70" width="40" height="80" rx="14" style="fill:${BUD}"/><rect x="146" y="70" width="40" height="80" rx="14" style="fill:#f0c96a"/>${[0, 1, 2].map(i => `<circle cx="${143}" cy="${30 + i * 0}" r="10" style="fill:#8cc47a"/>`).join('')}<path d="M143 42V64" class="arw"/>${T(240, 40, 'うまみの もと', 'tx-s')}${T(250, 120, '2つで ひとくみ', 'tx-s')}${sub('2002ねん うけとる しくみ', 192)}`,
  };

  // ---------- ことば ----------
  F['mouth-words'] = {
    alt: 'いりぐち、でぐち、ひとくち。くちは からだの くち だけで なく、でいりする ところにも つかう',
    svg: `${mouth(80, 90, 0.6)}${chip(190, 60, 'いりぐち', '#d6ecf5', 32)}${chip(270, 60, 'でぐち', '#d6ecf5', 32)}${chip(230, 126, 'ひとくち', '#f3e0c8', 32)}${sub('いろいろな くち', 192)}`,
  };
  F['mow-kojiki'] = {
    alt: '「くち」と いう ことばは、712ねんの こじきにも でて くる',
    svg: `<rect x="90" y="40" width="140" height="110" rx="4" style="fill:#f3e6c8;stroke:#b89a64;stroke-width:2"/>${[66, 86, 106, 126].map(y => `<path d="M110 ${y}H210" style="stroke:#b89a64;stroke-width:2"/>`).join('')}${chip(250, 50, '712', '#e5b844', 26)}${sub('712ねんの こじきにも ある', 192)}`,
  };
  F['mow-fudoki'] = {
    alt: '「した」も ふるい ことばで、715ねんごろの ほんに でて くる',
    svg: `<rect x="90" y="40" width="140" height="110" rx="4" style="fill:#f3e6c8;stroke:#b89a64;stroke-width:2"/>${[66, 86, 106, 126].map(y => `<path d="M110 ${y}H210" style="stroke:#b89a64;stroke-width:2"/>`).join('')}${chip(250, 50, '715', '#e5b844', 26)}${sub('715ねんごろの ほんにも ある', 192)}`,
  };
  F['mow-speak'] = {
    alt: 'したが まわる、したたらず。したは ことばを はなす ちからも あらわす',
    svg: `${kid(90, 90, 0.9)}${say(150, 40, 150, 60, 'したが まわる', 120, 80)}${sub('したで はなす', 192)}`,
  };
  F['mow-koban'] = {
    alt: 'えどじだいの くだけた ことばでは、こばんを 「した」と よんだ。「した ごまい」は 5りょう',
    svg: `${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${80 + i * 40}" cy="96" rx="16" ry="26" style="fill:#e5b844;stroke:#b88a24;stroke-width:2"/>`).join('')}${T(160, 150, 'こばん 5まい ＝ 5りょう', 'tx-s')}${sub('こばんを 「した」と よんだ', 192)}`,
  };
  F['mow-tongue'] = {
    alt: 'えいごの タンは、したの ほかに 「ことば」と いう いみも もつ',
    svg: `${tongue(90, 96, 0.7)}${T(160, 100, '＝', 'tx')}${say(190, 50, 110, 50, 'ことば', 180, 120)}${sub('タン＝した、ことば', 192)}`,
  };
  F['mow-look'] = {
    alt: 'みてみよう。いりぐち、でぐち、かいさつぐち。くちの つく ことばを さがす',
    svg: `<rect x="40" y="40" width="160" height="40" rx="6" style="fill:#2e8a63"/>${T(120, 66, 'でぐち', 'tx-s')}<rect x="50" y="90" width="60" height="80" style="fill:#c8d2d8"/><rect x="130" y="90" width="60" height="80" style="fill:#c8d2d8"/>${kid(260, 100, 0.85)}${sub('くちの つく ことばを さがそう', 192)}`,
  };
})();
