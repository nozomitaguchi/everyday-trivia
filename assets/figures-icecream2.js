// アイスクリーム頭痛（2）：ずつうとは なにか（のうは いたみを かんじない、まくと けっかん、いちじせいと にじせい）と、
// つめたさの センサー（TRPM8、ミント、とうがらし、ノーベルしょう、れいてんと おんてん）。
// 色の約束：つめたさ＝あお・みずいろ、いたみ＝あか、のう＝うすい もも、まく＝むらさき、しんけい＝きいろ、ミント＝みどり。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const C = { skin: '#f3d9c2', hair: '#4a3b30', top: '#6a98bd', cold: '#6a98bd', coldL: '#cde2e8', pain: '#c9634e', brain: '#f3dde0', brainL: '#e3aab2', mem: '#8f83bf', nerve: '#e5b844', nerveL: '#a8862a', mint: '#2e8a63', mintL: '#bfe0cf', chili: '#c9634e', paper: '#fbf6e6' };
  const ln = d => `<path class="ln thin" d="${d}"/>`;
  const shape = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const zap = (x, y, s = 1, c = C.pain) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-7 0l3.5 -5l3.5 5l3.5 -5l3.5 5" style="fill:none;stroke:${c};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const snow = (x, y, r = 6, c = C.cold) => `<path d="M${x} ${y - r}V${y + r}M${x - r * 0.87} ${y - r / 2}L${x + r * 0.87} ${y + r / 2}M${x - r * 0.87} ${y + r / 2}L${x + r * 0.87} ${y - r / 2}" style="fill:none;stroke:${c};stroke-width:1.8;stroke-linecap:round"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:#2e8a63;stroke-width:3"/>`;
  const eye = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0Q0 -11 14 0Q0 11 -14 0Z" style="fill:#fff"/>${ln('M-14 0Q0 -11 14 0Q0 11 -14 0Z')}<circle r="5" style="fill:#6a98bd"/><circle r="2.2" class="coal"/></g>`;
  const clock = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#fff"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>${ln(`M${x} ${y}V${y - r * 0.7}M${x} ${y}L${x + r * 0.5} ${y + r * 0.2}`)}`;
  const head = (x, y, r = 16, o = {}) => {
    const { hair = C.hair } = o;
    return `<g transform="translate(${x} ${y})">
    <circle r="${r}" style="fill:${C.skin}"/><circle class="ln thin" r="${r}"/>
    <path d="M${-r} ${-r * 0.1}Q${-r * 1.1} ${-r * 1.15} 0 ${-r * 1.1}Q${r * 0.85} ${-r * 1.1} ${r * 0.95} ${-r * 0.4}Q${r * 0.3} ${-r * 0.75} ${-r * 0.25} ${-r * 0.5}Q${-r * 0.5} ${-r * 0.1} ${-r} ${-r * 0.1}Z" style="fill:${hair}"/>
    <circle cx="${-r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/><circle cx="${r * 0.35}" cy="${r * 0.05}" r="${r * 0.09}" class="coal"/></g>`;
  };
  const person = (x, y, s = 1, o = {}) => {
    const { coat = C.top, hair } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-24 0Q-28 -42 -16 -56H16Q28 -42 24 0Z', coat)}${head(0, -72, 16, { hair })}</g>`;
  };
  // あたまの だんめん（よこから）。x,y は あたまの まんなか、r は おおきさ
  const skull = (x, y, r = 60, o = {}) => {
    const { mem = true, vessel = true, glow = '' } = o;
    return `<g transform="translate(${x} ${y})">
      <ellipse rx="${r}" ry="${r * 0.86}" style="fill:${C.skin}"/><ellipse class="ln thin" rx="${r}" ry="${r * 0.86}"/>
      <ellipse rx="${r * 0.86}" ry="${r * 0.72}" style="fill:#f0e2b0"/>
      ${mem ? `<ellipse rx="${r * 0.78}" ry="${r * 0.64}" style="fill:none;stroke:${C.mem};stroke-width:3"/>` : ''}
      <ellipse rx="${r * 0.72}" ry="${r * 0.58}" style="fill:${C.brain}"/><ellipse class="ln thin" rx="${r * 0.72}" ry="${r * 0.58}"/>
      <path d="M${-r * 0.45} ${-r * 0.2}q${r * 0.2} ${-r * 0.2} ${r * 0.35} 0t${r * 0.35} 0M${-r * 0.4} ${r * 0.15}q${r * 0.2} ${-r * 0.18} ${r * 0.35} 0t${r * 0.35} 0" style="fill:none;stroke:${C.brainL};stroke-width:2"/>
      ${vessel ? `<path d="M${-r * 0.7} ${r * 0.1}Q${-r * 0.2} ${r * 0.62} ${r * 0.5} ${r * 0.3}" style="fill:none;stroke:${C.pain};stroke-width:2.6"/>` : ''}
      ${glow}</g>`;
  };

  // ---------- ずつうとは ----------
  F['brain-freeze-basics'] = {
    alt: 'かきごおりで あたまが キーン。でも あたまの なかの のうは いたみを かんじない。いたみを かんじるのは、のうを つつむ まくと ちの くだ',
    box: '0 0 320 190',
    svg: `${panel(4, 6, 120, 160, '#cde2e8', 0.4)}
      ${person(64, 150, 1.05, { coat: '#e09d62' })}
      <path d="M86 118L96 140L108 118Z" style="fill:#e3aab2"/><path d="M84 118Q96 100 110 118Z" style="fill:#fff"/>${ln('M84 118Q96 100 110 118L96 140Z')}
      ${zap(52, 52, 1.1)}${zap(76, 50, 1.1)}${T(64, 34, 'キーン', 'tx')}
      ${A('M128 86H146')}
      ${skull(220, 92, 66, { glow: `${zap(-50, -46, 1.1)}${zap(40, -48, 1.1)}${zap(42, 40, 1.1)}` })}
      ${T(220, 98, 'のう：いたくない', 'tx-k')}
      ${T(220, 22, 'まくと ちの くだが いたむ', 'tx-s')}
      ${T(220, 182, 'むらさき＝まく、あか＝ちの くだ', 'tx-s')}`,
  };
  F['icb-no-pain-brain'] = {
    alt: 'のうの そしきそのものには、いたみを かんじる しんけいが ない',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <path d="M90 86Q84 40 130 36Q176 32 184 70Q190 110 140 116Q96 120 90 86Z" style="fill:${C.brain}"/>${ln('M90 86Q84 40 130 36Q176 32 184 70Q190 110 140 116Q96 120 90 86Z')}
      <path d="M108 70q14 -14 28 0t28 0M110 92q14 -12 28 0t28 0" style="fill:none;stroke:${C.brainL};stroke-width:2.4"/>
      ${no(196, 40, 11)}
      ${T(254, 70, 'いたみの', 'tx')}${T(254, 90, 'しんけいが ない', 'tx')}
      ${T(160, 164, 'のうそのものは いたみを かんじない', 'tx-s')}`,
  };
  F['icb-awake'] = {
    alt: 'のうは いたみを かんじないので、めを さました まま のうの しゅじゅつを する ことが ある。あたまの ひふには いたみどめを する',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <rect x="30" y="96" width="200" height="16" rx="6" style="fill:#e6e4dc"/>${ln('M30 96h200v16h-200Z')}
      ${shape('M60 96Q60 76 80 74H190Q206 76 206 96Z', '#cde2e8')}
      ${head(54, 76, 18)}<path d="M40 64Q54 48 70 62" style="fill:none;stroke:#2e8a63;stroke-width:5;stroke-linecap:round"/>
      <rect x="236" y="40" width="70" height="40" rx="10" style="fill:#fff"/>${ln('M236 50a10 10 0 0 1 10 -10h50a10 10 0 0 1 10 10v20a10 10 0 0 1 -10 10h-50a10 10 0 0 1 -10 -10Z')}
      ${T(271, 66, 'はなせるよ', 'tx-k')}${A('M232 70L82 74')}
      ${T(54, 40, 'いたみどめ', 'tx-s')}
      ${T(160, 140, 'めを さました まま しゅじゅつ', 'tx-s')}`,
  };
  F['icb-meninges'] = {
    alt: 'さんさしんけいの えだは、あたまの ひふ、ほねの うちと そとの ちの くだ、のうを つつむ まくの かんじを はこぶ',
    box: '0 0 320 190',
    svg: `${skull(110, 96, 74)}
      <path d="M160 140Q220 150 250 120" style="fill:none;stroke:${C.nerveL};stroke-width:5;stroke-linecap:round"/><path d="M160 140Q220 150 250 120" style="fill:none;stroke:${C.nerve};stroke-width:3.4;stroke-linecap:round"/>
      ${T(250, 30, 'ひふ', 'tx-s', 'start')}${A('M246 26L176 46')}
      ${T(250, 62, 'まく（むらさき）', 'tx-s', 'start')}${A('M246 58L164 66')}
      ${T(250, 94, 'ちの くだ（あか）', 'tx-s', 'start')}${A('M246 90L150 112')}
      ${T(250, 116, 'さんさしんけい', 'tx-s', 'start')}
      ${T(110, 184, 'ここからの いたみを はこぶ', 'tx-s')}`,
  };
  F['icb-ray-wolff'] = {
    alt: '1940ねん、レイと ウォルフは、めを さました まま しゅじゅつを うけた 30にんで しらべた。こうまくは いたんだが、のうそのものは いたまなかった',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 150)}
      <path d="M60 120A70 70 0 0 1 200 120" style="fill:none;stroke:${C.mem};stroke-width:6"/>
      <path d="M74 120A56 56 0 0 1 186 120Z" style="fill:${C.brain}"/>${ln('M74 120A56 56 0 0 1 186 120')}
      ${zap(70, 60, 1.2)}${T(46, 40, 'こうまく：いたい', 'tx-s', 'start')}
      ${T(130, 110, 'のう：いたくない', 'tx-k')}
      ${T(260, 70, '1940ねん', 'tx')}${T(260, 92, 'レイと ウォルフ', 'tx-s')}${T(260, 110, '30にんで しらべた', 'tx-s')}
      ${T(160, 150, '2018ねん：うすい まくでも いたむ れいが あった', 'tx-s')}`,
  };
  F['icb-primary-secondary'] = {
    alt: 'ずつうは 2つに わけられる。ほかの びょうきが げんいんでは ない いちじせい ずつう（へんずつう、アイスクリームずつう など）と、ほかの びょうきや けがが げんいんの にじせい ずつう',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150, '#cde2e8', 0.5)}${panel(164, 6, 152, 150, '#f3dde0', 0.6)}
      ${T(80, 32, 'いちじせい', 'tx-b')}${T(240, 32, 'にじせい', 'tx-b')}
      ${T(80, 54, 'ほかの びょうきは ない', 'tx-s')}${T(240, 54, 'びょうきや けがが もと', 'tx-s')}
      <rect x="36" y="76" width="88" height="20" rx="10" style="fill:#fff"/>${T(80, 90, 'へんずつう', 'tx-k')}
      <rect x="22" y="104" width="116" height="20" rx="10" style="fill:#fff"/>${T(80, 118, 'アイスクリームずつう', 'tx-k')}
      ${snow(80, 140, 7)}
      <rect x="196" y="76" width="88" height="20" rx="10" style="fill:#fff"/>${T(240, 90, 'ねつ', 'tx-k')}
      <rect x="196" y="104" width="88" height="20" rx="10" style="fill:#fff"/>${T(240, 118, 'あたまの けが', 'tx-k')}`,
  };
  F['icb-ichd'] = {
    alt: 'せかいの ずつうの ぶんるいでは、だい1ぶが いちじせい ずつう。その なかの「4. そのほかの いちじせい ずつう」の「4.5 かんれい しげきに よる ずつう」に アイスクリームずつうが はいって いる',
    box: '0 0 320 190',
    svg: `${[
        { x: 20, y: 20, w: 280, t: 'だい1ぶ：いちじせい ずつう', f: '#cde2e8' },
        { x: 44, y: 66, w: 256, t: '4. そのほかの いちじせい ずつう', f: '#e6eef4' },
        { x: 68, y: 112, w: 232, t: '4.5 かんれい しげきに よる ずつう', f: '#fff' },
      ].map(r => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="36" rx="8" style="fill:${r.f}"/><rect class="ln thin" x="${r.x}" y="${r.y}" width="${r.w}" height="36" rx="8"/>${T(r.x + 12, r.y + 23, r.t, 'tx-k', 'start')}`).join('')}
      ${A('M32 56V78H40')}${A('M56 102V124H64')}
      ${snow(280, 130, 8)}${T(184, 172, 'アイスクリームずつうは ここ', 'tx-s')}`,
  };
  F['icb-two-colds'] = {
    alt: 'かんれい しげきに よる ずつうは 2つ。4.5.1 は あたまの そとから つめたい ものが あたって おきる。4.5.2 は つめたい ものを たべたり のんだり すって おきる（アイスクリームずつう）',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      ${head(80, 84, 26)}${[0, 1, 2].map(i => `<path d="M${20} ${52 + i * 16}h22" style="stroke:${C.cold};stroke-width:2.4;stroke-linecap:round"/>`).join('')}${snow(32, 36, 6)}
      ${head(240, 84, 26)}<path d="M240 100l10 22l12 -22Z" style="fill:#e09d62"/><circle cx="252" cy="96" r="12" style="fill:#fff"/><circle class="ln thin" cx="252" cy="96" r="12"/>${snow(252, 96, 5)}
      ${T(80, 132, '4.5.1 そとから', 'tx-s')}${T(240, 132, '4.5.2 たべる・のむ', 'tx-s')}
      ${T(240, 170, 'アイスクリームずつうは こっち', 'tx-s')}`,
  };
  F['icb-common'] = {
    alt: 'にっぽんの へんずつうの ひとの わりあいは 1ねんで 8.4パーセント。ちゅうがくせいで 4.8パーセント、こうこうせいで 15.6パーセント',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${[
        { y: 40, t: 'おとなも ふくめた ぜんたい', v: 8.4 },
        { y: 78, t: 'ちゅうがくせい', v: 4.8 },
        { y: 116, t: 'こうこうせい', v: 15.6 },
      ].map(r => `${T(20, r.y - 6, r.t, 'tx-s', 'start')}<rect x="20" y="${r.y}" width="${r.v * 12}" height="12" rx="4" style="fill:#8f83bf"/>${T(28 + r.v * 12, r.y + 11, r.v + 'パーセント', 'tx', 'start')}`).join('')}
      ${T(160, 164, 'へんずつうが ある ひとの わりあい（にっぽん）', 'tx-s')}`,
  };
  F['icb-red-flag'] = {
    alt: 'すぐに おいしゃさんに みて もらう ずつう。とつぜんの はげしい ずつう、ねつや はきけが ある、いままでで いちばんの ずつう、あたまを ぶつけた あと',
    box: '0 0 320 190',
    svg: `${panel(4, 6, 312, 170, '#f3dde0', 0.5)}
      ${[
        'とつぜんの はげしい ずつう',
        'ねつや はきけが ある',
        'いままでで いちばん いたい',
        'あたまを ぶつけた あと',
      ].map((t, i) => `<circle cx="34" cy="${36 + i * 34}" r="8" style="fill:${C.pain}"/>${T(34, 40 + i * 34, '！', 'tx-w')}${T(52, 41 + i * 34, t, 'tx', 'start')}`).join('')}
      ${T(160, 172, 'すぐ おとなに しらせる', 'tx')}`,
  };
  F['icb-look'] = {
    alt: 'キーンと したら、いたい ばしょを さし、とけいで なんびょうで きえるかを みる。つめたいのは くちの なか。わざと キーンと させない',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${person(80, 130, 1)}<path d="M100 92Q110 74 98 62" style="fill:none;stroke:${C.skin};stroke-width:7;stroke-linecap:round"/>${zap(84, 40)}
      ${clock(190, 70)}
      ${T(270, 60, 'なんびょう？', 'tx')}${T(270, 84, 'どこが いたい？', 'tx-s')}
      ${T(160, 164, 'わざと キーンと させない', 'tx-s')}`,
  };

  // ---------- つめたさの センサー ----------
  const gate = (x, y, open = false, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-8" width="80" height="16" style="fill:#e3aab2"/>
    ${open ? `<rect x="-18" y="-14" width="10" height="28" rx="4" style="fill:${C.cold}"/><rect x="8" y="-14" width="10" height="28" rx="4" style="fill:${C.cold}"/>`
      : `<rect x="-11" y="-14" width="10" height="28" rx="4" style="fill:${C.cold}"/><rect x="1" y="-14" width="10" height="28" rx="4" style="fill:${C.cold}"/>`}
    ${ln('M-40 -8H40M-40 8H40')}</g>`;
  F['brain-freeze-cold-sensor'] = {
    alt: 'しんけいの さきの「つめたさの センサー」TRPM8 は、つめたく なると ひらく。ミントの メントールでも ひらく',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 152, 150, '#cde2e8', 0.4)}${panel(164, 6, 152, 150, C.mintL, 0.45)}
      ${gate(80, 90, true)}${snow(80, 46, 12)}${A('M80 112V136')}
      <path d="M220 40q20 -16 40 0q-20 16 -40 0Z" style="fill:${C.mint}"/>${ln('M220 40q20 -16 40 0q-20 16 -40 0Z')}
      ${gate(240, 90, true)}${A('M240 112V136')}
      ${T(80, 150, 'つめたい → ひらく', 'tx-s')}${T(240, 150, 'ミント → ひらく', 'tx-s')}
      ${T(160, 176, 'おなじ センサー（トリップ エム エイト）', 'tx-s')}`,
  };
  F['icc-gate'] = {
    alt: 'ひふや くちの なかの しんけいの さきには、おんどで ひらく とびらが ある。つめたく なると ひらいて、「つめたい」の あいずが ながれる',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 150)}
      <path d="M20 120Q80 110 120 96Q160 86 180 90" style="fill:none;stroke:${C.nerveL};stroke-width:7;stroke-linecap:round"/><path d="M20 120Q80 110 120 96Q160 86 180 90" style="fill:none;stroke:${C.nerve};stroke-width:5;stroke-linecap:round"/>
      <circle cx="196" cy="88" r="22" style="fill:${C.nerve};stroke:${C.nerveL};stroke-width:1.4"/>
      ${gate(232, 88, false, 0.7)}${snow(268, 60, 9)}${snow(290, 90, 7)}
      ${[0, 1, 2].map(i => `<circle cx="${150 - i * 40}" cy="${92 + i * 9}" r="5" style="fill:${C.cold}"/>`).join('')}${A('M100 140H40')}
      ${T(70, 158, 'あいず → のう', 'tx-s')}${T(232, 132, 'とびら', 'tx-s')}${T(196, 40, 'しんけいの さき', 'tx-s')}`,
  };
  F['icc-fibers'] = {
    alt: 'つめたさの あいずを はこぶのは、ほそい シーせんいと、さやの ある エーデルタせんい',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      <path d="M24 50H230" style="stroke:${C.nerveL};stroke-width:6;stroke-linecap:round"/><path d="M24 50H230" style="stroke:${C.nerve};stroke-width:4.4;stroke-linecap:round"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${34 + i * 50}" y="42" width="40" height="16" rx="8" style="fill:#fff"/><rect class="ln thin" x="${34 + i * 50}" y="42" width="40" height="16" rx="8"/>`).join('')}
      <path d="M24 104H230" style="stroke:${C.nerveL};stroke-width:3;stroke-linecap:round"/><path d="M24 104H230" style="stroke:${C.nerve};stroke-width:1.8;stroke-linecap:round"/>
      ${T(24, 32, 'エーデルタせんい（さや あり）', 'tx-s', 'start')}${T(24, 88, 'シーせんい（ほそい）', 'tx-s', 'start')}
      ${snow(270, 50, 9)}${snow(270, 104, 9)}
      ${T(160, 154, 'どちらも「つめたい」を はこぶ', 'tx-s')}`,
  };
  F['icc-thermometer'] = {
    alt: 'おんどと かんじかた。43ど より うえは あつくて いたい。28ど くらいから ひんやり。23〜26ど より したで TRPM8 が ひらく。17ど より したは つめたくて いたい',
    box: '0 0 320 210',
    svg: `<rect x="60" y="20" width="22" height="160" rx="11" style="fill:#fff"/><rect class="ln thin" x="60" y="20" width="22" height="160" rx="11"/>
      <circle cx="71" cy="186" r="16" style="fill:${C.pain}"/><circle class="ln thin" cx="71" cy="186" r="16"/>
      <rect x="66" y="100" width="12" height="80" style="fill:${C.pain}"/>
      ${[
        { y: 36, v: '43ど', t: 'あつくて いたい', c: C.pain },
        { y: 82, v: '28ど', t: 'ひんやり はじまる', c: '#8fb3cf' },
        { y: 110, v: '25ど', t: 'センサーが ひらく', c: C.cold },
        { y: 152, v: '17ど', t: 'つめたくて いたい', c: '#3f6d93' },
      ].map(r => `<path d="M84 ${r.y}H120" style="stroke:${r.c};stroke-width:2.4"/>${T(56, r.y + 4, r.v, 'tx', 'end')}<rect x="124" y="${r.y - 12}" width="170" height="24" rx="12" style="fill:${r.c}" opacity="0.25"/>${T(136, r.y + 5, r.t, 'tx', 'start')}`).join('')}`,
  };
  F['icc-numbers'] = {
    alt: 'TRPM8 が ひらく おんどは、しらべかたで すこし ちがう。23〜26ど いか、25ど より した、など',
    box: '0 0 320 150',
    svg: `${panel(4, 6, 312, 120)}
      ${ln('M30 70H290')}
      ${[20, 22, 24, 26, 28, 30].map(v => `<path d="M${30 + (v - 20) * 26} 64V76" style="stroke:#7a786f;stroke-width:1.4"/>${T(30 + (v - 20) * 26, 94, v + 'ど', 'tx-s')}`).join('')}
      <rect x="${30 + 3 * 26}" y="40" width="${3 * 26}" height="14" rx="7" style="fill:${C.cold}" opacity="0.6"/>${T(30 + 4.5 * 26, 34, 'ハンドブック 23〜26ど', 'tx-s')}
      <path d="M${30 + 5 * 26} 70V108" style="stroke:${C.mem};stroke-width:2.4"/>${T(30 + 5 * 26 + 6, 120, 'スクリプス 25ど', 'tx-s', 'start')}
      ${T(160, 146, 'だいたい 25ど くらいより つめたいと ひらく', 'tx-s')}`,
  };
  F['icc-mint'] = {
    alt: 'メントールは、くちの なかの つめたさの センサーを ひらく。おなじ センサーなので、のうは つめたいと だまされる',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 150, C.mintL, 0.35)}
      ${[0, 1, 2].map(i => `<path d="M${30 + i * 26} ${50 + i * 10}q14 -12 28 0q-14 12 -28 0Z" style="fill:${C.mint}"/>`).join('')}
      ${gate(160, 84, true)}${A('M110 70L132 80')}
      <path d="M232 90Q228 52 262 50Q296 52 292 90Q288 112 262 112Q236 112 232 90Z" style="fill:${C.brain}"/>${ln('M232 90Q228 52 262 50Q296 52 292 90Q288 112 262 112Q236 112 232 90Z')}
      ${A('M196 84H226')}${snow(262, 82, 10)}
      ${T(62, 110, 'メントール', 'tx')}${T(160, 120, 'つめたさの センサー', 'tx-s')}${T(262, 136, '「つめたい！」', 'tx')}
      ${T(160, 172, 'おんどは さがって いない', 'tx-s')}`,
  };
  F['icc-shift'] = {
    alt: 'メントールが あると、センサーが ひらきはじめる おんどが あがり、ふだんより あたたかい おんどでも ひらく',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      ${ln('M30 80H290')}${T(30, 104, 'つめたい', 'tx-s', 'start')}${T(290, 104, 'あたたかい', 'tx-s', 'end')}
      <rect x="30" y="56" width="110" height="14" rx="7" style="fill:${C.cold}" opacity="0.6"/>${T(85, 48, 'ふだん ひらく ところ', 'tx-s')}
      <rect x="30" y="86" width="190" height="10" rx="5" style="fill:${C.mint}" opacity="0.55"/>
      ${A('M146 63H210')}
      ${T(220, 50, 'ミントが あると', 'tx-s', 'start')}${T(220, 66, 'ここまで ひらく', 'tx-s', 'start')}
      ${T(160, 130, 'あたたかくても「つめたい」の あいず', 'tx-s')}`,
  };
  F['icc-chili'] = {
    alt: '1997ねん、ジュリアスさんは とうがらしの からさの せいぶん カプサイシンを てがかりに、いたいほどの ねつで ひらく センサー TRPV1 を みつけた',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <path d="M40 60Q60 40 90 50Q140 70 150 110Q140 120 120 104Q90 76 50 72Z" style="fill:${C.chili}"/>${ln('M40 60Q60 40 90 50Q140 70 150 110Q140 120 120 104Q90 76 50 72Z')}
      <path d="M40 60Q30 50 34 38" style="fill:none;stroke:#2e8a63;stroke-width:4;stroke-linecap:round"/>
      ${A('M162 84H186')}
      ${gate(234, 84, true)}${T(234, 50, 'あつさの センサー', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${214 + i * 18} 120q4 -8 0 -16t0 -16" style="fill:none;stroke:${C.pain};stroke-width:2"/>`).join('')}
      ${T(96, 134, 'カプサイシン', 'tx-s')}${T(160, 164, '1997ねん ジュリアスさん', 'tx-s')}`,
  };
  F['icc-nobel'] = {
    alt: '2002ねん、ジュリアスさんと パタプティアンさんの けんきゅうじょが、べつべつに メントールで つめたさの センサー TRPM8 を みつけた。2021ねんに ノーベルしょう',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      ${person(70, 120, 0.9, { coat: '#fff' })}${person(250, 120, 0.9, { coat: '#fff' })}
      <circle cx="160" cy="70" r="26" style="fill:#e5b844"/><circle class="ln thin" cx="160" cy="70" r="26"/><circle cx="160" cy="70" r="18" style="fill:none;stroke:#a8862a;stroke-width:1.5"/>
      ${T(160, 75, '2021', 'tx-k')}
      ${T(70, 138, 'ジュリアスさん', 'tx-s')}${T(250, 138, 'パタプティアンさん', 'tx-s')}
      ${T(160, 164, '2002ねん：べつべつに みつけた', 'tx-s')}`,
  };
  F['icc-mouse'] = {
    alt: 'TRPM8 が ない ように つくった ネズミの しんけいは、メントールにも つめたさにも にぶい。でも 15ど より つめたい ばしょは ふつうの ネズミと おなじように さけた',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 152, 140)}${panel(164, 6, 152, 140)}
      ${[80, 240].map(x => `<ellipse cx="${x}" cy="84" rx="30" ry="18" style="fill:#c8c4bb"/><ellipse class="ln thin" cx="${x}" cy="84" rx="30" ry="18"/><circle cx="${x + 24}" cy="70" r="8" style="fill:#c8c4bb"/><circle class="ln thin" cx="${x + 24}" cy="70" r="8"/><circle cx="${x + 30}" cy="80" r="2" class="coal"/><path d="M${x - 30} 88q-14 4 -18 16" style="fill:none;stroke:#7a786f;stroke-width:1.6"/>`).join('')}
      ${snow(40, 40, 7)}${T(80, 36, 'ひんやり？', 'tx-s')}${T(80, 126, 'にぶい', 'tx')}
      ${snow(200, 40, 9)}${snow(282, 40, 9)}${T(240, 36, '15ど いか', 'tx-s')}${T(240, 126, 'にげる', 'tx')}
      ${T(160, 164, 'とても つめたいのは べつの しくみでも わかる', 'tx-s')}`,
  };
  F['icc-spots'] = {
    alt: 'うでの うちがわでは、1センチ かける 1センチ あたり、つめたさを かんじる てん（れいてん）が やく 7、あたたかさを かんじる てん（おんてん）が やく 0.24',
    box: '0 0 320 180',
    svg: `${panel(4, 6, 312, 160)}
      <rect x="40" y="30" width="120" height="120" rx="4" style="fill:${C.skin}"/>${ln('M40 30h120v120h-120Z')}
      ${[[62, 50], [120, 46], [90, 80], [140, 90], [56, 112], [104, 126], [146, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:${C.cold}"/>`).join('')}
      <circle cx="80" cy="140" r="4" style="fill:${C.pain}" opacity="0.4"/>
      ${T(204, 60, 'れいてん やく 7', 'tx', 'start')}${snow(188, 56, 6)}
      ${T(204, 98, 'おんてん やく 0.24', 'tx', 'start')}<circle cx="188" cy="94" r="5" style="fill:${C.pain}"/>
      ${T(204, 136, '1センチ×1センチで', 'tx-s', 'start')}`,
  };
  F['icc-unknown'] = {
    alt: 'かきごおりの つめたさを さいしょに とらえるのは つめたさの センサー。でも アイスクリームずつうが どう おきるかは、まだ すべては わかって いない',
    box: '0 0 320 160',
    svg: `${panel(4, 6, 312, 130)}
      ${gate(70, 70, true, 0.9)}${snow(70, 36, 9)}
      ${A('M120 70H150')}
      <circle cx="190" cy="70" r="26" style="fill:#fff"/><circle class="ln thin" cx="190" cy="70" r="26"/>${T(190, 78, '？', 'tx-b')}
      ${A('M222 70H246')}${zap(276, 70, 1.4)}
      ${T(70, 116, 'センサー', 'tx-s')}${T(190, 116, 'まだ なぞ', 'tx-s')}${T(276, 116, 'キーン', 'tx-s')}
      ${T(160, 154, 'しくみは まだ すべては わかって いない', 'tx-s')}`,
  };
  F['icc-look'] = {
    alt: 'ミントの ガムを かんだ あとに みずを のむと、ふだんより つめたく かんじるか、のむ まえに よそうしてから たしかめる',
    box: '0 0 320 170',
    svg: `${panel(4, 6, 312, 140)}
      <rect x="30" y="50" width="60" height="30" rx="6" style="fill:${C.mint}"/>${ln('M30 50h60v30h-60Z')}${T(60, 100, 'ミント', 'tx-s')}
      ${A('M100 66H130')}
      <path d="M150 40H200L194 112H156Z" style="fill:#e8f1f4"/>${ln('M150 40H200L194 112H156Z')}<path d="M152 62H198" style="stroke:${C.cold};stroke-width:2"/>
      ${T(175, 130, 'おみず', 'tx-s')}
      <rect x="220" y="44" width="86" height="56" rx="12" style="fill:#fff"/>${ln('M220 56a12 12 0 0 1 12 -12h62a12 12 0 0 1 12 12v32a12 12 0 0 1 -12 12h-62a12 12 0 0 1 -12 -12Z')}
      ${T(263, 68, 'つめたく', 'tx-k')}${T(263, 88, 'かんじる？', 'tx-k')}
      ${T(160, 164, 'のむ まえに よそう', 'tx-s')}`,
  };
})();
