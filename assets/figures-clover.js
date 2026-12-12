// クローバー（きほん cvb-・はな cvf-・ねっこ cvr-・れきし cvh-）の絵。部品は figures-kit2.js。（よつばは figures の cl-）
// 色の約束：は＝みどり、はな＝しろ、ねりゅう＝ピンクの つぶ、ちっそ＝あおい つぶ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, chip, drop, sun, bar, ok, ng, flow } = window.AHA_KIT2;
  const LEAF = '#5d9a4e', LEAFL = '#d9ead0', STEM = '#6f8f4a', NOD = '#e8a3ac', NIT = '#6a98bd', SOIL = '#b0835a';
  // みつば（うえから）
  const trefoil = (x, y, r = 14, n = 3) => `<g transform="translate(${x} ${y})">${Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i})"><path d="M0 0C${-r} ${-r * 0.6} ${-r * 0.9} ${-r * 2} 0 ${-r * 1.6}C${r * 0.9} ${-r * 2} ${r} ${-r * 0.6} 0 0Z" style="fill:${LEAF}"/><path d="M${-r * 0.4} ${-r}Q0 ${-r * 0.7} ${r * 0.4} ${-r}" style="fill:none;stroke:${LEAFL};stroke-width:1.5"/></g>`).join('')}</g>`;
  // しろい まるい はな
  const ball = (x, y, r = 16) => `<g transform="translate(${x} ${y})"><circle r="${r}" style="fill:#f7f5ee"/>${Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, rr = r * 0.25 * Math.sqrt(i + 1); return `<path d="M${rr * Math.cos(a)} ${rr * Math.sin(a)}l-3 -5l6 0z" style="fill:#ffffff;stroke:#dcd8cc;stroke-width:1"/>`; }).join('')}</g>`;
  const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 40Q0 30 60 40" style="fill:none;stroke:${STEM};stroke-width:4"/>${[-40, 0, 40].map(t => `<path d="M${t} 38V${10 + Math.abs(t) * 0.2}" style="stroke:${STEM};stroke-width:3"/>${trefoil(t, 10 + Math.abs(t) * 0.2, 9)}`).join('')}<path d="M20 38V-30" style="stroke:${STEM};stroke-width:3"/>${ball(20, -36, 14)}${[-40, 0, 40].map(t => `<path d="M${t} 40l-4 10M${t} 40l4 10" style="stroke:#c9b48a;stroke-width:2"/>`).join('')}</g>`;
  const bee = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="12" ry="8" style="fill:${C.yellow}"/><path d="M-4 -8V8M3 -8V8" style="stroke:#3a3a3a;stroke-width:3"/><ellipse cx="-2" cy="-10" rx="7" ry="5" style="fill:#e6eef0;opacity:.9"/><circle cx="12" cy="0" r="4" style="fill:#3a3a3a"/></g>`;

  // ---------- きほん ----------
  F['clover-basics'] = {
    alt: 'クローバーは シロツメクサとも いう。はは 3まい、しろい まるい はなが さく。じめんを はう くきの ふしから ねを だす',
    svg: `${plant(160, 96, 1.5)}${sub('シロツメクサ', 192)}`,
  };
  F['cvb-leaf'] = {
    alt: 'はは ながい えの さきに 3まいの ちいさな は。まんなかに しろっぽい もようが ある ことが おおい',
    svg: `${trefoil(160, 110, 34)}${T(260, 60, '3まい', 'tx')}${sub('ながい えの さきに 3まい', 192)}`,
  };
  F['cvb-creep'] = {
    alt: 'くきは じめんを はって のび、ふしから ねを だす',
    svg: `<rect x="20" y="130" width="280" height="60" style="fill:#e9d9bf"/><path d="M30 128Q160 118 290 128" style="fill:none;stroke:${STEM};stroke-width:5"/>${[70, 150, 230].map(t => `<path d="M${t} 126l-6 20M${t} 126l0 24M${t} 126l6 20" style="stroke:#c9b48a;stroke-width:2"/><path d="M${t} 124V90" style="stroke:${STEM};stroke-width:3"/>${trefoil(t, 88, 10)}`).join('')}${sub('じめんを はう', 192)}`,
  };
  F['cvb-size'] = {
    alt: 'せの たかさは 20〜30センチ。はなは 5〜9がつに さく',
    svg: `${plant(110, 110, 1.4)}${T(240, 80, '20〜30センチ', 'tx-s')}${T(240, 120, '5〜9がつ', 'tx-s')}`,
  };
  F['cvb-grass'] = {
    alt: 'クローバーは ぼくそう（うしや うまの えさ）に つかわれる',
    svg: `<g transform="translate(110 96)"><ellipse rx="50" ry="28" style="fill:#f4efe6"/><circle cx="-14" cy="-6" r="10" style="fill:#3a3a3a"/><circle cx="18" cy="8" r="8" style="fill:#3a3a3a"/><ellipse cx="54" cy="10" rx="18" ry="14" style="fill:#f4efe6"/><rect x="-40" y="20" width="10" height="30" style="fill:#f4efe6"/><rect x="26" y="20" width="10" height="30" style="fill:#f4efe6"/></g>${plant(240, 120, 0.9)}${sub('ぼくそうに なる', 192)}`,
  };
  F['cvb-look'] = {
    alt: 'みてみよう。こうえんの クローバーを そっと ひっぱって、くきが はって いる ようすを みる',
    svg: `${plant(120, 110, 1.3)}${kid(250, 70, 0.9)}${sub('くきの のびかたを みよう', 192)}`,
  };

  // ---------- はな ----------
  F['clover-flower'] = {
    alt: 'まるい はなは、チョウの ような かたちの ちいさな はなが 20〜50こ あつまった もの',
    svg: `${ball(110, 96, 46)}${A('M170 96H210')}<g transform="translate(250 96) scale(2)"><path d="M0 -10Q10 -12 8 0Q4 8 0 10Q-4 8 -8 0Q-10 -12 0 -10Z" style="fill:#ffffff;stroke:#dcd8cc"/></g>${T(250, 150, '1こ やく 1センチ', 'tx-s')}`,
  };
  F['cvf-count'] = {
    alt: 'ひとつの まるい はなに、ちいさな はなが 20〜50こ',
    svg: `${ball(110, 96, 50)}${T(240, 96, '20〜50こ', 'tx')}`,
  };
  F['cvf-bee'] = {
    alt: 'ミツバチや マルハナバチが みつを すいに くる。はちみつの だいじな みつの もとに なる',
    svg: `${ball(130, 110, 36)}${bee(170, 70, 1.4)}${bee(80, 60, 1)}${sub('ハチが くる', 192)}`,
  };
  F['cvf-animals'] = {
    alt: 'うさぎや しかが はや はなを たべ、とりが たねを たべる',
    svg: `<g transform="translate(90 110)"><ellipse rx="30" ry="22" style="fill:#c9b5a0"/><circle cx="26" cy="-14" r="14" style="fill:#c9b5a0"/><ellipse cx="22" cy="-38" rx="5" ry="14" style="fill:#c9b5a0"/><ellipse cx="32" cy="-38" rx="5" ry="14" style="fill:#c9b5a0"/></g>${plant(220, 120, 0.9)}${sub('どうぶつの たべものにも', 192)}`,
  };
  F['cvf-look'] = {
    alt: 'みてみよう。シロツメクサの はなを ひとつ とって、ちいさな はなを かぞえる',
    svg: `${ball(110, 96, 40)}${T(240, 96, 'いくつ？', 'tx')}${sub('ちいさな はなを かぞえよう', 192)}`,
  };

  // ---------- ねっこ ----------
  F['clover-roots'] = {
    alt: 'クローバーの ねっこには、つぶつぶの「こんりゅう」が ある。くうきの ちっそを しょくぶつが つかえる かたちに かえる',
    svg: `<rect x="20" y="70" width="280" height="120" style="fill:#e9d9bf"/>${trefoil(160, 50, 14)}<path d="M160 70V170M160 100L120 140M160 110L200 150M160 140L140 175" style="fill:none;stroke:#c9b48a;stroke-width:3"/>${[[128, 132], [194, 144], [144, 168], [160, 126]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" style="fill:${NOD}"/>`).join('')}${T(250, 120, 'こんりゅう', 'tx-s')}${L('M226 116L200 144')}`,
  };
  F['cvr-air'] = {
    alt: 'くうきの なかの ちっそを、こんりゅうで しょくぶつが つかえる かたちに かえる',
    svg: `${[60, 90, 120].map(a => `<circle cx="${a}" cy="50" r="7" style="fill:${NIT}"/>`).join('')}${T(90, 30, 'くうきの ちっそ', 'tx-s')}${A('M100 70L150 120')}<circle cx="170" cy="130" r="20" style="fill:${NOD}"/>${A('M196 130H236')}${T(270, 134, 'えいよう', 'tx-s')}`,
  };
  F['cvr-legume'] = {
    alt: 'クローバーは マメの なかま。マメの なかまの ねっこには こんりゅうが ある',
    svg: `${trefoil(90, 90, 22)}${T(90, 160, 'クローバー', 'tx-s')}<g transform="translate(230 90)"><path d="M-30 0Q0 -30 30 0Q0 20 -30 0Z" style="fill:${LEAF}"/>${[-14, 0, 14].map(t => `<circle cx="${t}" cy="-2" r="6" style="fill:#a8d08d"/>`).join('')}</g>${T(230, 160, 'マメ', 'tx-s')}${sub('おなじ なかま', 192)}`,
  };
  F['cvr-soil'] = {
    alt: 'クローバーを はたけに うめて こやしに する（りょくひ）。つちの ちっそが ふえる',
    svg: `<rect x="20" y="100" width="280" height="90" style="fill:${SOIL}"/>${[60, 120, 180, 240].map(t => trefoil(t, 130, 8)).join('')}${[80, 150, 210].map(a => `<circle cx="${a}" cy="166" r="6" style="fill:${NIT}"/>`).join('')}${T(160, 70, 'こやしに なる', 'tx')}`,
  };
  F['cvr-look'] = {
    alt: 'みてみよう。おとなと クローバーを ねっこごと ほって、ねっこの つぶつぶを さがす',
    svg: `${clover0()}${kid(250, 70, 0.9)}${sub('ねっこの つぶを さがそう', 192)}`,
  };
  function clover0() { return `<rect x="30" y="100" width="170" height="80" style="fill:#e9d9bf"/>${trefoil(110, 70, 14)}<path d="M110 90V170M110 120L80 150M110 130L140 160" style="fill:none;stroke:#c9b48a;stroke-width:3"/>${[[86, 146], [136, 156], [110, 160]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" style="fill:${NOD}"/>`).join('')}`; }

  // ---------- れきし ----------
  F['clover-history'] = {
    alt: 'えどじだい、オランダの ひとが ガラスの どうぐを はこに つめる ときに、シロツメクサを つめものに した。だから「しろつめくさ」',
    svg: `<rect x="60" y="60" width="140" height="100" rx="4" style="fill:#d9b98a;stroke:#8a6a4a;stroke-width:2"/>${[90, 130, 170].map(a => `<path d="M${a - 10} 140V90Q${a} 70 ${a + 10} 90V140Z" style="fill:#e6eef0;stroke:${C.gray}"/>`).join('')}${[70, 110, 150, 190].map(a => `<path d="M${a} 150q6 -10 12 0" style="fill:none;stroke:#b3c79a;stroke-width:3"/>`).join('')}${T(260, 110, 'つめもの', 'tx-s')}${sub('しろ ＋ つめ ＋ くさ', 192)}`,
  };
  F['cvh-name'] = {
    alt: 'しろい はなの、つめものに した くさ ＝ シロツメクサ',
    svg: `${chip(70, 90, 'しろ', '#f7f5ee', 30)}${chip(160, 90, 'つめ', '#d9b98a', 30)}${chip(250, 90, 'くさ', '#d9ead0', 30)}${sub('なまえの もと', 180)}`,
  };
  F['cvh-1846'] = {
    alt: '1846ねん、オランダからの おくりものの つめものとして、はじめて にほんに はいった',
    svg: `<path d="M40 130H180L160 160H60Z" style="fill:#8a6a4a"/><path d="M110 130V50L160 110Z" style="fill:#f4efe6"/><rect x="200" y="90" width="80" height="60" rx="4" style="fill:#d9b98a"/><path d="M200 110H280M240 90V150" style="stroke:${C.red};stroke-width:4"/>${sub('1846ねん オランダから', 192)}`,
  };
  F['cvh-later'] = {
    alt: 'そのあと、ぼくそうや こやしに する ために なんども ゆにゅうされ、にほんじゅうに ひろがった',
    svg: `${plant(70, 120, 0.8)}${plant(160, 110, 0.8)}${plant(250, 120, 0.8)}${sub('にほんじゅうに ひろがった', 192)}`,
  };
  F['cvh-dutch'] = {
    alt: 'えいごでも「ダッチ クローバー（オランダの クローバー）」と いう よびかたが ある',
    svg: `<rect x="60" y="60" width="80" height="60" style="fill:#ffffff;stroke:${C.gray}"/><rect x="60" y="60" width="80" height="20" style="fill:#c9634e"/><rect x="60" y="100" width="80" height="20" style="fill:#3b5ea8"/>${trefoil(230, 96, 18)}${sub('ダッチ クローバー', 186)}`,
  };
  F['cvh-look'] = {
    alt: 'みてみよう。シロツメクサの はなで はなかんむりを つくって、なまえの ゆらいを はなして みる',
    svg: `<ellipse cx="160" cy="100" rx="90" ry="36" style="fill:none;stroke:${STEM};stroke-width:6"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return ball(160 + 90 * Math.cos(a), 100 + 36 * Math.sin(a), 12); }).join('')}${sub('はなかんむりを つくろう', 186)}`,
  };

  // ---------- みがきで たした え ----------
  F['cvb-mark'] = {
    alt: 'クローバーは なんねんも いきる。たねと、じめんを はう くきの りょうほうで ふえる',
    svg: `${plant(110, 100, 1.1)}${A('M184 120H224')}${plant(260, 100, 0.7)}${T(110, 170, 'はう くき', 'tx-s')}${T(260, 170, 'たね', 'tx-s')}${sub('2つの やりかたで ふえる', 192)}`,
  };
  F['cvb-repens'] = {
    alt: 'がくめいの「レペンス」は「じめんを はう」と いう いみ',
    svg: `<rect x="20" y="130" width="280" height="10" style="fill:${SOIL}"/><path d="M40 126Q160 112 280 126" style="fill:none;stroke:${STEM};stroke-width:5"/>${[80, 160, 240].map(x => trefoil(x, 100, 10)).join('')}${T(160, 50, 'レペンス＝はう', 'tx')}${sub('なまえにも「はう」', 186)}`,
  };
  F['cvf-droop'] = {
    alt: 'わかい はなは うえを むいて しろい。じゅふんが おわった はなは ちゃいろに なって したを むく。ハチは まだの はなへ いく',
    svg: `<circle cx="160" cy="96" r="50" style="fill:#f7f5ee"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${120 + i * 11} ${120}l-4 22" style="stroke:#a08060;stroke-width:6;stroke-linecap:round"/>`).join('')}${T(160, 60, 'うえ：まだ', 'tx-s')}${T(160, 170, 'した：おわり', 'tx-s')}${bee(250, 60, 1)}${sub('ハチに おしえる しるし', 194)}`,
  };
  F['cvr-ammonia'] = {
    alt: 'ねりゅうの なかで こんりゅうきんが くうきの ちっそを アンモニアに かえる。ねりゅうを つくるのは ちからが いるので、しょくぶつは かずを ちょうせつ する',
    svg: `<circle cx="110" cy="110" r="40" style="fill:${NOD}"/>${[0, 1, 2].map(i => `<circle cx="${96 + i * 14}" cy="104" r="5" style="fill:${NIT}"/>`).join('')}${A('M40 50L84 84')}${T(40, 40, 'くうきの ちっそ', 'tx-s', 'start')}${A('M154 110H200')}${chip(250, 110, 'アンモニア', LEAFL, 42)}${sub('ねりゅうの なかで かえる', 186)}`,
  };
  F['cvh-red'] = {
    alt: 'ムラサキツメクサ（アカツメクサ）も えどじだいに にほんに きた。シロツメクサより すこし おおきい',
    svg: `${ball(110, 80, 26)}<path d="M110 106V160" style="stroke:${STEM};stroke-width:4"/><circle cx="220" cy="76" r="32" style="fill:#c98aa8"/><path d="M220 108V160" style="stroke:${STEM};stroke-width:4"/>${T(110, 180, 'シロ', 'tx-s')}${T(220, 180, 'ムラサキ', 'tx-s')}`,
  };
  F['cvl-record'] = {
    alt: '2024ねん、なすしおばらの わたなべさんが 63まいの はの クローバーを そだてて せかい いちに なった。まえは 2009ねん はなまきの おばらさんの 56まい',
    svg: `${bar(110, 60, 56 * 2.6, 30, LEAFL, '2009ねん', '56まい')}${bar(110, 110, 63 * 2.6, 30, LEAF, '2024ねん', '63まい')}${sub('せかい いちの はの かず', 180)}`,
  };
  F['cvl-map'] = {
    alt: 'はの かずに かかわる いでんしは、いでんしの ちずの きまった ばしょに ある。なつと ふゆで みつかる ばしょが ずれた',
    svg: `<rect x="150" y="30" width="20" height="140" rx="10" style="fill:${LEAFL};stroke:${STEM};stroke-width:2"/><rect x="150" y="70" width="20" height="10" style="fill:${LEAF}"/><rect x="150" y="110" width="20" height="10" style="fill:${C.orange}"/>${T(140, 80, 'なつ', 'tx-s', 'end')}${T(140, 120, 'ふゆ', 'tx-s', 'end')}${trefoil(250, 96, 12, 4)}${sub('きせつで ずれた', 192)}`,
  };
  // ---------- ことば ----------
  F['clover-words'] = {
    alt: 'クローバーの がくめい トリフォリウムは「みっつの は」と いう いみ',
    svg: `${trefoil(100, 100, 18)}${A('M150 96H190')}${T(250, 90, 'トリ＝3', 'tx')}${T(250, 120, 'フォリウム＝は', 'tx')}${sub('みっつの は', 186)}`,
  };
  F['cvw-old'] = {
    alt: 'えいごの クローバーは ふるい えいごの クラーフレから。もとの いみは よく わかって いない',
    svg: `${flow(['クラーフレ', 'クラヴァー', 'クローバー'], 90, 60, 100, 40)}${sub('もとは よく わかって いない', 180)}`,
  };
  F['cvw-names'] = {
    alt: 'シロツメクサには オランダゲンゲ、オランダウマゴヤシと いう べつの なまえも ある',
    svg: `${trefoil(70, 100, 16)}<rect x="130" y="50" width="170" height="36" rx="18" style="fill:${LEAFL}"/>${T(215, 74, 'オランダゲンゲ', 'tx-s')}<rect x="130" y="110" width="170" height="36" rx="18" style="fill:${LEAFL}"/>${T(215, 134, 'オランダウマゴヤシ', 'tx-s')}`,
  };
  F['cvw-look'] = {
    alt: 'みてみよう。クローバーの はが みっつ あるか かぞえて、「トリ」の いみを おもいだそう',
    svg: `${kid(70, 50, 1.1)}${trefoil(220, 96, 22)}${T(220, 170, 'いち、に、さん', 'tx-s')}`,
  };
  F['cvr-natto'] = {
    alt: 'ちいさな いきものと いっしょに はたらく みかた。クローバーの こんりゅうきん、だいずの なっとうきん',
    svg: `<path d="M80 60V120" style="stroke:#5ea35a;stroke-width:4"/><path d="M80 120Q60 140 50 170M80 120Q100 140 110 170M80 130V175" style="fill:none;stroke:#b0835a;stroke-width:3"/>${[[58, 150], [104, 155], [80, 165]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:#e3aab2"/>`).join('')}<circle cx="80" cy="50" r="14" style="fill:#f6f6f6;stroke:#ccc"/>${T(80, 196, 'こんりゅうきん', 'tx-s')}${[0, 1, 2, 3].map(i => `<ellipse cx="${215 + (i % 2) * 30}" cy="${90 + Math.floor(i / 2) * 26}" rx="16" ry="12" style="fill:#d9b56a;stroke:#a8843a"/>`).join('')}<path d="M200 80Q230 60 260 82M205 120Q235 140 262 118" style="fill:none;stroke:#e8e2d0;stroke-width:2"/>${T(230, 196, 'なっとうきん', 'tx-s')}`,
  };
})();
