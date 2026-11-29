// おつきさま: ちきゅうしょうの つよさと れきし、ちきゅうしょうで ちきゅうの あかるさを はかる、
// ちへいせんの つきの むかしの せつめいと 2000ねんの じっけん（trivia/moon-earthshine.md, trivia/moon-illusion.md）
// 1まいに ひとつの こと。よぞら＝こい あい、つき＝きいろ・はい、ちきゅう＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const W = (x, y, s, a = 'middle', size = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" style="fill:#eef0f6;font:700 ${size}px 'Zen Maru Gothic',system-ui,sans-serif">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const SKY = '#1b2440';
  const sky = (x, y, w, h, rx = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${SKY};stroke:var(--line);stroke-width:1"/>`;
  const ground = (x, y, w, h = 18) => `<rect class="green" x="${x}" y="${y}" width="${w}" height="${h}" opacity=".85"/>`;
  // ほそい つき（みぎが あかるい）。glow = くらい ところの ぼんやりした ひかりの こさ 0〜1
  const crescent = (x, y, r, k, glow = 0) => `
    <circle cx="${x}" cy="${y}" r="${r}" style="fill:#4a4f57"/>
    <circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9cdd6;opacity:${glow}"/>
    <path class="pale" d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${(k * r).toFixed(1)} ${r} 0 0 ${k < 0 ? 1 : 0} ${x} ${y - r}Z"/>`;
  const earth = (x, y, r) => `<circle class="blue" cx="${x}" cy="${y}" r="${r}"/><path class="green" d="M${x - r * .6} ${y - r * .45}q${r * .3}-${r * .25} ${r * .55} ${r * .05}t-${r * .1} ${r * .5}q-${r * .4} ${r * .1}-${r * .45}-${r * .55}ZM${x + r * .15} ${y + r * .25}q${r * .3}-${r * .15} ${r * .45} ${r * .15}t-${r * .3} ${r * .3}Z"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const sun = (x, y, r = 14) => `${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path class="ln s-yellow" style="stroke-width:3" d="M${(x + Math.cos(a) * (r + 4)).toFixed(1)} ${(y + Math.sin(a) * (r + 4)).toFixed(1)}L${(x + Math.cos(a) * (r + 10)).toFixed(1)} ${(y + Math.sin(a) * (r + 10)).toFixed(1)}"/>`; }).join('')}<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/>`;
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="white" d="M-22 8a10 10 0 0 1 2-18a13 13 0 0 1 24-4a10 10 0 0 1 18 8a9 9 0 0 1 0 14Z"/><path class="ln thin" d="M-22 8a10 10 0 0 1 2-18a13 13 0 0 1 24-4a10 10 0 0 1 18 8a9 9 0 0 1 0 14Z"/></g>`;
  const looker = (x, y, s = 1, cls = 'orange') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-30" r="8"/><circle class="ln thin" cx="0" cy="-30" r="8"/><path class="ln thin" d="M3 -32h3"/>
    <path class="${cls}" d="M-8 -21h16l2 18h-20Z"/><path class="ln thin" d="M-4 -3v12M4 -3v12"/></g>`;
  const fullMoon = (x, y, r, cls = 'yellow') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .22}" style="fill:#c9a640;opacity:.45"/><circle cx="${x + r * .3}" cy="${y + r * .25}" r="${r * .16}" style="fill:#c9a640;opacity:.45"/>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="red" d="M-14 -16L0 -28L14 -16Z"/><rect class="pale" x="-11" y="-16" width="22" height="16"/><rect class="ln thin" x="-11" y="-16" width="22" height="16"/><rect class="brown" x="-3" y="-9" width="6" height="9"/></g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="brown" x="-2.5" y="-10" width="5" height="10"/><circle class="green" cx="0" cy="-18" r="10"/></g>`;

  // ================= ちきゅうしょう =================
  F['mn-es-table'] = {
    alt: 'つきがほそいとき、つきからみたちきゅうはほとんどまんまるで、ちきゅうしょうははっきり。はんげつのときはちきゅうもはんぶんで、ちきゅうしょうはよわい。まんげつのときはちきゅうがみえず、ちきゅうしょうはない',
    box: '0 0 320 210',
    svg: `
      ${sky(8, 8, 304, 194)}
      ${W(60, 30, 'つきの かたち')}${W(160, 30, 'つきから みた')}${W(160, 44, 'ちきゅう')}${W(262, 30, 'ちきゅうしょう')}
      ${crescent(60, 76, 20, 0.7, 0.32)}
      <circle class="blue" cx="160" cy="76" r="16"/><path d="M160 60A16 16 0 0 0 160 92A11 16 0 0 1 160 60Z" style="fill:#2d3a52"/><circle class="ln thin" cx="160" cy="76" r="16"/>
      ${W(262, 80, 'はっきり', 'middle', 13)}
      ${crescent(60, 126, 20, 0, 0.1)}
      <circle class="blue" cx="160" cy="126" r="16"/><path d="M160 110a16 16 0 0 0 0 32Z" style="fill:#2d3a52"/><circle class="ln thin" cx="160" cy="126" r="16"/>
      ${W(262, 130, 'よわい')}
      <circle class="pale" cx="60" cy="176" r="20"/>
      <circle cx="160" cy="176" r="16" style="fill:#2d3a52;stroke:#6b7590;stroke-width:1"/>
      ${W(262, 180, 'ない')}`,
  };

  F['mn-es-history-timeline'] = window.AHA_TIMELINE([
    { y: '1506', t: 'レオナルド・ダ・ヴィンチ', t2: 'ノートに 「うみが はねかえす ひかり」', c: 'orange' },
    { y: '1578', t: 'サルピ', t2: '「ちきゅうが つきに おくる ひかり」', c: 'pink' },
    { y: '1596', t: 'メストリン（ケプラーの せんせい）', t2: '1604ねんに ケプラーが しょうかい', c: 'purple' },
    { y: '1609', t: 'ガリレオの つきの すいさいが', c: 'blue' },
    { y: '1610', t: 'ガリレオ『せいかいの ほうこく』', t2: 'げんいんは ちきゅうの ひかり', c: 'blue' },
  ], 'ちきゅうしょうをせつめいしたひとたちのねんぴょう。1506ねんごろレオナルド、1578ねんサルピ、1596ねんメストリン、1609ねんガリレオのすいさいが、1610ねんせいかいのほうこく');

  F['mn-es-albedo30'] = {
    alt: 'ちきゅうにあたったたいようのひかりの、やく30パーセントがうちゅうへはねかえされる。しろいくもやゆきやこおりがおおくはねかえす',
    svg: `
      ${sun(36, 110, 16)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path class="ln s-yellow" style="stroke-width:2.4" d="M62 ${95 + i * 5}L180 ${92 + i * 6}"/>`).join('')}
      ${earth(236, 112, 52)}${cloud(222, 84, 0.8)}
      ${A('M196 76L150 30')}${A('M206 70L176 22')}
      ${T(70, 26, 'やく 30パーセントは', 'tx', 'middle')}${T(70, 44, 'うちゅうへ はねかえす', 'tx-s', 'middle')}
      ${T(160, 192, 'しろい くも・ゆき・こおりが よく はねかえす', 'tx-s')}`,
  };

  F['mn-es-bigbear'] = {
    alt: 'カリフォルニアのビッグベアたいようかんそくじょで、1998ねんから2017ねんまで、つきのくらいところのあかるさ、ちきゅうしょうをはかりつづけた',
    svg: `
      ${sky(8, 8, 304, 184)}${ground(8, 160, 304, 32)}
      <path d="M8 160l40-30 30 18 40-36 36 30 30-14 40 32Z" style="fill:#3d5a45"/>
      ${crescent(250, 56, 28, 0.6, 0.3)}
      <path class="ln dash" style="stroke:#eef0f6" d="M246 50L238 52"/>
      <circle cx="236" cy="56" r="10" style="fill:none;stroke:#e5b844;stroke-width:2"/>
      <rect class="white" x="70" y="122" width="40" height="26"/><path class="white" d="M68 122a22 18 0 0 1 44 0Z"/><path class="ln thin" d="M68 122a22 18 0 0 1 44 0Z"/>
      <path class="gray" d="M86 106l10-4 3 8-10 4Z" transform="rotate(-25 90 108)"/>
      <path class="ln dash" style="stroke:#e5b844" d="M100 104L226 60"/>
      ${W(160, 30, 'くらい ところの あかるさを はかる')}
      ${W(160, 184, 'ビッグベア たいよう かんそくじょ・1998〜2017ねん', 'middle', 10)}`,
  };

  F['mn-es-dimming'] = {
    alt: '20ねんで、ちきゅうがはねかえすひかりは1へいほうメートルあたりやく0.5ワット、やく0.5パーセントへった。へりかたのおおくはさいごの3ねん',
    svg: `
      <path class="ln" d="M40 30V160H300"/>
      ${T(40, 178, '1998', 'tx-s')}${T(300, 178, '2017', 'tx-s')}
      <path class="ln s-blue" style="stroke-width:3" d="M44 62L80 66L110 58L140 66L170 62L200 70L230 66L250 72L270 96L296 110"/>
      <path class="ln dash thin s-soft" d="M44 62H296"/>
      <rect class="pale" x="248" y="40" width="54" height="80" rx="4" opacity=".5"/>
      ${T(275, 34, 'さいごの 3ねん', 'tx-s')}
      ${A('M300 66V104')}
      ${T(150, 110, 'ちきゅうの あかるさ', 'tx-s')}
      ${T(170, 196, '1へいほうメートルあたり やく 0.5ワット へった', 'tx')}`,
  };

  F['mn-es-clouds'] = {
    alt: 'ひがしたいへいようで、ひかりをよくはねかえすひくいくもがへった。うみのみずのおんどがあがっていたばしょ',
    svg: `
      <rect class="glass" x="10" y="20" width="300" height="80" rx="8"/>
      <rect class="blue" x="10" y="110" width="140" height="50" rx="4"/><rect class="blue" x="170" y="110" width="140" height="50" rx="4"/>
      ${cloud(50, 104, 1)}${cloud(100, 104, 1)}${cloud(76, 92, 0.9)}
      ${cloud(250, 104, 0.8)}
      <rect class="red" x="180" y="146" width="120" height="10" rx="3" opacity=".75"/>
      ${T(240, 175, 'うみが あたたかく なった', 'tx-s')}
      ${A('M154 90h12')}
      ${T(80, 40, 'まえ', 'tx')}${T(240, 40, 'いま', 'tx')}
      ${T(80, 175, 'ひくい くもが おおい', 'tx-s')}
      ${T(160, 196, 'ひがし たいへいようの ひくい くもが へった', 'tx')}`,
  };

  // ================= ちへいせんの つき =================
  F['mn-ill-history-timeline'] = window.AHA_TIMELINE([
    { y: 'まえ4せいき', t: 'アリストテレス', t2: 'おおきく みせる かがみに たとえた', c: 'gray' },
    { y: '142', t: 'プトレマイオス', t2: 'くうきで ひかりが まがるから', c: 'orange' },
    { y: '200', t: 'クレオメデス', t2: 'もやで とおくに かんじるから', c: 'pink' },
    { y: '1039', t: 'イブン・アル＝ハイサム', t2: 'そらの ドームが ひらたく みえるから', c: 'blue' },
    { y: '1900', t: '1900ねんだいの はじめ', t2: 'じっけんで しらべはじめる', c: 'green' },
    { y: '2000', t: 'カウフマンおやこの じっけん', c: 'green' },
  ], 'ちへいせんのつきがおおきくみえるわけの、むかしのせつめいのねんぴょう。きげんぜん4せいきアリストテレス、142ねんごろプトレマイオス、200ねんごろクレオメデス、1039ねんごろイブン・アル＝ハイサム、1900ねんだいじっけん、2000ねんカウフマンおやこ');

  F['mn-ill-refraction'] = {
    alt: 'うすいくうきからこいみずのなかをみると、ものはおおきくみえる。つきをみるときは、めがくうきのなかで、つきはもっとうすいうちゅうにあるので、ぎゃくになる',
    svg: `
      <rect class="glass" x="14" y="80" width="130" height="80" rx="4"/><path class="ln thin s-blue" d="M14 80h130"/>
      <circle class="orange" cx="80" cy="128" r="10"/><circle class="orange" cx="80" cy="128" r="16" opacity=".35"/>
      ${looker(40, 66, 0.6)}
      ${T(96, 72, 'くうき → みず', 'tx-s')}${T(80, 180, 'おおきく みえる', 'tx')}
      ${sky(176, 20, 130, 60, 4)}${fullMoon(240, 48, 12, 'yellow')}${W(240, 34, 'うちゅう（うすい）', 'middle', 10)}
      <rect class="glass" x="176" y="80" width="130" height="66" rx="0" opacity=".5"/>${T(240, 116, 'くうき（こい）', 'tx-s')}
      ${looker(240, 158, 0.6)}
      ${T(240, 180, 'ぎゃくなので', 'tx')}${T(240, 196, 'おおきくは ならない', 'tx')}`,
  };

  F['mn-ill-dome'] = {
    alt: 'ちへいせんのほうにはいえやきがたくさんみえるので、そらのドームがひらたいおわんのようにかんじる。とおくにかんじるつきは、おおきいものだとうけとる',
    svg: `
      <path class="ln" d="M10 160H310"/>
      <path class="ln dash s-blue" style="stroke-width:2" d="M20 160Q30 60 160 50Q290 60 300 160"/>
      ${looker(160, 160, 0.8)}
      ${house(60, 160, 0.8)}${tree(90, 160, 0.8)}${house(120, 160, 0.6)}${tree(220, 160, 0.7)}${house(250, 160, 0.7)}
      ${fullMoon(282, 120, 16)}${fullMoon(160, 34, 9)}
      ${A('M168 146L262 124')}
      ${T(230, 104, 'とおい？', 'tx-s')}${T(196, 30, 'ちかい？', 'tx-s', 'start')}
      ${T(160, 184, 'ひらたい おわんの ように かんじる そら', 'tx')}`,
  };

  F['mn-ill-twice'] = {
    alt: 'ちへいせんのつきは、たかいそらのつきのちょっけいの2ばいちかくにみえることもある',
    svg: `
      ${sky(10, 14, 300, 160)}${ground(10, 150, 300, 24)}
      ${fullMoon(80, 108, 26)}${fullMoon(240, 54, 13)}
      <path class="ln dash" style="stroke:#eef0f6" d="M54 140h52M227 74h26"/>
      ${W(80, 70, '2ばい ちかく', 'middle', 12)}${W(240, 92, '1', 'middle', 12)}
      ${T(160, 194, 'みえかたの ちょっけい（ほんとうは おなじ）', 'tx')}`,
  };

  F['mn-ill-halfway'] = {
    alt: 'じっけんで、じぶんとつきのまんなかにもうひとつのつきをおいてもらうと、ちへいせんのつきでは36メートル、たかいつきでは8.6メートルのところにおいた。ちへいせんのつきをやく4.2ばいとおくにかんじていた',
    svg: `
      ${looker(30, 80, 0.8)}
      <path class="ln" d="M40 66H300"/>
      ${fullMoon(300, 66, 9)}<circle class="orange" cx="170" cy="66" r="6"/><circle class="ln thin" cx="170" cy="66" r="6"/>
      ${T(170, 50, 'まんなか 36.17メートル', 'tx-s')}${T(290, 92, 'ちへいせんの つき', 'tx-s', 'end')}
      ${looker(30, 160, 0.8)}
      <path class="ln" d="M40 146H110"/>
      ${fullMoon(110, 146, 9)}<circle class="orange" cx="74" cy="146" r="6"/><circle class="ln thin" cx="74" cy="146" r="6"/>
      ${T(80, 130, '8.62メートル', 'tx-s', 'start')}${T(126, 150, '45どの たかさの つき', 'tx-s', 'start')}
      ${T(160, 194, 'ちへいせんの つきを やく 4.2ばい とおくに かんじた', 'tx')}`,
  };

  F['mn-ill-paradox'] = {
    alt: 'あたまのなかではとおいとかんじておおきくしているのに、きくと10にんちゅう9にんが、おおきいほうがちかいとこたえた',
    svg: `
      ${fullMoon(60, 90, 26)}${fullMoon(60, 160, 12)}
      ${T(60, 50, 'おおきく みえる', 'tx-s')}
      <rect class="pale" x="120" y="30" width="180" height="56" rx="10"/><path class="pale" d="M140 86l-10 16 26-16Z"/>
      ${T(210, 54, 'あたまの なか：', 'tx-k')}${T(210, 74, '「とおいから おおきい」', 'tx-k')}
      <rect class="yellow" x="120" y="112" width="180" height="56" rx="10"/><path class="yellow" d="M140 168l-10 14 26-14Z"/>
      ${T(210, 136, 'くちで こたえる：', 'tx-k')}${T(210, 156, '「おおきいから ちかい」', 'tx-k')}
      ${T(160, 196, '10にんちゅう 9にんが「ちかい」と こたえた', 'tx')}`,
  };

  F['mn-ill-terrain'] = {
    alt: 'ちへいせんまでのじめんやけしきがみえることが、いちばんだいじなてがかり。そらだけだと、つきはおおきくみえにくい',
    svg: `
      ${sky(10, 20, 140, 130)}${ground(10, 132, 140, 18)}
      ${house(40, 132, 0.6)}${tree(70, 132, 0.6)}${house(100, 132, 0.5)}
      ${fullMoon(126, 116, 16)}
      ${sky(170, 20, 140, 130)}
      ${fullMoon(240, 84, 9)}
      ${T(80, 172, 'じめんが みえる', 'tx')}${T(80, 190, 'おおきく みえる', 'tx-s')}
      ${T(240, 172, 'そらだけ', 'tx')}${T(240, 190, 'おおきく みえにくい', 'tx-s')}`,
  };
})();
