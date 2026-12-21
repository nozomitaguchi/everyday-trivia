// キリンの絵（gfb- きほん、gfn- くび、gfh- しんぞう、gft- した、gfr- れきし、gfw- ことば）。部品は figures-kit2.js。
// 色の約束：キリン＝こがね いろに ちゃいろの あみめ、した＝くろむらさき、ほね＝うすい クリーム、ち（どうみゃく）＝あか・（じょうみゃく）＝あお、きりん（でんせつ）＝みどりと きん。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, ng, ok, chip, bar, say, sun } = window.AHA_KIT2;
  const GOLD = '#e8c170', SPOT = '#a8703f', HOOF = '#5b4636', TONGUE = '#5b4a6e', BONE = '#efe6d2', BONEL = '#b9a988', GRASS = '#d9e6c0', SAV = '#f3e6c4', TREE = '#6f9a5a';
  const spot = (x, y, w = 12, h = 9, r = 0) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" transform="rotate(${r} ${x} ${y})" style="fill:${SPOT}"/>`;
  // たって いる キリン（よこむき、みぎむき）。(x, y) は あしもと、たかさ やく 190*s。o.drink: くびを さげる
  const gir = (x, y, s = 1, o = {}) => {
    const neck = o.drink ? 'M22 -112L40 -106L92 -24L78 -16Z' : 'M22 -112L42 -108L74 -182L58 -188Z';
    const hx = o.drink ? 90 : 70, hy = o.drink ? -12 : -190, hr = o.drink ? 70 : -20;
    const nspots = o.drink ? [[44, -92], [56, -70], [68, -50]] : [[40, -128], [48, -148], [56, -166]];
    const fl = o.drink ? 'M24 -88L44 -2M34 -88L58 -2' : 'M24 -88L24 -2M36 -88L36 -2';
    return `<g transform="translate(${x} ${y}) scale(${o.left ? -s : s} ${s})">
      <path d="M-30 -86L-32 -2M-18 -86L-18 -2${fl}" style="fill:none;stroke:${GOLD};stroke-width:8;stroke-linecap:round"/>
      ${[[-32, -2], [-18, -2], [o.drink ? 44 : 24, -2], [o.drink ? 58 : 36, -2]].map(([a, b]) => `<rect x="${a - 5}" y="${b - 5}" width="10" height="7" rx="2" style="fill:${HOOF}"/>`).join('')}
      <path d="M-44 -100Q-52 -76 -50 -58" style="fill:none;stroke:${GOLD};stroke-width:3"/><path d="M-50 -60l-4 10l8 0z" style="fill:${HOOF}"/>
      <path d="${neck}" style="fill:${GOLD}"/>
      <ellipse cx="0" cy="-98" rx="46" ry="22" transform="rotate(-10 0 -98)" style="fill:${GOLD}"/>
      ${[[-28, -98], [-10, -104], [8, -108], [24, -112], [-20, -84], [0, -88], [18, -94], [-36, -90]].map(([a, b]) => spot(a, b, 13, 10)).join('')}
      ${nspots.map(([a, b]) => spot(a, b, 9, 8, o.drink ? 50 : -60)).join('')}
      <g transform="translate(${hx} ${hy}) rotate(${hr})"><ellipse cx="6" cy="0" rx="17" ry="8" style="fill:${GOLD}"/><path d="M-4 -6L-6 -18M4 -6L4 -18" style="stroke:${GOLD};stroke-width:3.5;stroke-linecap:round"/><circle cx="-6" cy="-19" r="2.8" style="fill:${HOOF}"/><circle cx="4" cy="-19" r="2.8" style="fill:${HOOF}"/><path d="M-8 -4l-10 -5l2 7z" style="fill:${GOLD}"/><circle cx="2" cy="-3" r="1.8" class="coal"/>${o.tongue ? `<path d="M22 2q14 2 18 -10" style="fill:none;stroke:${TONGUE};stroke-width:4;stroke-linecap:round"/>` : ''}</g>
    </g>`;
  };
  // かお（よこ）だけ、おおきく
  const head = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 30L-20 -4L4 -2L-8 40Z" style="fill:${GOLD}"/><ellipse cx="10" cy="0" rx="34" ry="16" style="fill:${GOLD}"/><path d="M-10 -12L-14 -36M6 -12L6 -36" style="stroke:${GOLD};stroke-width:7;stroke-linecap:round"/><circle cx="-14" cy="-38" r="5.5" style="fill:${HOOF}"/><circle cx="6" cy="-38" r="5.5" style="fill:${HOOF}"/><path d="M-18 -6l-18 -10l4 14z" style="fill:${GOLD}"/><circle cx="0" cy="-5" r="3.2" class="coal"/><circle cx="38" cy="-2" r="2" style="fill:${HOOF}"/>${o.tongue ? `<path d="M40 8q${o.tl || 40} 4 ${(o.tl || 40) + 8} -24" style="fill:none;stroke:${TONGUE};stroke-width:7;stroke-linecap:round"/>` : ''}</g>`;
  const acacia = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-60M0 -40L-20 -60M0 -46L18 -64" style="fill:none;stroke:${C.brown};stroke-width:5;stroke-linecap:round"/><ellipse cx="0" cy="-70" rx="50" ry="14" style="fill:${TREE}"/></g>`;
  const ground = (y = 170) => `<rect x="0" y="${y}" width="320" height="${200 - y}" style="fill:${SAV}"/>`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 24; return `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="22" rx="11" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const boneSeg = (x, y, w, h, r = 0, fill = BONE) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="4" transform="rotate(${r} ${x} ${y})" style="fill:${fill};stroke:${BONEL};stroke-width:1.5"/>`;
  // でんせつの きりん（みどりの からだに きんの たてがみ）
  const qilin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -10L-34 30M-14 -10L-14 30M16 -10L16 30M30 -10L32 30" style="stroke:${C.green};stroke-width:7;stroke-linecap:round"/><ellipse cx="0" cy="-14" rx="40" ry="18" style="fill:${C.green}"/>${[-24, -8, 8, 24].map(a => `<circle cx="${a}" cy="-16" r="5" style="fill:#7bbf98"/>`).join('')}<path d="M28 -22L50 -50L64 -44L44 -16Z" style="fill:${C.green}"/><circle cx="58" cy="-52" r="11" style="fill:${C.green}"/><path d="M56 -62L58 -78" style="stroke:${C.yellow};stroke-width:3;stroke-linecap:round"/><path d="M40 -50q-6 10 -14 12M46 -40q-8 8 -16 8" style="fill:none;stroke:${C.yellow};stroke-width:3"/><circle cx="61" cy="-54" r="1.8" class="coal"/><path d="M-40 -14q-14 -10 -10 -26" style="fill:none;stroke:${C.yellow};stroke-width:4"/></g>`;

  // ---------- きほん（gfb-） ----------
  F['giraffe-basics'] = {
    alt: 'キリンは りくで いちばん せの たかい どうぶつ。アフリカの サバンナに すむ',
    svg: `${ground(170)}${acacia(250, 170, 1)}${gir(110, 172, 0.78)}
      ${cap('りくで いちばん せが たかい')}`,
  };
  F['gfb-tall'] = {
    alt: 'たかさは 4.5〜6メートル、たいじゅうは 800〜1200キロ。おとなの あたまは じめんから やく 6メートル',
    svg: `${ground(176)}${gir(110, 178, 0.78)}${kid(230, 122, 0.6)}<path d="M290 18V176" style="stroke:${C.gray};stroke-width:2"/><path d="M284 18H296M284 176H296" style="stroke:${C.gray};stroke-width:2"/>
      ${T(272, 60, '4.5〜6m', 'tx-s', 'end')}${T(272, 80, '800〜1200kg', 'tx-s', 'end')}${T(230, 194, 'ひと', 'tx-s')}`,
  };
  F['gfb-map'] = {
    alt: 'キリンは アフリカの サハラさばくより みなみの サバンナに すむ',
    svg: `<path d="M110 30Q160 18 200 34Q230 60 222 90Q214 110 230 130Q210 176 180 186Q160 170 150 140Q120 120 112 100Q80 80 90 50Z" style="fill:${GRASS};stroke:${C.gray};stroke-width:1.5"/>
      <path d="M104 40Q160 30 214 46L218 74Q160 66 100 68Z" style="fill:#efe0b8"/>${T(160, 60, 'サハラさばく', 'tx-s')}
      ${gir(170, 148, 0.28)}${gir(196, 120, 0.22)}${T(262, 110, 'サバンナ', 'tx-s')}${T(60, 120, 'アフリカ', 'tx-s')}`,
  };
  F['gfb-species'] = {
    alt: '2016ねん、190とうの DNAを しらべて、キタキリン・ミナミキリン・アミメキリン・マサイキリンの 4しゅに わけられると はっぴょう',
    svg: `${['キタ', 'ミナミ', 'アミメ', 'マサイ'].map((n, i) => `${gir(40 + i * 78, 160, 0.44)}${T(46 + i * 78, 182, n, 'tx-s')}`).join('')}
      ${yearTag(160, 24, '2016ねん DNAで 4しゅ？')}`,
  };
  F['gfb-hoof'] = {
    alt: 'ひづめは 2つに わかれて いて、ひとの なかゆびと くすりゆびに あたる',
    svg: `<g transform="translate(90 120)"><rect x="-10" y="-80" width="20" height="70" rx="6" style="fill:${GOLD}"/><path d="M-16 -10H-2V16H-18Z" style="fill:${HOOF}"/><path d="M2 -10H16L18 16H2Z" style="fill:${HOOF}"/></g>${T(90, 160, 'キリン', 'tx-s')}
      <g transform="translate(230 100)"><rect x="-26" y="0" width="52" height="40" rx="12" style="fill:${C.skin}"/>${[-20, -7, 7, 20].map((a, i) => `<rect x="${a - 5}" y="${-30 + (i === 1 || i === 2 ? -8 : 0)}" width="10" height="${i === 1 || i === 2 ? 40 : 32}" rx="5" style="fill:${i === 1 || i === 2 ? C.orange : C.skin}"/>`).join('')}</g>${T(230, 160, 'なかゆびと くすりゆび', 'tx-s')}
      ${cap('ひづめは 2つ')}`,
  };
  F['gfb-horns'] = {
    alt: 'あたまの つのは ほねで できて いる。まえから みえる つのが 3つ、うしろに 2つ',
    svg: `<g transform="translate(160 110)"><ellipse cx="0" cy="10" rx="34" ry="44" style="fill:${GOLD}"/><path d="M-30 -10l-30 -10l26 22z M30 -10l30 -10l-26 22z" style="fill:${GOLD}"/>
      <path d="M-14 -24L-18 -60M14 -24L18 -60M0 -14L0 -30" style="stroke:${GOLD};stroke-width:8;stroke-linecap:round"/><circle cx="-18" cy="-62" r="7" style="fill:${HOOF}"/><circle cx="18" cy="-62" r="7" style="fill:${HOOF}"/><circle cx="0" cy="-32" r="6" style="fill:${HOOF}"/>
      <circle cx="-14" cy="0" r="3" class="coal"/><circle cx="14" cy="0" r="3" class="coal"/><ellipse cx="0" cy="40" rx="16" ry="8" style="fill:#d8ad5a"/></g>
      ${T(260, 50, 'つのは ほね', 'tx-s')}${T(260, 70, 'まえに 3つ', 'tx-s')}${T(260, 90, 'うしろに 2つ', 'tx-s')}`,
  };
  F['gfb-pattern'] = {
    alt: 'あみめの もようは、ひとの しもんの ように、1とうずつ ちがう',
    svg: `${[0, 1].map(k => `<rect x="${30 + k * 150}" y="30" width="110" height="120" rx="10" style="fill:${GOLD}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => spot(48 + k * 150 + (i % 3) * 36 + (k ? (i % 2) * 6 : 0), 52 + Math.floor(i / 3) * 38 + (k ? (i % 3) * 5 : 0), k ? 26 + (i % 2) * 6 : 28, k ? 24 : 28, k ? i * 7 : 0)).join('')}`).join('')}
      ${T(85, 168, 'Aさん', 'tx-s')}${T(235, 168, 'Bさん', 'tx-s')}
      ${cap('もようは 1とうずつ ちがう')}`,
  };
  F['gfb-eyes'] = {
    alt: 'めは かおの よこに ついて いて、みわたせる はんいが ひろい。いは 4つで、はんすうを する',
    svg: `<g transform="translate(70 70) scale(0.8)">${head(0, 0)}</g><path d="M70 66L10 20M70 66L10 120" style="fill:none;stroke:${C.blue};stroke-width:1.5;stroke-dasharray:4 3"/>${T(70, 130, 'めは よこ', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<ellipse cx="${190 + (i % 2) * 50}" cy="${60 + Math.floor(i / 2) * 50}" rx="22" ry="18" style="fill:#e3aab2"/>${T(190 + (i % 2) * 50, 65 + Math.floor(i / 2) * 50, String(i + 1), 'tx-s')}`).join('')}${T(215, 150, 'いは 4つ', 'tx-s')}
      ${cap('ひろく みる め、4つの い')}`,
  };
  F['gfb-sleep'] = {
    alt: 'やせいの キリンは、てきに そなえて たったまま こまかく あさく ねむる と いわれる',
    svg: `<rect x="0" y="0" width="320" height="170" style="fill:#2f3d55"/><circle cx="270" cy="40" r="14" style="fill:${C.pale}"/>${ground(170)}${gir(130, 172, 0.8)}
      ${T(60, 60, 'Zz', 'tx-w')}${T(160, 194, 'たったまま あさく ねむる', 'tx')}`,
  };
  F['gfb-decline'] = {
    alt: 'キリンの かずは この 30ねんほどで 15まんとう いじょうから 10まんとう みまんに へった。2016ねんに ぜつめつきぐしゅに',
    svg: `${bar(110, 50, 180, 30, C.yellow, 'むかし', '')}${T(200, 70, '15まん いじょう', 'tx-s')}${bar(110, 100, 115, 30, C.orange, 'いま', '')}${T(168, 120, '10まん みまん', 'tx-s')}
      ${cap('かずが へって いる')}`,
  };
  F['gfb-look'] = {
    alt: 'どうぶつえんで 2とう いじょうの キリンの もようを くらべ、なまえの ふだと くらべて みわける',
    svg: `${ground(176)}${gir(80, 178, 0.6)}${gir(200, 178, 0.6, { left: true })}<rect x="250" y="40" width="60" height="40" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M258 54H302M258 66H292" style="stroke:${C.gray};stroke-width:2"/>
      <circle cx="80" cy="110" r="22" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/><circle cx="200" cy="110" r="22" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>
      ${cap('もようで みわけよう')}`,
  };

  // ---------- くび（gfn-） ----------
  F['giraffe-neck'] = {
    alt: 'キリンの くびは ながいが、くびの ほねは ひとと おなじ 7こ',
    svg: `${ground(176)}${gir(90, 178, 0.78)}${[0, 1, 2, 3, 4, 5, 6].map(i => { const k = (i + 0.5) / 7; return boneSeg(90 + 0.78 * (32 + 34 * k), 178 + 0.78 * (-110 - 75 * k), 7, 10, 24); }).join('')}
      ${T(240, 80, 'くびの ほねは 7こ', 'tx')}`,
  };
  F['gfn-seven'] = {
    alt: 'キリンの くびの ほね（けいつい）は 7こで、ひとと おなじ かず。ひとつ ひとつの ほねが ながい',
    svg: `${T(70, 24, 'ひと', 'tx-s')}${[0, 1, 2, 3, 4, 5, 6].map(i => boneSeg(70, 40 + i * 12, 22, 9)).join('')}
      ${T(220, 24, 'キリン', 'tx-s')}${[0, 1, 2, 3, 4, 5, 6].map(i => boneSeg(220, 42 + i * 20, 22, 17)).join('')}${[1, 2, 3, 4, 5, 6, 7].map(i => T(254, 46 + (i - 1) * 20, String(i), 'tx-s', 'start')).join('')}
      ${cap('かずは おなじ 7こ')}`,
  };
  F['gfn-old'] = {
    alt: 'これまでは、くびを うごかす とき むねの ほね（きょうつい）は うごかず、くびの ほねだけが うごくと かんがえられて いた',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => boneSeg(60 + i * 26, 96 - i * 6, 22, 16, -12)).join('')}${[0, 1, 2, 3].map(i => boneSeg(240 + i * 22, 112, 18, 16, 0, '#d8ccb0')).join('')}
      ${T(140, 120, 'くびの ほね（うごく）', 'tx-s')}${T(268, 146, 'むねの ほね', 'tx-s')}${T(268, 162, '（うごかない）', 'tx-s')}
      ${cap('むかしの かんがえ')}`,
  };
  F['gfn-eighth'] = {
    alt: '2016ねん、むねの ほねの 1ばんめ（だいいちきょうつい）が、キリンでは 8ばんめの くびの ほねの ように うごく ことが わかった',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => boneSeg(50 + i * 26, 100 - i * 6, 22, 16, -12)).join('')}${boneSeg(232, 112, 20, 18, 0, '#f6c64a')}${[1, 2, 3].map(i => boneSeg(232 + i * 22, 112, 18, 16, 0, '#d8ccb0')).join('')}
      ${T(232, 150, '8ばんめ？', 'tx')}${A('M232 136V124')}${yearTag(160, 24, '2016ねん ぐんじ めぐ さんたち')}
      ${cap('むねの ほねも くびの ように')}`,
  };
  F['gfn-50cm'] = {
    alt: 'この 8ばんめの くびの ほねの おかげで、あたまの とどく はんいが やく 50センチ ひろがる',
    svg: `${ground(176)}${gir(110, 178, 0.78)}<path d="M180 30A120 120 0 0 1 200 150" style="fill:none;stroke:${C.green};stroke-width:3;stroke-dasharray:5 4"/><path d="M200 30A140 140 0 0 1 222 160" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${T(268, 60, '+50cm', 'tx-b')}${T(268, 84, 'とどく はんい', 'tx-s')}`,
  };
  F['gfn-both'] = {
    alt: 'たかい ところの はを たべる ことと、ひくい ところの みずを のむ ことの りょうほうが できる',
    svg: `${ground(176)}${acacia(70, 176, 1.1)}${gir(110, 178, 0.75)}<ellipse cx="250" cy="182" rx="40" ry="8" style="fill:${C.water}"/>${gir(200, 178, 0.6, { drink: true })}
      ${ok(70, 30, 12)}${ok(286, 160, 12)}${T(70, 194, 'たかい は', 'tx-s')}${T(250, 198, 'ひくい みず', 'tx-s')}`,
  };
  F['gfn-ancestor'] = {
    alt: 'キリンの そせんは くびが みじかく、いまより ちいさくて、もりの なかで くらして いた。サバンナに うつって からだが おおきく なった',
    svg: `${[0, 1, 2].map(i => `<circle cx="${30 + i * 36}" cy="70" r="26" style="fill:${TREE}"/><rect x="${27 + i * 36}" y="90" width="6" height="80" style="fill:${C.brown}"/>`).join('')}
      <g transform="translate(70 170)"><path d="M-20 -40V0M20 -40V0" style="stroke:#b0835a;stroke-width:6"/><ellipse cx="0" cy="-48" rx="30" ry="14" style="fill:#b0835a"/><path d="M20 -54L34 -74L42 -70L30 -50Z" style="fill:#b0835a"/><ellipse cx="42" cy="-74" rx="10" ry="6" style="fill:#b0835a"/></g>
      ${A('M140 120H180')}${ground(176)}${gir(240, 178, 0.75)}${T(70, 194, 'もり', 'tx-s')}${T(240, 194, 'サバンナ', 'tx-s')}`,
  };
  F['gfn-select'] = {
    alt: 'すこし くびの ながい キリンは たかい はを たくさん たべて ながいきし、こどもを おおく のこした。それが なんだいも くりかえされた',
    svg: `${acacia(285, 96, 0.6)}${[0, 1, 2, 3].map(i => `<g transform="translate(${60 + i * 66} 186)">${gir(0, 0, 0.36 + i * 0.07)}</g>`).join('')}
      ${A('M20 40H236')}${T(120, 28, 'なんだいも かけて', 'tx-s')}`,
  };
  F['gfn-necking'] = {
    alt: 'オスどうしは ながい くびを ふりまわして ぶつけあう「ネッキング」で たたかう',
    svg: `${ground(176)}${gir(110, 178, 0.7)}${gir(210, 178, 0.7, { left: true })}<path d="M150 40l10 -14M166 44l16 -6M156 56l14 4" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>
      ${cap('くびで たたかう ネッキング')}`,
  };
  F['gfn-look'] = {
    alt: 'キリンが みずを のむ ときや じめんの えさを たべる とき、くびだけで なく かたの あたりも うごいて いるか みる',
    svg: `${ground(176)}<ellipse cx="220" cy="182" rx="50" ry="8" style="fill:${C.water}"/>${gir(150, 178, 0.75, { drink: true })}<circle cx="168" cy="96" r="22" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>
      ${kid(40, 100, 0.7)}${T(168, 60, 'かたも うごく？', 'tx-s')}`,
  };

  // ---------- しんぞう（gfh-） ----------
  F['giraffe-heart'] = {
    alt: 'キリンの しんぞうは、6メートル うえの あたままで ちを おしあげる',
    svg: `${ground(176)}${gir(120, 178, 0.78)}<path d="M120 90C120 84 128 84 128 90C128 84 136 84 136 90C136 96 128 102 128 104C128 102 120 96 120 90Z" style="fill:${C.red}"/>
      <path d="M134 86L178 24" style="stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>${A('M150 60L170 32')}
      ${T(250, 80, 'ドッキン！', 'tx')}`,
  };
  F['gfh-height'] = {
    alt: 'おとなの キリンの あたまは じめんから やく 6メートル。しんぞうは その したの むねに ある',
    svg: `${ground(176)}${gir(120, 178, 0.78)}<circle cx="128" cy="92" r="6" style="fill:${C.red}"/><path d="M260 14V176" style="stroke:${C.gray};stroke-width:2"/><path d="M254 14H266M254 176H266" style="stroke:${C.gray};stroke-width:2"/>
      ${T(270, 100, 'やく6m', 'tx', 'start')}${T(100, 70, 'しんぞう', 'tx-s')}`,
  };
  F['gfh-pressure'] = {
    alt: 'しんぞうの ところの けつあつは やく 220/180、のうの ところでは やく 110/70',
    svg: `${ground(176)}${gir(100, 178, 0.78)}<circle cx="108" cy="92" r="6" style="fill:${C.red}"/>
      ${say(176, 18, 120, 30, 'のう 110/70', 160, 30)}${say(176, 90, 120, 30, 'しんぞう 220/180', 116, 92)}
      ${T(236, 150, 'したに いくほど たかい', 'tx-s')}`,
  };
  F['gfh-wall'] = {
    alt: 'ひだりの へやの かべは あつく なるが、ひとの ように かたく ならない',
    svg: `<g transform="translate(90 100)"><path d="M0 50C-60 10 -50 -50 0 -26C50 -50 60 10 0 50Z" style="fill:#e3aab2"/><path d="M8 30C-20 6 -14 -24 8 -10C30 -24 36 6 8 30Z" style="fill:#c9634e;opacity:.4"/></g>${T(90, 168, 'ひと（かたく なる）', 'tx-s')}
      <g transform="translate(230 100)"><path d="M0 50C-60 10 -50 -50 0 -26C50 -50 60 10 0 50Z" style="fill:#c9634e"/><path d="M10 28C-10 8 -6 -18 10 -6C26 -18 30 8 10 28Z" style="fill:#f3d9c2"/></g>${T(230, 168, 'キリン（あつく やわらか）', 'tx-s')}
      ${cap('あつい かべ、でも かたく ない')}`,
  };
  F['gfh-rhythm'] = {
    alt: 'キリンの しんぞうの リズムは ちを ためる じかんを ながく とるので、1かいで たくさん おくりだせる',
    svg: `<path d="M20 100H60L70 60L80 140L90 100H180L190 60L200 140L210 100H300" style="fill:none;stroke:${C.red};stroke-width:3"/>
      <rect x="92" y="110" width="88" height="20" rx="10" style="fill:${C.waterL}"/>${T(136, 125, 'ためる じかん', 'tx-s')}
      ${cap('ためて、どっと おくる')}`,
  };
  F['gfh-stocking'] = {
    alt: 'あしの なかは あつくて かたい まくで ぴったり つつまれ、ひとの サポートストッキングの ように むくみを ふせぐ',
    svg: `<g transform="translate(90 20)"><rect x="-16" y="0" width="32" height="150" rx="10" style="fill:${GOLD}"/><rect x="-18" y="60" width="36" height="90" rx="10" style="fill:none;stroke:${C.purple};stroke-width:4"/>${[70, 90, 110, 130].map(y => `<path d="M-18 ${y}H18" style="stroke:${C.purple};stroke-width:1.5"/>`).join('')}<rect x="-16" y="150" width="32" height="12" rx="3" style="fill:${HOOF}"/></g>
      <g transform="translate(230 20)"><rect x="-18" y="0" width="36" height="150" rx="12" style="fill:${C.skin}"/><rect x="-19" y="60" width="38" height="96" rx="12" style="fill:${C.purple};opacity:.5"/></g>
      ${T(90, 192, 'キリンの あし', 'tx-s')}${T(230, 192, 'ストッキング', 'tx-s')}`,
  };
  F['gfh-inject'] = {
    alt: 'ますいを かけた 4とうで しょくえんすいを ちゅうしゃ すると、くびより あしの したの ほうが ずっと おおきな ちからが ひつようだった',
    svg: `${chip(90, 70, 'くび', C.grayL, 28)}${chip(230, 70, 'あしの した', C.grayL, 36)}
      ${bar(60, 130, 50, 18, C.blue, '', '')}${bar(190, 130, 110, 18, C.red, '', '')}${T(86, 168, 'かるく はいる', 'tx-s')}${T(246, 168, 'ぎゅっと おす', 'tx-s')}
      ${yearTag(160, 24, '4とうで しらべた')}`,
  };
  F['gfh-drink'] = {
    alt: 'あたまを さげて みずを のむと、くびの ふとい じょうみゃくに 1リットル いじょうの ちが たまる',
    svg: `${ground(176)}<ellipse cx="230" cy="182" rx="50" ry="8" style="fill:${C.water}"/>${gir(150, 178, 0.75, { drink: true })}
      <path d="M184 104L214 150" style="stroke:${C.blue};stroke-width:10;stroke-linecap:round;opacity:.8"/>${T(270, 100, '1リットル いじょう', 'tx-s')}${L('M240 106L206 128')}`,
  };
  F['gfh-rise'] = {
    alt: 'あたまを あげると ためた ちが いっきに しんぞうに もどり、ちからづよい 1ぱくに なって のうへ ちを おしあげる',
    svg: `${ground(176)}${gir(110, 178, 0.78)}${A('M190 140Q200 80 170 40')}<circle cx="118" cy="96" r="8" style="fill:${C.red}"/>${T(250, 110, 'ドッキン！', 'tx')}
      ${cap('あげると つよい 1ぱく')}`,
  };
  F['gfh-human'] = {
    alt: 'ひとが きゅうに たちあがると ふらっと する。ちが あしの ほうへ さがるから',
    svg: `${kid(70, 90, 1, { mouth: 'flat' })}<g transform="translate(70 70)"><rect x="-16" y="40" width="32" height="40" rx="12" style="fill:${C.shirt}" opacity="0"/></g>
      ${A('M140 60V150')}${T(200, 100, 'ちが したへ', 'tx-s')}<path d="M30 60q-10 -10 0 -20M110 60q10 -10 0 -20" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      <g transform="translate(250 140)">${face(0, -40, 0.8, { eyes: 'spin' })}</g>${T(250, 150, 'ふらっ', 'tx-s')}
      ${cap('きゅうに たつと ふらっ')}`,
  };
  F['gfh-look'] = {
    alt: 'キリンが みずを のんだ あと あたまを あげる ところを みる。じぶんが しゃがんで から ゆっくり たつ ときと くらべる',
    svg: `${ground(176)}${gir(100, 178, 0.75)}${A('M60 130Q40 80 80 40')}${kid(250, 90, 0.8)}${T(250, 194, 'ゆっくり たとう', 'tx-s')}
      `,
  };

  // ---------- した（gft-） ----------
  F['giraffe-tongue'] = {
    alt: 'キリンの したは ながく、くろむらさき いろ',
    svg: `${acacia(250, 160, 1.3)}${head(110, 110, 1.4, { tongue: true, tl: 56 })}
      ${cap('ながい くろむらさきの した')}`,
  };
  F['gft-50cm'] = {
    alt: 'したの ながさは やく 50センチ。たかい えだの はを したで まきとる',
    svg: `${head(80, 100, 1, { tongue: true, tl: 90 })}<path d="M120 140H260" style="stroke:${C.gray};stroke-width:2"/><path d="M120 134V146M260 134V146" style="stroke:${C.gray};stroke-width:2"/>${T(190, 162, 'やく 50cm', 'tx')}
      <ellipse cx="250" cy="70" rx="16" ry="8" style="fill:${TREE}"/>
      ${cap('したで まきとる')}`,
  };
  F['gft-thorn'] = {
    alt: 'したは あつい ねんまくと かたい ひふで おおわれ、とげで きずつきにくい',
    svg: `<rect x="40" y="70" width="240" height="60" rx="30" style="fill:${TONGUE}"/><rect x="40" y="70" width="240" height="14" rx="7" style="fill:#3e3150"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${80 + i * 50} 30L${86 + i * 50} 66" style="stroke:${C.brown};stroke-width:3;stroke-linecap:round"/>`).join('')}${ok(290, 40, 10)}
      ${T(160, 150, 'あつい まくと かたい ひふ', 'tx-s')}
      ${cap('とげに まけない した')}`,
  };
  F['gft-acacia'] = {
    alt: 'アカシアには ながい とげが たくさん ある。キリンの よだれは ねばねば',
    svg: `<path d="M20 100H300" style="stroke:${C.brown};stroke-width:6;stroke-linecap:round"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 48} 100l-8 -30M${40 + i * 48} 100l8 30" style="stroke:#e8e0cc;stroke-width:3;stroke-linecap:round"/><ellipse cx="${64 + i * 48}" cy="${90 + (i % 2) * 20}" rx="10" ry="5" style="fill:${TREE}"/>`).join('')}
      ${T(160, 160, 'ながい とげの アカシア', 'tx-s')}${T(160, 40, 'よだれは ねばねば', 'tx-s')}
      ${cap('アカシアが すき')}`,
  };
  F['gft-color'] = {
    alt: 'したは くろむらさき いろで、ひやけを ふせぐためと かんがえられて いる',
    svg: `${sun(270, 40, 18)}${head(110, 110, 1.3, { tongue: true, tl: 40 })}${A('M250 60L200 110')}
      ${T(230, 160, 'ひやけ ふせぎ？', 'tx-s')}
      ${cap('くろむらさきの した')}`,
  };
  F['gft-nose'] = {
    alt: 'ながい したで はなの あなの そうじも できる',
    svg: `<g transform="translate(150 110) scale(1.6)"><ellipse cx="10" cy="0" rx="34" ry="16" style="fill:${GOLD}"/><circle cx="0" cy="-5" r="3.2" class="coal"/><circle cx="38" cy="-4" r="2.6" style="fill:${HOOF}"/><path d="M40 8q14 0 4 -12" style="fill:none;stroke:${TONGUE};stroke-width:6;stroke-linecap:round"/></g>
      ${T(250, 50, 'はなの そうじ', 'tx-s')}
      ${cap('したで はなも そうじ')}`,
  };
  F['gft-mineral'] = {
    alt: 'おもな たべものは きの はや きの かわ。ミネラルを おぎなう ため、つちや どうぶつの ほねを なめる ことも ある',
    svg: `${chip(70, 80, 'きの は', GRASS, 34)}${chip(160, 80, 'きの かわ', '#e0cdb0', 34)}${chip(250, 80, 'つち・ほね', C.grayL, 38)}
      ${T(250, 140, 'ときどき なめる', 'tx-s')}
      ${cap('たりない ものを おぎなう')}`,
  };
  F['gft-stomach'] = {
    alt: 'いは 4つで はんすうを する。ちょうの ながさは やく 50メートル。ふんは コロコロ ちいさい',
    svg: `${[0, 1, 2, 3].map(i => `<ellipse cx="${50 + i * 50}" cy="70" rx="22" ry="20" style="fill:#e3aab2"/>${T(50 + i * 50, 75, String(i + 1), 'tx-s')}`).join('')}${A('M210 70H230')}
      <path d="M240 70q20 -20 20 10t-20 10t20 10t-20 10" style="fill:none;stroke:#d98b7b;stroke-width:6"/>${T(256, 150, 'ちょう 50m', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => dot(60 + i * 14, 140, 5, C.brown)).join('')}${T(90, 164, 'コロコロ', 'tx-s')}
      ${cap('4つの いと ながい ちょう')}`,
  };
  F['gft-look'] = {
    alt: 'どうぶつえんで キリンが はを たべる ところを みる。したの いろ、ながさ、ウシや ヤギと くらべて くちを もぐもぐ うごかして いるか',
    svg: `${head(90, 100, 1, { tongue: true, tl: 40 })}<g transform="translate(240 130)"><ellipse cx="0" cy="0" rx="40" ry="22" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[[-16, -6], [10, 6], [20, -10]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="6" style="fill:#333"/>`).join('')}<circle cx="44" cy="-16" r="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/></g>
      ${T(90, 160, 'キリン', 'tx-s')}${T(240, 176, 'ウシ', 'tx-s')}
      ${cap('たべかたを くらべよう')}`,
  };

  // ---------- れきし（gfr-） ----------
  F['giraffe-history'] = {
    alt: 'いまは どうぶつえんで キリンに あえる',
    svg: `${ground(170)}<path d="M20 170V120H300V170" style="fill:none;stroke:${C.gray};stroke-width:3"/>${gir(160, 172, 0.76)}${kid(60, 104, 0.6)}${kid(270, 104, 0.6, { shirt: C.orange })}
      ${cap('どうぶつえんで あえる')}`,
  };
  F['gfr-1414'] = {
    alt: '1414ねん、ベンガルで アフリカの マリンディの つかいが キリンを おくりものとして もって きて、ちゅうごくへ はこばれた',
    svg: `<rect x="0" y="120" width="320" height="80" style="fill:${C.waterL}"/><g transform="translate(110 120)"><path d="M-70 0H70L56 24H-56Z" style="fill:${C.brown}"/><path d="M-30 0V-60M10 0V-70M44 0V-50" style="stroke:${C.brown};stroke-width:3"/><path d="M-30 -60h-22v40h22z M10 -70h-26v50h26z M44 -50h-18v30h18z" style="fill:#f0e2b0"/></g>${gir(230, 130, 0.48)}
      ${yearTag(80, 24, '1414ねん')}${T(240, 30, 'ちゅうごくへ', 'tx-s')}`,
  };
  F['gfr-qilin'] = {
    alt: 'ちゅうごくの ひとびとは、キリンを でんせつの どうぶつ「きりん」だと かんがえた',
    svg: `${qilin(80, 120, 1)}${T(84, 176, 'でんせつの きりん', 'tx-s')}${gir(240, 176, 0.7)}${T(240, 194, 'ほんものの キリン', 'tx-s')}
      ${T(160, 40, '＝？', 'tx-b')}`,
  };
  F['gfr-books'] = {
    alt: 'にほんでは えどじだいの えと、めいじの はじめの ほんで キリンが しられた',
    svg: `<rect x="40" y="40" width="100" height="120" rx="4" style="fill:#fbf7ec;stroke:${C.gray};stroke-width:2"/>${gir(84, 150, 0.45)}${T(90, 180, 'えどじだいの え', 'tx-s')}
      <rect x="190" y="40" width="90" height="120" rx="4" style="fill:${C.blue}"/><rect x="198" y="50" width="74" height="100" rx="2" style="fill:#fbf7ec"/>${gir(228, 140, 0.36)}${T(235, 180, '1872ねんの ほん', 'tx-s')}`,
  };
  F['gfr-1877'] = {
    alt: '1876ねんの フィラデルフィア ばんこくはくらんかいで こうかんして キリンの はくせいを てにいれ、1877ねんに もちかえった',
    svg: `<rect x="120" y="150" width="90" height="16" style="fill:${C.brown}"/>${gir(160, 150, 0.6)}${T(66, 60, 'アメリカ', 'tx-s')}${A('M70 76Q90 120 110 130')}
      ${yearTag(260, 40, '1877ねん')}${T(260, 80, 'はくせい', 'tx')}`,
  };
  F['gfr-1907'] = {
    alt: '1907ねん3がつ、うえの どうぶつえんに いきた キリン 2とう、メスの グレーと オスの ファンジ',
    svg: `${ground(176)}${gir(100, 178, 0.6)}${gir(200, 178, 0.66, { left: true })}${T(100, 194, 'グレー', 'tx-s')}${T(200, 194, 'ファンジ', 'tx-s')}
      ${yearTag(160, 22, '1907ねん うえの')}`,
  };
  F['gfr-name'] = {
    alt: 'うえの どうぶつえんの いしかわ ちよまつが この どうぶつを「キリン」と よんだ',
    svg: `${adult(80, 60, 0.9, { shirt: C.brown })}${say(130, 40, 120, 34, '「キリン」と よぼう', 110, 70)}${ground(176)}${gir(240, 178, 0.6)}
      ${T(80, 194, 'いしかわ ちよまつ', 'tx-s')}`,
  };
  F['gfr-1908'] = {
    alt: 'グレーは 1908ねん1がつ、ファンジは 3がつに しんだ。きこうや たべものが あわなかったと かんがえられた',
    svg: `${[0, 1].map(i => `<rect x="${50 + i * 130}" y="40" width="90" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(95 + i * 130, 70, ['1908ねん', '1908ねん'][i], 'tx-s')}${T(95 + i * 130, 94, ['1がつ8にち', '3がつ23にち'][i], 'tx-s')}${T(95 + i * 130, 124, ['グレー', 'ファンジ'][i], 'tx')}`).join('')}
      ${cap('1ねんほどで 2とうとも')}`,
  };
  F['gfr-specimen'] = {
    alt: '2とうの からだは はくせいと ほねの ひょうほんに なり、いまも こくりつかがくはくぶつかんに のこる',
    svg: `<rect x="40" y="150" width="100" height="14" style="fill:${C.brown}"/>${gir(90, 150, 0.6)}
      ${[0, 1, 2, 3, 4, 5].map(i => boneSeg(200 + i * 10, 120 - i * 14, 8, 12, -30)).join('')}<path d="M200 130H280" style="stroke:${BONEL};stroke-width:8;stroke-linecap:round"/><path d="M210 130V164M270 130V164" style="stroke:${BONEL};stroke-width:6"/>
      ${T(90, 186, 'はくせい', 'tx-s')}${T(240, 186, 'ほねの ひょうほん', 'tx-s')}`,
  };
  F['gfr-research'] = {
    alt: 'どうぶつえんで しんだ キリンの からだを かいぼうして しらべ、8ばんめの くびの ほねが みつかった',
    svg: `${[0, 1, 2, 3, 4, 5, 6].map(i => boneSeg(60 + i * 24, 80 - i * 5, 20, 14, -12)).join('')}${boneSeg(232, 112, 20, 18, 0, '#f6c64a')}
      <circle cx="120" cy="140" r="16" style="fill:none;stroke:${C.gray};stroke-width:3"/><path d="M131 151L146 166" style="stroke:${C.gray};stroke-width:4;stroke-linecap:round"/>
      ${cap('つぎの はっけんへ')}`,
  };
  F['gfr-table'] = {
    alt: 'ねんぴょう：1414ねん ちゅうごくへ、1872ねん ほん、1877ねん はくせい、1907ねん いきた キリン、2016ねん 8ばんめの くびの ほね',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '1414'], [100, '1872'], [160, '1877'], [220, '1907'], [280, '2016']].map(([x, y], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.green, C.blue, C.brown, C.orange, C.red][i]}"/>${T(x, 80, y, 'tx-s')}`).join('')}
      ${T(40, 130, 'ちゅうごく', 'tx-s')}${T(100, 130, 'ほん', 'tx-s')}${T(160, 130, 'はくせい', 'tx-s')}${T(220, 130, 'うえの', 'tx-s')}${T(280, 130, 'くびの', 'tx-s')}${T(280, 146, 'ほね', 'tx-s')}
      ${cap('すこしずつ いまの かたちへ')}`,
  };
  F['gfr-look'] = {
    alt: 'どうぶつえんの せつめいばんで、キリンが どこで うまれたかを さがす。はくぶつかんでは はくせいや ほねを さがす',
    svg: `<rect x="30" y="30" width="150" height="100" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${gir(64, 120, 0.4)}<path d="M100 56H166M100 76H156M100 96H166" style="stroke:${C.gray};stroke-width:3"/>
      ${kid(240, 70, 0.9)}${T(105, 156, 'どこで うまれた？', 'tx-s')}
      ${cap('せつめいばんを みよう')}`,
  };

  // ---------- ことば（gfw-） ----------
  F['giraffe-words'] = {
    alt: 'どうぶつの キリンの なまえは、ちゅうごくの でんせつの どうぶつ「きりん」から',
    svg: `${qilin(80, 120, 0.9)}${A('M140 100H180')}${gir(240, 176, 0.7)}${T(84, 176, 'でんせつの きりん', 'tx-s')}${T(240, 194, 'キリン', 'tx-s')}`,
  };
  F['gfw-qilin'] = {
    alt: '「きりん」は ちゅうごくの そうぞうの どうぶつ。りっぱな ひとが あらわれる ときに でて くると いわれた',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#fbf3df"/>${qilin(150, 120, 1.3)}${[[40, 40], [280, 50], [260, 150]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="10" style="fill:${C.yellow};opacity:.6"/>`).join('')}
      ${cap('でんせつの どうぶつ')}`,
  };
  F['gfw-1414'] = {
    alt: '1414ねんに ちゅうごくに きた キリンは、でんせつの きりんだと かんがえられた',
    svg: `${gir(110, 180, 0.78)}${say(170, 30, 130, 34, 'きりんが きた！', 150, 60)}${yearTag(240, 110, '1414ねん')}`,
  };
  F['gfw-chinese'] = {
    alt: 'いまの ちゅうごくごでは、どうぶつの キリンを「くびの ながい シカ」と かく',
    svg: `${gir(90, 180, 0.78)}<rect x="170" y="50" width="120" height="70" rx="8" style="fill:#fbf7ec;stroke:${C.gray};stroke-width:2"/>${T(230, 92, '長頸鹿', 'tx-b')}${T(230, 146, 'くびの ながい シカ', 'tx-s')}`,
  };
  F['gfw-1907'] = {
    alt: '1907ねん、うえの どうぶつえんの いしかわ ちよまつが「キリン」と よび、にほんの せいしきな なまえに なった',
    svg: `${adult(70, 60, 0.9, { shirt: C.brown })}${say(120, 30, 110, 34, 'キリン！', 100, 64)}${ground(176)}${gir(250, 178, 0.6)}${yearTag(180, 110, '1907ねん')}`,
  };
  F['gfw-zarafa'] = {
    alt: 'えいごの ジラフは、イタリアごの ジラッファを とおって、アラビアごの ザラーファから きた',
    svg: `${['ザラーファ', 'ジラッファ', 'ジラフ'].map((s, i) => `${chip(60 + i * 100, 90, s, [C.pale, '#e6efe0', '#dfe9f1'][i], 40, 'tx-s')}${i ? A(`M${60 + (i - 1) * 100 + 44} 90H${60 + i * 100 - 46}`) : ''}`).join('')}
      ${T(60, 150, 'アラビアご', 'tx-s')}${T(160, 150, 'イタリアご', 'tx-s')}${T(260, 150, 'えいご', 'tx-s')}
      ${cap('アラビアごから えいごへ')}`,
  };
  F['gfw-camel'] = {
    alt: 'むかしの えいごの なまえは カメロパード。ラクダ（ながい くび）と ヒョウ（はんてん）を あわせた ことば',
    svg: `<g transform="translate(60 120)"><ellipse cx="0" cy="0" rx="30" ry="16" style="fill:#d8b57a"/><path d="M-10 -14q10 -16 20 0" style="fill:#d8b57a"/><path d="M24 -6L40 -40L48 -36L34 0Z" style="fill:#d8b57a"/><path d="M-20 14V40M20 14V40" style="stroke:#d8b57a;stroke-width:6"/></g>${T(60, 186, 'ラクダ', 'tx-s')}
      ${T(118, 120, '＋', 'tx-b')}<g transform="translate(176 130)"><ellipse cx="0" cy="0" rx="34" ry="14" style="fill:${C.yellow}"/>${[[-16, -4], [0, 4], [14, -4], [-4, -8]].map(([a, b]) => dot(a, b, 3, HOOF)).join('')}<circle cx="34" cy="-8" r="11" style="fill:${C.yellow}"/><path d="M-20 12V34M20 12V34" style="stroke:${C.yellow};stroke-width:6"/></g>${T(176, 186, 'ヒョウ', 'tx-s')}
      ${T(230, 120, '＝', 'tx-b')}${gir(270, 170, 0.45)}`,
  };
  F['gfw-latin'] = {
    alt: 'いまの がくめいも ジラファ・カメロパルダリスで、ラクダと ヒョウの ことばが のこって いる',
    svg: `<rect x="40" y="60" width="240" height="60" rx="10" style="fill:#fbf7ec;stroke:${C.gray};stroke-width:2"/>${T(160, 86, 'ジラファ・カメロパルダリス', 'tx')}${T(160, 108, '（ラクダ＋ヒョウ）', 'tx-s')}
      ${cap('がくめいに のこる')}`,
  };
  F['gfw-look'] = {
    alt: 'どうぶつえんの せつめいばんで がくめいを さがす。せいざの ほんで きりんざを さがす',
    svg: `<rect x="30" y="40" width="140" height="100" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M46 66H154M46 86H134" style="stroke:${C.gray};stroke-width:3"/><rect x="44" y="100" width="112" height="22" rx="4" style="fill:${C.pale}"/>${T(100, 116, 'がくめい', 'tx-s')}
      <rect x="200" y="40" width="100" height="100" rx="8" style="fill:#2f3d55"/>${[[220, 60], [240, 80], [262, 70], [280, 100], [250, 120], [226, 110]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.5" style="fill:#ffffff"/>`).join('')}<path d="M220 60L240 80L262 70M240 80L250 120L226 110M250 120L280 100" style="fill:none;stroke:#ffffff;stroke-width:1;opacity:.6"/>${T(250, 160, 'きりんざ', 'tx-s')}
      ${cap('なまえを さがそう')}`,
  };
})();
