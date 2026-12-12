// おしっこ（きほん pub-・がまんの しくみ pud-・おねしょ pun-・れきし puh-）の絵。部品は figures-kit2.js。（きいろい わけの えは figures-sleep-pee.js）
// 色の約束：じんぞう＝あかちゃ、ぼうこう＝ピンク、おしっこ＝うすい きいろ、ち＝あか、のう＝むらさき、しめる きんにく＝みどりの わ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, bar, moon, star, ng, ok, clock } = window.AHA_KIT2;
  const KID = '#b5544a', BLAD = '#e3aab2', URINE = '#f3e08a', BRAIN = '#b9a6e0', RING = '#2e8a63';
  const kidney = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -26C18 -26 22 -10 14 -4C8 0 8 6 14 10C22 18 14 30 0 28C-18 26 -22 -24 0 -26Z" style="fill:${KID}"/>`;
  // からだの なかの みち（じんぞう→にょうかん→ぼうこう）
  const tract = (x, y, s = 1, fill = 0.5) => `<g transform="translate(${x} ${y}) scale(${s})">${kidney(-40, -60, 1)}<g transform="scale(-1 1)">${kidney(-40, -60, 1)}</g>
      <path d="M-30 -40Q-22 0 -12 30M30 -40Q22 0 12 30" style="fill:none;stroke:${URINE};stroke-width:5"/>
      <ellipse cx="0" cy="50" rx="34" ry="28" style="fill:${BLAD}"/><clipPath id="pb${x}${y}"><ellipse cx="0" cy="50" rx="30" ry="24"/></clipPath><rect x="-34" y="${74 - 48 * fill}" width="68" height="${48 * fill}" style="fill:${URINE}" clip-path="url(#pb${x}${y})"/>
      <path d="M0 78V100" style="stroke:${URINE};stroke-width:6"/><circle cx="0" cy="84" r="7" style="fill:none;stroke:${RING};stroke-width:3"/></g>`;
  const toilet = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-50" width="30" height="40" rx="4" style="fill:#f5f6f8;stroke:${C.gray}"/><ellipse cx="0" cy="-6" rx="30" ry="12" style="fill:#f5f6f8;stroke:${C.gray};stroke-width:2"/><path d="M-22 0Q-18 30 0 30Q18 30 22 0" style="fill:#f5f6f8;stroke:${C.gray};stroke-width:2"/></g>`;

  // ---------- きほん ----------
  F['pee-basics'] = {
    alt: 'おしっこは、じんぞうが ちから いらない ものと よぶんな みずを こしとって つくる。ぼうこうに ためて、そとへ だす',
    svg: `${tract(110, 100, 1)}${T(240, 50, 'じんぞう：つくる', 'tx-s')}${T(240, 110, 'ぼうこう：ためる', 'tx-s')}${T(240, 180, 'そとへ だす', 'tx-s')}${L('M190 46L156 42')}${L('M190 106L146 148')}`,
  };
  F['pub-kidney'] = {
    alt: 'じんぞうは せなかがわに ふたつ。ひとつが にぎりこぶしくらいの おおきさ',
    svg: `${kidney(90, 100, 2.2)}<g transform="translate(230 100)"><circle r="40" style="fill:${C.skin}"/>${[-24, -8, 8, 24].map(d => `<path d="M${d} -40v20" style="stroke:${C.skinD};stroke-width:2"/>`).join('')}</g>${T(90, 180, 'じんぞう', 'tx-s')}${T(230, 180, 'にぎりこぶし', 'tx-s')}`,
  };
  F['pub-filter'] = {
    alt: 'じんぞうは 1にちに やく 110〜140リットルの ちを こして、やく 1〜2リットルの おしっこを つくる（おとな）',
    svg: `<rect x="30" y="60" width="80" height="80" rx="10" style="fill:${C.red};opacity:.7"/>${T(70, 160, 'ち：やく 110〜140リットル', 'tx-s')}${A('M120 100H160')}${kidney(190, 100, 1.4)}${A('M220 100H250')}<rect x="256" y="76" width="40" height="50" rx="6" style="fill:${URINE}"/>${T(276, 160, '1〜2リットル', 'tx-s')}`,
  };
  F['pub-tube'] = {
    alt: 'おしっこは ほそい くだ（にょうかん）を とおって ぼうこうへ はこばれる',
    svg: `${tract(160, 100, 1.1, 0.3)}${T(260, 90, 'にょうかん', 'tx-s')}${L('M234 88L186 76')}`,
  };
  F['pub-bladder'] = {
    alt: 'ぼうこうは ふうせんの ような ふくろ。おとなで コップ やく 2はいぶん（やく 350〜470ミリリットル）ためられる',
    svg: `<ellipse cx="100" cy="100" rx="60" ry="50" style="fill:${BLAD}"/><ellipse cx="100" cy="114" rx="50" ry="30" style="fill:${URINE}"/>${[0, 1].map(i => `<path d="M${200 + i * 50} 60h34l-4 80h-26z" style="fill:${URINE};stroke:${C.gray}"/>`).join('')}${T(235, 170, 'コップ やく 2はい', 'tx-s')}`,
  };
  F['pub-look'] = {
    alt: 'みてみよう。1にちに なんかい トイレに いったか かぞえる',
    svg: `${toilet(90, 120, 1.4)}${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${180 + i * 20} 70v40" style="stroke:${C.green};stroke-width:4"/>`).join('')}${sub('なんかい いった？', 186)}`,
  };

  // ---------- がまんの しくみ ----------
  F['pee-hold'] = {
    alt: 'ぼうこうが いっぱいに なると のうに しらせが いき、トイレに いきたく なる。トイレで のうが ゆるめる あいずを だす',
    svg: `<ellipse cx="80" cy="60" rx="50" ry="34" style="fill:${BRAIN}"/>${T(80, 66, 'のう', 'tx-s')}${tract(220, 80, 0.9, 0.9)}${A('M190 130Q140 130 110 92')}${T(150, 186, 'いっぱい → トイレへ', 'tx-s')}`,
  };
  F['pud-fill'] = {
    alt: 'ぼうこうが ふくらんで くると、「そろそろ トイレ」と いう しらせが のうに とどく',
    svg: `${[0.2, 0.5, 0.9].map((f, i) => `<g transform="translate(${70 + i * 90} 110)"><ellipse rx="${24 + i * 8}" ry="${20 + i * 6}" style="fill:${BLAD}"/><ellipse cy="${(1 - f) * 10}" rx="${(22 + i * 8) * 0.9}" ry="${(18 + i * 6) * f}" style="fill:${URINE}"/></g>`).join('')}${T(250, 60, 'そろそろ！', 'tx-s')}${sub('ふくらむと しらせが いく', 186)}`,
  };
  F['pud-ring'] = {
    alt: 'でぐちには しめる きんにくが 2しゅるい。うちがわは かってに しまり、そとがわは じぶんで ぎゅっと しめられる',
    svg: `<ellipse cx="160" cy="70" rx="60" ry="44" style="fill:${BLAD}"/><path d="M160 114V180" style="stroke:${URINE};stroke-width:12"/><circle cx="160" cy="124" r="12" style="fill:none;stroke:${RING};stroke-width:4"/><circle cx="160" cy="152" r="14" style="fill:none;stroke:#e09d62;stroke-width:5"/>
      ${T(60, 128, 'うちがわ：かってに', 'tx-s')}${T(260, 156, 'そとがわ：じぶんで', 'tx-s')}`,
  };
  F['pud-go'] = {
    alt: 'トイレでは、のうが でぐちの きんにくを ゆるめ、ぼうこうの かべを ちぢめて、おしっこを おしだす',
    svg: `<ellipse cx="70" cy="50" rx="44" ry="28" style="fill:${BRAIN}"/>${A('M110 60L150 90')}<ellipse cx="190" cy="100" rx="40" ry="32" style="fill:${BLAD}"/>${[0, 1, 2, 3].map(i => `<path d="M${150 + i * 26} ${70 + (i % 2) * 60}l${i < 2 ? 10 : -10} ${i % 2 ? -10 : 10}" style="stroke:${C.gray};stroke-width:3"/>`).join('')}<path d="M190 132V180" style="stroke:${URINE};stroke-width:8"/>${T(270, 170, 'ぎゅっ', 'tx-s')}`,
  };
  F['pud-kids'] = {
    alt: 'こどもの やく 9わりは 5さいまでに、ひるま おしっこを がまんして トイレで できる ように なる',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => kid(30 + i * 29, 90, 0.55, { shirt: i < 9 ? C.green : C.gray })).join('')}${sub('5さいまでに やく 9わり', 180)}`,
  };
  F['pud-look'] = {
    alt: 'みてみよう。トイレに いきたく なって から、どのくらい がまんできたか、むりの ない はんいで きづいて みる',
    svg: `${kid(90, 70, 1.2)}${clock(230, 90, 34, 0, 15)}${sub('いきたく なったら はやめに トイレへ', 186)}`,
  };

  // ---------- おねしょ ----------
  F['pee-bedwetting'] = {
    alt: 'ねて いる あいだに おしっこが でて しまう おねしょは、こどもには よく ある こと',
    svg: `<rect x="40" y="100" width="240" height="40" rx="8" style="fill:#e8e0cc"/><rect x="40" y="96" width="60" height="22" rx="8" style="fill:#fff;stroke:#ccc"/><rect x="100" y="90" width="170" height="30" rx="12" style="fill:${C.blue}"/>${face(80, 92, 0.9, { eyes: 'closed', mouth: 'flat' })}${moon(270, 40, 16)}${sub('こどもには よく ある', 180)}`,
  };
  F['pun-age'] = {
    alt: 'おねしょは 5さいの やく 5にんに 1にん、10さいの やく 10にんに 1にんに ある',
    svg: `${bar(90, 60, 200 * 0.2 * 3, 26, C.blue, '5さい', 'やく 5にんに 1にん')}${bar(90, 110, 200 * 0.1 * 3, 26, C.blue, '10さい', 'やく 10にんに 1にん')}${sub('おねしょの ある こ', 180)}`,
  };
  F['pun-less'] = {
    alt: 'おねしょの ある こは、1ねんに やく 14％ずつ へって いく。おおきく なると しぜんに なくなる ことが おおい',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${50 + i * 50}" y="${60 + i * 16}" width="34" height="${100 - i * 16}" rx="4" style="fill:${C.blue};opacity:.7"/>`).join('')}<path d="M40 160H300" class="ln"/>${sub('おおきく なると へって いく', 186)}`,
  };
  F['pun-why'] = {
    alt: 'ぼうこうが いっぱいに なる まえに ちぢんで しまう、ねる まえの のみもの、ねむりが ふかくて めが さめにくい、かぞくにも あった、などが かさなって おきる',
    svg: `${['ぼうこう', 'のみもの', 'ふかい ねむり', 'かぞく'].map((s, i) => `<rect x="${20 + (i % 2) * 150}" y="${40 + Math.floor(i / 2) * 60}" width="130" height="44" rx="10" style="fill:${C.grayL}"/>${T(85 + (i % 2) * 150, 68 + Math.floor(i / 2) * 60, s, 'tx-s')}`).join('')}${sub('いくつかが かさなる', 186)}`,
  };
  F['pun-family'] = {
    alt: 'りょうしんの どちらかが こどもの ころ おねしょが あった ばあい、こどもにも ある わりあいは 44％',
    svg: `${adult(80, 40, 0.8)}${adult(150, 40, 0.8, { shirt: C.blue })}${kid(250, 70, 1)}${A('M180 110H220')}${sub('かぞくにも にやすい', 186)}`,
  };
  F['pun-noscold'] = {
    alt: 'おねしょは こどもの せいでは ない。しかると しんぱいが ふえるので、しからない',
    svg: `${adult(90, 40, 0.95)}${kid(220, 70, 1.1, { mouth: 'smile' })}<path d="M140 90q16 -20 32 0q-16 20 -32 0z" style="fill:${C.pink}"/>${sub('しからない', 186)}`,
  };
  F['pun-look'] = {
    alt: 'みてみよう。ねる まえに トイレに いく ことを、まいばん の おやくそくに する',
    svg: `${toilet(90, 120, 1.3)}${moon(200, 60, 16)}${A('M150 110H200')}<rect x="210" y="100" width="90" height="30" rx="8" style="fill:#e8e0cc"/>${sub('ねる まえに トイレ', 186)}`,
  };

  // ---------- れきし ----------
  F['pee-history'] = {
    alt: 'むかしは、おしっこも だいじな しげんだった。せんたく、かわ、はたけの ひりょう',
    svg: `${['せんたく', 'かわ', 'ひりょう'].map((s, i) => `<circle cx="${70 + i * 90}" cy="90" r="36" style="fill:${[C.waterL, '#e8d8b0', '#cfe0b8'][i]}"/>${T(70 + i * 90, 96, s, 'tx-s')}`).join('')}<rect x="140" y="140" width="40" height="40" rx="6" style="fill:${URINE}"/>`,
  };
  F['puh-fuller'] = {
    alt: 'むかしの ローマでは、おしっこから できる アンモニアで ふくを あらった。おけの なかで ふみあらいした',
    svg: `<rect x="80" y="120" width="160" height="50" rx="8" style="fill:#c9a878"/><rect x="86" y="120" width="148" height="20" style="fill:${URINE}"/>${kid(160, 40, 1.1, { shirt: '#f5f1ea' })}${sub('ふみあらい', 194)}`,
  };
  F['puh-tax'] = {
    alt: 'ローマの こうてい ウェスパシアヌスは、あつめた おしっこに ぜいきんを かけた。きんかを みせて「くさいか」と きいた はなしが のこる',
    svg: `${adult(90, 40, 0.95, { shirt: '#c9634e' })}<circle cx="220" cy="90" r="30" style="fill:${C.yellow}"/>${T(220, 96, 'きんか', 'tx-s')}${T(220, 160, 'くさいかな？', 'tx-s')}`,
  };
  F['puh-kyoto'] = {
    alt: 'きょうとでは、まちの まわりの のうかが、やさいを うりに きて、かえりに し にょうを ひりょうとして もちかえった',
    svg: `${adult(80, 50, 0.9)}<path d="M50 90h-16M110 90h16" style="stroke:${C.brown};stroke-width:3"/>${[0, 1, 2].map(i => `<circle cx="${150 + i * 18}" cy="80" r="9" style="fill:${C.green}"/>`).join('')}${A('M150 120H230')}${A('M230 140H150')}<rect x="250" y="100" width="40" height="44" rx="4" style="fill:#c9a878"/>${T(160, 186, 'やさい ⇄ ひりょう', 'tx-s')}`,
  };
  F['puh-boat'] = {
    alt: 'きょうとでは、たかせがわの ふねでも はこんだ。すいどうが ととのうと、ひりょうに つかう ことは へって いった',
    svg: `<path d="M10 140Q160 120 310 140V200H10Z" style="fill:${C.water}"/><path d="M80 120H240L224 146H96Z" style="fill:#8a6a4a"/>${[0, 1, 2].map(i => `<rect x="${110 + i * 36}" y="96" width="26" height="26" rx="3" style="fill:#c9a878"/>`).join('')}${T(160, 60, 'たかせぶね', 'tx-s')}`,
  };
  F['puh-look'] = {
    alt: 'みてみよう。おうちの トイレの みずが どこへ ながれて いくか、おとなに きいて みる',
    svg: `${toilet(90, 120, 1.3)}${A('M130 160H200')}<rect x="210" y="130" width="90" height="50" rx="6" style="fill:${C.waterL}"/>${T(255, 160, 'げすいどう？', 'tx-s')}`,
  };
  F['pub-nephron'] = {
    alt: 'じんぞう 1つに ネフロンが やく 100まん こ。しきゅうたいで こして、にょうさいかんで みずを ちに もどす',
    svg: `<circle cx="80" cy="80" r="26" style="fill:#e7b3a8"/><circle cx="80" cy="80" r="14" style="fill:${KID}"/>${T(80, 130, 'しきゅうたい', 'tx-s')}<path d="M106 80C150 80 140 130 180 130S220 60 280 80" style="fill:none;stroke:${URINE};stroke-width:8"/><path d="M150 150C180 140 210 120 260 110" style="fill:none;stroke:#d9534f;stroke-width:4"/>${A('M200 112L196 126')}${T(220, 170, 'にょうさいかん', 'tx-s')}${sub('ネフロンは やく 100まん こ', 194)}`,
  };
  F['pub-water'] = {
    alt: 'おしっこは およそ 95パーセントが みず',
    svg: `<rect x="100" y="40" width="120" height="120" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="104" y="50" width="112" height="104" style="fill:#cfe6f2"/><rect x="104" y="44" width="112" height="6" style="fill:${URINE}"/>${T(160, 108, 'みず', 'tx')}${sub('ほとんどが みず', 186)}`,
  };
  F['puy-baby'] = {
    alt: 'うまれて 1かげつの あかちゃんは 78パーセントが こうそを もって いないが、1さいの おわりには もって いないのは 5パーセント',
    svg: `${bar(120, 60, 156, 28, '#c9c2b2', 'うまれて 1かげつ', '78')}${bar(120, 110, 10, 28, '#c9c2b2', '1さいの おわり', '5')}${sub('こうそを もって いない わりあい', 186)}`,
  };
  F['pud-urge'] = {
    alt: 'ぼうこうに 200〜350ミリリットル たまると、いきたい かんじが はじまる',
    svg: `<ellipse cx="100" cy="110" rx="50" ry="42" style="fill:${BLAD}"/><clipPath id="pudu"><ellipse cx="100" cy="110" rx="44" ry="36"/></clipPath><rect x="50" y="110" width="100" height="40" style="fill:${URINE}" clip-path="url(#pudu)"/>${A('M150 90L200 60')}<circle cx="235" cy="55" r="26" style="fill:${BRAIN}"/>${T(100, 176, '200〜350ミリリットル', 'tx-s')}${T(235, 110, 'いきたいな', 'tx-s')}`,
  };
  F['pun-def'] = {
    alt: '5さいを すぎて、つきに 1かい いじょうの おねしょが 3かげつより ながく つづくと「やにょうしょう」と よぶ',
    svg: `${['1', '2', '3'].map((m, i) => `<rect x="${50 + i * 80}" y="50" width="60" height="60" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${moon(80 + i * 80, 74, 10)}${T(80 + i * 80, 102, m + 'かげつめ', 'tx-s')}`).join('')}${sub('5さいを すぎて つきに 1かい いじょう', 160)}${sub('やにょうしょう', 186)}`,
  };
  F['pun-three'] = {
    alt: 'めが さめにくい、ぼうこうに ためられる りょうが すくない、よるの おしっこが おおい、が かさなると おねしょに なりやすい',
    svg: `<circle cx="100" cy="80" r="42" style="fill:#d9d0f0;opacity:.8"/><circle cx="160" cy="80" r="42" style="fill:${BLAD};opacity:.8"/><circle cx="130" cy="125" r="42" style="fill:${URINE};opacity:.8"/>${T(80, 70, 'めざめ', 'tx-s')}${T(180, 70, 'ぼうこう', 'tx-s')}${T(130, 145, 'よるの りょう', 'tx-s')}${T(260, 100, 'かさなる', 'tx-s')}`,
  };
  F['pun-evening'] = {
    alt: 'ねる 2〜3じかん まえからは のみものを ひかえめに。ねて いる こを むりに おこさない',
    svg: `${clock(80, 80, 30, 7, 0)}<rect x="60" y="130" width="40" height="30" rx="4" style="fill:#cfe6f2;stroke:${C.gray}"/>${ng(100, 125, 14)}${moon(230, 60, 14)}${face(230, 120, 1.2, { eyes: 'closed' })}${T(230, 172, 'おこさない', 'tx-s')}${T(80, 186, 'のみものは ひかえめ', 'tx-s')}`,
  };
  F['puh-osaka'] = {
    alt: 'おおさかの まわりの むらは 1769ねんに なかまを つくった。しょうわ30ねんだいに かがくひりょうが ひろまると、つかうことは きゅうに へった',
    svg: `<path d="M30 150H140" style="stroke:#8a6a4a;stroke-width:4"/><rect x="50" y="110" width="40" height="40" style="fill:#c9a06a"/><rect x="95" y="118" width="30" height="32" style="fill:#c9a06a"/>${T(85, 180, '1769ねん', 'tx-s')}${A('M150 120H180')}<rect x="200" y="90" width="50" height="60" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(225, 125, 'ひりょう', 'tx-s')}${T(225, 180, 'しょうわ30ねんだい', 'tx-s')}`,
  };
  F['pee-words'] = {
    alt: '「にょう」は、ひとが たって おしっこを する かたちから できた じ',
    svg: `${adult(105, 88, 0.85)}<path d="M114 110Q140 125 145 160" style="fill:none;stroke:${URINE};stroke-width:4;stroke-dasharray:4 4"/>${A('M180 100H210')}${T(255, 110, '尿', 'tx-b')}${sub('かたちから できた じ', 194)}`,
  };
  F['puw-old'] = {
    alt: 'むかしは ゆばり・いばり・しと・ししとも いった',
    svg: `${['ゆばり', 'いばり', 'しと', 'しし'].map((s, i) => `<rect x="${30 + i * 70}" y="60" width="56" height="56" rx="8" style="fill:#f1e3c4"/>${T(58 + i * 70, 94, s, 'tx-s')}`).join('')}${sub('むかしの よびかた', 170)}`,
  };
  F['puw-names'] = {
    alt: 'しょうべん・しょうすい・しょうよう・おしっこは、おなじ ものを さす ことば',
    svg: `<circle cx="160" cy="95" r="26" style="fill:${URINE}"/>${[['しょうべん', 70, 50], ['しょうすい', 250, 50], ['しょうよう', 70, 140], ['おしっこ', 250, 140]].map(([s, x, y]) => `<path d="M160 95L${x} ${y}" style="stroke:${C.gray};stroke-width:1.5"/><rect x="${x - 44}" y="${y - 16}" width="88" height="30" rx="14" style="fill:#ffffff;stroke:${C.gray}"/>${T(x, y + 5, s, 'tx-s')}`).join('')}${sub('1120ねんごろの ほんにも', 192)}`,
  };
  F['puw-water'] = {
    alt: 'えいごの ユーリンは、「みず」や「えきたい」を あらわす ことばに つながる',
    svg: `${T(90, 96, 'ユーリン', 'tx')}${A('M140 90H180')}<path d="M240 50C265 85 275 100 275 115A35 35 0 0 1 205 115C205 100 215 85 240 50Z" style="fill:#cfe6f2"/>${T(240, 120, 'みず', 'tx-s')}${sub('もとは「みず」の ことば', 186)}`,
  };
  F['puw-urea'] = {
    alt: 'にょうその えいご ユリアも、ユーリンの なかまの ことば',
    svg: `<rect x="40" y="60" width="100" height="50" rx="25" style="fill:${URINE}"/>${T(90, 92, 'ユーリン', 'tx-s')}<rect x="180" y="60" width="100" height="50" rx="25" style="fill:#f7e8b8"/>${T(230, 92, 'ユリア', 'tx-s')}${T(230, 140, 'にょうそ', 'tx-s')}${sub('なかまの ことば', 186)}`,
  };
  F['puw-look'] = {
    alt: 'みてみよう。おしっこを、かぞくが どんな ことばで よんで いるか きいて みる',
    svg: `${kid(80, 100, 0.9)}${adult(245, 92, 0.85)}<rect x="120" y="40" width="90" height="34" rx="14" style="fill:#ffffff;stroke:${C.gray}"/>${T(165, 62, 'なんて よぶ？', 'tx-s')}${sub('かぞくに きいて みよう', 192)}`,
  };
})();
