// はさみの絵（hsmb- きほん、hsmk- しくみ、hsmz- なにでできてる・つくりかた、hsmr- れきし、hsmw- ことば、hsms- あんぜん）。部品は figures-kit2.js。
// 色の約束：は（刃）＝ぎんいろ（うすい はいいろ）、もちて＝だいだい、してん（ねじ）＝こげちゃ、てつ・はがね＝はいいろ、ねつ＝あか・だいだい、きけん＝あかの ばつ、あんしん＝みどりの まる。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, star, ng, ok, chip, bar, say, flow } = window.AHA_KIT2;
  const BL = '#d4dadd', BLD = '#8d969a', HND = C.orange, PIV = '#5b4636', IRON = '#8d969a', STEEL = '#b9c3c8';
  // ようばさみ（してん x,y。は は みぎむき。a＝ひらく かくど）
  const piece = (a, col = HND, bl = 70) => `<g transform="rotate(${a})"><path d="M0 -4L${bl} -1L${bl + 2} 1L0 5Z" style="fill:${BL};stroke:${BLD};stroke-width:1"/><path d="M0 0L-26 0" style="stroke:${col};stroke-width:7;stroke-linecap:round"/><ellipse cx="-42" cy="0" rx="15" ry="10" style="fill:none;stroke:${col};stroke-width:6"/></g>`;
  const yo = (x, y, s = 1, a = 24, rot = 0, col = HND, bl = 70) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${piece(-a / 2, col, bl)}${piece(a / 2, col, bl)}<circle r="4" style="fill:${PIV}"/></g>`;
  // わばさみ（U じ）
  const wa = (x, y, s = 1, rot = 0, gap = 8) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M44 ${-gap}H6A${gap} ${gap} 0 0 0 6 ${gap}H44" style="fill:none;stroke:${IRON};stroke-width:7;stroke-linecap:round"/>
      <path d="M44 ${-gap - 4}L104 ${-2}L104 0L44 ${-gap + 3}Z" style="fill:${BL};stroke:${BLD};stroke-width:1"/><path d="M44 ${gap + 4}L104 2L104 0L44 ${gap - 3}Z" style="fill:${BL};stroke:${BLD};stroke-width:1"/></g>`;
  const paper = (x, y, w = 70, h = 46, col = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" style="fill:${col};stroke:${C.gray};stroke-width:1.5"/>`;
  const fire = (x, y) => `<path d="M${x} ${y}q-14 -12 -4 -28q4 10 10 6q-2 -14 8 -22q4 18 10 22q8 14 -6 22z" style="fill:${C.red}"/><path d="M${x + 4} ${y}q-6 -6 0 -14q4 6 8 2q4 8 -2 12z" style="fill:${C.yellow}"/>`;
  const year = (x, y, s) => `<rect x="${x - 40}" y="${y - 13}" width="80" height="24" rx="12" style="fill:${C.pale}"/>${T(x, y + 4, s, 'tx')}`;
  const sheep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="22" style="fill:#f4efe2;stroke:${C.gray};stroke-width:1.5"/>${[-20, -6, 8, 22].map(dx => `<circle cx="${dx}" cy="-16" r="9" style="fill:#f4efe2;stroke:${C.gray};stroke-width:1.2"/>`).join('')}<ellipse cx="38" cy="-8" rx="10" ry="8" style="fill:#5b4636"/><path d="M-20 20v14M-6 20v14M8 20v14M22 20v14" style="stroke:#5b4636;stroke-width:4"/></g>`;
  const shelf = (x, y, w = 110) => `<rect x="${x}" y="${y}" width="${w}" height="8" style="fill:${C.brown}"/>`;
  const knife = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -6H60Q70 -6 74 4H0Z" style="fill:${BL};stroke:${BLD}"/><rect x="-34" y="-6" width="34" height="11" rx="3" style="fill:${C.brown}"/></g>`;
  const board = (x, y) => `<rect x="${x}" y="${y}" width="120" height="16" rx="4" style="fill:#e7d0a8;stroke:${C.brown};stroke-width:1.5"/>`;
  const hand = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-10" width="28" height="34" rx="12" style="fill:${C.skin}"/>${[-10, -3, 4, 11].map(dx => `<rect x="${dx - 3}" y="-24" width="7" height="18" rx="3.5" style="fill:${C.skin}"/>`).join('')}</g>`;
  const book = (x, y, title, col = C.brown) => `<rect x="${x - 56}" y="${y - 44}" width="112" height="88" rx="4" style="fill:${col}"/><rect x="${x - 50}" y="${y - 34}" width="100" height="28" rx="2" style="fill:#f4efe2"/>${T(x, y - 16, title, 'tx-s')}`;

  // ---------- きほん（hsmb-） ----------
  F['scissors-basics'] = {
    alt: 'はさみ。2まいの はを まんなかの ねじで とめて、かみを はさんで きる',
    svg: `${yo(150, 96, 1.5, 26)}${paper(236, 70, 60, 46)}<path d="M236 93H262" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:3 3"/>
      ${cap('2まいの はで はさんで きる')}`,
  };
  F['hsmb-what'] = {
    alt: '2まいの はを してんで くみあわせ、すりあわせて あいだの ものを はさみきる',
    svg: `${yo(120, 96, 1.4, 20)}<circle cx="120" cy="96" r="14" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(120, 140, 'してん', 'tx-s')}
      ${A('M240 70l-30 18')}${T(262, 62, 'すれちがう', 'tx-s')}
      ${cap('2まいの はを すりあわせる')}`,
  };
  F['hsmb-three'] = {
    alt: 'してんが ねもと（わばさみ）、まんなか（ようばさみ）、さき（くだものを とる はさみ など）の 3つの かたち',
    svg: `${wa(14, 56, 0.85)}<circle cx="20" cy="56" r="5" style="fill:${C.red}"/>${T(60, 90, 'ねもと', 'tx-s')}
      ${yo(176, 56, 0.75, 20)}<circle cx="176" cy="56" r="5" style="fill:${C.red}"/>${T(176, 90, 'まんなか', 'tx-s')}
      <g transform="translate(40 140)"><path d="M0 -6H120M0 6H120" style="stroke:${HND};stroke-width:6;stroke-linecap:round"/><path d="M120 -6L150 -2V2L120 6" style="fill:${BL};stroke:${BLD}"/><circle cx="150" cy="0" r="5" style="fill:${C.red}"/></g>${T(260, 144, 'さき', 'tx-s')}
      ${cap('してんの ばしょで 3つ')}`,
  };
  F['hsmb-wa'] = {
    alt: 'わばさみ（にぎりばさみ）は U じの ばねで、てを ゆるめると はが ひらく',
    svg: `${wa(50, 96, 1.6, 0, 12)}${A('M40 60c-10 10 -10 24 0 30')}${T(66, 50, 'ばね', 'tx-s')}${hand(130, 120, 0.9)}
      ${cap('ゆるめると ぱっと ひらく')}`,
  };
  F['hsmb-yo'] = {
    alt: 'ようばさみは 2まいの はを ねじで とめる。ちいさい ものは ゆびの わが おなじ おおきさ',
    svg: `${yo(160, 96, 1.6, 22)}<circle cx="160" cy="96" r="12" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(160, 132, 'ねじ（かなめ）', 'tx-s')}
      ${cap('2まいを ねじで とめる')}`,
  };
  F['hsmb-lever'] = {
    alt: 'てこ。してんに ちかい ねもとで きると つよく、さきで きると よわい',
    svg: `${yo(110, 96, 1.6, 22)}
      <rect x="140" y="80" width="18" height="32" style="fill:${C.pale};stroke:${C.brown};stroke-width:1.5"/>${T(150, 132, 'ねもと：つよい', 'tx-s')}
      <rect x="208" y="66" width="18" height="60" style="fill:${C.pale};stroke:${C.brown};stroke-width:1.5;opacity:.6"/>${T(240, 54, 'さき：よわい', 'tx-s')}
      ${cap('してんに ちかいほど つよい')}`,
  };
  F['hsmb-kinds'] = {
    alt: 'さいほう、りよう、えんげい、じむ、こどもの こうさく、りょうりの はさみ',
    svg: `${yo(60, 60, 0.7, 18, 0, C.purple)}${T(60, 94, 'さいほう', 'tx-s')}${yo(160, 60, 0.6, 14, 0, C.gray)}${T(160, 94, 'かみを きる', 'tx-s')}${yo(260, 60, 0.8, 24, 0, C.green, 46)}${T(260, 94, 'えんげい', 'tx-s')}
      ${yo(60, 140, 0.6, 18, 0, C.blue)}${T(60, 174, 'じむ', 'tx-s')}${yo(160, 140, 0.55, 18, 0, C.yellow, 50)}${T(160, 174, 'こうさく', 'tx-s')}${yo(260, 140, 0.65, 18, 0, C.red)}${T(260, 174, 'りょうり', 'tx-s')}`,
  };
  F['hsmb-left'] = {
    alt: 'みぎてようと ひだりてようは、2まいの はの あわせかたが はんたい',
    svg: `${yo(80, 90, 1, 22)}${T(80, 140, 'みぎてよう', 'tx-s')}
      <g transform="translate(240 90) scale(-1 1)">${yo(0, 0, 1, 22)}</g>${T(240, 140, 'ひだりてよう', 'tx-s')}
      ${cap('はの あわせかたが はんたい')}`,
  };
  F['hsmb-safe'] = {
    alt: 'はさみや カッターは、つかったら すぐ ちいさい こどもの てが とどかない たかい ところへ しまう',
    svg: `${shelf(170, 40, 120)}${yo(230, 28, 0.6, 10)}${A('M170 140L214 56')}
      ${kid(80, 70, 0.9)}
      ${cap('つかったら すぐ たかい ところへ')}`,
  };
  F['hsmb-same'] = {
    alt: 'はさみも、みみの おくの ちいさな ほねも、ピアノの けんばんも てこ',
    svg: `${yo(56, 80, 0.7, 20)}${T(56, 130, 'はさみ', 'tx-s')}
      <path d="M130 90q10 -30 30 -20q14 6 8 24z" style="fill:#f0e6da;stroke:${C.brown};stroke-width:1.5"/>${T(152, 130, 'みみの ほね', 'tx-s')}
      <path d="M220 90L300 74" style="stroke:${PIV};stroke-width:6;stroke-linecap:round"/><path d="M252 96l8 -14 8 14z" style="fill:${C.gray}"/>${T(260, 130, 'けんばん', 'tx-s')}
      ${cap('どれも てこ')}`,
  };
  F['hsmb-look'] = {
    alt: 'あつがみを はさきと ねもとで きって、どちらが らくか よそうしてから くらべる',
    svg: `${yo(110, 100, 1.4, 22)}<rect x="196" y="66" width="10" height="60" style="fill:${C.pale};stroke:${C.brown}"/><rect x="138" y="80" width="10" height="38" style="fill:${C.pale};stroke:${C.brown}"/>
      ${say(216, 26, 96, 34, 'どっちが らく？')}
      ${cap('さきと ねもとで くらべる')}`,
  };

  // ---------- しくみ（hsmk-） ----------
  F['scissors-how'] = {
    alt: 'はさみを とじると、はと はが すれちがう ところで かみが きれる',
    svg: `${yo(90, 96, 1.4, 18)}<circle cx="180" cy="96" r="10" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(250, 56, 'すれちがう', 'tx-s')}${T(250, 72, 'ところで きれる', 'tx-s')}
      ${cap('すれちがう ところで きれる')}`,
  };
  F['hsmk-point'] = {
    alt: 'はさみを とじるにつれて、すれちがう てんが ねもとから さきへ すすむ',
    svg: `${yo(60, 60, 0.9, 30)}<circle cx="96" cy="60" r="5" style="fill:${C.red}"/>${T(150, 64, 'ひらいた とき', 'tx-s')}
      ${yo(60, 136, 0.9, 10)}<circle cx="122" cy="136" r="5" style="fill:${C.red}"/>${T(200, 140, 'とじて いくと さきへ', 'tx-s')}
      ${cap('すれちがう てんが さきへ すすむ')}`,
  };
  F['hsmk-urasuki'] = {
    alt: 'はの うらを わずかに へこませる「うらすき」と、はを すこし そらせる「そり」で、さきまで ぴったり あう',
    svg: `<path d="M30 80L290 70" style="stroke:${BLD};stroke-width:8;stroke-linecap:round"/>
      <path d="M30 96Q160 112 290 86" style="fill:none;stroke:${BLD};stroke-width:8;stroke-linecap:round"/>
      <path d="M60 100Q160 116 260 96" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>
      ${T(160, 50, 'そり と うらすき', 'tx')}${T(280, 120, 'さきまで あう', 'tx-s')}
      ${cap('すこし そって いる')}`,
  };
  F['hsmk-koshi'] = {
    alt: 'はの ねもとの「こし」は、はばが ひろく うすいほど かるく きれる',
    svg: `${yo(110, 96, 1.6, 18)}<ellipse cx="150" cy="96" rx="26" ry="16" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(150, 140, 'こし', 'tx')}
      ${T(250, 90, 'ひろく うすい', 'tx-s')}
      ${cap('ねもとの「こし」')}`,
  };
  F['hsmk-hard'] = {
    alt: 'はの かたさは きる ものより かたく、2まいは ほぼ おなじ かたさ',
    svg: `${chip(70, 90, 'うえの は', BL, 34)}${T(120, 96, '＝', 'tx-b')}${chip(170, 90, 'したの は', BL, 34)}
      ${T(226, 96, '＞', 'tx-b')}${chip(278, 90, 'かみ', '#ffffff', 30)}
      ${cap('2まいは おなじ かたさ')}`,
  };
  F['hsmk-screw'] = {
    alt: 'ねじが ゆるむと 2まいの はの あいだに すきまが でき、かみが はさまって きれない',
    svg: `<path d="M20 70L150 66M20 82L150 84" style="stroke:${BLD};stroke-width:6"/>${T(85, 110, 'ぴったり', 'tx-s')}${ok(85, 136, 12)}
      <path d="M170 64L300 58M170 90L300 96" style="stroke:${BLD};stroke-width:6"/><path d="M250 77q10 -6 20 0" style="fill:none;stroke:${C.gray};stroke-width:2"/>${T(235, 120, 'すきま', 'tx-s')}${ng(235, 146, 12)}
      ${cap('すきまが あると きれない')}`,
  };
  F['hsmk-pro'] = {
    alt: 'はさみの とぎは せんもんの ひとに たのみ、ねじは じぶんで いじらない',
    svg: `${adult(80, 34, 0.9, { shirt: C.gray })}<rect x="140" y="110" width="80" height="16" rx="3" style="fill:#7a8a8f"/>${yo(200, 96, 0.8, 10)}
      ${cap('とぎは せんもんの ひとに')}`,
  };
  F['hsmk-hand'] = {
    alt: 'にぎると ゆびで はを よこに おす。みぎてようは みぎてで にぎると はが おしつけあう',
    svg: `${yo(130, 96, 1.4, 22)}${A('M70 126l20 -14')}${A('M70 66l20 14')}${T(70, 160, 'よこに おす', 'tx-s')}${T(240, 140, 'はが おしつけあう', 'tx-s')}
      ${cap('ゆびの ちからで はが あう')}`,
  };
  F['hsmk-dan'] = {
    alt: 'わばさみには、はが いきすぎて てを いためない ように「だん」が ある',
    svg: `${wa(40, 96, 1.8, 0, 12)}<circle cx="122" cy="96" r="14" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(122, 154, 'だん', 'tx')}
      ${cap('いきすぎない ための「だん」')}`,
  };
  F['hsmk-same'] = {
    alt: 'はさみ、まえば、ザリガニの はさみ。どれも 2つで はさむ',
    svg: `${yo(60, 90, 0.8, 24)}${T(70, 140, 'はさみ', 'tx-s')}
      <rect x="140" y="64" width="40" height="22" rx="4" style="fill:#ffffff;stroke:${C.gray}"/><rect x="140" y="92" width="40" height="22" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>${T(160, 140, 'まえば', 'tx-s')}
      <path d="M240 90q20 -40 50 -20q-20 0 -30 20z" style="fill:${C.red}"/><path d="M240 92q20 30 50 14q-20 0 -30 -14z" style="fill:${C.red}"/>${T(260, 140, 'ザリガニ', 'tx-s')}
      ${cap('2つで はさむ')}`,
  };
  F['hsmk-look'] = {
    alt: 'はさみを ゆっくり とじながら、すれちがう てんが さきへ うごくのを よこから みる',
    svg: `${yo(110, 100, 1.4, 16)}${face(260, 100, 1.2)}${A('M236 100h-30')}
      ${cap('よこから ゆっくり みる')}`,
  };

  // ---------- なにでできてる・つくりかた（hsmz-） ----------
  F['scissors-making'] = {
    alt: 'わばさみは 1ぽんの てつの ぼうを たたいて、まんなかで まげて つくる',
    svg: `<rect x="20" y="60" width="130" height="12" rx="6" style="fill:${IRON}"/>${T(85, 96, '1ぽんの ぼう', 'tx-s')}
      ${A('M160 66h24')}${wa(196, 66, 1, 0, 10)}${T(250, 96, 'まげて はさみ', 'tx-s')}
      ${cap('1ぽんの ぼうから つくる')}`,
  };
  F['hsmz-material'] = {
    alt: 'やわらかい てつ（なんてつ）の ぼうの りょうはしに、かたい はがねを つける',
    svg: `<rect x="70" y="80" width="180" height="16" rx="8" style="fill:${IRON}"/><rect x="30" y="80" width="44" height="16" rx="4" style="fill:${STEEL};stroke:#5f6b70"/><rect x="246" y="80" width="44" height="16" rx="4" style="fill:${STEEL};stroke:#5f6b70"/>
      ${T(52, 120, 'はがね', 'tx-s')}${T(160, 120, 'なんてつ', 'tx-s')}${T(268, 120, 'はがね', 'tx-s')}
      ${cap('はしだけ かたい はがね')}`,
  };
  F['hsmz-forge'] = {
    alt: 'てつを あつく して、ハンマーで たたいて はの かたちに のばす',
    svg: `<rect x="80" y="120" width="160" height="30" style="fill:#5f6b70"/><rect x="110" y="106" width="100" height="14" rx="3" style="fill:${C.orange}"/>
      <rect x="170" y="30" width="16" height="60" rx="3" style="fill:${C.brown}" transform="rotate(30 178 60)"/><rect x="186" y="58" width="40" height="24" rx="4" style="fill:#4a4a4a" transform="rotate(30 206 70)"/>
      ${T(60, 60, 'トン', 'tx-b')}${T(270, 60, 'カン', 'tx-b')}
      ${cap('あつく して たたく')}`,
  };
  F['hsmz-quench'] = {
    alt: 'あつい はがねを みずで いっきに ひやして かたく する（やきいれ）。そのあと みがいて はを つける',
    svg: `${fire(60, 110)}<rect x="90" y="90" width="60" height="10" rx="3" style="fill:${C.orange}"/>${A('M156 96h24')}
      <path d="M190 90h100v50h-100z" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><rect x="216" y="104" width="50" height="10" rx="3" style="fill:${IRON}"/>
      ${T(240, 160, 'ジュッ', 'tx')}
      ${cap('いっきに ひやして かたく')}`,
  };
  F['hsmz-bend'] = {
    alt: 'まんなかを まげて U じの かたちに しあげる',
    svg: `<rect x="20" y="70" width="120" height="10" rx="5" style="fill:${IRON}"/>${A('M150 76h30')}
      ${wa(200, 76, 0.9, 0, 12)}
      ${cap('まんなかを まげて しあげる')}`,
  };
  F['hsmz-tachi'] = {
    alt: 'たちばさみは、いもの（とかした てつを かたに ながした もの）の もちてに、はがねを ようせつ する',
    svg: `<path d="M30 110h60l20 -10" style="fill:none;stroke:#4a4a4a;stroke-width:12;stroke-linecap:round"/><ellipse cx="40" cy="110" rx="20" ry="14" style="fill:none;stroke:#4a4a4a;stroke-width:8"/>${T(60, 150, 'いものの もちて', 'tx-s')}
      ${T(140, 104, '＋', 'tx-b')}<path d="M170 100L300 92L300 98L170 108Z" style="fill:${STEEL};stroke:#5f6b70"/>${T(236, 150, 'はがね', 'tx-s')}
      ${star(150, 70, 8)}
      ${cap('いものの もちてに はがねを つなぐ')}`,
  };
  F['hsmz-punch'] = {
    alt: 'たくさん つくる ときは、てつの いたを かたで うちぬく',
    svg: `<rect x="30" y="110" width="260" height="20" style="fill:${IRON}"/><path d="M80 110h60l40 -4" style="fill:none;stroke:#ffffff;stroke-width:3;stroke-dasharray:4 3"/>
      <rect x="70" y="40" width="120" height="30" rx="4" style="fill:#5f6b70"/>${A('M130 74V100')}
      ${cap('いたを うちぬく')}`,
  };
  F['hsmz-stainless'] = {
    alt: '1950ねんだいの おわりに、さびに つよい ステンレスの はさみが ひろまった',
    svg: `${yo(80, 90, 1, 20, 0, C.gray)}<path d="M100 70l6 6M120 80l6 4M110 104l6 -2" style="stroke:#9b6a4a;stroke-width:4;stroke-linecap:round"/>${T(80, 140, 'さびる', 'tx-s')}
      ${A('M150 90h20')}${yo(250, 90, 1, 20)}${T(250, 140, 'ステンレス', 'tx-s')}
      ${cap('さびに つよい はさみ')}`,
  };
  F['hsmz-ceramic'] = {
    alt: 'セラミックの はは、じしゃくに つかない（じきを おびない）',
    svg: `<path d="M60 90L210 84L210 92L60 100Z" style="fill:#f4f4f0;stroke:${C.gray};stroke-width:1.5"/><rect x="20" y="86" width="44" height="16" rx="6" style="fill:${HND}"/>${T(120, 124, 'セラミックの は', 'tx-s')}
      <g transform="translate(260 70)"><rect x="-26" y="-12" width="26" height="24" style="fill:${C.red}"/><rect x="0" y="-12" width="26" height="24" style="fill:${C.blue}"/></g>${ng(260, 118, 12)}
      ${cap('じしゃくに つかない は')}`,
  };
  F['hsmz-same'] = {
    alt: 'はさみの てつの はは じしゃくに つき、プラスチックの もちては つかない',
    svg: `${yo(120, 100, 1.5, 22)}<g transform="translate(270 70)"><rect x="-30" y="-12" width="30" height="24" style="fill:${C.red}"/><rect x="0" y="-12" width="30" height="24" style="fill:${C.blue}"/></g>
      ${ok(214, 76, 11)}${T(214, 56, 'は', 'tx-s')}${ng(56, 140, 11)}${T(56, 166, 'もちて', 'tx-s')}
      ${cap('は は つく、もちては つかない')}`,
  };
  F['hsmz-look'] = {
    alt: 'いえの はさみに マグネットを ちかづけて、は・ねじ・もちての どこに つくか よそうする',
    svg: `${yo(130, 100, 1.5, 22)}<rect x="230" y="40" width="36" height="24" rx="5" style="fill:${C.yellow}"/>${say(30, 20, 120, 34, 'どこに つく？')}
      ${cap('どこに つくか よそうする')}`,
  };

  // ---------- れきし（hsmr-） ----------
  F['scissors-history'] = {
    alt: 'ひつじの けを かる U じの はさみから、ようばさみ、ステンレスの はさみへ',
    svg: `${wa(14, 90, 0.75, 0, 10)}${T(54, 130, 'わばさみ', 'tx-s')}${A('M96 90h14')}${yo(156, 90, 0.6, 20, 0, C.gray)}${T(156, 130, 'ねじどめ', 'tx-s')}${A('M198 90h14')}${yo(254, 90, 0.6, 20)}${T(254, 130, 'ステンレス', 'tx-s')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['hsmr-greek'] = {
    alt: 'きげんぜん 1000ねんごろの ギリシャの てつの にぎりばさみは、ひつじの けを かる ために つかわれた',
    svg: `${sheep(90, 96, 1.4)}${wa(170, 80, 0.9, 10, 10)}${year(230, 150, 'ぜん1000ねん')}
      ${cap('ひつじの けを かる はさみ')}`,
  };
  F['hsmr-rome'] = {
    alt: 'こだいローマでは、まんなかに してんの ある てつの はさみが あった',
    svg: `${yo(130, 90, 1.5, 24, 0, C.gray)}<circle cx="130" cy="90" r="12" style="fill:none;stroke:${C.red};stroke-width:2"/>${year(250, 150, 'ぜん27ねん')}
      ${cap('まんなかに してん')}`,
  };
  F['hsmr-china'] = {
    alt: 'ちゅうごくでは ぜんかんの はかから U じの はさみ、とうの じだいに まんなかに してんの ある はさみ',
    svg: `${wa(20, 70, 0.8, 0, 10)}${T(70, 110, 'ぜんかん', 'tx-s')}
      ${yo(230, 70, 0.8, 20, 0, C.yellow)}${T(230, 110, 'とう', 'tx-s')}${A('M140 70h30')}
      ${cap('ねもとから まんなかの してんへ')}`,
  };
  F['hsmr-shosoin'] = {
    alt: 'ならの しょうそういんには、ながさ 22センチの きんめっきの どうの はさみが のこって いる',
    svg: `<path d="M60 150V70L160 30L260 70V150Z" style="fill:#b0835a"/><path d="M60 70H260" style="stroke:#7a5a3a;stroke-width:4"/>
      ${yo(160, 110, 1, 18, 0, C.yellow)}<path d="M84 140H236" style="stroke:#5b4636;stroke-width:1.5"/>${T(160, 166, '22センチ', 'tx-s')}
      ${cap('しょうそういんの はさみ')}`,
  };
  F['hsmr-kofun'] = {
    alt: 'ならけんの たまきやま こふんから でた U じの にぎりばさみが にほんで いちばん ふるい',
    svg: `<path d="M40 150Q160 40 280 150Z" style="fill:${C.green};opacity:.7"/>${wa(110, 120, 0.9, 0, 10)}
      ${cap('こふんから でた はさみ')}`,
  };
  F['hsmr-treasure'] = {
    alt: 'かまくらの つるがおかはちまんぐうなど、じんじゃに おたからの はさみが のこる',
    svg: `<path d="M60 60h200M80 60v90M240 60v90M50 44h220" style="stroke:${C.red};stroke-width:10;stroke-linecap:round"/>
      ${wa(110, 116, 0.9, 0, 10)}
      ${cap('じんじゃの おたから')}`,
  };
  F['hsmr-edo'] = {
    alt: 'えどじだいには はさみを つくる しょくにんが いた。1806ねんに いまの おのしで にぎりばさみづくりが はじまった',
    svg: `${adult(70, 34, 0.9, { shirt: C.brown })}${wa(140, 100, 0.9, 0, 10)}${year(250, 150, '1806ねん')}
      ${cap('はさみ しょくにんが うまれる')}`,
  };
  F['hsmr-meiji'] = {
    alt: 'めいじに ようふくが ひろまり、1874ねんに あつい ぬのを きる ラシャきりばさみが ゆにゅう された',
    svg: `<path d="M40 60l30 -16h40l30 16v90H40z" style="fill:${C.blue}"/>${T(90, 170, 'ようふく', 'tx-s')}
      ${yo(214, 90, 1, 20, 0, '#4a4a4a', 76)}${year(230, 150, '1874ねん')}
      ${cap('ようふくの ぬのを きる はさみ')}`,
  };
  F['hsmr-katana'] = {
    alt: 'はいとうれいで しごとが なくなった かたなかじが、たちばさみを つくりはじめた',
    svg: `<path d="M20 80Q100 70 140 60" style="fill:none;stroke:${BLD};stroke-width:6;stroke-linecap:round"/>${ng(80, 76, 16)}${T(80, 120, 'かたな', 'tx-s')}
      ${A('M150 80h24')}${yo(244, 80, 1, 20, 0, '#4a4a4a')}${T(244, 120, 'たちばさみ', 'tx-s')}
      ${cap('かたなかじが はさみを つくる')}`,
  };
  F['hsmr-stainless'] = {
    alt: '1950ねんだいの おわりに ステンレスの はさみ、1980ねんだいに セラミックの はさみ',
    svg: `${yo(90, 80, 1, 20)}${year(90, 140, '1950ねんだい')}
      ${yo(240, 80, 1, 20, 0, C.pink)}${year(240, 140, '1980ねんだい')}
      ${cap('さびない はさみへ')}`,
  };
  F['hsmr-table'] = {
    alt: 'はさみの ねんぴょう。ぜん1000ねん ギリシャ、ぜん27ねん ローマ、6せいき にほんへ、1806ねん おの、1874ねん めいじ、1950ねんだい ステンレス',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[30, 'ぜん1000', 'ギリシャ'], [82, 'ぜん27', 'ローマ'], [134, '6せいき', 'にほんへ'], [186, '1806', 'おの'], [238, '1874', 'めいじ'], [290, '1950〜', 'ステンレス']].map(([x, y, s], i) => `<circle cx="${x}" cy="100" r="6" style="fill:${i > 2 ? C.red : C.blue}"/>${T(x, i % 2 ? 72 : 84, y, 'tx-s')}${T(x, i % 2 ? 130 : 142, s, 'tx-s')}`).join('')}
      ${cap('はさみの ねんぴょう')}`,
  };
  F['hsmr-same'] = {
    alt: 'かたなの しごとは はさみへ、かいさつの はさみの しごとは じどうかいさつきへ うつった',
    svg: `<path d="M20 60Q60 54 90 48" style="stroke:${BLD};stroke-width:5;stroke-linecap:round"/>${A('M100 54h20')}${yo(160, 54, 0.6, 18)}
      ${yo(60, 130, 0.6, 18, 0, C.gray)}${A('M100 130h20')}<rect x="140" y="110" width="70" height="40" rx="4" style="fill:#eef1f2;stroke:${C.gray};stroke-width:2"/>${T(175, 170, 'じどうかいさつ', 'tx-s')}
      ${T(260, 58, 'かたな→はさみ', 'tx-s')}${T(260, 134, 'はさみ→きかい', 'tx-s')}
      ${cap('どうぐが かわると しごとが うつる')}`,
  };
  F['hsmr-look'] = {
    alt: 'いえの はさみを U じの わばさみと ねじどめの ようばさみに わけて、どちらが おおいか かぞえる',
    svg: `${wa(30, 70, 0.8, 0, 10)}${T(70, 110, 'わばさみ', 'tx-s')}${yo(230, 70, 0.8, 20)}${T(230, 110, 'ようばさみ', 'tx-s')}
      ${T(160, 150, 'どっちが おおい？', 'tx')}
      ${cap('わけて かぞえる')}`,
  };

  // ---------- ことば（hsmw-） ----------
  F['scissors-words'] = {
    alt: '「はさみ」は「はさむ」から',
    svg: `${T(90, 86, 'はさむ', 'tx-b')}${A('M130 80h40')}${T(220, 86, 'はさみ', 'tx-b')}
      ${cap('うごきの ことばが なまえに')}`,
  };
  F['hsmw-hasamu'] = {
    alt: 'かみを はさんで きるから「はさみ」',
    svg: `${yo(120, 96, 1.4, 20)}${paper(210, 74, 70, 44)}${T(160, 40, 'はさむ → はさみ', 'tx')}
      ${cap('はさんで きるから はさみ')}`,
  };
  F['hsmw-wamyo'] = {
    alt: 'へいあんじだいの じしょ『わみょうしょう』では「こうとう」と かいて「はさみ」と よむ',
    svg: `${book(90, 96, 'わみょうしょう', C.brown)}${T(230, 84, 'こうとう', 'tx-b')}${T(230, 112, '→ はさみ', 'tx')}
      ${cap('へいあんじだいの じしょ')}`,
  };
  F['hsmw-sansai'] = {
    alt: 'えどじだいの『わかんさんさいずえ』は、「かなはし」と「ものたち」は いまの はさみと ちがうと した',
    svg: `${book(80, 96, 'わかんさんさいずえ', C.purple)}${chip(196, 70, 'かなはし', '#e3e7e9', 32)}${chip(270, 70, 'ものたち', '#e3e7e9', 32)}${T(234, 130, 'いまの はさみ と ちがう', 'tx-s')}
      ${cap('おなじ じでも ちがう もの')}`,
  };
  F['hsmw-kanji'] = {
    alt: '「鋏」は「金」と「夾」。もとは きんぞくを つかむ かなばさみ',
    svg: `${chip(60, 80, 'かね', C.pale, 30)}${T(110, 86, '＋', 'tx-b')}${chip(160, 80, 'きょう', C.pale, 30)}
      <path d="M220 60l60 40M220 100l60 -40" style="stroke:#4a4a4a;stroke-width:6;stroke-linecap:round"/><rect x="276" y="70" width="24" height="20" style="fill:${C.orange}"/>
      ${T(250, 140, 'かなばさみ', 'tx-s')}
      ${cap('もとは きんぞくを つかむ どうぐ')}`,
  };
  F['hsmw-crab'] = {
    alt: 'カニや ザリガニの おおきな まえあしも「はさみ」と よぶ',
    svg: `<ellipse cx="160" cy="110" rx="50" ry="30" style="fill:${C.red}"/><path d="M120 92Q80 50 60 60q20 6 30 26M200 92Q240 50 260 60q-20 6 -30 26" style="fill:none;stroke:${C.red};stroke-width:10;stroke-linecap:round"/>
      <path d="M50 56l20 -16M50 56l24 -2M270 56l-20 -16M270 56l-24 -2" style="stroke:${C.red};stroke-width:7;stroke-linecap:round"/>
      <circle cx="146" cy="92" r="3" class="coal"/><circle cx="174" cy="92" r="3" class="coal"/>
      ${cap('カニの まえあしも はさみ')}`,
  };
  F['hsmw-latin'] = {
    alt: 'えいごの シザーズは、フランスごの シゾワール、ラテンごの「きる どうぐ」、さかのぼると「きる」から',
    svg: `${flow(['きる', 'きるどうぐ', 'シゾワール', 'シザーズ'], 90, 40, 80, 30, [C.pale, C.pale, '#e3e7e9', C.orange])}
      ${T(80, 144, 'ラテンご', 'tx-s')}${T(200, 144, 'フランスご', 'tx-s')}${T(280, 144, 'えいご', 'tx-s')}
      ${cap('「きる」から シザーズへ')}`,
  };
  F['hsmw-spell'] = {
    alt: 'あたまの つづりは 16せいきから、ラテンごの「したてや」に ひきずられた',
    svg: `${adult(80, 30, 0.9, { shirt: C.purple })}${yo(140, 120, 0.6, 18)}${T(230, 80, 'したてや', 'tx-b')}${T(230, 110, '16せいき から', 'tx-s')}
      ${cap('したてやの ことばに にた')}`,
  };
  F['hsmw-pair'] = {
    alt: 'えいごでは はさみ 1つでも「ペア（くみ）」と いう。1400ねんごろから',
    svg: `${yo(110, 96, 1.4, 24)}<path d="M150 70l60 -8M150 122l60 8" style="stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(260, 96, 'ペア', 'tx-b')}
      ${cap('1つでも「ペア」')}`,
  };
  F['hsmw-same'] = {
    alt: 'はさむ → はさみ、いざる → いざりがに → ザリガニ。うごきの ことばが なまえに',
    svg: `${T(70, 70, 'はさむ', 'tx')}${A('M108 66h30')}${T(180, 70, 'はさみ', 'tx')}
      ${T(70, 130, 'いざる', 'tx')}${A('M108 126h30')}${T(204, 130, 'ザリガニ', 'tx')}
      ${cap('うごきの ことばが なまえに')}`,
  };
  F['hsmw-look'] = {
    alt: 'いえの どうぐの なまえが、うごきの ことばから きて いるか よそうして じしょで たしかめる',
    svg: `${yo(70, 90, 0.9, 20)}${T(70, 140, 'はさむ', 'tx-s')}<rect x="132" y="70" width="44" height="40" rx="6" style="fill:${C.waterL};stroke:${C.blue}"/>${T(154, 140, '？', 'tx')}
      ${book(250, 92, 'じしょ', C.green)}
      ${cap('うごきから きた なまえ？')}`,
  };

  // ---------- あんぜん（hsms-） ----------
  F['scissors-safety'] = {
    alt: 'はさみは つかったら おとなに かえし、おとなは たかい ところに しまう',
    svg: `${kid(70, 70, 0.9)}${yo(130, 120, 0.6, 10)}${A('M150 110h40')}${adult(240, 34, 0.9)}
      ${cap('つかったら おとなに かえす')}`,
  };
  F['hsms-store'] = {
    alt: 'おとなや うえの こが つかう はさみや カッターは、つかったら すぐ ちいさい こどもの てが とどかない ところへ',
    svg: `${shelf(180, 44, 120)}${yo(226, 32, 0.6, 10)}<rect x="262" y="24" width="30" height="10" rx="3" style="fill:${C.yellow}"/>
      ${kid(80, 90, 0.7)}${A('M150 120L200 60')}
      ${cap('ての とどかない ところへ')}`,
  };
  F['hsms-razor'] = {
    alt: 'おふろばや せんめんじょの かみそりも、つかったら すぐ しまう',
    svg: `<rect x="40" y="60" width="140" height="80" rx="20" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/>
      <rect x="210" y="70" width="60" height="10" rx="3" style="fill:${C.blue}"/><rect x="214" y="58" width="40" height="12" style="fill:${BL};stroke:${BLD}"/>${shelf(200, 40, 100)}${A('M240 92V54')}
      ${cap('かみそりも すぐ しまう')}`,
  };
  F['hsms-kitchen'] = {
    alt: 'ほうちょうは まないたに おきっぱなしに しない。ひきだしに ロック、だいどころに さく',
    svg: `${board(30, 70)}${knife(76, 62, 0.9)}${ng(90, 40, 14)}
      <rect x="170" y="80" width="60" height="50" style="fill:#e7d0a8;stroke:${C.brown}"/><rect x="194" y="96" width="12" height="16" rx="3" style="fill:${C.green}"/>${T(200, 150, 'ロック', 'tx-s')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${250 + i * 12} 70v70" style="stroke:${C.gray};stroke-width:3"/>`).join('')}<path d="M246 70h56M246 140h56" style="stroke:${C.gray};stroke-width:3"/>${T(276, 160, 'さく', 'tx-s')}
      ${cap('ほうちょうは すぐ かたづける')}`,
  };
  F['hsms-wash'] = {
    alt: 'きりきずは まず みずで あらって、ふかさと おおきさを みる',
    svg: `<path d="M120 30h40v20h-20v14" style="fill:none;stroke:${C.gray};stroke-width:8"/>${[0, 1, 2].map(i => `<path d="M140 ${70 + i * 14}v8" style="stroke:${C.blue};stroke-width:3"/>`).join('')}
      ${hand(150, 130, 1.2)}<path d="M146 124l10 -4" style="stroke:${C.red};stroke-width:3"/>
      ${cap('まず みずで あらう')}`,
  };
  F['hsms-press'] = {
    alt: 'ガーゼを あてて、うえから おさえて ちを とめる',
    svg: `${hand(140, 120, 1.3)}<rect x="124" y="92" width="34" height="26" rx="3" style="fill:#ffffff;stroke:${C.gray}"/>${hand(150, 70, 1)}${A('M150 40V64')}
      ${T(240, 100, 'ぎゅっ', 'tx-b')}
      ${cap('ガーゼで おさえる')}`,
  };
  F['hsms-hospital'] = {
    alt: 'ちが たくさん でて とまらない ときは、おさえた まま びょういんへ',
    svg: `<rect x="180" y="50" width="110" height="100" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M226 74h18v14h14v18h-14v14h-18v-14h-14v-18h14z" style="fill:${C.red}"/>
      ${adult(70, 34, 0.9)}${A('M110 100h60')}
      ${cap('とまらない ときは びょういんへ')}`,
  };
  F['hsms-dan'] = {
    alt: 'わばさみの ねもとの「だん」が、はが いきすぎて てを いためるのを ふせぐ',
    svg: `${wa(40, 96, 1.8, 0, 12)}<circle cx="122" cy="96" r="14" style="fill:none;stroke:${C.green};stroke-width:2.5"/>${T(122, 154, 'だん', 'tx')}${ok(250, 96, 16)}
      ${cap('てを まもる「だん」')}`,
  };
  F['hsms-kids'] = {
    alt: 'こどもの こうさくようの はさみも ある',
    svg: `${yo(110, 96, 1.2, 22, 0, C.yellow, 50)}${kid(240, 60, 0.85)}
      ${cap('こどもの こうさくよう')}`,
  };
  F['hsms-same'] = {
    alt: 'はさみも、つよい じしゃくも、ボタンでんちも、つかったら ての とどかない ところへ',
    svg: `${shelf(40, 60, 240)}${yo(90, 48, 0.6, 10)}<circle cx="170" cy="50" r="7" style="fill:#a9b3b8"/><circle cx="186" cy="50" r="7" style="fill:#a9b3b8"/><circle cx="250" cy="48" r="10" style="fill:#c9cfd2;stroke:${C.gray}"/>
      ${T(90, 90, 'はさみ', 'tx-s')}${T(178, 90, 'じしゃく', 'tx-s')}${T(250, 90, 'でんち', 'tx-s')}
      ${cap('どれも ての とどかない ところへ')}`,
  };
  F['hsms-look'] = {
    alt: 'ちいさい こどもの めの たかさまで しゃがんで、はさみや かみそりが でて いないか みる',
    svg: `${face(80, 120, 1.3)}${A('M110 110L200 70')}<rect x="200" y="80" width="100" height="70" style="fill:#e7d0a8;stroke:${C.brown}"/>${yo(250, 70, 0.5, 10)}
      ${T(250, 170, 'でて いない？', 'tx-s')}
      ${cap('しゃがんで みる')}`,
  };
})();
