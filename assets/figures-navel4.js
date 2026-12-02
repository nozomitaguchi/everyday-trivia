// おへそ: へその ゴマ（trivia/navel-lint.md）
// ゴマは あか → わたの せんい → けの うろこが かえしに → おもさ → だれに たまる → 4500にんの ちょうさ → さいきん
// → ほじると いたい（ふくまく）→ むりに とらない → あらいかた → へそいし
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const N = window.AHA_NAVEL;
  const M = window.AHA_NAVEL2;
  if (!N || !M) return;
  const { T, go, line, cross, kidFront, kNavel, navelUp, skin, RED, PUR, YEL, BRN, SKIN, SKL, WATER, PINK, INK, GRAY, GREEN, HAIR } = N;
  const { BIG, card, person, BLUE, ORANGE, PALE } = M;

  // ゴマ（ちいさな かたまり）
  const lint = (x, y, s = 1, col = '#6f6a63') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-8 -2C-8 -8 0 -9 4 -7C9 -6 10 0 7 4C4 8-4 8-7 4Z" style="fill:${col};stroke:#4a463f;stroke-width:0.8"/>
    <path d="M-6 -3q4 -2 8 1M-4 2q5 1 9 -2" style="fill:none;stroke:#9a948a;stroke-width:0.8"/></g>`;
  // せんい（くねくね）
  const fiber = (x, y, col = BLUE, len = 40) => line(`M${x} ${y}q${len / 4} -8 ${len / 2} 0t${len / 2} 0`, col, 2);
  // おへその だんめん（よこから）。(x,y) は へその くぼみの そこ
  const section = (x, y, w = 260) => `
    <path d="M${x - w / 2} ${y - 40}H${x - 22}C${x - 12} ${y - 40} ${x - 10} ${y} ${x} ${y}C${x + 10} ${y} ${x + 12} ${y - 40} ${x + 22} ${y - 40}H${x + w / 2}V${y - 14}H${x - w / 2}Z" style="fill:${SKIN};stroke:${SKL};stroke-width:1.4"/>
    <rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="16" style="fill:#f5e3a8;stroke:#c8a95a;stroke-width:1"/>
    <rect x="${x - w / 2}" y="${y + 2}" width="${w}" height="8" style="fill:${PINK};stroke:#b77f88;stroke-width:1"/>`;
  // ばいきん（まるい つぶ）
  const germ = (x, y, col = GREEN, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};opacity:.85;stroke:${INK};stroke-width:0.8"/>`;

  // ---------- いちばん うえ ----------
  F['navel-lint'] = {
    alt: 'おへその おくに たまる くろっぽい かたまり「へその ゴマ」。ふくから でた せんいの くずに、ひふの あか・あぶら・あせが からまった もの',
    box: '0 0 320 200',
    svg: `
      ${skin(20, 30, 150, 140)}
      ${navelUp(95, 100, 30, 'in')}
      ${lint(95, 106, 1.4)}
      <circle cx="250" cy="96" r="58" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      ${fiber(214, 76, BLUE, 36)}${fiber(226, 92, PUR, 40)}${fiber(212, 110, ORANGE, 30)}
      ${[0, 1, 2, 3].map(i => `<circle cx="${226 + i * 12}" cy="${122 - (i % 2) * 6}" r="3.5" style="fill:#d9c9a0"/>`).join('')}
      ${line('M128 100L192 96', GRAY, 1.4, '4 3')}
      ${T(250, 176, 'せんい＋あか', 'tx-s')}
      ${T(95, 190, 'へその ゴマ', 'tx-s')}`,
  };

  F['nlt-what'] = {
    alt: 'へその ゴマは、おへそに たまった あか。せいぶんは みみあかと おなじような もの。ふくの せんいくず、け、ひふの あぶらと あせ、はがれた ひふも たまる',
    box: '0 0 320 200',
    svg: `
      ${[['ふくの せんい', BLUE], ['け', HAIR], ['あぶら・あせ', YEL], ['はがれた ひふ', '#d9c9a0']].map(([w, c], i) => {
        const x = 52 + (i % 2) * 100, y = 50 + Math.floor(i / 2) * 76;
        return `<circle cx="${x}" cy="${y}" r="20" style="fill:${c};opacity:.75;stroke:${INK};stroke-width:1"/>${T(x, y + 40, w, 'tx-s')}${go(`M${x + 22} ${y}L238 96`, GRAY, 1.4)}`;
      }).join('')}
      <circle cx="262" cy="96" r="32" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      ${lint(262, 96, 2.2)}
      ${T(262, 150, 'へその ゴマ', 'tx')}
      ${T(262, 168, '＝あか', 'tx-s')}`,
  };

  F['nlt-cotton'] = {
    alt: 'ウィーンの かがくしゃ シュタインハウザーは 3ねんかけて じぶんの へその ゴマを あつめて しらべた。ゴマは おもに わた（コットン）。せんいに ひふの かけら・あぶら・たんぱくしつが くっついて いた',
    box: '0 0 320 200',
    svg: `
      ${person(48, 170, 0.9, { coat: '#8c979b' })}
      <rect x="20" y="20" width="54" height="40" rx="6" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      ${T(47, 46, '3ねん', 'tx')}
      <circle cx="210" cy="96" r="70" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      ${[0, 1, 2, 3].map(i => line(`M${156 + i * 4} ${64 + i * 20}q26 -12 52 0t52 0`, '#e9e2d2', 7)).join('')}
      ${[0, 1, 2, 3].map(i => line(`M${156 + i * 4} ${64 + i * 20}q26 -12 52 0t52 0`, '#b8ad96', 1)).join('')}
      <circle cx="186" cy="70" r="5" style="fill:#d9c9a0"/><circle cx="236" cy="110" r="6" style="fill:${YEL};opacity:.8"/><circle cx="210" cy="134" r="4" style="fill:${PINK}"/>
      ${T(210, 186, 'わたの せんい＋ひふ・あぶら', 'tx-s')}`,
  };

  F['nlt-barbs'] = {
    alt: 'おなかの けの ひょうめんには うろこのような でこぼこが ある。これが つりばりの かえしのように、シャツの せんいを はぎとって、おへその まんなかへ おくりこむ',
    box: '0 0 320 210',
    svg: `
      <rect x="10" y="20" width="300" height="34" rx="6" style="fill:${BLUE};opacity:.35"/>
      ${T(160, 42, 'シャツ', 'tx')}
      ${[0, 1, 2].map(i => line(`M${40 + i * 90} 54q10 30 30 50`, HAIR, 3)).join('')}
      <path d="M60 140H260" style="stroke:${SKL};stroke-width:1.6"/>
      ${[50, 90, 130].map(x => `<path d="M${x} 136c6 -16 22 -16 30 0" style="fill:none;stroke:${HAIR};stroke-width:3"/>`).join('')}
      ${[190, 230].map(x => `<path d="M${x} 136c-6 -16 -22 -16 -30 0" style="fill:none;stroke:${HAIR};stroke-width:3"/>`).join('')}
      ${go('M70 120L140 132', BLUE, 2)}${go('M250 120L180 132', BLUE, 2)}
      ${navelUp(160, 150, 14, 'in')}
      <circle cx="270" cy="92" r="30" style="fill:#fffdf8;stroke:${INK};stroke-width:1.2"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${250 + i * 10} 100l8 -10l2 10" style="fill:${HAIR};stroke:${INK};stroke-width:0.6"/>`).join('')}
      ${T(270, 138, 'うろこ＝かえし', 'tx-s')}
      ${T(160, 196, 'けが まんなかへ はこぶ', 'tx-s')}`,
  };

  F['nlt-weight'] = {
    alt: 'へその ゴマの おもさは 1かいぶんで へいきん 1.20〜1.29ミリグラム。いちばん おおきくても 9ミリグラムほど。1えんだま（1グラム）の 800ぶんの1くらい',
    box: '0 0 320 190',
    svg: `
      <circle cx="90" cy="90" r="50" style="fill:#e6e8e9;stroke:#8c979b;stroke-width:2"/>
      ${T(90, 98, '1', 'tx-b')}
      ${T(90, 166, '1えんだま 1グラム', 'tx-s')}
      ${T(160, 98, '÷800', 'tx')}
      ${lint(240, 92, 0.9)}
      <circle cx="240" cy="92" r="20" style="fill:none;stroke:${GRAY};stroke-width:1.2;stroke-dasharray:3 3"/>
      ${T(240, 150, 'ゴマ 1かいぶん', 'tx-s')}
      ${T(240, 166, 'やく 1.25ミリグラム', 'tx-s')}`,
  };

  F['nlt-who'] = {
    alt: 'ゴマが たまりやすいのは じょせいより だんせい。おなかの けを そると とまる。あたらしい ふくの ほうが ゴマに なりやすい',
    box: '0 0 320 200',
    svg: `
      ${[['けが ある', true, 'おおい'], ['そった', false, 'とまる']].map(([w, hair, r], i) => {
        const x = 70 + i * 120;
        return `${skin(x - 46, 40, 92, 90)}${navelUp(x, 86, 12, 'in')}
          ${hair ? [0, 1, 2, 3, 4].map(j => `<path d="M${x - 34 + j * 16} 56q4 8 2 16" style="fill:none;stroke:${HAIR};stroke-width:2"/>`).join('') : ''}
          ${hair ? lint(x, 90, 0.9) : ''}
          ${T(x, 152, w, 'tx-s')}${T(x, 170, r, 'tx')}`;
      }).join('')}
      <path d="M264 56L278 46H298L312 56L306 72L298 68V130H278V68L270 72Z" style="fill:${BLUE};stroke:${INK};stroke-width:1.2"/>
      ${T(288, 152, 'あたらしい', 'tx-s')}${T(288, 170, 'ふく', 'tx-s')}`,
  };

  F['nlt-survey'] = {
    alt: 'シドニーだいがくの クルゼルニッキは 4500にんを こえる ひとに アンケート。だんせい、としが うえ、けが おおい、おへそが くぼんだ ひとに ゴマが たまりやすい。2002ねんに イグ・ノーベルしょう',
    box: '0 0 320 200',
    svg: `
      <rect x="20" y="20" width="110" height="140" rx="6" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="32" y="${36 + i * 24}" width="12" height="12" style="fill:none;stroke:${INK};stroke-width:1.2"/>${line(`M52 ${42 + i * 24}H118`, '#cfc6b4', 2)}`).join('')}
      ${T(75, 182, '4500にんいじょう', 'tx-s')}
      ${['だんせい', 'としが うえ', 'けが おおい', 'くぼんだ へそ'].map((w, i) => `${card(150, 20 + i * 34, 150, 28, PALE)}${T(225, 39 + i * 34, w, 'tx-s')}`).join('')}
      <path d="M210 160h30l-4 18h-22Z" style="fill:${YEL};stroke:#8a6b2a;stroke-width:1.2"/>
      ${T(225, 196, 'イグ・ノーベルしょう 2002', 'tx-s')}`,
  };

  F['nlt-bacteria'] = {
    alt: '60にんの おへそを めんぼうで ぬぐって しらべると、2368しゅるいの さいきんが みつかった。1にんの おへそには へいきん 67しゅるい',
    box: '0 0 320 200',
    svg: `
      <path d="M30 150L110 70" style="stroke:#e8e2d4;stroke-width:6;stroke-linecap:round"/>
      <ellipse cx="112" cy="68" rx="10" ry="14" transform="rotate(45 112 68)" style="fill:#fffdf8;stroke:${GRAY};stroke-width:1.4"/>
      ${T(70, 180, 'めんぼうで ぬぐう', 'tx-s')}
      <circle cx="230" cy="90" r="66" style="fill:#fffdf8;stroke:${INK};stroke-width:1.6"/>
      ${[[200, 60, GREEN], [228, 52, BLUE], [256, 66, ORANGE], [190, 92, PUR], [222, 86, GREEN], [252, 98, YEL], [206, 118, PINK], [240, 124, BLUE], [270, 92, GREEN], [214, 66, ORANGE]].map(([x, y, c]) => germ(x, y, c, 7)).join('')}
      ${T(230, 180, '2368しゅるい（60にんぶん）', 'tx-s')}`,
  };

  F['nlt-oligarch'] = {
    alt: 'ほとんどの さいきんは ごく いちぶの ひとにしか いない。2368しゅるいの うち 2188しゅるいは 10にんに 1にんも いない。はんぶんより おおくの ひとに いたのは 23しゅるいだけ',
    box: '0 0 320 210',
    svg: `
      <rect x="30" y="40" width="260" height="34" rx="6" style="fill:#e4eef1;stroke:${INK};stroke-width:1.2"/>
      <rect x="30" y="40" width="240" height="34" rx="6" style="fill:#cfd6d9"/>
      <rect x="268" y="40" width="22" height="34" style="fill:${GREEN}"/>
      ${T(150, 62, '2188しゅるい', 'tx-k')}
      ${T(160, 26, 'さいきん 2368しゅるい', 'tx')}
      ${T(150, 96, '10にんに 1にんも いない', 'tx-s')}
      ${line('M279 78V120', GREEN, 1.6)}
      ${T(279, 138, '23しゅるい', 'tx', 'end')}
      ${T(279, 156, 'はんぶんより おおくの ひとに', 'tx-s', 'end')}
      ${T(160, 196, 'ブドウきゅうきん など ひふの さいきん', 'tx-s')}`,
  };

  F['nlt-peritoneum'] = {
    alt: 'おへその すぐ したには、おなかの うちがわを おおう まく（ふくまく）が ある。おへそを いじって この まくが しげきを うけると、いたみを かんじる',
    box: '0 0 320 200',
    svg: `
      ${section(160, 120, 290)}
      ${T(30, 62, 'ひふ', 'tx-s', 'start')}
      ${T(30, 144, 'ふくまく', 'tx-s', 'start')}
      <circle cx="160" cy="128" r="24" style="fill:none;stroke:${RED};stroke-width:2.4;stroke-dasharray:4 3"/>
      ${T(232, 176, 'すぐ したに まく', 'tx')}
      ${line('M180 138L220 162', RED, 1.6)}
      ${T(160, 30, 'おへそを よこから みると', 'tx-s')}`,
  };

  F['nlt-dont-dig'] = {
    alt: 'むりやり とるのは ぎゃくこうか。おへその なかが きずついて ばいきんが はいる ことが ある。ごしごし こすらない',
    box: '0 0 320 190',
    svg: `
      ${skin(40, 30, 130, 130)}
      ${navelUp(105, 96, 22, 'in')}
      <path d="M150 36L116 86" style="stroke:#fffdf8;stroke-width:7;stroke-linecap:round"/>
      <path d="M150 36L116 86" style="stroke:${GRAY};stroke-width:7;stroke-linecap:round;opacity:.35"/>
      ${cross(105, 92, 34)}
      ${germ(232, 70, GREEN, 9)}${germ(258, 92, GREEN, 8)}${germ(236, 112, GREEN, 7)}
      ${T(246, 150, 'きずから', 'tx-s')}${T(246, 168, 'ばいきんが はいる', 'tx-s')}`,
  };

  F['nlt-wash'] = {
    alt: 'おふろで、せっけんを ふくませた タオルを ゆびに まいて、おへそに いれて クルリと まわす。2〜3かい くりかえす。しゅうに 2〜3かいで きれいに なる',
    box: '0 0 320 200',
    svg: `
      ${skin(30, 40, 150, 130)}
      ${navelUp(105, 110, 20, 'in')}
      <path d="M150 50C130 60 116 80 110 100" style="stroke:${SKIN};stroke-width:16;stroke-linecap:round"/>
      <path d="M150 50C130 60 116 80 110 100" style="stroke:#fffdf8;stroke-width:12;stroke-linecap:round;opacity:.85"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${130 + i * 10}" cy="${52 - i * 6}" r="${4 + i}" style="fill:#fffdf8;stroke:#a9c6d6;stroke-width:1"/>`).join('')}
      <path d="M84 104a22 18 0 1 0 8 -16" style="fill:none;stroke:${BLUE};stroke-width:2.4"/>
      ${go('M90 90L94 88', BLUE, 2.4)}
      ${T(254, 80, 'クルリ', 'tx')}
      ${T(254, 104, '2〜3かい', 'tx-s')}
      ${T(254, 140, 'しゅうに', 'tx-s')}${T(254, 158, '2〜3かい', 'tx-s')}`,
  };

  F['nlt-stone'] = {
    alt: 'おへその よごれが ながい あいだ たまると、ちいさな いしのように かたまる ことが ある。へそいし。ひしと ケラチンで できる。ふかくて ほそい おへその おとしよりに おおい',
    box: '0 0 320 190',
    svg: `
      ${section(100, 130, 170)}
      <ellipse cx="100" cy="112" rx="10" ry="14" style="fill:#5b5a52;stroke:#33322e;stroke-width:1"/>
      ${T(100, 170, 'ふかくて ほそい おへそ', 'tx-s')}
      <circle cx="248" cy="84" r="44" style="fill:#fffdf8;stroke:${INK};stroke-width:1.4"/>
      <path d="M224 90C220 70 240 58 256 62C274 66 278 86 268 100C258 112 232 110 224 90Z" style="fill:#5b5a52;stroke:#33322e;stroke-width:1.2"/>
      ${T(248, 150, 'へそいし', 'tx')}
      ${T(248, 170, 'ひし＋ケラチン', 'tx-s')}`,
  };

  F['nlt-look'] = {
    alt: 'あたらしい シャツの ひと、ふるい シャツの ひで、どちらが ゴマが たまりやすいか よそうしてから、おふろの まえに かがみで みくらべる。ほじらない',
    box: '0 0 320 200',
    svg: `
      ${[['あたらしい', BLUE, 1], ['ふるい', '#a9bccb', 0.6]].map(([w, c, o], i) => {
        const x = 70 + i * 110;
        return `<path d="M${x - 30} 40H${x + 30}L${x + 40} 70L${x + 28} 76V140H${x - 28}V76L${x - 40} 70Z" style="fill:${c};opacity:${o};stroke:${INK};stroke-width:1.4"/>
          ${T(x, 166, w, 'tx-s')}${T(x, 108, i ? '？' : '？', 'tx-b')}`;
      }).join('')}
      <rect x="250" y="40" width="56" height="90" rx="26" style="fill:#e4eef1;stroke:${INK};stroke-width:1.6"/>
      ${navelUp(278, 86, 10, 'in')}
      ${T(278, 156, 'かがみで', 'tx-s')}${T(278, 174, 'みるだけ', 'tx-s')}
      ${T(125, 190, 'どっちが たまる？ よそうしよう', 'tx-s')}`,
  };
})();
