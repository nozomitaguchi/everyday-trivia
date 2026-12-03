// あざ：きほん（trivia/bruise-basics.md）
// ひふは 3つの そう → ちの くだは まんなかと した → そとに でない「ないしゅっけつ」 → おおきさで なまえ → おしても きえない
// → ふくらむ けっしゅ → としを とると できやすい → はだの いろで みえかた。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const B = window.AHA_BRUISE;
  if (!B) return;
  const { T, C, shape, panel, dash, blob, skinCut, vessel, leg, no } = B;
  // やじるし（さきに さんかく）
  const AR = (x1, y1, x2, y2, c = '#8a8f94', w = 2.4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
    return `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${c};stroke-width:${w};stroke-linecap:round;fill:none"/><path d="M${x2} ${y2}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}Z" style="fill:${c}"/>`;
  };
  // ひふの 3つの そう（あつめ）。x,y ひだりうえ
  const layers3 = (x, y, w, o = {}) => {
    const { epi = 12, der = 46, sub = 40 } = o;
    return `<rect x="${x}" y="${y}" width="${w}" height="${epi}" style="fill:${C.epi}"/>
      <rect x="${x}" y="${y + epi}" width="${w}" height="${der}" style="fill:${C.skin}"/>
      <rect x="${x}" y="${y + epi + der}" width="${w}" height="${sub}" style="fill:${C.fat}"/>
      <rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${epi + der + sub}"/>
      <path class="ln thin s-soft" d="M${x} ${y + epi}H${x + w}M${x} ${y + epi + der}H${x + w}"/>`;
  };
  // て（てのひらを うえ、てくび つき）
  const wrist = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-30 70L-26 -10Q-40 -20 -40 -44Q-40 -56 -32 -54L-30 -40Q-30 -70 -22 -72Q-14 -72 -14 -60L-14 -76Q-12 -84 -4 -84Q4 -84 4 -76L4 -78Q6 -86 14 -84Q20 -82 20 -74L20 -66Q22 -74 28 -72Q34 -70 34 -62L32 -20Q30 0 24 -10L26 70Z', o.skin || C.skin)}
      ${o.veins ? `<path d="M-14 66Q-12 30 -8 4M6 66Q4 34 8 4M-4 40Q2 30 6 30" style="fill:none;stroke:#7d8fb8;stroke-width:2.6;stroke-linecap:round;opacity:.8"/>` : ''}</g>`;
  // ものさし（いまは つかって いない）
  const ruler = (x, y, mm, px) => `<rect x="${x}" y="${y}" width="${mm * px + 16}" height="22" rx="3" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:1.2"/>
      ${Array.from({ length: mm + 1 }, (_, i) => `<path d="M${x + 8 + i * px} ${y}v${i % 10 === 0 ? 12 : i % 5 === 0 ? 9 : 5}" style="stroke:#8a6440;stroke-width:1"/>`).join('')}`;
  // ひと（かお だけ、しょうめん）
  const face = (x, y, r, skin, hair = C.hair, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x}" cy="${y}" r="${r}"/>
      <path d="M${x - r} ${y}Q${x - r} ${y - r * 1.2} ${x} ${y - r * 1.15}Q${x + r} ${y - r * 1.2} ${x + r} ${y}Q${x + r * 0.7} ${y - r * 0.6} ${x} ${y - r * 0.6}Q${x - r * 0.7} ${y - r * 0.6} ${x - r} ${y}Z" style="fill:${o.white ? '#e4e1da' : hair}"/>
      <circle cx="${x - r * 0.35}" cy="${y + r * 0.05}" r="${r * 0.09}" class="coal"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.05}" r="${r * 0.09}" class="coal"/>
      <path d="M${x - r * 0.25} ${y + r * 0.45}q${r * 0.25} ${r * 0.18} ${r * 0.5} 0" style="fill:none;stroke:#8a5a50;stroke-width:1.4;stroke-linecap:round"/>`;

  // ---------- いちばん うえ ----------
  F['bruise-basics'] = {
    alt: 'ひだり：すねに できた あおい あざ。みぎ：そこを きって みた ひふの だんめん。うえから ひょうひ、しんぴ、ひかそしき。しんぴの ほそい ちの くだが きれて、ちが くだの そとに もれて たまって いる。ちは ひふの そとには でて いない',
    box: '0 0 320 206',
    svg: `${leg(44, 190, 0.85, { bruise: C.blue, br: 1.3 })}
      <circle cx="51" cy="112" r="16" style="fill:none;stroke:#5b5a52;stroke-width:2"/>
      <path d="M66 104L118 46M66 120L118 170" style="stroke:#8a8f94;stroke-width:1.2;stroke-dasharray:3 3"/>
      ${layers3(118, 46, 190, { epi: 12, der: 64, sub: 48 })}
      ${blob(212, 94, 46, 16, C.blood, 0.55)}${vessel(124, 302, 96, 8)}
      ${T(213, 30, 'ちは そとに でない', 'tx')}
      ${dash('M232 108L262 186')}${T(262, 198, 'もれた ち', 'tx-s')}
      ${dash('M150 100L150 186')}${T(150, 198, 'ちの くだ', 'tx-s')}`
  };

  // 3つの そう
  F['bzb-layers'] = {
    alt: 'ひふの だんめん。そとから ひょうひ（うすい）、しんぴ、ひかそしき（あぶら）の 3つの そう。ひょうひの あつさは まぶたで 0.05ミリ、てのひらと あしの うらで 1.5ミリ',
    box: '0 0 320 210',
    svg: `${layers3(20, 30, 170, { epi: 10, der: 60, sub: 54 })}
      ${T(198, 39, 'ひょうひ', 'tx', 'start')}${T(198, 72, 'しんぴ', 'tx', 'start')}${T(198, 128, 'ひかそしき', 'tx', 'start')}${T(198, 144, '（あぶら）', 'tx-s', 'start')}
      ${T(105, 20, 'ひふの だんめん', 'tx')}
      ${panel(20, 164, 280, 38, '#ffffff', 0.7)}
      ${T(160, 180, 'ひょうひの あつさ：まぶた 0.05ミリ', 'tx-s')}
      ${T(160, 195, 'てのひら・あしの うら 1.5ミリ', 'tx-s')}`
  };

  // ちの くだは まんなかと した。ひょうひには ない
  F['bzb-vessels-where'] = {
    alt: 'ひふの だんめん。ちの くだは しんぴと ひかそしきに あり、いちばん そとの ひょうひには ない。ひょうひには したの くだから えいようが とどく',
    box: '0 0 320 200',
    svg: `${layers3(20, 30, 200, { epi: 14, der: 60, sub: 54 })}
      <path d="M30 80Q70 62 110 80T210 80" style="fill:none;stroke:${C.blood};stroke-width:5;stroke-linecap:round"/>
      <path d="M30 134Q80 120 120 136T210 132" style="fill:none;stroke:${C.blood};stroke-width:7;stroke-linecap:round"/>
      <path d="M70 72V50M150 72V50" style="stroke:${C.blood};stroke-width:3;stroke-linecap:round"/>
      ${AR(110, 64, 110, 48, '#e09d62', 2)}
      ${T(228, 41, 'ひょうひ：くだ なし', 'tx-s', 'start')}
      ${T(228, 84, 'しんぴ：', 'tx-s', 'start')}${T(228, 98, 'ほそい くだ', 'tx-s', 'start')}
      ${T(228, 136, 'ひかそしき：', 'tx-s', 'start')}${T(228, 150, 'くだが とおる', 'tx-s', 'start')}
      ${T(120, 182, 'えいようは したから うえへ とどく', 'tx-s')}`
  };

  // そとに でる ち と なかに とどまる ち
  F['bzb-inside-outside'] = {
    alt: 'ひだり：ひふが きれた すりきず。ちは そとに でて、やがて かさぶたに なる。みぎ：ひふが きれて いない あざ。ちは なかに とどまる。これが ないしゅっけつ',
    box: '0 0 320 196',
    svg: `${T(82, 22, 'すりきず', 'tx')}${T(238, 22, 'あざ', 'tx')}
      ${skinCut(14, 50, 136, { dermis: 40, fat: 34 })}${skinCut(170, 50, 136, { dermis: 40, fat: 34 })}
      <path d="M62 50L72 72L84 54L94 72L104 50Z" style="fill:#fffaf2"/>
      ${blob(83, 46, 20, 7, C.blood, 0.9)}${AR(83, 42, 83, 32, C.blood, 2)}
      ${blob(238, 76, 36, 12, C.blood, 0.55)}
      ${T(82, 152, 'ちが そとに でる', 'tx-s')}${T(82, 168, '→ かさぶた', 'tx-s')}
      ${T(238, 152, 'ちは なかに とどまる', 'tx-s')}${T(238, 168, '＝ ないしゅっけつ', 'tx-s')}`
  };

  // おおきさの ひょう
  F['bzb-sizes'] = {
    alt: 'ひふの なかの しゅっけつの おおきさと なまえ。2ミリより ちいさい てんじょうしゅっけつ、2〜10ミリの しはん、10ミリ いじょうの はんじょうしゅっけつ',
    box: '0 0 320 196',
    svg: `${T(160, 30, 'おおきさで なまえが かわる', 'tx')}${T(160, 50, '（えの おおきさは じっさいと ちがう）', 'tx-s')}
      ${[[48, 1, 'てんじょう', 'しゅっけつ', '2ミリ みまん'], [160, 3.2, 'しはん', '', '2〜10ミリ'], [266, 9, 'はんじょう', 'しゅっけつ', '10ミリ いじょう']].map(([x, r, a, b, c]) => `${blob(x, 98, r * 2.8 + 2, r * 2.8 + 2, C.blue, 0.8)}${T(x, 146, a, 'tx-s')}${b ? T(x, 160, b, 'tx-s') : ''}${T(x, 182, c, 'tx')}`).join('')}`
  };

  // てのひらくらいの あざも はんじょうしゅっけつ
  F['bzb-size-coin'] = {
    alt: 'すねに できた おおきな あざ。さしわたしが 10ミリ いじょう なので、おいしゃさんの ことばでは はんじょうしゅっけつ。ふだんの ことばでは ないしゅっけつ',
    box: '0 0 320 210',
    svg: `${leg(90, 200, 1.1, { bruise: C.blue, br: 1.5 })}
      ${dash('M102 98H170')}${dash('M102 124H170')}<path d="M164 98V124" style="stroke:#5b5a52;stroke-width:1.6"/>
      ${T(176, 108, '10ミリ いじょう', 'tx-s', 'start')}
      ${panel(176, 126, 136, 58, '#ffffff', 0.75)}
      ${T(244, 146, 'はんじょうしゅっけつ', 'tx-s')}${T(244, 160, '（いしゃの ことば）', 'tx-s')}${T(244, 177, '＝ないしゅっけつ', 'tx-s')}`
  };

  // しりょうで せんびきが ちがう
  F['bzb-size-disagree'] = {
    alt: 'ふたつの ものさし。うえは エムエスディーの マニュアル：2ミリと 10ミリで わける。したは メドラインプラス：4ミリと 10ミリで わける。てんじょうしゅっけつの さかいめが ちがう',
    box: '0 0 320 176',
    svg: `${[[30, 'エムエスディー マニュアル', 2], [104, 'メドラインプラス', 4]].map(([y, name, b]) => `
        ${T(20, y, name, 'tx-s', 'start')}
        <rect x="20" y="${y + 8}" width="${b * 24}" height="26" style="fill:${C.red}" opacity="0.55"/>
        <rect x="${20 + b * 24}" y="${y + 8}" width="${(10 - b) * 24}" height="26" style="fill:${C.blue}" opacity="0.55"/>
        <rect x="260" y="${y + 8}" width="44" height="26" style="fill:${C.blue}" opacity="0.85"/>
        <rect class="ln thin" x="20" y="${y + 8}" width="284" height="26"/>
        ${T(20 + b * 24, y + 50, `${b}`, 'tx-s')}${T(260, y + 50, '10ミリ', 'tx-s')}`).join('')}
      ${T(160, 168, 'てんじょうしゅっけつの さかいめが ちがう', 'tx-s')}`
  };

  // おしても きえない
  F['bzb-press'] = {
    alt: 'ひだり：ちの くだの なかの ちは、おすと よそへ おしのけられて いろが うすく なる。みぎ：あざの ちは くだの そとに でて いるので、おしても にげる みちが なく、いろが きえない',
    box: '0 0 320 200',
    svg: `${T(82, 20, 'くだの なかの ち', 'tx')}${T(238, 20, 'くだの そとの ち', 'tx')}
      ${skinCut(14, 74, 136, { dermis: 44, fat: 30 })}${skinCut(170, 74, 136, { dermis: 44, fat: 30 })}
      <path d="M20 104H74M92 104H144" style="stroke:${C.blood};stroke-width:6;stroke-linecap:round"/>
      <path d="M74 104H92" style="stroke:${C.blood};stroke-width:2;stroke-linecap:round;opacity:.5"/>
      ${AR(66, 120, 32, 120, C.bloodD, 1.6)}${AR(100, 120, 134, 120, C.bloodD, 1.6)}
      ${vessel(176, 300, 112, 6)}${blob(238, 98, 34, 12, C.blood, 0.6)}
      ${[[83, 70], [238, 70]].map(([x, y]) => `<rect x="${x - 12}" y="${y - 34}" width="24" height="34" rx="10" style="fill:${C.skinD}"/><rect class="ln thin" x="${x - 12}" y="${y - 34}" width="24" height="34" rx="10"/>${AR(x, y - 50, x, y - 38, '#e09d62', 2)}`).join('')}
      ${T(82, 170, 'いろが うすく なる', 'tx-s')}${T(238, 170, 'いろが きえない', 'tx-s')}
      ${T(238, 186, '（にげる みちが ない）', 'tx-s')}`
  };

  // けっしゅ：たまった ちが まわりを おしひろげる
  F['bzb-hematoma'] = {
    alt: 'ひだり：すこし たまった ちは、ひらたい いろの あざ。みぎ：ちが たくさん たまると、まわりの くみを そとへ おしひろげて ふくらむ。これが けっしゅ',
    box: '0 0 320 186',
    svg: `${T(82, 22, 'ひらたい あざ', 'tx')}${T(238, 22, 'ふくらむ けっしゅ', 'tx')}
      ${skinCut(14, 60, 136, { dermis: 40, fat: 34 })}
      ${blob(82, 82, 34, 10, C.blood, 0.55)}
      <path d="M170 140V66H200Q238 30 276 66H306V140Z" style="fill:${C.fat}"/>
      <path d="M170 66H200Q238 30 276 66H306V100H170Z" style="fill:${C.skin}"/>
      <path d="M170 66H200Q238 30 276 66H306" style="fill:none;stroke:${C.epi};stroke-width:6"/>
      <path class="ln thin" d="M170 140V66H200Q238 30 276 66H306V140Z"/>
      <ellipse cx="238" cy="80" rx="34" ry="18" style="fill:${C.blood}" opacity="0.7"/>
      ${AR(238, 62, 238, 44, '#e09d62', 2)}${AR(204, 80, 186, 80, '#e09d62', 2)}${AR(272, 80, 290, 80, '#e09d62', 2)}
      ${T(238, 164, 'まわりを そとへ おしひろげる', 'tx-s')}`
  };

  // たんこぶへ
  F['bzb-bump-link'] = {
    alt: 'あたまを ぶつけて できた たんこぶ。これも ひふの したに たまった ちの ふくらみ',
    box: '0 0 320 170',
    svg: `<circle cx="140" cy="100" r="54" style="fill:${C.skin}"/><circle class="ln thin" cx="140" cy="100" r="54"/>
      <path d="M86 92Q88 40 140 40Q192 40 194 92Q176 64 140 62Q104 64 86 92Z" style="fill:${C.hair}"/>
      <ellipse cx="164" cy="46" rx="18" ry="12" style="fill:${C.skin}"/><path class="ln thin" d="M146 48Q164 26 182 48"/>
      <ellipse cx="164" cy="50" rx="10" ry="5" style="fill:${C.blood}" opacity="0.45"/>
      <circle cx="122" cy="104" r="4" class="coal"/><circle cx="158" cy="104" r="4" class="coal"/>
      <path d="M128 128q12 -6 24 0" style="fill:none;stroke:#8a5a50;stroke-width:2;stroke-linecap:round"/>
      ${dash('M184 44L232 40')}${T(240, 36, 'たんこぶ', 'tx', 'start')}${T(240, 54, '＝ たまった ち', 'tx-s', 'start')}`
  };

  // としを とると
  F['bzb-age'] = {
    alt: 'ひだり：わかい ひとの ひふは あつく、したに あぶらの そうが あって、ちの くだを まもって いる。みぎ：としを とると ひふが うすく なり、あぶらの そうも へり、ちの くだも もろく なる',
    box: '0 0 320 196',
    svg: `${T(82, 22, 'わかい ひと', 'tx')}${T(238, 22, 'としを とると', 'tx')}
      ${layers3(14, 40, 136, { epi: 10, der: 50, sub: 50 })}${layers3(170, 40, 136, { epi: 6, der: 28, sub: 18 })}
      ${vessel(20, 144, 74)}
      <path d="M176 60Q200 54 220 60" style="fill:none;stroke:${C.blood};stroke-width:3;stroke-dasharray:6 3;stroke-linecap:round"/><path d="M228 60Q262 54 300 60" style="fill:none;stroke:${C.blood};stroke-width:3;stroke-dasharray:6 3;stroke-linecap:round"/>
      ${T(82, 124, 'あぶらが まもる', 'tx-s')}${dash('M82 112V104')}
      ${T(238, 110, 'うすい ひふ・へった あぶら', 'tx-s')}
      ${T(238, 126, 'もろい ちの くだ', 'tx-s')}
      ${T(160, 180, 'としを とると あざが できやすい', 'tx')}`
  };

  // ベイトマン
  F['bzb-bateman'] = {
    alt: 'おとしよりの てのこうと まえうでに、ぶつけた おぼえが なくても できる むらさきの あざ。1818ねんに イギリスの いしゃ ベイトマンが かきのこした。おおきさ 1〜4センチ、1〜3しゅうかんで きえる',
    box: '0 0 320 196',
    svg: `${shape('M20 120Q80 104 170 108L226 100Q250 96 270 104L296 112Q304 120 296 128L270 136Q250 142 226 138L170 134Q80 140 20 136Z', C.skin)}
      ${blob(110, 120, 22, 8, '#8f6ab0', 0.8)}${blob(236, 116, 12, 8, '#8f6ab0', 0.8)}
      ${T(110, 96, 'まえうで', 'tx-s')}${T(250, 90, 'てのこう', 'tx-s')}
      ${T(160, 30, '1818ねん ベイトマンが きろく', 'tx')}
      ${panel(40, 152, 240, 36, '#ffffff', 0.7)}
      ${T(160, 168, '1〜4センチ', 'tx-s')}${T(160, 182, '1〜3しゅうかんで しぜんに きえる', 'tx-s')}
      <circle cx="56" cy="62" r="18" style="fill:${C.yellow}"/>${T(80, 66, 'ながい あいだの にっこう', 'tx-s', 'start')}`
  };

  // はだの いろで みえかたが ちがう
  F['bzb-skin-tone'] = {
    alt: 'みっつの はだの いろの うでに できた あざ。いろの うすい はだでは あおむらさき、いろの こい はだでは むらさきや こげちゃ、くろっぽく みえる',
    box: '0 0 320 170',
    svg: `${[[60, '#f6dfcb', '#7a68b0', 'うすい はだ', 'あおむらさき'], [160, '#c89770', '#6b4a6e', 'まんなか', 'むらさき'], [260, '#7a5038', '#3b2a2a', 'こい はだ', 'こげちゃ・くろ']].map(([x, sk, br, a, b]) => `
        <rect x="${x - 42}" y="36" width="84" height="86" rx="14" style="fill:${sk}"/><rect class="ln thin" x="${x - 42}" y="36" width="84" height="86" rx="14"/>
        ${blob(x, 78, 22, 16, br, 0.85)}
        ${T(x, 24, a, 'tx-s')}${T(x, 144, b, 'tx-s')}`).join('')}
      ${T(160, 164, 'あざは いつも あおいとは かぎらない', 'tx-s')}`
  };

  // みてみよう：てくびの うちがわ
  F['bzb-look'] = {
    alt: 'あかるい ところで てくびの うちがわを みる。うっすら みえる あおっぽい せんが ひふの したの ちの くだ。つねったり ぶつけたり しない',
    box: '0 0 320 210',
    svg: `${wrist(100, 106, 1.05, { veins: true })}
      <circle cx="98" cy="160" r="30" style="fill:#ffffff" opacity="0.2"/><circle cx="98" cy="160" r="30" style="fill:none;stroke:#5b5a52;stroke-width:3"/><path d="M120 182L138 200" style="stroke:#5b5a52;stroke-width:6;stroke-linecap:round"/>
      ${dash('M110 150L196 120')}${T(204, 112, 'あおっぽい せん', 'tx-s', 'start')}${T(204, 126, '＝ちの くだ', 'tx-s', 'start')}
      <circle cx="262" cy="44" r="16" style="fill:${C.yellow}"/>${T(262, 76, 'あかるい ところで', 'tx-s')}
      ${no(196, 172, 8)}${T(210, 168, 'つねらない', 'tx-s', 'start')}${T(210, 182, 'ぶつけない', 'tx-s', 'start')}`
  };
})();
