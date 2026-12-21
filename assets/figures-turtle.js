// カメの絵（tlb- きほん、tls- こうら、tln- くび、tlx- たまごの おんど、tlm- ミドリガメ、tlh- れきし、tlw- ことば）。部品は figures-kit2.js。
// 色の約束：こうら＝みどり（オリーブ）、おなかの こうら＝うす きいろ、ひふ＝うす みどり、ろっこつ＝あお、かたの ほね（けんこうこつ）＝あか、
// たまご＝クリーム、すな＝うす きいろ、みず＝みずいろ。あつい＝あか・だいだい、ひくい＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, ng, ok, chip, bar, say, sun, flow } = window.AHA_KIT2;
  const SH = '#7d9b5a', SHD = '#56733f', SK = '#b5c98c', SKD = '#8ea865', PL = '#e6d38f', RIB = C.blue, SCA = C.red, EGG = '#f6efdc', SAND = '#ecdcae', BONE = '#f3ead6';
  const st = (fill, stroke, w = 2) => `style="fill:${fill};stroke:${stroke || 'none'};stroke-width:${w}"`;
  // よこから みた カメ（みぎむき）。(x, y) は おなかの まんなか。o.head: out | in | side, o.shell: いろ, o.flip
  const turtle = (x, y, s = 1, o = {}) => {
    const head = o.head || 'out', sh = o.shell || SH;
    const headSvg = head === 'out'
      ? `<path d="M52 -14Q66 -22 74 -26" style="fill:none;stroke:${SK};stroke-width:13;stroke-linecap:round"/><ellipse cx="80" cy="-28" rx="13" ry="10" style="fill:${SK}"/><circle cx="85" cy="-31" r="2.2" class="coal"/><path d="M88 -24h4" style="stroke:${SKD};stroke-width:1.5"/>`
      : head === 'in' ? `<ellipse cx="58" cy="-12" rx="7" ry="6" style="fill:${SK}"/><circle cx="61" cy="-13" r="1.5" class="coal"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <rect x="-46" y="-8" width="16" height="${head === 'in' ? 10 : 20}" rx="6" style="fill:${SK}"/><rect x="28" y="-8" width="16" height="${head === 'in' ? 10 : 20}" rx="6" style="fill:${SK}"/>
      ${head === 'in' ? '' : `<path d="M-58 -8l-14 7l15 1z" style="fill:${SK}"/>`}${headSvg}
      <rect x="-60" y="-11" width="120" height="9" rx="4" style="fill:${PL}"/>
      <path d="M-63 -7Q-61 -60 0 -62Q61 -60 63 -7Z" style="fill:${sh};stroke:${SHD};stroke-width:2"/>
      <path d="M-30 -9Q-30 -46 0 -49Q30 -46 30 -9M-49 -33H-31M31 -33H49M0 -49V-62" style="fill:none;stroke:${SHD};stroke-width:1.6"/></g>`;
  };
  // うえから みた カメ（うえむき）
  const turtleTop = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})">
      ${[[-40, -32, -30], [40, -32, 30], [-40, 34, 30], [40, 34, -30]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="15" ry="9" transform="rotate(${r} ${a} ${b})" style="fill:${SK}"/>`).join('')}
      <path d="M-5 54l5 16l5 -16z" style="fill:${SK}"/>${o.head === 'in' ? '' : `<ellipse cx="0" cy="-64" rx="12" ry="15" style="fill:${SK}"/><circle cx="-5" cy="-68" r="2" class="coal"/><circle cx="5" cy="-68" r="2" class="coal"/>`}
      <ellipse cx="0" cy="0" rx="44" ry="56" style="fill:${o.shell || SH};stroke:${SHD};stroke-width:2"/>
      <path d="M-12 -40L12 -40L16 -16L-16 -16ZM-16 -16L16 -16L16 12L-16 12ZM-16 12L16 12L12 38L-12 38Z" style="fill:none;stroke:${SHD};stroke-width:1.6"/>
      <path d="M-12 -40L-30 -38M-16 -16L-40 -18M-16 12L-41 14M-12 38L-30 40M12 -40L30 -38M16 -16L40 -18M16 12L41 14M12 38L30 40" style="fill:none;stroke:${SHD};stroke-width:1.6"/></g>`;
  const egg = (x, y, r = 10, fill = EGG) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" style="fill:${fill};stroke:#d8c9a0;stroke-width:1.5"/>`;
  const water = (y = 130) => `<path d="M0 ${y}H320V200H0Z" style="fill:${C.waterL}"/><path d="M10 ${y + 10}q10 -5 20 0t20 0M200 ${y + 16}q10 -5 20 0t20 0" style="fill:none;stroke:${C.water};stroke-width:2"/>`;
  const rock = (x, y, w = 90, h = 30) => `<path d="M${x - w / 2} ${y}Q${x - w / 2 + 8} ${y - h} ${x} ${y - h}Q${x + w / 2 - 6} ${y - h} ${x + w / 2} ${y}Z" style="fill:#b7b0a4"/>`;
  const tag = (x, y, s, fill = C.pale) => { const w = s.length * 11 + 24; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const therm = (x, y, h, fill, col) => `<rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="${x - 3}" y="${y - fill}" width="6" height="${fill}" rx="3" style="fill:${col}"/><circle cx="${x}" cy="${y + 4}" r="9" style="fill:${col}"/>`;
  // こうらの だんめん（せなかを うえ）。(cx, cy) は アーチの まんなか
  const shellSec = (cx, cy, o = {}) => `<path d="M${cx - 110} ${cy + 60}Q${cx - 106} ${cy - 40} ${cx} ${cy - 44}Q${cx + 106} ${cy - 40} ${cx + 110} ${cy + 60}" style="fill:none;stroke:${SH};stroke-width:16;stroke-linecap:round"/>
      <path d="M${cx - 96} ${cy + 56}Q${cx - 92} ${cy - 28} ${cx} ${cy - 32}Q${cx + 92} ${cy - 28} ${cx + 96} ${cy + 56}" style="fill:none;stroke:${RIB};stroke-width:9;stroke-linecap:round"/>
      <circle cx="${cx}" cy="${cy - 30}" r="11" style="fill:${BONE};stroke:#b9ab8a;stroke-width:2"/>
      ${o.scap === false ? '' : `<path d="M${cx - 56} ${cy - 2}l14 36M${cx + 56} ${cy - 2}l-14 36" style="stroke:${SCA};stroke-width:9;stroke-linecap:round"/>`}
      <path d="M${cx - 104} ${cy + 64}H${cx + 104}" style="stroke:${PL};stroke-width:10;stroke-linecap:round"/>`;
  // ひとの せなかの だんめん
  const humanSec = (cx, cy) => `<path d="M${cx - 90} ${cy + 60}Q${cx - 90} ${cy - 30} ${cx} ${cy - 34}Q${cx + 90} ${cy - 30} ${cx + 90} ${cy + 60}" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <path d="M${cx - 64} ${cy + 56}Q${cx - 64} ${cy - 6} ${cx} ${cy - 10}Q${cx + 64} ${cy - 6} ${cx + 64} ${cy + 56}" style="fill:none;stroke:${RIB};stroke-width:7;stroke-linecap:round"/>
      <circle cx="${cx}" cy="${cy - 10}" r="9" style="fill:${BONE};stroke:#b9ab8a;stroke-width:2"/>
      <path d="M${cx - 50} ${cy - 22}l-22 18M${cx + 50} ${cy - 22}l22 18" style="stroke:${SCA};stroke-width:9;stroke-linecap:round"/>`;
  const snail = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 10H40Q48 10 50 2L56 -14" style="fill:none;stroke:#d9c3a0;stroke-width:12;stroke-linecap:round"/><circle cx="0" cy="-14" r="24" style="fill:#c99a62;stroke:#9a6f3e;stroke-width:2"/><path d="M0 -14m-14 0a14 14 0 1 1 14 14a8 8 0 1 1 -8 -8" style="fill:none;stroke:#9a6f3e;stroke-width:2"/><path d="M54 -14l6 -16M58 -14l10 -12" style="stroke:#d9c3a0;stroke-width:3;stroke-linecap:round"/></g>`;
  const pillbug = (x, y, s = 1, ball = false) => ball
    ? `<g transform="translate(${x} ${y}) scale(${s})"><circle r="18" style="fill:#6f6f73"/>${[-10, -3, 4, 11].map(a => `<path d="M${a} -17Q${a + 8} 0 ${a} 17" style="fill:none;stroke:#4f4f53;stroke-width:1.6"/>`).join('')}</g>`
    : `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="30" ry="13" style="fill:#6f6f73"/>${[-18, -9, 0, 9, 18].map(a => `<path d="M${a} -13V13" style="stroke:#4f4f53;stroke-width:1.6"/>`).join('')}<path d="M30 -4l10 -8M30 4l10 8" style="stroke:#6f6f73;stroke-width:2"/></g>`;

  // ---------- きほん（tlb-） ----------
  F['turtle-basics'] = {
    alt: 'カメは せなかと おなかの こうらに かこまれた はちゅうるい。あたま・あし・しっぽを だして あるく',
    svg: `${turtle(160, 140, 1.5)}${cap('こうらを せおった はちゅうるい')}`,
  };
  F['tlb-box'] = {
    alt: 'せなかの こうら（はいこう）と おなかの こうら（ふっこう）が よこで つながって、はこの ように からだを かこむ',
    svg: `${turtle(150, 130, 1.3, { head: 'in' })}${T(150, 32, 'せなかの こうら', 'tx-s')}${A('M150 38V52')}${T(240, 160, 'おなかの こうら', 'tx-s')}${A('M210 152L176 132')}
      ${cap('せなかと おなかで「はこ」')}`,
  };
  F['tlb-bridge'] = {
    alt: 'せなかの こうらと おなかの こうらは、わきの「はし（ブリッジ）」で つながる',
    svg: `<ellipse cx="160" cy="90" rx="110" ry="42" style="fill:${SH};stroke:${SHD};stroke-width:2"/><ellipse cx="160" cy="112" rx="96" ry="30" style="fill:${PL}"/>
      <rect x="128" y="96" width="64" height="18" rx="4" style="fill:${C.orange}"/>${T(160, 162, 'わきの「はし」で つながる', 'tx-s')}${A('M160 150V118')}
      ${cap('ブリッジ')}`,
  };
  F['tlb-layers'] = {
    alt: 'こうらは そとが つめのような かたい いた（こうばん）、なかが ほねの いたの にじゅう。いたの つなぎめは ずれて いる',
    svg: `<rect x="40" y="56" width="240" height="30" rx="4" style="fill:#c7b37a;stroke:#8e7a45;stroke-width:2"/><rect x="40" y="92" width="240" height="34" rx="4" style="fill:${BONE};stroke:#b9ab8a;stroke-width:2"/>
      ${[100, 180, 260].map(x => `<path d="M${x} 56V86" style="stroke:#8e7a45;stroke-width:3"/>`).join('')}${[70, 140, 220].map(x => `<path d="M${x} 92V126" style="stroke:#b9ab8a;stroke-width:3"/>`).join('')}
      ${T(160, 48, 'そと：つめの ような いた', 'tx-s')}${T(160, 146, 'なか：ほねの いた', 'tx-s')}
      ${cap('つなぎめが ずれて つよい')}`,
  };
  F['tlb-soft'] = {
    alt: 'スッポンや オサガメは、そとの かたい いたが なく、やわらかい こうら',
    svg: `${turtle(78, 120, 0.75)}${T(78, 160, 'イシガメ', 'tx-s')}
      <g transform="translate(200 120) scale(0.8)"><path d="M52 -10Q70 -16 84 -20" style="fill:none;stroke:#a9a37f;stroke-width:9;stroke-linecap:round"/><ellipse cx="90" cy="-21" rx="9" ry="7" style="fill:#a9a37f"/><ellipse cx="0" cy="-18" rx="62" ry="22" style="fill:#9c9670;stroke:#7e7856;stroke-width:2"/><ellipse cx="0" cy="-22" rx="44" ry="13" style="fill:#aaa47d"/></g>
      ${T(215, 160, 'スッポン', 'tx-s')}
      ${cap('やわらかい こうらも ある')}`,
  };
  F['tlb-beak'] = {
    alt: 'カメの あごには はが なく、かたい さやの くちばし。とりと おなじ',
    svg: `<g transform="translate(90 100) scale(2.2)"><ellipse cx="0" cy="0" rx="26" ry="18" style="fill:${SK}"/><path d="M14 -2L32 4L14 12Z" style="fill:#d9c68f;stroke:#a89255;stroke-width:1"/><circle cx="4" cy="-6" r="3" class="coal"/></g>
      ${T(120, 160, 'カメ', 'tx-s')}<g transform="translate(240 100)"><circle r="30" style="fill:${C.yellow}"/><path d="M26 -6L56 4L26 12Z" style="fill:${C.orange}"/><circle cx="6" cy="-8" r="4" class="coal"/></g>${T(240, 160, 'とり', 'tx-s')}
      ${cap('はの ない くちばし')}`,
  };
  F['tlb-two'] = {
    alt: 'くびを たてに エスじに まげる なかまと、よこに まげる なかま',
    svg: `${turtleTop(80, 104, 0.8, { head: 'in' })}<ellipse cx="80" cy="58" rx="8" ry="6" style="fill:${SK}"/>${A('M80 28V44')}${T(80, 168, 'たてに まげる', 'tx-s')}
      ${turtleTop(240, 104, 0.8, { head: 'in' })}<path d="M222 58Q200 66 214 82" style="fill:none;stroke:${SK};stroke-width:10;stroke-linecap:round"/><ellipse cx="212" cy="86" rx="9" ry="7" style="fill:${SK}"/>${T(240, 168, 'よこに まげる', 'tx-s')}
      ${cap('くびの しまいかたで ふたつ')}`,
  };
  F['tlb-eggs'] = {
    alt: 'みずで くらす カメも、たまごは りくに あがって、つちを ほって うむ。10〜50こ、ウミガメは 200こ ほど',
    svg: `<rect x="0" y="110" width="320" height="90" style="fill:${SAND}"/><rect x="230" y="150" width="90" height="50" style="fill:${C.waterL}"/>
      <path d="M70 120Q100 168 130 120" style="fill:#d9c48c"/>${[0, 1, 2, 3, 4].map(i => egg(84 + i * 8 - (i > 2 ? 12 : 0), 136 - (i > 2 ? 9 : 0), 7)).join('')}
      ${turtle(200, 108, 0.75, { flip: true })}${T(100, 100, '10〜50こ', 'tx-s')}
      ${cap('たまごは りくで うむ')}`,
  };
  F['tlb-japan'] = {
    alt: 'せかいに やく 220〜230しゅ。にほんには りく（いけや かわを ふくむ）に 6しゅ、うみに 5しゅ',
    svg: `${T(160, 40, 'せかいに やく 220〜230しゅ', 'tx')}
      <rect x="30" y="70" width="120" height="80" rx="12" style="fill:#dfe9cf"/>${T(90, 96, 'りく・いけ', 'tx-s')}${T(90, 132, '6しゅ', 'tx-b')}
      <rect x="170" y="70" width="120" height="80" rx="12" style="fill:${C.waterL}"/>${T(230, 96, 'うみ', 'tx-s')}${T(230, 132, '5しゅ', 'tx-b')}
      ${cap('にほんに すむ カメ')}`,
  };
  F['tlb-pond'] = {
    alt: 'いけの いしの うえで、カメが こうらを ひに あてる。おどろくと みずに もぐる',
    svg: `${sun(270, 36)}${water(140)}${rock(140, 142, 160, 34)}${turtle(140, 108, 0.8)}${A('M250 56L190 88')}
      ${cap('ひなたぼっこで あたたまる')}`,
  };
  F['tlb-life'] = {
    alt: '「つるは せんねん、かめは まんねん」と いうが、ふつうは 30〜50ねん。かわれた きろくは アルダブラゾウガメの 152ねん',
    svg: `${bar(110, 50, 40, 26, C.green, 'ふつう', '30〜50ねん')}${bar(110, 100, 152, 26, C.orange, 'さいちょう', '152ねん')}
      ${T(160, 160, 'アルダブラゾウガメの きろく', 'tx-s')}
      ${cap('まんねんは いきない')}`,
  };
  F['tlb-look'] = {
    alt: 'いけの カメを とおくから みて、くびを まっすぐ うしろに ひくか、よこに まげるかを みる',
    svg: `${water(140)}${rock(110, 142, 140, 30)}${turtle(110, 112, 0.7, { head: 'in' })}${A('M170 100H150')}${kid(250, 70, 0.9)}
      ${cap('まっすぐ？ よこ？')}`,
  };

  // ---------- こうら（tls-） ----------
  F['tls-ribs'] = {
    alt: 'ひとの ろっこつは むねを かこむ。カメの ろっこつは よこに ひろがり、せなかの こうらの いちぶに なる',
    svg: `<g transform="translate(82 96) scale(0.75)">${humanSec(0, 0)}</g>${T(82, 168, 'ひと', 'tx-s')}
      <g transform="translate(236 96) scale(0.62)">${shellSec(0, 0, { scap: false })}</g>${T(236, 168, 'カメ', 'tx-s')}
      ${cap('あおい ろっこつを みよう')}`,
  };
  F['tls-one'] = {
    alt: 'せなかの こうらは、せぼねと ひらたい ろっこつと ひとつに なって いる。だから ぬげない',
    svg: `${shellSec(160, 100, { scap: false })}${T(160, 40, 'せぼね', 'tx-s')}${A('M160 46V58')}${T(160, 120, 'ろっこつ（あお）', 'tx-s')}${A('M130 110L104 92')}
      ${cap('こうら＝せぼね＋ろっこつ')}`,
  };
  F['tls-shoulder'] = {
    alt: 'ひとは かたの ほね（けんこうこつ）が ろっこつの そと。カメは ろっこつの うち',
    svg: `<g transform="translate(82 96) scale(0.75)">${humanSec(0, 0)}</g>${T(82, 168, 'ひと：そと', 'tx-s')}
      <g transform="translate(236 96) scale(0.62)">${shellSec(0, 0)}</g>${T(236, 168, 'カメ：うち', 'tx-s')}
      ${cap('あかい かたの ほねは どっち？')}`,
  };
  const embryo = (cx, cy, stage, s = 1) => {
    const spread = [40, 62, 80][stage], fold = [0, 0, 1][stage];
    return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="0" rx="${stage === 2 ? 46 : 38}" ry="40" style="fill:#f6e3d6"/>
      <path d="M${-spread} 6Q0 -40 ${spread} 6" style="fill:none;stroke:${RIB};stroke-width:6;stroke-linecap:round"/>
      <path d="M-26 ${fold ? 18 : -24}l10 14M26 ${fold ? 18 : -24}l-10 14" style="stroke:${SCA};stroke-width:6;stroke-linecap:round"/>
      ${fold ? `<path d="M-44 10q16 14 0 30M44 10q-16 14 0 30" style="fill:none;stroke:${C.orange};stroke-width:3"/>` : ''}</g>`;
  };
  F['tls-embryo'] = {
    alt: 'たまごの なかで そだつ とちゅうまでは、カメも かたの ほねが ろっこつの そとに ある',
    svg: `${embryo(82, 96, 0, 1.1)}${T(82, 160, 'カメ（とちゅう）', 'tx-s')}${T(160, 100, '＝', 'tx-b')}<g transform="translate(240 100) scale(0.6)">${humanSec(0, 0)}</g>${T(240, 160, 'ほかの どうぶつ', 'tx-s')}
      ${cap('はじめは かたが そと')}`,
  };
  F['tls-fold'] = {
    alt: 'ろっこつが おうぎの ように ひろがって かたを おおい、おなかがわの かべが うちがわに おれこんで、かたの ほねが ろっこつの したに はいる',
    svg: `${embryo(56, 96, 0, 0.75)}${A('M96 96H110')}${embryo(160, 96, 1, 0.75)}${A('M214 96H228')}${embryo(270, 96, 2, 0.75)}
      ${T(56, 160, '1 はじめ', 'tx-s')}${T(160, 160, '2 ひろがる', 'tx-s')}${T(270, 160, '3 おれこむ', 'tx-s')}
      ${cap('ろっこつが ひろがって おおう')}`,
  };
  F['tls-plate'] = {
    alt: 'ろっこつの まわりの まく（こつまく）が ひろがり、その うちがわに いたの ような ほねが できて、せなかの こうらに なる。ひふの ほね（ひこつ）は はいらない',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${44 + i * 62}" y="70" width="44" height="60" rx="8" style="fill:#d9e6f0;stroke:${RIB};stroke-width:2;stroke-dasharray:4 3"/><rect x="${62 + i * 62}" y="70" width="8" height="60" rx="4" style="fill:${RIB}"/>`).join('')}
      ${T(160, 56, 'ろっこつの まわりに ほねの いた', 'tx-s')}${ng(286, 100, 10)}${T(286, 140, 'ひこつ', 'tx-s')}
      ${cap('ろっこつから できた いた')}`,
  };
  F['tls-plastron'] = {
    alt: 'おなかの こうらには、かたの あたりの ほね（さこつと かんさこつ）が くみこまれて いる',
    svg: `<path d="M110 30H210Q236 30 236 60V140Q236 172 200 172H120Q84 172 84 140V60Q84 30 110 30Z" style="fill:${PL};stroke:#b9a25a;stroke-width:2"/>
      <path d="M118 54Q160 30 202 54" style="fill:none;stroke:${C.orange};stroke-width:8;stroke-linecap:round"/><path d="M160 40V84" style="stroke:${C.orange};stroke-width:8;stroke-linecap:round"/>
      ${T(276, 56, 'さこつ など', 'tx-s')}${A('M250 56H208')}${T(40, 110, 'あたま', 'tx-s')}${A('M60 96L86 60')}
      ${cap('おなかの こうら（うらから）', 192)}`,
  };
  F['tls-breath'] = {
    alt: 'カメの ろっこつは うごかない。おなかの まえと うしろの きんにくで からだの なかの おしを かえて、はいに くうきを だしいれ する',
    svg: `<path d="M60 150Q60 50 160 46Q260 50 260 150Z" style="fill:${SH};opacity:0.35"/><ellipse cx="130" cy="108" rx="36" ry="22" style="fill:#f0b7b0"/><ellipse cx="190" cy="108" rx="36" ry="22" style="fill:#f0b7b0"/>
      <path d="M72 120q14 -10 0 -24M248 120q-14 -10 0 -24" style="fill:none;stroke:${C.red};stroke-width:5;stroke-linecap:round"/>${A('M60 108H34')}${A('M260 108H286')}
      ${T(160, 70, 'はい', 'tx-s')}${T(60, 170, 'きんにく', 'tx-s')}${T(260, 170, 'きんにく', 'tx-s')}
      ${cap('きんにくで いきを する')}`,
  };
  F['tls-snail'] = {
    alt: 'カメの こうらも、カタツムリの からも、あとから みつける ものでは なく、うまれた ときから からだの いちぶ',
    svg: `${turtle(90, 130, 0.85)}${snail(232, 126, 1)}${T(90, 160, 'ほねの いえ', 'tx-s')}${T(232, 160, 'からだから だす いえ', 'tx-s')}
      ${cap('どちらも からだの いちぶ')}`,
  };

  // ---------- くび（tln-） ----------
  const neckS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 30Q-74 -30 0 -32Q74 -30 70 30Z" style="fill:${SH};stroke:${SHD};stroke-width:2"/><rect x="-70" y="26" width="140" height="10" rx="4" style="fill:${PL}"/>
      <path d="M-10 14Q30 14 30 2Q30 -10 50 -10Q66 -10 68 4" style="fill:none;stroke:${SK};stroke-width:12;stroke-linecap:round"/><ellipse cx="74" cy="8" rx="12" ry="9" style="fill:${SK}"/><circle cx="79" cy="5" r="2" class="coal"/></g>`;
  F['turtle-neck'] = {
    alt: 'カメの くびは ちぢむのでは なく、おりたたんで こうらの なかに しまう',
    svg: `${turtle(90, 130, 0.8)}${A('M150 110H176')}${turtle(240, 130, 0.8, { head: 'in' })}
      ${cap('くびを おりたたんで しまう')}`,
  };
  F['tln-s'] = {
    alt: 'せんけいるいは、くびを たてに エスじに まげて、あたまを まっすぐ うしろへ ひく',
    svg: `<rect x="60" y="40" width="200" height="120" rx="14" style="fill:#f4f1e8"/>${neckS(150, 100, 1.15)}${T(160, 34, 'よこから みた ところ', 'tx-s')}
      ${cap('たてに エスじ（せんけいるい）')}`,
  };
  F['tln-japan'] = {
    alt: 'にほんの いけや かわの イシガメ、クサガメ、アカミミガメは、どれも くびを たてに まげる なかま',
    svg: `${turtleTop(60, 96, 0.62)}${turtleTop(160, 96, 0.62, { shell: '#6b7d55' })}${turtleTop(260, 96, 0.62, { shell: '#5f8a54' })}
      ${T(60, 160, 'イシガメ', 'tx-s')}${T(160, 160, 'クサガメ', 'tx-s')}${T(260, 160, 'アカミミガメ', 'tx-s')}
      ${cap('みんな たてに まげる')}`,
  };
  F['tln-side'] = {
    alt: 'きょくけいるいは、ながい くびを よこに まげて、こうらの すきまに かくす。あたまは そとから みえる',
    svg: `<g transform="translate(150 104) scale(1.05)"><ellipse cx="0" cy="0" rx="60" ry="46" style="fill:${SH};stroke:${SHD};stroke-width:2"/><path d="M48 -26Q78 -40 70 -60Q60 -74 34 -60" style="fill:none;stroke:${SK};stroke-width:11;stroke-linecap:round"/><ellipse cx="28" cy="-56" rx="11" ry="8" style="fill:${SK}"/><circle cx="23" cy="-58" r="2" class="coal"/></g>
      ${T(270, 60, 'あたまが', 'tx-s')}${T(270, 76, 'みえる', 'tx-s')}${T(160, 172, 'うえから みた ところ', 'tx-s')}
      ${cap('よこに まげる（きょくけいるい）')}`,
  };
  F['tln-matamata'] = {
    alt: 'きょくけいるいには ヨコクビガメの なかまと ヘビクビガメの なかまが いる。マタマタも きょくけいるい',
    svg: `<g transform="translate(110 110)"><path d="M-60 0Q-56 -40 0 -42Q56 -40 60 0Z" style="fill:#7c6b4e;stroke:#5a4c35;stroke-width:2"/>${[-30, 0, 30].map(a => `<path d="M${a - 10} -30l10 -10l10 10" style="fill:none;stroke:#5a4c35;stroke-width:2"/>`).join('')}<path d="M58 -6Q90 -10 110 -4" style="stroke:#8b7a5c;stroke-width:14;stroke-linecap:round"/><path d="M106 -14L140 -4L106 6Z" style="fill:#8b7a5c"/></g>
      ${T(130, 150, 'マタマタ', 'tx-s')}${T(260, 70, 'ヨコクビガメ', 'tx-s')}${T(260, 96, 'ヘビクビガメ', 'tx-s')}
      ${cap('よこに まげる なかま')}`,
  };
  F['tln-bones'] = {
    alt: 'カメの くびの ほね（けいつい）は 8こ。つなぎめを おおきく まげて おりたたむ',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 40 + i * 32, y = 110 - Math.sin(i / 7 * Math.PI * 2) * 30; return `<rect x="${x}" y="${y - 10}" width="26" height="20" rx="6" style="fill:${BONE};stroke:#b9ab8a;stroke-width:2"/>${T(x + 13, y + 5, i + 1, 'tx-s')}`; }).join('')}
      ${T(160, 40, 'くびの ほねは 8こ', 'tx')}
      ${cap('つなぎめで まげる')}`,
  };
  F['tln-sea'] = {
    alt: 'ウミガメや オオアタマガメは、あたまや あしを ぜんぶは しまえない',
    svg: `${water(60).replace('M0 60H320V200H0Z', 'M0 30H320V172H0Z')}<g transform="translate(160 104)"><ellipse cx="0" cy="0" rx="62" ry="30" style="fill:#6f8f73;stroke:#4f6b52;stroke-width:2"/><path d="M-30 -24l-50 -24l20 30M-30 24l-50 24l20 -30" style="fill:#9fb89c"/><path d="M58 -4l22 -2" style="stroke:#9fb89c;stroke-width:14;stroke-linecap:round"/><ellipse cx="88" cy="-6" rx="14" ry="11" style="fill:#9fb89c"/><circle cx="92" cy="-9" r="2" class="coal"/></g>
      ${cap('ウミガメは しまえない')}`,
  };
  F['tln-box'] = {
    alt: 'ハコガメの なかまは、おなかの こうらの まんなかが ちょうつがい。まえと うしろを もちあげて ふたを する',
    svg: `<g transform="translate(160 118)"><path d="M-80 -4Q-78 -70 0 -72Q78 -70 80 -4Z" style="fill:#8a6f3e;stroke:#5f4b28;stroke-width:2"/><path d="M-78 0H0L-60 -20Z" style="fill:${PL}"/><path d="M78 0H0L70 -22Z" style="fill:${PL}"/><circle cx="0" cy="0" r="5" style="fill:${C.orange}"/></g>
      ${A('M98 140L104 126')}${A('M222 140L214 124')}${T(160, 150, 'ちょうつがい', 'tx-s')}
      ${cap('ぱたんと ふた')}`,
  };
  F['tln-legs'] = {
    alt: 'リクガメは、ほねの いたで おおわれた はしらの ような まえあしで すきまを ふさぐ',
    svg: `<g transform="translate(160 130)"><path d="M-80 -8Q-78 -92 0 -96Q78 -92 80 -8Z" style="fill:#a58a52;stroke:#6f5b32;stroke-width:2"/><rect x="40" y="-34" width="22" height="36" rx="6" style="fill:#9a8f74"/><rect x="62" y="-34" width="22" height="36" rx="6" style="fill:#9a8f74"/>${[0, 1, 2].map(i => `<path d="M${44 + i * 14} -28l6 6M${66 + i * 6} -18l6 6" style="stroke:#6f6550;stroke-width:1.5"/>`).join('')}</g>
      ${T(270, 70, 'まえあしで', 'tx-s')}${T(270, 86, 'ふた', 'tx-s')}${A('M264 94L240 112')}
      ${cap('リクガメは あしで ふさぐ')}`,
  };
  F['tln-pillbug'] = {
    alt: 'ダンゴムシも まるく なって、やわらかい おなかを うちに、かたい からを そとに むける',
    svg: `${turtle(80, 130, 0.7, { head: 'in' })}${pillbug(200, 116, 1)}${A('M236 116H256')}${pillbug(282, 116, 1, true)}
      ${T(80, 160, 'カメ', 'tx-s')}${T(240, 160, 'ダンゴムシ', 'tx-s')}
      ${cap('やわらかい ところを うちに')}`,
  };
  const progano = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-63 -7Q-61 -60 0 -62Q61 -60 63 -7Z" style="fill:#9a8a6a;stroke:#6e6248;stroke-width:2"/>${[-40, -20, 0, 20, 40].map(a => `<path d="M${a - 6} ${-58 + Math.abs(a) / 3}l6 -10l6 10" style="fill:#6e6248"/>`).join('')}<path d="M54 -16Q66 -20 74 -24" style="stroke:#a99c7c;stroke-width:12;stroke-linecap:round"/><ellipse cx="80" cy="-26" rx="12" ry="10" style="fill:#a99c7c"/><circle cx="84" cy="-29" r="2" class="coal"/><rect x="-46" y="-8" width="14" height="16" rx="5" style="fill:#a99c7c"/><rect x="30" y="-8" width="14" height="16" rx="5" style="fill:#a99c7c"/><path d="M-60 -8l-18 6l18 2z" style="fill:#a99c7c"/></g>`;
  F['tln-old'] = {
    alt: 'さんじょうきの プロガノケリスは、こうらが あったが あたまと あしを しまえなかった',
    svg: `${progano(150, 140, 1.25)}${ng(50, 50, 12)}${T(50, 84, 'しまえない', 'tx-s')}
      ${cap('むかしの カメは しまえない')}`,
  };
  F['tln-strike'] = {
    alt: 'くびを まげる しくみは、あたまを すばやく のばして えさを とる ために できたと いう せつ',
    svg: `${neckS(80, 110, 0.8)}${A('M152 110H180')}${turtle(220, 140, 0.7)}<path d="M290 112l12 -6l-2 8z" style="fill:${C.orange}"/>
      ${T(80, 160, 'たたんで', 'tx-s')}${T(240, 160, 'さっと のばす', 'tx-s')}
      ${cap('えさを とる ため？')}`,
  };
  F['tln-look'] = {
    alt: 'カメが くびを ひっこめる とき、あたまが まっすぐ うしろへ はいるか、よこへ まがるかを みる',
    svg: `${turtleTop(90, 100, 0.7)}${A('M90 30V44')}${T(90, 172, 'まっすぐ？', 'tx-s')}${turtleTop(230, 104, 0.7, { head: 'in' })}<path d="M212 62Q194 70 206 84" style="fill:none;stroke:${SK};stroke-width:9;stroke-linecap:round"/>${T(230, 172, 'よこ？', 'tx-s')}
      ${cap('あたまの はいりかたを みよう')}`,
  };

  // ---------- たまごの おんど（tlx-） ----------
  F['turtle-temperature'] = {
    alt: 'カメの たまごは、あたためる おんどで オスか メスかが きまる。ひくいと オス、たかいと メス',
    svg: `<rect x="0" y="70" width="320" height="100" style="fill:${SAND}"/>${egg(110, 110, 22)}${egg(210, 110, 22)}
      ${therm(60, 134, 70, 26, C.blue)}${therm(260, 134, 70, 60, C.red)}${T(110, 160, 'ひんやり→オス', 'tx-s')}${T(210, 160, 'あつい→メス', 'tx-s')}
      ${cap('おんどで きまる')}`,
  };
  F['tlx-human'] = {
    alt: 'ひとは せいせんしょくたいの くみあわせ（XYか XXか）で きまる。カメは たまごの おんどが その やくを する',
    svg: `<rect x="20" y="40" width="130" height="110" rx="12" style="fill:#f4ede4"/>${T(85, 68, 'ひと', 'tx')}${T(85, 104, 'XY・XX', 'tx-b')}${T(85, 132, 'せんしょくたい', 'tx-s')}
      <rect x="170" y="40" width="130" height="110" rx="12" style="fill:#e8f0de"/>${T(235, 68, 'カメ', 'tx')}${therm(235, 128, 50, 30, C.orange)}
      ${cap('なにで きまる？')}`,
  };
  F['tlx-who'] = {
    alt: 'おんどで きまるのは ワニの すべて、カメの ほとんど、いちぶの トカゲ、ムカシトカゲ。ヘビでは みつかって いない',
    svg: `${[['ワニ', 'すべて', C.green], ['カメ', 'ほとんど', C.green], ['トカゲ', 'いちぶ', C.yellow], ['ヘビ', 'まだ ない', C.grayL]].map(([n, v, c], i) => `<rect x="${20 + i * 72}" y="60" width="64" height="80" rx="10" style="fill:${c};opacity:${c === C.grayL ? 1 : 0.55}"/>${T(52 + i * 72, 92, n, 'tx')}${T(52 + i * 72, 120, v, 'tx-s')}`).join('')}
      ${cap('おんどで きまる なかま')}`,
  };
  F['tlx-temps'] = {
    alt: 'アカミミガメの たまごは 26どで すべて オス、31〜32どで すべて メス',
    svg: `${therm(80, 150, 100, 40, C.blue)}${T(80, 40, '26ど', 'tx')}${T(130, 100, 'みんな オス', 'tx', 'start')}
      ${therm(220, 150, 100, 84, C.red)}${T(220, 40, '31〜32ど', 'tx')}${T(250, 120, 'みんな', 'tx-s', 'start')}${T(250, 136, 'メス', 'tx', 'start')}
      ${cap('ひくいと オス、たかいと メス')}`,
  };
  F['tlx-pivot'] = {
    alt: 'にほんで うむ アカウミガメでは、オスと メスが はんぶんずつに なる おんど（りんかい おんど）は 29.7ど',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/><rect x="30" y="98" width="130" height="24" rx="6" style="fill:${C.blue};opacity:0.5"/><rect x="160" y="98" width="130" height="24" rx="6" style="fill:${C.red};opacity:0.5"/>
      <path d="M160 70V140" style="stroke:#3a3532;stroke-width:3"/>${T(160, 62, '29.7ど', 'tx-b')}${T(90, 150, 'オスが おおい', 'tx-s')}${T(230, 150, 'メスが おおい', 'tx-s')}
      ${cap('はんぶんずつの おんど')}`,
  };
  F['tlx-window'] = {
    alt: 'おんどが きくのは、たまごの なかの きかんの まんなか あたり。その あとで おんどを かえても かわらない',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:10;stroke-linecap:round"/><path d="M117 100H203" style="stroke:${C.orange};stroke-width:14;stroke-linecap:round"/>
      ${egg(30, 70, 12)}${T(30, 136, 'うむ', 'tx-s')}${T(290, 136, 'かえる', 'tx-s')}${T(160, 72, 'ここが だいじ', 'tx-s')}${T(160, 136, '3ぶんの1〜3ぶんの2', 'tx-s')}
      ${cap('まんなかの じき')}`,
  };
  F['tlx-blood'] = {
    alt: 'こガメは みためで オスか メスか わからない。ちを すこし とって、2つの ホルモンの わりあいで みわける',
    svg: `${turtle(90, 130, 0.7)}${T(90, 60, 'オス？ メス？', 'tx')}<rect x="200" y="60" width="22" height="70" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="203" y="96" width="16" height="32" rx="6" style="fill:#c9634e"/>
      ${bar(240, 76, 40, 14, C.red, '', '')}${bar(240, 100, 24, 14, C.blue, '', '')}${A('M160 104H190')}
      ${cap('ちの ホルモンで みわける')}`,
  };
  F['tlx-warm'] = {
    alt: 'こガメの オスと メスの わりあいを しらべると、おんだんかの えいきょうを しる てがかりに なる',
    svg: `${sun(60, 60)}<rect x="0" y="120" width="320" height="80" style="fill:${SAND}"/>${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${130 + i * 36} 150) scale(0.3)">${turtleTop(0, 0, 1)}</g>`).join('')}
      ${T(210, 100, 'オスと メスの わりあいは？', 'tx-s')}
      ${cap('あたたかく なると？')}`,
  };
  F['tlx-gene'] = {
    alt: '2018ねん、ひくい おんどの ときに はたらいて、オスに なる スイッチを いれる いでんしが みつかった',
    svg: `${therm(70, 150, 100, 36, C.blue)}${A('M90 100H130')}<rect x="140" y="76" width="70" height="48" rx="10" style="fill:${C.yellow}"/>${T(175, 106, 'いでんし', 'tx-s')}${A('M214 100H240')}
      <rect x="248" y="80" width="40" height="40" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="262" y="86" width="12" height="20" rx="3" style="fill:${C.green}"/>${T(268, 140, 'オン', 'tx-s')}
      ${cap('ひんやりで スイッチ オン')}`,
  };
  F['tlx-softshell'] = {
    alt: 'カメの なかでも スッポンは、おんどでは なく いでんしで きまる',
    svg: `<g transform="translate(150 110)"><path d="M52 -6Q70 -12 84 -16" style="fill:none;stroke:#a9a37f;stroke-width:9;stroke-linecap:round"/><ellipse cx="90" cy="-17" rx="9" ry="7" style="fill:#a9a37f"/><ellipse cx="0" cy="-14" rx="62" ry="22" style="fill:#9c9670;stroke:#7e7856;stroke-width:2"/></g>
      ${T(160, 150, 'スッポンは おんどでは きまらない', 'tx-s')}
      ${cap('れいがいも ある')}`,
  };
  F['tlx-look'] = {
    alt: 'ひなたと ひかげの すなに おんどけいを さして、どれくらい ちがうか くらべる',
    svg: `${sun(40, 36)}<rect x="0" y="110" width="160" height="62" style="fill:${SAND}"/><rect x="160" y="110" width="160" height="62" style="fill:#cdbf93"/><path d="M160 10H320V110H160Z" style="fill:#9aa5a9;opacity:0.25"/>
      ${therm(90, 130, 80, 56, C.red)}${therm(240, 130, 80, 30, C.blue)}${T(90, 162, 'ひなた', 'tx-s')}${T(240, 162, 'ひかげ', 'tx-s')}
      ${cap('おんどけいで くらべよう')}`,
  };

  // ---------- ミドリガメ（tlm-） ----------
  const SL = '#5f8a54';
  const slider = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">${turtle(0, 0, 1, { shell: o.shell || SL, head: o.head })}${o.head === 'in' ? '' : `<ellipse cx="74" cy="-28" rx="6" ry="3.5" style="fill:${o.ear || C.red}"/>`}</g>`;
  F['turtle-midorigame'] = {
    alt: 'ミドリガメは、アカミミガメの こども。おおきく なると こうらだけで 20〜30センチ',
    svg: `${slider(55, 130, 0.35, { shell: '#79b05f' })}${A('M95 120H118')}${slider(200, 140, 1.0)}
      ${cap('ミドリガメ → アカミミガメ')}`,
  };
  F['tlm-baby'] = {
    alt: 'ミドリガメと よばれる カメは、アカミミガメの こガメ',
    svg: `<rect x="50" y="70" width="70" height="60" rx="16" style="fill:${C.skin}"/>${slider(86, 108, 0.3, { shell: '#79b05f' })}${T(86, 156, 'ミドリガメ', 'tx-s')}
      ${A('M140 100H170')}${slider(230, 124, 0.7)}${T(240, 156, 'アカミミガメ', 'tx-s')}
      ${cap('おなじ カメ')}`,
  };
  F['tlm-ear'] = {
    alt: 'おおくは かおの よこ（みみの あたり）が あかい。あかく ない あしゅや、くろっぽく なる オスも いる',
    svg: `<g transform="translate(110 100) scale(2.2)"><ellipse cx="0" cy="0" rx="28" ry="18" style="fill:${SK}"/><path d="M-22 -4Q-8 -12 2 -6Q-8 -2 -22 0Z" style="fill:${C.red}"/><circle cx="12" cy="-6" r="3" class="coal"/><path d="M-24 6Q0 2 18 8M-22 12Q0 8 16 14" style="fill:none;stroke:#e5c64a;stroke-width:1.5"/></g>
      ${T(110, 160, 'みみの あたりが あかい', 'tx-s')}<g transform="translate(260 94) scale(1.2)"><ellipse cx="0" cy="0" rx="28" ry="18" style="fill:#6e6a5c"/><circle cx="12" cy="-6" r="3" class="coal"/></g>${T(260, 140, 'くろく なる', 'tx-s')}${T(260, 156, 'オスも', 'tx-s')}
      ${cap('「アカミミ」の わけ')}`,
  };
  F['tlm-map'] = {
    alt: 'もとは アメリカがっしゅうこくの なんとうぶから メキシコに かけて すむ カメ',
    svg: `<path d="M40 50L250 40L280 70L240 110L200 112L170 150L130 140L110 110L60 100Z" style="fill:#e8e2d0;stroke:#b9ab8a;stroke-width:2"/><path d="M170 96L240 96L230 112L200 112L176 140L150 128Z" style="fill:${C.red};opacity:0.55"/>
      ${T(130, 76, 'アメリカ', 'tx-s')}${T(110, 164, 'メキシコ', 'tx-s')}${slider(290, 150, 0.3)}
      ${cap('もとは アメリカの カメ')}`,
  };
  F['tlm-import'] = {
    alt: '1950ねんだい こうはんから ミドリガメとして ゆにゅう。1990ねんだい なかばは 1ねんに 100まんびき、きんねんは 5まんびき いか',
    svg: `${bar(110, 60, 140, 30, C.orange, '1990ねんだい', '100まん')}${bar(110, 110, 7, 30, C.green, 'きんねん', '5まん いか')}${T(160, 40, '1ねんに ゆにゅうされた かず', 'tx-s')}
      ${cap('1950ねんだいから ゆにゅう')}`,
  };
  F['tlm-size'] = {
    alt: 'こガメは てのひらに のる。おおきく なると こうらだけで 20〜30センチ。イシガメより おおきい',
    svg: `<path d="M30 146H290" style="stroke:${C.gray};stroke-width:2"/>${slider(70, 136, 0.25, { shell: '#79b05f' })}${T(70, 166, 'こガメ', 'tx-s')}
      ${slider(180, 136, 0.9)}${T(180, 166, '20〜30センチ', 'tx-s')}<path d="M118 60H240" style="stroke:${C.red};stroke-width:2"/>${T(180, 52, 'こうらだけで', 'tx-s')}
      ${cap('こどもの ときだけ ちいさい')}`,
  };
  F['tlm-homes'] = {
    alt: 'じゅみょうは 20〜30ねん、40ねんも。2019ねんには やく 110まんの いえで やく 160まんびき かわれて いた',
    svg: `${bar(110, 54, 100, 24, C.green, 'じゅみょう', '20〜30ねん')}${[0, 1, 2, 3, 4].map(i => `<path d="M${70 + i * 46} 150V126L${88 + i * 46} 112L${106 + i * 46} 126V150Z" style="fill:#e8dcc4;stroke:#b9ab8a;stroke-width:2"/>`).join('')}
      ${T(160, 172, 'やく 160まんびきが いえに', 'tx-s')}
      ${cap('ながく いきる')}`,
  };
  F['tlm-compete'] = {
    alt: 'にがされた アカミミガメが ぜんこくの いけで ふえ、もとから いる カメと えさや ひなたぼっこの ばしょを うばいあう',
    svg: `${water(140)}${rock(160, 142, 200, 34)}${slider(110, 112, 0.6)}${slider(200, 112, 0.6)}${turtle(260, 160, 0.4, { shell: '#8a7a52' })}
      ${T(290, 130, 'イシガメ', 'tx-s')}
      ${cap('ばしょの とりあい')}`,
  };
  F['tlm-law'] = {
    alt: '2005ねん みおくり、2015ねん きんきゅう たいさく、2022ねん ほうりつが かわり、2023ねん6がつ1にち じょうけんつき とくてい がいらい せいぶつ',
    svg: `<path d="M30 100H290" style="stroke:${C.gray};stroke-width:3"/>${[[50, '2005', 'みおくり'], [120, '2015', 'たいさく'], [190, '2022', 'ほうりつ'], [265, '2023', 'きまり']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="8" style="fill:${[C.gray, C.yellow, C.orange, C.red][i]}"/>${T(x, 80, y, 'tx')}${T(x, 128, l, 'tx-s')}`).join('')}
      ${cap('2023ねん 6がつ 1にちから')}`,
  };
  F['tlm-rule'] = {
    alt: 'いえで かいつづけるのは とどけでなしで よい。のがしたり、うったりするのは きんし',
    svg: `<rect x="20" y="40" width="130" height="110" rx="12" style="fill:#e8f0de"/>${ok(85, 70)}${T(85, 110, 'さいごまで', 'tx-s')}${T(85, 126, 'かう', 'tx-s')}
      <rect x="170" y="40" width="130" height="110" rx="12" style="fill:#f6e0dc"/>${ng(235, 70)}${T(235, 110, 'そとに にがす', 'tx-s')}${T(235, 126, 'うる', 'tx-s')}
      ${cap('かうのは よい、にがすのは だめ')}`,
  };
  F['tlm-question'] = {
    alt: 'いけの いきものに「もとから いたのか、だれかが つれて きたのか」と とう',
    svg: `${water(130)}${slider(110, 126, 0.55)}${say(170, 40, 130, 44, 'もとから いた？', 200, 100)}
      ${cap('どこから きたのかな')}`,
  };
  F['tlm-look'] = {
    alt: 'こうえんの いけの カメを とおくから みて、かおの よこに あかい もようが あるか みる。さわったら てを あらう',
    svg: `${water(140)}${rock(100, 142, 140, 30)}${slider(100, 112, 0.65)}${kid(250, 70, 0.9)}${A('M220 90L176 96')}
      ${cap('かおの よこは あかい？')}`,
  };

  // ---------- れきし（tlh-） ----------
  const odonto = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0Q-60 -30 0 -30Q50 -30 70 -14" style="fill:#c6b38a;stroke:#8a7a52;stroke-width:2"/>${[-40, -24, -8, 8, 24, 40].map(a => `<path d="M${a} -28q4 -6 8 0" style="fill:none;stroke:${RIB};stroke-width:3"/>`).join('')}<rect x="-56" y="-4" width="112" height="10" rx="4" style="fill:${PL};stroke:#b9a25a;stroke-width:1.5"/><path d="M68 -16Q86 -20 96 -16L100 -8L70 -6Z" style="fill:#b8a57c"/>${[76, 82, 88, 94].map(a => `<path d="M${a} -9l2 4l2 -4" style="fill:#ffffff"/>`).join('')}<path d="M-70 0L-110 8" style="stroke:#b8a57c;stroke-width:6;stroke-linecap:round"/><rect x="-44" y="4" width="12" height="16" rx="4" style="fill:#b8a57c"/><rect x="30" y="4" width="12" height="16" rx="4" style="fill:#b8a57c"/></g>`;
  F['turtle-history'] = {
    alt: 'カメの こうらが どうやって できたかは、かせきと たまごの なかの あかちゃんの けんきゅうで わかって きた',
    svg: `${odonto(100, 110, 0.75)}${embryo(250, 96, 1, 0.75)}${T(100, 160, 'かせき', 'tx-s')}${T(250, 160, 'たまごの なか', 'tx-s')}
      ${cap('ふたつの てがかり')}`,
  };
  F['tlh-progano'] = {
    alt: 'ながい あいだ いちばん ふるい カメと された プロガノケリス（やく 2おく1400まんねん まえ）は、もう こうらが できあがって いた',
    svg: `${progano(160, 140, 1.25)}${T(160, 40, 'やく 2おく1400まんねん まえ', 'tx-s')}
      ${cap('もう こうらが できあがって いた')}`,
  };
  F['tlh-two'] = {
    alt: 'せなかの こうらの できかたには、ひふの ほねの いた（ひこつ）が くっついた せつと、ろっこつが ひろがった せつが あった',
    svg: `<rect x="20" y="44" width="130" height="110" rx="12" style="fill:#f4ede4"/>${[0, 1, 2, 3].map(i => `<rect x="${36 + i * 26}" y="70" width="22" height="22" rx="4" style="fill:#c7b37a"/>`).join('')}<path d="M36 112H134" style="stroke:${RIB};stroke-width:6"/>${T(85, 140, 'ひこつが くっつく？', 'tx-s')}
      <rect x="170" y="44" width="130" height="110" rx="12" style="fill:#e3edf4"/>${[0, 1, 2, 3].map(i => `<rect x="${186 + i * 26}" y="70" width="22" height="44" rx="6" style="fill:${RIB};opacity:0.7"/>`).join('')}${T(235, 140, 'ろっこつが ひろがる？', 'tx-s')}
      ${cap('ふたつの せつ')}`,
  };
  F['tlh-mystery'] = {
    alt: 'カメでは かたの ほねが ろっこつの うちがわ。この ならびかたは 100ねん いじょう なぞだった',
    svg: `<g transform="translate(160 96) scale(0.8)">${shellSec(0, 0)}</g>${T(160, 40, '？', 'tx-b')}${T(60, 160, 'かたの ほね', 'tx-s')}${A('M82 150L108 116')}
      ${cap('100ねん いじょうの なぞ')}`,
  };
  F['tlh-odonto'] = {
    alt: '2008ねん、ちゅうごくで みつかった オドントケリス（やく 2おく2000まんねん まえ）。おなかの こうらだけ あって、せなかの こうらは なく、はが あった',
    svg: `${odonto(150, 110, 1.15)}${T(150, 160, 'おなかだけ こうら', 'tx-s')}${T(270, 70, 'はが ある', 'tx-s')}${A('M262 78L262 92')}${tag(70, 46, '2008ねん')}
      ${cap('オドントケリス')}`,
  };
  F['tlh-belly-first'] = {
    alt: 'おなかの こうらが さきに でき、せなかの こうらは あとから ひろがった ろっこつで できた という かんがえ',
    svg: `<rect x="20" y="110" width="70" height="12" rx="5" style="fill:${PL}"/>${T(55, 150, '1 おなか', 'tx-s')}${A('M96 116H114')}
      <rect x="122" y="110" width="70" height="12" rx="5" style="fill:${PL}"/>${[0, 1, 2, 3].map(i => `<path d="M${130 + i * 17} 104q4 -16 10 -24" style="fill:none;stroke:${RIB};stroke-width:5;stroke-linecap:round"/>`).join('')}${T(157, 150, '2 ろっこつ', 'tx-s')}${A('M198 116H216')}
      <path d="M226 114Q228 66 262 64Q296 66 298 114Z" style="fill:${SH}"/><rect x="224" y="110" width="76" height="12" rx="4" style="fill:${PL}"/>${T(262, 150, '3 せなか', 'tx-s')}
      ${cap('おなかが さき？')}`,
  };
  F['tlh-2009'] = {
    alt: '2009ねん、りかがく けんきゅうじょが スッポンの はいを しらべ、かたの ほねが ろっこつの したに はいる しくみを しめした',
    svg: `${embryo(80, 104, 0, 0.9)}${A('M124 104H146')}${embryo(210, 104, 2, 0.9)}${tag(260, 40, '2009ねん')}${T(210, 160, 'からだの かべが おれこむ', 'tx-s')}
      ${cap('スッポンの はいで しらべた')}`,
  };
  F['tlh-2013'] = {
    alt: '2013ねん、せなかの こうらは ろっこつの まわりに できた ほねの いたで、ひふの ほねは はいらないと はっぴょう',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${44 + i * 62}" y="70" width="44" height="60" rx="8" style="fill:#d9e6f0;stroke:${RIB};stroke-width:2"/><rect x="${62 + i * 62}" y="70" width="8" height="60" rx="4" style="fill:${RIB}"/>`).join('')}${tag(70, 46, '2013ねん')}
      ${T(160, 156, 'ろっこつと せぼねから', 'tx-s')}
      ${cap('せなかの こうらは ほねの いた')}`,
  };
  F['tlh-2015'] = {
    alt: '2015ねん、みなみドイツの やく 2おく4000まんねん まえの パッポケリス。エウノトサウルスと オドントケリスの あいだ',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/>${[[60, '2おく6000まん', 'エウノトサウルス'], [160, '2おく4000まん', 'パッポケリス'], [260, '2おく2000まん', 'オドントケリス']].map(([x, y, n], i) => `<circle cx="${x}" cy="110" r="${i === 1 ? 10 : 7}" style="fill:${[C.brown, C.orange, C.green][i]}"/>${T(x, 90, n, 'tx-s')}${T(x, 138, y, 'tx-s')}${T(x, 154, 'ねん まえ', 'tx-s')}`).join('')}${tag(160, 50, '2015ねん')}
      ${cap('あいだを つなぐ かせき')}`,
  };
  F['tlh-dig'] = {
    alt: '2016ねん、エウノトサウルスの ふとい ろっこつと おおきな つめから、さいしょは つちを ほる ための どだいだったと いう せつ',
    svg: `<rect x="0" y="120" width="320" height="80" style="fill:#c9a777"/><g transform="translate(130 112)"><ellipse cx="0" cy="0" rx="56" ry="20" style="fill:#b9a07a"/>${[-36, -18, 0, 18, 36].map(a => `<path d="M${a - 6} -16h12" style="stroke:${RIB};stroke-width:6;stroke-linecap:round"/>`).join('')}<path d="M54 -4l20 -6l6 8l-20 6z" style="fill:#b9a07a"/><path d="M30 16l14 22M40 38l6 4M40 38l2 7M40 38l-2 7" style="stroke:#8a7452;stroke-width:5;stroke-linecap:round"/></g>
      ${tag(260, 46, '2016ねん')}${T(250, 160, 'ほる ため？', 'tx-s')}
      ${cap('さいしょは あなほり？')}`,
  };
  F['tlh-table'] = {
    alt: 'こうらの なぞに ちかづいた ひとたち。むかしは ふたつの せつ、2008ねん オドントケリス、2009ねん かたの なぞ、2013ねん ろっこつ、2015ねん パッポケリス、2016ねん あなほり',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[['むかし', 'せつ'], ['2008', 'おなか'], ['2009', 'かた'], ['2013', 'ろっこつ'], ['2015', 'パッポ'], ['2016', 'あな']].map(([y, l], i) => { const x = 40 + i * 50; return `<circle cx="${x}" cy="100" r="7" style="fill:${[C.gray, C.green, C.blue, C.blue, C.orange, C.brown][i]}"/>${T(x, i % 2 ? 132 : 64, y, 'tx-s')}${T(x, i % 2 ? 148 : 80, l, 'tx-s')}`; }).join('')}
      ${cap('すこしずつ わかって きた')}`,
  };
  F['tlh-two-keys'] = {
    alt: 'かせきは おおむかしの かたちを、はいは からだが できる じゅんばんを おしえて くれる',
    svg: `<rect x="20" y="50" width="130" height="100" rx="12" style="fill:#eee6d6"/>${odonto(92, 108, 0.55)}${T(85, 140, 'むかしの かたち', 'tx-s')}
      <rect x="170" y="50" width="130" height="100" rx="12" style="fill:#f6e3d6"/>${embryo(235, 96, 1, 0.7)}${T(235, 140, 'できる じゅんばん', 'tx-s')}
      ${cap('ならべて くらべる')}`,
  };
  F['tlh-look'] = {
    alt: 'はくぶつかんの カメの ほねで、こうらの うちがわに せぼねと ろっこつが はりついて いるか みる',
    svg: `<path d="M50 150Q54 40 160 36Q266 40 270 150Z" style="fill:${BONE};stroke:#b9ab8a;stroke-width:2"/>${[-3, -2, -1, 1, 2, 3].map(i => `<path d="M160 52Q${160 + i * 30} 60 ${160 + i * 34} 140" style="fill:none;stroke:${RIB};stroke-width:5"/>`).join('')}<path d="M160 40V150" style="stroke:#b9ab8a;stroke-width:8"/>
      ${cap('こうらの うらを のぞこう')}`,
  };

  // ---------- ことば（tlw-） ----------
  const scroll = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#f3e9cf;stroke:#b9a06a;stroke-width:2"/><rect x="${x - 6}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#8a6a3e"/><rect x="${x + w - 2}" y="${y - 4}" width="8" height="${h + 8}" rx="3" style="fill:#8a6a3e"/>`;
  const big = (x, y, s, size = 80, col = '#3a3532') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;
  F['turtle-words'] = {
    alt: '「かめ」は ふるい ことば。かんじの「亀」は カメの かたちから できた',
    svg: `${big(110, 128, '亀', 96)}${turtleTop(240, 100, 0.7)}
      ${cap('カメの かたちの じ')}`,
  };
  F['tlw-kojiki'] = {
    alt: '712ねんの「こじき」に「かめの せ（こうら）に のって」と でて くる',
    svg: `${scroll(50, 50, 220, 90)}${T(160, 84, 'こじき（712ねん）', 'tx')}${T(160, 116, 'かめの せに のりて…', 'tx-s')}
      ${cap('ずっと むかしから ある ことば')}`,
  };
  F['tlw-unknown'] = {
    alt: '「かめ」と いう おとが なにから きたのかは、しらべた じてんには かいて いなかった',
    svg: `${T(120, 110, 'かめ', 'tx-b')}${T(170, 110, '←', 'tx-b')}${T(220, 110, '？', 'tx-b')}
      ${cap('わからない ことは わからない')}`,
  };
  F['tlw-kanji'] = {
    alt: '「亀」は カメの ぜんしんの かたちを かいた しょうけいもじ。むかしの かたちは「龜」',
    svg: `${turtleTop(52, 100, 0.55)}${A('M90 100H106')}${big(152, 124, '龜', 64)}${A('M192 100H208')}${big(254, 124, '亀', 64)}
      ${T(152, 164, '16かく', 'tx-s')}${T(254, 164, '11かく', 'tx-s')}
      ${cap('えから じへ')}`,
  };
  F['tlw-boku'] = {
    alt: 'こうらを やいて、できた ひびの かたちで うらなった。これを「きぼく」と いう',
    svg: `<path d="M90 24H230Q250 24 250 50V110Q250 136 220 136H100Q70 136 70 110V50Q70 24 90 24Z" style="fill:${PL};stroke:#b9a25a;stroke-width:2"/>
      <path d="M120 50V112M120 72l20 -10M120 90l-18 10M200 50V112M200 68l18 8M200 94l-20 -6" style="fill:none;stroke:#5b4636;stroke-width:2.5"/>${[0, 1, 2].map(i => `<path d="M${150 + i * 10} 172q-6 -10 0 -16q6 -8 0 -14" style="fill:none;stroke:${C.orange};stroke-width:3"/>`).join('')}
      ${T(280, 60, 'ひび', 'tx-s')}${A('M268 64L222 72')}
      ${cap('ひびで うらなう', 192)}`,
  };
  F['tlw-manyo'] = {
    alt: 'まんようしゅうには「うらべよ、かめを やかないで」と いう うたが ある',
    svg: `${scroll(50, 50, 220, 90)}${T(160, 84, 'まんようしゅう', 'tx')}${T(160, 116, 'かめも な やきそ', 'tx-s')}
      ${cap('にほんでも うらなった')}`,
  };
  F['tlw-crack'] = {
    alt: 'かべや じめんの ひびを「きれつ」と いう。「亀」の じには ひびわれの いみも ある',
    svg: `<rect x="40" y="40" width="240" height="120" rx="6" style="fill:#e8e2d6"/><path d="M100 40L120 80L106 104L130 130L122 160M120 80L150 90M130 130L160 124" style="fill:none;stroke:#5b4636;stroke-width:3"/>${big(230, 120, '亀裂', 44)}
      ${cap('かべの ひび')}`,
  };
  F['tlw-tsuru'] = {
    alt: '「つるは せんねん、かめは まんねん」。せなかに もの ついた「みのがめ」は とくに めでたい',
    svg: `<g transform="translate(90 92)"><ellipse cx="0" cy="10" rx="30" ry="18" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M22 0Q40 -40 30 -60" style="fill:none;stroke:#ffffff;stroke-width:6"/><path d="M22 0Q40 -40 30 -60" style="fill:none;stroke:${C.gray};stroke-width:1.5"/><circle cx="30" cy="-62" r="6" style="fill:${C.red}"/><path d="M-10 28v30M6 28v30" style="stroke:#3a3532;stroke-width:2"/></g>
      ${turtle(230, 132, 0.75)}${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${192 + i * 12} 92q-4 20 2 40" style="fill:none;stroke:#7fb07a;stroke-width:3"/>`).join('')}
      ${T(90, 168, 'せんねん', 'tx-s')}${T(230, 168, 'まんねん', 'tx-s')}
      ${cap('ながいきの しるし')}`,
  };
  F['tlw-life'] = {
    alt: 'ほんとうの じゅみょうは、ふつう 30〜50ねん くらい',
    svg: `${bar(110, 60, 60, 30, C.green, 'ほんとう', '30〜50ねん')}${bar(110, 110, 140, 30, C.grayL, 'ことわざ', 'まんねん')}
      ${cap('まんねんは ことわざ')}`,
  };
  F['tlw-come'] = {
    alt: 'めいじの はじめ、せいようじんが いぬを「カム・ヒア」と よぶのが「カメヤ」に きこえ、せいようの いぬを「カメ」と よんだ',
    svg: `${adult(60, 60, 0.9)}${say(100, 30, 120, 40, 'カム・ヒア！', 70, 64)}<g transform="translate(220 140)"><ellipse cx="0" cy="0" rx="34" ry="18" style="fill:#c9a37a"/><circle cx="36" cy="-16" r="14" style="fill:#c9a37a"/><path d="M28 -28l-6 -12l12 6z" style="fill:#9b774f"/><circle cx="40" cy="-18" r="2" class="coal"/><path d="M-30 18v16M-10 18v16M14 18v16M28 18v16" style="stroke:#c9a37a;stroke-width:6"/><path d="M-34 -4l-16 -12" style="stroke:#c9a37a;stroke-width:5;stroke-linecap:round"/></g>
      ${T(260, 70, '「カメヤ」？', 'tx')}
      ${cap('いぬが「カメ」？')}`,
  };
  F['tlw-game'] = {
    alt: '1775ねんの ほうげんの じてんに、かが・のと・えっちゅう・えちごでは スッポンを「がめ」と いうと かいて ある',
    svg: `<g transform="translate(110 120)"><path d="M52 -6Q70 -12 84 -16" style="fill:none;stroke:#a9a37f;stroke-width:9;stroke-linecap:round"/><ellipse cx="90" cy="-17" rx="9" ry="7" style="fill:#a9a37f"/><ellipse cx="0" cy="-14" rx="62" ry="22" style="fill:#9c9670;stroke:#7e7856;stroke-width:2"/></g>
      ${say(170, 30, 110, 40, 'がめ', 200, 90)}${T(110, 160, 'スッポン', 'tx-s')}
      ${cap('ほくりくの よびかた')}`,
  };
  F['tlw-en'] = {
    alt: 'えいごでは うみや かわの カメを turtle（タートル）、りくの カメを tortoise（トータス）',
    svg: `${water(110).replace('M0 110H320V200H0Z', 'M0 110H160V200H0Z')}<rect x="160" y="110" width="160" height="90" style="fill:#e3d9b8"/>
      ${turtle(80, 104, 0.6)}${turtle(240, 104, 0.6, { shell: '#a58a52' })}${T(80, 150, 'turtle', 'tx')}${T(80, 168, 'タートル', 'tx-s')}${T(240, 150, 'tortoise', 'tx')}${T(240, 168, 'トータス', 'tx-s')}
      ${cap('うみ・かわと りく', 192)}`,
  };
  F['tlw-turn'] = {
    alt: 'ふねが ひっくりかえる ことを えいごで「turn turtle（カメに なる）」と いう',
    svg: `${water(120)}<g transform="translate(160 120) rotate(180)"><path d="M-70 -10H70L50 20H-50Z" style="fill:#c9634e"/><path d="M0 -10V-50" style="stroke:#5b4636;stroke-width:4"/></g>
      ${T(160, 60, 'turn turtle', 'tx-b')}
      ${cap('ひっくりかえる')}`,
  };
  F['tlw-look'] = {
    alt: 'まちで「亀」の じを さがして、どこが あたまで どこが こうらか みくらべる',
    svg: `<rect x="70" y="40" width="180" height="110" rx="8" style="fill:#5b4636"/><rect x="80" y="50" width="160" height="90" rx="4" style="fill:#f3e9cf"/>${big(160, 126, '亀', 72)}
      ${cap('まちで さがそう')}`,
  };
})();
