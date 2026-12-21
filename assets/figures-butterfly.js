// ちょうちょの絵（cyb- きほん、cym- そだちかた、cyp- くちと あし、cys- りんぷん、cyh- れきし、cyw- ことば）。部品は figures-kit2.js。
// 色の約束：はね＝きいろ（アゲハ）・しろ（モンシロ）・あお（モルフォ）、もよう＝こげちゃ、からだ＝こげちゃ、イモムシ・さなぎ＝みどり、はっぱ＝みどり、はな＝ももいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun, moon, flow } = window.AHA_KIT2;
  const YW = '#f2d27a', DK = '#4a3b30', WH = '#f7f5ee', MO = '#4f86c6', CAT = '#8cbf6a', CATD = '#5f9a48', PUPA = '#a8c98a', LEAF = '#2e8a63', FL = '#e3aab2';
  // うえから みた ちょうちょ（はねを ひらく）。o.f まえばねの いろ、o.h うしろばね、o.edge ふちどり、o.ant: 'club'|'comb'
  const bfly = (x, y, s = 1, o = {}) => {
    const f = o.f || YW, h = o.h || f, e = o.edge || DK;
    const ant = o.ant === 'comb'
      ? `<path d="M-3 -22Q-14 -44 -24 -50M3 -22Q14 -44 24 -50" style="fill:none;stroke:${DK};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${-6 - i * 4} ${-28 - i * 5}l-6 2M${6 + i * 4} ${-28 - i * 5}l6 2" style="stroke:${DK};stroke-width:1.5"/>`).join('')}`
      : `<path d="M-3 -22Q-12 -44 -20 -52M3 -22Q12 -44 20 -52" style="fill:none;stroke:${DK};stroke-width:2"/><circle cx="-20" cy="-52" r="4" style="fill:${DK}"/><circle cx="20" cy="-52" r="4" style="fill:${DK}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})">
      <path d="M-2 -10Q-60 -66 -82 -34Q-88 -4 -4 2Z" style="fill:${f};stroke:${e};stroke-width:3"/><path d="M2 -10Q60 -66 82 -34Q88 -4 4 2Z" style="fill:${f};stroke:${e};stroke-width:3"/>
      <path d="M-3 2Q-64 8 -58 44Q-34 62 -4 20Z" style="fill:${h};stroke:${e};stroke-width:3"/><path d="M3 2Q64 8 58 44Q34 62 4 20Z" style="fill:${h};stroke:${e};stroke-width:3"/>
      ${o.spots === false ? '' : `<circle cx="-50" cy="-34" r="6" style="fill:${e}"/><circle cx="50" cy="-34" r="6" style="fill:${e}"/>`}
      <ellipse cx="0" cy="-2" rx="5" ry="22" style="fill:${DK}"/><circle cx="0" cy="-22" r="6" style="fill:${DK}"/>${ant}</g>`;
  };
  // よこから みた ちょうちょ（はねを とじて とまる、みぎむき）。o.p: 'coil'|'out'|'none'、o.legs: 6|4
  const side = (x, y, s = 1, o = {}) => {
    const f = o.f || YW;
    const p = o.p === 'out' ? `<path d="M24 4Q40 14 46 34" style="fill:none;stroke:${DK};stroke-width:2"/>` : o.p === 'none' ? '' : `<path d="M24 6q8 2 8 8a5 5 0 1 1 -8 -2" style="fill:none;stroke:${DK};stroke-width:2"/>`;
    const legs = (o.legs === 4 ? [4, 12] : [-4, 4, 12]).map(lx => `<path d="M${lx} 6l-4 16" style="stroke:${DK};stroke-width:2"/>`).join('') + (o.legs === 4 ? `<path d="M18 4l4 6" style="stroke:${DK};stroke-width:2"/>` : '');
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M6 -2Q-10 -78 -40 -70Q-56 -40 -26 -4Z" style="fill:${f};stroke:${DK};stroke-width:3"/><path d="M2 -2Q-30 -10 -46 10Q-30 24 -2 4Z" style="fill:${o.h || f};stroke:${DK};stroke-width:3"/>
      <ellipse cx="-4" cy="2" rx="24" ry="5" style="fill:${DK}"/><circle cx="22" cy="0" r="6" style="fill:${DK}"/>
      <path d="M24 -4Q34 -28 44 -38" style="fill:none;stroke:${DK};stroke-width:2"/><circle cx="44" cy="-38" r="3.5" style="fill:${DK}"/>${p}${legs}</g>`;
  };
  // イモムシ（よこから、みぎむき）
  const cat = (x, y, s = 1, col = CAT) => `<g transform="translate(${x} ${y}) scale(${s})">${[-40, -28, -16, -4, 8, 20].map((cx, i) => `<circle cx="${cx}" cy="0" r="${i === 5 ? 11 : 10}" style="fill:${i === 5 ? CATD : col}"/>`).join('')}<circle cx="24" cy="-3" r="2" class="coal"/>${[-34, -10, 14].map(px => `<path d="M${px} 8v6" style="stroke:${CATD};stroke-width:3"/>`).join('')}</g>`;
  // さなぎ（えだに おびで とまる、うえむき）
  const pupa = (x, y, s = 1, col = PUPA, belt = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -36Q16 -20 12 10Q8 30 0 36Q-8 30 -12 10Q-16 -20 0 -36Z" style="fill:${col};stroke:${CATD};stroke-width:2"/><path d="M-4 -30L0 -44L4 -30" style="fill:${col}"/>${belt ? `<path d="M-20 -6Q0 4 20 -6" style="fill:none;stroke:#c9b98f;stroke-width:1.5"/>` : ''}</g>`;
  const egg = (x, y, s = 1, col = '#f0e2b0') => `<ellipse cx="${x}" cy="${y}" rx="${4 * s}" ry="${8 * s}" style="fill:${col};stroke:#c9a66b;stroke-width:1"/>`;
  const leaf = (x, y, s = 1, rot = 0, col = LEAF) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-50 0Q0 -34 50 0Q0 34 -50 0Z" style="fill:${col};opacity:.85"/><path d="M-50 0H44" style="stroke:#d6ecdc;stroke-width:1.5"/></g>`;
  const flower = (x, y, s = 1, col = FL) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-14" rx="9" ry="14" transform="rotate(${a})" style="fill:${col}"/>`).join('')}<circle r="8" style="fill:${C.yellow}"/></g>`;
  const stem = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" style="stroke:${C.green};stroke-width:4"/>`;
  // りんぷん 1まい（うえむき）
  const scale1 = (x, y, s = 1, col = YW, rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M-10 -14Q-12 10 -2 16H2Q12 10 10 -14L6 -10L3 -14L0 -10L-3 -14L-6 -10Z" style="fill:${col};stroke:${DK};stroke-width:1"/><path d="M0 16V24" style="stroke:${DK};stroke-width:2"/></g>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const book = (x, y, s = 1, col = '#c9b98f') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-34" width="100" height="68" rx="4" style="fill:#fffaf0;stroke:${col};stroke-width:3"/><path d="M0 -34V34" style="stroke:${col};stroke-width:2"/></g>`;

  // ---------- きほん（cyb-） ----------
  F['butterfly-basics'] = {
    alt: 'ちょうちょは、こなの ような うろこに おおわれた 4まいの はねを もつ むし',
    svg: `${bfly(160, 96, 1.3)}${cap('4まいの はねの むし')}`,
  };
  F['cyb-order'] = {
    alt: 'チョウと ガは「りんしもく（うろこの はね）」の なかま',
    svg: `${bfly(90, 100, 0.8)}${bfly(230, 100, 0.8, { f: '#c9b49a', ant: 'comb', spots: false })}${T(90, 160, 'チョウ', 'tx-s')}${T(230, 160, 'ガ', 'tx-s')}
      ${cap('うろこの はねの なかま')}`,
  };
  F['cyb-count'] = {
    alt: 'せかいに やく 1まん5000〜1まん8000しゅ、にほんに やく 250しゅの チョウが いる',
    svg: `<circle cx="110" cy="92" r="72" style="fill:#f6ebc4"/>${T(110, 86, 'せかい', 'tx-s')}${T(110, 110, '1まん5000〜', 'tx')}${T(110, 130, '1まん8000', 'tx-s')}
      <circle cx="252" cy="104" r="34" style="fill:#d6ecdc"/>${T(252, 100, 'にほん', 'tx-s')}${T(252, 120, '250', 'tx')}${cap('しらべかたで すこし ちがう')}`,
  };
  F['cyb-body'] = {
    alt: 'からだは あたま・むね・おなかの 3つ。むねに あし 6ぽんと はね 4まい',
    svg: `<g transform="translate(160 92)"><path d="M-6 -14Q-80 -70 -96 -20Q-80 0 -8 0Z" style="fill:${YW};stroke:${DK};stroke-width:2;opacity:.5"/><path d="M6 -14Q80 -70 96 -20Q80 0 8 0Z" style="fill:${YW};stroke:${DK};stroke-width:2;opacity:.5"/>
      <circle cx="0" cy="-34" r="10" style="fill:${C.red}"/><ellipse cx="0" cy="-8" rx="11" ry="16" style="fill:${C.orange}"/><ellipse cx="0" cy="34" rx="8" ry="26" style="fill:${C.blue}"/>
      ${[-12, -4, 4].map(ly => `<path d="M-10 ${ly}l-22 ${8 + ly}M10 ${ly}l22 ${8 + ly}" style="stroke:${DK};stroke-width:2"/>`).join('')}</g>
      ${T(40, 60, 'あたま', 'tx-s')}${L('M62 56L146 58')}${T(40, 92, 'むね', 'tx-s')}${L('M58 88L146 86')}${T(270, 140, 'おなか', 'tx-s')}${L('M246 136L172 126')}
      ${cap('あしは 6ぽん、ぜんぶ むねから')}`,
  };
  F['cyb-legs4'] = {
    alt: 'タテハチョウの なかまは、まえあしが ちいさく、あしが 4ほんに みえる',
    svg: `${side(100, 120, 1.2, { f: C.orange, legs: 4 })}<circle cx="128" cy="128" r="14" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(250, 80, 'まえあしは', 'tx-s')}${T(250, 100, 'ちいさく', 'tx-s')}${T(250, 120, 'かんじる どうぐ', 'tx-s')}
      ${cap('4ほんに みえる')}`,
  };
  F['cyb-head'] = {
    alt: 'あたまには、さきが ふくらんだ しょっかく、おおきな ふくがん、ぜんまいの ように まいた くち',
    svg: `<circle cx="150" cy="104" r="40" style="fill:${DK}"/><circle cx="128" cy="96" r="20" style="fill:#7e8c6a"/><circle cx="172" cy="96" r="20" style="fill:#7e8c6a"/>
      <path d="M140 66Q120 30 100 22M160 66Q180 30 200 22" style="fill:none;stroke:${DK};stroke-width:3"/><circle cx="100" cy="22" r="7" style="fill:${DK}"/><circle cx="200" cy="22" r="7" style="fill:${DK}"/>
      <path d="M150 144q16 4 16 18a10 10 0 1 1 -16 -4" style="fill:none;stroke:${C.orange};stroke-width:4"/>
      ${T(250, 30, 'しょっかく', 'tx-s')}${T(260, 96, 'ふくがん', 'tx-s')}${L('M232 96H194')}${T(240, 160, 'まいた くち', 'tx-s')}${L('M200 158H172')}`,
  };
  F['cyb-moth'] = {
    alt: 'チョウと ガの みわけかた。しょっかくの かたちが いちばん たしか。とまりかたと ひる・よるには れいがいが おおい',
    svg: `${bfly(80, 84, 0.6)}${bfly(240, 84, 0.6, { f: '#c9b49a', ant: 'comb', spots: false })}
      ${T(80, 136, 'さきが ふくらむ', 'tx-s')}${T(240, 136, 'いと・くし', 'tx-s')}${T(160, 160, 'とまりかた・ひるよるは れいがい おおい', 'tx-s')}
      ${cap('しょっかくで みわける')}`,
  };
  F['cyb-life'] = {
    alt: 'たまご、ようちゅう、さなぎ、せいちゅうと すがたを かえて そだつ',
    svg: `${egg(40, 90, 1.6)}${A('M56 90H72')}${cat(112, 94, 0.8)}${A('M144 90H160')}${pupa(184, 90, 0.9)}${A('M206 90H220')}${bfly(266, 92, 0.45)}
      ${T(40, 140, 'たまご', 'tx-s')}${T(104, 140, 'ようちゅう', 'tx-s')}${T(184, 140, 'さなぎ', 'tx-s')}${T(266, 140, 'せいちゅう', 'tx-s')}${cap('すがたを かえて そだつ')}`,
  };
  F['cyb-food'] = {
    alt: 'ようちゅうが たべる しょくぶつは なかまごとに きまって いる。モンシロチョウは キャベツなど アブラナかの は',
    svg: `<circle cx="96" cy="100" r="50" style="fill:#a8d08d"/><circle cx="96" cy="100" r="34" style="fill:#c2e0a8"/><circle cx="96" cy="100" r="16" style="fill:#d9ecc6"/>${cat(104, 56, 0.5)}
      ${bfly(240, 76, 0.45, { f: WH, spots: true })}${T(240, 128, 'モンシロチョウ', 'tx-s')}${A('M208 100Q170 110 150 104')}
      ${cap('こどもは キャベツを たべる')}`,
  };
  F['cyb-poison'] = {
    alt: 'ジャコウアゲハの ようちゅうは どくの ある くさを たべ、その どくを からだに ためる',
    svg: `${leaf(100, 110, 1.1, -10, '#6a9a5a')}${cat(100, 92, 0.9, '#5a4a52')}${T(100, 160, 'どくの ある くさ', 'tx-s')}${A('M160 96H200')}
      ${bfly(256, 94, 0.5, { f: '#3d3a3a', h: '#3d3a3a', edge: '#222', spots: false })}${T(256, 150, 'からだに どく', 'tx-s')}${cap('どくを からだに ためる')}`,
  };
  F['cyb-look'] = {
    alt: 'とまった チョウの しょっかくの さきを みる。ふくらんで いたら チョウ',
    svg: `${stem(110, 190, 120)}${flower(110, 112, 1.1)}${side(110, 92, 0.8, { f: YW })}<circle cx="146" cy="60" r="18" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>
      ${T(240, 70, 'さきは', 'tx-s')}${T(240, 92, 'ふくらんでる？', 'tx-s')}${eyeIcon(240, 130)}`,
  };
  function eyeIcon(x, y) { return `<path d="M${x - 22} ${y}Q${x} ${y - 18} ${x + 22} ${y}Q${x} ${y + 18} ${x - 22} ${y}Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><circle cx="${x}" cy="${y}" r="6" class="coal"/>`; }

  // ---------- そだちかた（cym-） ----------
  F['butterfly-metamorphosis'] = {
    alt: 'さなぎの なかで、イモムシの からだは いちど とけて、チョウの からだに つくりかえられる',
    svg: `${cat(70, 100, 0.9)}${A('M108 100H126')}<g transform="translate(160 100)"><path d="M0 -50Q24 -26 18 14Q12 42 0 50Q-12 42 -18 14Q-24 -26 0 -50Z" style="fill:${PUPA};stroke:${CATD};stroke-width:2"/><ellipse cx="0" cy="6" rx="12" ry="26" style="fill:#d9c27a;opacity:.8"/></g>${A('M190 100H208')}${bfly(258, 100, 0.5)}
      ${cap('なかで つくりかえる')}`,
  };
  F['cym-four'] = {
    alt: 'たまご、ようちゅう、さなぎ、せいちゅうと そだつ「かんぜんへんたい」。セミには さなぎが ない',
    svg: `<circle cx="160" cy="92" r="70" style="fill:none;stroke:${C.gray};stroke-width:2;stroke-dasharray:6 6"/>
      ${egg(160, 28, 1.4)}${cat(240, 96, 0.55)}${pupa(160, 152, 0.6)}${bfly(80, 96, 0.36)}
      ${A('M196 40Q226 60 232 78')}${A('M236 118Q220 146 186 154')}${A('M132 154Q96 146 84 124')}${A('M84 68Q100 40 140 30')}
      ${T(160, 98, 'さなぎが ある', 'tx-s')}`,
  };
  F['cym-days'] = {
    alt: 'モンシロチョウは、たまご 3〜7にち、ようちゅう 10〜15にち、さなぎ 7〜10にち。おとなは 2〜3しゅうかん いきる',
    svg: `${bar(110, 40, 40, 24, C.pale, 'たまご', '3〜7にち')}${bar(110, 74, 100, 24, CAT, 'ようちゅう', '10〜15にち')}${bar(110, 108, 70, 24, PUPA, 'さなぎ', '7〜10にち')}${bar(110, 142, 120, 24, '#e9e4d4', 'おとな', '2〜3しゅう')}
      ${cap('たまごから おとなまで 2〜3しゅう')}`,
  };
  F['cym-molt'] = {
    alt: 'ようちゅうは かわを ぬいで おおきく なる。アゲハや シロチョウは 5れい、かわを ぬぐのは 4かい',
    svg: `${[0, 1, 2, 3, 4].map(i => cat(34 + i * 58, 100, 0.3 + i * 0.1)).join('')}${[0, 1, 2, 3].map(i => T(56 + i * 58, 70, 'ぬぐ', 'tx-s')).join('')}
      ${[1, 2, 3, 4, 5].map(i => T(28 + (i - 1) * 58, 140, i + 'れい', 'tx-s')).join('')}${cap('4かい ぬいで 5れいに')}`,
  };
  F['cym-pupa'] = {
    alt: 'さなぎには、いとの おびで とめる「おびさなぎ」と、さかさに ぶらさがる「たれさなぎ」が ある',
    svg: `<path d="M40 40V180" style="stroke:${C.brown};stroke-width:8"/>${pupa(70, 110, 1, PUPA)}<path d="M44 106Q60 118 92 104" style="fill:none;stroke:#8a7a5a;stroke-width:1.5"/><path d="M44 150L62 142" style="stroke:#8a7a5a;stroke-width:2"/>
      <path d="M190 40H300" style="stroke:${C.brown};stroke-width:8"/><path d="M245 40V52" style="stroke:#8a7a5a;stroke-width:3"/>${pupa(245, 88, 1, '#c9b98f', false).replace('translate(245 88)', 'translate(245 88) rotate(180)')}
      ${T(80, 190, 'おびで とめる', 'tx-s')}${T(245, 160, 'ぶらさがる', 'tx-s')}`,
  };
  F['cym-soup'] = {
    alt: 'さなぎの なかで、ようちゅうは しょうかの えきで じぶんの からだを とかし、スープの ように なる',
    svg: `<g transform="translate(160 96)"><path d="M0 -76Q36 -40 28 20Q20 64 0 76Q-20 64 -28 20Q-36 -40 0 -76Z" style="fill:${PUPA};stroke:${CATD};stroke-width:3"/><path d="M-24 -6Q0 -14 24 -6V30Q12 60 0 64Q-12 60 -24 30Z" style="fill:#d9c27a"/>
      ${[[-10, 10], [8, 20], [-4, 36], [12, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:#f0e2b0"/>`).join('')}</g>
      ${T(262, 96, 'とろとろの', 'tx-s')}${T(262, 116, 'スープ', 'tx-s')}${L('M236 104H184')}`,
  };
  F['cym-disc'] = {
    alt: 'とけずに のこる「せいちゅうげんき」が、スープを えいようにして、め・はね・あしに そだつ',
    svg: `<rect x="20" y="40" width="120" height="110" rx="20" style="fill:#d9c27a;opacity:.7"/>${[[50, 70], [100, 80], [60, 120], [110, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" style="fill:${C.blue}"/>`).join('')}
      ${A('M150 96H180')}<g transform="translate(244 96)"><path d="M-4 -6Q-50 -50 -60 -16Q-52 4 -4 4Z" style="fill:${YW};stroke:${DK};stroke-width:2"/><path d="M4 -6Q50 -50 60 -16Q52 4 4 4Z" style="fill:${YW};stroke:${DK};stroke-width:2"/><ellipse cx="0" cy="6" rx="5" ry="22" style="fill:${DK}"/></g>
      ${T(80, 170, 'はねの もと', 'tx-s')}${T(244, 170, 'はねに そだつ', 'tx-s')}`,
  };
  F['cym-ct'] = {
    alt: 'いきた さなぎを エックスせんで みると、いきを する くだは さいしょから おとなに ちかい かたちで、ふとく なるだけだった',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${70 + i * 90} 96)"><path d="M0 -60Q28 -30 22 16Q16 50 0 60Q-16 50 -22 16Q-28 -30 0 -60Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/><path d="M0 -40V40M0 -20L-14 -6M0 -20L14 -6M0 10L-14 24M0 10L14 24" style="fill:none;stroke:${C.blue};stroke-width:${2 + i * 1.5}"/></g>`).join('')}
      ${T(70, 176, '1にちめ', 'tx-s')}${T(250, 176, 'あと', 'tx-s')}${A('M100 176H220')}${T(160, 30, 'いきの くだは ふとく なるだけ', 'tx-s')}`,
  };
  F['cym-pattern'] = {
    alt: 'モンシロチョウの さなぎは はじめ みどりで、やがて ちゃいろっぽく すきとおり、なかの はねの もようが みえて くる',
    svg: `${pupa(80, 96, 1.3, PUPA)}${A('M120 96H190')}<g transform="translate(240 96) scale(1.3)"><path d="M0 -36Q16 -20 12 10Q8 30 0 36Q-8 30 -12 10Q-16 -20 0 -36Z" style="fill:#d8cfb4;stroke:${CATD};stroke-width:2;opacity:.9"/><path d="M-8 -6Q-2 -18 6 -8V12Q0 18 -8 12Z" style="fill:${WH};stroke:${DK};stroke-width:1"/><circle cx="0" cy="2" r="2.5" style="fill:${DK}"/></g>
      ${T(80, 160, 'みどり', 'tx-s')}${T(240, 160, 'もようが みえる', 'tx-s')}${cap('1しゅうかんから 10か くらい')}`,
  };
  F['cym-look'] = {
    alt: 'キャベツの はの うらを みて、たまご・ようちゅう・さなぎを さがす。さなぎは みるだけ',
    svg: `${leaf(160, 96, 2.4, -6, '#9fcf7f')}${egg(100, 86, 1)}${egg(112, 98, 1)}${cat(180, 90, 0.6)}${pupa(250, 100, 0.6)}${eyeIcon(60, 160)}
      ${T(170, 170, 'はの うらを みる', 'tx-s')}`,
  };

  // ---------- くちと あし（cyp-） ----------
  F['butterfly-mouth'] = {
    alt: 'チョウの くちは ながい ストローの ような くだ。はなに さしこんで みつを すう',
    svg: `${stem(230, 190, 130)}${flower(230, 120, 1.6)}${side(130, 92, 1.1, { p: 'none' })}<path d="M156 96Q196 96 222 116" style="fill:none;stroke:${DK};stroke-width:2.5"/>
      ${cap('ストローで みつを すう')}`,
  };
  F['cyp-two'] = {
    alt: 'くちは ひだりと みぎの 2ほんの あごが くっついて、あいだに 1ぽんの くだが できた もの',
    svg: `<path d="M60 60A40 40 0 0 1 140 60Z" style="fill:${C.orange}"/><path d="M180 60A40 40 0 0 0 260 60" style="fill:none"/><path d="M180 60A40 40 0 0 1 260 60Z" style="fill:${C.orange}"/>
      <path d="M60 60H140M180 60H260" style="stroke:${C.orange};stroke-width:4"/><path d="M80 60A20 18 0 0 1 120 60" style="fill:#ffffff"/><path d="M200 60A20 18 0 0 1 240 60" style="fill:#ffffff"/>
      ${T(100, 92, 'ひだり', 'tx-s')}${T(220, 92, 'みぎ', 'tx-s')}${A('M160 104V120')}
      <g transform="translate(160 150)"><circle r="30" style="fill:${C.orange}"/><circle r="12" style="fill:#ffffff"/><path d="M-30 0H-12M12 0H30" style="stroke:${DK};stroke-width:2"/></g>${T(240, 154, 'まんなかが くだ', 'tx-s')}`,
  };
  F['cyp-coil'] = {
    alt: 'つかわない ときは、くちを ぜんまいの ように まいて あたまの したに しまう',
    svg: `${side(90, 100, 1.2, { p: 'coil' })}<circle cx="120" cy="114" r="18" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>
      ${side(240, 100, 1, { p: 'out' })}${T(90, 170, 'しまう', 'tx-s')}${T(250, 170, 'のばす', 'tx-s')}`,
  };
  F['cyp-zip'] = {
    alt: 'うまれた ばかりの チョウの くちは 2ほんに わかれて いて、まいたり のばしたり して ファスナーの ように つなぐ',
    svg: `<path d="M40 70Q140 64 200 50" style="fill:none;stroke:${C.orange};stroke-width:6"/><path d="M40 82Q140 96 200 110" style="fill:none;stroke:${C.orange};stroke-width:6"/>${T(120, 40, 'わかれて いる', 'tx-s')}
      ${A('M210 80H236')}<path d="M246 72H300M246 84H300" style="stroke:${C.orange};stroke-width:6"/>${[250, 260, 270, 280, 290].map(zx => `<path d="M${zx} 72v12" style="stroke:${DK};stroke-width:1.5"/>`).join('')}${T(272, 110, 'つながる', 'tx-s')}
      ${cap('まいたり のばしたり して つなぐ')}`,
  };
  F['cyp-sponge'] = {
    alt: 'くちの つなぎめの すきまが スポンジの ように えきを すいこみ、なかの くだで すいあげる',
    svg: `<rect x="40" y="70" width="240" height="44" rx="22" style="fill:${C.orange}"/><rect x="40" y="84" width="240" height="16" style="fill:#ffffff"/>
      ${[60, 90, 120, 150, 180, 210, 240, 266].map(sx => `<path d="M${sx} 70v14" style="stroke:#ffffff;stroke-width:3"/>`).join('')}${[70, 130, 190, 250].map(dx => `<circle cx="${dx}" cy="54" r="5" style="fill:${C.water}"/>`).join('')}
      ${A('M260 92H300')}${T(110, 36, 'すきまが スポンジ', 'tx-s')}${T(170, 140, 'なかの くだが ストロー', 'tx-s')}${cap('ストローと スポンジが ひとつに')}`,
  };
  F['cyp-taste'] = {
    alt: 'アゲハの メスは、たまごを うむ まえに まえあしで はっぱの あじを みる',
    svg: `${leaf(150, 130, 1.8, -4, '#4f9a6a')}${side(150, 88, 1.1, { p: 'none', legs: 6 })}<circle cx="160" cy="114" r="14" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${say(210, 24, 100, 36, 'あじみ', 172, 100)}${cap('まえあしで あじを みる')}`,
  };
  F['cyp-gene'] = {
    alt: 'まえあしの あじを かんじる うけては、たまごを うむ きっかけの「シネフリン」だけに はんのうする。はたらきを よわめると たまごを うまなく なった',
    svg: `${chip(70, 80, 'シネフリン', C.pale, 40)}${A('M114 80H150')}<path d="M164 60h30v40h-30z" style="fill:${C.green}"/>${T(180, 124, 'うけて', 'tx-s')}${A('M200 80H230')}${egg(260, 80, 1.6)}
      ${T(260, 124, 'うむ', 'tx-s')}<path d="M110 144h22v26h-22z" style="fill:${C.gray}"/>${egg(170, 157, 1.2)}${ng(170, 157, 12)}${T(250, 162, 'よわめると', 'tx-s')}${T(250, 182, 'うまない', 'tx-s')}`,
  };
  F['cyp-foreleg'] = {
    alt: 'タテハチョウの まえあしは みじかく ちいさく、あるかずに かんじる どうぐに なって いる',
    svg: `${side(130, 110, 1.4, { f: C.orange, legs: 4 })}<circle cx="161" cy="118" r="16" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(250, 100, 'あるかない', 'tx-s')}${T(250, 120, 'かんじる', 'tx-s')}
      ${cap('みじかい まえあし')}`,
  };
  F['cyp-look'] = {
    alt: 'はなに とまった チョウの くちが はなの どこに はいるか、とびたつ ときに まかれるかを みる',
    svg: `${stem(110, 190, 130)}${flower(110, 122, 1.4)}${side(80, 86, 0.9, { p: 'out' })}${eyeIcon(250, 70)}${T(240, 130, 'くちは どこ？', 'tx-s')}${T(240, 150, 'まく？', 'tx-s')}`,
  };

  // ---------- りんぷん（cys-） ----------
  F['butterfly-scales'] = {
    alt: 'はねに さわると つく こなは「りんぷん」と いう ちいさな うろこ',
    svg: `${bfly(100, 96, 0.9)}<circle cx="146" cy="70" r="14" style="fill:none;stroke:${C.orange};stroke-width:2"/>${A('M162 70L188 76')}
      <circle cx="248" cy="80" r="56" style="fill:#fffaf0;stroke:${C.orange};stroke-width:2"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => scale1(214 + c * 22 + (r % 2) * 11, 56 + r * 22, 0.8, r === 1 && c === 1 ? C.orange : YW)).join('')).join('')}
      ${cap('こなは ちいさな うろこ')}`,
  };
  F['cys-hair'] = {
    alt: 'りんぷんは、からだの けが かわった もの と かんがえられて いる',
    svg: `<path d="M80 150V60" style="stroke:${DK};stroke-width:3"/><path d="M80 150Q76 100 86 60" style="fill:none;stroke:${DK};stroke-width:2"/>${T(80, 176, 'け', 'tx-s')}
      ${A('M120 104H180')}${scale1(240, 100, 3)}${T(240, 176, 'うろこ', 'tx-s')}`,
  };
  F['cys-tile'] = {
    alt: 'りんぷんは やねの かわらの ように かさなり、うちわの えの ような ねもとが はねの あなに ささって いる',
    svg: `<rect x="20" y="20" width="170" height="150" rx="8" style="fill:#f6ebc4"/>${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => scale1(40 + c * 32 + (r % 2) * 14, 40 + r * 28, 1.1, YW)).join('')).join('')}
      <circle cx="258" cy="96" r="50" style="fill:#fffaf0;stroke:${C.gray};stroke-width:2"/>${scale1(258, 78, 2.2)}<ellipse cx="258" cy="140" rx="7" ry="4" style="fill:${DK}"/>${T(258, 170, 'ねもとの あな', 'tx-s')}`,
  };
  F['cys-mosaic'] = {
    alt: 'りんぷんは 1まいずつ じぶんの いろを もち、ならんで はねの もようを つくる',
    svg: `${[...Array(7)].map((_, r) => [...Array(12)].map((_, c) => { const dx = c - 5.5, dy = r - 3; const col = dx * dx + dy * dy * 3 < 8 ? DK : (c + r) % 5 === 0 ? C.orange : YW; return `<rect x="${40 + c * 20}" y="${30 + r * 20}" width="18" height="18" rx="3" style="fill:${col}"/>`; }).join('')).join('')}
      ${cap('いろの つぶで もよう')}`,
  };
  F['cys-two'] = {
    alt: 'りんぷんの いろには、しきその いろと、こまかい かたちが ひかりを はねかえす「こうぞうしょく」が ある',
    svg: `${scale1(90, 90, 3.2, '#3d3a3a')}${T(90, 172, 'しきその いろ', 'tx-s')}
      ${scale1(230, 90, 3.2, MO)}${[0, 1, 2, 3].map(i => `<path d="M${214 + i * 10} 54V120" style="stroke:#cfe3f5;stroke-width:2"/>`).join('')}${T(230, 172, 'かたちの いろ', 'tx-s')}`,
  };
  F['cys-morpho'] = {
    alt: 'モルフォチョウの あおは しきそでは なく、りんぷんの すじの よこの でっぱりで ひかりが かさなって うまれる',
    svg: `${bfly(80, 96, 0.6, { f: MO, h: MO, edge: '#2f3d55', spots: false })}
      <g transform="translate(220 100)"><path d="M0 60V-50" style="stroke:${C.gray};stroke-width:6"/>${[-40, -24, -8, 8, 24, 40].map(py => `<path d="M0 ${py}h-22M0 ${py}h22" style="stroke:${C.gray};stroke-width:4"/>`).join('')}
      <path d="M-70 -60L-24 -30" class="arw"/><path d="M24 -30L70 -60" style="stroke:${MO};stroke-width:4"/></g>${T(282, 30, 'あお', 'tx-s')}${cap('でっぱりで ひかりが かさなる')}`,
  };
  F['cys-bubble'] = {
    alt: 'シャボンだまの にじいろも、うすい まくで はねかえった ひかりが かさなって できる「かたちの いろ」',
    svg: `<circle cx="90" cy="90" r="56" style="fill:#e8f2f5;stroke:${C.purple};stroke-width:3"/><path d="M50 70Q90 40 130 70" style="fill:none;stroke:${C.yellow};stroke-width:4"/><path d="M48 100Q90 80 132 100" style="fill:none;stroke:${C.pink};stroke-width:4"/>
      ${bfly(240, 96, 0.55, { f: MO, h: MO, edge: '#2f3d55', spots: false })}${T(160, 96, '＝', 'tx-b')}${cap('どちらも かたちの いろ')}`,
  };
  F['cys-water'] = {
    alt: 'りんぷんは、はねが みずを はじくのを たすけ、たいおんを ととのえる',
    svg: `<path d="M30 130Q160 90 290 130" style="fill:${YW};stroke:${DK};stroke-width:3"/>${[70, 130, 190, 250].map(dx => `<circle cx="${dx}" cy="${104 - (dx === 130 || dx === 190 ? 8 : 0)}" r="10" style="fill:${C.water}"/>`).join('')}
      ${sun(270, 40, 14)}${cap('みずを はじく、あたたまる')}`,
  };
  F['cys-scent'] = {
    alt: 'シロチョウや シジミチョウの なかまの オスには、においを だす りんぷんを もつ ものが いて、メスを ひきよせる',
    svg: `${bfly(90, 100, 0.55, { f: WH })}${[0, 1, 2].map(i => `<path d="M${130 + i * 20} ${80 + i * 6}q8 -8 0 -16q-8 -8 0 -16" style="fill:none;stroke:${C.yellow};stroke-width:2.5"/>`).join('')}
      ${bfly(250, 100, 0.55, { f: WH })}${T(90, 160, 'オス', 'tx-s')}${T(250, 160, 'メス', 'tx-s')}${cap('レモンの ような におい')}`,
  };
  F['cys-uv'] = {
    alt: 'モンシロチョウを しがいせんで しゃしんに とると、オスは くろく、メスは しろく うつる',
    svg: `<rect x="20" y="30" width="280" height="130" rx="10" style="fill:#3a4152"/>${bfly(90, 100, 0.55, { f: '#2a2a2a', h: '#2a2a2a', edge: '#555', spots: false })}${bfly(230, 100, 0.55, { f: '#f2f2f2', h: '#f2f2f2', edge: '#999', spots: false })}
      ${T(90, 150, 'オス', 'tx-w')}${T(230, 150, 'メス', 'tx-w')}${cap('しがいせんの しゃしん')}`,
  };
  F['cys-look'] = {
    alt: 'ずかんや ひょうほんで はねを みる。むしめがねで いろの つぶが みえる。かがやく はねは みる むきで いろが かわるか くらべる',
    svg: `${bfly(110, 96, 0.8, { f: MO, h: MO, edge: '#2f3d55', spots: false })}<circle cx="226" cy="90" r="40" style="fill:#e8f2f5;opacity:.6;stroke:${C.gray};stroke-width:6"/><path d="M254 118L292 156" style="stroke:${C.brown};stroke-width:10;stroke-linecap:round"/>
      ${cap('むきを かえて みる')}`,
  };

  // ---------- れきし（cyh-） ----------
  F['butterfly-history'] = {
    alt: 'メーリアンは、むしを そだてて、たまご・ようちゅう・さなぎ・せいちゅうと たべる しょくぶつを 1まいの えに かいた',
    svg: `<rect x="40" y="20" width="240" height="160" rx="6" style="fill:#fffaf0;stroke:#c9b98f;stroke-width:4"/>${leaf(160, 120, 1.6, -20)}${cat(130, 112, 0.6)}${pupa(220, 120, 0.6)}${bfly(200, 64, 0.45)}${egg(110, 128, 1)}`,
  };
  F['cyh-old'] = {
    alt: 'むかしの ヨーロッパでは、けむしは しんだ ものから うまれると かんがえる ひとが いた',
    svg: `<path d="M40 150Q160 120 280 150V170H40Z" style="fill:${C.brown};opacity:.6"/>${cat(160, 120, 0.8, '#b7a37a')}${T(220, 70, '？', 'tx-b')}${say(40, 30, 140, 36, 'ここから うまれる？', 140, 110)}`,
  };
  F['cyh-azuma'] = {
    alt: 'むかしの にほんの れきしの ほん『あずまかがみ』には、チョウの たいぐんを よくない ことの まえぶれと かんがえ、おいのりを した ことが かかれて いる',
    svg: `${[[60, 50], [110, 40], [160, 60], [210, 36], [260, 54], [90, 80], [190, 84]].map(([x, y]) => bfly(x, y, 0.22, { f: WH })).join('')}
      <path d="M110 170V130H210V170" style="fill:none;stroke:${C.red};stroke-width:6"/><path d="M96 130H224" style="stroke:${C.red};stroke-width:8"/>${T(160, 190, 'おいのり', 'tx-s')}`,
  };
  F['cyh-rows'] = {
    alt: 'そのころは、たまご・ようちゅう・さなぎ・せいちゅうを、ばらばらに れつに ならべて かくのが ふつうだった',
    svg: `<rect x="20" y="40" width="280" height="110" rx="6" style="fill:#fffaf0;stroke:#c9b98f;stroke-width:3"/>${egg(50, 96, 1.4)}${cat(120, 96, 0.6)}${pupa(194, 96, 0.6, '#c9b98f')}${bfly(262, 98, 0.32)}
      ${T(160, 176, 'たべる くさは かいて いない', 'tx-s')}`,
  };
  F['cyh-1669'] = {
    alt: '1669ねん、スワンメルダムが むしの ほんを だした',
    svg: `${yearTag(160, 36, '1669ねん')}${book(160, 110, 1.2)}${cat(130, 106, 0.4)}${bfly(196, 106, 0.22)}${cap('スワンメルダムの むしの ほん')}`,
  };
  F['cyh-1679'] = {
    alt: '1679ねん、メーリアンが けむしと その へんたいを かいた ほんを だした',
    svg: `${yearTag(160, 36, '1679ねん')}${book(160, 110, 1.2)}${leaf(140, 116, 0.5, -10)}${cat(136, 106, 0.35)}${pupa(186, 112, 0.35)}${cap('メーリアンの けむしの ほん')}`,
  };
  F['cyh-plant'] = {
    alt: 'メーリアンは、むしの そだつ すがたを、その ようちゅうが たべる しょくぶつと いっしょに ひとつの ながれで かいた',
    svg: `${stem(160, 190, 40)}${leaf(110, 80, 0.8, -20)}${leaf(210, 120, 0.8, 20)}${egg(100, 92, 0.9)}${cat(214, 112, 0.5)}${pupa(130, 140, 0.5)}${bfly(220, 54, 0.4)}
      ${A('M112 100Q160 120 196 112')}${A('M210 130Q180 160 144 150')}${A('M142 126Q180 90 206 70')}`,
  };
  F['cyh-1705'] = {
    alt: '1699〜1701ねんに みなみアメリカの スリナムへ いき、1705ねんに ほんを だした',
    svg: `<circle cx="90" cy="100" r="60" style="fill:#d6ecdc"/>${T(90, 104, 'スリナム', 'tx-s')}${star(110, 70, 8, C.red)}
      ${yearTag(230, 50, '1699〜1701')}${yearTag(230, 100, '1705 ほん')}${T(230, 150, 'やく 60ぶ', 'tx-s')}`,
  };
  F['cyh-now'] = {
    alt: '2011ねんに まえあしで あじを みる いでんし、2013ねんに いきた さなぎの なかを エックスせんで みた',
    svg: `${yearTag(90, 40, '2011')}${side(90, 120, 0.8, { p: 'none' })}<circle cx="106" cy="134" r="12" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${yearTag(230, 40, '2013')}<g transform="translate(230 116)"><path d="M0 -44Q20 -22 16 12Q12 36 0 44Q-12 36 -16 12Q-20 -22 0 -44Z" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/><path d="M0 -30V30" style="stroke:${C.blue};stroke-width:3"/></g>`,
  };
  F['cyh-table'] = {
    alt: 'チョウの れきし。かまくらじだいの あずまかがみ、1669ねん スワンメルダム、1679ねん メーリアン、1705ねん スリナムの ほん、2011ねん あしの あじ、2013ねん さなぎの なか',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[36, 'むかし', 'まえぶれ'], [92, '1669', 'むしの ほん'], [146, '1679', 'けむし'], [198, '1705', 'スリナム'], [248, '2011', 'あし'], [296, '2013', 'さなぎ']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.gray, C.brown, C.green, C.orange, C.blue, C.purple][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ わかって きた')}`,
  };
  F['cyh-look'] = {
    alt: 'としょかんの ずかんで、ようちゅう・さなぎ・せいちゅうと たべる しょくぶつが いっしょに のって いるか みる',
    svg: `${book(110, 100, 1.5)}${leaf(80, 110, 0.4, -10)}${cat(80, 100, 0.3)}${bfly(146, 98, 0.25)}${eyeIcon(250, 100)}${cap('いっしょに のってる？')}`,
  };

  // ---------- ことば（cyw-） ----------
  F['butterfly-words'] = {
    alt: '「ちょう」は かんじ「蝶」の おと。むかしの にほんの なまえは「かはひらこ」',
    svg: `${bfly(160, 90, 0.8)}${T(60, 40, 'ちょう', 'tx-b')}${T(260, 40, 'かはひらこ', 'tx')}${cap('ちょうちょの なまえ')}`,
  };
  F['cyw-sound'] = {
    alt: '「蝶」の よみは、ちゅうごくの タプから テフ、テオ、チョウと かわった',
    svg: `${flow(['タプ', 'テフ', 'テオ', 'チョウ'], 90, 50, 74, 28, [C.grayL, C.pale, C.pale, '#f6ebc4'])}${T(50, 140, 'ちゅうごく', 'tx-s')}${T(160, 140, 'にほん', 'tx-s')}
      ${cap('「てふてふ」と かいた なごり')}`,
  };
  F['cyw-kawahirako'] = {
    alt: 'へいあんじだいの じてん『しんせんじきょう』に「かはひらこ」と いう よみが ある',
    svg: `${book(110, 100, 1.6)}${T(84, 94, 'かは', 'tx')}${T(84, 118, 'ひらこ', 'tx')}${bfly(140, 104, 0.3)}${T(250, 80, 'へいあん', 'tx-s')}${T(250, 104, 'じだいの', 'tx-s')}${T(250, 128, 'じてん', 'tx-s')}`,
  };
  F['cyw-kanji'] = {
    alt: '「蝶」は「虫」と「枼（よう）」を あわせた じ。「枼」は「葉」の もとの かたちで、うすく ひらひらする もの',
    svg: `${T(160, 90, '蝶', 'tx-b').replace('class="tx-b"', 'class="tx-b" style="font-size:72px"')}<rect x="118" y="24" width="40" height="82" rx="6" style="fill:none;stroke:${C.green};stroke-width:2"/><rect x="160" y="24" width="42" height="82" rx="6" style="fill:none;stroke:${C.orange};stroke-width:2"/>
      ${T(138, 130, 'むし', 'tx-s')}${T(184, 150, 'うすい は', 'tx-s')}${leaf(262, 80, 0.5, -20)}${cap('うすく ひらひら')}`,
  };
  F['cyw-spring'] = {
    alt: '「ちょうちょう」は はるの きごに なる',
    svg: `${flower(70, 130, 1.2)}${flower(250, 140, 1)}${stem(70, 190, 146)}${stem(250, 190, 154)}${bfly(160, 70, 0.5)}${sun(280, 40, 12)}${cap('はるの ことば')}`,
  };
  F['cyw-hinge'] = {
    alt: 'ドアの かなぐ「ちょうつがい」は、2まいの いたが 1ぽんの じくで つながり、チョウの はねの ように ひらく',
    svg: `<rect x="100" y="40" width="50" height="110" rx="4" style="fill:#c7cfd2;stroke:${C.gray};stroke-width:2"/><rect x="170" y="40" width="50" height="110" rx="4" style="fill:#c7cfd2;stroke:${C.gray};stroke-width:2"/><rect x="150" y="34" width="20" height="122" rx="8" style="fill:${C.gray}"/>
      ${[[125, 64], [125, 126], [195, 64], [195, 126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${bfly(270, 70, 0.3)}${cap('はねの ように ひらく')}`,
  };
  F['cyw-hana'] = {
    alt: '「ちょうよ はなよ」は、こどもを とても かわいがって だいじに そだてる ようす',
    svg: `${adult(110, 64, 0.9, { shirt: C.pink })}${kid(170, 96, 0.7, { hair: 'pony', blush: true })}${bfly(250, 60, 0.3)}${flower(260, 130, 0.9)}${cap('だいじに だいじに')}`,
  };
  F['cyw-butter'] = {
    alt: 'えいごの バタフライは、ふるい えいごの「バターの ハエ」から。なぜ バターなのかは はっきり しない',
    svg: `<rect x="40" y="90" width="80" height="44" rx="6" style="fill:${C.yellow}"/>${T(80, 116, 'バター', 'tx-s')}${T(140, 116, '＋', 'tx-b')}${T(200, 116, 'フライ', 'tx-s')}${bfly(270, 100, 0.4)}
      ${T(160, 60, 'バタフライ', 'tx-b')}${cap('なぜ バター？ いくつかの せつ')}`,
  };
  F['cyw-stomach'] = {
    alt: 'えいごでは、しんぱいで おなかが そわそわする ことを「おなかの なかの チョウ」と いう',
    svg: `${kid(110, 60, 1.2, { mouth: 'flat' })}<ellipse cx="110" cy="112" rx="18" ry="20" style="fill:none;stroke:${C.orange};stroke-width:2;stroke-dasharray:4 3"/>${bfly(104, 108, 0.12)}${bfly(116, 118, 0.1)}
      ${say(170, 40, 130, 36, 'そわそわ', 130, 100)}${cap('おなかの なかの チョウ')}`,
  };
  F['cyw-papillon'] = {
    alt: 'フランスごで チョウは パピヨン。ラテンごの パピリオから',
    svg: `${T(90, 70, 'パピリオ', 'tx')}${T(90, 94, 'ラテンご', 'tx-s')}${A('M140 82H180')}${T(240, 70, 'パピヨン', 'tx')}${T(240, 94, 'フランスご', 'tx-s')}${bfly(160, 140, 0.35)}`,
  };
  F['cyw-tent'] = {
    alt: 'えいごの パビリオンも パピリオから。おおきな テントが はねを ひろげた チョウに にて いたから',
    svg: `<path d="M40 160L100 60L160 160Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:3"/><path d="M100 60V40" style="stroke:${C.brown};stroke-width:3"/><path d="M100 40l14 6l-14 6" style="fill:${C.red}"/>
      ${T(180, 110, '＝', 'tx-b')}${bfly(250, 110, 0.5)}${cap('テントは チョウに にて いた')}`,
  };
  F['cyw-look'] = {
    alt: 'いえの ドアの ちょうつがいを みる。ひらくと はねの ように ひらくか。ゆびを はさまない よう みるだけ',
    svg: `<rect x="60" y="20" width="110" height="170" rx="4" style="fill:#e6d3b3;stroke:${C.brown};stroke-width:3"/><rect x="52" y="50" width="12" height="28" rx="3" style="fill:${C.gray}"/><rect x="52" y="130" width="12" height="28" rx="3" style="fill:${C.gray}"/>
      <circle cx="58" cy="64" r="20" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${eyeIcon(250, 70)}${T(250, 130, 'みるだけ', 'tx-s')}`,
  };
})();
