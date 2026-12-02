// は（4）: むしばと はの れきし（trivia/teeth-history.md）。はの むしの じゅもん → むしが たのむ → ウナギの かたち → は＋むし の じ
// → レーウェンフック → フォシャール → ハンター → ミラー → さん → ステファン → ハムスター → いま → ひとびと → きの いれば → いればし
// → むしばよぼうデー → 8020 → ねんぴょう → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const H = window.AHA_TEETH2 || {};
  const none = () => '';
  const T = H.T || ((x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`);
  const A = H.A || (d => `<path class="arw" d="${d}"/>`);
  const L = H.L || ((d, cls = 'ln thin') => `<path class="${cls}" d="${d}"/>`);
  const C = H.C || { enamel: '#fffdf8', dentin: '#f0dca0', paper: '#faf6ec', gum: '#e3aab2', skin: '#f3c9b5', acid: '#6a98bd', cell: '#8f83bf' };
  const K = H.K || '#2a2924';
  const STK = H.STK || `stroke:${K};stroke-width:1.6;stroke-linejoin:round`;
  const bg = H.bg || none, ng = H.ng || none, eye = H.eye || none;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const CLAY = '#d9b98e', WOOD = '#c99a5b';

  const worm = (x, y, s = 1, tear = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 6Q-14 -8-6 4Q2 14 10 0Q16 -10 22 -2" style="fill:none;stroke:#b0835a;stroke-width:9;stroke-linecap:round"/><path d="M-22 6Q-14 -8-6 4Q2 14 10 0Q16 -10 22 -2" style="fill:none;stroke:#e3c08f;stroke-width:5;stroke-linecap:round"/><circle cx="21" cy="-4" r="1.6" class="coal"/>${tear ? '<path d="M24 0q2 5 0 7q-2-2 0-7Z" style="fill:#6a98bd"/>' : ''}</g>`;
  const tooth = (x, y, s = 1, fill = C.enamel) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -18Q-24 -38-12 -38Q0 -32 12 -38Q24 -38 24 -18L18 4L14 30Q10 36 6 30L2 8H-2L-6 30Q-10 36-14 30L-18 4Z" style="fill:${fill};${STK}" vector-effect="non-scaling-stroke"/></g>`;
  const bact = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="5" style="fill:${C.cell};stroke:${K};stroke-width:1"/><circle cx="-3" cy="-1" r="1.2" class="coal"/><circle cx="3" cy="-1" r="1.2" class="coal"/></g>`;
  const drop = (x, y) => `<path transform="translate(${x} ${y})" d="M0 -8Q6 0 6 4A6 6 0 0 1 -6 4Q-6 0 0 -8Z" style="fill:${C.acid};stroke:${K};stroke-width:1"/>`;
  const person = (x, y, col = '#6a98bd', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="11" style="fill:${C.skin};${STK}"/><path d="M-14 -20h28l4 34h-36Z" style="fill:${col};${STK}"/></g>`;
  const book = (x, y, w, h, col, lines = []) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${col};${STK}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" style="fill:#fffdf8;opacity:0.9"/>${lines.map((t, i) => T(x + w / 2, y + 26 + i * 18, t, i ? 'tx-s' : 'tx')).join('')}`;
  const cross = (x, y, r = 20) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke:#c9634e;stroke-width:4;stroke-linecap:round"/>`;

  // ---------- むしが いると かんがえた ころ ----------
  F['th-tablet'] = {
    alt: 'メソポタミアの「はの むし」の じゅもん。いちばん ふるい うつしは ユーフラテスがわの マリで みつかった フルリごの もの（きげんぜん 2せんねんきの はじめ ごろの ことば）。バビロニアごの はんの おおくは きげんぜん 1せんねんきの ぜんはん',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <rect x="30" y="34" width="110" height="130" rx="14" style="fill:${CLAY};${STK}"/>
      ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<path d="M${44 + c * 15} ${52 + r * 14}l6 -4v8z" style="fill:#8a6a44"/>`).join('')).join('')}
      ${T(85, 186, 'ねんどばん', 'tx-s')}
      ${T(156, 44, 'いちばん ふるい うつし', 'tx', 'start')}
      ${T(156, 62, 'マリ・フルリご', 'tx-s', 'start')}
      ${T(156, 78, 'きげんぜん 2せんねんき', 'tx-s', 'start')}
      ${T(156, 94, 'の はじめ ごろ', 'tx-s', 'start')}
      ${T(156, 128, 'バビロニアごの はん', 'tx', 'start')}
      ${T(156, 146, 'きげんぜん 1せんねんき', 'tx-s', 'start')}
      ${T(156, 162, 'の ぜんはん', 'tx-s', 'start')}`,
  };
  F['th-worm'] = {
    alt: 'じゅもんの なかで、むしは たいようの かみ シャマシュの まえで ないて「はと はぐきの あいだに すませて」「はの ちを すいたい」と たのむ',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <circle cx="70" cy="70" r="30" style="fill:#e5b844;${STK}"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${70 + Math.cos(a) * 36} ${70 + Math.sin(a) * 36}L${70 + Math.cos(a) * 46} ${70 + Math.sin(a) * 46}" style="stroke:#e5b844;stroke-width:3;stroke-linecap:round"/>`; }).join('')}
      ${T(70, 132, 'たいようの かみ', 'tx-s')}${T(70, 148, 'シャマシュ', 'tx-s')}
      ${worm(150, 96, 1.1, true)}
      <path d="M180 40h120v44h-110l-10 10z" style="fill:#fffdf8;${STK}"/>
      ${T(240, 58, 'はと はぐきの', 'tx-s')}${T(240, 74, 'あいだに すませて', 'tx-s')}
      ${tooth(240, 150, 1)}
      <path d="M210 150Q240 140 270 150" style="fill:none;stroke:${C.gum};stroke-width:8"/>`,
  };
  const eel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0Q-26 -12-12 0Q2 12 16 0Q28 -10 40 -2" style="fill:none;stroke:#4f6f5f;stroke-width:9;stroke-linecap:round"/><circle cx="38" cy="-4" r="1.8" class="coal"/></g>`;
  F['th-eel'] = {
    alt: 'イングランドでは、はの むしは ウナギの ような かたちだと かんがえられた。18せいきごろ いしゃたちは めいしんと したが、「むしが かじるから はが いたむ」と いう かんがえは 20せいきまで のこった',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${tooth(80, 90, 1.5)}${eel(80, 80, 0.6)}
      ${T(80, 160, 'ウナギの ような むし？', 'tx-s')}
      ${T(170, 50, '18せいきごろ', 'tx', 'start')}${T(170, 68, 'いしゃ：めいしんだ', 'tx-s', 'start')}
      ${T(170, 110, 'でも まちの ひとは', 'tx', 'start')}${T(170, 128, '20せいきまで', 'tx-s', 'start')}${T(170, 144, 'むしの せいと しんじた', 'tx-s', 'start')}`,
  };
  F['th-kanji'] = {
    alt: 'ちゅうごくの むしばを あらわす じ「う」は、こうこつもじでは「は」と「むし」を くみあわせた かたち。にっぽんごの「むしば」は 1686ねんの『こうしょく ごにん おんな』に つかわれて いる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${tooth(50, 80, 0.9)}${T(96, 82, '＋', 'tx-b')}${worm(140, 74, 0.9)}${T(184, 82, '＝', 'tx-b')}
      <rect x="206" y="40" width="80" height="70" rx="8" style="fill:#fffdf8;${STK}"/>${tooth(232, 84, 0.6)}${worm(262, 72, 0.5)}
      ${T(246, 130, 'むしばの じ（う）', 'tx-s')}
      ${T(160, 160, '1686ねん「むしば」と いう ことば', 'tx')}`,
  };

  // ---------- ちいさな いきもの ----------
  const scope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-40" width="28" height="80" rx="4" style="fill:#c9a14a;${STK}"/><circle cx="0" cy="-20" r="4" style="fill:#fffdf8;${STK}"/><path d="M0 0V30" style="stroke:${K};stroke-width:2"/><circle cx="0" cy="-4" r="3" class="coal"/></g>`;
  F['th-leeuwenhoek'] = {
    alt: '1683ねん、レーウェンフックは けんびきょうで じぶんの はの あいだの しろい よごれを みて、ちいさな いきものが たくさん うごいて いるのを みつけた',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${scope(60, 100, 1.2)}${eye(60, 34, 0.9)}
      ${A('M92 76h30')}
      <circle cx="200" cy="96" r="70" style="fill:#fffdf8;${STK}"/>
      ${[[170, 70], [210, 60], [230, 100], [190, 120], [160, 104], [220, 136], [246, 74], [180, 150]].map(([x, y], i) => `<g transform="rotate(${i * 40} ${x} ${y})">${bact(x, y, 0.9)}</g>`).join('')}
      ${T(200, 186, 'はの よごれの なかに ちいさな いきもの', 'tx-s')}
      ${T(60, 186, '1683ねん', 'tx')}`,
  };
  F['th-fauchard'] = {
    alt: 'フォシャールは 1728ねん パリで『げか しかい』を だした。はの むしの せつを しりぞけ、さとうは はにも はぐきにも わるいと かいた',
    box: '0 0 320 200',
    svg: `${bg(200)}
      ${book(24, 40, 120, 130, '#6a98bd', ['げか しかい', '1728ねん', 'パリ'])}
      ${worm(200, 64, 1)}${cross(200, 64, 22)}
      ${T(250, 70, 'むし？', 'tx', 'start')}${T(250, 88, 'ちがう', 'tx-s', 'start')}
      <rect x="186" y="118" width="28" height="28" rx="3" style="fill:#fffdf8;${STK}"/>
      ${T(250, 128, 'さとうは', 'tx', 'start')}${T(250, 146, 'わるい', 'tx-s', 'start')}`,
  };
  const side = H.side || none;
  F['th-hunter'] = {
    alt: '1771ねん、ジョン・ハンターは『ひとの はの はくぶつし』で、はの しゅるいを インサイザー・カスピッド・バイカスピッド・モーラーの なまえで よびわけた',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${book(20, 30, 100, 120, '#8f83bf', ['はの', 'はくぶつし', '1771ねん'])}
      ${[['incisor', 'インサイザー'], ['canine', 'カスピッド'], ['premolar', 'バイカスピッド'], ['molar', 'モーラー']].map(([k, n], i) => `${side(160 + (i % 2) * 80, 30 + Math.floor(i / 2) * 90, k, 0.5, C.enamel, false)}${T(160 + (i % 2) * 80, 74 + Math.floor(i / 2) * 90, n, 'tx-s')}`).join('')}
      ${T(70, 180, 'ハンター', 'tx')}`,
  };

  // ---------- さん ----------
  F['th-miller'] = {
    alt: 'しかい ミラーは ベルリンで、よると しゅうまつに ロベルト・コッホの けんきゅうしつに かよい、むしばの もとに なる ばいきんを さがした',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <path d="M268 32a18 18 0 1 0 14 30a14 14 0 1 1-14-30z" style="fill:#e5b844;${STK}"/>
      ${person(80, 150, '#6a98bd', 1.3)}
      ${scope(150, 120, 1)}
      <rect x="40" y="152" width="200" height="10" rx="2" style="fill:#b0835a;${STK}"/>
      ${T(160, 30, 'よると しゅうまつ', 'tx')}
      ${T(160, 186, 'ベルリン・コッホの けんきゅうしつ', 'tx-s')}
      ${bact(230, 110, 1.2)}${T(230, 136, 'さがす', 'tx-s')}`,
  };
  F['th-acid'] = {
    alt: 'ミラーは、はの まわりの さとうや でんぷんを くちの ばいきんが はっこうさせて さんを つくり、その さんが はを とかすと かんがえた',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <rect x="20" y="58" width="30" height="30" rx="3" style="fill:#fffdf8;${STK}"/>${T(35, 108, 'さとう', 'tx-s')}
      ${A('M58 73h24')}${bact(100, 66)}${bact(114, 80)}${T(108, 108, 'ばいきん', 'tx-s')}
      ${A('M132 73h24')}${drop(172, 70)}${drop(186, 78)}${T(180, 108, 'さん', 'tx-s')}
      ${A('M200 73h24')}${tooth(262, 82, 1)}<path d="M252 46q10 16 20 0" style="fill:${C.paper};stroke:${K};stroke-width:1.4"/>
      ${T(262, 130, 'とける', 'tx-s')}
      ${T(160, 168, '1889・1890ねん ミラーの ほん', 'tx')}`,
  };
  F['th-stephan'] = {
    alt: 'しこうに さとうが ふれると、pH が きゅうに さがって すっぱく なり、ゆっくり もとに もどる（ステファン・カーブ）',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${L('M80 30V170H300', 'ln')}
      ${T(72, 64, 'ふつう', 'tx-s', 'end')}${T(72, 146, 'すっぱい', 'tx-s', 'end')}
      <path d="M80 60H118L132 140Q156 150 194 110Q240 70 300 62" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      ${A('M118 30V52')}${T(118, 24, 'さとう', 'tx-s')}
      ${T(150, 164, 'きゅうに さがる', 'tx-s')}${T(250, 104, 'ゆっくり もどる', 'tx-s')}
      ${T(176, 194, 'じかん →', 'tx-s')}`,
  };
  const hamster = (x, y, col) => `<g transform="translate(${x} ${y})"><ellipse rx="26" ry="18" style="fill:${col};${STK}"/><circle cx="20" cy="-10" r="10" style="fill:${col};${STK}"/><circle cx="14" cy="-20" r="4" style="fill:${col};${STK}"/><circle cx="24" cy="-12" r="1.6" class="coal"/></g>`;
  F['th-hamster'] = {
    alt: '1960ねん キースの じっけん。さとうの おおい えさでも むしばに ならない しろい ハムスターを、むしばに なる きんいろの ハムスターと いっしょに かうと、どちらも むしばに なった。むしばは ばいきんが うつって おきる',
    box: '0 0 320 220',
    svg: `${bg(220)}
      <rect x="40" y="40" width="240" height="120" rx="8" style="fill:none;${STK}"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${64 + i * 24} 40V160" style="stroke:#9c978b;stroke-width:1.2"/>`).join('')}
      ${hamster(110, 120, '#fffdf8')}${hamster(210, 120, '#e5b844')}
      ${bact(160, 96, 1)}${A('M178 96Q190 90 196 100')}${A('M142 96Q130 90 124 100')}
      ${T(110, 178, 'しろ', 'tx-s')}${T(210, 178, 'きんいろ', 'tx-s')}
      ${T(160, 28, 'いっしょに かうと…', 'tx')}
      ${T(160, 204, 'どちらも むしばに → うつる', 'tx')}`,
  };
  F['th-today'] = {
    alt: 'いまの こたえ。むしばは、ばいきんが さとうから つくる さんが はを とかして おきる',
    box: '0 0 320 180',
    svg: `${bg(180)}
      ${worm(70, 70, 1)}${cross(70, 70, 24)}${T(70, 120, 'むし', 'tx')}
      ${A('M112 70h30')}
      ${bact(180, 60)}${bact(196, 76)}${drop(226, 66)}${drop(240, 74)}
      ${T(210, 120, 'ばいきんの さん', 'tx')}
      ${T(160, 160, 'いまの こたえ', 'tx-s')}`,
  };
  const pcol = ['#6a98bd', '#e09d62', '#8f83bf', '#2e8a63', '#b0835a', '#c9634e'];
  F['th-people'] = {
    alt: 'むしばの ほんとうの わけに ちかづいた ひとたち。1683ねん レーウェンフック、1728ねん フォシャール、1771ねん ハンター、1889・1890ねん ミラー、1940ねんだい ステファン、1960ねん キース',
    box: '0 0 320 230',
    svg: `${bg(230)}
      ${[['1683', 'レーウェンフック', 'ちいさな いきもの'], ['1728', 'フォシャール', 'むしは ちがう'], ['1771', 'ハンター', 'はの なまえ'], ['1890', 'ミラー', 'ばいきんの さん'], ['1940ごろ', 'ステファン', 'pH の グラフ'], ['1960', 'キース', 'うつる']].map(([y, n, d], i) => `
        ${person(28, 56 + i * 32, pcol[i], 0.6)}
        ${T(46, 38 + i * 32, y, 'tx-s', 'start')}${T(46, 54 + i * 32, n, 'tx', 'start')}${T(304, 48 + i * 32, d, 'tx-s', 'end')}`).join('')}`,
  };

  // ---------- にっぽん ----------
  F['th-denture'] = {
    alt: 'にっぽんに のこる いちばん ふるい そういれば。わかやまの がんじょうじを ひらいた なかおか テイ（ほとけひめ）の もので、1538ねんに なくなった。ツゲの きを ほった きいればで、ヨーロッパより 200ねん はやい',
    box: '0 0 320 200',
    svg: `${bg(200)}
      <path d="M40 120Q40 40 120 40Q200 40 200 120Q180 130 170 110Q120 70 70 110Q60 130 40 120Z" style="fill:${WOOD};${STK}"/>
      ${Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (0.12 + 0.76 * i / 9); const x = 120 - Math.cos(a) * 66, y = 112 - Math.sin(a) * 60; return `<circle cx="${x}" cy="${y + 8}" r="7" style="fill:#e9d3a8;stroke:${K};stroke-width:1"/>`; }).join('')}
      ${T(120, 150, 'ツゲの き の いれば', 'tx')}
      ${T(230, 60, '1538ねん', 'tx', 'start')}${T(230, 80, 'ほとけひめ', 'tx-s', 'start')}${T(230, 96, '（なかおか テイ）', 'tx-s', 'start')}
      ${T(160, 184, 'ヨーロッパより 200ねん はやく かめる いれば', 'tx-s')}`,
  };
  F['th-ireba-shi'] = {
    alt: 'きの いればづくりは、はじめは ぶつぞうを ほる ぶっしの かたてまの しごと。えどじだいには「いればし」と いう せんもんの しごとに なった。ざいりょうは ツゲが いちばん よかった',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <path d="M50 120Q50 60 70 50Q90 60 90 120Z" style="fill:${WOOD};${STK}"/><circle cx="70" cy="44" r="12" style="fill:${WOOD};${STK}"/>
      ${T(70, 150, 'ぶっし', 'tx')}${T(70, 168, '（かたてま）', 'tx-s')}
      ${A('M120 96h50')}
      ${person(230, 120, '#2e8a63', 1.2)}<path d="M246 110q20 -10 30 4q-10 10 -30 6z" style="fill:${WOOD};${STK}"/>
      ${T(230, 150, 'いればし', 'tx')}${T(230, 168, '（えどじだい）', 'tx-s')}`,
  };
  const cal = (x, y, top, big, sub = '') => `<rect x="${x}" y="${y}" width="80" height="86" rx="6" style="fill:#fffdf8;${STK}"/><rect x="${x}" y="${y}" width="80" height="24" rx="6" style="fill:#c9634e;${STK}"/>${T(x + 40, y + 17, top, 'tx-w')}${T(x + 40, y + 64, big, 'tx-b')}${sub ? T(x + 40, y + 80, sub, 'tx-s') : ''}`;
  F['th-june4'] = {
    alt: '1928ねん、6（む）4（し）に ちなんで 6がつ 4かに「むしば よぼう デー」が はじまった。1949ねん こうくう えいせい しゅうかん、1958ねん はの えいせい しゅうかん、2013ねん はと くちの けんこう しゅうかん',
    box: '0 0 320 210',
    svg: `${bg(210)}
      ${cal(20, 40, '6がつ', '4', 'む・し')}
      ${T(60, 150, '1928ねん', 'tx')}${T(60, 168, 'むしば よぼう デー', 'tx-s')}
      ${[['1949', 'こうくう えいせい しゅうかん'], ['1958', 'はの えいせい しゅうかん'], ['2013', 'はと くちの けんこう しゅうかん']].map(([y, n], i) => `${T(124, 60 + i * 44, y, 'tx', 'start')}${T(124, 78 + i * 44, n, 'tx-s', 'start')}`).join('')}
      ${A('M106 84h12')}`,
  };
  F['th-8020'] = {
    alt: '1989ねんに はじまった 8020うんどう。80さいに なっても じぶんの はを 20ぽん いじょう たもとう',
    box: '0 0 320 190',
    svg: `${bg(190)}
      ${person(70, 130, '#8f83bf', 1.4)}<path d="M54 70q16 -14 32 0" style="fill:none;stroke:#d8d4ca;stroke-width:6"/>
      ${T(70, 166, '80さい', 'tx-b')}
      ${Array.from({ length: 20 }, (_, i) => `<rect x="${150 + (i % 10) * 15}" y="${60 + Math.floor(i / 10) * 26}" width="12" height="20" rx="3" style="fill:#fffdf8;${STK}"/>`).join('')}
      ${T(222, 130, 'じぶんの は 20ぽん', 'tx')}
      ${T(222, 166, '1989ねん はじまり', 'tx-s')}`,
  };
  F['th-timeline'] = TL([
    { y: 'きげんぜん', t: '「はの むし」の じゅもん', c: 'brown' },
    { y: '1538', t: 'ほとけひめ（ツゲの いれば）', c: 'orange' },
    { y: '1683', t: 'レーウェンフック：ちいさな いきもの', c: 'blue' },
    { y: '1728', t: 'フォシャール：むしは ちがう', c: 'blue' },
    { y: '1771', t: 'ハンター：はの しゅるいの なまえ', c: 'purple' },
    { y: '1890', t: 'ミラー：ばいきんが さんを つくる', c: 'green' },
    { y: '1928', t: 'むしば よぼう デー（6がつ 4か）', c: 'red' },
    { y: '1960', t: 'キース：むしばは うつる', c: 'green' },
    { y: '1989', t: '8020うんどう', c: 'yellow' },
  ], 'はと むしばの ねんぴょう。きげんぜん はの むしの じゅもん、1538ねん ツゲの いれば、1683ねん レーウェンフック、1728ねん フォシャール、1771ねん ハンター、1890ねん ミラー、1928ねん むしばよぼうデー、1960ねん キース、1989ねん 8020うんどう');

  // ---------- みてみよう ----------
  F['th-look-calendar'] = {
    alt: 'カレンダーで 6がつ 4かを みつける。いまは 6がつ 4か〜10かが「はと くちの けんこう しゅうかん」',
    box: '0 0 320 224',
    svg: `${bg(224)}
      <rect x="30" y="30" width="260" height="160" rx="8" style="fill:#fffdf8;${STK}"/>
      <rect x="30" y="30" width="260" height="30" rx="8" style="fill:#c9634e;${STK}"/>${T(160, 51, '6がつ', 'tx-w')}
      ${Array.from({ length: 21 }, (_, i) => { const d = i + 1, c = (d - 1) % 7, r = Math.floor((d - 1) / 7); const x = 50 + c * 36, y = 88 + r * 34; const hi = d >= 4 && d <= 10; return `${hi ? `<rect x="${x - 15}" y="${y - 18}" width="30" height="26" rx="5" style="fill:#cde2e8;stroke:none"/>` : ''}${d === 4 ? `<circle cx="${x}" cy="${y - 5}" r="15" style="fill:none;stroke:#c9634e;stroke-width:2.4"/>` : ''}${T(x, y, `${d}`, hi ? 'tx-k' : 'tx-s')}`; }).join('')}
      ${T(160, 210, '4か〜10か はと くちの けんこう しゅうかん', 'tx-s')}`,
  };
  F['th-look-book'] = {
    alt: 'えほんの むしばが「むし」の えで かかれて いたら、ほんとうの げんいん（ばいきんが つくる さん）と くらべる',
    box: '0 0 320 190',
    svg: `${bg(190)}
      <path d="M30 40H150V160H30Z" style="fill:#fffdf8;${STK}"/><path d="M150 40H270V160H150Z" style="fill:#fffdf8;${STK}"/>
      ${tooth(90, 100, 0.9)}${worm(96, 70, 0.6)}${T(90, 150, 'えほんの むし', 'tx-s')}
      ${tooth(210, 100, 0.9)}${bact(200, 68, 0.8)}${bact(220, 76, 0.8)}${T(210, 150, 'ほんとうは ばいきん', 'tx-s')}
      ${T(150, 182, 'くらべて みる', 'tx')}`,
  };
})();
