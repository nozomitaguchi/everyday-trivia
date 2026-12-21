// すなばの絵（sbx- ぜんぶ：きほん・すなの つぶ・すなのしろ・せいけつ・れきし・ことば）。部品は figures-kit2.js。
// 色の約束：すな＝うすきいろと ちゃいろ、すなばの ふち＝はいいろ、みず＝みずいろ、ねこ＝だいだい、
// シート＝あお、きけん・ちゅうい＝あか、おひさま＝きいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, star, ng, ok, chip, bar, say, sun, drop } = window.AHA_KIT2;
  const SAND = '#ead7a4', SANDD = '#c9a96a', RIM = '#b8c0c3', SHEET = C.blue;
  const timeline = (events, alt) => { const gap = 46, h = 30 + events.length * gap;
    return { alt, box: `0 0 320 ${h}`, svg: `<path class="ln thin s-soft" d="M96 24V${h - 18}"/>` + events.map((e, i) => { const y = 34 + i * gap;
      return `${T(84, y + 5, e.y, 'tx', 'end')}<circle class="${e.c || 'yellow'}" cx="96" cy="${y}" r="7"/><circle class="ln thin" cx="96" cy="${y}" r="7"/>${T(112, e.t2 ? y - 2 : y + 5, e.t, 'tx-s', 'start')}${e.t2 ? T(112, y + 14, e.t2, 'tx-s', 'start') : ''}`; }).join('') }; };
  // ななめうえから みた すなば。x,y は ひだりうえ、w,h は おおきさ
  const pit = (x, y, w = 220, h = 90, o = {}) => `<g>
      <path d="M${x} ${y + h * 0.35}L${x + w * 0.12} ${y}H${x + w * 0.88}L${x + w} ${y + h * 0.35}V${y + h}H${x}Z" style="fill:${RIM}"/>
      <path d="M${x + 10} ${y + h * 0.35}L${x + w * 0.14} ${y + 8}H${x + w * 0.86}L${x + w - 10} ${y + h * 0.35}V${y + h - 10}H${x + 10}Z" style="fill:${o.sand || SAND}"/>
      ${o.sheet ? `<path d="M${x - 4} ${y + h * 0.35}L${x + w * 0.12 - 2} ${y - 4}H${x + w * 0.88 + 2}L${x + w + 4} ${y + h * 0.35}V${y + h - 6}H${x - 4}Z" style="fill:${SHEET};opacity:.85"/>` : ''}</g>`;
  const mound = (x, y, r = 30, col = SANDD) => `<path d="M${x - r} ${y}Q${x} ${y - r * 1.1} ${x + r} ${y}Z" style="fill:${col}"/>`;
  const bucket = (x, y, s = 1, col = C.red) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -20H14L10 6H-10Z" style="fill:${col}"/><path d="M-14 -20Q0 -38 14 -20" style="fill:none;stroke:${C.gray};stroke-width:2"/></g>`;
  const shovel = (x, y, s = 1, rot = -30) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-2.5" y="-34" width="5" height="26" rx="2" style="fill:${C.yellow}"/><path d="M-9 -10H9L6 8Q0 14 -6 8Z" style="fill:${C.blue}"/></g>`;
  const cat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="14" style="fill:${C.orange}"/><circle cx="22" cy="-14" r="11" style="fill:${C.orange}"/><path d="M14 -22L16 -32L22 -24M26 -24L31 -32L32 -20" style="fill:${C.orange}"/><circle cx="25" cy="-15" r="1.6" class="coal"/><path d="M-22 -2Q-36 -10 -32 -26" style="fill:none;stroke:${C.orange};stroke-width:4;stroke-linecap:round"/><path d="M-12 12V20M10 12V20" style="stroke:${C.orange};stroke-width:5;stroke-linecap:round"/></g>`;
  const grain = (x, y, r, col = SAND, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M${-r} 0L${-r * 0.4} ${-r * 0.9}L${r * 0.7} ${-r * 0.7}L${r} ${r * 0.2}L${r * 0.3} ${r * 0.9}L${-r * 0.8} ${r * 0.6}Z" style="fill:${col};stroke:#8a7650;stroke-width:1"/>`;
  const castle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-40" width="80" height="40" style="fill:${SANDD}"/><rect x="-24" y="-70" width="48" height="30" style="fill:${SANDD}"/>${[-40, -24, -8, 8, 24].map(v => `<rect x="${v}" y="-48" width="10" height="8" style="fill:${SANDD}"/>`).join('')}<rect x="-8" y="-22" width="16" height="22" rx="8" style="fill:#8a7650"/><path d="M0 -70V-90" style="stroke:#5b4636;stroke-width:2"/><path d="M0 -90L14 -85L0 -80Z" style="fill:${C.red}"/></g>`;
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 0Q0 -12 16 0Q0 12 -16 0Z" style="fill:#ffffff;stroke:#5b4636;stroke-width:2"/><circle r="5" style="fill:#5b4636"/></g>`;
  const cup = (x, y, fill, lbl) => `<path d="M${x - 24} ${y - 50}H${x + 24}L${x + 18} ${y}H${x - 18}Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x - 22} ${y - 34}H${x + 22}L${x + 18} ${y}H${x - 18}Z" style="fill:${fill}"/>${T(x, y + 20, lbl, 'tx-s')}`;
  const page = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>`;

  // =================== きほん ===================
  F['sandbox-basics'] = {
    alt: 'こうえんの すなば。ふちで かこまれた なかに すなが あって、バケツと シャベルで やまを つくって あそぶ',
    svg: `${pit(40, 70, 240, 100)}${mound(130, 140, 34)}${bucket(200, 140)}${shovel(236, 146)}
      ${cap('ふちで かこんだ すなの ばしょ')}`,
  };
  F['sbx-dic'] = {
    alt: 'じしょの「すなば」は、こうえんや うんどうじょうで すなを いれた ところ。こどもの すなあそびや、はばとびの ちゃくちに つかう',
    svg: `${pit(20, 60, 130, 70)}${kid(86, 96, 0.5)}${T(85, 160, 'すなあそび', 'tx-s')}
      ${pit(170, 100, 130, 40)}<path d="M180 70Q220 30 260 96" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>${T(235, 160, 'とんで ちゃくち', 'tx-s')}
      ${cap('あそぶ すなば と とぶ すなば')}`,
  };
  F['sbx-count'] = {
    alt: 'まちの こうえんの ゆうぐで 3ばんめに おおいのが すなば。49595（2019ねんど）',
    svg: `${bar(110, 40, 190, 26, C.blue, 'ブランコ', '')}${T(205, 58, '54384', 'tx-w')}
      ${bar(110, 80, 178, 26, C.orange, 'すべりだい', '')}${T(199, 98, '50992', 'tx-w')}
      ${bar(110, 120, 173, 26, SANDD, 'すなば', '')}${T(196, 138, '49595', 'tx-w')}
      <rect x="104" y="116" width="186" height="34" rx="6" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('すなばは 3ばんめに おおい')}`,
  };
  F['sbx-three'] = {
    alt: 'すべりだい・ブランコ・すなばの 3つは、むかし ほじょきんが でた ことも あって、こうえんに よく おかれた',
    svg: `${chip(64, 90, 'すべりだい', C.orange, 40)}${chip(160, 90, 'ブランコ', C.waterL, 40)}${chip(256, 90, 'すなば', SAND, 40)}
      ${T(160, 160, 'こうえんの「三しゅの じんぎ」', 'tx-s')}
      ${cap('むかしから こうえんに ある 3つ')}`,
  };
  F['sbx-kinder'] = {
    alt: '1886ねんの ながさきの ようちえんの にわの ずに すなばが あり、1956ねんの ようちえんの きまりにも すなあそびばが かかれた',
    svg: `${page(30, 40, 120, 110)}<rect x="62" y="80" width="56" height="34" rx="4" style="fill:${SAND};stroke:${C.brown};stroke-width:1.5"/>${T(90, 66, '1886', 'tx-s')}${T(90, 136, 'にわの ず', 'tx-s')}
      ${page(170, 40, 120, 110)}${T(230, 66, '1956', 'tx-s')}${T(230, 100, 'すなあそびば', 'tx-s')}${T(230, 136, 'えんの きまり', 'tx-s')}
      ${cap('ようちえんにも すなば')}`,
  };
  F['sbx-grain'] = {
    alt: 'すなは、こいしより ちいさく、どろより おおきい つぶ。2ミリから 16ぶんの 1ミリ',
    svg: `${grain(60, 96, 26, C.gray)}${T(60, 150, 'こいし', 'tx-s')}
      ${grain(160, 96, 12)}${grain(180, 104, 9, SANDD)}${T(170, 150, 'すな', 'tx')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${250 + (i % 3) * 8}" cy="${92 + Math.floor(i / 3) * 8}" r="2.2" style="fill:#8a7650"/>`).join('')}${T(258, 150, 'どろ', 'tx-s')}
      ${cap('こいしと どろの あいだの つぶ')}`,
  };
  F['sbx-cushion'] = {
    alt: 'すなは、ゆうぐから おちた ときの いたさを やわらげる ざいりょうの ひとつ。かたい じめんの かわりに なる',
    svg: `<rect x="30" y="130" width="120" height="34" style="fill:${C.gray}"/>${T(90, 152, 'かたい', 'tx-w')}${ng(90, 100, 16)}
      <rect x="170" y="130" width="120" height="34" style="fill:${SAND}"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${186 + i * 22}" cy="${142 + (i % 2) * 10}" r="3" style="fill:${SANDD}"/>`).join('')}${ok(230, 100, 16)}
      ${cap('すなは しょうげきを やわらげる')}`,
  };
  F['sbx-clean'] = {
    alt: 'よるは シートを かけて、ねこが すなばに はいらないように する',
    svg: `${pit(50, 80, 220, 90, { sheet: true })}${cat(80, 60, 0.8)}${ng(110, 46, 12)}
      ${cap('よるは シートで ふたを する')}`,
  };
  F['sbx-look'] = {
    alt: 'すなばの ふちの ざいりょうや、シート・さく・かんばんが あるかを みて、ふたつの こうえんで くらべる',
    svg: `${pit(14, 90, 140, 70)}${T(84, 180, 'こうえん A', 'tx-s')}${pit(166, 90, 140, 70, { sheet: true })}${T(236, 180, 'こうえん B', 'tx-s')}${eye(160, 50)}`,
  };

  // =================== すなの つぶ ===================
  F['sandbox-sand'] = {
    alt: 'すなを おおきく みると、すきとおった つぶ、しろい つぶ、くろい つぶ など いろいろな つぶが まざって いる',
    svg: `<circle cx="160" cy="92" r="76" style="fill:#fbf6e8;stroke:${C.gray};stroke-width:3"/>
      ${[[120, 60, 14, '#f2efe6'], [160, 70, 12, '#e9d9c0'], [196, 66, 10, '#ffffff'], [110, 100, 12, '#d8c49a'], [150, 106, 15, '#eee9dd'], [196, 104, 12, '#3f3a35'], [130, 136, 11, '#c79a7a'], [172, 138, 13, '#f2efe6'], [210, 132, 8, '#7b6c5a']].map(([x, y, r, c], i) => grain(x, y, r, c, i * 40)).join('')}
      ${cap('いろいろな つぶが まざって いる')}`,
  };
  F['sbx-size'] = {
    alt: 'つぶの おおきさで なまえが かわる。2ミリより おおきいと れき、2ミリから 16ぶんの 1ミリが すな、それより ちいさいと シルトや ねんど',
    svg: `<path d="M20 110H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[90, '2ミリ'], [230, '16ぶんの 1ミリ']].map(([x, s]) => `<path d="M${x} 100V120" style="stroke:#5b4636;stroke-width:2"/>${T(x, 140, s, 'tx-s')}`).join('')}
      ${T(50, 90, 'れき', 'tx')}${T(160, 90, 'すな', 'tx-b')}${T(268, 90, 'どろ', 'tx')}
      <rect x="90" y="104" width="140" height="12" style="fill:${SAND};opacity:.8"/>
      ${cap('つぶの おおきさで よびなが かわる')}`,
  };
  F['sbx-quartz'] = {
    alt: 'すなの つぶは、かぜや みずに つよい せきえいが おおく、ちょうせき、うんも、くろい じてっこう なども まじる',
    svg: `${grain(70, 90, 26, '#f2efe6')}${T(70, 140, 'せきえい', 'tx-s')}
      ${grain(140, 90, 20, '#e9c9b0', 30)}${T(140, 140, 'ちょうせき', 'tx-s')}
      <path d="M190 76L222 70L230 96L196 102Z" style="fill:#c9b98a;stroke:#8a7650;stroke-width:1"/>${T(210, 140, 'うんも', 'tx-s')}
      ${grain(272, 90, 16, '#3f3a35', 60)}${T(272, 140, 'じてっこう', 'tx-s')}
      ${cap('せきえいが いちばん おおい')}`,
  };
  F['sbx-rock'] = {
    alt: 'おおきな いわが、ながい あいだに くだけて こまかく なり、すなに なる',
    svg: `<path d="M20 140L44 70L96 60L116 140Z" style="fill:${C.gray}"/>${A('M124 104H146')}
      ${[0, 1, 2, 3].map(i => grain(170 + (i % 2) * 26, 92 + Math.floor(i / 2) * 26, 11, '#b8b2a6', i * 30)).join('')}${A('M214 104H236')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => grain(254 + (i % 4) * 12, 94 + Math.floor(i / 4) * 14, 5, SAND, i * 30)).join('')}
      ${T(68, 164, 'いわ', 'tx-s')}${T(184, 164, 'くだける', 'tx-s')}${T(272, 164, 'すな', 'tx-s')}
      ${cap('いわが くだけて すなに なる')}`,
  };
  F['sbx-kinds'] = {
    alt: 'とれる ばしょで、やまずな、かわずな、うみずな などと よぶ',
    svg: `<path d="M20 140L70 70L120 140Z" style="fill:${C.green}"/>${T(70, 164, 'やまずな', 'tx-s')}
      <path d="M130 120Q160 100 190 120T250 120" style="fill:none;stroke:${C.water};stroke-width:10"/>${T(190, 164, 'かわずな', 'tx-s')}
      <path d="M250 130Q270 116 300 130V146H250Z" style="fill:${C.water}"/>${T(276, 164, 'うみずな', 'tx-s')}
      ${cap('とれる ばしょで よびなが ちがう')}`,
  };
  F['sbx-repose'] = {
    alt: 'かわいた すなを うえから おとすと、やまの さかの かくどが 28どから 34どくらいで そろう。それより きゅうには つもらない',
    svg: `<path d="M60 160H260L160 92Z" style="fill:${SAND};stroke:${SANDD};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${160 + (i % 2) * 4}" cy="${30 + i * 14}" r="2.5" style="fill:${SANDD}"/>`).join('')}
      <path d="M226 160A66 66 0 0 0 220 138" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(270, 150, '28〜34ど', 'tx-s')}
      ${cap('さらさらの すなの やまの かくど')}`,
  };
  F['sbx-angular'] = {
    alt: 'つぶが おおきく、かどばって いる ほど、すなの やまは きゅうに つもる',
    svg: `<path d="M20 150H140L80 112Z" style="fill:${SAND}"/>${[0, 1, 2].map(i => `<circle cx="${60 + i * 20}" cy="136" r="5" style="fill:${SANDD}"/>`).join('')}${T(80, 176, 'まるい つぶ', 'tx-s')}
      <path d="M180 150H300L240 86Z" style="fill:${SAND}"/>${[0, 1, 2].map(i => grain(220 + i * 20, 134, 7, SANDD, i * 40)).join('')}${T(240, 176, 'かどばった つぶ', 'tx-s')}`,
  };
  F['sbx-magnet'] = {
    alt: 'すなに まじる くろい つぶ「じてっこう」は、じしゃくの もとに なる いし。すなの なかにも ある',
    svg: `${pit(30, 90, 140, 70)}${[0, 1, 2, 3, 4].map(i => `<circle cx="${70 + i * 16}" cy="${130 + (i % 2) * 8}" r="3" style="fill:#3f3a35"/>`).join('')}
      <rect x="200" y="70" width="70" height="26" rx="4" style="fill:${C.red}"/><rect x="235" y="70" width="35" height="26" rx="4" style="fill:${C.blue}"/>${T(218, 88, 'N', 'tx-w')}${T(252, 88, 'S', 'tx-w')}
      ${T(235, 130, 'じしゃくの なかま', 'tx-s')}
      ${cap('くろい つぶは じてっこう')}`,
  };
  F['sbx-sand-look'] = {
    alt: 'くろい かみの うえに すなを すこし ひろげて、むしめがねで つぶの いろや かたちを くらべる',
    svg: `<rect x="40" y="70" width="180" height="100" rx="6" style="fill:#3a3835"/>
      ${[[70, 100, '#f2efe6'], [100, 130, '#e9c9b0'], [130, 96, '#ffffff'], [160, 140, '#c9b98a'], [190, 110, '#f2efe6'], [120, 150, '#d8c49a']].map(([x, y, c], i) => grain(x, y, 6, c, i * 30)).join('')}
      <circle cx="240" cy="70" r="34" style="fill:${C.waterL};opacity:.6;stroke:${C.gray};stroke-width:4"/><path d="M264 94L296 126" style="stroke:${C.brown};stroke-width:9;stroke-linecap:round"/>
      ${cap('くろい かみの うえで みる')}`,
  };

  // =================== すなの しろ（しくみ） ===================
  F['sandbox-castle'] = {
    alt: 'しめった すなで つくった すなの しろ。かわいた すなでは この かたちは つくれない',
    svg: `${pit(30, 96, 260, 70)}${castle(160, 140, 1)}${bucket(260, 140, 0.8, C.blue)}
      ${cap('しめった すなで しろが たつ')}`,
  };
  F['sbx-dry'] = {
    alt: 'かわいた すなは、さらさら ながれて、やまの かたちに しか ならない',
    svg: `${mound(90, 150, 50, SAND)}${A('M60 60Q80 80 84 104')}<path d="M70 40H110L102 60H78Z" style="fill:${C.red}"/>${T(90, 172, 'かわいた すな', 'tx-s')}
      ${castle(232, 150, 0.8)}${T(232, 172, 'しめった すな', 'tx-s')}
      ${cap('かわいた すなは くずれる')}`,
  };
  F['sbx-bridge'] = {
    alt: 'しめった すなでは、つぶと つぶの あいだに、みずの ちいさな はしが かかって いる',
    svg: `<circle cx="110" cy="96" r="44" style="fill:${SAND};stroke:#8a7650;stroke-width:1.5"/><circle cx="210" cy="96" r="44" style="fill:${SAND};stroke:#8a7650;stroke-width:1.5"/>
      <path d="M148 74Q160 90 172 74V118Q160 102 148 118Z" style="fill:${C.water}"/>
      ${T(160, 160, 'みずの はし', 'tx-s')}${A('M160 150V124')}
      ${cap('つぶの あいだに みずの はし')}`,
  };
  F['sbx-pull'] = {
    alt: 'みずの はしの まがった おもては、りょうがわの つぶを ひきよせる。だから つぶどうしが くっつく',
    svg: `<circle cx="100" cy="96" r="44" style="fill:${SAND};stroke:#8a7650;stroke-width:1.5"/><circle cx="220" cy="96" r="44" style="fill:${SAND};stroke:#8a7650;stroke-width:1.5"/>
      <path d="M138 70Q160 92 182 70V122Q160 100 138 122Z" style="fill:${C.water}"/>
      ${A('M60 96H84')}${A('M260 96H236')}
      ${cap('みずが つぶを ひきよせる')}`,
  };
  F['sbx-1pct'] = {
    alt: 'すなの つよさは、みずが すなの 100ぶんの 1くらいの ときに いちばん つよい',
    svg: `<path d="M40 160H290M40 160V40" style="stroke:${C.gray};stroke-width:2"/>
      <path d="M40 156Q70 60 100 56Q160 70 280 100" style="fill:none;stroke:${C.green};stroke-width:4"/>
      <path d="M100 56V160" style="stroke:${C.red};stroke-width:1.5;stroke-dasharray:4 4"/>${T(100, 174, 'みず すこし', 'tx-s')}
      ${T(250, 174, 'みず おおい', 'tx-s')}${T(36, 34, 'つよさ', 'tx-s', 'start')}
      ${cap('みずは ほんの すこしで いい')}`,
  };
  F['sbx-tall'] = {
    alt: 'すなの はしらは、ふとい ほど たかく できる。はんけい 20センチなら やく 2.5メートル',
    svg: `${ground2()}<rect x="70" y="120" width="20" height="40" style="fill:${SANDD}"/>${T(80, 180, 'ほそい', 'tx-s')}
      <rect x="180" y="34" width="70" height="126" style="fill:${SANDD}"/>${T(215, 180, 'ふとい', 'tx-s')}
      <path d="M270 34V160" style="stroke:${C.red};stroke-width:1.5"/>${T(270, 26, 'たかい', 'tx-s')}`,
  };
  function ground2() { return `<path d="M20 160H300" style="stroke:${C.brown};stroke-width:3"/>`; }
  F['sbx-frog'] = {
    alt: 'カエルの ゆびも、うすい みずで ガラスに くっつく。すなの しろと おなじ「ぬれて くっつく」 なかま',
    svg: `<rect x="40" y="40" width="110" height="120" rx="4" style="fill:${C.waterL};opacity:.7;stroke:${C.gray};stroke-width:2"/>
      <ellipse cx="96" cy="100" rx="24" ry="30" style="fill:${C.green}"/>${[[70, 74], [122, 74], [70, 128], [122, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:#5fae86"/>`).join('')}
      ${castle(238, 150, 0.8)}
      ${cap('どちらも みずで くっつく')}`,
  };
  F['sbx-castle-look'] = {
    alt: 'カップに かわいた すな、すこし しめった すな、びしょびしょの すなを いれて、ひっくりかえして どれが かたちを たもつか くらべる',
    svg: `${cup(70, 130, SAND, 'かわいた')}${cup(160, 130, SANDD, 'しめった')}${cup(250, 130, '#a88a55', 'びしょびしょ')}${T(160, 54, 'どれが かたちを たもつ？', 'tx')}`,
  };

  // =================== せいけつ（ひみつ） ===================
  F['sandbox-hygiene'] = {
    alt: 'よるの あいだ、すなばに あおい シートを かけて ある',
    svg: `${pit(40, 80, 240, 100, { sheet: true })}<path d="M60 90L60 76M260 90L260 76" style="stroke:${C.gray};stroke-width:3"/>
      ${cap('すなばに シートを かける')}`,
  };
  F['sbx-cat'] = {
    alt: 'ねこなどの ふんに ふくまれる きせいちゅうや だいちょうきんで、すなが よごれる ことが ある',
    svg: `${pit(30, 100, 200, 70)}${cat(120, 88, 0.9)}<ellipse cx="190" cy="140" rx="10" ry="6" style="fill:#7b5a3a"/>
      ${[0, 1, 2].map(i => `<circle cx="${250 + i * 16}" cy="${80 + (i % 2) * 12}" r="5" style="fill:none;stroke:${C.red};stroke-width:2"/>`).join('')}${T(266, 120, 'きせいちゅう', 'tx-s')}
      ${cap('ねこの ふんで よごれる ことも')}`,
  };
  F['sbx-sheet'] = {
    alt: 'ねこなどが はいりにくい つくりに して、よるは シートで おおう',
    svg: `${pit(40, 90, 240, 80, { sheet: true })}<path d="M34 90V60H286V90" style="fill:none;stroke:${C.gray};stroke-width:3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${60 + i * 36} 60V90" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${cap('さくと シートで まもる')}`,
  };
  F['sbx-remove'] = {
    alt: 'どうぶつの ふんや にょうを みつけたら、すぐに とりのぞく',
    svg: `${pit(30, 100, 180, 70)}<ellipse cx="120" cy="136" rx="10" ry="6" style="fill:#7b5a3a"/>${adult(250, 40, 0.8, { shirt: C.yellow })}<path d="M226 100L140 130" style="stroke:${C.gray};stroke-width:4"/>
      ${cap('みつけたら すぐ とりのぞく')}`,
  };
  F['sbx-dig'] = {
    alt: 'すなばを ときどき ほりおこして、すな ぜんたいに おひさまを あてて しょうどくする',
    svg: `${pit(30, 100, 260, 70, { sand: SANDD })}${mound(100, 150, 30, SAND)}${mound(200, 150, 30, SAND)}${shovel(150, 140, 1.4, 20)}${sun(260, 46, 16)}
      ${[0, 1].map(i => A(`M${236 - i * 50} ${64 + i * 6}L${206 - i * 50} ${110}`)).join('')}
      ${cap('ほりおこして ひに あてる')}`,
  };
  F['sbx-wash'] = {
    alt: 'すなばで あそんだ あとは、せっけんを つかって ながれる みずで てを あらう',
    svg: `<path d="M120 40H200V60H170V80" style="fill:none;stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${drop(170, 98, 1.2)}${drop(166, 118, 1)}
      <ellipse cx="160" cy="146" rx="40" ry="14" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<circle cx="${132 + i * 18}" cy="${136 - (i % 2) * 6}" r="6" style="fill:#ffffff;stroke:${C.waterL};stroke-width:1.5"/>`).join('')}
      ${cap('せっけんで てを あらう')}`,
  };
  F['sbx-toxo'] = {
    alt: 'ねこの ふんの なかの ちいさな たまごのような もの（オーシスト）は、でてから やく 24じかんで うつる ちからを もつ。だから ふんは まいにち かたづける',
    svg: `${cat(80, 100, 1)}<ellipse cx="128" cy="124" rx="10" ry="6" style="fill:#7b5a3a"/>${A('M150 120H186')}
      <circle cx="250" cy="96" r="34" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M250 96V70M250 96L270 106" style="stroke:#5b4636;stroke-width:3;stroke-linecap:round"/>${T(250, 150, 'やく 24じかん', 'tx-s')}
      ${cap('ふんは はやく かたづける')}`,
  };
  F['sbx-check'] = {
    alt: 'こうえんの ひびの てんけんでは、すなばの せいけつさも みる',
    svg: `${pit(20, 100, 170, 70)}${adult(250, 40, 0.8, { shirt: C.yellow })}<rect x="270" y="84" width="30" height="36" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M276 96h18M276 106h18" style="stroke:${C.gray};stroke-width:1.5"/>
      ${cap('すなばの せいけつさも てんけん')}`,
  };
  F['sbx-us'] = {
    alt: 'アメリカでは 20せいきの おわりごろ、すなばが「びょうきの もと」と いわれ、こうえんの すなばが へった',
    svg: `${pit(40, 90, 110, 60)}${ng(95, 66, 14)}${A('M160 120H190')}
      ${pit(200, 90, 100, 60, { sand: '#cfd6d8' })}${T(250, 172, 'すなばが へる', 'tx-s')}${T(95, 172, 'びょうきの もと？', 'tx-s')}`,
  };
  F['sbx-clean-look'] = {
    alt: 'こうえんの すなばに シートや さく、ちゅういの かんばんが あるかを みる。あそんだ あとに てを あらう ばしょも さがす',
    svg: `${pit(20, 100, 170, 70, { sheet: true })}<rect x="220" y="60" width="80" height="44" rx="5" style="fill:#ffffff;stroke:${C.green};stroke-width:3"/>${T(260, 87, 'ちゅうい', 'tx-s')}<path d="M260 104V150" style="stroke:${C.gray};stroke-width:4"/>${eye(106, 60)}
      ${cap('シートや かんばんを さがす')}`,
  };

  // =================== れきし ===================
  F['sandbox-history'] = {
    alt: 'むかしの アメリカの すなの やま。こどもたちが すなを ほって あそび、おとなが みまもる',
    svg: `${mound(150, 160, 80, SAND)}${kid(110, 90, 0.6)}${kid(190, 94, 0.6, { shirt: C.green, hair: 'pony' })}${adult(270, 60, 0.75, { shirt: C.purple })}
      ${cap('すなの やまで あそぶ')}`,
  };
  F['sbx-h-kg'] = {
    alt: 'すなあそびは、19せいきの ドイツの ようちえんで へやの なかから はじまり、そとの すなの やまや にわへ ひろがった',
    svg: `<rect x="30" y="60" width="120" height="90" rx="4" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/><rect x="50" y="110" width="80" height="20" style="fill:${SAND};stroke:${C.brown};stroke-width:1.5"/>${T(90, 86, 'へやの なか', 'tx-s')}
      ${A('M158 104H182')}${mound(246, 150, 54, SAND)}${T(246, 86, 'そとへ', 'tx-s')}
      ${cap('ドイツの ようちえんから')}`,
  };
  F['sbx-h1884'] = {
    alt: '1884ねん、アメリカ ボストンの いしゃ ザクシェフスカが ドイツの ベルリンで、こうえんの すなの やまで あそぶ こどもを みた',
    svg: `${adult(64, 50, 0.9, { shirt: C.purple, hair: 'pony' })}${say(110, 34, 90, 32, '', 90, 70)}${T(155, 55, 'いいね！', 'tx-s')}
      ${mound(240, 160, 60, SAND)}${kid(220, 100, 0.5)}${kid(260, 104, 0.5, { shirt: C.green })}
      ${T(240, 186, 'ベルリンの こうえん', 'tx-s')}`,
  };
  F['sbx-h-why'] = {
    alt: 'そのころの アメリカの まちは、こうじょうが ふえ、すまいが せまく わるく、こどもが のびのび あそべる ばしょが たりなかった',
    svg: `<rect x="30" y="50" width="60" height="110" style="fill:${C.gray}"/><path d="M50 50V24" style="stroke:${C.gray};stroke-width:10"/>${[0, 1, 2].map(i => `<rect x="${100 + i * 40}" y="${70 - i * 6}" width="34" height="${90 + i * 6}" style="fill:#b9a48a"/>`).join('')}
      ${kid(256, 96, 0.55)}${T(256, 166, 'あそぶ ばしょは？', 'tx-s')}
      ${cap('こうじょうと せまい いえ')}`,
  };
  F['sbx-h1885'] = {
    alt: '1885ねん、ボストンの パーメンター どおりの こどもの ための しせつの にわに、おおきな すなの やまが おかれた。なつの あいだ しゅう3かい、15にんほどが かよった',
    svg: `<rect x="20" y="40" width="280" height="130" rx="6" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/>
      ${mound(120, 150, 70, SAND)}${kid(96, 96, 0.45)}${kid(140, 98, 0.45, { shirt: C.green })}${adult(240, 64, 0.7, { shirt: C.purple })}
      ${T(240, 160, 'みまもる ひと', 'tx-s')}
      ${cap('1885ねん ボストンの すなの やま')}`,
  };
  F['sbx-h1889'] = {
    alt: '1889ねんまでに ボストンに 21の すなの あそびばが できた。1894ねん プロビデンス、1898ねん クリーブランドなどへ ひろがった',
    svg: `${Array.from({ length: 21 }, (_, i) => `<path transform="translate(${40 + (i % 7) * 40} ${60 + Math.floor(i / 7) * 36})" d="M-14 10Q0 -12 14 10Z" style="fill:${SANDD}"/>`).join('')}
      ${T(160, 32, '1889ねんまでに 21', 'tx')}
      ${cap('ほかの まちにも ひろがる')}`,
  };
  F['sbx-h1891'] = {
    alt: '1891ねん、ボストンの こうえんに はじめて こうきょうの あそびば「チャールズバンク」が できた',
    svg: `${pit(40, 90, 150, 70)}<path d="M230 160V70M290 160V70M230 70H290" style="stroke:${C.blue};stroke-width:5"/><path d="M250 70V130M270 70V130" style="stroke:${C.gray};stroke-width:2"/><rect x="244" y="130" width="32" height="6" style="fill:${C.brown}"/>
      ${cap('1891ねん こうえんの あそびば')}`,
  };
  F['sbx-h1888'] = {
    alt: '1888ねん、しんりがくしゃの スタンレー・ホールが、すなで あそぶ 2にんの おとこのこを しらべた',
    svg: `${mound(110, 160, 70, SAND)}${kid(90, 104, 0.5)}${kid(132, 106, 0.5, { shirt: C.green })}${adult(250, 54, 0.8, { shirt: C.gray })}<rect x="264" y="96" width="30" height="36" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>
      ${cap('1888ねん すなあそびを しらべる')}`,
  };
  F['sbx-h-decline'] = {
    alt: '20せいきの おわりには、どうぶつの ふんの ばいきんや きせいちゅうを しんぱいされ、アメリカの こうえんの すなばは へった',
    svg: `${pit(60, 90, 200, 70, { sand: '#d9d4c4' })}${cat(130, 82, 0.7)}${ng(220, 70, 16)}
      ${cap('しんぱいされて へった')}`,
  };
  F['sbx-timeline'] = timeline([
    { y: '1884', t: 'ザクシェフスカが ベルリンで みる' },
    { y: '1885', t: 'ボストンに すなの やま', c: 'orange' },
    { y: '1886', t: 'ながさきの ようちえんに すなば' },
    { y: '1889', t: 'ボストンに 21かしょ', c: 'orange' },
    { y: '1891', t: 'えいごの sandbox が あそびばに' },
    { y: '1956', t: 'ようちえんの きまりに すなあそびば', c: 'orange' },
  ], 'すなばの れきし。1884ねん ベルリンで みる、1885ねん ボストン、1886ねん ながさき、1889ねん 21かしょ、1891ねん えいごの sandbox、1956ねん ようちえんの きまり');
  F['sbx-hist-look'] = {
    alt: 'すなばの ふちが なにで できて いるか（コンクリート、き、いし）、かたちが しかくか まるかを、いくつかの こうえんで くらべる',
    svg: `${pit(14, 80, 90, 60)}${T(59, 162, 'しかく', 'tx-s')}<ellipse cx="160" cy="114" rx="46" ry="26" style="fill:${RIM}"/><ellipse cx="160" cy="114" rx="38" ry="20" style="fill:${SAND}"/>${T(160, 162, 'まる', 'tx-s')}
      ${pit(216, 80, 90, 60, {})}<path d="M216 140H306" style="stroke:${C.brown};stroke-width:8"/>${T(261, 162, 'きの ふち', 'tx-s')}
      ${cap('かたちと ふちを くらべる')}`,
  };

  // =================== ことば ===================
  F['sandbox-words'] = {
    alt: '「すなば」は「すな」と「ば（ばしょ）」を あわせた ことば',
    svg: `${T(70, 90, 'すな', 'tx-b')}${T(120, 90, '＋', 'tx-b')}${T(160, 90, 'ば', 'tx-b')}${pit(196, 70, 110, 60)}
      ${cap('すな ＋ ば')}`,
  };
  F['sbx-w1275'] = {
    alt: '1275ねんの『名語記』に「いさごを すなと なづく」と ある。これが いちばん ふるい れい',
    svg: `${page(60, 36, 200, 120)}${T(160, 70, '1275ねん', 'tx-s')}${T(160, 104, 'いさごを すなと', 'tx')}${T(160, 128, 'なづく', 'tx')}
      ${cap('すなの いちばん ふるい れい')}`,
  };
  F['sbx-wisago'] = {
    alt: 'むかしは すなの ことを「いさご」「まさご」「すなご」とも よんだ',
    svg: `${chip(70, 90, 'いさご', SAND, 40)}${chip(160, 90, 'まさご', SAND, 40)}${chip(250, 90, 'すなご', SAND, 40)}
      ${cap('むかしの すなの よびかた')}`,
  };
  F['sbx-wsu'] = {
    alt: '「しらす」や「すばしり」の「す」と、「すな」の「す」が おなじ ねっこかは、まだ わかって いない',
    svg: `${T(80, 80, 'しらす', 'tx')}${T(80, 110, 'すばしり', 'tx')}${T(240, 94, 'すな', 'tx-b')}${T(160, 98, '？', 'tx-b')}
      ${cap('「す」は おなじ？ わかって いない')}`,
  };
  F['sbx-wsha'] = {
    alt: 'かんじの「砂」は「沙」より すこし つぶが あらい ものを さす',
    svg: `${T(100, 96, '砂', 'tx-b')}${grain(100, 130, 10)}${grain(118, 136, 8)}${T(220, 96, '沙', 'tx-b')}${[0, 1, 2, 3].map(i => `<circle cx="${208 + i * 8}" cy="134" r="2.5" style="fill:${SANDD}"/>`).join('')}
      ${cap('砂は すこし あらい つぶ')}`,
  };
  F['sbx-wmean'] = {
    alt: '「すなば」には、すなの おおい ところ、すなを とる ところ、こうえんや こうていの すなあそびや はばとびの ばしょ の いみが ある',
    svg: `${chip(64, 90, 'すなち', SAND, 40)}${chip(160, 90, 'とる', C.grayL, 40)}${chip(256, 90, 'あそぶ', C.waterL, 40)}
      ${T(64, 150, 'すなの おおい ところ', 'tx-s')}${T(160, 150, 'すなを とる', 'tx-s')}${T(256, 150, 'すなあそび', 'tx-s')}
      ${cap('3つの「すなば」')}`,
  };
  F['sbx-wsoba'] = {
    alt: 'そばやの「すなば」は、きょうほうの ころ（1716〜1736ねん）、おおさかの「すなば」と よばれた ところの そばやが もとと される',
    svg: `<rect x="80" y="70" width="160" height="90" style="fill:#f3ead2;stroke:${C.brown};stroke-width:2"/><path d="M70 70L160 34L250 70Z" style="fill:${C.brown}"/>
      <rect x="124" y="80" width="72" height="70" style="fill:${C.blue}"/>${T(160, 112, 'すなば', 'tx-w')}
      ${cap('おおさか うまれの そばやの なまえ')}`,
  };
  F['sbx-wsand'] = {
    alt: 'えいごの sand は むかしの えいごから。ドイツごの Sand、オランダごの zand、ギリシャごの psammos と なかま',
    svg: `${T(160, 50, 'sand', 'tx-b')}${A('M140 60L80 96')}${A('M160 62V96')}${A('M180 60L240 96')}
      ${T(70, 120, 'Sand', 'tx')}${T(70, 140, 'ドイツ', 'tx-s')}${T(160, 120, 'zand', 'tx')}${T(160, 140, 'オランダ', 'tx-s')}${T(250, 120, 'psammos', 'tx')}${T(250, 140, 'ギリシャ', 'tx-s')}
      ${cap('すなの ことばの なかま')}`,
  };
  F['sbx-wbox'] = {
    alt: 'sandbox は、1570ねんだいに すなを ふりかける あなの あいた どうぐ、1680ねんだいに すなを いれる はこ、1891ねんまでに こどもの すなばの いみに なった',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>
      ${[[60, '1570ねんだい', 'ふりかける どうぐ'], [160, '1680ねんだい', 'すなの はこ'], [262, '1891', 'こどもの すなば']].map(([x, y, s]) => `<circle cx="${x}" cy="100" r="7" style="fill:${SANDD}"/>${T(x, 80, y, 'tx-s')}${T(x, 128, s, 'tx-s')}`).join('')}
      ${cap('sandbox の いみの うつりかわり')}`,
  };
  F['sbx-wloco'] = {
    alt: '1849ねんまでに、きかんしゃの sandbox は、ぬれた レールで しゃりんが すべる ときに すなを まく そうちの こと',
    svg: `<path d="M20 160H300" style="stroke:${C.gray};stroke-width:5"/>
      <rect x="60" y="80" width="160" height="56" rx="6" style="fill:#3f3a35"/><rect x="200" y="50" width="40" height="86" rx="4" style="fill:#3f3a35"/><rect x="100" y="60" width="30" height="20" rx="4" style="fill:${SANDD}"/>${T(115, 52, 'すな', 'tx-s')}
      <circle cx="100" cy="144" r="16" style="fill:${C.gray}"/><circle cx="180" cy="144" r="16" style="fill:${C.gray}"/>
      <path d="M115 80L96 156" style="stroke:${SANDD};stroke-width:3;stroke-dasharray:3 4"/>
      ${cap('すべる しゃりんに すなを まく')}`,
  };
  F['sbx-wlook'] = {
    alt: 'まちで「すなば」と いう なまえの そばやや、こうえんの かんばんを さがして みる',
    svg: `<rect x="30" y="60" width="120" height="40" rx="4" style="fill:${C.blue}"/>${T(90, 86, 'すなば', 'tx-w')}${T(90, 130, 'そばや', 'tx-s')}
      <rect x="180" y="60" width="110" height="40" rx="5" style="fill:#ffffff;stroke:${C.green};stroke-width:3"/>${T(235, 86, 'すなば', 'tx-s')}<path d="M235 100V150" style="stroke:${C.gray};stroke-width:4"/>${T(235, 170, 'こうえん', 'tx-s')}
      ${cap('「すなば」の なまえを さがす')}`,
  };
})();
