// マンホール: マンホールのふたはなぜ丸いのか（丸はどの向きでも幅が同じ、四角は対角線が長くて落ちる、模様はすべり止め）.
// ふたは はいいろ、あなは こい いろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const C = (x, y, r, c) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  const ng = (x, y, r = 11) => `<path class="ln s-red" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke-width:3"/>`;
  // うえから みた まるい ふた（もよう つき）
  const lid = (x, y, r, cls = 'gray') => {
    let s = C(x, y, r, cls);
    for (let i = -2; i <= 2; i++) s += `<path class="ln thin" d="M${x - r * 0.75} ${y + i * r * 0.3}h${r * 1.5}" opacity=".7"/>`;
    for (let i = -2; i <= 2; i++) s += `<path class="ln thin" d="M${x + i * r * 0.3} ${y - r * 0.75}v${r * 1.5}" opacity=".7"/>`;
    return s + `<circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.86}"/>`;
  };
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/></g>`;
  // よこから みた あな（だんめん）。cx は まんなか、w は くちの はば、y は みちの たかさ
  const hole = (cx, w, y, depth = 70) => `<path class="brown" d="M${cx - w / 2 - 50} ${y}H${cx - w / 2}V${y + depth}H${cx + w / 2}V${y}H${cx + w / 2 + 50}V${y + depth + 12}H${cx - w / 2 - 50}Z" opacity=".55"/>
    <path class="coal" d="M${cx - w / 2} ${y}h${w}v${depth}h${-w}Z" opacity=".75"/><path class="ln thin" d="M${cx - w / 2 - 50} ${y}H${cx - w / 2}V${y + depth}M${cx + w / 2} ${y + depth}V${y}H${cx + w / 2 + 50}"/>`;

  F['manhole-round'] = {
    alt: 'みちの マンホールの ふたは、ほとんどが まるい。ドアや まどは しかくいのに',
    svg: `
      <path class="gray" d="M0 120L320 120L320 200L0 200Z" opacity=".35"/>
      <path class="ln thin s-soft dash" d="M0 160H320"/>
      <g transform="translate(160 150) scale(1 .4)">${lid(0, 0, 60)}</g>
      ${R(30, 30, 50, 80, 'brown', 3)}${R(240, 40, 50, 40, 'glass', 3)}
      ${T(55, 24, 'ドア', 'tx-s')}${T(265, 34, 'まど', 'tx-s')}
      ${T(160, 194, 'ふたは まるい。なぜ？', 'tx-s')}`,
  };
  F['mh-fall'] = {
    alt: 'マンホールの ふたが まるいのは、ふたが あなの なかに おちない ため',
    svg: `
      ${hole(160, 120, 90)}
      <g transform="translate(160 70) rotate(-60)"><rect class="gray" x="-66" y="-7" width="132" height="14" rx="3"/><rect class="ln thin" x="-66" y="-7" width="132" height="14" rx="3"/></g>
      ${ok(260, 50)}
      ${T(160, 190, 'たてても、まるい ふたは あなに おちない', 'tx-s')}`,
  };
  F['mh-circle-width'] = {
    alt: 'まるは、どの むきで はかっても はばが おなじ。だから どう かたむけても、あなの くちより ほそい むきが できない',
    svg: `
      ${[60, 160, 260].map((x, i) => `${C(x, 100, 44, 'gray')}<g transform="rotate(${i * 45 - 45} ${x} 100)"><path class="ln s-red" d="M${x - 44} 100H${x + 44}" style="stroke-width:3"/></g>`).join('')}
      ${T(160, 30, 'どの むきでも はばは おなじ')}
      ${T(160, 180, 'あなを とおりぬける むきが ない', 'tx-s')}`,
  };
  F['mh-square-fall'] = {
    alt: 'しかくの ふたは、かどから かどまで（たいかくせん）の ほうが いっぺんより ながい。ななめに たてると、あなに ストンと おちる',
    svg: `
      <rect class="gray" x="30" y="40" width="90" height="90"/><rect class="ln thin" x="30" y="40" width="90" height="90"/>
      <path class="ln s-red" d="M30 130L120 40" style="stroke-width:3"/>
      <path class="ln s-blue" d="M30 146H120" style="stroke-width:3"/>
      ${T(75, 164, 'いっぺん', 'tx-s')}${T(96, 100, 'かどから かど', 'tx-s', 'start')}
      ${T(75, 186, 'やく 1.4ばい ながい', 'tx-s')}
      ${hole(250, 80, 100, 60)}
      <g transform="translate(250 112) rotate(70)"><rect class="gray" x="-40" y="-5" width="80" height="10"/><rect class="ln thin" x="-40" y="-5" width="80" height="10"/></g>
      ${A('M250 60V90')}${T(250, 50, 'ストン', 'tx')}${ng(300, 40)}`,
  };
  F['mh-handhole'] = {
    alt: 'しかくい ふたも ある。でんわなどの つうしんの せつびで、ひとが なかに はいらない「ハンドホール」など',
    svg: `
      ${C(90, 96, 50, 'gray')}${T(90, 172, 'ひとが はいる あな', 'tx-s')}${T(90, 190, 'マンホール', 'tx-s')}
      ${R(196, 66, 84, 60, 'gray', 2)}${L('M206 78h64M206 90h64M206 102h64M206 114h64')}
      ${T(238, 172, 'ひとは はいらない', 'tx-s')}${T(238, 190, 'ハンドホール', 'tx-s')}`,
  };
  F['mh-iron'] = {
    alt: 'ふたは つよくて ながもちする ちゅうてつ。とかした てつを かたに ながして かためて つくる',
    svg: `
      <path class="orange" d="M40 40h60l-10 30h-40Z"/><path class="ln thin" d="M40 40h60l-10 30h-40Z"/>
      <path class="red" d="M80 70q10 20 30 40" style="fill:none;stroke:#e09d62;stroke-width:6"/>
      ${R(100, 110, 120, 40, 'brown', 4)}<ellipse class="orange" cx="160" cy="124" rx="50" ry="8"/>
      ${A('M230 130H252')}
      <g transform="translate(286 130) scale(1 .45)">${lid(0, 0, 30)}</g>
      ${T(70, 30, 'とかした てつ', 'tx-s')}${T(160, 172, 'かた', 'tx-s')}${T(286, 172, 'ちゅうてつの ふた', 'tx-s')}`,
  };
  F['mh-roll'] = {
    alt: 'まるい ふたは たてて ころがして はこべる、むきを きに せず はめられる とも いわれる。しりょうで たしかめられたのは「おちない」まで',
    svg: `
      <path class="ln thin" d="M10 150H310"/>
      ${C(110, 110, 40, 'gray')}${L('M80 110h60M110 80v60')}
      ${A('M160 100q30 -20 60 0')}
      ${T(110, 176, 'ころがせる？', 'tx-s')}
      ${T(250, 120, 'とも', 'tx-s')}${T(250, 138, 'いわれる', 'tx-s')}
      ${T(160, 30, 'すうじゅっキロの てつの ふた', 'tx-s')}`,
  };
  F['mh-rattle'] = {
    alt: 'くるまが とおるたびに ふたが ガタガタ うごくと おとが でる。ふたと うけわくを ぴったり あわせて おさえる',
    svg: `
      <path class="gray" d="M20 120h80v20h-80ZM220 120h80v20h-80Z"/><path class="ln thin" d="M20 120h80v20h-80ZM220 120h80v20h-80Z"/>
      <path class="gray" d="M106 112h108l-6 16h-96Z"/><path class="ln thin" d="M106 112h108l-6 16h-96Z"/>
      <path class="ln thin" d="M100 120l6 -8M220 120l-6 -8"/>
      ${C(160, 70, 28, 'coal')}${T(160, 30, 'くるまの タイヤ', 'tx-s')}
      ${T(260, 100, 'ガタガタ？', 'tx-s')}
      ${T(160, 172, 'ふたと うけわくを ぴったり あわせる', 'tx-s')}`,
  };
  F['mh-pattern'] = {
    alt: 'ふたの ひょうめんの もようは すべりどめ。それでも あめの ひの ふたは すべりやすい',
    svg: `
      ${lid(100, 100, 64)}
      ${[0, 1, 2, 3, 4].map(i => `<path class="ln s-blue" d="M${220 + i * 18} ${40 + (i % 2) * 14}v14" style="stroke-width:2"/>`).join('')}
      ${T(250, 100, 'あめの ひは', 'tx-s')}${T(250, 118, 'すべりやすい', 'tx-s')}
      ${T(100, 186, 'でこぼこの もようは すべりどめ', 'tx-s')}`,
  };
  F['mh-pipe'] = {
    alt: 'ふたの したの げすいかんも まるい。でも わけは ちがって、そとからの ちからに つよく、みずを ながしやすい から',
    svg: `
      <path class="brown" d="M0 40H320V200H0Z" opacity=".35"/>
      ${R(140, 40, 40, 70, 'gray', 0)}${T(160, 32, 'ふた', 'tx-s')}
      ${C(160, 150, 36, 'pale')}<path class="glass" d="M128 166a36 36 0 0 0 64 0Z"/>
      ${A('M60 150H112')}${A('M260 150H208')}
      ${T(60, 140, 'ちから', 'tx-s')}${T(260, 140, 'ちから', 'tx-s')}
      ${T(160, 198, 'げすいかん：ちからに つよく、みずが ながれやすい', 'tx-s')}`,
  };
  F['mh-look'] = {
    alt: 'かみで まると しかくを きりぬいて、おなじ かたちの あなを とおるか ななめに して ためす。みちの ふたは あけない',
    svg: `
      ${R(20, 40, 130, 110, 'white', 4)}<circle class="pale" cx="85" cy="95" r="34"/><circle class="ln thin dash" cx="85" cy="95" r="34"/>
      ${R(170, 40, 130, 110, 'white', 4)}<rect class="pale" x="205" y="65" width="60" height="60"/><rect class="ln thin dash" x="205" y="65" width="60" height="60"/>
      ${ok(85, 170)}${ng(235, 170)}
      ${T(85, 196, 'まる：とおらない', 'tx-s')}${T(235, 196, 'しかく：ななめで とおる', 'tx-s')}
      ${T(160, 26, 'かみで ためす', 'tx-s')}`,
  };
})();
