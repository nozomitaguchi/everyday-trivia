// パン（4）: パンの ことば（trivia/bread-words.md）と しょくパンの「1きん」（trivia/bread-loaf.md）。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, C, panel, arrow, f1, cross, check, shokupan, baguette, lens, yeast, ln } = window.AHA_BREAD;
  const { sack, tin, loafSide, tag, flat } = window.AHA_BREAD2;
  const bubble = (x, y, w, t, c = 'tx') => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="30" rx="14" style="fill:#ffffff;stroke:#8c8a80;stroke-width:1.2"/>${T(x, y + 2, t, c)}`;
  const word = (x, y, t, fill = '#ffffff', c = 'tx', w = 0) => { const ww = w || Math.max(56, t.length * 11 + 22); return `<rect x="${f1(x - ww / 2)}" y="${y - 17}" width="${ww}" height="28" rx="6" style="fill:${fill};stroke:#8c8a80;stroke-width:1.2"/>${T(x, y + 2, t, c)}`; };
  const person = (x, y, s = 1, body = '#6a98bd', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-46" r="11" style="fill:#f3d9c2;stroke:#8c8a80;stroke-width:1.2"/>${extra}<path d="M-13 -32h26l5 34h-36Z" style="fill:${body};stroke:#8c8a80;stroke-width:1.2"/><path d="M-7 2v20M7 2v20" style="stroke:#8c8a80;stroke-width:2.4;stroke-linecap:round"/></g>`;
  const scroll = (x, y, w, h, lines = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#f3ead2;stroke:#8c8a80"/>${Array.from({ length: lines }, (_, i) => `<path d="M${x + w - 14 - i * 14} ${y + 10}v${h - 20}" style="stroke:#8c7a5a;stroke-width:2.4;stroke-dasharray:6 4"/>`).join('')}`;
  const tofu = (x, y, w = 60) => `<path d="M${x} ${y}l${w * 0.3} -${w * 0.2}h${w}l-${w * 0.3} ${w * 0.2}Z" style="fill:#fbfaf5;stroke:#b0a890"/><rect x="${x}" y="${y}" width="${w}" height="${w * 0.5}" style="fill:#f6f3ea;stroke:#b0a890"/><path d="M${x + w} ${y}l${w * 0.3} -${w * 0.2}v${w * 0.5}l-${w * 0.3} ${w * 0.2}Z" style="fill:#ebe6d8;stroke:#b0a890"/>`;
  const bag = (x, y, w, h, lines = []) => `<path d="M${x} ${y + 14}q0-14 ${w / 2}-14t${w / 2} 14v${h - 14}h-${w}Z" style="fill:#f4f8fa;stroke:#a9b8bf;stroke-width:1.4"/><rect x="${x + w / 2 - 10}" y="${y - 10}" width="20" height="12" rx="2" style="fill:#e5b844"/>${lines.map((l, i) => l).join('')}`;
  const scale = (x, y, txt) => `<rect x="${x - 40}" y="${y}" width="80" height="16" rx="4" style="fill:#7d7b72"/><rect x="${x - 34}" y="${y - 6}" width="68" height="8" rx="2" style="fill:#c4bfb4"/><rect x="${x - 22}" y="${y + 3}" width="44" height="11" rx="2" style="fill:#e6f0d8"/>${T(x, y + 12, txt, 'tx-k')}`;

  // ───── ことば ─────
  F['bread-words'] = {
    alt: '「パン」は ポルトガルごの パォンから。えいごでは ブレッド',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${shokupan(160, 104, 76, { seed: 5 })}
      ${bubble(62, 54, 96, 'パォン')}${bubble(258, 54, 96, 'ブレッド')}${bubble(62, 150, 96, 'パン')}
      ${T(62, 92, 'ポルトガル', 'tx-s')}${T(258, 92, 'えいご', 'tx-s')}${T(62, 180, 'にほん', 'tx-s')}`,
  };
  F['bw-pao'] = {
    alt: 'にほんごの パンは ポルトガルごの パォンから。パォンは ラテンごの パーニスから。パォンには「かて（いきる ための たべもの）」の いみも ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${word(60, 60, 'パーニス', '#f0e2b0')}${arrow(104, 60, 126, 60)}${word(166, 60, 'パォン', '#cde2e8')}${arrow(206, 60, 228, 60)}${word(266, 60, 'パン', '#ffffff')}
      ${T(60, 90, 'ラテンご', 'tx-s')}${T(166, 90, 'ポルトガルご', 'tx-s')}${T(266, 90, 'にほんご', 'tx-s')}
      ${T(166, 128, '「かて」', 'tx')}${T(166, 150, 'いきる ための たべもの', 'tx-s')}
      ${T(160, 180, 'かんじでは「麵麭」とも かく', 'tx-s')}`,
  };
  F['bw-table'] = {
    alt: 'くにごとの パンの ことば。ポルトガル パォン、スペイン パン、フランス パン、イタリア パーネ、イギリス ブレッド、ドイツ ブロート',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${[['ポルトガル', 'パォン'], ['スペイン', 'パン'], ['フランス', 'パン'], ['イタリア', 'パーネ']].map(([k, w], i) => `${T(70, 36 + i * 30, k, 'tx-s')}${word(150, 32 + i * 30, w, '#f0e2b0', 'tx', 80)}`).join('')}
      ${[['イギリス', 'ブレッド'], ['ドイツ', 'ブロート']].map(([k, w], i) => `${T(70, 156 + i * 30, k, 'tx-s')}${word(150, 152 + i * 30, w, '#cde2e8', 'tx', 80)}`).join('')}
      <path d="M196 20v108" style="stroke:#e5b844;stroke-width:3"/>${T(258, 78, 'パーニスの', 'tx-s')}${T(258, 94, 'なかま', 'tx-s')}
      <path d="M196 140v54" style="stroke:#6a98bd;stroke-width:3"/>${T(258, 172, 'べつの ことば', 'tx-s')}`,
  };
  F['bw-family'] = {
    alt: 'ポルトガル・スペイン・フランス・イタリアの パンは ラテンごの パーニスと おなじ けいとう。にほんに パンを つたえたのは 1543ねんの ポルトガルじんと いわれる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${word(160, 36, 'パーニス', '#f0e2b0')}
      ${[56, 128, 200, 272].map(x => `<path d="M160 52L${x} 88" style="stroke:#b0a890;stroke-width:1.6"/>`).join('')}
      ${word(56, 102, 'パォン', '#ffffff', 'tx', 64)}${word(128, 102, 'パン', '#ffffff', 'tx', 64)}${word(200, 102, 'パン', '#ffffff', 'tx', 64)}${word(272, 102, 'パーネ', '#ffffff', 'tx', 64)}
      ${arrow(56, 120, 56, 150, C.co2, 2)}
      ${word(56, 170, 'パン', '#cde2e8', 'tx', 64)}${T(184, 174, 'にほんへ（1543ねん？）', 'tx-s')}`,
  };
  F['bw-hamu'] = {
    alt: '1715ねんの わかんさんさいずえ。じょうべいは あんの ない まんじゅう。オランダじんは まいかいの しょくじに 1こずつ たべ、それを「はむ」つまり パンと よぶ',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${scroll(20, 30, 110, 120, 4)}${T(75, 172, 'わかんさんさいずえ', 'tx-s')}${T(75, 190, '1715ねん', 'tx-s')}
      <path d="M164 96c0-24 50-24 50 0Z" style="fill:#fbfaf5;stroke:#b0a890"/>${T(189, 120, 'じょうべい', 'tx-s')}${T(189, 138, 'あんなしの', 'tx-s')}${T(189, 154, 'まんじゅう', 'tx-s')}
      ${person(270, 108, 0.9, '#6a98bd', '<path d="M-14 -54h28l-4-8h-20Z" style="fill:#3c3a34"/>')}
      ${bubble(266, 40, 76, 'はむ')}
      ${T(270, 150, 'オランダじん', 'tx-s')}${T(270, 168, 'まいかい 1こ', 'tx-s')}`,
  };
  F['bw-furumento'] = {
    alt: '1718ねんの ごぜんがしひでんしょうに でて くる「ふるめんと」は ポルトガルごの フェルメントで、はっこうした もの。えどじだいに この やりかたで やいた きろくは みつかって いない',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${scroll(20, 30, 100, 110, 3)}${T(70, 160, '1718ねんの ほん', 'tx-s')}
      ${word(206, 56, 'ふるめんと', '#ffffff')}${arrow(206, 74, 206, 92)}${word(206, 110, 'フェルメント', '#cde2e8')}
      ${T(206, 140, 'はっこうした もの', 'tx')}
      ${T(206, 172, 'やいた きろくは なし', 'tx-s')}`,
  };
  F['bw-crumb'] = {
    alt: 'えいごの ブレッドは ふるい えいごで「ひとかけら・くず・ひとくち」と「パン」の いみ。1200ねんごろまでに、それまでの ことば フラーフに とって かわった',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${[[40, 70], [58, 84], [46, 96], [70, 66]].map(([x, y]) => `<path d="M${x} ${y}l6-4 6 3-2 6-7 1Z" style="fill:${C.crust}"/>`).join('')}
      ${T(56, 124, 'ひとかけら', 'tx-s')}
      ${word(164, 60, 'ブレッド', '#cde2e8')}${T(164, 26, 'ふるい えいご', 'tx-s')}
      ${word(164, 140, 'フラーフ', '#eeeae0')}${cross(214, 140, 8)}
      ${arrow(164, 124, 164, 80, '#5b5a52', 2)}
      ${shokupan(268, 96, 56, { seed: 8 })}
      ${T(160, 178, '1200ねんごろまでに いれかわる', 'tx-s')}`,
  };
  F['bw-two-ideas'] = {
    alt: 'もとの いみは 2つの せつ。オックスフォードえいごじてんは「たべものの ひとかけら」で ブレイク（わる）と かんけい。べつの せつは「わきたつ・あわだつ」で ふくらむ パンだね',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      <rect x="14" y="20" width="140" height="150" rx="10" style="fill:#ffffff;stroke:#e5b844;stroke-width:2"/>
      <rect x="166" y="20" width="140" height="150" rx="10" style="fill:#ffffff;stroke:#6a98bd;stroke-width:2"/>
      ${T(84, 42, 'せつ 1', 'tx')}${T(236, 42, 'せつ 2', 'tx')}
      <path d="M50 90h70v30h-70Z" style="fill:${C.crust}"/><path d="M86 84l-6 16 8 6-6 18" style="fill:none;stroke:#ffffff;stroke-width:3"/>
      ${T(84, 148, 'ひとかけら・わる', 'tx-s')}
      ${[[210, 110], [226, 96], [246, 106], [262, 92], [236, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:#ffffff;stroke:#6a98bd;stroke-width:1.6"/>`).join('')}
      <path d="M200 124h72" style="stroke:#d9c08a;stroke-width:8;stroke-linecap:round"/>
      ${T(236, 148, 'わきたつ・あわだつ', 'tx-s')}
      ${T(160, 190, 'どちらかは きまって いない', 'tx-s')}`,
  };
  F['bw-loaf'] = {
    alt: 'きえた フラーフは いまの えいごの ローフ（ひとかたまりの パン）に のこった。ア ローフ オブ ブレッドは ふるい ことばと あたらしい ことばが ならんで いる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${word(70, 56, 'フラーフ', '#eeeae0')}${arrow(70, 74, 70, 98)}${word(70, 116, 'ローフ', '#f0e2b0')}
      ${loafSide(224, 110, 120, 62, 'yama')}
      ${T(224, 140, 'ローフ ＝ ひとかたまり', 'tx-s')}
      ${T(160, 166, 'ア ローフ オブ ブレッド', 'tx')}`,
  };
  F['bw-lord'] = {
    alt: 'ロード（しゅじん）は ふるい えいごの フラーフォードから。フラーフ（パン）と ウェアド（ばんにん）。もとは パンの ばんにん',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${word(62, 48, 'フラーフ', '#f0e2b0')}${T(118, 52, '＋', 'tx-b')}${word(176, 48, 'ウェアド', '#cde2e8')}${arrow(222, 48, 244, 48)}${word(278, 48, 'ロード', '#ffffff', 'tx', 64)}
      ${T(62, 78, 'パン', 'tx-s')}${T(176, 78, 'ばんにん', 'tx-s')}${T(278, 78, 'しゅじん', 'tx-s')}
      <rect x="40" y="110" width="110" height="50" rx="6" style="fill:#d9c4a0;stroke:#8c8a80"/>
      ${[60, 86, 112].map(x => `<path d="M${x} 150v-16c0-14 22-14 22 0v16Z" style="fill:${C.crust}"/>`).join('')}
      ${person(220, 168, 0.95, '#8f83bf', '<path d="M-12 -56l4-10 8 6 8-6 4 10Z" style="fill:#e5b844"/>')}
      ${T(160, 182, 'パンの ばんにん', 'tx-s')}`,
  };
  F['bw-lady'] = {
    alt: 'レディ（ふじん）は ふるい えいごの フラーフディゲから。フラーフ（パン）と「パンを こねる ひと」に ちかい ことば。ただし いみに むりが あると いう じしょも ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${word(62, 48, 'フラーフ', '#f0e2b0')}${T(118, 52, '＋', 'tx-b')}${word(170, 48, 'ディゲ', '#e3aab2')}${arrow(208, 48, 236, 48)}${word(274, 48, 'レディ', '#ffffff', 'tx', 64)}
      ${T(62, 78, 'パン', 'tx-s')}${T(170, 78, 'こねる ひと？', 'tx-s')}${T(274, 78, 'ふじん', 'tx-s')}
      <rect x="60" y="134" width="120" height="14" rx="4" style="fill:#c4a67a"/>
      <path d="M88 134c0-24 64-24 64 0Z" style="fill:${C.dough};stroke:${C.doughD}"/>
      <path d="M100 112l10 16M140 112l-10 16" style="stroke:#f3d9c2;stroke-width:8;stroke-linecap:round"/>
      ${T(240, 136, 'いみに むりが', 'tx-s')}${T(240, 154, 'ある と いう じしょも', 'tx-s')}`,
  };
  F['bw-companion'] = {
    alt: 'コンパニオン（なかま）は ラテンごの コム（いっしょに）と パーニス（パン）から。いっしょに パンを たべる ひとが なかま',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${word(60, 46, 'コム', '#cde2e8', 'tx', 64)}${T(104, 50, '＋', 'tx-b')}${word(152, 46, 'パーニス', '#f0e2b0')}${arrow(196, 46, 214, 46)}${word(262, 46, 'コンパニオン', '#ffffff', 'tx-s', 92)}
      ${T(60, 76, 'いっしょに', 'tx-s')}${T(152, 76, 'パン', 'tx-s')}${T(262, 76, 'なかま', 'tx-s')}
      <rect x="90" y="140" width="140" height="10" rx="3" style="fill:#c4a67a"/>
      ${person(70, 160, 0.8, '#6a98bd')}${person(250, 160, 0.8, '#e09d62')}
      ${flat(160, 132, 30, 8)}
      ${T(160, 180, 'いっしょに パンを たべる', 'tx-s')}`,
  };
  F['bw-mimi'] = {
    alt: '「みみ」には かみや しょくパンの ふち・へりの いみが ある。1707ねんの ほんに、とうふやに「みみは ないか」と たずねる ばめん。パンより さきに とうふの ふちが みみ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${shokupan(80, 92, 100, { seed: 15 })}
      <path d="M30 40h100v104h-100Z" style="fill:none;stroke:#c9634e;stroke-width:3;stroke-dasharray:6 4"/>
      ${T(80, 166, 'しょくパンの みみ', 'tx-s')}
      ${tofu(190, 94, 70)}
      ${bubble(240, 44, 130, 'みみは ないか')}
      ${T(240, 166, '1707ねん とうふの みみ', 'tx-s')}`,
  };
  F['bw-look-signs'] = {
    alt: 'みてみよう：パンやさんの かんばんや ふくろの じに、パン・ブレッド・ブロート・パーネ などの ことばが ないか さがして、どの くにの ことばか あてる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="30" y="80" width="260" height="90" style="fill:#e8dcc0;stroke:#8c8a80"/>
      <rect x="40" y="40" width="240" height="34" rx="4" style="fill:#7a5a3a"/>${T(160, 63, 'パン・ド・〇〇', 'tx-w')}
      <rect x="50" y="96" width="100" height="60" style="fill:#cde2e8;stroke:#8c8a80"/><rect x="180" y="96" width="40" height="74" style="fill:#b0835a"/>
      ${baguette(100, 130, 26, 14, { holes: false })}
      ${lens(258, 120, 18)}
      ${T(160, 186, 'どの くにの ことば？', 'tx-s')}`,
  };
  F['bw-look-mimi'] = {
    alt: 'みてみよう：しょくパン 1まいの 4つの へり（みみ）を みる。とうふの パックの ふちにも みみと よべる ところが あるか くらべる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${shokupan(90, 96, 110, { seed: 19 })}
      ${[[90, 36], [148, 96], [90, 156], [32, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:#c9634e"/>`).join('')}
      ${T(90, 40, '1', 'tx-w')}${T(148, 100, '2', 'tx-w')}${T(90, 160, '3', 'tx-w')}${T(32, 100, '4', 'tx-w')}
      ${tofu(200, 104, 64)}${T(240, 160, 'とうふの ふち', 'tx-s')}`,
  };

  // ───── 1きん ─────
  const label = (x, y, w, h, rows) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#ffffff;stroke:#8c8a80;stroke-width:1.2"/>${rows.map((r, i) => T(x + 10, y + 22 + i * 22, r, 'tx-s', 'start')).join('')}`;
  F['bread-loaf'] = {
    alt: 'しょくパンの ふくろに「1きん」と「1きんは 340グラム いじょうです」と かいて ある',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${bag(30, 40, 130, 136)}${shokupan(95, 118, 74, { seed: 14 })}
      ${label(178, 50, 128, 76, ['1きん', '1きんは 340g', 'いじょうです'])}
      ${arrow(176, 90, 160, 100)}`,
  };
  F['bl-340'] = {
    alt: '340グラム いじょうなら「1きん」と かき、たりない ものは 340グラムを 1きんと して けいさんした おもさを かく。そして「1きんは 340グラム いじょうです」と かきそえる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${shokupan(70, 80, 70, { seed: 1 })}${scale(70, 128, '340g〜')}
      ${T(70, 172, '「1きん」', 'tx')}
      ${shokupan(250, 86, 56, { seed: 2 })}${scale(250, 128, '272g〜')}
      ${T(250, 172, '「4/5きん」', 'tx')}
      ${T(160, 30, '1きん ＝ 340g いじょう', 'tx')}`,
  };
  F['bl-fractions'] = {
    alt: '340グラムに たりない しょくパンは 4/5きん などと かく。4/5きんなら 272グラム いじょう、2/5きんなら 136グラム いじょう',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${[['1', 340, 1], ['4/5', 272, 0.8], ['2/5', 136, 0.4]].map(([n, g, r], i) => `<rect x="${40 + i * 92}" y="${f1(150 - 100 * r)}" width="60" height="${f1(100 * r)}" rx="5" style="fill:${C.crumb};stroke:${C.crust};stroke-width:4"/>${T(70 + i * 92, 168, n + 'きん', 'tx')}${T(70 + i * 92, f1(140 - 100 * r), g + 'g〜', 'tx-s')}`).join('')}`,
  };
  F['bl-370'] = {
    alt: '340グラムは さいていの おもさ。パスコの ちょうじゅくの 1きんは 370グラム ぜんご。しょくパンの おもさには ばらつきが でる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      <path d="M30 120h260" style="stroke:#8c8a80;stroke-width:2"/>
      ${[30, 90, 150, 210, 270].map((x, i) => `<path d="M${x} 114v12" style="stroke:#8c8a80"/>${T(x, 144, String(310 + i * 30), 'tx-s')}`).join('')}
      <path d="M90 60v60" style="stroke:#c9634e;stroke-width:3"/>${T(90, 52, 'さいてい 340', 'tx-s')}
      ${[176, 184, 190, 196, 200, 206, 214].map((x, i) => `<circle cx="${x}" cy="${104 - (i % 3) * 12}" r="6" style="fill:#e5b844;stroke:#b8902a"/>`).join('')}
      ${T(196, 66, '370 ぜんご', 'tx-s')}
      ${T(160, 166, 'おもさ（g）には ばらつき', 'tx-s')}`,
  };
  F['bl-years'] = {
    alt: '2000ねん 3がつ29にちに きやくが にんていされた。2012ねん 5がつ31にちから、きんの ひょうじは かならず かく ことに なった',
    box: '0 0 320 170',
    svg: `${panel(4, 4, 312, 162)}
      <path d="M30 90h260" style="stroke:#8c8a80;stroke-width:3"/>
      <circle cx="80" cy="90" r="9" style="fill:#6a98bd"/><circle cx="240" cy="90" r="9" style="fill:#c9634e"/>
      ${T(80, 66, '2000ねん', 'tx')}${T(80, 122, 'きやくが できる', 'tx-s')}
      ${T(240, 66, '2012ねん', 'tx')}${T(240, 122, '「きん」は かならず', 'tx-s')}
      ${T(160, 152, 'まえは かいても かかなくても よかった', 'tx-s')}`,
  };
  F['bl-maisu'] = {
    alt: 'なかみの りょうは 6まい、8まいの ように まいすうで かく',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 18}" y="60" width="14" height="70" rx="3" style="fill:${C.crumb};stroke:${C.crust};stroke-width:3"/>`).join('')}
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${180 + i * 14}" y="60" width="10" height="70" rx="2" style="fill:${C.crumb};stroke:${C.crust};stroke-width:3"/>`).join('')}
      ${T(80, 156, '6まい', 'tx')}${T(234, 156, '8まい', 'tx')}
      ${T(160, 36, 'ふくろに まいすう', 'tx')}`,
  };
  F['bl-three-kin'] = {
    alt: '3つの きん。しゃっかんほうの きんは 600グラム、えいきんは やく 453.6グラム（1ポンド）、しょくパンの きんは 340グラム いじょう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${[['しゃっかんほう', 600, '#b0835a'], ['えいきん', 453.6, '#6a98bd'], ['しょくパン', 340, '#e5b844']].map(([t, g, c], i) => `<rect x="${40 + i * 92}" y="${f1(162 - g / 600 * 96)}" width="60" height="${f1(g / 600 * 96)}" rx="5" style="fill:${c}"/>${T(70 + i * 92, 182, t, 'tx-s')}${T(70 + i * 92, f1(154 - g / 600 * 96), (i === 2 ? '340〜' : String(i === 1 ? 'やく454' : g)) + 'g', 'tx-s')}`).join('')}
      ${T(160, 24, 'おなじ「きん」でも ちがう', 'tx')}`,
  };
  F['bl-shakkan'] = {
    alt: 'しゃっかんほうでは 1もんめは 3.75グラム、1きんは 160もんめで 600グラム',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      <circle cx="60" cy="80" r="16" style="fill:#c4bfb4;stroke:#8c8a80"/>${T(60, 85, '1', 'tx')}
      ${T(60, 120, '1もんめ', 'tx-s')}${T(60, 138, '3.75g', 'tx-s')}
      ${T(110, 86, '×160', 'tx')}${arrow(140, 80, 170, 80)}
      <rect x="190" y="50" width="90" height="60" rx="6" style="fill:#b0835a"/>${T(235, 86, '1きん', 'tx-w')}
      ${T(235, 136, '600g', 'tx-b')}`,
  };
  F['bl-eikin'] = {
    alt: 'がいこくから きた しなものには イギリスの ポンド（453.6グラム）に ほぼ ひとしい 120もんめを 1きんと する ことが おおく、これを えいきんと いう',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172)}
      <rect x="40" y="60" width="90" height="50" rx="6" style="fill:#6a98bd"/>${T(85, 91, '1ポンド', 'tx-w')}${T(85, 136, '453.6g', 'tx-s')}
      ${T(160, 90, '≒', 'tx-b')}
      <rect x="190" y="60" width="90" height="50" rx="6" style="fill:#b0835a"/>${T(235, 91, '120もんめ', 'tx-w')}${T(235, 136, '＝えいきん', 'tx-s')}
      ${T(160, 30, 'がいこくの しなもの', 'tx')}`,
  };
  F['bl-pound-mold'] = {
    alt: 'とうじ しょくパンの やきがたは アメリカや イギリスから ゆにゅうし、やきあがりが 1ポンド いじょうに なる かただった。1ポンドの かんじ「きん（口へんの きん）」が つかえなく なり、おなじ おとの「斤」に',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${tin(80, 120, 110, 60)}${loafSide(80, 118, 100, 54, 'yama')}
      ${T(80, 148, 'ゆにゅうの やきがた', 'tx-s')}${T(80, 168, 'やきあがり 1ポンド〜', 'tx-s')}
      <rect x="190" y="44" width="50" height="50" rx="4" style="fill:#ffffff;stroke:#8c8a80"/><text x="215" y="80" text-anchor="middle" class="tx" style="font-size:30px">听</text>${cross(240, 46, 7)}
      ${arrow(244, 70, 262, 70)}
      <rect x="264" y="44" width="46" height="50" rx="4" style="fill:#ffffff;stroke:#8c8a80"/><text x="287" y="80" text-anchor="middle" class="tx" style="font-size:30px">斤</text>
      ${T(250, 122, 'おなじ「きん」の おと', 'tx-s')}`,
  };
  F['bl-keiryo'] = {
    alt: 'けいりょうほうでは しゃっかんほうの たんいは とりひきに つかえない。しょくパンの きやくは「1きんを 340グラムと して」と どくじの やくそくを きめて いる',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      <rect x="20" y="40" width="130" height="80" rx="8" style="fill:#ffffff;stroke:#8c8a80"/>${T(85, 72, '600gの きん', 'tx')}${cross(130, 50, 8)}
      ${T(85, 140, 'とりひきに つかえない', 'tx-s')}
      <rect x="170" y="40" width="130" height="80" rx="8" style="fill:#ffffff;stroke:#e5b844;stroke-width:2"/>${T(235, 68, '1きん＝', 'tx')}${T(235, 92, '340gで けいさん', 'tx-s')}
      ${T(235, 140, 'しょくパンの やくそく', 'tx-s')}
      ${T(160, 176, 'なまえは おなじ、なかみは べつ', 'tx-s')}`,
  };
  F['bl-kaku-yama'] = {
    alt: 'かくしょくは パンがたに ふたを して やくので しかく。やまがたは ふたを しないので きじが うえへ のびて やまの かたち',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${tin(80, 140, 110, 80, true)}${loafSide(80, 138, 102, 78, 'kaku')}
      ${tin(240, 140, 110, 60)}${loafSide(240, 138, 102, 96, 'yama')}
      ${T(80, 168, 'ふた あり→かくしょく', 'tx-s')}${T(240, 168, 'ふた なし→やまがた', 'tx-s')}
      ${T(80, 186, 'しっとり', 'tx-s')}${T(240, 186, 'ふんわり', 'tx-s')}`,
  };
  F['bl-east-west'] = {
    alt: '2018ねん だいいちやせいパンの うりあげ。にしにほんは 5まいぎり 41.3、6まいぎり 52.9、8まいぎり 5.8パーセント。ひがしにほんは 5まいぎり 4.4、6まいぎり 55.4、8まいぎり 40.2パーセント',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202)}
      ${[['にし', [41.3, 52.9, 5.8], 56], ['ひがし', [4.4, 55.4, 40.2], 136]].map(([t, v, y]) => {
        let x = 70; const cs = ['#e09d62', '#e5b844', '#6a98bd'];
        return T(36, y + 20, t, 'tx-s') + v.map((p, i) => { const w = p / 100 * 230; const s = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="30" style="fill:${cs[i]}"/>${w > 26 ? T(f1(x + w / 2), y + 20, String(p), 'tx-k') : ''}`; x += w; return s; }).join('');
      }).join('')}
      ${[['5まい', '#e09d62'], ['6まい', '#e5b844'], ['8まい', '#6a98bd']].map(([t, c], i) => `<rect x="${80 + i * 76}" y="184" width="14" height="12" style="fill:${c}"/>${T(100 + i * 76, 195, t, 'tx-s', 'start')}`).join('')}
      ${T(160, 30, 'うれた まいすう（パーセント）', 'tx-s')}${T(160, 122, '', 'tx-s')}`,
  };
  F['bl-order'] = {
    alt: 'げんざいりょうめいは、はじめに げんざいりょう、「／」の あとに てんかぶつ。どちらも おもさの おおい じゅん',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 312, 182)}
      ${label(24, 30, 272, 70, ['こむぎこ、さとう、…、しお、パンこうぼ', '／ てんかぶつ …'])}
      ${arrow(40, 120, 270, 120, '#5b5a52', 2.4)}
      ${T(40, 144, 'おもい', 'tx-s', 'start')}${T(270, 144, 'かるい', 'tx-s', 'end')}
      ${T(160, 176, 'いちばん さきは たいてい こむぎこ', 'tx-s')}`,
  };
  F['bl-look-label'] = {
    alt: 'みてみよう：しょくパンの ふくろで「1きん」か「4/5きん」か、「なんまい」かを みる。8まいいりと 6まいいりの 1まいの あつさを よそうしてから くらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${bag(24, 40, 120, 130)}${Array.from({ length: 6 }, (_, i) => `<rect x="${42 + i * 15}" y="84" width="12" height="70" rx="3" style="fill:${C.crumb};stroke:${C.crust};stroke-width:3"/>`).join('')}${T(84, 70, '6まい', 'tx-s')}
      ${bag(176, 40, 120, 130)}${Array.from({ length: 8 }, (_, i) => `<rect x="${190 + i * 12}" y="84" width="9" height="70" rx="2" style="fill:${C.crumb};stroke:${C.crust};stroke-width:3"/>`).join('')}${T(236, 70, '8まい', 'tx-s')}
      ${lens(160, 112, 16)}
      ${T(160, 192, '1きん？ なんまい？ あつさは？', 'tx-s')}`,
  };
  F['bl-look-order'] = {
    alt: 'みてみよう：げんざいりょうめいの いちばん さきの ことばと「／」の ばしょを さがす。しょくパンと フランスパンで さとうが あるか くらべる',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192)}
      ${label(20, 30, 132, 92, ['こむぎこ', 'さとう ←', 'しお', '／ …'])}
      ${label(168, 30, 132, 92, ['こむぎこ', 'しお', 'パンこうぼ', ''])}
      ${shokupan(86, 150, 40, { seed: 4 })}${baguette(234, 150, 34, 16, { holes: false })}
      ${T(160, 192, 'さとうは どっちに ある？', 'tx-s')}`,
  };
})();
