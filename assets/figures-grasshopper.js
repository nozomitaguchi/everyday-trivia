// バッタの絵（ghb- きほん、ghj- とぶ しくみ、ghe- みみ、ghs- そうへんい、ghh- れきし、ghw- ことば）。部品は figures-kit2.js。
// 色の約束：バッタ（こどくそう）＝みどり、ぐんせいそう＝ちゃいろ、コオロギ＝こげちゃ、ちから（ためる）＝だいだい、
// みみ（こまく）＝きいろの まる、レジリン＝むらさき、かたい から＝くろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, ng, ok, chip, bar, say, sun, drop, box, flow, star } = window.AHA_KIT2;
  const GREEN = '#6f9a3e', GREEND = '#4a6a26', BROWNH = '#a88352', BROWNHD = '#6e5232', CRK = '#4a3b30', GRASS = '#7fae5a', SOILC = '#b89a6a', RES = '#8f83bf', CUT = '#3d3328';
  // よこから みた バッタ（みぎむき）。o.col, o.dark, o.leg: 'fold'|'ext'|'cock', o.big（あたま おおきめ）, o.longWing
  const hop = (x, y, s = 1, o = {}) => {
    const col = o.col || GREEN, dk = o.dark || GREEND;
    const wingL = o.longWing ? -66 : -52;
    const legs = `<path d="M22 8L28 24M14 8L14 24" style="stroke:${dk};stroke-width:2.2;stroke-linecap:round"/>`;
    let hind;
    if (o.leg === 'ext') hind = `<path d="M2 4L-22 -12" style="stroke:${col};stroke-width:11;stroke-linecap:round"/><path d="M-22 -12L-58 24" style="stroke:${dk};stroke-width:3;stroke-linecap:round"/>`;
    else hind = `<path d="M2 4L-30 -10" style="stroke:${col};stroke-width:11;stroke-linecap:round"/><path d="M-30 -10L-6 14" style="stroke:${dk};stroke-width:3;stroke-linecap:round"/>`;
    const head = o.big ? 13 : 11;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-14" cy="2" rx="30" ry="9" style="fill:${col};stroke:${dk};stroke-width:1"/>
      <path d="M18 -6L${wingL} -2L${wingL + 8} 4L16 2Z" style="fill:${col};stroke:${dk};stroke-width:1.2" opacity="0.95"/>
      ${hind}${legs}
      <rect x="12" y="-10" width="18" height="18" rx="5" style="fill:${col};stroke:${dk};stroke-width:1"/>
      <ellipse cx="${30 + head * 0.5}" cy="-2" rx="${head}" ry="${head * 0.95}" style="fill:${col};stroke:${dk};stroke-width:1"/>
      <circle cx="${33 + head * 0.5}" cy="-5" r="3" class="coal"/>
      <path d="M${36 + head * 0.6} -10L${46 + head * 0.6} -22" style="stroke:${dk};stroke-width:1.8;stroke-linecap:round"/></g>`;
  };
  // コオロギ（みぎむき、ながい しょっかく）
  const cricket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-10" cy="2" rx="28" ry="11" style="fill:${CRK}"/><path d="M2 4L-26 -6" style="stroke:${CRK};stroke-width:10;stroke-linecap:round"/><path d="M-26 -6L-6 14" style="stroke:${CRK};stroke-width:3"/>
      <path d="M14 8L20 22M6 8L6 22" style="stroke:${CRK};stroke-width:2.2"/><circle cx="24" cy="-2" r="11" style="fill:${CRK}"/><circle cx="28" cy="-5" r="2.5" style="fill:#ffffff"/>
      <path d="M32 -8Q70 -40 120 -30M32 -6Q74 -26 118 -10" style="fill:none;stroke:${CRK};stroke-width:1.5"/><path d="M-38 0L-56 -4M-38 4L-56 8" style="stroke:${CRK};stroke-width:1.5"/></g>`;
  const grass = (x0, x1, y = 170) => Array.from({ length: Math.floor((x1 - x0) / 14) }, (_, i) => `<path d="M${x0 + i * 14} ${y}q${i % 2 ? 4 : -4} -18 ${i % 2 ? 2 : -2} -30" style="fill:none;stroke:${GRASS};stroke-width:3;stroke-linecap:round"/>`).join('');
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 26; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const ring = (x, y, r = 10, col = C.yellow) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${col};stroke-width:3"/>`;
  const egg = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="16" style="fill:#d9c08a;stroke:#a88a50;stroke-width:1.5"/>${[0, 1, 2].map(i => `<ellipse cx="${x - 3 + (i % 2) * 6}" cy="${y - 8 + i * 7}" rx="2.4" ry="3.2" style="fill:#f4e7c4"/>`).join('')}`;
  // うしろあしの アップ（ふともも＋すね）。ang: すねの ひらき
  const legUp = (x, y, mode = 'fold', o = {}) => {
    const tib = mode === 'ext' ? `<path d="M${x + 150} ${y}L${x + 260} ${y + 40}" style="stroke:${GREEND};stroke-width:7;stroke-linecap:round"/>`
      : `<path d="M${x + 150} ${y}L${x + 20} ${y + 22}" style="stroke:${GREEND};stroke-width:7;stroke-linecap:round"/>`;
    return `<path d="M${x} ${y}Q${x + 70} ${y - 40} ${x + 150} ${y}Q${x + 70} ${y + 20} ${x} ${y}Z" style="fill:${GREEN};stroke:${GREEND};stroke-width:2"/>${tib}
      ${o.semi ? `<path d="M${x + 132} ${y - 10}a12 12 0 0 1 0 20" style="fill:none;stroke:${CUT};stroke-width:5"/>` : ''}`;
  };

  // ---------- きほん（ghb-） ----------
  F['grasshopper-basics'] = {
    alt: 'バッタは くさむらで とぶ むし。おおきな あたま、みじかい しょっかく、ふとく ながい うしろあし',
    svg: `${grass(10, 320, 168)}${hop(160, 100, 2.1)}${T(260, 40, 'しょっかく', 'tx-s')}${T(70, 40, 'うしろあし', 'tx-s')}
      ${cap('ふとい うしろあしで とぶ')}`,
  };
  F['ghb-family'] = {
    alt: 'バッタ・コオロギ・キリギリスは みんな ちょくしもく',
    svg: `<rect x="10" y="20" width="300" height="140" rx="16" style="fill:${C.grayL}"/>${T(160, 44, 'ちょくしもく', 'tx')}
      ${hop(70, 100, 0.9)}${T(60, 146, 'バッタ', 'tx-s')}${cricket(170, 104, 0.7)}${T(160, 146, 'コオロギ', 'tx-s')}
      ${hop(266, 100, 0.8, { col: '#8fb24e', longWing: true })}<path d="M296 92Q310 60 306 40" style="fill:none;stroke:${GREEND};stroke-width:1.5"/>${T(258, 146, 'キリギリス', 'tx-s')}
      ${cap('バッタの なかま')}`,
  };
  F['ghb-head'] = {
    alt: 'あたまは おおきく、しょっかくは みじかい。ふくがんが 2つと たんがんが 3つ',
    svg: `<ellipse cx="160" cy="100" rx="70" ry="64" style="fill:${GREEN};stroke:${GREEND};stroke-width:2"/>
      <ellipse cx="110" cy="86" rx="16" ry="24" style="fill:${BROWNHD}"/><ellipse cx="210" cy="86" rx="16" ry="24" style="fill:${BROWNHD}"/>
      ${[[160, 60], [140, 80], [180, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:${C.yellow}"/>`).join('')}
      <path d="M140 46L120 14M180 46L200 14" style="stroke:${GREEND};stroke-width:3;stroke-linecap:round"/>
      ${T(60, 130, 'ふくがん', 'tx-s')}${T(268, 60, 'たんがん 3つ', 'tx-s')}${A('M250 62L190 70')}${T(222, 20, 'みじかい しょっかく', 'tx-s')}
      ${cap('め は 2つ ＋ 3つ')}`,
  };
  F['ghb-wings'] = {
    alt: 'まえばねは かわの ように かたく、うしろばねは うすい まくで おうぎの ように たたむ',
    svg: `<path d="M30 70L150 60L150 74L34 80Z" style="fill:${GREEN};stroke:${GREEND};stroke-width:2"/>${T(90, 104, 'まえばね（かたい）', 'tx-s')}
      <path d="M180 140L300 50Q310 110 280 150Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M180 140L${300 - i * 4} ${50 + i * 24}" style="stroke:${C.gray};stroke-width:1"/>`).join('')}${T(240, 172, 'うしろばね（おうぎ）', 'tx-s')}
      ${cap('2しゅるいの はね')}`,
  };
  F['ghb-legs'] = {
    alt: 'うしろあしは ふとく ながく、とぶのに むいて いる',
    svg: `${hop(160, 90, 2.2)}${ring(108, 74, 34, C.orange)}${T(70, 160, 'ふとい ふともも', 'tx-s')}
      ${cap('うしろあしが ふとい')}`,
  };
  F['ghb-grass'] = {
    alt: 'ようちゅうも おとなも くさを たべる。イネの なかまの くさを たべる しゅるいが おおい',
    svg: `${grass(20, 320, 168)}${hop(150, 110, 1.4)}<path d="M206 108q10 -10 30 -4" style="fill:none;stroke:${GRASS};stroke-width:4"/>
      <path d="M270 40v100M270 60q12 -10 16 -24M270 80q-12 -10 -16 -24" style="fill:none;stroke:#c9a24a;stroke-width:3"/>${T(270, 30, 'イネ', 'tx-s')}
      ${cap('くさを もぐもぐ')}`,
  };
  F['ghb-life'] = {
    alt: 'たまごは つちの なかに まとめて うむ。ようちゅうは だっぴを くりかえし、さなぎに ならずに おとなに なる',
    svg: `<rect x="0" y="120" width="110" height="60" style="fill:${SOILC}"/>${egg(54, 150)}${T(54, 110, 'つちの なか', 'tx-s')}
      ${A('M112 140H128')}${hop(170, 140, 0.55)}${T(170, 176, 'ようちゅう', 'tx-s')}${A('M206 140H222')}${hop(270, 136, 0.9)}${T(266, 176, 'おとな', 'tx-s')}
      ${T(200, 60, 'さなぎに ならない', 'tx')}
      ${cap('たまご → ようちゅう → おとな')}`,
  };
  F['ghb-cricket'] = {
    alt: 'バッタは しょっかくが みじかく、みみは おなか。コオロギは しょっかくが からだより ながく、みみは まえあし',
    svg: `${hop(80, 80, 1.1)}${ring(62, 84, 8)}${T(76, 126, 'バッタ', 'tx')}${T(76, 148, 'しょっかく みじかい', 'tx-s')}
      ${cricket(190, 92, 0.8)}${ring(208, 108, 7)}${T(200, 136, 'コオロギ', 'tx')}${T(200, 158, 'しょっかく ながい', 'tx-s')}
      ${cap('しょっかくと みみで くらべる')}`,
  };
  F['ghb-ear-link'] = {
    alt: 'バッタの みみは おなかの いちばん まえの ふしに ある',
    svg: `${hop(160, 100, 2.2)}${ring(152, 104, 12)}${A('M100 150L140 116')}${T(70, 164, 'みみ（こまく）', 'tx-s')}
      ${cap('みみは おなかに')}`,
  };
  F['ghb-swarm'] = {
    alt: 'ふえて こみあうと、いろや かたちが かわり、むれで とおくへ とぶ',
    svg: `${hop(60, 100, 0.8)}${T(60, 146, 'ひとり', 'tx-s')}${A('M110 100H140')}
      ${Array.from({ length: 9 }, (_, i) => hop(180 + (i % 3) * 44, 60 + Math.floor(i / 3) * 34, 0.45, { col: BROWNH, dark: BROWNHD, longWing: true })).join('')}${T(226, 170, 'むれ', 'tx-s')}
      ${cap('こみあうと すがたが かわる')}`,
  };
  F['ghb-look'] = {
    alt: 'くさむらの バッタの しょっかくの ながさを みる。コオロギの しゃしんと くらべる',
    svg: `${grass(0, 160, 168)}${hop(80, 110, 1.1)}<rect x="180" y="40" width="120" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${cricket(226, 96, 0.5)}${T(240, 150, 'しゃしん', 'tx-s')}
      ${cap('しょっかくの ながさを みよう')}`,
  };

  // ---------- とぶ しくみ（ghj-） ----------
  F['grasshopper-jump'] = {
    alt: 'バッタは うしろあしを まげて ちからを ため、いっきに のばして とぶ',
    svg: `${grass(0, 320, 168)}${hop(70, 140, 1, { leg: 'fold' })}<path d="M100 120Q170 10 250 70" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 5"/>${hop(260, 70, 1, { leg: 'ext' })}
      ${cap('ためて いっきに ピョーン')}`,
  };
  F['ghj-leg'] = {
    alt: 'ふとい ふとももの なかに、すねを のばす おおきな きんにくが ある',
    svg: `${legUp(30, 100, 'fold')}<path d="M50 98Q110 74 170 98" style="fill:none;stroke:${C.red};stroke-width:8;stroke-linecap:round" opacity="0.7"/>
      ${T(110, 60, 'のばす きんにく', 'tx-s')}${T(90, 150, 'すね', 'tx-s')}${T(250, 104, 'ひざ', 'tx-s')}
      ${cap('ふとももの なかに きんにく')}`,
  };
  F['ghj-step1'] = {
    alt: 'だい1だん：すねを ふとももに ぴったり たたむ',
    svg: `${chip(40, 40, '1', C.orange, 18, 'tx-w')}${legUp(50, 100, 'fold')}${A('M230 140Q170 150 100 132')}
      ${cap('1 まげる')}`,
  };
  F['ghj-step2'] = {
    alt: 'だい2だん：まげる きんにくと のばす きんにくが どうじに ちからを だし、ちからを ためる',
    svg: `${chip(40, 40, '2', C.orange, 18, 'tx-w')}${legUp(50, 100, 'fold', { semi: true })}
      ${A('M90 70H60')}${A('M150 70H180')}${T(120, 60, 'ひっぱりあい', 'tx-s')}${ring(190, 100, 22, C.orange)}${T(240, 160, 'ちからが たまる', 'tx-s')}
      ${cap('2 ためる')}`,
  };
  F['ghj-step3'] = {
    alt: 'だい3だん：まげる きんにくが ゆるむと、ためた ちからが いっきに でて すねが のびる',
    svg: `${chip(40, 40, '3', C.orange, 18, 'tx-w')}${legUp(30, 90, 'ext')}${A('M230 150L290 168')}${T(210, 60, 'ビュン', 'tx')}
      ${cap('3 はなつ')}`,
  };
  F['ghj-semilunar'] = {
    alt: 'ひざの ところの はんげつがたの いた（かたあし やく 4ミリジュール）と けん（やく 3）に ちからを ためる',
    svg: `${legUp(10, 100, 'fold', { semi: true })}${ring(152, 100, 24, C.orange)}
      <path d="M220 60a40 40 0 0 1 0 80" style="fill:none;stroke:${CUT};stroke-width:10"/>${T(268, 96, 'はんげつ', 'tx-s', 'start')}${T(268, 114, 'の いた', 'tx-s', 'start')}
      ${T(80, 150, 'いた 4 ＋ けん 3', 'tx-s')}
      ${cap('はんげつの いたが ばね')}`,
  };
  F['ghj-energy'] = {
    alt: 'りょうあしで やく 14ミリジュール ためる。とぶのに つかうのは オス やく 9、メス やく 11',
    svg: `${bar(110, 50, 196, 22, C.orange, 'ためる', '')}${T(208, 66, '14', 'tx-w')}${bar(110, 90, 126, 22, C.blue, 'オス', '9')}${bar(110, 130, 154, 22, C.pink, 'メス', '11')}
      ${cap('とぶ まえに ためて おく')}`,
  };
  F['ghj-resilin'] = {
    alt: 'はんげつの いたは くろい かたい からと、ゴムの ような たんぱくしつ レジリンで できて いる',
    svg: `<path d="M110 30a70 70 0 0 1 0 140" style="fill:none;stroke:${CUT};stroke-width:22"/><path d="M104 44a56 56 0 0 1 0 112" style="fill:none;stroke:${RES};stroke-width:10"/>
      ${T(230, 60, 'かたい から', 'tx-s')}${A('M196 62L178 70')}${T(230, 140, 'レジリン', 'tx-s')}${A('M196 138L160 128')}
      ${cap('かたい から ＋ ゴムの ような もの')}`,
  };
  F['ghj-composite'] = {
    alt: 'かたい からだけだと まげすぎて われる。レジリンが あると われずに もとに もどる',
    svg: `<path d="M70 40a50 50 0 0 1 0 100" style="fill:none;stroke:${CUT};stroke-width:12"/><path d="M74 84l14 -6l-8 14" style="fill:none;stroke:${C.red};stroke-width:3"/>${ng(70, 160, 10)}${T(70, 30, 'からだけ', 'tx-s')}
      <path d="M220 40a50 50 0 0 1 0 100" style="fill:none;stroke:${CUT};stroke-width:12"/><path d="M216 50a40 40 0 0 1 0 80" style="fill:none;stroke:${RES};stroke-width:6"/>${ok(220, 160, 10)}${T(220, 30, 'レジリン つき', 'tx-s')}
      ${cap('われずに なんども とべる')}`,
  };
  F['ghj-speed'] = {
    alt: '0.025〜0.03びょうで びょうそく 3.2メートル。かそくは じゅうりょくの やく 18ばい',
    svg: `${hop(80, 100, 1, { leg: 'ext' })}${A('M140 90H220')}${T(250, 80, 'びょうそく', 'tx-s')}${T(250, 104, '3.2m', 'tx-b')}
      ${T(160, 150, '0.03びょうで ／ じゅうりょくの 18ばい', 'tx-s')}
      ${cap('あっと いう まに')}`,
  };
  F['ghj-why'] = {
    alt: 'きんにくが いちばん おおきな ちからを だすまで やく 0.3びょう。とぶのに かけられるのは 0.03びょう',
    svg: `${bar(110, 70, 190, 24, C.red, 'きんにく', '')}${T(205, 87, '0.3びょう', 'tx-w')}${bar(110, 120, 19, 24, C.orange, 'とぶ', '0.03びょう')}
      ${cap('きんにくだけでは まにあわない')}`,
  };
  F['ghj-bow'] = {
    alt: 'ゆみも ゆっくり ひいて ちからを ため、はなすと いっきに でる。バッタの あしも おなじ',
    svg: `<path d="M60 30Q120 100 60 170" style="fill:none;stroke:${C.brown};stroke-width:7"/><path d="M60 30L100 100L60 170" style="fill:none;stroke:${C.gray};stroke-width:2"/><path d="M100 100H170" style="stroke:${C.brown};stroke-width:3"/>
      ${T(70, 20, 'ゆみ', 'tx-s')}${legUp(160, 120, 'fold', { semi: true })}${T(240, 70, 'バッタの あし', 'tx-s')}
      ${cap('ゆっくり ためて いっきに')}`,
  };
  F['ghj-phase'] = {
    alt: 'むれで とぶ ぐんせいそうの バッタは うしろあしが みじかい',
    svg: `${hop(90, 96, 1.4)}${T(90, 150, 'ひとり', 'tx-s')}${hop(236, 96, 1.4, { col: BROWNH, dark: BROWNHD, longWing: true })}${T(236, 150, 'むれ（あし みじかめ）', 'tx-s')}
      ${cap('むれの バッタは あしが みじかい')}`,
  };
  F['ghj-look'] = {
    alt: 'とぶ まえに すねを ふとももに たたんだ かたちを、はなれた ところから みる',
    svg: `${grass(0, 320, 168)}${hop(200, 130, 1.4, { leg: 'fold' })}${kid(50, 40, 0.6)}${ring(160, 120, 30, C.orange)}
      ${cap('とぶ まえの かたちを みよう')}`,
  };

  // ---------- みみ（ghe-） ----------
  F['grasshopper-ears'] = {
    alt: 'バッタの みみ（こまく）は おなかの いちばん まえの ふしに ある',
    svg: `${hop(160, 96, 2.2)}${ring(152, 100, 12)}${T(150, 164, 'ここが みみ', 'tx')}${A('M150 146V118')}
      ${cap('みみは おなかに')}`,
  };
  F['ghe-where'] = {
    alt: 'みみは あたまでは なく、うしろあしの つけねに ちかい おなかの だい1ふしに ある',
    svg: `${hop(160, 96, 2.2)}${ng(222, 86, 12)}${ring(152, 100, 12)}${ok(152, 150, 12)}
      ${cap('あたまでは なく おなか')}`,
  };
  F['ghe-membrane'] = {
    alt: 'くうきの くだ（きかん）の ふくらんだ ところに、うすく なった かわが まくと して はる',
    svg: `<path d="M20 100H110" style="stroke:${C.blue};stroke-width:14;stroke-linecap:round"/><ellipse cx="170" cy="100" rx="60" ry="44" style="fill:${C.blue}" opacity="0.5"/>
      <path d="M230 56V144" style="stroke:${C.yellow};stroke-width:6"/>${T(60, 80, 'きかん', 'tx-s')}${T(268, 100, 'まく', 'tx-s')}${[0, 1, 2].map(i => `<path d="M${280 + i * 10} 60q8 40 0 80" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${cap('うすい まくが はって ある')}`,
  };
  F['ghe-nerve'] = {
    alt: 'まくが ふるえると しんけいの さきが ひっぱられ、でんきの しんごうに なって おくられる',
    svg: `<path d="M60 40V160" style="stroke:${C.yellow};stroke-width:6"/><path d="M54 70q-10 -10 0 -20M54 130q-10 10 0 20" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      <path d="M66 100H150" style="stroke:${C.purple};stroke-width:4"/><circle cx="160" cy="100" r="12" style="fill:${C.purple}"/>${A('M180 100H230')}<path d="M240 90l10 0l-8 12l12 0l-16 18" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${T(110, 84, 'しんけい', 'tx-s')}${T(270, 140, 'でんき', 'tx-s')}
      ${cap('ふるえ → でんきの しんごう')}`,
  };
  F['ghe-human'] = {
    alt: 'ひとの みみも うすい こまくで ふるえを うけ、おくで でんきの しんごうに かえる',
    svg: `${face(80, 100, 1.8)}<path d="M116 90q16 -6 16 10q0 16 -16 10" style="fill:#f3d9c2;stroke:#e2bfa0;stroke-width:2"/>
      ${[0, 1, 2].map(i => `<path d="M${180 + i * 14} 70q10 30 0 60" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}${T(240, 60, 'ひとも こまく', 'tx-s')}${hop(250, 140, 0.7)}${ring(246, 141, 6)}
      ${cap('うすい まくで ききとる')}`,
  };
  F['ghe-pitch'] = {
    alt: 'こんちゅうの こまくきかんは おとの たかさを こまかく ききわけられず、きまった たかさの おとを かんじる',
    svg: `${[40, 80, 120, 160, 200, 240, 280].map((x, i) => `<rect x="${x - 12}" y="${120 - i * 10}" width="24" height="${40 + i * 10}" rx="4" style="fill:${i === 3 ? C.yellow : C.grayL}"/>`).join('')}${T(160, 170, 'ひとつの たかさだけ', 'tx-s')}
      ${cap('きまった たかさの おと')}`,
  };
  F['ghe-table'] = {
    alt: 'みみの ばしょ：バッタ＝おなかの だい1ふし、コオロギ・キリギリス＝まえあしの すね、セミ＝おなかの だい2ふし',
    svg: `${hop(60, 70, 0.8)}${ring(54, 72, 6)}${T(60, 110, 'バッタ', 'tx-s')}${T(60, 128, 'おなか', 'tx-s')}
      ${cricket(170, 76, 0.6)}${ring(184, 86, 6)}${T(160, 110, 'コオロギ', 'tx-s')}${T(160, 128, 'まえあし', 'tx-s')}
      <ellipse cx="264" cy="70" rx="26" ry="14" style="fill:#7a6a4a"/><path d="M250 64L300 60L296 74Z" style="fill:#e8eef0;stroke:${C.gray}"/>${ring(256, 78, 6)}${T(264, 110, 'セミ', 'tx-s')}${T(264, 128, 'おなか', 'tx-s')}
      ${cap('みみの ばしょは いろいろ')}`,
  };
  F['ghe-cicada'] = {
    alt: 'セミは オスも メスも おなかの したがわの こまくで きく',
    svg: `<ellipse cx="160" cy="100" rx="70" ry="34" style="fill:#7a6a4a"/><circle cx="220" cy="92" r="16" style="fill:#7a6a4a"/><path d="M110 80L260 60L250 90Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2" opacity="0.8"/>
      ${ring(150, 124, 12)}${ring(176, 124, 12)}${T(160, 160, 'おなかの したの こまく', 'tx-s')}
      ${cap('セミも おなかで きく')}`,
  };
  F['ghe-song'] = {
    alt: 'バッタの おおくは はねと うしろあしを こすりあわせて おとを だす',
    svg: `${hop(160, 100, 2)}${A('M86 66L120 88')}${A('M120 70L90 52')}${T(70, 40, 'シャカシャカ', 'tx-s')}
      ${cap('はねと あしを こする')}`,
  };
  F['ghe-cricket'] = {
    alt: 'コオロギの オスは みぎと ひだりの まえばねを こすりあわせて なく',
    svg: `<path d="M60 60H260L250 110H70Z" style="fill:${CRK}"/><path d="M60 80H260L250 130H70Z" style="fill:#6b5847" opacity="0.9"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${90 + i * 18} 80v12" style="stroke:#c9b08a;stroke-width:2"/>`).join('')}
      ${A('M100 150H150')}${A('M220 150H170')}${T(160, 40, 'リーリー', 'tx-s')}
      ${cap('コオロギは はねどうし')}`,
  };
  F['ghe-look'] = {
    alt: 'ずかんや しゃしんで、バッタの おなかの つけねの まるい まくと、コオロギの まえあしの まくを さがす',
    svg: `<rect x="20" y="30" width="280" height="130" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 30V160" style="stroke:${C.gray}"/>
      ${hop(90, 96, 1)}${ring(82, 98, 8)}${cricket(220, 100, 0.6)}${ring(234, 110, 7)}
      ${cap('みみを さがそう')}`,
  };

  // ---------- そうへんい（ghs-） ----------
  F['grasshopper-swarm'] = {
    alt: 'ひとりで くらす みどりの バッタが、こみあうと ちゃいろく なり、むれで とぶ',
    svg: `${hop(60, 120, 1)}${A('M110 110H140')}${Array.from({ length: 12 }, (_, i) => hop(170 + (i % 4) * 40, 40 + Math.floor(i / 4) * 40, 0.42, { col: BROWNH, dark: BROWNHD, longWing: true, big: true })).join('')}
      ${cap('こみあうと すがたが かわる')}`,
  };
  F['ghs-density'] = {
    alt: 'かずの おおさ（みつど）が おおきく かわると、かたち・いろ・ふるまいが かわる',
    svg: `<rect x="20" y="40" width="120" height="100" rx="8" style="fill:${C.grayL}"/>${hop(80, 94, 0.6)}${T(80, 160, 'すいている', 'tx-s')}
      <rect x="180" y="40" width="120" height="100" rx="8" style="fill:${C.grayL}"/>${Array.from({ length: 9 }, (_, i) => hop(206 + (i % 3) * 36, 62 + Math.floor(i / 3) * 28, 0.32, { col: BROWNH, dark: BROWNHD })).join('')}${T(240, 160, 'こみあう', 'tx-s')}
      ${cap('こみぐあいで かわる')}`,
  };
  F['ghs-two'] = {
    alt: 'こどくそう＝みどり、むねの せなかが もりあがる。ぐんせいそう＝ちゃいろ、あたま おおきく、はね ながく、うしろあし みじかい',
    svg: `${hop(76, 90, 1.1)}${T(80, 140, 'こどくそう', 'tx')}${T(80, 160, 'みどり', 'tx-s')}
      ${hop(230, 90, 1.1, { col: BROWNH, dark: BROWNHD, longWing: true, big: true })}${T(240, 140, 'ぐんせいそう', 'tx')}${T(240, 160, 'ちゃいろ・はね ながい', 'tx-s')}
      ${cap('2つの すがた')}`,
  };
  F['ghs-between'] = {
    alt: 'あいだには ちゅうかんの てんいそうも ある。こみぐあいに つれて すこしずつ かわる',
    svg: `${hop(56, 90, 0.8)}${hop(160, 90, 0.8, { col: '#8f8e48', dark: '#5e5d2c' })}${hop(264, 90, 0.8, { col: BROWNH, dark: BROWNHD, longWing: true })}
      <path d="M30 140H290" style="stroke:${C.gray};stroke-width:3"/>${A('M260 140H292')}${T(160, 164, 'すこしずつ', 'tx-s')}${T(160, 50, 'てんいそう', 'tx-s')}
      ${cap('すこしずつ かわる')}`,
  };
  F['ghs-nymph'] = {
    alt: 'どちらに なるかは ようちゅうの ときの こみぐあいで きまる。いでんでは ない',
    svg: `${hop(70, 90, 0.6)}${T(70, 130, 'ようちゅう', 'tx-s')}${A('M110 80L170 50')}${A('M110 100L170 130')}
      ${hop(230, 50, 0.6)}${T(286, 54, 'すいてる', 'tx-s')}${hop(230, 134, 0.6, { col: BROWNH, dark: BROWNHD })}${T(286, 138, 'こみあう', 'tx-s')}
      ${cap('こどもの ときの こみぐあい')}`,
  };
  F['ghs-fly'] = {
    alt: 'ふだん とおくへ とばない ワタリバッタが、たいはっせいすると むれで とおくまで とぶ',
    svg: `${Array.from({ length: 10 }, (_, i) => hop(60 + (i % 5) * 50, 50 + Math.floor(i / 5) * 40 + (i % 2) * 10, 0.42, { col: BROWNH, dark: BROWNHD, longWing: true })).join('')}${A('M40 150H280')}
      ${T(160, 172, 'とおくへ', 'tx-s')}
      ${cap('むれで とおくへ')}`,
  };
  F['ghs-uvarov'] = {
    alt: '1921ねん、ウバロフが「そうへんい」と なづけた',
    svg: `${adult(80, 50, 0.8)}${yearTag(220, 60, '1921ねん')}${say(160, 96, 130, 34, 'そうへんい')}
      ${cap('なまえを つけた ひと')}`,
  };
  F['ghs-count'] = {
    alt: 'サバクトビバッタの むれは 1へいほうキロメートルに やく 5000まんびき',
    svg: `<rect x="90" y="30" width="140" height="140" style="fill:#d9c59a;stroke:${BROWNHD};stroke-width:2"/>${Array.from({ length: 80 }, (_, i) => `<circle cx="${98 + (i % 10) * 14}" cy="${40 + Math.floor(i / 10) * 16}" r="3" style="fill:${BROWNHD}"/>`).join('')}
      ${T(270, 90, '1キロ', 'tx-s')}${T(270, 110, '×1キロ', 'tx-s')}${T(50, 100, '5000まん', 'tx-s')}
      ${cap('1キロ しかくに 5000まんびき')}`,
  };
  F['ghs-old'] = {
    alt: 'バッタの おおぐんの がいは こだいエジプトや むかしの ちゅうごくにも きろくが ある',
    svg: `<path d="M30 150L80 60L130 150Z" style="fill:#e0c98a"/>${T(80, 170, 'エジプト', 'tx-s')}<rect x="190" y="70" width="90" height="80" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${T(235, 114, 'きろく', 'tx-s')}${T(235, 170, 'ちゅうごく', 'tx-s')}
      ${Array.from({ length: 8 }, (_, i) => hop(120 + (i % 4) * 30, 30 + Math.floor(i / 4) * 20, 0.25, { col: BROWNH, dark: BROWNHD })).join('')}
      ${cap('むかしから きろく')}`,
  };
  F['ghs-japan'] = {
    alt: 'にほんでも えど（1770ねん）、ほっかいどう（1880ねん）、きただいとうじま（1974ねん）、まげしま（1985ねん）で たいはっせい',
    svg: `<path d="M240 20q20 4 22 20q-10 12 -30 8q-12 -14 8 -28z" style="fill:${C.green}" opacity="0.5"/><path d="M220 60q16 10 6 40q-14 30 -50 50q-40 20 -80 20q-30 0 -40 -10q30 -10 70 -26q50 -24 70 -54q10 -14 24 -20z" style="fill:${C.green}" opacity="0.3"/>
      ${star(246, 32, 8, C.red)}${T(282, 64, '1880', 'tx-s')}${star(180, 110, 8, C.red)}${T(180, 92, 'えど 1770', 'tx-s')}${star(60, 170, 7, C.red)}${T(60, 156, 'まげしま 1985', 'tx-s')}${star(282, 152, 7, C.red)}${T(226, 156, 'きただいとう 1974', 'tx-s')}
      ${cap('にほんでも たいはっせい')}`,
  };
  F['ghs-fao'] = {
    alt: 'いまは こくれんの きかんが サバクトビバッタの はっせいを よほうして はやめに しらせる',
    svg: `<rect x="40" y="40" width="140" height="100" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><path d="M60 120L90 90L120 104L160 60" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(110, 160, 'よほう', 'tx-s')}
      ${say(200, 60, 100, 34, 'ちゅうい！', 150, 90)}
      ${cap('よほうで みはる')}`,
  };
  F['ghs-look'] = {
    alt: 'ずかんで みどりの トノサマバッタと ちゃいろの トノサマバッタの あたま・はね・あしを くらべる',
    svg: `<rect x="20" y="30" width="280" height="130" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 30V160" style="stroke:${C.gray}"/>
      ${hop(90, 96, 1)}${hop(236, 96, 1, { col: BROWNH, dark: BROWNHD, longWing: true, big: true })}
      ${cap('みどりと ちゃいろを くらべよう')}`,
  };

  // ---------- れきし（ghh-） ----------
  F['grasshopper-history'] = {
    alt: '1880ねん、ほっかいどうの はたけに バッタの おおぐんが きた',
    svg: `<rect x="0" y="130" width="320" height="50" style="fill:#c9b98a"/>${[40, 100, 160, 220, 280].map(x => `<path d="M${x} 130v-30M${x} 110l-8 -8M${x} 116l8 -8" style="stroke:${C.green};stroke-width:3"/>`).join('')}
      ${Array.from({ length: 14 }, (_, i) => hop(30 + (i % 7) * 44, 30 + Math.floor(i / 7) * 34, 0.32, { col: BROWNH, dark: BROWNHD })).join('')}
      ${cap('1880ねん、おおぐんが きた')}`,
  };
  F['ghh-old'] = {
    alt: 'かんじの「蝗」は イナゴや その さいがい。934ねんごろの じしょに「おほねむし」',
    svg: `${T(90, 100, '蝗', 'tx-b')}${T(90, 130, 'こう', 'tx-s')}<rect x="170" y="50" width="110" height="90" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${T(225, 90, 'おほねむし', 'tx-s')}${T(225, 116, '934ねんごろ', 'tx-s')}
      ${cap('むかしから おそれられた')}`,
  };
  F['ghh-1875'] = {
    alt: '1875ねんの とかちがわの こうずいで できた すなちで ふえたらしい。1880ねんに たいはっせい',
    svg: `<path d="M20 60Q120 100 300 70" style="fill:none;stroke:#8fb8d0;stroke-width:18"/><ellipse cx="160" cy="130" rx="110" ry="26" style="fill:#e8d8a8"/>${T(160, 40, 'とかちがわ 1875ねん', 'tx-s')}
      ${Array.from({ length: 6 }, (_, i) => hop(90 + i * 28, 132, 0.28)).join('')}${T(160, 172, 'すなちで ふえた？', 'tx-s')}
      ${cap('こうずいの あとの すなち')}`,
  };
  F['ghh-route'] = {
    alt: 'むれは ひだかさんみゃくを こえ、ゆうふつげんやから さっぽろの ほうへ すすんだ',
    svg: `${chip(270, 140, 'とかち', C.pale, 30)}<path d="M180 160L210 100L240 160Z" style="fill:${C.gray}"/>${T(210, 180 - 4, 'ひだか', 'tx-s')}${chip(130, 130, 'ゆうふつ', C.grayL, 30)}${chip(80, 50, 'さっぽろ', C.grayL, 32)}
      ${A('M244 130L224 110')}${A('M180 120L162 126')}${A('M118 102L94 80')}
      ${cap('やまを こえて さっぽろへ')}`,
  };
  F['ghh-1880'] = {
    alt: '1880ねん 8がつ 28にちに つきさむむらで みつかり、つぎの としには ムギや アワが たべられた',
    svg: `${yearTag(100, 40, '1880ねん 8がつ 28にち')}${[60, 110, 160, 210, 260].map((x, i) => `<path d="M${x} 170v-60" style="stroke:#c9a24a;stroke-width:3"/>${i % 2 ? '' : `<path d="M${x - 6} 110h12" style="stroke:#c9a24a;stroke-width:3"/>`}`).join('')}
      ${Array.from({ length: 6 }, (_, i) => hop(70 + i * 36, 120 + (i % 2) * 14, 0.34, { col: BROWNH, dark: BROWNHD })).join('')}
      ${cap('はたけが たべられた')}`,
  };
  F['ghh-seed'] = {
    alt: '1883ねん、やまぐちむらでは ほとんどの いえが つぎの としに まく たねまで うしなった',
    svg: `<path d="M60 60H160L150 150H70Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/>${T(110, 110, 'たね', 'tx')}${ng(110, 104, 30)}
      ${yearTag(240, 70, '1883ねん')}${T(240, 110, 'やまぐちむら', 'tx-s')}
      ${cap('たねまで なくなった')}`,
  };
  F['ghh-methods'] = {
    alt: '1880ねんの やりかた：はたけを たがやして たまごを だす、くさを やく、みぞに おとす、あみ、けむりや おとで おう',
    svg: `${[['たがやす', 50, 60], ['やく', 140, 60], ['みぞ', 230, 60], ['あみ', 90, 130], ['けむり', 190, 130]].map(([s, x, y]) => chip(x, y, s, C.grayL, 30)).join('')}
      <path d="M260 120l10 -20l10 20z" style="fill:${C.red}"/>
      ${cap('いろいろ ためした')}`,
  };
  F['ghh-buy'] = {
    alt: '1881ねん 6がつから とった バッタを ますで はかって かいあげた',
    svg: `<path d="M60 80H140L130 150H70Z" style="fill:#d9b98a;stroke:${C.brown};stroke-width:3"/>${Array.from({ length: 6 }, (_, i) => hop(80 + (i % 3) * 22, 76 - Math.floor(i / 3) * 12, 0.2, { col: BROWNH, dark: BROWNHD })).join('')}${T(100, 170, 'ます', 'tx-s')}
      ${A('M160 110H200')}<circle cx="240" cy="110" r="22" style="fill:${C.yellow}"/>${T(240, 116, 'おかね', 'tx-s')}${yearTag(240, 50, '1881ねん')}
      ${cap('バッタを かいあげた')}`,
  };
  F['ghh-1882'] = {
    alt: '1882ねん、さっぽろくで ようちゅう やく 33こく（6トン）、たまご やく 752こく（135トン）',
    svg: `${bar(110, 60, 14, 26, C.green, 'ようちゅう', '6トン')}${bar(110, 110, 180, 26, '#d9c08a', 'たまご', '')}${T(200, 128, '135トン', 'tx-s')}
      ${cap('たまごが いっぱい')}`,
  };
  F['ghh-1883'] = {
    alt: '1883ねん、ようちゅう 1しょう 20せん。やまはなの とんでんへいも たいじに でた',
    svg: `${adult(70, 40, 0.8, { shirt: '#4a5a6a' })}${adult(130, 40, 0.8, { shirt: '#4a5a6a' })}${T(100, 170, 'とんでんへい', 'tx-s')}
      ${yearTag(240, 60, '1883ねん')}${T(240, 100, '1しょう 20せん', 'tx-s')}
      ${cap('へいたいも たいじ')}`,
  };
  F['ghh-mound'] = {
    alt: 'うねの かたちに ほった みぞに たまごや ようちゅうを いれ、やく 25センチの つちを かぶせた',
    svg: `<rect x="0" y="60" width="320" height="120" style="fill:${SOILC}"/>${[50, 130, 210, 290].map(x => `<path d="M${x - 40} 60Q${x} 20 ${x + 40} 60" style="fill:#c9ad7a"/>`).join('')}
      <rect x="110" y="70" width="80" height="30" style="fill:#7d5a39"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${122 + i * 14}" cy="88" rx="4" ry="6" style="fill:#d9c08a"/>`).join('')}
      <path d="M200 70V100" style="stroke:#ffffff;stroke-width:2"/>${T(250, 124, 'つち 25cm', 'tx-s')}
      ${cap('つちに うめた＝バッタづか')}`,
  };
  F['ghh-teine'] = {
    alt: 'ていねくの バッタづかは、1959ねんの しんぶんで ひがしにし 600メートル、みなみきた 50メートル。うねは 100ぽんほど',
    svg: `<rect x="20" y="70" width="280" height="50" style="fill:#c9ad7a"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${26 + i * 14} 70V120" style="stroke:#a88a50;stroke-width:3"/>`).join('')}
      ${T(160, 56, 'ひがしにし 600m', 'tx-s')}${T(160, 146, 'みなみきた 50m', 'tx-s')}
      ${cap('ながい うねが ならぶ')}`,
  };
  F['ghh-end'] = {
    alt: '1884ねんの なつの ながあめで、かえる まえの バッタの おおくが しんだ。1885ねんに おわりを ほうこく',
    svg: `${Array.from({ length: 24 }, (_, i) => `<path d="M${20 + (i % 12) * 26} ${30 + Math.floor(i / 12) * 40}l-6 16" style="stroke:${C.blue};stroke-width:2.5"/>`).join('')}
      <rect x="0" y="120" width="320" height="60" style="fill:${SOILC}"/>${[60, 120, 180, 240].map(x => egg(x, 150)).join('')}
      ${yearTag(160, 104, '1884ねん ながあめ')}
      ${cap('ながあめで おわった')}`,
  };
  F['ghh-site'] = {
    alt: '1967ねんに いしぶみ、1978ねんに さっぽろしの しせきに なった',
    svg: `<rect x="0" y="130" width="320" height="50" style="fill:#c9ad7a"/><path d="M120 130V60L150 50L180 60V130Z" style="fill:${C.gray}"/>${T(150, 100, 'バッタづか', 'tx-s')}
      ${yearTag(260, 60, '1978ねん')}${T(260, 96, 'しの しせき', 'tx-s')}${yearTag(60, 60, '1967ねん')}${T(60, 96, 'いしぶみ', 'tx-s')}
      ${cap('いまも のこる バッタづか')}`,
  };
  F['ghh-now'] = {
    alt: 'いまは こくれんの きかんが よほうする。のっぽろしんりんこうえんでは 2015ねんごろから トノサマバッタが へった',
    svg: `<rect x="20" y="40" width="120" height="90" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><path d="M36 110L70 80L100 94L126 56" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(80, 150, 'よほう', 'tx-s')}
      ${hop(240, 90, 0.9)}${A('M240 120V150')}${T(240, 170, '2015ねん〜 へった', 'tx-s')}
      ${cap('いまの バッタ')}`,
  };
  F['ghh-table'] = {
    alt: 'ねんぴょう：1875 こうずい、1880 たいはっせい、1881〜83 かいあげ、1884 バッタづか・ながあめ、1885 ほうこく、1978 しせき',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>
      ${[['1875', 'こうずい', 30], ['1880', 'はっせい', 84], ['1881〜', 'かいあげ', 138], ['1884', 'うめる', 192], ['1885', 'おわり', 246], ['1978', 'しせき', 296]].map(([y, s, x], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${i === 5 ? C.green : BROWNH}"/>${T(x, i % 2 ? 136 : 76, y, 'tx-s')}${T(x, i % 2 ? 154 : 58, s, 'tx-s')}`).join('')}
      ${cap('バッタたいじの あゆみ')}`,
  };
  F['ghh-same'] = {
    alt: 'ひろがる いきものを みはって きろくする みかたは、アメリカザリガニの れきしにも つかえる',
    svg: `${hop(80, 90, 1)}<path d="M150 70H170M150 110H170" style="stroke:${C.gray};stroke-width:3"/>${T(160, 96, '＝', 'tx-b')}
      <g transform="translate(240 90) scale(0.6)"><ellipse rx="30" ry="14" style="fill:#c9634e"/><path d="M26 -6L56 -20M26 6L56 20" style="stroke:#9e4535;stroke-width:6;stroke-linecap:round"/><path d="M-30 0L-60 -10V10Z" style="fill:#c9634e"/></g>
      ${T(80, 150, 'バッタ', 'tx-s')}${T(240, 150, 'ザリガニ', 'tx-s')}
      ${cap('みはって きろくする')}`,
  };
  F['ghh-look'] = {
    alt: 'ていねくの やまぐちりょくちの バッタづかで、うねの ように もりあがった じめんを さがす',
    svg: `<rect x="0" y="120" width="320" height="60" style="fill:#c9ad7a"/>${[40, 120, 200, 280].map(x => `<path d="M${x - 36} 120Q${x} 96 ${x + 36} 120" style="fill:#b8995e"/>`).join('')}${kid(60, 30, 0.6)}<path d="M200 118V70L220 64L240 70V118Z" style="fill:${C.gray}"/>
      ${cap('もりあがった じめんを さがそう')}`,
  };

  // ---------- ことば（ghw-） ----------
  F['grasshopper-words'] = {
    alt: 'バッタは くさの うえで はねる むし',
    svg: `${grass(0, 320, 168)}${hop(160, 90, 1.6, { leg: 'ext' })}${T(60, 50, 'ぴょん', 'tx')}
      ${cap('くさの うえで はねる')}`,
  };
  F['ghw-hatahata'] = {
    alt: '「ばった」は ショウリョウバッタの よびな「はたはた」が かわった かたちか',
    svg: `${box(20, 60, 120, 60, C.pale)}${T(80, 98, 'はたはた', 'tx')}${A('M146 90H174')}${box(180, 60, 120, 60, C.grayL)}${T(240, 98, 'ばった', 'tx')}${T(160, 150, '？', 'tx-b')}
      ${cap('はたはた → ばった？')}`,
  };
  F['ghw-1712'] = {
    alt: '1712ねんごろの じょうるりに「ばった くさばに おく しもの」',
    svg: `<rect x="80" y="30" width="160" height="130" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/>${T(160, 80, 'ばった', 'tx-b')}${T(160, 120, 'くさばに おく しもの', 'tx-s')}
      ${cap('1712ねんごろの じょうるり')}`,
  };
  F['ghw-hikou'] = {
    alt: '「飛蝗」は たいぐんで とぶ バッタ。「ひこう」とも よむ',
    svg: `${T(110, 100, '飛蝗', 'tx-b')}${T(110, 130, 'ひこう', 'tx-s')}${Array.from({ length: 8 }, (_, i) => hop(200 + (i % 4) * 28, 70 + Math.floor(i / 4) * 30, 0.28, { col: BROWNH, dark: BROWNHD, longWing: true })).join('')}
      ${cap('とぶ バッタの むれ')}`,
  };
  F['ghw-kou'] = {
    alt: '「蝗」は おんよみ こう、くんよみ ばった・いなご',
    svg: `${T(90, 110, '蝗', 'tx-b')}${T(220, 80, 'こう', 'tx')}${T(220, 110, 'ばった', 'tx')}${T(220, 140, 'いなご', 'tx')}
      ${cap('1つの じに 3つの よみ')}`,
  };
  F['ghw-wamyo'] = {
    alt: '934ねんごろの じしょ『わみょうしょう』は「蝗」に「おほねむし」',
    svg: `<rect x="60" y="30" width="200" height="130" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/><path d="M160 30V160" style="stroke:${C.brown}"/>
      ${T(110, 100, '蝗', 'tx-b')}${T(210, 100, 'おほねむし', 'tx-s')}
      ${cap('934ねんごろの じしょ')}`,
  };
  F['ghw-inago'] = {
    alt: 'イナゴは イナゴぞくの バッタの なかま。せいしょの locust は イナゴと やくされて きた',
    svg: `${hop(90, 90, 1.1, { col: '#9fb44e' })}<path d="M200 40v120" style="stroke:#c9a24a;stroke-width:3"/>${[60, 80, 100].map(y => `<path d="M200 ${y}q12 -8 16 -20" style="fill:none;stroke:#c9a24a;stroke-width:3"/>`).join('')}
      ${T(90, 150, 'イナゴ', 'tx')}<rect x="236" y="70" width="60" height="70" rx="4" style="fill:#5b4636"/>${T(266, 110, 'せいしょ', 'tx-w')}
      ${cap('イナゴも バッタの なかま')}`,
  };
  F['ghw-grass'] = {
    alt: 'グラスホッパーは グラス（くさ）＋ホッパー（はねる もの）',
    svg: `${grass(10, 130, 150)}${T(70, 170, 'グラス＝くさ', 'tx-s')}${T(160, 100, '＋', 'tx-b')}${hop(250, 90, 0.9, { leg: 'ext' })}${T(250, 160, 'ホッパー＝はねる', 'tx-s')}
      ${cap('くさの うえで はねる もの')}`,
  };
  F['ghw-lobster'] = {
    alt: 'ラテンごの ロクスタは「イナゴ」と「ロブスター」の りょうほう。かたちが にて いるから',
    svg: `<g transform="translate(80 90) scale(1.1)"><ellipse rx="34" ry="14" style="fill:#c9634e"/><path d="M30 -6L62 -24M30 6L62 24" style="stroke:#9e4535;stroke-width:7;stroke-linecap:round"/><path d="M-34 0L-56 -12V12Z" style="fill:#c9634e"/></g>
      ${hop(240, 90, 1.1)}${T(160, 40, 'ロクスタ', 'tx')}${T(80, 150, 'ロブスター', 'tx-s')}${T(240, 150, 'イナゴ', 'tx-s')}${A('M140 50L100 70')}${A('M180 50L220 70')}
      ${cap('1つの ことばが 2つに')}`,
  };
  F['ghw-same'] = {
    alt: 'ロブスターも ザリガニも エビや カニと おなじ じっきゃくもくの こうかくるい',
    svg: `<rect x="20" y="40" width="280" height="110" rx="14" style="fill:${C.pale}"/>${T(160, 64, 'じっきゃくもく', 'tx-s')}
      <g transform="translate(90 104) scale(0.8)"><ellipse rx="34" ry="14" style="fill:#c9634e"/><path d="M30 -6L62 -24M30 6L62 24" style="stroke:#9e4535;stroke-width:7;stroke-linecap:round"/></g>${T(90, 140, 'ロブスター', 'tx-s')}
      <g transform="translate(230 104) scale(0.6)"><ellipse rx="30" ry="12" style="fill:#c9634e"/><path d="M26 -6L56 -20M26 6L56 20" style="stroke:#9e4535;stroke-width:6;stroke-linecap:round"/></g>${T(230, 140, 'ザリガニ', 'tx-s')}
      ${cap('ロブスターと ザリガニは なかま')}`,
  };
  F['ghw-look'] = {
    alt: 'ずかんで エビの なかまと バッタの なかまの かたちを くらべる',
    svg: `<rect x="20" y="30" width="280" height="130" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 30V160" style="stroke:${C.gray}"/>
      <g transform="translate(90 96)"><ellipse rx="34" ry="12" style="fill:#e09d62"/>${[0, 1, 2, 3].map(i => `<path d="M${-20 + i * 10} -12v24" style="stroke:#b8784a;stroke-width:1.5"/>`).join('')}</g>${hop(236, 96, 1)}
      ${cap('かたちを くらべよう')}`,
  };
})();
