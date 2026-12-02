// みみ：しくみが わかって きた れきし（うえつけられた くうき → ほねと くだ → 3つの へやと えき → コルチき・きょうめい → すすむ なみ → みみが だす おと）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = { skin: '#f3d9c2', bone: '#f2e9d2', air: '#e3eff4', fluid: '#9cc3d9', fluidD: '#6a98bd', oss: '#fffdf8', tube: '#e3aab2', red: '#c9634e', green: '#2e8a63', gray: '#8a8f94', paper: '#f0e2b0', brown: '#b0835a', sound: '#8f83bf', nerve: '#e5b844' };
  const ln = (d, w = 1.4) => `<path d="${d}" style="fill:none;stroke:#3a3934;stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const sh = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const A = (d, c = C.gray, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.red}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const year = (x, y, s) => `<rect x="${x - 34}" y="${y - 15}" width="68" height="22" rx="11" style="fill:#3a3934"/>${T(x, y + 1, s, 'tx-w')}`;
  // ふるい ほん
  const book = (x, y, w = 90, h = 110, title = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${C.brown}"/>${ln(`M${x} ${y}h${w}v${h}h${-w}z`)}
    <rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="2" style="fill:${C.paper}"/>${title ? T(x + w / 2, y + 28, title, 'tx-k') : ''}`;
  const spiral = (cx, cy, r, c = C.fluid, w = 6) => {
    const pts = []; for (let i = 0; i <= 100; i++) { const t = i / 100, a = Math.PI + t * 5 * Math.PI, rr = r * (1 - t * 0.82); pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`); }
    const d = 'M' + pts.join('L');
    return `<path d="${d}" style="fill:none;stroke:#3a3934;stroke-width:${w + 2.6};stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/>`;
  };
  // かんたんな みみの だんめん（そと・なか・おく）
  const mini = (x, y, s = 1, o = {}) => {
    const { inner = C.fluid, zones = false, bubbles = false } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${zones ? `<rect x="-10" y="-50" width="70" height="100" style="fill:#f3d9c2" opacity="0.6"/><rect x="60" y="-50" width="50" height="100" style="fill:${C.air}"/><rect x="110" y="-50" width="80" height="100" style="fill:${C.fluid}" opacity="0.6"/>` : ''}
      ${sh('M10 -40Q-20 -36 -20 0Q-20 30 6 40Q16 36 12 20Q4 6 14 -4', C.skin)}
      ${ln('M10 -8Q40 -10 62 -10')}${ln('M10 10Q40 12 62 10')}
      <path d="M62 -16L62 16" style="stroke:#7d97ab;stroke-width:4;stroke-linecap:round"/>
      ${sh('M66 -6L80 -12L92 -4L104 -4L104 6L92 6L78 10Z', C.oss)}
      ${spiral(140, 6, 26, inner)}
      ${bubbles ? [[132, -2], [148, 12], [140, 6], [152, -4], [128, 14]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.5" style="fill:#fffdf8;stroke:#3a3934;stroke-width:1"/>`).join('') : ''}
    </g>`;
  };

  F['ear-history'] = {
    alt: 'ふるい かいぼうの ほんと、むしめがねで みた みみの おく。いきて いる ひとの みみの おくは のぞけないので、かいぼうや けんびきょうで すこしずつ しらべて きた',
    box: '0 0 320 200',
    svg: `${book(20, 40, 120, 140)}
      ${mini(48, 110, 0.5)}
      ${T(80, 70, 'みみの ほん', 'tx-k')}
      <circle cx="220" cy="100" r="58" style="fill:#fffdf8"/>${ln('M162 100a58 58 0 1 0 116 0a58 58 0 1 0 -116 0', 3)}
      <path d="M262 142l30 30" style="stroke:#5b5a52;stroke-width:8;stroke-linecap:round"/>
      ${spiral(220, 100, 40)}
      ${T(220, 194, 'おくは のぞけない', 'tx-s')}`
  };

  F['ehist-air'] = {
    alt: 'むかしの かんがえ。みみの おくには うまれつき「うえつけられた くうき」が はいって いて、それが おとを つたえると かんがえられ、18せいきの なかばまで つづいた。のちに まちがいと わかる',
    box: '0 0 320 200',
    svg: `${mini(40, 96, 1.2, { inner: '#fbfaf5', bubbles: true })}
      ${T(214, 40, 'うえつけられた くうき？', 'tx')}
      ${T(160, 170, 'アリストテレスから 18せいき なかばまで', 'tx-s')}
      ${no(286, 100, 11)}${T(286, 132, 'のちに まちがい', 'tx-s')}`
  };

  F['ehist-vesalius'] = {
    alt: 'ヴェサリウスは、みみの まんなかの ほねを ラテンごで「かなとこ」を いみする インクスと よんだ。いまの きぬたこつ',
    box: '0 0 320 190',
    svg: `<path d="M30 80H150L134 100H108L114 140H66L72 100H46Z" style="fill:#5b5a52"/>${ln('M30 80H150L134 100H108L114 140H66L72 100H46Z')}<path d="M30 80L10 74L30 90Z" style="fill:#5b5a52"/>
      ${T(90, 168, 'かなとこ（インクス）', 'tx-s')}
      ${A('M168 104H198')}
      <g transform="translate(250 100) scale(2)">${sh('M-16 -12Q-4 -20 8 -12Q14 -4 8 2L14 14Q12 18 8 14L0 4Q-8 0 -16 -6Z', C.oss)}</g>
      ${T(250, 168, 'きぬたこつ', 'tx-s')}
      ${T(160, 30, 'ヴェサリウスが よんだ', 'tx')}`
  };

  F['ehist-stapes'] = {
    alt: '1546ねん、ナポリで かいぼうがくを おしえて いた イングラッシアが、3つめの ほね あぶみこつを かいた。シチリアで うまや ロバに のる ときの きの あぶみに たとえた',
    box: '0 0 320 200',
    svg: `${year(70, 36, '1546')}
      ${T(70, 70, 'ナポリの じゅぎょう', 'tx-s')}
      <path d="M40 96L100 96Q118 170 70 170Q22 170 40 96Z" style="fill:none;stroke:${C.brown};stroke-width:8;stroke-linejoin:round"/>
      ${A('M134 130H170')}
      <g transform="translate(230 130) scale(2.3)">${sh('M-16 -14H16L12 14H-12Z', C.oss)}<path d="M-9 -8H9L7 8H-7Z" style="fill:#f6efe1"/>${ln('M-9 -8H9L7 8H-7Z')}</g>
      ${T(230, 36, 'イングラッシア', 'tx')}${T(230, 194, '3つめの ほね', 'tx-s')}`
  };

  F['ehist-eustachi'] = {
    alt: 'エウスタキオは 1562〜63ねんに みみの ろんぶんを かき、1564ねんに ほんに した。みみと はなを つなぐ くだ（じかん）を ただしく せつめいし、いまも かれの なまえで よばれる',
    box: '0 0 320 200',
    svg: `${year(70, 30, '1564')}
      ${book(26, 50, 90, 120, 'かいぼうがく')}
      ${T(71, 110, 'しょうろんしゅう', 'tx-k')}
      ${mini(170, 90, 0.7)}
      <path d="M232 98Q250 140 290 170" style="fill:none;stroke:#3a3934;stroke-width:8.6;stroke-linecap:round"/><path d="M232 98Q250 140 290 170" style="fill:none;stroke:${C.tube};stroke-width:6;stroke-linecap:round"/>
      ${T(240, 194, 'じかん（エウスタキオかん）', 'tx-s')}`
  };

  F['ehist-valsalva'] = {
    alt: '1704ねん、ヴァルサルヴァは みみを そとの みみ・なかの みみ・おくの みみの 3つに わけて かいた さいしょの ひと。この ほんは 150ねんいじょう ヨーロッパの きょうかしょだった',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1704')}
      ${mini(70, 110, 1.05, { zones: true })}
      ${T(98, 180, 'がいじ', 'tx-s')}${T(160, 180, 'ちゅうじ', 'tx-s')}${T(232, 180, 'ないじ', 'tx-s')}
      ${T(220, 34, '3つに わけた', 'tx')}`
  };

  F['ehist-cotugno'] = {
    alt: '1761ねん、25さいの コトゥーニョが、ないじの めいろに えきが ある ことを はじめて しょうめいした。くうきでは なく、えきだった',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1761')}
      <circle cx="210" cy="104" r="70" style="fill:${C.fluid}" opacity="0.5"/>
      ${spiral(210, 104, 52, C.fluid, 12)}
      ${[[180, 80], [240, 130], [200, 140]].map(([a, b]) => `<path d="M${a} ${b}q4 -8 8 0q0 6 -4 6q-4 0 -4 -6z" style="fill:${C.fluidD}"/>`).join('')}
      ${T(70, 90, 'くうき', 'tx')}${no(70, 112, 9)}
      ${T(70, 150, 'えき', 'tx')}<circle cx="70" cy="170" r="9" style="fill:${C.green}"/><path d="M66 170l3 3l5 -6" style="fill:none;stroke:#fff;stroke-width:2"/>
      ${T(210, 194, '25さいの コトゥーニョ', 'tx-s')}`
  };

  F['ehist-japan'] = {
    alt: 'にほんへは オランダごの かいぼうの ほんから。オランダごの トロンメル・フリース（たいこの まく）を やくして「こまく」と いう ことばが できた。1774ねんの かいたいしんしょに でて くる',
    box: '0 0 320 200',
    svg: `${year(70, 30, '1774')}
      ${book(26, 50, 90, 120)}
      ${T(71, 90, 'かいたい', 'tx-k')}${T(71, 108, 'しんしょ', 'tx-k')}
      ${T(214, 70, 'トロンメル・フリース', 'tx')}${T(214, 88, '（たいこの まく）', 'tx-s')}
      ${A('M214 100V128')}
      ${T(214, 154, 'こまく', 'tx-b')}`
  };

  F['ehist-corti'] = {
    alt: 'コルティは 1850ねんに パリで、かぎゅうの なかの さいぼうを けんびきょうで くわしく しらべた ろんぶんを かき、よくとしの 6がつに はっぴょうした。おとを かんじる さいぼうが ならぶ ばしょは コルチきと よばれる',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1851')}
      <g transform="translate(70 120)"><rect x="-24" y="50" width="60" height="12" rx="3" style="fill:#5b5a52"/><path d="M0 50V0" style="stroke:#5b5a52;stroke-width:8"/><rect x="-10" y="-50" width="18" height="56" rx="4" transform="rotate(-20 0 0)" style="fill:#8a8f94"/>${ln('M-10 -50h18v56h-18z')}<rect x="-20" y="16" width="44" height="6" style="fill:#5b5a52"/></g>
      <circle cx="220" cy="110" r="64" style="fill:#fffdf8"/>${ln('M156 110a64 64 0 1 0 128 0a64 64 0 1 0 -128 0', 2)}
      <rect x="166" y="136" width="108" height="14" style="fill:${C.fluid}"/>
      ${[184, 204, 224, 244, 264].map((x, i) => `<path d="M${x - 7} 136V108Q${x - 7} 100 ${x} 100Q${x + 7} 100 ${x + 7} 108V136Z" style="fill:${i === 0 ? C.nerve : '#e09d62'}"/>${ln(`M${x - 7} 136V108Q${x - 7} 100 ${x} 100Q${x + 7} 100 ${x + 7} 108V136`)}${ln(`M${x - 3} 100v-8M${x} 100v-10M${x + 3} 100v-8`)}`).join('')}
      ${T(220, 194, 'コルチき', 'tx-s')}`
  };

  F['ehist-helmholtz'] = {
    alt: '1863ねん、ヘルムホルツは、おとの たかさに よって かぎゅうの なかの ちがう ばしょが こたえる という かんがえを しめした。ながさの ちがう げんが それぞれの たかさに こたえる ように',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1863')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 40} ${60 + i * 6}V${180 - i * 6}" style="stroke:#5b5a52;stroke-width:${3 - i * 0.3}"/>`).join('')}
      <path d="M40 54L240 84M40 186L240 156" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/>
      ${T(40, 198, 'ひくい', 'tx-s')}${T(240, 176, 'たかい', 'tx-s')}
      ${T(286, 110, 'ばしょで', 'tx', 'middle')}${T(286, 128, 'こたえる', 'tx', 'middle')}`
  };

  F['ehist-bekesy'] = {
    alt: 'ベケシーは 1899ねんに ブダペストで うまれ、ハンガリー ゆうびんきょくの けんきゅうじょで とおくへ でんわの こえを おくる けんきゅうを して いた。みみの けんきゅうの ために、びょういんの かいぼうしつの「やっかいもの」に なった',
    box: '0 0 320 200',
    svg: `<g transform="translate(80 110)"><rect x="-44" y="-10" width="88" height="54" rx="8" style="fill:#3a3934"/><path d="M-50 -24Q-50 -40 -30 -40H30Q50 -40 50 -24Q50 -14 40 -14H22Q14 -24 0 -24Q-14 -24 -22 -14H-40Q-50 -14 -50 -24Z" style="fill:#3a3934"/><circle cx="0" cy="16" r="16" style="fill:#e5b844"/><circle cx="0" cy="16" r="6" style="fill:#3a3934"/></g>
      ${T(80, 184, 'でんわの けんきゅう', 'tx-s')}
      ${A('M140 110H172')}
      <circle cx="236" cy="104" r="48" style="fill:${C.bone}"/>${ln('M188 104a48 48 0 1 0 96 0a48 48 0 1 0 -96 0')}
      ${spiral(236, 104, 30)}
      ${T(236, 184, 'みみの ほね（そくとうこつ）', 'tx-s')}
      ${T(160, 26, 'ベケシー（1899ねん うまれ）', 'tx')}`
  };

  F['ehist-wave'] = {
    alt: 'まきを ほどいた かぎゅうの なかの まく（きていまく）。おとが くると、かたい ねもとから やわらかい てっぺんへ すすむ なみが たち、おとの たかさで なみが いちばん おおきく なる ばしょが きまる。1961ねんに ノーベルしょう',
    box: '0 0 320 200',
    svg: `${year(270, 30, '1961')}
      <path d="M20 120H300" style="stroke:#3a3934;stroke-width:1.4"/>
      <path d="M20 120Q50 116 80 124T140 112T190 130T230 98T260 132T300 120" style="fill:none;stroke:${C.red};stroke-width:2.6"/>
      <path d="M20 120Q50 124 80 116T140 128T190 110T230 142T260 108T300 120" style="fill:none;stroke:${C.red};stroke-width:1.2;stroke-dasharray:3 3"/>
      ${A('M60 160H250', C.gray, 2)}
      ${T(40, 186, 'かたい ねもと', 'tx-s', 'start')}${T(304, 186, 'やわらかい おく', 'tx-s', 'end')}
      ${T(196, 66, 'いちばん おおきい', 'tx-s', 'end')}${'<path d="M200 64L226 88" style="fill:none;stroke:#7a786f;stroke-width:1.1;stroke-dasharray:2 3"/>'}
      ${T(110, 40, 'すすむ なみ', 'tx')}`
  };

  F['ehist-kemp'] = {
    alt: '1978ねん、ケンプは、ないじが じぶんで ちいさな おとを だして いる ことを みつけた。この みみの おとは、うまれた ばかりの あかちゃんの きこえを しらべる けんさに つかわれて いる',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1978')}
      <path d="M160 40Q110 40 106 96Q104 124 120 140L116 176H200Q208 158 214 148Q230 148 232 132L228 120L240 112L228 92Q232 40 160 40Z" style="fill:${C.skin}"/>${ln('M160 40Q110 40 106 96Q104 124 120 140L116 176H200Q208 158 214 148Q230 148 232 132L228 120L240 112L228 92Q232 40 160 40Z')}
      <path d="M142 92Q128 88 128 104Q128 118 142 116" style="fill:#e2b896"/>${ln('M142 92Q128 88 128 104Q128 118 142 116')}
      <circle cx="196" cy="88" r="3" style="fill:#33322e"/>
      <rect x="70" y="96" width="44" height="16" rx="8" style="fill:#8a8f94"/>${ln('M78 96h28q8 0 8 8t-8 8h-28q-8 0 -8 -8t8 -8z')}
      ${[0, 1].map(i => `<path d="M${120 - i * 8} 94q-5 10 0 20" style="fill:none;stroke:${C.sound};stroke-width:2"/>`).join('')}
      <path d="M70 104Q40 104 40 140" style="fill:none;stroke:#3a3934;stroke-width:2"/>
      ${T(60, 160, 'みみの おとを', 'tx-s')}${T(60, 174, 'きく', 'tx-s')}
      ${T(170, 194, 'あかちゃんの きこえの けんさに', 'tx-s')}`
  };

  F['ehist-brownell'] = {
    alt: '1985ねん、ブラウネルたちは、そとがわの ゆうもうさいぼうが でんきの しんごうで じぶんで のびちぢみする ことを みつけた。おとを おおきく する「かぎゅうの ぞうふくき」の しくみと かんがえた',
    box: '0 0 320 200',
    svg: `${year(60, 30, '1985')}
      ${[[120, 1], [200, 0.72]].map(([x, k]) => `<path d="M${x - 16} 160V${160 - 90 * k}Q${x - 16} ${150 - 90 * k} ${x} ${150 - 90 * k}Q${x + 16} ${150 - 90 * k} ${x + 16} ${160 - 90 * k}V160Z" style="fill:#e09d62"/>${ln(`M${x - 16} 160V${160 - 90 * k}Q${x - 16} ${150 - 90 * k} ${x} ${150 - 90 * k}Q${x + 16} ${150 - 90 * k} ${x + 16} ${160 - 90 * k}V160Z`)}`).join('')}
      <path d="M90 160H230" style="stroke:#3a3934;stroke-width:2"/>
      ${A('M160 70H180', C.red, 2)}${A('M160 90H140', C.red, 2)}
      <path d="M262 80l10 -8l-4 12l10 -6" style="fill:none;stroke:${C.nerve};stroke-width:3;stroke-linecap:round"/>
      ${T(160, 186, 'のびちぢみ して おとを おおきく', 'tx-s')}`
  };

  const tl = window.AHA_TIMELINE;
  F['ehist-timeline'] = (tl || (() => ({ svg: '' })))([
    { y: 'まえ4せいき', t: 'アリストテレス', t2: '「うえつけられた くうき」', c: 'gray' },
    { y: '1546', t: 'イングラッシア', t2: 'あぶみこつ' },
    { y: '1564', t: 'エウスタキオ', t2: 'みみと はなを つなぐ くだ' },
    { y: '1704', t: 'ヴァルサルヴァ', t2: '3つの へやに わける' },
    { y: '1761', t: 'コトゥーニョ', t2: 'おくは えき', c: 'blue' },
    { y: '1774', t: 'かいたいしんしょ', t2: '「こまく」', c: 'red' },
    { y: '1851', t: 'コルティ', t2: 'コルチき' },
    { y: '1863', t: 'ヘルムホルツ', t2: 'たかさで ばしょが ちがう' },
    { y: '1961', t: 'ベケシー', t2: 'すすむ なみ（ノーベルしょう）', c: 'green' },
    { y: '1978', t: 'ケンプ', t2: 'みみが おとを だす', c: 'green' }
  ], 'みみの しくみが わかって きた ねんぴょう。アリストテレスの うえつけられた くうき、1546ねん あぶみこつ、1564ねん じかん、1704ねん 3つの へや、1761ねん おくは えき、1774ねん かいたいしんしょの こまく、1851ねん コルチき、1863ねん ヘルムホルツ、1961ねん ベケシー、1978ねん ケンプ');

  F['ehist-look'] = {
    alt: 'みてみよう。ずかんや ポスターの みみの えで、じかん・かぎゅう・あぶみこつを さがす。ねんぴょうと みくらべて、そとがわの ぶぶんほど さきに みつかったか よそうする',
    box: '0 0 320 200',
    svg: `<rect x="16" y="20" width="288" height="150" rx="10" style="fill:#fffdf8"/>${ln('M26 20H294Q304 20 304 30V160Q304 170 294 170H26Q16 170 16 160V30Q16 20 26 20Z')}
      ${mini(60, 96, 1)}
      <path d="M180 104Q194 130 220 150" style="fill:none;stroke:#3a3934;stroke-width:6.6;stroke-linecap:round"/><path d="M180 104Q194 130 220 150" style="fill:none;stroke:${C.tube};stroke-width:4;stroke-linecap:round"/>
      ${[[200, 102], [160, 92], [236, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" style="fill:none;stroke:${C.red};stroke-width:2.2"/>`).join('')}
      ${T(160, 192, 'じかん・かぎゅう・あぶみこつを さがそう', 'tx-s')}`
  };
})();
