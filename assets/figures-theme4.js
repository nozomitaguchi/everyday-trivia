// テーマ候補 第4弾（2026-12-21）の元記事の絵。部品は figures-kit2.js。
// はなを つまむと あじ（npt-）、クマの とうみん（bhb-）、カラスと かお（crf-）、ミミズと あめ（ewr-）、トンボの め（dfe-）、あめの におい（rsm-）、つめたい コップの みず（cgd-）。
// 色の約束：におい＝むらさきの てん、くうきの ながれ＝みずいろの やじるし、みず・みずじょうき＝みずいろ、つち＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, dot, star, sun, moon, ng, ok, chip, bar, say, flow } = window.AHA_KIT2;
  const SMELL = C.purple, AIR = C.water;
  const smells = (pts, r = 3.5) => pts.map(([x, y]) => dot(x, y, r, SMELL)).join('');
  const airA = d => `<path d="${d}" style="fill:none;stroke:${AIR};stroke-width:4;stroke-linecap:round;stroke-dasharray:2 7"/>`;

  // ---------- はなを つまむと あじが わからない（npt-） ----------
  // よこがおの だんめん（ひだりが まえ）。はなの あな・はなの おく・くち・のど
  const head = (o = {}) => `
    <path d="M70 40Q130 10 200 30Q250 50 250 110Q250 160 210 180H120Q110 150 96 140Q80 136 76 120Q60 112 70 100Q58 92 64 80Q52 74 60 62Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
    <path d="M76 70Q120 58 170 66Q190 70 196 90" style="fill:none;stroke:#e3aab2;stroke-width:9;stroke-linecap:round"/>
    <path d="M80 112Q130 108 170 104Q190 104 196 90V170" style="fill:none;stroke:#e3aab2;stroke-width:11;stroke-linecap:round"/>
    <ellipse cx="160" cy="58" rx="14" ry="5" style="fill:${C.yellow}"/>
    ${o.pinch ? `<g><circle cx="58" cy="70" r="10" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/><circle cx="68" cy="58" r="8" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/></g>` : ''}`;

  F['nose-pinch-taste'] = {
    alt: 'はなを つまんで ジュースを のむ こども。なんの あじか わからない',
    svg: `${face(130, 84, 2.4, { eyes: 'closed', mouth: 'flat' })}<circle cx="130" cy="92" r="9" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <rect x="180" y="80" width="40" height="60" rx="6" style="fill:${C.pink};opacity:.8"/><path d="M200 80V56l14 -10" style="stroke:${C.gray};stroke-width:4;fill:none"/>
      ${T(250, 56, 'なにあじ？', 'tx-b')}
      ${cap('はなを つまむと あじが わからない')}`,
  };
  F['npt-five'] = {
    alt: 'したが わかるのは、あまい・しょっぱい・すっぱい・にがい・うまみの 5つだけ',
    svg: `<path d="M60 150Q60 60 160 60Q260 60 260 150Q260 170 160 170Q60 170 60 150Z" style="fill:#e3aab2"/>
      ${chip(90, 112, 'あまい', '#fff', 24)}${chip(135, 92, 'しょっぱい', '#fff', 26)}${chip(185, 92, 'すっぱい', '#fff', 24)}${chip(230, 112, 'にがい', '#fff', 24)}${chip(160, 140, 'うまみ', '#fff', 24)}
      ${cap('したが わかるのは 5つの あじ')}`,
  };
  F['npt-brain'] = {
    alt: 'したからの しらせと はなからの しらせを、のうが あわせて ひとつの あじに する',
    svg: `${box(20, 40, 90, 50, C.pink)}${T(65, 70, 'したから', 'tx')}${box(20, 110, 90, 50, '#d9d2ee')}${T(65, 140, 'はなから', 'tx')}
      ${A('M114 66L176 92')}${A('M114 134L176 108')}
      <ellipse cx="236" cy="100" rx="56" ry="44" style="fill:${C.pink}"/>${T(236, 96, 'のう', 'tx-b')}${T(236, 120, 'いちごあじ！', 'tx-s')}
      ${cap('のうが ふたつを あわせる')}`,
  };
  F['npt-sensor'] = {
    alt: 'においの センサーは、はなの いちばん うえの てんじょうに ある',
    svg: `${head()}${smells([[150, 62], [166, 56], [176, 62]], 3)}${A('M200 30L172 54')}${T(250, 24, 'においの センサー', 'tx-s')}
      ${cap('センサーは はなの てんじょう')}`,
  };
  F['npt-path'] = {
    alt: 'かむと、くちの なかの においが のどの おくを とおって、はなの おくへ のぼる',
    svg: `${head()}<circle cx="110" cy="114" r="8" style="fill:${C.red}"/>${smells([[124, 112], [150, 108], [184, 100], [194, 84], [184, 68], [166, 60]], 3)}
      ${airA('M120 116Q180 110 192 92Q194 72 166 62')}
      ${T(66, 160, 'くち', 'tx-s')}
      ${cap('においは のどから はなへ のぼる')}`,
  };
  F['npt-pinch'] = {
    alt: 'はなを つまむと くうきが ながれないので、においが センサーまで とどかない',
    svg: `${head({ pinch: true })}<circle cx="110" cy="114" r="8" style="fill:${C.red}"/>${smells([[124, 112], [140, 110], [152, 108]], 3)}
      ${ng(186, 84, 12)}
      ${cap('つまむと においが とどかない')}`,
  };
  F['npt-release'] = {
    alt: 'てを はなすと くうきが また ながれて、においが とどく',
    svg: `${head()}<circle cx="110" cy="114" r="8" style="fill:${C.red}"/>${smells([[150, 108], [190, 92], [176, 64], [160, 60]], 3)}
      ${airA('M120 116Q180 110 192 92Q194 72 166 62Q120 60 70 72')}${ok(166, 58, 14)}
      ${cap('はなすと においが とどく')}`,
  };
  F['npt-exhale'] = {
    alt: 'いきを はく ながれが、くちの おくの においを ひろって はなへ はこぶ。すう ときは よこを とおりすぎる',
    svg: `<g transform="translate(-10 0)">${head()}</g>${smells([[182, 110], [188, 116], [178, 118]], 3)}
      ${A('M186 160V110Q186 80 160 66')}${T(268, 120, 'はく いき', 'tx-s')}${T(268, 140, 'においを はこぶ', 'tx-s')}
      ${cap('はく いきが においを はこぶ')}`,
  };
  F['npt-cold'] = {
    alt: 'かぜで はなが つまると、においが とどかず、たべものの あじが うすく かんじる',
    svg: `${face(120, 90, 2.4, { mouth: 'flat' })}${drop(112, 118, 1.4, C.waterL)}
      <ellipse cx="230" cy="120" rx="40" ry="14" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><circle cx="230" cy="110" r="14" style="fill:${C.orange}"/>
      ${T(230, 70, 'あじが うすい…', 'tx')}
      ${cap('かぜで はなが つまると あじが うすい')}`,
  };
  F['npt-look'] = {
    alt: 'めを つぶって はなを つまみ、2つの ジュースを のみくらべる。てを はなして たしかめる',
    svg: `${kid(100, 60, 1.2, { eyes: 'closed' })}<circle cx="100" cy="68" r="7" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <rect x="180" y="90" width="34" height="50" rx="6" style="fill:${C.orange};opacity:.85"/><rect x="230" y="90" width="34" height="50" rx="6" style="fill:#8f83bf;opacity:.85"/>
      ${T(197, 80, '1', 'tx-b')}${T(247, 80, '2', 'tx-b')}
      ${cap('つまんで のんで、はなして たしかめる')}`,
  };
  // ---------- クマの とうみん（bhb-） ----------
  const BEAR = '#5b4636';
  // まるまって ねる クマ（よこむき）
  const bearSleep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="34" style="fill:${BEAR}"/><circle cx="-48" cy="6" r="22" style="fill:${BEAR}"/>
    <circle cx="-58" cy="-12" r="7" style="fill:${BEAR}"/><circle cx="-40" cy="-16" r="7" style="fill:${BEAR}"/>
    <ellipse cx="-64" cy="12" rx="9" ry="7" style="fill:#c8a27a"/><circle cx="-70" cy="10" r="2.5" style="fill:#222"/>
    <path d="M-54 2q4 3 8 0" style="stroke:#f0e2b0;stroke-width:2;fill:none"/>
    <path d="M-40 18q6 8 14 6" style="stroke:#f0e2b0;stroke-width:4;fill:none"/></g>`;
  const den = `<path d="M10 180Q40 40 160 40Q280 40 310 180Z" style="fill:#c8b08a"/><path d="M60 180Q80 90 160 90Q240 90 260 180Z" style="fill:#7a5c3e"/>`;
  const zz = (x, y) => T(x, y, 'Z z z', 'tx');

  F['bear-hibernation'] = {
    alt: 'あなの なかで まるまって ねむる クマ。ふゆの あいだ トイレに いかない',
    svg: `${den}${bearSleep(170, 150, 0.9)}${zz(250, 70)}
      ${cap('とうみんちゅうは トイレに いかない？')}`,
  };
  F['bhb-den'] = {
    alt: 'なんかげつも、たべない・のまない・おしっこも うんちも しない',
    svg: `${bearSleep(100, 110, 0.9)}
      <g transform="translate(200 50)">${T(40, 0, 'ごはん', 'tx-s')}${ng(90, -4, 10)}${T(40, 34, 'おみず', 'tx-s')}${ng(90, 30, 10)}${T(40, 68, 'おしっこ', 'tx-s')}${ng(90, 64, 10)}${T(40, 102, 'うんち', 'tx-s')}${ng(90, 98, 10)}</g>
      ${cap('なんかげつも ぜんぶ なし')}`,
  };
  F['bhb-recycle'] = {
    alt: 'おしっこの もとの にょうそを、からだの なかで たんぱくしつに つくりかえて つかいなおす',
    svg: `<circle cx="160" cy="96" r="62" style="fill:none;stroke:${C.green};stroke-width:5;stroke-dasharray:14 8"/>
      ${chip(110, 70, 'にょうそ', C.pale, 32)}${chip(214, 124, 'たんぱくしつ', '#d6ecd9', 38)}
      ${A('M140 52Q200 40 222 84')}${A('M182 140Q120 152 100 104')}
      ${T(160, 100, 'つかいなおす', 'tx-s')}
      ${cap('おしっこの もとを つくりかえる')}`,
  };
  F['bhb-water'] = {
    alt: 'みずを のまないのに、からだの みずの でいりは ほぼ つりあって いた。じんぞうへ はいる おしっこは 95パーセント へった',
    svg: `${bearSleep(90, 110, 0.75)}
      ${bar(226, 60, 80, 22, C.water, 'ふだん', '')}${bar(226, 100, 4, 22, C.water, 'とうみん', 'のこり 5%')}
      ${T(250, 46, 'じんぞうへ はいる おしっこ', 'tx-s')}
      ${cap('やく 100にち、みずの でいりが つりあう')}`,
  };
  F['bhb-heart'] = {
    alt: 'たいおんは 30〜36ど くらいで あったかい まま。しんぞうは 1ぷんに 55かいから 9かい ほどまで ゆっくりに なる',
    svg: `<path d="M80 70c-20 -28 -60 -8 -40 22l40 36l40 -36c20 -30 -20 -50 -40 -22z" style="fill:${C.red}"/>
      ${T(150, 44, 'ふだん 55かい', 'tx-s', 'start')}${bar(150, 52, 150, 20, C.red, '', '')}${T(150, 96, 'とうみん 9かい', 'tx-s', 'start')}${bar(150, 104, 25, 20, C.red, '', '')}
      ${T(80, 160, 'たいおん 30〜36ど', 'tx-s')}
      ${cap('しんぞうは ゆっくり、からだは あったか')}`,
  };
  F['bhb-fat'] = {
    alt: 'いきは 1ぷんに 1かい ほど。からだの あぶらを つかって、はるまでに たいじゅうの 3ぶんの1 ほどが へる',
    svg: `${bearSleep(100, 100, 1)}${A('M180 100H220')}${bearSleep(260, 106, 0.7)}
      ${T(100, 40, 'あき', 'tx')}${T(260, 40, 'はる', 'tx')}${T(260, 150, '3ぶんの1 へる', 'tx-s')}
      ${cap('あぶらを つかって やせる')}`,
  };
  F['bhb-muscle'] = {
    alt: 'ひとは なんかげつも ねたきりだと きんにくが やせるが、とうみんする クマは きんにくや ほねを たもつ',
    svg: `<g transform="translate(20 0)"><rect x="20" y="70" width="110" height="40" rx="10" style="fill:${C.grayL}"/>${face(46, 80, 0.9, { eyes: 'closed' })}${T(75, 140, 'ひと：やせる', 'tx-s')}</g>
      ${bearSleep(240, 96, 0.75)}${T(240, 140, 'クマ：たもつ', 'tx-s')}
      ${cap('ねて いても きんにくが へらない')}`,
  };
  F['bhb-cub'] = {
    alt: 'ツキノワグマの おかあさんは、とうみんちゅうの あなの なかで あかちゃんを うむ',
    svg: `${den}${bearSleep(170, 150, 0.9)}<g transform="translate(238 150) scale(.42)"><ellipse rx="40" ry="26" style="fill:#a07850"/><circle cx="34" cy="-4" r="20" style="fill:#a07850"/><circle cx="30" cy="-24" r="7" style="fill:#a07850"/></g>
      ${T(280, 100, 'あかちゃん', 'tx-s')}${A('M276 108L250 152')}
      ${cap('あなの なかで あかちゃんを うむ')}`,
  };
  F['bhb-look'] = {
    alt: 'どうぶつえんの クマの あんないの いたを みる。やせいの クマには ちかづかない',
    svg: `${kid(70, 70, 1.1)}<rect x="130" y="50" width="150" height="90" rx="8" style="fill:#fff;stroke:${C.brown};stroke-width:3"/>
      ${T(205, 80, 'クマ', 'tx')}${T(205, 104, 'ふゆは どこに いる？', 'tx-s')}<path d="M205 140V176" style="stroke:${C.brown};stroke-width:6"/>
      ${cap('あんないの いたで たしかめる')}`,
  };
  // ---------- カラスと かお（crf-） ----------
  const crow = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
    <ellipse cx="0" cy="0" rx="26" ry="16" style="fill:#2b2b33"/><circle cx="22" cy="-14" r="12" style="fill:#2b2b33"/>
    <path d="M32 -16l16 4l-16 4z" style="fill:#3a3a42"/><circle cx="25" cy="-17" r="2.4" style="fill:#fff"/>
    <path d="M-24 -2l-20 8l20 4z" style="fill:#2b2b33"/><path d="M-4 14v14M6 14v14" style="stroke:#3a3a42;stroke-width:3"/>
    ${o.open ? '<path d="M32 -12l14 8l-14 -2z" style="fill:#c9634e"/>' : ''}</g>`;
  // げんしじんの おめん（こわい）と べつの おめん
  const mask = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})">
    <ellipse rx="22" ry="27" style="fill:${o.kind === 'calm' ? '#e8d6c2' : '#c79a6b'};stroke:#5b4636;stroke-width:2"/>
    ${o.kind === 'calm' ? '<circle cx="-8" cy="-4" r="3" style="fill:#333"/><circle cx="8" cy="-4" r="3" style="fill:#333"/><path d="M-7 12h14" style="stroke:#333;stroke-width:2"/>'
      : '<path d="M-14 -12l10 4M14 -12l-10 4" style="stroke:#333;stroke-width:3"/><circle cx="-8" cy="-2" r="3" style="fill:#333"/><circle cx="8" cy="-2" r="3" style="fill:#333"/><path d="M-10 14q10 -8 20 0" style="stroke:#333;stroke-width:2.5;fill:none"/><path d="M-22 -14q22 -26 44 0" style="fill:#5b4636"/>'}</g>`;
  const masked = (x, y, s = 1, o = {}) => `${adult(x, y, s, { mouth: 'flat' })}${mask(x, y + 2 * s, s * 0.9, o)}`;
  const angry = (x, y) => T(x, y, 'ガアガア', 'tx-b');

  F['bird-crow-faces'] = {
    alt: 'カラスが ひとの かおを じっと みて いる。ひとの かおを おぼえて いるの？',
    svg: `${crow(90, 110, 1.6)}${face(240, 90, 2.4)}${A('M150 84Q190 70 206 84')}
      ${cap('カラスは かおを おぼえて いる？')}`,
  };
  F['crf-trap'] = {
    alt: 'こわい おめんを かぶった ひとが、カラスを つかまえて あしに めじるしの わを つけた',
    svg: `${masked(100, 50, 1.2)}${crow(220, 120, 1.3)}<rect x="206" y="138" width="10" height="5" rx="2" style="fill:${C.yellow}"/>
      ${T(250, 60, '7わ', 'tx-b')}
      ${cap('おめんを かぶって つかまえた')}`,
  };
  F['crf-scold'] = {
    alt: 'こわい おめんの ひとには カラスが ガアガア おこり、べつの おめんの ひとには ほとんど おこらない',
    svg: `${masked(80, 60, 1)}${crow(150, 40, 0.8, { open: true, flip: true })}${angry(150, 20 + 0)}
      ${masked(240, 60, 1, { kind: 'calm' })}${T(240, 30, '…', 'tx-b')}
      ${cap('こわい おめんの ひとだけ おこる')}`,
  };
  F['crf-upside'] = {
    alt: 'おめんを ぼうしで かくしても、さかさまに かぶっても、カラスは みぬいて おこった',
    svg: `${adult(100, 60, 1, { mouth: 'flat' })}${mask(100, 62, 0.9, { rot: 180 })}${crow(220, 70, 1.2, { open: true, flip: true })}${T(220, 30, 'ガアガア', 'tx')}
      ${T(160, 130, 'さかさま', 'tx-s')}
      ${cap('さかさに しても みぬく')}`,
  };
  F['crf-learn'] = {
    alt: 'おやが おめんに おこるのを みた ひなも、おなじ おめんに おこるように なった',
    svg: `${crow(80, 90, 1.2, { open: true })}${crow(130, 120, 0.7)}${A('M150 110Q180 90 200 100')}
      ${crow(250, 110, 0.9, { open: true })}${mask(290, 60, 0.8)}
      ${T(80, 50, 'おや', 'tx-s')}${T(130, 160, 'ひな', 'tx-s')}${T(250, 160, 'おおきく なって', 'tx-s')}
      ${cap('おやを みて おぼえる')}`,
  };
  F['crf-years'] = {
    alt: 'おめんへの さわぎは 2006ねんに はじまり、2013ねんごろに いちばん おおく、2023ねんには いなく なった',
    svg: `<path d="M40 150Q120 140 160 60Q200 40 240 110Q260 150 290 150" style="fill:none;stroke:${C.red};stroke-width:4"/>
      ${L('M30 150H300')}${T(40, 170, '2006', 'tx-s')}${T(160, 170, '2013', 'tx-s')}${T(290, 170, '2023', 'tx-s')}
      ${T(160, 48, 'いちばん おおい', 'tx-s')}
      ${cap('やく 17ねん つづいた')}`,
  };
  F['crf-brain'] = {
    alt: 'こわい おめんを みた カラスの のうでは、「こわい」を おぼえる ばしょに にた ところが はたらいた',
    svg: `${mask(70, 90, 1.4)}${A('M110 90H150')}
      <ellipse cx="230" cy="96" rx="64" ry="46" style="fill:${C.pink}"/><circle cx="246" cy="110" r="14" style="fill:${C.red}"/>
      ${T(230, 70, 'カラスの のう', 'tx-s')}${T(220, 160, '「こわい」の ばしょ', 'tx-s')}
      ${cap('のうで「こわい」が はたらく')}`,
  };
  F['crf-friend'] = {
    alt: 'えさを くれた やさしい おめんの ひとは、だいじな なかまの ように みて いたらしい',
    svg: `${masked(100, 50, 1.1, { kind: 'calm' })}<circle cx="150" cy="120" r="8" style="fill:${C.orange}"/>${crow(230, 120, 1.2)}
      <path d="M232 70c-6 -8 -18 -2 -12 6l12 10l12 -10c6 -8 -6 -14 -12 -6z" style="fill:${C.pink}"/>
      ${cap('えさを くれた ひとは なかま')}`,
  };
  F['crf-look'] = {
    alt: 'カラスを とおくから ながめる。えさを あげたり、ちかづいたり しない',
    svg: `${kid(70, 70, 1.1)}${L('M110 100H200', 'thin')}${T(155, 90, 'とおくから', 'tx-s')}${crow(250, 130, 1.1)}
      <rect x="220" y="150" width="70" height="20" rx="4" style="fill:${C.gray}"/>
      ${cap('とおくから ながめよう')}`,
  };
  // ---------- ミミズと あめ（ewr-） ----------
  const WORM = '#c98a86';
  const worm = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})"><path d="M-40 0q10 -12 20 0t20 0t20 0t20 0" style="fill:none;stroke:${WORM};stroke-width:9;stroke-linecap:round"/><path d="M-6 -4v8M0 -4v8" style="stroke:#a5615c;stroke-width:2"/></g>`;
  const soil = (y = 120) => `<rect x="0" y="${y}" width="320" height="${172 - y}" style="fill:#a07850"/>${[30, 90, 150, 210, 270].map((x, i) => dot(x, y + 14 + (i % 2) * 12, 3, '#7a5c3e')).join('')}`;
  const rain = (xs, y0 = 20) => xs.map((x, i) => drop(x, y0 + (i % 3) * 16, 0.9)).join('');
  const roadY = 130;
  const road = `<rect x="0" y="${roadY}" width="320" height="42" style="fill:#b9bfc2"/>`;

  F['earthworm-rain'] = {
    alt: 'あめあがりの みちに、ミミズが でて きて いる',
    svg: `${road}${rain([40, 90, 140, 200, 260, 300])}${worm(110, 146, 1)}${worm(220, 156, 0.9, { flip: true })}
      ${cap('どうして みちに でて くるの？')}`,
  };
  F['ewr-skin'] = {
    alt: 'ミミズには はいが なく、しめった からだの かわから さんそを とりこむ',
    svg: `${worm(160, 100, 2.4)}${[100, 150, 200].map(x => A(`M${x} 50V82`)).join('')}${T(160, 40, 'さんそ', 'tx')}
      ${cap('からだの かわで いきを する')}`,
  };
  F['ewr-water'] = {
    alt: 'ミミズを みずに いれた ままでも なんにちも いきて いた。みずびたしの つちで 31〜50しゅうかん いきた しゅるいも ある',
    svg: `<rect x="70" y="50" width="180" height="110" rx="8" style="fill:${C.waterL};stroke:${C.water};stroke-width:3"/>${worm(160, 110, 1.2)}
      ${T(160, 40, 'みずの なかでも なんにちも', 'tx-s')}
      ${cap('おぼれるから では ない')}`,
  };
  F['ewr-move'] = {
    alt: 'つちの なかを ほるより、ぬれた じめんの うえを はう ほうが はやく とおくへ いける',
    svg: `${soil(110)}${worm(60, 140, 0.7)}${A('M90 140H110')}${T(70, 100, 'ゆっくり', 'tx-s')}
      ${rain([140, 200, 260], 20)}${worm(170, 100, 0.8)}${A('M210 100H290')}${T(240, 86, 'すいすい', 'tx-s')}
      ${cap('ぬれた じめんは はやい')}`,
  };
  F['ewr-mole'] = {
    alt: 'あまつぶの ゆれを、ミミズを たべる モグラの ゆれと まちがえる？ じっけんでは たしかめられて いない',
    svg: `${soil(90)}${rain([60, 110, 160], 20)}<g transform="translate(240 146)"><ellipse rx="34" ry="18" style="fill:#4a4a52"/><path d="M30 -2l14 4l-14 4z" style="fill:${C.pink}"/></g>
      ${worm(130, 122, 0.8)}${T(240, 124, 'モグラ？', 'tx-s')}${T(110, 76, '？', 'tx-b')}
      ${cap('あめを モグラと まちがえる？')}`,
  };
  F['ewr-grunt'] = {
    alt: 'くいを うって こすり、じめんを ゆらすと ミミズが でて くる。モグラの ゆれでは でて きたが、つよい あめでは ほとんど でなかった',
    svg: `${soil(110)}<rect x="66" y="60" width="12" height="80" style="fill:${C.brown}"/><rect x="30" y="64" width="90" height="8" rx="3" style="fill:${C.gray}" transform="rotate(-12 75 68)"/>
      ${worm(150, 104, 0.6)}${worm(110, 104, 0.6, { flip: true })}
      <g transform="translate(240 0)">${rain([-20, 10, 40], 30)}${ng(10, 140, 14)}</g>
      ${T(90, 40, 'ゆらす', 'tx-s')}${T(250, 96, 'つよい あめ', 'tx-s')}
      ${cap('モグラの ゆれでは でて くる')}`,
  };
  F['ewr-oxygen'] = {
    alt: 'よるに さんそを たくさん つかう しゅるいの ミミズほど、あめの ひに でて きた',
    svg: `${soil(120)}${worm(90, 100, 1)}${T(90, 40, 'さんそ たくさん', 'tx-s')}${T(90, 60, '→ でて くる', 'tx-s')}
      ${worm(230, 146, 1)}${T(230, 92, 'さんそ すこし', 'tx-s')}${T(230, 112, '→ でて こない', 'tx-s')}
      ${cap('さんそを たくさん つかう ほうが でる')}`,
  };
  F['ewr-after'] = {
    alt: 'でて きた ミミズは、とりに たべられたり みちで うごけなく なったり するが、おおくは また つちに もどる',
    svg: `${road}<rect x="220" y="${roadY}" width="100" height="42" style="fill:#a07850"/>${worm(130, 150, 0.9)}${A('M180 150H230')}
      <g transform="translate(70 100)"><ellipse rx="20" ry="13" style="fill:#8a7a6a"/><circle cx="18" cy="-10" r="9" style="fill:#8a7a6a"/><path d="M26 -10l10 3l-10 3z" style="fill:${C.orange}"/></g>
      ${cap('おおくは つちに もどる')}`,
  };
  F['ewr-look'] = {
    alt: 'あめあがりの あさ、みちの ミミズが どっちへ むかって いるか みる。さわったら てを あらう',
    svg: `${road}${kid(60, 50, 1.1)}${worm(170, 150, 0.9)}${A('M210 150H250')}${T(250, 120, 'どっちへ？', 'tx')}
      ${cap('どっちへ むかって いるかな')}`,
  };
  // ---------- トンボの め（dfe-） ----------
  const EYE = '#4f8f9c', DBODY = '#6a98bd';
  // うえから みた トンボ
  const dfly = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})">
    ${['M0 -4L-70 -20L-72 -8Z', 'M0 -4L70 -20L72 -8Z', 'M0 6L-64 8L-62 18Z', 'M0 6L64 8L62 18Z'].map(d => `<path d="${d}" style="fill:#e8f2f5;stroke:#9aa5a9;stroke-width:1"/>`).join('')}
    <rect x="-4" y="-2" width="8" height="70" rx="4" style="fill:${DBODY}"/><ellipse cx="0" cy="0" rx="8" ry="12" style="fill:${DBODY}"/>
    <circle cx="-9" cy="-16" r="10" style="fill:${EYE}"/><circle cx="9" cy="-16" r="10" style="fill:${EYE}"/></g>`;
  // よこから みた あたま（おおきな め）
  const dhead = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="36" style="fill:${EYE}"/><ellipse cx="30" cy="22" rx="14" ry="10" style="fill:${C.pale}"/>
    ${[[-14, -12], [0, -16], [14, -10], [-18, 4], [-2, 2], [14, 6], [-10, 18], [6, 18]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" style="fill:none;stroke:#3d6f79;stroke-width:1"/>`).join('')}</g>`;

  F['dragonfly-eyes'] = {
    alt: 'トンボの あたまは、ほとんどが おおきな 2つの めで できて いる',
    svg: `${dfly(160, 80, 1.3)}${A('M240 40L190 54')}${T(260, 34, 'おおきな め', 'tx')}
      ${cap('どうして めが おおきいの？')}`,
  };
  F['dfe-compound'] = {
    alt: 'おおきな めは、ちいさな レンズの めが たくさん あつまった ふくがん。やく 2まん8せんこの しゅるいも ある',
    svg: `${dhead(90, 96, 1.5)}${A('M150 96H180')}
      <g transform="translate(250 96)">${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = i * Math.PI / 3; const r = i ? 22 : 0; return `<path transform="translate(${r * Math.cos(a)} ${r * Math.sin(a)})" d="M0 -12L10.4 -6V6L0 12L-10.4 6V-6Z" style="fill:${C.waterL};stroke:#3d6f79;stroke-width:1.5"/>`; }).join('')}</g>
      ${T(250, 150, 'やく 2まん8せんこ', 'tx-s')}
      ${cap('ちいさな めの あつまり')}`,
  };
  F['dfe-view'] = {
    alt: 'まうしろ いがい、ほぼ ぐるりと みえる',
    svg: `<path d="M160 90L140 167A80 80 0 1 1 180 167Z" style="fill:${C.yellow};opacity:.35"/>${dfly(160, 84, 0.6)}
      ${A('M240 160L176 160')}${T(270, 150, 'ここだけ', 'tx-s')}${T(270, 166, 'みえない', 'tx-s')}
      ${cap('まうしろ いがい ぐるりと みえる')}`,
  };
  F['dfe-five'] = {
    alt: 'トンボの めは 5つ。おおきな ふくがんが 2つと、ちいさな たんがんが 3つ',
    svg: `<circle cx="110" cy="90" r="46" style="fill:${EYE}"/><circle cx="210" cy="90" r="46" style="fill:${EYE}"/>
      ${[[150, 70], [170, 70], [160, 54]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" style="fill:${C.pale};stroke:#5b4636;stroke-width:1.5"/>`).join('')}
      ${A('M240 30L172 50')}${T(270, 24, 'たんがん 3つ', 'tx-s')}${T(110, 160, 'ふくがん', 'tx-s')}${T(210, 160, 'ふくがん', 'tx-s')}
      ${cap('めは ぜんぶで 5つ')}`,
  };
  F['dfe-opsin'] = {
    alt: 'いろを かんじる もとの いでんしは、ひとは 3つ、トンボは 11〜30',
    svg: `${face(70, 70, 1.6)}${[0, 1, 2].map(i => `<rect x="${50 + i * 16}" y="110" width="12" height="30" rx="3" style="fill:${[C.red, C.green, C.blue][i]}"/>`).join('')}${T(70, 160, 'ひと 3つ', 'tx-s')}
      ${dhead(230, 60, 0.7)}${Array.from({ length: 20 }, (_, i) => `<rect x="${172 + (i % 10) * 12}" y="${104 + Math.floor(i / 10) * 22}" width="9" height="18" rx="2" style="fill:${[C.purple, C.blue, C.green, C.yellow, C.orange, C.red][i % 6]}"/>`).join('')}
      ${T(230, 160, 'トンボ 11〜30', 'tx-s')}
      ${cap('いろの センサーの いでんしが おおい')}`,
  };
  F['dfe-updown'] = {
    alt: 'めの うえはんぶんは そらを みる いろ、したはんぶんは じめんの ものを みる いろの センサーが おおい',
    svg: `${sun(60, 40, 14)}<rect x="0" y="150" width="320" height="22" style="fill:#7fae7a"/>
      <path d="M200 100A50 50 0 0 1 300 100Z" style="fill:${C.purple}"/><path d="M200 100A50 50 0 0 0 300 100Z" style="fill:${C.green}"/>
      ${T(130, 74, 'そらを みる', 'tx-s')}${T(130, 136, 'じめんを みる', 'tx-s')}${A('M170 72L214 82')}${A('M176 132L216 118')}
      ${cap('うえと したで みる いろが ちがう')}`,
  };
  F['dfe-catch'] = {
    alt: 'とびながら むしを つかまえる。なんと やく 95パーセント せいこう',
    svg: `${dfly(110, 110, 0.9, { rot: 50 })}${A('M150 80Q190 50 220 60')}<circle cx="240" cy="60" r="6" style="fill:#333"/><path d="M236 54l-6 -6M244 54l6 -6" style="stroke:#333;stroke-width:1.5"/>
      ${T(240, 110, '100かいで やく 95かい', 'tx-s')}
      ${cap('とびながら ほとんど つかまえる')}`,
  };
  F['dfe-predict'] = {
    alt: 'からだの むきが かわっても、あたまを まわして えものを めの まんなかに おき、えものの うごきを さきよみ する',
    svg: `<path d="M40 160Q140 150 200 90" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 5"/>${dfly(90, 150, 0.6, { rot: 60 })}
      <path d="M60 30Q160 40 260 60" style="fill:none;stroke:#333;stroke-width:1.5;stroke-dasharray:3 4"/><circle cx="260" cy="60" r="6" style="fill:#333"/>
      <circle cx="210" cy="56" r="8" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(210, 30 + 10, 'ここで あう', 'tx-s')}
      ${T(90, 106, 'したから', 'tx-s')}
      ${cap('さきよみ して したから ちかづく')}`,
  };
  F['dfe-look'] = {
    alt: 'とまって いる トンボの あたまを、よこから そっと みる。さわらない',
    svg: `${kid(70, 60, 1.1)}<path d="M150 120H300" style="stroke:${C.brown};stroke-width:5"/>
      <g transform="translate(220 104)"><rect x="-70" y="-3" width="70" height="7" rx="3" style="fill:${DBODY}"/><circle cx="8" cy="-2" r="12" style="fill:${EYE}"/><path d="M-10 -4L-40 -26L-30 -4Z" style="fill:#e8f2f5;stroke:#9aa5a9"/></g>
      ${T(240, 70, 'めは どれくらい？', 'tx-s')}
      ${cap('よこから そっと みよう')}`,
  };
  // ---------- あめの におい（rsm-） ----------
  const ground = (y = 140) => `<rect x="0" y="${y}" width="320" height="${172 - y}" style="fill:#a07850"/>`;
  const germ = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0q7 -8 14 0t14 0" style="fill:none;stroke:${C.green};stroke-width:4;stroke-linecap:round"/><path d="M0 0q4 8 10 10" style="fill:none;stroke:${C.green};stroke-width:3;stroke-linecap:round"/></g>`;

  F['rain-smell'] = {
    alt: 'あめが ふりはじめると、つちっぽい「あめの におい」が する',
    svg: `${ground(130)}${[60, 120, 180, 240].map((x, i) => drop(x, 50 + (i % 2) * 20, 1.1)).join('')}${smells([[90, 120], [150, 112], [210, 118], [100, 100], [170, 96]], 3.5)}
      ${kid(280, 48, 0.9)}
      ${cap('あめの においの ひみつ')}`,
  };
  F['rsm-geosmin'] = {
    alt: 'つちの なかの さいきん（ほうせんきん）が、ゲオスミンと いう においの もとを つくる',
    svg: `${ground(70)}${germ(90, 110, 1.4)}${germ(160, 130, 1.2)}${germ(230, 104, 1.3)}${smells([[110, 92], [180, 112], [250, 88], [200, 84]], 3.5)}
      ${T(160, 50, 'ゲオスミン', 'tx')}
      ${cap('においの もとは つちの さいきん')}`,
  };
  F['rsm-oil'] = {
    alt: 'かわいた あつい ひが つづくと、いしや つちに きいろっぽい あぶらが しみこんで たまる',
    svg: `${sun(60, 40, 16)}${ground(120)}<ellipse cx="200" cy="120" rx="60" ry="26" style="fill:#b9b0a4"/>
      ${[170, 195, 222].map(x => `<ellipse cx="${x}" cy="${118 + (x % 3) * 2}" rx="8" ry="5" style="fill:${C.yellow};opacity:.8"/>`).join('')}
      ${T(200, 76, 'きいろっぽい あぶら', 'tx-s')}
      ${cap('いしや つちに あぶらが たまる')}`,
  };
  F['rsm-bubbles'] = {
    alt: 'あまつぶが じめんに あたると、ちいさな あわが とじこめられて のぼり、はじけて においの つぶが くうきへ とびだす',
    svg: `${ground(140)}<path d="M80 140A60 34 0 0 1 240 140Z" style="fill:${C.waterL};stroke:${C.water};stroke-width:2"/>
      ${[[130, 132, 5], [160, 122, 6], [190, 130, 5], [150, 112, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#fff;stroke:${C.water}"/>`).join('')}
      ${smells([[140, 80], [160, 66], [180, 78], [150, 50], [175, 40]], 3)}${A('M160 104V84')}
      ${T(260, 70, 'パチン', 'tx-b')}
      ${cap('あわが はじけて においが とぶ')}`,
  };
  F['rsm-light'] = {
    alt: 'よわい あめの ほうが においの つぶが たくさん とぶ。つよい あめは はやすぎて あわが できない',
    svg: `<g transform="translate(0 0)">${ground(140)}</g>${drop(80, 60, 1)}${drop(110, 80, 1)}${smells([[70, 110], [90, 100], [110, 116], [100, 90], [80, 124]], 3)}${T(90, 40, 'よわい あめ', 'tx-s')}
      ${[220, 240, 260].map(x => `<path d="M${x} 40L${x - 6} 110" style="stroke:${C.water};stroke-width:4"/>`).join('')}${smells([[236, 124]], 3)}${T(240, 30, 'つよい あめ', 'tx-s')}
      ${cap('よわい あめの ほうが におう')}`,
  };
  F['rsm-nose'] = {
    alt: 'ひとの はなは、くうきの つぶ 1ちょうこに すうこ まじる だけの ゲオスミンにも きづく',
    svg: `${face(80, 96, 2.2)}${Array.from({ length: 40 }, (_, i) => `<circle cx="${150 + (i % 8) * 20}" cy="${50 + Math.floor(i / 8) * 22}" r="4" style="fill:${C.waterL}"/>`).join('')}${dot(230, 94, 5, SMELL)}
      ${T(230, 170, 'ほんの すこしでも わかる', 'tx-s')}
      ${cap('はなは とても びんかん')}`,
  };
  F['rsm-name'] = {
    alt: 'ペトリコールは、ギリシャごの ペトラ（いし）と イーコール（かみさまの ち）を あわせた ことば',
    svg: `<ellipse cx="80" cy="110" rx="50" ry="30" style="fill:#b9b0a4"/>${T(80, 60, 'ペトラ＝いし', 'tx-s')}
      ${T(160, 116, '＋', 'tx-b')}${drop(240, 110, 3, C.red)}${T(240, 60, 'イーコール＝かみさまの ち', 'tx-s')}
      ${T(160, 168, 'ペトリコール（1964ねん）', 'tx')}
      ${cap('なまえは「いしの ち」')}`,
  };
  F['rsm-perfume'] = {
    alt: 'インドでは、あめの においを うつした「つちの こうすい」が つくられて いた',
    svg: `<path d="M140 70h40v20q30 10 30 50q0 30 -50 30t-50 -30q0 -40 30 -50z" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/>${smells([[150, 50], [170, 40], [190, 52]], 3.5)}
      ${T(160, 140, 'つちの こうすい', 'tx-s')}
      ${cap('あめの においの こうすい')}`,
  };
  F['rsm-springtail'] = {
    alt: 'ゲオスミンの においに トビムシが よって きて、さいきんを たべ、ほうしを ほかの ばしょへ はこぶ',
    svg: `${ground(120)}${germ(80, 140, 1.3)}${smells([[100, 110], [120, 96], [140, 104]], 3)}
      <g transform="translate(200 104)"><ellipse rx="22" ry="9" style="fill:#8f83bf"/><path d="M-16 6l-6 8M0 8v8M14 6l6 8M20 -4l12 -10" style="stroke:#5b4f8f;stroke-width:2"/></g>
      ${A('M180 100Q130 90 104 120')}${T(200, 70, 'トビムシ', 'tx-s')}${A('M230 110Q260 90 290 110')}${dot(292, 112, 3, C.green)}${T(252, 160, 'ほうしを はこぶ', 'tx-s')}
      ${cap('においで むしを よぶ')}`,
  };
  F['rsm-look'] = {
    alt: 'はれが つづいた あと、あめが ふりはじめたら まどを すこし あけて においを かぐ。つちの ちかくと アスファルトの ちかくで くらべる',
    svg: `<rect x="40" y="30" width="140" height="110" rx="6" style="fill:${C.waterL};stroke:${C.brown};stroke-width:5"/><path d="M110 30V140" style="stroke:${C.brown};stroke-width:4"/>
      ${kid(80, 76, 0.8)}${[220, 260, 290].map((x, i) => drop(x, 40 + i * 20, 1)).join('')}${smells([[200, 90], [190, 70]], 3)}
      ${cap('まどの そばで クンクン')}`,
  };
  // ---------- つめたい コップの みず（cgd-） ----------
  const cup = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -50L-24 40H24L30 -50Z" style="fill:${C.waterL};opacity:.55;stroke:${C.gray};stroke-width:2"/>
    ${o.juice ? `<path d="M-28 -30L-24 40H24L28 -30Z" style="fill:${o.juice};opacity:.85"/>` : ''}
    ${o.ice ? '<rect x="-14" y="-26" width="14" height="14" rx="3" style="fill:#fff;opacity:.8"/><rect x="2" y="-18" width="14" height="14" rx="3" style="fill:#fff;opacity:.8"/>' : ''}
    ${o.wet ? [[-30, -20], [-27, 0], [-26, 22], [28, -30], [27, -6], [25, 18], [-29, -40], [29, 30]].slice(0, o.wet).map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3" ry="4.5" style="fill:${C.water}"/>`).join('') : ''}</g>`;
  const vapor = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:none;stroke:${C.water};stroke-width:1.5"/>`).join('');

  F['steam-cold-glass'] = {
    alt: 'つめたい ジュースの コップの そとがわに、みずてきが びっしょり つく',
    svg: `${cup(160, 100, 1.3, { juice: C.orange, ice: true, wet: 8 })}<rect x="80" y="154" width="160" height="8" rx="3" style="fill:${C.brown}"/>
      ${cap('そとの みずは どこから？')}`,
  };
  F['cgd-notleak'] = {
    alt: 'そとの みずは、なかから しみだしたのでは なく、まわりの くうきの なかの すいじょうきが みずに もどった もの',
    svg: `${cup(100, 100, 1.1, { juice: C.orange, wet: 6 })}${A('M70 100H40')}${T(60, 40, 'しみだす？', 'tx-s')}${ng(46, 60, 10)}
      ${vapor([[200, 60], [230, 90], [260, 70], [210, 120], [250, 130]])}${A('M200 100L140 100')}${T(240, 40, 'くうきの すいじょうき', 'tx-s')}
      ${cap('くうきの みずが もどった')}`,
  };
  F['cgd-table'] = {
    alt: 'くうき 1りっぽうメートルが ふくめる すいじょうきは、0どで 4.84グラム、10どで 9.40、20どで 17.2、30どで 30.4グラム',
    svg: `${[['0ど', 4.84], ['10ど', 9.4], ['20ど', 17.2], ['30ど', 30.4]].map(([t, v], i) => `${bar(90, 34 + i * 34, v * 6, 24, C.water, t, v + 'g')}`).join('')}
      ${cap('あたたかい くうきほど たくさん もてる')}`,
  };
  F['cgd-cool'] = {
    alt: 'つめたい コップの そばで ひやされた くうきは、すいじょうきを もちきれず、あまった ぶんが みずの つぶに なる',
    svg: `${cup(110, 100, 1.1, { juice: C.orange, ice: true, wet: 6 })}
      ${vapor([[210, 60], [250, 80], [230, 120], [270, 110]])}${A('M200 100L150 100')}${T(250, 40, 'あたたかい くうき', 'tx-s')}
      ${T(110, 170, 'ひえて みずに', 'tx-s')}
      ${cap('ひえると もちきれない')}`,
  };
  F['cgd-dewpoint'] = {
    alt: 'くうきを ひやして いくと、ある おんどで すいじょうきを もちきれなく なる。その おんどを ろてんと いう',
    svg: `<rect x="60" y="30" width="16" height="130" rx="8" style="fill:#fff;stroke:${C.gray};stroke-width:2"/><circle cx="68" cy="160" r="14" style="fill:${C.red}"/><rect x="64" y="96" width="8" height="64" style="fill:${C.red}"/>
      ${L('M80 96H130', 's-red')}${T(180, 100, 'ろてん', 'tx-b')}
      ${vapor([[220, 50], [250, 60]])}${A('M236 70V100')}${drop(236, 124, 1.4)}
      ${cap('ここまで ひえると みずに なる')}`,
  };
  F['cgd-humid'] = {
    alt: 'くうきが しめって いるほど、すこし ひえる だけで みずてきが つく。むしあつい ひは すぐ びっしょり',
    svg: `${cup(90, 100, 0.9, { juice: C.orange, wet: 2 })}${T(90, 160, 'かわいた ひ', 'tx-s')}${vapor([[50, 50], [130, 60]])}
      ${cup(230, 100, 0.9, { juice: C.orange, wet: 8 })}${T(230, 160, 'むしあつい ひ', 'tx-s')}${vapor([[180, 40], [200, 60], [270, 50], [290, 70], [180, 110], [280, 120]])}
      ${cap('むしあつい ひほど たくさん')}`,
  };
  F['cgd-glasses'] = {
    alt: 'れいぼうの へやから むしあつい そとへ でると、めがねが くもる。おなじ しくみ',
    svg: `${face(160, 96, 2.6)}<g style="fill:#eef1f2;opacity:.9;stroke:#333;stroke-width:2.5"><rect x="118" y="80" width="36" height="26" rx="8"/><rect x="166" y="80" width="36" height="26" rx="8"/></g><path d="M154 92h12" style="stroke:#333;stroke-width:2.5"/>
      ${T(250, 50, 'もわっ', 'tx-b')}
      ${cap('めがねが くもるのも おなじ')}`,
  };
  F['cgd-look'] = {
    alt: 'いろつきの ジュースの コップと からっぽの コップを ならべ、そとの みずを しろい ティッシュで ふいて いろを みる',
    svg: `${cup(90, 96, 1, { juice: C.purple, ice: true, wet: 6 })}${cup(190, 96, 1, { wet: 4 })}
      <rect x="240" y="110" width="60" height="44" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>${T(270, 100, 'いろは？', 'tx-s')}
      ${cap('そとの みずの いろを くらべよう')}`,
  };
})();
