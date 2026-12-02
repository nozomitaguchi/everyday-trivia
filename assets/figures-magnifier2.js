// 虫めがね（2）：きほん（何をする道具か・倍率のはば・学校で習う手順・太陽と窓ぎわ）、
// ことば（虫めがねの2つの意味・『長崎虫眼鏡』・ルーペはドイツ語、もとのフランス語は「こぶ」・学校での分け方）。
// 色の約束は figures-magnifier.js と同じ：ひかり＝だいだい、レンズ＝みずいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    ray: '#d9893f', lens: '#cde2e8', red: '#c9634e', green: '#2e8a63', leaf: '#7fb36a', pink: '#e3aab2',
    skin: '#f3d9c2', hair: '#4a3b30', shirt: '#6a98bd', pants: '#4f6d8a', sun: '#e5b844', paper: '#fffdf8',
    wood: '#b0835a', handle: '#b0835a', gray: '#8a8f94', stone: '#a9a49a', bark: '#8a6a4a'
  };
  const ln = d => `<path class="ln thin" d="${d}"/>`;
  const ray = (pts, w = 2, c = C.ray) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const A = (d, c = '#8a8f94', w = 2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const AA = (d, c = '#8a8f94', w = 2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah);marker-start:url(#ah)"/>`;
  const dot = (x, y, r = 3.5, c = '#33322e') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:#ffffff" opacity="0.55"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const no = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2.2;stroke-linecap:round"/>`;
  const ok = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#2e8a63"/><path d="M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.35}l${r * 0.55} ${-r * 0.65}" style="fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const lensV = (x, cy, h, b) => { const d = `M${x} ${cy - h / 2}Q${x + b * 2} ${cy} ${x} ${cy + h / 2}Q${x - b * 2} ${cy} ${x} ${cy - h / 2}Z`; return `<path d="${d}" style="fill:${C.lens}" opacity="0.9"/>${ln(d)}`; };
  const glassFront = (cx, cy, r, ang = 45, inner = '') => {
    const a = ang * Math.PI / 180, x1 = cx + Math.cos(a) * (r + 2), y1 = cy + Math.sin(a) * (r + 2), x2 = cx + Math.cos(a) * (r * 2.1), y2 = cy + Math.sin(a) * (r * 2.1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${C.handle};stroke-width:${Math.max(6, r * 0.28)};stroke-linecap:round"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.lens}" opacity="0.55"/>${inner}
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#5b5a52;stroke-width:${Math.max(3, r * 0.1)}"/>
      <path d="M${cx - r * 0.55} ${cy - r * 0.35}Q${cx - r * 0.45} ${cy - r * 0.6} ${cx - r * 0.2} ${cy - r * 0.62}" style="fill:none;stroke:#ffffff;stroke-width:${Math.max(2, r * 0.08)};stroke-linecap:round" opacity="0.8"/>`;
  };
  // ちいさな ルーペ（もちてなし、おりたたみの わく）
  const loupe = (cx, cy, r) => `<rect x="${cx - r - 6}" y="${cy - r - 6}" width="${2 * r + 12}" height="${2 * r + 12}" rx="${r * 0.5}" style="fill:#5b5a52"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${C.lens}"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>
      <path d="M${cx - r * 0.5} ${cy - r * 0.3}Q${cx - r * 0.4} ${cy - r * 0.6} ${cx - r * 0.1} ${cy - r * 0.6}" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round" opacity="0.8"/>`;
  const eyeS = (ex, ey, r = 18) => `<path d="M${ex - r} ${ey}Q${ex} ${ey - r * 0.8} ${ex + r} ${ey}Q${ex} ${ey + r * 0.8} ${ex - r} ${ey}Z" style="fill:#fffdf8"/>${ln(`M${ex - r} ${ey}Q${ex} ${ey - r * 0.8} ${ex + r} ${ey}Q${ex} ${ey + r * 0.8} ${ex - r} ${ey}Z`)}<circle cx="${ex}" cy="${ey}" r="${r * 0.36}" style="fill:${C.hair}"/>`;
  const bug = (x, y, r = 8) => `<circle cx="${x}" cy="${y - r * 0.95}" r="${r * 0.45}" style="fill:#33322e"/>
      <circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.red}"/><path d="M${x} ${y - r}V${y + r}" style="stroke:#33322e;stroke-width:${Math.max(1, r * 0.12)}"/>
      ${[[-0.45, -0.3], [0.45, -0.3], [-0.5, 0.35], [0.5, 0.35]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * 0.18}" style="fill:#33322e"/>`).join('')}
      <circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const sun = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.sun}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * (r + 4)} ${y + Math.sin(a) * (r + 4)}L${x + Math.cos(a) * (r + 10)} ${y + Math.sin(a) * (r + 10)}" style="stroke:${C.sun};stroke-width:2.4;stroke-linecap:round"/>`; }).join('')}`;
  // てのひら（うえから）
  const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-26 40Q-30 0 -24 -8L-24 -40Q-24 -46 -18 -46Q-12 -46 -12 -40L-12 -14L-10 -50Q-10 -56 -4 -56Q2 -56 2 -50L2 -16L4 -46Q4 -52 10 -52Q16 -52 16 -46L14 -12L20 -36Q22 -42 27 -40Q32 -38 30 -32L24 6Q36 -6 42 0Q46 4 40 12Q22 36 14 40Z" style="fill:${C.skin}"/>
      ${ln('M-26 40Q-30 0 -24 -8L-24 -40Q-24 -46 -18 -46Q-12 -46 -12 -40L-12 -14L-10 -50Q-10 -56 -4 -56Q2 -56 2 -50L2 -16L4 -46Q4 -52 10 -52Q16 -52 16 -46L14 -12L20 -36Q22 -42 27 -40Q32 -38 30 -32L24 6Q36 -6 42 0Q46 4 40 12Q22 36 14 40Z')}
      <path d="M-18 6Q-2 -2 14 4M-16 18Q0 12 12 18" style="fill:none;stroke:#c9a88c;stroke-width:1.4"/></g>`;
  const trunk = (x, y, h = 120, w = 44) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" style="fill:${C.bark}"/>
      ${[0.2, 0.45, 0.7].map(f => `<path d="M${x - w / 2 + 6} ${y - h * f}q${w * 0.3} -6 ${w - 12} 0" style="fill:none;stroke:#5e4630;stroke-width:1.6"/>`).join('')}
      <path class="ln thin" d="M${x - w / 2} ${y}V${y - h}M${x + w / 2} ${y}V${y - h}"/>`;
  const kid = (x, y, s = 1, armUp = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-8 0V-30H8V0" style="fill:none;stroke:${C.pants};stroke-width:7;stroke-linecap:round"/>
      <path d="M-13 -30Q-14 -58 0 -60Q14 -58 13 -30Z" style="fill:${C.shirt}"/>${ln('M-13 -30Q-14 -58 0 -60Q14 -58 13 -30Z')}
      ${armUp ? `<path d="M2 -54L16 -70L22 -78" style="fill:none;stroke:${C.skin};stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/>` : `<path d="M2 -54L14 -44L22 -58" style="fill:none;stroke:${C.skin};stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/>`}
      <circle cx="0" cy="-74" r="14" style="fill:${C.skin}"/><circle class="ln thin" cx="0" cy="-74" r="14"/>
      <path d="M-14 -74Q-16 -92 0 -90Q14 -91 13 -80Q4 -86 -4 -82Q-9 -78 -14 -74Z" style="fill:${C.hair}"/>
      <circle cx="7" cy="-75" r="1.7" style="fill:#33322e"/></g>`;
  const lines = (x, y, w, n, gap = 12, c = '#c9c2b3', sw = 4) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap}H${x + w}" style="stroke:${c};stroke-width:${sw};stroke-dasharray:6 4"/>`).join('');
  const paperR = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${C.paper}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;

  // ===================== きほん =====================
  F['magnifying-glass-basics'] = {
    alt: 'むしめがねは、まるい レンズに もちてが ついた どうぐ。なかには まんなかが あつい とつレンズが 1まい だけ はいって いる',
    box: '0 0 320 200',
    svg: `${glassFront(110, 92, 56, 45)}
      ${lensV(250, 80, 100, 12)}
      ${A('M176 80H222')}${T(250, 156, 'よこから みると', 'tx-s')}${T(250, 176, 'とつレンズ 1まい', 'tx')}
      ${T(110, 188, 'むしめがね', 'tx')}`
  };
  F['mgb-what'] = {
    alt: 'しょうてんきょりの みじかい とつレンズで、ちいさな ものを おおきく みる どうぐ。かくだいきょう・ルーペとも いう',
    box: '0 0 320 200',
    svg: `${bug(52, 112, 7)}${T(52, 150, 'ちいさい', 'tx-s')}
      ${A('M78 112H112')}
      ${glassFront(180, 100, 52, 45, bug(180, 104, 26))}
      ${T(160, 26, 'ちいさな ものを おおきく みる', 'tx')}
      ${T(282, 92, 'ルーペ', 'tx-s')}${T(282, 110, 'かくだいきょう', 'tx-s')}${T(282, 128, 'も おなじ', 'tx-s')}`
  };
  F['mgb-one-lens'] = {
    alt: 'むしめがねは レンズ 1まい。けんびきょうは レンズを なんまいも くみあわせる',
    box: '0 0 320 210',
    svg: `${panel(10, 20, 140, 170)}${panel(170, 20, 140, 170)}
      ${T(80, 44, 'むしめがね', 'tx')}${lensV(80, 112, 90, 9)}${T(80, 178, 'レンズ 1まい', 'tx-b')}
      ${T(240, 44, 'けんびきょう', 'tx')}
      <rect x="226" y="62" width="28" height="94" rx="4" style="fill:#d9d4c8"/><rect class="ln thin" x="226" y="62" width="28" height="94" rx="4"/>
      ${lensV(240, 72, 22, 3)}${lensV(240, 140, 18, 4)}${lensV(240, 150, 14, 3)}
      ${T(240, 178, 'なんまいも', 'tx-b')}`
  };
  F['mgb-power-range'] = {
    alt: 'ばいりつの はば。むしめがねは 1.5ばいから 30ばい。よく つかうのは 2〜4ばい。10ばいくらいより うえは けんびきょうを つかう ことが ある',
    box: '0 0 320 200',
    svg: `<path d="M20 110H300" style="stroke:#5b5a52;stroke-width:2"/>
      ${[[1.5, '1.5'], [4, '4'], [10, '10'], [30, '30']].map(([v, l]) => { const x = 20 + Math.log(v / 1.5) / Math.log(30 / 1.5) * 260; return `<path d="M${x} 104V116" style="stroke:#5b5a52;stroke-width:2"/>${T(x, 134, l + 'ばい', 'tx-s')}`; }).join('')}
      <rect x="${20 + Math.log(2 / 1.5) / Math.log(20) * 260}" y="76" width="${(Math.log(4 / 1.5) - Math.log(2 / 1.5)) / Math.log(20) * 260}" height="22" rx="4" style="fill:#2e8a63"/>
      ${T(66, 66, 'よく つかう 2〜4ばい', 'tx-s', 'start')}
      <rect x="20" y="148" width="260" height="10" rx="5" style="fill:#cde2e8"/><rect class="ln thin" x="20" y="148" width="260" height="10" rx="5"/>
      ${T(150, 180, 'むしめがね（ルーペ）の はば', 'tx-s')}
      ${T(20 + Math.log(10 / 1.5) / Math.log(20) * 260, 40, 'ここより うえは', 'tx-s')}${T(20 + Math.log(10 / 1.5) / Math.log(20) * 260, 54, 'けんびきょうも', 'tx-s')}
      <path d="M${20 + Math.log(10 / 1.5) / Math.log(20) * 260} 62V100" style="stroke:#8a8f94;stroke-width:1.4;stroke-dasharray:3 3"/>`
  };
  F['mgb-small-strong'] = {
    alt: 'よわい むしめがねは レンズが おおきく うすい。つよい ルーペは レンズが ちいさく ぷっくり して いて、しょうてんが ちかい',
    box: '0 0 320 200',
    svg: `${lensV(70, 92, 120, 7)}${dot(70 + 100, 92)}${[-30, 0, 30].map(d => ray([[20, 92 + d], [70, 92 + d], [170, 92]], 1.4)).join('')}
      ${T(70, 172, 'うすい：よわい', 'tx-s')}
      ${lensV(240, 92, 50, 12)}${dot(240 + 40, 92)}${[-14, 0, 14].map(d => ray([[206, 92 + d], [240, 92 + d], [280, 92]], 1.4)).join('')}
      ${T(250, 172, 'ぷっくり：つよい', 'tx-s')}
      ${T(160, 24, 'しょうてんが ちかい ほど おおきく', 'tx')}`
  };
  F['mgb-step1'] = {
    alt: 'てじゅん1：まず、むしめがねを めに ちかづける',
    box: '0 0 320 190',
    svg: `${T(20, 28, '1', 'tx-b', 'start')}${T(40, 28, 'まず、めに ちかづける', 'tx', 'start')}
      ${eyeS(250, 96, 26)}
      ${glassFront(180, 96, 34, 120)}
      ${T(250, 140, 'め', 'tx-s')}${T(80, 100, 'めの すぐ まえ', 'tx-s')}`
  };
  F['mgb-step2'] = {
    alt: 'てじゅん2：てのひらの ように うごかせる ものは、みる ものの ほうを ちかづけたり はなしたり して、はっきり みえる ところで とめる',
    box: '0 0 320 200',
    svg: `${T(20, 28, '2', 'tx-b', 'start')}${T(40, 28, 'みる ものを うごかす', 'tx', 'start')}
      ${eyeS(282, 110, 20)}${glassFront(232, 110, 26, 100)}
      ${palm(90, 120, 0.9)}
      ${AA('M40 176H150', '#2e8a63', 2.4)}${T(96, 194, 'てのひらを うごかす', 'tx-s')}`
  };
  F['mgb-step3'] = {
    alt: 'てじゅん3：きの みきや おおきな いし、チョウの さなぎの ように うごかせない ものは、むしめがねの ほうを ちかづけたり はなしたり する',
    box: '0 0 320 210',
    svg: `${T(20, 28, '3', 'tx-b', 'start')}${T(40, 28, 'うごかせない ときは', 'tx', 'start')}
      ${trunk(60, 190, 140, 50)}
      <path d="M84 150q8 -4 8 6q0 12 -8 14q-6 -10 0 -20Z" style="fill:#9cb66a"/>${ln('M84 150q8 -4 8 6q0 12 -8 14q-6 -10 0 -20Z')}
      ${glassFront(170, 100, 28, 120)}${eyeS(270, 100, 20)}
      ${AA('M130 178H220', '#2e8a63', 2.4)}${T(176, 198, 'むしめがねを うごかす', 'tx-s')}`
  };
  F['mgb-loupe-face'] = {
    alt: 'ちいさな ルーペは できるだけ めに ちかづけて、うごかせない ものは かおを まえと うしろに うごかして ピントを あわせる',
    box: '0 0 320 200',
    svg: `${T(160, 26, 'ルーペは めに くっつけて', 'tx')}
      ${trunk(50, 186, 130, 46)}
      <g transform="translate(500 0) scale(-1 1)">${kid(250, 186, 1.3)}</g>
      ${loupe(232, 88, 9)}
      ${AA('M200 50H300', '#2e8a63', 2.4)}${T(250, 196, 'かおごと まえ・うしろ', 'tx-s')}`
  };
  F['mgb-never-sun'] = {
    alt: 'むしめがねで たいようを みては いけない。めを いためて しまう',
    box: '0 0 320 200',
    svg: `${sun(262, 46, 18)}${kid(96, 186, 1.25, true)}${glassFront(128, 76, 13, 120)}
      <path d="M140 70L236 50" style="stroke:#c9634e;stroke-width:1.6;stroke-dasharray:4 4"/>${no(190, 60, 14)}
      ${T(160, 198, 'ぜったいに しない', 'tx')}`
  };
  F['mgb-no-window'] = {
    alt: 'むしめがねは ひかりを 1てんに あつめる。まどぎわに おきっぱなしに すると、あつまった ひかりで かじに なる ことが ある',
    box: '0 0 320 200',
    svg: `${sun(36, 36, 13)}
      <rect x="80" y="20" width="10" height="150" style="fill:#d9d4c8"/><rect class="ln thin" x="80" y="20" width="10" height="150"/>
      ${[50, 66, 82].map(y => ray([[50, y - 10], [180, y + 46]], 1.6)).join('')}
      ${glassFront(180, 120, 22, 200)}
      <path d="M100 172H300" style="stroke:#5b5a52;stroke-width:2"/>
      ${ray([[176, 110], [212, 166]], 1.6)}${ray([[186, 126], [212, 166]], 1.6)}
      <path d="M206 168q6 -14 6 -22q6 10 6 22Z" style="fill:#e09d62"/>
      ${no(270, 70, 14)}${T(250, 30, 'まどぎわに', 'tx-s')}${T(250, 44, 'おかない', 'tx-s')}
      ${T(200, 192, 'まどぎわ', 'tx-s')}`
  };
  F['mgb-look'] = {
    alt: 'みてみよう：てのひらは てのひらを うごかし、きの みきは むしめがねを うごかして みる。どちらが やりやすいか くらべる',
    box: '0 0 320 210',
    svg: `${panel(8, 14, 148, 186)}${panel(164, 14, 148, 186)}
      ${palm(70, 116, 0.8)}${glassFront(118, 70, 18, 120)}${AA('M30 180H120', '#2e8a63', 2)}
      ${T(82, 36, 'てのひら', 'tx')}${T(82, 194, 'てのひらを うごかす', 'tx-s')}
      ${trunk(210, 172, 120, 40)}${glassFront(274, 100, 18, 120)}${AA('M240 180H300', '#2e8a63', 2)}
      ${T(238, 36, 'きの みき', 'tx')}${T(238, 194, 'むしめがねを うごかす', 'tx-s')}`
  };

  // ===================== ことば =====================
  F['magnifying-glass-words'] = {
    alt: 'おなじ どうぐに、むしめがね・ルーペ・かくだいきょうの 3つの なまえ',
    box: '0 0 320 190',
    svg: `${glassFront(84, 84, 46, 45)}${loupe(236, 76, 26)}
      ${T(84, 170, 'むしめがね', 'tx-b')}${T(236, 140, 'ルーペ', 'tx-b')}${T(236, 170, 'かくだいきょう', 'tx')}`
  };
  F['mgw-meaning-tool'] = {
    alt: 'じしょの いみ 1：ちいさな ものを おおきく みる、しょうてんきょりの みじかい とつレンズ。かくだいきょう、ルーペ',
    box: '0 0 320 190',
    svg: `${paperR(20, 20, 280, 150)}
      ${T(40, 50, 'むしめがね', 'tx-b', 'start')}
      ${T(40, 82, '1 ちいさな ものを おおきく みる', 'tx', 'start')}${T(58, 100, 'とつレンズ', 'tx', 'start')}
      ${T(58, 124, '＝ かくだいきょう・ルーペ', 'tx-s', 'start')}
      ${glassFront(250, 120, 22, 45)}`
  };
  F['mgw-sumo'] = {
    alt: 'すもうの ばんづけひょうでは、したの ほうの じょのくちの りきしの なまえが ちいさな じで かかれる。だから じょのくちの りきしを むしめがねとも よぶ',
    box: '0 0 320 220',
    svg: `${paperR(30, 14, 180, 196)}
      ${[0, 1, 2, 3, 4].map(i => { const y = 30 + i * 36, w = 26 - i * 4.5; return `<path d="M42 ${y + 30}H198" style="stroke:#d8d0bf;stroke-width:1"/>${Array.from({ length: Math.floor(150 / (w * 0.8)) }, (_, j) => `<rect x="${46 + j * w * 0.8}" y="${y + 4}" width="${w * 0.5}" height="${w}" rx="1" style="fill:#5b5a52"/>`).join('')}`; }).join('')}
      ${glassFront(166, 186, 22, 330, `<rect x="152" y="178" width="5" height="14" style="fill:#33322e"/><rect x="162" y="178" width="5" height="14" style="fill:#33322e"/><rect x="172" y="178" width="5" height="14" style="fill:#33322e"/>`)}
      ${T(262, 50, 'うえ：おおきい じ', 'tx-s')}${A('M262 60V170')}
      ${T(262, 186, 'じょのくち', 'tx')}${T(262, 204, '＝むしめがね', 'tx-s')}`
  };
  F['mgw-nagasaki'] = {
    alt: '1704ねん、おおさかで『ながさきむしめがね』という ほんが でた。ながさきに きた ひとの けんぶんを かいた ほん',
    box: '0 0 320 210',
    svg: `<rect x="96" y="20" width="128" height="170" rx="3" style="fill:#6a98bd"/><rect class="ln thin" x="96" y="20" width="128" height="170" rx="3"/>
      <path d="M108 20V190" style="stroke:#4f6d8a;stroke-width:3"/>
      <rect x="172" y="34" width="34" height="120" style="fill:#fffdf8"/><rect class="ln thin" x="172" y="34" width="34" height="120"/>
      ${['な', 'が', 'さ', 'き', 'む', 'し'].map((c, i) => `<text class="tx" x="189" y="${52 + i * 17}" text-anchor="middle">${c}</text>`).join('')}
      ${T(50, 90, '1704ねん', 'tx-b')}${T(50, 112, 'おおさか', 'tx-s')}
      ${T(270, 90, 'ながさきの', 'tx-s')}${T(270, 106, 'けんぶん', 'tx-s')}
      ${T(160, 206, 'ほんの なまえに「むしめがね」', 'tx-s')}`
  };
  F['mgw-why-mushi'] = {
    alt: 'なぜ「むし」なのかは、じしょには かかれて いなかった。たしかめられたのは、すもうの むしめがねが じの ちいささから きて いること',
    box: '0 0 320 190',
    svg: `${glassFront(80, 86, 40, 45, bug(80, 90, 18))}
      <text class="tx-b" x="150" y="80" text-anchor="middle" style="font-size:40px">？</text>
      ${panel(180, 30, 132, 110)}
      ${T(246, 58, 'わかった こと', 'tx-s')}${T(246, 84, 'すもうの いみは', 'tx-s')}${T(246, 102, 'じが ちいさい', 'tx-s')}${T(246, 120, 'から', 'tx-s')}
      ${T(160, 176, 'なぜ「むし」かは、しりょうが ない', 'tx-s')}`
  };
  F['mgw-loupe-route'] = {
    alt: 'ことばの みち。フランスごの loupe（14せいきから、ゆらいは ふめい）から、ドイツごの Lupe が にほんの ルーペに、えいごの loupe（1775ねんごろから）にも',
    box: '0 0 320 220',
    svg: `${panel(100, 14, 120, 52)}${T(160, 36, 'フランスご', 'tx-s')}${T(160, 56, 'ルーペ', 'tx')}
      ${panel(14, 112, 120, 52)}${T(74, 134, 'ドイツご', 'tx-s')}${T(74, 154, 'ルーペ', 'tx')}
      ${panel(186, 112, 120, 52)}${T(246, 134, 'えいご', 'tx-s')}${T(246, 154, 'ループ', 'tx')}
      ${A('M140 68L90 108')}${A('M180 68L230 108')}
      ${A('M74 166V188')}${T(74, 206, 'にほんの ルーペ', 'tx')}
      ${T(246, 186, '1775ねんごろから', 'tx-s')}${T(246, 202, 'しょくにんの どうぐ', 'tx-s')}
      ${T(280, 40, '14せいき', 'tx-s')}`
  };
  F['mgw-loupe-lump'] = {
    alt: 'フランスごの loupe には 2つの いみ。1つは きの こぶや かわの したの しこりなどの「こぶ」。もう1つは とつレンズの ついた おおきく みせる どうぐ',
    box: '0 0 320 210',
    svg: `${panel(8, 14, 148, 180)}${panel(164, 14, 148, 180)}
      ${T(82, 38, 'こぶ', 'tx-b')}
      <rect x="62" y="56" width="40" height="120" style="fill:${C.bark}"/>
      <ellipse cx="102" cy="110" rx="18" ry="22" style="fill:#9a7350"/><path class="ln thin" d="M62 56V176M102 56V90M102 132V176"/>
      ${ln('M102 88Q124 96 120 112Q116 130 102 132')}
      ${T(82, 186, 'きの こぶ', 'tx-s')}
      ${T(238, 38, 'レンズ', 'tx-b')}${glassFront(238, 104, 34, 45)}${T(238, 186, 'おおきく みる どうぐ', 'tx-s')}`
  };
  F['mgw-lump-lens'] = {
    alt: 'なぜ「こぶ」と「レンズ」が おなじ ことばなのかは、じてんにも かかれて いない。ゆらいは ふたしか',
    box: '0 0 320 180',
    svg: `<ellipse cx="70" cy="80" rx="40" ry="30" style="fill:#9a7350"/>${ln('M30 80Q30 50 70 50Q110 50 110 80Q110 110 70 110Q30 110 30 80Z')}
      ${lensV(250, 80, 90, 12)}
      <path d="M126 80H214" style="stroke:#8a8f94;stroke-width:2;stroke-dasharray:5 5"/>
      <text class="tx-b" x="170" y="70" text-anchor="middle" style="font-size:30px">？</text>
      ${T(70, 140, 'こぶ', 'tx')}${T(250, 140, 'レンズ', 'tx')}
      ${T(160, 170, 'つながりは じてんにも ない', 'tx-s')}`
  };
  F['mgw-closely'] = {
    alt: 'フランスごの「ルーペで しらべる」も、にほんの『ながさきむしめがね』も、むしめがねを「くわしく みる」ことの たとえに つかって いる',
    box: '0 0 320 200',
    svg: `${paperR(30, 40, 110, 130)}${lines(42, 60, 86, 8, 12)}
      ${glassFront(96, 110, 30, 45, `<path d="M80 104H112M80 118H108" style="stroke:#33322e;stroke-width:5"/>`)}
      ${T(85, 28, 'ルーペで しらべる', 'tx-s')}
      <rect x="196" y="40" width="96" height="130" rx="3" style="fill:#6a98bd"/><rect class="ln thin" x="196" y="40" width="96" height="130" rx="3"/>
      <rect x="252" y="52" width="26" height="90" style="fill:#fffdf8"/>
      ${T(244, 28, 'ながさきむしめがね', 'tx-s')}
      ${T(160, 192, 'どちらも「くわしく みる」の たとえ', 'tx-s')}`
  };
  F['mgw-school'] = {
    alt: 'がっこうでは、むしめがねは めに ちかづけて、うごかせない ものは むしめがねを うごかす。ルーペは できるだけ めに ちかづけて、うごかせない ものは かおを うごかす',
    box: '0 0 320 220',
    svg: `${panel(8, 14, 148, 196)}${panel(164, 14, 148, 196)}
      ${T(82, 38, 'むしめがね', 'tx')}${eyeS(128, 100, 16)}${glassFront(78, 100, 24, 100)}
      ${AA('M40 168H120', '#2e8a63', 2.2)}${T(82, 192, 'むしめがねを うごかす', 'tx-s')}
      ${T(238, 38, 'ルーペ', 'tx')}
      <circle cx="252" cy="100" r="28" style="fill:${C.skin}"/><circle class="ln thin" cx="252" cy="100" r="28"/>
      ${loupe(224, 96, 9)}
      ${AA('M196 168H280', '#2e8a63', 2.2)}${T(238, 192, 'かおを うごかす', 'tx-s')}`
  };
  F['mgw-close-eye'] = {
    alt: 'レンズを めに くっつけて みると、おなじ レンズでも いちばん おおきく みえる',
    box: '0 0 320 200',
    svg: `${T(12, 30, 'はなす', 'tx', 'start')}${bug(40, 66, 5)}${lensV(150, 66, 40, 6)}${eyeS(286, 66, 16)}${T(214, 70, 'ちいさめ', 'tx-s')}
      <path d="M12 104H308" style="stroke:#d8d0bf;stroke-width:1"/>
      ${T(12, 128, 'くっつける', 'tx', 'start')}${bug(200, 160, 5)}${lensV(260, 160, 40, 6)}${eyeS(286, 160, 16)}${T(140, 166, 'いちばん おおきい', 'tx-s')}`
  };
  F['mgw-look'] = {
    alt: 'みてみよう：むしめがねや ルーペの はこを みて、どの なまえで かかれて いるか、なんばいと かいて あるか さがす',
    box: '0 0 320 210',
    svg: `<rect x="40" y="40" width="110" height="150" rx="6" style="fill:#e5b844"/><rect class="ln thin" x="40" y="40" width="110" height="150" rx="6"/>
      <rect x="54" y="56" width="82" height="26" rx="3" style="fill:#fffdf8"/>${T(95, 74, 'ルーペ？', 'tx-s')}
      ${glassFront(95, 124, 22, 45)}
      <rect x="170" y="40" width="110" height="150" rx="6" style="fill:#6a98bd"/><rect class="ln thin" x="170" y="40" width="110" height="150" rx="6"/>
      <rect x="184" y="56" width="82" height="26" rx="3" style="fill:#fffdf8"/>${T(225, 74, 'むしめがね？', 'tx-s')}
      <rect x="184" y="150" width="82" height="24" rx="3" style="fill:#fffdf8"/>${T(225, 167, 'なんばい？', 'tx-s')}
      ${T(160, 26, 'はこの なまえを くらべる', 'tx')}`
  };
})();
