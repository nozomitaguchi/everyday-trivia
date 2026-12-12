// したの あじの ちず（tm-）、うめぼしと つば（sv-）、よこっぱら（st-）、いきどめ（bh-）、ききて（hd-）。部品は figures-kit2.js。
// 色の約束：した＝ピンク、あまい＝きいろ、すっぱい＝みどり、しょっぱい＝あお、にがい＝むらさき、にさんかたんそ＝はいいろの つぶ、さんそ＝あおの つぶ、のう＝うすむらさき。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, drop, star, dot, bug, ng, ok, sun, moon, clock, chip, bar, flow } = window.AHA_KIT2;
  const TON = '#e79aa3', SW = C.yellow, SO = '#8cc47a', SA = C.blue, BI = C.purple;
  const tongue = (x, y, s = 1, fill = TON) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -50H40Q48 -50 48 -30V10Q48 56 0 60Q-48 56 -48 10V-30Q-48 -50 -40 -50Z" style="fill:${fill}"/><path d="M0 -44V30" style="stroke:#c97c86;stroke-width:2;fill:none"/></g>`;
  const ume = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#c0404a"/><path d="M${x - r * 0.5} ${y - r * 0.2}q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0M${x - r * 0.1} ${y + r * 0.35}q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0" style="stroke:#8e2a33;stroke-width:1.5;fill:none"/>`;
  const lemon = (x, y, r = 16) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r}" style="fill:#f1d54a"/><circle cx="${x - r * 1.3}" cy="${y}" r="${r * 0.18}" style="fill:#e3c23a"/>`;
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10Q-56 -30 -20 -40Q0 -56 24 -42Q56 -36 52 0Q56 26 30 30Q0 40 -24 30Q-50 30 -50 10Z" style="fill:#d9d2ee;stroke:${C.purple};stroke-width:2"/></g>`;
  const dog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="20" rx="34" ry="18" style="fill:${C.brown}"/><rect x="-26" y="30" width="8" height="22" rx="3" style="fill:${C.brown}"/><rect x="18" y="30" width="8" height="22" rx="3" style="fill:${C.brown}"/><circle cx="36" cy="-2" r="18" style="fill:${C.brown}"/><ellipse cx="28" cy="-14" rx="6" ry="12" style="fill:#8a6440"/><circle cx="42" cy="-6" r="2.2" class="coal"/><circle cx="54" cy="0" r="3" class="coal"/></g>`;
  const drool = (x, y) => drop(x, y, 0.8, C.waterL);
  const mouth = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="40" ry="26" style="fill:#c9634e"/><ellipse cy="10" rx="26" ry="12" style="fill:${TON}"/></g>`;
  const runner = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 52L-18 78M6 52L20 74" style="stroke:${C.pants};stroke-width:10;stroke-linecap:round"/><rect x="-14" y="18" width="28" height="38" rx="12" transform="rotate(10)" style="fill:${o.shirt || C.shirt}"/><path d="M-10 26L-26 40M12 26L26 14" style="stroke:${C.skin};stroke-width:6;stroke-linecap:round"/>${face(4, 0, 1, o)}</g>`;
  const hand = (x, y, s = 1, flip = 1, col = C.skin) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><rect x="-14" y="-6" width="28" height="30" rx="10" style="fill:${col}"/>${[-11, -4, 3, 10].map(dx => `<rect x="${dx - 3}" y="-26" width="7" height="24" rx="3.5" style="fill:${col}"/>`).join('')}<rect x="12" y="2" width="16" height="7" rx="3.5" transform="rotate(-30 12 6)" style="fill:${col}"/></g>`;

  // ---------- したの あじの ちず ----------
  F['tongue-taste-map'] = {
    alt: 'したの さき・よこ・おくを いろわけした むかしの ちずに、ばつが ついて いる',
    svg: `${tongue(110, 90, 1.25)}<path d="M66 130Q110 168 154 130V110H66Z" style="fill:${SW};opacity:.8"/><path d="M60 40V100H72V40ZM148 40V100H160V40Z" style="fill:${SO};opacity:.85"/><path d="M62 30H158V44H62Z" style="fill:${BI};opacity:.8"/>
      ${ng(110, 90, 40)}${T(250, 70, 'あまいは さき？', 'tx-s')}${T(250, 96, 'にがいは おく？', 'tx-s')}${T(250, 130, 'ちがうよ！', 'tx-b')}
      ${cap('したの ちずは ほんと？')}`,
  };
  F['tm-oldmap'] = {
    alt: 'むかしの ほんに のって いた したの ちず。さきが あまい、よこが すっぱい と しょっぱい、おくが にがい',
    svg: `${tongue(110, 92, 1.2)}<path d="M68 130Q110 164 152 130V112H68Z" style="fill:${SW}"/><path d="M60 80V112H72V80ZM148 80V112H160V80Z" style="fill:${SA}"/><path d="M60 40V80H72V40ZM148 40V80H160V40Z" style="fill:${SO}"/><path d="M62 30H158V44H62Z" style="fill:${BI}"/>
      ${[[SW, 'あまい'], [SA, 'しょっぱい'], [SO, 'すっぱい'], [BI, 'にがい']].map(([c, n], i) => `<rect x="214" y="${38 + i * 30}" width="18" height="18" rx="4" style="fill:${c}"/>${T(240, 52 + i * 30, n, 'tx-s', 'start')}`).join('')}
      ${cap('むかしの ほんの ちず')}`,
  };
  F['tm-1901'] = {
    alt: 'せんきゅうひゃくいちねんの ドイツの ろんぶんの グラフが、せんきゅうひゃくよんじゅうにねんに アメリカの ほんで かきなおされ、よみまちがえられた',
    svg: `<rect x="30" y="30" width="100" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M42 120Q62 60 80 100T118 70" style="stroke:${C.red};stroke-width:2.5;fill:none"/>${T(80, 156, 'ドイツの ろんぶん', 'tx-s')}
      ${A('M138 85H178')}<rect x="186" y="30" width="100" height="110" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M198 120Q218 50 236 110T274 60" style="stroke:${C.blue};stroke-width:2.5;fill:none"/>${T(236, 156, 'アメリカの ほん', 'tx-s')}
      ${cap('ずを よみまちがえた')}`,
  };
  F['tm-everywhere'] = {
    alt: 'したの どこに さとうの みずを つけても、あまいと かんじる',
    svg: `${tongue(110, 92, 1.2)}${[[110, 150], [66, 100], [154, 100], [110, 50], [90, 70], [130, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${SW};stroke:#ffffff;stroke-width:2"/>`).join('')}
      ${T(250, 86, 'どこでも', 'tx-b')}${T(250, 112, 'あまい！', 'tx-b')}
      ${cap('どの あじも どこでも かんじる')}`,
  };
  F['tm-threshold'] = {
    alt: 'ばしょに よって、どれくらい うすい あじまで わかるかに すこし さが ある。でも かんじる つよさは おなじ',
    svg: `${['さき', 'よこ', 'おく'].map((n, i) => `${T(60, 62 + i * 40, n, 'tx-s')}<rect x="90" y="${48 + i * 40}" width="${[150, 140, 145][i]}" height="18" rx="6" style="fill:${SW}"/>`).join('')}
      ${T(250, 160, 'ほとんど おなじ', 'tx-s')}
      ${cap('さは ほんの すこしだけ')}`,
  };
  F['tm-1974'] = {
    alt: 'せんきゅうひゃくななじゅうよねんに、もう いちど しらべた ひとが、どの あじも したの どこでも かんじると たしかめた',
    svg: `${adult(80, 50, 1, { hair: 'pony' })}<rect x="120" y="70" width="40" height="30" rx="4" style="fill:#ffffff;stroke:${C.gray}"/><path d="M128 80h24M128 90h18" class="ln thin"/>
      ${tongue(240, 90, 0.9)}${ok(240, 90, 36)}
      ${cap('もう いちど しらべて たしかめた')}`,
  };
  F['tm-center'] = {
    alt: 'したの まんなかの うえの ほうには、あじを かんじる つぶが ほとんど ない。ふちに そって おおい',
    svg: `${tongue(160, 92, 1.25)}${[[105, 60], [104, 90], [108, 120], [126, 148], [160, 158], [194, 148], [212, 120], [216, 90], [215, 60], [130, 42], [190, 42]].map(([x, y]) => dot(x, y, 5, '#b05666')).join('')}
      <ellipse cx="160" cy="80" rx="24" ry="30" style="fill:none;stroke:#ffffff;stroke-width:2;stroke-dasharray:4 4"/>${L('M184 70L250 50')}${T(270, 46, 'まんなかは', 'tx-s')}${T(270, 64, 'すくない', 'tx-s')}
      ${cap('つぶは ふちに おおい')}`,
  };
  F['tm-look'] = {
    alt: 'めんぼうに さとうの みずを つけて、したの さき・よこ・おくに そっと つける。おくまで いれない',
    svg: `${face(90, 96, 2.4, { mouth: 'open' })}<path d="M120 124L230 70" style="stroke:#ffffff;stroke-width:6;stroke-linecap:round"/><path d="M120 124L230 70" style="stroke:${C.gray};stroke-width:1"/><ellipse cx="118" cy="125" rx="7" ry="5" style="fill:#ffffff;stroke:${C.gray}"/>
      <rect x="236" y="70" width="40" height="50" rx="6" style="fill:${C.waterL};stroke:${C.gray}"/>${T(256, 140, 'さとうの みず', 'tx-s')}
      ${cap('そっと つけて みよう')}`,
  };

  // ---------- うめぼしと つば ----------
  F['saliva-umeboshi'] = {
    alt: 'うめぼしを みた だけで、こどもの くちに つばが でて くる',
    svg: `${face(110, 96, 2.6, { mouth: 'sour', blush: true })}${drool(132, 140)}${ume(240, 96, 30)}${A('M200 96H170')}
      ${cap('みた だけで つばが でる？')}`,
  };
  F['sv-reflex'] = {
    alt: 'たべものが くちに はいると、だれでも しぜんに つばが でる。うまれつきの はんしゃ',
    svg: `${mouth(160, 90, 1.6)}<circle cx="160" cy="88" r="12" style="fill:${C.brown}"/>${drool(110, 80)}${drool(210, 80)}${drool(122, 110)}${drool(198, 110)}
      ${cap('くちに はいると つばが でる（うまれつき）')}`,
  };
  F['sv-pavlov'] = {
    alt: 'えさを やる ときに メトロノームの おとを きかせて いると、いぬは おとだけで よだれを だすように なった',
    svg: `<path d="M50 140L70 50H90L110 140Z" style="fill:${C.brown}"/><path d="M80 130L96 60" style="stroke:#333;stroke-width:2"/>${T(80, 160, 'カチ カチ', 'tx-s')}
      ${dog(190, 80, 1.1)}${drool(256, 100)}${drool(252, 120)}${T(200, 160, 'よだれ', 'tx-s')}
      ${cap('おとだけで よだれ')}`,
  };
  F['sv-learn'] = {
    alt: 'けいけんと がくしゅうで みに つく はんしゃを じょうけんはんしゃ と いう。おとだけを つづけると、だんだん でなく なる',
    svg: `${flow(['おと', 'えさ', 'よだれ'], 70, 60, 100, 28, ['#ece3c6', C.pale, C.waterL])}
      ${T(60, 130, 'くりかえすと', 'tx-s')}${A('M110 126H150')}${chip(190, 126, 'おと', '#ece3c6', 24)}${A('M218 126H246')}${chip(276, 126, 'よだれ', C.waterL, 26)}
      ${cap('じょうけんはんしゃ')}`,
  };
  F['sv-never'] = {
    alt: 'うめぼしを たべた ことの ある ひとは みると つばが でる。たべた ことの ない ひとは でない',
    svg: `${box(14, 20, 140, 140, '#fbeee6')}${box(166, 20, 140, 140, C.grayL)}
      ${ume(50, 60, 16)}${face(100, 90, 1.5, { mouth: 'sour' })}${drool(118, 118)}${T(84, 150, 'たべた こと ある', 'tx-s')}
      ${ume(202, 60, 16)}${face(252, 90, 1.5, { mouth: 'flat' })}${T(236, 150, 'たべた こと ない', 'tx-s')}
      ${cap('すっぱい おもいでが あるから')}`,
  };
  F['sv-lemon'] = {
    alt: 'ポテトチップス、チーズの パン、レモン、きの ブロックを みせて つばの りょうを はかった。レモンと すきな たべもので いちばん おおい',
    svg: `${[['チップス', 70, '#e5b844'], ['パン', 40, '#e8cf9a'], ['レモン', 72, '#f1d54a'], ['きの はこ', 18, C.brown]].map(([n, h, c], i) => `<rect x="${44 + i * 66}" y="${150 - h}" width="40" height="${h}" rx="4" style="fill:${c}"/>${T(64 + i * 66, 168, n, 'tx-s')}`).join('')}
      ${T(40, 60, 'つばの りょう', 'tx-s', 'start')}
      ${cap('すっぱい ものは よく でる', 194)}`,
  };
  F['sv-imagine'] = {
    alt: 'たべて いる ところを おもいうかべると、つばが もっと ふえた',
    svg: `${face(100, 100, 2.4, { eyes: 'closed', mouth: 'smile' })}<ellipse cx="220" cy="66" rx="70" ry="38" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/><circle cx="170" cy="112" r="6" style="fill:#ffffff;stroke:${C.gray}"/>${lemon(206, 66, 16)}${T(250, 72, 'ぱくっ', 'tx-s')}
      ${drool(126, 140)}${drool(116, 152)}
      ${cap('おもいうかべると もっと でる')}`,
  };
  F['sv-look'] = {
    alt: 'うめぼしや レモンの え を みて、すっぱいと おもいうかべる。くちの なかが どう なるか たしかめる',
    svg: `<rect x="40" y="40" width="110" height="90" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${ume(72, 86, 18)}${lemon(116, 86, 14)}
      ${face(230, 90, 2.2, { mouth: 'sour' })}${drool(250, 132)}
      ${cap('えを みて くちの なかを たしかめよう')}`,
  };

  // ---------- よこっぱら ----------
  const belly = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-60" width="80" height="120" rx="30" style="fill:${C.skin}"/></g>`;
  F['exercise-side-stitch'] = {
    alt: 'はしって いる こどもが、おなかの よこを おさえて いたがって いる',
    svg: `${runner(130, 60, 1.4, { mouth: 'sour' })}<circle cx="150" cy="104" r="12" style="fill:none;stroke:${C.red};stroke-width:3"/><path d="M168 96l10 -6M170 108l12 0M166 120l10 6" style="stroke:${C.red};stroke-width:2.5"/>
      ${T(250, 90, 'いたた…', 'tx')}
      ${cap('どうして よこっぱらが いたい？')}`,
  };
  F['st-where'] = {
    alt: 'おなかの かたがわが いたく なる。はしると はじまり、やすむと とまる',
    svg: `${belly(80, 96, 1)}<circle cx="104" cy="76" r="16" style="fill:${C.red};opacity:.6"/>${T(80, 168, 'かたがわ', 'tx-s')}
      ${chip(200, 70, 'はしる', C.pale, 26)}${A('M228 70H244')}${T(272, 76, 'いたい', 'tx-s')}
      ${chip(200, 130, 'やすむ', C.waterL, 26)}${A('M228 130H244')}${T(272, 136, 'とまる', 'tx-s')}
      ${cap('やすむと おさまる')}`,
  };
  F['st-unknown'] = {
    alt: 'なぜ いたく なるのかは、まだ はっきり わかって いない。いくつもの せつが ある',
    svg: `${chip(160, 86, '？', C.pale, 34, 'tx-b')}${['おうかくまく', 'じんたい', 'ちょう', 'しんけい', 'ふくまく'].map((n, i) => { const a = (i * 72 - 90) * Math.PI / 180; return chip(160 + Math.cos(a) * 110, 90 + Math.sin(a) * 62, n, C.grayL, 30); }).join('')}
      ${cap('まだ わかって いない', 194)}`,
  };
  F['st-diaphragm'] = {
    alt: 'むかしの せつ：いきを する ための きんにく おうかくまくに ちが たりない。でも うんどうちゅうは おうかくまくも はたらいて いるので、いまは にんきが ない',
    svg: `${belly(90, 96, 1)}<path d="M54 70Q90 40 126 70" style="stroke:${C.red};stroke-width:5;fill:none"/>${T(90, 168, 'おうかくまく', 'tx-s')}
      ${T(230, 70, 'ちが たりない？', 'tx-s')}${ng(230, 110, 18)}
      ${cap('むかしの せつ')}`,
  };
  F['st-ligament'] = {
    alt: 'はしる ときの ゆれで じんたいが ひっぱられる せつ。でも ゆれない すいえいや じてんしゃでも いたく なる',
    svg: `${belly(80, 96, 1)}<path d="M60 56Q80 50 100 56" style="stroke:${C.red};stroke-width:4;fill:none"/><ellipse cx="80" cy="96" rx="20" ry="14" style="fill:#c9a090"/><path d="M80 58V82" style="stroke:${C.gray};stroke-width:2"/><path d="M140 80v-14M140 112v14" class="arw"/>
      <path d="M190 120q20 -10 40 0t40 0" style="stroke:${C.water};stroke-width:4;fill:none"/>${face(220, 104, 0.8)}${T(240, 150, 'すいえいでも いたい', 'tx-s')}
      ${cap('ゆれだけでは せつめい できない')}`,
  };
  F['st-peritoneum'] = {
    alt: 'いま ゆうりょくな せつ：おなかの なかの ぞうきを つつむ まく ふくまくの うちがわと そとがわが こすれて しげきされる',
    svg: `<rect x="40" y="40" width="240" height="110" rx="40" style="fill:#f6d5cf;stroke:${C.red};stroke-width:3"/><rect x="60" y="56" width="200" height="78" rx="30" style="fill:#fbe7e2;stroke:${C.red};stroke-width:2;stroke-dasharray:6 3"/>
      <path d="M140 44l6 6M154 44l6 6M168 44l6 6" style="stroke:${C.red};stroke-width:2"/>${T(160, 102, 'ふくまく', 'tx')}${A('M100 160H140')}${A('M220 160H180')}
      ${cap('まくが こすれる？')}`,
  };
  F['st-food'] = {
    alt: 'たべたり のんだり した すぐ あとに はしると、よこっぱらが いたく なりやすい。あまい ジュースや スポーツドリンクは みずより いたく なりやすかった',
    svg: `<rect x="40" y="60" width="40" height="70" rx="6" style="fill:#f0a64a"/>${T(60, 150, 'ジュース', 'tx-s')}<rect x="100" y="60" width="40" height="70" rx="6" style="fill:#8fc3e6"/>${T(120, 150, 'スポーツ', 'tx-s')}
      <rect x="160" y="80" width="40" height="50" rx="6" style="fill:${C.waterL};stroke:${C.gray}"/>${T(180, 150, 'みず', 'tx-s')}
      <path d="M40 50V42H140V50" style="stroke:${C.red};stroke-width:2.5;fill:none"/>${T(90, 34, 'いたく なりやすい', 'tx-s')}${T(250, 100, 'みずより', 'tx-s')}${T(250, 118, 'おおかった', 'tx-s')}
      ${cap('のんで すぐは いたく なりやすい')}`,
  };
  F['st-wait'] = {
    alt: 'うんどうの まえの しょくじは すくなめに。あぶらや せんいの おおい たべものの あとは しばらく あける',
    svg: `<ellipse cx="80" cy="110" rx="50" ry="16" style="fill:#ffffff;stroke:${C.gray}"/><circle cx="80" cy="98" r="16" style="fill:${C.pale}"/>${T(80, 150, 'すくなめ', 'tx-s')}
      ${clock(190, 90, 30, 1, 0)}${A('M230 90H250')}${runner(280, 54, 0.8)}
      ${cap('たべたら しばらく まつ')}`,
  };
  F['st-look'] = {
    alt: 'よこっぱらが いたく なったら、はしるのを やめて やすむ。いたみが つづく とき、むねが いたい ときは おとなに いう',
    svg: `${kid(90, 60, 1.2, { mouth: 'flat' })}${T(90, 172, 'やすむ', 'tx-s')}${A('M140 110H180')}
      ${adult(240, 40, 1)}${T(240, 172, 'つづいたら おとなに', 'tx-s')}
      ${cap('いたく なったら やすもう', 194)}`,
  };

  // ---------- いきどめ ----------
  const co2 = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.gray}"/>`;
  const o2 = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.water}"/>`;
  F['breathing-hold'] = {
    alt: 'いきを とめて いた こどもが、くるしく なって ぷはっと いきを する',
    svg: `${face(90, 90, 2.4, { mouth: 'flat', blush: true })}<path d="M70 70h40" class="ln thin"/>${T(90, 160, 'んーっ', 'tx-s')}${A('M150 90H180')}
      ${face(240, 90, 2.4, { mouth: 'open' })}${T(240, 160, 'ぷはっ', 'tx-b')}
      ${cap('どうして ずっと とめられない？')}`,
  };
  F['bh-center'] = {
    alt: 'いきは、のうの おくの こきゅうちゅうすうが じどうで うごかして いる。ねて いる あいだも つづく',
    svg: `${brain(110, 80, 1.1)}<circle cx="120" cy="114" r="10" style="fill:${C.red}"/>${L('M130 118L180 150')}${T(214, 160, 'こきゅうちゅうすう', 'tx-s')}
      ${moon(260, 50, 14)}${T(260, 96, 'ねて いても', 'tx-s')}${T(260, 114, 'うごく', 'tx-s')}
      ${cap('のうが じどうで うごかす', 194)}`,
  };
  F['bh-rate'] = {
    alt: 'おとなが やすんで いる ときの いきの かいすうは、いっぷんかんに じゅうにかいから にじゅっかい くらい',
    svg: `${clock(90, 90, 40, 12, 0)}${T(90, 154, 'いっぷんかん', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<path d="M${170 + i * 32} 96q8 -16 16 0" style="stroke:${C.water};stroke-width:4;fill:none"/>`).join('')}${T(230, 140, 'じゅうに〜にじゅっかい', 'tx-s')}
      ${cap('おとなが やすんで いる とき')}`,
  };
  F['bh-will'] = {
    alt: 'はなす、うたう、いきを とめる。じぶんの いしでも いきを かえられる',
    svg: `${[['はなす', 'open'], ['うたう', 'o'], ['とめる', 'flat']].map(([n, m], i) => `${face(70 + i * 90, 86, 1.6, { mouth: m })}${T(70 + i * 90, 136, n, 'tx-s')}`).join('')}
      <path d="M150 64l6 -10M160 66l10 -6" style="stroke:${C.blue};stroke-width:2"/>
      ${cap('じぶんでも かえられる')}`,
  };
  F['bh-sensor'] = {
    alt: 'のう、しんぞうから でる ふとい けっかん、くびの けっかんに、ちの なかの さんそと にさんかたんそを かんじる センサーが ある',
    svg: `${face(110, 50, 1.4)}<rect x="88" y="76" width="44" height="90" rx="14" style="fill:${C.skin};opacity:.7"/><path d="M104 74V140M116 74V140" style="stroke:${C.red};stroke-width:4"/>
      ${star(110, 40, 7)}${star(104, 82, 7)}${star(112, 120, 7)}
      ${T(230, 54, 'のう', 'tx-s')}${T(230, 86, 'くびの けっかん', 'tx-s')}${T(230, 122, 'ふとい けっかん', 'tx-s')}
      ${L('M120 40L200 50')}${L('M112 82L180 82')}${L('M120 120L176 118')}
      ${cap('ちの なかを みはる', 194)}`,
  };
  F['bh-co2'] = {
    alt: 'ちの なかの にさんかたんそが ふえると、いちばん つよい あいずに なって、いきが ふかく はやく なる',
    svg: `<rect x="30" y="50" width="110" height="80" rx="12" style="fill:#f6d5cf"/>${[[50, 70], [70, 90], [90, 70], [110, 100], [60, 112], [120, 74], [90, 112], [80, 80]].map(([x, y]) => co2(x, y, 7)).join('')}${T(85, 150, 'にさんかたんそ', 'tx-s')}
      ${A('M150 90H180')}${brain(240, 80, 0.8)}${T(240, 84, 'いきを して！', 'tx-s')}
      ${cap('いちばん つよい あいず')}`,
  };
  F['bh-why'] = {
    alt: 'いきを とめると にさんかたんそが そとへ でられず たまって いく。だから のうの あいずが どんどん つよく なる',
    svg: `${[0, 1, 2].map(i => `<rect x="${30 + i * 96}" y="${120 - 30 - i * 20}" width="70" height="${30 + i * 20}" rx="6" style="fill:${C.grayL}"/>${Array.from({ length: 2 + i * 3 }, (_, k) => co2(42 + i * 96 + (k % 4) * 15, 110 - Math.floor(k / 4) * 15, 5)).join('')}`).join('')}
      ${A('M40 150H280')}${T(160, 168, 'とめて いる じかん', 'tx-s')}
      ${cap('とめると たまって いく', 194)}`,
  };
  F['bh-look'] = {
    alt: 'しずかに すわって、いっぷんかんに なんかい いきを するか おとなと かぞえる。みずの なかで いきを とめる きょうそうは しない',
    svg: `${kid(80, 50, 1.2)}${clock(170, 70, 26, 12, 0)}${T(170, 118, 'いち、に…', 'tx-s')}
      <rect x="216" y="80" width="90" height="56" rx="8" style="fill:${C.waterL}"/>${face(260, 100, 0.8, { mouth: 'flat' })}${ng(260, 108, 30)}
      ${cap('かぞえて みよう', 192)}`,
  };

  // ---------- ききて ----------
  const person = (x, y, s, right) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="9" style="fill:${right ? C.blue : C.orange}"/><rect x="-8" y="10" width="16" height="22" rx="6" style="fill:${right ? C.blue : C.orange}"/></g>`;
  F['handedness-right'] = {
    alt: 'みぎてで えんぴつを もつ こどもが おおく、ひだりての こどもは すこし',
    svg: `${hand(100, 96, 2, -1)}<path d="M80 50L120 20" style="stroke:${C.yellow};stroke-width:7;stroke-linecap:round"/>${T(100, 168, 'みぎて', 'tx-s')}
      ${hand(220, 96, 2, 1)}<path d="M240 50L200 20" style="stroke:${C.yellow};stroke-width:7;stroke-linecap:round"/>${T(220, 168, 'ひだりて', 'tx-s')}
      ${cap('どうして みぎが おおい？')}`,
  };
  F['hd-ratio'] = {
    alt: 'じゅうにんの うち くにんが みぎきき、ひとりが ひだりきき',
    svg: `${Array.from({ length: 10 }, (_, i) => person(40 + i * 27, 70, 1.2, i < 9)).join('')}
      <rect x="40" y="130" width="18" height="14" rx="3" style="fill:${C.blue}"/>${T(64, 142, 'みぎきき', 'tx-s', 'start')}<rect x="180" y="130" width="18" height="14" rx="3" style="fill:${C.orange}"/>${T(204, 142, 'ひだりきき', 'tx-s', 'start')}
      ${cap('じゅうにんに くにんが みぎきき')}`,
  };
  F['hd-brain'] = {
    alt: 'みぎては のうの ひだりがわが、ひだりては のうの みぎがわが うごかして いる',
    svg: `<path d="M160 30Q110 20 104 70Q110 110 160 110Z" style="fill:#c8d9e6;stroke:${C.blue};stroke-width:2"/><path d="M160 30Q210 20 216 70Q210 110 160 110Z" style="fill:#f4d9c0;stroke:${C.orange};stroke-width:2"/>
      ${T(130, 74, 'ひだり', 'tx-s')}${T(190, 74, 'みぎ', 'tx-s')}
      ${hand(60, 140, 1.1, -1)}${hand(260, 140, 1.1, 1)}${T(60, 176, 'ひだりて', 'tx-s')}${T(260, 176, 'みぎて', 'tx-s')}
      <path d="M130 108Q200 140 240 140" class="arw" style="stroke:${C.blue}"/><path d="M190 108Q120 140 80 140" class="arw" style="stroke:${C.orange}"/>
      ${T(160, 196, 'いれかわって つながる', 'tx')}`,
  };
  F['hd-genes'] = {
    alt: 'ふたごの けんきゅうでは、ききてが いでんで きまる ぶぶんは よんぶんの いちくらい',
    svg: `<circle cx="110" cy="90" r="56" style="fill:${C.grayL}"/><path d="M110 90V34A56 56 0 0 1 166 90Z" style="fill:${C.purple}"/>
      ${L('M140 56L186 40')}${T(196, 38, 'いでん', 'tx-s', 'start')}${T(92, 110, 'それいがい', 'tx-s')}
      ${face(230, 84, 1.3)}${face(272, 84, 1.3)}${T(251, 130, 'ふたご', 'tx-s')}
      ${cap('いでんは よんぶんの いち')}`,
  };
  F['hd-age'] = {
    alt: 'ろくかげつから いっさいの あかちゃんでは すきな てが ある こは すくないが、いっさいはん から にさいでは ほとんどの こに ある',
    svg: `${bar(110, 60, 120 * 0.39, 26, C.blue, 'あかちゃん')}${bar(110, 104, 120 * 0.97, 26, C.blue, 'にさい')}<rect x="110" y="60" width="120" height="26" rx="4" style="fill:none;stroke:${C.gray}"/><rect x="110" y="104" width="120" height="26" rx="4" style="fill:none;stroke:${C.gray}"/>
      ${T(260, 78, 'すこし', 'tx-s', 'start')}${T(260, 122, 'ほとんど', 'tx-s', 'start')}
      ${cap('すきな てが ある こ')}`,
  };
  F['hd-primates'] = {
    alt: 'さるの なかまと くらべると、ひとが いちばん みぎに かたよって いた',
    svg: `<path d="M40 140H280" style="stroke:${C.gray};stroke-width:2"/><path d="M160 134V146" style="stroke:${C.gray};stroke-width:2"/>${T(50, 160, 'ひだり', 'tx-s')}${T(270, 160, 'みぎ', 'tx-s')}
      ${[[90, 'オランウータン'], [170, 'チンパンジー'], [180, 'ゴリラ']].map(([x, n], i) => `${dot(x, 120, 6, C.brown)}${T(x, 100 - i * 18, n, 'tx-s')}`).join('')}
      ${face(262, 110, 1)}${T(262, 80, 'ひと', 'tx-b')}
      ${cap('ひとは とくに みぎより', 192)}`,
  };
  F['hd-why'] = {
    alt: 'ひとが にほんの あしで あるくように なった ことと、のうが おおきく なった ことが、みぎききの おおさに かんけいして いると いう かんがえ',
    svg: `${kid(80, 36, 1.3)}${T(80, 160, 'にほんの あしで あるく', 'tx-s')}
      ${brain(236, 84, 0.9)}${T(236, 160, 'おおきな のう', 'tx-s')}${T(160, 96, '＋', 'tx-b')}
      ${cap('かんけいが あるらしい', 192)}`,
  };
  F['hd-look'] = {
    alt: 'ボールを なげる、スプーンを もつ、はさみ、はみがき。かぞく みんなが どっちの てを つかうか ひょうに する',
    svg: `<rect x="30" y="30" width="260" height="130" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${['', 'ボール', 'スプーン', 'はみがき'].map((n, i) => T(80, 56 + i * 32, n, 'tx-s')).join('')}${['パパ', 'ママ', 'わたし'].map((n, i) => T(160 + i * 50, 56, n, 'tx-s')).join('')}
      ${[[0, 0, 1], [0, 1, 1], [1, 0, 0], [1, 1, 1], [2, 0, 1], [2, 1, 1], [0, 2, 1], [1, 2, 0], [2, 2, 1]].map(([c, r, right]) => T(160 + c * 50, 88 + r * 32, right ? 'みぎ' : 'ひだり', 'tx-s')).join('')}
      ${cap('どっちの てを つかう？', 186)}`,
  };

  // ---------- みがきで たした え（いき・よこっぱら） ----------
  F['bh-twitch'] = {
    alt: 'いきを とめて いると、おわりの ほうで おうかくまくが かってに ぴくぴく うごきだす',
    svg: `<path d="M60 130Q160 70 260 130" style="fill:none;stroke:#b0644f;stroke-width:10"/>${[100, 160, 220].map(x => `<path d="M${x} 150l-6 10h12z" style="fill:#b0644f"/>`).join('')}${T(160, 50, 'ぴく ぴく', 'tx')}${sub('かってに うごく おうかくまく', 186)}`,
  };
  F['bh-o2'] = {
    alt: 'しずかに して いても、1ぷんに やく 0.3リットルの さんそが ちに はいり、おなじくらいの にさんかたんそが でて いく',
    svg: `${chip(90, 90, 'さんそ 0.3', '#6a98bd', 40)}${A('M134 80H186')}${A('M186 104H134')}${chip(230, 90, 'にさんか たんそ', '#9a9a9a', 44)}${sub('1ぷんごとに いれかわる', 180)}`,
  };
  F['st-sports'] = {
    alt: 'よこっぱらが いたく なった ひとの わりあい。すいえい 75%、ランニング 69%、じょうば 62%、じてんしゃ 32%',
    svg: `${bar(110, 34, 75 * 1.8, 24, '#6a98bd', 'すいえい', '75%')}${bar(110, 70, 69 * 1.8, 24, '#e09d62', 'ランニング', '69%')}${bar(110, 106, 62 * 1.8, 24, '#b0835a', 'じょうば', '62%')}${bar(110, 142, 32 * 1.8, 24, '#2e8a63', 'じてんしゃ', '32%')}${sub('すいえいや ランニングに おおい', 192)}`,
  };
})();
