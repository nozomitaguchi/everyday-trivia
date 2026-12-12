// こんぶ（きほん knb-・しゅるい knk-・ほしかた knd-・れきし knh-）の絵。部品は figures-kit2.js。（だしの えは figures-konbu.js）
// 色の約束：いきた こんぶ＝こげちゃみどり、ほした こんぶ＝くろっぽい、うみ＝みずいろ、だし＝うすき。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, sun } = window.AHA_KIT2;
  const KELP = '#7a6a35', KELPD = '#56491f', DRY = '#4b4a3c', SEA = '#cde2e8', SEAD = '#6a98bd', DASHI = '#f0e2b0', ROCK = '#9a988f', SAND = '#e8dcc0', SHIP = '#8a5a3a';
  // うみの なかで ゆれる こんぶ（ねもとが x,y）
  const kelp = (x, y, h = 110, w = 16, col = KELP) => `<path d="M${x - 3} ${y}C${x - w} ${y - h * 0.3} ${x + w} ${y - h * 0.6} ${x - 4} ${y - h}C${x + w * 1.4} ${y - h * 0.6} ${x - w * 0.3} ${y - h * 0.3} ${x + 3} ${y}Z" style="fill:${col}"/>`;
  const sea = (top = 30) => `<rect x="0" y="${top}" width="320" height="${170 - top}" style="fill:${SEA}"/><path d="M0 ${top}q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" style="fill:none;stroke:${SEAD};stroke-width:2"/>`;
  const rock = (x, y, w = 60) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="12" style="fill:${ROCK}"/>`;
  const dried = (x, y, w = 120, h = 16, col = DRY) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" style="fill:${col}"/>`;
  const bowl = (x, y, col = DASHI) => `<path d="M${x - 34} ${y}H${x + 34}Q${x + 30} ${y + 30} ${x} ${y + 30}Q${x - 30} ${y + 30} ${x - 34} ${y}Z" style="fill:#ffffff;stroke:#a89c86;stroke-width:2"/><ellipse cx="${x}" cy="${y + 2}" rx="30" ry="5" style="fill:${col}"/>`;
  const hokkaido = (x, y, s = 1, col = '#c9d8b8') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-40 10L-30 -20L-10 -30L10 -40L30 -30L50 -36L44 -16L20 -4L10 16L-6 30L-24 26L-34 40L-44 30Z" style="fill:${col}"/>`;

  // ---------- きほん ----------
  F['konbu-basics'] = {
    alt: 'こんぶは うみの いわに はえる かいそう。ながい はっぱが うみの なかで ゆれて いる',
    svg: `${sea(30)}<rect x="0" y="160" width="320" height="40" style="fill:${SAND}"/>${rock(100, 162, 80)}${rock(220, 164, 90)}${kelp(90, 156, 110)}${kelp(110, 156, 90)}${kelp(210, 158, 120)}${kelp(232, 158, 96)}${T(160, 192, 'うみの いわに はえる', 'tx-s')}`,
  };
  F['knb-hokkaido'] = {
    alt: 'にほんで たべる こんぶの 9わりは、ほっかいどうで とれる',
    svg: `${hokkaido(110, 100, 1.6)}${T(110, 104, 'ほっかいどう', 'tx-s')}${chip(250, 90, '9わり', DASHI, 40)}${sub('こんぶの ほとんどが ほっかいどう', 192)}`,
  };
  F['knb-depth'] = {
    alt: 'ほっかいどうの いわないの うみでは、すいしん やく 2メートルから 15メートルの ところに こんぶが はえて いる',
    svg: `${sea(20)}<path d="M0 50L320 170V200H0Z" style="fill:${SAND}"/>${kelp(60, 66, 40)}${kelp(150, 100, 50)}${kelp(250, 140, 56)}${T(60, 44, '2メートル', 'tx-s')}${T(270, 74, '15メートル', 'tx-s')}${sub('あさい うみの そこ', 192)}`,
  };
  F['knb-twoyears'] = {
    alt: 'いわないの こんぶは 2ねんで いっしょうを おえる。1ねんめに そだち、2ねんめの おわりに かれて ながれる',
    svg: `${sea(40)}${rock(70, 160)}${kelp(70, 154, 50)}${T(70, 62, '1ねんめ', 'tx-s')}${A('M110 120H140')}${rock(180, 160)}${kelp(180, 154, 100)}${T(180, 52, '2ねんめ', 'tx-s')}${A('M220 120H250')}<path d="M270 110q10 -10 20 0t20 0" style="fill:none;stroke:${KELPD};stroke-width:6"/>${T(280, 80, 'かれる', 'tx-s')}${sub('2ねんの いっしょう', 196)}`,
  };
  F['knb-dry'] = {
    alt: 'こんぶは なつに とって、その ひの うちに はまで おひさまに ほす',
    svg: `${sun(270, 40, 18)}<rect x="0" y="150" width="320" height="50" style="fill:#d8cdb2"/>${dried(90, 140, 130, 10)}${dried(200, 146, 130, 10)}${dried(130, 124, 120, 10)}${sub('なつに とって すぐ ほす', 192)}`,
  };
  F['knb-look'] = {
    alt: 'みてみよう。いえに ある ほした こんぶを みて、さわって みる',
    svg: `${dried(130, 100, 170, 34)}<path d="M60 96q30 -6 60 0t60 0t20 0" style="fill:none;stroke:#6e6c58;stroke-width:2"/>${kid(270, 90, 0.9)}${sub('ほした こんぶを みてみよう', 192)}`,
  };

  // ---------- しゅるい ----------
  const label4 = (names, cols) => names.map((n, i) => `${dried(80 + (i % 2) * 160, 60 + Math.floor(i / 2) * 70, 120, 22, cols[i])}${T(80 + (i % 2) * 160, 96 + Math.floor(i / 2) * 70, n, 'tx-s')}`).join('');
  F['konbu-kinds'] = {
    alt: 'こんぶには、りしりこんぶ、らうすこんぶ、ひだかこんぶ、まこんぶ など いろいろな しゅるいが ある',
    svg: `${label4(['りしり', 'らうす', 'ひだか', 'まこんぶ'], ['#4b4a3c', '#5e4a32', '#3e4a3a', '#5a5440'])}${sub('いろいろな こんぶ', 192)}`,
  };
  F['knk-map'] = {
    alt: 'りしりこんぶは りしりとうや れぶんとう、らうすこんぶは しれとこの らうす、ひだかこんぶは ひだか、まこんぶは はこだての あたりで とれる',
    svg: `${hokkaido(160, 100, 2.6)}<circle cx="94" cy="26" r="6" style="fill:${DRY}"/>${T(94, 16, 'りしり', 'tx-s')}<circle cx="270" cy="20" r="6" style="fill:${DRY}"/>${T(270, 12, 'らうす', 'tx-s')}<circle cx="180" cy="150" r="6" style="fill:${DRY}"/>${T(214, 168, 'ひだか', 'tx-s')}<circle cx="82" cy="186" r="6" style="fill:${DRY}"/>${T(130, 192, 'まこんぶ', 'tx-s')}`,
  };
  F['knk-clear'] = {
    alt: 'りしりこんぶは すきとおった じょうひんな だし。らうすこんぶは こい だしが でる',
    svg: `${bowl(90, 90, '#f6f0d8')}${T(90, 150, 'りしり：すきとおる', 'tx-s')}${bowl(230, 90, '#e8cf8a')}${T(230, 150, 'らうす：こい', 'tx-s')}${sub('だしの あじが ちがう', 192)}`,
  };
  F['knk-kansai'] = {
    alt: 'まこんぶは あわく じょうひんな あじ。かんさいでは だしと いえば まこんぶ',
    svg: `${bowl(110, 90, '#f6ecc8')}${T(110, 150, 'まこんぶ', 'tx-s')}${chip(240, 96, 'かんさい', '#e6eef0', 36)}${sub('かんさいの だし', 192)}`,
  };
  F['knk-hidaka'] = {
    alt: 'ひだかこんぶは、こんぶまきや つくだに、おでんに つかわれる',
    svg: `<ellipse cx="90" cy="100" rx="40" ry="22" style="fill:${DRY}"/><rect x="82" y="78" width="16" height="44" style="fill:#e8dcc0"/>${T(90, 150, 'こんぶまき', 'tx-s')}<path d="M210 70L230 90L210 110L190 90Z" style="fill:#5e4a32"/><path d="M200 120H260" style="stroke:#a89c86;stroke-width:3"/>${T(230, 150, 'おでん', 'tx-s')}${sub('ひだかこんぶの つかいみち', 192)}`,
  };
  F['knk-look'] = {
    alt: 'みてみよう。いえの こんぶの ふくろに、なんの こんぶと かいて あるか みる',
    svg: `<rect x="70" y="40" width="120" height="120" rx="8" style="fill:#e6eef0;stroke:#a89c86;stroke-width:2"/>${dried(130, 110, 90, 18)}${T(130, 72, '？？こんぶ', 'tx-s')}${kid(260, 90, 0.9)}${sub('ふくろを みてみよう', 192)}`,
  };

  // ---------- ほしかた ----------
  F['konbu-drying'] = {
    alt: 'なつに うみで こんぶを とり、その ひの うちに はまで ほす',
    svg: `${sea(40)}<rect x="0" y="110" width="320" height="90" style="fill:#d8cdb2"/>${kelp(60, 108, 60)}${A('M100 90H140')}${dried(220, 150, 130, 10)}${dried(220, 130, 130, 10)}${sun(280, 34, 16)}${sub('とって、ほす', 192)}`,
  };
  F['knd-summer'] = {
    alt: 'こんぶとりは なつ。ほっかいどうの うみで とる',
    svg: `${sun(260, 40, 20)}${sea(70)}<path d="M80 80H180L170 100H90Z" style="fill:${SHIP}"/>${adult(130, 50, 0.6)}${kelp(140, 170, 60)}${sub('なつの こんぶとり', 192)}`,
  };
  F['knd-sun'] = {
    alt: 'とった ひの うちに、はまで おひさまに あてて ほす',
    svg: `${sun(60, 44, 20)}<path d="M80 60L120 90M60 70L70 100" style="stroke:#e5b844;stroke-width:3"/><rect x="0" y="140" width="320" height="60" style="fill:#d8cdb2"/>${dried(170, 130, 220, 12)}${dried(170, 150, 220, 12)}${sub('その ひの うちに ほす', 192)}`,
  };
  F['knd-grade'] = {
    alt: 'ほした こんぶは、おおきさで 1とうから 6とうに わけられる',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `${dried(60 + i * 40, 100, 30, 100 - i * 13)}${T(60 + i * 40, 168, `${i + 1}とう`, 'tx-s')}`).join('')}${sub('おおきさで わける', 192)}`,
  };
  F['knd-kura'] = {
    alt: 'くらで ながい あいだ ねかせる こんぶも ある。27ねんものも ある',
    svg: `<path d="M60 160V80L160 40L260 80V160Z" style="fill:#e8e2d6;stroke:#a89c86;stroke-width:2"/><rect x="100" y="100" width="120" height="50" style="fill:#d8d0c2"/>${dried(160, 116, 90, 10)}${dried(160, 132, 90, 10)}${T(160, 192, 'くらで ねかせる', 'tx-s')}`,
  };
  F['knd-look'] = {
    alt: 'みてみよう。ほした こんぶを みずに ひとばん つけて、だしが でるか みる',
    svg: `<rect x="80" y="60" width="90" height="100" rx="6" style="fill:#eef5f7;stroke:#9ab;stroke-width:2"/><rect x="84" y="90" width="82" height="66" style="fill:${DASHI}"/>${dried(125, 120, 60, 12)}${kid(250, 90, 0.9)}${sub('ひとばん つけて みよう', 192)}`,
  };

  // ---------- れきし ----------
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L36 20H-36Z" style="fill:${SHIP}"/><path d="M0 0V-60" style="stroke:#555;stroke-width:3"/><rect x="-30" y="-56" width="54" height="48" style="fill:#f4efe2;stroke:#a89c86"/></g>`;
  F['konbu-history'] = {
    alt: 'えどじだい、きたまえぶねが ほっかいどうの こんぶを おおさかへ はこんだ',
    svg: `${sea(110)}${ship(160, 120, 1.1)}${T(50, 60, 'ほっかいどう', 'tx-s')}${T(270, 60, 'おおさか', 'tx-s')}${A('M90 70H230')}${sub('きたまえぶねで はこぶ', 192)}`,
  };
  F['knh-old'] = {
    alt: 'せんすうひゃくねん まえに、こんぶが ちょうていに おくられた ことが きろくに ある',
    svg: `<rect x="100" y="40" width="120" height="100" rx="4" style="fill:#f4efe2;stroke:#a89c86;stroke-width:2"/>${dried(160, 100, 80, 14)}<path d="M120 60H200M120 76H180" style="stroke:#a89c86;stroke-width:2"/>${sub('むかしの きろく', 192)}`,
  };
  F['knh-kitamae'] = {
    alt: 'きたまえぶねは、えどじだいの なかごろから めいじ 30ねんだいまで、ほっかいどうと おおさかを いききした。きたへ こめ、みなみへ こんぶや ニシンを はこんだ',
    svg: `${sea(120)}${ship(160, 128, 0.9)}${T(30, 50, 'きたへ：こめ', 'tx-s', 'start')}${A('M150 46H290')}${T(30, 84, 'みなみへ：こんぶ', 'tx-s', 'start')}${A('M290 80H170')}`,
  };
  F['knh-road'] = {
    alt: 'こんぶロード：おおさかに はこばれた こんぶは りゅうきゅう（おきなわ）へ、さらに しん（ちゅうごく）へ わたった',
    svg: `${chip(50, 90, 'ほっかいどう', '#c9d8b8', 40)}${chip(130, 90, 'おおさか', '#e6eef0', 34)}${chip(205, 90, 'おきなわ', '#f6e2c0', 34)}${chip(280, 90, 'ちゅうごく', '#f2c2b8', 36)}${T(160, 150, 'こんぶロード', 'tx')}`,
  };
  F['knh-okinawa'] = {
    alt: 'おきなわでは こんぶは とれないが、こんぶを つかった きょうどりょうりが ある。とやまは こんぶを たべる りょうが ぜんこくで トップクラス',
    svg: `${chip(90, 80, 'おきなわ', '#f6e2c0', 40)}${T(90, 146, 'とれないけど つかう', 'tx-s')}${chip(230, 80, 'とやま', '#e6eef0', 40)}${T(230, 146, 'たくさん たべる', 'tx-s')}${sub('こんぶの すきな ところ', 192)}`,
  };
  F['knh-look'] = {
    alt: 'みてみよう。ちずで ほっかいどうから おおさかまでの うみの みちを たどって みる',
    svg: `${hokkaido(250, 50, 0.8)}<path d="M230 70Q150 70 90 140" style="fill:none;stroke:${SEAD};stroke-width:3;stroke-dasharray:6 5"/>${T(80, 160, 'おおさか', 'tx-s')}${kid(60, 80, 0.8)}${sub('うみの みちを たどろう', 192)}`,
  };
})();
