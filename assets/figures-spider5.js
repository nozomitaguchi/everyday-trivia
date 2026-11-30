// クモ（ことば）: わみょうしょうの「くも」、きもの せつ、かんじ、ささがね、まちびとの しるし、ささがに、あさグモ・よるグモ、つちぐも、くもの こを ちらす、くもの いと、なまえの もと、spider・cobweb・arachnid・tarantula・ウェブ。
// 1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const S = window.AHA_SPIDER;
  const SILK = '#8c979b';
  const ln = (d, w = 1.6, c = SILK, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round${extra}"/>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const big = (x, y, s, size = 40, c = 'tx-b') => T(x, y, s, c).replace(`class="${c}"`, `class="${c}" style="font-size:${size}px"`);
  const book = (x, y, w = 110, h = 130, c = 'brown') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" opacity=".35"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="ln thin" d="M${x + 10} ${y}v${h}"/>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-60" r="12"/><circle class="ln thin" cx="0" cy="-60" r="12"/>
    <path class="${cls}" d="M-13 -46h26l4 38h-34Z"/><path class="ln thin" d="M-13 -46h26l4 38h-34Z"/>
    <path class="ln thin" d="M-7 -8v28M7 -8v28"/></g>`;
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path class="ln thin" d="M${(x + (r + 4) * Math.cos(a)).toFixed(1)} ${(y + (r + 4) * Math.sin(a)).toFixed(1)}L${(x + (r + 10) * Math.cos(a)).toFixed(1)} ${(y + (r + 10) * Math.sin(a)).toFixed(1)}"/>`; }).join('')}`;
  const moon = (x, y) => `<path class="yellow" d="M${x} ${y - 16}a16 16 0 1 0 14 24a12 12 0 1 1 -14 -24Z"/>`;
  const shrine = (x, y) => `<path class="brown" d="M${x - 40} ${y}h80v-34h-80Z"/><path class="ln thin" d="M${x - 40} ${y}h80v-34h-80Z"/><path class="brown" d="M${x - 48} ${y - 34}l48 -24l48 24Z"/><path class="ln thin" d="M${x - 48} ${y - 34}l48 -24l48 24Z"/>`;

  // ================= いちばん うえ =================
  F['spider-words'] = {
    alt: '「くも」は 1000ねんいじょう まえの じしょにも ある ことば。むかしは「ささがね」と よばれた。えいごの スパイダーは「いとを つむぐ もの」',
    box: '0 0 320 190',
    svg: `
      ${S.spiderTop(70, 96, 1.4)}
      ${card(150, 30, 150, 36)}${T(225, 54, 'くも（久毛）', 'tx')}
      ${card(150, 78, 150, 36)}${T(225, 102, 'ささがね', 'tx')}
      ${card(150, 126, 150, 36)}${T(225, 150, 'スパイダー', 'tx')}
      ${T(225, 182, 'クモの いろいろな よびかた', 'tx-s')}`,
  };

  F['swd-wamyo'] = {
    alt: '10せいきの じしょ「わみょうしょう」は、かんじの「蜘蛛」に「久毛（くも）」と よみを つけて いる',
    box: '0 0 320 200',
    svg: `
      ${book(40, 30, 130, 150, 'yellow')}
      ${big(110, 88, '蜘蛛', 32)}${T(110, 130, '久毛', 'tx-b')}${T(110, 150, '（くも）', 'tx-s')}
      ${T(250, 80, 'わみょうしょう', 'tx')}${T(250, 100, '（934ねんごろ）', 'tx-s')}
      ${T(250, 150, '1000ねんいじょう まえ', 'tx-s')}`,
  };

  F['swd-kimo'] = {
    alt: '「くも」と いう なまえの おこりは はっきり しない。アシダカグモの ちゅうごくでの なまえ「喜母（きも）」から と いわれる。ちほうによって クボ・コブ・クバとも よぶ',
    box: '0 0 320 190',
    svg: `
      ${card(30, 40, 110, 50)}${T(85, 72, '喜母（きも）', 'tx')}
      ${A('M146 64h30')}
      ${card(184, 40, 110, 50)}${T(239, 72, 'くも？', 'tx')}
      ${T(160, 118, 'と いわれる（はっきり しない）', 'tx-s')}
      ${['クボ', 'コブ', 'クバ'].map((t, i) => `${card(50 + i * 80, 136, 60, 32, 'pale')}${T(80 + i * 80, 157, t, 'tx-k')}`).join('')}`,
  };

  F['swd-kanji'] = {
    alt: '「蜘」は むし＋知、「蛛」は むし＋朱。知と 朱は おとを あらわす ぶぶん。「しって かけつけ、ちゅうして たべる むし」と よむ せつも ある',
    box: '0 0 320 200',
    svg: `
      ${big(80, 80, '蜘', 54)}${T(80, 112, 'むし ＋ 知（ち）', 'tx-s')}
      ${big(240, 80, '蛛', 54)}${T(240, 112, 'むし ＋ 朱（しゅ）', 'tx-s')}
      ${T(160, 146, 'ちと しゅは おとを あらわす', 'tx-s')}
      ${T(160, 176, 'いみを よみこむ せつも', 'tx-s')}`,
  };

  F['swd-sasagane'] = {
    alt: 'にほんしょきの うたでは、クモは「ささがね」。「おっとが くる よるだ。クモの ふるまいが こよいは はっきり みえる」と うたう',
    box: '0 0 320 200',
    svg: `
      ${moon(270, 40)}
      <path class="brown" d="M30 60h120v100H30Z" opacity=".3"/><path class="ln thin" d="M30 60h120v100H30Z"/>
      <g transform="translate(40 20) scale(.35)">${S.web(160, 160, 80, false, 10)}</g>
      ${person(230, 158, 0.9, 'pink')}
      ${T(90, 186, 'ささがねの くもの おこない', 'tx-s')}
      ${T(230, 196, 'まって いる ひと', 'tx-s')}`,
  };

  F['swd-omen'] = {
    alt: 'むかしは、クモが すを かけたり ひとの きものに ついたり すると、したしい ひとが くる しるしだと かんがえた',
    box: '0 0 320 200',
    svg: `
      <path class="pink" d="M60 60h60l16 30l-12 8v80h-68v-80l-12 -8Z"/><path class="ln thin" d="M60 60h60l16 30l-12 8v80h-68v-80l-12 -8Z"/>
      ${S.spiderTop(90, 120, 0.4)}
      ${A('M150 120h40')}
      ${person(240, 170, 0.9, 'blue')}
      ${T(90, 196, 'きものに クモ', 'tx-s')}${T(240, 196, 'したしい ひとが くる', 'tx-s')}`,
  };

  F['swd-sasagani'] = {
    alt: 'へいあんじだいに「ささがね」は おとの にた「ささがに（細蟹）」と うけとられ、「ささ」は ちいさいと いう いみだと おもわれた',
    box: '0 0 320 180',
    svg: `
      ${card(20, 60, 110, 44)}${T(75, 88, 'ささがね', 'tx')}
      ${A('M136 82h40')}${T(156, 46, 'おとが にる', 'tx-s')}
      ${card(184, 60, 120, 44, 'pale')}${T(244, 88, 'ささがに', 'tx-k')}
      ${T(244, 126, '細蟹（ちいさい かに）', 'tx-s')}
      ${T(160, 164, 'こきんしゅう・げんじものがたりにも', 'tx-s')}`,
  };

  F['swd-asagumo'] = {
    alt: 'あさに でて くる クモ（あさぐも）を みると、えんぎが よいと される',
    box: '0 0 320 180',
    svg: `
      ${sun(70, 60)}
      ${ln('M180 20v60', 1.2)}${S.spiderTop(180, 110, 0.6, 180)}
      ${T(260, 70, 'あさグモ', 'tx')}${T(260, 92, 'えんぎが よい', 'tx-s')}
      ${T(160, 168, 'むかしからの いいつたえ', 'tx-s')}`,
  };

  F['swd-yorugumo'] = {
    alt: 'きゅうしゅうでは あさの クモを「ヨロコブ」と いって かみだなに あげる。よるの クモは どろぼうの まえぶれとも いい、かみに つつんで かみだなに あげ、あさに にがす。あきたでは よるグモが いると つぎの ひに おきゃくが くる',
    box: '0 0 320 210',
    svg: `
      ${sun(50, 40, 12)}${T(110, 44, 'あさ：ヨロコブ', 'tx-s', 'start')}
      ${moon(50, 110)}${T(110, 114, 'よる：かみに つつんで', 'tx-s', 'start')}${T(110, 130, 'かみだなへ、あさ にがす', 'tx-s', 'start')}
      ${shrine(250, 80)}
      ${T(160, 172, 'あきた：よるグモ → つぎの ひ おきゃく', 'tx-s')}
      ${T(160, 196, 'とちに よって いみが ちがう', 'tx-s')}`,
  };

  F['swd-tsuchigumo'] = {
    alt: 'こじきでは、ちょうていに したがわない とちの ひとびとを「つちぐも」と よんだ。クモは わるい イメージで えがかれる ことも おおかった',
    box: '0 0 320 180',
    svg: `
      ${book(40, 30, 110, 120)}
      ${T(100, 82, 'こじき', 'tx')}${T(100, 104, 'つちぐも', 'tx-s')}
      ${S.spiderTop(240, 86, 1.0)}
      <path class="gray" d="M190 140h100" style="stroke:#8c8a82;stroke-width:3"/>
      ${T(160, 172, 'わるい イメージも あった', 'tx-s')}`,
  };

  F['swd-chirasu'] = {
    alt: '「くもの こを ちらす」は、クモの たまごの ふくろを やぶると こグモが しほうはっぽうに ちる ことから。おおぜいが ちりぢりに にげる たとえ',
    box: '0 0 320 200',
    svg: `
      <ellipse class="white" cx="160" cy="100" rx="30" ry="22"/><ellipse class="ln thin" cx="160" cy="100" rx="30" ry="22"/>
      <path class="ln thin" d="M150 84l8 12l-6 8"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + 0.3, x = 160 + 100 * Math.cos(a), y = 100 + 70 * Math.sin(a); return `${S.spiderTop(x.toFixed(1), y.toFixed(1), 0.22, (a * 180 / Math.PI + 90).toFixed(0))}${A(`M${(160 + 40 * Math.cos(a)).toFixed(1)} ${(100 + 30 * Math.sin(a)).toFixed(1)}L${(160 + 76 * Math.cos(a)).toFixed(1)} ${(100 + 54 * Math.sin(a)).toFixed(1)}`)}`; }).join('')}
      ${T(160, 196, 'しほうはっぽうに ちる', 'tx-s')}`,
  };

  F['swd-akutagawa'] = {
    alt: 'あくたがわ りゅうのすけの「くもの いと」は 1918ねんに こどもの ざっし「あかい とり」で はっぴょうされた。じごくから クモの いとを のぼる はなし',
    box: '0 0 320 200',
    svg: `
      ${ln('M200 10V170', 1.6)}
      <ellipse class="pale" cx="200" cy="24" rx="60" ry="14"/>
      <path class="red" d="M120 200q40 -30 80 -10t80 -10V200Z" opacity=".55"/>
      ${person(200, 150, 0.6, 'gray')}
      ${book(30, 50, 100, 120, 'red')}
      ${T(84, 100, 'あかい とり', 'tx-s')}${T(84, 120, '1918ねん', 'tx-s')}
      ${T(270, 120, 'クモの いと', 'tx-s')}`,
  };

  // ================= なまえの もと =================
  F['swd-names'] = {
    alt: 'ジョロウグモは みぶんの たかい おんなの ひと「じょうろう」、コガネグモは もようを さんばそうの えぼしに みたてて サンバソウグモとも、ハエトリグモは ハエなどに とびかかる',
    box: '0 0 320 210',
    svg: `
      <g transform="translate(56 70)"><ellipse cx="0" cy="0" rx="12" ry="26" style="fill:#e5b844"/><path d="M-10 -12h20M-11 0h22M-10 12h20" style="stroke:#6a98bd;stroke-width:3"/><ellipse class="ln thin" cx="0" cy="0" rx="12" ry="26"/><path class="red" d="M-4 24h8v6h-8Z"/></g>
      ${T(56, 126, 'ジョロウグモ', 'tx-s')}${T(56, 142, 'じょうろう', 'tx-s')}
      <g transform="translate(160 70)"><ellipse class="coal" cx="0" cy="0" rx="18" ry="24"/><path d="M-16 -10h32M-17 2h34M-14 14h28" style="stroke:#e5b844;stroke-width:4"/></g>
      ${T(160, 126, 'コガネグモ', 'tx-s')}${T(160, 142, 'サンバソウグモ', 'tx-s')}
      ${S.spiderTop(264, 70, 0.6)}
      ${T(264, 126, 'ハエトリグモ', 'tx-s')}${T(264, 142, 'ハエに とびかかる', 'tx-s')}
      ${T(160, 186, 'なまえは みた めや くらしから', 'tx-s')}`,
  };

  F['swd-joro-kogane'] = {
    alt: 'ちほうに よっては コガネグモを ジョロウグモと よぶが、ほんとうの ジョロウグモは べつの しゅるい',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(80 80)"><ellipse class="coal" cx="0" cy="0" rx="18" ry="24"/><path d="M-16 -10h32M-17 2h34M-14 14h28" style="stroke:#e5b844;stroke-width:4"/></g>
      ${T(80, 130, 'コガネグモ', 'tx')}
      <g transform="translate(240 80)"><ellipse cx="0" cy="0" rx="12" ry="26" style="fill:#e5b844"/><path d="M-10 -12h20M-11 0h22M-10 12h20" style="stroke:#6a98bd;stroke-width:3"/><ellipse class="ln thin" cx="0" cy="0" rx="12" ry="26"/></g>
      ${T(240, 130, 'ジョロウグモ', 'tx')}
      ${T(160, 86, '≠', 'tx-b')}
      ${T(160, 166, 'おなじ よびなでも べつの クモ', 'tx-s')}`,
  };

  // ================= えいご =================
  F['swd-spider'] = {
    alt: 'えいごの spider（スパイダー）は、こえいごの スピースラから。「いとを つむぐ」 spinnan と おなじ ね を もつ',
    box: '0 0 320 190',
    svg: `
      ${card(20, 40, 130, 44)}${T(85, 68, 'spinnan（つむぐ）', 'tx-s')}
      ${A('M156 62h24')}
      ${card(186, 40, 116, 44, 'pale')}${T(244, 68, 'spider', 'tx-k')}
      ${S.spiderSide(220, 150, 0.9)}${ln('M220 150q30 0 60 -20', 1.4)}
      ${T(80, 150, 'いとを つむぐ もの', 'tx')}`,
  };

  F['swd-cobweb'] = {
    alt: 'クモの すを あらわす cobweb の cob は、ちゅうえいごで クモの いみの coppe。それに web（あみ）を つけた ことば',
    box: '0 0 320 180',
    svg: `
      ${card(20, 50, 90, 40)}${T(65, 76, 'coppe', 'tx')}${T(65, 108, 'クモ', 'tx-s')}
      ${T(124, 76, '＋', 'tx-b')}
      ${card(140, 50, 70, 40)}${T(175, 76, 'web', 'tx')}${T(175, 108, 'あみ', 'tx-s')}
      ${A('M216 70h16')}
      <g transform="translate(206 0) scale(.5)">${S.web(160, 140, 64, false, 10)}</g>
      ${T(286, 120, 'cobweb', 'tx-s')}
      ${T(160, 160, '14せいきから つかわれる', 'tx-s')}`,
  };

  F['swd-arachne'] = {
    alt: 'ギリシャしんわの アラクネは、めがみ アテナに はたおりの しょうぶを いどんで クモに かえられた。クモがたるいの アラクニドは この なまえから',
    box: '0 0 320 200',
    svg: `
      <rect class="brown" x="30" y="40" width="110" height="100" opacity=".25"/><path class="ln thin" d="M30 40h110v100H30ZM30 40v-10M140 40v-10"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path class="ln thin" d="M${40 + i * 11} 40v100"/>`).join('')}
      ${ln('M30 90h110', 3, '#8f83bf')}
      ${person(85, 190, 0.7, 'purple')}
      ${A('M150 100h40')}
      <g transform="translate(166 0) scale(.6)">${S.web(160, 160, 80, false, 12)}</g>
      ${S.spiderTop(262, 96, 0.4)}
      ${T(262, 180, 'アラクネ → クモ', 'tx-s')}
      ${T(85, 26, 'はたおりの めいじん', 'tx-s')}`,
  };

  F['swd-tarantula'] = {
    alt: 'タランチュラは みなみイタリアの みなとまち ターラントから きた なまえ。おどりの タランテラも まちの なまえから と かんがえる ほうが たしかそう',
    box: '0 0 320 200',
    svg: `
      <path class="green" d="M120 30l20 20l10 30l30 24l20 10l-10 14l-24 -10l-6 20l-16 -10l-8 -30l-24 -30Z" opacity=".6"/><path class="ln thin" d="M120 30l20 20l10 30l30 24l20 10l-10 14l-24 -10l-6 20l-16 -10l-8 -30l-24 -30Z"/>
      <circle class="red" cx="170" cy="118" r="5"/>${T(214, 140, 'ターラント', 'tx', 'start')}
      ${T(110, 24, 'イタリア', 'tx-s')}${A('M150 160l-60 10')}${A('M190 160l60 10')}
      ${T(60, 192, 'タランチュラ', 'tx-s')}${T(260, 192, 'タランテラ（おどり）', 'tx-s')}`,
  };

  F['swd-www'] = {
    alt: 'インターネットの ウェブ（World Wide Web）と いう なまえは 1990ねん10がつに えらばれた。どこからでも つながる かたちが すうがくの グラフ、つまり あみの め だから',
    box: '0 0 320 200',
    svg: `
      ${(() => { const P = [[60, 60], [130, 40], [200, 70], [260, 50], [80, 130], [160, 120], [240, 140], [120, 170], [200, 170]]; const E = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6], [4, 7], [5, 8], [6, 8], [7, 8], [0, 5], [2, 6]]; return E.map(([a, b]) => `<path class="ln thin s-soft" d="M${P[a].join(' ')}L${P[b].join(' ')}"/>`).join('') + P.map(([x, y]) => `<rect class="white" x="${x - 12}" y="${y - 9}" width="24" height="18" rx="3"/><rect class="ln thin" x="${x - 12}" y="${y - 9}" width="24" height="18" rx="3"/>`).join(''); })()}
      ${T(160, 196, '1990ねん：あみの め（グラフ）だから', 'tx-s')}`,
  };

  // ================= みてみよう =================
  F['swd-look'] = {
    alt: 'こうえんや ずかんで、ジョロウグモと コガネグモの からだの いろと もようを くらべ、なまえの もとと てらしあわせる',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(90 80)"><ellipse cx="0" cy="0" rx="14" ry="30" style="fill:#e5b844"/><path d="M-12 -14h24M-13 0h26M-12 14h24" style="stroke:#6a98bd;stroke-width:3"/><ellipse class="ln thin" cx="0" cy="0" rx="14" ry="30"/></g>
      <g transform="translate(230 80)"><ellipse class="coal" cx="0" cy="0" rx="22" ry="28"/><path d="M-20 -12h40M-21 2h42M-17 16h34" style="stroke:#e5b844;stroke-width:5"/></g>
      ${T(90, 136, 'ジョロウグモ', 'tx-s')}${T(230, 136, 'コガネグモ', 'tx-s')}
      ${T(160, 86, '？', 'tx-b')}
      ${T(160, 172, 'どっちが こがねいろ？', 'tx')}`,
  };

  F['swd-look-asa'] = {
    alt: 'あさ、まどの そとや うえこみで クモを みかけたら、それが いいつたえの「あさグモ」。みる だけで つかまえない',
    box: '0 0 320 190',
    svg: `
      <rect class="glass" x="150" y="30" width="140" height="120" rx="4"/><rect class="ln thin" x="150" y="30" width="140" height="120" rx="4"/><path class="ln thin" d="M220 30v120M150 90h140"/>
      ${sun(260, 60, 10)}
      ${ln('M190 30v40', 1.2)}${S.spiderTop(190, 84, 0.35, 180)}
      ${S.kid(70, 170, 1.6)}
      <path class="ln thin s-soft dash" d="M86 112L180 86"/>
      ${T(220, 176, 'あさグモ みつけた', 'tx-s')}`,
  };
})();
