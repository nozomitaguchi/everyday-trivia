// たいよう の絵（tyo- きほん・しくみ・いろ、tyo-h- れきし、tyo-p- ピンホール、tyo-w- ことば）。部品は figures-kit2.js。
// 色の約束：たいよう＝きいろ〜だいだい、ちきゅう＝あおと みどり、きんせい＝うすちゃ、うちゅう＝こん、
// きけん（みては いけない）＝あかの ×、あんぜん＝みどりの ○。こどもは たいように せなかを むけて かく。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, flow } = window.AHA_KIT2;
  const NIGHT = '#2f3d55', SKY = '#e3eff4';
  const ball = (x, y, r, fill = C.yellow, edge = C.orange) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill};stroke:${edge};stroke-width:2"/>`;
  const earth = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.blue}"/><path d="M${x - r * 0.5} ${y - r * 0.4}q${r * 0.4} ${-r * 0.3} ${r * 0.7} 0q${-r * 0.1} ${r * 0.5} ${-r * 0.5} ${r * 0.6}z" style="fill:${C.green}"/>`;
  const space = (x = 0, y = 0, w = 320, h = 176) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${NIGHT}"/>`;
  const sky = (x = 0, y = 0, w = 320, h = 176) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${SKY}"/>`;
  const ground = (y = 160) => `<rect x="0" y="${y}" width="320" height="${176 - y}" style="fill:#a9cf9a"/>`;
  const stars = (pts) => pts.map(([x, y]) => star(x, y, 4, '#f0e2b0')).join('');
  // ぼうしの こどもが たいようを せなかに して たつ（よこむきの かわりに うしろすがた）
  const back = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="18" width="32" height="40" rx="12" style="fill:${C.shirt}"/><rect x="-14" y="54" width="11" height="24" rx="4" style="fill:${C.pants}"/><rect x="3" y="54" width="11" height="24" rx="4" style="fill:${C.pants}"/><path d="M-16 24L-24 48M16 24L24 48" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/><circle r="20" style="fill:${C.hair}"/></g>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0Q0 -24 30 0Q0 24 -30 0Z" style="fill:#ffffff;stroke:#5b4636;stroke-width:2"/><circle r="11" style="fill:#6a5040"/><circle r="5" class="coal"/></g>`;
  const glasses = (x, y, s = 1, col = '#4a4a4a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-10" width="28" height="20" rx="6" style="fill:${col}"/><rect x="6" y="-10" width="28" height="20" rx="6" style="fill:${col}"/><path d="M-6 -2H6" style="stroke:${col};stroke-width:3"/></g>`;
  const card = (x, y, w = 90, h = 60, label = '', fill = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${fill};stroke:${C.gray};stroke-width:1.5"/>${label ? T(x + w / 2, y + h / 2 + 5, label, 'tx-s') : ''}`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-10" width="16" height="60" style="fill:${C.brown}"/><circle cx="0" cy="-34" r="40" style="fill:${C.green}"/><circle cx="-30" cy="-16" r="24" style="fill:${C.green}"/><circle cx="30" cy="-16" r="24" style="fill:${C.green}"/></g>`;
  const scope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-8" width="60" height="16" rx="4" transform="rotate(-25)" style="fill:#6f7b80"/><path d="M0 6L-14 40M0 6L14 40M0 6V40" style="stroke:#6f7b80;stroke-width:3"/></g>`;
  const binoc = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-12" width="18" height="30" rx="5" style="fill:#6f7b80"/><rect x="4" y="-12" width="18" height="30" rx="5" style="fill:#6f7b80"/><rect x="-6" y="-4" width="12" height="10" style="fill:#6f7b80"/></g>`;
  const cal = (x, y, w = 120, h = 90, title = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="${x}" y="${y}" width="${w}" height="20" rx="6" style="fill:${C.red}"/>${title ? T(x + w / 2, y + 15, title, 'tx-w') : ''}`;
  const kanji = (x, y, ch, size = 64, col = '#4a4a4a') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${ch}</text>`;
  const venus = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#3a3a3a"/>`;

  // ---------- きほん ----------
  F['sun-basics'] = {
    alt: 'うちゅうに うかぶ おおきな たいようと、ちいさな ちきゅう',
    svg: `${space()}${ball(110, 88, 72)}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${80 + (i % 3) * 30}" cy="${66 + Math.floor(i / 3) * 40}" r="${4 + (i % 2) * 2}" style="fill:#f2c255"/>`).join('')}${earth(262, 96, 6)}${T(262, 124, 'ちきゅう', 'tx-w')}${stars([[220, 30], [290, 50], [240, 150], [300, 140]])}
      ${cap('じぶんで ひかる おおきな ガスの たま')}`,
  };
  F['tyo-star'] = {
    alt: 'たいようも、よぞらの ほしと おなじ じぶんで ひかる ほし。ちかいので おおきく あかるい',
    svg: `${space()}${ball(70, 88, 46)}${T(70, 156, 'たいよう（ちかい）', 'tx-w')}${stars([[190, 50], [230, 90], [270, 40], [210, 140], [290, 120]])}${T(240, 172 - 4, 'ほし（とおい）', 'tx-w')}${T(150, 92, '＝', 'tx-w')}
      ${cap('たいようも ほしの なかま')}`,
  };
  F['tyo-gas'] = {
    alt: 'たいようは すいそと ヘリウムの ガスの たま。じぶんの おもさで まとまって いる',
    svg: `${space()}${ball(160, 86, 70)}${[[-30, -20], [10, -36], [36, 0], [-10, 20], [24, 34], [-40, 26]].map(([dx, dy], i) => `<circle cx="${160 + dx}" cy="${86 + dy}" r="7" style="fill:${i % 2 ? '#ffffff' : '#f6e3a7'}"/>`).join('')}
      ${T(270, 60, 'すいそ', 'tx-w')}${T(270, 84, 'ヘリウム', 'tx-w')}${A('M120 86H146')}${A('M200 86H174')}
      ${cap('すいそと ヘリウムの ガスの たま')}`,
  };
  F['tyo-size'] = {
    alt: 'たいようの ちょっけいは やく 139まんキロメートル',
    svg: `${space()}${ball(160, 90, 74)}<path d="M86 90H234" style="stroke:#ffffff;stroke-width:2.5"/><path d="M86 82V98M234 82V98" style="stroke:#ffffff;stroke-width:2.5"/>${T(160, 80, 'やく 139まんキロ', 'tx')}
      ${earth(290, 150, 3)}${T(290, 166, 'ちきゅう', 'tx-w')}${cap('ちょっけいは やく 139まんキロメートル')}`,
  };
  F['tyo-earths'] = {
    alt: 'たいようの なかには ちきゅうが 130まんこ はいる。おもさは ちきゅう 33まんこ より おもい',
    svg: `${space()}${ball(80, 88, 64)}${Array.from({ length: 30 }, (_, i) => earth(44 + (i % 6) * 14, 62 + Math.floor(i / 6) * 13, 4)).join('')}
      ${T(160, 56, 'たいせき：', 'tx-w', 'start')}${T(160, 78, 'ちきゅう 130まんこ', 'tx-w', 'start')}${T(160, 114, 'おもさ：ちきゅう', 'tx-w', 'start')}${T(160, 136, '33まんこ いじょう', 'tx-w', 'start')}
      ${cap('ちきゅうが 130まんこ はいる')}`,
  };
  F['tyo-distance'] = {
    alt: 'たいようから ちきゅうまで やく 1おく5000まんキロメートル。ひかりで やく 8ぷん',
    svg: `${space()}${ball(40, 88, 32)}${earth(290, 88, 8)}<path d="M76 88H276" style="stroke:#f6e3a7;stroke-width:2;stroke-dasharray:6 5"/>${T(186, 72, 'やく 1おく5000まんキロ', 'tx-w')}${T(186, 116, 'ひかりで やく 8ぷん', 'tx-w')}
      ${cap('ひかりでも やく 8ぷん かかる')}`,
  };
  F['tyo-train'] = {
    alt: 'じそく 300キロの しんかんせんで はしりつづけたら、やく 57ねん かかる',
    svg: `${space()}${ball(36, 88, 28)}${earth(296, 88, 7)}<path d="M150 98H246Q262 98 266 110H150Z" style="fill:#ffffff"/><rect x="150" y="104" width="116" height="6" style="fill:${C.blue}"/>${[160, 180, 200, 220].map(x => `<rect x="${x}" y="100" width="12" height="4" style="fill:#7d878c"/>`).join('')}${A('M140 104H72')}
      ${T(200, 70, 'じそく 300キロで', 'tx-w')}${T(200, 142, 'やく 57ねん', 'tx-w')}
      ${cap('しんかんせんなら やく 57ねん')}`,
  };
  F['tyo-temp'] = {
    alt: 'たいようの おんど。ひょうめんは やく 5500ど、まわりの コロナは 200まんどまで、まんなかは やく 1500まんど',
    svg: `${space()}<circle cx="76" cy="90" r="66" style="fill:none;stroke:#f6e3a7;stroke-width:6;stroke-dasharray:3 6"/>${ball(76, 90, 50)}<circle cx="76" cy="90" r="16" style="fill:${C.red}"/>
      ${T(164, 30, 'コロナ', 'tx-w', 'start')}${T(164, 50, '200まんどまで', 'tx-w', 'start')}${T(164, 84, 'ひょうめん', 'tx-w', 'start')}${T(164, 104, 'やく 5500ど', 'tx-w', 'start')}${T(164, 138, 'まんなか', 'tx-w', 'start')}${T(164, 158, 'やく 1500まんど', 'tx-w', 'start')}
      ${cap('まんなかが いちばん あつい')}`,
  };
  F['tyo-age'] = {
    alt: 'たいようは 46おくねん まえに うまれ、あと やく 50おくねん。そのあと あかい おおきな ほし、さいごは ちいさな しろい ほし',
    svg: `<path d="M20 110H300" style="stroke:${C.gray};stroke-width:3"/>${ball(50, 110, 10)}${T(50, 140, 'うまれる', 'tx-s')}${T(54, 156, '46おくねん まえ', 'tx-s')}
      ${ball(140, 110, 12)}${T(140, 140, 'いま', 'tx')}${T(200, 80, 'あと やく 50おくねん', 'tx-s')}
      ${ball(250, 110, 26, '#e0866a', C.red)}${T(250, 156, 'あかく おおきく', 'tx-s')}<circle cx="300" cy="110" r="5" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(300, 92, 'しろく', 'tx-s')}
      ${cap('たいようの いっしょう')}`,
  };
  F['tyo-sunrise'] = {
    alt: 'たいようの うえの はしが ちへいせんに かかった ときが「ひので」',
    svg: `<rect x="0" y="0" width="320" height="110" rx="10" style="fill:#f8dcc4"/><rect x="0" y="110" width="320" height="66" style="fill:#7aa6bf"/>
      <path d="M130 110A30 30 0 0 1 190 110Z" style="fill:${C.yellow};opacity:0.25"/><path d="M130 110Q160 108 190 110" style="stroke:${C.orange};stroke-width:3"/>${A('M240 70L194 104')}${T(260, 60, 'うえの はし', 'tx')}
      ${T(160, 150, 'すいへいせん', 'tx-w')}${cap('うえの はしが みえた ときが ひので')}`,
  };
  F['tyo-dont'] = {
    alt: 'たいようを ちょくせつ みては いけない。めの おくを いためる',
    svg: `${sky()}${sun(60, 50, 26)}${eye(200, 90, 1.6)}${ng(200, 90, 44)}${A('M92 64L148 82')}
      ${cap('ぜったいに ちょくせつ みない')}`,
  };
  F['tyo-ng-items'] = {
    alt: 'サングラス、いろつきの したじき、シーディー、フィルムでは みては いけない',
    svg: `${glasses(50, 60, 1)}${T(50, 100, 'サングラス', 'tx-s')}<rect x="114" y="40" width="52" height="40" rx="3" style="fill:#e3aab2;opacity:0.8"/>${T(140, 100, 'したじき', 'tx-s')}
      <circle cx="226" cy="60" r="22" style="fill:#dfe4e6;stroke:${C.gray};stroke-width:1.5"/><circle cx="226" cy="60" r="5" style="fill:#ffffff"/>${T(226, 100, 'シーディー', 'tx-s')}<rect x="270" y="44" width="36" height="32" style="fill:#5b4636"/>${T(288, 100, 'フィルム', 'tx-s')}
      ${[50, 140, 226, 288].map(x => ng(x, 132, 12)).join('')}${cap('どれも めを まもれない')}`,
  };
  F['tyo-ng-scope'] = {
    alt: 'ぼうえんきょうや そうがんきょうは ひかりと ねつを あつめるので、もっと あぶない',
    svg: `${sky()}${sun(40, 40, 18)}${scope(130, 100, 1.4)}${binoc(240, 96, 1.4)}${ng(130, 96, 30)}${ng(240, 96, 30)}
      ${cap('ひかりを あつめて もっと あぶない')}`,
  };
  F['tyo-safe'] = {
    alt: 'あんぜんな みかた。ちいさな あなで じめんに うつす、こもれびを みる、にっしょくグラスを ただしく つかう',
    svg: `${box(6, 14, 98, 146, '#eef6f8')}${box(111, 14, 98, 146, '#eef6f8')}${box(216, 14, 98, 146, '#eef6f8')}
      ${card(20, 50, 70, 10, '', '#d9c3a0')}<circle cx="55" cy="55" r="2" style="fill:#ffffff"/><path d="M55 58L55 120" style="stroke:${C.yellow};stroke-width:2;stroke-dasharray:4 3"/><circle cx="55" cy="124" r="8" style="fill:${C.yellow}"/>${T(55, 150, 'あなで うつす', 'tx-s')}
      ${tree(160, 70, 0.6)}${[140, 160, 180].map(x => `<circle cx="${x}" cy="128" r="4" style="fill:${C.yellow}"/>`).join('')}${T(160, 150, 'こもれび', 'tx-s')}
      ${glasses(265, 80, 1.1, '#2a2a2a')}${T(265, 150, 'にっしょくグラス', 'tx-s')}${[55, 160, 265].map(x => ok(x, 30, 10)).join('')}
      ${cap('みないで しらべる ほうほう')}`,
  };
  F['tyo-look'] = {
    alt: 'たいようを せなかに して、じぶんの かげの むきと ながさを みる',
    svg: `${sky()}${ground(120)}${sun(30, 34, 14)}${back(150, 56, 0.8)}<path d="M150 120L262 150L270 140L158 116Z" style="fill:#7d878c;opacity:0.7"/>${T(260, 108, 'かげ', 'tx')}${A('M60 46L120 80')}
      ${cap('たいようは みないで かげを みる')}`,
  };

  // ---------- しくみ（ひかる） ----------
  F['sun-shine'] = {
    alt: 'たいようの まんなかで、すいその つぶが くっついて ヘリウムに なり、ひかりが うまれる',
    svg: `${space()}${ball(160, 88, 76)}<circle cx="160" cy="88" r="26" style="fill:${C.red}"/>${[0, 1, 2, 3].map(i => `<circle cx="${150 + (i % 2) * 20}" cy="${78 + Math.floor(i / 2) * 20}" r="6" style="fill:#ffffff"/>`).join('')}
      ${cap('まんなかで つぶが くっつく')}`,
  };
  F['tyo-fusion'] = {
    alt: '4つの すいその つぶ（ようし）が くっついて、1つの ヘリウムの つぶに なり、ひかりと ねつが でる',
    svg: `${[0, 1, 2, 3].map(i => `<circle cx="${40 + (i % 2) * 30}" cy="${70 + Math.floor(i / 2) * 30}" r="12" style="fill:${C.red}"/>${T(40 + (i % 2) * 30, 75 + Math.floor(i / 2) * 30, 'す', 'tx-w')}`).join('')}${T(55, 140, 'すいそ ×4', 'tx-s')}
      ${A('M104 86H146')}<circle cx="190" cy="86" r="26" style="fill:${C.purple}"/>${T(190, 92, 'ヘ', 'tx-w')}${T(190, 140, 'ヘリウム ×1', 'tx-s')}
      ${sun(272, 86, 16)}${T(272, 140, 'ひかりと ねつ', 'tx-s')}${T(230, 92, '＋', 'tx-b')}
      ${cap('すいそが ヘリウムに かわる')}`,
  };
  F['tyo-core'] = {
    alt: 'まんなかの「ちゅうしんかく」は やく 1500まんど、あつさ やく 13まん8000キロ',
    svg: `${space()}<path d="M40 170A130 130 0 0 1 300 170Z" style="fill:${C.yellow}"/><path d="M110 170A60 60 0 0 1 230 170Z" style="fill:${C.red}"/>${T(170, 150, 'ちゅうしんかく', 'tx-w')}
      ${T(170, 60, 'やく 1500まんど', 'tx')}${T(170, 82, 'あつさ やく 13まん8000キロ', 'tx-s')}
      ${cap('まんなかが いちばん あつい')}`,
  };
  F['tyo-170k'] = {
    alt: 'まんなかで うまれた エネルギーが そとがわに つくまで やく 17まんねん',
    svg: `${space()}<path d="M20 170A150 150 0 0 1 320 170" style="fill:${C.yellow}"/><path d="M80 170A90 90 0 0 1 260 170" style="fill:${C.orange}"/><path d="M130 170A40 40 0 0 1 210 170Z" style="fill:${C.red}"/>
      <path d="M170 150l-14 -10l18 -8l-16 -10l20 -6l-14 -12l22 -4l-10 -14l20 -2" style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-linecap:round"/>
      ${T(250, 40, 'やく 17まんねん', 'tx-w')}${cap('そとへ でるまで やく 17まんねん')}`,
  };
  F['tyo-layers'] = {
    alt: 'たいようの そう。まんなか、ほうしゃそう、たいりゅうそう、いちばん そとの こうきゅう（やく 5500ど）',
    svg: `${space()}<path d="M10 170A150 150 0 0 1 310 170" style="fill:${C.yellow};stroke:#fff6c8;stroke-width:4"/><path d="M50 170A110 110 0 0 1 270 170" style="fill:${C.orange}"/><path d="M100 170A60 60 0 0 1 220 170" style="fill:#e8b26a"/><path d="M130 170A30 30 0 0 1 190 170Z" style="fill:${C.red}"/>
      ${T(160, 164, 'まんなか', 'tx-w')}${T(160, 130, 'ほうしゃそう', 'tx-s')}${T(160, 84, 'たいりゅうそう', 'tx-w')}${T(160, 46, 'こうきゅう（ひょうめん）', 'tx')}
      ${cap('みえて いるのは いちばん そと')}`,
  };
  F['tyo-mass-loss'] = {
    alt: 'たいようは ひかりを だす かわりに、1びょうに やく 430まんトン かるく なる',
    svg: `${space()}${ball(70, 88, 50)}${A('M126 88H156')}${sun(182, 88, 12)}${T(182, 130, 'ひかり', 'tx-w')}
      ${T(262, 70, '1びょうに', 'tx-w')}${T(262, 92, 'やく 430まん', 'tx-w')}${T(262, 112, 'トン かるく', 'tx-w')}
      ${cap('ひかる ぶん すこしずつ かるく なる')}`,
  };
  F['tyo-long'] = {
    alt: 'それでも たいようは とても おもいので、あと やく 50おくねん ひかる',
    svg: `${space()}${ball(90, 88, 64)}${T(90, 94, 'とても おもい', 'tx')}${T(240, 80, 'あと やく', 'tx-w')}${T(240, 106, '50おくねん', 'tx-w')}<rect x="200" y="114" width="80" height="2" style="fill:#ffffff"/>
      ${cap('まだまだ ひかりつづける')}`,
  };
  F['tyo-spots'] = {
    alt: 'たいようの ひょうめんの くろい しみ「こくてん」。まわりより すこし ぬるいので くらく みえる',
    svg: `${space()}${ball(120, 88, 76)}${[[90, 70, 8], [104, 64, 5], [150, 110, 10], [140, 104, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#5b4636"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" style="fill:#2a2018"/>`).join('')}
      ${L('M160 112L220 130', 'thin')}${T(262, 120, 'こくてん', 'tx-w')}${T(262, 140, 'すこし ぬるい', 'tx-w')}
      ${cap('くろい しみは すこし ぬるい ところ')}`,
  };
  F['tyo-cycle'] = {
    alt: 'こくてんの かずは やく 11ねんごとに ふえたり へったり する',
    svg: `<path d="M20 140H300" style="stroke:${C.gray};stroke-width:2"/><path d="M20 130Q60 40 100 130T180 130T260 130" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${[60, 140, 220].map(x => `${ball(x, 70, 10)}<circle cx="${x - 3}" cy="68" r="2" style="fill:#2a2018"/><circle cx="${x + 3}" cy="73" r="2" style="fill:#2a2018"/>`).join('')}
      <path d="M60 154H140" style="stroke:${C.blue};stroke-width:2"/><path d="M60 148V160M140 148V160" style="stroke:${C.blue};stroke-width:2"/>${T(200, 158, '← やく 11ねん', 'tx-s')}
      ${cap('やく 11ねんで くりかえす')}`,
  };
  F['tyo-rotate'] = {
    alt: 'たいようは まんなかの あたりは やく 25にち、きたと みなみは やく 36にちで ひとまわり',
    svg: `${space()}${ball(84, 88, 66)}<path d="M18 88H150" style="stroke:${C.red};stroke-width:2;stroke-dasharray:5 4"/><path d="M42 42H126M42 134H126" style="stroke:#ffffff;stroke-width:2;stroke-dasharray:5 4"/>
      ${T(170, 46, 'きた：やく 36にち', 'tx-w', 'start')}${T(170, 92, 'まんなか：やく 25にち', 'tx-w', 'start')}${T(170, 138, 'みなみ：やく 36にち', 'tx-w', 'start')}
      ${cap('ばしょで まわる はやさが ちがう')}`,
  };
  F['tyo-hot-color'] = {
    alt: 'あつい ものほど あおじろく、ぬるい ものほど あかく ひかる。たいようは きいろっぽい しろ',
    svg: `${[['#c9634e', 'あか', 'ぬるい'], ['#e09d62', 'だいだい', ''], ['#f3e6b8', 'きいろっぽい', 'しろ（たいよう）'], ['#cfe0f0', 'あおじろ', 'あつい']].map(([c, a, b], i) => `<circle cx="${44 + i * 77}" cy="80" r="26" style="fill:${c};stroke:${C.gray};stroke-width:1"/>${T(44 + i * 77, 128, a, 'tx-s')}${b ? T(44 + i * 77, 146, b, 'tx-s') : ''}`).join('')}
      ${A('M40 40H280')}${T(160, 30, 'あつく なる', 'tx-s')}${cap('おんどで ひかりの いろが かわる')}`,
  };
  F['tyo-look-spots'] = {
    alt: 'たいようは みないで、たいようの しゃしんで こくてんを さがし、1しゅうかん あとと くらべる',
    svg: `${card(20, 30, 120, 110)}${ball(80, 82, 40)}<circle cx="64" cy="76" r="5" style="fill:#2a2018"/>${T(80, 156, 'きょう', 'tx-s')}
      ${card(180, 30, 120, 110)}${ball(240, 82, 40)}<circle cx="252" cy="78" r="5" style="fill:#2a2018"/>${T(240, 156, '1しゅうかん あと', 'tx-s')}${A('M146 84H174')}
      ${cap('しゃしんで しみの ばしょを くらべる')}`,
  };

  // ---------- いろ ----------
  F['sun-color'] = {
    alt: 'うちゅうから みると しろい たいよう、ゆうがたは あかい たいよう、えでは あかや きいろ',
    svg: `${space(0, 0, 106, 140)}<circle cx="53" cy="64" r="30" style="fill:#ffffff"/>${T(53, 124, 'うちゅう', 'tx-w')}
      <rect x="107" y="0" width="106" height="140" rx="10" style="fill:#f4c7a0"/><circle cx="160" cy="96" r="24" style="fill:${C.red}"/><rect x="107" y="108" width="106" height="32" style="fill:#7aa6bf"/>${T(160, 30, 'ゆうがた', 'tx-s')}
      <rect x="214" y="0" width="106" height="140" rx="10" style="fill:#fffaf0;stroke:${C.gray};stroke-width:1"/>${sun(246, 50, 14)}<circle cx="290" cy="96" r="16" style="fill:${C.red}"/>${T(267, 130, 'え', 'tx-s')}
      ${cap('たいようは なにいろ？')}`,
  };
  F['tyo-white'] = {
    alt: 'たいようの ひかりには いろいろな いろが まざって いて、めには しろく みえる',
    svg: `${space()}<circle cx="70" cy="88" r="40" style="fill:#ffffff"/>${A('M118 88H150')}
      ${['#c9634e', '#e09d62', '#e5b844', '#2e8a63', '#6a98bd', '#8f83bf'].map((c, i) => `<rect x="166" y="${36 + i * 18}" width="120" height="14" rx="3" style="fill:${c}"/>`).join('')}
      ${cap('ぜんぶの いろが まざって しろ')}`,
  };
  F['tyo-astronaut'] = {
    alt: 'うちゅうひこうしには、たいようが しろく みえる',
    svg: `${space()}<circle cx="70" cy="60" r="28" style="fill:#ffffff"/>${earth(272, 146, 28)}<g transform="translate(200 90)"><circle r="20" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="-12" y="-8" width="24" height="14" rx="6" style="fill:#e5b844"/><rect x="-18" y="18" width="36" height="36" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/></g>
      ${cap('うちゅうから みると しろ')}`,
  };
  F['tyo-peak'] = {
    alt: 'たいようの ひかりは あおみどりの あたりが いちばん つよいが、あかから むらさきまで ぜんぶ つよい',
    svg: `<path d="M30 140H300" style="stroke:${C.gray};stroke-width:2"/>${['#8f83bf', '#6a98bd', '#4fa3a0', '#2e8a63', '#e5b844', '#e09d62', '#c9634e'].map((c, i) => `<rect x="${40 + i * 36}" y="${[70, 52, 44, 48, 56, 66, 78][i]}" width="30" height="${140 - [70, 52, 44, 48, 56, 66, 78][i]}" style="fill:${c}"/>`).join('')}
      ${A('M130 24L130 40')}${T(130, 18, 'いちばん つよい', 'tx-s')}${T(60, 160, 'むらさき', 'tx-s')}${T(274, 160, 'あか', 'tx-s')}
      ${cap('どの いろも つよい ＝ しろ')}`,
  };
  F['tyo-air'] = {
    alt: 'くうきが あおい ひかりを ちらすので、たいようは すこし きいろっぽく、そらは あおく みえる',
    svg: `${sky()}<circle cx="50" cy="50" r="22" style="fill:#fff3c8;stroke:${C.yellow};stroke-width:2"/>${A('M76 60L230 120')}${[[120, 80], [160, 96], [200, 112]].map(([x, y]) => `<path d="M${x} ${y}l-14 -22M${x} ${y}l18 -16M${x} ${y}l-6 24" style="stroke:${C.blue};stroke-width:2"/>`).join('')}
      ${back(262, 96, 0.6)}${ground(150)}${T(110, 140, 'あおが ちらばる', 'tx-s')}
      ${cap('あおが ちって すこし きいろっぽい')}`,
  };
  F['tyo-sunset'] = {
    alt: 'ゆうがたは ひかりが くうきの なかを ながく とおるので、あかい ひかりが おおく とどく',
    svg: `<rect x="0" y="0" width="320" height="176" rx="10" style="fill:#f4c7a0"/>
      <circle cx="36" cy="140" r="18" style="fill:${C.red}"/>${A('M58 136L240 120')}${back(270, 110, 0.5)}<rect x="0" y="150" width="320" height="26" style="fill:#7d9fb3"/>
      ${T(150, 100, 'ながい みち', 'tx-s')}${cap('ながく とおると あかが のこる')}`,
  };
  F['tyo-dwarf'] = {
    alt: 'ほしの なかま わけでは「きいろ わいせい」という なまえ。みえる いろとは べつ',
    svg: `${card(20, 40, 130, 90, '', '#fffaf0')}${T(85, 76, 'なかま わけの', 'tx-s')}${T(85, 100, 'きいろ わいせい', 'tx')}${T(160, 92, '≠', 'tx-b')}
      <circle cx="240" cy="86" r="36" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(240, 144, 'みえる いろ', 'tx-s')}
      ${cap('なまえと いろは べつの はなし')}`,
  };
  F['tyo-survey'] = {
    alt: '100かこく 1まん2015にんに きくと、きいろ 45.6パーセント、あか 20.0パーセント、オレンジ 12.1パーセント',
    svg: `${T(160, 22, '100かこくの 1まん2015にん', 'tx-s')}${bar(90, 40, 182, 24, C.yellow, 'きいろ', '45.6％')}${bar(90, 76, 80, 24, C.red, 'あか', '20.0％')}${bar(90, 112, 48, 24, C.orange, 'オレンジ', '12.1％')}
      ${T(160, 160, 'にほんでは オレンジが おおい', 'tx-s')}${cap('せかいでは きいろが いちばん')}`,
  };
  F['tyo-kids'] = {
    alt: 'スペインの こどもは 83.5パーセントが きいろで かいた。にほんの こどもは あかや オレンジが おおい',
    svg: `${card(14, 24, 136, 110, '', '#fffaf0')}${sun(82, 70, 20)}${T(82, 120, 'スペイン：きいろ 83.5％', 'tx-s')}
      ${card(170, 24, 136, 110, '', '#fffaf0')}<circle cx="214" cy="70" r="20" style="fill:${C.red}"/><circle cx="262" cy="70" r="20" style="fill:${C.orange}"/>${T(238, 120, 'にほん：あか・オレンジ', 'tx-s')}
      ${cap('こどもの えでも ちがう')}`,
  };
  F['tyo-flag'] = {
    alt: 'にほんの ひのまるが「たいようは あか」という おもいこみを つくった という かんがえ',
    svg: `<rect x="40" y="30" width="150" height="100" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><circle cx="115" cy="80" r="30" style="fill:#c9634e"/><path d="M40 30V170" style="stroke:${C.brown};stroke-width:4"/>
      ${T(256, 70, 'たいよう＝あか？', 'tx')}${T(256, 96, 'ひのまるの えいきょう', 'tx-s')}
      ${cap('はたが いろの イメージを つくる？')}`,
  };
  F['tyo-compare'] = {
    alt: 'おなじ いろでも、まわりの いろで ちがって みえる。あおい そらの なかの たいようは きいろっぽく みえる',
    svg: `<rect x="20" y="30" width="120" height="110" rx="8" style="fill:#6a98bd"/><circle cx="80" cy="85" r="22" style="fill:#f6efd8"/><rect x="180" y="30" width="120" height="110" rx="8" style="fill:#f0e2b0"/><circle cx="240" cy="85" r="22" style="fill:#f6efd8"/>
      ${T(80, 160, 'きいろっぽく みえる？', 'tx-s')}${T(240, 160, 'しろっぽく みえる？', 'tx-s')}
      ${cap('まわりと くらべて いろを みる')}`,
  };
  F['tyo-look-color'] = {
    alt: 'たいようは みないで、ひなたに おいた しろい かみの いろと、えほんの たいようの いろを くらべる',
    svg: `${sky(0, 0, 150, 176)}${ground(140)}<path d="M30 140L50 120H110L90 140Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(75, 110, 'しろい かみ', 'tx-s')}
      ${card(170, 20, 64, 70, '', '#fffaf0')}${sun(202, 54, 12)}${card(244, 20, 64, 70, '', '#fffaf0')}<circle cx="276" cy="54" r="16" style="fill:${C.red}"/>${T(240, 116, 'えほんの たいよう', 'tx-s')}${T(240, 136, 'なにいろが おおい？', 'tx-s')}
      ${cap('かみと えほんで くらべよう')}`,
  };

  // ---------- れきし ----------
  F['sun-history'] = {
    alt: 'ちきゅうの ちがう ばしょから みると、たいようの まえを とおる きんせいの いちが ずれて みえる',
    svg: `${space()}${ball(200, 88, 70)}<path d="M140 70L262 82" style="stroke:#3a3a3a;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M140 96L262 108" style="stroke:#3a3a3a;stroke-width:1.5;stroke-dasharray:4 3"/>${venus(186, 75, 5)}${venus(186, 101, 5)}
      ${earth(40, 88, 16)}${T(40, 124, 'ちきゅう', 'tx-w')}${cap('きんせいの ずれで きょりを はかる')}`,
  };
  F['tyo-h-aristarchus'] = {
    alt: 'むかしの みつもりは、ほんとうの きょりの 20ぶんの 1しか なかった',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:2"/>${earth(20, 100, 8)}${ball(300, 100, 14)}<circle cx="34" cy="100" r="5" style="fill:${C.orange}"/>${A('M40 80L34 94')}${T(70, 70, 'むかしの みつもり', 'tx-s')}
      ${T(170, 132, 'ほんとう：20ばい とおい', 'tx-s')}${cap('むかしは ちかすぎると おもって いた')}`,
  };
  F['tyo-h-small'] = {
    alt: 'ぼうえんきょうの じだいの みつもりも、ちきゅうの はんけいの やく 1まん5000ばい。まだ ちいさすぎた',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:2"/>${earth(20, 100, 8)}${ball(300, 100, 14)}<circle cx="34" cy="100" r="4" style="fill:${C.gray}"/><circle cx="120" cy="100" r="5" style="fill:${C.orange}"/>${T(34, 80, 'むかし', 'tx-s')}${T(130, 80, '1まん5000ばい', 'tx-s')}
      ${T(160, 140, 'まだ ちいさすぎ', 'tx')}${cap('すこし とおく なったが まだ たりない')}`,
  };
  F['tyo-h-horrocks'] = {
    alt: '1639ねん、ホロックスが きんせいが たいようの まえを とおるのを みて、9570まんキロと みつもった',
    svg: `${adult(60, 40, 0.7)}${T(60, 150, 'ホロックス', 'tx')}${card(130, 30, 160, 110, '', '#fffaf0')}<circle cx="210" cy="84" r="40" style="fill:${C.yellow}"/>${venus(196, 80, 5)}
      ${T(210, 156, '1639ねん：9570まんキロ', 'tx-s')}${cap('きんせいを みて みつもった')}`,
  };
  F['tyo-h-parallax'] = {
    alt: 'はなれた 2かしょから みると、むきが すこし ずれる。とおいほど ずれは ちいさい',
    svg: `${T(40, 50, 'ア', 'tx')}${T(40, 140, 'イ', 'tx')}<circle cx="56" cy="46" r="5" style="fill:${C.blue}"/><circle cx="56" cy="136" r="5" style="fill:${C.blue}"/>
      <path d="M56 46L280 92M56 136L280 92" style="stroke:${C.gray};stroke-width:1.5"/>${ball(286, 92, 10)}<path d="M56 46L130 92M56 136L130 92" style="stroke:${C.orange};stroke-width:2"/><circle cx="130" cy="92" r="6" style="fill:${C.red}"/>${T(130, 120, 'ちかい：ずれ おおきい', 'tx-s')}${T(250, 130, 'とおい：ずれ ちいさい', 'tx-s')}
      ${cap('とおいほど ずれが ちいさい')}`,
  };
  F['tyo-h-halley'] = {
    alt: 'ハレーは、きんせいが たいようの まえを とおる じこくを とおく はなれた 2かしょで はかれば よいと かんがえた',
    svg: `${adult(56, 40, 0.7, { shirt: C.purple })}${T(56, 150, 'ハレー', 'tx')}${earth(150, 90, 26)}<circle cx="136" cy="76" r="4" style="fill:${C.red}"/><circle cx="160" cy="110" r="4" style="fill:${C.red}"/>
      ${ball(270, 90, 40)}${venus(250, 82, 4)}${venus(250, 98, 4)}${T(220, 160, '1716ねん', 'tx-s')}${cap('2かしょで じこくを はかる')}`,
  };
  F['tyo-h-transit'] = {
    alt: 'きんせいが たいようの まえを とおる。みる ばしょで とおる すじが ずれる',
    svg: `${ball(160, 88, 76)}<path d="M84 70L236 78" style="stroke:#3a3a3a;stroke-width:1.5;stroke-dasharray:4 4"/><path d="M84 100L236 108" style="stroke:#3a3a3a;stroke-width:1.5;stroke-dasharray:4 4"/>
      ${[110, 160, 210].map(x => venus(x, 70 + (x - 84) * 0.053, 5) + venus(x, 100 + (x - 84) * 0.053, 5)).join('')}${T(280, 70, 'ばしょ ア', 'tx-s')}${T(280, 108, 'ばしょ イ', 'tx-s')}
      ${cap('みる ばしょで すじが ずれる')}`,
  };
  F['tyo-h-pairs'] = {
    alt: 'きんせいの たいようめん つうかは 8ねん はなれた 2かいが くみ。つぎは 100ねん いじょう あと',
    svg: `<path d="M10 100H310" style="stroke:${C.gray};stroke-width:2"/>${[[24, '1631'], [44, '1639'], [110, '1761'], [130, '1769'], [190, '1874'], [210, '1882'], [270, '2004'], [290, '2012']].map(([x, y], i) => `<circle cx="${x}" cy="100" r="6" style="fill:${C.orange}"/>${T(x, i % 2 ? 130 : 80, y, 'tx-s')}`).join('')}
      ${cap('8ねん はなれた 2かいが くみ')}`,
  };
  F['tyo-h-cook'] = {
    alt: '1769ねん、クックの たんけんたいが たいへいようで かんそく。きんせいが くろい しずくのように のびて、じこくが はっきり しない',
    svg: `<rect x="0" y="110" width="160" height="66" style="fill:#7aa6bf"/><path d="M40 110L120 110L110 126H50Z" style="fill:${C.brown}"/><path d="M80 110V60" style="stroke:${C.brown};stroke-width:3"/><path d="M82 64L110 90H82Z" style="fill:#ffffff"/>${T(80, 150, 'クックの ふね', 'tx-w')}
      <circle cx="240" cy="80" r="56" style="fill:${C.yellow}"/><path d="M184 80" /><circle cx="196" cy="50" r="10" style="fill:#3a3a3a"/><path d="M196 58Q200 66 206 66" style="stroke:#3a3a3a;stroke-width:8;stroke-linecap:round;fill:none"/>${T(250, 160, 'くろい しずく', 'tx-s')}
      ${cap('くろい しずくで じこくが ずれた')}`,
  };
  F['tyo-h-converge'] = {
    alt: '1761ねんと 1769ねんの かんそくで、こたえが いまの 1おく4960まんキロに ちかづいた',
    svg: `<path d="M30 140H300" style="stroke:${C.gray};stroke-width:2"/><path d="M60 140V40" style="stroke:${C.gray};stroke-width:2"/><path d="M60 70H300" style="stroke:${C.green};stroke-width:2;stroke-dasharray:6 4"/>${T(250, 62, '1おく4960まんキロ', 'tx-s')}
      ${[[90, 130], [150, 110], [210, 80], [270, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:${C.orange}"/>`).join('')}${T(90, 160, 'むかし', 'tx-s')}${T(210, 160, '1761・1769', 'tx-s')}
      ${cap('こたえが ほんとうに ちかづいた')}`,
  };
  F['tyo-h-japan'] = {
    alt: '1874ねん、フランス、アメリカ、メキシコが にほんに かんそくたいを おくった。ながさきと こうべ',
    svg: `<path d="M210 30Q240 50 236 80Q226 110 190 126Q160 140 130 150Q110 156 100 146Q120 134 150 120Q190 100 200 70Q204 50 210 30Z" style="fill:#a9cf9a"/><circle cx="112" cy="146" r="5" style="fill:${C.red}"/>${T(80, 130, 'ながさき', 'tx-s')}<circle cx="168" cy="128" r="5" style="fill:${C.red}"/>${T(184, 156, 'こうべ', 'tx-s')}
      ${T(66, 36, 'フランス', 'tx-s')}${T(66, 56, 'アメリカ', 'tx-s')}${T(66, 76, 'メキシコ', 'tx-s')}${cap('1874ねん、にほんにも かんそくたい')}`,
  };
  F['tyo-h-kobe'] = {
    alt: '1874ねん 12がつ 9か、こうべで しゃしんと じこくの かんそくに せいこう。いまの きんせいだいに きねんひ',
    svg: `${sky()}${ground(140)}<rect x="60" y="80" width="30" height="60" rx="6" style="fill:#c7c2b8;stroke:${C.gray};stroke-width:1.5"/>${T(75, 74, 'きねんひ', 'tx-s')}${scope(170, 108, 1.2)}${adult(250, 50, 0.6)}${sun(290, 26, 10)}
      ${T(160, 30, '1874ねん 12がつ 9か', 'tx')}${cap('こうべの「きんせいだい」')}`,
  };
  F['tyo-h-newcomb'] = {
    alt: 'ニューカムは たいようしさを 8.794びょうかくと した。いまの あたいに とても ちかい',
    svg: `${adult(60, 40, 0.7, { shirt: C.blue })}${T(60, 150, 'ニューカム', 'tx')}${card(130, 40, 170, 40, '8.794', '#fffaf0')}${T(215, 100, '≒', 'tx-b')}${card(130, 110, 170, 40, '8.794148（いま）', '#eef6f8')}
      ${cap('いまと ほとんど おなじ')}`,
  };
  F['tyo-h-radar'] = {
    alt: 'でんぱを きんせいに あてて、はねかえるまでの じかんを はかる',
    svg: `${space()}<path d="M30 160Q70 120 110 160Z" style="fill:#dfe4e6"/><path d="M70 150V120" style="stroke:#dfe4e6;stroke-width:3"/>${T(118, 156, 'アンテナ', 'tx-w', 'start')}
      <path d="M80 118L250 54" style="stroke:${C.yellow};stroke-width:2;stroke-dasharray:6 4"/><path d="M246 64L86 126" style="stroke:${C.orange};stroke-width:2;stroke-dasharray:6 4"/><circle cx="262" cy="50" r="14" style="fill:#e7d7b0"/>${T(262, 86, 'きんせい', 'tx-w')}
      ${cap('でんぱで はかる')}`,
  };
  F['tyo-h-2012'] = {
    alt: '2012ねん、1てんもんたんいを 1495おく9787まん700メートルと きめた',
    svg: `${earth(30, 90, 12)}${ball(296, 90, 18)}<path d="M46 90H274" style="stroke:${C.gray};stroke-width:2"/><path d="M46 80V100M274 80V100" style="stroke:${C.gray};stroke-width:2"/>${T(160, 70, '1495おく9787まん700メートル', 'tx')}${T(160, 120, '2012ねんに きめた', 'tx-s')}
      ${cap('きょりの ものさしを きめた')}`,
  };
  F['tyo-h-table'] = {
    alt: 'ねんぴょう：むかし アリスタルコス、1639ねん ホロックス、1716ねん ハレー、1769ねん クック、1874ねん にほんでも、2012ねん きめる',
    svg: `<path d="M16 90H304" style="stroke:${C.gray};stroke-width:3"/>
      ${[[30, 'むかし', 'みつもり'], [80, '1639', 'ホロックス'], [130, '1716', 'ハレー'], [180, '1769', 'クック'], [232, '1874', 'にほん'], [284, '2012', 'きめる']].map(([x, y, s], i) => `<circle cx="${x}" cy="90" r="6" style="fill:${i === 4 ? C.red : C.orange}"/>${T(x, 70, y, 'tx-s')}${T(x, i % 2 ? 136 : 116, s, 'tx-s')}`).join('')}
      ${cap('たいようまでの きょりの ねんぴょう')}`,
  };
  F['tyo-h-look'] = {
    alt: 'おやゆびを たてて、みぎめと ひだりめで かわるがわる みると、うしろの けしきに たいして ずれる',
    svg: `${face(80, 90, 1.6)}<path d="M100 90H200" style="stroke:${C.skin};stroke-width:8;stroke-linecap:round"/><rect x="196" y="54" width="12" height="36" rx="6" style="fill:${C.skin}"/>
      <rect x="240" y="30" width="70" height="120" rx="6" style="fill:#eef6f8"/><path d="M256 70V110" style="stroke:${C.gray};stroke-width:2"/><path d="M290 70V110" style="stroke:${C.gray};stroke-width:2"/>${T(275, 132, 'うしろ', 'tx-s')}${T(150, 40, 'みぎめ・ひだりめ', 'tx-s')}
      ${cap('みる めを かえると ずれる')}`,
  };

  // ---------- ピンホール ----------
  F['sun-pinhole'] = {
    alt: 'かみの ちいさな あなを とおった ひかりが、じめんに まるい たいようの かたちを うつす',
    svg: `${sky()}${ground(140)}${sun(30, 30, 14)}<path d="M100 70L200 60" style="stroke:#d9c3a0;stroke-width:8;stroke-linecap:round"/><circle cx="150" cy="65" r="2" style="fill:#ffffff"/>
      <path d="M150 65L176 150" style="stroke:${C.yellow};stroke-width:2;stroke-dasharray:4 3"/><path d="M60 140L250 150" style="stroke:#7d878c;stroke-width:22;opacity:0.35"/><ellipse cx="178" cy="148" rx="9" ry="5" style="fill:${C.yellow}"/>
      ${cap('あなを とおして たいようを うつす')}`,
  };
  F['tyo-p-safe'] = {
    alt: 'ピンホールは たいようを ちょくせつ みないので あんぜん',
    svg: `${sky()}${ground(140)}${sun(30, 30, 14)}${back(200, 58, 0.7)}<path d="M180 70L240 66" style="stroke:#d9c3a0;stroke-width:6"/><ellipse cx="222" cy="148" rx="8" ry="4" style="fill:${C.yellow}"/>${ok(270, 40, 14)}
      ${cap('みないで うつすから あんぜん')}`,
  };
  F['tyo-p-dontlook'] = {
    alt: 'あなを とおして たいようを のぞいては いけない',
    svg: `${sky()}${sun(40, 40, 16)}<rect x="130" y="60" width="60" height="50" style="fill:#d9c3a0"/><circle cx="160" cy="85" r="3" style="fill:#ffffff"/>${eye(240, 85, 1)}${ng(200, 85, 34)}
      ${cap('あなを のぞかない')}`,
  };
  F['tyo-p-straight'] = {
    alt: 'たいようの うえと したから きた ひかりは まっすぐ すすみ、あなで いれかわって さかさまに うつる',
    svg: `${ball(40, 88, 34)}<path d="M40 54L160 88L280 120" style="stroke:${C.red};stroke-width:2"/><path d="M40 122L160 88L280 56" style="stroke:${C.blue};stroke-width:2"/>
      <path d="M160 30V80M160 96V150" style="stroke:#5b4636;stroke-width:6"/><path d="M280 40V140" style="stroke:${C.gray};stroke-width:4"/><circle cx="280" cy="56" r="5" style="fill:${C.blue}"/><circle cx="280" cy="120" r="5" style="fill:${C.red}"/>
      ${T(160, 168, 'あな', 'tx-s')}${T(296, 170 - 4, 'かみ', 'tx-s', 'end')}${cap('ひかりは まっすぐ すすむ')}`,
  };
  F['tyo-p-round'] = {
    alt: 'あなが さんかくでも しかくでも、はなれた ところには まるい たいようが うつる',
    svg: `<path d="M50 40L70 72H30Z" style="fill:#5b4636"/><rect x="130" y="40" width="32" height="32" style="fill:#5b4636"/><circle cx="246" cy="56" r="16" style="fill:#5b4636"/>
      ${[50, 146, 246].map(x => `${A(`M${x} 84V112`)}<circle cx="${x}" cy="134" r="14" style="fill:${C.yellow}"/>`).join('')}${T(160, 24, 'あなの かたち', 'tx-s')}${T(160, 168, 'うつる かたち', 'tx-s')}
      ${cap('どの あなでも まるが うつる')}`,
  };
  F['tyo-p-size'] = {
    alt: 'かみを はなすほど まるが おおきい。1メートルで ちょっけい やく 9ミリ、2メートルで やく 1.9センチ',
    svg: `<path d="M30 30H120" style="stroke:#5b4636;stroke-width:6"/><circle cx="75" cy="30" r="2" style="fill:#ffffff"/><path d="M75 30L60 100M75 30L90 100M75 30L44 160M75 30L106 160" style="stroke:${C.yellow};stroke-width:1.5"/>
      <ellipse cx="75" cy="100" rx="15" ry="4" style="fill:${C.yellow}"/><ellipse cx="75" cy="160" rx="31" ry="6" style="fill:${C.yellow}"/>${T(200, 104, '1メートル：やく 9ミリ', 'tx-s')}${T(200, 164, '2メートル：やく 1.9センチ', 'tx-s')}
      ${T(220, 50, 'きょりの 108ぶんの 1', 'tx')}${cap('はなすほど おおきく うつる')}`,
  };
  F['tyo-p-colander'] = {
    alt: 'ざるや むぎわらぼうし、くんだ ゆびの すきまで、たいようが たくさん うつる',
    svg: `<path d="M30 50Q80 100 130 50Z" style="fill:#dfe4e6;stroke:${C.gray};stroke-width:2"/>${[[60, 62], [80, 70], [100, 62], [70, 80], [90, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" style="fill:#5b4636"/>`).join('')}${T(80, 118, 'ざる', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${50 + i * 14}" cy="${150 + (i % 2) * 6}" r="5" style="fill:${C.yellow}"/>`).join('')}
      <g transform="translate(230 70)">${[-12, -4, 4, 12].map(d => `<path d="M${d - 20} -20L${d + 20} 20" style="stroke:${C.skin};stroke-width:7;stroke-linecap:round"/><path d="M${d + 20} -20L${d - 20} 20" style="stroke:${C.skinD};stroke-width:7;stroke-linecap:round"/>`).join('')}</g>${T(230, 118, 'くんだ ゆび', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<circle cx="${206 + i * 16}" cy="${150 + (i % 2) * 6}" r="5" style="fill:${C.yellow}"/>`).join('')}
      ${cap('あなが おおいと たいようも たくさん')}`,
  };
  F['tyo-p-leaves'] = {
    alt: 'きの はの すきまが ピンホールに なる。ぶぶんにっしょくの ときは みかづきがたの ひかりが ならぶ',
    svg: `${sky()}${ground(130)}${tree(80, 70, 0.8)}${[[60, 150], [84, 146], [104, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:${C.yellow}"/>`).join('')}${T(80, 172 - 4, 'いつも', 'tx-s')}
      ${tree(240, 70, 0.8)}${[[220, 150], [244, 146], [264, 156]].map(([x, y]) => `<path d="M${x - 5} ${y}a6 6 0 1 0 10 -4a4.5 4.5 0 1 1 -10 4z" style="fill:${C.yellow}"/>`).join('')}${T(240, 172 - 4, 'ぶぶんにっしょく', 'tx-s')}
      ${cap('こもれびは たいようの かたち')}`,
  };
  F['tyo-p-glasses'] = {
    alt: 'にっしょくグラスの やくそく。めに しっかり あてる、たいように かおを むけて いる あいだは はずさない、みる じかんは みじかく',
    svg: `${box(6, 14, 98, 146, '#eef6f8')}${box(111, 14, 98, 146, '#eef6f8')}${box(216, 14, 98, 146, '#eef6f8')}
      ${face(55, 70, 1)}${glasses(55, 68, 0.7, '#2a2a2a')}${T(55, 120, 'しっかり', 'tx-s')}${T(55, 136, 'めに あてる', 'tx-s')}
      ${face(160, 70, 1)}${glasses(160, 68, 0.7, '#2a2a2a')}${T(160, 120, 'みている あいだ', 'tx-s')}${T(160, 136, 'はずさない', 'tx-s')}
      <circle cx="265" cy="70" r="22" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M265 70V56M265 70L274 74" style="stroke:#5b4636;stroke-width:2.5"/>${T(265, 120, 'みる じかんは', 'tx-s')}${T(265, 136, 'みじかく', 'tx-s')}
      ${cap('にっしょくグラスの 3つの やくそく')}`,
  };
  F['tyo-p-expert'] = {
    alt: 'じぶんで かんがえた やりかたは ためさない。おとなや せんもんかの いう とおりに する',
    svg: `${adult(100, 30, 0.8)}${kid(180, 70, 0.7)}${say(200, 16, 110, 34, 'いう とおりに', 190, 60)}${glasses(60, 150, 0.6)}${ng(60, 150, 12)}<rect x="250" y="130" width="40" height="30" rx="3" style="fill:#e3aab2"/>${ng(270, 145, 12)}
      ${cap('じぶんの やりかたは ためさない')}`,
  };
  F['tyo-p-look'] = {
    alt: 'きの したで まるい こもれびを みる。かみの あなで うつして、かみを たかく すると まるが どう なるか ためす',
    svg: `${sky()}${ground(130)}${tree(70, 70, 0.7)}${[[50, 150], [74, 146], [92, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:${C.yellow}"/>`).join('')}
      ${back(220, 46, 0.6)}<path d="M200 70L250 68" style="stroke:#d9c3a0;stroke-width:5"/><ellipse cx="236" cy="150" rx="7" ry="3" style="fill:${C.yellow}"/>${T(280, 100, 'たかく？', 'tx-s')}
      ${cap('こもれびと あなで ためそう')}`,
  };

  // ---------- ことば ----------
  F['sun-words'] = {
    alt: 'たいようの よびかた。ひ、おひさま、おてんとさま、たいよう、サン',
    svg: `${sun(160, 80, 30)}${[['ひ', 50, 40], ['おひさま', 270, 40], ['おてんとさま', 60, 130], ['たいよう', 270, 130], ['サン', 160, 160]].map(([s, x, y]) => T(x, y, s, 'tx')).join('')}
      ${cap('たいようの いろいろな よびかた')}`,
  };
  F['tyo-w-hi'] = {
    alt: 'たいようの「ひ（日）」と もえる「ひ（火）」は、もとは べつの ことば',
    svg: `${sun(80, 70, 26)}${kanji(80, 150, '日', 36)}<path d="M240 100Q216 80 232 50Q236 70 246 60Q256 40 248 28Q280 60 266 96Q256 110 240 100Z" style="fill:${C.orange}"/>${kanji(250, 150, '火', 36)}${T(160, 80, '≠', 'tx-b')}
      ${cap('おなじ「ひ」でも べつの ことば')}`,
  };
  F['tyo-w-kanji'] = {
    alt: 'かんじの 日は たいようの かたち。まんなかの てんは なかみが ある しるし',
    svg: `<circle cx="70" cy="86" r="40" style="fill:none;stroke:#4a4a4a;stroke-width:4"/><circle cx="70" cy="86" r="5" style="fill:#4a4a4a"/>${A('M122 86H150')}${kanji(214, 112, '日', 80)}
      ${T(70, 150, 'たいようの かたち', 'tx-s')}${cap('まんなかの てんは なかみの しるし')}`,
  };
  F['tyo-w-taiyo'] = {
    alt: '814ねんの ほんには「大陽」。「太陽」と かくのは えどじだいの おわりから',
    svg: `${kanji(80, 90, '大陽', 40)}${T(80, 130, '814ねん', 'tx-s')}${A('M140 78H180')}${kanji(240, 90, '太陽', 40)}${T(240, 130, 'えどの おわり〜めいじ', 'tx-s')}
      ${cap('「大陽」から「太陽」へ')}`,
  };
  F['tyo-w-taiin'] = {
    alt: 'たいよう（太陽）の ついに なる ことばは たいいん（太陰）、つきの こと',
    svg: `${sun(80, 70, 26)}${kanji(80, 150, '太陽', 30)}<circle cx="240" cy="70" r="26" style="fill:${C.pale}"/><circle cx="252" cy="62" r="22" style="fill:#ffffff"/>${kanji(240, 150, '太陰', 30)}${T(160, 80, '⇔', 'tx-b')}
      ${cap('つきは「たいいん」')}`,
  };
  F['tyo-w-names'] = {
    alt: 'たいようの よびかた：にちりん、かりん、きんう、おひさま、おてんとさま、こんにちさま',
    svg: `${sun(160, 86, 26)}${['にちりん', 'かりん', 'きんう', 'おひさま', 'おてんとさま', 'こんにちさま'].map((s, i) => { const a = (i * 60 - 90) * Math.PI / 180; return T(160 + 120 * Math.cos(a), 92 + 62 * Math.sin(a), s, 'tx-s'); }).join('')}
      ${cap('たいようの いろいろな よびかた')}`,
  };
  F['tyo-w-kojiki'] = {
    alt: 'こじきでは、ひだりの めから たいようの かみ、みぎの めから つきの かみが うまれた',
    svg: `${face(160, 96, 2)}${sun(70, 50, 18)}<circle cx="252" cy="50" r="16" style="fill:${C.pale}"/>${A('M146 90L92 60')}${A('M174 90L232 60')}${T(70, 100, 'ひだりの め', 'tx-s')}${T(252, 100, 'みぎの め', 'tx-s')}
      ${cap('ひだりの めから たいようの かみ')}`,
  };
  F['tyo-w-sun'] = {
    alt: 'ふるい えいごの スンネは おんなの ことば。16せいきまで たいようを「かのじょ」と よんだ',
    svg: `${sun(80, 80, 30)}${T(80, 140, 'サン', 'tx')}${say(150, 40, 150, 40, 'かのじょ（16せいきまで）')}${T(226, 120, 'それから「かれ」', 'tx-s')}
      ${cap('えいごの たいようは もと おんなの ことば')}`,
  };
  F['tyo-w-sol'] = {
    alt: 'サン、ラテンごの ソル、ギリシャごの ヘーリオスは おなじ ねっこ。ソーラーは ソルから',
    svg: `<path d="M160 160V100M160 100L70 50M160 100L160 40M160 100L250 50" style="stroke:${C.brown};stroke-width:5;stroke-linecap:round;fill:none"/>${T(70, 40, 'サン', 'tx')}${T(160, 30, 'ソル', 'tx')}${T(250, 40, 'ヘーリオス', 'tx')}
      <rect x="196" y="118" width="70" height="40" style="fill:#4a6a8a"/><path d="M196 138H266M219 118V158M242 118V158" style="stroke:#9ab4c8;stroke-width:1.5"/>${T(232, 172 - 4, 'ソーラー', 'tx-s')}
      ${cap('おなじ ねっこの ことば')}`,
  };
  F['tyo-w-sunday'] = {
    alt: 'サンデーは「たいようの ひ」。ギリシャご、ラテンご、えいごへと うつされた',
    svg: `${flow(['ギリシャご', 'ラテンご', 'えいご'], 70, 60, 100, 36)}${cal(110, 110, 100, 56, 'サンデー')}${sun(160, 148, 8)}
      ${cap('どの ことばでも「たいようの ひ」')}`,
  };
  F['tyo-w-nichiyo'] = {
    alt: 'にちようびの「日」も たいよう',
    svg: `${cal(60, 30, 200, 120)}${['日', '月', '火', '水', '木', '金', '土'].map((c, i) => `<text x="${80 + i * 27}" y="80" text-anchor="middle" style="font-size:20px;fill:${i === 0 ? '#c9634e' : '#4a4a4a'}">${c}</text>`).join('')}<circle cx="80" cy="74" r="16" style="fill:none;stroke:${C.red};stroke-width:2"/>${sun(80, 120, 10)}
      ${cap('にちようびは たいようの ひ')}`,
  };
  F['tyo-w-look'] = {
    alt: 'カレンダーの ようびを みて、そらに ある ものの なまえを さがす',
    svg: `${cal(30, 30, 260, 110)}${['日', '月', '火', '水', '木', '金', '土'].map((c, i) => `<text x="${54 + i * 36}" y="84" text-anchor="middle" style="font-size:22px;fill:${i === 0 ? '#c9634e' : '#4a4a4a'}">${c}</text>`).join('')}<circle cx="54" cy="76" r="16" style="fill:none;stroke:${C.orange};stroke-width:2"/><circle cx="90" cy="76" r="16" style="fill:none;stroke:${C.orange};stroke-width:2"/>
      ${T(160, 122, 'サンデーと マンデー', 'tx-s')}${cap('にちと げつを さがそう')}`,
  };
})();
