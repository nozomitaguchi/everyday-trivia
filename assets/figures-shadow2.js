// かげ: れきし（trivia/shadow-history.md）
// ぼうの かげ → ターレスの いいつたえ（せと おなじ / ぼうと ひ）→ ぼっかの 8つの ぶん → エラトステネス（いど・7.2ど・へいこう・けいさん・スタディオン）→ ケプラーの はんえい → ねんぴょう → みてみよう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SHADOW;
  if (!S) return;
  const { T, A, sun, ground, kid, lying, ray } = S;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const SHC = '#4f565b';
  const SH = (o = 0.55) => `style="fill:${SHC};opacity:${o}"`;
  const LY = '#e5b844';
  const INK = '#33322e';
  const card = (x, y, w, h, fill = '#fffdf8', st = '#b0835a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill};stroke:${st};stroke-width:1.6"/>`;
  const line = (d, c = INK, w = 2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  // まっすぐの ぼう（あしもと x,y、たかさ h）
  const stick = (x, y, h, c = '#8a6a44') => `<path d="M${x} ${y}V${y - h}" style="stroke:${c};stroke-width:4;stroke-linecap:round"/>`;
  // ピラミッド（したの まんなか x,y、はば w、たかさ h）
  const pyramid = (x, y, w, h) => `<path d="M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z" style="fill:#e0c48a;stroke:#9c7a4f;stroke-width:1.6;stroke-linejoin:round"/><path d="M${x} ${y - h}L${x + w * 0.12} ${y}" style="stroke:#9c7a4f;stroke-width:1.2"/>`;
  // ほん（まきもの）
  const scroll = (x, y, w = 70, h = 50) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:#fffdf8;stroke:#b0835a;stroke-width:1.6"/>
    <rect x="${x - 5}" y="${y - 4}" width="6" height="${h + 8}" rx="3" style="fill:#b0835a"/><rect x="${x + w - 1}" y="${y - 4}" width="6" height="${h + 8}" rx="3" style="fill:#b0835a"/>
    ${Array.from({ length: Math.floor((w - 14) / 9) }, (_, i) => line(`M${x + w - 10 - i * 9} ${y + 8}V${y + h - 8}`, '#cfc6b4', 1.4)).join('')}`;
  const qmark = (x, y, s = 30) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:500 ${s}px 'Zen Kaku Gothic New',sans-serif;fill:#c9634e">？</text>`;

  // ---------- いちばん うえ ----------
  F['shadow-history'] = {
    alt: 'むかしの ひとは、ぼうの かげで、ピラミッドの たかさや ちきゅうの おおきさを はかろうと した',
    svg: `
      ${ground(150)}
      ${sun(290, 34, 14)}
      ${pyramid(90, 150, 120, 80)}
      <path d="M150 150L40 150L90 70Z" ${SH(0)}/>
      <path d="M150 150L30 162L90 150Z" ${SH(0.4)}/>
      ${stick(210, 150, 40)}
      <path d="M210 150L170 160" style="stroke:${SHC};stroke-width:4;opacity:.55;stroke-linecap:round"/>
      ${T(90, 186, 'ピラミッド', 'tx-s')}${T(210, 186, 'ぼう', 'tx-s')}
      ${T(160, 30, 'かげで はかる', 'tx')}`,
  };

  // ---------- ぼうの とけい ----------
  F['shh-stake'] = {
    alt: 'いちばん ふるい とけいは、じめんに まっすぐ たてた ぼう。かげの さきに いしの めじるしを おいた',
    svg: `
      ${ground(140)}
      ${sun(40, 36, 13)}
      ${stick(160, 140, 60)}
      <path d="M160 140L250 172" style="stroke:${SHC};stroke-width:5;opacity:.55;stroke-linecap:round"/>
      ${[[96, 176], [132, 182], [176, 182], [214, 178], [250, 172]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" class="gray"/>`).join('')}
      ${T(160, 66, 'まっすぐな ぼう', 'tx')}
      ${T(268, 158, 'かげ', 'tx-s')}
      ${T(160, 198, 'いしの めじるしで じこくを よむ', 'tx-s')}`,
  };

  F['shh-season-stick'] = {
    alt: 'おひるの ぼうの かげは、なつは みじかく、ふゆは ながい',
    svg: `
      ${ground(140)}
      ${sun(70, 26, 11)}${sun(186, 96, 11)}
      ${stick(70, 140, 50)}${stick(250, 140, 50)}
      <path d="M70 140L92 146" style="stroke:${SHC};stroke-width:5;opacity:.55;stroke-linecap:round"/>
      <path d="M250 140L320 160" style="stroke:${SHC};stroke-width:5;opacity:.55;stroke-linecap:round"/>
      ${T(70, 178, 'なつ（げし）', 'tx')}${T(70, 194, 'みじかい', 'tx-s')}
      ${T(250, 178, 'ふゆ（とうじ）', 'tx')}${T(250, 194, 'ながい', 'tx-s')}`,
  };

  // ---------- ターレス ----------
  F['shh-thales-unknown'] = {
    alt: 'ターレスの かいた ものは のこって いない。はなしは なんびゃくねんも あとの ひとが かいた',
    svg: `
      ${card(20, 40, 110, 110, '#f8f1e3', '#cfc6b4')}
      ${line('M40 60l70 70M110 60l-70 70', '#c9634e', 3)}
      ${T(75, 172, 'ターレスの ほん', 'tx-s')}${T(75, 188, 'のこって いない', 'tx-s')}
      ${scroll(196, 60, 80, 70)}
      ${T(236, 160, 'あとの ひとが', 'tx-s')}${T(236, 176, 'かいた はなし', 'tx-s')}
      ${A('M140 95H184')}
      ${T(160, 26, 'なんびゃくねんも あと', 'tx')}`,
  };

  F['shh-thales-equal'] = {
    alt: 'ひとの かげが せと おなじ ながさに なる とき、ピラミッドの かげの ながさも ピラミッドの たかさと おなじ',
    svg: `
      ${ground(150)}
      ${sun(296, 30, 12)}
      ${pyramid(110, 150, 120, 72)}
      <path d="M110 78L110 150" style="stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      <path d="M110 150H38" style="stroke:${SHC};stroke-width:7;opacity:.5"/>
      ${kid(250, 150, 1)}
      ${lying(250, 150, 1, 49, -1)}
      ${T(70, 172, 'かげ', 'tx-s')}${T(122, 116, 'たかさ', 'tx-s', 'start')}
      ${T(226, 172, 'かげ ＝ せ', 'tx-s')}
      ${T(150, 194, 'だから かげ ＝ たかさ', 'tx')}`,
  };

  F['shh-thales-ratio'] = {
    alt: 'ピラミッドの かげの さきに ぼうを たてる。おおきい さんかくと ちいさい さんかくは かたちが おなじ',
    svg: `
      ${ground(150)}
      ${sun(24, 24, 11)}
      ${pyramid(80, 150, 110, 70)}
      <path d="M80 80L230 150L80 150Z" style="fill:#c9634e;opacity:.12"/>
      ${line('M80 80L230 150', LY, 2)}
      <path d="M80 150H200" style="stroke:${SHC};stroke-width:6;opacity:.5"/>
      ${stick(230, 150, 26)}
      <path d="M230 124L286 150L230 150Z" style="fill:#6a98bd;opacity:.25"/>
      ${line('M230 124L286 150', LY, 2)}
      <path d="M230 150H286" style="stroke:${SHC};stroke-width:6;opacity:.5"/>
      ${T(140, 172, 'ピラミッドの かげ', 'tx-s')}${T(258, 172, 'ぼうの かげ', 'tx-s')}
      ${T(160, 194, 'たかさの ひ ＝ かげの ながさの ひ', 'tx')}`,
  };

  F['shh-thales-table'] = {
    alt: 'つたえかたは ふたつ。ヒエロニュモスは かげと せが おなじ とき、プルタルコスは ぼうとの ひ',
    svg: `
      ${card(10, 20, 145, 160)}${card(165, 20, 145, 160)}
      ${T(82, 44, 'ヒエロニュモス', 'tx')}${T(237, 44, 'プルタルコス', 'tx')}
      <path d="M30 140H136" style="stroke:#a99f8c;stroke-width:1.4"/>
      ${kid(58, 140, 0.8)}${lying(58, 140, 0.8, 39, -1)}
      ${T(110, 110, 'かげ＝せ', 'tx-s')}
      <path d="M185 140H292" style="stroke:#a99f8c;stroke-width:1.4"/>
      ${stick(210, 140, 30)}<path d="M210 140H254" style="stroke:${SHC};stroke-width:5;opacity:.5"/>
      ${T(262, 110, 'ひで はかる', 'tx-s')}
      ${T(82, 166, 'じこくを まつ', 'tx-s')}${T(237, 166, 'いつでも はかれる', 'tx-s')}`,
  };

  // ---------- ぼっか ----------
  F['shh-mohist-book'] = {
    alt: 'ちゅうごくの せんごく じだいに、ぼっかの ひとたちが ぼっけいを かいた',
    svg: `
      ${scroll(90, 46, 140, 90)}
      ${T(160, 30, 'ぼっけい（ぼっかの ほん）', 'tx')}
      ${T(160, 162, 'ちゅうごく・せんごく じだい', 'tx-s')}
      ${T(160, 180, 'なまえの わからない ひとたちが かいた', 'tx-s')}`,
  };

  F['shh-mohist-eight'] = {
    alt: 'ひかりの ぶんは 8つ。はじめの 5つは かげ、のこりの 3つは かがみに うつる ぞう',
    svg: `
      ${Array.from({ length: 8 }, (_, i) => { const x = 22 + i * 36; return `<rect x="${x}" y="60" width="28" height="70" rx="4" style="fill:${i < 5 ? '#d9d4ca' : '#cde2e8'};stroke:#8a8476;stroke-width:1.4"/>`; }).join('')}
      ${T(100, 48, 'かげ（5つ）', 'tx')}${T(254, 48, 'かがみ（3つ）', 'tx')}
      ${T(160, 160, 'どちらも 「景」の じで あらわす', 'tx')}`,
  };

  F['shh-mohist-arrow'] = {
    alt: 'ひかりは ゆみから はなった やのように まっすぐ すすむ。ちいさな あなを とおると うえと したが いれかわる',
    svg: `
      <path d="M40 50L40 130" style="stroke:#c9634e;stroke-width:6;stroke-linecap:round"/>
      <circle cx="40" cy="50" r="7" class="red"/>
      <rect x="150" y="20" width="10" height="70" class="gray"/><rect x="150" y="110" width="10" height="70" class="gray"/>
      ${line('M40 50L280 150', LY, 2)}${line('M40 130L280 50', LY, 2)}
      <rect x="276" y="30" width="10" height="140" style="fill:#e6dcc4;stroke:#8a8476;stroke-width:1"/>
      <path d="M281 150L281 70" style="stroke:${SHC};stroke-width:6;stroke-linecap:round;opacity:.6"/>
      <circle cx="281" cy="150" r="6" style="fill:${SHC};opacity:.6"/>
      ${T(40, 152, 'もの', 'tx-s')}${T(155, 196, 'ちいさな あな', 'tx-s')}${T(270, 190, 'さかさま', 'tx-s')}
      ${T(100, 18, 'やのように まっすぐ', 'tx-s')}`,
  };

  // ---------- エラトステネス ----------
  F['shh-library'] = {
    alt: 'エラトステネスは アレクサンドリアの おおきな としょかんの かんちょう だった',
    svg: `
      <path d="M60 70L160 36L260 70Z" style="fill:#efe6d2;stroke:#9c7a4f;stroke-width:1.6"/>
      <rect x="60" y="70" width="200" height="10" style="fill:#efe6d2;stroke:#9c7a4f;stroke-width:1.6"/>
      ${[80, 120, 160, 200, 240].map(x => `<rect x="${x - 7}" y="80" width="14" height="70" style="fill:#f8f1e3;stroke:#9c7a4f;stroke-width:1.4"/>`).join('')}
      <rect x="50" y="150" width="220" height="10" style="fill:#efe6d2;stroke:#9c7a4f;stroke-width:1.6"/>
      ${T(160, 182, 'アレクサンドリアの としょかん', 'tx')}
      ${T(160, 198, 'きげんぜん 3せいき', 'tx-s')}`,
  };

  F['shh-well'] = {
    alt: 'シエネの いどでは、げしの しょうごに たいようの ひかりが そこまで とどき、かげが できなかった',
    svg: `
      ${sun(160, 22, 12)}
      ${ray(160, 44, 160, 168)}${ray(146, 44, 146, 168)}${ray(174, 44, 174, 168)}
      <rect x="40" y="90" width="240" height="8" style="fill:#e6dcc4"/>
      <path d="M126 90V176H194V90" style="fill:#d9cdb0;stroke:#8a8476;stroke-width:2"/>
      <rect x="128" y="160" width="64" height="15" class="glass"/>
      <path d="M130 162H190" style="stroke:#e5b844;stroke-width:3"/>
      ${T(80, 80, 'シエネ', 'tx')}${T(250, 80, 'げしの おひる', 'tx-s')}
      ${T(240, 160, 'そこまで', 'tx-s')}${T(240, 176, 'あかるい', 'tx-s')}`,
  };

  F['shh-angle'] = {
    alt: 'おなじ ときに アレクサンドリアでは ぼうに かげが でき、その かくどは やく 7.2ど だった',
    svg: `
      ${ground(150)}
      ${ray(116, 10, 140, 60)}${ray(140, 60, 183, 150)}
      ${stick(140, 150, 90)}
      <path d="M140 150L183 150" style="stroke:${SHC};stroke-width:6;opacity:.55;stroke-linecap:round"/>
      <path d="M140 92A32 32 0 0 0 153.8 88.9" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
      ${T(196, 92, 'やく 7.2ど', 'tx', 'start')}
      ${T(196, 110, '1しゅうの 50ぶんの1', 'tx-s', 'start')}
      ${T(166, 172, 'かげ', 'tx-s')}${T(160, 196, 'アレクサンドリアの ぼう', 'tx')}`,
  };

  F['shh-parallel'] = (() => {
    const cx = 110, cy = 132, r = 66, a = 22 * Math.PI / 180;
    const ax = cx + r * Math.sin(a), ay = cy - r * Math.cos(a);
    const tx = cx + (r + 26) * Math.sin(a), ty = cy - (r + 26) * Math.cos(a);
    return {
      alt: 'たいようの ひかりは へいこうに とどく。だから ぼうの かげの かくどは、ちきゅうの ちゅうしんから みた ふたつの まちの かくどと おなじ',
      svg: `
        <circle cx="${cx}" cy="${cy}" r="${r}" class="glass"/><circle cx="${cx}" cy="${cy}" r="${r}" class="ln thin"/>
        ${line(`M${cx} ${cy}L${cx} ${cy - r}`, '#8a8476', 1.6)}${line(`M${cx} ${cy}L${ax} ${ay}`, '#8a8476', 1.6)}
        <path d="M${cx} ${cy - 26}A26 26 0 0 1 ${cx + 26 * Math.sin(a)} ${cy - 26 * Math.cos(a)}" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
        <circle cx="${cx}" cy="${cy - r}" r="4" class="orange"/>
        <path d="M${ax} ${ay}L${tx} ${ty}" style="stroke:#8a6a44;stroke-width:4;stroke-linecap:round"/>
        ${ray(cx, 8, cx, cy - r - 4)}${ray(tx, 8, tx, ty)}${ray(tx + 30, 8, tx + 30, 70)}${ray(cx - 30, 8, cx - 30, 92)}
        <path d="M${tx} ${ty + 22}A22 22 0 0 0 ${tx - 22 * Math.sin(a) * 0.4} ${ty + 22 * Math.cos(a) * 0.95}" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
        ${T(cx - 8, cy - r - 8, 'シエネ', 'tx-s', 'end')}${T(tx + 8, ty + 20, 'アレクサンドリア', 'tx-s', 'start')}
        ${T(cx, cy + 22, 'ちゅうしん', 'tx-s')}
        ${T(250, 120, 'ひかりは へいこう', 'tx-s')}
        ${T(250, 150, 'ぼうの かくど ＝', 'tx')}${T(250, 170, 'ちゅうしんの かくど', 'tx')}`,
    };
  })();

  F['shh-calc'] = {
    alt: 'まちの あいだ 5000スタディオンが 1しゅうの 50ぶんの1。だから ちきゅう 1しゅうは やく 25まん スタディオン',
    svg: `
      <circle cx="90" cy="100" r="62" class="glass"/><circle cx="90" cy="100" r="62" class="ln thin"/>
      <path d="M90 100L90 38A62 62 0 0 1 97.8 38.5Z" style="fill:#c9634e"/>
      ${T(90, 186, 'ちきゅう', 'tx-s')}
      ${T(230, 64, '5000 スタディオン', 'tx')}
      ${T(230, 90, '× 50', 'tx')}
      <path d="M170 102H290" style="stroke:#8a8476;stroke-width:1.6"/>
      ${T(230, 128, '＝ やく 25まん', 'tx-b')}
      ${T(230, 148, 'スタディオン', 'tx')}`,
  };

  F['shh-stadion'] = {
    alt: '1スタディオンの ながさは わかって いない。こたえは やく 3まん9000〜4まん7000キロ、ほんとうは やく 4まんキロ',
    svg: `
      ${T(160, 30, 'ちきゅう 1しゅう（キロメートル）', 'tx')}
      <path d="M30 120H290" style="stroke:#8a8476;stroke-width:1.6"/>
      ${[[30, '3まん'], [125, '4まん'], [220, '5まん']].map(([x, s]) => `<path d="M${x + 20} 114V126" style="stroke:#8a8476;stroke-width:1.4"/>${T(x + 20, 144, s, 'tx-s')}`).join('')}
      <rect x="135" y="80" width="76" height="22" rx="6" style="fill:#6a98bd;opacity:.45"/>
      ${T(173, 72, 'エラトステネスの こたえ', 'tx-s')}
      <path d="M145 106V134" style="stroke:#c9634e;stroke-width:3"/>
      ${T(145, 166, 'ほんとう', 'tx-s')}${T(145, 182, 'やく 4まん', 'tx-s')}
      ${T(250, 182, 'スタディオンで かわる', 'tx-s')}`,
  };

  // ---------- ケプラー ----------
  F['shh-kepler'] = {
    alt: '1604ねん、ケプラーは ひかりの すすみかたで にっしょくや げっしょくを せつめいした',
    svg: `
      ${sun(40, 100, 22)}
      <circle cx="170" cy="100" r="10" style="fill:#8a8476"/>
      <circle cx="290" cy="100" r="30" class="blue"/><circle cx="290" cy="100" r="30" class="ln thin"/>
      <path d="M170 90L260 96L260 104L170 110Z" ${SH(0.5)}/>
      ${line('M58 82L262 70', LY, 1.6)}${line('M58 118L262 130', LY, 1.6)}
      ${T(40, 150, 'たいよう', 'tx-s')}${T(170, 132, 'つき', 'tx-s')}${T(290, 150, 'ちきゅう', 'tx-s')}
      ${T(160, 30, '1604ねん ケプラーの ほん', 'tx')}`,
  };

  F['shh-penumbra-word'] = {
    alt: 'ペナンブラ（はんえい）は、ラテンごの「ほとんど」と「かげ」を あわせた ことば',
    svg: `
      <circle cx="160" cy="80" r="56" style="fill:${SHC};opacity:.25"/>
      <circle cx="160" cy="80" r="30" style="fill:${SHC};opacity:.7"/>
      ${T(160, 84, 'ほんえい', 'tx-w')}
      ${T(160, 40, 'はんえい', 'tx-s')}
      ${card(20, 148, 130, 40)}${card(170, 148, 130, 40)}
      ${T(85, 166, 'パエネ', 'tx')}${T(85, 182, 'ほとんど', 'tx-s')}
      ${T(235, 166, 'ウンブラ', 'tx')}${T(235, 182, 'かげ', 'tx-s')}
      ${T(160, 172, '＋', 'tx-b')}`,
  };

  // ---------- ねんぴょう ----------
  F['shh-timeline'] = TL([
    { y: '3500ねんまえ', t: 'エジプトで ひどけい', c: 'yellow' },
    { y: 'まえ6せいき', t: 'ターレスの いいつたえ', t2: '（ピラミッド）', c: 'orange' },
    { y: 'まえ4〜3せいき', t: 'ぼっかが かげの ぶんを かく', c: 'red' },
    { y: 'まえ3せいき', t: 'エラトステネス', t2: 'かげで ちきゅう 1しゅう', c: 'blue' },
    { y: '1604ねん', t: 'ケプラー「はんえい」', c: 'purple' },
    { y: '1684ねんごろ', t: 'しぶかわはるみ', t2: 'かげで こよみ', c: 'green' },
  ], 'かげの しくみを すこしずつ わかって きた ひとたちの ねんぴょう');

  // ---------- みてみよう ----------
  F['shh-look-equal'] = {
    alt: 'かげが せと おなじに なるのは たいようの たかさが 45どの とき。ふゆの おひるは たいようが ひくく、かげは せより ながい',
    svg: `
      ${ground(150)}
      ${kid(70, 150, 1)}${lying(70, 150, 1, 49, 1)}
      ${line('M70 101L119 150', LY, 1.6)}
      ${T(70, 176, 'たいよう 45ど', 'tx-s')}${T(70, 192, 'かげ＝せ', 'tx-s')}
      ${kid(196, 150, 1)}${lying(196, 150, 1, 82, 1)}
      ${line('M196 101L278 150', LY, 1.6)}
      ${T(236, 176, 'ふゆの おひる（やく 31ど）', 'tx-s')}${T(236, 192, 'かげは せより ながい', 'tx-s')}
      ${T(160, 30, 'たいようは みない', 'tx')}`,
  };

  F['shh-look-ratio'] = {
    alt: 'こうえんの ポールと じぶんの かげを ならべて、なんばいか くらべる',
    svg: `
      ${ground(150)}
      ${stick(50, 150, 90, '#8a8476')}
      <path d="M50 150H150" style="stroke:${SHC};stroke-width:6;opacity:.5"/>
      ${kid(214, 150, 0.8)}
      <path d="M214 150H257" style="stroke:${SHC};stroke-width:6;opacity:.5"/>
      ${T(50, 50, 'ポール', 'tx-s')}
      ${T(236, 176, 'じぶんの かげ', 'tx-s')}${T(100, 176, 'ポールの かげ', 'tx-s')}
      ${T(160, 30, 'なんばい かな？', 'tx')}`,
  };
})();
