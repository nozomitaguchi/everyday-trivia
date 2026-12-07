// こえ: 水の中では、どうしてお話できないのか（trivia/voice-underwater.md）
// こえは はいの くうきで せいたいを ふるわせる → みずの なかでは くうきが あわに なる → くちの くうきから みずへ うつれず はねかえる（1000の うち 1）
// → みずは おしにくい → プールサイドとも いききしない → みみの なかにも おなじ のりかえ → みずの なかの おとは はやい → みみも きこえにくい → てで はなす。
// 色の約束：こえ＝オレンジ、はねかえった おと＝あお、くうき＝しろ、みず＝みずいろ、あわ＝しろい まる。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f1 = v => Math.round(v * 10) / 10;
  const C = {
    voice: '#e09d62', back: '#6a98bd', ink: '#5b5a52', green: '#2e8a63', red: '#c9634e', yellow: '#e5b844',
    water: '#cde2e8', waterD: '#6a98bd', air: '#fffdf8', skin: '#f2c9a5', skinD: '#d9a77f', hair: '#5a4636',
    cloth: '#e3aab2', lung: '#e3aab2', lungD: '#c98b95', gray: '#c9c7bf', grayD: '#7d7b74', paper: '#fffdf8',
    purple: '#8f83bf', tub: '#fbfaf5', tile: '#e4e7ea', tileL: '#b7bec5', boat: '#c9634e', bone: '#f0e2b0',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  // こえの なみ（cx,cy から むき deg に ひろがる こ）
  const waves = (cx, cy, deg, rs, c = C.voice, span = 50, w = 2.2, op = 1) => rs.map((r, i) => {
    const a0 = ((deg - span / 2) * Math.PI) / 180, a1 = ((deg + span / 2) * Math.PI) / 180;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const o = Array.isArray(op) ? op[i] : op;
    return `<path d="M${f1(x0)} ${f1(y0)}A${r} ${r} 0 0 1 ${f1(x1)} ${f1(y1)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;opacity:${o}"/>`;
  }).join('');
  // こどもの あたま（よこがお、dir=1 で みぎむき）。open: くちを あける
  const head = (x, y, s = 1, open = true, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
    <circle cx="0" cy="0" r="13" style="fill:${C.skin}"/>
    <path d="M-13 -1Q-14 -15 0 -15Q12 -15 13 -6Q4 -10 -2 -6Q-6 -2 -13 -1Z" style="fill:${C.hair}"/>
    <path d="M-12 -4Q-22 0 -18 10Q-14 4 -11 2Z" style="fill:${C.hair}"/>
    <circle cx="6" cy="-2" r="1.6" style="fill:${C.ink}"/>
    ${open ? `<ellipse cx="9" cy="6" rx="2.8" ry="3.4" style="fill:${C.red}"/>` : `<path d="M6 6q3 2 6 0" style="fill:none;stroke:${C.ink};stroke-width:1.3;stroke-linecap:round"/>`}
    <circle class="ln thin" cx="0" cy="0" r="13"/></g>`;
  // おとなの あたま（みじかい かみ）
  const adult = (x, y, s = 1, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
    <circle cx="0" cy="0" r="14" style="fill:${C.skin}"/>
    <path d="M-14 -2Q-14 -16 0 -16Q13 -16 14 -4Q6 -11 -4 -9Q-9 -5 -14 -2Z" style="fill:#3f3a35"/>
    <circle cx="6" cy="-2" r="1.6" style="fill:${C.ink}"/>
    <path d="M6 7q3 2 6 0" style="fill:none;stroke:${C.ink};stroke-width:1.3;stroke-linecap:round"/>
    <circle class="ln thin" cx="0" cy="0" r="14"/></g>`;
  // からだ（あたまの まんなか x,y）
  const body = (x, y, s = 1, fill = C.cloth) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 14h20l4 30h-28Z" style="fill:${fill}"/><path class="ln thin" d="M-10 14h20l4 30h-28Z"/><path class="ln" d="M-6 44v16M6 44v16"/></g>`;
  // みず（なみの すいめん つき）
  const water = (x, y, w, h) => {
    let d = `M${x} ${y}`;
    const n = Math.round(w / 20);
    const step = w / n;
    for (let i = 0; i < n; i++) d += `q${f1(step / 4)} -3 ${f1(step / 2)} 0t${f1(step / 2)} 0`;
    return `<path d="${d}V${y + h}H${x}Z" style="fill:${C.water}"/><path d="${d}" style="fill:none;stroke:${C.waterD};stroke-width:1.4"/>`;
  };
  const bubble = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.air};stroke:${C.waterD};stroke-width:1.2"/><circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.25)}" style="fill:${C.waterD};opacity:0.5"/>`;
  const bubbles = (pts) => pts.map(([x, y, r]) => bubble(x, y, r)).join('');
  const wordBubble = (x, y, w, h, s, cls = 'tx') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${C.paper};stroke:${C.grayD};stroke-width:1.2"/>${T(x, y + 4.5, s, cls)}`;
  const qmark = (x, y, s = 1) => `<text class="tx-b" x="${x}" y="${y}" text-anchor="middle" style="font-size:${22 * s}px;fill:${C.purple}">？</text>`;
  const cross = (x, y, r = 8, c = C.red) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="fill:none;stroke:${c};stroke-width:3;stroke-linecap:round"/>`;
  const check = (x, y, c = C.green) => `<path d="M${x - 7} ${y}l5 6l10 -12" style="fill:none;stroke:${c};stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  const box = (x, y, w, h, fill, label, cls = 'tx-s') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${fill};stroke:${C.grayD};stroke-width:1.2"/>${T(x + w / 2, y + h / 2 + 4, label, cls)}`;
  // ゴーグル
  const goggle = (x, y, s = 1, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})"><path d="M-12 -4H4" style="stroke:${C.purple};stroke-width:2"/><ellipse cx="7" cy="-2.5" rx="5" ry="4" style="fill:#e8f2f5;stroke:${C.purple};stroke-width:1.8"/></g>`;

  // いちばん うえ：みずの なかで「おーい」→ ぶくぶく あわだけ
  F['voice-underwater'] = {
    alt: 'プールの みずの なかで、ひだりの こどもが くちを あけて「おーい」と いおうと して いる。くちからは あわが ぶくぶく でて、みぎの こどもは「？」と して いる',
    box: '0 0 320 210',
    svg: `${water(10, 46, 300, 154)}
      ${head(86, 130, 1.4, true, 1)}${goggle(86, 130, 1.4, 1)}
      ${bubbles([[106, 116, 4], [112, 100, 5], [104, 84, 4], [114, 68, 6], [108, 54, 4]])}
      ${head(238, 134, 1.4, false, -1)}${goggle(238, 134, 1.4, -1)}
      ${qmark(240, 102)}
      ${waves(104, 138, 0, [16, 26], C.voice, 50, 2, [0.8, 0.4])}
      ${wordBubble(150, 30, 72, 24, 'おーい')}
      ${T(150, 70, 'ぶくぶく', 'tx-s', 'start')}`,
  };

  // こどもむけ：ひとりで「おーい」→ あわ
  F['uv-kid-oi'] = {
    alt: 'みずに もぐった こどもの おおきな かお。くちを あけると、こえの かわりに あわが ぶくぶく のぼって いく',
    box: '0 0 320 200',
    svg: `${water(10, 24, 300, 166)}
      ${head(130, 124, 2.4, true, 1)}${goggle(130, 124, 2.4, 1)}
      ${bubbles([[168, 104, 6], [180, 82, 8], [170, 60, 6], [186, 42, 9]])}
      ${T(236, 70, 'ぶくぶく', 'tx')}
      ${T(236, 150, 'おーい…', 'tx-s')}`,
  };

  F['uv-lungs'] = {
    alt: 'からだの なかの え。むねの はいから くうきが のどへ のぼり、のどの せいたいを ふるわせて、くちから オレンジの こえが でる',
    box: '0 0 320 220',
    svg: `<path d="M118 20Q150 6 178 22Q196 40 190 66L186 92H140L136 70Q112 52 118 20Z" style="fill:${C.skin};opacity:0.55"/>
      <path d="M106 92Q160 82 214 92L224 212H96Z" style="fill:${C.skin};opacity:0.35"/>
      <path d="M150 74V130" style="stroke:${C.grayD};stroke-width:10;stroke-linecap:round;opacity:0.5"/>
      <path d="M150 128Q120 128 116 150Q108 196 140 204Q150 180 148 140Z" style="fill:${C.lung};stroke:${C.lungD};stroke-width:1.4"/>
      <path d="M150 128Q180 128 184 150Q192 196 160 204Q150 180 152 140Z" style="fill:${C.lung};stroke:${C.lungD};stroke-width:1.4"/>
      <rect x="140" y="78" width="20" height="10" rx="3" style="fill:${C.red}"/>
      ${arrow(150, 170, 150, 100, C.back, 2.4)}
      ${arrow(156, 70, 182, 48, C.back, 2)}
      ${waves(190, 46, -20, [14, 26, 38], C.voice, 50)}
      ${T(250, 24, 'こえ', 'tx', 'middle')}
      ${T(60, 86, 'のどの', 'tx-s')}${T(60, 102, 'せいたい', 'tx-s')}
      <path d="M86 92H136" style="stroke:${C.grayD};stroke-width:1;stroke-dasharray:3 2"/>
      ${T(60, 170, 'はい', 'tx-s')}${T(60, 186, '（くうき）', 'tx-s')}
      <path d="M86 176H112" style="stroke:${C.grayD};stroke-width:1;stroke-dasharray:3 2"/>
      ${T(250, 160, 'くうきが', 'tx-s')}${T(250, 176, 'のぼって いく', 'tx-s')}`,
  };

  // せいたい：とじる ⇄ ひらく
  const folds = (cx, cy, open) => {
    const g = open ? 9 : 1.5;
    return `<ellipse cx="${cx}" cy="${cy}" rx="40" ry="46" style="fill:#f5d3cf;stroke:${C.lungD};stroke-width:1.4"/>
      <path d="M${cx - g} ${cy - 34}Q${cx - g - (open ? 8 : 0)} ${cy} ${cx - g} ${cy + 34}L${cx - 28} ${cy + 30}Q${cx - 34} ${cy} ${cx - 28} ${cy - 30}Z" style="fill:${C.paper};stroke:${C.lungD};stroke-width:1.4"/>
      <path d="M${cx + g} ${cy - 34}Q${cx + g + (open ? 8 : 0)} ${cy} ${cx + g} ${cy + 34}L${cx + 28} ${cy + 30}Q${cx + 34} ${cy} ${cx + 28} ${cy - 30}Z" style="fill:${C.paper};stroke:${C.lungD};stroke-width:1.4"/>
      <path d="M${cx - g} ${cy - 34}Q${cx - g - (open ? 8 : 0)} ${cy} ${cx - g} ${cy + 34}Q${cx} ${cy + 38} ${cx + g} ${cy + 34}Q${cx + g + (open ? 8 : 0)} ${cy} ${cx + g} ${cy - 34}Q${cx} ${cy - 38} ${cx - g} ${cy - 34}Z" style="fill:#5b3a3a;opacity:${open ? 0.75 : 0.15}"/>`;
  };
  F['uv-folds'] = {
    alt: 'うえから みた せいたい。2まいの ひだが「とじる」と「ひらく」を くりかえす え。こどもは 1びょうに やく300かい',
    box: '0 0 320 200',
    svg: `${folds(80, 92, false)}${folds(240, 92, true)}
      ${T(80, 162, 'とじる', 'tx')}${T(240, 162, 'ひらく', 'tx')}
      ${arrow(136, 82, 184, 82, C.ink, 2)}${arrow(184, 104, 136, 104, C.ink, 2)}
      ${T(160, 24, 'くうきの ながれで ふるえる', 'tx-s')}
      ${T(160, 190, 'こどもは 1びょうに やく300かい', 'tx-s')}`,
  };

  F['uv-mouth'] = {
    alt: 'あたまの よこの だんめん。のどで できた「ブー」が、のど・くち・はなの なかで ひびき、したと くちびるで ことばの かたちに なって でて いく',
    box: '0 0 320 210',
    svg: `<path d="M80 30Q90 8 140 10Q196 12 206 50L212 70L224 84L212 92L216 104Q218 118 204 120L196 130Q190 150 170 152L150 152V200H100V150Q66 130 70 80Q72 50 80 30Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.4"/>
      <path d="M150 200V120Q150 98 166 92L206 88" style="fill:none;stroke:${C.purple};stroke-width:8;opacity:0.35;stroke-linecap:round"/>
      <path d="M150 112Q154 62 200 70" style="fill:none;stroke:${C.purple};stroke-width:8;opacity:0.35;stroke-linecap:round"/>
      <path d="M156 104Q176 92 202 98Q198 108 176 112Z" style="fill:${C.red};opacity:0.8"/>
      <rect x="142" y="160" width="16" height="7" rx="2" style="fill:${C.red}"/>
      ${waves(222, 100, 0, [12, 24, 36], C.voice, 50)}
      ${T(30, 168, 'のどで', 'tx-s', 'start')}${T(30, 184, '「ブー」', 'tx-s', 'start')}
      <path d="M84 170H138" style="stroke:${C.grayD};stroke-width:1;stroke-dasharray:3 2"/>
      ${T(262, 40, 'はなと くちで', 'tx-s')}${T(262, 56, 'ひびく', 'tx-s')}
      ${T(270, 150, 'したと くちびるで', 'tx-s')}${T(270, 166, 'ことばに', 'tx-s')}
      <path d="M232 140L196 108" style="stroke:${C.grayD};stroke-width:1;stroke-dasharray:3 2"/>`,
  };

  F['uv-bubbles'] = {
    alt: 'みずの なかで こえを だそうと する こども。くちから でた くうきが あわに なって すいめんへ のぼり、あわが ポコポコ おとを たてる',
    box: '0 0 320 200',
    svg: `${water(10, 30, 300, 160)}
      ${head(110, 140, 1.5, true, 1)}${goggle(110, 140, 1.5, 1)}${body(110, 140, 1.5)}
      ${bubbles([[134, 124, 5], [142, 106, 6], [134, 88, 5], [146, 70, 7], [138, 50, 5], [150, 40, 4]])}
      ${T(206, 76, 'ポコ', 'tx-s')}${T(196, 100, 'ポコ', 'tx-s')}
      ${arrow(220, 160, 160, 100, C.grayD, 1.4)}
      ${T(250, 150, 'くうきが', 'tx-s')}${T(250, 166, 'あわに なって', 'tx-s')}${T(250, 182, 'にげる', 'tx-s')}`,
  };

  F['uv-mouth-water'] = {
    alt: 'くちの なかの くうき（しろ）と まわりの みず（みずいろ）。オレンジの こえの なみは さかいめで あおく はねかえり、みずへは ほそい せんが すこし でる だけ',
    box: '0 0 320 200',
    svg: `<rect x="10" y="10" width="300" height="180" rx="10" style="fill:${C.water}"/>
      <path d="M10 40Q60 30 70 70V130Q60 170 10 160Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.4"/>
      <ellipse cx="128" cy="100" rx="64" ry="48" style="fill:${C.air};stroke:${C.waterD};stroke-width:2"/>
      ${waves(76, 100, 0, [20, 34, 48], C.voice, 60)}
      ${arrow(150, 74, 184, 86, C.voice, 2)}${arrow(184, 96, 140, 112, C.back, 2.4)}
      ${arrow(186, 92, 244, 92, C.voice, 0.9)}
      ${T(128, 166, 'くちの なかの くうき', 'tx-s')}
      ${T(262, 40, 'まわりの みず', 'tx-s')}
      ${T(262, 84, 'すこし だけ', 'tx-s')}
      ${T(128, 32, 'さかいめで はねかえる', 'tx-s')}`,
  };

  F['uv-boundary'] = {
    alt: 'うえが くうき、したが みず。オレンジの おとが さかいめに あたり、1000の うち 999は あおい やじるしで はねかえり、1だけ みずの なかへ ほそく すすむ',
    box: '0 0 320 210',
    svg: `<rect x="10" y="10" width="300" height="100" style="fill:${C.air}"/>
      ${water(10, 110, 300, 90)}
      ${T(36, 34, 'くうき', 'tx-s', 'start')}${T(36, 186, 'みず', 'tx-s', 'start')}
      ${arrow(70, 30, 158, 104, C.voice, 6)}
      ${arrow(164, 104, 252, 30, C.back, 6)}
      ${arrow(162, 116, 176, 176, C.voice, 0.9)}
      ${T(98, 70, '1000', 'tx', 'end')}
      ${T(268, 64, '999', 'tx', 'start')}${T(268, 80, 'はねかえる', 'tx-s', 'start')}
      ${T(188, 160, '1 だけ とおる', 'tx-s', 'start')}`,
  };

  F['uv-push'] = {
    alt: 'ちいさくて かるい「くうき」の たまが、おおきくて おもい「みず」の かたまりに ぶつかって、はねかえる。みずは ほとんど うごかない',
    box: '0 0 320 190',
    svg: `<rect x="10" y="150" width="300" height="6" rx="3" style="fill:${C.gray}"/>
      <circle cx="70" cy="128" r="20" style="fill:${C.air};stroke:${C.grayD};stroke-width:1.6"/>
      ${T(70, 133, 'くうき', 'tx-s')}
      <rect x="170" y="40" width="120" height="110" rx="8" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.6"/>
      ${T(230, 92, 'みず', 'tx')}${T(230, 112, 'やく3600ばい', 'tx-s')}${T(230, 128, 'おしにくい', 'tx-s')}
      ${arrow(96, 112, 160, 112, C.voice, 2.4)}
      ${arrow(160, 132, 100, 132, C.back, 2.4)}
      ${T(70, 40, 'かるい', 'tx-s')}${T(70, 56, 'くうきが ふるえても', 'tx-s')}
      ${T(230, 28, 'ほとんど うごかない', 'tx-s')}`,
  };

  F['uv-poolside'] = {
    alt: 'プールサイドの おとなが よびかける こえは すいめんで はねかえり、みずの なかの こどもの こえも すいめんで したへ はねかえる。どちらむきも ほとんど とどかない',
    box: '0 0 320 210',
    svg: `<rect x="10" y="92" width="80" height="108" style="fill:${C.tile}"/>
      ${adult(50, 40, 1.1)}${body(50, 40, 1.1, C.purple)}
      ${water(90, 100, 220, 100)}
      ${waves(64, 46, 30, [18, 30], C.voice, 50)}
      ${arrow(92, 62, 150, 98, C.voice, 2)}${arrow(156, 98, 210, 62, C.back, 2)}
      ${head(240, 162, 1.3, true, -1)}${goggle(240, 162, 1.3, -1)}
      ${arrow(222, 156, 188, 108, C.voice, 2)}${arrow(182, 108, 150, 156, C.back, 2)}
      ${T(240, 40, 'うえで はねかえる', 'tx-s')}
      ${T(206, 192, 'したで はねかえる', 'tx-s')}`,
  };

  F['uv-ear-same'] = {
    alt: 'みみの なかの え。くうきの おとが こまくを ゆらし、3つの ちいさな ほねで つよめてから、えきたいの はいった うずまき（かぎゅう）へ おくる',
    box: '0 0 320 200',
    svg: `<rect x="10" y="60" width="90" height="60" rx="6" style="fill:${C.air};stroke:${C.grayD};stroke-width:1.2"/>
      ${T(55, 50, 'みみの あな', 'tx-s')}${T(62, 112, 'くうき', 'tx-s')}
      <path d="M100 56Q108 90 100 124" style="fill:none;stroke:${C.red};stroke-width:4"/>
      ${T(104, 146, 'こまく', 'tx-s')}
      <circle cx="122" cy="80" r="7" style="fill:${C.bone};stroke:${C.skinD};stroke-width:1.2"/>
      <circle cx="142" cy="92" r="6" style="fill:${C.bone};stroke:${C.skinD};stroke-width:1.2"/>
      <path d="M154 96h12M166 88v16" style="fill:none;stroke:${C.skinD};stroke-width:4;stroke-linecap:round"/>
      <path d="M108 86L122 80L142 92L160 96" style="fill:none;stroke:${C.skinD};stroke-width:2"/>
      ${T(144, 40, '3つの ちいさな ほね', 'tx-s')}${T(144, 168, 'つよめる', 'tx-s')}
      <path d="M212 92m-36 0a36 36 0 1 0 72 0a36 36 0 1 0 -72 0M212 92m-22 0a22 22 0 1 1 44 0a22 22 0 1 1 -44 0M212 92m-9 0a9 9 0 1 0 18 0" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.6"/>
      ${T(270, 52, 'かぎゅう', 'tx-s', 'start')}${T(266, 140, 'なかは', 'tx-s', 'start')}${T(266, 156, 'えきたい', 'tx-s', 'start')}
      ${waves(20, 82, 0, [10, 20, 30], C.voice, 50, 1.8)}`,
  };

  F['uv-speed'] = {
    alt: '1びょうで おとが すすむ ながさの くらべ。くうきでは やく340m の みじかい ぼう、みずでは やく1500m の ながい ぼう',
    box: '0 0 320 170',
    svg: `${T(160, 24, '1びょうで おとが すすむ ながさ', 'tx-s')}
      <rect x="20" y="50" width="57" height="30" rx="5" style="fill:${C.voice}"/>
      ${T(20, 100, 'くうき やく340m', 'tx-s', 'start')}
      <rect x="20" y="114" width="250" height="30" rx="5" style="fill:${C.waterD}"/>
      ${T(20, 162, 'みず やく1500m（4ばい いじょう）', 'tx-s', 'start')}`,
  };

  F['uv-boat'] = {
    alt: 'すいめんの ふねの スクリューが みずの なかで おとを だし、そのおとが みずの なかを つたわって、もぐって いる こどもに「ブーン」と とどく',
    box: '0 0 320 200',
    svg: `${water(10, 50, 300, 140)}
      <path d="M40 40H150L136 62H54Z" style="fill:${C.boat};stroke:${C.ink};stroke-width:1.2"/>
      <rect x="80" y="22" width="34" height="18" rx="3" style="fill:${C.paper};stroke:${C.ink};stroke-width:1.2"/>
      <path d="M142 58v18" style="stroke:${C.ink};stroke-width:2"/>
      <ellipse cx="142" cy="80" rx="4" ry="9" style="fill:${C.grayD}"/>
      ${waves(146, 82, 30, [16, 30, 44, 58], C.voice, 50)}
      ${head(250, 150, 1.4, false, -1)}${goggle(250, 150, 1.4, -1)}
      ${wordBubble(258, 106, 64, 22, 'ブーン', 'tx-s')}
      ${T(90, 170, 'みずの なかで うまれた', 'tx-s')}${T(90, 186, 'おとは とどく', 'tx-s')}`,
  };

  F['uv-ear-cotton'] = {
    alt: 'ひだりは くうきの なかで おおきく きこえる おんぷ。みぎは みずの なかで ちいさく きこえる おんぷと、みみに わたを つめた ような え',
    box: '0 0 320 190',
    svg: `<rect x="10" y="20" width="140" height="150" rx="8" style="fill:${C.air};stroke:${C.gray};stroke-width:1.2"/>
      <rect x="170" y="20" width="140" height="150" rx="8" style="fill:${C.water};stroke:${C.waterD};stroke-width:1.2"/>
      ${head(80, 110, 1.6, false, 1)}${head(240, 110, 1.6, false, 1)}${goggle(240, 110, 1.6, 1)}
      <circle cx="236" cy="114" r="5" style="fill:#ffffff;stroke:${C.grayD};stroke-width:1.2"/>
      <text class="tx-b" x="44" y="72" style="font-size:30px">♪</text>
      <text class="tx-s" x="206" y="74" style="opacity:0.6">♪</text>
      ${T(80, 162, 'くうきの なか', 'tx-s')}${T(240, 162, 'みずの なか', 'tx-s')}
      ${T(240, 44, 'わたを つめた みたい', 'tx-s')}`,
  };

  F['uv-direction'] = {
    alt: 'みずの なかの こどもの まわりに、いろいろな むきから おとの なみが きて、こどもは「どっちから？」と こまって いる',
    box: '0 0 320 190',
    svg: `${water(10, 20, 300, 160)}
      ${head(160, 110, 1.6, false, 1)}${goggle(160, 110, 1.6, 1)}
      ${waves(160, 110, 200, [60, 74], C.voice, 30, 2, [0.9, 0.5])}
      ${waves(160, 110, -20, [60, 74], C.voice, 30, 2, [0.9, 0.5])}
      ${waves(160, 110, 90, [50, 62], C.voice, 30, 2, [0.9, 0.5])}
      ${qmark(120, 70)}${qmark(204, 70)}
      ${wordBubble(160, 42, 104, 24, 'どっちから？', 'tx-s')}`,
  };

  F['uv-ear-path'] = {
    alt: 'うえの だんは くうきの なかの みち：みみの あなの くうき → ちゅうじの くうき → ないじの えきたい で とどく。したの だんは みずの なか：みみの あなの みずから ちゅうじの くうきへ うつれずに ばつ。そのかわり あたまを とおりぬける',
    box: '0 0 320 220',
    svg: `${T(160, 20, 'くうきの なか', 'tx-s')}
      ${box(10, 30, 86, 40, C.air, 'みみの あな')}${box(117, 30, 86, 40, C.air, 'ちゅうじ')}${box(224, 30, 86, 40, C.water, 'ないじ')}
      ${arrow(98, 50, 115, 50, C.voice, 2)}${arrow(205, 50, 222, 50, C.voice, 2)}
      ${check(286, 88)}
      ${T(160, 116, 'みずの なか', 'tx-s')}
      ${box(10, 126, 86, 40, C.water, 'みみの あな')}${box(117, 126, 86, 40, C.air, 'ちゅうじ')}${box(224, 126, 86, 40, C.water, 'ないじ')}
      ${cross(106, 146, 7)}
      ${T(53, 182, 'みず', 'tx-s')}${T(160, 182, 'くうき', 'tx-s')}${T(267, 182, 'えきたい', 'tx-s')}
      ${T(160, 210, 'おとは あたまを とおりぬけて しまう', 'tx-s')}`,
  };

  F['uv-ear-debate'] = {
    alt: '「みみの あな？」「ほね？」「りょうほう？」の 3まいの カードと「まだ けんきゅう ちゅう」の もじ',
    box: '0 0 320 160',
    svg: `${box(10, 40, 92, 64, C.air, 'みみの あな？')}${box(114, 40, 92, 64, C.bone, 'ほね？')}${box(218, 40, 92, 64, '#e6e2f2', 'りょうほう？')}
      ${T(160, 24, 'どの みちで みみの おくに とどく？', 'tx-s')}
      ${T(160, 140, 'まだ けんきゅう ちゅう', 'tx')}`,
  };

  // て：OK と おやゆび うえ
  const okHand = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M-16 10Q-18 40 0 46Q18 44 18 16L20 -22Q20 -28 15 -28Q10 -28 10 -22V-2L8 -30Q8 -36 3 -36Q-2 -36 -2 -30V0L-4 -24Q-4 -30 -9 -30Q-14 -30 -14 -24Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.4"/>
    <circle cx="-22" cy="4" r="10" style="fill:none;stroke:${C.skinD};stroke-width:7"/>
    <circle cx="-22" cy="4" r="10" style="fill:none;stroke:${C.skin};stroke-width:5"/></g>`;
  const thumbUp = (x, y) => `<g transform="translate(${x} ${y})">
    <rect x="-18" y="-6" width="36" height="46" rx="10" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.4"/>
    <path d="M-18 4h30M-18 16h30M-18 28h30" style="stroke:${C.skinD};stroke-width:1.2"/>
    <rect x="-16" y="-40" width="13" height="38" rx="6.5" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.4"/></g>`;
  F['uv-hands'] = {
    alt: 'ダイバーの てあいず。ゆびで わを つくる「だいじょうぶ」と、おやゆびを うえに むける「あがろう」',
    box: '0 0 320 200',
    svg: `${water(10, 10, 300, 180)}
      ${okHand(90, 92)}${thumbUp(230, 100)}
      ${T(90, 172, 'だいじょうぶ', 'tx-s')}${T(230, 172, 'あがろう', 'tx-s')}
      ${arrow(272, 120, 272, 60, C.back, 2)}`,
  };

  F['uv-look'] = {
    alt: 'おふろで おとなが そばに いて、こどもが くちだけ おゆに つけて「あー」と いうと あわが でる。「すぐ かおを あげる」の もじ',
    box: '0 0 320 210',
    svg: `<rect x="10" y="10" width="300" height="190" style="fill:${C.tile}"/>
      <rect x="40" y="110" width="240" height="80" rx="12" style="fill:${C.tub};stroke:${C.grayD};stroke-width:1.2"/>
      <rect x="50" y="122" width="220" height="60" rx="8" style="fill:${C.water}"/>
      ${adult(220, 96, 1.3, -1)}
      ${head(110, 124, 1.4, true, 1)}
      <rect x="51" y="128" width="218" height="54" rx="6" style="fill:${C.water};opacity:0.7"/>
      ${bubbles([[134, 128, 4], [142, 118, 5], [136, 104, 4]])}
      ${T(110, 60, 'なにが でるかな？', 'tx-s')}
      ${T(230, 40, 'おとなと いっしょ', 'tx-s')}
      ${T(110, 34, 'すぐ かおを あげる', 'tx-s')}`,
  };
})();
