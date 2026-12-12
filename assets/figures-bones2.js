// ほね（きほん bnb-・おれた ほねが なおる bnf-・れきし bnx-・ことば bnw-）の絵。部品は figures-kit2.js。
// 色の約束：ほね＝クリーム、なかの スポンジ＝うす ちゃ、こつずい＝あか、なんこつ・やわらかい あたらしい ほね＝みずいろ、エックスせん＝あおむらさき。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, ng, ok, chip, bar, flow } = window.AHA_KIT2;
  const BONE = '#f4ead2', EDGE = '#c9b48a', SPONGE = '#e8d3a8', MARROW = '#d98a7e', SOFT = '#bfe0ea', XR = '#3c4470';
  // ながい ほね 1ぽん（よこむき）
  const bone = (x, y, len, w = 14, ang = 0, col = BONE) => `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" style="fill:${col};stroke:${EDGE};stroke-width:1.5"/>
      ${[-1, 1].map(s => `<circle cx="${s * len / 2}" cy="${-w / 2}" r="${w * 0.6}" style="fill:${col};stroke:${EDGE};stroke-width:1.5"/><circle cx="${s * len / 2}" cy="${w / 2}" r="${w * 0.6}" style="fill:${col};stroke:${EDGE};stroke-width:1.5"/>`).join('')}</g>`;
  // かんたんな がいこつ（まえむき）
  const skel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" style="stroke:${EDGE};stroke-width:1.5">
      <ellipse cx="0" cy="-62" rx="18" ry="20" style="fill:${BONE}"/><circle cx="-6" cy="-64" r="4" style="fill:#7a6a50;stroke:none"/><circle cx="6" cy="-64" r="4" style="fill:#7a6a50;stroke:none"/>
      <rect x="-3" y="-42" width="6" height="66" rx="3" style="fill:${BONE}"/>
      ${[0, 1, 2, 3].map(i => `<path d="M-3 ${-34 + i * 9}Q-22 ${-30 + i * 9} -18 ${-22 + i * 9}M3 ${-34 + i * 9}Q22 ${-30 + i * 9} 18 ${-22 + i * 9}" style="fill:none;stroke:${EDGE};stroke-width:4"/>`).join('')}
      <path d="M-22 -40H22" style="stroke:${EDGE};stroke-width:4"/><path d="M-22 -40L-30 0L-34 30M22 -40L30 0L34 30" style="fill:none;stroke:${EDGE};stroke-width:5;stroke-linecap:round"/>
      <path d="M-16 24Q0 34 16 24L12 34H-12Z" style="fill:${BONE}"/><path d="M-10 34L-12 74L-14 108M10 34L12 74L14 108" style="fill:none;stroke:${EDGE};stroke-width:6;stroke-linecap:round"/></g>`;
  // ほねの きりくち（なかが みえる）
  const cut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-26" width="180" height="52" rx="26" style="fill:${BONE};stroke:${EDGE};stroke-width:2"/>
      <rect x="-80" y="-16" width="160" height="32" rx="16" style="fill:${SPONGE}"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${-70 + i * 10.8}" cy="${(i % 3 - 1) * 7}" r="3" style="fill:${BONE}"/>`).join('')}
      <rect x="-40" y="-8" width="80" height="16" rx="8" style="fill:${MARROW}"/></g>`;
  const book = (x, y, w, h, col = '#e8d8b0') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col};stroke:#a89060;stroke-width:1.5"/>`;
  const hand = (x, y, s = 1, ring = true, col = BONE) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 40V0H22V40Z" style="fill:${col}"/>
      ${[-18, -6, 6, 18].map((dx, i) => `<rect x="${dx - 4}" y="${-44 + Math.abs(i - 1.5) * 6}" width="8" height="${44 - Math.abs(i - 1.5) * 6}" rx="4" style="fill:${col}"/>`).join('')}
      <rect x="22" y="-10" width="8" height="30" rx="4" transform="rotate(-35 26 20)" style="fill:${col}"/>${ring ? `<rect x="2" y="-24" width="12" height="6" rx="2" style="fill:#333"/>` : ''}</g>`;

  // ---------- きほん ----------
  F['bones-basics'] = {
    alt: 'からだの なかの ほね。おとなは ふつう 206こ。からだを ささえ、だいじな ところを まもり、うごかす',
    svg: `${skel(100, 84, 0.95)}${T(240, 60, '206こ', 'tx-b')}${T(240, 96, 'ささえる', 'tx-s')}${T(240, 118, 'まもる', 'tx-s')}${T(240, 140, 'うごかす', 'tx-s')}${T(240, 162, 'ちを つくる', 'tx-s')}`,
  };
  F['bnb-protect'] = {
    alt: 'あたまの ほねは のうを、むねの ほねは しんぞうと はいを まもって いる',
    svg: `${skel(90, 84, 0.95)}<ellipse cx="90" cy="25" rx="13" ry="12" style="fill:#e3aab2;opacity:.75"/><circle cx="90" cy="66" r="10" style="fill:${C.red};opacity:.6"/>
      ${T(230, 40, 'のう ← あたまの ほね', 'tx-s')}${L('M160 36L108 28')}${T(230, 90, 'しんぞう・はい', 'tx-s')}${T(230, 110, '← むねの ほね', 'tx-s')}${L('M160 94L108 72')}`,
  };
  F['bnb-move'] = {
    alt: 'ほねに きんにくが ついて いて、きんにくが ちぢむと ほねが ひっぱられて うでが まがる',
    svg: `${bone(110, 120, 120, 14, 0)}${bone(214, 84, 100, 12, -40)}<path d="M80 108Q140 70 200 84" style="fill:${C.red};opacity:.55;stroke:${C.red};stroke-width:14;stroke-linecap:round"/>
      ${A('M150 50Q190 40 214 60')}${T(140, 166, 'きんにくが ちぢむと', 'tx-s')}${T(140, 186, 'ほねが うごく', 'tx-s')}`,
  };
  F['bnb-inside'] = {
    alt: 'ほねの なか。そとがわは かたく、なかは スポンジの ように すきまが あり、まんなかに こつずいが ある',
    svg: `${cut(160, 90, 1.3)}${T(70, 30, 'かたい そとがわ', 'tx-s')}${L('M70 36L80 60')}${T(250, 30, 'スポンジの よう', 'tx-s')}${L('M250 36L230 76')}${T(160, 170, 'まんなか：こつずい', 'tx-s')}${L('M160 156V100')}`,
  };
  F['bnb-marrow'] = {
    alt: 'ほねの なかの こつずいで、あかい ちの つぶ、しろい ちの つぶ、ちを かためる つぶが つくられる',
    svg: `<rect x="30" y="60" width="110" height="70" rx="20" style="fill:${MARROW}"/>${T(85, 100, 'こつずい', 'tx-s')}${A('M146 95H186')}
      <circle cx="220" cy="60" r="14" style="fill:${C.red}"/><circle cx="220" cy="100" r="14" style="fill:#f5f1ea;stroke:${C.gray}"/><circle cx="220" cy="138" r="7" style="fill:${C.yellow}"/>
      ${T(244, 64, 'あか', 'tx-s', 'start')}${T(244, 104, 'しろ', 'tx-s', 'start')}${T(244, 142, 'かためる', 'tx-s', 'start')}`,
  };
  F['bnb-calcium'] = {
    alt: 'からだの なかの カルシウムの ほとんどは ほねに ある',
    svg: `${skel(90, 84, 0.95)}<rect x="190" y="40" width="40" height="120" rx="6" style="fill:${C.grayL}"/><rect x="190" y="41" width="40" height="118" rx="6" style="fill:${BONE};stroke:${EDGE}"/>
      ${T(270, 90, 'カルシウム', 'tx-s')}${T(270, 112, 'ほとんど', 'tx-b')}${T(270, 134, 'ほねに', 'tx-s')}`,
  };
  F['bnb-size'] = {
    alt: 'いちばん おおきい ほねは ふとももの ほねで やく 46センチ。いちばん ちいさい ほねは みみの なかで やく 3.5ミリ',
    svg: `${bone(140, 70, 230, 18)}${T(140, 110, 'ふともも：やく 46センチ', 'tx-s')}
      <path d="M150 140l8 0l4 10h-16z" style="fill:${BONE};stroke:${EDGE}"/>${T(150, 180, 'みみの なか：やく 3.5ミリ', 'tx-s')}`,
  };
  F['bnb-renew'] = {
    alt: 'ほねは いきて いて、ふるい ところが すこしずつ あたらしく なる。ぜんしんの ほねは やく 10ねんで いれかわる',
    svg: `${bone(70, 90, 90, 16, 0, '#e0d4b8')}${A('M124 90H190')}${bone(250, 90, 90, 16)}${T(70, 136, 'ふるい', 'tx-s')}${T(250, 136, 'あたらしい', 'tx-s')}${T(160, 70, 'やく 10ねん', 'tx-s')}`,
  };
  F['bnb-jump'] = {
    alt: 'はしる、とぶ、なわとびなど、からだの おもさが かかる うんどうは ほねに よい。ぎゅうにゅうや さかな、やさいも',
    svg: `${kid(80, 70, 1.2, { arms: 'up' })}<path d="M40 176Q80 100 120 176" style="fill:none;stroke:${C.brown};stroke-width:2"/>
      <rect x="200" y="60" width="26" height="44" rx="4" style="fill:#f5f1ea;stroke:${C.gray}"/><path d="M240 90q20 -14 40 0q-20 14 -40 0z" style="fill:${C.blue}"/><path d="M220 140q20 -24 40 0z" style="fill:${C.green}"/>`,
  };
  F['bnb-look'] = {
    alt: 'みてみよう。てくびや ひざを そっと さわって、かたい ほねを さがす',
    svg: `${hand(110, 110, 1.4, false, C.skin)}<circle cx="110" cy="170" r="10" style="fill:none;stroke:${C.red};stroke-width:3"/>${T(230, 90, 'かたい ところ', 'tx-s')}${T(230, 112, 'どこかな？', 'tx-s')}`,
  };

  // ---------- おれた ほねが なおる ----------
  F['bones-heal'] = {
    alt: 'おれた ほねが なおる じゅんばん。そうじ、やわらかい あたらしい ほね、かたく なって もとの かたちへ',
    svg: `${flow(['そうじ', 'あたらしい ほね', 'かたく'], 90, 56, 104, 42, ['#f0d0c8', SOFT, BONE])}${sub('すうしゅうかん 〜 すうかげつ', 170)}`,
  };
  F['bnf-break'] = {
    alt: 'ほねが おれると、まわりの ちの くだも きずついて ちが もれる',
    svg: `${bone(100, 100, 120, 16, 0)}${bone(232, 104, 120, 16, 6)}<path d="M156 82l10 18l-10 18" style="fill:none;stroke:${C.red};stroke-width:3"/>
      <ellipse cx="166" cy="100" rx="22" ry="16" style="fill:${C.red};opacity:.35"/>${T(166, 160, 'おれた ところ', 'tx-s')}`,
  };
  F['bnf-clean'] = {
    alt: 'まず、からだを まもる さいぼうが、もれた ちや こわれた ところを かたづける',
    svg: `${bone(100, 100, 120, 16, 0)}${bone(232, 100, 120, 16)}<ellipse cx="166" cy="100" rx="22" ry="16" style="fill:${C.red};opacity:.3"/>
      ${[[150, 70], [182, 74], [166, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:#f5f1ea;stroke:${C.gray}"/>`).join('')}${sub('かたづける')}`,
  };
  F['bnf-callus'] = {
    alt: 'つぎに、おれた ところを つつむ ように、あたらしい ほねが できる。はじめは カルシウムが なく やわらかい',
    svg: `${bone(100, 100, 120, 16, 0)}${bone(232, 100, 120, 16)}<ellipse cx="166" cy="100" rx="34" ry="22" style="fill:${SOFT}"/>${T(166, 150, 'あたらしい ほね', 'tx-s')}${sub('はじめは やわらかい')}`,
  };
  F['bnf-hard'] = {
    alt: 'あたらしい ほねに カルシウムが ついて かたく なり、なんかげつも かけて もとの かたちに もどる',
    svg: `${bone(160, 100, 250, 16)}<ellipse cx="166" cy="100" rx="22" ry="14" style="fill:${BONE};stroke:${EDGE}"/>${T(166, 150, 'カルシウムで かたく', 'tx-s')}${sub('なんかげつも かけて もとの かたちへ')}`,
  };
  F['bnf-cast'] = {
    alt: 'ギプスで うごかない ように とめると、まわりが それ いじょう きずつかず、いたみが へり、なおりが はやく なる',
    svg: `<rect x="40" y="70" width="240" height="50" rx="25" style="fill:${C.skin}"/><rect x="100" y="62" width="120" height="66" rx="16" style="fill:#f5f1ea;stroke:${C.gray};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${112 + i * 28} 64V126" style="stroke:#ddd"/>`).join('')}${T(160, 150, 'ギプスで とめる', 'tx-s')}${sub('うごかさないと なおりが はやい')}`,
  };
  F['bnf-kids'] = {
    alt: 'こどもの ほねは おとなより ずっと はやく なおり、もとに ちかい かたちに もどりやすい',
    svg: `${kid(90, 60, 1.2)}${adult(230, 50, 0.95)}${bar(50, 162, 80, 10, C.green)}${bar(180, 162, 120, 10, C.gray)}${T(90, 190, 'はやい', 'tx-s')}${T(240, 190, 'ゆっくり', 'tx-s')}`,
  };
  F['bnf-look'] = {
    alt: 'みてみよう。かぞくに ギプスを した ことが あるか、なんしゅうかんで とれたか きいて みる',
    svg: `${adult(90, 40, 0.95)}${kid(220, 70, 1.1)}<rect x="60" y="90" width="22" height="34" rx="8" style="fill:#f5f1ea;stroke:${C.gray}"/>${T(220, 40, 'なんしゅうかん？', 'tx-s')}`,
  };

  // ---------- れきし（ほねを みる） ----------
  F['bones-history'] = {
    alt: 'ほねを みる れきし。1774ねん かいたいしんしょ、1895ねん エックスせん、1896ねん にほんで さいしょの エックスせん しゃしん',
    svg: `<path d="M20 120H300" class="ln"/>${[[60, '1774'], [160, '1895'], [260, '1896']].map(([x, y]) => `<circle cx="${x}" cy="120" r="6" class="coal"/>${T(x, 150, y + 'ねん', 'tx-s')}`).join('')}
      ${book(40, 60, 40, 46)}${T(60, 88, 'ほん', 'tx-s')}${hand(160, 84, 0.7)}<rect x="232" y="64" width="56" height="44" rx="3" style="fill:#c9a878"/><circle cx="260" cy="86" r="9" style="fill:#ddd;stroke:#999"/>`,
  };
  F['bnx-1774'] = {
    alt: '1774ねん、すぎたげんぱくたちが オランダの からだの ほんを にほんごに なおした「かいたいしんしょ」が でた。ほねの えも ある',
    svg: `${book(40, 40, 110, 140)}${skel(95, 104, 0.7)}${book(180, 40, 110, 140, '#f0e6d0')}${T(235, 80, 'かいたい', 'tx-s')}${T(235, 104, 'しんしょ', 'tx-s')}${T(235, 150, '1774ねん', 'tx-b')}`,
  };
  F['bnx-1771'] = {
    alt: '1771ねん、からだの なかを じっさいに みて、オランダの ほんの えが ただしい ことに おどろいた',
    svg: `${book(40, 50, 90, 110)}${skel(85, 108, 0.6)}${T(160, 110, '＝', 'tx-b')}${adult(230, 50, 0.95)}${T(230, 186, 'ほんと おなじ！', 'tx-s')}`,
  };
  F['bnx-glow'] = {
    alt: '1895ねん 11がつ、レントゲンさんが くろい かみで つつんだ かんに でんきを ながすと、はなれた スクリーンが ひかった',
    svg: `<rect x="30" y="80" width="90" height="40" rx="20" style="fill:#333"/>${T(75, 146, 'くろい かみ', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${130 + i * 26} 100h16" style="stroke:${XR};stroke-width:3;stroke-dasharray:4 4"/>`).join('')}
      <rect x="220" y="50" width="60" height="100" rx="4" style="fill:#d8f0a0;stroke:#9ab060;stroke-width:2"/>${T(250, 176, 'ひかった！', 'tx-s')}`,
  };
  F['bnx-hand'] = {
    alt: 'さいしょの エックスせん しゃしんは、おくさんの アンナ・ベルタさんの て。ほねと ゆびわが うつった',
    svg: `<rect x="90" y="20" width="140" height="160" rx="6" style="fill:${XR}"/>${hand(160, 110, 1.4, true, '#e8ecf4')}${T(270, 60, 'ゆびわ', 'tx-s')}${L('M250 60L184 74')}`,
  };
  F['bnx-x'] = {
    alt: 'なんだか わからない ものを あらわす「エックス」から、エックスせんと よんだ',
    svg: `${T(110, 120, 'X', 'tx-b').replace('class="tx-b"', 'class="tx-b" style="font-size:90px"')}${T(230, 90, 'わからない', 'tx-s')}${T(230, 114, 'もの', 'tx-s')}${T(230, 150, '＝ エックス', 'tx')}`,
  };
  F['bnx-doctor'] = {
    alt: 'すうしゅうかんで、おいしゃさんは エックスせんで おれた ほねを しらべるように なった',
    svg: `<rect x="40" y="40" width="120" height="120" rx="6" style="fill:${XR}"/>${bone(100, 100, 90, 12, 0, '#e8ecf4')}<path d="M100 88l6 12l-6 12" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${adult(240, 50, 0.95)}${T(240, 186, 'おいしゃさん', 'tx-s')}`,
  };
  F['bnx-gift'] = {
    alt: 'レントゲンさんは とっきょを とらず、せかいの みんなが つかえる ように した。1901ねん、さいしょの ノーベルぶつりがくしょう',
    svg: `<circle cx="100" cy="100" r="60" style="fill:${C.waterL}"/><path d="M60 80h80M50 100h100M60 120h80" style="stroke:${C.green};stroke-width:6;stroke-linecap:round"/>${T(100, 186, 'せかいの みんなに', 'tx-s')}
      <circle cx="240" cy="90" r="30" style="fill:${C.yellow}"/>${T(240, 96, '1901', 'tx-s')}${T(240, 150, 'ノーベルしょう', 'tx-s')}`,
  };
  F['bnx-1896'] = {
    alt: '1896ねん 10がつ、きょうとで にほん さいしょの エックスせん しゃしん。きの はこに いれた 1えん ぎんかが うつった',
    svg: `<rect x="50" y="60" width="110" height="80" rx="4" style="fill:#c9a878;stroke:#8a6a4a;stroke-width:2"/><circle cx="105" cy="100" r="18" style="fill:#ddd;stroke:#999;stroke-width:2"/>${T(105, 106, '1えん', 'tx-s')}
      ${A('M170 100H200')}<rect x="210" y="50" width="90" height="100" rx="4" style="fill:${XR}"/><circle cx="255" cy="100" r="18" style="fill:#e8ecf4;opacity:.5"/>${T(160, 186, '1896ねん きょうと', 'tx-s')}`,
  };
  F['bnx-look'] = {
    alt: 'みてみよう。びょういんや はいしゃさんで とった エックスせんの しゃしんが あれば、ほねや はが しろく うつって いるのを みせて もらう',
    svg: `<rect x="60" y="30" width="200" height="130" rx="6" style="fill:${XR}"/>${hand(160, 104, 1.3, false, '#e8ecf4')}${sub('ほねは しろく うつる', 186)}`,
  };

  // ---------- ことば ----------
  F['bones-words'] = {
    alt: 'かんじの「骨」は、うえが ほね、したの「月」は にくを あらわす',
    svg: `<text class="tx-b" x="90" y="130" text-anchor="middle" style="font-size:90px">骨</text>${T(230, 80, 'うえ ＝ ほね', 'tx')}${T(230, 130, 'した ＝ にく', 'tx')}`,
  };
  F['bnw-tai'] = {
    alt: '「からだ」の むかしの かんじ「體」には「骨」が はいって いる',
    svg: `<text class="tx-b" x="80" y="120" text-anchor="middle" style="font-size:70px">體</text>${A('M140 100H180')}<text class="tx-b" x="240" y="120" text-anchor="middle" style="font-size:70px">体</text>
      ${T(80, 170, 'むかし', 'tx-s')}${T(240, 170, 'いま', 'tx-s')}`,
  };
  F['bnw-oreru'] = {
    alt: '「ほねが おれる」は、たいへんで くろうする ことも いう',
    svg: `${kid(90, 60, 1.2, { mouth: 'flat' })}<rect x="140" y="110" width="40" height="40" rx="4" style="fill:${C.brown}"/><rect x="146" y="70" width="40" height="40" rx="4" style="fill:${C.brown}"/>
      ${T(250, 80, 'ほねが おれる', 'tx-s')}${T(250, 110, '＝ たいへん', 'tx-b')}`,
  };
  F['bnw-bone'] = {
    alt: 'えいごの ボーンは、ふるい えいごの バーンから',
    svg: `${['バーン', 'ボーン'].map((s, i) => `<rect x="${40 + i * 130}" y="60" width="100" height="40" rx="8" class="${i ? 'yellow' : 'pale'}"/>${T(90 + i * 130, 86, s, 'tx-s')}`).join('')}${A('M144 80H166')}
      ${T(90, 124, 'ふるい えいご', 'tx-s')}${T(220, 124, 'いま', 'tx-s')}${bone(160, 168, 100, 10)}`,
  };
  F['bnw-bein'] = {
    alt: 'ドイツごの「バイン」は、もとは おなじ ことばなのに、いまは「あし」の いみ',
    svg: `${bone(90, 80, 110, 14)}${T(90, 130, 'えいご：ほね', 'tx-s')}<path d="M220 40V150h30" style="fill:none;stroke:${C.skin};stroke-width:18;stroke-linecap:round"/>${T(240, 186, 'ドイツご：あし', 'tx-s')}`,
  };
  F['bnw-soup'] = {
    alt: 'えいごには、スープの さかなの ほねから できた と いわれる いいかたも ある',
    svg: `<path d="M60 100h160q0 60 -80 60t-80 -60z" style="fill:#f0e2b0;stroke:${C.brown};stroke-width:2"/><path d="M100 120h60M110 110v20M125 112v16M140 112v16" style="stroke:#fff;stroke-width:3"/>
      ${T(260, 110, 'さかなの', 'tx-s')}${T(260, 132, 'ほね', 'tx-s')}`,
  };
  F['bnw-look'] = {
    alt: 'みてみよう。「ほね」や「骨」の つく ことばを あつめる',
    svg: `${['ほねぐみ', 'ほねおり', 'こっせつ', 'せぼね'].map((s, i) => chip(55 + i * 70, 90, s, i % 2 ? C.pale : C.grayL, 32)).join('')}${sub('ほかにも あるかな？', 170)}`,
  };
  // ---------- みがき（ほね） ----------
  F['bnf-mesh'] = {
    alt: 'おれた ところに ちが たまって かたまり、その なかに ほそい いとの あみが できる。そこから ほねづくりが はじまる',
    svg: `<rect x="30" y="80" width="110" height="34" rx="12" style="fill:${BONE};stroke:${EDGE};stroke-width:2"/><rect x="180" y="80" width="110" height="34" rx="12" style="fill:${BONE};stroke:${EDGE};stroke-width:2"/><ellipse cx="160" cy="97" rx="42" ry="36" style="fill:${MARROW};opacity:.55"/>${Array.from({ length: 5 }, (_, i) => `<path d="M${128 + i * 16} 70L${136 + i * 16} 124M${124} ${76 + i * 11}H${196}" style="stroke:#fff;stroke-width:1.2"/>`).join('')}${T(160, 160, 'ちの かたまりと いとの あみ', 'tx-s')}${sub('ここから ほねが できはじめる', 190)}`,
  };
  F['bnf-greenstick'] = {
    alt: 'こどもの ほねは やわらかいので、わかい えだの ように まがって ひびが はいる「わかぎこっせつ」が おおい',
    svg: `<path d="M40 110Q80 108 100 90" style="fill:none;stroke:#7a9a50;stroke-width:8;stroke-linecap:round"/><path d="M100 90Q118 104 150 100" style="fill:none;stroke:#7a9a50;stroke-width:8;stroke-linecap:round"/>${T(95, 150, 'わかい えだ', 'tx-s')}<path d="M180 110Q220 108 240 90" style="fill:none;stroke:${EDGE};stroke-width:14;stroke-linecap:round"/><path d="M240 90Q258 104 290 100" style="fill:none;stroke:${EDGE};stroke-width:14;stroke-linecap:round"/><path d="M183 110Q220 108 240 92Q258 104 287 100" style="fill:none;stroke:${BONE};stroke-width:10;stroke-linecap:round"/><path d="M236 84l6 8l-4 6" style="fill:none;stroke:#c0392b;stroke-width:2"/>${T(235, 150, 'こどもの ほね', 'tx-s')}${sub('まがって ひびが はいる', 190)}`,
  };
  F['bb-twoway'] = {
    alt: 'ほねの できかたは ふたとおり。あたまの ほねは まくから じかに、てあしの ほねは なんこつの かたから できる',
    svg: `<ellipse cx="80" cy="85" rx="50" ry="42" style="fill:${SOFT};opacity:.7"/><ellipse cx="80" cy="85" rx="34" ry="28" style="fill:${BONE};stroke:${EDGE};stroke-width:1.5"/>${T(80, 150, 'あたま：まくから', 'tx-s')}${bone(195, 85, 40, 18, 0, SOFT)}${A('M226 85H246')}${bone(280, 85, 40, 18)}${T(238, 150, 'てあし：なんこつから', 'tx-s')}${sub('ほねの できかた', 190)}`,
  };
  F['bb-sen2'] = {
    alt: 'まえの だいせんもんは ひしがたで 1さいから 1さいはんごろに とじる。うしろの しょうせんもんは さんかくで 3かげつごろに とじる',
    svg: `<ellipse cx="110" cy="95" rx="66" ry="80" style="fill:${BONE};stroke:${EDGE};stroke-width:1.5"/><path d="M110 15V175" style="stroke:${EDGE};stroke-width:2"/><path d="M110 58L124 72L110 86L96 72Z" style="fill:${SOFT};stroke:${EDGE}"/><path d="M110 150L100 164H120Z" style="fill:${SOFT};stroke:${EDGE}"/>${T(110, 40, 'まえ', 'tx-s')}${L('M128 72L190 62')}${T(250, 56, 'だいせんもん', 'tx-s')}${T(250, 78, '1さい〜1さいはん', 'tx-s')}${L('M122 158L190 140')}${T(250, 134, 'しょうせんもん', 'tx-s')}${T(250, 156, '3かげつ', 'tx-s')}`,
  };
  F['bnf-teeth'] = {
    alt: 'ほねは いきた さいぼうが つくりなおすので なおる。はの エナメルしつは つくる さいぼうが もう いないので なおらない',
    svg: `${bone(80, 90, 90, 18)}${T(80, 140, 'ほね：なおる', 'tx-s')}${ok(80, 50, 12)}<path d="M220 60Q220 40 240 40Q250 50 260 40Q280 40 280 60L272 130Q268 140 262 130L252 90L246 130Q240 140 236 130Z" style="fill:#fff;stroke:${EDGE};stroke-width:2"/>${T(250, 160, 'は：なおらない', 'tx-s')}${ng(290, 50, 12)}${sub('つくる さいぼうが いるか', 192)}`,
  };
  F['bnx-steps'] = {
    alt: 'ほねの みかたは、ほんの え から かいぼう、そして エックスせんしゃしんへ かわって きた',
    svg: `${chip(60, 90, 'ほんの え', '#e8d8b0', 36)}${A('M100 90H122')}${chip(160, 90, 'かいぼう', BONE, 36)}${A('M200 90H222')}${chip(262, 90, 'エックスせん', SOFT, 40)}${T(160, 150, '1774ねん', 'tx-s')}${T(262, 150, '1895ねん', 'tx-s')}${sub('ほねの みかたが かわった', 190)}`,
  };
})();
