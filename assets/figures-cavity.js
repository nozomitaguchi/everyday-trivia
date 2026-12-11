// むしば: しこうの さいきんが さとうから さんを だす → さんで はが とける（だっかい）→ つばが なおす（さいせっかいか）→ つなひき。
// 色の約束：は＝しろ、エナメルしつ＝うすい みずいろの ふち、さいきん＝オレンジ、さとう＝しろい かく、さん＝むらさき、つば＝みずいろ、むしばの あな＝こげちゃ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { tooth: '#ffffff', enamel: '#dbeef3', bug: '#e09d62', acid: '#8f83bf', spit: '#8fb8d0', hole: '#7a5a3e', gum: '#e3aab2', sugar: '#f4f4f4' };

  // おくばの かたち（よこから）。hole: あなの おおきさ 0〜3
  const molar = (x, y, s = 1, hole = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-36 -40Q-30 -52 -18 -44Q-8 -54 0 -44Q8 -54 18 -44Q30 -52 36 -40L34 6Q30 20 22 20L16 60Q12 66 8 60L4 24H-4L-8 60Q-12 66 -16 60L-22 20Q-30 20 -34 6Z" style="fill:${C.tooth};stroke:#9aa5a9;stroke-width:1.5"/>
      <path d="M-34 -36Q-30 -46 -18 -40Q-8 -48 0 -40Q8 -48 18 -40Q30 -46 34 -36" style="fill:none;stroke:${C.enamel};stroke-width:5"/>
      ${hole >= 1 ? `<path d="M-6 -44Q0 ${-44 + hole * 8} 6 -44Z" style="fill:${C.hole}"/>` : ''}
      ${hole >= 2 ? `<path d="M-8 -44Q-6 ${-44 + hole * 12} 0 ${-44 + hole * 13}Q6 ${-44 + hole * 12} 8 -44Z" style="fill:${C.hole}"/>` : ''}
      </g>`;
  const gumLine = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" rx="10" style="fill:${C.gum}"/>`;
  const bug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="8" ry="6" style="fill:${C.bug}"/><circle cx="-3" cy="-1" r="1.2" class="coal"/><circle cx="3" cy="-1" r="1.2" class="coal"/></g>`;
  const sugar = (x, y, r = 5) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="1" transform="rotate(20 ${x} ${y})" style="fill:${C.sugar};stroke:#9aa5a9;stroke-width:1"/>`;
  const acid = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.acid}"/>`;
  const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10Q8 0 6 5A6 6 0 0 1 -6 5Q-8 0 0 -10Z" style="fill:${C.spit}"/>`;
  // うえから みた おくば
  const topMolar = (x, y, s = 1, dirt = false) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-36" width="80" height="72" rx="26" style="fill:${C.tooth};stroke:#9aa5a9;stroke-width:1.5"/>
      <path d="M-24 -2Q0 6 24 -2M0 -26Q-4 0 0 26M-20 -20L-6 -4M20 18L6 4" style="fill:none;stroke:#8c979b;stroke-width:3;stroke-linecap:round"/>
      ${dirt ? `<path d="M-24 -2Q0 6 24 -2M0 -26Q-4 0 0 26" style="fill:none;stroke:${C.hole};stroke-width:3;stroke-dasharray:3 5"/>` : ''}</g>`;

  F['teeth-cavity'] = {
    alt: 'おくばの うえに くろっぽい あなが あいて いる。むしばは どうして できるの？',
    svg: `${gumLine(160, 120, 140)}${molar(160, 100, 1.2, 2)}
      ${T(160, 192, 'どうして あなが あくの？', 'tx')}`,
  };

  F['tc-plaque'] = {
    alt: 'はの ひょうめんに ついた しろい よごれ（しこう）を おおきく すると、さいきんが たくさん かたまって いる',
    svg: `${gumLine(80, 120, 100)}${molar(80, 100, 1)}
      <path d="M50 70Q62 58 74 64" style="fill:none;stroke:#f0e2b0;stroke-width:8;stroke-linecap:round"/>
      <circle cx="230" cy="80" r="56" style="fill:#fff9e8;stroke:#9aa5a9"/>${L('M78 62L176 70')}
      ${[[205, 62], [228, 56], [252, 66], [212, 88], [238, 84], [262, 92], [224, 110], [248, 112]].map(([x, y]) => bug(x, y)).join('')}
      ${T(230, 160, 'しこう＝さいきんの かたまり', 'tx-s')}
      ${T(160, 192, 'はに さいきんが くっつく', 'tx')}`,
  };

  F['tc-acid'] = {
    alt: 'さいきんが さとうを たべて、すっぱい さんを だす',
    svg: `${sugar(60, 90, 9)}${sugar(84, 72, 7)}${A('M104 86H138')}
      ${bug(170, 86, 2.2)}${A('M206 86H240')}
      ${acid(262, 74, 6)}${acid(282, 92, 6)}${acid(264, 104, 6)}
      ${T(72, 130, 'さとう', 'tx-s')}${T(170, 130, 'さいきん', 'tx-s')}${T(272, 130, 'さん', 'tx-s')}
      ${T(160, 180, 'さとうから さんを つくる', 'tx')}`,
  };

  F['tc-three'] = {
    alt: 'むしばの もとは みっつ。はの しつ、さいきん、さとう。みっつが かさなると むしばが できやすい',
    svg: `<circle cx="120" cy="76" r="50" style="fill:#dbeef3;opacity:.8"/><circle cx="200" cy="76" r="50" style="fill:#f6d6b4;opacity:.8"/><circle cx="160" cy="128" r="50" style="fill:#e8e2f4;opacity:.8"/>
      ${T(100, 64, 'はの しつ', 'tx-s')}${T(220, 64, 'さいきん', 'tx-s')}${T(160, 160, 'さとう', 'tx-s')}
      ${T(160, 98, 'むしば', 'tx')}
      ${T(160, 196, 'みっつが そろうと できやすい', 'tx-s')}`,
  };

  F['tc-demineral'] = {
    alt: 'エナメルしつの けっしょうの つぶが、さんで ばらばらに とけだす。これが だっかい',
    svg: `<rect x="40" y="70" width="240" height="70" style="fill:${C.enamel}"/>
      ${[...Array(24)].map((_, i) => `<rect x="${48 + (i % 12) * 19}" y="${78 + Math.floor(i / 12) * 28}" width="14" height="22" rx="3" style="fill:#ffffff;stroke:#9ec3cf"/>`).join('')}
      ${[100, 140, 180].map(x => `${acid(x, 46, 6)}${A(`M${x} 54V70`)}`).join('')}
      <rect x="124" y="64" width="14" height="14" rx="3" style="fill:#ffffff;stroke:#9ec3cf;opacity:.6" transform="rotate(25 131 71)"/>
      ${T(232, 50, 'さん', 'tx-s')}${T(160, 160, 'エナメルしつ', 'tx-s')}
      ${T(160, 192, 'さんで とける＝だっかい', 'tx')}`,
  };

  F['tc-ph55'] = {
    alt: 'くちの なかの すっぱさの めもり。7が まんなか。5.5より すっぱく なると、はが とけはじめる',
    svg: `<rect x="40" y="30" width="30" height="76" rx="6" style="fill:#cde2e8"/><rect x="40" y="106" width="30" height="54" rx="6" style="fill:#c9a6d9"/>
      ${T(84, 54, '7 まんなか', 'tx-s', 'start')}${L('M70 50H82')}
      <path d="M30 106H290" style="stroke:#c9634e;stroke-width:2.5;stroke-dasharray:6 4"/>${T(84, 100, '5.5', 'tx-b', 'start')}
      ${T(140, 128, 'ここより すっぱいと とける', 'tx-s', 'start')}
      ${T(84, 156, 'すっぱい', 'tx-s', 'start')}
      ${T(160, 192, 'すっぱさの めもり', 'tx')}`,
  };

  F['tc-saliva'] = {
    alt: 'つばが さんを よわめ、つばの なかの カルシウムが とけた ところを うめて なおす。これが さいせっかいか',
    svg: `<rect x="40" y="90" width="240" height="56" style="fill:${C.enamel}"/>
      ${[...Array(12)].map((_, i) => `<rect x="${48 + i * 19}" y="98" width="14" height="22" rx="3" style="fill:#ffffff;stroke:#9ec3cf"/>`).join('')}
      ${drop(90, 50, 1.6)}${drop(150, 40, 1.6)}${drop(220, 52, 1.6)}
      ${[120, 180].map(x => `<circle cx="${x}" cy="70" r="5" style="fill:#f0e2b0;stroke:#b0835a"/>${A(`M${x} 77V92`)}`).join('')}
      ${T(24, 82, 'カルシウム', 'tx-s', 'start')}
      ${T(160, 168, 'つばが なおす', 'tx')}${T(160, 190, '＝さいせっかいか', 'tx-s')}`,
  };

  F['tc-tug'] = {
    alt: 'つなひき。ひだりは さん（とかす）、みぎは つば（なおす）。とかす ほうが かちつづけると むしば',
    svg: `<path d="M40 100H280" style="stroke:#b0835a;stroke-width:5"/>
      <path d="M160 86V114" style="stroke:#c9634e;stroke-width:3"/>
      ${acid(60, 100, 18)}${T(60, 106, 'さん', 'tx-w')}
      ${drop(260, 104, 3)}${T(260, 112, 'つば', 'tx-s')}
      ${T(60, 146, 'とかす', 'tx-s')}${T(260, 146, 'なおす', 'tx-s')}
      ${T(160, 186, 'とける と なおる の つなひき', 'tx')}`,
  };

  F['tc-snacking'] = {
    alt: 'いちにちの グラフ。たべる たびに すっぱい じかんが くる。だらだら たべると、なおす じかんが なくなる',
    svg: `<path d="M30 20V150H300" class="ln thin"/>
      <path d="M30 112H300" style="stroke:#c9634e;stroke-width:1.5;stroke-dasharray:5 4"/>${T(304, 116, '5.5', 'tx-s', 'end')}
      <path d="M30 60H60L66 130L90 60H140L146 130L170 60H220L226 130L250 60H300" style="fill:none;stroke:#6a98bd;stroke-width:2.5"/>
      ${T(165, 32, 'ごはんと おやつを きめる', 'tx-s')}
      ${T(160, 176, 'たべる たびに すっぱく なる', 'tx')}${T(160, 196, 'だらだら だと なおす ひまが ない', 'tx-s')}`,
  };

  F['tc-sticky'] = {
    alt: 'あめ・キャラメル・ジュースは、さとうが おおくて くちに のこりやすい',
    svg: `<g transform="translate(70 80)"><circle r="20" style="fill:#e3aab2"/><path d="M-20 0l-14 -10v20zM20 0l14 -10v20z" style="fill:#e3aab2"/></g>
      <g transform="translate(160 80)"><rect x="-18" y="-18" width="36" height="36" rx="6" class="brown"/></g>
      <g transform="translate(250 80)"><path d="M-16 -30h32l-4 60h-24z" style="fill:#e09d62;stroke:#9aa5a9"/><path d="M4 -30l10 -14" style="stroke:#6a98bd;stroke-width:3"/></g>
      ${T(70, 130, 'あめ', 'tx-s')}${T(160, 130, 'キャラメル', 'tx-s')}${T(250, 130, 'ジュース', 'tx-s')}
      ${T(160, 180, 'くちに のこりやすい', 'tx')}`,
  };

  F['tc-groove'] = {
    alt: 'うえから みた おくば。かむ めんに ほそい みぞが あり、はブラシの けさきが とどきにくい',
    svg: `${topMolar(110, 92, 1.4, true)}
      <g transform="translate(240 70) rotate(30)"><rect x="-8" y="-50" width="16" height="100" rx="6" class="blue"/><rect x="-14" y="-74" width="28" height="26" rx="3" style="fill:#ffffff;stroke:#9aa5a9"/></g>
      ${L('M118 98L190 140')}${T(194, 150, 'みぞ', 'tx-s', 'start')}
      ${T(160, 188, 'こどもの むしばは みぞから', 'tx')}`,
  };

  F['tc-stages'] = {
    alt: 'むしばの すすみかた。ひょうめんだけなら つばで もどる ことが ある。あなが あくと もう じぶんでは もどらない',
    svg: `${gumLine(60, 120, 80)}${molar(60, 100, 0.8, 0)}<rect x="52" y="64" width="16" height="6" rx="3" style="fill:#f4f4f4;stroke:#c9c0a6"/>
      ${gumLine(160, 120, 80)}${molar(160, 100, 0.8, 1)}
      ${gumLine(260, 120, 80)}${molar(260, 100, 0.8, 3)}
      ${A('M98 90H118')}${A('M198 90H218')}
      ${T(60, 174, 'もどる ことも', 'tx-s')}${T(160, 174, 'あなが あく', 'tx-s')}${T(260, 174, 'ふかく なる', 'tx-s')}
      ${T(160, 196, 'あなは じぶんでは もどらない', 'tx')}`,
  };

  F['tc-deep'] = {
    alt: 'はの だんめん。むしばが エナメルしつ、ぞうげしつと すすみ、なかの しんけいまで とどく',
    svg: `${gumLine(160, 130, 160)}
      <path d="M100 30Q160 10 220 30L214 120L196 176H124L106 120Z" style="fill:#f6ecd8;stroke:#9aa5a9;stroke-width:1.5"/>
      <path d="M100 30Q160 10 220 30L218 54Q160 36 102 54Z" style="fill:${C.enamel}"/>
      <path d="M140 70Q160 60 180 70L176 150H144Z" style="fill:#e3aab2"/>
      <path d="M150 22Q156 60 160 72Q164 60 170 22Z" style="fill:${C.hole}"/>
      ${L('M218 40L250 30')}${T(254, 34, 'エナメルしつ', 'tx-s', 'start')}
      ${L('M212 90L250 90')}${T(254, 94, 'ぞうげしつ', 'tx-s', 'start')}
      ${L('M170 110L250 130')}${T(254, 134, 'しんけい', 'tx-s', 'start')}
      ${T(160, 196, 'しんけいまで すすむと たいへん', 'tx-s')}`,
  };

  F['tc-prevent'] = {
    alt: 'むしばを ふせぐ みっつの ほうほう。フッかぶつと みぞを うめる シーラント、はみがき、あまい ものを たべる かいすうを へらす',
    svg: `<g transform="translate(60 74)"><rect x="-22" y="-30" width="44" height="60" rx="8" style="fill:#dbeef3;stroke:#9aa5a9"/>${T(0, 6, 'フッ', 'tx-s')}</g>
      <g transform="translate(160 74) rotate(30)"><rect x="-7" y="-44" width="14" height="88" rx="6" class="blue"/><rect x="-12" y="-62" width="24" height="22" rx="3" style="fill:#ffffff;stroke:#9aa5a9"/></g>
      <g transform="translate(260 74)"><circle r="30" style="fill:#ffffff;stroke:#9aa5a9"/><path d="M0 0V-22M0 0L14 8" style="stroke:#5b4636;stroke-width:3"/></g>
      ${T(60, 130, 'フッかぶつ', 'tx-s')}${T(160, 130, 'はみがき', 'tx-s')}${T(260, 130, 'かいすうを へらす', 'tx-s')}
      ${T(160, 180, 'ふせぐ ほうほうも みっつ', 'tx')}`,
  };

  F['tc-look'] = {
    alt: 'かがみで くちの なかを のぞいて、まえばと おくばの かむ めんを くらべる。おくばには みぞが ある',
    svg: `<rect x="20" y="24" width="140" height="130" rx="60" style="fill:#e6eef0;stroke:#9aa5a9;stroke-width:3"/>
      <path d="M50 80Q90 120 130 80Q90 140 50 80Z" style="fill:#c9634e"/>
      ${[60, 76, 92, 108, 124].map(x => `<rect x="${x - 7}" y="84" width="14" height="10" rx="3" style="fill:#ffffff"/>`).join('')}
      <g transform="translate(206 70)"><rect x="-10" y="-20" width="20" height="40" rx="6" style="fill:#ffffff;stroke:#9aa5a9"/></g>
      ${topMolar(270, 70, 0.6)}
      ${T(206, 118, 'まえば', 'tx-s')}${T(270, 118, 'おくば', 'tx-s')}
      ${T(160, 180, 'かむ ところを くらべる', 'tx')}`,
  };
})();
