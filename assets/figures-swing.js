// ブランコの絵（sga- きほん、sgp- ふりこの じかん、sgs- あんぜん、sgr- れきし、sgn- ことば）。部品は figures-kit2.js。
// 色の約束：わく＝こい はいいろ、くさり＝はいいろ、いす＝きいろ、ゆれ＝あお、あぶない＝あか、だいじょうぶ＝みどり、じめん＝ちゃいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, box, face, kid, adult, ng, ok, chip, bar, say, sun, star, clock, flow } = window.AHA_KIT2;
  const FRAME = '#6f7b80', CHAIN = '#9aa5a9', SEAT = C.yellow, SWAY = C.blue, GROUND = '#c9a77c';
  const rad = d => (d * Math.PI) / 180;
  // わく（よこぎと 2ほんの あし）。x: まんなか、top: よこぎの たかさ、w: はば、bottom: じめん
  const frame = (x, top = 24, w = 180, bottom = 170) =>
    `<path d="M${x - w / 2} ${top}H${x + w / 2}" style="stroke:${FRAME};stroke-width:7;stroke-linecap:round"/>` +
    `<path d="M${x - w / 2} ${top}L${x - w / 2 - 18} ${bottom}M${x - w / 2} ${top}L${x - w / 2 + 18} ${bottom}M${x + w / 2} ${top}L${x + w / 2 - 18} ${bottom}M${x + w / 2} ${top}L${x + w / 2 + 18} ${bottom}" style="stroke:${FRAME};stroke-width:5;stroke-linecap:round"/>`;
  // くさりと いす（よこから みた）。px,py: つるす ところ、len: ながさ、ang: かたむき（ど）、rider: のって いる ひと
  const swing = (px, py, len, ang = 0, o = {}) => {
    const sx = px + len * Math.sin(rad(ang)), sy = py + len * Math.cos(rad(ang));
    const ch = `<path d="M${px} ${py}L${sx} ${sy}" style="stroke:${o.chain || CHAIN};stroke-width:3;stroke-dasharray:${o.solid ? 'none' : '5 2'}"/>`;
    const seat = `<rect x="${sx - 16}" y="${sy - 3}" width="32" height="8" rx="3" transform="rotate(${-ang * 0.3} ${sx} ${sy})" style="fill:${o.seat || SEAT};stroke:#b8902e;stroke-width:1"/>`;
    const rider = o.rider ? `${face(sx, sy - 34, o.rs || 0.8)}<rect x="${sx - 10}" y="${sy - 22}" width="20" height="20" rx="7" style="fill:${o.shirt || C.shirt}"/>` : '';
    return ch + rider + seat;
  };
  const seatAt = (px, py, len, ang) => [px + len * Math.sin(rad(ang)), py + len * Math.cos(rad(ang))];
  // ゆれの みち（こ）
  const arc = (px, py, r, a1, a2, col = SWAY) => {
    const [x1, y1] = seatAt(px, py, r, a1), [x2, y2] = seatAt(px, py, r, a2);
    return `<path d="M${x1} ${y1}A${r} ${r} 0 0 0 ${x2} ${y2}" style="fill:none;stroke:${col};stroke-width:2.5;stroke-dasharray:6 4"/>`;
  };
  const ground = (y = 170, col = GROUND) => `<rect x="0" y="${y}" width="320" height="${180 - y}" style="fill:${col}"/>`;
  const yearTag = (x, y, s, fill = C.pale) => { const w = s.length * 9 + 24; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="24" rx="12" style="fill:${fill}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const fence = (x1, x2, y = 150) => `<path d="M${x1} ${y}H${x2}M${x1} ${y + 14}H${x2}" style="stroke:${C.green};stroke-width:3"/>` +
    Array.from({ length: Math.floor((x2 - x1) / 30) + 1 }, (_, i) => `<path d="M${x1 + i * 30} ${y - 6}V${y + 22}" style="stroke:${C.green};stroke-width:3"/>`).join('');

  // ---------- きほん（sga-） ----------
  F['swing-basics'] = {
    alt: 'ブランコは、よこぎから くさりで いすを つるした あそびどうぐ。まえと うしろに ゆれる',
    svg: `${ground()}${frame(160)}${arc(160, 24, 120, -28, 28)}${swing(160, 24, 120, 20, { rider: true })}
      ${T(276, 70, 'くさり', 'tx-s')}${T(276, 150, 'いす', 'tx-s')}${L('M250 70H200')}
      ${cap('くさりで つるした いす')}`,
  };
  F['sga-pendulum'] = {
    alt: 'ブランコは ふりこと おなじ。いって かえる じかんは、くさりの ながさで きまる',
    svg: `${frame(90, 24, 120)}${arc(90, 24, 110, -26, 26)}${swing(90, 24, 110, -22, { rider: true })}
      <path d="M220 30V110" style="stroke:${CHAIN};stroke-width:2"/>${arc(220, 30, 80, -26, 26)}<circle cx="${seatAt(220, 30, 80, 20)[0]}" cy="${seatAt(220, 30, 80, 20)[1]}" r="9" style="fill:${SWAY}"/><path d="M220 30L${seatAt(220, 30, 80, 20)[0]} ${seatAt(220, 30, 80, 20)[1]}" style="stroke:${CHAIN};stroke-width:2"/>
      ${T(90, 166, 'ブランコ', 'tx-s')}${T(220, 166, 'ふりこ', 'tx-s')}${T(160, 100, '＝', 'tx-b')}
      ${cap('ブランコは ふりこ')}`,
  };
  F['sga-age'] = {
    alt: 'こうえんの ゆうぐは、おもに 3さいから 12さいくらいが つかう ことが まえ。おさない こは おとなが みまもる',
    svg: `${kid(70, 56, 0.8)}${adult(110, 40, 0.8)}${kid(200, 50, 0.95)}${kid(256, 42, 1.05, { shirt: C.green })}
      ${yearTag(90, 160, '3〜6さい：おとなが みまもる')}${yearTag(228, 160, '〜12さい')}
      ${cap('3〜12さいが つかう まえ')}`,
  };
  F['sga-clearance'] = {
    alt: 'まえと うしろに ゆれる ブランコは、すわった ときの いすの したと じめんの あいだを 35センチを きじゅんに、45センチまで',
    svg: `${ground(160)}${frame(110, 24, 140, 160)}${swing(110, 24, 100, 0, { rider: true, solid: true })}
      <path d="M150 130V160" style="stroke:${C.red};stroke-width:2.5"/><path d="M144 130H156M144 160H156" style="stroke:${C.red};stroke-width:2.5"/>
      ${T(250, 120, '35〜45', 'tx')}${T(250, 142, 'センチ', 'tx-s')}${L('M214 130H156')}
      ${cap('いすの したの すきま')}`,
  };
  F['sga-seat'] = {
    alt: 'ゆれる いすが ぶつかると おおけがに なる。ぶつかった ときの いたさを へらす かたちや そざいの いすに する。おもい はこがたは しんちょうに',
    svg: `<rect x="40" y="70" width="100" height="22" rx="10" style="fill:#e7c86a"/>${T(90, 120, 'やわらかい いす', 'tx-s')}${ok(90, 50)}
      <rect x="190" y="50" width="90" height="56" rx="4" style="fill:#c9b28a;stroke:#8f7a52;stroke-width:2"/>${T(235, 130, 'おもい はこがた', 'tx-s')}${T(235, 150, 'しんちょうに', 'tx-s')}
      ${cap('ぶつかっても いたく ない いす')}`,
  };
  F['sga-wear'] = {
    alt: 'つるす かなぐや くさりは うごく たびに すりへる。もとの ふとさの 3ぶんの1 いじょう へったら なおす。3〜5ねんで とりかえる めやす',
    svg: `${[0, 1, 2].map(i => `<ellipse cx="${60 + i * 26}" cy="80" rx="14" ry="9" style="fill:none;stroke:${CHAIN};stroke-width:5"/>`).join('')}${T(86, 120, 'あたらしい', 'tx-s')}
      ${[0, 1, 2].map(i => `<ellipse cx="${200 + i * 26}" cy="80" rx="14" ry="9" style="fill:none;stroke:#a0785a;stroke-width:${i === 1 ? 2 : 4}"/>`).join('')}${T(226, 120, 'すりへった', 'tx-s')}<circle cx="226" cy="80" r="20" style="fill:none;stroke:${C.red};stroke-width:2"/>
      ${T(160, 156, '3〜5ねんで とりかえ', 'tx-s')}
      ${cap('くさりは すりへる')}`,
  };
  F['sga-look'] = {
    alt: 'いすの したと じめんの すきまに てを ひろげて、てのひら なんこぶんか くらべる。くさりの ねじれや かなぐも みる',
    svg: `${ground(160)}${frame(110, 24, 140, 160)}${swing(110, 24, 100, 0, { solid: true })}
      ${[0, 1].map(i => `<ellipse cx="110" cy="${146 - i * 13}" rx="16" ry="6" style="fill:${C.skin};stroke:${C.skinD}"/>`).join('')}
      ${say(190, 40, 120, 56, '')}${T(250, 64, 'てのひら', 'tx-s')}${T(250, 84, 'なんこぶん？', 'tx-s')}
      ${cap('すきまを はかって みよう')}`,
  };

  // ---------- ふりこの じかん（sgp-） ----------
  F['swing-period'] = {
    alt: 'となりの ブランコに おおきい ひとと ちいさい ひとが のっても、いって かえる じかんは ほぼ おなじ',
    svg: `${frame(160, 24, 220)}${swing(110, 24, 116, 18, { rider: true, rs: 0.7 })}${swing(210, 24, 116, 18, { rider: true, rs: 0.95, shirt: C.green })}
      ${T(160, 172, 'いち、に… おなじ リズム', 'tx-s')}
      ${cap('おもさで かわらない')}`,
  };
  F['sgp-formula'] = {
    alt: 'ふりこの 1おうふくの じかんは、ひもの ながさと じゅうりょくだけで きまる しき。おもさは しきに でて こない',
    svg: `<rect x="40" y="56" width="240" height="64" rx="14" style="fill:${C.grayL}"/>${T(160, 98, 'T ＝ 2π√（L ÷ g）', 'tx-b')}
      ${T(90, 146, 'L：ながさ', 'tx-s')}${T(230, 146, 'g：じゅうりょく', 'tx-s')}${T(160, 170, 'おもさは でて こない', 'tx-s')}
      ${cap('じかんは ながさで きまる')}`,
  };
  F['sgp-length'] = {
    alt: 'くさりが 1メートルなら やく 2びょう、2メートルなら やく 2.8びょう、3メートルなら やく 3.5びょうで 1おうふく',
    svg: `${[[50, 50, '1m', '2.0びょう'], [150, 85, '2m', '2.8びょう'], [250, 120, '3m', '3.5びょう']].map(([x, len, m, s]) => `<path d="M${x - 30} 20H${x + 30}" style="stroke:${FRAME};stroke-width:5"/>${swing(x, 20, len, 0, { solid: true })}${T(x + 34, 24 + len / 2, m, 'tx-s', 'start')}${T(x, 48 + len, s, 'tx-s')}`).join('')}
      ${cap('ながいと ゆっくり')}`,
  };
  F['sgp-weight'] = {
    alt: 'おなじ ながさの ブランコなら、おとなが のっても こどもが のっても、ゆれる リズムは ほぼ おなじ',
    svg: `${frame(160, 24, 220)}${arc(110, 24, 116, -20, 20)}${arc(210, 24, 116, -20, 20)}${swing(110, 24, 116, -16, { rider: true, rs: 0.6 })}${swing(210, 24, 116, -16, { rider: true, rs: 1.05, shirt: C.green })}
      ${T(110, 172, 'かるい', 'tx-s')}${T(210, 172, 'おもい', 'tx-s')}
      ${cap('おもさは かんけい ない')}`,
  };
  F['sgp-amp'] = {
    alt: 'ふれる かくどが 15ど くらいまでの ちいさな ゆれなら、じかんは ほぼ おなじ。とても おおきく ゆれると すこし おそく なる',
    svg: `<path d="M90 24V130" style="stroke:${CHAIN};stroke-width:1.5;stroke-dasharray:3 3"/>${arc(90, 24, 110, -15, 15, C.green)}${swing(90, 24, 110, 15, { solid: true })}${T(90, 172, '15どまで：おなじ', 'tx-s')}
      <path d="M215 24V124" style="stroke:${CHAIN};stroke-width:1.5;stroke-dasharray:3 3"/>${arc(215, 24, 100, -45, 45, C.orange)}${swing(215, 24, 100, 45, { solid: true })}${T(230, 172, 'おおきいと すこし おそい', 'tx-s')}
      ${cap('ちいさな ゆれなら おなじ')}`,
  };
  F['sgp-rhythm'] = {
    alt: 'ゆれの リズムは くさりの ながさで きまって いるので、こぐ ひとは その リズムに あわせて からだを うごかす',
    svg: `${frame(120, 24, 140)}${arc(120, 24, 116, -26, 26)}${swing(120, 24, 116, 24, { rider: true })}
      ${[0, 1, 2, 3].map(i => `<circle cx="${236 + (i % 2) * 40}" cy="${60 + Math.floor(i / 2) * 50}" r="16" style="fill:${i % 2 ? C.grayL : C.pale}"/>${T(236 + (i % 2) * 40, 66 + Math.floor(i / 2) * 50, i % 2 ? 'に' : 'いち', 'tx-s')}`).join('')}
      ${cap('リズムに あわせて こぐ')}`,
  };
  F['sgp-galileo'] = {
    alt: '1583ねん、ガリレオは じぶんの みゃくで ふりこを はかり、ゆれの おおきさが かわっても じかんが ほぼ おなじと きづいた。1657ねんに ふりこどけいが できた',
    svg: `<path d="M80 20V40" style="stroke:${FRAME};stroke-width:4"/>${arc(80, 20, 100, -22, 22)}${swing(80, 20, 100, -18, { solid: true })}${adult(190, 50, 0.85, { shirt: C.purple })}
      <circle cx="236" cy="104" r="8" style="fill:${C.red}"/>${T(266, 108, 'どくん', 'tx-s')}
      ${yearTag(110, 160, '1583ねん ガリレオ')}${yearTag(240, 160, '1657ねん ふりこどけい')}
      ${cap('みゃくで はかった')}`,
  };
  F['sgp-clock'] = {
    alt: 'ふりこどけいは、ふりこの ゆれを はぐるまが かぞえて はりを すすめる。きまった リズムで くりかえす ものは、かぞえれば とけいに なる',
    svg: `<rect x="60" y="20" width="90" height="150" rx="10" style="fill:#c9b28a;stroke:#8f7a52;stroke-width:2"/>${clock(105, 56, 28, 10, 10)}<path d="M105 86L${105 + 20} 150" style="stroke:${FRAME};stroke-width:2"/><circle cx="125" cy="150" r="9" style="fill:${C.yellow}"/>${arc(105, 86, 66, -18, 18)}
      ${frame(240, 40, 80, 170)}${swing(240, 40, 100, 16, { solid: true })}${T(196, 100, '＝', 'tx-b')}
      ${cap('ゆれを かぞえる')}`,
  };
  F['sgp-look'] = {
    alt: 'となりの ブランコに からだの おおきさの ちがう ふたりが すわり、おなじ たかさから どうじに はなして、10おうふく かぞえて くらべる',
    svg: `${frame(160, 24, 220)}${swing(110, 24, 116, -22, { rider: true, rs: 0.7 })}${swing(210, 24, 116, -22, { rider: true, rs: 1, shirt: C.green })}
      ${say(230, 20, 84, 40, '')}${T(272, 46, '10かい！', 'tx-s')}${T(160, 172, 'どっちが さき？', 'tx-s')}
      ${cap('10おうふく くらべよう')}`,
  };

  // ---------- あんぜん（sgs-） ----------
  F['swing-safety'] = {
    alt: 'うごいて いる ブランコの まえや うしろを とおると、もどって きた いすに ぶつかる。ちかづかない',
    svg: `${ground()}${frame(130, 24, 160)}${arc(130, 24, 116, -34, 34)}${swing(130, 24, 116, 30, { rider: true })}${kid(250, 90, 0.85, { shirt: C.green })}${ng(250, 60, 16)}
      ${cap('うごいて いたら ちかづかない')}`,
  };
  F['sgs-hit'] = {
    alt: 'ゆれる いすは いちばん したを とおる ときが いちばん はやい。いきおいの ついた いすに ぶつかると けがを する',
    svg: `${ground()}${frame(110, 24, 140)}${arc(110, 24, 116, -34, 34)}${swing(110, 24, 116, 0, { rider: true })}
      ${A('M80 150H140')}${kid(260, 90, 0.8, { shirt: C.green })}<path d="M200 120L236 120" style="stroke:${C.red};stroke-width:3"/>
      ${cap('いきおいが ついて いる')}`,
  };
  F['sgs-fall'] = {
    alt: 'ブランコから おちた ところに、もどって きた いすが あたる ことが ある。ふたりのりで うしろに おちた れいも ある',
    svg: `${ground()}${frame(120, 24, 160)}${swing(120, 24, 116, -30, {})}${A('M90 128Q130 150 160 140')}
      <circle cx="170" cy="160" r="9" style="fill:${C.skin}"/><rect x="180" y="154" width="36" height="12" rx="5" style="fill:${C.shirt}"/>${ng(250, 80)}
      ${T(250, 120, 'ふたりのり', 'tx-s')}
      ${cap('おちた ところに いすが もどる')}`,
  };
  F['sgs-path'] = {
    alt: 'ブランコが とおりみちに ちかすぎると、とおる ひとと ぶつかる じこの もとに なる',
    svg: `${frame(90, 24, 120)}${arc(90, 24, 110, -30, 30)}${swing(90, 24, 110, 28, {})}
      <rect x="170" y="20" width="60" height="150" style="fill:${C.grayL}"/>${T(200, 100, 'みち', 'tx-s')}${kid(200, 120, 0.5, { shirt: C.green })}
      ${ng(160, 110)}${ok(280, 110)}${T(280, 150, 'はなれて いる', 'tx-s')}
      ${cap('みちに ちかすぎない')}`,
  };
  F['sgs-zone'] = {
    alt: 'ゆうぐの まわりには、おちても ほかの ものに あたらない あきを とる。おちる たかさが 60センチいかなら 1.5メートル、それより たかいと 1.8メートルが いちばん すくない',
    svg: `<rect x="40" y="40" width="240" height="120" rx="20" style="fill:#e3efe6;stroke:${C.green};stroke-width:2;stroke-dasharray:6 4"/>
      <rect x="110" y="80" width="100" height="40" rx="6" style="fill:${C.gray}"/>${T(160, 106, 'ゆうぐ', 'tx-s')}
      ${A('M110 100H44')}${A('M210 100H276')}${T(78, 74, '1.5〜1.8m', 'tx-s')}${T(242, 74, '1.5〜1.8m', 'tx-s')}
      ${cap('まわりに あきを とる')}`,
  };
  F['sgs-ground'] = {
    alt: 'おちた ときの ために、じめんを ウッドチップや ゴムなどの やわらかい そざいに する。コンクリートや いしが むきだしなのは あぶない',
    svg: `<rect x="20" y="110" width="130" height="40" style="fill:#c48c55"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${28 + i * 17}" y="${114 + (i % 2) * 8}" width="12" height="5" rx="2" style="fill:#e0b07a"/>`).join('')}${T(85, 172, 'ウッドチップ・ゴム', 'tx-s')}${ok(85, 80)}
      <rect x="170" y="110" width="130" height="40" style="fill:#b5b5b0"/>${T(235, 172, 'コンクリート', 'tx-s')}${ng(235, 80)}
      ${cap('したは やわらかく')}`,
  };
  F['sgs-risk'] = {
    alt: 'こどもが じぶんで はんだん できる きけんが「リスク」、はんだん できない きけんが「ハザード」。たかく こぐ こわさは リスク、さびた かなぐは ハザードで おとなが なくす',
    svg: `<rect x="20" y="30" width="130" height="120" rx="14" style="fill:${C.pale}"/>${T(85, 56, 'リスク', 'tx-b')}${T(85, 90, 'たかく こぐ', 'tx-s')}${T(85, 112, 'じぶんで かげん', 'tx-s')}
      <rect x="170" y="30" width="130" height="120" rx="14" style="fill:#f4d7d0"/>${T(235, 56, 'ハザード', 'tx-b')}${T(235, 90, 'さびた かなぐ', 'tx-s')}${T(235, 112, 'おとなが なくす', 'tx-s')}
      ${cap('リスクと ハザード')}`,
  };
  F['sgs-count'] = {
    alt: 'ゆうぐの じこ 1369けんの うち、すべりだいが 440けんで いちばん おおく、つぎが ブランコ、てつぼう、ジャングルジム',
    svg: `${bar(110, 40, 150, 24, C.red, 'すべりだい', '440けん')}${bar(110, 74, 110, 24, C.orange, 'ブランコ', '')}${bar(110, 108, 90, 24, C.yellow, 'てつぼう', '')}${bar(110, 142, 70, 24, C.gray, 'ジャングルジム', '')}
      ${cap('みぢかな ゆうぐで おおい')}`,
  };
  F['sgs-look'] = {
    alt: 'ブランコの いすが いちばん まえと うしろまで いった とき、どこまで とどくかを そとから みて、じめんの せんで たしかめる',
    svg: `${ground()}${frame(130, 24, 160)}${arc(130, 24, 116, -36, 36)}${swing(130, 24, 116, 34, {})}
      <path d="M58 172V178M202 172V178" style="stroke:${C.red};stroke-width:4"/>${T(130, 162, 'ここまで とどく', 'tx-s')}${kid(280, 92, 0.75, { shirt: C.green })}
      ${cap('そとから みて たしかめる')}`,
  };

  // ---------- れきし（sgr-） ----------
  F['swing-history'] = {
    alt: 'ブランコは 4000ねん いじょう まえから ある。むかしは おとなの じょせいが はるに のる、ほうさくを ねがう ぎしきだった',
    svg: `<path d="M60 20Q70 10 80 20V40" style="stroke:#7a5a3a;stroke-width:8;fill:none"/><path d="M40 30H140" style="stroke:#7a5a3a;stroke-width:10;stroke-linecap:round"/>${swing(90, 30, 100, 14, { rider: true, shirt: C.pink })}
      ${frame(240, 40, 90, 170)}${swing(240, 40, 100, -10, { rider: true, rs: 0.7 })}${A('M150 110H186')}
      ${T(90, 160, 'むかし', 'tx-s')}
      ${cap('ぎしきから あそびへ')}`,
  };
  F['sgr-ritual'] = {
    alt: '4000ねん いじょう まえの メソポタミアや インドで、ほうさくを ねがう ぎしきとして ブランコに のった',
    svg: `<path d="M40 30H160" style="stroke:#7a5a3a;stroke-width:10;stroke-linecap:round"/>${swing(100, 30, 100, 16, { rider: true, shirt: C.pink })}
      ${[0, 1, 2, 3].map(i => `<path d="M${200 + i * 26} 160V${120 - (i % 2) * 10}" style="stroke:${C.green};stroke-width:3"/><ellipse cx="${200 + i * 26}" cy="${116 - (i % 2) * 10}" rx="5" ry="10" style="fill:${C.yellow}"/>`).join('')}${sun(262, 50)}
      ${yearTag(100, 170, 'きげんぜん 3000ねんだい')}
      ${cap('ほうさくを ねがう')}`,
  };
  F['sgr-two'] = {
    alt: 'インドの ぎしきの ブランコは、いたを 2ほんの つなで つるす かたち。それまでは 1ぽんの つなに ぶらさがって いた',
    svg: `<path d="M30 30H130" style="stroke:#7a5a3a;stroke-width:8"/><path d="M80 30V130" style="stroke:#a07b52;stroke-width:3"/><ellipse cx="80" cy="134" rx="12" ry="5" style="fill:none;stroke:#a07b52;stroke-width:3"/>${T(80, 170, '1ぽん', 'tx-s')}
      <path d="M190 30H290" style="stroke:#7a5a3a;stroke-width:8"/><path d="M215 30V130M265 30V130" style="stroke:#a07b52;stroke-width:3"/><rect x="205" y="128" width="70" height="9" rx="3" style="fill:${SEAT}"/>${T(240, 170, '2ほんで いた', 'tx-s')}${A('M140 90H180')}
      ${cap('2ほんで つるす かたちに')}`,
  };
  F['sgr-china'] = {
    alt: 'ちゅうごくでは はるの ぎょうじで じょしが のり、とうの げんそう こうていは「はんせんぎ」と なづけた。ちょうせんでは「クネ」',
    svg: `<path d="M40 24H180" style="stroke:#a0302a;stroke-width:10;stroke-linecap:round"/>${swing(110, 24, 110, 22, { rider: true, shirt: C.red })}
      <path d="M210 100q20 -30 40 0q20 -30 40 0" style="fill:none;stroke:${C.gray};stroke-width:3"/>${T(250, 70, 'てんに', 'tx-s')}${T(250, 130, 'はんせんぎ', 'tx-b')}${T(250, 156, '（とう）', 'tx-s')}
      ${cap('せんにんに なる きぶん')}`,
  };
  F['sgr-heian'] = {
    alt: 'へいあんじだいの はじめ、きゅうちゅうで さかんに のった。931〜938ねんごろの わみょうるいじゅしょうに「ゆさはり」と ある',
    svg: `<path d="M40 24H170" style="stroke:#a0302a;stroke-width:8"/>${swing(105, 24, 100, -18, { rider: true, shirt: C.purple, chain: C.orange, solid: true })}
      <rect x="200" y="40" width="90" height="110" rx="6" style="fill:#efe5cc;stroke:#b59f6c"/>${T(245, 80, 'ゆさはり', 'tx')}${T(245, 110, 'わみょう', 'tx-s')}
      ${yearTag(110, 166, '931〜938ねんごろ')}
      ${cap('いろの ついた なわ')}`,
  };
  F['sgr-edo'] = {
    alt: 'えどじだいには「ぶらんこ」と よばれ、こどもの あそびどうぐと して ひろまった',
    svg: `<path d="M60 24Q70 10 80 24" style="stroke:#7a5a3a;stroke-width:6;fill:none"/><path d="M30 28H170" style="stroke:#7a5a3a;stroke-width:9;stroke-linecap:round"/>${swing(100, 28, 100, 20, { rider: true, rs: 0.7, shirt: C.orange })}
      ${say(190, 40, 116, 50, '')}${T(248, 70, 'ぶらんこ', 'tx')}${yearTag(240, 140, 'えどじだい')}
      ${cap('こどもの あそびに')}`,
  };
  F['sgr-meiji'] = {
    alt: 'めいじじだいから、せいようしきの ブランコが がっこうや ゆうえんちに おかれた。はこがた、4ほんづり など しゅるいが おおい',
    svg: `${frame(80, 24, 100, 150)}${swing(80, 24, 96, 0, { solid: true })}${T(80, 170, 'いすがた', 'tx-s')}
      ${frame(220, 24, 120, 150)}<path d="M190 24L200 106M250 24L240 106" style="stroke:${CHAIN};stroke-width:3"/><rect x="186" y="106" width="68" height="30" rx="4" style="fill:#c9b28a;stroke:#8f7a52"/>${T(220, 170, 'はこがた', 'tx-s')}
      ${cap('がっこうや ゆうえんちへ')}`,
  };
  F['sgr-2002'] = {
    alt: '2002ねんに くにが こうえんの ゆうぐの あんぜんの ししんを つくり、2014ねんに かいていだい2はんを だした',
    svg: `<rect x="60" y="30" width="90" height="120" rx="6" style="fill:#fff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M74 ${60 + i * 16}H136" style="stroke:${C.grayL};stroke-width:4"/>`).join('')}${T(105, 50, 'ししん', 'tx-s')}
      ${yearTag(230, 70, '2002ねん つくる')}${yearTag(230, 120, '2014ねん かいてい')}
      ${cap('あそびの かちと あんぜん')}`,
  };
  F['sgr-timeline'] = {
    alt: 'ぎしき（きげんぜん）→ 2ほんの つな（インド）→ はんせんぎ（とう）→ ゆさはり（へいあん）→ ぶらんこ（えど）→ がっこう（めいじ）→ ししん（2002ねん）',
    svg: `<path d="M20 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[['ぎしき', 'きげんぜん'], ['2ほん', 'インド'], ['はんせんぎ', 'とう'], ['ゆさはり', 'へいあん'], ['ぶらんこ', 'えど'], ['がっこう', 'めいじ'], ['ししん', '2002']].map(([a, b], i) => `<circle cx="${32 + i * 43}" cy="100" r="7" style="fill:${i < 3 ? C.orange : i < 5 ? C.yellow : C.blue}"/>${T(32 + i * 43, i % 2 ? 136 : 78, a, 'tx-s')}${T(32 + i * 43, i % 2 ? 156 : 58, b, 'tx-s')}`).join('')}
      ${cap('ブランコの ねんぴょう')}`,
  };
  F['sgr-look'] = {
    alt: 'ちかくの こうえんの ブランコが、いすがたか、はこがたか、4ほんで つるす かたちか みて くらべる',
    svg: `${frame(60, 30, 70, 150)}${swing(60, 30, 90, 0, { solid: true })}${frame(160, 30, 70, 150)}<path d="M140 30L148 104M180 30L172 104" style="stroke:${CHAIN};stroke-width:3"/><rect x="136" y="100" width="48" height="24" rx="3" style="fill:#c9b28a"/>
      ${frame(260, 30, 70, 150)}<path d="M240 30L250 116M280 30L270 116" style="stroke:#a07b52;stroke-width:3"/><rect x="242" y="114" width="36" height="7" style="fill:${SEAT}"/>
      ${T(60, 170, 'くさり', 'tx-s')}${T(160, 170, 'はこ', 'tx-s')}${T(260, 170, 'ロープ', 'tx-s')}
      ${cap('どんな かたちかな')}`,
  };

  // ---------- ことば（sgn-） ----------
  F['swing-words'] = {
    alt: '「ブランコ」は、ぶらーんと さがる ようすから きた ことばと いう せつが ある',
    svg: `${frame(110, 30, 140)}${swing(110, 30, 110, 12, { rider: true })}
      ${say(200, 40, 110, 56, '')}${T(255, 74, 'ぶらーん', 'tx-b')}
      ${cap('ぶらーんと さがる')}`,
  };
  F['sgn-bura'] = {
    alt: 'じしょは「ぶらんこ」を、ぎたいご「ぶらり」「ぶらん」から できた ことばかと せつめいする',
    svg: `${flow(['ぶらり', 'ぶらん', 'ぶらんこ'], 90, 60, 100, 36, [C.grayL, C.grayL, C.pale])}
      ${T(160, 160, 'ぶらさがる ようすの ことば', 'tx-s')}
      ${cap('ぶらり・ぶらんから？')}`,
  };
  F['sgn-balanco'] = {
    alt: 'ポルトガルごの バランソ（ゆれ）から きたと いう せつも あるが、じてんは「よく わからない」と して いる',
    svg: `<rect x="30" y="50" width="120" height="60" rx="12" style="fill:${C.grayL}"/>${T(90, 86, 'balanço', 'tx')}${T(90, 136, 'ポルトガルご', 'tx-s')}
      ${A('M156 80H190')}<rect x="196" y="50" width="100" height="60" rx="12" style="fill:${C.pale}"/>${T(246, 86, 'ぶらんこ？', 'tx')}${T(246, 136, 'よく わからない', 'tx-s')}
      ${cap('べつの せつも ある')}`,
  };
  F['sgn-yusa'] = {
    alt: 'へいあんじだいの わみょうるいじゅしょうでは「ゆさはり」。「ゆさぶり」とも よんだ。ゆれ うごく ようすの ことば',
    svg: `<rect x="40" y="40" width="100" height="110" rx="6" style="fill:#efe5cc;stroke:#b59f6c"/>${T(90, 90, 'ゆさはり', 'tx')}${T(90, 120, 'ゆさぶり', 'tx-s')}
      ${frame(230, 30, 100, 150)}${swing(230, 30, 90, -20, { rider: true, rs: 0.7 })}${T(230, 170, 'ゆさゆさ', 'tx-s')}
      ${cap('むかしの よびかた')}`,
  };
  F['sgn-furakoko'] = {
    alt: 'のちには「ふらここ」「ぶらここ」とも よんだ。どれも ゆれる おとで はじまる',
    svg: `${chip(70, 90, 'ふらここ', C.grayL, 44)}${chip(160, 90, 'ぶらここ', C.grayL, 44)}${chip(250, 90, 'ぶらんこ', C.pale, 44)}
      ${T(160, 160, 'ふら・ぶら で はじまる', 'tx-s')}
      ${cap('ゆれる おとの なまえ')}`,
  };
  F['sgn-kanji'] = {
    alt: 'かんじでは「鞦韆」と かき、「しゅうせん」とも よむ。「秋千」とも かく',
    svg: `<rect x="50" y="40" width="130" height="90" rx="12" style="fill:${C.grayL}"/><text class="tx-b" x="115" y="100" text-anchor="middle" style="font-size:40px">鞦韆</text>
      ${T(240, 80, 'しゅうせん', 'tx')}${T(240, 112, '秋千とも', 'tx-s')}
      ${cap('かんじの かきかた')}`,
  };
  F['sgn-spring'] = {
    alt: 'いちねんじゅう ある ゆうぐなのに、はいくでは「ぶらんこ」は はるの きご。むかし はるの ぎしきで のったから',
    svg: `${[0, 1, 2, 3, 4].map(i => `<circle cx="${50 + i * 18}" cy="${50 + (i % 2) * 12}" r="9" style="fill:${C.pink}"/>`).join('')}${T(86, 100, 'はる', 'tx-b')}
      ${frame(230, 30, 100, 160)}${swing(230, 30, 100, 14, { rider: true, shirt: C.pink })}
      ${cap('はいくでは はるの ことば')}`,
  };
  F['sgn-swing'] = {
    alt: 'えいごでは swing（スイング）。「ゆれる、ふる」と いう うごきの ことばでも ある',
    svg: `${frame(90, 30, 110)}${arc(90, 30, 100, -26, 26)}${swing(90, 30, 100, 20, { rider: true })}
      <rect x="180" y="50" width="120" height="60" rx="12" style="fill:${C.grayL}"/>${T(240, 86, 'swing', 'tx-b')}${T(240, 140, 'ゆれる・ふる', 'tx-s')}
      ${cap('えいごでは スイング')}`,
  };
  F['sgn-look'] = {
    alt: 'ブランコで ゆれる きもちを「ぶらん」「ゆさゆさ」「ふらふら」など、じぶんの ことばで いって みる',
    svg: `${frame(90, 30, 110)}${swing(90, 30, 100, -16, { rider: true })}
      ${say(170, 24, 130, 40, '')}${T(235, 50, 'ぶらん？', 'tx-s')}${say(170, 76, 130, 40, '')}${T(235, 102, 'ゆさゆさ？', 'tx-s')}${say(170, 128, 130, 40, '')}${T(235, 154, 'ふらふら？', 'tx-s')}
      ${cap('じぶんの ことばで')}`,
  };
})();
