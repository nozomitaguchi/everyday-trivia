// ポスト（きほん psb-・れきし psh-・きって pss-・ことば psw-）の絵。部品は figures-kit2.js。
// 色の約束：いまの ポスト＝あか、むかしの ポスト＝くろ・き、きって＝クリーム、おかね＝きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, clock, chip, flow, ng } = window.AHA_KIT2;
  const RED = '#c9463e', REDD = '#9e3530', WOOD = '#b0835a', BLACK = '#3a3a3a', PAPER = '#fffaf0';
  // まるい ポスト
  const round = (x, y, s = 1, col = RED) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-70" width="52" height="96" rx="6" style="fill:${col}"/><ellipse cx="0" cy="-70" rx="30" ry="12" style="fill:${col === RED ? REDD : '#222'}"/>
      <rect x="-16" y="-50" width="32" height="5" rx="2" style="fill:#222"/><rect x="-20" y="26" width="40" height="14" style="fill:#555"/></g>`;
  // しかくい ポスト（いまの）
  const square = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-70" width="68" height="96" rx="6" style="fill:${RED}"/><rect x="-28" y="-60" width="24" height="5" rx="2" style="fill:#222"/><rect x="4" y="-60" width="24" height="5" rx="2" style="fill:#222"/>
      <rect x="-24" y="-36" width="48" height="22" rx="2" style="fill:#fff"/><rect x="-8" y="26" width="16" height="14" style="fill:#555"/></g>`;
  const letter = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-17" width="52" height="34" rx="2" style="fill:${PAPER};stroke:#999;stroke-width:1.5"/><path d="M-26 -17L0 4L26 -17" style="fill:none;stroke:#999;stroke-width:1.5"/><rect x="12" y="-13" width="10" height="12" style="fill:${C.pink}"/></g>`;
  const stamp = (x, y, s = 1, col = C.pink, label = '') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-28" width="44" height="56" style="fill:${PAPER}"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${-22 + i * 8.8}" cy="-28" r="2.6" style="fill:#fffdf5"/><circle cx="${-22 + i * 8.8}" cy="28" r="2.6" style="fill:#fffdf5"/>`).join('')}
      <rect x="-16" y="-22" width="32" height="44" style="fill:${col}"/>${label ? T(0, 6, label, 'tx-s') : ''}</g>`;

  // ---------- きほん ----------
  F['post-basics'] = {
    alt: 'まちの あかい ポスト。てがみや はがきを いれると、ゆうびんの ひとが あつめて とどけて くれる',
    svg: `${square(90, 120, 1.2)}${letter(220, 70)}${A('M190 80L130 60')}${T(230, 140, 'いれると あつめて', 'tx-s')}${T(230, 162, 'とどけて くれる', 'tx-s')}`,
  };
  F['psb-name'] = {
    alt: 'ポストの ただしい なまえは「ゆうびん さしだしばこ」',
    svg: `${square(80, 120, 1.1)}${T(220, 90, 'ゆうびん', 'tx-s')}${T(220, 120, 'さしだしばこ', 'tx-b')}`,
  };
  F['psb-red'] = {
    alt: 'ポストが あかいのは、どこに あるか わかりやすく する ため',
    svg: `${[40, 80, 240, 280].map(x => `<rect x="${x - 14}" y="60" width="28" height="90" style="fill:#c9ced4"/>`).join('')}${square(160, 130, 1)}${sub('あかいと みつけやすい', 186)}`,
  };
  F['psb-slots'] = {
    alt: 'いまの ポストには いれぐちが ふたつ ある ものも ある。いれぐちの うえの ことばを よんで いれる',
    svg: `${square(160, 130, 1.5)}${T(60, 40, 'いれぐち 2つ', 'tx-s')}${L('M80 46L130 42')}`,
  };
  F['psb-time'] = {
    alt: 'ポストには、ゆうびんの ひとが あつめに くる じこくが かいて ある',
    svg: `${square(90, 130, 1.3)}${clock(230, 80, 30, 3, 0)}${T(230, 140, 'あつめる じこく', 'tx-s')}`,
  };
  F['psb-office'] = {
    alt: 'ぜんこくに ゆうびんきょくは やく 2まん4せん。あつめた てがみは ゆうびんきょくへ はこばれる',
    svg: `<rect x="160" y="60" width="130" height="90" rx="4" style="fill:#f5f1ea;stroke:${C.gray};stroke-width:2"/><path d="M150 64L225 30L300 64Z" style="fill:${RED}"/>${T(225, 112, '〒', 'tx-b')}
      ${square(60, 140, 0.8)}${A('M100 110H150')}${T(225, 178, 'やく 2まん4せん', 'tx-s')}`,
  };
  F['psb-look'] = {
    alt: 'みてみよう。ちかくの ポストで、あつめる じこくと いれぐちの ことばを よむ',
    svg: `${square(100, 130, 1.3)}${kid(230, 80, 1.1)}${T(230, 186, 'なんじに くる？', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['post-history'] = {
    alt: 'ポストの うつりかわり。きの はこ、くろい はこ、あかい まるい ポスト、いまの しかくい ポスト',
    svg: `<rect x="20" y="70" width="44" height="60" style="fill:${WOOD}"/>${T(42, 160, 'き', 'tx-s')}<rect x="92" y="60" width="40" height="70" style="fill:${BLACK}"/>${T(112, 160, 'くろ', 'tx-s')}
      ${round(190, 110, 0.7)}${T(190, 160, 'まるい', 'tx-s')}${square(270, 110, 0.7)}${T(270, 160, 'いま', 'tx-s')}`,
  };
  F['psh-1871'] = {
    alt: '1871ねん、まえじまひそかさんの かんがえで、にほんの ゆうびんが はじまった',
    svg: `${adult(90, 50, 1)}${letter(220, 90, 1.3)}${T(220, 150, '1871ねん', 'tx-b')}${T(90, 186, 'まえじま ひそか', 'tx-s')}`,
  };
  F['psh-wood'] = {
    alt: 'さいしょの ポストは きの はこ「しょじょう あつめばこ」',
    svg: `<rect x="110" y="60" width="100" height="90" style="fill:${WOOD};stroke:#7a5a3a;stroke-width:2"/><rect x="130" y="80" width="60" height="6" style="fill:#3a2a1a"/><path d="M110 60L160 40L210 60Z" style="fill:#8a6a4a"/>${sub('しょじょう あつめばこ', 186)}`,
  };
  F['psh-black'] = {
    alt: 'くろい はしらの ような ポストも できた。トイレと まちがえられた と いう はなしも ある',
    svg: `<rect x="130" y="40" width="60" height="120" style="fill:${BLACK}"/><rect x="144" y="60" width="32" height="5" style="fill:#777"/>${T(250, 90, 'トイレ？', 'tx-s')}${T(160, 186, 'くろい はしらの ポスト', 'tx-s')}`,
  };
  F['psh-round'] = {
    alt: '1901ねんに あかい まるい ポストが ためしに おかれ、1908ねんに かいてんしきの まるい ポストに きまった',
    svg: `${round(100, 120, 1.1)}${round(230, 120, 1.1)}${T(100, 180, '1901ねん ためし', 'tx-s')}${T(230, 180, '1908ねん きまり', 'tx-s')}`,
  };
  F['psh-look'] = {
    alt: 'みてみよう。まちで まるい ポストを みつけたら、しかくい ポストと かたちを くらべる',
    svg: `${round(100, 120, 1.1)}${square(230, 120, 1.1)}${T(165, 186, 'どこが ちがう？', 'tx-s')}`,
  };

  // ---------- きって ----------
  F['post-stamp'] = {
    alt: 'きっては、ゆうびんの おかねを さきに はらった しるし',
    svg: `${letter(100, 100, 2)}${stamp(250, 100, 1.1)}${T(250, 160, 'はらった しるし', 'tx-s')}`,
  };
  F['pss-1840'] = {
    alt: '1840ねん、イギリスで せかい さいしょの きって「ペニー・ブラック」が でた。くろい 1ペニーの きって',
    svg: `${stamp(100, 100, 1.6, BLACK)}<circle cx="100" cy="94" r="12" style="fill:#555"/>${T(230, 80, '1840ねん', 'tx-b')}${T(230, 112, 'ペニー・ブラック', 'tx-s')}`,
  };
  F['pss-prepay'] = {
    alt: 'それまでは、うけとる ひとが おかねを はらう ことも あった。きってで、だす ひとが さきに はらう ように なった',
    svg: `${kid(70, 60, 1)}${letter(160, 70)}${kid(250, 60, 1, { shirt: C.green })}${A('M100 140H220')}<circle cx="80" cy="160" r="10" style="fill:${C.yellow}"/>${T(70, 190, 'だす ひと', 'tx-s')}${T(250, 190, 'うけとる ひと', 'tx-s')}`,
  };
  F['pss-scissors'] = {
    alt: 'さいしょの きっては きりとり せんの あなが なく、はさみで ひとつずつ きって つかった',
    svg: `${[0, 1, 2].map(i => `<rect x="${60 + i * 50}" y="60" width="44" height="56" style="fill:${BLACK}"/>`).join('')}<path d="M230 90l40 -20M230 90l40 20" style="stroke:${C.gray};stroke-width:4"/><circle cx="278" cy="66" r="8" style="fill:none;stroke:${C.gray};stroke-width:3"/><circle cx="278" cy="114" r="8" style="fill:none;stroke:${C.gray};stroke-width:3"/>${sub('はさみで きった', 170)}`,
  };
  F['pss-ryumon'] = {
    alt: '1871ねん、にほん さいしょの きって「りゅうもん きって」が でた。りゅうの もようで 4しゅるい',
    svg: `${['48', '100', '200', '500'].map((v, i) => `${stamp(50 + i * 74, 90, 1, ['#c9ced4', '#b8d0a8', '#e3aab2', '#a8c4dc'][i])}${T(50 + i * 74, 96, v, 'tx-s')}`).join('')}${T(160, 150, 'もん', 'tx-s')}${sub('1871ねん りゅうもん きって', 186)}`,
  };
  F['pss-look'] = {
    alt: 'みてみよう。とどいた てがみの きっての まわりの ぎざぎざと、けしいんを みる',
    svg: `${letter(110, 100, 2.4)}<circle cx="150" cy="78" r="18" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:3 3"/>${T(260, 100, 'ぎざぎざ？', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['post-words'] = {
    alt: 'えいごの ポストは「ゆうびん」の こと。にほんでは ゆうびんを いれる はこを ポストと よぶ',
    svg: `${letter(80, 90, 1.6)}${T(80, 160, 'えいご：ゆうびん', 'tx-s')}${square(240, 120, 1)}${T(240, 180, 'にほん：はこ', 'tx-s')}`,
  };
  F['psw-relay'] = {
    alt: 'ポストの もとは、とちゅうに おいた うまと のりてを のりついで てがみを はこぶ しくみ',
    svg: `${[60, 160, 260].map(x => `<rect x="${x - 26}" y="70" width="52" height="40" rx="4" style="fill:${C.pale}"/><path d="M${x - 14} 110v-20h28v20" style="fill:${C.brown}"/>`).join('')}${A('M90 140H130')}${A('M190 140H230')}${sub('のりついで はこぶ', 180)}`,
  };
  F['psw-place'] = {
    alt: 'ポストの もっと もとの ことばは「おかれた ところ」',
    svg: `${[60, 160, 260].map(x => `<circle cx="${x}" cy="100" r="10" class="coal"/>`).join('')}<path d="M40 100H280" class="ln"/>${sub('おかれた ところ', 160)}`,
  };
  F['psw-mark'] = {
    alt: '1887ねん、ゆうびんの しるしは はじめ「T」と きめられたが、すぐに「〒」に なおされた',
    svg: `<text class="tx-b" x="90" y="130" text-anchor="middle" style="font-size:80px">T</text>${A('M140 100H180')}<text class="tx-b" x="240" y="130" text-anchor="middle" style="font-size:80px;fill:${RED}">〒</text>${sub('1887ねん', 186)}`,
  };
  F['psw-teishin'] = {
    alt: '「〒」は「ていしんしょう」の「テ」から と いう せつが ある。「T」は がいこくで「りょうきん ぶそく」の しるしだった',
    svg: `${T(90, 80, 'テ', 'tx-b')}${T(90, 116, 'ていしんしょう', 'tx-s')}${T(230, 80, 'T', 'tx-b')}${T(230, 116, 'りょうきん ぶそく', 'tx-s')}${ng(230, 150, 10)}`,
  };
  F['psw-look'] = {
    alt: 'みてみよう。まちや いえで「〒」の しるしを さがす',
    svg: `${T(160, 110, '〒', 'tx-b').replace('class="tx-b"', `class="tx-b" style="font-size:70px;fill:${RED}"`)}${sub('どこに ある？', 180)}`,
  };
  // ---------- みがき ----------
  F['pss-68m'] = {
    alt: 'ペニー・ブラックは 1840ねん 5がつ 6にちから つかえた。6800まんまい いじょう いんさつされた',
    svg: `${stamp(80, 95, 1.7, '#2b2b2b')}${T(80, 100, '1', 'tx-b').replace('class="tx-b"', 'class="tx-b" style="fill:#fff"')}${T(220, 70, '1840ねん 5がつ', 'tx-s')}${T(220, 110, '6800まんまい', 'tx-b')}${T(220, 140, 'いじょう', 'tx-s')}${sub('せかいで さいしょの きって', 186)}`,
  };
  F['pss-redbrown'] = {
    alt: 'くろい きっては けしいんが きえやすかった ので、1ねん たたずに あかちゃいろに かわった',
    svg: `${stamp(80, 90, 1.5, '#2b2b2b')}${A('M130 90L190 90')}${stamp(240, 90, 1.5, '#9a4a2e')}${T(80, 160, 'くろ', 'tx-s')}${T(240, 160, 'あかちゃいろ', 'tx-s')}${sub('けしいんが みえやすい いろへ', 190)}`,
  };
  F['psh-maejima'] = {
    alt: 'まえじま ひそかは イギリスで ゆうびんを みて、「ゆうびん」「きって」と いう ことばを つくった',
    svg: `${adult(70, 110)}${T(70, 30, 'まえじま ひそか', 'tx-s')}${chip(220, 70, 'ゆうびん', C.pink, 36)}${chip(220, 135, 'きって', '#f3e6c8', 30)}${T(220, 186, 'ことばを つくった', 'tx-s')}`,
  };
  F['psh-168'] = {
    alt: 'ポストの ただしい なまえは ゆうびん さしだしばこ。1997ねんに やく 16まん8せんこ あった',
    svg: `${[60, 110, 160, 210, 260].map(x => square(x, 110, 0.55)).join('')}${T(160, 160, 'やく 16まん8せんこ', 'tx-b')}${sub('1997ねん の ポストの かず', 190)}`,
  };
  // ---------- あげ（れきし） ----------
  const runner = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-40" r="10" style="fill:#f1d9c0"/><path d="M0 -30L-4 0L-18 24M-4 0L12 22M-2 -24L-20 -14M-2 -24L16 -30" style="fill:none;stroke:#555;stroke-width:5;stroke-linecap:round"/><path d="M16 -30V-50" style="stroke:#8a7a60;stroke-width:3"/><rect x="8" y="-60" width="16" height="12" style="fill:${PAPER};stroke:#999"/></g>`;
  F['psh-hikyaku'] = {
    alt: 'えどじだいは ひきゃくが はしって てがみを はこんだ。えどから おおさかまで 4〜5にち',
    svg: `${runner(50, 120)}${A('M85 110H125')}${runner(160, 120)}${T(260, 80, 'えど→おおさか', 'tx-s')}${T(260, 115, '4〜5にち', 'tx-b')}${sub('ひとから ひとへ うけわたす', 186)}`,
  };
  F['psh-machi'] = {
    alt: 'まちの ひとの てがみは、まちびきゃくの みせが みせごと・みちごとに ばらばらに はこんだ',
    svg: `${[60, 160, 260].map((x, i) => `<rect x="${x - 36}" y="60" width="72" height="60" style="fill:${['#e8d8b0', '#d9e4c8', '#e6d0dc'][i]};stroke:#8a7a60"/><path d="M${x - 44} 64L${x} 36L${x + 44} 64Z" style="fill:#8a7a60"/>${T(x, 96, ['じょう', 'さんど', 'ほか'][i], 'tx-s')}`).join('')}${sub('みせごとに ばらばら', 160)}`,
  };
  F['psh-change'] = {
    alt: '1871ねんに くにの ゆうびんが はじまり、ひきゃくは なくなった。にもつの ひきゃくは うんそうがいしゃに かわった',
    svg: `${runner(60, 110, 0.9)}${A('M100 100H150')}${round(210, 120, 0.8)}${T(210, 186, 'ゆうびん', 'tx-s')}${T(60, 186, 'ひきゃく', 'tx-s')}${T(285, 80, '1871', 'tx-b')}`,
  };
  F['psh-redsame'] = {
    alt: 'すぐ みつけて ほしい ものを あかく する みかたは、しょうぼうしゃにも つかえる',
    svg: `${square(80, 120, 0.9)}<rect x="170" y="80" width="120" height="56" rx="6" style="fill:${RED}"/><circle cx="195" cy="140" r="12" style="fill:#333"/><circle cx="265" cy="140" r="12" style="fill:#333"/><rect x="250" y="88" width="30" height="20" style="fill:#cde2e8"/>${T(160, 186, 'どちらも めだつ あか', 'tx-s')}`,
  };
})();
