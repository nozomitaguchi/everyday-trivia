// One picture per point for コンセント (4): the words (コンセント, 差込み接続器, outlet / receptacle / socket-outlet, plug, socket, たこ足).
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const plate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="white" x="0" y="0" width="64" height="88" rx="9"/><rect class="ln thin" x="0" y="0" width="64" height="88" rx="9"/><rect class="coal" x="17" y="30" width="7" height="27" rx="1.5"/><rect class="coal" x="40" y="32" width="7" height="22" rx="1.5"/></g>`;
  const plug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect class="gray" x="9" y="0" width="7" height="34" rx="1"/><rect class="gray" x="34" y="0" width="7" height="34" rx="1"/>
    <circle class="white" cx="12.5" cy="12" r="2.6"/><circle class="white" cx="37.5" cy="12" r="2.6"/>
    <rect class="white" x="0" y="32" width="50" height="34" rx="7"/><rect class="ln thin" x="0" y="32" width="50" height="34" rx="7"/>
    <path class="ln thin" d="M25 66v26"/></g>`;
  const ok = (x, y, r = 12) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 12) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y - r / 2}l${r} ${r}M${x + r / 2} ${y - r / 2}l-${r} ${r}"/>`;
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path class="white" d="M-14 0q14-12 28 0q-14 12-28 0Z"/><path class="ln thin" d="M-14 0q14-12 28 0q-14 12-28 0Z"/><circle class="coal" cx="0" cy="0" r="4.5"/></g>`;
  const bubble = (x, y, w, h, s) => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${T(x + w / 2, y + h / 2 + 5, s)}`;
  // concentric plug seen from the front
  const conc = (x, y, r = 40) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln" cx="${x}" cy="${y}" r="${r}"/>
    <circle class="gray" cx="${x}" cy="${y}" r="${r * .56}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * .56}"/><circle class="white" cx="${x}" cy="${y}" r="${r * .34}"/><circle class="coal" cx="${x}" cy="${y}" r="${r * .16}"/>`;
  // a lightbulb hanging from a ceiling point
  const ceilLamp = (x, y) => `<path class="ln thin" d="M${x} ${y}v26"/><rect class="white" x="${x - 12}" y="${y - 8}" width="24" height="10" rx="3"/><rect class="ln thin" x="${x - 12}" y="${y - 8}" width="24" height="10" rx="3"/>
    <circle class="yellow" cx="${x}" cy="${y + 40}" r="14"/><circle class="ln thin" cx="${x}" cy="${y + 40}" r="14"/>`;

  // ---------------- ことば（top picture） ----------------
  F['outlet-words'] = {
    alt: 'にほんでは「コンセント」。アメリカでは「レセプタクル」や「アウトレット」、イギリスでは「ソケットアウトレット」とよぶ',
    box: '0 0 320 190',
    svg: `${plate(128, 22)}
      ${T(160, 136, 'コンセント', 'tx-b')}${T(160, 156, 'にほんで できた よびかた', 'tx-s')}
      ${T(58, 50, 'アメリカ', 'tx-s')}${T(58, 70, 'レセプタクル', 'tx')}${T(58, 88, 'アウトレット', 'tx')}
      ${T(262, 50, 'イギリス', 'tx-s')}${T(262, 70, 'ソケット', 'tx')}${T(262, 88, 'アウトレット', 'tx')}
      ${A('M104 70h18')}${A('M216 70h-18')}`,
  };

  // ---------------- 和製英語 ----------------
  F['olw-consent'] = {
    alt: 'えいごのコンセント（consent）は「どうい」といういみ。かべのさしこみぐちのことではない',
    box: '0 0 320 180',
    svg: `${bubble(20, 30, 130, 44, 'コンセント')}
      ${T(85, 98, 'えいごでは「どうい」', 'tx-s')}${T(85, 116, '（いいよ、と みとめる）', 'tx-s')}
      ${plate(206, 40, .9)}${ng(278, 46, 14)}
      ${T(235, 142, 'かべの くちの', 'tx-s')}${T(235, 160, 'ことでは ない', 'tx-s')}`,
  };
  F['olw-concentric-shape'] = {
    alt: 'どうしんえんのプラグは、まんなかのきんぐを、わのかたちのきんぐがおなじちゅうしんでかこむかたち',
    box: '0 0 320 180',
    svg: `${conc(90, 86, 52)}
      <circle class="ln s-red" cx="90" cy="86" r="10"/><circle class="ln s-red" cx="90" cy="86" r="26" style="stroke-dasharray:4 4"/>
      ${T(220, 60, 'まんなかの きんぐ', 'tx', 'middle')}${T(220, 104, 'まわりの わ', 'tx', 'middle')}
      ${T(220, 124, 'ちゅうしんが おなじ', 'tx-s')}
      <path class="ln thin s-soft" d="M160 56h-62M160 100h-40"/>`,
  };
  F['olw-unknown'] = {
    alt: 'だれがいつコンセントとよびはじめたかをしめす、とうじのきろくはみつからない。せつのまま',
    box: '0 0 320 170',
    svg: `${conc(70, 80, 36)}${A('M120 80h40')}${plate(180, 36, .9)}
      <circle class="yellow" cx="166" cy="40" r="15"/>${T(166, 46, '？', 'tx-k')}
      ${T(160, 152, 'いつ だれが よびはじめたかは', 'tx-s')}${T(160, 168, 'きろくが みつからない', 'tx-s')}`,
  };

  // ---------------- 法律と規格 ----------------
  F['olw-law-name'] = {
    alt: 'ほうりつ（でんきようひんあんぜんほうのせいれい）では、プラグとコンセントをまとめて「さしこみせつぞくき」とよぶ',
    box: '0 0 320 180',
    svg: `<rect class="pale" x="16" y="20" width="288" height="56" rx="10"/>
      ${T(160, 44, 'ほうりつでの なまえ', 'tx-s')}${T(160, 66, 'さしこみ せつぞくき', 'tx-b')}
      ${plug(70, 92, .9)}${plate(196, 92, .8)}
      ${A('M134 128h48')}${T(160, 176, 'さす ほうも うける ほうも まとめて', 'tx-s')}`,
  };
  F['olw-meti-list'] = {
    alt: 'くにのとくていでんきようひんのいちらんでは、さしこみせつぞくきのなかに、さしこみプラグ、コンセント、マルチタップがならぶ',
    box: '0 0 320 190',
    svg: `<rect class="white" x="40" y="16" width="240" height="160" rx="10"/><rect class="ln thin" x="40" y="16" width="240" height="160" rx="10"/>
      ${T(160, 40, 'くにの いちらん', 'tx-s')}
      ${[['さしこみ プラグ', 'blue'], ['コンセント', 'orange'], ['マルチタップ', 'green']].map(([s, c], i) => `
        <rect class="${c}" x="62" y="${56 + i * 38}" width="18" height="18" rx="4"/>${T(94, 70 + i * 38, s, 'tx', 'start')}`).join('')}`,
  };
  F['olw-jis-title'] = {
    alt: 'ジスのきかくのだいめい「プラグおよびコンセント」は、えいごでは「プラグズ アンド ソケットアウトレッツ」。コンセントはソケットアウトレットにあたる',
    box: '0 0 320 180',
    svg: `<rect class="pale" x="16" y="22" width="288" height="44" rx="10"/>${T(160, 50, 'プラグ および コンセント', 'tx')}
      <rect class="glass" x="16" y="104" width="288" height="44" rx="10"/>${T(160, 132, 'プラグズ アンド ソケットアウトレッツ', 'tx-k')}
      ${A('M160 70v28')}${T(176, 90, 'えいごの だいめい', 'tx-s', 'start')}
      ${T(160, 172, 'コンセント ＝ ソケットアウトレット', 'tx-s')}`,
  };

  // ---------------- 英語では ----------------
  F['olw-table'] = {
    alt: 'アメリカではアウトレットは「でんきをとりだすばしょ」、レセプタクルは「そこにつけるきぐ」。イギリスではソケットアウトレット',
    box: '0 0 320 200',
    svg: `${[['アウトレット', 'アメリカ', 'でんきを とりだす ばしょ', 'blue'], ['レセプタクル', 'アメリカ', 'そこに つける さしこみの きぐ', 'blue'], ['ソケットアウトレット', 'イギリス', 'きかくの なまえ', 'red']].map(([w, c, m, k], i) => `
        <rect class="${k}" x="14" y="${18 + i * 60}" width="70" height="22" rx="6"/>${T(49, 34 + i * 60, c, 'tx-k')}
        ${T(96, 34 + i * 60, w, 'tx', 'start')}${T(96, 56 + i * 60, m, 'tx-s', 'start')}`).join('')}`,
  };
  F['olw-outlet-point'] = {
    alt: 'アメリカのきまりでは、アウトレットはでんきをとりだすはいせんのうえのばしょ。てんじょうのあかりのくちもアウトレット',
    box: '0 0 320 190',
    svg: `<rect class="pale" x="10" y="20" width="300" height="10"/>
      <path class="ln" d="M30 52h260"/>
      ${ceilLamp(90, 36)}${plate(200, 68, .7)}
      <circle class="ln s-red" cx="90" cy="38" r="16"/><circle class="ln s-red" cx="222" cy="100" r="40"/>
      ${T(90, 120, 'あかりの くち', 'tx-s')}${T(222, 160, 'さしこみの くち', 'tx-s')}
      ${T(160, 184, 'どちらも アウトレット', 'tx')}`,
  };
  F['olw-receptacle'] = {
    alt: 'アウトレットにつける、プラグをさすためのきぐがレセプタクル。にほんのコンセントのきぐそのものにあたる',
    box: '0 0 320 180',
    svg: `<rect class="pale" x="40" y="20" width="110" height="140" rx="8"/>${T(95, 40, 'ばしょ', 'tx-s')}
      ${plate(63, 52, 1)}<circle class="ln s-red" cx="95" cy="96" r="50" style="stroke-dasharray:5 4"/>
      ${T(236, 70, 'この きぐが', 'tx')}${T(236, 92, 'レセプタクル', 'tx-b')}
      ${T(236, 130, 'プラグを さす ための', 'tx-s')}${T(236, 148, 'せっしょくの きぐ', 'tx-s')}
      <path class="ln thin s-soft" d="M180 84h-34"/>`,
  };
  F['olw-uk'] = {
    alt: 'イギリスのきかくビーエス1363のなまえにはソケットアウトレットということばがつかわれている',
    box: '0 0 320 180',
    svg: `<g transform="translate(36 30)"><rect class="white" x="0" y="0" width="96" height="96" rx="8"/><rect class="ln thin" x="0" y="0" width="96" height="96" rx="8"/>
      <rect class="coal" x="42" y="18" width="12" height="20" rx="1.5"/><rect class="coal" x="18" y="56" width="20" height="10" rx="1.5"/><rect class="coal" x="58" y="56" width="20" height="10" rx="1.5"/></g>
      ${T(84, 150, 'イギリスの くち', 'tx-s')}
      ${T(230, 66, 'きかくの なまえ', 'tx-s')}${T(230, 92, 'ソケット', 'tx')}${T(230, 114, 'アウトレット', 'tx')}`,
  };

  // ---------------- plug と socket のもとの意味 ----------------
  F['olw-plug-stopper'] = {
    alt: 'プラグはもとは「あなをふさぐせん」。オランダごからきたことば',
    box: '0 0 320 180',
    svg: `<path class="glass" d="M30 70h110v70q0 14-14 14h-82q-14 0-14-14Z"/><path class="ln thin" d="M30 70h110v70q0 14-14 14h-82q-14 0-14-14Z"/>
      <path class="coal" d="M74 140h22l-3 14h-16Z"/><path class="ln thin" d="M85 140v-40"/>
      ${T(85, 60, 'あなを ふさぐ せん', 'tx-s')}
      ${A('M150 112h34')}${plug(212, 50, 1)}
      ${T(237, 168, 'いまの プラグ', 'tx-s')}`,
  };
  F['olw-socket-plowshare'] = {
    alt: 'ソケットは、はたけをたがやす「すき」のはをさすことばに「ちいさい」をつけたかたち',
    box: '0 0 320 180',
    svg: `<path class="brown" d="M30 50l70 50" style="stroke:#b0835a;stroke-width:8;stroke-linecap:round"/>
      <path class="gray" d="M92 92l40 18-14 30-40-18Z"/><path class="ln thin" d="M92 92l40 18-14 30-40-18Z"/>
      ${T(90, 166, 'すきの は', 'tx-s')}
      ${A('M156 110h30')}${T(250, 90, 'ちいさい すきの は', 'tx')}${T(250, 120, 'ソケット', 'tx-b')}`,
  };
  F['olw-male'] = {
    alt: 'えいごのじしょは、でんきのプラグを「さしこんでつなぐオスのかなぐ」とせつめいしている',
    box: '0 0 320 180',
    svg: `${plug(40, 24, 1.1)}${A('M112 60h40')}${plate(176, 20, 1)}
      ${T(68, 160, 'さしこむ がわ', 'tx-s')}${T(208, 136, 'うける がわ', 'tx-s')}
      ${T(68, 14, 'オスの かなぐ', 'tx')}`,
  };

  // ---------------- たこ足配線 ----------------
  F['olw-tako'] = {
    alt: 'せんご、でんきせいひんがきゅうにふえて、ひとつのコンセントからなんぼんもわける「たこあしはいせん」がおおかった',
    box: '0 0 320 180',
    svg: `${plate(30, 40, .9)}
      <circle class="red" cx="200" cy="60" r="30"/><circle class="coal" cx="190" cy="56" r="3"/><circle class="coal" cx="210" cy="56" r="3"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="ln" style="stroke:#c9634e;stroke-width:6;stroke-linecap:round" d="M${180 + i * 8} 86q${-10 + i * 4} 30 ${-20 + i * 8} 50"/>`).join('')}
      <path class="ln thin" d="M70 110q40 20 100 0"/>
      ${T(200, 22, 'たこの あし みたい', 'tx-s')}${T(72, 160, 'ひとつの くちから', 'tx-s')}${T(72, 176, 'たくさん わける', 'tx-s')}`,
  };
  F['olw-3-outlets'] = {
    alt: '1966ねんには「ひとへやに ふたつのあかり、みっつのコンセント」をすすめるうんどうがあった',
    box: '0 0 320 190',
    svg: `<rect class="pale" x="16" y="20" width="288" height="150" rx="6"/><path class="ln thin" d="M16 20h288v150h-288Z"/>
      ${ceilLamp(110, 22)}${ceilLamp(210, 22)}
      ${plate(40, 120, .4)}${plate(146, 120, .4)}${plate(252, 120, .4)}
      ${T(160, 108, 'あかり 2つ ・ コンセント 3つ', 'tx')}${T(160, 186, '1966ねんの よびかけ', 'tx-s')}`,
  };

  // ---------------- みてみよう ----------------
  F['olw-look-manual'] = {
    alt: 'かでんのとりあつかいせつめいしょのえいごのページで、コンセントをどのことばでかいているかさがす',
    box: '0 0 320 180',
    svg: `<rect class="white" x="40" y="24" width="150" height="130" rx="6"/><rect class="ln thin" x="40" y="24" width="150" height="130" rx="6"/>
      ${[0, 1, 2, 3, 4].map(i => `<path class="ln thin s-soft" d="M58 ${50 + i * 18}h${i === 2 ? 60 : 114}"/>`).join('')}
      <rect class="yellow" x="122" y="78" width="54" height="16" rx="3"/>
      ${eye(240, 86)}${T(250, 124, 'どの ことば？', 'tx-s')}
      ${T(115, 172, 'えいごの ページ', 'tx-s')}`,
  };
  F['olw-look-label'] = {
    alt: 'テーブルタップやえんちょうコードのはこやほんたいのひょうじで、コンセント、プラグ、タップのもじをさがす',
    box: '0 0 320 180',
    svg: `<rect class="white" x="30" y="70" width="170" height="40" rx="8"/><rect class="ln thin" x="30" y="70" width="170" height="40" rx="8"/>
      ${[0, 1, 2].map(i => `<rect class="coal" x="${56 + i * 48}" y="82" width="4" height="14"/><rect class="coal" x="${68 + i * 48}" y="82" width="4" height="14"/>`).join('')}
      <path class="ln thin" d="M200 90q40 0 50 40"/>
      <rect class="pale" x="40" y="126" width="110" height="20" rx="3"/>${T(95, 141, 'ひょうじ', 'tx-k')}
      ${eye(240, 50)}${T(160, 40, 'なんて かいて ある？', 'tx-s')}`,
  };
  F['olw-look-bath'] = {
    alt: 'おふろのせんと、でんきのプラグをならべてみる。どちらもあなにさしこむもの',
    box: '0 0 320 180',
    svg: `<path class="coal" d="M60 96h44l-6 30h-32Z"/><path class="ln thin" d="M82 96v-30"/><circle class="ln thin" cx="82" cy="60" r="6"/>
      ${T(82, 152, 'おふろの せん', 'tx-s')}
      ${plug(196, 40, 1)}${T(221, 152, 'でんきの プラグ', 'tx-s')}
      ${eye(160, 30)}${T(160, 172, 'にて いるかな', 'tx-s')}`,
  };
})();
