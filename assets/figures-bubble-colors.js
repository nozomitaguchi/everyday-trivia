// シャボンだま: シャボン玉は、どうしてにじ色で、われる前に黒くなるのか（膜のおもてとうらの光の干渉、厚さで色が決まる、上からうすくなる、黒い膜）.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const f1 = v => Math.round(v * 10) / 10;
  const FILM = '#6a98bd';
  const WATER = '#cde2e8';
  const HEAD = '#6a98bd', TAIL = '#e09d62';
  // 干渉の色（うすくなる順）
  const C = { mag: '#c86fae', cyan: '#5fb7c9', blue: '#6a98bd', bg: '#4fa596', yel: '#e5b844', org: '#e09d62', wht: '#f7f3e6', gry: '#a9a8a0', blk: '#33322e', red: '#c9634e', grn: '#2e8a63' };
  const LIGHT = 'fill:none;stroke:#e5b844;stroke-width:3;stroke-linecap:round;marker-end:url(#ah)';
  const RAY = (c, w = 2.4) => `fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)`;

  const mol = (x, y, ang, s = 1) => {
    const a = (ang * Math.PI) / 180, L = 13 * s;
    return `<path d="M${x} ${y}L${f1(x + L * Math.cos(a))} ${f1(y + L * Math.sin(a))}" style="stroke:${TAIL};stroke-width:${2.4 * s};stroke-linecap:round"/><circle cx="${x}" cy="${y}" r="${4 * s}" style="fill:${HEAD}"/>`;
  };
  const kid = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="8" style="fill:#f2c9a5"/><circle class="ln thin" cx="0" cy="-34" r="8"/><path d="M-9 -24h18l3 18h-24Z" style="fill:#e3aab2"/><path class="ln thin" d="M-9 -24h18l3 18h-24Z"/><path class="ln" d="M-5 -6v6M5 -6v6"/></g>`;
  const burst = (x, y, r = 14) => `<g style="stroke:#c9634e;stroke-width:2;stroke-linecap:round">${[0, 45, 90, 135, 180, 225, 270, 315].map(d => { const a = d * Math.PI / 180; return `<path d="M${f1(x + r * 0.5 * Math.cos(a))} ${f1(y + r * 0.5 * Math.sin(a))}L${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}"/>`; }).join('')}</g>`;
  const eye = (x, y, flip = false) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><path d="M-12 0Q0 -10 12 0Q0 10 -12 0Z" style="fill:#fffdf8;stroke:#33322e;stroke-width:1.6"/><circle cx="2" cy="0" r="4" style="fill:#33322e"/></g>`;
  // 波（x0 から長さ len、波長 wl、振幅 amp、位相 ph：0 か 1(ひっくり返り)）
  const wave = (x0, y0, len, wl, amp, color, ph = 0, w = 2.4) => {
    const n = 60, pts = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + (len * i) / n;
      const y = y0 - amp * Math.sin((2 * Math.PI * (x - x0)) / wl + (ph ? Math.PI : 0));
      pts.push(`${f1(x)} ${f1(y)}`);
    }
    return `<path d="M${pts.join('L')}" style="fill:none;stroke:${color};stroke-width:${w};stroke-linecap:round"/>`;
  };

  // にじ色のシャボン玉（上から：くろ・しろ・きいろ・マゼンタ・シアン…）
  // bands: [色, 上からの割合] のリスト。black=true でてっぺんを黒く
  // 円の中の、上から fa〜fb（0〜1）の横帯（defs を使わない）
  const band = (cx, cy, r, fa, fb, color, op = 0.8) => {
    const y1 = cy - r + 2 * r * fa, y2 = cy - r + 2 * r * fb;
    const h1 = Math.sqrt(Math.max(0, r * r - (y1 - cy) ** 2)), h2 = Math.sqrt(Math.max(0, r * r - (y2 - cy) ** 2));
    return `<path d="M${f1(cx - h1)} ${f1(y1)}L${f1(cx + h1)} ${f1(y1)}A${r} ${r} 0 0 1 ${f1(cx + h2)} ${f1(y2)}L${f1(cx - h2)} ${f1(y2)}A${r} ${r} 0 0 1 ${f1(cx - h1)} ${f1(y1)}Z" style="fill:${color};fill-opacity:${op}"/>`;
  };
  // にじ色のシャボン玉。bands: [色, 上からの割合] のリスト（つぎの割合までその色）。skip の色は塗らない
  const rainbowBubble = (cx, cy, r, _id, bands, skip = null) => {
    const segs = bands.map(([c, o], i) => [c, o, i + 1 < bands.length ? bands[i + 1][1] : 1]).filter(([c, a, b]) => b > a && c !== skip);
    return `${segs.map(([c, a, b]) => band(cx, cy, r, a, b, c)).join('')}
      <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${FILM};stroke-width:1.6"/>
      <path d="M${f1(cx - r * 0.55)} ${f1(cy - r * 0.2)}A${r * 0.65} ${r * 0.65} 0 0 1 ${f1(cx - r * 0.2)} ${f1(cy - r * 0.55)}" style="fill:none;stroke:#fff;stroke-width:${Math.max(2, r * 0.08)};stroke-linecap:round;opacity:0.9"/>`;
  };
  // てっぺんを中心にした わ（同心円）のもよう
  const ringBubble = (cx, cy, r, colors, swirl = false) => {
    const n = colors.length, out = [`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${colors[n - 1]};fill-opacity:0.8"/>`];
    for (let i = n - 2; i >= 0; i--) {
      const rho = (2 * r * (i + 1)) / n;
      const y = (rho * rho - 2 * r * r) / (2 * r), x = Math.sqrt(Math.max(0, r * r - y * y));
      out.push(`<path d="M${f1(cx - x)} ${f1(cy + y)}A${f1(rho)} ${f1(rho)} 0 0 0 ${f1(cx + x)} ${f1(cy + y)}A${r} ${r} 0 ${y > 0 ? 1 : 0} 0 ${f1(cx - x)} ${f1(cy + y)}Z" style="fill:${colors[i]};fill-opacity:0.85"/>`);
    }
    out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${FILM};stroke-width:1.6"/>`);
    return out.join('');
  };
  const BANDS = [[C.blk, 0], [C.blk, 0.1], [C.wht, 0.16], [C.yel, 0.28], [C.mag, 0.42], [C.cyan, 0.56], [C.yel, 0.7], [C.mag, 0.84], [C.bg, 1]];
  const BANDS_NOBLACK = [[C.yel, 0], [C.mag, 0.18], [C.cyan, 0.36], [C.yel, 0.54], [C.mag, 0.72], [C.bg, 1]];

  // 膜の断面（よこ長の帯）。x,y 左上、w,h
  const slab = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${WATER}"/><path d="M${x} ${y}H${x + w}M${x} ${y + h}H${x + w}" style="stroke:${FILM};stroke-width:1.6"/>`;

  // 0. 表題：にじ色で、てっぺんが黒い
  F['soap-bubble-colors'] = {
    alt: 'にじいろの シャボンだま。てっぺんは くろく、したへ いくほど しろ・きいろ・マゼンタ・みずいろと いろが ならぶ。てっぺんが くろく なったら、もうすぐ われる',
    box: '0 0 320 200',
    svg: `${rainbowBubble(120, 104, 84, 'bcHero', BANDS)}
      <path d="M206 30L140 26" class="ln thin s-soft"/>${T(212, 28, 'てっぺんが くろい', 'tx-s', 'start')}${T(212, 42, '→ もうすぐ われる', 'tx-s', 'start')}
      <path d="M220 104L200 104" class="ln thin s-soft"/>${T(226, 108, 'にじいろの しま', 'tx-s', 'start')}
      ${T(230, 170, 'いろは ぜんぶ', 'tx-s', 'start')}${T(230, 184, 'ひかりの かさなり', 'tx-s', 'start')}`,
  };

  // 1. 膜はすきとおった石けん水
  F['bc-film'] = {
    alt: 'シャボンだまの まくを ちかくで みると、うすい みずの そうを、せっけんの つぶが りょうがわから はさんで いる。まくそのものに いろは ついて いない。すきとおって いる',
    box: '0 0 320 200',
    svg: `${rainbowBubble(60, 80, 44, 'bcFilm', BANDS_NOBLACK)}
      <circle cx="96" cy="58" r="9" style="fill:none;stroke:#33322e;stroke-width:1.6"/>
      <path d="M104 54L140 30M104 64L140 150" style="stroke:#8c939b;stroke-width:1;stroke-dasharray:3 3"/>
      <rect x="140" y="30" width="170" height="120" rx="10" style="fill:#fffdf8;stroke:#8c939b;stroke-width:1.2"/>
      <rect x="150" y="76" width="150" height="28" style="fill:${WATER}"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => mol(160 + i * 22, 78, -90)).join('')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => mol(160 + i * 22, 102, 90)).join('')}
      ${T(225, 94, 'みず', 'tx')}
      ${T(225, 50, 'せっけんの つぶ', 'tx-s')}
      ${T(225, 140, 'せっけんの つぶ', 'tx-s')}
      ${T(160, 182, 'まくは すきとおって いる（いろは ついて いない）', 'tx-s')}`,
  };

  // 2. おもてとうらで2回はね返る
  F['bc-two-reflect'] = {
    alt: 'ひかりが まくに あたると、まくの おもてで はねかえる ひかりと、なかへ はいって うらで はねかえる ひかりの ふたつに わかれる。うらで はねかえった ひかりは、まくの あつさの やく 2ばい ながく はしって めに とどく',
    box: '0 0 320 210',
    svg: `${slab(20, 110, 280, 40)}
      ${T(306, 104, 'おもて', 'tx-s', 'end')}${T(306, 168, 'うら', 'tx-s', 'end')}
      <path d="M40 30L110 110" style="${LIGHT}"/>${T(40, 22, 'ひかり', 'tx-s', 'start')}
      <path d="M110 110L180 30" style="${RAY(C.red)}"/>
      <path d="M110 110L132 150L154 110" style="fill:none;stroke:${C.blue};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M154 110L224 30" style="${RAY(C.blue)}"/>
      ${eye(250, 22, true)}
      <path d="M198 72L152 62" class="ln thin s-soft"/>${T(202, 76, 'おもてで はねかえる', 'tx-s', 'start')}
      <path d="M132 150v18" class="ln thin s-soft"/>${T(132, 184, 'うらで はねかえる', 'tx-s')}
      ${T(160, 202, 'うらの ひかりは まくの あつさの やく2ばい ながく はしる', 'tx-s')}`,
  };

  // 3. 波の干渉：山と山で強め合う、山と谷で打ち消し合う
  F['bc-waves'] = {
    alt: 'ひかりは なみ。ふたつの ひかりの やまと やまが そろうと、かさなって おおきな なみに なる（つよめあう）。やまと たにが あべこべだと、かさなって たいらに なる（うちけしあう）',
    box: '0 0 320 220',
    svg: `${T(80, 20, 'やまと やまが そろう', 'tx-s')}
      ${wave(20, 46, 120, 60, 10, C.red)}${wave(20, 76, 120, 60, 10, C.blue)}
      ${A('M80 94v14')}
      ${wave(20, 140, 120, 60, 22, '#8f83bf', 0, 3)}
      ${T(80, 190, 'つよめあう', 'tx')}${T(80, 206, '（あかるい）', 'tx-s')}
      ${T(240, 20, 'やまと たにが あべこべ', 'tx-s')}
      ${wave(180, 46, 120, 60, 10, C.red)}${wave(180, 76, 120, 60, 10, C.blue, 1)}
      ${A('M240 94v14')}
      <path d="M180 140H300" style="stroke:#8c939b;stroke-width:3;stroke-linecap:round"/>
      ${T(240, 190, 'うちけしあう', 'tx')}${T(240, 206, '（きえる）', 'tx-s')}`,
  };

  // 4. 1つの色が消えると残りの色が見える
  F['bc-cancel'] = {
    alt: 'しろい ひかりには あか・みどり・あおが まざって いる。まくの あつさで あかだけが うちけされると、のこった みどりと あおが かさなって、あおみどりに みえる。あかのように なみの ながい ひかりは、あつい まくで ないと ずれない',
    box: '0 0 320 200',
    svg: `${T(60, 22, 'しろい ひかり', 'tx-s')}
      ${[C.red, C.grn, C.blue].map((c, i) => `<path d="M${30 + i * 14} 34L${30 + i * 14} 88" style="${RAY(c, 3)}"/>`).join('')}
      ${slab(10, 96, 300, 26)}${T(300, 140, 'まく', 'tx-s', 'end')}
      ${A('M110 70H150')}
      <path d="M190 88L190 40" style="${RAY(C.red, 3)};opacity:0.35"/><path d="M182 50l16 16M198 50l-16 16" style="stroke:#c9634e;stroke-width:2.4;stroke-linecap:round"/>
      <path d="M212 88L212 40" style="${RAY(C.grn, 3)}"/><path d="M226 88L226 40" style="${RAY(C.blue, 3)}"/>
      ${T(190, 30, 'あか きえる', 'tx-s')}
      <circle cx="275" cy="60" r="22" style="fill:${C.bg}"/>${T(275, 30, 'あおみどり', 'tx-s')}
      ${T(160, 170, 'なみの ながい あかは、あつい まくで きえる', 'tx-s')}
      ${T(160, 186, 'なみの みじかい むらさきは、うすい まくで きえる', 'tx-s')}`,
  };

  // 5. 膜の厚さと色（田所さんの4つ）
  F['bc-thickness'] = {
    alt: 'まくの あつさと みえる いろ。370ナノメートルで あかるい マゼンタ、240ナノメートルで みずいろ（シアン）、190ナノメートルで くらい マゼンタ、150ナノメートルで きいろから オレンジ。1ナノメートルは 1ミリメートルの 100まんぶんの1',
    box: '0 0 320 210',
    svg: `${[[370, '#d47cbb', 'あかるい マゼンタ'], [240, C.cyan, 'みずいろ（シアン）'], [190, '#9a4f86', 'くらい マゼンタ'], [150, C.yel, 'きいろ〜オレンジ']].map(([nm, c, name], i) => {
      const y = 22 + i * 42, w = f1(nm * 0.36);
      return `<rect x="20" y="${y}" width="${w}" height="26" rx="3" style="fill:${WATER};stroke:${FILM};stroke-width:1.2"/>
        ${T(f1(20 + w + 6), y + 18, `${nm}ナノメートル`, 'tx-s', 'start')}
        <circle cx="262" cy="${y + 13}" r="13" style="fill:${c}"/>${T(262, y + 38, name, 'tx-s')}`;
    }).join('')}
      ${T(20, 200, 'まくの あつさ（ぼうの ながさ）', 'tx-s', 'start')}`,
  };

  // 6. 場所ごとに厚さがちがう → にじもよう
  F['bc-patches'] = {
    alt: 'まくの あつさは ばしょごとに すこしずつ ちがう。あつい ところと うすい ところで、それぞれ ちがう いろが でるので、にじの もように なる',
    box: '0 0 320 200',
    svg: `${rainbowBubble(100, 100, 80, 'bcPatch', BANDS_NOBLACK)}
      <path d="M40 66q30 -14 60 -4t60 2" style="fill:none;stroke:#fff;stroke-width:1.4;opacity:0.7"/>
      <path d="M210 40L160 50" class="ln thin s-soft"/>${T(214, 38, 'うすい ところ', 'tx-s', 'start')}${T(214, 52, '→ きいろ', 'tx-s', 'start')}
      <path d="M210 100L178 100" class="ln thin s-soft"/>${T(214, 98, 'もう すこし あつい', 'tx-s', 'start')}${T(214, 112, '→ みずいろ', 'tx-s', 'start')}
      <path d="M210 160L160 156" class="ln thin s-soft"/>${T(214, 158, 'あつい ところ', 'tx-s', 'start')}${T(214, 172, '→ あおみどり', 'tx-s', 'start')}`,
  };

  // 7. 見る向きでも色が変わる
  F['bc-angle'] = {
    alt: 'おなじ ところを みても、まっすぐ みるのと ななめから みるのでは いろが ちがう。ななめに とおる ひかりは、まくの なかを いって かえる みちのりが かわるから',
    box: '0 0 320 190',
    svg: `${slab(20, 130, 280, 30)}
      <circle cx="160" cy="130" r="5" style="fill:#33322e"/>
      <path d="M160 130L160 50" style="${RAY(C.cyan, 3)}"/>${eye(160, 34)}
      <path d="M160 130L270 64" style="${RAY(C.mag, 3)}"/>${eye(282, 56)}
      ${T(118, 70, 'まっすぐ：みずいろ', 'tx-s', 'end')}
      ${T(300, 100, 'ななめ：マゼンタ', 'tx-s', 'end')}
      ${T(160, 182, 'みる むきで、まくの なかの みちのりが かわる', 'tx-s')}`,
  };

  // 8. 水が下へ流れて上からうすくなる
  F['bc-drain'] = {
    alt: 'まくの なかの みずは、おもさで したへ したへと ながれる。だから まくは てっぺんが いちばん うすく、したが あつく なる。かわいても うすく なる',
    box: '0 0 320 210',
    svg: `<g transform="translate(110 108)">
      <circle r="84" style="fill:${WATER};fill-opacity:0.25"/>
      <path d="M-84 0A84 84 0 0 1 84 0" style="fill:none;stroke:${FILM};stroke-width:2"/>
      <path d="M-84 0A84 84 0 0 0 84 0" style="fill:none;stroke:${FILM};stroke-width:9"/>
      <path d="M-78 -30A84 84 0 0 1 78 -30" style="fill:none;stroke:${FILM};stroke-width:4"/>
      <path d="M-64 30Q-80 0 -64 -30" style="fill:none"/>
      <path d="M-60 -50Q-80 -10 -66 34" style="${RAY(C.blue, 2.2)}"/>
      <path d="M60 -50Q80 -10 66 34" style="${RAY(C.blue, 2.2)}"/>
      ${[-30, 0, 30].map(x => `<path d="M${x} -110q-4 -6 0 -12q4 -6 0 -12" style="fill:none;stroke:#8c939b;stroke-width:1.5;stroke-linecap:round"/>`).join('')}
      </g>
      <path d="M210 28L140 26" class="ln thin s-soft"/>${T(214, 24, 'てっぺん：うすい', 'tx-s', 'start')}${T(214, 38, 'かわいても うすく', 'tx-s', 'start')}
      <path d="M210 108L184 104" class="ln thin s-soft"/>${T(214, 106, 'おもさで したへ', 'tx-s', 'start')}${T(214, 120, 'ながれる', 'tx-s', 'start')}
      <path d="M210 186L160 182" class="ln thin s-soft"/>${T(214, 184, 'した：あつい', 'tx-s', 'start')}`,
  };

  // 9. 風がないと同心円、息をふきかけると流れる
  F['bc-blow'] = {
    alt: 'かぜが ないと、いろは てっぺんを まんなかに した わの ように ならぶ。そっと いきを ふきかけると、まくの あつさが かわって、にじが ながれて うごく',
    box: '0 0 320 200',
    svg: `${ringBubble(80, 96, 60, [C.yel, C.mag, C.cyan, C.yel, C.mag, C.bg])}
      ${T(80, 182, 'かぜが ない：わの ように', 'tx-s')}
      ${A('M150 96H176')}
      ${ringBubble(244, 96, 60, [C.yel, C.mag, C.cyan, C.yel, C.mag, C.bg])}
      <path d="M200 70q20 20 40 6t44 14M196 112q24 -16 48 2t42 -6" style="fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;opacity:0.65"/>
      <path d="M300 60q8 -4 14 0M300 70q10 -4 16 0" style="fill:none;stroke:#8c939b;stroke-width:1.6;stroke-linecap:round"/>
      ${T(244, 182, 'そっと ふく：にじが ながれる', 'tx-s')}`,
  };

  // 10. うすくなる順の色
  F['bc-sequence'] = {
    alt: 'まくが うすく なるにつれて、てっぺんの いろは じゅんに いれかわる。あおみどり、あお、マゼンタ、きいろ、そして いちばん うすい ところは しろ、はいいろ、くろ',
    box: '0 0 320 160',
    svg: `${[[C.bg, 'あおみどり'], [C.blue, 'あお'], [C.mag, 'マゼンタ'], [C.yel, 'きいろ'], [C.wht, 'しろ'], [C.gry, 'はいいろ'], [C.blk, 'くろ']].map(([c, n], i) => {
      const x = 26 + i * 44;
      return `<circle cx="${x}" cy="56" r="16" style="fill:${c};stroke:${FILM};stroke-width:1.4"/>${T(x, i % 2 ? 100 : 88, n, 'tx-s')}${i < 6 ? `<path d="M${x + 19} 56h6" class="ln thin s-soft"/>` : ''}`;
    }).join('')}
      ${A('M26 124H290')}${T(26, 148, 'あつい', 'tx-s', 'start')}${T(294, 148, 'うすい', 'tx-s', 'end')}`,
  };

  // 11. おもてではね返ると波がひっくり返る
  F['bc-flip'] = {
    alt: 'くうきから みずへ はいる おもてで はねかえる ときは、ひかりの なみが ひっくりかえる（やまが たにに なる）。みずから くうきへ でる うらで はねかえる ときは、ひっくりかえらない',
    box: '0 0 320 210',
    svg: `${T(80, 20, 'おもて（くうき → みず）', 'tx-s')}
      <rect x="20" y="110" width="120" height="40" style="fill:${WATER}"/><path d="M20 110H140" style="stroke:${FILM};stroke-width:2"/>
      ${wave(20, 60, 60, 40, 10, C.red)}${A('M84 60h10')}${wave(96, 60, 44, 40, 10, C.red, 1)}
      ${T(40, 86, 'くる', 'tx-s')}${T(118, 86, 'はねかえる', 'tx-s')}
      ${T(80, 176, 'ひっくりかえる', 'tx')}
      ${T(240, 20, 'うら（みず → くうき）', 'tx-s')}
      <rect x="180" y="50" width="120" height="40" style="fill:${WATER}"/><path d="M180 90H300" style="stroke:${FILM};stroke-width:2"/>
      ${wave(180, 70, 60, 40, 10, C.blue)}${A('M244 70h10')}${wave(256, 70, 44, 40, 10, C.blue)}
      ${T(200, 112, 'くる', 'tx-s')}${T(278, 112, 'はねかえる', 'tx-s')}
      ${T(240, 176, 'そのまま', 'tx')}`,
  };

  // 12. うんとうすいと、どの色も打ち消し合う
  F['bc-black'] = {
    alt: 'まくが ひかりの なみよりも ずっと うすく なると、うらを まわる みちのりの ちがいは ほとんど なくなる。おもてで ひっくりかえった ぶんだけ ずれて、どの いろも やまと たにで かさなり、うちけしあう。だから ひかりが はねかえらず、くろく みえる',
    box: '0 0 320 210',
    svg: `<rect x="20" y="150" width="280" height="4" style="fill:${WATER};stroke:${FILM};stroke-width:1"/>
      <path d="M300 150v-10M300 154v10" class="ln thin s-soft"/>${T(296, 180, 'うんと うすい まく', 'tx-s', 'end')}
      ${[[C.red, 26], [C.grn, 36], [C.blue, 46]].map(([c, wl], i) => {
        const y = 30 + i * 36;
        return `${wave(20, y, 110, wl, 7, c, 1, 2)}${wave(20, y + 12, 110, wl, 7, c, 0, 2)}${A(`M138 ${y + 6}h16`)}<path d="M162 ${y + 6}H220" style="stroke:#8c939b;stroke-width:2.4;stroke-linecap:round"/>`;
      }).join('')}
      ${T(76, 18, 'おもて・うらの ひかり', 'tx-s')}${T(191, 18, 'かさねると', 'tx-s')}
      <circle cx="270" cy="76" r="24" style="fill:#33322e"/>${T(270, 120, 'どの いろも きえる', 'tx-s')}`,
  };

  // 13. 黒いのは、うしろの暗い景色がすけて見えるから
  F['bc-see-through'] = {
    alt: 'くろく みえるのは、まくが くろく なったからでは ない。はねかえる ひかりが なく なって、うしろの くらい けしきが すけて みえて いる',
    box: '0 0 320 200',
    svg: `<rect x="20" y="20" width="280" height="140" rx="8" style="fill:#4d5a52"/>
      ${T(160, 40, 'うしろの くらい けしき', 'tx-w')}
      ${rainbowBubble(160, 104, 50, 'bcSee', [['none', 0], [C.wht, 0.24], [C.yel, 0.34], [C.mag, 0.55], [C.cyan, 0.8]], 'none')}
      <circle cx="160" cy="104" r="50" style="fill:none;stroke:#cde2e8;stroke-width:1.4"/>
      <path d="M100 70L140 74" style="stroke:#fff;stroke-width:1.2"/>${T(96, 74, 'すけて いる', 'tx-w', 'end')}
      ${T(160, 186, 'はねかえる ひかりが ない → うしろが みえる', 'tx-s')}`,
  };

  // 14. 黒くなったらもうすぐわれる
  F['bc-pop-soon'] = {
    alt: 'てっぺんに くろい ところが でて、だんだん ひろがる。くろく なったら、まくの あつさは およそ 100まんぶんの1インチ（やく25ナノメートル）。もうすぐ パチンと われる',
    box: '0 0 320 170',
    svg: `${rainbowBubble(50, 80, 38, 'bcPop1', [[C.yel, 0], [C.mag, 0.3], [C.cyan, 0.6], [C.bg, 1]])}
      ${A('M94 80h16')}
      ${rainbowBubble(155, 80, 38, 'bcPop2', [[C.blk, 0], [C.blk, 0.16], [C.wht, 0.24], [C.yel, 0.4], [C.mag, 0.65], [C.cyan, 1]])}
      ${A('M199 80h16')}
      <circle cx="260" cy="80" r="38" style="fill:none;stroke:${FILM};stroke-width:1.2;stroke-dasharray:3 5"/>${burst(260, 80, 30)}
      ${T(50, 138, 'にじいろ', 'tx-s')}${T(155, 138, 'てっぺんが くろい', 'tx-s')}${T(260, 138, 'パチン', 'tx')}
      ${T(155, 160, 'やく 25ナノメートル', 'tx-s')}`,
  };

  // 15. ペランの数え方：黒い膜は約5.5ナノメートル
  F['bc-perrin'] = {
    alt: 'フランスの かがくしゃ ペランは、むらさきに みえる まくの あつさを 210ナノメートルと みつもり、その まくが 38だんの そうで できて いたので、いちばん うすい くろい まくの あつさを 210わる38で やく5.5ナノメートルと かんがえた。せっけんの つぶ ふたつぶん（5〜6ナノメートル）と あう',
    box: '0 0 320 220',
    svg: `${Array.from({ length: 12 }, (_, i) => `<rect x="${20 + i * 14}" y="${f1(150 - (i + 1) * 9)}" width="14" height="${f1((i + 1) * 9)}" style="fill:${i === 11 ? '#c9b4dd' : WATER};stroke:${FILM};stroke-width:0.8"/>`).join('')}
      <rect x="20" y="141" width="14" height="9" style="fill:#33322e"/>
      <path d="M20 160H188" class="ln thin s-soft"/>
      ${T(104, 176, 'だんだんに あつく なる まく', 'tx-s')}
      <path d="M196 42V150" class="ln thin s-soft"/>${T(200, 54, 'むらさき', 'tx-s', 'start')}${T(200, 68, '210ナノメートル', 'tx-s', 'start')}${T(200, 82, '＝ 38だん', 'tx-s', 'start')}
      <path d="M26 150L40 192" class="ln thin s-soft"/>${T(46, 196, 'いちばん うすい くろい まく', 'tx-s', 'start')}${T(46, 212, '210 ÷ 38 ＝ やく5.5ナノメートル', 'tx-s', 'start')}
      <g transform="translate(250 120)">
        <rect x="-20" y="-6" width="40" height="12" style="fill:${WATER}"/>
        ${mol(-10, -6, -90, 0.8)}${mol(10, -6, -90, 0.8)}${mol(-10, 6, 90, 0.8)}${mol(10, 6, 90, 0.8)}
      </g>
      ${T(250, 156, 'つぶ ふたつぶん', 'tx-s')}${T(250, 170, '5〜6ナノメートル', 'tx-s')}`,
  };

  // 16. ほかにもある干渉の色
  F['bc-others'] = {
    alt: 'おなじ しくみの いろは ほかにも ある。みずたまりに うかんだ あぶらの まく、コーティングした メガネや カメラの レンズ、チョウや こうちゅうの いちぶ、アワビの かいがら、とりの はね',
    box: '0 0 320 200',
    svg: `<ellipse cx="60" cy="70" rx="48" ry="20" style="fill:#7d8a91"/>
      <path d="M30 70q15 -12 30 0t30 0" style="fill:none;stroke:${C.mag};stroke-width:3"/><path d="M34 76q14 -10 28 0t26 0" style="fill:none;stroke:${C.cyan};stroke-width:3"/><path d="M40 64q12 -8 24 0t20 0" style="fill:none;stroke:${C.yel};stroke-width:2.4"/>
      ${T(60, 112, 'みずたまりの あぶら', 'tx-s')}
      <circle cx="160" cy="70" r="28" style="fill:#5a646b;stroke:#33322e;stroke-width:3"/><circle cx="160" cy="70" r="18" style="fill:#8f83bf;opacity:0.75"/><path d="M150 60a14 14 0 0 1 14 -4" style="fill:none;stroke:${C.grn};stroke-width:3;stroke-linecap:round"/>
      ${T(160, 112, 'レンズ', 'tx-s')}
      <ellipse cx="260" cy="72" rx="20" ry="28" style="fill:${C.grn}"/><path d="M260 44V100" style="stroke:#1f5c43;stroke-width:1.6"/><circle cx="260" cy="40" r="8" style="fill:#1f5c43"/><path d="M248 62q12 -6 24 0" style="fill:none;stroke:${C.cyan};stroke-width:2.4"/>
      ${T(260, 112, 'こうちゅう', 'tx-s')}
      <path d="M70 160q20 -26 50 -10q-10 26 -50 10Z" style="fill:#d9d3c7;stroke:#8c939b;stroke-width:1.2"/><path d="M80 158q16 -12 32 -4" style="fill:none;stroke:${C.cyan};stroke-width:2"/><path d="M84 162q14 -8 26 -2" style="fill:none;stroke:${C.mag};stroke-width:2"/>
      ${T(96, 190, 'アワビの かいがら', 'tx-s')}
      <path d="M210 168q30 -40 70 -36q-20 30 -70 36Z" style="fill:${C.blue}"/><path d="M220 162q24 -20 50 -24" style="fill:none;stroke:${C.grn};stroke-width:2"/>
      ${T(246, 190, 'とりの はね', 'tx-s')}`,
  };

  // 17. みてみよう
  F['bc-look'] = {
    alt: 'かぜの よわい ひに、くろっぽい かべの まえで シャボンだまを ふいて、いろが てっぺんから かわるか、てっぺんが くろく なってから われるかを、よそうしてから みる。せっけんみずは くちや めに いれない。ストローは すわずに ふく。ひとの かおに むけない',
    box: '0 0 320 230',
    svg: `<rect x="150" y="10" width="160" height="120" rx="6" style="fill:#5a5f5a"/>${T(230, 124, 'くろっぽい かべ', 'tx-w')}
      ${kid(60, 124, 1.4)}
      <path d="M72 76L104 66" style="stroke:#b0835a;stroke-width:3;stroke-linecap:round"/>
      ${rainbowBubble(200, 62, 34, 'bcLook', BANDS)}
      <circle cx="200" cy="34" r="12" style="fill:none;stroke:#e5b844;stroke-width:2"/>
      <path d="M146 30L186 32" class="ln thin s-soft"/>${T(142, 34, 'てっぺんは？', 'tx', 'end')}
      ${T(80, 150, 'いろは うえから かわる？', 'tx-s')}
      <rect x="14" y="164" width="292" height="60" rx="10" style="fill:#fffdf8;stroke:#c9634e;stroke-width:1.6"/>
      ${T(160, 184, 'せっけんみずは くちや めに いれない', 'tx-k')}
      ${T(160, 200, 'ストローは すわずに ふく', 'tx-k')}
      ${T(160, 216, 'ひとの かおに むけて ふかない', 'tx-k')}`,
  };
})();
