// こえ: お風呂で歌うと、どうして声がよく響くのか（trivia/voice-bath-reverb.md）
// こえは かべで はねかえる → かたい かべは ほとんど すわない・ぬのは すう → 0.1びょうより はやく もどると もとの こえと まざる（ざんきょう）
// → とおいと こだま → ざんきょうじかん → セービンの ざぶとんの じっけん → ひらいた まどの ものさし → シンフォニーホール。
// 色の約束：こえ＝オレンジ、はねかえった こえ＝あお、すわれる ところ＝みどり、かたい かべ＝はいいろの タイル。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const f1 = v => Math.round(v * 10) / 10;
  const C = {
    voice: '#e09d62', back: '#6a98bd', ink: '#5b5a52', green: '#2e8a63', red: '#c9634e', yellow: '#e5b844',
    tile: '#e4e7ea', tileL: '#b7bec5', water: '#cde2e8', waterD: '#6a98bd', tub: '#fbfaf5', skin: '#f2c9a5', hair: '#5a4636',
    cloth: '#e3aab2', clothD: '#c98b95', futon: '#f0e2b0', wood: '#d9b98c', woodD: '#b0835a', gray: '#c9c7bf', grayD: '#7d7b74',
    paper: '#fffdf8', purple: '#8f83bf', night: '#3b4a6b',
  };
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.3;
    const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
    const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
    const bx = x2 - h * 0.7 * Math.cos(a), by = y2 - h * 0.7 * Math.sin(a);
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" style="fill:${c}"/>`;
  };
  // おれせん（さいごだけ やじるし）
  const ray = (pts, c, w = 2.2, dash = '') => {
    const n = pts.length;
    let d = '';
    for (let i = 0; i < n - 1; i++) d += `${i ? 'L' : 'M'}${pts[i][0]} ${pts[i][1]}`;
    return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>${arrow(pts[n - 2][0], pts[n - 2][1], pts[n - 1][0], pts[n - 1][1], c, w)}`;
  };
  // こえの なみ（cx,cy から むき deg に ひろがる こ）
  const waves = (cx, cy, deg, rs, c = C.voice, span = 50, w = 2.2, op = 1) => rs.map((r, i) => {
    const a0 = ((deg - span / 2) * Math.PI) / 180, a1 = ((deg + span / 2) * Math.PI) / 180;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const o = Array.isArray(op) ? op[i] : op;
    return `<path d="M${f1(x0)} ${f1(y0)}A${r} ${r} 0 0 1 ${f1(x1)} ${f1(y1)}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;opacity:${o}"/>`;
  }).join('');
  // タイルの かべ
  const tiles = (x, y, w, h, s = 14) => {
    let d = '';
    for (let i = s; i < w; i += s) d += `M${x + i} ${y}v${h}`;
    for (let j = s; j < h; j += s) d += `M${x} ${y + j}h${w}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${C.tile}"/><path d="${d}" style="fill:none;stroke:${C.tileL};stroke-width:0.8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:none;stroke:${C.grayD};stroke-width:1.2"/>`;
  };
  // こどもの あたま（よこがお、みぎむき）。open: くちを あける
  const head = (x, y, s = 1, open = true, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
    <circle cx="0" cy="0" r="13" style="fill:${C.skin}"/>
    <path d="M-13 -1Q-14 -15 0 -15Q12 -15 13 -6Q4 -10 -2 -6Q-6 -2 -13 -1Z" style="fill:${C.hair}"/>
    <path d="M-12 -4Q-22 0 -18 10Q-14 4 -11 2Z" style="fill:${C.hair}"/>
    <circle cx="6" cy="-2" r="1.6" style="fill:${C.ink}"/>
    ${open ? `<ellipse cx="9" cy="6" rx="2.8" ry="3.4" style="fill:${C.red}"/>` : `<path d="M6 6q3 2 6 0" style="fill:none;stroke:${C.ink};stroke-width:1.3;stroke-linecap:round"/>`}
    <circle class="ln thin" cx="0" cy="0" r="13"/></g>`;
  // からだ（たって いる。あたまの まんなか x,y）
  const body = (x, y, s = 1, fill = C.cloth) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 14h20l4 30h-28Z" style="fill:${fill}"/><path class="ln thin" d="M-10 14h20l4 30h-28Z"/><path class="ln" d="M-6 44v16M6 44v16"/></g>`;
  const note = (x, y, s = 1, c = C.voice) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="4.5" ry="3.4" transform="rotate(-20)" style="fill:${c}"/><path d="M4 -1V-16l7 3" style="fill:none;stroke:${c};stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"/></g>`;
  // よくそう（うえの ふち y、ひだり x、はば w）
  const tub = (x, y, w, h = 46) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${C.tub}"/><rect x="${x + 6}" y="${y + 10}" width="${w - 12}" height="${h - 16}" rx="6" style="fill:${C.water}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`;
  // ふとん（たたんで つんだ もの）
  const futonStack = (x, y, w = 70) => [0, 1, 2].map(i => `<rect x="${x}" y="${y - (i + 1) * 15}" width="${w - i * 4}" height="14" rx="6" style="fill:${i % 2 ? C.cloth : C.futon}"/><rect class="ln thin" x="${x}" y="${y - (i + 1) * 15}" width="${w - i * 4}" height="14" rx="6"/>`).join('');
  // カーテン（ひだ）
  const curtain = (x, y, w, h) => {
    let d = `M${x} ${y}`;
    const n = Math.round(w / 10);
    for (let i = 0; i < n; i++) d += `q5 ${i % 2 ? 4 : -4} 10 0`;
    let folds = '';
    for (let i = 1; i < n; i++) folds += `M${x + i * 10} ${y + 4}v${h - 8}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${C.cloth}"/><path d="${folds}" style="fill:none;stroke:${C.clothD};stroke-width:1.2"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  };
  const wordBubble = (x, y, w, h, s, cls = 'tx') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${C.paper};stroke:${C.grayD};stroke-width:1.2"/>${T(x, y + 4.5, s, cls)}`;
  // ざぶとん
  const cushion = (x, y, w = 30, h = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${C.purple}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;

  // いちばん うえ：おふろで うたうと、かべで はねかえって ひびく
  F['voice-bath-reverb'] = {
    alt: 'おふろの よくそうで こどもが うたう。オレンジの こえが タイルの かべに あたり、あおい はねかえった こえが こどもへ もどって くる',
    box: '0 0 320 210',
    svg: `${tiles(14, 14, 292, 150)}
      <rect x="14" y="164" width="292" height="30" style="fill:#d3d8dc;stroke:${C.grayD};stroke-width:1.2"/>
      ${tub(40, 122, 150, 58)}
      ${head(112, 112, 1.15)}
      ${note(150, 60, 1)}${note(176, 46, 0.8)}
      ${waves(126, 118, 0, [26, 44, 62], C.voice, 60)}
      ${ray([[200, 96], [300, 72], [210, 40], [140, 86]], C.back, 2)}
      ${ray([[200, 130], [300, 140], [230, 158], [150, 128]], C.back, 2)}
      ${T(238, 30, 'かべで はねかえる', 'tx-s')}
      ${wordBubble(234, 112, 64, 22, 'ワーン')}`,
  };

  F['vb-kid-sing'] = {
    alt: 'よくそうに つかった こどもが くちを あけて うたって いる。おんぷと「ワーン」という もじ',
    box: '0 0 320 190',
    svg: `${tiles(20, 10, 280, 140)}
      ${tub(60, 108, 200, 62)}
      ${head(150, 98, 1.3)}
      ${note(196, 50)}${note(224, 34, 0.8)}${note(248, 58, 0.9)}
      ${waves(166, 104, -10, [26, 40], C.voice, 60)}
      ${wordBubble(242, 92, 70, 24, 'ワーン')}`,
  };

  F['vb-bounce'] = {
    alt: 'こどもの くちから オレンジの こえの なみが みぎへ ひろがり、タイルの かべに あたって、あおい なみに なって もどって くる',
    box: '0 0 320 190',
    svg: `${head(46, 82, 1.2)}${body(46, 82, 1.2)}
      ${waves(60, 88, 0, [24, 46, 68, 90], C.voice, 56)}
      ${tiles(262, 20, 40, 150)}
      ${waves(464, 88, 180, [226, 250], C.back, 16)}
      ${arrow(190, 40, 250, 40, C.voice, 2)}
      ${arrow(250, 140, 190, 140, C.back, 2)}
      ${T(118, 20, 'こえ（くうきの ふるえ）', 'tx-s')}
      ${T(240, 182, 'かべに あたって はねかえる', 'tx-s')}`,
  };

  F['vb-hard-wall'] = {
    alt: 'おふろの なかの、かべ・てんじょう・ゆか・よくそうを ゆびさして「かたくて つるつる」と かいた え',
    box: '0 0 320 210',
    svg: `${tiles(30, 30, 200, 140)}
      <rect x="30" y="170" width="200" height="22" style="fill:#d3d8dc;stroke:${C.grayD};stroke-width:1.2"/>
      <rect x="30" y="16" width="200" height="14" style="fill:#eef0f2;stroke:${C.grayD};stroke-width:1.2"/>
      ${tub(50, 120, 130, 50)}
      ${arrow(262, 26, 214, 24, C.ink, 1.4)}${T(270, 30, 'てんじょう', 'tx-s', 'start')}
      ${arrow(262, 80, 214, 80, C.ink, 1.4)}${T(270, 84, 'かべ', 'tx-s', 'start')}
      ${arrow(262, 136, 182, 140, C.ink, 1.4)}${T(270, 140, 'よくそう', 'tx-s', 'start')}
      ${arrow(262, 184, 214, 184, C.ink, 1.4)}${T(270, 188, 'ゆか', 'tx-s', 'start')}
      ${T(130, 74, 'かたくて', 'tx-b')}${T(130, 96, 'つるつる', 'tx-b')}`,
  };

  // きゅうおんりつ：0 は ぜんぶ はねかえす、1 は ぜんぶ すう
  const panel = (x, label, sub, absorb) => {
    const wall = absorb ? `<rect x="${x + 100}" y="40" width="26" height="110" rx="4" style="fill:${C.green};opacity:0.35"/><rect x="${x + 100}" y="40" width="26" height="110" rx="4" style="fill:none;stroke:${C.green};stroke-width:1.4"/>` : tiles(x + 100, 40, 26, 110, 13);
    const out = absorb
      ? `${arrow(x + 14, 72, x + 112, 100, C.voice, 2.4)}${T(x + 113, 170, 'ぜんぶ すう', 'tx-s')}`
      : `${arrow(x + 14, 72, x + 98, 96, C.voice, 2.4)}${arrow(x + 98, 100, x + 16, 128, C.back, 2.4)}${T(x + 80, 170, 'ぜんぶ はねかえす', 'tx-s')}`;
    return `${wall}${out}${T(x + 70, 26, label, 'tx-b')}${T(x + 70, 190, sub, 'tx-s')}`;
  };
  F['vb-absorb-rate'] = {
    alt: 'きゅうおんりつ 0 の かべは あたった こえを ぜんぶ はねかえし、1 の かべは ぜんぶ すいこむ',
    box: '0 0 320 200',
    svg: `${panel(10, '0', '', false)}${panel(170, '1', '', true)}
      <path d="M160 30v150" style="stroke:${C.gray};stroke-width:1;stroke-dasharray:3 4"/>`,
  };

  // きゅうおんりつの くらべ（500ヘルツ）
  F['vb-absorb-bars'] = {
    alt: '100 の こえの うち すいこむ かず。コンクリートは 2、カーペットは 20、カーテンは 50。のこりは はねかえる',
    box: '0 0 320 200',
    svg: (() => {
      const rows = [['コンクリート', 2, 'tiles'], ['カーペット', 20], ['カーテン', 50]];
      const x0 = 110, W = 180;
      let s = `${T(160, 22, '100の こえの うち すいこむ かず', 'tx')}`;
      rows.forEach(([name, v], i) => {
        const y = 46 + i * 46;
        s += `${T(x0 - 8, y + 17, name, 'tx', 'end')}
          <rect x="${x0}" y="${y}" width="${W}" height="24" rx="4" style="fill:${C.back};opacity:0.35"/>
          <rect x="${x0}" y="${y}" width="${Math.max(3, (W * v) / 100)}" height="24" rx="3" style="fill:${C.green}"/>
          <rect x="${x0}" y="${y}" width="${W}" height="24" rx="4" style="fill:none;stroke:${C.grayD};stroke-width:1"/>
          ${T(x0 + Math.max(3, (W * v) / 100) + 6, y + 17, String(v), 'tx', 'start')}`;
      });
      s += `<rect x="70" y="184" width="12" height="10" rx="2" style="fill:${C.green}"/>${T(88, 193, 'すう', 'tx-s', 'start')}
        <rect x="160" y="184" width="12" height="10" rx="2" style="fill:${C.back};opacity:0.35"/>${T(178, 193, 'はねかえる', 'tx-s', 'start')}`;
      return s;
    })(),
  };

  F['vb-soft-room'] = {
    alt: 'ふとんと カーテンの ある へやで こどもが こえを だすと、こえの なみが ぬのに すいこまれて ちいさく なる',
    box: '0 0 320 200',
    svg: `<rect x="14" y="14" width="292" height="160" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      <rect x="14" y="174" width="292" height="16" style="fill:${C.wood};stroke:${C.woodD};stroke-width:1.2"/>
      ${curtain(228, 22, 70, 120)}
      ${futonStack(150, 174, 76)}
      ${head(56, 96, 1.1)}${body(56, 96, 1.1, C.back)}
      ${waves(70, 102, -20, [24, 42, 60], C.voice, 56, 2.2, [1, 0.7, 0.45])}
      ${waves(70, 102, 25, [40, 60], C.voice, 40, 2.2, [0.7, 0.45])}
      ${T(263, 160, 'ぬのが すう', 'tx-s')}
      ${T(118, 40, 'ひびきが みじかい', 'tx')}`,
  };

  // 0.1びょうまでに もどった おとは まざる
  F['vb-mix'] = {
    alt: 'じかんの じく。もとの こえの すぐあとに、はねかえった こえが 0.1びょうより はやく つぎつぎ もどり、ひとつの ながい おとに きこえる',
    box: '0 0 320 200',
    svg: (() => {
      const x0 = 30, sc = 1300; // 1びょう = 1300px → 0.1びょう = 130px
      let s = `<path d="M${x0} 150H300" style="stroke:${C.ink};stroke-width:1.6"/>${arrow(290, 150, 304, 150, C.ink, 1.6)}
        ${T(x0, 168, '0', 'tx-s')}${T(x0 + 0.1 * sc, 168, '0.1びょう', 'tx-s')}${T(x0 + 0.2 * sc, 168, '0.2', 'tx-s')}
        <path d="M${x0 + 0.1 * sc} 40V150" style="stroke:${C.red};stroke-width:1.4;stroke-dasharray:4 3"/>
        ${T(x0 + 0.1 * sc + 4, 34, 'のうが おぼえて いる', 'tx-s', 'start')}
        <rect x="${x0}" y="110" width="${0.02 * sc}" height="34" rx="3" style="fill:${C.voice}"/>
        ${T(x0 + 13, 104, 'こえ', 'tx-s')}`;
      [0.012, 0.024, 0.037, 0.05, 0.063, 0.076].forEach((t, i) => {
        const h = 26 - i * 3.4;
        s += `<rect x="${f1(x0 + t * sc)}" y="${f1(144 - h)}" width="${0.02 * sc}" height="${f1(h)}" rx="3" style="fill:${C.back};opacity:${f1(0.85 - i * 0.08)}"/>`;
      });
      s += `<path d="M${x0} 90V84H${x0 + 124}V90" style="fill:none;stroke:${C.ink};stroke-width:1.4"/>
        ${T(x0 + 64, 76, 'ひとつの ながい おとに', 'tx-s')}
        ${T(x0 + 70, 194, 'はねかえった こえ（あお）', 'tx-s')}`;
      return s;
    })(),
  };

  F['vb-17m'] = {
    alt: 'うえは ながさ 17メートルの へや。かべまで いって かえる 34メートルに 0.1びょう かかる。したは おふろで、かべが ずっと ちかいので すぐ もどる',
    box: '0 0 320 210',
    svg: `${T(160, 18, 'へやの ながさ 17メートル', 'tx')}
      <rect x="20" y="28" width="280" height="64" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${head(40, 60, 0.8)}
      ${arrow(54, 52, 294, 52, C.voice, 2)}
      ${arrow(294, 70, 54, 70, C.back, 2)}
      ${T(170, 110, 'いって かえって 34メートル ＝ 0.1びょう', 'tx-s')}
      ${T(160, 140, 'おふろの かべは ずっと ちかい', 'tx')}
      ${tiles(20, 150, 70, 50, 10)}
      ${head(36, 178, 0.7)}
      ${arrow(48, 172, 86, 172, C.voice, 1.8)}${arrow(86, 184, 48, 184, C.back, 1.8)}
      ${T(200, 182, '→ すぐ もどって まざる', 'tx-s')}`,
  };

  F['vb-echo'] = {
    alt: 'ひだりの おかの うえで こどもが「ヤッホー」と さけび、とおくの がけで はねかえって、おくれて べつの「ヤッホー」が かえって くる',
    box: '0 0 320 200',
    svg: `<path d="M0 170Q40 120 90 132L90 200H0Z" style="fill:#cfe3c4"/>
      <path d="M232 200L252 70L274 40L300 52L320 30V200Z" style="fill:#c7b9a6;stroke:${C.woodD};stroke-width:1.2"/>
      ${head(50, 102, 1)}${body(50, 102, 1, C.back)}
      ${wordBubble(104, 64, 74, 22, 'ヤッホー')}
      ${arrow(70, 94, 238, 94, C.voice, 2)}
      ${arrow(238, 116, 70, 116, C.back, 2)}
      ${wordBubble(160, 148, 92, 22, '…ヤッホー', 'tx')}
      ${T(160, 186, 'とおいので おくれて べつの おとに', 'tx-s')}`,
  };

  // はねかえりが かさなって のびる
  F['vb-overlap'] = {
    alt: 'おとの おおきさの グラフ。あたらしい こえの やまが、きえかけの こえの すそに かさなって、こえが ながく のびる',
    box: '0 0 320 200',
    svg: (() => {
      const base = 160, x0 = 24;
      const bump = (x, w, h, c, op) => {
        const pts = [];
        for (let i = 0; i <= 40; i++) {
          const t = i / 40, xx = x + t * w;
          const y = t < 0.12 ? base - h * (t / 0.12) : base - h * Math.exp(-(t - 0.12) * 4.2);
          pts.push(`${f1(xx)} ${f1(y)}`);
        }
        return `<path d="M${x} ${base}L${pts.join('L')}L${x + w} ${base}Z" style="fill:${c};opacity:${op};stroke:${c};stroke-width:1"/>`;
      };
      return `<path d="M${x0} ${base}H300" style="stroke:${C.ink};stroke-width:1.6"/>${arrow(290, base, 304, base, C.ink, 1.6)}
        ${T(296, base + 18, 'じかん', 'tx-s', 'end')}
        ${bump(x0, 200, 100, C.back, 0.35)}${bump(x0 + 46, 200, 92, C.back, 0.35)}${bump(x0 + 92, 180, 96, C.back, 0.35)}
        ${bump(x0, 60, 100, C.voice, 0.9)}${bump(x0 + 46, 60, 92, C.voice, 0.9)}${bump(x0 + 92, 60, 96, C.voice, 0.9)}
        ${T(60, 44, 'あたらしい こえ', 'tx-s')}${arrow(60, 50, 50, 64, C.ink, 1.2)}
        ${T(236, 100, 'きえかけの こえ', 'tx-s')}${arrow(236, 106, 220, 132, C.ink, 1.2)}
        ${T(160, 190, 'かさなって ながく ひびく', 'tx')}`;
    })(),
  };

  F['vb-rt'] = {
    alt: 'おとの おおきさが、おとを とめてから まっすぐ さがって いく グラフ。60デシベル さがるまでの じかんが ざんきょうじかん',
    box: '0 0 320 200',
    svg: `<path d="M50 24V160H300" style="fill:none;stroke:${C.ink};stroke-width:1.6"/>
      ${T(44, 36, 'おおきい', 'tx-s', 'end')}${T(44, 160, 'ちいさい', 'tx-s', 'end')}
      <path d="M50 40H90L250 148" style="fill:none;stroke:${C.voice};stroke-width:3;stroke-linejoin:round"/>
      <path d="M90 32V160M250 32V160" style="stroke:${C.grayD};stroke-width:1;stroke-dasharray:3 3"/>
      <path d="M258 40V148" style="stroke:${C.red};stroke-width:1.6"/>${arrow(258, 60, 258, 146, C.red, 1.6)}
      ${T(264, 92, '60', 'tx', 'start')}${T(264, 108, 'デシベル', 'tx-s', 'start')}
      ${T(90, 22, 'おとを とめる', 'tx-s')}
      ${arrow(96, 176, 244, 176, C.ink, 1.4)}${arrow(244, 176, 96, 176, C.ink, 1.4)}
      ${T(170, 194, 'ざんきょうじかん', 'tx')}
      ${T(190, 126, 'エネルギーは', 'tx-s', 'end')}${T(190, 140, '100まんぶんの1に', 'tx-s', 'end')}`,
  };

  F['vb-formula'] = {
    alt: 'へやが おおきいほど ひびきは ながく、すう ものが おおいほど ひびきは みじかい',
    box: '0 0 320 200',
    svg: `<rect x="20" y="30" width="60" height="44" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${arrow(88, 52, 108, 52, C.ink, 1.6)}
      <rect x="116" y="18" width="100" height="68" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${T(268, 48, 'へやが おおきい', 'tx-s')}${T(268, 68, '→ ながく', 'tx')}
      <rect x="20" y="112" width="80" height="60" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${cushion(30, 156, 26)}
      ${arrow(108, 142, 128, 142, C.ink, 1.6)}
      <rect x="136" y="112" width="80" height="60" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${cushion(142, 156, 32)}${cushion(178, 156, 32)}${cushion(142, 144, 32)}${cushion(178, 144, 32)}${curtain(188, 116, 24, 26)}
      ${T(268, 136, 'すう ものが おおい', 'tx-s')}${T(268, 156, '→ みじかく', 'tx')}`,
  };

  F['vb-good'] = {
    alt: 'ちょうど いい ひびきの ながさ。はなしを きく へやは 1びょう いか、おんがくは 1から 2びょう くらい',
    box: '0 0 320 170',
    svg: (() => {
      const x0 = 110, sc = 80; // 1びょう = 80px
      let s = `<path d="M${x0} 120H${x0 + 2.4 * sc}" style="stroke:${C.ink};stroke-width:1.4"/>`;
      [0, 1, 2].forEach(v => { s += `<path d="M${x0 + v * sc} 116v8" style="stroke:${C.ink};stroke-width:1.4"/>${T(x0 + v * sc, 140, String(v), 'tx-s')}`; });
      s += `${T(x0 + 1.2 * sc, 160, 'びょう', 'tx-s')}
        ${T(x0 - 8, 52, 'はなしを きく', 'tx', 'end')}
        <rect x="${x0}" y="38" width="${sc}" height="20" rx="4" style="fill:${C.back}"/>${T(x0 + sc + 6, 53, 'いか', 'tx-s', 'start')}
        ${T(x0 - 8, 94, 'おんがく', 'tx', 'end')}
        <rect x="${x0 + sc}" y="80" width="${sc}" height="20" rx="4" style="fill:${C.voice}"/>`;
      return s;
    })(),
  };

  F['vb-fogg'] = {
    alt: '1895ねんに できた はんえんの こうぎしつ。せんせいの ことばが ひびいて、きいて いる ひとには「？」に きこえる。からっぽで 5.62びょう ひびいた',
    box: '0 0 320 210',
    svg: `${T(160, 18, '1895ねん ハーバードだいがくの こうぎしつ', 'tx-s')}
      <path d="M30 170A130 130 0 0 1 290 170Z" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1.2"/>
      ${[64, 88, 112].map(r => `<path d="M${160 - r} 170A${r} ${r} 0 0 1 ${160 + r} 170" style="fill:none;stroke:${C.wood};stroke-width:6"/>`).join('')}
      ${head(160, 150, 0.8, true, 1)}
      ${waves(160, 150, -90, [30, 50, 70, 90], C.voice, 120, 1.8, [0.9, 0.7, 0.55, 0.4])}
      ${wordBubble(80, 82, 44, 22, '？？')}${wordBubble(240, 82, 44, 22, '？？')}
      ${T(160, 196, 'からっぽで 5.62びょう ひびいた', 'tx')}`,
  };

  F['vb-sabine'] = {
    alt: 'よなかの こうぎしつ。オルガンの パイプで おとを ならして とめ、きこえなく なるまでの じかんを はかる。となりの げきじょうから ざぶとんを はこびこむ',
    box: '0 0 320 210',
    svg: `<rect x="10" y="10" width="300" height="190" rx="8" style="fill:#e9ecf2"/>
      <circle cx="282" cy="36" r="14" style="fill:${C.yellow}"/><circle cx="288" cy="31" r="12" style="fill:#e9ecf2"/>
      ${T(60, 34, 'まよなか', 'tx')}
      <rect x="40" y="70" width="16" height="80" rx="3" style="fill:${C.gray};stroke:${C.grayD};stroke-width:1.2"/>
      <path d="M40 92h16" style="stroke:${C.grayD};stroke-width:2"/>
      <rect x="30" y="150" width="36" height="20" rx="3" style="fill:${C.woodD}"/>
      ${waves(56, 86, 0, [16, 28], C.voice, 50, 1.8)}
      ${T(60, 62, 'オルガンの パイプ', 'tx-s')}
      ${head(134, 100, 1)}${body(134, 100, 1, C.night)}
      <circle cx="160" cy="132" r="12" style="fill:${C.paper};stroke:${C.ink};stroke-width:1.4"/><path d="M160 132v-8M160 132l6 3" style="stroke:${C.ink};stroke-width:1.4;stroke-linecap:round"/>
      ${T(140, 188, 'きこえなく なるまで はかる', 'tx-s')}
      ${cushion(222, 150, 50)}${cushion(222, 138, 50)}${cushion(222, 126, 50)}${cushion(222, 114, 50)}
      ${T(247, 104, 'ざぶとんを はこぶ', 'tx-s')}`,
  };

  F['vb-cushions'] = {
    alt: 'ざぶとんが ないとき 5.62びょう、8.2メートル ならべると 5.33びょう、ぜんぶの せきに おくと 2.03びょう。ざぶとんが ふえるほど ひびきは みじかい',
    box: '0 0 320 200',
    svg: (() => {
      const rows = [['なし', 5.62], ['8.2メートル', 5.33], ['ぜんぶの せき', 2.03]];
      const x0 = 118, sc = 30;
      let s = `${T(160, 22, 'ざぶとんと ひびきの ながさ', 'tx')}`;
      rows.forEach(([n, v], i) => {
        const y = 42 + i * 44;
        s += `${T(x0 - 8, y + 18, n, 'tx', 'end')}<rect x="${x0}" y="${y}" width="${f1(v * sc)}" height="26" rx="4" style="fill:${i ? C.purple : C.voice};opacity:${i ? 0.85 : 1}"/>${T(f1(x0 + v * sc + 6), y + 18, `${v}びょう`, 'tx-s', 'start')}`;
      });
      s += `${cushion(30, 184, 24, 8)}${T(62, 192, 'ざぶとんが ふえると みじかく', 'tx-s', 'start')}`;
      return s;
    })(),
  };

  F['vb-window'] = {
    alt: 'ひらいた まどから でて いった おとは もどって こないので、ぜんぶ すうのと おなじ。ざぶとんは おなじ ひろさの まどの 0.8ばい すう',
    box: '0 0 320 200',
    svg: `<rect x="30" y="40" width="100" height="100" style="fill:#dfeef3;stroke:${C.woodD};stroke-width:4"/>
      <path d="M30 40l-18 14v100l18-14" style="fill:${C.wood};stroke:${C.woodD};stroke-width:1.4"/>
      ${arrow(150, 80, 70, 80, C.voice, 2.2)}
      ${arrow(70, 108, 20, 108, C.voice, 2.2)}
      ${T(80, 26, 'ひらいた まど', 'tx')}
      ${T(80, 164, 'もどって こない', 'tx-s')}${T(80, 184, '＝ ぜんぶ すう（1）', 'tx')}
      <rect x="192" y="60" width="100" height="60" rx="10" style="fill:${C.purple}"/><rect class="ln thin" x="192" y="60" width="100" height="60" rx="10"/>
      ${T(242, 46, 'ざぶとん', 'tx')}
      ${T(242, 164, 'まどの 0.8ばい', 'tx-s')}${T(242, 184, 'すう', 'tx')}`,
  };

  F['vb-hall'] = {
    alt: 'ボストンの シンフォニーホールの そとがわ。1900ねんに できた、セービンの アドバイスで たてた さいしょの ホール',
    box: '0 0 320 200',
    svg: `<rect x="50" y="60" width="220" height="100" style="fill:#d9a88a;stroke:${C.woodD};stroke-width:1.4"/>
      <path d="M40 60L160 26L280 60Z" style="fill:#e6c3ad;stroke:${C.woodD};stroke-width:1.4"/>
      ${[80, 120, 160, 200, 240].map(x => `<rect x="${x - 7}" y="72" width="14" height="40" rx="7" style="fill:${C.paper};stroke:${C.woodD};stroke-width:1"/>`).join('')}
      ${[100, 160, 220].map(x => `<rect x="${x - 12}" y="122" width="24" height="38" rx="2" style="fill:${C.woodD}"/>`).join('')}
      <rect x="30" y="160" width="260" height="8" style="fill:${C.gray}"/>
      ${note(272, 40, 0.9)}${note(292, 54, 0.7)}
      ${T(160, 186, 'シンフォニーホール（1900ねん）', 'tx')}`,
  };

  F['vb-history'] = {
    alt: 'ねんぴょう。1895ねん こうぎしつが ひびきすぎる、1898ねん ひびきの しきを みつける、1900ねん シンフォニーホールが できる',
    box: '0 0 320 210',
    svg: (() => {
      const items = [
        [1895, 'こうぎしつが', 'ひびきすぎる', C.red],
        [1898, 'はかって', 'しきを みつける', C.purple],
        [1900, 'シンフォニー', 'ホールが できる', C.green],
      ];
      let s = `<path d="M30 70H296" style="stroke:${C.ink};stroke-width:2"/>${arrow(286, 70, 304, 70, C.ink, 2)}`;
      items.forEach(([y, a, b, c], i) => {
        const x = 60 + i * 100;
        s += `<circle cx="${x}" cy="70" r="9" style="fill:${c}"/>${T(x, 44, `${y}ねん`, 'tx')}
          <rect x="${x - 46}" y="96" width="92" height="64" rx="8" style="fill:${C.paper};stroke:${c};stroke-width:1.6"/>
          ${T(x, 122, a, 'tx-s')}${T(x, 142, b, 'tx-s')}`;
      });
      s += `${T(160, 192, 'まえに こまって いた こと → いまの ホールへ', 'tx-s')}`;
      return s;
    })(),
  };

  F['vb-look'] = {
    alt: 'ひだりは おゆを ためて いない おふろで てを パンと たたくと ワーンと のこる。みぎは ふとんと カーテンの へやで パンと すぐ きえる。おふろは すべるので はしらない',
    box: '0 0 320 220',
    svg: `${tiles(8, 30, 146, 120, 12)}
      <rect x="8" y="150" width="146" height="14" style="fill:#d3d8dc;stroke:${C.grayD};stroke-width:1"/>
      ${head(50, 84, 0.9)}${body(50, 84, 0.9, C.back)}
      <ellipse cx="72" cy="100" rx="6" ry="4" style="fill:${C.skin};stroke:${C.ink};stroke-width:1"/>
      ${waves(76, 98, 0, [14, 26, 38, 50], C.voice, 60, 1.8, [1, 0.85, 0.7, 0.55])}
      ${T(80, 22, 'おふろ', 'tx')}${T(120, 64, 'ワーン', 'tx-s')}
      <rect x="166" y="30" width="146" height="120" style="fill:#f6efe2;stroke:${C.grayD};stroke-width:1"/>
      <rect x="166" y="150" width="146" height="14" style="fill:${C.wood};stroke:${C.woodD};stroke-width:1"/>
      ${curtain(268, 36, 40, 80)}${futonStack(224, 150, 50)}
      ${head(196, 84, 0.9)}${body(196, 84, 0.9, C.back)}
      <ellipse cx="218" cy="100" rx="6" ry="4" style="fill:${C.skin};stroke:${C.ink};stroke-width:1"/>
      ${waves(222, 98, 0, [14], C.voice, 60, 1.8)}
      ${T(240, 22, 'ふとんの へや', 'tx')}${T(246, 70, 'パン', 'tx-s')}
      ${T(160, 186, 'どっちが ながく のこる？', 'tx')}
      ${T(160, 208, 'おふろは すべるので はしらない・おとなと いっしょ', 'tx-s')}`,
  };
})();
