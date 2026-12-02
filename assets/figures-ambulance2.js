// きゅうきゅうしゃ（2）: きほん。だれが はしらせ、なんにんで のり、なかに なにが あるか。1まいに ひとつの こと。
// ほかの きゅうきゅうしゃの えでも つかう どうぐを window.AHA_AMB2 に だす。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const AMB = window.AHA_AMB || {};
  const amb = AMB.amb || (() => '');
  const kid = AMB.kid || (() => '');
  const adult = AMB.adult || (() => '');
  const road = AMB.road || (() => '');
  const speed = AMB.speed || (() => '');
  const SKIN = '#f2d2b6';

  // ラベルの はこ
  const box = (x, y, w, h, s, cls = 'pale', tc = 'tx-k') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${s ? T(x + w / 2, y + h / 2 + 4, s, tc) : ''}`;
  // でんわ（スマホ）
  const phone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="coal" x="-14" y="-26" width="28" height="52" rx="5"/><rect class="glass" x="-10" y="-20" width="20" height="36" rx="2"/><circle class="gray" cx="0" cy="21" r="2.5"/></g>`;
  // びょういん（たてもの）。(x, y) は したの まんなか
  const hosp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="white" x="-40" y="-70" width="80" height="70"/><rect class="ln thin" x="-40" y="-70" width="80" height="70"/>
    ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect class="glass" x="${-32 + c * 24}" y="${-62 + r * 16}" width="16" height="10"/>`).join('')).join('')}
    <rect class="glass" x="-10" y="-18" width="20" height="18"/><rect class="ln thin" x="-10" y="-18" width="20" height="18"/>
    <rect class="green" x="-4" y="-86" width="8" height="18"/><rect class="green" x="-9" y="-81" width="18" height="8"/></g>`;
  // しょうぼうしょ（しゃこ つき）。(x, y) は したの まんなか
  const station = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="pale" d="M-70 0V-70h140V0Z"/><path class="ln thin" d="M-70 0V-70h140V0Z"/>
    <rect class="red" x="-70" y="-80" width="140" height="12"/><rect class="ln thin" x="-70" y="-80" width="140" height="12"/>
    <rect class="gray" x="-62" y="-52" width="58" height="52"/><rect class="gray" x="4" y="-52" width="58" height="52"/>
    <path class="ln thin" d="M-62 -52h58v52M4 -52h58v52"/></g>`;
  // しょうぼうしゃ（あかい ポンプしゃ）
  const fire = (x, y, s = 1, dir = 1) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
    <rect class="red" x="-66" y="-50" width="90" height="38" rx="3"/><rect class="ln thin" x="-66" y="-50" width="90" height="38" rx="3"/>
    <path class="red" d="M24 -12V-52h20l18 20v20Z"/><path class="ln thin" d="M24 -12V-52h20l18 20v20Z"/>
    <path class="glass" d="M44 -48h-14v14h28Z"/>
    <rect class="gray" x="-60" y="-58" width="76" height="6" rx="2"/>
    <rect class="red" x="30" y="-60" width="16" height="7" rx="3"/><rect class="ln thin" x="30" y="-60" width="16" height="7" rx="3"/>
    <circle class="coal" cx="-40" cy="-8" r="11"/><circle class="gray" cx="-40" cy="-8" r="4"/>
    <circle class="coal" cx="40" cy="-8" r="11"/><circle class="gray" cx="40" cy="-8" r="4"/></g>`;
  // ふつうの くるま
  const car = (x, y, s = 1, dir = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
    <path class="${cls}" d="M-40 -10v-16l10-2 12-14h30l14 14 14 4v14Z"/><path class="ln thin" d="M-40 -10v-16l10-2 12-14h30l14 14 14 4v14Z"/>
    <path class="glass" d="M-15 -28l9-10h12v10ZM10 -38h2l10 10H10Z"/>
    <circle class="coal" cx="-22" cy="-8" r="8"/><circle class="coal" cx="22" cy="-8" r="8"/></g>`;
  // ストレッチャー（ベッド）
  const bed = (x, y, w = 90, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="white" x="${-w / 2}" y="-20" width="${w}" height="10" rx="3"/><rect class="ln thin" x="${-w / 2}" y="-20" width="${w}" height="10" rx="3"/>
    <rect class="pale" x="${-w / 2 + 2}" y="-26" width="18" height="7" rx="3"/>
    <path class="ln thin" d="M${-w / 2 + 10} -10v8M${w / 2 - 10} -10v8"/>
    <circle class="coal" cx="${-w / 2 + 10}" cy="0" r="3"/><circle class="coal" cx="${w / 2 - 10}" cy="0" r="3"/></g>`;
  // ねて いる ひと
  const lying = (x, y, w = 70) => `<circle cx="${x - w / 2 + 8}" cy="${y - 6}" r="7" style="fill:${SKIN}"/><circle class="ln thin" cx="${x - w / 2 + 8}" cy="${y - 6}" r="7"/><rect class="yellow" x="${x - w / 2 + 16}" y="${y - 11}" width="${w - 18}" height="11" rx="4"/><rect class="ln thin" x="${x - w / 2 + 16}" y="${y - 11}" width="${w - 18}" height="11" rx="4"/>`;
  // とけい
  const clock = (x, y, r = 16) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><path class="ln" d="M${x} ${y}V${y - r * 0.65}M${x} ${y}h${r * 0.5}"/>`;
  window.AHA_AMB2 = { box, phone, hosp, station, fire, car, bed, lying, clock };

  // ---------- いちばん うえ ----------
  F['ambulance-basics'] = {
    alt: 'きゅうきゅうしゃは、けがや きゅうな びょうきの ひとを、びょういんへ いそいで はこぶ くるま',
    svg: `
      ${road(160)}
      ${amb(120, 168, 0.95)}${speed(56, 120)}
      ${hosp(260, 160, 0.9)}
      ${A('M196 120H222')}
      ${T(120, 40, 'けがや びょうきの ひとを', 'tx')}
      ${T(260, 186, 'びょういん', 'tx-s')}
      ${T(120, 196, 'きゅうきゅうしゃ', 'tx-s')}`,
  };

  F['amb-b-law'] = {
    alt: 'しょうぼうほうで きまった きゅうきゅうたいの しごとは、いそいで はこぶ ことと、いしゃに わたすまでの てあての ふたつ',
    svg: `
      ${box(20, 20, 130, 44, 'いそいで はこぶ', 'pale')}
      ${box(170, 20, 130, 44, 'てあてを する', 'pale')}
      ${amb(85, 150, 0.7)}
      <g transform="translate(235 110)">${bed(0, 30, 90)}${lying(0, 6, 70)}</g>
      ${adult(276, 140, 0.8, 'blue')}
      ${A('M150 90H180')}
      ${T(160, 186, 'いしゃに わたすまで', 'tx')}`,
  };

  F['amb-b-city'] = {
    alt: 'きゅうきゅうしゃは、しちょうそんの しょうぼうの くるま。ぜんこくで 1690の しちょうそんが きゅうきゅうを して いる',
    svg: `
      ${station(100, 170, 1)}
      ${amb(100, 170, 0.62)}
      ${T(100, 70, 'まちの しょうぼう', 'tx-k')}
      ${T(240, 80, '1690', 'tx-b')}
      ${T(240, 102, 'しちょうそん', 'tx')}
      ${T(240, 124, 'が して いる', 'tx-s')}
      ${T(160, 194, 'しちょうそんの しごと', 'tx-s')}`,
  };

  F['amb-b-free'] = {
    alt: 'しょうぼうの ひようは しちょうそんが もつ きまりなので、きゅうきゅうしゃを よんでも おかねは かからない',
    svg: `
      ${amb(100, 140, 0.9)}
      <circle class="yellow" cx="240" cy="90" r="34"/><circle class="ln thin" cx="240" cy="90" r="34"/>
      ${T(240, 96, 'おかね', 'tx-k')}
      <path d="M210 60l60 60" style="stroke:#c9634e;stroke-width:6;stroke-linecap:round"/>
      ${T(240, 150, 'かからない', 'tx-b')}
      ${T(160, 186, 'ひようは しちょうそんが もつ', 'tx-s')}`,
  };

  F['amb-b-sentei'] = {
    alt: 'いばらきけんでは、きゅうを ようしない ひとから、きゅうきゅうしゃでは なく びょういんが おかねを うけとる',
    svg: `
      ${amb(80, 130, 0.75)}
      ${T(80, 156, 'きゅうきゅうしゃ', 'tx-s')}${T(80, 178, 'おかね なし', 'tx')}
      ${hosp(240, 130, 0.85)}
      ${T(240, 156, 'びょういん', 'tx-s')}${T(240, 178, 'おかねを うけとる', 'tx')}
      ${T(240, 196, 'いそがない ひとから', 'tx-s')}
      ${A('M134 100H180')}`,
  };

  F['amb-b-step-call'] = {
    alt: '119ばんに でんわしたら、まず「きゅうきゅうです」、じゅうしょは しちょうそんの なまえから つたえる',
    svg: `
      ${adult(70, 170, 1.3, 'green')}${phone(98, 92, 0.7)}
      ${box(140, 30, 160, 44, '「きゅうきゅうです」', 'white', 'tx')}
      ${box(140, 92, 160, 44, 'じゅうしょは まちの なから', 'white', 'tx-k')}
      ${T(220, 172, '119ばん', 'tx-b')}`,
  };

  F['amb-b-step-order'] = {
    alt: '119ばんは しれいしつに つながり、いちばん ちかくて はやく つける きゅうきゅうたいに しゅつじょうの しれいが でる',
    svg: `
      ${box(110, 14, 100, 40, 'しれいしつ', 'yellow')}
      ${amb(50, 150, 0.45, 1, false)}${amb(160, 150, 0.45)}${amb(270, 150, 0.45, 1, false)}
      <path class="ln s-red" d="M160 56V100" style="stroke-width:3"/>
      <path class="ln thin s-soft dash" d="M140 56L60 100M180 56L260 100"/>
      ${T(50, 176, 'とおい', 'tx-s')}${T(270, 176, 'いそがしい', 'tx-s')}
      ${T(160, 176, 'いちばん ちかい', 'tx')}`,
  };

  F['amb-b-step-scene'] = {
    alt: 'げんばで きゅうきゅうたいは ぐあいを みて、ひつような てあてを する',
    svg: `
      ${bed(160, 160, 120)}${lying(160, 136, 96)}
      ${adult(80, 168, 1.1, 'blue')}${adult(240, 168, 1.1, 'blue')}
      <rect class="orange" x="96" y="120" width="26" height="18" rx="3"/><rect class="ln thin" x="96" y="120" width="26" height="18" rx="3"/>
      ${T(160, 50, 'ぐあいを みる', 'tx')}${T(160, 72, 'てあてを する', 'tx')}`,
  };

  F['amb-b-step-hospital'] = {
    alt: 'きゅうきゅうたいは あう びょういんを えらび、うけいれられると へんじを もらってから はこぶ',
    svg: `
      ${amb(70, 150, 0.7)}
      ${hosp(250, 150, 0.8)}
      <path class="ln thin s-purple" d="M110 70q60-40 110 0" style="stroke-width:2"/>
      ${T(165, 40, 'うけいれ できますか', 'tx-s')}
      <path class="ln thin s-green" d="M220 96q-50 30-100 0" style="stroke-width:2"/>
      ${T(170, 136, 'できます', 'tx')}
      ${T(160, 190, 'へんじを もらってから はしる', 'tx-s')}`,
  };

  F['amb-b-step-time'] = {
    alt: '119ばんから げんばまで へいきん やく 9.8ふん、びょういんに つくまで やく 44.6ふん（2024ねん）',
    svg: `
      <path class="ln" d="M30 110H300"/>
      <circle class="yellow" cx="30" cy="110" r="7"/><circle class="red" cx="94" cy="110" r="7"/><circle class="green" cx="300" cy="110" r="7"/>
      <path class="ln thin" d="M30 110m0 0" />
      ${T(30, 90, '119', 'tx')}${T(94, 90, 'げんば', 'tx')}${T(292, 90, 'びょういん', 'tx', 'end')}
      ${T(62, 140, 'やく 9.8ふん', 'tx-s')}
      <path class="ln thin s-soft" d="M30 124v8M94 124v8M30 128H94"/>
      <path class="ln thin s-soft" d="M30 156v8M300 156v8M30 160H300"/>
      ${T(165, 180, 'やく 44.6ふん', 'tx')}
      ${clock(170, 50, 18)}`,
  };

  F['amb-b-three'] = {
    alt: 'きゅうきゅうたいは、きゅうきゅうしゃ 1だいと たいいん 3にん いじょうで つくる きまり',
    svg: `
      ${amb(90, 150, 0.95)}
      ${T(90, 186, '1だい', 'tx')}
      ${adult(196, 160, 1, 'blue')}${adult(236, 160, 1, 'blue')}${adult(276, 160, 1, 'blue')}
      ${T(236, 186, '3にん いじょう', 'tx')}
      ${T(160, 34, 'きゅうきゅうたい', 'tx-b')}`,
  };

  F['amb-b-roles'] = {
    alt: 'とうきょうしょうぼうちょうの きゅうきゅうたいは たいちょう・きゅうきゅういん・きかんいんの 3にん。たいちょうか きゅうきゅういんの すくなくとも ひとりは きゅうきゅうきゅうめいし',
    svg: `
      ${adult(70, 150, 1.3, 'blue')}${adult(160, 150, 1.3, 'blue')}${adult(250, 150, 1.3, 'blue')}
      ${T(70, 176, 'たいちょう', 'tx-s')}${T(160, 176, 'きゅうきゅういん', 'tx-s')}${T(250, 176, 'きかんいん', 'tx-s')}
      <path class="ln s-yellow" d="M44 30H186" style="stroke-width:4"/>
      ${T(115, 22, 'ひとりは きゅうめいし', 'tx-s')}
      <circle class="yellow" cx="70" cy="110" r="6"/><circle class="yellow" cx="160" cy="110" r="6"/>
      ${T(160, 196, '3にん', 'tx')}`,
  };

  F['amb-b-elt'] = {
    alt: 'きゅうきゅうきゅうめいしは、いしゃの しじを うけて きゅうきゅうきゅうめい しょちを する、くにの しかくの ひと',
    svg: `
      ${adult(70, 170, 1.3, 'blue')}
      <rect class="yellow" x="52" y="126" width="36" height="16" rx="3"/>${T(70, 138, 'しかく', 'tx-k')}
      ${hosp(250, 170, 0.8)}${adult(250, 96, 0.6, 'white')}
      <path class="ln thin s-purple dash" d="M100 80Q170 30 230 70" style="stroke-width:2"/>
      ${T(170, 40, 'しじ', 'tx')}
      ${T(70, 194, 'きゅうめいし', 'tx-s')}${T(250, 194, 'いしゃ', 'tx-s')}`,
  };

  F['amb-b-elt-table'] = {
    alt: 'きゅうめいしが できる しょちは ふえて きた。2003ねん でんきショック、2004ねん きかんそうかん、2006ねん くすり、2014ねん てんてき',
    svg: `
      <path class="ln thin s-soft" d="M40 30V180"/>
      ${[['2003', 'でんきショック', 'yellow'], ['2004', 'いきの くだを いれる', 'orange'], ['2006', 'しんぞうの くすり', 'red'], ['2014', 'てんてき・ブドウとう', 'green']].map((r, i) => `
        <circle class="${r[2]}" cx="40" cy="${42 + i * 40}" r="8"/><circle class="ln thin" cx="40" cy="${42 + i * 40}" r="8"/>
        ${T(58, 47 + i * 40, r[0], 'tx', 'start')}${T(110, 47 + i * 40, r[1], 'tx', 'start')}`).join('')}
      ${T(300, 196, 'ふえて きた', 'tx-s', 'end')}`,
  };

  F['amb-b-elt-count'] = {
    alt: 'ぜんこくの きゅうきゅうたい 5485たいの うち 5472たいが、きゅうめいしを うんようして いる',
    svg: `
      ${Array.from({ length: 100 }, (_, i) => `<rect class="${i < 99 ? 'blue' : 'gray'}" x="${30 + (i % 20) * 13}" y="${30 + Math.floor(i / 20) * 18}" width="10" height="14" rx="2"/>`).join('')}
      ${T(160, 140, 'ほとんど ぜんぶ', 'tx-b')}
      ${T(160, 164, '5485たいの うち 5472たい', 'tx')}
      ${T(160, 186, 'きゅうめいしを うんよう', 'tx-s')}`,
  };

  F['amb-b-bed'] = {
    alt: 'きゅうきゅうしゃには、ながさ 1.9メートル、はば 0.5メートル いじょうの ベッドを 1だい いじょう つむ きまり',
    svg: `
      ${bed(160, 120, 220)}
      <path class="ln thin s-soft" d="M50 140v10M270 140v10M50 146H270"/>
      ${T(160, 168, '1.9メートル いじょう', 'tx')}
      ${T(160, 70, 'ベッド 1だい いじょう', 'tx')}
      ${T(160, 46, 'たんか 2だい いじょう', 'tx-s')}
      ${T(160, 192, 'はば 0.5メートル いじょう', 'tx-s')}`,
  };

  F['amb-b-gear'] = {
    alt: 'きゅうきゅうしゃに つむ どうぐ：さんそ、エーイーディー、しんでんけい、ゆびで はかる さんその きかい、わかれる たんか、もうふ',
    svg: `
      <rect class="green" x="30" y="40" width="26" height="80" rx="10"/><rect class="ln thin" x="30" y="40" width="26" height="80" rx="10"/>${T(43, 140, 'さんそ', 'tx-s')}
      <rect class="orange" x="80" y="60" width="56" height="44" rx="6"/><rect class="ln thin" x="80" y="60" width="56" height="44" rx="6"/><path class="ln thin" d="M98 82l6-8 4 14 6-10"/>${T(108, 140, 'エーイーディー', 'tx-s')}
      <rect class="white" x="160" y="50" width="70" height="50" rx="4"/><rect class="ln thin" x="160" y="50" width="70" height="50" rx="4"/><path class="ln thin s-green" d="M166 76h14l6-14 8 26 6-12h24"/>${T(195, 140, 'しんでんけい', 'tx-s')}
      <path class="pale" d="M256 70h40l-4 30h-32Z"/><path class="ln thin" d="M256 70h40l-4 30h-32Z"/>${T(276, 140, 'もうふ', 'tx-s')}
      <rect class="orange" x="60" y="160" width="96" height="10" rx="4"/><rect class="ln thin" x="60" y="160" width="96" height="10" rx="4"/>
      <rect class="orange" x="164" y="160" width="96" height="10" rx="4"/><rect class="ln thin" x="164" y="160" width="96" height="10" rx="4"/>
      ${A('M100 180H64')}${A('M220 180H256')}
      ${T(160, 198, 'ふたつに わかれる たんか', 'tx-s')}`,
  };

  F['amb-b-size'] = {
    alt: 'とうきょうしょうぼうちょうの きゅうきゅうしゃは ながさ 5.68メートル、たかさ 2.5メートル、のれる ひとは 7にん',
    svg: `
      ${amb(150, 150, 1.4)}
      <path class="ln thin s-soft" d="M62 168v8M236 168v8M62 172H236"/>
      ${T(150, 190, 'ながさ 5.68メートル', 'tx')}
      <path class="ln thin s-soft" d="M260 52h8M260 150h8M264 52V150"/>
      ${T(272, 106, 'たかさ', 'tx-s', 'start')}${T(272, 122, '2.5', 'tx-s', 'start')}
      ${T(150, 30, 'のれる ひとは 7にん', 'tx')}`,
  };

  F['amb-b-highspec'] = {
    alt: 'まえの きゅうきゅうしゃは はこぶ ことが おもな しごと。こうきかく きゅうきゅうしゃは てんじょうが たかく、なかで しょちが できる',
    svg: `
      <rect class="white" x="20" y="90" width="120" height="60" rx="4"/><rect class="ln thin" x="20" y="90" width="120" height="60" rx="4"/>
      ${bed(80, 146, 90)}${lying(80, 124, 70)}
      ${T(80, 76, 'まえ', 'tx')}${T(80, 176, 'はこぶ', 'tx-s')}
      <rect class="white" x="180" y="50" width="120" height="100" rx="4"/><rect class="ln thin" x="180" y="50" width="120" height="100" rx="4"/>
      ${bed(240, 146, 90)}${lying(240, 124, 70)}${adult(280, 140, 0.9, 'blue')}
      ${T(240, 36, 'こうきかく', 'tx')}${T(240, 176, 'なかで しょち', 'tx-s')}
      ${A('M150 120H170')}
      <path class="ln thin s-soft" d="M310 50v100M306 50h8M306 150h8"/>
      ${T(240, 196, 'てんじょうが たかい', 'tx-s')}`,
  };

  F['amb-b-himedic'] = {
    alt: '1992ねん、ワゴンしゃを もとに つくった こうきかく きゅうきゅうしゃが うりだされた',
    svg: `
      ${amb(160, 150, 1.2)}
      ${T(160, 40, '1992ねん', 'tx-b')}
      ${T(160, 66, 'ワゴンしゃを もとに', 'tx')}
      ${T(160, 186, 'くるまの かいしゃが つくった', 'tx-s')}`,
  };

  F['amb-b-count'] = {
    alt: '2024ねんの きゅうきゅうの しゅつどうは 771まん8380けん。やく 4.1びょうに 1かい',
    svg: `
      ${T(160, 50, '771まん けん', 'tx-b')}
      ${T(160, 72, '1ねんに でかけた かず', 'tx-s')}
      ${clock(90, 130, 30)}
      ${T(200, 124, '4.1びょうに', 'tx')}${T(200, 146, '1かい', 'tx-b')}
      ${T(160, 192, '2024ねん', 'tx-s')}`,
  };

  F['amb-b-mild'] = {
    alt: 'はこばれた ひとの うち、やく はんぶん（46.9パーセント）は にゅういん しなくて よい けいしょうと その ほか',
    svg: `
      <circle class="pale" cx="110" cy="100" r="64"/>
      <path class="blue" d="M110 100V36A64 64 0 1 1 97.5 162.8Z"/>
      <circle class="ln thin" cx="110" cy="100" r="64"/>
      ${T(250, 70, 'けいしょう', 'tx')}${T(250, 90, 'など 46.9%', 'tx')}
      <rect class="pale" x="200" y="56" width="10" height="10"/>
      ${T(250, 130, 'にゅういん', 'tx')}${T(250, 150, 'など', 'tx')}
      <rect class="blue" x="200" y="116" width="10" height="10"/>
      ${T(160, 194, 'はこばれた ひと', 'tx-s')}`,
  };

  F['amb-b-fleet'] = {
    alt: 'ぜんこくに きゅうきゅうたいは 5485たい、きゅうきゅうしゃは 6727だい。とうきょうしょうぼうちょうには 275だい',
    svg: `
      ${amb(80, 110, 0.7)}${amb(80, 180, 0.7)}
      ${T(200, 80, 'たい 5485', 'tx', 'start')}
      ${T(200, 104, 'くるま 6727', 'tx', 'start')}
      ${T(200, 150, 'とうきょう 275', 'tx', 'start')}
      ${T(160, 36, 'ぜんこく', 'tx-b')}`,
  };

  F['amb-b-rules-link'] = {
    alt: 'サイレンと あかい ランプは、どうろの きまりで きまって いる',
    svg: `
      ${road(150)}
      ${amb(160, 158, 1.1)}
      ${[0, 1, 2].map(i => `<path class="ln s-red" d="M${150 - 10 - i * 12} ${60 - i * 6}l-10 -10M${176 + 10 + i * 12} ${60 - i * 6}l10 -10"/>`).join('')}
      ${T(160, 30, 'ランプと サイレンは きまり', 'tx')}`,
  };

  F['amb-b-look'] = {
    alt: 'しょうぼうしょの しゃこの きゅうきゅうしゃの やねの たかさを、ふつうの くるまと くらべる',
    svg: `
      ${amb(110, 170, 1.15)}
      ${car(250, 170, 1.05, -1, 'blue')}
      <path class="ln thin s-red dash" d="M30 88H300"/>
      ${T(110, 40, 'どのくらい たかい？', 'tx')}
      ${A('M20 120V96')}
      ${T(160, 196, 'ほどうから みる', 'tx-s')}`,
  };
})();
