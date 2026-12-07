// のりものよい（きほん）：のりものよいとは → どこでも おきる → だれでも よう ふつうの はんのう → のりもので ちがう
// → バスの まえと うしろ → よいやすい ひと → よいどめは のる まえに。
// いろの やくそくは figures-motionsick.js と おなじ（みみの おく＝みずいろ、のう＝うすむらさき、きもちわるい かお＝うすみどり）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, ln, shape, panel, A, dash, no, ok, bubble, face, kidSit, kidStand, car, innerEar, headSide, wave, brain, mountain, pill } = window.AHA_MS;

  // のりもの アイコン（x,y は した まんなか、はば およそ 80）
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-40 -18H40L30 0H-30Z', '#c9634e')}${shape('M-24 -34H20V-18H-24Z', '#ffffff')}
      ${shape('M-6 -46H6V-34H-6Z', '#e5b844')}
      <circle cx="-14" cy="-26" r="3" style="fill:${C.car}"/><circle cx="-2" cy="-26" r="3" style="fill:${C.car}"/><circle cx="10" cy="-26" r="3" style="fill:${C.car}"/></g>`;
  const bus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-42 -8V-44Q-42 -50 -36 -50H38Q44 -50 44 -42V-8Z', '#2e8a63')}
      ${[-34, -18, -2, 14].map(px => `<rect x="${px}" y="-44" width="12" height="14" rx="2" style="fill:${C.glass}"/>`).join('')}
      <rect x="30" y="-44" width="10" height="20" rx="2" style="fill:${C.glass}"/>
      <circle cx="-26" cy="-6" r="7" style="fill:${C.tire}"/><circle cx="26" cy="-6" r="7" style="fill:${C.tire}"/></g>`;
  const train = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-42 -8V-40Q-42 -46 -34 -46H34Q42 -46 42 -40V-8Z', '#e5b844')}
      ${[-34, -14, 6, 26].map(px => `<rect x="${px}" y="-40" width="12" height="12" rx="2" style="fill:${C.glass}"/>`).join('')}
      <path d="M-42 -20H42" style="stroke:#c9634e;stroke-width:3"/>
      <circle cx="-26" cy="-5" r="5" style="fill:${C.tire}"/><circle cx="-12" cy="-5" r="5" style="fill:${C.tire}"/><circle cx="12" cy="-5" r="5" style="fill:${C.tire}"/><circle cx="26" cy="-5" r="5" style="fill:${C.tire}"/>
      <path d="M-46 0H46" style="stroke:#8a8f94;stroke-width:2"/></g>`;
  const plane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-42 -22Q-42 -30 -30 -30H32Q44 -28 46 -22Q44 -16 32 -14H-30Q-42 -14 -42 -22Z', '#ffffff')}
      ${shape('M-6 -20L-20 4H-8L12 -20Z', C.car)}${shape('M-34 -28L-42 -44H-34L-22 -28Z', C.car)}
      ${[-20, -10, 0, 10, 20].map(px => `<circle cx="${px}" cy="-24" r="2" style="fill:${C.car}"/>`).join('')}</g>`;
  const smallCar = (x, y, s = 1) => car(x - 103 * s, y, s);
  const coaster = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44 0Q-30 -60 -6 -40Q14 -20 26 -50Q36 -66 46 -30" style="fill:none;stroke:#c9634e;stroke-width:4;stroke-linecap:round"/>
      ${[-30, -6, 26].map(px => `<path d="M${px} -4V-28" style="stroke:#8a8f94;stroke-width:2"/>`).join('')}
      ${shape('M14 -46L28 -54L34 -42L20 -34Z', '#e5b844')}</g>`;
  const goggles = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-26 -10Q-26 -24 -12 -24H12Q26 -24 26 -10Q26 4 12 4H4L0 -2L-4 4H-12Q-26 4 -26 -10Z', '#4f6d8a')}
      <path d="M-26 -12H-34M26 -12H34" style="stroke:#4f6d8a;stroke-width:4;stroke-linecap:round"/></g>`;
  const rocket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M0 -60Q14 -44 14 -16V0H-14V-16Q-14 -44 0 -60Z', '#ffffff')}
      <circle cx="0" cy="-34" r="5" style="fill:${C.car}"/>${shape('M-14 -12L-24 2V6H-14Z', '#c9634e')}${shape('M14 -12L24 2V6H14Z', '#c9634e')}
      ${shape('M-8 2L0 16L8 2Z', '#e5b844')}</g>`;
  const hammock = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 -40V0M40 -40V0" style="stroke:#b0835a;stroke-width:4"/>
      <path d="M-40 -34Q0 -6 40 -34" style="fill:none;stroke:#e09d62;stroke-width:6;stroke-linecap:round"/></g>`;
  const strap = (x, y, ang = 0) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0V22" style="stroke:#8a8f94;stroke-width:2"/><circle cx="0" cy="28" r="6" style="fill:none;stroke:#e09d62;stroke-width:3"/></g>`;
  const box = (x, y, w, h, fill = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${fill}"/><rect class="ln thin" vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;

  // いちばん うえ：のりもの いろいろで「うっぷ」。でも びょうきでは ない
  F['motion-sickness-basics'] = {
    alt: 'ふね、バス、くるま、ひこうき、ジェットコースター、ゲームの ゴーグルに かこまれて、まんなかに きもちが わるい かおの こども。どれでも よう ことが ある',
    box: '0 0 320 220',
    svg: `${ship(56, 60, 0.8)}${bus(160, 58, 0.8)}${plane(262, 56, 0.8)}
      ${smallCar(56, 200, 0.42)}${coaster(160, 206, 0.7)}${goggles(262, 190, 1)}
      ${face(160, 118, 24, 'sick')}
      ${T(56, 84, 'ふね', 'tx-s')}${T(160, 84, 'バス', 'tx-s')}${T(262, 84, 'ひこうき', 'tx-s')}
      ${T(56, 158, 'くるま', 'tx-s')}${T(262, 158, 'ゲーム', 'tx-s')}`
  };

  F['msb-definition'] = {
    alt: 'のりものよいの しくみ。とまる・はしりだす・まがる・ゆれる で はやさや むきが かわる と、みみの おくが くりかえし しげきされ、かおが あおく なり、はきけが する',
    box: '0 0 320 220',
    svg: `${T(160, 22, 'はやさや むきが かわる（かそくど）', 'tx')}
      ${panel(8, 34, 72, 50)}${T(44, 56, 'とまる', 'tx-s')}${A('M28 70H60')}<path d="M62 64V76" style="stroke:#c9634e;stroke-width:3"/>
      ${panel(86, 34, 72, 50)}${T(122, 56, 'はしりだす', 'tx-s')}${A('M104 70H146')}
      ${panel(164, 34, 72, 50)}${T(200, 56, 'まがる', 'tx-s')}${A('M180 76Q200 74 212 62')}
      ${panel(242, 34, 70, 50)}${T(277, 56, 'ゆれる', 'tx-s')}<path d="M256 72q7 -8 14 0t14 0t14 0" style="fill:none;stroke:#8a8f94;stroke-width:2.4;stroke-linecap:round"/>
      ${A('M160 92V110')}
      ${headSide(110, 162, 0.9, 'sick')}
      <circle cx="99" cy="164" r="7" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${innerEar(196, 168, 0.75)}${dash('M106 160L160 150')}
      ${T(264, 134, 'くりかえし', 'tx-s')}${T(264, 150, 'しげき', 'tx-s')}
      ${T(160, 214, 'かおが あおく なる・はきけ ＝ どうようびょう', 'tx-s')}`
  };

  F['msb-where'] = {
    alt: 'どうようびょうは のりものだけでは ない。ジェットコースター、ブイアールの ゴーグル、うちゅう、ハンモックの ゆれでも おきる',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 88)}${coaster(82, 76, 0.9)}${T(82, 90, 'ジェットコースター', 'tx-s')}
      ${panel(164, 8, 148, 88)}${goggles(238, 56, 1.4)}${T(238, 90, 'ブイアール', 'tx-s')}
      ${panel(8, 104, 148, 88)}${rocket(82, 168, 0.85)}${T(82, 186, 'うちゅう', 'tx-s')}
      ${panel(164, 104, 148, 88)}${hammock(238, 172, 1)}${T(238, 186, 'ハンモック', 'tx-s')}`
  };

  F['msb-normal'] = {
    alt: 'からだが こわれて いるから よう のではない。はたらいて いる からだが、いつもと ちがう うごきに こまって よう。ほとんど だれでも よう ふつうの はんのう',
    box: '0 0 320 200',
    svg: `${[40, 100, 160, 220, 280].map((x, i) => kidStand(x, 160, 0.82, i === 4 ? 'ok' : 'sick', [C.top, C.top2, '#8f83bf', '#e3aab2', C.top][i])).join('')}
      ${T(160, 24, 'つよく ゆれると ほとんど だれでも よう', 'tx')}
      ${T(160, 186, 'からだが こわれた わけでは ない', 'tx-s')}`
  };

  F['msb-exception'] = {
    alt: 'よわない ひとは、ひだりと みぎ りょうほうの みみの おくの バランスの かかりが はたらかない ひと。みみの おくの え に ばつ が ふたつ',
    box: '0 0 320 180',
    svg: `${innerEar(90, 92, 0.9)}${innerEar(230, 92, 0.9)}
      ${no(118, 52, 11)}${no(258, 52, 11)}
      ${T(90, 150, 'ひだり', 'tx-s')}${T(230, 150, 'みぎ', 'tx-s')}
      ${T(160, 22, 'りょうほう はたらかない と よわない', 'tx')}
      ${T(160, 172, 'よいの もとは みみの おくの しらせ', 'tx-s')}`
  };

  // のりものごとの よいの おおさ（ぼう）
  F['msb-vehicles'] = {
    alt: 'のりもので よう ひとの おおさの くらべ。おおきな ふねの ながい たびは 4にんに 1にん、ちょうきょりバスは 28.4% が きぶんが わるい、くるま 4%、ひこうき 1% みまん、でんしゃ 0.13%',
    box: '0 0 320 230',
    svg: `${[['ふね', 25, ship, 'さいだい 25%'], ['バス', 28.4, bus, '28.4%'], ['くるま', 4, smallCar, 'さいだい 4%'], ['ひこうき', 1, plane, '1% みまん'], ['でんしゃ', 0.13, train, '0.13%']].map(([n, v, ic, lab], i) => {
        const y = 30 + i * 40, w = Math.max(3, v * 6);
        return `${n === 'くるま' ? car(14, y + 14, 0.3) : ic(44, y + 16, 0.42)}
          ${T(86, y + 10, n, 'tx-s', 'start')}
          <rect x="140" y="${y - 2}" width="${w}" height="16" rx="3" style="fill:${['#6a98bd', '#2e8a63', '#6a98bd', '#6a98bd', '#e5b844'][i]}"/>
          ${T(146 + w, y + 11, lab, 'tx-s', 'start')}`;
      }).join('')}
      ${T(160, 226, 'しらべかたが ちがうので めやす', 'tx-s')}`
  };

  F['msb-slow-link'] = {
    alt: 'ふねと おおがたバスの ゆれは、5びょうに 1かいくらいの ゆっくりした おおきな なみ。あるく ゆれは はやくて こまかい',
    box: '0 0 320 200',
    svg: `${ship(54, 70, 0.7)}${bus(54, 150, 0.6)}
      ${wave(110, 52, 196, 22, 1.5, C.canalL, 3)}${wave(110, 132, 196, 22, 1.5, '#2e8a63', 3)}
      ${T(208, 22, 'ゆっくり おおきく ゆれる', 'tx')}
      ${T(208, 96, '5びょうに 1かいくらい', 'tx-s')}
      ${T(208, 186, 'いちばん よいやすい ゆれ', 'tx-s')}`
  };

  F['msb-bus-rows'] = {
    alt: 'バスを うえから みた え。まえの せきより うしろの せきの ほうが、よこの ゆれと よいが おおきい。うしろに いくほど やじるしが おおきく なる',
    box: '0 0 320 200',
    svg: `${shape('M30 50Q30 36 44 36H286Q300 36 300 50V150Q300 164 286 164H44Q30 164 30 150Z', '#cfe6da')}
      <rect x="276" y="56" width="16" height="88" rx="4" style="fill:${C.glass}"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${238 - i * 38}" y="52" width="24" height="34" rx="4" style="fill:#8f83bf" opacity="0.6"/><rect x="${238 - i * 38}" y="114" width="24" height="34" rx="4" style="fill:#8f83bf" opacity="0.6"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5].map(i => { const x = 250 - i * 38, h = 5 + i * 3.4; return `<path d="M${x} ${100 - h}V${100 + h}" style="stroke:#e09d62;stroke-width:3;stroke-linecap:round"/><path d="M${x - 5} ${100 - h + 6}L${x} ${100 - h}L${x + 5} ${100 - h + 6}M${x - 5} ${100 + h - 6}L${x} ${100 + h}L${x + 5} ${100 + h - 6}" style="fill:none;stroke:#e09d62;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`; }).join('')}
      ${T(166, 182, 'よこゆれ', 'tx-s')}
      ${T(270, 26, 'まえ', 'tx-s')}${T(56, 26, 'うしろ', 'tx-s')}
      ${T(166, 198, 'うしろほど よこに ゆれて よいやすい', 'tx-s')}`
  };

  F['msb-age'] = {
    alt: 'としと よいやすさ の やま。2さい より ちいさい こは ふつう よわない。しょうがくせいの ころ（7〜12さい）が いちばん たかく、おとなに なると さがる',
    box: '0 0 320 200',
    svg: `${ln('M30 160H300')}${ln('M30 160V30')}
      <path d="M30 158C60 158 66 150 80 120S110 40 140 40S190 100 230 128S280 148 300 150" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      <rect x="110" y="34" width="62" height="126" style="fill:#e5b844" opacity="0.25"/>
      ${T(48, 178, '2さい', 'tx-s')}${T(141, 178, '7〜12さい', 'tx-s')}${T(260, 178, 'おとな', 'tx-s')}
      ${T(200, 30, 'いちばん よいやすい', 'tx-s', 'start')}
      ${T(36, 18, 'よいやすさ', 'tx-s', 'start')}${T(300, 196, 'とし →', 'tx-s', 'end')}`
  };

  F['msb-who'] = {
    alt: 'よいやすい ひと。おんなの ひとは おとこの ひとより すこし よいやすいが、その ちがいは としの ちがいより ずっと ちいさい。へんずつうや めまいの びょうきが ある ひと、にんしんちゅうの ひとも よいやすい',
    box: '0 0 320 220',
    svg: `${panel(8, 8, 304, 100)}
      ${T(96, 34, 'おんな', 'tx-s', 'end')}<rect x="104" y="24" width="100" height="14" rx="3" style="fill:#e3aab2"/>
      ${T(96, 54, 'おとこ', 'tx-s', 'end')}<rect x="104" y="44" width="86" height="14" rx="3" style="fill:#6a98bd"/>
      ${T(96, 80, 'しょうがくせい', 'tx-s', 'end')}<rect x="104" y="70" width="196" height="14" rx="3" style="fill:#e5b844"/>
      ${T(96, 100, 'おとな', 'tx-s', 'end')}<rect x="104" y="90" width="60" height="14" rx="3" style="fill:#e5b844" opacity="0.6"/>
      ${T(258, 52, 'さは ちいさい', 'tx-s')}${T(236, 102, 'さは おおきい', 'tx-s')}
      ${panel(8, 120, 148, 92)}${panel(164, 120, 148, 92)}
      ${face(40, 160, 16, 'sick')}<path d="M24 144l6 6M58 144l-6 6" style="stroke:#c9634e;stroke-width:2;stroke-linecap:round"/>
      ${T(108, 156, 'へんずつう', 'tx-s')}${T(108, 174, 'めまいの', 'tx-s')}${T(108, 190, 'びょうき', 'tx-s')}
      ${kidStand(196, 204, 0.62, 'ok', '#e3aab2')}<ellipse cx="200" cy="164" rx="9" ry="10" style="fill:#e3aab2"/>
      ${T(262, 170, 'にんしんちゅう', 'tx-s')}`
  };

  F['msb-genes'] = {
    alt: 'よいやすさの ちがいの はんぶん いじょう（55〜70%）は うまれつきで せつめい できる。おやと こが にて いる',
    box: '0 0 320 210',
    svg: `${T(160, 20, 'ちがいの 55〜70% は うまれつき', 'tx-s')}
      <rect x="40" y="28" width="240" height="14" rx="4" style="fill:#e6e1d4"/><rect x="40" y="28" width="${240 * 0.62}" height="14" rx="4" style="fill:#8f83bf"/>
      ${kidStand(70, 176, 1, 'sick', C.top)}${kidStand(120, 176, 0.7, 'sick', C.top2)}
      ${kidStand(210, 176, 1, 'ok', '#8f83bf')}${kidStand(260, 176, 0.7, 'ok', '#e3aab2')}
      ${T(95, 200, 'よいやすい おやこ', 'tx-s')}${T(235, 200, 'よいにくい おやこ', 'tx-s')}`
  };

  F['msb-before'] = {
    alt: 'よいどめの くすりは、きもちが わるく なって から より、のる まえに のむ ほうが よく きく。いちばん おおい ふくさようは ねむけ',
    box: '0 0 320 190',
    svg: `${panel(8, 8, 148, 140)}${panel(164, 8, 148, 140)}
      ${T(82, 30, 'のる まえ', 'tx')}${T(238, 30, 'わるく なって から', 'tx-s')}
      ${pill(82, 60)}${car(30, 130, 0.5, [[90, 'ok']])}${ok(140, 46, 10)}
      ${pill(238, 60)}${car(186, 130, 0.5, [[90, 'sick']])}
      ${T(238, 168, 'ききにくい', 'tx-s')}${T(82, 168, 'よく きく', 'tx-s')}
      ${T(160, 186, 'ねむく なる ことが ある', 'tx-s')}`
  };

  F['msb-label'] = {
    alt: 'よいどめの はこの せつめいの よみかた。のる 30ぷん まえに のむ。おとなようは 15さい みまん のまない。こどもようも 5さい みまんは のまない。ねむく なる ことが ある',
    box: '0 0 320 210',
    svg: `${box(16, 16, 136, 180, '#f6f1e4')}${box(168, 16, 136, 180, '#eaf3f6')}
      ${T(84, 40, 'おとなよう', 'tx')}${T(236, 40, 'こどもよう', 'tx')}
      ${T(84, 76, 'のる 30ぷん まえ', 'tx-s')}${T(236, 76, 'のる 30ぷん まえ', 'tx-s')}
      <rect x="28" y="96" width="112" height="32" rx="4" style="fill:#c9634e"/>${T(84, 117, '15さい みまん ×', 'tx-w')}
      <rect x="180" y="96" width="112" height="32" rx="4" style="fill:#c9634e"/>${T(236, 117, '5さい みまん ×', 'tx-w')}
      ${T(84, 160, 'ねむく なる', 'tx-s')}${T(236, 160, 'ねむく なる', 'tx-s')}
      ${T(84, 180, 'ことが ある', 'tx-s')}${T(236, 180, 'ことが ある', 'tx-s')}`
  };

  F['msb-kids-caution'] = {
    alt: 'こどもは まず くすりを つかわない くふうから。くすりは おとなが せつめいしょを よみ、いしゃや やくざいしに そうだんして つかう。こどもだけで くすりに さわらない',
    box: '0 0 320 200',
    svg: `${panel(8, 8, 148, 120)}${car(26, 108, 0.6, [[90, 'ok']])}${mountain(98, 54, 50, 30)}
      ${T(82, 30, 'まず くふう', 'tx')}${T(82, 122, 'とおくを みる', 'tx-s')}
      ${panel(164, 8, 148, 120)}${kidStand(206, 118, 0.72, 'ok', '#8f83bf')}
      ${shape('M238 50H292V100H238Z', '#ffffff')}${[60, 70, 80, 90].map(y => `<path d="M246 ${y}H284" style="stroke:#c9c4b8;stroke-width:2.4"/>`).join('')}
      ${T(238, 30, 'くすりは おとな', 'tx')}${T(264, 122, 'せつめいしょ', 'tx-s')}
      ${no(36, 164, 10)}${pill(70, 164)}${T(92, 168, 'こどもだけで くすりに さわらない', 'tx-s', 'start')}`
  };

  F['msb-look'] = {
    alt: 'みてみよう。バスの まえの せきと うしろの せきで、つりかわが よこに どれくらい ゆれるか くらべる。うしろの ほうが おおきく ゆれる。すわった まま みる',
    box: '0 0 320 210',
    svg: `${shape('M14 40H306V150H14Z', '#cfe6da')}${ln('M14 52H306')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => strap(280 - i * 40, 52, (i % 2 ? 1 : -1) * (2 + i * 4)) + `<path d="M${280 - i * 40 - 4 - i * 2} 96Q${280 - i * 40} ${100 + i} ${280 - i * 40 + 4 + i * 2} 96" style="fill:none;stroke:#9aa5ab;stroke-width:1.6;stroke-linecap:round"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${268 - i * 40}" y="118" width="24" height="28" rx="4" style="fill:#8f83bf" opacity="0.6"/>`).join('')}
      ${T(276, 30, 'まえ', 'tx-s')}${T(42, 30, 'うしろ', 'tx-s')}
      ${T(160, 176, 'どっちが よく ゆれる？ よそうして から みる', 'tx-s')}
      ${T(160, 198, 'すわった まま みるだけ', 'tx-s')}`
  };
})();
