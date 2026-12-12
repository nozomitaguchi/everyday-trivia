// しびれ（2）：きほん（にぶい・ジンジン・ちからが はいらない、からだの なかの みち、いとの ふとさと はやさ）と、
// ひじを ぶつけると ゆびまで ビリッと する わけ（しゃっこつ しんけい）。
// 色の約束：しんけい＝きいろ、ジンジン＝むらさきの ぎざぎざ、ち＝あか、ほね＝うすき、ふく＝みどり。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const C = { skin: '#f3d9c2', hair: '#4a3b30', top: '#2e8a63', pants: '#4f6d8a', blood: '#c9634e', nerve: '#e5b844', nerveL: '#a8862a', zap: '#8f83bf', bone: '#f0e2b0', mat: '#e9dcb8', desk: '#b0835a' };
  const ln = d => `<path class="ln thin" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const zap = (x, y, s = 1) => `<path d="M${x} ${y}l${4 * s} ${-6 * s}l${3 * s} ${6 * s}l${4 * s} ${-6 * s}l${3 * s} ${6 * s}" style="fill:none;stroke:${C.zap};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const nerve = (d, w = 3.2) => `<path d="${d}" style="fill:none;stroke:${C.nerveL};stroke-width:${w + 1.6};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${C.nerve};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const head = (x, y, r = 18) => `<g transform="translate(${x} ${y})">
    <circle r="${r}" style="fill:${C.skin}"/><circle class="ln thin" r="${r}"/>
    <path d="M${-r} ${-r * 0.1}Q${-r * 1.1} ${-r * 1.15} 0 ${-r * 1.1}Q${r * 0.85} ${-r * 1.1} ${r * 0.95} ${-r * 0.4}Q${r * 0.3} ${-r * 0.75} ${-r * 0.25} ${-r * 0.5}Q${-r * 0.5} ${-r * 0.1} ${-r} ${-r * 0.1}Z" style="fill:${C.hair}"/>
    <circle cx="${-r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/><circle cx="${r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/>
    <path d="M${-r * 0.25} ${r * 0.45}q${r * 0.25} ${r * 0.18} ${r * 0.5} 0" style="fill:none;stroke:#b36a5e;stroke-width:1.5"/></g>`;
  // まえむきの こども（うえはんしん）。x,y は こしの まんなか
  const bust = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${shape('M-26 0Q-30 -46 -18 -62H18Q30 -46 26 0Z', C.top)}${head(0, -80, 18)}</g>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0Q0 -11 14 0Q0 11 -14 0Z" style="fill:#fff"/>${ln('M-14 0Q0 -11 14 0Q0 11 -14 0Z')}<circle r="5" style="fill:#6a98bd"/><circle r="2.2" class="coal"/></g>`;
  const clock = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#fff"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${ln(`M${x} ${y}V${y - r * 0.7}M${x} ${y}L${x + r * 0.5} ${y + r * 0.2}`)}`;

  // てのひら（ひだりて・てのひらがわ）。x,y は てくびの まんなか。hl: ぬる ゆび
  const hand = (x, y, s = 1, o = {}) => {
    const { hl = false, zapOn = false } = o;
    const fingers = [
      { x: -26, y: -40, w: 13, h: 34, r: -32 }, // おやゆび
      { x: -15, y: -62, w: 12, h: 40, r: -8 },
      { x: -1, y: -66, w: 12, h: 44, r: 0 },
      { x: 13, y: -62, w: 12, h: 40, r: 6 }, // くすりゆび
      { x: 26, y: -54, w: 11, h: 32, r: 14 }, // こゆび
    ];
    const f = fingers.map((g, i) => `<rect x="${g.x - g.w / 2}" y="${g.y}" width="${g.w}" height="${g.h}" rx="${g.w / 2}" transform="rotate(${g.r} ${g.x} ${g.y + g.h})" style="fill:${C.skin}"/><rect class="ln thin" x="${g.x - g.w / 2}" y="${g.y}" width="${g.w}" height="${g.h}" rx="${g.w / 2}" transform="rotate(${g.r} ${g.x} ${g.y + g.h})"/>`).join('');
    const palm = `<path d="M-24 0Q-30 -26 -20 -34H32Q38 -22 30 0Z" style="fill:${C.skin}"/>`;
    const hlz = hl ? `<g opacity="0.75">
      <rect x="${26 - 5.5}" y="-54" width="11" height="32" rx="5.5" transform="rotate(14 26 -22)" style="fill:${C.zap}"/>
      <rect x="${13}" y="-62" width="6" height="40" rx="3" transform="rotate(6 13 -22)" style="fill:${C.zap}"/>
      <path d="M16 -34H32Q38 -22 30 0H16Z" style="fill:${C.zap}"/></g>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${f}${palm}${hlz}${ln('M-24 0Q-30 -26 -20 -34M32 -34Q38 -22 30 0')}
      ${zapOn ? zap(38, -60, 0.9) + zap(42, -44, 0.8) : ''}</g>`;
  };
  // まげた うで（よこから、ひじが した）。x,y は ひじの さき
  const armBent = (x, y, s = 1, o = {}) => {
    const { show = true, sleeve = true } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${shape('M-8 -110L-22 -4Q-22 10 -8 12L10 10Q18 6 16 -4L18 -110Z', sleeve ? C.top : C.skin)}
      ${shape('M-12 -4Q-14 10 0 12L104 -40Q114 -48 106 -58Q98 -64 90 -58L-8 -18Z', C.skin)}
      ${shape('M100 -60Q112 -78 128 -74Q136 -66 126 -54L108 -44Z', C.skin)}
      ${show ? `<ellipse cx="2" cy="-6" rx="9" ry="7" style="fill:${C.bone}"/><ellipse class="ln thin" cx="2" cy="-6" rx="9" ry="7"/>${nerve('M6 -110L8 -18Q8 2 20 -2L104 -48', 3)}` : ''}</g>`;
  };

  // ---------- きほん ----------
  F['numb-basics'] = {
    alt: 'しびれには、さわっても わからない「にぶい」と、なにも しなくても「ジンジン」の 2つの かんじが ある',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      ${bust(80, 140, 0.9)}${bust(240, 140, 0.9)}
      <circle cx="80" cy="100" r="14" style="fill:none;stroke:#7a786f;stroke-width:1.6;stroke-dasharray:3 3"/>${T(80, 105, '？', 'tx-b')}
      ${zap(222, 96)}${zap(240, 84, 0.9)}${zap(236, 108, 0.9)}
      ${T(80, 30, 'にぶい', 'tx-b')}${T(240, 30, 'ジンジン', 'tx-b')}
      ${T(80, 174, 'さわっても よく わからない', 'tx-s')}${T(240, 174, 'なにも しなくても ビリビリ', 'tx-s')}`,
  };
  F['nb-three-kinds'] = {
    alt: 'ひとが「しびれ」と いう ときの なかみは 3つ。さわっても かんじが にぶい、なにも しなくても ジンジン する、てあしに ちからが はいりにくい',
    box: '0 0 320 170',
    svg: `${[0, 1, 2].map(i => panel(4 + i * 106, 6, 100, 130)).join('')}
      ${hand(54, 112, 0.9)}<path d="M30 40l10 -8M30 32l10 8" style="stroke:#7a786f;stroke-width:2"/>${T(76, 40, '？', 'tx-b')}
      ${hand(160, 112, 0.9, { zapOn: true })}
      ${hand(266, 112, 0.9)}<path d="M250 32v28" class="arw"/>${T(286, 40, 'ふにゃ', 'tx-s')}
      ${T(54, 154, 'にぶい', 'tx')}${T(160, 154, 'ジンジン', 'tx')}${T(266, 154, 'ちからが でない', 'tx-s')}`,
  };
  F['nb-less-more'] = {
    alt: 'にぶいのは、あいずが とどかなくて かんじが へる こと。ジンジンは、しんけいが かってに あいずを だして、ないはずの かんじが ふえる こと',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 74)}${panel(4, 94, 312, 74)}
      ${nerve('M24 44H140')}<path d="M150 34v20" style="stroke:#c9634e;stroke-width:4;stroke-linecap:round"/>${nerve('M160 44H230', 3)}
      ${[0, 1].map(i => `<circle cx="${50 + i * 40}" cy="44" r="6" style="fill:${C.zap}"/>`).join('')}
      ${T(270, 40, 'とどかない', 'tx-s')}${T(270, 56, '＝ へる', 'tx')}${T(24, 24, 'にぶい', 'tx', 'start')}
      ${nerve('M24 132H230')}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${60 + i * 34}" cy="132" r="6" style="fill:${C.zap}"/>`).join('')}
      ${zap(120, 120)}${zap(170, 120)}
      ${T(270, 128, 'かってに でる', 'tx-s')}${T(270, 144, '＝ ふえる', 'tx')}${T(24, 112, 'ジンジン', 'tx', 'start')}`,
  };
  F['nb-pathway'] = {
    alt: 'あしの ゆびで かんじた ことは、あしの しんけいを のぼり、せなかの なかの せきずいを とおって、あたまの のうまで はこばれる',
    box: '0 0 320 230',
    svg: `
      ${shape('M140 30Q160 4 186 18Q204 34 194 58Q186 74 164 72Q140 66 140 30Z', C.skin)}
      <path d="M150 34Q164 22 182 30Q190 42 180 54Q166 60 154 50Z" style="fill:#e3aab2"/>${ln('M150 34Q164 22 182 30Q190 42 180 54Q166 60 154 50Z')}
      ${shape('M148 72H184L190 140H142Z', C.top)}
      ${shape('M146 140H166L160 214H146Z', C.pants)}${shape('M168 140H188L190 214H174Z', C.pants)}
      ${shape('M144 214H162L166 222H138Z', C.skin)}
      ${nerve('M166 58V136Q166 150 158 160L154 218', 3)}
      <circle cx="152" cy="218" r="5" style="fill:${C.zap}"/>
      ${T(236, 216, '① ゆびで かんじる', 'tx-s', 'start')}${A('M232 212H170')}
      ${T(236, 178, '② あしの しんけい', 'tx-s', 'start')}${A('M232 174H164')}
      ${T(236, 110, '③ せきずい', 'tx-s', 'start')}${A('M232 106H172')}
      ${T(236, 40, '④ のう', 'tx-s', 'start')}${A('M232 36H194')}
      ${T(60, 120, 'したから うえへ', 'tx-s')}<path d="M60 200V60" class="arw"/>`,
  };
  F['numb-nb-where'] = {
    alt: 'しびれの げんいんは、てあしの しんけい、せきずい、のうの どこでも おこりうる。せいざの しびれは てあしの しんけいが おされた もの',
    box: '0 0 320 160',
    svg: `${[0, 1, 2].map(i => panel(4 + i * 106, 6, 100, 120, i === 0 ? '#f0e2b0' : '#ffffff')).join('')}
      ${nerve('M26 70H86', 3)}<path d="M50 54v32M62 54v32" style="stroke:#7a786f;stroke-width:3"/>
      <rect x="146" y="34" width="28" height="74" rx="10" style="fill:${C.bone}"/>${ln('M146 44H174M146 60H174M146 76H174M146 92H174')}${nerve('M160 30V112', 3)}
      <path d="M240 72Q236 40 266 36Q296 40 292 72Q288 92 266 92Q244 92 240 72Z" style="fill:#e3aab2"/>${ln('M240 72Q236 40 266 36Q296 40 292 72Q288 92 266 92Q244 92 240 72Z')}
      ${T(56, 30, 'てあし', 'tx')}${T(160, 26, 'せきずい', 'tx')}${T(266, 26, 'のう', 'tx')}
      ${T(56, 112, 'せいざは ここ', 'tx-k')}
      ${T(160, 148, 'どこが じゃまされても しびれる', 'tx-s')}`,
  };
  F['nb-fiber-table'] = {
    alt: 'しんけいの いとの ふとさと はやさ。さわった かんじを はこぶ いとは ふとくて はやい。いたい・あつい つめたいを はこぶ いとは ほそくて おそい',
    box: '0 0 320 190',
    svg: `${panel(4, 6, 312, 170)}
      ${[
        { y: 40, w: 12, t: 'さわる（エーベータ）', v: '35〜75メートル' },
        { y: 92, w: 6, t: 'いたい・あつい つめたい', v: '5〜30メートル' },
        { y: 144, w: 2, t: 'いたい・かゆい（シー）', v: '0.5〜2メートル' },
      ].map(r => `<path d="M20 ${r.y}H150" style="stroke:${C.nerveL};stroke-width:${r.w + 1.4};stroke-linecap:round"/><path d="M20 ${r.y}H150" style="stroke:${C.nerve};stroke-width:${r.w};stroke-linecap:round"/>
        ${T(20, r.y - 12, r.t, 'tx-s', 'start')}${T(300, r.y + 5, r.v, 'tx', 'end')}`).join('')}
      ${T(300, 26, '1びょうに すすむ', 'tx-s', 'end')}`,
  };
  F['nb-speed-race'] = {
    alt: 'いちばん ふとい いとは レーシングカーなみの 1びょうに 100メートル いじょう。いちばん ほそい いとは あるくくらいの 1びょうに 1メートル',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 72)}${panel(4, 90, 312, 72)}
      <g transform="translate(10 14) scale(0.72)"><path d="M40 54Q44 40 70 38H110Q128 40 138 54Z" style="fill:#c9634e"/>${ln('M40 54Q44 40 70 38H110Q128 40 138 54Z')}
      <circle cx="62" cy="56" r="8" class="coal"/><circle cx="118" cy="56" r="8" class="coal"/></g>
      ${[0, 1, 2].map(i => `<path d="M${14 + i * 4} ${42 + i * 6}h18" style="stroke:#7a786f;stroke-width:1.5"/>`).join('')}
      ${T(300, 40, 'ふとい いと', 'tx', 'end')}${T(300, 60, '1びょうに 100メートル いじょう', 'tx-s', 'end')}
      ${bust(60, 146, 0.6)}<path d="M52 146v8M68 146v8" style="stroke:${C.pants};stroke-width:5;stroke-linecap:round"/>
      ${T(300, 124, 'ほそい いと', 'tx', 'end')}${T(300, 144, '1びょうに やく 1メートル', 'tx-s', 'end')}`,
  };
  F['nb-roadblock'] = {
    alt: 'しんけいが ずっと おされると、あいずの みちが とおせんぼ されて、かんじが なくなる。おす ものが なくなると、しんけいが めを さまして ジンジン する',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      ${nerve('M16 90H144')}<rect x="66" y="50" width="28" height="34" rx="4" style="fill:#7a786f"/>${A('M80 24V46')}
      ${[0, 1].map(i => `<circle cx="${28 + i * 18}" cy="90" r="5" style="fill:${C.zap}"/>`).join('')}
      <rect x="96" y="78" width="10" height="24" rx="2" style="fill:#c9634e"/>${ln('M96 78h10v24h-10Z')}
      ${nerve('M176 90H304')}
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${190 + i * 26}" cy="90" r="5" style="fill:${C.zap}"/>`).join('')}
      ${zap(214, 66)}${zap(254, 66)}
      ${T(80, 130, 'とおせんぼ', 'tx')}${T(80, 148, '＝ にぶい', 'tx-s')}
      ${T(240, 130, 'めを さます', 'tx')}${T(240, 148, '＝ ジンジン', 'tx-s')}
      ${T(160, 176, 'おされる → はなれる', 'tx-s')}`,
  };
  F['nb-temporary'] = {
    alt: 'げんいんが はっきり して いて、すぐ きえる しびれ（せいざ、ほおづえ、ひじを ぶつけた）は、ちの めぐりが いちじてきに わるく なった もの',
    box: '0 0 320 160',
    svg: `${[0, 1, 2].map(i => panel(4 + i * 106, 6, 100, 104)).join('')}
      <path d="M22 86H86" style="stroke:${C.mat};stroke-width:6"/>${shape('M30 84Q28 70 40 70H78V84Z', C.pants)}${zap(36, 62, 0.8)}
      ${bust(160, 96, 0.55)}${shape('M168 72Q182 70 184 88H172Z', C.skin)}${zap(186, 58, 0.8)}
      ${armBent(250, 92, 0.42, { show: false })}${zap(234, 98, 0.8)}
      ${T(56, 128, 'せいざ', 'tx-s')}${T(160, 128, 'ほおづえ', 'tx-s')}${T(266, 128, 'ひじを ゴツン', 'tx-s')}
      ${T(160, 152, 'すぐ きえる なら しんぱい ない', 'tx')}`,
  };
  F['nb-stroke-sign'] = {
    alt: 'げんいんが わからないのに、きゅうに からだの かたほうだけ（かたほうの てあしや かおの はんぶん）が しびれたら、すぐ おとなに しらせる',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 150)}
      <rect x="40" y="30" width="60" height="110" rx="6" style="fill:#c9634e" opacity="0.18"/>
      ${bust(80, 140, 1)}
      <path d="M80 24V144" style="stroke:#c9634e;stroke-width:1.5;stroke-dasharray:4 3"/>
      ${zap(54, 84)}${zap(50, 110)}
      ${T(80, 172, 'かたほうだけ・きゅうに', 'tx-s')}
      ${bust(230, 140, 0.8)}${bust(272, 140, 1.05)}
      ${T(250, 30, 'すぐ おとなに', 'tx')}${A('M140 84H190')}`,
  };
  F['nb-look-order'] = {
    alt: 'せいざの あとで あしが しびれたら、すわった まま とけいを みて、にぶいと ジンジンの どちらが さきに くるか、よそうしてから たしかめる',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <path d="M16 120H160" style="stroke:${C.mat};stroke-width:6"/>
      ${shape('M24 118V100H130Q140 100 140 110V118Z', C.pants)}${shape('M132 92Q146 92 146 106V118H134Z', C.skin)}
      ${shape('M8 118Q4 70 18 52H50Q56 70 52 118Z', C.top)}${head(32, 34, 16)}
      ${clock(200, 60)}
      <rect x="230" y="34" width="84" height="22" rx="11" style="fill:#f0e2b0"/>${T(272, 50, '① にぶい？', 'tx-k')}
      <rect x="230" y="70" width="84" height="22" rx="11" style="fill:#d9d2ee"/>${T(272, 86, '② ジンジン？', 'tx-k')}
      ${T(160, 164, 'どっちが さき？ よそうしてから', 'tx-s')}`,
  };

  // ---------- ひじ（ファニーボーン） ----------
  F['numb-funny-bone'] = {
    alt: 'ひじの うちがわを つくえの かどに ぶつけると、ビリッと して、こゆびの ほうまで ジーンと する',
    box: '0 0 320 190',
    svg: `${shape('M20 150H300V170H20Z', C.desk)}
      ${armBent(110, 150, 0.95, { show: false })}
      ${zap(54, 132)}${zap(62, 118, 0.9)}
      ${zap(232, 70)}${zap(240, 54, 0.9)}
      ${T(56, 104, 'ビリッ', 'tx-b')}${T(250, 40, 'ジーン', 'tx-b')}
      ${T(160, 186, 'ぶつけたのは ひじ、しびれるのは ゆび', 'tx-s')}`,
  };
  F['nf-where'] = {
    alt: 'ひじの うちがわには ほねの でっぱり（ないそくじょうか）が ある。しゃっこつ しんけいは、その すぐ うしろの すきまを とおって ゆびへ のびる',
    box: '0 0 320 200',
    svg: `${armBent(110, 160, 1.05, { sleeve: false })}
      ${T(210, 186, 'しゃっこつ しんけい（きいろ）', 'tx-s')}${A('M200 172L170 128')}
      ${T(40, 186, 'ほねの でっぱり', 'tx-s')}${A('M60 172L104 158')}
      ${T(160, 20, 'ひじの うちがわ', 'tx')}`,
  };
  F['nf-exposed'] = {
    alt: 'うでの ほかの ところでは、しんけいは きんにくや しぼうに うもれて まもられて いる。ひじの ところだけ、かわの すぐ したに でて いて、まもりが すくない',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      <circle cx="80" cy="84" r="52" style="fill:${C.skin}"/><circle class="ln thin" cx="80" cy="84" r="52"/>
      <circle cx="80" cy="84" r="40" style="fill:#e3aab2"/><circle cx="92" cy="78" r="14" style="fill:${C.bone}"/><circle class="ln thin" cx="92" cy="78" r="14"/>
      <circle cx="64" cy="96" r="6" style="fill:${C.nerve};stroke:${C.nerveL};stroke-width:1.4"/>
      <circle cx="240" cy="96" r="42" style="fill:${C.bone}"/><circle class="ln thin" cx="240" cy="96" r="42"/>
      <path d="M190 52Q240 30 290 52" style="fill:none;stroke:${C.skin};stroke-width:10"/>${ln('M190 46Q240 24 290 46')}
      <circle cx="240" cy="44" r="6" style="fill:${C.nerve};stroke:${C.nerveL};stroke-width:1.4"/>
      ${T(80, 150, 'ほかの ところ：ふかふか', 'tx-s')}${T(240, 150, 'ひじ：かわの すぐ した', 'tx-s')}
      ${T(80, 176, 'きんにく・しぼう', 'tx-s')}${T(240, 176, 'まもりが すくない', 'tx-s')}`,
  };
  F['nf-squash'] = {
    alt: 'ちょうど いい かくどで ぶつけると、しんけいが かたい つくえと ほねの でっぱりの あいだに はさまれて、おしつぶされる',
    box: '0 0 320 170',
    svg: `${shape('M20 120H300V146H20Z', C.desk)}
      <circle cx="160" cy="62" r="40" style="fill:${C.bone}"/><circle class="ln thin" cx="160" cy="62" r="40"/>
      <path d="M100 112Q160 120 220 112" style="fill:none;stroke:${C.skin};stroke-width:8"/>
      ${nerve('M40 112Q160 116 280 112', 4)}
      ${A('M160 10V20')}${A('M160 160V150')}
      ${zap(130, 108)}${zap(176, 108)}
      ${T(254, 60, 'ほね', 'tx')}${T(40, 100, 'しんけい', 'tx-s', 'start')}${T(256, 164, 'つくえ', 'tx')}`,
  };
  F['nf-fingers'] = {
    alt: 'しゃっこつ しんけいが かんじを うけもつのは、こゆびと、くすりゆびの こゆびに ちかい がわ。おやゆびや ひとさしゆびは ビリッと しない',
    box: '0 0 320 190',
    svg: `${hand(150, 170, 1.9, { hl: true })}
      ${T(270, 40, 'こゆび', 'tx')}${A('M266 48L222 70')}
      ${T(270, 120, 'くすりゆびの', 'tx-s')}${T(270, 136, 'こゆびがわ', 'tx-s')}${A('M250 112L184 92')}
      ${T(50, 40, 'おやゆびは', 'tx-s')}${T(50, 56, 'しびれない', 'tx-s')}`,
  };
  F['nf-brain-mistake'] = {
    alt: 'ひじで でた あいずは、ゆびから きた あいずと おなじ みちを とおって のうに とどく。のうは みわけられず、ゆびが ビリッと したと かんじる',
    box: '0 0 320 190',
    svg: `${panel(4, 6, 312, 160)}
      ${hand(50, 150, 0.85, { hl: true })}
      ${nerve('M74 120Q120 120 150 96Q190 66 250 60', 3)}
      <circle cx="150" cy="96" r="9" style="fill:${C.zap}"/>${zap(140, 82)}
      <path d="M248 60Q244 30 274 26Q304 30 300 60Q296 80 274 80Q252 80 248 60Z" style="fill:#e3aab2"/>${ln('M248 60Q244 30 274 26Q304 30 300 60Q296 80 274 80Q252 80 248 60Z')}
      ${T(150, 124, 'ここで でた', 'tx-s')}
      <rect x="196" y="100" width="114" height="44" rx="10" style="fill:#fff"/>${ln('M196 110a10 10 0 0 1 10 -10h94a10 10 0 0 1 10 10v24a10 10 0 0 1 -10 10h-94a10 10 0 0 1 -10 -10Z')}
      ${T(253, 120, 'ゆびから きた！', 'tx')}${T(253, 136, '（まちがい）', 'tx-s')}
      ${T(60, 30, 'ゆび', 'tx')}${T(274, 98, 'のう', 'tx-s')}`,
  };
  F['nf-bent'] = {
    alt: 'ひじを まげると、しゃっこつ しんけいが すこし おされて ひきのばされ、ちの ながれも へる。でんわを もつ とき、ひじを まげて ねむる ときなど',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150)}${panel(164, 6, 152, 150)}
      ${shape('M20 70H140V90H20Z', C.skin)}${nerve('M24 84H136', 2.6)}
      ${armBent(220, 126, 0.65, { sleeve: false })}
      ${A('M196 112L188 128')}${A('M244 110L254 98')}
      ${T(80, 120, 'のばす：ゆったり', 'tx-s')}${T(240, 150, 'まげる：ひっぱられる', 'tx-s')}
      ${T(160, 174, 'でんわ・ねる とき・うんてん', 'tx-s')}`,
  };
  F['nf-doctor'] = {
    alt: 'ぶつけた あとの ビリッは すぐ きえる。しびれが なんにちも つづく ときは、おいしゃさんに みて もらう',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 152, 120)}${panel(164, 6, 152, 120)}
      ${clock(56, 64)}${zap(96, 58)}${A('M90 76H120')}<circle cx="132" cy="76" r="8" style="fill:none;stroke:#2e8a63;stroke-width:3"/>
      ${[0, 1, 2].map(i => `<rect x="${182 + i * 26}" y="40" width="22" height="26" rx="3" style="fill:#fff"/>${ln(`M${182 + i * 26} 40h22v26h-22Z`)}${zap(186 + i * 26, 58, 0.6)}`).join('')}
      ${bust(290, 96, 0.5)}
      ${T(80, 116, 'すぐ きえる：だいじょうぶ', 'tx-s')}${T(240, 116, 'なんにちも：おいしゃさん', 'tx-s')}
      ${T(160, 150, 'ながく つづく しびれは みて もらう', 'tx-s')}`,
  };
  F['nf-funny'] = {
    alt: 'えいごでは ひじの この ところを「ファニーボーン（おかしな ほね）」と よぶ。でも ほんとうは ほねでは なく、しんけい',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      ${armBent(80, 110, 0.6, { sleeve: false })}
      <rect x="160" y="30" width="146" height="34" rx="17" style="fill:#f0e2b0"/>${T(233, 52, 'ファニーボーン', 'tx-k')}
      ${T(233, 88, 'なまえは「ほね」', 'tx')}${T(233, 110, 'しょうたいは しんけい', 'tx')}
      ${T(160, 154, '1826ねんから ある よびかた', 'tx-s')}`,
  };
  F['nf-look'] = {
    alt: 'じぶんの ひじを まげて、うちがわの ほねの でっぱりを めで みる。ビリッと くるのは どの ゆびか よそうしてから、えで たしかめる。わざと ぶつけない',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 150)}
      ${armBent(80, 128, 0.7, { sleeve: false, show: false })}
      <circle cx="82" cy="124" r="14" style="fill:none;stroke:#8f83bf;stroke-width:2;stroke-dasharray:4 3"/>
      ${eye(150, 120)}${A('M134 120H100')}
      ${hand(250, 140, 0.9)}${T(250, 30, 'どの ゆび？', 'tx')}
      ${no(296, 60)}${T(160, 174, 'みるだけ。ぶつけない・おさない', 'tx-s')}`,
  };
  F['nb-cold-same'] = {
    alt: 'かんじた ことを ほそい しんけいの せんが はこぶ みかたは、つめたさにも つかえる',
    svg: `<path d="M40 100Q120 60 200 100T300 90" style="fill:none;stroke:#e5b844;stroke-width:5"/>${T(60, 70, 'ジンジン', 'tx-s')}<rect x="30" y="120" width="50" height="40" rx="6" style="fill:#cde2e8"/>${T(55, 180, 'つめたい', 'tx-s')}${A('M90 110L140 92')}${T(250, 140, 'のうへ', 'tx-s')}${T(160, 190, 'おなじ しんけいの みち', 'tx-s')}`,
  };
})();
