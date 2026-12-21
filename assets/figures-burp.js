// げっぷの絵（brp- きほん・たんさん・あかちゃん、brp-cow- うし、brp-hi- れきし、brp-w- ことば）。部品は figures-kit2.js。
// 色の約束：のみこんだ くうき＝みずいろの あわ、たんさんの ガス＝しろい あわ（はいいろの ふち）、いぶくろ＝もも、
// しょくどう（のどから いへの くだ）＝うすい ちゃいろ、いの いりぐちの とびら＝あか、メタン＝きいろ、うし＝しろと ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const AIR = C.waterL, AIRL = '#8fb8d0', STOM = C.pink, TUBE = '#d8b99a', GATE = C.red, CH4 = C.yellow;
  const big = (x, y, s, size = 40, col = '#5b4636') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;
  const bub = (x, y, r = 6, fill = AIR) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${fill};stroke:${AIRL};stroke-width:1.5"/>`;
  const fizz = (x, y, n = 5, w = 30, h = 40) => Array.from({ length: n }, (_, i) => bub(x + ((i * 37) % w), y - ((i * 23) % h), 2.5 + (i % 3), '#ffffff')).join('');
  // からだの なか（よこから）。くち (150,46)、しょくどう、いぶくろ。o.air: いの うえの くうき、o.gate: 'open'|'closed'、o.up: げっぷの やじるし
  const body = (o = {}) => {
    const st = 'M150 118C150 108 166 104 178 110C214 120 232 146 222 168C212 186 176 186 160 172C146 160 150 140 150 118Z';
    return `<g transform="translate(28 4) scale(0.82)"><path d="M96 40C96 14 122 4 146 6C170 8 184 24 182 42L192 50L182 56C182 66 176 72 164 72L158 74V96" style="fill:${C.skin};stroke:#c9a88a;stroke-width:2"/>
      <circle cx="160" cy="30" r="3" class="coal"/>
      <path d="M152 58C144 60 140 70 150 98V118" style="fill:none;stroke:${TUBE};stroke-width:12;stroke-linecap:round"/>
      <path d="${st}" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/>
      ${o.air ? `<path d="M160 116C170 108 196 112 210 126C196 128 172 126 160 116Z" style="fill:${AIR};stroke:${AIRL};stroke-width:1.5"/>` : ''}
      ${o.gate === 'open' ? `<path d="M142 116h6M158 116h6" style="stroke:${GATE};stroke-width:4;stroke-linecap:round"/>` : `<path d="M142 116h22" style="stroke:${GATE};stroke-width:4;stroke-linecap:round"/>`}
      ${o.up ? `${bub(150, 100, 5)}${bub(149, 82, 5)}${bub(150, 64, 5)}${A('M130 104V64')}` : ''}</g>`;
  };
  // コップの たんさん
  const glass = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -40L-20 40H20L26 -40Z" style="fill:${o.fill || '#f4e1c1'};stroke:#9aa5a9;stroke-width:2"/>${fizz(-14, 30, 7, 28, 60)}</g>`;
  // うし
  const cow = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-56" y="-24" width="100" height="50" rx="22" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/>
      <path d="M-30 -20q14 10 4 26q-14 -2 -16 -18z" style="fill:#5b4636"/><path d="M14 -6q16 -4 18 14q-12 6 -22 -2z" style="fill:#5b4636"/>
      <rect x="-48" y="22" width="12" height="26" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/><rect x="24" y="22" width="12" height="26" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/>
      <ellipse cx="62" cy="-26" rx="22" ry="18" style="fill:#ffffff;stroke:#8c979b;stroke-width:2"/><ellipse cx="76" cy="-20" rx="10" ry="8" style="fill:${C.pink}"/>
      <path d="M48 -42l-8 -10M66 -44l6 -10" style="stroke:#b0835a;stroke-width:3;stroke-linecap:round"/><circle cx="58" cy="-30" r="2.5" class="coal"/>
      ${o.burp ? [0, 1, 2].map(i => `<path d="M${92 + i * 12} ${-30 - i * 4}q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${CH4};stroke-width:3"/>`).join('') : ''}</g>`;
  const baby = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="30" rx="16" ry="22" style="fill:${C.yellow}"/><circle r="18" style="fill:${C.skin}"/><path d="M-11 -2q4 3 8 0M3 -2q4 3 8 0" class="ln thin" style="fill:none"/><circle cx="0" cy="9" r="3" style="fill:#c9634e"/><circle cx="-11" cy="5" r="3" style="fill:#e3aab2"/><circle cx="11" cy="5" r="3" style="fill:#e3aab2"/></g>`;
  const book = (x, y, w = 60, h = 44, col = C.brown) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col}"/><rect x="${x + 6}" y="${y + 4}" width="${w - 12}" height="${h - 8}" rx="2" style="fill:#fffaf0"/><path d="M${x + w / 2} ${y + 4}V${y + h - 4}" style="stroke:${col};stroke-width:2"/>`;
  const tl = (items, y = 100) => {
    const n = items.length, x0 = 30, x1 = 290, dx = (x1 - x0) / (n - 1);
    return `<path d="M${x0 - 10} ${y}H${x1 + 10}" style="stroke:#8c979b;stroke-width:3"/>` + items.map(([yr, s, col], i) => {
      const x = x0 + i * dx, up = i % 2 === 0;
      return `<circle cx="${x}" cy="${y}" r="7" style="fill:${col || C.blue}"/>${T(x, up ? y - 16 : y + 26, yr, 'tx-s')}${T(x, up ? y - 32 : y + 42, s, 'tx-s')}`;
    }).join('');
  };
  const burpWord = (x, y, s = 'げっぷ') => `<ellipse cx="${x}" cy="${y}" rx="34" ry="18" style="fill:#ffffff;stroke:#9aa5a9;stroke-width:1.5"/>${T(x, y + 5, s, 'tx')}`;

  // ===== きほん =====
  F['burp-basics'] = {
    alt: 'のみこんだ くうきが いぶくろの うえに たまり、いの いりぐちが ひらいて、しょくどうを とおって くちから でるのが げっぷ',
    svg: `${body({ air: true, gate: 'open', up: true })}${burpWord(240, 40)}${T(250, 124, 'くうき', 'tx-s')}${A('M236 126Q224 122 212 122')}${cap('いの くうきが くちから でる')}`,
  };
  F['brp-swallow'] = {
    alt: 'たべたり のんだり する たびに、すこしの くうきも いっしょに のみこんで いる',
    svg: `${face(90, 86, 1.8, { mouth: 'open' })}${bub(130, 96, 6)}${bub(146, 104, 5)}${dot(122, 108, 5, C.orange)}${A('M120 120Q150 150 200 150')}${body({ air: true })}`,
    box: '0 0 320 200',
  };
  F['brp-swallow'].svg = `${face(80, 70, 1.6, { mouth: 'open' })}${bub(120, 80, 6)}${bub(136, 86, 5)}${bub(126, 100, 4)}${dot(112, 92, 5, C.orange)}${A('M100 120Q140 150 190 140')}<ellipse cx="240" cy="130" rx="44" ry="30" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/><path d="M214 112C226 104 252 106 266 116C250 120 228 120 214 112Z" style="fill:${AIR};stroke:${AIRL};stroke-width:1.5"/>${T(240, 84, 'いぶくろ', 'tx-s')}${cap('のむ たびに くうきも すこし はいる')}`;
  F['brp-float'] = {
    alt: 'くうきは かるいので、いの なかで たべものや のみものの うえに あつまる',
    svg: `<path d="M90 60C90 46 120 40 150 44C210 52 244 86 232 126C222 160 170 170 130 156C96 144 88 100 90 60Z" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/><path d="M92 92C130 84 190 84 236 100L232 126C222 160 170 170 130 156C96 144 88 120 92 92Z" style="fill:#e8c89a"/><path d="M94 62C120 50 170 52 222 76C200 84 130 84 94 80Z" style="fill:${AIR};stroke:${AIRL};stroke-width:1.5"/>${T(160, 72, 'くうき', 'tx-s')}${T(160, 130, 'たべもの・のみもの', 'tx-s')}${cap('くうきは うえに あつまる')}`,
  };
  F['brp-stretch'] = {
    alt: 'くうきが たまると いぶくろが のびる。すると いの いりぐちの きんにくが ゆるんで くうきを にがす',
    svg: `<ellipse cx="90" cy="110" rx="44" ry="32" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/><path d="M90 50V80" style="stroke:${TUBE};stroke-width:12"/><path d="M80 80h20" style="stroke:${GATE};stroke-width:4;stroke-linecap:round"/>${T(90, 168, 'とじて いる', 'tx-s')}${A('M146 110H172')}<ellipse cx="240" cy="114" rx="56" ry="40" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/><path d="M210 90C224 80 256 80 276 92C256 98 226 98 210 90Z" style="fill:${AIR};stroke:${AIRL};stroke-width:1.5"/><path d="M240 40V76" style="stroke:${TUBE};stroke-width:12"/><path d="M226 76h6M248 76h6" style="stroke:${GATE};stroke-width:4;stroke-linecap:round"/>${bub(240, 58, 5)}${T(240, 172, 'のびると ゆるむ', 'tx-s')}${cap('いが のびると とびらが ゆるむ')}`,
  };
  F['brp-gate'] = {
    alt: 'しょくどうの いちばん したの きんにくが ゆるんで、くうきの にげみちが ひらく',
    svg: `<path d="M160 20V110" style="stroke:${TUBE};stroke-width:30"/><ellipse cx="160" cy="146" rx="80" ry="34" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/><path d="M124 112h20M176 112h20" style="stroke:${GATE};stroke-width:7;stroke-linecap:round"/>${bub(160, 128, 8)}${bub(160, 88, 7)}${A('M160 118V60')}${T(250, 112, 'ゆるむ', 'tx-s')}${T(250, 40, 'しょくどう', 'tx-s')}${cap('いの いりぐちが ゆるむ')}`,
  };
  F['brp-up'] = {
    alt: 'くうきは しょくどうを のぼって、のどを とおり くちから でる',
    svg: `${body({ air: true, gate: 'open', up: true })}${T(70, 92, 'しょくどう', 'tx-s')}${A('M100 92H136')}${burpWord(250, 40, 'ゲフッ')}${cap('しょくどうを のぼって くちへ')}`,
  };
  F['brp-most'] = {
    alt: 'のみこんだ くうきの ほとんどは げっぷで でる。ちょうへ すすむのは ごく すこし',
    svg: `<rect x="40" y="70" width="230" height="36" rx="8" style="fill:${AIRL}"/><rect x="270" y="70" width="14" height="36" rx="4" style="fill:${C.orange}"/>${T(150, 94, 'げっぷで でる', 'tx-w')}${T(286, 130, 'ちょうへ', 'tx-s', 'end')}${cap('のみこんだ くうきの ほとんどは げっぷに')}`,
  };
  F['brp-lying'] = {
    alt: 'おきて いると くうきは げっぷで でやすい。ねて いると くうきは いの さきの ちょうの ほうへ すすみやすい',
    svg: `${kid(80, 40, 1)}${bub(116, 70, 4)}${A('M116 64V30')}${T(80, 160, 'おきて いる：げっぷ', 'tx-s')}<g transform="translate(240 120)"><rect x="-50" y="-10" width="100" height="22" rx="10" style="fill:${C.shirt || C.blue}"/>${face(-56, 0, 0.8)}</g>${bub(250, 118, 4)}${A('M256 118H282')}${T(240, 160, 'ねて いる：ちょうへ', 'tx-s')}${cap('からだの むきで くうきの ゆくえが かわる')}`,
  };
  F['brp-causes'] = {
    alt: 'はやぐい、たべながら しゃべる、ガム、たんさん。くうきを たくさん のみこむ もとに なる',
    svg: `${[['はやぐい', 50], ['しゃべる', 125], ['ガム', 200], ['たんさん', 275]].map(([s, x], i) => `${chip(x, 84, '', i === 3 ? '#f4e1c1' : C.grayL, 30)}${T(x, 140, s, 'tx-s')}`).join('')}${clock(50, 84, 18, 0, 2)}${say(105, 70, 40, 26, '…')}<rect x="186" y="78" width="28" height="12" rx="3" style="fill:${C.pink}"/>${fizz(264, 100, 6, 22, 30)}${cap('くうきを たくさん のみこむ もと')}`,
  };
  F['brp-normal'] = {
    alt: 'げっぷは だれにでも ある ふつうの こと。よぶんな くうきを だして いる',
    svg: `${kid(90, 40, 1, { mouth: 'o' })}${burpWord(170, 50, 'げぷ')}${adult(250, 30, 0.9, { mouth: 'o' })}${ok(160, 140, 14)}${cap('げっぷは からだの ふつうの はたらき')}`,
  };
  F['brp-hiccup'] = {
    alt: 'げっぷは くうきが くちから でる。しゃっくりは よこかくまくが ピクッと して こえの とびらが とじる。べつの もの',
    svg: `${chip(90, 80, 'げっぷ', AIR, 40)}${T(90, 146, 'いの くうきが でる', 'tx-s')}${chip(230, 80, 'しゃっくり', '#f6ecc9', 40)}${T(230, 146, 'よこかくまくが ピクッ', 'tx-s')}${T(160, 86, '≠', 'tx-b')}${cap('げっぷと しゃっくりは ちがう')}`,
  };
  F['brp-fart'] = {
    alt: 'げっぷは のみこんだ くうき。おならは のみこんだ くうきと、ちょうの さいきんが つくる ガス',
    svg: `${body({ air: true })}${T(250, 70, 'うえ：げっぷ', 'tx-s')}${T(260, 150, 'した：おなら', 'tx-s')}${A('M254 130V100')}${cap('くちから でる ガスと おしりから でる ガス')}`,
  };
  F['brp-look'] = {
    alt: 'たんさんを のんだ あと、なんぷんで げっぷが でるか とけいで みる',
    svg: `${glass(70, 100, 1)}${A('M106 100H136')}${kid(180, 46, 0.9, { mouth: 'o' })}${clock(270, 70, 22, 0, 5)}${T(270, 120, 'なんぷん？', 'tx-s')}${cap('のんでから なんぷんで でるか みよう')}`,
  };
  F['brp-look-slow'] = {
    alt: 'ゆっくり たべた ときと、いそいで たべた ときで、げっぷの でかたを くらべる',
    svg: `${clock(80, 80, 24, 0, 20)}${T(80, 130, 'ゆっくり', 'tx-s')}${clock(240, 80, 24, 0, 5)}${T(240, 130, 'いそいで', 'tx-s')}${T(160, 86, 'くらべる', 'tx-s')}${cap('たべかたで げっぷは かわる？')}`,
  };

  // ===== たんさん =====
  F['burp-soda'] = {
    alt: 'たんさんを のむと、いの なかで ガスが あわに なって、げっぷで でて くる',
    svg: `${glass(60, 110, 1.1)}${A('M96 110H124')}${body({ air: true, gate: 'open', up: true })}${fizz(176, 140, 6, 30, 20)}${cap('たんさんの ガスが げっぷに なる')}`,
  };
  F['brp-co2'] = {
    alt: 'たんさんいんりょうには、にさんかたんその ガスが みずに とけこんで いる',
    svg: `<rect x="110" y="40" width="100" height="120" rx="14" style="fill:#f4e1c1;stroke:#9aa5a9;stroke-width:2"/>${Array.from({ length: 14 }, (_, i) => dot(124 + (i * 29) % 72, 58 + (i * 41) % 92, 3, '#9aa5a9')).join('')}${T(258, 90, 'とけた', 'tx-s')}${T(258, 108, 'ガス', 'tx-s')}${A('M240 100H214')}${cap('みずに ガスが とけこんで いる')}`,
  };
  F['brp-pressure'] = {
    alt: 'つめた ばかりの たんさんの ボトルの なかは、20どで やく 4きあつ、30どで 5、50どで 8。あたたかいほど ガスが そとへ でようと する',
    svg: `${bar(70, 54, 80, 22, C.blue, '20ど', '4')}${bar(70, 90, 100, 22, C.orange, '30ど', '5')}${bar(70, 126, 160, 22, C.red, '50ど', '8')}${T(260, 40, 'きあつ', 'tx-s')}${cap('あたたかいほど おす ちからが つよい')}`,
  };
  F['brp-warm'] = {
    alt: 'からだの なかは あたたかいので、とけて いた ガスが あわに なって でて くる',
    svg: `<ellipse cx="160" cy="104" rx="90" ry="58" style="fill:${STOM};stroke:#c98a93;stroke-width:2"/>${fizz(120, 140, 9, 80, 70)}${T(160, 40, 'からだの なかは あたたかい', 'tx-s')}${cap('あたたまると ガスが あわに')}`,
  };
  F['brp-open'] = {
    alt: 'ふたを あけると しゅわっと あわが でる。おされて いた ガスが でて くる',
    svg: `<rect x="120" y="70" width="80" height="100" rx="12" style="fill:#f4e1c1;stroke:#9aa5a9;stroke-width:2"/><rect x="146" y="46" width="28" height="24" style="fill:#f4e1c1;stroke:#9aa5a9;stroke-width:2"/><rect x="140" y="20" width="40" height="14" rx="3" style="fill:${C.red}" transform="rotate(-20 160 27)"/>${fizz(148, 66, 6, 24, 40)}${T(250, 60, 'しゅわっ', 'tx')}${cap('ふたを あけると ガスが でる')}`,
  };
  F['brp-bottle'] = {
    alt: 'たんさんの ペットボトルの そこは、なかから おす ちからに たえる はなびらの かたち',
    svg: `<path d="M120 40H200V150C200 160 190 170 180 166L172 172L160 166L148 172L140 166C130 170 120 160 120 150Z" style="fill:#e8f2f4;stroke:#9aa5a9;stroke-width:2"/>${fizz(140, 140, 7, 40, 80)}${T(254, 130, 'はなびらの そこ', 'tx-s')}${A('M240 140L206 160')}${cap('おす ちからに たえる そこ')}`,
  };
  F['brp-co2-burp'] = {
    alt: 'たんさんの げっぷには、のみこんだ くうきの ほかに、たんさんの ガスも まじる',
    svg: `${burpWord(160, 60, 'げっぷ')}${bub(130, 110, 10)}${T(130, 142, 'くうき', 'tx-s')}${bub(190, 110, 10, '#ffffff')}${T(190, 142, 'たんさんの ガス', 'tx-s')}${cap('ふたつの ガスが まじる')}`,
  };
  F['brp-bread'] = {
    alt: 'パンの きじも、オーブンで あたたまると、みずに とけて いた たんさんガスが でて きて ふくらむ',
    svg: `<rect x="40" y="110" width="100" height="40" rx="18" style="fill:#e8c89a"/>${A('M150 120H176')}<path d="M190 150V110C190 70 290 70 290 110V150Z" style="fill:#d9a764"/>${fizz(210, 140, 6, 60, 50)}${T(90, 96, 'やくまえ', 'tx-s')}${T(240, 60, 'オーブンで ふくらむ', 'tx-s')}${cap('パンも あたたまると ガスが でる')}`,
  };
  F['brp-look-soda'] = {
    alt: 'ひやした たんさんと ぬるい たんさん、あけた ときの あわを くらべる。おとなが あける',
    svg: `${glass(90, 100, 1)}${T(90, 160, 'ひやした', 'tx-s')}${glass(230, 100, 1, { fill: '#f0d2a8' })}${fizz(214, 70, 8, 34, 50)}${T(230, 160, 'ぬるい', 'tx-s')}${cap('あわの でかたを くらべて みよう')}`,
  };

  // ===== あかちゃん =====
  F['burp-baby'] = {
    alt: 'ミルクの あと、あかちゃんを たてに だいて せなかを とんとん すると げっぷが でる',
    svg: `${adult(150, 40, 1, { shirt: C.green })}${baby(176, 54, 0.8)}<path d="M200 96q8 -6 14 0" style="fill:none;stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>${T(250, 60, 'とん とん', 'tx-s')}${burpWord(70, 50, 'けぷっ')}${cap('ミルクの あとの げっぷ')}`,
  };
  F['brp-baby-air'] = {
    alt: 'あかちゃんは のむ ときに くうきも のみこむ。げっぷで その くうきを だす',
    svg: `${baby(100, 80, 1.4)}<rect x="130" y="80" width="40" height="18" rx="6" style="fill:#ffffff;stroke:#9aa5a9;stroke-width:2" transform="rotate(-20 150 89)"/>${bub(130, 110, 5)}${bub(146, 118, 4)}${A('M180 110H220')}${burpWord(260, 110, 'けぷっ')}${cap('のむ ときの くうきを だす')}`,
  };
  F['brp-baby-when'] = {
    alt: 'ほにゅうびんなら 60〜90ミリリットルごと、ぼにゅうなら はんたいの むねに かえる とき。のみおわったら かならず',
    svg: `<rect x="50" y="50" width="40" height="90" rx="12" style="fill:#ffffff;stroke:#9aa5a9;stroke-width:2"/><rect x="50" y="96" width="40" height="44" rx="6" style="fill:#f6f1e6"/>${[0, 1, 2].map(i => `<path d="M90 ${70 + i * 22}h10" style="stroke:#9aa5a9;stroke-width:2"/>`).join('')}${T(70, 160, '60〜90ごと', 'tx-s')}${T(210, 80, 'かえる とき', 'tx-s')}${T(210, 120, 'おわったら かならず', 'tx-s')}${cap('げっぷを させる タイミング')}`,
  };
  F['brp-baby-hold'] = {
    alt: 'げっぷの させかたは 3つ：かたに あごを のせる、ひざに すわらせて あごを ささえる、ひざに うつぶせ',
    svg: `${[['かたに', 60], ['ひざに すわる', 160], ['ひざに うつぶせ', 262]].map(([s, x]) => `${chip(x, 88, '', C.grayL, 40)}${T(x, 150, s, 'tx-s')}`).join('')}${baby(60, 76, 0.7)}${baby(160, 78, 0.7)}<g transform="translate(262 92) rotate(90)">${baby(0, 0, 0.7)}</g>${cap('3つの だきかた')}`,
  };
  F['brp-baby-often'] = {
    alt: 'よく はく、ぐずる あかちゃんは、もっと こまめに。ほにゅうびんなら 30ミリリットルごと、おっぱいなら 5ふんごと',
    svg: `<rect x="50" y="50" width="40" height="90" rx="12" style="fill:#ffffff;stroke:#9aa5a9;stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M90 ${60 + i * 16}h10" style="stroke:${C.red};stroke-width:2"/>`).join('')}${T(70, 160, '30ごと', 'tx-s')}${clock(220, 90, 26, 0, 5)}${T(220, 140, '5ふんごと', 'tx-s')}${cap('ぐずる ときは こまめに')}`,
  };
  const holdFig = (k, label, alt) => ({ alt, svg: `${k === 1 ? `${adult(140, 40, 1)}${baby(162, 56, 0.75)}` : k === 2 ? `${adult(110, 40, 1)}${baby(150, 104, 0.8)}<path d="M138 100q10 4 14 -6" style="fill:none;stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>` : `<rect x="70" y="110" width="180" height="26" rx="12" style="fill:${C.pants}"/><g transform="translate(160 100) rotate(-80)">${baby(0, 0, 0.8)}</g>`}${T(260, 60, 'とん とん', 'tx-s')}${cap(label)}` });
  F['brp-baby-hold1'] = holdFig(1, '1：かたに あごを のせる', 'おとなの かたに あかちゃんの あごを のせて、せなかを とんとん');
  F['brp-baby-hold2'] = holdFig(2, '2：ひざに すわらせ あごを ささえる', 'ひざに すわらせて、あごを てで ささえ、せなかを とんとん。のどは おさえない');
  F['brp-baby-hold3'] = holdFig(3, '3：ひざに うつぶせ', 'ひざに うつぶせに のせて、あたまを むねより たかく して、せなかを とんとん');
  F['brp-baby-cup'] = {
    alt: 'せなかは てのひらを まるく して やさしく とんとん。ひらたい てより やさしい',
    svg: `<path d="M90 70Q120 50 150 70Q140 110 120 116Q100 110 90 70Z" style="fill:${C.skin};stroke:#c9a88a;stroke-width:2"/><ellipse cx="120" cy="84" rx="16" ry="10" style="fill:#e2bfa0"/>${T(120, 150, 'まるい て', 'tx-s')}${ok(120, 30, 12)}<rect x="200" y="60" width="60" height="56" rx="10" style="fill:${C.skin};stroke:#c9a88a;stroke-width:2"/>${T(230, 150, 'ひらたい て', 'tx-s')}${cap('てを まるく して やさしく')}`,
  };
  F['brp-baby-spit'] = {
    alt: 'げっぷの ときに ミルクを すこし はく ことは よく ある。まいかい はく ときは おいしゃさんに そうだん',
    svg: `${baby(100, 80, 1.4)}${drop(104, 114, 0.9, '#ffffff')}${T(70, 166, 'すこし はく', 'tx-s')}${adult(240, 40, 0.9, { shirt: '#ffffff' })}${T(240, 166, 'しんぱいなら そうだん', 'tx-s')}${cap('すこし はくのは よく ある こと')}`,
  };
  F['brp-baby-wait'] = {
    alt: 'げっぷが でなければ、だきかたを かえて また なんぷんか。のんだ あとは 10〜15ふん たてに',
    svg: `${clock(90, 90, 28, 0, 15)}${T(90, 146, '10〜15ふん', 'tx-s')}${adult(220, 30, 0.9)}${baby(240, 48, 0.6)}${T(220, 172, 'たてに だく', 'tx-s')}${cap('のんだ あとは しばらく たてに')}`,
  };
  F['brp-baby-colic'] = {
    alt: 'あかちゃんが ながく なくのは ガスの せいと むかしは かんがえられたが、しらべると そうとは いえなかった',
    svg: `${baby(90, 80, 1.4)}${T(90, 30, 'えーん', 'tx')}${T(220, 70, 'ガスの せい？', 'tx')}${T(220, 100, 'しらべると ちがった', 'tx-s')}${cap('ながく なく わけは まだ なぞ')}`,
  };
  F['brp-look-baby'] = {
    alt: 'あかちゃんが いたら、おとなが せなかを とんとん する ところを みる。じぶんで やる ときは おとなと いっしょに',
    svg: `${adult(110, 40, 1)}${baby(136, 54, 0.8)}${kid(250, 70, 0.9)}${T(250, 40, 'みてる', 'tx-s')}${cap('おとなが やる ところを みて みよう')}`,
  };

  // ===== うし =====
  F['burp-cow'] = {
    alt: 'うしの げっぷには メタンと いう ガスが はいって いる',
    svg: `${cow(120, 110, 1.1, { burp: true })}${T(250, 40, 'メタン', 'tx')}${cap('うしの げっぷの メタン')}`,
  };
  F['brp-cow-rumen'] = {
    alt: 'うしの いちばん めの い（ルーメン）では、びせいぶつが くさを わけて、メタンや にさんかたんそを つくる',
    svg: `<ellipse cx="150" cy="100" rx="100" ry="62" style="fill:#d8c49a;stroke:#b0835a;stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 30} ${130}l10 -30" style="stroke:${C.green};stroke-width:4;stroke-linecap:round"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${90 + i * 24}" cy="${86 + (i % 2) * 14}" r="5" style="fill:${C.purple}"/>`).join('')}${fizz(200, 70, 5, 30, 26)}${T(150, 30, 'いちばん めの い', 'tx-s')}${T(286, 70, 'メタン', 'tx-s')}${cap('びせいぶつが くさを わける')}`,
  };
  F['brp-cow-out'] = {
    alt: 'できた メタンは、ほとんどが げっぷで くちから でる',
    svg: `${cow(120, 116, 1.1, { burp: true })}${A('M200 66H240')}${T(270, 96, 'くうきへ', 'tx-s')}${cap('メタンは ほとんど げっぷで でる')}`,
  };
  F['brp-cow-warm'] = {
    alt: 'メタンは ちきゅうを あたためる ちからが にさんかたんその 27〜30ばいと つよい',
    svg: `<circle cx="100" cy="100" r="50" style="fill:${C.blue}"/><path d="M70 80q20 -10 30 10q10 20 30 0" style="fill:${C.green}"/>${T(100, 170, 'ちきゅう', 'tx-s')}${bar(180, 70, 20, 20, '#9aa5a9', '', 'にさんかたんそ 1')}${bar(180, 110, 110, 20, CH4, '', '')}${T(236, 150, 'メタン 27〜30', 'tx-s')}${cap('メタンは あたためる ちからが つよい')}`,
  };
  F['brp-cow-share'] = {
    alt: 'せかいの うしや ひつじの げっぷの メタンの うち、やく 75は うし',
    svg: `<circle cx="160" cy="100" r="60" style="fill:#d8c49a"/><path d="M160 100L160 40A60 60 0 1 1 100 100Z" style="fill:${C.brown}"/>${T(180, 120, 'うし 75', 'tx-w')}${T(110, 70, 'ほか', 'tx-s')}${cap('げっぷの メタンの 4ぶんの 3は うし')}`,
  };
  F['brp-cow-japan'] = {
    alt: 'にほんの のうぎょうから でる おんしつこうか ガスの やく 27は、うしなどの げっぷの メタン',
    svg: `<rect x="40" y="80" width="240" height="34" rx="8" style="fill:#d8c49a"/><rect x="40" y="80" width="65" height="34" rx="8" style="fill:${CH4}"/>${T(72, 102, '27', 'tx')}${T(160, 66, 'にほんの のうぎょうの ガス', 'tx-s')}${T(72, 140, 'げっぷの メタン', 'tx-s')}${cap('のうぎょうの ガスの 4ぶんの 1 あまり')}`,
  };
  F['brp-cow-chamber'] = {
    alt: 'はかりかた：うしを へやに いれて ガスを ぜんぶ あつめる（チャンバー）。せいかくだが おかねが かかる',
    svg: `<rect x="40" y="40" width="200" height="130" rx="8" style="fill:#eef1f2;stroke:#9aa5a9;stroke-width:3"/>${cow(120, 120, 0.8)}<path d="M240 60H290" style="stroke:#9aa5a9;stroke-width:10"/>${A('M250 60H290')}${cap('へやで ぜんぶ あつめて はかる')}`,
  };
  F['brp-cow-sniffer'] = {
    alt: 'はかりかた：えさ ばの いきの いちぶを すいとって、メタンと にさんかたんその わりあいを はかる（スニファー）',
    svg: `${cow(110, 120, 0.9)}<rect x="196" y="80" width="60" height="40" rx="6" style="fill:#e8c89a"/><path d="M226 80V40H290" style="fill:none;stroke:#9aa5a9;stroke-width:5"/>${bub(240, 60, 4, CH4)}${T(270, 30, 'すいとる', 'tx-s')}${T(226, 140, 'えさ ば', 'tx-s')}${cap('いきの いちぶを すって はかる')}`,
  };
  F['brp-cow-formula'] = {
    alt: 'ちちの りょう、からだの おもさ、ちちの なかみから、1にちの メタンの りょうを みつもる しきを つくった',
    svg: `${chip(60, 80, 'ちちの りょう', '#ffffff', 34)}${chip(150, 80, 'おもさ', '#f6ecc9', 34)}${chip(240, 80, 'ちちの なかみ', '#ffffff', 34)}${A('M150 120V146')}${T(160, 172, '1にちの メタンを みつもる', 'tx-s')}`,
  };
  F['brp-cow-fao'] = {
    alt: 'えいよう・けんこう・ひんしゅを よく して、2030ねんまでに かちくの メタンを 30 へらす もくひょう',
    svg: `${bar(60, 70, 200, 26, CH4, 'いま', '')}${bar(60, 110, 140, 26, '#d8c49a', '2030', '')}${T(220, 128, '30 へらす', 'tx-s', 'start')}${cap('2030ねんまでに へらす もくひょう')}`,
  };
  F['brp-cow-seaweed'] = {
    alt: 'オーストラリアでは、カギケノリと いう かいそうを すこし えさに まぜて、メタンを へらす とりくみが ある',
    svg: `${cow(110, 120, 0.9)}<path d="M240 150c-10 -20 10 -30 0 -50c-10 -20 10 -30 0 -50M256 150c-6 -20 10 -30 2 -50" style="fill:none;stroke:${C.red};stroke-width:5;stroke-linecap:round"/>${T(250, 172, 'かいそう', 'tx-s')}${cap('かいそうを まぜて メタンを へらす')}`,
  };
  F['brp-cow-o4'] = {
    alt: 'ひとの おならの メタンも、うしの げっぷの メタンも、さいきんが たべものを わけて つくる。でる ところが ちがう',
    svg: `${chip(90, 80, 'ひとの ちょう', '#f6ecc9', 40)}${T(90, 146, 'おならで でる', 'tx-s')}${chip(230, 80, 'うしの い', '#d8c49a', 40)}${T(230, 146, 'げっぷで でる', 'tx-s')}${T(160, 86, '＝', 'tx-b')}${cap('さいきんが つくる ガス')}`,
  };
  F['brp-look-cow'] = {
    alt: 'ぼくじょうや どうぶつえんで、うしが くちを もぐもぐ うごかして いる ところを さくの そとから みる',
    svg: `${cow(120, 110, 1)}<path d="M30 150H300M40 120V170M100 120V170M160 120V170M220 120V170M280 120V170M30 130H300" style="stroke:${C.brown};stroke-width:4"/>${kid(270, 40, 0.6)}${cap('さくの そとから うしを みよう')}`,
  };

  // ===== れきし =====
  F['burp-history'] = {
    alt: 'げっぷが おおすぎる ひとは くうきの のみすぎと かんがえられて いたが、2004ねんに くだの なかを はかると、いまで いかない げっぷが あると わかった',
    svg: `${body({ gate: 'closed' })}${bub(150, 90, 5)}${bub(149, 74, 5)}<path d="M128 72V100M136 104V72" style="stroke:#8c979b;stroke-width:2"/>${A('M126 100V66')}${T(250, 120, 'いまで いかない', 'tx-s')}${T(250, 40, '2004ねん', 'tx')}${cap('げっぷの しらべかたが かわった')}`,
  };
  F['brp-hi-old'] = {
    alt: '1241ねんの じしょ『るいじゅみょうぎしょう』にも「おくび」が ある。むかしから ある ことば',
    svg: `${book(50, 60, 90, 70, C.brown)}${T(95, 150, '1241ねん', 'tx-s')}${book(180, 60, 90, 70, C.purple)}${T(225, 150, '1275ねん', 'tx-s')}${T(95, 100, 'おくび', 'tx-s')}${T(225, 100, 'あいき', 'tx-s')}${cap('むかしの じしょに ある げっぷ')}`,
  };
  F['brp-hi-aero'] = {
    alt: 'むかしの かんがえ：げっぷが おおい ひとは くうきを のみすぎて いる',
    svg: `${face(100, 90, 1.6, { mouth: 'open' })}${[0, 1, 2, 3].map(i => bub(140 + i * 12, 96 + (i % 2) * 8, 5)).join('')}${A('M200 100H230')}${burpWord(270, 100, 'げっぷ')}${cap('むかし：くうきの のみすぎ？')}`,
  };
  F['brp-hi-xray'] = {
    alt: 'いの なかの くうきの おおきさは レントゲンで みた',
    svg: `<rect x="80" y="30" width="160" height="140" rx="10" style="fill:#2f3d55"/><ellipse cx="170" cy="110" rx="50" ry="36" style="fill:#5a6b85"/><path d="M134 96C150 82 184 82 206 96C186 102 150 102 134 96Z" style="fill:#0f1626"/>${T(160, 60, 'くうき', 'tx-w')}${cap('レントゲンで いの くうきを みた')}`,
  };
  F['brp-hi-probe'] = {
    alt: 'ほそい くだを はなから しょくどうに いれ、でんきの とおりやすさで くうきと みずの うごきを はかった',
    svg: `${body({ gate: 'closed' })}<path d="M176 42C160 50 146 66 150 100V124" style="fill:none;stroke:#5b4636;stroke-width:2.5"/>${[0, 1, 2, 3].map(i => `<circle cx="${150 - (i === 0 ? -4 : 0)}" cy="${70 + i * 16}" r="3" style="fill:${C.yellow}"/>`).join('')}${T(260, 90, 'でんきで はかる', 'tx-s')}${A('M226 92H164')}${cap('ほそい くだで しょくどうを はかる')}`,
  };
  F['brp-hi-two'] = {
    alt: 'げっぷは 2しゅるい：いから くる げっぷと、しょくどうに すいこんで すぐ だす げっぷ',
    svg: `<path d="M80 40V140" style="stroke:${TUBE};stroke-width:14"/><ellipse cx="80" cy="160" rx="34" ry="18" style="fill:${STOM}"/>${A('M60 150V50')}${T(80, 30, 'いから', 'tx-s')}<path d="M230 40V140" style="stroke:${TUBE};stroke-width:14"/><ellipse cx="230" cy="160" rx="34" ry="18" style="fill:${STOM}"/>${A('M210 50V100')}${A('M250 100V50')}${T(230, 30, 'いまで いかない', 'tx-s')}${cap('げっぷは 2しゅるい')}`,
  };
  F['brp-hi-result'] = {
    alt: 'くうきを のみこむ かいすうや いからの げっぷは、げっぷの おおい ひとも そうでない ひとも おなじ くらい。いまで いかない げっぷは おおい ひとだけに あった',
    svg: `${bar(100, 60, 80, 22, AIRL, 'いから', '')}${bar(100, 86, 80, 22, '#c9a88a', '', '')}${bar(100, 126, 4, 22, AIRL, 'いまで いかない', '')}${bar(100, 152, 100, 22, '#c9a88a', '', '')}<rect x="30" y="30" width="12" height="10" style="fill:${AIRL}"/>${T(46, 39, 'こまって いない', 'tx-s', 'start')}<rect x="150" y="30" width="12" height="10" style="fill:#c9a88a"/>${T(166, 39, 'こまって いる', 'tx-s', 'start')}${T(250, 76, 'おなじ くらい', 'tx-s')}${T(250, 166, 'おおい ひとだけ', 'tx-s')}${cap('ちがいは「いまで いかない」げっぷ')}`,
  };
  F['brp-hi-unknown'] = {
    alt: 'げっぷの 1かい 1かいが どこから きたのか、みわける ほうほうが なかった',
    svg: `${burpWord(90, 80, 'げっぷ')}${burpWord(160, 120, 'げっぷ')}${burpWord(230, 80, 'げっぷ')}${T(90, 50, '？', 'tx-b')}${T(230, 50, '？', 'tx-b')}${cap('どこから きたのか わからない')}`,
  };
  F['brp-hi-hrm'] = {
    alt: 'しょくどうの あつりょくと でんきの とおりやすさを いっしょに はかって、げっぷの しくみを しらべた',
    svg: `<path d="M100 30V170" style="stroke:${TUBE};stroke-width:30"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="96" y="${40 + i * 18}" width="8" height="8" style="fill:${i % 2 ? C.yellow : C.blue}"/>`).join('')}${T(210, 80, 'あつりょく', 'tx-s')}${T(210, 120, 'でんき', 'tx-s')}<rect x="160" y="70" width="16" height="12" style="fill:${C.blue}"/><rect x="160" y="110" width="16" height="12" style="fill:${C.yellow}"/>${cap('2つを いっしょに はかる')}`,
  };
  F['brp-hi-speech'] = {
    alt: 'いまで いかない げっぷには、ことばの せんせいと いきの しかたを れんしゅうする ほうほうが ためされて いる',
    svg: `${adult(90, 40, 0.9, { shirt: C.purple })}${kid(220, 60, 0.9)}${say(130, 30, 90, 30, 'すう、はく')}${cap('いきの しかたを れんしゅう')}`,
  };
  F['brp-hi-colic'] = {
    alt: 'あかちゃんが ながく なくのは おなかの ガスの せいと かんがえられた。しらべると ガスは ふえて いなかった',
    svg: `${baby(90, 80, 1.4)}${T(90, 30, 'えーん', 'tx')}${bub(150, 100, 6)}${ng(150, 100, 12)}${T(240, 90, 'ガスは', 'tx-s')}${T(240, 110, 'ふえて いなかった', 'tx-s')}${cap('むかしの かんがえを たしかめた')}`,
  };
  F['brp-hi-people'] = {
    alt: 'げっぷの なぞを しらべた ひとたち',
    svg: `${[['ブレデノールト', 70, C.blue], ['ヘミンク', 160, C.green], ['のうけんきこう', 250, C.brown]].map(([s, x, col]) => `${adult(x, 46, 0.7, { shirt: col })}${T(x, 150, s, 'tx-s')}`).join('')}${cap('げっぷを しらべた ひとたち')}`,
  };
  F['brp-hi-timeline'] = {
    alt: 'ねんぴょう：1241 おくび、1932 えいごの バープ、2004 いまで いかない げっぷ、2010 いきの れんしゅう、2020 かいそうの かいしゃ',
    svg: `${tl([['1241', 'おくび', C.brown], ['1932', 'バープ', C.orange], ['2004', '2しゅるい', C.blue], ['2010', 'れんしゅう', C.green], ['2020', 'かいそう', C.red]], 100)}${cap('げっぷの ねんぴょう')}`,
  };
  F['brp-hi-look'] = {
    alt: 'くちを とじて ゆっくり はなで いきを すると、げっぷが へるか、じぶんで くらべる',
    svg: `${face(100, 90, 1.6, { mouth: 'flat' })}${A('M140 80H170')}${[0, 1, 2].map(i => `<path d="M${116 + i * 8} 70q6 -6 0 -12" style="fill:none;stroke:#9aa5a9;stroke-width:2"/>`).join('')}${T(240, 86, 'ゆっくり', 'tx-s')}${T(240, 106, 'はなで いき', 'tx-s')}${cap('いきの しかたで かわるか みよう')}`,
  };

  // ===== ことば =====
  F['burp-words'] = {
    alt: '「げっぷ」は じしょでは「おくび」や「あいき（噯気）」とも いう',
    svg: `${burpWord(80, 90, 'げっぷ')}${T(150, 96, '＝', 'tx-b')}${big(220, 84, 'おくび', 26)}${big(220, 130, '噯気', 30)}${cap('げっぷの べつの なまえ')}`,
  };
  F['brp-w-okubi'] = {
    alt: '「おくびにも ださない」は、かくして そぶりも みせない こと',
    svg: `${face(100, 90, 1.6, { mouth: 'flat' })}<rect x="160" y="60" width="90" height="60" rx="8" style="fill:#f6ecc9;stroke:#b0835a;stroke-width:2"/>${T(205, 96, 'ひみつ', 'tx-s')}${cap('おくびにも ださない')}`,
  };
  F['brp-w-yawn'] = {
    alt: 'むかしの じしょでは「おくび」は あくびの いみも あった',
    svg: `${big(90, 100, 'おくび', 28)}${T(160, 100, '→', 'tx-b')}${face(240, 90, 1.4, { eyes: 'closed', mouth: 'open' })}${T(240, 150, 'あくび', 'tx-s')}${cap('おくびは あくびの ことも')}`,
  };
  F['brp-w-aiki'] = {
    alt: '1275ねんの『みょうごき』に「あいき」は あらい いきと ある',
    svg: `${book(60, 60, 90, 70, C.purple)}${T(105, 150, 'みょうごき', 'tx-s')}${say(180, 70, 110, 40, 'あらい いき')}${cap('「あいき」は あらい いき')}`,
  };
  F['brp-w-burp'] = {
    alt: 'えいごの バープは 1932ねんの アメリカで うまれた、おとを まねた ことば',
    svg: `${burpWord(110, 90, 'バープ')}${T(110, 140, '1932ねん アメリカ', 'tx-s')}${baby(240, 80, 1)}${T(240, 140, '1940ねん「〜させる」', 'tx-s')}${cap('バープは おとまね')}`,
  };
  F['brp-w-belch'] = {
    alt: 'もう ひとつの えいご ベルチは、ふるい えいごの ベアルカンから。かざんや たいほうにも つかわれた',
    svg: `${burpWord(80, 90, 'ベルチ')}<path d="M190 150L235 80L280 150Z" style="fill:${C.brown}"/>${[0, 1, 2].map(i => `<circle cx="${220 + i * 10}" cy="${56 - i * 12}" r="${8 + i * 3}" style="fill:#c8ced0"/>`).join('')}${T(80, 140, 'かざんにも', 'tx-s')}${cap('ベルチは ふるい えいごから')}`,
  };
  F['brp-w-zoku'] = {
    alt: 'ふだんの ことばは「げっぷ」、じしょや いがくの ことばは「おくび」「あいき」',
    svg: `${burpWord(90, 90, 'げっぷ')}${T(90, 140, 'ふだん', 'tx-s')}${book(180, 56, 100, 70, C.blue)}${T(230, 96, 'あいき', 'tx-s')}${T(230, 150, 'じしょ・いがく', 'tx-s')}${cap('ふだんの ことばと じしょの ことば')}`,
  };
  F['brp-w-eruct'] = {
    alt: 'えいごでも、ふだんは バープ、いがくでは エラクテーション',
    svg: `${burpWord(90, 90, 'バープ')}${T(90, 140, 'ふだん', 'tx-s')}<rect x="170" y="60" width="120" height="60" rx="10" style="fill:#eef1f2;stroke:#9aa5a9;stroke-width:2"/>${T(230, 96, 'エラクテーション', 'tx-s')}${T(230, 150, 'いがく', 'tx-s')}${cap('えいごも ふたつに わかれる')}`,
  };
  F['brp-w-look'] = {
    alt: 'じしょで「げっぷ」と「おくび」を ひいて、せつめいを くらべる',
    svg: `${book(40, 50, 100, 90, C.blue)}${T(90, 100, 'げっぷ', 'tx-s')}${T(160, 100, 'と', 'tx')}${book(180, 50, 100, 90, C.green)}${T(230, 100, 'おくび', 'tx-s')}${cap('じしょで くらべて みよう')}`,
  };
})();
