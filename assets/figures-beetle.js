// カブトムシの絵（kbb- きほん、kbl- いっしょう、kbn- つの、kbp- たべられる、kbr- れきし、kbw- ことば）。部品は figures-kit2.js。
// 色の約束：カブトムシ＝こげちゃ（メスは くろっぽい）、ようちゅう＝クリーム いろに ちゃいろの あたま、つち＝ちゃいろ、き＝ちゃいろ、じゅえき＝きいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun, moon, flow, clock } = window.AHA_KIT2;
  const BR = '#6b4430', BRL = '#8a5a3c', FE = '#3d3028', GRUB = '#f1e6c8', GH = '#b0835a', SOIL = '#8a6a48', SOILL = '#c9ad88', BARK = '#7a5a40', SAP = '#e5b844';
  // よこから みた カブトムシ（みぎむき）。o.f: メス、o.horn: つのの ながさ（1が ふつう）
  const kabu = (x, y, s = 1, o = {}) => {
    const col = o.col || (o.f ? FE : BR), h = o.horn === undefined ? 1 : o.horn;
    const tx = 64 + 18 * h, ty = -24 - 26 * h;
    const horn = o.f ? '' : `<path d="M48 -4Q${64 + 10 * h} -6 ${tx} ${ty}" style="fill:none;stroke:${col};stroke-width:${6 + h * 2}" stroke-linecap="round"/><path d="M${tx} ${ty}l10 -8M${tx} ${ty}l-2 -12" style="stroke:${col};stroke-width:5" stroke-linecap="round"/><path d="M26 -16Q38 -26 48 -22" style="fill:none;stroke:${col};stroke-width:5" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${[-24, 0, 22].map((lx, i) => `<path d="M${lx} 10l${-8 + i * 6} 18l-6 4" style="fill:none;stroke:${FE};stroke-width:3"/>`).join('')}
      <ellipse cx="-10" cy="-4" rx="40" ry="20" style="fill:${col}"/><path d="M-46 -6Q-10 -30 28 -10" style="fill:none;stroke:#ffffff;stroke-width:2;opacity:.35"/>
      <ellipse cx="32" cy="-6" rx="14" ry="13" style="fill:${col}"/><ellipse cx="46" cy="0" rx="8" ry="7" style="fill:${col}"/>${horn}</g>`;
  };
  // うえから みた カブトムシ（うえむき）
  const top = (x, y, s = 1, o = {}) => {
    const col = o.f ? FE : BR;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${[-10, 6, 22].map(ly => `<path d="M-20 ${ly}l-18 ${4}M20 ${ly}l18 ${4}" style="stroke:${FE};stroke-width:3"/>`).join('')}
      <ellipse cx="0" cy="20" rx="24" ry="34" style="fill:${col}"/><path d="M0 -12V54" style="stroke:#2a1e18;stroke-width:1.5"/>
      <ellipse cx="0" cy="-18" rx="18" ry="12" style="fill:${col}"/><ellipse cx="0" cy="-32" rx="9" ry="8" style="fill:${col}"/>
      ${o.f ? '' : `<path d="M0 -36V-70M0 -70l-8 -8M0 -70l8 -8" style="stroke:${col};stroke-width:5" stroke-linecap="round"/><path d="M0 -28V-36" style="stroke:${col};stroke-width:4"/>`}</g>`;
  };
  // ようちゅう（Cの かたち）
  const grub = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -24A26 26 0 1 0 22 10" style="fill:none;stroke:${GRUB};stroke-width:22" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(i => { const a = (-100 + i * 50) * Math.PI / 180; return `<path d="M${26 * Math.cos(a) * 0.62} ${26 * Math.sin(a) * 0.62}L${26 * Math.cos(a) * 1.38} ${26 * Math.sin(a) * 1.38}" style="stroke:#e0d2ad;stroke-width:1.5"/>`; }).join('')}<circle cx="26" cy="14" r="9" style="fill:${GH}"/></g>`;
  // さなぎ（オス、よこ）
  const kpupa = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-6" cy="0" rx="34" ry="20" style="fill:${o.col || '#d9a46a'}"/><ellipse cx="28" cy="-2" rx="12" ry="12" style="fill:${o.col || '#d9a46a'}"/>${o.f ? '' : `<path d="M36 -6Q56 -10 62 -34" style="fill:none;stroke:${o.col || '#d9a46a'};stroke-width:7" stroke-linecap="round"/>`}${[-30, -18, -6, 6].map(px => `<path d="M${px} -16v32" style="stroke:#c28a52;stroke-width:1"/>`).join('')}</g>`;
  const soil = (y = 110, h = 90) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${SOIL};opacity:.55"/>`;
  const trunk = (x, w = 60) => `<rect x="${x - w / 2}" y="0" width="${w}" height="200" style="fill:${BARK}"/>${[30, 80, 140].map(py => `<path d="M${x - w / 2 + 8} ${py}q${w / 3} 10 ${w - 16} 0" style="fill:none;stroke:#5e4430;stroke-width:2"/>`).join('')}`;
  const sap = (x, y) => `<path d="M${x} ${y}q6 10 0 24q-6 -14 0 -24Z" style="fill:${SAP}"/><ellipse cx="${x}" cy="${y}" rx="10" ry="6" style="fill:${SAP}"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const eyeIcon = (x, y) => `<path d="M${x - 22} ${y}Q${x} ${y - 18} ${x + 22} ${y}Q${x} ${y + 18} ${x - 22} ${y}Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><circle cx="${x}" cy="${y}" r="6" class="coal"/>`;
  const tanuki = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="10" rx="34" ry="22" style="fill:#8a7a68"/><path d="M-34 10q-20 6 -22 20q14 -2 24 -10" style="fill:#6e6050"/><circle cx="30" cy="-10" r="18" style="fill:#8a7a68"/><path d="M18 -26l4 -10l8 8M36 -26l6 -8l4 10" style="fill:#6e6050"/><ellipse cx="34" cy="-8" rx="11" ry="6" style="fill:#3d3028"/><circle cx="30" cy="-9" r="2" style="fill:#ffffff"/><circle cx="46" cy="-4" r="3" class="coal"/>${[-20, -6, 10, 22].map(lx => `<path d="M${lx} 28v12" style="stroke:#6e6050;stroke-width:6"/>`).join('')}</g>`;
  const crow = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="18" style="fill:#2f2f35"/><path d="M-26 -4L-52 10L-24 10Z" style="fill:#2f2f35"/><circle cx="26" cy="-14" r="13" style="fill:#2f2f35"/><path d="M36 -18L56 -12L36 -8Z" style="fill:#2f2f35"/><circle cx="30" cy="-17" r="2" style="fill:#ffffff"/><path d="M-4 16l-4 14M8 16l2 14" style="stroke:#2f2f35;stroke-width:3"/></g>`;

  // ---------- きほん（kbb-） ----------
  F['beetle-basics'] = {
    alt: 'カブトムシは、オスの あたまに おおきな つのが ある、かたい はねの むし',
    svg: `${kabu(140, 110, 1.6)}${cap('つのの ある かたい むし')}`,
  };
  F['kbb-order'] = {
    alt: 'カブトムシは「こうちゅう」の なかま。こうちゅうは せかいに やく 30まんしゅで、こんちゅうの やく 4わり',
    svg: `<circle cx="110" cy="96" r="76" style="fill:#e9dccb"/><path d="M110 96L110 20A76 76 0 0 1 184 116Z" style="fill:${BRL}"/>${T(210, 30, 'こうちゅう', 'tx-s')}${L('M190 34L160 50')}${T(80, 130, 'ほかの むし', 'tx-s')}
      ${kabu(250, 110, 0.6)}${T(250, 160, '30まんしゅ', 'tx-s')}${cap('こんちゅうの やく 4わり')}`,
  };
  F['kbb-size'] = {
    alt: 'からだの ながさは つのを のぞいて やく 3〜5センチ。つのを いれると オスは やく 7センチ',
    svg: `${kabu(130, 96, 1.2)}<path d="M66 150H208" style="stroke:${C.gray};stroke-width:2"/><path d="M66 144v12M208 144v12" style="stroke:${C.gray};stroke-width:2"/>${T(137, 172, 'つのを のぞいて 3〜5センチ', 'tx-s')}
      <path d="M66 30H264" style="stroke:${C.orange};stroke-width:2;stroke-dasharray:5 4"/>${T(190, 22, 'つのまで やく 7センチ', 'tx-s')}`,
  };
  F['kbb-sex'] = {
    alt: 'つのが あるのは オスだけ。メスには つのが なく、せなかの つやが すくないので「ボウズ」とも よばれる',
    svg: `${kabu(90, 110, 0.9)}${kabu(240, 116, 0.9, { f: true })}${T(90, 170, 'オス', 'tx')}${T(240, 170, 'メス（ボウズ）', 'tx')}`,
  };
  F['kbb-wings'] = {
    alt: 'かたい まえばねの したに、とぶための うすい うしろばねが たたんで ある',
    svg: `<g transform="translate(160 110)"><path d="M-6 -20Q-90 -70 -130 -40Q-100 -10 -10 0Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/><path d="M6 -20Q90 -70 130 -40Q100 -10 10 0Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>
      <path d="M-4 -24L-44 -70L-30 -10Z" style="fill:${BR}"/><path d="M4 -24L44 -70L30 -10Z" style="fill:${BR}"/><ellipse cx="0" cy="10" rx="20" ry="34" style="fill:${BR}"/><ellipse cx="0" cy="-30" rx="12" ry="10" style="fill:${BR}"/></g>
      ${T(60, 150, 'うすい うしろばね', 'tx-s')}${T(250, 30, 'かたい まえばね', 'tx-s')}${L('M220 36L200 54')}${cap('うしろばねで とぶ')}`,
  };
  F['kbb-sap'] = {
    alt: 'よるに クヌギや ナラの じゅえきに あつまる',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#2f3d55;opacity:.25"/>${trunk(110, 80)}${sap(110, 80)}${kabu(150, 120, 0.6)}${moon(260, 40, 16)}${cap('よる、じゅえきに あつまる')}`,
  };
  F['kbb-larva'] = {
    alt: 'ようちゅうは つちの なかで くさった はや きを たべて そだち、ふゆも ようちゅうの まま すごす',
    svg: `${soil(60, 140)}${grub(160, 120, 1.3)}${[50, 90, 240, 280].map((lx, i) => `<ellipse cx="${lx}" cy="${100 + i * 14}" rx="14" ry="6" style="fill:#7a5a3a" transform="rotate(${i * 30} ${lx} ${100 + i * 14})"/>`).join('')}${T(260, 40, 'ふゆも つちの なか', 'tx-s')}`,
  };
  F['kbb-world'] = {
    alt: 'カブトムシの なかまは せかいに やく 1000しゅ。ヘラクレスオオカブトは つのまで 16〜18センチの いちばん おおきな こうちゅう',
    svg: `${kabu(80, 130, 0.6)}${kabu(190, 130, 1.1, { horn: 2.2, col: '#5a4a30' })}${T(80, 170, 'カブトムシ', 'tx-s')}${T(210, 180, 'ヘラクレスオオカブト', 'tx-s')}${T(160, 30, 'なかまは やく 1000しゅ', 'tx-s')}`,
  };
  F['kbb-look'] = {
    alt: 'よるの クヌギの じゅえきを あかりで てらして、オスと メスの どちらが おおいか かぞえる。てを ださずに みる',
    svg: `${trunk(130, 90)}${sap(130, 70)}${kabu(150, 100, 0.5)}${kabu(110, 140, 0.5, { f: true })}<path d="M250 150L190 110" style="stroke:${C.yellow};stroke-width:20;opacity:.35"/><rect x="246" y="146" width="30" height="16" rx="4" style="fill:${C.gray}"/>
      ${T(270, 60, 'オス？', 'tx-s')}${T(270, 84, 'メス？', 'tx-s')}`,
  };

  // ---------- いっしょう（kbl-） ----------
  F['beetle-life'] = {
    alt: 'カブトムシは たまご、ようちゅう、さなぎ、せいちゅうと そだち、ほとんどを つちの なかで すごす',
    svg: `${soil(70, 130)}<ellipse cx="40" cy="120" rx="6" ry="7" style="fill:#f6f1e2"/>${A('M52 120H66')}${grub(110, 124, 0.8)}${A('M146 120H160')}${kpupa(206, 126, 0.8)}${A('M222 96L246 70')}${kabu(270, 46, 0.5)}
      ${cap('ほとんど つちの なか')}`,
  };
  F['kbl-year'] = {
    alt: 'いっしょうは やく 1ねん。ようちゅう 9〜5がつ（やく 8かげつ）、さなぎ 5〜6がつ、おとな 6〜9がつ（やく 3かげつ）',
    svg: `${bar(40, 50, 160, 30, GRUB, '', '')}${bar(200, 50, 30, 30, '#d9a46a', '', '')}${bar(230, 50, 60, 30, BRL, '', '')}
      ${T(120, 70, 'ようちゅう 8か月'.replace('か月', 'かげつ'), 'tx-s')}${T(215, 104, 'さなぎ', 'tx-s')}${T(260, 70, 'おとな', 'tx-w')}
      ${T(40, 130, '9がつ', 'tx-s')}${T(200, 130, '5がつ', 'tx-s')}${T(290, 130, '9がつ', 'tx-s')}${cap('いちばん ながいのは ようちゅう')}`,
  };
  F['kbl-egg'] = {
    alt: 'メスは ふようどの なかに 20〜30この たまごを うむ。たまごは やく 3ミリで しろい',
    svg: `${soil(80, 120)}${kabu(90, 60, 0.6, { f: true })}${[...Array(12)].map((_, i) => `<ellipse cx="${150 + (i % 6) * 22}" cy="${130 + Math.floor(i / 6) * 22}" rx="6" ry="7" style="fill:#f6f1e2"/>`).join('')}${T(220, 60, '20〜30こ', 'tx')}${cap('しろい たまご やく 3ミリ')}`,
  };
  F['kbl-instar'] = {
    alt: 'ようちゅうは かわを ぬいで 3れいに なり、やく 10センチに なる',
    svg: `${grub(50, 100, 0.4)}${A('M74 100H90')}${grub(124, 100, 0.65)}${A('M160 100H176')}${grub(232, 100, 1.05)}
      ${T(50, 150, '1れい', 'tx-s')}${T(124, 150, '2れい', 'tx-s')}${T(232, 160, '3れい やく 10センチ', 'tx-s')}`,
  };
  F['kbl-food'] = {
    alt: 'ようちゅうの ときに たべた りょうで、おとなの からだの おおきさが きまる',
    svg: `${soil(110, 90)}${grub(70, 150, 0.6)}${A('M90 110L104 84')}${kabu(100, 60, 0.45)}${grub(210, 150, 1)}${A('M220 106L226 90')}${kabu(210, 56, 0.8)}
      ${T(70, 194, 'すこし', 'tx-s')}${T(220, 194, 'たくさん', 'tx-s')}`,
  };
  F['kbl-chamber'] = {
    alt: 'さなぎに なる まえ、ようちゅうは ふんを かためて つちの なかに「ようしつ」と いう へやを つくる。こわれると つくりなおせない',
    svg: `${soil(30, 170)}<ellipse cx="160" cy="110" rx="80" ry="40" style="fill:${SOILL};stroke:#6b4f33;stroke-width:4"/>${kpupa(156, 112, 1)}${T(160, 186, 'ふんで かためた へや', 'tx-w')}`,
  };
  F['kbl-pupa'] = {
    alt: 'さなぎは やく 20にち〜3しゅうかん。うかした ばかりの おとなは せなかの いろが うすく、あとで くろっぽく なる',
    svg: `${kpupa(80, 100, 1)}${A('M126 100H156')}${kabu(210, 100, 0.8, { col: '#c48a5a' })}${A('M210 130v14')}${kabu(210, 172, 0.5)}${T(80, 150, 'やく 3しゅう', 'tx-s')}${T(240, 40, 'さいしょは うすい いろ', 'tx-s')}`,
  };
  F['kbl-fail'] = {
    alt: 'ひとの つくった ようしつでは、うしろばねを まえばねの したに たためなかった オスも いた',
    svg: `<rect x="40" y="70" width="240" height="90" rx="40" style="fill:#e8eef0;stroke:${C.gray};stroke-width:3"/>${kabu(160, 120, 0.9)}<path d="M136 104Q100 70 80 90Q100 110 134 112Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>
      <circle cx="104" cy="94" r="24" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(160, 40, 'ひとの つくった へや', 'tx-s')}${cap('はねが たためなかった')}`,
  };
  F['kbl-look'] = {
    alt: 'ようちゅうと おとなの おおきさを くらべる。6がつごろは へやを こわさない よう ケースの そとから みるだけ',
    svg: `<rect x="40" y="40" width="200" height="140" rx="8" style="fill:#e8f2f5;stroke:${C.gray};stroke-width:3"/><rect x="44" y="80" width="192" height="96" style="fill:${SOIL};opacity:.6"/><ellipse cx="150" cy="150" rx="40" ry="20" style="fill:${SOILL}"/>${kpupa(150, 152, 0.5)}
      ${eyeIcon(280, 120)}${T(140, 30, 'そとから みるだけ', 'tx-s')}`,
  };

  // ---------- つの（kbn-） ----------
  F['beetle-horn'] = {
    alt: 'オスは つのを あいての からだの したに さしこみ、なげとばして けんかを する',
    svg: `${trunk(40, 50)}${kabu(140, 130, 0.9, { horn: 1.3 })}<g transform="rotate(-30 240 110)">${kabu(240, 110, 0.75, { horn: 0.7 })}</g>${A('M220 70Q250 40 280 60')}${cap('したに いれて なげる')}`,
  };
  F['kbn-size'] = {
    alt: 'からだの おおきい オスほど つのも おおきい',
    svg: `${kabu(56, 130, 0.5, { horn: 0.4 })}${kabu(140, 128, 0.7, { horn: 0.8 })}${kabu(230, 124, 0.85, { horn: 1.2 })}${A('M40 40H290')}${T(160, 30, 'からだも つのも おおきく', 'tx-s')}`,
  };
  F['kbn-fight'] = {
    alt: 'オスどうしは あいての したに もぐりこんで、ひっくりかえしたり なげとばしたり する。ながい つのの おおきい オスが かちやすい',
    svg: `<path d="M0 160H320" style="stroke:${BARK};stroke-width:10"/>${kabu(110, 140, 1, { horn: 1.2 })}<g transform="translate(250 130) scale(-1 1)">${kabu(0, 0, 0.8, { horn: 0.8 })}</g>${T(110, 40, 'ながい つの', 'tx-s')}${ok(110, 70, 12)}`,
  };
  F['kbn-airbag'] = {
    alt: 'つのは ようちゅうの あたまの なかに たたまれて いて、さなぎに なる だっぴの とき、からだの えきの ちからで エアバッグの ように ふくらむ',
    svg: `<circle cx="80" cy="100" r="44" style="fill:${GH}"/><path d="M60 90q6 -10 12 0t12 0t12 0M60 104q6 -10 12 0t12 0t12 0" style="fill:none;stroke:#f1e6c8;stroke-width:4"/>${T(80, 170, 'たたまれた つの', 'tx-s')}
      ${A('M134 100H174')}${kpupa(240, 120, 1.2)}<path d="M266 96l10 -30" style="stroke:${C.blue};stroke-width:3" class="arw"/>${T(250, 40, 'ぷくっ', 'tx')}${T(240, 170, 'さなぎで でて くる', 'tx-s')}`,
  };
  F['kbn-fold'] = {
    alt: 'つのの もとは、はじめ つるんと した ドームで、やがて こまかい しわが はいる。しわの もようが つのの かたちを きめる',
    svg: `<path d="M30 140A50 50 0 0 1 130 140Z" style="fill:${GRUB};stroke:${GH};stroke-width:3"/>${T(80, 166, 'つるん', 'tx-s')}${A('M140 120H170')}
      <path d="M190 140A50 50 0 0 1 290 140Z" style="fill:${GRUB};stroke:${GH};stroke-width:3"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${204 + i * 18} 136q-4 -${20 + (i % 3) * 8} 6 -${36 + (i % 2) * 10}" style="fill:none;stroke:${GH};stroke-width:2"/>`).join('')}${T(240, 166, 'しわしわ', 'tx-s')}${cap('しわが つのの かたちを きめる')}`,
  };
  F['kbn-gene'] = {
    alt: 'いでんしを とめる じっけん。ノッチを とめると しわが あさく、サイクリンイーを とめると しわの もようが かわって はばが ひろく わかれの すくない つのに なった',
    svg: `<g transform="translate(60 120)">${'<path d="M0 0V-70M0 -70l-12 -14M0 -70l12 -14M-12 -84l-6 -6M-12 -84l2 -10M12 -84l6 -6M12 -84l-2 -10" style="fill:none;stroke:' + BR + ';stroke-width:6" stroke-linecap="round"/>'}</g>${T(60, 150, 'ふつう', 'tx-s')}
      <g transform="translate(160 120)">${'<path d="M0 0V-56M0 -56l-10 -10M0 -56l10 -10" style="fill:none;stroke:' + BR + ';stroke-width:6" stroke-linecap="round"/>'}</g>${T(160, 150, 'しわが あさい', 'tx-s')}
      <g transform="translate(260 120)">${'<path d="M-6 0L-10 -60H10L6 0Z" style="fill:' + BR + '"/><path d="M-10 -60l-6 -10M10 -60l6 -10" style="stroke:' + BR + ';stroke-width:6" stroke-linecap="round"/>'}</g>${T(260, 150, 'もようが かわる', 'tx-s')}
      ${cap('ふかさと むきは べつの いでんし')}`,
  };
  F['kbn-same'] = {
    alt: 'ちいさく たたんで おいて いっきに ひろげるのは、テントウムシの うしろばねや チョウの まいた くちも おなじ',
    svg: `<circle cx="70" cy="90" r="30" style="fill:${C.red}"/><circle cx="60" cy="80" r="5" class="coal"/><circle cx="82" cy="98" r="5" class="coal"/><path d="M100 80Q130 50 140 90" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>${T(80, 150, 'テントウムシ', 'tx-s')}
      <path d="M214 80q14 2 14 16a9 9 0 1 1 -14 -4" style="fill:none;stroke:#4a3b30;stroke-width:4"/>${T(220, 150, 'チョウの くち', 'tx-s')}${cap('たたんで おいて ひろげる')}`,
  };
  F['kbn-cost'] = {
    alt: 'ながい つのは けんかに つよいが、めだつので てきにも みつかりやすい',
    svg: `${kabu(110, 130, 1.1, { horn: 1.4 })}${crow(260, 60, 0.8)}${A('M226 80L190 100')}${T(110, 40, 'めだつ', 'tx-s')}${cap('つよいけれど みつかりやすい')}`,
  };
  F['kbn-look'] = {
    alt: 'ずかんや ひょうほんで、おおきい オスと ちいさい オスの つのを ならべて みる',
    svg: `${kabu(90, 120, 0.6, { horn: 0.5 })}${kabu(220, 120, 1, { horn: 1.2 })}${eyeIcon(160, 40)}${T(160, 180, 'つのの ながさを くらべる', 'tx-s')}`,
  };

  // ---------- たべられる（kbp-） ----------
  F['beetle-predator'] = {
    alt: 'はやしに おちて いる カブトムシは、よるは タヌキ、ひるは カラスに たべられて いた',
    svg: `${tanuki(90, 110, 1)}${crow(240, 90, 0.9)}${kabu(160, 170, 0.4)}${T(90, 40, 'タヌキ', 'tx')}${T(240, 40, 'カラス', 'tx')}`,
  };
  F['kbp-remains'] = {
    alt: 'はやしに おちて いる しがいは、おなかだけ たべられて いる',
    svg: `<path d="M0 160H320" style="stroke:${SOILL};stroke-width:30"/><g transform="translate(160 120) scale(1.4)"><ellipse cx="32" cy="-6" rx="14" ry="13" style="fill:${BR}"/><ellipse cx="46" cy="0" rx="8" ry="7" style="fill:${BR}"/><path d="M44 -2Q90 -16 102 -56" style="fill:none;stroke:${BR};stroke-width:7" stroke-linecap="round"/><path d="M-50 -4Q-10 -30 20 -6" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/></g>
      ${T(90, 70, 'おなかが ない', 'tx-s')}`,
  };
  F['kbp-camera'] = {
    alt: 'くらくても うつる せきがいせんの カメラを じゅえきの でる きに しかけた',
    svg: `${trunk(220, 70)}${sap(220, 90)}${kabu(250, 120, 0.4)}<rect x="40" y="90" width="60" height="44" rx="6" style="fill:#4a4a4a"/><circle cx="84" cy="112" r="12" style="fill:#2f3d55;stroke:#9aa5a9;stroke-width:3"/><path d="M60 134v40" style="stroke:#4a4a4a;stroke-width:5"/>
      <path d="M98 104L184 70V150Z" style="fill:${C.pink};opacity:.25"/>${cap('よるでも うつる カメラ')}`,
  };
  F['kbp-two'] = {
    alt: 'カメラには、カブトムシを たべる ハシブトガラスと タヌキが うつって いた',
    svg: `<rect x="20" y="30" width="130" height="130" rx="6" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/>${crow(84, 100, 0.9)}<rect x="170" y="30" width="130" height="130" rx="6" style="fill:#3a4152;stroke:${C.gray};stroke-width:2"/>${tanuki(230, 100, 0.8)}
      ${T(84, 184, 'ハシブトガラス', 'tx-s')}${T(236, 184, 'タヌキ', 'tx-s')}`,
  };
  F['kbp-time'] = {
    alt: 'カラスは ひる、タヌキは まよなかから ごぜん 2じごろに きた',
    svg: `<rect x="0" y="0" width="160" height="200" style="fill:#fdf3d8"/><rect x="160" y="0" width="160" height="200" style="fill:#3a4152"/>${sun(40, 40, 14)}${moon(280, 40, 14)}${crow(90, 110, 0.8)}${tanuki(240, 110, 0.75)}
      ${T(80, 180, 'ひる', 'tx')}${T(240, 180, 'まよなか〜2じ', 'tx-w')}`,
  };
  F['kbp-holes'] = {
    alt: 'タヌキが たべた しがいには、はの あとの ような ちいさな あなが のこる。かんとうでは 6〜8わりが タヌキ',
    svg: `<g transform="translate(90 110) scale(1.5)"><ellipse cx="0" cy="0" rx="20" ry="16" style="fill:${BR}"/>${[[-8, -4], [4, -6], [-2, 6], [10, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" style="fill:#f6f1e2"/>`).join('')}</g>${T(90, 170, 'ちいさな あな', 'tx-s')}
      ${bar(190, 70, 80, 24, '#8a7a68', '', '')}${bar(270, 70, 30, 24, '#2f2f35', '', '')}${T(230, 60, 'タヌキ 6〜8わり', 'tx-s')}${cap('かんとうの いちばんの てき')}`,
  };
  F['kbp-male'] = {
    alt: 'メスより オス、みじかい つのより ながい つのの オスが おおく たべられて いた',
    svg: `${kabu(60, 120, 0.55, { f: true })}${kabu(160, 120, 0.55, { horn: 0.5 })}${kabu(260, 120, 0.55, { horn: 1.4 })}${T(60, 160, 'メス', 'tx-s')}${T(160, 160, 'みじかい つの', 'tx-s')}${T(260, 160, 'ながい つの', 'tx-s')}
      ${bar(40, 40, 30, 12, C.gray, '', '')}${bar(140, 40, 50, 12, C.gray, '', '')}${bar(240, 40, 70, 12, C.red, '', '')}${cap('ながい つのほど たべられる')}`,
  };
  F['kbp-balance'] = {
    alt: 'ながい つのは けんかに つよいが めだつ。ながすぎても みじかすぎても ふりで、ちょうど よい ながさに おちついたのだろう',
    svg: `<path d="M160 60L80 150H240Z" style="fill:none;stroke:${C.gray};stroke-width:2"/><path d="M40 70L280 50" style="stroke:${BRL};stroke-width:6"/><circle cx="160" cy="60" r="8" style="fill:${C.gray}"/>
      ${T(60, 50, 'けんかに つよい', 'tx-s')}${T(260, 30, 'みつかりやすい', 'tx-s')}${cap('ちょうど よい ながさ')}`,
  };
  F['kbp-look'] = {
    alt: 'なつの あさ、クヌギの ねもとで、おなかの ない しがいに ちいさな あなが あるか、オスか メスかを みる。さわらない',
    svg: `${trunk(70, 70)}<path d="M0 170H320" style="stroke:${SOILL};stroke-width:30"/>${kabu(200, 160, 0.6)}${sun(290, 36, 12)}${eyeIcon(200, 80)}${T(200, 120, 'あなは ある？', 'tx-s')}`,
  };

  // ---------- ことば（kbw-） ----------
  const helmet = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 10A40 40 0 0 1 40 10Z" style="fill:#4a4a52"/><path d="M-56 10Q-50 40 -30 44H30Q50 40 56 10Z" style="fill:#6a6a74"/><path d="M-12 -20Q-30 -60 -40 -70M12 -20Q30 -60 40 -70" style="fill:none;stroke:${C.yellow};stroke-width:6" stroke-linecap="round"/></g>`;
  F['beetle-words'] = {
    alt: 'カブトムシは かんじで「兜虫」と かく。かぶとは ぶしょうが あたまを まもる ぶぐ',
    svg: `${helmet(90, 110, 1)}${kabu(230, 120, 0.9)}${T(160, 40, 'かぶと ＋ むし', 'tx')}`,
  };
  F['kbw-kabuto'] = {
    alt: 'かぶとは ぶしょうが あたまを まもる ために かぶった ぶぐ。あたまを いれる「はち」と くびを おおう「しころ」',
    svg: `${helmet(160, 110, 1.4)}${T(270, 90, 'はち', 'tx-s')}${L('M252 90L216 98')}${T(270, 160, 'しころ', 'tx-s')}${L('M250 158L228 156')}${cap('あたまを まもる ぶぐ')}`,
  };
  F['kbw-kuwagata'] = {
    alt: 'かぶとの しょうめんの かざりを「くわがた」、まえの かざりを「まえだて」と いう',
    svg: `${helmet(110, 120, 1.3)}<circle cx="110" cy="50" r="40" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${T(230, 60, 'くわがた', 'tx')}${T(230, 90, '（まえだて）', 'tx-s')}${L('M190 62L150 56')}`,
  };
  F['kbw-names'] = {
    alt: 'サイカチの きの しるに あつまるので「サイカチムシ」、つのの ない メスは「ボウズ」',
    svg: `${trunk(80, 60)}${sap(80, 70)}${kabu(116, 110, 0.5)}${T(170, 186, 'サイカチムシ', 'tx-s')}${kabu(240, 120, 0.9, { f: true })}${T(240, 70, 'ボウズ', 'tx')}`,
  };
  F['kbw-koushi'] = {
    alt: '「こうちゅう」は めいじに えいごや ドイツごを やくした「こうしちゅう」から。まえばねが さやの ように なるので「しょうしもく」',
    svg: `${T(80, 60, 'ビートル', 'tx')}${T(80, 90, 'ケーファー', 'tx-s')}${A('M130 70H170')}${T(240, 70, 'こうしちゅう', 'tx')}${A('M240 84V110')}${T(240, 134, 'こうちゅう', 'tx')}${T(90, 150, 'めいじ じだい', 'tx-s')}${cap('まえばねは「さや」')}`,
  };
  F['kbw-beetle'] = {
    alt: 'えいごの ビートルは ふるい えいごの「ちいさく かむ もの」から',
    svg: `${T(160, 50, 'ビートル', 'tx-b')}${T(160, 80, 'ちいさく かむ もの', 'tx-s')}${top(160, 140, 0.6)}<path d="M180 96l8 -6M180 104l8 6" style="stroke:${C.red};stroke-width:2"/>`,
  };
  F['kbw-rhino'] = {
    alt: 'えいごの ライノセラスは「はなに つのの ある」サイの こと。カブトムシは「サイの こうちゅう」',
    svg: `<g transform="translate(76 110) scale(0.85)"><ellipse cx="0" cy="0" rx="50" ry="30" style="fill:#9aa5a9"/><ellipse cx="50" cy="-6" rx="24" ry="18" style="fill:#9aa5a9"/><path d="M66 -18L80 -48L76 -14Z" style="fill:#c7cfd2"/>${[-30, -10, 14, 30].map(lx => `<path d="M${lx} 24v20" style="stroke:#9aa5a9;stroke-width:10"/>`).join('')}</g>
      ${T(170, 110, '＝', 'tx-b')}${kabu(236, 120, 0.8)}${cap('はなに つのの ある')}`,
  };
  F['kbw-scarab'] = {
    alt: 'こだい エジプトでは、ふんの たまを ころがす こうちゅう（スカラベ）が せいなる むしと された',
    svg: `${sun(260, 50, 20)}<circle cx="140" cy="130" r="26" style="fill:${SOIL}"/>${top(80, 130, 0.5, { f: true })}<path d="M50 172H300" style="stroke:${SOILL};stroke-width:8"/>${T(250, 120, 'スカラベ', 'tx')}${cap('こだい エジプトの せいなる むし')}`,
  };
  F['kbw-look'] = {
    alt: 'こどもの ひの かぶとの かざりと、カブトムシの つのを ならべて くらべる',
    svg: `${helmet(90, 120, 1)}${kabu(240, 120, 0.8)}${T(165, 110, '？', 'tx-b')}${cap('どこが にてる？')}`,
  };
  // ---------- れきし（kbr-） ----------
  F['beetle-history'] = {
    alt: 'カブトムシは、むかしは はやしで つかまえる むし、いまは おみせで かう がいこくの むしも いる',
    svg: `${trunk(60, 60)}${sap(60, 80)}${kabu(96, 120, 0.5)}${A('M130 100H170')}<rect x="190" y="70" width="110" height="80" rx="6" style="fill:#e8f2f5;stroke:${C.gray};stroke-width:3"/>${kabu(236, 124, 0.55, { horn: 1.6, col: '#5a4a30' })}${T(120, 186, 'はやし', 'tx-s')}${T(245, 186, 'おみせ', 'tx-s')}`,
  };
  F['kbr-ancient'] = {
    alt: 'こだい エジプトでは こうちゅうは いのちの ちからの しるし。ローマの プリニウスは つのの ある こうちゅうを こどもの おまもりに すると かいた',
    svg: `${sun(70, 60, 22)}${top(70, 140, 0.45, { f: true })}${T(70, 186, 'エジプト', 'tx-s')}<path d="M220 60v70" style="stroke:#c9b98f;stroke-width:2"/><circle cx="220" cy="140" r="24" style="fill:${C.pale};stroke:#c9b98f;stroke-width:3"/>${kabu(214, 146, 0.25)}${T(220, 186, 'おまもり', 'tx-s')}`,
  };
  F['kbr-catch'] = {
    alt: 'にほんでは、こどもが はやしで カブトムシを つかまえて あそんだ',
    svg: `${trunk(220, 70)}${sap(220, 70)}${kabu(240, 110, 0.5)}${kid(110, 80, 1.1, { arms: 'up' })}<path d="M86 82L60 20" style="stroke:${C.brown};stroke-width:3"/><ellipse cx="56" cy="20" rx="20" ry="14" style="fill:none;stroke:${C.gray};stroke-width:2"/>`,
  };
  F['kbr-1999'] = {
    alt: '1999ねん、がいこくの クワガタや カブトムシが てがるに ゆにゅう できるように なった',
    svg: `${yearTag(160, 30, '1999ねん')}<path d="M40 120Q160 60 280 120" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 6"/><path d="M60 100l40 -10l-10 20Z" style="fill:${C.blue}"/>${kabu(90, 150, 0.5, { horn: 1.6, col: '#5a4a30' })}${kabu(240, 150, 0.5)}${T(90, 190, 'がいこく', 'tx-s')}${T(240, 190, 'にほん', 'tx-s')}`,
  };
  F['kbr-2001'] = {
    alt: '2001ねんの ゆにゅうは アトラスオオカブト 20まんびき いじょう、オオヒラタクワガタ やく 10まんびき、コーカサスオオカブト 6まんびき いじょう',
    svg: `${bar(120, 50, 120, 26, BRL, 'アトラス', '20まん〜')}${bar(120, 90, 60, 26, BRL, 'オオヒラタ', '10まん')}${bar(120, 130, 36, 26, BRL, 'コーカサス', '6まん〜')}${cap('2001ねんの ゆにゅう')}`,
  };
  F['kbr-hybrid'] = {
    alt: 'がいこくの クワガタは にほんの クワガタと ざっしゅを つくる。にげた むしが すみつく ことも しんぱい',
    svg: `${kabu(70, 90, 0.5, { horn: 1.6, col: '#5a4a30' })}${T(160, 90, '＋', 'tx-b')}${kabu(240, 90, 0.5)}${A('M160 110V140')}${kabu(150, 170, 0.5, { col: '#6a5040' })}${T(250, 170, 'ざっしゅ', 'tx-s')}`,
  };
  F['kbr-hokkaido'] = {
    alt: 'カブトムシは もともと ほっかいどうに いなかった。ほんしゅうから もちこまれ、じゅえきや たべものを とりあう',
    svg: `<ellipse cx="100" cy="80" rx="54" ry="38" style="fill:#d6ecdc"/>${T(100, 140, 'ほっかいどう', 'tx-s')}<path d="M200 150q40 -60 90 -90" style="fill:none;stroke:#d6ecdc;stroke-width:22" stroke-linecap="round"/>${T(260, 170, 'ほんしゅう', 'tx-s')}${A('M210 120Q170 100 140 80')}${kabu(180, 60, 0.35)}${cap('はこばれると がいらいしゅ')}`,
  };
  F['kbr-rule'] = {
    alt: 'いまは しょくぶつぼうえきしょで しらべ、きまった 5つの くうこうからしか いれられない',
    svg: `${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${50 + i * 55} 80)"><path d="M0 -14L6 -2L22 4L6 6L2 18L-2 6L-18 4L-2 -2Z" style="fill:${C.blue}"/></g>`).join('')}${T(160, 130, 'なりた・ちゅうぶ・かんさい', 'tx-s')}${T(160, 150, 'ふくおか・かごしま', 'tx-s')}${cap('5つの くうこうだけ')}`,
  };
  F['kbr-keep'] = {
    alt: 'もって きた むしは さいごまで せわを する。やまに にがさない',
    svg: `<rect x="40" y="60" width="120" height="90" rx="6" style="fill:#e8f2f5;stroke:${C.gray};stroke-width:3"/>${kabu(96, 120, 0.5)}${ok(100, 34, 14)}<path d="M200 150L240 70L280 150Z" style="fill:${C.green};opacity:.7"/>${kabu(240, 150, 0.35)}${ng(240, 110, 16)}${cap('さいごまで おせわ')}`,
  };
  F['kbr-table'] = {
    alt: 'カブトムシと ひとの れきし。こだいの おまもり、むかしの あそび、1999ねん ゆにゅう、2001ねん 20まんびき いじょう、2017ねん さいごまで かう',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, 'こだい', 'おまもり'], [100, 'むかし', 'あそび'], [170, '1999', 'ゆにゅう'], [230, '2001', '20まん〜'], [290, '2017', 'さいごまで']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.yellow, C.green, C.blue, C.orange, C.red][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('ひとと カブトムシの あゆみ')}`,
  };
  F['kbr-look'] = {
    alt: 'おみせの カブトムシうりばで、にほんの カブトムシと がいこくの カブトムシの なまえと さんちを くらべる',
    svg: `<rect x="30" y="60" width="110" height="80" rx="6" style="fill:#e8f2f5;stroke:${C.gray};stroke-width:3"/>${kabu(80, 112, 0.45)}<rect x="180" y="60" width="110" height="80" rx="6" style="fill:#e8f2f5;stroke:${C.gray};stroke-width:3"/>${kabu(222, 116, 0.45, { horn: 1.6, col: '#5a4a30' })}
      <rect x="50" y="146" width="70" height="20" rx="3" style="fill:${C.pale}"/><rect x="200" y="146" width="70" height="20" rx="3" style="fill:${C.pale}"/>${T(85, 161, 'にほん', 'tx-s')}${T(235, 161, '？', 'tx-s')}${cap('さんちを くらべる')}`,
  };
})();
