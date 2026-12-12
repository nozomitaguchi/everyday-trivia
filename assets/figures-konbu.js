// こんぶ: こんぶは、どうして海の中ではだしが出ないのか（trivia/konbu-dashi.md）
// うま味の正体グルタミン酸（池田菊苗）→ 細胞の膜の中にしまわれている → ビーツでわかる膜の役目
// → 海の中の昆布は生きている → とって干す → 死んだ細胞の膜はこわれて水にとけ出す → つけておくと多く出る。
// 色の約束：生きた昆布＝こげ茶みどり、干した昆布＝黒っぽい、うま味のつぶ＝オレンジ、細胞膜＝みどり、細胞壁＝茶、だし＝うす黄。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f1 = v => Math.round(v * 10) / 10;
  const C = {
    ink: '#5b5a52', kelp: '#7a6a35', kelpD: '#56491f', dry: '#4b4a3c', dryL: '#6e6c58', umami: '#e09d62', umamiD: '#b8733b',
    mem: '#2e8a63', wall: '#b0835a', sea: '#cde2e8', seaD: '#6a98bd', dashi: '#f0e2b0', dashiD: '#d9c27a', glass: '#eef5f7',
    beet: '#9c3b6b', beetL: '#e7c3d4', red: '#c9634e', sand: '#e8dcc0', stone: '#c9c7bf', stoneD: '#9a988f', sun: '#e5b844',
    paper: '#fffdf8', gray: '#c9c7bf', grayD: '#7d7b74', blue: '#6a98bd', green: '#2e8a63',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  // ゆれる こんぶ（ねもと x,y から 上へ のびる）
  const blade = (x, y, len, w = 14, c = C.kelp, sway = 10, ph = 0) => {
    const n = 8, L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, yy = y - len * t, cx = x + sway * Math.sin(t * 3.2 + ph);
      const ww = (i === 0 ? 3 : w * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.15)))) / 2;
      L.push([cx - ww, yy]); R.push([cx + ww, yy]);
    }
    const pts = L.concat(R.reverse());
    const d = 'M' + pts.map(p => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
    let mid = '';
    for (let i = 0; i <= n; i++) { const t = i / n; mid += `${i ? 'L' : 'M'}${f1(x + sway * Math.sin(t * 3.2 + ph))} ${f1(y - len * t)}`; }
    return `<path d="${d}" style="fill:${c};stroke:${C.kelpD};stroke-width:1.2;stroke-linejoin:round"/><path d="${mid}" style="fill:none;stroke:${C.kelpD};stroke-width:0.8;opacity:0.6"/>
      <path d="M${x - 8} ${y + 2}q8 -6 16 0" style="fill:none;stroke:${C.kelpD};stroke-width:2.2;stroke-linecap:round"/>`;
  };
  // 干した こんぶ（よこながの 板）
  const dried = (x, y, w, h, c = C.dry) => `<path d="M${x} ${y + 3}q${w * 0.25} -5 ${w * 0.5} 0t${w * 0.5} 0v${h - 4}q-${w * 0.25} 5 -${w * 0.5} 0t-${w * 0.5} 0Z" style="fill:${c};stroke:#2f2e25;stroke-width:1.1"/>
    <path d="M${x + 6} ${y + h * 0.45}q${w * 0.3} -3 ${w - 12} 0" style="fill:none;stroke:${C.dryL};stroke-width:1"/>`;
  // うま味の つぶ
  const dot = (x, y, r = 3.6) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${C.umami};stroke:${C.umamiD};stroke-width:0.8"/>`;
  const dots = (pts, r) => pts.map(p => dot(p[0], p[1], r)).join('');
  // 細胞（かべ＝茶、まく＝みどり。broken で まくが きれる）
  const cell = (x, y, w, h, { broken = false, inner = true, n = 6 } = {}) => {
    const wall = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#f6efe0;stroke:${C.wall};stroke-width:3"/>`;
    const m = 5, mx = x + m, my = y + m, mw = w - 2 * m, mh = h - 2 * m;
    const mem = broken
      ? `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="6" style="fill:none;stroke:${C.mem};stroke-width:2.2;stroke-dasharray:7 9"/>`
      : `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="6" style="fill:#eef6ef;stroke:${C.mem};stroke-width:2.4"/>`;
    let ds = '';
    if (inner) {
      const cols = Math.ceil(Math.sqrt(n * mw / mh)), rows = Math.ceil(n / cols);
      let k = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols && k < n; c++, k++) {
        ds += dot(mx + (c + 0.5) * mw / cols + (r % 2 ? 3 : -3), my + (r + 0.5) * mh / rows);
      }
    }
    return wall + mem + ds;
  };
  // コップ
  const cup = (x, y, w, h, liquid = C.glass, lv = 0.72) => {
    const top = y, bot = y + h, inset = w * 0.08, ly = bot - h * lv;
    const lx0 = x + inset * (bot - ly) / h, lx1 = x + w - inset * (bot - ly) / h;
    return `<path d="M${f1(lx0)} ${f1(ly)}L${f1(lx1)} ${f1(ly)}L${f1(x + w - inset)} ${bot}L${f1(x + inset)} ${bot}Z" style="fill:${liquid}"/>
      <path d="M${x} ${top}L${f1(x + inset)} ${bot}L${f1(x + w - inset)} ${bot}L${x + w} ${top}" style="fill:none;stroke:${C.grayD};stroke-width:1.8;stroke-linejoin:round"/>
      <path d="M${f1(lx0)} ${f1(ly)}L${f1(lx1)} ${f1(ly)}" style="fill:none;stroke:${C.seaD};stroke-width:1;opacity:0.6"/>`;
  };
  // しみ出す もや
  const haze = (cx, cy, r, c = C.dashiD) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.7}" style="fill:${c};opacity:0.35"/>`;
  const wave = (x, y, w) => {
    let d = `M${x} ${y}`;
    for (let i = 0; i < w; i += 20) d += `q5 -4 10 0t10 0`;
    return `<path d="${d}" style="fill:none;stroke:${C.seaD};stroke-width:1.6"/>`;
  };
  const badge = (x, y, s, ok) => `<rect x="${x - 52}" y="${y - 15}" width="104" height="22" rx="11" style="fill:${ok ? C.green : C.grayD}"/>${T(x, y + 1, s, 'tx-w')}`;

  F['konbu-dashi'] = {
    alt: 'ひだり：うみの なかで ゆれる いきた こんぶ。まわりの みずは すきとおった まま「だしは でない」。みぎ：コップの みずに いれた ほした こんぶから、うすい きいろの だしが しみだす「だしが でる」',
    box: '0 0 320 210',
    svg: `<rect x="10" y="20" width="146" height="150" rx="8" style="fill:${C.sea}"/>${wave(10, 34, 146)}
      <rect x="10" y="150" width="146" height="20" style="fill:${C.sand}"/>
      ${blade(48, 156, 104, 15, C.kelp, 8, 0)}${blade(84, 156, 116, 17, C.kelp, 10, 1.2)}${blade(118, 156, 96, 14, C.kelp, 7, 2.3)}
      ${T(83, 14, 'うみの なか', 'tx')}
      ${badge(83, 192, 'だしは でない', false)}
      ${cup(186, 50, 110, 120, C.dashi, 0.8)}
      ${haze(240, 128, 34)}
      <g transform="rotate(-8 240 124)">${dried(208, 112, 64, 22)}</g>
      ${T(241, 14, 'ほした こんぶ＋みず', 'tx')}
      ${badge(241, 192, 'だしが でる', true)}`,
  };

  F['kd-ikeda'] = {
    alt: 'かんそうこんぶ 12キロを みずで にだし、その えきから うまみの もと 30グラムを とりだした。うまみの しょうたいは グルタミンさん（1908ねん、いけだ きくなえ）',
    box: '0 0 320 200',
    svg: `${[0, 1, 2, 3].map(k => `<g transform="translate(${18 + (k % 2) * 8} ${44 + k * 18})">${dried(0, 0, 70, 16)}</g>`).join('')}
      ${T(58, 30, 'かんそうこんぶ', 'tx')}${T(58, 136, '12キロ', 'tx-b')}
      ${arrow(104, 84, 128, 84)}
      <path d="M136 62h64l-6 50h-52Z" style="fill:${C.dashi};stroke:${C.grayD};stroke-width:1.6"/>
      <path d="M130 62h76" style="stroke:${C.grayD};stroke-width:3;stroke-linecap:round"/>
      <path d="M150 54q4 -10 0 -18M168 54q4 -10 0 -18M186 54q4 -10 0 -18" style="fill:none;stroke:${C.gray};stroke-width:1.6"/>
      ${T(168, 134, 'みずで にだす', 'tx-s')}
      ${arrow(212, 84, 236, 84)}
      <ellipse cx="276" cy="104" rx="30" ry="8" style="fill:#f4f2ea;stroke:${C.grayD};stroke-width:1.2"/>
      ${[[262, 98], [272, 94], [284, 97], [278, 90], [268, 90], [290, 92]].map(p => `<path d="M${p[0]} ${p[1] - 6}l4 6l-4 6l-4 -6Z" style="fill:#ffffff;stroke:${C.grayD};stroke-width:0.9"/>`).join('')}
      ${T(276, 70, 'うまみの もと', 'tx-s')}${T(276, 136, '30グラム', 'tx-b')}
      ${T(160, 172, 'しょうたいは「グルタミンさん」', 'tx')}
      ${T(160, 192, '1908ねん いけだ きくなえ', 'tx-s')}`,
  };

  F['kd-amount'] = {
    alt: 'こんぶ 100グラムの なかに、グルタミンさんが 1200から 3400ミリグラム（1.2から 3.4グラム）ふくまれる。オレンジの つぶで あらわす',
    box: '0 0 320 180',
    svg: `${dried(26, 50, 140, 54)}
      ${dots([[52, 70], [74, 84], [96, 68], [118, 86], [140, 72], [62, 92], [130, 94], [106, 78]], 4.5)}
      ${T(96, 36, 'こんぶ 100グラム', 'tx')}
      ${arrow(176, 78, 204, 78)}
      ${dot(226, 66, 7)}${dot(246, 80, 7)}${dot(266, 66, 7)}${dot(286, 80, 7)}
      ${T(256, 112, '1200〜3400', 'tx-b')}${T(256, 132, 'ミリグラム', 'tx-s')}
      ${T(160, 166, 'グラムに すると 1.2〜3.4グラム', 'tx-s')}`,
  };

  F['kd-cell-inside'] = {
    alt: 'こんぶを ちかくで みると、ちいさな へや（さいぼう）が ならぶ。へやの なかに オレンジの うまみの つぶが あり、みどりの まく（さいぼうまく）が つつんで いる。そとがわの ちゃいろは さいぼうへき',
    box: '0 0 320 210',
    svg: `${dried(14, 74, 96, 36, C.kelp)}
      <circle cx="74" cy="92" r="16" style="fill:none;stroke:${C.ink};stroke-width:2"/>
      <path d="M88 82L150 34M88 102L150 186" style="fill:none;stroke:${C.ink};stroke-width:1;stroke-dasharray:4 4"/>
      <rect x="150" y="30" width="160" height="156" rx="10" style="fill:#fbf8ef;stroke:${C.ink};stroke-width:1.6"/>
      ${cell(160, 40, 68, 64)}${cell(232, 40, 68, 64)}${cell(160, 110, 68, 64)}${cell(232, 110, 68, 64)}
      ${T(62, 136, 'こんぶの いちぶ', 'tx-s')}
      ${T(230, 22, 'さいぼう（ちいさな へや）', 'tx-s')}
      ${T(230, 204, 'みどり＝まく　オレンジ＝うまみ', 'tx-s')}`,
  };

  F['kd-beet'] = {
    alt: 'ビーツの さいぼう。ひだり：いきて いる ときは あかむらさきの いろが まくの なかに とどまる。みぎ：ねつで まくが こわれると、いろが かべを ぬけて そとの みずへ でて くる',
    box: '0 0 320 200',
    svg: `<rect x="16" y="44" width="128" height="104" rx="10" style="fill:${C.glass}"/>
      <rect x="36" y="58" width="88" height="76" rx="8" style="fill:#f6efe0;stroke:${C.wall};stroke-width:3"/>
      <rect x="42" y="64" width="76" height="64" rx="6" style="fill:${C.beetL};stroke:${C.mem};stroke-width:2.4"/>
      <ellipse cx="80" cy="96" rx="26" ry="20" style="fill:${C.beet}"/>
      ${T(80, 32, 'まくが はたらく', 'tx')}
      ${T(80, 172, 'いろは なかに いる', 'tx-s')}
      ${arrow(150, 96, 172, 96)}
      <rect x="176" y="44" width="128" height="104" rx="10" style="fill:${C.beetL}"/>
      <rect x="196" y="58" width="88" height="76" rx="8" style="fill:#f6efe0;opacity:0.7;stroke:${C.wall};stroke-width:3"/>
      <rect x="202" y="64" width="76" height="64" rx="6" style="fill:none;stroke:${C.mem};stroke-width:2.2;stroke-dasharray:7 9"/>
      <ellipse cx="240" cy="96" rx="18" ry="13" style="fill:${C.beet};opacity:0.8"/>
      ${arrow(256, 86, 296, 62, C.beet, 2)}${arrow(222, 110, 186, 136, C.beet, 2)}${arrow(240, 82, 240, 50, C.beet, 2)}
      ${T(240, 32, 'ねつで まくが こわれる', 'tx')}
      ${T(240, 172, 'いろが そとへ でる', 'tx-s')}
      ${T(160, 194, 'ちゃいろの かべは、いろを とめない', 'tx-s')}`,
  };

  F['kd-sea-alive'] = {
    alt: 'うみの なかの いきた こんぶの さいぼう。みどりの まくが しっかり つながって いて、オレンジの うまみの つぶは なかに とどまる。そとの うみの みずへは でて いかない',
    box: '0 0 320 200',
    svg: `<rect x="10" y="16" width="300" height="168" rx="10" style="fill:${C.sea}"/>${wave(10, 30, 300)}
      ${blade(50, 176, 140, 18, C.kelp, 8, 0.6)}
      <circle cx="54" cy="104" r="12" style="fill:none;stroke:${C.ink};stroke-width:2"/>
      <path d="M66 98L120 52M66 110L120 166" style="fill:none;stroke:${C.ink};stroke-width:1;stroke-dasharray:4 4"/>
      ${cell(124, 52, 92, 114, { n: 8 })}
      ${[[230, 84], [230, 128]].map(p => `<path d="M${p[0] + 26} ${p[1]}H${p[0] + 4}" style="stroke:${C.seaD};stroke-width:2;stroke-dasharray:3 4"/><path d="M${p[0] - 4} ${p[1] - 9}l8 9l-8 9" style="fill:none;stroke:${C.red};stroke-width:2.6;stroke-linecap:round"/>`).join('')}
      ${T(170, 44, 'いきて いる', 'tx')}
      ${T(268, 64, 'うまみは', 'tx-s')}${T(268, 160, 'そとへ でない', 'tx-s')}`,
  };

  F['kd-grow'] = {
    alt: 'こんぶの そだちかた。はるから なつに はの かたちで そだち、あきに ほうしを うみに だす。だしこんぶは ふかさ 5から 8メートルの うみで、およそ 2ねんで そだつ。にほんの こんぶの 95パーセント いじょうは ほっかいどう',
    box: '0 0 320 200',
    svg: `<rect x="10" y="20" width="300" height="150" rx="8" style="fill:${C.sea}"/>${wave(10, 34, 300)}
      <rect x="10" y="150" width="300" height="20" style="fill:${C.sand}"/>
      ${blade(56, 154, 50, 10, C.kelp, 4, 0)}${T(56, 92, 'はる', 'tx-s')}
      ${blade(132, 154, 104, 16, C.kelp, 8, 0.8)}${T(160, 52, 'なつ', 'tx-s')}
      ${blade(214, 154, 96, 15, '#8a7a45', 7, 1.6)}${T(240, 52, 'あき', 'tx-s')}
      ${[[232, 80], [246, 94], [238, 108], [254, 72], [258, 112]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" style="fill:${C.kelpD}"/>`).join('')}
      ${T(270, 128, 'ほうし', 'tx-s')}
      <path d="M296 40V146" style="stroke:${C.seaD};stroke-width:1.4"/><path d="M290 40h12M290 146h12" style="stroke:${C.seaD};stroke-width:1.4"/>
      ${T(290, 98, '5〜8m', 'tx-s', 'end')}
      ${T(160, 190, 'およそ 2ねんで そだつ・95％いじょう ほっかいどう', 'tx-s')}`,
  };

  F['kd-dry'] = {
    alt: 'とった こんぶを その ひの うちに、いしを しきつめた ほしばに ならべて ほす。はれて いれば 4から 5じかんで かわく。7から 9がつに とる',
    box: '0 0 320 190',
    svg: `<circle cx="276" cy="36" r="16" style="fill:${C.sun}"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = (a * Math.PI) / 180; return `<path d="M${f1(276 + 21 * Math.cos(r))} ${f1(36 + 21 * Math.sin(r))}L${f1(276 + 28 * Math.cos(r))} ${f1(36 + 28 * Math.sin(r))}" style="stroke:${C.sun};stroke-width:2.4;stroke-linecap:round"/>`; }).join('')}
      <path d="M10 110H310V160H10Z" style="fill:${C.sand}"/>
      ${Array.from({ length: 30 }, (_, k) => `<ellipse cx="${18 + (k % 15) * 20 + (k > 14 ? 10 : 0)}" cy="${k > 14 ? 150 : 128}" rx="9" ry="6" style="fill:${C.stone};stroke:${C.stoneD};stroke-width:0.8"/>`).join('')}
      ${[0, 1, 2].map(k => `<g transform="translate(${24 + k * 92} ${112 + (k % 2) * 8}) rotate(${k % 2 ? 4 : -3})">${dried(0, 0, 80, 18, k === 0 ? C.kelp : C.dry)}</g>`).join('')}
      ${T(110, 40, 'とった ひの うちに ほす', 'tx')}
      ${T(110, 62, 'はれなら 4〜5じかん', 'tx-s')}
      ${T(160, 182, 'いしを しきつめた ほしば（7〜9がつ）', 'tx-s')}`,
  };

  F['kd-dead-cell'] = {
    alt: 'ほした こんぶの さいぼうを みずに いれた ところ。みどりの まくが とぎれて こわれて いて、オレンジの うまみの つぶが かべを ぬけて みずへ とけだす',
    box: '0 0 320 200',
    svg: `<rect x="10" y="16" width="300" height="168" rx="10" style="fill:${C.dashi}"/>
      ${cell(104, 44, 112, 112, { broken: true, n: 4 })}
      ${dots([[90, 70], [76, 112], [236, 66], [258, 104], [232, 148], [94, 150], [160, 30], [160, 172]], 3.6)}
      ${arrow(130, 76, 98, 64, C.umamiD, 1.8)}${arrow(190, 76, 226, 64, C.umamiD, 1.8)}
      ${arrow(190, 132, 226, 146, C.umamiD, 1.8)}${arrow(130, 132, 96, 146, C.umamiD, 1.8)}
      ${T(160, 108, 'まくが こわれた', 'tx-s')}
      ${T(54, 40, 'みず', 'tx-s')}
      ${T(264, 178, 'うまみが とけだす', 'tx-s')}`,
  };

  F['kd-hiku'] = {
    alt: 'なまの こんぶと、ほして かこうした こんぶ。だしを「ひく」のは、ほしたり はっこうさせたり した ものから うまみを みじかい じかんで ひきだす こと',
    box: '0 0 320 180',
    svg: `${blade(54, 140, 100, 16, C.kelp, 6, 0.4)}
      ${T(54, 164, 'なまの こんぶ', 'tx-s')}
      ${arrow(96, 90, 132, 90)}${T(114, 78, 'ほす', 'tx-s')}
      ${dried(140, 78, 70, 24)}
      ${T(175, 120, 'ほした こんぶ', 'tx-s')}
      ${arrow(218, 90, 238, 90)}
      ${cup(244, 52, 62, 76, C.dashi, 0.78)}
      ${dots([[262, 92], [282, 100], [272, 112]], 3.6)}
      ${T(275, 150, 'だしを ひく', 'tx')}`,
  };

  F['kd-cup20'] = {
    alt: 'きった ほしこんぶを コップの みずに いれて 20ぷんほど おくと、こんぶの まわりから だしが でて くるのが わかる。だしの うまみの おおくは グルタミンさんと アスパラギンさん',
    box: '0 0 320 200',
    svg: `${cup(30, 50, 90, 110, C.glass, 0.8)}
      <g transform="rotate(-10 74 128)">${dried(52, 120, 44, 16)}</g>
      ${T(75, 36, 'いれた すぐ', 'tx')}
      ${arrow(132, 105, 182, 105)}${T(157, 94, '20ぷん', 'tx-s')}
      <circle cx="157" cy="124" r="10" style="fill:#ffffff;stroke:${C.grayD};stroke-width:1.4"/><path d="M157 117v7l5 3" style="fill:none;stroke:${C.ink};stroke-width:1.4"/>
      ${cup(196, 50, 90, 110, C.glass, 0.8)}
      ${haze(240, 122, 30)}${haze(240, 100, 22)}
      <g transform="rotate(-10 240 128)">${dried(218, 120, 44, 16)}</g>
      ${T(241, 36, '20ぷん ご', 'tx')}
      ${T(160, 186, 'だしの うまみ＝グルタミンさん・アスパラギンさん', 'tx-s')}`,
  };

  const bars = (rows, max, unit) => rows.map((r, i) => {
    const y = 52 + i * 52, w = (r.v / max) * 170;
    return `${T(88, y + 18, r.l, 'tx-s', 'end')}<rect x="96" y="${y}" width="${f1(w)}" height="26" rx="4" style="fill:${r.c}"/>${T(f1(100 + w), y + 18, `${r.v}`, 'tx', 'start')}`;
  }).join('') + T(300, 178, unit, 'tx-s', 'end');

  F['kd-soak'] = {
    alt: 'だしの グルタミンさんの りょう。こんぶを つけずに とると 1ミリリットルあたり 646ナノモル、30ぷん みずに つけて おいてから とると 2898ナノモルで 4ばい いじょう',
    box: '0 0 320 190',
    svg: `${T(160, 26, 'だしの グルタミンさん', 'tx')}
      ${bars([{ l: 'つけない', v: 646, c: C.dashiD }, { l: '30ぷん つける', v: 2898, c: C.umami }], 3400, 'ナノモル（1ミリリットルあたり）')}`,
  };

  F['kd-wipe'] = {
    alt: 'こんぶの ひょうめんを ふきとってから だしを とると、グルタミンさんは 646ナノモルから 354ナノモルに へった',
    box: '0 0 320 190',
    svg: `${T(160, 26, 'ひょうめんを ふくと？', 'tx')}
      ${bars([{ l: 'ふかない', v: 646, c: C.umami }, { l: 'ふきとる', v: 354, c: C.dashiD }], 900, 'ナノモル（1ミリリットルあたり）')}`,
  };

  F['kd-contents'] = {
    alt: 'こんぶの だしに でて くる もの：グルタミンさんなどの うまみ、しお、マンニトール。でて こない もの：かたちが かわった たんぱくしつ',
    box: '0 0 320 200',
    svg: `${cup(124, 60, 90, 116, C.dashi, 0.8)}
      <g transform="rotate(-6 169 150)">${dried(143, 142, 52, 16)}</g>
      ${dots([[146, 100], [166, 112], [188, 98], [154, 128], [180, 126]], 4)}
      <rect x="6" y="40" width="108" height="96" rx="8" style="fill:#eef6ef;stroke:${C.green};stroke-width:1.4"/>
      ${T(60, 30, 'でて くる', 'tx')}
      ${dot(26, 62, 4.5)}${T(36, 66, 'うまみ', 'tx-s', 'start')}
      <rect x="21" y="86" width="10" height="10" style="fill:#ffffff;stroke:${C.grayD}"/>${T(36, 95, 'しお', 'tx-s', 'start')}
      <path d="M26 112l5 7h-10Z" style="fill:#ffffff;stroke:${C.grayD}"/>${T(36, 120, 'マンニトール', 'tx-s', 'start')}
      ${arrow(116, 88, 138, 104, C.green, 1.8)}
      <rect x="222" y="56" width="92" height="64" rx="8" style="fill:#f4f2ea;stroke:${C.grayD};stroke-width:1.4"/>
      ${T(268, 46, 'でて こない', 'tx')}
      <path d="M236 92q8 -14 16 0t16 0t16 0t16 0" style="fill:none;stroke:${C.wall};stroke-width:3;stroke-linecap:round"/>
      ${T(268, 112, 'たんぱくしつ', 'tx-s')}
      ${T(160, 194, 'ほとんど うまみだけの えき', 'tx-s')}`,
  };

  F['kd-look'] = {
    alt: 'すきとおった コップを 2つ ならべる。かたほうには おとなが はさみで きった ほしこんぶと みず、もう かたほうは みずだけ。20ぷんほど おいて、みずの いろを くらべる',
    box: '0 0 320 210',
    svg: `${cup(36, 54, 96, 110, C.dashi, 0.78)}
      ${haze(84, 128, 28)}
      <g transform="rotate(-8 84 136)">${dried(60, 128, 48, 16)}</g>
      ${T(84, 40, 'こんぶ＋みず', 'tx')}
      ${cup(188, 54, 96, 110, C.glass, 0.78)}
      ${T(236, 40, 'みずだけ', 'tx')}
      ${T(160, 112, '？', 'tx-b')}
      ${T(160, 186, '20ぷん おいて いろを くらべる', 'tx')}
      ${T(160, 205, 'はさみは おとな・かわいた こんぶは くちに いれない', 'tx-s')}`,
  };

  F['cover-konbu'] = {
    alt: 'うみの なかで ゆれる こんぶ',
    box: '0 0 240 180',
    svg: `<rect x="0" y="0" width="240" height="180" style="fill:${C.sea}"/>
      <rect x="0" y="156" width="240" height="24" style="fill:${C.sand}"/>
      ${blade(70, 160, 130, 22, C.kelp, 10, 0)}${blade(120, 160, 146, 26, C.kelp, 12, 1.1)}${blade(168, 160, 120, 22, C.kelp, 9, 2.2)}`,
  };
  F['kd-five'] = {
    alt: 'あじは ながい あいだ 4つと かんがえられて いた。うまみが 5つめに なった',
    svg: `${['あまい', 'すっぱい', 'しおからい', 'にがい'].map((w, i) => `<circle cx="${45 + i * 62}" cy="80" r="26" style="fill:#f0e2b0"/>${T(45 + i * 62, 85, w, 'tx-s')}`).join('')}<circle cx="160" cy="145" r="28" style="fill:#c9a24a"/>${T(160, 150, 'うまみ', 'tx-s')}${T(250, 150, '5つめ', 'tx-b')}`,
  };
})();
