// はち（ことば・ダンス）: 「はち」は こじきから、すがる、ミチハチ、はちみつ、クマンバチ、アシナガバチ、ことわざ、ドローン、おうさまから じょおうへ / ミツバチの ダンス（まるい ダンス、8のじ ダンス、むきは たいよう、ながさは きょり、くらやみ、へんこう、フォン・フリッシュ、はんろん、レーダー、ならう）。
// 1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const HONEY = '#e5b844', WAX = '#f0e2b0';
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const bee = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) rotate(${o.rot || 0}) scale(${o.flip ? -s : s} ${s})">
      <path class="ln thin" d="M-6 6l-4 9M0 7l0 10M6 6l5 9"/>
      <ellipse class="glass" cx="-2" cy="-12" rx="11" ry="6" transform="rotate(-25 -2 -12)" opacity=".9"/><ellipse class="ln thin" cx="-2" cy="-12" rx="11" ry="6" transform="rotate(-25 -2 -12)"/>
      <ellipse class="glass" cx="6" cy="-11" rx="9" ry="5" transform="rotate(-8 6 -11)" opacity=".9"/><ellipse class="ln thin" cx="6" cy="-11" rx="9" ry="5" transform="rotate(-8 6 -11)"/>
      <ellipse style="fill:${HONEY}" cx="16" cy="2" rx="13" ry="${o.drone ? 10 : 9}"/>
      <path d="M12 -6.5v17M19 -6v16" style="stroke:#33322e;stroke-width:3.2"/>
      <ellipse class="ln thin" cx="16" cy="2" rx="13" ry="${o.drone ? 10 : 9}"/>
      <ellipse class="brown" cx="0" cy="0" rx="8" ry="7"/><ellipse class="ln thin" cx="0" cy="0" rx="8" ry="7"/>
      <circle class="coal" cx="-12" cy="0" r="${o.drone ? 7.5 : 6}"/>
      ${o.dot ? `<circle class="${o.dot}" cx="2" cy="-4" r="4"/>` : ''}
      <path class="ln thin" d="M-15 -5l-5 -8M-13 -6l-1 -9"/></g>`;
  const wasp = (x, y, s = 1, legs = false, cls = 'yellow', waist = 6) => `<g transform="translate(${x} ${y}) scale(${s})">
      ${legs ? '<path class="ln thin" d="M-4 6l-6 26M2 6l2 30M8 6l10 26"/>' : '<path class="ln thin" d="M-4 6l-4 9M2 7v10M8 6l4 9"/>'}
      <ellipse class="glass" cx="2" cy="-12" rx="13" ry="5" transform="rotate(-15 2 -12)" opacity=".9"/><ellipse class="ln thin" cx="2" cy="-12" rx="13" ry="5" transform="rotate(-15 2 -12)"/>
      <ellipse class="${cls}" cx="${24 + waist}" cy="4" rx="14" ry="8"/><path d="M${20 + waist} -3v14M${27 + waist} -3v14" style="stroke:#33322e;stroke-width:3"/><ellipse class="ln thin" cx="${24 + waist}" cy="4" rx="14" ry="8"/>
      <path class="ln thin" d="M10 2h${waist + 2}"/>
      <ellipse class="${cls === 'yellow' ? 'brown' : cls}" cx="2" cy="0" rx="9" ry="6"/><ellipse class="ln thin" cx="2" cy="0" rx="9" ry="6"/>
      <circle class="${cls}" cx="-11" cy="0" r="6"/><circle class="ln thin" cx="-11" cy="0" r="6"/><circle class="coal" cx="-13" cy="-1" r="2.4"/>
      <path class="ln thin" d="M-14 -5l-5 -8M-12 -6l-1 -9"/></g>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const big = (x, y, s, size = 44, c = 'tx-b') => T(x, y, s, c).replace(`class="${c}"`, `class="${c}" style="font-size:${size}px"`);
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-60" r="12"/><circle class="ln thin" cx="0" cy="-60" r="12"/>
    <path class="${cls}" d="M-13 -46h26l4 38h-34Z"/><path class="ln thin" d="M-13 -46h26l4 38h-34Z"/>
    <path class="ln thin" d="M-7 -8v28M7 -8v28"/></g>`;

  // ================= ことば =================
  F['bee-words'] = {
    alt: '「はち」と いう ことばは 1300ねんほど まえの こじきに もう でて くる。ミツバチは むかし「ミチハチ」と よばれた',
    box: '0 0 320 190',
    svg: `
      ${bee(90, 96, 2)}
      ${card(170, 40, 130, 40)}${T(235, 66, 'はち', 'tx')}
      ${card(170, 96, 130, 40)}${T(235, 122, 'ミチハチ', 'tx')}
      ${T(235, 160, 'むかしの よびかた', 'tx-s')}`,
  };

  F['bwd-kojiki'] = {
    alt: 'こじき（712ねん）には、おおくにぬしの かみが むかでと はちの いる へやに いれられた はなしが あり、「はち」が でて くる',
    box: '0 0 320 190',
    svg: `
      <rect class="brown" x="60" y="40" width="200" height="110" rx="4" opacity=".35"/><rect class="ln thin" x="60" y="40" width="200" height="110" rx="4"/>
      <path class="ln" style="stroke:#8a4b2a;stroke-width:4" d="M90 120q20-14 40 0t40 0"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path class="ln thin" d="M${94 + i * 10} ${118 - (i % 2) * 4}l-2 8"/>`).join('')}
      ${bee(200, 80, 0.8)}${bee(230, 110, 0.7)}${bee(160, 66, 0.6)}
      ${T(160, 30, 'こじき（712ねん）', 'tx')}${T(160, 176, 'むかでと はちの へや', 'tx-s')}`,
  };

  F['bwd-sugaru'] = {
    alt: 'まんようしゅうには、こしの ほそい ジガバチが「すがる」と いう なまえで でて くる',
    box: '0 0 320 170',
    svg: `
      ${wasp(110, 80, 1.8, false, 'coal', 18)}
      ${T(250, 76, 'すがる', 'tx-b')}${T(250, 100, '（ジガバチ）', 'tx-s')}
      ${T(160, 156, 'まんようしゅうの なまえ', 'tx-s')}`,
  };

  F['bwd-kanji'] = {
    alt: 'かんじの「蜂」は、むしへんと おとを あらわす ぶぶんを くみあわせた じ。じつうは、おとの ぶぶんは ハチが むれて とぶ ときの おとを うつした もの、と かいて いる',
    box: '0 0 320 180',
    svg: `
      ${big(70, 112, '蜂', 64)}
      ${T(140, 104, '＝', 'tx-b')}
      ${card(170, 50, 56, 70)}${card(240, 50, 56, 70, 'yellow')}
      ${big(198, 98, '虫', 34)}${big(268, 98, '夆', 34, 'tx-k')}
      ${T(198, 144, 'むし', 'tx-s')}${T(268, 144, 'おと「ほう」', 'tx-s')}
      ${T(160, 172, 'むれて とぶ おと？', 'tx-s')}`,
  };

  F['bwd-michihachi'] = {
    alt: 'ミツバチは、にほんしょき（720ねん）では「ミチハチ」。「みつばち」の かきかたは 1649ねんの きょうかに みえる',
    box: '0 0 320 170',
    svg: `
      ${card(20, 50, 120, 56)}${T(80, 84, 'ミチハチ', 'tx')}
      ${A('M148 78h28')}
      ${card(184, 50, 120, 56, 'yellow')}${T(244, 84, 'みつばち', 'tx-k')}
      ${T(80, 130, '720ねん にほんしょき', 'tx-s')}${T(244, 130, '1649ねん', 'tx-s')}`,
  };

  F['bwd-hachimitsu'] = {
    alt: '「はちみつ」と いう ことばは、1670ねんごろの じしょ「かいせいぞうほ たしきへん」に みえる',
    box: '0 0 320 180',
    svg: `
      <rect class="yellow" x="110" y="56" width="100" height="100" rx="16"/><rect class="ln thin" x="110" y="56" width="100" height="100" rx="16"/>
      <rect class="brown" x="124" y="38" width="72" height="22" rx="4"/>
      <rect class="white" x="126" y="88" width="68" height="34" rx="3"/>${T(160, 110, 'はちみつ', 'tx-k')}
      ${T(160, 176, '1670ねんごろの じしょに', 'tx-s')}`,
  };

  F['bwd-kuma'] = {
    alt: 'スズメバチは、むかしから クマンバチ、やまばち、おおばちとも よばれた。いま クマバチと いうと、くろい からだで むねに きいろい けが はえた べつの ハチを さす ことが おおい',
    box: '0 0 320 200',
    svg: `
      ${wasp(70, 80, 1.5, false, 'orange')}
      <g transform="translate(236 84)"><ellipse class="coal" cx="12" cy="2" rx="22" ry="16"/><circle class="yellow" cx="-10" cy="0" r="14"/><circle class="coal" cx="-26" cy="0" r="9"/>
        <ellipse class="glass" cx="-4" cy="-18" rx="16" ry="7" transform="rotate(-20 -4 -18)" opacity=".8"/><path class="ln thin" d="M-14 12l-6 10M-6 14l0 12M4 14l6 10"/></g>
      ${T(90, 136, 'スズメバチ', 'tx')}${T(90, 156, '（むかしは クマンバチとも）', 'tx-s')}
      ${T(236, 136, 'クマバチ', 'tx')}${T(236, 156, '（くろくて まるい）', 'tx-s')}
      ${T(160, 190, 'おなじ なまえで べつの ハチ', 'tx-s')}`,
  };

  F['bwd-ashinaga'] = {
    alt: 'アシナガバチは、あしが ながく、とぶ ときに あしを したに さげて いる ハチ',
    box: '0 0 320 180',
    svg: `
      ${wasp(130, 70, 2, true)}
      ${T(262, 70, 'あしが ながい', 'tx-s')}${T(262, 134, 'さげて とぶ', 'tx-s')}${A('M228 130h-58')}`,
  };

  F['bwd-sayings'] = {
    alt: 'ハチの ことわざ。はちの すを つついたよう＝おおさわぎ。なきっつらに はち＝わるい ことが かさなる。あぶはち とらず＝ふたつ ねらって どちらも とれない',
    box: '0 0 320 230',
    svg: `
      ${[['はちの すを つついたよう', 'おおさわぎ'], ['なきっつらに はち', 'わるい ことが かさなる'], ['あぶはち とらず', 'どちらも とれない']].map(([a, b], i) => `
        ${card(10, 14 + i * 72, 300, 62)}${T(24, 40 + i * 72, a, 'tx', 'start')}${T(24, 62 + i * 72, '→ ' + b, 'tx-s', 'start')}${bee(282, 46 + i * 72, 0.6)}`).join('')}`,
  };

  F['bwd-sayings-old'] = window.AHA_TIMELINE([
    { y: '1797', t: 'なきっつらに はち', t2: 'ことわざの ほん「げんえん」' },
    { y: '1836', t: 'あぶはち とらず', t2: 'にんじょうぼんに でて くる' },
    { y: '1917', t: 'はちの すを やぶったよう', t2: 'あくたがわ りゅうのすけ' },
  ], 'ことわざの ふるい れい。1797ねん なきっつらに はち、1836ねんごろ あぶはち とらず、1917ねん あくたがわ りゅうのすけの「はちの すを やぶったような そうどう」');

  F['bwd-drone'] = {
    alt: 'えいごの ドローンは、もとは オスの ミツバチの こと。1520ねんだいには「なまけもの」、1946ねんには「むじんの ひこうき」の いみに なった',
    box: '0 0 320 190',
    svg: `
      ${bee(80, 90, 1.8, { drone: true })}
      ${A('M140 90h30')}
      <g transform="translate(240 90)"><rect class="gray" x="-20" y="-8" width="40" height="16" rx="6"/><rect class="ln thin" x="-20" y="-8" width="40" height="16" rx="6"/>
        ${[[-40, -20], [40, -20], [-40, 20], [40, 20]].map(([x, y]) => `<path class="ln thin" d="M${x * 0.5} ${y * 0.4}L${x} ${y}"/><ellipse cx="${x}" cy="${y}" rx="16" ry="4" style="fill:#cde2e8;stroke:#8c979b"/>`).join('')}</g>
      ${T(80, 150, 'オスバチ', 'tx-s')}${T(240, 150, 'むじんの ひこうき', 'tx-s')}
      ${T(160, 180, 'どちらも ドローン', 'tx')}`,
  };

  F['bwd-king'] = {
    alt: 'むかしの イギリスでは、すの かしらは「おうさま」と かんがえられて いた（1568ねんの ほん）。1609ねん、チャールズ・バトラーが じょおうで ある ことを たしかめた',
    box: '0 0 320 190',
    svg: `
      <path class="yellow" d="M58 52l10 16 12-20 12 20 10-16v26H58Z"/><path class="ln thin" d="M58 52l10 16 12-20 12 20 10-16v26H58Z"/>
      ${bee(80, 110, 1.3)}${T(80, 160, '1568 おうさま？', 'tx-s')}
      ${A('M140 100h30')}
      <path class="pink" d="M218 52l10 16 12-20 12 20 10-16v26h-44Z"/><path class="ln thin" d="M218 52l10 16 12-20 12 20 10-16v26h-44Z"/>
      ${bee(236, 110, 1.3)}${T(240, 160, '1609 じょおう', 'tx-s')}
      ${T(160, 184, 'バトラーが たしかめた', 'tx-s')}`,
  };

  F['bwd-look'] = {
    alt: 'ずかんや しゃしんで、スズメバチと クマバチを ならべて、いろと かたちを くらべる。なまえが にて いても ちがう ハチ',
    box: '0 0 320 190',
    svg: `
      ${card(20, 30, 130, 120)}${card(170, 30, 130, 120)}
      ${wasp(70, 90, 1.1, false, 'orange')}
      <g transform="translate(236 90)"><ellipse class="coal" cx="10" cy="2" rx="18" ry="13"/><circle class="yellow" cx="-8" cy="0" r="11"/><circle class="coal" cx="-21" cy="0" r="7"/></g>
      ${T(85, 172, 'スズメバチ', 'tx-s')}${T(235, 172, 'クマバチ', 'tx-s')}`,
  };

  // ================= ダンス =================
  const combBg = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${WAX}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  // 8のじ（まっすぐの ぶぶんは 角度 a、ながさ L）
  const eight = (cx, cy, a = 0, L = 60, wag = true) => `<g transform="translate(${cx} ${cy}) rotate(${a})">
      <path class="ln" style="stroke:#c9634e;stroke-dasharray:5 4" d="M0 ${L / 2}C-50 ${L / 2} -50 ${-L / 2} 0 ${-L / 2}M0 ${L / 2}C50 ${L / 2} 50 ${-L / 2} 0 ${-L / 2}"/>
      ${wag ? `<path d="M0 ${L / 2}${Array.from({ length: 8 }, (_, i) => `L${i % 2 ? 6 : -6} ${L / 2 - (i + 1) * L / 8}`).join('')}" style="fill:none;stroke:#33322e;stroke-width:2.4"/>` : `<path class="ln" d="M0 ${L / 2}V${-L / 2}"/>`}
      <path class="ln" d="M-5 ${-L / 2 + 8}L0 ${-L / 2}L5 ${-L / 2 + 8}"/></g>`;
  const sun = (x, y, r = 14) => `<circle class="orange" cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path class="ln thin" style="stroke:#e09d62" d="M${x + Math.cos(a * Math.PI / 180) * (r + 4)} ${y + Math.sin(a * Math.PI / 180) * (r + 4)}l${Math.cos(a * Math.PI / 180) * 6} ${Math.sin(a * Math.PI / 180) * 6}"/>`).join('')}`;
  const flower = (x, y) => `<circle class="pink" cx="${x}" cy="${y}" r="10"/><circle class="yellow" cx="${x}" cy="${y}" r="4"/>`;
  const hive = (x, y) => `<rect class="brown" x="${x - 16}" y="${y - 14}" width="32" height="28" rx="3"/><rect class="ln thin" x="${x - 16}" y="${y - 14}" width="32" height="28" rx="3"/><rect class="coal" x="${x - 6}" y="${y + 6}" width="12" height="4"/>`;

  F['bee-dance'] = {
    alt: 'みつを みつけて かえった ミツバチは、すの うえで 8のじを かくように おどり、なかまに はなの ばしょを おしえる',
    box: '0 0 320 200',
    svg: `${combBg(30, 20, 260, 160)}
      ${eight(160, 100, 0, 80)}
      ${bee(160, 100, 0.9, { rot: 90 })}
      ${bee(90, 70, 0.7, { rot: 20 })}${bee(230, 130, 0.7, { rot: 200 })}${bee(220, 60, 0.7, { rot: 150 })}
      ${T(160, 196, '8のじに おどって ばしょを つたえる', 'tx-s')}`,
  };

  F['bdn-round'] = {
    alt: 'すの ちかく（50メートルより ちかい）で みつを みつけた ハチは、ちいさく まるく、みぎ・ひだりと むきを かえながら まわる「まるい ダンス」を する',
    box: '0 0 320 190',
    svg: `${combBg(20, 20, 160, 150)}
      <path class="ln" style="stroke:#c9634e" d="M100 95a24 24 0 1 1 0.1 0" /><path class="ln" style="stroke:#4f7fa5;stroke-dasharray:5 4" d="M100 95a32 32 0 1 0 0.1 0"/>
      ${bee(100, 95, 0.7)}
      ${hive(230, 110)}${flower(280, 110)}<path class="ln thin s-soft" d="M246 110h24" style="stroke-dasharray:3 3"/>
      ${T(255, 80, '50メートル', 'tx-s')}${T(255, 94, 'より ちかい', 'tx-s')}
      ${T(100, 186, 'まるい ダンス', 'tx')}`,
  };

  F['bdn-eight'] = {
    alt: 'とおくの はなを みつけた ハチは、まっすぐ すすみながら おしりを ふり、はんえんを かいて もどる。こんどは はんたいがわに もどり、8のじを かく',
    box: '0 0 320 200',
    svg: `${combBg(30, 20, 260, 160)}
      ${eight(160, 100, 0, 100)}
      ${T(214, 96, 'しりを ふって', 'tx-s', 'start')}${T(214, 112, 'まっすぐ', 'tx-s', 'start')}
      ${T(84, 60, 'みぎに もどる', 'tx-s')}${T(236, 160, 'ひだりに もどる', 'tx-s')}
      ${T(160, 196, '8のじ（しりふり）ダンス', 'tx')}`,
  };

  F['bdn-direction'] = {
    alt: 'たてに たった すの うえで、まっすぐ うえに しりふりを すると「たいようの ほうへ とべ」と いう いみに なる',
    box: '0 0 320 210',
    svg: `
      ${hive(80, 170)}${sun(80, 30)}${flower(80, 80)}<path class="ln thin s-soft" d="M80 154V92" style="stroke-dasharray:4 4"/>
      ${T(80, 202, 'そと', 'tx-s')}
      ${combBg(180, 30, 120, 150)}${eight(240, 106, 0, 70)}
      ${A('M240 54v-18')}${T(240, 200, 'すの なか（まうえ）', 'tx-s')}`,
  };

  F['bdn-40'] = {
    alt: 'はなが たいようより ひだりに 40どの ほうこうに あれば、しりふりの まっすぐな ぶぶんを まうえから ひだりに 40ど かたむける',
    box: '0 0 320 210',
    svg: `
      ${hive(80, 180)}${sun(80, 30)}
      <path class="ln thin s-soft" d="M80 164V50" style="stroke-dasharray:4 4"/>
      <path class="ln thin" d="M80 164L${80 - Math.sin(40 * Math.PI / 180) * 110} ${164 - Math.cos(40 * Math.PI / 180) * 110}"/>
      ${flower(80 - Math.sin(40 * Math.PI / 180) * 110, 164 - Math.cos(40 * Math.PI / 180) * 110)}
      ${T(96, 120, '40ど', 'tx-s', 'start')}
      ${combBg(180, 30, 120, 150)}${eight(240, 106, -40, 70)}
      <path class="ln thin s-soft" d="M240 106V44" style="stroke-dasharray:4 4"/>
      ${T(262, 60, '40ど', 'tx-s', 'start')}${T(240, 200, 'すの なか', 'tx-s')}`,
  };

  F['bdn-distance'] = {
    alt: 'はなまでの きょりは、しりふりを する じかんの ながさで つたえる。200メートルで やく 0.5びょう、4500メートルで やく 4びょう',
    box: '0 0 320 190',
    svg: `
      <path class="ln thin s-soft" d="M50 150h250M50 150V30"/>
      <path class="ln" style="stroke:#c9634e" d="M${50 + 200 / 4500 * 240} ${150 - 0.5 * 28}L${50 + 240} ${150 - 4 * 28}"/>
      <circle class="red" cx="${50 + 200 / 4500 * 240}" cy="${150 - 0.5 * 28}" r="5"/><circle class="red" cx="290" cy="${150 - 4 * 28}" r="5"/>
      ${T(70, 128, '200メートル・0.5びょう', 'tx-s', 'start')}${T(286, 26, '4500メートル・4びょう', 'tx-s', 'end')}
      ${T(170, 172, 'とおいほど ながく しりを ふる', 'tx-s')}
      ${T(40, 40, 'じかん', 'tx-s', 'end')}`,
  };

  F['bdn-dark'] = {
    alt: 'ダンスは くらい すの なかで おこなわれる。なかまは おどる ハチの すぐ うしろに ついて いき、しょっかくで さわったり、はねの ブーンと いう おとを かんじたり する',
    box: '0 0 320 190',
    svg: `
      <rect x="20" y="20" width="280" height="140" rx="10" style="fill:#3a4048"/>
      ${bee(160, 90, 1.2, { rot: 90 })}
      ${bee(110, 70, 0.9, { rot: 40 })}${bee(210, 70, 0.9, { rot: 140 })}${bee(160, 140, 0.9, { rot: 270 })}
      ${[0, 1, 2].map(i => `<path d="M${186 + i * 8} ${74 - i * 4}q6 6 0 12" style="fill:none;stroke:#f0e2b0;stroke-width:1.6"/>`).join('')}
      ${T(160, 182, 'くらやみで さわって・きいて わかる', 'tx-s')}`,
  };

  F['bdn-sun-move'] = {
    alt: 'たいようは じかんと ともに うごく。すると ダンスの むきも、たいようが うごいた ぶんだけ かわる',
    box: '0 0 320 200',
    svg: `
      <path class="ln thin s-soft" d="M30 150q130-140 260 0" style="stroke-dasharray:4 4"/>
      ${sun(70, 96, 10)}${sun(250, 96, 10)}
      ${T(70, 70, 'あさ', 'tx-s')}${T(250, 70, 'ゆうがた', 'tx-s')}
      ${hive(160, 170)}${flower(160, 112)}
      ${combBg(60, 128, 50, 60)}<g transform="translate(85 158) scale(.45)">${eight(0, 0, 30, 70, false)}</g>
      ${combBg(210, 128, 50, 60)}<g transform="translate(235 158) scale(.45)">${eight(0, 0, -30, 70, false)}</g>`,
  };

  F['bdn-polarized'] = {
    alt: 'たいようが くもに かくれても、ハチは あおぞらの ひかりの むき（へんこう）を みて ほうがくが わかる。ハチには あおぞらが もようの ように みえて いる',
    box: '0 0 320 190',
    svg: `
      <rect class="glass" x="20" y="20" width="280" height="130" rx="10"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="ln thin" style="stroke:#6a98bd" d="M${40 + i * 44} 30q20 50 0 110"/>`).join('')}
      <path class="white" d="M180 40q20-20 46-6q30-6 40 16q20 6 10 24h-110q-10-20 14-34Z"/><path class="ln thin" d="M180 40q20-20 46-6q30-6 40 16q20 6 10 24h-110q-10-20 14-34Z"/>
      ${T(160, 176, 'ハチには そらの もようが みえる', 'tx-s')}`,
  };

  F['bdn-marked'] = {
    alt: 'フォン・フリッシュは、えさばに きた ハチに 1ぴきずつ いろの てんで しるしを つけ、どの ハチが どう おどるかを しらべた',
    box: '0 0 320 190',
    svg: `
      <ellipse class="white" cx="90" cy="130" rx="50" ry="14"/><ellipse class="ln thin" cx="90" cy="130" rx="50" ry="14"/><ellipse cx="90" cy="126" rx="34" ry="7" style="fill:#e5b844"/>
      ${bee(70, 104, 0.9, { dot: 'blue' })}${bee(116, 100, 0.9, { dot: 'red', flip: true })}
      ${T(90, 166, 'えさば', 'tx-s')}
      ${person(240, 150, 1.1, 'gray')}
      ${T(240, 182, 'フォン・フリッシュ', 'tx-s')}
      ${T(90, 40, 'いろの てんで しるし', 'tx-s')}`,
  };

  F['bdn-nobel'] = {
    alt: '1973ねん、カール・フォン・フリッシュは、コンラート・ローレンツ、ニコ・ティンバーゲンと いっしょに ノーベルしょうを うけた',
    box: '0 0 320 190',
    svg: `
      ${person(60, 140, 1, 'gray')}${person(160, 140, 1, 'blue')}${person(260, 140, 1, 'green')}
      <circle class="yellow" cx="60" cy="56" r="10"/>
      ${T(60, 178, 'フォン・フリッシュ', 'tx-s')}${T(160, 178, 'ローレンツ', 'tx-s')}${T(260, 178, 'ティンバーゲン', 'tx-s')}
      ${T(160, 26, '1973ねん ノーベルしょう', 'tx')}`,
  };

  F['bdn-wenner'] = {
    alt: '1967ねん、アメリカの ウェナーは、ハチは ダンスでは なく においだけで えさを みつけて いると はんろん した',
    box: '0 0 320 180',
    svg: `
      ${card(20, 40, 130, 90)}${card(170, 40, 130, 90)}
      ${eight(85, 86, 0, 40, false)}
      ${[0, 1, 2].map(i => `<path class="ln s-soft" d="M${200 + i * 20} 110q-8-14 0-24t0-24"/>`).join('')}
      ${T(85, 154, 'ダンス？', 'tx')}${T(235, 154, 'においだけ？', 'tx')}
      ${T(160, 26, '1967ねんの はんろん', 'tx-s')}`,
  };

  F['bdn-radar'] = {
    alt: '2005ねん、ライリーたちは ハチに ちいさな アンテナを つけて レーダーで とびかたを おった。ダンスを みた ハチは、おしえられた ばしょの ちかくへ まっすぐ とんだ',
    box: '0 0 320 190',
    svg: `
      ${hive(50, 130)}${flower(270, 60)}
      <path class="ln s-red" d="M66 124L262 66" style="stroke-dasharray:6 4"/>
      ${bee(160, 92, 0.9, { rot: -16, flip: true })}<path class="ln thin" d="M168 86l2 -14"/>
      <path class="gray" d="M240 160q20-40 50-30l-24 36Z"/><path class="ln thin" d="M240 160q20-40 50-30l-24 36Z"/><path class="ln thin" d="M262 148l-6 18"/>
      ${T(270, 186, 'レーダー', 'tx-s')}${T(140, 30, 'まっすぐ はなの ちかくへ', 'tx-s')}`,
  };

  F['bdn-learn'] = {
    alt: '2023ねんの けんきゅうでは、おどる まえに ほかの ハチの ダンスを みられなかった ハチは、みだれた ダンスを した。きょりの つたえかたは、いちど きまると いっしょう かわらなかった',
    box: '0 0 320 200',
    svg: `
      ${combBg(20, 30, 130, 120)}${combBg(170, 30, 130, 120)}
      ${eight(85, 90, 0, 60)}
      <path class="ln" style="stroke:#c9634e" d="M235 120c-40 10-30-60 0-50c30-14 50 40 10 50c-10 30-60-20-20-40c40-20 30 60 0 30"/>
      ${T(85, 172, 'みて ならった', 'tx-s')}${T(235, 172, 'みて いない', 'tx-s')}
      ${ok(140, 40)}${ng(290, 40)}`,
  };

  F['bdn-look'] = {
    alt: 'かみに すと はなと たいようを かいて、じぶんが ハチなら しりふりを どの むきに するか よそうする。たいようの ほうが まうえ',
    box: '0 0 320 210',
    svg: `
      ${card(16, 20, 288, 170, 'white')}
      ${sun(70, 60, 12)}${hive(110, 150)}${flower(230, 80)}
      <path class="ln thin s-soft" d="M110 136L70 76" style="stroke-dasharray:4 4"/><path class="ln thin s-soft" d="M110 136L230 80" style="stroke-dasharray:4 4"/>
      ${T(220, 156, 'まうえから なんど？', 'tx')}
      ${T(160, 204, 'じぶんが ハチに なって よそう', 'tx-s')}`,
  };
})();
