// さとう（きほん sgb-・つくりかた sgm-・しゅるい sgk-・れきし sgh-）の絵。部品は figures-kit2.js。（とける えは sugar-dissolve）
// 色の約束：さとうきび＝みどり、てんさい＝しろい ねっこ、さとう＝しろ、くろざとう＝ちゃいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow, say } = window.AHA_KIT2;
  const CANE = '#7fae5a', CANED = '#5d8a3e', BEET = '#f2ede2', SUG = '#ffffff', BROWN = '#8a5a34';
  const cane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-60" width="12" height="120" rx="5" style="fill:${CANE}"/>${[-30, 0, 30].map(t => `<path d="M-6 ${t}H6" style="stroke:${CANED};stroke-width:3"/>`).join('')}<path d="M0 -60Q-30 -80 -40 -60M0 -60Q30 -84 44 -66M0 -56Q-10 -90 4 -96" style="fill:none;stroke:${CANED};stroke-width:4;stroke-linecap:round"/></g>`;
  const beet = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -10Q-28 30 0 60Q28 30 24 -10Z" style="fill:${BEET};stroke:#cfc6b0;stroke-width:2"/><path d="M0 -10Q-20 -50 -30 -40M0 -10Q10 -56 26 -44M0 -10Q0 -50 6 -60" style="fill:none;stroke:${CANED};stroke-width:6;stroke-linecap:round"/></g>`;
  const pile = (x, y, s = 1, col = SUG) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 20Q0 -30 36 20Z" style="fill:${col};stroke:#d6d0c4;stroke-width:2"/></g>`;
  const cube = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -6L0 -14L14 -6L0 2Z" style="fill:#ffffff;stroke:#d6d0c4"/><path d="M-14 -6V10L0 18V2Z" style="fill:#f1efe9;stroke:#d6d0c4"/><path d="M14 -6V10L0 18V2Z" style="fill:#e6e2d8;stroke:#d6d0c4"/></g>`;
  const spinner = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="30" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/><path d="M0 -30A30 30 0 0 1 30 0" class="arw"/><circle r="4" style="fill:${C.gray}"/></g>`;

  // ---------- きほん ----------
  F['sugar-basics'] = {
    alt: 'さとうの もとは、さとうきびと てんさい。さとうきびは かごしまや おきなわ、てんさいは ほっかいどうで そだつ',
    svg: `${cane(70, 100, 1)}${T(70, 186, 'さとうきび', 'tx-s')}${A('M120 100H170')}${pile(200, 96, 1)}${A('M280 100H236')}<g transform="translate(-20 0)">${beet(300, 90, 0.8)}</g>${T(280, 186, 'てんさい', 'tx-s')}`,
  };
  F['sgb-cane'] = {
    alt: 'さとうきびは イネの なかまの くさ。おもに かごしまけんの なんせいしょとうと おきなわけんで そだてる',
    svg: `${cane(90, 100, 1.2)}${cane(130, 104, 1.1)}${sun(260, 50, 16)}${T(240, 140, 'かごしま・おきなわ', 'tx-s')}${sub('イネの なかま', 192)}`,
  };
  F['sgb-beet'] = {
    alt: 'てんさいは サトウダイコンとも いう。ねっこに あまみを ためる。にほんでは おもに ほっかいどうで そだてる',
    svg: `${beet(110, 90, 1.3)}<path d="M200 60h80v50h-80z" style="fill:#e6eef0"/>${T(240, 92, 'ほっかいどう', 'tx-s')}${sub('ねっこが あまい', 192)}`,
  };
  F['sgb-white'] = {
    alt: 'にほんで いちばん よく つかう さとうは、こまかくて しっとりした じょうはくとう',
    svg: `${pile(120, 100, 1.6)}<rect x="200" y="60" width="70" height="80" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${T(235, 106, 'じょうはく', 'tx-s')}${sub('いちばん よく つかう', 186)}`,
  };
  F['sgb-look'] = {
    alt: 'みてみよう。おうちの さとうの ふくろで、なにから できて いるか みる',
    svg: `<rect x="70" y="40" width="80" height="110" rx="8" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${pile(110, 110, 0.6)}${kid(240, 60, 1)}${sub('ふくろの もじを よもう', 190)}`,
  };

  // ---------- つくりかた ----------
  F['sugar-making'] = {
    alt: 'さとうきびから さとう：くだく → しぼる → すませる → にて けっしょうに する → けっしょうと みつを わける',
    svg: `${flow(['くだく', 'しぼる', 'すます', 'にる', 'わける'], 90, 36, 62, 26, ['#dfeccf', '#dfeccf', '#e6eef0', '#f6dcc0', '#e6eef0'])}${sub('げんりょうとう が できるまで', 180)}`,
  };
  F['sgm-press'] = {
    alt: 'こまかく くだいた さとうきびを ローラーで しぼって、あまい しるを だす',
    svg: `<circle cx="120" cy="80" r="30" style="fill:#c8ced2"/><circle cx="120" cy="140" r="30" style="fill:#c8ced2"/><path d="M30 110H90" style="stroke:${CANE};stroke-width:12"/>${drop(170, 120, 2, '#e8d58a')}${drop(200, 136, 1.6, '#e8d58a')}${T(250, 100, 'あまい しる', 'tx-s')}`,
  };
  F['sgm-clear'] = {
    alt: 'しるを しずかに おいて、まざりものを そこに しずめ、うわずみを とりだす',
    svg: `<rect x="90" y="40" width="140" height="120" rx="6" style="fill:#f4ecc8;stroke:${C.gray};stroke-width:2"/><rect x="90" y="130" width="140" height="30" style="fill:#9a8a6a"/>${A('M260 70H240')}${T(280, 74, 'うわずみ', 'tx-s')}${T(160, 180, 'しずむ', 'tx-s')}`,
  };
  F['sgm-boil'] = {
    alt: 'しるを にて こく して、さとうの けっしょうを そだてる',
    svg: `<path d="M80 70H240V140Q240 160 220 160H100Q80 160 80 140Z" style="fill:#8b9aa3"/>${[110, 140, 170, 200].map(a => `<rect x="${a}" y="110" width="14" height="14" style="fill:#ffffff;stroke:#d6d0c4" transform="rotate(20 ${a + 7} 117)"/>`).join('')}<path d="M130 60q6 -12 0 -24M170 60q6 -12 0 -24" style="fill:none;stroke:#cfd8dc;stroke-width:3"/>${sub('にて けっしょうを そだてる', 190)}`,
  };
  F['sgm-spin'] = {
    alt: 'えんしんぶんりきで くるくる まわして、けっしょうと くろい みつ（とうみつ）を わける',
    svg: `${spinner(110, 96, 1.4)}${pile(240, 80, 0.7)}${T(240, 110, 'けっしょう', 'tx-s')}${drop(240, 150, 1.8, BROWN)}${T(270, 156, 'みつ', 'tx-s', 'start')}`,
  };
  F['sgm-refine'] = {
    alt: 'できた げんりょうとうを、せいせいとう こうじょうで とかして いろを とり、もういちど けっしょうに する',
    svg: `${pile(60, 100, 0.8, '#d9b98a')}${A('M100 100H130')}${drop(160, 104, 2.4, '#f4ecc8')}${A('M190 100H220')}${pile(260, 100, 0.8)}${sub('とかして、しろく、もういちど', 190)}`,
  };
  F['sgm-beet'] = {
    alt: 'てんさいは、ねっこを せんぎりに して おゆに ひたし、さとうを とかしだす',
    svg: `${beet(70, 90, 0.8)}${A('M110 96H140')}${[0, 1, 2, 3, 4].map(i => `<rect x="${160 + i * 10}" y="70" width="5" height="50" rx="2" style="fill:${BEET};stroke:#cfc6b0"/>`).join('')}<rect x="220" y="80" width="70" height="60" rx="6" style="fill:#f6dcc0;stroke:${C.gray}"/><path d="M240 76q4 -10 0 -20M266 76q4 -10 0 -20" style="fill:none;stroke:#cfd8dc;stroke-width:3"/>${sub('せんぎり → おゆ', 186)}`,
  };
  F['sgm-look'] = {
    alt: 'みてみよう。さとうを むしめがねで みて、つぶの かたちを みる',
    svg: `${pile(110, 110, 1.2)}<circle cx="200" cy="80" r="36" style="fill:none;stroke:${C.gray};stroke-width:5"/><path d="M226 106L260 140" style="stroke:${C.gray};stroke-width:8;stroke-linecap:round"/>${sub('むしめがねで みよう', 190)}`,
  };

  // ---------- しゅるい ----------
  F['sugar-kinds'] = {
    alt: 'さとうには いろいろな しゅるいが ある。じょうはくとう、グラニューとう、さんおんとう、くろざとう、わさんぼん、かくざとう、こおりざとう',
    svg: `${pile(60, 80, 0.7)}${T(60, 120, 'じょうはく', 'tx-s')}${pile(160, 80, 0.7)}${T(160, 120, 'グラニュー', 'tx-s')}${pile(260, 80, 0.7, '#d9b98a')}${T(260, 120, 'さんおん', 'tx-s')}${pile(110, 150, 0.6, BROWN)}${T(110, 186, 'くろざとう', 'tx-s')}${cube(210, 150, 1.2)}${T(210, 186, 'かくざとう', 'tx-s')}`,
  };
  F['sgk-grain'] = {
    alt: 'グラニューとうは じょうはくとうより けっしょうが おおきくて さらさら',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${50 + (i % 4) * 14}" y="${80 + Math.floor(i / 4) * 14}" width="6" height="6" style="fill:#ffffff;stroke:#c9c2b4"/>`).join('')}${T(80, 140, 'じょうはく', 'tx-s')}${[0, 1, 2, 3].map(i => `<rect x="${200 + (i % 2) * 26}" y="${76 + Math.floor(i / 2) * 26}" width="16" height="16" style="fill:#ffffff;stroke:#c9c2b4"/>`).join('')}${T(220, 140, 'グラニュー', 'tx-s')}${sub('けっしょうの おおきさ', 186)}`,
  };
  F['sgk-black'] = {
    alt: 'くろざとうは、さとうきびの しぼりじるを そのまま につめて つくる',
    svg: `${cane(60, 100, 0.8)}${A('M90 100H130')}${drop(150, 104, 2, '#e8d58a')}${A('M175 100H205')}${pile(250, 100, 1, BROWN)}${sub('しぼって そのまま にる', 186)}`,
  };
  F['sgk-cube'] = {
    alt: 'かくざとうは、グラニューとうを しかくく かためた もの。1こ ずつの おもさが きまって いる',
    svg: `${cube(110, 96, 2.4)}${cube(200, 110, 1.6)}${cube(250, 116, 1.2)}${sub('1こ ずつ おなじ おもさ', 186)}`,
  };
  F['sgk-rock'] = {
    alt: 'こおりざとうは、おおきな けっしょう。とけるのに じかんが かかる',
    svg: `<path d="M110 60L150 50L170 90L150 140L100 130L90 90Z" style="fill:#ffffff;stroke:#c9c2b4;stroke-width:2"/><path d="M150 50L130 96L150 140M90 90L130 96L170 90" style="fill:none;stroke:#e1ddd2"/>${T(240, 96, 'ゆっくり とける', 'tx-s')}`,
  };
  F['sgk-look'] = {
    alt: 'みてみよう。じょうはくとうと グラニューとうを くろい かみに のせて、つぶを くらべる',
    svg: `<rect x="40" y="50" width="240" height="100" rx="6" style="fill:#3a3a3a"/>${pile(110, 100, 0.6)}${pile(210, 100, 0.6)}${sub('つぶを くらべよう', 186)}`,
  };

  // ---------- れきし ----------
  F['sugar-history'] = {
    alt: 'むかしの にほんでは、さとうは とても めずらしく、たべものでは なく くすりとして つかわれた',
    svg: `<rect x="80" y="60" width="80" height="80" rx="10" style="fill:#f2efe6;stroke:${C.gray};stroke-width:2"/><path d="M100 60V44H140V60" style="fill:none;stroke:${C.gray};stroke-width:3"/>${pile(120, 110, 0.5)}${T(240, 100, 'くすり', 'tx')}${sub('むかしは くすりだった', 186)}`,
  };
  F['sgh-825'] = {
    alt: '825ねんの しょうそういんの もくろくに、さとうの いちばん ふるい きろくが ある',
    svg: `<path d="M60 70L160 40L260 70V150H60Z" style="fill:#a5876a"/><path d="M60 70H260" style="stroke:#6e5a44;stroke-width:4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 40} 76V150" style="stroke:#8c6f52;stroke-width:2"/>`).join('')}${sub('825ねん しょうそういん', 186)}`,
  };
  F['sgh-nanban'] = {
    alt: '1543ねんに ポルトガルの ひとが きて、カステラや コンペイトウなどの なんばんがしが つたわった',
    svg: `<rect x="60" y="80" width="90" height="50" rx="4" style="fill:#e8b44a"/><rect x="60" y="80" width="90" height="12" style="fill:#8a5a34"/>${T(105, 156, 'カステラ', 'tx-s')}${[0, 1, 2].map(i => `<circle cx="${210 + i * 26}" cy="104" r="10" style="fill:${['#f4c6cf', '#ffffff', '#cfe5d5'][i]};stroke:#c9c2b4"/>`).join('')}${T(236, 156, 'コンペイトウ', 'tx-s')}`,
  };
  F['sgh-ryukyu'] = {
    alt: '1623ねんに りゅうきゅうの ぎま しんじょうが、ちゅうごくで さとうの つくりかたを まなばせ、くろざとうを つくった',
    svg: `${adult(80, 40, 1)}${cane(170, 100, 0.8)}${pile(250, 110, 0.9, BROWN)}${sub('りゅうきゅうで くろざとう', 192)}`,
  };
  F['sgh-edo'] = {
    alt: '1715ねん、ばくふは さとうの ゆにゅうを へらし、さとうきびを くにじゅうで そだてる ように すすめた',
    svg: `${cane(70, 100, 0.8)}${cane(110, 104, 0.8)}${cane(150, 100, 0.8)}${A('M190 96H230')}${T(270, 100, 'くにじゅうで', 'tx-s')}${sub('1715ねん', 186)}`,
  };
  F['sgh-wasanbon'] = {
    alt: '1798ねん、さぬき（かがわけん）の わさんぼんが はじめて おおさかの いちばに でた',
    svg: `${pile(110, 100, 1.2, '#efe1c0')}${T(110, 150, 'わさんぼん', 'tx-s')}${A('M170 96H220')}${T(260, 100, 'おおさか', 'tx-s')}${sub('1798ねん', 186)}`,
  };
  F['sgh-look'] = {
    alt: 'みてみよう。わがしの ざいりょうに「わさんぼん」が あるか さがす',
    svg: `<circle cx="110" cy="100" r="40" style="fill:#f4c6cf"/><circle cx="110" cy="100" r="24" style="fill:#fbe3e8"/>${kid(230, 60, 1)}${sub('わさんぼんを さがそう', 190)}`,
  };
  // ---------- みがき ----------
  const glass = (x, y, w = 70, h = 90) => `<path d="M${x - w / 2} ${y - h / 2}H${x + w / 2}L${x + w / 2 - 6} ${y + h / 2}H${x - w / 2 + 6}Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>`;
  const konpeito = (x, y, r = 12, col = '#f2b8c6') => `<g transform="translate(${x} ${y})">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="${r * 0.35}" style="fill:${col}"/>`; }).join('')}<circle r="${r}" style="fill:${col}"/></g>`;

  F['sd-limit'] = {
    alt: 'みず 100グラムに とける いちばん おおい りょうを ようかいどと いう。おんどで かわる',
    svg: `${glass(110, 100)}${T(110, 104, 'みず 100グラム', 'tx-s')}<path d="M180 120V60" class="arw"/>${T(240, 60, 'これいじょう', 'tx-s')}${T(240, 80, 'とけない', 'tx-s')}${[0, 1, 2, 3].map(i => `<rect x="${92 + i * 10}" y="136" width="6" height="6" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${sub('とける りょうには げんどが ある', 192)}`,
  };
  F['sd-179'] = {
    alt: 'さとうは みず 100グラムに 0どで 179グラム、100どで 487グラム とける',
    svg: `${bar(110, 60, 179 * 0.35, 24, '#ffffff', '0ど', '179グラム')}<rect x="110" y="60" width="${179 * 0.35}" height="24" rx="4" style="fill:none;stroke:${C.gray}"/>${bar(110, 110, 487 * 0.35, 24, '#ffffff', '100ど', '487グラム')}<rect x="110" y="110" width="${487 * 0.35}" height="24" rx="4" style="fill:none;stroke:${C.gray}"/>${sub('おゆだと もっと とける', 192)}`,
  };
  F['sd-salt36'] = {
    alt: 'しおは みず 100グラムに やく36グラム。おんどが あがっても ほとんど かわらない',
    svg: `${bar(110, 60, 36 * 1.2, 24, '#cfe0ea', 'つめたい', 'やく36グラム')}${bar(110, 110, 37 * 1.2, 24, '#cfe0ea', 'あつい', 'やく37グラム')}${sub('しおは あまり かわらない', 192)}`,
  };
  F['sgm-1872'] = {
    alt: 'てんさいは サトウダイコンとも いう。にほんには 1872ねんごろ つたわった',
    svg: `${beet(110, 90, 1.2)}${chip(230, 70, 'サトウダイコン', '#f2ede2', 44)}${T(230, 140, '1872ねんごろ', 'tx-s')}${sub('てんさいの べつの なまえ', 192)}`,
  };
  F['sgk-togi'] = {
    alt: 'わさんぼんは さとうを おして みつを ぬき、すこし みずを くわえて てで ねる。5〜6かい くりかえす',
    svg: `<rect x="60" y="100" width="160" height="40" rx="6" style="fill:#c9a06a"/><ellipse cx="140" cy="96" rx="50" ry="12" style="fill:#f4ead6"/>${face(140, 56, 0.7)}<path d="M110 90q30 -14 60 0" style="fill:none;stroke:${C.skinD};stroke-width:8;stroke-linecap:round"/>${chip(270, 80, '5〜6かい', '#f3e0c8', 30)}${sub('てで ねって なんども', 192)}`,
  };
  F['sgk-wa'] = {
    alt: 'わさんぼんの わは にほんで つくった と いう いみ。がいこくから きた とうさんぼんと くらべた なまえ',
    svg: `${chip(100, 90, 'わ', '#f4ead6', 40)}${T(100, 150, 'にほんで つくった', 'tx-s')}${chip(230, 90, 'とう', '#eeeeee', 40)}${T(230, 150, 'がいこくから', 'tx-s')}${sub('わさんぼんと とうさんぼん', 192)}`,
  };
  F['sgk-konpeito'] = {
    alt: 'こんぺいとうは なべを まわしながら みつを かけて 2ちゅうや ほど ねっする。つのは 24ほど',
    svg: `<ellipse cx="110" cy="110" rx="70" ry="30" style="fill:#9aa5a9"/><ellipse cx="110" cy="100" rx="60" ry="22" style="fill:#c8d2d8"/>${konpeito(90, 98, 8)}${konpeito(120, 102, 8, '#ffffff')}${konpeito(140, 94, 8, '#f6e08a')}${A('M40 60Q110 20 180 60')}${konpeito(250, 90, 22, '#f2b8c6')}${T(250, 140, 'つの 24ほど', 'tx-s')}${sub('2ちゅうや まわして つくる', 192)}`,
  };
  F['sgh-bee'] = {
    alt: 'きげんぜん 327ねん、インドで ハチの いらない くさから とれる みつが ある と つたえられた',
    svg: `${cane(90, 96, 1)}${cane(120, 100, 0.9)}<g transform="translate(230 80)"><ellipse rx="20" ry="13" style="fill:#e5b844"/><path d="M-6 -12V12M6 -12V12" style="stroke:#3a2a1a;stroke-width:4"/><ellipse cx="-6" cy="-18" rx="10" ry="7" style="fill:#e8f0f6"/></g>${ng(230, 80, 28)}${sub('ハチの いらない みつ', 192)}`,
  };
  F['sgh-1747'] = {
    alt: '1747ねん、てんさいに さとうが ある ことが わかった。ナポレオンの ころ ヨーロッパに ひろまった',
    svg: `${beet(110, 90, 1.2)}${chip(240, 70, '1747', '#e5b844', 26)}${T(240, 130, 'ヨーロッパで', 'tx-s')}${sub('てんさいから さとう', 192)}`,
  };
  F['sgh-1569'] = {
    alt: '1569ねん、ポルトガルの せんきょうしが おだのぶながに こんぺいとうを おくった',
    svg: `${adult(80, 50, 1)}${adult(240, 50, 1)}${konpeito(160, 100, 14)}${chip(160, 40, '1569', '#e5b844', 22)}${sub('こんぺいとうの おくりもの', 192)}`,
  };
  // ---------- ことば ----------
  F['sugar-words'] = {
    alt: '「さとう」の じには 「すな」が はいって いる。むかしは 「さとう」の さを ちがう じで かいた',
    svg: `<path d="M60 140Q110 90 160 140Z" style="fill:#e8d9b0"/>${T(110, 160, 'すな', 'tx-s')}<path d="M190 140Q240 90 290 140Z" style="fill:#ffffff;stroke:${C.gray}"/>${T(240, 160, 'さとう', 'tx-s')}${T(175, 120, '？', 'tx')}${sub('すなみたいな つぶ', 192)}`,
  };
  F['sgw-chain'] = {
    alt: 'シャルカラ（こいし）から アラビアごの スッカルなどを へて シュガーに なった',
    svg: `${flow(['シャルカラ', 'スッカル', 'シュガー'], 90, 60, 100, 38, ['#eeeeee', '#eeeeee', '#ffffff'])}${T(60, 146, 'こいし', 'tx-s')}${T(160, 146, 'アラビアご', 'tx-s')}${T(260, 146, 'えいご', 'tx-s')}${sub('もとは 「こいし」', 192)}`,
  };
  F['sgw-sand'] = {
    alt: 'かんじにも えいごの もとにも、すなや こいしの いみが ある',
    svg: `${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${70 + (i % 4) * 16}" y="${80 + Math.floor(i / 4) * 16}" width="10" height="10" style="fill:#ffffff;stroke:${C.gray}"/>`).join('')}${T(100, 140, 'さとう', 'tx-s')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${210 + (i % 4) * 16}" cy="${86 + Math.floor(i / 4) * 16}" r="6" style="fill:#c9b48a"/>`).join('')}${T(234, 140, 'すな', 'tx-s')}${sub('にて いるかな？', 192)}`,
  };
  F['sgw-konpeito'] = {
    alt: 'こんぺいとうは ポルトガルごの コンフェイト（さとうがし）から',
    svg: `${konpeito(90, 96, 22)}${T(160, 104, '←', 'tx')}${chip(240, 96, 'コンフェイト', '#f2b8c6', 44)}${sub('ポルトガルの ことばから', 192)}`,
  };
  F['sgw-wa'] = {
    alt: 'わさんぼんの わは にほんで つくった と いう いみ',
    svg: `<rect x="60" y="70" width="80" height="60" rx="6" style="fill:#f4ead6;stroke:#c9a06a;stroke-width:2"/>${T(100, 106, 'わさんぼん', 'tx-s')}${chip(230, 100, 'わ＝にほん', '#f3e0c8', 40)}${sub('にほんで つくった さとう', 192)}`,
  };
  F['sgw-look'] = {
    alt: 'みてみよう。おかしの ふくろの ざいりょうで さとうの なかまの ことばを さがす',
    svg: `<rect x="60" y="40" width="110" height="130" rx="8" style="fill:#f2b8c6"/><rect x="74" y="100" width="82" height="56" style="fill:#ffffff"/>${[114, 126, 138].map(y => `<path d="M80 ${y}H150" style="stroke:${C.gray};stroke-width:2"/>`).join('')}${kid(240, 90, 0.85)}${sub('ざいりょうを みて みよう', 192)}`,
  };
})();
