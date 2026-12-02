// せいでんき（3）: れきし（trivia/static-electricity-history.md）と ことば（trivia/static-electricity-words.md）。
// れきし: かみさまの かみなり → こはく → ギルバート → いおうの たま → グレイの いと → 2しゅるい → ライデンびん → プラスと マイナス
// → たこ → クーロンの はかり → げんない → はくぶつかん → たけおの エレキテル → ねんぴょう → はしもと → みてみよう。
// ことば: しずかな でんき → とどまる → どうでんき → こはく → ブラウン → たたせる → でんし → にほんごの でんき → ほうでん → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, ln, panel, pl, mi, arrow, spark, burst, kid, cross, ok, drop, door, knob } = window.AHA_ST;
  const TL = window.AHA_TIMELINE;
  const box = (x, y, w, h, fill = '#fffdf8', rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill}"/><rect ${ln} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  // ひと（むかしの ひと）。coat の いろ と かみの いろ
  const man = (x, y, s = 1, coat = '#6a7a8a', hair = '#d9d4c7', wig = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-20 60Q-20 20 0 18Q20 20 20 60Z" style="fill:${coat}"/><path ${ln} d="M-20 60Q-20 20 0 18Q20 20 20 60Z"/>
    ${wig ? `<path d="M-17 4Q-20 -20 0 -20Q20 -20 17 4Q20 10 14 14H-14Q-20 10 -17 4Z" style="fill:${hair}"/>` : ''}
    <circle cx="0" cy="0" r="14" style="fill:${C.skin}"/><circle ${ln} cx="0" cy="0" r="14"/>
    ${wig ? '' : `<path d="M-14 -2Q-14 -16 0 -16Q14 -16 14 -2Q8 -9 0 -9Q-8 -9 -14 -2Z" style="fill:${hair}"/>`}
    <circle cx="-5" cy="1" r="1.6" class="coal"/><circle cx="5" cy="1" r="1.6" class="coal"/><path d="M-4 7q4 2 8 0" style="fill:none;stroke:#b36a5e;stroke-width:1.3"/></g>`;
  // こはく
  const amber = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -6Q-18 -24 2 -22Q22 -20 24 -2Q22 18 0 20Q-22 18 -22 -6Z" style="fill:#e0a33a"/><path ${ln} d="M-22 -6Q-18 -24 2 -22Q22 -20 24 -2Q22 18 0 20Q-22 18 -22 -6Z"/><ellipse cx="-8" cy="-10" rx="5" ry="3" style="fill:#fff" opacity="0.5"/></g>`;
  const straw = (x, y, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-9 0H9" style="stroke:#c9a64a;stroke-width:3;stroke-linecap:round"/>`;
  const jar = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -40H22V30Q22 40 12 40H-12Q-22 40 -22 30Z" style="fill:#d7ebf0"/><path d="M-22 -10H22V30Q22 40 12 40H-12Q-22 40 -22 30Z" style="fill:${C.metal}" opacity="0.8"/><path ${ln} d="M-22 -40H22V30Q22 40 12 40H-12Q-22 40 -22 30Z"/><rect x="-14" y="-48" width="28" height="8" rx="2" style="fill:#b0835a"/><path d="M0 -48V-72" style="stroke:#5b5a52;stroke-width:3"/><circle cx="0" cy="-76" r="5" style="fill:${C.metal}"/><circle ${ln} cx="0" cy="-76" r="5"/></g>`;
  const label = (x, y, s, fill = '#fffdf8', w = 0) => { const ww = w || s.length * 13 + 16; return `${box(x - ww / 2, y - 14, ww, 24, fill, 5)}${T(x, y + 3, s, 'tx')}`; };

  // ================= れきし =================
  F['static-electricity-history'] = {
    alt: 'せいでんきが わかって きた れきし。こすった こはくの なぞから、いおうの たまの きかい、でんきを ためる びん、そして にほんの エレキテルへ',
    box: '0 0 320 190',
    svg: `${amber(50, 80, 1.2)}${straw(30, 120, 20)}${straw(56, 124, -10)}
      ${arrow(84, 80, 104, 80, '#5b5a52', 1.6)}
      <circle cx="140" cy="76" r="24" style="fill:#e5d26a"/><circle ${ln} cx="140" cy="76" r="24"/><path d="M110 76H170" style="stroke:#5b5a52;stroke-width:3"/>
      ${arrow(176, 80, 196, 80, '#5b5a52', 1.6)}
      ${jar(226, 96, 0.8)}
      ${arrow(254, 80, 266, 80, '#5b5a52', 1.6)}
      <rect x="270" y="56" width="40" height="44" rx="4" style="fill:#b0835a"/><rect ${ln} x="270" y="56" width="40" height="44" rx="4"/><circle cx="290" cy="70" r="8" style="fill:#d7ebf0"/><path d="M310 90h8" style="stroke:#5b5a52;stroke-width:3"/>
      ${T(50, 150, 'こはく', 'tx-s')}${T(140, 150, 'いおうの たま', 'tx-s')}${T(226, 150, 'ためる びん', 'tx-s')}${T(290, 150, 'エレキテル', 'tx-s')}
      ${T(160, 182, '1600ねん → 1700ねんだい', 'tx')}`,
  };

  F['sh-before'] = {
    alt: 'でんきが わからなかった じだい。かみなりは かみさまの ぶきと かんがえられ、あらしが くると きょうかいの かねを ならして おいはらおうと した',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#dfe3e8', 0.7)}
      <path d="M30 50Q30 26 60 28Q70 10 96 18Q120 8 134 30Q160 30 158 52Z" style="fill:#9aa3ad"/><path ${ln} d="M30 50Q30 26 60 28Q70 10 96 18Q120 8 134 30Q160 30 158 52Z"/>
      <path d="M96 52L84 86H98L86 120L120 76H104L114 52Z" style="fill:${C.spark}"/><path ${ln} d="M96 52L84 86H98L86 120L120 76H104L114 52Z"/>
      ${T(94, 150, 'かみさまの ぶき？', 'tx-s')}
      <path d="M216 170V80L240 50L264 80V170Z" style="fill:#e8dcc4"/><path ${ln} d="M216 170V80L240 50L264 80V170Z"/>
      <path d="M228 106Q228 90 240 90Q252 90 252 106L256 112H224Z" style="fill:${C.spark}"/><path ${ln} d="M228 106Q228 90 240 90Q252 90 252 106L256 112H224Z"/>
      <path d="M266 96q8 -6 0 -14M274 104q14 -12 0 -28" style="fill:none;stroke:#5b5a52;stroke-width:1.6;stroke-linecap:round"/>
      ${T(240, 186, 'かねで おいはらう', 'tx-s')}`,
  };

  F['sh-amber'] = {
    alt: 'こはくを けがわで こすると、わらくずを ひきよせる。タレスが かいたと いわれるが、その はなしは 800ねんほど あとの ほんが もと',
    box: '0 0 320 190',
    svg: `${amber(110, 70, 1.6)}
      <path d="M150 40Q170 30 186 44Q192 60 176 70Q160 74 150 64Z" style="fill:#b0835a"/><path ${ln} d="M150 40Q170 30 186 44Q192 60 176 70Q160 74 150 64Z"/>
      ${arrow(190, 52, 206, 40, '#5b5a52', 1.3)}
      ${straw(92, 136, 30)}${straw(116, 140, -20)}${straw(136, 132, 50)}
      ${arrow(110, 126, 110, 110, '#5b5a52', 1.4)}
      ${box(196, 92, 120, 60, '#fbf3df')}${T(256, 114, 'タレス？', 'tx')}${T(256, 136, '800ねん あとの ほん', 'tx-s')}
      ${T(110, 178, 'こすると わらが つく', 'tx-s')}`,
  };

  F['sh-gilbert'] = {
    alt: '1600ねん、イギリスの ギルバートが ほん『じしゃくに ついて』で、こすると かるい ものを ひきよせる せいしつを「エレクトリケ」と なづけた',
    box: '0 0 320 190',
    svg: `${man(70, 80, 1.2, '#4a4a58', '#b0aa9c')}
      ${box(140, 34, 160, 104, '#efe6d2', 4)}<path d="M220 34V138" style="stroke:#5b5a52;stroke-width:1.5"/>
      ${T(180, 70, 'じしゃく', 'tx-s')}${T(180, 88, 'に ついて', 'tx-s')}${T(260, 70, 'エレク', 'tx')}${T(260, 90, 'トリケ', 'tx')}
      ${T(70, 180, 'ギルバート', 'tx-s')}${T(220, 166, '1600ねん', 'tx')}`,
  };

  F['sh-guericke'] = {
    alt: '1660ねんだい、ドイツの ゲーリケが いおうの たまを つくり、まわしながら こすって でんきを ためた',
    box: '0 0 320 190',
    svg: `<rect x="40" y="150" width="200" height="12" rx="2" style="fill:#b0835a"/><rect ${ln} x="40" y="150" width="200" height="12" rx="2"/>
      <path d="M70 150V80M210 150V80" style="stroke:#7a5a3a;stroke-width:6"/>
      <circle cx="140" cy="80" r="44" style="fill:#e5d26a"/><circle ${ln} cx="140" cy="80" r="44"/>
      <path d="M66 80H230" style="stroke:#5b5a52;stroke-width:4"/><path d="M230 80v24h16" style="fill:none;stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/>
      <path d="M118 128Q130 136 152 130" style="fill:none;stroke:${C.skin};stroke-width:14;stroke-linecap:round"/>
      ${[[118, 54], [150, 46], [168, 70], [128, 96]].map(([x, y]) => mi(x, y, 5)).join('')}
      <path d="M200 30a14 14 0 1 1 -6 -10" style="fill:none;stroke:#5b5a52;stroke-width:1.6"/>${T(270, 36, 'まわす', 'tx-s')}
      ${T(140, 182, 'いおうの たま', 'tx-s')}`,
  };

  F['sh-gray'] = {
    alt: '1729ねん、イギリスの グレイが、でんきが いとを つたわって とおくまで とどく ことを みつけた。きぬの ひもで つりさげた おとこのこにも でんきを つたえた',
    box: '0 0 320 190',
    svg: `<path d="M10 24H310" style="stroke:#b0835a;stroke-width:6"/>
      <path d="M90 24L80 70M150 24L160 70" style="stroke:#c9a77e;stroke-width:1.5"/>
      <g transform="translate(120 84) rotate(90)">${kid(0, 0, 0.9, '#6a98bd')}</g>
      <path d="M40 120Q140 136 300 110" style="fill:none;stroke:#5b5a52;stroke-width:1.6"/>
      ${[[80, 128], [150, 132], [220, 126], [280, 116]].map(([x, y]) => mi(x, y, 4)).join('')}
      ${arrow(230, 138, 280, 132, C.minus, 1.4)}
      ${T(160, 166, 'いとを つたわる', 'tx')}${T(160, 184, '230メートルより とおく', 'tx-s')}`,
  };

  F['sh-dufay'] = {
    alt: '1733ねん、フランスの デュ・フェが、でんきには はんたいの せいしつの 2しゅるいが ある ことを みつけた。ガラスの でんきと じゅしの でんき',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 150, 162, '#e3eef2', 0.7)}${panel(166, 4, 150, 162, '#f6e7c8', 0.7)}
      <rect x="40" y="60" width="78" height="14" rx="6" style="fill:#d7ebf0"/><rect ${ln} x="40" y="60" width="78" height="14" rx="6"/>
      <rect x="200" y="60" width="78" height="14" rx="6" style="fill:#c98a3a"/><rect ${ln} x="200" y="60" width="78" height="14" rx="6"/>
      ${T(79, 30, 'ガラスの でんき', 'tx')}${T(241, 30, 'じゅしの でんき', 'tx')}
      ${straw(110, 120, 30)}${arrow(100, 108, 110, 92, '#5b5a52', 1)}${T(79, 150, 'はじく', 'tx-s')}
      ${straw(230, 98, -20)}${arrow(230, 92, 232, 80, '#5b5a52', 1)}${T(241, 150, 'ひきよせる', 'tx-s')}
      ${T(160, 184, 'おなじ もみがらで ちがう', 'tx-s')}`,
  };

  F['sh-leyden'] = {
    alt: '1745ねんから 1746ねん、でんきを ためる びん（ライデンびん）が できた。ためた でんきに ふれた ミュッセンブルークは うでが ちぎれそうな ショックを うけた',
    box: '0 0 320 190',
    svg: `${jar(110, 110, 1.3)}
      <path d="M180 60Q150 50 120 14" style="fill:none;stroke:${C.skin};stroke-width:12;stroke-linecap:round"/>
      ${spark(118, 12, 112, 4, 2)}${burst(114, 10, 16)}
      ${T(230, 60, 'ビリッ！', 'tx-b')}
      ${T(110, 186, 'ライデンびん', 'tx-s')}${T(250, 120, 'でんきを', 'tx')}${T(250, 140, 'ためられる', 'tx')}`,
  };

  F['sh-franklin'] = {
    alt: '1747ねん、アメリカの フランクリンが てがみに「Bは プラス、Aは マイナス」と かいた',
    box: '0 0 320 190',
    svg: `${man(60, 84, 1.2, '#7a5a3a', '#e8e4da', true)}
      ${box(120, 30, 186, 120, '#f5edd8', 4)}
      ${[54, 74].map(y => `<path d="M136 ${y}h150" style="stroke:#b8b0a0;stroke-width:1.5"/>`).join('')}
      <circle cx="170" cy="112" r="18" style="fill:#fffdf8"/><circle ${ln} cx="170" cy="112" r="18"/>${T(170, 117, 'B', 'tx')}${pl(190, 96, 8)}
      <circle cx="250" cy="112" r="18" style="fill:#fffdf8"/><circle ${ln} cx="250" cy="112" r="18"/>${T(250, 117, 'A', 'tx')}${mi(270, 96, 8)}
      ${T(60, 180, 'フランクリン', 'tx-s')}${T(213, 172, '1747ねんの てがみ', 'tx-s')}`,
  };

  F['sh-kite'] = {
    alt: '1752ねん 6がつ、フランクリンは かみなりぐもの でんきが ライデンびんの でんきと おなじ ものかを たしかめた。のちに ひらいしんを かんがえた',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#dfe3e8', 0.7)}
      <path d="M150 40Q150 18 180 20Q194 4 220 12Q248 6 256 28Q282 30 278 50Z" style="fill:#9aa3ad"/><path ${ln} d="M150 40Q150 18 180 20Q194 4 220 12Q248 6 256 28Q282 30 278 50Z"/>
      <path d="M120 60L136 80L120 100L104 80Z" style="fill:#fffdf8"/><path ${ln} d="M120 60L136 80L120 100L104 80Z"/>
      <path d="M120 100Q100 140 70 160" style="fill:none;stroke:#5b5a52;stroke-width:1.2"/>
      ${jar(56, 166, 0.45)}
      <path d="M262 180V100l6 -16l6 16V180" style="fill:${C.metal}"/><path ${ln} d="M262 180V100l6 -16l6 16V180"/>
      ${T(236, 120, 'ひらいしん', 'tx-s', 'end')}${T(150, 180, 'おなじ でんき？', 'tx-s')}`,
  };

  F['sh-coulomb'] = {
    alt: '1785ねん、フランスの クーロンは ほそい いとの ねじれで ちいさな ちからを はかる「ねじればかり」で、でんきの ちからが きょりの 2じょうに はんぴれいする ことを しめした',
    box: '0 0 320 190',
    svg: `<path d="M60 170h200" style="stroke:#5b5a52;stroke-width:3"/>
      <path d="M100 170V70Q100 50 160 50Q220 50 220 70V170" style="fill:#e3eef2"/><path ${ln} d="M100 170V70Q100 50 160 50Q220 50 220 70V170"/>
      <path d="M160 10V110" style="stroke:#5b5a52;stroke-width:1.2"/><rect x="152" y="6" width="16" height="10" style="fill:#b0835a"/>
      <path d="M120 110H200" style="stroke:#5b5a52;stroke-width:2.5"/><circle cx="120" cy="110" r="8" style="fill:#f0e2b0"/><circle ${ln} cx="120" cy="110" r="8"/>
      <circle cx="146" cy="140" r="8" style="fill:#f0e2b0"/><circle ${ln} cx="146" cy="140" r="8"/>
      ${pl(120, 96, 5)}${pl(146, 156, 5)}
      <path d="M170 24a10 6 0 1 1 -18 4" style="fill:none;stroke:${C.plus};stroke-width:1.5"/>${T(186, 30, 'ねじれ', 'tx-s', 'start')}
      ${T(270, 100, 'きょり 2ばい', 'tx-s')}${T(270, 118, 'ちから ¼', 'tx-s')}`,
  };

  // げんないの エレキテル（はこと ハンドル）
  const elekiter = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-50" width="80" height="80" rx="4" style="fill:#a8683a"/><rect ${ln} x="-40" y="-50" width="80" height="80" rx="4"/>
    <rect x="-30" y="-40" width="60" height="44" rx="2" style="fill:#c98a52"/><path d="M-30 -18h60" style="stroke:#7a4a2a;stroke-width:1.2"/>
    <circle cx="0" cy="-18" r="10" style="fill:#e5b844"/><circle ${ln} cx="0" cy="-18" r="10"/>
    <path d="M40 -18H58V2" style="fill:none;stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/>
    <path d="M-40 -30H-60" style="stroke:#5b5a52;stroke-width:2"/><circle cx="-62" cy="-30" r="3" style="fill:${C.metal}"/>
    <rect x="-44" y="30" width="88" height="8" rx="2" style="fill:#7a4a2a"/></g>`;

  F['sh-gennai'] = {
    alt: '1776ねん、ひらが げんないは ながさきから もちかえった こわれた エレキテルを もとに、こすって でんきを おこす きかいを つくった。だいみょうやしきで みせものに したり、びょうきを なおす ために つかったり した',
    box: '0 0 320 190',
    svg: `${man(56, 96, 1.2, '#5b6b5a', '#33322e')}
      ${elekiter(190, 100, 1.2)}
      ${spark(114, 64, 92, 60, 2)}${burst(100, 62, 12)}
      ${T(56, 180, 'げんない', 'tx-s')}${T(196, 170, 'エレキテル（1776ねん）', 'tx-s')}`,
  };

  F['sh-gennai-museum'] = {
    alt: 'げんないの いえに つたわった エレキテルは いま ゆうせいはくぶつかんに あり、1997ねんに くにの じゅうようぶんかざいに なった',
    box: '0 0 320 190',
    svg: `${box(30, 30, 260, 130, '#efe6d2', 8)}
      <rect x="60" y="120" width="120" height="30" style="fill:#d9d4c7"/><rect ${ln} x="60" y="120" width="120" height="30"/>
      ${elekiter(120, 86, 0.8)}
      ${box(200, 56, 76, 64, '#fffdf8', 3)}${T(238, 82, 'じゅうよう', 'tx-s')}${T(238, 100, 'ぶんかざい', 'tx-s')}
      ${T(160, 182, 'ゆうせいはくぶつかん（1997ねん）', 'tx-s')}`,
  };

  F['sh-takeo'] = {
    alt: 'さがけん たけおしの エレキテル。ガラスの まるい いたを まわして かわと こすり、でんきを おびさせる。もとは ライデンびんに ためてから ほうでん させた',
    box: '0 0 320 190',
    svg: `<rect x="40" y="160" width="180" height="12" rx="2" style="fill:#b0835a"/><rect ${ln} x="40" y="160" width="180" height="12" rx="2"/>
      <path d="M130 160V40" style="stroke:#7a5a3a;stroke-width:6"/>
      <circle cx="130" cy="90" r="56" style="fill:#d7ebf0" opacity="0.9"/><circle ${ln} cx="130" cy="90" r="56"/>
      <path d="M130 90h40v26" style="fill:none;stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/>
      <rect x="64" y="80" width="12" height="22" rx="2" style="fill:#8a5a3a"/><rect ${ln} x="64" y="80" width="12" height="22" rx="2"/>${T(56, 70, 'かわ', 'tx-s', 'end')}
      ${jar(270, 140, 0.55)}<path d="M186 50Q230 40 270 96" style="fill:none;stroke:#5b5a52;stroke-width:1.5;stroke-dasharray:4 3"/>
      ${T(270, 186, 'ライデンびん', 'tx-s')}${T(130, 186, 'ガラスの いた', 'tx-s')}`,
  };

  F['sh-timeline'] = TL([
    { y: 'まえ600？', t: 'タレス（と つたえられる）', t2: 'こはくが わらを ひきよせる', c: 'yellow' },
    { y: '1600', t: 'ギルバート', t2: '「エレクトリケ」と なづける', c: 'orange' },
    { y: '1660ごろ', t: 'ゲーリケ', t2: 'いおうの たまの きかい', c: 'yellow' },
    { y: '1729', t: 'グレイ', t2: 'いとを つたわる でんき', c: 'blue' },
    { y: '1733', t: 'デュ・フェ', t2: '2しゅるいの でんき', c: 'blue' },
    { y: '1745', t: 'クライストたち', t2: 'ためる ライデンびん', c: 'green' },
    { y: '1747', t: 'フランクリン', t2: 'プラスと マイナス', c: 'red' },
    { y: '1776', t: 'ひらが げんない', t2: 'エレキテルを つくる', c: 'brown' },
    { y: '1785', t: 'クーロン', t2: 'でんきの ちからを はかる', c: 'purple' },
  ], 'せいでんきの ねんぴょう。タレスの こはく、ギルバート、ゲーリケ、グレイ、デュ・フェ、ライデンびん、フランクリン、ひらが げんない、クーロン');

  F['sh-hashimoto'] = {
    alt: 'おおさかの らんがくしゃ はしもと そうきち（1763〜1836ねん）は、せいでんきを にほんで はじめて かがくてきに しらべ、「にほんの でんきがくの そ」と よばれた',
    box: '0 0 320 170',
    svg: `${man(70, 70, 1.1, '#4a5a6a', '#33322e')}
      ${box(130, 30, 170, 100, '#efe6d2', 4)}
      ${T(215, 64, 'にほんの', 'tx')}${T(215, 86, 'でんきがくの そ', 'tx')}
      ${T(70, 164, 'はしもと そうきち', 'tx-s')}${T(215, 150, 'おおさか', 'tx-s')}`,
  };

  F['sh-look-battery'] = {
    alt: 'かんでんちの「＋」と「−」の しるしを みる。1747ねんに フランクリンが かいた プラスと マイナスと おなじ よびかた',
    box: '0 0 320 180',
    svg: `<rect x="60" y="56" width="190" height="56" rx="8" style="fill:${C.green}"/><rect x="60" y="56" width="44" height="56" rx="8" style="fill:#d9d4c7"/><rect ${ln} x="60" y="56" width="190" height="56" rx="8"/>
      <rect x="250" y="72" width="12" height="24" rx="3" style="fill:${C.metal}"/><rect ${ln} x="250" y="72" width="12" height="24" rx="3"/>
      <text class="tx-w" x="228" y="92" text-anchor="middle" style="font-size:22px">＋</text>
      <text class="tx-k" x="82" y="93" text-anchor="middle" style="font-size:22px">−</text>
      ${T(256, 132, 'プラス', 'tx')}${T(64, 132, 'マイナス', 'tx')}
      ${T(160, 30, '1747ねんと おなじ よびかた', 'tx-s')}${T(160, 166, 'ぶんかい しない', 'tx-s')}`,
  };

  F['sh-look-museum'] = {
    alt: 'はくぶつかんで エレキテルを みかけたら、どこを まわして こするのか、うまれた でんきが どこへ いくのかを さがす',
    box: '0 0 320 180',
    svg: `${box(20, 30, 180, 120, '#efe6d2', 8)}${elekiter(110, 98, 0.9)}
      <circle cx="162" cy="82" r="16" style="fill:none;stroke:${C.plus};stroke-width:2.5"/>
      <circle cx="56" cy="70" r="12" style="fill:none;stroke:${C.minus};stroke-width:2.5"/>
      ${T(256, 70, 'まわす ところ', 'tx-s')}${T(256, 110, 'でんきの でぐち', 'tx-s')}
      <path d="M180 74L216 66" class="ln thin s-soft"/><path d="M46 80Q60 140 216 108" class="ln thin s-soft" style="fill:none"/>
      ${T(110, 172, 'みつけて みよう', 'tx-s')}`,
  };

  // ================= ことば =================
  F['static-electricity-words'] = {
    alt: '「せいでんき」の「せい」は「しずか」の じ。うごかない でんきの こと',
    box: '0 0 320 180',
    svg: `${box(24, 30, 80, 80, '#f0e2b0', 8)}<text class="tx-b" x="64" y="84" text-anchor="middle" style="font-size:44px">静</text>
      ${box(120, 30, 80, 80, '#fffdf8', 8)}<text class="tx-b" x="160" y="84" text-anchor="middle" style="font-size:44px">電</text>
      ${box(216, 30, 80, 80, '#fffdf8', 8)}<text class="tx-b" x="256" y="84" text-anchor="middle" style="font-size:44px">気</text>
      ${T(64, 134, 'しずか', 'tx')}${T(160, 160, 'うごかない でんき', 'tx-b')}`,
  };

  F['sw-sei'] = {
    alt: 'じしょでは、せいでんきは「ものに たまった まま うごかない でんき」。1886ねんの こうがくの ことばの じしょにも のって いる',
    box: '0 0 320 170',
    svg: `${box(20, 24, 130, 110, '#efe6d2', 4)}<path d="M85 24V134" style="stroke:#5b5a52;stroke-width:1.2"/>
      ${T(52, 70, 'じしょ', 'tx-s')}${T(118, 70, 'せい', 'tx-s')}${T(118, 88, 'でんき', 'tx-s')}
      <rect x="180" y="70" width="120" height="22" rx="3" style="fill:#cfe0ea"/><rect ${ln} x="180" y="70" width="120" height="22" rx="3"/>
      ${[196, 222, 248, 274].map(x => mi(x + 4, 81, 6)).join('')}
      ${T(240, 50, 'たまった まま', 'tx')}${T(240, 120, 'うごかない', 'tx')}
      ${T(85, 160, '1886ねんの じしょにも', 'tx-s')}`,
  };

  F['sw-stay'] = {
    alt: 'でんきを とおさない ものには、でんきが うごかずに とどまる。だから「せい」でんき',
    box: '0 0 320 150',
    svg: `<rect x="30" y="60" width="160" height="34" rx="4" style="fill:#e3aab2"/><rect ${ln} x="30" y="60" width="160" height="34" rx="4"/>
      ${[56, 92, 128, 164].map(x => mi(x, 77, 7)).join('')}
      ${cross(110, 120, 6)}${T(130, 124, 'うごかない', 'tx-s', 'start')}
      ${T(255, 70, 'とどまる', 'tx')}${T(255, 92, '→「せい」', 'tx')}
      ${T(110, 40, 'でんきを とおさない もの', 'tx-s')}`,
  };

  F['sw-dou'] = {
    alt: 'せいでんきは たまった まま うごかない でんき。どうでんきは うごいて でんりゅうに なる でんき',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 150, 172, '#fbf3df', 0.8)}${panel(166, 4, 150, 172, '#e3eef2', 0.8)}
      <text class="tx-b" x="79" y="40" text-anchor="middle">静</text><text class="tx-b" x="241" y="40" text-anchor="middle">動</text>
      <rect x="24" y="80" width="110" height="24" rx="3" style="fill:#cfe0ea"/><rect ${ln} x="24" y="80" width="110" height="24" rx="3"/>${[44, 68, 92, 116].map(x => mi(x, 92, 6)).join('')}
      <path d="M186 92H296" style="stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>${[204, 236, 268].map(x => mi(x, 92, 6)).join('')}${arrow(206, 116, 280, 116, C.minus, 1.6)}
      ${T(79, 150, 'せいでんき', 'tx')}${T(241, 150, 'どうでんき', 'tx')}${T(241, 168, '（でんりゅう）', 'tx-s')}`,
  };

  F['sw-amber'] = {
    alt: 'えいごの エレクトリックは、ラテンごを とおって、こはくを あらわす ギリシャごの エーレクトロンから。かがやく たいようの エーレクトールとは しんせきの ことば',
    box: '0 0 320 190',
    svg: `${amber(60, 70, 1.5)}${T(60, 124, 'エーレクトロン', 'tx-s')}${T(60, 140, '（こはく）', 'tx-s')}
      ${arrow(110, 70, 140, 70, '#5b5a52', 1.6)}
      ${label(220, 70, 'エレクトリック', '#f0e2b0', 120)}
      <circle cx="250" cy="126" r="14" style="fill:${C.spark}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(d => { const a = d * Math.PI / 180; return `<path d="M${(250 + Math.cos(a) * 18).toFixed(1)} ${(126 + Math.sin(a) * 18).toFixed(1)}L${(250 + Math.cos(a) * 24).toFixed(1)} ${(126 + Math.sin(a) * 24).toFixed(1)}" style="stroke:${C.sparkD};stroke-width:2;stroke-linecap:round"/>`; }).join('')}
      ${T(250, 166, 'エーレクトール', 'tx-s')}${T(250, 182, '（かがやく たいよう）', 'tx-s')}
      <path d="M104 100Q160 118 222 124" style="fill:none;stroke:#b0aa9c;stroke-width:1.4;stroke-dasharray:4 3"/>${T(160, 100, 'しんせき', 'tx-s')}`,
  };

  F['sw-browne'] = {
    alt: '1600ねんに ギルバートが「エレクトリケ」と なづけ、それを えいごの「エレクトリシティ」に したのは トーマス・ブラウンと いわれる。はじめて つかわれたのは 1646ねん',
    box: '0 0 320 170',
    svg: `${label(80, 50, 'エレクトリケ', '#f0e2b0', 120)}${T(80, 82, '1600 ギルバート', 'tx-s')}
      ${arrow(146, 50, 170, 50, '#5b5a52', 1.6)}
      ${label(244, 50, 'エレクトリシティ', '#fbe0d0', 136)}${T(244, 82, '1646 ブラウン？', 'tx-s')}
      ${amber(80, 128, 0.9)}${straw(104, 150, 20)}${T(160, 136, 'こすると ひきよせる ちから', 'tx-s', 'start')}`,
  };

  F['sw-static'] = {
    alt: 'スタティックは ギリシャごの スタティコス（たたせる、おもさを はかるのが うまい）から。せいでんきの いみで つかわれたのは 1838ねん',
    box: '0 0 320 170',
    svg: `<path d="M60 130V60" style="stroke:#5b5a52;stroke-width:5;stroke-linecap:round"/><path d="M40 130H80" style="stroke:#5b5a52;stroke-width:5;stroke-linecap:round"/>
      <path d="M30 60H90" style="stroke:#5b5a52;stroke-width:3"/><path d="M30 60L22 86H38Z M90 60L82 86H98Z" style="fill:#e5b844"/><path ${ln} d="M30 60L22 86H38Z M90 60L82 86H98Z"/>
      ${T(60, 156, 'はかる', 'tx-s')}
      ${label(220, 50, 'スタティコス', '#f0e2b0', 120)}${T(220, 82, 'たたせる・はかる', 'tx-s')}
      ${arrow(220, 94, 220, 112, '#5b5a52', 1.4)}
      ${T(220, 134, 'スタティック', 'tx')}${T(220, 154, '1838 せいでんきの いみに', 'tx-s')}`,
  };

  F['sw-electron'] = {
    alt: 'エレクトロン（でんし）は、1891ねんに ストーニーが ていあんした ことば。エレクトリックの エレクトルに、イオンなどの おわりの オンを つけた',
    box: '0 0 320 160',
    svg: `${label(60, 50, 'エレクトル', '#f0e2b0', 100)}<text class="tx-b" x="122" y="56" text-anchor="middle">＋</text>${label(160, 50, 'オン', '#e3eef2', 56)}
      ${arrow(196, 50, 214, 50, '#5b5a52', 1.6)}${label(262, 50, 'エレクトロン', '#cfe0ea', 96)}
      ${T(60, 82, '（でんきの）', 'tx-s')}${T(160, 82, '（イオンの おわり）', 'tx-s')}
      ${mi(262, 112, 14)}${T(160, 150, '1891ねん ストーニー', 'tx-s')}`,
  };

  F['sw-japanese'] = {
    alt: 'にほんごの でんき。「でん」は もともと いなずまの じ。えどじだいは オランダごから エレキテルと よび、1854ねんに かわもと こうみんが「でんき」に あらためた',
    box: '0 0 320 180',
    svg: `${box(20, 30, 84, 84, '#fffdf8', 8)}<text class="tx-b" x="62" y="88" text-anchor="middle" style="font-size:44px">電</text>
      <path d="M126 32L114 62H126L116 92L144 54H130L138 32Z" style="fill:${C.spark}"/><path ${ln} d="M126 32L114 62H126L116 92L144 54H130L138 32Z"/>
      ${T(62, 136, 'いなずま', 'tx-s')}
      ${label(232, 50, 'エレキテル', '#f6e7c8', 110)}${arrow(232, 66, 232, 90, '#5b5a52', 1.4)}${label(232, 108, 'でんき', '#f0e2b0', 80)}
      ${T(232, 144, '1854ねん かわもと こうみん', 'tx-s')}${T(232, 162, '（オランダごから）', 'tx-s')}`,
  };

  F['sw-houden'] = {
    alt: 'ほうでんの 3つの いみ。1 でんちから でんきを だす。2 でんきを おびた ものが でんきを うしなう。3 でんきを とおさない くうきに でんきが ながれる。ドアの バチッは 2と 3',
    box: '0 0 320 200',
    svg: `${box(10, 10, 96, 120, '#eef3e6')}${box(112, 10, 96, 120, '#fbf3df')}${box(214, 10, 96, 120, '#e3eef2')}
      ${T(58, 32, '1', 'tx-b')}${T(160, 32, '2', 'tx-b')}${T(262, 32, '3', 'tx-b')}
      <rect x="44" y="52" width="28" height="50" rx="4" style="fill:${C.green}"/><rect ${ln} x="44" y="52" width="28" height="50" rx="4"/>${arrow(76, 76, 96, 76, '#5b5a52', 1.4)}
      ${T(58, 120, 'でんち', 'tx-s')}
      <rect x="130" y="66" width="60" height="18" rx="3" style="fill:#cfe0ea"/><rect ${ln} x="130" y="66" width="60" height="18" rx="3"/>${mi(146, 60, 5)}${arrow(172, 58, 188, 46, C.minus, 1.3)}
      ${T(160, 120, 'うしなう', 'tx-s')}
      ${knob(240, 76, 8)}${spark(254, 76, 286, 76, 2.2)}
      ${T(262, 120, 'くうきを こえる', 'tx-s')}
      ${T(160, 160, 'ドアの バチッは', 'tx')}${T(160, 182, '2と 3', 'tx-b')}`,
  };

  F['sw-look'] = {
    alt: 'ガソリンスタンドの きゅうゆきや でんかせいひんの せつめいしょで「静電気」の もじを みつけたら、「静」の じを みる。シートに さわるのは おとなで、こどもは くるまの なかから みる',
    box: '0 0 320 190',
    svg: `<rect x="40" y="30" width="110" height="150" rx="6" style="fill:#e8dcc4"/><rect ${ln} x="40" y="30" width="110" height="150" rx="6"/>
      <rect x="56" y="44" width="78" height="40" rx="3" style="fill:#fffdf8"/><rect ${ln} x="56" y="44" width="78" height="40" rx="3"/>
      <text class="tx" x="95" y="70" text-anchor="middle" style="font-size:16px">静電気</text>
      <circle cx="95" cy="70" r="0" />
      <rect x="64" y="100" width="62" height="36" rx="4" class="coal"/>${T(95, 154, 'シート', 'tx-s')}
      <rect x="190" y="90" width="110" height="60" rx="14" style="fill:#6a98bd"/><rect ${ln} x="190" y="90" width="110" height="60" rx="14"/><rect x="204" y="100" width="40" height="26" rx="4" style="fill:#e3eef2"/>
      ${kid(224, 118, 0.5)}
      <circle cx="74" cy="68" r="14" style="fill:none;stroke:${C.plus};stroke-width:2.5"/>
      ${T(245, 176, 'こどもは くるまから', 'tx-s')}${T(245, 60, '「静」の じ', 'tx')}`,
  };
})();
