// なみだの絵（trs- きほん・なにでできてる、trs-on- タマネギ、trs-em- きもちの なみだ、trs-hi- れきし、trs-w- ことば）。部品は figures-kit2.js。
// 色の約束：なみだ＝みずいろ、るいせん（なみだを つくる ところ）＝もも、しおの つぶ＝はいいろ、ばいきん＝みどり、
// リゾチーム（ばいきんの かべを こわす もの）＝むらさき、タマネギ＝うすきと ちゃいろ、めに しみる ガス＝きいろ、しんぞう＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const TEAR = C.water, TEARL = C.waterL, GLAND = C.pink, GERM = C.green, LYSO = C.purple, GAS = C.yellow;
  const big = (x, y, s, size = 40, col = '#5b4636') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;
  // まえから みた め。o.iris いろ、o.film なみだの まく、o.half はんぶん とじる
  const eye = (x, y, s = 1, o = {}) => {
    const al = 'M-44 0Q0 -30 44 0Q0 30 -44 0Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${o.film ? `<path d="${al}" style="fill:none;stroke:${TEAR};stroke-width:7;opacity:.75"/>` : ''}
      <path d="${al}" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/>
      <circle r="15" style="fill:${o.iris || '#8a6a4a'}"/><circle r="6.5" class="coal"/><circle cx="5" cy="-5" r="3" style="fill:#ffffff"/>
      ${o.half ? `<path d="M-44 0Q0 -30 44 0Q0 -6 -44 0Z" style="fill:${C.skin};stroke:#8c979b;stroke-width:2"/>` : ''}
      <path d="M-44 0Q0 -34 44 0" style="fill:none;stroke:${C.hair};stroke-width:3;stroke-linecap:round"/>
    </g>`;
  };
  // なみだの しずく（おおきめ）
  const tdrop = (x, y, s = 1, col = TEAR) => drop(x, y, s, col);
  // なきがお（kit の face に なみだ）
  const cry = (x, y, s = 1, o = {}) => `${face(x, y, s, Object.assign({ eyes: 'closed', mouth: 'open' }, o))}${tdrop(x - 9 * s, y + 10 * s, 0.9 * s)}${tdrop(x + 9 * s, y + 10 * s, 0.9 * s)}${o.more ? tdrop(x - 12 * s, y + 24 * s, 0.7 * s) + tdrop(x + 12 * s, y + 24 * s, 0.7 * s) : ''}`;
  // あかちゃんの かお
  const baby = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" style="fill:${C.skin}"/><path d="M-4 -22q4 -6 8 0" style="fill:none;stroke:${C.hair};stroke-width:2"/>
      ${o.cry ? '<path d="M-12 -3q4 3 8 0M4 -3q4 3 8 0" class="ln thin" style="fill:none"/><ellipse cx="0" cy="10" rx="6" ry="5" style="fill:#c9634e"/>' : '<circle cx="-7" cy="-2" r="2.2" class="coal"/><circle cx="7" cy="-2" r="2.2" class="coal"/><path d="M-5 8q5 4 10 0" class="ln thin" style="fill:none"/>'}
      <circle cx="-13" cy="6" r="3" style="fill:#e3aab2"/><circle cx="13" cy="6" r="3" style="fill:#e3aab2"/></g>`;
  // タマネギ
  const onion = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -42C6 -34 4 -30 10 -26C34 -18 40 8 28 26C18 40 -18 40 -28 26C-40 8 -34 -18 -10 -26C-4 -30 -6 -34 0 -42Z" style="fill:#e6c79a;stroke:#b0835a;stroke-width:2"/>
      <path d="M0 -26C-14 -10 -14 20 0 36M0 -26C14 -10 14 20 0 36M0 -26V36" style="fill:none;stroke:#c9a26e;stroke-width:1.5"/>
      <path d="M-6 36l-3 6M0 37v7M6 36l3 6" style="stroke:#b0835a;stroke-width:1.5"/>
      ${o.cut ? `<path d="M-40 -4H40" style="stroke:#8c979b;stroke-width:3"/>` : ''}</g>`;
  // わぎりの タマネギ（きった ところ）
  const onionRing = (x, y, r = 34) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#f4e6c8;stroke:#b0835a;stroke-width:2"/>${[0.75, 0.5, 0.25].map(k => `<circle cx="${x}" cy="${y}" r="${r * k}" style="fill:none;stroke:#c9a26e;stroke-width:1.5"/>`).join('')}`;
  const garlic = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -36C4 -28 4 -24 8 -22C30 -14 34 14 22 26C12 36 -12 36 -22 26C-34 14 -30 -14 -8 -22C-4 -24 -4 -28 0 -36Z" style="fill:#f6f1e6;stroke:#9aa5a9;stroke-width:2"/><path d="M0 -22C-12 -6 -10 20 0 32M0 -22C12 -6 10 20 0 32" style="fill:none;stroke:#cfc6b4;stroke-width:1.5"/></g>`;
  // ばいきん
  const germ = (x, y, s = 1, broken = false) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-10" width="32" height="20" rx="10" style="fill:${GERM};${broken ? 'opacity:.45;' : ''}stroke:#1f6b4b;stroke-width:2${broken ? ';stroke-dasharray:5 4' : ''}"/><circle cx="-6" cy="-2" r="2" class="coal"/><circle cx="6" cy="-2" r="2" class="coal"/></g>`;
  // リゾチーム（はさみの ような むらさきの つぶ）
  const lyso = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L16 -10A18 18 0 1 0 16 10Z" style="fill:${LYSO}"/><circle cx="-4" cy="-7" r="2" style="fill:#ffffff"/></g>`;
  // しおの つぶ
  const salt = (x, y, s = 1) => `<rect x="${x - 4 * s}" y="${y - 4 * s}" width="${8 * s}" height="${8 * s}" rx="1" style="fill:#ffffff;stroke:#8c979b;stroke-width:1.5"/>`;
  // しんぞう・のう
  const heart = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 14C-20 0 -26 -10 -18 -18C-12 -24 -4 -20 0 -14C4 -20 12 -24 18 -18C26 -10 20 0 0 14Z" style="fill:${C.red}"/>`;
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 6C-34 -4 -28 -20 -14 -22C-8 -30 8 -30 14 -22C28 -20 34 -4 26 6C26 16 14 20 6 16C0 20 -10 20 -14 16C-24 18 -30 12 -26 6Z" style="fill:${C.pink};stroke:#c98a93;stroke-width:2"/><path d="M0 -24V14M-16 -10q8 4 0 10M16 -10q-8 4 0 10" style="fill:none;stroke:#c98a93;stroke-width:1.5"/></g>`;
  // ひと（はかせ）
  const sci = (x, y, s = 1, shirt = C.blue, o = {}) => adult(x, y, s, Object.assign({ shirt }, o));
  // ほん
  const book = (x, y, w = 60, h = 44, col = C.brown) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col}"/><rect x="${x + 6}" y="${y + 4}" width="${w - 12}" height="${h - 8}" rx="2" style="fill:#fffaf0"/><path d="M${x + w / 2} ${y + 4}V${y + h - 4}" style="stroke:${col};stroke-width:2"/>`;
  // ふだの ある ねんぴょう
  const tl = (items, y = 100) => {
    const n = items.length, x0 = 30, x1 = 290, dx = (x1 - x0) / (n - 1);
    return `<path d="M${x0 - 10} ${y}H${x1 + 10}" style="stroke:#8c979b;stroke-width:3"/>` + items.map(([yr, s, col], i) => {
      const x = x0 + i * dx, up = i % 2 === 0;
      return `<circle cx="${x}" cy="${y}" r="7" style="fill:${col || C.blue}"/>${T(x, up ? y - 16 : y + 26, yr, 'tx-s')}${T(x, up ? y - 32 : y + 42, s, 'tx-s')}`;
    }).join('');
  };
  // まめつぶの ような めの よこの だんめん（めだまと なみだの まく）
  const eyeSide = (x, y, s = 1, film = 6) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="46" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/><path d="M38 -26A46 46 0 0 1 38 26" style="fill:none;stroke:${TEAR};stroke-width:${film}"/><path d="M30 -16Q44 0 30 16" style="fill:none;stroke:#8a6a4a;stroke-width:4"/></g>`;
  // めの まわりの ちず（るいせん・るいてん・はなへの くだ）
  const eyeMap = (o = {}) => `${eye(160, 96, 1.3, { film: o.film })}
      <ellipse cx="${220}" cy="${52}" rx="26" ry="12" style="fill:${GLAND};stroke:#c98a93;stroke-width:1.5"/>
      <circle cx="108" cy="92" r="3" class="coal"/><circle cx="108" cy="102" r="3" class="coal"/>
      <path d="M100 96C92 100 90 116 92 150" style="fill:none;stroke:${TEAR};stroke-width:6;stroke-linecap:round;opacity:.8"/>`;

  // ===== きほん =====
  F['tears-basics'] = {
    alt: 'めの うえは いつも うすい なみだで ぬれて いる。めじりの うえの るいせんで つくられ、めがしらの あなから はなへ ながれる',
    svg: `${eyeMap({ film: true })}${T(232, 30, 'るいせん', 'tx-s')}${T(70, 150, 'はなへ', 'tx-s')}${tdrop(250, 80, 1.3)}${A('M246 70Q236 66 226 72')}${cap('なみだは いつも めを ぬらして いる')}`,
  };
  F['trs-film'] = {
    alt: 'めだまの おもての なみだの まくは、あつさ 0.003ミリくらいと とても うすい',
    svg: `${eyeSide(110, 92, 1.1)}${box(190, 50, 116, 80, C.grayL)}${T(248, 76, 'なみだの まく', 'tx-s')}${T(248, 98, 'あつさ', 'tx-s')}${T(248, 118, '0.003ミリ', 'tx')}${A('M190 90H166')}${cap('めの うえの なみだは とても うすい まく')}`,
  };
  F['trs-per-min'] = {
    alt: 'なみだは 1ぷんに 1〜2マイクロリットルずつ でて いる。めの うえに あるのは 3〜10マイクロリットル',
    svg: `${clock(70, 90, 30, 0, 1)}${T(70, 146, '1ぷんに', 'tx-s')}${tdrop(170, 88, 1.6)}${tdrop(200, 92, 1.1)}${T(185, 146, '1〜2マイクロリットル', 'tx-s')}${T(270, 96, '…', 'tx-b')}${cap('なみだは すこしずつ ずっと でて いる')}`,
  };
  F['trs-per-day'] = {
    alt: '1にち あつめると およそ 1.4〜2.9ミリリットル。こさじ（5ミリリットル）の はんぶん くらい',
    svg: `<ellipse cx="160" cy="96" rx="58" ry="26" style="fill:#e6e9ea;stroke:#8c979b;stroke-width:2"/><path d="M218 96H292" style="stroke:#8c979b;stroke-width:8;stroke-linecap:round"/><path d="M106 96A54 22 0 0 0 214 96Z" style="fill:${TEAR}"/>${T(160, 50, '1にちで こさじ はんぶん くらい', 'tx')}${T(160, 150, 'およそ 1.4〜2.9ミリリットル', 'tx-s')}${cap('1にちに でる なみだの りょう')}`,
  };
  F['trs-flow'] = {
    alt: 'でた なみだは、めがしらの ちいさな あなから ほそい くだを とおって はなへ ながれる',
    svg: `${eyeMap({})}${A('M206 70Q160 60 118 90')}${T(70, 150, 'はなへ', 'tx-s')}${T(232, 30, 'つくる', 'tx-s')}${cap('つくって、ひろげて、はなへ ながす')}`,
  };
  F['trs-wet'] = {
    alt: 'なみだは めの おもてを ぬらして、かわかないように して いる',
    svg: `${eye(110, 92, 1.1, { film: true })}${T(110, 150, 'ぬれて いる', 'tx-s')}${ok(110, 36, 12)}${eye(240, 92, 0.9, {})}<path d="M200 78l8 6M226 70l4 8M262 72l-4 8" style="stroke:#c9634e;stroke-width:2.5;stroke-linecap:round"/>${T(240, 150, 'かわくと ひりひり', 'tx-s')}${cap('うるおす：めが かわかないように')}`,
  };
  F['trs-wash'] = {
    alt: 'めに ごみが はいると、なみだが たくさん でて あらいながす',
    svg: `${eye(130, 92, 1.3, { film: true })}${dot(150, 98, 4, '#5b4636')}${tdrop(186, 120, 1.1)}${tdrop(200, 140, 0.9)}${A('M154 104Q176 116 190 132')}${T(250, 60, 'ごみ', 'tx-s')}${A('M240 64Q200 70 156 94')}${cap('あらいながす：ごみを そとへ')}`,
  };
  F['trs-guard'] = {
    alt: 'なみだの なかの リゾチームは、ばいきんの かべを こわす',
    svg: `${box(30, 40, 260, 110, TEARL, 20)}${lyso(110, 96, 1.4)}${germ(190, 96, 1.4, true)}<path d="M168 86l8 8M170 104l8-6" style="stroke:${LYSO};stroke-width:3;stroke-linecap:round"/>${T(110, 136, 'リゾチーム', 'tx-s')}${T(190, 136, 'ばいきん', 'tx-s')}${cap('まもる：ばいきんを よせつけない')}`,
  };
  F['trs-feed'] = {
    alt: 'なみだは めの いちばん まえの まく（かくまく）に えいようを はこぶ',
    svg: `${eyeSide(130, 92, 1.2, 10)}${[0, 1, 2].map(i => dot(206 + i * 22, 70 + i * 22, 5, C.orange)).join('')}${A('M262 120Q230 100 192 92')}${T(250, 160, 'えいよう', 'tx-s')}${T(180, 40, 'かくまく', 'tx-s')}${cap('はこぶ：かくまくに えいようを')}`,
  };
  F['trs-smooth'] = {
    alt: 'なみだの まくが めの おもてを つるつるに するので、ひかりが みだれずに はいる',
    svg: `${eyeSide(200, 96, 1.1, 8)}${[60, 80, 100].map(yy => `<path d="M30 ${yy + 16}H${236 - Math.abs(yy - 80) * 0.2}" style="stroke:${C.yellow};stroke-width:3"/>`).join('')}${T(80, 70, 'ひかり', 'tx-s')}${cap('つるつるに：ひかりが まっすぐ はいる')}`,
  };
  F['trs-reflex'] = {
    alt: 'けむりや ごみ、タマネギで めが しみると、あらいながす なみだが でる',
    svg: `${onion(70, 100, 1)}${[0, 1, 2].map(i => `<path d="M${110 + i * 14} ${80 - i * 6}q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${GAS};stroke-width:3"/>`).join('')}${face(230, 90, 1.4, { eyes: 'closed', mouth: 'sour' })}${tdrop(218, 112, 1)}${tdrop(242, 112, 1)}${cap('しげきの なみだ：しみる ものを あらう')}`,
  };
  F['trs-emotional'] = {
    alt: 'かなしい とき、うれしい とき、こわい とき。きもちが うごくと でる なみだ',
    svg: `${cry(90, 90, 1.3)}${face(230, 90, 1.3, { mouth: 'smile', eyes: 'closed' })}${tdrop(218, 104, 0.9)}${tdrop(242, 104, 0.9)}${T(90, 150, 'かなしい', 'tx-s')}${T(230, 150, 'うれしい', 'tx-s')}${cap('きもちの なみだ')}`,
  };
  F['trs-gates'] = {
    alt: 'めには なみだ、くちには つば、はなには はなみず。からだの いりぐちは みずで ぬらして まもられて いる',
    svg: `${face(160, 86, 2.4, { mouth: 'flat' })}${T(54, 56, 'め：なみだ', 'tx-s')}${A('M80 60Q120 66 138 80')}${T(276, 66, 'はな：はなみず', 'tx-s')}${A('M250 74Q200 90 168 92')}${T(60, 150, 'くち：つば', 'tx-s')}${A('M84 144Q130 130 150 114')}${cap('いりぐちは ぬれて まもられて いる')}`,
  };
  F['trs-look'] = {
    alt: 'あくびの あと、めが うるんで いるか みて みる',
    svg: `${face(100, 90, 1.6, { eyes: 'closed', mouth: 'open' })}${T(100, 34, 'ふぁ〜あ', 'tx')}${A('M140 90H180')}${face(230, 90, 1.6, { mouth: 'flat' })}${tdrop(214, 94, 0.7)}${tdrop(246, 94, 0.7)}${T(230, 150, 'うるうる？', 'tx-s')}${cap('あくびの あとの めを みて みよう')}`,
  };
  F['trs-look-ume'] = {
    alt: 'うめぼしを みると つばが でるか、じぶんで たしかめる',
    svg: `<circle cx="100" cy="96" r="34" style="fill:#c9634e"/><path d="M92 70q8 -10 16 -4" style="fill:none;stroke:${C.green};stroke-width:3"/>${face(220, 90, 1.6, { mouth: 'sour' })}${drop(232, 118, 0.7, TEARL)}${A('M140 96H186')}${cap('くちにも まもる みずが でる')}`,
  };

  // ===== なにで できてる =====
  F['tears-salty'] = {
    alt: 'なみだは ほとんど みず。しおの つぶや、ばいきんを こわす ものが とけて いる',
    svg: `<path d="M160 22Q214 86 206 120A46 46 0 0 1 114 120Q106 86 160 22Z" style="fill:${TEARL};stroke:${TEAR};stroke-width:3"/>${salt(140, 110)}${salt(176, 126)}${salt(150, 140)}${lyso(178, 98, 0.8)}${dot(134, 130, 4, C.yellow)}${cap('なみだの なかみ')}`,
  };
  F['trs-98'] = {
    alt: 'なみだの 98%は みず。のこりの 2%に いろいろな ものが はいって いる',
    svg: `<rect x="40" y="70" width="240" height="40" rx="8" style="fill:${TEAR}"/><rect x="275" y="70" width="10" height="40" rx="3" style="fill:${C.orange}"/>${T(150, 96, 'みず 98', 'tx-w')}${T(280, 60, 'そのほか 2', 'tx-s', 'end')}${A('M262 62Q276 64 280 70')}${cap('なみだの ほとんどは みず')}`,
  };
  F['trs-ions'] = {
    alt: 'しょっぱいのは、ナトリウムや カリウムなどの しおの つぶが とけて いるから',
    svg: `${box(40, 40, 240, 110, TEARL, 18)}${[['ナトリウム', 90, 72], ['カリウム', 220, 72], ['カルシウム', 100, 122], ['マグネシウム', 216, 122]].map(([s, x, y]) => `${salt(x - 44, y - 4, 1.2)}${T(x + 6, y, s, 'tx-s')}`).join('')}${cap('しょっぱさの もとは とけた しおの つぶ')}`,
  };
  F['trs-salt-drop'] = {
    alt: 'なみだ 1てきに ふくまれる しおは およそ 0.3ミリグラム',
    svg: `${tdrop(110, 100, 4)}${salt(110, 112, 0.8)}${A('M150 100H196')}${salt(240, 100, 2)}${T(240, 140, '0.3ミリグラム', 'tx-s')}${T(110, 160, '1てき', 'tx-s')}${cap('1てきに ほんの すこしの しお')}`,
  };
  F['trs-ph'] = {
    alt: 'なみだは すっぱくも にがくも ない、ほぼ まんなかの なかま（すこし アルカリ）',
    svg: `<defs><linearGradient id="trsph" x1="0" x2="1"><stop offset="0" stop-color="#c9634e"/><stop offset=".5" stop-color="#2e8a63"/><stop offset="1" stop-color="#8f83bf"/></linearGradient></defs><rect x="30" y="84" width="260" height="22" rx="11" style="fill:url(#trsph)"/>${T(40, 130, 'さん', 'tx-s', 'start')}${T(280, 130, 'アルカリ', 'tx-s', 'end')}${tdrop(170, 64, 1.6)}${A('M170 72V82')}${T(170, 38, 'なみだ 7.4', 'tx-s')}${cap('なみだは まんなかより すこし アルカリ')}`,
  };
  F['trs-dry-thick'] = {
    alt: 'めが かわくと、なみだの みずが へって こく なる',
    svg: `${box(30, 50, 110, 90, TEARL, 14)}${salt(70, 90)}${salt(100, 112)}${T(85, 160, 'ふつう', 'tx-s')}${A('M150 95H170')}${box(180, 70, 110, 50, '#b9d3df', 14)}${salt(206, 90)}${salt(226, 104)}${salt(248, 88)}${salt(266, 104)}${T(235, 160, 'かわくと こい', 'tx-s')}${cap('みずが へると しおが こく なる')}`,
  };
  F['trs-lyso'] = {
    alt: 'リゾチームは、ばいきんの まわりの かべを きって こわす',
    svg: `${germ(110, 96, 2.2)}${lyso(210, 96, 2)}${A('M176 96H148')}${T(110, 150, 'ばいきんの かべ', 'tx-s')}${T(210, 150, 'リゾチーム', 'tx-s')}${cap('リゾチームが かべを こわす')}`,
  };
  F['trs-protein'] = {
    alt: 'なみだの たんぱくの うちわけ：アルブミンが 60、グロブリンが 20、リゾチームが 20',
    svg: `<rect x="40" y="76" width="144" height="36" rx="6" style="fill:${C.orange}"/><rect x="184" y="76" width="48" height="36" style="fill:${C.blue}"/><rect x="232" y="76" width="48" height="36" rx="6" style="fill:${LYSO}"/>${T(112, 100, 'アルブミン 60', 'tx-w')}${T(208, 136, 'グロブリン 20', 'tx-s')}${T(256, 62, 'リゾチーム 20', 'tx-s')}${cap('たんぱくの 5つに 1つが リゾチーム')}`,
  };
  F['trs-iga'] = {
    alt: 'なみだには、ばいきんに くっつく みはりの たんぱく（こうたい）も はいって いる',
    svg: `${germ(160, 96, 2)}${[[110, 70], [210, 70], [120, 130], [200, 130]].map(([x, y]) => `<path d="M${x} ${y}l0 -14m0 14l-10 10m10 -10l10 10" transform="rotate(${x < 160 ? -40 : 40} ${x} ${y})" style="fill:none;stroke:${C.orange};stroke-width:4;stroke-linecap:round"/>`).join('')}${T(160, 40, 'こうたい（みはり）', 'tx-s')}${cap('ばいきんに くっつく みはり')}`,
  };
  F['trs-lipids'] = {
    alt: 'なみだの いちばん そとの あぶらは、600しゅるい いじょうの あぶらで できて いる',
    svg: `${eyeSide(110, 96, 1)}${box(180, 48, 120, 100, '#f6ecc9', 14)}${[0, 1, 2, 3, 4, 5].map(i => dot(200 + (i % 3) * 40, 76 + Math.floor(i / 3) * 40, 8, [C.yellow, C.orange, C.pale, C.brown, C.yellow, C.orange][i])).join('')}${T(240, 166, '600しゅるい いじょう', 'tx-s')}${A('M178 96H158')}${cap('あぶらの そうは いろいろな あぶら')}`,
  };
  F['trs-own'] = {
    alt: 'ラクトフェリンや リゾチームは、ちの なかには ほとんど なく、なみだに たくさん ある',
    svg: `${box(30, 50, 120, 90, '#f3d3cf', 14)}${T(90, 40, 'ち', 'tx-s')}${dot(70, 90, 6, C.red)}${dot(110, 110, 6, C.red)}${T(90, 160, 'ほとんど ない', 'tx-s')}${box(170, 50, 120, 90, TEARL, 14)}${T(230, 40, 'なみだ', 'tx-s')}${lyso(206, 82, 0.8)}${lyso(252, 112, 0.8)}${dot(250, 80, 6, C.orange)}${dot(212, 118, 6, C.orange)}${T(230, 160, 'たくさん', 'tx-s')}${cap('なみだの ために つくられる もの')}`,
  };
  F['trs-kinds-diff'] = {
    alt: 'しげきの なみだには こうたいが、きもちの なみだには しらせを つたえる ものが はいって いる',
    svg: `${tdrop(90, 90, 3.2)}${tdrop(230, 90, 3.2)}${T(90, 150, 'しげき：こうたい', 'tx-s')}${T(230, 150, 'きもち：しらせの もと', 'tx-s')}${onion(90, 38, 0.4)}${heart(230, 38, 0.8)}${cap('なみだの しゅるいで なかみも すこし ちがう')}`,
  };
  F['trs-saliva'] = {
    alt: 'フレミングは、なみだの ほかに つばや はなみずにも リゾチームを みつけた',
    svg: `${[['なみだ', 70], ['つば', 160], ['はなみず', 250]].map(([s, x]) => `${chip(x, 90, s, TEARL, 34)}${lyso(x, 140, 0.8)}`).join('')}${cap('つばや はなみずにも リゾチーム')}`,
  };
  F['trs-look-salt'] = {
    alt: 'ないた とき、なみだが くちに はいったら しょっぱいか おもいだして みる',
    svg: `${cry(110, 90, 1.6, { more: true })}${say(160, 20, 120, 36, 'しょっぱい？')}${cap('なみだの あじを おもいだして みよう')}`,
  };
  F['trs-look-sweat'] = {
    alt: 'あせも しょっぱい。あせと なみだ、どちらも しおの つぶが とけて いる',
    svg: `${tdrop(100, 90, 3)}${T(100, 150, 'なみだ', 'tx-s')}${T(160, 100, '＝？', 'tx-b')}${drop(220, 90, 3, '#d6ecf5')}${T(220, 150, 'あせ', 'tx-s')}${cap('あせと なみだを くらべて みよう')}`,
  };

  // ===== タマネギ =====
  F['tears-onion'] = {
    alt: 'タマネギを きると、めに しみる ガスが とんで、なみだが でる',
    svg: `${onionRing(80, 120, 34)}${[0, 1, 2].map(i => `<path d="M${100 + i * 20} ${86 - i * 4}q8 -10 0 -20q-8 -10 0 -20" style="fill:none;stroke:${GAS};stroke-width:3.5"/>`).join('')}${face(240, 80, 1.6, { eyes: 'closed', mouth: 'sour' })}${tdrop(226, 106, 1.1)}${tdrop(254, 106, 1.1)}${cap('きると めに しみる ガスが でる')}`,
  };
  F['trs-on-cut'] = {
    alt: 'タマネギの なかには なみだの もとは ない。きって さいぼうが こわれると、べつべつの ものが であう',
    svg: `${box(30, 50, 110, 90, '#f4e6c8', 12)}${chip(60, 95, 'もと', '#ffffff', 20)}${chip(110, 95, 'こうそ', '#e3d8f0', 20)}<path d="M85 60V130" style="stroke:#b0835a;stroke-width:3"/>${T(85, 160, 'べつべつ', 'tx-s')}${A('M150 95H174')}${box(184, 50, 110, 90, '#f4e6c8', 12)}${chip(216, 95, 'もと', '#ffffff', 20)}${chip(262, 95, 'こうそ', '#e3d8f0', 24)}${T(239, 160, 'きると であう', 'tx-s')}${cap('きると なかの ものが であう')}`,
  };
  F['trs-on-enzyme'] = {
    alt: 'こうそは、ある ものを べつの ものに かえる てつだいを する たんぱく。はさみの ような もの',
    svg: `${chip(70, 96, 'まえ', '#ffffff', 28)}${A('M104 96H130')}<path d="M150 76l22 20-22 20M190 76l-22 20 22 20" style="fill:none;stroke:${LYSO};stroke-width:4;stroke-linecap:round"/>${A('M206 96H226')}${chip(256, 96, 'あと', '#f6ecc9', 28)}${T(170, 140, 'こうそ', 'tx-s')}${cap('こうそは かえる てつだいを する')}`,
  };
  F['trs-on-step1'] = {
    alt: 'いちだんめ：アリイナーゼと いう こうそが、もとを ちがう ものに かえる',
    svg: `${chip(60, 90, 'もと', '#ffffff', 30)}${A('M94 90H146')}${T(120, 72, 'アリイナーゼ', 'tx-s')}${chip(200, 90, 'つぎの もの', '#f6ecc9', 40)}${T(60, 140, 'いおうの なかま', 'tx-s')}${T(200, 150, 'こわれやすい', 'tx-s')}${cap('1だんめの こうそ')}`,
  };
  F['trs-on-step2'] = {
    alt: 'にだんめ：エルエフエスと いう こうそが、めに しみる ガスの もとを つくる。ガスは くうきに とぶ',
    svg: `${chip(60, 110, 'つぎの もの', '#f6ecc9', 40)}${A('M104 110H156')}${T(130, 92, 'エルエフエス', 'tx-s')}${chip(206, 110, 'しみる もと', GAS, 40)}${[0, 1, 2].map(i => `<path d="M${196 + i * 12} ${64}q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${GAS};stroke-width:3"/>`).join('')}${T(270, 46, 'とぶ', 'tx-s')}${cap('2だんめの こうそで しみる ガスに')}`,
  };
  F['trs-on-eye'] = {
    alt: 'とんで きた ガスが めに とどくと、めが しみて、あらいながす なみだが でる',
    svg: `${[0, 1, 2].map(i => `<path d="M${50 + i * 26} ${120 - i * 10}q12 -6 22 0q12 6 22 0" style="fill:none;stroke:${GAS};stroke-width:3.5"/>`).join('')}${eye(220, 90, 1.2, { film: true })}${tdrop(206, 128, 1)}${tdrop(220, 146, 0.8)}${cap('めに とどくと なみだで あらう')}`,
  };
  F['trs-on-garlic'] = {
    alt: 'ニンニクにも おなじ もとが ある のに、ニンニクでは なみだの ガスが できない。だから もう ひとつ こうそが あると かんがえた',
    svg: `${onion(80, 96, 1)}${T(80, 156, 'タマネギ：なみだ', 'tx-s')}${garlic(230, 100, 1)}${T(230, 156, 'ニンニク：でない', 'tx-s')}${T(160, 50, '？', 'tx-b')}${cap('ちがいから こうそを さがした')}`,
  };
  F['trs-on-2002'] = {
    alt: '2002ねん、ハウスしょくひんの けんきゅうしゃたちが 2つめの こうそを みつけ、イギリスの かがくの ざっしに のった',
    svg: `${sci(90, 60, 0.9, C.blue)}${sci(150, 60, 0.9, C.green)}${book(200, 60, 80, 60, C.red)}${T(240, 96, 'ネイチャー', 'tx-s')}${T(250, 40, '2002ねん', 'tx')}${cap('2つめの こうそを みつけた')}`,
  };
  F['trs-on-ig'] = {
    alt: '2013ねん、この けんきゅうが イグ・ノーベルしょうの かがくしょうに えらばれた',
    svg: `<circle cx="160" cy="88" r="40" style="fill:${C.yellow}"/><circle cx="160" cy="88" r="30" style="fill:none;stroke:#ffffff;stroke-width:3"/>${onion(160, 92, 0.5)}<path d="M136 124l-10 40 22-14 12 18 0-44M184 124l10 40-22-14" style="fill:${C.red}"/>${T(160, 30, '2013ねん イグ・ノーベルしょう', 'tx')}${cap('タマネギの なみだの けんきゅうが うけた しょう')}`,
  };
  F['trs-on-smile'] = {
    alt: '1つめの こうそが とても すくない タマネギを、たねに ひかりの つぶを あてて つくった。きっても なみだが でにくい',
    svg: `${onionRing(90, 96, 36)}${face(220, 90, 1.5, { mouth: 'smile' })}${ok(220, 36, 12)}${T(90, 152, 'こうそ すくない', 'tx-s')}${T(220, 152, 'なみだ でにくい', 'tx-s')}${cap('なみだの でにくい タマネギ')}`,
  };
  F['trs-on-same'] = {
    alt: 'もとの りょうは ふつうの タマネギと おなじ。でも 1つめの こうそが すくないので、しみる ガスが ほとんど できない',
    svg: `${T(90, 36, 'ふつう', 'tx-s')}${T(230, 36, 'スマイルボール', 'tx-s')}${chip(60, 80, 'もと', '#ffffff', 22)}${chip(120, 80, 'こうそ', '#e3d8f0', 22)}${chip(200, 80, 'もと', '#ffffff', 22)}<circle cx="258" cy="80" r="8" style="fill:#e3d8f0"/>${T(258, 110, 'こうそ すこし', 'tx-s')}${[0, 1, 2].map(i => `<path d="M${76 + i * 14} 150q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${GAS};stroke-width:3"/>`).join('')}${T(230, 140, 'ほとんど なし', 'tx-s')}${cap('もとは おなじ、こうそが すくない')}`,
  };
  F['trs-on-spicy'] = {
    alt: 'なまの タマネギの ツンと する からみも、おなじ ガスの もと',
    svg: `${onionRing(90, 100, 32)}${A('M130 100H170')}${face(220, 96, 1.5, { mouth: 'sour', eyes: 'closed' })}${T(220, 40, 'ツーン', 'tx')}${cap('からみも しみる もとと おなじ')}`,
  };
  F['trs-on-banana'] = {
    alt: 'バナナを ひやしすぎると、さいぼうが こわれて こうその はたらきで かわが くろく なる。きって こわすと かわるのは タマネギと おなじ',
    svg: `<path d="M50 120Q110 160 170 110" style="fill:none;stroke:${C.yellow};stroke-width:20;stroke-linecap:round"/><path d="M190 120Q250 160 300 110" style="fill:none;stroke:#5b4636;stroke-width:20;stroke-linecap:round"/>${A('M164 80H196')}${T(110, 70, 'さいぼうが こわれる', 'tx-s')}${T(250, 70, 'くろく なる', 'tx-s')}${cap('こわれると こうそが はたらく')}`,
  };
  F['trs-on-look'] = {
    alt: 'おとなが タマネギを きる とき、はなれた ところから、なんびょうで めが しみるか みる',
    svg: `${adult(80, 50, 1)}${onionRing(130, 140, 16)}${kid(240, 80, 0.9)}${clock(290, 40, 16, 0, 10)}${T(190, 46, 'はなれて みる', 'tx-s')}${cap('なんびょうで しみるか みて みよう')}`,
  };
  F['trs-on-look-garlic'] = {
    alt: 'ニンニクを きる ときは めに しみるか、タマネギと くらべる',
    svg: `${onion(90, 96, 0.9)}${T(90, 150, 'しみる？', 'tx-s')}${T(160, 100, 'と', 'tx')}${garlic(230, 100, 0.9)}${T(230, 150, 'しみる？', 'tx-s')}${cap('ニンニクと くらべて みよう')}`,
  };

  // ===== きもちの なみだ =====
  F['tears-emotion'] = {
    alt: 'かなしい ときも うれしい ときも、きもちが うごくと なみだが でる',
    svg: `${cry(110, 90, 1.8, { more: true })}${heart(220, 80, 1.6)}${tdrop(250, 110, 1.2)}${cap('きもちが うごくと なみだが でる')}`,
  };
  F['trs-em-kinds'] = {
    alt: 'かなしい、うれしい、こわい、くやしい。いろいろな きもちで なみだが でる',
    svg: `${[['かなしい', 50, 'flat'], ['うれしい', 125, 'smile'], ['こわい', 200, 'o'], ['くやしい', 275, 'sour']].map(([s, x, m]) => `${face(x, 86, 1.1, { mouth: m, eyes: 'closed' })}${tdrop(x - 8, 100, 0.7)}${tdrop(x + 8, 100, 0.7)}${T(x, 140, s, 'tx-s')}`).join('')}${cap('いろいろな きもちの なみだ')}`,
  };
  F['trs-em-why'] = {
    alt: 'なぜ きもちで なみだが でるのかは、まだ けんきゅう ちゅう',
    svg: `${heart(100, 90, 2)}${A('M140 90H186')}${tdrop(230, 90, 3)}${T(160, 60, '？', 'tx-b')}${cap('なぜ でるのかは まだ けんきゅう ちゅう')}`,
  };
  F['trs-em-human'] = {
    alt: 'きもちで なみだを ながすのは ひとだけと かんがえられて いる。いぬや ねこは？',
    svg: `${cry(90, 90, 1.5)}${T(90, 150, 'ひと', 'tx-s')}<g transform="translate(230 96)"><circle r="30" style="fill:#c9a26e"/><path d="M-26 -16l-6 -18 16 8M26 -16l6 -18 -16 8" style="fill:#c9a26e"/><circle cx="-10" cy="-4" r="3" class="coal"/><circle cx="10" cy="-4" r="3" class="coal"/><ellipse cy="10" rx="8" ry="5" class="coal"/></g>${T(230, 150, 'いぬ・ねこ', 'tx-s')}${cap('きもちで なくのは ひとだけ？')}`,
  };
  F['trs-em-elephant'] = {
    alt: 'ダーウィンは、インドの ゾウが なみだを ながす ことが ある という、ゾウの せわを する ひとの はなしを かいた',
    svg: `<g transform="translate(150 100)"><ellipse cx="0" cy="10" rx="60" ry="40" style="fill:#9aa5a9"/><circle cx="56" cy="-10" r="30" style="fill:#9aa5a9"/><path d="M80 0Q100 40 84 70" style="fill:none;stroke:#9aa5a9;stroke-width:12;stroke-linecap:round"/><ellipse cx="40" cy="-10" rx="16" ry="24" style="fill:#868f93"/><circle cx="64" cy="-16" r="3" class="coal"/>${drop(66, 2, 0.9, TEAR)}<rect x="-44" y="40" width="16" height="26" style="fill:#9aa5a9"/><rect x="20" y="40" width="16" height="26" style="fill:#9aa5a9"/></g>${T(80, 36, 'ゾウが なく？', 'tx-s')}${cap('ダーウィンが きいた ゾウの はなし')}`,
  };
  F['trs-em-baby'] = {
    alt: 'うまれた ばかりの あかちゃんは ないても なみだが あまり ながれない。ふだんの なみだは でて いる',
    svg: `${baby(100, 90, 1.6, { cry: true })}${T(100, 30, 'えーん', 'tx')}${T(100, 150, 'なみだは ほとんど でない', 'tx-s')}${baby(240, 90, 1.3, { cry: true })}${tdrop(228, 104, 0.8)}${tdrop(252, 104, 0.8)}${T(240, 150, 'すこし おおきく なると', 'tx-s')}${cap('あかちゃんの なみだ')}`,
  };
  F['trs-em-darwin'] = {
    alt: 'ダーウィンは じぶんの こどもを かんさつし、なみだが ほおを ながれたのは うまれて 139にちめと かいた',
    svg: `${sci(80, 50, 0.9, C.brown)}${baby(200, 96, 1.3, { cry: true })}${tdrop(190, 112, 0.7)}${tdrop(212, 112, 0.7)}${T(200, 40, '139にちめ', 'tx')}${book(250, 120, 50, 36, C.green)}${cap('ダーウィンの かんさつ（1872ねん）')}`,
  };
  F['trs-em-signal'] = {
    alt: 'なみだは「たすけて」「そばに いて」と まわりに しらせる あいずだ という かんがえが ある',
    svg: `${cry(90, 100, 1.4)}${say(40, 14, 100, 32, 'たすけて', 90, 64)}${adult(250, 60, 0.9, { shirt: C.orange })}${A('M140 110H210')}${cap('「たすけて」の あいず という かんがえ')}`,
  };
  F['trs-em-smell'] = {
    alt: 'なみだの においを かいだ ひとは、ゲームで しかえしを する ことが へった という けんきゅうが ある',
    svg: `${tdrop(70, 96, 2.4)}${[0, 1].map(i => `<path d="M${100 + i * 16} ${86}q8 -6 16 0" style="fill:none;stroke:#8c979b;stroke-width:2.5"/>`).join('')}${face(200, 90, 1.4, { mouth: 'smile' })}${T(200, 40, 'しかえしが へった', 'tx-s')}${T(70, 150, 'においは かんじない', 'tx-s')}${cap('なみだの においの あいず？（けんきゅう）')}`,
  };
  F['trs-em-toxin'] = {
    alt: '「なくと からだの どくが でる」と いう せつには、さいきんの けんきゅうしゃから ぎもんが でて いる',
    svg: `${cry(100, 90, 1.5)}${tdrop(150, 120, 1.1)}${T(220, 80, 'どくが でる？', 'tx')}${T(220, 110, 'たしかめられて いない', 'tx-s')}${cap('「どくが でる」は うたがわしい')}`,
  };
  F['trs-em-yawn'] = {
    alt: 'あくびは まわりに うつる。なみだも まわりへの あいず。からだの うごきが あいずに なる',
    svg: `${face(80, 90, 1.4, { eyes: 'closed', mouth: 'open' })}${A('M118 90H150')}${face(190, 90, 1.4, { eyes: 'closed', mouth: 'open' })}${T(135, 46, 'うつる', 'tx-s')}${cry(270, 90, 1)}${cap('からだの うごきが まわりへの あいずに')}`,
  };
  F['trs-em-look'] = {
    alt: 'ないて いる ときと あくびの ときで、なみだの でかたを くらべる',
    svg: `${cry(90, 90, 1.5, { more: true })}${T(90, 150, 'ないた とき', 'tx-s')}${face(230, 90, 1.5, { eyes: 'closed', mouth: 'open' })}${tdrop(218, 104, 0.6)}${T(230, 150, 'あくびの とき', 'tx-s')}${cap('なみだの でかたを くらべて みよう')}`,
  };

  // ===== れきし =====
  F['tears-history'] = {
    alt: 'むかしは なみだは しんぞうや のうから くると かんがえられた。いまは めの うえの るいせんで つくられると わかって いる',
    svg: `${heart(60, 70, 1.2)}${brain(60, 140, 0.8)}${T(60, 30, 'むかし', 'tx-s')}${A('M100 100H150')}${eyeMap({})}${T(232, 30, 'いま：るいせん', 'tx-s')}${cap('なみだは どこから？')}`,
  };
  F['trs-hi-heart'] = {
    alt: 'むかしの せいしょの ころは、なみだは しんぞうから くると かんがえられた',
    svg: `${heart(110, 110, 2.2)}<path d="M120 80Q150 50 190 60" style="fill:none;stroke:${TEAR};stroke-width:5;stroke-dasharray:6 6"/>${eye(240, 64, 0.8)}${T(110, 160, 'しんぞう', 'tx-s')}${cap('むかし：なみだは しんぞうから？')}`,
  };
  F['trs-hi-brain'] = {
    alt: 'ギリシャの ヒポクラテスの ころは、なみだは のうから くると かんがえられた',
    svg: `${brain(110, 80, 1.6)}<path d="M150 90Q190 100 200 110" style="fill:none;stroke:${TEAR};stroke-width:5;stroke-dasharray:6 6"/>${eye(240, 120, 0.8)}${T(110, 150, 'のう', 'tx-s')}${cap('ヒポクラテス：なみだは のうから？')}`,
  };
  F['trs-hi-galen'] = {
    alt: 'ガレノスは、まぶたの ちいさな つぶを かんがえたが、おおきな るいせんは かんがえなかった',
    svg: `${eye(130, 100, 1.6)}${[0, 1, 2, 3].map(i => dot(80 + i * 34, 64 + Math.abs(i - 1.5) * 4, 4, GLAND)).join('')}<ellipse cx="236" cy="54" rx="28" ry="12" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:5 5"/>${T(250, 30, 'ここは しらない', 'tx-s')}${T(130, 160, 'まぶたの ちいさな つぶ', 'tx-s')}${cap('ガレノス（2せいき）')}`,
  };
  F['trs-hi-descartes'] = {
    alt: 'デカルトは、しんぞうの ねつで できた ゆげが めで あめの ように なると かんがえた',
    svg: `${heart(80, 130, 1.6)}${[0, 1, 2].map(i => `<path d="M${70 + i * 12} 100q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:#b9c2c5;stroke-width:3"/>`).join('')}<path d="M90 50Q140 30 190 60" style="fill:none;stroke:#b9c2c5;stroke-width:3;stroke-dasharray:4 5"/>${eye(240, 80, 0.9)}${tdrop(236, 116, 0.8)}${tdrop(250, 134, 0.6)}${cap('デカルト：ゆげが あめに？')}`,
  };
  F['trs-hi-unknown'] = {
    alt: 'どこで つくられるのか、めで たしかめた ひとは まだ いなかった',
    svg: `${eye(160, 96, 1.6)}${T(100, 46, '？', 'tx-b')}${T(220, 46, '？', 'tx-b')}${T(160, 160, 'どこで つくられる？', 'tx-s')}${cap('どこで つくられるのか わからなかった')}`,
  };
  F['trs-hi-steno'] = {
    alt: 'ステノは ヒツジの あたまを しらべて つばの くだを みつけ、1662ねんの ほんに、るいせんが なみだを つくり くだで だすと かいた',
    svg: `${sci(60, 50, 0.9, C.purple)}${eyeMap({})}${T(232, 30, 'るいせん', 'tx-s')}${book(20, 150, 46, 30, C.brown)}${cap('ステノ：るいせんと くだ（1662ねん）')}`,
  };
  F['trs-hi-schirmer'] = {
    alt: 'シルマーは 1903ねん、ほそながい かみを したまぶたに はさみ、5ふんで なんミリ ぬれるかで なみだの りょうを はかった',
    svg: `${eye(120, 80, 1.2)}<path d="M150 94l10 8 2 70" style="fill:none;stroke:#ffffff;stroke-width:10"/><path d="M150 94l10 8 2 70" style="fill:none;stroke:#8c979b;stroke-width:12;opacity:.25"/><path d="M161 104l1 30" style="stroke:${TEAR};stroke-width:10"/>${clock(250, 70, 22, 0, 5)}${T(250, 120, '5ふん', 'tx-s')}${T(210, 150, 'ぬれた ながさ', 'tx-s')}${A('M200 140Q180 130 168 124')}${cap('シルマー：かみで はかる（1903ねん）')}`,
  };
  F['trs-hi-today'] = {
    alt: 'いまも めいしゃさんで、ほそい かみを したまぶたに いれて 5ふん。10ミリより ながく ぬれれば なみだは ふつうに でて いる',
    svg: `<rect x="60" y="40" width="24" height="120" rx="3" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/><rect x="60" y="40" width="24" height="56" style="fill:${TEAR};opacity:.7"/><path d="M90 96H112" style="stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(150, 100, '10ミリ', 'tx-s')}${clock(240, 70, 24, 0, 5)}${T(240, 120, '5ふん', 'tx-s')}${cap('いまも つかう シルマーテスト')}`,
  };
  F['trs-hi-fleming'] = {
    alt: 'フレミングは、かぜの はなみずの まわりで ばいきんが ふえない ことに きづき、なみだにも おなじ ものを みつけた（1922ねん）',
    svg: `${sci(60, 50, 0.9, C.green)}<circle cx="200" cy="96" r="56" style="fill:#f6ecc9;stroke:#8c979b;stroke-width:2"/><circle cx="200" cy="96" r="14" style="fill:${TEARL}"/>${[[160, 70], [244, 74], [168, 130], [236, 126], [200, 52], [204, 142]].map(([x, y]) => germ(x, y, 0.55)).join('')}<circle cx="200" cy="96" r="30" style="fill:none;stroke:${LYSO};stroke-width:2;stroke-dasharray:4 4"/>${cap('フレミング：リゾチーム（1922ねん）')}`,
  };
  F['trs-hi-lemon'] = {
    alt: 'なみだを あつめる ために レモンの かわを めの まえで しぼった。てつだいの ひとには 1かい 3ペンス',
    svg: `<ellipse cx="90" cy="90" rx="40" ry="28" style="fill:${C.yellow}"/>${[0, 1, 2].map(i => dot(140 + i * 10, 80 + i * 6, 3, '#f0e2b0')).join('')}${face(220, 90, 1.5, { eyes: 'closed', mouth: 'sour' })}${tdrop(208, 112, 0.8)}${chip(280, 40, '3ペンス', '#f6ecc9', 26)}${cap('レモンで なみだを あつめた')}`,
  };
  F['trs-hi-people'] = {
    alt: 'なみだの なぞを すこしずつ といた ひとたち',
    svg: `${[['ステノ', 50, C.purple], ['ダーウィン', 120, C.brown], ['シルマー', 190, C.blue], ['フレミング', 260, C.green]].map(([s, x, col]) => `${adult(x, 46, 0.7, { shirt: col })}${T(x, 150, s, 'tx-s')}`).join('')}${cap('なみだの なぞを といた ひとたち')}`,
  };
  F['trs-hi-timeline'] = {
    alt: 'ねんぴょう：1662 ステノ、1872 ダーウィン、1903 シルマー、1922 フレミング、2002 タマネギの こうそ',
    svg: `${tl([['1662', 'るいせん', C.purple], ['1872', 'あかちゃん', C.brown], ['1903', 'かみ', C.blue], ['1922', 'リゾチーム', C.green], ['2002', 'タマネギ', C.orange]], 100)}${cap('なみだの ねんぴょう')}`,
  };
  F['trs-hi-look'] = {
    alt: 'コーヒーの フィルターを ほそながく きって さきを みずに つけ、なんぷんで どこまで しみるか みる。めには いれない',
    svg: `<rect x="60" y="130" width="90" height="34" rx="4" style="fill:${TEARL};stroke:#8c979b;stroke-width:2"/><rect x="96" y="40" width="18" height="110" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/><rect x="96" y="100" width="18" height="50" style="fill:${TEAR};opacity:.7"/>${A('M130 100H160')}${T(206, 104, 'どこまで？', 'tx-s')}${clock(250, 60, 20, 0, 5)}${cap('かみに しみる ながさを みて みよう')}`,
  };

  // ===== ことば =====
  F['tears-words'] = {
    alt: '「なみだ」は まんようしゅうでは「那美多」「奈美太」と かかれた',
    svg: `${big(110, 110, '涙', 72)}${T(230, 80, 'なみた？', 'tx')}${T(230, 112, 'なみだ？', 'tx')}${tdrop(160, 140, 1.2)}${cap('「なみだ」の ことば')}`,
  };
  F['trs-w-manyo'] = {
    alt: 'まんようしゅうでは「那美多」と かいて「なみた」、「奈美太」と かいて「なみだ」と よんだらしい',
    svg: `${big(90, 96, '那美多', 30)}${T(90, 130, 'なみた', 'tx')}${big(230, 96, '奈美太', 30)}${T(230, 130, 'なみだ', 'tx')}${cap('まんようしゅうの かきかた')}`,
  };
  F['trs-w-nanda'] = {
    alt: '720ねんの にほんしょきには「なんだ」と いう かたちも ある',
    svg: `${book(60, 60, 80, 70, C.brown)}${T(100, 150, 'にほんしょき', 'tx-s')}${say(170, 70, 110, 40, 'なんだ')}${cap('「なんだ」とも いった')}`,
  };
  F['trs-w-kanji'] = {
    alt: '「涙」の むかしの じは「淚」。みずの さんずいと、おとを あらわす「戻」。もっと むかしは「涕」と かいた',
    svg: `${big(70, 110, '淚', 58)}${T(140, 104, '＝', 'tx-b')}${big(190, 110, '氵', 48)}${big(250, 110, '戾', 48)}${T(190, 146, 'みず', 'tx-s')}${T(250, 146, 'おと', 'tx-s')}${cap('むかしの じは「淚」')}`,
  };
  F['trs-w-tree'] = {
    alt: 'えいごの ティア、ラテンごの ラクリマ、ギリシャごの ダクリュは、おなじ ねっこ（ダクル）から わかれた',
    svg: `<path d="M160 150V110M160 110L70 76M160 110L160 66M160 110L250 76" style="fill:none;stroke:${C.brown};stroke-width:6;stroke-linecap:round"/>${chip(160, 156, 'ダクル', '#f6ecc9', 24)}${chip(70, 76, 'ティア', TEARL, 30)}${chip(160, 62, 'ラクリマ', TEARL, 30)}${chip(250, 76, 'ダクリュ', TEARL, 30)}${T(70, 36, 'えいご', 'tx-s')}${T(160, 22, 'ラテンご', 'tx-s')}${T(250, 36, 'ギリシャご', 'tx-s')}${T(230, 162, 'ふるい ねっこ', 'tx-s', 'start')}`,
  };
  F['trs-w-lacrimal'] = {
    alt: 'るいせんは えいごで ラクリマル・グランド。ラテンごの ラクリマ（なみだ）から',
    svg: `${eyeMap({})}${T(240, 30, 'ラクリマル', 'tx-s')}${T(70, 40, 'ラクリマ＝なみだ', 'tx-s')}${cap('るいせんの なまえも「なみだ」')}`,
  };
  F['trs-w-wasabi'] = {
    alt: 'すしやでは、わさびの ことを「なみだ」と よぶ ことが ある',
    svg: `<rect x="60" y="100" width="90" height="40" rx="18" style="fill:#ffffff;stroke:#b9c2c5;stroke-width:2"/><rect x="62" y="82" width="86" height="26" rx="10" style="fill:${C.red}"/><ellipse cx="105" cy="104" rx="12" ry="5" style="fill:#8fbf6a"/>${face(230, 96, 1.4, { eyes: 'closed', mouth: 'sour' })}${tdrop(218, 116, 0.8)}${tdrop(242, 116, 0.8)}${T(160, 50, 'わさび＝なみだ', 'tx')}${cap('すしやの ことば')}`,
  };
  F['trs-w-sparrow'] = {
    alt: '「すずめの なみだ」は、ほんの すこし という たとえ',
    svg: `<g transform="translate(140 100)"><ellipse rx="34" ry="26" style="fill:${C.brown}"/><circle cx="28" cy="-18" r="16" style="fill:${C.brown}"/><circle cx="32" cy="-20" r="2.5" class="coal"/><path d="M44 -16l10 3-10 3z" style="fill:${C.yellow}"/></g>${drop(176, 96, 0.35, TEAR)}${T(250, 90, 'ほんの', 'tx')}${T(250, 112, 'すこし', 'tx')}${cap('すずめの なみだ')}`,
  };
  F['trs-w-croc'] = {
    alt: 'うそなきは「そらなみだ」。えいごでは「ワニの なみだ」と いい、1400ねんごろから ある',
    svg: `<path d="M40 110Q60 80 120 84L250 90Q280 92 286 104Q280 114 250 116L120 122Q60 128 40 110Z" style="fill:${C.green}"/><path d="M150 104l8 6 8-6 8 6 8-6 8 6 8-6 8 6" style="fill:none;stroke:#ffffff;stroke-width:2"/><circle cx="110" cy="92" r="4" class="coal"/>${drop(112, 108, 0.7, TEAR)}${T(160, 50, 'ワニの なみだ＝うそなき', 'tx')}${cap('そらなみだ')}`,
  };
  F['trs-w-kokin'] = {
    alt: 'こきんしゅうの ころから、なみだを よむ うたが ふえた',
    svg: `${book(60, 56, 80, 70, C.purple)}${T(100, 150, 'こきんしゅう', 'tx-s')}${tdrop(200, 80, 1.4)}${tdrop(230, 110, 1.1)}${tdrop(260, 84, 1.2)}${cap('なみだの うたが ふえた')}`,
  };
  F['trs-w-look'] = {
    alt: 'じしょで「涙」の じを ひき、みぎがわに「戻」が はいって いるか みる。「涕」とも くらべる',
    svg: `${book(40, 50, 100, 90, C.blue)}${big(90, 110, '涙', 36)}${T(160, 100, 'と', 'tx')}${big(230, 110, '涕', 48)}${cap('じしょで「涙」の じを みて みよう')}`,
  };
  F['trs-w-o4'] = {
    alt: 'ひとみの えいごの ピューピルも、ラテンごの ことばが からだの なまえに なった',
    svg: `${eye(110, 96, 1.4)}${T(110, 150, 'ピューピル', 'tx-s')}${tdrop(230, 90, 2.4)}${T(230, 150, 'ラクリマル', 'tx-s')}${cap('ラテンごが からだの なまえに')}`,
  };
})();
