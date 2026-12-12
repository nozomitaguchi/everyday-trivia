// さくら（きほん skb-・さくらもち skm-・さくらんぼ skc-・はなみの れきし skh-）の絵。部品は figures-kit2.js。（いっせいに さく えは sakura-bloom）
// 色の約束：はな＝うすい ピンク、わかば＝あかちゃ、は＝みどり、さくらんぼ＝あか。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow } = window.AHA_KIT2;
  const PINK = '#f6d3da', PINKD = '#e8a3ac', LEAF = '#7fae5a', RED = '#b23a3a', BARK = '#6b4a3a';
  const blossom = (x, y, r = 10, col = PINK) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="${-r}" rx="${r * 0.6}" ry="${r}" transform="rotate(${a})" style="fill:${col};stroke:${PINKD};stroke-width:.8"/>`).join('')}<circle r="${r * 0.3}" style="fill:#e5b844"/></g>`;
  const leaf = (x, y, s = 1, rot = 0, col = LEAF) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 0Q10 -14 0 -30Q-10 -14 0 0Z" style="fill:${col}"/>`;
  const tree = (x, y, s = 1, leaves = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 60V0L-30 -30M0 0L20 -36M-2 -10L0 -50" style="fill:none;stroke:${BARK};stroke-width:8;stroke-linecap:round"/>${[[-30, -36], [-10, -54], [14, -48], [24, -30], [-24, -18], [4, -30]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="16" style="fill:${PINK}"/>`).join('')}${leaves ? [[-34, -28], [-6, -48], [20, -40], [2, -24]].map(([a, b]) => leaf(a, b, 0.6, 30, '#b0644f')).join('') : ''}</g>`;
  const cherry = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0Q-6 -30 6 -40M10 2Q8 -26 6 -40" style="fill:none;stroke:${LEAF};stroke-width:2"/><circle cx="-10" cy="6" r="10" style="fill:${RED}"/><circle cx="10" cy="8" r="10" style="fill:${RED}"/><circle cx="-13" cy="3" r="2.5" style="fill:#fff;opacity:.6"/></g>`;
  const mochi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="34" ry="20" style="fill:#f6d3da"/><path d="M-40 6Q0 40 40 6Q30 -6 0 -2Q-30 -6 -40 6Z" style="fill:#8aa65a"/><path d="M-30 12Q0 24 30 12" style="fill:none;stroke:#6f8a44;stroke-width:1.5"/></g>`;

  // ---------- きほん ----------
  F['sakura-basics'] = {
    alt: 'さくらは バラの なかま。にほんに もとから はえて いる やせいの さくらは 10しゅるい ほど',
    svg: `${tree(110, 86, 1.3)}${blossom(240, 80, 22)}${sub('バラの なかま', 192)}`,
  };
  F['skb-wild'] = {
    alt: 'やせいの さくらを だいひょうする 3しゅるい：ヤマザクラ、エドヒガン、オオシマザクラ',
    svg: `${blossom(60, 80, 16)}${T(60, 130, 'ヤマザクラ', 'tx-s')}${blossom(160, 80, 16, '#f9e1e6')}${T(160, 130, 'エドヒガン', 'tx-s')}${blossom(260, 80, 16, '#ffffff')}${T(260, 130, 'オオシマザクラ', 'tx-s')}${sub('やせいの さくら やく 10しゅるい', 186)}`,
  };
  F['skb-kinds'] = {
    alt: 'ひとが そだてる さくらの しゅるい（ひんしゅ）は、400いじょう あると いわれる',
    svg: `${Array.from({ length: 24 }, (_, i) => blossom(40 + (i % 8) * 34, 60 + Math.floor(i / 8) * 34, 10, ['#f6d3da', '#ffffff', '#f9e1e6', '#eebcc6'][i % 4])).join('')}${sub('400しゅるい いじょう', 186)}`,
  };
  F['skb-leaf'] = {
    alt: 'ヤマザクラは はなと いっしょに あかちゃいろの わかばが でる。ソメイヨシノは はなが さく ときに はが ない',
    svg: `${tree(90, 100, 1.1, true)}${T(90, 186, 'ヤマザクラ', 'tx-s')}${tree(230, 100, 1.1)}${T(230, 186, 'ソメイヨシノ', 'tx-s')}`,
  };
  F['skb-look'] = {
    alt: 'みてみよう。さくらの えだを みて、はなと はっぱが いっしょに でて いるか くらべる',
    svg: `${tree(110, 100, 1.2, true)}${kid(240, 70, 1)}${sub('はっぱは でて いるかな', 192)}`,
  };

  // ---------- さくらもち ----------
  F['sakura-mochi'] = {
    alt: 'さくらもちの はっぱは、オオシマザクラの はを しおづけに した もの',
    svg: `${mochi(110, 100, 1.6)}${leaf(240, 120, 2.2, 0)}${T(250, 160, 'オオシマザクラ', 'tx-s')}`,
  };
  F['skm-salt'] = {
    alt: 'はを しおづけに すると、はっこうして「クマリン」と いう いい かおりの もとが できる',
    svg: `<rect x="50" y="70" width="110" height="80" rx="8" style="fill:#e6eef0;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2].map(i => leaf(80 + i * 26, 140, 1.4, 0)).join('')}${A('M170 110H210')}<path d="M240 120q10 -20 0 -40M260 120q10 -20 0 -40" style="fill:none;stroke:${PINKD};stroke-width:3"/>${T(250, 150, 'クマリン', 'tx-s')}`,
  };
  F['skm-vanilla'] = {
    alt: 'クマリンの かおりは、バニラに にて いる',
    svg: `${leaf(100, 130, 2.4)}${T(160, 100, '≒', 'tx')}<path d="M230 140Q220 90 240 50" style="fill:none;stroke:#5b3a26;stroke-width:6;stroke-linecap:round"/>${T(240, 170, 'バニラ', 'tx-s')}`,
  };
  F['skm-1717'] = {
    alt: '1717ねんから さくらもちを つくりつづけて いる みせも ある。おおきな はを 2〜3まい つかって つつむ',
    svg: `${mochi(110, 100, 1.4)}<path d="M200 60H290V150H200Z" style="fill:#f2efe6;stroke:${C.gray}"/>${T(245, 110, '1717ねん', 'tx-s')}${sub('300ねん いじょう つづく みせ', 190)}`,
  };
  F['skm-look'] = {
    alt: 'みてみよう。さくらもちの はっぱの においを かいで みる',
    svg: `${mochi(110, 110, 1.3)}${face(240, 90, 1.6, { eyes: 'closed', mouth: 'smile' })}${sub('はっぱの かおりを かごう', 190)}`,
  };

  // ---------- さくらんぼ ----------
  F['sakura-cherry'] = {
    alt: 'さくらんぼは さくらの み。たべる さくらんぼは、セイヨウミザクラ などの たべる ための さくらの み',
    svg: `${blossom(80, 90, 22, '#ffffff')}${A('M120 90H170')}${cherry(220, 100, 1.6)}${sub('はなの あとに みが なる', 190)}`,
  };
  F['skc-somei'] = {
    alt: 'ソメイヨシノには みが ならない。かんしょうようの さくらの ちいさな みは しぶくて おいしくない',
    svg: `${tree(100, 100, 1)}${ng(150, 60, 14)}<circle cx="230" cy="100" r="7" style="fill:#3a2030"/><circle cx="250" cy="106" r="7" style="fill:#3a2030"/>${T(240, 140, 'しぶい', 'tx-s')}`,
  };
  F['skc-1875'] = {
    alt: '1876ねん（めいじ 9ねん）、やまがたけんに ほっかいどうから さくらんぼの なえぎが はいった',
    svg: `<rect x="80" y="40" width="100" height="120" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(130, 110, '1876', 'tx')}${cherry(240, 100, 1.4)}`,
  };
  F['skc-yamagata'] = {
    alt: 'やまがたけんの さくらんぼは、にほんじゅうの やく 7わり',
    svg: `${bar(120, 70, 70 * 2, 30, RED, 'やまがた', 'やく 7わり')}${bar(120, 120, 30 * 2, 30, '#d9a0a0', 'ほか', 'やく 3わり')}${sub('さくらんぼの とれる りょう', 186)}`,
  };
  F['skc-sato'] = {
    alt: 'のうかの さとう えいすけが そだてた ひんしゅが、1928ねんに「さとうにしき」と なづけられた',
    svg: `${adult(90, 40, 1)}${cherry(220, 110, 1.8)}${T(220, 170, 'さとうにしき', 'tx-s')}`,
  };
  F['skc-look'] = {
    alt: 'みてみよう。こうえんの さくらに みが なって いるか、はなの あとに さがす（たべない）',
    svg: `${tree(110, 100, 1.1)}<circle cx="96" cy="56" r="5" style="fill:#3a2030"/>${kid(240, 70, 1)}${sub('みを さがそう（たべない）', 192)}`,
  };

  // ---------- はなみの れきし ----------
  F['sakura-history'] = {
    alt: 'へいあんじだいの 812ねん、さがてんのうが さくらの はなの えんかいを ひらいた。これが さくらの はなみの はじまりと される',
    svg: `${tree(90, 100, 1.1)}<path d="M170 140H290V160H170Z" style="fill:#c9634e"/>${adult(230, 30, 0.9, { shirt: '#8f83bf' })}${sub('812ねん はなの えん', 192)}`,
  };
  F['skh-ume'] = {
    alt: 'ならじだいまでは、ぎしきに うめや ももの はなを つかって いた',
    svg: `${blossom(100, 90, 24, '#ffffff')}${T(100, 150, 'うめ', 'tx-s')}${blossom(220, 90, 24, '#eebcc6')}${T(220, 150, 'もも', 'tx-s')}${sub('ならじだい', 186)}`,
  };
  F['skh-yama'] = {
    alt: 'えどじだいまで、はなみと いえば ヤマザクラだった',
    svg: `${tree(160, 86, 1.3, true)}${sub('はなみは ヤマザクラ', 192)}`,
  };
  F['skh-asuka'] = {
    alt: 'えどじだい、しょうぐん よしむねが あすかやまに なんぜんぼんもの さくらを うえ、みんなが はなみを できる ように した',
    svg: `${[0, 1, 2, 3, 4].map(i => tree(40 + i * 60, 100 - (i % 2) * 6, 0.7)).join('')}${kid(130, 120, 0.5)}${kid(190, 122, 0.5)}${sub('あすかやま', 192)}`,
  };
  F['skh-somei'] = {
    alt: 'ソメイヨシノは エドヒガンと オオシマザクラから うまれた。めいじじだいから にほんじゅうに うえられた',
    svg: `${blossom(60, 80, 16, '#f9e1e6')}${T(60, 120, 'エドヒガン', 'tx-s')}${T(110, 86, '＋', 'tx')}${blossom(160, 80, 16, '#ffffff')}${T(160, 120, 'オオシマ', 'tx-s')}${A('M190 80H220')}${blossom(260, 80, 18)}${T(260, 120, 'ソメイヨシノ', 'tx-s')}`,
  };
  F['skh-look'] = {
    alt: 'みてみよう。ちかくの さくらの めいしょが いつ できたか、おとなに しらべて もらう',
    svg: `${tree(100, 100, 1.1)}${tree(170, 104, 0.9)}${adult(260, 40, 0.9)}${sub('さくらの めいしょの れきし', 192)}`,
  };
  F['skb-north'] = {
    alt: 'きしょうだいは ふつう ソメイヨシノを みるが、ほっかいどうの いちぶでは エゾヤマザクラ、なんせいしょとうでは ヒカンザクラを みる',
    svg: `${chip(70, 80, 'エゾヤマ', '#f3e3ea', 36)}${T(70, 140, 'ほっかいどう', 'tx-s')}${chip(160, 80, 'ソメイヨシノ', PINK, 40)}${T(160, 140, 'おおくの ばしょ', 'tx-s')}${chip(250, 80, 'ヒカン', '#e889a0', 36)}${T(250, 140, 'みなみの しま', 'tx-s')}${sub('みる さくらが ちがう', 186)}`,
  };
  F['skb-parents'] = {
    alt: 'ソメイヨシノは オオシマザクラと エドヒガンの ざっしゅ',
    svg: `${blossom(70, 70, 18, '#ffffff')}${T(70, 120, 'オオシマ', 'tx-s')}${T(130, 76, '＋', 'tx')}${blossom(190, 70, 18, '#f2b5c4')}${T(190, 120, 'エドヒガン', 'tx-s')}${A('M130 140H150')}${blossom(260, 150, 18, PINK)}${T(200, 186, 'ソメイヨシノ', 'tx-s')}`,
  };
  F['skb-genome'] = {
    alt: '2025ねん、オオシマザクラの ゲノムが よみとかれた。せんしょくたいは 8つい',
    svg: `${Array.from({ length: 8 }, (_, i) => `<rect x="${40 + i * 32}" y="60" width="10" height="${60 - i * 4}" rx="5" style="fill:#d98b9a"/><rect x="${52 + i * 32}" y="60" width="10" height="${60 - i * 4}" rx="5" style="fill:#d98b9a"/>`).join('')}${T(160, 150, 'せんしょくたい 8つい', 'tx-s')}${sub('2025ねん', 186)}`,
  };
  F['skc-2012'] = {
    alt: '2012ねん、さとうにしきの はたけの ひろさが ナポレオンを ぬいて いちばんに なった',
    svg: `${bar(110, 60, 160, 28, RED, 'さとうにしき', '1い')}${bar(110, 110, 140, 28, '#e7b04a', 'ナポレオン', '')}${sub('2012ねん はたけの ひろさ', 186)}`,
  };
  F['skh-hideyoshi'] = {
    alt: 'とよとみひでよしの はなやかな はなみは、えどの ひとたちの はなみの さきがけに なった',
    svg: `${tree(90, 100, 1)}${adult(200, 95, 0.75)}<path d="M182 52L200 34L218 52Z" style="fill:#d8b23a"/>${sub('はなやかな はなみ', 190)}`,
  };
  F['skh-edo'] = {
    alt: 'えどでは あすかやま・むこうじま・うえのなどが さくらの めいしょ。もとは たはたの しごとの まえの そとでの しょくじ',
    svg: `${tree(70, 90, 0.8)}${tree(160, 90, 0.8)}${tree(250, 90, 0.8)}${kid(120, 135, 0.5)}${adult(210, 132, 0.5)}${sub('えどの さくらの めいしょ', 194)}`,
  };
  F['skm-two'] = {
    alt: 'かんとうは うすく やいた かわで まく ちょうめいじ、かんさいは つぶつぶの どうみょうじが おおい',
    svg: `${mochi(90, 90, 1)}${T(90, 140, 'かんとう', 'tx-s')}<g transform="translate(230 90)"><circle r="24" style="fill:#f6d3da"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${Math.cos(i) * 12}" cy="${Math.sin(i * 1.7) * 12}" r="3" style="fill:#eebdc7"/>`).join('')}<path d="M-30 10Q0 40 30 10" style="fill:none;stroke:#8aa65a;stroke-width:8"/></g>${T(230, 140, 'かんさい', 'tx-s')}${sub('かたちが ちがう', 186)}`,
  };
  F['sakura-words'] = {
    alt: '720ねんの『にほんしょき』の うたに「さくら」と でて くる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="4" style="fill:#f1e3c4;stroke:#b0835a;stroke-width:2"/>${T(160, 85, 'さくら', 'tx-b')}${blossom(110, 115, 8)}${blossom(210, 115, 8)}${sub('720ねんの ほん', 186)}`,
  };
  F['skr-hana'] = {
    alt: 'むかしの うたでは、「はな」と いえば さくらの こと',
    svg: `${chip(90, 90, 'はな', '#ffffff', 40, 'tx')}${T(160, 96, '＝', 'tx')}${blossom(230, 90, 30)}${sub('はなと いえば さくら', 186)}`,
  };
  F['skr-kanji'] = {
    alt: '「さくら」の むかしの じは、ちゅうごくでは もと さくらんぼの きを さした',
    svg: `${T(90, 100, '櫻', 'tx-b')}${A('M130 94H170')}${cherry(230, 90, 1.6)}${sub('もとは さくらんぼの き', 186)}`,
  };
  F['skr-front'] = {
    alt: 'さくらぜんせんは さいた ひを つないだ せん。3がつ なかごろに みなみから すすみ、5がつ はじめに ほっかいどうへ',
    svg: `<path d="M80 170Q120 130 160 120Q200 100 220 70Q240 40 270 30" style="fill:none;stroke:${C.gray};stroke-width:10;stroke-linecap:round;opacity:.35"/>${[[80, 170], [140, 128], [200, 100], [240, 52]].map(([x, y]) => blossom(x, y, 7)).join('')}<path d="M40 140Q120 90 170 70" style="fill:none;stroke:${PINKD};stroke-width:3;stroke-dasharray:6 4"/>${T(60, 190, '3がつ', 'tx-s')}${T(280, 50, '5がつ', 'tx-s')}`,
  };
  F['skr-cherry'] = {
    alt: 'えいごの チェリーは、フランスごの シェリーズの さいごの おとを まちがえて とった かたち',
    svg: `${T(90, 80, 'シェリーズ', 'tx')}${A('M150 74H180')}${T(240, 80, 'チェリー', 'tx')}${cherry(160, 140, 1.1)}${sub('さいごの おとを とった', 192)}`,
  };
  F['skr-look'] = {
    alt: 'みてみよう。さくらいろ、さくらもち、よざくら。「さくら」の つく ことばを さがす',
    svg: `${kid(60, 110, 1)}${chip(165, 52, 'さくらいろ', PINK, 40)}${chip(265, 92, 'さくらもち', '#f3e3ea', 42)}${chip(170, 140, 'よざくら', '#d7d3ea', 40)}${sub('「さくら」を さがそう', 196)}`,
  };
})();
