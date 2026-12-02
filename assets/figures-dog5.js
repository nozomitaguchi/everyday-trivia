// いぬ（5）: しるし。かんさつ（とうろく）→ ちゅうしゃずみひょう（まいとし）→ いろは き・あか・あおの 3ねんで ひとめぐり → つけないと → きょうけんびょう → マイクロチップ。
// 色の約束：かんさつ＝ぎんいろ（はいいろ）、ちゅうしゃずみひょう＝その ねんどの いろ（き・あか・あお）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const D = window.AHA_DOG || {};
  const dog = D.dog || (() => ''), kid = D.kid || (() => ''), person = D.person || (() => ''), panel = D.panel || (() => ''), dash = D.dash || (() => '');
  const C = D.C || { dog: '#d9a46c', dogD: '#a8743f', water: '#6a98bd' };
  const ln = 'class="ln thin"';
  const Y = '#e5b844', R = '#c9634e', B = '#6a98bd', SILVER = '#c9ccc8';
  const oval = (x, y, w, h, fill, label = '', lc = 'tx-k') => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}" style="fill:${fill}"/><ellipse ${ln} cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}"/><circle cx="${x}" cy="${y - h / 2 + 6}" r="2.5" class="white"/><circle ${ln} cx="${x}" cy="${y - h / 2 + 6}" r="2.5"/>${label ? T(x, y + 5, label, lc) : ''}`;
  const disc = (x, y, r, fill, label = '', lc = 'tx-k') => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill}"/><circle ${ln} cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y - r + 5}" r="2.2" class="white"/><circle ${ln} cx="${x}" cy="${y - r + 5}" r="2.2"/>${label ? T(x, y + 5, label, lc) : ''}`;
  // くびわと 2まいの ふだ（まえから）
  const collar = (x, y, s = 1, tag2 = R, both = true) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-50 -10Q0 20 50 -10" style="fill:none;stroke:#2e8a63;stroke-width:9;stroke-linecap:round"/>
    <path d="M-8 8v8M10 8v8" class="ln thin"/>
    ${both ? oval(-10, 30, 24, 32, SILVER) : ''}${disc(14, 26, 11, tag2)}</g>`;

  F['dog-tags'] = {
    alt: 'いぬの くびわに さがる 2まいの ふだ。ぎんいろの「かんさつ」と、いろの ついた「ちゅうしゃずみひょう」',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#f6ecd9', 0.6)}
      ${dog(110, 120, 1.2, 1, { pant: false })}
      <path d="M150 90Q166 116 186 98" style="fill:none;stroke:#2e8a63;stroke-width:6"/>
      ${oval(166, 122, 12, 16, SILVER)}${disc(180, 118, 6, R)}
      ${dash('M174 128L230 150')}
      ${oval(250, 150, 22, 30, SILVER)}${disc(282, 146, 11, R)}`,
  };

  F['dt-kansatsu'] = {
    alt: 'いぬを てに いれたら 30にち いないに しちょうそんに とうろくする。しちょうそんは「かんさつ」を わたし、かいぬしは それを いぬに つけて おく',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <path d="M30 140V80l40-30l40 30v60Z" class="pale"/><path ${ln} d="M30 140V80l40-30l40 30v60Z"/>${T(70, 110, 'しやくしょ', 'tx-k')}
      <path class="arw" d="M120 100H170"/>${T(145, 88, 'かんさつ', 'tx-s')}
      ${oval(210, 100, 48, 66, SILVER, 'いぬ')}
      ${T(260, 70, 'とうろくの', 'tx-s', 'start')}${T(260, 86, 'しるし', 'tx-s', 'start')}
      ${T(160, 30, '30にち いないに とうろく', 'tx')}
      ${T(160, 172, 'いぬに つけて おく', 'tx-s')}`,
  };

  F['dt-kansatsu-size'] = {
    alt: 'かんさつの かたちの きまり。みじかい ほうが 15ミリ いじょうで 5たい7の だえんか、みじかい へんが 15ミリ いじょうで 3たい4の ながしかく',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      <ellipse cx="90" cy="96" rx="40" ry="56" style="fill:${SILVER}"/><ellipse ${ln} cx="90" cy="96" rx="40" ry="56"/>
      <rect x="190" y="56" width="72" height="96" rx="6" style="fill:${SILVER}"/><rect ${ln} x="190" y="56" width="72" height="96" rx="6"/>
      <path d="M50 160H130" style="stroke:#6a98bd;stroke-width:2"/>${T(90, 176, '15ミリいじょう', 'tx-s')}
      <path d="M190 160H262" style="stroke:#6a98bd;stroke-width:2"/>${T(226, 176, '15ミリいじょう', 'tx-s')}
      ${T(90, 100, '5：7', 'tx-k')}${T(226, 108, '3：4', 'tx-k')}
      ${T(160, 26, 'だえん か ながしかく', 'tx')}`,
  };

  F['dt-free-design'] = {
    alt: '2007ねんから、きまりを みたせば しちょうそんが かんさつの かたちを じゆうに きめられる ように なった。だから まちに よって かたちが ちがう',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${oval(60, 96, 50, 70, SILVER, 'まち あ')}
      <rect x="128" y="62" width="64" height="70" rx="10" style="fill:#d8c7a0"/><rect ${ln} x="128" y="62" width="64" height="70" rx="10"/>${T(160, 102, 'まち い', 'tx-k')}
      <path d="M232 70h56l10 30l-38 34l-38-34Z" style="fill:#c7dbe0"/><path ${ln} d="M232 70h56l10 30l-38 34l-38-34Z"/>${T(260, 102, 'まち う', 'tx-k')}
      ${T(160, 30, 'まちごとに かたちが ちがう', 'tx')}
      ${T(160, 168, '「犬鑑札」の じは かならず いれる', 'tx-s')}`,
  };

  const syringe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)"><rect x="-30" y="-8" width="56" height="16" rx="3" class="glass"/><rect ${ln} x="-30" y="-8" width="56" height="16" rx="3"/><path d="M26 0h20" style="stroke:#5f6a75;stroke-width:2"/><path d="M-30 0h-14M-44 -8v16" style="stroke:#5f6a75;stroke-width:3"/></g>`;
  F['dt-chusha'] = {
    alt: 'まいとし 1かい、きょうけんびょうの よぼうちゅうしゃを うける。しちょうそんは「ちゅうしゃずみひょう」を わたし、いぬに つけて おく。2027ねん 3がつ 2にちから、1ねんじゅう うけられる ように なる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182, '#ffffff', 0.5)}
      ${dog(90, 120, 0.9, 1, { pant: false })}${syringe(190, 80, 1)}
      ${disc(262, 112, 30, R, 'ずみ')}
      ${T(160, 30, 'まいとし 1かい', 'tx')}
      ${T(160, 180, '2027ねん 3がつから 1ねんじゅう', 'tx-s')}`,
  };

  F['dt-chusha-size'] = {
    alt: 'ちゅうしゃずみひょうは、ちょっけい 10ミリ いじょうの まるか、みじかい へんが 10ミリ いじょうで 1たい2の ながしかく。「注射済」の じと ねんどを いれる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <circle cx="90" cy="96" r="44" style="fill:${R}"/><circle ${ln} cx="90" cy="96" r="44"/>${T(90, 92, '注射済', 'tx-k')}${T(90, 112, 'ねんど', 'tx-k')}
      <rect x="196" y="56" width="44" height="88" rx="6" style="fill:${R}"/><rect ${ln} x="196" y="56" width="44" height="88" rx="6"/>${T(218, 104, '1：2', 'tx-k')}
      <path d="M46 156H134" style="stroke:#6a98bd;stroke-width:2"/>${T(90, 172, '10ミリいじょう', 'tx-s')}
      <path d="M196 156H240" style="stroke:#6a98bd;stroke-width:2"/>${T(218, 172, '10ミリいじょう', 'tx-s')}
      ${T(160, 26, 'まる か ながしかく', 'tx')}`,
  };

  F['dt-color-table'] = {
    alt: 'ちゅうしゃずみひょうの いろ。2025ねんど（れいわ7ねんど）は き、2026ねんど（れいわ8ねんど）は あか、2027ねんど（れいわ9ねんど）は あお',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#ffffff', 0.5)}
      ${[[Y, '2025', 'き'], [R, '2026', 'あか'], [B, '2027', 'あお']].map(([c, y, n], i) => `${disc(60 + i * 100, 80, 30, c, n)}${T(60 + i * 100, 136, `${y}ねんど`, 'tx')}`).join('')}
      ${T(160, 160, 'れいわ7・8・9ねんど', 'tx-s')}`,
  };

  F['dt-color-cycle'] = {
    alt: 'ちゅうしゃずみひょうの いろは、き → あか → あお を 3ねんごとに くりかえす。2007ねんどが き だった',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <circle cx="160" cy="106" r="60" style="fill:none;stroke:#8a9296;stroke-width:2;stroke-dasharray:4 5"/>
      ${disc(160, 46, 24, Y, 'き')}${disc(212, 136, 24, R, 'あか')}${disc(108, 136, 24, B, 'あお')}
      <path class="arw" d="M186 56Q214 76 216 104"/><path class="arw" d="M188 152Q160 166 134 152"/><path class="arw" d="M102 108Q104 76 134 56"/>
      ${T(160, 110, '3ねんで', 'tx-s')}${T(160, 124, 'ひとめぐり', 'tx-s')}
      ${T(20, 30, '2007ねんどが き', 'tx-s', 'start')}`,
  };

  F['dt-color-why'] = {
    alt: 'いろが ちがえば、とおくからでも、じを よまなくても、ねんどの ちがう ふだを みわけやすい',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${disc(90, 90, 26, Y)}${disc(230, 90, 26, R)}
      ${T(90, 140, 'まえの ねんど', 'tx-s')}${T(230, 140, 'ことしの ねんど', 'tx-s')}
      ${T(160, 30, 'じを よまなくても わかる', 'tx')}
      ${T(160, 168, 'いろを かえる わけは ほうれいに かいて いない', 'tx-s')}`,
  };

  F['dt-penalty'] = {
    alt: 'とうろく して いない いぬ、かんさつや ちゅうしゃずみひょうを つけて いない いぬは、よぼういんが よくりゅう しなければ ならない。かいぬしは 20まんえん いかの ばっきん',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <rect x="40" y="40" width="90" height="110" rx="4" class="blue"/><rect ${ln} x="40" y="40" width="90" height="110" rx="4"/><rect x="50" y="50" width="70" height="24" rx="3" class="white"/>${T(85, 67, 'ほうりつ', 'tx-k')}
      ${dog(220, 106, 0.6, 1, { pant: false })}
      <path d="M190 60Q220 50 250 60" style="fill:none;stroke:#2e8a63;stroke-width:4;stroke-dasharray:3 5"/>
      ${T(222, 40, 'ふだが ない', 'tx-s')}
      ${T(160, 170, 'かいぬしは 20まんえん いかの ばっきん', 'tx-s')}`,
  };

  F['dt-rabies'] = {
    alt: 'きょうけんびょうは、ひとも どうぶつも はっしょうすると ほぼ ぜんぶ しぬ びょうき。せかいでは まいとし およそ 5まん9せんにんが なくなって いる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <circle cx="90" cy="96" r="54" class="glass"/><circle ${ln} cx="90" cy="96" r="54"/>
      <path d="M60 70q20-10 30 4t30-4q6 20-10 30t-30 10q-20-10-20-40Z" class="green" opacity="0.8"/><path d="M70 120q16 6 26 22q-20 0-26-22Z" class="green" opacity="0.8"/>
      ${T(226, 84, 'まいとし', 'tx')}${T(226, 110, 'やく 5まん9せんにん', 'tx-b')}
      ${T(160, 172, 'はっしょうすると ほぼ たすからない', 'tx-s')}`,
  };

  const bar = (x, v, max, label, val) => `<rect x="${x}" y="${150 - (v / max) * 100}" width="44" height="${Math.max(1.5, (v / max) * 100)}" rx="3" class="red"/>${T(x + 22, 168, label, 'tx-s')}${T(x + 22, 142 - (v / max) * 100, val, 'tx-k')}`;
  F['dt-history'] = {
    alt: 'にっぽんの いぬの きょうけんびょう。1949ねん 614とう、1950ねん 867とう、1956ねん 6とう、1957ねんから 0とう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <path class="ln thin s-soft" d="M20 150H300"/>
      ${bar(30, 614, 867, '1949', '614')}${bar(100, 867, 867, '1950', '867')}${bar(170, 6, 867, '1956', '6')}${bar(240, 0.01, 867, '1957', '0')}
      ${T(160, 190, 'ほうりつ（1950ねん）の あと へった', 'tx-s')}`,
  };

  F['dt-import'] = {
    alt: 'かいがいで かまれて、にっぽんで はっしょうした ひとは いる。2006ねんに フィリピンから かえった 2にん、2020ねんに フィリピンから きた 1にん',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#e9f1f5', 0.6)}
      <path d="M40 100l90-20l20-24h12l-8 26l60-10l10-12h8l-4 16l-4 14h-8l-10-8l-60 4l-14 22h-12l4-22l-84 4Z" class="white"/><path ${ln} d="M40 100l90-20l20-24h12l-8 26l60-10l10-12h8l-4 16l-4 14h-8l-10-8l-60 4l-14 22h-12l4-22l-84 4Z"/>
      ${T(50, 40, 'フィリピン →', 'tx', 'start')}${T(300, 40, 'にっぽん', 'tx', 'end')}
      ${T(90, 140, '2006ねん 2にん', 'tx')}${T(230, 140, '2020ねん 1にん', 'tx')}`,
  };

  F['dt-numbers'] = {
    alt: '2025ねんど、とうろく されて いる いぬは 603まん5288とう、よぼうちゅうしゃを うけた いぬは 423まん9868とう。10とうに 7とうほど',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162, '#ffffff', 0.5)}
      <rect x="20" y="50" width="280" height="26" rx="5" style="fill:${SILVER}"/><rect ${ln} x="20" y="50" width="280" height="26" rx="5"/>${T(28, 68, 'とうろく 603まんとう', 'tx-k', 'start')}
      <rect x="20" y="96" width="${280 * 4239868 / 6035288}" height="26" rx="5" style="fill:${R}"/><rect ${ln} x="20" y="96" width="${280 * 4239868 / 6035288}" height="26" rx="5"/>${T(28, 114, 'ちゅうしゃ 424まんとう', 'tx-k', 'start')}
      ${T(160, 30, '2025ねんど', 'tx')}${T(160, 154, '10とうに 7とうほど', 'tx-s')}`,
  };

  const chip = (x, y, len, d) => `<rect x="${x}" y="${y - d / 2}" width="${len}" height="${d}" rx="${d / 2}" class="glass"/><rect ${ln} x="${x}" y="${y - d / 2}" width="${len}" height="${d}" rx="${d / 2}"/><path d="M${x + d} ${y}h${len - 2 * d}" style="stroke:#b0835a;stroke-width:${d / 4};stroke-dasharray:3 2"/>`;
  F['dt-chip-rule'] = {
    alt: '2022ねん 6がつ 1にちから、ペットショップなどで うられる いぬと ねこに マイクロチップを いれる ことが ぎむに なった',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      <path d="M30 150V70h110v80Z" class="pale"/><path ${ln} d="M30 150V70h110v80Z"/><path d="M24 70l12-24h98l12 24Z" class="red"/>${T(85, 64, 'おみせ', 'tx-w')}
      ${dog(85, 116, 0.42, 1, { pant: true })}
      <path class="arw" d="M150 110H186"/>${chip(196, 110, 96, 16)}
      ${T(244, 80, 'マイクロチップ', 'tx')}
      ${T(160, 30, '2022ねん 6がつ 1にちから', 'tx')}
      ${T(160, 172, 'うられる いぬと ねこに ぎむ', 'tx-s')}`,
  };

  F['dt-chip-size'] = {
    alt: 'マイクロチップは ちょっけい 2ミリ、ながさ 12ミリくらいの つつがた。さいきんは 1.4ミリ、8.2ミリくらいの ちいさな ものが ふえて いる。なかに 15けたの ばんごう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${chip(40, 70, 240, 40)}${T(160, 34, 'ちょっけい 2ミリ・ながさ 12ミリ', 'tx-s')}
      ${chip(80, 130, 164, 28)}${T(162, 168, 'ちいさい もの 1.4ミリ・8.2ミリ', 'tx-s')}
      ${T(160, 192, 'なかに 15けたの ばんごう（おおきく かいた え）', 'tx-s')}`,
  };

  F['dt-chip-place'] = {
    alt: 'マイクロチップを いれる ばしょ。せなかの さゆうの けんこうこつの あいだの、すこし おしりより、まんなかより やや ひだりの ひふの した',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      <ellipse cx="160" cy="112" rx="46" ry="74" style="fill:${C.dog}"/><ellipse ${ln} cx="160" cy="112" rx="46" ry="74"/>
      <circle cx="160" cy="34" r="26" style="fill:${C.dog}"/><circle ${ln} cx="160" cy="34" r="26"/><ellipse cx="160" cy="12" rx="8" ry="6" class="coal"/>
      <path d="M132 22q-14 6 -12 24M188 22q14 6 12 24" style="fill:none;stroke:#a8743f;stroke-width:8;stroke-linecap:round"/>
      <path d="M126 70q14 -10 24 8M194 70q-14 -10 -24 8" style="fill:none;stroke:#a8743f;stroke-width:3"/>
      <path d="M160 70V180" style="stroke:#8a9296;stroke-width:1.4;stroke-dasharray:3 4"/>
      <circle cx="165" cy="90" r="6" class="red"/>
      ${dash('M172 92L236 110')}${T(240, 108, 'ここ', 'tx', 'start')}
      ${T(306, 58, 'けんこうこつ', 'tx-s', 'end')}${dash('M196 72L250 62')}
      ${T(20, 30, 'うえから みた いぬ', 'tx-s', 'start')}${T(306, 190, 'あたまが うえ', 'tx-s', 'end')}`,
  };

  F['dt-chip-kansatsu'] = {
    alt: 'しちょうそんが とくれいに さんか して いれば、マイクロチップが かんさつと みなされる。ちゅうしゃずみひょうは これまでどおり。だから ちゅうしゃずみひょうだけ さげて いる いぬも いる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${chip(30, 80, 90, 18)}${T(130, 86, '＝', 'tx-b')}${oval(170, 80, 34, 46, SILVER, '')}
      ${T(76, 120, 'マイクロチップ', 'tx-s')}${T(170, 120, 'かんさつ', 'tx-s')}
      ${collar(256, 70, 0.9, R, false)}${T(252, 130, 'ちゅうしゃの', 'tx-s')}${T(252, 144, 'ふだだけ', 'tx-s')}
      ${T(160, 168, 'ちゅうしゃずみひょうは これまでどおり', 'tx-s')}`,
  };

  F['dt-look-collar'] = {
    alt: 'さんぽの いぬの くびわを はなれた ところから みる。ちいさな ふだの いろを みる。2026ねんどの ちゅうしゃずみひょうは あか。しらない いぬには ちかづかない',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#e3efe2', 0.6)}
      <rect x="4" y="160" width="312" height="36" style="fill:#2e8a63" opacity="0.25"/>
      ${kid(40, 96, 1, 0.9)}${dash('M58 92L190 112')}
      ${dog(220, 126, 0.9, 1, { pant: false })}
      <path d="M262 96Q276 116 292 104" style="fill:none;stroke:#2e8a63;stroke-width:5"/>${disc(278, 118, 6, R)}
      ${T(24, 30, 'ふだの いろを みる', 'tx', 'start')}
      ${T(24, 48, '2026ねんどは あか', 'tx-s', 'start')}
      ${T(160, 190, 'ちかづかず とおくから', 'tx-s')}`,
  };

  F['dt-look-shapes'] = {
    alt: 'いえの いぬの かんさつの かたちと じを みる。ほかの まちの かんさつと くらべると、かたちが ちがう',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, '#ffffff', 0.5)}
      ${oval(80, 90, 56, 78, SILVER)}${T(80, 146, 'うちの まち', 'tx-s')}
      <path class="ln thin s-soft" d="M160 40V150"/>
      <rect x="208" y="54" width="64" height="74" rx="10" style="fill:#d8c7a0"/><rect ${ln} x="208" y="54" width="64" height="74" rx="10"/>${T(240, 146, 'ほかの まち', 'tx-s')}
      ${T(160, 30, 'かたちを くらべる', 'tx')}
      ${T(160, 168, '「犬鑑札」の じを さがそう', 'tx-s')}`,
  };
})();
