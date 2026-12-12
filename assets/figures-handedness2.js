// ききて（きほん hdb-・ききめ hde-・はさみ hds-・れきし hdh-）の絵。部品は figures-kit2.js。（みぎききが おおい わけは figures-mouth-breath.js の hd-）
// 色の約束：みぎ＝あお、ひだり＝オレンジ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, star, ok, ng, bar, mirror } = window.AHA_KIT2;
  const R = C.blue, LF = C.orange;
  // て（ひらいた て）。flip=true で ひだりて
  const hand = (x, y, s = 1, col = C.skin, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><rect x="-16" y="-6" width="32" height="34" rx="10" style="fill:${col}"/>${[-12, -4, 4, 12].map((t, i) => `<rect x="${t - 3.5}" y="${-30 + (i === 0 || i === 3 ? 6 : 0)}" width="7" height="28" rx="3.5" style="fill:${col}"/>`).join('')}<rect x="-30" y="0" width="18" height="8" rx="4" transform="rotate(-30 -16 4)" style="fill:${col}"/></g>`;
  const pencil = (x, y, rot = -30) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-4" y="-34" width="8" height="52" style="fill:${C.yellow}"/><path d="M-4 18L0 28L4 18Z" style="fill:#e8cfa8"/></g>`;
  const scissors = (x, y, s = 1, open = 0.3) => `<g transform="translate(${x} ${y}) scale(${s})"><g transform="rotate(${-open * 40})"><path d="M0 0L70 -4L70 2Z" style="fill:#b8c2c8"/><circle cx="-18" cy="-12" r="10" style="fill:none;stroke:${R};stroke-width:5"/><path d="M0 0L-12 -6" style="stroke:${R};stroke-width:5"/></g><g transform="rotate(${open * 40})"><path d="M0 0L70 4L70 -2Z" style="fill:#9aa5ab"/><circle cx="-18" cy="12" r="10" style="fill:none;stroke:${R};stroke-width:5"/><path d="M0 0L-12 6" style="stroke:${R};stroke-width:5"/></g><circle r="3" style="fill:#5b6770"/></g>`;
  const card = (x, y, w = 110, h = 80) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" style="fill:#fff6e0;stroke:${C.gray};stroke-width:2"/><circle cx="${x}" cy="${y}" r="9" style="fill:#e6eef0;stroke:${C.gray}"/>`;

  // ---------- きほん ----------
  F['handedness-basics'] = {
    alt: 'ききては、かく、なげる など、かたほうの てで する ことに よく つかう ほうの て',
    svg: `${hand(100, 100, 1.4, '#dfe9f2')}${T(100, 160, 'みぎて', 'tx-s')}${hand(220, 100, 1.4, '#f7e0c8', true)}${T(220, 160, 'ひだりて', 'tx-s')}${star(100, 40, 10)}${sub('よく つかう ほうが ききて', 190)}`,
  };
  F['hdb-skill'] = {
    alt: 'じを かく、ボールを なげる など、かたほうの てだけで する ことで、ききてが はっきり する',
    svg: `${chip(100, 90, 'かく', '#dfe9f2', 38)}${chip(220, 90, 'なげる', '#dfe9f2', 38)}${sub('かたほうの てで する こと', 180)}`,
  };
  F['hdb-mixed'] = {
    alt: 'かく ては みぎ、なげる ては ひだり、の ように、することで てを つかいわける ひとも いる',
    svg: `${kid(160, 50, 1.2)}${pencil(116, 104)}${T(80, 170, 'かく：みぎ', 'tx-s')}<circle cx="206" cy="100" r="10" style="fill:${C.red}"/>${T(240, 170, 'なげる：ひだり', 'tx-s')}`,
  };
  F['hdb-brain'] = {
    alt: 'みぎては のうの ひだりがわ、ひだりては のうの みぎがわが うごかす',
    svg: `<path d="M160 40Q110 30 104 80Q110 120 160 120Z" style="fill:#c8d9e6;stroke:${R};stroke-width:2"/><path d="M160 40Q210 30 216 80Q210 120 160 120Z" style="fill:#f4d9c0;stroke:${LF};stroke-width:2"/>${A('M120 124Q150 150 236 160')}${A('M200 124Q170 150 84 160')}${T(70, 176, 'ひだりて', 'tx-s')}${T(250, 176, 'みぎて', 'tx-s')}`,
  };
  F['hdb-other'] = {
    alt: 'てだけで なく、あし、め、みみにも ききが ある。みぎが ききの ひとは、て やく 9わり、あし やく 8わり、め やく 7わり、みみ やく 6わり',
    svg: `${bar(110, 34, 90 * 1.6, 22, R, 'て', '9わり')}${bar(110, 70, 80 * 1.6, 22, R, 'あし', '8わり')}${bar(110, 106, 70 * 1.6, 22, R, 'め', '7わり')}${bar(110, 142, 60 * 1.6, 22, R, 'みみ', '6わり')}${sub('みぎが ききの ひと', 190)}`,
  };
  F['hdb-line'] = {
    alt: 'みぎききと ひだりききの 2つに わけにくい ひとも いる。つながった ものさしの ように かんがえる',
    svg: `<defs><linearGradient id="hdbg" x1="0" x2="1"><stop offset="0" stop-color="${LF}"/><stop offset="1" stop-color="${R}"/></linearGradient></defs><rect x="40" y="80" width="240" height="30" rx="15" style="fill:url(#hdbg)"/>${T(40, 140, 'ひだり', 'tx-s', 'start')}${T(280, 140, 'みぎ', 'tx-s', 'end')}${T(160, 140, 'まんなかの ひとも', 'tx-s')}${sub('2つに わけにくい', 186)}`,
  };
  F['hdb-look'] = {
    alt: 'みてみよう。ボールを けるのは どっちの あし？ ドアを あけるのは どっちの て？ じぶんの ききを さがす',
    svg: `${kid(110, 40, 1.2)}<circle cx="170" cy="140" r="14" style="fill:${C.red}"/>${T(250, 80, 'あしは？', 'tx')}${T(250, 120, 'ては？', 'tx')}${sub('じぶんの「きき」を さがそう', 192)}`,
  };

  // ---------- ききめ ----------
  F['handedness-eye'] = {
    alt: 'めにも ききめが ある。やく 7わりの ひとは みぎめ、やく 3わりは ひだりめが ききめ',
    svg: `${face(160, 90, 2.6)}<circle cx="142" cy="85" r="12" style="fill:none;stroke:${R};stroke-width:3"/>${T(70, 90, 'ききめ', 'tx-s')}${L('M92 88L128 86')}${sub('めにも ききが ある', 186)}`,
  };
  F['hde-ratio'] = {
    alt: 'ききめは、みぎめの ひとが やく 70％、ひだりめの ひとが やく 29％',
    svg: `${bar(120, 60, 70 * 2.2, 28, R, 'みぎめ', 'やく 7わり')}${bar(120, 110, 29 * 2.2, 28, LF, 'ひだりめ', 'やく 3わり')}${sub('ききめの わりあい', 186)}`,
  };
  F['hde-notsame'] = {
    alt: 'ききめと ききては、いつも おなじ がわとは かぎらない',
    svg: `${face(110, 90, 2)}<circle cx="124" cy="86" r="10" style="fill:none;stroke:${LF};stroke-width:3"/>${hand(230, 96, 1.2, '#dfe9f2')}${T(110, 170, 'ききめ：ひだり', 'tx-s')}${T(230, 170, 'ききて：みぎ', 'tx-s')}`,
  };
  F['hde-card'] = {
    alt: 'あなを あけた かみを りょうてで もち、とおくの ものを あなから みる',
    svg: `${card(110, 96)}${A('M170 96H250')}${star(270, 96, 12)}${sub('あなから とおくを みる', 186)}`,
  };
  F['hde-close'] = {
    alt: 'かためずつ めを とじて、まだ ものが あなから みえる ほうの めが ききめ',
    svg: `${face(90, 90, 1.8, { eyes: 'closed' })}${T(90, 150, 'みえない', 'tx-s')}${face(230, 90, 1.8)}${T(230, 150, 'みえる＝ききめ', 'tx-s')}`,
  };
  F['hde-look'] = {
    alt: 'みてみよう。かみに あなを あけて、じぶんの ききめを しらべる',
    svg: `${card(100, 96, 100, 70)}${kid(230, 50, 1.1)}${sub('ききめを しらべよう', 186)}`,
  };

  // ---------- はさみ ----------
  F['handedness-scissors'] = {
    alt: 'みぎて ようの はさみを ひだりてで つかうと、はが ひらいて しまい、うまく きれない',
    svg: `${scissors(90, 96, 1, 0.3)}${ok(130, 60, 14)}${T(110, 160, 'みぎて', 'tx-s')}${scissors(220, 96, 1, 0.6)}${ng(260, 60, 14)}${T(240, 160, 'ひだりて', 'tx-s')}`,
  };
  F['hds-force'] = {
    alt: 'にぎる ときに かかる よこむきの ちからの むきが、みぎてと ひだりてで ぎゃくに なる',
    svg: `${scissors(120, 96, 1.2, 0.2)}${A('M110 140H60')}${A('M210 140H260')}${T(80, 170, 'ひだり', 'tx-s')}${T(240, 170, 'みぎ', 'tx-s')}${sub('ちからの むきが ぎゃく', 192)}`,
  };
  F['hds-line'] = {
    alt: 'みぎて ようの はさみを ひだりてで もつと、きる せんが はに かくれて みえにくい',
    svg: `<rect x="60" y="50" width="200" height="100" rx="4" style="fill:#ffffff;stroke:${C.gray}"/><path d="M80 100H240" style="stroke:${C.red};stroke-width:2;stroke-dasharray:6 4"/>${scissors(150, 100, 1, 0.15)}${sub('せんが みえにくい', 186)}`,
  };
  F['hds-left'] = {
    alt: 'ひだりてで つかうと はが とじる ように つくった、ひだりて ようの はさみも ある',
    svg: `<g transform="translate(320 0) scale(-1 1)">${scissors(160, 96, 1.1, 0.25)}</g>${ok(240, 50, 14)}${sub('ひだりて ようも ある', 186)}`,
  };
  F['hds-handle'] = {
    alt: 'ひだりて ようの はさみは、もちての かたちも ひだりての ゆびに あうように して ある',
    svg: `<g transform="translate(320 0) scale(-1 1)">${scissors(160, 96, 1.1, 0.25)}</g>${hand(240, 120, 1, '#f7e0c8', true)}${sub('もちても ひだりて よう', 186)}`,
  };
  F['hdh-asia'] = {
    alt: 'にほんなど ひがしアジアでは みぎを たいせつに する ならわしが つよく、ひだりききを みぎに なおさせる ちからが つよかった',
    svg: `<rect x="40" y="40" width="110" height="80" rx="6" style="fill:#fff6e0;stroke:${C.gray};stroke-width:2"/>${T(95, 90, 'みぎ', 'tx')}${star(95, 56, 9)}${kid(230, 50, 1.1)}${pencil(254, 104)}${sub('みぎに なおさせた', 186)}`,
  };
  F['hds-look'] = {
    alt: 'みてみよう。おうちの どうぐで、みぎて ようと ひだりて ようが ちがう ものを さがす',
    svg: `${scissors(90, 90, 0.8, 0.3)}<path d="M200 70h40v60h-40z" style="fill:#f7f3e8;stroke:${C.gray}"/><path d="M240 84q16 0 16 16t-16 16" style="fill:none;stroke:${C.gray};stroke-width:3"/>${sub('みぎ ようの どうぐを さがそう', 186)}`,
  };

  // ---------- れきし ----------
  F['handedness-history'] = {
    alt: 'むかしは、ひだりききの こどもを みぎききに なおさせる ことが おおかった。いまは なおさなくて よいと かんがえる',
    svg: `${kid(90, 46, 1.1)}${pencil(116, 100)}${A('M140 100H180')}${kid(230, 46, 1.1, { mouth: 'smile' })}${pencil(204, 100, 30)}${sub('むかしと いま', 192)}`,
  };
  F['hdh-latin'] = {
    alt: 'ラテンごで みぎは デクステル、ひだりは シニステル',
    svg: `${hand(90, 90, 1.2, '#dfe9f2')}${T(90, 160, 'デクステル（みぎ）', 'tx-s')}${hand(230, 90, 1.2, '#f7e0c8', true)}${T(230, 160, 'シニステル（ひだり）', 'tx-s')}`,
  };
  F['hdh-medieval'] = {
    alt: 'ヨーロッパの ちゅうせいには、ひだりききの ひとが まじょと うたがわれる ことも あった',
    svg: `${adult(120, 40, 1)}<path d="M200 140L240 60L280 140Z" style="fill:#3d3550"/><path d="M190 140H290" style="stroke:#3d3550;stroke-width:6"/>${T(240, 170, '？', 'tx')}${sub('まちがった うたがい', 192)}`,
  };
  F['hdh-school'] = {
    alt: 'がっこうで、ひだりての こどもに みぎてで かかせる ことが、20せいきにも あった',
    svg: `<rect x="40" y="30" width="120" height="70" rx="4" style="fill:#3f6b55"/>${kid(220, 50, 1.1)}${pencil(244, 104)}${ng(190, 120, 10)}${sub('みぎてで かきなさい', 186)}`,
  };
  F['hdh-day'] = {
    alt: '1976ねんから、8がつ13にちは「こくさい ひだりききの ひ」',
    svg: `<rect x="100" y="40" width="120" height="110" rx="10" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="100" y="40" width="120" height="28" rx="10" style="fill:${LF}"/>${T(160, 60, '8がつ', 'tx-s')}${T(160, 118, '13', 'tx')}${sub('ひだりききの ひ', 186)}`,
  };
  F['hdh-look'] = {
    alt: 'みてみよう。おじいちゃんや おばあちゃんに、こどもの ころ ひだりききを なおされたか きいて みる',
    svg: `${adult(100, 40, 1, { shirt: '#b0835a' })}${kid(220, 60, 1)}${sub('むかしの はなしを きこう', 192)}`,
  };

  // ---------- ことば ----------
  F['handedness-words'] = {
    alt: '「ききて」の「きく」は、じゅうぶんに はたらく という いみ。ブレーキが きく、の きく と おなじ',
    svg: `${hand(90, 100, 1.4, '#dfe9f2')}${star(90, 40, 10)}${T(90, 160, 'ききて', 'tx')}${chip(230, 96, 'よく はたらく', '#fff6e0', 52)}${sub('きく＝じゅうぶん はたらく', 192)}`,
  };
  F['hdw-brake'] = {
    alt: 'ブレーキが きく、うでが きく。どちらも「ちゃんと はたらく」いみの きく',
    svg: `${chip(90, 90, 'ブレーキが きく', '#dfe9f2', 52)}${chip(230, 90, 'うでが きく', '#dfe9f2', 52)}${sub('ちゃんと はたらく', 180)}`,
  };
  F['hdw-ude'] = {
    alt: '「ききて」は「ききうで」とも いう。「うできき」は うでまえが すぐれた ひと',
    svg: `${T(90, 80, 'ききて', 'tx')}${T(160, 80, '＝', 'tx')}${T(230, 80, 'ききうで', 'tx')}${adult(160, 100, 0.6)}${star(200, 110, 10)}${T(160, 192, 'うできき＝じょうずな ひと', 'tx-s')}`,
  };
  F['hdw-gitcho'] = {
    alt: 'ひだりききの ことを「ぎっちょ」「ひだりぎっちょ」とも いう',
    svg: `${hand(100, 100, 1.4, '#f7e0c8', true)}${T(100, 160, 'ひだりきき', 'tx-s')}${T(160, 100, '＝', 'tx')}${chip(240, 96, 'ぎっちょ', '#fff6e0', 44)}${sub('むかしからの よびかた', 192)}`,
  };
  F['hdw-dexter'] = {
    alt: 'ラテンごで みぎは デクステル。えいごの デクステリティは てを じょうずに つかう こと。アンビデクストラスは りょうてが じょうず',
    svg: `${chip(70, 90, 'みぎ', '#dfe9f2', 34)}${A('M108 90H134')}${chip(184, 90, 'じょうず', '#fff6e0', 44)}${hand(254, 84, 0.8, '#dfe9f2', true)}${hand(292, 84, 0.8, '#dfe9f2')}${sub('みぎ → じょうず', 180)}`,
  };
  F['hdw-gauche'] = {
    alt: 'フランスごで ひだりを いう ゴーシュは、えいごで「ぎこちない」の いみに なった',
    svg: `${chip(80, 90, 'ひだり', '#f7e0c8', 38)}${A('M122 90H170')}${chip(230, 90, 'ぎこちない', '#eef1f2', 52)}${sub('ひだり → ぎこちない', 180)}`,
  };
  F['hdw-look'] = {
    alt: 'みてみよう。「きく」を つかう ことばを さがす。ききめ、ききあし、きが きく',
    svg: `${kid(80, 50, 1.1)}${chip(200, 60, 'ききめ', '#dfe9f2', 30)}${chip(270, 80, 'ききあし', '#dfe9f2', 34)}${chip(220, 140, 'きが きく', '#dfe9f2', 36)}${sub('「きく」を さがそう', 192)}`,
  };
  F['hds-elevator'] = {
    alt: 'おおい ひとに あわせた どうぐの ほかに、ちがう ひとに あわせた ものも ある。エレベーターの ひくい ボタン',
    svg: `<rect x="40" y="30" width="140" height="150" rx="4" style="fill:#eef1f4;stroke:#999;stroke-width:2"/>${[0, 1, 2].map(i => `<circle cx="150" cy="${60 + i * 22}" r="7" style="fill:#fff;stroke:#777"/>`).join('')}${[0, 1, 2, 3].map(i => `<circle cx="${70 + i * 22}" cy="130" r="7" style="fill:#fff;stroke:#2e6fa8;stroke-width:2"/>`).join('')}${L('M182 130H215')}${T(265, 126, 'ひくい ボタン', 'tx-s')}${T(265, 146, '100cmくらい', 'tx-s')}${L('M182 82H212')}${T(265, 86, 'ふつうの ボタン', 'tx-s')}`,
  };
})();
