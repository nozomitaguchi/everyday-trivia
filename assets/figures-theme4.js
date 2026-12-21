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
})();
