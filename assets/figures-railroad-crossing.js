// ふみきり: 踏切は、どうして電車が来るとわかって鳴るのか（車輪と車軸がレールの電気を近道させる、鳴りはじめる場所の決め方）.
// レールは はいいろ、でんきは あお、しゃりんと じくは ちゃいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const R = (x, y, w, h, c, rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const C = (x, y, r, c) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const ok = (x, y, r = 12) => `<circle class="ln s-green" cx="${x}" cy="${y}" r="${r}" style="stroke-width:3"/>`;
  const ng = (x, y, r = 11) => `<path class="ln s-red" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" style="stroke-width:3"/>`;
  // でんしゃ（よこから、みぎむき）。x,y は まえの したの かど
  const train = (x, y, s = 1, cls = 'green') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="${cls}" d="M-110 -44h96q14 0 14 14v24h-110Z"/><path class="ln thin" d="M-110 -44h96q14 0 14 14v24h-110Z"/>
    ${[0, 1, 2].map(i => R(-102 + i * 28, -36, 20, 14, 'glass', 2)).join('')}${R(-18, -36, 12, 14, 'glass', 2)}
    ${C(-90, -2, 6, 'coal')}${C(-24, -2, 6, 'coal')}</g>`;
  // ふみきり（けいほうき と しゃだんき）。x は ぼうの いち、y は じめん
  const crossing = (x, y, on = true, down = true) => `
    ${L(`M${x} ${y}V${y - 96}`, '')}
    <path class="yellow" d="M${x - 18} ${y - 108}l36 24M${x + 18} ${y - 108}l-36 24" style="stroke-width:7;stroke:#e5b844"/>
    <path class="ln thin" d="M${x - 18} ${y - 108}l36 24M${x + 18} ${y - 108}l-36 24"/>
    ${R(x - 24, y - 72, 48, 14, 'coal', 4)}
    ${C(x - 13, y - 65, 6, on ? 'red' : 'gray')}${C(x + 13, y - 65, 6, on ? 'red' : 'gray')}
    ${down ? `<path d="M${x + 6} ${y - 34}h${84}" style="stroke:#e5b844;stroke-width:6;stroke-dasharray:10 8"/>` : `<path d="M${x + 6} ${y - 34}l30 -60" style="stroke:#e5b844;stroke-width:6;stroke-dasharray:10 8"/>`}
    ${R(x - 6, y - 40, 12, 14, 'gray', 2)}`;
  const kan = (x, y) => `${T(x, y, 'カンカン', 'tx-b')}`;
  // うえから みた せんろ（2ほんの レール）
  const railsTop = (x1, x2, y1, y2) => `
    ${Array.from({ length: Math.floor((x2 - x1) / 16) }, (_, i) => `<rect class="brown" x="${x1 + 4 + i * 16}" y="${y1 - 10}" width="8" height="${y2 - y1 + 20}" opacity=".5"/>`).join('')}
    <path class="ln" d="M${x1} ${y1}H${x2}M${x1} ${y2}H${x2}" style="stroke-width:4"/>`;
  const flow = (d) => `<path class="ln s-blue dash" d="${d}" style="stroke-width:3"/>`;
  const axleTop = (x, y1, y2) => `<rect class="brown" x="${x - 3}" y="${y1 - 4}" width="6" height="${y2 - y1 + 8}"/><rect class="coal" x="${x - 7}" y="${y1 - 7}" width="14" height="8" rx="2"/><rect class="coal" x="${x - 7}" y="${y2 - 1}" width="14" height="8" rx="2"/>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/></g>`;
  const clock = (x, y, r, frac, cls = 'yellow') => {
    const a = frac * 2 * Math.PI - Math.PI / 2, x2 = x + r * Math.cos(a), y2 = y + r * Math.sin(a);
    return `${C(x, y, r, 'white')}<path class="${cls}" d="M${x} ${y}L${x} ${y - r}A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z"/>${L(`M${x} ${y}L${x} ${y - r}`)}`;
  };

  F['railroad-crossing'] = {
    alt: 'でんしゃは まだ とおくて みえないのに、ふみきりが カンカン なりはじめる',
    svg: `
      <path class="ln thin" d="M0 170H320"/>
      <path class="ln" d="M0 160L320 160" style="stroke-width:3"/>
      ${crossing(250, 170, true, true)}${kan(250, 40)}
      ${train(60, 158, 0.45)}
      ${T(40, 120, 'とおくの でんしゃ', 'tx-s')}
      ${T(150, 196, 'だれが でんしゃを みて いるの？', 'tx-s')}`,
  };
  F['rc-short'] = {
    alt: '2ほんの レールには でんきが ながれて いる。しゃりんと じくが のると、でんきが じくの ほうに ちかみちを して、「でんしゃが きた」の あいずに なる',
    svg: `
      ${T(80, 22, 'でんしゃが いない')}${T(240, 22, 'しゃりんが のった')}
      ${railsTop(10, 150, 70, 130)}${railsTop(170, 310, 70, 130)}
      ${flow('M20 70H140V130H20')}
      ${flow('M180 70H240V130H180')}
      ${axleTop(240, 70, 130)}
      <path class="ln s-yellow" d="M240 70V130" style="stroke-width:4"/>
      ${T(270, 104, 'ちかみち', 'tx-s', 'start')}
      ${T(80, 164, 'でんきは ぐるっと まわる', 'tx-s')}${T(240, 164, '「きた！」の あいず', 'tx-s')}`,
  };
  F['rc-axle'] = {
    alt: 'でんしゃの しゃりんは、みぎと ひだりが てつの じくで 1つに つながって いる。だから 2ほんの レールを つなぐ',
    svg: `
      <path class="gray" d="M40 150h50v10h-50ZM230 150h50v10h-50Z"/><path class="ln thin" d="M40 150h50v10h-50ZM230 150h50v10h-50Z"/>
      ${T(65, 182, 'レール', 'tx-s')}${T(255, 182, 'レール', 'tx-s')}
      <rect class="brown" x="80" y="104" width="160" height="12" rx="3"/><rect class="ln thin" x="80" y="104" width="160" height="12" rx="3"/>
      <path class="brown" d="M70 60h24v90h-24ZM226 60h24v90h-24Z"/><path class="ln thin" d="M70 60h24v90h-24ZM226 60h24v90h-24Z"/>
      ${T(160, 96, 'てつの じく', 'tx-s')}
      ${T(82, 48, 'しゃりん', 'tx-s')}${T(238, 48, 'しゃりん', 'tx-s')}
      <path class="ln s-yellow" d="M82 150V110H238V150" style="stroke-width:3"/>
      ${T(160, 140, 'でんきが とおれる', 'tx-s')}`,
  };
  F['rc-start-point'] = {
    alt: 'なりはじめる ばしょは、なって おきたい じかんと、いちばん はやい でんしゃの はやさで きまる',
    svg: `
      <path class="ln" d="M10 110H310" style="stroke-width:4"/>
      ${R(272, 92, 36, 36, 'yellow', 4)}${T(290, 146, 'ふみきり', 'tx-s')}
      <path class="ln" d="M40 110V70" style="stroke-width:2"/><path class="red" d="M40 70h22l-6 7l6 7h-22Z"/>
      ${T(48, 146, 'ここを とおったら なる', 'tx-s')}
      ${A('M48 50H262')}${T(155, 42, 'この ながさを きめる', 'tx-s')}
      ${R(40, 160, 110, 30, 'pale', 6)}${T(95, 180, 'なって おく じかん', 'tx-s')}
      ${T(160, 180, '×', 'tx')}
      ${R(170, 160, 120, 30, 'pale', 6)}${T(230, 180, 'いちばん はやい はやさ', 'tx-s')}`,
  };
  F['rc-803m'] = {
    alt: 'ろんぶんの れいでは、なる じかん 34びょう × びょうそく 23.6メートル ＝ やく 800メートル てまえで でんしゃを みつける',
    svg: `
      ${T(160, 30, '34びょう × びょうそく23.6m ＝ やく800m')}
      <path class="ln" d="M10 120H310" style="stroke-width:4"/>
      ${train(110, 118, 0.6)}
      ${R(282, 102, 30, 30, 'yellow', 4)}
      <path class="ln thin" d="M110 70V100M296 70V96"/>
      ${A('M114 80H292')}${T(203, 72, 'やく 800メートル', 'tx-s')}
      ${T(160, 170, 'ここで みつけて、34びょう なりつづける', 'tx-s')}`,
  };
  F['rc-25m'] = {
    alt: 'じそく90キロの でんしゃは、1びょうで 25メートル すすむ。きゅうには とまれない',
    svg: `
      <path class="ln" d="M10 130H310" style="stroke-width:4"/>
      ${train(130, 128, 0.7, 'green')}
      <g opacity=".35">${train(270, 128, 0.7, 'green')}</g>
      ${A('M60 150H200')}
      ${T(130, 172, '1びょうで 25メートル', 'tx')}
      ${T(160, 40, 'じそく 90キロの でんしゃ', 'tx-s')}
      ${T(160, 194, 'きゅうには とまれない', 'tx-s')}`,
  };
  F['rc-same-time'] = {
    alt: 'みつける ばしょは いちばん はやい でんしゃに あわせて あるので、つぎの えきに とまる ゆっくりの でんしゃでは、なって から くるまでが ながく なる',
    svg: `
      ${T(160, 22, 'おなじ ばしょで みつける', 'tx-s')}
      <path class="ln" d="M10 70H250M10 150H250" style="stroke-width:3"/>
      ${train(90, 68, 0.45, 'green')}${A('M96 52H130')}${A('M96 50H140')}
      ${train(90, 148, 0.45, 'blue')}${A('M96 132H112')}
      ${T(60, 92, 'とおりすぎる（はやい）', 'tx-s')}${T(60, 172, 'えきに とまる（ゆっくり）', 'tx-s')}
      ${clock(286, 66, 20, 0.3)}${clock(286, 146, 20, 0.75, 'orange')}
      ${T(286, 104, 'みじかい', 'tx-s')}${T(286, 184, 'ながい', 'tx-s')}`,
  };
  F['rc-smart'] = {
    alt: 'かしこい ふみきりは、とまる でんしゃと とおりすぎる でんしゃを みわけて、なる じかんを やく30びょう みじかく した',
    svg: `
      ${T(160, 26, 'とまる でんしゃか、とおりすぎる でんしゃか')}
      ${R(40, 60, 100, 70, 'pale', 8)}${T(90, 88, 'まえ', 'tx-s')}${clock(90, 110, 14, 0.8, 'orange')}
      ${A('M150 95H170')}
      ${R(180, 60, 100, 70, 'pale', 8)}${T(230, 88, 'かしこい ふみきり', 'tx-s')}${clock(230, 110, 14, 0.45)}
      ${T(160, 160, 'とまる でんしゃの ときは やく30びょう みじかく', 'tx-s')}
      ${T(160, 182, '2021ねんどの おわりで やく220かしょ', 'tx-s')}`,
  };
  F['rc-rust'] = {
    alt: 'でんしゃが すくない せんでは、レールの さびや おちばで しゃりんが レールに ふれにくく、ちかみちが できずに なりにくい ことが ある',
    svg: `
      <path class="gray" d="M20 130h280v14h-280Z"/><path class="ln thin" d="M20 130h280v14h-280Z"/>
      ${C(160, 96, 32, 'brown')}${C(160, 96, 8, 'coal')}
      ${[100, 126, 196, 222].map((x, i) => `<ellipse class="${i % 2 ? 'orange' : 'yellow'}" cx="${x}" cy="128" rx="14" ry="5" transform="rotate(${i * 15 - 20} ${x} 128)"/>`).join('')}
      <ellipse class="orange" cx="160" cy="129" rx="18" ry="4" opacity=".8"/>
      ${T(160, 172, 'さびと おちばが じゃまを する', 'tx-s')}
      ${ng(250, 60)}${T(250, 94, 'なりにくい', 'tx-s')}`,
  };
  F['rc-stop'] = {
    alt: 'ふみきりが なって いない ときに でんしゃが せんろわきの そうちを とおると、ひじょうブレーキが かかって ふみきりの てまえで とまる',
    svg: `
      <path class="ln" d="M10 140H310" style="stroke-width:4"/>
      ${crossing(280, 150, false, false)}
      ${R(70, 134, 20, 8, 'yellow', 2)}${T(80, 170, 'せんろわきの そうち', 'tx-s')}
      ${train(200, 138, 0.6, 'green')}
      ${T(160, 30, 'なって いない！', 'tx-s')}
      <path class="ln s-red" d="M210 96l16 0" style="stroke-width:4"/>${T(218, 86, 'とまる', 'tx-s')}
      ${C(40, 110, 8, 'orange')}${L('M40 118V140')}${T(40, 92, 'かいてんとう', 'tx-s')}`,
  };
  F['rc-rule'] = {
    alt: 'ふみきりが なったら わたらない。とりのこされたら、まず そとへ でて、けいほうきの ちかくの ひじょうボタンを おす',
    svg: `
      <path class="ln thin" d="M0 180H320"/>
      ${crossing(170, 180, true, true)}${kan(170, 50)}
      ${person(60, 164, 0.9, 'blue')}
      ${ok(60, 40)}${T(60, 196, 'まつ', 'tx-s')}
      ${R(196, 118, 22, 18, 'red', 3)}${T(250, 120, 'ひじょう', 'tx-s', 'start')}${T(250, 136, 'ボタン', 'tx-s', 'start')}
      ${T(160, 20, 'なったら わたらない', 'tx')}`,
  };
  F['rc-look'] = {
    alt: 'ふみきりから はなれた ほどうで、おとなと いっしょに、なって から でんしゃが くるまでを かぞえる',
    svg: `
      <path class="ln thin" d="M0 180H320"/>
      <path class="ln" d="M180 170H320" style="stroke-width:3"/>
      ${crossing(270, 180, true, true)}
      ${person(50, 164, 1, 'blue')}${person(90, 168, 0.7, 'orange')}
      ${T(110, 70, '1、2、3…', 'tx')}
      ${T(70, 196, 'はなれて みる', 'tx-s')}`,
  };
})();
