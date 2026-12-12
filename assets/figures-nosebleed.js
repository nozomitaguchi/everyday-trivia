// はなぢ：鼻血の多くは鼻の入り口近くの「キーゼルバッハ部位」→ 鼻の血管は空気を温めてしめらせる → 入り口は乾きやすい
// → 子どもは粘膜がうすく、いじりやすい → 3〜10歳・冬に多い → すわって前かがみ、小鼻を10分つまむ → 途中で離さない → 上を向かない。
// 色の約束：ち＝あか、ねんまく＝うすいピンク、つめたい くうき＝あお、あたたかい くうき＝だいだい、ほね＝クリーム、ひふ＝はだいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    skin: '#f3d9c2', skinD: '#e2b896', muc: '#f4cdc6', mucD: '#e39a90', blood: '#c9634e', bloodD: '#a8473a',
    hair: '#4a3b30', shirt: '#6a98bd', pants: '#4f6d8a', chair: '#b0835a', cold: '#6a98bd', warm: '#e09d62',
    bone: '#f2e6c8', boneL: '#c9b48a', towel: '#f0e2b0', arrow: '#8a8f94', green: '#2e8a63', crust: '#b0835a', snow: '#ffffff'
  };
  const ln = d => `<path class="ln thin" vector-effect="non-scaling-stroke" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const A = (d, c = C.arrow, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const ok = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.green};stroke-width:3"/>`;
  const no = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.blood}"/><path d="M${x - r * 0.42} ${y - r * 0.42}l${r * 0.84} ${r * 0.84}M${x + r * 0.42} ${y - r * 0.42}l${-r * 0.84} ${r * 0.84}" style="stroke:#fff;stroke-width:2.2;stroke-linecap:round"/>`;
  const drop = (x, y, s = 1) => `<path d="M${x} ${y - 7 * s}Q${x + 5 * s} ${y} ${x + 4 * s} ${y + 3 * s}A${4 * s} ${4 * s} 0 0 1 ${x - 4 * s} ${y + 3 * s}Q${x - 5 * s} ${y} ${x} ${y - 7 * s}Z" style="fill:${C.blood}"/>`;
  // ちの あみ（キーゼルバッハぶい）。cx,cy を まんなかに
  const mesh = (cx, cy, s = 1) => {
    const p = [
      `M${cx - 12 * s} ${cy - 4 * s}q${6 * s} ${-6 * s} ${12 * s} 0t${12 * s} 0`,
      `M${cx - 12 * s} ${cy + 4 * s}q${6 * s} ${6 * s} ${12 * s} 0t${12 * s} 0`,
      `M${cx - 6 * s} ${cy - 9 * s}q${-4 * s} ${9 * s} 0 ${18 * s}`,
      `M${cx + 6 * s} ${cy - 9 * s}q${4 * s} ${9 * s} 0 ${18 * s}`
    ];
    return p.map(d => `<path d="${d}" style="fill:none;stroke:${C.blood};stroke-width:${1.8 * s};stroke-linecap:round"/>`).join('');
  };

  // あたまの よこの だんめん（みぎむき、200×200 の なか）。o.mesh：ちの あみ、o.blood：はなから ちが でる、o.throat：のどへ ながれる ち
  const head = (x, y, s = 1, o = {}) => {
    const { mesh: m = false, rot = 0, throat = false, out = false, cavity = true } = o;
    const H = 'M64 196L64 158Q24 146 22 96Q22 34 88 26Q144 22 152 62L154 84Q168 100 174 110Q176 117 164 119L158 121Q162 128 157 133Q161 140 153 147Q144 158 124 156L122 196Z';
    let g = shape(H, C.skin);
    g += `<path d="M22 96Q22 34 88 26Q144 22 152 62Q132 44 98 46Q60 50 50 92Q44 116 54 140Q24 128 22 96Z" style="fill:${C.hair}"/>`;
    g += `<ellipse cx="138" cy="76" rx="3.2" ry="3.6" class="coal"/>`;
    if (cavity) {
      g += shape('M161 117Q157 98 141 88L104 86Q94 92 96 110L150 120Z', C.muc);
      g += shape('M96 108Q90 140 98 196L111 196Q105 142 112 117Z', C.muc);
      g += `<path d="M156 129Q136 131 114 123" style="fill:none;stroke:${C.mucD};stroke-width:1.4"/>`;
    }
    if (m) g += mesh(149, 110, 0.6);
    if (throat) g += `<path d="M150 114Q120 108 104 116Q99 150 104 192" style="fill:none;stroke:${C.blood};stroke-width:4;stroke-linecap:round;stroke-dasharray:1 6"/>`;
    if (out) g += `<path d="M162 119Q163 126 162 132" style="fill:none;stroke:${C.blood};stroke-width:4;stroke-linecap:round"/>${drop(162, 142, 0.9)}`;
    return `<g transform="translate(${x} ${y}) rotate(${rot} 100 110) scale(${s})">${g}</g>`;
  };

  // こどもの かお（しょうめん）。x,y は あごの した。o.bleed：かたほうの はなの あなから ち
  const face = (x, y, s = 1, o = {}) => {
    const { bleed = false, pinch = false, look = '' } = o;
    let g = `<path d="M-30 40Q-30 16 0 14Q30 16 30 40Z" style="fill:${C.shirt}"/>`;
    g += shape('M-8 0V16H8V0Z', C.skin);
    g += `<ellipse cx="0" cy="-34" rx="32" ry="36" style="fill:${C.skin}"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-34" rx="32" ry="36"/>`;
    g += `<path d="M-33 -36Q-34 -76 0 -74Q34 -76 33 -36Q26 -56 0 -58Q-22 -56 -33 -36Z" style="fill:${C.hair}"/>`;
    g += `<circle cx="-11" cy="-34" r="2.6" class="coal"/><circle cx="11" cy="-34" r="2.6" class="coal"/>`;
    g += `<path d="M0 -30Q4 -20 5 -16Q2 -13 0 -14Q-2 -13 -5 -16Q-4 -20 0 -30Z" style="fill:${C.skinD}"/>`;
    g += `<ellipse cx="-2.6" cy="-15.5" rx="1.4" ry="1" style="fill:#7a5a48"/><ellipse cx="2.6" cy="-15.5" rx="1.4" ry="1" style="fill:#7a5a48"/>`;
    g += look === 'oh' ? `<ellipse cx="0" cy="-5" rx="3.5" ry="4.2" style="fill:#8a4a40"/>` : `<path d="M-6 -6q6 4 12 0" style="fill:none;stroke:#b36a5e;stroke-width:1.6;stroke-linecap:round"/>`;
    if (bleed) g += `<path d="M-3 -14Q-7 -11 -9 -6" style="fill:none;stroke:${C.blood};stroke-width:2.6;stroke-linecap:round"/>${drop(-10, 0, 0.6)}`;
    if (pinch) g += shape('M-26 18Q-24 -2 -10 -14Q-6 -18 -2 -16L-2 -12Q-10 -6 -14 6Q-16 14 -16 20Z', C.skin) + shape('M2 -16Q6 -18 10 -14Q14 -10 10 -8Z', C.skin);
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  };

  // すわって まえかがみ（みぎむき）。x,y は いすの あしもと
  const sitting = (x, y, s = 1, o = {}) => {
    const { back = false } = o;
    let g = `<path d="M-40 0V-56M10 0V-56" style="stroke:${C.chair};stroke-width:5;stroke-linecap:round"/>`;
    g += `<rect x="-46" y="-62" width="62" height="8" rx="3" style="fill:${C.chair}"/>`;
    g += `<path d="M-44 -60V-128" style="stroke:${C.chair};stroke-width:5;stroke-linecap:round"/>`;
    // あし
    g += shape('M-30 -74H22V-60H-30Z', C.pants) + shape('M12 -72H26V-6H12Z', C.pants);
    g += shape('M8 -8H36Q40 -8 40 -2V0H8Z', '#5a4a40');
    if (!back) {
      // からだ まえかがみ
      g += shape('M-32 -70Q-34 -110 -10 -132L10 -122Q-6 -104 -6 -72Z', C.shirt);
      g += `<circle cx="16" cy="-142" r="20" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="16" cy="-142" r="20"/>`;
      g += `<path d="M-3 -150Q-2 -168 18 -164Q36 -160 34 -144Q24 -156 6 -150Z" style="fill:${C.hair}"/>`;
      g += `<circle cx="26" cy="-144" r="2" class="coal"/>`;
      g += shape('M34 -140Q42 -136 38 -130L32 -132Z', C.skin);
      // うで（はなを つまむ）
      g += shape('M-6 -118Q14 -100 30 -124L36 -120Q20 -90 -10 -106Z', C.skin);
      g += `<path d="M32 -128L40 -132" style="stroke:#8a6440;stroke-width:1.6"/>`;
      // タオル
      g += shape('M22 -116H52Q54 -106 46 -100H26Q20 -106 22 -116Z', C.towel);
      g += drop(36, -110, 0.5);
    } else {
      // うしろに そる
      g += shape('M-32 -70Q-40 -110 -32 -134L-12 -132Q-16 -104 -6 -72Z', C.shirt);
      g += `<circle cx="-24" cy="-152" r="20" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="-24" cy="-152" r="20"/>`;
      g += `<path d="M-44 -150Q-48 -168 -30 -172Q-14 -174 -8 -166Q-26 -164 -38 -146Z" style="fill:${C.hair}"/>`;
      g += `<circle cx="-12" cy="-162" r="2" class="coal"/>`;
      g += shape('M-6 -162Q0 -166 2 -160L-4 -156Z', C.skin);
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  };

  // ねんまくの ズーム（よこ ながい だんめん）。h：ねんまくの あつさ
  const zoom = (x, y, w, h, o = {}) => {
    const { cut = false, crust = false, dry = false, clot = false } = o;
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${dry ? '#ead2c6' : C.muc}"/>`;
    g += `<rect x="${x}" y="${y + h}" width="${w}" height="34" style="fill:${C.bone}"/>`;
    g += `<rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h + 34}"/>`;
    g += ln(`M${x} ${y + h}H${x + w}`);
    const vy = y + h * 0.62, m = x + w / 2;
    const st = `fill:none;stroke:${C.blood};stroke-width:5;stroke-linecap:round`;
    if (!cut) g += `<path d="M${x + 6} ${vy}Q${m} ${vy - 5} ${x + w - 6} ${vy}" style="${st}"/>`;
    else g += `<path d="M${x + 6} ${vy}Q${(x + m) / 2} ${vy - 4} ${m - 5} ${vy - 2}" style="${st}"/><path d="M${m + 5} ${vy - 2}Q${(m + x + w) / 2} ${vy - 4} ${x + w - 6} ${vy}" style="${st}"/>`;
    if (dry) for (let i = 0; i < 4; i++) g += `<path d="M${x + 12 + i * (w - 24) / 3} ${y}l3 4l-3 3" style="fill:none;stroke:#a8846a;stroke-width:1.2"/>`;
    if (crust) g += `<path d="M${m - 16} ${y}Q${m} ${y - 9} ${m + 16} ${y}Z" style="fill:${C.crust}"/>`;
    if (cut && !clot) g += `<path d="M${m} ${vy - 4}Q${m - 2} ${y + 2} ${m} ${y - 14}" style="fill:none;stroke:${C.blood};stroke-width:4;stroke-linecap:round"/>${drop(m, y - 20, 0.8)}`;
    if (clot) g += `<path d="M${m - 8} ${vy - 2}Q${m - 9} ${y - 2} ${m} ${y - 6}Q${m + 9} ${y - 2} ${m + 8} ${vy - 2}Z" style="fill:${C.bloodD}"/>`;
    return g;
  };

  // いちばん上：あそんで いたら、はなから ちが たらり
  F['nosebleed-kids'] = {
    alt: 'こどもの かお。かたほうの はなの あなから ちが たらりと でて いる。「あれっ？」',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 304, 184, '#ffffff', 0.45)}
      ${face(160, 150, 1.45, { bleed: true, look: 'oh' })}
      ${T(250, 60, 'あれっ？', 'tx-b')}
      <path d="M232 70Q214 84 204 92" style="fill:none;stroke:${C.arrow};stroke-width:1.4"/>`
  };

  F['nb-where'] = {
    alt: 'あたまを よこから きった ず。はなの なかの まんなかの かべの、はなの あなに ちかい まえの したの ところに、ほそい ちの くだが あみの めのように あつまって いる。はなぢの おおくは ここから でる',
    box: '0 0 320 220',
    svg: `${head(4, 8, 1, { mesh: true })}
      <circle cx="153" cy="118" r="14" style="fill:none;stroke:${C.blood};stroke-width:1.6;stroke-dasharray:3 3"/>
      ${panel(196, 22, 118, 76, '#ffffff', 0.85)}
      <g transform="translate(255 60)">${mesh(0, 0, 1.4)}</g>
      ${T(255, 90, 'ちの くだの あみ', 'tx-s')}
      <path d="M196 70Q178 92 166 112" style="fill:none;stroke:${C.arrow};stroke-width:1.4"/>
      ${T(255, 130, 'はなぢの おおくは', 'tx')}${T(255, 150, 'ここから', 'tx')}
      ${T(255, 176, 'はなの あなの すぐ ちかく', 'tx-s')}
      ${T(255, 194, '（まんなかの かべの まえ）', 'tx-s')}`
  };

  F['nb-aircon'] = {
    alt: 'はなの なかの だんめん。つめたくて かわいた くうき（あお）が はなの あなから はいり、ちの くだが たくさん ある ねんまくの そばを とおって、のどへ いく ころには あたたかく しめった くうき（だいだい）に なる',
    box: '0 0 320 220',
    svg: `${head(4, 8, 1)}
      <path d="M108 98Q120 94 140 98M110 108Q124 104 146 110" style="fill:none;stroke:${C.blood};stroke-width:1.6;stroke-linecap:round"/>
      ${A('M214 120Q190 120 172 124', C.cold, 3)}
      ${A('M150 110Q122 100 104 112Q100 140 104 180', C.warm, 3)}
      ${T(262, 104, 'つめたい', 'tx-s')}${T(262, 120, 'かわいた くうき', 'tx-s')}
      ${T(196, 196, 'あたたかく', 'tx-s')}${T(196, 212, 'しめった くうき', 'tx-s')}
      <path d="M160 202H122" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(258, 40, 'ちの くだが', 'tx-s')}${T(258, 56, 'いっぱい', 'tx-s')}
      <path d="M226 50Q170 60 132 96" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>`
  };

  F['nosebleed-nb-dry'] = {
    alt: '3つの ねんまくの ズーム。1：はなの いりぐちに くうきが あたって かわく。2：かさかさに なって かさぶたが できる。3：ゆびで こすると、すぐ したの ちの くだが ぷちっと きれて ちが でる',
    box: '0 0 320 170',
    svg: `${panel(6, 8, 100, 154)}${panel(110, 8, 100, 154)}${panel(214, 8, 100, 154)}
      ${T(56, 28, 'くうきが', 'tx-s')}${T(56, 42, 'あたる', 'tx-s')}
      ${A('M20 58H90', C.cold, 2.6)}${A('M20 70H90', C.cold, 2.6)}
      ${zoom(16, 84, 80, 22)}
      ${T(160, 28, 'かさかさ', 'tx-s')}${T(160, 42, 'かさぶた', 'tx-s')}
      ${zoom(120, 84, 80, 22, { dry: true, crust: true })}
      ${T(264, 28, 'こすると', 'tx-s')}${T(264, 42, 'ぷちっ', 'tx-s')}
      ${zoom(224, 84, 80, 22, { dry: true, cut: true })}
      ${shape('M286 58Q300 54 304 64L300 72Q290 66 282 70Z', C.skin)}
      ${A('M98 140H118', C.arrow, 1.8)}${A('M202 140H222', C.arrow, 1.8)}`
  };

  F['nb-thin'] = {
    alt: 'おとなと こどもの はなの ねんまくの ズームを くらべる。こどもの ねんまくは おとなより うすく、ちの くだが ひょうめんの すぐ したに ある',
    box: '0 0 320 160',
    svg: `${panel(8, 8, 148, 144)}${panel(164, 8, 148, 144)}
      ${T(82, 30, 'おとな', 'tx')}${T(238, 30, 'こども', 'tx')}
      ${zoom(22, 54, 120, 46)}
      ${zoom(178, 76, 120, 24)}
      ${T(82, 148, 'あつい', 'tx-s')}${T(238, 148, 'うすい', 'tx-s')}
      <path d="M150 54V100M146 54H154M146 100H154" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      <path d="M306 76V100M302 76H310M302 100H310" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>`
  };

  // げんいんの アイコン
  const icoPick = (x, y) => `${face(x, y + 30, 0.6)}${shape(`M${x + 16} ${y + 44}Q${x + 10} ${y + 30} ${x + 2} ${y + 22}L${x + 5} ${y + 19}Q${x + 14} ${y + 26} ${x + 22} ${y + 40}Z`, C.skin)}`;
  const icoBlow = (x, y) => `${face(x, y + 30, 0.6)}${shape(`M${x - 14} ${y + 14}Q${x} ${y + 4} ${x + 14} ${y + 14}L${x + 12} ${y + 30}Q${x} ${y + 36} ${x - 12} ${y + 30}Z`, '#ffffff')}
      <path d="M${x + 18} ${y + 10}l8 -4M${x + 19} ${y + 18}l9 0M${x - 18} ${y + 10}l-8 -4" style="stroke:${C.arrow};stroke-width:1.4;stroke-linecap:round"/>`;
  const icoCold = (x, y) => `${face(x, y + 30, 0.6)}<path d="M${x - 2} ${y + 21}Q${x - 4} ${y + 28} ${x - 1} ${y + 32}" style="fill:none;stroke:#9cc3cf;stroke-width:3;stroke-linecap:round"/>
      ${T(x + 45, y - 4, 'ハクション', 'tx-s', 'middle')}`;
  const icoBump = (x, y) => `${face(x, y + 30, 0.6)}<circle cx="${x + 26}" cy="${y + 2}" r="10" style="fill:#e5b844"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x + 26}" cy="${y + 2}" r="10"/>
      <path d="M${x + 12} ${y + 8}l-5 3M${x + 14} ${y + 14}l-6 0" style="stroke:${C.arrow};stroke-width:1.4;stroke-linecap:round"/>`;
  F['nb-causes'] = {
    alt: 'こどもの はなぢの よく ある きっかけ 4つ。はなを ほじる、つよく はなを かむ、かぜや アレルギー、はなを ぶつける',
    box: '0 0 320 236',
    svg: `${panel(8, 8, 148, 106)}${panel(164, 8, 148, 106)}${panel(8, 122, 148, 106)}${panel(164, 122, 148, 106)}
      ${icoPick(82, 26)}${T(82, 106, 'ほじる', 'tx-s')}
      ${icoBlow(238, 26)}${T(238, 106, 'つよく かむ', 'tx-s')}
      ${icoCold(82, 142)}${T(82, 220, 'かぜ・アレルギー', 'tx-s')}
      ${icoBump(238, 142)}${T(238, 220, 'ぶつける', 'tx-s')}`
  };

  F['nosebleed-nb-age'] = {
    alt: 'はなぢを いちどは だした ことの ある こどもの わりあいの ぼう。5さいまでに 10にんに 3にん、10さいまでに はんぶんより おおく、11〜15さいでは 100にんに 64にんくらい',
    box: '0 0 320 196',
    svg: `${panel(8, 8, 304, 180, '#ffffff', 0.45)}
      ${T(160, 30, 'いちどは はなぢを だした こ', 'tx')}
      ${[['5さいまで', 30, '10にんに 3にん'], ['10さいまで', 54, 'はんぶんより おおい'], ['11〜15さい', 64, '100にんに 64にん']].map(([lab, v, note], i) => {
        const y = 52 + i * 44, w = 200 * v / 100;
        return `${T(70, y + 15, lab, 'tx-s', 'end')}<rect x="80" y="${y}" width="200" height="22" rx="4" style="fill:#efe9dc"/><rect x="80" y="${y}" width="${w}" height="22" rx="4" style="fill:${C.blood}"/>
          ${T(84 + w, y + 36, note, 'tx-s', w > 140 ? 'end' : 'start')}`;
      }).join('')}
`
  };

  F['nb-winter'] = {
    alt: 'ふゆの へや。まどの そとは ゆき、へやは だんぼうで あたたかいが くうきは かわいて いる。はなの なかが かさかさに なる',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 304, 184, '#ffffff', 0.45)}
      <rect x="24" y="24" width="96" height="84" rx="4" style="fill:#cde2e8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="24" y="24" width="96" height="84" rx="4"/>
      ${ln('M72 24V108M24 66H120')}
      ${[[40, 40], [58, 54], [92, 36], [104, 58], [46, 84], [88, 90], [62, 96]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" style="fill:#fff"/>`).join('')}
      ${T(72, 124, 'そとは ゆき', 'tx-s')}
      <rect x="40" y="140" width="64" height="40" rx="6" style="fill:#e09d62"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="40" y="140" width="64" height="40" rx="6"/>
      ${ln('M48 152H96M48 160H96M48 168H96')}
      <path d="M58 136q-4 -8 0 -14M72 136q-4 -8 0 -14M86 136q-4 -8 0 -14" style="fill:none;stroke:${C.warm};stroke-width:2;stroke-linecap:round"/>
      ${T(72, 194, 'だんぼう', 'tx-s')}
      ${face(214, 150, 1.05)}
      ${T(250, 34, 'くうきが かわく', 'tx')}
      <circle cx="286" cy="104" r="22" style="fill:#ffffff" opacity="0.9"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="286" cy="104" r="22"/>
      <path d="M272 104q7 -5 14 0t14 0M274 112l4 3-3 3M290 112l3 3-3 3" style="fill:none;stroke:#a8846a;stroke-width:1.4"/>
      <path d="M264 104Q240 116 220 128" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(286, 140, 'かさかさ', 'tx-s')}`
  };

  F['nb-stop'] = {
    alt: 'はなぢの とめかた。いすに すわって すこし まえに かがみ、はなの したの やわらかい ところを ゆびで つまむ。はなの したに タオル。くちで いきを して、くちに きた ちは はきだす。10ぷん',
    box: '0 0 320 210',
    svg: `${panel(8, 8, 304, 194, '#ffffff', 0.45)}
      ${sitting(120, 196, 1.05)}
      ${ok(52, 36, 12)}
      ${T(236, 52, 'すわって', 'tx')}${T(236, 72, 'すこし まえに', 'tx')}
      ${T(236, 108, 'やわらかい ところを', 'tx-s')}${T(236, 124, 'つまむ', 'tx-s')}
      ${T(236, 158, 'くちで いき', 'tx-s')}
      <circle cx="254" cy="186" r="11" style="fill:#fff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="254" cy="186" r="11"/>
      <path d="M254 186V178M254 186L260 189" style="stroke:#3a3a3a;stroke-width:1.6;stroke-linecap:round"/>
      ${T(286, 191, '10ぷん', 'tx-s')}`
  };

  // はなの よこがお（ほねと なんこつ）
  F['nb-soft'] = {
    alt: 'はなを よこから みた ず。うえの ほうは かたい ほね、したの ほうは やわらかい なんこつ。つまむのは ほねの ところではなく、したの やわらかい ところ（こばな）。りょうほうの あなを そとから つまむ',
    box: '0 0 320 210',
    svg: `${panel(8, 8, 304, 194, '#ffffff', 0.45)}
      ${shape('M60 20Q110 20 118 64L122 92Q150 128 156 146Q158 158 140 160L120 162Q114 176 110 200H40V20Z', C.skin)}
      <ellipse cx="96" cy="70" rx="4" ry="4.4" class="coal"/>
      ${shape('M114 56L122 92L136 112L120 108Q112 82 106 60Z', C.bone)}
      <path d="M136 112Q150 130 152 146Q148 152 136 154L124 152Q130 132 120 108Z" style="fill:#f4c9be"/>
      ${ln('M136 112Q150 130 152 146Q148 152 136 154L124 152Q130 132 120 108')}
      <ellipse cx="134" cy="152" rx="6" ry="3" style="fill:#7a5a48"/>
      ${T(222, 52, 'かたい ほね', 'tx')}${T(222, 72, 'つままない', 'tx-s')}
      ${no(286, 56, 10)}
      <path d="M180 58Q150 64 124 84" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(222, 128, 'やわらかい ところ', 'tx')}${T(222, 148, '（こばな）を つまむ', 'tx-s')}
      ${ok(296, 124, 10)}
      <path d="M170 132Q156 134 146 136" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(222, 186, 'りょうほうの あなを そとから', 'tx-s')}`
  };

  F['nb-clot'] = {
    alt: 'ねんまくの ズーム。ひだり：つまんで おさえて いると、きれた ちの くだに ちの かたまりが できて ふたを する。みぎ：とちゅうで はなすと できかけた かたまりが とれて、また ちが でる',
    box: '0 0 320 170',
    svg: `${panel(8, 8, 148, 154)}${panel(164, 8, 148, 154)}
      ${T(76, 28, 'おさえて いると', 'tx-s')}${T(76, 44, 'かたまりで ふた', 'tx-s')}
      ${zoom(22, 92, 120, 24, { cut: true, clot: true })}
      ${A('M82 58V78', C.arrow, 2.4)}${A('M62 58V80', C.arrow, 2)}${A('M102 58V80', C.arrow, 2)}
      ${ok(142, 28, 8)}
      ${T(228, 28, 'とちゅうで はなすと', 'tx-s')}${T(228, 44, 'とれて また でる', 'tx-s')}
      ${zoom(178, 92, 120, 24, { cut: true })}
      <path d="M252 70Q262 60 270 64Q264 74 252 70Z" style="fill:${C.bloodD}"/>
      ${A('M246 82Q254 74 258 70', C.arrow, 1.6)}
      ${no(298, 28, 8)}`
  };

  F['nb-back'] = {
    alt: 'くらべる ず。ひだり：うえを むくと、はなの ちが のどの おくへ ながれて のみこんで しまい、きもちが わるく なる（ばつ）。みぎ：すこし まえに かがむと、ちは はなの あなから そとへ でる（まる）',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 184)}${panel(164, 8, 148, 184)}
      <g transform="translate(20 38) scale(0.62)">${head(0, 0, 1, { rot: -28, mesh: true, throat: true })}</g>
      ${T(82, 30, 'うえを むく', 'tx-s')}${no(140, 28, 9)}
      ${T(82, 184, 'のどへ ながれる', 'tx-s')}
      <g transform="translate(176 38) scale(0.62)">${head(0, 0, 1, { rot: 14, mesh: true, out: true })}</g>
      ${T(238, 30, 'すこし まえに', 'tx-s')}${ok(296, 28, 9)}
      ${T(238, 184, 'そとへ でる', 'tx-s')}`
  };

  F['nb-dont'] = {
    alt: 'してはいけない こと 2つ。くびの うしろを トントン たたく（ばつ）。ティッシュを はなの おくまで つめる（ばつ）',
    box: '0 0 320 160',
    svg: `${panel(8, 8, 148, 144)}${panel(164, 8, 148, 144)}
      ${face(82, 104, 0.8)}
      ${shape('M38 58Q30 52 34 46L48 54Q50 60 44 62Z', C.skin)}
      <path d="M24 44l-6 -4M26 54l-8 0" style="stroke:${C.arrow};stroke-width:1.4;stroke-linecap:round"/>
      ${T(82, 146, 'くびを トントン', 'tx-s')}${no(138, 26, 9)}
      ${face(238, 104, 0.8)}
      ${shape('M232 90L236 74L242 74L244 90Z', '#ffffff')}
      ${T(238, 146, 'おくまで つめる', 'tx-s')}${no(294, 26, 9)}`
  };

  // おいしゃさんへの めやす
  F['nb-doctor'] = {
    alt: 'おとなが おいしゃさんに そうだんする めやす 4つ。20〜30ぷん おさえても とまらない。くちから あふれるほど でる。あたまを うった あと。なんども くりかえす',
    box: '0 0 320 236',
    svg: `${panel(8, 8, 148, 106)}${panel(164, 8, 148, 106)}${panel(8, 122, 148, 106)}${panel(164, 122, 148, 106)}
      <circle cx="82" cy="54" r="26" style="fill:#fff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="82" cy="54" r="26"/>
      <path d="M82 54L82 32A22 22 0 0 1 82 76Z" style="fill:${C.blood}" opacity="0.35"/>
      <path d="M82 54V34M82 54L94 60" style="stroke:#3a3a3a;stroke-width:2;stroke-linecap:round"/>
      ${T(82, 100, '20〜30ぷん とまらない', 'tx-s')}
      ${drop(224, 52, 1.6)}${drop(244, 44, 1.6)}${drop(256, 62, 1.6)}
      ${T(238, 100, 'とても たくさん でる', 'tx-s')}
      ${face(82, 182, 0.55)}
      <path d="M96 136l8 -6M100 146l10 -2M64 136l-8 -6" style="stroke:${C.blood};stroke-width:1.8;stroke-linecap:round"/>
      ${T(82, 220, 'あたまを うった あと', 'tx-s')}
      ${[0, 1, 2].map(i => drop(212 + i * 26, 166, 1.1)).join('')}
      <path d="M206 186Q238 198 270 186" style="fill:none;stroke:${C.arrow};stroke-width:1.4;marker-end:url(#ah)"/>
      ${T(238, 220, 'なんども くりかえす', 'tx-s')}`
  };

  F['nb-prevent'] = {
    alt: 'はなぢを ふせぐ 3つ。つめを みじかく きる。かわいた へやでは かしつきを つかう。はなは やさしく かむ。はなの あなには ゆびを いれない',
    box: '0 0 320 160',
    svg: `${panel(8, 8, 98, 144)}${panel(111, 8, 98, 144)}${panel(214, 8, 98, 144)}
      ${shape('M36 96Q34 60 50 52H66Q80 60 78 96Z', C.skin)}
      <path d="M44 62Q57 54 70 62" style="fill:none;stroke:#fff;stroke-width:3"/>
      ${ln('M44 60Q57 52 70 60')}
      ${T(57, 124, 'つめを', 'tx-s')}${T(57, 140, 'みじかく', 'tx-s')}
      <rect x="140" y="62" width="40" height="44" rx="10" style="fill:#cde2e8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="140" y="62" width="40" height="44" rx="10"/>
      <path d="M152 56q-4 -8 0 -14M160 56q-4 -10 0 -18M168 56q-4 -8 0 -14" style="fill:none;stroke:#9cc3cf;stroke-width:2.4;stroke-linecap:round"/>
      ${T(160, 124, 'へやを', 'tx-s')}${T(160, 140, 'しめらせる', 'tx-s')}
      ${face(263, 86, 0.62)}
      ${shape('M252 72Q263 66 274 72L272 84Q263 88 254 84Z', '#ffffff')}
      ${T(263, 124, 'はなは', 'tx-s')}${T(263, 140, 'やさしく かむ', 'tx-s')}`
  };

  F['nosebleed-nb-look'] = {
    alt: 'かがみの まえで、じぶんの はなの まんなかを うえから したへ ゆびで なぞる。うえは かたい ほね、したは やわらかい ところ（こばな）。はなの あなには ゆびを いれない',
    box: '0 0 320 210',
    svg: `${panel(8, 8, 304, 194, '#ffffff', 0.45)}
      <rect x="150" y="22" width="146" height="170" rx="70" style="fill:#e3eef2"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="150" y="22" width="146" height="170" rx="70"/>
      ${face(223, 166, 1.15)}
      ${A('M229 92V118', C.green, 2.4)}
      <circle cx="223" cy="98" r="4" style="fill:none;stroke:${C.arrow};stroke-width:1.4"/>
      ${T(80, 60, 'うえは かたい', 'tx')}
      <path d="M118 64Q170 80 216 96" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(80, 120, 'したは', 'tx')}${T(80, 140, 'やわらかい', 'tx')}
      <path d="M118 126Q170 128 214 122" style="fill:none;stroke:${C.arrow};stroke-width:1.2"/>
      ${T(80, 182, 'あなには いれない', 'tx-s')}`
  };
})();
