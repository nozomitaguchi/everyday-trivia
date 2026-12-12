// かゆみ（きほん ikb-・じんましん ikh-・かんそう ikd-・れきし ikr-）の絵。部品は figures-kit2.js。（かくと もっと かゆい は figures-itch.js）
// 色の約束：ひふ＝はだいろ、あかい ふくらみ＝うすい あか、あぶら＝きいろ、みず＝みずいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bug, sun, ok, ng, clock, say } = window.AHA_KIT2;
  const SKIN = '#f3d9c2', SKIND = '#e2b896', WHEAL = '#f0a8a0', WHEALD = '#d9776c', OIL = '#e5c860', WATER = '#8fc6e0', CREAM = '#f4efe2', CRACK = '#b0835a';
  const skin = (y = 110, h = 60) => `<rect x="20" y="${y}" width="280" height="${h}" style="fill:${SKIN}"/><path d="M20 ${y}H300" style="stroke:${SKIND};stroke-width:3"/>`;
  const wheal = (x, y, rx = 22, ry = 12) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${WHEAL};stroke:${WHEALD};stroke-width:2"/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.4}" ry="${ry * 0.4}" style="fill:#f8dcd6"/>`;
  const arm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 -20H90Q120 -20 120 0Q120 20 90 20H-110Z" style="fill:${SKIN};stroke:${SKIND};stroke-width:2"/></g>`;
  const scratchLines = (x, y) => `<path d="M${x} ${y}l10 -14M${x + 8} ${y + 4}l10 -14M${x + 16} ${y + 8}l10 -14" style="stroke:${C.red};stroke-width:2.5"/>`;
  const mast = (x, y) => `<g transform="translate(${x} ${y})"><circle r="16" style="fill:#e8d9f0;stroke:#a58ab8;stroke-width:2"/>${[[-6, -4], [4, -6], [6, 5], [-4, 6], [0, 0]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.5" style="fill:#a058a0"/>`).join('')}</g>`;
  const scroll = (x, y, w = 120, h = 90) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>`;

  // ---------- きほん ----------
  F['itch-basics'] = {
    alt: 'かゆみは「かきたく なる」いやな かんじ。かんそう、じんましん、むしさされ など、いろいろな ことで おこる',
    svg: `${kid(80, 50, 1.2)}${scratchLines(108, 100)}${chip(200, 60, 'かんそう', '#eef1f2', 30)}${chip(270, 60, 'じんましん', '#f8dcd6', 34)}${chip(236, 130, 'むしさされ', '#e8f0dc', 34)}${sub('かゆく なる わけは いろいろ', 192)}`,
  };
  F['ikb-define'] = {
    alt: 'かゆみは、ひふに おこる「かきたく なる」いやな かんじ。1660ねんに いしゃが そう まとめた',
    svg: `${skin(110)}${scratchLines(140, 104)}${T(160, 60, 'かきたく なる', 'tx')}${T(160, 84, 'いやな かんじ', 'tx-s')}${sub('かゆみって なに？', 192)}`,
  };
  F['ikb-dry'] = {
    alt: 'ひふが かわくと、ひりひり したり、かゆく なったり する',
    svg: `${skin(100, 70)}<path d="M60 120l14 14l-8 10M140 116l10 18l12 4M220 120l-6 16l14 10" style="fill:none;stroke:${CRACK};stroke-width:2"/>${T(160, 70, 'かさかさ', 'tx')}${sub('かわいた ひふは かゆい', 192)}`,
  };
  F['ikb-hives'] = {
    alt: 'じんましんは、かゆくて すこし もりあがった あかい ぶつぶつ',
    svg: `${arm(160, 100, 1.1)}${wheal(100, 100)}${wheal(170, 96, 18, 10)}${wheal(230, 104, 14, 8)}${sub('じんましんの ぶつぶつ', 192)}`,
  };
  F['ikb-scratch'] = {
    alt: 'こすったり かいたり すると、ばいきんが はいったり、あとが のこったり する ことが ある',
    svg: `${skin(110)}${scratchLines(110, 104)}${scratchLines(150, 104)}${ng(250, 70, 16)}${sub('かきすぎに ちゅうい', 192)}`,
  };
  F['ikb-look'] = {
    alt: 'みてみよう。かゆく なったら、どこが、どんな ふうに かゆいか おとなに おしえる',
    svg: `${kid(90, 50, 1.1)}${adult(230, 40, 1.1)}<path d="M120 60q20 -20 60 -10" style="fill:none;stroke:#9ab;stroke-width:2"/>${sub('どこが かゆいか おしえよう', 192)}`,
  };

  // ---------- じんましん ----------
  F['itch-hives'] = {
    alt: 'じんましんは、かゆくて すこし もりあがった あかい ぶつぶつ。ふちが はっきりして、まんなかが しろっぽい ことも ある',
    svg: `${arm(160, 100, 1.2)}${wheal(110, 100, 30, 16)}${wheal(210, 98, 24, 13)}${T(110, 150, 'ふちが はっきり', 'tx-s')}${T(210, 150, 'まんなか しろっぽい', 'tx-s')}${sub('じんましん', 192)}`,
  };
  F['ikh-move'] = {
    alt: 'じんましんは、すうじかん でて きえ、べつの ところに でる ことを くりかえす。1〜2にちで しぜんに きえる ことが おおい',
    svg: `${arm(160, 80, 1.1)}${wheal(90, 80, 20, 11)}${A('M120 80H170')}<ellipse cx="90" cy="80" rx="20" ry="11" style="fill:none;stroke:${WHEALD};stroke-dasharray:4 4"/>${wheal(220, 80, 20, 11)}${clock(160, 140, 18, 3, 0)}${sub('きえては べつの ところに', 192)}`,
  };
  F['ikh-histamine'] = {
    alt: 'ひふの ひまんさいぼうが ヒスタミンを だすと、けっかんから みずが もれて、はれる',
    svg: `${skin(100, 80)}${mast(80, 140)}<circle cx="110" cy="130" r="3" style="fill:#a058a0"/><circle cx="122" cy="124" r="3" style="fill:#a058a0"/>${A('M126 124H160')}<path d="M170 160H290" style="stroke:${C.red};stroke-width:8;opacity:.6"/>${[190, 220, 250].map(x => `<path transform="translate(${x} 150)" d="M0 -8Q5 0 4 4A4 4 0 0 1 -4 4Q-5 0 0 -8Z" style="fill:${WATER}"/>`).join('')}${wheal(230, 100, 40, 14)}${sub('ヒスタミンで はれる', 192)}`,
  };
  F['ikh-causes'] = {
    alt: 'じんましんの きっかけには、たべもの、くすり、むしさされ、おさえつけ などが ある。きゅうな じんましんの はんぶんいじょうは げんいんが わからない',
    svg: `${chip(56, 70, 'たべもの', '#f6e2a8', 32)}${chip(130, 70, 'くすり', '#e6eef0', 30)}${chip(204, 70, 'むし', '#e8f0dc', 30)}${chip(274, 70, 'おさえる', '#f8dcd6', 32)}${chip(160, 140, 'わからない', '#eeeeee', 40)}${sub('きっかけは いろいろ', 196)}`,
  };
  F['ikh-cool'] = {
    alt: 'じんましんの ときは、つめたい みずで シャワーを あびて、かかないように すると らくに なる ことが ある。2にちいじょう つづいたら おいしゃさんへ',
    svg: `<path d="M120 40H200V54H120Z" style="fill:#9ab"/>${[130, 150, 170, 190].map(x => `<path d="M${x} 62V100" style="stroke:${WATER};stroke-width:3;stroke-dasharray:6 6"/>`).join('')}${kid(160, 100, 0.8)}${T(260, 90, 'つめたい みず', 'tx-s')}${sub('ひやして、かかない', 192)}`,
  };
  F['ikh-look'] = {
    alt: 'みてみよう。じんましんが でたら、いつ、なにを したあとか メモして、おとなと おいしゃさんに つたえる',
    svg: `${scroll(70, 50)}<path d="M84 74H176M84 94H166M84 114H156" style="stroke:#a89c86;stroke-width:2"/>${kid(250, 90, 0.9)}${sub('いつ でたか メモしよう', 192)}`,
  };

  // ---------- かんそう ----------
  F['itch-dry-skin'] = {
    alt: 'ひふの うえの あぶらが へると、ひふが かわいて かゆく なる',
    svg: `${skin(110)}<path d="M40 108H120" style="stroke:${OIL};stroke-width:6"/>${T(80, 90, 'あぶら あり', 'tx-s')}<path d="M200 120l10 14l-6 10M240 116l8 18" style="fill:none;stroke:${CRACK};stroke-width:2"/>${T(240, 90, 'あぶら なし', 'tx-s')}${sub('あぶらが へると かわく', 192)}`,
  };
  F['ikd-cold'] = {
    alt: 'さむくて かわいた きこうは、ひふの かんそうの もとに なる',
    svg: `${[60, 110, 160].map(x => `<path d="M${x} 50l6 6l-6 6l-6 -6Z" style="fill:#cfe4ef"/>`).join('')}<path d="M40 90q20 -10 40 0t40 0t40 0" style="fill:none;stroke:#9ab;stroke-width:3"/>${kid(240, 60, 1)}${sub('さむくて かわいた くうき', 192)}`,
  };
  F['ikd-bath'] = {
    alt: 'なんども おふろに はいったり、つよい せっけんを つかったり すると、ひふの あぶらが あらいながされる。ぬるい おゆが よい',
    svg: `<path d="M60 100H260V140Q260 170 230 170H90Q60 170 60 140Z" style="fill:#e6eef0;stroke:#9ab;stroke-width:2"/><rect x="64" y="104" width="192" height="20" style="fill:${WATER};opacity:.6"/>${T(160, 80, 'ぬるい おゆ', 'tx')}${ok(270, 70, 12)}${sub('あつい おゆより ぬるい おゆ', 192)}`,
  };
  F['ikd-legs'] = {
    alt: 'ひざより したの あしは、ひふが かさかさ むけやすい',
    svg: `<path d="M130 30V170M190 30V170" style="stroke:${SKIN};stroke-width:34;stroke-linecap:round"/><path d="M118 100h-6M118 120h-6M202 110h6M202 130h6" style="stroke:${CRACK};stroke-width:2"/><path d="M100 80H220" style="stroke:#888;stroke-width:1;stroke-dasharray:4 4"/>${T(250, 84, 'ひざ', 'tx-s')}${sub('すねは かわきやすい', 192)}`,
  };
  F['ikd-cream'] = {
    alt: 'おふろから でたら すぐに ほしつざいを ぬると、ひふの みずを たもちやすい',
    svg: `<rect x="70" y="70" width="60" height="70" rx="10" style="fill:#e6eef0;stroke:#9ab;stroke-width:2"/><rect x="84" y="56" width="32" height="16" rx="4" style="fill:#9ab"/>${A('M140 104H180')}${skin(100, 60)}<rect x="190" y="96" width="100" height="8" style="fill:#ffffff;opacity:.8"/>${sub('おふろの あと すぐ ぬる', 192)}`,
  };
  F['ikd-look'] = {
    alt: 'みてみよう。ふゆに、じぶんの すねを さわって かさかさ して いないか たしかめる',
    svg: `${kid(100, 50, 1.1)}<path d="M240 60V160" style="stroke:${SKIN};stroke-width:30;stroke-linecap:round"/><path d="M230 110h-6M252 124h6" style="stroke:${CRACK};stroke-width:2"/>${sub('すねを さわって みよう', 192)}`,
  };

  // ---------- れきし ----------
  F['itch-history'] = {
    alt: 'かゆみの けんきゅうの うつりかわり：1660ねんの ことばの きまり、1997ねんの かゆみの しんけい、2007ねんの せきずいの かゆみの うけて',
    svg: `${chip(56, 90, '1660', '#f4efe2', 34)}${chip(160, 90, '1997', '#f8dcd6', 34)}${chip(264, 90, '2007', '#e6eef0', 34)}${A('M92 90H122')}${A('M196 90H226')}${T(56, 148, 'ことば', 'tx-s')}${T(160, 148, 'しんけい', 'tx-s')}${T(264, 148, 'せきずい', 'tx-s')}${sub('かゆみの けんきゅう', 192)}`,
  };
  F['ikr-rome'] = {
    alt: 'やく 1900ねん まえ、ローマの れきしかが、こうていの ひふの かゆい びょうきの ような ようすを かきのこした',
    svg: `<path d="M60 160V80M100 160V80M140 160V80" style="stroke:#d8d0c2;stroke-width:14"/><path d="M50 76H150" style="stroke:#c8bfae;stroke-width:8"/>${scroll(180, 60, 100, 80)}<path d="M192 84H266M192 100H256M192 116H246" style="stroke:#a89c86;stroke-width:2"/>${sub('ローマの きろく', 192)}`,
  };
  F['ikr-1660'] = {
    alt: '1660ねん、いしゃの ハーフェンレッファーが、かゆみを「かきたく なる ひふの いやな かんじ」と まとめた。いまも つかわれる',
    svg: `${adult(80, 50, 1)}${scroll(150, 50, 140, 90)}${T(220, 90, 'かきたく なる', 'tx-s')}${T(220, 112, 'いやな かんじ', 'tx-s')}${sub('1660ねんの ことば', 192)}`,
  };
  F['ikr-1997'] = {
    alt: '1997ねん、ひとの ひふに かゆみ せんようの しんけいが あると わかった',
    svg: `${skin(60, 110)}<path d="M100 160Q120 120 110 80Q108 66 120 62" style="fill:none;stroke:#a058a0;stroke-width:4"/><path d="M200 160Q220 120 210 80" style="fill:none;stroke:#888;stroke-width:3"/>${T(116, 50, 'かゆみ', 'tx-s')}${T(214, 50, 'いたみ', 'tx-s')}${sub('かゆみ せんようの しんけい', 196)}`,
  };
  F['ikr-2007'] = {
    alt: '2007ねん、ネズミの せきずいで、かゆみの あいずを うけとる しくみが みつかった',
    svg: `<rect x="140" y="30" width="40" height="140" rx="16" style="fill:#f4efe2;stroke:#a89c86;stroke-width:2"/>${[50, 80, 110, 140].map(y => `<rect x="146" y="${y}" width="28" height="18" rx="4" style="fill:#e8d9bf"/>`).join('')}<circle cx="160" cy="100" r="10" style="fill:#a058a0"/>${A('M80 100H144')}${T(70, 90, 'かゆみの あいず', 'tx-s')}${T(240, 104, 'うけとる', 'tx-s')}${sub('せきずいの うけて', 192)}`,
  };
  F['ikr-look'] = {
    alt: 'みてみよう。かゆみの しくみを しらべて いる けんきゅうの ニュースを おとなと さがす',
    svg: `<rect x="60" y="50" width="130" height="100" rx="6" style="fill:#e6eef0;stroke:#9ab;stroke-width:2"/><path d="M74 76H176M74 96H166M74 116H156" style="stroke:#9ab;stroke-width:2"/>${kid(250, 90, 0.9)}${sub('けんきゅうの ニュースを さがそう', 192)}`,
  };
  // ---------- みがき ----------
  F['ikh-common'] = {
    alt: 'じんましんは、いっしょうの うちに 10にんに 1〜2にんが いちどは なる。ふくらみは すうふんから すうじかんで きえる',
    svg: `${[0,1,2,3,4,5,6,7,8,9].map(i => `<circle cx="${50 + i * 24}" cy="70" r="9" style="fill:${i < 2 ? WHEALD : '#c8d2d8'}"/><rect x="${43 + i * 24}" y="82" width="14" height="24" rx="5" style="fill:${i < 2 ? WHEALD : '#c8d2d8'}"/>`).join('')}${T(160, 140, '10にんに 1〜2にん', 'tx-s')}${sub('めずらしく ない', 192)}`,
  };
  F['ikh-month'] = {
    alt: 'すうじつで おさまるのが きゅうせい、1かげつ いじょう くりかえすのが まんせい',
    svg: `<path d="M30 110H290" class="ln"/>${wheal(60, 100, 14, 8)}${wheal(84, 100, 14, 8)}${T(72, 140, 'すうじつ', 'tx-s')}${[0,1,2,3,4,5].map(i => wheal(150 + i * 26, 100, 12, 7)).join('')}${T(215, 140, '1かげつ いじょう', 'tx-s')}${sub('きゅうせいと まんせい', 192)}`,
  };
  F['ikh-119'] = {
    alt: 'いきが くるしい、のどが しまる かんじが したら すぐ 119ばん',
    svg: `${kid(100, 70, 1)}<path d="M150 70q10 -8 20 0q10 8 20 0" style="fill:none;stroke:${C.gray};stroke-width:2"/>${chip(240, 90, '119', '#c9634e', 34)}${sub('いきが くるしい ときは すぐ 119ばん', 192)}`,
  };
  F['ikd-flake'] = {
    alt: 'かわいた ひふには、ぬかのような こまかい こなが ふいたり、あさい ひびわれが できたり する',
    svg: `${skin(100, 70)}<path d="M60 120l20 10l-10 14M150 118l14 16l-16 10M230 122l18 8l-6 16" style="fill:none;stroke:${CRACK};stroke-width:2"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i => `<rect x="${40 + i * 21}" y="${86 - (i % 3) * 8}" width="6" height="4" style="fill:#ffffff;stroke:#ccc"/>`).join('')}${sub('こなが ふく、ひびわれる', 192)}`,
  };
  F['ikd-season'] = {
    alt: 'ひふの かわきは こどもと おとしよりに おおい。ふゆに ひどく なり、なつには よく なる',
    svg: `${kid(70, 70, 0.8)}${adult(130, 50, 0.8)}${T(230, 70, 'ふゆ：ひどい', 'tx-s')}${T(230, 120, 'なつ：よくなる', 'tx-s')}${sun(290, 112, 10)}${sub('こどもと おとしよりに おおい', 192)}`,
  };
  F['ikr-pain'] = {
    alt: 'うけての ない ネズミは あまり かかなかった。でも いたみには ふつうに はんのうした',
    svg: `<ellipse cx="90" cy="110" rx="40" ry="22" style="fill:#c8c2b8"/><circle cx="130" cy="96" r="14" style="fill:#c8c2b8"/><circle cx="126" cy="84" r="6" style="fill:#e3aab2"/>${T(90, 160, 'あまり かかない', 'tx-s')}${chip(230, 70, 'かゆみ', '#e8d9f0', 30)}${chip(230, 136, 'いたみ', '#f8dcd6', 30)}${ok(276, 136, 10)}${sub('かゆみと いたみは べつの みち', 192)}`,
  };
  // ---------- ことば ----------
  const nettle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 60V-50" style="stroke:#4f7a3a;stroke-width:4"/>${[-30, 0, 30].map(v => `<path d="M0 ${v}Q-34 ${v - 20} -40 ${v - 4}Q-30 ${v + 8} 0 ${v}Z" style="fill:#6a9a4a"/><path d="M0 ${v - 10}Q34 ${v - 30} 40 ${v - 14}Q30 ${v - 2} 0 ${v - 10}Z" style="fill:#6a9a4a"/>`).join('')}${[-40, -20, 0, 20, 40].map(v => `<path d="M0 ${v}l-6 -4M0 ${v}l6 -4" style="stroke:#2f4a22;stroke-width:1.2"/>`).join('')}</g>`;

  F['itch-words'] = {
    alt: '「かゆい」は 850ねんごろの ほんにも でて くる ふるい ことば。「じんましん」は くさの なまえから',
    svg: `${scroll(40, 50, 110, 90)}${[70, 90, 110].map(y => `<path d="M56 ${y}H134" style="stroke:#a89c86;stroke-width:2"/>`).join('')}${chip(150, 50, '850', '#e5b844', 22)}${T(95, 160, 'かゆい', 'tx-s')}${nettle(240, 90, 0.9)}${T(240, 170, 'じんま（くさ）', 'tx-s')}${sub('ふるい ことばと くさの なまえ', 192)}`,
  };
  F['itw-motokashi'] = {
    alt: '「かゆい」には、おもうように ならず もどかしい と いう いみも ある',
    svg: `${kid(90, 80, 1)}${say(150, 40, 140, 56, 'もどかしい', 120, 80)}${sub('かゆい＝もどかしい', 192)}`,
  };
  F['itw-nettle'] = {
    alt: 'イラクサの とげの けに さされた ひぶくれに、じんましんの みためが にて いる',
    svg: `${nettle(80, 90, 1)}${T(160, 100, '＝', 'tx')}<rect x="190" y="80" width="110" height="80" rx="10" style="fill:${SKIN};stroke:${SKIND};stroke-width:2"/>${wheal(230, 110, 22, 12)}${wheal(268, 136, 16, 9)}${sub('さされた あとに にて いる', 192)}`,
  };
  F['itw-ira'] = {
    alt: 'イラは いたみの ある しげきの こと。とげの けには ギさんが ふくまれる',
    svg: `<path d="M160 160V40" style="stroke:#6a9a4a;stroke-width:16;stroke-linecap:round"/>${[50, 75, 100, 125, 150].map(v => `<path d="M168 ${v}l22 -10M152 ${v}l-22 -10" style="stroke:#2f4a22;stroke-width:2"/>`).join('')}${T(70, 70, 'イラ', 'tx')}${T(70, 100, '＝いたい しげき', 'tx-s')}${chip(260, 100, 'ギさん', '#f3e0c8', 30)}${sub('とげの けに ギさん', 192)}`,
  };
  F['itw-english'] = {
    alt: 'えいごの イッチは、やりたくて むずむずする きもちの いみも ある',
    svg: `${kid(90, 80, 1)}${scratchLines(122, 110)}${say(160, 40, 140, 56, 'やりたい！', 120, 80)}${sub('イッチ＝かゆい、やりたくて むずむず', 192)}`,
  };
  F['itw-look'] = {
    alt: 'みてみよう。ずかんや こうえんの あんないで イラクサを さがす。みつけても さわらない',
    svg: `${nettle(90, 90, 1)}${ng(90, 30, 12)}${kid(230, 90, 0.85)}${sub('イラクサは みるだけ', 192)}`,
  };
})();
