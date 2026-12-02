// おへそ: れきし（trivia/navel-history.md）
// くちか へそのおか → くさの ねっこ → ママの ちは ながれこむ？ → アランツィ → ハーヴェイの たまご → ハンターの いろつきの ろう
// → へそのおを きる とき（ひも → ダーウィン → クランプ → すぐ きる → 1ぷん まつ）→ にほん（たけの かたな、えなおけ、めいじ、へそのおの はこ）
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const N = window.AHA_NAVEL;
  if (!N) return;
  const { T, go, line, cross, cord, fetus, fNavel, placenta, womb, kidFront, navelUp, RED, PUR, YEL, BRN, SKIN, SKL, CORD, CORDL, WATER, PINK, INK, GRAY, GREEN, HAIR } = N;
  const TL = window.AHA_TIMELINE || (() => ({ svg: '' }));
  const BLUE = '#6a98bd';
  const ORANGE = '#e09d62';
  const PALE = '#f0e2b0';
  const BIG = (x, y, s, size = 64, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" style="font: 500 ${size}px 'Zen Kaku Gothic New', sans-serif; fill:${fill}">${s}</text>`;
  const card = (x, y, w, h, fill = '#fffdf8', st = '#b0835a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill};stroke:${st};stroke-width:1.6"/>`;
  // ひらいた ほん
  const book = (x, y, w = 90, h = 60, col = '#b0835a') => `
    <path d="M${x} ${y}L${x + w / 2} ${y + 8}L${x + w} ${y}V${y + h}L${x + w / 2} ${y + h + 8}L${x} ${y + h}Z" style="fill:#fffdf8;stroke:${col};stroke-width:2"/>
    ${line(`M${x + w / 2} ${y + 8}V${y + h + 8}`, col, 1.6)}
    ${[0, 1, 2, 3].map(i => line(`M${x + 8} ${y + 16 + i * 10}L${x + w / 2 - 8} ${y + 20 + i * 10}M${x + w / 2 + 8} ${y + 20 + i * 10}L${x + w - 8} ${y + 16 + i * 10}`, '#cfc6b4', 1.4)).join('')}`;
  // むかしの ひと（よこがお）
  const person = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <path d="M-18 0V-56C-18 -70 18 -70 18 -56V0Z" style="fill:${o.coat || '#4d5b7a'}"/>
      <circle cx="0" cy="-82" r="15" style="fill:${SKIN};stroke:${SKL};stroke-width:1.4"/>
      <path d="M-15 -86C-14 -100 14 -102 15 -88C8 -94-8 -94-15 -86Z" style="fill:${o.hair || HAIR}"/>
      ${o.beard ? `<path d="M-4 -74C-2 -60 12 -60 14 -74" style="fill:#d8d2c4;stroke:${SKL};stroke-width:1"/>` : ''}
      <circle cx="7" cy="-83" r="2" style="fill:#33322e"/></g>`;
  // ちいさな はこ（きりの はこ）
  const box = (x, y, w = 90, h = 50, o = {}) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#e8d3b0;stroke:#9c7a4f;stroke-width:1.6"/>
    ${o.open ? '' : `<rect x="${x - 4}" y="${y - 10}" width="${w + 8}" height="14" rx="3" style="fill:#efdcbc;stroke:#9c7a4f;stroke-width:1.6"/>`}
    ${line(`M${x + 8} ${y + 14}H${x + w - 8}M${x + 8} ${y + 26}H${x + w - 8}`, '#c7ab82', 1)}`;
  // クランプ
  const clamp = (x, y, rot = 0, col = BLUE) => `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-5" y="-14" width="10" height="28" rx="3" style="fill:${col};stroke:${INK};stroke-width:1.2"/>
    <path d="M-5 -4H5M-5 4H5" style="stroke:#fff;stroke-width:1.4"/></g>`;
  // ほそい へそのお（よこ）
  const cordH = (x1, x2, y, w = 7) => cord(`M${x1} ${y}C${x1 + (x2 - x1) * 0.33} ${y - 8} ${x1 + (x2 - x1) * 0.66} ${y + 8} ${x2} ${y}`, w);
  // あかちゃん（ねて いる、よこむき）
  const baby = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="34" ry="20" style="fill:${SKIN};stroke:${SKL};stroke-width:1.4"/>
    <circle cx="-42" cy="-6" r="18" style="fill:${SKIN};stroke:${SKL};stroke-width:1.4"/>
    <path d="M-50 -8q4 3 8 0" style="fill:none;stroke:${SKL};stroke-width:1.3;stroke-linecap:round"/>
    <circle cx="-34" cy="0" r="3" style="fill:${PINK};opacity:.8"/>
    <path d="M30 6C42 10 48 18 46 22M24 12C34 18 36 24 34 28" style="fill:none;stroke:${SKL};stroke-width:1.4;stroke-linecap:round"/>
    <circle cx="4" cy="16" r="2" style="fill:${SKL}"/></g>`;
  const babyNavel = (x, y, s = 1) => [x + 4 * s, y + 18 * s];

  // ほかの ファイルでも つかう
  window.AHA_NAVEL2 = { BIG, card, book, person, box, clamp, cordH, baby, babyNavel, BLUE, ORANGE, PALE };

  // ---------- いちばん うえ（ねんぴょう） ----------
  F['navel-history'] = TL([
    { y: 'きげんぜん', t: 'くちで すう？ へそのお？', t2: '（ヒポクラテスの いがくしょ）', c: 'pale' },
    { y: '1564', t: 'ママと あかちゃんの ちの', t2: 'みちは べつ（アランツィ）', c: 'blue' },
    { y: '1754', t: 'いろつきの ろうで', t2: 'たしかめる（ハンター）', c: 'red' },
    { y: '1801', t: 'どくどくが とまるまで', t2: 'きらないで（ダーウィン）', c: 'green' },
    { y: '1899', t: 'ぬのの ひもから', t2: 'クランプへ（マジェニス）', c: 'orange' },
    { y: '2014', t: '1ぷんより まえには', t2: 'とめない（せかいの きかん）', c: 'purple' },
  ], 'おなかの なかの あかちゃんが どうやって えいようを もらうか わかって きた れきし：きげんぜんの いいあらそい、1564ねん アランツィ、1754ねん ハンターの ろう、1801ねん ダーウィン、1899ねん クランプ、2014ねん せかいほけんきかんの ししん');

  F['nhi-people'] = {
    alt: 'すこしずつ わかって きた ひとたち：ヒポクラテスの いがくしょ、アリストテレス、アランツィ、ジョン・ハンターと マッケンジー、ウィリアム・ハンター、エラズマス・ダーウィン、マジェニス',
    box: '0 0 320 230',
    svg: `
      ${[['ヒポクラテス', 'きげんぜん', '#a89f8c'], ['アリストテレス', 'きげんぜん', GREEN], ['アランツィ', '1564', BLUE], ['ジョン・ハンター', '1754', RED], ['ウィリアム・ハンター', '1774', PUR], ['ダーウィン', '1801', GREEN], ['マジェニス', '1899', ORANGE]].map(([n, y, c], i) => {
        const x = i < 4 ? 26 : 176, yy = 46 + (i % 4) * 50;
        return `${person(x, yy + 12, 0.42, { coat: c, beard: i < 2 })}${T(x + 18, yy - 4, n, 'tx-s', 'start')}${T(x + 18, yy + 12, y, 'tx-s', 'start')}`;
      }).join('')}`,
  };

  // ---------- くちか、へそのおか ----------
  F['nhi-mouth-or-cord'] = {
    alt: '2000ねん いじょう まえから、おなかの なかの あかちゃんは くちで すって たべるのか、へそのおから えいようを もらうのか、いいあらそいが あった',
    box: '0 0 320 210',
    svg: (() => {
      const [nx, ny] = fNavel(160, 116, 1.25);
      return `
      ${womb(160, 112, 122, 88)}
      ${placenta(88, 50, 0.85, -24)}
      ${cord(`M98 66C124 74 116 132 ${nx + 12} ${ny + 8}C${nx + 4} ${ny + 4} ${nx + 1} ${ny + 1} ${nx} ${ny}`, 6)}
      ${fetus(160, 116, 1.25)}
      <circle cx="188" cy="78" r="12" style="fill:none;stroke:${ORANGE};stroke-width:2.4;stroke-dasharray:4 3"/>
      ${T(262, 70, 'くちで すう？', 'tx-s')}
      ${line('M200 76L230 72', ORANGE, 1.6)}
      <circle cx="${nx}" cy="${ny}" r="11" style="fill:none;stroke:${RED};stroke-width:2.4;stroke-dasharray:4 3"/>
      ${T(262, 168, 'へそのお？', 'tx-s')}
      ${line(`M${nx + 10} ${ny + 6}L236 160`, RED, 1.6)}
      ${T(160, 204, 'ギリシャの むかしから いいあらそい', 'tx-s')}`;
    })(),
  };

  F['nhi-roots'] = {
    alt: 'アリストテレスは、ちの みちは しょくぶつの ねっこのように しきゅうに つながり、あかちゃんは しょくぶつが ねで そだつように へそのおで そだつ、と かいた',
    box: '0 0 320 210',
    svg: `
      <rect x="10" y="130" width="140" height="64" rx="8" style="fill:#c9a57a;opacity:.7"/>
      <path d="M80 130V60" style="stroke:${GREEN};stroke-width:5;stroke-linecap:round"/>
      <path d="M80 80C60 66 50 70 44 78C60 84 70 84 80 80ZM80 70C100 56 110 60 116 68C100 74 90 74 80 70Z" style="fill:${GREEN}"/>
      ${line('M80 130C76 150 60 160 46 176M80 130C84 152 100 162 116 178M80 130V186M80 150C70 158 62 168 60 186M80 150C92 160 98 172 100 188', '#7a5a3a', 2.2)}
      ${go('M40 186L60 168', '#6a98bd', 2)}${go('M126 186L104 170', '#6a98bd', 2)}
      ${T(80, 30, 'くさ', 'tx')}${T(80, 206, 'ねっこで すう', 'tx-s')}
      ${T(160, 108, '＝', 'tx-b')}
      ${womb(245, 104, 66, 76)}
      ${placenta(220, 50, 0.6, -20)}
      ${cord('M226 62C240 76 232 100 248 110', 5)}
      ${fetus(244, 112, 0.85)}
      ${T(245, 206, 'へそのおで すう', 'tx-s')}`,
  };

  // ---------- ママの ちは ながれこむ？ ----------
  F['nhi-debate'] = {
    alt: 'たいばんの なかで、ママの ちの みちと あかちゃんの ちの みちは つながって いるのか、べつべつなのか。かいぼうがくしゃたちを なんびゃくねんも ふたつに わけた',
    box: '0 0 320 210',
    svg: `
      ${T(160, 22, 'たいばんの なかで…', 'tx')}
      ${card(14, 38, 140, 130, '#fffdf8', GRAY)}
      ${line('M30 70H84', RED, 6)}${line('M84 70C100 70 104 100 120 100H140', PUR, 6)}
      ${T(84, 140, 'つながって', 'tx-s')}${T(84, 158, 'ながれこむ？', 'tx-s')}
      ${card(166, 38, 140, 130, '#fffdf8', GRAY)}
      ${line('M182 70H244', RED, 6)}${line('M228 104H292', PUR, 6)}
      <path d="M236 82V92" style="stroke:${INK};stroke-width:1.6;stroke-dasharray:2 2"/>
      ${T(236, 152, 'べつべつ？', 'tx-s')}
      ${T(36, 62, 'ママ', 'tx-s', 'start')}${T(290, 124, 'あかちゃん', 'tx-s', 'end')}
      ${T(160, 196, 'なんびゃくねんも わからなかった', 'tx-s')}`,
  };

  F['nhi-aranzi'] = {
    alt: 'イタリアの アランツィは 1564ねんの ほんで、ママと あかちゃんの ちの ながれは べつべつだと かんがえた。1587ねんには たいばんを「しきゅうの かんぞう」と よんだ',
    box: '0 0 320 200',
    svg: `
      ${person(50, 170, 1, { coat: BLUE })}
      ${book(100, 40, 96, 64)}
      ${T(148, 130, '1564', 'tx')}
      ${T(148, 150, 'ちの ながれは べつべつ', 'tx-s')}
      ${placenta(262, 70, 0.9, 0)}
      ${T(262, 112, '「しきゅうの', 'tx-s')}${T(262, 130, 'かんぞう」', 'tx-s')}
      ${T(262, 150, '1587', 'tx')}`,
  };

  F['nhi-harvey'] = {
    alt: 'ハーヴェイの 1651ねんの ほんの ひょうしの えには「すべては たまごから」と いう ことばが あった。しょくぶつも むしも どうぶつも、たまごか たねから うまれると かんがえた',
    box: '0 0 320 200',
    svg: `
      <ellipse cx="160" cy="96" rx="52" ry="64" style="fill:#fffaf0;stroke:${BRN};stroke-width:2"/>
      ${T(160, 90, 'すべては', 'tx')}${T(160, 112, 'たまごから', 'tx')}
      <path d="M60 150C60 130 70 120 74 110C78 120 88 130 88 150Z" style="fill:${GREEN}"/>${T(74, 176, 'しょくぶつ', 'tx-s')}
      <ellipse cx="256" cy="136" rx="18" ry="10" style="fill:${ORANGE};stroke:${INK};stroke-width:1.2"/>
      ${line('M244 130L236 122M252 128L250 118', INK, 1.2)}${T(256, 176, 'むし・どうぶつ', 'tx-s')}
      ${go('M92 130L112 118', GRAY, 2)}${go('M236 124L216 116', GRAY, 2)}
      ${T(160, 192, 'ハーヴェイ 1651ねん', 'tx-s')}`,
  };

  // ---------- 1754ねん いろつきの ろう ----------
  F['nhi-wax'] = {
    alt: '1754ねん、ハンターたちは しきゅうの どうみゃくと へそのおの どうみゃくに、いろの ちがう ろうを ながしこんだ。ママの ちは たいばんまで はいるが、あかちゃんへ そのまま ながれこまない',
    box: '0 0 320 220',
    svg: `
      <path d="M20 60C20 40 300 40 300 60V150C300 170 20 170 20 150Z" style="fill:#f7e0d8;stroke:${INK};stroke-width:1.4"/>
      ${T(160, 32, 'たいばん', 'tx')}
      ${line('M40 70H120C140 70 140 96 150 96', RED, 7)}
      ${line('M40 130H120C140 130 140 104 150 104', RED, 7)}
      ${[0, 1, 2].map(i => `<ellipse cx="${166 + i * 22}" cy="100" rx="9" ry="16" style="fill:${RED};opacity:.5"/>`).join('')}
      ${line('M280 100H230C214 100 210 84 214 70', BLUE, 7)}
      ${line('M230 100C214 100 210 116 214 130', BLUE, 7)}
      <path d="M200 66V134" style="stroke:${INK};stroke-width:2;stroke-dasharray:3 3"/>
      ${T(80, 104, 'ママの ほうの ろう', 'tx-s')}
      ${T(256, 152, 'あかちゃんの ほうの ろう', 'tx-s', 'end')}
      ${T(200, 186, 'まざらない', 'tx')}
      ${T(160, 210, '1754ねん ジョン・ハンターと マッケンジー', 'tx-s')}`,
  };

  F['nhi-atlas'] = {
    alt: 'ウィリアム・ハンターは 1774ねんに、にんしんした しきゅうを おおきな えで みせる ほんを だした。おとうとの ジョンとは、どちらの てがらかで いいあらそいに なった',
    box: '0 0 320 210',
    svg: `
      <rect x="96" y="20" width="128" height="160" rx="4" style="fill:#fffdf8;stroke:${BRN};stroke-width:2"/>
      ${womb(160, 96, 46, 54)}
      ${fetus(160, 100, 0.7)}
      ${T(160, 166, '1774', 'tx')}
      ${person(46, 180, 0.9, { coat: PUR })}${T(46, 204, 'あに ウィリアム', 'tx-s')}
      ${person(274, 180, 0.9, { coat: RED, flip: true })}${T(274, 204, 'おとうと ジョン', 'tx-s')}
      <path d="M68 70l8 -10M72 76l12 -4" style="stroke:${RED};stroke-width:2;stroke-linecap:round"/>
      <path d="M252 70l-8 -10M248 76l-12 -4" style="stroke:${RED};stroke-width:2;stroke-linecap:round"/>`,
  };

  // ---------- へそのおを きる とき ----------
  F['nhi-tie'] = {
    alt: 'むかしの いがくしょ『トロトゥーラ』は、へそのおは ひもで しばり、きる ときに おまじないを となえる と かいて いるが、いつ きるかは かいて いない',
    box: '0 0 320 190',
    svg: (() => {
      const [bx, by] = babyNavel(80, 90, 1.1);
      return `
      ${baby(80, 90, 1.1)}
      ${cordH(bx, 250, by + 4, 7)}
      ${placenta(276, by + 4, 0.6, 90)}
      <path d="M150 ${by - 6}V${by + 14}" style="stroke:#8a6b44;stroke-width:4;stroke-linecap:round"/>
      ${T(150, by + 36, 'ひもで しばる', 'tx-s')}
      ${T(228, 40, '♪ おまじない', 'tx-s')}
      ${T(160, 182, 'いつ きるかは かいて いない', 'tx-s')}
      ${T(150, 26, '？', 'tx-b')}`;
    })(),
  };

  F['nhi-darwin'] = {
    alt: '1801ねん、エラズマス・ダーウィンは、へそのおを はやく しばって きるのは こどもに とても わるい、なんども いきを して、へそのおの どくどくが すっかり とまるまで まつべきだ、と かいた',
    box: '0 0 320 200',
    svg: (() => {
      const [bx, by] = babyNavel(78, 100, 1.1);
      return `
      ${baby(78, 100, 1.1)}
      ${T(40, 56, 'すー はー', 'tx-s')}
      ${cordH(bx, 250, by + 4, 7)}
      ${placenta(276, by + 4, 0.6, 90)}
      ${[0, 1, 2].map(i => `<path d="M${150 + i * 22} ${by - 18}q4 -8 8 0" style="fill:none;stroke:${RED};stroke-width:2;opacity:${1 - i * 0.3}"/>`).join('')}
      ${T(180, by - 30, 'どくどく → しずか', 'tx-s')}
      ${T(160, 184, 'どくどくが とまるまで きらないで', 'tx')}`;
    })(),
  };

  F['nhi-clamp1899'] = {
    alt: '1899ねん、マジェニスは、むかしながらの ぬのの ひもの かわりに、おさんようの クランプ（はさむ どうぐ）を つかう ことを かいた',
    box: '0 0 320 180',
    svg: `
      ${cordH(30, 140, 70, 9)}
      <path d="M86 56V84" style="stroke:#e8dcc8;stroke-width:8;stroke-linecap:round"/>
      <path d="M86 56V84" style="stroke:#8a6b44;stroke-width:2;stroke-dasharray:3 2"/>
      ${T(86, 118, 'ぬのの ひも', 'tx-s')}
      ${go('M150 70L174 70', GRAY, 2.5)}
      ${cordH(186, 296, 70, 9)}
      ${clamp(240, 70, 0)}
      ${T(240, 118, 'クランプ', 'tx-s')}
      ${T(160, 160, '1899ねん マジェニス', 'tx-s')}`,
  };

  F['nhi-early'] = {
    alt: '20せいきには、うまれて すぐ とめるのが ふつうに なった。しゅじゅつで うまれる あかちゃんが ふえた こと、こうたいの びょうきを ふせぐ かんがえ、ゆけつに つかう かんがえ、などが りゆうに あげられて いる',
    box: '0 0 320 200',
    svg: `
      ${T(160, 24, '20せいき：すぐ とめる', 'tx')}
      ${card(14, 44, 92, 110, '#fffdf8', GRAY)}
      <rect x="34" y="70" width="52" height="34" rx="4" style="fill:#cde2e8;stroke:${INK};stroke-width:1.2"/>
      <circle cx="60" cy="62" r="6" style="fill:${YEL}"/>
      ${T(60, 130, 'しゅじゅつで', 'tx-s')}${T(60, 146, 'うまれる', 'tx-s')}
      ${card(114, 44, 92, 110, '#fffdf8', GRAY)}
      ${[0, 1, 2].map(i => `<path d="M${140 + i * 14} ${74 + (i % 2) * 10}l6 -8l6 8" style="fill:none;stroke:${PUR};stroke-width:2.4"/>`).join('')}
      <circle cx="160" cy="100" r="9" style="fill:${RED};opacity:.8"/>
      ${T(160, 130, 'こうたいを', 'tx-s')}${T(160, 146, 'ふせぐ', 'tx-s')}
      ${card(214, 44, 92, 110, '#fffdf8', GRAY)}
      <rect x="244" y="62" width="32" height="40" rx="6" style="fill:${RED};opacity:.85"/>
      ${line('M260 102V116', INK, 1.6)}
      ${T(260, 130, 'ゆけつに', 'tx-s')}${T(260, 146, 'つかう', 'tx-s')}
      ${clamp(160, 180, 90)}`,
  };

  F['nhi-wait'] = {
    alt: 'いまは また すこし まつ。せかいほけんきかんは、うまれて 1ぷんより まえには とめない ことを すすめ、アメリカの がっかいは すくなくとも 30〜60びょう まつ ことを すすめて いる',
    box: '0 0 320 200',
    svg: (() => {
      const [bx, by] = babyNavel(84, 120, 1.1);
      return `
      <circle cx="250" cy="62" r="40" style="fill:#fffdf8;stroke:${INK};stroke-width:2"/>
      <path d="M250 62L250 30A32 32 0 0 1 282 62Z" style="fill:${GREEN};opacity:.5"/>
      ${line('M250 62V30M250 62L270 70', INK, 2.4)}
      ${T(250, 120, '1ぷん まつ', 'tx')}
      ${baby(84, 120, 1.1)}
      ${cordH(bx, 210, by + 4, 7)}
      ${clamp(200, by + 4, 0)}
      ${T(160, 192, 'せかいほけんきかん：1ぷんより まえには とめない', 'tx-s')}`;
    })(),
  };

  // ---------- にほん ----------
  F['nhi-bamboo'] = {
    alt: '720ねんの『にほんしょき』には、たけの かたなで へその おを きった はなしが ある。えどじだいの なかごろには こがたなで きって いる',
    box: '0 0 320 190',
    svg: `
      ${cordH(30, 290, 70, 9)}
      <path d="M90 40L120 104" style="stroke:#8fb36a;stroke-width:10;stroke-linecap:round"/>
      <path d="M96 52l8 -3M102 66l8 -3M108 80l8 -3" style="stroke:#5f8240;stroke-width:1.6"/>
      ${T(104, 130, 'たけの かたな', 'tx-s')}${T(104, 148, '720ねん', 'tx-s')}
      <path d="M220 40L236 92" style="stroke:#b8c2c6;stroke-width:6;stroke-linecap:round"/>
      <path d="M234 86L242 112" style="stroke:#7a5236;stroke-width:8;stroke-linecap:round"/>
      ${T(232, 136, 'こがたな', 'tx-s')}${T(232, 154, 'えどじだい', 'tx-s')}
      ${T(160, 182, 'むかしの にほんの きりかた', 'tx-s')}`,
  };

  F['nhi-ena-oke'] = {
    alt: 'うまれた あとの たいばん（えな）は、たいせつに おさめられた。へいじょうきょうの あとから つぼ、へいあんじだいは かめの そこに おかね 5まい、えどじだいは つる・かめ・まつ・たけを えがいた えなおけ',
    box: '0 0 320 200',
    svg: `
      <path d="M30 80C30 60 46 54 56 54C66 54 82 60 82 80V140C82 156 30 156 30 140Z" style="fill:#b0835a;opacity:.85;stroke:${INK};stroke-width:1.4"/>
      ${T(56, 176, 'つぼ', 'tx-s')}${T(56, 194, 'ならじだい', 'tx-s')}
      <path d="M118 70H202L194 150H126Z" style="fill:#c9a57a;stroke:${INK};stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${132 + i * 14}" cy="140" r="6" style="fill:${YEL};stroke:#8a6b2a;stroke-width:1"/>`).join('')}
      ${T(160, 176, 'おかね 5まい', 'tx-s')}${T(160, 194, 'へいあんじだい', 'tx-s')}
      <path d="M232 72H300L292 150H240Z" style="fill:#d9b98a;stroke:${INK};stroke-width:1.4"/>
      <path d="M246 112C252 100 262 100 266 110" style="fill:none;stroke:#e5b844;stroke-width:2"/>
      <path d="M270 96l8 -10l8 10" style="fill:none;stroke:#7fb36a;stroke-width:2"/>
      <path d="M232 72C232 62 300 62 300 72" style="fill:#e8d3b0;stroke:${INK};stroke-width:1.4"/>
      ${T(266, 176, 'えなおけ', 'tx-s')}${T(266, 194, 'えどじだい', 'tx-s')}
      ${T(160, 30, 'たいばん（えな）を おさめる', 'tx')}`,
  };

  F['nhi-meiji'] = {
    alt: 'めいじじだいには、えなの あつかいは えいせいの もんだいに なり、1886ねんから 1912ねんに ぜんこくで きまりが できた。いまは しょりぎょうしゃが きまりに したがって あつめて しょぶんする',
    box: '0 0 320 200',
    svg: `
      ${card(20, 30, 120, 120, '#fffdf8', BRN)}
      ${T(80, 62, 'きまり', 'tx')}
      ${line('M40 80H120M40 96H120M40 112H120M40 128H100', '#cfc6b4', 2)}
      ${T(80, 176, '1886〜1912ねん', 'tx-s')}
      ${go('M150 90L178 90', GRAY, 2.5)}
      <rect x="190" y="70" width="110" height="56" rx="8" style="fill:#e4eef1;stroke:${INK};stroke-width:1.4"/>
      <circle cx="214" cy="132" r="10" style="fill:#5b5a52"/><circle cx="276" cy="132" r="10" style="fill:#5b5a52"/>
      ${T(245, 104, 'しょりぎょうしゃ', 'tx-s')}
      ${T(245, 176, 'いま', 'tx-s')}`,
  };

  F['nhi-keep'] = {
    alt: 'かわいて とれた へそのおを、きねんに はこに とって おく いえも おおい。えどとうきょうはくぶつかんには、1859ねんの へそのおが のこって いる。いつ はじまった ならわしかは わかって いない',
    box: '0 0 320 190',
    svg: `
      ${box(40, 70, 110, 70)}
      ${T(95, 114, 'へそのお', 'tx-s')}
      ${T(95, 166, 'いえの はこ', 'tx-s')}
      ${card(184, 50, 116, 100, '#fffdf8', BRN)}
      ${T(242, 82, '1859ねん', 'tx')}
      ${T(242, 106, 'えどじだいの', 'tx-s')}${T(242, 124, 'おわり', 'tx-s')}
      ${T(242, 172, 'はくぶつかん', 'tx-s')}`,
  };

  F['nhi-look'] = {
    alt: 'いえに へそのおの はこが あれば、おとなに だして もらって、はこに かいて ある なまえや うまれた ひを よむ。なかの へそのおは もろいので さわらずに みるだけ',
    box: '0 0 320 210',
    svg: `
      ${box(70, 90, 150, 80)}
      <rect x="94" y="104" width="102" height="52" rx="4" style="fill:#fffdf8;stroke:#9c7a4f;stroke-width:1.2"/>
      ${T(145, 124, 'なまえ', 'tx-s')}${T(145, 146, 'うまれた ひ', 'tx-s')}
      <circle cx="258" cy="70" r="34" style="fill:none;stroke:${INK};stroke-width:3"/>
      ${line('M282 94L304 116', INK, 5)}
      ${T(258, 76, 'よむ', 'tx')}
      ${T(145, 198, 'なかは さわらずに みるだけ', 'tx')}
      ${T(145, 40, 'おとなに だして もらう', 'tx-s')}`,
  };
})();
