// すべりだいの絵（sld- ぜんぶ：きほん・まさつ・あつさ・すきま・れきし・ことば）。部品は figures-kit2.js。
// 色の約束：すべる めん＝だいだい、わく・かいだん・てすり＝あお、おどりば＝うすきいろ、じめん＝ちゃいろ、
// きけん・ちゅうい＝あか、あつさ＝あか と だいだい、まさつの ちから＝みどり、ひっぱる ちから＝むらさき。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, star, ng, ok, chip, bar, say, sun } = window.AHA_KIT2;
  // たての ねんぴょう（figures-history.js の timeline と おなじ かたち。よみこむ じゅんばんに よらないように ここに おく）
  const timeline = (events, alt) => { const gap = 46, h = 30 + events.length * gap;
    return { alt, box: `0 0 320 ${h}`, svg: `<path class="ln thin s-soft" d="M96 24V${h - 18}"/>` + events.map((e, i) => { const y = 34 + i * gap;
      return `${T(84, y + 5, e.y, 'tx', 'end')}<circle class="${e.c || 'yellow'}" cx="96" cy="${y}" r="7"/><circle class="ln thin" cx="96" cy="${y}" r="7"/>${T(112, e.t2 ? y - 2 : y + 5, e.t, 'tx-s', 'start')}${e.t2 ? T(112, y + 14, e.t2, 'tx-s', 'start') : ''}`; }).join('') }; };
  const BED = C.orange, FR = C.blue, DECK = C.pale, GR = C.brown;
  const ground = (y = 172, x0 = 14, x1 = 306) => `<path d="M${x0} ${y}H${x1}" style="stroke:${GR};stroke-width:3;stroke-linecap:round"/>`;
  // よこから みた すべりだい。x,y は かいだんの あしもと。はば 約200、たかさ 約130。
  // o.bed: すべる めんの いろ、o.hi: 'ladder'|'deck'|'start'|'bed'|'exit' を あかい てんせんで かこむ、o.wood: きの いろ
  const slide = (x, y, s = 1, o = {}) => {
    const fr = o.wood ? C.brown : (o.fr || FR), bed = o.bed || (o.wood ? '#d9b382' : BED);
    const rings = { ladder: [17, -52, 26, 58], deck: [22, -110, 34, 22], start: [52, -100, 20, 16], bed: [96, -60, 34, 34], exit: [176, -16, 28, 14] };
    const hl = o.hi ? (Array.isArray(o.hi) ? o.hi : [o.hi]).map(k => { const [cx, cy, rx, ry] = rings[k]; return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>`; }).join('') : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M4 0V-104M30 0V-104M40 -100V0" style="stroke:${fr};stroke-width:5;stroke-linecap:round"/>
      ${[-20, -40, -60, -80].map(v => `<path d="M4 ${v}H30" style="stroke:${fr};stroke-width:4"/>`).join('')}
      <rect x="-2" y="-106" width="48" height="8" rx="2" style="fill:${DECK};stroke:${fr};stroke-width:2"/>
      <path d="M0 -106V-130M42 -106V-130M0 -130H42M0 -118H42" style="stroke:${fr};stroke-width:3.5;stroke-linecap:round"/>
      <path d="M120 -40V0M190 -16V0" style="stroke:${fr};stroke-width:4;stroke-linecap:round"/>
      <path d="M44 -112L140 -38Q150 -30 164 -30H200" style="fill:none;stroke:${fr};stroke-width:3"/>
      <path d="M42 -100L142 -24Q152 -16 166 -16H200" style="fill:none;stroke:${bed};stroke-width:9;stroke-linecap:round"/>
      ${hl}</g>`;
  };
  // すべって いる こども（ななめ 37ど）。x,y は おしりの いち
  const rider = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <g transform="rotate(37)"><path d="M0 0H30" style="stroke:${C.pants};stroke-width:9;stroke-linecap:round"/></g>
      <path d="M0 0L-6 -24" style="stroke:${o.shirt || C.shirt};stroke-width:14;stroke-linecap:round"/>
      <path d="M-4 -18L12 -6" style="stroke:${C.skin};stroke-width:5;stroke-linecap:round"/>
      ${face(-8, -40, 0.62, { mouth: o.mouth || 'open', hair: o.hair })}</g>`;
  // ひも（なみせん）
  const cord = (x, y, len = 40, col = C.red) => { let d = `M${x} ${y}`; for (let i = 0; i < len / 8; i++) d += `q4 ${i % 2 ? 4 : -4} 8 0`; return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:2.5;stroke-linecap:round"/>`; };
  const thermo = (x, y, h, lvl, col = C.red) => `<rect x="${x - 7}" y="${y - h}" width="14" height="${h}" rx="7" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="${x - 3}" y="${y - lvl}" width="6" height="${lvl}" rx="3" style="fill:${col}"/><circle cx="${x}" cy="${y + 4}" r="9" style="fill:${col};stroke:${C.gray};stroke-width:2"/>`;
  const heat = (x, y, n = 3, col = C.red) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 14} ${y}q-6 -8 0 -16t0 -16" style="fill:none;stroke:${col};stroke-width:2.5;stroke-linecap:round"/>`).join('');
  const hand = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M0 0h26q6 0 6 6v4q0 6 -6 6h-26z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.5"/><path d="M26 2h14q4 0 4 3t-4 3h-14M26 9h12q4 0 4 3t-4 3h-12" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.5"/><rect x="-20" y="-2" width="22" height="20" rx="4" style="fill:${C.shirt}"/></g>`;
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 0Q0 -12 16 0Q0 12 -16 0Z" style="fill:#ffffff;stroke:#5b4636;stroke-width:2"/><circle r="5" style="fill:#5b4636"/></g>`;
  const block = (x, y, w, h, rot, fill = C.yellow) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="3" transform="rotate(${rot} ${x} ${y})" style="fill:${fill};stroke:#5b4636;stroke-width:1.5"/>`;
  const sign = (x, y, w, txt, col = C.red) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="30" rx="5" style="fill:#ffffff;stroke:${col};stroke-width:3"/>${T(x, y + 20, txt, 'tx-s')}<path d="M${x} ${y + 30}V${y + 58}" style="stroke:${C.gray};stroke-width:4"/>`;

  // =================== きほん ===================
  F['slide-basics'] = {
    alt: 'こうえんの すべりだい。かいだんを のぼって、てっぺんから すわって すべりおりる',
    svg: `${ground()}${slide(56, 172, 1)}${rider(146, 112, 1)}
      ${cap('のぼって、すわって すべる')}`,
  };
  F['sld-parts'] = {
    alt: 'すべりだいの ぶぶん。かいだん、てっぺんの おどりば、すべりだし、すべる めん、でぐち',
    svg: `${ground(168)}${slide(64, 168, 1)}
      ${T(54, 120, 'かいだん', 'tx-s', 'end')}${L('M56 116L66 116')}
      ${T(86, 24, 'おどりば', 'tx-s')}${L('M86 30L86 52')}
      ${T(174, 40, 'すべりだし', 'tx-s')}${L('M142 44L120 66')}
      ${T(220, 90, 'すべる めん', 'tx-s', 'start')}${L('M218 86L190 104')}
      ${T(296, 128, 'でぐち', 'tx-s')}${L('M292 134L252 150')}
      ${cap('5つの ぶぶんで できて いる')}`,
  };
  F['sld-count'] = {
    alt: 'まちの こうえんの ゆうぐ やく39まんの うち、いちばん おおいのは ブランコ、2ばんめが すべりだい、3ばんめが すなば（2019ねんど）',
    svg: `${bar(110, 40, 190, 26, C.blue, 'ブランコ', '')}${T(205, 58, '54384', 'tx-w')}
      ${bar(110, 80, 178, 26, BED, 'すべりだい', '')}${T(199, 98, '50992', 'tx-w')}
      ${bar(110, 120, 173, 26, C.brown, 'すなば', '')}${T(196, 138, '49595', 'tx-w')}
      ${cap('すべりだいは 2ばんめに おおい')}`,
  };
  F['sld-kinder'] = {
    alt: 'むかしの しらべで、ようちえん 169えんの うち 92％に すべりだいが あった。いまも ほいくえんで いちばん おおい ゆうぐ',
    svg: `${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${44 + (i % 5) * 58} ${i < 5 ? 66 : 128})"><path d="M-18 14V-14L0 -28L18 -14V14Z" style="fill:${i < 9 ? BED : C.grayL};stroke:${C.gray};stroke-width:1.5"/></g>`).join('')}
      ${T(160, 30, '10えんの うち 9えんに すべりだい', 'tx-s')}
      ${cap('ほとんどの えんに ある')}`,
  };
  F['sld-age'] = {
    alt: 'こうえんの ゆうぐは だいたい 3さいから 12さいの こども むけ。しょうがっこうに はいる まえの こは おとなと いっしょに',
    svg: `<rect x="30" y="64" width="260" height="20" rx="10" style="fill:${C.grayL}"/>
      <rect x="30" y="64" width="80" height="20" rx="10" style="fill:${C.pink}"/><rect x="110" y="64" width="180" height="20" rx="10" style="fill:${C.waterL}"/>
      ${T(30, 104, '3さい', 'tx-s')}${T(110, 104, '6さい', 'tx-s')}${T(290, 104, '12さい', 'tx-s')}
      ${T(70, 52, 'ようじ', 'tx-s')}${T(200, 52, 'じどう', 'tx-s')}
      ${adult(56, 118, 0.42)}${kid(82, 134, 0.38)}${kid(200, 128, 0.44, { shirt: C.green })}
      ${cap('ちいさい こは おとなと いっしょ')}`,
  };
  F['sld-risk'] = {
    alt: 'リスクは こどもが じぶんで わかる あぶなさで、ちょうせんの たのしさに なる。ハザードは こどもが きづけない あぶなさで、とりのぞく',
    svg: `${box(14, 24, 140, 142, '#e7f1ea')}${box(166, 24, 140, 142, '#f6e2dc')}
      ${T(84, 46, 'リスク', 'tx')}${T(84, 64, 'じぶんで わかる', 'tx-s')}${slide(36, 150, 0.4)}${say(90, 82, 56, 28, '', 70, 100)}${T(118, 101, 'よし！', 'tx-s')}
      ${T(236, 46, 'ハザード', 'tx')}${T(236, 64, 'きづけない', 'tx-s')}
      <rect x="196" y="100" width="80" height="10" style="fill:${C.gray}"/><rect x="226" y="98" width="10" height="14" style="fill:#f6e2dc"/>${cord(214, 120, 40)}<path d="M231 112V124" style="stroke:${C.red};stroke-width:2.5"/>
      ${T(236, 148, 'こわれた ところ', 'tx-s')}
      ${cap('きづけない あぶなさは とりのぞく')}`,
  };
  F['sld-ways'] = {
    alt: 'こどもは いろいろな すべりかたを おもいつく。ふたりで すべる、おなかを したに して あたまから すべる',
    svg: `${ground(176)}${slide(14, 176, 0.62)}${rider(88, 136, 0.62)}${rider(100, 145, 0.62, { shirt: C.green, hair: 'pony' })}
      ${T(76, 50, 'ふたりで', 'tx-s')}
      ${slide(164, 176, 0.62)}<g transform="translate(222 130) rotate(37)"><rect x="-18" y="-8" width="40" height="14" rx="6" style="fill:${C.shirt}"/><path d="M-18 -1H-36" style="stroke:${C.pants};stroke-width:8;stroke-linecap:round"/>${face(32, -4, 0.5, { mouth: 'open' })}</g>
      ${T(236, 50, 'あたまから', 'tx-s')}
      ${cap('いろいろな あそびかたを する')}`,
  };
  F['sld-climb'] = {
    alt: 'すべる めんを かけあがると、うえから すべって きた こと ぶつかって おちる ことが ある',
    svg: `${ground()}${slide(50, 172, 1)}${rider(112, 82, 0.8, { shirt: C.green })}
      <g transform="translate(172 140)"><path d="M0 0L6 -22" style="stroke:${C.shirt};stroke-width:12;stroke-linecap:round"/><path d="M0 0L-10 10M2 0L12 6" style="stroke:${C.pants};stroke-width:6;stroke-linecap:round"/>${face(8, -36, 0.55, { mouth: 'o' })}</g>
      ${A('M196 110L160 82')}${star(146, 108, 10, C.red)}
      ${cap('したから のぼると ぶつかる')}`,
  };
  F['sld-float'] = {
    alt: 'すべりだいの きゅうな ところに さしかかると、エレベーターが うごきだす ときと おなじように おなかが フワッと する',
    svg: `${ground(170, 14, 186)}${slide(14, 170, 0.78)}${rider(64, 82, 0.7)}${T(30, 46, 'フワッ', 'tx')}
      <rect x="214" y="40" width="80" height="124" rx="4" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><path d="M254 40V164" style="stroke:${C.gray};stroke-width:2"/>
      ${A('M234 70V110')}${T(254, 32, 'エレベーター', 'tx-s')}${T(276, 100, 'フワッ', 'tx-s')}
      ${cap('うごきが かわる いっしゅん')}`,
  };
  F['sld-look'] = {
    alt: 'すべりだいを よこから みて、5つの ぶぶんを さがし、でぐちで かたむきが どう かわるかを みる',
    svg: `${ground()}${slide(40, 172, 1, { hi: 'exit' })}${eye(272, 70)}<path d="M262 82L232 146" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>
      ${cap('でぐちの かたむきを よこから みる')}`,
  };

  // =================== まさつ（しくみ） ===================
  F['slide-friction'] = {
    alt: 'さかの うえの はこ。さかに そって したへ ひっぱる ちからと、うごきを じゃまする まさつの ちからが くらべっこ を して いる',
    svg: `<path d="M30 170L290 170L30 46Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>
      ${block(140, 116, 50, 34, 25.5)}
      ${A('M152 118L196 139')}<path d="M152 118L196 139" style="fill:none;stroke:${C.purple};stroke-width:4;stroke-linecap:round"/>
      <path d="M124 104L86 86" style="fill:none;stroke:${C.green};stroke-width:4;stroke-linecap:round"/>
      ${T(232, 132, 'ひっぱる', 'tx-s')}${T(72, 74, 'まさつ', 'tx-s')}
      ${cap('ひっぱる ちから と まさつ')}`,
  };
  F['sld-pull'] = {
    alt: 'さかが きゅうな ほど、おもさの うち さかに そって したへ ひっぱる ぶんが おおきく なる',
    svg: `<path d="M20 160H150L20 120Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${block(78, 142, 30, 22, 17)}<path d="M86 146L118 156" style="stroke:${C.purple};stroke-width:4;stroke-linecap:round"/>
      ${T(85, 182, 'ゆるい さか', 'tx-s')}
      <path d="M170 160H300L170 50Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${block(226, 108, 30, 22, 40)}<path d="M234 114L276 150" style="stroke:${C.purple};stroke-width:5;stroke-linecap:round"/>
      ${T(235, 182, 'きゅうな さか', 'tx-s')}
      ${T(160, 30, 'きゅうな ほど つよく ひっぱる', 'tx')}`,
  };
  F['sld-rough'] = {
    alt: 'つるつるに みえる めんも、おおきく すると でこぼこ。でっぱりが ふれあう ところで、つぶどうしが ひきあって まさつに なる',
    svg: `<path d="M30 110l20 -10 16 8 18 -12 22 12 14 -8 20 10 18 -10 22 12 16 -8 20 10 18 -10 26 10V90H30Z" style="fill:${C.yellow};stroke:#5b4636;stroke-width:1.5"/>
      <path d="M30 116l18 8 20 -10 16 12 20 -8 18 10 22 -12 16 10 20 -8 18 10 20 -10 22 8 20 -6V170H30Z" style="fill:${BED};stroke:#5b4636;stroke-width:1.5"/>
      ${[66, 128, 192, 258].map(x => `<circle cx="${x}" cy="112" r="8" style="fill:none;stroke:${C.green};stroke-width:3"/>`).join('')}
      ${T(160, 70, 'ふく', 'tx-s')}${T(160, 150, 'すべる めん', 'tx-s')}
      ${cap('ふれあう ところが ひきあう')}`,
  };
  F['sld-start'] = {
    alt: 'とまって いる ものを うごかしはじめる ときの ほうが、うごきつづける ときより おおきな ちからが いる',
    svg: `${bar(130, 54, 160, 30, C.green, 'とまってる とき', '')}${bar(130, 104, 90, 30, C.green, 'うごいてる とき', '')}
      ${T(210, 74, 'おおきい', 'tx-w')}${T(175, 124, 'ちいさい', 'tx-w')}
      ${T(160, 30, 'まさつの おおきさ', 'tx')}
      ${cap('すべりだせば すべりつづける')}`,
  };
  F['sld-angle'] = {
    alt: 'ほんの うえに コインを のせて、ほんを ゆっくり かたむける。ある かたむきで コインが すべりだす',
    svg: `<path d="M40 160L250 160" style="stroke:${C.gray};stroke-width:3"/>
      <g transform="rotate(-24 60 156)"><rect x="60" y="140" width="190" height="16" rx="3" style="fill:${C.blue}"/><ellipse cx="190" cy="137" rx="16" ry="5" style="fill:${C.yellow};stroke:#a07a2a;stroke-width:1.5"/></g>
      <path d="M110 158A50 50 0 0 0 106 136" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(116, 152, 'かたむき', 'tx-s', 'start')}${T(250, 70, 'コイン', 'tx-s')}
      ${cap('どの かたむきで すべりだす？')}`,
  };
  F['sld-pairs'] = {
    alt: 'まさつの おおきさは ものの くみあわせで ちがう。ゴムと かわいた コンクリートは おおきく、あぶらを さした てつどうしや こおりは ちいさい',
    svg: `${bar(140, 34, 150, 22, C.green, 'ゴムと コンクリ', '')}${bar(140, 66, 75, 22, C.green, 'きと き', '')}${bar(140, 98, 90, 22, C.green, 'てつと てつ', '')}${bar(140, 130, 15, 22, C.green, 'くつと こおり', '')}
      ${T(296, 50, '1', 'tx-s', 'end')}${T(224, 82, '0.5', 'tx-s', 'start')}${T(238, 114, '0.6', 'tx-s', 'start')}${T(164, 146, '0.1', 'tx-s', 'start')}
      ${cap('くみあわせで まさつが ちがう')}`,
  };
  F['sld-steady'] = {
    alt: 'さかの かたむきが まさつと ちょうど つりあうと、おなじ はやさで すべる。もっと きゅうだと どんどん はやく なる',
    svg: `<path d="M20 150H150L20 90Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${block(70, 126, 26, 18, 25)}${A('M94 132L122 145')}${T(85, 176, 'おなじ はやさ', 'tx-s')}
      <path d="M170 150H300L170 46Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${block(210, 88, 26, 18, 38.6)}${A('M232 104L254 122')}${A('M258 126L290 152')}${T(235, 176, 'どんどん はやく', 'tx-s')}
      ${cap('かたむきで はやさが かわる')}`,
  };
  F['sld-exit'] = {
    alt: 'すべる めんの さいごは ゆるやかに なって、でぐちで はやさが おちて とまれるように つくって ある',
    svg: `${ground()}${slide(40, 172, 1, { hi: 'exit' })}${rider(212, 146, 0.72)}
      ${A('M150 120L190 140')}${T(268, 120, 'ゆっくり', 'tx-s')}
      ${cap('でぐちで とまれるように')}`,
  };
  F['sld-train'] = {
    alt: 'てつの しゃりんと てつの レールは まさつが ちいさく、でんしゃは きゅうな さかが にがて。すべりだいとは はんたいの くふう',
    svg: `<path d="M20 150L300 110" style="stroke:${C.gray};stroke-width:6"/>
      <g transform="rotate(-8 160 120)"><rect x="100" y="70" width="120" height="44" rx="8" style="fill:${C.green}"/><rect x="112" y="80" width="26" height="18" rx="3" style="fill:${C.waterL}"/><rect x="146" y="80" width="26" height="18" rx="3" style="fill:${C.waterL}"/><rect x="180" y="80" width="26" height="18" rx="3" style="fill:${C.waterL}"/><circle cx="126" cy="120" r="10" style="fill:${C.gray}"/><circle cx="194" cy="120" r="10" style="fill:${C.gray}"/></g>
      ${T(160, 44, 'てつと てつは すべりやすい', 'tx-s')}
      ${cap('でんしゃは さかが にがて')}`,
  };
  F['sld-fric-look'] = {
    alt: 'ほんの うえに コインと けしゴムを ならべて、ゆっくり かたむけ、どちらが さきに すべりだすか よそうして たしかめる',
    svg: `<path d="M40 162L260 162" style="stroke:${C.gray};stroke-width:3"/>
      <g transform="rotate(-18 60 158)"><rect x="60" y="142" width="200" height="16" rx="3" style="fill:${C.blue}"/><ellipse cx="150" cy="138" rx="16" ry="5" style="fill:${C.yellow};stroke:#a07a2a;stroke-width:1.5"/><rect x="200" y="124" width="34" height="16" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/></g>
      ${T(130, 84, 'コイン', 'tx-s')}${T(218, 62, 'けしゴム', 'tx-s')}${T(270, 110, '？', 'tx-b')}
      ${cap('どっちが さきに すべる？')}`,
  };

  // =================== あつさ（ひみつ） ===================
  F['slide-hot'] = {
    alt: 'なつの ひざしで あつく なった きんぞくの すべりだい。すべる めんから ゆらゆらと ねつが でて いる',
    svg: `${ground()}${slide(40, 172, 1, { bed: C.gray })}${sun(268, 42, 18)}${heat(120, 98, 4)}
      ${cap('なつの すべりだいは あつい')}`,
  };
  F['sld-70'] = {
    alt: 'きおん 31どの ひでも、ひざしに あたった ゆうぐは 70ど いじょうに なる ことが ある',
    svg: `${thermo(90, 150, 110, 44, C.orange)}${T(90, 186, 'くうき 31ど', 'tx-s')}
      ${thermo(220, 150, 110, 100, C.red)}${T(220, 186, 'ゆうぐ 70ど いじょう', 'tx-s')}
      ${sun(160, 50, 14)}`,
  };
  F['sld-10s'] = {
    alt: '55ど いじょうの きんぞくや 65ど いじょうの いしに 10びょう いじょう ふれると、やけどを する かもしれない',
    svg: `${box(20, 30, 130, 120, C.grayL)}${T(85, 60, 'きんぞく', 'tx')}${T(85, 100, '55ど', 'tx-b')}
      ${box(170, 30, 130, 120, '#efe6d6')}${T(235, 60, 'いし', 'tx')}${T(235, 100, '65ど', 'tx-b')}
      ${T(85, 132, 'いじょう', 'tx-s')}${T(235, 132, 'いじょう', 'tx-s')}
      ${cap('10びょう ふれると やけどの おそれ')}`,
  };
  F['sld-metal'] = {
    alt: 'きんぞくの すべる めんは、なつの ひざしで とても あつく なる ことが ある',
    svg: `${ground()}${slide(30, 172, 1, { bed: C.gray })}${sun(276, 40, 16)}
      ${[0, 1, 2].map(i => A(`M${248 - i * 20} ${62 + i * 6}L${170 - i * 30} ${104 + i * 4}`)).join('')}
      ${T(200, 150, 'きんぞくの めん', 'tx-s')}
      ${cap('ひざしで めんが あつく なる')}`,
  };
  F['sld-cond'] = {
    alt: 'あつい きんぞくは ねつを どんどん てに おくる。おなじ あつさの きは ねつを ゆっくりしか おくらない',
    svg: `<rect x="20" y="110" width="130" height="24" rx="4" style="fill:${C.gray}"/>${hand(62, 82, 1)}${A('M80 108V100')}${A('M96 108V100')}${A('M112 108V100')}${T(85, 160, 'きんぞく', 'tx-s')}
      <rect x="170" y="110" width="130" height="24" rx="4" style="fill:#d9b382"/>${hand(212, 82, 1)}${A('M246 108V100')}${T(235, 160, 'き', 'tx-s')}
      ${cap('きんぞくは ねつを はやく おくる')}`,
  };
  F['sld-skin'] = {
    alt: 'こどもの ひふは おとなより うすい ので、やけどが ひどく なりやすい',
    svg: `${T(90, 40, 'おとな', 'tx-s')}<rect x="40" y="56" width="100" height="30" style="fill:${C.skinD}"/><rect x="40" y="86" width="100" height="60" style="fill:${C.pink}"/>
      ${T(230, 40, 'こども', 'tx-s')}<rect x="180" y="56" width="100" height="14" style="fill:${C.skinD}"/><rect x="180" y="70" width="100" height="76" style="fill:${C.pink}"/>
      ${cap('こどもの ひふは うすい')}`,
  };
  F['sld-closed'] = {
    alt: 'あつすぎる ひは「つかえません」と はりがみを して、すべりだいを つかえなく する ことも ある',
    svg: `${ground()}${slide(30, 172, 1, { bed: C.gray })}${sign(262, 74, 92, 'あつい ので')}${T(262, 124, 'おやすみ', 'tx-s')}
      ${cap('あつすぎて おやすみの ことも')}`,
  };
  F['sld-hot-look'] = {
    alt: 'すべる めんに ひが あたって いるか、かげに なって いるかを、あさと ひるで くらべる',
    svg: `${ground(168, 14, 150)}${slide(14, 168, 0.62)}${sun(126, 40, 12)}${T(80, 186, 'あさ', 'tx-s')}
      ${ground(168, 170, 306)}${slide(170, 168, 0.62, { bed: C.gray })}${sun(296, 34, 12)}${heat(236, 112, 3)}${T(236, 186, 'ひる', 'tx-s')}`,
  };

  // =================== すきま（かたち） ===================
  F['slide-gaps'] = {
    alt: 'すべりだいの てっぺんの すべりだし。フードの ひもが ひっかかる すきまや でっぱりを つくらない',
    svg: `<rect x="40" y="96" width="120" height="14" rx="3" style="fill:${DECK};stroke:${FR};stroke-width:2"/>
      <path d="M160 100L290 170" style="stroke:${BED};stroke-width:12;stroke-linecap:round"/>
      <path d="M44 96V40H156V96M156 40L190 74V112" style="fill:none;stroke:${FR};stroke-width:5;stroke-linecap:round"/>
      ${ok(240, 70, 18)}${cap('ひっかかる ところが ない')}`,
  };
  F['sld-hood'] = {
    alt: 'すべりだしに すきまが あると、フードや かたかけかばんの ひもが ひっかかる。だから すきまを つくっては いけない',
    svg: `<rect x="30" y="100" width="110" height="12" rx="3" style="fill:${DECK};stroke:${FR};stroke-width:2"/>
      <path d="M150 104L280 172" style="stroke:${BED};stroke-width:12;stroke-linecap:round"/>
      <path d="M144 84V118" style="stroke:${FR};stroke-width:5"/><path d="M140 96h8" style="stroke:${C.red};stroke-width:3"/>
      ${cord(146, 96, 40)}<path d="M186 96q10 10 4 24" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${ng(240, 70, 18)}${T(108, 76, 'すきま', 'tx-s')}${A('M120 80L140 94')}
      ${cap('ひもが はさまる すきまは だめ')}`,
  };
  F['sld-bag'] = {
    alt: 'ゆうぐで あそぶ ときは、かばんや すいとうを おいて、ひもや フードの ない ふくに する',
    svg: `${kid(80, 60, 1.1)}${ok(136, 80, 14)}
      <rect x="180" y="110" width="44" height="40" rx="8" style="fill:${C.red}"/><path d="M188 110q14 -40 28 0" style="fill:none;stroke:${C.red};stroke-width:4"/>
      <rect x="244" y="96" width="26" height="54" rx="8" style="fill:${C.blue}"/><path d="M257 96q-20 -30 0 -40" style="fill:none;stroke:${C.blue};stroke-width:3"/>
      ${T(226, 168, 'おいて から', 'tx-s')}
      ${cap('かばんや すいとうは おいて')}`,
  };
  F['sld-100'] = {
    alt: 'さくの すきまは 10センチより せまく して あたまが はいらないように する。とおす ときは 23センチの まるが とおる ひろさに する',
    svg: `${[34, 70].map(x => `<rect x="${x}" y="40" width="12" height="110" rx="3" style="fill:${FR}"/>`).join('')}<circle cx="58" cy="90" r="10" style="fill:${C.green}"/>${T(58, 172, '10センチ みまん', 'tx-s')}
      ${[150, 194].map(x => `<rect x="${x}" y="40" width="12" height="110" rx="3" style="fill:${FR}"/>`).join('')}<circle cx="178" cy="90" r="18" style="fill:${C.red}"/>${T(178, 172, 'あいだは だめ', 'tx-s')}
      <rect x="226" y="40" width="12" height="110" rx="3" style="fill:${FR}"/><rect x="292" y="40" width="12" height="110" rx="3" style="fill:${FR}"/><circle cx="265" cy="90" r="26" style="fill:${C.green}"/>${T(265, 172, '23センチ', 'tx-s')}
      ${T(160, 26, 'あたまが はさまらない すきま', 'tx-s')}`,
  };
  F['sld-v'] = {
    alt: 'うえむきの Vじの すきまは、ひらく かくどが 55どより せまいと、くびが はさまる ので つくらない',
    svg: `<path d="M50 150L20 50M50 150L84 50" style="stroke:${FR};stroke-width:8;stroke-linecap:round"/>${ng(52, 36, 12)}${T(52, 176, 'せまい V', 'tx-s')}
      <path d="M200 150L130 60M200 150L270 60" style="stroke:${FR};stroke-width:8;stroke-linecap:round"/>${ok(200, 46, 12)}${T(200, 176, '55ど いじょう', 'tx-s')}
      <path d="M180 124A30 30 0 0 1 220 124" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(160, 194, 'くびが はさまらない かくど', 'tx-s')}`,
  };
  F['sld-finger'] = {
    alt: '8ミリの ぼうが はいって 25ミリの ぼうが はいらない あなは、ゆびが ぬけなく なる ので つくらない',
    svg: `<rect x="40" y="60" width="240" height="60" rx="6" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>
      <circle cx="160" cy="90" r="13" style="fill:#5b5a52"/>
      <path d="M60 140h40M60 136v8M100 136v8" style="stroke:${C.red};stroke-width:2"/>${T(80, 160, '8ミリ', 'tx-s')}
      <path d="M210 140h80M210 136v8M290 136v8" style="stroke:${C.red};stroke-width:2"/>${T(250, 160, '25ミリ', 'tx-s')}
      ${T(160, 44, 'ゆびが ぬけない あなは だめ', 'tx-s')}
      ${cap('ゆびが はさまらない あな')}`,
  };
  F['sld-fence'] = {
    alt: 'おどりばの まわりの さくは、すりぬけられず、うえに たちにくい かたちに する',
    svg: `<rect x="60" y="130" width="200" height="12" rx="3" style="fill:${DECK};stroke:${FR};stroke-width:2"/>
      ${[70, 100, 130, 160, 190, 220, 250].map(x => `<path d="M${x} 130V64" style="stroke:${FR};stroke-width:5"/>`).join('')}
      <path d="M64 64Q160 40 256 64" style="fill:none;stroke:${FR};stroke-width:7;stroke-linecap:round"/>
      ${T(160, 32, 'うえは たちにくい かたち', 'tx-s')}${T(160, 166, 'すりぬけられない', 'tx-s')}
      ${cap('おどりばの さく')}`,
  };
  F['sld-zone'] = {
    alt: 'すべりだいの まわりには、ほかの ゆうぐを おかない ばしょを 1.5メートルから 1.8メートル とる',
    svg: `<rect x="20" y="40" width="280" height="132" rx="20" style="fill:#e7f1ea;stroke:${C.green};stroke-width:2;stroke-dasharray:6 4"/>
      ${ground(160, 40, 280)}${slide(66, 160, 0.82)}
      ${A('M40 120H62')}${T(160, 32, 'まわりに あける ばしょ', 'tx-s')}
      ${cap('1.5〜1.8メートル あける')}`,
  };
  F['sld-fall'] = {
    alt: 'おちる かもしれない たかさは、ようじむけで 2メートル、じどうむけで 3メートルまで',
    svg: `${ground(170)}<rect x="60" y="102" width="50" height="8" style="fill:${DECK};stroke:${FR};stroke-width:2"/><path d="M64 110V170M106 110V170" style="stroke:${FR};stroke-width:4"/>
      <path d="M40 106V170" style="stroke:${C.red};stroke-width:2"/>${T(36, 142, '2m', 'tx-s', 'end')}${T(85, 186, 'ようじ', 'tx-s')}
      <rect x="190" y="70" width="50" height="8" style="fill:${DECK};stroke:${FR};stroke-width:2"/><path d="M194 78V170M236 78V170" style="stroke:${FR};stroke-width:4"/>
      <path d="M170 74V170" style="stroke:${C.red};stroke-width:2"/>${T(166, 126, '3m', 'tx-s', 'end')}${T(215, 186, 'じどう', 'tx-s')}
      ${T(160, 40, 'たかさの うえの げん', 'tx-s')}`,
  };
  F['sld-ground'] = {
    alt: 'すべりだいの したを コンクリートや アスファルトの かたい じめんに しない',
    svg: `<rect x="30" y="120" width="120" height="40" style="fill:${C.gray}"/>${T(90, 146, 'コンクリート', 'tx-w')}${ng(90, 90, 18)}
      <rect x="170" y="120" width="120" height="40" style="fill:#d9c08a"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${184 + i * 20}" cy="${132 + (i % 2) * 12}" r="3" style="fill:${C.brown}"/>`).join('')}${ok(230, 90, 18)}
      ${cap('かたい じめんには おかない')}`,
  };
  F['sld-check'] = {
    alt: 'ゆうぐは とし 1かい いじょう くわしく てんけんする。ゆうぐの あんぜんの しるし SPマークも めじるしに なる',
    svg: `${adult(80, 46, 0.9, { shirt: C.yellow })}<rect x="104" y="92" width="34" height="40" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M110 104h22M110 114h22M110 124h14" style="stroke:${C.gray};stroke-width:1.5"/>
      <rect x="190" y="60" width="90" height="70" rx="10" style="fill:#ffffff;stroke:${C.green};stroke-width:3"/>${T(235, 102, 'SP', 'tx-b')}
      ${T(235, 150, 'あんぜんの しるし', 'tx-s')}
      ${cap('とし 1かい いじょう てんけん')}`,
  };
  F['sld-gap-look'] = {
    alt: 'すべりだしの まわりを よこから みて、てすりと ゆかの つなぎめに、ひもが はさまりそうな すきまが ないかを さがす',
    svg: `<rect x="40" y="110" width="120" height="14" rx="3" style="fill:${DECK};stroke:${FR};stroke-width:2"/>
      <path d="M160 114L280 176" style="stroke:${BED};stroke-width:12;stroke-linecap:round"/>
      <path d="M44 110V54H156V110M156 54L190 88V128" style="fill:none;stroke:${FR};stroke-width:5;stroke-linecap:round"/>
      <circle cx="166" cy="116" r="22" style="fill:none;stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>${eye(262, 66)}
      ${cap('つなぎめの すきまを みる')}`,
  };

  F['sld-escalator'] = {
    alt: 'エスカレーターの おりぐちの「くし」は、だんの みぞに かみあって、くつや ゆびが すきまに はいらないように して いる',
    svg: `<rect x="30" y="100" width="150" height="30" style="fill:${C.gray}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${36 + i * 12}" y="100" width="5" height="30" style="fill:#6f7a7e"/>`).join('')}
      <rect x="170" y="90" width="120" height="14" style="fill:${C.yellow}"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${172 + i * 12} 104L${160 + i * 12} 112" style="stroke:${C.yellow};stroke-width:5;stroke-linecap:round"/>`).join('')}
      ${T(100, 156, 'だんの みぞ', 'tx-s')}${T(236, 76, 'くし', 'tx-s')}
      ${cap('すきまの かたちを きめて ふせぐ')}`,
  };

  // =================== れきし ===================
  F['slide-history'] = {
    alt: 'むかしの きの すべりだい。いたを ななめに たてかけた かたち',
    svg: `${ground()}${slide(56, 172, 1, { wood: true })}${rider(150, 106, 1, { shirt: C.red })}
      ${cap('はじめは きで できて いた')}`,
  };
  F['sld-h1886'] = {
    alt: '1886ねんの ながさきの ようちえんの にわの ずに、すべりだいと すなばが かいて ある',
    svg: `<rect x="40" y="30" width="240" height="140" rx="6" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>
      <rect x="70" y="60" width="90" height="16" rx="3" style="fill:#d9b382;stroke:${C.brown};stroke-width:1.5" transform="rotate(-18 115 68)"/>${T(115, 104, 'すべりだい', 'tx-s')}
      <rect x="190" y="70" width="64" height="40" rx="4" style="fill:#e9d79e;stroke:${C.brown};stroke-width:1.5"/>${T(222, 128, 'すなば', 'tx-s')}
      ${T(160, 152, 'えんの にわの ず', 'tx-s')}
      ${cap('1886ねん ながさきの ようちえん')}`,
  };
  F['sld-h1905'] = {
    alt: '1905ねん アメリカの フィラデルフィアの こうえんに できた きの おおきな すべりだい。はばが ひろく、12にんが ならんで すべれた',
    svg: `<path d="M40 60H120L280 160H200Z" style="fill:#d9b382;stroke:${C.brown};stroke-width:2"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${52 + i * 12} 60L${212 + i * 12} 160" style="stroke:${C.brown};stroke-width:1"/>`).join('')}
      ${[0, 1, 2].map(i => face(150 + i * 26, 84 + i * 6, 0.45, { mouth: 'open' })).join('')}
      ${T(80, 48, 'はば やく 3.7m', 'tx-s')}
      ${cap('1905ねん 12にん ならんで すべる')}`,
  };
  F['sld-h1911'] = {
    alt: '1911ねんの ほいくの ほんや、1918ねんの きょうざいの カタログに「かるい すべりだい」が のって いる',
    svg: `<rect x="40" y="40" width="110" height="130" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>${T(95, 66, '1911ねん', 'tx-s')}${slide(62, 150, 0.32, { wood: true })}
      <rect x="170" y="40" width="110" height="130" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>${T(225, 66, '1918ねん', 'tx-s')}${slide(192, 150, 0.32, { wood: true })}
      ${cap('ほんや カタログに のる')}`,
  };
  F['sld-h1921'] = {
    alt: '1921ねん イギリスの ウィックスティードが、じぶんの こうえんに きの すべりだいを おいた。せかいで はじめて と いわれる ことが あるが、もっと まえの すべりだいも ある',
    svg: `${ground()}${slide(40, 172, 0.9, { wood: true })}${adult(262, 66, 0.8, { shirt: C.purple })}
      ${T(262, 40, 'ウィックスティード', 'tx-s')}
      ${cap('1921ねん イギリスの こうえん')}`,
  };
  F['sld-hiron'] = {
    alt: '1927ねんの カタログでは、てつの すべりだいが きの ものより やすかった。1938ねんごろ すべる めんを てつの パイプに した すべりだいが できた',
    svg: `${slide(20, 150, 0.6, { wood: true })}${T(80, 176, 'き', 'tx-s')}${A('M146 100H176')}
      ${slide(186, 150, 0.6, { bed: C.gray, fr: C.gray })}${T(246, 176, 'てつ', 'tx-s')}
      ${T(160, 32, 'てつの ほうが やすい', 'tx-s')}`,
  };
  F['sld-hspiral'] = {
    alt: '1931ねん おおさかの ようちえんに、たかさ 3.8メートルの ぐるぐる まわる てつの すべりだいが できた',
    svg: `<path d="M150 30V170" style="stroke:${C.gray};stroke-width:6"/>
      <path d="M150 40Q230 50 210 80Q170 100 100 90Q60 90 90 120Q130 140 210 132Q240 140 220 168" style="fill:none;stroke:${C.gray};stroke-width:9;stroke-linecap:round"/>
      ${T(270, 60, '3.8m', 'tx-s')}<path d="M256 34V170" style="stroke:${C.red};stroke-width:1.5"/>
      ${cap('1931ねん ぐるぐる すべりだい')}`,
  };
  F['sld-h1955'] = {
    alt: '1955ねんごろ、ちばの ようちえんの みやうち たかし えんちょうが、やぐらと すべりだいを くみあわせた「そうごう ゆうぐ」を かんがえた',
    svg: `${ground()}<rect x="80" y="70" width="70" height="102" style="fill:none;stroke:${FR};stroke-width:5"/><path d="M80 104H150M80 138H150" style="stroke:${FR};stroke-width:4"/>
      <path d="M150 74L250 160H290" style="fill:none;stroke:${BED};stroke-width:9;stroke-linecap:round"/>
      <path d="M80 140L30 172" style="stroke:${C.brown};stroke-width:6"/>
      ${T(115, 58, 'やぐら', 'tx-s')}
      ${cap('1955ねん くみあわせた ゆうぐ')}`,
  };
  F['sld-h1956'] = {
    alt: '1956ねんの ようちえんの きまりに、すべりだい・ぶらんこ・すなあそびばを そなえると かかれた。1995ねんに なまえは けされた',
    svg: `<rect x="60" y="28" width="200" height="140" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${T(160, 54, 'ようちえんの きまり', 'tx-s')}${T(160, 86, 'すべりだい', 'tx')}${T(160, 110, 'ぶらんこ', 'tx')}${T(160, 134, 'すなあそびば', 'tx')}
      ${cap('1956ねん きまりに かかれる')}`,
  };
  F['sld-h2002'] = {
    alt: '2002ねん、くにが こうえんの ゆうぐの あんぜんの ししんを つくった。2008ねんと 2014ねんに かきなおした',
    svg: `${[0, 1, 2].map(i => `<rect x="${50 + i * 80}" y="${50 + i * 8}" width="64" height="84" rx="4" style="fill:#ffffff;stroke:${FR};stroke-width:2"/>${T(82 + i * 80, 152 + i * 8, ['2002', '2008', '2014'][i], 'tx-s')}<path d="M${62 + i * 80} ${74 + i * 8}h40M${62 + i * 80} ${88 + i * 8}h40M${62 + i * 80} ${102 + i * 8}h28" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${cap('あんぜんの ししんが できる')}`,
  };
  F['sld-hold'] = {
    alt: '2019ねんどの しらべで、こうえんの ゆうぐの およそ はんぶんが おいてから 20ねん いじょう たって いた',
    svg: `<circle cx="110" cy="96" r="60" style="fill:${C.grayL}"/><path d="M110 96V36A60 60 0 0 1 110 156Z" style="fill:${C.brown}"/>
      ${T(240, 86, '20ねん いじょう', 'tx-s')}${T(240, 106, 'はんぶん', 'tx-s')}
      ${cap('ゆうぐの はんぶんは 20ねん いじょう')}`,
  };
  F['sld-timeline'] = timeline([
    { y: '1886', t: 'ながさきの ようちえんに すべりだい' },
    { y: '1905', t: 'フィラデルフィアの おおきな きの すべりだい', c: 'orange' },
    { y: '1921', t: 'ウィックスティードの こうえん' },
    { y: '1927', t: 'てつの すべりだいが やすく なる', c: 'orange' },
    { y: '1955', t: 'くみあわせた「そうごう ゆうぐ」' },
    { y: '1956', t: 'ようちえんの きまりに かかれる', c: 'orange' },
    { y: '2002', t: 'くにの あんぜんの ししん' },
  ], 'すべりだいの れきし。1886ねん ながさき、1905ねん フィラデルフィア、1921ねん ウィックスティード、1927ねん てつが やすく なる、1955ねん そうごう ゆうぐ、1956ねん ようちえんの きまり、2002ねん くにの ししん');
  F['sld-hist-look'] = {
    alt: 'こうえんの すべりだいの すべる めんが、き・てつ・ステンレス・プラスチックの どれで できて いるか くらべる',
    svg: `${[['き', '#d9b382'], ['てつ', C.gray], ['ステンレス', '#c7d0d3'], ['プラスチック', C.yellow]].map(([s, c], i) => `<rect x="${24 + i * 72}" y="70" width="56" height="56" rx="8" style="fill:${c};stroke:${C.gray};stroke-width:1.5"/>${T(52 + i * 72, 150, s, 'tx-s')}`).join('')}
      ${cap('なにで できて いるか くらべる')}`,
  };

  // =================== ことば ===================
  F['slide-words'] = {
    alt: '「すべりだい」は「すべる」と「だい」を あわせた ことば',
    svg: `${ground(176, 150, 306)}${slide(156, 176, 0.68)}${T(76, 70, 'すべる', 'tx-b')}${T(76, 104, '＋', 'tx-b')}${T(76, 138, 'だい', 'tx-b')}
      ${cap('すべる ＋ だい')}`,
  };
  F['sld-wdic'] = {
    alt: 'じしょでは「こどもが うえから すべりおりて あそぶ ための せつび」',
    svg: `<rect x="50" y="30" width="220" height="130" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 30V160" style="stroke:${C.gray};stroke-width:1.5"/>
      ${T(105, 70, 'すべりだい', 'tx')}${T(215, 70, 'こどもが', 'tx-s')}${T(215, 92, 'すべりおりて', 'tx-s')}${T(215, 114, 'あそぶ せつび', 'tx-s')}
      ${cap('じしょの せつめい')}`,
  };
  F['sld-wmean'] = {
    alt: '「すべる」には、とが すべる、くちが すべる、しけんに すべる など いろいろな いみが ある',
    svg: `${chip(60, 90, 'と', C.waterL, 34)}${T(60, 146, 'とが すべる', 'tx-s')}
      ${chip(160, 90, 'くち', C.pink, 34)}${T(160, 146, 'くちが すべる', 'tx-s')}
      ${chip(260, 90, 'しけん', C.pale, 34)}${T(260, 146, 'しけんに すべる', 'tx-s')}
      ${cap('いろいろな「すべる」')}`,
  };
  F['sld-wgenji'] = {
    alt: '1000ねんほど まえの げんじものがたりにも「すべりまかでぬ」と あり、そっと さがって でていく ことを いった',
    svg: `<rect x="40" y="40" width="110" height="120" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>${T(95, 90, 'すべり', 'tx')}${T(95, 116, 'まかでぬ', 'tx')}
      ${A('M162 100H186')}${adult(240, 60, 0.7, { shirt: C.purple })}${A('M270 120H300')}
      ${cap('そっと さがって でていく')}`,
  };
  F['sld-wtsuji'] = {
    alt: '「すべる」は「滑る」と かくが、「辷る」と いう にほんで つくった じも ある',
    svg: `${T(100, 100, '滑る', 'tx-b')}${T(220, 100, '辷る', 'tx-b')}${T(220, 128, 'にほんで できた じ', 'tx-s')}
      ${cap('2つの かきかた')}`,
  };
  F['sld-wold'] = {
    alt: 'めいじや しょうわの はじめの ほんや カタログでは、「滑台」「すべり台」「廻転滑台」と かいて いた',
    svg: `${[['1911', '滑台'], ['1918', 'すべり台'], ['1927', '廻転滑台']].map(([y, s], i) => `<rect x="${24 + i * 96}" y="50" width="80" height="90" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>${T(64 + i * 96, 76, y, 'tx-s')}${T(64 + i * 96, 110, s, 'tx')}`).join('')}
      ${cap('むかしの かきかた')}`,
  };
  F['sld-wslide'] = {
    alt: 'えいごの slide は、むかしの えいごの slidan「すべる、ころぶ」から きた',
    svg: `${T(80, 90, 'slidan', 'tx-b')}${T(80, 118, 'すべる・ころぶ', 'tx-s')}${A('M140 100H186')}${T(244, 90, 'slide', 'tx-b')}${T(244, 118, 'スライド', 'tx-s')}
      ${cap('むかしの えいごから')}`,
  };
  F['sld-wsled'] = {
    alt: 'おなじ ねっこから、ドイツごの Schlitten「そり」も できた',
    svg: `${T(160, 50, 'sleidh-「すべる」', 'tx')}${A('M140 62L90 96')}${A('M180 62L230 96')}
      ${T(80, 124, 'slide', 'tx-b')}${T(80, 148, 'スライド', 'tx-s')}${T(240, 124, 'Schlitten', 'tx-b')}${T(240, 148, 'そり', 'tx-s')}
      ${cap('すべりだいと そりは なかま')}`,
  };
  F['sld-wboard'] = {
    alt: '1680ねんだいに「すべらせる なめらかな さか」、1899ねんに sliding board、1900ねんまでに こうえんの slide',
    svg: `<path d="M40 100H290" style="stroke:${C.gray};stroke-width:3"/>
      ${[[60, '1680ねんだい', 'なめらかな さか'], [170, '1899', 'sliding board'], [266, '1900', 'slide']].map(([x, y, s]) => `<circle cx="${x}" cy="100" r="7" style="fill:${BED}"/>${T(x, 80, y, 'tx-s')}${T(x, 128, s, 'tx-s')}`).join('')}
      ${cap('こうえんの slide へ')}`,
  };
  F['sld-wlook'] = {
    alt: 'こうえんの かんばんや ほんで、「すべり台」「滑り台」「すべりだい」の どの かきかたか くらべる',
    svg: `${sign(90, 60, 120, 'すべり台', C.green)}${sign(230, 60, 120, '滑り台', C.green)}${T(160, 160, 'どの かきかた？', 'tx')}`,
  };
})();
