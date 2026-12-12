// はなぢ（まえと おく nbf-・とまる しくみ nbc-・ことば nbw-・れきし nbh-）の絵。部品は figures-kit2.js。（こどもの はなぢは figures-nosebleed.js）
// 色の約束：ち＝あか、ねんまく＝うすいピンク、けっしょうばん＝きいろ、フィブリン＝ちゃいろの せん、ひふ＝はだいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, ok, ng } = window.AHA_KIT2;
  const SKIN = '#f3d9c2', SKIND = '#e2b896', MUC = '#f4cdc6', BLOOD = '#c9634e', BLOODD = '#a8473a', PLT = '#e5b844', FIB = '#8a5a3a', CREAM = '#f4efe2';
  // よこがおの はなの なか（まえが ひだり）。x,y は はなの さき
  const noseSide = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L30 -70Q60 -100 120 -90V60Q60 70 20 30Z" style="fill:${SKIN};stroke:${SKIND};stroke-width:2"/><path d="M14 -4L36 -56Q70 -76 110 -66V30Q60 36 24 14Z" style="fill:${MUC}"/><circle cx="54" cy="-80" r="4" style="fill:#4a3b30"/><path d="M20 30Q30 40 24 50" style="fill:none;stroke:${SKIND};stroke-width:3"/></g>`;
  const meshAt = (x, y, r = 10) => `<path d="M${x - r} ${y}q${r / 2} ${-r / 2} ${r} 0t${r} 0M${x - r} ${y + 6}q${r / 2} ${r / 2} ${r} 0t${r} 0M${x - 2} ${y - r}q-4 ${r} 0 ${r * 2}" style="fill:none;stroke:${BLOOD};stroke-width:2"/>`;
  const drop = (x, y, s = 1, col = BLOOD) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:${col}"/>`;
  const vessel = (y, h = 40, gap = false) => `<path d="M20 ${y}H${gap ? 140 : 300}M${gap ? 180 : 300} ${y}H300" style="stroke:${BLOOD};stroke-width:${h};opacity:.25"/><path d="M20 ${y - h / 2}H${gap ? 140 : 300}M${gap ? 180 : 300} ${y - h / 2}H300M20 ${y + h / 2}H300" style="stroke:${BLOODD};stroke-width:3"/>`;
  const plt = (x, y, spiky = false) => spiky ? `<path transform="translate(${x} ${y})" d="M0 -8L3 -3L8 -4L4 1L7 6L1 4L-3 8L-3 3L-8 2L-4 -2Z" style="fill:${PLT}"/>` : `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" style="fill:${PLT}"/>`;
  const rbc = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" style="fill:${BLOOD}"/>`;

  // ---------- まえと おく ----------
  F['nosebleed-front-back'] = {
    alt: 'はなぢには、はなの まえの ほうから でる ものと、おくの ほうから でる ものが ある。ほとんどは まえから',
    svg: `${noseSide(60, 120, 1.3)}${meshAt(100, 104)}${T(96, 160, 'まえ', 'tx-s')}<circle cx="200" cy="60" r="8" style="fill:${BLOODD}"/>${T(214, 40, 'おく', 'tx-s')}${sub('ほとんどは まえから', 192)}`,
  };
  F['nbf-front'] = {
    alt: 'まえの はなぢは、はなの まんなかの かべの ほそい ちくだから でる。10ぷん つまむと たいてい とまる',
    svg: `${noseSide(40, 130, 1.1)}${meshAt(80, 116)}${drop(66, 150)}${T(240, 90, 'ほそい ちくだ', 'tx-s')}${T(240, 116, 'つまむと とまる', 'tx-s')}${ok(240, 150, 12)}`,
  };
  F['nbf-ninety'] = {
    alt: 'はなぢの やく 90パーセントは、はなの いりぐち ちかくの キーゼルバッハぶいから でる',
    svg: `${[...Array(10)].map((_, i) => drop(60 + i * 22, 90, 1.6, i < 9 ? BLOOD : '#d9a8a0')).join('')}${T(150, 130, '10のうち 9つは', 'tx-s')}${T(150, 150, 'いりぐちの ちかく', 'tx-s')}${sub('ほとんどが まえ', 192)}`,
  };
  F['nbf-back'] = {
    alt: 'おくの はなぢは ふとい ちくだから でる。ちが はなではなく のどへ ながれ、つまんでも とまらない。めったに おきない',
    svg: `${noseSide(40, 130, 1.1)}<circle cx="150" cy="70" r="8" style="fill:${BLOODD}"/><path d="M152 80Q160 120 150 160" style="fill:none;stroke:${BLOOD};stroke-width:4;stroke-dasharray:4 4"/>${T(250, 80, 'ふとい ちくだ', 'tx-s')}${T(250, 104, 'のどへ ながれる', 'tx-s')}${T(250, 128, 'めったに ない', 'tx-s')}`,
  };
  F['nbf-adult'] = {
    alt: 'おくの はなぢは、どうみゃくこうかの ひとや、ちを かたまりにくく する くすりを のんで いる ひとに おきやすい',
    svg: `${adult(90, 60, 1)}<rect x="170" y="70" width="40" height="60" rx="8" style="fill:#e6eef0"/><path d="M170 92H210" style="stroke:#9ab;stroke-width:2"/>${T(250, 100, 'おいしゃさんへ', 'tx-s', 'start')}${sub('おくの はなぢは おいしゃさんへ', 192)}`,
  };
  F['nbf-look'] = {
    alt: 'みてみよう。かがみで じぶんの はなの いりぐちを そっと のぞいて みる',
    svg: `<ellipse cx="110" cy="100" rx="60" ry="74" style="fill:#e6eef0;stroke:#9ab;stroke-width:3"/>${kid(240, 90, 0.9)}${sub('はなの いりぐちを のぞいて みよう', 192)}`,
  };

  // ---------- とまる しくみ ----------
  F['nosebleed-clot'] = {
    alt: 'ちが とまる しくみ：ちくだが ちぢむ、けっしょうばんが あつまる、フィブリンの あみで かたまりが できる',
    svg: `${chip(56, 90, 'ちぢむ', '#f4cdc6', 38)}${A('M96 90H118')}${chip(160, 90, 'あつまる', '#f6e2a8', 38)}${A('M200 90H222')}${chip(264, 90, 'あみ', '#e8d9bf', 38)}${sub('ちが とまる 3つの だんかい', 180)}`,
  };
  F['nbc-shrink'] = {
    alt: 'きずついた ちくだは ちぢんで、ちの ながれが ゆっくりに なる',
    svg: `<path d="M20 60H120Q160 80 200 60H300M20 140H120Q160 120 200 140H300" style="fill:none;stroke:${BLOODD};stroke-width:4"/>${rbc(60, 100)}${rbc(100, 96)}${rbc(250, 104)}${A('M160 40V66')}${A('M160 160V134')}${T(160, 30, 'ちぢむ', 'tx-s')}${sub('ながれが ゆっくりに', 192)}`,
  };
  F['nbc-platelet'] = {
    alt: 'けっしょうばんは きずを みつけると とげの ある かたちに かわり、きずぐちに くっつく',
    svg: `${vessel(100, 70, true)}${plt(60, 100)}${plt(100, 92)}${A('M116 96H132')}${plt(150, 130, true)}${plt(166, 132, true)}${plt(158, 120, true)}${T(160, 170, 'きずぐち', 'tx-s')}${sub('とげの かたちで くっつく', 192)}`,
  };
  F['nbc-fibrin'] = {
    alt: 'フィブリンの いとが あみのように ひろがり、けっしょうばんや あかい つぶを つかまえて かたまりに なる',
    svg: `<rect x="80" y="40" width="160" height="110" rx="20" style="fill:#fbe9e4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M90 ${50 + i * 22}L230 ${60 + i * 20}" style="stroke:${FIB};stroke-width:2"/><path d="M${100 + i * 30} 44L${110 + i * 28} 146" style="stroke:${FIB};stroke-width:2"/>`).join('')}${rbc(120, 80)}${rbc(180, 100)}${rbc(150, 124)}${plt(200, 70, true)}${plt(130, 110, true)}${sub('フィブリンの あみ', 192)}`,
  };
  F['nbc-melt'] = {
    alt: 'ちくだが なおると、ちの かたまりは とけて なくなる',
    svg: `<rect x="40" y="70" width="80" height="50" rx="16" style="fill:${BLOODD}"/>${A('M134 96H180')}<rect x="200" y="78" width="70" height="36" rx="14" style="fill:${BLOODD};opacity:.3"/>${T(160, 150, 'なおったら とける', 'tx-s')}${sub('かたまりは あとで きえる', 192)}`,
  };
  F['nbc-look'] = {
    alt: 'みてみよう。すりきずの かさぶたを みて、ちが かたまって ふたを して いるのを たしかめる',
    svg: `<rect x="60" y="80" width="140" height="50" rx="24" style="fill:${SKIN}"/><ellipse cx="130" cy="104" rx="26" ry="12" style="fill:#8a4a3a"/>${kid(260, 90, 0.9)}${sub('かさぶたを みてみよう', 192)}`,
  };

  // ---------- ことば ----------
  F['nosebleed-words'] = {
    alt: '「はなぢ」は「じ」では なく「ぢ」と かく。はな と ち が くっついた ことばだから',
    svg: `${chip(70, 80, 'はな', '#f3d9c2', 32)}${T(120, 86, '＋', 'tx')}${chip(170, 80, 'ち', '#f4cdc6', 32)}${A('M206 80H226')}${chip(266, 80, 'はなぢ', '#ffffff', 38)}${sub('「ぢ」で かく', 180)}`,
  };
  F['nbw-rule'] = {
    alt: 'ふたつの ことばが くっついて「ち」が にごった ときは「ぢ」と かく、と くにの きまりに ある',
    svg: `<rect x="70" y="40" width="180" height="110" rx="6" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${T(160, 76, 'ち → ぢ', 'tx')}${T(160, 110, 'つ → づ', 'tx')}${sub('くっついて にごると', 192)}`,
  };
  F['nbw-friends'] = {
    alt: 'おなじ なかま：みかづき（みか＋つき）、てづくり（て＋つくり）、こづつみ（こ＋つつみ）',
    svg: `${chip(60, 90, 'みかづき', '#f6e2a8', 40)}${chip(160, 90, 'てづくり', '#e6eef0', 40)}${chip(260, 90, 'こづつみ', '#e8d9bf', 40)}${sub('「ぢ」「づ」の なかま', 180)}`,
  };
  F['nbw-chijimu'] = {
    alt: 'おなじ おとが つづく「ちぢむ」「つづく」も「ぢ」「づ」と かく',
    svg: `${chip(100, 90, 'ちぢむ', '#f4cdc6', 44)}${chip(220, 90, 'つづく', '#e6eef0', 44)}${sub('おなじ おとが つづくとき', 180)}`,
  };
  F['nbw-ji'] = {
    alt: '「せかいじゅう」「いなずま」は「じ」「ず」で かくのが きほん',
    svg: `${chip(100, 90, 'せかいじゅう', '#e6eef0', 50)}${chip(230, 90, 'いなずま', '#f6e2a8', 44)}${sub('こちらは「じ」「ず」が きほん', 180)}`,
  };
  F['nbw-look'] = {
    alt: 'みてみよう。「ぢ」や「づ」が つく ことばを さがして、もとの ことばを かんがえる',
    svg: `<rect x="60" y="50" width="120" height="100" rx="6" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${T(120, 92, 'ぢ・づ', 'tx')}${T(120, 120, 'どこに ある？', 'tx-s')}${kid(250, 90, 0.9)}${sub('ことばを さがして みよう', 192)}`,
  };

  // ---------- れきし ----------
  F['nosebleed-history'] = {
    alt: 'はなぢが よく でる ばしょは、1879ねんに アメリカの リトル、1884ねんに ドイツの キーゼルバッハが しらべた',
    svg: `${adult(80, 60, 0.9)}${T(80, 170, '1879 リトル', 'tx-s')}${adult(240, 60, 0.9)}${T(240, 170, '1884 キーゼルバッハ', 'tx-s')}${sub('はなぢの ばしょを しらべた ひと', 196)}`,
  };
  F['nbh-little'] = {
    alt: '1879ねん、アメリカの げかいの リトルが、はなの まんなかの かべの まえの ほうを くわしく かいた',
    svg: `<rect x="60" y="40" width="130" height="110" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${noseSide(70, 130, 0.7)}${meshAt(98, 118, 8)}${adult(250, 70, 0.8)}${sub('1879ねん リトル', 192)}`,
  };
  F['nbh-kiesselbach'] = {
    alt: '1884ねん、ドイツの みみ・はな・のどの いしゃ キーゼルバッハが その ばしょの ろんぶんを だした',
    svg: `<rect x="60" y="40" width="130" height="110" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/><path d="M80 70H170M80 90H170M80 110H150" style="stroke:#a89c86;stroke-width:2"/>${adult(250, 70, 0.8)}${sub('1884ねん キーゼルバッハ', 192)}`,
  };
  F['nbh-names'] = {
    alt: 'その ばしょは、にほんでは「キーゼルバッハぶい」、えいごでは「リトルの ばしょ」とも よばれる',
    svg: `${noseSide(40, 130, 1.1)}${meshAt(80, 116)}${T(230, 80, 'キーゼルバッハぶい', 'tx-s')}${T(230, 110, 'リトルの ばしょ', 'tx-s')}${sub('ふたりの なまえが のこった', 192)}`,
  };
  F['nbh-arteries'] = {
    alt: 'そこでは いくつもの ちくだが あつまって、あみのように つながって いる',
    svg: `${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 10} ${30 + i * 40}Q120 ${60 + i * 20} 160 100" style="fill:none;stroke:${BLOOD};stroke-width:4"/>`).join('')}<circle cx="170" cy="100" r="26" style="fill:none;stroke:${BLOODD};stroke-width:3"/>${meshAt(170, 98, 14)}${T(260, 104, 'あみ', 'tx')}${sub('ちくだが あつまる ところ', 192)}`,
  };
  F['nbh-look'] = {
    alt: 'みてみよう。ずかんや じしょで「キーゼルバッハ」の なまえを さがして みる',
    svg: `<rect x="60" y="50" width="130" height="100" rx="6" style="fill:#e6eef0;stroke:#9ab;stroke-width:2"/><path d="M125 50V150" style="stroke:#9ab;stroke-width:2"/>${kid(250, 90, 0.9)}${sub('ずかんで さがして みよう', 192)}`,
  };

  // ---------- みがきで たした え ----------
  F['nbf-swallow'] = {
    alt: 'おくの はなぢは、はなの まんなかの かべの おくや、よこの ひだの そとがわから でる。のみこんだ ちは いを しげきする',
    svg: `${noseSide(60, 110, 1)}${drop(170, 70, 1.4)}${A('M180 90Q200 130 220 150')}<ellipse cx="250" cy="160" rx="34" ry="20" style="fill:${MUC}"/>${T(250, 166, 'い', 'tx-s')}${sub('のみこむと いに', 194)}`,
  };
  F['nbc-platelet'] = {
    alt: 'けっしょうばんは ほねの なかで つくられ、じゅみょうは やく 8にち。ち 1マイクロリットルに 15まん〜35まん こ ある',
    svg: `${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${60 + (i % 6) * 40}" cy="${80 + Math.floor(i / 6) * 40}" rx="12" ry="7" style="fill:${PLT}"/>`).join('')}${T(160, 40, 'じゅみょう やく 8にち', 'tx-s')}${sub('ほねの なかで つくられる', 186)}`,
  };
  F['nbw-jimen'] = {
    alt: '「じめん」の「じ」は、「ち」が にごったのでは なく、「地」の もともとの よみかた。だから「じ」と かく',
    svg: `${chip(80, 80, 'はな＋ち', CREAM, 40)}${T(80, 140, 'はなぢ', 'tx')}${chip(240, 80, '地＝じ', CREAM, 40)}${T(240, 140, 'じめん', 'tx')}${sub('にごった？ もとから？', 186)}`,
  };
  F['nbw-rule'] = {
    alt: '「げんだいかなづかい」は 1986ねんの くにの きまり。しんぶんや ほうそうなど、みんなが よむ ぶんの かきかたの よりどころ',
    svg: `<rect x="60" y="40" width="90" height="120" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${T(105, 100, 'きまり', 'tx-s')}${T(230, 80, '1986ねん', 'tx')}${T(230, 120, 'しんぶん・ほうそう', 'tx-s')}${sub('みんなの かきかたの よりどころ', 190)}`,
  };
  F['nbh-1914'] = {
    alt: '1914ねんの いがくの ざっしには「リトルぶい、または キーゼルバッハぶい」と いう だいの ぶんしょうが ある',
    svg: `<rect x="70" y="40" width="180" height="120" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${T(160, 84, 'リトル ぶい', 'tx-s')}${T(160, 108, 'または', 'tx-s')}${T(160, 132, 'キーゼルバッハ ぶい', 'tx-s')}${sub('1914ねんの ざっし', 186)}`,
  };
})();
