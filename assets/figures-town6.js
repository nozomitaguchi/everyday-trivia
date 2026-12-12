// なっとう（nt-）、さとうが とける（sd-）、てつぼうの におい（ib-）、はなびの いろ（fw-）、しょうぼうしゃ（ft-）、バスの プシュー（bs-）。部品は figures-kit2.js。
// 色の約束：なっとう＝ちゃいろ、なっとうきん＝オレンジの むし、さとう＝しろ、みずの つぶ＝みずいろ、てつ＝はいいろ、あせ＝みずいろ、におい＝むらさきの なみせん、くうき＝みずいろの つぶ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, bar, flow } = window.AHA_KIT2;
  const WT = (x, y, t) => `<text class="tx-s" x="${x}" y="${y}" text-anchor="middle" style="fill:#ffffff">${t}</text>`;
  const BEAN = '#c99a5a', IRON = '#8c959b', SMELL = C.purple, FT = '#d9442e', AIR = '#9fd0e6';
  const bean = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${11 * s}" ry="${8 * s}" style="fill:${BEAN}"/><path d="M${x - 4 * s} ${y - 2 * s}q${4 * s} ${-3 * s} ${8 * s} 0" style="stroke:#a87a40;stroke-width:1.2;fill:none"/>`;
  const thread = (d) => `<path d="${d}" style="stroke:#ffffff;stroke-width:2;fill:none;opacity:.9"/>`;
  const cup = (x, y, w = 70, h = 90, fill = C.waterL) => `<path d="M${x - w / 2} ${y - h / 2}H${x + w / 2}L${x + w / 2 - 6} ${y + h / 2}H${x - w / 2 + 6}Z" style="fill:${fill};stroke:${C.gray};stroke-width:2"/>`;
  const smell = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q6 -6 0 -12t0 -12M10 2q6 -6 0 -12t0 -12M-10 2q6 -6 0 -12t0 -12" style="stroke:${SMELL};stroke-width:2.2;fill:none"/>`;
  const hand = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-6" width="28" height="30" rx="10" style="fill:${C.skin}"/>${[-11, -4, 3, 10].map(dx => `<rect x="${dx - 3}" y="-26" width="7" height="24" rx="3.5" style="fill:${C.skin}"/>`).join('')}<rect x="-28" y="2" width="16" height="7" rx="3.5" transform="rotate(30 -12 6)" style="fill:${C.skin}"/></g>`;

  // ---------- なっとう ----------
  F['natto-sticky'] = {
    alt: 'はしで なっとうを もちあげると、しろい ネバネバの いとが のびる',
    svg: `<ellipse cx="110" cy="140" rx="70" ry="20" style="fill:#ffffff;stroke:${C.gray}"/>${[[80, 134], [100, 138], [120, 132], [140, 138], [110, 128], [90, 126]].map(([x, y]) => bean(x, y)).join('')}
      <path d="M150 40L110 110M164 44L124 112" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/>${bean(118, 106)}${thread('M118 112Q114 124 100 130M120 112Q130 124 128 132M116 110Q104 120 88 124')}
      ${T(240, 90, 'ネバネバ〜', 'tx')}
      ${cap('どうして ネバネバ する？')}`,
  };
  F['nt-chain'] = {
    alt: 'グルタミンさんと いう つぶが たくさん つながって ながい いとに なり、からみあって ネバネバに なる',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${40 + i * 22}" cy="60" r="9" style="fill:#e9d9a8;stroke:#b79a4a"/>`).join('')}${T(120, 36, 'グルタミンさんが つながる', 'tx-s')}
      <path d="M40 110Q80 90 120 120T200 110T280 120M50 130Q100 150 150 120T260 140M60 100Q120 150 180 100T290 100" style="stroke:#c9a050;stroke-width:3;fill:none"/>${T(250, 70, 'からみあう', 'tx-s')}
      ${cap('ながい いとが からまる')}`,
  };
  F['nt-make'] = {
    alt: 'なっとうきんが からだの まわりの まくに ある どうぐで ネバネバを つくって そとに だす',
    svg: `<ellipse cx="120" cy="90" rx="70" ry="40" style="fill:#f6dfb8;stroke:${C.orange};stroke-width:4"/>${[[70, 60], [170, 60], [70, 120], [170, 120], [190, 90]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="3" style="fill:${C.green}"/>`).join('')}
      ${thread('M196 90Q230 70 260 90T300 80')}<path d="M196 90Q230 70 260 90T300 80" style="stroke:#c9a050;stroke-width:3;fill:none"/>${T(120, 96, 'なっとうきん', 'tx-s')}
      ${T(250, 130, 'まくの どうぐで つくる', 'tx-s')}
      ${cap('きんが つくって だす')}`,
  };
  F['nt-beans'] = {
    alt: 'なっとうきんは にた だいずの とうや アミノさんを たべて ふえる',
    svg: `${bean(70, 90, 3)}${A('M120 90H160')}${[0, 1, 2, 3, 4, 5].map(i => bug(190 + (i % 3) * 30, 70 + Math.floor(i / 3) * 40, 1.1)).join('')}
      ${T(70, 140, 'にた だいず', 'tx-s')}${T(220, 140, 'ふえる', 'tx-s')}
      ${cap('だいずを たべて ふえる')}`,
  };
  F['nt-biofilm'] = {
    alt: 'さいきんは ネバネバを だして なかまどうしを つなぎとめる。なかで あいずを おくりあう',
    svg: `<ellipse cx="160" cy="90" rx="120" ry="60" style="fill:#f4e6c4;stroke:#c9a050;stroke-width:2"/>${[[110, 70], [150, 60], [200, 80], [120, 110], [170, 110], [220, 110]].map(([x, y]) => bug(x, y, 1.1)).join('')}
      <path d="M118 70Q134 56 142 60M208 80Q190 100 176 106" style="stroke:${C.red};stroke-width:2;stroke-dasharray:3 3;fill:none"/>
      ${cap('なかまを つなぎとめる')}`,
  };
  F['nt-amount'] = {
    alt: 'ネバネバの りょうは きんの かずや えいようで かわる。ネバネバを ぶんかいする どうぐを こわすと、やく じゅうばい たまった',
    svg: `<rect x="50" y="${150 - 16}" width="60" height="16" rx="4" style="fill:#e9d9a8"/>${T(80, 170, 'ふつう', 'tx-s')}<rect x="200" y="${150 - 120}" width="60" height="120" rx="4" style="fill:#e9d9a8"/>${T(230, 170, 'ぶんかい できない', 'tx-s')}
      ${T(130, 80, 'やく じゅうばい', 'tx-b')}
      ${cap('つくる ことも こわす ことも', 194)}`,
  };
  F['nt-small'] = {
    alt: 'つぶが ちいさい ほど、おもさ あたりの ひょうめんが ひろく なり、ネバネバが おおく なる',
    svg: `${bean(80, 90, 3.4)}${T(80, 150, 'おおつぶ', 'tx-s')}
      ${[[200, 70], [230, 70], [260, 70], [200, 100], [230, 100], [260, 100]].map(([x, y]) => bean(x, y, 1.1)).join('')}${thread('M200 78Q215 90 230 92M230 78Q246 90 260 92M212 70H222')}<path d="M200 78Q215 90 230 92M230 78Q246 90 260 92" style="stroke:#c9a050;stroke-width:1.5;fill:none"/>${T(230, 150, 'こつぶ：ネバネバ おおめ', 'tx-s')}
      ${cap('こつぶほど ネバネバ')}`,
  };
  F['nt-look'] = {
    alt: 'なっとうを はしで まぜて、いとが どれくらい のびるか みる',
    svg: `${face(80, 70, 1.6)}<ellipse cx="200" cy="130" rx="60" ry="18" style="fill:#ffffff;stroke:${C.gray}"/>${[[180, 126], [200, 130], [220, 124]].map(([x, y]) => bean(x, y)).join('')}
      <path d="M230 40L200 112M244 44L212 114" style="stroke:${C.brown};stroke-width:4;stroke-linecap:round"/><path d="M204 112Q190 90 196 70M210 112Q220 92 212 72" style="stroke:#c9a050;stroke-width:1.5;fill:none"/>
      ${cap('まぜて いとを みよう')}`,
  };

  // ---------- さとう ----------
  const wmol = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.water}"/>`;
  const smol = (x, y, r = 6) => `<rect x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" rx="2" style="fill:#ffffff;stroke:${C.gray}"/>`;
  F['sugar-dissolve'] = {
    alt: 'みずに いれた さとうが、かきまぜると みえなく なる。どこへ きえたの？',
    svg: `${cup(80, 100)}<rect x="62" y="124" width="36" height="16" rx="4" style="fill:#ffffff;stroke:${C.gray}"/>${A('M130 100H170')}${cup(230, 100)}${T(230, 104, '？', 'tx-b')}
      ${cap('さとうは どこへ きえた？')}`,
  };
  F['sd-apart'] = {
    alt: 'さとうの つぶつぶの けっしょうが、めに みえない ちいさな つぶに ばらばらに なって まざる',
    svg: `${[0, 1, 2].map(r => [0, 1, 2].map(c => smol(50 + c * 14, 70 + r * 14)).join('')).join('')}${T(64, 130, 'けっしょう', 'tx-s')}
      ${A('M110 90H150')}<circle cx="230" cy="90" r="62" style="fill:${C.waterL};stroke:${C.gray}"/>${[[200, 60], [250, 70], [220, 100], [260, 110], [200, 120], [240, 40], [280, 85], [180, 90], [230, 140]].map(([x, y]) => smol(x, y, 5)).join('')}
      ${cap('ばらばらに なって まざる')}`,
  };
  F['sd-sugar'] = {
    alt: 'さとうの つぶには みずに なじむ ところが あって、みずの つぶと くっつく',
    svg: `${smol(160, 90, 18)}${[0, 60, 120, 180, 240, 300].map(a => { const t = a * Math.PI / 180; return wmol(160 + Math.cos(t) * 36, 90 + Math.sin(t) * 36, 8); }).join('')}
      ${T(60, 60, 'さとう', 'tx-s')}${L('M74 64L140 84')}${T(260, 60, 'みずの つぶ', 'tx-s')}${L('M240 64L194 82')}
      ${cap('みずの つぶと くっつく')}`,
  };
  F['sd-salt'] = {
    alt: 'しおは みずの なかで にしゅるいの ちいさな つぶに わかれ、それぞれ みずの つぶに かこまれる',
    svg: `${[[90, '#c9a8e0', 'ナトリウム'], [230, '#a8d89a', 'えんそ']].map(([x, c, n]) => `<circle cx="${x}" cy="86" r="16" style="fill:${c}"/>${[0, 72, 144, 216, 288].map(a => { const t = a * Math.PI / 180; return wmol(x + Math.cos(t) * 32, 86 + Math.sin(t) * 32, 7); }).join('')}${T(x, 150, n, 'tx-s')}`).join('')}
      ${cap('しおは ふたつに わかれる')}`,
  };
  F['sd-invisible'] = {
    alt: 'とけた つぶは とても ちいさいので、めには みえない',
    svg: `${cup(90, 100)}<circle cx="230" cy="90" r="56" style="fill:${C.waterL};stroke:${C.gray};stroke-width:3"/>${[[210, 70], [240, 80], [220, 110], [250, 104]].map(([x, y]) => smol(x, y, 3)).join('')}<path d="M110 80L176 60M110 110L176 120" class="ln thin"/>${T(230, 166, 'ちいさすぎて みえない', 'tx-s')}
      ${cap('ちいさすぎる', 194)}`,
  };
  F['sd-sea'] = {
    alt: 'みずは ものを とかす てんさい。うみの みずには ろくじゅっしゅるい いじょうの ものが とけて いる',
    svg: `<path d="M20 90q30 -14 60 0t60 0t60 0t60 0t60 0V160H20Z" style="fill:${C.water}"/>${sun(260, 40, 14)}
      ${T(160, 130, '60しゅるい いじょう とけて いる', 'tx-w')}
      ${cap('うみにも いろいろ とけて いる')}`,
  };
  F['sd-look'] = {
    alt: 'とうめいな コップの みずに さとうを いれて みる。とけたら すこし なめて あまいか たしかめる',
    svg: `${cup(100, 100)}<path d="M90 60q10 20 -4 40t6 30M110 70q-8 20 4 40" style="stroke:#ffffff;stroke-width:3;fill:none;opacity:.9"/>${T(100, 166, 'もやもや', 'tx-s')}
      ${face(230, 90, 2, { mouth: 'smile', blush: true })}${T(230, 150, 'あまい！', 'tx-b')}
      ${cap('なめると あまい', 194)}`,
  };

  // ---------- てつぼう ----------
  const bar2 = (x, y, w = 200) => `<path d="M${x} ${y + 80}V${y}H${x + w}V${y + 80}" style="stroke:${IRON};stroke-width:8;fill:none;stroke-linecap:round"/>`;
  F['iron-bar-smell'] = {
    alt: 'てつぼうで あそんだ あと、てを かぐと てつくさい',
    svg: `${bar2(30, 40, 120)}${face(220, 90, 2, { mouth: 'sour' })}${hand(270, 110, 1)}${smell(276, 84, 1)}
      ${cap('どうして てつくさい？')}`,
  };
  F['ib-not-metal'] = {
    alt: 'てつ そのものは においが しない。てつを ひふに さわった ときの においは、ひとの からだの においの いっしゅ',
    svg: `<rect x="40" y="70" width="100" height="40" rx="6" style="fill:${IRON}"/>${T(90, 96, 'てつ', 'tx-w')}${ng(150, 70, 14)}${T(90, 140, 'てつは におわない', 'tx-s')}
      ${hand(230, 100, 1.6)}${smell(232, 50, 1)}${T(230, 160, 'からだの におい', 'tx-s')}
      ${cap('からだの においの なかま', 194)}`,
  };
  F['ib-sweat'] = {
    alt: 'ての あせが てつを すこし ずつ さびさせ、ちいさな てつの つぶが できる',
    svg: `<rect x="30" y="110" width="260" height="20" rx="6" style="fill:${IRON}"/>${hand(120, 76, 1.6)}${drop(150, 104, 0.8)}${drop(100, 106, 0.8)}
      ${[200, 220, 240].map((x, i) => dot(x, 96 - i * 8, 4, '#b5652c')).join('')}${T(240, 66, 'てつの つぶ', 'tx-s')}
      ${cap('あせが てつを とかす')}`,
  };
  F['ib-oil'] = {
    alt: 'ひふの あぶらが かわった ものを、てつの つぶが こわすと、キノコと きんぞくが まざったような においの ものが できる',
    svg: `${chip(60, 80, 'あぶら', C.pale, 28)}${T(110, 86, '＋', 'tx-b')}${dot(150, 80, 8, '#b5652c')}${T(150, 112, 'てつの つぶ', 'tx-s')}${A('M180 80H210')}${smell(250, 92, 1.4)}
      ${T(250, 120, 'キノコと', 'tx-s')}${T(250, 138, 'きんぞくの におい', 'tx-s')}
      ${cap('あぶらが こわれて におう', 192)}`,
  };
  F['ib-ion'] = {
    alt: 'てつの つぶを とかした みずを てに つけても おなじ においが した。べつの しゅるいの てつの つぶでは においが しない',
    svg: `${cup(90, 90, 60, 70, '#f6e0c8')}${smell(90, 44, 1)}${T(90, 150, 'この てつ：におう', 'tx-s')}${cup(230, 90, 60, 70, '#f0e8d0')}${ng(230, 44, 12)}${T(230, 150, 'べつの てつ：におわない', 'tx-s')}
      ${cap('てつの つぶの しゅるいで ちがう', 192)}`,
  };
  F['ib-blood'] = {
    alt: 'ちの なかにも てつが ある。ちを ひふに こすっても、にた きんぞくの においが する',
    svg: `${drop(90, 90, 4, C.red)}${T(90, 150, 'ちにも てつ', 'tx-s')}${A('M140 90H180')}${hand(240, 100, 1.4)}${smell(242, 54, 1)}
      ${cap('ちも おなじ におい')}`,
  };
  F['ib-why'] = {
    alt: 'てつの においを かぎわける ちからは、もとは ちの においを かぎわける ちからだったのかも しれない',
    svg: `${face(90, 90, 2.4)}<path d="M90 98l-2 6h4z" style="fill:${C.skinD}"/>${smell(150, 90, 1.2)}${drop(230, 90, 3, C.red)}${T(230, 150, 'ちの におい？', 'tx-s')}
      ${cap('むかしは やくに たった？')}`,
  };
  F['ib-look'] = {
    alt: 'てつぼうで あそんだ あと、てを かいで、せっけんで あらって もう いちど かぐ',
    svg: `${hand(70, 90, 1.6)}${smell(72, 42, 1)}${T(70, 150, 'あそんだ あと', 'tx-s')}${A('M110 90H140')}
      <rect x="150" y="70" width="40" height="26" rx="8" style="fill:#f4f0e0;stroke:${C.gray}"/>${[160, 176, 190].map((x, i) => `<circle cx="${x}" cy="${62 - i * 6}" r="5" style="fill:#ffffff;stroke:${C.waterL}"/>`).join('')}${A('M200 90H220')}${hand(260, 90, 1.6)}${T(260, 150, 'あらった あと', 'tx-s')}
      ${cap('においを くらべよう')}`,
  };

  // ---------- はなび ----------
  const burst = (x, y, r, col, n = 14) => Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `<path d="M${x + Math.cos(t) * r * 0.3} ${y + Math.sin(t) * r * 0.3}L${x + Math.cos(t) * r} ${y + Math.sin(t) * r}" style="stroke:${col};stroke-width:3;stroke-linecap:round"/><circle cx="${x + Math.cos(t) * r}" cy="${y + Math.sin(t) * r}" r="2.6" style="fill:${col}"/>`; }).join('');
  const COL = { red: '#e0504a', yellow: '#f2d23c', green: '#5cc46a', orange: '#f39a3c', gold: '#e3b44a', silver: '#e8eef2', purple: '#a77ad8', teal: '#4ab8b0' };
  F['fireworks-colors'] = {
    alt: 'よるの そらに、あか・みどり・きいろの はなびが ひらいて いる',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${burst(80, 70, 44, COL.red)}${burst(170, 56, 36, COL.green)}${burst(250, 84, 44, COL.yellow)}
      ${T(160, 192, 'どうして いろんな いろ？', 'tx')}`,
  };
  F['fw-flame'] = {
    alt: 'きんぞくを つよく ねっすると、しゅるいごとに きまった いろで ひかる',
    svg: `${[[70, COL.red, 'ストロンチウム'], [160, COL.yellow, 'ナトリウム'], [250, COL.green, 'バリウム']].map(([x, c, n]) => `<path d="M${x} 130Q${x - 24} 100 ${x} 50Q${x + 24} 100 ${x} 130Z" style="fill:${c}"/><rect x="${x - 20}" y="130" width="40" height="10" rx="3" style="fill:${IRON}"/>${T(x, 160, n, 'tx-s')}`).join('')}
      ${cap('きんぞくごとに きまった いろ', 194)}`,
  };
  F['fw-palette'] = {
    alt: 'あかは ストロンチウム、きいろは ナトリウム、みどりは バリウム、だいだいは カルシウム',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${[[50, COL.red, 'ストロンチウム'], [125, COL.yellow, 'ナトリウム'], [200, COL.green, 'バリウム'], [275, COL.orange, 'カルシウム']].map(([x, c, n], i) => `${burst(x, 60, 26, c, 10)}${WT(x, 112 + (i % 2) * 22, n)}`).join('')}
      ${T(160, 192, 'いろと きんぞく', 'tx')}`,
  };
  F['fw-gold'] = {
    alt: 'きんいろは チタン、ぎんはくしょくは アルミニウム、むらさきは ストロンチウムと どうを くみあわせる',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${[[60, COL.gold, 'チタン'], [160, COL.silver, 'アルミニウム'], [250, COL.purple, 'ストロンチウム＋どう']].map(([x, c, n], i) => `${burst(x, 62, 30, c, 12)}${WT(x, 124 + (i % 2) * 22, n)}`).join('')}
      ${T(160, 192, 'きん・ぎん・むらさき', 'tx')}`,
  };
  F['fw-blue'] = {
    alt: 'あざやかな あおは むずかしい。どうを つかっても あおみどりに なる ことが おおい',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${burst(90, 70, 40, '#3a6fe0')}${T(90, 136, 'あざやかな あお', 'tx-w')}<path d="M130 40l20 20M150 40l-20 20" style="stroke:${COL.red};stroke-width:3"/>
      ${burst(230, 70, 40, COL.teal)}${T(230, 136, 'あおみどりに なる', 'tx-w')}
      ${T(160, 192, 'あおは むずかしい', 'tx')}`,
  };
  F['fw-salt'] = {
    alt: 'きいろを だす ナトリウムは、りょうりに つかう しょくえんの なかにも ある',
    svg: `<rect x="50" y="60" width="50" height="80" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="56" y="48" width="38" height="14" rx="4" style="fill:${C.red}"/>${T(75, 106, 'しお', 'tx-s')}
      ${A('M120 100H160')}${box(176, 30, 120, 120, C.night)}${burst(236, 90, 40, COL.yellow)}${T(236, 166, 'ナトリウム', 'tx-s')}
      ${cap('しおの なかにも', 194)}`,
  };
  F['fw-look'] = {
    alt: 'てもち はなびは おとなと いっしょに、みずを いれた バケツを よういして、ひとや いえに むけない',
    svg: `${box(0, 0, 320, 170, C.night, 0)}${kid(90, 70, 1)}<path d="M114 110L150 80" style="stroke:${C.brown};stroke-width:3"/>${burst(156, 74, 16, COL.yellow, 10)}${adult(40, 50, 0.9)}
      <path d="M220 110h50l-6 40h-38z" style="fill:#7ea6c9"/><path d="M226 116h38" style="stroke:${C.waterL};stroke-width:6"/>${T(245, 166, 'みずの バケツ', 'tx-w')}
      ${T(160, 192, 'おとなと いっしょに', 'tx')}`,
  };

  // ---------- しょうぼうしゃ ----------
  const truck = (x, y, s = 1, col = FT, lamp = true) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-30" width="100" height="50" rx="6" style="fill:${col}"/><path d="M30 -20H56L70 0V20H30Z" style="fill:${col}"/><rect x="38" y="-14" width="18" height="14" rx="2" style="fill:#d6ecf5"/>
    <path d="M-64 -38H20" style="stroke:#c8c8c8;stroke-width:5"/>${lamp ? `<rect x="40" y="-30" width="14" height="8" rx="3" style="fill:#ff4040"/>` : ''}<circle cx="-46" cy="22" r="11" style="fill:#333"/><circle cx="46" cy="22" r="11" style="fill:#333"/><rect x="-60" y="-4" width="80" height="6" style="fill:#ffffff;opacity:.85"/></g>`;
  F['fire-truck-red'] = {
    alt: 'まっかな しょうぼうしゃ',
    svg: `${truck(150, 100, 1.4)}
      ${cap('どうして あかいの？')}`,
  };
  F['ft-rule'] = {
    alt: 'くにの きまり どうろうんそうしゃりょうの ほあんきじゅんで、しょうぼうしゃの いろは しゅいろと きめられて いる',
    svg: `<rect x="30" y="40" width="110" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M44 64h80M44 80h70M44 96h76" class="ln thin"/><rect x="44" y="110" width="40" height="22" rx="3" style="fill:${FT}"/>${T(110, 126, 'しゅいろ', 'tx-s')}
      ${truck(240, 100, 0.8)}
      ${cap('くにの きまりで しゅいろ')}`,
  };
  F['ft-ambulance'] = {
    alt: 'きゅうきゅうしゃは しろと きまって いる',
    svg: `${truck(90, 100, 0.8)}${T(90, 150, 'しょうぼうしゃ：しゅいろ', 'tx-s')}${truck(240, 100, 0.8, '#f4f6f8')}${T(240, 150, 'きゅうきゅうしゃ：しろ', 'tx-s')}
      ${cap('きゅうきゅうしゃは しろ')}`,
  };
  F['ft-import'] = {
    alt: 'よその くにから はいって きた じょうきポンプや しょうぼうしゃが あかかった',
    svg: `<path d="M30 130q20 -8 40 0t40 0t40 0" style="stroke:${C.water};stroke-width:4;fill:none"/><path d="M40 100H140L130 124H50Z" style="fill:${C.brown}"/><rect x="80" y="70" width="40" height="30" rx="4" style="fill:${FT}"/><path d="M108 70V54" style="stroke:#555;stroke-width:6"/>
      ${A('M160 96H190')}<rect x="200" y="70" width="70" height="36" rx="6" style="fill:${FT}"/><path d="M250 70V50" style="stroke:#555;stroke-width:8"/><circle cx="214" cy="110" r="10" style="fill:#333"/><circle cx="258" cy="110" r="10" style="fill:#333"/>${T(236, 146, 'じょうきポンプ', 'tx-s')}
      ${cap('よその くにから きた ものが あかかった', 192)}`,
  };
  F['ft-notice'] = {
    alt: 'あかは めだって ちゅういを ひく いろ。ほのおを おもわせて ひに きを つけようと おもわせる',
    svg: `${truck(90, 96, 0.8)}<path d="M50 50l-10 -10M130 50l10 -10M90 40V28" style="stroke:${C.yellow};stroke-width:3"/>${T(90, 150, 'めだつ', 'tx-s')}
      <path d="M240 130Q210 100 230 60Q240 80 250 70Q270 100 240 130Z" style="fill:${FT}"/><path d="M240 130Q226 112 238 92Q250 110 240 130Z" style="fill:${C.yellow}"/>${T(240, 150, 'ひを おもいだす', 'tx-s')}
      ${cap('めだって ひを おもわせる')}`,
  };
  F['ft-world'] = {
    alt: 'フランスや イギリスも あかが おおい。アメリカは しょうぼうきょくごとに いろが ちがう',
    svg: `${truck(70, 80, 0.55)}${T(70, 120, 'フランス', 'tx-s')}${truck(160, 80, 0.55)}${T(160, 120, 'イギリス', 'tx-s')}
      ${truck(250, 70, 0.4, '#e9e14a')}${truck(250, 110, 0.4, FT)}${T(250, 150, 'アメリカ：いろいろ', 'tx-s')}
      ${cap('せかいの しょうぼうしゃ')}`,
  };
  F['ft-look'] = {
    alt: 'しょうぼうしょの まえで、ほどうから しょうぼうしゃの いろを みる。でて くる ときは ちかづかない',
    svg: `<rect x="20" y="30" width="190" height="110" rx="4" style="fill:#e8e2d6"/>${truck(115, 106, 0.8)}<rect x="0" y="146" width="320" height="10" style="fill:#c8c0b0"/>${kid(260, 70, 0.9)}
      ${cap('ほどうから みよう', 190)}`,
  };

  // ---------- バス ----------
  const bus = (x, y, s = 1, tilt = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${tilt})"><rect x="-90" y="-46" width="180" height="70" rx="12" style="fill:#3f8fc9"/><rect x="-80" y="-38" width="120" height="26" rx="4" style="fill:#d6ecf5"/><rect x="52" y="-38" width="28" height="56" rx="3" style="fill:#d6ecf5;stroke:#ffffff"/>
    <circle cx="-56" cy="26" r="13" style="fill:#333"/><circle cx="56" cy="26" r="13" style="fill:#333"/></g>`;
  const puff = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[0, 0, 10], [14, -6, 8], [24, 4, 9], [10, 10, 7]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" style="fill:#ffffff;stroke:${AIR};stroke-width:2"/>`).join('')}</g>`;
  F['bus-air-brake'] = {
    alt: 'バスが とまると、くうきが でて「プシュー」と なる',
    svg: `${bus(140, 100, 1)}${puff(30, 130, 1)}${T(60, 40, 'プシュー', 'tx-b')}
      ${cap('なんの おと？')}`,
  };
  F['bs-air'] = {
    alt: 'おおきな バスは、ぎゅっと おしこめた くうきの ちからで ブレーキを うごかす',
    svg: `<rect x="30" y="60" width="90" height="50" rx="25" style="fill:#d0d6da;stroke:${C.gray};stroke-width:2"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${46 + (i % 6) * 12}" cy="${76 + Math.floor(i / 6) * 16}" r="4" style="fill:${AIR}"/>`).join('')}${T(75, 134, 'ぎゅっと くうき', 'tx-s')}
      ${A('M130 86H170')}<circle cx="230" cy="90" r="36" style="fill:#333"/><circle cx="230" cy="90" r="16" style="fill:#888"/><rect x="200" y="50" width="20" height="30" rx="4" style="fill:${C.red}"/>${T(230, 150, 'ブレーキ', 'tx-s')}
      ${cap('くうきの ちからで とめる')}`,
  };
  F['bs-park'] = {
    alt: 'とまって ながく「プシュー」と なるのは、とめておく ための ブレーキを かけた とき',
    svg: `${bus(130, 100, 0.9)}<rect x="250" y="40" width="10" height="100" style="fill:${C.gray}"/><circle cx="255" cy="40" r="16" style="fill:${C.blue}"/>${T(255, 45, 'バス', 'tx-w')}${puff(30, 128, 0.9)}${T(50, 40, 'プシュー', 'tx')}
      ${cap('とめておく ブレーキを かける')}`,
  };
  F['bs-spring'] = {
    alt: 'くうきが ぬけると、くうきで おしこめられて いた ばねが のびて、タイヤを とめる',
    svg: `${box(20, 40, 130, 100, '#eef4f8')}<path d="M40 90h10l6 -12l8 24l8 -24l8 24l8 -24l6 12h10" style="stroke:${C.gray};stroke-width:3;fill:none"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${50 + i * 14}" cy="62" r="4" style="fill:${AIR}"/>`).join('')}${T(85, 128, 'くうきで おさえる', 'tx-s')}
      ${A('M156 90H176')}${box(180, 40, 120, 100, '#eef4f8')}<path d="M192 90h6l8 -18l10 36l10 -36l10 36l10 -36l8 18h6" style="stroke:${C.gray};stroke-width:3;fill:none"/><circle cx="282" cy="90" r="12" style="fill:#333"/>${puff(200, 52, 0.6)}${T(240, 128, 'ばねが タイヤを とめる', 'tx-s')}
      ${cap('くうきが ぬけて ばねが のびる', 194)}`,
  };
  F['bs-pedal'] = {
    alt: 'はしって いる ときの みじかい「プシュ」は、ブレーキの ペダルから あしを はなして ゆるめる とき',
    svg: `<path d="M80 140L110 60" style="stroke:#555;stroke-width:8;stroke-linecap:round"/><rect x="96" y="44" width="40" height="18" rx="4" transform="rotate(20 116 53)" style="fill:#555"/><path d="M150 40Q190 20 200 60" style="stroke:${C.skin};stroke-width:16;fill:none;stroke-linecap:round"/>${A('M200 80L220 40')}
      ${puff(250, 110, 0.8)}${T(260, 150, 'プシュ', 'tx-b')}
      ${cap('ゆるめる ときに くうきを だす')}`,
  };
  F['bs-door'] = {
    alt: 'バスの ドアの あけしめや、のりおりの ときに しゃたいを かたむけるのにも くうきを つかう',
    svg: `${bus(110, 90, 0.8, -4)}<path d="M150 60V120" style="stroke:${C.yellow};stroke-width:3;stroke-dasharray:4 3"/>${puff(170, 140, 0.6)}
      ${T(250, 70, 'ドア', 'tx-s')}${T(250, 100, 'かたむける', 'tx-s')}${T(250, 130, 'くうきで うごく', 'tx-s')}
      ${cap('ドアも くうきで うごく')}`,
  };
  F['bs-look'] = {
    alt: 'バスの なかで いつ おとが するか きく。バスが とまるまで せきを たたない',
    svg: `<rect x="20" y="30" width="280" height="120" rx="14" style="fill:#e4eef6"/>${kid(110, 50, 1)}<rect x="80" y="104" width="60" height="30" rx="6" style="fill:#3f8fc9"/>
      ${T(220, 74, 'プシュー', 'tx')}${T(220, 110, 'とまるまで', 'tx-s')}${T(220, 128, 'すわって まつ', 'tx-s')}
      ${cap('おとを きいて みよう', 190)}`,
  };
  F['ib-coin'] = {
    alt: 'てつぼうの においと おなじ しくみで、10えんだまや かぎを さわった あとも きんぞくの においが する',
    svg: `<rect x="30" y="60" width="90" height="10" rx="5" style="fill:#9aa5a9"/>${T(75, 100, 'てつぼう', 'tx-s')}<circle cx="170" cy="70" r="24" style="fill:#c98a4a"/>${T(170, 76, '10', 'tx-s')}${T(170, 112, '10えんだま', 'tx-s')}<circle cx="252" cy="62" r="12" style="fill:none;stroke:#c9a24a;stroke-width:6"/><path d="M252 74V108M252 92H264M252 102H262" style="stroke:#c9a24a;stroke-width:6"/>${T(258, 130, 'かぎ', 'tx-s')}${sub('どれも てと きんぞくで できる におい', 186)}`,
  };
})();
