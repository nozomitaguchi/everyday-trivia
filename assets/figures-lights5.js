// でんき (5): あかりの ことば（でんき＝でんきとう、エレキテル、ほたるいし、ダイオード）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, rays, bulb, led, tube, ok, ng, kid, person, ceilingLamp } = window.AHA_LIGHT;
  // ふきだし（x, y = ひだりうえ）
  const bubble = (x, y, w, h, s, tail = 'left') => `
    <rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
    <path class="white" d="${tail === 'left' ? `M${x + 18} ${y + h - 1}l-8 16 22-16Z` : `M${x + w - 18} ${y + h - 1}l8 16-22-16Z`}"/>
    <rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
    <path class="ln thin" d="${tail === 'left' ? `M${x + 18} ${y + h}l-8 16 22-16` : `M${x + w - 18} ${y + h}l8 16-22-16`}"/>
    ${T(x + w / 2, y + h / 2 + 6, s, 'tx')}`;
  // ほん（x, y = ひだりうえ）
  const book = (x, y, cls = 'brown') => `<rect class="${cls}" x="${x}" y="${y}" width="64" height="84" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="64" height="84" rx="3"/><path class="ln thin" d="M${x + 8} ${y}v84"/><rect class="pale" x="${x + 18}" y="${y + 12}" width="38" height="56" rx="2"/>`;
  // ほたるいし（むらさきの さいころ）
  const fluorite = (x, y, s = 1, glow = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${glow ? rays(0, 0, 40, 10, 12, 's-green') : ''}
    <path class="purple" d="M-28 -14l28-14 28 14v30l-28 14-28-14Z"/>
    <path class="ln thin" d="M-28 -14l28-14 28 14v30l-28 14-28-14Z"/><path class="ln thin" d="M-28 -14l28 14 28-14M0 0v30"/></g>`;
  // ほたる
  const firefly = (x, y) => `<g transform="translate(${x} ${y})">
    <circle class="yellow" cx="10" cy="0" r="9" opacity=".7"/><ellipse class="coal" cx="-6" cy="0" rx="12" ry="6"/>
    <circle class="red" cx="-18" cy="0" r="4"/><path class="ln thin" d="M-20 -4l-8-8M-18 -4l-4-10"/></g>`;
  // ダイオード（あしが 2ほん の ぶひん）
  const diode = (x, y) => `<rect class="coal" x="${x - 22}" y="${y - 10}" width="44" height="20" rx="4"/><rect class="gray" x="${x + 10}" y="${y - 10}" width="6" height="20"/>
    <path class="ln" d="M${x - 70} ${y}h48M${x + 22} ${y}h48"/>`;

  F['lights-words'] = {
    alt: 'へやのあかりを「でんき」とよぶのは、「でんきとう」をみじかくしたいいかた',
    svg: `
      ${ceilingLamp(210, 8, 130, true)}
      ${person(70, 160, 1, 'blue')}
      ${bubble(20, 20, 120, 40, 'でんき つけて', 'left')}
      ${T(210, 170, '＝ でんき とう', 'tx')}`,
    box: '0 0 320 184',
  };
  F['lw-denki-short'] = {
    alt: '「でんきとう」をみじかくして「でんき」。いちばんふるいれいは、1901ねんのなつめそうせきのてがみ',
    svg: `
      <rect class="pale" x="30" y="30" width="120" height="44" rx="8"/><rect class="ln thin" x="30" y="30" width="120" height="44" rx="8"/>
      ${T(90, 58, 'でんき とう', 'tx')}<path class="ln s-red" d="M114 44l24 18M138 44l-24 18"/>
      ${A('M160 52h30')}
      <rect class="yellow" x="200" y="30" width="96" height="44" rx="8"/><rect class="ln thin" x="200" y="30" width="96" height="44" rx="8"/>
      ${T(248, 58, 'でんき', 'tx-k')}
      <rect class="white" x="90" y="104" width="140" height="56" rx="4"/><rect class="ln thin" x="90" y="104" width="140" height="56" rx="4"/>
      <path class="ln thin" d="M104 120h112M104 132h112M104 144h80"/>
      ${T(160, 182, '1901ねん そうせきの てがみ', 'tx-s')}`,
    box: '0 0 320 196',
  };
  F['lw-dento-1889'] = {
    alt: '1878ねんににほんではじめてでんきのあかりがともり、1889ねんのざっしに「でんとう」、1901ねんのてがみに「でんき」ということばがでてくる',
    svg: `
      <path class="ln" d="M30 90h260"/>
      ${[[50, '1878', 'はじめての', 'あかり', 'yellow'], [160, '1889', '「でんとう」', 'ざっしに', 'orange'], [270, '1901', '「でんき」', 'てがみに', 'red']].map(([x, y, a, b, c]) => `
        <circle class="${c}" cx="${x}" cy="90" r="10"/><circle class="ln thin" cx="${x}" cy="90" r="10"/>
        ${T(x, 66, y + 'ねん', 'tx')}${T(x, 124, a, 'tx-s')}${T(x, 144, b, 'tx-s')}`).join('')}`,
    box: '0 0 320 160',
  };
  F['lw-elekiter'] = {
    alt: 'えどじだいには、オランダごから、でんきを「エレキテル」「エレキ」とよび、かんじをあてていた',
    svg: `
      <rect class="brown" x="40" y="60" width="100" height="70" rx="4"/><rect class="ln thin" x="40" y="60" width="100" height="70" rx="4"/>
      <circle class="gray" cx="150" cy="95" r="10"/><path class="ln" d="M150 95l18-18"/><circle class="coal" cx="170" cy="75" r="4"/>
      <path class="ln" d="M90 60V36"/><path class="ln s-yellow" style="stroke-width:3" d="M90 36l-10-10M90 36l10-12M90 36l2-16"/>
      ${T(90, 152, 'えどじだい', 'tx-s')}
      ${T(250, 70, 'オランダごから', 'tx-s')}
      ${T(250, 100, 'エレキテル', 'tx-b')}${T(250, 128, 'エレキ', 'tx')}`,
    box: '0 0 320 166',
  };
  F['lw-kawamoto'] = {
    alt: 'かわもとこうみんは、1854ねんのほんでは「エレキ」のかんじをつかい、つづきのほんでは「でんき」にかきかえた。でんきはちゅうごくからはいったことば',
    svg: `
      ${book(40, 30)}${book(200, 30, 'blue')}
      ${T(77, 70, 'エレキ', 'tx-s')}${T(237, 70, 'でんき', 'tx-s')}
      ${A('M120 72h64')}
      ${T(72, 136, '1854ねん', 'tx-s')}${T(232, 136, 'つづきの ほん', 'tx-s')}
      ${T(160, 168, 'でんき ＝ ちゅうごくから きた ことば', 'tx-s')}`,
    box: '0 0 320 182',
  };
  F['lw-fluorite'] = {
    alt: 'ほたるいしは、ねっするとほたるのようにひかることからなまえがついたというせつがいっぱんてき。あぶないのでためさない',
    svg: `
      ${fluorite(90, 80, 1.2, true)}
      ${T(90, 150, 'ほたるいし', 'tx')}
      ${T(170, 86, '＝', 'tx-b')}
      ${firefly(250, 80)}${T(250, 120, 'ほたる', 'tx')}
      ${ng(290, 30, 11)}${T(276, 34, 'ためさない', 'tx-s', 'end')}`,
    box: '0 0 320 166',
  };
  F['lw-stokes'] = {
    alt: '1852ねん、ストークスはろんぶんのちゅうに、ほたるいしから「フルオレッセンス（けいこう）」とよびたいとかいた',
    svg: `
      ${person(60, 150, 1, 'green')}
      <rect class="white" x="110" y="24" width="120" height="130" rx="3"/><rect class="ln thin" x="110" y="24" width="120" height="130" rx="3"/>
      <path class="ln thin" d="M124 42h92M124 54h92M124 66h92M124 78h70"/>
      <path class="ln thin" d="M124 110h40"/>${T(130, 128, '＊ちゅう', 'tx-s', 'start')}
      ${fluorite(272, 64, 0.6)}${A('M252 96l-30 26')}
      ${T(60, 176, '1852ねん ストークス', 'tx-s')}${T(230, 176, 'ほたるいしから', 'tx-s')}`,
    box: '0 0 320 190',
  };
  F['lw-fluor-lamp'] = {
    alt: 'けいこうとうは、くだのうちがわのこなが、めにみえないしがいせんをうけて、みえるひかりをだす',
    svg: `
      ${tube(40, 60, 240, { on: false })}
      <path class="ln s-purple" style="stroke-dasharray:4 4" d="M80 72h60"/>${T(110, 48, 'みえない ひかり', 'tx-s')}
      <rect class="pale" x="150" y="60" width="40" height="24"/><path class="ln thin" d="M150 60v24M190 60v24"/>${T(170, 112, 'こな', 'tx-s')}
      ${rays(232, 72, 18, 8, 10)}${T(232, 124, 'みえる ひかり', 'tx-s')}
      ${A('M140 72h8')}`,
    box: '0 0 320 140',
  };
  F['lw-led-letters'] = {
    alt: 'エルイーディーは、ライト（ひかる）、エミッティング（だす）、ダイオードのかしらもじ',
    svg: `
      ${[[60, 'L', 'ひかる', 'yellow'], [160, 'E', 'だす', 'orange'], [260, 'D', 'ダイオード', 'blue']].map(([x, l, w, c]) => `
        <rect class="${c}" x="${x - 34}" y="30" width="68" height="68" rx="10"/><rect class="ln thin" x="${x - 34}" y="30" width="68" height="68" rx="10"/>
        <text class="tx-k" x="${x}" y="78" text-anchor="middle" style="font-size:36px">${l}</text>${T(x, 126, w, 'tx-s')}`).join('')}
      ${T(160, 160, 'はっこう ダイオード', 'tx')}`,
    box: '0 0 320 176',
  };
  F['lw-diode'] = {
    alt: 'ダイオードは、1919ねんにエクルズがつくったことば。ダイ（2つ）と、でんきょくをちぢめたオードをあわせた',
    svg: `
      ${diode(160, 60)}
      ${T(70, 36, 'でんきょく 1', 'tx-s')}${T(250, 36, 'でんきょく 2', 'tx-s')}
      ${T(100, 116, 'ダイ', 'tx-b')}${T(100, 140, '2つ', 'tx-s')}
      ${T(160, 122, '＋', 'tx-b')}
      ${T(220, 116, 'オード', 'tx-b')}${T(220, 140, 'でんきょく', 'tx-s')}
      ${T(160, 176, '1919ねん エクルズ', 'tx-s')}`,
    box: '0 0 320 190',
  };
  F['lw-hodos'] = {
    alt: 'でんきょくということばは、ファラデーがギリシャごのこはくとみちからつくった。でんきがでいりするみちが2つあるぶひん',
    svg: `
      <ellipse class="orange" cx="70" cy="60" rx="26" ry="18"/><ellipse class="ln thin" cx="70" cy="60" rx="26" ry="18"/>
      ${T(70, 104, 'こはく', 'tx-s')}
      ${T(130, 66, '＋', 'tx-b')}
      <path class="pale" d="M170 80l14-40h20l14 40Z"/><path class="ln thin" d="M170 80l14-40M218 80l-14-40"/><path class="ln thin" style="stroke-dasharray:4 4" d="M194 76v-32"/>
      ${T(194, 104, 'みち', 'tx-s')}
      ${T(244, 66, '＝', 'tx-b')}${T(284, 66, 'でんきょく', 'tx-s')}
      ${diode(160, 140)}${A('M70 140h16')}${A('M234 140h16')}`,
    box: '0 0 320 166',
  };
  F['lw-table'] = {
    alt: 'あかりのことばのもと。でんきはでんきとうをみじかくした。けいこうはほたるいしのように。ダイオードは2つとでんきょく',
    svg: `
      ${[[40, 'でんき', 'でんきとうを みじかく'], [96, 'けいこう', 'ほたるいしの ように'], [152, 'ダイオード', '2つ ＋ でんきょく']].map(([y, a, b], i) => `
        <rect class="${['yellow', 'purple', 'blue'][i]}" x="20" y="${y - 22}" width="96" height="36" rx="8"/><rect class="ln thin" x="20" y="${y - 22}" width="96" height="36" rx="8"/>
        ${T(68, y + 2, a, 'tx-k')}${A(`M124 ${y - 4}h20`)}${T(152, y + 2, b, 'tx-s', 'start')}`).join('')}`,
    box: '0 0 320 186',
  };
  F['lw-e-edison'] = {
    alt: 'くちがねのイー26のイーは、でんきゅうをひろめたエジソンのかしらもじ',
    svg: `
      ${bulb(90, 20, 1)}
      ${A('M140 116h30')}
      ${T(220, 100, 'E', 'tx-b')}${T(220, 130, '＝ エジソン', 'tx')}`,
    box: '0 0 320 150',
  };
  F['lw-look'] = {
    alt: '「でんきつけて」といわれてつけたあかりが、でんきゅう、けいこうとう、エルイーディーのどれか、はこやきぐのもじでたしかめる',
    svg: `
      ${bulb(56, 30, 0.6)}${tube(110, 60, 90)}${led(264, 30, 0.6)}
      ${T(56, 116, 'でんきゅう', 'tx-s')}${T(155, 116, 'けいこうとう', 'tx-s')}${T(264, 116, 'エルイーディー', 'tx-s')}
      ${kid(160, 170, 1)}
      ${bubble(190, 130, 112, 36, 'どれかな？', 'left')}`,
    box: '0 0 320 186',
  };
})();
