// ごみしゅうしゅうしゃ（2）: きほん（trivia/garbage-truck-basics.md）と、エンジンが うなる わけ（trivia/garbage-truck-pto.md）。
// きほん: くにの きまりの 4つの じょうけん → 2トンしゃ → とうにゅうぐちの たかさ → おすいタンク → なかま → みてみよう。
// PTO: エンジンから ちからを わける → とめられない → おと → でんきの くるま → CO2の くらべ → あんぜん → みてみよう。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, person, kid, ok, ng, q } = window.AHA_CAR;
  const { truck, bag, rotor, label, lead, plate, cyl } = window.AHA_GT;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const num = (x, y, n, cls = 'yellow') => `<circle class="${cls}" cx="${x}" cy="${y}" r="10"/><circle class="ln thin" cx="${x}" cy="${y}" r="10"/>${T(x, y + 4, n, 'tx-k')}`;
  // おとの なみ（みぎむき）
  const waves = (x, y, n = 3, s = 1) => Array.from({ length: n }, (_, i) => `<path class="ln thin s-soft" d="M${x + i * 8 * s} ${y - (8 + i * 5) * s}q${(6 + i * 2) * s} ${(8 + i * 5) * s} 0 ${(16 + i * 10) * s}"/>`).join('');
  // エンジン（はこに ギザギザ）
  const engine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-24, -18, 48, 36, 'gray', 4)}<path class="ln thin" d="M-16 -18v-8h10v8M6 -18v-8h10v8"/><circle class="white" cx="0" cy="2" r="9"/><circle class="ln thin" cx="0" cy="2" r="9"/><path class="ln thin" d="M0 -7v18M-9 2h18"/></g>`;
  // ポンプ（まるに はね）
  const pump = (x, y, r = 16) => `<circle class="blue" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/><path class="ln thin" style="stroke:#fff" d="M${x - r * 0.6} ${y}h${r * 1.2}M${x} ${y - r * 0.6}v${r * 1.2}"/>`;
  // シリンダ（つつと ぼう）
  const cylinder = (x, y, w = 60, ext = 26) => `${box(x, y - 8, w, 16, 'gray', 3)}<rect class="white" x="${x + w}" y="${y - 3}" width="${ext}" height="6"/><rect class="ln thin" x="${x + w}" y="${y - 3}" width="${ext}" height="6"/>`;
  // でんち
  const battery = (x, y, w = 40, h = 24, lv = 0.7) => `${box(x, y, w, h, 'white', 3)}<rect class="green" x="${x + 3}" y="${y + 3}" width="${(w - 6) * lv}" height="${h - 6}" rx="2"/><rect class="gray" x="${x + w}" y="${y + h / 2 - 5}" width="4" height="10"/>`;
  // コンセント
  const plug = (x, y) => `${box(x - 14, y - 18, 28, 36, 'white', 5)}<rect class="coal" x="${x - 7}" y="${y - 9}" width="4" height="10"/><rect class="coal" x="${x + 3}" y="${y - 9}" width="4" height="10"/><circle class="coal" cx="${x}" cy="${y + 9}" r="2.5"/>`;
  // けむり
  const smoke = (x, y) => `<circle class="gray" cx="${x}" cy="${y}" r="6" opacity=".5"/><circle class="gray" cx="${x - 10}" cy="${y - 10}" r="8" opacity=".4"/><circle class="gray" cx="${x - 22}" cy="${y - 22}" r="10" opacity=".3"/>`;
  // バーの ぼう（よこ）
  const bar = (x, y, w, cls, txt, val) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="18" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="18" rx="3"/>${T(x - 6, y + 13, txt, 'tx-s', 'end')}${T(x + w + 6, y + 13, val, 'tx-s', 'start')}`;

  // ======================= きほん =======================
  F['garbage-truck-basics'] = {
    alt: 'ごみしゅうしゅうしゃは、ごみを ためる はこと、うしろで ごみを おしこむ きかいを のせた トラック',
    svg: `
      ${truck(30, 160, 1, { cut: true, plate: 120, fill: true, tight: true, mech: rotor(256, -50, 16, 210) })}
      ${label(62, 34, 'うんてんせき')}${lead('M62 40V78')}
      ${label(160, 34, 'ためる はこ')}${lead('M160 40V58')}
      ${label(266, 34, 'おしこむ きかい')}${lead('M266 40L262 96')}`,
  };
  F['gb-def'] = {
    alt: 'くにの きまりでは「じんかいしゃ」。ごみだけを はこぶ ための くるまで、4つの じょうけんを そなえた もの。さんすいしゃや はんばいしゃと ならぶ くるまの かたちの ひとつ',
    svg: `
      ${T(160, 26, 'くにの きまりの なまえ', 'tx')}
      ${box(90, 38, 140, 44, 'yellow', 8)}${T(160, 67, 'じんかいしゃ', 'tx-b')}
      ${T(160, 102, 'ごみだけを はこぶ くるま', 'tx-s')}
      ${box(16, 126, 88, 40, 'white')}${T(60, 151, 'さんすいしゃ', 'tx-s')}
      ${box(116, 126, 88, 40, 'pale')}${T(160, 151, 'じんかいしゃ', 'tx-k')}
      ${box(216, 126, 88, 40, 'white')}${T(260, 151, 'はんばいしゃ', 'tx-s')}
      ${T(160, 190, 'とくべつな にもつを はこぶ くるまの なかま', 'tx-s')}`,
  };
  F['gb-four'] = {
    alt: '4つの じょうけん。1 ためる はこと、うんてんせきとの あいだの かべ。2 いれる くち。3 おくる いたと だす しくみ。4 うごかす ちからと そうさする もの',
    svg: `
      ${truck(30, 150, 1, { cut: true, plate: 150, mech: rotor(256, -50, 16, 210) })}
      <path class="ln" style="stroke-width:5" d="M95 46V128"/>
      ${num(98, 30, '1')}${label(124, 34, 'かべ', 'tx-s', 'start')}
      ${num(270, 30, '2')}${label(270, 192, 'いれる くち')}${lead('M270 182L270 128')}
      ${num(200, 92, '3', 'orange')}${label(180, 192, 'おくる・だす いた')}${lead('M184 182L184 140')}
      ${num(52, 176, '4', 'green')}${label(52, 198, 'うごかす ちから')}`,
  };
  F['gb-four-verbs'] = {
    alt: '4つの じょうけんは、ためる・いれる・おくる と だす・うごかす',
    svg: `
      ${[['ためる', 'blue', 'はこ'], ['いれる', 'gray', 'くち'], ['おくる・だす', 'orange', 'いた'], ['うごかす', 'green', 'ちから']].map(([v, c, n], i) => {
        const x = 40 + i * 80;
        return `${num(x, 44, String(i + 1))}${box(x - 34, 66, 68, 54, c, 8)}${T(x, 98, n, 'tx-w')}${T(x, 144, v, 'tx-s')}${i < 3 ? A(`M${x + 36} 93h8`) : ''}`;
      }).join('')}
      ${T(160, 184, 'ふつうの にだいに のせるだけでは だめ', 'tx-s')}`,
  };
  F['gb-maxload'] = {
    alt: 'はこに どれだけの おもさの ごみを つめるか（さいだい せきさいりょう）を きめて、しゃけんしょうに かく',
    svg: `
      ${box(30, 60, 120, 80, 'blue', 6)}
      ${[0, 1, 2].map(i => bag(60 + i * 30, 132, 0.9, ['pale', 'green', 'pink'][i])).join('')}
      <path class="ln" d="M90 150v14M50 164h80"/>${T(90, 186, 'どれだけ つめる？', 'tx-s')}
      ${A('M166 100h26')}
      ${box(200, 50, 96, 110, 'white', 4)}${T(248, 76, 'しゃけんしょう', 'tx-s')}
      <path class="ln thin s-soft" d="M212 92h72M212 108h72"/>
      ${box(212, 120, 72, 26, 'yellow', 4)}${T(248, 138, 'おもさ ○kg', 'tx-k')}`,
  };
  F['gb-nerima'] = {
    alt: 'ねりまくで いちばん おおい こがたプレスしゃ。さいだい せきさいりょう やく2トン、ながさ やく5.29メートル、たかさ やく2.28メートル、のれるのは 3にん',
    svg: `
      ${truck(30, 150, 1, {})}
      <path class="ln thin s-soft" d="M32 176H280"/><path class="ln thin s-soft" d="M32 170v12M280 170v12"/>
      ${T(156, 194, 'ながさ やく 5.29メートル', 'tx-s')}
      <path class="ln thin s-soft" d="M296 46V160"/><path class="ln thin s-soft" d="M290 46h12M290 160h12"/>
      ${T(300, 34, 'たかさ やく 2.28メートル', 'tx-s', 'end')}
      ${box(110, 74, 96, 30, 'yellow', 6)}${T(158, 94, 'やく 2トン', 'tx-k')}
      ${T(50, 26, 'のれるのは 3にん', 'tx-s', 'start')}`,
  };
  F['gb-count'] = {
    alt: '2022ねんに にほんで つくられた ごみしゅうしゅうしゃは 3914だい。はしって いる だいすうは 2008ねんの 77371だいから 2022ねんの 88533だいに ふえた',
    svg: `
      ${T(160, 24, 'はしって いる ごみしゅうしゅうしゃ', 'tx')}
      <path class="ln thin s-soft" d="M40 160H290"/>
      <rect class="blue" x="70" y="${160 - 77371 / 900}" width="60" height="${77371 / 900}" rx="3"/><rect class="ln thin" x="70" y="${160 - 77371 / 900}" width="60" height="${77371 / 900}" rx="3"/>
      <rect class="blue" x="190" y="${160 - 88533 / 900}" width="60" height="${88533 / 900}" rx="3"/><rect class="ln thin" x="190" y="${160 - 88533 / 900}" width="60" height="${88533 / 900}" rx="3"/>
      ${T(100, 178, '2008ねん', 'tx-s')}${T(220, 178, '2022ねん', 'tx-s')}
      ${T(100, 64, '77371だい', 'tx-s')}${T(220, 52, '88533だい', 'tx-s')}
      ${T(160, 196, '2022ねんに つくられたのは 3914だい', 'tx-s')}`,
  };
  F['gb-height'] = {
    alt: 'しんめいわこうぎょうの 2トンしゃの とうにゅうぐちは、じめんから やく 720ミリ。1メートルの ものさしより 30センチ ちかく ひくい',
    svg: `
      ${truck(-150, 170, 1, {})}
      <path class="ln thin s-red" d="M92 154V170"/>
      <path class="ln thin s-soft" d="M120 98V170"/><path class="ln thin s-soft" d="M114 98h12M114 170h12"/>
      ${T(132, 132, 'やく 72センチ', 'tx', 'start')}
      <rect class="yellow" x="232" y="70" width="14" height="100"/><rect class="ln thin" x="232" y="70" width="14" height="100"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path class="ln thin" d="M232 ${80 + i * 10}h6"/>`).join('')}
      ${T(239, 62, '1メートル', 'tx-s')}
      <path class="ln thin s-soft dash" d="M100 98H280"/>
      ${person(286, 170, 0.8, 'green')}
      <path class="ln thin s-soft" d="M10 170H310"/>`,
  };
  F['gb-tank'] = {
    alt: 'ふくろが つぶれて しみでた みずは、とうにゅうぐちの ところの おすいタンクに ためる。2トンしゃで 90リットル、3トンしゃで 105リットル',
    svg: `
      <path class="white" d="M40 40H120L190 120V150H40Z"/><path class="ln" d="M40 40H120L190 120V150H40Z"/>
      ${bag(90, 140, 1, 'green')}
      ${[0, 1, 2].map(i => `<path class="blue" d="M${80 + i * 14} 152c-3 5-3 8 0 9c3-1 3-4 0-9Z"/>`).join('')}
      ${box(50, 162, 130, 26, 'glass', 4)}<rect class="blue" x="53" y="174" width="124" height="11" rx="2"/>
      ${label(115, 198, 'おすいタンク')}
      ${box(214, 60, 92, 40, 'pale', 6)}${T(260, 78, '2トンしゃ', 'tx-s')}${T(260, 94, '90リットル', 'tx-k')}
      ${box(214, 112, 92, 40, 'pale', 6)}${T(260, 130, '3トンしゃ', 'tx-s')}${T(260, 146, '105リットル', 'tx-k')}
      ${T(80, 28, 'とうにゅうぐち', 'tx-s')}`,
  };
  F['gb-family'] = {
    alt: 'ごみしゅうしゅうしゃの なかま。うしろに つみこむ きかいが ある きかいしき（プレスしき・かいてんばんしき）と、はこを のせた せいそうダンプ',
    svg: `
      ${truck(4, 110, 0.55, {})}${T(74, 134, 'きかいしき', 'tx')}
      ${T(74, 154, 'プレスしき・かいてんばんしき', 'tx-s')}
      <g transform="translate(176 110) scale(0.55)">
        <rect class="gray" x="4" y="-24" width="244" height="8" rx="2"/>
        <path class="white" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/><path class="ln thin" d="M2 -16V-70q0-12 10-16l22-8h28v78Z"/>
        <path class="glass" d="M10 -64l6-20h22v20Z"/>
        <path class="green" d="M70 -24V-80H240V-24Z"/><path class="ln thin" d="M70 -24V-80H240V-24Z"/>
        <circle class="coal" cx="42" cy="-6" r="15"/><circle class="coal" cx="196" cy="-6" r="15"/>
      </g>
      ${T(246, 134, 'せいそうダンプ', 'tx')}${T(246, 154, 'おおきな ごみ', 'tx-s')}
      ${T(160, 190, 'だす ときは、おしだすか かたむけるか', 'tx-s')}`,
  };
  F['gb-look'] = {
    alt: 'はなれた ところから 4つの じょうけんを さがす。うんてんせきと はこの あいだの かべ、うしろの くち、うごく いた、うごく ときの おと',
    svg: `
      ${truck(4, 140, 0.8, {})}
      ${num(56, 32, '1')}${lead('M56 42L58 60')}
      ${num(196, 32, '2')}${lead('M196 42L190 64')}
      ${num(160, 160, '3', 'orange')}${lead('M168 152L186 108')}
      ${num(110, 32, '4', 'green')}${waves(124, 32, 2, 0.6)}
      ${person(256, 168, 0.85, 'blue')}${kid(292, 168, 0.85, 'yellow')}
      ${T(274, 194, 'はなれて みる', 'tx-s')}
      <path class="ln thin s-soft dash" d="M224 110v70"/>`,
  };

  // ======================= PTO =======================
  F['garbage-truck-pto'] = {
    alt: 'とまって いても エンジンが まわって いる。うしろの いたを うごかす ちからも エンジンから もらって いる',
    svg: `
      ${truck(20, 160, 1, {})}
      ${engine(46, 118, 0.6)}
      ${waves(8, 96, 3, 0.7)}
      ${A('M66 118H236')}
      ${T(150, 192, 'エンジンの ちからで いたも うごく', 'tx-s')}
      ${T(150, 30, 'とまって いても ブルルン', 'tx')}`,
  };
  F['gp-pto'] = {
    alt: 'エンジンの まわる ちからを、PTOと いう とりだしぐちから わけて、うしろの きかいへ おくる',
    svg: `
      ${engine(60, 90, 1.2)}${T(60, 136, 'エンジン', 'tx-s')}
      ${A('M94 90H140')}
      ${box(144, 70, 52, 40, 'yellow', 6)}${T(170, 95, 'PTO', 'tx-k')}
      ${T(170, 128, 'とりだしぐち', 'tx-s')}
      ${A('M200 76L240 50')}${A('M200 104L240 130')}
      ${T(270, 50, 'いた', 'tx-s')}${T(270, 66, 'うごかす', 'tx-s')}
      ${T(270, 136, 'タイヤ', 'tx-s')}${T(270, 152, 'まわす', 'tx-s')}
      ${T(160, 186, 'ひとつの エンジンの ちからを わける', 'tx-s')}`,
  };
  F['gp-flow'] = {
    alt: 'エンジン → PTO → あぶらを おしだす ポンプ → のびちぢみする つつ（シリンダ） → いたが うごく',
    svg: `
      ${engine(34, 70, 0.8)}${T(34, 104, 'エンジン', 'tx-s')}
      ${A('M58 70h14')}
      ${box(76, 56, 34, 28, 'yellow', 5)}${T(93, 74, 'PTO', 'tx-k')}
      ${A('M112 70h14')}
      ${pump(146, 70, 16)}${T(146, 104, 'ポンプ', 'tx-s')}
      <path class="ln s-yellow" style="stroke-width:4" d="M162 70H190V118H78V132"/>
      ${T(200, 100, 'あぶら', 'tx-s', 'start')}
      ${cylinder(40, 140, 76, 30)}
      ${T(78, 166, 'のびちぢみする つつ', 'tx-s')}
      ${plate(150, 112, 170)}${A('M162 160h26')}
      ${T(226, 150, 'いたが', 'tx-s')}${T(226, 166, 'うごく', 'tx-s')}`,
  };
  F['gp-idle'] = {
    alt: 'ふつうの くるまは とまって いる あいだ エンジンを とめられるが、PTOで いたを うごかす くるまは、いたを うごかす あいだ エンジンを まわしつづける',
    svg: `
      ${T(80, 26, 'ふつうの くるま', 'tx')}${T(240, 26, 'ごみしゅうしゅうしゃ', 'tx')}
      <path class="ln thin s-soft" d="M160 40V180"/>
      ${engine(80, 90, 1)}${T(80, 136, 'とまって まつ', 'tx-s')}${T(80, 156, 'エンジンを とめられる', 'tx-s')}
      ${engine(240, 90, 1)}${waves(270, 90, 3, 0.8)}
      ${T(240, 136, 'いたを うごかす', 'tx-s')}${T(240, 156, 'エンジンは まわしたまま', 'tx-s')}`,
  };
  F['gp-loss'] = {
    alt: 'いたが とまって いる あいだも ポンプは おなじ はやさで まわり、あぶらは あんぜんべんから にげる。その ちからは ほとんど むだに なる',
    svg: `
      ${pump(70, 90, 22)}${A('M100 66a34 34 0 0 1 0 48')}
      ${T(70, 136, 'ポンプは まわりつづける', 'tx-s')}
      <path class="ln s-yellow" style="stroke-width:4" d="M92 90H180"/>
      ${box(180, 76, 40, 28, 'pale', 5)}${T(200, 95, 'べん', 'tx-k')}
      <path class="ln s-yellow" style="stroke-width:4" d="M220 90H250V140"/>${A('M250 118v26')}
      ${T(250, 166, 'あぶらは にげる', 'tx-s')}
      ${plate(150, 30, 70)}${T(170, 50, 'いたは とまって いる', 'tx-s', 'start')}
      ${T(160, 192, 'その ちからは ほとんど むだ', 'tx')}`,
  };
  F['gp-noise'] = {
    alt: 'くるまの うしろ 5メートルで はかった おとの くらべ。ひょうじゅんの くるまと、おとを ちいさく した くるまで、やく65から72デシベル',
    svg: `
      ${truck(-150, 150, 0.9, {})}
      ${waves(84, 100, 3, 1)}
      <path class="ln thin s-soft" d="M84 168H190"/><path class="ln thin s-soft" d="M84 162v12M190 162v12"/>
      ${T(137, 188, '5メートル', 'tx-s')}
      ${person(200, 168, 0.8, 'gray')}
      ${bar(228, 60, 50, 'orange', '', '')}${bar(228, 96, 38, 'blue', '', '')}
      ${T(284, 73, 'ふつう', 'tx-s', 'start')}${T(272, 109, 'しずか', 'tx-s', 'start')}
      ${T(262, 44, 'やく 65〜72デシベル', 'tx-s')}`,
  };
  F['gp-morning'] = {
    alt: 'ごみの しゅうしゅうは あさ はやく、いえの ちかくで する しごと。エンジンを とめて つみこめる くるまは、その おとを おさえられる',
    svg: `
      <circle class="yellow" cx="270" cy="40" r="18"/><path class="ln thin s-soft" d="M240 56H300"/>
      <path class="pale" d="M30 150V90l40-30 40 30V150Z"/><path class="ln thin" d="M30 150V90l40-30 40 30V150Z"/>
      ${box(56, 110, 28, 40, 'brown', 3)}
      <path class="glass" d="M40 96h18v14H40Z"/>
      ${T(70, 172, 'いえ', 'tx-s')}
      ${truck(126, 160, 0.66, {})}
      ${waves(116, 116, 3, 0.8)}
      ${T(230, 186, 'あさ はやくの しごと', 'tx-s')}`,
  };
  F['gp-twin'] = {
    alt: '2011ねんの ツインドライブ・eパッカー。コンセントに つないで いる あいだは、エンジンを とめた まま いたを うごかせる',
    svg: `
      ${truck(10, 150, 0.9, {})}
      ${plug(290, 110)}
      <path class="ln" d="M276 110c-20 0-30 10-40 0"/>
      ${T(160, 30, '2011ねん', 'tx')}
      ${T(66, 176, 'エンジンは とめた まま', 'tx-s')}${ok(150, 172, 9)}
      ${T(270, 150, 'コンセント', 'tx-s')}`,
  };
  F['gp-60db'] = {
    alt: 'でんきで いたを うごかす eパッカーは、やく 60デシベルで、ふつうの こえで はなせる しずかさ。まえの しずかな くるまより やく 18デシベル ちいさい',
    svg: `
      ${truck(-80, 150, 0.8, {})}
      ${battery(40, 106, 30, 16, 0.8)}
      ${person(230, 168, 0.85, 'blue')}${kid(270, 168, 0.85, 'yellow')}
      <path class="white" d="M200 52h96v26h-60l-8 8v-8h-28Z"/><path class="ln thin" d="M200 52h96v26h-60l-8 8v-8h-28Z"/>${T(248, 70, 'ふつうの こえ', 'tx-s')}
      ${T(160, 194, 'やく 60デシベル（2メートル）', 'tx')}
      ${T(160, 26, 'まえより やく 18デシベル しずか', 'tx-s')}`,
  };
  F['gp-ev'] = {
    alt: 'でんきトラックの エルフEVは、はしる ための でんちから、いたを うごかす ちからも とりだす（でんきの PTO）',
    svg: `
      ${battery(110, 60, 100, 50, 0.85)}${T(160, 130, 'はしる ための でんち', 'tx-s')}
      ${A('M110 86H60')}${A('M214 86H260')}
      ${T(40, 82, 'タイヤ', 'tx-s')}${T(40, 98, 'まわす', 'tx-s')}
      ${T(282, 82, 'いた', 'tx-s')}${T(282, 98, 'うごかす', 'tx-s')}
      ${box(200, 140, 108, 30, 'yellow', 6)}${T(254, 160, 'でんきの PTO', 'tx-k')}
      ${box(12, 140, 108, 30, 'pale', 6)}${T(66, 160, 'エンジンの PTO', 'tx-k')}
      ${A('M126 155h68')}`,
  };
  F['gp-tradeoff'] = {
    alt: 'でんきで つみこむと、しゅうしゅうの ときの CO2は 31から65パーセント へる。でも いっぱんの みちでは おもい ぶん 5から12パーセント ふえる。1にち あわせると 4から5パーセント へる',
    box: '0 0 320 210',
    svg: `
      ${T(80, 24, 'しゅうしゅうの とき', 'tx')}${T(240, 24, 'みちを はしる とき', 'tx')}
      <path class="ln thin s-soft" d="M160 36V160"/>
      <rect class="gray" x="40" y="50" width="30" height="100"/><rect class="green" x="90" y="${150 - 52}" width="30" height="52"/>
      <rect class="ln thin" x="40" y="50" width="30" height="100"/><rect class="ln thin" x="90" y="98" width="30" height="52"/>
      ${T(55, 168, 'エンジン', 'tx-s')}${T(105, 168, 'でんき', 'tx-s')}${T(105, 90, 'へる', 'tx-s')}
      <rect class="gray" x="200" y="60" width="30" height="90"/><rect class="orange" x="250" y="51" width="30" height="99"/>
      <rect class="ln thin" x="200" y="60" width="30" height="90"/><rect class="ln thin" x="250" y="51" width="30" height="99"/>
      ${T(215, 168, 'エンジン', 'tx-s')}${T(265, 168, 'でんき', 'tx-s')}${T(265, 44, 'ふえる', 'tx-s')}
      ${T(160, 200, '1にち あわせると すこし へる', 'tx')}`,
  };
  F['gp-stop'] = {
    alt: 'ふつうの くるまでも、しゅうしゅうの あいだに こまめに エンジンを とめると、CO2が 27から33パーセント へる',
    svg: `
      ${engine(70, 80, 1)}${T(70, 124, 'まわしっぱなし', 'tx-s')}
      ${A('M110 80h40')}
      ${engine(200, 80, 1)}<path class="ln s-red" style="stroke-width:3" d="M176 56l48 48"/>
      ${T(200, 124, 'こまめに とめる', 'tx-s')}
      ${T(160, 170, 'CO2が 27〜33パーセント へる', 'tx')}`,
  };
  F['gp-safety'] = {
    alt: 'かいてんばんに はさまった ごみを とる ときは、PTOを きるか エンジンを とめたことを たしかめてから。みを のりだして とらない',
    svg: `
      ${box(30, 50, 110, 90, 'white', 6)}${rotor(85, 95, 28, 200)}
      ${bag(110, 130, 0.8, 'pale')}
      ${T(85, 162, 'はさまった ごみ', 'tx-s')}
      ${box(176, 46, 120, 34, 'yellow', 6)}${T(236, 68, 'PTOを きる', 'tx-k')}
      ${T(236, 100, 'または', 'tx-s')}
      ${box(176, 110, 120, 34, 'yellow', 6)}${T(236, 132, 'エンジンを とめる', 'tx-k')}
      ${T(160, 190, 'たしかめてから。みを のりださない', 'tx-s')}`,
  };
  F['gp-lamp'] = {
    alt: '4トンしゃの プレスしきでは、とうにゅうぐちの うえの ランプが PTOの スイッチと いっしょに つき、よるの さぎょうで うしろから みえやすい',
    svg: `
      <path class="gray" d="M80 40H200V170H80Z"/><path class="ln" d="M80 40H200V170H80Z"/>
      <path class="coal" d="M100 100H180V160H100Z"/>
      <rect class="orange" x="96" y="56" width="88" height="14" rx="4"/><rect class="ln thin" x="96" y="56" width="88" height="14" rx="4"/>
      <path class="ln thin s-yellow" d="M90 50l-12-10M190 50l12-10M140 50V34"/>
      ${T(140, 190, 'とうにゅうぐち（うしろから）', 'tx-s')}
      ${box(226, 70, 76, 30, 'yellow', 6)}${T(264, 90, 'PTO スイッチ', 'tx-k')}
      ${A('M224 86H190')}${T(264, 122, 'いれると つく', 'tx-s')}`,
  };
  F['gp-look'] = {
    alt: 'はなれた ところから、いたが うごく ときと とまって いる ときで エンジンの おとが かわるか、よそうしてから ききくらべる',
    svg: `
      ${truck(-60, 150, 0.8, {})}
      ${waves(150, 96, 3, 0.9)}
      ${person(250, 168, 0.85, 'blue')}${kid(286, 168, 0.85, 'yellow')}
      <path class="white" d="M232 40h70v30h-46l-10 8v-8h-14Z"/><path class="ln thin" d="M232 40h70v30h-46l-10 8v-8h-14Z"/>${T(267, 60, 'かわる？', 'tx-s')}
      ${T(252, 194, 'はなれて きく', 'tx-s')}
      <path class="ln thin s-soft dash" d="M210 100v80"/>`,
  };
})();
