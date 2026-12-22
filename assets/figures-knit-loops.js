// セーターの のびる しくみの絵（接頭辞 knl-）。部品は figures-kit2.js。
// 色の約束：けいと＝あお（1ぽんを めだたせる ときは あか）、おりもの＝たて ちゃいろ・よこ みどり、のびる むき＝やじるし。
// F['knit-loops'] と F['knit-loops-compare'] は figures-observations.js に ある。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, ng, ok, chip, bar } = window.AHA_KIT2;
  const Y1 = '#6a98bd', Y2 = '#c9634e', W1 = '#b0835a', W2 = '#2e8a63';
  // わ 1こ（うえに まるい わ。x,y は わの まんなか、w はば、h たかさ）
  const loop = (x, y, w, h, col = Y1, sw = 5) => `<path d="M${x - w / 2} ${y + h / 2}C${x - w * 0.75} ${y - h * 0.4} ${x - w * 0.15} ${y - h * 0.75} ${x} ${y - h / 2}C${x + w * 0.15} ${y - h * 0.75} ${x + w * 0.75} ${y - h * 0.4} ${x + w / 2} ${y + h / 2}" style="fill:none;stroke:${col};stroke-width:${sw};stroke-linecap:round"/>`;
  // あみめ（cols × rows）。hi: あかく する れつ
  const knit = (x0, y0, cols, rows, w, h, o = {}) => {
    let s = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) s += loop(x0 + i * w, y0 + j * h * 0.62, w, h, o.hi === j ? Y2 : (o.col || Y1), o.sw || 5);
    return s;
  };
  const weave = (x0, y0, n, d) => {
    let s = '';
    for (let i = 0; i < n; i++) s += `<path d="M${x0 + i * d + d / 2} ${y0}V${y0 + n * d}" style="stroke:${W1};stroke-width:${d * 0.55}"/>`;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if ((i + j) % 2) s += `<rect x="${x0 + i * d}" y="${y0 + j * d + d * 0.22}" width="${d}" height="${d * 0.56}" style="fill:${W2}"/>`;
    return s;
  };

  F['knl-path'] = {
    alt: 'あみものは わを つくり、したの れつの わに くぐらせて つなぐ。いとは わの うえまで いって もどるので、はしから はしより ながい いとが はいる',
    svg: `${knit(70, 70, 5, 3, 44, 50, { hi: 1 })}<path d="M48 156H272" style="stroke:${C.gray};stroke-width:2"/>${T(160, 172, 'はしから はし', 'tx-s')}
      ${T(160, 26, 'あかい いと 1れつ', 'tx-s')}
      ${cap('いとは とおまわり して いる')}`,
  };
  F['knl-wale'] = {
    alt: 'わの たての れつを ウェール、よこの れつを コースと いう',
    svg: `${knit(80, 60, 5, 4, 40, 46)}<rect x="138" y="30" width="44" height="140" rx="8" style="fill:none;stroke:${Y2};stroke-width:3"/><rect x="56" y="85" width="208" height="30" rx="8" style="fill:none;stroke:${C.green};stroke-width:3"/>
      ${T(160, 24, 'ウェール（たて）', 'tx-s')}${T(268, 106, 'コース', 'tx-s', 'start')}
      ${cap('たての れつと よこの れつ')}`,
  };
  F['knl-shape'] = {
    alt: 'よこに ひくと まるい わが よこながに なり、いとは あまり のびなくても ぬのの はばが ひろがる',
    svg: `${knit(40, 80, 3, 3, 30, 50)}${A('M140 100H170')}${knit(194, 92, 3, 3, 46, 30)}
      ${T(70, 172, 'もと', 'tx-s')}${T(240, 172, 'よこに ひく', 'tx-s')}
      ${cap('わの かたちが かわって のびる')}`,
  };
  F['knl-stitch'] = {
    alt: '1つの めの いとの ながさ（ステッチちょう）が みじかいと つまった ぬの、ながいと ゆるい ぬの',
    svg: `${knit(40, 70, 4, 4, 22, 30, { sw: 4 })}${knit(194, 62, 3, 3, 38, 50, { sw: 4 })}
      ${T(74, 160, 'みじかい：つまる', 'tx-s')}${T(232, 160, 'ながい：ゆるい', 'tx-s')}
      ${cap('1めの いとの ながさで かわる')}`,
  };
  F['knl-weftwarp'] = {
    alt: 'よこあみは 1ぽんの いとで よこに わを つくり よこに よく のびる。たてあみは たくさんの たていとで たてに よく のびる',
    svg: `${knit(40, 70, 3, 3, 30, 40)}${A('M30 150H130')}${T(80, 40, 'よこあみ', 'tx')}
      ${[0, 1, 2].map(i => `<path d="M${200 + i * 30} 46V140" style="stroke:${[Y1, Y2, C.green][i]};stroke-width:4;stroke-dasharray:14 6"/>`).join('')}<path d="M290 50V146" class="arw"/>${T(230, 40, 'たてあみ', 'tx')}
      ${cap('よこあみは よこ、たてあみは たて')}`,
  };
  F['knl-rib'] = {
    alt: 'ゴムあみは おもての めと うらの めが よこに こうごに ならぶ。りょうめん おなじ みため、はしが まるまらず、よこに おおきく のびる',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => i % 2 ? [0, 1, 2, 3].map(j => `<path d="M${52 + i * 40} ${60 + j * 26}h28" style="stroke:${Y1};stroke-width:7;stroke-linecap:round"/>`).join('') : [0, 1, 2, 3].map(j => `<path d="M${56 + i * 40} ${52 + j * 26}l10 18l10 -18" style="fill:none;stroke:${Y1};stroke-width:5;stroke-linecap:round"/>`).join('')).join('')}
      ${T(66, 36, 'おもて', 'tx-s')}${T(106, 36, 'うら', 'tx-s')}${A('M40 166H280')}${A('M280 166H40')}
      ${cap('おもてと うらが こうご')}`,
  };
  F['knl-woven'] = {
    alt: 'ひらおりは たていとと よこいとが ちょっかくに くまれ、たて・よこには のびにくく、ななめ（バイアス）だけ すこし のびる',
    svg: `${weave(60, 40, 7, 18)}${ng(220, 70, 12)}${T(250, 76, 'たて・よこ', 'tx-s', 'start')}${A('M210 140L250 100')}${T(250, 150, 'ななめ すこし', 'tx-s', 'start')}
      ${cap('おりものは あまり のびない')}`,
  };
  F['knl-weak'] = {
    alt: 'あみものは かたくずれや ちぢみが おおきく、けだまや ひっかけが できやすい',
    svg: `${knit(50, 70, 4, 3, 36, 40)}<path d="M120 60q6 -30 20 -36" style="fill:none;stroke:${Y2};stroke-width:4"/>${T(150, 22, 'ひっかけ', 'tx-s', 'start')}
      ${[0, 1, 2].map(i => `<circle cx="${230 + i * 22}" cy="${80 + (i % 2) * 20}" r="9" style="fill:#a9c3d8"/>`).join('')}${T(252, 136, 'けだま', 'tx-s')}
      ${cap('のびる かわりに よわい ところも')}`,
  };
  F['knl-unravel'] = {
    alt: 'よこあみの ぬのは きると はしが まるまったり ほどけたり する。1ぽんの いとが つながって いる',
    svg: `${knit(50, 90, 4, 2, 36, 40)}<path d="M176 102Q210 60 240 110T300 80" style="fill:none;stroke:${Y1};stroke-width:5;stroke-linecap:round"/>${T(250, 140, 'ほどける', 'tx-s')}
      ${cap('きると ほどける')}`,
  };
  F['knl-cuff'] = {
    alt: 'セーターの そでぐちと むねの ところで、あみめの ならびかたを くらべる。たてすじが ならんで いたら ゴムあみかも しれない',
    svg: `<path d="M110 30L60 44L22 132L56 146L82 84V160H198V84L224 146L258 132L220 44L170 30Q140 46 110 30Z" style="fill:${Y1};opacity:.45"/>
      <path d="M22 132L56 146L50 162L16 148Z" style="fill:${Y1}"/>${[0, 1, 2, 3].map(i => `<path d="M${27 + i * 8} ${135 + i * 3.3}L${22 + i * 8} ${149 + i * 3.3}" style="stroke:#fff;stroke-width:2"/>`).join('')}
      <circle cx="36" cy="147" r="25" style="fill:none;stroke:${Y2};stroke-width:3"/><circle cx="140" cy="100" r="25" style="fill:none;stroke:${Y2};stroke-width:3"/>
      ${T(140, 105, 'むね', 'tx-s')}${T(25, 76, 'そでぐち', 'tx-s')}${T(284, 96, 'おなじ？', 'tx-s')}
      ${cap('あみめを くらべよう')}`,
  };
})();
