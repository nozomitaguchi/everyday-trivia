// カモの絵（dkb- きほん、dkv- こガモと なみ、dke- エクリプス、dkh- すりこみの れきし、dka- アヒル、dkk- ことば）。部品は figures-kit2.js。
// 色の約束：マガモの おす＝みどりの あたま・しろい くびわ・ちゃいろの むね・はいいろの からだ、めす＝ちゃいろ、ひな＝きいろっぽい ちゃいろ、
// アヒル＝しろ、くちばしと あし＝だいだい、みず＝みずいろ、なみ＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, ng, ok, chip, bar, say, sun, moon, star } = window.AHA_KIT2;
  const MH = '#2f7a55', MB = '#cfcac0', MBR = '#8a5a3c', FB = '#a8835a', FD = '#7d5f3d', CH = '#d9b25a', CHD = '#8f6f35', BILL = '#e0a43a', WH = '#f7f4ec';
  // およぐ カモ（みぎむき）。(x, y) は みずの せん。o.kind: male | female | chick | white | eclipse
  const duck = (x, y, s = 1, o = {}) => {
    const k = o.kind || 'female';
    const body = { male: MB, female: FB, chick: CH, white: WH, eclipse: '#a08060' }[k];
    const head = { male: MH, female: FB, chick: CH, white: WH, eclipse: '#9a7a58' }[k];
    const bill = k === 'male' ? '#d8c24a' : k === 'chick' ? '#5b4636' : BILL;
    const flip = o.flip ? -s : s;
    const extra = k === 'male' ? `<path d="M22 -12q8 4 16 0" style="fill:none;stroke:#ffffff;stroke-width:3"/><path d="M22 -10Q40 -4 36 6Q20 10 18 -2Z" style="fill:${MBR}"/><path d="M-40 -6l-10 -8l4 10z" style="fill:#3a3a3a"/>`
      : k === 'female' || k === 'eclipse' ? [-20, -8, 4, 16].map(a => `<path d="M${a} -6q4 4 8 0" style="fill:none;stroke:${FD};stroke-width:1.5"/>`).join('') : '';
    const legs = o.stand ? `<path d="M-4 16v18M10 16v18" style="stroke:${BILL};stroke-width:3"/><path d="M-10 34h12M4 34h12" style="stroke:${BILL};stroke-width:3;stroke-linecap:round"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${flip} ${s})">${legs}
      <path d="M-44 -4Q-40 -22 -6 -22Q30 -22 40 -6Q40 14 0 16Q-36 16 -44 -4Z" style="fill:${body};stroke:${k === 'white' ? '#cfc8b8' : 'none'};stroke-width:1.5"/>
      ${extra}<path d="M22 -14Q24 -34 34 -38" style="fill:none;stroke:${head};stroke-width:12;stroke-linecap:round"/><circle cx="38" cy="-40" r="11" style="fill:${head};stroke:${k === 'white' ? '#cfc8b8' : 'none'};stroke-width:1.5"/>
      <path d="M46 -42Q60 -42 62 -36Q60 -32 46 -34Z" style="fill:${bill}"/><circle cx="41" cy="-43" r="2" class="coal"/>
      ${k === 'female' || k === 'eclipse' ? `<path d="M28 -44l18 2" style="stroke:${FD};stroke-width:1.5"/>` : ''}</g>`;
  };
  // さかだち
  const upend = (x, y, s = 1, kind = 'female') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0Q-20 -30 -6 -42Q8 -46 14 -30Q18 -10 14 0Z" style="fill:${kind === 'male' ? MB : FB}"/><path d="M-6 -42l-4 -12l8 8z" style="fill:${kind === 'male' ? '#3a3a3a' : FD}"/><path d="M-4 -30l-6 -10M6 -30l6 -10" style="stroke:${BILL};stroke-width:3"/></g>`;
  const water = (y = 120, top = 200) => `<rect x="0" y="${y}" width="320" height="${top - y}" style="fill:${C.waterL}"/>`;
  const ripple = (x, y, w = 30) => `<path d="M${x} ${y}q${w / 4} -5 ${w / 2} 0t${w / 2} 0" style="fill:none;stroke:${C.water};stroke-width:2"/>`;
  const wave = (x0, x1, y, amp = 8, n = 3, col = C.blue) => { let d = `M${x0} ${y}`; const w = (x1 - x0) / n; for (let i = 0; i < n; i++) d += `q${w / 4} ${-amp} ${w / 2} 0t${w / 2} 0`; return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:3"/>`; };
  const foot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -40V0" style="stroke:${BILL};stroke-width:6"/><path d="M0 0L-30 26Q0 34 30 26Z" style="fill:${BILL};opacity:0.85"/><path d="M0 0L-30 26M0 0L0 32M0 0L30 26" style="stroke:#b87a20;stroke-width:3;stroke-linecap:round"/></g>`;
  const tag = (x, y, s, fill = C.pale) => { const w = s.length * 11 + 24; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const big = (x, y, s, size = 80, col = '#3a3532') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;
  const scroll = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#f3e9cf;stroke:#b9a06a;stroke-width:2"/><rect x="${x - 6}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#8a6a3e"/><rect x="${x + w - 2}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#8a6a3e"/>`;
  const goose = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -4Q-40 -24 -6 -24Q30 -24 40 -6Q40 14 0 16Q-36 16 -44 -4Z" style="fill:#9a948a"/><path d="M24 -14Q30 -50 40 -58" style="fill:none;stroke:#9a948a;stroke-width:12;stroke-linecap:round"/><circle cx="42" cy="-60" r="10" style="fill:#9a948a"/><path d="M50 -62L64 -58L50 -54Z" style="fill:${BILL}"/><circle cx="44" cy="-62" r="2" class="coal"/><path d="M-4 16v16M10 16v16" style="stroke:${BILL};stroke-width:3"/></g>`;

  // ---------- きほん（dkb-） ----------
  F['duck-basics'] = {
    alt: 'カモは、ひらたい くちばしと みずかきの ある あしを もつ、ちゅうくらいの みずどり',
    svg: `${water(120)}${duck(110, 120, 1.3, { kind: 'male' })}${duck(230, 128, 1.1, { kind: 'female' })}${ripple(40, 150)}${ripple(250, 160)}
      ${cap('いけを およぐ みずどり')}`,
  };
  F['dkb-family'] = {
    alt: 'カモかの とりの うち、ガンと ハクチョウを のぞいた、ちゅうくらい・ちいさい みずどりが カモ。せかいに やく 120しゅ',
    svg: `<path d="M20 150H300" style="stroke:${C.gray};stroke-width:2"/><g transform="translate(60 120) scale(0.9)"><path d="M-44 -4Q-40 -22 -6 -22Q30 -22 40 -6Q40 14 0 16Q-36 16 -44 -4Z" style="fill:#ffffff;stroke:#cfc8b8;stroke-width:1.5"/><path d="M26 -12Q20 -60 44 -64" style="fill:none;stroke:#ffffff;stroke-width:10"/><circle cx="48" cy="-64" r="9" style="fill:#ffffff;stroke:#cfc8b8"/><path d="M54 -66l12 4l-12 4z" style="fill:${BILL}"/></g>${T(60, 170, 'ハクチョウ', 'tx-s')}
      ${goose(160, 124, 0.75)}${T(160, 170, 'ガン', 'tx-s')}${duck(265, 140, 0.8, { kind: 'male' })}${T(265, 170, 'カモ', 'tx-s')}<rect x="216" y="80" width="98" height="98" rx="10" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${T(160, 40, 'カモかの なかま', 'tx')}
      ${cap('ちゅうくらい・ちいさい ほうが カモ')}`,
  };
  F['dkb-count'] = {
    alt: 'にほんで みられる カモは 35しゅとも 42しゅとも いわれ、ほんに よって ちがう',
    svg: `<rect x="40" y="50" width="100" height="90" rx="12" style="fill:${C.grayL}"/>${T(90, 104, '35しゅ', 'tx-b')}<rect x="180" y="50" width="100" height="90" rx="12" style="fill:${C.grayL}"/>${T(230, 104, '42しゅ', 'tx-b')}${T(160, 104, '？', 'tx-b')}
      ${cap('かぞえかたで かわる')}`,
  };
  F['dkb-bill'] = {
    alt: 'くちばしは はばが ひろく ひらたい。さきに かぎのような でっぱり、ふちに ぎざぎざの いた',
    svg: `<g transform="translate(60 100)"><circle cx="0" cy="0" r="40" style="fill:${MH}"/><circle cx="10" cy="-10" r="5" class="coal"/><path d="M30 -8Q120 -14 210 -2Q222 8 210 18Q120 26 30 14Z" style="fill:#d8c24a;stroke:#a8922a;stroke-width:2"/><path d="M202 -4q12 6 4 20" style="fill:#5b4636"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${50 + i * 11} 14l4 6l4 -6" style="fill:none;stroke:#8a7a2a;stroke-width:1.5"/>`).join('')}</g>
      ${T(268, 64, 'かぎ', 'tx-s')}${T(170, 150, 'ふちの ぎざぎざ（ばんし）', 'tx-s')}
      ${cap('ひらたい くちばし')}`,
  };
  F['dkb-foot'] = {
    alt: 'あしは みじかく、まえむきの 3ぼんの ゆびが みずかきで つながる',
    svg: `${foot(160, 110, 1.8)}${T(160, 40, 'まえの 3ぼんが つながる', 'tx-s')}
      ${cap('みずかきで みずを ける')}`,
  };
  F['dkb-dabble'] = {
    alt: 'すいめんさいじガモは、くちばしの とどく すいめんで たべる。さかだち くらいは するが もぐらない',
    svg: `${water(110)}${upend(110, 112, 1.6, 'male')}${duck(240, 110, 0.9, { kind: 'female' })}
      ${T(110, 172, 'さかだち', 'tx-s')}${T(240, 160, 'すいめん', 'tx-s')}
      ${cap('すいめんで たべる カモ')}`,
  };
  F['dkb-dive'] = {
    alt: 'せんすいさいじガモは もぐって みずくさや かい、さかなを たべる。あしが からだの うしろに ついて いる',
    svg: `${water(60, 172)}<g transform="translate(150 120) rotate(30)">${duck(0, 0, 1, { kind: 'male' }).replace(MB, '#3a3a3a').replace(MH, '#3a3a3a')}</g><path d="M106 96l-16 -8M110 102l-18 2" style="stroke:${BILL};stroke-width:3"/>
      <path d="M200 172q10 -20 20 0M230 172q8 -14 16 0" style="fill:#6f8f5a"/>${T(260, 50, 'もぐる', 'tx-s')}
      ${cap('もぐって たべる カモ')}`,
  };
  F['dkb-colors'] = {
    alt: 'オスは きれいな はで な はね、メスは じみな ちゃいろ。マガモの オスは「あおくび」',
    svg: `${water(130)}${duck(100, 130, 1.3, { kind: 'male' })}${duck(240, 132, 1.2, { kind: 'female' })}${T(100, 172, 'オス（あおくび）', 'tx-s')}${T(240, 172, 'メス', 'tx-s')}
      ${cap('オスは はで、メスは じみ')}`,
  };
  F['dkb-season'] = {
    alt: 'おおくは あきに きたから わたって きて、はるに きたへ かえる。なつに いるのは カルガモと オシドリ',
    svg: `<circle cx="160" cy="100" r="62" style="fill:none;stroke:${C.gray};stroke-width:3"/>${T(160, 30, 'ふゆ：たくさん', 'tx-s')}${T(160, 174, 'なつ：カルガモ・オシドリ', 'tx-s')}
      ${A('M226 70Q246 100 226 130')}${A('M94 130Q74 100 94 70')}${T(274, 104, 'はる かえる', 'tx-s')}${T(46, 104, 'あき くる', 'tx-s')}${duck(160, 112, 0.6, { kind: 'male' })}
      ${cap('ふゆに きて はるに かえる')}`,
  };
  F['dkb-nest'] = {
    alt: 'たまごは 6〜12こ、24〜28にち あたためる。メスが おなかの ダウンを ぬいて すに しく',
    svg: `<ellipse cx="160" cy="130" rx="90" ry="30" style="fill:#b59a6a"/><ellipse cx="160" cy="124" rx="70" ry="20" style="fill:#f3eee2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse cx="${118 + (i % 4) * 26}" cy="${118 + Math.floor(i / 4) * 12}" rx="11" ry="8" style="fill:#e8e2c8;stroke:#c9bf98"/>`).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${100 + i * 30}" cy="${100 - (i % 2) * 6}" r="6" style="fill:#ffffff;opacity:0.9"/>`).join('')}${T(160, 60, 'ダウンを しいた す', 'tx-s')}${T(160, 176, '6〜12こ・24〜28にち', 'tx-s')}
      ${cap('ダウンの すで あたためる')}`,
  };
  F['dkb-air'] = {
    alt: 'ふとんも、すに しいた ダウンも、はねの あいだに うごかない くうきを ためる',
    svg: `<rect x="30" y="70" width="120" height="70" rx="20" style="fill:#e3edf4"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${50 + (i % 3) * 40}" cy="${92 + Math.floor(i / 3) * 26}" r="9" style="fill:#ffffff;stroke:${C.water}"/>`).join('')}${T(90, 160, 'ふとん', 'tx-s')}
      <ellipse cx="235" cy="110" rx="60" ry="30" style="fill:#f3eee2"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${200 + i * 18}" cy="${104 + (i % 2) * 10}" r="8" style="fill:#ffffff;stroke:${C.water}"/>`).join('')}${T(235, 160, 'ダウンの す', 'tx-s')}
      ${cap('うごかない くうきで ぽかぽか')}`,
  };
  F['dkb-chicks'] = {
    alt: 'ひなは はねが かわくと すぐ あるいたり およいだり して、おやに ついて いく。やく 8しゅうかんで とべる',
    svg: `${water(120)}${duck(240, 120, 1.0, { kind: 'female' })}${[0, 1, 2].map(i => duck(160 - i * 50, 124, 0.45, { kind: 'chick' })).join('')}
      ${T(110, 160, 'すぐ およげる', 'tx-s')}
      ${cap('おかあさんに ついて いく')}`,
  };
  F['dkb-look'] = {
    alt: 'ふゆの いけで、さかだちして たべる カモと、もぐる カモを くらべる',
    svg: `${water(120)}${upend(90, 122, 1.2)}${ripple(200, 130)}<circle cx="215" cy="128" r="10" style="fill:none;stroke:${C.water};stroke-width:2"/>${T(90, 160, 'さかだち？', 'tx-s')}${T(215, 160, 'もぐった？', 'tx-s')}${kid(290, 40, 0.6)}
      ${cap('どっちの カモかな')}`,
  };

  // ---------- こガモと なみ（dkv-） ----------
  F['dkv-follow'] = {
    alt: 'ひなは はねが かわくと すぐ およいで、おやに ついて いく。こそだては メスだけ',
    svg: `${water(110)}${duck(250, 110, 0.9, { kind: 'female' })}${[0, 1, 2, 3].map(i => duck(180 - i * 44, 114, 0.4, { kind: 'chick' })).join('')}${A('M280 150H310')}
      ${cap('おかあさんに ついて いく')}`,
  };
  F['dkv-wake'] = {
    alt: 'みずを おしわけて すすむと まわりに なみが できる。なみを つくるのにも ちからが いる',
    svg: `${water(110)}${duck(220, 110, 1.1, { kind: 'female' })}${wave(30, 170, 112, 8, 3)}${A('M270 150H300')}
      ${T(100, 150, 'なみ', 'tx-s')}
      ${cap('うしろに なみが できる')}`,
  };
  F['dkv-ride'] = {
    alt: 'うしろが たかく まえが ひくい なみの さかに のると、まえむきに おされる',
    svg: `${water(120)}<path d="M20 120q50 -28 100 0t100 0t100 0" style="fill:none;stroke:${C.blue};stroke-width:3"/>${duck(80, 112, 0.6, { kind: 'chick' })}${A('M110 80H140')}${T(76, 76, 'くだりざか', 'tx-s')}${duck(270, 118, 0.9, { kind: 'female' })}
      ${cap('なみの さかで おされる')}`,
  };
  F['dkv-too-close'] = {
    alt: 'おやに くっつきすぎると、こガモの すすみにくさは ぎゃくに おおきく なる',
    svg: `${water(120)}${duck(200, 120, 1.0, { kind: 'female' })}${duck(140, 124, 0.45, { kind: 'chick' })}${ng(140, 70, 12)}${T(140, 100, 'ちかすぎ', 'tx-s')}
      ${duck(60, 124, 0.45, { kind: 'chick' })}${ok(60, 70, 12)}${T(60, 100, 'ちょうど', 'tx-s')}
      ${cap('ちかすぎると ぎゃくに たいへん')}`,
  };
  F['dkv-pass'] = {
    alt: '2ばんめの こも まえに おされ、3ばんめより うしろでは なみの ていこうが ほぼ ゼロ。なみの エネルギーを うけわたす',
    svg: `${water(120)}<path d="M10 120q20 -12 40 0t40 0t40 0t40 0t40 0" style="fill:none;stroke:${C.blue};stroke-width:3"/>${duck(270, 120, 0.8, { kind: 'female' })}${[0, 1, 2, 3].map(i => duck(200 - i * 48, 122, 0.38, { kind: 'chick' }) + T(200 - i * 48, 156, `${i + 1}`, 'tx-s')).join('')}
      ${A('M170 70H110')}${T(140, 60, 'うけわたし', 'tx-s')}
      ${cap('つぎの こへ なみを わたす')}`,
  };
  F['dkv-flume'] = {
    alt: 'マガモの ひなを おやの かたちの おとりに ついて いくように して、ながれの ある すいろで およがせた。すぐ うしろの こは エネルギーが すくなかった',
    svg: `<rect x="20" y="60" width="280" height="90" rx="8" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${A('M290 70H250')}${A('M290 140H250')}
      ${duck(220, 110, 0.8, { kind: 'male' }).replace('<g ', '<g style="opacity:0.85" ')}<path d="M180 118v24" style="stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3].map(i => duck(150 - i * 34, 114, 0.35, { kind: 'chick' })).join('')}
      ${T(70, 52, 'ひな', 'tx-s')}${T(220, 52, 'おとり', 'tx-s')}
      ${cap('すいろで はかった')}`,
  };
  F['dkv-paddle'] = {
    alt: 'れつの うしろの こガモほど、あしで みずを かく うごきが ちいさい',
    svg: `${bar(130, 60, 140, 24, C.gray, 'ひとりで', '')}${bar(130, 96, 120, 24, C.orange, 'まえの こ', '')}${bar(130, 132, 104, 24, C.green, 'うしろの こ', '')}
      ${cap('うしろほど らく')}`,
  };
  F['dkv-limits'] = {
    alt: 'けいさんでは カモを なめらかな だえんの かたちに した。はねや あしの うごきは はぶいて いる',
    svg: `${water(110)}<ellipse cx="220" cy="106" rx="50" ry="18" style="fill:#d9d2c0"/>${[0, 1, 2].map(i => `<ellipse cx="${140 - i * 44}" cy="108" rx="18" ry="8" style="fill:#e8dcb2"/>`).join('')}
      ${T(160, 60, 'なめらかな だえんで けいさん', 'tx-s')}
      ${cap('ほんものとは すこし ちがう')}`,
  };
  F['dkv-other'] = {
    alt: 'ならんで すすむ ものを みたら、まえが つくった ながれや なみに のって いないか とう',
    svg: `${water(130)}${duck(250, 130, 0.7, { kind: 'female' })}${[0, 1].map(i => duck(190 - i * 40, 132, 0.32, { kind: 'chick' })).join('')}${say(30, 40, 160, 44, 'まえの なみに のってる？', 150, 110)}
      ${cap('ならびかたの わけを とう')}`,
  };

  // ---------- エクリプス（dke-） ----------
  F['duck-eclipse'] = {
    alt: 'マガモの オスは、なつだけ メスに にた じみな はねに なる（エクリプス）',
    svg: `${water(130)}${duck(90, 130, 1.1, { kind: 'male' })}${A('M150 110H176')}${duck(240, 130, 1.1, { kind: 'eclipse' })}${T(90, 164, 'ふゆの オス', 'tx-s')}${T(240, 164, 'なつの オス', 'tx-s')}
      ${cap('なつだけ じみに なる')}`,
  };
  F['dke-summer'] = {
    alt: 'こそだてを おえた オスは、メスに にた じみな いろに なる。これを エクリプスと いう',
    svg: `${water(130)}${duck(90, 130, 1.1, { kind: 'eclipse' })}${duck(240, 130, 1.1, { kind: 'female' })}${T(90, 164, 'なつの オス', 'tx-s')}${T(240, 164, 'メス', 'tx-s')}${T(165, 70, '＝？', 'tx-b')}
      ${cap('そっくり')}`,
  };
  F['dke-flightless'] = {
    alt: 'つばさの はねまで いちどに はえかわるので、しばらく とべない',
    svg: `${water(130)}${duck(130, 130, 1.3, { kind: 'eclipse' })}${[0, 1, 2, 3].map(i => `<path transform="translate(${200 + i * 22} ${60 + (i % 2) * 18}) rotate(${20 + i * 25})" d="M0 0q6 -14 0 -28q-6 14 0 28z" style="fill:#9a7a58"/>`).join('')}${ng(130, 50, 12)}${T(130, 80, 'とべない', 'tx-s')}
      ${cap('はねが ぬけかわる')}`,
  };
  F['dke-autumn'] = {
    alt: 'あきの おわり、ふゆを こす いけに ついた オスから、また きれいな はねに なる',
    svg: `${water(130)}${duck(70, 130, 0.9, { kind: 'eclipse' })}${A('M116 112H136')}<g>${duck(180, 130, 0.9, { kind: 'male' }).replace(MB, '#bfae92')}</g>${A('M226 112H246')}${duck(280, 130, 0.9, { kind: 'male' })}
      ${T(70, 164, 'なつ', 'tx-s')}${T(180, 164, 'とちゅう', 'tx-s')}${T(280, 164, 'ふゆ', 'tx-s')}
      ${cap('また きれいな はねに')}`,
  };
  F['dke-same'] = {
    alt: 'オスと メスが おなじ いろの カモでは、エクリプスは みられない',
    svg: `${water(130)}${duck(100, 130, 1.0, { kind: 'female' })}${duck(230, 130, 1.0, { kind: 'female' })}${T(100, 164, 'オス', 'tx-s')}${T(230, 164, 'メス', 'tx-s')}${T(165, 60, 'おなじ いろ', 'tx')}
      ${cap('エクリプスは ない')}`,
  };
  F['dke-nametag'] = {
    alt: 'いろいろな カモが まざる ふゆの いけで、オスの はでな はねは しゅるいを みわける しるしに なる',
    svg: `${water(110)}${duck(70, 120, 0.75, { kind: 'male' })}<g>${duck(170, 120, 0.75, { kind: 'male' }).replace(MH, '#8a4a2a').replace(MB, '#9a9a9a')}</g><g>${duck(260, 120, 0.75, { kind: 'male' }).replace(MH, '#3a3a3a').replace(MB, '#f0efe8')}</g>
      ${T(160, 50, 'ふゆの いけは まざって いる', 'tx-s')}
      ${cap('はでな はねは なまえふだ？')}`,
  };
  F['dke-island'] = {
    alt: 'みなみの はんきゅうや しまの カモは、オスも メスに ちかい いろ',
    svg: `<ellipse cx="160" cy="150" rx="140" ry="30" style="fill:#d9c48c"/>${water(150).replace('y="150"', 'y="170"')}${duck(110, 140, 0.9, { kind: 'female' })}${duck(220, 140, 0.9, { kind: 'female' })}${T(110, 80, 'オス', 'tx-s')}${T(220, 80, 'メス', 'tx-s')}
      ${cap('しまでは にた いろ')}`,
  };
  F['dke-hen'] = {
    alt: 'じみな いろの メスだけが すと ひなを まもる。あぶないと けがを した ふりで てきを とおざける',
    svg: `<ellipse cx="90" cy="140" rx="60" ry="18" style="fill:#b59a6a"/>${duck(90, 134, 0.9, { kind: 'female' })}${A('M150 120H190')}<g transform="translate(250 120) rotate(-10)">${duck(0, 0, 0.8, { kind: 'female' })}</g><path d="M220 96l-20 -16M232 92l-8 -22" style="stroke:${FB};stroke-width:5;stroke-linecap:round"/>
      ${T(90, 176, 'すを まもる', 'tx-s')}${T(250, 168, 'けがの ふり', 'tx-s')}
      ${cap('メスは じみな いろで まもる')}`,
  };
  F['dke-dragonfly'] = {
    alt: 'アカトンボも、おとなの オスだけが あかく なる。いつ、だれに いろを みせるのかを とう',
    svg: `<g transform="translate(90 90)"><path d="M0 0H90" style="stroke:${C.red};stroke-width:8;stroke-linecap:round"/><circle cx="-6" cy="0" r="8" style="fill:${C.red}"/><ellipse cx="20" cy="-14" rx="26" ry="7" style="fill:#e3edf4;opacity:0.9"/><ellipse cx="20" cy="14" rx="26" ry="7" style="fill:#e3edf4;opacity:0.9"/></g>${T(130, 130, 'オス', 'tx-s')}
      <g transform="translate(90 150) scale(0.8)"><path d="M0 0H90" style="stroke:${C.yellow};stroke-width:8;stroke-linecap:round"/><circle cx="-6" cy="0" r="8" style="fill:${C.yellow}"/></g>${T(176, 154, 'メス・わかい オス', 'tx-s', 'start')}${duck(270, 80, 0.6, { kind: 'male' })}
      ${cap('いろを みせる あいては？')}`,
  };
  F['dke-look'] = {
    alt: 'あきの いけで、みどりの あたまが まだらで、ちゃいろが まじった オスを さがす',
    svg: `${water(130)}<g>${duck(140, 130, 1.4, { kind: 'male' }).replace(MB, '#bfae92')}</g>${[0, 1, 2].map(i => `<circle cx="${190 + i * 5}" cy="${72 + i * 4}" r="3" style="fill:${FB}"/>`).join('')}${kid(270, 40, 0.7)}
      ${cap('まだらの オスを さがそう')}`,
  };

  // ---------- すりこみの れきし（dkh-） ----------
  F['duck-history'] = {
    alt: 'カモの ひなは、うまれて さいしょに みた うごく ものに ついて いく',
    svg: `${water(130)}${duck(240, 130, 1.0, { kind: 'female' })}${[0, 1, 2].map(i => duck(160 - i * 46, 134, 0.42, { kind: 'chick' })).join('')}
      ${cap('おかあさんに ついて いく')}`,
  };
  F['dkh-debate'] = {
    alt: 'どうぶつの こうどうは、うまれつきか、うまれて から まなぶのか、という ふるい ろんそう',
    svg: `${say(20, 50, 130, 44, 'うまれつき？', 80, 130)}${say(170, 50, 130, 44, 'おぼえる？', 240, 130)}${duck(160, 160, 0.6, { kind: 'chick' })}
      ${cap('ふるい ろんそう')}`,
  };
  F['dkh-first'] = {
    alt: 'ひなは かえった すぐ あとに はじめて であった うごく ものに ついて いく。ふつうは おかあさん',
    svg: `<ellipse cx="80" cy="150" rx="50" ry="12" style="fill:#b59a6a"/><path d="M60 140q20 -30 40 0" style="fill:#f3eee2"/>${duck(80, 140, 0.5, { kind: 'chick' })}${A('M120 120H170')}${duck(240, 140, 1.0, { kind: 'female' })}${T(240, 70, 'はじめて みた', 'tx-s')}${T(240, 86, 'うごく もの', 'tx-s')}
      ${cap('さいしょに みた ものに ついて いく')}`,
  };
  F['dkh-spalding'] = {
    alt: '19せいき、イギリスの スポルディングが はじめて じっけんで しらべた',
    svg: `${adult(100, 60, 0.9)}${duck(200, 160, 0.5, { kind: 'chick' })}${duck(250, 164, 0.5, { kind: 'chick' })}${tag(240, 60, '19せいき イギリス')}
      ${cap('はじめての じっけん')}`,
  };
  F['dkh-heinroth'] = {
    alt: 'ふらんきで かえった ハイイロガンの ひなが、ひとに ついて まわり、なかまと くらせなく なった',
    svg: `${adult(80, 50, 0.9)}${[0, 1, 2].map(i => `<g transform="translate(${150 + i * 50} 150) scale(0.5)">${goose(0, 0, 1)}</g>`).join('')}${A('M140 110H110')}
      ${cap('ひとに ついて いく ひな')}`,
  };
  F['dkh-lorenz'] = {
    alt: '1935ねんごろ、ローレンツが この こうどうを「すりこみ」と なづけた',
    svg: `${adult(80, 50, 0.9, { shirt: C.brown })}${say(130, 30, 170, 44, 'すりこみ と よぼう', 120, 70)}${[0, 1].map(i => `<g transform="translate(${180 + i * 60} 160) scale(0.45)">${goose(0, 0, 1)}</g>`).join('')}${tag(240, 112, '1935ねん')}
      ${cap('なまえを つけた')}`,
  };
  F['dkh-five'] = {
    alt: 'すりこみの とくちょう：きまった じきだけ、ほうびが いらない、やりなおしにくい、いっしょう のこる、しゅるいを おぼえる',
    svg: `${[['きまった じき', C.orange], ['ほうび いらない', C.yellow], ['やりなおしにくい', C.red], ['いっしょう', C.green], ['しゅるいを', C.blue]].map(([s, c], i) => `<rect x="${i % 2 ? 170 : 20}" y="${30 + Math.floor(i / 2) * 46}" width="${i === 4 ? 280 : 130}" height="36" rx="10" style="fill:${c};opacity:0.35"/>${T(i === 4 ? 160 : (i % 2 ? 235 : 85), 54 + Math.floor(i / 2) * 46, s, 'tx-s')}`).join('')}
      ${cap('ふつうの まなびかたと ちがう')}`,
  };
  F['dkh-book'] = {
    alt: '1949ねんの いっぱんむけの ほん「ソロモンの ゆびわ」',
    svg: `<rect x="110" y="40" width="100" height="130" rx="6" style="fill:${C.brown}"/><rect x="118" y="48" width="84" height="114" rx="4" style="fill:#f3e9cf"/><circle cx="160" cy="90" r="16" style="fill:none;stroke:${C.yellow};stroke-width:5"/>${T(160, 136, 'ソロモンの', 'tx-s')}${T(160, 152, 'ゆびわ', 'tx-s')}${tag(260, 60, '1949ねん')}
      ${cap('ソロモンの ゆびわ')}`,
  };
  F['dkh-hess'] = {
    alt: '1959ねん、ヘスは カモの ひなが かえって 13〜16じかんの ころに いちばん すりこみが おきやすいと みつけた',
    svg: `<path d="M30 120H290" style="stroke:${C.gray};stroke-width:3"/>${[0, 8, 16, 24, 32].map(h => `<path d="M${30 + h * 8} 114v12" style="stroke:${C.gray};stroke-width:2"/>${T(30 + h * 8, 144, `${h}`, 'tx-s')}`).join('')}<rect x="${30 + 13 * 8}" y="100" width="${3 * 8}" height="40" rx="4" style="fill:${C.orange};opacity:0.6"/>
      ${T(146, 88, '13〜16じかん', 'tx')}${T(280, 160, 'じかん', 'tx-s')}${tag(60, 50, '1959ねん')}
      ${cap('いちばん おぼえやすい とき')}`,
  };
  F['dkh-nobel'] = {
    alt: '1973ねん、ローレンツは フリッシュ、ティンバーゲンと いっしょに ノーベルしょうを うけた',
    svg: `<circle cx="160" cy="96" r="44" style="fill:${C.yellow}"/><circle cx="160" cy="96" r="34" style="fill:none;stroke:#b8902a;stroke-width:3"/>${T(160, 102, 'ノーベル', 'tx-s')}${tag(160, 164, '1973ねん')}
      ${cap('どうぶつの こうどうの けんきゅう')}`,
  };
  F['dkh-now'] = {
    alt: 'いまは、ついて いく しくみは うまれつき、だれに ついて いくかは けいけんで おぼえる と かんがえられて いる',
    svg: `<rect x="20" y="50" width="130" height="90" rx="12" style="fill:#e3edf4"/>${T(85, 84, 'ついて いく', 'tx-s')}${T(85, 110, 'うまれつき', 'tx')}
      <rect x="170" y="50" width="130" height="90" rx="12" style="fill:#f6e3d6"/>${T(235, 84, 'だれに？', 'tx-s')}${T(235, 110, 'けいけん', 'tx')}
      ${cap('ふたつの くみあわせ')}`,
  };
  F['dkh-decoy'] = {
    alt: '1999ねん、マガモの ひなを おとりに すりこんで ついて およがせ、エネルギーを はかった',
    svg: `${water(110)}${duck(220, 110, 1.0, { kind: 'male' })}<path d="M220 90v-50" style="stroke:${C.gray};stroke-width:2"/>${[0, 1, 2].map(i => duck(150 - i * 40, 114, 0.4, { kind: 'chick' })).join('')}${tag(70, 50, '1999ねん')}${T(260, 40, 'おとり', 'tx-s')}
      ${cap('すりこみで じっけん')}`,
  };
  F['dkh-table'] = {
    alt: 'すりこみが わかって きた れきし。むかし ろんそう、19せいき スポルディング、ハインロート、1935ねん ローレンツ、1959ねん ヘス、1973ねん ノーベルしょう',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[['むかし', 'ろんそう'], ['19せいき', 'じっけん'], ['そのあと', 'ガン'], ['1935', 'なまえ'], ['1959', '13〜16'], ['1973', 'ノーベル']].map(([y, l], i) => { const x = 40 + i * 50; return `<circle cx="${x}" cy="100" r="7" style="fill:${[C.gray, C.brown, C.blue, C.green, C.orange, C.yellow][i]}"/>${T(x, i % 2 ? 132 : 64, y, 'tx-s')}${T(x, i % 2 ? 148 : 80, l, 'tx-s')}`; }).join('')}
      ${cap('すこしずつ わかって きた')}`,
  };
  F['dkh-look'] = {
    alt: 'カモの おやこを とおくから みて、ひなが どれくらい はなれずに ついて いくか みる',
    svg: `${water(120)}${duck(200, 120, 0.9, { kind: 'female' })}${[0, 1, 2].map(i => duck(140 - i * 36, 124, 0.36, { kind: 'chick' })).join('')}${kid(290, 30, 0.6)}
      ${cap('とおくから みよう')}`,
  };

  // ---------- アヒル（dka-） ----------
  F['duck-ahiru'] = {
    alt: 'アヒルは、マガモを かいならして つくった とり',
    svg: `${water(130)}${duck(90, 130, 1.1, { kind: 'male' })}${A('M150 110H176')}${duck(240, 150, 1.1, { kind: 'white', stand: true }).replace(`translate(240 150)`, `translate(240 116)`)}
      ${T(90, 164, 'マガモ', 'tx-s')}${T(240, 172, 'アヒル', 'tx-s')}
      ${cap('マガモ → アヒル')}`,
  };
  F['dka-origin'] = {
    alt: 'きげんぜんに ちゅうごくと ヨーロッパで べつべつに かいならした。ひんしゅは 20ほど',
    svg: `<circle cx="80" cy="90" r="40" style="fill:#f6e3d6"/>${T(80, 96, 'ちゅうごく', 'tx-s')}<circle cx="240" cy="90" r="40" style="fill:#e3edf4"/>${T(240, 96, 'ヨーロッパ', 'tx-s')}${duck(160, 150, 0.6, { kind: 'white', stand: true }).replace('translate(160 150)', 'translate(160 130)')}
      ${A('M112 112L136 128')}${A('M208 112L184 128')}
      ${cap('べつべつに かいならした')}`,
  };
  F['dka-breeds'] = {
    alt: 'よく みるのは アオクビアヒルと しろい ペキンアヒル。あしが みじかく とべない',
    svg: `${duck(90, 100, 1.0, { kind: 'male', stand: true })}${duck(230, 100, 1.0, { kind: 'white', stand: true })}${T(90, 160, 'アオクビ', 'tx-s')}${T(230, 160, 'ペキン', 'tx-s')}
      ${cap('あしが みじかく とべない')}`,
  };
  F['dka-why'] = {
    alt: 'マガモは いちばん ひろく すみ、こうえんにも はいりこんで ひとに なれる。だから アヒルが つくられた',
    svg: `${water(130)}${duck(150, 130, 1.0, { kind: 'male' })}${adult(260, 40, 0.8)}<path d="M20 60h60v40h-60z" style="fill:#d9e6c9"/>${T(50, 84, 'こうえん', 'tx-s')}
      ${cap('ひとに なれやすい')}`,
  };
  F['dka-aigamo'] = {
    alt: 'アイガモは マガモと アヒルの こども',
    svg: `${duck(70, 90, 0.75, { kind: 'male' })}${T(150, 82, '＋', 'tx-b')}${duck(230, 90, 0.75, { kind: 'white' })}${A('M160 108V128')}<g>${duck(160, 170, 0.75, { kind: 'male' }).replace(MB, '#e3ddd0')}</g>
      ${T(270, 160, 'アイガモ', 'tx')}
      ${cap('アイガモは あいの こ')}`,
  };
  F['dka-naki'] = {
    alt: 'はんぶん やせいの アヒルと マガモの こは、とべるが からだが おもく、ナキアヒルと よばれる',
    svg: `<g>${duck(160, 130, 1.3, { kind: 'male' }).replace(MB, '#d8d0bf')}</g><path d="M120 80q-20 -30 10 -40M140 78q0 -30 30 -36" style="fill:none;stroke:#b8ae9a;stroke-width:6;stroke-linecap:round"/>${T(260, 70, 'とべるが', 'tx-s')}${T(260, 86, 'おもい', 'tx-s')}
      ${cap('ナキアヒル')}`,
  };
  F['dka-kanji'] = {
    alt: 'ちゅうごくでは「鳧」が やせいの カモ、「鴨」が かわれた アヒル',
    svg: `${big(90, 110, '鳧', 64)}${T(90, 150, 'やせいの カモ', 'tx-s')}${big(230, 110, '鴨', 64)}${T(230, 150, 'アヒル', 'tx-s')}${T(160, 36, 'ちゅうごくでは', 'tx-s')}
      ${cap('ちゅうごくの「鴨」は アヒル')}`,
  };
  F['dka-1631'] = {
    alt: '1631ねんの「たしきへん」には、アヒルを「あひろ」と かき、カモでは ないと ある',
    svg: `${scroll(60, 50, 200, 90)}${T(160, 84, 'たしきへん（1631ねん）', 'tx-s')}${T(160, 116, 'あひろ…カモに あらず', 'tx')}
      ${cap('むかしの ほんにも')}`,
  };
  F['dka-kamoba'] = {
    alt: 'かもばでは、かいならした アヒルで カモを さそい、あみで すくいとる',
    svg: `${water(80)}${duck(120, 120, 0.8, { kind: 'white' })}${[0, 1, 2].map(i => duck(200 + i * 40, 124, 0.6, { kind: i % 2 ? 'female' : 'male' })).join('')}${A('M180 100H150')}
      ${T(120, 160, 'おとりの アヒル', 'tx-s')}
      ${cap('アヒルが カモを さそう')}`,
  };
  F['dka-hikibori'] = {
    alt: 'しずかな ためいけの まわりに、ほそい みぞ「ひきぼり」。アヒルに ついて はいった カモを、どての かげから さであみで すくう',
    svg: `<ellipse cx="90" cy="100" rx="70" ry="50" style="fill:${C.waterL}"/>${[0, 1, 2].map(i => `<path d="M${150} ${70 + i * 30}L${260} ${50 + i * 40}" style="stroke:${C.waterL};stroke-width:12;stroke-linecap:round"/>`).join('')}
      <path d="M262 112l26 -30" style="stroke:#8a6a3e;stroke-width:3"/><ellipse cx="292" cy="76" rx="14" ry="10" style="fill:none;stroke:#8a6a3e;stroke-width:2"/>${T(90, 104, 'ためいけ', 'tx-s')}${T(220, 160, 'ひきぼり', 'tx-s')}
      ${cap('ひきぼりと さであみ')}`,
  };
  F['dka-history'] = {
    alt: 'えどじだいは たかで カモを とった。めいじから さであみに かわった。かいはつで かもばは きえて いった',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/>${[[70, 'えど', 'たか'], [160, 'めいじ', 'さであみ'], [250, 'いま', '2か所']].map(([x, a, b], i) => `<circle cx="${x}" cy="110" r="8" style="fill:${[C.brown, C.blue, C.green][i]}"/>${T(x, 90, a, 'tx')}${T(x, 136, b, 'tx-s')}`).join('')}
      ${cap('かもばの うつりかわり')}`,
  };
  F['dka-today'] = {
    alt: 'いまは くないちょうの しんはま かもばと さいたま かもば。がいこくの おきゃくさまの もてなしと、しるしを つけて しらべる ために つかう',
    svg: `${chip(90, 90, 'しんはま', '#e3edf4', 40)}${chip(230, 90, 'さいたま', '#e3edf4', 40)}${T(160, 160, 'もてなしと しるしの しらべ', 'tx-s')}
      ${cap('いまも のこる かもば')}`,
  };
  F['dka-look'] = {
    alt: 'こうえんの いけで、アヒルと マガモの からだの おおきさ、あしの ながさ、とびたつかを くらべる',
    svg: `${water(140)}${duck(90, 140, 0.95, { kind: 'male' })}${duck(220, 112, 0.95, { kind: 'white', stand: true })}${kid(290, 40, 0.55)}
      ${cap('あしの ながさを くらべよう')}`,
  };

  // ---------- ことば（dkk-） ----------
  F['duck-words'] = {
    alt: '「かも」は ふるい ことば。えいごの ダックは「もぐる もの」',
    svg: `${water(130)}${duck(100, 130, 1.1, { kind: 'male' })}${big(240, 100, '鴨', 64)}
      ${cap('「かも」の ことば')}`,
  };
  F['dkk-kojiki'] = {
    alt: '712ねんの こじきの うたに「おきつどり かも どく しまに」',
    svg: `${scroll(50, 50, 220, 90)}${T(160, 84, 'こじき（712ねん）', 'tx')}${T(160, 116, 'おきつどり かも どく しまに', 'tx-s')}
      ${cap('ずっと むかしの うた')}`,
  };
  F['dkk-kanji'] = {
    alt: '「鴨」は おとを あらわす「甲」と「鳥」。ちゅうごくでは アヒルの いみ',
    svg: `${big(110, 120, '甲', 60, C.orange)}${T(160, 110, '＋', 'tx-b')}${big(220, 120, '鳥', 60)}${T(160, 160, 'ちゅうごくでは アヒル', 'tx-s')}
      ${cap('「鴨」の なりたち')}`,
  };
  F['dkk-manyo'] = {
    alt: 'まんようしゅうでは、「〜かも」と いう きもちの ことばにも「鴨」の じを あてた',
    svg: `${scroll(50, 40, 220, 100)}${T(160, 76, '〜かも（〜だなあ）', 'tx')}${big(160, 128, '鴨', 40)}
      ${cap('おとだけ かりた')}`,
  };
  F['dkk-easy'] = {
    alt: '「カモ」には、うまく りようできる あいて という いみも ある。1770ねんの じょうるりにも',
    svg: `${duck(110, 120, 1.0, { kind: 'male' })}${say(170, 40, 130, 44, 'いい カモだ', 190, 110)}${T(110, 160, '1770ねんの ことば', 'tx-s')}
      ${cap('「カモに する」')}`,
  };
  F['dkk-food'] = {
    alt: 'えどじだい、カモは このうえない ごちそうと され、「カモ」が えものや こううんの いみにも なった',
    svg: `<ellipse cx="160" cy="120" rx="90" ry="34" style="fill:#e8e2d6;stroke:${C.gray};stroke-width:2"/><ellipse cx="160" cy="112" rx="70" ry="20" style="fill:#c98a6a"/>${[0, 1, 2].map(i => `<path d="M${130 + i * 30} 104h18" style="stroke:#e9c9a8;stroke-width:4"/>`).join('')}${star(80, 60)}${star(240, 60)}
      ${cap('ごちそうの カモ')}`,
  };
  F['dkk-haiku'] = {
    alt: 'ばしょうの「うみ くれて かもの こえ ほのかに しろし」。かもは ふゆの きご',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#3d4a63"/>${moon(270, 40)}<rect x="0" y="120" width="320" height="80" style="fill:#556b84"/>${duck(110, 124, 0.7, { kind: 'female' })}
      <text class="tx-w" x="40" y="60">うみくれて</text><text class="tx-w" x="60" y="86">かもの こえ…</text>
      <text class="tx-w" x="160" y="186" text-anchor="middle">ふゆの きご</text>`,
  };
  F['dkk-ahiro'] = {
    alt: 'アヒルは むかし「あひろ」とも いった。きょうげんには アヒルが「ゑたゑた」と あるく ようす',
    svg: `${duck(120, 100, 1.1, { kind: 'white', stand: true })}${say(190, 40, 110, 40, 'ゑたゑた', 180, 90)}${T(120, 170, 'あひろ', 'tx')}
      ${cap('むかしの よびな')}`,
  };
  F['dkk-duck'] = {
    alt: 'えいごの duck（ダック）は「もぐる もの」。オスだけは drake（ドレイク）',
    svg: `${water(80)}<g transform="translate(150 130) rotate(40)">${duck(0, 0, 0.9, { kind: 'female' })}</g>${T(70, 50, 'duck', 'tx-b')}${T(70, 70, 'ダック', 'tx-s')}${T(250, 50, 'drake', 'tx-b')}${T(250, 70, 'オス', 'tx-s')}
      ${cap('もぐる もの')}`,
  };
  F['dkk-dodge'] = {
    alt: 'どうしの duck は「さっと みを かがめる」。ボールを よけて あたまを さげるのも duck',
    svg: `${kid(110, 70, 1.0)}<circle cx="240" cy="70" r="14" style="fill:${C.red}"/>${A('M220 70H150')}${T(110, 170, 'duck！', 'tx')}
      ${cap('さっと かがむ')}`,
  };
  F['dkk-look'] = {
    alt: 'ふゆの いけで もぐる カモを さがす。ほんで「鴨」の じを さがして いみを わける',
    svg: `${water(120)}${ripple(80, 130)}<circle cx="96" cy="128" r="10" style="fill:none;stroke:${C.water};stroke-width:2"/>${T(96, 164, 'もぐった！', 'tx-s')}<rect x="190" y="40" width="100" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${big(240, 92, '鴨', 40)}
      ${cap('もぐる カモと「鴨」の じ')}`,
  };
})();
