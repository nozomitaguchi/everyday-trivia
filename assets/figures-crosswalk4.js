// One picture per point for おうだんほどう (4): words — 横断＋歩道, the law, zebra, the animal crossings, ゼブラゾーン.
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const ASP = '#55585e';
  const road = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${ASP}"/>`;
  // white bars running along the road direction (vertical here), lined up across it
  const zebraV = (x, y, n, len, sw = 10, g = 10) => [...Array(n)].map((_, i) => `<rect x="${x + i * (sw + g)}" y="${y}" width="${sw}" height="${len}" style="fill:#fff"/>`).join('');
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-4 -3v12M4 -3v12"/></g>`;
  const card = (x, y, w, h, cls = 'pale') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const curb = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="8" style="fill:#c9c4b8;stroke:#8a857a;stroke-width:1"/>`;
  const bike = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="ln" cx="-12" cy="0" r="9" style="fill:none"/><circle class="ln" cx="12" cy="0" r="9" style="fill:none"/><path class="ln" d="M-12 0l8-14h14l-6 14M-4 -14l-2-5h-5M10 -14l2-5" style="fill:none"/></g>`;
  const bird = (x, y, beak, cls = 'coal', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse class="${cls}" cx="0" cy="0" rx="20" ry="14"/><circle class="${cls}" cx="16" cy="-14" r="9"/>
    <circle class="white" cx="19" cy="-16" r="2.6"/><circle class="coal" cx="19.6" cy="-16" r="1.3"/>${beak}</g>`;

  // top picture (no text): 横断 + 歩道
  F['crosswalk-words'] = {
    alt: 'おうだんほどうは、みちをよこぎる「おうだん」と、あるくひとのみち「ほどう」をあわせたことば',
    svg: `
      ${road(0, 60, 320, 90)}${curb(0, 52, 320)}${curb(0, 150, 320)}
      ${zebraV(110, 66, 5, 78)}
      ${person(150, 170, 1, 'blue')}
      ${T(80, 34, 'おうだん ＋ ほどう', 'tx-b')}${T(240, 34, '＝ よこぎる ばしょ', 'tx-s')}`,
  };

  F['cww-parts'] = {
    alt: 'おうだんはよこぎること、ほどうはあるくひとのためにくぎったみち、あわせて、あるくひとがみちをよこぎるばしょ',
    svg: `
      ${card(14, 30, 120, 70, 'yellow')}<text class="tx-k" style="font-size:16px" x="74" y="62" text-anchor="middle">おうだん</text>${T(74, 86, 'よこぎる', 'tx-k')}
      ${T(160, 72, '＋', 'tx-b')}
      ${card(186, 30, 120, 70, 'blue')}<text class="tx-k" style="font-size:16px" x="246" y="62" text-anchor="middle">ほどう</text>${T(246, 86, 'あるく ひとの みち', 'tx-k')}
      ${A('M160 108v22')}
      ${card(60, 140, 200, 50, 'white')}${T(160, 172, 'みちを よこぎる ばしょ', 'tx')}`,
  };

  F['cww-compound'] = {
    alt: 'えいごをまなぶひとむけのじてんは、おうだんほどうを、おうだん（クロッシング）とほどう（サイドウォーク）のくみあわせとしている',
    svg: `
      ${card(40, 26, 240, 150, 'white')}<path class="ln thin" d="M160 40v86"/>
      ${T(100, 64, 'おうだん', 'tx-b')}${T(100, 92, 'クロッシング', 'tx-s')}${T(100, 112, '（よこぎる）', 'tx-s')}
      ${T(220, 64, 'ほどう', 'tx-b')}${T(220, 92, 'サイドウォーク', 'tx-s')}${T(220, 112, '（あるく みち）', 'tx-s')}
      ${T(160, 160, 'わえい じてん', 'tx-s')}`,
  };

  F['cww-hodou'] = {
    alt: 'ほどうは、ひとがあんぜんにあるけるように、どうろをくぎってきめたぶぶん',
    svg: `
      ${road(0, 90, 320, 70)}${curb(0, 82, 320)}
      <rect x="0" y="40" width="320" height="42" style="fill:#d9cdb6"/>
      ${person(90, 76, 0.9, 'green')}${person(200, 76, 0.9, 'orange')}
      <rect x="40" y="110" width="50" height="26" rx="6" class="red"/><rect x="200" y="114" width="60" height="22" rx="6" class="blue"/>
      ${T(270, 30, 'ほどう', 'tx')}${A('M270 36v14')}
      ${T(160, 184, 'みちを くぎって ひとの ばしょに', 'tx-s')}`,
  };

  F['cww-law'] = {
    alt: 'どうろこうつうほうでは、ほどうはえんせきやさくでくぎったぶぶん、おうだんほどうはひょうしきとどうろのしろいひょうじでしめしたぶぶん',
    svg: `
      ${card(10, 20, 145, 160, 'white')}${T(82, 46, 'ほどう', 'tx-b')}
      <rect x="22" y="110" width="121" height="40" style="fill:#d9cdb6"/>${curb(22, 102, 121)}
      ${[40, 70, 100, 130].map(x => `<path class="ln" d="M${x} 72v30"/>`).join('')}<path class="ln" d="M34 78h104"/>
      ${T(82, 168, 'えんせき・さく', 'tx-s')}
      ${card(165, 20, 145, 160, 'white')}${T(237, 46, 'おうだんほどう', 'tx')}
      ${road(177, 100, 121, 50)}${zebraV(190, 104, 5, 42, 9, 13)}
      <rect class="blue" x="270" y="60" width="22" height="22" rx="2"/><path class="ln" d="M281 82v18"/><path d="M281 64l-6 10h12Z" style="fill:#fff"/>
      ${T(237, 168, 'ひょうしき・しろい せん', 'tx-s')}`,
  };

  F['cww-not-hodou'] = {
    alt: 'おうだんほどうは、くるまもとおるどうろのうえにあり、えんせきでくぎられていない。なまえはにていてもほどうとはべつのばしょ',
    svg: `
      <rect x="0" y="20" width="320" height="34" style="fill:#d9cdb6"/>${curb(0, 54, 320)}
      ${road(0, 62, 320, 86)}${curb(0, 148, 320)}<rect x="0" y="156" width="320" height="30" style="fill:#d9cdb6"/>
      ${zebraV(100, 68, 4, 74, 10, 12)}
      <rect x="20" y="92" width="56" height="26" rx="6" class="red"/>
      ${T(270, 40, 'ほどう', 'tx-s')}${T(270, 176, 'ほどう', 'tx-s')}
      <rect x="190" y="92" width="122" height="26" rx="6" style="fill:#fff"/>${T(251, 110, 'くるまの みちの うえ', 'tx-s')}`,
  };

  F['cww-1920'] = {
    alt: '1920ねん、とうきょうのさいしょのおうだんほどうは、しでんのせんろをよこぎるためで「でんしゃろせんおうだんせん」とよばれた',
    svg: `
      <rect x="0" y="60" width="320" height="90" style="fill:#9a8f7c"/>
      <path d="M0 92h320M0 118h320" style="stroke:#6b6b6b;stroke-width:4"/>
      ${[...Array(16)].map((_, i) => `<rect x="${i * 20 + 4}" y="88" width="8" height="34" style="fill:#7a5a3a"/>`).join('')}
      <path d="M150 60v90M176 60v90" style="stroke:#fff;stroke-width:5"/>
      <rect x="20" y="70" width="70" height="40" rx="6" class="green"/><rect x="28" y="78" width="14" height="12" style="fill:#cde2e8"/><rect x="48" y="78" width="14" height="12" style="fill:#cde2e8"/><rect x="68" y="78" width="14" height="12" style="fill:#cde2e8"/>
      ${T(160, 30, '1920ねん とうきょう', 'tx')}
      ${T(160, 182, 'でんしゃろせん おうだんせん', 'tx')}`,
  };

  F['cww-1949'] = {
    alt: '1949ねんのほうりつのかいせいで、「おうだんほどう」ということばがほうりつのぶんにでてくる',
    svg: `
      ${card(70, 24, 180, 150, 'white')}
      ${[52, 72, 92, 132, 152].map(y => `<path class="ln thin s-soft" d="M90 ${y}h140"/>`).join('')}
      <rect x="86" y="100" width="148" height="24" rx="4" class="yellow"/>${T(160, 117, 'おうだんほどう', 'tx')}
      ${T(160, 196, '1949ねんの ほうりつ', 'tx-s')}`,
  };

  F['cww-zebra-word'] = {
    alt: 'ゼブラはしまうま。えいごにはいったのは1600ねんごろで、イタリアごのゼブラから。ラテンごの「やせいのうま」からきたのかもしれない',
    svg: `
      <g transform="translate(80 92)">
        <ellipse cx="0" cy="0" rx="46" ry="26" style="fill:#fff;stroke:var(--steel);stroke-width:1.5"/>
        ${[-30, -15, 0, 15, 30].map(x => `<path d="M${x} -24c-6 16-6 32 0 48" style="fill:none;stroke:#2b2b2b;stroke-width:6"/>`).join('')}
        <path d="M40 -12l26-26 10 6-20 30Z" style="fill:#fff;stroke:var(--steel);stroke-width:1.5"/><path d="M38 -16l20-22" style="stroke:#2b2b2b;stroke-width:5"/>
        <path d="M-30 22v30M-12 24v30M14 24v30M32 22v30" style="stroke:#2b2b2b;stroke-width:6"/>
      </g>
      ${T(236, 50, 'ラテンご', 'tx-s')}${T(236, 68, '「やせいの うま」？', 'tx-s')}
      ${A('M236 76v14')}
      ${T(236, 108, 'イタリアご ゼブラ', 'tx-s')}
      ${A('M236 116v14')}
      ${T(236, 148, 'えいご 1600ねんごろ', 'tx-s')}
      ${T(80, 182, 'しまうま', 'tx')}`,
  };

  F['cww-zebra-year'] = {
    alt: 'ゼブラ・クロッシングということばがいつからかはじしょでちがう。1934ねんとするじしょと、1950〜55ねんとするじしょがある',
    svg: `
      ${card(20, 40, 130, 110, 'white')}${T(85, 70, 'じしょ ア', 'tx-s')}${T(85, 110, '1934ねん', 'tx-b')}
      ${card(170, 40, 130, 110, 'white')}${T(235, 70, 'じしょ イ', 'tx-s')}${T(235, 110, '1950〜55ねん', 'tx')}
      ${T(160, 106, '≠', 'tx-b')}
      ${T(160, 182, 'はじまりの としが ちがう', 'tx-s')}`,
  };

  F['cww-us-uk'] = {
    alt: 'イギリスではゼブラ・クロッシング、アメリカではクロスウォークとよぶのがふつう',
    svg: `
      ${card(14, 30, 140, 140, 'white')}${road(30, 70, 108, 60)}${zebraV(42, 74, 5, 52, 10, 10)}
      ${T(84, 54, 'イギリス', 'tx')}${T(84, 156, 'ゼブラ クロッシング', 'tx-s')}
      ${card(166, 30, 140, 140, 'white')}${road(182, 70, 108, 60)}${zebraV(194, 74, 5, 52, 10, 10)}
      ${T(236, 54, 'アメリカ', 'tx')}${T(236, 156, 'クロスウォーク', 'tx-s')}`,
  };

  F['cww-animals'] = {
    alt: 'イギリスのおうだんほどうには、ペリカン、パフィン、トゥーカン、ペガサスと、どうぶつのなまえがついている',
    box: '0 0 320 220',
    svg: `
      ${bird(60, 64, '<path d="M24 -14l26 6-26 8Z" style="fill:#e5b844"/><path d="M24 -6q12 14 24 -2" style="fill:#f0d080"/>', 'white')}${T(60, 104, 'ペリカン', 'tx-s')}
      ${bird(240, 64, '<path d="M24 -18l14 4-14 8Z" style="fill:#e09d62"/>')}${T(240, 104, 'パフィン', 'tx-s')}
      ${bird(60, 160, '<path d="M22 -20q30 -2 34 10q-18 4 -34 0Z" style="fill:#e09d62"/>')}${T(60, 202, 'トゥーカン', 'tx-s')}
      <g transform="translate(240 160)"><ellipse class="white" cx="0" cy="0" rx="26" ry="14" style="stroke:var(--steel);stroke-width:1.2"/><path class="white" d="M18 -6l12-20 8 4-10 20Z" style="stroke:var(--steel);stroke-width:1.2"/><path d="M-6 -10q-20 -30 -34 -16q14 2 26 20Z" style="fill:#cde2e8;stroke:var(--steel);stroke-width:1.2"/><path class="ln" d="M-16 12v16M-4 12v16M8 12v16M18 12v16"/></g>${T(240, 202, 'ペガサス', 'tx-s')}
      ${T(150, 116, 'どうぶつの なまえ', 'tx-s')}`,
  };

  F['cww-pelican'] = {
    alt: 'ペリカンは、ほこうしゃようのしんごうでうごかすおうだんほどう。いまはあたらしいパフィンにかわってきている',
    svg: `
      <rect class="gray" x="56" y="50" width="8" height="120"/><rect class="coal" x="40" y="30" width="40" height="56" rx="5"/>
      <circle cx="60" cy="46" r="9" style="fill:#3a3a3a"/><circle class="green" cx="60" cy="70" r="9"/>
      ${road(110, 120, 200, 50)}${[...Array(6)].map((_, i) => `<rect x="${130 + i * 30}" y="120" width="5" height="50" style="fill:#fff;opacity:.6"/>`).join('')}
      ${person(200, 116, 1, 'green')}
      ${T(210, 40, 'しんごうで わたる', 'tx')}${T(210, 66, 'ペリカン → パフィンへ', 'tx-s')}`,
  };

  F['cww-puffin'] = {
    alt: 'パフィンは、あるくひとにやさしい、かしこいおうだんほどう、ということばのあたまのおとから',
    svg: `
      ${bird(80, 110, '<path d="M24 -18l14 4-14 8Z" style="fill:#e09d62"/>', 'coal', 1.4)}
      ${card(160, 50, 150, 110, 'white')}
      ${T(235, 84, 'あるく ひとに', 'tx-s')}${T(235, 106, 'やさしい', 'tx-s')}${T(235, 128, 'かしこい', 'tx-s')}
      ${T(235, 150, 'おうだんほどう', 'tx-s')}
      ${T(80, 176, 'パフィン（ツノメドリ）', 'tx-s')}`,
  };

  F['cww-toucan'] = {
    alt: 'トゥーカンは「ふたりともわたれる」のしゃれ。あるくひととじてんしゃがわたれるおうだんほどう',
    svg: `
      ${road(0, 90, 320, 70)}
      ${person(120, 140, 1, 'blue')}${bike(200, 136, 1)}
      ${A('M120 82V60')}${A('M200 82V60')}
      ${T(160, 36, 'ふたりとも わたれる', 'tx')}
      ${T(160, 186, 'あるく ひと ＋ じてんしゃ', 'tx-s')}`,
  };

  F['cww-pegasus'] = {
    alt: 'ペガサスは、うまにのったひとも、あるくひとやじてんしゃといっしょにわたれるおうだんほどう',
    svg: `
      ${road(0, 110, 320, 60)}
      <g transform="translate(110 112)"><ellipse class="brown" cx="0" cy="-30" rx="30" ry="14"/><path class="brown" d="M22 -36l12-22 8 4-10 22Z"/><path class="ln" d="M-20 -18v18M-8 -18v18M10 -18v18M20 -18v18" style="stroke-width:3"/>${person(0, -40, 0.8, 'red')}</g>
      ${person(200, 150, 1, 'blue')}${bike(260, 146, 0.9)}
      ${T(160, 30, 'うまに のった ひとも', 'tx')}
      ${T(160, 192, 'うま ＋ あるく ひと ＋ じてんしゃ', 'tx-s')}`,
  };

  F['cww-zebrazone'] = {
    alt: 'にほんで「ゼブラゾーン」とよばれるしまは、せいしきには「どうりゅうたい」。おうだんほどうとはべつのもの',
    svg: `
      ${road(0, 30, 320, 140)}
      <path d="M60 170L160 60L180 60L180 170Z" style="fill:none;stroke:#fff;stroke-width:3"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${84 + i * 18} ${150 - i * 20}l${30 - i * 2} 0" style="stroke:#fff;stroke-width:6"/>`).join('')}
      <path d="M200 30v140" style="stroke:#fff;stroke-width:3;stroke-dasharray:14 10"/>
      <rect x="208" y="44" width="108" height="48" rx="6" style="fill:#fff"/>
      ${T(262, 64, 'ゼブラゾーン', 'tx-s')}${T(262, 84, '＝ どうりゅうたい', 'tx-s')}
      <rect x="208" y="106" width="108" height="48" rx="6" style="fill:#fff"/>${T(262, 126, 'おうだんほどう', 'tx-s')}${T(262, 146, 'では ない', 'tx-s')}`,
  };

  F['cww-zebrazone-purpose'] = {
    alt: 'どうりゅうたいは、くるまをしまにそってはしらせ、うせつレーンなどにあんぜんにいれるためのもの',
    svg: `
      ${road(0, 20, 320, 160)}
      <path d="M0 100h200" style="stroke:#fff;stroke-width:3"/>
      <path d="M140 100L240 140H320" style="fill:none;stroke:#fff;stroke-width:3"/>
      <path d="M140 100L320 100" style="stroke:#fff;stroke-width:3;stroke-dasharray:12 8"/>
      ${[0, 1, 2].map(i => `<path d="M${170 + i * 26} 104l10 ${14 + i * 4}" style="stroke:#fff;stroke-width:5"/>`).join('')}
      <rect x="30" y="122" width="50" height="26" rx="6" class="red"/>
      <path class="arw" d="M86 135C150 135 200 160 270 160" style="stroke:#e5b844"/>
      <rect x="10" y="30" width="150" height="40" rx="6" style="fill:#fff"/>${T(85, 56, 'しまに そって すすむ', 'tx-s')}`,
  };

  F['cww-look'] = {
    alt: 'ほどうから、おうだんほどうのしまと、こうさてんのてまえのどうりゅうたいのしまをくらべる。どうろにはでずにみるだけ',
    svg: `
      ${road(0, 30, 150, 120)}${zebraV(14, 50, 6, 80, 12, 10)}
      ${road(170, 30, 150, 120)}<path d="M190 150L270 50L300 50L300 150Z" style="fill:none;stroke:#fff;stroke-width:3"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${214 + i * 20} ${132 - i * 24}l${26 - i * 2} 0" style="stroke:#fff;stroke-width:6"/>`).join('')}
      
      ${T(75, 176, 'おうだんほどう', 'tx-s')}${T(245, 176, 'ゼブラゾーン', 'tx-s')}
      ${T(160, 200, 'ほどうから くらべる（みるだけ）', 'tx-s')}`,
    box: '0 0 320 210',
  };
})();
