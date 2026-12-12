// しょうぼうしゃ（きほん ftb-・みず ftw-・はしご ftl-・れきし fth-）の絵。部品は figures-kit2.js。（あかい わけは figures-town6.js の fire-truck-red）
// 色の約束：しょうぼうしゃ＝しゅいろ、みず＝みずいろ、あわ＝しろ、たてもの＝はいいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, sub, box, kid, adult, chip, bar, ok, ng } = window.AHA_KIT2;
  const RED = '#d9442e', WATER = '#6fb3d9', FOAM = '#f4f6f8', BLD = '#b8bec4', WIN = '#e8eef2', GOLD = '#c9a06a';
  const wheel = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#333"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" style="fill:#999"/>`;
  // きほんの くるま（よこむき・みぎが まえ）
  const truck = (x, y, s = 1, col = RED, top = '') => `<g transform="translate(${x} ${y}) scale(${s})">${top}<rect x="-70" y="-30" width="100" height="50" rx="6" style="fill:${col}"/><path d="M30 -20H56L70 0V20H30Z" style="fill:${col}"/><rect x="38" y="-14" width="18" height="14" rx="2" style="fill:#d6ecf5"/><rect x="40" y="-28" width="14" height="8" rx="3" style="fill:#ff4040"/>${wheel(-46, 22)}${wheel(46, 22)}<rect x="-60" y="-4" width="80" height="6" style="fill:#ffffff;opacity:.85"/></g>`;
  const ladderTop = `<path d="M-66 -38H24M-66 -32H24" style="stroke:#c8c8c8;stroke-width:3"/><path d="M-60 -38V-32M-40 -38V-32M-20 -38V-32M0 -38V-32M20 -38V-32" style="stroke:#c8c8c8;stroke-width:2"/>`;
  const tankTop = `<rect x="-64" y="-46" width="84" height="18" rx="8" style="fill:#c23a26"/>`;
  const water = (d, w = 5) => `<path d="${d}" style="fill:none;stroke:${WATER};stroke-width:${w};stroke-linecap:round;stroke-dasharray:2 7"/>`;
  const hose = d => `<path d="${d}" style="fill:none;stroke:#e9e2c8;stroke-width:5;stroke-linecap:round"/>`;
  const building = (x, y, w, floors, fh = 12) => `<rect x="${x}" y="${y - floors * fh}" width="${w}" height="${floors * fh}" style="fill:${BLD}"/>` + Array.from({ length: floors }, (_, i) => `<rect x="${x + 6}" y="${y - (i + 1) * fh + 3}" width="${w - 12}" height="${fh - 6}" style="fill:${WIN}"/>`).join('');
  const hydrant = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-10" y="-30" width="20" height="30" rx="4" style="fill:${RED}"/><rect x="-14" y="-36" width="28" height="8" rx="3" style="fill:${RED}"/><circle cx="0" cy="-16" r="4" style="fill:#ffffff"/></g>`;
  const foam = (x, y, n = 6) => Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 3) * 14}" cy="${y + Math.floor(i / 3) * 12}" r="9" style="fill:${FOAM};stroke:#c8d0d6"/>`).join('');

  // ---------- きほん ----------
  F['fire-truck-basics'] = {
    alt: 'しょうぼうしゃには、ポンプしゃ、はしごしゃ、きゅうじょこうさくしゃ など、やくめの ちがう くるまが ある',
    svg: `${truck(70, 70, 0.6)}${T(70, 120, 'ポンプしゃ', 'tx-s')}${truck(160, 70, 0.6, RED, ladderTop)}${T(160, 120, 'はしごしゃ', 'tx-s')}${truck(250, 70, 0.6, RED, `<rect x="-60" y="-44" width="30" height="14" style="fill:#555"/>`)}${T(250, 120, 'きゅうじょ', 'tx-s')}${sub('やくめの ちがう しょうぼうしゃ', 180)}`,
  };
  F['ftb-pump'] = {
    alt: 'ポンプしゃは、しょうかせんなどから みずを すって、ホースで ほうすいする きほんの しょうぼうしゃ',
    svg: `${hydrant(40, 150)}${hose('M50 140Q80 150 100 130')}${truck(150, 120, 0.8)}${hose('M200 110Q240 90 250 70')}${water('M252 66Q280 40 300 50')}${sub('すって、ほうすい', 192)}`,
  };
  F['ftb-ladder'] = {
    alt: 'はしごしゃは、たかい ビルに とりのこされた ひとを たすけたり、うえから ひを けしたり する',
    svg: `${building(230, 170, 70, 11)}${truck(90, 150, 0.7, RED)}<path d="M100 124L222 46" style="stroke:#c8c8c8;stroke-width:6"/><rect x="214" y="34" width="20" height="14" style="fill:${GOLD}"/>${sub('たかい ところへ', 192)}`,
  };
  F['ftb-chem'] = {
    alt: 'かがくしゃは、みずでは けせない あぶらなどの かじを、あわで けす',
    svg: `${truck(90, 110, 0.8)}${hose('M140 100Q180 90 200 110')}<path d="M220 150Q240 120 260 150Q280 120 300 150Z" style="fill:#f08a3c"/>${foam(222, 118)}${foam(258, 124)}${sub('あわで けす', 192)}`,
  };
  F['ftb-rescue'] = {
    alt: 'きゅうじょこうさくしゃは、まえに ウインチ、うしろに クレーンが あり、ひとを たすける どうぐを やく 100しゅるい のせて いる',
    svg: `${truck(160, 110, 1.1)}<path d="M84 76L60 40L40 40" style="fill:none;stroke:#555;stroke-width:5"/><path d="M40 40V70" style="stroke:#555;stroke-width:2"/><circle cx="242" cy="118" r="8" style="fill:#555"/>${T(60, 30, 'クレーン', 'tx-s')}${T(270, 100, 'ウインチ', 'tx-s')}${sub('どうぐ やく 100しゅるい', 192)}`,
  };
  F['ftb-look'] = {
    alt: 'みてみよう。しょうぼうしょの まえを とおったら、どんな しょうぼうしゃが あるか みてみる',
    svg: `<rect x="40" y="40" width="200" height="110" rx="4" style="fill:#e8e2d6"/><rect x="60" y="70" width="70" height="80" style="fill:#d8d0c2"/><rect x="150" y="70" width="70" height="80" style="fill:#d8d0c2"/>${truck(95, 128, 0.45)}${truck(185, 128, 0.45, RED, ladderTop)}${kid(280, 90, 0.9)}${sub('しょうぼうしょを のぞいて みよう', 192)}`,
  };

  // ---------- みず ----------
  F['fire-truck-water'] = {
    alt: 'ポンプしゃは みずを つんで いない。どうろの しょうかせんや ぼうかすいそうから みずを すいあげる',
    svg: `<rect x="0" y="150" width="320" height="10" style="fill:#c8c0b0"/><rect x="20" y="160" width="60" height="30" style="fill:${WATER};opacity:.6"/>${T(50, 182, 'みず', 'tx-s')}${hose('M50 160V130Q60 110 110 118')}${A('M80 140V124')}${truck(190, 122, 0.9)}${sub('みずは したから もらう', 198)}`,
  };
  F['ftw-pump'] = {
    alt: 'ポンプは いっぷんかんに さいだい 2000リットルの みずを おくりだせる',
    svg: `${truck(80, 110, 0.8)}${hose('M130 100Q170 80 190 70')}${water('M194 66Q240 30 300 60', 7)}${T(240, 120, '1ぷんに', 'tx-s')}${T(240, 142, 'さいだい 2000リットル', 'tx-s')}${sub('いきおいよく ほうすい', 192)}`,
  };
  F['ftw-tank'] = {
    alt: 'タンクしゃは みずを つんで いるので、ついたら すぐに ほうすい できる',
    svg: `${truck(120, 110, 1.1, RED, tankTop)}<rect x="56" y="70" width="80" height="12" rx="6" style="fill:${WATER}"/>${T(100, 60, 'みずを つんで いる', 'tx-s')}${water('M200 80Q250 40 300 70')}${sub('ついたら すぐ', 192)}`,
  };
  F['ftw-big'] = {
    alt: 'すいそうしゃは みずを 10トン（10000リットル）つめる。しょうかせんの すくない ところや こうそくどうろで つかう',
    svg: `<g transform="translate(160 110) scale(1.4)"><rect x="-90" y="-34" width="110" height="52" rx="20" style="fill:#c23a26"/><path d="M24 -24H46L60 -4V18H24Z" style="fill:${RED}"/><rect x="30" y="-18" width="16" height="12" rx="2" style="fill:#d6ecf5"/>${wheel(-66, 22, 9)}${wheel(-40, 22, 9)}${wheel(42, 22, 9)}</g>${T(130, 112, '10トン', 'tx')}${sub('みずを たっぷり つむ', 192)}`,
  };
  F['ftw-look'] = {
    alt: 'みてみよう。みちで「しょうかせん」の ひょうしきや ふたを さがす',
    svg: `<path d="M90 160V60" style="stroke:#888;stroke-width:4"/><circle cx="90" cy="50" r="24" style="fill:${RED}"/>${T(122, 40, 'しょうかせん', 'tx-s', 'start')}<ellipse cx="170" cy="164" rx="34" ry="10" style="fill:#8a8f94"/>${kid(260, 90, 0.9)}${sub('みちで さがして みよう', 192)}`,
  };

  // ---------- はしご ----------
  F['fire-truck-ladder'] = {
    alt: 'はしごしゃは、はしごを ななめに のばして、さきの かご（バスケット）を たかい まどまで とどける',
    svg: `${building(220, 172, 80, 12)}${truck(80, 152, 0.75, RED)}<path d="M96 126L206 40" style="stroke:#c8c8c8;stroke-width:7"/><path d="M96 126L206 40" style="stroke:#9a9a9a;stroke-width:1;stroke-dasharray:3 6"/><rect x="198" y="28" width="22" height="16" style="fill:${GOLD}"/>${T(150, 24, 'かご', 'tx-s')}${A('M168 28H194')}`,
  };
  F['ftl-height'] = {
    alt: '30メートルの はしごは 9かいくらい、50メートルの はしごは 15かいくらいまで とどく',
    svg: `${building(70, 176, 50, 9)}${building(200, 176, 50, 15, 10)}${T(95, 42, '30メートル', 'tx-s')}${T(95, 60, '9かいくらい', 'tx-s')}${T(225, 16, '50メートル：15かいくらい', 'tx-s')}<path d="M10 176H310" style="stroke:#888;stroke-width:2"/>`,
  };
  F['ftl-people'] = {
    alt: 'かごに のる ひとが おおいと、はしごを のばせる ながさが みじかく なる。2にんで 20.2メートル、4にんで 16メートル、5にんで 12.2メートル（さっぽろしの はしごしゃの れい）',
    svg: `${bar(110, 40, 202 * 0.6, 24, RED, '2にん', '20.2メートル')}${bar(110, 84, 160 * 0.6, 24, RED, '4にん', '16メートル')}${bar(110, 128, 122 * 0.6, 24, RED, '5にん', '12.2メートル')}${sub('のる ひとが おおいと みじかい', 192)}`,
  };
  F['ftl-water'] = {
    alt: 'はしごに そって みずの くだが あり、ホースを つなぐと かごから ほうすい できる',
    svg: `${truck(70, 152, 0.7, RED)}<path d="M84 126L194 50" style="stroke:#c8c8c8;stroke-width:7"/><path d="M90 130L200 54" style="stroke:${WATER};stroke-width:3"/><rect x="186" y="38" width="22" height="16" style="fill:${GOLD}"/>${water('M210 44Q260 40 290 90')}${T(140, 70, 'みずの くだ', 'tx-s')}${sub('かごから ほうすい', 192)}`,
  };
  F['ftl-look'] = {
    alt: 'みてみよう。まちで はしごしゃを みたら、はしごの さきの かごを さがす',
    svg: `${truck(120, 130, 1, RED, ladderTop)}${kid(260, 90, 0.9)}${sub('はしごしゃを みつけたら', 192)}`,
  };

  // ---------- れきし ----------
  F['fire-truck-history'] = {
    alt: 'しょうぼうの ポンプの うつりかわり：えどじだいの りゅうどすい、めいじの じょうきポンプ、そして じどうしゃへ',
    svg: `${chip(56, 90, 'りゅうどすい', '#e8d9bf', 46)}${chip(160, 90, 'じょうき', '#d9d9d9', 40)}${chip(264, 90, 'じどうしゃ', '#f2c2b8', 46)}${A('M104 90H118')}${A('M202 90H216')}${T(56, 150, 'えど', 'tx-s')}${T(160, 150, 'めいじ', 'tx-s')}${T(264, 150, 'めいじの おわり〜', 'tx-s')}${sub('ポンプの うつりかわり', 192)}`,
  };
  F['fth-ryudosui'] = {
    alt: 'りゅうどすいは、りゅうが みずを はくように みえたので その なまえに なったと いわれる。1764ねん、えどの まちびけしに くばられた',
    svg: `<rect x="60" y="100" width="90" height="56" rx="4" style="fill:#a8743a"/><path d="M70 100V80H140V100" style="fill:none;stroke:#7a5428;stroke-width:5"/><path d="M105 80V60L150 40" style="fill:none;stroke:#7a5428;stroke-width:5"/>${water('M154 38Q220 20 290 60', 6)}${T(230, 110, 'りゅうが みずを', 'tx-s')}${T(230, 130, 'はくよう', 'tx-s')}${sub('1764ねん えどの まちに', 192)}`,
  };
  F['fth-steam'] = {
    alt: '1870ねんに イギリスから じょうきポンプが はいって きた。1884ねんには、うまが ひく じょうきポンプが りゅうどすいに かわった',
    svg: `<g transform="translate(180 110)"><rect x="-40" y="-20" width="70" height="36" style="fill:${RED}"/><rect x="-24" y="-60" width="22" height="40" rx="6" style="fill:#555"/><path d="M-13 -64q-8 -10 0 -18q8 -8 0 -16" style="fill:none;stroke:#bbb;stroke-width:4"/>${wheel(-24, 26, 14)}${wheel(18, 26, 14)}</g><g transform="translate(70 110)"><ellipse cx="0" cy="0" rx="34" ry="16" style="fill:#8a5a3a"/><path d="M26 -6L44 -30" style="stroke:#8a5a3a;stroke-width:12;stroke-linecap:round"/><path d="M-20 10V40M-6 12V40M8 12V40M22 10V40" style="stroke:#8a5a3a;stroke-width:5"/></g><path d="M104 104H140" style="stroke:#555;stroke-width:3"/>${sub('うまが ひく じょうきポンプ', 192)}`,
  };
  F['fth-car'] = {
    alt: '1911ねん、おおさかふが ドイツから しょうぼうポンプじどうしゃを かった。1917ねん、とうきょうも アメリカから かった',
    svg: `<g transform="translate(160 100) scale(1.2)"><rect x="-70" y="-10" width="100" height="26" rx="4" style="fill:${RED}"/><path d="M30 -2H60V16H30Z" style="fill:${RED}"/><path d="M-10 -10V-30H20V-10" style="fill:none;stroke:#555;stroke-width:3"/><circle cx="-60" cy="-2" r="7" style="fill:${GOLD}"/>${wheel(-44, 20, 12)}${wheel(44, 20, 12)}</g>${T(160, 170, '1911ねん ドイツ、1917ねん アメリカから', 'tx-s')}${sub('ポンプじどうしゃが きた', 192)}`,
  };
  F['fth-1939'] = {
    alt: '1899ねんに くにで さいしょの じょうきポンプが つくられ、1939ねんには くにで しょうぼうポンプじどうしゃを つくりはじめた',
    svg: `${chip(90, 90, '1899', '#d9d9d9', 34)}${chip(230, 90, '1939', '#f2c2b8', 34)}${A('M128 90H192')}${T(90, 146, 'じょうきポンプ', 'tx-s')}${T(230, 146, 'ポンプじどうしゃ', 'tx-s')}${sub('にほんで つくれる ように', 192)}`,
  };
  F['fth-look'] = {
    alt: 'みてみよう。むかしの しょうぼうポンプの しゃしんを さがして、いまの しょうぼうしゃと くらべる',
    svg: `<rect x="30" y="50" width="110" height="90" rx="4" style="fill:#e8e2d6;stroke:#a89c86"/><rect x="60" y="96" width="50" height="26" style="fill:#a8743a"/>${T(85, 80, 'むかし', 'tx-s')}${truck(220, 110, 0.7)}${T(220, 80, 'いま', 'tx-s')}${sub('くらべて みよう', 192)}`,
  };
})();
