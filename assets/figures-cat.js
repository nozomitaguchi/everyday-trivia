// ネコ（きほん・ゴロゴロ・れきし・ことば）の絵。
// 色の約束：ネコ＝ちゃいろの しまの ない トラねこ（#d99a5b）、こえ・おと＝あお、ほね・むかし＝うす ちゃ、ひと＝はだいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { cat: '#d99a5b', catD: '#a86a35', wild: '#c9b27a', wildD: '#8a7448', pink: '#e3aab2', skin: '#f3d9c2', hair: '#4a3b30', sound: '#6a98bd', bone: '#efe3c8', night: '#2f3d55', moon: '#f0d36a', sand: '#ead9a8', sea: '#cde2e8', black: '#2b2b2b' };

  // すわった ネコ（よこむき、みぎを むく）。col で いろ、eye で めの かたち
  const catSit = (x, y, s = 1, col = C.cat, dark = C.catD, opt = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-22 40Q-40 40 -38 20Q-36 2 -18 -6Q-8 -10 4 -6Q16 0 18 20Q20 40 4 40Z" style="fill:${col}"/>
      <path d="M-38 34Q-60 34 -58 10" style="fill:none;stroke:${col};stroke-width:7;stroke-linecap:round"/>
      <circle cx="10" cy="-18" r="16" style="fill:${col}"/>
      <path d="M0 -30L4 -46L14 -32Z M14 -32L24 -44L26 -26Z" style="fill:${col}"/>
      <path d="M6 -33L7 -40L11 -33Z" style="fill:${C.pink}"/>
      <ellipse cx="17" cy="-20" rx="3" ry="${opt.slit ? 3.4 : 3.4}" style="fill:#e5b844"/><ellipse cx="17" cy="-20" rx="${opt.round ? 2.6 : 0.9}" ry="3" class="coal"/>
      <path d="M24 -13L27 -12L24 -10Z" style="fill:${C.pink}"/>
      ${opt.whisk === false ? '' : `<path d="M22 -10L44 -16M22 -8L46 -6M22 -6L42 2" style="stroke:#7a7a7a;stroke-width:1"/>`}
      <path d="M-6 40V30M6 40V28" style="stroke:${dark};stroke-width:1.4"/></g>`;
  // ネコの かお（まえ）
  const catFace = (x, y, s = 1, col = C.cat, opt = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 -14L-36 -50L-14 -32Q0 -36 14 -32L36 -50L40 -14Q44 26 0 30Q-44 26 -40 -14Z" style="fill:${col}"/>
      <path d="M-33 -38L-31 -22L-20 -30Z M33 -38L31 -22L20 -30Z" style="fill:${C.pink}"/>
      ${[-17, 17].map(ex => `<ellipse cx="${ex}" cy="-4" rx="9" ry="10" style="fill:#e5b844"/><ellipse cx="${ex}" cy="-4" rx="${opt.round ? 7 : 2.4}" ry="${opt.round ? 8 : 8.5}" class="coal"/>`).join('')}
      <path d="M-4 8L4 8L0 13Z" style="fill:${C.pink}"/>
      ${opt.mouth ? `<path d="M0 13Q-5 19 -9 16M0 13Q5 19 9 16" class="ln thin"/>` : ''}
      ${opt.whisk === false ? '' : `<path d="M-28 10L-56 4M-28 14L-58 16M-28 18L-54 26M28 10L56 4M28 14L58 16M28 18L54 26" style="stroke:#7a7a7a;stroke-width:1.2"/>`}</g>`;
  const human = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-30" r="11" style="fill:${C.skin}"/><path d="M-11 -32Q-11 -43 0 -43Q11 -43 11 -33Q4 -39 -11 -32Z" style="fill:${C.hair}"/><path d="M-12 -16H12L14 22H-14Z" class="blue"/><path d="M-9 22V44M9 22V44" style="stroke:#555;stroke-width:6"/></g>`;
  const mouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="12" ry="7" class="gray"/><circle cx="10" cy="-5" r="4" class="gray"/><circle cx="13" cy="-1" r="1" class="coal"/><path d="M-12 2Q-22 6 -26 0" class="ln thin"/></g>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="11" style="fill:none;stroke:#2e8a63;stroke-width:3"/>`;
  const ng = (x, y) => `<path d="M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}" style="stroke:#c9634e;stroke-width:3.5;stroke-linecap:round"/>`;
  const wave = (x, y, w, n = 5, h = 6, c = C.sound) => { let d = `M${x} ${y}`; const step = w / (n * 2); for (let i = 0; i < n * 2; i++) d += `Q${x + step * (i + 0.5)} ${y + (i % 2 ? h : -h)} ${x + step * (i + 1)} ${y}`; return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2.4"/>`; };
  const paw = (x, y, s = 1, claws = false) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="14" rx="26" ry="24" style="fill:${C.cat}"/>
      <path d="M-12 22Q0 8 12 22Q14 34 0 34Q-14 34 -12 22Z" style="fill:${C.pink}"/>
      ${[-17, -6, 6, 17].map((cx, i) => `<ellipse cx="${cx}" cy="${i === 0 || i === 3 ? 4 : -1}" rx="5.5" ry="6.5" style="fill:${C.pink}"/>`).join('')}
      ${claws ? [-17, -6, 6, 17].map((cx, i) => `<path d="M${cx - 2} ${(i === 0 || i === 3 ? 4 : -1) - 6}Q${cx} ${(i === 0 || i === 3 ? 4 : -1) - 20} ${cx + 4} ${(i === 0 || i === 3 ? 4 : -1) - 18}Q${cx + 1} ${(i === 0 || i === 3 ? 4 : -1) - 10} ${cx + 2} ${(i === 0 || i === 3 ? 4 : -1) - 6}Z" style="fill:#f7f2e6;stroke:#8a8a8a;stroke-width:1"/>`).join('') : ''}</g>`;

  // ---------- きほん ----------
  F['cat-basics'] = {
    alt: 'すわった ネコ。みみ・め・ひげ・した・つめ・にくきゅう に しるしが ついて いる',
    svg: `${catSit(150, 104, 2)}
      ${T(150, 20, 'みみ', 'tx-s')}${L('M162 24L170 34')}
      ${T(250, 52, 'ひげ', 'tx-s')}${L('M236 50L222 76')}
      ${T(232, 30, 'め', 'tx-s')}${L('M226 34L186 62')}
      ${T(16, 188, 'つめ・にくきゅう', 'tx-s', 'start')}${L('M106 182L128 182')}
      ${T(260, 188, 'しっぽ', 'tx-s', 'end')}`,
  };
  F['ctb-family'] = {
    alt: 'ネコの なかま。いえの ネコの もとは リビアヤマネコ。ライオンや トラも おなじ ネコの なかま',
    svg: `${catSit(70, 120, 1.2)}${catSit(190, 120, 1.2, C.wild, C.wildD)}
      ${A('M150 128H112')}${T(70, 186, 'いえの ネコ', 'tx-s')}${T(190, 186, 'リビアヤマネコ', 'tx-s')}
      ${T(130, 30, 'もとは この ヤマネコ', 'tx')}
      <circle cx="286" cy="70" r="18" style="fill:#e5b844"/><circle cx="286" cy="70" r="11" style="fill:#e9c98a"/>${T(310, 112, 'ライオンや', 'tx-s', 'end')}${T(310, 130, 'トラも', 'tx-s', 'end')}${T(310, 148, 'なかま', 'tx-s', 'end')}`,
  };
  F['ctb-size'] = {
    alt: 'ネコの おおきさ。からだの ながさは 36から 55センチ、おもさは 2から 7.5キロ',
    svg: `${catSit(110, 100, 1.6)}
      <rect x="40" y="170" width="200" height="14" rx="2" class="pale"/>${[0, 1, 2, 3, 4, 5].map(i => L(`M${40 + i * 40} 170V178`)).join('')}
      ${T(140, 198, 'からだ 36〜55センチ', 'tx-s')}
      <rect x="252" y="120" width="44" height="40" rx="6" class="gray"/>${T(274, 145, '2〜7.5', 'tx-s')}${T(274, 112, 'キロ', 'tx-s')}`,
  };
  F['ctb-night'] = {
    alt: 'よるの くさむら。ネコが みを ひくくして、ネズミに そっと ちかづく。ひとりで まちぶせを する',
    svg: `<rect width="320" height="200" style="fill:${C.night}"/><circle cx="270" cy="40" r="16" style="fill:${C.moon}"/>
      <path d="M0 170Q80 150 160 168Q240 186 320 164V200H0Z" style="fill:#3f5a48"/>
      <g transform="translate(110 150) scale(1.3)"><path d="M-40 10Q-40 -6 -14 -8Q14 -10 22 2L24 12H-40Z" style="fill:${C.cat}"/><circle cx="28" cy="-2" r="11" style="fill:${C.cat}"/><path d="M24 -10L27 -20L33 -10Z" style="fill:${C.cat}"/><circle cx="33" cy="-3" r="2" style="fill:#e5f06a"/><path d="M-40 6Q-58 8 -62 -2" style="fill:none;stroke:${C.cat};stroke-width:5;stroke-linecap:round"/></g>
      ${mouse(250, 160, 1)}${A('M170 140Q200 128 228 146')}
      <text class="tx-w" x="160" y="30" text-anchor="middle">よるに そっと ちかづく</text>`,
  };
  F['ctb-claws'] = {
    alt: 'ネコの まえあし。あるく ときは つめを しまって いて、つかまる ときだけ つめを だす',
    svg: `${paw(90, 90, 1.5, false)}${paw(230, 90, 1.5, true)}
      ${T(90, 172, 'あるく とき', 'tx-s')}${T(90, 190, 'しまう', 'tx-s')}${T(230, 172, 'つかまる とき', 'tx-s')}${T(230, 190, 'だす', 'tx-s')}${A('M140 100H176')}`,
  };
  F['ctb-pads'] = {
    alt: 'あしの うらの にくきゅうが クッションに なって、あるいても おとが しない',
    svg: `${paw(90, 70, 1.4)}
      <path d="M180 140H300" style="stroke:#b0835a;stroke-width:6"/>
      <g transform="translate(240 112)"><ellipse rx="26" ry="10" style="fill:${C.pink}"/></g>${A('M240 70V96')}
      ${T(240, 170, 'ふわっ（おとが しない）', 'tx-s')}${T(90, 160, 'にくきゅう', 'tx-s')}`,
  };
  F['ctb-whiskers'] = {
    alt: 'ネコが せまい すきまに かおを いれて、ひげの さきが かべに ふれるかで ひろさを たしかめる',
    svg: `<rect x="190" y="20" width="30" height="64" class="pale"/><rect x="190" y="116" width="30" height="64" class="pale"/>
      ${catFace(120, 100, 1.1)}
      <circle cx="190" cy="84" r="4" style="fill:#c9634e"/><circle cx="190" cy="116" r="4" style="fill:#c9634e"/>
      ${T(310, 96, 'ひげで', 'tx-s', 'end')}${T(310, 114, 'すきまを', 'tx-s', 'end')}${T(310, 132, 'はかる', 'tx-s', 'end')}`,
  };
  F['ctb-pupil'] = {
    alt: 'ネコの ひとみ。あかるい ところでは ほそく、くらい ところでは まるく おおきく ひらく',
    svg: `<rect x="10" y="20" width="145" height="150" rx="10" style="fill:#fff6d8"/><rect x="165" y="20" width="145" height="150" rx="10" style="fill:${C.night}"/>
      ${catFace(82, 100, 1.1, C.cat, { whisk: false })}${catFace(237, 100, 1.1, C.cat, { whisk: false, round: true })}
      ${T(82, 190, 'あかるい：ほそい', 'tx-s')}${T(237, 190, 'くらい：まるい', 'tx-s')}`,
  };
  F['ctb-teeth'] = {
    alt: 'ネコの は。こどもの はは 26ぽん、5から 7かげつで おとなの は 30ぽんに はえかわる',
    svg: `<g transform="translate(80 100)"><path d="M-50 -20Q0 -46 50 -20" style="fill:none;stroke:${C.pink};stroke-width:14"/>${[-40, -26, -12, 2, 16, 30].map(x => `<path d="M${x} -30L${x + 5} -16L${x + 10} -30Z" class="white"/>`).join('')}</g>
      <g transform="translate(240 100)"><path d="M-56 -20Q0 -50 56 -20" style="fill:none;stroke:${C.pink};stroke-width:14"/>${[-48, -34, -20, -6, 8, 22, 36].map((x, i) => `<path d="M${x} -32L${x + 6} -14L${x + 12} -32Z" class="white"/>`).join('')}<path d="M-50 -30L-44 -4L-38 -30Z" class="white"/><path d="M38 -30L44 -4L50 -30Z" class="white"/></g>
      ${A('M140 90H170')}${T(80, 130, 'こども 26ぽん', 'tx-s')}${T(240, 130, 'おとな 30ぽん', 'tx-s')}${T(160, 170, '5〜7かげつで はえかわる', 'tx')}`,
  };
  F['ctb-tongue'] = {
    alt: 'ネコの したの とげ。やく 300ぽんの とげの さきが くぼんで いて、つばを ためて けの おくへ はこぶ',
    svg: `<path d="M20 120Q20 60 90 60Q150 60 150 120Z" style="fill:${C.pink}"/>${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(c => `<path d="M${46 + c * 24 + (r % 2) * 10} ${74 + r * 9}l6 -5" style="stroke:#b77;stroke-width:2"/>`).join('')).join('')}
      <g transform="translate(240 110)"><path d="M-14 40Q-10 -10 10 -46Q16 -48 14 -40Q4 -6 6 40Z" class="white"/><path d="M-14 40Q-10 -10 10 -46Q16 -48 14 -40Q4 -6 6 40Z" class="ln thin"/><path d="M10 -40Q2 -30 4 -20Q10 -26 12 -38Z" style="fill:${C.sound}"/></g>
      ${L('M150 80L220 70', 'thin dash')}${T(310, 176, 'さきの くぼみに つば', 'tx-s', 'end')}${T(85, 150, 'とげ やく 300ぽん', 'tx-s')}`,
  };
  F['ctb-groom'] = {
    alt: 'ネコは 1にち やく 2じかんはん けづくろいを する。けに ついた つばが かわく とき、からだが ひんやり する',
    svg: `${catSit(110, 110, 1.6)}<path d="M150 70Q160 64 170 70" style="fill:none;stroke:${C.pink};stroke-width:4"/>
      <circle cx="250" cy="80" r="40" class="white"/><circle cx="250" cy="80" r="40" class="ln thin"/>${L('M250 80V50', '')}${L('M250 80L270 90', '')}
      ${T(250, 144, '1にち やく', 'tx-s')}${T(250, 162, '2じかんはん', 'tx-s')}${T(110, 190, 'つばが かわいて ひんやり', 'tx-s')}`,
  };
  F['ctb-righting'] = {
    alt: 'ネコが おちる とき、みみの おくで うえと したを かんじて、からだを くるっと まわして あしから つく',
    svg: `<g transform="translate(60 50) rotate(180)"><path d="M-24 8Q-24 -8 0 -8Q24 -8 24 8Z" style="fill:${C.cat}"/><circle cx="26" cy="-6" r="9" style="fill:${C.cat}"/></g>
      <g transform="translate(150 100) rotate(90)"><path d="M-24 8Q-24 -8 0 -8Q24 -8 24 8Z" style="fill:${C.cat}"/><circle cx="26" cy="-6" r="9" style="fill:${C.cat}"/></g>
      <g transform="translate(240 160)"><path d="M-24 8Q-24 -8 0 -8Q24 -8 24 8Z" style="fill:${C.cat}"/><circle cx="26" cy="-6" r="9" style="fill:${C.cat}"/>${L('M-18 8V18M16 8V18', '')}</g>
      ${A('M80 60Q110 70 130 86')}${A('M170 120Q196 140 214 148')}
      <path d="M0 182H320" style="stroke:#b0835a;stroke-width:4"/>${T(160, 30, 'みみの おくで むきを かんじる', 'tx-s')}`,
  };
  F['ctb-look'] = {
    alt: 'みてみよう。しゃしんや どうがで、ネコの あしの うらと ひとみの かたちを みる。しらない ネコには さわらない',
    svg: `<rect x="20" y="30" width="130" height="110" rx="8" class="white"/><rect x="20" y="30" width="130" height="110" rx="8" class="ln thin"/>${paw(85, 70, 1)}
      <rect x="170" y="30" width="130" height="110" rx="8" class="white"/><rect x="170" y="30" width="130" height="110" rx="8" class="ln thin"/>${catFace(235, 92, 0.8, C.cat, { whisk: false })}
      ${T(85, 160, 'あしの うら', 'tx-s')}${T(235, 160, 'ひとみの かたち', 'tx-s')}${T(160, 188, 'しらない ネコには さわらない', 'tx-s')}`,
  };

  // ---------- ゴロゴロ ----------
  F['cat-purr'] = {
    alt: 'めを ほそめた ネコの のどから、ゴロゴロの なみが でて いる',
    svg: `${catFace(120, 110, 1.3, C.cat, { mouth: true })}${wave(190, 120, 110, 5, 8)}${wave(190, 140, 90, 4, 6)}
      ${T(250, 80, 'ゴロゴロ', 'tx-b')}`,
  };
  const neck = (x, y, open) => `<g transform="translate(${x} ${y})"><rect x="-22" y="-50" width="44" height="100" rx="20" style="fill:${C.pink}"/>
      <rect x="-10" y="-50" width="20" height="100" style="fill:#fff6f0"/>
      ${open ? `<path d="M-10 0H-3M3 0H10" style="stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>` : `<path d="M-10 0H10" style="stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>`}</g>`;
  F['ctp-larynx'] = {
    alt: 'のどの なかの こえの とびら。きんにくが とびらを あけたり しめたり を くりかえして ゴロゴロに なる',
    svg: `${neck(80, 100, true)}${neck(200, 100, false)}${A('M110 80Q140 60 170 80')}${A('M170 120Q140 140 110 120')}
      ${T(80, 176, 'ひらく', 'tx-s')}${T(200, 176, 'とじる', 'tx-s')}${T(140, 24, 'こえの とびらが パタパタ', 'tx')}${wave(240, 100, 70, 3, 6)}`,
  };
  F['ctp-both-ways'] = {
    alt: 'ニャーは いきを はく ときだけ。ゴロゴロは すう ときも はく ときも なる',
    svg: `${T(80, 30, 'ニャー', 'tx-b')}${T(240, 30, 'ゴロゴロ', 'tx-b')}
      ${A('M40 70H120')}${T(80, 60, 'はく', 'tx-s')}${ok(80, 92)}
      ${A('M120 140H40')}${T(80, 130, 'すう', 'tx-s')}${ng(80, 162)}
      ${A('M200 70H280')}${T(240, 60, 'はく', 'tx-s')}${ok(240, 92)}
      ${A('M280 140H200')}${T(240, 130, 'すう', 'tx-s')}${ok(240, 162)}
      ${L('M160 40V186', 'thin dash')}`,
  };
  F['ctp-hz'] = {
    alt: 'ゴロゴロは 1びょうに やく 25から 150かい ふるえる ひくい おと',
    svg: `${wave(30, 70, 260, 4, 14)}${T(160, 40, 'ゴロゴロ：1びょうに 25〜150かい', 'tx')}
      ${wave(30, 150, 260, 14, 10, '#c9a0c8')}${T(160, 120, 'ひとの こえ：もっと こまかい', 'tx-s')}`,
  };
  F['ctp-pad'] = {
    alt: 'こえを だす ひだの なかに やわらかい パッドが ある。のうから まいかい あいずを おくらなくても、いきを とおすと ゆっくり ふるえる',
    svg: `<rect x="60" y="30" width="200" height="140" rx="20" style="fill:${C.pink}"/>
      <path d="M80 100Q130 70 154 100Q130 130 80 100Z" style="fill:#f7e2d8"/><path d="M240 100Q190 70 166 100Q190 130 240 100Z" style="fill:#f7e2d8"/>
      <ellipse cx="120" cy="100" rx="18" ry="10" style="fill:#e5b844"/><ellipse cx="200" cy="100" rx="18" ry="10" style="fill:#e5b844"/>
      ${A('M160 190V140')}${T(160, 20, 'ひだの なかの パッド（きいろ）', 'tx-s')}${T(290, 160, 'いき', 'tx-s')}`,
  };
  F['ctp-not-blood'] = {
    alt: 'むかしは むねの おおきな ちの くだの ながれで なると いわれた。いまは ありそうに ないと されて いる。のどが うごかない ネコは ゴロゴロ しない',
    svg: `<path d="M60 40V170" style="stroke:#c9634e;stroke-width:14"/>${ng(60, 100)}${T(60, 190, 'ちの ながれ', 'tx-s')}
      ${neck(190, 100, true)}${ok(250, 60)}${T(190, 190, 'のどの とびら', 'tx-s')}`,
  };
  F['ctp-kitten'] = {
    alt: 'うまれて 2かごろの こネコが ゴロゴロ。おかあさんに「だいじょうぶ」「ここに いるよ」と つたえると かんがえられて いる',
    svg: `${catSit(100, 110, 1.7)}<g transform="translate(190 160) scale(0.7)"><ellipse rx="30" ry="16" style="fill:${C.cat}"/><circle cx="26" cy="-8" r="12" style="fill:${C.cat}"/></g>
      ${wave(220, 130, 60, 3, 5)}${T(240, 60, 'ここに いるよ', 'tx-s')}${T(240, 78, 'だいじょうぶ', 'tx-s')}`,
  };
  F['ctp-hurt'] = {
    alt: 'ゴロゴロは きもちいい ときだけ ではない。けがを したり いたかったり する ときにも なる',
    svg: `${catFace(80, 100, 1, C.cat, { mouth: true })}${catFace(240, 100, 1, C.cat)}<rect x="226" y="60" width="28" height="10" rx="3" class="white" transform="rotate(-20 240 65)"/>
      ${T(80, 168, 'きもちいい', 'tx-s')}${T(240, 168, 'いたい ときも', 'tx-s')}${wave(130, 120, 40, 2, 4)}${wave(290, 120, 26, 1, 4)}`,
  };
  F['ctp-bigcats'] = {
    alt: 'ゴロゴロ できる ネコ：イエネコ・チーター・ピューマ。ほんとうの ゴロゴロを しない ネコ：ライオン・トラ・ヒョウ',
    svg: `${T(80, 30, 'ゴロゴロ する', 'tx')}${T(240, 30, 'しない', 'tx')}
      ${T(80, 70, 'イエネコ', 'tx-s')}${T(80, 100, 'チーター', 'tx-s')}${T(80, 130, 'ピューマ', 'tx-s')}${ok(80, 166)}
      ${T(240, 70, 'ライオン', 'tx-s')}${T(240, 100, 'トラ', 'tx-s')}${T(240, 130, 'ヒョウ', 'tx-s')}${ng(240, 166)}${L('M160 40V186', 'thin dash')}`,
  };
  F['ctp-look'] = {
    alt: 'みてみよう。かって いる ネコが ゴロゴロ いって いる とき、すう ときも はく ときも おとが つづくか きく。むりに さわらない',
    svg: `${catSit(110, 110, 1.6)}${wave(170, 80, 60, 3, 5)}
      ${T(160, 180, 'すう ときも、はく ときも？', 'tx')}`,
  };

  // ---------- れきし ----------
  F['cat-history'] = {
    alt: 'ネコと ひとの ねんぴょう。9500ねん まえの キプロス、エジプト、やよい じだいの いき、へいあん じだいの くろねこ',
    svg: `<path d="M20 110H300" style="stroke:#b0835a;stroke-width:4"/>
      ${[[56, '9500ねんまえ', 'キプロス'], [124, '5000ねんまえ', 'エジプト'], [196, 'やよい', 'いき'], [266, '889ねん', 'くろねこ']].map(([x, a, b], i) => `<circle cx="${x}" cy="110" r="7" class="${['brown', 'yellow', 'green', 'coal'][i]}"/>${T(x, i % 2 ? 150 : 84, a, 'tx-s')}${T(x, i % 2 ? 168 : 66, b, 'tx-s')}`).join('')}
      ${catSit(290, 50, 0.5, C.black, '#111')}`,
  };
  F['cth-wildcat'] = {
    alt: 'むぎを たくわえる むらに ネズミが あつまり、ネズミを ねらって ヤマネコが じぶんから やって きた',
    svg: `<path d="M20 70L60 40L100 70Z" class="brown"/><rect x="30" y="70" width="60" height="50" class="pale"/>${[0, 1, 2].map(i => `<path d="M${40 + i * 18} 140V110" style="stroke:#c8a24a;stroke-width:3"/><ellipse cx="${40 + i * 18}" cy="108" rx="4" ry="8" style="fill:#e5b844"/>`).join('')}
      ${mouse(150, 130, 1.2)}${catSit(250, 110, 1.3, C.wild, C.wildD)}${A('M200 120H176')}${A('M126 126H100')}
      ${T(160, 30, 'むらの むぎ → ネズミ → ヤマネコ', 'tx')}${T(160, 186, 'やく 8000ねん まえ', 'tx-s')}`,
  };
  F['cth-cyprus'] = {
    alt: 'キプロスの 9500ねん まえの おはか。ひとの ほねから 40センチ はなれて ネコの ほねが あった。しまには もともと ネコが いないので、ふねで はこばれた',
    svg: `<rect x="20" y="40" width="200" height="120" rx="10" style="fill:${C.sand}"/>
      <g transform="translate(90 100)"><circle cx="-40" r="10" class="white"/><path d="M-30 0H30M-20 -8V8M0 -8V8M20 -8V8" style="stroke:#fff;stroke-width:5"/></g>
      <g transform="translate(180 100)"><circle cx="-12" r="6" class="white"/><path d="M-6 0H16" style="stroke:#fff;stroke-width:4"/></g>
      ${L('M130 128H162', 's-red')}${T(146, 146, '40センチ', 'tx-s')}
      <path d="M240 120Q270 112 300 120L292 134H248Z" class="brown"/>${T(270, 100, 'ふねで', 'tx-s')}${T(120, 30, '9500ねん まえの おはか', 'tx')}`,
  };
  F['cth-egypt'] = {
    alt: 'エジプトの おはかの かべに、ネコの え。いまから 5000ねんほど まえの もの',
    svg: `<path d="M40 170L120 50L200 170Z" style="fill:${C.sand}"/>
      <rect x="210" y="40" width="90" height="130" rx="4" style="fill:#f3e7c4"/>${catSit(258, 110, 0.9, '#2b2b2b', '#111', { whisk: false })}
      ${T(160, 190, 'おはかの かべの ネコの え', 'tx-s')}`,
  };
  F['cth-spread'] = {
    alt: 'エジプトの ネコが、ふねや みちの こうえきで、まわりの くにへ ひろがった。きげんぜん 1500ねん ごろから',
    svg: `<rect width="320" height="200" style="fill:${C.sea}"/>
      <path d="M0 140Q60 120 120 140L160 200H0Z M180 120Q240 100 320 110V200H170Z M40 40Q120 20 200 40Q260 60 320 40V0H40Z" style="fill:${C.sand}"/>
      <circle cx="150" cy="170" r="8" class="yellow"/>${A('M150 160Q120 100 80 60')}${A('M160 160Q220 120 270 70')}${A('M140 170Q80 150 40 160')}
      ${T(160, 100, 'ふねで ひろがる', 'tx-s')}`,
  };
  F['cth-tabby'] = {
    alt: 'しまもようの ネコは、ちゅうせいに あらわれ、18せいき ごろに ふつうに なった',
    svg: `${catSit(100, 110, 1.6, C.wild, C.wildD)}
      <g transform="translate(230 110) scale(1.6)">${catSit(0, 0, 1, '#b5a080', '#6d5c40')}<path d="M-30 6Q-20 0 -10 6M-32 18Q-20 12 -8 18M-28 30Q-18 24 -6 30" style="fill:none;stroke:#5a4a34;stroke-width:3"/></g>
      ${A('M150 110H180')}${T(230, 190, '18せいき ごろ ふつうに', 'tx-s')}`,
  };
  F['cth-karakami'] = {
    alt: 'ながさきけん いきの カラカミいせきから、やよい じだいの イエネコの まえあしの ほねが でた',
    svg: `<path d="M60 120Q50 70 90 60Q130 56 140 90Q150 130 110 150Q70 160 60 120Z" class="green"/>${T(100, 110, 'いき', 'tx-s')}
      <circle cx="116" cy="84" r="5" class="red"/>${A('M126 84Q170 70 200 80')}
      <g transform="translate(250 100) rotate(-20)"><rect x="-40" y="-5" width="80" height="10" rx="5" style="fill:${C.bone}"/><circle cx="-40" r="9" style="fill:${C.bone}"/><circle cx="40" r="8" style="fill:${C.bone}"/></g>
      ${T(250, 160, 'まえあしの ほね', 'tx-s')}${T(160, 190, 'やよい じだい', 'tx')}`,
  };
  F['cth-sutra'] = {
    alt: 'ほとけさまの おしえの まきものを、ネズミから まもる ために ネコを ふねに のせた という いいつたえ',
    svg: `<path d="M20 140Q160 170 300 140L280 170H40Z" class="brown"/>${[0, 1, 2].map(i => `<rect x="${70 + i * 40}" y="108" width="30" height="30" rx="4" style="fill:#f3e7c4"/><rect class="ln thin" x="${70 + i * 40}" y="108" width="30" height="30" rx="4"/>`).join('')}
      ${catSit(230, 110, 0.9)}${mouse(40, 128, 0.8)}${ng(60, 100)}${T(160, 40, 'まきものを ネズミから まもる？', 'tx')}${T(160, 64, '（いいつたえ）', 'tx-s')}`,
  };
  F['cth-uda'] = {
    alt: 'うだてんのうの にっきに かかれた くろねこ。ながさ やく 45センチ、たかさ やく 18センチ。ネズミとりが じょうず',
    svg: `${catSit(120, 90, 1.6, C.black, '#111')}
      ${L('M40 164H180', 's-red')}${T(110, 186, 'ながさ やく 45センチ', 'tx-s')}${L('M210 64V154', 's-red')}${T(222, 114, 'たかさ', 'tx-s', 'start')}${T(222, 132, 'やく 18センチ', 'tx-s', 'start')}`,
  };
  F['cth-look'] = {
    alt: 'みてみよう。えほんや ずかんの ネコの え・しゃしんで、しまもようの ネコと もようの ない ネコを さがして くらべる',
    svg: `${catSit(90, 110, 1.4, '#b5a080', '#6d5c40')}<path d="M60 116Q72 108 84 116M58 130Q72 122 86 130" style="fill:none;stroke:#5a4a34;stroke-width:3"/>
      ${catSit(230, 110, 1.4, '#f2f2f2', '#bbb')}${T(90, 190, 'しまもよう', 'tx-s')}${T(230, 190, 'もよう なし', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['cat-words'] = {
    alt: '「ねこ」の なまえ。なきごえの「ね」に、かわいいの「こ」が ついた',
    svg: `${catFace(80, 110, 1.1, C.cat, { mouth: true })}${T(200, 90, 'ね ＋ こ', 'tx-b')}${T(200, 130, 'なきごえ ＋ かわいい', 'tx-s')}`,
  };
  F['ctw-ne-ko'] = {
    alt: '「ね」は ネコの なきごえを まねた おと。「こ」は かわいいと おもう きもちを あらわす',
    svg: `${catFace(70, 100, 0.9, C.cat, { mouth: true })}${T(230, 70, '「ね」＝なきごえ', 'tx-s')}<path d="M220 120C220 110 236 106 240 118C244 106 260 110 260 120C260 134 240 146 240 146C240 146 220 134 220 120Z" class="pink"/>${T(240, 170, '「こ」＝かわいい', 'tx-s')}`,
  };
  F['ctw-nekoma'] = {
    alt: 'へいあん じだいの じてん「わみょうしょう」には「ねこま」と いう よみが ある',
    svg: `<rect x="100" y="20" width="120" height="160" rx="4" style="fill:#f3e7c4"/><rect class="ln thin" x="100" y="20" width="120" height="160" rx="4"/>
      ${T(160, 60, 'わみょうしょう', 'tx-s')}${T(160, 110, 'ねこま', 'tx-b')}${T(160, 150, '（むかしの じてん）', 'tx-s')}`,
  };
  F['ctw-ryoiki'] = {
    alt: 'にほんりょういきには「たぬき」の じを かいて「ねこ」と よませる ところが ある',
    svg: `<rect x="60" y="30" width="200" height="140" rx="6" style="fill:#f3e7c4"/>${T(160, 70, 'にほんりょういき', 'tx-s')}${T(120, 120, '狸', 'tx-b')}${A('M150 114H186')}${T(220, 120, 'ネコ', 'tx-b')}${T(160, 156, 'おなじ じで よんだ', 'tx-s')}`,
  };
  F['ctw-kanji'] = {
    alt: 'かんじの「猫」の よみ「ビョウ」も、なきごえを まねた おとと される',
    svg: `<text class="tx-b" x="100" y="130" text-anchor="middle" style="font-size:80px">猫</text>${A('M160 100H190')}${T(250, 100, 'ビョウ', 'tx-b')}${T(250, 134, '（なきごえ から？）', 'tx-s')}`,
  };
  F['ctw-cat'] = {
    alt: 'えいごの キャットは、ふるい えいごの キャット、ラテンごの カットゥス から。もとは アフリカの ことば かも しれない',
    svg: `${['カディス？', 'カットゥス', 'キャット', 'キャット'].map((s, i) => `<rect x="${10 + i * 78}" y="80" width="70" height="40" rx="8" class="${i === 3 ? 'yellow' : 'pale'}"/>${T(45 + i * 78, 105, s, 'tx-s')}${i < 3 ? A(`M${80 + i * 78} 100H${88 + i * 78}`) : ''}`).join('')}
      ${T(45, 150, 'アフリカ', 'tx-s')}${T(123, 150, 'ラテンご', 'tx-s')}${T(201, 150, 'ふるい えいご', 'tx-s')}${T(279, 150, 'いま', 'tx-s')}`,
  };
  F['ctw-myobu'] = {
    alt: 'まくらのそうしに でて くる ネコは、くらいを もらって「みょうぶの おとど」と よばれた',
    svg: `${catSit(110, 110, 1.6, '#f2f2f2', '#bbb')}<path d="M110 50L118 30L126 50Z" class="coal"/>
      ${T(240, 80, 'みょうぶの', 'tx')}${T(240, 108, 'おとど', 'tx')}${T(240, 140, 'くらいを', 'tx-s')}${T(240, 158, 'もらった ネコ', 'tx-s')}`,
  };
  F['ctw-look'] = {
    alt: 'みてみよう。ネコの なきごえを みんなで まねして、「ニャー」の ほかに どう きこえるか くらべる',
    svg: `${catFace(70, 100, 0.9, C.cat, { mouth: true })}${[['ニャー', 60], ['ニャオ', 100], ['ミャウ', 140]].map(([s, y]) => `<rect x="150" y="${y - 22}" width="110" height="30" rx="14" class="white"/><rect class="ln thin" x="150" y="${y - 22}" width="110" height="30" rx="14"/>${T(205, y - 2, s, 'tx-s')}`).join('')}
      ${T(205, 180, 'どう きこえる？', 'tx-s')}`,
  };
  F['ctw-goi'] = {
    alt: '「みょうぶ」は、ごいより うえの くらいを もつ きゅうちゅうの おんなの ひとの よびな。ネコも おなじ よびなを もらった',
    svg: `${catSit(90, 110, 1.3, '#f2f2f2', '#bbb')}${T(160, 110, '＝', 'tx-b')}<circle cx="240" cy="70" r="18" style="fill:#f1d9c0"/><path d="M210 150Q214 96 240 92Q266 96 270 150Z" style="fill:#c98aa8"/><path d="M222 60Q240 40 258 60L258 110L222 110Z" style="fill:#333;opacity:.85"/><circle cx="240" cy="72" r="16" style="fill:#f1d9c0"/>${T(240, 176, 'ごいより うえ', 'tx-s')}${T(90, 176, 'ネコ', 'tx-s')}`,
  };
})();
