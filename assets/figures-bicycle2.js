// じてんしゃ（2）：きほん（どうして たおれないの？ たおれる ほうへ ハンドル、ジャイロと トレール、2011ねんの じっけん）と
// れきし（ドライスの き の のりもの → ペダル → まえの わが おおきい → チェーンの「あんぜんがた」、つくりばなし、にほんへ）。
// いろの やくそくは figures-bicycle.js と おなじ（ペダルがわ オレンジ、タイヤがわ あお、だいじな ところ あか）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const { bike, wheel, gear, chain, ground, speed } = window.AHA_BICYCLE;
  const { ok, ng, q, person } = window.AHA_CAR;
  const PED = '#e09d62', TIRE = '#6a98bd', RED = '#c9634e', INK = '#2a2924', WOOD = '#b0835a', GRAY = '#8c979b', GND = '#e6dcc4';
  const rad = d => (d * Math.PI) / 180;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const ln = (d, c = INK, w = 3, extra = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${extra}"/>`;
  const dash = (d, c = RED, w = 2) => ln(d, c, w, ';stroke-dasharray:5 4');
  const dot = (x, y, r = 4, c = RED) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c};stroke:${INK};stroke-width:1"/>`;
  const head = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#f0d9bd;stroke:${INK};stroke-width:1.2"/>`;
  const box = (x, y, w, h, c = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${c};stroke:${INK};stroke-width:1.4"/>`;
  const divider = (x) => `<path d="M${x} 16V186" style="stroke:#c8c2b4;stroke-width:1.5;stroke-dasharray:3 5"/>`;

  // うしろから みた じてんしゃと ひと（つちが ふれる ところ x,y、かたむき deg）
  const rear = (x, y, deg, c = TIRE) => `<g transform="rotate(${deg} ${x} ${y})">
      <rect x="${x - 5}" y="${y - 60}" width="10" height="60" rx="5" style="fill:${INK}"/>
      ${ln(`M${x - 22} ${y - 66}H${x + 22}`, INK, 3)}
      <path d="M${x - 12} ${y - 70}l2 -40h20l2 40Z" style="fill:${c};stroke:${INK};stroke-width:1.2"/>
      ${head(x, y - 122, 11)}
      <circle cx="${x}" cy="${y - 92}" r="4" style="fill:${RED}"/>
    </g>`;

  // ドライスの のりもの（うしろの じく x,y）
  const draisine = (x, y, s = 1, o = {}) => {
    const P = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
    return `${wheel(x, y, 26 * s, 10)}${wheel(x + 84 * s, y, 26 * s, 10)}
      ${ln(`M${P(-6, -30)}L${P(80, -30)}`, WOOD, 6 * s)}
      ${ln(`M${P(0, 0)}L${P(10, -30)}M${P(84, 0)}L${P(76, -30)}L${P(72, -46)}`, WOOD, 4 * s)}
      ${ln(`M${P(64, -46)}H${P(82, -46).split(' ')[0]}`, INK, 3 * s)}
      <path d="M${P(20, -34)}h${f1(24 * s)}" style="stroke:${INK};stroke-width:${f1(5 * s)};stroke-linecap:round"/>
      ${o.rider ? `${ln(`M${P(32, -38)}L${P(46, -78)}`, '#4f565b', 9 * s)}${head(x + 50 * s, y - 88 * s, 8 * s)}
        ${ln(`M${P(46, -74)}L${P(70, -50)}`, '#e8c9a6', 3.5 * s)}
        ${ln(`M${P(32, -36)}L${P(40, -14)}L${P(30, 24)}M${P(32, -36)}L${P(56, -16)}L${P(64, 24)}`, '#4f565b', 5 * s)}` : ''}`;
  };
  // ボーンシェーカー（うしろの じく x,y）
  const bone = (x, y, s = 1) => {
    const P = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
    return `${wheel(x, y, 22 * s, 10)}${wheel(x + 74 * s, y - 8 * s, 30 * s, 12)}
      ${ln(`M${P(0, 0)}L${P(26, -40)}H${P(66, -40).split(' ')[0]}L${P(74, -8)}`, WOOD, 4 * s)}
      ${ln(`M${P(66, -40)}l${f1(-4 * s)} ${f1(-10 * s)}h${f1(14 * s)}`, INK, 3 * s)}
      <path d="M${P(22, -44)}h${f1(16 * s)}" style="stroke:${INK};stroke-width:${f1(5 * s)};stroke-linecap:round"/>
      ${ln(`M${P(74, -8)}l${f1(9 * s)} ${f1(10 * s)}`, INK, 2.6 * s)}<circle cx="${f1(x + 83 * s)}" cy="${f1(y + 2 * s)}" r="${f1(3.4 * s)}" style="fill:${PED};stroke:${INK};stroke-width:1"/>`;
  };
  // オーディナリー（まえの じく x,y、まえの はんけい R）
  const ordinary = (x, y, R = 52, o = {}) => `${wheel(x, y, R, 16)}${wheel(x - R - 14, y + R - 13, 13, 8)}
      ${ln(`M${x - R - 14} ${y + R - 13}Q${x - R * 0.6} ${y - R * 0.6} ${x - 8} ${y - R - 6}L${x} ${y}`, WOOD, 4)}
      ${ln(`M${x - 8} ${y - R - 6}l14 -6M${x - 8} ${y - R - 6}l-14 -2`, INK, 3)}
      ${ln(`M${x} ${y}l10 9`, INK, 2.6)}<circle cx="${x + 10}" cy="${y + 9}" r="3.4" style="fill:${PED};stroke:${INK};stroke-width:1"/>
      ${o.rider ? `${ln(`M${x - 30} ${y - R - 8}L${x - 18} ${y - R - 40}`, '#4f565b', 9)}${head(x - 14, y - R - 50)}${ln(`M${x - 28} ${y - R - 8}L${x + 4} ${y - 20}`, '#4f565b', 5)}` : ''}`;

  // ================= きほん =================

  F['bicycle-basics'] = {
    alt: 'とまって いる じてんしゃは パタンと たおれる。はしって いる じてんしゃは まっすぐ たって すすむ',
    svg: `
      ${ground(160, 8, 154)}${ground(160, 166, 312)}
      <g transform="rotate(28 66 160)">${bike(30, 130, 0.95, { crank: 40 })}</g>
      ${A('M120 70q16 20 10 46')}
      ${T(80, 2, 'とまって いると', 'tx-s')}${T(80, 20, 'パタン', 'tx')}
      ${divider(160)}
      ${speed(198, 108)}
      ${bike(196, 130, 0.95, { rider: true, crank: 20, rot: 15 })}
      ${T(240, 2, 'はしって いると', 'tx-s')}${T(240, 20, 'たおれない', 'tx')}`,
    box: '0 -16 320 216',
  };

  F['bicycle-basics-law'] = {
    alt: 'ほうりつでは、じてんしゃは ペダルを ひとの ちからで まわして はしる、わが ふたつ いじょうの くるま',
    svg: `
      ${ground(192)}
      ${bike(150, 160, 1.1, { rider: true, crank: 70, shirt: TIRE })}
      ${ok(26, 18, 10)}${T(42, 23, 'ペダル（てで まわすのも）', 'tx-s', 'start')}
      ${ok(26, 44, 10)}${T(42, 49, 'ひとの ちからで うごかす', 'tx-s', 'start')}
      ${ok(26, 70, 10)}${T(42, 75, 'わが ふたつ いじょう', 'tx-s', 'start')}`,
    box: '0 0 320 204',
  };

  F['bicycle-basics-keisharyo'] = {
    alt: 'じてんしゃは どうろこうつうほうでは「けいしゃりょう」。じどうしゃと おなじ くるまの なかまで、しゃどうを はしるのが げんそく',
    svg: `
      <rect x="8" y="70" width="304" height="96" style="fill:#d8d4cc"/>
      <path d="M8 118H312" style="stroke:#fff;stroke-width:3;stroke-dasharray:18 12"/>
      <rect x="8" y="166" width="304" height="26" style="fill:#efe7d4"/><path class="ln thin" d="M8 166H312"/>
      ${T(40, 186, 'ほどう', 'tx-s')}
      <g transform="translate(62 106)"><rect x="0" y="-26" width="82" height="26" rx="8" class="blue"/><rect x="14" y="-40" width="48" height="18" rx="6" class="glass"/><circle cx="18" cy="2" r="9" class="coal"/><circle cx="64" cy="2" r="9" class="coal"/></g>
      ${bike(196, 152, 0.62, { rider: true, crank: 40 })}
      ${T(104, 50, 'じどうしゃ', 'tx-s')}${T(236, 50, 'じてんしゃ', 'tx-s')}
      ${T(160, 26, 'どちらも「くるま」の なかま', 'tx')}
      ${T(40, 146, 'しゃどう', 'tx-s', 'start')}`,
    box: '0 0 320 196',
  };

  F['bicycle-basics-steer'] = {
    alt: 'うしろから みた ところ。みぎへ たおれそうに なると、ハンドルを みぎへ きる。すると タイヤが からだの したへ もどって、まっすぐに もどる',
    svg: `
      <rect x="8" y="170" width="304" height="20" rx="4" style="fill:${GND}"/>
      ${rear(56, 170, 16)}
      ${T(56, 2, '① みぎへ', 'tx-s')}${T(56, 18, 'たおれそう', 'tx-s')}
      ${A('M98 110h20')}
      ${rear(160, 170, 10)}
      ${ln('M136 104q24 -14 48 0', RED, 3)}${A('M178 100l8 5')}
      ${T(160, 2, '② ハンドルを', 'tx-s')}${T(160, 18, 'みぎへ きる', 'tx-s')}
      ${A('M202 110h20')}
      ${rear(262, 170, 0)}
      ${T(262, 2, '③ タイヤが', 'tx-s')}${T(262, 18, 'からだの したへ', 'tx-s')}
      ${dash('M262 78V170', RED, 1.6)}`,
    box: '0 -16 320 212',
  };

  F['bicycle-basics-speed'] = {
    alt: 'ひとが のって いない じてんしゃが じぶんで たちなおるのは、じゅうぶん はやく はしって いる とき だけ。とまって いると たおれる',
    svg: `
      ${ground(160, 8, 154)}${ground(160, 166, 312)}
      <g transform="rotate(30 64 160)">${bike(28, 132, 0.95, { crank: 40 })}</g>
      ${ng(130, 40, 13)}${T(70, 36, 'とまって いる', 'tx-s')}
      ${divider(160)}
      ${speed(200, 112, 4)}
      ${bike(200, 132, 0.95, { crank: 20 })}
      ${ok(296, 40, 13)}${T(236, 30, 'じゅうぶん', 'tx-s')}${T(236, 46, 'はやいと', 'tx-s')}
      ${T(240, 188, 'ひとが のって いなくても', 'tx-s')}`,
  };

  F['bicycle-basics-gyro'] = {
    alt: 'まわって いる コマは たおれにくい。まわる タイヤにも、かたむいた ほうへ ハンドルを きる はたらきが ある。ながい あいだ、これが こたえだと おもわれて いた',
    svg: `
      <g transform="translate(76 110)">
        <path d="M-40 -10Q0 -34 40 -10Q0 14 -40 -10Z" class="yellow"/><path class="ln thin" d="M-40 -10Q0 -34 40 -10Q0 14 -40 -10Z"/>
        <path d="M-40 -10L0 46L40 -10" style="fill:${PED};stroke:${INK};stroke-width:1.4;stroke-linejoin:round"/>
        ${ln('M0 -30V-48', INK, 4)}
        <path class="arw" d="M-46 -32A50 18 0 0 1 46 -32"/>
      </g>
      ${T(76, 180, 'まわる コマ', 'tx-s')}
      ${divider(160)}
      <g transform="translate(240 100)">
        ${wheel(0, 0, 50, 12)}
        <path class="arw" d="M-38 -56A60 60 0 0 1 38 -56" style="stroke:${TIRE};stroke-width:3"/>
      </g>
      ${T(240, 180, 'まわる タイヤ', 'tx-s')}
      ${T(160, 24, 'まわる ものは たおれにくい？', 'tx-s')}`,
  };

  F['bicycle-basics-trail'] = {
    alt: 'ハンドルが まわる じくを じめんまで のばした てんより、まえの タイヤが じめんに ふれる てんの ほうが うしろに ある。その きょりが トレール。スーパーの カートの しゃりんと おなじ',
    svg: `
      ${ground(170, 8, 220)}
      ${wheel(110, 110, 60, 14)}
      ${ln('M88 18L110 110', INK, 5)}${ln('M84 8L92 26', INK, 7)}
      ${dash('M88 18L126 170', RED, 2.4)}
      ${dot(126, 170, 5)}${dot(110, 170, 5, TIRE)}
      ${ln('M110 180H126', RED, 3)}
      ${T(170, 150, 'トレール', 'tx-s', 'start')}${A('M170 152L124 176')}
      ${T(150, 40, 'ハンドルの じく', 'tx-s', 'start')}${A('M150 36L104 60')}
      ${T(14, 196, 'タイヤが ふれる てん', 'tx-s', 'start')}
      <g transform="translate(268 120)">
        <rect x="-36" y="-56" width="72" height="40" rx="4" style="fill:none;stroke:${GRAY};stroke-width:2"/>
        ${ln('M0 -16V0', INK, 3)}${dash('M0 -16V50', RED, 2)}
        <circle cx="10" cy="40" r="10" style="fill:${GRAY};stroke:${INK};stroke-width:1.4"/>${ln('M0 0L10 40', INK, 3)}
        ${T(0, 76, 'カートの くるま', 'tx-s')}
      </g>
      <path d="M232 176H312" class="ln thin"/>`,
    box: '0 0 320 204',
  };

  F['bicycle-basics-tms'] = {
    alt: '2011ねんの じっけんの じてんしゃ。ちいさな しゃりんの よこに はんたいに まわる えんばんを つけて ジャイロを けし、トレールも すこし マイナスに した',
    svg: `
      ${ground(160)}
      ${ln('M70 140L120 74H210L238 140', INK, 4)}${ln('M210 74L218 50h14', INK, 4)}
      <circle cx="70" cy="146" r="14" style="fill:none;stroke:${INK};stroke-width:4"/>
      <circle cx="238" cy="146" r="14" style="fill:none;stroke:${INK};stroke-width:4"/>
      <circle cx="70" cy="120" r="12" class="yellow"/><circle class="ln thin" cx="70" cy="120" r="12"/>
      <circle cx="238" cy="120" r="12" class="yellow"/><circle class="ln thin" cx="238" cy="120" r="12"/>
      <path class="arw" d="M52 146a18 18 0 0 1 18 -18" style="stroke:${TIRE}"/><path class="arw" d="M88 120a18 18 0 0 0 -18 -18" style="stroke:${RED}"/>
      <rect x="150" y="54" width="34" height="24" rx="4" class="gray"/>
      ${T(70, 40, 'はんたいに まわる', 'tx-s')}${T(70, 56, 'えんばん', 'tx-s')}${A('M70 62L70 104')}
      ${T(246, 30, 'トレール', 'tx-s')}${T(246, 46, 'すこし マイナス', 'tx-s')}
      ${T(160, 188, 'ジャイロも トレールも けした', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-basics-tms-push'] = {
    alt: 'ひとを のせずに よこから おしても、じっけんの じてんしゃは たおれる ほうへ ハンドルを きって たちなおった。じそく やく 8キロより はやい とき',
    svg: `
      <rect x="8" y="170" width="304" height="20" rx="4" style="fill:${GND}"/>
      ${A('M24 96h40')}${T(40, 84, 'ドン', 'tx-s')}
      <g transform="rotate(14 120 170)">
        <rect x="114" y="110" width="12" height="60" rx="6" style="fill:${INK}"/>${ln('M100 104H140', INK, 4)}
      </g>
      ${ln('M110 96q22 -14 40 0', RED, 3)}${A('M146 92l8 5')}
      ${A('M168 140h26')}
      <rect x="226" y="110" width="12" height="60" rx="6" style="fill:${INK}"/>${ln('M212 104H252', INK, 4)}
      ${ok(282, 60, 13)}
      ${T(120, 40, 'たおれる ほうへ', 'tx-s')}${T(120, 56, 'ハンドル', 'tx-s')}
      ${T(232, 40, 'たちなおる', 'tx-s')}
      ${T(160, 196, 'じそく やく 8キロより はやい とき', 'tx-s')}`,
    box: '0 0 320 204',
  };

  F['bicycle-basics-front-falls'] = {
    alt: 'たおれる とき、ハンドルと いっしょに まわる まえの ぶぶんの ほうが さきに たおれようと する。だから ハンドルが たおれる ほうへ まがる',
    svg: `
      <path d="M40 160H280" style="stroke:${GRAY};stroke-width:2;stroke-dasharray:4 4"/>
      ${ln('M60 160L160 160', INK, 4)}
      <g transform="rotate(-28 200 160)">${ln('M160 160L250 160', RED, 6)}<circle cx="250" cy="160" r="9" style="fill:${RED}"/></g>
      ${dot(160, 160, 6, '#fff')}
      <path class="arw" d="M262 156A90 90 0 0 0 250 116" style="stroke:${RED}"/>
      ${T(100, 186, 'うしろの ぶぶん', 'tx-s')}
      ${T(250, 70, 'まえの ぶぶんが', 'tx-s')}${T(250, 86, 'さきに たおれる', 'tx-s')}
      ${T(160, 30, 'うえから みた ところ', 'tx-s')}
      ${T(230, 196, '→ ハンドルが まがる', 'tx-s')}`,
    box: '0 0 320 204',
  };

  F['bicycle-basics-three'] = {
    alt: 'じてんしゃが たちなおる わけは、ジャイロ、トレール、おもさの ばしょの どれか ひとつ だけでは ない',
    svg: `
      ${box(14, 40, 92, 70)}${box(114, 40, 92, 70)}${box(214, 40, 92, 70)}
      ${wheel(60, 72, 20, 8)}<path class="arw" d="M42 48a24 24 0 0 1 36 0" style="stroke:${TIRE}"/>
      ${ln('M152 52L166 96', INK, 4)}${dash('M152 52L170 104', RED, 1.6)}<circle cx="160" cy="92" r="12" style="fill:none;stroke:${INK};stroke-width:3"/>
      <rect x="240" y="58" width="40" height="34" rx="4" class="gray"/>
      ${T(60, 130, 'ジャイロ', 'tx-s')}${T(160, 130, 'トレール', 'tx-s')}${T(260, 130, 'おもさの ばしょ', 'tx-s')}
      ${T(160, 170, 'どれか ひとつ だけでは ない', 'tx')}`,
    box: '0 0 320 190',
  };

  F['bicycle-basics-look'] = {
    alt: 'とめて ある じてんしゃを まよこから みる。ハンドルの じくの むきを じめんまで のばした てんと、まえの タイヤが じめんに ふれる てん、どちらが まえかを よそうしてから たしかめる。みるだけ',
    svg: `
      ${ground(168, 8, 312)}
      ${wheel(170, 112, 56, 14)}
      ${ln('M150 26L170 112', INK, 5)}${ln('M146 14L154 34', INK, 7)}${ln('M150 26L100 40', INK, 4)}
      ${dash('M150 26L184 168', RED, 2.4)}
      ${q(196, 140)}
      ${dot(184, 168, 4)}${dot(170, 168, 4, TIRE)}
      <g transform="translate(46 120)">
        <path class="white" d="M-20 0c8-12 32-12 40 0c-8 12-32 12-40 0Z"/><path class="ln thin" d="M-20 0c8-12 32-12 40 0c-8 12-32 12-40 0Z"/><circle class="coal" cx="0" cy="0" r="5"/>
      </g>
      ${T(46, 90, 'よこから', 'tx-s')}
      ${T(250, 40, 'どっちが まえ？', 'tx-s')}
      ${T(160, 194, 'さわらず みるだけ', 'tx-s')}`,
    box: '0 0 320 204',
  };

  // ================= れきし =================

  F['bicycle-history'] = {
    alt: 'じてんしゃの かたちの うつりかわり。あしで ける き の のりもの（1817ねん）、まえの タイヤに ペダル（1860ねんだい）、まえの タイヤが とても おおきい（1870ねんだい）、チェーンで うしろを まわす（1885ねん）',
    svg: `
      ${ground(150)}
      ${draisine(14, 130, 0.42)}${bone(86, 134, 0.5)}${ordinary(206, 116, 30)}${bike(256, 132, 0.4, { crank: 40 })}
      ${T(38, 176, '1817', 'tx-s')}${T(116, 176, '1860ねんだい', 'tx-s')}${T(196, 176, '1870ねんだい', 'tx-s')}${T(282, 176, '1885', 'tx-s')}
      ${T(160, 30, 'あしで ける → ペダル → おおきな わ → チェーン', 'tx-s')}`,
    box: '0 0 320 190',
  };

  F['bicycle-hist-drais'] = {
    alt: '1817ねん6がつ12にち、ドイツの マンハイムで、カール・ドライスが じぶんの のりものを みせた。シュヴェツィンゲンの ちかくまで おうふく やく 15キロを 1じかんで はしった',
    svg: `
      <circle cx="56" cy="110" r="14" class="yellow"/><circle class="ln thin" cx="56" cy="110" r="14"/>
      <circle cx="268" cy="110" r="14" class="yellow"/><circle class="ln thin" cx="268" cy="110" r="14"/>
      ${ln('M70 104Q162 70 254 104', TIRE, 3)}${ln('M254 116Q162 150 70 116', TIRE, 3)}${A('M240 100l14 4')}${A('M84 120l-14 -4')}
      ${T(56, 148, 'マンハイム', 'tx-s')}${T(268, 148, 'シュヴェツィンゲン', 'tx-s')}${T(268, 164, 'の ちかく', 'tx-s')}
      ${T(162, 62, 'おうふく やく 15キロ', 'tx-s')}${T(162, 172, '1じかん', 'tx')}
      ${T(160, 28, '1817ねん 6がつ 12にち', 'tx')}`,
    box: '0 0 320 186',
  };

  F['bicycle-hist-kick'] = {
    alt: 'ドライスの のりものは ぜんぶ き で できて いて、おもさは 22キロほど。サドルに またがり、ハンドルで むきを かえ、あしで じめんを けって すすんだ。ペダルは ない',
    svg: `
      ${ground(160)}
      ${draisine(78, 134, 1.25, { rider: true })}
      ${A('M60 180l40 -10')}${T(40, 192, 'あしで ける', 'tx-s', 'start')}
      ${T(268, 40, 'ハンドルで', 'tx-s')}${T(268, 56, 'むきを かえる', 'tx-s')}${A('M250 64L180 74')}
      ${T(36, 40, 'ぜんぶ き', 'tx-s', 'start')}${T(36, 56, '22キロほど', 'tx-s', 'start')}${A('M70 62L90 92')}`,
    box: '0 0 320 200',
  };

  F['bicycle-hist-privilege'] = {
    alt: '1818ねん1がつ12にち、ドライスは バーデンたいこうから 10ねんかんの とっけん（いまの とっきょの ような もの）を うけた',
    svg: `
      <path d="M90 30h150v130h-150Z" class="pale"/><path class="ln thin" d="M90 30h150v130h-150Z"/>
      <rect x="80" y="22" width="170" height="14" rx="7" class="brown"/><rect x="80" y="154" width="170" height="14" rx="7" class="brown"/>
      ${[56, 72, 88, 104].map(y => `<path d="M110 ${y}h110" style="stroke:${GRAY};stroke-width:2"/>`).join('')}
      <circle cx="210" cy="132" r="14" class="red"/>
      ${T(165, 186, '1818ねん 10ねんかんの とっけん', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-hist-tambora'] = {
    alt: '1815ねんの タンボラかざんの だいふんかで、1816ねんは なつの ない としに なった。うまの かわりの のりものを かんがえた と いう せつが あるが、たしかめられて いない',
    svg: `
      <path d="M14 150L54 80H74L114 150Z" class="brown"/><path class="ln thin" d="M14 150L54 80H74L114 150Z"/>
      <path d="M54 80q-14 -30 10 -40q4 -20 26 -12q20 -8 26 12" class="gray" opacity=".9"/>
      ${T(64, 172, '1815ねん ふんか', 'tx-s')}
      ${A('M120 110h22')}
      <circle cx="176" cy="94" r="18" class="gray"/><path d="M168 118l-4 10M178 118l-4 10M188 118l-4 10" style="stroke:${TIRE};stroke-width:2"/>
      ${T(178, 150, '1816ねん', 'tx-s')}${T(178, 166, 'なつの ない とし', 'tx-s')}
      ${A('M204 110h22')}
      <g transform="translate(262 104)">
        <ellipse cx="0" cy="4" rx="24" ry="11" class="brown"/>
        <path d="M18 0L28 -20L38 -16L30 4Z" class="brown"/><ellipse cx="36" cy="-20" rx="9" ry="5" class="brown"/>
        <path d="M-16 12v20M-8 12v20M10 12v20M18 12v20" style="stroke:${WOOD};stroke-width:4;stroke-linecap:round"/>
        <path d="M-24 0q-10 4 -8 16" style="fill:none;stroke:${WOOD};stroke-width:3"/>
      </g>
      ${q(286, 60)}
      ${T(270, 150, 'うまの かわり？', 'tx-s')}${T(270, 166, 'たしかでは ない', 'tx-s')}`,
    box: '0 0 320 184',
  };

  F['bicycle-hist-pedal'] = {
    alt: '1863ねん（1864ねんと する しりょうも ある）、パリで、まえの タイヤの じくに ペダルが ついた。つくったのが ミショーか ラルマンかは はっきり しない',
    svg: `
      ${ground(160)}
      ${bone(70, 140, 1.6)}
      <circle cx="203" cy="143" r="10" style="fill:none;stroke:${RED};stroke-width:3"/>
      ${A('M262 52L210 134')}${T(250, 40, 'まえの じくに ペダル', 'tx-s')}
      ${T(70, 34, '1863ねんごろ パリ', 'tx')}
      ${T(160, 188, 'ミショー？ ラルマン？', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-hist-boneshaker'] = {
    alt: 'き の スポークと てつの わの しゃりんで のりごこちが とても かたく、「ボーンシェーカー（ほねゆすり）」と あだなが ついた',
    svg: `
      <path d="M8 170q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t32 0V196H8Z" style="fill:${GND}"/>
      <circle cx="120" cy="100" r="66" style="fill:none;stroke:${GRAY};stroke-width:7"/>
      <circle cx="120" cy="100" r="60" style="fill:none;stroke:${WOOD};stroke-width:8"/>
      ${Array.from({ length: 10 }, (_, i) => { const a = rad(i * 36); return ln(`M120 100L${f1(120 + Math.cos(a) * 56)} ${f1(100 + Math.sin(a) * 56)}`, WOOD, 4); }).join('')}
      <circle cx="120" cy="100" r="9" style="fill:${WOOD};stroke:${INK};stroke-width:1.2"/>
      ${T(236, 50, 'てつの わ', 'tx-s')}${A('M228 56L184 78')}
      ${T(264, 104, 'き の スポーク', 'tx-s')}${A('M224 108L160 110')}
      ${T(250, 150, 'ガタガタ', 'tx')}`,
    box: '0 0 320 200',
  };

  F['bicycle-hist-bigwheel'] = {
    alt: 'ペダルが まえの タイヤに じかに ついて いると、ペダル 1かいてんで タイヤも 1かいてん。タイヤが おおきいほど 1かい こぐたびに とおくまで すすむ',
    svg: `
      ${wheel(56, 70, 26, 8)}${dot(56, 70, 4, PED)}
      ${ln('M30 112H194', TIRE, 5)}${A('M186 112h12')}
      ${T(214, 117, 'ちいさい わ', 'tx-s', 'start')}
      ${wheel(70, 150, 44, 12)}${dot(70, 150, 4, PED)}
      <path d="M26 200" />
      ${ln('M26 200H302', RED, 5)}${A('M294 200h12')}
      ${T(160, 188, 'おおきい わ', 'tx-s')}
      ${T(200, 40, 'ペダル 1かいてんで', 'tx-s')}${T(200, 56, 'すすむ ながさ', 'tx-s')}`,
    box: '0 0 320 212',
  };

  F['bicycle-hist-header'] = {
    alt: 'オーディナリーは のる ひとの じゅうしんが おおきな まえの タイヤの すぐ うしろに ある。みちの ちいさな でっぱりで、ハンドルの うえを こえて あたまから おちた。これを ヘッダーと よんだ',
    svg: `
      ${ground(168)}
      ${ordinary(150, 114, 52, { rider: true })}
      <path d="M200 168q8 -14 18 0Z" class="gray"/>
      ${A('M150 34q50 -20 90 20')}
      ${dot(136, 58, 5)}${T(50, 60, 'じゅうしん', 'tx-s')}${A('M80 60h48')}
      ${T(270, 100, 'あたまから', 'tx-s')}${T(270, 116, 'おちる', 'tx-s')}
      ${T(212, 190, 'でっぱり', 'tx-s')}`,
    box: '0 0 320 200',
  };

  F['bicycle-hist-rover'] = {
    alt: '1885ねん、ジョン・ケンプ・スターレーの ローバー あんぜんがた じてんしゃ。チェーンで うしろの タイヤを まわすので、ふたつの タイヤを おなじ おおきさに できた',
    svg: `
      ${ground(160)}
      ${bike(80, 130, 1.4, { crank: 40, color: '#4f565b' })}
      ${chain(136, 135.6, 12.6, 80, 130, 7, PED, 4)}
      ${T(100, 190, 'チェーン', 'tx-s')}${A('M104 178L108 140')}
      ${T(60, 40, 'おなじ', 'tx-s')}${T(60, 56, 'おおきさ', 'tx-s')}
      ${ln('M80 82V110', RED, 2)}${ln('M209 82V110', RED, 2)}
      ${T(230, 34, '1885ねん ローバー', 'tx')}`,
    box: '0 0 320 200',
  };

  F['bicycle-hist-dunlop'] = {
    alt: '1888ねん、ジョン・ボイド・ダンロップが くうきの はいった タイヤを だした',
    svg: `
      <g transform="translate(90 100)">
        <circle r="56" style="fill:none;stroke:${INK};stroke-width:12"/>
        ${T(0, 92, 'かたい わ', 'tx-s')}
      </g>
      ${A('M154 100h20')}
      <g transform="translate(240 100)">
        <circle r="56" style="fill:none;stroke:${INK};stroke-width:20"/>
        <circle r="56" style="fill:none;stroke:#cde2e8;stroke-width:12"/>
        <circle r="44" style="fill:none;stroke:${GRAY};stroke-width:3"/>
        ${T(0, 5, 'くうき', 'tx-s')}
        ${T(0, 92, 'くうきの タイヤ', 'tx-s')}
      </g>
      ${T(240, 24, '1888ねん', 'tx')}`,
    box: '0 0 320 200',
  };

  F['bicycle-hist-timeline'] = (window.AHA_TIMELINE || (() => ({ svg: '' })))([
    { y: '1817ねん', t: 'ドライス', t2: 'あしで ける き の にりんしゃ', c: 'brown' },
    { y: '1818ねん', t: '10ねんかんの とっけん', c: 'brown' },
    { y: '1863ねん', t: 'ミショー・ラルマン', t2: 'まえの タイヤに ペダル', c: 'orange' },
    { y: '1871ねん', t: 'J・スターレー', t2: 'まえの わが おおきい アリエル', c: 'orange' },
    { y: '1885ねん', t: 'J・K・スターレー', t2: 'チェーンで うしろを まわす', c: 'blue' },
    { y: '1888ねん', t: 'ダンロップ', t2: 'くうきの はいった タイヤ', c: 'blue' },
    { y: '1921ねん', t: 'しまの しょうざぶろう', t2: 'さかいで てっこうじょ', c: 'green' },
  ], 'じてんしゃを すこしずつ いまの かたちに した ひとたち。1817ねん ドライス、1818ねん とっけん、1863ねん ミショーと ラルマンの ペダル、1871ねん スターレーの アリエル、1885ねん ローバー、1888ねん ダンロップの タイヤ、1921ねん しまの てっこうじょ');

  F['bicycle-hist-leonardo'] = {
    alt: 'レオナルド・ダ・ヴィンチの しゅこうの なかの じてんしゃの スケッチは、ダ・ヴィンチが かいた ものでは ない。1961ねんには まだ なかった',
    svg: `
      <path d="M40 24h150v150h-150Z" class="pale"/><path class="ln thin" d="M40 24h150v150h-150Z"/>
      ${[44, 58, 72].map(y => `<path d="M56 ${y}h118" style="stroke:${GRAY};stroke-width:1.6"/>`).join('')}
      <g opacity=".85">${wheel(84, 130, 20, 8)}${wheel(146, 130, 20, 8)}${ln('M84 130L104 104H130L146 130', WOOD, 3)}</g>
      ${ng(196, 40, 14)}
      ${T(260, 70, 'ダ・ヴィンチの', 'tx-s')}${T(260, 86, 'え では ない', 'tx-s')}
      ${T(260, 130, '1961ねんには', 'tx-s')}${T(260, 146, 'まだ なかった', 'tx-s')}`,
    box: '0 0 320 196',
  };

  F['bicycle-hist-sivrac'] = {
    alt: '1791ねんに シヴラックはくしゃくが き の にりんしゃに のった、と いう はなしは あとから かかれた。ほんとうは、シエヴラックと いう ひとが 1817ねんに よんりんの ばしゃの ゆにゅうを ゆるされて いただけ',
    svg: `
      ${box(14, 30, 140, 120, '#fbf6ea')}
      ${wheel(50, 108, 18, 8)}${wheel(118, 108, 18, 8)}${ln('M50 108L60 86H108L118 108', WOOD, 3)}
      ${T(84, 54, '1791ねん？', 'tx-s')}
      ${ng(146, 34, 13)}
      ${T(84, 170, 'つくりばなし', 'tx-s')}
      ${box(166, 30, 140, 120, '#fbf6ea')}
      <rect x="196" y="70" width="80" height="34" rx="6" class="brown"/>
      ${wheel(202, 112, 10, 8)}${wheel(226, 112, 10, 8)}${wheel(248, 112, 10, 8)}${wheel(272, 112, 10, 8)}
      ${T(236, 54, '1817ねん', 'tx-s')}
      ${ok(298, 34, 13)}
      ${T(236, 170, 'よんりんの ばしゃ', 'tx-s')}`,
    box: '0 0 320 186',
  };

  F['bicycle-hist-japan'] = {
    alt: 'にほんの じてんしゃの いちばん ふるい きろくは、1865ねんの ほんに のった「じりんしゃ」と いう さんりんしゃの え。1870ねんと 1872ねんには おおさかふが とりしまりの きまりを だした',
    svg: `
      <path d="M20 40h120v120h-120Z" class="pale"/><path class="ln thin" d="M20 40h120v120h-120Z"/><path class="ln thin" d="M80 40v120"/>
      ${wheel(56, 120, 14, 6)}${wheel(104, 124, 10, 6)}${wheel(112, 124, 10, 6)}${ln('M56 120L80 96H104L108 124', WOOD, 3)}
      ${T(80, 26, '1865ねん', 'tx')}${T(80, 180, '「じりんしゃ」', 'tx-s')}
      ${A('M150 100h20')}
      <path d="M186 50h114v100h-114Z" class="white"/><path class="ln thin" d="M186 50h114v100h-114Z"/>
      ${[76, 92, 108].map(y => `<path d="M200 ${y}h86" style="stroke:${GRAY};stroke-width:1.6"/>`).join('')}
      <circle cx="270" cy="130" r="10" class="red"/>
      ${T(243, 36, '1870・1872ねん', 'tx-s')}${T(243, 170, 'おおさかの きまり', 'tx-s')}`,
    box: '0 0 320 190',
  };

  F['bicycle-hist-shimano'] = {
    alt: '1871ねん、よこはまの ぬまたが き の さんりんしゃを つくった。たくさん つくられ つかわれたのは だいいちじ せかいたいせんの あと。1921ねん、しまの しょうざぶろうが さかいで てっこうじょを はじめ、つぎの としから フリーホイールを つくった',
    svg: `
      <path d="M20 100H300" style="stroke:${INK};stroke-width:2.4"/>${A('M290 100h14')}
      ${[[50, '1871ねん', 'さんりんしゃ'], [160, 'たいせんの あと', 'たくさん'], [262, '1921ねん', 'さかい']].map(([x, a, b]) => `<circle cx="${x}" cy="100" r="7" class="yellow"/><circle class="ln thin" cx="${x}" cy="100" r="7"/>${T(x, 132, a, 'tx-s')}${T(x, 148, b, 'tx-s')}`).join('')}
      ${wheel(36, 62, 12, 6)}${wheel(62, 66, 8, 6)}${ln('M36 62L50 46H60L62 66', WOOD, 3)}
      ${[0, 1, 2].map(i => `<g transform="translate(${130 + i * 22} 0)">${wheel(6, 66, 8, 6)}${wheel(24, 66, 8, 6)}</g>`).join('')}
      ${gear(262, 60, 20, 16, PED)}
      ${T(262, 180, 'フリーホイール', 'tx-s')}`,
    box: '0 0 320 192',
  };

  F['bicycle-hist-look'] = {
    alt: 'とめて ある じてんしゃを よこから みて、ペダルの はぐるまから チェーンを たどり、うしろの タイヤまで いくか みる。まえと うしろの タイヤの おおきさも くらべる。さんりんしゃが あれば、ペダルが どの タイヤに ついて いるか くらべる。みるだけ',
    svg: `
      ${ground(150, 8, 196)}${ground(150, 206, 312)}
      ${bike(36, 124, 1.15, { crank: 40 })}
      ${chain(82, 128.6, 10.4, 36, 124, 5.8, RED, 4)}
      ${T(102, 30, 'チェーンを たどる', 'tx-s')}${T(102, 176, 'まえと うしろ おなじ？', 'tx-s')}
      ${wheel(236, 130, 12, 6)}${wheel(286, 130, 12, 6)}${wheel(262, 120, 22, 8)}
      ${ln('M236 130L248 96H262L262 120', '#c9634e', 3)}${dot(262, 120, 4, PED)}
      ${T(262, 70, 'さんりんしゃの', 'tx-s')}${T(262, 86, 'ペダルは どこ？', 'tx-s')}
      ${T(260, 176, 'みるだけ', 'tx-s')}`,
    box: '0 0 320 190',
  };
})();
