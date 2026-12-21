// クマの絵（bbs- きほん、bac- どんぐり、bkb- すず、bty- テディベア、bkw- ことば）。部品は figures-kit2.js。
// 色の約束：ツキノワグマ＝くろ、ヒグマ＝ちゃいろ、むねの つきのわ＝しろ、どんぐり＝ちゃいろ、ひと＝kit2 の こども・おとな。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun, moon } = window.AHA_KIT2;
  const BLACK = '#3a3532', BROWN = '#7a5a3c', MUZZLE = '#c8a27a', TEDDY = '#d9a76a';
  // よこむきに たつ クマ（4ほんあし、みぎむき）。col: いろ、moon: むねの もよう
  const bear = (x, y, s = 1, col = BLACK, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <ellipse cx="0" cy="0" rx="46" ry="28" style="fill:${col}"/>
      <rect x="-36" y="10" width="16" height="30" rx="7" style="fill:${col}"/><rect x="-14" y="12" width="16" height="28" rx="7" style="fill:${col}"/>
      <rect x="14" y="12" width="16" height="28" rx="7" style="fill:${col}"/><rect x="30" y="10" width="14" height="30" rx="7" style="fill:${col}"/>
      ${o.hump ? `<ellipse cx="14" cy="-24" rx="18" ry="10" style="fill:${col}"/>` : ''}
      <circle cx="50" cy="-14" r="20" style="fill:${col}"/><circle cx="42" cy="-32" r="7" style="fill:${col}"/><circle cx="60" cy="-32" r="7" style="fill:${col}"/>
      <ellipse cx="66" cy="-8" rx="10" ry="7" style="fill:${MUZZLE}"/><circle cx="74" cy="-10" r="3" style="fill:#222"/><circle cx="54" cy="-18" r="2.5" style="fill:#fff"/>
      ${o.moon ? `<path d="M38 2q12 10 26 0q-12 4 -26 0z" style="fill:#ffffff;stroke:#ffffff;stroke-width:3"/>` : ''}</g>`;
  // まえむきに すわる クマ（テディベアにも）
  const sitBear = (x, y, s = 1, col = TEDDY, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="20" rx="30" ry="32" style="fill:${col}"/><ellipse cx="0" cy="26" rx="16" ry="18" style="fill:#f0d6ad"/>
      <ellipse cx="-30" cy="10" rx="10" ry="18" transform="rotate(${o.armsUp ? 40 : 20} -30 10)" style="fill:${col}"/><ellipse cx="30" cy="10" rx="10" ry="18" transform="rotate(${o.armsUp ? -40 : -20} 30 10)" style="fill:${col}"/>
      <ellipse cx="-18" cy="50" rx="12" ry="10" style="fill:${col}"/><ellipse cx="18" cy="50" rx="12" ry="10" style="fill:${col}"/>
      <circle cx="0" cy="-22" r="24" style="fill:${col}"/><circle cx="-20" cy="-40" r="9" style="fill:${col}"/><circle cx="20" cy="-40" r="9" style="fill:${col}"/>
      <ellipse cx="0" cy="-14" rx="10" ry="8" style="fill:#f0d6ad"/><circle cx="0" cy="-17" r="3" style="fill:#222"/><circle cx="-9" cy="-27" r="2.5" style="fill:#222"/><circle cx="9" cy="-27" r="2.5" style="fill:#222"/>
      ${o.button ? `<circle cx="22" cy="-40" r="3.5" style="fill:#c0c0c0;stroke:#888;stroke-width:1"/>` : ''}</g>`;
  const acorn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="7" ry="9" style="fill:#b0835a"/><path d="M-8 -2q8 -10 16 0z" style="fill:#7a5a3c"/><path d="M0 -7v-4" style="stroke:#7a5a3c;stroke-width:2"/></g>`;
  const tree = (x, y, s = 1, fruit = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="40" style="fill:${C.brown}"/><circle cx="0" cy="-14" r="30" style="fill:${C.green}"/>${Array.from({ length: fruit }, (_, i) => acorn(-18 + (i % 4) * 12, -24 + Math.floor(i / 4) * 14, 0.6)).join('')}</g>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const bell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 6q0 -16 10 -16t10 16z" style="fill:${C.yellow};stroke:#b08a2a;stroke-width:1.5"/><circle cx="0" cy="8" r="3" style="fill:#b08a2a"/><path d="M0 -10v-6" style="stroke:${C.gray};stroke-width:2"/></g>`;
  const ring = (x, y) => [0, 1, 2].map(i => `<path d="M${x + 14 + i * 7} ${y - 10}q6 10 0 20" style="fill:none;stroke:${C.yellow};stroke-width:2"/>`).join('');

  // ---------- きほん（bbs-） ----------
  F['bear-basics'] = {
    alt: 'くろい ツキノワグマと、ちゃいろの おおきな ヒグマ',
    svg: `${bear(90, 104, 0.8, BLACK, { moon: true })}${bear(220, 96, 1.05, BROWN, { hump: true })}
      ${T(90, 170, 'ツキノワグマ', 'tx-s')}${T(226, 170, 'ヒグマ', 'tx-s')}
      ${cap('にほんの 2しゅるいの クマ')}`,
  };
  F['bbs-map'] = {
    alt: 'ヒグマは ほっかいどう、ツキノワグマは ほんしゅうと しこくに すむ。きゅうしゅうでは 50ねんほど みつかって いない',
    svg: `<path d="M220 20q30 0 40 20q-10 20 -36 18q-14 -16 -4 -38z" style="fill:${BROWN};opacity:.8"/>${T(270, 30, 'ヒグマ', 'tx-s', 'start')}
      <path d="M210 70q10 10 -6 30q-30 30 -70 40q-30 4 -56 20l-8 -10q30 -24 60 -30q40 -10 64 -46z" style="fill:${BLACK};opacity:.75"/>${T(210, 130, 'ツキノワグマ', 'tx-s', 'start')}
      <path d="M120 156q20 0 30 6l-8 8q-16 -2 -26 -6z" style="fill:${BLACK};opacity:.75"/>
      <path d="M50 160q16 -6 26 4q-2 18 -20 20q-14 -8 -6 -24z" style="fill:#e3e6e6;stroke:${C.gray};stroke-dasharray:3 3"/>${T(40, 196, 'きゅうしゅう：いない', 'tx-s', 'start')}`,
  };
  F['bbs-size'] = {
    alt: 'ツキノワグマは たいちょう 110〜150センチ、たいじゅう 80〜120キロ。ヒグマは たいちょう 220〜230センチ、たいじゅう 150〜250キロ',
    svg: `${bear(80, 110, 0.7, BLACK, { moon: true })}${bear(220, 100, 1.1, BROWN, { hump: true })}
      ${T(84, 160, '110〜150cm', 'tx-s')}${T(84, 178, '80〜120kg', 'tx-s')}${T(232, 160, '220〜230cm', 'tx-s')}${T(232, 178, '150〜250kg', 'tx-s')}`,
  };
  F['bbs-moon'] = {
    alt: 'ツキノワグマの むねには、しろい みかづきの もようが ある',
    svg: `${sitBear(160, 88, 1.25, BLACK)}<path d="M140 96q20 14 40 0q-20 5 -40 0z" style="fill:#ffffff;stroke:#ffffff;stroke-width:4"/>${moon(260, 50, 16)}
      ${cap('むねに つきのわ')}`,
  };
  F['bbs-food'] = {
    alt: 'クマの たべものは しょくぶつが ちゅうしん。はるは くさや さんさい、なつは くさや むしや イチゴ、あきは どんぐりや ヤマブドウ',
    svg: `${T(60, 40, 'はる', 'tx-s')}<path d="M44 100q8 -40 16 0M58 100q6 -30 14 0M70 100q4 -36 12 0" style="fill:none;stroke:${C.green};stroke-width:4"/>
      ${T(160, 40, 'なつ', 'tx-s')}${[0, 1, 2].map(i => `<circle cx="${140 + i * 18}" cy="90" r="7" style="fill:${C.red}"/>`).join('')}${[0, 1].map(i => `<ellipse cx="${150 + i * 18}" cy="112" rx="5" ry="3" style="fill:#222"/>`).join('')}
      ${T(260, 40, 'あき', 'tx-s')}${[0, 1, 2].map(i => acorn(244 + i * 16, 90)).join('')}${[0, 1, 2, 3].map(i => `<circle cx="${250 + (i % 2) * 10}" cy="${108 + Math.floor(i / 2) * 9}" r="5" style="fill:${C.purple}"/>`).join('')}
      ${cap('しょくぶつが ちゅうしん')}`,
  };
  F['bbs-year'] = {
    alt: 'クマの 1ねん。あきに たくさん たべて ふとり、11がつ げじゅんから 12がつに とうみん、3〜5がつに でて くる',
    svg: `<circle cx="160" cy="96" r="70" style="fill:none;stroke:${C.gray};stroke-width:3"/>
      <path d="M160 26A70 70 0 0 1 226 72" style="fill:none;stroke:${C.green};stroke-width:10"/><path d="M226 72A70 70 0 0 1 200 154" style="fill:none;stroke:${C.yellow};stroke-width:10"/><path d="M200 154A70 70 0 0 1 104 140" style="fill:none;stroke:${C.orange};stroke-width:10"/><path d="M104 140A70 70 0 0 1 160 26" style="fill:none;stroke:#6a7d9a;stroke-width:10"/>
      ${T(258, 50, 'はる', 'tx-s')}${T(268, 130, 'なつ', 'tx-s')}${T(150, 192, 'あき：たべる', 'tx-s')}${T(50, 80, 'ふゆ：とうみん', 'tx-s')}${bear(160, 100, 0.45, BLACK)}`,
  };
  F['bbs-skill'] = {
    alt: 'クマは きのぼりと およぎが とくいで、じそく 40キロ いじょうで はしれる。においを かぐ ちからも つよい',
    svg: `${tree(60, 110, 1.2)}${bear(60, 80, 0.4, BLACK, { flip: true })}${T(60, 182, 'きのぼり', 'tx-s')}
      <path d="M120 130q20 -8 40 0t40 0" style="fill:none;stroke:${C.water};stroke-width:4"/>${bear(160, 118, 0.4, BROWN)}${T(160, 182, 'およぐ', 'tx-s')}
      ${bear(260, 120, 0.45, BLACK)}${[0, 1, 2].map(i => `<path d="M${226 - i * 10} ${110 + i * 8}h-14" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${T(260, 182, 'じそく40km', 'tx-s')}`,
  };
  F['bbs-life'] = {
    alt: 'こどもは ツキノワグマで 1ねんはん、ヒグマで 1〜2ねんはん、ははおやと くらし、のちに 1とうで くらす。やせいでは 15〜20さいほど いきる',
    svg: `${bear(110, 100, 0.8, BLACK)}${bear(200, 120, 0.4, BLACK)}${bear(250, 124, 0.35, BLACK)}
      ${T(160, 40, 'こどもは おかあさんと いっしょ', 'tx-s')}
      ${cap('やせいで 15〜20さいほど')}`,
  };
  F['bbs-look'] = {
    alt: 'どうぶつえんで、むねの もよう、つめ、あくびの ときの はを みる',
    svg: `${sitBear(110, 100, 1.3, BLACK, { armsUp: true })}<path d="M90 106q20 14 40 0q-20 5 -40 0z" style="fill:#fff;stroke:#fff;stroke-width:3"/>
      <circle cx="110" cy="104" r="30" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>${T(240, 70, 'むねの もよう', 'tx-s')}${T(240, 100, 'つめ', 'tx-s')}${T(240, 130, 'は', 'tx-s')}
      ${cap('どうぶつえんで みよう')}`,
  };

  // ---------- どんぐり（bac-） ----------
  F['bear-acorn'] = {
    alt: 'あきの クマの ごちそうは どんぐり。どんぐりが すくない としは、たべものを さがして まちの ちかくへ',
    svg: `${tree(60, 100, 1, 8)}${bear(150, 130, 0.6, BLACK)}${[0, 1, 2].map(i => acorn(110 + i * 12, 160, 0.8)).join('')}
      <rect x="230" y="80" width="60" height="70" style="fill:#e8e0d0;stroke:${C.gray};stroke-width:2"/><path d="M224 82l36 -26l36 26z" style="fill:${C.red}"/>${A('M196 130H224')}
      ${cap('どんぐりと クマ')}`,
  };
  F['bac-autumn'] = {
    alt: '10〜11がつ、クマは しょくよくが まし、よるも うごいて、どんぐりや ヤマブドウを たくさん たべる',
    svg: `${tree(70, 100, 1.1, 12)}${bear(190, 126, 0.7, BLACK)}${[0, 1, 2, 3].map(i => acorn(150 + i * 14, 168, 0.8)).join('')}${moon(270, 40, 14)}
      ${cap('あきは よるも たべる')}`,
  };
  F['bac-years'] = {
    alt: 'ブナの みの なりかたは としに よって ちがう。きょうとふでは 2009ねんから 2018ねんまで、ほぼ 1ねんおきに なみさくと きょうさく',
    svg: `${Array.from({ length: 10 }, (_, i) => { const good = i % 2 === 0; return `<rect x="${30 + i * 27}" y="${good ? 70 : 120}" width="20" height="${good ? 80 : 30}" rx="3" style="fill:${good ? C.green : C.orange}"/>${T(40 + i * 27, 168, String(9 + i).padStart(2, '0'), 'tx-s')}`; }).join('')}
      ${T(90, 50, 'なみさく', 'tx-s')}${T(220, 50, 'きょうさく', 'tx-s')}
      ${cap('2009〜2018ねん ブナ（きょうと）')}`,
  };
  F['bac-range'] = {
    alt: 'どんぐりが すくない としは、クマが うごきまわる はんいが ひろがり、ひとの すむ ところに でて くる ことが ふえる',
    svg: `<circle cx="100" cy="100" r="40" style="fill:none;stroke:${C.green};stroke-width:3"/><circle cx="130" cy="100" r="86" style="fill:none;stroke:${C.orange};stroke-width:3;stroke-dasharray:8 6"/>
      ${bear(100, 104, 0.4, BLACK)}<rect x="240" y="90" width="44" height="44" style="fill:#e8e0d0;stroke:${C.gray};stroke-width:2"/><path d="M236 92l26 -20l26 20z" style="fill:${C.red}"/>
      ${T(100, 160, 'ふつうの とし', 'tx-s')}${T(196, 30, 'すくない とし', 'tx-s')}`,
  };
  F['bac-2006'] = {
    alt: '2004ねんと 2006ねんの あきに たいりょう しゅつぼつ。2006ねんどは ぜんこくで 4340とうが つかまえられ、1923ねん いらい いちばん おおかった',
    svg: `${yearTag(70, 40, '2006')}${bar(80, 90, 210, 30, C.orange, '', '')}${T(185, 110, '4340とう', 'tx-s')}
      ${cap('1923ねん いらい いちばん おおい')}`,
  };
  F['bac-survey'] = {
    alt: 'なつに、けんの けんきゅうしょの ひとが、ブナや ナラの みの なりかたを みて、あきの しゅつぼつを よそうする',
    svg: `${tree(210, 110, 1.4, 10)}${adult(90, 66, 0.9)}<path d="M104 84l26 -14" style="stroke:#4a4a4a;stroke-width:5"/>
      ${T(90, 190, 'みて かぞえる', 'tx-s')}`,
  };
  F['bac-toyama'] = {
    alt: 'とやまけんは 2025ねん、ブナが きょうさく、ミズナラと コナラが ふさくで、へいやでも クマに けいかいするよう よびかけた',
    svg: `${yearTag(60, 36, '2025')}${chip(90, 100, 'ブナ', '#f3c9a8', 28)}${T(90, 150, 'きょうさく', 'tx-s')}${chip(170, 100, 'ミズナラ', '#f6e0b8', 32)}${T(170, 150, 'ふさく', 'tx-s')}${chip(250, 100, 'コナラ', '#f6e0b8', 28)}${T(250, 150, 'ふさく', 'tx-s')}
      ${cap('へいやでも ちゅうい')}`,
  };
  F['bac-berry'] = {
    alt: 'クマは ヤマブドウや マタタビの みも たべる。どんぐりの かわりに なる ことも あるが、よそうは まだ むずかしい',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${90 + (i % 3) * 12}" cy="${80 + Math.floor(i / 3) * 12}" r="7" style="fill:${C.purple}"/>`).join('')}${T(100, 130, 'ヤマブドウ', 'tx-s')}
      ${[0, 1, 2].map(i => `<ellipse cx="${210 + i * 18}" cy="86" rx="7" ry="11" style="fill:#b6c96a"/>`).join('')}${T(230, 130, 'マタタビ', 'tx-s')}${T(160, 100, '？', 'tx-b')}
      ${cap('よそうは むずかしい')}`,
  };
  F['bac-look'] = {
    alt: 'おなじ きの したで、きょねんと ことしの どんぐりの かずを くらべる。ひとの おおい こうえんで ひろう',
    svg: `${tree(80, 90, 1.1)}${[0, 1, 2, 3, 4, 5, 6].map(i => acorn(40 + i * 14, 150, 0.8)).join('')}
      <rect x="170" y="70" width="120" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(230, 96, 'きょねん：？', 'tx-s')}${T(230, 124, 'ことし：？', 'tx-s')}
      ${cap('かぞえて くらべよう')}`,
  };

  // ---------- すず（bkb-） ----------
  F['bear-bell'] = {
    alt: 'やまみちを あるく ひとの リュックに、チリンチリンと なる クマよけの すず',
    svg: `${adult(120, 58, 1)}<rect x="88" y="84" width="20" height="40" rx="6" style="fill:${C.orange}"/>${bell(96, 132, 1.2)}${ring(96, 132)}
      <path d="M10 186Q160 150 310 186" style="fill:none;stroke:${C.brown};stroke-width:3"/>${tree(260, 110, 0.9)}
      ${T(200, 60, 'チリン チリン', 'tx-s')}`,
  };
  F['bkb-ears'] = {
    alt: 'クマは ちいさな おとでも ききわけ、においを かぎわける ちからが とても つよい',
    svg: `${bear(130, 110, 1, BLACK)}${[0, 1, 2].map(i => `<path d="M${196 + i * 16} ${60 - i * 4}q10 16 0 32" style="fill:none;stroke:${C.yellow};stroke-width:3"/>`).join('')}
      ${[0, 1, 2].map(i => `<circle cx="${226 + i * 14}" cy="${108 + (i % 2) * 6}" r="3" style="fill:${C.purple}"/>`).join('')}
      ${cap('おとと においに びんかん')}`,
  };
  F['bkb-surprise'] = {
    alt: 'ひとと クマが おたがいに きづかないまま ちかづいて、ばったり であうのが いちばん あぶない',
    svg: `<path d="M150 30V170" style="stroke:${C.green};stroke-width:20;opacity:.5"/>${adult(90, 64, 0.9)}${bear(230, 130, 0.6, BLACK, { flip: true })}
      ${T(160, 24, 'みえない', 'tx-s')}
      ${cap('ばったり あうのが あぶない')}`,
  };
  F['bkb-bell'] = {
    alt: 'すずの おとで、ひとが いる ことを さきに しらせる',
    svg: `${adult(80, 64, 0.9)}${bell(70, 140, 1.1)}${ring(70, 140)}${[0, 1, 2].map(i => `<path d="M${130 + i * 24} ${80}q14 20 0 40" style="fill:none;stroke:${C.yellow};stroke-width:3"/>`).join('')}
      ${bear(250, 130, 0.55, BLACK)}${A('M240 96l30 -20')}
      ${cap('さきに しらせる')}`,
  };
  F['bkb-focus'] = {
    alt: 'さんさいや キノコを とる ときは むちゅうに なって、まわりの へんかに きづかない ことが ある',
    svg: `${adult(120, 70, 0.9)}<path d="M150 150q8 -16 16 0z" style="fill:#c9a66b"/><path d="M180 154q8 -20 18 0z" style="fill:#c9a66b"/>
      ${T(240, 60, 'まわりも みて', 'tx-s')}<circle cx="120" cy="70" r="60" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 6"/>
      ${cap('ときどき まわりを みる')}`,
  };
  F['bkb-time'] = {
    alt: 'あさ はやくと よるは とくに きを つけ、ひとりで うごかず なんにんかで あるく',
    svg: `${sun(60, 50, 14)}${moon(110, 50, 14)}${T(84, 92, 'あさと よる', 'tx-s')}
      ${kid(190, 70, 0.8)}${kid(230, 70, 0.8, { shirt: C.green, hair: 'pony' })}${adult(275, 60, 0.8)}
      ${cap('みんなで あるく')}`,
  };
  F['bkb-meet'] = {
    alt: 'もし であったら、おおごえを ださず、はしって にげずに、クマから めを はなさず ゆっくり さがる',
    svg: `${adult(90, 60, 0.9)}${A('M60 150H30')}${T(70, 186, 'ゆっくり さがる', 'tx-s')}${bear(240, 130, 0.6, BLACK, { flip: true })}
      <path d="M110 70L210 112" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>${T(170, 60, 'めを はなさない', 'tx-s')}`,
  };
  F['bkb-trash'] = {
    alt: 'ゴミを そとに おきっぱなしに しない。にわの カキや クリは はやめに とる',
    svg: `<rect x="50" y="90" width="60" height="70" rx="6" style="fill:${C.gray}"/><path d="M44 90h72" style="stroke:#666;stroke-width:6"/>${ok(80, 60, 12)}
      ${tree(220, 100, 1.1)}${[0, 1, 2, 3].map(i => `<circle cx="${200 + i * 12}" cy="${80 + (i % 2) * 10}" r="6" style="fill:${C.orange}"/>`).join('')}
      ${cap('クマを よばない')}`,
  };
  F['bkb-look'] = {
    alt: 'とざんぐちの かんばんで「クマ しゅつぼつ ちゅうい」が でて いないか みる',
    svg: `<rect x="80" y="40" width="160" height="90" rx="8" style="fill:${C.yellow}"/><rect x="152" y="130" width="16" height="50" style="fill:${C.brown}"/>
      ${bear(150, 90, 0.4, BLACK)}${T(196, 70, 'ちゅうい', 'tx')}
      ${cap('かんばんを みよう')}`,
  };

  // ---------- テディベア（bty-） ----------
  F['bear-teddy'] = {
    alt: 'クマの ぬいぐるみ「テディベア」。てと あしが うごく',
    svg: `${sitBear(160, 90, 1.2, TEDDY, { button: true })}
      ${cap('テディベア')}`,
  };
  F['bty-felt'] = {
    alt: '1893ねん、ドイツの シュタイフの こうじょうは フェルトの おもちゃを つくって いた',
    svg: `${yearTag(60, 36, '1893')}<path d="M100 140q-10 -50 30 -60q50 -10 60 30q10 30 -10 30z" style="fill:#b9b3c9"/><path d="M110 90q-30 10 -20 50" style="fill:none;stroke:#b9b3c9;stroke-width:12;stroke-linecap:round"/>
      ${T(240, 110, 'フェルト', 'tx-s')}
      ${cap('フェルトの おもちゃ')}`,
  };
  F['bty-hunt'] = {
    alt: '1902ねん、ルーズベルト だいとうりょうは、きに つながれた クマを うつのを ことわった',
    svg: `${yearTag(60, 36, '1902')}${adult(90, 66, 0.9)}${ng(120, 40, 10)}${tree(240, 100, 1)}${bear(210, 140, 0.45, BLACK)}<path d="M236 120L226 132" style="stroke:${C.brown};stroke-width:2"/>
      ${cap('うたなかった')}`,
  };
  F['bty-cartoon'] = {
    alt: '1902ねん 11がつ 16にち、まんがかの ベリーマンが この はなしを しんぶんの まんがに した',
    svg: `<rect x="60" y="30" width="200" height="140" style="fill:#f7f3e8;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2].map(i => `<path d="M76 ${150 - i * 10}H${150 - i * 20}" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      <rect x="160" y="50" width="86" height="90" style="fill:#ffffff;stroke:#4a4a4a;stroke-width:1.5"/>${sitBear(200, 100, 0.6, BLACK)}
      ${T(100, 60, 'しんぶん', 'tx-s')}`,
  };
  F['bty-michtom'] = {
    alt: 'ミクトム ふさいが クマの ぬいぐるみを つくり「テディの クマ」と なづけた',
    svg: `${adult(70, 60, 0.85)}${adult(120, 60, 0.85, { shirt: C.pink, hair: 'pony' })}${sitBear(230, 104, 1, TEDDY)}
      ${say(170, 20, 120, 34, 'Teddy\'s Bear')}`,
  };
  F['bty-55pb'] = {
    alt: '1902ねん、リヒャルト・シュタイフが、てと あしの うごく クマ「55PB」を つくった。たかさ 55センチ、P は ぬいぐるみの ぬの、B は うごく',
    svg: `${sitBear(110, 100, 1.2, TEDDY, { armsUp: true })}${[[76, 84], [144, 84], [92, 156], [128, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:none;stroke:#4a4a4a;stroke-width:2"/>`).join('')}
      ${T(240, 70, '55 cm', 'tx')}${T(240, 100, 'P ぬいぐるみの ぬの', 'tx-s')}${T(240, 124, 'B うごく', 'tx-s')}
      ${cap('てあしが うごく')}`,
  };
  F['bty-3000'] = {
    alt: '1903ねんの ライプツィヒの みほんいちで、アメリカの しょうにんが 3000たいを ちゅうもんした',
    svg: `${yearTag(60, 36, '1903')}${Array.from({ length: 12 }, (_, i) => sitBear(60 + (i % 6) * 40, 90 + Math.floor(i / 6) * 60, 0.35, TEDDY)).join('')}
      ${T(270, 40, '3000たい', 'tx')}`,
  };
  F['bty-button'] = {
    alt: '1904ねん、ゾウの しるしを おした ボタンを みみに つける めじるしが はじまった',
    svg: `${yearTag(60, 36, '1904')}${sitBear(160, 106, 1.4, TEDDY, { button: true })}<circle cx="191" cy="50" r="16" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>${T(250, 50, 'みみの ボタン', 'tx-s')}`,
  };
  F['bty-table'] = {
    alt: 'テディベアの れきし。1893ねん フェルトの おもちゃ、1902ねん ルーズベルトの はなしと 55PB、1903ねん 3000たい、1904ねん みみの ボタン',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[50, '1893', 'フェルト'], [130, '1902', 'まんがと 55PB'], [210, '1903', '3000たい'], [280, '1904', 'ボタン']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.purple, C.red, C.orange, C.green][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの テディベアに')}`,
  };
  F['bty-look'] = {
    alt: 'おうちの クマの ぬいぐるみの てあしが うごくか、タグや ボタンが あるか みる',
    svg: `${sitBear(120, 100, 1.2, '#c9a0d0', { armsUp: true })}<rect x="150" y="128" width="20" height="14" style="fill:#ffffff;stroke:${C.gray}"/>
      <circle cx="240" cy="100" r="26" style="fill:none;stroke:${C.gray};stroke-width:3"/><path d="M258 118l20 20" style="stroke:${C.gray};stroke-width:5"/>
      ${cap('てあしと タグを みよう')}`,
  };

  // ---------- ことば（bkw-） ----------
  F['bear-words'] = {
    alt: 'えいごで クマは bear。もとは「ちゃいろい もの」という いみらしい',
    svg: `${bear(110, 110, 0.9, BROWN)}${T(250, 90, 'bear', 'tx-b')}${T(250, 120, '「ちゃいろい もの」', 'tx-s')}`,
  };
  F['bkw-brown'] = {
    alt: 'bear は ふるい えいごの bera から、さらに「ちゃいろい もの」という いみの ことばへ さかのぼる',
    svg: `${T(60, 80, 'bear', 'tx')}${A('M90 76H120')}${T(150, 80, 'bera', 'tx')}${A('M180 76H210')}${chip(260, 76, 'ちゃいろ', '#c9a06a', 32)}
      ${cap('もとは「ちゃいろい もの」')}`,
  };
  F['bkw-taboo'] = {
    alt: 'かりを する ひとたちが、やせいの どうぶつの なまえを ちょくせつ よぶのを さけた という せつが ある',
    svg: `${adult(80, 60, 0.9)}${say(120, 40, 120, 40, '「ちゃいろいの」', 110, 80)}${bear(250, 140, 0.5, BROWN, { flip: true })}
      ${cap('なまえを よばない？')}`,
  };
  F['bkw-arctic'] = {
    alt: 'ほっきょくの arctic は ギリシャごの arktos「クマ」から。きたの そらの おおぐまざ',
    svg: `<rect x="0" y="0" width="320" height="200" rx="10" style="fill:#2f3d55"/>${[[60, 60], [90, 70], [116, 66], [140, 78], [150, 110], [186, 112], [190, 82]].map(([x, y]) => star(x, y, 6, '#f6e7a6')).join('')}
      <path d="M60 60L90 70L116 66L140 78L150 110L186 112L190 82L140 78" style="fill:none;stroke:#f6e7a6;stroke-width:1;opacity:.6"/>
      <text class="tx" x="250" y="90" text-anchor="middle" style="fill:#ffffff">arktos</text><text class="tx-s" x="250" y="116" text-anchor="middle" style="fill:#ffffff">クマ → きた</text>`,
  };
  F['bkw-moon'] = {
    alt: 'ツキノワグマは えいごで moon bear とも よぶ',
    svg: `${sitBear(110, 100, 1.3, BLACK)}<path d="M88 106q22 14 44 0q-22 5 -44 0z" style="fill:#fff;stroke:#fff;stroke-width:3"/>${moon(230, 60, 20)}${T(240, 130, 'moon bear', 'tx')}`,
  };
  F['bkw-teddy'] = {
    alt: 'テディは セオドア・ルーズベルトの あいしょう',
    svg: `${adult(90, 60, 0.9)}${T(90, 186, 'セオドア＝テディ', 'tx-s')}${sitBear(230, 104, 1.1, TEDDY)}`,
  };
  F['bkw-kanji'] = {
    alt: 'かんじの「熊」は、おんよみ ユウ、くんよみ くま',
    svg: `<text x="100" y="128" text-anchor="middle" style="font-size:88px;fill:#3a3532">熊</text>${T(230, 90, 'くま', 'tx')}${T(230, 124, 'ユウ', 'tx')}`,
  };
  F['bkw-look'] = {
    alt: 'よるの きたの そらで、ひしゃくの かたちの ほくとしちせいを さがす',
    svg: `<rect x="0" y="0" width="320" height="200" rx="10" style="fill:#2f3d55"/>${[[80, 60], [110, 70], [136, 66], [160, 78], [170, 110], [206, 112], [210, 82]].map(([x, y]) => star(x, y, 6, '#f6e7a6')).join('')}
      ${kid(270, 120, 0.7)}<text class="tx-s" x="160" y="186" text-anchor="middle" style="fill:#ffffff">ひしゃくの かたちを さがそう</text>`,
  };
})();
