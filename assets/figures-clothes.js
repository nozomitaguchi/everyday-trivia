// ふく (1): きほん（せんい→いと→ぬの、より、おりものと あみもの、くうき）と なにでできてる（せんいの なかま、ポリエステル、わた・けいと・きぬ、タグ）。
// 1まいに ひとつの こと。いろの やくそく：わた＝しろ、ポリエステル＝あお、くうき＝みずいろ、ひっぱる＝オレンジの やじるし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const OR = '#e09d62', BL = '#6a98bd', RD = '#c9634e', GR = '#2e8a63', YE = '#e5b844', BR = '#b0835a';
  const pull = (d, col = OR, w = 3) => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round" marker-end="url(#ah)"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const f1 = v => Math.round(v * 10) / 10;
  // Tシャツ（cx まんなか、y えり、s おおきさ）
  const TS = 'M-22 0L-8 -4Q0 6 8 -4L22 0L42 14L32 30L22 22L22 70L-22 70L-22 22L-32 30L-42 14Z';
  const tee = (cx, y, s, cls = 'pink') => `<g transform="translate(${cx} ${y}) scale(${s})"><path class="${cls}" d="${TS}"/><path class="ln thin" d="${TS}"/></g>`;
  // ジーンズ
  const JN = 'M-24 0H24L28 90H8L0 26L-8 90H-28Z';
  const jeans = (cx, y, s) => `<g transform="translate(${cx} ${y}) scale(${s})"><path class="blue" d="${JN}"/><path class="ln thin" d="${JN}M-24 10H24M0 10V26"/></g>`;
  // みじかい せんい（くねくね）
  const fib = (x, y, len, ang = 0, col = '#8c939b') => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, px = x + Math.cos(ang) * len * t, py = y + Math.sin(ang) * len * t, o = Math.sin(t * Math.PI * 3) * 2.2;
      pts.push(`${f1(px - Math.sin(ang) * o)} ${f1(py + Math.cos(ang) * o)}`);
    }
    return `<path d="M${pts.join('L')}" style="fill:none;stroke:${col};stroke-width:1.6;stroke-linecap:round"/>`;
  };
  // よった いと（よこむき、ななめの すじ）
  const yarn = (x, y, len, h = 14, dir = 1, cls = 'white') => `<rect class="${cls}" x="${x}" y="${y - h / 2}" width="${len}" height="${h}" rx="${h / 2}"/>${Array.from({ length: Math.floor(len / 9) }, (_, i) => L(`M${x + 6 + i * 9} ${y + h / 2 - 1}l${dir * 6} ${-h + 2}`, 'thin s-soft')).join('')}<rect class="ln thin" x="${x}" y="${y - h / 2}" width="${len}" height="${h}" rx="${h / 2}"/>`;
  // おりもの（たて n、よこ m、ひらおり）
  const weave = (x, y, n, m, g = 14, cw = '#6a98bd', cf = '#f0e2b0') => {
    const o = [];
    for (let j = 0; j < m; j++) o.push(`<rect x="${x - 4}" y="${y + j * g + 3}" width="${n * g + 8}" height="${g - 6}" rx="3" style="fill:${cf};stroke:#8c7a4a;stroke-width:1"/>`);
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2 === 0) o.push(`<rect x="${x + i * g + 3}" y="${y + j * g - 1}" width="${g - 6}" height="${g + 2}" rx="2" style="fill:${cw};stroke:#3f6f99;stroke-width:1"/>`);
    return o.join('');
  };
  // あみものの ループ（V の れつ）
  const knit = (x, y, n, m, w = 18, h = 16, sx = 1) => {
    const o = [];
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const cx = x + i * w * sx, cy = y + j * h;
      o.push(`<path d="M${f1(cx - w * sx * 0.45)} ${cy - h * 0.7}Q${f1(cx - w * sx * 0.5)} ${cy + h * 0.5} ${cx} ${cy + h * 0.55}Q${f1(cx + w * sx * 0.5)} ${cy + h * 0.5} ${f1(cx + w * sx * 0.45)} ${cy - h * 0.7}" style="fill:none;stroke:#c9634e;stroke-width:3;stroke-linecap:round"/>`);
    }
    return o.join('');
  };
  const cottonBoll = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 30L0 10L6 30" style="fill:none;stroke:${BR};stroke-width:3"/><path d="M-22 12q-8-10 0-20q4-14 18-10q10-10 22 0q12 2 10 16q8 12-4 20q-6 10-20 6q-14 6-22-4q-12-2-4-8Z" class="white"/><path class="ln thin" d="M-22 12q-8-10 0-20q4-14 18-10q10-10 22 0q12 2 10 16q8 12-4 20q-6 10-20 6q-14 6-22-4q-12-2-4-8Z"/><path d="M-14 14l-10 8M14 14l10 8M0 18v10" style="fill:none;stroke:${BR};stroke-width:2.5"/></g>`;
  const sheep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0q-6-14 6-20q2-14 18-12q10-10 22-2q16-4 20 10q12 6 4 20q4 14-12 14q-10 8-22 2q-14 6-22-2q-16 0-14-10Z" class="white"/><path class="ln thin" d="M-30 0q-6-14 6-20q2-14 18-12q10-10 22-2q16-4 20 10q12 6 4 20q4 14-12 14q-10 8-22 2q-14 6-22-2q-16 0-14-10Z"/><ellipse cx="40" cy="-6" rx="11" ry="9" class="coal"/><circle cx="43" cy="-8" r="1.6" style="fill:#fff"/><path class="ln" d="M-16 22v16M-4 24v16M12 24v16M24 22v16"/></g>`;
  const cocoon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="13" class="white"/><ellipse class="ln thin" cx="0" cy="0" rx="22" ry="13"/><path class="ln thin s-soft" d="M-14 -6q14 8 28 0M-16 2q16 8 32 0M-12 8q12 5 24 0"/></g>`;
  const bottle = (x, y, s = 1, cls = 'glass') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M-6 -40h12v8q12 6 12 18v54q0 6-6 6h-24q-6 0-6-6v-54q0-12 12-18Z"/><path class="ln thin" d="M-6 -40h12v8q12 6 12 18v54q0 6-6 6h-24q-6 0-6-6v-54q0-12 12-18Z"/><rect class="blue" x="-8" y="-48" width="16" height="8" rx="2"/><rect class="ln thin" x="-8" y="-48" width="16" height="8" rx="2"/><rect class="pale" x="-17" y="0" width="34" height="18"/><rect class="ln thin" x="-17" y="0" width="34" height="18"/></g>`;
  const tag = (x, y, w, h, lines) => `${box(x, y, w, h, 'white', 3)}${lines.map((s, i) => T(x + w / 2, y + 20 + i * 18, s, 'tx-s')).join('')}`;

  // ================= きほん =================
  F['clothes-basics'] = {
    alt: 'ふくの ぬのには、いとの わっかを つなげた あみもの（ティーシャツ）と、たて いとと よこ いとを くんだ おりもの（ジーンズ）が ある',
    box: '0 0 320 200',
    svg: `
      ${tee(80, 30, 1.25, 'pink')}${jeans(240, 22, 1.05)}
      <circle cx="80" cy="96" r="30" class="white"/>${knit(68, 87, 3, 2, 12, 12)}<circle class="ln thin" cx="80" cy="96" r="30"/>
      <circle cx="240" cy="96" r="30" class="white"/>${weave(226, 82, 3, 3, 10)}<circle class="ln thin" cx="240" cy="96" r="30"/>
      ${T(80, 168, 'あみもの', 'tx')}${T(80, 186, 'わっかを つなぐ', 'tx-s')}
      ${T(240, 168, 'おりもの', 'tx')}${T(240, 186, 'たてと よこを くむ', 'tx-s')}`,
  };

  F['cb-chain'] = {
    alt: 'ほそい せんいを たばねて よると いとに なり、いとを くむと ぬのに なり、ぬのを ぬいあわせると ふくに なる',
    box: '0 0 320 150',
    svg: `
      ${[0, 1, 2, 3, 4].map(i => fib(18, 50 + i * 9, 46, -0.1 + i * 0.05)).join('')}
      ${A('M72 70h14')}
      ${yarn(92, 70, 58, 12, 1)}
      ${A('M156 70h14')}
      ${box(176, 44, 52, 52, 'white', 2)}${weave(180, 48, 3, 3, 15)}
      ${A('M234 70h14')}
      ${tee(282, 42, 0.68, 'pink')}
      ${T(42, 118, 'せんい', 'tx-s')}${T(121, 118, 'いと', 'tx-s')}${T(202, 118, 'ぬの', 'tx-s')}${T(282, 118, 'ふく', 'tx-s')}
      ${T(160, 142, 'ほそい → ながい → ひらたい → かたち', 'tx-s')}`,
  };

  F['cb-staple-filament'] = {
    alt: 'わたの せんいは 1ぽん 2〜4センチほどの みじかい け。きぬは まゆ 1つが 1ぽんの いとで、ながさ 1300〜1500メートル',
    box: '0 0 320 204',
    svg: `
      ${T(80, 22, 'わた：みじかい', 'tx')}
      ${[0, 1, 2, 3, 4, 5].map(i => fib(30 + (i % 2) * 30, 46 + i * 12, 40, 0.05 * (i % 3))).join('')}
      ${L('M30 132h40', 'thin')}${L('M30 127v10M70 127v10', 'thin')}${T(50, 152, '2〜4センチ', 'tx-s')}
      ${T(240, 22, 'きぬ：ながい 1ぽん', 'tx')}
      ${cocoon(200, 90, 1.1)}
      <path d="M222 90C250 70 300 80 290 110S220 130 250 150S310 160 300 172" style="fill:none;stroke:#8c939b;stroke-width:1.6"/>
      ${T(244, 192, 'まゆ 1つで 1300〜1500メートル', 'tx-s')}
      ${L('M160 30v130', 'thin s-soft')}`,
  };

  F['cb-twist'] = {
    alt: 'みじかい せんいを ならべた だけでは ばらばら。むきを そろえて ほそく のばし、ねじる（よりを かける）と いとに なる',
    box: '0 0 320 170',
    svg: `
      ${[0, 1, 2, 3, 4, 5, 6].map(i => fib(20 + (i % 3) * 14, 40 + i * 8, 44, -0.3 + (i % 4) * 0.2)).join('')}
      ${T(54, 120, 'ばらばら', 'tx-s')}
      ${A('M104 70h16')}
      ${[0, 1, 2, 3, 4].map(i => fib(126 + (i % 2) * 12, 58 + i * 6, 52, 0)).join('')}
      ${T(158, 120, 'むきを そろえる', 'tx-s')}
      ${A('M196 70h16')}
      ${yarn(218, 70, 84, 14, 1)}
      <path d="M260 46a14 8 0 1 1 -1 0" style="fill:none;stroke:${OR};stroke-width:2.5" marker-end="url(#ah)"/>
      ${T(260, 120, 'ねじる＝より', 'tx-s')}
      ${T(160, 156, 'よると、せんいが こすれあって ぬけにくい', 'tx-s')}`,
  };

  F['cb-twist-friction'] = {
    alt: 'よらない いとは せんいの ふれあう ところが すこしで、ひっぱると すべって ぬける。よった いとは ふれあう ところが おおきく、まさつで ほどけない',
    box: '0 0 320 200',
    svg: `
      ${T(80, 22, 'よらない', 'tx')}
      ${fib(30, 60, 70, 0)}${fib(60, 66, 70, 0, '#6a98bd')}
      <circle cx="82" cy="63" r="8" style="fill:none;stroke:${RD};stroke-width:1.6"/>
      ${pull('M24 60h-14')}${pull('M136 66h14')}
      ${T(80, 100, 'ふれる ところが すこし', 'tx-s')}${T(80, 118, '→ すべって ぬける', 'tx-s')}
      ${T(240, 22, 'よった', 'tx')}
      <path d="M190 54C205 74 220 50 235 70S265 52 290 72" style="fill:none;stroke:#8c939b;stroke-width:2"/>
      <path d="M190 72C205 52 220 76 235 56S265 74 290 54" style="fill:none;stroke:#6a98bd;stroke-width:2"/>
      <rect x="196" y="50" width="88" height="26" rx="10" style="fill:none;stroke:${RD};stroke-width:1.6;stroke-dasharray:3 3"/>
      ${pull('M184 63h-14')}${pull('M296 63h14')}
      ${T(240, 100, 'ふれる ところが おおきい', 'tx-s')}${T(240, 118, '→ まさつで ほどけない', 'tx-s')}
      ${L('M160 30v100', 'thin s-soft')}
      ${T(160, 160, 'よると つよく なるのは、ある', 'tx-s')}${T(160, 178, 'より ぐあいまで（2022ねんの じっけん）', 'tx-s')}`,
  };

  F['cb-sz'] = {
    alt: 'よる むきには 2つ ある。みぎよりの エスより と、ひだりよりの ゼットより',
    box: '0 0 320 190',
    svg: `
      ${[[90, 1], [230, -1]].map(([x, d]) => `<rect class="white" x="${x - 13}" y="30" width="26" height="124" rx="13"/>${Array.from({ length: 11 }, (_, i) => L(`M${x - 11} ${40 + i * 10 - d * 6}L${x + 11} ${40 + i * 10 + d * 6}`, 'thin s-soft')).join('')}<rect class="ln thin" x="${x - 13}" y="30" width="26" height="124" rx="13"/>`).join('')}

      ${T(90, 180, 'エスより（みぎ）', 'tx-s')}${T(230, 180, 'ゼットより（ひだり）', 'tx-s')}`,
  };

  F['cb-woven'] = {
    alt: 'おりものは、はたに はった たて いとに、よこ いとを うえ・した・うえ・したと くぐらせて つくる',
    box: '0 0 320 190',
    svg: `
      ${L('M60 30h200M60 160h200', 'ln')}
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${74 + i * 17} 30V160" style="stroke:#6a98bd;stroke-width:4"/>`).join('')}
      ${weave(70, 96, 11, 4, 17)}
      <path d="M60 86C80 80 90 92 110 86S150 80 170 86" style="fill:none;stroke:#b0835a;stroke-width:4;stroke-dasharray:14 6"/>
      ${pull('M178 86h40', OR, 2.5)}
      ${T(36, 60, 'たて', 'tx-s')}${T(36, 74, 'いと', 'tx-s')}
      ${T(286, 120, 'よこ', 'tx-s')}${T(286, 134, 'いと', 'tx-s')}
      ${T(160, 182, 'たてと よこが ちょっかくに まじわる', 'tx-s')}`,
  };

  // 3つの おりかた
  const twill = (x, y, n, g = 12) => {
    const o = [`<rect x="${x}" y="${y}" width="${n * g}" height="${n * g}" style="fill:#f0e2b0"/>`];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if ((i + j) % 3 !== 0) o.push(`<rect x="${x + i * g + 1}" y="${y + j * g + 1}" width="${g - 2}" height="${g - 2}" style="fill:#6a98bd"/>`);
    return o.join('');
  };
  const satin = (x, y, n, g = 12) => {
    const o = [`<rect x="${x}" y="${y}" width="${n * g}" height="${n * g}" style="fill:#6a98bd"/>`];
    for (let j = 0; j < n; j++) o.push(`<rect x="${x + ((j * 2) % n) * g + 1}" y="${y + j * g + 1}" width="${g - 2}" height="${g - 2}" style="fill:#f0e2b0"/>`);
    return o.join('');
  };
  const plain = (x, y, n, g = 12) => {
    const o = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) o.push(`<rect x="${x + i * g}" y="${y + j * g}" width="${g}" height="${g}" style="fill:${(i + j) % 2 ? '#f0e2b0' : '#6a98bd'}"/>`);
    return o.join('');
  };
  F['cb-weaves'] = {
    alt: 'きほんの 3つの おりかた。ひらおりは こうしもよう、あやおりは ななめの すじ（デニム）、しゅすおりは ながい いとの めんが ならぶ',
    box: '0 0 320 170',
    svg: `
      ${plain(20, 30, 7)}${L('M20 30h84v84h-84Z')}
      ${twill(118, 30, 7)}${L('M118 30h84v84h-84Z')}
      ${satin(216, 30, 7)}${L('M216 30h84v84h-84Z')}
      ${T(62, 136, 'ひらおり', 'tx')}${T(62, 154, 'こうし', 'tx-s')}
      ${T(160, 136, 'あやおり', 'tx')}${T(160, 154, 'ななめの すじ', 'tx-s')}
      ${T(258, 136, 'しゅすおり', 'tx')}${T(258, 154, 'ながく うく', 'tx-s')}`,
  };

  F['cb-bias'] = {
    alt: 'おりものは たてや よこに ひっぱっても ほとんど のびないが、ななめ（バイアス）に ひっぱると しかくが ひしがたに つぶれて のびる',
    box: '0 0 320 200',
    svg: `
      <g>${Array.from({ length: 6 }, (_, i) => L(`M${30 + i * 16} 50v80M30 ${50 + i * 16}h80`, 'thin')).join('')}</g>
      ${pull('M28 90h-16')}${pull('M112 90h16')}
      ${T(70, 156, 'よこ：のびない', 'tx-s')}
      <g transform="translate(240 90)">${Array.from({ length: 6 }, (_, i) => {
        const a = [-28, -14], b = [28, -14];
        return L(`M${f1(-56 + i * 11.2 + 0)} ${f1(0 - i * 11.2 * 0.5)}l${56} ${28}`, 'thin') + L(`M${f1(-56 + i * 11.2)} ${f1(0 + i * 11.2 * 0.5)}l${56} ${-28}`, 'thin');
      }).join('')}</g>
      ${pull('M178 90h-16')}${pull('M302 90h16')}
      ${T(240, 156, 'ななめ：のびる', 'tx-s')}
      ${T(160, 186, 'しかくが ひしがたに つぶれる', 'tx-s')}`,
  };

  F['cb-knit-loop'] = {
    alt: 'あみものは いとの わっかを つなげて いる。ひっぱると まるい わっかが ほそながく のびて、はなすと もどる',
    box: '0 0 320 180',
    svg: `
      ${knit(36, 50, 4, 4, 20, 18)}
      ${T(66, 150, 'ふだん', 'tx-s')}
      ${A('M118 90h20')}
      ${knit(176, 50, 4, 4, 20, 18, 1.55)}
      ${pull('M156 90h-10')}${pull('M296 90h12')}
      ${T(226, 150, 'ひっぱると わっかが のびる', 'tx-s')}
      ${T(160, 172, 'はなすと もどる', 'tx-s')}`,
  };

  F['cb-tshirt-shirt'] = {
    alt: 'あみものの ティーシャツは わっかが のびるので あたまから かぶれる。おりものの ジーンズは のびる せんいが なければ ほとんど のびない',
    box: '0 0 320 200',
    svg: `
      ${tee(80, 50, 1.2, 'pink')}
      <circle cx="80" cy="34" r="13" class="pale"/><circle class="ln thin" cx="80" cy="34" r="13"/>
      ${pull('M44 70h-20')}${pull('M116 70h20')}
      ${T(80, 158, 'ティーシャツ', 'tx')}${T(80, 176, 'あみもの：よく のびる', 'tx-s')}
      ${jeans(240, 40, 1.05)}
      ${pull('M206 90h-10', '#8c939b')}${pull('M274 90h10', '#8c939b')}
      ${T(240, 158, 'ジーンズ', 'tx')}${T(240, 176, 'おりもの：のびにくい', 'tx-s')}`,
  };

  F['cb-nonwoven'] = {
    alt: 'ふしょくふは いとに しないで、せんいを うすい シートに して くっつけた ぬの。えりの しんじに つかわれる',
    box: '0 0 320 180',
    svg: `
      ${box(24, 34, 140, 90, 'white', 4)}
      ${Array.from({ length: 30 }, (_, i) => { const a = (i * 2.399) % 6.283; return fib(f1(60 + (i % 6) * 16 + 10 * Math.cos(a)), f1(56 + Math.floor(i / 6) * 11 + 6 * Math.sin(a)), 24, a); }).join('')}
      ${T(94, 146, 'せんいを かさねて くっつける', 'tx-s')}${T(94, 164, '（いとに しない）', 'tx-s')}
      <path class="white" d="M214 60l26 18l26-18l20 14l-14 34h-64l-14-34Z"/><path class="ln thin" d="M214 60l26 18l26-18l20 14l-14 34h-64l-14-34Z"/>
      <path class="pale" d="M220 66l20 14l20-14l10 8l-30 14l-30-14Z"/><path class="ln thin" d="M220 66l20 14l20-14l10 8l-30 14l-30-14Z"/>
      ${A('M282 132l-18-48')}${T(240, 146, 'えりの なかの しんじ', 'tx-s')}`,
  };

  F['cb-air'] = {
    alt: 'ぬのや わたの すきまに うごかない くうきが たまると、からだの あたたかさが にげにくい',
    box: '0 0 320 190',
    svg: `
      <rect x="20" y="130" width="280" height="40" class="pale"/>${T(160, 156, 'からだ（あたたかい）', 'tx-s')}
      <rect x="20" y="50" width="280" height="80" class="glass"/>
      ${Array.from({ length: 30 }, (_, i) => fib(26 + ((i * 41) % 250), 56 + ((i * 17) % 66), 30, (i * 0.9) % 3.1, '#7d7b74')).join('')}
      ${L('M20 50h280M20 130h280', 'thin')}
      ${T(160, 40, 'うごかない くうきの そう', 'tx')}
      <path d="M80 136v-14" style="stroke:${RD};stroke-width:3"/><path d="M80 116l0-6" style="stroke:${RD};stroke-width:3;stroke-dasharray:2 3"/>
      <path d="M240 136v-14" style="stroke:${RD};stroke-width:3"/><path d="M240 116l0-6" style="stroke:${RD};stroke-width:3;stroke-dasharray:2 3"/>
      ${T(160, 186, 'ねつが そとへ にげにくい', 'tx-s')}`,
  };

  const bar = (x, y, w, h, col) => `<rect x="${x}" y="${y}" width="${f1(w)}" height="${h}" rx="3" style="fill:${col}"/><rect class="ln thin" x="${x}" y="${y}" width="${f1(Math.max(w, 1))}" height="${h}" rx="3"/>`;
  F['cb-conduct'] = {
    alt: 'ねつの つたわりやすさ。くうき 0.0257、けおりもの 0.040、みず 0.602。みずは くうきの やく 23ばい ねつを つたえる',
    box: '0 0 320 170',
    svg: `
      ${[['くうき', 0.0257, '#cde2e8'], ['けおりもの', 0.040, '#f0e2b0'], ['みず', 0.602, BL]].map(([n, v, c], i) => `${T(76, 48 + i * 40, n, 'tx-s', 'end')}${bar(84, 34 + i * 40, v / 0.602 * 170, 20, c)}${T(f1(92 + v / 0.602 * 170), 48 + i * 40, String(v), 'tx-s', 'start')}`).join('')}
      ${T(160, 160, 'みずは くうきの やく 23ばい つたえる', 'tx-s')}`,
  };

  F['clothes-cb-look'] = {
    alt: 'ティーシャツの すそを ちかくで みると、おもては ブイの じが たてに ならび、うらは よこながの こぶが ならぶ',
    box: '0 0 320 216',
    svg: `
      ${tee(160, 30, 0.9, 'pink')}
      <circle cx="160" cy="88" r="6" style="fill:none;stroke:${OR};stroke-width:2"/>
      ${A('M150 96l-50 20')}${A('M170 96l50 20')}
      <circle cx="70" cy="146" r="34" class="white"/>${knit(56, 138, 3, 2, 14, 13)}<circle class="ln thin" cx="70" cy="146" r="34"/>
      <circle cx="250" cy="146" r="34" class="white"/>${Array.from({ length: 6 }, (_, k) => `<ellipse cx="${236 + (k % 3) * 14 + ((k / 3 | 0) % 2) * 7 - 3}" cy="${140 + (k / 3 | 0) * 13}" rx="6" ry="3.5" style="fill:none;stroke:#c9634e;stroke-width:2.6"/>`).join('')}<circle class="ln thin" cx="250" cy="146" r="34"/>
      ${T(70, 204, 'おもて：ブイが たて', 'tx-s')}${T(250, 204, 'うら：よこの こぶ', 'tx-s')}`,
  };

  // ================= なにでできてる =================
  F['clothes-fibers'] = {
    alt: 'ふくの いとは、わたの たねの けや、ひつじの けや、ペットボトルと おなじ ポリエステルから できて いる',
    box: '0 0 320 200',
    svg: `
      ${tee(160, 60, 1.1, 'pink')}
      ${box(150, 80, 22, 26, 'white', 2)}
      ${cottonBoll(52, 60, 0.9)}${T(52, 116, 'わた', 'tx-s')}
      ${sheep(54, 160, 0.55)}${T(54, 196, 'ひつじの け', 'tx-s')}
      ${bottle(270, 88, 0.9)}${T(268, 150, 'ペットボトルと', 'tx-s')}${T(268, 166, 'おなじ', 'tx-s')}${T(268, 182, 'ポリエステル', 'tx-s')}
      ${A('M88 66l40 16')}${A('M92 150l36-24')}${A('M246 96l-40 0')}
      ${T(160, 160, 'タグ', 'tx-s')}`,
  };

  F['cf-classes'] = {
    alt: 'せんいの なかま。てんねん せんい（しょくぶつ：わた・あさ、どうぶつ：け・きぬ）と、かがく せんい（さいせい：レーヨン、はんごうせい：アセテート、ごうせい：ポリエステル・ナイロン・アクリル）',
    box: '0 0 320 210',
    svg: `
      ${box(20, 16, 130, 30, 'green')}${T(85, 36, 'てんねん せんい', 'tx-w')}
      ${box(170, 16, 130, 30, 'blue')}${T(235, 36, 'かがく せんい', 'tx-w')}
      ${L('M85 46v16M50 62h70M50 62v10M120 62v10M235 46v16M196 62h78M196 62v10M274 62v10')}
      ${box(16, 72, 68, 26)}${T(50, 90, 'しょくぶつ', 'tx-s')}
      ${box(88, 72, 64, 26)}${T(120, 90, 'どうぶつ', 'tx-s')}
      ${box(166, 72, 60, 26)}${T(196, 90, 'き から', 'tx-s')}
      ${box(234, 72, 80, 26)}${T(274, 90, 'せきゆ から', 'tx-s')}
      ${cottonBoll(34, 128, 0.5)}${T(50, 166, 'わた・あさ', 'tx-s')}
      ${cocoon(122, 128, 0.7)}${T(120, 166, 'け・きぬ', 'tx-s')}
      <path class="green" d="M196 108l-14 26h28Z"/><rect class="brown" x="192" y="134" width="8" height="12"/>${T(192, 166, 'レーヨン', 'tx-s')}${T(192, 182, 'アセテート', 'tx-s')}
      ${bottle(274, 136, 0.45)}${T(276, 166, 'ポリエステル', 'tx-s')}${T(276, 182, 'ナイロンなど', 'tx-s')}`,
  };

  F['cf-share'] = {
    alt: '2024ねんに せかいで つくられた せんいは やく 1おく3200まんトン。ポリエステル 59パーセント、わた やく 19パーセント、きから つくる せんい 6パーセント、ナイロン 5パーセント',
    box: '0 0 320 170',
    svg: `
      ${[[59, BL, 'ポリエステル 59%'], [19, '#f0e2b0', 'わた 19%'], [6, GR, 'き 6%'], [5, '#8f83bf', 'ナイロン 5%'], [11, '#c9c7bf', '']].reduce((acc, [v, c, n]) => {
        const x = acc.x, w = v / 100 * 280;
        acc.s += `<rect x="${f1(x)}" y="50" width="${f1(w)}" height="40" style="fill:${c}"/>`;
        acc.x += w; return acc;
      }, { x: 20, s: '' }).s}
      ${L('M20 50h280v40h-280Z')}
      ${T(102, 76, 'ポリエステル 59%', 'tx-w')}
      ${T(218, 112, 'わた 19%', 'tx-s')}${A('M218 100v-6')}
      ${T(268, 130, 'き 6%・ナイロン 5%', 'tx-s')}${A('M268 118l-4-24')}
      ${T(160, 30, '2024ねん せかいの せんい やく 1おく3200まんトン', 'tx-s')}
      ${T(160, 160, 'きぬは やく 0.1%', 'tx-s')}`,
  };

  F['cf-recycled'] = {
    alt: 'ポリエステルの うち、ペットボトルなどから つくりなおした リサイクル ポリエステルは やく 12パーセント。のこりは あたらしく せきゆから つくって いる',
    box: '0 0 320 150',
    svg: `
      <rect x="20" y="50" width="280" height="40" style="fill:${BL}"/><rect x="20" y="50" width="${f1(280 * 0.12)}" height="40" style="fill:${GR}"/>${L('M20 50h280v40h-280Z')}
      ${T(36, 112, 'リサイクル やく 12%', 'tx-s', 'start')}${A('M36 100v-8')}
      ${T(200, 76, 'あたらしく つくる', 'tx-w')}
      ${T(160, 32, 'ポリエステル（2024ねん）', 'tx-s')}
      ${bottle(270, 128, 0.32)}${T(250, 140, 'つかいおわった ボトルなど', 'tx-s', 'end')}`,
  };

  F['cf-cotton'] = {
    alt: 'わたの せんいは、わたの たねの ひょうめんから はえる 1ぽんの け。1つの たねから 1まん〜2まんぼん はえる',
    box: '0 0 320 190',
    svg: `
      ${cottonBoll(70, 90, 1.4)}${T(70, 160, 'わたの み', 'tx-s')}
      ${A('M130 90h30')}
      <ellipse cx="236" cy="96" rx="20" ry="13" class="brown"/><ellipse class="ln thin" cx="236" cy="96" rx="20" ry="13"/>
      ${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `<path d="M${f1(236 + 20 * Math.cos(a))} ${f1(96 + 13 * Math.sin(a))}q${f1(18 * Math.cos(a + 0.4))} ${f1(18 * Math.sin(a + 0.4))} ${f1(40 * Math.cos(a))} ${f1(40 * Math.sin(a))}" style="fill:none;stroke:#9a978d;stroke-width:1.2"/>`; }).join('')}
      ${T(236, 160, 'たね＋け（1ぽん＝1つの さいぼう）', 'tx-s')}
      ${T(236, 178, '1つの たねに 1まん〜2まんぼん', 'tx-s')}`,
  };

  F['cf-wool'] = {
    alt: 'けいと（ウール）は ひつじの け。おもに ケラチンと いう たんぱくしつで、ひとの かみの けや つめと おなじ なかま',
    box: '0 0 320 180',
    svg: `
      ${sheep(80, 90, 1)}
      ${A('M150 90h30')}
      <circle cx="250" cy="70" r="22" class="pale"/><circle class="ln thin" cx="250" cy="70" r="22"/><path class="coal" d="M228 66q4-24 22-24q18 0 22 24q-6-12-22-12q-16 0-22 12Z"/>
      <path class="ln thin" d="M244 76h2M254 76h2M245 84q5 3 10 0"/>
      ${T(250, 160, 'ケラチン：かみの けや', 'tx-s')}${T(250, 176, 'つめと おなじ なかま', 'tx-s')}
      ${T(80, 160, 'ひつじの け', 'tx-s')}`,
  };

  F['cf-silk'] = {
    alt: 'きぬは かいこが まゆを つくる ときに はきだす いと。まゆ 1つが 1ぽんの いとで、ながさ 1300〜1500メートル',
    box: '0 0 320 170',
    svg: `
      <path class="white" d="M30 110q10-22 30-20q20-2 30 14q8 12 0 16h-56q-8-2-4-10Z"/><path class="ln thin" d="M30 110q10-22 30-20q20-2 30 14q8 12 0 16h-56q-8-2-4-10Z"/>${L('M44 106v12M58 104v14M72 106v12', 'thin s-soft')}
      ${T(60, 146, 'かいこ', 'tx-s')}
      ${cocoon(150, 100, 1.3)}${T(150, 146, 'まゆ', 'tx-s')}
      <path d="M178 100C200 60 230 130 250 80S290 120 300 60" style="fill:none;stroke:#8c939b;stroke-width:1.8"/>
      ${T(244, 36, '1ぽんで 1300〜1500メートル', 'tx-s')}`,
  };

  F['cf-rayon'] = {
    alt: 'レーヨンは、きの パルプの セルロースを とかして どろりと した えき（ビスコース）に し、ちいさな あなから かためる えきの なかへ おしだして つくる',
    box: '0 0 320 190',
    svg: `
      <path class="green" d="M40 40l-22 46h44Z"/><path class="ln thin" d="M40 40l-22 46h44Z"/><rect class="brown" x="35" y="86" width="10" height="18"/>
      ${T(40, 124, 'き', 'tx-s')}
      ${A('M66 76h18')}
      ${box(90, 60, 50, 36, 'white', 3)}${T(115, 82, 'パルプ', 'tx-s')}
      ${A('M146 76h18')}
      <path class="pale" d="M164 46h62v40l-24 14h-14l-24-14Z"/><path class="ln thin" d="M164 46h62v40l-24 14h-14l-24-14Z"/>
      ${T(195, 66, 'ビスコース', 'tx-s')}
      ${box(150, 130, 120, 44, 'glass', 4)}${T(210, 186, 'かためる えき', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<path d="M${190 + i * 4} 100V150Q${190 + i * 4} 160 ${240 + i * 4} 160H${284}" style="fill:none;stroke:#7d7b74;stroke-width:1.2"/>`).join('')}
      ${T(290, 152, 'いと', 'tx-s')}`,
  };

  F['cf-pet-chain'] = {
    alt: 'ポリエステルの げんりょうを たどると、せきゆの ナフサ → キシレンと エチレン → テレフタルさんと エチレングリコール → つなげて ポリエステル（ペット）',
    box: '0 0 320 230',
    svg: `
      ${box(110, 10, 100, 28, 'brown')}${T(160, 29, 'せきゆ：ナフサ', 'tx-w')}
      ${L('M160 38v10M80 48h160M80 48v10M240 48v10')}
      ${box(30, 58, 100, 28)}${T(80, 77, 'キシレン', 'tx-s')}
      ${box(190, 58, 100, 28)}${T(240, 77, 'エチレン', 'tx-s')}
      ${A('M80 88v14')}${A('M240 88v14')}
      ${box(20, 106, 120, 28)}${T(80, 125, 'テレフタルさん', 'tx-s')}
      ${box(180, 106, 120, 28)}${T(240, 125, 'エチレングリコール', 'tx-s')}
      ${L('M80 134v12M240 134v12M80 146h160M160 146v10')}${A('M160 152v6')}
      ${box(60, 162, 200, 30, 'blue')}${T(160, 182, 'ポリエステル（ペット）', 'tx-w')}
      ${T(160, 216, 'つなげる（しゅくごう じゅうごう）', 'tx-s')}`,
  };

  F['cf-bottle-to-shirt'] = {
    alt: 'ペットボトルと ふくの ポリエステルは おなじ ペットと いう ざいりょう。あつめた ボトルは さぎょうぎや シャツや カーテンにも うまれかわる',
    box: '0 0 320 170',
    svg: `
      ${bottle(50, 80, 1)}${T(50, 150, 'ペットボトル', 'tx-s')}
      ${A('M82 80h20')}
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${112 + (i % 3) * 14}" y="${64 + Math.floor(i / 3) * 12}" width="10" height="7" rx="1" transform="rotate(${(i * 23) % 40 - 20} ${117 + (i % 3) * 14} ${67 + Math.floor(i / 3) * 12})" style="fill:#cde2e8;stroke:#6a98bd;stroke-width:1"/>`).join('')}
      ${T(132, 150, 'こまかく して', 'tx-s')}
      ${A('M166 80h20')}
      ${yarn(192, 80, 36, 10, 1, 'blue')}
      ${A('M232 80h12')}
      ${tee(282, 52, 0.62, 'blue')}${T(270, 150, 'シャツや カーテン', 'tx-s')}`,
  };

  F['cf-spinneret'] = {
    alt: 'ねつで とかした ポリエステルを、すうじっこから ひゃくすうじっこの あなが あいた くちがねから おしだして ひきのばし、たばねて いとに する',
    box: '0 0 320 200',
    svg: `
      <path class="blue" d="M70 20h180v40h-180Z" opacity=".75"/><path class="ln thin" d="M70 20h180v40h-180Z"/>${T(160, 44, 'とけた ポリエステル', 'tx-w')}
      <rect class="gray" x="100" y="60" width="120" height="14"/><rect class="ln thin" x="100" y="60" width="120" height="14"/>
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="${116 + i * 11}" cy="67" r="2.4" class="coal"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${116 + i * 11} 74Q${116 + i * 11} 130 ${152 + i * 2} 168" style="fill:none;stroke:#6a98bd;stroke-width:1.4"/>`).join('')}
      ${A('M236 86l-16-10')}${T(226, 104, 'くちがね（あなが たくさん）', 'tx-s', 'start')}
      ${T(160, 190, 'たばねて ながい いとに', 'tx-s')}`,
  };

  F['cf-moisture'] = {
    alt: 'せんいが ふくむ みずの わりあい（こうてい すいぶんりつ）。け 15、きぬ・レーヨン 11、わた 8.5、ナイロン 4.5、アクリル 2.0、ポリエステル 0.4',
    box: '0 0 320 220',
    svg: `
      ${[['け', 15], ['きぬ・レーヨン', 11], ['わた', 8.5], ['ナイロン', 4.5], ['アクリル', 2.0], ['ポリエステル', 0.4]].map(([n, v], i) => `${T(110, 40 + i * 28, n, 'tx-s', 'end')}${bar(118, 27 + i * 28, v / 15 * 160, 18, '#cde2e8')}${T(f1(124 + v / 15 * 160), 40 + i * 28, String(v), 'tx-s', 'start')}`).join('')}
      ${T(160, 206, 'パーセント（ポリエステルは ほとんど すわない）', 'tx-s')}`,
  };

  F['cf-label'] = {
    alt: 'ふくの タグには、つかった せんいの なまえと わりあいを パーセントで かく。あらいかたの しるしも のる',
    box: '0 0 320 200',
    svg: `
      ${box(90, 20, 140, 160, 'white', 4)}
      ${T(160, 52, 'めん　60%', 'tx')}${T(160, 76, 'ポリエステル　40%', 'tx')}
      ${L('M106 92h108', 'thin s-soft')}
      ${[0, 1, 2, 3].map(i => `<rect x="${110 + i * 26}" y="104" width="20" height="20" rx="3" class="white"/><rect class="ln thin" x="${110 + i * 26}" y="104" width="20" height="20" rx="3"/>`).join('')}
      <path class="ln thin" d="M113 112h14l-2 8h-10ZM138 120l7-12l7 12ZM166 108h12v12h-12ZM188 118h16M190 112l12 0l2 6"/>
      ${T(160, 148, 'あらいかたの しるし', 'tx-s')}
      ${A('M262 64h-30')}${T(268, 58, 'ぜんぶの', 'tx-s', 'start')}${T(268, 74, 'せんいと %', 'tx-s', 'start')}`,
  };

  F['cf-look'] = {
    alt: 'たいそうふく、ティーシャツ、セーター、くつしたの タグを、みる まえに よそうしてから よむ',
    box: '0 0 320 180',
    svg: `
      ${tee(50, 40, 0.75, 'white')}${tee(130, 40, 0.75, 'pink')}
      <path class="green" d="M190 40h50l10 60h-70Z"/><path class="ln thin" d="M190 40h50l10 60h-70Z"/>
      <path class="yellow" d="M270 40h18v50q0 10 10 12l6 2v10h-34Z"/><path class="ln thin" d="M270 40h18v50q0 10 10 12l6 2v10h-34Z"/>
      ${[50, 130, 215, 282].map(x => `${box(x - 9, 58, 18, 20, 'white', 2)}${T(x, 112, '？', 'tx-b')}`).join('')}
      ${T(160, 150, 'わたが おおい？ ポリエステルが おおい？', 'tx-s')}
      ${T(160, 168, 'よそうしてから タグを みる', 'tx-s')}`,
  };
})();
