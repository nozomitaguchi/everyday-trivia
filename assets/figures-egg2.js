// たまご（2）: たまごとは何か（trivia/egg-basics.md）。
// から → カルシウム → あな → いき → クチクラ → GPセンター → 2まいの まく → きしつが できる → おおきく なる
// → 2しゅるいの しろみ → きみの そう → カラザ → おおきさ → きみは おなじ → ニワトリの としで かわる → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const E = window.AHA_EGG;
  const { T, C, ln, panel, arrow, f1, egg, bird, chick, cracked, cross, check } = E;
  const L = (d, w = 1.4, c = '#5b5a52', extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${extra}"/>`;

  // よこむきの たまごの かたち（ひだりが まるい ほう、みぎが とがった ほう）
  const eggD = (cx, cy, w, h) => {
    const l = cx - w / 2, r = cx + w / 2, tx = cx - w * 0.06, t = cy - h / 2, b = cy + h / 2;
    return `M${f1(l)} ${cy}C${f1(l)} ${f1(cy - h * 0.3)} ${f1(tx - w * 0.28)} ${f1(t)} ${f1(tx)} ${f1(t)}C${f1(tx + w * 0.32)} ${f1(t)} ${f1(r)} ${f1(cy - h * 0.2)} ${f1(r)} ${cy}C${f1(r)} ${f1(cy + h * 0.2)} ${f1(tx + w * 0.32)} ${f1(b)} ${f1(tx)} ${f1(b)}C${f1(tx - w * 0.28)} ${f1(b)} ${f1(l)} ${f1(cy + h * 0.3)} ${f1(l)} ${cy}Z`;
  };
  const eggH = (cx, cy, w, h, fill = C.shell, o = '') => `<path d="${eggD(cx, cy, w, h)}" style="fill:${fill};stroke:${C.shellD};stroke-width:1.6${o}"/>`;
  // たまごの だんめん。o.air: きしつの おおきさ（0〜1）
  const section = (cx, cy, w, h, o = {}) => {
    const air = o.air ?? 0.5;
    const l = cx - w / 2;
    let s = eggH(cx, cy, w, h);
    s += `<path d="${eggD(cx, cy, w - 9, h - 9)}" style="fill:${C.white};stroke:#e3d6bb;stroke-width:1.4"/>`;
    if (air > 0) s += `<path d="M${f1(l + 5)} ${cy}C${f1(l + 5)} ${f1(cy - h * 0.26)} ${f1(l + w * 0.08)} ${f1(cy - h * 0.36)} ${f1(l + w * (0.1 + air * 0.06))} ${f1(cy - h * 0.38)}Q${f1(l + w * (0.06 + air * 0.1))} ${cy} ${f1(l + w * (0.1 + air * 0.06))} ${f1(cy + h * 0.38)}C${f1(l + w * 0.08)} ${f1(cy + h * 0.36)} ${f1(l + 5)} ${f1(cy + h * 0.26)} ${f1(l + 5)} ${cy}Z" style="fill:#e6f0f3;stroke:#9fb6bf;stroke-width:1.2"/>`;
    s += `<ellipse cx="${f1(cx + w * 0.04)}" cy="${cy}" rx="${f1(w * 0.3)}" ry="${f1(h * 0.33)}" style="fill:#ebe4cf;stroke:#d3c6a6;stroke-width:1.1"/>`;
    if (o.chalaza !== false) s += L(`M${f1(cx - w * 0.14)} ${cy}q-6 -4 -12 0t-12 0M${f1(cx + w * 0.2)} ${cy}q6 4 12 0t12 0`, 4, '#d6cbad');
    s += `<circle cx="${f1(cx + w * 0.03)}" cy="${cy}" r="${f1(h * 0.22)}" style="fill:${C.yolk};stroke:${C.yolkD};stroke-width:1.2"/>`;
    return s;
  };
  const tag = (x, y, x2, y2, t, a = 'start') => `${L(`M${x} ${y}L${x2} ${y2}`, 1.1, '#8c8a80')}<circle cx="${x}" cy="${y}" r="2.4" style="fill:#5b5a52"/>${T(x2 + (a === 'start' ? 4 : a === 'end' ? -4 : 0), y2 + 4, t, 'tx-s', a)}`;
  const bowl = (cx, cy, w = 90) => `<path d="M${cx - w / 2} ${cy}h${w}c-4 ${w * 0.32} -${w * 0.2} ${w * 0.42} -${w * 0.3} ${w * 0.42}h-${w * 0.4}c-${w * 0.1} 0 -${w * 0.26} -${w * 0.1} -${w * 0.3} -${w * 0.42}Z" style="fill:#e6edf0;stroke:#a9b8bf;stroke-width:1.4"/>`;
  window.AHA_EGG2 = { eggD, eggH, section, tag, L, bowl };

  F['egg-basics'] = {
    alt: 'たまごの だんめん。そとから から、2まいの うすい まく、まるい ほうの くうきの へや「きしつ」、2しゅるいの しろみ、カラザ、きみ',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.paper, 0.9)}
      ${section(160, 100, 220, 150, { air: 0.6 })}
      ${tag(70, 40, 40, 22, 'から', 'end')}
      ${tag(56, 100, 30, 150, 'きしつ', 'middle')}
      ${tag(250, 52, 280, 26, 'まく 2まい', 'end')}
      ${tag(214, 120, 270, 176, 'しろみ', 'start')}
      ${tag(166, 100, 168, 190, 'きみ', 'middle')}
      ${tag(112, 98, 98, 182, 'カラザ', 'middle')}`,
  };

  F['eb-shell-calcium'] = {
    alt: 'から は、かわかした おもさの やく 94パーセントが たんさんカルシウム。かいがらや せっかいせきと おなじ せいぶん',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${egg(60, 80, 40)}
      <rect x="120" y="44" width="180" height="26" rx="5" style="fill:#e6e1d4;stroke:#a9a28f"/>
      <rect x="120" y="44" width="169" height="26" rx="5" style="fill:#ffffff;stroke:#a9a28f"/>
      ${T(204, 62, 'たんさんカルシウム', 'tx-k')}
      ${T(210, 90, 'やく 94パーセント', 'tx')}
      <path d="M140 140c10-24 40-24 50 0c-8 6-42 6-50 0Z" style="fill:#f3e7d6;stroke:#b0835a"/>${L('M150 136l14-18M165 138v-22M180 136l-14-18', 1, '#b0835a')}
      ${T(165, 166, 'かいがら', 'tx-s')}
      <path d="M232 146l10-26 26 -4 18 18 -8 14Z" style="fill:#e8e6e0;stroke:#8c8a80"/>${T(258, 166, 'せっかいせき', 'tx-s')}
      ${T(60, 150, 'から', 'tx-s')}${T(210, 112, 'おなじ なかま', 'tx-s')}`,
  };

  const pores = (cx, cy, w, h, n = 60) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (i * 2.399) % (Math.PI * 2), rr = Math.sqrt((i + 0.5) / n) * 0.42;
      s += `<circle cx="${f1(cx + Math.cos(a) * w * rr)}" cy="${f1(cy + Math.sin(a) * h * rr)}" r="1.5" style="fill:#9a7d58"/>`;
    }
    return s;
  };
  F['eb-pores'] = {
    alt: 'から には、いきを する ための ちいさな あな「きこう」が、1こに 7000〜17000も ある',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${eggH(92, 100, 140, 110)}${pores(88, 100, 140, 110, 70)}
      <circle cx="232" cy="92" r="56" style="fill:${C.shell};stroke:#5b5a52;stroke-width:3"/>
      ${[[210, 70], [240, 66], [262, 92], [226, 100], [204, 116], [250, 122], [232, 132], [196, 90]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="3" style="fill:#7d6040"/>`).join('')}
      ${L('M174 104L150 104', 1.2, '#5b5a52', ';stroke-dasharray:4 3')}
      ${T(232, 170, 'きこう（ちいさな あな）', 'tx-s')}
      ${T(92, 180, '1こに 7000〜17000', 'tx')}`,
  };

  F['eb-breathe'] = {
    alt: 'そだって いる ひよこの もとは、から の あなから さんそを とりいれ、にさんかたんそと すいぶんを そとへ だす',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${eggH(160, 104, 170, 130)}
      <path d="${eggD(160, 104, 160, 120)}" style="fill:${C.white}"/>
      ${chick(160, 108, 1.5)}
      ${arrow(36, 70, 84, 86, C.blue, 2.6)}${T(40, 54, 'さんそ', 'tx', 'start')}
      ${arrow(236, 86, 286, 66, C.red, 2.6)}${T(300, 52, 'にさんかたんそ', 'tx-s', 'end')}
      ${arrow(236, 128, 286, 150, '#6a98bd', 2.2)}${T(300, 172, 'すいぶん', 'tx-s', 'end')}
      ${T(70, 172, 'あなを とおる', 'tx-s')}`,
  };

  F['eb-cuticle'] = {
    alt: 'あたらしい たまごの ひょうめんは「クチクラ」と いう うすい まくで おおわれ、ばいきんが はいるのを ふせぐ。みずで あらったり こすったり すると とれる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M20 120h120v40H20z" style="fill:${C.shell};stroke:${C.shellD}"/>
      <path d="M20 112h120v8H20z" style="fill:#d9e9c9;stroke:#8fae78"/>
      ${[34, 64, 100, 128].map(x => `<path d="M${x} 120v40" style="stroke:#9a7d58;stroke-width:2"/>`).join('')}
      ${T(80, 100, 'クチクラ', 'tx')}
      ${[[40, 60], [80, 52], [120, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#8f83bf"/>`).join('')}
      ${cross(80, 84, 8)}
      ${T(80, 184, 'ばいきんを ふせぐ', 'tx-s')}
      ${arrow(150, 130, 178, 130, '#5b5a52', 2.4)}
      <path d="M184 120h120v40H184z" style="fill:${C.shell};stroke:${C.shellD}"/>
      ${[198, 228, 264, 292].map(x => `<path d="M${x} 120v40" style="stroke:#9a7d58;stroke-width:2"/>`).join('')}
      ${[0, 1, 2, 3].map(i => `<path d="M${200 + i * 26} 70q4 10 0 18" style="fill:none;stroke:${C.blue};stroke-width:2.4"/>`).join('')}
      ${T(244, 60, 'あらう・こする', 'tx-s')}
      ${T(244, 184, 'クチクラが とれる', 'tx-s')}`,
  };

  F['eb-gp-wash'] = {
    alt: 'にほんの たまごは、うまれると すぐ GPセンターに はこばれ、しょうどくえきの はいった おゆと ブラシで あらって ころす',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <rect x="20" y="110" width="280" height="12" rx="6" style="fill:#c9c4b4;stroke:#8c8a80"/>
      ${[50, 100, 150, 200, 250].map(x => egg(x, 98, 12)).join('')}
      ${[130, 160, 190].map(x => `<rect x="${x - 6}" y="60" width="12" height="22" rx="3" style="fill:#e09d62"/>${L(`M${x - 6} 84v8M${x} 84v8M${x + 6} 84v8`, 1.4, '#8c6a46')}`).join('')}
      ${[118, 148, 178, 208].map(x => `<path d="M${x} 50q3 8 0 14" style="fill:none;stroke:${C.blue};stroke-width:2"/>`).join('')}
      ${T(160, 40, 'おゆ ＋ しょうどくえき', 'tx-s')}
      ${T(160, 146, 'ブラシで あらう', 'tx')}
      ${T(40, 170, 'GPセンター', 'tx-s', 'start')}${arrow(240, 166, 296, 166, '#5b5a52', 2)}`,
  };

  F['eb-air-cell'] = {
    alt: 'から の うちがわの 2まいの まくが、まるい ほうの はしで はなれて、くうきの へや「きしつ」が できる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${section(130, 100, 190, 130, { air: 0.8 })}
      <circle cx="252" cy="96" r="52" style="fill:${C.white};stroke:#5b5a52;stroke-width:3"/>
      <path d="M216 52c-16 30-16 60 0 90" style="fill:none;stroke:${C.shellD};stroke-width:8"/>
      <path d="M226 56c-14 28-14 54 0 82" style="fill:none;stroke:#e3d6bb;stroke-width:3"/>
      <path d="M234 64c-8 20-8 44 0 66" style="fill:none;stroke:#e3d6bb;stroke-width:3"/>
      <path d="M226 56c-14 28-14 54 0 82l8 -8c-8 -22 -8 -46 0 -66Z" style="fill:#e6f0f3"/>
      ${L('M60 96L200 96', 1, '#5b5a52', ';stroke-dasharray:4 3')}
      ${T(270, 82, 'そとの まく', 'tx-s')}${T(274, 116, 'うちの まく', 'tx-s')}
      ${T(130, 186, 'まるい ほうで はなれる', 'tx')}`,
  };

  F['eb-air-cell-cool'] = {
    alt: 'からだの なかは あたたかいので、うまれた ばかりの たまごには きしつが ほとんど ない。ひえて なかみが ちぢむと、まるい ほうに すきまが できる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${section(80, 90, 120, 86, { air: 0 })}
      ${T(80, 32, 'うまれた とき', 'tx-s')}${T(80, 156, 'あたたかい', 'tx-s')}
      ${arrow(150, 90, 180, 90, '#5b5a52', 2.4)}
      ${section(244, 90, 120, 86, { air: 0.5 })}
      ${T(244, 32, 'ひえると', 'tx-s')}${T(244, 156, 'ちぢんで すきま', 'tx-s')}
      ${T(160, 180, 'きしつが できる', 'tx')}`,
  };

  F['eb-air-cell-grow'] = {
    alt: 'ひにちが たつと、なかの みずが から の あなから じょうはつして、きしつが だんだん おおきく なる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${[0, 1, 2].map(i => `${section(60 + i * 100, 86, 84, 62, { air: 0.2 + i * 0.6, chalaza: false })}`).join('')}
      ${T(60, 140, 'うまれて すぐ', 'tx-s')}${T(160, 140, 'すこし たつ', 'tx-s')}${T(260, 140, 'もっと たつ', 'tx-s')}
      ${[0, 1].map(i => arrow(104 + i * 100, 86, 116 + i * 100, 86, '#5b5a52', 2)).join('')}
      ${[0, 1, 2].map(i => `<path d="M${250 + i * 8} 46q3 -8 0 -14" style="fill:none;stroke:${C.blue};stroke-width:2"/>`).join('')}
      ${T(160, 172, 'みずが にげて きしつが おおきく', 'tx')}`,
  };

  F['eb-two-whites'] = {
    alt: 'しろみは 2しゅるい。きみの まわりに もりあがる ねばりの ある「のうこう らんぱく」と、そとに ひろがる さらさらの「すいようせい らんぱく」',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M40 132c-10-30 50-50 120-46s132 14 124 46c-6 22-70 34-124 32s-114-10-120-32Z" style="fill:#f7f5ee;stroke:#d8d1bc;stroke-width:1.4"/>
      <ellipse cx="160" cy="120" rx="66" ry="30" style="fill:#e8e0c8;stroke:#c9bd9b;stroke-width:1.4"/>
      <circle cx="160" cy="112" r="24" style="fill:${C.yolk};stroke:${C.yolkD};stroke-width:1.2"/>
      ${L('M112 126L76 72', 1.1, '#8c8a80')}<circle cx="112" cy="126" r="2.4" style="fill:#5b5a52"/>
      ${L('M270 138L262 72', 1.1, '#8c8a80')}<circle cx="270" cy="138" r="2.4" style="fill:#5b5a52"/>
      ${T(76, 62, 'のうこう らんぱく', 'tx-s')}${T(262, 62, 'すいようせい', 'tx-s')}
      ${T(76, 42, 'もりあがる', 'tx-s')}${T(262, 42, 'さらさら', 'tx-s')}
      <rect x="40" y="172" width="240" height="4" style="fill:#a9b8bf"/>
      ${T(160, 194, 'ひらたい おさらに わった ところ', 'tx-s')}`,
  };

  F['eb-yolk-layers'] = {
    alt: 'きみには、いろの こい そうと うすい そうが こうごに かさなった わが みえる ことが ある。てっぺんの はいから まんなかへ くだのような「ラテブラ」が のびる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${[70, 60, 50, 40, 30, 20].map((r, i) => `<circle cx="120" cy="104" r="${r}" style="fill:${i % 2 ? '#f5c95a' : C.yolk};stroke:${C.yolkD};stroke-width:${i ? 0.6 : 1.4}"/>`).join('')}
      <path d="M114 34c0 30 2 50 6 70c4-20 6-40 6-70Z" style="fill:#fbf1d0;stroke:#e2c784"/>
      <circle cx="120" cy="104" r="7" style="fill:#fbf1d0;stroke:#e2c784"/>
      <ellipse cx="120" cy="34" rx="10" ry="4" style="fill:#fffdf6;stroke:#e8dcc0"/>
      ${tag(130, 34, 220, 40, 'はい', 'start')}
      ${tag(122, 74, 220, 80, 'ラテブラ', 'start')}
      ${tag(182, 120, 220, 124, 'こい・うすい そう', 'start')}
      ${T(230, 160, 'いつも みえる', 'tx-s', 'start')}${T(230, 176, 'わけでは ない', 'tx-s', 'start')}`,
  };

  F['eb-parts'] = {
    alt: 'きみの りょうはしの しろい ひも「カラザ」は、きみを たまごの まんなかに とめて おく',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${section(160, 92, 230, 140, { air: 0.4 })}
      ${tag(110, 92, 80, 168, 'カラザ', 'middle')}${tag(232, 92, 250, 168, 'カラザ', 'middle')}
      ${arrow(124, 40, 146, 66, C.red, 2)}${arrow(196, 40, 174, 66, C.red, 2)}
      ${T(160, 30, 'まんなかに とめる', 'tx')}`,
  };

  const sizes = [['LL', 76], ['L', 70], ['M', 64], ['MS', 58], ['S', 52], ['SS', 46]];
  F['eb-sizes'] = {
    alt: 'たまごの おおきさの 6つの だん。LL 70〜76グラム、L 64〜70、M 58〜64、MS 52〜58、S 46〜52、SS 40〜46グラム',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${sizes.map(([n, g], i) => `${egg(34 + i * 50, 92 - (g - 46) * 0.25, 13 + (g - 46) * 0.28)}${T(34 + i * 50, 136, n, 'tx')}${T(34 + i * 50, 154, `${g - 6}〜${g}`, 'tx-s')}`).join('')}
      ${T(160, 180, 'グラム（6グラムずつ）', 'tx-s')}`,
  };

  F['eb-sizes-why'] = {
    alt: 'たまごは 40グラムから 76グラムまで 6グラムずつ 6つに わけ、はこや パックに その なまえを かく',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <path d="M20 110h220" style="stroke:#8c8a80;stroke-width:2"/>
      ${[40, 46, 52, 58, 64, 70, 76].map((g, i) => `<path d="M${20 + i * 36} 104v12" style="stroke:#8c8a80;stroke-width:1.6"/>${T(20 + i * 36, 134, g, 'tx-s')}`).join('')}
      ${['SS', 'S', 'MS', 'M', 'L', 'LL'].map((n, i) => T(38 + i * 36, 96, n, 'tx')).join('')}
      ${T(130, 158, 'グラム', 'tx-s')}
      <rect x="252" y="66" width="56" height="44" rx="4" style="fill:#e6edf0;stroke:#a9b8bf"/>
      <rect x="262" y="76" width="36" height="22" rx="3" style="fill:#e09d62"/>${T(280, 92, 'M', 'tx-k')}
      ${T(280, 150, 'パックに', 'tx-s')}${T(280, 166, 'かく', 'tx-s')}`,
  };

  F['eb-yolk-same'] = {
    alt: 'おおきい たまごも ちいさい たまごも、きみの おもさは ほとんど おなじ。ちがうのは しろみの りょう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M20 112c-6-30 40-46 70-42s70 14 66 42c-4 22-40 30-70 28s-62-8-66-28Z" style="fill:#f4f1e8;stroke:#d8d1bc;stroke-width:1.4"/>
      <circle cx="88" cy="104" r="24" style="fill:${C.yolk};stroke:${C.yolkD}"/>
      ${T(88, 40, 'L', 'tx-b')}
      <path d="M188 110c-4-20 26-30 46-28s48 10 44 28c-2 16-26 20-46 18s-42-4-44-18Z" style="fill:#f4f1e8;stroke:#d8d1bc;stroke-width:1.4"/>
      <circle cx="234" cy="104" r="24" style="fill:${C.yolk};stroke:${C.yolkD}"/>
      ${T(234, 40, 'S', 'tx-b')}
      ${T(160, 108, '＝', 'tx-b')}
      ${T(88, 164, 'しろみ おおい', 'tx-s')}${T(234, 164, 'しろみ すくない', 'tx-s')}
      ${T(160, 188, 'きみは ほとんど おなじ おもさ', 'tx')}`,
  };

  F['eb-hen-age'] = {
    alt: 'うみはじめた ころの たまごは ちいさく、ニワトリが としを とると だんだん おおきく なり、さいごには ばい ちかくに なる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${bird(60, 64, 0.7)}${bird(160, 60, 0.85)}${bird(262, 56, 1)}
      ${egg(60, 134, 13)}${egg(160, 130, 17)}${egg(262, 126, 21)}
      ${arrow(96, 132, 130, 132, '#5b5a52', 2)}${arrow(196, 130, 230, 130, '#5b5a52', 2)}
      ${T(60, 174, 'うみはじめ', 'tx-s')}${T(262, 174, 'ばい ちかく', 'tx-s')}`,
  };

  F['eb-look-boiled'] = {
    alt: 'ゆでたまごの から を むいたら、まるい ほうと とがった ほうの どちらに へこみが あるか、よそうして から みる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M70 100c0-30 30-50 80-50s100 26 100 50-50 50-100 50-80-20-80-50Z" style="fill:#fbfaf5;stroke:#cfc8b4;stroke-width:1.6"/>
      <path d="M70 100c0-18 6-30 14-36c-6 12-8 24-8 36s2 24 8 36c-8-6-14-18-14-36Z" style="fill:#e6e1d4"/>
      <path d="M84 66c12 10 12 58 0 68" style="fill:none;stroke:#cfc8b4;stroke-width:1.4"/>
      <circle cx="96" cy="100" r="38" style="fill:none;stroke:${C.red};stroke-width:2.4;stroke-dasharray:6 4"/>
      ${T(96, 168, 'まるい ほう', 'tx-s')}${T(244, 168, 'とがった ほう', 'tx-s')}
      ${T(160, 30, 'へこみは どっち？', 'tx')}
      ${T(160, 192, 'ゆでるのは おとな', 'tx-s')}`,
  };

  F['eb-look-whites'] = {
    alt: 'おとなが たまごを わったら、もりあがった しろみと、ひろがる さらさらの しろみの さかいめを さがす。パックの エルや エムの もじと たまごの おおきさも くらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <path d="M24 110c-6-24 34-40 86-38s92 14 88 38c-4 18-46 26-88 24s-82-6-86-24Z" style="fill:#f7f5ee;stroke:#d8d1bc;stroke-width:1.4"/>
      <ellipse cx="110" cy="104" rx="50" ry="22" style="fill:#e8e0c8;stroke:#c9bd9b;stroke-width:1.4"/>
      <circle cx="110" cy="100" r="18" style="fill:${C.yolk};stroke:${C.yolkD}"/>
      <ellipse cx="110" cy="104" rx="50" ry="22" style="fill:none;stroke:${C.red};stroke-width:2.4;stroke-dasharray:5 4"/>
      ${T(110, 160, 'さかいめは どこ？', 'tx-s')}
      <rect x="226" y="70" width="76" height="56" rx="4" style="fill:#e6edf0;stroke:#a9b8bf"/>
      <rect x="236" y="80" width="26" height="18" rx="3" style="fill:#e09d62"/>${T(249, 94, 'L', 'tx-k')}
      ${egg(282, 104, 12)}
      ${T(264, 150, 'もじと おおきさ', 'tx-s')}
      ${T(160, 190, 'わるのは おとな', 'tx-s')}`,
  };
  F['eb-shell-pillbug'] = {
    alt: 'たまごの からも ダンゴムシの からも、たんさん カルシウムで かたく なって いる',
    svg: `<ellipse cx="80" cy="92" rx="38" ry="48" style="fill:#fbf3e4;stroke:#b9a88a;stroke-width:2"/>${T(80, 160, 'たまごの から', 'tx-s')}<path d="M196 112 a44 34 0 0 1 88 0 Z" style="fill:#6b7077"/><path d="M210 112 v-22 M226 112 v-30 M242 112 v-33 M258 112 v-30 M274 112 v-22" style="stroke:#9aa0a6;stroke-width:2"/>${T(240, 160, 'ダンゴムシの から', 'tx-s')}${T(160, 98, '＝', 'tx')}${T(160, 188, 'どちらも たんさん カルシウム', 'tx-s')}`,
  };
})();
