// くつの絵（kub- きほん、kuk- こどもの くつ、kuz- サイズ、kum- つくりかた、kuh- れきし、kuw- ことば）。部品は figures-kit2.js。
// 色の約束：アッパー（ぬの）＝あお、さきゴム＝しろ、そこ＝うすい はいいろ、まわしテープ＝あか、つきがた＝こい いろ、あし＝はだいろ、ゴム＝こげちゃ、わら＝うすき。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, star, ng, ok, chip, bar, say } = window.AHA_KIT2;
  const INK = '#4a4a4a', SOLE = '#f4f1ea', RUB = '#6b5444', STRAW = '#d9c27a', WOOD = '#c89b6a', HI = '#e09d62';
  const P = {
    upper: 'M8 74L10 22Q12 10 26 10L58 12Q74 32 100 38L150 46Q194 54 198 74Z',
    counter: 'M9 74L10 24Q32 26 44 74Z',
    toe: 'M150 74Q152 50 170 49Q196 54 198 74Z',
    tongue: 'M58 12Q58 -2 72 0Q82 18 100 38Q74 32 58 12Z',
    sole: 'M10 72H194Q204 72 204 81Q204 90 194 90H10Q2 90 2 81Q2 72 10 72Z',
    tape: 'M4 79H202',
    insole: 'M14 70H192',
  };
  const EY = [[68, 24], [82, 30], [96, 35], [110, 39]];
  // くつ（よこから、みぎが つまさき）。x,y は ひだりうえ、はば 約200・たかさ 約90
  const shoe = (x, y, s = 1, o = {}) => {
    const up = o.up || C.blue;
    const laces = o.band ? `<rect x="64" y="20" width="22" height="58" rx="5" transform="rotate(-28 75 49)" style="fill:${o.bandCol || C.yellow};stroke:${INK};stroke-width:1.5"/>`
      : EY.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.2" style="fill:#ffffff;stroke:${INK};stroke-width:1.2"/>`).join('') + EY.slice(0, -1).map(([a, b], i) => `<path d="M${a} ${b - 1}L${EY[i + 1][0]} ${EY[i + 1][1] - 7}" style="stroke:#ffffff;stroke-width:2.5"/>`).join('');
    const tread = o.tread ? Array.from({ length: 12 }, (_, i) => `<rect x="${12 + i * 16}" y="89" width="9" height="4" rx="1" style="fill:${RUB}"/>`).join('') : '';
    const hi = (o.hi || []).map(k => k === 'eyelet' ? EY.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" style="fill:none;stroke:${HI};stroke-width:3"/>`).join('')
      : `<path d="${P[k]}" style="fill:none;stroke:${HI};stroke-width:${k === 'tape' || k === 'insole' ? 7 : 5};stroke-linejoin:round;opacity:0.9"/>`).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="${P.upper}" style="fill:${up};stroke:${INK};stroke-width:1.5"/>
      ${o.cut ? `<path d="M14 62H192V72H14Z" style="fill:${C.pale}"/>` : ''}
      <path d="${P.counter}" style="fill:${o.counterCol || 'rgba(0,0,0,0.18)'}"/>
      <path d="${P.tongue}" style="fill:${up};stroke:${INK};stroke-width:1.5"/>
      <path d="${P.toe}" style="fill:#ffffff;stroke:${INK};stroke-width:1.5"/>
      ${laces}
      <path d="${P.sole}" style="fill:${o.soleCol || SOLE};stroke:${INK};stroke-width:1.5"/>
      ${o.tape === false ? '' : `<path d="${P.tape}" style="stroke:${C.red};stroke-width:3"/>`}
      ${tread}${hi}</g>`;
  };
  // あし（うえから、つまさきが うえ）。はば 約64・たかさ 約150
  const foot = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M32 150Q10 150 10 122Q12 92 8 62Q6 32 20 24Q40 18 52 28Q60 42 58 72Q56 102 54 122Q52 150 32 150Z" style="fill:${o.col || C.skin};stroke:${C.skinD};stroke-width:2"/>
      ${[[18, 16, 8], [31, 11, 6], [41, 13, 5.2], [49, 18, 4.6], [55, 26, 4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" style="fill:${o.col || C.skin};stroke:${C.skinD};stroke-width:1.5"/>`).join('')}</g>`;
  // くつの うら（うえが つまさき）。はば 約64・たかさ 約160
  const soleBottom = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M32 0Q62 0 62 44Q62 90 56 128Q52 160 32 160Q12 160 8 128Q2 90 4 44Q4 0 32 0Z" style="fill:${o.col || SOLE};stroke:${INK};stroke-width:2"/>
      ${o.plain ? '' : Array.from({ length: 13 }, (_, i) => `<path d="M${10} ${14 + i * 11}l9 -4l9 4l9 -4l9 4l9 -4" style="fill:none;stroke:${RUB};stroke-width:2.5"/>`).join('')}
      ${o.bend ? `<path d="M2 54H64" style="stroke:${HI};stroke-width:5"/>` : ''}
      ${o.worn ? `<path d="M10 128Q12 158 32 160Q52 158 56 128Z" style="fill:#ffffff;opacity:0.85"/>` : ''}</g>`;
  const tire = (x, y, r = 46) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#3d3d3d"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/>`
    + Array.from({ length: 18 }, (_, i) => { const a = i * 20 * Math.PI / 180; return `<path d="M${x + (r - 7) * Math.cos(a)} ${y + (r - 7) * Math.sin(a)}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}" style="stroke:#9a9a9a;stroke-width:3"/>`; }).join('');
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  // わらじ・ぞうり・げた（うえから）
  const waraji = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="44" height="120" rx="20" style="fill:${STRAW};stroke:#a88a3e;stroke-width:2"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M4 ${12 + i * 12}H40" style="stroke:#b59a4a;stroke-width:1.5"/>`).join('')}<path d="M22 10L4 44M22 10L40 44M4 44Q22 60 40 44M6 80Q22 92 38 80" style="fill:none;stroke:#8a6d2a;stroke-width:3"/></g>`;
  const zori = (x, y, s = 1, col = STRAW) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="46" height="120" rx="22" style="fill:${col};stroke:#a88a3e;stroke-width:2"/><path d="M23 18L6 52M23 18L40 52" style="stroke:${C.red};stroke-width:4;stroke-linecap:round"/></g>`;
  const geta = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="48" height="120" rx="6" style="fill:${WOOD};stroke:#8a6440;stroke-width:2"/><path d="M24 18L7 52M24 18L41 52" style="stroke:${C.blue};stroke-width:4;stroke-linecap:round"/></g>`;
  // じかたび（よこから、ゆびが 2つに わかれる）
  const tabi = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M10 0H44V40Q60 46 120 50Q150 52 158 66V74H10Z" style="fill:${o.col || '#3e4a5e'};stroke:${INK};stroke-width:1.5"/>
      <path d="M132 52Q134 64 140 74" style="fill:none;stroke:#ffffff;stroke-width:1.5"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="46" cy="${8 + i * 8}" r="1.8" style="fill:${C.yellow}"/>`).join('')}
      ${o.rubber === false ? `<path d="M10 74H158" style="stroke:#ffffff;stroke-width:4"/>` : `<rect x="4" y="72" width="160" height="12" rx="5" style="fill:${RUB}"/>`}</g>`;
  const look = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${C.orange};stroke-width:4"/><path d="M${x + r * 0.7} ${y + r * 0.7}l${r * 0.7} ${r * 0.7}" style="stroke:${C.orange};stroke-width:6;stroke-linecap:round"/>`;
  const big = (x, y, s, size = 72, col = '#3a3532') => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col}">${s}</text>`;

  // ---------- きほん（kub-） ----------
  F['shoes-basics'] = {
    alt: 'スニーカーを よこから みた ところ。あしを つつむ アッパーと、じめんに つく ソールで できて いる',
    svg: `${shoe(50, 50, 1.1)}${cap('うえの アッパーと したの ソール')}`,
  };
  F['kub-upper-sole'] = {
    alt: 'くつは、そこを のぞいた うえの ぶぶん「アッパー」と、した の「ソール」に わかれる',
    svg: `${shoe(30, 40, 1.05, { hi: ['upper'] })}${T(250, 36, 'アッパー', 'tx-s')}${A('M240 44L200 70')}
      <path d="M30 122H250" style="stroke:${HI};stroke-width:4;stroke-dasharray:6 4"/>${T(286, 140, 'ソール', 'tx-s')}${A('M272 134L240 132')}
      ${cap('うえと したの ふたつ')}`,
  };
  F['kub-toe'] = {
    alt: 'つまさきを おおう しろい ゴムの「さきゴム」が、ゆびを まもり、かたちを たもつ',
    svg: `${shoe(20, 50, 1.05, { hi: ['toe'] })}${say(220, 14, 92, 34, 'さきゴム', 210, 92)}
      ${cap('つまさきを まもる')}`,
  };
  F['kub-eyelet'] = {
    alt: 'ひもを とおす あなの わの かなぐ「はとめ」と、ごみを いれない「した（タン）」',
    svg: `${shoe(20, 60, 1.05, { hi: ['eyelet', 'tongue'] })}${T(100, 34, 'はとめ', 'tx-s')}${A('M110 40L112 78')}${T(42, 34, 'した', 'tx-s')}${A('M48 40L84 58')}
      ${cap('あなを つよく する わ')}`,
  };
  F['kub-band'] = {
    alt: 'ひもの かわりに バンドで とめる くつ。ちいさい こでも ぬぎはきしやすい',
    svg: `${shoe(10, 60, 0.7)}${T(80, 40, 'ひも', 'tx-s')}${shoe(170, 60, 0.7, { band: true })}${T(240, 40, 'バンド', 'tx-s')}
      ${A('M150 100H166')}${cap('バンドなら すぐ とめられる')}`,
  };
  F['kub-counter'] = {
    alt: 'かかとに はいる はんえんの かたい ぶひん「つきがた」が、かかとの かたちを たもつ',
    svg: `${shoe(60, 50, 1.05, { hi: ['counter'], counterCol: 'rgba(0,0,0,0.35)' })}${say(4, 12, 96, 34, 'つきがた', 76, 80)}
      ${cap('かかとが かたい')}`,
  };
  F['kub-insole'] = {
    alt: 'くつの なかに しく「なかじき」は クッション。じめんに つく「そこゴム」が そこを まもる',
    svg: `${shoe(30, 36, 1.05, { cut: true, hi: ['insole'] })}${T(160, 26, 'なかじき', 'tx-s')}${A('M160 34V94')}
      ${T(270, 150, 'そこゴム', 'tx-s')}${A('M250 142L224 130')}
      ${cap('ふかふかの なかじき')}`,
  };
  F['kub-tape'] = {
    alt: 'そこの まわりを ぐるっと 1しゅう する「まわしテープ」が、そこと アッパーを つなぐ',
    svg: `${shoe(30, 40, 1.05, { hi: ['tape'] })}${T(250, 166, 'まわしテープ', 'tx-s')}${A('M236 156L214 132')}
      ${cap('ぐるっと 1しゅう')}`,
  };
  F['kub-escalator'] = {
    alt: 'エスカレーターの うごく だんと よこの かべの すきまに、やわらかい サンダルが ひっぱられやすい',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 50}" y="${150 - i * 30}" width="50" height="${30 + i * 30}" style="fill:${C.grayL};stroke:${C.gray}"/>`).join('')}
      <path d="M30 170L250 30" style="stroke:#c9c9c9;stroke-width:14"/><path d="M38 178L258 38" style="stroke:${INK};stroke-width:2"/>
      <ellipse cx="150" cy="104" rx="34" ry="12" transform="rotate(-32 150 104)" style="fill:${C.pink};stroke:${INK}"/>${ng(196, 76, 14)}
      ${T(110, 60, 'すきま', 'tx-s')}${A('M120 68L138 90')}${cap('すきまに ちゅうい')}`,
  };
  F['kub-look'] = {
    alt: 'かかとと、あしの こうの よこを そっと おして、どちらが かたいか くらべる',
    svg: `${shoe(40, 60, 1.05)}${chip(70, 40, 'かたい？', C.pale, 28)}${A('M70 70V92')}${chip(200, 40, 'やわらか？', C.waterL, 30)}${A('M180 70L160 92')}
      ${cap('おして くらべよう')}`,
  };

  // ---------- こどもの くつ（kuk-） ----------
  F['shoes-kids'] = {
    alt: 'こどもの くつ。かかとが しっかり、つまさきに すきま、まんなかより まえで まがる',
    svg: `${shoe(60, 56, 1, { band: true, up: C.pink, tread: true })}${cap('こどもの あしに あわせた くつ')}`,
  };
  F['kuk-cartilage'] = {
    alt: 'こどもの あしは、およそ 7わりが やわらかい なんこつ。おとなの あしは かたい ほね',
    svg: `${foot(50, 20, 0.95)}${[[66, 60], [78, 90], [70, 120], [84, 140]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="7" style="fill:${C.waterL};stroke:${C.water}"/>`).join('')}${T(80, 178, 'こども', 'tx-s')}
      ${foot(200, 10, 1.05)}${[[218, 58], [230, 92], [222, 126], [236, 146]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="8" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(234, 178, 'おとな', 'tx-s')}
      ${cap('ぷにぷにの なんこつ', 197)}`,
  };
  F['kuk-arch'] = {
    alt: 'つちふまずは 3さいごろから できはじめる。4〜7さいで うんどうが ぐんと ふえる',
    svg: `<path d="M30 140Q60 140 120 140" style="stroke:${C.skinD};stroke-width:14;stroke-linecap:round"/>${T(76, 120, 'ぺったり', 'tx-s')}
      ${A('M140 132H172')}<path d="M190 140Q216 118 250 140" style="fill:none;stroke:${C.skinD};stroke-width:14;stroke-linecap:round"/>${T(230, 110, 'つちふまず', 'tx-s')}
      ${yearTag(76, 60, '3さいごろ')}${kid(270, 40, 0.6, { arms: 'up' })}
      ${cap('つちふまずが できて くる')}`,
  };
  F['kuk-grow'] = {
    alt: 'こどもの あしは 1ねんに やく 1センチ おおきく なる',
    svg: `${foot(70, 40, 0.8)}${foot(180, 26, 0.9)}${A('M140 110H172')}
      ${T(100, 178, 'いま', 'tx-s')}${T(212, 178, '1ねん あと', 'tx-s')}
      ${cap('1ねんで やく 1センチ', 197)}`,
  };
  F['kuk-toe-room'] = {
    alt: 'かかとを あわせて はくと、つまさきに 5〜8ミリの すきまが ある のが よい',
    svg: `<rect x="40" y="70" width="240" height="56" rx="26" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>
      <path d="M48 98Q48 76 80 78L230 84Q246 88 246 98Q246 110 230 114L80 118Q48 120 48 98Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <path d="M248 80V118M276 80V118" style="stroke:${C.red};stroke-width:2.5"/>${T(262, 60, 'すきま', 'tx-s')}
      ${T(84, 150, 'かかとを あわせる', 'tx-s')}${cap('つまさきに すこし すきま')}`,
  };
  F['kuk-heel'] = {
    alt: 'こどもの かかとは うちがわに たおれやすいので、かかとを かたい はこの ように つつむ',
    svg: `<path d="M70 150V70Q70 50 100 50Q130 50 130 70V150" style="fill:none;stroke:${C.skinD};stroke-width:18;stroke-linecap:round"/><path d="M84 150L72 100" style="stroke:${C.red};stroke-width:3"/>${ng(100, 32, 10)}
      <rect x="180" y="96" width="80" height="60" rx="8" style="fill:rgba(0,0,0,0.25);stroke:${INK}"/><path d="M200 150V70Q200 50 220 50Q240 50 240 70V150" style="fill:none;stroke:${C.skinD};stroke-width:18;stroke-linecap:round"/>${ok(220, 32, 10)}
      ${cap('かかとを しっかり つつむ')}`,
  };
  F['kuk-bend'] = {
    alt: 'くつは かかとから 3ぶんの 2 くらいの ところで まがる。そこに みぞが ある',
    svg: `<g transform="rotate(-8 160 120)">${shoe(50, 60, 1, { tape: false })}</g><path d="M180 50V170" style="stroke:${HI};stroke-width:3;stroke-dasharray:6 4"/>
      ${T(70, 40, 'かかと', 'tx-s')}${T(270, 40, 'つまさき', 'tx-s')}${T(180, 40, 'ここで まがる', 'tx-s')}
      ${cap('まえの ほうで まがる', 192)}`,
  };
  F['kuk-wrap'] = {
    alt: 'そこが つまさきまで まきあがった「まきあげぞこ」は、つまずきにくい',
    svg: `${shoe(40, 50, 1.1, { up: C.pink, band: true, soleCol: C.pale, hi: ['toe'] })}${say(220, 10, 96, 34, 'まきあげ', 248, 70)}
      ${cap('つまずきにくい つまさき')}`,
  };
  F['kuk-tread'] = {
    alt: 'くつの そこの でこぼこと、タイヤの みぞ。どちらも すべりにくく する',
    svg: `${soleBottom(54, 14, 1)}${T(86, 190, 'くつの そこ', 'tx-s')}${tire(226, 92, 60)}${T(226, 190, 'タイヤ', 'tx-s')}`,
  };
  F['kuk-wear'] = {
    alt: 'かかとが はんぶん いじょう すりへったら、なおすか かいかえる めやす。タイヤの スリップサインと にて いる',
    svg: `${soleBottom(40, 14, 1, { worn: true })}${T(72, 190, 'かかとが すりへる', 'tx-s')}
      <rect x="180" y="50" width="100" height="90" rx="10" style="fill:#3d3d3d"/>${[0, 1, 2].map(i => `<rect x="${196 + i * 28}" y="50" width="12" height="90" style="fill:#7a7a7a"/>`).join('')}<rect x="196" y="96" width="12" height="44" style="fill:#3d3d3d"/>
      ${T(230, 176, 'タイヤの しるし', 'tx-s')}${A('M262 160L206 124')}`,
  };
  F['kuk-look'] = {
    alt: 'なかじきを だして うえに たち、つまさきの すきまを みる。そこを まげて、どこで まがるか みる',
    svg: `<path d="M40 40Q70 30 80 60V160Q60 172 40 160Z" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${foot(42, 50, 0.6)}${look(60, 46, 14)}
      <g transform="rotate(-10 220 100)">${shoe(130, 60, 0.85, { tape: false })}</g>${A('M220 40V60')}${T(220, 30, 'どこで まがる？', 'tx-s')}
      ${cap('すきまと まがる ところ')}`,
  };

  // ---------- サイズ（kuz-） ----------
  F['shoes-size'] = {
    alt: 'くつの なかに かいて ある「19」と「E」。あしの ながさと まわりの しるし',
    svg: `${shoe(20, 70, 0.9)}<rect x="210" y="40" width="90" height="90" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${big(255, 96, '19', 44)}${T(255, 120, 'E', 'tx-b')}${A('M206 90L150 100')}
      ${cap('くつの なかの かず')}`,
  };
  F['kuz-length'] = {
    alt: 'あしの ながさは、かかとから いちばん ながい ゆびの さきまで',
    svg: `<path d="M40 176H200M40 176V20" style="stroke:${INK};stroke-width:2"/>${foot(42, 24, 1)}<path d="M20 30H120" style="stroke:${C.red};stroke-width:3"/>
      <path d="M220 32V174" style="stroke:${C.red};stroke-width:3"/><path d="M212 32H228M212 174H228" style="stroke:${C.red};stroke-width:3"/>${T(270, 108, 'そくちょう', 'tx-s')}
      ${cap('かかとから ゆびの さきまで', 197)}`,
  };
  F['kuz-girth'] = {
    alt: 'あしの まわりは、おやゆびと こゆびの つけねの ほねを とおって 1しゅう',
    svg: `${foot(120, 20, 1.05)}<ellipse cx="154" cy="70" rx="40" ry="11" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${dot(122, 68, 5, C.blue)}${dot(186, 72, 5, C.blue)}${T(60, 64, 'おやゆびの', 'tx-s')}${T(60, 82, 'つけね', 'tx-s')}${T(260, 64, 'こゆびの', 'tx-s')}${T(260, 82, 'つけね', 'tx-s')}
      ${cap('ぐるっと 1しゅうが そくい')}`,
  };
  F['kuz-width'] = {
    alt: 'あしの まわりの ふとさの しるしは、ほそい ほうから B・C・D・E・EE・EEE・EEEE・F・G の 9だんかい',
    svg: `${['B', 'C', 'D', 'E', 'EE', 'EEE', 'EEEE', 'F', 'G'].map((s, i) => `<rect x="${18 + i * 32}" y="${110 - i * 7}" width="26" height="${30 + i * 7}" rx="4" style="fill:${s === 'E' || s === 'EE' ? C.orange : C.waterL}"/>${T(31 + i * 32, 160, s.length > 2 ? s.length + 'E' : s, 'tx-s')}`).join('')}
      ${T(96, 64, 'こどもは E か EE', 'tx-s')}${cap('ほそい → ふとい')}`,
  };
  F['kuz-match'] = {
    alt: 'あしの ながさも まわりも 245ミリの ひとは、1000にんの うち 44.5にん だけ',
    svg: `${Array.from({ length: 100 }, (_, i) => `<circle cx="${30 + (i % 20) * 13}" cy="${40 + Math.floor(i / 20) * 22}" r="5" style="fill:${i < 4 ? C.orange : '#d8dcde'}"/>`).join('')}
      ${T(160, 160, '100にんで 4〜5にん くらい', 'tx-s')}${cap('ぴったりの ひとは すくない')}`,
  };
  F['kuz-step'] = {
    alt: 'くつの サイズの きざみ。にほんは 5ミリ、フランスと ドイツは 7ミリ、イギリスと アメリカは 8ミリ',
    svg: `${bar(110, 46, 100, 24, C.red, 'にほん', '5ミリ')}${bar(110, 86, 140, 24, C.blue, 'フランス', '7ミリ')}${bar(110, 126, 160, 24, C.green, 'イギリス', '8ミリ')}
      ${cap('くにで きざみが ちがう')}`,
  };
  F['kuz-last'] = {
    alt: '1962ねんの きまりは、くつを つくる かた「くつがた」の すんぽうで あらわして いた。おとなは あしより 10〜12ミリ ちいさい「ころし」',
    svg: `${yearTag(60, 34, '1962')}<path d="M50 140Q46 90 80 80L170 86Q240 96 246 126Q248 140 236 140Z" style="fill:${WOOD};stroke:#8a6440;stroke-width:2"/>${T(150, 120, 'くつがた', 'tx-w')}
      <path d="M40 160H256" style="stroke:${C.skinD};stroke-width:8;stroke-linecap:round"/><path d="M50 172H236" style="stroke:${WOOD};stroke-width:8;stroke-linecap:round"/>${T(286, 164, 'あし', 'tx-s')}${T(286, 180, 'かた', 'tx-s')}
      ${cap('かたの ほうが ちいさかった', 197)}`,
  };
  F['kuz-1998'] = {
    alt: '1977ねんに ひとの あしを はかった かずが いまの サイズひょうの もと。1998ねんに かいせい',
    svg: `${yearTag(70, 40, '1977')}${foot(40, 60, 0.6)}${foot(80, 64, 0.55)}${T(80, 170, 'あしを はかる', 'tx-s')}
      ${A('M130 110H170')}${yearTag(240, 40, '1998')}<rect x="190" y="64" width="100" height="90" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M200 ${82 + i * 18}H280" style="stroke:${C.gray}"/>`).join('')}${T(240, 170, 'サイズひょう', 'tx-s')}
      ${cap('あしの かずから つくる', 197)}`,
  };
  F['kuz-stand'] = {
    alt: 'すわって いる ときより たった ときの ほうが、あしが ながく、ふとく なる',
    svg: `${foot(70, 30, 0.72)}${T(94, 156, 'すわる', 'tx-s')}${foot(190, 18, 0.8, { col: '#efc9a8' })}${T(216, 156, 'たつ', 'tx-s')}
      ${A('M118 90H170')}${cap('たつと ながく なる')}`,
  };
  F['kuz-both'] = {
    alt: 'みぎと ひだりの あしで、ながさが はんぶんから 1サイズ ちがう ことが ある',
    svg: `<g transform="translate(160 0) scale(-1 1)">${foot(30, 30, 0.95)}</g>${foot(170, 22, 1)}
      <path d="M20 46H300" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>${T(160, 186, 'りょうほう はかる', 'tx-s')}`,
  };
  F['kuz-look'] = {
    alt: 'かみの うえに たって あしの ながさを はかり、くつの かずと くらべる',
    svg: `<rect x="30" y="20" width="120" height="160" rx="4" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${foot(56, 26, 0.95)}${T(220, 70, 'あしは？', 'tx')}${T(220, 120, 'くつは？', 'tx')}${look(276, 100, 16)}`,
  };

  // ---------- つくりかた（kum-） ----------
  F['shoes-making'] = {
    alt: 'アッパーを くつがたに かぶせ、ゴムの そこを ぎゅっと おしつけて はる',
    svg: `${shoe(60, 40, 1)}<rect x="60" y="146" width="200" height="16" rx="4" style="fill:${C.gray}"/>${A('M160 22V40')}${A('M160 150V136')}
      ${cap('そこを ぎゅっと はる', 192)}`,
  };
  F['kum-upper'] = {
    alt: 'おもての ぬのと うらの ぬのを はりあわせ、はの かたで うちぬいて、ミシンで ぬう',
    svg: `<rect x="20" y="60" width="90" height="70" style="fill:${C.blue}"/><path d="M40 70Q70 66 96 94Q84 118 40 116Z" style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-dasharray:5 4"/>${T(64, 150, 'うちぬく', 'tx-s')}
      ${A('M120 96H150')}<rect x="168" y="70" width="110" height="60" rx="8" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><rect x="230" y="50" width="22" height="44" style="fill:${C.gray}"/><path d="M241 94V110" style="stroke:${INK};stroke-width:2"/>
      <path d="M178 120H272" style="stroke:${C.blue};stroke-width:6"/>${T(222, 150, 'ミシンで ぬう', 'tx-s')}
      ${cap('ぬのの ぶぶんを つくる')}`,
  };
  F['kum-rubber'] = {
    alt: 'げんりょうの ゴムに くすりと いろの こなと いおうを ねりまぜ、ローラーで いたに のばす',
    svg: `${chip(40, 70, 'ゴム', RUB, 24, 'tx-w')}${chip(40, 130, 'いおう', C.yellow, 24)}${A('M70 100H100')}
      <circle cx="150" cy="80" r="26" style="fill:${C.gray}"/><circle cx="150" cy="134" r="26" style="fill:${C.gray}"/><path d="M110 106H280" style="stroke:${RUB};stroke-width:8"/>
      ${T(240, 90, 'いたに のばす', 'tx-s')}${cap('いおうを まぜた ゴム')}`,
  };
  F['kum-last'] = {
    alt: 'アッパーを あしの かたちを した アルミの くつがたに かぶせる',
    svg: `<path d="M30 130Q26 80 60 70L150 76Q220 86 226 116Q228 130 216 130Z" style="fill:#c9ced1;stroke:${C.gray};stroke-width:2"/>${T(126, 112, 'くつがた', 'tx-s')}
      ${A('M126 54V68')}<g transform="translate(0 -6)">${shoe(200, 30, 0.5)}</g>${A('M240 80L230 96')}
      ${cap('くつがたに かぶせる')}`,
  };
  F['kum-kama'] = {
    alt: 'くみたてた くつを「かりゅうかん」と いう おおきな かまに いれ、やく 4きあつ・110〜130ど で やく 1じかん あたためる',
    svg: `<rect x="40" y="40" width="200" height="120" rx="50" style="fill:${C.grayL};stroke:${C.gray};stroke-width:3"/><circle cx="240" cy="100" r="50" style="fill:#d5dadc;stroke:${C.gray};stroke-width:3"/>
      ${shoe(70, 80, 0.35)}${shoe(130, 80, 0.35)}${shoe(100, 110, 0.35)}
      ${T(270, 30, '110〜130ど', 'tx-s')}${T(270, 180, 'やく 1じかん', 'tx-s')}
      ${cap('かまで ほかほか', 197)}`,
  };
  F['kum-check'] = {
    alt: 'かたちの ゆがみ、よごれ、そこの くっつきを 1そくずつ しらべ、はこごと きんぞくたんちきに とおす',
    svg: `${shoe(20, 60, 0.6)}${look(80, 60, 16)}${A('M150 100H170')}<rect x="180" y="80" width="80" height="50" style="fill:${WOOD};stroke:#8a6440"/>
      <path d="M170 60H270V150H170" style="fill:none;stroke:${C.gray};stroke-width:6"/>${T(220, 176, 'きんぞくを さがす', 'tx-s')}
      ${cap('1そくずつ しらべる', 197)}`,
  };
  F['kum-few'] = {
    alt: 'かりゅうの つくりかたは てで する こうていが おおく、くにうちで つくれる こうじょうは ごく わずか',
    svg: `${adult(60, 40, 0.9, { shirt: C.blue })}${shoe(104, 118, 0.45)}<rect x="210" y="70" width="80" height="70" style="fill:${C.pale};stroke:${C.brown}"/><path d="M210 70L250 40L290 70" style="fill:${C.red}"/>${T(250, 160, 'すくない', 'tx-s')}
      ${cap('てわざが いる')}`,
  };
  F['kum-cement'] = {
    alt: 'セメント せいほう：アッパーと そこを せっちゃくざいで はりあわせて おす',
    svg: `${shoe(60, 30, 0.9, { tape: false })}<path d="M64 112H244" style="stroke:${C.yellow};stroke-width:6"/><rect x="60" y="124" width="190" height="16" rx="6" style="fill:${SOLE};stroke:${INK}"/>
      ${A('M150 170V146')}${cap('のりで はる', 192)}`,
  };
  F['kum-injection'] = {
    alt: 'インジェクション せいほう：そこの ざいりょうを かながたに ながしこみ、アッパーと いっしょに かためる',
    svg: `<rect x="40" y="110" width="240" height="40" rx="6" style="fill:${C.gray}"/>${shoe(60, 40, 0.9, { tape: false, soleCol: '#d6d0e8' })}
      <path d="M160 180V154" style="stroke:#8f83bf;stroke-width:10"/>${A('M180 178V160')}${T(240, 180, 'ながしこむ', 'tx-s')}`,
  };
  F['kum-welt'] = {
    alt: 'グッドイヤーウェルト せいほう：ほそい かわの おび「ウェルト」に そこを ぬいつける。そこを なんかいも はりかえられる',
    svg: `${shoe(40, 30, 0.9, { tape: false, up: '#7a5236', soleCol: '#5b4636' })}<path d="M42 102H228" style="stroke:${C.pale};stroke-width:3;stroke-dasharray:4 4"/>
      ${T(250, 40, 'ウェルト', 'tx-s')}${A('M240 48L214 96')}${yearTag(70, 150, '1871')}${T(200, 154, 'ぬう きかい', 'tx-s')}
      ${cap('そこを ぬいつける', 192)}`,
  };
  F['kum-look'] = {
    alt: 'くつの そこと アッパーの つなぎめを よこから みて、テープ・ぬいめ・つなぎめなし に わける',
    svg: `${shoe(10, 40, 0.45)}${T(56, 110, 'テープ', 'tx-s')}${shoe(115, 40, 0.45, { tape: false, up: '#7a5236' })}<path d="M116 75H206" style="stroke:${C.pale};stroke-width:2;stroke-dasharray:3 3"/>${T(160, 110, 'ぬいめ', 'tx-s')}
      ${shoe(220, 40, 0.45, { tape: false, up: C.green, soleCol: C.green })}${T(266, 110, 'なし', 'tx-s')}
      ${cap('つなぎめを くらべよう')}`,
  };

  // ---------- れきし（kuh-） ----------
  F['shoes-history'] = {
    alt: 'がいこくから かった ぐんかの くつは、にほんじんの あしには おおきすぎて ぶかぶか',
    svg: `${shoe(40, 40, 1.2, { up: '#4a3b30', tape: false, soleCol: '#3a3a3a', cut: true })}<g transform="translate(40 40) scale(1.2)"><path d="M14 70Q12 44 30 40L56 44Q100 56 124 70Z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/></g>
      <path d="M192 140H274" style="stroke:${C.red};stroke-width:3"/><path d="M192 132V148M274 132V148" style="stroke:${C.red};stroke-width:3"/>${T(234, 168, 'ぶかぶか', 'tx-s')}${cap('おおきすぎた ぐんかの くつ')}`,
  };
  F['kuh-barefoot'] = {
    alt: '600ねんごろの にほんでは、ふつうの ひとは はだしが おおかった',
    svg: `${yearTag(160, 22, '600ねんごろ')}${kid(90, 60, 1, { shirt: STRAW })}${adult(220, 50, 0.95, { shirt: '#b9a27a' })}<rect x="0" y="170" width="320" height="30" style="fill:#c9b08a"/>
      ${cap('はだしで あるく', 192)}`,
  };
  F['kuh-nara'] = {
    alt: 'ならじだいに ちゅうごくから くつが つたわり、くにの きまりにも かきこまれた',
    svg: `${yearTag(70, 34, 'ならじだい')}<path d="M30 120Q40 80 90 90L120 120Z" style="fill:#2f2f2f"/>${T(76, 146, 'かわ', 'tx-s')}
      <path d="M150 130Q150 100 190 104L230 130Z" style="fill:#3a3532"/>${T(190, 150, 'き', 'tx-s')}${waraji(250, 60, 0.6)}${T(264, 150, 'わら', 'tx-s')}
      ${cap('みぶんで つかいわける')}`,
  };
  F['kuh-waraji'] = {
    alt: 'わらで あんだ わらじと ぞうり。きの げた',
    svg: `${waraji(40, 30, 1)}${T(62, 178, 'わらじ', 'tx-s')}${zori(136, 30, 1)}${T(160, 178, 'ぞうり', 'tx-s')}${geta(234, 30, 1)}${T(258, 178, 'げた', 'tx-s')}`,
  };
  F['kuh-ashinaka'] = {
    alt: 'わらじだと いしや すなが はいるので、ぶしは かかとの ない みじかい「あしなか」に はきかえた',
    svg: `${waraji(40, 30, 1)}${[0, 1, 2].map(i => dot(52 + i * 10, 130 + (i % 2) * 8, 4, C.gray)).join('')}${ng(100, 120, 12)}
      ${A('M130 100H170')}<rect x="200" y="30" width="44" height="70" rx="20" style="fill:${STRAW};stroke:#a88a3e;stroke-width:2"/><path d="M222 40L204 74M222 40L240 74" style="stroke:#8a6d2a;stroke-width:3"/>${T(222, 130, 'あしなか', 'tx-s')}
      ${cap('かかとの ない はきもの')}`,
  };
  F['kuh-1861'] = {
    alt: '1861ねん、よこはまに きた オランダの ひとが くつの こうじょうを ひらいたが、ひろまらなかった',
    svg: `${yearTag(70, 34, '1861')}${adult(110, 60, 0.9, { shirt: '#4a3b30' })}<rect x="170" y="80" width="110" height="80" style="fill:${C.pale};stroke:${C.brown}"/><path d="M170 80L225 50L280 80" style="fill:${C.red}"/>${T(225, 126, 'よこはま', 'tx-s')}
      ${cap('まだ ひろまらない')}`,
  };
  F['kuh-1870'] = {
    alt: '1870ねん、にしむら かつぞうが とうきょうの つきじで、にほんじんの あしに あう くつを つくりはじめた',
    svg: `${yearTag(60, 34, '1870')}${adult(90, 60, 0.9, { shirt: '#4a3b30' })}<rect x="150" y="70" width="140" height="90" style="fill:${C.pale};stroke:${C.brown}"/><path d="M150 70L220 40L290 70" style="fill:#7a5236"/>
      ${shoe(158, 120, 0.32, { up: '#4a3b30', tape: false })}${shoe(226, 120, 0.32, { up: '#4a3b30', tape: false })}${T(220, 96, 'つきじ', 'tx-s')}
      ${cap('あしに あう くつを つくる')}`,
  };
  F['kuh-1877'] = {
    alt: '1877ねんの ちゅうもんちょう。592そくの うち ゴムぐつ 147そく、じゅんさの くつ 100そく、こどもの くつ 38そく',
    svg: `${yearTag(60, 30, '1877')}${bar(130, 56, 74, 22, RUB, 'ゴムぐつ', '147')}${bar(130, 92, 50, 22, C.blue, 'じゅんさ', '100')}${bar(130, 128, 19, 22, C.pink, 'こども', '38')}
      ${cap('1ねんで 592そく')}`,
  };
  F['kuh-1902'] = {
    alt: '1884ねんに さくらぐみ、1902ねんに にほんせいかの かいしゃに。くつの しゅるいが ふえた',
    svg: `${yearTag(70, 34, '1884')}${yearTag(240, 34, '1902')}${A('M110 34H196')}
      ${shoe(20, 80, 0.45, { up: '#4a3b30', tape: false })}${shoe(120, 80, 0.45, { up: '#7a5236', tape: false })}${shoe(220, 80, 0.45, { up: C.red, tape: false })}
      ${cap('くつの しゅるいが ふえる')}`,
  };
  F['kuh-jikatabi'] = {
    alt: '1923ねん、たびに ゴムの そこを はりつけた「じかたび」が うりだされた',
    svg: `${yearTag(60, 30, '1923')}${tabi(80, 70, 1.2)}${T(260, 62, 'ゴムの そこ', 'tx-s')}${A('M250 72L230 160')}
      ${cap('ゆびが ふたつに わかれる')}`,
  };
  F['kuh-tsuchiya'] = {
    alt: 'たびを つくって いた くるめの かいしゃも、ゴムの そこの じかたびを つくった。ゴムに いおうを いれて ねっする',
    svg: `${tabi(30, 60, 0.9, { rubber: false })}${T(100, 150, 'ぬのの たび', 'tx-s')}${A('M180 100H200')}${tabi(170, 60, 0.85)}${chip(290, 40, 'いおう', C.yellow, 22)}
      ${cap('ゴムの そこを はる')}`,
  };
  F['kuh-1925'] = {
    alt: '1925ねんに ひもの ついた ぬのの うんどうぐつ、1950ねんだいに いまの うわばきの もと',
    svg: `${yearTag(70, 30, '1925')}${shoe(10, 60, 0.65)}${yearTag(240, 30, '1950ねんだい')}${shoe(170, 60, 0.65, { band: true, up: '#ffffff', bandCol: C.blue, tape: false, soleCol: C.red })}
      ${T(76, 150, 'うんどうぐつ', 'tx-s')}${T(236, 150, 'うわばき', 'tx-s')}`,
  };
  F['kuh-sneak'] = {
    alt: 'ゴムぞこの くつは あしおとが しないので「こっそり あるく ひと」と よばれた',
    svg: `${kid(110, 40, 1, { mouth: 'flat' })}${shoe(84, 112, 0.18)}${shoe(110, 112, 0.18)}${T(240, 60, 'シーッ', 'tx-b')}${T(60, 80, 'しずか', 'tx-s')}
      ${cap('あしおとが しない')}`,
  };
  F['kuh-table'] = {
    alt: 'くつの れきし。600ねんごろ はだし、へいあん わらじ、1870ねん にしむら、1923ねん じかたび、1925ねん うんどうぐつ',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '600ごろ', 'はだし'], [100, 'へいあん', 'わらじ'], [165, '1870', 'つきじ'], [228, '1923', 'じかたび'], [288, '1925', 'うんどう']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.gray, C.yellow, C.brown, RUB, C.blue][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの くつに')}`,
  };
  F['kuh-look'] = {
    alt: 'げんかんの はきものを ならべ、かかと・はなお・そこの ざいりょうで わける',
    svg: `${shoe(10, 40, 0.5)}${zori(130, 20, 0.6)}${geta(190, 20, 0.6)}${tabi(230, 40, 0.5)}
      <rect x="0" y="120" width="320" height="10" style="fill:${C.gray}"/>${T(160, 160, 'むかしから？ あたらしい？', 'tx-s')}`,
  };

  // ---------- ことば（kuw-） ----------
  F['shoes-words'] = {
    alt: 'ゴムぞこの くつで あるくと、あしおとが しずか',
    svg: `${kid(160, 30, 1)}${shoe(134, 102, 0.18)}${shoe(160, 102, 0.18)}${T(260, 120, 'とこ とこ', 'tx-s')}
      ${cap('しずかな あしおと')}`,
  };
  F['kuw-shoki'] = {
    alt: '720ねんの「にほんしょき」にも「くつ」が でて くる',
    svg: `${yearTag(70, 34, '720')}<rect x="120" y="40" width="100" height="130" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M${200 - i * 20} 56V150" style="stroke:${C.brown};stroke-width:2"/>`).join('')}
      ${T(270, 100, 'くつ', 'tx-b')}${A('M248 100H222')}${cap('ふるい ほんの ことば', 192)}`,
  };
  F['kuw-kutsu-kanji'] = {
    alt: 'かわへんの「鞜」の みぎがわ「沓」だけを かいて、「くつ」と よむように なった',
    svg: `${big(80, 120, '鞜')}${A('M130 100H180')}${big(240, 120, '沓')}<rect x="82" y="56" width="40" height="76" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${cap('みぎがわだけで くつ')}`,
  };
  F['kuw-ka'] = {
    alt: '「靴」は「革」と「化」で できた じ。むかしは「かのくつ」で、かわで できた くつ',
    svg: `${big(60, 120, '革', 62)}${T(112, 110, '＋', 'tx-b')}${big(162, 120, '化', 62)}${T(212, 110, '＝', 'tx-b')}${big(264, 120, '靴', 62)}
      ${T(60, 156, 'かわ', 'tx-s')}${T(162, 156, 'か', 'tx-s')}${cap('かわの くつ')}`,
  };
  F['kuw-1280'] = {
    alt: 'ぎしきには か（靴）、ふだんは あさぐつ、あめの ひは ふかぐつ と つかいわけた',
    svg: `<path d="M30 120Q30 70 70 72L110 120Z" style="fill:#2f2f2f"/>${T(70, 150, 'ぎしき', 'tx-s')}<path d="M130 120Q130 100 170 100L200 120Z" style="fill:#3a3532"/>${T(166, 150, 'ふだん', 'tx-s')}
      <path d="M230 120V70H260V100Q290 102 296 120Z" style="fill:#4a3b30"/>${T(260, 150, 'あめの ひ', 'tx-s')}
      ${cap('ばめんで はきかえる')}`,
  };
  F['kuw-jika'] = {
    alt: 'じかたびは「じかに つちを ふむ たび」。「ちか」は あてじ',
    svg: `${tabi(40, 60, 1.2)}<rect x="0" y="162" width="320" height="38" style="fill:#c9b08a"/>${T(250, 40, 'じかに', 'tx')}${T(250, 66, 'つちを ふむ', 'tx')}`,
  };
  F['kuw-shoe'] = {
    alt: 'えいごの shoe（シュー）は、ふるい えいごの scoh から',
    svg: `${T(80, 90, 'スコッホ', 'tx-b')}${A('M140 84H190')}${T(250, 90, 'シュー', 'tx-b')}${shoe(110, 110, 0.5)}
      ${cap('ふるい ことばから')}`,
  };
  F['kuw-sneak'] = {
    alt: 'スニーカーは「こっそり あるく ひと」。1862ねんの きろくでは、よまわりの ひとの くつを スニークスと よんだ',
    svg: `${yearTag(60, 34, '1862')}${moonish()}${adult(150, 50, 0.9, { shirt: C.night || '#2f3d55' })}${shoe(122, 140, 0.18)}${shoe(150, 140, 0.18)}${T(250, 120, 'そーっと', 'tx-s')}
      ${cap('こっそり あるく ひと', 197)}`,
  };
  function moonish() { return `<path d="M276 24a16 16 0 1 0 10 28a12 12 0 1 1 -10 -28Z" style="fill:${C.pale}"/>`; }
  F['kuw-plimsoll'] = {
    alt: 'くつの まわりの おびが、ふねの よこの せん（プリムソールせん）に にて いるので プリムソール',
    svg: `<path d="M20 70H170L150 120H40Z" style="fill:#7a8a9a"/><path d="M20 96H170" style="stroke:${C.red};stroke-width:4"/><circle cx="95" cy="96" r="10" style="fill:none;stroke:#ffffff;stroke-width:2"/>
      <path d="M0 120H200" style="stroke:${C.water};stroke-width:6"/>${T(96, 150, 'ふねの せん', 'tx-s')}
      ${shoe(190, 60, 0.6, { hi: ['tape'] })}${T(250, 150, 'くつの おび', 'tx-s')}`,
  };
  F['kuw-look'] = {
    alt: '「靴」の じの「革」を ゆびで かくすと、のこるのは おとを あらわす「化」',
    svg: `${big(110, 130, '靴', 110)}<rect x="52" y="44" width="56" height="100" rx="10" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>${T(230, 90, 'のこるのは', 'tx-s')}${T(230, 120, '「か」の おと', 'tx-s')}
      ${cap('かくして みよう')}`,
  };
})();
