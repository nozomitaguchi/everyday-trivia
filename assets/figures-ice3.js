// こおり (3): れきし（れいとうこが なかった ころの なつの こおり）と ことば（こおり・ひ・にすい）。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, eye, q, person } = window.AHA_CAR;
  const timeline = window.AHA_TIMELINE;
  const OR = '#e09d62';
  const BL = '#6a98bd';
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const arrow = (d, col = OR, w = 4) => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round" marker-end="url(#ah)"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const ice = (x, y, w = 30, h) => `<rect class="glass" x="${x}" y="${y}" width="${w}" height="${h || w}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h || w}" rx="3"/><path class="ln thin" style="stroke:#fff;stroke-width:2.5" d="M${x + 5} ${y + 6}v${(h || w) * 0.35}"/>`;
  const grass = (x, y, w) => Array.from({ length: Math.floor(w / 8) }, (_, i) => `<path class="ln thin" style="stroke:#b0835a" d="M${x + i * 8} ${y}q3-10 ${2 + (i % 3)}-16"/>`).join('');
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-50 0h100l-14 22h-72Z"/><path class="ln thin" d="M-50 0h100l-14 22h-72Z"/>${L('M-10 0v-70M20 0v-56', '')}<path class="white" d="M-8 -66q22 20 0 56ZM22 -52q18 16 0 44Z"/><path class="ln thin" d="M-8 -66q22 20 0 56ZM22 -52q18 16 0 44Z"/></g>`;
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(`M${x + (r + 4) * Math.cos(a)} ${y + (r + 4) * Math.sin(a)}L${x + (r + 10) * Math.cos(a)} ${y + (r + 10) * Math.sin(a)}`); }).join('')}`;
  const flake = (x, y, r = 8) => [0, 1, 2].map(i => { const a = i * Math.PI / 3; return L(`M${x - r * Math.cos(a)} ${y - r * Math.sin(a)}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`, 'thin s-blue'); }).join('');
  const kanji = (x, y, ch, size = 64, cls = 'tx') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px">${ch}</text>`;
  const card = (x, y, w, h, top, mid, bot, cls = 'pale') => `${box(x, y, w, h, cls, 8)}${T(x + w / 2, y + 24, top, 'tx-k')}${mid ? T(x + w / 2, y + h / 2 + 10, mid, 'tx-b') : ''}${bot ? T(x + w / 2, y + h - 12, bot, 'tx-s') : ''}`;

  // ================= れきし =================
  F['ice-history'] = timeline([
    { y: 'むかし', t: 'ふゆの こおりを ひむろに しまう', c: 'glass' },
    { y: '1806', t: 'テューダー、いけの こおりを', t2: 'ふねで あつい くにへ', c: 'blue' },
    { y: '1834', t: 'パーキンス、こおりを つくる', t2: 'きかいの とっきょ', c: 'gray' },
    { y: '1851', t: 'ゴーリー、こおりを つくる', t2: 'ほうほうの とっきょ', c: 'gray' },
    { y: '1870ごろ', t: 'なかがわ かへえ、ごりょうかくの', t2: 'はこだてごおり', c: 'glass' },
    { y: '1879', t: 'よこはまに きかいの', t2: 'こおりの かいしゃ', c: 'orange' },
    { y: '1897', t: 'きかいの こおりが', t2: 'てんねんの こおりを おいこす', c: 'orange' },
    { y: '1930', t: 'いえの でんき れいぞうこ', c: 'green' },
  ], 'こおりの れきし：むかしは ふゆの こおりを ひむろに しまった。1806ねん テューダーが ふねで こおりを はこぶ。1834ねん パーキンス、1851ねん ゴーリーが こおりを つくる きかいや ほうほうの とっきょ。1870ねんごろ なかがわかへえの はこだてごおり。1879ねん よこはまに きかいの こおりの かいしゃ。1897ねん きかいの こおりが てんねんの こおりを おいこす。1930ねん いえの でんき れいぞうこ');

  F['ice-hist-himuro'] = {
    alt: 'ひむろ：かややすすきを あつく しいて、その うえに ふゆの こおりを おき、なつまで しまって おいた',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M10 120h300v70H10Z" opacity=".35"/>${L('M10 120h300', '')}
      <path class="pale" d="M70 120q90-80 180 0Z"/><path class="ln thin" d="M70 120q90-80 180 0Z"/>${grass(80, 118, 160)}
      <path class="brown" d="M90 120h140v50H90Z" opacity=".6"/><path class="ln thin" d="M90 120h140v50H90Z"/>
      <path class="yellow" d="M96 160h128v8H96Z"/>${grass(98, 162, 124)}
      ${ice(110, 132, 26)}${ice(144, 128, 30)}${ice(182, 132, 26)}
      ${T(160, 26, 'ひむろ', 'tx')}${T(270, 150, 'つちの なか', 'tx-s')}${T(160, 190, 'すすきの うえに こおり', 'tx-s')}`,
  };

  F['ice-hist-himuro-build'] = {
    alt: 'つちの なかや やまかげは なつでも あたたまりにくく、かややすすきは ねつを つたえにくい。こおりに ねつが はいりにくい くふうで、クーラーボックスと おなじ かんがえかた',
    box: '0 0 320 200',
    svg: `
      ${sun(40, 40)}
      ${[0, 1, 2].map(i => arrow(`M${80 + i * 50} 50l10 30`, OR, 3)).join('')}
      <path class="pale" d="M60 100q100-30 200 0v20H60Z"/><path class="ln thin" d="M60 100q100-30 200 0v20H60Z"/>${grass(70, 102, 180)}
      <path class="brown" d="M60 120h200v60H60Z" opacity=".4"/><path class="ln thin" d="M60 120h200v60H60Z"/>
      ${ice(130, 136, 30)}${ice(166, 140, 26)}
      <path class="ln s-red" d="M100 82l20 14M120 82l-20 14" style="stroke-width:2.5"/>
      ${T(280, 112, 'かや', 'tx-s')}${T(282, 158, 'つち', 'tx-s')}
      ${T(200, 30, 'ねつを いれない くふう', 'tx')}`,
  };

  F['ice-hist-court'] = {
    alt: 'きゅうちゅうでは まいとし 12がつごろ こおりを ひむろに しまい、4がつから 9がつまで つかった。なつの こおりは みぶんの たかい ひとだけの もの',
    box: '0 0 320 190',
    svg: `
      ${Array.from({ length: 12 }, (_, i) => { const x = 22 + i * 24.6; const use = i >= 3 && i <= 8; const put = i === 11; return `<rect class="${use ? 'glass' : put ? 'blue' : 'white'}" x="${x - 10}" y="70" width="20" height="40" rx="3"/><rect class="ln thin" x="${x - 10}" y="70" width="20" height="40" rx="3"/>${T(x, 130, String(i + 1), 'tx-s')}`; }).join('')}
      ${T(305, 60, 'しまう', 'tx-s', 'end')}${T(140, 60, 'つかう（4〜9がつ）', 'tx-s')}
      ${T(160, 26, 'きゅうちゅうの こおり', 'tx')}
      ${T(160, 164, 'なつの こおりは みぶんの たかい ひとだけ', 'tx-s')}`,
  };

  F['ice-hist-tudor'] = {
    alt: '1806ねん、テューダーは ボストンから カリブかいの マルティニークとうへ こおりを はこんだが、こおりを しまう ばしょが なく、すぐに とけて しまった',
    box: '0 0 320 200',
    svg: `
      ${ship(90, 120, 0.9)}${ice(64, 106, 16)}${ice(84, 106, 16)}
      ${arrow('M150 140h50', BL, 3)}
      ${sun(270, 44)}
      <path class="blue" d="M200 150q30-8 60 0q30 8 50 0" opacity=".5"/>
      <ellipse class="blue" cx="256" cy="134" rx="30" ry="6" opacity=".6"/>
      ${T(256, 112, 'とけた', 'tx')}
      ${T(90, 170, 'ボストン', 'tx-s')}${T(256, 170, 'マルティニークとう', 'tx-s')}
      ${T(160, 194, 'しまう ばしょが なかった', 'tx-s')}`,
  };

  F['ice-hist-harvest'] = {
    alt: 'ふゆの いけの こおりを、うまに ひかせる きりきで きりだし、おがくずに つめて ふねで せかいへ おくった',
    box: '0 0 320 200',
    svg: `
      <rect class="glass" x="10" y="110" width="300" height="30" opacity=".7"/><rect class="ln thin" x="10" y="110" width="300" height="30"/>
      ${[50, 90, 130, 170].map(x => L(`M${x} 110v30`, 'thin s-soft dash')).join('')}
      <g transform="translate(232 104)"><ellipse class="brown" cx="0" cy="-20" rx="30" ry="14"/><path class="brown" d="M22 -28l14-22h12l4 8-10 4-8 18Z"/><path class="ln thin" d="M22 -28l14-22h12l4 8-10 4-8 18Z"/><ellipse class="ln thin" cx="0" cy="-20" rx="30" ry="14"/><path class="ln" d="M-20 -10v16M-10 -8v14M12 -8v14M22 -12v18M-30 -22q-10 6-8 18"/></g>
      ${L('M202 86l-64 20', '')}
      <path class="pale" d="M30 170h90v20H30Z"/>${ice(40, 158, 20)}${ice(66, 160, 18)}
      ${T(160, 30, 'いけの こおりを きりだす', 'tx')}
      ${T(240, 160, 'うまの きりき', 'tx-s')}${T(170, 184, 'おがくずに つめる', 'tx-s')}`,
  };

  F['ice-hist-boston'] = {
    alt: 'ボストンの こおりは、アフリカの みなみの はしの きぼうほうを まわって、はんとし いじょう かけて ふねで にっぽんに とどいた',
    box: '0 0 320 210',
    svg: `
      <path class="green" d="M40 30q20-10 30 20q-10 30-24 30q-14-20-6-50Z" opacity=".6"/>
      <path class="green" d="M140 60q30-10 40 20q-6 50-20 70q-20-20-24-50q0-30 4-40Z" opacity=".6"/>
      <path class="green" d="M270 50q20 0 24 30q-10 20-24 10q-10-20 0-40Z" opacity=".6"/>
      <path d="M60 60Q90 130 150 170Q190 190 230 120Q260 80 280 80" style="fill:none;stroke:${BL};stroke-width:3;stroke-dasharray:6 5" marker-end="url(#ah)"/>
      ${ice(44, 46, 16)}
      ${T(54, 100, 'ボストン', 'tx-s')}${T(160, 196, 'きぼうほう', 'tx-s')}${T(284, 112, 'にっぽん', 'tx-s')}
      ${T(200, 30, 'はんとし いじょう', 'tx')}`,
  };

  F['ice-hist-nakagawa'] = {
    alt: '1861ねん、なかがわ かへえは ふじさんの ふもとで こおりを とったが、100トン あった こおりは ふねで はこぶ あいだに とけ、よこはまでは 8トンに なった',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M10 150l60-90 60 90Z" opacity=".5"/><path class="white" d="M52 87l18-27 18 27-8 6-10-6-10 6Z"/><path class="ln thin" d="M10 150l60-90 60 90"/>
      ${Array.from({ length: 10 }, (_, i) => ice(40 + (i % 5) * 13, 154 + Math.floor(i / 5) * 13, 11)).join('')}
      ${arrow('M140 160h60', BL, 3)}
      ${ice(250, 162, 14)}
      ${T(70, 194, '100トン', 'tx')}${T(257, 194, '8トン', 'tx')}${T(170, 148, 'ふねで', 'tx-s')}
      ${T(230, 60, 'ほとんど とけた', 'tx-s')}`,
  };

  F['ice-hist-goryokaku'] = {
    alt: 'はこだての ごりょうかくの ほりは ほしの かたち。ふゆに はった かたく すきとおった こおりを きりだし「はこだてごおり」と して うった',
    box: '0 0 320 210',
    svg: `
      ${(() => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const r = i % 2 ? 46 : 86; d += `${i ? 'L' : 'M'}${(160 + r * Math.cos(a)).toFixed(1)} ${(112 + r * Math.sin(a)).toFixed(1)}`; } let d2 = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const r = i % 2 ? 34 : 66; d2 += `${i ? 'L' : 'M'}${(160 + r * Math.cos(a)).toFixed(1)} ${(112 + r * Math.sin(a)).toFixed(1)}`; } return `<path class="glass" d="${d}Z"/><path class="green" d="${d2}Z" opacity=".55"/><path class="ln thin" d="${d}Z"/><path class="ln thin" d="${d2}Z"/>`; })()}
      ${T(160, 18, 'ごりょうかくの ほり', 'tx-s')}
      ${A('M258 60l-30 20')}${T(268, 52, 'こおった ほり', 'tx-s')}
      ${T(160, 206, 'はこだてごおり', 'tx')}`,
  };

  F['ice-hist-ryumon'] = {
    alt: '1881ねん、はこだての こおりは はくらんかいで しょうを うけ、メダルに りゅうの もんが あったので「りゅうもんごおり」と よばれた',
    box: '0 0 320 190',
    svg: `
      <circle class="yellow" cx="110" cy="96" r="56"/><circle class="ln" cx="110" cy="96" r="56"/><circle class="ln thin" cx="110" cy="96" r="46"/>
      <path class="ln" d="M80 120q-10-30 20-34q30-4 20-30q20 6 14 24q-6 22-30 20q-20 0-24 20Z" style="stroke-width:2.5"/><circle class="coal" cx="132" cy="64" r="2"/>
      ${T(110, 172, 'りゅうの もん', 'tx-s')}
      ${ice(208, 70, 50)}
      ${T(234, 150, 'りゅうもんごおり', 'tx')}${T(234, 168, '（1881ねん）', 'tx-s')}`,
  };

  F['ice-hist-perkins'] = {
    alt: 'パーキンスの きかいは、きたいを おしちぢめて えきたいに もどし、また じょうはつさせて ひやす ことを くりかえす。1835ねんに みずを つづけて こおりに できた',
    box: '0 0 320 210',
    svg: `
      <path d="M70 60h180v100H70Z" style="fill:none;stroke:#8f83bf;stroke-width:4"/>
      ${box(40, 44, 70, 34, 'glass', 6)}${T(75, 66, 'ひやす', 'tx-k')}
      ${box(210, 44, 80, 34, 'orange', 6)}${T(250, 66, 'ちぢめる', 'tx-k')}
      ${box(210, 142, 80, 34, 'pale', 6)}${T(250, 164, 'ねつを だす', 'tx-k')}
      ${box(30, 142, 90, 34, 'white', 6)}${T(75, 164, 'えきたいに', 'tx-k')}
      ${arrow('M120 60h80', '#8f83bf', 3)}${arrow('M250 86v48', '#8f83bf', 3)}${arrow('M200 160h-72', '#8f83bf', 3)}${arrow('M75 136v-50', '#8f83bf', 3)}
      ${ice(146, 92, 30)}${T(160, 140, 'みずが こおりに', 'tx-s')}
      ${T(160, 200, 'まわしつづけて ひやす（1835ねん）', 'tx-s')}`,
  };

  F['ice-hist-gorrie'] = {
    alt: '1851ねん5がつ6にち、アメリカの ジョン・ゴーリーが「じんこうてきに こおりを つくる ほうほうの かいりょう」で とっきょを とった（だい8080ごう）',
    box: '0 0 320 190',
    svg: `
      ${box(70, 24, 180, 140, 'white', 4)}
      ${[50, 66, 82].map(y => L(`M90 ${y}h140`, 'thin s-soft')).join('')}
      ${ice(140, 96, 40)}
      <circle class="red" cx="220" cy="140" r="16" opacity=".7"/>
      ${T(160, 182, '1851ねん とっきょ 8080ごう', 'tx-s')}
      ${T(160, 18, 'こおりを つくる ほうほう', 'tx-s')}`,
  };

  F['ice-hist-linde'] = {
    alt: '1879ねん、ドイツの カール・リンデが 5にんの なかまと「リンデせいひょうきがいしゃ」を つくった',
    box: '0 0 320 190',
    svg: `
      <path class="gray" d="M60 160V80l40-24v24l40-24v24l40-24v104Z"/><path class="ln thin" d="M60 160V80l40-24v24l40-24v24l40-24v104Z"/>
      <rect class="gray" x="196" y="40" width="16" height="120"/><rect class="ln thin" x="196" y="40" width="16" height="120"/>
      ${ice(84, 110, 24)}${ice(116, 112, 22)}
      ${[0, 1, 2, 3, 4, 5].map(i => person(236 + (i % 3) * 26, 128 + Math.floor(i / 3) * 40, 0.42, i ? 'blue' : 'orange')).join('')}
      ${T(160, 182, 'せいひょうきの かいしゃ（1879ねん）', 'tx-s')}${T(262, 30, '6にん', 'tx-s')}`,
  };

  F['ice-hist-yokohama'] = {
    alt: '1879ねん、よこはまの やまてに、にっぽんで さいしょの きかいで こおりを つくる かいしゃが できた',
    box: '0 0 320 190',
    svg: `
      <path class="green" d="M10 140q80-60 160-40t140 10v40H10Z" opacity=".4"/>
      <path class="white" d="M120 96h80v44h-80Z"/><path class="ln thin" d="M120 96h80v44h-80Z"/><path class="red" d="M114 98l46-26 46 26Z"/><path class="ln thin" d="M114 98l46-26 46 26Z"/>
      <rect class="gray" x="186" y="60" width="10" height="30"/>${ice(146, 112, 22)}
      ${T(160, 164, 'よこはま・やまて', 'tx-s')}${T(160, 30, 'にっぽん さいしょの きかいの こおり', 'tx-s')}`,
  };

  F['ice-hist-tokyo'] = {
    alt: '1883ねん、にっぽんじんの おかねで つくった さいしょの せいひょうがいしゃ「とうきょうせいひょう」が きょうばしに でき、1884ねんから うりはじめた',
    box: '0 0 320 190',
    svg: `
      ${box(70, 60, 120, 90, 'pale', 4)}${[0, 1, 2].map(i => `<rect class="glass" x="${84 + i * 34}" y="76" width="24" height="24"/>`).join('')}
      <rect class="gray" x="160" y="24" width="14" height="36"/>
      ${ice(220, 110, 30)}${arrow('M196 126h18', BL, 3)}
      ${T(130, 172, 'きょうばし（1883ねん）', 'tx-s')}${T(236, 172, '1884ねんから', 'tx-s')}`,
  };

  F['ice-hist-prices'] = {
    alt: '1889ねんの こおり 1トンの ねだん。てんねんの こおりは ほっかいどう 17えん82せん、とちぎ 15えん50せん、かながわ 14えん40せん。きかいの こおりは 13えん33せんで いちばん やすい',
    box: '0 0 320 200',
    svg: `
      ${[['ほっかいどう', 1782, 'glass'], ['とちぎ', 1550, 'glass'], ['かながわ', 1440, 'glass'], ['きかい', 1333, 'orange']].map(([n, v, c], i) => { const y = 40 + i * 38; const w = v / 1782 * 170; return `${T(84, y + 20, n, 'tx-s', 'end')}<rect class="${c}" x="92" y="${y}" width="${w}" height="26" rx="4"/><rect class="ln thin" x="92" y="${y}" width="${w}" height="26" rx="4"/>${T(92 + w - 6, y + 18, `${Math.floor(v / 100)}えん${v % 100}せん`, 'tx-k', 'end')}`; }).join('')}
      ${T(160, 24, '1トンの ねだん（1889ねん）', 'tx')}${T(160, 196, 'きかいの こおりが いちばん やすい', 'tx-s')}`,
  };

  F['ice-hist-1897'] = {
    alt: '1897ねん、きかいで つくる こおりが、うれる りょうで てんねんの こおりを おいこした。ふゆを またずに いちねんじゅう まちの ちかくで つくれる',
    box: '0 0 320 190',
    svg: `
      ${L('M30 150h270', '')}
      <path d="M40 100Q170 90 300 88" style="fill:none;stroke:${BL};stroke-width:4"/>
      <path d="M40 144Q140 130 300 40" style="fill:none;stroke:${OR};stroke-width:4"/>
      <circle class="red" cx="214" cy="92" r="7"/>
      ${T(214, 172, '1897ねん', 'tx')}${L('M214 100v50', 'thin s-soft dash')}
      ${T(298, 44, 'きかいの こおり', 'tx-s', 'end')}${T(298, 112, 'てんねんの こおり', 'tx-s', 'end')}
      ${T(60, 30, 'うれる りょう', 'tx-s')}`,
  };

  F['ice-hist-fridge'] = {
    alt: '1930ねんの こくさん さいしょの いえの でんき れいぞうこは、ようりょう 125リットル、おもさ 157キロ、ねだん 720えん。こおりも つくれた',
    box: '0 0 320 210',
    svg: `
      ${box(70, 50, 90, 140, 'white', 8)}<rect class="gray" x="80" y="18" width="70" height="32" rx="14"/><rect class="ln thin" x="80" y="18" width="70" height="32" rx="14"/>
      <rect class="gray" x="146" y="90" width="6" height="30" rx="2"/>
      ${person(230, 190, 1.1)}
      ${T(115, 206, '1930ねん', 'tx-s')}
      ${T(250, 52, '125リットル', 'tx-s')}${T(250, 70, '157キロ', 'tx-s')}${T(250, 88, '720えん', 'tx-s')}`,
  };

  F['ice-hist-people'] = {
    alt: 'すこしずつ いまの かたちに した ひとたち：ひむろ、テューダー、パーキンス、ゴーリー、なかがわ かへえ、リンデと よこはまの かいしゃ、とうきょうせいひょう、とうしば',
    box: '0 0 320 220',
    svg: `
      ${[['ひむろ', 'しまう', 'glass'], ['テューダー', 'はこぶ', 'blue'], ['パーキンス', 'きかい', 'gray'], ['ゴーリー', 'きかい', 'gray'], ['なかがわ', 'はこだて', 'glass'], ['リンデ', 'かいしゃ', 'orange'], ['とうきょう', 'せいひょう', 'orange'], ['とうしば', 'れいぞうこ', 'green']].map(([a, b, c], i) => { const x = 44 + (i % 4) * 77, y = 40 + Math.floor(i / 4) * 92; return `<circle class="${c}" cx="${x}" cy="${y + 10}" r="24" opacity=".7"/><circle class="ln thin" cx="${x}" cy="${y + 10}" r="24"/>${T(x, y + 52, a, 'tx-s')}${T(x, y + 68, b, 'tx-s')}`; }).join('')}
      ${A('M80 50h8')}${A('M157 50h8')}${A('M234 50h8')}${A('M80 142h8')}${A('M157 142h8')}${A('M234 142h8')}`,
  };

  F['ice-hist-look'] = {
    alt: 'スーパーの こおりの ふくろに かいて ある「じゅんぴょう」の もじや、つくった せいひょうがいしゃの なまえを よむ',
    box: '0 0 320 200',
    svg: `
      <path class="glass" d="M80 50h120l10 130H70Z" opacity=".6"/><path class="ln thin" d="M80 50h120l10 130H70Z"/>
      ${ice(96, 110, 24)}${ice(128, 120, 26)}${ice(160, 108, 24)}
      ${box(96, 64, 88, 34, 'white', 4)}${T(140, 86, 'じゅんぴょう', 'tx-s')}
      ${eye(260, 80)}${A('M242 84l-50 0')}
      ${T(260, 120, 'どこで', 'tx-s')}${T(260, 136, 'つくった？', 'tx-s')}`,
  };

  // ================= ことば =================
  F['ice-words'] = {
    alt: '「こおる」と いう ことばから「こおり」と いう なまえが できた',
    box: '0 0 320 180',
    svg: `
      ${card(20, 40, 120, 90, 'うごきの ことば', 'こおる')}
      ${arrow('M150 85h30', '#8f83bf')}
      ${card(190, 40, 110, 90, 'ものの なまえ', 'こおり', '', 'glass')}
      ${T(160, 160, 'こおる → こおり', 'tx')}`,
  };

  F['ice-words-kohoru'] = {
    alt: 'どうしの「こおる（むかしは こほる）」が「こおります」の かたちの「こおり」に なり、ものの なまえに なった。720ねんの にほんしょきに「こほり」が でて くる',
    box: '0 0 320 190',
    svg: `
      ${card(14, 30, 90, 80, 'うごき', 'こほる')}
      ${arrow('M108 70h20', '#8f83bf', 3)}
      ${card(132, 30, 80, 80, 'ますの かたち', 'こほり', '', 'white')}
      ${arrow('M216 70h20', '#8f83bf', 3)}
      ${card(240, 30, 70, 80, 'なまえ', '', '', 'glass')}${ice(260, 64, 30)}
      ${T(160, 146, '720ねん にほんしょき「こほり」', 'tx-s')}
      ${T(160, 172, 'いまは「こおり」と かく', 'tx-s')}`,
  };

  F['ice-words-hi'] = {
    alt: 'ずっと むかしは こおりを「ひ」と よんだ。へいあんじだいの じしょ わみょうしょうは、よみを「ひ」と して、「こほり」とも いう と そえて いる',
    box: '0 0 320 190',
    svg: `
      ${ice(40, 50, 70)}${T(75, 150, 'こおり', 'tx-s')}
      ${arrow('M124 86h30', '#8f83bf', 3)}
      ${box(170, 30, 130, 120, 'pale', 6)}${kanji(235, 104, 'ひ', 66, 'tx-k')}
      ${T(235, 170, 'ずっと むかしの よびかた', 'tx-s')}`,
  };

  F['ice-words-manyo'] = {
    alt: 'まんようしゅうの うた「おく しもも ひに さえわたり ふる ゆきも こおりわたりぬ」。ものの なまえは「ひ」、うごきは「こおる」と つかいわけて いる',
    box: '0 0 320 200',
    svg: `
      ${box(20, 30, 280, 70, 'pale', 8)}
      ${T(160, 58, 'おく しもも ひに さえわたり', 'tx-k')}${T(160, 84, 'ふる ゆきも こおりわたりぬ', 'tx-k')}
      ${box(30, 120, 120, 50, 'glass', 8)}${T(90, 142, 'なまえ', 'tx-s')}${T(90, 162, 'ひ', 'tx-k')}
      ${box(170, 120, 120, 50, 'blue', 8)}${T(230, 142, 'うごき', 'tx-k')}${T(230, 162, 'こおる', 'tx-k')}
      ${T(160, 194, 'まんようしゅう', 'tx-s')}`,
  };

  F['ice-words-hi-table'] = {
    alt: '「ひ」が のこって いる ことば：ひむろ（こおりを しまう むろ）、ひさめ（もとは ひょうや あられ、いまは つめたい あめ）、たるひ（つらら）',
    box: '0 0 320 190',
    svg: `
      ${[['ひむろ', 'こおりを しまう むろ', 'brown'], ['ひさめ', 'もとは ひょう、いまは つめたい あめ', 'blue'], ['たるひ', 'つらら', 'glass']].map(([a, b, c], i) => { const y = 30 + i * 50; return `<rect class="${c}" x="10" y="${y}" width="300" height="40" rx="6" opacity=".45"/><rect class="ln thin" x="10" y="${y}" width="300" height="40" rx="6"/>${T(24, y + 26, a, 'tx', 'start')}${T(96, y + 25, b, 'tx-s', 'start')}`; }).join('')}
      ${T(160, 186, '「ひ」が のこる ことば', 'tx-s')}`,
  };

  F['ice-words-kanji'] = {
    alt: 'かんじの「氷」の もとの じは「冰」。こおりを あらわす「冫」と「水」を くみあわせて、みずが こおる ことを あらわした。「氷」は それを くずした かたち',
    box: '0 0 320 200',
    svg: `
      ${box(14, 40, 80, 90, 'glass', 8)}${kanji(54, 108, '冫', 60, 'tx-k')}
      ${T(110, 96, '＋', 'tx-b')}
      ${box(126, 40, 80, 90, 'blue', 8)}${kanji(166, 108, '水', 60, 'tx-k')}
      ${arrow('M212 86h18', '#8f83bf', 3)}
      ${box(236, 40, 70, 90, 'white', 8)}${kanji(271, 108, '冰', 56, 'tx-k')}
      ${T(54, 150, 'こおり', 'tx-s')}${T(166, 150, 'みず', 'tx-s')}${T(271, 150, 'もとの じ', 'tx-s')}
      ${T(160, 184, 'くずした かたちが いまの「氷」', 'tx-s')}`,
  };

  F['ice-words-nisui'] = {
    alt: '「冫（にすい）」は、みずが こおった ときに ひょうめんに できる、ひきつったような かたちを かいた もの',
    box: '0 0 320 190',
    svg: `
      <rect class="glass" x="20" y="60" width="140" height="80" rx="6"/><rect class="ln thin" x="20" y="60" width="140" height="80" rx="6"/>
      ${L('M40 80l30 20M60 116l34-14M100 76l18 30M120 120l26-10', '')}
      ${arrow('M170 100h30', '#8f83bf', 3)}
      ${box(214, 50, 90, 100, 'white', 8)}${kanji(259, 124, '冫', 72, 'tx-k')}
      ${T(90, 164, 'こおった ひょうめんの すじ', 'tx-s')}${T(259, 172, 'にすい', 'tx-s')}`,
  };

  F['ice-words-nisui-family'] = {
    alt: '「冷」「凍」「冬」「寒」にも、こおりを あらわす 2つの てん「冫」が はいって いる。みずを あらわす さんずいは 3つの てん',
    box: '0 0 320 210',
    svg: `
      ${[['冷', 'つめたい'], ['凍', 'こおる'], ['冬', 'ふゆ'], ['寒', 'さむい']].map(([k, r], i) => { const x = 42 + i * 78; return `${box(x - 32, 30, 64, 72, 'glass', 8)}${kanji(x, 86, k, 48, 'tx-k')}${T(x, 122, r, 'tx-s')}`; }).join('')}
      ${box(30, 140, 120, 56, 'glass', 8)}${T(90, 162, 'にすい', 'tx-k')}${T(90, 184, '2つの てん', 'tx-k')}
      ${box(170, 140, 120, 56, 'blue', 8)}${T(230, 162, 'さんずい', 'tx-k')}${T(230, 184, '3つの てん', 'tx-k')}`,
  };

  F['ice-words-hail'] = {
    alt: 'そらから ふる こおりの つぶは、ちょっけい 5ミリ いじょうが「ひょう」、5ミリ みまんが「あられ」',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M40 50q0-24 30-24q10-20 40-12q30-10 44 14q30 0 30 22Z" opacity=".55"/><path class="ln thin" d="M40 50q0-24 30-24q10-20 40-12q30-10 44 14q30 0 30 22Z"/>
      ${[[70, 90], [110, 110], [150, 84]].map(([x, y]) => `<circle class="white" cx="${x}" cy="${y}" r="5"/><circle class="ln thin" cx="${x}" cy="${y}" r="5"/>`).join('')}
      ${[[230, 92], [270, 120]].map(([x, y]) => `<circle class="glass" cx="${x}" cy="${y}" r="13"/><circle class="ln thin" cx="${x}" cy="${y}" r="13"/>`).join('')}
      ${T(110, 160, 'あられ', 'tx')}${T(110, 180, '5ミリ みまん', 'tx-s')}
      ${T(250, 160, 'ひょう', 'tx')}${T(250, 180, '5ミリ いじょう', 'tx-s')}
      ${T(250, 50, 'つみらんうんから', 'tx-s')}`,
  };

  F['ice-words-tsurara'] = {
    alt: 'へいあんじだいには、のきから たれさがる こおりは「たるひ」と よばれ、「つらら」は こおり そのものの ことも さした',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M10 40h150l-10 16H20Z"/><path class="ln thin" d="M10 40h150l-10 16H20Z"/>
      ${[30, 52, 74, 96, 118, 140].map((x, i) => `<path class="glass" d="M${x - 6} 56h12l-6 ${30 + (i % 3) * 18}Z"/><path class="ln thin" d="M${x - 6} 56h12l-6 ${30 + (i % 3) * 18}Z"/>`).join('')}
      ${T(85, 150, 'たるひ', 'tx')}${T(85, 170, '（たれさがる こおり）', 'tx-s')}
      <rect class="glass" x="200" y="70" width="90" height="40" rx="4"/><rect class="ln thin" x="200" y="70" width="90" height="40" rx="4"/>
      ${T(245, 150, 'つらら', 'tx')}${T(245, 170, '（こおりの ことも）', 'tx-s')}
      ${T(160, 194, 'へいあんじだい', 'tx-s')}`,
  };

  F['ice-words-english'] = {
    alt: 'えいごの アイスは、ふるい えいごの イースから。ドイツごの アイス、オランダごの エイスも なかま。その さきの ゆらいは わかって いない',
    box: '0 0 320 200',
    svg: `
      ${box(110, 20, 100, 40, 'pale', 8)}${T(160, 46, 'ゲルマンご', 'tx-k')}
      ${L('M160 60v20M60 80h200M60 80v16M160 80v16M260 80v16', '')}
      ${box(16, 96, 88, 54, 'glass', 8)}${T(60, 118, 'えいご', 'tx-s')}${T(60, 140, 'アイス', 'tx-k')}
      ${box(116, 96, 88, 54, 'glass', 8)}${T(160, 118, 'ドイツご', 'tx-s')}${T(160, 140, 'アイス', 'tx-k')}
      ${box(216, 96, 88, 54, 'glass', 8)}${T(260, 118, 'オランダご', 'tx-s')}${T(260, 140, 'エイス', 'tx-k')}
      ${q(240, 40)}${T(160, 186, 'その さきは わかって いない', 'tx-s')}`,
  };

  F['ice-words-look'] = {
    alt: 'スーパーの うりばの「冷凍食品」「冷蔵」の もじを みつけて、ひだりがわの 2つの てん（にすい）を さがす',
    box: '0 0 320 200',
    svg: `
      ${box(30, 30, 260, 70, 'blue', 8)}
      ${kanji(76, 80, '冷', 38, 'tx-k')}${kanji(128, 80, '凍', 38, 'tx-k')}${kanji(180, 80, '食', 38, 'tx-k')}${kanji(232, 80, '品', 38, 'tx-k')}
      <rect x="54" y="46" width="18" height="42" rx="8" style="fill:none;stroke:#c9634e;stroke-width:2.5"/><rect x="106" y="46" width="18" height="42" rx="8" style="fill:none;stroke:#c9634e;stroke-width:2.5"/>
      ${eye(100, 150)}${A('M100 134v-28')}
      ${T(200, 150, '2つの てんを さがす', 'tx-s')}`,
  };
})();
