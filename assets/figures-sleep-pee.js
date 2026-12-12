// ゆめ（dr-）、よるの ねむけ（sn-）、あしが つる（cr-）、おしっこの きいろ（pe-）。部品は figures-kit2.js。
// 色の約束：ねむり＝こい あお、メラトニン＝むらさきの つぶ、ひかり＝きいろ、きんにく＝あかピンク、ビリルビン＝オレンジ、ウロビリン＝きいろ、さいきん＝オレンジの むし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, flow, bar, say } = window.AHA_KIT2;
  const MEL = C.purple, MUSC = '#d98080';
  const bed = (x, y, s = 1, eyes = 'closed') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="10" width="180" height="26" rx="8" style="fill:${C.pale}"/><rect x="-86" y="-6" width="40" height="18" rx="8" style="fill:#ffffff;stroke:${C.gray}"/><rect x="-46" y="-8" width="130" height="24" rx="10" style="fill:${C.blue}"/>${face(-62, -14, 0.8, { eyes })}</g>`;
  const cloud = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>`;
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10Q-56 -30 -20 -40Q0 -56 24 -42Q56 -36 52 0Q56 26 30 30Q0 40 -24 30Q-50 30 -50 10Z" style="fill:#d9d2ee;stroke:${C.purple};stroke-width:2"/></g>`;

  F['sleep-dream'] = {
    alt: 'ねて いる こどもが、そらを とぶ ゆめを みて いる',
    svg: `${box(0, 0, 320, 170, C.night)}${moon(280, 30, 12)}${bed(150, 120, 1)}
      ${cloud(180, 52, 80, 34)}<path d="M150 50l20 -10l10 10l-10 4z" style="fill:${C.red}"/>${face(196, 50, 0.6)}${star(240, 40, 6)}
      ${T(160, 192, 'どうして ゆめを みるの？', 'tx')}`,
  };
  F['dr-rem'] = {
    alt: 'ねむりには、まぶたの したで めが すばやく うごく レムすいみんと、それ以外の ねむりが ある',
    svg: `${face(90, 80, 2, { eyes: 'closed' })}<path d="M64 70h-10M116 70h10" style="stroke:${C.blue};stroke-width:2"/><path d="M70 56l-4 -6M110 56l4 -6" style="stroke:${C.blue};stroke-width:2"/>
      ${face(230, 80, 2, { eyes: 'closed' })}
      ${T(90, 140, 'レムすいみん', 'tx-s')}${T(90, 156, 'めが すばやく うごく', 'tx-s')}${T(230, 140, 'それ いがい', 'tx-s')}
      ${cap('めが うごく ねむりが ある')}`,
  };
  F['dr-alarm'] = {
    alt: 'めざましで きゅうに おきると、ゆめを おぼえて いやすい',
    svg: `${clock(80, 80, 30, 7, 0)}<path d="M50 50l-10 -10M110 50l10 -10" style="stroke:${C.red};stroke-width:3"/>
      ${face(220, 84, 2, { mouth: 'o' })}${cloud(260, 36, 40, 18)}${T(260, 41, 'ゆめ！', 'tx-s')}
      ${cap('めざましで おきると おぼえて いる')}`,
  };
  F['dr-mri'] = {
    alt: 'ねて いる ときの のうの はたらきと、おきて しゃしんを みた ときの はたらきを くらべると、ゆめの なかみを やく 60パーセント あてられた',
    svg: `${brain(90, 90, 1)}${A('M150 90H180')}
      ${['いぬ', 'くるま', 'いえ'].map((n, i) => `<rect x="196" y="${40 + i * 40}" width="80" height="30" rx="6" style="fill:${i === 0 ? '#fbefc8' : C.grayL}"/>${T(236, 60 + i * 40, n, 'tx-s')}`).join('')}
      ${cap('ゆめの なかみを やく 6わり あてた')}`,
  };
  F['dr-mix'] = {
    alt: 'ひるに みた ものの きおくが、ねむって いる あいだに まざって、ふしぎな ゆめに なるのかも しれない',
    svg: `${['がっこう', 'いぬ', 'うみ'].map((n, i) => chip(50, 40 + i * 50, n, C.grayL, 20)).join('')}
      ${A('M80 90H150')}${cloud(230, 90, 70, 40)}${T(230, 86, 'がっこうの うみを', 'tx-s')}${T(230, 104, 'いぬが およぐ', 'tx-s')}
      ${cap('きおくが まざる？')}`,
  };
  F['dr-why'] = {
    alt: 'なぜ ゆめを みるのかは、きもちを ととのえる、こわい ことの れんしゅう、などの かんがえが あるが、まだ きまって いない',
    svg: `${brain(160, 80, 1)}${T(160, 84, '？', 'tx-b')}
      ${T(60, 150, 'きもちの せいり？', 'tx-s')}${T(260, 150, 'こわい ことの れんしゅう？', 'tx-s')}
      ${cap('まだ きまって いない')}`,
  };
  F['dr-look'] = {
    alt: 'まくらもとの ノートに、おきて すぐ ゆめを えか 1ぎょうで かく',
    svg: `<rect x="60" y="40" width="200" height="120" rx="6" style="fill:#ffffff;stroke:${C.gray}"/><path d="M160 40V160" style="stroke:${C.gray}"/>
      ${[0, 1, 2].map(i => `<path d="M176 ${74 + i * 24}H246" style="stroke:${C.grayL};stroke-width:2"/>`).join('')}
      ${cloud(110, 90, 36, 24)}<path d="M96 90l14 -8l6 8l-6 4z" style="fill:${C.red}"/>
      ${cap('おきたら すぐ かく')}`,
  };

  F['sleep-melatonin'] = {
    alt: 'よるに なって くらく なると、ねむく なる こども',
    svg: `${box(0, 0, 320, 170, C.night)}${moon(60, 40, 16)}${kid(200, 40, 1.2, { eyes: 'closed', mouth: 'o', shirt: C.purple })}
      ${T(160, 192, 'よるは どうして ねむい？', 'tx')}`,
  };
  F['sn-pineal'] = {
    alt: 'のうの おくの しょうかたいで、メラトニンが つくられる',
    svg: `${brain(130, 90, 1.6)}<circle cx="136" cy="96" r="8" style="fill:${MEL}"/>${L('M144 96L230 70')}${T(234, 66, 'しょうかたい', 'tx-s', 'start')}
      ${[0, 1, 2].map(i => dot(150 + i * 12, 120 + i * 6, 4, MEL)).join('')}${T(234, 130, 'メラトニン', 'tx-s', 'start')}
      ${cap('メラトニンが つくられる')}`,
  };
  F['sn-day-night'] = {
    alt: 'メラトニンは ひるに すくなく、よるに おおく なる',
    svg: `${box(10, 20, 145, 130, '#fbefc8')}${box(165, 20, 145, 130, C.night)}${sun(50, 54, 14)}${moon(280, 50, 14)}
      ${[0, 1].map(i => dot(82 + i * 16, 110, 6, MEL)).join('')}${[...Array(8)].map((_, i) => dot(200 + (i % 4) * 18, 96 + Math.floor(i / 4) * 18, 6, MEL)).join('')}
      ${T(82, 140, 'ひる：すこし', 'tx-s')}${T(238, 140, 'よる：たくさん', 'tx-w')}
      ${cap('よるに ふえる')}`,
  };
  F['sn-light'] = {
    alt: 'つよい ひかりを あびると、メラトニンが ぐっと へる。よるでも あかるい しょうめいで へる ことが ある',
    svg: `<path d="M120 20L60 120H180Z" style="fill:#f7e7a4;opacity:.8"/><circle cx="120" cy="20" r="12" style="fill:${C.yellow}"/>${face(120, 120, 1.5)}
      ${[...Array(6)].map((_, i) => dot(220 + (i % 3) * 18, 80 + Math.floor(i / 3) * 18, 6, i < 2 ? MEL : '#e5e0f0')).join('')}${T(238, 140, 'へる', 'tx-s')}
      ${cap('あかるい ひかりで へる')}`,
  };
  F['sn-blue'] = {
    alt: 'めの おくには、あおい ひかりに はんのう しやすい さいぼうが ある。しろい LEDの あおい ひかり',
    svg: `<rect x="40" y="50" width="90" height="70" rx="8" style="fill:#2f3d55"/><rect x="48" y="58" width="74" height="54" rx="4" style="fill:#9cc3e8"/>
      ${A('M140 86H190')}<circle cx="236" cy="86" r="34" style="fill:#ffffff;stroke:${C.gray}"/><circle cx="262" cy="86" r="8" style="fill:${C.blue}"/>
      ${cap('あおい ひかりに はんのう しやすい')}`,
  };
  F['sn-season'] = {
    alt: 'メラトニンは、わたりどりが わたる じきなど、きせつの リズムにも かかわる',
    svg: `${[0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 34} ${60 + (i % 2) * 20}q8 -8 16 0q8 -8 16 0" style="fill:none;stroke:#5b4636;stroke-width:2.5"/>`).join('')}${A('M60 130H260')}
      ${cap('きせつの リズムにも')}`,
  };
  F['sn-look'] = {
    alt: 'ねる まえ 1じかん、へやを くらく した ひと、あかるい まま がめんを みた ひで、ねむく なるまでを くらべる',
    svg: `${box(10, 20, 145, 130, '#3d4a63')}${box(165, 20, 145, 130, '#fbefc8')}
      ${face(82, 80, 1.4, { eyes: 'closed' })}${face(238, 80, 1.4)}<rect x="250" y="100" width="34" height="24" rx="3" style="fill:#9cc3e8"/>
      ${T(82, 140, 'くらく する', 'tx-w')}${T(238, 140, 'あかるい まま', 'tx-s')}
      ${cap('ねむく なるまでを くらべる')}`,
  };

  // あしが つる
  const leg = (x, y, s = 1, tight = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -60L-14 40Q-14 56 6 56H40Q48 56 46 48L12 40L14 -60Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:1.5"/>
      <ellipse cx="-12" cy="0" rx="${tight ? 9 : 12}" ry="${tight ? 18 : 26}" style="fill:${MUSC};opacity:${tight ? 1 : 0.6}"/>${tight ? `<path d="M-30 -10l-8 -4M-30 4l-10 0M-30 18l-8 4" style="stroke:${C.red};stroke-width:2"/>` : ''}</g>`;
  F['sleep-leg-cramp'] = {
    alt: 'ねて いる ときに、ふくらはぎが きゅうに ぎゅーっと かたく なって いたい',
    svg: `${box(0, 0, 320, 170, C.night)}${bed(130, 110, 1, 'spin')}${leg(250, 90, 0.9, true)}
      ${T(160, 192, 'どうして あしが つるの？', 'tx')}`,
  };
  F['cr-contract'] = {
    alt: 'ふだんの きんにくは のびちぢみ するが、つると かってに ぎゅっと ちぢんで とまらない',
    svg: `<rect x="40" y="70" width="110" height="34" rx="17" style="fill:${MUSC};opacity:.6"/><rect x="190" y="74" width="80" height="26" rx="13" style="fill:${MUSC}"/>
      ${A('M210 60H190')}${A('M250 60H270')}
      ${T(95, 130, 'ふだん', 'tx-s')}${T(230, 130, 'かってに ぎゅっ', 'tx-s')}
      ${cap('きんにくが かってに ちぢむ')}`,
  };
  F['cr-calf'] = {
    alt: 'つるのは、よるの ふくらはぎに おおい',
    svg: `${moon(60, 50, 16)}${leg(160, 100, 1.1, true)}${L('M140 96L90 120')}${T(80, 136, 'ふくらはぎ', 'tx-s')}
      ${cap('よるの ふくらはぎに おおい')}`,
  };
  F['cr-causes'] = {
    alt: 'きんにくが はって いる、みずが たりない、ミネラルの バランスが くずれる、などで おきやすい',
    svg: `${chip(60, 80, 'はって いる', '#f7dde0', 40)}${chip(160, 80, 'みず たりない', C.waterL, 40)}${chip(260, 80, 'ミネラル', C.pale, 40)}
      ${cap('こんな ときに おきやすい')}`,
  };
  F['cr-stretch'] = {
    alt: 'ひざを のばして、あしさきを てで からだの ほうへ ひくと、ふくらはぎが のびて らくに なる',
    svg: `<path d="M40 130H220" style="stroke:${C.skin};stroke-width:22;stroke-linecap:round"/><path d="M220 130L232 96" style="stroke:${C.skin};stroke-width:18;stroke-linecap:round"/>
      ${face(40, 70, 1.3)}<path d="M50 90Q140 70 226 92" style="stroke:${C.skin};stroke-width:7;fill:none;stroke-linecap:round"/>${A('M250 90L236 104')}
      <ellipse cx="150" cy="134" rx="30" ry="8" style="fill:${MUSC};opacity:.6"/>
      ${cap('あしさきを ひいて のばす')}`,
  };
  F['cr-prevent'] = {
    alt: 'うんどうの まえや ねる まえに おだやかに のばす。うんどうの あとは みずを のむ',
    svg: `${kid(90, 40, 1, { arms: 'up' })}<g transform="translate(230 90)"><path d="M-14 -30h28l-4 60h-20z" style="fill:${C.waterL};stroke:${C.gray}"/></g>
      ${T(90, 150, 'ねる まえに のばす', 'tx-s')}${T(230, 150, 'みずを のむ', 'tx-s')}
      ${cap('よぼうも できる')}`,
  };
  F['cr-look'] = {
    alt: 'ねる まえに ゆかに すわって ひざを のばし、あしさきを やさしく ひいて ふくらはぎを のばす。いたいほど ひかない',
    svg: `<rect x="20" y="146" width="280" height="12" style="fill:${C.pale}"/><path d="M96 134H232" style="stroke:${C.pants};stroke-width:20;stroke-linecap:round"/><path d="M240 140V108" style="stroke:${C.skin};stroke-width:12;stroke-linecap:round"/>
      <path d="M92 128L124 84" style="stroke:${C.shirt};stroke-width:28;stroke-linecap:round"/>${face(138, 64, 1.1)}<path d="M126 92Q190 96 238 110" style="stroke:${C.skin};stroke-width:7;fill:none;stroke-linecap:round"/>
      ${cap('やさしく のばす', 186)}`,
  };

  // おしっこ
  const rbc = (x, y, r = 14, col = C.red) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" style="fill:${col}"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.45}" ry="${r * 0.3}" style="fill:#b3483a"/>`;
  const cup = (x, y, col, lvl = 0.7) => `<path d="M${x - 24} ${y - 40}H${x + 24}L${x + 20} ${y + 40}H${x - 20}Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x - 24 + 4 * (1 - lvl)} ${y + 40 - 80 * lvl}H${x + 24 - 4 * (1 - lvl)}L${x + 20} ${y + 40}H${x - 20}Z" style="fill:${col}"/>`;
  F['pee-yellow'] = {
    alt: 'コップに はいった、うすい きいろから こい きいろまでの おしっこの いろ',
    svg: `${cup(80, 90, '#f7f2cf')}${cup(160, 90, '#f2df7e')}${cup(240, 90, '#e0b83c')}
      ${cap('どうして きいろいの？')}`,
  };
  F['pe-rbc'] = {
    alt: 'ふるく なった せっけっきゅうが こわれて、オレンジいろの ビリルビンが できる',
    svg: `${rbc(70, 90, 26)}${A('M110 90H150')}<path d="M180 70l10 6l-4 12l-12 2l-6 -10z" style="fill:${C.red};opacity:.5"/>${A('M210 90H240')}${dot(270, 90, 14, C.orange)}
      ${T(70, 140, 'せっけっきゅう', 'tx-s')}${T(270, 140, 'ビリルビン', 'tx-s')}
      ${cap('ふるい あかい つぶから オレンジ')}`,
  };
  F['pe-enzyme'] = {
    alt: 'ちょうの さいきんが もつ こうそが、オレンジいろの ビリルビンを いろの ない ものに かえる',
    svg: `${box(20, 40, 280, 100, '#f7dde0', 40)}${dot(70, 90, 14, C.orange)}${A('M90 90H130')}${bug(160, 90, 2)}${A('M190 90H230')}<circle cx="260" cy="90" r="14" style="fill:#ffffff;stroke:${C.gray};stroke-dasharray:4 3"/>
      ${T(160, 128, 'ちょうの さいきん', 'tx-s')}${T(260, 128, 'いろなし', 'tx-s')}
      ${cap('さいきんが いろを けす')}`,
  };
  F['pe-urobilin'] = {
    alt: 'いろの ない ものが ひとりでに かわって、きいろい ウロビリンに なり、おしっこに でる',
    svg: `<circle cx="70" cy="90" r="14" style="fill:#ffffff;stroke:${C.gray};stroke-dasharray:4 3"/>${A('M92 90H140')}${dot(170, 90, 14, C.yellow)}${A('M192 90H220')}${cup(260, 92, '#f2df7e')}
      ${T(170, 128, 'ウロビリン', 'tx-s')}
      ${cap('きいろい ウロビリンが もと')}`,
  };
  F['pe-baby'] = {
    alt: 'うまれたばかりの あかちゃんの ちょうには、この こうそが ない ことが おおい',
    svg: `${face(100, 90, 2, { blush: true, eyes: 'closed' })}${box(170, 50, 120, 80, '#f7dde0', 30)}${bug(230, 90, 1.6)}${ng(230, 90, 22)}
      ${cap('あかちゃんには まだ ない ことも')}`,
  };
  F['pe-water'] = {
    alt: 'みずを たくさん のむと おしっこは うすく ほぼ むしょく、すくないと こい きいろ',
    svg: `${cup(90, 90, '#f7f2cf')}${cup(230, 90, '#e0b83c')}${drop(130, 50, 1.4)}${drop(146, 64, 1.1)}
      ${T(90, 150, 'みず たくさん', 'tx-s')}${T(230, 150, 'みず すくない', 'tx-s')}
      ${cap('みずで うすまる')}`,
  };
  F['pe-other'] = {
    alt: 'ビーツなどの いろで あかっぽく なる ことも ある。きいろ いがいが つづく ときは びょういんへ',
    svg: `<circle cx="90" cy="90" r="30" style="fill:#9b2d4a"/><path d="M90 60q4 -16 14 -20" style="stroke:${C.green};stroke-width:3;fill:none"/>${A('M130 90H170')}${cup(220, 92, '#e8a0a0')}
      ${T(90, 140, 'ビーツ', 'tx-s')}
      ${cap('きいろ いがいが つづいたら おとなに')}`,
  };
  F['pe-look'] = {
    alt: 'あさいちばんの おしっこと、みずを のんだ あとの おしっこの いろを くらべる。のぞく だけで さわらない',
    svg: `${sun(50, 40, 12)}${cup(90, 100, '#e0b83c')}${drop(210, 40, 1.2)}${cup(230, 100, '#f7f2cf')}
      ${T(90, 160, 'あさ', 'tx-s')}${T(230, 160, 'みずの あと', 'tx-s')}
      ${cap('いろを くらべる', 190)}`,
  };
  // ---------- みがき（ねむけ・ゆめ・あしが つる） ----------
  F['sn-size'] = {
    alt: 'しょうかたいは ながさ やく8ミリ、おもさ やく0.2グラム。まつの みの かたち',
    svg: `${brain(100, 96, 1.3)}<ellipse cx="112" cy="96" rx="7" ry="10" style="fill:${MEL}"/>${L('M120 96L200 70')}<g transform="translate(240 70)"><ellipse rx="18" ry="26" style="fill:#b0835a"/>${[-14, -4, 6, 16].map(v => `<path d="M-16 ${v}Q0 ${v - 8} 16 ${v}" style="fill:none;stroke:#7a5a3a;stroke-width:2"/>`).join('')}</g>${T(240, 120, 'まつの みの かたち', 'tx-s')}${T(240, 140, 'やく8ミリ', 'tx-s')}${sub('ちいさな しょうかたい', 192)}`,
  };
  F['sn-descartes'] = {
    alt: '17せいきの てつがくしゃ デカルトは、しょうかたいを こころの ある ばしょと かんがえた',
    svg: `${adult(80, 50, 1)}${brain(220, 90, 1)}<ellipse cx="226" cy="90" rx="6" ry="8" style="fill:${MEL}"/>${say(150, 20, 120, 36, 'こころの ばしょ？', 210, 70)}${sub('17せいき デカルトの かんがえ', 192)}`,
  };
  F['sn-clock24'] = {
    alt: 'たいないどけいは やく24じかんの リズムで、ねむりや たいおん、けつあつを ととのえる',
    svg: `${clock(90, 96, 50, 0, 0)}${T(90, 172, 'やく24じかん', 'tx-s')}${chip(220, 50, 'ねむり', '#d6e2ea', 30)}${chip(270, 110, 'たいおん', '#f3d9c2', 30)}${chip(200, 140, 'けつあつ', '#f8dcd6', 30)}${sub('からだの なかの とけい', 192)}`,
  };
  F['dr-five'] = {
    alt: 'レムすいみんは ひとばんに 5かいほど くる。ゆめも 5かいくらい みて いる',
    svg: `<path d="M30 70H290" class="ln thin"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${44 + i * 52}" y="60" width="${14 + i * 4}" height="20" rx="4" style="fill:${C.purple}"/>${cloud(52 + i * 52, 110, 18, 12)}`).join('')}${T(160, 150, 'ひとばんに 5かいくらい', 'tx-s')}${sub('ゆめは なんども みて いる', 192)}`,
  };
  F['dr-1957'] = {
    alt: 'レムすいみんで おこすと 80パーセントで ゆめを はなした。ほかの ときは 6.9パーセント',
    svg: `${T(70, 74, 'レム', 'tx-s', 'end')}<rect x="80" y="60" width="160" height="22" rx="4" style="fill:${C.purple}"/>${T(248, 76, '80', 'tx-s', 'start')}${T(70, 124, 'ほか', 'tx-s', 'end')}<rect x="80" y="110" width="14" height="22" rx="4" style="fill:#b9d3e6"/>${T(102, 126, '6.9', 'tx-s', 'start')}${sub('ゆめを はなした わりあい', 192)}`,
  };
  F['dr-color'] = {
    alt: 'いろの ついた ゆめを みる ひとは、おんなの ひと 62.1パーセント、おとこの ひと 43.1パーセント',
    svg: `${cloud(160, 80, 70, 40)}${[[-30, '#c9634e'], [0, '#e5b844'], [30, '#6a98bd']].map(([d, c]) => `<circle cx="${160 + d}" cy="80" r="12" style="fill:${c}"/>`).join('')}${T(90, 150, 'おんな 62.1', 'tx-s')}${T(230, 150, 'おとこ 43.1', 'tx-s')}${sub('いろの ある ゆめ', 192)}`,
  };
  F['dr-negoto'] = {
    alt: 'ねごとは レムすいみんで ない ときに おおい。レムの ときは あごや くちの きんにくが ゆるんで いる',
    svg: `${bed(160, 110, 0.9)}${say(170, 30, 110, 40, 'むにゃ…', 130, 90)}${sub('ねごとは レムでない ときに おおい', 192)}`,
  };
  F['dr-dog'] = {
    alt: 'いぬも レムすいみんの ときに うなったり ちいさく ほえたり する',
    svg: `<ellipse cx="120" cy="120" rx="60" ry="24" style="fill:${C.brown}"/><circle cx="70" cy="108" r="22" style="fill:${C.brown}"/><path d="M58 104h10M74 104h10" style="stroke:#3a2a1a;stroke-width:2"/><ellipse cx="60" cy="90" rx="8" ry="14" style="fill:#8a6440"/>${cloud(230, 70, 50, 30)}${T(230, 76, 'ウー…', 'tx-s')}${sub('いぬも ゆめを みる？', 192)}`,
  };
  F['cr-muscles'] = {
    alt: 'こむらは ふくらはぎの こと。ひふくきんと ひらめきんと いう おおきな きんにくが ある',
    svg: `<path d="M150 24V150" style="stroke:${C.skin};stroke-width:46;stroke-linecap:round"/><ellipse cx="164" cy="80" rx="18" ry="34" style="fill:${MUSC}"/><ellipse cx="160" cy="122" rx="14" ry="22" style="fill:#e8a0a0"/>${L('M182 80L220 60')}${T(260, 56, 'ひふくきん', 'tx-s')}${L('M174 126L220 130')}${T(260, 134, 'ひらめきん', 'tx-s')}${sub('ふくらはぎの きんにく', 192)}`,
  };
  F['cr-doctor'] = {
    alt: 'なんども くりかえす ときは、おいしゃさんに そうだんする',
    svg: `${kid(100, 80, 1)}${adult(220, 40, 1)}<path d="M200 100h20M210 90v20" style="stroke:${C.red};stroke-width:4"/>${sub('なんども つる ときは そうだん', 192)}`,
  };
})();
