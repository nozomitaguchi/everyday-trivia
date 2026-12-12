// とり（きほん bdb-・れきし：とりと きょうりゅう bdh-）の絵。部品は figures-kit2.js。
// 色の約束：とり＝あお・ちゃ、はね＝しろ、きょうりゅう＝みどり、かせき・いし＝ベージュ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, bar, sun, star, ng, ok, chip } = window.AHA_KIT2;
  const BODY = '#6a98bd', BEAK = '#e5b844', STONE = '#e8dcc0', DINO = '#7fae6a';
  // よこむきの ことり（みぎむき）
  const bird = (x, y, s = 1, col = BODY, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="24" style="fill:${col}"/><circle cx="28" cy="-18" r="16" style="fill:${col}"/>
      <path d="M42 -20L58 -14L42 -10Z" style="fill:${BEAK}"/><circle cx="32" cy="-22" r="3" class="coal"/>
      <path d="M-30 -4L-62 -14L-56 6Z" style="fill:${col}"/>${o.wing === false ? '' : `<path d="M-14 -8Q4 -2 16 6Q-4 14 -22 6Z" style="fill:#4a7aa0"/>`}
      <path d="M-4 22V36M8 22V36M-8 36H0M4 36H12" style="stroke:${BEAK};stroke-width:3;stroke-linecap:round"/></g>`;
  const feather = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 40V-40" style="stroke:#999;stroke-width:2"/><path d="M0 -40Q22 -20 16 30L0 34Z" style="fill:#f5f6f8;stroke:#bbb"/><path d="M0 -40Q-22 -20 -16 30L0 34Z" style="fill:#eef1f2;stroke:#bbb"/></g>`;
  const egg = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${14 * s}" ry="${18 * s}" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:1.5"/>`;
  // しそちょう（かせきの すがた）
  const archae = (x, y, s = 1, col = '#b0835a') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="16" style="fill:${col}"/><path d="M20 -8Q34 -22 44 -18L50 -12L40 -8Z" style="fill:${col}"/>
      <path d="M-20 0L-80 6" style="stroke:${col};stroke-width:6"/>${[-30, -44, -58, -72].map(xx => `<path d="M${xx} 4l-6 -10M${xx} 6l-6 10" style="stroke:#eee;stroke-width:3"/>`).join('')}
      <path d="M-6 -10L-30 -40L10 -14Z" style="fill:#eee;stroke:#bbb"/><path d="M-26 -38l-6 -4M-22 -36l-4 -6" style="stroke:#555;stroke-width:2"/>
      ${[42, 46].map(xx => `<path d="M${xx} -12v4" style="stroke:#fff;stroke-width:1.5"/>`).join('')}<path d="M-4 14l-4 14M6 14l4 14" style="stroke:${col};stroke-width:3"/></g>`;
  // きょうりゅう（にほんあし、よこむき）
  const dino = (x, y, s = 1, fuzzy = false) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="36" ry="20" style="fill:${DINO}"/><path d="M28 -8Q44 -34 60 -30L66 -22L50 -16Z" style="fill:${DINO}"/><circle cx="56" cy="-26" r="2.5" class="coal"/>
      <path d="M-30 -4L-92 6L-30 10Z" style="fill:${DINO}"/><path d="M-6 18l-4 22M10 18l4 22" style="stroke:${DINO};stroke-width:6;stroke-linecap:round"/>
      ${fuzzy ? Array.from({ length: 16 }, (_, i) => `<path d="M${-80 + i * 8} ${-2 + (i > 9 ? -14 : 0)}l-2 -8" style="stroke:#d9822b;stroke-width:2"/>`).join('') : ''}</g>`;

  // ---------- きほん ----------
  F['bird-basics'] = {
    alt: 'とりは、はねが あり、まえあしが つばさで、くちばしが あり、たまごを うむ どうぶつ',
    svg: `${bird(100, 100, 1.4)}${T(240, 60, 'はね', 'tx-s')}${T(240, 90, 'つばさ', 'tx-s')}${T(240, 120, 'くちばし', 'tx-s')}${T(240, 150, 'たまご', 'tx-s')}`,
  };
  F['bdb-feather'] = {
    alt: 'はねを もって いる いきものは、いまは とりだけ',
    svg: `${feather(100, 100, 1.4, -15)}${feather(150, 104, 1.1, 10)}${T(250, 100, 'とりだけ', 'tx-b')}`,
  };
  F['bdb-wing'] = {
    alt: 'とりの つばさは、まえあしが かわった もの',
    svg: `${bird(110, 110, 1.4)}${T(250, 80, 'つばさ ＝', 'tx-s')}${T(250, 104, 'まえあし', 'tx-s')}${L('M210 86L100 104')}`,
  };
  F['bdb-beak'] = {
    alt: 'いまの とりには はが なく、くちばしで たべものを とる',
    svg: `<path d="M60 80L200 100L60 120Z" style="fill:${BEAK}"/><path d="M60 100H200" style="stroke:#a88a30;stroke-width:2"/>${T(250, 90, 'はが ない', 'tx-s')}${ok(250, 130, 12)}`,
  };
  F['bdb-egg'] = {
    alt: 'とりは たまごを うむ',
    svg: `<path d="M60 140Q160 180 260 140Q240 170 160 174Q80 170 60 140Z" style="fill:${C.brown}"/>${egg(130, 130, 1.3)}${egg(170, 134, 1.3)}${bird(240, 90, 0.8)}`,
  };
  F['bdb-light'] = {
    alt: 'とりの ほねは なかに くうきが はいって かるい。からだの なかには いきを ためる ふくろ「きのう」も ある',
    svg: `<rect x="40" y="70" width="140" height="40" rx="20" style="fill:#f4ead2;stroke:#c9b48a;stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${60 + i * 24} 74l12 32" style="stroke:#c9b48a;stroke-width:2"/>`).join('')}${T(110, 140, 'なかが すかすか', 'tx-s')}
      <ellipse cx="250" cy="90" rx="40" ry="30" style="fill:#cde2e8"/>${T(250, 96, 'きのう', 'tx-s')}${T(250, 140, 'いきの ふくろ', 'tx-s')}`,
  };
  F['bdb-warm'] = {
    alt: 'とりは、まわりが さむくても からだの あたたかさを たもつ',
    svg: `${bird(110, 110, 1.4, '#9a7a5a')}${[0, 1, 2].map(i => `<path d="M${220 + i * 20} 60l0 20M${212 + i * 20} 70h16" style="stroke:#9cc6d8;stroke-width:2"/>`).join('')}${T(240, 130, 'からだは', 'tx-s')}${T(240, 150, 'あたたかい', 'tx-s')}`,
  };
  F['bdb-noflight'] = {
    alt: 'ダチョウや ペンギンの ように、とべない とりも いる',
    svg: `<g transform="translate(100 110)"><ellipse cx="0" cy="0" rx="36" ry="24" style="fill:#555"/><path d="M24 -10Q30 -70 44 -74L54 -70L36 -60Q32 -20 30 -6Z" style="fill:#c9a090"/><path d="M-6 22l-4 50M10 22l4 50" style="stroke:#c9a090;stroke-width:4"/></g>
      <g transform="translate(240 110)"><ellipse cx="0" cy="0" rx="24" ry="40" style="fill:#333"/><ellipse cx="2" cy="6" rx="16" ry="30" style="fill:#fff"/><circle cx="0" cy="-36" r="16" style="fill:#333"/><path d="M12 -38l12 4l-12 4z" style="fill:${BEAK}"/></g>${sub('とべない とりも いる', 190)}`,
  };
  F['bdb-count'] = {
    alt: 'せかいの とりは やく 9000〜1まん しゅるい。にほんでは やく 500 しゅるいが みつかって いる',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => bird(50 + i * 44, 80 + (i % 2) * 20, 0.45, ['#6a98bd', '#c9634e', '#2e8a63', '#e5b844', '#8f83bf', '#9a7a5a'][i])).join('')}${T(160, 160, 'せかい：やく 9000〜1まん', 'tx-s')}${T(160, 184, 'にほん：やく 500', 'tx-s')}`,
  };
  F['bdb-look'] = {
    alt: 'みてみよう。こうえんの とりを みて、くちばしの かたちと あしの かずを かぞえる',
    svg: `${bird(120, 100, 1.2)}${kid(250, 70, 1.1)}${T(180, 186, 'くちばしは どんな かたち？', 'tx-s')}`,
  };

  // ---------- れきし ----------
  F['bird-history'] = {
    alt: 'とりは きょうりゅうの なかまから うまれた。きょうりゅう、しそちょう、いまの とり',
    svg: `${dino(70, 110, 0.6)}${archae(170, 110, 0.7)}${bird(270, 110, 0.7)}${A('M110 140H130')}${A('M210 140H230')}${T(160, 180, 'きょうりゅう → とり', 'tx-s')}`,
  };
  F['bdh-feather1860'] = {
    alt: '1860ねん、ドイツの いしきりばで、はね 1まいの かせきが みつかった',
    svg: `<rect x="60" y="40" width="200" height="120" rx="6" style="fill:${STONE}"/>${feather(160, 100, 0.9, 20).replace('#f5f6f8', '#c9b48a').replace('#eef1f2', '#bfa878')}${sub('はね 1まいの かせき', 190)}`,
  };
  F['bdh-archae'] = {
    alt: '1861ねん、しそちょうの かせきが みつかった。やく 1おく5せんまんねん まえ、カラスくらいの おおきさ',
    svg: `<rect x="30" y="30" width="260" height="130" rx="6" style="fill:${STONE}"/>${archae(170, 100, 1.4, '#a89060')}${sub('しそちょう：カラスくらい', 190)}`,
  };
  F['bdh-mix'] = {
    alt: 'しそちょうには はねが あるのに、くちには は、つばさの ゆびには つめ、ながい ほねの しっぽが あった',
    svg: `${archae(160, 110, 1.6)}${T(270, 60, 'は', 'tx-s')}${L('M262 64L238 80')}${T(70, 50, 'つめ', 'tx-s')}${L('M80 56L118 56')}${T(60, 160, 'ほねの しっぽ', 'tx-s')}${L('M70 150L80 122')}`,
  };
  F['bdh-dino'] = {
    alt: 'とりは、きょうりゅうの なかで にほんあしで あるく「じゅうきゃくるい」から うまれた と かんがえられて いる',
    svg: `${dino(110, 110, 1.3)}${A('M200 110H230')}${bird(270, 110, 0.7)}${T(110, 186, 'じゅうきゃくるい', 'tx-s')}`,
  };
  F['bdh-1996'] = {
    alt: '1996ねん、ちゅうごくで、はねの ような ものが ある きょうりゅう シノサウロプテリクスが はっぴょう された',
    svg: `${dino(160, 110, 1.5, true)}${T(160, 40, '1996ねん ちゅうごく', 'tx-s')}${sub('はねの ある きょうりゅう', 190)}`,
  };
  F['bdh-stripe'] = {
    alt: 'シノサウロプテリクスの しっぽは、ちゃいろと しろの しましまだった と かんがえられて いる',
    svg: `<path d="M40 100Q160 70 290 110" style="fill:none;stroke:#e09d62;stroke-width:22"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${70 + i * 40} ${88 - i * 0}v26" style="stroke:#fff;stroke-width:12"/>`).join('')}${sub('しましまの しっぽ', 170)}`,
  };
  F['bdh-survive'] = {
    alt: 'きょうりゅうの なかまの うち、とりの なかまが ほろびずに いきのこった',
    svg: `${dino(90, 110, 0.9)}${ng(90, 110, 30)}${bird(240, 110, 1)}${ok(240, 110, 50)}${sub('とりは いきのこった', 190)}`,
  };
  F['bdh-look'] = {
    alt: 'みてみよう。ハトや ニワトリの あしを みて、きょうりゅうの あしと にて いる ところを さがす',
    svg: `<path d="M80 60V140M80 140L50 170M80 140L80 175M80 140L110 170" style="stroke:#c9634e;stroke-width:6;stroke-linecap:round"/>${T(80, 190, 'とりの あし', 'tx-s')}
      <path d="M240 60V140M240 140L210 170M240 140L240 175M240 140L270 170" style="stroke:${DINO};stroke-width:10;stroke-linecap:round"/>${T(240, 190, 'きょうりゅうの あし', 'tx-s')}`,
  };
  // ---------- みがき ----------
  F['bdb-keratin'] = {
    alt: 'はねは ケラチンと いう たんぱくしつで できて いる。けものの けや、うろこと おなじ なかま',
    svg: `${feather(70, 96, 1.1, -10)}${T(70, 160, 'はね', 'tx-s')}<path d="M150 70v50M160 70v50M170 70v50" style="stroke:#6b4f3a;stroke-width:4"/>${T(160, 160, 'け', 'tx-s')}${[0, 1, 2].map(i => [0, 1].map(j => `<path d="M${226 + i * 22 + j * 11} ${80 + j * 18}q11 -14 22 0" style="fill:${DINO};stroke:#4f7a3a"/>`).join('')).join('')}${T(256, 160, 'うろこ', 'tx-s')}${sub('おなじ なかまの つくり', 192)}`,
  };
  F['bdb-940'] = {
    alt: 'はねの かずは、ハチドリで やく940ぽん、スズメの なかまで 1500〜3000ぼん、コハクチョウで 2まん5126ぽん',
    svg: `${bar(120, 46, 940 / 25126 * 160 + 4, 22, BODY, 'ハチドリ', '940')}${bar(120, 86, 3000 / 25126 * 160, 22, BODY, 'スズメ', '〜3000')}${bar(120, 126, 160, 22, '#c8d6e2', 'コハクチョウ', '25126')}${sub('はねの かず', 192)}`,
  };
  F['bdb-644'] = {
    alt: 'にほんで きろくされた とりは 644しゅ（2024ねん）',
    svg: `${bird(110, 100, 1.2)}${chip(240, 90, '644しゅ', '#d6e2ea', 40)}${T(240, 150, '2024ねん', 'tx-s')}${sub('にほんの とりは 644しゅ', 192)}`,
  };
  F['bird-words'] = {
    alt: '「とり」の かんじは、とりの すがたを かたどった じ',
    svg: `${bird(100, 100, 1.3)}${T(170, 108, '→', 'tx')}<g transform="translate(250 96) scale(3.2)">${T(0, 8, '鳥', 'tx-b')}</g>${sub('とりの かたちから できた じ', 192)}`,
  };
  F['bdw-tobu'] = {
    alt: '「とり」は 712ねんの こじきにも でて くる。「とぶ」と かんけいが ある と いう せつも',
    svg: `${bird(120, 90, 1)}${A('M60 140Q120 120 200 60')}${chip(250, 130, '712', '#e5b844', 24)}${sub('とぶ から とり？', 192)}`,
  };
  F['bdw-niwatori'] = {
    alt: '「とり」だけで ニワトリを さす ことも ある。とりにくの とり',
    svg: `<ellipse cx="110" cy="110" rx="44" ry="32" style="fill:#ffffff;stroke:#ccc"/><circle cx="146" cy="76" r="18" style="fill:#ffffff;stroke:#ccc"/><path d="M140 56q6 -10 12 0q6 -10 10 4" style="fill:#c9634e"/><path d="M162 78L174 82L162 86Z" style="fill:${BEAK}"/><circle cx="150" cy="72" r="2.5" class="coal"/>${chip(250, 96, 'とりにく', '#f3e0c8', 38)}${sub('とり＝ニワトリの ことも', 192)}`,
  };
  F['bdw-hada'] = {
    alt: 'さむい ときの とりはだは、はねを むしった とりの かわに にて いる',
    svg: `<rect x="40" y="70" width="110" height="70" rx="10" style="fill:${C.skin}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${54 + (i % 6) * 17}" cy="${88 + Math.floor(i / 6) * 30}" r="3.5" style="fill:${C.skinD}"/>`).join('')}${T(95, 160, 'とりはだ', 'tx-s')}${T(170, 110, '＝', 'tx')}<rect x="190" y="70" width="110" height="70" rx="10" style="fill:#f6e6d0"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${204 + (i % 6) * 17}" cy="${88 + Math.floor(i / 6) * 30}" r="3.5" style="fill:#d9b98a"/>`).join('')}${T(245, 160, 'とりの かわ', 'tx-s')}${sub('にて いるから とりはだ', 192)}`,
  };
  F['bdw-muscle'] = {
    alt: 'けの ねもとの りつもうきんが ちぢむと けが たって とりはだに なる',
    svg: `<rect x="30" y="100" width="260" height="70" style="fill:${C.skin}"/><path d="M30 100H290" style="stroke:${C.skinD};stroke-width:3"/><path d="M110 150L150 60" style="stroke:#6b4f3a;stroke-width:3"/><path d="M118 150Q150 140 160 110" style="fill:none;stroke:#d98080;stroke-width:6"/>${L('M164 120L220 80')}${T(250, 74, 'りつもうきん', 'tx-s')}${sub('ちぢむと けが たつ', 192)}`,
  };
  F['bdw-english'] = {
    alt: 'えいごの バードは、もとは ひなや わかい とりの こと',
    svg: `<path d="M60 130Q100 100 140 130Z" style="fill:#c9a06a"/>${bird(100, 104, 0.6, '#e5b844', { wing: false })}${T(100, 160, 'ブリッド（ひな）', 'tx-s')}${T(170, 110, '→', 'tx')}${bird(240, 96, 1)}${T(240, 160, 'バード', 'tx-s')}${sub('もとは 「ひな」', 192)}`,
  };
  F['bdw-look'] = {
    alt: 'みてみよう。「とり」の じを おおきく かいて、あたまや あしを さがす',
    svg: `<rect x="50" y="30" width="130" height="140" rx="6" style="fill:#ffffff;stroke:${C.gray}"/><g transform="translate(115 96) scale(3.6)">${T(0, 8, '鳥', 'tx-b')}</g>${kid(250, 90, 0.85)}${sub('じの なかの とりを さがそう', 192)}`,
  };
  F['bdh-meyer'] = {
    alt: '1861ねん、マイヤーが はねの かせきに アーケオプテリクスと なまえを つけた',
    svg: `<rect x="40" y="50" width="120" height="100" rx="6" style="fill:#e8dcc4;stroke:#b0835a;stroke-width:2"/>${feather(100, 100, 1.4, -30)}${T(240, 90, '1861ねん', 'tx-b')}${T(240, 120, 'なまえが ついた', 'tx-s')}${sub('アーケオプテリクス', 186)}`,
  };
  F['bdh-lizard'] = {
    alt: 'むかしは、きょうりゅうは おおきく した トカゲの ように かんがえられて いた',
    svg: `<path d="M40 130Q90 100 150 110Q210 105 240 120Q290 125 300 140Q250 140 220 135Q160 150 100 145Q60 145 40 130Z" style="fill:#8bb070"/><circle cx="270" cy="128" r="3" style="fill:#333"/>${[80, 130, 180, 230].map(x => `<path d="M${x} 142v22" style="stroke:#6a8a50;stroke-width:6"/>`).join('')}${T(160, 70, 'おおきな トカゲ？', 'tx-b')}${sub('むかしの かんがえ', 192)}`,
  };
})();
