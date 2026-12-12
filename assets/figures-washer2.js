// せんたくき（きほん wmb-・たてと ドラム wmd-・かんそう wmy-・れきし wmh-）の絵。部品は figures-kit2.js。（だっすいは figures-washer.js）
// 色の約束：せんたくき＝しろと はいいろ、みず＝みずいろ、ふく＝いろいろ、ねつ＝だいだい。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, sun, ok, ng, flow, say } = window.AHA_KIT2;
  const BODY = '#f4f6f8', EDGE = '#9aa5ad', WATER = '#8fc6e0', DRUM = '#c8d2d8', HEAT = '#e09d62', WOOD = '#c9a06a', CLOTH = ['#c9634e', '#6a98bd', '#e5b844', '#2e8a63'];
  // たて型（うえから ふた）
  const tate = (x, y, s = 1, inside = '') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-44" y="-60" width="88" height="120" rx="8" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/><rect x="-40" y="-70" width="80" height="12" rx="4" style="fill:${DRUM}"/><rect x="-34" y="-44" width="68" height="92" rx="6" style="fill:#e8eef2;stroke:${EDGE}"/>${inside}</g>`;
  // ドラム式（まえに まるい まど）
  const drum = (x, y, s = 1, inside = '') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-48" y="-60" width="96" height="120" rx="8" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/><rect x="-40" y="-52" width="80" height="14" rx="3" style="fill:${DRUM}"/><circle cx="0" cy="12" r="34" style="fill:#e8eef2;stroke:${EDGE};stroke-width:4"/>${inside}</g>`;
  const clothes = (cx, cy, r = 14) => CLOTH.map((c, i) => `<circle cx="${cx + Math.cos(i * 1.6) * r}" cy="${cy + Math.sin(i * 1.6) * r * 0.6}" r="7" style="fill:${c}"/>`).join('');
  const waterIn = (w = 64, h = 50, y = -2) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${WATER};opacity:.6"/>`;
  const tub = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="60" ry="14" style="fill:${WOOD}"/><path d="M-60 0Q-56 36 -40 40H40Q56 36 60 0" style="fill:${WOOD}"/><ellipse cx="0" cy="0" rx="52" ry="10" style="fill:${WATER};opacity:.7"/></g>`;
  const board = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-50" width="40" height="100" rx="3" style="fill:#d9b98a"/>${[-30, -20, -10, 0, 10, 20, 30].map(v => `<path d="M-16 ${v}H16" style="stroke:#a8865a;stroke-width:3"/>`).join('')}</g>`;

  // ---------- きほん ----------
  F['washing-machine-basics'] = {
    alt: 'せんたくきは、あらう、すすぐ、だっすいする、を じゅんばんに する',
    svg: `${flow(['あらう', 'すすぐ', 'だっすい'], 90, 60, 100, 34, ['#d6ecf5', '#e6f2f8', '#eeeeee'])}${sub('せんたくきの しごと', 180)}`,
  };
  F['wmb-wash'] = {
    alt: 'あらう：みずと せんざいの なかで ふくを うごかして よごれを おとす',
    svg: `${tate(160, 100, 1.1, `${waterIn(64, 50, -2)}${clothes(0, 22, 14)}`)}<path d="M60 70q10 -10 20 0M240 70q10 -10 20 0" style="fill:none;stroke:${WATER};stroke-width:3"/>${sub('みずと せんざいで あらう', 192)}`,
  };
  F['wmb-rinse'] = {
    alt: 'すすぐ：きれいな みずで せんざいを ながす',
    svg: `${tate(160, 100, 1.1, `${waterIn(64, 50, -2)}${clothes(0, 22, 14)}`)}${[130, 150, 170, 190].map(x => `<path d="M${x} 10V40" style="stroke:${WATER};stroke-width:3;stroke-dasharray:5 5"/>`).join('')}${sub('きれいな みずで すすぐ', 192)}`,
  };
  F['wmb-two'] = {
    alt: 'せんたくきには、うえから いれる たてがたと、まえから いれる ドラムしきが ある',
    svg: `${tate(90, 96, 1)}${T(90, 176, 'たてがた', 'tx-s')}${drum(230, 96, 1)}${T(230, 176, 'ドラムしき', 'tx-s')}${sub('2つの かたち', 196)}`,
  };
  F['wmb-look'] = {
    alt: 'みてみよう。いえの せんたくきは たてがたか ドラムしきか、おとなと いっしょに みる',
    svg: `${tate(100, 96, 0.9)}${T(100, 50, '？', 'tx')}${kid(240, 90, 0.9)}${sub('いえの せんたくきは どっち？', 192)}`,
  };

  // ---------- たてと ドラム ----------
  F['washing-machine-drum'] = {
    alt: 'たてがたは そこの はねで みずを かきまわして もみあらい。ドラムしきは ふくを もちあげて おとす たたきあらい',
    svg: `${tate(90, 96, 1, `${waterIn(64, 50, -2)}<path d="M-16 44H16" style="stroke:#555;stroke-width:4"/><path d="M-20 20q20 -20 40 0" style="fill:none;stroke:#555;stroke-width:2"/>`)}${T(90, 176, 'もみあらい', 'tx-s')}${drum(230, 96, 1, `${clothes(0, -6, 6)}<path d="M18 -10Q30 10 14 30" style="fill:none;stroke:#555;stroke-width:2"/>`)}${T(230, 176, 'たたきあらい', 'tx-s')}${sub('あらいかたが ちがう', 196)}`,
  };
  F['wmd-pulsator'] = {
    alt: 'たてがたは、そこの まわる はね（パルセーター）で うずを つくり、ふくを もんで こすりあわせる',
    svg: `${tate(130, 100, 1.2, `${waterIn(64, 50, -2)}<ellipse cx="0" cy="44" rx="22" ry="5" style="fill:#555"/><path d="M-20 30q20 -24 40 0q-20 -10 -40 0" style="fill:none;stroke:#2a6a8a;stroke-width:2"/>${clothes(0, 14, 12)}`)}${T(250, 160, 'まわる はね', 'tx-s')}${A('M226 156L160 154')}${sub('うずで もみあらい', 192)}`,
  };
  F['wmd-tumble'] = {
    alt: 'ドラムしきは、ななめの ドラムを まわして ふくを もちあげ、うえから おとして たたく',
    svg: `${drum(130, 100, 1.2, `<circle cx="0" cy="-12" r="7" style="fill:${CLOTH[0]}"/><path d="M0 -4V30" style="stroke:#555;stroke-width:2;stroke-dasharray:4 4"/>${clothes(0, 32, 10)}`)}<path d="M200 60q30 40 0 80" style="fill:none;stroke:#555;stroke-width:3"/>${A('M206 132L196 142')}${T(260, 100, 'もちあげて', 'tx-s')}${T(260, 120, 'おとす', 'tx-s')}${sub('たたきあらい', 192)}`,
  };
  F['wmd-water'] = {
    alt: 'つかう みずの れい：たてがた やく 150リットル、ドラムしき やく 83リットル（12キロの せんたくきの ばあい）',
    svg: `${bar(110, 60, 150 * 1.1, 28, WATER, 'たてがた', '150')}${bar(110, 110, 83 * 1.1, 28, WATER, 'ドラム', '83')}${sub('1かいに つかう みず（リットル）', 180)}`,
  };
  F['wmd-dirt'] = {
    alt: 'たてがたは どろよごれに つよく、ドラムしきは ひふの あぶらの よごれに つよい',
    svg: `${tate(80, 90, 0.8)}<ellipse cx="80" cy="166" rx="30" ry="8" style="fill:#8a6a4a"/>${T(80, 192, 'どろに つよい', 'tx-s')}${drum(240, 90, 0.8)}<ellipse cx="240" cy="166" rx="30" ry="8" style="fill:#e5c860"/>${T(240, 192, 'あぶらに つよい', 'tx-s')}`,
  };
  F['wmd-look'] = {
    alt: 'みてみよう。せんたくきが うごいて いる とき、なかの ふくの うごきを そっと みる',
    svg: `${drum(110, 96, 1, clothes(0, 12, 12))}${kid(250, 90, 0.9)}${sub('ふくの うごきを みてみよう', 192)}`,
  };

  // ---------- かんそう ----------
  F['washing-machine-dryer'] = {
    alt: 'かんそうの できる せんたくきは、あたたかい かぜを あてて ふくを かわかす',
    svg: `${drum(130, 100, 1.2, clothes(0, 12, 12))}<path d="M210 70q10 -10 20 0t20 0M210 100q10 -10 20 0t20 0" style="fill:none;stroke:${HEAT};stroke-width:3"/>${sub('あたたかい かぜで かわかす', 192)}`,
  };
  F['wmy-heater'] = {
    alt: 'ヒーターで かわかす やりかたは、ふくが いたんだり ちぢんだり しやすく、でんきだいが かかる',
    svg: `<rect x="60" y="60" width="70" height="80" rx="6" style="fill:#f6e2d4;stroke:${HEAT};stroke-width:2"/><path d="M74 80H116M74 100H116M74 120H116" style="stroke:${HEAT};stroke-width:4"/>${T(95, 160, 'ヒーター', 'tx-s')}<rect x="200" y="70" width="50" height="40" rx="4" style="fill:${CLOTH[1]}"/>${A('M210 120V136')}<rect x="208" y="140" width="34" height="26" rx="4" style="fill:${CLOTH[1]}"/>${T(225, 186, 'ちぢみやすい', 'tx-s')}`,
  };
  F['wmy-heatpump'] = {
    alt: 'ヒートポンプで かわかす やりかたは、ひくい おんどで かわかすので、ふくが いたみにくく、でんきも すくない',
    svg: `<rect x="60" y="60" width="70" height="80" rx="6" style="fill:#e6f2f8;stroke:${EDGE};stroke-width:2"/><path d="M80 80a14 14 0 1 0 30 0a14 14 0 1 0 -30 0" style="fill:none;stroke:#6a98bd;stroke-width:3"/>${T(95, 160, 'ヒートポンプ', 'tx-s')}<rect x="200" y="80" width="50" height="40" rx="4" style="fill:${CLOTH[1]}"/>${ok(225, 150, 14)}${T(225, 186, 'いたみにくい', 'tx-s')}`,
  };
  F['wmy-low'] = {
    alt: 'たてがたは ヒーターで かわかす ものが きほん。ドラムしきには ヒートポンプで かわかす ものも ある',
    svg: `${tate(90, 96, 0.9)}${T(90, 176, 'ヒーター', 'tx-s')}${drum(230, 96, 0.9)}${T(230, 176, 'ヒートポンプ など', 'tx-s')}${sub('かわかしかた', 196)}`,
  };
  F['wmy-look'] = {
    alt: 'みてみよう。おひさまで ほした ふくと、せんたくきで かわかした ふくを さわって くらべる',
    svg: `${sun(60, 50, 18)}<path d="M40 90H140" style="stroke:#888;stroke-width:2"/><rect x="70" y="92" width="40" height="34" rx="4" style="fill:${CLOTH[2]}"/>${drum(220, 100, 0.8)}${sub('さわって くらべよう', 192)}`,
  };

  // ---------- れきし ----------
  F['washing-machine-history'] = {
    alt: 'せんたくの うつりかわり：たらいと せんたくいた から、でんきせんたくき、ぜんじどうへ',
    svg: `${tub(70, 100, 0.7)}${board(70, 80, 0.5)}${A('M116 96H140')}${tate(180, 96, 0.7)}${A('M220 96H240')}${drum(276, 96, 0.6)}${T(70, 160, 'たらい', 'tx-s')}${T(180, 160, '1930', 'tx-s')}${T(276, 160, 'ぜんじどう', 'tx-s')}${sub('せんたくの うつりかわり', 192)}`,
  };
  F['wmh-board'] = {
    alt: 'せんたくいたは めいじじだいから ひろまった。いたの みぞに ふくを こすりつけて よごれを おとした',
    svg: `${tub(160, 140, 1)}${board(160, 90, 0.9)}<path d="M120 70q20 10 0 20" style="fill:none;stroke:${C.skin};stroke-width:10;stroke-linecap:round"/>${sub('めいじじだいの せんたくいた', 192)}`,
  };
  F['wmh-1930'] = {
    alt: '1930ねん、にほんで はじめての でんきせんたくきが うまれた。ねだんは 370えんで、ぎんこういんの はじめの きゅうりょう やく 70えんの 5かげつぶん いじょう',
    svg: `<g transform="translate(90 100)"><rect x="-34" y="-50" width="68" height="80" rx="30" style="fill:#e8eef2;stroke:${EDGE};stroke-width:2"/><path d="M-30 30L-36 60M30 30L36 60" style="stroke:#555;stroke-width:4"/><rect x="-20" y="-66" width="40" height="18" style="fill:${DRUM}"/></g>${chip(240, 70, '370えん', '#f6e2a8', 34)}${T(240, 130, 'きゅうりょうの', 'tx-s')}${T(240, 150, '5かげつぶん いじょう', 'tx-s')}${sub('1930ねん はじめての でんき せんたくき', 192)}`,
  };
  F['wmh-1956'] = {
    alt: '1956ねん、あらい、すすぎ、だっすいまで じどうで する ドラムしきの ぜんじどう せんたくきが にほんで はじめて うまれた',
    svg: `${drum(110, 96, 1)}${chip(250, 96, 'じどう', '#d6ecf5', 34)}${sub('1956ねん ぜんじどう', 192)}`,
  };
  F['wmh-1979'] = {
    alt: '1979ねん、コンピューターで みずの ながれを かえる ぜんじどう せんたくきが うまれた',
    svg: `${tate(110, 96, 1)}<rect x="200" y="60" width="80" height="60" rx="6" style="fill:#2f3e46"/><path d="M212 80H268M212 96H256" style="stroke:#8fd0e8;stroke-width:3"/>${sub('1979ねん コンピューターで', 192)}`,
  };
  F['wmh-look'] = {
    alt: 'みてみよう。おじいちゃんや おばあちゃんに、むかしの せんたくの しかたを きいて みる',
    svg: `${adult(100, 40, 1.1)}${kid(220, 80, 0.9)}<path d="M140 60q30 -20 60 0" style="fill:none;stroke:#9ab;stroke-width:2"/>${sub('むかしの せんたくを きいて みよう', 192)}`,
  };
  // ---------- あんぜん・かんそう・れきし（みがき） ----------
  F['wmb-safe'] = {
    alt: 'まわって いる せんたくきの ふたを あけて てを いれると、ふくに てが からまって けがを する。まわる あいだは ふたが ロックされる ものも ある',
    svg: `${tate(110, 100, 1, `${waterIn(64, 50, -2)}${clothes(0, 22, 14)}`)}${ng(110, 40, 16)}<rect x="196" y="62" width="64" height="48" rx="8" style="fill:#f2c94c"/><path d="M210 62v-14a18 18 0 0 1 36 0v14" style="fill:none;stroke:#7a6a3a;stroke-width:6"/>${T(228, 128, 'ロック', 'tx-s')}${sub('まわる ときは てを いれない', 192)}`,
  };
  F['wmd-lock'] = {
    alt: 'ドラムしきの とびらは こどもの せでも はいれる たかさ。つかわない ときは とびらを しめて チャイルドロック',
    svg: `${drum(100, 100, 1.1)}${kid(220, 96, 0.9)}<path d="M150 112H180" style="stroke:#c9634e;stroke-width:3;stroke-dasharray:4 4"/>${chip(100, 40, 'しめる', '#f2c94c', 30)}${sub('つかわない ときは しめておく', 192)}`,
  };
  F['wmd-tataki'] = {
    alt: 'ドラムしきは すくない みずで、ドラムを まわして ふくを もちあげて おとす たたきあらい',
    svg: `${drum(110, 100, 1.1, `<rect x="-30" y="30" width="60" height="14" rx="4" style="fill:${WATER};opacity:.7"/><circle cx="14" cy="-8" r="8" style="fill:${CLOTH[0]}"/><path d="M14 4V26" style="stroke:${CLOTH[0]};stroke-width:3;stroke-dasharray:4 3"/>`)}${A('M230 60A40 40 0 1 1 229 60', '#e09d62')}${T(232, 160, 'もちあげて おとす', 'tx-s')}${sub('すくない みずで たたきあらい', 192)}`,
  };
  F['wmy-temp'] = {
    alt: 'かわかす かぜの あつさ。ヒートポンプは やく65ど、ヒーターは 80ど ちかく',
    svg: `${bar(130, 70, 104, 26, '#8fc6e0', 'ヒートポンプ', '65ど')}${bar(130, 116, 128, 26, HEAT, 'ヒーター', '80ど')}${sub('かわかす かぜの あつさ', 192)}`,
  };
  F['wmy-power'] = {
    alt: 'あらって かわかすまでの でんき。ヒートポンプは ヒーターの やく3ぶんの1',
    svg: `${bar(130, 70, 40, 26, '#8fc6e0', 'ヒートポンプ', 'やく800')}${bar(130, 116, 120, 26, HEAT, 'ヒーター', 'やく2400')}${T(160, 40, 'でんきの りょう', 'tx-s')}${sub('ヒートポンプは やく3ぶんの1', 192)}`,
  };
  F['wmy-oil'] = {
    alt: 'あぶらの しみた ぬのは、ねつが たまって ひとりでに ひが つく ことが ある。かんそうきに いれない',
    svg: `<rect x="50" y="70" width="90" height="56" rx="6" style="fill:#f0dfa8"/><ellipse cx="90" cy="96" rx="26" ry="14" style="fill:#d8b04c;opacity:.8"/>${T(95, 146, 'あぶらの ぬの', 'tx-s')}${drum(236, 96, 0.9)}${ng(236, 100, 20)}<path d="M150 98H186" style="stroke:#9aa5ad;stroke-width:3"/>${sub('かんそうきに いれない', 192)}`,
  };
  F['wmh-1953'] = {
    alt: '1953ねん、あらう そうと しぼる そうが ならんだ にそうしきが うまれた。そのまえは ローラーで しぼって いた',
    svg: `<g transform="translate(60 0)"><circle cx="0" cy="80" r="14" style="fill:${DRUM};stroke:${EDGE};stroke-width:2"/><circle cx="0" cy="110" r="14" style="fill:${DRUM};stroke:${EDGE};stroke-width:2"/><path d="M14 80h18" style="stroke:${EDGE};stroke-width:4"/></g>${T(64, 150, 'ローラー', 'tx-s')}<path d="M100 96H130" style="stroke:#9aa5ad;stroke-width:3"/><rect x="140" y="50" width="140" height="96" rx="8" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/><rect x="150" y="62" width="56" height="74" rx="5" style="fill:${WATER};opacity:.6"/><rect x="214" y="62" width="56" height="74" rx="5" style="fill:#e8eef2;stroke:${EDGE}"/>${T(178, 160, 'あらう', 'tx-s')}${T(242, 160, 'しぼる', 'tx-s')}${sub('1953ねん にそうしき', 192)}`,
  };
  F['wmh-1960'] = {
    alt: '1960ねんごろから、えんしんりょくで よく しぼれる にそうしきが ひろまった',
    svg: `<rect x="40" y="50" width="120" height="96" rx="8" style="fill:${BODY};stroke:${EDGE};stroke-width:2"/><rect x="50" y="62" width="48" height="74" rx="5" style="fill:${WATER};opacity:.6"/><rect x="104" y="62" width="48" height="74" rx="5" style="fill:#e8eef2;stroke:${EDGE}"/>${A('M220 70A30 30 0 1 1 219 70', '#e09d62')}${[0, 1, 2, 3].map(i => `<circle cx="${220 + Math.cos(i * 1.57) * 44}" cy="${100 + Math.sin(i * 1.57) * 44}" r="4" style="fill:${WATER}"/>`).join('')}${sub('1960ねんごろ にそうしきが ひろまる', 192)}`,
  };

  // ---------- ことば ----------
  F['washing-machine-words'] = {
    alt: '「せんたく」の じには どちらも みずの しるしが ついて いる。みずで あらう ことを あらわす',
    svg: `${chip(90, 80, 'みず', '#d6ecf5', 36)}${T(160, 88, '＋', 'tx')}${chip(230, 80, 'あらう', '#eeeeee', 36)}${[120, 160, 200].map(x => `<path d="M${x} 130q6 10 0 16q-6 -6 0 -16" style="fill:${WATER}"/>`).join('')}${sub('せんたく＝みずで あらう', 192)}`,
  };
  F['wmw-old'] = {
    alt: '「せんたく」と いう ことばは、1035ねんの ぶんしょにも でて くる',
    svg: `<rect x="90" y="40" width="140" height="110" rx="4" style="fill:#f3e6c8;stroke:#b89a64;stroke-width:2"/>${[66, 86, 106, 126].map(y => `<path d="M110 ${y}H210" style="stroke:#b89a64;stroke-width:2"/>`).join('')}${chip(250, 50, '1035', '#e5b844', 26)}${sub('1035ねんの ぶんしょにも ある', 192)}`,
  };
  F['wmw-fumi'] = {
    alt: 'むかしは、いどの そばで たらいの ふくを あしで ふんで あらって いた',
    svg: `<rect x="40" y="70" width="50" height="70" rx="4" style="fill:#b9b2a6"/><rect x="34" y="62" width="62" height="12" rx="3" style="fill:#8f877a"/>${T(65, 160, 'いど', 'tx-s')}${tub(190, 140, 0.9)}${kid(190, 76, 0.85)}${sub('あしで ふんで あらう', 192)}`,
  };
  F['wmw-mukuroji'] = {
    alt: 'ムクロジの みを くだいて みずに さらすと あわが たつ。せっけんの かわりに つかった',
    svg: `${[0, 1, 2].map(i => `<circle cx="${70 + i * 30}" cy="90" r="13" style="fill:#c9a24a;stroke:#8a6a2a;stroke-width:2"/>`).join('')}${T(100, 130, 'ムクロジの み', 'tx-s')}<path d="M150 90H180" style="stroke:#9aa5ad;stroke-width:3"/>${tub(240, 110, 0.6)}${[0, 1, 2, 3, 4].map(i => `<circle cx="${218 + i * 11}" cy="${96 - (i % 2) * 10}" r="${6 + (i % 2) * 2}" style="fill:#fff;stroke:${WATER};stroke-width:2"/>`).join('')}${sub('あわが たつ', 192)}`,
  };
  F['wmw-laundry'] = {
    alt: 'えいごの ランドリーは、ラテンごの 「ラワーレ（あらう）」から きた',
    svg: `${flow(['ラワーレ', 'ランドリー'], 90, 100, 120, 40, ['#eeeeee', '#d6ecf5'])}${T(100, 150, 'あらう', 'tx-s')}${T(220, 150, 'せんたくする ばしょ', 'tx-s')}${sub('もとは 「あらう」', 192)}`,
  };
  F['wmw-look'] = {
    alt: 'みてみよう。せんたくもの、せんたくばさみ、コインランドリー。せんたくの つく ことばを さがす',
    svg: `<path d="M40 60H190" style="stroke:#9aa5ad;stroke-width:3"/>${[70, 120, 160].map((x, i) => `<rect x="${x - 14}" y="62" width="28" height="36" rx="3" style="fill:${CLOTH[i]}"/><rect x="${x - 3}" y="54" width="6" height="14" style="fill:#e5b844"/>`).join('')}${kid(250, 90, 0.85)}${sub('せんたくの つく ことばを さがそう', 192)}`,
  };
})();
