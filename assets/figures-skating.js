// スケートの絵（sktb- きほん、skti- こおり、sktl- は、skts- スピン、skth- れきし、sktw- ことば）。部品は figures-kit2.js。
// 色の約束：こおり＝みずいろ、は（きんぞく）＝はいいろ、くつ＝しろ／くろ、ほね＝うすい きいろ、みずの つぶ＝あお、まわる ちから＝あかい やじるし。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, dot, star, ng, ok, chip, bar, say, flow, clock, sun } = window.AHA_KIT2;
  const ICE = '#dcedf2', ICED = '#a9cfdc', MET = '#7f8c91', METL = '#c3cdd0', BONE = '#efe3c4', BONED = '#c9b27a', BOOT = '#ffffff', WOOD = '#b0835a';
  const ice = (y = 140, x = 0, w = 320) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" style="fill:${ICE}"/><path d="M${x} ${y}H${x + w}" style="stroke:${ICED};stroke-width:2"/>`;
  // よこから みた スケートぐつ（x: かかと、y: はの した）。s: おおきさ
  const skate = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M4 -46V-12H66Q78 -12 78 -20Q78 -28 60 -30L34 -34V-46Z" style="fill:${o.boot || BOOT};stroke:${C.gray};stroke-width:2"/>
      <path d="M8 -12V-6M62 -12V-6" style="stroke:${MET};stroke-width:3"/>
      <path d="M-2 -4H76Q84 -4 82 -10" style="fill:none;stroke:${MET};stroke-width:${o.thin ? 2.5 : 4};stroke-linecap:round"/>
      ${o.pick ? `<path d="M80 -8l4 -3l-1 5z" style="fill:${MET}"/>` : ''}</g>`;
  // ほねの スケート
  const boneSkate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -8Q-6 -14 0 -18H70Q78 -14 72 -8Q60 -2 36 -4Q12 -2 0 -8Z" style="fill:${BONE};stroke:${BONED};stroke-width:2"/><circle cx="2" cy="-14" r="7" style="fill:${BONE};stroke:${BONED};stroke-width:2"/><circle cx="70" cy="-14" r="7" style="fill:${BONE};stroke:${BONED};stroke-width:2"/><path d="M20 -18Q36 -30 52 -18" style="fill:none;stroke:${C.brown};stroke-width:2"/></g>`;
  // きの だいに きんぞくの は（むかしの スケート）
  const woodSkate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-18" width="72" height="12" rx="3" style="fill:${WOOD}"/><path d="M-6 -4H74" style="stroke:${MET};stroke-width:4;stroke-linecap:round"/><path d="M-6 -4Q-14 -10 -8 -20" style="fill:none;stroke:${MET};stroke-width:4;stroke-linecap:round"/><path d="M20 -18Q36 -30 52 -18" style="fill:none;stroke:#5b4636;stroke-width:2"/></g>`;
  // げた スケート
  const geta = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-22" width="70" height="10" rx="3" style="fill:${WOOD}"/><rect x="8" y="-12" width="8" height="6" style="fill:#8a6440"/><rect x="54" y="-12" width="8" height="6" style="fill:#8a6440"/><path d="M-4 -4H72Q78 -4 76 -10" style="fill:none;stroke:${MET};stroke-width:4;stroke-linecap:round"/><path d="M20 -22Q34 -34 48 -22" style="fill:none;stroke:${C.red};stroke-width:3"/></g>`;
  // すべる ひと（よこむき かんたん）
  const skater = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -60L-4 -30L-22 -6M-4 -30L18 -14L30 -4" style="fill:none;stroke:${C.pants};stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/>
      <path d="M0 -60L-2 -96" style="stroke:${o.shirt || C.blue};stroke-width:16;stroke-linecap:round"/>
      <path d="M-2 -90L${o.armX || -26} ${o.armY || -70}M-2 -90L${o.armX2 || 22} ${o.armY2 || -76}" style="stroke:${C.skin};stroke-width:5;stroke-linecap:round"/>
      <circle cx="0" cy="-112" r="11" style="fill:${C.skin}"/><path d="M-11 -114q11 -14 22 0" style="fill:${C.hair}"/>
      <path d="M-34 -2H-12M20 2H42" style="stroke:${MET};stroke-width:3;stroke-linecap:round"/></g>`;
  // うえから みた まわる ひと
  const topSpin = (x, y, armR, o = {}) => `<g transform="translate(${x} ${y})">${o.path ? `<circle r="${armR}" style="fill:none;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>` : ''}<path d="M${-armR} 0H${armR}" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/><ellipse rx="16" ry="11" style="fill:${C.blue}"/><circle r="9" style="fill:${C.hair}"/><circle cx="${-armR}" r="5" style="fill:${C.skin}"/><circle cx="${armR}" r="5" style="fill:${C.skin}"/></g>`;
  const spinArrow = (x, y, r, w = 3) => `<path d="M${x + r} ${y}A${r} ${r} 0 0 1 ${x} ${y + r}" style="fill:none;stroke:${C.red};stroke-width:${w}" marker-end="url(#ah)"/>`;
  const mol = (x, y, r = 9, col = C.blue) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  const yearTag = (x, y, s) => { const w = s.length * 9 + 24; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const lake = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${ICE};stroke:${ICED};stroke-width:2"/>`;
  const thermo = (x, y, lvl, col = C.blue) => `<rect x="${x - 6}" y="${y}" width="12" height="80" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="${x - 3}" y="${y + 80 - lvl}" width="6" height="${lvl}" style="fill:${col}"/><circle cx="${x}" cy="${y + 86}" r="9" style="fill:${col}"/>`;

  // ---------- きほん（sktb-） ----------
  F['skating-basics'] = {
    alt: 'くつの したの ほそい きんぞくの はで、こおりの うえを すべる',
    svg: `${ice(150)}${skater(160, 148, 1)}
      ${cap('ほそい はで すべる')}`,
  };
  F['sktb-blade'] = {
    alt: 'いまの スケートは、くつを きんぞくの わくに ねじで とめ、かるくて ながくて うすい はが つく',
    svg: `${skate(80, 150, 2)}${T(150, 40, 'くつ', 'tx-s')}${T(160, 170, 'うすい は', 'tx-s')}
      ${cap('くつと うすい きんぞくの は')}`,
  };
  F['sktb-push'] = {
    alt: 'はの ふちが こおりに かかるので、あしで おして まえへ すすめる',
    svg: `${ice(140)}<path d="M60 170L140 150L220 170L300 150" style="fill:none;stroke:${ICED};stroke-width:2"/>${skater(170, 138, 0.9)}<path d="M200 130l40 14" style="stroke:${C.red};stroke-width:3.5;stroke-linecap:round" marker-end="url(#ah)"/>${A('M110 60H60')}
      ${T(85, 50, 'すすむ', 'tx-s')}${T(250, 118, 'おす', 'tx-s')}`,
  };
  F['sktb-ice'] = {
    alt: 'こおりの ひょうめんで、つながりの すくない みずの つぶが ちいさな たまの ように ころがる',
    svg: `<rect x="20" y="110" width="280" height="70" style="fill:${ICE}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => mol(40 + i * 30, 130, 8, '#8fb8d0')).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => mol(40 + i * 30, 158, 8, '#8fb8d0')).join('')}
      ${[0, 1, 2, 3].map(i => `${mol(60 + i * 64, 98, 9)}<path d="M${48 + i * 64} 80a12 12 0 0 1 24 0" style="fill:none;stroke:${C.red};stroke-width:2" marker-end="url(#ah)"/>`).join('')}
      ${T(160, 50, 'ころころ うごく つぶ', 'tx-s')}`,
  };
  F['sktb-temp'] = {
    alt: 'まいなす 7ど くらいで いちばん すべる。まいなす 100どでは ほとんど すべらない',
    svg: `${thermo(70, 40, 40)}${T(70, 150, 'マイナス7ど', 'tx-s')}${ok(70, 24, 12)}
      ${thermo(240, 40, 8, C.night)}${T(240, 150, 'マイナス100ど', 'tx-s')}${ng(240, 24, 12)}
      ${cap('すべりやすい おんど')}`,
  };
  F['sktb-speed'] = {
    alt: 'いまの スケートは じそく やく 18〜24キロ、ほねの スケートは じそく やく 4キロ',
    svg: `${bar(110, 60, 40, 28, BONED, 'ほね', '4キロ')}${bar(110, 110, 190, 28, MET, 'いま', '')}${T(205, 129, '18〜24キロ', 'tx-w')}
      ${cap('1じかんに すすむ きょり')}`,
  };
  F['sktb-energy'] = {
    alt: 'おなじ みちのりに つかう ちからは、いまの スケートなら ほねの スケートの 3わり くらい',
    svg: `${bar(110, 60, 180, 28, BONED, 'ほね', '')}${bar(110, 110, 52, 28, MET, 'いま', '3わり')}
      ${cap('つかう ちから')}`,
  };
  F['sktb-spin'] = {
    alt: 'はが よく すべるので、かたあしで たったまま なんかいも まわれる',
    svg: `${ice(150)}${skater(160, 148, 0.95, { armX: -10, armY: -100, armX2: 8, armY2: -102 })}<path d="M110 110A50 14 0 1 0 210 110" style="fill:none;stroke:${C.red};stroke-width:3" marker-end="url(#ah)"/>
      ${cap('かたあしで くるくる')}`,
  };
  F['sktb-japan'] = {
    alt: '1877ねん、さっぽろの がっこうで おしえた ブルックスが スケートを もってきた',
    svg: `<rect x="40" y="60" width="130" height="80" style="fill:#e9dcc6"/><path d="M30 60L105 26L180 60Z" style="fill:${C.red}"/><rect x="92" y="100" width="26" height="40" style="fill:${WOOD}"/>${adult(230, 54, 0.75, { shirt: C.night })}${skate(200, 166, 0.5)}
      ${yearTag(105, 168, '1877ねん')}`,
  };
  F['sktb-look'] = {
    alt: 'リンクの こおりに ついた はの あとを みる。まっすぐの せんと カーブの せん',
    svg: `${ice(40, 20, 280)}<path d="M40 70H280M40 90H260" style="stroke:${ICED};stroke-width:2.5"/><path d="M60 160Q120 100 200 150T300 120M50 130Q100 170 160 130" style="fill:none;stroke:${ICED};stroke-width:2.5"/>
      ${cap('まっすぐ？ カーブ？')}`,
  };

  // ---------- こおり（skti-） ----------
  F['skating-ice'] = {
    alt: 'こおりの ひょうめんで ころがる みずの つぶが、すべりやすさの もと',
    svg: `${ice(120)}${skate(110, 120, 1.4)}${[0, 1, 2, 3, 4].map(i => mol(80 + i * 40, 132, 6)).join('')}
      ${cap('つぶが ころがる')}`,
  };
  F['skti-joly'] = {
    alt: '1886ねん、ジョリーは はで おされた こおりが とけて みずが できると かんがえた',
    svg: `${ice(120)}${skate(110, 120, 1.4)}${A('M150 20V50')}<path d="M100 122H230" style="stroke:${C.water};stroke-width:5"/>
      ${T(250, 40, 'おすと とける？', 'tx-s')}${yearTag(70, 170, '1886ねん')}`,
  };
  F['skti-pressure'] = {
    alt: 'おして とかすには ありえないほど おおきな ちからが いる。とくに マイナス3.5どより さむいと むり',
    svg: `${ice(130)}${skate(110, 130, 1.4)}${[0, 1, 2].map(i => `<rect x="${130 + i * 4}" y="${20 + i * 16}" width="60" height="14" rx="3" style="fill:${C.brown}"/>`).join('')}${ng(250, 70, 18)}
      ${cap('ちからが たりない')}`,
  };
  F['skti-friction'] = {
    alt: 'すべる ときに こすれて でる ねつで、ひょうめんが とけると いう かんがえ',
    svg: `${ice(130)}${skate(130, 130, 1.4)}${A('M120 100H60')}${[0, 1, 2].map(i => `<path d="M${170 + i * 20} 126q6 -8 0 -16q-6 -8 0 -16" style="fill:none;stroke:${C.orange};stroke-width:3"/>`).join('')}
      ${cap('こすれて あたたまる？')}`,
  };
  F['skti-rolling'] = {
    alt: '3ぼんの てで つながった つぶは うごかない。2ほんだけの つぶは ちいさな たまの ように ころがる',
    svg: `<rect x="20" y="120" width="280" height="60" style="fill:${ICE}"/>
      ${mol(90, 110, 12, '#8fb8d0')}<path d="M90 110l-24 20M90 110l24 20M90 110v-26" style="stroke:${C.gray};stroke-width:3"/>${T(90, 70, 'て 3ぼん：うごかない', 'tx-s')}
      ${mol(230, 104, 12)}<path d="M230 104l-24 20M230 104l24 20" style="stroke:${C.gray};stroke-width:3"/><path d="M212 80a18 18 0 0 1 36 0" style="fill:none;stroke:${C.red};stroke-width:2.5" marker-end="url(#ah)"/>${T(230, 58, 'て 2ほん：ころがる', 'tx-s')}`,
  };
  F['skti-temp'] = {
    alt: 'マイナス7どで いちばん すべり、さむく なるほど すべりにくい。マイナス100どでは すべらない',
    svg: `<path d="M40 40V160H290" style="fill:none;stroke:${C.gray};stroke-width:2"/><path d="M50 90Q80 140 100 140Q140 140 280 50" style="fill:none;stroke:${C.red};stroke-width:3"/><circle cx="100" cy="140" r="5" style="fill:${C.red}"/>
      ${T(100, 178, 'マイナス7ど', 'tx-s')}${T(260, 178, 'マイナス100ど', 'tx-s')}${T(60, 30, 'すべりにくさ', 'tx-s', 'start')}`,
  };
  F['skti-soft'] = {
    alt: '0どちかくでは こおりが やわらかく、はが めりこんで かえって すべりにくい',
    svg: `${ice(120)}<path d="M80 120Q160 140 240 120" style="fill:#ffffff;stroke:${ICED};stroke-width:2"/>${skate(110, 128, 1.4)}
      ${T(160, 170, 'めりこむ', 'tx-s')}${cap('0どちかくは やわらかい')}`,
  };
  F['skti-debate'] = {
    alt: 'つよく おされる ところは つぶが うごきにくく、すべりにくい',
    svg: `<rect x="20" y="120" width="280" height="60" style="fill:${ICE}"/>${[0, 1, 2].map(i => mol(60 + i * 30, 110, 8)).join('')}<path d="M60 60H120" style="stroke:${MET};stroke-width:6"/>${T(90, 50, 'よわく おす', 'tx-s')}
      ${[0, 1, 2].map(i => mol(200 + i * 30, 112, 8, '#8fb8d0')).join('')}<path d="M230 80L216 100H244Z" style="fill:${MET}"/>${A('M230 40V70')}${T(230, 30, 'つよく おす', 'tx-s')}`,
  };
  F['skti-blade'] = {
    alt: 'はは ふちで こおりを つかんで けり、ほかの ところは すべらせる。こおりの みずの でき方は まだ ぎろんが ある',
    svg: `${ice(140)}${skate(90, 140, 1.6)}${say(200, 40, 100, 34, 'まだ なぞ', 230, 90)}
      ${cap('ふちで つかみ、すべる')}`,
  };
  F['skti-look'] = {
    alt: 'れいとうこから だした ばかりの こおりと、すこし おいた こおりを おさらの うえで そっと おす',
    svg: `<ellipse cx="90" cy="130" rx="60" ry="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="70" y="96" width="40" height="30" rx="4" style="fill:${ICE};stroke:${ICED};stroke-width:2"/>${T(90, 170, 'でたばかり', 'tx-s')}
      <ellipse cx="230" cy="130" rx="60" ry="14" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="210" y="96" width="40" height="30" rx="4" style="fill:${ICE};stroke:${ICED};stroke-width:2"/><ellipse cx="230" cy="128" rx="30" ry="4" style="fill:#bcdbe6"/>${T(230, 170, 'すこし おいた', 'tx-s')}
      ${cap('どっちが すべる？')}`,
  };

  // ---------- は（sktl-） ----------
  F['skating-blade'] = {
    alt: 'ほねの スケートから、きの だいに きんぞくの は、そして いまの うすい はへ',
    svg: `${boneSkate(30, 120, 0.9)}${A('M106 108H120')}${woodSkate(132, 120, 0.9)}${A('M206 108H220')}${skate(228, 120, 0.9)}
      ${T(60, 150, 'ほね', 'tx-s')}${T(164, 150, 'きと きんぞく', 'tx-s')}${T(262, 150, 'いま', 'tx-s')}
      ${cap('は の うつりかわり')}`,
  };
  F['sktl-bone'] = {
    alt: 'いちばん ふるい スケートは うまの あしの ほね。そこを たいらに けずり、はも ふちも ない',
    svg: `${boneSkate(80, 120, 2.2)}
      ${cap('うまの あしの ほね')}`,
  };
  F['sktl-stick'] = {
    alt: 'ほねの スケートでは、ひざを すこし まげて たち、つえで こおりを ついて すすんだ',
    svg: `${ice(150)}<g transform="translate(150 146)"><path d="M0 -60L-6 -30L-10 0M-6 -30L8 -2" style="fill:none;stroke:${C.pants};stroke-width:7;stroke-linecap:round"/><path d="M0 -60L-2 -96" style="stroke:${C.brown};stroke-width:16;stroke-linecap:round"/><circle cx="0" cy="-112" r="11" style="fill:${C.skin}"/><path d="M-2 -88L30 -66" style="stroke:${C.skin};stroke-width:5;stroke-linecap:round"/><path d="M34 -90L64 4" style="stroke:#5b4636;stroke-width:4;stroke-linecap:round"/></g>${A('M120 60H70')}
      ${cap('つえで ついて すすむ')}`,
  };
  F['sktl-metal'] = {
    alt: '13せいきごろ、きの だいの したに きんぞくの はを つけた。14せいきには オランダで いちばん つかわれた',
    svg: `${woodSkate(90, 130, 2)}${yearTag(160, 40, '1200〜1300ねんだい')}
      ${cap('きの だいに きんぞくの は')}`,
  };
  F['sktl-edge'] = {
    alt: 'はの ふちが こおりに かかるので、あしの つよい きんにくで けれる',
    svg: `${ice(120)}<rect x="146" y="40" width="28" height="70" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 110L150 132" style="stroke:${MET};stroke-width:5"/><circle cx="148" cy="134" r="12" style="fill:none;stroke:${C.red};stroke-width:2.5"/><path d="M190 80l50 20" style="stroke:${C.red};stroke-width:3.5;stroke-linecap:round" marker-end="url(#ah)"/>
      ${T(90, 170, 'ふちが かかる', 'tx-s')}${T(260, 70, 'けれる', 'tx-s')}`,
  };
  F['sktl-length'] = {
    alt: '15〜18せいきは かるく はが みじかめ、18せいきに はが ながく、19せいきから くつと はが ひとつに',
    svg: `${woodSkate(30, 80, 0.7)}${T(56, 100, '1500ごろ', 'tx-s')}
      <g transform="translate(130 80) scale(0.7)"><rect x="0" y="-18" width="72" height="12" rx="3" style="fill:${WOOD}"/><path d="M-18 -4H86" style="stroke:${MET};stroke-width:4;stroke-linecap:round"/></g>${T(160, 100, '1700ごろ', 'tx-s')}
      ${skate(232, 80, 0.8)}${T(264, 100, '1800ごろ〜', 'tx-s')}
      ${cap('かるく、ながく、うすく')}`,
  };
  F['sktl-klap'] = {
    alt: 'クラップスケートは、けるときに かかとが はから はなれる。1891ねんに とっきょ、1990ねんだいから きょうぎで',
    svg: `<g transform="translate(110 130) scale(1.8)"><path d="M70 -4L4 -4" style="stroke:${MET};stroke-width:2.5;stroke-linecap:round"/><g transform="rotate(-18 66 -8)"><path d="M4 -46V-12H66Q78 -12 78 -20Q78 -28 60 -30L34 -34V-46Z" style="fill:${BOOT};stroke:${C.gray};stroke-width:1.5"/></g><circle cx="66" cy="-8" r="3" style="fill:${C.red}"/></g>
      ${T(250, 160, 'ちょうつがい', 'tx-s')}${yearTag(80, 40, '1891ねん')}`,
  };
  F['sktl-compare'] = {
    alt: 'じだいごとの はやさ：ほね やく 4キロ、1200ねんごろ 10キロ、1400ねんごろ 15キロ、いま 24キロ（じそく、はやく すべったとき）',
    svg: `${bar(110, 34, 28, 22, BONED, 'ほね', '4')}${bar(110, 70, 70, 22, WOOD, '1200ごろ', '10')}${bar(110, 106, 104, 22, '#8a6440', '1400ごろ', '15')}${bar(110, 142, 168, 22, MET, 'いま', '24')}
      ${cap('じそく なんキロ？')}`,
  };
  F['sktl-four'] = {
    alt: 'おなじ ちからを だしたとき、いまの スケートは ほねの スケートの やく 4ばい はやい',
    svg: `${boneSkate(40, 80, 0.8)}${A('M110 70H140')}${T(250, 76, 'ほね', 'tx-s')}
      ${skate(40, 150, 0.8)}<path d="M110 140H280" style="stroke:${C.red};stroke-width:3.5;stroke-linecap:round" marker-end="url(#ah)"/>${T(250, 128, 'いま：4ばい', 'tx-s')}`,
  };
  F['sktl-look'] = {
    alt: 'フィギュアの はと スピードの はを みくらべる。どちらが ながいか、まえの はしの かたちは',
    svg: `${skate(40, 90, 1.1)}${T(90, 110, 'フィギュア', 'tx-s')}
      ${skate(180, 90, 1.1, { boot: C.night, thin: true })}${T(160, 60, '？', 'tx-b')}${T(225, 110, 'スピード', 'tx-s')}
      ${cap('ながさと はしを くらべる')}`,
  };

  // ---------- スピン（skts-） ----------
  F['skts-far'] = {
    alt: 'うえから みると、てを ひろげれば おおきな まる、よせれば ちいさな まるを かく',
    svg: `${topSpin(85, 92, 56, { path: true })}${T(85, 176, 'ひろげる', 'tx-s')}${topSpin(240, 92, 22, { path: true })}${T(240, 176, 'よせる', 'tx-s')}`,
  };
  F['skts-keep'] = {
    alt: 'まわりにくさ × まわる はやさ ＝ まわる いきおい。いきおいは そのまま なので、まわりにくさが へると はやく なる',
    svg: `${bar(60, 50, 160, 26, C.blue, '', '')}${T(140, 68, 'まわりにくさ', 'tx-w')}${bar(60, 84, 40, 26, C.red, '', '')}${T(130, 102, 'はやさ', 'tx-s')}
      ${bar(60, 126, 40, 26, C.blue, '', '')}${bar(60, 156, 160, 26, C.red, '', '')}${T(140, 174, 'はやさ', 'tx-w')}${T(270, 80, 'ひろげる', 'tx-s')}${T(270, 156, 'よせる', 'tx-s')}`,
  };
  F['skts-calc'] = {
    alt: 'けいさんの れい：1びょうに 0.8かい まわって いたのが、うでを よせると 1びょうに 5.16かい',
    svg: `${topSpin(85, 90, 50)}${spinArrow(85, 90, 64, 2)}${T(85, 176, '1びょうに 0.8かい', 'tx-s')}
      ${topSpin(240, 90, 18)}${[30, 40, 50].map(r => spinArrow(240, 90, r, 2.5)).join('')}${T(240, 176, '1びょうに 5.16かい', 'tx-s')}`,
  };
  F['skts-energy'] = {
    alt: 'まわる エネルギーが ふえた ぶんは、うでを ひきよせる きんにくの しごとから くる',
    svg: `${topSpin(110, 96, 26)}${redA2('M190 96H140')}${redA2('M30 96H80')}${T(250, 100, 'きんにくで', 'tx-s')}${T(250, 116, 'ひきよせる', 'tx-s')}${cap('ひきよせる ちから')}`,
  };
  F['skts-ice'] = {
    alt: 'こおりと はの あいだの まさつが ちいさいので、まわる いきおいが ながく のこる',
    svg: `${ice(140)}<path d="M150 140V100" style="stroke:${C.pants};stroke-width:7"/>${skate(118, 146, 0.8)}<path d="M100 140A60 14 0 1 0 220 140" style="fill:none;stroke:${C.red};stroke-width:3" marker-end="url(#ah)"/>
      ${cap('つるつるだから まわりつづける')}`,
  };
  F['skts-chair'] = {
    alt: 'かいてんいすで うでを ひろげると ゆっくり、ひきよせると はやく まわる。ペットボトルを もつと よく わかる',
    svg: `<rect x="130" y="110" width="60" height="12" rx="4" style="fill:${C.gray}"/><path d="M160 122V160M130 166H190" style="stroke:${C.gray};stroke-width:5"/>${kid(160, 36, 0.9)}<path d="M138 70H70M182 70H250" style="stroke:${C.skin};stroke-width:5;stroke-linecap:round"/><rect x="56" y="54" width="14" height="32" rx="4" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/><rect x="250" y="54" width="14" height="32" rx="4" style="fill:${C.waterL};stroke:${C.blue};stroke-width:2"/>
      ${cap('かいてんいすでも おなじ')}`,
  };
  F['skts-diver'] = {
    alt: 'とびこみの せんしゅは、からだを まるめて はやく まわり、みずに はいる まえに のばして ゆっくりに する',
    svg: `<rect x="0" y="160" width="320" height="40" style="fill:${C.waterL}"/><circle cx="90" cy="80" r="22" style="fill:${C.blue}"/><circle cx="90" cy="62" r="9" style="fill:${C.skin}"/>${spinArrow(90, 80, 34, 2.5)}${T(90, 136, 'まるめる：はやい', 'tx-s')}
      <path d="M230 40L230 140" style="stroke:${C.blue};stroke-width:12;stroke-linecap:round"/><circle cx="230" cy="150" r="8" style="fill:${C.skin}"/>${T(270, 70, 'のばす', 'tx-s')}`,
  };
  F['skts-swing'] = {
    alt: 'ブランコの たちこぎで いちばん したで たつと、おもさの まんなかが つりさげた てんに ちかづく。スピンで うでを よせるのと おなじ',
    svg: `<path d="M40 20H180" style="stroke:#5b4636;stroke-width:5"/><path d="M80 20L110 140M140 20L110 140" style="stroke:${C.gray};stroke-width:2"/>${kid(110, 70, 0.8)}<circle cx="110" cy="100" r="5" style="fill:${C.yellow};stroke:#a67c1c;stroke-width:2"/>${A('M110 96V60')}
      ${topSpin(250, 100, 18)}${spinArrow(250, 100, 34, 2.5)}${T(250, 160, 'スピン', 'tx-s')}
      ${cap('じくに ちかづけると はやく')}`,
  };
  F['skts-look'] = {
    alt: 'えいぞうで、うでを ひろげた ときと よせた ときに、おなじ びょうすうで かおが なんかい こちらを むくか かぞえる',
    svg: `<rect x="40" y="30" width="240" height="130" rx="10" style="fill:${C.night}"/>${topSpin(120, 95, 46)}${topSpin(220, 95, 18)}${clock(270, 50, 14, 0, 10)}
      ${cap('なんかい こっちを むく？')}`,
  };
  function redA2(d) { return `<path d="${d}" style="fill:none;stroke:${C.red};stroke-width:3.5;stroke-linecap:round" marker-end="url(#ah)"/>`; }

  // ---------- れきし（skth-） ----------
  F['skating-history'] = {
    alt: 'ほねの スケート、オランダの きんぞくの は、いまの スケート、にほんの げたスケート',
    svg: `<path d="M30 110H290" style="stroke:${C.gray};stroke-width:3"/>${[[60, 'ほね'], [130, 'オランダ'], [200, 'いま'], [270, 'げた']].map(([x, s]) => `<circle cx="${x}" cy="110" r="8" style="fill:${C.blue}"/>${T(x, 140, s, 'tx-s')}`).join('')}
      ${cap('みずうみを わたる どうぐから')}`,
  };
  F['skth-finland'] = {
    alt: 'みずうみの おおい ところでは、まいにちの いどうで なんども こおった みずうみを わたる',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:#eef4f2"/>${lake(80, 70, 50, 24)}${lake(210, 60, 60, 22)}${lake(130, 140, 70, 26)}${lake(270, 140, 36, 18)}<path d="M20 30Q80 70 140 60T220 130T300 170" style="fill:none;stroke:${C.red};stroke-width:2.5;stroke-dasharray:6 5"/>
      ${cap('こおった みずうみを わたる')}`,
  };
  F['skth-bone'] = {
    alt: 'ほねの スケートで、ふゆの いどうに つかう ちからが フィンランドでは 1わり へった',
    svg: `${ice(140)}${boneSkate(60, 160, 1.4)}${bar(200, 50, 90, 20, C.gray, 'まえ', '')}${bar(200, 80, 81, 20, C.blue, 'ほね', '')}${T(250, 122, '1わり へる', 'tx-s')}`,
  };
  F['skth-stick'] = {
    alt: 'ほねの スケートでは つえで ついて すすみ、まがるのが むずかしかった',
    svg: `${ice(140)}<path d="M40 160H200" style="stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/><path d="M200 160Q250 160 260 110" style="fill:none;stroke:${C.gray};stroke-width:3;stroke-dasharray:6 4"/>${ng(270, 90, 12)}<path d="M120 60L150 150" style="stroke:#5b4636;stroke-width:4;stroke-linecap:round"/>
      ${T(70, 100, 'まっすぐは かんたん', 'tx-s')}${cap('まがるのが むずかしい')}`,
  };
  F['skth-dutch'] = {
    alt: '13〜14せいき、オランダで きんぞくの はの スケートが ひろまり、ふゆの おもな のりものに なった',
    svg: `${ice(130)}<path d="M200 130V60l20 -20l20 20V130Z" style="fill:${C.brown}"/><path d="M220 60l-40 -30M220 60l40 -30M220 60l-30 40M220 60l30 40" style="stroke:#5b4636;stroke-width:4"/>${woodSkate(50, 160, 1.2)}
      ${yearTag(110, 40, '1200〜1300ねんだい')}`,
  };
  F['skth-england'] = {
    alt: '1660ねんごろ、オランダに いた ひとたちが イギリスへ スケートを もちかえった',
    svg: `${chip(80, 90, 'オランダ', C.orange, 40)}${A('M130 90H190')}${chip(240, 90, 'イギリス', C.red, 40, 'tx-w')}${yearTag(160, 160, '1660ねんごろ')}`,
  };
  F['skth-modern'] = {
    alt: '19せいきから くつと はが ひとつに。1891ねんに クラップスケートの とっきょ',
    svg: `${skate(60, 130, 1.3)}${yearTag(110, 170, '1800ねんだい')}${T(240, 90, 'くつと はが', 'tx-s')}${T(240, 108, 'ひとつに', 'tx-s')}`,
  };
  F['skth-1877'] = {
    alt: '1877ねん、さっぽろのうがっこうの ブルックスが スケートを もちこんだ',
    svg: `<rect x="40" y="70" width="120" height="80" style="fill:#e9dcc6"/><path d="M30 70L100 40L170 70Z" style="fill:${C.red}"/><rect x="88" y="110" width="24" height="40" style="fill:${WOOD}"/><rect x="92" y="20" width="16" height="30" style="fill:${C.red}"/>${adult(240, 60, 0.75, { shirt: C.night })}
      ${yearTag(100, 176, '1877ねん')}`,
  };
  F['skth-suwa'] = {
    alt: '1902ねん、ながのけんの すわこで たなかきょうだいが はじめて スケートを した',
    svg: `${lake(160, 120, 130, 40)}<path d="M20 90L70 40L110 80L150 30L200 80L240 50L300 90" style="fill:none;stroke:${C.green};stroke-width:3"/>${kid(130, 70, 0.6)}${kid(180, 70, 0.6, { shirt: C.green })}
      ${yearTag(160, 180, '1902ねん すわこ')}`,
  };
  F['skth-geta'] = {
    alt: 'げたに はを つけた やすい げたスケートで、スケートが いっきに ひろまった',
    svg: `${geta(70, 120, 2.4)}
      ${cap('げたに はを つけた')}`,
  };
  F['skth-rink'] = {
    alt: '1907ねんごろ、たんぼに みずを はって こおらせた たんぼリンクが できた',
    svg: `<rect x="20" y="80" width="280" height="90" style="fill:${ICE};stroke:#8a9a6a;stroke-width:6"/><path d="M160 80V170M20 125H300" style="stroke:#8a9a6a;stroke-width:4"/>${kid(90, 70, 0.55)}${kid(220, 90, 0.55, { shirt: C.red })}
      ${yearTag(160, 50, '1907ねんごろ')}`,
  };
  F['skth-table'] = {
    alt: 'スケートの ねんぴょう：ほね → オランダの きんぞくの は → くつと はが ひとつに → 1877 にほんへ → 1902 すわこ',
    svg: `<path d="M20 110H300" style="stroke:${C.gray};stroke-width:3"/>${[[40, 'むかし', 'ほね'], [100, '1300', 'オランダ'], [160, '1800', 'くつと は'], [220, '1877', 'にほんへ'], [280, '1902', 'すわこ']].map(([x, y, s]) => `<circle cx="${x}" cy="110" r="7" style="fill:${C.blue}"/>${T(x, 90, y, 'tx-s')}${T(x, 136, s, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの スケートに')}`,
  };
  F['skth-look'] = {
    alt: 'かしぐつの はと、げたスケートの はを くらべる。はの ながさと とめかた',
    svg: `${skate(30, 110, 1.1)}${geta(190, 110, 1.1)}${T(80, 140, 'かしぐつ', 'tx-s')}${T(230, 140, 'げたスケート', 'tx-s')}
      ${cap('はの ながさと とめかた')}`,
  };

  // ---------- ことば（sktw-） ----------
  F['skating-words'] = {
    alt: 'スケートは オランダの ことば schaats から えいごの skate を へて きた',
    svg: `${chip(60, 90, 'schaats', C.orange, 40)}${A('M106 90H124')}${chip(170, 90, 'skate', METL, 40)}${A('M216 90H234')}${chip(275, 90, 'スケート', C.pale, 38)}
      ${cap('オランダ → イギリス → にほん')}`,
  };
  F['sktw-schaats'] = {
    alt: 'オランダごの schaats（スハーツ）、ふくすうは schaatsen。ちゅうせいの schaetse から',
    svg: `${T(160, 70, 'schaats', 'tx-b')}${T(160, 92, 'スハーツ', 'tx-s')}${A('M160 104V124')}${T(160, 150, 'schaetse（むかし）', 'tx-s')}`,
  };
  F['sktw-plural'] = {
    alt: 'schaats を 2つの かたちと まちがえて、s を とった skate が 1つの かたちに なった',
    svg: `${T(90, 70, 'schaats', 'tx-b')}${T(90, 94, '1つ なのに', 'tx-s')}${T(90, 110, '「2つ」と おもった', 'tx-s')}${A('M160 84H190')}
      ${skate(210, 110, 0.6)}${T(250, 140, 'skate', 'tx-b')}${T(250, 160, '1つ', 'tx-s')}`,
  };
  F['sktw-stilt'] = {
    alt: 'もとは ふるい きたフランスの escache「たけうま」かも しれない',
    svg: `<path d="M120 40V170M200 40V170" style="stroke:${WOOD};stroke-width:6;stroke-linecap:round"/><path d="M112 130h12M192 130h12" style="stroke:#5b4636;stroke-width:5"/>${T(160, 30, 'escache', 'tx-s')}
      ${cap('たけうま？')}`,
  };
  F['sktw-leg'] = {
    alt: 'べつの せつでは「すね」と かんけい。むかしの スケートは あしの ほねで できて いた',
    svg: `<path d="M110 30V140Q110 160 130 160H170" style="fill:none;stroke:${C.skin};stroke-width:22;stroke-linecap:round"/>${boneSkate(100, 186 - 4, 1)}${T(240, 80, 'すね？', 'tx-b')}`,
  };
  F['sktw-england'] = {
    alt: 'イギリスでは そのまえ scrick-shoe と よんだ。1660ねんごろ skate が はいった',
    svg: `${chip(90, 90, 'scrick-shoe', C.grayL, 46)}${A('M140 90H170')}${chip(230, 90, 'skate', METL, 40)}${T(90, 150, '1650ねんだい', 'tx-s')}${T(230, 150, '1660ねんだい', 'tx-s')}`,
  };
  F['sktw-fish'] = {
    alt: 'さかなの エイも えいごで skate。でも べつの ことばで スケートとは かんけい ない',
    svg: `<path d="M160 50L250 100L160 130L70 100Z" style="fill:#c9b29a"/><path d="M160 130Q170 170 150 190" style="fill:none;stroke:#c9b29a;stroke-width:4"/><circle cx="145" cy="90" r="3" class="coal"/><circle cx="175" cy="90" r="3" class="coal"/>${T(270, 60, 'skate', 'tx-s')}`,
  };
  F['sktw-hyokatsu'] = {
    alt: 'たいしょうじだいの すわの たいかいは「ぜんこく ひょうかつ たいかい」',
    svg: `<rect x="80" y="50" width="160" height="80" rx="8" style="fill:#f7efd9"/>${T(160, 98, '氷滑', 'tx-b')}${T(160, 160, 'ひょうかつ', 'tx-s')}`,
  };
  F['sktw-roller'] = {
    alt: 'ローラースケートは 1876ねんには つかわれて いた',
    svg: `<g transform="translate(100 120) scale(1.6)"><path d="M4 -46V-12H66Q78 -12 78 -20Q78 -28 60 -30L34 -34V-46Z" style="fill:${BOOT};stroke:${C.gray};stroke-width:1.5"/><circle cx="14" cy="-4" r="6" style="fill:${C.red}"/><circle cx="60" cy="-4" r="6" style="fill:${C.red}"/></g>${yearTag(160, 176, '1876ねん')}`,
  };
  F['sktw-look'] = {
    alt: 'えいごの じしょで skate を ひいて、スケートと エイが おなじ みだしか べつか みる',
    svg: `<rect x="70" y="40" width="180" height="120" rx="6" style="fill:#f7efd9;stroke:${C.gray};stroke-width:2"/><path d="M160 40V160" style="stroke:${C.gray};stroke-width:2"/>${T(115, 80, 'skate', 'tx')}${T(205, 80, '？', 'tx-b')}${skate(90, 130, 0.5)}<path d="M205 100L225 115L205 125L185 115Z" style="fill:#c9b29a"/>
      ${cap('みだしは いくつ？')}`,
  };
})();
