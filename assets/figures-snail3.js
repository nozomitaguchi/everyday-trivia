// カタツムリの殻はなぜほとんど右巻きなのか（trivia/snail-coiling-history.md）と、
// 「カタツムリ」「でんでんむし」「まいまい」（trivia/snail-words.md）の絵。部品は figures-snail2.js の window.AHA_SNAIL。
// 色の約束：みぎまき＝ちゃいろ、ひだりまき＝むらさきがかった いろ、おかあさん＝もも、いでんし＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SNAIL;
  if (!S) return;
  const { T, C, f1, panel, arrow, shell, snail, slug, leaf, eye, drop, upright } = S;
  const L = { fill: '#c7b8d8' }; // ひだりまき の から
  const PURP = '#8f83bf';
  const box = '0 0 320 190';

  // ================= れきし（みぎまき・ひだりまき） =================
  F['snail-coiling-history'] = {
    alt: 'からの さきを うえ、くちを こちらに むけると、ほとんどの からは くちが みぎに くる（みぎまき）。ひだりに くるのが ひだりまき',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${upright(96, 160, 1.15, 1)}${upright(230, 160, 1.15, -1, L)}
${T(96, 182, 'みぎまき', 'tx')}${T(230, 182, 'ひだりまき', 'tx')}`,
  };

  F['snh-how-to-tell'] = {
    alt: 'からの とがった さき（かくちょう）を うえに、くちを こちらに むけて みる。くちが みぎに みえたら みぎまき、ひだりに みえたら ひだりまき',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${upright(140, 168, 1.3, 1)}
${T(60, 30, 'さきを うえ', 'tx-s')}${arrow(88, 34, 126, 38, C.red, 1.6)}
${T(262, 120, 'くちが みぎ', 'tx-s')}${arrow(230, 128, 176, 138, C.red, 1.6)}
${T(262, 150, '＝ みぎまき', 'tx')}`,
  };

  F['snh-mirror'] = {
    alt: 'みぎまきと ひだりまきは、かがみに うつしたような かたち。どう まわしても かさねられない。みぎてと ひだりての かんけいと おなじ',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${upright(86, 150, 1, 1)}${upright(234, 150, 1, -1, L)}
<path d="M160 18V170" style="stroke:${C.blue};stroke-width:3;stroke-dasharray:6 4"/>
${T(160, 182, 'かがみ', 'tx-s')}`,
  };

  F['snh-ratio'] = {
    alt: 'せかいの まきがいの なかまの 9わりいじょうは みぎまき',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${[...Array(10)].map((_, i) => upright(36 + i * 28, 120, 0.42, i === 9 ? -1 : 1, i === 9 ? L : {})).join('')}
${T(160, 160, '10この うち 9こいじょうが みぎまき', 'tx-s')}`,
  };

  F['snh-japan'] = {
    alt: 'しらべた しゅの うち、ひだりまきの わりあいは きたアメリカでは 689しゅの うち 0.6パーセント、にほんでは 861しゅの うち 18.0パーセント',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${T(84, 50, 'きたアメリカ', 'tx', 'middle')}
<rect x="150" y="34" width="150" height="24" rx="4" style="fill:#e8d6bc"/>
<rect x="150" y="34" width="1" height="24" style="fill:${PURP}"/>
${T(225, 80, '0.6パーセント', 'tx-s')}
${T(84, 128, 'にほん', 'tx', 'middle')}
<rect x="150" y="112" width="150" height="24" rx="4" style="fill:#e8d6bc"/>
<rect x="150" y="112" width="27" height="24" rx="4" style="fill:${PURP}"/>
${T(225, 158, '18.0パーセント', 'tx-s')}
${T(84, 176, 'むらさき：ひだりまき', 'tx-s')}`,
  };

  F['snh-kiseru'] = {
    alt: 'ひだりまきの しゅるいが たくさん いる かは、キセルガイの なかまだけ。ヒダリマキマイマイも から が ひだりまき',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<g transform="translate(90 156) scale(-1 1)">
${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${-i * 1.2}" cy="${-12 - i * 16}" rx="${11 - i * 0.9}" ry="9" style="fill:#c7b8d8;stroke:${C.shellD};stroke-width:1.3"/>`).join('')}
<ellipse cx="6" cy="-8" rx="6" ry="8" style="fill:#7a5236;stroke:${C.shellD};stroke-width:1.6"/>
</g>
${T(90, 180, 'キセルガイ', 'tx-s')}
${upright(228, 160, 1, -1, L)}
${T(228, 180, 'ヒダリマキマイマイ', 'tx-s')}`,
  };

  // おや と こ（おかあさんの いでんしで こが きまる）
  F['snh-1923'] = {
    alt: '1923ねん、イギリスの ボイコットと ダイバーは、ふつうは みぎまきの モノアラガイの なかまに でる ひだりまきを そだてて、まきの むきの うけつがれかたを しらべた',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
<rect x="40" y="70" width="240" height="90" rx="10" style="fill:#d7e7ee;stroke:${C.blue};stroke-width:1.4"/>
${upright(110, 148, 0.65, 1)}${upright(160, 148, 0.65, -1, L)}${upright(210, 148, 0.65, 1)}
${T(160, 40, '1923ねん イギリス', 'tx')}
${T(160, 182, 'ひだりまきを そだてて しらべる', 'tx-s')}`,
  };

  F['snh-mother'] = {
    alt: 'こどもの まきの むきは、こどもの いでんしでは なく、おかあさんの いでんしで、うまれる まえに きまる',
    box,
    svg: `${panel(4, 4, 312, 182, C.warm)}
<circle cx="80" cy="64" r="34" style="fill:#f3d3d8;stroke:#b86a78;stroke-width:1.4"/>
${upright(80, 92, 0.5, 1)}
${T(80, 120, 'おかあさん', 'tx-s')}
${arrow(122, 64, 178, 64, '#b86a78', 2)}
${T(150, 48, 'きめる', 'tx-s')}
${[0, 1, 2].map(i => `<circle cx="${210 + i * 36}" cy="64" r="15" style="fill:#fbf8ee;stroke:#c9c2ae;stroke-width:1.3"/>${upright(210 + i * 36, 76, 0.22, 1)}`).join('')}
${T(246, 104, 'こども', 'tx-s')}
${T(160, 168, 'こどもの いでんしでは きまらない', 'tx-s')}`,
  };

  F['snh-2003'] = {
    alt: '2003ねん、あさみ たかひろと うえしま れいは、1つの いでんしが かがみの かたちの からを つくり、もとの しゅと こうびできない べつの しゅを うむと はっぴょうした',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="116" y="64" width="88" height="30" rx="6" style="fill:${C.blue}"/>${T(160, 84, 'いでんし', 'tx-w')}
${arrow(140, 96, 90, 120, '#5b5a52', 1.6)}${arrow(180, 96, 230, 120, '#5b5a52', 1.6)}
${upright(80, 180, 0.55, 1)}${upright(240, 180, 0.55, -1, L)}
${T(160, 40, '2003ねん', 'tx')}
${T(160, 150, 'べつの しゅに', 'tx-s')}`,
  };

  F['snh-mating'] = {
    alt: 'みぎまきの なかに ひだりまきが でても、からだの むきが ぎゃくで こうびの あいてが みつからず、こを のこしにくい。おおい ほうの まきが ゆうりに なる',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${[[50, 70], [110, 60], [170, 74], [80, 130], [150, 140]].map(([x, y]) => upright(x, y, 0.36, 1)).join('')}
${upright(250, 120, 0.5, -1, L)}
<path d="M196 108L222 124M222 108L196 124" style="stroke:${C.red};stroke-width:3;stroke-linecap:round"/>
${T(250, 150, 'あいてが いない', 'tx-s')}
${T(110, 176, 'おおい ほうが ゆうり', 'tx-s')}`,
  };

  // 8つの さいぼう（うえから みた）。tw=1 とけいまわりに ずれる、-1 はんとけいまわり
  const cells8 = (x, y, tw = 1, s = 1) => {
    let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
    [[-16, -16], [16, -16], [16, 16], [-16, 16]].forEach(([a, b]) => { g += `<circle cx="${a}" cy="${b}" r="17" style="fill:#f0e2b0;stroke:${C.shellD};stroke-width:1.3"/>`; });
    [[-16, -16], [16, -16], [16, 16], [-16, 16]].forEach(([a, b]) => {
      const ang = Math.atan2(b, a) + tw * 0.75, r = 22;
      g += `<circle cx="${f1(r * Math.cos(ang) * 0.55)}" cy="${f1(r * Math.sin(ang) * 0.55)}" r="9" style="fill:#e3aab2;stroke:#b86a78;stroke-width:1.2"/>`;
    });
    return g + '</g>';
  };

  F['snh-2009'] = {
    alt: '2009ねん、くろだ れいこたちは、じゅせいらんが 4つから 8つの さいぼうに わかれる とき、ほそい ガラスぼうで さいぼうを おして ぎゃくむきに わかれさせた。すると まきも ないぞうも ぎゃくの かいが そだった',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${cells8(80, 96, -1, 1.3)}
<path d="M120 30L96 74" style="stroke:${C.gray};stroke-width:3;stroke-linecap:round"/>
${T(150, 28, 'ガラスぼう', 'tx-s')}
${arrow(140, 100, 190, 100, '#5b5a52', 2)}
${upright(248, 160, 0.95, -1, L)}
${T(160, 180, '8つの さいぼうの ときに おす', 'tx-s')}`,
  };

  F['snh-8cell'] = {
    alt: 'まきの むきは、たまごが まだ 8つの さいぼうの ときの ならびかたで きまる。ならびかたが かがみの ように ぎゃくに なると、まきも ぎゃくに なる',
    box,
    svg: `${panel(4, 4, 150, 182, C.warm)}${panel(166, 4, 150, 182, C.paper)}
${cells8(79, 70, 1, 1.15)}${cells8(241, 70, -1, 1.15)}
<path d="M44 30A44 44 0 0 1 118 36" style="fill:none;stroke:${C.red};stroke-width:2"/>${arrow(112, 30, 120, 40, C.red, 1.6)}
<path d="M276 30A44 44 0 0 0 202 36" style="fill:none;stroke:${C.red};stroke-width:2"/>${arrow(208, 30, 200, 40, C.red, 1.6)}
${upright(79, 168, 0.6, 1)}${upright(241, 168, 0.6, -1, L)}
${T(79, 186, 'みぎまき', 'tx-s')}${T(241, 186, 'ひだりまき', 'tx-s')}`,
  };

  // ヘビの したあご（うえから みた U じ）
  F['snh-snake-teeth'] = {
    alt: 'カタツムリを たべる セダカヘビの なかまの したあごの はは、みぎの ほうが ひだりより おおい。うまれる まえから 6ぽんほど おおい',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<path d="M90 40C90 140 120 170 160 170C200 170 230 140 230 40" style="fill:none;stroke:${C.bodyD};stroke-width:12;stroke-linecap:round"/>
${[...Array(6)].map((_, i) => `<path d="M${98 + i * 1} ${54 + i * 18}l10 -3l-10 -4" style="fill:#fff;stroke:${C.gray};stroke-width:1"/>`).join('')}
${[...Array(12)].map((_, i) => `<path d="M${222 - Math.min(i, 9) * 0.6} ${50 + i * 9.5}l-10 -3l10 -4" style="fill:#fff;stroke:${C.gray};stroke-width:1"/>`).join('')}
${T(50, 110, 'ひだり', 'tx-s')}${T(50, 128, 'すくない', 'tx-s')}
${T(272, 110, 'みぎ', 'tx-s')}${T(272, 128, 'おおい', 'tx-s')}
${T(160, 24, 'したあご（うえから）', 'tx-s')}`,
  };

  F['snh-snake-range'] = {
    alt: 'みぎまきを たべるのに あった みぎききの あごなので、ひだりまきは おそわれても よく いきのびる。じっけんでは ひだりまきの 87.5パーセントが いきのびた。ヘビの いる ちいきでは ひだりまきの ぞくが 11.8パーセント、いない ちいきでは 5.0パーセント',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${T(160, 28, 'ひだりまきの ぞくの わりあい', 'tx-s')}
<rect x="70" y="${160 - 118}" width="60" height="118" style="fill:${PURP}" opacity="0.85"/>
<rect x="190" y="${160 - 50}" width="60" height="50" style="fill:${PURP}" opacity="0.85"/>
<path d="M50 160H270" style="stroke:${C.gray};stroke-width:1.6"/>
${T(100, 100, '11.8', 'tx-w')}${T(220, 104, '5.0', 'tx')}
${T(100, 178, 'ヘビが いる', 'tx-s')}${T(220, 178, 'ヘビが いない', 'tx-s')}`,
  };

  F['snh-gene'] = {
    alt: '2016ねん、ひだりまきの けいとうでは、ホルミンを つくる いでんし Lsdia1 の 1もじが ぬけて、ただしい タンパクしつが つくられない ことが わかった',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${['ア', 'ク', 'ゲ', 'シ', 'ト'].map((c, i) => `<rect x="${40 + i * 48}" y="50" width="40" height="40" rx="6" style="fill:${C.blue}"/>${T(60 + i * 48, 77, c, 'tx-w')}`).join('')}
${T(160, 34, 'みぎまき', 'tx-s')}
${['ア', 'ク', '', 'シ', 'ト'].map((c, i) => c ? `<rect x="${40 + i * 48}" y="120" width="40" height="40" rx="6" style="fill:${PURP}"/>${T(60 + i * 48, 147, c, 'tx-w')}` : `<rect x="${40 + i * 48}" y="120" width="40" height="40" rx="6" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>`).join('')}
${T(160, 112, 'ひだりまき（1もじ ぬけ）', 'tx-s')}
${T(160, 182, 'たとえの もじ', 'tx-s')}`,
  };

  F['snh-crispr'] = {
    alt: '2019ねん、あべ まさのりと くろだ れいこは、いでんしを ねらって きる ぎじゅつで みぎまきの けいとうの Lsdia1 を はたらかなく した。すると ひだりまきの こが うまれ、なんせだい たっても ひだりまきの ままだった',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${upright(50, 130, 0.55, 1)}
${arrow(80, 90, 112, 90, '#5b5a52', 1.6)}
<path d="M120 76l14 14l-14 14M134 76l-14 14l14 14" style="fill:none;stroke:${C.red};stroke-width:2.4"/>
${T(127, 124, 'きる', 'tx-s')}
${arrow(146, 90, 176, 90, '#5b5a52', 1.6)}
${[0, 1, 2].map(i => upright(200 + i * 40, 130, 0.45, -1, L)).join('')}
${T(240, 156, 'なんせだいも', 'tx-s')}${T(240, 172, 'ひだりまき', 'tx-s')}`,
  };

  F['snh-people'] = {
    alt: '1923ねん おかあさんで きまる、2003ねん べつの しゅに、2009ねん 8さいぼうの ならび、2010ねん みぎききの ヘビ、2019ねん いでんし Lsdia1、と すこしずつ わかって きた',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${[['1923', 'おかあさんで きまる'], ['2003', 'べつの しゅに なる'], ['2009', '8さいぼうの ならび'], ['2010', 'みぎききの ヘビ'], ['2019', 'きめる いでんし']].map(([y, s], i) => `<rect x="16" y="${14 + i * 34}" width="288" height="28" rx="6" style="fill:${i % 2 ? '#e4eef4' : '#fbeee0'}"/>${T(56, 33 + i * 34, y, 'tx-k')}${T(190, 33 + i * 34, s, 'tx-k')}`).join('')}`,
  };

  F['snh-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1923', t: 'まきは おかあさんの', t2: 'いでんしで きまる', c: 'pink' },
    { y: '2003', t: '1つの いでんしで', t2: 'こうびできない べつの しゅ', c: 'blue' },
    { y: '2009', t: '8さいぼうの ときに', t2: 'おすと ぎゃくまきに', c: 'yellow' },
    { y: '2010', t: 'みぎききの ヘビに', t2: 'ひだりまきは たべられにくい', c: 'green' },
    { y: '2016', t: 'ひだりまきの いでんしに', t2: '1もじ ぬけ', c: 'purple' },
    { y: '2019', t: 'いでんしを きると', t2: 'ひだりまきの こが うまれる', c: 'purple' },
  ], 'カタツムリの まきの むきが わかって きた れきし。1923ねん おかあさんの いでんしで きまる、2003ねん 1つの いでんしで べつの しゅに、2009ねん 8さいぼうの ときに おすと ぎゃくまき、2010ねん みぎききの ヘビ、2016ねん いでんしの 1もじ ぬけ、2019ねん いでんしを きると ひだりまきの こ');

  F['snh-open'] = {
    alt: 'さいしょに なぜ みぎまきが おおく なったのかは、ここで みた しりょうには かかれて いない。わかって いるのは、おおい ほうの まきが こうびで ゆうりに なる こと',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${upright(110, 150, 0.8, 1)}
<circle cx="230" cy="90" r="40" style="fill:#fff;stroke:${C.gray};stroke-width:1.6"/>
${T(230, 104, '？', 'tx-b')}
${T(160, 180, 'さいしょの わけは まだ', 'tx-s')}`,
  };

  F['snh-look'] = {
    alt: 'みつけた カタツムリの からを、さわらずに、とがった さきが うえに なる むきから みる。くちは みぎか ひだりか。おおくは みぎ',
    box,
    svg: `${panel(4, 4, 312, 182, C.sky)}
${leaf(16, 172, 220, 16, 0)}
${upright(120, 168, 1.1, 1)}
<circle cx="140" cy="146" r="22" style="fill:none;stroke:${C.red};stroke-width:2.4"/>
${eye(266, 96, 1.1)}
${T(266, 144, 'くちは', 'tx-s')}${T(266, 160, 'どっち？', 'tx-s')}`,
  };

  // ================= ことば =================
  const card = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${fill};stroke:${C.gray};stroke-width:1.2"/>`;

  F['snail-words'] = {
    alt: 'おなじ いきものに、「カタツムリ」「でんでんむし」「まいまい」と いくつも なまえが ある',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${snail(160, 150, 1.3)}
${card(14, 20, 96, 34, '#fbeee0')}${T(62, 43, 'カタツムリ', 'tx-s')}
${card(116, 20, 96, 34, '#e4eef4')}${T(164, 43, 'でんでんむし', 'tx-s')}
${card(218, 20, 90, 34, '#e9f2e0')}${T(263, 43, 'まいまい', 'tx-s')}`,
  };

  F['snw-katatsuburi'] = {
    alt: '「かたつむり」は「かたつぶり」が かわった ことば。「つぶり」は まるい まきがい、「かた」は「かたい」とも「かさ」とも いう',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${card(30, 30, 260, 40, '#fbeee0')}${T(160, 57, 'かた ＋ つぶり', 'tx-b')}
${arrow(96, 74, 80, 98, '#5b5a52', 1.4)}${arrow(220, 74, 236, 98, '#5b5a52', 1.4)}
${T(80, 118, 'かたい？', 'tx-s')}${T(80, 136, 'かさ？', 'tx-s')}
${shell(236, 136, 28, { baby: 0 })}${T(236, 182, 'まるい まきがい', 'tx-s')}`,
  };

  F['snw-tsubu'] = {
    alt: 'ツムリは ツブ（つぼ）、つまり からが ふくらんだ まきがいの いみ。カタツムリは、なまえの なかに まきがいが はいって いる',
    box,
    svg: `${panel(4, 4, 312, 182, C.warm)}
<path d="M60 150C40 130 44 80 70 64H110C136 80 140 130 120 150Z" style="fill:#e8d6bc;stroke:${C.shellD};stroke-width:1.6"/>
<rect x="64" y="54" width="52" height="12" rx="4" style="fill:#d9b07a;stroke:${C.shellD}"/>
${T(90, 176, 'つぼ', 'tx-s')}
<text class="tx-b" x="160" y="112" text-anchor="middle">＝</text>
${shell(240, 104, 40, { baby: 0 })}
${T(240, 176, 'ふくらんだ まきがい', 'tx-s')}`,
  };

  F['snw-wamyosho'] = {
    alt: 'カタツムリと いう なまえは、むかしの じしょ『わみょうしょう』に でて いて、そのころの きょうの みやこの ふつうの なまえだった',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="60" y="30" width="110" height="140" rx="4" style="fill:#f4efe2;stroke:${C.shellD};stroke-width:1.4"/>
${[0, 1, 2, 3].map(i => `<path d="M${150 - i * 22} 46V150" style="stroke:${C.gray};stroke-width:1.2" opacity="0.6"/>`).join('')}
<rect x="60" y="30" width="10" height="140" style="fill:#b0835a"/>
${T(115, 186, 'わみょうしょう', 'tx-s')}
<path d="M210 120L240 90L270 120Z" style="fill:#c9634e"/><rect x="216" y="120" width="48" height="34" style="fill:#f0e2b0;stroke:${C.shellD}"/>
${T(240, 74, 'みやこ', 'tx-s')}`,
  };

  F['snw-dende'] = {
    alt: '「でんでんむし」は「ででむし」が かわった ことば。「でで」は「つのよ でい でい」、からから でて こいと はやす ことば',
    box,
    svg: `${panel(4, 4, 312, 182, C.sky)}
${snail(110, 160, 1.3, { noTent: false })}
<path d="M200 60C220 40 280 40 296 60C304 76 290 92 260 92L246 106L248 92C220 90 196 78 200 60Z" style="fill:#fff;stroke:${C.gray};stroke-width:1.4"/>
${T(250, 72, 'でろ でろ', 'tx')}`,
  };

  F['snw-song'] = {
    alt: '1911ねんに もんぶしょうが だした『じんじょうしょうがくしょうか』の 1ねんせいようの ほんに、「かたつむり」の うたが のって いる。さくし・さっきょくは わからない',
    box,
    svg: `${panel(4, 4, 312, 182, C.warm)}
<rect x="40" y="30" width="140" height="130" rx="4" style="fill:#fbf8ee;stroke:${C.shellD};stroke-width:1.4"/>
${[0, 1, 2, 3, 4].map(i => `<path d="M54 ${60 + i * 8}H166" style="stroke:${C.gray};stroke-width:1"/>`).join('')}
<circle cx="80" cy="76" r="5" style="fill:${C.ink}"/><circle cx="110" cy="68" r="5" style="fill:${C.ink}"/><circle cx="140" cy="84" r="5" style="fill:${C.ink}"/>
${T(110, 130, 'かたつむり', 'tx')}
${snail(250, 150, 0.8)}
${T(250, 40, '1911ねん', 'tx')}${T(250, 60, '1ねんせいの うた', 'tx-s')}`,
  };

  F['snw-maimai'] = {
    alt: 'マイマイの なまえは、かさを かぶった まいに にた すがたから と いう みかたと、うずが まわって みえるから と いう みかたが ある',
    box,
    svg: `${panel(4, 4, 150, 182, C.warm)}${panel(166, 4, 150, 182, C.cool)}
<path d="M40 70L79 40L118 70Z" style="fill:#b0835a;stroke:${C.shellD}"/>
<circle cx="79" cy="82" r="12" style="fill:#f3d3b8;stroke:#c99a78"/>
<path d="M79 94L60 150H98Z" style="fill:#e3aab2;stroke:#b86a78"/>
<path d="M66 110L40 96M92 110L118 96" style="stroke:#b86a78;stroke-width:3;stroke-linecap:round"/>
${T(79, 176, 'まい？', 'tx')}
${shell(241, 92, 46, { baby: 0, turns: 3 })}
<path d="M200 40A56 56 0 0 1 290 50" style="fill:none;stroke:${C.red};stroke-width:2"/>
${arrow(282, 44, 292, 54, C.red, 1.6)}
${T(241, 176, 'うずが まわる？', 'tx-s')}`,
  };

  F['snw-zukan'] = {
    alt: 'がくもんで つかう なまえは マイマイ。ずかんには、ミスジマイマイや ヒダリマキマイマイの ように、なまえの おわりが マイマイの しゅるいが ならぶ',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="24" y="20" width="272" height="150" rx="6" style="fill:#fbf8ee;stroke:${C.gray};stroke-width:1.4"/>
<path d="M160 20V170" style="stroke:${C.gray};stroke-width:1.2"/>
${snail(90, 90, 0.6)}${T(92, 120, 'ミスジ', 'tx-s')}${T(92, 138, 'マイマイ', 'tx-s')}
${upright(230, 100, 0.5, -1, L)}${T(230, 120, 'ヒダリマキ', 'tx-s')}${T(230, 138, 'マイマイ', 'tx-s')}`,
  };

  F['snw-rings'] = {
    alt: 'にほんれっとうには、デンデンムシ、マイマイ、カタツムリ、ツブリ、ナメクジが、きょうとを まんなかに わの ように ならぶ',
    box: '0 0 320 270',
    svg: `${panel(4, 4, 312, 262, C.paper)}
${['#c9dbe6', '#d8c3d9', '#e9c8a6', '#e3d5a8', '#c7d9b0'].map((c, i) => `<circle cx="160" cy="135" r="${128 - i * 22}" style="fill:${c};stroke:#fff;stroke-width:2"/>`).join('')}
${T(160, 116, 'デンデン', 'tx-k')}${T(160, 132, 'ムシ', 'tx-k')}
<circle cx="160" cy="142" r="3.5" style="fill:${C.red}"/>${T(160, 160, 'きょうと', 'tx-s')}
${T(160, 89, 'マイマイ', 'tx-k')}${T(160, 67, 'カタツムリ', 'tx-k')}${T(160, 45, 'ツブリ', 'tx-k')}${T(160, 23, 'ナメクジ', 'tx-k')}`,
  };

  F['snw-rings-table'] = {
    alt: 'きょうとに ちかい いちばん うちがわが デンデンムシ、その そとが マイマイと カタツムリ、いちばん そとがわが ツブリと ナメクジ',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
${[['うち', 'デンデンムシ', '#c7d9b0'], ['なか', 'マイマイ・カタツムリ', '#e9c8a6'], ['そと', 'ツブリ・ナメクジ', '#c9dbe6']].map(([a, b, c], i) => `<rect x="20" y="${24 + i * 52}" width="280" height="42" rx="8" style="fill:${c}"/>${T(56, 51 + i * 52, a, 'tx-k')}${T(190, 51 + i * 52, b, 'tx-k')}`).join('')}`,
  };

  F['snw-wave'] = {
    alt: 'あたらしい ことばは ぶんかの ちゅうしん（きょうと）で うまれて そとへ ひろがる。だから そとがわほど ふるい ことばが のこる。やなぎた くにおは これを ほうげんしゅうけんろんと なづけた',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${[0, 1, 2].map(i => `<circle cx="160" cy="96" r="${24 + i * 26}" style="fill:none;stroke:${C.blue};stroke-width:2" opacity="${0.9 - i * 0.25}"/>`).join('')}
<circle cx="160" cy="96" r="6" style="fill:${C.red}"/>
${arrow(184, 96, 236, 96, C.red, 1.8)}${arrow(136, 96, 84, 96, C.red, 1.8)}
${T(160, 182, 'あたらしい ことばが そとへ', 'tx-s')}
${T(40, 30, 'ふるい', 'tx-s', 'start')}${T(280, 30, 'ふるい', 'tx-s', 'end')}`,
  };

  F['snw-book'] = {
    alt: '『かぎゅうこう』は 1930ねんに とうきょうの とうこうしょいんから 173ページの ほんとして でた',
    box,
    svg: `${panel(4, 4, 312, 182, C.warm)}
<rect x="100" y="24" width="120" height="146" rx="4" style="fill:#e8d6bc;stroke:${C.shellD};stroke-width:1.6"/>
<rect x="100" y="24" width="12" height="146" style="fill:#b0835a"/>
${T(166, 70, 'かぎゅうこう', 'tx')}
${snail(166, 140, 0.5)}
${T(270, 70, '1930ねん', 'tx-s')}${T(270, 90, '173ページ', 'tx-s')}`,
  };

  F['snw-cochlea'] = {
    alt: 'かんじでは「蝸牛」と かいて かたつむりの こと。みみの おくの、おとを きく ところも、カタツムリの からの ような かたちなので「かぎゅう」と いう',
    box,
    svg: `${panel(4, 4, 150, 182, C.paper)}${panel(166, 4, 150, 182, C.warm)}
${shell(79, 96, 46, { baby: 0, turns: 2.6 })}${T(79, 176, 'カタツムリの から', 'tx-s')}
<path d="M196 60C210 30 260 30 270 70C276 100 254 120 250 150" style="fill:none;stroke:#c99a78;stroke-width:6;stroke-linecap:round"/>
${shell(232, 100, 24, { baby: 0, turns: 2.4, fill: '#f3d3d8' })}
${T(241, 176, 'みみの おく', 'tx-s')}`,
  };

  F['snw-gastropod'] = {
    alt: 'えいごの gastropod（ふくそくるい）は、ギリシャごの「い（おなか）」と「あし」から。「おなかが あし」と いう いみ',
    box,
    svg: `${panel(4, 4, 312, 182, C.cool)}
${snail(160, 120, 1.6)}
<rect x="94" y="122" width="150" height="10" rx="5" style="fill:${C.red}" opacity="0.7"/>
${T(160, 160, 'おなか ＝ あし', 'tx')}
${T(160, 182, 'ガストロ ＋ ポッド', 'tx-s')}`,
  };

  F['snw-look'] = {
    alt: 'ずかんや はくぶつかんの なふだで、なまえの おわりが マイマイの しゅるいを さがして かぞえる。いえの ひとに、カタツムリを なんと よぶか きいて みる',
    box,
    svg: `${panel(4, 4, 312, 182, C.paper)}
<rect x="30" y="30" width="150" height="120" rx="6" style="fill:#fbf8ee;stroke:${C.gray};stroke-width:1.4"/>
${[0, 1, 2].map(i => `${snail(70, 60 + i * 36, 0.32)}<rect x="100" y="${46 + i * 36}" width="66" height="14" rx="3" style="fill:#f0e2b0"/>${T(133, 57 + i * 36, '〜マイマイ', 'tx-s')}`).join('')}
${eye(250, 86, 1.2)}
${T(250, 140, 'なんて よぶ？', 'tx-s')}`,
  };
})();
