// パン（3）: パンの れきし（trivia/bread-history.md）。
// ヨルダンの かまど → ひらたい パン → エジプトの イースト → ハトシェプストの はか → パスツール → フライシュマン
// → たねがしま → えがわ たんあん → パンの きねんび → よこはま → ウチキパン → あんぱん → さくら → ジャムパン → きゅうしょく → いま → ひとの ひょう → ねんぴょう → みてみよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, panel, arrow, f1, cross, check, shokupan, yeast, gas, lens, ln } = window.AHA_BREAD;
  const { sack, ear, flat, fire, tin, loafSide, tag, clock } = window.AHA_BREAD2;
  const TL = window.AHA_TIMELINE;
  const person = (x, y, s = 1, body = '#6a98bd', hat = '') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-46" r="11" style="fill:#f3d9c2;stroke:#8c8a80;stroke-width:1.2"/>
    ${hat}
    <path d="M-13 -32h26l5 34h-36Z" style="fill:${body};stroke:#8c8a80;stroke-width:1.2"/>
    <path d="M-7 2v20M7 2v20" style="stroke:#8c8a80;stroke-width:2.4;stroke-linecap:round"/></g>`;
  const topknot = '<path d="M-4 -58h8v-6h-8Z" style="fill:#3a3a36"/>';
  const anpan = (cx, cy, r, top = 'sakura') => {
    let s = `<ellipse cx="${cx}" cy="${cy + r * 0.25}" rx="${r}" ry="${r * 0.62}" style="fill:${C.crustD}"/><ellipse cx="${cx}" cy="${cy}" rx="${r * 0.96}" ry="${r * 0.62}" style="fill:${C.crust}"/>`;
    s += `<ellipse cx="${cx - r * 0.3}" cy="${cy - r * 0.22}" rx="${r * 0.32}" ry="${r * 0.14}" style="fill:#e0a868" opacity="0.7"/>`;
    s += `<ellipse cx="${cx}" cy="${cy - r * 0.05}" rx="${r * 0.26}" ry="${r * 0.13}" style="fill:${C.crustD}"/>`;
    if (top === 'sakura') s += [0, 72, 144, 216, 288].map(a => `<ellipse cx="${f1(cx + Math.cos(a * Math.PI / 180) * r * 0.1)}" cy="${f1(cy - r * 0.07 + Math.sin(a * Math.PI / 180) * r * 0.05)}" rx="${f1(r * 0.1)}" ry="${f1(r * 0.05)}" transform="rotate(${a} ${f1(cx + Math.cos(a * Math.PI / 180) * r * 0.1)} ${f1(cy - r * 0.07 + Math.sin(a * Math.PI / 180) * r * 0.05)})" style="fill:#e3aab2"/>`).join('');
    if (top === 'goma') s += [-6, -2, 2, 6, -4, 4].map((d, i) => `<ellipse cx="${f1(cx + d * r / 30)}" cy="${f1(cy - r * 0.07 + (i > 3 ? 3 : 0))}" rx="1.4" ry="2.2" style="fill:#3a3a36"/>`).join('');
    return s;
  };
  const cutAnpan = (cx, cy, r) => `<path d="M${cx - r} ${cy}a${r} ${r * 0.7} 0 0 1 ${2 * r} 0Z" style="fill:${C.crust}"/><path d="M${cx - r + 6} ${cy}a${r - 6} ${r * 0.7 - 6} 0 0 1 ${2 * r - 12} 0Z" style="fill:${C.crumb}"/><path d="M${cx - r * 0.55} ${cy}a${r * 0.55} ${r * 0.4} 0 0 1 ${r * 1.1} 0Z" style="fill:#6b3b2e"/>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0h80l-12 16h-56Z" style="fill:#b0835a;stroke:#7a5a3a"/><path d="M-2 0V-50" style="stroke:#7a5a3a;stroke-width:2.4"/><path d="M0 -48l26 20-26 20Z" style="fill:#fbf8f0;stroke:#8c8a80"/><path d="M-4 -44l-22 16 22 16Z" style="fill:#fbf8f0;stroke:#8c8a80"/></g>`;
  const waves = (x, y, w) => `<path d="M${x} ${y}q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" style="fill:none;stroke:#6a98bd;stroke-width:2" clip-path="none"/>`;
  const book = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#e8dcc0;stroke:#8c8a80"/><rect x="${x + w - 18}" y="${y + 8}" width="10" height="${h - 16}" style="fill:#ffffff;stroke:#b0a890"/>${T(x + w / 2 - 8, y + h / 2 + 4, t, 'tx-s')}`;
  const micro = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="30" width="60" height="10" rx="3" style="fill:#7d7b72"/><path d="M14 30V-6" style="stroke:#7d7b72;stroke-width:6"/><rect x="-14" y="-40" width="14" height="44" rx="3" transform="rotate(-20 -7 -18)" style="fill:#9a978c"/><rect x="-24" y="10" width="40" height="6" style="fill:#7d7b72"/></g>`;
  const flask = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -30h12v18l18 34c2 6-2 10-8 10h-32c-6 0-10-4-8-10l18-34Z" style="fill:#ffffff;stroke:#8c8a80;stroke-width:1.4"/><path d="M-14 6h28l8 16c2 4 0 6-4 6h-36c-4 0-6-2-4-6Z" style="fill:#f0e2b0"/>${[[-6, 14], [4, 18], [8, 10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.4" style="fill:${C.co2}"/>`).join('')}</g>`;

  F['bread-history'] = {
    alt: 'パンの れきし。ひらたい パンから、エジプトの ふくらむ パン、にほんの あんパンと しょくパンへ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${flat(50, 90, 34, 10)}${arrow(88, 90, 106, 90)}
      <path d="M118 104c0-30 44-30 44 0Z" style="fill:${C.crust}"/>${arrow(170, 90, 188, 90)}
      ${anpan(220, 92, 26)}${shokupan(282, 88, 48, { seed: 4 })}
      ${T(50, 130, 'ひらたい', 'tx-s')}${T(140, 130, 'ふくらむ', 'tx-s')}${T(250, 130, 'にほんの パン', 'tx-s')}
      ${T(160, 168, 'やく 1まん4せん ねん まえ → いま', 'tx')}`,
  };

  F['bh-jordan'] = {
    alt: 'ヨルダンの いせき シュバイカ1で、かりと さいしゅうで くらす ひとたちの かまどから こげた たべものの かけら 24こ。やく 14400ねん まえ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="10" y="120" width="300" height="70" style="fill:#d9c9a4"/>
      <ellipse cx="110" cy="140" rx="70" ry="18" style="fill:#8c8a80"/><ellipse cx="110" cy="136" rx="58" ry="12" style="fill:#5b5a52"/>
      ${[80, 96, 112, 128, 140, 104, 90].map((x, i) => `<path d="M${x} ${132 + (i % 3) * 3}l5-3 4 3-3 4Z" style="fill:#2f2b26"/>`).join('')}
      ${lens(150, 108, 14)}
      ${person(256, 84, 0.9, '#b0835a')}
      ${T(110, 176, 'かまどの あと', 'tx-s')}${T(256, 112, 'かりの ひと', 'tx-s')}
      ${T(160, 30, 'やく 14400ねん まえ・ヨルダン', 'tx')}
      ${T(110, 70, 'こげた かけら 24こ', 'tx-s')}`,
  };

  F['bh-flat-bread'] = {
    alt: 'ざいりょうは やせいの こむぎの なかま（ひとつぶこむぎ）や みずべの くさの ねの こな。イーストで ふくらませて いない ひらたい パン',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${ear(44, 66, 0.8, '#c9a45a')}${T(44, 112, 'やせいの', 'tx-s')}${T(44, 128, 'むぎ', 'tx-s')}
      <path d="M100 50v40" style="stroke:#6a8a4a;stroke-width:2"/><path d="M92 50v30M108 52v34" style="stroke:#6a8a4a;stroke-width:2"/><ellipse cx="100" cy="94" rx="10" ry="7" style="fill:#a8692f"/>${T(100, 112, 'くさの', 'tx-s')}${T(100, 128, 'ね', 'tx-s')}
      ${arrow(124, 74, 150, 74)}
      ${flat(220, 76, 56, 14)}
      ${T(220, 112, 'ひらたい パン', 'tx')}
      ${T(160, 156, 'イーストで ふくらませて いない', 'tx-s')}${cross(282, 50, 7)}${yeast(268, 50, 6)}`,
  };

  F['bh-egypt-yeast'] = {
    alt: 'デルウェン・サミュエルが エジプトの ふるい パンを でんしけんびきょうで みると、イーストの つぶが のこって いた。やく 3400ねん まえの パン',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <path d="M30 140c0-50 80-50 80 0Z" style="fill:#a8692f"/><path d="M40 140c0-38 60-38 60 0Z" style="fill:#c98a4b"/>
      ${T(70, 162, 'エジプトの パン', 'tx-s')}
      ${micro(150, 100, 1)}
      <circle cx="250" cy="96" r="56" style="fill:#f3e3bd;stroke:#5b5a52;stroke-width:3"/>
      ${[[230, 80], [262, 86], [246, 112], [276, 116], [222, 108]].map(([x, y]) => yeast(x, y, 8)).join('')}
      ${T(250, 172, 'イーストの つぶ', 'tx-s')}
      ${T(160, 26, 'やく 3400ねん まえ', 'tx')}`,
  };

  F['bh-egypt-tomb'] = {
    alt: 'ハトシェプストじょおうの はかから でた パン（きげんぜん 1458ねんごろ）。でも むかしの ひとは ふくらむのが ちいさな いきものの しわざとは しらなかった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <path d="M20 160l70-110 70 110Z" style="fill:#e5c27a;stroke:#b0835a"/><path d="M60 160h24v-26h-24Z" style="fill:#7a5a3a"/>
      ${T(90, 180, 'じょおうの はか', 'tx-s')}
      <path d="M190 120c0-36 60-36 60 0Z" style="fill:${C.crust}"/>
      ${person(276, 140, 0.9, '#f4f1ea')}
      <circle cx="282" cy="60" r="16" style="fill:#ffffff;stroke:#8c8a80"/>${T(282, 66, '？', 'tx-b')}
      ${T(220, 160, 'なぜ ふくらむ？', 'tx-s')}`,
  };

  F['bh-pasteur'] = {
    alt: '1857ねん、フランスの パスツールが、はっこうは いのちの ない げんしょうでは なく、いきものに よって おきる ことを あきらかに した',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${person(70, 130, 1.1, '#3c3a34')}
      ${flask(160, 110, 1.2)}
      ${arrow(190, 100, 222, 100)}
      <circle cx="262" cy="96" r="38" style="fill:#ffffff;stroke:#5b5a52;stroke-width:2"/>${yeast(252, 92, 10)}${yeast(272, 104, 8)}
      ${T(262, 152, 'いきもの！', 'tx')}
      ${T(70, 172, 'パスツール', 'tx-s')}
      ${T(160, 28, '1857ねん', 'tx')}`,
  };

  F['bh-fleischmann'] = {
    alt: '1868ねん フライシュマン きょうだいが アメリカへ。シンシナティに イーストこうじょうを たて、おしかためた あっさくイーストの かたまりを つくって とっきょを とった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${person(40, 120, 0.9, '#5b5a52')}${person(76, 120, 0.9, '#7d7b72')}
      ${T(58, 160, 'きょうだい', 'tx-s')}
      ${arrow(100, 100, 128, 100)}
      <rect x="140" y="64" width="90" height="70" style="fill:#c9a48a;stroke:#8c8a80"/><path d="M140 64l22-20h46l22 20" style="fill:#b0835a;stroke:#8c8a80"/><rect x="200" y="28" width="14" height="30" style="fill:#7d7b72"/>
      ${[154, 176, 198].map(x => `<rect x="${x}" y="80" width="14" height="16" style="fill:#fbf8f0"/>`).join('')}
      ${T(185, 154, 'イーストこうじょう', 'tx-s')}
      ${arrow(236, 100, 256, 100)}
      <rect x="262" y="84" width="40" height="30" rx="4" style="fill:#e5b844;stroke:#b8902a"/>
      ${T(282, 134, 'あっさく', 'tx-s')}${T(282, 150, 'イースト', 'tx-s')}
      ${T(160, 180, '1868ねん〜 アメリカ', 'tx')}`,
  };

  F['bh-tanegashima'] = {
    alt: '1543ねん ポルトガルじんが たねがしまに てっぽうを もたらした とき、パンも つたわったと いわれる。「パン」の なまえが ほんに でるのは 18せいき',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="10" y="110" width="300" height="70" style="fill:#cde2e8"/>
      ${ship(90, 106, 1.1)}
      <path d="M200 110c10-20 50-24 90-16l10 16Z" style="fill:#9cbf7a;stroke:#6a8a4a"/>
      ${T(250, 132, 'たねがしま', 'tx-s')}
      ${T(90, 150, 'ポルトガルの ふね', 'tx-s')}
      ${T(160, 30, '1543ねん（と いわれる）', 'tx')}
      ${T(160, 172, 'なまえが ほんに でるのは 1700ねんだい', 'tx-s')}`,
  };

  F['bh-egawa'] = {
    alt: 'いずにらやまの だいかん えがわたんあんは、せいようの ぐんたいが もちあるいた かんパンを にほんで つくろうと した。1ねんくらい もつ かんパンだったと かんがえられて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${person(60, 140, 1.15, '#4a5a6a', topknot)}
      ${T(60, 176, 'えがわ たんあん', 'tx-s')}
      ${arrow(98, 104, 126, 104)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${140 + (i % 3) * 38}" y="${70 + Math.floor(i / 3) * 40}" width="32" height="32" rx="4" style="fill:#d9a46a;stroke:${C.crustD}"/><circle cx="${150 + (i % 3) * 38}" cy="${82 + Math.floor(i / 3) * 40}" r="2" style="fill:${C.crustD}"/><circle cx="${162 + (i % 3) * 38}" cy="${94 + Math.floor(i / 3) * 40}" r="2" style="fill:${C.crustD}"/>`).join('')}
      ${T(196, 162, 'かんパン（へいたいの たべもの）', 'tx-s')}
      ${T(280, 92, '1ねん', 'tx')}${T(280, 112, 'くらい もつ', 'tx-s')}`,
  };

  F['bh-pan-day'] = {
    alt: 'はじめて やいた ひは、ほんでは 1843ねん 4がつ12にち、しんぶんでは 1842ねん 4がつ12にち。とうじの きろくは みつかって いない。1953ねん パンその ひ、1983ねん 4がつ12にちが パンの きねんび',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${book(20, 30, 90, 60, 'ほん')}${T(64, 110, '1843ねん', 'tx')}
      <rect x="130" y="30" width="80" height="60" rx="2" style="fill:#fbfaf5;stroke:#8c8a80"/>${[44, 56, 68, 80].map(y => `<path d="M140 ${y}h60" style="stroke:#c4bfb4;stroke-width:3"/>`).join('')}${T(170, 110, '1842ねん', 'tx')}
      <circle cx="270" cy="60" r="28" style="fill:#ffffff;stroke:#8c8a80"/>${T(270, 68, '？', 'tx-b')}${T(270, 110, 'きろく なし', 'tx-s')}
      <rect x="30" y="134" width="20" height="44" style="fill:#a9a49a"/><rect x="24" y="176" width="32" height="8" style="fill:#8c8a80"/>
      ${T(140, 154, '1953ねん', 'tx-s')}${T(140, 172, 'パンその ひ（いしぶみ）', 'tx-s')}
      <rect x="216" y="132" width="76" height="52" rx="4" style="fill:#ffffff;stroke:#c9634e;stroke-width:2"/><rect x="216" y="132" width="76" height="14" style="fill:#c9634e"/>${T(254, 172, '4/12', 'tx')}
      ${T(254, 196, '1983 きねんび', 'tx-s')}`,
  };

  F['bh-yokohama'] = {
    alt: '1858ねんの じょうやくで みなとが ひらくと パンを みかけるように なった。よこはまでは 1860ねん うつみへいきちの とみたや、1862ねん ロバート・クラークの ヨコハマベーカリー',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="10" y="136" width="300" height="44" style="fill:#cde2e8"/>
      ${ship(270, 132, 0.8)}
      <rect x="30" y="70" width="90" height="66" style="fill:#e8dcc0;stroke:#8c8a80"/><path d="M24 70l51-26 51 26Z" style="fill:#8c6a4a"/><rect x="40" y="80" width="70" height="16" style="fill:#fbfaf5"/>${T(75, 93, 'とみたや', 'tx-s')}
      <rect x="140" y="66" width="100" height="70" style="fill:#d9c4b0;stroke:#8c8a80"/><rect x="140" y="58" width="100" height="10" style="fill:#7d7b72"/><rect x="148" y="76" width="84" height="16" style="fill:#fbfaf5"/>${T(190, 89, 'ベーカリー', 'tx-s')}
      ${T(75, 118, '1860', 'tx')}${T(190, 118, '1862', 'tx')}
      ${T(160, 30, 'みなとまち よこはま', 'tx')}`,
  };

  F['bh-uchiki'] = {
    alt: 'ヨコハマベーカリーで しゅぎょうした うちきひこたろうが 1888ねんに ウチキパンを はじめ、イギリスりゅうの やまがたの しょくパンを いまも やいて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${person(56, 138, 1, '#fbfaf5', '<path d="M-10 -56c0-14 20-14 20 0Z" style="fill:#ffffff;stroke:#8c8a80"/>')}
      ${T(56, 174, 'うちき ひこたろう', 'tx-s')}
      ${arrow(90, 104, 118, 104)}
      ${loafSide(200, 146, 120, 80, 'yama')}
      ${T(200, 174, 'やまがたの しょくパン', 'tx-s')}
      ${T(200, 30, '1888ねん〜', 'tx')}`,
  };

  F['bh-anpan'] = {
    alt: '1874ねん きむらやすべえが、イーストでは なく さかだねと いう パンだねを つかい、その きじで あんを つつんで やいた さかだね あんぱんを うりだした',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${person(44, 140, 1, '#4a5a6a', topknot)}${T(44, 176, 'きむら やすべえ', 'tx-s')}
      <rect x="86" y="64" width="54" height="40" rx="8" style="fill:#f4f1ea;stroke:#8c8a80"/>${T(113, 90, 'さかだね', 'tx-s')}
      ${arrow(146, 84, 166, 84)}
      ${cutAnpan(212, 108, 40)}${T(212, 128, 'あんを つつむ', 'tx-s')}
      ${arrow(256, 84, 270, 84)}${anpan(292, 90, 20, 'none')}
      ${T(160, 30, '1874ねん ぎんざ', 'tx')}`,
  };

  F['bh-sakura'] = {
    alt: '1875ねん 4がつ4か、めいじてんのうに あんぱんを けんじょう。よしのやまの やえざくらの はなびらの しおづけを まんなかに うめこんだ。4がつ4かは あんぱんの ひ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${f1(70 + Math.cos(a * Math.PI / 180) * 18)}" cy="${f1(80 + Math.sin(a * Math.PI / 180) * 18)}" rx="16" ry="10" transform="rotate(${a} ${f1(70 + Math.cos(a * Math.PI / 180) * 18)} ${f1(80 + Math.sin(a * Math.PI / 180) * 18)})" style="fill:#e3aab2;stroke:#c98a94"/>`).join('')}<circle cx="70" cy="80" r="6" style="fill:#e5b844"/>
      ${T(70, 128, 'やえざくらの しおづけ', 'tx-s')}
      ${arrow(110, 82, 150, 82)}
      ${anpan(220, 88, 52, 'sakura')}
      ${T(220, 150, 'まんなかに うめこむ', 'tx-s')}
      ${T(160, 178, '1875ねん 4がつ4か', 'tx')}`,
  };

  F['bh-jampan'] = {
    alt: '1877ねん りくぐんが パンを さいようし せいなんせんそうの ための パンを つくった。1900ねん ジャムパンを うりだした',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${[0, 1, 2].map(i => `<rect x="${40 + i * 30}" y="80" width="26" height="26" rx="4" style="fill:#d9a46a;stroke:${C.crustD}"/>`).join('')}
      ${T(80, 130, '1877 へいたいの パン', 'tx-s')}
      <path d="M200 110c0-40 80-40 80 0Z" style="fill:${C.crust}"/><path d="M212 110c0-24 56-24 56 0Z" style="fill:${C.crumb}"/><path d="M222 110c0-14 36-14 36 0Z" style="fill:#c9634e"/>
      ${T(240, 130, '1900 ジャムパン', 'tx-s')}
      ${T(160, 30, 'めいじの パン', 'tx')}`,
  };

  F['bh-kyushoku'] = {
    alt: '1950ねん 7がつ、アメリカから おくられた こむぎで、パン・ミルク・おかずの きゅうしょくが 8つの としの こども 135まんにんで はじまった。1951ねん 2がつには 400まんにんに',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="40" y="50" width="150" height="90" rx="8" style="fill:#e6edf0;stroke:#a9b8bf"/>
      ${shokupan(80, 94, 44, { seed: 2 })}
      <rect x="114" y="70" width="26" height="44" rx="3" style="fill:#ffffff;stroke:#8c8a80"/>${T(127, 96, 'ミルク', 'tx-s')}
      <ellipse cx="164" cy="104" rx="20" ry="12" style="fill:#ffffff;stroke:#8c8a80"/><ellipse cx="164" cy="102" rx="14" ry="7" style="fill:#e09d62"/>
      ${T(115, 162, 'パン・ミルク・おかず', 'tx-s')}
      <rect x="226" y="${f1(150 - 135 / 400 * 100)}" width="26" height="${f1(135 / 400 * 100)}" style="fill:#e5b844"/><rect x="262" y="50" width="26" height="100" style="fill:#e09d62"/>
      ${T(239, 168, '1950', 'tx-s')}${T(275, 168, '1951', 'tx-s')}
      ${T(239, f1(140 - 135 / 400 * 100), '135まん', 'tx-s')}${T(275, 42, '400まん', 'tx-s')}
      ${T(160, 30, 'がっこうの きゅうしょく', 'tx')}`,
  };

  F['bh-now'] = {
    alt: 'いま パンを つくるのに つかう こむぎこは 1ねんに やく 122まんトン（2025ねん）。しょくパン やく 55まんトン、かしパン やく 40まんトン',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${[['しょくパン', 553, '#e5b844'], ['かしパン', 396, '#e09d62'], ['そのほか', 270, '#b0835a']].map(([t, v, c], i) => `<rect x="110" y="${46 + i * 36}" width="${f1(v / 553 * 160)}" height="24" rx="4" style="fill:${c}"/>${T(100, 63 + i * 36, t, 'tx-s', 'end')}`).join('')}
      ${T(f1(110 + 160 + 6), 63, '55まん', 'tx-s', 'start')}${T(f1(110 + 396 / 553 * 160 + 6), 99, '40まん', 'tx-s', 'start')}
      ${T(160, 26, 'パンに つかう こむぎこ（トン）', 'tx')}
      ${T(160, 172, 'ぜんぶで やく 122まんトン（2025ねん）', 'tx-s')}`,
  };

  F['bh-people'] = {
    alt: 'すこしずつ いまの パンに した ひとたち。ナトゥーフの ひと、エジプトの ひと、パスツール、フライシュマン、えがわ、クラークと うちき、きむら',
    box: '0 0 320 230',
    svg: `${panel(4, 4, 312, 222)}
      ${[['ひらたい パン', flat(0, 0, 18, 6)], ['イーストで ふくらむ', yeast(0, 0, 7)], ['いきものと わかる', flask(0, 0, 0.45)], ['こうじょうの イースト', '<rect x="-12" y="-9" width="24" height="18" rx="3" style="fill:#e5b844"/>'], ['へいたいの かんパン', '<rect x="-10" y="-10" width="20" height="20" rx="3" style="fill:#d9a46a"/>'], ['よこはまの しょくパン', loafSide(0, 10, 30, 22, 'yama')], ['あんぱん', anpan(0, 0, 13, 'sakura')]].map(([t, ic], i) => `<g transform="translate(40 ${30 + i * 28})">${ic}</g>${T(70, 35 + i * 28, t, 'tx-s', 'start')}`).join('')}
      <path d="M24 16v204" style="stroke:#d9d2bf;stroke-width:2"/>
      ${T(300, 36, 'むかし', 'tx-s', 'end')}${T(300, 212, 'めいじ', 'tx-s', 'end')}`,
  };

  F['bh-timeline'] = TL([
    { y: '1まん4せん', t: 'ヨルダンで ひらたい パン', t2: '（ねん まえ）', c: 'brown' },
    { y: '3400ねんまえ', t: 'エジプトで イーストの パン', c: 'orange' },
    { y: '1543', t: 'たねがしまに つたわる？', c: 'gray' },
    { y: '1842〜43', t: 'えがわたんあんの かんパン', c: 'green' },
    { y: '1857', t: 'パスツール：はっこうは いきもの', c: 'blue' },
    { y: '1862', t: 'よこはまの イギリスパン', c: 'purple' },
    { y: '1874', t: 'きむらやの あんぱん', c: 'red' },
    { y: '1950', t: 'きゅうしょくに パン', c: 'yellow' },
  ], 'パンの ねんぴょう。やく 1まん4せんねん まえ ヨルダン、3400ねん まえ エジプト、1543ねん たねがしま、1842〜43ねん えがわ、1857ねん パスツール、1862ねん よこはま、1874ねん あんぱん、1950ねん きゅうしょく');

  F['bh-look-anpan'] = {
    alt: 'みてみよう：あんパンの うえの まんなかを みる。くぼんだ へそ、さくらの しおづけ、ごまの どれが あるか よそうしてから みる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${anpan(66, 96, 44, 'sakura')}${anpan(160, 96, 44, 'goma')}${anpan(254, 96, 44, 'none')}
      ${T(66, 150, 'さくら', 'tx-s')}${T(160, 150, 'ごま', 'tx-s')}${T(254, 150, 'へそだけ', 'tx-s')}
      ${T(160, 30, 'まんなかに なにが ある？', 'tx')}`,
  };

  F['bh-look-yama'] = {
    alt: 'みてみよう：パンうりばで、うえが やまの ように もりあがった しょくパンと しかくい しょくパンを さがして、どちらが おおいか くらべる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="20" y="140" width="280" height="8" style="fill:#c4bfb4"/>
      ${loafSide(90, 138, 100, 70, 'yama')}${loafSide(230, 138, 100, 70, 'kaku')}
      ${T(90, 170, 'やまがた', 'tx')}${T(230, 170, 'かくがた', 'tx')}
      ${T(160, 34, 'どっちが おおい？', 'tx')}`,
  };
})();
