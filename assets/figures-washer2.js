// せんたくき（きほん wmb-・たてと ドラム wmd-・かんそう wmy-・れきし wmh-）の絵。部品は figures-kit2.js。（だっすいは figures-washer.js）
// 色の約束：せんたくき＝しろと はいいろ、みず＝みずいろ、ふく＝いろいろ、ねつ＝だいだい。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, sun, ok, ng, flow } = window.AHA_KIT2;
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
})();
