// あかちゃんの ほね（bb-）、めが まわる（dz-）、こえ と せいたい（vc-）。部品は figures-kit2.js。
// 色の約束：ほね＝クリーム、なんこつ＝みずいろ、さんはんきかん＝ピンクの わ、なかの えき＝みずいろ、せいたい＝ピンク、いき＝みずいろの やじるし、こえ＝あかの なみ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, ng, ok, mirror } = window.AHA_KIT2;
  const BONE = '#f4ead2', CART = '#bfe0ea';
  const bone = (x, y, len, ang = 0, col = BONE, w = 10) => `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" style="fill:${col};stroke:#c9b48a;stroke-width:1.2"/><circle cx="${-len / 2}" cy="${-w / 2}" r="${w * 0.55}" style="fill:${col};stroke:#c9b48a;stroke-width:1.2"/><circle cx="${-len / 2}" cy="${w / 2}" r="${w * 0.55}" style="fill:${col};stroke:#c9b48a;stroke-width:1.2"/><circle cx="${len / 2}" cy="${-w / 2}" r="${w * 0.55}" style="fill:${col};stroke:#c9b48a;stroke-width:1.2"/><circle cx="${len / 2}" cy="${w / 2}" r="${w * 0.55}" style="fill:${col};stroke:#c9b48a;stroke-width:1.2"/></g>`;
  const baby = (x, y, s = 1, curl = false) => `<g transform="translate(${x} ${y}) scale(${s})">${curl ? `<ellipse cx="0" cy="14" rx="30" ry="22" style="fill:#f7d6c0"/>` : `<rect x="-18" y="14" width="36" height="34" rx="16" style="fill:#f7d6c0"/>`}${face(0, -4, 0.9, { eyes: curl ? 'closed' : 'open', blush: true })}</g>`;

  F['bones-baby'] = {
    alt: 'あかちゃんの ほねは やく 275〜300こ、おとなは 206こ。あかちゃんの ほうが おおい',
    svg: `${baby(80, 80, 1.4)}${adult(240, 50, 0.9)}
      ${T(80, 160, 'やく 275〜300こ', 'tx')}${T(240, 160, '206こ', 'tx')}
      ${cap('あかちゃんの ほうが おおい？')}`,
  };
  F['bb-count'] = {
    alt: 'ほねの かずの くらべっこ。あかちゃんは 275から 300、おとなは 206',
    svg: `<rect x="60" y="40" width="${300 * 0.8}" height="26" rx="6" style="fill:${CART}"/><rect x="60" y="40" width="${275 * 0.8}" height="26" rx="6" style="fill:#a9d4e2"/>
      <rect x="60" y="100" width="${206 * 0.8}" height="26" rx="6" style="fill:${BONE};stroke:#c9b48a"/>
      ${T(54, 58, 'あかちゃん', 'tx-s', 'end')}${T(54, 118, 'おとな', 'tx-s', 'end')}
      ${T(300, 34, '275〜300', 'tx-s', 'end')}${T(232, 118, '206', 'tx-s', 'start')}
      ${cap('ほねの かず')}`,
  };
  F['bb-cartilage'] = {
    alt: 'あかちゃんの ほねの おおくは、ゴムのように やわらかい なんこつから はじまる',
    svg: `${bone(100, 80, 110, 0, CART, 16)}${bone(240, 80, 110, 0, BONE, 16)}${A('M164 80H180')}
      ${T(100, 130, 'なんこつ（ぷにぷに）', 'tx-s')}${T(240, 130, 'ほね（かたい）', 'tx-s')}
      ${cap('やわらかい なんこつから はじまる')}`,
  };
  F['bb-fuse'] = {
    alt: 'ちいさな ほねが いくつか くっついて、おおきな 1ぽんの ほねに なる',
    svg: `${bone(40, 80, 40, 0, CART, 14)}${bone(90, 80, 40, 0, CART, 14)}${bone(140, 80, 40, 0, CART, 14)}${A('M172 80H196')}${bone(260, 80, 120, 0, BONE, 16)}
      ${T(90, 124, 'ちいさな ほね 3こ', 'tx-s')}${T(260, 124, 'おおきな ほね 1こ', 'tx-s')}
      ${cap('くっついて かずが へる')}`,
  };
  F['bb-timeline'] = {
    alt: 'ほねは おなかの なかで やく 8しゅうから つくられ、くっつく さぎょうは おとなに なる ころまで つづく',
    svg: `<path d="M30 90H290" style="stroke:${C.gray};stroke-width:4"/>
      ${[[40, 'おなかの なか 8しゅう', 120], [170, 'うまれる', 120], [280, 'おとなに なる ころ', 146]].map(([x, n, y]) => `<circle cx="${x}" cy="90" r="7" style="fill:${C.blue}"/>${T(x === 40 ? 24 : x, y, n, 'tx-s', x === 40 ? 'start' : 'middle')}`).join('')}
      <path d="M40 66H280" style="stroke:${C.orange};stroke-width:6;stroke-linecap:round;opacity:.7"/>${T(160, 56, 'つくる・くっつける', 'tx-s')}
      ${cap('くっつくのは ゆっくり')}`,
  };
  F['bb-curl'] = {
    alt: 'やわらかい ほねの おかげで、あかちゃんは おなかの なかで まるく なれる',
    svg: `<ellipse cx="160" cy="90" rx="90" ry="70" style="fill:#fbe9ec;stroke:${C.pink};stroke-width:3"/>${baby(160, 86, 1.5, true)}
      ${cap('まるく なって いられる')}`,
  };
  F['bb-skull'] = {
    alt: 'あかちゃんの あたまを うえから みると、おおきな ほねが 5まい。すきまの ペコペコする ところ（せんもん）は 1〜2さいまでに とじる',
    svg: `<ellipse cx="160" cy="90" rx="70" ry="80" style="fill:${BONE};stroke:#c9b48a"/>
      <path d="M160 10V170M92 70Q160 100 228 70" style="stroke:#c9b48a;stroke-width:3;fill:none"/>
      <path d="M160 64l14 14l-14 14l-14 -14z" style="fill:#f7d6c0;stroke:${C.red};stroke-width:1.5"/>
      ${L('M174 78L250 60')}${T(254, 56, 'ペコペコ', 'tx-s', 'start')}${T(40, 160, 'うえから', 'tx-s', 'start')}
      ${cap('1〜2さいまでに とじる', 194)}`,
  };
  F['bb-look'] = {
    alt: 'あかちゃんの ころの しゃしんと いまの じぶんを くらべる。あかちゃんの あたまの やわらかい ところは おさない',
    svg: `<rect x="30" y="30" width="110" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray}"/>${baby(85, 80, 1.1)}
      ${kid(230, 40, 1)}${A('M150 90H190')}
      ${cap('しゃしんと くらべる')}${sub('あたまは おさない', 172)}`,
  };

  // めが まわる
  const canals = (x, y, s = 1, fluidAng = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="0" cy="-20" r="26" style="fill:none;stroke:${C.pink};stroke-width:9"/>
      <ellipse cx="-22" cy="10" rx="12" ry="26" transform="rotate(-30 -22 10)" style="fill:none;stroke:#d98a96;stroke-width:9"/>
      <ellipse cx="22" cy="10" rx="26" ry="10" style="fill:none;stroke:#c27180;stroke-width:9"/>
      <circle cx="0" cy="-20" r="26" style="fill:none;stroke:${C.waterL};stroke-width:4;stroke-dasharray:10 8;stroke-dashoffset:${fluidAng}"/></g>`;
  const ring = (x, y, r, headAng, fluidAng, hairAng) => {
    const rad = a => a * Math.PI / 180;
    return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.pink};stroke-width:14"/>
      <circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.waterL};stroke-width:6"/>
      <g transform="translate(${x} ${y - r}) rotate(${hairAng})"><path d="M0 7V-7" style="stroke:#5b4636;stroke-width:4;stroke-linecap:round"/></g>
      ${headAng ? `<path d="M${x + (r + 18) * Math.cos(rad(-60))} ${y + (r + 18) * Math.sin(rad(-60))}A${r + 18} ${r + 18} 0 0 1 ${x + (r + 18) * Math.cos(rad(20))} ${y + (r + 18) * Math.sin(rad(20))}" class="arw" style="stroke:${C.red}"/>` : ''}
      ${fluidAng ? `<path d="M${x + (r - 12) * Math.cos(rad(-70))} ${y + (r - 12) * Math.sin(rad(-70))}A${r - 12} ${r - 12} 0 0 ${fluidAng > 0 ? 1 : 0} ${x + (r - 12) * Math.cos(rad(fluidAng > 0 ? 0 : -140))} ${y + (r - 12) * Math.sin(rad(fluidAng > 0 ? 0 : -140))}" class="arw" style="stroke:${C.blue}"/>` : ''}`;
  };

  F['ears-dizzy-spin'] = {
    alt: 'ぐるぐる まわって とまった こども。めが まわって、けしきが まわって みえる',
    svg: `${kid(160, 50, 1.2, { eyes: 'spin', mouth: 'o', arms: 'up' })}
      <path d="M90 60A80 30 0 1 0 230 60" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 5"/>
      ${cap('どうして めが まわるの？')}`,
  };
  F['dz-canals'] = {
    alt: 'みみの おくに、はんえんの くだが 3つ、たがいに ちょっかくの むきで ならんで いる。さんはんきかん',
    svg: `${face(70, 90, 2)}<circle cx="104" cy="92" r="10" style="fill:none;stroke:${C.red};stroke-width:2"/>${L('M114 92L170 92')}
      ${canals(230, 96, 1.3)}
      ${T(230, 160, 'さんはんきかん', 'tx-s')}
      ${cap('みっつの はんえんの くだ')}`,
  };
  F['dz-lag'] = {
    alt: 'あたまが まわりはじめると、くだは いっしょに まわるが、なかの えきは すこし おくれる。けの はえた さいぼうが たおれる',
    svg: `${ring(160, 96, 60, 1, -1, -30)}
      ${T(260, 40, 'くだ（あたま）', 'tx-s')}${T(160, 100, 'えきは おくれる', 'tx-s')}
      ${cap('けが たおれて「まわってる」')}`,
  };
  F['dz-catch-up'] = {
    alt: 'まわりつづけると、えきも おなじ はやさに なり、けは まっすぐに もどる',
    svg: `${ring(160, 96, 60, 1, 1, 0)}
      ${T(160, 100, 'えきも おいつく', 'tx-s')}
      ${cap('まわりつづけると かんじなくなる')}`,
  };
  F['dz-stop'] = {
    alt: 'きゅうに とまると、くだは とまるが、なかの えきは いきおいで まわりつづけ、けを はんたいに たおす',
    svg: `${ring(160, 96, 60, 0, 1, 30)}
      ${T(160, 92, 'えきは', 'tx-s')}${T(160, 110, 'まだ まわる', 'tx-s')}${T(260, 40, 'くだは とまった', 'tx-s')}
      ${cap('とまっても「まだ まわってる」')}`,
  };
  F['dz-cup'] = {
    alt: 'コップの みずを まぜて スプーンを とめても、みずは しばらく まわって いる',
    svg: `<path d="M110 40H210L200 160H120Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>
      <ellipse cx="160" cy="70" rx="40" ry="10" style="fill:none;stroke:${C.blue};stroke-width:2"/><path d="M196 70l-6 -6M196 70l-8 2" style="stroke:${C.blue};stroke-width:2"/>
      ${[[140, 100], [176, 120], [150, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:#5b8a4a"/>`).join('')}
      <path d="M230 20L196 60" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/>
      ${cap('まぜて とめても まわって いる')}`,
  };
  F['dz-car'] = {
    alt: 'のりものよいにも、みみの おくの センサーが かかわる',
    svg: `<rect x="60" y="70" width="200" height="60" rx="20" style="fill:${C.blue}"/><rect x="90" y="50" width="120" height="36" rx="10" style="fill:${C.waterL}"/>
      <circle cx="100" cy="134" r="16" style="fill:#5b4636"/><circle cx="220" cy="134" r="16" style="fill:#5b4636"/>${face(150, 70, 0.7, { mouth: 'sour' })}
      ${cap('のりものよいにも かかわる')}`,
  };
  F['dz-look'] = {
    alt: 'コップの みずを まぜて とめ、おちゃの はが まだ まわって いるか みる。じぶんで まわる ときは ひろい ばしょで すこしだけ',
    svg: `<path d="M50 50H130L122 150H58Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>
      ${[[76, 100], [104, 116], [90, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:#5b8a4a"/>`).join('')}
      ${kid(230, 40, 0.9)}<rect x="200" y="120" width="60" height="16" rx="6" style="fill:${C.pale}"/>
      ${T(90, 170, 'まだ まわる？', 'tx-s')}${T(230, 170, 'きもちわるい ときは すわる', 'tx-s')}
      ${cap('とめて みる', 196)}`,
  };

  // こえ
  const throat = (x, y, s = 1, closed = true) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-30" y="-50" width="60" height="100" rx="20" style="fill:#f7dde0;stroke:${C.pink};stroke-width:2"/>
      ${closed ? `<path d="M-30 0Q-8 -6 -2 0M30 0Q8 -6 2 0" style="fill:none;stroke:${C.red};stroke-width:6;stroke-linecap:round"/>`
        : `<path d="M-30 0Q-22 -6 -18 0M30 0Q22 -6 18 0" style="fill:none;stroke:${C.red};stroke-width:6;stroke-linecap:round"/>`}</g>`;
  const wave = (x, y, n = 3, col = C.red) => [...Array(n)].map((_, i) => `<path d="M${x + i * 8} ${y - 8 - i * 4}q${6 + i * 3} ${8 + i * 4} 0 ${16 + i * 8}" style="fill:none;stroke:${col};stroke-width:2"/>`).join('');
  const band = (x, y, w, th, col = '#d98080') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.4}" style="fill:none;stroke:${col};stroke-width:${th}"/>`;

  F['voice-vocal-cords'] = {
    alt: 'のどに てを あてて「あー」と こえを だす こども。のどが ぶるぶる ふるえる',
    svg: `${kid(130, 46, 1.4, { mouth: 'open' })}<rect x="118" y="70" width="24" height="12" rx="5" style="fill:${C.skin};stroke:${C.skinD}"/>
      ${wave(170, 56, 3)}${T(230, 50, 'あー', 'tx-b')}
      ${cap('こえは どこから？')}`,
  };
  F['vc-breath'] = {
    alt: 'はいからの いきが、のどの せいたいを ふるわせて こえに なる',
    svg: `${throat(120, 96, 1.2, true)}${A('M120 180V130')}${wave(160, 50, 3)}
      ${T(170, 170, 'いき', 'tx-s', 'start')}${L('M150 96L200 110')}${T(204, 114, 'せいたい', 'tx-s', 'start')}
      ${cap('いきで せいたいが ふるえる', 196)}`,
  };
  F['vc-open-close'] = {
    alt: 'いきを する ときは せいたいが ひらいて とおりみちから かくれ、こえを だす ときだけ とおりみちに でて くる',
    svg: `${throat(90, 90, 1, false)}${throat(230, 90, 1, true)}${wave(270, 70, 2)}
      ${T(90, 160, 'いきを する とき', 'tx-s')}${T(230, 160, 'こえを だす とき', 'tx-s')}
      ${cap('こえの ときだけ でて くる')}`,
  };
  F['vc-aiueo'] = {
    alt: 'くちと したの かたちを かえると、あ・い・う・え・お の おとに なる',
    svg: `${['あ', 'い', 'う', 'え', 'お'].map((n, i) => `<g transform="translate(${40 + i * 60} 80)"><ellipse rx="${[16, 18, 8, 16, 12][i]}" ry="${[16, 6, 8, 10, 14][i]}" style="fill:#c9634e"/></g>${T(40 + i * 60, 130, n, 'tx-b')}`).join('')}
      ${cap('くちの かたちで ことばに')}`,
  };
  F['vc-rubber'] = {
    alt: 'ほそい わゴムは たかい おと、ふとい わゴムは ひくい おと。せいたいも おなじ',
    svg: `${band(90, 80, 50, 2)}${band(230, 80, 50, 8)}
      ${T(90, 140, 'ほそい→たかい', 'tx-s')}${T(230, 140, 'ふとい→ひくい', 'tx-s')}
      ${cap('せいたいは わゴムの よう')}`,
  };
  F['vc-change'] = {
    alt: 'おとこの こは 11さいから 14さいはん ごろ、のどの はこが おおきく なって こえが ひくく なる',
    svg: `${kid(80, 50, 0.9)}${adult(230, 30, 0.9)}${A('M120 90H180')}
      ${band(80, 150, 16, 2)}${band(230, 150, 24, 6)}
      ${T(150, 70, '11〜14さいはん', 'tx-s')}
      ${cap('のどの はこが おおきく なる', 194)}`,
  };
  F['vc-adams-apple'] = {
    alt: 'のどの はこが おおきく なって まえに でた ところが のどぼとけ。おとこの ひとで めだつ',
    svg: `<path d="M140 20Q120 80 130 180H200Q190 100 210 20" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <path d="M134 96q-12 8 0 18" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      ${L('M126 104L70 100')}${T(66, 104, 'のどぼとけ', 'tx-s', 'end')}
      ${cap('まえに でた のどの はこ')}`,
  };
  F['vc-look'] = {
    alt: 'のどに てを あてて、こえを だした ときと だまって いきを した ときを くらべる',
    svg: `${face(80, 80, 1.6, { mouth: 'open' })}<rect x="70" y="104" width="20" height="10" rx="4" style="fill:${C.skin};stroke:${C.skinD}"/>${wave(110, 80, 3)}
      ${face(240, 80, 1.6, { mouth: 'flat' })}<rect x="230" y="104" width="20" height="10" rx="4" style="fill:${C.skin};stroke:${C.skinD}"/>
      ${T(80, 150, 'あー：ぶるぶる', 'tx-s')}${T(240, 150, 'だまる：？', 'tx-s')}
      ${cap('のどを さわって くらべる')}`,
  };
  F['vc-length'] = {
    alt: 'せいたいの ながさは おとなの おとこの ひと やく 12ミリ、おんなの ひと やく 9ミリ、8さいの こどもは やく 5ミリ',
    svg: `${[['おとこの ひと', 12, '#7fa6d0'], ['おんなの ひと', 9, '#e3aab2'], ['8さい', 5, '#b8d89a']].map(([w, mm, c], i) => `<rect x="120" y="${50 + i * 40}" width="${mm * 13}" height="20" rx="10" style="fill:${c}"/>${T(110, 65 + i * 40, w, 'tx-s', 'end')}${T(130 + mm * 13, 65 + i * 40, mm + 'ミリ', 'tx-s', 'start')}`).join('')}${sub('せいたいの ながさ', 186)}`,
  };
  F['vc-octave'] = {
    alt: 'こえがわりで せいたいが ながく あつく なると、はなす こえは おんなの ひとより やく 1オクターブ ひくく なる',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${40 + i * 30}" y="60" width="28" height="80" style="fill:#fff;stroke:#999"/>`).join('')}<circle cx="54" cy="150" r="8" style="fill:#7fa6d0"/><circle cx="264" cy="150" r="8" style="fill:#e3aab2"/>${L('M54 162V170H264V162')}${T(159, 188, 'やく 1オクターブ', 'tx-s')}${T(54, 48, 'ひくい', 'tx-s')}${T(264, 48, 'たかい', 'tx-s')}`,
  };
  F['dz-thin'] = {
    alt: 'さんはんきかんの くだの ふとさは 0.3〜0.5ミリと とても ほそい。ねもとは ふくらんで いる',
    svg: `<path d="M60 150A60 60 0 1 1 180 150" style="fill:none;stroke:#e8b4a0;stroke-width:6"/><circle cx="60" cy="150" r="10" style="fill:#e8b4a0"/>${T(70, 180, 'ふくらんだ ねもと', 'tx-s')}${T(250, 80, '0.3〜0.5', 'tx-b')}${T(250, 110, 'ミリ', 'tx-s')}${sub('とても ほそい くだ', 28)}`,
  };
  F['dz-eye'] = {
    alt: 'からだが まわると、めが ひとりでに こきざみに うごく。みて いる ものから めが はなれないように する しくみ',
    svg: `<ellipse cx="110" cy="100" rx="50" ry="30" style="fill:#fff;stroke:#555;stroke-width:2"/><circle cx="110" cy="100" r="16" style="fill:#4a3b30"/>${T(110, 165, '← →', 'tx-b')}${star(250, 100, 18)}${L('M130 100H225')}${sub('めが ちょこちょこ うごく', 28)}`,
  };
  F['vc-mosquito'] = {
    alt: 'ふるえる ものの はやさで おとの たかさが きまる。かの はおとが たかいのは、1びょうに やく 470かいも はばたくから',
    svg: `<ellipse cx="90" cy="100" rx="22" ry="8" style="fill:#555"/><ellipse cx="78" cy="78" rx="8" ry="20" transform="rotate(-25 78 78)" style="fill:#cde2e8;stroke:#888"/><ellipse cx="100" cy="78" rx="8" ry="20" transform="rotate(25 100 78)" style="fill:#cde2e8;stroke:#888"/><path d="M70 104L60 124M90 106L90 126M106 104L118 124" style="stroke:#555;stroke-width:1.5"/><path d="M110 100L130 104" style="stroke:#555;stroke-width:2"/>${T(90, 150, 'か：470かい', 'tx-s')}${T(230, 90, 'プーン', 'tx-b')}${T(230, 120, 'たかい おと', 'tx-s')}${sub('ふるえが はやいと たかい', 186)}`,
  };
})();
