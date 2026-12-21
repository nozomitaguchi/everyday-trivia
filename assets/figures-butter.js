// バターの絵（btb- きほん、btc- クリームから バター、btm- つくりかた、bts- かたさ、bth- れきし、btw- ことば）。部品は figures-kit2.js。
// 色の約束：バター＝きいろ（#f3dc8a）、クリーム・ぎゅうにゅう＝しろ（うすい はいいろの ふち）、あぶらの つぶの まく＝あお、みず＝みずいろ、
// あぶらの けっしょう＝しろい ろっかく、あつい＝だいだい、つめたい＝あお、むかし＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow } = window.AHA_KIT2;
  const BUT = '#f3dc8a', BUTD = '#d9b84f', MILK = '#ffffff', EDGE = '#c9cfd1', MEM = C.blue, COLD = C.blue, HOT = C.orange;
  // バターの かたまり（ななめうえから）。x,y は まえの めんの ひだりうえ
  const stick = (x, y, w = 90, h = 36, d = 18, col = BUT) => `<path d="M${x} ${y}L${x + d} ${y - d * 0.7}H${x + w + d}L${x + w} ${y}Z" style="fill:#f8e9b0;stroke:${BUTD};stroke-width:1.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${col};stroke:${BUTD};stroke-width:1.5"/>
    <path d="M${x + w} ${y}L${x + w + d} ${y - d * 0.7}V${y + h - d * 0.7}L${x + w} ${y + h}Z" style="fill:#e3c766;stroke:${BUTD};stroke-width:1.5"/>`;
  // バターの はこ
  const pack = (x, y, w = 110, h = 56, label = 'バター', col = '#e9f1ec') => `<path d="M${x} ${y}L${x + 20} ${y - 14}H${x + w + 20}L${x + w} ${y}Z" style="fill:#f4f7f5;stroke:${C.gray};stroke-width:1.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${col};stroke:${C.gray};stroke-width:1.5"/>
    <path d="M${x + w} ${y}L${x + w + 20} ${y - 14}V${y + h - 14}L${x + w} ${y + h}Z" style="fill:#d9e4dd;stroke:${C.gray};stroke-width:1.5"/>
    ${label ? T(x + w / 2, y + h / 2 + 5, label, 'tx') : ''}`;
  // あぶらの つぶ（まくつき）
  const glob = (x, y, r = 12, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${o.fill || '#fbf1c8'};stroke:${o.broken ? 'none' : MEM};stroke-width:${o.mw || 2};${o.dash ? 'stroke-dasharray:4 3' : ''}"/>${o.xtal ? xtal(x - r * 0.3, y - r * 0.1, r * 0.35) + xtal(x + r * 0.35, y + r * 0.25, r * 0.3) : ''}`;
  // あぶらの けっしょう（ちいさな ろっかく）
  const xtal = (x, y, r = 4) => `<path d="M${x - r} ${y}L${x - r / 2} ${y - r * 0.87}H${x + r / 2}L${x + r} ${y}L${x + r / 2} ${y + r * 0.87}H${x - r / 2}Z" style="fill:#ffffff;stroke:#b8a35a;stroke-width:1"/>`;
  // うし
  const cow = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-18" width="64" height="34" rx="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>
    <path d="M-20 -14q8 6 4 14q-8 2 -10 -6zM6 -4q10 -2 12 8q-6 6 -14 0z" style="fill:#4a3b30"/>
    <rect x="-28" y="12" width="7" height="20" rx="2" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="18" y="12" width="7" height="20" rx="2" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>
    <ellipse cx="38" cy="-14" rx="14" ry="11" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><ellipse cx="44" cy="-9" rx="7" ry="5" style="fill:${C.pink}"/>
    <circle cx="34" cy="-17" r="1.8" class="coal"/><path d="M30 -24l-4 -6M42 -24l4 -6" style="stroke:${C.brown};stroke-width:2.5;stroke-linecap:round"/>
    <path d="M-34 -6q-8 4 -6 14" style="fill:none;stroke:${C.gray};stroke-width:2"/><ellipse cx="-6" cy="18" rx="8" ry="5" style="fill:${C.pink}"/></g>`;
  // ぎゅうにゅうパック
  const carton = (x, y, s = 1, label = 'ぎゅうにゅう') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 20L12 0H48L60 20V110H0Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><path d="M0 20H60" style="stroke:${C.gray};stroke-width:1.5"/><rect x="6" y="44" width="48" height="40" rx="4" style="fill:${C.waterL}"/>${T(30, 70, label, 'tx-s')}</g>`;
  // とうめいな いれもの（ペットボトル）。fill: なかみ
  const bottle = (x, y, inner = '', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-70" width="20" height="10" rx="2" style="fill:${C.blue}"/><path d="M-10 -60Q-30 -50 -30 -30V50Q-30 60 -20 60H20Q30 60 30 50V-30Q30 -50 10 -60Z" style="fill:#eef6f8;stroke:${C.gray};stroke-width:1.5"/>${inner}</g>`;
  // おんどけい
  const thermo = (x, y, label, col = HOT, lv = 0.6) => `<rect x="${x - 6}" y="${y - 60}" width="12" height="60" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="${x - 3}" y="${y - 60 * lv}" width="6" height="${60 * lv}" style="fill:${col}"/><circle cx="${x}" cy="${y + 6}" r="9" style="fill:${col}"/>${label ? T(x, y + 32, label, 'tx-s') : ''}`;
  // きの おけ（たてがたの バターチャーン）
  const churn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 0L-20 -70H20L26 0Z" style="fill:${C.brown}"/><path d="M-24 -20H24M-22 -50H22" style="stroke:#7a5636;stroke-width:3"/><path d="M0 -70V-104" style="stroke:#7a5636;stroke-width:5;stroke-linecap:round"/><ellipse cx="0" cy="-70" rx="20" ry="5" style="fill:#8a6440"/></g>`;
  // えんしんぶんりき（まわる おわん）
  const sep = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -30Q-40 30 0 36Q40 30 40 -30Z" style="fill:#d8dcdc;stroke:${C.gray};stroke-width:2"/><path d="M0 36V60" style="stroke:${C.gray};stroke-width:6"/><rect x="-30" y="58" width="60" height="12" rx="3" style="fill:${C.gray}"/>
    <path d="M-46 -40a50 16 0 0 1 92 0" style="fill:none;stroke:${C.orange};stroke-width:2.5"/><path d="M40 -44l6 4l-7 3" style="fill:none;stroke:${C.orange};stroke-width:2.5"/></g>`;
  // ちいさな タンク
  const tank = (x, y, w = 70, h = 80, fill = MILK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:#dfe4e5;stroke:${C.gray};stroke-width:2"/><rect x="${x + 6}" y="${y + h * 0.3}" width="${w - 12}" height="${h * 0.62}" rx="8" style="fill:${fill}"/>`;
  // パン
  const bread = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 30V-6Q-40 -30 -16 -30Q0 -40 16 -30Q40 -30 36 -6V30Z" style="fill:#e8c48c;stroke:#b98a4e;stroke-width:2"/><path d="M-28 24V-4Q-30 -22 -12 -22Q0 -30 12 -22Q30 -22 28 -4V24Z" style="fill:#fbf0d8"/></g>`;
  // バターナイフ
  const knife = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="0" y="-5" width="44" height="10" rx="5" style="fill:#b9c2c5"/><path d="M44 -6H86Q96 0 86 6H44Z" style="fill:#dfe4e5;stroke:${C.gray};stroke-width:1.2"/></g>`;
  // ちょう
  const fly = (x, y, s = 1, col = BUT) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-30 -34 -38 -8Q-34 10 0 4Q-26 14 -22 30Q-8 34 0 6Q8 34 22 30Q26 14 0 4Q34 10 38 -8Q30 -34 0 0Z" style="fill:${col};stroke:${BUTD};stroke-width:1.5"/><path d="M0 -6V20" style="stroke:#5b4636;stroke-width:3;stroke-linecap:round"/><path d="M0 -6l-6 -10M0 -6l6 -10" style="stroke:#5b4636;stroke-width:1.5"/></g>`;
  // ほん・まきもの
  const book = (x, y, w = 70, h = 90, col = '#e9dcc0', title = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col};stroke:${C.brown};stroke-width:1.5"/><path d="M${x + 8} ${y}V${y + h}" style="stroke:${C.brown};stroke-width:1.5"/>${title ? T(x + w / 2 + 4, y + h / 2 + 4, title, 'tx-s') : ''}`;
  // とりぐりせりど（よこぼうと 3ぼんの くさり）
  const tri = (x, y, lens = [3, 3, 3], s = 1, kink = -1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-24" width="12" height="48" rx="4" style="fill:${C.gray}"/>${lens.map((n, i) => { const yy = -16 + i * 16; let d = `M6 ${yy}`; for (let k = 0; k < n; k++) d += kink === i && k === 1 ? 'l8 6l8 -6' : `l8 ${k % 2 ? 4 : -4}`; return `<path d="${d}" style="fill:none;stroke:${C.orange};stroke-width:3;stroke-linecap:round"/>`; }).join('')}</g>`;

  // ========== きほん（btb-） ==========
  F['butter-basics'] = {
    alt: 'ぎゅうにゅうの なかの ちいさな あぶらの つぶを あつめて ねると、きいろい バターに なる',
    svg: `${carton(24, 46, 1)}${[0, 1, 2, 3, 4].map(i => glob(120 + (i % 3) * 16, 80 + Math.floor(i / 3) * 18 + (i % 2) * 6, 7)).join('')}
      ${A('M96 100H112')}${A('M176 100H196')}${stick(204, 96, 78, 34, 16)}
      ${T(140, 140, 'あぶらの つぶ', 'tx-s')}${T(250, 160, 'バター', 'tx-s')}
      ${cap('あぶらの つぶを あつめて ねる')}`,
  };
  F['btb-globule'] = {
    alt: 'ぎゅうにゅうを おおきく すると、うすい まくに つつまれた あぶらの つぶが たくさん うかんで いる',
    svg: `<circle cx="110" cy="92" r="72" style="fill:#f7fafb;stroke:${C.gray};stroke-width:2"/>
      ${[[80, 60, 12], [120, 52, 8], [146, 84, 14], [90, 100, 9], [120, 120, 16], [70, 132, 7], [150, 132, 8], [104, 76, 5], [64, 92, 6]].map(([x, y, r]) => glob(x, y, r)).join('')}
      ${glob(250, 86, 34, { mw: 4 })}${L('M236 52L214 36')}${T(214, 30, 'うすい まく', 'tx-s')}${T(250, 92, 'あぶら', 'tx-s')}
      ${T(250, 146, 'まくで つつまれた', 'tx-s')}${T(250, 162, 'あぶらの つぶ', 'tx-s')}
      ${cap('ちいさな あぶらの つぶが うかぶ')}`,
  };
  F['btb-law'] = {
    alt: '「しゅるいべつ バター」と かけるのは、にゅうしぼうが 80.0パーセント いじょう、みずが 17.0パーセント いかの もの',
    svg: `${pack(40, 58, 150, 70, 'しゅるいべつ バター')}
      <rect x="218" y="40" width="88" height="32" rx="6" style="fill:${BUT}"/>${T(262, 61, 'あぶら 80いじょう', 'tx-s')}
      <rect x="218" y="84" width="88" height="32" rx="6" style="fill:${C.waterL}"/>${T(262, 105, 'みず 17いか', 'tx-s')}
      ${T(262, 140, '（100の うち）', 'tx-s')}
      ${cap('きまりを まもった ものだけ「バター」')}`,
  };
  F['btb-other'] = {
    alt: 'くうきを いれた ホイップバターや、レーズン いりの バターには、「バター」では なく べつの なまえに なる ものも ある',
    svg: `${pack(24, 70, 100, 56, 'バター')}${ok(74, 36, 14)}
      ${pack(176, 70, 100, 56, '')}${T(226, 92, 'ホイップや', 'tx-s')}${T(226, 110, 'レーズンいり', 'tx-s')}${T(236, 40, 'べつの なまえも', 'tx-s')}
      ${cap('まぜた ものは べつの なまえも')}`,
  };
  F['btb-milk'] = {
    alt: '200グラムの バター ひとつに、しぼった ぎゅうにゅうが 4.2から 4.4リットル いる',
    svg: `${[0, 1, 2, 3].map(i => carton(16 + i * 46, 48, 0.62, '')).join('')}<path d="M200 48v68" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:3 3"/>
      ${T(100, 140, 'ぎゅうにゅう 4リットル', 'tx-s')}${T(100, 156, 'あまり', 'tx-s')}${A('M196 96H214')}${stick(222, 88, 66, 30, 14)}${T(262, 146, '200グラム', 'tx-s')}
      ${cap('ちいさな はこに ぎゅうにゅう 4リットル')}`,
  };
  F['btb-inside'] = {
    alt: 'バターの なかを おおきく すると、つながった あぶらの なかに、ちいさな みずの つぶが ちらばって いる',
    svg: `<rect x="40" y="26" width="240" height="132" rx="16" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>
      ${[[80, 60], [130, 50], [190, 70], [240, 56], [100, 110], [160, 120], [220, 112], [260, 132], [70, 138], [150, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${C.waterL};stroke:${C.water};stroke-width:1.5"/>`).join('')}
      ${T(160, 100, 'あぶら', 'tx')}
      ${cap('あぶらの なかに みずの つぶ')}`,
  };
  F['btb-mayo'] = {
    alt: 'マヨネーズは みずの なかに あぶらの つぶ、バターは あぶらの なかに みずの つぶ。うちと そとが はんたい',
    svg: `<rect x="20" y="30" width="130" height="110" rx="14" style="fill:${C.waterL};stroke:${C.water};stroke-width:2"/>${[[50, 60], [90, 54], [124, 70], [60, 100], [100, 96], [130, 116], [44, 124], [84, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#fbf1c8;stroke:#d8c47a;stroke-width:1.5"/>`).join('')}
      <rect x="170" y="30" width="130" height="110" rx="14" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${[[200, 60], [240, 54], [274, 70], [210, 100], [250, 96], [280, 116], [194, 124], [234, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${C.waterL};stroke:${C.water};stroke-width:1.5"/>`).join('')}
      ${T(85, 162, 'マヨネーズ', 'tx-s')}${T(235, 162, 'バター', 'tx-s')}
      ${cap('うちと そとが はんたい')}`,
  };
  F['btb-salt'] = {
    alt: 'ゆうえんバターは ねる ときに しおを いれる。しおを いれない ものは「しょくえん ふしよう」と かく',
    svg: `${pack(20, 76, 120, 56, 'ゆうえん')}<path d="M70 20h20l-4 24h-12z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${[0, 1, 2].map(i => dot(76 + i * 5, 54 + i * 6, 2, C.gray)).join('')}
      ${pack(172, 76, 120, 56, '')}${T(232, 100, 'しょくえん', 'tx-s')}${T(232, 116, 'ふしよう', 'tx-s')}${ng(250, 40, 12)}
      ${cap('しおあり と しおなし')}`,
  };
  F['btb-ferment'] = {
    alt: 'クリームに にゅうさんきんを いれて はっこう させてから つくるのが はっこうバター。にほんに おおいのは はっこう させない バター',
    svg: `${tank(30, 50, 80, 90)}${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${50 + (i % 3) * 18}" cy="${92 + Math.floor(i / 3) * 18}" rx="6" ry="3" style="fill:${C.green}"/>`).join('')}
      ${T(70, 40, 'にゅうさんきん', 'tx-s')}${A('M120 96H150')}${stick(160, 90, 60, 30, 12)}${T(200, 150, 'はっこう', 'tx-s')}
      ${T(276, 60, 'にほんは', 'tx-s')}${T(276, 76, 'はっこう', 'tx-s')}${T(276, 92, 'なしが', 'tx-s')}${T(276, 108, 'おおい', 'tx-s')}
      ${cap('きんで かおりを つける バターも')}`,
  };
  F['btb-yellow'] = {
    alt: 'うしが たべた くさの きいろい いろ（ベータカロテン）が あぶらに はいり、バターを きいろく する',
    svg: `<path d="M10 150q10 -24 20 0q10 -24 20 0q10 -24 20 0q10 -24 20 0" style="fill:${C.green}"/>${cow(120, 110, 1)}${A('M176 100H206')}${stick(214, 96, 70, 32, 14)}
      ${T(50, 176, 'くさ', 'tx-s')}${T(256, 156, 'きいろ', 'tx-s')}
      ${cap('くさの いろが あぶらに はいる')}`,
  };
  F['btb-look'] = {
    alt: 'れいぞうこの バターの はこで「しゅるいべつ」の らんを みる。マーガリンの はこの なまえとも くらべる',
    svg: `${pack(20, 70, 120, 70, '')}<rect x="30" y="84" width="100" height="40" rx="4" style="fill:#ffffff"/>${T(80, 100, 'しゅるいべつ', 'tx-s')}${T(80, 116, 'バター', 'tx-s')}
      ${pack(174, 70, 120, 70, '', '#f3ece0')}<rect x="184" y="84" width="100" height="40" rx="4" style="fill:#ffffff"/>${T(234, 100, 'しゅるいべつ', 'tx-s')}${T(234, 116, 'マーガリン', 'tx-s')}
      <circle cx="80" cy="104" r="32" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('「しゅるいべつ」を くらべよう')}`,
  };

  // ========== クリームから バター（btc-） ==========
  F['btc-shake'] = {
    alt: 'クリームを いれた いれものを ふると、ふわふわの あわを へて、きいろい かたまりと しろい みずに わかれる',
    svg: `${bottle(56, 110, `<path d="M-26 0H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:${MILK};stroke:${EDGE}"/>`, 1)}
      ${A('M98 100H118')}${bottle(160, 110, `<path d="M-26 -20H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:#fffaf0"/>${[0, 1, 2, 3].map(i => `<circle cx="${-14 + i * 9}" cy="${-14 + (i % 2) * 6}" r="5" style="fill:#ffffff;stroke:${EDGE}"/>`).join('')}`, 1)}
      ${A('M202 100H222')}${bottle(264, 110, `<path d="M-26 20H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:#e6f0f4"/><ellipse cx="0" cy="12" rx="18" ry="12" style="fill:${BUT};stroke:${BUTD}"/>`, 1)}
      ${T(56, 186, 'クリーム', 'tx-s')}${T(160, 186, 'あわ', 'tx-s')}${T(264, 186, 'バター', 'tx-s')}`,
  };
  F['btc-count'] = {
    alt: 'ぎゅうにゅう 1ミリリットルに、まくに つつまれた あぶらの つぶが 20おくから 60おくこ うかんで いる',
    svg: `<rect x="30" y="40" width="110" height="110" style="fill:#f7fafb;stroke:${C.gray};stroke-width:2"/>
      ${Array.from({ length: 36 }, (_, i) => glob(42 + (i % 6) * 18 + (Math.floor(i / 6) % 2) * 6, 52 + Math.floor(i / 6) * 18, 5 + (i * 7 % 4), { mw: 1.2 })).join('')}
      ${T(85, 166, '1ミリリットル', 'tx-s')}${A('M150 96H180')}
      ${T(250, 80, '20おく〜', 'tx-b')}${T(250, 110, '60おくこ', 'tx-b')}
      ${cap('あぶらの つぶが ものすごい かず')}`,
  };
  F['btc-white'] = {
    alt: 'ぎゅうにゅうの なかの ちいさな つぶに ひかりが あたって はねかえり、あちこちに ちらばるので しろく みえる',
    svg: `${star(40, 40, 14)}<rect x="110" y="40" width="160" height="110" rx="10" style="fill:#f7fafb;stroke:${C.gray};stroke-width:2"/>
      ${[[140, 70], [190, 60], [240, 80], [160, 110], [220, 120], [250, 130], [130, 130], [200, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#e9eef0;stroke:${C.gray};stroke-width:1"/>`).join('')}
      <path d="M54 50L140 70" style="stroke:${C.yellow};stroke-width:2.5"/><path d="M140 70l-20 -26M140 70l-30 30M140 70l40 -36M190 60l20 -30M190 60l-24 -24" style="stroke:${C.yellow};stroke-width:2;stroke-dasharray:4 3"/>
      ${cap('ひかりが ちらばって しろく みえる')}`,
  };
  F['btc-rise'] = {
    alt: 'まぜる しょりを して いない ぎゅうにゅうを おいて おくと、おおきな あぶらの つぶが うかんで、うえに クリームの そうが できる',
    svg: `${bottle(90, 116, `<path d="M-26 -30H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:${MILK};stroke:${EDGE}"/>${[[-14, 0], [6, 20], [-4, 40], [14, -12], [-16, 30]].map(([x, y]) => glob(x, y, 5, { mw: 1 })).join('')}`)}
      ${A('M140 100H180')}${T(160, 86, 'じかん', 'tx-s')}
      ${bottle(236, 116, `<path d="M-26 -30H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:${MILK};stroke:${EDGE}"/><rect x="-26" y="-30" width="52" height="20" style="fill:#fbf1c8"/>${[-16, -4, 8, 18].map(x => glob(x, -20, 5, { mw: 1 })).join('')}`)}
      ${T(290, 92, 'クリーム', 'tx-s')}
      ${cap('かるい あぶらが うえに うく')}`,
  };
  F['btc-cold'] = {
    alt: 'つめたい クリームでは、あぶらの つぶの なかに ちいさな けっしょうが できて いて、バターに なりやすい。あたたかいと なりにくい',
    svg: `${glob(80, 86, 40, { xtal: true, mw: 3 })}${xtal(90, 66, 8)}${xtal(66, 100, 7)}${thermo(150, 120, '', COLD, 0.25)}${T(80, 152, 'つめたい', 'tx-s')}${T(80, 168, 'なりやすい', 'tx-s')}
      ${glob(240, 86, 40, { mw: 3, fill: '#fdf6dc' })}${T(240, 152, 'あたたかい', 'tx-s')}${T(240, 168, 'なりにくい', 'tx-s')}
      ${cap('ひやすと つぶの なかが かたまる')}`,
  };
  F['btc-foam'] = {
    alt: 'かきまぜて はいった くうきの あわの まわりに、あぶらの つぶが ならんで つながり、ふわふわの ホイップクリームに なる',
    svg: `${[[110, 90, 40], [210, 86, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:2 3"/>` + Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return glob(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), 6, { mw: 1.2 }); }).join('')).join('')}
      ${T(110, 95, 'くうき', 'tx-s')}${T(210, 91, 'くうき', 'tx-s')}
      ${cap('あわの まわりに つぶが ならぶ')}`,
  };
  F['btc-break'] = {
    alt: 'さらに まぜると まくが やぶれ、なかの あぶらが のりの ように なって つぶどうしが くっつく',
    svg: `${glob(60, 90, 24, { mw: 3 })}${glob(116, 90, 24, { mw: 3 })}${A('M150 90H176')}
      <path d="M200 90a24 24 0 0 1 24 -24a24 24 0 0 1 24 24a24 24 0 0 1 -24 24a24 24 0 0 1 -24 -24z" style="fill:#fbf1c8"/>
      <ellipse cx="236" cy="90" rx="46" ry="26" style="fill:#fbf1c8"/><path d="M196 74q-6 -10 4 -14M276 106q8 8 -2 14" style="fill:none;stroke:${MEM};stroke-width:2.5"/>
      ${T(88, 140, 'まくが やぶれる', 'tx-s')}${T(236, 140, 'くっつく', 'tx-s')}
      ${cap('まくが やぶれて くっつく')}`,
  };
  F['btc-grain'] = {
    alt: 'つぶは だいずくらいの かたまり（バターりゅう）に なり、のこった みずっぽい えき（バターミルク）と わかれる',
    svg: `<path d="M40 70H280V150Q280 166 264 166H56Q40 166 40 150Z" style="fill:#eef4f6;stroke:${C.gray};stroke-width:2"/>
      ${[[80, 110], [110, 100], [140, 118], [170, 104], [200, 116], [230, 100], [260, 112], [96, 132], [186, 136], [240, 134]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" style="fill:${BUT};stroke:${BUTD};stroke-width:1.5"/>`).join('')}
      <ellipse cx="290" cy="40" rx="11" ry="9" style="fill:#d7c08a"/>${T(290, 64, 'だいず', 'tx-s')}
      ${T(110, 56, 'バターりゅう', 'tx-s')}${T(210, 56, 'バターミルク', 'tx-s')}
      ${cap('まめほどの つぶと みずに わかれる')}`,
  };
  F['btc-invert'] = {
    alt: 'クリームは みずの なかに あぶらの つぶ。バターは あぶらの なかに みずの つぶ。うちと そとが いれかわる',
    svg: `<circle cx="80" cy="88" r="56" style="fill:${C.waterL};stroke:${C.water};stroke-width:2"/>${[[60, 66], [96, 64], [56, 104], [92, 102], [110, 84], [76, 124]].map(([x, y]) => glob(x, y, 10)).join('')}
      ${A('M146 88H174')}
      <circle cx="240" cy="88" r="56" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${[[220, 66], [256, 64], [216, 104], [252, 102], [270, 84], [236, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${C.waterL};stroke:${C.water};stroke-width:1.5"/>`).join('')}
      ${T(80, 164, 'クリーム', 'tx-s')}${T(240, 164, 'バター', 'tx-s')}
      ${cap('うちと そとが いれかわる')}`,
  };
  F['btc-yellow'] = {
    alt: 'ちいさな つぶが ちらばると しろく みえ、あぶらが ひとつに まとまると、なかの きいろが みえる',
    svg: `<rect x="30" y="40" width="110" height="100" rx="12" style="fill:#fbfcfc;stroke:${C.gray};stroke-width:2"/>${Array.from({ length: 20 }, (_, i) => `<circle cx="${44 + (i % 5) * 20}" cy="${56 + Math.floor(i / 5) * 22}" r="4" style="fill:#fdf7e2;stroke:#e6e0c8"/>`).join('')}
      ${A('M150 90H176')}${stick(190, 84, 80, 40, 16)}
      ${T(85, 162, 'しろく みえる', 'tx-s')}${T(238, 162, 'きいろが みえる', 'tx-s')}
      ${cap('まとまると きいろが みえる')}`,
  };
  F['btc-tofu'] = {
    alt: 'バターは まぜて まくを こわし、とうふは にがりを たして、どちらも ちいさな つぶどうしを くっつける',
    svg: `${glob(40, 80, 12)}${glob(70, 80, 12)}${A('M90 80H110')}<ellipse cx="136" cy="80" rx="22" ry="14" style="fill:#fbf1c8"/>${T(90, 120, 'バター', 'tx-s')}${T(90, 136, 'まくを こわす', 'tx-s')}
      <circle cx="194" cy="80" r="10" style="fill:#f3efe2;stroke:${C.gray}"/><circle cx="220" cy="80" r="10" style="fill:#f3efe2;stroke:${C.gray}"/>${A('M238 80H256')}<rect x="262" y="66" width="42" height="28" rx="3" style="fill:#f7f3e6;stroke:${C.gray};stroke-width:1.5"/>
      ${T(250, 120, 'とうふ', 'tx-s')}${T(250, 136, 'にがりを たす', 'tx-s')}
      ${cap('どちらも つぶを くっつける')}`,
  };
  F['btc-look'] = {
    alt: 'ペットボトルに つめたい クリームを はんぶん いれて、ふたを しめて ふる。おとが ぱしゃぱしゃ、しずか、ごとごと と かわる',
    svg: `${bottle(70, 110, `<path d="M-26 0H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:${MILK};stroke:${EDGE}"/>`, 1)}
      <path d="M22 70q-12 10 0 20M118 70q12 10 0 20" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${say(150, 30, 70, 28, 'ぱしゃぱしゃ')}${say(160, 74, 60, 28, 'しーん')}${say(150, 118, 70, 28, 'ごとごと')}${A('M236 44V124')}
      ${T(280, 90, 'なんぷん？', 'tx-s')}
      ${cap('おとが かわる ときを よそう')}`,
  };

  // ========== つくりかた（btm-） ==========
  F['butter-making'] = {
    alt: 'バターの こうじょう。ぎゅうにゅうを まわして クリームを わけ、ひやして ねかせ、はげしく まぜて つぶに し、ねって つつむ',
    svg: `${flow(['わける', 'ねかせる', 'まぜる', 'ねる'], 80, 44, 78, 30, ['#e9eef0', C.waterL, '#fbf1c8', BUT])}
      ${pack(110, 140, 80, 34, 'バター')}
      ${cap('わける → ねかせる → まぜる → ねる')}`,
  };
  F['btm-separate'] = {
    alt: 'えんしんぶんりきで ぎゅうにゅうを はやく まわすと、かるい クリームが うちがわ、おもい だっしにゅうが そとがわに あつまる',
    svg: `${sep(110, 90, 1.1)}<path d="M80 66Q110 100 140 66" style="fill:${'#fbf1c8'}"/>${T(110, 80, 'クリーム', 'tx-s')}
      ${A('M160 70H200')}${T(250, 74, 'クリーム', 'tx-s')}${T(250, 90, '（あぶら 40）', 'tx-s')}${A('M150 110H200')}${T(250, 116, 'だっしにゅう', 'tx-s')}
      ${cap('まわして クリームを わける')}`,
  };
  F['btm-spin-same'] = {
    alt: 'まわして わける しくみは、せんたくきの だっすいや、さとうの こうじょうでも つかう',
    svg: `${sep(60, 86, 0.7)}${T(60, 156, 'バター', 'tx-s')}
      <rect x="126" y="40" width="68" height="90" rx="10" style="fill:#e9eef0;stroke:${C.gray};stroke-width:2"/><circle cx="160" cy="84" r="26" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M140 66a26 26 0 0 1 40 0" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${T(160, 156, 'せんたくき', 'tx-s')}
      ${sep(262, 86, 0.7)}${[0, 1, 2].map(i => `<rect x="${250 + i * 8}" y="${70}" width="6" height="6" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(262, 156, 'さとう', 'tx-s')}
      ${cap('まわして わける なかま')}`,
  };
  F['btm-heat'] = {
    alt: 'クリームを 95どで 60びょう あたためて さっきんし、すぐ 5どくらいまで ひやす',
    svg: `${tank(40, 50, 70, 90, '#fbf1c8')}${thermo(150, 120, '', HOT, 0.85)}${T(75, 160, '95ど 60びょう', 'tx-s')}
      ${A('M176 96H206')}${tank(214, 50, 70, 90, '#fbf1c8')}${thermo(300, 120, '', COLD, 0.2)}${T(249, 160, '5ど', 'tx-s')}
      ${cap('あつく して すぐ ひやす')}`,
  };
  F['btm-aging'] = {
    alt: 'ひやした クリームを 5どくらいで 8から 12じかん ねかせると、あぶらが けっしょうに なって つぶが そろう',
    svg: `${tank(40, 40, 90, 110, '#fbf1c8')}${[[66, 90], [96, 84], [78, 118], [108, 116]].map(([x, y]) => glob(x, y, 10, { xtal: true })).join('')}
      <circle cx="210" cy="80" r="34" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M210 80V56M210 80l16 10" style="stroke:#5b4636;stroke-width:3;stroke-linecap:round"/>
      ${T(210, 136, '8〜12じかん', 'tx')}${T(210, 156, '5ど', 'tx-s')}
      ${cap('ひやして ひとばん ねかせる')}`,
  };
  F['btm-churn'] = {
    alt: '10ど いかで はげしく かきまぜると、あぶらが だいずほどの つぶに なり、バターミルクと わかれる',
    svg: `<ellipse cx="110" cy="96" rx="70" ry="56" style="fill:#dfe4e5;stroke:${C.gray};stroke-width:2"/><ellipse cx="110" cy="104" rx="56" ry="38" style="fill:#eef4f6"/>
      ${[[84, 100], [110, 92], [134, 104], [96, 120], [126, 124]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" style="fill:${BUT};stroke:${BUTD}"/>`).join('')}
      <path d="M40 60a80 60 0 0 1 140 0" style="fill:none;stroke:${C.orange};stroke-width:2.5"/><path d="M174 54l8 6l-9 4" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>
      ${thermo(240, 120, '10ど いか', COLD, 0.3)}
      ${cap('つめたい まま はげしく まぜる')}`,
  };
  F['btm-ferment'] = {
    alt: 'はっこうバターは、まぜる まえの クリームに にゅうさんきんを くわえて、すこし すっぱく する',
    svg: `${tank(40, 50, 90, 100, '#fbf1c8')}${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${62 + (i % 3) * 22}" cy="${100 + Math.floor(i / 3) * 22}" rx="7" ry="3.5" style="fill:${C.green}"/>`).join('')}
      ${T(85, 40, 'にゅうさんきん', 'tx-s')}${A('M146 100H176')}
      ${chip(214, 74, 'すっぱく', '#fbf1c8', 32)}${chip(272, 124, 'かおり', '#d6ead9', 32)}
      ${cap('きんで かおりを つける')}`,
  };
  F['btm-wash'] = {
    alt: 'バターの つぶを つめたい みずで あらって、バターミルクを ながす',
    svg: `<path d="M50 70H270V140Q270 156 254 156H66Q50 156 50 140Z" style="fill:#e6f0f4;stroke:${C.gray};stroke-width:2"/>
      ${[[90, 110], [130, 104], [170, 118], [210, 106], [240, 124], [120, 134]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" style="fill:${BUT};stroke:${BUTD};stroke-width:1.5"/>`).join('')}
      ${[0, 1, 2, 3].map(i => drop(110 + i * 34, 40 + (i % 2) * 8, 1.1)).join('')}${T(160, 30, 'つめたい みず', 'tx-s')}
      ${cap('つめたい みずで あらう')}`,
  };
  F['btm-salt'] = {
    alt: 'ゆうえんバターでは、ここで しおを 1から 2パーセント いれる',
    svg: `<ellipse cx="160" cy="120" rx="100" ry="34" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>
      <path d="M140 30h40l-8 40h-24z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${[0, 1, 2, 3, 4].map(i => dot(150 + i * 5, 82 + i * 6, 2.2, C.gray)).join('')}
      ${T(250, 60, 'しお', 'tx')}${T(250, 80, '100の うち 1〜2', 'tx-s')}
      ${cap('しおで あじと もちを よく')}`,
  };
  F['btm-work'] = {
    alt: 'バターの つぶを ねりあわせて あわを ぬき、みずと しおを むらなく ちらして なめらかに する',
    svg: `${[[50, 80], [76, 70], [64, 100], [92, 96]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="10" style="fill:${BUT};stroke:${BUTD};stroke-width:1.5"/>`).join('')}
      <path d="M120 86Q140 70 160 86Q180 102 200 86" style="fill:none;stroke:${C.orange};stroke-width:3"/>${A('M196 88H210')}
      <rect x="218" y="50" width="86" height="80" rx="10" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${[[236, 70], [262, 64], [286, 80], [244, 104], [276, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" style="fill:${C.waterL};stroke:${C.water}"/>`).join('')}
      ${T(76, 140, 'つぶ', 'tx-s')}${T(260, 150, 'なめらか', 'tx-s')}
      ${cap('ねって みずを こまかく ちらす')}`,
  };
  F['btm-pack'] = {
    alt: 'かたちを ととのえて つつみ、つめたく して しまう。いえでは 10ど いかで しまう',
    svg: `${pack(40, 80, 120, 60, 'バター')}<rect x="200" y="30" width="90" height="130" rx="8" style="fill:#eef4f6;stroke:${C.gray};stroke-width:2"/><path d="M200 80H290" style="stroke:${C.gray};stroke-width:2"/>
      ${thermo(270, 140, '', COLD, 0.25)}${T(230, 120, '10ど', 'tx-s')}${T(230, 136, 'いか', 'tx-s')}
      ${cap('つつんで つめたく しまう')}`,
  };
  F['btm-continuous'] = {
    alt: 'むかしは きの おけで ひとが まぜた。いまは クリームを いれると はんたいがわから バターが でて くる きかいで つくる',
    svg: `${churn(60, 150, 0.9)}${T(60, 168, 'むかし', 'tx-s')}
      <rect x="120" y="70" width="180" height="50" rx="20" style="fill:#dfe4e5;stroke:${C.gray};stroke-width:2"/>${A('M112 82H128')}${T(116, 64, 'クリーム', 'tx-s')}
      <path d="M150 95h120" style="stroke:${C.orange};stroke-width:2.5;stroke-dasharray:6 4"/>${stick(256, 138, 40, 18, 8)}${T(200, 140, 'いま', 'tx-s')}
      ${cap('おけから つながった きかいへ')}`,
  };
  F['btm-look'] = {
    alt: 'れいぞうこから だした ばかりの バターと、すこし おいた バターを、バターナイフで すくって くらべる',
    svg: `${stick(30, 100, 90, 40, 16)}${knife(60, 80, -20)}${T(80, 170, 'だした ばかり', 'tx-s')}
      ${stick(186, 100, 90, 40, 16, '#f6e49e')}${knife(212, 80, -20)}${T(236, 170, 'すこし おいた', 'tx-s')}
      ${T(160, 40, 'どっちが すくいやすい？', 'tx-s')}`,
  };

  // ========== かたさ（bts-） ==========
  F['butter-hard'] = {
    alt: 'れいぞうこの バターは かたくて パンに ぬれないが、くちの なかでは とける',
    svg: `${bread(70, 100, 1.1)}${stick(40, 60, 50, 22, 10)}${ng(110, 40, 12)}
      ${face(240, 90, 1.5, { mouth: 'open' })}${stick(232, 128, 24, 12, 6)}${T(240, 162, 'とける', 'tx-s')}
      ${cap('つめたいと かたい、くちでは とける')}`,
  };
  F['bts-mix'] = {
    alt: 'にゅうしぼうは、ながさの ちがう くさりが 3ぼん ついた あぶらの つぶが、なんびゃくしゅるいも まざった もの',
    svg: `${tri(40, 80, [2, 3, 5], 1)}${tri(130, 70, [5, 5, 5], 1)}${tri(220, 90, [2, 2, 3], 1)}${tri(70, 140, [4, 5, 3], 0.8)}${tri(180, 140, [5, 2, 4], 0.8)}
      ${cap('なんびゃくしゅるいの あぶらの まぜもの')}`,
  };
  F['bts-range'] = {
    alt: 'みじかい くさりの あぶらは マイナス75どで とけ、ながい くさりの あぶらは 72どで とける。ぜんぶ とけるのは 37ど',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/><rect x="30" y="92" width="260" height="16" rx="8" style="fill:url(#btsgrad)"/>
      <defs><linearGradient id="btsgrad"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.orange}"/></linearGradient></defs>
      ${[[-75, 'マイナス75'], [0, '0'], [37, '37'], [72, '72']].map(([v, s]) => { const x = 30 + (v + 75) / 147 * 260; return `<path d="M${x} 84V116" style="stroke:#5b4636;stroke-width:2"/>${T(x, 136, s, 'tx-s')}`; }).join('')}
      ${T(60, 70, 'みじかい くさり', 'tx-s')}${T(262, 70, 'ながい くさり', 'tx-s')}
      ${face(30 + 112 / 147 * 260, 46, 0.7, { mouth: 'open' })}${T(225, 160, 'ぜんぶ とける 37ど', 'tx-s')}
      ${cap('とける おんどが いろいろ（ど）')}`,
  };
  F['bts-kink'] = {
    alt: 'まっすぐな くさりは ぴったり ならんで かたまりやすい。おれまがった くさりは ならびにくく、とける おんどが ひくい',
    svg: `${[0, 1, 2, 3].map(i => tri(40 + i * 22, 90, [4, 4, 4], 0.9)).join('')}${T(80, 150, 'まっすぐ', 'tx-s')}${T(80, 166, 'かたまりやすい', 'tx-s')}
      ${[0, 1, 2].map(i => tri(196 + i * 30, 90 + (i % 2) * 10, [4, 4, 4], 0.9, i % 3)).join('')}${T(240, 150, 'おれまがり', 'tx-s')}${T(240, 166, 'とけやすい', 'tx-s')}`,
  };
  F['bts-crystal'] = {
    alt: 'つめたいと とける おんどの たかい あぶらが けっしょうに なり、つながって かたい。ぬりやすいのは 16から 24ど',
    svg: `<rect x="24" y="40" width="120" height="100" rx="10" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${Array.from({ length: 24 }, (_, i) => xtal(38 + (i % 6) * 19, 56 + Math.floor(i / 6) * 22, 7)).join('')}
      ${T(84, 160, 'れいぞうこ', 'tx-s')}${thermo(160, 120, '', COLD, 0.2)}
      <rect x="186" y="40" width="120" height="100" rx="10" style="fill:#f6e49e;stroke:${BUTD};stroke-width:2"/>${Array.from({ length: 8 }, (_, i) => xtal(204 + (i % 4) * 28, 66 + Math.floor(i / 4) * 40, 6)).join('')}
      ${T(246, 160, '16〜24ど', 'tx-s')}
      ${cap('けっしょうが おおいと かたい')}`,
  };
  F['bts-table'] = {
    alt: 'おんどで バターの ようすが かわる。0から5どは かたい、15どは ぬれる、20どは やわらかい、28から30どで とけはじめ、40どより うえで ちゃいろに',
    svg: `${[[0, '0〜5ど', 'かたい', BUT], [1, '15ど', 'ぬれる', '#f6e49e'], [2, '20ど', 'やわらか', '#f9eab8'], [3, '30ど', 'とける', '#fbf1c8'], [4, '40ど〜', 'ちゃいろ', '#d9a65a']].map(([i, t, s, c]) => `<rect x="${18 + i * 58}" y="${i === 3 ? 74 : 60}" width="50" height="${i === 3 ? 40 : 54}" rx="${i >= 2 ? 14 : 4}" style="fill:${c};stroke:${BUTD};stroke-width:1.5"/>${T(43 + i * 58, 140, t, 'tx-s')}${T(43 + i * 58, 158, s, 'tx-s')}`).join('')}
      ${A('M24 40H300')}${T(160, 30, 'あたたかく なる', 'tx-s')}`,
  };
  F['bts-plastic'] = {
    alt: '15どくらいの バターは、ちからを くわえると かたちが かわり、そのまま かたちを たもつ。パイの きじは これを つかう',
    svg: `${stick(30, 90, 70, 30, 14)}${A('M118 100H146')}<path d="M160 120H290V110Q260 96 225 112Q190 96 160 110Z" style="fill:#f6e49e;stroke:${BUTD};stroke-width:1.5"/>
      ${[0, 1, 2, 3].map(i => `<path d="M170 ${60 + i * 10}H290" style="stroke:${i % 2 ? BUTD : '#e8c48c'};stroke-width:6"/>`).join('')}${T(230, 48, 'パイの きじ', 'tx-s')}
      ${cap('のばしても そのまま かたちが のこる')}`,
  };
  F['bts-cool'] = {
    alt: 'きゅうに ひやすと ちいさな けっしょうが たくさん できて かたい。ゆっくり ひやすと おおきな けっしょうが すこしで やわらかめ',
    svg: `<rect x="24" y="40" width="120" height="100" rx="10" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${Array.from({ length: 30 }, (_, i) => xtal(36 + (i % 6) * 19, 52 + Math.floor(i / 6) * 19, 5)).join('')}
      ${T(84, 160, 'きゅうに ひやす', 'tx-s')}${T(84, 176, 'かたい', 'tx-s')}
      <rect x="176" y="40" width="120" height="100" rx="10" style="fill:${BUT};stroke:${BUTD};stroke-width:2"/>${[[206, 70], [262, 66], [230, 112], [276, 116]].map(([x, y]) => xtal(x, y, 14)).join('')}
      ${T(236, 160, 'ゆっくり ひやす', 'tx-s')}${T(236, 176, 'やわらかめ', 'tx-s')}`,
  };
  F['bts-melt'] = {
    alt: 'いちど とけた バターは、また ひやしても もとの かたちや くちあたりには もどらない',
    svg: `${stick(30, 80, 60, 30, 12)}${A('M100 96H126')}<ellipse cx="160" cy="110" rx="34" ry="12" style="fill:#f6dd7a;stroke:${BUTD};stroke-width:1.5"/>${thermo(160, 70, '', HOT, 0.7)}
      ${A('M200 96H226')}<path d="M236 118q10 -24 30 -16q20 -10 30 16z" style="fill:#f0d36a;stroke:${BUTD};stroke-width:1.5"/>${ng(266, 60, 12)}
      ${T(266, 146, 'もどらない', 'tx-s')}
      ${cap('とけると もとに もどらない')}`,
  };
  F['bts-clarify'] = {
    alt: 'バターを よわい ひで とかすと、うえの あわ、まんなかの すきとおった あぶら、したの しろい しずみの 3つの そうに わかれる',
    svg: `<path d="M90 50H230V150Q230 166 214 166H106Q90 166 90 150Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      <rect x="92" y="60" width="136" height="16" style="fill:#fffaf0"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${104 + i * 22}" cy="66" r="5" style="fill:#ffffff;stroke:${EDGE}"/>`).join('')}
      <rect x="92" y="76" width="136" height="60" style="fill:#f6dd7a;opacity:.85"/><path d="M92 136H228V150Q228 164 214 164H106Q92 164 92 150Z" style="fill:#f4f1e8"/>
      ${T(270, 72, 'あわ', 'tx-s')}${T(270, 110, 'すんだ', 'tx-s')}${T(270, 126, 'あぶら', 'tx-s')}${T(270, 156, 'しずみ', 'tx-s')}
      ${cap('とかすと 3つの そうに わかれる')}`,
  };
  F['bts-craypas'] = {
    alt: 'クレパスは とける おんどの たかい ろうで いちねんじゅう おなじ かたさに した。バターは 37どで とけて くちで とける',
    svg: `${[0, 1, 2].map(i => `<rect x="${30 + i * 22}" y="50" width="16" height="80" rx="4" style="fill:${[C.red, C.blue, C.green][i]}"/><rect x="${30 + i * 22}" y="70" width="16" height="40" style="fill:#ffffff;opacity:.6"/>`).join('')}
      ${T(62, 152, 'クレパス', 'tx-s')}${T(62, 168, 'なつも ふゆも', 'tx-s')}
      ${stick(186, 96, 70, 30, 14)}${T(230, 152, 'バター', 'tx-s')}${T(230, 168, 'くちで とける', 'tx-s')}
      ${T(160, 30, 'とける おんどで かたさが きまる', 'tx-s')}`,
  };
  F['bts-look'] = {
    alt: 'れいぞうこから だした ばかりの バターと、30ぷん おいた バターを、おなじ ちからで うすく けずって くらべる',
    svg: `${stick(30, 100, 90, 40, 16)}${[[50, 76, 10], [66, 66, -20], [58, 84, 30], [76, 78, 0]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="9" height="6" rx="1" transform="rotate(${r} ${x} ${y})" style="fill:${BUT};stroke:${BUTD}"/>`).join('')}${T(80, 170, 'ぼろぼろ？', 'tx-s')}
      ${stick(186, 100, 90, 40, 16, '#f6e49e')}<path d="M214 82a12 12 0 1 1 10 -18" style="fill:none;stroke:${BUTD};stroke-width:6;stroke-linecap:round"/>${T(236, 170, 'くるん？', 'tx-s')}
      ${T(160, 30, 'けずって くらべる', 'tx-s')}`,
  };

  // ========== れきし（bth-） ==========
  F['butter-history'] = {
    alt: 'むかしは いれものを ふったり きの おけで ついたり して バターを つくった。いまは きかいで つくる',
    svg: `${churn(70, 160, 1)}${A('M120 110H190')}${sep(250, 100, 0.9)}
      ${T(70, 182, 'むかし', 'tx-s')}${T(250, 182, 'いま', 'tx-s')}`,
  };
  F['bth-shake'] = {
    alt: 'むかしの ギリシャの れきしかが、きの いれものに ちちを いれて ふって バターを つくる ようすを かいた',
    svg: `<ellipse cx="110" cy="100" rx="56" ry="36" style="fill:${C.brown}"/><path d="M58 92H162" style="stroke:#7a5636;stroke-width:3"/>
      <path d="M40 80q-10 20 0 40M180 80q10 20 0 40" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${book(220, 46, 70, 90, '#e9dcc0', 'きろく')}
      ${cap('きの いれものに ちちを いれて ふる')}`,
  };
  F['bth-bog'] = {
    alt: 'アイルランドの ぬまから、3500ねんまえの バターが みつかる。きの かわや たるに いれて ぬまに うめた',
    svg: `<rect x="0" y="70" width="320" height="110" style="fill:#7c6a4a"/><path d="M0 70q40 -10 80 0t80 0t80 0t80 0" style="fill:#5f8a5a"/>
      <path d="M130 100h60v56h-60z" style="fill:${C.brown};stroke:#5b4636;stroke-width:2"/><path d="M130 116h60M130 140h60" style="stroke:#5b4636;stroke-width:2"/><ellipse cx="160" cy="100" rx="30" ry="6" style="fill:${BUT}"/>
      ${T(160, 40, '3500ねんまえ', 'tx')}
      ${cap('ぬまに うめた バター')}`,
  };
  F['bth-bog-why'] = {
    alt: 'ぬまの なかは つめたく、さんそが すくなく、すっぱいので、たべものが くさりにくい',
    svg: `<rect x="0" y="50" width="320" height="130" style="fill:#7c6a4a"/>
      ${chip(70, 110, 'つめたい', C.waterL, 34)}${chip(160, 110, 'さんそ すくない', '#e9eef0', 44)}${chip(254, 110, 'すっぱい', '#e7f0c8', 34)}
      ${cap('くさりにくい ばしょ')}`,
  };
  F['bth-so'] = {
    alt: 'にほんには ぶっきょうと いっしょに、ぎゅうにゅうを につめて つくる「そ」が つたわった',
    svg: `<path d="M60 110H170L160 150H70Z" style="fill:#5b4636"/><ellipse cx="115" cy="110" rx="55" ry="10" style="fill:#f4f1e8"/>${[0, 1, 2].map(i => `<path d="M${95 + i * 20} 96q-6 -12 0 -24" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}
      <path d="M80 160q8 -16 16 0q8 -16 16 0q8 -16 16 0q8 -16 16 0" style="fill:${C.orange}"/>
      ${A('M184 120H214')}<rect x="222" y="96" width="70" height="40" rx="6" style="fill:#efe3c2;stroke:${C.brown};stroke-width:1.5"/>${T(257, 122, 'そ', 'tx-b')}
      ${cap('ぎゅうにゅうを につめた「そ」')}`,
  };
  F['bth-edo'] = {
    alt: 'えどじだい、しょうぐんの よしむねは インドの しろい うしを てに いれ、ちばの みねおかで「はくぎゅうらく」を つくらせた',
    svg: `${cow(110, 100, 1.2)}${T(110, 160, 'しろい うし', 'tx-s')}${A('M190 100H214')}<rect x="222" y="80" width="76" height="40" rx="6" style="fill:#f4f1e8;stroke:${C.brown};stroke-width:1.5"/>${T(260, 105, 'はくぎゅうらく', 'tx-s')}
      ${cap('しょうぐんの「はくぎゅうらく」')}`,
  };
  F['bth-trouble'] = {
    alt: 'むかしは ちちを おいて おき、うえに ういた クリームを てで すくった。まって いる あいだに すっぱく なる ことも おおかった',
    svg: `<ellipse cx="110" cy="110" rx="80" ry="22" style="fill:#d8dcdc;stroke:${C.gray};stroke-width:2"/><ellipse cx="110" cy="104" rx="70" ry="14" style="fill:#fbf1c8"/>
      <path d="M150 50q-20 30 -14 50" style="fill:none;stroke:${C.gray};stroke-width:4;stroke-linecap:round"/><ellipse cx="138" cy="102" rx="12" ry="5" style="fill:#e3ddc8"/>
      ${clockLike(250, 70)}${face(250, 140, 0.8, { mouth: 'sour' })}${T(250, 176, 'すっぱい…', 'tx-s')}
      ${cap('うくのを まつと すっぱく なる')}`,
  };
  F['bth-laval'] = {
    alt: '1878ねん、スウェーデンの ド・ラバルが、ちちを まわして クリームを すぐ わける きかいを つくった',
    svg: `${sep(100, 90, 1.1)}${T(250, 166, 'えんしんぶんりき', 'tx-s')}
      ${T(250, 70, '1878ねん', 'tx-b')}${T(250, 96, 'ド・ラバル', 'tx')}${T(250, 120, '1じかんに', 'tx-s')}${T(250, 136, '130リットル', 'tx-s')}`,
  };
  F['bth-industry'] = {
    alt: '1848ねんに たるを まわす チャーン、1878ねんに れんぞくの ぶんりき、1880ねんに きかいで うごく チャーンが できた',
    svg: `${flow(['たる', 'ぶんりき', 'きかい'], 80, 60, 100, 34, [C.brown, '#d8dcdc', '#dfe4e5'])}
      ${T(60, 140, '1848', 'tx')}${T(160, 140, '1878', 'tx')}${T(260, 140, '1880', 'tx')}
      ${cap('こうじょうの しごとに なる')}`,
  };
  F['bth-margarine'] = {
    alt: '1869ねん、フランスで バターより やすい かわりの ものに しょうが でて、うしの あぶらと だっしにゅうで つくった マーガリンが えらばれた',
    svg: `${pack(30, 80, 110, 56, 'バター')}${T(85, 160, 'たかい', 'tx-s')}${A('M156 106H180')}
      ${pack(190, 80, 110, 56, 'マーガリン', '#f3ece0')}${T(245, 160, 'やすい かわり', 'tx-s')}
      ${T(160, 40, '1869ねん フランス', 'tx')}`,
  };
  F['bth-meiji'] = {
    alt: 'にほんで さいしょに バターを つくったのは 1872ねん、とうきょうの あざぶに あった かいたくしの のうじょう',
    svg: `<rect x="40" y="60" width="120" height="80" style="fill:#efe3c2;stroke:${C.brown};stroke-width:2"/><path d="M30 64L100 24L170 64Z" style="fill:${C.red}"/>${T(100, 110, 'のうじょう', 'tx-s')}
      ${churn(220, 150, 0.8)}${T(260, 60, '1872ねん', 'tx')}
      ${cap('とうきょう あざぶで ためしに つくる')}`,
  };
  F['bth-1885'] = {
    alt: '1885ねん、とうきょうの ほくしんしゃが、クリームの ぶんりきと まわる チャーンを いれて ほんかくてきに つくりはじめた',
    svg: `${sep(90, 90, 0.9)}${T(90, 170, 'ぶんりき', 'tx-s')}<ellipse cx="230" cy="96" rx="40" ry="30" style="fill:${C.brown}"/><path d="M190 96H270" style="stroke:#7a5636;stroke-width:3"/><path d="M200 60a44 34 0 0 1 60 0" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${T(230, 150, 'まわる チャーン', 'tx-s')}
      ${T(160, 30, '1885ねん', 'tx')}`,
  };
  F['bth-1925'] = {
    alt: '1925ねん、ほっかいどうの らくのうかたちが くみあいを つくり、じぶんたちで バターを つくって うりはじめた',
    svg: `${cow(70, 100, 0.9)}${adult(160, 50, 0.7)}${adult(200, 50, 0.7, { shirt: C.blue })}${churn(270, 150, 0.8)}
      ${T(160, 30, '1925ねん ほっかいどう', 'tx')}
      ${cap('らくのうかが じぶんたちで つくる')}`,
  };
  F['bth-now'] = {
    alt: 'いまは、まぜてから ねるまでを 1ぽんの ながれで つづけて する きかいで つくる',
    svg: `<rect x="20" y="70" width="280" height="50" rx="20" style="fill:#dfe4e5;stroke:${C.gray};stroke-width:2"/>
      ${['まぜる', 'わける', 'あらう', 'ねる'].map((s, i) => T(60 + i * 68, 100, s, 'tx-s')).join('')}${A('M30 140H290')}
      ${cap('1ぽんの ながれで つくる')}`,
  };
  F['bth-table'] = {
    alt: 'バターの ねんぴょう。ぬまの バター、ふる つくりかた、はくぎゅうらく、マーガリン、にほんの しさく、ぶんりき、ほんかくせいぞう、くみあい',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[['まえ1745', 'ぬま'], ['まえ500', 'ふる'], ['1727', 'よしむね'], ['1869', 'マーガリン'], ['1872', 'にほん'], ['1878', 'ぶんりき'], ['1885', 'ほんかく'], ['1925', 'くみあい']].map(([y, s], i) => { const x = 28 + i * 38; return `<circle cx="${x}" cy="100" r="5" style="fill:${C.brown}"/>${T(x, i % 2 ? 128 : 80, y, 'tx-s')}${T(x, i % 2 ? 144 : 64, s, 'tx-s')}`; }).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['bth-keep'] = {
    alt: 'ぬまに うめる、しおを いれる、れいぞうこに いれる。どれも たべものを ながく もたせる くふう',
    svg: `${flow(['ぬま', 'しお', 'れいぞうこ'], 90, 60, 100, 36, ['#d8c6a2', '#ffffff', C.waterL])}
      ${T(160, 160, 'ながく もたせる', 'tx')}`,
  };
  F['bth-look'] = {
    alt: 'バターの はこの せいぞうしょを みる。おいて おいた ぎゅうにゅうの うえに できる クリームの そうも みる',
    svg: `${pack(20, 80, 120, 60, '')}${T(80, 104, 'せいぞうしょ', 'tx-s')}${T(80, 122, '？', 'tx')}
      ${bottle(240, 110, `<path d="M-26 -30H26V48Q26 56 18 56H-18Q-26 56 -26 48Z" style="fill:${MILK};stroke:${EDGE}"/><rect x="-26" y="-30" width="52" height="16" style="fill:#fbf1c8"/>`)}<circle cx="240" cy="88" r="30" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${cap('つくった ばしょと クリームの そう')}`,
  };
  function clockLike(x, y) { return `<circle cx="${x}" cy="${y}" r="22" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y}V${y - 14}M${x} ${y}l10 6" style="stroke:#5b4636;stroke-width:2.5;stroke-linecap:round"/>`; }

  // ========== ことば（btw-） ==========
  F['butter-words'] = {
    alt: 'バターの ことばは、ギリシャ → ラテン → えいごと つたわった',
    svg: `${flow(['ギリシャ', 'ラテン', 'えいご'], 80, 60, 100, 36, ['#e9eef0', '#efe3c2', BUT])}
      ${stick(124, 136, 50, 22, 10)}
      ${cap('とおくから つたわった ことば')}`,
  };
  F['btw-root'] = {
    alt: 'ギリシャごの ボウテュロンは「うし」と「チーズ」を あわせた かたちに みえる',
    svg: `${cow(70, 90, 0.9)}${T(70, 150, 'うし', 'tx')}${T(150, 96, '＋', 'tx-b')}
      <path d="M190 110L240 70L290 110Z" style="fill:${C.yellow};stroke:${BUTD};stroke-width:2"/><circle cx="230" cy="96" r="5" style="fill:#e0c050"/><circle cx="256" cy="102" r="4" style="fill:#e0c050"/>${T(240, 150, 'チーズ', 'tx')}
      ${cap('「うしの チーズ」？')}`,
  };
  F['btw-north'] = {
    alt: 'むかしの ギリシャや ローマでは バターは あまり つかわれず、インド・イラン・きたの ヨーロッパで はやくから つかわれた',
    svg: `${chip(80, 70, 'ギリシャ', '#e9eef0', 34)}${chip(80, 140, 'ローマ', '#e9eef0', 34)}
      ${chip(220, 50, 'インド', BUT, 30)}${chip(270, 110, 'イラン', BUT, 30)}${chip(200, 140, 'きたの くに', BUT, 38)}`,
  };
  F['btw-langs'] = {
    alt: 'ラテンごの ブテュルムから、イタリアの ブッロ、フランスの ブール が うまれた。ドイツや オランダの ことばも なかま',
    svg: `${chip(160, 50, 'ラテン', '#efe3c2', 34)}${A('M140 78L80 116')}${A('M160 84V114')}${A('M180 78L240 116')}
      ${chip(70, 140, 'ブッロ', BUT, 30)}${chip(160, 140, 'ブール', BUT, 30)}${chip(250, 140, 'バター', BUT, 30)}
      ${T(70, 184, 'イタリア', 'tx-s')}${T(160, 184, 'フランス', 'tx-s')}${T(250, 184, 'えいご など', 'tx-s')}`,
  };
  F['btw-butyric'] = {
    alt: 'えいごの「バターの」という ことばから、バターの とくちょうを つくる せいぶん「らくさん」の なまえが できた',
    svg: `${stick(40, 90, 80, 36, 16)}${A('M140 100H170')}${chip(230, 100, 'らくさん', '#fbf1c8', 46)}
      ${T(230, 168, '1823ねんの ことば', 'tx-s')}`,
  };
  F['btw-butterfly'] = {
    alt: 'えいごで ちょうは バターフライ。バターと とぶ むしを あわせた かたちだが、なぜかは わかって いない',
    svg: `${fly(160, 80, 1.6)}${T(160, 150, 'バター ＋ フライ', 'tx')}
      ${T(270, 50, '？', 'tx-b')}
      ${cap('なぜ「バター」かは わからない')}`,
  };
  F['btw-flatter'] = {
    alt: 'えいごの バター アップは「たっぷり おせじを いう」こと',
    svg: `${bread(70, 110, 1)}${knife(110, 70, 20)}${kid(200, 60, 0.8)}${say(230, 24, 80, 30, 'すごいね！')}
      ${cap('バター アップ は おせじ')}`,
  };
  F['btw-bata'] = {
    alt: 'めいじの はじめの ほんに「ちちあぶら」と かいて「バタ」と よませた。「ぎゅうらく」とも いった',
    svg: `${book(40, 40, 90, 120, '#efe3c2', 'バタ')}${T(220, 80, 'ちちあぶら', 'tx')}${T(220, 110, 'ぎゅうらく', 'tx')}${T(220, 140, 'バター', 'tx')}
      ${cap('めいじの よびかた')}`,
  };
  F['btw-daigo'] = {
    alt: 'ぶっきょうの おしえで、ちちは にゅう、らく、しょうそ、じゅくそ、だいごの じゅんに かわり、だいごが いちばん おいしい',
    svg: `${['にゅう', 'らく', 'しょうそ', 'じゅくそ', 'だいご'].map((s, i) => `<rect x="${12 + i * 61}" y="${120 - i * 18}" width="54" height="${30 + i * 18}" rx="6" style="fill:${['#ffffff', '#f7f3e6', '#f7ebc4', '#f3dc8a', '#e5b844'][i]};stroke:${BUTD};stroke-width:1.5"/>${T(39 + i * 61, 168, s, 'tx-s')}`).join('')}
      ${star(283, 34, 10)}
      ${cap('いちばん うえが「だいごみ」')}`,
  };
  F['btw-guns'] = {
    alt: '「バターと たいほう」は、くにの ゆたかさと、せんそうの そなえを くらべる ことば',
    svg: `${stick(40, 100, 80, 34, 16)}${T(90, 160, 'ゆたかさ', 'tx-s')}${T(160, 112, 'と', 'tx-b')}
      <rect x="200" y="96" width="80" height="18" rx="9" transform="rotate(-20 240 105)" style="fill:${C.gray}"/><circle cx="216" cy="122" r="14" style="fill:${C.brown}"/><circle cx="252" cy="122" r="14" style="fill:${C.brown}"/>${T(240, 160, 'たいほう', 'tx-s')}`,
  };
  F['btw-tissue'] = {
    alt: 'バターは「うしの チーズ」、ティッシュは「おった もの」。なまえを わけて よむと、もとの すがたが みえる',
    svg: `${stick(40, 80, 70, 30, 14)}${T(84, 140, 'うしの チーズ', 'tx-s')}
      <rect x="196" y="60" width="90" height="56" rx="3" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${206 + i * 16} 64V112" style="stroke:${C.waterL};stroke-width:3"/>`).join('')}${[0, 1, 2].map(i => `<path d="M200 ${74 + i * 14}H282" style="stroke:#e9d3d6;stroke-width:3"/>`).join('')}
      ${T(240, 140, 'おった もの', 'tx-s')}
      ${cap('なまえに もとの すがた')}`,
  };
  F['btw-look'] = {
    alt: 'おかしの ふくろの げんざいりょうめいで「バター」と「マーガリン」の かきかたを みる',
    svg: `<rect x="40" y="30" width="240" height="130" rx="10" style="fill:#f3ece0;stroke:${C.gray};stroke-width:2"/><rect x="60" y="50" width="200" height="90" rx="4" style="fill:#ffffff"/>
      ${T(160, 74, 'げんざいりょうめい', 'tx-s')}${T(124, 98, 'こむぎこ、', 'tx-s')}${T(194, 98, 'バター、', 'tx-s')}${T(160, 118, 'マーガリン …', 'tx-s')}<rect x="168" y="85" width="52" height="19" rx="4" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${cap('ふくろの じを くらべよう')}`,
  };
})();
