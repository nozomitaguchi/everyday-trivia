// とけい (2): きほん（24じかん・60ぷん・みぎまわり）と ことば（どけい・クロック・うまの こく・おやつ）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const tag = (x, y, s, cls = 'white', w = 100) => `${box(x - w / 2, y - 14, w, 26, cls, 13)}${T(x, y + 4, s, ['white', 'pale', 'yellow', 'glass'].includes(cls) ? 'tx-s' : 'tx-w')}`;
  const rad = d => ((d - 90) * Math.PI) / 180;
  const pt = (cx, cy, r, d) => [(cx + r * Math.cos(rad(d))).toFixed(1), (cy + r * Math.sin(rad(d))).toFixed(1)];
  const face = (cx, cy, r, h, m, s, nums = true, sec = true) => {
    let t = '';
    for (let i = 0; i < 60; i++) { const [x1, y1] = pt(cx, cy, r * (i % 5 ? 0.9 : 0.84), i * 6), [x2, y2] = pt(cx, cy, r * 0.96, i * 6); t += `M${x1} ${y1}L${x2} ${y2}`; }
    let n = '';
    if (nums) for (let i = 1; i <= 12; i++) { const [x, y] = pt(cx, cy, r * 0.7, i * 30); n += T(x, +y + 4.5, i, 'tx-s'); }
    const [hx, hy] = pt(cx, cy, r * 0.48, h), [mx, my] = pt(cx, cy, r * 0.74, m), [sx, sy] = pt(cx, cy, r * 0.86, s);
    return `<circle class="white" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln" cx="${cx}" cy="${cy}" r="${r}"/>
      <path class="ln thin" d="${t}" style="stroke-width:1"/>${n}
      <path class="ln" d="M${cx} ${cy}L${hx} ${hy}" style="stroke-width:5"/>
      <path class="ln" d="M${cx} ${cy}L${mx} ${my}" style="stroke-width:3"/>
      ${sec ? `<path class="ln s-red" d="M${cx} ${cy}L${sx} ${sy}" style="stroke-width:1.6"/>` : ''}
      <circle class="coal" cx="${cx}" cy="${cy}" r="3.5"/>`;
  };
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(`M${x + Math.cos(a) * (r + 3)} ${y + Math.sin(a) * (r + 3)}L${x + Math.cos(a) * (r + 9)} ${y + Math.sin(a) * (r + 9)}`, 'thin s-soft'); }).join('')}`;
  const star = (x, y, r = 5, cls = 'yellow') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; } return `<path class="${cls}" d="${d}Z"/><path class="ln thin" d="${d}Z"/>`; };
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // まるい ひどけい（うえから）。shadow は かげの かくど
  const dialTop = (cx, cy, r, shadow, arrow = false) => `<ellipse class="pale" cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.55}"/><ellipse class="ln thin" cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.55}"/>
    ${(() => { const a = rad(shadow); return `<path d="M${cx} ${cy}L${(cx + Math.cos(a) * r * 0.85).toFixed(1)} ${(cy + Math.sin(a) * r * 0.85 * 0.55).toFixed(1)}" style="stroke:#555;stroke-width:5;stroke-linecap:round;opacity:.55"/>`; })()}
    <path class="coal" d="M${cx - 3} ${cy}V${cy - 30}h6V${cy}Z"/>
    ${arrow ? `<path class="arw" d="M${cx - r * 0.7} ${cy - r * 0.42}A${r * 0.8} ${r * 0.44} 0 0 1 ${cx + r * 0.7} ${cy - r * 0.42}"/>` : ''}`;

  // ---------- きほん ----------
  F['clock-basics'] = {
    alt: 'とけいは、じこくを しり、じかんを はかる どうぐ。もじばんには 12までの すうじが ならぶ',
    box: '0 0 320 200',
    svg: `${face(160, 100, 84, 300, 60, 150)}`,
  };
  F['cb-what'] = {
    alt: 'どんな とけいも、おなじ はやさで くりかえす もの（ふりこ、すいしょうの ふるえ）を かぞえて いる',
    box: '0 0 320 190',
    svg: `
      ${L('M70 30v20', '')}${L('M70 50l-24 80', '')}<circle class="yellow" cx="46" cy="134" r="12"/><circle class="ln thin" cx="46" cy="134" r="12"/>
      <path class="arw" d="M36 160q34 18 68 0" style="stroke-dasharray:3 3"/>
      ${T(70, 184, 'ふりこ', 'tx-s')}
      <g transform="translate(160 100)"><path class="glass" d="M-10 40V-20q0-10 10-10t10 10V40ZM-4 40V-14h8V40Z"/><path class="ln thin" d="M-14 40V-24q0-8 6-8M14 40V-24q0-8 -6-8"/></g>
      ${T(160, 184, 'すいしょう', 'tx-s')}
      ${A('M196 100h30')}
      ${box(236, 70, 70, 60, 'white', 8)}${T(271, 106, '1, 2, 3…', 'tx')}${T(271, 184, 'かぞえる', 'tx-s')}`,
  };
  F['cb-three-hands'] = {
    alt: 'みじかい はりは 12じかんで 1しゅう、ながい はりは 60ぷんで 1しゅう、ほそい はりは 60びょうで 1しゅう',
    box: '0 0 320 200',
    svg: `
      ${face(100, 100, 80, 120, 0, 240)}
      ${T(250, 46, 'みじかい はり', 'tx-s')}${T(250, 62, '12じかんで 1しゅう', 'tx')}
      ${T(250, 102, 'ながい はり', 'tx-s')}${T(250, 118, '60ぷんで 1しゅう', 'tx')}
      ${T(250, 158, 'ほそい あかい はり', 'tx-s')}${T(250, 174, '60びょうで 1しゅう', 'tx')}`,
  };
  F['cb-egypt-24'] = {
    alt: 'こだい エジプトの ひとは、ひの でから ひの いりまでを 12じかん、ひの いりから ひの でまでを 12じかんに わけた',
    box: '0 0 320 200',
    svg: `
      <path class="yellow" d="M160 100L160 10A90 90 0 0 1 160 190Z" opacity=".55"/>
      <path class="purple" d="M160 100L160 190A90 90 0 0 1 160 10Z" opacity=".55"/>
      <circle class="ln" cx="160" cy="100" r="90"/>
      ${Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(160, 100, 90, i * 15); return L(`M160 100L${x} ${y}`, 'thin s-soft'); }).join('')}
      ${sun(272, 36, 12)}${T(282, 80, 'ひる 12', 'tx')}
      ${star(56, 160, 9)}${T(56, 136, 'よる 12', 'tx')}`,
  };
  F['cb-shadow-clock'] = {
    alt: 'ひるは、ティーじがたの ぼうの かげで、ひの でから ひの いりまでを わけて はかった',
    box: '0 0 320 180',
    svg: `
      ${L('M10 140H310', '')}
      <path class="brown" d="M40 140h220v-12H40Z"/><path class="ln thin" d="M40 140h220v-12H40Z"/>
      <path class="brown" d="M40 128V96h12v32Z"/><path class="brown" d="M30 96h32v-8H30Z"/><path class="ln thin" d="M40 128V96h12v32ZM30 96h32v-8H30Z"/>
      ${[80, 120, 160, 200, 240].map((x, i) => `${L(`M${x} 128v-6`, '')}${T(x, 120, i + 1, 'tx-s')}`).join('')}
      <path d="M52 132H170" style="stroke:#555;stroke-width:6;opacity:.45"/>
      ${sun(20, 40, 12)}${L('M30 50L170 130', 'thin s-soft')}
      ${T(160, 168, 'かげの さきで じかんを よむ', 'tx-s')}`,
  };
  F['cb-decan'] = {
    alt: 'よるは ほしで はかった。めじるしの ほし（デカン）が じゅんに のぼるのを かぞえると、よるでも じこくが わかった',
    box: '0 0 320 190',
    svg: `
      <rect class="coal" x="10" y="10" width="300" height="170" rx="10"/>
      ${L('M10 150H310', 's-soft')}
      ${[[50, 140], [100, 110], [150, 80], [200, 60], [250, 50]].map(([x, y], i) => `${star(x, y, 7, 'yellow')}<text class="tx-s" x="${x}" y="${y + 24}" text-anchor="middle" style="fill:#f0e2b0">${i + 1}</text>`).join('')}
      <path class="arw" d="M40 168H280" style="stroke:#f0e2b0"/>
      <text class="tx-s" x="160" y="30" text-anchor="middle" style="fill:#f0e2b0">ほしが じゅんに のぼる</text>`,
  };
  F['cb-12-12'] = {
    alt: '1にちを 24に わけたと いうより、ひると よるを 12ずつに わけたと する ほうが しぜん。12に わける ものは おおいが、24は めずらしい',
    box: '0 0 320 180',
    svg: `
      ${box(20, 30, 120, 50, 'yellow', 10)}${T(80, 62, 'ひる 12', 'tx-k')}
      ${box(20, 100, 120, 50, 'purple', 10)}${T(80, 132, 'よる 12', 'tx-w')}
      ${T(230, 40, '12に わける もの', 'tx-s')}
      ${tag(230, 70, 'じゅうにし', 'white', 110)}${tag(230, 104, '1ねん 12かげつ', 'white', 130)}${tag(230, 138, 'せいざ 12', 'white', 110)}`,
  };
  F['cb-finger-12'] = {
    alt: 'なぜ 12かには、つきの みちかけの かずから という せつや、おやゆびで ほかの 4ほんの ゆびの かんせつ（3つずつで 12）を かぞえた という せつが ある',
    box: '0 0 320 210',
    svg: `
      <path class="pale" d="M60 200V120q0-8 8-8h100q8 0 8 8v80Z"/><path class="ln thin" d="M60 200V120q0-8 8-8h100q8 0 8 8v80"/>
      ${[0, 1, 2, 3].map(i => { const x = 76 + i * 28, h = [70, 78, 72, 58][i]; return `<path class="pale" d="M${x - 11} 116V${116 - h + 11}a11 11 0 0 1 22 0V116Z"/><path class="ln thin" d="M${x - 11} 116V${116 - h + 11}a11 11 0 0 1 22 0V116Z"/>${[0.2, 0.52, 0.82].map((f, k) => `<circle class="yellow" cx="${x}" cy="${116 - h * f}" r="5"/>${T(x, 116 - h * f + 4, 12 - i * 3 - k, 'tx-k')}`).join('')}`; }).join('')}
      <g transform="translate(60 150) rotate(-50)"><path class="pale" d="M-12 0V-46a12 12 0 0 1 24 0V0Z"/><path class="ln thin" d="M-12 0V-46a12 12 0 0 1 24 0V0Z"/></g>
      ${T(250, 70, 'かんせつ', 'tx-s')}${T(250, 90, '3×4＝12', 'tx')}
      ${T(250, 150, 'せつ（たしかでは', 'tx-s')}${T(250, 166, 'ない）', 'tx-s')}`,
  };
  F['cb-unequal'] = {
    alt: 'ひると よるを 12ずつに わけると、ひるの ながい なつは ひるの 1じかんが ながく、ふゆは みじかく なる',
    box: '0 0 320 180',
    svg: `
      ${T(40, 56, 'なつ', 'tx', 'start')}${T(40, 126, 'ふゆ', 'tx', 'start')}
      <rect class="yellow" x="80" y="40" width="180" height="24"/><rect class="purple" x="260" y="40" width="40" height="24"/>
      ${Array.from({ length: 6 }, (_, i) => L(`M${80 + i * 30} 40v24`, 'thin')).join('')}
      <rect class="yellow" x="80" y="110" width="110" height="24"/><rect class="purple" x="190" y="110" width="110" height="24"/>
      ${Array.from({ length: 6 }, (_, i) => L(`M${80 + i * 18.3} 110v24`, 'thin')).join('')}
      ${L('M80 40h220v24H80ZM80 110h220v24H80Z', 'thin')}
      ${T(125, 86, 'ひるの 1じかん ながい', 'tx-s')}${T(125, 156, 'ひるの 1じかん みじかい', 'tx-s')}`,
  };
  F['cb-equal-hours'] = {
    alt: 'きげんぜん 2せいきごろ、ヒッパルコスが 1にちを ひとしい 24じかんに わける かんがえを だした。ながさの きまった じかんが ひろまったのは、14せいきに きかいの とけいが あらわれてから',
    box: '0 0 320 190',
    svg: `
      ${T(90, 34, 'きげんぜん 2せいき', 'tx-s')}${T(90, 54, 'ヒッパルコス', 'tx')}
      ${box(30, 70, 120, 30, 'white', 4)}${Array.from({ length: 12 }, (_, i) => L(`M${30 + i * 10} 70v30`, 'thin')).join('')}
      ${T(90, 120, 'ひとしい じかん', 'tx-s')}
      ${A('M158 86h20')}
      ${T(240, 34, '14せいき', 'tx-s')}${T(240, 54, 'きかいの とけい', 'tx')}
      <rect class="gray" x="214" y="70" width="52" height="90" rx="4"/><rect class="ln thin" x="214" y="70" width="52" height="90" rx="4"/>
      ${face(240, 100, 20, 0, 0, 0, false, false)}
      ${T(240, 182, 'ひろまる', 'tx-s')}`,
  };
  F['cb-sixty'] = {
    alt: '60は 2・3・4・5・6・10・12・15・20・30で わりきれる。バビロニアの ひとは 60で くらいが あがる かぞえかたで てんもんがくの けいさんを した',
    box: '0 0 320 200',
    svg: `
      <circle class="yellow" cx="80" cy="100" r="50"/><circle class="ln" cx="80" cy="100" r="50"/>
      <text class="tx-b" x="80" y="112" text-anchor="middle" style="font-size:34px">60</text>
      ${[2, 3, 4, 5, 6, 10, 12, 15, 20, 30].map((n, i) => `${box(160 + (i % 2) * 74, 22 + Math.floor(i / 2) * 32, 64, 26, 'white', 13)}${T(192 + (i % 2) * 74, 40 + Math.floor(i / 2) * 32, `÷${n}`, 'tx-s')}`).join('')}
      ${T(80, 176, 'わりきれる かずが おおい', 'tx-s')}`,
  };
  F['cb-minute-second'] = {
    alt: '1じかんを 60に わけた 1つめを「だい1の ちいさい ぶぶん」、それを また 60に わけたものを「だい2の ちいさい ぶぶん」と よび、ミニット（ふん）と セカンド（びょう）に なった',
    box: '0 0 320 200',
    svg: `
      ${box(20, 30, 280, 26, 'yellow', 4)}${T(160, 48, '1じかん', 'tx-k')}
      ${A('M160 60v14')}
      ${box(20, 80, 280, 26, 'white', 4)}${Array.from({ length: 60 }, (_, i) => L(`M${20 + i * 280 / 60} 80v${i % 5 ? 6 : 12}`, 'thin')).join('')}
      <rect class="orange" x="20" y="80" width="${280 / 60}" height="26"/>
      ${T(160, 128, 'だい1の ちいさい ぶぶん → ミニット（ふん）', 'tx-s')}
      ${A('M160 136v14')}
      ${box(20, 156, 280, 20, 'white', 4)}<rect class="red" x="20" y="156" width="4" height="20"/>
      ${T(160, 194, 'だい2の ちいさい ぶぶん → セカンド（びょう）', 'tx-s')}`,
  };
  F['cb-sundial-shadow'] = {
    alt: 'きたはんきゅうでは、たいようが そらを うごくにつれて ひどけいの かげが みぎまわりに うごく。とけいの はりも おなじ むきに まわるように した',
    box: '0 0 320 200',
    svg: `
      ${dialTop(90, 130, 70, 250, true)}
      ${T(90, 190, 'ひどけいの かげ', 'tx-s')}
      ${face(240, 110, 60, 0, 60, 0, false, false)}
      <path class="arw" d="M200 50A70 70 0 0 1 286 56"/>
      ${T(240, 190, 'とけいの はり', 'tx-s')}
      ${T(160, 24, 'おなじ むき', 'tx')}`,
  };
  F['cb-florence'] = {
    alt: 'イタリアの フィレンツェだいせいどうに ある 1443ねんの とけいは、はりが ひだりまわり。とうじは もじばんの きまりが なかった',
    box: '0 0 320 200',
    svg: `
      <circle class="white" cx="110" cy="100" r="74"/><circle class="ln" cx="110" cy="100" r="74"/>
      ${Array.from({ length: 24 }, (_, i) => { const [x1, y1] = pt(110, 100, 64, i * 15), [x2, y2] = pt(110, 100, 72, i * 15); return L(`M${x1} ${y1}L${x2} ${y2}`, 'thin'); }).join('')}
      ${L('M110 100L110 44', '')}<circle class="coal" cx="110" cy="100" r="4"/>
      <path class="arw" d="M170 50A80 80 0 0 0 50 50"/>
      ${T(250, 70, '1443ねん', 'tx-b')}${T(250, 96, 'フィレンツェ', 'tx-s')}${T(250, 130, 'ひだりまわり', 'tx')}
      ${T(250, 160, 'はりは あとの しゅうり', 'tx-s')}`,
  };
  F['clock-cb-look'] = {
    alt: 'はれた ひに、ぼうや でんちゅうの かげの さきを あさと ひると ゆうがたで みくらべて、どちらまわりに うごくか よそうしてから たしかめる。たいようを ちょくせつ みない',
    box: '0 0 320 200',
    svg: `
      ${L('M10 170H310', '')}
      <path class="gray" d="M156 170V60h8v110Z"/><path class="ln thin" d="M156 170V60h8v110Z"/>
      <path d="M160 170L50 150" style="stroke:#555;stroke-width:5;opacity:.4"/>${T(46, 140, 'あさ', 'tx-s')}
      <path d="M164 170L176 150" style="stroke:#555;stroke-width:5;opacity:.4"/>${T(196, 150, 'ひる', 'tx-s')}
      <path d="M160 170L270 150" style="stroke:#555;stroke-width:5;opacity:.4"/>${T(276, 140, 'ゆうがた', 'tx-s')}
      ${T(160, 40, 'どっち まわり？', 'tx')}`,
  };

  // ---------- ことば ----------
  F['clock-words'] = {
    alt: '「とけい」に「時計」と かくのは あてじ。もとの かきかたは「土圭」で、ひどけいの ことだった',
    box: '0 0 320 200',
    svg: `
      ${box(30, 50, 110, 90, 'pale', 10)}<text class="tx-b" x="85" y="110" text-anchor="middle" style="font-size:40px">土圭</text>
      ${A('M150 95h24')}
      ${box(184, 50, 110, 90, 'white', 10)}<text class="tx-b" x="239" y="110" text-anchor="middle" style="font-size:40px">時計</text>
      ${T(85, 166, 'もと（ひどけい）', 'tx-s')}${T(239, 166, 'えどじだいに ひろまる', 'tx-s')}`,
  };
  F['cw-dokei'] = {
    alt: 'とけいの かきかたは ほんらい「土圭」で、ひどけいの ことだった。「時計」は あてじ',
    box: '0 0 320 190',
    svg: `
      ${dialTop(90, 120, 66, 220)}
      ${T(90, 180, 'ひどけい', 'tx-s')}
      ${box(190, 40, 110, 70, 'pale', 10)}<text class="tx-b" x="245" y="88" text-anchor="middle" style="font-size:32px">土圭</text>
      ${T(245, 132, 'とけい と よむ', 'tx-s')}${T(245, 152, '「時計」は あてじ', 'tx-s')}`,
  };
  F['cw-hikage'] = {
    alt: '「土圭」は、とちの ほうがくや あつさ さむさ、じかんなどを ひかげで はかる きぐ',
    box: '0 0 320 180',
    svg: `
      ${L('M10 150H310', '')}
      ${sun(50, 40, 14)}
      <path class="coal" d="M156 150V70h8v80Z"/>
      <path d="M160 150L280 150" style="stroke:#555;stroke-width:6;opacity:.45"/>
      ${L('M60 50L160 70', 'thin s-soft')}
      ${T(230, 136, 'かげの ながさ・むき', 'tx-s')}
      ${T(160, 176, 'ほうがく・きせつ・じかんが わかる', 'tx-s')}`,
  };
  F['cw-tokihakari'] = {
    alt: 'えどじだいには、わごの「ときはかり」を かんじで かいたと おもわれる「時計」が ひろく つかわれた',
    box: '0 0 320 170',
    svg: `
      ${tag(80, 60, 'とき ＋ はかり', 'yellow', 130)}${A('M150 60h24')}
      ${box(190, 30, 100, 60, 'white', 8)}<text class="tx-b" x="240" y="72" text-anchor="middle" style="font-size:30px">時計</text>
      ${T(80, 100, 'わご（にほんの ことば）', 'tx-s')}${T(240, 112, 'かんじで かく', 'tx-s')}
      ${T(160, 152, 'えどじだいに ひろまる', 'tx')}`,
  };
  F['cw-jishingi'] = {
    alt: 'えどの おわりから めいじの はじめには、「時器」「時辰儀」「時辰表」という かきかたも いちじ つかわれた',
    box: '0 0 320 160',
    svg: `
      ${['時器', '時辰儀', '時辰表'].map((s, i) => `${box(20 + i * 100, 40, 80, 56, 'pale', 8)}<text class="tx-b" x="${60 + i * 100}" y="76" text-anchor="middle" style="font-size:22px">${s}</text>`).join('')}
      ${T(160, 128, 'えどの おわり〜めいじの はじめ', 'tx-s')}${T(160, 146, 'いちじだけ', 'tx-s')}`,
  };
  F['clock-cw-table'] = {
    alt: 'かきかたの うつりかわり。土圭（もと）、時計（えどじだい）、時器・時辰儀・時辰表（えどの おわり〜めいじの はじめ）',
    box: '0 0 320 160',
    svg: `
      ${L('M20 90H300', '')}
      ${[['土圭', 'もと', 60], ['時計', 'えど', 160], ['時辰儀', 'えどの おわり', 260]].map(([a, b, x]) => `${L(`M${x} 84v12`, '')}${box(x - 40, 30, 80, 40, 'white', 8)}<text class="tx-b" x="${x}" y="58" text-anchor="middle" style="font-size:20px">${a}</text>${T(x, 116, b, 'tx-s')}`).join('')}
      ${T(160, 146, 'いまは「時計」', 'tx')}`,
  };
  F['cw-kanji'] = {
    alt: '「時」は おとを あらわす「寺」を もつ じ。「計」は「言」と「十」を あわせた じで、かぞえる・はかるの いみ',
    box: '0 0 320 170',
    svg: `
      ${box(20, 30, 70, 70, 'white', 8)}<text class="tx-b" x="55" y="80" text-anchor="middle" style="font-size:42px">時</text>
      ${T(55, 124, 'おとは「寺（じ）」', 'tx-s')}
      ${box(170, 30, 70, 70, 'white', 8)}<text class="tx-b" x="205" y="80" text-anchor="middle" style="font-size:42px">計</text>
      ${T(205, 124, '言 ＋ 十', 'tx-s')}${T(205, 144, 'かぞえる・はかる', 'tx-s')}`,
  };
  const bell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="yellow" d="M-30 30q0-60 30-60t30 60h8v8h-76v-8Z"/><path class="ln thin" d="M-30 30q0-60 30-60t30 60h8v8h-76v-8Z"/><circle class="coal" cx="0" cy="44" r="6"/>${L('M0 -30v-10', '')}</g>`;
  F['cw-clock-bell'] = {
    alt: 'えいごの クロックは、ちゅうせいの ラテンごで「かね」を あらわす クロッカから',
    box: '0 0 320 190',
    svg: `
      ${bell(80, 90, 1.3)}
      ${T(80, 178, 'クロッカ（かね）', 'tx-s')}
      ${A('M140 90h30')}
      ${tag(240, 90, 'クロック', 'white', 110)}
      ${T(240, 130, 'とけい', 'tx-s')}`,
  };
  F['cw-oclock'] = {
    alt: '3じを スリー・オクロックと いう ときの オクロックは、オブ・ザ・クロック（とけいの）を みじかく した もの',
    box: '0 0 320 170',
    svg: `
      ${face(70, 85, 56, 90, 0, 0, true, false)}
      ${tag(220, 60, 'オブ・ザ・クロック', 'white', 160)}${A('M220 78v20')}${tag(220, 120, 'オクロック', 'yellow', 120)}
      ${T(220, 156, '1720ねん ごろから', 'tx-s')}`,
  };
  F['cw-watch'] = {
    alt: 'ウォッチは、ふるい えいごの「みはる、めを さまして いる」から。「ねて いる ひとを おこす とけい」から「ちいさな とけい」の いみに なった',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(70 90)"><circle class="white" r="34"/><circle class="ln" r="34"/><path class="ln" d="M0 0V-22M0 0l14 6"/><path class="gray" d="M-14 -34v-26h28v26M-14 34v26h28v-26"/><path class="ln thin" d="M-14 -34v-26h28v26M-14 34v26h28v-26"/></g>
      ${T(220, 50, 'みはる・めを さます', 'tx-s')}${A('M220 58v14')}
      ${T(220, 94, 'ひとを おこす とけい', 'tx-s')}${A('M220 102v14')}
      ${T(220, 138, 'ちいさな とけい', 'tx')}`,
  };
  F['cw-clockwise'] = {
    alt: '「とけいまわり」は、とけいの はりと おなじ ほうこうに まわる こと、みぎまわり。えいごの クロックワイズは 1882ねんから',
    box: '0 0 320 180',
    svg: `
      ${face(90, 90, 60, 0, 0, 0, false, false)}
      <path class="arw" d="M40 40A70 70 0 0 1 150 40"/>
      ${T(230, 70, 'とけいまわり', 'tx')}${T(230, 92, '＝ みぎまわり', 'tx-s')}
      ${T(230, 134, 'クロックワイズ', 'tx-s')}${T(230, 152, '1882ねんから', 'tx-s')}`,
  };
  const ETO = ['ね', 'うし', 'とら', 'う', 'たつ', 'み', 'うま', 'ひつじ', 'さる', 'とり', 'いぬ', 'い'];
  F['cw-uma'] = {
    alt: 'しょうごは、じゅうにしの うまの こくの まんなか。うまの こくは いまの 11じから 13じ',
    box: '0 0 320 230',
    svg: `
      <circle class="white" cx="160" cy="115" r="100"/><circle class="ln" cx="160" cy="115" r="100"/>
      ${(() => { const a1 = rad(165), a2 = rad(195); return `<path class="yellow" d="M160 115L${160 + Math.cos(a1) * 100} ${115 + Math.sin(a1) * 100}A100 100 0 0 1 ${160 + Math.cos(a2) * 100} ${115 + Math.sin(a2) * 100}Z"/>`; })()}
      ${Array.from({ length: 12 }, (_, i) => { const [x1, y1] = pt(160, 115, 0, i * 30 + 15), [x2, y2] = pt(160, 115, 100, i * 30 + 15); const [tx, ty] = pt(160, 115, 78, i * 30); return `${L(`M${x1} ${y1}L${x2} ${y2}`, 'thin s-soft')}${T(tx, +ty + 4, ETO[i], 'tx-s')}`; }).join('')}
      ${T(240, 222, 'しょうご（12じ）', 'tx-s', 'start')}`,
  };
  F['cw-gozen-gogo'] = {
    alt: 'ごぜん・ごごの「ご」も うまの こくで しょうごの こと。ごぜんは よるの 12じから しょうごまで、ごごは しょうごから よるの 12じまで',
    box: '0 0 320 160',
    svg: `
      ${L('M20 100H300', '')}
      <rect class="glass" x="20" y="60" width="140" height="40"/><rect class="yellow" x="160" y="60" width="140" height="40" opacity=".6"/>
      ${L('M20 60v40M160 50v60M300 60v40', '')}
      ${T(90, 86, 'ごぜん', 'tx')}${T(230, 86, 'ごご', 'tx')}
      ${T(20, 126, 'よる12じ', 'tx-s')}${T(160, 126, 'しょうご', 'tx-s')}${T(300, 126, 'よる12じ', 'tx-s')}
      ${T(160, 40, '「ご」＝ うま（しょうご）', 'tx-s')}`,
  };
  F['cw-oyatsu'] = {
    alt: '「やつ」は むかしの じこくの なまえで、いまの ごご2じごろ。おやつは やつどきに たべた ことから、ごご3じ ぜんごの かんしょく',
    box: '0 0 320 180',
    svg: `
      ${face(80, 90, 60, 60, 0, 0, true, false)}
      ${T(80, 172, 'ごご 2じ ごろ ＝ やつ', 'tx-s')}
      <ellipse class="white" cx="230" cy="120" rx="60" ry="14"/><ellipse class="ln thin" cx="230" cy="120" rx="60" ry="14"/>
      <path class="brown" d="M200 116q0-24 30-24t30 24Z"/><path class="ln thin" d="M200 116q0-24 30-24t30 24Z"/>
      <path class="pink" d="M222 92q0-12 8-12t8 12Z"/>
      ${T(230, 60, 'おやつ', 'tx-b')}${T(230, 160, 'ごご 3じ ぜんご', 'tx-s')}`,
  };
  F['clock-cw-look'] = {
    alt: 'いえの とけいや うでどけいの もじばんに、クロックや ウォッチの もじが ないか みる。おきどけいと うでどけいで くらべる',
    box: '0 0 320 190',
    svg: `
      <rect class="brown" x="30" y="40" width="110" height="120" rx="10"/><rect class="ln thin" x="30" y="40" width="110" height="120" rx="10"/>
      ${face(85, 96, 42, 300, 60, 0, false, false)}
      <rect class="white" x="60" y="140" width="50" height="12" rx="3"/>${T(85, 150, '？', 'tx-s')}
      <g transform="translate(230 100)"><circle class="white" r="38"/><circle class="ln" r="38"/><path class="ln" d="M0 0V-24M0 0l16 8"/><path class="gray" d="M-16 -38v-30h32v30M-16 38v30h32v-30"/><path class="ln thin" d="M-16 -38v-30h32v30M-16 38v30h32v-30"/><rect class="white" x="-16" y="12" width="32" height="10" rx="2"/>${T(0, 21, '？', 'tx-s')}</g>
      ${T(85, 182, 'おきどけい', 'tx-s')}${T(230, 182, 'うでどけい', 'tx-s')}`,
  };
})();
