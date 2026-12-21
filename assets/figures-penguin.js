// ペンギンの絵（pgb- きほん、pgs- およぎ、pgc- さむさ、pgk- ひざ、pgh- れきし、pgw- ことば）。部品は figures-kit2.js。
// 色の約束：ペンギン＝こい あいずみ（せなか）と しろ（おなか）、くちばしと あし＝だいだい、うみ＝みずいろ、こおり＝うすい あお、オオウミガラス＝こい あいずみに しろい もよう。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, ng, ok, chip, bar, say, sun, flow } = window.AHA_KIT2;
  const INK = '#36424d', INK2 = '#4b5a66', BILL = '#e09d62', SEA = '#cde2e8', SEAD = '#6a98bd', DEEP = '#2f4f6b', ICE = '#eef4f7', BONE = '#efe6d2', BONEL = '#b9a988';
  // たって いる ペンギン（よこむき、みぎむき）。(x, y) は あしもと、たかさ 100*s
  const pg = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.left ? -s : s} ${s})">
    <ellipse cx="-4" cy="-3" rx="11" ry="4" style="fill:${BILL}"/><ellipse cx="12" cy="-3" rx="11" ry="4" style="fill:${BILL}"/>
    <path d="M2 -100C24 -100 30 -72 28 -42C26 -14 16 -5 0 -5C-18 -5 -28 -16 -28 -42C-28 -72 -22 -100 2 -100Z" style="fill:${INK}"/>
    <path d="M12 -80C27 -70 27 -32 19 -12C12 -6 2 -7 -3 -12C3 -40 3 -64 12 -80Z" style="fill:#ffffff"/>
    ${o.white ? `<ellipse cx="12" cy="-86" rx="7" ry="5" style="fill:#ffffff"/>` : ''}
    <path d="M24 -90L${o.longBill ? 50 : 42} -85L24 -80Z" style="fill:${o.billCol || BILL}"/>
    <circle cx="13" cy="-88" r="3" style="fill:#ffffff"/><circle cx="14" cy="-88" r="1.6" class="coal"/>
    ${o.noFlip ? '' : `<path d="M-8 -68C-24 -52 -24 -30 -15 -20C-11 -34 -7 -50 -1 -62Z" style="fill:${INK2}"/>`}
  </g>`;
  // まえむきの ペンギン（こども むけ）
  const pgF = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-12" cy="-3" rx="11" ry="4" style="fill:${BILL}"/><ellipse cx="12" cy="-3" rx="11" ry="4" style="fill:${BILL}"/>
    <path d="M-26 -62Q${o.up ? '-50 -70 -46 -84' : '-44 -40 -40 -22'}Q-34 -40 -24 -50Z" style="fill:${INK2}"/><path d="M26 -62Q${o.up ? '50 -70 46 -84' : '44 -40 40 -22'}Q34 -40 24 -50Z" style="fill:${INK2}"/>
    <ellipse cx="0" cy="-50" rx="30" ry="48" style="fill:${INK}"/><ellipse cx="0" cy="-40" rx="22" ry="34" style="fill:#ffffff"/>
    <ellipse cx="0" cy="-80" rx="17" ry="12" style="fill:#ffffff"/>
    <circle cx="-7" cy="-82" r="2.4" class="coal"/><circle cx="7" cy="-82" r="2.4" class="coal"/>
    <path d="M-5 -76L5 -76L0 -68Z" style="fill:${BILL}"/>
  </g>`;
  // およいで いる ペンギン（よこむき、みぎへ すすむ）。(x, y) は からだの まんなか
  const pgSwim = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.left ? -s : s} ${s}) rotate(${o.r || 0})">
    <path d="M-44 0C-30 -16 20 -18 40 -4C44 -1 44 1 40 4C20 18 -30 16 -44 0Z" style="fill:${INK}"/>
    <path d="M-30 6C-10 14 20 14 38 4C20 12 -10 12 -30 6Z" style="fill:#ffffff"/><path d="M-34 4C-10 16 22 14 40 3C22 9 -10 10 -34 4Z" style="fill:#ffffff"/>
    <path d="M40 -3L54 0L40 3Z" style="fill:${BILL}"/><circle cx="30" cy="-5" r="2" style="fill:#ffffff"/>
    <path d="M-50 -3L-42 0L-50 4" style="fill:${BILL}"/>
    <path d="M6 -4C${o.down ? '-4 18 -14 30 -22 34C-10 22 -2 10 0 -2' : '-6 -20 -16 -32 -24 -36C-12 -22 -4 -12 0 -4'}Z" style="fill:${INK2}"/>
  </g>`;
  const sea = (y = 0, h = 200, col = SEA) => `<rect x="0" y="${y}" width="320" height="${h}" style="fill:${col}"/>`;
  const ice = (y = 140) => `<path d="M0 ${y}H320V200H0Z" style="fill:${ICE}"/><path d="M0 ${y}H320" style="stroke:#b9cfd8;stroke-width:2"/>`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 24; return `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="22" rx="11" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const ship = (x, y, s = 1, col = C.red) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L38 18H-38Z" style="fill:${col}"/><rect x="-24" y="-18" width="34" height="18" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><rect x="14" y="-30" width="9" height="30" style="fill:${C.gray}"/></g>`;
  const wave = (y, col = SEAD) => `<path d="M0 ${y}q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" style="fill:none;stroke:${col};stroke-width:2"/>`;
  // オオウミガラス（よこむき、みぎむき）
  const auk = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-4" cy="-3" rx="10" ry="4" style="fill:#3a3a3a"/><ellipse cx="10" cy="-3" rx="10" ry="4" style="fill:#3a3a3a"/>
    <path d="M2 -96C22 -96 28 -70 26 -42C24 -14 14 -5 0 -5C-18 -5 -26 -16 -26 -42C-26 -70 -20 -96 2 -96Z" style="fill:#2a2f33"/>
    <path d="M10 -62C24 -52 24 -26 18 -12C11 -6 2 -7 -2 -12C3 -34 4 -52 10 -62Z" style="fill:#ffffff"/>
    <path d="M22 -90C36 -92 46 -86 48 -78C40 -80 30 -80 22 -78Z" style="fill:#2a2f33"/><path d="M30 -86L34 -80" style="stroke:#ffffff;stroke-width:1.5"/>
    <ellipse cx="14" cy="-84" rx="7" ry="6" style="fill:#ffffff"/><circle cx="9" cy="-86" r="1.8" class="coal"/>
    <path d="M-8 -64C-22 -50 -22 -30 -14 -22C-10 -34 -6 -48 -1 -58Z" style="fill:#3d4449"/>
  </g>`;
  // ほね（ぼう）
  const boneBar = (x1, y1, x2, y2, w = 8) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${BONEL};stroke-width:${w + 3};stroke-linecap:round"/><path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${BONE};stroke-width:${w};stroke-linecap:round"/>`;
  const joint = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${BONE};stroke:${BONEL};stroke-width:1.5"/>`;

  // ---------- きほん（pgb-） ----------
  F['penguin-basics'] = {
    alt: 'ペンギンは そらを とばずに うみで くらす とり。せなかは くろく、おなかは しろい',
    svg: `${sea(130, 70)}${wave(130)}${pg(90, 128, 1)}${pgSwim(230, 165, 0.8)}
      ${cap('とばずに うみで くらす とり')}`,
  };
  F['pgb-seabird'] = {
    alt: 'ペンギンは そらを とばない かわりに、うみの くらしに あわせて からだが かわった うみどり',
    svg: `<rect x="0" y="0" width="320" height="80" style="fill:#f4f8fa"/>${sea(80, 100)}${wave(80)}
      <path d="M40 40q12 -12 24 0q12 -12 24 0" style="fill:none;stroke:${C.gray};stroke-width:3"/>${ng(64, 40, 12)}${T(64, 70, 'そら', 'tx-s')}
      ${pgSwim(200, 130, 0.9)}${dot(270, 150, 4, C.orange)}${dot(282, 140, 3, C.orange)}${dot(262, 128, 3, C.orange)}${ok(200, 130, 50)}
      ${cap('とばない かわりに うみで くらす')}`,
  };
  F['pgb-map'] = {
    alt: 'ペンギンは せかいに 18しゅ。なんきょくから せきどうの ガラパゴスまで、みなみはんきゅうに すむ',
    svg: `<circle cx="160" cy="92" r="78" style="fill:${SEA}"/><path d="M82 92H238" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>${T(266, 96, 'せきどう', 'tx-s')}
      <path d="M90 50q30 -10 60 4q20 -14 50 -4q14 10 4 26q-30 6 -60 0q-30 6 -54 -26z" style="fill:#d9e6d0"/>${T(160, 44, 'きたはんきゅう', 'tx-s')}${ng(160, 64, 10)}
      <path d="M116 166q44 12 88 0q-10 -14 -44 -14q-34 0 -44 14z" style="fill:#ffffff;stroke:#b9cfd8;stroke-width:1.5"/>${T(160, 166, 'なんきょく', 'tx-s')}
      ${[[136, 150], [184, 150], [126, 126], [200, 126], [112, 104], [208, 104]].map(([x, y]) => pg(x, y, 0.16)).join('')}
      ${cap('すむのは みなみはんきゅう だけ')}`,
  };
  F['pgb-species'] = {
    alt: 'なんきょくと そのまわりに 9しゅ、それいがいに 9しゅ。いちばん おおいのは ニュージーランドの 5しゅ',
    svg: `<rect x="20" y="20" width="135" height="140" rx="12" style="fill:${ICE}"/><rect x="165" y="20" width="135" height="140" rx="12" style="fill:#f6efdc"/>
      ${T(87, 44, 'なんきょくと まわり', 'tx-s')}${T(232, 44, 'それいがい', 'tx-s')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => pg(44 + (i % 5) * 22, 94 + Math.floor(i / 5) * 50, 0.36)).join('')}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => pg(189 + (i % 5) * 22, 94 + Math.floor(i / 5) * 50, 0.36)).join('')}
      ${T(87, 158, '9しゅ', 'tx')}${T(232, 158, '9しゅ', 'tx')}
      ${cap('あわせて 18しゅ')}`,
  };
  F['pgb-size'] = {
    alt: 'いちばん おおきい コウテイペンギンは たかさ やく 1.2メートル・やく 30キロ、いちばん ちいさい コガタペンギンは やく 30センチ・やく 1.2キロ',
    svg: `<path d="M20 170H300" style="stroke:${C.gray};stroke-width:2"/>${pg(100, 170, 1.45, { longBill: true })}${pg(230, 170, 0.38, { billCol: '#555' })}
      ${T(100, 22, 'コウテイ やく1.2m', 'tx-s')}${T(230, 112, 'コガタ やく30cm', 'tx-s')}
      ${T(100, 186, 'やく30kg', 'tx-s')}${T(230, 186, 'やく1.2kg', 'tx-s')}`,
  };
  F['pgb-flipper'] = {
    alt: 'ペンギンの つばさは フリッパーと よばれ、きの いたの ように かたい',
    svg: `${sea(0, 200)}${pgSwim(110, 100, 1.4, { down: true })}
      <rect x="226" y="70" width="70" height="18" rx="4" style="fill:${C.brown}"/>${T(261, 110, 'きの いた', 'tx-s')}${T(261, 128, 'みたいに かたい', 'tx-s')}
      ${cap('つばさは フリッパー')}`,
  };
  F['pgb-upright'] = {
    alt: 'まっすぐ たって 2ほんの あしで あるく とりは ペンギンだけ',
    svg: `${ice(150)}${pg(110, 150, 1.1)}<path d="M150 50V150" style="stroke:${C.green};stroke-width:2;stroke-dasharray:5 4"/>
      <g transform="translate(240 150)"><ellipse cx="0" cy="-26" rx="30" ry="18" transform="rotate(-20)" style="fill:${C.gray}"/><circle cx="26" cy="-54" r="11" style="fill:${C.gray}"/><path d="M36 -54l10 3l-10 3z" style="fill:${C.orange}"/><path d="M-6 -10V0M6 -10V0" style="stroke:${C.orange};stroke-width:2.5"/></g>
      ${T(240, 70, 'ほかの とり', 'tx-s')}
      ${cap('まっすぐ たつ とりは ペンギンだけ')}`,
  };
  F['pgb-color'] = {
    alt: 'うえから みると くろい せなかが くらい うみに、したから みると しろい おなかが あかるい すいめんに まぎれる',
    svg: `<defs><linearGradient id="pgbsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecf2"/><stop offset="1" stop-color="#2f4f6b"/></linearGradient></defs>
      <rect x="0" y="0" width="320" height="178" style="fill:url(#pgbsea)"/>${pgSwim(160, 88, 1.1)}
      ${face(30, 26, 0.7)}${A('M30 46L30 150')}${T(56, 24, 'うえから：くろが くらい うみに', 'tx-s', 'start')}
      ${face(290, 152, 0.7)}${A('M290 132L290 30')}<rect x="60" y="140" width="200" height="22" rx="11" style="fill:#ffffff;opacity:.85"/>${T(160, 155, 'したから：しろが あかるい みずに', 'tx-s')}
      ${cap('みずの なかで かくれる いろ')}`,
  };
  F['pgb-creche'] = {
    alt: 'おやが えさを とりに いって いる あいだ、ヒナどうしが あつまって クレイシ（ほいくしょ）を つくる',
    svg: `${ice(150)}
      ${[[70, 150], [96, 146], [122, 150], [148, 146], [84, 156], [134, 156]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-22" rx="14" ry="22" style="fill:#9aa5a9"/><circle cx="0" cy="-42" r="9" style="fill:#7d878b"/><circle cx="3" cy="-44" r="1.6" class="coal"/></g>`).join('')}
      <rect x="200" y="150" width="120" height="50" style="fill:${SEA}"/><path d="M200 150q15 -6 30 0t30 0t30 0t30 0" style="fill:none;stroke:${SEAD};stroke-width:2"/>${pgSwim(250, 168, 0.45)}${T(258, 120, 'おやは うみで', 'tx-s')}${T(258, 136, 'えさとり', 'tx-s')}
      ${T(110, 96, 'ヒナの ほいくしょ', 'tx-s')}
      ${cap('ヒナは あつまって まつ')}`,
  };
  F['pgb-look'] = {
    alt: 'すいぞくかんで、うえから みおろす ときと、ガラスごしに よこや したから みあげる ときを くらべる',
    svg: `<rect x="80" y="60" width="200" height="120" style="fill:${SEA}"/><rect x="80" y="60" width="200" height="120" style="fill:none;stroke:${C.gray};stroke-width:3"/>${wave(60)}
      ${pgSwim(180, 110, 0.9)}${kid(40, 12, 0.7, { shirt: C.orange })}${A('M60 40Q120 40 150 90')}
      ${kid(300, 110, 0.7)}${A('M286 120Q240 140 210 122')}
      ${cap('うえからと よこから くらべよう')}`,
  };

  // ---------- およぎ（pgs-） ----------
  F['penguin-swim'] = {
    alt: 'ペンギンは つばさで はばたいて、みずの なかを とぶように およぐ',
    svg: `${sea(0, 200)}${pgSwim(150, 96, 1.5)}${A('M40 96H80')}${[60, 90, 120].map(y => `<circle cx="${40 + y / 3}" cy="${y}" r="4" style="fill:#ffffff;opacity:.8"/>`).join('')}
      ${cap('みずの なかを とぶように')}`,
  };
  F['pgs-oar'] = {
    alt: 'とぶ とりの つばさは ひじや てくびで まがる。ペンギンの つばさは うでの つけねより さきが 1まいいたの オールの よう',
    svg: `${T(80, 30, 'とぶ とり', 'tx-s')}${boneBar(30, 70, 80, 60)}${joint(80, 60)}${boneBar(80, 60, 120, 80)}${joint(120, 80)}${boneBar(120, 80, 140, 70, 5)}
      <path d="M30 70L80 60L120 80L140 70L150 110L40 110Z" style="fill:${C.gray};opacity:.25"/>${T(80, 132, 'まがる', 'tx-s')}
      ${T(240, 30, 'ペンギン', 'tx-s')}<path d="M190 66C220 56 270 60 296 74C276 96 222 100 190 80Z" style="fill:${INK2}"/>${boneBar(196, 72, 222, 68, 7)}${joint(196, 72, 5)}
      ${T(240, 120, '1まいいたの オール', 'tx-s')}<g transform="translate(240 150)"><rect x="-60" y="-3" width="70" height="6" rx="3" style="fill:${C.brown}"/><path d="M10 -10Q40 -14 56 0Q40 14 10 10Z" style="fill:${C.brown}"/></g>
      ${cap('つばさは オールの かたち')}`,
  };
  F['pgs-hard'] = {
    alt: 'ちいさな つばさは みずの ていこうを へらす。ふとく ひらたい ほねで ちからづよく はばたく。たたかれると アザが できるほど かたい',
    svg: `${sea(0, 160)}${pgSwim(110, 80, 1.2, { down: true })}${[0, 1, 2].map(i => `<path d="M${200 + i * 10} ${50 + i * 30}h${60 - i * 10}" style="stroke:#ffffff;stroke-width:3;stroke-linecap:round"/>`).join('')}
      ${T(250, 140, 'みずを ぐいっと', 'tx-s')}
      ${cap('ちいさく かたい つばさ')}`,
  };
  F['pgs-bone'] = {
    alt: 'とぶ とりの ほねは なかが ほぼ くうどう。ペンギンの ほねは なかが つまって いて おもい。おなじ おおきさの とぶ とりの ばい いじょうの たいじゅう',
    svg: `<g transform="translate(80 70)"><rect x="-50" y="-16" width="100" height="32" rx="16" style="fill:${BONE};stroke:${BONEL};stroke-width:3"/><rect x="-42" y="-9" width="84" height="18" rx="9" style="fill:#ffffff"/>${[-30, -10, 10, 30].map(x => `<path d="M${x} -9L${x + 8} 9" style="stroke:${BONEL};stroke-width:1.5"/>`).join('')}</g>${T(80, 30, 'とぶ とり', 'tx-s')}${T(80, 108, 'なかは からっぽ', 'tx-s')}
      <g transform="translate(240 70)"><rect x="-50" y="-16" width="100" height="32" rx="16" style="fill:${BONEL};stroke:${BONEL};stroke-width:3"/></g>${T(240, 30, 'ペンギン', 'tx-s')}${T(240, 108, 'なかまで つまって いる', 'tx-s')}
      <path d="M60 150L260 170" style="stroke:${C.gray};stroke-width:3"/><path d="M160 160L150 178H170Z" style="fill:${C.gray}"/>${chip(84, 130, 'かるい', C.grayL, 18)}${chip(232, 136, 'ばい いじょう', C.pale, 30)}`,
  };
  F['pgs-keel'] = {
    alt: 'むねの ほねの でっぱり りゅうこつとっきが、はばたく きんにくを ささえる',
    svg: `<ellipse cx="160" cy="90" rx="90" ry="62" style="fill:#f6efe6;stroke:${C.gray};stroke-width:2"/>
      <path d="M100 60Q160 40 220 60L160 150Z" style="fill:${BONE};stroke:${BONEL};stroke-width:2"/><path d="M160 66V150" style="stroke:${BONEL};stroke-width:5"/>
      <path d="M108 66Q130 100 156 140" style="fill:none;stroke:${C.red};stroke-width:10;opacity:.5"/><path d="M212 66Q190 100 164 140" style="fill:none;stroke:${C.red};stroke-width:10;opacity:.5"/>
      ${T(262, 150, 'りゅうこつとっき', 'tx-s')}${L('M222 146L166 130')}${T(70, 150, 'はばたく きんにく', 'tx-s')}
      ${cap('むねの でっぱりで ちからづよく')}`,
  };
  F['pgs-speed'] = {
    alt: 'ペンギン 7しゅの ふだん およぐ はやさは びょうそく 1.7〜2.3メートル。コウテイ 1.7、アデリー 2.0、ジェンツー 2.3',
    svg: `${T(160, 24, 'ふだん およぐ はやさ（1びょうに）', 'tx-s')}
      ${bar(110, 44, 1.7 * 70, 22, C.blue, 'コウテイ', '1.7m')}${bar(110, 80, 2.0 * 70, 22, C.blue, 'アデリー', '2.0m')}${bar(110, 116, 2.3 * 70, 22, C.blue, 'ジェンツー', '2.3m')}
      ${cap('どれも 1びょうに 2mくらい')}`,
  };
  F['pgs-size'] = {
    alt: 'ちいさな とりから マッコウクジラまで、ふだん およぐ はやさは びょうそく 1〜2メートルほどで おなじ くらい。おおきい ほど ひれを ゆっくり うごかす',
    svg: `${sea(0, 178)}${pgSwim(60, 60, 0.6)}
      <g transform="translate(200 120)"><path d="M-90 0C-70 -36 40 -40 86 -16C96 -10 96 8 86 12C40 30 -70 30 -90 0Z" style="fill:#5d6f7d"/><path d="M-90 0L-112 -16L-108 0L-112 16Z" style="fill:#5d6f7d"/><circle cx="70" cy="-10" r="2.5" class="coal"/></g>
      ${T(60, 100, 'パタパタ はやい', 'tx-s')}${T(200, 170, 'ゆっくり おおきく', 'tx-s')}
      ${chip(240, 40, '1〜2m', C.pale, 26)}
      ${cap('はやさは おなじ、はばたく かずが ちがう')}`,
  };
  F['pgs-depth'] = {
    alt: 'アデリーペンギンは すうじゅうメートル、ときには 100メートル いじょう。コウテイペンギンは 564メートルまで もぐった きろく',
    svg: `<defs><linearGradient id="pgsdep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cde2e8"/><stop offset="1" stop-color="#20384d"/></linearGradient></defs>
      <rect x="0" y="16" width="320" height="184" style="fill:url(#pgsdep)"/>${wave(16)}
      <path d="M40 30V190" style="stroke:#ffffff;stroke-width:2"/>${[[40, '0m'], [62, '100m'], [180, '564m']].map(([y, s]) => `<path d="M34 ${y}H46" style="stroke:#ffffff;stroke-width:2"/>`).join('')}
      ${T(60, 66, '100m', 'tx-s', 'start')}${pgSwim(130, 54, 0.45, { r: 30 })}${T(150, 82, 'アデリー', 'tx-s', 'start')}
      ${pgSwim(220, 176, 0.5, { r: 40 })}<rect x="56" y="170" width="92" height="22" rx="11" style="fill:#ffffff"/>${T(102, 185, 'コウテイ 564m', 'tx-s')}`,
  };
  F['pgs-27min'] = {
    alt: 'コウテイペンギンは いきを とめて 27ふん36びょう もぐった。とりで いちばん ながい。そのあと はらばいで 5.9ふん しんこきゅう',
    svg: `<circle cx="80" cy="66" r="46" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><path d="M80 66L80 20A46 46 0 0 1 ${80 + 46 * Math.sin(2 * Math.PI * 27.6 / 60)} ${66 - 46 * Math.cos(2 * Math.PI * 27.6 / 60)}Z" style="fill:${C.blue};opacity:.6"/>
      ${T(80, 132, '27ふん36びょう', 'tx')}${T(230, 40, 'まえの きろく 23ふん', 'tx-s')}${T(230, 66, 'とりで いちばん ながい', 'tx-s')}
      ${ice(145)}<g transform="translate(220 166) rotate(-90)">${pg(0, 0, 0.36)}</g>${T(160, 190, 'そのあと はらばいで しんこきゅう', 'tx-s')}`,
  };
  F['pgs-air'] = {
    alt: 'ふかく もぐる ときほど、からだに ためる くうきが おおい（250メートルまで）。もぐる ふかさを よそうして すう くうきの りょうを かえて いる らしい',
    svg: `${T(90, 26, 'あさく もぐる', 'tx-s')}${T(230, 26, 'ふかく もぐる', 'tx-s')}
      ${pgF(90, 160, 0.9)}<ellipse cx="90" cy="124" rx="9" ry="8" style="fill:${SEA};stroke:${SEAD};stroke-width:2"/>
      ${pgF(230, 160, 0.9)}<ellipse cx="230" cy="124" rx="16" ry="15" style="fill:${SEA};stroke:${SEAD};stroke-width:2"/>${T(90, 56, 'くうき すこし', 'tx-s')}${T(230, 56, 'くうき おおめ', 'tx-s')}
      ${T(160, 100, '→', 'tx-b')}
      ${cap('すう くうきの りょうを かえる')}`,
  };
  F['pgs-look'] = {
    alt: 'およいで いる ペンギンの フリッパーを よこから みる。いたの まま うごくか、はばたく かずが かわるか かぞえる',
    svg: `<rect x="30" y="30" width="200" height="140" style="fill:${SEA};stroke:${C.gray};stroke-width:3"/>${pgSwim(120, 90, 1, { down: true })}
      <path d="M100 70Q80 100 100 130" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(130, 158, 'いち、に、さん…', 'tx-s')}
      ${kid(280, 92, 0.8)}
      ${cap('はばたく かずを かぞえよう')}`,
  };

  // ---------- さむさ（pgc-） ----------
  F['penguin-cold'] = {
    alt: 'コウテイペンギンは ふぶきの なかでも たって いられる',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#e4edf1"/>${ice(150)}${pg(150, 152, 1.2, { longBill: true })}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${20 + i * 40} ${20 + (i % 3) * 30}l24 8" style="stroke:#ffffff;stroke-width:3;stroke-linecap:round"/><circle cx="${30 + i * 38}" cy="${60 + (i % 4) * 22}" r="3" style="fill:#ffffff"/>`).join('')}
      ${cap('ふぶきでも へいき')}`,
  };
  F['pgc-feathers'] = {
    alt: 'うろこの ような はねが 4そうに かさなって、ふぶきでも かぜを とおさない',
    svg: `${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${50 + i * 34 + (r % 2) * 17} ${60 + r * 22}q17 -30 34 0z" style="fill:${[INK, INK2, '#5d6f7d', '#7b8a95'][r]};stroke:#ffffff;stroke-width:1"/>`).join('')).join('')}
      ${A('M20 40L48 58')}${A('M20 80L48 80')}${T(36, 30, 'かぜ', 'tx-s')}${ng(30, 120, 8)}
      ${cap('4そうの はねが かぜを ふせぐ')}`,
  };
  F['pgc-fat'] = {
    alt: 'ペンギンは ふつうの とりより おおくの ひかしぼう（ひふの したの あぶら）を たくわえて いる',
    svg: `<rect x="40" y="40" width="240" height="26" style="fill:${INK}"/>${T(160, 58, 'はね', 'tx-w')}
      <rect x="40" y="66" width="240" height="10" style="fill:#e3aab2"/>${T(34, 75, 'ひふ', 'tx-s', 'end')}
      <rect x="40" y="76" width="240" height="44" style="fill:#f6e4a8"/>${T(160, 104, 'あつい あぶら', 'tx')}
      <rect x="40" y="120" width="240" height="40" style="fill:#d98b7b"/>${T(160, 146, 'からだの なか', 'tx-w')}
      ${cap('ひふの したの あぶら')}`,
  };
  F['pgc-bill'] = {
    alt: 'アデリーペンギンの くちばしは、つけねが はねに おおわれて いて ねつを にがさない',
    svg: `<g transform="translate(130 100) scale(2.2)"><circle cx="0" cy="0" r="30" style="fill:${INK}"/><circle cx="6" cy="-6" r="5" style="fill:#ffffff"/><circle cx="7" cy="-6" r="2.4" class="coal"/>
      <path d="M22 -2L44 4L22 10Z" style="fill:#3a3a3a"/><path d="M20 -6Q30 2 20 12Q26 2 20 -6Z" style="fill:${INK2}"/></g>
      <circle cx="184" cy="106" r="22" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(250, 60, 'つけねまで はね', 'tx-s')}${L('M240 66L200 92')}
      ${cap('くちばしの つけねも はね')}`,
  };
  F['pgc-small'] = {
    alt: 'コウテイペンギンの くちばしと フリッパーは とても ちいさい。そこへ おくる ちが すくなくて すむので ねつが にげにくい',
    svg: `${pg(110, 180, 1.55)}<circle cx="164" cy="44" r="20" style="fill:none;stroke:${C.red};stroke-width:2.5"/><circle cx="84" cy="108" r="28" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(250, 50, 'ちいさい くちばし', 'tx-s')}${T(250, 110, 'ちいさい フリッパー', 'tx-s')}${T(250, 150, '→ ねつが にげにくい', 'tx-s')}`,
  };
  F['pgc-feet'] = {
    alt: 'あしでは、あたたかい ちが ながれる どうみゃくと、つめたく なった ちが ながれる じょうみゃくが からみあい、つめたい ちを あたためてから からだに もどす',
    svg: `<rect x="20" y="20" width="80" height="150" rx="10" style="fill:#f6e4e0"/>${T(60, 100, 'からだ', 'tx-s')}
      <path d="M100 70H280" style="stroke:${C.red};stroke-width:8"/><path d="M280 110H100" style="stroke:${C.blue};stroke-width:8"/>
      ${[130, 170, 210, 250].map(x => `<path d="M${x} 78V102" style="stroke:${C.orange};stroke-width:3"/><path d="M${x - 4} 96L${x} 102L${x + 4} 96" style="fill:none;stroke:${C.orange};stroke-width:2"/>`).join('')}
      ${A('M150 54H220')}${A('M220 128H150')}${T(190, 46, 'どうみゃく（あたたかい）', 'tx-s')}${T(190, 146, 'じょうみゃく（つめたい）', 'tx-s')}
      <ellipse cx="290" cy="90" rx="16" ry="30" style="fill:${BILL}"/>${T(290, 136, 'あしの さき', 'tx-s')}
      ${cap('ねつを わたして からだに もどす')}`,
  };
  F['pgc-nose'] = {
    alt: 'コウテイペンギンの はなの なかには、いきで でて いく ねつを とりもどす とくべつな へやが ある',
    svg: `<g transform="translate(100 100) scale(2)"><circle cx="0" cy="0" r="30" style="fill:${INK}"/><ellipse cx="10" cy="4" rx="10" ry="12" style="fill:#f6c64a;opacity:.7"/><circle cx="6" cy="-8" r="2.4" class="coal"/><path d="M22 -4L60 2L22 8Z" style="fill:${BILL}"/></g>
      <rect x="140" y="92" width="44" height="16" rx="8" style="fill:#f6e4a8;stroke:${C.orange};stroke-width:2"/>${T(236, 146, 'ねつを とりもどす へや', 'tx-s')}${L('M200 140L180 112')}
      ${A('M250 90H300')}${T(272, 80, 'いき', 'tx-s')}
      ${cap('はなで ねつを とりもどす')}`,
  };
  F['pgc-huddle'] = {
    alt: 'コウテイペンギンは からだを よせあう ハドルで かぜを よけ、じゅんばんに まんなかに はいる。ねつの にげかたを さいだい 50パーセント へらす',
    svg: `${ice(160)}${[[100, 160], [128, 158], [156, 160], [184, 158], [212, 160], [114, 140], [142, 138], [170, 138], [198, 140], [128, 120], [156, 118], [184, 120]].map(([x, y]) => pgF(x, y, 0.36)).join('')}
      ${A('M24 70H74')}${A('M24 100H74')}${T(48, 60, 'かぜ', 'tx-s')}<path d="M250 70A40 40 0 1 1 236 40" class="arw"/>${T(270, 130, 'じゅんばんに', 'tx-s')}${T(270, 146, 'まんなかへ', 'tx-s')}
      ${cap('くっつくと ねつが はんぶんまで')}`,
  };
  F['pgc-elephant'] = {
    alt: 'ペンギンは あしで ねつを からだに もどし、ゾウは おおきな みみに ちを とおして ねつを すてる',
    svg: `${pg(80, 160, 0.9)}${A('M80 150Q40 120 70 96')}${T(80, 30, 'ペンギン', 'tx-s')}${T(80, 186, 'ねつを もどす', 'tx-s')}
      <g transform="translate(240 120)"><ellipse cx="0" cy="0" rx="46" ry="34" style="fill:#a9b4b8"/><ellipse cx="-16" cy="-8" rx="26" ry="32" style="fill:#c3ccd0;stroke:#8e999e;stroke-width:2"/><path d="M40 -8Q60 20 50 46" style="fill:none;stroke:#a9b4b8;stroke-width:12;stroke-linecap:round"/><circle cx="28" cy="-12" r="2.5" class="coal"/>${[0, 1, 2].map(i => `<path d="M${-30 + i * 10} -24Q${-24 + i * 10} -6 ${-30 + i * 10} 12" style="fill:none;stroke:${C.red};stroke-width:1.5"/>`).join('')}</g>
      ${A('M196 100L170 80')}${A('M196 120L166 120')}${T(240, 30, 'ゾウ', 'tx-s')}${T(240, 186, 'ねつを すてる', 'tx-s')}`,
  };
  F['pgc-look'] = {
    alt: 'からだの おおきさに くらべて くちばしと フリッパーが ちいさいかを みる。ゾウが みみを ぱたぱた うごかして いるかも みる',
    svg: `${pg(90, 170, 1.2)}<circle cx="125" cy="66" r="16" style="fill:none;stroke:${C.red};stroke-width:2.5;stroke-dasharray:4 3"/>
      <g transform="translate(240 110)"><ellipse cx="0" cy="0" rx="40" ry="30" style="fill:#a9b4b8"/><ellipse cx="-12" cy="-6" rx="22" ry="28" style="fill:#c3ccd0;stroke:#8e999e;stroke-width:2"/><path d="M36 -6Q52 18 44 40" style="fill:none;stroke:#a9b4b8;stroke-width:10;stroke-linecap:round"/></g>
      <path d="M200 70q-10 -10 0 -20M196 150q-10 10 0 20" style="fill:none;stroke:${C.gray};stroke-width:2"/>${T(240, 166, 'ぱたぱた？', 'tx-s')}
      ${cap('もどす からだと すてる からだ')}`,
  };

  // ---------- ひざ（pgk-） ----------
  F['penguin-knees'] = {
    alt: 'ペンギンの あしは みじかく みえるが、からだの なかに ながい あしの ほねが かくれて いる',
    svg: `${ice(170)}<g opacity=".35">${pg(160, 170, 1.5)}</g>
      ${boneBar(140, 96, 152, 122, 7)}${joint(152, 122, 6)}${boneBar(152, 122, 130, 146, 7)}${joint(130, 146, 5)}${boneBar(130, 146, 150, 164, 6)}
      ${T(260, 118, 'ひざ', 'tx')}${L('M246 118L160 122')}
      ${cap('あしは からだの なかに')}`,
  };
  F['pgk-bones'] = {
    alt: 'おなかから でて いる あしは みじかく みえるが、ほねの つきかたを みると ながい あしの ほねが どうたいの なかに かくれて いる',
    svg: `<path d="M110 20C150 20 164 60 160 110C156 150 140 168 110 168C76 168 60 150 60 110C60 60 72 20 110 20Z" style="fill:none;stroke:${INK};stroke-width:3;stroke-dasharray:6 4"/>
      ${boneBar(96, 90, 112, 124, 8)}${joint(96, 90, 7)}${joint(112, 124, 7)}${boneBar(112, 124, 90, 150, 8)}${joint(90, 150, 6)}${boneBar(90, 150, 112, 170, 6)}
      ${T(230, 90, 'もも', 'tx-s')}${L('M214 90L106 106')}${T(230, 126, 'ひざ', 'tx')}${L('M214 124L120 124')}${T(176, 170, 'でて いるのは ここ', 'tx-s', 'start')}${L('M170 166L122 166')}
      ${cap('ながい ほねが かくれて いる')}`,
  };
  F['pgk-human'] = {
    alt: 'ひとで いうと、ひざを まげて おしりを さげたまま あるいて いる かっこう',
    svg: `${ice(170)}<g opacity=".35">${pg(90, 170, 1.3)}</g>${boneBar(78, 104, 92, 132, 7)}${joint(92, 132, 6)}${boneBar(92, 132, 76, 154, 7)}${boneBar(76, 154, 96, 168, 5)}
      <g transform="translate(230 170)"><path d="M-8 -54L14 -40L-6 -18L6 0" style="fill:none;stroke:${C.pants};stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/><rect x="-22" y="-100" width="30" height="50" rx="12" style="fill:${C.shirt}"/>${face(-6, -114, 0.8)}</g>
      ${T(90, 30, 'ペンギン', 'tx-s')}${T(230, 30, 'ひと', 'tx-s')}
      ${cap('ひざを まげて しゃがんだ かっこう')}`,
  };
  F['pgk-drag'] = {
    alt: 'およぐ ときに みずの ていこうを うけにくい よう、からだの でっぱりを できるだけ ちいさく して いる',
    svg: `${sea(0, 200)}${pgSwim(110, 100, 1.4)}${[60, 90, 110, 140].map(y => `<path d="M230 ${y}H300" style="stroke:#ffffff;stroke-width:3;stroke-linecap:round"/>`).join('')}
      ${A('M290 50H240')}${T(260, 36, 'みず', 'tx-s')}
      ${cap('でっぱりを ちいさく')}`,
  };
  F['pgk-claws'] = {
    alt: 'あるくのに あった ふとくて じょうぶな あしで、おおきな つめは いわや こおりを よじのぼるのに やくだつ',
    svg: `<path d="M0 170L120 170L200 100L320 100V200H0Z" style="fill:#b9b2a6"/>
      <g transform="translate(140 146) scale(2)"><rect x="-6" y="-44" width="12" height="30" rx="5" style="fill:${BILL}"/><path d="M-22 0L-6 -18L6 -18L22 0Q0 6 -22 0Z" style="fill:${BILL}"/>${[[-22, 0], [0, 3], [22, 0]].map(([x, y]) => `<path d="M${x} ${y - 2}l${x / 6} 8" style="stroke:#333;stroke-width:3;stroke-linecap:round"/>`).join('')}</g>
      ${T(70, 90, 'ふとい あし', 'tx-s')}${L('M100 90L126 90')}${T(250, 150, 'おおきな つめ', 'tx-s')}${L('M226 160L186 172')}
      ${cap('つめで いわや こおりを のぼる')}`,
  };
  F['pgk-slide'] = {
    alt: 'コウテイペンギンは ゆきや こおりの うえを はらばいで すべり、あるくより はやい。ちいさな ペンギンは あるく ほうが はやい',
    svg: `${ice(120)}<g transform="translate(110 120) rotate(-90)">${pg(0, 0, 0.8, { noFlip: true })}</g>${A('M60 140H20')}${T(110, 166, 'コウテイ：すべる ほうが はやい', 'tx-s')}
      ${pg(260, 120, 0.5)}${T(260, 150, 'ちいさい なかま：', 'tx-s')}${T(260, 166, 'あるく ほうが はやい', 'tx-s')}
      ${cap('おなかで スーッ')}`,
  };
  F['pgk-fossil'] = {
    alt: 'ニュージーランドの やく 6100まんねん まえの ちそうから、たいちょう やく 150センチの ペンギンの あしの ほね。たって よちよち あるいて いた らしい',
    svg: `<rect x="0" y="120" width="320" height="80" style="fill:#c9b28a"/><path d="M0 140H320M0 166H320" style="stroke:#b39a70;stroke-width:2"/>
      ${boneBar(60, 150, 120, 160, 9)}${boneBar(140, 156, 180, 150, 7)}${T(120, 186, 'あしの ほね', 'tx-s')}
      <g opacity=".5">${pg(240, 120, 1.1)}</g>${T(240, 20, 'やく 150cm', 'tx-s')}${yearTag(80, 40, 'やく 6100まんねん まえ')}`,
  };
  F['pgk-look'] = {
    alt: 'ひざを まげて おしりを さげ、その しせいで すうほ あるいて、ふつうに あるく ときと くらべる',
    svg: `${kid(80, 70, 1)}${T(80, 174, 'ふつう', 'tx-s')}
      <g transform="translate(220 160)"><path d="M-8 -40L14 -28L-2 -10L8 4" style="fill:none;stroke:${C.pants};stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/><rect x="-22" y="-84" width="30" height="46" rx="12" style="fill:${C.shirt2}"/>${face(-6, -98, 0.8)}</g>${T(220, 174, 'しゃがんで', 'tx-s')}
      ${cap('しゃがみ あるきと くらべよう')}`,
  };

  // ---------- れきし（pgh-） ----------
  F['penguin-history'] = {
    alt: 'ペンギンは ふねに のって にっぽんに きた',
    svg: `${sea(110, 90)}${wave(110)}${ship(160, 106, 1.6)}${pg(150, 76, 0.34)}${pg(170, 76, 0.34)}
      ${cap('ふねに のって にっぽんへ')}`,
  };
  F['pgh-waimanu'] = {
    alt: 'いちばん ふるい ペンギンは、ニュージーランドの やく 6050まん〜6160まんねん まえの ちそうから みつかった ワイマヌ',
    svg: `<rect x="0" y="110" width="320" height="90" style="fill:#c9b28a"/><path d="M0 134H320M0 160H320" style="stroke:#b39a70;stroke-width:2"/>
      <g opacity=".6">${pg(160, 110, 0.8, { longBill: true })}</g>${boneBar(120, 146, 170, 150, 6)}${boneBar(190, 148, 220, 142, 5)}
      ${yearTag(160, 22, 'やく 6000まんねん まえ')}${T(160, 186, 'ワイマヌ（ニュージーランド）', 'tx-s')}`,
  };
  F['pgh-giant'] = {
    alt: 'クミマヌ・フォーダイスイは すいてい やく 150キロ。いまの コウテイペンギン（やく 30キロ）より ずっと おもい',
    svg: `<path d="M20 170H300" style="stroke:${C.gray};stroke-width:2"/><g opacity=".55">${pg(110, 170, 1.55, { longBill: true })}</g>${pg(240, 170, 1.0, { longBill: true })}
      ${T(110, 186, 'むかし やく150kg', 'tx-s')}${T(240, 186, 'コウテイ やく30kg', 'tx-s')}`,
  };
  F['pgh-1915'] = {
    alt: '1915ねん、しょうせんの きかんちょう おざわ いそきちが チリから フンボルトペンギン 2わを はこび、うえのと はなやしきへ',
    svg: `${sea(110, 90)}${wave(110)}${ship(110, 106, 1.3)}${pg(100, 82, 0.26)}${pg(118, 82, 0.26)}
      ${T(30, 40, 'チリ', 'tx-s')}${A('M60 40H250')}${T(290, 40, 'にっぽん', 'tx-s')}${yearTag(160, 70, '1915ねん')}
      ${T(250, 150, 'うえの と はなやしき', 'tx-s')}`,
  };
  F['pgh-1919'] = {
    alt: '1919ねんごろ はなやしきに さらに 2わ。しらせ のぶ たいちょうの なんきょく たんけんの こうえんで ペンギンが ひろく しられた',
    svg: `<rect x="20" y="40" width="130" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M30 110L60 80L80 96L110 66L140 110Z" style="fill:${ICE};stroke:#b9cfd8"/>${pg(80, 120, 0.3)}${pg(100, 120, 0.3)}
      ${adult(200, 70, 0.8, { shirt: C.brown })}${T(200, 170, 'しらせ たいちょうの はなし', 'tx-s')}${yearTag(260, 30, '1919ねん')}
      ${cap('なんきょくの しゃしんで しられる')}`,
  };
  F['pgh-1941'] = {
    alt: '1941ねん、ほげいせんだんが アデリーペンギンを ゆそうせん いつくしままるで こうべへ。でも やく 1かげつで しんだ',
    svg: `${sea(110, 90)}${wave(110)}${ship(130, 106, 1.5, C.brown)}${pg(124, 78, 0.28)}${pg(144, 78, 0.28)}
      <path d="M200 96Q230 70 250 96" style="fill:none;stroke:${C.blue};stroke-width:3"/>${T(250, 70, 'かいすいの ポンプ', 'tx-s')}
      ${yearTag(70, 30, '1941ねん')}${T(160, 160, 'こうべへ。でも やく1かげつで…', 'tx-s')}
      ${cap('いきたまま はこぶのが むずかしい')}`,
  };
  F['pgh-1946'] = {
    alt: '1946ねん、なんきょくの うみの ほげいが さいかいされ、ほげいせんが ペンギンを もちかえって かくちの どうぶつえんや すいぞくかんに きぞう',
    svg: `${sea(100, 100)}${wave(100)}${ship(80, 96, 1.1, C.blue)}${pg(76, 74, 0.22)}${pg(92, 74, 0.22)}
      ${[0, 1, 2].map(i => `<rect x="${190 + i * 40}" y="${130 - i * 30}" width="34" height="26" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${pg(207 + i * 40, 152 - i * 30, 0.16)}`).join('')}
      ${A('M134 90Q160 70 184 110')}${yearTag(80, 30, '1946ねん')}
      ${cap('かくちの どうぶつえんへ')}`,
  };
  F['pgh-1965'] = {
    alt: '1965ねん、ながさき すいぞくかんで オウサマペンギンの はんしょくに こくないで はじめて せいこう',
    svg: `${ice(160)}${pg(120, 160, 1.1, { longBill: true })}<g transform="translate(190 160)"><ellipse cx="0" cy="-26" rx="18" ry="26" style="fill:#8b6f55"/><circle cx="2" cy="-50" r="11" style="fill:#7a604a"/><circle cx="6" cy="-52" r="1.8" class="coal"/></g>
      ${yearTag(160, 30, '1965ねん ながさき')}
      ${cap('はじめて あかちゃんが そだつ')}`,
  };
  F['pgh-ginkichi'] = {
    alt: 'ながさきの オウサマペンギン「ぎんきち」は 39ねん9かげつ という せかいいち ながい しいくの きろく',
    svg: `${bar(110, 60, 8, 24, C.red, 'むかし', 'やく1かげつ')}${bar(110, 110, 180, 24, C.green, 'ぎんきち', '')}${T(200, 127, '39ねん9かげつ', 'tx-w')}
      ${cap('せかいいち ながい きろく')}`,
  };
  F['pgh-2016'] = {
    alt: 'どうぶつえんや すいぞくかんが ペンギンを かしかりしたり たまごを うつしたり して ふやす。2016ねん じんこうじゅせいで せかい はじめて',
    svg: `<rect x="20" y="70" width="90" height="70" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="210" y="70" width="90" height="70" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${pg(65, 130, 0.45)}${pg(255, 130, 0.45, { left: true })}<ellipse cx="160" cy="80" rx="12" ry="15" style="fill:#fbf7ec;stroke:${C.gray};stroke-width:2"/>${A('M120 104H200')}${A('M200 120H120')}
      ${yearTag(160, 30, '2016ねん せかい はじめて')}
      ${cap('ちからを あわせて ふやす')}`,
  };
  F['pgh-now'] = {
    alt: '2017ねん、にっぽんでは やく 100かしょで 11しゅ・やく 4000わ。フンボルトペンギンは せかいの やく 4パーセントが にっぽんに',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => pg(30 + i * 28, 100, 0.34)).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => pg(44 + i * 28, 150, 0.34)).join('')}
      ${T(160, 30, 'やく 100かしょ・11しゅ・やく 4000わ', 'tx-s')}
      ${cap('せかいいちの ペンギン たいこく')}`,
  };
  F['pgh-table'] = {
    alt: 'ねんぴょう：1915ねん はじめて、1941ねん はこぶのが むずかしい、1946ねん ほげいせん、1965ねん はじめての はんしょく、2016ねん じんこうじゅせい',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '1915'], [100, '1941'], [160, '1946'], [220, '1965'], [280, '2016']].map(([x, y], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.orange, C.red, C.blue, C.green, C.purple][i]}"/>${T(x, 80, y, 'tx-s')}`).join('')}
      ${T(40, 130, 'はじめて', 'tx-s')}${T(100, 130, 'はこぶの', 'tx-s')}${T(100, 146, 'たいへん', 'tx-s')}${T(160, 130, 'ほげいせん', 'tx-s')}${T(220, 130, 'あかちゃん', 'tx-s')}${T(280, 130, 'じんこう', 'tx-s')}${T(280, 146, 'じゅせい', 'tx-s')}
      ${cap('すこしずつ いまの かたちへ')}`,
  };
  F['pgh-look'] = {
    alt: 'すいぞくかんの せつめいばんで、しゅるいの なまえと やせいで すんで いる ばしょを みる',
    svg: `<rect x="40" y="30" width="170" height="120" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${pg(80, 100, 0.5)}
      <path d="M110 56H196M110 74H186M110 92H196" style="stroke:${C.gray};stroke-width:3"/><circle cx="160" cy="124" r="16" style="fill:${SEA}"/><path d="M152 132q8 6 16 0" style="fill:#ffffff"/>
      ${kid(260, 70, 0.9)}${T(125, 166, 'どこの うみ？', 'tx-s')}
      ${cap('せつめいばんを みよう')}`,
  };

  // ---------- ことば（pgw-） ----------
  F['penguin-words'] = {
    alt: 'ペンギンと いう なまえは、もとは きたの うみの オオウミガラスの なまえ だった',
    svg: `${auk(90, 150, 1)}${pg(230, 150, 1)}${A('M146 90H192')}${T(170, 114, 'なまえが うつる', 'tx-s')}
      ${T(90, 176, 'オオウミガラス', 'tx-s')}${T(230, 176, 'いまの ペンギン', 'tx-s')}`,
  };
  F['pgw-auk'] = {
    alt: '1570ねんだい、ニューファンドランドの あたりに いた オオウミガラスを ペンギンと よんだ',
    svg: `${sea(130, 70)}${wave(130)}${auk(110, 132, 1)}${yearTag(240, 50, '1570ねんだい')}${T(240, 90, 'きたの うみ', 'tx-s')}
      ${cap('はじめは オオウミガラスの なまえ')}`,
  };
  F['pgw-drake'] = {
    alt: '1578ねん、ドレークが マゼランかいきょうで みなみの とりを みた。1580ねんだいには いまの ペンギンも さすように なった',
    svg: `${sea(120, 80)}${wave(120)}${ship(90, 116, 1.1, C.brown)}<path d="M104 86V40L134 60Z" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>${pg(240, 120, 0.7)}
      ${yearTag(90, 24, '1578ねん ドレーク')}${T(240, 30, 'マゼランかいきょう', 'tx-s')}
      ${cap('みなみの とりも ペンギンに')}`,
  };
  F['pgw-books'] = {
    alt: '1589ねんと 1600ねんに ハクルートが だした こうかいの きろくに なまえが でて くる。フランスごの パンガンは 1600ねん',
    svg: `${[0, 1].map(i => `<rect x="${50 + i * 100}" y="50" width="80" height="100" rx="4" style="fill:${[C.red, C.blue][i]}"/><rect x="${58 + i * 100}" y="58" width="64" height="84" rx="2" style="fill:#fbf7ec"/>${T(90 + i * 100, 100, ['1589', '1600'][i], 'tx-s')}`).join('')}
      ${T(270, 90, 'フランスご', 'tx-s')}${T(270, 110, 'パンガン', 'tx-s')}${T(270, 130, '1600ねん', 'tx-s')}
      ${cap('こうかいの きろくに でて くる')}`,
  };
  F['pgw-1844'] = {
    alt: 'オオウミガラスは 1844ねんに さいごの 2わが ころされて ぜつめつ した',
    svg: `<g opacity=".4">${auk(120, 160, 1)}${auk(200, 160, 1)}</g>${yearTag(160, 30, '1844ねん')}
      ${cap('もとの とりは もう いない')}`,
  };
  F['pgw-white'] = {
    alt: 'ウェールズごの ペン（あたま）と グウィン（しろい）で「しろい あたま」と いう せつ。オオウミガラスには くちばしと めの あいだに しろい もよう',
    svg: `<g transform="translate(-20 30) scale(1.6)">${auk(80, 90, 1)}</g><circle cx="128" cy="40" r="18" style="fill:none;stroke:${C.red};stroke-width:2.5"/>
      ${T(240, 60, 'ペン ＝ あたま', 'tx')}${T(240, 100, 'グウィン ＝ しろい', 'tx')}
      ${cap('「しろい あたま」？')}`,
  };
  F['pgw-headland'] = {
    alt: 'はんろん：いまの ペンギンの あたまは くろい。もとは とりの ふんで しろく なった みさきの なまえ という せつも',
    svg: `${pg(70, 170, 1)}<circle cx="82" cy="84" r="18" style="fill:none;stroke:${C.red};stroke-width:2.5"/>${T(70, 40, 'あたまは くろい', 'tx-s')}
      <rect x="150" y="140" width="170" height="60" style="fill:${SEA}"/><path d="M170 140L200 70L260 60L300 80L320 140Z" style="fill:#b9b2a6"/><path d="M200 70L260 60L300 80L290 90L210 84Z" style="fill:#ffffff"/>${T(250, 40, 'しろい みさき？', 'tx-s')}
      ${cap('はんろんも ある')}`,
  };
  F['pgw-fat'] = {
    alt: '1598ねん、ラテンごの ピングイス（ふとった）から きたと いう せつ。いまは ほとんど しんじられて いない',
    svg: `${pgF(100, 170, 1.2)}<ellipse cx="100" cy="114" rx="44" ry="50" style="fill:none;stroke:${C.orange};stroke-width:2;stroke-dasharray:5 4"/>
      ${T(230, 70, 'ピングイス', 'tx')}${T(230, 92, '＝ ふとった？', 'tx-s')}${yearTag(230, 130, '1598ねん')}${ng(230, 166, 10)}
      `,
  };
  F['pgw-jincho'] = {
    alt: 'にほんごの じしょには、ペンギンの べつめいとして「じんちょう」が のって いる',
    svg: `<rect x="40" y="40" width="110" height="130" rx="6" style="fill:#fbf7ec;stroke:${C.gray};stroke-width:2"/>${T(95, 100, '人鳥', 'tx-b')}${T(95, 124, 'じんちょう', 'tx-s')}
      ${pg(240, 170, 1)}
      ${cap('べつの よびかた「じんちょう」')}`,
  };
  F['pgw-look'] = {
    alt: 'すいぞくかんで ペンギンの あたまの いろを みて、「しろい あたま」と いう なまえに あって いるか たしかめる',
    svg: `${pg(70, 160, 0.8)}${pg(150, 160, 0.8, { white: true })}${pg(230, 160, 0.8)}
      ${[70, 150, 230].map(x => `<circle cx="${x + 8}" cy="${160 - 70}" r="14" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>`).join('')}
      ${T(160, 30, 'あたまは しろい？ くろい？', 'tx-s')}
      ${cap('あたまの いろを くらべよう')}`,
  };
})();
