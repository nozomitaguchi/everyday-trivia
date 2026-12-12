// てつぼう（きほん ibb-・つめたい ibc-・きょうぎ ibg-・れきし ibh-）の絵。部品は figures-kit2.js。（てつくさい えは figures-town6.js の ib-）
// 色の約束：てつぼう＝はいいろ、て＝はだいろ、ねつ＝オレンジの なみ、マット＝あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow, clock } = window.AHA_KIT2;
  const METAL = '#8b9aa3', POST = '#c9634e', MAT = '#6a98bd', HEAT = '#e09d62', WOOD = '#c9a06a';
  const ironbar = (x, y, w = 160, h = 90) => `<g transform="translate(${x} ${y})"><path d="M${-w / 2} 0V${h}M${w / 2} 0V${h}" style="stroke:${POST};stroke-width:8"/><path d="M${-w / 2} 0H${w / 2}" style="stroke:${METAL};stroke-width:6;stroke-linecap:round"/></g>`;
  const mat = (x, y, w = 140) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="4" style="fill:${MAT}"/>`;
  // ぶらさがる こども（てつぼうの したに）
  const hang = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0V24M8 0V24" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>${face(0, 40, 0.9)}<rect x="-14" y="56" width="28" height="34" rx="10" style="fill:${C.shirt}"/><rect x="-12" y="86" width="10" height="20" rx="4" style="fill:${C.pants}"/><rect x="2" y="86" width="10" height="20" rx="4" style="fill:${C.pants}"/></g>`;
  const heatwave = (x, y, n = 3) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 12} ${y}q4 -8 0 -16t0 -16" style="fill:none;stroke:${HEAT};stroke-width:3"/>`).join('');

  // ---------- きほん ----------
  F['iron-bar-basics'] = {
    alt: 'てつぼうは、がっこうの たいいくの「きかいうんどう」の ひとつ。ぶらさがったり、まわったり する',
    svg: `${ironbar(160, 40, 180, 130)}${hang(130, 40, 1)}${mat(160, 168, 200)}${sub('てつぼう うんどう', 192)}`,
  };
  F['ibb-play'] = {
    alt: 'てつぼうの あそび：ツバメ、ふとんほし、こうもり、あしぬきまわり',
    svg: `${chip(60, 80, 'ツバメ', '#e6eef0', 30)}${chip(130, 140, 'ふとんほし', '#e6eef0', 36)}${chip(200, 80, 'こうもり', '#e6eef0', 32)}${chip(270, 140, 'あしぬき', '#e6eef0', 32)}`,
  };
  F['ibb-futon'] = {
    alt: 'ふとんほし：てつぼうに おなかで ひっかかって、からだを まえに ぶらさげる',
    svg: `${ironbar(160, 70, 180, 100)}<g transform="translate(160 70)"><rect x="-14" y="-6" width="28" height="18" rx="8" style="fill:${C.shirt}"/><path d="M-10 10L-20 50M10 10L20 50" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>${face(-4, 64, 0.8)}<path d="M8 -4L30 -30M14 -4L36 -24" style="stroke:${C.pants};stroke-width:8;stroke-linecap:round"/></g>${sub('ふとんほし', 192)}`,
  };
  F['ibb-skills'] = {
    alt: 'わざの れい：まえまわりおり、さかあがり、ひざかけあがり',
    svg: `${chip(70, 90, 'まえまわり', '#f6dcc0', 34)}${chip(160, 90, 'さかあがり', '#f6dcc0', 34)}${chip(250, 90, 'ひざかけ', '#f6dcc0', 34)}${sub('てつぼうの わざ', 180)}`,
  };
  F['ibb-sakaagari'] = {
    alt: 'さかあがりは、からだを もちあげながら てつぼうに ひきつけて まわる',
    svg: `${ironbar(160, 60, 160, 110)}<path d="M120 140Q100 60 160 56Q210 60 200 110" style="fill:none;stroke:${C.gray};stroke-width:3;stroke-dasharray:6 5"/>${A('M196 100L200 112')}${kid(110, 110, 0.6)}${sub('ひきつけて まわる', 192)}`,
  };
  F['ibb-mat'] = {
    alt: 'あんぜんの ために、てつぼうの したに マットを しく',
    svg: `${ironbar(160, 50, 180, 120)}${mat(160, 156, 200)}${ok(260, 60, 14)}${sub('したに マット', 192)}`,
  };
  F['ibb-look'] = {
    alt: 'みてみよう。こうえんの てつぼうで、ツバメや ふとんほしを やって みる',
    svg: `${ironbar(110, 60, 120, 110)}${kid(240, 70, 1)}${sub('こうえんで やって みよう', 192)}`,
  };

  // ---------- つめたい ----------
  F['iron-bar-cold'] = {
    alt: 'ふゆの てつぼうが つめたいのは、てつが てから ねつを どんどん うばうから',
    svg: `${ironbar(160, 90, 200, 70)}<g transform="translate(160 86)"><rect x="-16" y="-12" width="32" height="24" rx="8" style="fill:${C.skin}"/></g>${[0, 1, 2].map(i => `<path d="M${140 + i * 20} 100q-4 10 0 20" class="arw" style="stroke:${HEAT}"/>`).join('')}${T(160, 40, 'ひやっ！', 'tx')}${sub('ての ねつが にげる', 192)}`,
  };
  F['ibc-same'] = {
    alt: 'おなじ ばしょに ある てつと きは、おなじ おんど。でも さわると てつの ほうが つめたく かんじる',
    svg: `<rect x="40" y="80" width="100" height="20" rx="8" style="fill:${METAL}"/>${T(90, 130, 'てつ', 'tx-s')}<rect x="180" y="80" width="100" height="20" rx="8" style="fill:${WOOD}"/>${T(230, 130, 'き', 'tx-s')}${T(160, 60, 'おなじ おんど', 'tx-s')}${sub('さわると ちがう', 186)}`,
  };
  F['ibc-steal'] = {
    alt: 'つめたいと かんじるのは、さわった ての ねつが うばわれる こと',
    svg: `<rect x="60" y="60" width="90" height="70" rx="20" style="fill:${C.skin}"/>${A('M160 96H220')}${heatwave(170, 80, 3)}<rect x="230" y="80" width="60" height="30" rx="8" style="fill:${METAL}"/>${sub('ねつが うつる', 186)}`,
  };
  F['ibc-rate'] = {
    alt: 'きんぞくは ねつを つたえやすい。きや プラスチックは きんぞくの 100ぶんの 1いか',
    svg: `${bar(120, 70, 180, 28, METAL, 'きんぞく', '')}${bar(120, 120, 4, 28, WOOD, 'き', 'とても すくない')}${sub('ねつの つたえやすさ', 186)}`,
  };
  F['ibc-summer'] = {
    alt: 'なつの ひなたの てつぼうは、すぐに あつく なる',
    svg: `${sun(60, 50, 20)}${ironbar(190, 80, 160, 90)}${heatwave(170, 70, 3)}${sub('なつは あつい', 192)}`,
  };
  F['ibc-look'] = {
    alt: 'みてみよう。さむい ひに、てつぼうと きの ベンチを さわって くらべる',
    svg: `${ironbar(90, 70, 100, 90)}<rect x="190" y="110" width="110" height="16" rx="4" style="fill:${WOOD}"/><path d="M200 126V160M290 126V160" style="stroke:${WOOD};stroke-width:8"/>${sub('てつと き、さわって くらべよう', 192)}`,
  };

  // ---------- きょうぎ ----------
  F['iron-bar-gym'] = {
    alt: 'たいそうきょうぎの てつぼうは、ゆかから 280センチ、ながさ 240センチ、ぼうの ふとさ 2.8センチ',
    svg: `${ironbar(160, 40, 200, 140)}${T(160, 30, '240センチ', 'tx-s')}<path d="M276 40V180" style="stroke:${C.gray};stroke-dasharray:4 4"/>${T(296, 110, '280', 'tx-s')}${mat(160, 168, 220)}`,
  };
  F['ibg-thick'] = {
    alt: 'ぼうの ふとさは 2.8センチ',
    svg: `<circle cx="120" cy="96" r="28" style="fill:${METAL}"/>${T(120, 150, '2.8センチ', 'tx-s')}<rect x="180" y="70" width="90" height="50" rx="20" style="fill:${C.skin}"/>${sub('ぼうの ふとさ', 186)}`,
  };
  F['ibg-steel'] = {
    alt: 'ぼうは しなる。いろは みがいた はがね（スチール）の いろの まま',
    svg: `<rect x="40" y="80" width="240" height="24" rx="12" style="fill:${METAL}"/><rect x="40" y="88" width="240" height="8" style="fill:#c8d2d8"/>${T(160, 140, 'はがね', 'tx-s')}${sub('しなる はがねいろの ぼう', 186)}`,
  };
  F['ibg-grip'] = {
    alt: 'せんしゅは かわの プロテクター（グリップ）を てに つける',
    svg: `<rect x="100" y="60" width="90" height="80" rx="20" style="fill:${C.skin}"/><rect x="110" y="70" width="70" height="60" rx="10" style="fill:#a7764a"/>${T(250, 100, 'かわ', 'tx-s')}${sub('てを まもる', 186)}`,
  };
  F['ibg-look'] = {
    alt: 'みてみよう。たいそうの しあいの えいぞうで、てつぼうの たかさを こうえんの てつぼうと くらべる',
    svg: `${ironbar(90, 40, 100, 140)}${ironbar(230, 110, 80, 70)}${sub('たかさを くらべよう', 192)}`,
  };

  // ---------- れきし ----------
  F['iron-bar-history'] = {
    alt: '1793ねんに ドイツの グーツムーツが たいそうの きょうかしょを かき、1811ねんに ヤーンが はじめての てつぼうを つくった',
    svg: `${adult(70, 40, 1)}${T(70, 186, 'グーツムーツ', 'tx-s')}${ironbar(160, 70, 60, 90)}${adult(250, 40, 1, { shirt: '#5b6770' })}${T(250, 186, 'ヤーン', 'tx-s')}`,
  };
  F['ibh-ancient'] = {
    alt: 'むかしの ギリシャや ローマでも、きょくげいしが ぼうを つかって いた',
    svg: `<path d="M60 160V60H260V160" style="fill:none;stroke:#c9b48a;stroke-width:10"/>${hang(160, 60, 0.9)}${sub('むかしの きょくげい', 192)}`,
  };
  F['ibh-book'] = {
    alt: '1793ねん、グーツムーツは『わかものの ための たいそう』と いう ほんを かいた',
    svg: `<rect x="90" y="40" width="110" height="130" rx="4" style="fill:#8a5a34"/><rect x="100" y="50" width="90" height="110" style="fill:#f2efe6"/>${ironbar(145, 90, 50, 40)}${T(260, 100, '1793ねん', 'tx-s')}`,
  };
  F['ibh-jahn'] = {
    alt: '1811ねん、ヤーンは ベルリンの ハーゼンハイデに たいそうじょうを ひらき、はじめての てつぼうを つくった',
    svg: `${ironbar(90, 70, 80, 100)}${ironbar(190, 80, 80, 90)}${kid(270, 80, 0.8)}${sub('1811ねん ベルリン', 192)}`,
  };
  F['ibh-1896'] = {
    alt: '1896ねんの だい1かい オリンピック（アテネ）で、てつぼうの しあいが あった。ドイツの ヴァインゲルトナーが かち、2いも ドイツの フラトー',
    svg: `<path d="M100 30L120 80M140 30L120 80" style="stroke:#6a98bd;stroke-width:8"/><circle cx="120" cy="100" r="26" style="fill:#e5b844"/><circle cx="120" cy="100" r="16" style="fill:none;stroke:#c99a2e;stroke-width:3"/>${ironbar(230, 60, 80, 90)}${T(160, 160, '1896ねん アテネ', 'tx-s')}${sub('1い・2い ドイツ', 186)}`,
  };
  F['ibh-look'] = {
    alt: 'みてみよう。おうちの ひとに、こどもの ころ てつぼうで どんな わざを したか きく',
    svg: `${adult(90, 40, 1)}${kid(210, 70, 1)}${sub('むかしの てつぼうの はなし', 192)}`,
  };

  // ---------- みがきで たした え ----------
  F['ibb-hang'] = {
    alt: 'こうえんの てつぼうは、ぶらさがったり まわったり する あそびの どうぐ。ぶらさがるには にぎる ちからが いる',
    svg: `${ironbar(160, 50, 140, 120)}${hang(160, 50, 1)}${T(260, 80, 'にぎる ちから', 'tx-s')}${sub('ぶらさがる あそび', 192)}`,
  };
  F['ibb-risk'] = {
    alt: 'じぶんで きけんを はんだん できる ちいさな「リスク」は あそびで まなべる。はんだん できない「ハザード」は おとなが とりのぞく',
    svg: `${chip(90, 90, 'リスク', '#dfe9f2', 44)}${T(90, 160, 'じぶんで はんだん', 'tx-s')}${chip(230, 90, 'ハザード', '#f3d0c8', 44)}${T(230, 160, 'おとなが とりのぞく', 'tx-s')}`,
  };
  F['ibb-steps'] = {
    alt: 'さかあがりは、ほじょ さかあがりなどの きほんの わざが できてから ちょうせんする わざ',
    svg: `${flow(['ほじょ', 'さかあがり'], 90, 100, 120, 40)}${sub('きほんの つぎに ちょうせん', 180)}`,
  };
  F['ibc-570'] = {
    alt: 'てつは きの やく 570ばい ねつを つたえやすい',
    svg: `${bar(90, 60, 200, 30, METAL, 'てつ', '80')}${bar(90, 110, 4, 30, WOOD, 'き', '0.14')}${sub('てつは きの やく 570ばい', 180)}`,
  };
  F['ibg-raise'] = {
    alt: 'しあいでは ぼうを 10センチ あげられる。したには 20センチの マットと、そのまわりに 10センチの マットを しく',
    svg: `${ironbar(160, 40, 160, 120)}${A('M260 70V40')}${T(286, 60, '+10', 'tx-s')}${mat(160, 160, 240)}${T(160, 192, 'マット 20センチ', 'tx-s')}`,
  };
  F['ibg-cable'] = {
    alt: 'てつぼうは ワイヤーで ゆかに ひっぱって とめる。とめる ばしょは たて 550センチ、よこ 400センチ',
    svg: `${ironbar(160, 50, 120, 110)}<path d="M100 50L30 170M220 50L290 170" style="stroke:${C.gray};stroke-width:2"/>${T(40, 186, 'ワイヤー', 'tx-s', 'start')}${sub('ゆかに ひっぱって とめる', 194)}`,
  };
  F['ibg-own'] = {
    alt: '1948ねんの オリンピックまでは、チームが じぶんたちの きぐを もってきても よかった',
    svg: `${ironbar(110, 60, 100, 100)}${kid(230, 70, 0.9)}${T(160, 40, '1948ねんまで', 'tx')}${sub('じぶんの きぐで よかった', 192)}`,
  };
  F['ibh-turnen'] = {
    alt: '1818ねんごろ、プロイセンには たいそうじょうが やく 100、たいそうを する ひとが やく 6000にん。1820ねんに たいそうは きんしされた',
    svg: `${chip(80, 80, '100かしょ', '#dfe9f2', 40)}${chip(180, 80, '6000にん', '#dfe9f2', 40)}${A('M222 80H250')}${ng(278, 80, 18)}${T(278, 130, '1820ねん', 'tx-s')}${sub('ひろがって、きんしされた', 180)}`,
  };
})();
