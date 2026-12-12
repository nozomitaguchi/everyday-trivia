// あめと ゆき（あまつぶの かたち rds-・なかや うきちろう rnk-）の絵。部品は figures-kit2.js。（ほかは figures-rain-snow.js など）
// 色の約束：あまつぶ＝みずいろ、ゆき＝しろと うすい あお、くうきの ちから＝はいいろの やじるし。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, ok, ng, drop } = window.AHA_KIT2;
  const WATER = '#8fc6e0', WATERD = '#4f8fb8', SNOW = '#e8f2f8', SNOWD = '#8ab4d0', CREAM = '#f4efe2', NIGHT = '#2f3e5a';
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const bun = (x, y, w, h) => `<path d="M${x - w / 2} ${y + h / 2}Q${x - w / 2} ${y - h / 2} ${x} ${y - h / 2}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y + h / 2}Z" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const chute = (x, y, w, h) => `<path d="M${x - w / 2} ${y + h / 2}Q${x - w / 2} ${y - h / 2} ${x} ${y - h / 2}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y + h / 2}Q${x} ${y} ${x - w / 2} ${y + h / 2}Z" style="fill:${WATER};stroke:${WATERD};stroke-width:2"/>`;
  const flake = (x, y, r = 20, col = SNOWD) => [0, 60, 120].map(a => `<path d="M${x} ${y - r}V${y + r}" transform="rotate(${a} ${x} ${y})" style="stroke:${col};stroke-width:3"/>`).join('') + [0, 60, 120, 180, 240, 300].map(a => `<path d="M${x} ${y - r * 0.6}l-5 -6M${x} ${y - r * 0.6}l5 -6" transform="rotate(${a} ${x} ${y})" style="stroke:${col};stroke-width:2;fill:none"/>`).join('');

  // ---------- あまつぶの かたち ----------
  F['rain-drop-shape'] = {
    alt: 'あまつぶは なみだの かたちでは ない。ちいさい つぶは まるく、おおきい つぶは したが ひらたい おまんじゅうの かたち',
    svg: `${drop(70, 96, 4, WATER)}${ng(70, 50, 12)}${T(70, 150, 'なみだがた', 'tx-s')}${ball(160, 96, 16)}${T(160, 150, 'ちいさい：まる', 'tx-s')}${bun(260, 100, 54, 34)}${T(260, 150, 'おおきい：まんじゅう', 'tx-s')}${sub('あまつぶの ほんとうの かたち', 192)}`,
  };
  F['rds-size'] = {
    alt: 'ふつうの あめの つぶは ちょっけい やく 2ミリ。なつの にゅうどうぐもの おおつぶの あめは やく 5ミリ',
    svg: `${ball(100, 96, 10)}${T(100, 150, 'ふつう：2ミリ', 'tx-s')}${bun(230, 96, 40, 26)}${T(230, 150, 'おおつぶ：5ミリ', 'tx-s')}${sub('あまつぶの おおきさ', 192)}`,
  };
  F['rds-speed'] = {
    alt: 'ふつうの あめは 1びょうに やく 7メートル、おおつぶの あめは 1びょうに やく 10メートルの はやさで おちる',
    svg: `${bar(110, 60, 7 * 13, 26, WATER, 'ふつう', '7メートル')}${bar(110, 110, 10 * 13, 26, WATERD, 'おおつぶ', '10メートル')}${sub('1びょうに おちる ながさ', 192)}`,
  };
  F['rds-forces'] = {
    alt: 'みずの ひょうめんは まるく なろうと ひっぱる。おちる はやさが ますと、したから くうきに おされて ひらたく なる',
    svg: `${bun(160, 90, 90, 56)}${A('M120 72L140 82')}${A('M200 72L180 82')}${T(160, 40, 'まるく なろうと ひっぱる', 'tx-s')}${A('M130 160V124')}${A('M160 160V124')}${A('M190 160V124')}${T(250, 160, 'くうきが おす', 'tx-s')}`,
  };
  F['rds-break'] = {
    alt: 'もっと おおきく なると、したが くぼんで パラシュートの ように なり、ちいさい つぶに わかれる',
    svg: `${bun(60, 100, 40, 26)}${A('M88 100H112')}${chute(150, 100, 60, 44)}${A('M186 100H210')}${ball(240, 90, 8)}${ball(262, 108, 6)}${ball(280, 88, 7)}${ball(250, 118, 5)}${sub('おおきすぎると わかれる', 192)}`,
  };
  F['rds-look'] = {
    alt: 'みてみよう。まどに ついた あめの つぶや、はっぱの うえの つぶの かたちを よく みる',
    svg: `<rect x="40" y="30" width="140" height="130" rx="6" style="fill:#e6f2f8;stroke:#9ab;stroke-width:3"/>${ball(80, 70, 6)}${ball(120, 100, 8)}${ball(150, 60, 5)}${kid(250, 90, 0.9)}${sub('つぶを よく みよう', 192)}`,
  };

  // ---------- なかや うきちろう ----------
  F['snow-nakaya'] = {
    alt: 'なかや うきちろうは、ゆきの けっしょうを くわしく しらべ、1936ねんに せかいで はじめて じんこうの ゆきを つくった',
    svg: `${adult(80, 50, 1.1)}${flake(220, 90, 40)}${sub('ゆきを しらべた なかや うきちろう', 192)}`,
  };
  F['rnk-photo'] = {
    alt: 'とかちだけで ゆきの けっしょうの しゃしんを 3000まいいじょう とった',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + (i % 3) * 84}" y="${36 + Math.floor(i / 3) * 70}" width="70" height="58" rx="4" style="fill:${NIGHT}"/>${flake(75 + (i % 3) * 84, 65 + Math.floor(i / 3) * 70, 18, '#ffffff')}`).join('')}${sub('しゃしん 3000まい いじょう', 192)}`,
  };
  F['rnk-lab'] = {
    alt: '1936ねん 1がつ、ほっかいどうだいがくに いつも さむい へや（じょうじ ていおん けんきゅうしつ）が できた',
    svg: `<rect x="60" y="50" width="200" height="110" rx="6" style="fill:${SNOW};stroke:${SNOWD};stroke-width:3"/>${flake(110, 90, 16)}${flake(210, 110, 14)}${adult(160, 70, 0.7)}${sub('さむい けんきゅうしつ', 192)}`,
  };
  F['rnk-rabbit'] = {
    alt: '1936ねん 3がつ、うさぎの けの さきに ゆきの けっしょうを つくる ことに せいこうした',
    svg: `<path d="M160 180V40" style="stroke:#d8cfc0;stroke-width:4"/><path d="M160 40q-6 -10 0 -20" style="stroke:#d8cfc0;stroke-width:4;fill:none"/>${flake(160, 60, 30)}${T(250, 120, 'うさぎの け', 'tx-s')}${A('M226 120H170')}${sub('1936ねん じんこうの ゆき', 192)}`,
  };
  F['rnk-diagram'] = {
    alt: 'ナカヤ・ダイヤグラム：きおんと しつどで、どんな かたちの けっしょうが できるかが わかる',
    svg: `<path d="M50 160H290M50 160V30" style="stroke:#666;stroke-width:2"/>${T(170, 182, 'きおん', 'tx-s')}${T(36, 96, 'しつど', 'tx-s', 'middle')}${flake(100, 120, 14)}<rect x="170" y="110" width="20" height="20" style="fill:none;stroke:${SNOWD};stroke-width:3"/>${flake(240, 60, 18)}<path d="M120 60h20v30h-20z" style="fill:none;stroke:${SNOWD};stroke-width:3"/>`,
  };
  F['rnk-letter'] = {
    alt: '「ゆきは てんから おくられた てがみで ある」。けっしょうの かたちから、そらの うえの ようすが わかる',
    svg: `<rect x="70" y="60" width="180" height="100" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/><path d="M70 60L160 120L250 60" style="fill:none;stroke:#a89c86;stroke-width:2"/>${flake(160, 40, 22)}${sub('てんから おくられた てがみ', 192)}`,
  };
  F['rnk-look'] = {
    alt: 'みてみよう。ゆきの ひに、くろい ぬのや てぶくろに ゆきを うけて、ルーペで けっしょうを みる',
    svg: `<rect x="50" y="80" width="140" height="80" rx="6" style="fill:${NIGHT}"/>${flake(90, 120, 12, '#ffffff')}${flake(150, 110, 10, '#ffffff')}<circle cx="230" cy="70" r="26" style="fill:none;stroke:#555;stroke-width:5"/><path d="M248 88L280 120" style="stroke:#555;stroke-width:8"/>${sub('くろい ぬので うけよう', 192)}`,
  };
  // ---------- みがき ----------
  F['rds-range'] = {
    alt: 'きりさめの つぶは 0.5ミリより ちいさい。5ミリより おおきい あまつぶは ほとんど ない。おおきすぎると わかれる',
    svg: `${ball(60, 100, 3)}${T(60, 150, 'きりさめ', 'tx-s')}${ball(150, 100, 9)}${T(150, 150, 'ふつう', 'tx-s')}${bun(250, 104, 46, 28)}${ng(250, 60, 12)}${T(250, 150, '5ミリより おおきい', 'tx-s')}${sub('おおきすぎると わかれる', 192)}`,
  };
  F['rnk-ice'] = {
    alt: 'なかや うきちろうは ゆきの あと、グリーンランドの こおりも しらべた',
    svg: `${adult(70, 110)}${flake(170, 70, 22)}${A('M200 80L230 100')}<path d="M210 160L250 110L290 160Z" style="fill:${SNOW};stroke:${SNOWD};stroke-width:2"/>${T(250, 180, 'グリーンランド', 'tx-s')}${sub('ゆきから こおりへ', 30)}`,
  };
  // ---------- ことば ----------
  const kanji = (x, y, ch, sc = 3) => `<g transform="translate(${x} ${y}) scale(${sc})">${T(0, 8, ch, 'tx-b')}</g>`;
  const rainLines = (x0, x1, y0, y1) => Array.from({ length: 6 }, (_, i) => { const x = x0 + (x1 - x0) * i / 5; return `<path d="M${x} ${y0}l-6 ${y1 - y0}" style="stroke:${WATERD};stroke-width:2"/>`; }).join('');
  const cloud = (x, y, col = '#c9d2dc') => `<g style="fill:${col}"><circle cx="${x - 30}" cy="${y}" r="20"/><circle cx="${x}" cy="${y - 10}" r="26"/><circle cx="${x + 30}" cy="${y}" r="20"/><rect x="${x - 30}" y="${y}" width="60" height="20"/></g>`;
  F['rain-snow-words'] = {
    alt: 'あめの じは「あめ」「あま」「さめ」と よみかたが かわる',
    svg: `${kanji(90, 100, '雨')}${chip(210, 60, 'あめ', WATER, 26)}${chip(270, 110, 'あま', WATER, 26)}${chip(210, 160, 'さめ', WATER, 26)}`,
  };
  F['rsw-ama'] = {
    alt: '「あま」は「あめ」の ふるい かたち。あめ（そら）と おなじ ところから うまれた ことば',
    svg: `${chip(80, 90, 'あま', SNOW, 30)}${A('M118 90H170')}${chip(210, 90, 'あめ', WATER, 30)}${T(145, 70, 'ふるい', 'tx-s')}${sub('あめは「そら」と おなじ ことば', 186)}`,
  };
  F['rsw-amagumo'] = {
    alt: 'まえに つくと「あま」。あまぐも、あまやどり、あまど',
    svg: `${cloud(80, 70)}${rainLines(55, 105, 100, 130)}${T(80, 160, 'あまぐも', 'tx-s')}<rect x="190" y="70" width="60" height="70" style="fill:${CREAM};stroke:#8a7a60;stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M190 ${84 + i * 14}H250" style="stroke:#8a7a60"/>`).join('')}${T(220, 160, 'あまど', 'tx-s')}${sub('まえに つくと「あま」', 192)}`,
  };
  F['rsw-same'] = {
    alt: 'うしろに つくと「あめ」や「さめ」。おおあめ、はるさめ、きりさめ',
    svg: `${chip(60, 90, 'はる', '#f6d6de', 28)}${T(105, 96, '＋', 'tx-b')}${chip(150, 90, 'あめ', WATER, 28)}${A('M186 90H220')}${chip(262, 90, 'はるさめ', '#f6d6de', 36)}${sub('「s」の おとが はいる', 186)}`,
  };
  F['rsw-names'] = {
    alt: 'しぐれは あきの おわりの さっと ふる あめ、ゆうだちは なつの ゆうがたの あめ、さみだれは つゆの ころの あめ',
    svg: `${[['しぐれ', 'あき〜ふゆ', '#e7c79a'], ['ゆうだち', 'なつの ゆうがた', '#f3b27a'], ['さみだれ', 'つゆの ころ', '#b9d9a8']].map(([n, w, c], i) => `${chip(60 + i * 100, 80, n, c, 38)}${T(60 + i * 100, 150, w, 'tx-s')}`).join('')}${sub('ふる ときで かわる なまえ', 192)}`,
  };
  F['rsw-kiri'] = {
    alt: 'こまかい あめ。きりさめの つぶは 0.5ミリより ちいさい。おとも なく ふる こまかい あめは こぬかあめ',
    svg: `${cloud(160, 60)}${Array.from({ length: 24 }, (_, i) => `<circle cx="${110 + (i % 8) * 14}" cy="${100 + Math.floor(i / 8) * 20}" r="1.8" style="fill:${WATERD}"/>`).join('')}${T(160, 172, 'きりさめ・こぬかあめ', 'tx-s')}${sub('0.5ミリより ちいさい つぶ', 194)}`,
  };
  F['rsw-kitsune'] = {
    alt: 'くもが みえない そらから ふる あめは「てんきゅう」、「きつねの よめいり」とも いう',
    svg: `<circle cx="70" cy="60" r="24" style="fill:#f6c945"/>${rainLines(140, 280, 50, 110)}<path d="M150 170L170 135L182 150L196 135L210 170Z" style="fill:#e39a4a"/><circle cx="180" cy="160" r="0" />${T(240, 160, 'きつねの', 'tx-s')}${T(240, 180, 'よめいり', 'tx-s')}${sub('はれて いるのに あめ', 30)}`,
  };
  F['rsw-yuki'] = {
    alt: '「ゆき」の ことばの はじまりは はっきり しない。むかしの ひがしの くにでは「よき」とも いった',
    svg: `${kanji(80, 100, '雪')}${chip(200, 70, 'ゆき', SNOW, 30)}${chip(270, 130, 'よき', SNOW, 30)}${T(200, 186, 'はじまりは なぞ', 'tx-s')}`,
  };
  F['rsw-rikka'] = {
    alt: 'ゆきの けっしょうは ほとんど ろっかくけい。だから ゆきは「りっか（むっつの はな）」とも いう',
    svg: `${flake(90, 95, 44)}${T(220, 90, 'りっか', 'tx-b')}${T(220, 120, 'むっつの はな', 'tx-s')}${sub('かどが むっつ', 186)}`,
  };
  F['rsw-botan'] = {
    alt: 'ぼたんゆきは 0どに ちかい ときの おおきな ゆき。ねゆきは とけずに ふゆじゅう のこる ゆき',
    svg: `${[[60, 70], [100, 100], [70, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" style="fill:${SNOW};stroke:${SNOWD};stroke-width:2"/>`).join('')}${T(80, 172, 'ぼたんゆき', 'tx-s')}<rect x="180" y="110" width="110" height="40" rx="10" style="fill:${SNOW};stroke:${SNOWD};stroke-width:2"/><rect x="180" y="150" width="110" height="10" style="fill:#8a7a60"/>${T(235, 90, 'ねゆき', 'tx-s')}${sub('ゆきの いろいろな なまえ', 194)}`,
  };
  F['rsw-look'] = {
    alt: 'みてみよう。「雨」の つく ことばを「あめ」「あま」「さめ」に わけて みる',
    svg: `${['あめ', 'あま', 'さめ'].map((w, i) => `<rect x="${20 + i * 100}" y="60" width="80" height="90" rx="8" style="fill:${SNOW};stroke:${SNOWD};stroke-width:2"/>${T(60 + i * 100, 50, w, 'tx-s')}`).join('')}${T(60, 110, 'おおあめ', 'tx-s')}${T(160, 110, 'あまど', 'tx-s')}${T(260, 110, 'はるさめ', 'tx-s')}${sub('わけて みよう', 186)}`,
  };
  F['rnk-sekka'] = {
    alt: 'えどじだいの とのさま どい としつらは、けんびきょうで ゆきの けっしょうを みて、183の えを かいた',
    svg: `<rect x="40" y="40" width="110" height="130" rx="4" style="fill:${CREAM};stroke:#8a7a60;stroke-width:2"/>${flake(70, 80, 14)}${flake(120, 80, 14)}${flake(70, 135, 14)}${flake(120, 135, 14)}${T(240, 90, '183の え', 'tx-b')}${T(240, 125, '1832ねん〜', 'tx-s')}${sub('せっかずせつ', 192)}`,
  };
  F['rnk-why'] = {
    alt: 'ふって きた ゆきを みるだけでは、そらの うえの きおんや しつどは わからない',
    svg: `<path d="M60 40Q100 10 140 40Q170 40 160 60H50Q30 50 60 40Z" style="fill:#c9d2dc"/>${T(105, 50, '？', 'tx-b')}${flake(105, 110, 16)}${A('M105 130V160')}${kid(250, 95)}${sub('どこで できたか わからない', 194)}`,
  };
  F['rnk-steps'] = {
    alt: 'ゆきの しらべかたは、スケッチ（えどじだい）から しゃしん、そして じんこうゆきへ すすんだ',
    svg: `${chip(60, 90, 'スケッチ', CREAM, 36)}${A('M100 90H122')}${chip(160, 90, 'しゃしん', SNOW, 36)}${A('M200 90H222')}${chip(262, 90, 'じんこう', SNOWD, 36)}${T(60, 150, 'えどじだい', 'tx-s')}${T(262, 150, '1936ねん', 'tx-s')}${sub('しらべかたが すすんだ', 190)}`,
  };
})();
