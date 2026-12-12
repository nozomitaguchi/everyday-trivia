// なっとう（きほん ntb-・つくりかた ntm-・れいぞうこ ntr-・れきし nth-）の絵。部品は figures-kit2.js。（ねばねばの えは figures-town6.js の nt-）
// 色の約束：だいず＝きいろっぽい ちゃいろ、なっとうきん＝みどりの つぶ、わら＝こがねいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow, clock } = window.AHA_KIT2;
  const BEAN = '#d9b26f', BEAND = '#a87a40', BUG = '#5aa36f', STRAW = '#d8b85a';
  const bean = (x, y, s = 1, col = BEAN) => `<ellipse cx="${x}" cy="${y}" rx="${11 * s}" ry="${8 * s}" style="fill:${col}"/><path d="M${x - 4 * s} ${y - 2 * s}q${4 * s} ${-3 * s} ${8 * s} 0" style="stroke:${BEAND};stroke-width:1.2;fill:none"/>`;
  const beans = (x, y, s = 1, col) => [[0, 0], [20, 4], [-18, 6], [6, 16], [-8, -12], [14, -12], [-24, -8]].map(([a, b]) => bean(x + a * s, y + b * s, s, col)).join('');
  const germ = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-4" width="20" height="8" rx="4" style="fill:${BUG}"/></g>`;
  const pack = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-26" width="80" height="52" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${beans(0, 4, 0.9)}</g>`;
  const straw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -50Q-30 0 -10 50H10Q30 0 14 -50Z" style="fill:${STRAW}"/>${[-8, 0, 8].map(t => `<path d="M${t} -46V46" style="stroke:#b8963c;stroke-width:1.5"/>`).join('')}<path d="M-16 -36H16M-16 36H16" style="stroke:#8a6a2a;stroke-width:3"/></g>`;
  const fridge = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-60" width="68" height="120" rx="8" style="fill:#eef2f4;stroke:${C.gray};stroke-width:2"/><path d="M-34 -16H34" style="stroke:${C.gray};stroke-width:2"/><path d="M24 -50V-28M24 -6V20" style="stroke:${C.gray};stroke-width:4;stroke-linecap:round"/></g>`;
  const pot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 -10H36V24Q36 36 24 36H-24Q-36 36 -36 24Z" style="fill:#8b9aa3"/><rect x="-40" y="-16" width="80" height="8" rx="4" style="fill:#6f7d86"/><path d="M-10 -26q4 -8 0 -16M6 -26q4 -8 0 -16" style="fill:none;stroke:#cfd8dc;stroke-width:3"/></g>`;

  // ---------- きほん ----------
  F['natto-basics'] = {
    alt: 'なっとうは、だいずを なっとうきんで はっこうさせた たべもの',
    svg: `${beans(70, 96, 1.2)}${T(70, 150, 'だいず', 'tx-s')}${T(130, 100, '＋', 'tx')}${germ(170, 90)}${germ(180, 106)}${T(176, 150, 'なっとうきん', 'tx-s')}${A('M210 96H230')}${pack(272, 96, 0.8)}`,
  };
  F['ntb-ferment'] = {
    alt: 'なっとうきんは、だいずの とうや アミノさんを たべて ふえる。これが はっこう',
    svg: `${bean(100, 96, 4)}${germ(80, 80)}${germ(120, 88)}${germ(96, 112)}${germ(130, 70)}${T(240, 90, 'たべて ふえる', 'tx-s')}${sub('はっこう', 186)}`,
  };
  F['ntb-straw'] = {
    alt: 'なっとうきんは、もともと いなわらに すむ さいきん',
    svg: `${straw(110, 96, 1.2)}${germ(110, 70)}${germ(116, 100)}${germ(104, 124)}${T(240, 96, 'いなわら', 'tx-s')}${sub('わらに すむ さいきん', 186)}`,
  };
  F['ntb-east'] = {
    alt: 'なっとうは、かんとう・とうほく・ほっかいどうなど ひがしにほんで よく たべられ、かんさいでは すくなめ',
    svg: `<path d="M240 30Q270 40 262 70L230 100L200 120L150 140L110 150L80 170L60 160L100 130L150 112L200 92L222 60Z" style="fill:#d7e4cf"/><path d="M240 30Q270 40 262 70L230 100L200 120L190 100L222 60Z" style="fill:${C.green};opacity:.7"/>${T(270, 120, 'ひがし', 'tx-s')}${T(90, 186, 'にし', 'tx-s')}`,
  };
  F['ntb-eat'] = {
    alt: 'なっとうは、からし、しょうゆや たれ、ねぎと いっしょに、ごはんに のせて たべる',
    svg: `<path d="M60 100Q60 150 120 150Q180 150 180 100Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${beans(120, 92, 0.9)}<path d="M100 82h8M124 78h8" style="stroke:${C.green};stroke-width:4"/>${chip(250, 70, 'からし', '#f3e3a0', 26)}${chip(250, 136, 'たれ', '#c9a98a', 26)}`,
  };
  F['ntb-look'] = {
    alt: 'みてみよう。なっとうを よく まぜて、なんかい まぜたら いとが ふえるか かぞえる',
    svg: `${pack(110, 96, 1.1)}<path d="M180 50L140 110" style="stroke:#c9a98a;stroke-width:4;stroke-linecap:round"/>${T(250, 96, 'なんかい？', 'tx')}${sub('まぜて かぞえよう', 186)}`,
  };

  // ---------- つくりかた ----------
  F['natto-making'] = {
    alt: 'なっとうの つくりかた：だいずを みずに つける → むす → なっとうきんを かける → あたためる → ひやす',
    svg: `${flow(['つける', 'むす', 'きん', 'あたため', 'ひやす'], 90, 36, 62, 26, ['#dcecf5', '#e6e6e6', '#cfe5d5', '#f6dcc0', '#e6eef0'])}${sub('なっとうが できるまで', 180)}`,
  };
  F['ntm-soak'] = {
    alt: 'だいずを みずに 12〜20じかん つけて、みずを すわせる',
    svg: `<rect x="60" y="80" width="120" height="70" rx="8" style="fill:#dcecf5;stroke:${C.gray};stroke-width:2"/>${beans(120, 116, 1)}${clock(250, 96, 28, 8, 0)}${T(250, 150, '12〜20じかん', 'tx-s')}`,
  };
  F['ntm-steam'] = {
    alt: 'みずを すった だいずを、やく 6じかん むす',
    svg: `${pot(110, 100, 1.4)}${clock(250, 96, 28, 6, 0)}${T(250, 150, 'やく 6じかん', 'tx-s')}`,
  };
  F['ntm-add'] = {
    alt: 'むした だいずに なっとうきんを かける',
    svg: `${beans(120, 120, 1.3)}<rect x="150" y="30" width="30" height="40" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2" transform="rotate(30 165 50)"/>${germ(140, 84, 0.7)}${germ(130, 96, 0.7)}${germ(150, 100, 0.7)}${sub('なっとうきんを かける', 186)}`,
  };
  F['ntm-warm'] = {
    alt: '40どで さいだい 24じかん あたためて はっこうさせる',
    svg: `<rect x="60" y="50" width="130" height="100" rx="10" style="fill:#f6dcc0;stroke:${C.gray};stroke-width:2"/>${pack(125, 100, 0.8)}${T(250, 80, '40ど', 'tx')}${T(250, 120, 'さいだい', 'tx-s')}${T(250, 138, '24じかん', 'tx-s')}`,
  };
  F['ntm-cool'] = {
    alt: 'さいごに ひやして、れいぞうこで さいだい 1しゅうかん ねかせると、いとが よく ひく ように なる',
    svg: `${fridge(100, 100, 1)}${pack(100, 60, 0.4)}${T(230, 90, 'ねかせると', 'tx-s')}${T(230, 110, 'いとが のびる', 'tx-s')}`,
  };
  F['ntm-look'] = {
    alt: 'みてみよう。なっとうの パックの ひょうじで、だいずと なっとうきんが はいって いるか みる',
    svg: `${pack(110, 96, 1.2)}<rect x="200" y="50" width="90" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray}"/><path d="M212 74h66M212 94h50M212 114h60" style="stroke:${C.gray};stroke-width:3"/>${sub('パックの ひょうじを みよう', 186)}`,
  };

  // ---------- れいぞうこ ----------
  F['natto-fridge'] = {
    alt: 'なっとうは、れいぞうこに いれないと はっこうが すすんで しまう',
    svg: `${fridge(90, 100, 1)}${ok(90, 30, 12)}${pack(230, 110, 0.8)}${sun(280, 50, 12)}${germ(210, 80, 0.7)}${germ(250, 76, 0.7)}${T(230, 160, 'はっこうが すすむ', 'tx-s')}`,
  };
  F['ntr-ship'] = {
    alt: 'メーカーは はっこうを ととのえて、ひやして みせに おくる。みせでも れいぞうで ならべる',
    svg: `<rect x="40" y="70" width="120" height="60" rx="6" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/><circle cx="70" cy="136" r="12" style="fill:#5b6770"/><circle cx="130" cy="136" r="12" style="fill:#5b6770"/>${T(100, 104, 'れいぞう', 'tx-s')}${A('M170 100H210')}${fridge(260, 100, 0.8)}${sub('ひやした まま はこぶ', 186)}`,
  };
  F['ntr-1962'] = {
    alt: '1962ねんに れいぞうこの ある いえが 3わりに なり、いえで なっとうを とって おける ように なった',
    svg: `${bar(110, 70, 30 * 4, 28, C.blue, 'れいぞうこ', 'やく 3わり')}${fridge(60, 140, 0.4)}${T(200, 140, '1962ねん', 'tx-s')}${sub('いえで とって おける', 186)}`,
  };
  F['ntr-look'] = {
    alt: 'みてみよう。なっとうの パックで、しょうみきげんと「ようれいぞう」の もじを さがす',
    svg: `${pack(110, 96, 1.2)}${T(240, 90, 'ようれいぞう', 'tx')}${sub('もじを さがそう', 186)}`,
  };

  // ---------- れきし ----------
  F['natto-history'] = {
    alt: 'むかしの なっとうは、いなわらで つつんで つくった。たいしょうじだいに、わらを つかわない つくりかたが できた',
    svg: `${straw(80, 96, 1)}${T(80, 170, 'むかし', 'tx-s')}${A('M130 96H190')}${pack(250, 96, 0.9)}${T(250, 170, 'いま', 'tx-s')}`,
  };
  F['nth-old'] = {
    alt: 'なっとうの はじまりは、やよいじだいとも へいあんじだいとも いわれる',
    svg: `${chip(100, 90, 'やよい？', '#efe3cf', 40)}${chip(220, 90, 'へいあん？', '#efe3cf', 42)}${sub('はじまりは はっきり しない', 186)}`,
  };
  F['nth-horse'] = {
    alt: 'いいつたえ：みなもとの よしいえの へいたいが うまの ために にた だいずを わらに つめて はこんだら、なっとうに なって いた',
    svg: `<g transform="translate(90 100)"><ellipse rx="40" ry="22" style="fill:#8a6a4a"/><path d="M30 -10L52 -40L62 -34L44 -4Z" style="fill:#8a6a4a"/><rect x="-34" y="14" width="8" height="34" style="fill:#8a6a4a"/><rect x="24" y="14" width="8" height="34" style="fill:#8a6a4a"/></g>${straw(220, 96, 0.8)}${sub('いいつたえ', 186)}`,
  };
  F['nth-meiji'] = {
    alt: 'めいじじだいに、なっとうを つくる のは いなわらに すむ さいきんだと わかった',
    svg: `<circle cx="120" cy="96" r="54" style="fill:#ffffff;stroke:${C.gray};stroke-width:4"/>${germ(104, 86)}${germ(130, 100)}${germ(116, 116)}<path d="M158 134L196 172" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${T(250, 96, 'わらの きん', 'tx-s')}${sub('めいじじだい', 192)}`,
  };
  F['nth-pure'] = {
    alt: 'たいしょうじだいに、ほっかいどう だいがくの はんざわ じゅんが、なっとうきんだけを そだてて つかう つくりかたを かんがえた',
    svg: `${adult(80, 40, 1)}<rect x="170" y="80" width="40" height="70" rx="6" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/>${germ(190, 110, 0.7)}${germ(190, 126, 0.7)}${T(260, 110, 'きんだけ', 'tx-s')}${sub('わらが いらなく なった', 192)}`,
  };
  F['nth-look'] = {
    alt: 'みてみよう。おみやげやさんで、わらに つつんだ なっとうを さがす',
    svg: `${straw(110, 96, 1)}${kid(230, 60, 1)}${sub('わらづとを さがそう', 186)}`,
  };
})();
