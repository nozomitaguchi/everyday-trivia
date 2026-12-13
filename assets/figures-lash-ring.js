// まつげ（el2-）、しずかな ときの キーン（qr-）。部品は figures-kit2.js。
// 色の約束：かみ・まつげ＝こげちゃ、のびる じき＝みどり、やすむ じき＝はいいろ、のう＝うすむらさき、おと＝むらさきの なみ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, bar, flow } = window.AHA_KIT2;
  const GROW = C.green, REST = C.gray, SND = C.purple;
  const eye = (x, y, s = 1, lens = [10, 14, 8, 12, 16, 9, 13]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0Q0 -30 40 0Q0 26 -40 0Z" style="fill:#ffffff;stroke:${C.hair};stroke-width:2.5"/><circle r="12" style="fill:#5a4030"/><circle r="5" class="coal"/>
    ${lens.map((l, i) => { const t = (-150 + i * 20) * Math.PI / 180; const bx = Math.cos(t) * 40, by = Math.sin(t) * 18 - 4; return `<path d="M${bx} ${by}L${bx + Math.cos(t) * l} ${by + Math.sin(t) * l - 2}" style="stroke:${C.hair};stroke-width:2;stroke-linecap:round"/>`; }).join('')}</g>`;
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10Q-56 -30 -20 -40Q0 -56 24 -42Q56 -36 52 0Q56 26 30 30Q0 40 -24 30Q-50 30 -50 10Z" style="fill:#d9d2ee;stroke:${C.purple};stroke-width:2"/></g>`;
  const ring = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10q6 -6 12 0t12 0t12 0" style="stroke:${SND};stroke-width:2.5;fill:none"/>`;
  const ear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -30Q26 -30 26 0Q26 16 12 22Q6 30 0 34Q-8 30 -6 20Q8 12 8 0Q8 -14 -4 -14" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/></g>`;

  // ---------- まつげ ----------
  F['nails-hair-eyelash'] = {
    alt: 'ながく のびた かみと、みじかい まつげ',
    svg: `${face(110, 70, 2.2, { hair: 'pony' })}<path d="M68 60Q52 120 70 170M152 60Q168 120 150 170" style="stroke:${C.hair};stroke-width:12;fill:none;stroke-linecap:round"/>
      ${eye(240, 80, 1.1)}${T(240, 130, 'まつげは みじかい', 'tx-s')}
      ${cap('どうして まつげは みじかい？', 194)}`,
  };
  F['el2-speed'] = {
    alt: 'まつげは いちにち やく れいてんいちにミリ、かみは やく れいてんさんミリ のびる',
    svg: `${bar(110, 60, 0.12 * 500, 24, C.hair, 'まつげ')}${T(176, 77, '0.12ミリ', 'tx-s', 'start')}${bar(110, 106, 0.3 * 500, 24, C.hair, 'かみ')}${T(266, 123, '0.3ミリ', 'tx-s', 'start')}
      ${T(160, 160, 'いちにちに のびる ながさ', 'tx-s')}
      ${cap('はやさは そんなに ちがわない', 194)}`,
  };
  F['el2-cycle'] = {
    alt: 'けには のびる じきと やすむ じきが ある。やすむ じきが おわると ぬけて、あたらしい けが はえる',
    svg: `${flow(['のびる', 'とまる', 'やすむ'], 70, 60, 100, 30, ['#cfe6c0', C.pale, C.grayL])}<path d="M260 104Q160 160 60 104" class="arw"/>${T(160, 150, 'ぬけて あたらしい けに', 'tx-s')}
      ${cap('けの いっしょう')}`,
  };
  F['el2-hair'] = {
    alt: 'かみの のびる じきは にねんから ろくねん',
    svg: `<rect x="30" y="70" width="240" height="26" rx="6" style="fill:${GROW}"/><rect x="270" y="70" width="24" height="26" rx="6" style="fill:${REST}"/>${T(150, 88, 'のびる：2〜6ねん', 'tx-w')}
      ${T(160, 130, 'なんねんも のびる', 'tx-s')}
      ${cap('かみは ながく のびる')}`,
  };
  F['el2-lash'] = {
    alt: 'まつげの のびる じきは やく さんじゅうよっか、ひとまわりは やく きゅうじゅうにち',
    svg: `<rect x="30" y="70" width="${260 * 34 / 90}" height="26" rx="6" style="fill:${GROW}"/><rect x="${30 + 260 * 34 / 90}" y="70" width="${260 * 56 / 90}" height="26" rx="6" style="fill:${REST}"/>
      ${T(30 + 130 * 34 / 90, 88, 'のびる 34にち', 'tx-w')}${T(30 + 260 * 34 / 90 + 130 * 56 / 90, 88, 'とまって やすむ', 'tx-w')}
      ${T(160, 130, 'ひとまわり やく 90にち', 'tx-s')}
      ${cap('まつげは ひとつきで とまる')}`,
  };
  F['el2-length'] = {
    alt: 'のびる きかんが ながいほど けは ながく なる。まつげは やく よんミリ、かみは よんじゅっセンチ いじょうにも',
    svg: `<path d="M40 70H52" style="stroke:${C.hair};stroke-width:6;stroke-linecap:round"/>${T(46, 100, 'まつげ', 'tx-s')}${T(46, 118, 'やく 4ミリ', 'tx-s')}
      <path d="M100 70H290" style="stroke:${C.hair};stroke-width:6;stroke-linecap:round"/>${T(195, 100, 'かみ（4ねん）', 'tx-s')}${T(195, 118, '40センチ いじょう', 'tx-s')}
      ${cap('のびる きかんで ながさが きまる')}`,
  };
  F['el2-study'] = {
    alt: 'カメラで まつげを うつして、ながさと はえかわりを しらべた',
    svg: `<rect x="40" y="60" width="90" height="60" rx="8" style="fill:#555"/><circle cx="85" cy="90" r="20" style="fill:#9ab;stroke:#333;stroke-width:4"/><rect x="60" y="50" width="20" height="12" rx="3" style="fill:#555"/>
      ${A('M140 90H170')}${eye(240, 90, 1.2)}
      ${cap('カメラで まいしゅう しらべた')}`,
  };
  F['el2-look'] = {
    alt: 'かがみで じぶんの まつげを みる。ながい まつげと みじかい まつげが まざって いる。ぬかない、こすらない',
    svg: `<rect x="40" y="30" width="110" height="130" rx="55" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/>${eye(95, 94, 1, [6, 16, 10, 4, 14, 8, 15])}
      ${T(240, 80, 'ながいのと', 'tx-s')}${T(240, 100, 'みじかいのが ある？', 'tx-s')}${T(240, 136, 'ぬかないでね', 'tx-s')}
      ${cap('かがみで みて みよう', 192)}`,
  };

  // ---------- キーン ----------
  F['ears-quiet-ringing'] = {
    alt: 'しずかな よる、ふとんの なかで、みみの なかに キーンと きこえる',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${moon(280, 30, 12)}<rect x="40" y="110" width="240" height="30" rx="10" style="fill:${C.pale}"/><rect x="120" y="96" width="150" height="26" rx="10" style="fill:${C.blue}"/>${face(96, 100, 1.2, { eyes: 'closed', mouth: 'flat' })}
      <text class="tx-b" x="170" y="60" text-anchor="middle" style="fill:#ffffff">キーン…</text>
      ${T(160, 192, 'しずかな とき なぜ きこえる？', 'tx')}`,
  };
  F['qr-room'] = {
    alt: 'おとを はねかえさない とくべつな へやに はいると、みみの よい おとなでも おおくの ひとが キーンと いう おとを きく',
    svg: `<rect x="30" y="20" width="260" height="140" style="fill:#e8e4dc"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 20} 20l10 14l10 -14" style="fill:#c8c0b0"/><path d="M${40 + i * 20} 160l10 -14l10 14" style="fill:#c8c0b0"/>`).join('')}
      ${kid(160, 60, 1)}${ring(190, 60, 1)}${T(70, 100, 'しーん', 'tx-s')}
      ${cap('おとの ない へや', 192)}`,
  };
  F['qr-74'] = {
    alt: 'おとの ない へやに よんぷん すわると、ひゃくにんの うち ななじゅうよにんくらいが おとを きいた',
    svg: `${Array.from({ length: 20 }, (_, i) => `<circle cx="${50 + (i % 10) * 24}" cy="${60 + Math.floor(i / 10) * 34}" r="9" style="fill:${i < 15 ? SND : C.grayL}"/>`).join('')}
      ${T(160, 140, 'よんぷんで やく 4にんに 3にん', 'tx')}
      ${cap('おおくの ひとが きく', 192)}`,
  };
  F['qr-sounds'] = {
    alt: 'きこえる おとは、ジーという ざわざわした おとや、キーン、ブーンが おおい',
    svg: `${[['ジー', 60], ['キーン', 160], ['ブーン', 260]].map(([n, x]) => `${chip(x, 80, n, '#e2dcf2', 34, 'tx')}`).join('')}${T(110, 140, 'トントン', 'tx-s')}${T(210, 140, 'リーン', 'tx-s')}
      ${cap('いろんな おとが きこえる')}`,
  };
  F['qr-gain'] = {
    alt: 'まわりの おとが なくなると、みみから のうへの みちで はたらきが つよまり、ボリュームが あがったように なるのかも しれない',
    svg: `${ear(60, 90, 1.4)}${A('M100 90H150')}${brain(220, 86, 0.9)}<rect x="270" y="50" width="14" height="80" rx="6" style="fill:${C.grayL};stroke:${C.gray}"/><rect x="272" y="80" width="10" height="48" rx="4" style="fill:${SND}"/>${A('M300 120V60')}
      ${T(270, 150, 'ボリューム', 'tx-s')}
      ${cap('のうが ボリュームを あげる？')}`,
  };
  F['qr-haircell'] = {
    alt: 'みみの おくの かぎゅうに ある けの ついた さいぼうは、おとが なくても じぶんで ちいさな おとを だす ことが ある',
    svg: `<path d="M60 90m-40 0a40 40 0 1 0 80 0a30 30 0 1 0 -60 0a20 20 0 1 0 40 0" style="fill:none;stroke:${C.pink};stroke-width:8"/>${T(60, 156, 'かぎゅう', 'tx-s')}
      ${[170, 210, 250].map(x => `<rect x="${x - 10}" y="90" width="20" height="40" rx="8" style="fill:#f3d0c8"/>${[-6, 0, 6].map(d => `<path d="M${x + d} 90l${d / 2} -14" style="stroke:${C.hair};stroke-width:2"/>`).join('')}`).join('')}${ring(250, 64, 0.7)}
      ${T(210, 156, 'けの ついた さいぼう', 'tx-s')}
      ${cap('さいぼうも ちいさな おとを だす', 194)}`,
  };
  F['qr-soae'] = {
    alt: 'さいぼうが だす ちいさな おとは、ひとの はんぶん くらいに あるが、ほとんどの ひとは きづかない',
    svg: `${ear(70, 90, 1.4)}${ring(100, 96, 0.6)}<rect x="110" y="84" width="30" height="12" rx="4" style="fill:#555"/>${T(80, 150, 'マイクでは はかれる', 'tx-s')}
      ${face(240, 86, 1.8, { mouth: 'flat' })}${T(240, 150, 'でも きこえない', 'tx-s')}
      ${cap('ほとんどの ひとは きづかない', 194)}`,
  };
  F['qr-doctor'] = {
    alt: 'ずっと なる、かたほうの みみだけ、きこえにくい ときは おいしゃさんに みて もらう',
    svg: `${adult(90, 40, 1, { shirt: '#ffffff' })}<path d="M80 80q10 16 20 0" style="stroke:${C.gray};stroke-width:2;fill:none"/>${kid(230, 60, 1)}${ring(260, 56, 0.8)}
      ${cap('ずっと なる ときは びょういんへ')}`,
  };
  F['qr-look'] = {
    alt: 'よる しずかな へやで めを つぶって みみを すます。ずっと なりやまない とき、みみが いたい とき、きこえにくい ときは おとなに いう',
    svg: `${box(10, 10, 140, 150, C.night)}${face(80, 80, 1.8, { eyes: 'closed' })}<text class="tx-s" x="80" y="140" text-anchor="middle" style="fill:#ffffff">しずか</text>
      ${box(170, 10, 140, 150, C.pale)}${face(240, 80, 1.8)}<rect x="200" y="110" width="80" height="34" rx="4" style="fill:#555"/>${T(240, 140, 'にぎやか', 'tx-w')}
      ${cap('くらべて みよう', 192)}`,
  };
})();
