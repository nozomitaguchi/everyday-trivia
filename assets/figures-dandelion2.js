// たんぽぽ（2）: きほん（頭花と小花）、日本のと西洋の見分け方、れきし、ことば.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const YEL = '#e5b844', YEL2 = '#d9a92e', LEAF = '#5e8f4e', STEM = '#5e8f4e', SEED = '#9a6b3f';
  const GROUND = (y, x0 = 0, x1 = 320) => `<path class="green" d="M${x0} ${y}H${x1}V${y + 12}H${x0}Z"/><path class="ln thin" d="M${x0} ${y}H${x1}"/>`;
  const sun = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" class="yellow"/>` +
    Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 9)).toFixed(1)} ${(y + Math.sin(a) * (r + 9)).toFixed(1)}" style="stroke:#e5b844;stroke-width:2;stroke-linecap:round"/>`; }).join('');
  const moon = (x, y) => `<path d="M${x + 6} ${y - 11}A12 12 0 1 0 ${x + 6} ${y + 11}A9 9 0 1 1 ${x + 6} ${y - 11}Z" class="pale"/><path class="ln thin" d="M${x + 6} ${y - 11}A12 12 0 1 0 ${x + 6} ${y + 11}A9 9 0 1 1 ${x + 6} ${y - 11}Z"/>`;
  const drops = (x, y) => [[0, 0], [14, 8], [28, -2], [7, 20], [22, 22]].map(([a, b]) => `<path d="M${x + a} ${y + b}l-3 8" style="stroke:#6a98bd;stroke-width:2;stroke-linecap:round"/>`).join('');
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="8" class="white"/><ellipse class="ln thin" cx="${x}" cy="${y}" rx="14" ry="8"/><circle cx="${x + 3}" cy="${y}" r="4" style="fill:#3a3a3a"/>`;
  const person = (x, y, c = 'blue') => `<circle cx="${x}" cy="${y}" r="9" class="pale"/><circle class="ln thin" cx="${x}" cy="${y}" r="9"/>
    <path class="${c}" d="M${x - 13} ${y + 34}Q${x - 13} ${y + 12} ${x} ${y + 12}Q${x + 13} ${y + 12} ${x + 13} ${y + 34}Z"/><path class="ln thin" d="M${x - 13} ${y + 34}Q${x - 13} ${y + 12} ${x} ${y + 12}Q${x + 13} ${y + 12} ${x + 13} ${y + 34}Z"/>`;
  const book = (x, y, w = 56, h = 40, c = 'pale') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + w / 2} ${y}V${y + h}"/>`;

  // flower head from above. open: 0..1 = how much of the centre is open
  const headTop = (cx, cy, r, open = 1, rings = 3) => {
    let g = '';
    for (let k = 0; k < rings; k++) {
      const rr = r * (1 - k * 0.27);
      if (k > 0 && k / rings >= open + 0.01) break;
      const n = Math.max(8, Math.round(22 * (1 - k * 0.25)));
      for (let i = 0; i < n; i++) {
        const a = (360 * i) / n + k * 8;
        g += `<ellipse cx="${cx}" cy="${(cy - rr * 0.55).toFixed(1)}" rx="${(rr * 0.13).toFixed(1)}" ry="${(rr * 0.47).toFixed(1)}" transform="rotate(${a.toFixed(1)} ${cx} ${cy})" style="fill:${k % 2 ? YEL2 : YEL};stroke:#b98f24;stroke-width:.6"/>`;
      }
    }
    const inner = open >= 1 ? r * 0.18 : r * (0.62 - 0.4 * open);
    g += `<circle cx="${cx}" cy="${cy}" r="${inner.toFixed(1)}" style="fill:${open >= 1 ? YEL2 : '#a9b86a'};stroke:#8a8a3a;stroke-width:.8"/>`;
    return g;
  };
  // side view of a flower on a stalk. reflex = outer bracts curl down
  const headSide = (x, y, s = 1, reflex = false, stalk = 60, closed = false) => {
    const bractsOut = reflex
      ? [-1, 1, -0.5, 0.5].map(d => `<path d="M${d * 9} 6Q${d * 18} 8 ${d * 17} 20" style="fill:none;stroke:${LEAF};stroke-width:3;stroke-linecap:round"/>`).join('')
      : [-1, 1].map(d => `<path d="M${d * 7} 15L${d * 9.5} 3" style="fill:none;stroke:#3f7a38;stroke-width:3.4;stroke-linecap:round"/>`).join('');
    const top = closed
      ? `<path d="M-9 -6Q0 -30 9 -6Z" style="fill:${YEL};stroke:#b98f24;stroke-width:.8"/>`
      : Array.from({ length: 9 }, (_, i) => { const a = -80 + i * 20; return `<ellipse cx="0" cy="-14" rx="3.2" ry="14" transform="rotate(${a} 0 -2)" style="fill:${i % 2 ? YEL2 : YEL};stroke:#b98f24;stroke-width:.6"/>`; }).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 14V${14 + stalk}" style="stroke:${STEM};stroke-width:3;stroke-linecap:round"/>
      ${top}
      <path d="M-9 -4L-7 14H7L9 -4Z" style="fill:#4f8a45;stroke:#355e30;stroke-width:1"/>
      ${bractsOut}
    </g>`;
  };
  // one floret: ovary at bottom, pappus, tube, strap with 5 teeth
  const floret = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="62" rx="4" ry="9" style="fill:${SEED}"/>
      <path d="M0 52V40" style="stroke:#8c7a5c;stroke-width:1.2"/>
      <path d="M0 40L-12 30M0 40L-7 28M0 40L0 27M0 40L7 28M0 40L12 30" style="stroke:#8c939b;stroke-width:1.1;fill:none"/>
      <path d="M-2.5 40V8H2.5V40Z" style="fill:${YEL};stroke:#b98f24;stroke-width:.8"/>
      <path d="M-2 10C-4 -6 6 -40 16 -64L22 -66L24 -61L28 -62L28 -57L32 -56L24 -50C14 -28 8 -6 2 10Z" style="fill:${YEL};stroke:#b98f24;stroke-width:.8"/>
      <path d="M0 8V-16" style="stroke:#9a7a1e;stroke-width:1.6"/>
      <path d="M0 -16Q-6 -22 -4 -28M0 -16Q6 -22 4 -28" style="fill:none;stroke:#9a7a1e;stroke-width:1.4"/>
    </g>`;
  // toothed leaf (teeth pointing back toward the base)
  const leaf = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M0 0C6 -6 10 -10 14 -10L10 -18C18 -18 22 -22 26 -26L22 -34C30 -34 34 -40 36 -46L30 -54C38 -56 40 -66 38 -76C30 -66 24 -60 18 -56L20 -48C14 -46 10 -42 6 -36L8 -28C4 -26 2 -20 0 -14Z" style="fill:${LEAF};stroke:#3b6630;stroke-width:1"/>
      <path d="M0 0Q18 -36 37 -74" style="fill:none;stroke:#cfe0b8;stroke-width:1"/>
    </g>`;
  // tsuzumi (hourglass hand drum)
  const drum = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-26" cy="0" rx="6" ry="22" class="pale"/><ellipse class="ln thin" cx="-26" cy="0" rx="6" ry="22"/>
      <ellipse cx="26" cy="0" rx="6" ry="22" class="pale"/><ellipse class="ln thin" cx="26" cy="0" rx="6" ry="22"/>
      <path d="M-22 -8Q0 -2 22 -8V8Q0 2 -22 8Z" class="red"/><path class="ln thin" d="M-22 -8Q0 -2 22 -8V8Q0 2 -22 8Z"/>
      <path d="M-26 -20L26 20M-26 20L26 -20M-26 -10L26 10M-26 10L26 -10" style="stroke:#c9634e;stroke-width:1.2"/>
    </g>`;
  const seedBall = (x, y, r = 26, stalk = 60) => {
    let g = `<path d="M${x} ${y}V${y + stalk}" style="stroke:${STEM};stroke-width:3;stroke-linecap:round"/>`;
    for (let i = 0; i < 18; i++) {
      const a = (2 * Math.PI * i) / 18;
      const px = x + Math.sin(a) * r, py = y - Math.cos(a) * r;
      g += `<path d="M${x} ${y}L${px.toFixed(1)} ${py.toFixed(1)}" style="stroke:#a99a7a;stroke-width:.9"/>`;
      g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" style="fill:#fffdf8;stroke:#b8bcc0;stroke-width:.8"/>`;
    }
    return g + `<circle cx="${x}" cy="${y}" r="4" style="fill:${SEED}"/>`;
  };
  const bar = (x, y, w, h, c, lab, val) => `<rect class="${c}" x="${x}" y="${y - h}" width="${w}" height="${h}"/><rect class="ln thin" x="${x}" y="${y - h}" width="${w}" height="${h}"/>
      ${T(x + w / 2, y + 16, lab, 'tx-s')}${T(x + w / 2, y - h - 6, val, 'tx')}`;
  const pie = (cx, cy, r, frac, c1 = 'orange', c2 = 'yellow') => {
    const a = 2 * Math.PI * frac;
    const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c2}"/>
      <path class="${c1}" d="M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z"/>
      <circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>`;
  };

  // ================= きほん =================
  F['dandelion-basics'] = {
    alt: 'たんぽぽの きいろい はな。ひとつの はなに みえるが、ほそい はなびらの ような ちいさな はなが たくさん あつまっている',
    box: '0 0 320 180',
    svg: `${GROUND(162)}
      ${headTop(110, 80, 58, 1)}
      <path d="M110 138V162" style="stroke:${STEM};stroke-width:4"/>
      ${leaf(96, 162, 0.7, -60)}${leaf(124, 162, 0.7, 30)}
      ${T(250, 60, 'ひとつの はな？', 'tx')}
      ${T(250, 86, 'ちいさな はなの', 'tx-s')}${T(250, 102, 'あつまり', 'tx-s')}`,
  };

  F['df-head'] = {
    alt: 'きいろい はんきゅうの ぶぶんは、ちいさな はな（しょうか）が たくさん あつまった「とうか」',
    box: '0 0 320 180',
    svg: `${headTop(90, 90, 62, 1)}
      <circle class="ln thin dash" cx="250" cy="70" r="40"/>
      ${floret(244, 54, 0.55)}
      <path class="ln thin dash" d="M142 62L212 60"/>
      ${T(250, 134, 'ちいさな はな', 'tx')}${T(250, 152, '（しょうか）', 'tx-s')}
      ${T(90, 172, 'あつまり ＝ とうか', 'tx')}`,
  };

  F['df-count'] = {
    alt: 'ひとつの とうかの しょうかの かず。はくぶつかんで かぞえると やく 150こ。セイヨウタンポポは 200こを こえ、にほんの たんぽぽは 60から 120こ',
    box: '0 0 320 204',
    svg: `${bar(30, 160, 60, 66, 'green', 'にほんの', '60〜120')}
      ${bar(130, 160, 60, 82, 'yellow', 'かぞえた れい', 'やく 150')}
      ${bar(230, 160, 60, 108, 'orange', 'セイヨウ', '200 いじょう')}
      <path class="ln thin" d="M16 160H304"/>
      ${T(160, 198, 'ひとつの はなの なかの ちいさな はなの かず', 'tx-s')}`,
  };

  F['df-ligule'] = {
    alt: 'はなびらに みえる 1まいが、1つの しょうか。したの ような ほそながい はなびらの「ぜつじょうか」。たんぽぽや レタスは ぜつじょうかだけで できている',
    box: '0 0 320 180',
    svg: `${headTop(80, 90, 56, 1)}
      <ellipse cx="80" cy="44" rx="9" ry="28" style="fill:none;stroke:#c9634e;stroke-width:2.4"/>
      <path class="ln thin dash" d="M92 30L190 40"/>
      ${floret(230, 76, 0.85)}
      ${T(250, 160, 'ぜつじょうか', 'tx')}
      ${T(250, 176, '（したの かたちの はな）', 'tx-s')}`,
  };

  F['df-floret'] = {
    alt: 'ひとつの しょうかの なか。おしべと めしべが そろい、ねもとに たねの もとの「しぼう」、その うえの がくに あたる けが あとで わたげに なる',
    box: '0 0 320 200',
    svg: `${floret(150, 100, 1.35)}
      ${T(54, 40, 'めしべ', 'tx')}<path class="ln thin dash" d="M76 40L146 70"/>
      ${T(54, 96, 'おしべの つつ', 'tx-s')}<path class="ln thin dash" d="M84 96L146 100"/>
      ${T(262, 140, 'がくに あたる け', 'tx-s')}${T(262, 156, '→ わたげに', 'tx')}<path class="ln thin dash" d="M220 144L166 142"/>
      ${T(262, 186, 'しぼう（たねの もと）', 'tx-s')}<path class="ln thin dash" d="M204 182L158 184"/>`,
  };

  F['df-day1'] = {
    alt: '1にちめ。あさ ひが あたると そとがわの しょうかから じゅんに ひらき、まんなかの はんぶんほどを のこして さく。ゆうがた とじる',
    box: '0 0 320 180',
    svg: `${sun(36, 30)}${headTop(90, 100, 50, 0.4)}
      ${T(90, 170, 'あさ：そとがわから ひらく', 'tx-s')}
      ${moon(220, 30)}${headSide(240, 96, 1.3, false, 30, true)}
      ${T(240, 170, 'ゆうがた：とじる', 'tx-s')}
      ${A('M150 100h40')}`,
  };

  F['df-day2'] = {
    alt: '2にちめは まんなかまで ぜんぶ さいて ゆうがた とじる。3にちめには もう さかない',
    box: '0 0 320 180',
    svg: `${T(60, 20, '1にちめ', 'tx')}${headTop(60, 86, 40, 0.4)}
      ${T(160, 20, '2にちめ', 'tx')}${headTop(160, 86, 40, 1)}
      ${T(260, 20, '3にちめ', 'tx')}${headSide(260, 86, 1.2, false, 34, true)}
      ${T(60, 150, 'はんぶん', 'tx-s')}${T(160, 150, 'まんなかまで', 'tx-s')}${T(260, 150, 'もう さかない', 'tx-s')}`,
  };

  F['df-rain-closed'] = {
    alt: 'くらい あめの ひは、ひるまでも はなを とじた まま',
    box: '0 0 320 170',
    svg: `${GROUND(150)}${drops(120, 10)}${drops(170, 18)}
      ${headSide(160, 80, 1.6, false, 34, true)}
      ${T(260, 70, 'ひるでも', 'tx')}${T(260, 90, 'とじた まま', 'tx')}`,
  };

  F['df-pollinated'] = {
    alt: 'カンサイタンポポは、むしが かふんを はこんで じゅふんすると、2から3じかんで はなを とじる',
    box: '0 0 320 170',
    svg: `${headTop(70, 80, 44, 1)}
      <ellipse cx="78" cy="40" rx="9" ry="5" style="fill:#e09d62"/><path class="ln thin" d="M70 36q-6 -8 2 -10M84 36q6 -8 -2 -10"/>
      ${T(70, 150, 'かふんが つく', 'tx-s')}
      ${A('M128 80h50')}${T(152, 66, '2〜3じかん', 'tx')}
      ${headSide(240, 76, 1.5, false, 34, true)}
      ${T(240, 150, 'はなを とじる', 'tx-s')}`,
  };

  F['df-stalk-grow'] = {
    alt: 'はなの ころの くきは みじかい。はなの あと、みが じゅくすと くきが ながく のびて、わたげが たかい ところで かぜを うける',
    box: '0 0 320 214',
    svg: `${GROUND(182)}
      ${headSide(80, 116, 1.3, true, 40)}
      ${T(80, 76, 'はなの ころ', 'tx-s')}
      ${A('M126 130h40')}
      ${seedBall(230, 50, 26, 132)}
      <path class="ln thin" d="M290 50V182M284 50h12M284 182h12"/>${T(300, 120, 'ながく', 'tx-s', 'start')}
      ${T(200, 210, 'みが じゅくすと のびる', 'tx-s')}`,
  };

  F['df-look-head'] = {
    alt: 'さいている たんぽぽを うえから のぞいて、そとがわと まんなかの しょうかを くらべる。おなじ かぶの はなと わたげの くきの たかさも くらべる',
    box: '0 0 320 204',
    svg: `${headTop(90, 76, 50, 0.6)}
      <circle cx="90" cy="76" r="16" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${eye(90, 160)}${A('M90 148V134')}
      ${T(90, 186, 'まんなかは まだ？', 'tx-s')}
      ${GROUND(170, 180, 310)}${headSide(210, 130, 0.9, false, 28)}${seedBall(272, 62, 18, 108)}
      ${T(245, 200, 'くきの たかさ くらべ', 'tx-s')}`,
  };

  // ================= 日本のと西洋の =================
  F['dandelion-native-vs-alien'] = {
    alt: 'はなの したの みどりの へんが うえむきなのが にほんの たんぽぽ、したに そりかえるのが せいようの たんぽぽ',
    box: '0 0 320 190',
    svg: `${GROUND(172)}
      ${headSide(90, 80, 2, false, 32)}${T(90, 24, 'にほんの', 'tx')}
      ${headSide(230, 80, 2, true, 32)}${T(230, 24, 'せいようの', 'tx')}
      ${T(90, 152, 'うえむき', 'tx-s')}${T(230, 152, 'そりかえる', 'tx-s')}`,
  };

  F['df-natives-map'] = {
    alt: 'にほんには むかしから ある たんぽぽが やく 20しゅるい。きたの エゾタンポポ、かんとうの カントウタンポポ、かんさいの カンサイタンポポなど',
    box: '0 0 320 180',
    svg: `${[['エゾタンポポ', 'きたの ちほう', 60], ['カントウタンポポ', 'かんとう', 160], ['カンサイタンポポ', 'かんさい', 260]].map(([n, p, x], i) =>
        `${headSide(x, 70, 1.3, false, 34)}${T(x, 136, n, 'tx-s')}${T(x, 152, p, 'tx-s')}`).join('')}
      ${T(160, 20, 'むかしから ある たんぽぽ やく 20しゅるい', 'tx')}
      ${T(160, 174, '（ちほうごとに ちがう）', 'tx-s')}`,
  };

  F['df-aliens-came'] = {
    alt: 'めいじ じだいに、セイヨウタンポポと アカミタンポポが ヨーロッパから もちこまれ、ぜんこくに ひろがった。たべたり かちくの えさに する ため',
    box: '0 0 320 170',
    svg: `${T(60, 30, 'ヨーロッパ', 'tx')}${headSide(60, 80, 1.2, true, 30)}
      <path d="M100 76Q160 30 212 66" style="fill:none;stroke:#8f83bf;stroke-width:2;stroke-dasharray:6 4;marker-end:url(#ah)"/>
      ${T(160, 40, 'めいじ じだい', 'tx-s')}
      ${T(260, 30, 'にほん', 'tx')}${headSide(240, 80, 1.1, true, 30)}${headSide(280, 84, 1, true, 26)}
      ${T(160, 150, 'たべる・かちくの えさ に', 'tx-s')}`,
  };

  F['df-bract'] = {
    alt: 'とうかを したから つつむ みどりの そうほう。その そとがわの へん（そうほうがいへん）が、にほんの たんぽぽは うえむき、セイヨウタンポポは したへ そりかえる',
    box: '0 0 320 200',
    svg: `${headSide(80, 70, 2.6, false, 12)}
      ${headSide(240, 70, 2.6, true, 12)}
      <circle cx="80" cy="96" r="30" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      <circle cx="240" cy="104" r="34" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${T(80, 166, 'にほん：うえむき', 'tx')}${T(240, 166, 'セイヨウ：そりかえる', 'tx')}
      ${T(160, 192, 'そうほうがいへん（みどりの へん）', 'tx-s')}`,
  };

  F['df-compare'] = {
    alt: 'にほんの たんぽぽは はるだけ さき、しょうかは 60から 120こ。セイヨウタンポポは はるから あき、ほぼ いちねんじゅう さき、しょうかは 200こ いじょう',
    box: '0 0 320 190',
    svg: `${T(170, 20, 'さく きせつ', 'tx')}
      ${['はる', 'なつ', 'あき', 'ふゆ'].map((m, i) => T(130 + i * 46, 42, m, 'tx-s')).join('')}
      ${T(54, 72, 'にほんの', 'tx')}<rect class="green" x="108" y="60" width="44" height="16" rx="4"/>
      ${T(54, 106, 'セイヨウ', 'tx')}<rect class="orange" x="108" y="94" width="184" height="16" rx="4"/>
      <path class="ln thin dash" d="M108 120H292"/>
      ${T(54, 150, 'ちいさな はな', 'tx-s')}
      ${T(150, 150, 'にほん 60〜120', 'tx-s')}${T(250, 150, 'セイヨウ 200〜', 'tx-s')}
      ${T(160, 180, '（カントウタンポポで くらべた れい）', 'tx-s')}`,
  };

  F['df-seed-color'] = {
    alt: 'みの いろで わける。セイヨウタンポポは ミルクコーヒーいろ、アカミタンポポは あかレンガいろ',
    box: '0 0 320 170',
    svg: `${[[90, '#b89a72', 'セイヨウタンポポ', 'ミルクコーヒーいろ'], [230, '#a4483a', 'アカミタンポポ', 'あかレンガいろ']].map(([x, c, n, l]) =>
        `<path d="M${x} 30V64" style="stroke:#8c7a5c;stroke-width:1.4"/><path d="M${x} 30l-14 -12M${x} 30l-7 -16M${x} 30v-18M${x} 30l7 -16M${x} 30l14 -12" style="stroke:#8c939b;stroke-width:1.2"/>
         <ellipse cx="${x}" cy="84" rx="7" ry="20" style="fill:${c};stroke:#5b4a36;stroke-width:1"/>
         ${T(x, 130, n, 'tx')}${T(x, 150, l, 'tx-s')}`).join('')}`,
  };

  F['df-need-pollen'] = {
    alt: 'かんとうから せとうちの にほんの たんぽぽは、ほかの かぶの かふんが むしに はこばれて めしべに つかないと たねが できない。じぶんの かふんでは みのらない',
    box: '0 0 320 180',
    svg: `${GROUND(166)}${headSide(70, 80, 1.5, false, 50)}${headSide(250, 80, 1.5, false, 50)}
      <path d="M100 50Q160 0 220 50" style="fill:none;stroke:#e09d62;stroke-width:2;stroke-dasharray:5 4;marker-end:url(#ah)"/>
      <ellipse cx="160" cy="26" rx="9" ry="5" style="fill:#e09d62"/><path class="ln thin" d="M152 22q-6 -8 2 -10M168 22q6 -8 -2 -10"/>
      ${T(160, 92, 'ほかの かぶの かふん', 'tx-s')}
      ${T(160, 124, 'じぶんの かふん ×', 'tx-s')}`,
  };

  F['df-no-pollen'] = {
    alt: 'セイヨウタンポポは、じゅふんしなくても たねの もとが そのまま そだって たねに なる',
    box: '0 0 320 170',
    svg: `${headSide(70, 70, 1.6, true, 40)}
      ${T(70, 152, 'かふんが こなくても', 'tx-s')}
      ${A('M120 80h50')}
      ${seedBall(240, 64, 30, 70)}
      ${T(240, 152, 'たねが できる', 'tx-s')}`,
  };

  const chromo = (x, y, n, c) => Array.from({ length: n }, (_, i) =>
    `<path d="M${x + i * 14} ${y}v26M${x + i * 14 + 5} ${y}v26" style="stroke:${c};stroke-width:4;stroke-linecap:round"/>`).join('');
  F['df-chromosome'] = {
    alt: 'かふんが ひつような たんぽぽは せんしょくたいが 2くみ（16ぽん）。3から5くみ もつ たんぽぽは、かふんが つかなくても たねが できる',
    box: '0 0 320 180',
    svg: `${T(80, 24, '2くみ（16ぽん）', 'tx')}
      ${chromo(46, 44, 2, '#6a98bd')}${chromo(46, 80, 2, '#e3aab2')}
      ${T(80, 140, 'かふんが ひつよう', 'tx-s')}
      ${T(240, 24, '3〜5くみ', 'tx')}
      ${chromo(206, 44, 2, '#6a98bd')}${chromo(206, 80, 2, '#e3aab2')}${chromo(254, 62, 1, '#8f83bf')}
      ${T(240, 140, 'かふんが なくても たね', 'tx-s')}
      ${T(160, 172, '（1くみを 1いろで かいた）', 'tx-s')}`,
  };

  F['df-summer'] = {
    alt: 'カントウタンポポの たねは セイヨウタンポポの 2ばいの おもさで、とぶ はんいが せまい。なつには ちじょうの はが かれ、1ねんに 1かい さく',
    box: '0 0 320 190',
    svg: `<path class="ln thin" d="M60 72L260 48M160 60V40"/><path class="ln thin" d="M60 72l-12 26h24zM260 48l-12 26h24z"/>
      <ellipse cx="60" cy="88" rx="5" ry="10" style="fill:${SEED}"/><ellipse cx="260" cy="66" rx="3.5" ry="7" style="fill:${SEED}"/>
      ${T(60, 116, 'カントウ', 'tx-s')}${T(260, 116, 'セイヨウ', 'tx-s')}${T(160, 30, 'たねの おもさ 2ばい', 'tx')}
      ${GROUND(170, 20, 300)}
      ${[60, 100].map(x => `<path d="M${x} 170q-6 -10 -2 -16" style="fill:none;stroke:#b0835a;stroke-width:2"/>`).join('')}
      ${T(80, 140, 'カントウ：なつは はが かれる', 'tx-s')}
      ${leaf(236, 170, 0.4, -50)}${leaf(256, 170, 0.4, 10)}${T(250, 140, 'セイヨウ：いちねんじゅう', 'tx-s')}`,
  };

  F['df-hybrid'] = {
    alt: 'にほんの たんぽぽと がいらいの たんぽぽの ざっしゅは、みためが がいらいの たんぽぽと ほとんど おなじで、そうほうがいへんも そりかえる。たしかめるには DNAを しらべる',
    box: '0 0 320 190',
    svg: `${headSide(60, 70, 1.4, false, 30)}${T(60, 132, 'にほん', 'tx-s')}
      ${T(110, 76, '＋', 'tx-b')}
      ${headSide(160, 70, 1.4, true, 30)}${T(160, 132, 'セイヨウ', 'tx-s')}
      ${T(210, 76, '→', 'tx-b')}
      ${headSide(260, 70, 1.4, true, 30)}${T(260, 132, 'ざっしゅ', 'tx-s')}
      ${T(160, 166, 'みためは セイヨウと ほぼ おなじ', 'tx')}
      ${T(160, 184, '（DNAで たしかめる）', 'tx-s')}`,
  };

  F['df-hybrid-count'] = {
    alt: 'ぜんこくから おくられた みを そだてて DNAを しらべると、セイヨウタンポポに みえる ものの うち ざっしゅが 690、じゅんすいな セイヨウタンポポが 126',
    box: '0 0 320 180',
    svg: `${pie(90, 90, 60, 690 / 816)}
      <rect class="orange" x="182" y="56" width="16" height="16"/><rect class="ln thin" x="182" y="56" width="16" height="16"/>${T(206, 69, 'ざっしゅ 690', 'tx', 'start')}
      <rect class="yellow" x="182" y="96" width="16" height="16"/><rect class="ln thin" x="182" y="96" width="16" height="16"/>${T(206, 109, 'じゅんすい 126', 'tx', 'start')}
      ${T(160, 172, 'セイヨウタンポポに みえる もの', 'tx-s')}`,
  };

  F['df-habitat'] = {
    alt: 'さとやまには にほんの たんぽぽが、とかいかした とちには がいらいの たんぽぽが おおい。へったのは すむ ばしょが かわったから',
    box: '0 0 320 190',
    svg: `${GROUND(150, 10, 150)}<path d="M20 150Q50 100 80 150Z" class="green" opacity=".7"/><path d="M70 150Q100 110 140 150Z" class="green" opacity=".5"/>
      ${headSide(40, 120, 0.8, false, 18)}${headSide(110, 124, 0.8, false, 14)}
      ${T(80, 176, 'さとやま：にほん', 'tx-s')}
      <path d="M170 150H310V162H170Z" class="gray"/><path class="ln thin" d="M170 150H310"/>
      <rect class="pale" x="186" y="70" width="40" height="80"/><rect class="ln thin" x="186" y="70" width="40" height="80"/>
      <rect class="pale" x="236" y="92" width="50" height="58"/><rect class="ln thin" x="236" y="92" width="50" height="58"/>
      ${headSide(300, 128, 0.8, true, 12)}${headSide(230, 132, 0.7, true, 8)}
      ${T(240, 176, 'まち：がいらい', 'tx-s')}`,
  };

  F['df-interference'] = {
    alt: 'カンサイタンポポに がいらいの たんぽぽの かふんが つくと、たねの できかたが わるくなる（はんしょくかんしょう）',
    box: '0 0 320 170',
    svg: `${headSide(70, 70, 1.4, true, 40)}${T(70, 150, 'がいらいの かふん', 'tx-s')}
      <path d="M100 50Q160 10 210 50" style="fill:none;stroke:#e09d62;stroke-width:2;stroke-dasharray:5 4;marker-end:url(#ah)"/>
      ${headSide(240, 70, 1.4, false, 40)}${T(240, 150, 'カンサイタンポポ', 'tx-s')}
      ${T(240, 26, 'たねが へる', 'tx')}`,
  };

  F['df-look-bract'] = {
    alt: 'たんぽぽを よこから みて、はなの したの みどりの へんが うえむきか、したに そりかえっているかを みる。そりかえっていても ざっしゅかも しれない',
    box: '0 0 320 204',
    svg: `${GROUND(168)}${headSide(110, 74, 2.2, true, 26)}
      <circle cx="110" cy="100" r="30" style="fill:none;stroke:#c9634e;stroke-width:2;stroke-dasharray:4 3"/>
      ${eye(220, 100)}${A('M200 100h-50')}
      ${T(240, 40, 'うえむき？', 'tx')}${T(240, 60, 'そりかえり？', 'tx')}
      ${T(160, 198, 'つまずに よこから みる', 'tx-s')}`,
  };

  // ================= れきし =================
  F['dandelion-history'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '918ごろ', t: '『ほんぞうわみょう』に「タナ」', c: 'green' },
    { y: '1684', t: 'いけばなの ほんに たんぽぽ', c: 'green' },
    { y: 'めいじ', t: 'セイヨウタンポポが くる', t2: '（たべる・えさ）' },
    { y: '1903', t: 'ラウンキエル：つぼみを きっても たね', c: 'orange' },
    { y: '1904', t: 'まきの：さっぽろで やせいか' },
    { y: '1960ねんだい', t: 'まちの かいはつと ともに ひろがる' },
    { y: '1973', t: 'ほった：たんぽぽ ちょうさ', c: 'orange' },
    { y: '1985', t: 'もりた：ざっしゅを はっけん', c: 'orange' },
    { y: '2001', t: 'ぜんこく ちょうさ：85%が ざっしゅ' },
  ], 'たんぽぽの れきし。918ねんごろ ほんぞうわみょうに タナ、1684ねん いけばなの ほん、めいじに セイヨウタンポポ、1903ねん ラウンキエルの じっけん、1904ねん まきのが さっぽろで やせいかを ほうこく、1960ねんだいに ひろがる、1973ねん ほったの ちょうさ、1985ねん もりたが ざっしゅを はっけん、2001ねん ぜんこく ちょうさで 85%が ざっしゅ');

  F['df-hist-heian'] = {
    alt: 'へいあん じだいの ほんに、ちゅうごくの なまえ「ほこうえい」に にほんの なまえ「タナ」「フチナ」が あてられている',
    box: '0 0 320 170',
    svg: `${book(20, 20, 44, 32)}${T(74, 34, 'ほんぞうわみょう', 'tx-s', 'start')}${T(74, 50, '918ねんごろ', 'tx-s', 'start')}
      ${book(20, 76, 44, 32)}${T(74, 90, 'わみょうるいじゅしょう', 'tx-s', 'start')}${T(74, 106, '931〜938ねんごろ', 'tx-s', 'start')}
      ${T(256, 40, 'ほこうえい', 'tx')}${A('M256 50V70')}${T(256, 94, 'タナ・フチナ', 'tx-b')}
      ${headSide(256, 132, 0.7, false, 6)}`,
  };

  F['df-hist-edo'] = {
    alt: '1684ねんの いけばなの ほん『なげいれかでんしょ』に たんぽぽ。はなの いろは きいろと しろ',
    box: '0 0 320 170',
    svg: `${book(40, 50, 80, 60)}${T(80, 132, 'なげいれかでんしょ', 'tx-s')}${T(80, 148, '1684ねん', 'tx-s')}
      <path class="brown" d="M200 140h40l-6 22h-28z"/><path class="ln thin" d="M200 140h40l-6 22h-28z"/>
      <path d="M212 140V70M228 140V80" style="stroke:${STEM};stroke-width:2.4"/>
      <circle cx="212" cy="64" r="11" style="fill:${YEL};stroke:#b98f24"/><circle cx="228" cy="74" r="11" style="fill:#fffdf8;stroke:#b8bcc0"/>
      ${T(280, 66, 'きいろ', 'tx-s')}${T(280, 84, 'しろ', 'tx-s')}`,
  };

  F['df-hist-meiji'] = {
    alt: 'めいじの はじめの ほんには、セイヨウタンポポの すがたが えがかれている。いつ もちこまれたかの せいかくな じきは はっきりしない',
    box: '0 0 320 170',
    svg: `${book(40, 40, 110, 80)}
      ${headSide(70, 74, 0.8, true, 30)}${leaf(78, 112, 0.35, -30)}
      ${T(122, 70, 'セイヨウ', 'tx-s')}${T(122, 86, 'タンポポ', 'tx-s')}
      ${T(95, 144, 'めいじの はじめの ほん', 'tx-s')}
      ${T(240, 70, 'いつ きた？', 'tx')}${T(240, 92, 'はっきり しない', 'tx-s')}`,
  };

  F['df-hist-makino'] = {
    alt: '1904ねん、しょくぶつがくしゃの まきの とみたろうが、セイヨウタンポポが さっぽろで やせいか していると ほうこく。にほんじゅうに ひろがると よそう',
    box: '0 0 320 170',
    svg: `${person(60, 50, 'green')}${T(60, 110, 'まきの', 'tx-s')}
      ${T(60, 134, '1904ねん', 'tx')}
      <rect class="pale" x="140" y="30" width="150" height="70" rx="6"/><rect class="ln thin" x="140" y="30" width="150" height="70" rx="6"/>
      ${T(215, 56, 'さっぽろで のに', 'tx')}${T(215, 78, 'はえて いる', 'tx')}
      ${headSide(180, 128, 0.7, true, 14)}${headSide(215, 132, 0.7, true, 10)}${headSide(250, 128, 0.7, true, 14)}
      ${T(215, 164, 'やがて にほんじゅうに？', 'tx-s')}`,
  };

  F['df-hist-spread'] = {
    alt: '1930ねんだいに かくちで みつかりはじめ、1960ねんだいに ひろがりが めだつ。まちの かいはつが すすんだ じきと かさなる',
    box: '0 0 320 170',
    svg: `${[['1904', 1], ['1930ねんだい', 4], ['1960ねんだい', 9]].map(([y, n], i) => {
        const x = 60 + i * 100;
        return `<rect class="pale" x="${x - 40}" y="30" width="80" height="80" rx="6"/><rect class="ln thin" x="${x - 40}" y="30" width="80" height="80" rx="6"/>
          ${Array.from({ length: n }, (_, k) => `<circle cx="${x - 26 + (k % 3) * 26}" cy="${46 + Math.floor(k / 3) * 24}" r="7" style="fill:${YEL};stroke:#b98f24"/>`).join('')}
          ${T(x, 132, y, 'tx-s')}`;
      }).join('')}
      ${T(160, 160, 'まちの かいはつと ともに ふえる', 'tx-s')}`,
  };

  F['df-hist-raunkiaer'] = {
    alt: '1903ねん、デンマークの ラウンキエルは、ひらく まえの つぼみの うえはんぶんを きりおとした。おしべも めしべの さきも ないのに、たねが そだち、めを だした',
    box: '0 0 320 200',
    svg: `${headSide(50, 70, 1.6, true, 40, true)}
      <path d="M22 66H78" style="stroke:#c9634e;stroke-width:2.4;stroke-dasharray:5 3"/>${T(50, 32, 'うえを きる', 'tx-s')}
      ${A('M92 90h30')}
      <g transform="translate(160 0)"><path d="M0 84V138" style="stroke:${STEM};stroke-width:3"/><path d="M-9 70L-7 88H7L9 70Z" style="fill:#4f8a45;stroke:#355e30"/></g>
      ${T(160, 160, 'かふんは つかない', 'tx-s')}
      ${A('M196 90h24')}
      ${seedBall(264, 70, 26, 70)}
      ${T(264, 160, 'たねが できる', 'tx-s')}
      ${T(160, 190, '1903ねん ラウンキエル（デンマーク）', 'tx')}`,
  };

  F['df-hist-3sets'] = {
    alt: 'じゅふんして たねを つくる たんぽぽは せんしょくたいが 2くみ（16ぽん）。じゅふんなしで たねを つくる セイヨウタンポポは ふつう 3くみ（24ぽん）',
    box: '0 0 320 170',
    svg: `${T(80, 24, 'じゅふんで たね', 'tx-s')}${chromo(56, 40, 2, '#6a98bd')}${chromo(56, 76, 2, '#e3aab2')}
      ${T(80, 132, '2くみ 16ぽん', 'tx')}
      ${T(240, 24, 'セイヨウ（じゅふん なし）', 'tx-s')}${chromo(202, 40, 2, '#6a98bd')}${chromo(202, 76, 2, '#e3aab2')}${chromo(250, 58, 2, '#8f83bf')}
      ${T(240, 132, '3くみ 24ぽん', 'tx')}`,
  };

  F['df-hist-survey'] = {
    alt: '1973ねん、きょうと だいがくの ほった みつるが たんぽぽを しらべ、1974から1975ねんには おおさかの しみんと いっしょに しらべた。しみんが さんかする ちょうさの さきがけ',
    box: '0 0 320 180',
    svg: `${person(50, 40, 'green')}${T(50, 100, 'ほった', 'tx-s')}${T(50, 118, '1973', 'tx')}
      ${person(140, 40)}${person(176, 46, 'orange')}${person(212, 40, 'purple')}
      ${T(176, 100, 'おおさかの しみん', 'tx-s')}${T(176, 118, '1974〜1975', 'tx')}
      ${headSide(270, 60, 0.9, false, 30)}
      ${T(160, 160, 'みんなで たんぽぽを あつめて しらべる', 'tx-s')}`,
  };

  F['df-hist-5years'] = {
    alt: 'しみんの たんぽぽ ちょうさは 5ねんごとに つづいている。2015ねんの「たんぽぽ ちょうさ・にしにほん」は 19の ふけんで おこなわれた',
    box: '0 0 320 150',
    svg: `<path class="ln thin" d="M20 70H300"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 60}" cy="70" r="8" class="${i === 4 ? 'orange' : 'yellow'}"/><circle class="ln thin" cx="${40 + i * 60}" cy="70" r="8"/>`).join('')}
      ${[0, 1, 2, 3].map(i => T(70 + i * 60, 56, '5ねん', 'tx-s')).join('')}
      ${T(280, 100, '2015ねん', 'tx')}${T(280, 120, '19ふけん', 'tx-s')}
      ${T(40, 100, '1970ねんだい', 'tx-s')}`,
  };

  F['df-hist-1985'] = {
    alt: '1985ねん、にいがた だいがくの もりた たつよしが しずおかけんで ざっしゅを みつけた。セイヨウタンポポ 100かぶの なかに ざっしゅが 5かぶ',
    box: '0 0 320 170',
    svg: `${Array.from({ length: 100 }, (_, i) => {
        const x = 26 + (i % 20) * 13, y = 30 + Math.floor(i / 20) * 18;
        return `<circle cx="${x}" cy="${y}" r="5" class="${[7, 31, 48, 66, 93].includes(i) ? 'red' : 'yellow'}"/>`;
      }).join('')}
      ${T(160, 136, '100かぶの うち ざっしゅ 5かぶ（あか）', 'tx-s')}
      ${T(160, 160, '1985ねん しずおかけん（もりた）', 'tx')}`,
  };

  F['df-hist-1990s'] = {
    alt: '1990ねんだいに あいちけんや かながわけんで しらべると、セイヨウタンポポに みえる ものの やく 95%が ざっしゅ',
    box: '0 0 320 170',
    svg: `${pie(90, 80, 56, 0.95)}
      ${T(230, 70, 'ざっしゅ やく 95%', 'tx')}
      ${T(230, 96, 'あいち・かながわ', 'tx-s')}
      ${T(160, 160, '1990ねんだい', 'tx')}`,
  };

  F['df-hist-2001'] = {
    alt: '2001ねんの かんきょうしょうの ちょうさでは、セイヨウタンポポに みえる ものの 85%が ざっしゅ。その あとの けんきゅうで やく 76%と いう みつもりも',
    box: '0 0 320 188',
    svg: `${pie(80, 80, 52, 0.85)}${T(80, 150, '2001ねん：85%', 'tx')}
      ${pie(230, 80, 52, 0.76)}${T(230, 150, 'のちの みつもり：76%', 'tx')}
      ${T(160, 180, 'だいだいいろが ざっしゅ', 'tx-s')}`,
  };

  F['df-hist-kinki'] = {
    alt: '2005ねんの たんぽぽ ちょうさ・きんきの たね 486かぶを しらべると、70.4%が ざっしゅ。わかやまけん 49%から ならけん 92%まで',
    box: '0 0 320 200',
    svg: `${bar(40, 150, 56, 49, 'orange', 'わかやま', '49%')}
      ${bar(132, 150, 56, 70, 'orange', 'きんき ぜんぶ', '70.4%')}
      ${bar(224, 150, 56, 92, 'orange', 'なら', '92%')}
      <path class="ln thin" d="M20 150H300"/>
      ${T(160, 192, '486かぶの うち ざっしゅの わりあい', 'tx-s')}`,
  };

  F['df-hist-people'] = {
    alt: 'たんぽぽの ことを すこしずつ あきらかに した ひとたち。1903ねん ラウンキエル、1904ねん まきの、1973ねん ほったと しみん、1985ねん もりた、2001ねん ぜんこくの しみん',
    box: '0 0 320 160',
    svg: `${[['1903', 'ラウンキエル', 'orange'], ['1904', 'まきの', 'green'], ['1973', 'ほったと しみん', 'blue'], ['1985', 'もりた', 'purple'], ['2001', 'ぜんこくの しみん', 'pink']].map(([y, n, c], i) => {
        const x = 34 + i * 63;
        return `${person(x, 30, c)}${T(x, 92, y, 'tx')}${T(x, 112, n.split(' ')[0], 'tx-s')}${n.includes(' ') ? T(x, 126, n.split(' ').slice(1).join(' '), 'tx-s') : ''}`;
      }).join('')}
      <path class="arw" d="M20 146H300"/>`,
  };

  F['df-look-history'] = {
    alt: 'まちなかの みちばたと、たんぼや さとやまの ちかくで、はなの したの みどりの へんが そりかえっているかを みくらべる。くるまに きを つけ、みるだけ',
    box: '0 0 320 190',
    svg: `<path d="M10 150H150V162H10Z" class="gray"/><path class="ln thin" d="M10 150H150"/>
      <rect class="pale" x="24" y="70" width="40" height="80"/><rect class="ln thin" x="24" y="70" width="40" height="80"/>
      ${headSide(110, 112, 1, true, 24)}${T(80, 180, 'まち', 'tx')}
      ${GROUND(150, 170, 310)}<path d="M180 150L300 150L300 130L180 130Z" class="glass"/><path class="ln thin" d="M180 130H300"/>
      ${headSide(220, 104, 1, false, 32)}${headSide(270, 110, 1, false, 26)}${T(240, 180, 'たんぼの ちかく', 'tx')}
      ${T(160, 30, 'どっちに にほんの たんぽぽ？', 'tx')}`,
  };

  // ================= ことば =================
  F['dandelion-words'] = {
    alt: 'たんぽぽの なまえは、つづみと いう ちいさな たいこの おと「たん・ぽぽ」から きたと いう せつが ゆうりょく',
    box: '0 0 320 170',
    svg: `${drum(90, 80, 1.4)}${T(90, 150, 'つづみ', 'tx')}
      ${T(190, 50, 'たん', 'tx-b')}${T(230, 76, 'ぽ', 'tx-b')}${T(262, 100, 'ぽ', 'tx-b')}
      ${headSide(250, 138, 0.6, false, 6)}`,
  };

  F['df-word-tsuzumi'] = {
    alt: 'つづみは てで うつ ちいさな たいこ。たんぽぽを つづみに みたて、その おと「たん・ぽぽ」を まねた こどもの ことばと いう せつ',
    box: '0 0 320 170',
    svg: `${drum(80, 74, 1.3)}${T(80, 140, 'てで うつ たいこ', 'tx-s')}
      ${A('M130 74h40')}
      ${T(240, 60, 'たん・ぽぽ', 'tx-b')}${T(240, 90, 'こどもの ことば？', 'tx-s')}
      ${T(160, 164, 'やなぎた くにおの せつ', 'tx-s')}`,
  };

  F['df-word-stem-drum'] = {
    alt: 'やなぎたの せつめいでは、たんぽぽの くきの りょうはしを ほそく さいて みずに つけると、そとがわに そりかえって つづみの かたちに なる',
    box: '0 0 320 170',
    svg: `<path d="M40 80H120" style="stroke:${STEM};stroke-width:6;stroke-linecap:round"/>
      ${T(80, 60, 'くき', 'tx-s')}${A('M130 80h30')}
      <rect class="glass" x="170" y="40" width="130" height="90" rx="6" opacity=".7"/><rect class="ln thin" x="170" y="40" width="130" height="90" rx="6"/>
      <path d="M210 85H260" style="stroke:${STEM};stroke-width:6"/>
      ${[-1, 1].map(s => [-10, -4, 4, 10].map(d => `<path d="M${s < 0 ? 210 : 260} 85q${s * 10} ${d * 0.4} ${s * 14} ${d * 2.4}" style="fill:none;stroke:${STEM};stroke-width:2"/>`).join('')).join('')}
      ${T(235, 150, 'そりかえって つづみの かたち', 'tx-s')}`,
  };

  F['df-word-bud'] = {
    alt: 'ちほうに よっては「つづみぐさ」とも よぶ。きんだいち はるひこは、つぼみの かたちが つづみに にているからと せつめいした',
    box: '0 0 320 170',
    svg: `${headSide(80, 70, 1.8, false, 30, true)}${T(80, 150, 'つぼみ', 'tx-s')}
      ${T(160, 80, '≒', 'tx-b')}
      ${drum(240, 76, 1)}${T(240, 150, 'つづみ', 'tx-s')}
      ${T(160, 24, 'つづみぐさ', 'tx-b')}`,
  };

  F['df-word-heian'] = {
    alt: 'へいあん じだいの ほんでは、ちゅうごくの なまえ「ほこうえい」の にほんの なまえとして「タナ」「フチナ」が かかれている',
    box: '0 0 320 160',
    svg: `${book(30, 40, 90, 60)}${T(75, 124, 'へいあん じだいの ほん', 'tx-s')}
      ${T(200, 50, 'ほこうえい ＝', 'tx', 'middle')}
      ${T(200, 84, 'タナ', 'tx-b')}${T(270, 84, 'フチナ', 'tx-b')}
      ${T(235, 120, '（おなじ ものの なまえ）', 'tx-s')}`,
  };

  F['df-word-tana'] = {
    alt: 'タナは「たな（たんぼの なっぱ）」で、それが「タン」に かわり、わたげが ほうけて ひろがる「ホホ」が ついて タンポポに なったと いう せつも ある',
    box: '0 0 320 160',
    svg: `${T(46, 50, 'たな', 'tx-b')}${T(46, 72, '（たの な）', 'tx-s')}
      ${A('M76 46h26')}${T(132, 50, 'タン', 'tx-b')}
      ${T(170, 50, '＋', 'tx-b')}
      ${seedBall(214, 46, 16, 26)}${T(214, 104, 'ホホ', 'tx-b')}
      ${A('M238 46h14')}${T(260, 51, 'タンポポ', 'tx', 'start')}
      ${T(160, 146, 'ひとつの せつ（ほかの せつも ある）', 'tx-s')}`,
  };

  F['df-word-kanji'] = {
    alt: '「ほこうえい」は ちゅうごくの なまえ。「ぼくこうおう」が なまった ものとも いわれ、「おう」は ケシの こと。たんぽぽも ケシも、きると しろい しるが でる',
    box: '0 0 320 170',
    svg: `${T(80, 40, 'ほこうえい', 'tx-b')}${T(80, 62, '（ちゅうごくの なまえ）', 'tx-s')}
      ${T(240, 40, 'ぼくこうおう', 'tx')}${T(240, 62, '（おう ＝ ケシ）', 'tx-s')}
      ${A('M196 40h-48')}
      <path d="M60 140V100" style="stroke:${STEM};stroke-width:5"/><path d="M60 100c-2 6 -2 12 0 16" style="fill:none;stroke:#fffdf8;stroke-width:3"/>
      <circle cx="60" cy="100" r="5" style="fill:#fffdf8;stroke:#b8bcc0"/>${T(110, 124, 'しろい しる', 'tx-s')}
      <path d="M240 140V100" style="stroke:${STEM};stroke-width:5"/><ellipse cx="240" cy="94" rx="10" ry="12" class="green"/>
      <circle cx="240" cy="108" r="4" style="fill:#fffdf8;stroke:#b8bcc0"/>${T(290, 124, 'ケシも', 'tx-s')}`,
  };

  F['df-word-names'] = {
    alt: 'がいこくの なまえ。えいごの ダンデライオンは ライオンの は、フランスごの ピサンリは おねしょ、がくめいの タラクサクムは にがい やさい',
    box: '0 0 320 180',
    svg: `${[['ダンデライオン', 'ライオンの は', 'えいご'], ['ピサンリ', 'おねしょ', 'フランスご'], ['タラクサクム', 'にがい やさい', 'がくめい']].map(([n, m, l], i) => {
        const y = 36 + i * 52;
        return `<rect class="pale" x="16" y="${y - 22}" width="288" height="40" rx="6"/><rect class="ln thin" x="16" y="${y - 22}" width="288" height="40" rx="6"/>
          ${T(30, y - 4, n, 'tx-k', 'start')}${T(30, y + 12, l, 'tx-s', 'start')}${T(180, y + 4, '→ ' + m, 'tx-k', 'start')}`;
      }).join('')}`,
  };

  F['df-word-lion'] = {
    alt: 'えいごの ダンデライオンは、フランスごの「ライオンの は」から。はの ふちの ぎざぎざが ライオンの はに にているから',
    box: '0 0 320 180',
    svg: `${leaf(40, 170, 1.5, 18)}
      ${T(70, 24, 'はの ぎざぎざ', 'tx')}
      ${T(172, 104, 'にてる', 'tx-s')}
      <path d="M200 90L214 120L228 90L242 120L256 90L270 120L284 90" style="fill:#fffdf8;stroke:#4d4b44;stroke-width:1.6;stroke-linejoin:round"/>
      <path d="M196 86Q240 70 288 86" style="fill:none;stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>
      ${T(242, 150, 'ライオンの は', 'tx')}${T(242, 168, '（ダン・ド・リオン）', 'tx-s')}`,
  };

  F['df-word-pissenlit'] = {
    alt: 'フランスでは、おしっこを でやすく する くすりに つかった ことから「ピサンリ（ねしょうべん）」とも よぶ',
    box: '0 0 320 150',
    svg: `${headSide(60, 50, 1.2, true, 40)}
      ${A('M100 70h30')}
      <rect class="white" x="146" y="40" width="44" height="56" rx="6"/><rect class="ln thin" x="146" y="40" width="44" height="56" rx="6"/>
      ${T(168, 72, 'くすり', 'tx-s')}
      ${T(250, 60, 'ピサンリ', 'tx-b')}${T(250, 84, '（ねしょうべん）', 'tx-s')}
      ${T(160, 136, 'おしっこを でやすく する くすり', 'tx-s')}`,
  };

  F['df-word-scope'] = {
    alt: 'えいごの ダンデライオンや ドイツごの レーヴェンツァーンは、もとは セイヨウタンポポだけの なまえ。のちに たんぽぽの なかま ぜんたいの なまえに なった',
    box: '0 0 320 170',
    svg: `${T(70, 24, 'もとは', 'tx-s')}<circle cx="70" cy="80" r="40" class="ln thin dash"/>${headSide(70, 70, 1, true, 20)}
      ${T(70, 140, 'セイヨウタンポポ', 'tx-s')}
      ${A('M120 80h30')}
      ${T(240, 14, 'のちに', 'tx-s')}<circle cx="240" cy="82" r="56" class="ln thin dash"/>
      ${headSide(210, 66, 0.8, true, 18)}${headSide(240, 76, 0.8, false, 18)}${headSide(270, 66, 0.8, false, 18)}
      ${T(240, 160, 'たんぽぽの なかま ぜんたい', 'tx-s')}`,
  };

  F['df-look-words'] = {
    alt: 'たんぽぽの はの ふちの ぎざぎざが ライオンの はに みえるか、つぼみが つづみに みえるか、なんかぶか みくらべる',
    box: '0 0 320 180',
    svg: `${GROUND(166)}
      ${leaf(40, 166, 0.9, 25)}${leaf(86, 166, 0.8, 5)}
      ${T(76, 30, 'はの ぎざぎざ', 'tx-s')}
      ${headSide(250, 80, 1.6, false, 50, true)}${T(250, 30, 'つぼみの かたち', 'tx-s')}
      ${eye(170, 70)}
      ${T(170, 100, 'みるだけ', 'tx-s')}`,
  };
  F['df-sunflower-same'] = {
    alt: 'たんぽぽも ひまわりも、ちいさな はなが たくさん あつまって ひとつに みえる',
    svg: `${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return `<ellipse cx="${(80+Math.cos(a)*24).toFixed(1)}" cy="${(92+Math.sin(a)*24).toFixed(1)}" rx="10" ry="3" transform="rotate(${i*22.5} ${(80+Math.cos(a)*24).toFixed(1)} ${(92+Math.sin(a)*24).toFixed(1)})" style="fill:${YEL}"/>`}).join('')}<circle cx="80" cy="92" r="14" style="fill:${YEL2}"/>${T(80, 150, 'たんぽぽ', 'tx-s')}${Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return `<ellipse cx="${(240+Math.cos(a)*34).toFixed(1)}" cy="${(92+Math.sin(a)*34).toFixed(1)}" rx="12" ry="6" transform="rotate(${i*180/7} ${(240+Math.cos(a)*34).toFixed(1)} ${(92+Math.sin(a)*34).toFixed(1)})" style="fill:${YEL}"/>`}).join('')}<circle cx="240" cy="92" r="24" style="fill:#7a5230"/>${T(240, 150, 'ひまわり', 'tx-s')}${T(160, 97, '＝', 'tx')}${T(160, 182, 'どちらも ちいさな はなの あつまり', 'tx-s')}`,
  };
})();
