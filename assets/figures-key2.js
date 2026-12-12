// かぎ（ことば kgw-・れきし kgh-・くらの かぎ kgk-・しるし kgc-）の絵。部品は figures-kit2.js。（ピンタンブラーの えは figures-key.js）
// 色の約束：かぎ＝きいろ、じょう＝はいいろ、てつの ふるい かぎ＝こげちゃ、くら＝しろかべ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, ok, ng, clock, say } = window.AHA_KIT2;
  const KEY = '#e5b844', KEYD = '#b8902a', LOCK = '#9aa5a9', LOCKD = '#6c777b', IRON = '#5b4636', WOOD = '#b0835a', WALL = '#f4f1ea', WALLD = '#d8d2c4', ROOF = '#55514a';
  // いまの かぎ（あたまが x,y、みぎむき）
  const key = (x, y, s = 1, col = KEY) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" style="fill:${col}"/><circle cx="-4" r="5" style="fill:#ffffff"/><path d="M14 -5H76V5H70V12H64V5H58V10H52V5H14Z" style="fill:${col}"/></g>`;
  // じょう（とびらの よこの きんぞく と かぎあな）
  const lockBox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-50" width="52" height="100" rx="8" style="fill:${LOCK}"/><circle cy="-10" r="12" style="fill:${LOCKD}"/><rect x="-3" y="-14" width="6" height="18" rx="2" style="fill:#333"/><rect x="26" y="20" width="22" height="12" style="fill:${LOCKD}"/></g>`;
  // わじょう（はこがたの じょうと つる）
  const wajo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -10V-34Q-30 -54 0 -54Q30 -54 30 -34V-10" style="fill:none;stroke:${IRON};stroke-width:7"/><rect x="-44" y="-12" width="88" height="44" rx="6" style="fill:${IRON}"/><path d="M-30 2h60M-30 18h60" style="stroke:#8a6f58;stroke-width:2"/><circle cx="-30" cy="10" r="4" style="fill:#2b2118"/></g>`;
  // くら
  const kura = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -50L0 -80L70 -50Z" style="fill:${ROOF}"/><rect x="-60" y="-50" width="120" height="100" style="fill:${WALL};stroke:${WALLD};stroke-width:2"/><rect x="-60" y="30" width="120" height="20" style="fill:#7d8a8f"/><rect x="-22" y="-20" width="44" height="60" style="fill:${IRON}"/></g>`;
  // まごのて がたの くらの かぎ（ねもとが x,y、みぎむき）
  const kuraKey = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-8" width="50" height="16" rx="5" style="fill:${WOOD}"/><path d="M40 -3H170V3H40Z" style="fill:${IRON}"/><path d="M110 -3q8 -14 16 0" style="fill:none;stroke:${IRON};stroke-width:5"/><path d="M168 -10V10H180V-10Z" style="fill:${IRON}"/></g>`;
  // しるしの バッジ
  const badge = (x, y, r = 34) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.blue}"/><circle cx="${x}" cy="${y}" r="${r - 6}" style="fill:none;stroke:#ffffff;stroke-width:2"/>${r >= 30 ? `<text class="tx-s" x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#ffffff">シーピー</text>` : ''}`;

  // ---------- ことば ----------
  F['key-words'] = {
    alt: 'とびらに ついて しめる ほうが「じょう」、てに もって まわす ほうが「かぎ」',
    svg: `${lockBox(90, 96)}${key(180, 96, 1.1)}${T(90, 176, 'じょう（ロック）')}${T(225, 176, 'かぎ（キー）')}${A('M176 96H128')}`,
  };
  F['kgw-everyday'] = {
    alt: 'ふだんは どちらも「かぎ」と よぶ ことが おおい。「かぎを かけた」の かぎは、ほんとうは じょうの こと',
    svg: `${kid(80, 70, 1.1)}${say(140, 30, 160, 50, 'かぎを かけたよ', 120, 70)}${lockBox(220, 140, 0.55)}${T(160, 192, 'かけたのは ほんとうは「じょう」', 'tx-s')}`,
  };
  F['kgw-set'] = {
    alt: 'じょうと かぎは ふたつで ひとくみ。どちらか ひとつでは あけしめ できない',
    svg: `${lockBox(100, 90, 0.9)}${T(160, 96, '＋', 'tx')}${key(190, 90, 1)}${sub('ふたつで ひとくみ', 180)}`,
  };
  F['kgw-look'] = {
    alt: 'いえの げんかんで、どれが じょうで どれが かぎかを さがして みよう',
    svg: `<rect x="40" y="20" width="110" height="160" rx="6" style="fill:${WOOD}"/>${lockBox(130, 100, 0.5)}<circle cx="130" cy="95" r="22" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:4 3"/>${key(200, 110, 0.9)}${T(130, 195, 'じょう', 'tx-s')}${T(240, 150, 'かぎ', 'tx-s')}`,
  };

  // ---------- れきし（わじょう） ----------
  F['key-history'] = {
    alt: 'にほんで つくられた じょうを「わじょう」と いう。なかに いたバネが あり、かぎで はさむと はずれる',
    svg: `${wajo(110, 110, 1.2)}${T(110, 180, 'わじょう')}${chip(240, 90, 'あすか じだいから', C.pale, 50)}`,
  };
  F['kgh-old'] = {
    alt: 'のこって いる いちばん ふるい わじょうは あすか じだいの ものと いわれる。ならの しょうそういんの くらにも わじょうが かかって いる',
    svg: `${chip(80, 80, 'あすか', C.pale, 40)}${A('M124 80H164')}${chip(230, 80, 'しょうそういん', C.grayL, 56)}${wajo(230, 170, 0.6)}${sub('ふるくから ある', 192)}`,
  };
  F['kgh-spring'] = {
    alt: 'わじょうの なかには いたバネが 2ほんから 6ほん。かぎで バネを はさんで ちぢめると、つるが ぬけて あく',
    svg: `<rect x="40" y="70" width="240" height="60" rx="8" style="fill:${LOCK}"/>${[0, 1, 2].map(i => `<path d="M${120 + i * 40} 100L${150 + i * 40} 82M${120 + i * 40} 100L${150 + i * 40} 118" style="stroke:${IRON};stroke-width:4"/>`).join('')}<rect x="60" y="94" width="70" height="12" style="fill:${IRON}"/>${T(160, 50, 'いたバネを かぎで はさむ', 'tx-s')}${T(160, 174, 'バネが すぼまると つるが ぬける', 'tx-s')}`,
  };
  F['kgh-more'] = {
    alt: 'いたバネの かずが おおいほど ふくざつに なって、やぶられにくい',
    svg: `${[2, 4, 6].map((n, i) => `<g>${Array.from({ length: n }, (_, j) => `<path d="M${50 + i * 100 + j * 8} 110L${62 + i * 100 + j * 8} 90" style="stroke:${IRON};stroke-width:3"/>`).join('')}${T(70 + i * 100, 140, `${n}ほん`, 'tx-s')}</g>`).join('')}${A('M40 160H280')}${T(160, 186, 'おおいほど やぶられにくい', 'tx-s')}`,
  };
  F['kgh-smith'] = {
    alt: 'えどじだいは くらが たくさん たてられ、かたなを つくって いた かじやが わじょうを つくるように なった',
    svg: `${kura(80, 110, 0.8)}${adult(220, 50, 0.9)}<rect x="250" y="100" width="40" height="14" style="fill:${IRON}"/>${T(80, 186, 'くらが ふえた', 'tx-s')}${T(230, 186, 'かたなかじが つくった', 'tx-s')}`,
  };
  F['kgh-local'] = {
    alt: 'はものの さんちでは すぐれた わじょうが うまれた。とさじょう、あわじょう、いなばじょう、あきじょう',
    svg: `${chip(70, 70, 'とさ', C.pale, 34)}${chip(170, 70, 'あわ', C.pale, 34)}${chip(70, 150, 'いなば', C.pale, 34)}${chip(170, 150, 'あき', C.pale, 34)}${wajo(260, 120, 0.7)}${sub('はものの まちの じょう', 196)}`,
  };
  F['kgh-look'] = {
    alt: 'ふるい くらを みかけたら、とびらの じょうを みて みよう',
    svg: `${kura(110, 110, 1)}<circle cx="110" cy="100" r="30" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:4 3"/>${kid(240, 80, 1)}${sub('くらの とびらを みてみよう', 192)}`,
  };

  // ---------- くらの かぎ ----------
  F['key-kura'] = {
    alt: 'えどじだいの くらの かぎは、まごのての ような かたち。てつで できて いて、ながさは 20〜30センチ',
    svg: `${kuraKey(50, 90, 1.2)}${A('M50 130H266')}${A('M266 130H50')}${T(160, 154, '20〜30センチ', 'tx-s')}${T(160, 40, 'まごのての かたち', 'tx-s')}`,
  };
  F['kgk-double'] = {
    alt: 'くらの とびらの うちがわに ひきどが あり、そこにも じょうが かかって いた。とびらは にじゅう',
    svg: `<rect x="40" y="40" width="110" height="130" style="fill:${IRON}"/><rect x="170" y="40" width="110" height="130" style="fill:${WOOD}"/>${T(95, 30, 'そとの とびら', 'tx-s')}${T(225, 30, 'うちの ひきど', 'tx-s')}${wajo(95, 120, 0.5)}<rect x="215" y="60" width="20" height="30" style="fill:${IRON}"/>${sub('じょうが ふたつ', 192)}`,
  };
  F['kgk-otoshi'] = {
    alt: 'ひきどを しめると「おとし」が あなに ストンと おちて、かってに じょうが かかる',
    svg: `<rect x="60" y="110" width="200" height="20" style="fill:${WOOD}"/><rect x="150" y="128" width="30" height="30" style="fill:#5a4a3a"/><rect x="152" y="50" width="26" height="70" style="fill:${IRON}"/>${A('M200 60V120')}${T(160, 40, 'おとし', 'tx-s')}${sub('しめると かってに かかる', 186)}`,
  };
  F['kgk-three'] = {
    alt: 'くらの かぎで あけるには、ながさ、とちゅうの こぶの かたち、さきの かたちの みっつが あう ことが ひつよう',
    svg: `${kuraKey(40, 100, 1.2)}${T(130, 60, 'こぶ', 'tx-s')}${T(256, 70, 'さき', 'tx-s')}${T(160, 150, 'ながさ', 'tx-s')}${sub('みっつ そろうと あく', 186)}`,
  };
  F['kgk-honya'] = {
    alt: 'かぎは おおきくて もちあるけないので、おもやで しまって いたと かんがえられて いる',
    svg: `<path d="M30 80L90 40L150 80Z" style="fill:${ROOF}"/><rect x="40" y="80" width="100" height="80" style="fill:${WALL};stroke:${WALLD};stroke-width:2"/>${kuraKey(60, 120, 0.4)}${kura(240, 120, 0.7)}${T(90, 182, 'おもや', 'tx-s')}${T(240, 182, 'くら', 'tx-s')}${A('M150 110H180')}`,
  };
  F['kgk-look'] = {
    alt: 'はくぶつかんで ふるい かぎを みたら、ながさと さきの かたちを くらべて みよう',
    svg: `${kuraKey(30, 80, 0.9)}${key(210, 140, 1)}${kid(70, 120, 0.8)}${sub('ながさと さきを くらべよう', 192)}`,
  };

  // ---------- しるし（シーピーマーク） ----------
  F['key-cp'] = {
    alt: 'ぼうはんの せいのうが たかい じょうや ガラスには「シーピーマーク」が ついて いる（えは イメージ）',
    svg: `${badge(100, 90, 44)}${lockBox(220, 90, 0.9)}${sub('ぼうはん の しるし', 180)}`,
  };
  F['kgc-five'] = {
    alt: 'はいるのに 5ふん いじょう かかると、どろぼうの 7わりが あきらめる という ちょうさが ある',
    svg: `${clock(80, 80, 40, 0, 5)}${T(80, 150, '5ふん', 'tx')}${A('M140 80H180')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${200 + (i % 5) * 22}" cy="${64 + Math.floor(i / 5) * 32}" r="9" style="fill:${i < 7 ? C.green : C.gray}"/>`).join('')}${T(244, 150, '10にんに 7にん', 'tx-s')}${sub('あきらめる', 186)}`,
  };
  F['kgc-test'] = {
    alt: 'くにと かいしゃの あつまりが きめた ためしに ごうかくした ものだけが、しるしを つけられる',
    svg: `${lockBox(70, 96, 0.8)}${A('M110 96H150')}${chip(190, 96, 'ためし', C.pale, 34)}${A('M228 96H250')}${badge(280, 96, 26)}${sub('ごうかくしたら つけられる', 186)}`,
  };
  F['kgc-year'] = {
    alt: 'シーピーマークは 2004ねんに きめられた。シーピーは ぼうはんを あらわす えいごの かしらもじ',
    svg: `${chip(80, 90, '2004ねん', C.pale, 44)}${A('M128 90H170')}${badge(230, 90, 40)}${sub('ぼうはんの かしらもじ', 180)}`,
  };
  F['kgc-not'] = {
    alt: 'しるしが あっても、どんな ときでも 5ふん いじょう もつと やくそく する ものでは ない',
    svg: `${badge(90, 90, 34)}${T(160, 96, '≠', 'tx')}${T(240, 96, 'ぜったい', 'tx')}${ng(240, 90, 30)}${sub('かならず まもれる わけでは ない', 180)}`,
  };
  F['kgc-look'] = {
    alt: 'いえの まどや げんかんの じょうに、シーピーマークが あるか さがして みよう',
    svg: `<rect x="40" y="30" width="120" height="140" rx="6" style="fill:${C.waterL};stroke:${C.gray};stroke-width:3"/>${badge(130, 150, 14)}<circle cx="130" cy="150" r="22" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:4 3"/>${kid(240, 80, 1)}${sub('まどの すみを みてみよう', 194)}`,
  };
  F['kgw-hook'] = {
    alt: '「かぎ」は、さきが まがった どうぐの「かぎ（かぎ）」と おなじ ところから きた ことば',
    svg: `${key(50, 90, 1)}${T(90, 140, 'かぎ', 'tx-s')}<path d="M230 30V110Q230 140 205 140Q185 140 185 120" style="fill:none;stroke:${IRON};stroke-width:7;stroke-linecap:round"/>${T(230, 170, 'さきが まがった かぎ', 'tx-s')}${T(150, 96, '＝', 'tx')}${sub('おなじ ねっこの ことば', 194)}`,
  };
  F['kgw-old'] = {
    alt: '720ねんの『にほんしょき』に「かぎ」と よませる ことばが でて くる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 85, 'かぎ', 'tx-b')}<path d="M100 110H220M100 125H200" style="stroke:${C.gray};stroke-width:2"/>${sub('720ねんの ほん', 186)}`,
  };
  F['kgw-hold'] = {
    alt: '「かぎを にぎる」は、とくために いちばん だいじな ものを もって いる こと',
    svg: `${adult(80, 110, 1)}${key(140, 70, 0.8)}${say(190, 40, 110, 46, 'これが だいじ', 175, 75)}${sub('かぎを にぎる', 190)}`,
  };
  F['kgh-ebi'] = {
    alt: 'えびのように はんえんけいに まがった「えびじょう」。あすかじだいの ものも みつかって いる',
    svg: `<path d="M90 110Q90 50 160 50Q230 50 230 110" style="fill:none;stroke:${IRON};stroke-width:8"/><rect x="80" y="100" width="160" height="30" rx="8" style="fill:${IRON}"/>${T(160, 166, 'えびじょう', 'tx')}${sub('あすかじだいの ものも ある', 192)}`,
  };
  F['kgh-egypt'] = {
    alt: 'エジプトでは、やく 4000ねんまえの かべえに おおきな きの かぎが かかれて いる',
    svg: `<rect x="40" y="30" width="240" height="130" rx="6" style="fill:#e9d7a8"/><path d="M90 60V140" style="stroke:${WOOD};stroke-width:10"/><path d="M90 60H200M180 60V80M195 60V80" style="stroke:${WOOD};stroke-width:10"/>${adult(240, 100, 0.6)}${sub('やく 4000ねんまえの かべえ', 188)}`,
  };
  F['kgk-fire'] = {
    alt: 'どぞうの かべは 20〜30センチの あつさ。かじの ときは とびらを しめ、すきまを ねんどで ぬりこめた',
    svg: `${kura(110, 110, 1)}<path d="M220 150Q230 110 245 140Q255 90 270 135Q280 115 285 150Z" style="fill:#e0625a"/>${T(110, 186, 'かべ 20〜30センチ', 'tx-s')}${T(250, 178, 'かじ', 'tx-s')}`,
  };
  F['kgc-attack'] = {
    alt: 'ドア・じょう・ガラス・シャッターなどを、ほんとうの てぐちを もとに こうげきして ためす',
    svg: `${lockBox(90, 100, 1)}<path d="M170 70L210 110M210 70L170 110" style="stroke:${LOCKD};stroke-width:5"/>${clock(250, 90, 26, 0, 25)}${sub('ほんとうの てぐちで ためす', 186)}`,
  };
  F['kgc-count'] = {
    alt: '2026ねん 3がつの おわりには、17しゅるい 3545ひんもくが のって いる',
    svg: `${['ドア', 'じょう', 'まど', 'ガラス'].map((s, i) => chip(70 + i * 60, 80, s, i % 2 ? C.grayL : '#f6e7b5', 27)).join('')}${T(160, 140, '17しゅるい 3545ひんもく', 'tx')}${sub('2026ねん 3がつ', 186)}`,
  };
  // ---------- あげ（れきし） ----------
  const flatKey = (x, y, s = 1, col = '#c9a24a') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-30" cy="0" r="14" style="fill:none;stroke:${col};stroke-width:6"/><path d="M-16 -5H40V5L34 12L28 5L22 12L16 5L10 12L4 5H-16Z" style="fill:${col}"/></g>`;
  F['kgh-yale'] = {
    alt: '1861ねん、イェールは ぎざぎざの ついた ちいさな ひらたい かぎの シリンダーじょうの とっきょを とった',
    svg: `${flatKey(110, 90, 1.6)}${T(250, 80, '1861ねん', 'tx-b')}${T(250, 110, 'イェール', 'tx-s')}${sub('ちいさく ひらたい かぎ', 186)}`,
  };
  F['kgh-steps'] = {
    alt: 'おおきな きの かぎ から わじょう、ぎざぎざの かぎ、ディンプルキーへ。こじあけられにくく する くふうが つづいた',
    svg: `${['き の かぎ', 'わじょう', 'ぎざぎざ', 'ディンプル'].map((w, i) => `${chip(40 + i * 80, 90, w, ['#d9c4a0', '#b8a07a', '#e5d39a', '#cde2e8'][i], 37)}`).join('')}${sub('あけられにくく する くふう', 170)}`,
  };
})();
