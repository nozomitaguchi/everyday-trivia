// らっかせいの絵（pnt-b- きほん、pnt-u- つちに もぐる、pnt-d- かわかす、pnt-c- こどもの ごえん、pnt-h- れきし、pnt-w- ことば）。部品は figures-kit2.js。
// 色の約束：さや（から）＝うす ちゃいろ #e2c690、うすかわ＝あかちゃ #b5654a、なかみ＝クリーム #f0dcb0、つち＝ちゃいろ #c9a27a、
// はな＝きいろ、は・くき＝みどり、しぼうへい＝むらさきがかった みどり #7a8a5a、あぶら＝きいろ、あぶない＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, sun } = window.AHA_KIT2;
  const SHELL = '#e2c690', SHELLD = '#c8a86a', SKIN = '#b5654a', NUT = '#f0dcb0', SOIL = '#c9a27a', SOILD = '#a77b55', PEG = '#7a8a5a', STRAW = '#d9bb6a';
  // からつきの らっかせい（よこ）。x,y は まんなか
  const pod = (x, y, s = 1, rot = 0, fill = SHELL) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M-32 0C-32 -17 -15 -19 -6 -11C0 -7 4 -7 9 -11C18 -19 34 -15 34 0C34 15 18 19 9 11C4 7 0 7 -6 11C-15 19 -32 17 -32 0Z" style="fill:${fill};stroke:${SHELLD};stroke-width:2"/>
      <path d="M-24 -6H-10M-26 4H-8M14 -6H28M12 4H28M-18 -12V12M20 -12V12" style="stroke:${SHELLD};stroke-width:1.2;fill:none"/></g>`;
  // わった さや（なかに まめ n こ）
  const openPod = (x, y, s = 1, n = 2) => {
    const w = 22 * n + 12;
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="${-w / 2}" y="-18" width="${w}" height="36" rx="18" style="fill:${SHELL};stroke:${SHELLD};stroke-width:2"/><rect x="${-w / 2 + 5}" y="-13" width="${w - 10}" height="26" rx="13" style="fill:#f6ecd2"/>
      ${Array.from({ length: n }, (_, i) => `<ellipse cx="${-w / 2 + 17 + i * 22}" cy="0" rx="10" ry="12" style="fill:${SKIN}"/><ellipse cx="${-w / 2 + 14 + i * 22}" cy="-4" rx="3" ry="4" style="fill:#d08a70"/>`).join('')}</g>`;
  };
  // まめ 1つぶ
  const kern = (x, y, s = 1, fill = SKIN) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="10" ry="13" style="fill:${fill}"/><ellipse cx="-3" cy="-5" rx="3" ry="4" style="fill:rgba(255,255,255,.35)"/></g>`;
  // きいろい チョウの かたちの はな
  const flower = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 4C-14 0 -16 -18 0 -16C16 -18 14 0 0 4Z" style="fill:${C.yellow}"/><path d="M0 2L-3 -12M0 2L3 -12" style="stroke:#d07a2a;stroke-width:1"/><ellipse cx="-7" cy="6" rx="6" ry="4" style="fill:#f2cf5a"/><ellipse cx="7" cy="6" rx="6" ry="4" style="fill:#f2cf5a"/></g>`;
  // は（4まいの こば）
  const leaf = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0V-14" style="stroke:${C.green};stroke-width:2"/>${[[-8, -18], [8, -18], [-8, -32], [8, -32]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="7" ry="5" style="fill:#4a9a6e"/>`).join('')}</g>`;
  const ground = (y = 120, h = 60) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${SOIL}"/><path d="M0 ${y}H320" style="stroke:${SOILD};stroke-width:3"/>`;
  // くき と は（ちじょう）
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-60M0 -30L-30 -50M0 -40L28 -62" style="stroke:${C.green};stroke-width:4;fill:none"/>${leaf(0, -60)}${leaf(-30, -50, 0.9, -30)}${leaf(28, -62, 0.9, 30)}</g>`;
  const roots = (x, y) => `<path d="M${x} ${y}V${y + 36}M${x} ${y + 12}L${x - 16} ${y + 34}M${x} ${y + 14}L${x + 16} ${y + 32}" style="stroke:#e8dcc4;stroke-width:2;fill:none"/>`;
  const yearTag = (x, y, s, fill = C.pale) => `<rect x="${x - 34}" y="${y - 15}" width="68" height="26" rx="13" style="fill:${fill}"/>${T(x, y + 4, s, 'tx-s')}`;
  const bag = (x, y, label, fill = '#f3e4c4') => `<g transform="translate(${x} ${y})"><path d="M-34 -50H34L30 46H-30Z" style="fill:${fill};stroke:${C.gray};stroke-width:2"/><path d="M-34 -50H34" style="stroke:${C.gray};stroke-width:5"/>${pod(0, -4, 0.6)}${T(0, 66, label, 'tx-s')}</g>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 0H36L26 16H-26Z" style="fill:${C.brown}"/><path d="M0 0V-44" style="stroke:#5b4636;stroke-width:3"/><path d="M2 -42L28 -10H2Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M-2 -36L-24 -8H-2Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/></g>`;
  const wave = (y, x0 = 0, x1 = 320) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 20) d += `q5 -5 10 0t10 0`; return `<path d="${d}" style="fill:none;stroke:${C.water};stroke-width:2.5"/>`; };
  // ぼっち（つんだ らっかせいの つつ）
  const bocchi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-28" y="-70" width="56" height="70" rx="6" style="fill:#9c8a4e"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-28 ${-62 + i * 14}H28" style="stroke:#7c6c38;stroke-width:2"/>`).join('')}${[0, 1, 2].map(i => `<ellipse cx="${-14 + i * 14}" cy="${-40 + (i % 2) * 14}" rx="5" ry="3.5" style="fill:${SHELL}"/>`).join('')}<path d="M-36 -68L0 -96L36 -68Z" style="fill:${STRAW};stroke:#b89a48;stroke-width:2"/></g>`;
  // かぶ（ほりあげた ところ、さかさ）
  const dugPlant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-46" style="stroke:${C.green};stroke-width:3"/>${pod(-10, -54, 0.45, -60)}${pod(10, -56, 0.45, 60)}${pod(0, -66, 0.45, 90)}<path d="M-6 0L-16 30M6 0L16 30M0 0V32" style="stroke:#4a9a6e;stroke-width:4"/>${leaf(-16, 30, 0.7, 180)}${leaf(16, 30, 0.7, 180)}</g>`;
  // くうきの とおりみち（よこから）
  const airway = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -60V0Q-6 10 -20 22L-46 50M6 -60V0Q6 10 20 22L46 50" style="fill:none;stroke:#e3aab2;stroke-width:9;stroke-linecap:round"/><ellipse cx="-56" cy="62" rx="30" ry="36" style="fill:rgba(227,170,178,.35)"/><ellipse cx="56" cy="62" rx="30" ry="36" style="fill:rgba(227,170,178,.35)"/></g>`;

  // ---------- きほん（pnt-b-） ----------
  F['peanut-basics'] = {
    alt: 'からつきの らっかせいと、わった さやの なかに ならぶ 2つの まめ',
    svg: `${pod(96, 92, 1.7, -12)}${openPod(226, 96, 1.5, 2)}
      ${cap('から（さや）の なかに まめ')}`,
  };
  F['pnt-b-plant'] = {
    alt: 'らっかせいは マメかの しょくぶつ。はの つけねに きいろい チョウの かたちの はなが さく',
    svg: `${ground(150, 30)}${plant(160, 150, 1.1)}${flower(150, 122, 1.1)}${flower(184, 104, 1)}
      ${T(250, 60, 'チョウの', 'tx-s')}${T(250, 78, 'かたちの はな', 'tx-s')}${A('M226 82L196 90')}${T(66, 70, 'マメかの', 'tx-s')}${T(66, 88, 'しょくぶつ', 'tx-s')}
      ${cap('マメの なかま')}`,
  };
  F['pnt-b-pod'] = {
    alt: 'らっかせいの からは さや。なかの たねは ふつう 2つ、ひんしゅで 1つから 5つ',
    svg: `${openPod(80, 80, 1.3, 1)}${openPod(196, 80, 1.3, 2)}${openPod(160, 140, 1.1, 3)}
      ${T(80, 118, '1つ', 'tx-s')}${T(196, 118, '2つ（おおい）', 'tx-s')}${T(160, 170, '3つ', 'tx-s')}
      ${cap('から＝さや、なかみ＝たね')}`,
  };
  F['pnt-b-skin'] = {
    alt: 'たねを つつむ ちゃいろい うすかわが しぶかわ。とると なかは クリームいろ',
    svg: `${kern(90, 90, 3)}${A('M138 90H182')}${kern(230, 90, 3, NUT)}<path d="M230 52V128" style="stroke:#d8c08e;stroke-width:2"/>
      ${T(90, 152, 'しぶかわつき', 'tx-s')}${T(230, 152, 'しぶかわを とる', 'tx-s')}
      ${cap('ちゃいろい うすかわ＝しぶかわ')}`,
  };
  F['pnt-b-oil'] = {
    alt: 'らっかせいの たねの なかみ。あぶらが やく はんぶん、たんぱくしつが やく 4ぶんの1、のこりが たんすいかぶつ など',
    svg: `<rect x="40" y="60" width="240" height="44" rx="8" style="fill:${C.grayL}"/><rect x="40" y="60" width="120" height="44" rx="8" style="fill:${C.yellow}"/><rect x="160" y="60" width="60" height="44" style="fill:${C.orange}"/><rect x="220" y="60" width="60" height="44" rx="8" style="fill:${NUT}"/><rect x="214" y="60" width="10" height="44" style="fill:${NUT}"/>
      ${T(100, 88, 'あぶら', 'tx-w')}${T(190, 88, 'たんぱく', 'tx-s')}${T(250, 124, 'たんすい', 'tx-s')}${T(250, 140, 'かぶつ など', 'tx-s')}
      ${T(100, 46, 'やく はんぶん', 'tx-s')}${T(190, 46, 'やく 4ぶんの1', 'tx-s')}
      ${cap('はんぶんは あぶら')}`,
  };
  F['pnt-b-nut'] = {
    alt: 'えいごの ピーナッツは ピー（まめ）と ナッツ（きのみ）を くっつけた なまえ',
    svg: `${chip(70, 80, 'ピー', '#cfe5c8', 34, 'tx')}${T(70, 136, 'まめ', 'tx-s')}${T(132, 88, '＋', 'tx-b')}
      ${chip(194, 80, 'ナッツ', '#ead8b8', 34, 'tx')}${T(194, 136, 'きのみ', 'tx-s')}${T(248, 88, '＝', 'tx-b')}${pod(286, 80, 0.7, 90)}
      ${cap('まめ ＋ きのみ ＝ ピーナッツ')}`,
  };
  F['pnt-b-under'] = {
    alt: 'ほかの まめは さやが えだに ぶらさがる。らっかせいは さやが つちの なかに できる',
    svg: `${ground(116, 64)}<path d="M80 116V30M80 60L104 46" style="stroke:${C.green};stroke-width:4"/>${leaf(80, 30, 0.9)}<path d="M100 50q14 6 8 34q-4 6 -8 0q-8 -18 0 -34z" style="fill:#7fb069"/>
      ${T(80, 140, 'ほかの まめ', 'tx-s')}
      <path d="M230 116V40" style="stroke:${C.green};stroke-width:4"/>${leaf(230, 40, 0.9)}${flower(214, 84, 0.8)}<path d="M216 92Q206 110 210 140" style="fill:none;stroke:${PEG};stroke-width:2.5"/>${pod(222, 152, 0.6, 20)}
      ${T(276, 140, 'らっかせい', 'tx-s')}
      ${cap('さやが つちの なかに できる')}`,
  };
  F['pnt-b-allergy'] = {
    alt: 'たべものの ふくろに アレルギーの ひょうじが ぎむに なって いる 8つの なかに、らっかせいが はいって いる',
    svg: `${['えび', 'かに', 'くるみ', 'こむぎ', 'そば', 'たまご', 'にゅう', 'らっかせい'].map((s, i) => `<rect x="${24 + (i % 4) * 70}" y="${40 + Math.floor(i / 4) * 56}" width="62" height="40" rx="10" style="fill:${i === 7 ? C.yellow : C.grayL}"/>${T(55 + (i % 4) * 70, 66 + Math.floor(i / 4) * 56, s, 'tx-s')}`).join('')}
      ${cap('ひょうじが ひつような 8つ')}`,
  };
  F['pnt-b-five'] = {
    alt: '5さいまでの こどもには、かたい まめや ナッツを たべさせない',
    svg: `${kid(90, 70, 1)}${T(90, 172, '5さいまで', 'tx-s')}${pod(200, 80, 0.9)}${kern(250, 120, 1.4)}${ng(226, 100, 42)}
      ${cap('かたい まめは まだ たべない')}`,
  };
  F['pnt-b-share'] = {
    alt: 'にほんで うって いる らっかせいの やく 10ぶんの9は がいこくさん。こくさんの やく 10ぶんの8は ちばけん',
    svg: `${Array.from({ length: 10 }, (_, i) => pod(40 + i * 26, 70, 0.4, 90, i < 9 ? '#d9cbb0' : C.green)).join('')}
      ${T(140, 108, 'がいこくさん 9', 'tx-s')}${T(282, 108, 'こくさん 1', 'tx-s')}
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${110 + i * 18}" y="126" width="14" height="22" rx="3" style="fill:${i < 8 ? C.green : '#a9d2ae'}"/>`).join('')}
      ${T(60, 142, 'こくさんの なか', 'tx-s')}${T(182, 166, 'ちばけん 8', 'tx-s')}
      ${cap('ほとんどが がいこくから')}`,
  };
  F['pnt-b-look'] = {
    alt: 'おとなが からを わって、なかの まめの かずを かぞえる。5さいまでの こは みるだけ',
    svg: `${openPod(70, 70, 1, 1)}${openPod(170, 70, 1, 2)}${openPod(120, 130, 1, 3)}${T(250, 60, 'いくつ？', 'tx')}
      ${adult(262, 92, 0.6)}
      ${cap('なかの まめを かぞえよう')}`,
  };

  // ---------- つちに もぐる（pnt-u-） ----------
  F['pnt-u-flower'] = {
    alt: 'たねまきから 40〜50にちで きいろい はなが さく。あさ ひらいて その ひの うちに しぼむ',
    svg: `${sun(50, 46, 14)}${flower(110, 90, 2)}${T(110, 140, 'あさ ひらく', 'tx-s')}${A('M150 90H186')}
      <g transform="translate(230 100) scale(2.4)"><path d="M0 4C-6 -2 -4 -14 2 -12C8 -10 6 0 0 4Z" style="fill:#d9b54a"/></g>${T(230, 140, 'その ひに しぼむ', 'tx-s')}
      ${cap('はなは 1にちで しぼむ')}`,
  };
  F['pnt-u-peg'] = {
    alt: 'はなの ねもとから ほそい しぼうへいが したむきに のびて、さきに みの もとを のせて じめんへ むかう',
    svg: `${ground(140, 40)}<path d="M120 140V40" style="stroke:${C.green};stroke-width:4"/>${leaf(120, 40)}
      ${flower(150, 66, 0.9)}<path d="M150 74Q176 100 180 132" style="fill:none;stroke:${PEG};stroke-width:3"/><ellipse cx="181" cy="134" rx="3.5" ry="5" style="fill:#4a6a3a"/>
      ${T(246, 96, 'しぼうへい', 'tx-s')}${A('M216 98L186 106')}${A('M200 120L200 140')}
      ${cap('はなの ねもとから したへ のびる')}`,
  };
  F['pnt-u-tip'] = {
    alt: 'つちに もぐるのは しぼうへいの さきの みの もと。はなびらは しぼんで うえに のこる',
    svg: `${ground(130, 50)}<path d="M150 30Q156 80 160 150" style="fill:none;stroke:${PEG};stroke-width:3.5"/><ellipse cx="160" cy="154" rx="5" ry="8" style="fill:#4a6a3a"/>
      <g transform="translate(150 30)"><path d="M0 0C-5 -4 -4 -12 2 -10C7 -8 5 -2 0 0Z" style="fill:#d9b54a"/></g>${T(96, 34, 'しぼんだ はな', 'tx-s')}
      <circle cx="160" cy="154" r="16" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(240, 158, 'みの もと', 'tx-s')}
      ${cap('もぐるのは さきの みの もと')}`,
  };
  F['pnt-u-light'] = {
    alt: 'しぼうへいの さきが くうちゅうで ひかりを うけて いる あいだは、みの もとは そだつのを とめて まって いる',
    svg: `${sun(60, 44, 16)}${[0, 1, 2].map(i => `<path d="M${84 + i * 10} ${58 + i * 6}L${150 + i * 6} ${96 + i * 4}" style="stroke:${C.yellow};stroke-width:2;stroke-dasharray:5 4"/>`).join('')}
      ${ground(150, 30)}<path d="M200 20Q190 70 172 110" style="fill:none;stroke:${PEG};stroke-width:3.5"/><ellipse cx="170" cy="114" rx="4" ry="6" style="fill:#4a6a3a"/>
      ${T(250, 116, 'まだ そだたない', 'tx-s')}${chip(250, 76, 'まって', C.grayL, 24)}
      ${cap('あかるい あいだは まって いる')}`,
  };
  F['pnt-u-swell'] = {
    alt: 'つちに はいると くらい なかで みが そだちはじめる。しぼうへいは のびるのを やめ、さやが よこむきに ふくらむ',
    svg: `${ground(60, 120)}<path d="M60 20V70" style="stroke:${PEG};stroke-width:3"/><ellipse cx="60" cy="74" rx="3.5" ry="5" style="fill:#f4f0e0"/>${T(60, 120, '3かめ', 'tx-s')}${T(60, 138, 'しろく なる', 'tx-s')}
      <path d="M160 20V74" style="stroke:${PEG};stroke-width:3"/><ellipse cx="166" cy="80" rx="9" ry="5" style="fill:#f4f0e0"/>${T(160, 120, '9かめ', 'tx-s')}${T(160, 138, 'ふくらみ はじめ', 'tx-s')}
      <path d="M260 20V72" style="stroke:${PEG};stroke-width:3"/>${pod(262, 84, 0.65, 0, '#f2ead6')}${T(260, 120, 'やがて', 'tx-s')}${T(260, 138, 'さやに', 'tx-s')}
      ${cap('くらい つちで よこに ふくらむ')}`,
  };
  F['pnt-u-depth'] = {
    alt: 'さやが できるのは じめんから すうセンチの ふかさ。ほった かぶには ねと しぼうへいが まじって いる',
    svg: `${ground(80, 100)}<path d="M120 80V46" style="stroke:${C.green};stroke-width:4"/>${leaf(120, 46, 0.8)}${roots(120, 80)}
      <path d="M126 58Q150 74 160 100M114 62Q96 80 92 102" style="fill:none;stroke:${PEG};stroke-width:2.5"/>${pod(164, 108, 0.5, 30)}${pod(90, 110, 0.5, -30)}
      <path d="M220 80V110" style="stroke:${C.gray};stroke-width:2"/><path d="M214 80H226M214 110H226" style="stroke:${C.gray};stroke-width:2"/>${T(266, 100, 'すうセンチ', 'tx-s')}
      ${cap('あさい ところで さやに')}`,
  };
  F['pnt-u-name'] = {
    alt: 'らっかせいの なまえは「はなが おちて、つちの なかで うまれる」と いう そだちかたから',
    svg: `${ground(120, 60)}${flower(90, 50, 1.3)}<path d="M96 62Q120 90 130 136" style="fill:none;stroke:${PEG};stroke-width:3"/>${pod(140, 150, 0.6, 20)}
      ${T(230, 60, 'らっかせい', 'tx-b')}${T(230, 92, 'はなが おちて', 'tx-s')}${T(230, 110, 'つちで うまれる', 'tx-s')}
      ${cap('そだちかたが なまえに')}`,
  };
  F['pnt-u-corn'] = {
    alt: 'らっかせいは みの もとを えで つちまで はこぶ。とうもろこしは かふんが ヒゲの なかを とおって つぶまで いく',
    svg: `${ground(130, 50)}${flower(60, 50, 1)}<path d="M64 58Q86 100 90 140" style="fill:none;stroke:${PEG};stroke-width:3"/>${pod(96, 152, 0.5, 20)}${T(130, 40, 'らっかせい', 'tx-s')}
      <path d="M196 50Q246 30 262 70L262 150Q244 162 226 150Z" style="fill:#7fb069"/><g>${[0, 1, 2, 3].map(i => `<ellipse cx="${236 + (i % 2) * 14}" cy="${90 + Math.floor(i / 2) * 22}" rx="6" ry="8" style="fill:${C.yellow}"/>`).join('')}</g>
      <path d="M244 64Q226 30 206 22M250 64Q252 30 268 18" style="fill:none;stroke:#c9a86a;stroke-width:2"/>${T(250, 176, 'とうもろこし', 'tx-s')}${dot(206, 22, 3, C.yellow)}
      ${cap('はなから みへの みちを たどる')}`,
  };
  F['pnt-u-look'] = {
    alt: 'しゃしんで、じめんに ささる まえの しぼうへいと、ほった かぶの さやの つけねを みくらべる',
    svg: `<rect x="20" y="24" width="130" height="130" rx="8" style="fill:#eef4ea;stroke:${C.gray};stroke-width:2"/><path d="M20 110H150" style="stroke:${SOILD};stroke-width:3"/><path d="M60 40Q76 80 84 110" style="fill:none;stroke:${PEG};stroke-width:3"/>
      <rect x="170" y="24" width="130" height="130" rx="8" style="fill:#f6efe2;stroke:${C.gray};stroke-width:2"/>${dugPlant(236, 110, 0.9)}
      <circle cx="84" cy="104" r="16" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${cap('えを たどって くらべよう')}`,
  };

  // ---------- かわかす（pnt-d-） ----------
  F['peanut-drying'] = {
    alt: 'あきの はたけに ならぶ、わらの かさを かぶった まるい つつ「ぼっち」',
    svg: `${ground(150, 30)}${bocchi(70, 150, 1)}${bocchi(160, 150, 1.1)}${bocchi(250, 150, 1)}
      ${cap('はたけの「ぼっち」')}`,
  };
  F['pnt-d-calendar'] = {
    alt: '5がつ〜6がつに たねまき、6がつ〜7がつに はなが さき、7〜9がつに みが でき、9〜10がつに ほる',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[50, '5〜6がつ', 'たねまき', C.brown], [130, '6〜7がつ', 'はな', C.yellow], [210, '7〜9がつ', 'み', C.green], [280, '9〜10がつ', 'ほる', C.orange]].map(([x, m, l, c]) => `<circle cx="${x}" cy="100" r="9" style="fill:${c}"/>${T(x, 76, m, 'tx-s')}${T(x, 130, l, 'tx-s')}`).join('')}
      ${cap('はるに まいて あきに ほる')}`,
  };
  F['pnt-d-days'] = {
    alt: 'はなが さいてから ほるまでの ひかず。さとのか 75にち、ナカテユタカと キューなっつ 80にち、おおまさり 90にち、ちばはんだち 95にち',
    svg: `${bar(120, 40, 120, 18, C.green, 'さとのか', '75')}${bar(120, 68, 128, 18, C.green, 'ナカテユタカ', '80')}${bar(120, 96, 128, 18, C.green, 'Qなっつ', '80')}${bar(120, 124, 144, 18, C.green, 'おおまさり', '90')}${bar(120, 152, 152, 18, C.brown, 'ちばはんだち', '95')}
      ${T(160, 26, 'はなから ほるまで（にち）', 'tx-s')}`,
  };
  F['pnt-d-jiboshi'] = {
    alt: 'ほった かぶを、さやを うえに むけて はたけに たてて、5〜7にち ほす「じぼし」',
    svg: `${sun(270, 40, 16)}${ground(150, 30)}${dugPlant(80, 110, 0.9)}${dugPlant(150, 110, 0.9)}${dugPlant(220, 110, 0.9)}
      ${T(270, 84, '5〜7にち', 'tx-s')}
      ${cap('さやを うえに して ほす')}`,
  };
  F['pnt-d-bocchi'] = {
    alt: 'さやを うちがわに して かぶを まるく つみあげ、わらの かさを かぶせる「ぼっち」',
    svg: `${ground(160, 20)}${bocchi(100, 160, 1.4)}<g transform="translate(240 100)"><circle r="44" style="fill:#9c8a4e"/><circle r="22" style="fill:${SHELL}"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${Math.cos(i) * 24} ${Math.sin(i) * 24}L${Math.cos(i) * 42} ${Math.sin(i) * 42}" style="stroke:${C.green};stroke-width:3"/>`).join('')}</g>
      ${T(240, 44, 'うえから みると', 'tx-s')}${T(240, 104, 'さや', 'tx-s')}
      ${cap('まるく つんで わらの かさ')}`,
  };
  F['pnt-d-slow'] = {
    alt: 'かぜに あてて 1〜2かげつ ゆっくり かわかすと、ふうみと コクが ますと いわれる',
    svg: `${ground(160, 20)}${bocchi(110, 160, 1.3)}${[0, 1, 2].map(i => `<path d="M${200} ${70 + i * 24}q20 -8 40 0t40 0" style="fill:none;stroke:${C.water};stroke-width:3"/>`).join('')}
      ${T(250, 150, '1〜2かげつ', 'tx-s')}
      ${cap('かぜで ゆっくり かわかす')}`,
  };
  F['pnt-d-tunnel'] = {
    alt: 'あめで さやに カビが でる ことが ある。ビニールの トンネルで かわかす ほうほうも ある',
    svg: `${ground(150, 30)}${bocchi(70, 150, 0.9)}${[0, 1, 2, 3].map(i => drop(40 + i * 20, 40 + (i % 2) * 10, 0.9)).join('')}
      <path d="M160 150Q230 50 300 150Z" style="fill:rgba(205,226,232,.6);stroke:${C.blue};stroke-width:2"/>${dugPlant(210, 128, 0.5)}${dugPlant(250, 128, 0.5)}
      ${T(70, 172, 'あめが しんぱい', 'tx-s')}${T(230, 172, 'トンネル', 'tx-s')}
      ${cap('あめを よける ほしかたも')}`,
  };
  F['pnt-d-nine'] = {
    alt: 'たねの なかの みずが 9パーセント いかに なってから、さやを かぶから もぎとる',
    svg: `<rect x="40" y="40" width="40" height="110" rx="6" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><rect x="44" y="134" width="32" height="12" rx="3" style="fill:${C.water}"/><path d="M36 132H84" style="stroke:${C.red};stroke-width:2"/>${T(118, 136, '9％', 'tx-s')}
      ${dugPlant(200, 100, 0.8)}${A('M232 70H262')}${pod(286, 70, 0.5, 90)}${pod(286, 110, 0.5, 90)}
      ${cap('かわいたら さやを もぎとる')}`,
  };
  F['pnt-d-konbu'] = {
    alt: 'こんぶは とった その ひに はまで ほす。らっかせいは はたけで 1〜2かげつ かけて ほす',
    svg: `${wave(130, 0, 140)}<path d="M20 120H140" style="stroke:#d9c9a0;stroke-width:12"/>${[0, 1, 2].map(i => `<path d="M${36 + i * 36} 60Q${44 + i * 36} 90 ${36 + i * 36} 118" style="fill:none;stroke:#3a5a3a;stroke-width:8"/>`).join('')}${T(80, 156, 'こんぶ その ひに', 'tx-s')}
      <rect x="170" y="140" width="150" height="40" style="fill:${SOIL}"/>${bocchi(240, 140, 0.9)}${T(240, 166, 'らっかせい 1〜2かげつ', 'tx-s')}
      ${cap('ほす じかんが ちがう')}`,
  };
  F['pnt-d-boil'] = {
    alt: 'ゆでらっかせいは かわかさずに、さやごと ゆでる。さとのかは さやが しろく、おおまさりネオは 2ばいの おおきさ',
    svg: `<path d="M30 80H150L140 150H40Z" style="fill:${C.gray}"/><path d="M24 80H156" style="stroke:#6b7579;stroke-width:6"/>${[0, 1, 2].map(i => `<path d="M${60 + i * 30} 70q-8 -14 0 -28" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}${pod(90, 112, 0.7, 0, '#f2ead6')}
      ${pod(220, 70, 0.6, 0, '#f2ead6')}${T(220, 100, 'さとのか', 'tx-s')}${pod(220, 136, 1.1)}${T(290, 140, '2ばい', 'tx-s')}${T(220, 172, 'おおまさりネオ', 'tx-s')}
      ${cap('とれたてを さやごと ゆでる')}`,
  };
  F['pnt-d-look'] = {
    alt: 'でんしゃの まどから、はたけに ならぶ ぼっちを かぞえる。はたけには はいらない',
    svg: `<rect x="20" y="20" width="280" height="140" rx="14" style="fill:#eaf3f6;stroke:${C.gray};stroke-width:4"/><path d="M160 20V160" style="stroke:${C.gray};stroke-width:4"/>
      <rect x="24" y="120" width="272" height="36" style="fill:${SOIL}"/>${bocchi(70, 130, 0.6)}${bocchi(120, 130, 0.6)}${bocchi(210, 130, 0.6)}${bocchi(260, 130, 0.6)}
      ${T(160, 50, 'いくつ ある？', 'tx')}
      ${cap('まどから ぼっちを かぞえよう')}`,
  };

  // ---------- こどもの ごえん（pnt-c-） ----------
  F['peanut-choking'] = {
    alt: '5さいまでの こどもには、かたい まめや ナッツを たべさせない',
    svg: `${kid(80, 60, 1.1)}${pod(196, 74, 1)}${kern(250, 120, 1.6)}${kern(196, 130, 1.4, '#d7b48a')}${ng(222, 100, 50)}
      ${cap('かたい まめは 5さいまで まつ')}`,
  };
  F['pnt-c-rule'] = {
    alt: 'ピーナッツ、いりまめ、えだまめ、アーモンドなど かたい まめや ナッツは 5さいまで たべさせない。おにいさんや おねえさんが たべて いても',
    svg: `${pod(60, 60, 0.8)}${kern(130, 60, 1.6, '#d7b48a')}${kern(190, 60, 1.6, '#8fbf6a')}<path d="M250 48q14 -6 20 12q-6 18 -20 12q-8 -12 0 -24z" style="fill:#b07a4a"/>
      ${T(60, 96, 'ピーナッツ', 'tx-s')}${T(130, 96, 'いりまめ', 'tx-s')}${T(190, 96, 'えだまめ', 'tx-s')}${T(260, 96, 'アーモンド', 'tx-s')}
      ${kid(70, 120, 0.55)}${kid(130, 114, 0.65, { shirt: C.green })}${T(230, 140, 'おにいさんが', 'tx-s')}${T(230, 158, 'たべて いても', 'tx-s')}
      ${cap('5さいまでは たべない')}`,
  };
  F['pnt-c-molar'] = {
    alt: 'ちいさい こは おくばが はえそろって いない。おくばは まめを すりつぶす は',
    svg: `<path d="M40 70Q100 150 160 70" style="fill:none;stroke:#e3aab2;stroke-width:18"/>${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI * (0.15 + i * 0.14), x = 100 - Math.cos(a) * 56, y = 74 + Math.sin(a) * 44; return `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.2"/>`; }).join('')}${T(100, 150, 'こども', 'tx-s')}
      <path d="M180 70Q240 150 300 70" style="fill:none;stroke:#e3aab2;stroke-width:18"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = Math.PI * (0.08 + i * 0.12), x = 240 - Math.cos(a) * 56, y = 74 + Math.sin(a) * 44; return `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.2"/>`; }).join('')}${T(240, 150, 'おとな', 'tx-s')}
      ${T(160, 40, 'おくばで すりつぶす', 'tx-s')}
      ${cap('おくばが まだ そろって いない')}`,
  };
  F['pnt-c-six'] = {
    alt: 'のみこむ ちからと はきだす ちからは 3さいごろ そだつ。2つを いっしょに うまく つかえるのは 6さいごろ',
    svg: `<path d="M30 120H290" style="stroke:${C.gray};stroke-width:3"/>
      <circle cx="90" cy="120" r="9" style="fill:${C.yellow}"/>${T(90, 100, '3さいごろ', 'tx-s')}${T(90, 150, 'のみこむ', 'tx-s')}${T(90, 168, 'はきだす', 'tx-s')}
      <circle cx="250" cy="120" r="9" style="fill:${C.green}"/>${T(250, 100, '6さいごろ', 'tx-s')}${T(250, 150, '2つを いっしょに', 'tx-s')}
      ${A('M110 120H230')}${kid(90, 28, 0.5)}${kid(250, 20, 0.6, { shirt: C.green })}`,
  };
  F['pnt-c-airway'] = {
    alt: 'くうきは のどから きかんを とおり、さゆうの きかんしに わかれて はいへ。まめの かけらが はいると はいえんの もとに',
    svg: `${airway(160, 70, 1)}${kern(196, 104, 0.5, '#d7b48a')}<circle cx="196" cy="104" r="14" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${T(100, 30, 'きかん', 'tx-s')}${A('M118 30H150')}${T(270, 96, 'きかんし', 'tx-s')}${T(60, 164, 'はい', 'tx-s')}
      ${cap('かけらが きかんしに はいると')}`,
  };
  F['pnt-c-swell'] = {
    alt: 'まめは きかんや きかんしの なかで みずを すって ふくらむ ことが ある',
    svg: `<path d="M40 60H130M40 120H130" style="stroke:#e3aab2;stroke-width:10"/>${kern(86, 90, 1)}${T(86, 150, 'はいった とき', 'tx-s')}${A('M146 90H176')}
      <path d="M190 60H280M190 120H280" style="stroke:#e3aab2;stroke-width:10"/>${kern(236, 90, 1.9)}${drop(270, 80, 0.8)}${T(236, 150, 'みずを すって', 'tx-s')}
      ${cap('なかで ふくらむ ことも')}`,
  };
  F['pnt-c-case'] = {
    alt: '1さいの こは いりまめが きかんしに はいり、しゅじゅつで とりだして 6にち にゅういん。2さいの こは アーモンドで 6にち にゅういん',
    svg: `${box(20, 40, 130, 110, C.grayL)}${T(85, 66, '1さい', 'tx')}${kern(85, 96, 1.1, '#d7b48a')}${T(85, 130, '6にち にゅういん', 'tx-s')}
      ${box(170, 40, 130, 110, C.grayL)}${T(235, 66, '2さい', 'tx')}<path d="M226 84q14 -6 20 12q-6 18 -20 12q-8 -12 0 -24z" style="fill:#b07a4a"/>${T(235, 130, '6にち にゅういん', 'tx-s')}
      ${cap('ほんとうに あった こと')}`,
  };
  F['pnt-c-number'] = {
    alt: '2018〜2022ねんの 5ねんで、5さい みまんの 43にんが たべものが きどうを ふさいだ じこで なくなった',
    svg: `${Array.from({ length: 43 }, (_, i) => `<circle cx="${40 + (i % 11) * 24}" cy="${44 + Math.floor(i / 11) * 28}" r="8" style="fill:${C.gray}"/>`).join('')}
      ${T(160, 168, '5ねんで 43にん（5さい みまん）', 'tx-s')}`,
  };
  F['pnt-c-posture'] = {
    alt: 'すわって しせいを よくして たべる。くちに いれたまま はしる、わらう、なく のは あぶない',
    svg: `<rect x="40" y="110" width="70" height="8" rx="3" style="fill:${C.brown}"/><rect x="70" y="118" width="8" height="40" style="fill:${C.brown}"/>${kid(70, 60, 0.75)}${ok(120, 30, 12)}${T(70, 176, 'すわって', 'tx-s')}
      ${kid(190, 70, 0.6, { mouth: 'open' })}<path d="M162 120h-14M162 130h-20" style="stroke:${C.gray};stroke-width:2"/>${T(190, 160, 'はしる', 'tx-s')}
      ${kid(262, 70, 0.6, { mouth: 'open', eyes: 'closed' })}${T(262, 160, 'なく・わらう', 'tx-s')}${ng(226, 40, 12)}`,
  };
  F['pnt-c-setsubun'] = {
    alt: 'せつぶんの まめまきは、こづつみの まめを つかい、まいた あとは きちんと かたづける',
    svg: `${[0, 1, 2].map(i => `<rect x="${40 + i * 50}" y="70" width="40" height="50" rx="6" style="fill:#f3e4c4;stroke:${C.gray};stroke-width:2"/>${kern(60 + i * 50, 96, 0.7, '#d7b48a')}`).join('')}${T(90, 146, 'こづつみの まめ', 'tx-s')}
      ${adult(250, 50, 0.7)}${[0, 1, 2].map(i => kern(214 + i * 18, 150, 0.5, '#d7b48a')).join('')}${T(250, 176, 'ひろって かたづける', 'tx-s')}`,
  };
  F['pnt-c-round'] = {
    alt: 'まるくて つるっと した もの、ねばって のみこみにくい もの、かみきりにくい もの にも きを つける',
    svg: `<circle cx="70" cy="80" r="22" style="fill:${C.pink}"/><ellipse cx="62" cy="72" rx="6" ry="4" style="fill:rgba(255,255,255,.6)"/>${T(70, 130, 'まるくて つるっ', 'tx-s')}
      <rect x="136" y="60" width="50" height="40" rx="8" style="fill:#2f3d2f"/><circle cx="161" cy="80" r="12" style="fill:#e8e0c8"/>${T(160, 130, 'ねばる', 'tx-s')}
      <path d="M220 80h80" style="stroke:#2f3d2f;stroke-width:16"/>${T(260, 130, 'かみきりにくい', 'tx-s')}
      ${cap('まめの ほかにも きを つける')}`,
  };
  F['pnt-c-balloon'] = {
    alt: 'くちに はいる おおきさで、かみくだけない もの。われた ふうせんの かけらも きどうを ふさぐ おそれが ある',
    svg: `${kern(80, 90, 1.6, '#d7b48a')}${T(80, 136, 'かたい まめ', 'tx-s')}
      <path d="M210 70q20 -10 30 10q-10 14 -24 8z" style="fill:${C.red}"/><path d="M246 100q16 -6 22 8q-12 10 -22 2z" style="fill:${C.red}"/>${T(240, 136, 'ふうせんの かけら', 'tx-s')}
      ${T(160, 40, 'くちに はいる おおきさ', 'tx-s')}
      ${cap('おなじ みかたで みる')}`,
  };
  F['pnt-c-help'] = {
    alt: 'こえが でない、くるしそうな いき、かおいろが あおい ときは、せなかを たたく てあてを して、119ばんに でんわ',
    svg: `${adult(100, 40, 0.8)}${kid(150, 80, 0.6, { mouth: 'o' })}<path d="M126 92l12 6" style="stroke:${C.skinD};stroke-width:6;stroke-linecap:round"/>
      ${T(110, 176, 'せなかを たたく', 'tx-s')}
      <rect x="230" y="60" width="50" height="80" rx="8" style="fill:${C.gray}"/><rect x="236" y="70" width="38" height="50" rx="4" style="fill:#eaf3f6"/>${T(255, 100, '119', 'tx')}${T(255, 166, 'でんわ', 'tx-s')}`,
  };
  F['pnt-c-look'] = {
    alt: 'かがみで くちの なかを みて、おくばの かずを おとなと くらべる',
    svg: `${mirrorSmall(70)}${face(70, 90, 1.3, { mouth: 'open' })}${T(70, 160, 'こども', 'tx-s')}
      ${mirrorSmall(240)}${face(240, 90, 1.4, { mouth: 'open', shirt: C.green })}${T(240, 160, 'おとな', 'tx-s')}
      ${T(155, 40, 'おくばは なんぼん？', 'tx-s')}
      ${cap('かがみで おくばを みよう')}`,
  };
  function mirrorSmall(x) { return `<rect x="${x - 50}" y="30" width="100" height="116" rx="50" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/>`; }

  // ---------- れきし（pnt-h-） ----------
  F['peanut-history'] = {
    alt: 'らっかせいは みなみアメリカで うまれ、ふねで せかいへ、そして ちばの はたけへ',
    svg: `${chip(50, 90, 'アンデス', '#cfe5c8', 32)}${A('M86 90H112')}${ship(150, 96, 0.8)}${A('M190 90H216')}${chip(260, 90, 'ちば', SHELL, 32)}
      ${cap('みなみアメリカから ちばへ')}`,
  };
  F['pnt-h-andes'] = {
    alt: 'みなみアメリカの アンデスやまの ふもと。やく 3500ねんまえの らっかせいの かたちの どき',
    svg: `<path d="M10 140L60 60L90 100L130 50L180 140Z" style="fill:#a9c7a0"/><path d="M60 60L70 76L50 76Z M130 50L141 66L119 66Z" style="fill:#ffffff"/>
      <g transform="translate(250 96)"><path d="M-36 0C-36 -22 -16 -24 -6 -14C0 -10 4 -10 10 -14C20 -24 40 -20 40 0C40 20 20 24 10 14C4 10 0 10 -6 14C-16 24 -36 22 -36 0Z" style="fill:#b06a40"/><path d="M-22 -6H-6M12 -6H28M-22 6H-6M12 6H28" style="stroke:#7a4528;stroke-width:2"/></g>
      ${T(250, 140, 'やく 3500ねんまえ', 'tx-s')}${T(96, 160, 'アンデスの ふもと', 'tx-s')}
      ${cap('みなみアメリカ うまれ')}`,
  };
  F['pnt-h-ships'] = {
    alt: '1500ねんだい、ヨーロッパの しょうにんが ふねで アフリカや アジアへ はこんだ。1573ねんまでに ちゅうごくで そだてられた',
    svg: `${wave(150)}${ship(90, 130, 1)}${ship(230, 130, 0.8)}
      ${T(60, 40, 'みなみアメリカ', 'tx-s')}${A('M110 44H150')}${T(200, 40, 'アフリカ・アジア', 'tx-s')}${T(240, 70, 'ちゅうごく 1573', 'tx-s')}
      ${cap('ふねで せかいへ')}`,
  };
  F['pnt-h-edo'] = {
    alt: '1675ねんの ほんに「ちかごろ わたって きた」。1706ねんに ちゅうごくから きたが、はたけには ひろまらなかった',
    svg: `<rect x="30" y="40" width="80" height="100" rx="4" style="fill:#e8dcc0;stroke:${C.brown};stroke-width:2"/><path d="M50 56V124M70 56V124M90 56V124" style="stroke:${C.brown};stroke-width:1.5;stroke-dasharray:6 4"/>${T(70, 160, '1675ねん', 'tx-s')}
      ${ship(180, 80, 0.7)}${T(180, 120, '1706ねん', 'tx-s')}<rect x="230" y="70" width="70" height="44" style="fill:${SOIL}"/>${ng(265, 92, 14)}${T(265, 140, 'ひろまらない', 'tx-s')}
      ${cap('きたけれど ひろまらない')}`,
  };
  F['pnt-h-meiji'] = {
    alt: '1874ねん、めいじせいふが アメリカから たねを とりよせて かくちに くばった',
    svg: `${yearTag(60, 40, '1874')}${ship(70, 120, 0.8)}${T(70, 156, 'アメリカから', 'tx-s')}${A('M118 110H150')}
      ${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 32}" y="${90 + (i % 2) * 20}" width="26" height="30" rx="4" style="fill:#f3e4c4;stroke:${C.gray};stroke-width:1.5"/>${kern(183 + i * 32, 106 + (i % 2) * 20, 0.5)}`).join('')}${T(230, 156, 'かくちへ くばる', 'tx-s')}
      ${cap('くにが たねを くばる')}`,
  };
  F['pnt-h-makino'] = {
    alt: '1876ねん、ちばの さんむの まきの まんえもんが かながわから たねを もちかえって そだてた',
    svg: `${yearTag(60, 40, '1876')}${adult(90, 60, 0.8, { shirt: C.brown })}${ground(150, 30)}${[0, 1, 2].map(i => `<path d="M${200 + i * 30} 150V110" style="stroke:${C.green};stroke-width:3"/>${leaf(200 + i * 30, 110, 0.7)}`).join('')}
      ${T(230, 60, 'ちばの はたけで', 'tx-s')}
      ${cap('ちばで はじめて そだてる')}`,
  };
  F['pnt-h-oil'] = {
    alt: 'さいしょは あぶらを とる ため。イワシの あぶらづけに むくと かんがえられた',
    svg: `${pod(60, 90, 1)}${A('M100 90H130')}<path d="M150 60h40v80h-40z" style="fill:#f6e7a6;stroke:${C.gray};stroke-width:2"/><path d="M160 50h20v10h-20z" style="fill:${C.gray}"/>${T(170, 160, 'あぶら', 'tx-s')}${A('M200 100H226')}
      <rect x="236" y="70" width="64" height="50" rx="6" style="fill:#cfd8dc;stroke:${C.gray};stroke-width:2"/>${[0, 1].map(i => `<path d="M${248} ${84 + i * 18}q20 -8 40 0l-6 -4m6 4l-6 4" style="fill:#8fa3ad;stroke:#5b6a72;stroke-width:1.5"/>`).join('')}${T(268, 140, 'イワシの', 'tx-s')}${T(268, 158, 'あぶらづけ', 'tx-s')}
      ${cap('はじめは あぶらの ため')}`,
  };
  F['pnt-h-train'] = {
    alt: '1897ねんに やちまたえきが できて、やちまたで らっかせいづくりが さかんに なった',
    svg: `${yearTag(60, 40, '1897')}<path d="M20 120H300" style="stroke:#5b4636;stroke-width:4"/><rect x="50" y="80" width="90" height="36" rx="6" style="fill:${C.blue}"/><rect x="40" y="70" width="30" height="46" rx="4" style="fill:#5b6a72"/>${dot(70, 120, 7, '#4a4a4a')}${dot(120, 120, 7, '#4a4a4a')}
      <rect x="190" y="76" width="80" height="40" style="fill:${C.pale};stroke:${C.gray};stroke-width:2"/><path d="M182 76L230 56L278 76Z" style="fill:${C.red}"/>${T(230, 102, 'やちまた', 'tx-s')}
      ${ground(150, 30)}${bocchi(240, 176, 0.35)}${bocchi(280, 176, 0.35)}
      ${cap('てつどうで さんちに')}`,
  };
  F['pnt-h-usa'] = {
    alt: 'アメリカでは 1900ねんごろまで てで つんで いた。そのころ うえる、とる、からを むく きかいが できた',
    svg: `${adult(70, 44, 0.7)}${pod(112, 92, 0.4, 70)}${pod(118, 110, 0.4, 100)}${T(80, 140, 'てで つむ', 'tx-s')}${A('M140 100H176')}
      <rect x="190" y="80" width="90" height="50" rx="8" style="fill:${C.red}"/><rect x="250" y="60" width="30" height="24" style="fill:#5b6a72"/>${dot(210, 134, 12, '#4a4a4a')}${dot(262, 134, 12, '#4a4a4a')}${T(236, 166, '1900ねんごろ きかい', 'tx-s')}
      ${cap('てから きかいへ')}`,
  };
  F['pnt-h-area'] = {
    alt: 'ちばの らっかせいばたけは 1917ねんが いちばん おおく、せんそうで へり、1952ねんに また ふえ、そのあと おおきく へった',
    svg: `<path d="M30 150H300M30 150V30" style="stroke:${C.gray};stroke-width:2"/>
      <path d="M40 120L90 60L140 130L190 66L240 120L290 136" style="fill:none;stroke:${C.green};stroke-width:4"/>
      ${T(90, 50, '1917', 'tx-s')}${T(140, 146, 'せんそう', 'tx-s')}${T(190, 56, '1952', 'tx-s')}${T(282, 126, 'いま', 'tx-s')}
      ${cap('ふえたり へったり')}`,
  };
  F['pnt-h-variety'] = {
    alt: 'ちばけんが うみだした ひんしゅ。1952ねん ちばはんだち、1979ねん ナカテユタカ、1995ねん さとのか、2013ねん キューなっつ、2022ねん おおまさりネオ',
    svg: `${[['1952', 'ちばはんだち'], ['1979', 'ナカテユタカ'], ['1995', 'さとのか'], ['2013', 'Qなっつ'], ['2022', 'おおまさりネオ']].map(([y, n], i) => `${pod(36 + i * 58, 80, i === 4 ? 0.75 : 0.5, 90, i === 2 ? '#f2ead6' : SHELL)}${T(36 + i * 58, 40, y, 'tx-s')}${T(i === 4 ? 262 : 36 + i * 58, i % 2 ? 150 : 130, n, 'tx-s')}`).join('')}
      ${cap('あじで えらばれる ひんしゅ')}`,
  };
  F['pnt-h-table'] = {
    alt: 'らっかせいの れきし。やく 3500ねんまえ みなみアメリカ、1500ねんだい ふねで せかいへ、1874ねん たねを くばる、1876ねん ちば、1900ねんごろ きかい、1952ねん ちばはんだち',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[34, 'むかし', 'どき'], [86, '1500', 'ふね'], [138, '1874', 'たね'], [190, '1876', 'ちば'], [242, '1900', 'きかい'], [290, '1952', 'ひんしゅ']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, C.blue, C.green, C.orange, C.red, C.yellow][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['pnt-h-look'] = {
    alt: 'みせで からつき らっかせいの ふくろを 2つ ならべて、うらの さんちや ひんしゅの なまえを くらべる',
    svg: `${bag(90, 90, 'さんちは？')}${bag(230, 90, 'ひんしゅは？', '#e8eed8')}${T(160, 96, '？', 'tx-b')}
      ${cap('ふくろの うらを くらべよう')}`,
  };

  // ---------- ことば（pnt-w-） ----------
  F['peanut-words'] = {
    alt: 'らっかせい、なんきんまめ、ピーナッツ。おなじ まめに いくつもの なまえ',
    svg: `${pod(160, 100, 1.4)}${say(20, 26, 100, 34, 'らっかせい', 120, 80)}${say(210, 26, 100, 34, 'ピーナッツ', 200, 80)}${say(110, 140, 110, 34, 'なんきんまめ')}
      `,
  };
  F['pnt-w-rakka'] = {
    alt: '「らっかせい」は、はなの あと つちに もぐって みが できる ことから',
    svg: `${ground(120, 60)}${flower(70, 50, 1.2)}<path d="M74 60Q96 90 104 136" style="fill:none;stroke:${PEG};stroke-width:3"/>${pod(112, 150, 0.55, 20)}
      ${T(230, 50, 'らっ か せい', 'tx-b')}${T(196, 82, 'おちる', 'tx-s')}${T(230, 82, 'はな', 'tx-s')}${T(266, 82, 'うまれる', 'tx-s')}
      ${cap('はな → つち → み')}`,
  };
  F['pnt-w-nankin'] = {
    alt: '「なんきん」は ちゅうごくから きた ものに つける ことば。なんきんまめ、なんきんまい。めずらしい ものや ちいさい ものにも',
    svg: `${chip(70, 70, 'なんきん', '#f3d9c2', 36, 'tx')}${A('M110 70H140')}
      ${T(220, 56, 'ちゅうごくから きた', 'tx-s')}${T(220, 80, 'なんきんまめ・なんきんまい', 'tx-s')}
      ${T(220, 126, 'めずらしい・ちいさい', 'tx-s')}${T(220, 150, 'なんきんだま', 'tx-s')}${A('M110 90L140 130')}
      ${cap('「なんきん」は ちゅうごくから')}`,
  };
  F['pnt-w-fuji'] = {
    alt: '1697ねんの ほんでは、ふじまめの ことも「なんきんまめ」と よんで いた',
    svg: `<rect x="30" y="40" width="80" height="100" rx="4" style="fill:#e8dcc0;stroke:${C.brown};stroke-width:2"/>${T(70, 160, '1697ねん', 'tx-s')}
      <path d="M150 70q40 -20 70 10q-30 30 -70 -10z" style="fill:#9a7ab8"/><path d="M160 110q40 -20 70 10q-30 30 -70 -10z" style="fill:#9a7ab8"/>${T(250, 70, 'ふじまめ', 'tx-s')}${pod(270, 130, 0.6)}${T(270, 160, 'らっかせい', 'tx-s')}
      ${cap('べつの まめにも おなじ なまえ')}`,
  };
  F['pnt-w-names'] = {
    alt: 'ナンキンマメ、ジマメ、ピーナッツ。どれも おなじ しょくぶつ',
    svg: `${pod(160, 120, 1.1)}${chip(60, 50, 'ナンキンマメ', '#f3d9c2', 40)}${chip(160, 42, 'ジマメ', '#ead8b8', 34)}${chip(260, 50, 'ピーナッツ', '#cfe5c8', 40)}
      ${A('M80 84L130 108')}${A('M160 78V96')}${A('M240 84L190 108')}
      ${cap('どれも おなじ まめ')}`,
  };
  F['pnt-w-peanut'] = {
    alt: '1807ねんから ピーナッツ。そのまえは グラウンドナッツ（じめんの きのみ）や グラウンドピー（じめんの まめ）',
    svg: `${yearTag(70, 40, '1769')}${T(70, 80, 'グラウンドピー', 'tx-s')}${T(70, 100, 'グラウンドナッツ', 'tx-s')}${T(70, 124, 'じめんの まめ', 'tx-s')}
      ${A('M140 90H180')}${yearTag(250, 40, '1807')}${T(250, 90, 'ピーナッツ', 'tx')}${pod(250, 130, 0.6)}
      ${cap('じめんの まめ から ピーナッツへ')}`,
  };
  F['pnt-w-pease'] = {
    alt: 'まめは もとは ピーズ。さいごの エスが「たくさん」の いみと まちがえられて、ピーに なった',
    svg: `${T(80, 70, 'ピーズ', 'tx-b')}${T(80, 100, '（もとの かたち）', 'tx-s')}${A('M136 70H176')}${T(240, 70, 'ピー', 'tx-b')}
      ${[0, 1, 2].map(i => `<circle cx="${50 + i * 26}" cy="140" r="10" style="fill:#8fbf6a"/>`).join('')}${T(160, 144, '？', 'tx')}<circle cx="240" cy="140" r="10" style="fill:#8fbf6a"/>
      ${cap('「たくさん」と まちがえて')}`,
  };
  F['pnt-w-goober'] = {
    alt: 'アメリカ みなみぶの グーバーは アフリカの バントゥーの ことばから',
    svg: `${chip(70, 80, 'アフリカ', '#f3d9c2', 34)}${ship(160, 96, 0.7)}${A('M196 80H222')}${chip(262, 80, 'グーバー', SHELL, 36, 'tx-s')}
      ${T(70, 136, 'バントゥーの', 'tx-s')}${T(70, 154, 'ことば', 'tx-s')}${T(262, 136, 'アメリカ', 'tx-s')}
      ${cap('アフリカの ことばから')}`,
  };
  F['pnt-w-gallery'] = {
    alt: 'ピーナッツは「わずかな おかね」の いみにも。やすい てんじょうの せきを ピーナッツギャラリーと よんだ',
    svg: `<rect x="30" y="30" width="160" height="130" rx="6" style="fill:#f0e2c8"/><rect x="40" y="40" width="140" height="30" style="fill:${C.red}"/>${T(110, 60, 'てんじょうの せき', 'tx-w')}${[0, 1, 2, 3, 4].map(i => `<circle cx="${56 + i * 26}" cy="110" r="9" style="fill:${C.gray}"/>`).join('')}
      ${[0, 1, 2].map(i => `<circle cx="${236 + i * 14}" cy="${80 + i * 6}" r="10" style="fill:${C.yellow};stroke:#c9a030;stroke-width:2"/>`).join('')}${T(250, 130, 'わずかな', 'tx-s')}${T(250, 148, 'おかね', 'tx-s')}
      ${cap('やすい もの の たとえ')}`,
  };
  F['pnt-w-look'] = {
    alt: 'からつき、うすかわつき、バターピーナッツの ふくろを ならべ、なまえを くらべる',
    svg: `${bag(60, 86, 'らっかせい？')}${bag(160, 86, 'ピーナッツ？', '#e8eed8')}${bag(260, 86, 'なんきんまめ？', '#f3d9c2')}
      ${cap('ふくろの なまえを かぞえよう')}`,
  };
})();
