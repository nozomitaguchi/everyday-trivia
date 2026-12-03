// あざ：たんこぶ（trivia/bruise-bump.md）
// たんこぶも たまった ち → あたまは ちが おおい → あたまの ひふは 5まい → すぐ したは ほね → たまる ばしょで 3しゅるい
// → おでこを うつと めの まわりが くろく → まぶたの したへ → おもさで したへ → ひやす → すぐ びょういんへ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const B = window.AHA_BRUISE;
  if (!B) return;
  const { T, C, shape, panel, dash, blob, leg, no } = B;
  const AR = (x1, y1, x2, y2, c = '#8a8f94', w = 2.4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${c};stroke-width:${w};stroke-linecap:round;fill:none"/><path d="M${x2} ${y2}L${x2 - h * Math.cos(a - 0.45)} ${y2 - h * Math.sin(a - 0.45)}L${x2 - h * Math.cos(a + 0.45)} ${y2 - h * Math.sin(a + 0.45)}Z" style="fill:${c}"/>`;
  };
  const L = { skin: C.skin, conn: '#ecc7ad', galea: '#d9d3e8', loose: '#f6ebc6', peri: '#e8dcc0', bone: '#f2e6c8', boneL: '#c9b48a' };
  // あたまの ひふの 5まい（よこ）。x,y ひだりうえ、w はば。o.bump: まんなかを ふくらませる たかさ、o.blood: ちの そう（1〜5、0=なし）
  const scalp = (x, y, w, o = {}) => {
    const hs = [12, 14, 10, 12, 6], cols = [L.skin, L.conn, L.galea, L.loose, L.peri];
    let yy = y, h = '';
    hs.forEach((hh, i) => { h += `<rect x="${x}" y="${yy}" width="${w}" height="${hh}" style="fill:${cols[i]}"/>`; yy += hh; });
    h += `<rect x="${x}" y="${yy}" width="${w}" height="30" style="fill:${L.bone}"/><path d="M${x} ${yy + 10}H${x + w}M${x} ${yy + 20}H${x + w}" style="stroke:${L.boneL};stroke-width:1;stroke-dasharray:3 5"/>`;
    h += `<rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${yy + 30 - y}"/>`;
    return { svg: h, ys: hs.reduce((a, hh, i) => (a.push(a[i] + hh), a), [y]), bone: yy };
  };
  // よこがおの あたま（みぎむき）。x,y あごの した、o.bump おでこの こぶ、o.eye めの まわりの いろ
  const head = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-8 0Q-44 -4 -46 -60Q-46 -112 0 -116Q40 -116 46 -80L48 -64L56 -50L48 -46L50 -34Q50 -24 44 -22L40 -8Q30 0 -8 0Z', C.skin)}
      <path d="M-46 -60Q-50 -116 0 -120Q34 -120 44 -92Q30 -100 6 -100Q-20 -98 -30 -70Q-38 -62 -46 -60Z" style="fill:${C.hair}"/>
      ${o.bump ? `<path d="M30 -100Q46 -118 54 -92Q50 -86 44 -86Z" style="fill:${C.skin}"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M30 -100Q46 -118 54 -92"/>${blob(44, -98, 6, 4, C.blood, 0.4)}` : ''}
      ${o.eye ? blob(34, -62, 11, 9, o.eye, 0.7) : ''}
      <path d="M28 -66q6 -3 12 0" style="fill:none;stroke:#33322e;stroke-width:1.6;stroke-linecap:round"/><circle cx="34" cy="-60" r="2.6" class="coal"/>
      <ellipse cx="-6" cy="-58" rx="8" ry="12" style="fill:${C.skinD}"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M-6 -70Q4 -58 -6 -46"/></g>`;
  // しょうめんの かお
  const face = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x}" cy="${y}" r="${r}"/>
      <path d="M${x - r} ${y - 4}Q${x - r} ${y - r * 1.15} ${x} ${y - r * 1.1}Q${x + r} ${y - r * 1.15} ${x + r} ${y - 4}Q${x + r * 0.7} ${y - r * 0.62} ${x} ${y - r * 0.62}Q${x - r * 0.7} ${y - r * 0.62} ${x - r} ${y - 4}Z" style="fill:${C.hair}"/>
      ${o.bump ? `${blob(x + r * 0.3, y - r * 0.5, r * 0.2, r * 0.13, C.blood, 0.35)}<path class="ln thin" d="M${x + r * 0.08} ${y - r * 0.48}Q${x + r * 0.3} ${y - r * 0.78} ${x + r * 0.52} ${y - r * 0.48}"/>` : ''}
      ${o.eyeL ? blob(x - r * 0.36, y + r * 0.12, r * 0.24, r * 0.2, o.eyeL, 0.65) : ''}
      ${o.eyeR ? blob(x + r * 0.36, y + r * 0.12, r * 0.24, r * 0.2, o.eyeR, 0.65) : ''}
      ${o.low ? blob(x + r * 0.36, y + r * 0.3, r * 0.22, r * 0.11, o.low, 0.7) : ''}
      <circle cx="${x - r * 0.36}" cy="${y + r * 0.08}" r="${r * 0.08}" class="coal"/><circle cx="${x + r * 0.36}" cy="${y + r * 0.08}" r="${r * 0.08}" class="coal"/>
      <path d="M${x - r * 0.2} ${y + r * 0.52}q${r * 0.2} ${r * 0.12} ${r * 0.4} 0" style="fill:none;stroke:#8a5a50;stroke-width:1.6;stroke-linecap:round"/>`;

  // ---------- いちばん うえ ----------
  F['bruise-bump'] = {
    alt: 'ひだり：すねを ぶつけると ひらたい あおい あざ。みぎ：あたまを ぶつけると ぷくっと ふくらんだ たんこぶ',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 184)}${panel(164, 8, 148, 184)}
      ${T(82, 30, 'すね：ひらたい', 'tx')}${T(238, 30, 'あたま：ぷくっ', 'tx')}
      ${leg(72, 182, 0.75, { bruise: C.blue, br: 1.2 })}
      ${head(232, 178, 1, { bump: true })}`
  };

  // たんこぶの なかは たまった ち
  F['bzk-lump'] = {
    alt: 'たんこぶの だんめん。あたまの ひふの したに ちが たまって、ぷくっと もりあがって いる',
    box: '0 0 320 190',
    svg: `<path d="M20 150V82H100Q160 22 220 82H300V150Z" style="fill:${L.bone}"/>
      <path d="M20 82H100Q160 22 220 82H300V112H20Z" style="fill:${C.skin}"/>
      <path class="ln thin" d="M20 150V82H100Q160 22 220 82H300V150Z"/><path class="ln thin s-soft" d="M20 112H300"/>
      ${[40, 70, 250, 280].map(x => `<path d="M${x} 82l-3 -12M${x + 8} 82l2 -12" style="stroke:${C.hair};stroke-width:2;stroke-linecap:round"/>`).join('')}
      <ellipse cx="160" cy="88" rx="44" ry="20" style="fill:${C.blood}" opacity="0.7"/>
      ${dash('M190 96L240 130')}${T(240, 146, 'たまった ち', 'tx-s')}
      ${T(60, 134, 'あたまの ほね', 'tx-s')}
      ${T(160, 180, 'たんこぶ ＝ ひふの したの けっしゅ', 'tx')}`
  };

  // あたまは ちが おおい
  F['bzk-blood-supply'] = {
    alt: 'よこがおの あたま。おでこと あたまの ひふには、ちの くだが あみの ように たくさん はしって いる。かるく ぶつけても おおきく はれる ことが ある',
    box: '0 0 320 200',
    svg: `${head(150, 190, 1.4)}
      <path d="M200 50Q170 40 140 50T90 80M210 80Q180 66 150 72T110 100M196 30Q160 22 130 34M150 72Q146 52 140 50M160 46Q170 64 180 70" style="fill:none;stroke:${C.blood};stroke-width:2.4;stroke-linecap:round;opacity:.85"/>
      ${T(264, 50, 'ちの くだが', 'tx-s')}${T(264, 66, 'とても おおい', 'tx-s')}
      ${T(264, 150, 'かるく ぶつけても', 'tx-s')}${T(264, 166, 'おおきく はれる', 'tx-s')}`
  };

  // 5まいの そう
  F['bzk-layers'] = {
    alt: 'あたまの ひふの だんめん。そとから ひふ、けつごうそしき、ぼうじょうけんまく、ゆるい けつごうそしき、こつまく の 5まい。その したが あたまの ほね',
    box: '0 0 320 200',
    svg: (() => {
      const s = scalp(20, 34, 150);
      const names = ['ひふ', 'けつごうそしき', 'ぼうじょうけんまく', 'ゆるい けつごうそしき', 'こつまく'];
      return `${T(95, 22, 'あたまの ひふ', 'tx')}${s.svg}
        ${names.map((n, i) => `${dash(`M170 ${(s.ys[i] + s.ys[i + 1]) / 2}H184`)}${T(188, 4 + (s.ys[i] + s.ys[i + 1]) / 2 + (i - 2) * 6, n, 'tx-s', 'start')}`).join('')}
        ${T(95, s.bone + 20, 'あたまの ほね', 'tx-s')}
        ${T(160, 190, 'いちばん したは ほねに ぴったり', 'tx-s')}`;
    })()
  };

  // ちの くだの あみ
  F['bzk-vessel-net'] = {
    alt: 'あたまの ひふの 2ばんめの かたい そうに、ちの くだが あみの ように つながりあって いる。かたい そうに ささえられて いるので、きれると ちが おおく でやすい',
    box: '0 0 320 180',
    svg: (() => {
      const s = scalp(20, 40, 280);
      const y = (s.ys[1] + s.ys[2]) / 2;
      return `${s.svg}
        <path d="M24 ${y}Q60 ${y - 6} 96 ${y}T168 ${y}T240 ${y}T296 ${y}M60 ${y - 6}V${y + 6}M130 ${y - 6}V${y + 6}M200 ${y - 6}V${y + 6}M260 ${y - 6}V${y + 6}" style="fill:none;stroke:${C.blood};stroke-width:2.6;stroke-linecap:round"/>
        ${T(160, 26, 'ちの くだが あみの ように つながる', 'tx-s')}
        ${dash(`M220 ${y}L250 150`)}${T(250, 166, '2ばんめの かたい そう', 'tx-s')}`;
    })()
  };

  // すぐ したは ほね
  F['bzk-bone-below'] = {
    alt: 'ひだり：あたまの たんこぶ。ちが たまると まわりを そとへ おしひろげる。すぐ したは ほねに はりついた まくと かたい ほね。みぎ：すねの まえも ほねが ひふの すぐ したに ある',
    box: '0 0 320 196',
    svg: `${T(82, 22, 'あたま', 'tx')}${T(238, 22, 'すねの まえ', 'tx')}
      <path d="M14 140V80H40Q82 44 124 80H150V140Z" style="fill:${L.bone}"/><path d="M14 80H40Q82 44 124 80H150V108H14Z" style="fill:${C.skin}"/><path class="ln thin" d="M14 140V80H40Q82 44 124 80H150V140Z"/><path d="M14 108H150" style="stroke:${L.boneL};stroke-width:2"/>
      <ellipse cx="82" cy="88" rx="30" ry="14" style="fill:${C.blood}" opacity="0.7"/>
      ${AR(82, 72, 82, 52, '#e09d62', 2)}
      ${T(82, 128, 'かたい ほね', 'tx-s')}
      <rect x="170" y="70" width="136" height="16" style="fill:${C.skin}"/><rect x="170" y="86" width="136" height="54" style="fill:${L.bone}"/><rect class="ln thin" x="170" y="70" width="136" height="70"/>
      ${blob(238, 78, 30, 6, C.blue, 0.75)}
      ${T(238, 118, 'ほねが すぐ した', 'tx-s')}
      ${T(160, 170, 'あたまは ちの くだが とても おおい', 'tx-s')}
      ${T(160, 188, '（ちがいを くらべた けんきゅうは みつからず）', 'tx-s')}`
  };

  // たまる ばしょで 3しゅるい
  F['bzk-three-kinds'] = {
    alt: 'あたまの ひふの だんめんを 3つ ならべた。ぼうじょうけんまくより うえに たまる さんりゅう、ぼうじょうけんまくと こつまくの あいだに たまる ぼうじょうけんまくか けっしゅ、こつまくの したに たまる とうけっしゅ',
    box: '0 0 320 210',
    svg: (() => {
      const pos = [[12, 0, 'さんりゅう'], [116, 3, 'ぼうじょうけんまくか'], [220, 4.6, 'とうけっしゅ']];
      return pos.map(([x, k, n]) => {
        const s = scalp(x, 40, 92);
        const yy = k === 0 ? (s.ys[0] + s.ys[1]) / 2 + 4 : k === 3 ? (s.ys[3] + s.ys[4]) / 2 : (s.ys[4] + s.ys[5]) / 2;
        return `${s.svg}<ellipse cx="${x + 46}" cy="${yy}" rx="30" ry="${k === 4.6 ? 4 : 7}" style="fill:${C.blood}" opacity="0.75"/>${T(x + 46, 30, n, 'tx-s')}`;
      }).join('') + `${T(58, 150, 'けんまくより うえ', 'tx-s')}${T(162, 150, 'けんまくと', 'tx-s')}${T(162, 166, 'こつまくの あいだ', 'tx-s')}${T(266, 150, 'こつまくの した', 'tx-s')}
        ${T(160, 196, 'たまる ばしょで なまえが かわる', 'tx')}`;
    })()
  };

  // とうけっしゅは ほねの つなぎめで とまる
  F['bzk-suture'] = {
    alt: 'うえから みた あかちゃんの あたまの ほね。とうけっしゅは こつまくの したに たまるので、ほねと ほねの つなぎめ（ほうごう）を こえて ひろがらない',
    box: '0 0 320 200',
    svg: `<ellipse cx="160" cy="104" rx="90" ry="78" style="fill:${L.bone}"/><ellipse class="ln thin" cx="160" cy="104" rx="90" ry="78"/>
      <path d="M160 26V182M70 96Q116 104 160 98Q204 104 250 96" style="fill:none;stroke:#9c7a4f;stroke-width:2.4;stroke-dasharray:6 3"/>
      <path d="M112 50Q150 36 156 54L156 94Q130 98 104 92Q96 66 112 50Z" style="fill:${C.blood}" opacity="0.55"/>
      ${T(270, 40, 'つなぎめ', 'tx-s')}${dash('M244 46L172 60')}
      ${T(60, 30, 'とうけっしゅ', 'tx-s')}${dash('M84 36L118 62')}
      ${T(160, 196, 'つなぎめで とまる', 'tx')}`
  };

  // おでこから めの まわりへ
  F['bzk-track-eye'] = {
    alt: 'よこがお。おでこに できた ちが、ゆるい けつごうそしきの そうを つたって したへ ながれ、めの まわりに あつまって くろっぽく なる（ブラック・アイ）',
    box: '0 0 320 210',
    svg: `${head(150, 182, 1.35, { bump: true, eye: '#5a4a7a' })}
      <path d="M210 50Q216 76 198 98" style="fill:none;stroke:${C.blood};stroke-width:3;stroke-dasharray:5 4;stroke-linecap:round"/>
      ${AR(200, 92, 196, 100, C.blood, 2)}
      ${T(270, 36, 'おでこを うつ', 'tx-s')}
      ${T(270, 120, 'めの まわりが', 'tx-s')}${T(270, 136, 'くろっぽく', 'tx-s')}
      ${T(160, 204, 'ちが したへ つたう', 'tx-s')}`
  };

  // まぶたの したへ
  F['bzk-lid-down'] = {
    alt: 'めの まわりの あざ。1〜2にち たつと ちは まぶたの したの ほうへ ながれ、したまぶたの すぐ したが はれて いろが かわる',
    box: '0 0 320 180',
    svg: `${face(82, 92, 52, { eyeR: '#5a4a7a' })}${face(238, 92, 52, { low: '#5a4a7a' })}
      ${AR(140, 92, 178, 92, '#8a8f94', 2.4)}${T(160, 80, '1〜2にち', 'tx-s')}
      ${T(82, 166, 'めの まわり', 'tx-s')}${T(238, 166, 'したまぶたの した', 'tx-s')}`
  };

  // おもさで したへ
  F['bzk-gravity'] = {
    alt: 'からだの なかの ちは、きんにくを つつむ まくに そって ながれ、おもさで したへ うごく。だから あざの できた ばしょが、ぶつかった ばしょとは かぎらない',
    box: '0 0 320 200',
    svg: `${head(110, 172, 1.2, { bump: true, eye: '#5a4a7a' })}
      ${[0, 1, 2].map(i => `<circle cx="${226}" cy="${54 + i * 40}" r="6" style="fill:${C.blood}" opacity="${0.9 - i * 0.2}"/>`).join('')}
      ${AR(226, 64, 226, 88, '#8a8f94', 2)}${AR(226, 104, 226, 128, '#8a8f94', 2)}
      ${T(250, 60, 'まくに そって', 'tx-s', 'start')}${T(250, 100, 'おもさで', 'tx-s', 'start')}${T(250, 116, 'したへ', 'tx-s', 'start')}
      ${T(160, 194, 'あざの ばしょ ≠ ぶつかった ばしょ', 'tx-s')}`
  };

  // ひやす
  F['bzk-ice'] = {
    alt: 'おでこの たんこぶに、ぬので つつんだ こおりを あてる。1かい 20ぷんまで。1にち たっても ちいさく ならない ときは いしゃへ',
    box: '0 0 320 190',
    svg: `${face(100, 104, 58, { bump: true })}
      <path d="M100 30Q98 18 120 18H160Q178 20 176 34Q174 48 156 48H118Q102 48 100 30Z" style="fill:${C.towel}"/><path class="ln thin" d="M100 30Q98 18 120 18H160Q178 20 176 34Q174 48 156 48H118Q102 48 100 30Z"/>
      <rect x="114" y="26" width="48" height="14" rx="4" style="fill:#cde2e8"/>
      ${T(250, 50, 'ぬので つつんで', 'tx-s')}${T(250, 66, '1かい 20ぷんまで', 'tx-s')}
      ${panel(186, 104, 126, 70, '#ffffff', 0.75)}
      ${T(249, 126, '1にち たっても', 'tx-s')}${T(249, 144, 'ちいさく ならない', 'tx-s')}${T(249, 162, '→ いしゃへ', 'tx-s')}`
  };

  // すぐ びょういんへ
  F['bzk-warning'] = {
    alt: 'あたまを うった あと、すぐ びょういんへ いく とき：2さいより ちいさい こ。とても ねむそう・おきない。ひとみの おおきさが ちがう。きを うしなった・ぼんやり。あたまいたが ひどく なる・はく・ふらつく',
    box: '0 0 320 230',
    svg: `${T(160, 22, 'すぐ おとなが びょういんへ', 'tx')}
      ${['2さいより ちいさい こ', 'とても ねむそう・おきない', 'ひとみの おおきさが ちがう', 'きを うしなった・ぼんやり', 'いたみが ひどく なる・はく'].map((s, i) => `
        <rect x="24" y="${36 + i * 36}" width="272" height="30" rx="8" style="fill:#fbe9e4"/><rect class="ln thin" x="24" y="${36 + i * 36}" width="272" height="30" rx="8"/>
        <circle cx="44" cy="${51 + i * 36}" r="8" style="fill:#c9634e"/>${T(44, 55 + i * 36, '！', 'tx-w')}
        ${T(60, 56 + i * 36, s, 'tx-k', 'start')}`).join('')}`
  };

  // みてみよう
  F['bzk-look'] = {
    alt: 'たんこぶが できた ひとの、1にち・2にち あとの かおを みる。ぶつけた ところより した（まぶたや めの まわり）に いろが でて いないか。こぶは おさない',
    box: '0 0 320 196',
    svg: `${face(82, 98, 50, { bump: true })}${face(238, 98, 50, { bump: true, low: '#5a4a7a' })}
      ${AR(138, 98, 176, 98, '#8a8f94', 2.4)}${T(157, 86, '1〜2にち', 'tx-s')}
      ${T(82, 30, 'ぶつけた ひ', 'tx-s')}${T(238, 30, 'まぶたに いろ？', 'tx-s')}
      ${no(118, 180, 8)}${T(132, 184, 'こぶは おさない', 'tx-s', 'start')}`
  };
})();
