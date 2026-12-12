// あせ（きほん sab-・におい ssm-・どうぶつ san-・れきし swk-）の絵。部品は figures-kit2.js。（でる しくみは figures-sweat.js）
// 色の約束：あせ＝みずいろ、しお＝しろい つぶ、ばいきん＝みどり、ひふ＝はだいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, bar, drop, bug, sun, ok, ng } = window.AHA_KIT2;
  const SWEAT = '#8fc6e0', SKIN = '#f3d9c2', SKIND = '#e2b896', SALT = '#ffffff', GERM = '#7bb07a', HAIR = '#4a3b30', CREAM = '#f4efe2';
  const sweatDrop = (x, y, s = 1) => drop(x, y, s, SWEAT);
  const skinBlock = (y = 120) => `<rect x="20" y="${y}" width="280" height="50" style="fill:${SKIN}"/><path d="M20 ${y}H300" style="stroke:${SKIND};stroke-width:3"/>`;
  const germ = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="8" style="fill:${GERM}"/><path d="M-10 0H-6M6 0H10M0 -10V-6M0 6V10" style="stroke:${GERM};stroke-width:2"/><circle cx="-2" cy="-2" r="1.5" style="fill:#2e5a2d"/><circle cx="3" cy="-2" r="1.5" style="fill:#2e5a2d"/></g>`;
  const dog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="20" style="fill:#c9a06a"/><circle cx="44" cy="-16" r="18" style="fill:#c9a06a"/><path d="M36 -30L30 -46L46 -34Z" style="fill:#8a6a3a"/><circle cx="50" cy="-20" r="2.5" style="fill:#333"/><path d="M56 -8Q66 4 60 12" style="fill:#e07a7a"/><path d="M-30 18V40M-12 18V40M14 18V40M30 18V40" style="stroke:#c9a06a;stroke-width:7"/><path d="M-40 -6Q-56 -20 -50 -30" style="fill:none;stroke:#c9a06a;stroke-width:6"/></g>`;
  const horse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="22" style="fill:#8a5a3a"/><path d="M34 -10L54 -46L72 -40L56 -6Z" style="fill:#8a5a3a"/><circle cx="62" cy="-38" r="2.5" style="fill:#222"/><path d="M-34 18V48M-16 18V48M18 18V48M34 18V48" style="stroke:#8a5a3a;stroke-width:8"/><path d="M-46 -4Q-62 10 -56 30" style="fill:none;stroke:#4a3020;stroke-width:6"/></g>`;
  const cat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="16" style="fill:#9a9a9a"/><circle cx="32" cy="-14" r="14" style="fill:#9a9a9a"/><path d="M24 -24L26 -38L34 -28ZM36 -26L42 -38L44 -24Z" style="fill:#9a9a9a"/><circle cx="36" cy="-16" r="2" style="fill:#333"/><path d="M-24 14V30M-8 14V30M10 14V30M22 14V30" style="stroke:#9a9a9a;stroke-width:5"/><path d="M-30 -4Q-48 -14 -42 -30" style="fill:none;stroke:#9a9a9a;stroke-width:5"/></g>`;

  // ---------- きほん ----------
  F['sweat-basics'] = {
    alt: 'あせは ほとんどが みず。のこりは ナトリウムや えんそ など、しおの なかまが おおい',
    svg: `${sweatDrop(110, 100, 6)}${T(110, 112, 'みず', 'tx')}${T(110, 170, 'ほとんど みず', 'tx-s')}${chip(240, 90, 'しお', '#eef1f2', 34)}${T(240, 150, 'のこりは しおの なかま', 'tx-s')}${sub('あせの なかみ', 194)}`,
  };
  F['sab-99'] = {
    alt: 'からだを ひやす あせは、やく 99パーセントが みず',
    svg: `<rect x="60" y="60" width="200" height="40" rx="6" style="fill:#eef1f2"/><rect x="60" y="60" width="198" height="40" rx="6" style="fill:${SWEAT}"/>${T(160, 86, 'みず 99パーセント', 'tx-s')}<path d="M258 56V104" style="stroke:#888;stroke-width:2"/>${T(270, 130, 'のこり', 'tx-s')}${sub('ほとんどが みず', 192)}`,
  };
  F['sab-two'] = {
    alt: 'あせを だす ところ（かんせん）は 2しゅるい。エクリンかんせんは からだじゅう、アポクリンかんせんは わきの したなど',
    svg: `${kid(90, 40, 1.2)}${[[70, 80], [110, 80], [76, 120], [104, 120], [90, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:${SWEAT}"/>`).join('')}${T(90, 192, 'エクリン：からだじゅう', 'tx-s')}${kid(236, 40, 1.2)}<circle cx="212" cy="82" r="7" style="fill:#c9a06a"/><circle cx="260" cy="82" r="7" style="fill:#c9a06a"/>${T(236, 192, 'アポクリン：わき など', 'tx-s')}`,
  };
  F['sab-three'] = {
    alt: 'あせには 3しゅるい ある。あつい ときの あせ、きんちょうした ときの あせ、からい ものを たべた ときの あせ',
    svg: `${sun(56, 70, 20)}${T(56, 130, 'あつい', 'tx-s')}${chip(160, 70, 'どきどき', '#f6e2a8', 30)}${T(160, 130, 'きんちょう', 'tx-s')}<path d="M250 50Q270 60 262 96L250 96Q240 70 250 50Z" style="fill:#d9442e"/>${T(260, 130, 'からい', 'tx-s')}${sub('あせの でる わけは 3つ', 180)}`,
  };
  F['sab-active'] = {
    alt: 'あつさで よく はたらく かんせんの かずは、うまれて 1〜2ねんの あいだに あつい ところで くらしたかで きまる',
    svg: `${sun(60, 50, 18)}<rect x="30" y="80" width="120" height="70" rx="12" style="fill:#fbe3d0"/>${kid(90, 86, 0.6)}${A('M160 116H200')}${chip(250, 116, 'かんせん', SWEAT, 38)}${sub('あかちゃんの ころに きまる', 192)}`,
  };
  F['sab-look'] = {
    alt: 'みてみよう。あそんで あせを かいたら、おでこを ゆびで さわって しっとり して いるか たしかめる',
    svg: `${kid(110, 50, 1.2)}${sweatDrop(132, 80, 1.6)}${chip(240, 90, 'しっとり？', '#eef1f2', 44)}${sub('おでこを さわって みよう', 192)}`,
  };

  // ---------- におい ----------
  F['sweat-smell'] = {
    alt: 'あせ そのものは においが しない。ひふの ばいきんが あせを わけると においが でる',
    svg: `${skinBlock(130)}${sweatDrop(90, 110, 1.6)}${T(90, 80, 'においなし', 'tx-s')}${A('M120 110H170')}${germ(200, 110)}${germ(224, 100, 0.8)}<path d="M240 70q8 -10 0 -20t0 -20M260 74q8 -10 0 -20t0 -20" style="fill:none;stroke:#b5a24a;stroke-width:3"/>${sub('ばいきんで においが でる', 192)}`,
  };
  F['ssm-germ'] = {
    alt: 'ひふの うえには ばいきんが すんで いて、あせを わけて においの もとを つくる',
    svg: `${skinBlock(120)}${germ(60, 110)}${germ(110, 104, 0.9)}${germ(170, 112)}${germ(230, 106, 0.9)}${germ(270, 112)}${sweatDrop(140, 100, 1.4)}${sub('ひふの ばいきん', 192)}`,
  };
  F['ssm-eccrine'] = {
    alt: 'エクリンかんせんの あせは さらさらした みずのような あせで、からだを ひやす',
    svg: `${skinBlock(120)}${sweatDrop(100, 100, 1.6)}${sweatDrop(160, 104, 1.4)}${sweatDrop(220, 100, 1.6)}${T(160, 60, 'さらさら', 'tx')}${sub('エクリンの あせ', 192)}`,
  };
  F['ssm-apocrine'] = {
    alt: 'アポクリンかんせんの あせは ねばねば していて、あぶらや たんぱくしつが おおく、けあなに でる',
    svg: `${skinBlock(120)}<path d="M160 170V70" style="stroke:${HAIR};stroke-width:3"/><ellipse cx="160" cy="116" rx="18" ry="10" style="fill:#e8d9a8"/>${T(160, 50, 'ねばねば', 'tx')}${T(250, 100, 'けあなに でる', 'tx-s')}${sub('アポクリンの あせ', 192)}`,
  };
  F['ssm-nervous'] = {
    alt: 'アポクリンかんせんは、しんぱいや きんちょうの ときに あせを だす',
    svg: `${kid(120, 50, 1.2)}<path d="M150 70q10 -6 16 0M156 86q10 -6 16 0" style="fill:none;stroke:#888;stroke-width:2"/>${sweatDrop(100, 96, 1.2)}${chip(240, 90, 'どきどき', '#f6e2a8', 36)}${sub('きんちょうの あせ', 192)}`,
  };
  F['ssm-look'] = {
    alt: 'みてみよう。あせを かいたら、はやめに ふいたり きがえたり して、においが どう かわるか たしかめる',
    svg: `${kid(100, 50, 1.2)}<rect x="190" y="70" width="80" height="60" rx="8" style="fill:#e6eef0"/><path d="M200 90H260M200 104H250" style="stroke:#9ab;stroke-width:2"/>${T(230, 150, 'タオル', 'tx-s')}${sub('ふいて みよう', 192)}`,
  };

  // ---------- どうぶつ ----------
  F['sweat-animals'] = {
    alt: 'みぢかな どうぶつで あせを かけるのは ウマくらい。イヌや ネコは あせを かけない',
    svg: `${horse(70, 100, 0.9)}${sweatDrop(60, 70, 1.2)}${ok(70, 30, 12)}${T(76, 170, 'ウマ', 'tx-s')}${dog(190, 110, 0.6)}${ng(200, 50, 10)}${T(200, 170, 'イヌ', 'tx-s')}${cat(270, 116, 0.6)}${ng(276, 60, 10)}${T(276, 170, 'ネコ', 'tx-s')}${sub('あせを かける どうぶつは？', 194)}`,
  };
  F['san-horse'] = {
    alt: 'ウマは ひとのように あせを かいて、からだを ひやす',
    svg: `${horse(150, 100, 1.4)}${sweatDrop(130, 80, 1.4)}${sweatDrop(160, 76, 1.2)}${sweatDrop(110, 90, 1.2)}${sub('ウマは あせを かく', 192)}`,
  };
  F['san-pant'] = {
    alt: 'イヌは したを だして はあはあ いきを する（パンティング）。いきの とおりみちから みずが じょうはつして ねつを にがす',
    svg: `${dog(130, 110, 1.2)}<path d="M220 80q14 -6 28 0M222 96q14 -6 28 0M220 112q14 -6 28 0" style="fill:none;stroke:${SWEAT};stroke-width:3"/>${T(270, 70, 'はあはあ', 'tx-s')}${sub('いきで ねつを にがす', 192)}`,
  };
  F['san-cat'] = {
    alt: 'ネコも あせが かけないので、あついと パンティングで ねつを にがす',
    svg: `${cat(140, 110, 1.6)}<path d="M220 80q14 -6 28 0M222 96q14 -6 28 0" style="fill:none;stroke:${SWEAT};stroke-width:3"/>${sub('ネコも あせが かけない', 192)}`,
  };
  F['san-human'] = {
    alt: 'ひとは からだじゅうに あせを かいて、あせが じょうはつする ときに ねつを にがす',
    svg: `${kid(100, 40, 1.3)}${sweatDrop(80, 80, 1.2)}${sweatDrop(124, 96, 1.2)}${sweatDrop(96, 130, 1.2)}<path d="M160 70q8 -10 0 -20t0 -20M180 74q8 -10 0 -20t0 -20" style="fill:none;stroke:#bbb;stroke-width:3"/>${T(240, 100, 'からだじゅうで', 'tx-s')}${T(240, 120, 'ひやす', 'tx-s')}${sub('ひとは あせで ひやす', 192)}`,
  };
  F['san-look'] = {
    alt: 'みてみよう。あつい ひに、イヌが したを だして はあはあ して いるか みてみる',
    svg: `${dog(120, 110, 1)}${kid(260, 90, 0.9)}${sub('はあはあ して いるかな', 192)}`,
  };

  // ---------- れきし ----------
  F['sweat-history'] = {
    alt: 'くの やすしは、ひとの あせを せかいで はじめて ほんかくてきに しらべた',
    svg: `${adult(90, 50, 1.1)}<rect x="160" y="60" width="120" height="90" rx="4" style="fill:${CREAM};stroke:#a89c86;stroke-width:2"/>${sweatDrop(220, 100, 2)}${sub('あせを しらべた くの やすし', 192)}`,
  };
  F['swk-nagoya'] = {
    alt: '1937ねんから 18ねんかん、なごやの だいがくで せいりがくの せんせいを した',
    svg: `<path d="M60 160V90L160 50L260 90V160Z" style="fill:#e8e2d6;stroke:#a89c86;stroke-width:2"/><rect x="140" y="110" width="40" height="50" style="fill:#c8bfae"/>${T(160, 84, 'なごや', 'tx-s')}${sub('1937ねんから 18ねんかん', 192)}`,
  };
  F['swk-book'] = {
    alt: 'わかった ことを えいごの ぶあつい ほんに まとめた。いまでも からだの おんどを しらべる ひとの おてほん',
    svg: `<rect x="100" y="60" width="120" height="90" rx="4" style="fill:#6a98bd"/><rect x="108" y="66" width="104" height="78" style="fill:none;stroke:#ffffff;stroke-width:2"/>${T(160, 110, 'あせ', 'tx')}<rect x="220" y="64" width="10" height="86" style="fill:#4f6d8a"/>${sub('ぶあつい ほんに まとめた', 192)}`,
  };
  F['swk-medal'] = {
    alt: '1963ねんに ぶんかくんしょうを うけた。ノーベルしょうにも 3ど すいせんされた',
    svg: `<circle cx="100" cy="96" r="34" style="fill:#e5b844"/><circle cx="100" cy="96" r="22" style="fill:none;stroke:#ffffff;stroke-width:3"/>${T(100, 160, '1963ねん', 'tx-s')}${chip(230, 96, '3ど', '#e6eef0', 34)}${T(230, 160, 'すいせん', 'tx-s')}${sub('みとめられた けんきゅう', 192)}`,
  };
  F['swk-look'] = {
    alt: 'みてみよう。うんどうの まえと あとで、からだの どこに あせを かいたか くらべる',
    svg: `${kid(90, 50, 1.1)}${A('M140 100H180')}${kid(230, 50, 1.1)}${sweatDrop(214, 92, 1.2)}${sweatDrop(246, 110, 1.2)}${sub('まえと あとで くらべよう', 192)}`,
  };

  // ---------- みがきで たした え ----------
  F['sab-kids'] = {
    alt: 'あかちゃんや ちいさな こどもは あせを だす はたらきが まだ じゅうぶんで ない。おとしよりは あせを かきにくい',
    svg: `${kid(80, 60, 0.9)}${T(80, 170, 'こども：まだ そだちちゅう', 'tx-s')}${adult(240, 40, 0.9, { shirt: '#9aa5a9' })}${T(240, 170, 'おとしより：かきにくい', 'tx-s')}${sub('あつい ひは とくに きを つける', 194)}`,
  };
  F['ssm-teen'] = {
    alt: 'わきの アポクリンかんせんは、しそんきの ころから はたらきだす。においの もとは、ばいきんが あせを わけて できる もの',
    svg: `${chip(80, 90, 'しそんき から', CREAM, 44)}${A('M128 90H164')}${bug(196, 80, 1.6, GERM)}${bug(214, 104, 1.4, GERM)}${A('M236 90H262')}${T(286, 96, 'におい', 'tx-s')}${sub('ばいきんが わけて におう', 180)}`,
  };
  F['ssm-garlic'] = {
    alt: 'ニンニクや こうしんりょうを たべると、さらさらの あせも におう ことが ある。あしの においは あしの うらの あせを ばいきんが わけた もの',
    svg: `<ellipse cx="90" cy="96" rx="34" ry="30" style="fill:#f4f1e6;stroke:#c9c2a8;stroke-width:2"/><path d="M90 66V54" style="stroke:#9aa56a;stroke-width:4"/>${T(90, 150, 'ニンニク', 'tx-s')}<path d="M200 60h40q20 0 20 30v50h-60z" style="fill:${SKIN}"/>${bug(230, 150, 1.2, GERM)}${T(230, 186, 'あしの うら', 'tx-s')}`,
  };
  F['san-paw'] = {
    alt: 'イヌも あしの うらの にくきゅうには あせを だす ところが ある。でも からだを ひやすのは おもに はあはあ',
    svg: `<ellipse cx="120" cy="110" rx="40" ry="34" style="fill:#5a4a3a"/>${[[80, 60], [110, 50], [140, 50], [170, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="14" style="fill:#5a4a3a"/>`).join('')}${drop(120, 160, 1.2, SWEAT)}${T(240, 96, 'にくきゅうに', 'tx-s')}${T(240, 120, 'すこし', 'tx-s')}${sub('ひやすのは おもに はあはあ', 192)}`,
  };
  F['san-lather'] = {
    alt: 'ウマの あせは あわだつ。ラセリンと いう たんぱくしつが、あせを けに なじませて かわきやすく する',
    svg: `<rect x="40" y="70" width="180" height="70" rx="30" style="fill:#a0724a"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${60 + i * 16}" cy="${78 + (i % 3) * 6}" r="${5 + (i % 2) * 3}" style="fill:#ffffff;stroke:#ddd"/>`).join('')}${T(270, 96, 'あわ', 'tx')}${sub('ラセリンで あわだつ', 186)}`,
  };
  F['swk-measure'] = {
    alt: 'くのは、ひふに セルロイドの さらを あて、でてくる あせを くすりに すわせて 5ふんごとに おもさを はかった',
    svg: `${skinBlock(130)}<path d="M100 130Q160 80 220 130" style="fill:#e6eef0;stroke:#9aa;stroke-width:2"/>${A('M160 100V60')}<rect x="130" y="30" width="60" height="30" rx="4" style="fill:${CREAM};stroke:#a89c86"/>${T(250, 50, '5ふんごと', 'tx-s')}${sub('あせの りょうを はかりつづける', 192)}`,
  };
  F['swk-1936'] = {
    alt: '1936ねん、くのは ノーベルしょうに すいせん された',
    svg: `<circle cx="110" cy="96" r="44" style="fill:#e5b844"/><circle cx="110" cy="96" r="30" style="fill:none;stroke:#c99a2e;stroke-width:3"/>${T(230, 90, '1936ねん', 'tx')}${T(230, 120, 'すいせん', 'tx-s')}`,
  };

  // ---------- ことば ----------
  F['sweat-words'] = {
    alt: '「汗」の じは、みず（さんずい）と おとを あらわす「干」で できて いる。からだから でる みず',
    svg: `${T(110, 110, '氵', 'tx-b')}${T(160, 110, '＋', 'tx')}${T(210, 110, '干', 'tx-b')}${sweatDrop(110, 50, 2)}${T(210, 150, 'おと「カン」', 'tx-s')}${sub('からだから でる みず', 186)}`,
  };
  F['skw-liquid'] = {
    alt: 'むかしの ちゅうごくの じてんでは、はなの みずは「洟」、くちの みずは「唾」、からだの みずが「汗」',
    svg: `${chip(70, 90, 'はな', CREAM, 32)}${chip(160, 90, 'くち', CREAM, 32)}${chip(250, 90, 'からだ', '#d6ecf5', 32)}${T(70, 150, 'はなみず', 'tx-s')}${T(160, 150, 'つば', 'tx-s')}${T(250, 150, 'あせ', 'tx-s')}`,
  };
  F['skw-glass'] = {
    alt: 'つめたい コップの そとに みずの つぶが つくのも「コップが あせを かく」と いう',
    svg: `<path d="M120 50H200L190 160H130Z" style="fill:#e6f2f8;stroke:#9ab;stroke-width:2"/>${[0, 1, 2, 3, 4].map(i => sweatDrop(132 + i * 14, 80 + (i % 2) * 30, 0.8)).join('')}${sub('コップが あせを かく', 186)}`,
  };
  F['skw-hand'] = {
    alt: '「てに あせを にぎる」は、どきどきして てのひらに あせが でる ようす',
    svg: `<path d="M110 150V80q0-14 12-14t12 14V60q0-14 12-14t12 14v10q0-14 12-14t12 14v80z" style="fill:${SKIN}"/>${sweatDrop(150, 120, 1.2)}${sweatDrop(170, 104, 1)}${T(250, 96, 'どきどき', 'tx')}${sub('てに あせを にぎる', 186)}`,
  };
  F['skw-breathe'] = {
    alt: 'えいごの パースピレーションは、ラテンごで「とおして いきを する」。ひふを とおして みずが でる こと',
    svg: `${skinBlock(110)}${[80, 140, 200, 260].map(x => `<path d="M${x} 108q-6 -16 0 -32t0 -32" style="fill:none;stroke:${SWEAT};stroke-width:3"/>`).join('')}${sub('ひふで いきを する？', 192)}`,
  };
  F['skw-look'] = {
    alt: 'みてみよう。つめたい のみものの コップが「あせを かく」ようすを みる',
    svg: `${kid(80, 50, 1.1)}<path d="M180 70H240L232 160H188Z" style="fill:#e6f2f8;stroke:#9ab;stroke-width:2"/>${sweatDrop(200, 110, 0.9)}${sweatDrop(222, 130, 0.9)}${sub('コップの あせを さがそう', 192)}`,
  };
})();
