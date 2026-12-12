// せっけん の つづき：せっけんの れきし（trivia/soap-history.md）と、「せっけん」「シャボン」の ことば（trivia/soap-words.md）の え。
// いろの やくそく：あぶら＝きいろ、はい・アルカリ＝はいいろと あお、むかしの もの＝ちゃいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SOAP2;
  if (!S) return;
  const { T, A, f1, ok, ng, zig, sm, fat, glycerin, bar, bottle, palm, kettle, flame, steam } = S;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const divider = (x = 160) => `<path d="M${x} 14V176" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>`;
  // ねんどの いた（くさびもじ）
  const tablet = (x, y, w = 90, h = 110) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:#d8b98c"/><rect class="ln" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>
    ${Array.from({ length: Math.floor((h - 20) / 15) }, (_, r) => Array.from({ length: Math.floor((w - 14) / 15) }, (_, c) => `<path d="M${x + 12 + c * 15} ${y + 16 + r * 15}l6 3-6 3Z" style="fill:#8a6a3e"/>`).join('')).join('')}`;
  // ひつじ
  const sheep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${[[-16, -6], [0, -12], [16, -6], [-10, 6], [10, 6], [0, 0]].map(([dx, dy]) => `<circle class="white" cx="${dx}" cy="${dy}" r="13"/>`).join('')}
    <path class="ln thin" d="M-26 -4q-4 -16 12 -20q8 -12 24 -4q18 -4 18 14q8 12 -6 20q-10 10 -24 4q-14 6 -24 -4q-10 -2 0 -10Z"/>
    <ellipse class="coal" cx="30" cy="-6" rx="9" ry="7"/><path class="ln thin" d="M-14 12v14M-4 14v12M8 14v12M18 12v14"/></g>`;
  // ひと（よこむき）
  const person = (x, y, s = 1, cls = 'brown', hair = '') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="ln thin" d="M-5 0v-22M5 0v-22"/><path class="${cls}" d="M-12 -52h24l4 30h-32Z"/><path class="ln thin" d="M-12 -52h24l4 30h-32Z"/>
    <circle class="pale" cx="0" cy="-64" r="11"/><circle class="ln thin" cx="0" cy="-64" r="11"/>${hair}</g>`;
  // まきもの・ほん
  const book = (x, y, w, h, label, cls = 'pale') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + 8} ${y}V${y + h}"/>${label ? T(x + w / 2 + 4, y + h / 2 + 5, label, 'tx-k') : ''}`;
  const letter = (x, y, w = 110, h = 70) => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>${Array.from({ length: 6 }, (_, i) => `<path class="ln thin s-soft" d="M${x + w - 12 - i * 16} ${y + 10}v${h - 20}"/>`).join('')}`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-50 0h100l-14 22h-72Z"/><path class="ln" d="M-50 0h100l-14 22h-72Z"/><path class="ln" d="M-8 0v-60M16 0v-48"/>
    <path class="white" d="M-6 -56q24 10 0 46Z"/><path class="ln thin" d="M-6 -56q24 10 0 46Z"/><path class="white" d="M18 -44q18 8 0 36Z"/><path class="ln thin" d="M18 -44q18 8 0 36Z"/></g>`;
  const waves = (y, x0 = 0, x1 = 320) => `<path class="ln thin" style="stroke:#6a98bd" d="M${x0} ${y}${Array.from({ length: Math.floor((x1 - x0) / 20) }, () => 'q5 -5 10 0t10 0').join('')}"/>`;
  const ash = (x, y, w = 50) => `<path class="gray" d="M${x} ${y}q${w / 2} -24 ${w} 0Z"/><path class="ln thin" d="M${x} ${y}q${w / 2} -24 ${w} 0Z"/>`;
  const bubbles = (pts) => pts.map(([x, y, r]) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin s-soft" cx="${x}" cy="${y}" r="${r}"/>`).join('');

  // ===================== れきし =====================
  F['soap-history'] = {
    alt: 'せっけんの れきし。4500ねん まえの ねんどの いた、ローマの サポ、マルセイユ、ルブランの ソーダ、にっぽんの ムクロジと よこはまの こうじょう',
    box: '0 0 320 170',
    svg: `${tablet(12, 30, 70, 86)}${T(47, 140, 'まえ2500', 'tx-s')}
      ${A('M88 74h16')}
      <path class="green" d="M126 116q-6 -40 14 -60q20 20 14 60Z" opacity=".8"/><path class="ln thin" d="M140 56v60"/>${T(140, 140, 'オリーブ', 'tx-s')}
      ${A('M164 74h16')}
      ${ash(186, 100, 40)}<path class="white" d="M194 50h24v20h-24Z"/><path class="ln thin" d="M194 50h24v20h-24Z"/>${T(206, 140, 'ソーダ', 'tx-s')}
      ${A('M234 74h16')}
      ${bar(254, 58, 56, 32)}${T(282, 140, '1873', 'tx-s')}`,
  };

  F['shi-tablet'] = {
    alt: 'きげんぜん 2500ねんごろの メソポタミアの ねんどの いたに、はじめて せっけんの きろくが でて くる。けものの あぶらと はいを まぜた もの',
    box: '0 0 320 180',
    svg: `${tablet(20, 30, 100, 120)}${T(70, 172, 'ねんどの いた', 'tx-s')}
      ${A('M134 90h20')}
      <path class="yellow" d="M168 70h46v30h-46Z"/><path class="ln thin" d="M168 70h46v30h-46Z"/>${T(191, 60, 'あぶら', 'tx-s')}
      ${T(228, 90, '＋', 'tx-b')}
      ${ash(244, 100, 60)}${T(274, 60, 'はい', 'tx-s')}
      ${T(230, 140, 'まえ2500ねんごろ', 'tx')}`,
  };

  F['shi-wool'] = {
    alt: '1957ねん、レービーきょうじゅが シュメールの ねんどの いたを しらべ、きげんぜん 2500ねんには せっけんで ひつじの けの ふくを あらって いたと あきらかに した',
    box: '0 0 320 170',
    svg: `${sheep(60, 70, 1.1)}${T(60, 130, 'ひつじの け', 'tx-s')}
      ${A('M104 70h22')}
      <path class="white" d="M156 40l-18 12 8 14 8-4v40h44v-40l8 4 8-14-18-12q-4 8-20 8t-20-8Z"/><path class="ln" d="M156 40l-18 12 8 14 8-4v40h44v-40l8 4 8-14-18-12q-4 8-20 8t-20-8Z"/>
      ${bubbles([[150, 116, 7], [166, 124, 5], [196, 118, 6], [214, 110, 4]])}
      ${T(176, 150, 'あらう', 'tx-s')}
      ${tablet(240, 40, 60, 74)}${T(270, 132, '1957ねんに', 'tx-s')}${T(270, 148, 'よみとく', 'tx-s')}`,
  };

  F['shi-ash-alkali'] = {
    alt: 'きを もやした はいを みずに とかすと、たんさんカリウムが とけて アルカリせいの みず（あく）に なる。あくは いちばん ふるい せんざい',
    box: '0 0 320 170',
    svg: `${flame(40, 110)}<path d="M20 112h44" style="stroke:#b0835a;stroke-width:6;stroke-linecap:round"/>${T(42, 140, 'きを もやす', 'tx-s')}
      ${A('M74 96h18')}
      ${ash(100, 110, 56)}${T(128, 140, 'はい', 'tx-s')}
      ${A('M162 96h18')}
      <path class="glass" d="M190 60h72l-8 70h-56Z"/><path class="blue" d="M193 84h66l-5 46h-56Z" opacity=".55"/><path class="ln" d="M190 60h72l-8 70h-56Z"/>
      ${[[210, 100], [228, 112], [244, 98], [222, 92]].map(([x, y]) => `<circle class="gray" cx="${x}" cy="${y}" r="3.5"/>`).join('')}
      ${T(226, 150, 'あく（アルカリ）', 'tx-s')}${T(226, 48, 'たんさんカリウム', 'tx-s')}`,
  };

  F['shi-pliny-hair'] = {
    alt: '1せいきの ローマの プリニウスは、サポは かみを あかく そめる ための もので、けものの あぶらと はいから つくると かいた',
    box: '0 0 320 180',
    svg: `${book(16, 50, 80, 96, '', 'brown')}${T(60, 40, 'はくぶつし', 'tx-s')}${T(60, 168, 'プリニウス', 'tx-s')}
      ${A('M104 98h20')}
      ${person(200, 160, 1.3, 'blue', '<path d="M-12 -70q4 -16 16 -12q12 -2 10 14q-12 -6 -26 -2Z" style="fill:#c9634e;stroke:#3a3a3a;stroke-width:1"/>')}
      ${A('M250 56q-16 -2 -30 14')}${T(270, 46, 'あかい かみ', 'tx-s')}
      <path class="yellow" d="M248 110h40v26h-40Z" opacity=".8"/><path class="ln thin" d="M248 110h40v26h-40Z"/>${T(268, 152, 'サポ', 'tx')}`,
  };

  F['shi-sapo-legend'] = {
    alt: 'いいつたえと わかって いる こと。いいつたえは ローマの サポーの おかで せんたくの ため、なまえは おかから。わかって いるのは、もっと ふるい メソポタミアの きろく、ローマでは かみを あかく する ため、なまえは ゲルマンごから',
    box: '0 0 320 190',
    svg: `${divider()}
      ${T(80, 26, 'いいつたえ', 'tx')}${T(240, 26, 'わかって いる こと', 'tx')}
      ${[['サポーの おか', 'もっと ふるい きろく'], ['せんたくの ため', 'かみを あかく'], ['おかの なまえ', 'ゲルマンご から']].map(([a, b], i) => { const y = 54 + i * 42; return `<rect class="pale" x="10" y="${y}" width="140" height="32" rx="6" opacity=".7"/>${T(80, y + 21, a, 'tx-k')}<rect class="green" x="170" y="${y}" width="140" height="32" rx="6" opacity=".45"/>${T(240, y + 21, b, 'tx-k')}`; }).join('')}
      `,
  };

  F['shi-arabia'] = {
    alt: '7せいきには アラビアで かたい せっけんが つくられ、12せいきには ちちゅうかいの まわりで こうじょうのように たくさん つくられた',
    box: '0 0 320 160',
    svg: `${bar(30, 50, 90, 46, 'yellow')}${T(75, 120, '7せいき', 'tx')}${T(75, 140, 'アラビア', 'tx-s')}
      ${A('M134 73h26')}
      ${[0, 1, 2, 3, 4, 5].map(i => bar(172 + (i % 3) * 46, 40 + Math.floor(i / 3) * 34, 40, 26, 'yellow')).join('')}
      ${T(240, 120, '12せいき', 'tx')}${T(240, 140, 'ちちゅうかい', 'tx-s')}`,
  };

  F['shi-marseille'] = {
    alt: '1688ねん、ルイ14せいの めいれいで、マルセイユの せっけんは おおきな かまで にる、しょくぶつの あぶらは オリーブゆ だけ、どうぶつの あぶらは つかわない、と きまった',
    box: '0 0 320 190',
    svg: `${kettle(20, 70, 100, 80, `<rect class="green" x="22" y="92" width="96" height="40" opacity=".6"/>`)}${flame(64, 176)}${T(70, 58, 'おおきな かま', 'tx-s')}
      <path class="green" d="M168 120q-8 -50 18 -76q26 26 18 76Z" opacity=".8"/><path class="ln thin" d="M168 120q-8 -50 18 -76q26 26 18 76Z"/>${ok(206, 46, 10)}${T(186, 144, 'オリーブゆ', 'tx-s')}
      <g transform="translate(270 108) scale(.6)"><rect class="white" x="-30" y="-24" width="54" height="30" rx="12"/><rect class="ln thin" x="-30" y="-24" width="54" height="30" rx="12"/><ellipse class="white" cx="32" cy="-22" rx="12" ry="10"/><ellipse class="ln thin" cx="32" cy="-22" rx="12" ry="10"/><path class="ln thin" d="M-24 6v14M18 6v14"/></g>
      ${ng(290, 74, 10)}${T(270, 144, 'どうぶつの あぶら', 'tx-s')}
      ${T(230, 24, '1688ねん', 'tx')}`,
  };

  F['shi-seaweed-ash'] = {
    alt: '18せいきまで、ソーダばいは きや かいそうを もやした はいから てまを かけて とりだして いた。せっけん、ガラス、かみに つかうので たりなく なった',
    box: '0 0 320 180',
    svg: `${waves(120, 0, 110)}<path class="green" d="M30 120q-10 -30 4 -60q-4 30 6 60Z"/><path class="green" d="M60 120q10 -34 -4 -64q14 30 14 64Z"/>${T(55, 146, 'かいそう', 'tx-s')}
      ${A('M98 90h18')}${flame(132, 112)}${ash(122, 130, 40)}${T(142, 146, 'もやす', 'tx-s')}
      ${A('M170 90h18')}
      <path class="white" d="M198 60h28v40h-28Z"/><path class="ln thin" d="M198 60h28v40h-28Z"/>${T(212, 50, 'ソーダ', 'tx-s')}
      ${bar(240, 34, 60, 26)}<path class="glass" d="M244 76h20l-4 30h-12Z"/><path class="ln thin" d="M244 76h20l-4 30h-12Z"/><rect class="white" x="274" y="78" width="28" height="30"/><rect class="ln thin" x="274" y="78" width="28" height="30"/>
      ${T(270, 130, 'たりない！', 'tx')}`,
  };

  F['shi-leblanc'] = {
    alt: 'ルブランの つくりかた。しょくえんに りゅうさんを かけて りゅうさんナトリウムに し、せっかいせきと せきたんと いっしょに やいて たんさんナトリウム（ソーダばい）を とりだす',
    box: '0 0 320 180',
    svg: `<path class="white" d="M14 70h52v40h-52Z"/><path class="ln thin" d="M14 70h52v40h-52Z"/>${T(40, 60, 'しょくえん', 'tx-s')}${T(40, 128, '＋りゅうさん', 'tx-s')}
      ${A('M72 90h18')}
      <path class="pale" d="M98 70h56v40h-56Z"/><path class="ln thin" d="M98 70h56v40h-56Z"/>${T(126, 60, 'りゅうさん', 'tx-s')}${T(126, 128, 'ナトリウム', 'tx-s')}
      ${A('M160 90h18')}
      <path class="gray" d="M186 56h64v60h-64Z"/><path class="ln" d="M186 56h64v60h-64Z"/>${flame(212, 140)}${T(218, 46, 'せっかいせき・せきたん', 'tx-s')}
      ${A('M256 90h14')}
      <path class="white" d="M276 70h34v40h-34Z"/><path class="ln thin" d="M276 70h34v40h-34Z"/>${T(293, 128, 'ソーダ', 'tx-s')}
      ${T(160, 170, '1791ねん、せかい はじめての こうじょう', 'tx-s')}`,
  };

  F['shi-common-people'] = {
    alt: '18せいきの おわりに アルカリが たくさん つくれる ように なって、ヨーロッパで せっけんが ふつうの ひとびとに ひろまった',
    box: '0 0 320 170',
    svg: `${[40, 100, 160, 220, 280].map((x, i) => `${person(x, 140, 0.9, ['blue', 'green', 'orange', 'purple', 'red'][i])}${bar(x - 14, 52, 28, 14)}`).join('')}
      ${T(160, 164, 'みんなの せっけんに', 'tx')}`,
  };

  F['shi-chevreul'] = {
    alt: 'シュヴルールは 1811ねんに ブタの あぶらの せっけんを しらべはじめ、12ねん かけて、アルカリが あぶらを グリセリンと しぼうさんに わけると しめした',
    box: '0 0 320 180',
    svg: `${person(46, 160, 1.2, 'gray')}
      <path class="glass" d="M86 70h26v50q0 10-13 10t-13-10Z"/><path class="ln thin" d="M86 70h26v50q0 10-13 10t-13-10Z"/>
      ${T(60, 30, '1811→1823', 'tx-s')}
      ${fat(150, 90, 0.7)}${A('M196 90h16')}
      ${[72, 90, 108].map(y => zig(224, y, 34)).join('')}${T(240, 136, 'しぼうさん', 'tx-s')}
      ${glycerin(290, 90, 0.5)}${T(290, 156, 'グリセリン', 'tx-s')}`,
  };

  F['shi-old-japan'] = {
    alt: 'ふるい ほんに でて くる あらう もの。こじきに サネカズラ、まんようしゅうに サイカチ、げんじものがたりに おこめの とぎじると きの はい',
    box: '0 0 320 190',
    svg: `${[['こじき', 'サネカズラ'], ['まんようしゅう', 'サイカチ'], ['げんじものがたり', 'とぎじる・はい']].map(([a, b], i) => { const y = 24 + i * 54; return `${book(14, y, 110, 40, a, 'pale')}${A(`M132 ${y + 20}h20`)}<rect class="green" x="160" y="${y + 4}" width="146" height="32" rx="6" opacity=".45"/>${T(233, y + 25, b, 'tx-k')}`; }).join('')}`,
  };

  F['shi-mukuroji'] = {
    alt: 'ムクロジの みの かわは サポニンを ふくみ、くだいて みずに さらすと あわだつ。むかしは せっけんの かわりに し、いどばたに うえた',
    box: '0 0 320 180',
    svg: `<path d="M60 160v-70" style="stroke:#b0835a;stroke-width:8;stroke-linecap:round"/><circle class="green" cx="60" cy="70" r="40" opacity=".85"/>
      ${[[44, 76], [66, 60], [76, 84], [52, 54]].map(([x, y]) => `<circle class="orange" cx="${x}" cy="${y}" r="5"/>`).join('')}${T(60, 176, 'いどばたの ムクロジ', 'tx-s')}
      ${A('M110 90h20')}
      <circle class="orange" cx="160" cy="90" r="16"/><circle class="ln thin" cx="160" cy="90" r="16"/><circle class="coal" cx="160" cy="92" r="7"/>${T(160, 128, 'みの かわ', 'tx-s')}
      ${A('M184 90h18')}
      <path class="glass" d="M212 70h80l-8 70h-64Z"/><path class="ln" d="M212 70h80l-8 70h-64Z"/>${bubbles([[226, 66, 9], [244, 60, 11], [264, 64, 9], [282, 62, 7], [252, 74, 6]])}
      ${T(252, 160, 'あわだつ（サポニン）', 'tx-s')}`,
  };

  F['shi-nukabukuro'] = {
    alt: 'えどじだいの せんがんには ふつう ぬかが つかわれた。ぬかを ぬのの ふくろに いれた「ぬかぶくろ」で くびを あらう',
    box: '0 0 320 170',
    svg: `${person(90, 160, 1.3, 'pink', '<path d="M-12 -68q0 -18 12 -18q14 0 12 18q-6 -6 -12 -6t-12 6Z" style="fill:#33322e"/>')}
      <path class="white" d="M112 70q14 -8 22 4q-4 16 -20 10Z"/><path class="ln thin" d="M112 70q14 -8 22 4q-4 16 -20 10Z"/><path class="ln thin" d="M122 70l-6 -8"/>
      ${A('M150 76h20')}
      <path class="pale" d="M190 50q30 -10 50 10q10 30 -10 46q-36 10 -46 -18q-6 -24 6 -38Z"/><path class="ln" d="M190 50q30 -10 50 10q10 30 -10 46q-36 10 -46 -18q-6 -24 6 -38Z"/>
      ${[[204, 70], [218, 82], [226, 66], [210, 92], [230, 94]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" style="fill:#c9a66b"/>`).join('')}
      ${T(214, 132, 'ぬかぶくろ', 'tx')}`,
  };

  F['shi-half'] = {
    alt: 'サイカチ、ムクロジ、pH12の あくで あらうと、どれも くらべた せんざいの やく はんぶんの おちかた だった',
    box: '0 0 320 180',
    svg: `${[['せんざい', 51.8, 'blue'], ['サイカチ', 24.7, 'green'], ['ムクロジ', 26.0, 'orange'], ['あく', 26.8, 'gray']].map(([n, v, c], i) => { const x = 30 + i * 72; const h = v * 2.4; return `<rect class="${c}" x="${x}" y="${f1(146 - h)}" width="44" height="${f1(h)}" rx="3"/><rect class="ln thin" x="${x}" y="${f1(146 - h)}" width="44" height="${f1(h)}" rx="3"/>${T(x + 22, 166, n, 'tx-s')}`; }).join('')}
      <path class="ln" d="M16 146H306"/><path class="ln thin s-soft dash" d="M16 ${f1(146 - 25.9 * 2.4)}H306"/>
      ${T(200, 22, 'せんざいの やく はんぶん', 'tx-s')}`,
  };

  F['shi-1543'] = {
    alt: '1543ねん、ポルトガルの ふねが たねがしまに ながれついた ときに せっけんが きたと いわれる。つかいみちは おもに くすり。そのころは ひろまらなかった',
    box: '0 0 320 170',
    svg: `${waves(130)}${ship(90, 108, 1)}
      <path class="green" d="M220 130q10 -26 40 -30q30 4 50 30Z"/><path class="ln thin" d="M220 130q10 -26 40 -30q30 4 50 30Z"/>${T(264, 154, 'たねがしま', 'tx-s')}
      <rect class="white" x="160" y="40" width="70" height="30" rx="6"/><rect class="ln thin" x="160" y="40" width="70" height="30" rx="6"/>${T(195, 60, 'くすり', 'tx')}
      ${T(90, 30, '1543ねん', 'tx')}`,
  };

  F['shi-tsutsumi'] = {
    alt: '1873ねん、よこはまの つつみいそえもんが せんたく せっけんを つくり、7がつに はじめて しゅっか した。よくとし けしょう せっけんも',
    box: '0 0 320 180',
    svg: `<path class="pale" d="M20 150V80l50 -30 50 30v70Z"/><path class="ln" d="M20 150V80l50 -30 50 30v70Z"/><rect class="brown" x="58" y="110" width="24" height="40"/><path d="M96 58v-26h12v34" style="fill:#b9b4a8;stroke:#3a3a3a;stroke-width:1.4"/>${steam(98, 28)}
      ${T(70, 172, 'よこはま', 'tx-s')}
      ${A('M128 110h20')}
      ${bar(160, 70, 60, 30, 'yellow')}${T(190, 120, 'せんたくよう', 'tx-s')}
      ${bar(240, 70, 60, 30, 'pink')}${T(270, 120, 'けしょうよう', 'tx-s')}
      ${T(190, 50, '1873', 'tx')}${T(270, 50, '1874', 'tx')}`,
  };

  F['shi-kao'] = {
    alt: '1890ねん、ながせとみろうは、せっけん しょくにんの むらたかめたろうと やくざいしの せとすえきちの ちからを かりて「かおうせっけん」を うりだした',
    box: '0 0 320 180',
    svg: `${person(46, 150, 1, 'blue')}${T(46, 172, 'ながせ', 'tx-s')}
      ${person(110, 150, 1, 'brown')}${T(110, 172, 'むらた', 'tx-s')}
      ${person(174, 150, 1, 'green')}${T(174, 172, 'せと', 'tx-s')}
      ${A('M204 100h20')}
      <rect class="white" x="232" y="60" width="76" height="70" rx="6"/><rect class="ln" x="232" y="60" width="76" height="70" rx="6"/>${bar(244, 80, 52, 30, 'yellow')}
      ${T(270, 48, '1890ねん', 'tx')}`,
  };

  F['shi-people'] = TL([
    { y: 'まえ2500', t: 'シュメール：', t2: 'あぶらと はいで ひつじの けを あらう', c: 'brown' },
    { y: '1せいき', t: 'プリニウス：', t2: 'かみを あかく する サポ', c: 'brown' },
    { y: '7〜12せいき', t: 'アラビア・ちちゅうかい：', t2: 'かたい せっけん、たくさん つくる', c: 'yellow' },
    { y: '1688', t: 'ルイ14せい・コルベール：', t2: 'マルセイユは オリーブゆ だけ', c: 'green' },
    { y: '1791', t: 'ルブラン：', t2: 'しょくえんから ソーダの こうじょう', c: 'blue' },
    { y: '1823', t: 'シュヴルール：', t2: 'しぼうさんと グリセリンに わかれる', c: 'purple' },
    { y: '1873', t: 'つつみいそえもん：', t2: 'にっぽんで つくって うる', c: 'red' },
    { y: '1890', t: 'ながせとみろう・むらたかめたろう：', t2: 'かおうせっけん、えんせきほう', c: 'red' },
    { y: '1916', t: 'ドイツ：', t2: 'せかい はじめての ごうせいせんざい', c: 'gray' },
  ], 'すこしずつ いまの かたちに した ひとたち。シュメール、プリニウス、アラビアと ちちゅうかい、ルイ14せいと コルベール、ルブラン、シュヴルール、つつみいそえもん、ながせとみろうと むらたかめたろう、ドイツの ごうせいせんざい');

  F['shi-timeline'] = TL([
    { y: 'まえ2500', t: 'ねんどの いたに せっけんの きろく', c: 'brown' },
    { y: '1せいき', t: 'ローマの「サポ」', c: 'brown' },
    { y: '7せいき', t: 'アラビアで かたい せっけん', c: 'yellow' },
    { y: '1543', t: 'ポルトガルの ふねで にっぽんへ', c: 'gray' },
    { y: '1688', t: 'マルセイユの きまり', c: 'green' },
    { y: '1791', t: 'しょくえんから ソーダ', c: 'blue' },
    { y: '1823', t: 'あぶらが ふたつに わかれる', c: 'purple' },
    { y: '1873', t: 'よこはまで せっけんを つくる', c: 'red' },
    { y: '1890', t: 'かおうせっけん', c: 'red' },
  ], 'せっけんの ねんぴょう。きげんぜん 2500ねん ねんどの いた、1せいき ローマの サポ、7せいき アラビアの かたい せっけん、1543ねん にっぽんへ、1688ねん マルセイユの きまり、1791ねん しょくえんから ソーダ、1823ねん あぶらが ふたつに わかれる、1873ねん よこはまで つくる、1890ねん かおうせっけん');

  F['shi-look'] = {
    alt: 'こけい せっけんの はこの げんりょうの ひょうじに、あぶらの なまえや「せっけんきじ」の もじが あるか さがす。あぶらと アルカリの くみあわせ',
    box: '0 0 320 190',
    svg: `<rect class="white" x="20" y="24" width="150" height="130" rx="8"/><rect class="ln" x="20" y="24" width="150" height="130" rx="8"/>
      ${T(95, 48, 'せいぶん', 'tx')}
      <rect class="yellow" x="32" y="62" width="90" height="20" rx="4" opacity=".7"/>${T(77, 77, 'せっけんきじ', 'tx-k')}
      <rect class="yellow" x="32" y="92" width="70" height="20" rx="4" opacity=".7"/>${T(67, 107, 'パーム…', 'tx-k')}
      <path class="ln thin s-soft" d="M32 128h120M32 140h90"/>
      <circle class="ln" cx="196" cy="80" r="22"/><path class="ln" d="M212 96l20 20"/>
      ${T(250, 160, 'あぶら＋アルカリ？', 'tx')}${T(250, 180, 'みるだけ', 'tx-s')}`,
  };

  // ===================== ことば =====================
  F['soap-words'] = {
    alt: 'ポルトガルや スペインの ことばの サボン・ハボンが「シャボン」に なり、のちに「せっけん」と よぶ ように なった。シャボンは シャボンだまに のこる',
    box: '0 0 320 170',
    svg: `${waves(110, 0, 130)}${ship(64, 92, 0.8)}${T(64, 140, 'サボン・ハボン', 'tx-s')}
      ${A('M134 80h20')}
      <rect class="pale" x="162" y="56" width="70" height="40" rx="8"/><rect class="ln thin" x="162" y="56" width="70" height="40" rx="8"/>${T(197, 82, 'シャボン', 'tx-k')}
      ${A('M240 76h14')}
      <rect class="yellow" x="258" y="56" width="56" height="40" rx="8" opacity=".8"/><rect class="ln thin" x="258" y="56" width="56" height="40" rx="8"/>${T(286, 82, 'せっけん', 'tx-k')}
      ${bubbles([[196, 128, 10], [216, 140, 7], [180, 146, 6]])}${T(197, 166, 'シャボンだま', 'tx-s')}`,
  };

  F['swd-sabao'] = {
    alt: '「シャボン」の ごげんは ポルトガルごの サボンとも、スペインごの ハボンとも いわれる。いまは スペインご せつが つよく なって いる',
    box: '0 0 320 170',
    svg: `<rect class="green" x="14" y="30" width="120" height="44" rx="8" opacity=".5"/>${T(74, 50, 'ポルトガルご', 'tx-k')}${T(74, 66, 'サボン', 'tx-k')}
      <rect class="orange" x="14" y="100" width="120" height="44" rx="8" opacity=".5"/>${T(74, 120, 'スペインご', 'tx-k')}${T(74, 136, 'ハボン', 'tx-k')}
      ${A('M142 56q30 10 46 24')}${A('M142 120q30 -10 46 -24')}
      <rect class="pale" x="196" y="66" width="110" height="40" rx="8"/><rect class="ln thin" x="196" y="66" width="110" height="40" rx="8"/>${T(251, 92, 'シャボン', 'tx-b')}
      ${T(251, 140, 'スペインごせつが つよい', 'tx-s')}`,
  };

  F['swd-letter'] = {
    alt: '1596ねん、いしだみつなりが はかたの しょうにん かみやそうたんに あてた てがみが、「シャボン」の もじの はじめての きろくと いわれる',
    box: '0 0 320 170',
    svg: `${person(46, 150, 1.1, 'purple')}${T(46, 168, 'みつなり', 'tx-s')}
      ${A('M76 90h20')}${letter(104, 50, 110, 76)}
      <rect class="yellow" x="140" y="70" width="18" height="40" rx="3" opacity=".8"/>${T(159, 40, 'シャボン', 'tx-s')}
      ${A('M222 90h20')}${person(274, 150, 1.1, 'brown')}${T(274, 168, 'そうたん', 'tx-s')}
      ${T(160, 160, '1596ねん', 'tx')}`,
  };

  F['swd-tashikihen'] = {
    alt: '1631ねんの「たしきへん」には、せっけんの せつめいに「いま なんばんから くる シャボンの るいか」と かかれて いる',
    box: '0 0 320 150',
    svg: `${book(20, 30, 100, 90, '', 'brown')}${T(74, 140, 'たしきへん（1631）', 'tx-s')}
      <rect class="white" x="150" y="36" width="156" height="78" rx="10"/><rect class="ln thin" x="150" y="36" width="156" height="78" rx="10"/><path class="white" d="M150 70l-16 6 16 8Z"/><path class="ln thin" d="M150 70l-16 6 16 8"/>
      ${T(228, 64, 'いま なんばんから', 'tx-s')}${T(228, 82, 'くる シャボンの', 'tx-s')}${T(228, 100, 'るいか', 'tx-s')}`,
  };

  F['swd-ateji'] = {
    alt: 'えどじだいの なかごろからは「さぼん」と よめる かんじを あてた あてじも つかわれた',
    box: '0 0 320 140',
    svg: `${['シャ', 'ボン'].map((s, i) => `<rect class="pale" x="${70 + i * 96}" y="30" width="84" height="60" rx="8"/><rect class="ln thin" x="${70 + i * 96}" y="30" width="84" height="60" rx="8"/>${T(112 + i * 96, 68, s, 'tx-b')}`).join('')}
      ${T(160, 118, 'おとに あう かんじを あてる（あてじ）', 'tx-s')}`,
  };

  F['swd-honzo'] = {
    alt: 'ちゅうごくの りじちんの くすりの ほん「ほんぞうこうもく」（1590ねん）が 1606ねんごろ にっぽんに きて、「せっけん」と いう ことばが つかわれる ように なった',
    box: '0 0 320 170',
    svg: `${book(20, 40, 90, 100, '', 'red')}${T(69, 30, 'ほんぞうこうもく', 'tx-s')}${T(69, 158, '1590 ちゅうごく', 'tx-s')}
      ${waves(110, 120, 200)}${ship(160, 96, 0.5)}
      ${A('M204 90h16')}
      <path class="green" d="M236 140q0 -50 30 -70q30 20 40 70Z" opacity=".6"/><path class="ln thin" d="M236 140q0 -50 30 -70q30 20 40 70Z"/>${T(270, 158, '1606ごろ にっぽん', 'tx-s')}`,
  };

  F['swd-ken'] = {
    alt: '「けん」は ちちゅうの えんぶんの こと。ちゅうごくの ことばの「せっけん」は、いまの せっけんとは べつの ものを さして いた',
    box: '0 0 320 170',
    svg: `<rect x="10" y="80" width="140" height="70" style="fill:#c9a66b"/><rect class="ln thin" x="10" y="80" width="140" height="70"/>
      ${[[30, 110], [60, 130], [90, 104], [118, 126], [46, 140], [104, 142]].map(([x, y]) => `<rect class="white" x="${x}" y="${y}" width="7" height="7" transform="rotate(20 ${x} ${y})"/>`).join('')}
      ${T(80, 70, 'つちの なかの しお', 'tx-s')}
      ${divider()}
      ${bar(196, 70, 90, 40)}${ng(290, 66, 11)}
      ${T(240, 140, 'いまの せっけんとは', 'tx-s')}${T(240, 156, 'べつの もの', 'tx-s')}`,
  };

  F['swd-meiji'] = {
    alt: 'めいじじだいから「せっけん」が はなしことばに なり、「シャボン」は「シャボンだま」に のこる だけに なった',
    box: '0 0 320 170',
    svg: `${divider()}
      ${T(80, 26, 'えどじだい', 'tx')}${T(240, 26, 'めいじから', 'tx')}
      ${book(30, 50, 100, 50, 'せっけん', 'pale')}${T(80, 120, 'かく ことば', 'tx-s')}
      <rect class="pale" x="186" y="44" width="110" height="36" rx="16"/><path class="pale" d="M206 80l-6 12 16-12Z"/><rect class="ln thin" x="186" y="44" width="110" height="36" rx="16"/>${T(241, 68, 'せっけん', 'tx-k')}
      ${bubbles([[214, 126, 12], [240, 118, 9], [264, 130, 11]])}${T(240, 160, 'シャボンだま', 'tx-s')}`,
  };

  F['swd-kouyoubun'] = {
    alt: '「けん」の じは じょうようかんじに ない。くにの こうようぶんでは、かんじを つかわなくても いみが つうじるので ひらがなで「せっけん」と かく',
    box: '0 0 320 160',
    svg: `<rect class="white" x="20" y="36" width="110" height="60" rx="8"/><rect class="ln" x="20" y="36" width="110" height="60" rx="8"/>${T(75, 74, 'せき＋？', 'tx-b')}
      ${ng(124, 40, 11)}${T(75, 120, 'じょうようかんじに ない', 'tx-s')}
      ${A('M140 66h26')}
      <rect class="yellow" x="176" y="36" width="124" height="60" rx="8" opacity=".7"/><rect class="ln" x="176" y="36" width="124" height="60" rx="8"/>${T(238, 74, 'せっけん', 'tx-b')}
      ${T(238, 120, 'こうようぶんの かきかた', 'tx-s')}`,
  };

  F['swd-law-name'] = {
    alt: 'せんたくよう・だいどころようの ひょうじの きまりでは、ひんめいを「せんたくよう せっけん」と、かんじと ひらがなを まぜて かく',
    box: '0 0 320 160',
    svg: `${bottle(40, 20, 'blue')}
      <rect class="white" x="140" y="50" width="160" height="56" rx="8"/><rect class="ln" x="140" y="50" width="160" height="56" rx="8"/>
      ${T(220, 74, 'ひんめい', 'tx-s')}${T(220, 96, 'せんたくよう せっけん', 'tx-k')}
      ${T(220, 136, 'かんじと ひらがなを まぜて かく', 'tx-s')}`,
  };

  F['swd-three-spellings'] = {
    alt: 'かきかたは 3つ。せっけんは くにの こうようぶん、いしの かんじと ひらがなの かきかたは ひょうじの きまりや くにの けんきゅうきかん、ふたつの かんじの かきかたは かいしゃや だんたいの なまえ。どれも まちがいでは ない',
    box: '0 0 320 180',
    svg: `${[['ぜんぶ ひらがな', 'こうようぶん', 'yellow'], ['かんじ＋ひらがな', 'ひょうじの きまり', 'pink'], ['ぜんぶ かんじ', 'かいしゃの なまえ', 'blue']].map(([a, b, c], i) => { const y = 20 + i * 48; return `<rect class="${c}" x="10" y="${y}" width="140" height="38" rx="6" opacity=".55"/>${T(80, y + 24, a, 'tx-k')}${A(`M156 ${y + 19}h18`)}${T(240, y + 24, b, 'tx')}`; }).join('')}
      ${T(160, 172, 'どれも まちがいでは ない', 'tx')}`,
  };

  F['swd-soap-tree'] = {
    alt: 'えいごの ソープは ふるい えいごの サーペから。さかのぼると ゲルマンごの「したたる もの、じゅし」。ラテンごの サポは ゲルマンごから かりた ことば',
    box: '0 0 320 200',
    svg: `<rect class="brown" x="100" y="150" width="120" height="36" rx="8" opacity=".6"/>${T(160, 166, 'ゲルマンご', 'tx-k')}${T(160, 180, 'したたる もの', 'tx-k')}
      <path class="ln" d="M130 150q-30 -30 -60 -60M190 150q30 -30 60 -60"/>
      <rect class="green" x="16" y="56" width="110" height="34" rx="8" opacity=".5"/>${T(71, 78, 'ふるい えいご', 'tx-k')}
      <rect class="orange" x="194" y="56" width="110" height="34" rx="8" opacity=".5"/>${T(249, 78, 'ラテンご サポ', 'tx-k')}
      ${A('M71 54v-16')}${T(71, 26, 'ソープ（えいご）', 'tx')}
      ${T(249, 30, 'かりた ことば', 'tx-s')}${A('M249 54v-14')}`,
  };

  F['swd-cousins'] = {
    alt: 'ラテンごの サポから、フランスごの サボン、スペインごの ハボン、ポルトガルごの サボンが うまれ、にっぽんの シャボンに なった。えいごの ソープと シャボンは おなじ ねっこの いとこ',
    box: '0 0 320 190',
    svg: `<rect class="brown" x="110" y="150" width="100" height="30" rx="8" opacity=".6"/>${T(160, 170, 'ゲルマンご', 'tx-k')}
      <path class="ln" d="M140 150q-40 -20 -80 -50M180 150v-36"/>
      <rect class="green" x="10" y="72" width="100" height="30" rx="8" opacity=".5"/>${T(60, 92, 'ソープ', 'tx-k')}
      <rect class="orange" x="130" y="84" width="100" height="30" rx="8" opacity=".5"/>${T(180, 104, 'ラテンご サポ', 'tx-k')}
      <path class="ln" d="M160 84q-20 -20 -30 -34M180 84v-34M200 84q20 -20 40 -34"/>
      ${[['サボン', 100], ['ハボン', 180], ['サボン', 262]].map(([s, x]) => `<rect class="pale" x="${x - 34}" y="22" width="68" height="28" rx="6"/><rect class="ln thin" x="${x - 34}" y="22" width="68" height="28" rx="6"/>${T(x, 41, s, 'tx-k')}`).join('')}
      ${T(100, 16, 'フランス', 'tx-s')}${T(180, 16, 'スペイン', 'tx-s')}${T(262, 16, 'ポルトガル', 'tx-s')}
      <path class="arw" d="M262 52q30 30 30 90"/>${T(290, 160, 'シャボン', 'tx-s', 'end')}`,
  };

  F['soap-swd-look'] = {
    alt: 'てあらいば、おふろ、せんたくきの まわりで「せっけん」の かきかたを あつめ、どれが いちばん おおいか よそうしてから かぞえる',
    box: '0 0 320 190',
    svg: `${bottle(20, 20, 'pink', 'ソープ')}${bar(90, 100, 60, 30)}${bottle(170, 20, 'blue')}
      <rect class="white" x="236" y="40" width="74" height="96" rx="6"/><rect class="ln thin" x="236" y="40" width="74" height="96" rx="6"/>
      ${['かんじ', 'まぜがき', 'ひらがな', 'ソープ'].map((s, i) => `${T(242, 60 + i * 20, s, 'tx-s', 'start')}`).join('')}
      ${T(160, 172, 'どれが おおい？ かぞえて みる', 'tx')}`,
  };
})();
