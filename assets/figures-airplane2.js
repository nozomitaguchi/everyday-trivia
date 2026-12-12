// ひこうき（きほん apb-・れきし aph-・きないの くうき apc-）の絵。部品は figures-kit2.js。
// 色の約束：きたい＝しろと はいいろ、うごく ところ＝オレンジ、くうき＝みずいろの やじるし、そと＝こん（さむい）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, sun, clock, bar, star, chip, flow } = window.AHA_KIT2;
  const BODY = '#f5f6f8', EDGE = '#8a96a0', MOVE = '#e09d62', AIR = '#9cc6d8', NIGHT = '#2f3d55';
  // よこから みた りょかくき（みぎむき）。o.hl: 'wing'|'tail'|'engine'|'cockpit'|'flap'
  const plane = (x, y, s = 1, o = {}) => {
    const hl = k => (o.hl === k ? MOVE : null);
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-120 -40L-100 -40L-70 -8Z" style="fill:${hl('tail') || '#dfe3e8'};stroke:${EDGE};stroke-width:1.5"/>
      <path d="M-118 0Q-120 -14 -100 -14H90Q120 -14 128 0Q120 14 90 14H-100Q-120 14 -118 0Z" style="fill:${BODY};stroke:${EDGE};stroke-width:1.5"/>
      <path d="M104 -8Q114 -8 120 -2H104Z" style="fill:${hl('cockpit') || '#5a6f8f'}"/>
      ${Array.from({ length: 10 }, (_, i) => `<circle cx="${-70 + i * 16}" cy="-3" r="2.6" style="fill:#5a6f8f"/>`).join('')}
      <path d="M-20 6L30 6L-30 40L-46 40Z" style="fill:${hl('wing') || '#dfe3e8'};stroke:${EDGE};stroke-width:1.5"/>
      ${o.hl === 'flap' ? `<path d="M-46 40L-30 40L-36 48L-52 48Z" style="fill:${MOVE}"/>` : ''}
      <rect x="-8" y="18" width="34" height="14" rx="7" style="fill:${hl('engine') || '#c9ced4'};stroke:${EDGE};stroke-width:1.5"/>
      <path d="M-116 -4L-96 -4L-100 6L-120 6Z" style="fill:${hl('tail') || '#dfe3e8'};stroke:${EDGE};stroke-width:1"/></g>`;
  };
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-14" cy="4" r="12" style="fill:#fff"/><circle cx="4" cy="-4" r="16" style="fill:#fff"/><circle cx="22" cy="5" r="11" style="fill:#fff"/></g>`;
  const glider = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-10" width="100" height="6" rx="2" style="fill:#e8dcc0;stroke:#a89060"/><rect x="-50" y="8" width="100" height="6" rx="2" style="fill:#e8dcc0;stroke:#a89060"/>
      <path d="M-40 -4V8M0 -4V8M40 -4V8" style="stroke:#a89060;stroke-width:1.5"/><path d="M50 -2h24M50 6h24" style="stroke:#a89060"/><rect x="70" y="-6" width="6" height="18" style="fill:#e8dcc0;stroke:#a89060"/><rect x="-14" y="-2" width="16" height="6" rx="3" style="fill:#7a6a50"/></g>`;

  // ---------- きほん ----------
  F['airplane-basics'] = {
    alt: 'りょかくきの おもな ぶぶん。どう、つばさ、エンジン、しっぽの つばさ、まえの そうじゅうせき',
    svg: `${plane(160, 92, 1.1)}${T(40, 40, 'しっぽ', 'tx-s')}${T(160, 160, 'つばさ', 'tx-s')}${T(240, 160, 'エンジン', 'tx-s')}${T(280, 50, 'そうじゅうせき', 'tx-s')}
      ${L('M160 148L140 132')}${L('M232 148L180 120')}${L('M272 58L280 84')}${L('M48 46L36 52')}`,
  };
  F['apb-body'] = {
    alt: 'どうは ぜんぶを つなぐ からだ。ひとや にもつが のる',
    svg: `${plane(160, 92, 1.1, { hl: 'cockpit' })}<rect x="50" y="76" width="210" height="18" rx="6" style="fill:none;stroke:${MOVE};stroke-width:3;stroke-dasharray:6 4"/>${sub('ひとや にもつが のる どう', 176)}`,
  };
  F['apb-wing'] = {
    alt: 'つばさが ひこうきを もちあげる ちからの ほとんどを うみだす',
    svg: `${plane(160, 92, 1.1, { hl: 'wing' })}${A('M130 160V120')}${sub('つばさが もちあげる', 186)}`,
  };
  F['apb-flap'] = {
    alt: 'りりくや ちゃくりくの ときは、つばさの うしろの フラップを したへ だして、もちあげる ちからを ふやす',
    svg: `${plane(160, 80, 1.1, { hl: 'flap' })}${T(90, 160, 'フラップ', 'tx-s')}${L('M100 150L112 136')}${sub('とぶ ときと おりる ときに だす', 186)}`,
  };
  F['apb-tail'] = {
    alt: 'しっぽの たての つばさと よこの つばさが、はなさきが ふらふら しないように ささえる。うごく ところで むきを かえる',
    svg: `${plane(190, 100, 1.1, { hl: 'tail' })}${T(70, 30, 'たての つばさ', 'tx-s')}${T(60, 150, 'よこの つばさ', 'tx-s')}${L('M70 36L66 56')}${L('M60 140L64 104')}${sub('ふらふら しない', 186)}`,
  };
  F['apb-engine'] = {
    alt: 'つばさの したの エンジンが、まえへ すすむ ちからを うみだす',
    svg: `${plane(160, 92, 1.1, { hl: 'engine' })}${A('M200 160H120')}${T(250, 166, 'まえへ', 'tx-s')}${sub('エンジンが まえへ おす', 192)}`,
  };
  F['apb-high'] = {
    alt: 'りょかくきは たかさ 1まんメートル いじょうの そらも とぶ。そとは マイナス40どにも なる',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:${NIGHT}"/>${plane(160, 70, 0.8)}${cloud(70, 170, 1.2)}${cloud(240, 176, 1)}
      ${T(160, 130, '1まんメートル いじょう', 'tx-s').replace('class="tx-s"', 'class="tx-s" style="fill:#fff"')}${T(160, 150, 'そとは マイナス40ど', 'tx-s').replace('class="tx-s"', 'class="tx-s" style="fill:#fff"')}`,
  };
  F['apb-look'] = {
    alt: 'みてみよう。くうこうや そらの ひこうきを みて、つばさ、エンジン、しっぽを さがす',
    svg: `${plane(170, 80, 1)}${kid(50, 110, 1, { arms: 'up' })}${T(220, 160, 'つばさ・エンジン', 'tx-s')}${T(220, 180, 'しっぽ、どこ？', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['airplane-history'] = {
    alt: 'ひこうきの れきし。1903ねん ライトきょうだいが はじめて とぶ、1910ねん にほんで はじめて とぶ',
    svg: `<path d="M20 140H300" class="ln"/>${[[80, '1903'], [240, '1910']].map(([x, y]) => `<circle cx="${x}" cy="140" r="6" class="coal"/>${T(x, 170, y + 'ねん', 'tx-s')}`).join('')}
      ${glider(80, 80, 0.8)}${T(80, 120, 'アメリカ', 'tx-s')}${glider(240, 80, 0.8)}${T(240, 120, 'にほん', 'tx-s')}`,
  };
  F['aph-1903'] = {
    alt: '1903ねん 12がつ 17にち、ライトきょうだいの ひこうきが エンジンの ちからで はじめて とんだ。12びょう、やく 37メートル',
    svg: `<path d="M0 170Q160 150 320 170V200H0Z" style="fill:#e8d8b0"/>${glider(150, 90, 1.2)}${A('M60 130H260')}${T(160, 150, 'やく 37メートル', 'tx-s')}${T(160, 40, '12びょう', 'tx-b')}`,
  };
  F['aph-wind'] = {
    alt: 'その ひは つよい かぜ。むかいかぜの なかを、じめんに たいしては ゆっくり はしる じてんしゃ くらいの はやさで すすんだ',
    svg: `${glider(190, 100, 1)}${[60, 90, 120].map(y => `<path d="M30 ${y}h60" style="stroke:${AIR};stroke-width:4;stroke-linecap:round"/>`).join('')}${A('M120 150H40')}${T(80, 176, 'むかいかぜ', 'tx-s')}${T(240, 176, 'ゆっくり すすむ', 'tx-s')}`,
  };
  F['aph-59'] = {
    alt: 'その ひ 4かいめは、59びょうで やく 260メートル とんだ',
    svg: `${glider(160, 70, 1)}${bar(40, 130, 30, 14, C.gray, '', '1かいめ')}${bar(40, 160, 220, 14, MOVE)}${T(160, 196, '4かいめ：59びょう、やく 260メートル', 'tx-s')}`,
  };
  F['aph-1910'] = {
    alt: '1910ねん 12がつ、いまの よよぎこうえんで、にほんで はじめて ひこうきが とんだ',
    svg: `${[40, 100, 220, 280].map(x => `<circle cx="${x}" cy="150" r="22" style="fill:${C.green}"/>`).join('')}${glider(160, 70, 1)}${T(160, 190, 'いまの よよぎこうえん', 'tx-s')}`,
  };
  F['aph-two'] = {
    alt: 'ひのくまぞうさんは 12がつ 14にちに ドイツの ひこうき、とくがわよしとしさんは 12がつ 19にちに フランスの ひこうきで とんだ。19にちが きろくの うえの はじめて',
    svg: `${adult(80, 50, 0.9)}${adult(240, 50, 0.9, { shirt: C.blue })}${T(80, 176, 'ひの：14にち', 'tx-s')}${T(240, 176, 'とくがわ：19にち', 'tx-s')}`,
  };
  F['aph-look'] = {
    alt: 'みてみよう。かみひこうきを とばして、なんびょう とんだか、なんぽ とんだか はかる',
    svg: `<path d="M60 90L150 110L60 120L80 108Z" style="fill:#fff;stroke:${EDGE};stroke-width:1.5"/>${A('M160 110H260')}${clock(270, 60, 20, 0, 12)}${sub('なんびょう？ なんぽ？', 180)}`,
  };

  // ---------- きないの くうき ----------
  F['airplane-cabin-air'] = {
    alt: 'ひこうきの なかの くうきは、そとの くうきを とりいれ、ひやして きないへ おくって いる',
    svg: `${plane(160, 92, 1.2, { hl: 'engine' })}${A('M300 140H250')}${T(290, 160, 'そとの くうき', 'tx-s')}${sub('とりいれて ひやして きないへ', 190)}`,
  };
  F['apc-bleed'] = {
    alt: 'おおくの ひこうきは、エンジンの なかで おしちぢめた あつい くうきの いちぶを とりだし、ひやして つかう',
    svg: `<rect x="30" y="60" width="140" height="60" rx="30" style="fill:#c9ced4;stroke:${EDGE};stroke-width:2"/>${T(100, 96, 'エンジン', 'tx-s')}${A('M120 120V150H180')}
      <rect x="190" y="130" width="50" height="40" rx="6" style="fill:${C.red};opacity:.6"/>${T(215, 186, 'あつい', 'tx-s')}${A('M244 150H270')}<rect x="272" y="130" width="40" height="40" rx="6" style="fill:${AIR}"/>${T(292, 186, '23〜25ど', 'tx-s')}`,
  };
  F['apc-787'] = {
    alt: 'ボーイング787は、エンジンからではなく、どうの したの とりいれぐちから くうきを いれ、でんきの きかいで おしちぢめる',
    svg: `${plane(160, 80, 1.1)}<rect x="130" y="96" width="30" height="10" rx="3" style="fill:${MOVE}"/>${A('M146 150V110')}${T(146, 168, 'どうの したから', 'tx-s')}${sub('787', 192)}`,
  };
  F['apc-flow'] = {
    alt: 'くうきは てんじょうから でて うえから したへ ながれ、ゆかの したで すわれる。きないの くうきは 2〜3ぷんで いれかわる',
    svg: `<path d="M20 40H300V160H20Z" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/>${[70, 160, 250].map(x => `${A(`M${x} 50V140`)}`).join('')}${[0, 1, 2, 3, 4].map(i => `<rect x="${40 + i * 56}" y="110" width="30" height="40" rx="6" style="fill:${C.blue};opacity:.5"/>`).join('')}
      ${T(160, 186, '2〜3ぷんで いれかわる', 'tx-s')}`,
  };
  F['apc-filter'] = {
    alt: 'いちどう つかった くうきの いちぶは、しゅじゅつしつと おなじ くらいの こまかい フィルターを とおして もどす',
    svg: `<rect x="120" y="40" width="80" height="110" rx="6" style="fill:#fff;stroke:${EDGE};stroke-width:2"/>${Array.from({ length: 8 }, (_, i) => `<path d="M130 ${50 + i * 13}H190" style="stroke:#ddd;stroke-width:3"/>`).join('')}
      ${[50, 70, 90].map((y, i) => `<circle cx="${80 + i * 4}" cy="${y + 20}" r="4" class="gray"/>`).join('')}${A('M40 95H110')}${A('M210 95H280')}${T(160, 180, 'こまかい フィルター', 'tx-s')}`,
  };
  F['apc-pressure'] = {
    alt: 'きないの きあつは、ちじょうの やく 2400メートルの やまと おなじ くらいに たもたれる。787は やく 1800メートル',
    svg: `<path d="M20 170L120 50L220 170Z" style="fill:#b8c4a8"/><path d="M120 50L104 70H136Z" style="fill:#fff"/>${T(120, 190, 'やく 2400メートル', 'tx-s')}${plane(250, 70, 0.45)}${A('M250 100L160 110')}${T(260, 140, 'きないの きあつ', 'tx-s')}`,
  };
  F['apc-look'] = {
    alt: 'みてみよう。ひこうきに のったら、ちゃくりくの ころに ふくろや ペットボトルが へこむか みる',
    svg: `<rect x="60" y="60" width="50" height="100" rx="10" style="fill:${AIR};opacity:.7;stroke:${EDGE}"/>${A('M130 110H180')}<path d="M200 60h50v100h-50q10 -50 0 -100z" style="fill:${AIR};opacity:.7;stroke:${EDGE}"/>${sub('へこむ かな？', 186)}`,
  };
  // ---------- みがき ----------
  const biplane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-22" width="100" height="6" rx="2" style="fill:#c9a06a"/><rect x="-50" y="10" width="100" height="6" rx="2" style="fill:#c9a06a"/><path d="M-30 -16V10M30 -16V10" style="stroke:#8a6a4a;stroke-width:2"/><rect x="-60" y="-4" width="80" height="8" style="fill:#e8dcc0"/><path d="M-60 -10V10" style="stroke:#8a6a4a;stroke-width:3"/><path d="M52 -14V14" style="stroke:#8a6a4a;stroke-width:3"/></g>`;

  F['apb-speed'] = {
    alt: 'とおくへ とぶ ジェットきは やく1まんメートル、ちかい びんは やく6000メートル。はやさは じそく800〜950キロ',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#e3f1f7"/><path d="M0 170H320" style="stroke:#9ab;stroke-width:2"/>${plane(220, 50, 0.45)}${T(80, 54, '1まんメートル', 'tx-s')}${plane(220, 110, 0.4)}${T(80, 114, '6000メートル', 'tx-s')}${T(160, 150, 'じそく 800〜950キロ', 'tx-s')}${sub('たかさと はやさ', 192)}`,
  };
  F['apb-jumbo'] = {
    alt: 'ジャンボきの おもさは やく400トン。500にん いじょう のせて たいへいようを こえた',
    svg: `${plane(160, 90, 1.1)}${chip(70, 40, '400トン', '#eef1f2', 34)}${chip(260, 150, '500にん', '#fde3c0', 32)}${sub('おおきな ジャンボき', 192)}`,
  };
  F['apc-502'] = {
    alt: '502にんが 20じかんの にせの ひこうを した。きあつが ひくいと 3〜9じかんで きぶんが わるく なる ひとが ふえた',
    svg: `<rect x="40" y="40" width="160" height="110" rx="20" style="fill:#eef1f2;stroke:${EDGE};stroke-width:3"/>${[0, 1, 2, 3].map(i => kid(70 + i * 36, 100, 0.45)).join('')}${clock(260, 80, 30, 9, 0)}${T(260, 140, '3〜9じかんで', 'tx-s')}${sub('ながい ひこうの じっけん', 192)}`,
  };
  F['airplane-words'] = {
    alt: '「ひこうき」は とぶ・いく・きかいの 3つの じ。はじめは 「き」を べつの じで かいた',
    svg: `${flow(['とぶ', 'いく', 'きかい'], 90, 60, 100, 34, ['#e3f1f7', '#e3f1f7', '#eef1f2'])}${T(160, 150, '1908ねん しんぶん', 'tx-s')}${sub('そらを とんで いく きかい', 192)}`,
  };
  F['apw-1910'] = {
    alt: '1910ねん12がつ19にち、とうきょうの よよぎで にほんで はじめて ひこうきが とんだ',
    svg: `<rect x="0" y="140" width="320" height="60" style="fill:#d6e6c0"/>${biplane(160, 80, 1.1)}${chip(270, 40, '1910', '#e5b844', 24)}${sub('よよぎで はじめて とんだ', 192)}`,
  };
  F['apw-narahara'] = {
    alt: '1911ねん、にほんで つくった ひこうきが はじめて とんだ。たかさ やく4メートル、やく60〜70メートル',
    svg: `<rect x="0" y="140" width="320" height="60" style="fill:#d6e6c0"/>${biplane(170, 100, 0.8)}<path d="M40 140Q170 90 290 140" style="fill:none;stroke:${MOVE};stroke-width:2;stroke-dasharray:6 5"/>${T(160, 172, 'やく60〜70メートル', 'tx-s')}${sub('にほんせいの はじめての ひこう', 192)}`,
  };
  F['apw-aero'] = {
    alt: 'エアロプレーンは 「くうき」と 「すべるように とぶ」から できた ことば',
    svg: `${chip(70, 90, 'エアロ', '#e3f1f7', 34)}${T(70, 150, 'くうき', 'tx-s')}${T(120, 96, '＋', 'tx')}${chip(170, 90, 'プラネ', '#eef1f2', 34)}${T(170, 150, 'すべるように とぶ', 'tx-s')}${plane(270, 90, 0.35)}${sub('エアロプレーン', 192)}`,
  };
  F['apw-plane'] = {
    alt: 'プレーンには 「たいらな めん」と いう いみが ある。つばさの たいらな めん',
    svg: `<path d="M40 120L150 90L280 120L170 150Z" style="fill:#eef1f2;stroke:${EDGE};stroke-width:2"/>${T(160, 60, 'たいらな めん＝プレーン', 'tx-s')}${sub('つばさは たいらな めん', 192)}`,
  };
  F['apw-look'] = {
    alt: 'みてみよう。ひこうき、ひこうせん、ひこうじょう。ひこうの つく ことばを さがす',
    svg: `${plane(90, 60, 0.4)}<ellipse cx="200" cy="60" rx="50" ry="20" style="fill:#d0d6da"/><rect x="40" y="120" width="140" height="20" style="fill:#9aa5a9"/>${kid(260, 100, 0.85)}${sub('ひこうの つく ことば', 192)}`,
  };
  // ---------- あげ（れきし） ----------
  const lgGlider = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0Q0 -30 70 0Q0 -12 -70 0Z" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:2"/><circle cx="0" cy="10" r="7" style="fill:#f3d9c2"/><path d="M0 17V40M0 40L-8 56M0 40L8 56" style="stroke:#555;stroke-width:3"/></g>`;
  F['aph-glider'] = {
    alt: 'ライトきょうだいより まえ、リリエンタールは エンジンの ない グライダーで 2000かい いじょう とんだ',
    svg: `${lgGlider(110, 80, 1.1)}<path d="M20 170Q120 120 220 150" style="fill:none;stroke:#8bb070;stroke-width:6"/>${T(255, 80, '2000かい', 'tx-b')}${T(255, 110, 'いじょう', 'tx-s')}${sub('エンジンの ない グライダー', 192)}`,
  };
  F['aph-1896'] = {
    alt: '1896ねん、リリエンタールの グライダーは やく 15メートルの たかさから おちた。これが ウィルバー・ライトが ほんきに なる きっかけ',
    svg: `${lgGlider(90, 60, 0.8)}${A('M90 125V170')}${T(110, 150, 'やく 15メートル', 'tx-s', 'start')}${T(250, 60, '1896ねん', 'tx-b')}${sub('ライトきょうだいの きっかけ', 192)}`,
  };
  F['aph-steps'] = {
    alt: 'グライダー から じこ、そして エンジンと そうじゅうの くふうへ。すこしずつ いまの ひこうきに ちかづいた',
    svg: `${chip(60, 90, 'グライダー', '#f0e2b0', 38)}${A('M102 90H122')}${chip(160, 90, 'じこ', '#e3aab2', 30)}${A('M194 90H216')}${chip(262, 90, 'エンジン', '#cde2e8', 38)}${T(60, 150, '1891ねん', 'tx-s')}${T(160, 150, '1896ねん', 'tx-s')}${T(262, 150, '1903ねん', 'tx-s')}${sub('すこしずつ ちかづいた', 190)}`,
  };
})();
