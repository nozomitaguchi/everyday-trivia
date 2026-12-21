// ピアノの絵（pia-b- きほん、pia-a- アクション、pia-m- なにでできてる、pia-k- けんばん、pia-h- れきし、pia-w- ことば）。部品は figures-kit2.js。
// 色の約束：げん＝はいいろ（ひくい おとの まきせん＝どういろ #c98a4a）、フレーム＝きんいろ #d4b45a、きょうばん・き＝うす ちゃいろ #e8cf9e、
// ハンマーの フェルト＝しろ、ダンパー＝こい はいいろ、ピアノの そと＝くろ #2f2f35、おと＝みずいろの なみ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const BODY = '#2f2f35', GOLD = '#d4b45a', WOOD = '#e8cf9e', WOODD = '#c9a86a', FELT = '#ffffff', DAMP = '#6b6b72', COPPER = '#c98a4a', WIRE = '#8a9499';
  // けんばん（しろ n こ、くろは 2と3の くみ）。x,y は ひだりうえ
  const keyboard = (x, y, w, n = 14, h = 50, o = {}) => {
    const kw = w / n, blackPat = [1, 1, 0, 1, 1, 1, 0];
    let s = '';
    for (let i = 0; i < n; i++) s += `<rect x="${x + i * kw}" y="${y}" width="${kw}" height="${h}" style="fill:${o.rev ? BODY : '#ffffff'};stroke:${C.gray};stroke-width:1"/>`;
    for (let i = 0; i < n - 1; i++) if (blackPat[(i + (o.start || 0)) % 7]) s += `<rect x="${x + (i + 1) * kw - kw * 0.3}" y="${y}" width="${kw * 0.6}" height="${h * 0.62}" style="fill:${o.rev ? '#ffffff' : BODY};stroke:${C.gray};stroke-width:0.8"/>`;
    return s;
  };
  const wave = (x, y, n = 3, col = C.water) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 12} ${y - 12 - i * 4}q8 ${12 + i * 4} 0 ${24 + i * 8}" style="fill:none;stroke:${col};stroke-width:2.5"/>`).join('');
  const hammer = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0V-40" style="stroke:${WOODD};stroke-width:4"/><rect x="-11" y="-58" width="22" height="20" rx="9" style="fill:${FELT};stroke:${C.gray};stroke-width:1.5"/><rect x="-5" y="-48" width="10" height="10" style="fill:${WOOD}"/></g>`;
  const damper = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-26" style="stroke:${WIRE};stroke-width:2"/><rect x="-10" y="0" width="20" height="12" rx="3" style="fill:${DAMP}"/></g>`;
  const strH = (x0, x1, y, col = WIRE, w = 2.5) => `<path d="M${x0} ${y}H${x1}" style="stroke:${col};stroke-width:${w}"/>`;
  // グランドピアノ（うえから みた かたち）
  const grandTop = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0H60V20Q60 70 110 90Q150 106 150 140V150H0Z" style="fill:${o.fill || BODY}"/>${o.inside ? `<path d="M6 10H54V22Q56 70 104 92Q142 108 144 140H6Z" style="fill:${GOLD}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${12 + i * 14} 146V${18 + i * i * 1.6}" style="stroke:${i < 3 ? COPPER : WIRE};stroke-width:1.5"/>`).join('')}` : ''}</g>`;
  const grandSide = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0H140L150 -8V18H0Z" style="fill:${BODY}"/><rect x="0" y="-10" width="30" height="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/><path d="M14 18V70M130 18V70" style="stroke:${BODY};stroke-width:6"/><path d="M40 -6L150 -40" style="stroke:${BODY};stroke-width:3"/></g>`;
  const upright = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="90" height="100" rx="4" style="fill:${BODY}"/><rect x="-6" y="56" width="102" height="10" style="fill:#3f3f46"/><rect x="2" y="60" width="86" height="6" style="fill:#ffffff"/><path d="M10 100V120M80 100V120" style="stroke:${BODY};stroke-width:6"/></g>`;
  const yearTag = (x, y, s, fill = C.pale) => `<rect x="${x - 36}" y="${y - 15}" width="72" height="26" rx="13" style="fill:${fill}"/>${T(x, y + 4, s, 'tx-s')}`;
  const book = (x, y, w = 70, h = 90, fill = '#e8dcc0') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:${fill};stroke:${C.brown};stroke-width:2"/>`;
  const ear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -24Q16 -30 16 -4Q16 10 4 14Q-2 18 -2 26Q-4 32 -12 30" style="fill:${C.skin};stroke:${C.skinD};stroke-width:3"/><path d="M-2 -12Q8 -12 6 0" style="fill:none;stroke:${C.skinD};stroke-width:2"/></g>`;
  // きょうばんの うえで ふるえる げん（よこから）
  const sideStrike = (o = {}) => `<rect x="40" y="96" width="240" height="14" rx="3" style="fill:${WOOD};stroke:${WOODD};stroke-width:1.5"/><rect x="196" y="84" width="14" height="12" style="fill:${WOODD}"/>
      ${o.vib ? `<path d="M50 80Q130 ${o.vib === 2 ? 70 : 74} 203 82M50 80Q130 ${o.vib === 2 ? 90 : 86} 203 82" style="fill:none;stroke:${WIRE};stroke-width:2"/>` : strH(50, 203, 82)}`;

  // ---------- きほん（pia-b-） ----------
  F['piano-basics'] = {
    alt: 'グランドピアノを うえから のぞくと、きんいろの てつの わくと たくさんの げんが みえる',
    svg: `${grandTop(70, 20, 1.05, { inside: true })}${keyboard(70, 178 - 12, 158, 16, 12)}
      ${T(260, 60, 'てつの わく', 'tx-s')}${T(260, 120, 'げん', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['pia-b-strike'] = {
    alt: 'けんばんを おすと、おくの ハンマーが したから げんを うつ',
    svg: `${strH(40, 290, 50, WIRE, 3)}<rect x="20" y="130" width="120" height="16" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M60 146L80 160L100 146" style="fill:${C.gray}"/>
      ${A('M40 110V126')}${T(40, 100, 'おす', 'tx-s')}${A('M136 130L190 96')}${hammer(200, 110, 1)}${wave(222, 46)}
      ${T(250, 120, 'ハンマー', 'tx-s')}${T(120, 40, 'げん', 'tx-s')}
      ${cap('ハンマーが したから げんを うつ')}`,
  };
  F['pia-b-strings'] = {
    alt: 'けんばんは 88、げんは 230ぼん ぐらい。たかい おとと まんなかの おとは 1つの けんばんに 3ぼん、ひくい おとは 2ほん、1ぽん',
    svg: `${[[60, 1, 'いちばん ひくい'], [140, 2, 'ひくい'], [230, 3, 'まんなか・たかい']].map(([x, n, l]) => `${Array.from({ length: n }, (_, i) => `<path d="M${x - (n - 1) * 6 + i * 12} 30V120" style="stroke:${x < 100 ? COPPER : WIRE};stroke-width:${x < 100 ? 5 : 2.5}"/>`).join('')}<rect x="${x - 20}" y="130" width="40" height="22" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${T(x, 172, l, 'tx-s')}`).join('')}
      ${T(140, 20, '1ぽん → 2ほん → 3ぼん', 'tx-s')}`,
  };
  F['pia-b-length'] = {
    alt: 'げんは ひくい おとほど ながく ふとく、たかい おとほど みじかく ほそい。ひくい おとの げんには どうの せんが まいて ある',
    svg: `${Array.from({ length: 10 }, (_, i) => `<path d="M${40 + i * 26} 160V${30 + i * 12}" style="stroke:${i < 3 ? COPPER : WIRE};stroke-width:${5 - i * 0.35}"/>`).join('')}
      ${T(66, 22, 'ひくい・ながい', 'tx-s')}${T(262, 92, 'たかい', 'tx-s')}${T(262, 110, 'みじかい', 'tx-s')}
      ${cap('ながく ふとい ほど ひくい おと')}`,
  };
  F['pia-b-tension'] = {
    alt: 'げん 1ぽんは へいきん 90キロの ちからで ひっぱられ、ぜんぶで 16〜20トン ちかい',
    svg: `${strH(60, 260, 80, WIRE, 3)}<rect x="40" y="66" width="20" height="28" style="fill:${GOLD}"/><rect x="260" y="66" width="20" height="28" style="fill:${GOLD}"/>${A('M90 80H60')}${A('M230 80H260')}
      ${T(160, 66, '1ぽん やく 90キロ', 'tx-s')}${T(160, 140, 'ぜんぶで 16〜20トン ちかく', 'tx')}
      ${cap('とても つよく ひっぱって いる')}`,
  };
  F['pia-b-frame'] = {
    alt: 'つよい ちからを うけとめる てつの フレーム。おもさは 100〜150キロ',
    svg: `<g transform="translate(60 20)"><path d="M0 0H60V20Q60 70 110 90Q150 106 150 140V150H0Z" style="fill:${GOLD}"/>${[0, 1, 2, 3].map(i => `<circle cx="${30 + i * 26}" cy="${40 + i * 22}" r="9" style="fill:#fff8e0"/>`).join('')}</g>
      ${T(270, 90, '100〜150', 'tx-s')}${T(270, 108, 'キロ', 'tx-s')}
      ${cap('てつの わくが ささえる')}`,
  };
  F['pia-b-soundboard'] = {
    alt: 'げんの ふるえが こまから きょうばんへ つたわり、おおきな いたが くうきを ふるわせて おおきな おとに なる',
    svg: `${sideStrike({ vib: 1 })}${A('M203 90V100')}${[0, 1, 2].map(i => `<path d="M${80 + i * 70} 118q10 14 0 28" style="fill:none;stroke:${C.water};stroke-width:2.5"/>`).join('')}
      ${T(120, 66, 'げん', 'tx-s')}${T(246, 76, 'こま', 'tx-s')}${T(160, 164, 'きょうばんが くうきを ゆらす', 'tx-s')}
      ${cap('きの いたで おおきな おとに')}`,
  };
  F['pia-b-cup'] = {
    alt: 'いとでんわは いとの ふるえで コップの そこが ふるえる。ピアノは げんの ふるえで きょうばんが ふるえる',
    svg: `<path d="M30 60L44 130H76L90 60Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M60 130V150" style="stroke:${C.gray};stroke-width:1.5"/>${strH(60, 150, 150, C.brown, 2)}${wave(30, 40, 2)}${T(70, 176, 'いとでんわ', 'tx-s')}
      <rect x="180" y="120" width="120" height="12" style="fill:${WOOD};stroke:${WOODD};stroke-width:1.5"/><rect x="236" y="110" width="10" height="10" style="fill:${WOODD}"/>${strH(180, 300, 108)}${wave(206, 150, 2)}${T(260, 176, 'ピアノ', 'tx-s')}
      ${T(70, 44, 'そこ', 'tx-s')}${T(240, 92, 'きょうばん', 'tx-s')}`,
  };
  F['pia-b-types'] = {
    alt: 'アップライトは げんを たてに はり、グランドは よこに はる',
    svg: `${upright(40, 30, 1)}<path d="M60 36V84M70 36V84M80 36V84M90 36V84" style="stroke:${WIRE};stroke-width:1.5"/>${T(85, 176, 'アップライト', 'tx-s')}
      ${grandSide(170, 90, 0.95)}${strH(176, 300, 84, WIRE, 2)}${T(240, 176, 'グランド', 'tx-s')}
      ${T(85, 20, 'たて', 'tx-s')}${T(240, 60, 'よこ', 'tx-s')}`,
  };
  F['pia-b-look'] = {
    alt: 'ふたを あけて もらい、うえから のぞいて、みぎへ いくほど げんが みじかく なるかを みる',
    svg: `${grandTop(40, 30, 0.9, { inside: true })}${face(250, 70, 1.2)}<path d="M228 92Q200 110 190 120" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>
      ${T(250, 120, 'みじかく', 'tx-s')}${T(250, 138, 'なる？', 'tx-s')}
      ${cap('うえから のぞいて みよう')}`,
  };

  // ---------- アクション（pia-a-） ----------
  const lever = (pressed) => `<path d="M30 ${pressed ? 132 : 120}L180 ${pressed ? 106 : 120}" style="stroke:#ffffff;stroke-width:14;stroke-linecap:round"/><path d="M30 ${pressed ? 132 : 120}L180 ${pressed ? 106 : 120}" style="stroke:${C.gray};stroke-width:1;fill:none"/><path d="M100 128l-8 14h16z" style="fill:${C.gray}"/>`;
  F['pia-a-lever'] = {
    alt: 'けんばんは おくまで つづく ながい てこ。てまえを おすと おくが あがり、ぶひんを つたって ハンマーを はねあげる',
    svg: `${lever(true)}${A('M30 96V114')}${T(30, 86, 'おす', 'tx-s')}<rect x="168" y="86" width="20" height="20" rx="3" style="fill:${WOOD}"/>${hammer(214, 92, 0.9, 30)}${strH(150, 300, 26)}
      ${T(100, 168, 'ささえ', 'tx-s')}${T(270, 90, 'ぶひん', 'tx-s')}${A('M180 86L200 70')}
      ${cap('ながい てこで ハンマーへ')}`,
  };
  F['pia-a-escape'] = {
    alt: 'ハンマーは げんを うつと すぐに はなれて もどる。くっついた ままだと ふるえを とめて しまう',
    svg: `${strH(30, 150, 40, WIRE, 3)}${hammer(90, 110, 1)}${A('M120 100V60')}${wave(150, 40, 2)}${T(90, 130, 'うつ', 'tx-s')}
      ${strH(180, 300, 40, WIRE, 3)}${hammer(240, 130, 1)}${A('M270 70V110')}${T(240, 150, 'すぐ はなれる', 'tx-s')}
      ${cap('うったら すぐ はなれる')}`,
  };
  F['pia-a-damper'] = {
    alt: 'フェルトの ダンパーが げんの うえに のって いる。けんばんを おすと はなれ、ゆびを はなすと もどって ふるえを とめる',
    svg: `${strH(30, 150, 80, WIRE, 3)}${damper(90, 54)}${A('M90 30V44')}${wave(150, 80, 2)}${T(90, 120, 'おす と はなれる', 'tx-s')}
      ${strH(180, 300, 80, WIRE, 3)}${damper(240, 68)}${A('M240 40V60')}${T(240, 120, 'はなすと のる', 'tx-s')}${T(240, 140, 'おとが とまる', 'tx-s')}
      ${cap('ダンパーが おとを とめる')}`,
  };
  F['pia-a-pinch'] = {
    alt: 'いとでんわの いとを ゆびで つまむと ふるえが とまる。ピアノの ダンパーも げんを おさえて とめる',
    svg: `<path d="M20 60L32 110H58L70 60Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${strH(70, 150, 84, C.brown, 2)}<circle cx="110" cy="84" r="10" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>${T(90, 140, 'つまむ', 'tx-s')}
      ${strH(190, 300, 84, WIRE, 3)}${damper(245, 72)}${T(245, 140, 'ダンパー', 'tx-s')}
      ${cap('おさえると ふるえが とまる')}`,
  };
  const pedals = (on) => [0, 1, 2].map(i => `<rect x="${110 + i * 40}" y="${on === i ? 150 : 140}" width="24" height="12" rx="4" style="fill:${on === i ? C.yellow : GOLD}"/>`).join('');
  F['pia-a-right'] = {
    alt: 'みぎの ペダルを ふむと ダンパーが ぜんぶ あがり、ゆびを はなしても おとが のこる',
    svg: `${[0, 1, 2, 3, 4].map(i => `${strH(40 + i * 50, 80 + i * 50, 80, WIRE, 3)}${damper(60 + i * 50, 50)}`).join('')}${A('M160 110V64')}${pedals(2)}
      ${T(260, 150, 'みぎ', 'tx-s')}
      ${cap('ダンパーが ぜんぶ あがる')}`,
  };
  F['pia-a-left'] = {
    alt: 'ひだりの ペダルは、グランドでは アクションを よこに ずらして うつ げんを へらし、おとを ちいさく やわらかく する',
    svg: `${[0, 1, 2].map(i => `<path d="M${120 + i * 14} 30V110" style="stroke:${WIRE};stroke-width:2.5"/>`).join('')}${hammer(134, 150, 0.8)}${A('M160 160H196')}
      ${[0, 1, 2].map(i => `<path d="M${220 + i * 14} 30V110" style="stroke:${WIRE};stroke-width:2.5"/>`).join('')}${hammer(240, 150, 0.8)}
      ${pedals(0)}${T(60, 150, 'ひだり', 'tx-s')}
      ${cap('ずらして ちいさい おと')}`,
  };
  F['pia-a-middle'] = {
    alt: 'まんなかの ペダルは、グランドでは ふんだ ときに おさえて いた おとだけ のこす',
    svg: `${[0, 1, 2, 3, 4].map(i => `${strH(40 + i * 50, 80 + i * 50, 80, WIRE, 3)}${damper(60 + i * 50, i === 2 ? 40 : 68)}`).join('')}${wave(180, 80, 2)}${pedals(1)}
      ${T(160, 124, 'おさえて いた おと だけ', 'tx-s')}
      ${cap('えらんだ おとだけ のこす')}`,
  };
  F['pia-a-repeat'] = {
    alt: '1821ねん、エラールの ダブルエスケープメント。ハンマーが とちゅうまで もどれば また うてる。1びょうに さいこう 15かい ほど',
    svg: `${strH(30, 290, 34, WIRE, 3)}${hammer(80, 120, 1)}${T(80, 140, 'むかし：したまで', 'tx-s')}<path d="M110 50V120" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:4 4"/>
      ${hammer(230, 96, 1)}${T(230, 140, 'とちゅうから また', 'tx-s')}<path d="M262 50V90" style="stroke:${C.green};stroke-width:2;stroke-dasharray:4 4"/>${yearTag(230, 170, '1821')}
      ${T(80, 170, '1びょう 15かい', 'tx-s')}`,
  };
  F['pia-a-grand-upright'] = {
    alt: 'グランドは 1びょうに やく 14かい、アップライトは やく 7かい うてる。グランドの ハンマーは おもさで もどり、アップライトは ばねで もどす',
    svg: `${grandSide(30, 90, 0.8)}${T(90, 136, 'グランド', 'tx-s')}${T(90, 156, '1びょう 14かい', 'tx-s')}${T(90, 40, 'おもさで もどる', 'tx-s')}
      ${upright(210, 40, 0.75)}${T(244, 146, 'アップライト', 'tx-s')}${T(244, 166, '1びょう 7かい', 'tx-s')}${T(244, 26, 'ばねで もどす', 'tx-s')}`,
  };
  F['pia-a-look'] = {
    alt: 'えいぞうで、てが はなれる しゅんかんと、みぎあしが あがる しゅんかんの おとを くらべる',
    svg: `${keyboard(20, 40, 130, 10, 40)}<path d="M70 30q10 -20 30 -6" style="fill:none;stroke:${C.skinD};stroke-width:8;stroke-linecap:round"/>${A('M90 30V12')}${T(85, 110, 'てが はなれる', 'tx-s')}
      ${pedals(2).replace(/x="(\d+)"/g, (m, v) => `x="${+v + 60}"`).replace(/y="(\d+)"/g, (m, v) => `y="${+v - 40}"`)}<path d="M246 96q-4 -24 10 -40" style="fill:none;stroke:${C.pants};stroke-width:10;stroke-linecap:round"/>${T(240, 140, 'あしが あがる', 'tx-s')}
      ${T(160, 168, 'どっちで きえる？', 'tx')}`,
  };

  // ---------- なにでできてる（pia-m-） ----------
  F['piano-materials'] = {
    alt: 'ピアノは てつ（フレーム）、はがね（げん）、き（きょうばん）、ひつじの け（ハンマー）で できて いる',
    svg: `${chip(50, 70, 'てつ', GOLD, 34)}${chip(130, 70, 'はがね', '#c7ced1', 34)}${chip(210, 70, 'き', WOOD, 34)}${chip(280, 70, 'けいと', '#ffffff', 30)}
      ${T(50, 128, 'フレーム', 'tx-s')}${T(130, 128, 'げん', 'tx-s')}${T(210, 128, 'きょうばん', 'tx-s')}${T(280, 128, 'ハンマー', 'tx-s')}
      ${cap('てつ と き と ひつじの け')}`,
  };
  F['pia-m-string'] = {
    alt: 'げんは はがね。ひくい おとの げんは まわりに どうの せんを まいた まきせん',
    svg: `${strH(30, 290, 60, WIRE, 3)}${T(160, 44, 'たかい・まんなか：はだかの せん', 'tx-s')}
      ${strH(30, 290, 120, WIRE, 4)}${Array.from({ length: 52 }, (_, i) => `<path d="M${32 + i * 5} 112l4 16" style="stroke:${COPPER};stroke-width:3"/>`).join('')}${T(160, 154, 'ひくい：どうを まいた まきせん', 'tx-s')}
      ${cap('ひくい おとは どうを まく')}`,
  };
  F['pia-m-spruce'] = {
    alt: 'きょうばんの きは スプルースなど エゾマツの なかま',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${60 + i * 50} ${150 - (i % 2) * 10})"><rect x="-4" y="0" width="8" height="20" style="fill:${C.brown}"/><path d="M0 -90L-26 0H26Z" style="fill:${C.green}"/></g>`).join('')}${A('M200 110H226')}
      <rect x="236" y="70" width="70" height="80" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${244 + i * 13} 72V148" style="stroke:${WOODD};stroke-width:1"/>`).join('')}${T(270, 168, 'きょうばん', 'tx-s')}
      ${cap('エゾマツの なかまの き')}`,
  };
  F['pia-m-filter'] = {
    alt: 'きの きょうばんは ひくい おとを おおきく し、みみざわりな たかい おとを すいとる',
    svg: `<rect x="110" y="70" width="100" height="50" rx="6" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/>${T(160, 100, 'きょうばん', 'tx-s')}
      ${A('M40 80H104')}${T(60, 70, 'ひくい おと', 'tx-s')}<path d="M40 110q6 -10 12 0t12 0t12 0t12 0" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(60, 136, 'ざわざわ', 'tx-s')}
      ${A('M216 80H290')}${wave(250, 80, 2)}${T(260, 120, 'ひくい おと', 'tx-s')}${T(260, 138, 'おおきく', 'tx-s')}${ng(160, 150, 10)}${T(200, 154, 'たかい', 'tx-s')}
      ${cap('ひびかせ、ひびかせない いた')}`,
  };
  F['pia-m-ribs'] = {
    alt: 'きょうばんの うらには「きょうぼう」と いう ほそい きを もくめと ちょっかくに はる',
    svg: `<rect x="40" y="40" width="240" height="120" rx="8" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${50 + i * 20} 44V156" style="stroke:${WOODD};stroke-width:1"/>`).join('')}
      ${[0, 1, 2, 3].map(i => `<rect x="44" y="${56 + i * 26}" width="232" height="8" rx="3" style="fill:#a77b55"/>`).join('')}
      ${T(160, 30, 'もくめと ちょっかくに きょうぼう', 'tx-s')}
      ${cap('うらに ほそい きを はる')}`,
  };
  F['pia-m-cast'] = {
    alt: 'とかした てつを すなの かたに ながしこみ、ひやして かためる。おもさ 100〜150キロ',
    svg: `<path d="M30 40h50l-10 30h-30z" style="fill:#5b6a72"/><path d="M70 70q10 20 6 40" style="fill:none;stroke:${C.orange};stroke-width:6"/>${T(55, 30, 'とかした てつ', 'tx-s')}
      <rect x="40" y="110" width="250" height="50" rx="4" style="fill:${C.pale}"/><path d="M70 120H260V150H70Z" style="fill:${GOLD}"/>${T(165, 140, 'すなの かた', 'tx-s')}
      ${T(230, 80, '100〜150キロ', 'tx-s')}
      ${cap('すなの かたで いものに')}`,
  };
  F['pia-m-engine'] = {
    alt: 'フレームには かたさと ほどよい やわらかさが いる。オートバイの エンジンの いものと おなじ くみあわせに なった',
    svg: `<g transform="translate(50 30) scale(0.6)"><path d="M0 0H60V20Q60 70 110 90Q150 106 150 140V150H0Z" style="fill:${GOLD}"/></g>${T(90, 140, 'フレーム', 'tx-s')}${T(160, 90, '＝', 'tx-b')}
      <g transform="translate(240 80)"><rect x="-30" y="-30" width="60" height="60" rx="6" style="fill:#9aa5a9"/>${[0, 1, 2, 3].map(i => `<rect x="-36" y="${-26 + i * 14}" width="72" height="6" style="fill:#7f8a8e"/>`).join('')}</g>${T(240, 140, 'エンジン', 'tx-s')}
      ${cap('そとは かたく、なかは すこし やわらかく')}`,
  };
  F['pia-m-hammer'] = {
    alt: 'ハンマーの あたまは ひつじの け 100％の フェルトを きって、きの しんを つつんで つくる。たかい おとほど ちいさい',
    svg: `<rect x="30" y="50" width="90" height="70" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M30 120L120 50" style="stroke:${C.gray};stroke-width:1;stroke-dasharray:4 3"/>${T(75, 140, 'ひつじの け', 'tx-s')}${A('M130 86H156')}
      ${[1.3, 1.1, 0.9, 0.7].map((s, i) => hammer(184 + i * 32, 150, s)).join('')}${T(240, 172, 'たかい おとほど ちいさい', 'tx-s')}
      ${cap('フェルトで きの しんを つつむ')}`,
  };
  F['pia-m-keys'] = {
    alt: 'けんばんも エゾマツや スプルースの き。しろい ひょうめんには じんこうぞうげや アクリルを はる',
    svg: `<rect x="40" y="70" width="240" height="40" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/><rect x="40" y="62" width="70" height="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/>${T(76, 52, 'しろい おもて', 'tx-s')}${T(190, 96, 'き', 'tx-s')}
      ${T(160, 140, '100ぶんの 5ミリの こまかさ', 'tx-s')}
      ${cap('けんばんも き で できて いる')}`,
  };
  F['pia-m-rim'] = {
    alt: 'グランドの まがった そとがわは、マホガニーなど 6〜10まいの いたを はりあわせ、かたに いれて まげる',
    svg: `<path d="M40 150V60Q40 30 90 40Q150 50 200 110Q230 150 280 150" style="fill:none;stroke:${BODY};stroke-width:14"/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 4} 150V60Q${40 + i * 4} ${30 + i * 4} 90 ${40 + i * 4}Q150 ${50 + i * 4} 200 ${110 + i * 4}Q230 ${150} 280 ${150 + i}" style="fill:none;stroke:${i % 2 ? WOODD : WOOD};stroke-width:2"/>`).join('')}
      ${T(236, 34, '6〜10まいを はりあわせ', 'tx-s')}
      ${cap('いたを まげて そとがわに')}`,
  };
  F['pia-m-look'] = {
    alt: 'ふたを あけて もらい、きんいろの フレーム、きの きょうばん、しろい ハンマーを みわける',
    svg: `${grandTop(30, 24, 0.95, { inside: true })}${chip(250, 40, 'てつ', GOLD, 22)}${chip(250, 96, 'き', WOOD, 22)}${chip(250, 152, 'け', '#ffffff', 22)}
      ${cap('3つの ざいりょうを みつけよう')}`,
  };

  // ---------- けんばん（pia-k-） ----------
  F['piano-keys'] = {
    alt: 'しろと くろの けんばん。くろは 2つと 3つの くみに なって いる',
    svg: `${keyboard(20, 50, 280, 14, 100)}
      ${cap('しろと くろの けんばん')}`,
  };
  F['pia-k-grow'] = {
    alt: 'けんばんの かずは 54 から 61、82、そして 88 へ ふえた',
    svg: `${bar(90, 36, 108, 20, C.gray, '1720ねん', '54')}${bar(90, 68, 122, 20, C.gray, '61けん', '61')}${bar(90, 100, 164, 20, C.gray, '1800ねん〜', '82')}${bar(90, 132, 176, 20, C.green, 'いま', '88')}
      ${cap('すこしずつ ふえた')}`,
  };
  F['pia-k-range'] = {
    alt: 'いちばん ひくい ラは 1びょうに 27.5かい、いちばん たかい ドは 4186かい ふるえる',
    svg: `${keyboard(20, 60, 280, 20, 60)}${A('M30 140V126')}${A('M290 140V126')}${T(50, 160, 'ひくい ラ 27.5', 'tx-s')}${T(260, 160, 'たかい ド 4186', 'tx-s')}
      ${T(160, 40, '1びょうに ふるえる かず', 'tx-s')}`,
  };
  F['pia-k-ear'] = {
    alt: 'ひとの みみが おとの たかさを ききわけられるのは 4000ヘルツ くらいまで。それより たかいと ざわざわした おとに きこえる',
    svg: `${ear(50, 90, 1.6)}<path d="M100 120H300" style="stroke:${C.gray};stroke-width:2"/><rect x="100" y="100" width="120" height="20" style="fill:${C.green}"/>${T(160, 92, 'たかさが わかる', 'tx-s')}
      <path d="M224 110q6 -10 12 0t12 0t12 0t12 0t12 0" style="fill:none;stroke:${C.red};stroke-width:2"/>${T(262, 92, 'ざわざわ', 'tx-s')}${T(220, 140, '4000', 'tx-s')}
      ${cap('みみの げんかい')}`,
  };
  F['pia-k-97'] = {
    alt: 'ひくい ほうに 9けん ふやした 97けんの ピアノ。ふやした げんは いっしょに ふるえて ひびきを ゆたかに する',
    svg: `${keyboard(60, 60, 240, 16, 60)}${keyboard(20, 60, 40, 3, 60, { rev: true })}${T(40, 140, 'ふやした 9けん', 'tx-s')}${wave(40, 40, 2)}
      ${T(200, 150, 'ほとんど ひかない', 'tx-s')}
      ${cap('ひびかせる ための けんばん')}`,
  };
  F['pia-k-octave'] = {
    alt: '1オクターブには しろ 7つ（ドレミファソラシ）と くろ 5つ。くろは 2つと 3つの くみ',
    svg: `${keyboard(40, 40, 240, 7, 100)}${['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'].map((s, i) => T(57 + i * 34.3, 130, s, 'tx-s')).join('')}
      <path d="M68 30H118" style="stroke:${C.red};stroke-width:3"/>${T(93, 22, '2つ', 'tx-s')}<path d="M170 30H256" style="stroke:${C.blue};stroke-width:3"/>${T(213, 22, '3つ', 'tx-s')}
      ${cap('しろ 7つ と くろ 5つ')}`,
  };
  F['pia-k-reverse'] = {
    alt: 'モーツァルトの ころの けんばんの おおくは、いまと しろと くろが ぎゃく だった',
    svg: `${keyboard(20, 50, 130, 7, 80, { rev: true })}${T(85, 150, 'むかし', 'tx-s')}${keyboard(170, 50, 130, 7, 80)}${T(235, 150, 'いま', 'tx-s')}
      ${cap('しろと くろが ぎゃく')}`,
  };
  F['pia-k-why'] = {
    alt: 'いれかわった わけは はっきり しない。しろは うきでて みえる という せつと、あかるい けんばんが このまれた という せつ',
    svg: `${chip(90, 80, 'せつ 1', C.grayL, 34)}${T(90, 136, 'くろは ひっこんで', 'tx-s')}${T(90, 154, 'みえる', 'tx-s')}
      ${chip(230, 80, 'せつ 2', C.grayL, 34)}${T(230, 136, 'あかるい いろが', 'tx-s')}${T(230, 154, 'すかれた', 'tx-s')}${T(160, 30, 'わけは まだ わからない', 'tx-s')}`,
  };
  F['pia-k-pattern'] = {
    alt: 'しんごうは ならぶ いちでも わかる。ピアノの くろけんの 2つと 3つの くみも ならびかたで わかる',
    svg: `<rect x="30" y="50" width="120" height="44" rx="22" style="fill:#3f3f46"/>${[[C.blue, 56], [C.yellow, 90], [C.red, 124]].map(([c, x]) => `<circle cx="${x}" cy="72" r="14" style="fill:${c}"/>`).join('')}${T(90, 120, 'あかは みぎはし', 'tx-s')}
      ${keyboard(180, 50, 120, 7, 60)}${T(240, 130, '2つと 3つ', 'tx-s')}
      ${cap('いろ だけでなく ならびでも')}`,
  };
  F['pia-k-look'] = {
    alt: 'くろけんの 2つの くみの すぐ ひだりの しろけんが ドに なって いるか、どの オクターブでも たしかめる',
    svg: `${keyboard(20, 50, 280, 14, 90)}${[0, 7].map(o => `<circle cx="${20 + o * 20 + 10}" cy="126" r="7" style="fill:${C.red}"/>`).join('')}${T(160, 34, 'ここは ド？', 'tx')}
      ${cap('ふたつの くみの ひだりを みよう')}`,
  };

  // ---------- れきし（pia-h-） ----------
  const harpsi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0H50Q120 6 150 40H0Z" style="fill:#b5654a"/><rect x="0" y="40" width="40" height="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:1"/><path d="M8 48V80M140 40V80" style="stroke:#7a4528;stroke-width:4"/></g>`;
  F['piano-history'] = {
    alt: 'はじく チェンバロから、ハンマーで うつ ピアノへ',
    svg: `${harpsi(20, 70, 0.8)}${T(80, 150, 'はじく', 'tx-s')}${A('M150 90H180')}${grandSide(190, 100, 0.75)}${T(250, 150, 'うつ', 'tx-s')}
      ${cap('はじく から うつ へ')}`,
  };
  F['pia-h-dulcimer'] = {
    alt: '11せいきに ヨーロッパへ きた ダルシマー。げんを たたいて ならす',
    svg: `<path d="M60 60H260L230 140H90Z" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${70 + i * 2} ${70 + i * 9}H${250 - i * 2}" style="stroke:${WIRE};stroke-width:1.5"/>`).join('')}
      <path d="M140 30L170 96M200 30L190 96" style="stroke:${C.brown};stroke-width:3"/>${yearTag(60, 30, '11せいき')}
      ${cap('たたいて ならす ダルシマー')}`,
  };
  F['pia-h-clavichord'] = {
    alt: 'クラヴィコードは しんちゅうの ぼうで げんを うつ。つよさは かえられたが、おとが ちいさすぎた',
    svg: `<rect x="30" y="70" width="170" height="50" rx="4" style="fill:#c9a86a"/>${keyboard(40, 120, 100, 8, 16)}${yearTag(70, 44, '14せいき')}
      ${ear(250, 90, 1.4)}${T(250, 140, 'きこえにくい', 'tx-s')}<path d="M200 90q6 -4 10 0" style="fill:none;stroke:${C.water};stroke-width:1.5"/>
      ${cap('おとが ちいさい クラヴィコード')}`,
  };
  F['pia-h-harpsichord'] = {
    alt: '1500ねんごろの チェンバロは つめで げんを はじく。ゆびの つよさで おとの おおきさが かわらない',
    svg: `${harpsi(20, 50, 1)}${T(90, 150, 'チェンバロ', 'tx-s')}
      ${strH(200, 300, 70, WIRE, 2.5)}<path d="M240 100L248 72L256 100Z" style="fill:${C.brown}"/>${T(250, 120, 'つめで はじく', 'tx-s')}${T(250, 150, 'つよさ おなじ', 'tx-s')}
      ${cap('つよさを かえられない')}`,
  };
  F['pia-h-cristofori'] = {
    alt: '1700ねんごろ、フィレンツェの メディチけで がっきを せわした クリストフォリが ハンマーの がっきを つくった',
    svg: `${yearTag(70, 36, '1700ごろ')}${adult(80, 70, 0.8, { shirt: C.red })}${T(80, 176, 'クリストフォリ', 'tx-s')}
      ${hammer(220, 150, 1.4)}${strH(170, 290, 60, WIRE, 3)}${T(230, 176, 'ハンマーで うつ', 'tx-s')}`,
  };
  F['pia-h-action'] = {
    alt: 'クリストフォリの しくみ。ハンマーで うち、すぐ はなれ、はねかえりを うけとめ、ダンパーで とめる',
    svg: `${strH(20, 300, 40, WIRE, 3)}${hammer(60, 120, 0.9)}${T(60, 140, 'うつ', 'tx-s')}${hammer(130, 140, 0.9)}${T(130, 160, 'はなれる', 'tx-s')}
      <path d="M180 120h30v10h-30z" style="fill:${WOODD}"/>${hammer(195, 122, 0.8)}${T(200, 160, 'うけとめる', 'tx-s')}${damper(266, 28)}${T(266, 90, 'とめる', 'tx-s')}
      ${cap('いまの ピアノの もと')}`,
  };
  F['pia-h-three'] = {
    alt: 'クリストフォリの ピアノは 3だい のこる。1720ねん ニューヨーク、1722ねん ローマ、1726ねん ライプツィヒ',
    svg: `${[['1720', 'ニューヨーク'], ['1722', 'ローマ'], ['1726', 'ライプツィヒ']].map(([y, p], i) => `${harpsi(16 + i * 100, 70, 0.55)}${T(55 + i * 100, 50, y, 'tx-s')}${T(55 + i * 100, 140, p, 'tx-s')}`).join('')}
      ${cap('いまも 3だい のこる')}`,
  };
  F['pia-h-silbermann'] = {
    alt: 'ジルバーマンが ドイツで ピアノを つくり、バッハは さいしょ けなし、のちに ほめた',
    svg: `${adult(70, 50, 0.75, { shirt: C.brown })}${T(70, 172, 'ジルバーマン', 'tx-s')}${A('M110 100H150')}
      ${adult(220, 50, 0.75, { shirt: C.blue })}${T(220, 172, 'バッハ', 'tx-s')}${say(250, 20, 64, 30, 'おもい？')}${say(250, 60, 64, 30, 'いいね')}`,
  };
  F['pia-h-mozart'] = {
    alt: 'モーツァルトは かるい ドイツしきの ピアノ、ベートーヴェンは つよい イギリスしきの ピアノ',
    svg: `${chip(80, 70, 'モーツァルト', C.pink, 44)}${T(80, 136, 'かるい', 'tx-s')}${T(80, 154, 'ドイツしき', 'tx-s')}
      ${chip(240, 70, 'ベートーヴェン', '#cfd8dc', 48)}${T(240, 136, 'ちからづよい', 'tx-s')}${T(240, 154, 'イギリスしき', 'tx-s')}
      ${cap('ひく ひとと ピアノ')}`,
  };
  F['pia-h-erard'] = {
    alt: '1800ねん ホーキンズの アップライト、1821ねん エラールの はやく うてる アクション',
    svg: `${yearTag(80, 30, '1800')}${upright(40, 52, 0.75)}${T(80, 176, 'アップライト', 'tx-s')}
      ${yearTag(230, 30, '1821')}${hammer(210, 140, 0.9)}${hammer(250, 120, 0.9)}${strH(180, 290, 50, WIRE, 3)}${T(230, 176, 'はやく うてる', 'tx-s')}`,
  };
  F['pia-h-iron'] = {
    alt: 'つよい げんを ささえる ため、きの わくに てつの ささえを くわえ、のちに いものの てつの フレームに',
    svg: `<path d="M30 40H130V150H30Z" style="fill:${WOOD};stroke:${WOODD};stroke-width:3"/>${T(80, 170, 'きの わく', 'tx-s')}${A('M140 96H170')}
      <path d="M180 40H290V150H180Z" style="fill:${WOOD};stroke:${WOODD};stroke-width:3"/><path d="M186 46L284 144M186 96H284" style="stroke:${GOLD};stroke-width:8"/>${T(235, 170, 'てつで ささえる', 'tx-s')}`,
  };
  F['pia-h-siebold'] = {
    alt: '1823ねんに シーボルトが もって きた ピアノが はぎの くまがやびじゅつかんに ある。1887ねんごろ にしかわ とらきちが こくさん だい1ごう',
    svg: `${yearTag(80, 30, '1823')}<rect x="30" y="60" width="100" height="40" rx="3" style="fill:#8a5a3a"/><path d="M40 100V130M120 100V130" style="stroke:#8a5a3a;stroke-width:5"/>${T(80, 160, 'シーボルト', 'tx-s')}
      ${yearTag(230, 30, '1887ごろ')}${upright(196, 54, 0.6)}${T(230, 160, 'にしかわ とらきち', 'tx-s')}`,
  };
  F['pia-h-yamaha'] = {
    alt: 'やまは とらくすは 1887ねん はままつで オルガンを なおし、1900ねんに アップライト、1902ねんに グランドを つくった',
    svg: `${yearTag(50, 30, '1887')}<rect x="20" y="60" width="64" height="60" rx="4" style="fill:#8a5a3a"/>${T(52, 140, 'オルガン', 'tx-s')}
      ${yearTag(160, 30, '1900')}${upright(126, 58, 0.7)}${T(160, 160, 'アップライト', 'tx-s')}
      ${yearTag(270, 30, '1902')}${grandSide(222, 96, 0.6)}${T(266, 160, 'グランド', 'tx-s')}
      ${cap('やまは とらくすの ピアノ')}`,
  };
  F['pia-h-table'] = {
    alt: 'ピアノの れきし。1500ねんごろ チェンバロ、1700ねんごろ クリストフォリ、1730ねんだい ジルバーマン、1780ねんごろ ブロードウッド、1821ねん エラール、1900ねん やまは',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[34, '1500', 'はじく'], [86, '1700', 'ハンマー'], [138, '1730', 'ドイツ'], [190, '1780', 'つよく'], [242, '1821', 'はやく'], [290, '1900', 'にほん']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, C.red, C.blue, C.green, C.orange, C.yellow][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['pia-h-look'] = {
    alt: 'チェンバロと ピアノの えんそうを ききくらべ、つよく ひいたときと よわく ひいたときの おとの おおきさを くらべる',
    svg: `${harpsi(20, 50, 0.8)}${T(80, 140, 'チェンバロ', 'tx-s')}${grandSide(180, 80, 0.75)}${T(240, 140, 'ピアノ', 'tx-s')}
      ${T(160, 30, 'つよく・よわく', 'tx-s')}
      ${cap('おとの おおきさを くらべよう')}`,
  };

  // ---------- ことば（pia-w-） ----------
  F['piano-words'] = {
    alt: 'ピアノは イタリアごで「よわい」、フォルテは「つよい」',
    svg: `${chip(90, 86, 'ピアノ', C.waterL, 44, 'tx')}${T(90, 152, 'よわい', 'tx-s')}${chip(230, 86, 'フォルテ', '#f3c9b8', 44, 'tx')}${T(230, 152, 'つよい', 'tx-s')}
      ${cap('よわい と つよい')}`,
  };
  F['pia-w-long'] = {
    alt: '1711ねん マッフェイが「よわくも つよくも ひける チェンバロ」と よんだ',
    svg: `${yearTag(160, 30, '1711')}${T(160, 74, 'グラヴィチェンバロ', 'tx-s')}${T(160, 96, 'コル ピアノ エ フォルテ', 'tx-s')}${A('M160 108V124')}
      ${T(160, 146, 'よわくも つよくも ひける チェンバロ', 'tx-s')}
      ${cap('ながい なまえ')}`,
  };
  F['pia-w-short'] = {
    alt: 'えいごでは 1767ねんに ピアノフォルテ、1803ねんに みじかい ピアノ',
    svg: `${yearTag(70, 50, '1767')}${T(70, 96, 'ピアノフォルテ', 'tx')}${A('M140 90H170')}${yearTag(240, 50, '1803')}${T(240, 96, 'ピアノ', 'tx-b')}
      ${cap('だんだん みじかく')}`,
  };
  F['pia-w-p'] = {
    alt: 'がくふの p は ピアノ（よわく）、もとは ラテンごの「たいら」',
    svg: `${[60, 72, 84, 96, 108].map(y => `<path d="M30 ${y}H290" style="stroke:${C.gray};stroke-width:1"/>`).join('')}<text x="80" y="140" style="font-size:34px;font-style:italic;font-weight:bold;fill:#333">p</text>${T(150, 136, '＝ よわく', 'tx')}
      ${T(250, 140, 'ラテンご「たいら」', 'tx-s')}
      ${cap('p は ピアノの かしらもじ')}`,
  };
  F['pia-w-pianist'] = {
    alt: 'ピアノを ひく ひと ピアニストは 1822ねんから',
    svg: `${yearTag(70, 40, '1822')}${keyboard(140, 110, 160, 10, 36)}${kid(200, 30, 0.8)}${T(70, 100, 'ピアニスト', 'tx')}
      ${cap('ひく ひとの なまえ')}`,
  };
  F['pia-w-yokin'] = {
    alt: 'めいじの にほんでは ピアノを「ようきん」と よんだ。1890ねんの しんぶんにも でて くる',
    svg: `${book(30, 40, 90, 110, '#f3ede0')}${[0, 1, 2, 3].map(i => `<path d="M${46 + i * 18} 56V${130 - i * 6}" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:6 3"/>`).join('')}${T(75, 170, '1890ねん しんぶん', 'tx-s')}
      ${T(220, 80, 'ようきん', 'tx-b')}${T(220, 116, '＝ ピアノ', 'tx')}
      ${cap('むかしの よびな')}`,
  };
  F['pia-w-dulcimer'] = {
    alt: 'ちゅうごくの ようきんは ダルシマーの なかま。ピアノは「けんばんの ついた おおきな ダルシマー」とも いわれる',
    svg: `<path d="M20 70H140L120 130H40Z" style="fill:${WOOD};stroke:${WOODD};stroke-width:2"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${28 + i * 2} ${78 + i * 9}H${132 - i * 2}" style="stroke:${WIRE};stroke-width:1.5"/>`).join('')}${T(80, 150, 'ようきん', 'tx-s')}
      ${T(160, 100, '＝', 'tx-b')}${grandSide(180, 100, 0.75)}${T(240, 150, 'けんばんつき', 'tx-s')}
      ${cap('ダルシマーの なかま')}`,
  };
  F['pia-w-look'] = {
    alt: 'がくふの p と f を さがして、かずを かぞえ、おとの おおきさを ききくらべる',
    svg: `${[50, 62, 74, 86, 98].map(y => `<path d="M20 ${y}H300" style="stroke:${C.gray};stroke-width:1"/>`).join('')}<text x="60" y="140" style="font-size:30px;font-style:italic;font-weight:bold;fill:#333">p</text><text x="220" y="140" style="font-size:30px;font-style:italic;font-weight:bold;fill:#333">f</text>
      ${T(80, 170, 'そっと', 'tx-s')}${T(230, 170, 'つよく', 'tx-s')}
      ${cap('p と f を さがそう')}`,
  };
})();
