// ゼリーの絵（jlb- きほん、jlg- ゼラチンと かんてん、jlm- とける おんど、jlp- パイナップル、jlh- れきし、jlw- ことば）。部品は figures-kit2.js。
// 色の約束：ゼラチンの ゼリー＝もも・あか、かんてん＝うすい みどりがかった しろ、ゼラチンの ひも＝だいだい、かんてんの ひも＝みどり、みず＝みずいろ、こうそ（はさみ）＝きいろ、ねつ＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, sun, clock } = window.AHA_KIT2;
  const JR = '#e07a7a', JRS = '#b85656', AG = '#e9f0e2', AGS = '#9cb88f', GEL = '#e09d62', AGL = '#6fa86a', WAT = '#cde2e8';
  // ぷるんと した ゼリー（そこの まんなかが x,y）
  const jelly = (x, y, s = 1, col = JR, st = JRS, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${o.plate !== false ? `<ellipse cx="0" cy="4" rx="56" ry="9" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>` : ''}
      <path d="M-40 0L-34 -48Q-32 -62 -18 -62H18Q32 -62 34 -48L40 0Z" style="fill:${col};stroke:${st};stroke-width:2;opacity:.92"/>
      <path d="M-24 -50Q-22 -56 -14 -56" style="fill:none;stroke:#ffffff;stroke-width:4;stroke-linecap:round;opacity:.8"/>${o.fruit ? `<circle cx="8" cy="-24" r="9" style="fill:${o.fruit}"/>` : ''}</g>`;
  // カップの ゼリー
  const cupJ = (x, y, s = 1, col = JR, lvl = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -60H30L24 0H-24Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${-30 + 6 * (1 - lvl)} ${-60 * lvl + 6}H${30 - 6 * (1 - lvl)}L24 -2H-24Z" style="fill:${col};opacity:.85"/></g>`;
  // あみ（みずを かかえる）。cut: きれた ところ
  const mesh = (x, y, w = 120, h = 90, col = GEL, cut = false, water = true) => {
    const n = 5, m = 4; let s = '';
    if (water) for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) s += `<circle cx="${x + (i + 0.5) * w / (n - 1)}" cy="${y + (j + 0.5) * h / (m - 1)}" r="${Math.min(w / (n - 1), h / (m - 1)) * 0.3}" style="fill:${WAT}"/>`;
    for (let j = 0; j < m; j++) { const yy = y + j * h / (m - 1); s += cut ? Array.from({ length: n - 1 }, (_, i) => (i + j) % 2 ? '' : `<path d="M${x + i * w / (n - 1) + 4} ${yy}H${x + (i + 1) * w / (n - 1) - 4}" style="stroke:${col};stroke-width:4;stroke-linecap:round"/>`).join('') : `<path d="M${x} ${yy}H${x + w}" style="stroke:${col};stroke-width:4;stroke-linecap:round"/>`; }
    for (let i = 0; i < n; i++) { const xx = x + i * w / (n - 1); s += cut ? Array.from({ length: m - 1 }, (_, j) => (i + j) % 2 ? `<path d="M${xx} ${y + j * h / (m - 1) + 4}V${y + (j + 1) * h / (m - 1) - 4}" style="stroke:${col};stroke-width:4;stroke-linecap:round"/>` : '').join('') : `<path d="M${xx} ${y}V${y + h}" style="stroke:${col};stroke-width:4;stroke-linecap:round"/>`; }
    return s;
  };
  const thermo = (x, y, lvl, col = C.red, label = '') => `<rect x="${x - 7}" y="${y - 100}" width="14" height="100" rx="7" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="${x - 3}" y="${y - lvl}" width="6" height="${lvl}" rx="3" style="fill:${col}"/><circle cx="${x}" cy="${y + 4}" r="11" style="fill:${col}"/>${label ? T(x, y + 30, label, 'tx-s') : ''}`;
  const pot = (x, y, s = 1, inside = WAT) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 -50H46V-4Q46 6 36 6H-36Q-46 6 -46 -4Z" style="fill:${C.gray}"/><rect x="-42" y="-46" width="84" height="20" style="fill:${inside}"/><path d="M-60 -44H-46M46 -44H60" style="stroke:${C.gray};stroke-width:6;stroke-linecap:round"/></g>`;
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-12 -12 -4 -26Q-2 -16 4 -18Q0 -30 8 -38Q18 -20 10 0Z" style="fill:${C.orange}"/>`;
  const bone = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-26" y="-6" width="52" height="12" rx="4" style="fill:#f4ecdc;stroke:#c9b99a;stroke-width:1.5"/>${[-26, 26].map(cx => `<circle cx="${cx}" cy="-7" r="8" style="fill:#f4ecdc;stroke:#c9b99a;stroke-width:1.5"/><circle cx="${cx}" cy="7" r="8" style="fill:#f4ecdc;stroke:#c9b99a;stroke-width:1.5"/>`).join('')}</g>`;
  const seaweed = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[-14, 0, 14].map((dx, i) => `<path d="M${dx} 0Q${dx - 10} -20 ${dx} -40Q${dx + 10} -60 ${dx - 4} -76" style="fill:none;stroke:#c0504d;stroke-width:5;stroke-linecap:round"/>`).join('')}</g>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="20" ry="28" style="fill:${C.yellow}"/><path d="M-14 -14L14 14M-14 6L6 26M-6 -24L18 0M14 -14L-14 14M14 6L-6 26M6 -24L-18 0" style="stroke:#c99a2a;stroke-width:1.5"/><path d="M0 -26L-12 -48M0 -26L0 -52M0 -26L12 -48" style="stroke:${C.green};stroke-width:5;stroke-linecap:round"/></g>`;
  const kiwi = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#8a6a3c"/><circle cx="${x}" cy="${y}" r="${r - 4}" style="fill:#8fbf4a"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" style="fill:#f0f0d0"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<circle cx="${(x + r * 0.45 * Math.cos(a)).toFixed(1)}" cy="${(y + r * 0.45 * Math.sin(a)).toFixed(1)}" r="1.6" style="fill:#222"/>`; }).join('')}`;
  const scissors = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L26 -10M0 0L26 10" style="stroke:#5f686b;stroke-width:4;stroke-linecap:round"/><circle cx="-8" cy="-7" r="7" style="fill:none;stroke:${C.yellow};stroke-width:4"/><circle cx="-8" cy="7" r="7" style="fill:none;stroke:${C.yellow};stroke-width:4"/></g>`;
  const can = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-24" y="-56" width="48" height="56" rx="4" style="fill:#c9d0d3;stroke:${C.gray};stroke-width:2"/><rect x="-24" y="-44" width="48" height="30" style="fill:${C.yellow}"/><ellipse cx="0" cy="-56" rx="24" ry="5" style="fill:#e3e7e8;stroke:${C.gray}"/></g>`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 26; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const bag = (x, y, label, col = '#ffffff') => `<path d="M${x - 34} ${y}V${y - 80}H${x + 34}V${y}Z" style="fill:${col};stroke:${C.gray};stroke-width:2"/><path d="M${x - 34} ${y - 70}H${x + 34}" style="stroke:${C.gray};stroke-dasharray:3 3"/>${T(x, y - 40, label, 'tx-s')}`;
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" style="fill:#ffffff;stroke:${C.hair};stroke-width:2"/><circle cx="${x + 3}" cy="${y}" r="5" style="fill:${C.hair}"/>`;
  const book = (x, y, w = 80, h = 100, col = C.pale) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col};stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${x + 12} ${y + 24 + i * 16}H${x + w - 12}" style="stroke:${C.brown};stroke-width:2;opacity:.6"/>`).join('')}`;

  // ---------- きほん（jlb-） ----------
  F['jelly-basics'] = {
    alt: 'おさらの うえの ぷるんと した あかい ゼリーと、カップの ゼリー',
    svg: `${jelly(110, 150, 1.3, JR, JRS, { fruit: C.yellow })}${cupJ(240, 156, 1.1, C.orange)}
      ${cap('ジュースを ぷるんと かためた もの')}`,
  };
  F['jlb-three'] = {
    alt: 'ゼリーを かためる もとは ゼラチン・かんてん・ペクチンの 3つ',
    svg: `${chip(60, 80, 'ゼラチン', '#f6d9c2', 40)}${chip(160, 80, 'かんてん', AG, 40)}${chip(260, 80, 'ペクチン', '#f3e3a6', 40)}
      ${bone(60, 148, 0.6)}${seaweed(160, 170, 0.6)}<circle cx="260" cy="150" r="16" style="fill:${C.orange}"/><path d="M260 134l4 -8" style="stroke:${C.green};stroke-width:3"/>
      ${cap('かためる もとは 3つ')}`,
  };
  F['jlb-pectin'] = {
    alt: 'ほんらいの ゼリーは くだものの ペクチンで かためた もの。ゼラチンや かんてんの ものも ゼリーと よぶ',
    svg: `<circle cx="70" cy="90" r="30" style="fill:${C.orange}"/><path d="M70 60l6 -12" style="stroke:${C.green};stroke-width:4"/>${A('M106 90H134')}${jelly(190, 130, 0.9, C.orange, '#b87a42', { plate: false })}
      ${T(260, 70, 'ジュレ', 'tx-s')}${T(270, 100, 'ジェリー', 'tx-s')}${T(260, 130, 'ゼリー', 'tx-s')}
      ${cap('もとは くだものの ペクチン')}`,
  };
  F['jlb-gelatin-amount'] = {
    alt: 'ゼラチンで かためる こさは ふつう 2〜3。みず 100グラムに ゼラチン 2〜3グラム',
    svg: `<rect x="40" y="60" width="100" height="100" rx="6" style="fill:${WAT};stroke:${C.gray};stroke-width:2"/>${T(90, 116, 'みず 100g', 'tx-s')}
      ${T(170, 116, '＋', 'tx-b')}<path d="M210 140L230 104L250 140Z" style="fill:#f6e6c8;stroke:${C.brown};stroke-width:1.5"/>${T(230, 160, 'ゼラチン 2〜3g', 'tx-s')}
      ${cap('ほんの すこしで かたまる')}`,
  };
  F['jlb-agar-amount'] = {
    alt: 'かんてんは 1〜2で かたまる。かためる ちからは ゼラチンの やく 10ばい',
    svg: `${bar(110, 60, 18, 28, GEL, 'ゼラチン', '1')}${bar(110, 110, 180, 28, AGL, 'かんてん', '')}${T(200, 129, '10ばい', 'tx-w')}
      ${T(160, 36, 'かためる ちから', 'tx-s')}
      ${cap('かんてんは つよい')}`,
  };
  F['jlb-net'] = {
    alt: 'ゼラチンの ひもが ひえて つながり、みずを かかえる あみに なる',
    svg: `${mesh(90, 40, 140, 110)}${T(270, 60, 'ひも', 'tx-s')}${T(270, 150, 'みず', 'tx-s')}
      ${cap('みずを かかえる ちいさな あみ')}`,
  };
  F['jlb-agar-net'] = {
    alt: 'かんてんも あみを つくるが、ざいりょうは たんぱくしつでは なく たとう',
    svg: `${mesh(30, 50, 110, 90, GEL)}${T(85, 170, 'ゼラチン（たんぱくしつ）', 'tx-s')}${mesh(180, 50, 110, 90, AGL)}${T(235, 170, 'かんてん（たとう）', 'tx-s')}`,
  };
  F['jlb-jam'] = {
    alt: 'ジャムは ペクチンと さんに さとうが はたらいて かたまる。とうどは 65くらいと たかい',
    svg: `<path d="M60 70H140V160Q140 170 130 170H70Q60 170 60 160Z" style="fill:#c0504d;stroke:${C.gray};stroke-width:2"/><rect x="56" y="56" width="88" height="16" rx="3" style="fill:${C.yellow}"/>${T(100, 190, 'ジャム', 'tx-s')}
      ${T(230, 70, 'ペクチン', 'tx-s')}${T(230, 100, '＋ さん', 'tx-s')}${T(230, 130, '＋ さとう', 'tx-s')}${T(230, 160, 'とうど 65', 'tx')}`,
  };
  F['jlb-jellyfish'] = {
    alt: 'クラゲの からだも かんてんの よう。えいごで jellyfish（ゼリーの さかな）',
    svg: `<path d="M100 100Q100 40 160 40Q220 40 220 100Z" style="fill:#dbe8f0;stroke:${C.blue};stroke-width:2;opacity:.9"/>${[120, 145, 175, 200].map(x => `<path d="M${x} 100q-6 20 0 40t0 30" style="fill:none;stroke:${C.blue};stroke-width:2"/>`).join('')}
      ${T(160, 192, 'jellyfish ＝ ゼリーの さかな', 'tx-s')}`,
  };
  F['jlb-look'] = {
    alt: 'ゼリーの ふくろの げんざいりょうめいを みて、ゼラチン・かんてん・ゲルかざいの どれで かためたか よむ',
    svg: `${bag(80, 160, 'ゼラチン？', '#fbeaea')}${bag(190, 160, 'かんてん？', '#eef4e8')}${eye(270, 100)}${A('M252 104H232')}
      ${cap('なにで かためたか よもう')}`,
  };

  // ---------- ゼラチンと かんてん（jlg-） ----------
  F['jelly-gelatin'] = {
    alt: 'ゼラチンは ほねや かわから、かんてんは かいそうから',
    svg: `${bone(70, 80, 0.9)}${A('M70 100V124')}<rect x="40" y="132" width="60" height="30" rx="4" style="fill:#f6e6c8"/>${T(70, 186, 'ゼラチン', 'tx-s')}
      ${seaweed(240, 110, 0.9)}${A('M240 116V124')}<rect x="210" y="132" width="60" height="30" rx="4" style="fill:${AG};stroke:${AGS}"/>${T(240, 186, 'かんてん', 'tx-s')}`,
  };
  F['jlg-sources'] = {
    alt: 'ゼラチンの げんりょうは うしの ほね、ぶたの かわ。さかなの うろこや かわからも つくる',
    svg: `${bone(60, 90, 1)}${T(60, 130, 'うしの ほね', 'tx-s')}<rect x="130" y="70" width="60" height="40" rx="8" style="fill:#f1c7b6;stroke:#c98d78;stroke-width:2"/>${T(160, 130, 'ぶたの かわ', 'tx-s')}
      <path d="M230 90Q260 60 290 90Q260 120 230 90Z" style="fill:${C.blue}"/><path d="M230 90L216 78V102Z" style="fill:${C.blue}"/>${T(260, 130, 'さかな', 'tx-s')}
      ${cap('ほねや かわから つくる')}`,
  };
  F['jlg-collagen'] = {
    alt: 'コラーゲンは ほねや かわに おおい たんぱくしつ。3ぼんの ひもが よりあわさって いる',
    svg: `${[0, 1, 2].map(i => `<path d="M40 ${90 + i * 4}${Array.from({ length: 6 }, (_, k) => `q20 ${(k + i) % 2 ? 14 : -14} 40 0`).join('')}" style="fill:none;stroke:${[GEL, C.red, C.yellow][i]};stroke-width:5"/>`).join('')}
      ${T(160, 150, 'コラーゲン', 'tx')}
      ${cap('ほねや かわに ある たんぱくしつ')}`,
  };
  F['jlg-unwind'] = {
    alt: 'ながく にると コラーゲンの むすびつきが きれて かたちが かわり、みずに とける ゼラチンに なる',
    svg: `${[0, 1, 2].map(i => `<path d="M20 ${70 + i * 4}${Array.from({ length: 3 }, (_, k) => `q12 ${(k + i) % 2 ? 10 : -10} 24 0`).join('')}" style="fill:none;stroke:${[GEL, C.red, C.yellow][i]};stroke-width:4"/>`).join('')}
      ${pot(140, 150, 0.8)}${flame(130, 176, 0.5)}${flame(150, 176, 0.5)}${A('M100 76H200')}
      ${[0, 1, 2].map(i => `<path d="M210 ${50 + i * 30}q15 -12 30 0t30 0t20 6" style="fill:none;stroke:${[GEL, C.red, C.yellow][i]};stroke-width:4"/>`).join('')}${T(260, 150, 'ゼラチン', 'tx-s')}`,
  };
  F['jlg-step-lime'] = {
    alt: '1 げんりょうを せっかいすいに ながく つけて、しぼうなどを のぞく',
    svg: `<rect x="70" y="60" width="180" height="100" rx="8" style="fill:#f4f4ee;stroke:${C.gray};stroke-width:2"/><rect x="74" y="80" width="172" height="76" style="fill:#eef0e6"/>${bone(130, 120, 0.7)}${bone(200, 128, 0.7, 20)}
      ${T(160, 50, 'せっかいすい', 'tx-s')}${T(28, 28, '1', 'tx-b')}
      ${cap('ながく つける')}`,
  };
  F['jlg-step-extract'] = {
    alt: '2 さんで ちゅうわして、65〜70どの おゆで ゼラチンを とりだす',
    svg: `${pot(140, 150, 1.2, '#f6e6c8')}${flame(120, 178, 0.6)}${flame(160, 178, 0.6)}${thermo(260, 150, 66, C.red)}${T(260, 40, '65〜70ど', 'tx-s')}
      ${A('M140 70V40')}${T(28, 28, '2', 'tx-b')}`,
  };
  F['jlg-step-dry'] = {
    alt: '3 ふじゅんぶつを のぞいて かわかし、いた・かりゅう・こなに する',
    svg: `<rect x="40" y="70" width="70" height="90" rx="4" style="fill:#f6e6c8;stroke:${C.brown};stroke-width:1.5"/>${[0, 1, 2, 3].map(i => `<path d="M46 ${80 + i * 20}l58 10" style="stroke:${C.brown};stroke-width:1"/>`).join('')}${T(75, 180, 'いた', 'tx-s')}
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${140 + (i % 5) * 10}" cy="${120 + Math.floor(i / 5) * 10}" r="4" style="fill:#f6e6c8;stroke:${C.brown}"/>`).join('')}${T(160, 180, 'かりゅう', 'tx-s')}
      <path d="M220 160Q250 110 280 160Z" style="fill:#f6e6c8;stroke:${C.brown};stroke-width:1.5"/>${T(250, 180, 'こな', 'tx-s')}${T(28, 28, '3', 'tx-b')}`,
  };
  F['jlg-glue'] = {
    alt: 'いろが こく ふじゅんぶつの おおい ものは「にかわ」。せっちゃくざいや ぼくじゅうに つかう',
    svg: `<rect x="50" y="80" width="80" height="50" rx="4" style="fill:#7a4e2a"/>${T(90, 150, 'にかわ', 'tx')}<rect x="190" y="100" width="70" height="16" style="fill:${C.brown}"/><rect x="190" y="118" width="70" height="16" style="fill:#c9a27a"/>${T(225, 150, 'くっつける', 'tx-s')}
      <path d="M260 60V90" style="stroke:#222;stroke-width:8;stroke-linecap:round"/>${T(290, 76, 'すみ', 'tx-s')}
      ${cap('こい ものは にかわ')}`,
  };
  F['jlg-uses'] = {
    alt: 'ゼラチンは しゃしんの フィルム、くすりの カプセル、ハムや ソーセージにも つかう',
    svg: `<rect x="30" y="70" width="80" height="50" style="fill:#3a3a3a"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${36 + i * 15}" y="74" width="8" height="6" style="fill:#ffffff"/><rect x="${36 + i * 15}" y="110" width="8" height="6" style="fill:#ffffff"/>`).join('')}${T(70, 146, 'フィルム', 'tx-s')}
      <rect x="140" y="84" width="50" height="22" rx="11" style="fill:${C.yellow}"/><rect x="140" y="84" width="25" height="22" rx="11" style="fill:${C.red}"/>${T(165, 146, 'カプセル', 'tx-s')}
      <ellipse cx="260" cy="95" rx="40" ry="22" style="fill:${C.pink}"/>${T(260, 146, 'ハム', 'tx-s')}
      ${cap('ゼリーの ほかにも つかう')}`,
  };
  F['jlg-seaweed'] = {
    alt: 'かんてんは テングサ・オゴノリなどの あかい かいそうから つくる。おもな せいぶんは アガロースなどの たとう',
    svg: `<rect x="0" y="40" width="320" height="140" style="fill:${WAT};opacity:.6"/>${seaweed(80, 170, 1.4)}${seaweed(200, 170, 1.1)}
      ${T(260, 70, 'テングサ', 'tx-s')}
      ${cap('あかい かいそうから')}`,
  };
  F['jlg-freeze'] = {
    alt: 'てんねん かんてんは、ところてんを ふゆの そとで こおらせて かわかす ことを やく 1しゅうかん くりかえす',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${40 + i * 50}" y="90" width="14" height="70" rx="3" style="fill:${AG};stroke:${AGS};stroke-width:1.5"/>`).join('')}<path d="M20 160H300" style="stroke:${C.brown};stroke-width:4"/>
      ${sun(270, 44, 14)}${[0, 1, 2, 3].map(i => `${star(50 + i * 40, 50, 7, '#ffffff')}<circle cx="${50 + i * 40}" cy="50" r="6" style="fill:none;stroke:${C.blue};stroke-width:1.5"/>`).join('')}
      ${T(110, 80, 'こおる', 'tx-s')}${T(260, 80, 'かわく', 'tx-s')}
      ${cap('ふゆの そとで こおらせて かわかす')}`,
  };
  F['jlg-agar'] = {
    alt: 'アガーも かいそうから とりだした たとうが おもな げんりょう。つるりと なめらか',
    svg: `${seaweed(70, 150, 1)}${A('M100 110H140')}${jelly(220, 150, 1.1, '#cfe7f2', C.blue, { plate: true })}${T(220, 186, 'つるり', 'tx-s')}`,
  };
  F['jlg-look'] = {
    alt: 'こなゼラチンと こなかんてんの ふくろの げんざいりょうめいを よむ',
    svg: `${bag(80, 160, 'ゼラチン', '#fbf1e3')}${bag(180, 160, 'かいそう', '#eef4e8')}${eye(270, 100)}${A('M252 104H230')}
      ${cap('げんざいりょうめいを よもう')}`,
  };
  // ---------- とける おんど（jlm-） ----------
  F['jelly-melt'] = {
    alt: 'ゼラチンの ゼリーは くちの なかで とけ、かんてんは とけない',
    svg: `${jelly(90, 150, 1, JR, JRS)}${T(90, 186, 'ゼラチン：とける', 'tx-s')}${jelly(230, 150, 1, AG, AGS)}${T(230, 186, 'かんてん：とけない', 'tx-s')}
      ${T(160, 40, 'くちの なかで', 'tx')}`,
  };
  F['jlm-dissolve'] = {
    alt: 'ゼラチンは つめたい みずでは ふくらむだけ。やく 60どの おゆで よく とける。ふっとう させると かたまりにくい',
    svg: `${pot(60, 160, 0.8, WAT)}${T(60, 186, 'つめたい', 'tx-s')}${T(60, 90, 'ふくらむ', 'tx-s')}
      ${pot(160, 160, 0.8, '#f6e6c8')}${T(160, 186, '60ど', 'tx-s')}${ok(160, 90, 14)}
      ${pot(260, 160, 0.8, '#f6e6c8')}${[0, 1, 2].map(i => `<circle cx="${244 + i * 16}" cy="118" r="5" style="fill:#ffffff"/>`).join('')}${T(260, 186, 'ふっとう', 'tx-s')}${ng(260, 90, 14)}`,
  };
  F['jlm-set'] = {
    alt: 'かためるには やく 10どいかに ひやして すうじかん。かたまりはじめる おんどは やく 14ど',
    svg: `<rect x="40" y="30" width="110" height="150" rx="10" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/><path d="M40 80H150" style="stroke:${C.gray};stroke-width:2"/>${cupJ(95, 160, 0.8, JR)}
      ${thermo(220, 160, 20, C.blue)}${T(270, 80, '14ど', 'tx')}${T(270, 110, 'から', 'tx-s')}
      ${T(270, 150, 'すうじかん', 'tx-s')}`,
  };
  F['jlm-clock'] = {
    alt: '40どまで さまして れいぞうこへ。60ぷんでは かたまらず、90ぷんで まだ ゆるく、180〜240ぷんで しっかり',
    svg: `${clock(60, 70, 22, 1, 0)}${cupJ(60, 160, 0.7, '#9a6a3c', 0.9)}${T(60, 186, '60ぷん', 'tx-s')}
      ${clock(160, 70, 22, 1, 30)}${cupJ(160, 160, 0.7, '#9a6a3c', 0.9)}${T(160, 186, '90ぷん', 'tx-s')}
      ${clock(260, 70, 22, 4, 0)}${cupJ(260, 160, 0.7, '#9a6a3c', 0.9)}${T(260, 186, '180〜240ぷん', 'tx-s')}
      <path d="M40 112q20 6 40 0" style="fill:none;stroke:#ffffff;stroke-width:3"/>${ok(260, 130, 10)}`,
  };
  F['jlm-mouth'] = {
    alt: 'ゼラチンの ゼリーは 25ど ふきんで とける。くちの なかは それより あたたかいので とける',
    svg: `${face(90, 100, 2.2, { mouth: 'open' })}${jelly(220, 120, 0.7, JR, JRS, { plate: false })}${A('M180 110H140')}
      ${thermo(286, 150, 40, C.orange)}${T(286, 186, '25ど', 'tx-s')}
      ${cap('くちの なかで とろっと')}`,
  };
  F['jlm-agar'] = {
    alt: 'かんてんは やく 40どで ゼリーに なり、80〜85どに しないと とけない。へやの おんどでも かたまる',
    svg: `${jelly(90, 150, 1.2, AG, AGS)}${thermo(220, 150, 80, C.red)}${T(266, 60, '80〜85ど', 'tx-s')}${T(266, 80, 'で とける', 'tx-s')}
      ${T(266, 120, '40どで', 'tx-s')}${T(266, 140, 'かたまる', 'tx-s')}
      ${cap('かんてんは とけにくい')}`,
  };
  F['jlm-compare'] = {
    alt: 'かたまりはじめる おんど。かんてん 33ど、ゼラチン やく 14ど',
    svg: `${thermo(110, 160, 33 * 2.2, AGL)}${T(150, 80, '33ど', 'tx')}${T(110, 192, 'かんてん', 'tx-s')}
      ${thermo(210, 160, 14 * 2.2, GEL)}${T(250, 130, '14ど', 'tx')}${T(210, 192, 'ゼラチン', 'tx-s')}`,
  };
  F['jlm-table'] = {
    alt: 'くらべる ひょう。ゼラチンは ひくい おんどで かたまり 25どくらいから とける。かんてんは 30〜40どで かたまり 80〜85どで とける',
    svg: `<path d="M40 30V170" style="stroke:${C.gray};stroke-width:2"/>${[0, 20, 40, 60, 80].map(v => `<path d="M36 ${170 - v * 1.6}H44" style="stroke:${C.gray}"/>${T(24, 174 - v * 1.6, v, 'tx-s')}`).join('')}
      <rect x="90" y="${170 - 25 * 1.6}" width="60" height="${(25 - 10) * 1.6}" style="fill:${GEL};opacity:.8"/>${T(120, 190, 'ゼラチン', 'tx-s')}
      <rect x="200" y="${170 - 85 * 1.6}" width="60" height="${(85 - 35) * 1.6}" style="fill:${AGL};opacity:.8"/>${T(230, 190, 'かんてん', 'tx-s')}
      ${T(120, 116, 'かたい', 'tx-s')}${T(230, 76, 'かたい', 'tx-s')}`,
  };
  F['jlm-acid'] = {
    alt: 'かんてんは さんが つよいと かたまりにくく、さとうを いれると かたまりやすい',
    svg: `<circle cx="70" cy="80" r="26" style="fill:${C.yellow}"/><path d="M50 80H90M70 60V100" style="stroke:#ffffff;stroke-width:2"/>${T(70, 130, 'さん', 'tx-s')}${A('M70 140V156')}${ng(70, 172, 10)}
      <path d="M230 100L250 64L270 100Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(250, 130, 'さとう', 'tx-s')}${A('M250 140V156')}${ok(250, 172, 10)}
      ${jelly(160, 120, 0.7, AG, AGS)}`,
  };
  F['jlm-others'] = {
    alt: 'たいおんより ひくい おんどで とける ものは くちで とける。ゼリー 25ど、チョコ やく 34ど、バター 37どで ぜんぶ',
    svg: `<path d="M20 140H300" style="stroke:${C.gray};stroke-width:3"/><path d="M${20 + 37 * 7} 40V150" style="stroke:${C.red};stroke-width:2;stroke-dasharray:5 4"/>${T(20 + 37 * 7, 34, 'たいおん', 'tx-s')}
      ${jelly(20 + 25 * 7, 132, 0.4, JR, JRS, { plate: false })}${T(20 + 25 * 7, 160, '25', 'tx-s')}
      <rect x="${20 + 34 * 7 - 28}" y="100" width="22" height="30" rx="2" style="fill:#6b4430"/>${T(20 + 34 * 7 - 17, 160, '34', 'tx-s')}
      <rect x="${20 + 37 * 7 + 6}" y="106" width="30" height="22" rx="3" style="fill:${C.yellow}"/>${T(20 + 37 * 7 + 21, 160, '37', 'tx-s')}
      ${cap('たいおんより ひくいと くちで とける')}`,
  };
  F['jlm-look'] = {
    alt: 'ゼラチンの ゼリーと ようかんを おなじ じかん おさらに だして、どちらが さきに やわらかく なるか くらべる',
    svg: `${jelly(90, 140, 1, JR, JRS)}<ellipse cx="230" cy="144" rx="56" ry="9" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="200" y="96" width="60" height="44" rx="3" style="fill:#6b3a3a"/>
      ${T(90, 170, 'ゼリー', 'tx-s')}${T(230, 170, 'ようかん', 'tx-s')}${clock(160, 50, 18, 3, 0)}
      ${cap('どちらが さきに やわらかく なる？')}`,
  };

  // ---------- パイナップル（jlp-） ----------
  F['jlp-net'] = {
    alt: 'ゼラチンは ひえると みずを かかえる あみに なり、ゼリーに なる',
    svg: `${mesh(100, 40, 120, 100)}
      ${cap('つながった あみ')}`,
  };
  F['jlp-enzyme'] = {
    alt: 'なまの パイナップルには たんぱくしつを きる こうそ「ブロメライン」が ある',
    svg: `${pine(90, 120, 1.6)}${scissors(220, 100, 2)}${T(230, 150, 'ブロメライン', 'tx')}
      ${cap('たんぱくしつを きる こうそ')}`,
  };
  F['jlp-cut'] = {
    alt: 'ブロメラインが ゼラチンの ひもを みじかく きると、つながった あみが できず かたまらない',
    svg: `${mesh(40, 50, 100, 90)}${A('M150 95H170')}${mesh(180, 50, 100, 90, GEL, true)}${scissors(250, 30, 1)}
      ${cap('きれて つながらない')}`,
  };
  F['jlp-kiwi'] = {
    alt: 'なまの キウイフルーツも ゼラチンを ぶんかいする こうそを もつ',
    svg: `${kiwi(90, 100, 40)}${scissors(220, 100, 2)}
      ${cap('キウイにも こうそが ある')}`,
  };
  F['jlp-can'] = {
    alt: 'かんづめは つくる ときに かねつされて いるので こうそが はたらかない',
    svg: `${can(80, 150, 1.4)}${flame(70, 186, 0.5)}${flame(90, 186, 0.5)}${A('M130 110H170')}${jelly(240, 150, 1, JR, JRS, { fruit: C.yellow })}${ok(290, 70, 12)}
      ${T(80, 50, 'かねつずみ', 'tx-s')}`,
  };
  F['jlp-boil'] = {
    alt: 'なまの くだものは ひとにたち させてから。ゼラチンの えきは ふっとう させない',
    svg: `${pot(90, 150, 1)}${pine(90, 100, 0.6)}${flame(80, 178, 0.6)}${flame(100, 178, 0.6)}${T(90, 50, 'くだものは にる', 'tx-s')}
      ${pot(230, 150, 1, '#f6e6c8')}${T(230, 50, 'ゼラチンは', 'tx-s')}${T(230, 70, 'ふっとう ×', 'tx-s')}`,
  };
  F['jlp-agar'] = {
    alt: 'かんてんは たんぱくしつでは なく しょくもつせんいなので、こうそで きれない',
    svg: `${mesh(60, 50, 110, 90, AGL)}${scissors(220, 90, 1.6)}${ng(220, 90, 26)}
      ${cap('かんてんの あみは きれない')}`,
  };

  // ---------- れきし（jlh-） ----------
  F['jelly-history'] = {
    alt: 'ほねを にて ゼラチンを つくる だいどころと、こなを まぜる だけの ゼリーの もと',
    svg: `${pot(80, 150, 1)}${bone(70, 104, 0.5, 20)}${flame(70, 178, 0.6)}${flame(90, 178, 0.6)}${A('M140 120H176')}
      <rect x="196" y="70" width="70" height="80" rx="4" style="fill:${C.red}"/>${T(231, 116, 'Jell-O', 'tx-w')}
      ${cap('ほねを にる から こなへ')}`,
  };
  F['jlh-aspic'] = {
    alt: 'ゼラチンの レシピは 1400ねんだいの はじめから あり、つめたい にくを かためた ものが おおかった',
    svg: `${jelly(160, 160, 1.6, '#e8d6a8', '#b8a06a')}<ellipse cx="150" cy="120" rx="16" ry="10" style="fill:#c46a5a"/><ellipse cx="176" cy="140" rx="14" ry="8" style="fill:#c46a5a"/>${yearTag(160, 30, '1400ねんだい')}`,
  };
  F['jlh-labor'] = {
    alt: 'ほねや ひづめを なんじかんも にる じかんの かかる しごとは、しようにんが して いた',
    svg: `${adult(80, 40, 1, { shirt: C.gray })}${pot(200, 150, 1.2)}${bone(190, 96, 0.5, -20)}${flame(180, 178, 0.6)}${flame(210, 178, 0.6)}${clock(280, 50, 18, 5, 0)}`,
  };
  F['jlh-careme'] = {
    alt: '1800ねんだい、フランスの りょうりにん カレームが ゼラチンで かたに いれて かためる りょうりを つくった',
    svg: `${adult(80, 40, 1, { shirt: '#ffffff' })}<rect x="64" y="14" width="32" height="20" rx="6" style="fill:#ffffff;stroke:${C.gray}"/>
      <path d="M180 150L190 90Q200 70 220 70Q240 70 250 90L260 150Z" style="fill:#e8d6a8;stroke:#b8a06a;stroke-width:2"/><path d="M190 110H250M186 130H254" style="stroke:#b8a06a;stroke-width:2"/>
      ${yearTag(220, 180, '1800ねんだい')}`,
  };
  F['jlh-cooper'] = {
    alt: '1845ねん、ピーター・クーパーが あまい ゼラチンの デザートの もとの とっきょを だした',
    svg: `${adult(80, 40, 1, { shirt: '#3a3a3a' })}<rect x="160" y="50" width="120" height="110" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(220, 80, 'とっきょ', 'tx')}${[0, 1, 2].map(i => `<path d="M176 ${100 + i * 16}H264" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${yearTag(220, 182, '1845ねん')}`,
  };
  F['jlh-wait'] = {
    alt: '1897ねん、パール・ウェイトが くだものの あじを つけた こなの ゼリー「ジェロー」を つくった。なまえは つまの メイ',
    svg: `${adult(60, 40, 0.9, { shirt: C.blue })}${adult(120, 44, 0.85, { shirt: C.pink, hair: 'pony' })}
      ${['#e05050', '#d04060', C.orange, C.yellow].map((c, i) => `<rect x="${180 + i * 34}" y="90" width="28" height="50" rx="3" style="fill:${c}"/>`).join('')}${T(245, 80, 'Jell-O', 'tx')}
      ${yearTag(245, 170, '1897ねん')}`,
  };
  F['jlh-450'] = {
    alt: 'ウェイトは うりあるいたが せんでんできず、2ねん たたずに 450ドルで うった',
    svg: `${adult(80, 40, 1, { shirt: C.blue })}${A('M120 100H190')}${adult(240, 40, 1, { shirt: C.green })}<rect x="140" y="64" width="40" height="22" rx="3" style="fill:${C.red}"/>${T(160, 130, '450ドル', 'tx')}`,
  };
  F['jlh-35'] = {
    alt: 'ウッドワードも はじめは うれず、しゃいんに 35ドルで ゆずろうと したが ことわられた',
    svg: `${adult(80, 40, 1, { shirt: C.green })}${say(130, 40, 90, 36, '35ドル', 120, 60)}${adult(250, 40, 1, { shirt: C.gray })}${ng(250, 30, 12)}`,
  };
  F['jlh-booklet'] = {
    alt: 'ばしゃで くばった レシピの しょうさっしで うれはじめ、1902ねんに 25まんドル、1924ねんには 1ぷんに 1200はこ いじょう',
    svg: `<rect x="30" y="90" width="110" height="60" rx="6" style="fill:${C.brown}"/><circle cx="55" cy="156" r="14" style="fill:#5b4636"/><circle cx="115" cy="156" r="14" style="fill:#5b4636"/>${book(50, 40, 60, 46, '#ffffff')}
      ${T(230, 70, '1902ねん', 'tx-s')}${T(230, 92, '25まんドル', 'tx')}${T(230, 130, '1924ねん', 'tx-s')}${T(230, 152, '1ぷん 1200はこ', 'tx')}`,
  };
  F['jlh-kanten'] = {
    alt: '1658ねんの ふゆ、そとに すてた ところてんが こおって かわき、ふしみの みのやたろうざえもんが かんてんに した',
    svg: `${[0, 1, 2].map(i => `<rect x="${50 + i * 26}" y="120" width="18" height="40" rx="3" style="fill:${AG};stroke:${AGS}"/>`).join('')}${[0, 1, 2].map(i => `${star(60 + i * 30, 90, 7, '#ffffff')}<circle cx="${60 + i * 30}" cy="90" r="6" style="fill:none;stroke:${C.blue};stroke-width:1.5"/>`).join('')}
      <rect x="190" y="90" width="100" height="70" style="fill:#c9a27a"/><path d="M180 92L240 60L300 92Z" style="fill:#5b4636"/>${T(240, 130, 'みのや', 'tx-s')}
      ${yearTag(160, 30, '1658ねん ふしみ')}`,
  };
  F['jlh-suwa'] = {
    alt: '1764〜72ねんに せっつで おおきく つくり、1830〜44ねんに ながのの すわへ。1789〜1801ねんに ねりようかん',
    svg: `${[['ふしみ', 60], ['せっつ', 150], ['すわ', 250]].map(([n, x], i) => `<circle cx="${x}" cy="90" r="26" style="fill:${[C.pale, '#f1d9c8', AG][i]}"/>${T(x, 95, n, 'tx-s')}`).join('')}${A('M90 90H120')}${A('M180 90H220')}
      ${T(150, 136, '1764〜72', 'tx-s')}${T(250, 136, '1830〜44', 'tx-s')}<rect x="40" y="130" width="40" height="22" rx="2" style="fill:#6b3a3a"/>${T(60, 170, 'ようかん', 'tx-s')}
      ${cap('かんてんが ひろがる')}`,
  };
  F['jlh-1882'] = {
    alt: '「ゼラチン」と いう ことばは 1882ねんの ほんに「にかわ（ゼラチン）」として でて くる',
    svg: `${book(110, 40, 100, 120)}${T(160, 30, 'きょういくがく', 'tx-s')}${yearTag(160, 182, '1882ねん')}`,
  };
  F['jlh-table'] = {
    alt: 'ねんぴょう。1400ねんだい にくの ゼリー、1658ねん かんてん、1845ねん クーパー、1897ねん ジェロー、1902ねん しょうさっし',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:4"/>
      ${[['1400', 'にく'], ['1658', 'かんてん'], ['1845', 'とっきょ'], ['1897', 'ジェロー'], ['1902', 'ひろまる']].map(([y, w], i) => `<circle cx="${40 + i * 60}" cy="100" r="8" style="fill:${['#e8d6a8', AGL, C.gray, JR, C.yellow][i]}"/>${T(40 + i * 60, 80, y, 'tx-s')}${T(40 + i * 60, 128, w, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちへ')}`,
  };
  F['jlh-look'] = {
    alt: 'ゼリーの もとの はこを みて、なんぷんで つくれて なんじかん ひやすか よむ',
    svg: `<rect x="60" y="50" width="100" height="120" rx="4" style="fill:${C.orange}"/>${T(110, 90, 'ゼリーの もと', 'tx-s')}${clock(110, 136, 20, 2, 0)}${eye(250, 110)}${A('M232 112H176')}
      ${cap('なんじかん ひやすかな')}`,
  };

  // ---------- ことば（jlw-） ----------
  F['jelly-words'] = {
    alt: '「ゼリー」は「こおる」と いう いみの ことばから',
    svg: `${jelly(100, 160, 1.1, JR, JRS)}${star(220, 70, 22, '#ffffff')}<circle cx="220" cy="70" r="20" style="fill:none;stroke:${C.blue};stroke-width:2"/>${T(220, 130, 'こおる', 'tx')}${A('M140 110H190')}`,
  };
  F['jlw-gelee'] = {
    alt: 'えいごの jelly は フランスごの gelee から。gelee は「ゼリー」と「しも」の りょうほうの いみ',
    svg: `${T(70, 60, 'gelee', 'tx-b')}${A('M70 76L70 100')}${jelly(70, 160, 0.8, JR, JRS)}${T(160, 60, '＝', 'tx-b')}
      <path d="M210 150H300" style="stroke:${C.green};stroke-width:4"/>${[0, 1, 2, 3].map(i => `${star(220 + i * 24, 128, 8, '#ffffff')}<circle cx="${220 + i * 24}" cy="128" r="7" style="fill:none;stroke:${C.blue}"/>`).join('')}${T(255, 100, 'しも', 'tx')}`,
  };
  F['jlw-gelare'] = {
    alt: 'ラテンごの gelare は「こおる、かたまる」。gelu（しも）、さらに「つめたい」の gel-',
    svg: `${flow(['gel-', 'gelare', 'gelee', 'jelly'], 90, 44, 77, 32, [C.grayL, WAT, '#f3d0d0', '#f3d0d0'])}${T(44, 150, 'つめたい', 'tx-s')}${T(121, 150, 'こおる', 'tx-s')}${T(198, 150, 'ゼリー', 'tx-s')}${T(275, 150, 'ゼリー', 'tx-s')}
      ${cap('「こおる」から きた')}`,
  };
  F['jlw-meaning'] = {
    alt: 'さいしょは にくや さかなを かためる りょうり、1500ねんだいから くだものの しるを かためた たべもの',
    svg: `${jelly(80, 150, 1, '#e8d6a8', '#b8a06a')}<ellipse cx="74" cy="122" rx="12" ry="8" style="fill:#c46a5a"/>${T(80, 186, 'にく・さかな', 'tx-s')}${A('M130 120H180')}
      ${jelly(240, 150, 1, C.orange, '#b87a42', { fruit: C.yellow })}${T(240, 186, 'くだもの（1500ねんだい〜）', 'tx-s')}`,
  };
  F['jlw-gelatin'] = {
    alt: 'gelatin は 1713ねんから。イタリアごの gelatina は gelata（ゼリー）から',
    svg: `${flow(['gelata', 'gelatina', 'gelatin'], 90, 60, 100, 38, [WAT, '#f6e6c8', '#f6e6c8'])}${T(60, 150, 'ゼリー', 'tx-s')}${T(160, 150, 'イタリアご', 'tx-s')}${T(260, 150, '1713ねん', 'tx-s')}
      ${cap('ゼラチンも おなじ ねっこ')}`,
  };
  F['jlw-gel'] = {
    alt: '「ゲル」は 1899ねんに ゼラチンを みじかく した かがくの ことば。トマス・グレアム',
    svg: `<rect x="40" y="70" width="140" height="50" rx="10" style="fill:#f6e6c8"/>${T(110, 102, 'gelatin', 'tx')}<path d="M100 92L170 106" style="stroke:${C.red};stroke-width:3"/>${A('M190 95H220')}${chip(260, 95, 'gel', WAT, 30, 'tx')}
      ${yearTag(160, 160, '1899ねん')}`,
  };
  F['jlw-jure'] = {
    alt: 'ゼリーの べつの よびな「ジェリー」「ジュレ」も おなじ なかま',
    svg: `${chip(70, 90, 'ゼリー', '#f3d0d0', 38)}${chip(160, 90, 'ジェリー', '#f3d0d0', 38)}${chip(250, 90, 'ジュレ', '#f3d0d0', 38)}${T(160, 160, 'ぜんぶ gelare から', 'tx-s')}
      ${cap('みんな おなじ なかま')}`,
  };
  F['jlw-kanten'] = {
    alt: '「かんてん」は さむさで さらして つくる ところてん から。ふゆの きご',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${60 + i * 30}" y="100" width="18" height="60" rx="3" style="fill:${AG};stroke:${AGS}"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `${star(50 + i * 34, 60, 8, '#ffffff')}<circle cx="${50 + i * 34}" cy="60" r="7" style="fill:none;stroke:${C.blue};stroke-width:1.5"/>`).join('')}
      ${T(250, 100, 'さむい', 'tx')}${T(250, 130, '＋ ところてん', 'tx-s')}
      ${cap('さむさで つくる ところてん')}`,
  };
  F['jlw-agar'] = {
    alt: 'えいごで かんてんは agar、agar-agar',
    svg: `${jelly(90, 150, 1.1, AG, AGS)}${T(230, 90, 'agar', 'tx-b')}${T(230, 130, 'agar-agar', 'tx')}`,
  };
  F['jlw-look'] = {
    alt: 'おみせで ゼリー・ジュレ・ゼラチン・かんてんと かいた ものを さがして かぞえる',
    svg: `<rect x="20" y="130" width="280" height="8" style="fill:${C.brown}"/>${cupJ(60, 130, 0.8, JR)}${cupJ(130, 130, 0.8, C.orange)}<rect x="170" y="80" width="40" height="50" rx="3" style="fill:#f6e6c8"/><rect x="226" y="80" width="40" height="50" rx="3" style="fill:${AG};stroke:${AGS}"/>
      ${T(160, 40, 'いくつ あるかな', 'tx')}
      ${cap('「ゼリー」の なかまを さがそう')}`,
  };
})();
