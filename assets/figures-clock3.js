// とけい (3): れきし（にほんの とけいと じこく）と ひみつ（でんぱどけいと にほんひょうじゅんじ）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const tag = (x, y, s, cls = 'white', w = 100) => `${box(x - w / 2, y - 14, w, 26, cls, 13)}${T(x, y + 4, s, ['white', 'pale', 'yellow', 'glass'].includes(cls) ? 'tx-s' : 'tx-w')}`;
  const rad = d => ((d - 90) * Math.PI) / 180;
  const pt = (cx, cy, r, d) => [(cx + r * Math.cos(rad(d))).toFixed(1), (cy + r * Math.sin(rad(d))).toFixed(1)];
  const face = (cx, cy, r, h, m, nums = false) => {
    let t = '';
    for (let i = 0; i < 12; i++) { const [x1, y1] = pt(cx, cy, r * 0.82, i * 30), [x2, y2] = pt(cx, cy, r * 0.95, i * 30); t += `M${x1} ${y1}L${x2} ${y2}`; }
    const [hx, hy] = pt(cx, cy, r * 0.5, h), [mx, my] = pt(cx, cy, r * 0.75, m);
    return `<circle class="white" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln" cx="${cx}" cy="${cy}" r="${r}"/><path class="ln thin" d="${t}"/><path class="ln" d="M${cx} ${cy}L${hx} ${hy}" style="stroke-width:4"/><path class="ln" d="M${cx} ${cy}L${mx} ${my}" style="stroke-width:2.5"/><circle class="coal" cx="${cx}" cy="${cy}" r="3"/>`;
  };
  const timeline = window.AHA_TIMELINE;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v30M8 -4v30"/></g>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  // みずどけい（だんの みずそう）
  const water = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${[0, 1, 2].map(i => `<rect class="white" x="${i * 34}" y="${i * 30}" width="40" height="34" rx="3"/><rect class="glass" x="${i * 34 + 2}" y="${i * 30 + 10}" width="36" height="22"/><rect class="ln thin" x="${i * 34}" y="${i * 30}" width="40" height="34" rx="3"/><path d="M${i * 34 + 40} ${i * 30 + 28}q8 0 8 12" style="fill:none;stroke:#6a98bd;stroke-width:2"/>`).join('')}
    <rect class="white" x="100" y="80" width="44" height="70" rx="3"/><rect class="glass" x="102" y="110" width="40" height="38"/><rect class="ln thin" x="100" y="80" width="44" height="70" rx="3"/>
    <rect class="brown" x="118" y="40" width="8" height="72"/>${[0, 1, 2, 3, 4].map(k => L(`M118 ${50 + k * 12}h-6`, 'thin')).join('')}</g>`;
  const bell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-26 28q0-56 26-56t26 56h6v8h-64v-8Z"/><path class="ln thin" d="M-26 28q0-56 26-56t26 56h6v8h-64v-8Z"/>${L('M0 -28v-10', '')}</g>`;
  const drum = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="red" cx="0" cy="0" rx="30" ry="30"/><ellipse class="pale" cx="0" cy="0" rx="22" ry="22"/><ellipse class="ln thin" cx="0" cy="0" rx="30" ry="30"/><ellipse class="ln thin" cx="0" cy="0" rx="22" ry="22"/></g>`;
  const wave = (x, y, n = 3, cls = 's-blue') => Array.from({ length: n }, (_, i) => `<path class="ln thin ${cls}" d="M${x + i * 10} ${y - 10 - i * 6}q${8 + i * 4} ${10 + i * 6} 0 ${20 + i * 12}"/>`).join('');
  const tower = (x, y, h = 90) => `<path class="ln" d="M${x} ${y}L${x - 18} ${y + h}M${x} ${y}L${x + 18} ${y + h}M${x - 12} ${y + h * 0.65}h24M${x - 6} ${y + h * 0.33}h12"/><circle class="red" cx="${x}" cy="${y}" r="4"/>`;
  const atomic = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="gray" x="-22" y="-34" width="44" height="68" rx="4"/><rect class="ln thin" x="-22" y="-34" width="44" height="68" rx="4"/><rect class="coal" x="-14" y="-24" width="28" height="14" rx="2"/><circle class="green" cx="-8" cy="8" r="3"/><circle class="yellow" cx="2" cy="8" r="3"/>${L('M-14 20h28', 'thin')}</g>`;
  const rclock = (x, y, r = 34, ok2 = true) => `${face(x, y, r, 300, 60)}${ok2 ? `<g transform="translate(${x + r * 0.35} ${y - r * 0.45})"><path class="ln thin s-blue" d="M-6 0a6 6 0 0 1 12 0M-10 -2a10 10 0 0 1 20 0"/><circle class="blue" cx="0" cy="2" r="1.8"/></g>` : ''}`;

  // ---------- れきし ----------
  F['clock-history'] = {
    alt: 'にほんで はじめて とけいが つくられたのは 660ねん。みずの ながれで ときを はかる ろうこく だった',
    box: '0 0 320 200',
    svg: `${water(60, 20, 1.1)}${bell(270, 120, 1)}`,
  };
  F['chi-660'] = {
    alt: '660ねん、なかのおおえのおうじが はじめて ろうこく（みずどけい）を つくり、ひとびとに ときを しらせた。あすかみずおちいせきは、ろうこくだいと かねの ろうの あと',
    box: '0 0 320 200',
    svg: `
      ${T(80, 40, '660ねん', 'tx-b')}${T(80, 66, 'なかのおおえのおうじ', 'tx-s')}
      ${person(80, 160, 1, 'purple')}
      <path class="brown" d="M160 170h140v-16H160Z" opacity=".5"/>
      ${[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => `<circle class="gray" cx="${178 + i * 34}" cy="${110 + j * 14 - 30}" r="5"/>`).join('')).join('')}
      ${T(230, 40, 'あすかみずおちいせき', 'tx-s')}${T(230, 190, 'ろうこくだいの あと', 'tx-s')}`,
  };
  F['chi-rokoku'] = {
    alt: 'ろうこくは みずどけい。みんなに じこくを しらせる ための ものだった',
    box: '0 0 320 200',
    svg: `${water(40, 20, 1.15)}${T(250, 80, 'みずどけい', 'tx')}${T(250, 104, 'ろうこく', 'tx-s')}`,
  };
  F['chi-671'] = {
    alt: '671ねん 6がつ 10か（いまの こよみ）に、おうみおおつのみやで あたらしい だいに ろうこくを おき、はじめて かねと たいこで ときを つげた',
    box: '0 0 320 200',
    svg: `
      ${bell(80, 100, 1.4)}${drum(220, 100, 1.4)}
      ${wave(122, 90)}${wave(270, 96)}
      ${T(160, 30, '671ねん 6がつ10か', 'tx')}
      ${T(80, 176, 'かね', 'tx-s')}${T(220, 176, 'たいこ', 'tx-s')}
      ${T(160, 196, 'おうみおおつのみや', 'tx-s')}`,
  };
  F['chi-onmyoryo'] = {
    alt: 'くにの やくしょ「おんみょうりょう」には、ろうこくはかせ 2にんと しゅしんちょう 20にんが いて、ろうこくで ときを かんりし しらせた',
    box: '0 0 320 200',
    svg: `
      ${person(50, 150, 0.9, 'purple')}${person(90, 150, 0.9, 'purple')}${T(70, 186, 'はかせ 2にん', 'tx-s')}
      ${Array.from({ length: 20 }, (_, i) => `<circle class="blue" cx="${160 + (i % 5) * 30}" cy="${50 + Math.floor(i / 5) * 30}" r="10"/><circle class="ln thin" cx="${160 + (i % 5) * 30}" cy="${50 + Math.floor(i / 5) * 30}" r="10"/>`).join('')}
      ${T(220, 186, 'しゅしんちょう 20にん', 'tx-s')}`,
  };
  const ring = (cx, cy, r, dayFrac) => {
    const a = dayFrac * 360;
    const seg = (from, to, cls) => { const [x1, y1] = pt(cx, cy, r, from), [x2, y2] = pt(cx, cy, r, to); return `<path class="${cls}" d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}Z" opacity=".7"/>`; };
    let s = seg(-a / 2, a / 2, 'yellow') + seg(a / 2, 360 - a / 2, 'purple');
    for (let i = 0; i < 6; i++) { const d1 = -a / 2 + i * a / 6, d2 = a / 2 + i * (360 - a) / 6; const [x1, y1] = pt(cx, cy, r, d1), [x2, y2] = pt(cx, cy, r, d2); s += L(`M${cx} ${cy}L${x1} ${y1}M${cx} ${cy}L${x2} ${y2}`, 'thin'); }
    return s + `<circle class="ln" cx="${cx}" cy="${cy}" r="${r}"/>`;
  };
  F['chi-futeiji'] = {
    alt: 'えどじだいは、あけむつから くれむつまでを 6つに わけて ひるの いっこく、よるも 6つに わけた。ひるの ながさは きせつで かわるので、いっこくの ながさも かわった',
    box: '0 0 320 200',
    svg: `
      ${ring(80, 96, 62, 0.6)}${ring(240, 96, 62, 0.4)}
      ${T(80, 182, 'なつ：ひるの いっこくが ながい', 'tx-s')}${T(240, 182, 'ふゆ：みじかい', 'tx-s')}
      ${T(80, 22, 'ひる 6', 'tx-s')}${T(240, 22, 'ひる 6', 'tx-s')}`,
  };
  F['chi-kokuname'] = {
    alt: 'あけむつは よあけの ころ、ひるここのつは しょうごごろ、くれむつは ひぐれの ころ。ここのつ・やつなどは もとは たいこの かず',
    box: '0 0 320 170',
    svg: `
      ${L('M20 90H300', '')}
      ${[['あけむつ', 'よあけ', 50], ['ひるここのつ', 'しょうご', 160], ['くれむつ', 'ひぐれ', 270]].map(([a, b, x]) => `${L(`M${x} 84v12`, '')}${T(x, 66, a, 'tx')}${T(x, 118, b, 'tx-s')}`).join('')}
      <circle class="yellow" cx="160" cy="34" r="12"/><circle class="ln thin" cx="160" cy="34" r="12"/>
      ${T(160, 156, 'かずは もとは たいこの かず', 'tx-s')}`,
  };
  F['chi-taiko'] = {
    alt: 'ここのつ・やつなどは、もとは じこくを しらせる たいこの かずだった。ひるここのつは たいようが みなみに くる じこく',
    box: '0 0 320 180',
    svg: `
      ${drum(70, 90, 1.3)}
      ${Array.from({ length: 9 }, (_, i) => `<circle class="red" cx="${146 + (i % 5) * 34}" cy="${66 + Math.floor(i / 5) * 40}" r="15"/>${T(146 + (i % 5) * 34, 70 + Math.floor(i / 5) * 40, 'ドン', 'tx-s')}`).join('')}
      ${T(214, 160, '9かい ＝ ここのつ', 'tx')}`,
  };
  F['chi-xavier'] = {
    alt: 'にほんの きかいどけいの もっとも ふるい きろくは、せんきょうし ザビエルが だいみょうの おおうちよしたかに おくった「じめいしょう」。その とけいは のこって いない',
    box: '0 0 320 212',
    svg: `
      ${person(60, 160, 1, 'coal')}${T(60, 202, 'ザビエル', 'tx-s')}
      <rect class="yellow" x="120" y="80" width="50" height="60" rx="6"/><rect class="ln thin" x="120" y="80" width="50" height="60" rx="6"/>${face(145, 105, 16, 300, 0)}
      ${A('M180 110h30')}
      ${person(250, 160, 1, 'purple')}${T(250, 202, 'おおうちよしたか', 'tx-s')}
      ${T(160, 30, '1551ねん ごろ・やまぐち', 'tx-s')}${T(145, 158, 'のこって いない', 'tx-s')}`,
  };
  F['chi-nichoten'] = {
    alt: 'わどけいの「にちょうてんぷ」は、2ほんの ぼうてんぷ（さゆうに ゆれる ぼう）と、それぞれに たいおうする 2つの だっしんきで できて いる',
    box: '0 0 320 200',
    svg: `
      <rect class="brown" x="100" y="80" width="120" height="110" rx="6"/><rect class="ln thin" x="100" y="80" width="120" height="110" rx="6"/>
      ${face(160, 140, 34, 0, 0)}
      ${[60, 50].map((y, i) => `${L(`M110 ${y}H210`, '')}<circle class="coal" cx="110" cy="${y}" r="5"/><circle class="coal" cx="210" cy="${y}" r="5"/>${L(`M160 ${y}V80`, 'thin')}`).join('')}
      <path class="arw" d="M96 56q-14-10 0-20"/><path class="arw" d="M224 56q14-10 0-20"/>
      ${T(160, 26, 'ぼうてんぷが 2ほん', 'tx')}`,
  };
  F['chi-warikoma'] = {
    alt: 'えどじだいの おわりの だいどけいや まくらどけいでは、にちょうてんぷに かわって「わりごましき もじばん」が つかわれた',
    box: '0 0 320 190',
    svg: `
      <rect class="brown" x="60" y="40" width="80" height="130" rx="6"/><rect class="ln thin" x="60" y="40" width="80" height="130" rx="6"/>
      <rect class="white" x="72" y="52" width="56" height="106" rx="3"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="yellow" x="84" y="${58 + i * 17}" width="32" height="12" rx="2"/><rect class="ln thin" x="84" y="${58 + i * 17}" width="32" height="12" rx="2"/>`).join('')}
      ${T(230, 80, 'わりごましき', 'tx')}${T(230, 102, 'もじばん', 'tx')}
      ${T(230, 140, 'えどじだいの おわり', 'tx-s')}`,
  };
  F['chi-1873'] = {
    alt: 'めいじ5ねん 11がつ 9かの かいれきの ふこくで たいようれきに なり、めいじ5ねん 12がつ 3かが めいじ6ねん 1がつ 1にちに なった。じこくも きせつで かわらない ていじほうに なった',
    box: '0 0 320 200',
    svg: `
      ${box(30, 40, 100, 110, 'white', 6)}${box(30, 40, 100, 28, 'red', 6)}${T(80, 60, 'めいじ5ねん', 'tx-w')}${T(80, 110, '12/3', 'tx-b')}
      ${A('M140 95h30')}
      ${box(190, 40, 100, 110, 'white', 6)}${box(190, 40, 100, 28, 'green', 6)}${T(240, 60, 'めいじ6ねん', 'tx-w')}${T(240, 110, '1/1', 'tx-b')}
      ${T(160, 182, 'たいようれき・ていじほうに', 'tx')}`,
  };
  F['chi-wadokei-end'] = {
    alt: 'かいれきは こよみを おうべいと おなじに する ため。わどけいは 1873ねんに ていじほうに なってから だんだん きえて いった',
    box: '0 0 320 190',
    svg: `
      <rect class="brown" x="40" y="50" width="70" height="110" rx="6" opacity=".45"/><rect class="ln thin" x="40" y="50" width="70" height="110" rx="6" style="stroke-dasharray:4 3"/>
      ${T(75, 178, 'わどけい', 'tx-s')}
      ${A('M126 105h40')}
      <rect class="gray" x="190" y="40" width="90" height="120" rx="8"/><rect class="ln thin" x="190" y="40" width="90" height="120" rx="8"/>${face(235, 90, 32, 300, 0)}
      ${T(235, 178, 'せいようの とけい', 'tx-s')}`,
  };
  F['chi-135'] = {
    alt: '1886ねんの ちょくれいで、とうけい135ど、つまり グリニッジの じこくに 9じかんを たした ものを にほんの ひょうじゅんじに した。1888ねん 1がつ 1にちから',
    box: '0 0 320 234',
    svg: `
      <circle class="glass" cx="160" cy="100" r="80"/><circle class="ln" cx="160" cy="100" r="80"/>
      ${[-60, -30, 0, 30, 60].map(dx => L(`M${160 + dx} ${100 - Math.sqrt(6400 - dx * dx)}V${100 + Math.sqrt(6400 - dx * dx)}`, 'thin s-soft')).join('')}
      ${L('M100 47V196', 's-red')}${T(96, 204, 'グリニッジ', 'tx-s', 'end')}
      ${L('M220 47V196', 's-red')}${T(224, 204, 'とうけい135ど', 'tx-s', 'start')}
      <path class="arw" d="M106 40Q160 22 214 40"/>${T(160, 16, '＋9じかん', 'tx')}
      ${T(160, 226, '1888ねんから にほんの じこく', 'tx-s')}`,
  };
  F['chi-akashi'] = {
    alt: 'とうけい135どの せんは ひょうごけんの あかしを とおる。あかしの てんもんかがくかんには、しごせんの めじるしを かねた 54メートルの てんぼうとうが ある',
    box: '0 0 320 210',
    svg: `
      ${L('M10 190H310', '')}
      <rect class="white" x="130" y="50" width="60" height="140"/><rect class="ln thin" x="130" y="50" width="60" height="140"/>
      ${face(160, 80, 22, 300, 0)}
      ${L('M160 10V200', 's-red')}
      ${T(250, 70, 'とうけい 135ど', 'tx-s')}${T(250, 120, 'たかさ 54メートル', 'tx-s')}${T(70, 120, 'あかし', 'tx')}`,
  };
  F['chi-tokinokinenbi'] = {
    alt: '1920ねん、6がつ 10かを「ときの きねんび」と することが きまった。671ねん 6がつ 10かに ろうこくで ときを しらせた ことに ちなむ',
    box: '0 0 320 190',
    svg: `
      ${box(40, 30, 110, 130, 'white', 6)}${box(40, 30, 110, 30, 'red', 6)}${T(95, 52, '6がつ', 'tx-w')}<text class="tx-b" x="95" y="124" text-anchor="middle" style="font-size:52px">10</text>
      ${T(240, 70, 'ときの きねんび', 'tx')}${T(240, 100, '1920ねん から', 'tx-s')}${T(240, 130, '671ねんの ろうこく', 'tx-s')}`,
  };
  F['chi-people'] = timeline([
    { y: '660', t: 'なかのおおえのおうじ', t2: 'ろうこくを つくる' },
    { y: '671', t: 'てんじてんのう', t2: 'かねと たいこで しらせる', c: 'red' },
    { y: '1551', t: 'ザビエル', t2: 'きかいの とけいを おくる' },
    { y: 'えど', t: 'わどけいの しょくにん', t2: 'いっこくに あわせる' },
    { y: '1873', t: 'めいじせいふ', t2: 'たいようれきと ていじほう', c: 'red' },
    { y: '1888', t: 'めいじせいふ', t2: 'とうけい135どの じこく' },
    { y: '1920', t: 'せいかつかいぜんどうめいかい', t2: 'ときの きねんび' },
  ], 'にほんの とけいの れきし。660ねん ろうこく、671ねん かねと たいこ、1551ねん ザビエル、えどじだいの わどけい、1873ねん ていじほう、1888ねん ひょうじゅんじ、1920ねん ときの きねんび');
  F['chi-look'] = {
    alt: 'じだいげきの「あけむつ」「くれむつ」を いまの じこくに おきかえる。まちの とけいが ただしいか、いえの でんぱどけいと くらべて みる',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="50" y="40" width="20" height="150"/>${face(60, 50, 34, 300, 60)}
      ${T(60, 110, 'まちの とけい', 'tx-s')}
      ${rclock(240, 100, 44)}${T(240, 170, 'でんぱどけい', 'tx-s')}
      ${T(150, 60, 'おなじ？', 'tx')}`,
  };

  // ---------- でんぱどけい ----------
  F['clock-radio'] = {
    alt: 'でんぱどけいは、やまの そうしんじょから とどく でんぱで じこくを なおして いる',
    box: '0 0 320 200',
    svg: `${L('M10 180H310', '')}<path class="green" d="M10 180L80 110L150 180Z" opacity=".6"/>${tower(80, 60, 50)}${wave(100, 70, 4)}${rclock(240, 110, 50)}`,
  };
  F['cr-atomic'] = {
    alt: 'じょうほうつうしんけんきゅうきこうは、さいだい 4だいの すいそメーザ、やく 18だいの セシウムげんしどけい、1だいの ストロンチウムこうこうしどけいで にほんひょうじゅんじを きめて いる',
    box: '0 0 320 200',
    svg: `
      ${Array.from({ length: 18 }, (_, i) => atomic(24 + (i % 9) * 34, 60 + Math.floor(i / 9) * 76, 0.62)).join('')}
      ${T(160, 176, 'セシウムげんしどけい やく 18だい', 'tx')}
      ${T(160, 196, '＋ すいそメーザ 4だい・こうこうしどけい 1だい', 'tx-s')}`,
  };
  F['cr-utc9'] = {
    alt: 'げんしどけいの じこくを 1じかんに 1かい へいきんして きょうていせかいじを つくる。にほんひょうじゅんじは それを 9じかん すすめた じこく',
    box: '0 0 320 180',
    svg: `
      ${[0, 1, 2].map(i => atomic(30 + i * 22, 70, 0.5)).join('')}
      ${A('M104 70h22')}
      ${box(132, 50, 70, 40, 'white', 8)}${T(167, 76, 'へいきん', 'tx-s')}
      ${A('M206 70h20')}
      ${tag(270, 70, 'せかいの じこく', 'white', 90)}
      ${A('M270 90v26')}
      ${tag(270, 140, '＋9じかん', 'red', 90)}
      ${T(120, 150, 'にほんひょうじゅんじ', 'tx')}`,
  };
  F['cr-second'] = {
    alt: '1びょうの ながさは 1967ねんから、セシウム133の げんしが だす でんじは 9,192,631,770かいぶんの じかん。それより まえは ちきゅうの じてんや こうてんで きめた',
    box: '0 0 320 190',
    svg: `
      <circle class="glass" cx="70" cy="80" r="44"/><circle class="ln" cx="70" cy="80" r="44"/>${L('M30 80q20-30 40 0t40 0', 's-soft')}
      ${T(70, 150, 'まえ：ちきゅうの まわりかた', 'tx-s')}
      ${A('M126 80h26')}
      ${atomic(200, 76, 0.9)}
      <path d="M232 70q4-10 8 0t8 0t8 0t8 0t8 0" style="fill:none;stroke:#c9634e;stroke-width:1.6"/>
      ${T(230, 140, '1967ねんから', 'tx-s')}${T(230, 160, '9,192,631,770かい', 'tx')}${T(230, 180, 'ふるえる じかん', 'tx-s')}`,
  };
  const japan = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="green" d="M60 10l14 10 6 20 -4 18 10 14 -4 16 -16 8 -14 14 -18 4 -14 12 -16 2 -6 -10 12 -10 8 -12 12 -8 10 -14 4 -18 0 -20 6 -14 Z" opacity=".7"/><path class="ln thin" d="M60 10l14 10 6 20 -4 18 10 14 -4 16 -16 8 -14 14 -18 4 -14 12 -16 2 -6 -10 12 -10 8 -12 12 -8 10 -14 4 -18 0 -20 6 -14 Z"/><path class="green" d="M-14 146l12 -6 8 8 -4 14 -12 4 -8 -8Z" opacity=".7"/><path class="ln thin" d="M-14 146l12 -6 8 8 -4 14 -12 4 -8 -8Z"/></g>`;
  F['cr-stations'] = {
    alt: 'ひょうじゅんでんぱは 2かしょから でる。ふくしまけんの おおたかどややまから 40キロヘルツ、さがけんと ふくおかけんの さかいの はがねやまから 60キロヘルツ',
    box: '0 0 320 220',
    svg: `
      ${japan(110, 20, 1.15)}
      <circle class="red" cx="186" cy="86" r="6"/><circle class="ln thin" cx="186" cy="86" r="6"/>
      <circle class="red" cx="96" cy="184" r="6"/><circle class="ln thin" cx="96" cy="184" r="6"/>
      ${T(264, 70, 'おおたかどややま', 'tx-s')}${T(264, 88, '40キロヘルツ', 'tx')}${L('M196 84h4', 'thin')}
      ${T(60, 150, 'はがねやま', 'tx-s')}${T(60, 168, '60キロヘルツ', 'tx')}`,
  };
  F['cr-two'] = {
    alt: 'ひょうじゅんでんぱ（ジェイジェイワイ）は、2かしょの そうしんじょから でて いる',
    box: '0 0 320 170',
    svg: `
      ${L('M10 150H310', '')}
      <path class="green" d="M20 150L80 100L140 150Z" opacity=".6"/>${tower(80, 50, 50)}${wave(100, 60, 3)}
      <path class="green" d="M180 150L240 100L300 150Z" opacity=".6"/>${tower(240, 50, 50)}${wave(260, 60, 3)}
      ${T(80, 168, 'ひがし 40キロヘルツ', 'tx-s')}${T(240, 168, 'にし 60キロヘルツ', 'tx-s')}`,
  };
  F['cr-range'] = {
    alt: 'でんりょくは どちらも 50キロワット。でんぱの とどく はんいは、おきどけいで およそ 1000キロメートル',
    box: '0 0 320 200',
    svg: `
      <circle cx="160" cy="110" r="80" style="fill:#6a98bd;opacity:.15"/><circle cx="160" cy="110" r="80" style="fill:none;stroke:#6a98bd;stroke-width:1.5;stroke-dasharray:5 4"/>
      ${tower(160, 80, 40)}
      ${L('M160 110H240', 'thin s-soft')}${T(205, 128, 'およそ 1000キロ', 'tx-s')}
      ${T(160, 20, '50キロワット', 'tx')}`,
  };
  F['cr-pulse'] = {
    alt: 'でんぱは 1びょうに 1かい つよく なったり よわく なったり する。つよい じかんの ながさで 0か 1か めじるしかを おくる',
    box: '0 0 320 180',
    svg: `
      ${L('M10 120H310', 'thin s-soft')}
      ${[[0, 0.8], [1, 0.5], [2, 0.2], [3, 0.5]].map(([i, w]) => `<path class="ln s-blue" d="M${20 + i * 72} 120V60H${20 + i * 72 + w * 72}V120H${20 + (i + 1) * 72}" style="stroke-width:2.5"/>${T(20 + i * 72 + 36, 150, ['0', '1', 'めじるし', '1'][i], 'tx')}`).join('')}
      ${T(160, 30, '1びょうごとに ひとつ', 'tx-s')}`,
  };
  F['cr-pulse-table'] = {
    alt: 'パルスの ながさが 0.8びょうなら 0、0.5びょうなら 1、0.2びょうなら めじるし（ポジションマーカー）',
    box: '0 0 320 190',
    svg: `
      ${[[0.8, '0', 40], [0.5, '1', 100], [0.2, 'めじるし', 160]].map(([w, s, y]) => `${box(20, y - 16, 200, 32, 'white', 4)}<rect class="blue" x="20" y="${y - 16}" width="${200 * w}" height="32" rx="4"/>${T(26, y + 5, w + 'びょう', 'tx-k', 'start')}${T(270, y + 5, s, 'tx')}`).join('')}
      ${L('M20 186h200', 'thin s-soft')}${T(120, 182, '1びょう', 'tx-s')}`,
  };
  F['cr-frame'] = {
    alt: '60びょう（60ビット）で ひとまとまり。まいふん 0びょうと、9・19・29・39・49・59びょうに めじるしが はいる',
    box: '0 0 320 160',
    svg: `
      ${Array.from({ length: 60 }, (_, i) => { const m = i === 0 || i % 10 === 9; return `<rect class="${m ? 'red' : 'pale'}" x="${10 + i * 5}" y="60" width="4" height="40"/>`; }).join('')}
      ${[0, 9, 19, 29, 39, 49, 59].map(i => T(12 + i * 5, 120, i, 'tx-s')).join('')}
      ${T(160, 40, '60びょうで ひとまとまり', 'tx')}${T(160, 150, 'あかい ところが めじるし', 'tx-s')}`,
  };
  F['cr-code'] = {
    alt: 'めじるしの あいだの 0と 1の くみあわせで じこくを おくる。うるうびょうの よこくも おくる',
    box: '0 0 320 170',
    svg: `
      ${'0110100010'.split('').map((b, i) => `${box(20 + i * 28, 50, 24, 34, b === '1' ? 'blue' : 'white', 4)}${T(32 + i * 28, 73, b, b === '1' ? 'tx-w' : 'tx')}`).join('')}
      ${A('M160 96v20')}
      ${tag(160, 140, 'じこく（なんじ なんぷん）', 'yellow', 200)}`,
  };
  F['cr-seven'] = {
    alt: 'でんぱおきどけいは、まいにち 7かい、ごぜん 2・3・6・10じと ごご 2・6・10じの 16ふんに じどうで じゅしんを はじめる',
    box: '0 0 320 160',
    svg: `
      ${L('M20 90H300', '')}
      ${Array.from({ length: 25 }, (_, i) => L(`M${20 + i * 280 / 24} 86v8`, 'thin')).join('')}
      ${[2, 3, 6, 10, 14, 18, 22].map(h => `<circle class="blue" cx="${20 + h * 280 / 24}" cy="70" r="7"/>`).join('')}
      ${[0, 6, 12, 18, 24].map(h => T(20 + h * 280 / 24, 112, h + 'じ', 'tx-s')).join('')}
      <rect class="purple" x="20" y="124" width="${6 * 280 / 24}" height="8" opacity=".5"/><rect class="purple" x="${20 + 18 * 280 / 24}" y="124" width="${6 * 280 / 24}" height="8" opacity=".5"/>
      ${T(160, 40, '1にち 7かい', 'tx')}`,
  };
  F['cr-night'] = {
    alt: 'なつ いがいは、そらに はねかえって とどく でんぱが つよく なるので、でんぱどけいは よるに じゅしんしやすい',
    box: '0 0 320 200',
    svg: `
      <rect class="coal" x="10" y="10" width="300" height="180" rx="10"/>
      <path d="M10 50q150-40 300 0" style="fill:none;stroke:#8f83bf;stroke-width:6;opacity:.7"/>
      ${tower(50, 120, 60)}
      <path d="M54 118L160 46L270 128" style="fill:none;stroke:#cde2e8;stroke-width:2;stroke-dasharray:6 4"/>
      <circle class="white" cx="270" cy="148" r="20"/><circle class="ln thin" cx="270" cy="148" r="20"/>
      <text class="tx-s" x="160" y="80" text-anchor="middle" style="fill:#f0e2b0">そらで はねかえる</text>
      <text class="tx-s" x="160" y="176" text-anchor="middle" style="fill:#f0e2b0">よるは とどきやすい</text>`,
  };
  F['cr-between'] = {
    alt: 'じゅしんしない あいだは、ふつうの クオーツどけいとして すいしょうの ふるえで ときを かぞえる',
    box: '0 0 320 180',
    svg: `
      ${rclock(80, 90, 50, false)}
      <g transform="translate(220 90)"><path class="glass" d="M-12 40V-20q0-12 12-12t12 12V40ZM-4 40V-14h8V40Z"/><path class="ln thin" d="M-16 40V-24q0-10 8-10M16 40V-24q0-10 -8-10"/></g>
      ${T(220, 160, 'すいしょう 32,768ヘルツ', 'tx-s')}${T(80, 160, 'ふだんは', 'tx-s')}`,
  };
  F['cr-concrete'] = {
    alt: 'てっきんの たてものの なかでは でんぱが おおきく よわまる。テレビ・エアコン・けいこうとう・パソコンなどは ざつおんの もとに なる',
    box: '0 0 320 200',
    svg: `
      <rect class="gray" x="120" y="40" width="160" height="150"/><rect class="ln thin" x="120" y="40" width="160" height="150"/>
      ${[0, 1, 2, 3].map(i => L(`M${140 + i * 40} 40V190`, 'thin s-soft')).join('')}
      ${wave(40, 90, 4)}<path class="arw" d="M80 100h30"/>
      ${rclock(200, 140, 26, false)}
      ${T(200, 30, 'てっきんで よわまる', 'tx-s')}
      ${box(240, 150, 30, 22, 'coal', 3)}${T(255, 186, 'テレビ', 'tx-s')}`,
  };
  F['cr-window'] = {
    alt: 'ビルの なかや ちか、こうあつせんや でんしゃの かせんの ちかく、のりものの なかは うけにくい。そうしんじょの ほうに むいた まどの そばに おく',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="20" y="30" width="200" height="140"/><rect class="ln thin" x="20" y="30" width="200" height="140"/>
      <rect class="glass" x="180" y="60" width="40" height="70"/><rect class="ln thin" x="180" y="60" width="40" height="70"/>
      ${rclock(160, 100, 22)}${ok(184, 70, 9)}
      ${rclock(60, 130, 22, false)}${ng(84, 100, 9)}
      ${wave(250, 96, 3)}${T(280, 160, 'そうしんじょの ほう', 'tx-s')}
      ${T(60, 22, 'へやの おく', 'tx-s')}${T(170, 22, 'まどの そば', 'tx-s')}`,
  };
  F['cr-leap'] = {
    alt: 'げんしどけいの じこくと ちきゅうの まわりかたの じこくの ずれを なおす ため、ときどき 1びょうを たして きた。2017ねん 1がつ 1にちが 27かいめ',
    box: '0 0 320 160',
    svg: `
      ${['23:59:58', '23:59:59', '23:59:60', '0:00:00'].map((s, i) => `${box(10 + i * 76, 50, 70, 40, i === 2 ? 'red' : 'coal', 6)}<text class="tx" x="${45 + i * 76}" y="76" text-anchor="middle" style="fill:${i === 2 ? '#fff' : '#e5b844'}">${s}</text>`).join('')}
      ${T(164, 116, 'うるうびょう', 'tx')}${T(160, 146, '2017ねん 1がつ 1にち（27かいめ）', 'tx-s')}`,
  };
  F['cr-leap-end'] = {
    alt: '2026ねん 10がつの こくさいどりょうこうそうかいで、2027ねん 5がつ 20かから、ちきゅうの まわりかたの じこくと せかいの じこくの さを さいだい 3600びょうまで ゆるす ことが きまった。うるうびょうは これから すうせいき しない',
    box: '0 0 320 180',
    svg: `
      ${box(30, 40, 110, 50, 'red', 8)}${T(85, 70, 'うるうびょう', 'tx-w')}${L('M40 50L130 80', 's-red')}
      ${A('M150 65h24')}
      ${box(184, 40, 110, 50, 'white', 8)}${T(239, 62, 'ずれを', 'tx-s')}${T(239, 80, '3600びょうまで', 'tx-s')}
      ${T(160, 126, '2027ねん 5がつ 20かから', 'tx')}
      ${T(160, 156, 'すうせいきは うるうびょう なし', 'tx-s')}`,
  };
  F['clock-cr-look'] = {
    alt: 'でんぱどけいの でんぱの しるしを みる。まどぎわと へやの おくで くらべる',
    box: '0 0 320 190',
    svg: `
      ${rclock(90, 90, 54)}
      <circle cx="${90 + 54 * 0.35}" cy="${90 - 54 * 0.45}" r="14" style="fill:none;stroke:#c9634e;stroke-width:2.5;stroke-dasharray:4 3"/>
      ${T(230, 70, 'でんぱの しるし', 'tx')}${T(230, 100, 'まどぎわ と へやの おく', 'tx-s')}${T(230, 120, 'ちがう？', 'tx-s')}
      ${T(160, 180, 'ぶんかいしない', 'tx-s')}`,
  };
})();
