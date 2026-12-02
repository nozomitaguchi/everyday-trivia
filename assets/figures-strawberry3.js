// いちご（3）: さきっぽ（trivia/strawberry-tip.md）。さきから じゅくす → 4つに わけて とうど → とうの りょう → すっぱさは おなじ → ひょう
// → ひかりで はかる きかい → りゆうは まだ なぞ → あかい いろの もと → しろい いちご → じゅくすまでの ひかず → あたたかさの ちょきん → たべる じゅんばん → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_STRAWBERRY || {};
  const none = () => '';
  const T = S.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const C = S.C || { red: '#c9634e', redD: '#9e4434', flesh: '#f2c4bb', ach: '#e5b844', achD: '#a8842a', leaf: '#2e8a63', green: '#cfe4b5', embD: '#5f9a55', paper: '#faf6ec', sig: '#8f83bf' };
  const panel = S.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const arrow = S.arrow || none, cross = S.cross || none, ring = S.ring || none, eye = S.eye || none;
  const berry = S.berry || none, cut = S.cut || none, shape = S.shape || none, calyx = S.calyx || none, achene = S.achene || none;
  const f1 = n => (+n).toFixed(1);
  const bg = (h = 190) => panel(4, 4, 312, h - 8, C.paper, 0.9);
  const WHITE = '#f4efe2', WHITED = '#c9c3b2';
  // いちごの りんかくを てんの れつに する（clipPath を つかわない。おなじ えが ページに なんども でても こわれない）
  const outline = (cx, cy, s) => {
    const P = (x, y) => [cx + x * s, cy + y * s];
    const segs = [[[0, -0.82], [0.5, -1.02], [0.98, -0.8], [0.95, -0.28]], [[0.95, -0.28], [0.92, 0.3], [0.4, 0.82], [0, 1]], [[0, 1], [-0.4, 0.82], [-0.92, 0.3], [-0.95, -0.28]], [[-0.95, -0.28], [-0.98, -0.8], [-0.5, -1.02], [0, -0.82]]];
    const pts = [];
    segs.forEach(sg => {
      const [a, b, c, d] = sg.map(q => P(q[0], q[1]));
      for (let i = 0; i < 16; i++) {
        const t = i / 16, u = 1 - t;
        pts.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]);
      }
    });
    return pts;
  };
  // y1〜y2 の あいだ だけを のこす
  const band = (pts, y1, y2) => {
    const cutH = (ps, y, keepBelow) => {
      const out = [];
      for (let i = 0; i < ps.length; i++) {
        const A = ps[i], B = ps[(i + 1) % ps.length];
        const inA = keepBelow ? A[1] >= y : A[1] <= y, inB = keepBelow ? B[1] >= y : B[1] <= y;
        if (inA) out.push(A);
        if (inA !== inB) { const t = (y - A[1]) / (B[1] - A[1]); out.push([A[0] + (B[0] - A[0]) * t, y]); }
      }
      return out;
    };
    const q = cutH(cutH(pts, y1, true), y2, false);
    return q.length ? 'M' + q.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z' : '';
  };
  // さきから いろが つく いちご。p＝あかい わりあい（さきから）
  const ripening = (cx, cy, s, p) => {
    const top = cy - s * 0.82, bot = cy + s, cutY = bot - (bot - top) * p;
    const base = p <= 0 ? C.green : WHITE;
    const red = p > 0 ? band(outline(cx, cy, s), cutY, bot + 1) : '';
    return `<path d="${shape(cx, cy, s)}" style="fill:${base};stroke:${p <= 0 ? C.embD : WHITED};stroke-width:1.4"/>
      ${red ? `<path d="${red}" style="fill:${C.red}"/><path d="${shape(cx, cy, s)}" style="fill:none;stroke:${p >= 1 ? C.redD : WHITED};stroke-width:1.4"/>` : ''}
      ${calyx(cx, cy, s)}`;
  };
  // よこに 4つに わけた いちご（さきが いちばん こい）
  const sliced = (cx, cy, s, cols) => {
    const top = cy - s * 0.82, h = (cy + s - top) / 4, pts = outline(cx, cy, s);
    let g = '';
    cols.forEach((c, i) => {
      const y0 = top + h * (3 - i);
      g += `<path d="${band(pts, y0, y0 + h)}" style="fill:${c}"/>`;
      if (i < 3) g += `<path d="M${f1(cx - s)} ${f1(y0)}H${f1(cx + s)}" style="stroke:#fff;stroke-width:2.4"/>`;
    });
    return g + `<path d="${shape(cx, cy, s)}" style="fill:none;stroke:${C.redD};stroke-width:1.2"/>` + calyx(cx, cy, s);
  };
  const thermo = (x, y, h, lvl, col) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="6" style="fill:#fff;stroke:#5b5a52;stroke-width:1.2"/><rect x="${x - 3}" y="${f1(y + h * (1 - lvl))}" width="6" height="${f1(h * lvl)}" rx="3" style="fill:${col}"/><circle cx="${x}" cy="${y + h + 6}" r="8" style="fill:${col};stroke:#5b5a52;stroke-width:1.2"/>`;

  F['strawberry-tip'] = {
    alt: 'いちごは さきっぽから あかく なり、さきっぽの ほうが あまい',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${ripening(90, 94, 64, 0.62)}
      ${arrow(190, 150, 120, 150)}
      ${T(250, 140, 'さきから あかく', 'tx')}${T(250, 160, 'さきが あまい', 'tx')}
      ${arrow(190, 70, 112, 60)}${T(250, 66, 'へたの ほう', 'tx-s')}${T(250, 82, 'しろっぽい', 'tx-s')}`,
  };

  F['sbt-ripen-order'] = {
    alt: 'いちごが じゅくす じゅんばん。みどり → しろ → さきっぽから あかく → ぜんぶ あか',
    box: '0 0 320 170',
    svg: `${bg(170)}
      ${ripening(44, 80, 30, 0)}${ripening(120, 80, 32, 0.0001)}${ripening(198, 80, 34, 0.5)}${ripening(278, 80, 36, 1)}
      ${arrow(72, 80, 86, 80)}${arrow(150, 80, 162, 80)}${arrow(232, 80, 240, 80)}
      ${T(44, 136, 'みどり', 'tx-s')}${T(120, 136, 'しろ', 'tx-s')}${T(198, 136, 'さきから', 'tx-s')}${T(278, 136, 'あか', 'tx-s')}
      ${T(160, 160, 'さきっぽから じゅくす', 'tx-s')}`,
  };

  F['sbt-brix'] = {
    alt: 'べにほっぺを さき（1）から へたがわ（4）まで 4つに わけた とうど。10.0、8.6、7.8、7.0',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${sliced(84, 98, 70, ['#c9634e', '#d27866', '#dc9080', '#e6a999'])}
      ${[['さき', 10.0], ['2ばんめ', 8.6], ['3ばんめ', 7.8], ['へたがわ', 7.0]].map(([n, v], i) => {
        const y = 160 - i * 38;
        return `${T(176, y + 4, n, 'tx-s', 'start')}<rect x="226" y="${y - 8}" width="${f1(v * 6.4)}" height="14" rx="3" style="fill:#c9634e"/>${T(222, y + 4, '', 'tx-s')}${T(f1(230 + v * 6.4), y + 4, v.toFixed(1), 'tx-s', 'start')}`;
      }).join('')}
      ${T(84, 194, 'とうど（あまさの めやす）', 'tx-s')}`,
  };

  F['sbt-sugar'] = {
    alt: 'しるの 1リットルに とけて いる とうの りょう。さきは 82.8グラム、へたがわは 52.2グラム',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="60" y="${f1(160 - 82.8 * 1.4)}" width="60" height="${f1(82.8 * 1.4)}" rx="4" style="fill:#c9634e"/>
      <rect x="200" y="${f1(160 - 52.2 * 1.4)}" width="60" height="${f1(52.2 * 1.4)}" rx="4" style="fill:#e6a999"/>
      ${T(90, f1(152 - 82.8 * 1.4), '82.8グラム', 'tx')}${T(230, f1(152 - 52.2 * 1.4), '52.2グラム', 'tx')}
      <path d="M40 160H280" style="stroke:#5b5a52;stroke-width:1.2"/>
      ${T(90, 178, 'さき', 'tx')}${T(230, 178, 'へたがわ', 'tx')}`,
  };

  F['sbt-acid'] = {
    alt: 'すっぱさの もと（ゆうきさん）は、さきも へたがわも ほぼ おなじ。だから あまさ÷すっぱさは さきが 10.9、へたがわが 6.5',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${T(20, 36, 'すっぱさの もと', 'tx', 'start')}
      ${[9.3, 9.1, 9.3, 10.9].map((v, i) => `<rect x="${150 + i * 38}" y="${f1(66 - v * 3)}" width="26" height="${f1(v * 3)}" rx="3" style="fill:#e5b844"/>`).join('')}
      ${T(20, 60, 'どこも ほぼ おなじ', 'tx-s', 'start')}
      ${T(20, 110, 'あまさ ÷ すっぱさ', 'tx', 'start')}
      ${[10.9, 9.5, 8.5, 6.5].map((v, i) => `<rect x="${150 + i * 38}" y="${f1(170 - v * 6)}" width="26" height="${f1(v * 6)}" rx="3" style="fill:#c9634e"/>`).join('')}
      ${T(163, 188, 'さき', 'tx-s')}${T(277, 188, 'へた', 'tx-s')}
      ${T(20, 134, 'さきが おおきい', 'tx-s', 'start')}`,
  };

  F['sbt-table'] = {
    alt: 'ひょう。さき、2ばんめ、3ばんめ、へたがわ の じゅんに、とうどと あまさ÷すっぱさが ちいさく なる',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${[['さき', '10.0', '10.9'], ['2ばんめ', '8.6', '9.5'], ['3ばんめ', '7.8', '8.5'], ['へたがわ', '7.0', '6.5']].map(([a, b, c], i) => `
        <rect x="16" y="${22 + i * 40}" width="288" height="32" rx="6" style="fill:${['#f0b7a6', '#f4c8bb', '#f7d8cf', '#fae8e2'][i]}"/>
        ${T(28, 43 + i * 40, a, 'tx-k', 'start')}${T(176, 43 + i * 40, b, 'tx-k')}${T(258, 43 + i * 40, c, 'tx-k')}`).join('')}
      ${T(176, 192, 'とうど', 'tx-s')}${T(258, 192, 'あまさ÷すっぱさ', 'tx-s')}`,
  };

  F['sbt-sensor'] = {
    alt: 'きらずに ひかりで とうどを はかる きかい。いちご ぜんたいと いちばん よく あう まんなかを はかる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="20" y="130" width="280" height="14" rx="4" style="fill:#c9c3b2"/>
      ${berry(160, 96, 36)}
      <rect x="132" y="22" width="56" height="26" rx="6" style="fill:#6a98bd"/>${T(160, 40, 'ひかり', 'tx-w')}
      <path d="M150 48L156 96M170 48L164 96" style="stroke:#e5b844;stroke-width:2;stroke-dasharray:4 3"/>
      ${ring(160, 96, 10)}
      ${T(160, 170, 'まんなかを はかると ただしく でやすい', 'tx-s')}`,
  };

  F['sbt-unknown'] = {
    alt: 'なぜ さきっぽに とうが あつまるのかは、まだ わかって いない',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${ripening(96, 92, 58, 1)}
      ${[0, 1, 2].map(i => `<circle cx="${96 + (i - 1) * 12}" cy="${130 - i * 4}" r="4" style="fill:#fff" opacity="0.9"/>`).join('')}
      ${T(230, 84, '？', 'tx-b')}
      ${T(230, 112, 'なぜ さきに', 'tx')}${T(230, 130, 'あつまる？', 'tx')}
      ${T(160, 170, 'しらべて いる とちゅう', 'tx-s')}`,
  };

  F['sbt-pigment'] = {
    alt: 'いちごの あかは アントシアニンと いう いろの もと。いちばん おおいのは ペラルゴニジン 3 グルコシド',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${berry(84, 92, 54)}
      ${arrow(150, 92, 184, 92)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<polygon points="${f1(228 + 18 * Math.cos(i * 1.047))},${f1(80 + 18 * Math.sin(i * 1.047))} ${f1(228 + 18 * Math.cos(i * 1.047 + 1.047))},${f1(80 + 18 * Math.sin(i * 1.047 + 1.047))} 228,80" style="fill:#c9634e;stroke:#9e4434;stroke-width:0.8"/>`).join('')}
      ${T(240, 128, 'アントシアニン', 'tx')}${T(240, 148, '（いろの もと）', 'tx-s')}
      ${T(160, 172, 'おおいのは ペラルゴニジン', 'tx-s')}`,
  };

  F['sbt-white'] = {
    alt: 'いろを つくれ と めいれいする スイッチの いでんし。スイッチが はたらくと あかい み、こわれると しろい み',
    box: '0 0 320 204',
    svg: `${bg(204)}
      <rect x="30" y="30" width="60" height="30" rx="15" style="fill:#2e8a63"/><circle cx="74" cy="45" r="11" style="fill:#fff"/>
      ${T(60, 80, 'スイッチ オン', 'tx-s')}
      ${arrow(60, 90, 60, 110)}${berry(60, 142, 24)}
      <rect x="200" y="30" width="60" height="30" rx="15" style="fill:#b9b2a2"/><circle cx="216" cy="45" r="11" style="fill:#fff"/>
      ${T(230, 80, 'スイッチが こわれる', 'tx-s')}
      ${arrow(230, 90, 230, 110)}
      <path d="${shape(230, 142, 24)}" style="fill:${WHITE};stroke:${WHITED};stroke-width:1.4"/>${calyx(230, 142, 24)}
      ${T(160, 194, 'いろを つくれ の めいれい（マイブ・テン）', 'tx-s')}`,
  };

  F['sbt-days'] = {
    alt: 'さがほのかの はなが さいてから とれるまでの ひかず。12がつ げじゅんは 52にち、5がつは 21にち、6がつは 18にち',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${[['12がつ', 52, '10.5ど', '#6a98bd'], ['5がつ', 21, '20.3ど', '#e5b844'], ['6がつ', 18, '23.3ど', '#e09d62']].map(([m, d, t, c], i) => {
        const y = 40 + i * 48;
        return `${T(20, y + 5, m, 'tx', 'start')}<rect x="76" y="${y - 10}" width="${f1(d * 3.6)}" height="18" rx="4" style="fill:${c}"/>${T(f1(82 + d * 3.6), y + 5, d + 'にち', 'tx-s', 'start')}${T(20, y + 22, t, 'tx-s', 'start')}`;
      }).join('')}
      ${T(160, 182, 'はなが さいてから とれるまで', 'tx-s')}`,
  };

  F['sbt-heatsum'] = {
    alt: 'まいにちの へいきん きおんから 7どを ひいた ぶんを たして いくと、やく 245どで じゅくす。あたたかさの ちょきん',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${thermo(40, 40, 90, 0.6, '#e09d62')}
      <path d="M26 94H54" style="stroke:#6a98bd;stroke-width:2;stroke-dasharray:3 2"/>${T(64, 98, '7ど', 'tx-s', 'start')}
      ${arrow(96, 80, 130, 80)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="146" y="${148 - i * 18}" width="60" height="16" rx="3" style="fill:#e09d62" opacity="${0.5 + i * 0.08}"/>`).join('')}
      <path d="M140 40H214" style="stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>${T(176, 32, 'やく 245ど', 'tx-s')}
      ${arrow(220, 60, 244, 60)}${berry(272, 64, 22)}
      ${T(176, 182, '7どより うえの ぶんを まいにち たす', 'tx-s')}`,
  };

  F['sbt-eat-order'] = {
    alt: 'へたを きって まんなかから たべはじめると、さいごに いちばん あまい さきが のこる',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${ripening(70, 90, 46, 1)}
      <path d="M30 60H110" style="stroke:#5b5a52;stroke-width:2;stroke-dasharray:5 3"/>${T(70, 36, 'へたを きる', 'tx-s')}
      ${arrow(124, 90, 156, 90)}
      ${[['1', 'まんなか'], ['2', 'さき（さいご）']].map(([n, t], i) => `<circle cx="${186}" cy="${70 + i * 44}" r="12" style="fill:${i ? '#c9634e' : '#e6a999'}"/>${T(186, 75 + i * 44, n, 'tx-w')}${T(206, 75 + i * 44, t, 'tx', 'start')}`).join('')}
      ${T(160, 170, 'さいごの ひとくちが あまい', 'tx-s')}`,
  };

  F['sbt-look-color'] = {
    alt: 'みてみよう。いちごの しろっぽさや みどりが のこって いるのは、さきと へたの どっちがわか、よそうしてから みる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${ripening(110, 98, 62, 0.72)}
      ${eye(240, 60)}${arrow(226, 66, 150, 66)}${arrow(232, 72, 140, 146)}
      ${T(250, 104, 'へたがわ？', 'tx-s')}${T(250, 124, 'さきがわ？', 'tx-s')}
      ${T(160, 182, 'しろが のこるのは どっち？', 'tx-s')}`,
  };

  F['sbt-look-taste'] = {
    alt: 'みてみよう。おとなに たてに はんぶんに きって もらい、さきから たべた ほうと、へたから たべた ほうで、さいごの ひとくちを くらべる',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${T(160, 26, 'ほうちょうは おとなが つかう', 'tx-s')}
      ${cut(90, 100, 50)}${cut(230, 100, 50)}
      <circle cx="90" cy="146" r="9" style="fill:#e5b844"/>${T(90, 150, '1', 'tx-k')}
      <circle cx="230" cy="44" r="9" style="fill:#e5b844"/>${T(230, 48, '1', 'tx-k')}
      ${T(90, 178, 'さきから たべる', 'tx-s')}${T(230, 178, 'へたから たべる', 'tx-s')}
      ${T(160, 194, 'さいごの ひとくちを くらべる', 'tx-s')}`,
  };
})();
