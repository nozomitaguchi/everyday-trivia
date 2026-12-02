// バナナ（3）: みどりの まま うみを わたる（trivia/banana-green-import.md）。きまり → がいちゅう → カラーチャート → ふね 13〜14ど → むろ → シュガースポット → れいぞうこ → かず。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const B = window.AHA_BANANA || {};
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = B.C || { peel: '#e9c84a', peelD: '#b8952e', stemD: '#4f8a63', leafL: '#9cc9a6', corm: '#b0835a', cormD: '#7d5a3a', paper: '#faf6ec', sky: '#eef5f7' };
  const none = () => '';
  const fruit = B.fruit || none, eye = B.eye || none, arrow = B.arrow || none, cross = B.cross || none;
  const panel = B.panel || ((x, y, w, h, fill, o = 0.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/>`);
  const f1 = n => (+n).toFixed(1);
  // いろの だんかい（0..6）の バナナ。いろを じぶんで ぬる
  const STAGE = ['#6f9f4a', '#8fbb5a', '#b9cc5c', '#d8cf55', '#e5c94a', '#ecc94a', '#ecc94a'];
  const shaped = (x, y, len, rot, k) => {
    const w = len * 0.22, col = STAGE[k];
    const d = `M0 0Q${f1(len * 0.5)} ${f1(w * 1.6)} ${f1(len)} ${f1(-w * 0.2)}Q${f1(len * 0.5)} ${f1(w * 0.4)} 0 ${f1(-w * 0.9)}Z`;
    let s = `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="${d}" style="fill:${col};stroke:#7d6a2e;stroke-width:1.4;stroke-linejoin:round"/>`;
    if (k === 4) s += `<path d="M${f1(len * 0.82)} ${f1(-w * 0.1)}L${f1(len)} ${f1(-w * 0.2)}L${f1(len * 0.86)} ${f1(w * 0.45)}Z" style="fill:#7fae55"/>`;
    if (k === 6) [[0.3, 0.2], [0.45, 0.5], [0.6, 0.25], [0.7, 0.45], [0.38, 0.65]].forEach(([a, b]) => { s += `<circle cx="${f1(len * a)}" cy="${f1(w * b - w * 0.1)}" r="1.6" style="fill:#5a4128"/>`; });
    s += `<path d="M${f1(-len * 0.08)} ${f1(-w * 0.45)}l${f1(len * 0.1)} 0" style="stroke:${C.cormD};stroke-width:3;stroke-linecap:round"/></g>`;
    return s;
  };
  const fly = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="5" style="fill:#c9a24a;stroke:#5b5a52;stroke-width:1"/><circle cx="-9" cy="-1" r="4" style="fill:#c9634e"/><ellipse cx="2" cy="-7" rx="8" ry="4" transform="rotate(-20 2 -7)" style="fill:#e8f1f4;stroke:#9fb4be;stroke-width:1"/><ellipse cx="6" cy="-5" rx="7" ry="3.5" transform="rotate(15 6 -5)" style="fill:#e8f1f4;stroke:#9fb4be;stroke-width:1"/></g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0h140l-18 26h-104z" style="fill:#6a98bd;stroke:#4b6f8c;stroke-width:1.4"/><rect x="-50" y="-24" width="70" height="24" rx="2" style="fill:#f4f7f8;stroke:#9fb4be;stroke-width:1.2"/><rect x="28" y="-40" width="26" height="40" rx="2" style="fill:#f4f7f8;stroke:#9fb4be;stroke-width:1.2"/><rect x="34" y="-34" width="14" height="8" style="fill:#cde2e8"/></g>`;
  const wave = (y, x0 = 6, x1 = 314) => `<path d="M${x0} ${y}${Array.from({ length: Math.ceil((x1 - x0) / 20) }, () => 'q5 -5 10 0t10 0').join('')}" style="fill:none;stroke:#6a98bd;stroke-width:2"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="30" style="fill:#cde2e8" opacity="0.6"/>`;
  const thermo = (x, y, h, frac, c = '#6a98bd') => `<rect x="${x - 5}" y="${y}" width="10" height="${h}" rx="5" style="fill:#fff;stroke:#5b5a52;stroke-width:1.2"/><circle cx="${x}" cy="${y + h + 6}" r="9" style="fill:${c};stroke:#5b5a52;stroke-width:1.2"/><rect x="${x - 2.5}" y="${f1(y + h * (1 - frac))}" width="5" height="${f1(h * frac + 4)}" style="fill:${c}"/>`;
  const room = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#f4f7f8;stroke:#7d8a90;stroke-width:1.6"/><rect x="${x + w - 26}" y="${y + h - 50}" width="20" height="46" rx="2" style="fill:#dfe6e9;stroke:#7d8a90;stroke-width:1.2"/>`;
  const box = (x, y, w = 40, h = 24) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" style="fill:#d9b98c;stroke:#9a7b52;stroke-width:1.2"/><path d="M${x} ${y + 7}H${x + w}" style="stroke:#9a7b52;stroke-width:1"/>`;

  F['banana-green-import'] = {
    alt: 'みどりの バナナが ふねで うみを わたって くる。にっぽんに ついてから、むろで きいろく なる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.7)}
      ${wave(130)}
      ${ship(110, 120, 0.9)}
      ${shaped(80, 84, 34, -10, 0)}${shaped(96, 88, 34, -10, 0)}
      ${arrow(180, 100, 220, 100, '#5b5a52', 2.6)}
      ${room(226, 50, 80, 74)}${shaped(240, 96, 40, -10, 5)}
      ${T(110, 178, 'みどりの まま ふねで', 'tx-s')}${T(266, 178, 'むろで きいろく', 'tx-s')}`,
  };

  F['bng-law'] = {
    alt: 'しょくぶつぼうえきほう しこうきそく べっぴょう 2。「ばしよう ぞく しょくぶつ（せいじゅく して いない バナナの なまの かじつを のぞく）」。きいろい バナナは だめ、みどりの バナナは よい',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      <rect x="20" y="14" width="280" height="62" rx="4" style="fill:#fff;stroke:#9b9a92;stroke-width:1.2"/>
      ${T(160, 36, 'ばしようぞく しょくぶつ', 'tx')}${T(160, 60, '（じゅくして いない バナナは のぞく）', 'tx-s')}
      ${shaped(40, 128, 80, -6, 6)}${cross(80, 122, 26)}
      ${T(80, 176, 'きいろい バナナ', 'tx-s')}${T(80, 192, 'いれては だめ', 'tx-s')}
      ${shaped(200, 128, 80, -6, 0)}<circle cx="240" cy="122" r="26" style="fill:none;stroke:#2e8a63;stroke-width:3"/>
      ${T(240, 176, 'みどりの バナナ', 'tx-s')}${T(240, 192, 'いれて よい', 'tx-s')}`,
  };

  F['bng-pests-table'] = {
    alt: 'バナナに かんけいする 3つの ミバエ。ミカンコミバエ しゅぐんは フィリピン など、チチュウカイミバエは エクアドル など、クインスランドミバエは オーストラリア など',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${[['ミカンコミバエ', 'フィリピン など'], ['チチュウカイミバエ', 'エクアドル など'], ['クインスランドミバエ', 'オーストラリア など']].map(([a, b], i) => `${fly(36, 40 + i * 56, 1.2)}${T(62, 38 + i * 56, a, 'tx', 'start')}${T(62, 56 + i * 56, b, 'tx-s', 'start')}`).join('')}
      ${T(160, 192, 'くだものに つく ハエを いれない', 'tx-s')}`,
  };

  F['bng-faq'] = {
    alt: 'じゅくした バナナとは。かわが きいろい もの。かわが みどりでも、なかが きいろく やわらかい もの。ただし 1ふさに 1から 2ほん きいろくても、なかが かたければ のぞく',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.paper, 0.9)}
      ${shaped(20, 50, 80, 0, 5)}${T(60, 92, 'かわが きいろ', 'tx-s')}
      <g transform="translate(120 50)"><path d="M0 0Q40 28 80 -3Q40 6 0 -16Z" style="fill:#6f9f4a;stroke:#7d6a2e;stroke-width:1.4"/><path d="M20 -2Q40 12 64 0" style="fill:none;stroke:#f2e08a;stroke-width:5;stroke-linecap:round"/></g>
      ${T(160, 92, 'なかが きいろく', 'tx-s')}${T(160, 106, 'やわらかい', 'tx-s')}
      ${T(110, 128, 'どちらも「じゅくした バナナ」', 'tx')}
      <rect x="186" y="16" width="120" height="24" rx="4" style="fill:#f0e2b0"/>${T(246, 33, 'にほんに いれない', 'tx-k')}
      ${[0, 1, 2, 3, 4].map(i => shaped(40 + i * 6, 160 + i * 4, 60, -6, i === 2 ? 5 : 0)).join('')}
      ${T(220, 164, '1〜2ほん きいろくても', 'tx-s')}${T(220, 180, 'なかが かたければ', 'tx-s')}${T(220, 196, 'じゅくして いない', 'tx-s')}`,
  };

  F['bng-colorchart'] = {
    alt: 'カラーチャートの 7つの なまえ。オールグリーン、ライトグリーン、ハーフグリーン、ハーフイエロー、グリーンチップ、フルイエロー、スター。ハーフイエローより きいろい ものが きいろに ちゃくしょく した バナナ',
    box: '0 0 320 260',
    svg: `${panel(4, 4, 312, 252, C.paper, 0.9)}
      ${['オールグリーン', 'ライトグリーン', 'ハーフグリーン', 'ハーフイエロー', 'グリーンチップ', 'フルイエロー', 'スター'].map((n, i) => `${shaped(20, 30 + i * 32, 70, -4, i)}${T(110, 34 + i * 32, n, 'tx', 'start')}`).join('')}
      <path d="M250 112V236" style="stroke:#c9634e;stroke-width:3"/><path d="M244 112H256" style="stroke:#c9634e;stroke-width:3"/>
      ${T(266, 160, 'ここから', 'tx-s', 'start')}${T(266, 176, 'きいろ', 'tx-s', 'start')}`,
  };

  F['bng-ship'] = {
    alt: 'フィリピンの のうえんから れいぞうせんに つんだ バナナは、やく 5かで にっぽんに つく',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.sky, 0.7)}
      ${wave(118)}
      <path d="M10 118q20 -40 50 -40q16 0 30 40z" style="fill:#7fb48f"/>${T(46, 150, 'フィリピン', 'tx-s')}
      <path d="M250 118q20 -50 60 -50v50z" style="fill:#e3aab2"/>${T(282, 150, 'にっぽん', 'tx-s')}
      ${ship(160, 108, 0.7)}${arrow(200, 80, 240, 80, '#5b5a52', 2.4)}
      ${T(160, 40, 'やく 5か', 'tx-b')}`,
  };

  F['bng-ship-temp'] = {
    alt: 'ふねの なかは 13から 14ど。たかすぎると はやく じゅくし、ひくすぎると くろい てんなどの いたみが でる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${thermo(160, 30, 90, 0.5, '#6a98bd')}${T(160, 156, '13〜14ど', 'tx-b')}
      ${shaped(30, 70, 70, -6, 6)}${T(66, 112, 'たかすぎ', 'tx-s')}${T(66, 128, 'はやく じゅくす', 'tx-s')}
      <g>${shaped(220, 70, 70, -6, 0)}${[0, 1, 2, 3].map(i => `<circle cx="${240 + i * 10}" cy="${70 + (i % 2) * 4}" r="3" style="fill:#5a4128"/>`).join('')}</g>${T(256, 112, 'ひくすぎ', 'tx-s')}${T(256, 128, 'いたむ', 'tx-s')}
      ${T(160, 180, 'ちょうど いい ひんやり', 'tx-s')}`,
  };

  F['bng-chill'] = {
    alt: 'ていおん しょうがい。バナナは 10ど いかに おかれると かわが ちゃいろく なる。いたまない さいていの おんどは 11.7から 14.3ど',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <path d="M40 30V160" style="stroke:#5b5a52;stroke-width:1.4"/>
      ${[[0, 160], [5, 127], [10, 95], [15, 62], [20, 30]].map(([t, y]) => `<path d="M36 ${y}H44" style="stroke:#5b5a52"/>${T(32, y + 4, t + 'ど', 'tx-s', 'end')}`).join('')}
      <rect x="46" y="${f1(160 - 14.3 * 6.5)}" width="40" height="${f1((14.3 - 11.7) * 6.5)}" style="fill:#e09d62"/>
      ${T(92, f1(160 - 13 * 6.5 + 4), 'ここより さむいと いたむ', 'tx-s', 'start')}
      <rect x="46" y="95" width="40" height="65" style="fill:#6a98bd;opacity:0.5"/>
      ${T(92, 130, '10ど いか', 'tx-s', 'start')}
      <g transform="translate(200 112)"><path d="M0 0Q35 25 70 -3Q35 6 0 -14Z" style="fill:#8a6a3a;stroke:#5a4128;stroke-width:1.4"/></g>
      ${T(236, 156, 'かわが ちゃいろに', 'tx-s')}`,
  };

  F['bng-chain'] = {
    alt: 'みなとに ついた バナナは、ついじゅく かこうの かいしゃの「むろ」で じゅくし、たべごろに なって から おみせへ',
    box: '0 0 320 160',
    svg: `${panel(4, 4, 312, 152, C.paper, 0.9)}
      ${ship(56, 80, 0.5)}${T(56, 120, 'みなと', 'tx-s')}
      ${arrow(96, 74, 120, 74, '#5b5a52')}
      ${room(126, 36, 70, 60)}${box(136, 66)}${T(160, 120, 'むろ', 'tx')}
      ${arrow(204, 74, 228, 74, '#5b5a52')}
      <path d="M238 54h70v42h-70z" style="fill:#f4f7f8;stroke:#7d8a90;stroke-width:1.4"/><path d="M234 54l8 -14h62l8 14z" style="fill:#c9634e"/>${shaped(252, 82, 40, -6, 5)}
      ${T(272, 120, 'おみせ', 'tx-s')}
      ${T(160, 148, 'たべごろに して から とどける', 'tx-s')}`,
  };

  F['bng-room-temp'] = {
    alt: 'むろの おんどは 13から 19ど。おんどが たかいと はやく、ひくいと おそく じゅくす。いつ うるかに あわせて おんどを きめる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      ${room(20, 30, 130, 120)}${thermo(60, 50, 60, 0.85, '#e09d62')}${T(86, 70, '19ど', 'tx', 'start')}
      ${shaped(36, 140, 50, -6, 5)}${T(84, 172, 'はやく きいろに', 'tx-s')}
      ${room(170, 30, 130, 120)}${thermo(210, 50, 60, 0.4, '#6a98bd')}${T(236, 70, '13ど', 'tx', 'start')}
      ${shaped(186, 140, 50, -6, 2)}${T(234, 172, 'ゆっくり', 'tx-s')}`,
  };

  F['bng-humidity'] = {
    alt: 'むろの しつど。じゅくしはじめは 90から 95パーセント、いろが ついてからは 80から 85パーセント',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${36 + (i % 3) * 30} ${40 + Math.floor(i / 3) * 26}q6 10 0 14q-6 -4 0 -14z" style="fill:#6a98bd"/>`).join('')}
      ${shaped(30, 110, 80, -4, 1)}${T(76, 150, 'はじめ 90〜95%', 'tx')}
      ${[0, 1, 2, 3].map(i => `<path d="M${206 + (i % 2) * 40} ${40 + Math.floor(i / 2) * 26}q6 10 0 14q-6 -4 0 -14z" style="fill:#6a98bd"/>`).join('')}
      ${shaped(190, 110, 80, -4, 5)}${T(236, 150, 'いろが ついたら', 'tx-s')}${T(236, 166, '80〜85%', 'tx')}`,
  };

  F['bng-ethylene'] = {
    alt: 'むろに エチレンを 300から 1000ピーピーエム いれて 24じかん とじこめ、その あと くうきを いれかえる。しりょうに よって こさは ちがう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.paper, 0.9)}
      ${room(20, 30, 150, 120)}${box(36, 110)}${box(80, 110)}${box(58, 86)}
      ${[[44, 56], [70, 48], [98, 60], [124, 50], [60, 74], [112, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:#e5b844;opacity:0.75"/>`).join('')}
      ${T(95, 172, 'エチレン 300〜1000ピーピーエム', 'tx-s')}
      ${arrow(180, 90, 210, 90, '#5b5a52')}
      <circle cx="248" cy="80" r="28" style="fill:#fff;stroke:#5b5a52;stroke-width:1.4"/><path d="M248 80V60M248 80L262 88" style="stroke:#5b5a52;stroke-width:2;stroke-linecap:round"/>
      ${T(248, 128, '24じかん とじる', 'tx-s')}
      ${T(248, 150, 'それから かんき', 'tx-s')}
      ${T(160, 192, 'こさは しりょうで ちがう', 'tx-s')}`,
  };

  F['bng-sugarspot'] = {
    alt: 'じゅくすと かわに でて くる ちゃいろい てんを シュガースポットと いう。てんが でた バナナは あまい',
    box: '0 0 320 160',
    svg: `${panel(4, 4, 312, 152, C.paper, 0.9)}
      ${shaped(40, 70, 240, -2, 6)}
      ${[[90, 80], [130, 90], [170, 82], [210, 92], [150, 70], [110, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" style="fill:#5a4128"/>`).join('')}
      <circle cx="150" cy="80" r="34" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${T(160, 140, 'シュガースポット ＝ あまく なった しるし', 'tx-s')}`,
  };

  F['bng-dopamine'] = {
    alt: 'かわの なかの ドーパミンが、ポリフェノール さんか こうそで さんそと むすびつき、ちゃいろい いろに なる。さんそが すくないと てんは できにくい',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.paper, 0.9)}
      <circle cx="50" cy="70" r="20" style="fill:#f0e2b0;stroke:#b8952e;stroke-width:1.4"/>${T(50, 74, 'ド', 'tx')}${T(50, 108, 'ドーパミン', 'tx-s')}
      ${T(100, 62, '＋', 'tx-b')}
      <circle cx="136" cy="70" r="14" style="fill:#cde2e8;stroke:#6a98bd;stroke-width:1.4"/>${T(136, 74, 'さ', 'tx')}${T(136, 108, 'さんそ', 'tx-s')}
      ${arrow(160, 70, 210, 70, '#5b5a52')}${T(186, 54, 'こうそ', 'tx-s')}
      <circle cx="244" cy="70" r="20" style="fill:#7a5a36"/>${T(244, 108, 'ちゃいろ', 'tx-s')}
      <rect x="20" y="130" width="280" height="44" rx="6" style="fill:#eef5f7"/>
      ${T(160, 148, 'さんそを へらした ふくろでは', 'tx-s')}${T(160, 166, 'てんが できにくい', 'tx-s')}`,
  };

  F['bng-fridge'] = {
    alt: 'いえでは 15から 20どくらいの かぜとおしの よい ところに おく。ひくすぎたり ながく おいたり すると かわが くろく なる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.paper, 0.9)}
      <path d="M20 120H150" style="stroke:#b0835a;stroke-width:3"/>${shaped(40, 110, 70, -4, 5)}
      ${thermo(130, 30, 50, 0.65, '#e09d62')}${T(80, 150, '15〜20ど', 'tx')}${T(80, 168, 'かぜとおし よく', 'tx-s')}
      <rect x="190" y="20" width="100" height="120" rx="8" style="fill:#f4f7f8;stroke:#7d8a90;stroke-width:1.6"/><path d="M190 64H290" style="stroke:#7d8a90;stroke-width:1.4"/>
      <g transform="translate(206 104)"><path d="M0 0Q35 22 70 -3Q35 6 0 -14Z" style="fill:#3d3328;stroke:#22201c;stroke-width:1.2"/></g>
      ${T(240, 160, 'ひえすぎると くろく', 'tx-s')}`,
  };

  F['bng-countries'] = {
    alt: '2020ねんの ゆにゅうりょう 106まん8356トン。フィリピン 75.3パーセント、エクアドル 12.7、メキシコ 7.4、グアテマラ 2.0、コスタリカ 0.6、その ほか 2.0',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.paper, 0.9)}
      ${[['フィリピン', 75.3, '#2e8a63'], ['エクアドル', 12.7, '#e5b844'], ['メキシコ', 7.4, '#c9634e'], ['グアテマラ', 2.0, '#6a98bd'], ['コスタリカ', 0.6, '#8f83bf'], ['その ほか', 2.0, '#9b9a92']].map(([n, v, c], i) => `<rect x="96" y="${20 + i * 28}" width="${f1(Math.max(2, v * 2.3))}" height="18" rx="3" style="fill:${c}"/>${T(90, 34 + i * 28, n, 'tx-s', 'end')}${T(f1(102 + Math.max(2, v * 2.3)), 34 + i * 28, v.toFixed(1) + '%', 'tx-s', 'start')}`).join('')}
      ${T(160, 200, '2020ねん 106まん8356トン', 'tx-s')}`,
  };

  F['bng-amount'] = {
    alt: '2025ねんの ゆにゅうりょうは やく 106まんトン。2にん いじょうの いえでは、1けんで 1ねんに やく 18.8キログラムを かう',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${T(160, 40, '2025ねん やく 106まんトン', 'tx-b')}
      <path d="M60 130l40 -36l40 36z" style="fill:#c9634e"/><rect x="70" y="128" width="60" height="30" style="fill:#f0e2b0;stroke:#b0835a;stroke-width:1.2"/>
      ${arrow(150, 120, 180, 120, '#5b5a52')}
      ${Array.from({ length: 6 }, (_, i) => shaped(190 + (i % 3) * 36, 100 + Math.floor(i / 3) * 26, 34, -6, 5)).join('')}
      ${T(250, 160, '1ねんに やく 18.8kg', 'tx-s')}`,
  };

  F['bng-look-color'] = {
    alt: 'みせの バナナの いろを カラーチャートの なまえで いって みる。さきだけ みどりなら グリーンチップ。2つの ふさを ならべて、どちらが さきに たべごろに なるか よそうする',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, C.paper, 0.9)}
      ${[0, 1, 2].map(i => shaped(20 + i * 4, 60 + i * 10, 100, -4, 2)).join('')}${T(76, 130, 'ハーフグリーン？', 'tx-s')}
      ${[0, 1, 2].map(i => shaped(180 + i * 4, 60 + i * 10, 100, -4, 4)).join('')}
      <circle cx="276" cy="64" r="16" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>${T(236, 130, 'グリーンチップ？', 'tx-s')}
      ${eye(160, 30)}${T(160, 160, 'どっちが さきに たべごろ？', 'tx-s')}`,
  };

  F['bng-look-spots'] = {
    alt: 'じょうおんに おいた バナナに くろい てんが いつ でるか よそうして、まいにち おなじ じかんに みる',
    box: '0 0 320 160',
    svg: `${panel(4, 4, 312, 152, C.paper, 0.9)}
      ${[['1にちめ', 4], ['2にちめ', 5], ['3にちめ', 5], ['4にちめ', 6]].map(([d, k], i) => `${shaped(16 + i * 76, 70, 64, -4, k)}${i === 2 ? `<circle cx="${56 + i * 76}" cy="72" r="2" style="fill:#5a4128"/>` : ''}${T(48 + i * 76, 116, d, 'tx-s')}`).join('')}
      ${T(160, 146, 'てんは いつ でる？ よそうしてから みる', 'tx-s')}`,
  };

  F['bng-flies-map'] = {
    alt: 'ミカンコミバエ しゅぐんの ぎょうには フィリピン、チチュウカイミバエの ぎょうには エクアドルなど ちゅうなんべいの くにが はいって いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, C.sky, 0.7)}
      ${fly(40, 34, 1.2)}${T(58, 38, 'チチュウカイミバエ', 'tx-s', 'start')}
      <path d="M50 66q30 -10 50 20q10 40 -10 70q-20 -10 -30 -40q-14 -20 -10 -50z" style="fill:#c9dcae;stroke:#8fae6e;stroke-width:1.2"/>${T(120, 120, 'ちゅうなんべい', 'tx-s', 'start')}
      ${fly(196, 34, 1.2)}${T(214, 38, 'ミカンコミバエ', 'tx-s', 'start')}
      <path d="M220 74q20 -16 40 0q10 30 -10 50q-24 0 -30 -50z" style="fill:#c9dcae;stroke:#8fae6e;stroke-width:1.2"/>${T(244, 146, 'フィリピン', 'tx-s')}
      ${T(160, 180, 'ハエの いる ちいきから', 'tx-s')}`,
  };
})();
