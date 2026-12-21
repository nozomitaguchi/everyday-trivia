// 塩の絵（sltb- きほん、sltc- けっしょう、sltm- つくりかた、sltu- つかいみち、slth- れきし、sltw- ことば）。部品は figures-kit2.js。
// 色の約束：しお＝しろ（うすい はいいろの ふち）、ナトリウム＝むらさき、えんそ＝みどり、うみ＝あお・みずいろ、すなはま＝うすちゃ、ねつ＝だいだい、むかし＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, moon, clock, flow } = window.AHA_KIT2;
  const SALT = '#ffffff', EDGE = '#b9c2c5', NA = '#8f83bf', CL = '#2e8a63', SEA = '#6a98bd', SEAL = '#cde2e8', SAND = '#e8d6ad', SANDD = '#cbb37f', HOT = '#e09d62', ROCK = '#d9a7a0';
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  // さいころ（ななめ）。x,y は まえの めんの ひだりうえ、s は 1ぺん
  const cube = (x, y, s = 30, col = SALT, edge = EDGE) => { const d = s * 0.4; return `<path d="M${x} ${y}h${s}v${s}h${-s}z" style="fill:${col};stroke:${edge};stroke-width:1.5"/><path d="M${x} ${y}l${d} ${-d}h${s}l${-d} ${d}z" style="fill:#f3f6f7;stroke:${edge};stroke-width:1.5"/><path d="M${x + s} ${y}l${d} ${-d}v${s}l${-d} ${d}z" style="fill:#e3e8ea;stroke:${edge};stroke-width:1.5"/>`; };
  const waves = (y, col = SEA, h = 200) => `<path d="M0 ${y}q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V${h}H0Z" style="fill:${col}"/>`;
  const ion = (x, y, r, plus) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${plus ? NA : CL}"/>${T(x, y + 4, plus ? '＋' : '−', 'tx-w')}`;
  const pan = (x, y, w = 90, fill = SEAL) => `<path d="M${x - w / 2} ${y}h${w}l-8 26h${-w + 16}z" style="fill:#7d8589"/><rect x="${x - w / 2 + 6}" y="${y - 6}" width="${w - 12}" height="8" style="fill:${fill}"/>`;
  const fire = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-12 -10 -4 -24q2 8 8 10q-2 -10 6 -18q8 14 2 32z" style="fill:${HOT}"/>`;
  const bag = (x, y, w = 60, h = 80, lab = 'しお', col = SEA) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/><path d="M${x} ${y}l6 -8h${w - 12}l6 8" style="fill:#eef1f2;stroke:${EDGE};stroke-width:2"/><rect x="${x}" y="${y + h * 0.35}" width="${w}" height="${h * 0.3}" style="fill:${col}"/>${T(x + w / 2, y + h * 0.5 + 5, lab, 'tx-w')}`;
  const shaker = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -30h32v50q0 6 -6 6h-20q-6 0 -6 -6z" style="fill:#eef3f5;stroke:${EDGE};stroke-width:2"/><path d="M-14 -4h28v24q0 4 -4 4h-20q-4 0 -4 -4z" style="fill:#ffffff"/><path d="M-16 -30q0 -14 16 -14q16 0 16 14z" style="fill:${C.gray}"/>${[-6, 0, 6].map(d => `<circle cx="${d}" cy="-36" r="1.5" style="fill:#ffffff"/>`).join('')}</g>`;
  const person = (x, y, s = 0.6, col = C.brown) => adult(x, y, s, { shirt: col });
  const bucket = (x, y) => `<path d="M${x - 9} ${y}h18l-3 16h-12z" style="fill:${C.brown}"/><path d="M${x - 8} ${y + 2}h16" style="stroke:${SEA};stroke-width:3"/>`;
  const grains = (x, y, n = 14, s = 9) => Array.from({ length: n }, (_, i) => cube(x + (i % 7) * (s + 8) + (Math.floor(i / 7) % 2) * 6, y + Math.floor(i / 7) * (s + 10), s)).join('');
  const grid = (x, y, n = 5, d = 22, r = 8) => { let o = `<path d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * d}h${(n - 1) * d}M${x + i * d} ${y}v${(n - 1) * d}`).join('')}" style="stroke:${C.gray};stroke-width:1.5"/>`; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) o += ion(x + i * d, y + j * d, (i + j) % 2 ? r : r * 1.25, (i + j) % 2 === 1); return o; };

  // ---------- きほん（sltb-） ----------
  F['salt-basics'] = {
    alt: 'しおいれと、しろい しおの つぶ。つぶは ちいさな さいころの かたち。もとは うみの みず',
    svg: `${waves(150, SEAL)}${shaker(90, 110, 1.6)}${grains(170, 70, 6, 14)}${cube(200, 110, 30)}${cube(244, 116, 22)}
      ${cap('しおの もとは うみの みず')}`,
  };
  F['sltb-nacl'] = {
    alt: 'しょくえんは えんかナトリウムが 99％ いじょう。つぶの おおきさは 0.15〜0.6ミリ',
    svg: `<circle cx="100" cy="90" r="60" style="fill:#f7f9fa;stroke:${C.gray};stroke-width:2"/>${cube(70, 70, 26)}${cube(108, 92, 20)}${cube(86, 112, 16)}
      <rect x="180" y="60" width="110" height="22" rx="4" style="fill:${SEA}"/>${T(235, 76, '99％ いじょう', 'tx-w')}${T(235, 104, 'えんかナトリウム', 'tx-s')}${T(235, 140, 'つぶ 0.15〜0.6ミリ', 'tx-s')}
      ${cap('ほとんどが えんかナトリウム')}`,
  };
  F['sltb-ions'] = {
    alt: 'プラスの ナトリウムと マイナスの えんその つぶが、でんきの ちからで ひきあって いる',
    svg: `${ion(110, 90, 26, true)}${ion(210, 90, 32, false)}<path d="M140 90h36" style="stroke:${C.gray};stroke-width:3;stroke-dasharray:4 4"/>
      ${T(110, 140, 'ナトリウム', 'tx-s')}${T(210, 140, 'えんそ', 'tx-s')}
      ${cap('プラスと マイナスが ひきあう')}`,
  };
  F['sltb-sea'] = {
    alt: 'うみの みずには やく 3％の しお。30グラムの しおを とるには 1リットル ちかくの みずを とばす',
    svg: `${waves(110, SEA)}<rect x="40" y="40" width="60" height="70" rx="6" style="fill:${SEAL};stroke:${C.gray};stroke-width:2"/>${T(70, 30, '1リットル', 'tx-s')}
      ${A('M112 70H170')}${grains(186, 56, 6, 12)}${T(240, 40, 'しお 30グラム', 'tx-s')}
      ${T(160, 160, 'しおは やく 3％', 'tx-w')}`,
  };
  F['sltb-rock'] = {
    alt: 'がんえんは、おおむかし うみが りくに とじこめられ、みずが なくなって しおが かたまり、うえに つちが つもって できた',
    svg: `<rect x="0" y="40" width="320" height="60" style="fill:${SANDD}"/><rect x="0" y="100" width="320" height="30" style="fill:${SAND}"/><rect x="40" y="130" width="240" height="40" rx="6" style="fill:${ROCK}"/>
      ${T(160, 156, 'がんえんの そう', 'tx-w')}${T(160, 74, 'つち・すな', 'tx-s')}${T(200, 28, '5おく〜200まんねん まえ', 'tx-s')}
      `,
  };
  F['sltb-world'] = {
    alt: 'せかいの しおの やく 3ぶんの 2は がんえん。メキシコや オーストラリアでは てんぴえん。あめの おおい にほんには おおきな てんぴえんでんは ない',
    svg: `<circle cx="90" cy="96" r="60" style="fill:${ROCK}"/><path d="M90 96L90 36A60 60 0 0 1 142 126Z" style="fill:${SEAL}"/>
      ${T(70, 110, 'がんえん', 'tx-w')}${T(90, 176, 'やく 3ぶんの 2', 'tx-s')}
      ${sun(230, 60, 14)}<rect x="190" y="100" width="90" height="40" style="fill:${SEAL};stroke:#ffffff;stroke-width:2"/>${T(235, 160, 'てんぴえん', 'tx-s')}`,
  };
  F['sltb-rank'] = {
    alt: '2024ねんに しおを おおく つくった くには、1い ちゅうごく、2い アメリカ、3い インド。にほんは 35い',
    svg: `${bar(100, 40, 200, 20, C.red, 'ちゅうごく', '')}${bar(100, 70, 144, 20, C.blue, 'アメリカ', '')}${bar(100, 100, 92, 20, C.green, 'インド', '')}${bar(100, 140, 4, 20, C.orange, 'にほん', '35い')}
      ${cap('にほんは 35い')}`,
  };
  F['sltb-import'] = {
    alt: '2025ねんどに にほんで つかった しおは 772.8まんトン。こくないで つくったのは 83.6まんトンで、のこりは がいこくから',
    svg: `<rect x="30" y="60" width="260" height="40" rx="6" style="fill:${SEA}"/><rect x="30" y="60" width="28" height="40" rx="6" style="fill:${C.orange}"/>
      ${T(170, 86, 'がいこくから 689.2まんトン', 'tx-w')}${A('M44 106V126')}${T(80, 144, 'にほん 83.6まんトン', 'tx-s')}
      ${cap('9わり ちかくは がいこくから')}`,
  };
  F['sltb-body'] = {
    alt: 'からだの なかにも しおが ある。たいじゅう 60キロの おとなで やく 200グラム。ち 1リットルに やく 9グラム',
    svg: `${adult(90, 40, 1.1)}${T(90, 182, 'やく 200グラム', 'tx-s')}
      <path d="M190 60q-20 30 0 50q20 -20 0 -50z" style="fill:${C.red}"/>${T(190, 136, 'ち 1リットルに', 'tx-s')}${T(190, 156, 'やく 9グラム', 'tx-s')}${drop(270, 90, 2, SEAL)}${T(270, 136, 'あせも', 'tx-s')}${T(270, 156, 'しょっぱい', 'tx-s')}`,
  };
  F['sltb-intake'] = {
    alt: '2024ねん、20さい いじょうの ひとが 1にちに とる しおは へいきん 9.6グラム',
    svg: `${grains(60, 70, 10, 12)}${T(160, 140, '1にち へいきん 9.6グラム', 'tx')}
      ${cap('おとなが 1にちに とる しお')}`,
  };
  F['sltb-look'] = {
    alt: 'くろい かみに しおと さとうを のせ、むしめがねで くらべる',
    svg: `<rect x="30" y="50" width="260" height="110" rx="8" style="fill:#3a3532"/>${grains(60, 90, 6, 10)}${[0, 1, 2, 3, 4].map(i => `<path d="M${190 + i * 18} ${96 + (i % 2) * 14}l8 -4l6 8l-6 6l-9 -2z" style="fill:#ffffff"/>`).join('')}
      ${T(100, 146, 'しお', 'tx-w')}${T(225, 146, 'さとう', 'tx-w')}${T(160, 36, 'どっちが さいころ？', 'tx-s')}`,
  };

  // ---------- けっしょう（sltc-） ----------
  F['salt-crystal'] = {
    alt: 'しおの つぶは さいころの ような せいろくめんたい',
    svg: `${cube(110, 70, 80)}${cube(230, 110, 40)}
      ${cap('しおの つぶは さいころ')}`,
  };
  F['sltc-cube'] = {
    alt: 'しおの けっしょうの きほんは、6つの めんが みんな せいほうけいの せいろくめんたい',
    svg: `${cube(60, 70, 70)}${T(95, 170, 'しおの つぶ', 'tx-s')}<rect x="200" y="60" width="70" height="70" rx="12" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[[218, 78], [252, 112], [235, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="coal"/>`).join('')}${T(235, 170, 'さいころ', 'tx-s')}
      `,
  };
  F['sltc-grid'] = {
    alt: 'ナトリウムと えんその つぶが、たてと よこに こうごに ならぶ。ひきあう ちからが どの むきにも おなじ',
    svg: `${grid(90, 40, 5, 26, 8)}${T(260, 70, 'ナトリウム', 'tx-s')}${ion(260, 92, 9, true)}${T(260, 124, 'えんそ', 'tx-s')}${ion(260, 146, 11, false)}
      ${cap('どの むきにも おなじ ちから')}`,
  };
  F['sltc-shapes'] = {
    alt: 'けっしょうが とくべつな ほうこうに そだつと、かわった かたちの しおに なる',
    svg: `${cube(40, 90, 40)}${T(70, 160, 'きほん', 'tx-s')}
      <path d="M140 120L180 70L220 120Z" style="fill:#f3f6f7;stroke:${EDGE};stroke-width:2"/><path d="M160 120L180 92L200 120Z" style="fill:#e3e8ea"/>${T(180, 160, 'ピラミッドのよう', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${246 + i * 6} ${80 + i * 14}l30 -6l6 10l-30 6z" style="fill:#f3f6f7;stroke:${EDGE};stroke-width:1.5"/>`).join('')}${T(272, 160, 'うすい いた', 'tx-s')}
      ${cap('そだちかたで かたちが かわる')}`,
  };
  F['sltc-dissolve'] = {
    alt: 'みずに とけると、プラスの つぶと マイナスの つぶに はなれて ちらばり、みえなく なる',
    svg: `${cube(40, 80, 40)}${A('M100 96H130')}<rect x="140" y="40" width="150" height="120" rx="8" style="fill:${SEAL};stroke:${C.gray};stroke-width:2"/>
      ${[[160, 60], [200, 80], [250, 60], [270, 120], [180, 130], [230, 110], [160, 100], [260, 90], [210, 145]].map(([x, y], i) => ion(x, y, i % 2 ? 7 : 9, i % 2 === 1)).join('')}
      ${cap('とけると ばらばらに')}`,
  };
  F['sltc-membrane'] = {
    alt: 'プラスと マイナスの つぶを でんきで うごかして、こい しおみずを あつめる',
    svg: `<rect x="40" y="50" width="240" height="100" rx="6" style="fill:${SEAL};stroke:${C.gray};stroke-width:2"/>${[100, 160, 220].map((x, i) => `<path d="M${x} 50V150" style="stroke:${i % 2 ? CL : NA};stroke-width:4;stroke-dasharray:6 3"/>`).join('')}
      ${T(30, 104, '＋', 'tx-b')}${T(292, 104, '−', 'tx-b')}${ion(130, 80, 7, true)}${ion(130, 120, 8, false)}${ion(190, 90, 7, true)}
      ${cap('でんきで つぶを あつめる')}`,
  };
  F['sltc-freeze'] = {
    alt: 'こい しおみずは やく マイナス20どまで こおらない。ふゆの みちに しおを まく',
    svg: `<rect x="40" y="60" width="70" height="80" rx="6" style="fill:${SEAL};stroke:${C.gray};stroke-width:2"/>${T(75, 160, 'マイナス20どでも', 'tx-s')}${T(75, 178, 'こおらない', 'tx-s')}
      <rect x="160" y="110" width="150" height="40" style="fill:#7b8387"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${172 + i * 18}" cy="${104 - (i % 3) * 6}" r="3" style="fill:#ffffff"/>`).join('')}${star(200, 50, 8, '#cfe2ea')}${star(260, 40, 7, '#cfe2ea')}
      ${T(235, 172, 'ふゆの みち', 'tx-s')}`,
  };
  F['sltc-nigari'] = {
    alt: 'うみの みずから しおを とった のこりが にがり。にがりで とうにゅうが とうふに かたまる',
    svg: `${waves(120, SEAL, 160)}${A('M80 100V70')}${grains(50, 40, 4, 10)}${T(150, 50, 'しお', 'tx-s')}
      <path d="M160 90h40v50h-40z" style="fill:#e9eef0;stroke:${C.gray};stroke-width:2"/>${T(180, 160, 'にがり', 'tx-s')}${A('M210 115H236')}<rect x="244" y="96" width="50" height="40" rx="4" style="fill:#fbf6e6;stroke:${EDGE};stroke-width:2"/>${T(269, 160, 'とうふ', 'tx-s')}
      `,
  };
  F['sltc-look'] = {
    alt: 'くろい かみの うえの しおを むしめがねで みて、さいころの かたちの つぶを かぞえる',
    svg: `<rect x="20" y="60" width="200" height="100" rx="8" style="fill:#3a3532"/>${grains(50, 100, 7, 9)}<circle cx="230" cy="80" r="44" style="fill:rgba(205,226,232,.35);stroke:${C.brown};stroke-width:6"/><path d="M262 112l34 34" style="stroke:${C.brown};stroke-width:10;stroke-linecap:round"/>${cube(216, 74, 22)}
      ${cap('かどを かぞえて みよう')}`,
  };

  // ---------- つくりかた（sltm-） ----------
  F['salt-making'] = {
    alt: 'うみの みずを まくと でんきで こく して、かまで につめ、かわかして しおに する',
    svg: `${waves(140, SEA)}${flow(['こくする', 'につめる', 'かわかす'], 80, 60, 100, 34, [SEAL, '#f6dcc4', '#f3f6f7'])}
      ${cap('うみの みずから しおへ')}`,
  };
  F['sltm-two'] = {
    alt: 'まず うみの みずを こい しおみず「かんすい」に して、それを につめて しおの けっしょうに する。2だんかい',
    svg: `${chip(60, 90, 'うみの みず', SEAL, 40)}${A('M106 90H130')}${chip(170, 90, 'かんすい', SEA, 36)}${A('M212 90H236')}${grains(244, 80, 3, 14)}
      ${T(60, 150, 'しお 3％', 'tx-s')}${T(170, 150, 'こい しおみず', 'tx-s')}${T(270, 150, 'しお', 'tx-s')}
      ${cap('こく してから につめる')}`,
  };
  F['sltm-sea'] = {
    alt: 'げんりょうは うみの みず。やく 3％の しおが はいって いる',
    svg: `${waves(100, SEA)}<path d="M200 60h80v50h-80z" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/><path d="M160 120Q180 100 200 90" style="fill:none;stroke:${C.gray};stroke-width:6"/>
      ${T(240, 50, 'こうじょう', 'tx-s')}${T(90, 150, 'しお やく 3％', 'tx-w')}
      ${cap('うみの みずを とりこむ')}`,
  };
  F['sltm-membrane'] = {
    alt: 'プラスだけ とおす まくと マイナスだけ とおす まくを こうごに ならべ、でんきを ながすと、こい へやと うすい へやが こうごに できる',
    svg: `<rect x="30" y="40" width="260" height="110" rx="6" style="fill:${SEAL};stroke:${C.gray};stroke-width:2"/>${[80, 130, 180, 230].map((x, i) => `<path d="M${x} 40V150" style="stroke:${i % 2 ? CL : NA};stroke-width:4"/>`).join('')}
      ${[105, 205].map(x => `<rect x="${x - 23}" y="42" width="46" height="106" style="fill:${SEA};opacity:.45"/>`).join('')}
      ${T(18, 100, '＋', 'tx-b')}${T(302, 100, '−', 'tx-b')}${T(105, 172, 'こい', 'tx-s')}${T(155, 172, 'うすい', 'tx-s')}${T(205, 172, 'こい', 'tx-s')}`,
  };
  F['sltm-brine'] = {
    alt: 'こい しおみずは しおが 15〜20％で うみの みずの やく 6ばい。うすく なった みずは うみへ もどす',
    svg: `<rect x="60" y="50" width="70" height="100" rx="6" style="fill:${SEA}"/>${T(95, 104, '15〜20％', 'tx-w')}${T(95, 172, 'こい しおみず', 'tx-s')}
      <rect x="190" y="50" width="70" height="100" rx="6" style="fill:${SEAL}"/>${T(225, 104, 'やく 2％', 'tx-s')}${T(225, 172, 'うみへ もどす', 'tx-s')}
      ${T(160, 30, 'うみの みずの やく 6ばい', 'tx-s')}`,
  };
  F['sltm-pans'] = {
    alt: 'とじた かまを つなぎ、うしろの かまほど くうきを うすく して ひくい おんどで わかす。でた ゆげの ねつを つぎの かまで つかう',
    svg: `${[0, 1, 2].map(i => `<rect x="${30 + i * 100}" y="50" width="60" height="100" rx="26" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/><rect x="${36 + i * 100}" y="110" width="48" height="34" rx="10" style="fill:${SEAL}"/>${T(60 + i * 100, 172, ['あつい', 'ぬるい', 'もっと ぬるい'][i], 'tx-s')}`).join('')}
      ${[0, 1].map(i => `<path d="M${74 + i * 100} 60Q${100 + i * 100} 20 ${126 + i * 100} 90" style="fill:none;stroke:${HOT};stroke-width:3"/>${A(`M${120 + i * 100} 82l6 8l4 -10`)}`).join('')}
      ${T(160, 30, 'ゆげの ねつを つかいまわす', 'tx-s')}`,
  };
  F['sltm-dry'] = {
    alt: 'できた しおを かわかして、さらさらの しょくえんに する',
    svg: `${grains(40, 80, 7, 12)}${A('M170 96H200')}${bag(220, 60, 70, 100, 'しょくえん')}
      ${cap('かわかして さらさらに')}`,
  };
  F['sltm-coal'] = {
    alt: 'しお 1トンを つくる せきたんは、1935ねんごろの ひらがまで 1300〜1400キロ、1996ねんには 270キロ',
    svg: `${bar(110, 60, 180, 26, '#4a4a4a', '1935ねんごろ', '')}${T(200, 79, '1300〜1400キロ', 'tx-w')}${bar(110, 110, 36, 26, '#4a4a4a', '1996ねん', '270キロ')}
      ${cap('せきたんが ずっと へった')}`,
  };
  F['sltm-rock'] = {
    alt: 'がんえんは ほりだして くだくか、みずを ながしこんで とけた しおみずを くみあげる。いろは まざりもので かわる',
    svg: `<rect x="0" y="80" width="320" height="100" style="fill:${SANDD}"/><rect x="20" y="130" width="280" height="40" rx="6" style="fill:${ROCK}"/>
      <path d="M80 60v80" style="stroke:${C.gray};stroke-width:8"/>${T(80, 50, 'ほる', 'tx-s')}<path d="M220 40v100M236 40v100" style="stroke:${SEA};stroke-width:5"/>${A('M220 60v40')}${A('M236 120v-60')}${T(228, 30, 'みずで とかす', 'tx-s')}
      `,
  };
  F['sltm-sun'] = {
    alt: 'てんぴえんは、うみの みずを ひろい えんでんに ひきこみ、たいようと かぜで やく 2ねん かけて みずを とばす',
    svg: `${sun(60, 44, 16)}<path d="M230 40q20 -6 40 0M220 56q24 -6 50 0" style="fill:none;stroke:${C.gray};stroke-width:3"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 74}" y="110" width="66" height="44" style="fill:${['#a9c9dc', '#c3dbe6', '#dbe9ef', '#f7f9fa'][i]};stroke:#ffffff;stroke-width:3"/>`).join('')}${A('M90 170H260')}
      ${T(160, 92, 'やく 2ねん かけて', 'tx-s')}`,
  };
  F['sltm-look'] = {
    alt: 'しおの ふくろの うらの「こうてい」に「イオンまく」「たてがま」「てんぴ」などの じが あるか さがす',
    svg: `${bag(40, 50, 90, 120, 'しお')}<rect x="160" y="50" width="140" height="110" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(230, 76, 'こうてい', 'tx-s')}${T(230, 104, 'イオンまく', 'tx-s')}${T(230, 130, 'たてがま', 'tx-s')}
      ${A('M140 110H156')}`,
  };

  // ---------- つかいみち（sltu-） ----------
  F['salt-uses'] = {
    alt: 'しおは たべる ほかに、こうじょうの ざいりょう、ふゆの みち、しょうゆや つけものにも つかう',
    svg: `${shaker(50, 110, 1)}<path d="M110 60h50v60h-50z" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/><path d="M120 60v-20h10v20" style="fill:#bfc7ca"/>
      <rect x="190" y="100" width="110" height="30" style="fill:#7b8387"/>${star(230, 70, 7, '#cfe2ea')}${star(270, 60, 6, '#cfe2ea')}
      ${T(50, 160, 'たべる', 'tx-s')}${T(135, 160, 'こうじょう', 'tx-s')}${T(245, 160, 'ふゆの みち', 'tx-s')}
      ${cap('たべる しおは ほんの すこし')}`,
  };
  F['sltu-share'] = {
    alt: '2025ねんどの しおの つかいみち。ソーダこうぎょう 572.2まんトン、ぎょうむよう 194.4まんトン、いえで つかう しお 10.7まんトン',
    svg: `<rect x="20" y="60" width="280" height="50" rx="6" style="fill:#e3e8ea"/><rect x="20" y="60" width="206" height="50" rx="6" style="fill:${C.purple}"/><rect x="226" y="60" width="70" height="50" style="fill:${C.orange}"/><rect x="296" y="60" width="4" height="50" style="fill:${C.red}"/>
      ${T(123, 91, 'ソーダこうぎょう', 'tx-w')}${T(261, 132, 'ぎょうむ', 'tx-s')}${T(296, 160, 'いえ', 'tx-s')}${A('M298 142V116')}
      ${cap('いえで つかうのは ほんの すこし')}`,
  };
  F['sltu-total'] = {
    alt: 'つかう しおは 777.3まんトン。にほんで つくる しおは 83.6まんトン ほど',
    svg: `${Array.from({ length: 9 }, (_, i) => bag(18 + i * 33, 80, 28, 40, '', i === 0 ? C.orange : SEA)).join('')}${T(160, 150, 'つかう しお 777.3まんトン', 'tx-s')}${T(32, 64, 'にほん', 'tx-s')}
      ${cap('ほとんどが がいこくから')}`,
  };
  F['sltu-food'] = {
    alt: 'たべものの こうじょうでは、しょうゆ、さかなの かこう、つけもの、めん、みそ、パンや おかしに しおを つかう',
    svg: `${bar(110, 30, 134, 16, C.brown, 'しょうゆなど', '13.4')}${bar(110, 54, 114, 16, SEA, 'さかな', '11.4')}${bar(110, 78, 59, 16, C.green, 'つけもの', '5.9')}${bar(110, 102, 32, 16, C.pale, 'めん', '3.2')}${bar(110, 126, 29, 16, C.orange, 'みそ', '2.9')}${bar(110, 150, 29, 16, C.yellow, 'パン・おかし', '2.9')}
      ${T(280, 186, 'まんトン', 'tx-s')}`,
  };
  F['sltu-roles'] = {
    alt: 'しおは あじを つける、みずを ぬいて きんを ふえにくく する、パンや うどんの こしを つよく する',
    svg: `${chip(60, 80, 'あじ', '#f3f6f7', 34)}${chip(160, 80, 'みずを ぬく', SEAL, 40)}${chip(260, 80, 'こし', C.pale, 34)}
      <path d="M140 140q20 -14 40 0" style="fill:none;stroke:${C.green};stroke-width:10;stroke-linecap:round"/>${drop(150, 160, 0.8)}${drop(172, 160, 0.8)}
      ${cap('あじの ほかにも はたらく')}`,
  };
  F['sltu-road'] = {
    alt: 'みちが こおらないように、2025ねんどは 98.8まんトンの しおを まいた',
    svg: `<rect x="0" y="120" width="320" height="50" style="fill:#7b8387"/><path d="M0 145h320" style="stroke:#ffffff;stroke-width:3;stroke-dasharray:20 14"/>
      <rect x="60" y="70" width="110" height="50" rx="8" style="fill:${C.orange}"/><rect x="170" y="84" width="34" height="36" rx="5" style="fill:${C.orange}"/><circle cx="90" cy="122" r="9" class="coal"/><circle cx="180" cy="122" r="9" class="coal"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${40 - i * 6}" cy="${112 + (i % 2) * 6}" r="2.5" style="fill:#ffffff"/>`).join('')}${star(260, 40, 8, '#cfe2ea')}${star(220, 30, 6, '#cfe2ea')}${T(250, 80, '98.8まんトン', 'tx-s')}
      `,
  };
  F['sltu-industry'] = {
    alt: 'しおは えんかビニル、ガラス、せっけん、かみの もとの パルプ、アルミ、すいどうの しょうどくやくを つくるときにも つかう',
    svg: `${['ビニル', 'ガラス', 'せっけん', 'パルプ', 'アルミ', 'すいどう'].map((s, i) => chip(50 + (i % 3) * 110, 60 + Math.floor(i / 3) * 70, s, ['#f3f6f7', SEAL, '#fbf0d8', '#efe3cc', '#e3e8ea', SEAL][i], 30)).join('')}
      ${cap('みえない ところで つかわれる')}`,
  };
  F['sltu-medical'] = {
    alt: 'びょういんの てんてきの せいりしょくえんすいの ざいりょうにも なる。ち 1リットルには やく 9グラムの しお',
    svg: `<path d="M140 20h40v70q0 10 -20 10q-20 0 -20 -10z" style="fill:#eef6f8;stroke:${C.gray};stroke-width:2"/><path d="M160 100v40q0 20 40 20h40" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${T(160, 64, 'しお', 'tx-s')}${T(240, 140, 'てんてき', 'tx-s')}
      ${cap('てんてきにも しお')}`,
  };
  F['sltu-cow'] = {
    alt: 'かちくの えさに まぜたり、なめさせたり する しおも ある',
    svg: `<rect x="60" y="70" width="120" height="56" rx="24" style="fill:#f7f7f7;stroke:#3d3633;stroke-width:1.5"/><path d="M80 72q20 10 10 30q-14 4 -22 -10z" style="fill:#3d3633"/>${[72, 92, 150, 166].map(x => `<rect x="${x}" y="116" width="9" height="34" rx="3" style="fill:#f2f2f2;stroke:#3d3633;stroke-width:1.5"/>`).join('')}<rect x="176" y="80" width="30" height="40" rx="12" style="fill:#f7f7f7;stroke:#3d3633;stroke-width:1.5"/>
      <rect x="220" y="110" width="44" height="36" rx="4" style="fill:#f3f6f7;stroke:${EDGE};stroke-width:2"/>${T(242, 166, 'なめる しお', 'tx-s')}
      `,
  };
  F['sltu-look'] = {
    alt: 'しょうゆ、みそ、ちくわ、しょくパンの ふくろの げんざいりょうに「しょくえん」が あるか さがす',
    svg: `<path d="M40 60h30v100h-30z" style="fill:#5a3a2a"/><rect x="34" y="50" width="42" height="12" style="fill:${C.red}"/>${T(55, 180, 'しょうゆ', 'tx-s')}
      <rect x="100" y="90" width="60" height="70" rx="6" style="fill:${C.pale}"/>${T(130, 180, 'みそ', 'tx-s')}
      <rect x="182" y="110" width="60" height="18" rx="9" style="fill:#d9a86b"/>${T(212, 180, 'ちくわ', 'tx-s')}<rect x="258" y="80" width="50" height="70" rx="12" style="fill:#f0d9a8"/>${T(283, 180, 'パン', 'tx-s')}
      ${T(160, 36, '「しょくえん」は どこ？', 'tx-s')}`,
  };

  // ---------- れきし（slth-） ----------
  F['salt-history'] = {
    alt: 'むかしの えんでん。すなはまに うみの みずを まき、たいようと かぜで かわかす',
    svg: `${sun(270, 40, 14)}${waves(150, SEA)}<rect x="0" y="110" width="320" height="40" style="fill:${SAND}"/>${person(90, 50, 0.55)}${bucket(70, 86)}${bucket(112, 86)}<path d="M70 84h42" style="stroke:${C.brown};stroke-width:3"/>
      ${[0, 1, 2].map(i => `<path d="M${150 + i * 30} 104q6 -10 12 0" style="fill:none;stroke:${SEA};stroke-width:2"/>`).join('')}
      ${cap('すなに まいて かわかす')}`,
  };
  F['slth-moshio'] = {
    alt: 'もしおやき。かいそうを ほして うみの みずを かけ、ついた しおを とかして こい しおみずに する',
    svg: `${sun(50, 40, 12)}<path d="M90 120q20 -30 40 0q20 -30 40 0q20 -30 40 0" style="fill:none;stroke:${C.green};stroke-width:10;stroke-linecap:round"/>${drop(150, 60, 1.4, SEA)}${drop(180, 70, 1.2, SEA)}
      ${T(150, 160, 'かいそう', 'tx-s')}${yearTag(270, 40, 'まんようしゅう')}
      ${cap('かいそうで しおを あつめる')}`,
  };
  F['slth-beach'] = {
    alt: '8せいきごろには、しぜんの すなはまで しおみずを こく した',
    svg: `${waves(140, SEA)}<rect x="0" y="100" width="320" height="40" style="fill:${SAND}"/>${sun(250, 44, 14)}${yearTag(90, 50, '8せいきごろ')}
      ${cap('しぜんの すなはまを つかう')}`,
  };
  F['slth-agehama'] = {
    alt: 'あげはましき。ひとが うみの みずを はこんで すなに まき、かわいた すなを ぬいで あらって こい しおみずを とる。はるから あきだけ',
    svg: `${waves(170, SEA)}<rect x="0" y="120" width="320" height="50" style="fill:${SAND}"/>${person(60, 46, 0.6)}<path d="M36 90h48" style="stroke:${C.brown};stroke-width:3"/>${bucket(36, 92)}${bucket(84, 92)}
      ${[0, 1, 2, 3].map(i => `<path d="M${130 + i * 20} 118q4 -12 10 -6" style="fill:none;stroke:${SEA};stroke-width:2"/>`).join('')}
      <path d="M240 80h50l-8 40h-34z" style="fill:${C.brown}"/>${T(265, 70, 'ぬい', 'tx-s')}${drop(265, 140, 1, SEA)}
      ${cap('ひとが うみの みずを はこぶ')}`,
  };
  F['slth-irihama'] = {
    alt: 'いりはましき。しおの みちひきで みぞから うみの みずを ひきこみ、すなの すきまを しみあがって すなが しめる',
    svg: `${waves(120, SEA)}<rect x="90" y="100" width="230" height="60" style="fill:${SAND}"/>${[0, 1, 2].map(i => `<path d="M${120 + i * 70} 100v60" style="stroke:${SEA};stroke-width:8"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${140 + i * 70} 150v-36" style="stroke:${SEA};stroke-width:2;stroke-dasharray:3 3"/>${A(`M${146 + i * 70} 132v-14`)}`).join('')}
      ${T(50, 90, 'みちしお', 'tx-s')}${T(210, 80, 'しみあがる', 'tx-s')}
      ${cap('しおの みちひきで いれる')}`,
  };
  F['slth-ako'] = {
    alt: 'ひょうごけんの あこうで、えどじだいに いりはまえんでんの やりかたが できあがり、せとないかいに ひろがった',
    svg: `<path d="M20 110q60 -40 140 -20t140 -10V170H20z" style="fill:${SEAL}"/><circle cx="90" cy="90" r="8" style="fill:${C.red}"/>${T(90, 70, 'あこう', 'tx-s')}
      ${[150, 200, 250].map((x, i) => `<circle cx="${x}" cy="${100 - i * 4}" r="5" style="fill:${C.orange}"/>`).join('')}${A('M104 92H140')}${T(200, 140, 'せとないかい', 'tx-s')}
      ${cap('あこうから ひろがる')}`,
  };
  F['slth-nozaki'] = {
    alt: 'のざき ぶざえもん（1789〜1864ねん）は、たびを うった おかねで こじまの おきに えんでんを きずいた。やく 161ヘクタール',
    svg: `${person(70, 40, 0.9, C.purple)}${T(70, 172, 'のざき ぶざえもん', 'tx-s')}<path d="M130 120h40v-30h20" style="fill:none;stroke:${C.brown};stroke-width:3"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${190 + (i % 4) * 28}" y="${80 + Math.floor(i / 4) * 34}" width="24" height="28" style="fill:${SAND};stroke:${SANDD}"/>`).join('')}${T(245, 172, 'やく 161ヘクタール', 'tx-s')}${yearTag(240, 40, '1829ねんから')}`,
  };
  F['slth-1905'] = {
    alt: '1905ねん、にちろせんそうの おかねに こまった めいじせいふが、しおを くにだけが うる「せんばい」に した',
    svg: `${yearTag(160, 36, '1905ねん')}<path d="M60 70h80l10 20h-100z" style="fill:${C.gray}"/><rect x="60" y="90" width="90" height="60" style="fill:#e3e8ea;stroke:${C.gray};stroke-width:2"/>${T(105, 126, 'くに', 'tx')}
      ${A('M160 120H200')}${bag(220, 80, 60, 80, 'しお')}
      ${cap('くにだけが しおを うる')}`,
  };
  F['slth-pans'] = {
    alt: 'にる かまは、むかしの いしがまから てつの ひらがま、1931ねんには くうきを うすく した しんくうしきの かまへ',
    svg: `${pan(60, 110, 80)}${fire(50, 160, 1)}${fire(70, 160, 1)}${T(60, 90, 'ひらがま', 'tx-s')}${A('M114 120H150')}
      <rect x="170" y="50" width="56" height="100" rx="24" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/><rect x="236" y="50" width="56" height="100" rx="24" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/>${yearTag(230, 176, '1931ねん')}`,
  };
  F['slth-ryuka'] = {
    alt: 'りゅうかしき。ポンプで くみあげた うみの みずを、たけの えだを つるした「しじょうか」に ながし、かぜと たいようで みずを とばす。1ねんじゅう できる',
    svg: `<path d="M150 30v130M270 30v130M150 30h120" style="stroke:${C.brown};stroke-width:5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${160 + i * 24} 34v${110 - (i % 2) * 10}" style="stroke:${C.green};stroke-width:3;stroke-dasharray:2 4"/>`).join('')}
      ${[0, 1, 2].map(i => drop(180 + i * 30, 100 + i * 12, 0.7, SEA)).join('')}<path d="M20 170L130 150" style="stroke:${SANDD};stroke-width:10"/>${T(70, 140, 'りゅうかばん', 'tx-s')}${T(210, 186, 'しじょうか', 'tx-s')}
      <path d="M40 60q20 -6 40 0M30 76q24 -6 50 0" style="fill:none;stroke:${C.gray};stroke-width:3"/>`,
  };
  F['slth-1972'] = {
    alt: '1972ねん、うみの みずを でんきで こく する イオンまくに すべて おきかわり、やく 2200ヘクタールの えんでんが なくなった',
    svg: `${Array.from({ length: 6 }, (_, i) => `<rect x="${20 + (i % 3) * 34}" y="${70 + Math.floor(i / 3) * 34}" width="30" height="30" style="fill:${SAND}"/>`).join('')}${ng(70, 104, 40)}
      ${A('M140 104H170')}<rect x="190" y="70" width="100" height="70" rx="6" style="fill:#dfe6e9;stroke:${C.gray};stroke-width:2"/>${[210, 230, 250, 270].map((x, i) => `<path d="M${x} 74V136" style="stroke:${i % 2 ? CL : NA};stroke-width:3"/>`).join('')}
      ${yearTag(160, 36, '1972ねん')}${T(240, 162, 'イオンまく', 'tx-s')}${T(70, 162, 'えんでん', 'tx-s')}`,
  };
  F['slth-1997'] = {
    alt: '1997ねん、92ねん つづいた せんばいが おわり、いろいろな かいしゃが しおを つくれるように なった',
    svg: `${yearTag(160, 36, '1997ねん')}${bag(30, 80, 56, 80, 'しお')}${bag(100, 80, 56, 80, 'しお', C.green)}${bag(170, 80, 56, 80, 'しお', C.orange)}${bag(240, 80, 56, 80, 'しお', C.brown)}
      ${cap('いろいろな しおが うられる')}`,
  };
  F['slth-table'] = {
    alt: 'ねんぴょう。こだいの もしおやき、かまくらじだいの あげはま、えどじだいの いりはま、1905ねん せんばい、1953ねんごろ りゅうかしき、1972ねん イオンまく、1997ねん せんばいが おわる',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>${[['こだい', 'もしお'], ['かまくら', 'あげはま'], ['えど', 'いりはま'], ['1905', 'せんばい'], ['1953', 'りゅうか'], ['1972', 'イオン'], ['1997', 'じゆう']].map(([y, s], i) => { const x = 34 + i * 42; return `<circle cx="${x}" cy="100" r="6" style="fill:${i < 3 ? C.brown : i < 5 ? C.orange : SEA}"/>${T(x, i % 2 ? 136 : 80, y, 'tx-s')}${T(x, i % 2 ? 154 : 62, s, 'tx-s')}`; }).join('')}
      ${cap('はこぶ しごとから こうじょうへ')}`,
  };
  F['slth-look'] = {
    alt: 'しおの ふくろの「こうてい」の じが、ねんぴょうの どの じだいの やりかたに ちかいか かんがえる',
    svg: `${bag(40, 60, 70, 100, 'しお')}<rect x="140" y="60" width="160" height="100" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(220, 88, 'てんぴ？ ひらがま？', 'tx-s')}${T(220, 118, 'たてがま？ イオンまく？', 'tx-s')}
      ${cap('どの じだいの やりかたかな')}`,
  };

  // ---------- ことば（sltw-） ----------
  F['salt-words'] = {
    alt: '「しお」と えいごの「ソルト」',
    svg: `${shaker(80, 110, 1.6)}${T(200, 80, 'しお', 'tx-b')}${T(200, 130, 'ソルト', 'tx-b')}
      ${cap('とても ふるい ことば')}`,
  };
  F['sltw-kojiki'] = {
    alt: '712ねんの こじきの うたに「しほ」と かいて ある',
    svg: `<rect x="90" y="40" width="140" height="110" rx="4" style="fill:#f4ead2;stroke:${C.brown};stroke-width:2"/><path d="M160 40V150" style="stroke:${C.brown};stroke-width:1.5"/>
      ${[0, 1, 2].map(i => `<path d="M${210 - i * 14} 56V136" style="stroke:#a08868;stroke-width:2;stroke-dasharray:6 4"/>`).join('')}${T(124, 100, 'しほ', 'tx-b')}${yearTag(160, 176, '712ねん')}`,
  };
  F['sltw-kanji'] = {
    alt: '「しお」の ふるい じは「鹽」。なかの「鹵」は てんねんの しおの かたち',
    svg: `<text x="110" y="130" text-anchor="middle" style="font-size:90px;fill:#3a3532">鹽</text><rect x="120" y="44" width="46" height="90" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      <text x="250" y="120" text-anchor="middle" style="font-size:60px;fill:#3a3532">鹵</text>${T(250, 160, 'しおの かたち', 'tx-s')}
      `,
  };
  F['sltw-salt'] = {
    alt: 'えいごの ソルト、ドイツごの ザルツは、「しお」と いう ふるい ことばの なかま',
    svg: `${chip(70, 80, 'ソルト', '#f3f6f7', 38)}${chip(160, 80, 'ザルツ', '#f3f6f7', 38)}${chip(250, 80, 'サル', C.pale, 38)}
      ${T(70, 140, 'えいご', 'tx-s')}${T(160, 140, 'ドイツご', 'tx-s')}${T(250, 140, 'むかしの ことば', 'tx-s')}
      ${cap('「しお」の ことばの なかま')}`,
  };
  F['sltw-sauce'] = {
    alt: 'ソースも ソーセージも サラダも、ラテンごの「しお」から できた ことば',
    svg: `${chip(160, 50, 'サル（しお）', C.pale, 40)}${A('M130 80L80 112')}${A('M160 92V112')}${A('M190 80L240 112')}
      ${chip(70, 140, 'ソース', '#c9a27a', 30)}${chip(160, 140, 'ソーセージ', '#e3aab2', 34)}${chip(250, 140, 'サラダ', '#cfe3c2', 30)}`,
  };
  F['sltw-salary'] = {
    alt: 'サラリー（きゅうりょう）は ラテンごの「しおの」から。でも「きゅうりょうが しおだった」は しょうこが ない',
    svg: `${person(80, 40, 0.9, C.red)}<rect x="130" y="100" width="44" height="28" rx="4" style="fill:#d8c27a"/>${T(152, 150, 'おかね', 'tx-s')}
      <g opacity=".5">${bag(220, 80, 50, 70, 'しお')}</g>${T(245, 40, 'しお？', 'tx')}${T(245, 172, 'しょうこ なし', 'tx-s')}`,
  };
  F['sltw-kenshin'] = {
    alt: 'てきに しおを おくる。うえすぎ けんしんが たけだ しんげんに しおを おくった と いう はなし。つくりばなし と いう せつも ある',
    svg: `${person(60, 40, 0.8, C.blue)}${T(60, 172, 'けんしん', 'tx-s')}${A('M100 100H140')}${bag(150, 70, 44, 56, 'しお')}${A('M204 100H240')}${person(270, 40, 0.8, C.red)}${T(270, 172, 'しんげん', 'tx-s')}
      ${T(172, 152, 'ほんとう？', 'tx-s')}`,
  };
  F['sltw-anbai'] = {
    alt: '「あんばい」は しおと うめの かげんを ととのえる ことから',
    svg: `${grains(40, 84, 4, 12)}${T(80, 140, 'しお', 'tx-s')}${T(150, 100, '＋', 'tx-b')}<circle cx="200" cy="90" r="20" style="fill:${C.red}"/><path d="M200 70q4 -10 12 -10" style="fill:none;stroke:${C.green};stroke-width:3"/>${T(200, 140, 'うめ', 'tx-s')}
      ${T(276, 96, '＝ちょうど', 'tx-s')}
      ${cap('しおと うめで あんばい')}`,
  };
  F['sltw-aona'] = {
    alt: '「あおなに しお」。あおなに しおを ふると みずが ぬけて しおれる。げんきが ない ようす',
    svg: `<path d="M60 150q-10 -60 20 -100q10 40 -6 100z" style="fill:${C.green}"/><path d="M80 150q10 -60 40 -80q-6 40 -26 80z" style="fill:${C.green}"/>${T(90, 176, 'しゃきっ', 'tx-s')}
      ${A('M140 110H180')}<path d="M200 150q20 -20 60 -10q-40 0 -50 10z" style="fill:${C.green}"/><path d="M210 150q30 -40 80 -30q-50 10 -70 30z" style="fill:${C.green}"/>${drop(240, 160, 0.8)}${T(250, 176, 'しなっ', 'tx-s')}
      ${grains(196, 60, 3, 8)}`,
  };
  F['sltw-look'] = {
    alt: 'ソースや ソーセージの ふくろを みて、しおの ことばから きた なまえだと おもいだす',
    svg: `<path d="M60 60h40v100h-40z" style="fill:#5a3a2a"/><rect x="66" y="40" width="28" height="22" style="fill:${C.red}"/>${T(80, 182, 'ソース', 'tx-s')}
      <rect x="160" y="80" width="130" height="70" rx="8" style="fill:#f3f6f7;stroke:${EDGE};stroke-width:2"/>${[0, 1, 2].map(i => `<rect x="${172 + i * 38}" y="100" width="30" height="30" rx="14" style="fill:${C.pink}"/>`).join('')}${T(225, 182, 'ソーセージ', 'tx-s')}
      ${T(160, 30, '「しょくえん」は ある？', 'tx-s')}`,
  };
})();
