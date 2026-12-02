// いびき（2）：きほん（ほねの ない くだ・ぬのの はた・おとの たかさ）、れきし（ピクウィック → よるの きろく → シーパップ）、
// ことば（いびき する → いびきを かく、鼾＝鼻＋干、スノア）、はなの みじかい いぬ。いろの やくそくは figures-snoring.js と おなじ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    skin: '#f3d9c2', skinD: '#e8c3a6', hair: '#4a3b30', hairM: '#6b4f3a', air: '#dcecf1', airL: '#6a98bd',
    tongue: '#e3aab2', palate: '#c9727e', tonsil: '#a99bd6', tonsilL: '#8f83bf', sound: '#e09d62',
    bed: '#f0e2b0', blanket: '#6a98bd', blanket2: '#2e8a63', pillow: '#ffffff', arrow: '#8a8f94', red: '#c9634e', pj: '#8fbf8f'
  };
  const ln = d => `<path class="ln thin" vector-effect="non-scaling-stroke" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const A = (d, c = C.arrow, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const dash = d => `<path d="${d}" style="fill:none;stroke:#7a786f;stroke-width:1.1;stroke-dasharray:2 3"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#2e8a63"/><path d="M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.35}l${r * 0.6} ${-r * 0.7}" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  // ふるえの ギザギザ
  const zig = (x, y, n = 3, c = C.sound) => `<path d="M${x} ${y}${Array.from({ length: n }, (_, i) => `l4 ${i % 2 ? 5 : -5}`).join('')}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  // おとの わ
  const waves = (x, y, k = 3, c = C.sound, s = 1) => Array.from({ length: k }, (_, i) => `<path d="M${x + (6 + i * 6) * s} ${y - (6 + i * 4) * s}Q${x + (11 + i * 7) * s} ${y} ${x + (6 + i * 6) * s} ${y + (6 + i * 4) * s}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`).join('');

  // あたまの だんめん（よこ・みぎむき）。x,y は まんなか。
  // o.sleep: 0 おきて いる / 1 ねむって いる / 2 ふさがる。o.ton: へんとう・アデノイドの おおきさ。o.flow: いきの やじるし。o.vib: ふるえ
  const headCut = (x, y, s = 1, o = {}) => {
    const { sleep = 0, ton = 1, flow = false, vib = false, label = false } = o;
    const shift = [0, -9, -14][sleep];
    const droop = [0, 5, 7][sleep];
    const head = 'M-40 80L-44 40Q-72 8 -66 -40Q-60 -92 0 -94Q48 -94 54 -52L56 -36Q68 -24 66 -17Q62 -12 54 -12L55 -2Q60 4 55 10Q60 16 53 22Q48 34 34 37L16 40L16 80Z';
    const air = 'M58 -17L55 -30L-6 -32Q-20 -30 -20 -16L-20 80L0 80L0 20L8 -12L52 -12Z';
    const tongue = `M50 -4Q30 -12 10 -8Q-2 -2 -2 20Q-2 50 4 80L16 80L16 40Q32 36 42 24Q52 12 50 -4Z`;
    const palate = `M10 -12Q-2 -10 ${-6 - droop} ${2 + droop}`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape(head, C.skin)}
      <path d="${air}" style="fill:${C.air}"/>
      <path d="M-66 -40Q-60 -92 0 -94Q48 -94 54 -52Q34 -78 0 -76Q-42 -74 -66 -40Z" style="fill:${C.hair}"/>
      <circle cx="34" cy="-48" r="2.6" class="coal"/>
      <ellipse cx="-12" cy="-30" rx="${8 * ton}" ry="${5 * ton}" style="fill:${C.tonsil}"/>
      <g transform="translate(${shift} ${-shift * 0.15})">${shape(tongue, C.tongue)}</g>
      <ellipse cx="${-1 + shift * 0.4}" cy="10" rx="${4 * ton}" ry="${7 * ton}" style="fill:${C.tonsil}" opacity="0.95"/>
      <path d="${palate}" style="fill:none;stroke:${C.palate};stroke-width:6;stroke-linecap:round"/>
      <circle cx="${-6 - droop}" cy="${4 + droop}" r="3.4" style="fill:${C.palate}"/>
      <path d="M50 -12H12" style="stroke:#f2e6c8;stroke-width:4"/>
      ${ln('M-20 -16V80')}
      ${flow ? (() => { const ax = (-20 + (-2 + shift)) / 2; return A(`M60 -22H${ax + 4}Q${ax} -22 ${ax} -14V${sleep === 2 ? 2 : 60}`, C.airL, 2.4); })() : ''}
      ${vib ? `${zig(-24 - droop, 6, 4)}${zig(-24, 26, 3)}` : ''}
      ${sleep === 2 ? `<path d="M-19 8h${18 + shift}" style="stroke:${C.red};stroke-width:2.6;stroke-linecap:round"/>` : ''}
      ${label ? '' : ''}</g>`;
  };
  // ねて いる ひと（よこから）。side: false＝あおむけ、true＝よこむき
  const sleeper = (x, y, s = 1, side = false, hair = C.hair) => {
    const bed = `${shape('M-90 0H90V14H-90Z', C.bed)}${shape('M-90 -8Q-90 -16 -82 -16H-46Q-40 -16 -40 -8V0H-90Z', C.pillow)}`;
    if (!side) {
      return `<g transform="translate(${x} ${y}) scale(${s})">${bed}
        ${shape('M-40 0Q-38 -22 -10 -24H80Q90 -22 90 0Z', C.blanket)}
        <circle cx="-62" cy="-26" r="16" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="-62" cy="-26" r="16"/>
        <path d="M-78 -26Q-80 -10 -66 -12Q-74 -18 -76 -28Z" style="fill:${hair}"/>
        <path d="M-56 -42q3 -4 6 0" style="fill:none;stroke:#7a786f;stroke-width:1.2"/>
        <path d="M-60 -40l4 -6" style="stroke:${C.skinD};stroke-width:3;stroke-linecap:round"/>
        <path d="M-66 -34q3 2 6 0" style="fill:none;stroke:#3d3a36;stroke-width:1.4;stroke-linecap:round"/>
        <ellipse cx="-52" cy="-30" rx="2.6" ry="2" style="fill:#7a3b34"/></g>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${bed}
      ${shape('M-40 0Q-44 -30 -14 -32Q20 -40 50 -24Q86 -20 90 0Z', C.blanket2)}
      <circle cx="-62" cy="-26" r="16" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="-62" cy="-26" r="16"/>
      <path d="M-78 -26Q-80 -44 -62 -43Q-48 -42 -48 -32Q-58 -38 -70 -34Q-74 -28 -78 -26Z" style="fill:${hair}"/>
      <path d="M-60 -24q3 2 6 0" style="fill:none;stroke:#3d3a36;stroke-width:1.4;stroke-linecap:round"/>
      <path d="M-58 -16h4" style="stroke:#b36a5e;stroke-width:1.4;stroke-linecap:round"/></g>`;
  };
  // かお（しょうめん）。mood: ok / sleep / sick
  const face = (x, y, r = 14, mood = 'ok', hair = C.hair) => {
    const eyes = mood === 'ok'
      ? `<circle cx="${x - r * 0.4}" cy="${y - r * 0.05}" r="${Math.max(1.4, r * 0.11)}" class="coal"/><circle cx="${x + r * 0.4}" cy="${y - r * 0.05}" r="${Math.max(1.4, r * 0.11)}" class="coal"/>`
      : `<path d="M${x - r * 0.55} ${y - r * 0.05}q${r * 0.15} ${r * 0.12} ${r * 0.3} 0M${x + r * 0.25} ${y - r * 0.05}q${r * 0.15} ${r * 0.12} ${r * 0.3} 0" style="fill:none;stroke:#3d3a36;stroke-width:1.4;stroke-linecap:round"/>`;
    const mouth = mood === 'sleep' ? `<ellipse cx="${x}" cy="${y + r * 0.42}" rx="${r * 0.14}" ry="${r * 0.11}" style="fill:#7a3b34"/>`
      : `<path d="M${x - r * 0.3} ${y + r * 0.35}q${r * 0.3} ${r * 0.25} ${r * 0.6} 0" style="fill:none;stroke:#b36a5e;stroke-width:1.4;stroke-linecap:round"/>`;
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x}" cy="${y}" r="${r}"/>
      <path d="M${x - r} ${y}Q${x - r * 1.05} ${y - r * 1.15} ${x} ${y - r * 1.1}Q${x + r * 1.05} ${y - r * 1.15} ${x + r} ${y}Q${x + r * 0.7} ${y - r * 0.6} ${x} ${y - r * 0.62}Q${x - r * 0.7} ${y - r * 0.6} ${x - r} ${y}Z" style="fill:${hair}"/>${eyes}${mouth}`;
  };
  const kid = (x, y, s = 1, mood = 'ok', top = '#e09d62') => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-16 -2Q-18 -34 -10 -40H10Q18 -34 16 -2Z', top)}${face(0, -54, 15, mood)}</g>`;
  const bubble = (x, y, w, h, tx, ty, fill = '#ffffff') => {
    const bx = Math.max(x + 10, Math.min(x + w - 10, tx)), by = ty > y + h ? y + h : y;
    const d = `M${bx - 6} ${by}L${tx} ${ty}L${bx + 6} ${by}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${fill}"/><path d="${d}" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${ln(d)}<path d="M${bx - 5} ${by}H${bx + 5}" style="stroke:${fill};stroke-width:2.4"/>`;
  };

  // ---------- ちいさな どうぐ ----------
  const num = (x, y, n, fill = '#6a98bd') => `<circle cx="${x}" cy="${y}" r="9" style="fill:${fill}"/>${T(x, y + 4.5, n, 'tx-w')}`;
  // よこむきの くだ（x1→x2、まんなか y、ふとさ r）。pinch: まんなかの へこみ
  const tube = (x1, x2, y, r, pinch = 0, fill = C.air) => {
    const m = (x1 + x2) / 2;
    const top = `M${x1} ${y - r}C${m - 30} ${y - r} ${m - 20} ${y - r + pinch} ${m} ${y - r + pinch}C${m + 20} ${y - r + pinch} ${m + 30} ${y - r} ${x2} ${y - r}`;
    const bot = `M${x2} ${y + r}C${m + 30} ${y + r} ${m + 20} ${y + r - pinch} ${m} ${y + r - pinch}C${m - 20} ${y + r - pinch} ${m - 30} ${y + r} ${x1} ${y + r}`;
    return `<path d="${top}L${x2} ${y + r}${bot.replace(/^M[^C]+/, '')}Z" style="fill:${fill}"/>${ln(top)}${ln(bot)}`;
  };
  // ほんの え
  const book = (x, y, w, h, fill = '#b0835a', title = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>
    <path d="M${x + 6} ${y}V${y + h}" style="stroke:#00000030;stroke-width:2"/>${title ? `<rect x="${x + 12}" y="${y + h * 0.25}" width="${w - 20}" height="${h * 0.3}" rx="2" style="fill:#fbf6ea"/>` : ''}`;
  // いぬの あたま（よこ・みぎむき）。short: はなの みじかい いぬ
  const dogHead = (x, y, s = 1, short = false, fur = '#d9b48a', eyes = 'open') => {
    const snout = short
      ? 'M18 -6Q30 -8 32 4Q34 18 22 22Q10 24 4 18Z'
      : 'M14 -10Q44 -12 60 -2Q66 4 60 12Q44 18 14 16Z';
    const nose = short ? `<ellipse cx="31" cy="2" rx="4" ry="5" class="coal"/>` : `<ellipse cx="61" cy="2" rx="5" ry="4.5" class="coal"/>`;
    const eye = eyes === 'open' ? `<circle cx="6" cy="-14" r="3" class="coal"/>` : `<path d="M2 -14q4 3 8 0" style="fill:none;stroke:#3d3a36;stroke-width:1.6;stroke-linecap:round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-30 -10Q-30 -40 -2 -40Q22 -40 24 -14Q26 0 20 16Q8 30 -12 30Q-32 28 -32 8Z', fur)}
      ${shape(snout, fur)}${nose}${eye}
      ${shape('M-22 -34Q-36 -36 -38 -16Q-36 0 -26 -2Q-20 -16 -22 -34Z', short ? '#8a6a4a' : '#b0835a')}
      ${short ? `<path d="M8 -4q4 6 0 12M14 -26q6 -2 10 2" style="fill:none;stroke:#8a6a4a;stroke-width:1.4;stroke-linecap:round"/>` : ''}</g>`;
  };
  // ねて いる いぬ（よこ）
  const dogSleep = (x, y, s = 1, short = true, fur = '#d9b48a') => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-70 0Q-74 -36 -30 -40Q10 -44 30 -30Q40 -16 34 0Z', fur)}
      ${shape('M-74 -2Q-84 -10 -92 -4', 'none')}
      ${dogHead(48, -22, 0.85, short, fur, 'closed')}
      ${shape('M-40 0Q-36 -8 -20 -6Q-14 -2 -16 0Z', fur)}${shape('M10 0Q14 -8 28 -6Q34 -2 32 0Z', fur)}
      <path d="M-70 -14Q-88 -20 -84 -32" style="fill:none;stroke:#8a6a4a;stroke-width:4;stroke-linecap:round"/></g>`;
  const roundFace = (x, y, r, open = false) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.skin}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x}" cy="${y}" r="${r}"/>
      <path d="M${x - r} ${y}Q${x - r * 1.05} ${y - r * 1.15} ${x} ${y - r * 1.1}Q${x + r * 1.05} ${y - r * 1.15} ${x + r} ${y}Q${x + r * 0.7} ${y - r * 0.6} ${x} ${y - r * 0.62}Q${x - r * 0.7} ${y - r * 0.6} ${x - r} ${y}Z" style="fill:${C.hair}"/>
      <circle cx="${x - r * 0.38}" cy="${y - r * 0.08}" r="${r * 0.08}" class="coal"/><circle cx="${x + r * 0.38}" cy="${y - r * 0.08}" r="${r * 0.08}" class="coal"/>
      ${open ? `<ellipse cx="${x}" cy="${y + r * 0.45}" rx="${r * 0.32}" ry="${r * 0.3}" style="fill:#7a3b34"/><path d="M${x} ${y + r * 0.2}v${r * 0.16}" style="stroke:${C.palate};stroke-width:${r * 0.1};stroke-linecap:round"/>`
        : `<path d="M${x - r * 0.28} ${y + r * 0.4}q${r * 0.28} ${r * 0.2} ${r * 0.56} 0" style="fill:none;stroke:#b36a5e;stroke-width:1.4;stroke-linecap:round"/>`}`;

  // ================= きほん =================
  F['snoring-basics'] = {
    alt: 'あたまの だんめん。ねむって ゆるんだ のどの おくの やわらかい ところが、すう いきで ふるえて「グーッ」と なる',
    box: '0 0 320 210',
    svg: `${headCut(140, 100, 1.0, { sleep: 1, flow: true, vib: true })}
      ${waves(196, 112, 3, C.sound, 1.2)}${T(262, 104, 'グーッ', 'tx-b')}
      ${T(160, 202, 'やわらかい のどが ふるえる おと', 'tx-s')}`
  };

  F['snb-four-parts'] = {
    alt: 'あたまの だんめんで、はなの あなから こえを だす ところまでの いきの とおりみちを 4つに わける。1 はなの おく、2 くちの てんじょうの やわらかい ところの うしろ、3 くちの おく、4 したの ねもとから こえの ところまで',
    box: '0 0 320 230',
    svg: `${headCut(110, 112, 1.15, { sleep: 0, flow: true })}
      ${num(96, 80, '1')}${num(96, 112, '2')}${num(98, 142, '3')}${num(98, 182, '4')}
      ${[['1', 'はなの おく'], ['2', 'やわらかい てんじょうの うしろ'], ['3', 'くちの おく'], ['4', 'したの ねもと〜こえの ところ']].map(([n, s], i) => `${num(196, 54 + i * 40, n)}${T(210, 59 + i * 40, s, 'tx-s', 'start')}`).join('').replace('やわらかい てんじょうの うしろ', 'てんじょうの うしろ')}
      ${T(160, 222, 'はなから のどまで、1ぽんの とおりみち', 'tx-s')}`
  };

  F['snb-no-bone'] = {
    alt: 'ひだり：まわりを かたい わで ささえた くだは、そとから おされても つぶれない。みぎ：ほねの ささえが ない のどの くだは、おされると つぶれやすい',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 150, 178)}${panel(164, 6, 150, 178)}
      ${T(81, 30, 'かたい ささえ', 'tx')}${T(239, 30, 'ほねが ない のど', 'tx')}
      ${tube(20, 142, 96, 24)}${[34, 54, 74, 94, 114, 132].map(x => `<rect x="${x - 4}" y="68" width="8" height="56" rx="3" style="fill:#c9c4b8"/>`).join('')}
      ${A('M81 44V64')}${A('M81 148V128')}
      ${ok(81, 162, 9)}
      ${tube(178, 300, 96, 24, 16, C.air)}
      ${A('M239 44V72', C.red)}${A('M239 148V120', C.red)}
      ${T(239, 172, 'つぶれやすい', 'tx-s')}`
  };

  F['snb-three-jobs'] = {
    alt: 'のどの 3つの しごと。いきを する ときは ひらく、こえを だす、のみこむ ときは とじる',
    box: '0 0 320 180',
    svg: `${[0, 1, 2].map(i => panel(6 + i * 104, 6, 100, 168)).join('')}
      ${T(56, 30, 'いきを する', 'tx-s')}${T(160, 30, 'こえを だす', 'tx-s')}${T(264, 30, 'のみこむ', 'tx-s')}
      ${shape('M40 50H72V150H40Z', C.air)}${A('M56 56V140', C.airL, 2.4)}${T(56, 166, 'ひらく', 'tx-s')}
      ${shape('M144 50H176V150H144Z', C.air)}${waves(176, 90, 3, C.sound, 1)}${zig(150, 100, 4)}${T(160, 166, 'ふるわせる', 'tx-s')}
      ${shape('M248 50H280V96Q264 104 248 96Z', C.air)}${shape('M248 116Q264 108 280 116V150H248Z', C.air)}
      <circle cx="264" cy="76" r="9" style="fill:#e09d62"/>${A('M264 58V64', '#8a8f94', 2)}
      <path d="M244 106H284" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>${T(264, 166, 'とじる', 'tx-s')}`
  };

  F['snb-genioglossus'] = {
    alt: 'あたまの だんめん。したの なかの きんにくが したを まえへ ひっぱって、のどの とおりみちを ひろげて いる。ねむると この はたらきが さがる',
    box: '0 0 320 220',
    svg: `${headCut(120, 110, 1.15, { sleep: 0, flow: true })}
      <path d="M142 186Q150 150 160 120" style="fill:none;stroke:#c9634e;stroke-width:5;stroke-linecap:round;opacity:.7"/>
      ${A('M150 132L184 120', C.red, 2.6)}
      ${T(196, 112, 'したを まえへ', 'tx-s', 'start')}${T(196, 128, 'ひっぱる きんにく', 'tx-s', 'start')}
      ${panel(190, 150, 124, 48, '#f0e2b0', 0.6)}${T(252, 170, 'ねむると', 'tx-s')}${T(252, 188, 'はたらきが さがる', 'tx-s')}`
  };

  F['snb-strike'] = {
    alt: 'のどの おくを おおきく した え。いきが とおると、やわらかい かべどうしが ぶつかりあって ブルブル ふるえ、おとが でる',
    box: '0 0 320 180',
    svg: `${shape('M20 30H300V62Q240 50 200 74Q160 96 120 70Q80 50 20 62Z', C.palate)}
      ${shape('M20 150H300V118Q240 128 200 108Q160 94 120 110Q80 126 20 116Z', C.tongue)}
      ${A('M30 90H110', C.airL, 2.4)}${A('M200 90H290', C.airL, 2.4)}
      ${zig(150, 84, 4)}${zig(150, 102, 4)}
      ${T(70, 24, 'やわらかい ところ', 'tx-s')}${T(160, 172, 'ぶつかりあって ふるえる', 'tx-s')}
      ${waves(270, 140, 2, C.sound, 0.8)}`
  };

  F['snb-flag'] = {
    alt: 'おなじ おおきさの ぬのの はたと てつの いた。そよかぜが ふくと、ぬのの はたは ひらひら なびき、てつの いたは うごかない。ゆるんだ のども ぬのの ように ふるえやすい',
    box: '0 0 320 190',
    svg: `${A('M14 70H50', C.airL)}${A('M14 100H50', C.airL)}${A('M14 130H50', C.airL)}
      ${ln('M70 40V176')}${shape('M70 44Q100 30 120 50Q140 70 160 54V112Q140 128 120 108Q100 88 70 104Z', '#e3aab2')}
      ${T(116, 160, 'ぬの', 'tx')}${T(116, 30, 'ひらひら', 'tx-s')}
      ${ln('M206 40V176')}${shape('M206 44H296V104H206Z', '#c9c4b8')}
      ${T(251, 160, 'てつの いた', 'tx')}${T(251, 30, 'うごかない', 'tx-s')}
      ${T(160, 186, 'ゆるんだ のどは、ぬのの ように ふるえやすい', 'tx-s')}`
  };

  F['snb-narrower'] = {
    alt: 'ひだり：おきて いる ときは とおりみちが ひろい。みぎ：きんにくが ゆるむと とおりみちが せまく なって、もっと ふるえやすく なる',
    box: '0 0 320 210',
    svg: `${panel(6, 6, 150, 198)}${panel(164, 6, 150, 198)}
      ${T(81, 26, 'おきて いる', 'tx')}${T(239, 26, 'ゆるむ', 'tx')}
      ${headCut(84, 116, 0.82, { sleep: 0, flow: true })}
      ${headCut(242, 116, 0.82, { sleep: 1, flow: true, vib: true })}
      ${T(81, 196, 'ひろい', 'tx-s')}${T(239, 196, 'せまい → もっと ふるえる', 'tx-s')}`
  };

  F['snb-inhale'] = {
    alt: 'ひだり：いきを すう とき、くうきは はなから のどを とおって はいへ ひきこまれ、いびきが なる。みぎ：いきを はく ときは、たいてい しずか',
    box: '0 0 320 210',
    svg: `${panel(6, 6, 150, 198)}${panel(164, 6, 150, 198)}
      ${T(81, 26, 'すう とき', 'tx')}${T(239, 26, 'はく とき', 'tx')}
      ${headCut(84, 116, 0.82, { sleep: 1, flow: true, vib: true })}
      ${headCut(242, 116, 0.82, { sleep: 1 })}
      ${A('M226 150V102Q226 96 234 96H292', C.airL, 2.4)}
      ${T(81, 198, 'グーッ', 'tx-s')}${T(239, 198, 'たいてい しずか', 'tx-s')}`
  };

  F['snb-pitch'] = {
    alt: 'なって いる ばしょごとの、いちばん つよい おとの たかさ。のどちんこの あたり 137ヘルツ、こえの ところの ふた 490ヘルツ、したの ねもと 1243ヘルツ。ぼうが ながいほど たかい おと',
    box: '0 0 320 200',
    svg: `${T(160, 22, 'いちばん つよい おとの たかさ', 'tx')}
      ${[['のどちんこの あたり', 137, C.palate], ['こえの ところの ふた', 490, C.tonsilL], ['したの ねもと', 1243, C.sound]].map(([s, hz, c], i) => {
        const y = 52 + i * 48, w = Math.round(hz * 0.18);
        return `${T(16, y - 6, s, 'tx-s', 'start')}<rect x="16" y="${y}" width="${w}" height="18" rx="4" style="fill:${c}"/>${T(24 + w, y + 14, hz + 'ヘルツ', 'tx-s', 'start')}`;
      }).join('')}
      ${T(160, 194, 'ひくい おと ← → たかい おと', 'tx-s')}`
  };

  F['snb-palate-low'] = {
    alt: 'うえ：のどちんこの あたりの いびきは、500ヘルツより ひくい、おおきく ゆれる なみ。した：ほかの ところの いびきは、ざつおんの ように こまかく、500ヘルツより たかい おとが ちらばる',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 308, 84)}${panel(6, 98, 308, 86)}
      ${T(18, 26, 'のどちんこの あたり：ひくい', 'tx-s', 'start')}
      <path d="M20 60${Array.from({ length: 6 }, (_, i) => `q12 ${i % 2 ? 22 : -22} 24 0`).join('')}" style="fill:none;stroke:${C.palate};stroke-width:2.4" transform="translate(0 0)"/>
      <path d="M20 60${Array.from({ length: 6 }, (_, i) => `q12 ${i % 2 ? 22 : -22} 24 0`).join('')}" style="fill:none;stroke:${C.palate};stroke-width:2.4" transform="translate(144 0)"/>
      ${T(18, 118, 'ほかの ところ：たかい おとが ちらばる', 'tx-s', 'start')}
      <path d="M20 150${Array.from({ length: 70 }, (_, i) => `l4 ${((i * 37) % 11 - 5) * 2.4}`).join('')}" style="fill:none;stroke:${C.sound};stroke-width:1.6"/>`
  };

  const spectrum = (x, y, bars, c) => bars.map((h, i) => `<rect x="${x + i * 10}" y="${y - h}" width="7" height="${h}" style="fill:${c}"/>`).join('') + ln(`M${x - 4} ${y}H${x + bars.length * 10 + 2}`);
  F['snb-nose-mouth'] = {
    alt: 'ひだり：はなで いきを する いびきは、ひくい おとだけ。みぎ：くちで いきを する いびきは、ひくい おとに くわえて、1000ヘルツに つよい やまが ある',
    box: '0 0 320 210',
    svg: `${panel(6, 6, 150, 198)}${panel(164, 6, 150, 198)}
      ${T(81, 26, 'はなで いき', 'tx')}${T(239, 26, 'くちで いき', 'tx')}
      ${roundFace(81, 70, 26, false)}${A('M110 86L96 78', C.airL, 2)}
      ${roundFace(239, 70, 26, true)}${A('M270 92L250 84', C.airL, 2)}
      ${spectrum(28, 170, [30, 36, 28, 20, 6, 3, 2, 2, 1, 1], C.palate)}
      ${spectrum(186, 170, [28, 32, 26, 16, 6, 8, 30, 10, 3, 2], C.sound)}
      ${T(81, 190, 'ひくい おと だけ', 'tx-s')}${T(239, 190, '1000ヘルツに やま', 'tx-s')}`
  };

  const person = (x, y, c, on) => `<circle cx="${x}" cy="${y - 14}" r="6" style="fill:${on ? c : '#d8d4ca'}"/><path d="M${x - 8} ${y + 8}Q${x - 8} ${y - 6} ${x} ${y - 6}Q${x + 8} ${y - 6} ${x + 8} ${y + 8}Z" style="fill:${on ? c : '#d8d4ca'}"/>`;
  F['snb-how-many'] = {
    alt: 'いびきを かく ひとの かず。おとこの ひとは 10にんに およそ 3にん、おんなの ひとは 10にんに およそ 1にん。としを とるほど おおく なる',
    box: '0 0 320 190',
    svg: `${T(160, 22, '10にんの うち、いびきを かく ひと', 'tx')}
      ${T(16, 64, 'おとこ', 'tx-s', 'start')}${Array.from({ length: 10 }, (_, i) => person(84 + i * 22, 66, C.blanket, i < 3)).join('')}
      ${T(16, 116, 'おんな', 'tx-s', 'start')}${Array.from({ length: 10 }, (_, i) => person(84 + i * 22, 118, C.palate, i < 1)).join('')}
      ${T(160, 160, 'およそ 3にん と 1にん', 'tx-s')}${T(160, 180, 'としを とるほど おおく なる', 'tx-s')}`
  };

  F['snoring-basics-look'] = {
    alt: 'かがみの まえで くちを おおきく あけると、くちの てんじょうの おくから ぶらさがる のどちんこと、その うえの やわらかい ところが みえる。ゆびや ものは くちに いれない',
    box: '0 0 320 210',
    svg: `<rect x="70" y="14" width="180" height="170" rx="20" style="fill:#cde2e8"/><rect class="ln" x="70" y="14" width="180" height="170" rx="20"/>
      <ellipse cx="160" cy="100" rx="62" ry="70" style="fill:#e3a99b"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="160" cy="100" rx="62" ry="70"/>
      <path d="M108 60Q160 36 212 60" style="fill:none;stroke:#f2e6c8;stroke-width:10;stroke-linecap:round"/>
      <path d="M120 66Q160 52 200 66L192 112Q160 124 128 112Z" style="fill:#b85a5a" opacity="0.6"/>
      <path d="M126 66Q160 56 194 66" style="fill:none;stroke:${C.palate};stroke-width:7;stroke-linecap:round"/>
      <path d="M160 64V90" style="stroke:${C.palate};stroke-width:8;stroke-linecap:round"/>
      ${shape('M114 140Q160 116 206 140Q194 162 160 162Q126 162 114 140Z', C.tongue)}
      ${dash('M166 88L262 110')}${T(266, 106, 'のどちんこ', 'tx-s', 'start')}${T(266, 122, '', 'tx-s', 'start')}
      ${dash('M190 64L262 56')}${T(266, 52, 'やわらかい', 'tx-s', 'start')}${T(266, 66, 'ところ', 'tx-s', 'start')}
      ${no(88, 200, 8)}${T(102, 204, 'ゆびや ものは いれない', 'tx-s', 'start')}`
  };

  // ================= れきし =================
  const mask = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -10Q6 -14 10 0Q6 12 -8 10Z" style="fill:#cde2e8;opacity:.9"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M-8 -10Q6 -14 10 0Q6 12 -8 10Z"/></g>`;
  F['snoring-history'] = {
    alt: 'いびきの けんきゅうの あゆみ。1836ねん しょうせつの ねむる しょうねん、1965ねん ひとばんじゅうの きろく、1981ねん はなの マスクで くうきを おくる',
    box: '0 0 320 170',
    svg: `${book(20, 50, 64, 80, '#6a98bd', 't')}${T(52, 150, '1836ねん', 'tx-s')}${T(52, 40, 'しょうせつ', 'tx-s')}
      ${A('M92 90H116')}
      ${panel(122, 50, 76, 80, '#ffffff', 0.8)}<path d="M128 74h16l4 -8l4 16l4 -8h14l4 0h20" style="fill:none;stroke:${C.airL};stroke-width:1.8"/>
      <path d="M128 104h20l6 -10l6 20l6 -10h28" style="fill:none;stroke:${C.sound};stroke-width:1.8"/>${T(160, 150, '1965ねん', 'tx-s')}${T(160, 40, 'よるの きろく', 'tx-s')}
      ${A('M204 90H228')}
      ${roundFace(270, 86, 26, false)}${mask(296, 92, 1.4)}<path d="M308 98Q316 120 300 140" style="fill:none;stroke:#8a8f94;stroke-width:3"/>
      ${T(268, 150, '1981ねん', 'tx-s')}${T(268, 40, 'はなの マスク', 'tx-s')}`
  };

  F['snh-1897'] = {
    alt: '1897ねんの とっきょの いびき どめ。き か つのの くちあてを くちびるで くわえ、まんなかの あなから いきを する。ゴムひもで あたまに とめる',
    box: '0 0 320 200',
    svg: `${roundFace(110, 100, 56, false)}
      <rect x="78" y="114" width="64" height="16" rx="8" style="fill:#b0835a"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="78" y="114" width="64" height="16" rx="8"/>
      <circle cx="104" cy="122" r="3" class="coal"/><circle cx="116" cy="122" r="3" class="coal"/>
      <path d="M78 122Q50 118 54 96M142 122Q170 118 166 96" style="fill:none;stroke:#8f83bf;stroke-width:3"/>
      ${dash('M118 122L210 70')}${T(214, 66, 'き か つのの', 'tx-s', 'start')}${T(214, 82, 'くちあて', 'tx-s', 'start')}
      ${dash('M112 120L210 120')}${T(214, 116, 'あなから', 'tx-s', 'start')}${T(214, 132, 'いきを する', 'tx-s', 'start')}
      ${dash('M164 102L210 166')}${T(214, 170, 'ゴムひも', 'tx-s', 'start')}
      ${T(110, 190, '1897ねんの とっきょ', 'tx')}`
  };

  F['snh-1908'] = {
    alt: '1908ねんの とっきょの いびき どめ。むねに まわした ベルトで、せなかの まんなかに なかが からの ゴムの ボールを とめる。あおむけに なると ボールが せぼねに あたって めが さめる',
    box: '0 0 320 210',
    svg: `${T(160, 22, '1908ねんの とっきょ', 'tx')}
      <circle cx="90" cy="58" r="20" style="fill:${C.hair}"/>
      ${shape('M58 84Q90 74 122 84L128 180H52Z', C.skin)}
      <rect x="54" y="104" width="72" height="12" style="fill:#b0835a"/><circle cx="90" cy="110" r="14" style="fill:#2b2a28"/>
      ${dash('M104 110L160 110')}${T(164, 106, 'ゴムの ボール', 'tx-s', 'start')}${T(164, 122, '（せなかの まんなか）', 'tx-s', 'start')}
      ${sleeper(240, 196, 0.6, false)}<circle cx="232" cy="200" r="7" style="fill:#2b2a28"/>
      ${T(240, 160, 'あおむけ → ゴツン', 'tx-s')}`
  };

  F['snh-joe'] = {
    alt: '1836〜37ねんの イギリスの しょうせつに でて くる、ふとって かおの あかい しょうねん ジョー。おぼんを もった まま ねむって いびきを かく',
    box: '0 0 320 210',
    svg: `${book(14, 30, 70, 92, '#2e8a63', 't')}${T(49, 140, '1836〜37ねん', 'tx-s')}${T(49, 156, 'しょうせつ', 'tx-s')}
      <g transform="translate(200 196)">${shape('M-34 -4Q-40 -70 0 -76Q40 -70 34 -4Z', '#6a98bd')}
        <circle cx="0" cy="-98" r="26" style="fill:#f0bfa8"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-98" r="26"/>
        <path d="M-26 -100Q-26 -128 0 -126Q26 -128 26 -100Q14 -114 0 -114Q-14 -114 -26 -100Z" style="fill:${C.hairM}"/>
        <path d="M-12 -98q4 3 8 0M4 -98q4 3 8 0" style="fill:none;stroke:#3d3a36;stroke-width:1.6;stroke-linecap:round"/>
        <ellipse cx="0" cy="-86" rx="4" ry="3" style="fill:#7a3b34"/>
        <rect x="-50" y="-58" width="100" height="8" rx="3" style="fill:#c9c4b8"/><circle cx="-24" cy="-64" r="8" style="fill:#e09d62"/></g>
      ${T(262, 70, 'グーッ', 'tx-b')}${T(200, 16, 'ジョー', 'tx')}`
  };

  F['snh-osler'] = {
    alt: '1918ねんの オスラーの ないかがくの きょうかしょ（だい8はん）。のちの ろんぶんは、この ほんを、ふとって ねむって ばかりの ひとを「ピクウィック」と むすびつけた はじまりと して いる',
    box: '0 0 320 170',
    svg: `${book(30, 30, 90, 112, '#c9634e', 't')}${T(75, 158, '1918ねん だい8はん', 'tx-s')}
      ${T(80, 80, 'ないか', 'tx-s')}
      ${A('M130 86H170')}
      ${panel(176, 50, 136, 72, '#f0e2b0', 0.7)}${T(244, 80, 'ふとって ねむい ひと', 'tx-s')}${T(244, 104, '＝「ピクウィック」', 'tx-s')}`
  };

  const card = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-22" y="-30" width="44" height="60" rx="4" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="-22" y="-30" width="44" height="60" rx="4"/>${T(0, 5, s, 'tx-s')}</g>`;
  F['snh-poker'] = {
    alt: '1956ねんの ろんぶんの かんじゃ。ポーカーで エース 3まいと キング 2まいの つよい てが くばられたのに、ねむって しまった',
    box: '0 0 320 200',
    svg: `${card(30, 74, -12, 'エース')}${card(72, 66, -6, 'エース')}${card(114, 64, 0, 'エース')}${card(156, 66, 6, 'キング')}${card(198, 74, 12, 'キング')}
      ${T(114, 130, 'つよい て', 'tx-s')}
      ${roundFace(270, 120, 30, false)}<path d="M256 116q5 4 10 0M274 116q5 4 10 0" style="stroke:#f3d9c2;stroke-width:4"/>
      <path d="M256 116q5 4 10 0M274 116q5 4 10 0" style="fill:none;stroke:#3d3a36;stroke-width:1.6;stroke-linecap:round"/>
      ${T(276, 72, 'グー…', 'tx-b')}
      ${T(160, 180, '1956ねん、つよい てでも ねて しまった', 'tx-s')}`
  };

  F['snh-polygraph'] = {
    alt: 'ねむって いる あいだの きろく。うえの せんは のうの なみ、したの せんは いきの ながれ。いきの せんが まっすぐに なって いる ところで、のどが ふさがって いきが とまって いる',
    box: '0 0 320 190',
    svg: `${panel(10, 10, 300, 170, '#ffffff', 0.85)}
      ${T(20, 34, 'のうの なみ', 'tx-s', 'start')}
      <path d="M20 54${Array.from({ length: 46 }, (_, i) => `l6 ${i % 2 ? 6 : -6}`).join('')}" style="fill:none;stroke:${C.tonsilL};stroke-width:1.4"/>
      ${T(20, 92, 'いきの ながれ', 'tx-s', 'start')}
      <path d="M20 124q10 -18 20 0t20 0t20 0t20 0H170q10 -24 20 0t20 0t20 0t20 0t20 0" style="fill:none;stroke:${C.airL};stroke-width:2"/>
      <rect x="100" y="104" width="70" height="40" rx="6" style="fill:#c9634e" opacity=".15"/>
      ${T(135, 162, 'いきが とまる', 'tx-s')}
      ${T(214, 162, 'フガッ', 'tx-s')}`
  };

  F['snh-tracheostomy'] = {
    alt: 'くびの まえの え。のどの したに いきの いりぐちを つくると、のどが ふさがっても、そこから いきが できる',
    box: '0 0 320 200',
    svg: `${shape('M100 20Q100 0 160 0Q220 0 220 20V60Q220 80 200 90V200H120V90Q100 80 100 60Z', C.skin)}
      <circle cx="140" cy="34" r="3" class="coal"/><circle cx="180" cy="34" r="3" class="coal"/><path d="M150 54q10 6 20 0" style="fill:none;stroke:#b36a5e;stroke-width:1.6;stroke-linecap:round"/>
      ${shape('M146 92H174V200H146Z', C.air)}
      <path d="M146 120h28" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>${T(244, 124, 'ふさがる', 'tx-s', 'start')}${dash('M176 120L240 120')}
      <circle cx="160" cy="160" r="7" style="fill:#ffffff"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="160" cy="160" r="7"/>
      ${A('M80 160H148', C.airL, 2.4)}${T(20, 150, 'いきの', 'tx-s', 'start')}${T(20, 176, 'いりぐち', 'tx-s', 'start')}`
  };

  F['snh-10sec'] = {
    alt: 'むこきゅうの きまり。はなと くちの くうきの ながれが 10びょう いじょう とまる こと',
    box: '0 0 320 180',
    svg: `<circle cx="80" cy="96" r="54" style="fill:#ffffff"/><circle class="ln" cx="80" cy="96" r="54"/><rect x="72" y="30" width="16" height="10" rx="2" class="coal"/>
      <path d="M80 96V54" style="stroke:#3d3a36;stroke-width:3;stroke-linecap:round"/><path d="M80 54A42 42 0 0 1 116 75" style="fill:none;stroke:${C.red};stroke-width:6"/>
      ${T(80, 130, '10びょう', 'tx')}
      <path d="M150 100q10 -18 20 0t20 0H290" style="fill:none;stroke:${C.airL};stroke-width:2.4"/>
      ${T(240, 86, 'とまる', 'tx-s')}${T(226, 140, '10びょう いじょう', 'tx-s')}${T(226, 158, '＝むこきゅう', 'tx-s')}`
  };

  F['snh-uppp'] = {
    alt: 'のどの とおりみちを ひろげる しゅじゅつの え。ひだり：せまく なった のど。みぎ：しゅじゅつで くちの おくの とおりみちを ひろげた ところ',
    box: '0 0 320 210',
    svg: `${panel(6, 6, 150, 198)}${panel(164, 6, 150, 198)}
      ${T(81, 26, 'まえ', 'tx')}${T(239, 26, 'あと', 'tx')}
      ${headCut(84, 116, 0.82, { sleep: 2, flow: true })}
      ${headCut(242, 116, 0.82, { sleep: 0, ton: 0.6, flow: true })}
      ${T(81, 196, 'せまい', 'tx-s')}${T(239, 196, 'ひろげた', 'tx-s')}`
  };

  const cpapBox = (x, y) => `<rect x="${x}" y="${y}" width="56" height="34" rx="6" style="fill:#c9c4b8"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="56" height="34" rx="6"/><circle cx="${x + 16}" cy="${y + 17}" r="8" style="fill:#ffffff"/>`;
  F['snh-cpap'] = {
    alt: 'はなに マスクを つけ、きかいから くうきを おくる。くうきの ちからが、ねむって ゆるんだ のどの とおりみちを、そえぎの ように ひろげて おく',
    box: '0 0 320 220',
    svg: `${headCut(120, 110, 1.15, { sleep: 0, flow: true })}
      ${mask(194, 92, 2)}
      <path d="M212 96Q250 100 252 150" style="fill:none;stroke:#8a8f94;stroke-width:5;stroke-linecap:round"/>
      ${cpapBox(232, 150)}${T(260, 202, 'きかい', 'tx-s')}
      ${A('M104 120L96 120', C.airL, 2)}${A('M104 150L96 150', C.airL, 2)}
      ${T(240, 40, 'くうきの そえぎ', 'tx')}`
  };

  F['snh-mask'] = {
    alt: '1981ねんの ろんぶん。5にんに、はなの マスクから とぎれない くうきの ちからを かけた。みずの はしらを 4.5〜10センチ おしあげる くらいの よわい ちからで、5にんとも のどが ふさがらなく なった',
    box: '0 0 320 210',
    svg: `${sleeper(130, 150, 1, false)}${mask(76, 126, 1.4)}
      <path d="M86 126Q110 100 150 100Q200 100 214 140" style="fill:none;stroke:#8a8f94;stroke-width:4;stroke-linecap:round"/>
      ${cpapBox(200, 140)}
      <rect x="276" y="40" width="20" height="120" rx="6" style="fill:#ffffff"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="276" y="40" width="20" height="120" rx="6"/>
      <rect x="279" y="96" width="14" height="61" rx="4" style="fill:#6a98bd"/>
      ${T(270, 60, 'みず', 'tx-s', 'end')}${T(270, 76, '4.5〜10センチ', 'tx-s', 'end')}
      ${T(120, 26, '1981ねん：5にんで ためした', 'tx-s')}${T(130, 194, '5にんとも ふさがらない', 'tx-s')}`
  };

  F['snh-vacuum'] = {
    alt: 'さいしょの そうふうきは そうじきだった と つたえられて いる。ははおやの ふるい そうじき と いう はなしと、ひたちの そうじき と いう はなしが あり、すこし ちがう',
    box: '0 0 320 200',
    svg: `${shape('M60 110Q60 80 100 80H150Q180 80 180 110V140H60Z', '#e09d62')}
      <circle cx="80" cy="146" r="12" style="fill:#5a5a58"/><circle cx="160" cy="146" r="12" style="fill:#5a5a58"/>
      <path d="M180 106Q220 100 230 70" style="fill:none;stroke:#8a8f94;stroke-width:5;stroke-linecap:round"/>
      ${A('M196 120H260', C.airL)}${T(268, 124, 'かぜ', 'tx-s', 'start')}
      ${panel(14, 14, 140, 48, '#f0e2b0', 0.7)}${T(84, 34, 'ははおやの', 'tx-s')}${T(84, 52, 'ふるい そうじき？', 'tx-s')}
      ${panel(166, 14, 140, 48, '#f0e2b0', 0.7)}${T(236, 34, 'ひたちの', 'tx-s')}${T(236, 52, 'そうじき？', 'tx-s')}
      ${T(160, 190, 'はなしが すこし ちがう', 'tx-s')}`
  };

  F['snh-japan'] = {
    alt: 'にほんでは 1998ねんから、シーパップの ちりょうが けんこうほけんで うけられる ように なった。いえで つかう ひとは きゅうに ふえ、50まんにんを こえようと して いる（かたちだけを しめした ず）',
    box: '0 0 320 190',
    svg: `${ln('M40 30V150H300')}
      <path d="M60 148Q120 146 160 120Q210 80 290 44" style="fill:none;stroke:${C.blanket2};stroke-width:3"/>
      ${A('M60 168V154')}${T(60, 182, '1998ねん', 'tx-s')}
      ${T(240, 36, '50まんにん ちかく', 'tx-s')}${T(170, 22, 'いえで つかう ひと', 'tx-s')}
      ${T(200, 182, 'ほけんで うけられる ように', 'tx-s')}`
  };

  F['snh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1836ねん', t: 'ディケンズ', t2: 'ねむる しょうねん ジョー', c: 'green' },
    { y: '1956ねん', t: 'バーウェルさんたち', t2: '「ピクウィック しょうこうぐん」', c: 'green' },
    { y: '1965ねん', t: 'ガストーさんたち', t2: 'よるの きろくで のどが ふさがる', c: 'blue' },
    { y: '1969ねん', t: 'クーロさんたち', t2: 'くびに いきの いりぐち', c: 'blue' },
    { y: '1976ねん', t: 'なまえと「10びょう」', c: 'blue' },
    { y: '1980ねん', t: 'フジタさん', t2: 'のどを ひろげる しゅじゅつ', c: 'orange' },
    { y: '1981ねん', t: 'サリバンさんたち', t2: 'はなの マスクで くうき', c: 'orange' },
    { y: '1998ねん', t: 'にほんで けんこうほけんに', c: 'red' },
  ], 'いびきと むこきゅうの けんきゅうを すすめた ひとたち。1836ねん ディケンズ、1956ねん バーウェルさんたち、1965ねん ガストーさんたち、1969ねん クーロさんたち、1976ねん なまえと 10びょうの きまり、1980ねん フジタさん、1981ねん サリバンさんたち、1998ねん にほんで けんこうほけんに');

  F['snoring-history-look'] = {
    alt: 'いびきを きく。ずっと おなじ ちょうしで つづくか、きゅうに しずかに なって から「フガッ」と また はじまるか。しずかな あいだは こころの なかで 10まで かぞえる。おこしたり さわったり しない',
    box: '0 0 320 210',
    svg: `${sleeper(120, 110, 0.85, false, C.hairM)}
      ${T(40, 30, 'グーッ', 'tx-s')}${T(150, 30, '…しーん…', 'tx-s')}${T(260, 30, 'フガッ', 'tx-b')}
      ${A('M74 26H118')}${A('M188 26H232')}
      ${panel(14, 136, 190, 44, '#f0e2b0', 0.7)}${T(109, 164, '1、2、3 … 10', 'tx')}
      ${kid(270, 196, 0.95, 'ok')}
      ${no(30, 198, 8)}${T(44, 202, 'おこさない・さわらない', 'tx-s', 'start')}`
  };

  // ================= ことば =================
  const bigChar = (x, y, s, size = 64) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:#3d3a36">${s}</text>`;
  F['snoring-words'] = {
    alt: 'かんじの「鼾（いびき）」。にほんごでは いびき、えいごでは スノア',
    box: '0 0 320 180',
    svg: `${panel(100, 20, 120, 120, '#fbf6ea', 0.9)}${bigChar(160, 108, '鼾', 80)}
      ${T(50, 70, 'いびき', 'tx-b')}${T(270, 70, 'スノア', 'tx-b')}${T(270, 92, '（えいご）', 'tx-s')}
      ${T(160, 168, 'ふるくから ある ことば', 'tx-s')}`
  };

  F['snw-jikyo'] = {
    alt: 'へいあん じだいの まえの はんの かんじの じしょ『しんせんじきょう』（898〜901ねんごろ）に、いびきが のって いる',
    box: '0 0 320 180',
    svg: `${book(40, 26, 100, 128, '#8f83bf', 't')}${T(96, 64, 'しんせん', 'tx-s')}${T(96, 80, 'じきょう', 'tx-s')}
      ${T(230, 70, '898〜901ねん', 'tx')}${T(230, 92, 'ごろ', 'tx')}
      ${T(230, 136, 'いびきが のって いる', 'tx-s')}`
  };

  F['snw-makura'] = {
    alt: '『まくらのそうし』の ばめん。むりな ところに こっそり かくして ねかせた ひとが、いびきを して しまう',
    box: '0 0 320 190',
    svg: `${shape('M150 30H230V170H150Z', '#f0e2b0')}${ln('M176 30V170M204 30V170')}
      ${T(190, 22, 'ついたて', 'tx-s')}
      <circle cx="268" cy="140" r="14" style="fill:${C.skin}"/><path d="M254 140q14 -26 28 0" style="fill:${C.hair}"/>
      ${shape('M250 160H310V170H250Z', '#6a98bd')}
      ${T(276, 100, 'グーッ', 'tx-b')}
      ${face(80, 110, 22, 'ok')}${T(80, 160, 'あっ！', 'tx')}
      ${T(160, 186, 'かくれて いた ひとが いびき', 'tx-s')}`
  };

  F['snw-suru-kaku'] = {
    alt: 'いいかたの うつりかわり。へいあん じだいは「いびき する」。ちゅうせい（かまくら・むろまち）から あとに「いびきを かく」が みられる ように なった',
    box: '0 0 320 170',
    svg: `${ln('M20 100H300')}
      ${[[60, 'へいあん'], [170, 'ちゅうせい'], [270, 'いま']].map(([x, s]) => `<circle cx="${x}" cy="100" r="6" style="fill:#e5b844"/>${T(x, 126, s, 'tx-s')}`).join('')}
      ${panel(14, 30, 110, 44, '#cde2e8', 0.8)}${T(69, 58, 'いびき する', 'tx')}
      ${panel(150, 30, 160, 44, '#f0e2b0', 0.8)}${T(230, 58, 'いびきを かく', 'tx')}
      ${A('M128 52H146')}
      ${T(160, 158, '「かく」は あとから', 'tx-s')}`
  };

  F['snw-kutsuchi'] = {
    alt: 'いびきの ふるい よびな「くつち」。しんせんじきょうには「久豆知（くづち）」と かかれて いる',
    box: '0 0 320 170',
    svg: `${panel(40, 24, 110, 120, '#fbf6ea', 0.9)}${bigChar(95, 74, '久豆', 34)}${bigChar(95, 116, '知', 34)}
      ${T(230, 64, 'くつち', 'tx-b')}${T(230, 92, '＝ いびき', 'tx')}${T(230, 130, 'ふるい よびな', 'tx-s')}`
  };

  F['snw-unknown'] = {
    alt: '「いびき」と いう ことばが どこから きたか（ごげん）は、ここで みた じしょには かかれて いない',
    box: '0 0 320 170',
    svg: `${T(110, 92, 'いびき', 'tx-b')}${A('M150 86H186')}
      <circle cx="236" cy="82" r="40" style="fill:#f0e2b0"/>${T(236, 98, '？', 'tx-b')}
      ${T(160, 152, 'ごげんは じしょに かかれて いない', 'tx-s')}`
  };

  F['snw-kanji'] = {
    alt: 'かんじの「鼾」は、ひだりの「鼻（はな）」と みぎの「干（かん）」の くみあわせ。鼻が はなや いきに かかわる いみを、干が「カン」と いう おとを になう',
    box: '0 0 320 190',
    svg: `${bigChar(60, 110, '鼾', 76)}${T(122, 96, '＝', 'tx-b')}
      ${panel(144, 30, 70, 110, '#cde2e8', 0.8)}${bigChar(179, 104, '鼻', 54)}
      ${T(230, 96, '＋', 'tx-b')}
      ${panel(246, 30, 64, 110, '#f0e2b0', 0.8)}${bigChar(278, 104, '干', 54)}
      ${T(179, 160, 'いみ：はな', 'tx-s')}${T(278, 160, 'おと：カン', 'tx-s')}`
  };

  F['snw-gasoku'] = {
    alt: 'ちゅうごくの ふるい じしょ『せつもんかいじ』は「鼾」を「がそく」、つまり よこに なって ねて いる ときの いき、と せつめい して いる',
    box: '0 0 320 170',
    svg: `${sleeper(130, 110, 0.9, false)}
      <path d="M70 70q-10 -10 0 -20q10 -10 0 -20" style="fill:none;stroke:${C.airL};stroke-width:2;stroke-linecap:round"/>
      ${T(240, 60, 'がそく', 'tx-b')}${T(240, 88, 'ねて いる', 'tx-s')}${T(240, 106, 'ときの いき', 'tx-s')}
      ${T(160, 160, 'ちゅうごくの いちばん ふるい じの じしょ', 'tx-s')}`
  };

  const horse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-40 40Q-46 0 -20 -24Q-10 -46 10 -48L14 -60L22 -46Q40 -40 52 -14Q60 2 50 10Q40 14 28 4Q14 0 6 20L4 40Z', '#b0835a')}
      <path d="M-20 -24Q-8 -44 10 -48" style="fill:none;stroke:#5a3f2a;stroke-width:6;stroke-linecap:round"/>
      <circle cx="18" cy="-26" r="3" class="coal"/><ellipse cx="48" cy="2" rx="3" ry="2" class="coal"/></g>`;
  F['snw-horse'] = {
    alt: 'えいごの「スノア」の ふるい かたち「スノーレン」は 1400ねんごろ。はじめは うまが はなを ならす ことに つかわれ、15せいき なかばから ひとに つかわれた',
    box: '0 0 320 190',
    svg: `${horse(90, 110, 1.2)}<path d="M156 108q10 -6 20 0M156 118q12 0 22 6" style="fill:none;stroke:${C.sound};stroke-width:2;stroke-linecap:round"/>${T(176, 64, 'ブルルッ', 'tx-b')}
      ${T(90, 180, '1400ねんごろ：うま', 'tx-s')}
      ${A('M196 110H220')}
      ${sleeper(276, 150, 0.45, false)}${T(270, 110, 'グーッ', 'tx')}${T(270, 180, 'のちに ひと', 'tx-s')}`
  };

  F['snw-fnora'] = {
    alt: 'メリアム・ウェブスター じてんは、むかしの えいごの「スノーレン」「フノーレン」が、もっと ふるい えいごの「フノラ（くしゃみ）」「フナーラン（あらく いきを する）」と なかまの ことば だと して いる',
    box: '0 0 320 190',
    svg: `${panel(90, 14, 140, 52, '#cde2e8', 0.8)}${T(160, 36, 'スノーレン', 'tx')}${T(160, 56, 'フノーレン', 'tx')}
      ${A('M130 70L80 110')}${A('M190 70L240 110')}
      ${panel(10, 114, 140, 56, '#f0e2b0', 0.8)}${T(80, 138, 'フノラ', 'tx')}${T(80, 158, '（くしゃみ）', 'tx-s')}
      ${panel(170, 114, 140, 56, '#f0e2b0', 0.8)}${T(240, 138, 'フナーラン', 'tx')}${T(240, 158, '（あらく いき）', 'tx-s')}
      ${T(160, 186, 'なかまの ことば', 'tx-s')}`
  };

  F['snw-chouhi'] = {
    alt: '『さんごくしえんぎ』の ちょうひは、めを あけた まま ねむる くせが あったが、いびきを かいて いたので、ねて いると みぬかれた',
    box: '0 0 320 190',
    svg: `${face(110, 100, 46, 'ok', '#2b2a28')}
      <path d="M78 130Q110 170 142 130" style="fill:#2b2a28"/>
      ${T(204, 70, 'グーッ', 'tx-b')}${waves(156, 96, 3, C.sound, 1)}
      ${panel(196, 112, 116, 50, '#f0e2b0', 0.7)}${T(254, 134, 'めは あいてる', 'tx-s')}${T(254, 152, 'でも ねて いる', 'tx-s')}
      ${T(110, 180, 'ちょうひ', 'tx-s')}`
  };

  F['snw-turtle'] = {
    alt: '大プリニウスの『はくぶつし』の はなし。こうかいの ウミガメは はまで ねむる とき、いびきで ひとに みつかって つかまる',
    box: '0 0 320 180',
    svg: `${shape('M0 150Q80 130 160 140T320 136V180H0Z', '#f0e2b0')}
      ${shape('M60 134Q70 96 120 96Q170 96 180 134Z', '#2e8a63')}<path d="M90 120L110 104L130 120L150 104M100 128h60" style="fill:none;stroke:#1f6b4b;stroke-width:1.6"/>
      ${shape('M178 128Q196 116 206 126Q206 136 190 136Z', '#8fbf8f')}<path d="M196 124q3 2 6 0" style="fill:none;stroke:#3d3a36;stroke-width:1.4"/>
      ${T(232, 96, 'グーグー', 'tx-b')}
      ${kid(290, 132, 0.8, 'ok')}
      ${T(120, 172, 'はまで ねむる ウミガメ', 'tx-s')}`
  };

  F['snoring-words-look'] = {
    alt: 'じしょで「鼾」の じを みつけ、ひだりの「鼻」と みぎの「干」に わけて みる。「干」だけで「カン」と よめる',
    box: '0 0 320 190',
    svg: `${panel(20, 20, 160, 150, '#fbf6ea', 0.95)}${bigChar(100, 120, '鼾', 90)}
      <circle cx="132" cy="92" r="34" style="fill:none;stroke:#8a8f94;stroke-width:4"/><path d="M156 116L180 140" style="stroke:#8a8f94;stroke-width:6;stroke-linecap:round"/>
      ${T(250, 70, '干 ＝ カン', 'tx-b')}${T(250, 110, '鼾 も カン', 'tx')}
      ${T(250, 150, 'くらべて みよう', 'tx-s')}`
  };

  // ================= はなの みじかい いぬ =================
  F['snoring-dogs'] = {
    alt: 'はなの みじかい ブルドッグが ねて いて「グーグー」と いびきを かいて いる',
    box: '0 0 320 180',
    svg: `${dogSleep(150, 150, 1.25, true, '#e8d2b0')}
      ${waves(222, 112, 3, C.sound, 1)}${T(262, 70, 'グーグー', 'tx-b')}`
  };

  F['snd-skulls'] = {
    alt: 'よこから みた いぬの あたま。ひだり：はなの ながい いぬ。みぎ：はなの みじかい いぬ（たんとうしゅ）。あたまの ほねが みじかく、かおが たいら',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 150, 178)}${panel(164, 6, 150, 178)}
      ${T(81, 28, 'はなが ながい', 'tx')}${T(239, 28, 'はなが みじかい', 'tx')}
      ${dogHead(60, 104, 1.15, false, '#d9b48a')}${dogHead(230, 104, 1.15, true, '#e8d2b0')}
      <path d="M24 160H134" style="stroke:${C.airL};stroke-width:3;stroke-linecap:round"/>
      <path d="M196 160H270" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>
      ${T(81, 178, 'ながい', 'tx-s')}${T(233, 178, 'みじかい', 'tx-s')}`
  };

  const nostrils = (x, y, slit) => `<ellipse cx="${x}" cy="${y}" rx="48" ry="34" class="coal"/>
      ${slit ? `<path d="M${x - 26} ${y - 8}q6 10 2 22M${x + 26} ${y - 8}q-6 10 -2 22" style="fill:none;stroke:#ffffff;stroke-width:2.4;stroke-linecap:round"/>`
        : `<ellipse cx="${x - 20}" cy="${y + 4}" rx="10" ry="12" style="fill:#ffffff"/><ellipse cx="${x + 20}" cy="${y + 4}" rx="10" ry="12" style="fill:#ffffff"/>`}`;
  F['snd-nares'] = {
    alt: 'いぬの はなを まえから みた え。ひだり：はなの あなが まるく ひらいて いる。みぎ：はなの あなが ほそい すきまで、すうと うちがわへ つぶれる',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 150, 178)}${panel(164, 6, 150, 178)}
      ${T(81, 28, 'まるい あな', 'tx')}${T(239, 28, 'ほそい あな', 'tx')}
      ${nostrils(81, 96, false)}${nostrils(239, 96, true)}
      ${A('M200 150L218 112', C.red, 2)}${A('M278 150L260 112', C.red, 2)}
      ${T(81, 168, 'すー', 'tx-s')}${T(239, 172, 'すうと つぶれる', 'tx-s')}`
  };

  // いぬの くちの だんめん（よこ）。long: なんこうがいが ながい
  const dogCut = (x, y, s, long) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-60 60L-62 -10Q-60 -46 -20 -50Q20 -52 44 -30L70 -24Q78 -18 74 -10L70 0Q76 8 68 14L40 18L10 22L-20 60Z', '#e8d2b0')}
      <path d="M70 -14H10Q-10 -14 -24 -4L-30 60L-16 60L-10 8Q0 2 14 2H66Z" style="fill:${C.air}"/>
      ${shape('M66 6Q40 0 14 4Q-2 8 -6 20L-10 60L4 60L6 26Q30 20 64 14Z', C.tongue)}
      <path d="M44 -12Q10 -14 ${long ? -26 : -4} ${long ? 14 : -8}" style="fill:none;stroke:${C.palate};stroke-width:${long ? 7 : 5};stroke-linecap:round"/>
      <ellipse cx="74" cy="-16" rx="4" ry="5" class="coal"/></g>`;
  F['snd-palate'] = {
    alt: 'いぬの くちと のどの だんめん。ひだり：ふつうの ながさの くちの てんじょうの やわらかい ところ。みぎ：ながすぎて、さきが いきの とおりみちに はみだして いる',
    box: '0 0 320 200',
    svg: `${panel(6, 6, 150, 188)}${panel(164, 6, 150, 188)}
      ${T(81, 28, 'ふつう', 'tx')}${T(239, 28, 'ながすぎる', 'tx')}
      ${dogCut(76, 110, 0.95, false)}${dogCut(234, 110, 0.95, true)}
      ${dash('M213 112L196 170')}${T(239, 184, 'とおりみちに はみだす', 'tx-s')}${T(81, 184, 'やわらかい ところ', 'tx-s')}`
  };

  F['snd-saccule'] = {
    alt: 'のどの なかの、こえを だす ひだの すぐ まえに ある ちいさな ふくろが、すう いきに ひっぱられて、きかんの ほうへ うらがえる',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 150, 178)}${panel(164, 6, 150, 178)}
      ${T(81, 28, 'ふつう', 'tx')}${T(239, 28, 'うらがえる', 'tx')}
      ${shape('M40 50H122V170H40Z', C.air)}${ln('M54 110H72M108 110H90')}
      <path d="M40 92q-12 6 0 12" style="fill:${C.tonsil}"/><path d="M122 92q12 6 0 12" style="fill:${C.tonsil}"/>
      ${shape('M198 50H280V170H198Z', C.air)}${ln('M212 110H230M266 110H248')}
      <ellipse cx="206" cy="100" rx="10" ry="7" style="fill:${C.tonsil}"/><ellipse cx="272" cy="100" rx="10" ry="7" style="fill:${C.tonsil}"/>
      ${A('M239 56V88', C.airL, 2.4)}${A('M81 56V90', C.airL, 2.4)}
      ${T(81, 160, 'こえの ひだ', 'tx-s')}${T(239, 160, 'ふくろが うちがわへ', 'tx-s')}`
  };

  F['snd-quiet'] = {
    alt: 'ひだり：とおりみちが ふつうの いぬは しずかに いきを する。みぎ：はなの みじかい いぬは、おきて いても「ブーブー」と いびきの ような おとが する ことが ある',
    box: '0 0 320 190',
    svg: `${panel(6, 6, 150, 178)}${panel(164, 6, 150, 178)}
      ${dogHead(70, 100, 1.1, false, '#d9b48a')}${dogHead(232, 100, 1.1, true, '#e8d2b0')}
      ${T(81, 40, 'すー', 'tx')}${T(270, 52, 'ブーブー', 'tx')}${waves(270, 100, 2, C.sound, 0.9)}
      ${T(81, 172, 'しずか', 'tx-s')}${T(239, 172, 'おきて いても おと', 'tx-s')}`
  };

  F['snd-jp-name'] = {
    alt: 'にほんでは「たんとうしゅ きどう しょうこうぐん」と よばれる。はなの あなの せまさ、ながすぎる やわらかい てんじょう、ほそい きかん などで、いびきや くるしそうな いきが おきる',
    box: '0 0 320 190',
    svg: `${panel(14, 14, 292, 46, '#f0e2b0', 0.8)}${T(160, 44, 'たんとうしゅ きどう しょうこうぐん', 'tx')}
      ${[['はなの あな', 54], ['やわらかい', 160], ['きかん', 266]].map(([s, x]) => `${T(x, 84, s, 'tx-s')}<circle cx="${x}" cy="126" r="18" style="fill:${C.air}"/><circle class="ln thin" vector-effect="non-scaling-stroke" cx="${x}" cy="126" r="18"/><circle cx="${x}" cy="126" r="6" class="coal"/>`).join('')}
      ${T(160, 100, 'てんじょう', 'tx-s')}
      ${T(160, 176, '→ いびき・くるしそうな いき', 'tx-s')}`
  };

  F['snd-bulldog'] = {
    alt: '1987ねんの けんきゅう。ゆめを みる ねむりの あいだ、ブルドッグは ちの なかの さんその わりあいが 90より したに さがる じかんが ながく つづいた。くらべた いぬは いちども さがらなかった',
    box: '0 0 320 200',
    svg: `${ln('M40 24V160H300')}${T(40, 18, 'さんそ', 'tx-s')}
      ${dash('M40 80H300')}${T(36, 84, '90', 'tx-s', 'end')}
      <path d="M44 50H300" style="stroke:${C.blanket};stroke-width:3"/>${T(296, 44, 'くらべた いぬ', 'tx-s', 'end')}
      <path d="M44 54H110Q120 54 126 110H170Q176 54 186 60H210Q218 60 224 120H262Q268 60 290 62" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${T(150, 132, 'ブルドッグ', 'tx-s')}
      ${T(170, 186, 'ゆめを みる ねむりの とき', 'tx-s')}`
  };

  F['snd-sleepy'] = {
    alt: 'ねむりに おちるまでの じかん。ブルドッグは へいきん 12ふん、くらべた いぬは 150ぷんより ながかった',
    box: '0 0 320 170',
    svg: `${T(160, 24, 'ねむりに おちるまで', 'tx')}
      ${T(16, 66, 'ブルドッグ', 'tx-s', 'start')}<rect x="100" y="54" width="${12 * 1.2}" height="18" rx="4" style="fill:${C.red}"/>${T(124, 68, '12ふん', 'tx-s', 'start')}
      ${T(16, 116, 'くらべた いぬ', 'tx-s', 'start')}<rect x="100" y="104" width="150" height="18" rx="4" style="fill:${C.blanket}"/>${T(256, 118, '150ぷん', 'tx-s', 'start')}
      ${T(160, 158, 'ブルドッグは すぐ ねむって しまう', 'tx-s')}`
  };

  F['snd-cat'] = {
    alt: 'ペルシャねこも かおが たいらな たんとうの かたち。わかい ねこの いびきの よく ある げんいんは、はなの おくに できる ポリープ',
    box: '0 0 320 190',
    svg: `<g transform="translate(100 104)">${shape('M-56 10Q-60 -40 -30 -50L-40 -78L-12 -56Q0 -60 12 -56L40 -78L30 -50Q60 -40 56 10Q50 50 0 52Q-50 50 -56 10Z', '#e8e2d6')}
        <circle cx="-20" cy="-16" r="7" style="fill:#c99a3a"/><circle cx="20" cy="-16" r="7" style="fill:#c99a3a"/><circle cx="-20" cy="-16" r="3" class="coal"/><circle cx="20" cy="-16" r="3" class="coal"/>
        <path d="M-5 2h10l-5 6Z" style="fill:#d48a8a"/><path d="M0 8q-6 8 -12 4M0 8q6 8 12 4" style="fill:none;stroke:#7a786f;stroke-width:1.4"/></g>
      ${T(100, 180, 'ペルシャねこ', 'tx-s')}
      ${panel(196, 40, 116, 110, '#ffffff', 0.7)}
      ${shape('M210 90H300V110H210Z', C.air)}<circle cx="262" cy="100" r="9" style="fill:${C.tonsil}"/>
      ${T(254, 66, 'はなの おく', 'tx-s')}${T(254, 136, 'ポリープ', 'tx-s')}`
  };

  F['snoring-dogs-look'] = {
    alt: 'さんぽの みちで、はなの ながい いぬと はなの みじかい いぬの はなの あなの かたちを、とおくから くらべて みる。しらない いぬには さわらない、ちかづかない',
    box: '0 0 320 200',
    svg: `${dogHead(70, 90, 1, false, '#d9b48a')}${dogHead(250, 90, 1, true, '#e8d2b0')}
      ${T(70, 150, 'まるい あな？', 'tx-s')}${T(250, 150, 'ほそい あな？', 'tx-s')}
      ${kid(160, 150, 0.8, 'ok')}
      ${dash('M150 70L110 80')}${dash('M170 70L224 80')}
      ${no(40, 188, 8)}${T(54, 192, 'さわらない・ちかづかない', 'tx-s', 'start')}`
  };
})();
