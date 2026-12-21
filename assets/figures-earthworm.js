// ミミズの絵（ewb- きほん、ewm- うごき、ews- つち、ewh- ダーウィン、eww- ことば）。部品は figures-kit2.js。
// 色の約束：ミミズ＝ももいろ、かんたい＝こい ももいろ、つち＝ちゃいろ、きんにく：わ＝だいだい・たて＝あお。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, kid, adult, face, dot, star, ng, ok, chip, bar, say, sun, moon } = window.AHA_KIT2;
  const WORM = '#d98b8b', CLIT = '#b8606a', SOIL = '#a98055', SOILD = '#7d5a39', LEAF = '#c9a24a';
  // まっすぐの ミミズ（よこ、みぎが あたま）。n: ふしの かず、w: 1ふしの はば、thick: ふとさの はいれつ
  const worm = (x, y, n = 20, w = 9, o = {}) => Array.from({ length: n }, (_, i) => {
    const h = o.thick ? o.thick(i) : 12; const isClit = o.clit !== false && i >= n - 7 && i <= n - 5;
    return `<rect x="${x + i * w}" y="${y - h / 2}" width="${w + 0.6}" height="${h}" rx="${i === 0 || i === n - 1 ? h / 2 : 2}" style="fill:${isClit ? CLIT : WORM};stroke:#b9686e;stroke-width:0.6"/>`;
  }).join('');
  // くねくねの ミミズ（パス）
  const wiggle = (x, y, len = 160, amp = 12, col = WORM) => { let d = `M${x} ${y}`; for (let i = 0; i < 4; i++) d += `q${len / 8} ${i % 2 ? amp : -amp} ${len / 4} 0`; return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:12;stroke-linecap:round"/><circle cx="${x + len}" cy="${y}" r="3" style="fill:${CLIT}"/>`; };
  const ground = (y = 90) => `<rect x="0" y="${y}" width="320" height="${200 - y}" style="fill:${SOIL}"/>`;
  const leaf = (x, y, r = 0, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0q14 -12 28 0q-14 12 -28 0z" style="fill:${LEAF}"/>`;
  const casts = (x, y) => [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + (i % 3) * 8 - 8 + (i > 2 ? 4 : 0)}" cy="${y - (i > 2 ? 7 : 0)}" r="5" style="fill:${SOILD}"/>`).join('');
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };

  // ---------- きほん（ewb-） ----------
  F['earthworm-basics'] = {
    alt: 'ミミズは てあしの ない ほそながい いきもの。からだは たくさんの わの ような ふしに わかれて いる',
    svg: `${worm(40, 90, 26, 9)}${T(280, 70, 'あたま', 'tx-s')}${T(50, 70, 'おしり', 'tx-s')}
      ${cap('わが つながった からだ')}`,
  };
  F['ewb-segments'] = {
    alt: 'かんけいどうぶつの からだは たいせつが つながり、ふしごとに しんけい・けっかん・きんにくが ならぶ',
    svg: `${worm(30, 70, 14, 18, { clit: false, thick: () => 40 })}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => `<circle cx="${39 + i * 18}" cy="82" r="3" style="fill:${C.yellow}"/>`).join('')}<path d="M30 60H282" style="stroke:${C.red};stroke-width:2"/>
      ${T(160, 120, 'ミミズ・ヒル・ゴカイの なかま', 'tx-s')}
      ${cap('ふしが つながる')}`,
  };
  F['ewb-size'] = {
    alt: 'せかいに やく 2700しゅ。たいちょう 10センチ、ふし 100〜200くらいが おおい。0.44ミリから 2.2メートルまで',
    svg: `${worm(60, 80, 20, 10)}${T(160, 110, '10cmくらい', 'tx-s')}<circle cx="40" cy="150" r="2" style="fill:${WORM}"/>${T(40, 170, '0.44mm', 'tx-s')}
      <path d="M90 150H300" style="stroke:${WORM};stroke-width:8;stroke-linecap:round"/>${T(200, 176, '2.2m（オーストラリア）', 'tx-s')}
      ${T(160, 40, 'せかいに 2700しゅ', 'tx-s')}`,
  };
  F['ewb-setae'] = {
    alt: 'あたまには めも しょっかくも ない。ふしごとに こまかい ごうもうが 4つの たばで ついて いる',
    svg: `${worm(40, 100, 12, 20, { clit: false, thick: () => 46 })}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M${50 + i * 20} 123l-3 8M${54 + i * 20} 123l3 8M${50 + i * 20} 77l-3 -8M${54 + i * 20} 77l3 -8" style="stroke:#6b3b3f;stroke-width:1.5"/>`).join('')}
      ${T(160, 160, 'ごうもう（ガサガサ）', 'tx-s')}
      ${cap('めは ないけど ごうもう')}`,
  };
  F['ewb-skin'] = {
    alt: 'ミミズには はいも えらも なく、しめった ひふで いきを する',
    svg: `${worm(50, 100, 24, 9)}${[0, 1, 2, 3].map(i => `${T(80 + i * 50, 70, 'O₂', 'tx-s')}<path d="M${80 + i * 50} 76V90" class="arw"/>`).join('')}
      ${cap('ひふで いきを する')}`,
  };
  F['ewb-clitellum'] = {
    alt: 'おとなに なると からだの まえの ほうの ふしが ふとく なり、おび「かんたい」が できる',
    svg: `${worm(30, 96, 26, 10, { thick: i => (i >= 19 && i <= 21 ? 20 : 13) })}<circle cx="232" cy="96" r="24" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>
      ${T(232, 140, 'かんたい', 'tx')}${T(282, 70, 'あたま', 'tx-s')}
      ${cap('おとなの しるし')}`,
  };
  F['ewb-cocoon'] = {
    alt: 'かんたいから だした ふくろの なかに たまごを うむ。シマミミズなら 1つの ふくろに 10〜60こ',
    svg: `<ellipse cx="120" cy="100" rx="34" ry="24" style="fill:#e9d6a0;stroke:#b99d55;stroke-width:2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${100 + (i % 4) * 12}" cy="${92 + Math.floor(i / 4) * 14}" r="4" style="fill:#fff6dc"/>`).join('')}
      ${T(120, 150, 'ふくろ', 'tx-s')}${T(240, 100, '10〜60こ', 'tx')}
      ${cap('ふくろに たまご')}`,
  };
  F['ewb-look'] = {
    alt: 'ぬらした かみに のせて、かんたいの ある ほうが あたまか みる。ガサガサ いう おとも きく',
    svg: `<rect x="40" y="60" width="240" height="90" rx="6" style="fill:#eef4f7;stroke:${C.gray};stroke-width:2"/>${worm(70, 104, 20, 9)}
      ${face(270, 40, 0.9)}<path d="M254 50q-6 10 4 16" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${cap('おびと おとを たしかめよう')}`,
  };

  // ---------- うごき（ewm-） ----------
  const segThin = (x, y, n, w, h) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * w}" y="${y - h / 2}" width="${w + 0.6}" height="${h}" rx="2" style="fill:${WORM};stroke:#b9686e;stroke-width:0.6"/>`).join('');
  F['earthworm-move'] = {
    alt: 'からだの いちぶが ほそく ながく、べつの いちぶが ふとく みじかく なって、その なみが つたわって すすむ',
    svg: `${worm(30, 100, 28, 9, { thick: i => (i % 9 < 3 ? 18 : 9) })}${A('M270 60H300')}
      ${cap('のびたり ちぢんだり')}`,
  };
  F['ewm-hydro'] = {
    alt: 'ほねの かわりに、ふしごとの みずの はいった へや（たいこう）が からだを ささえる',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${40 + i * 50}" y="70" width="48" height="60" rx="6" style="fill:${WORM}"/><ellipse cx="${64 + i * 50}" cy="100" rx="18" ry="20" style="fill:#cde2e8"/>`).join('')}
      ${cap('みずの へやが ほねの かわり')}`,
  };
  F['ewm-muscles'] = {
    alt: 'わの きんにくが ちぢむと ほそく ながく、たての きんにくが ちぢむと ふとく みじかく なる',
    svg: `${segThin(30, 70, 6, 20, 16)}${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${40 + i * 20}" cy="70" rx="3" ry="9" style="fill:none;stroke:${C.orange};stroke-width:2"/>`).join('')}${T(90, 106, 'わの きんにく', 'tx-s')}${T(90, 124, '→ ほそく ながく', 'tx-s')}
      ${segThin(190, 70, 4, 22, 34)}<path d="M190 60H278M190 80H278" style="stroke:${C.blue};stroke-width:2"/>${T(234, 106, 'たての きんにく', 'tx-s')}${T(234, 124, '→ ふとく みじかく', 'tx-s')}
      ${cap('2しゅるいの きんにく')}`,
  };
  F['ewm-anchor'] = {
    alt: 'ふとく みじかく なった ふしでは、4ついの ごうもうが つきでて じめんに ささり、ふんばる',
    svg: `${ground(120)}${segThin(60, 100, 4, 24, 36)}${[0, 1, 2, 3].map(i => `<path d="M${68 + i * 24} 118l-4 10M${76 + i * 24} 118l4 10" style="stroke:#3d2416;stroke-width:2.5"/>`).join('')}
      ${segThin(160, 104, 8, 14, 14)}${A('M280 100H306')}
      ${T(108, 70, 'ふんばる', 'tx-s')}${T(220, 80, 'のびる', 'tx-s')}`,
  };
  F['ewm-wave'] = {
    alt: 'のびる・ふんばるの なみが、あたまから おしりへ じゅんに つたわって、からだが まえへ すすむ',
    svg: `${[0, 1, 2].map(r => worm(30 + r * 12, 50 + r * 50, 24, 9, { clit: false, thick: i => ((i + r * 5) % 12 < 4 ? 18 : 9) })).join('')}
      <path d="M60 40L130 140" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:5 5"/>${A('M270 170H300')}
      ${cap('なみが うしろへ、からだは まえへ')}`,
  };
  F['ewm-each'] = {
    alt: 'ふしごとに べつべつに のびちぢみ できるので、からだが やわらかく うごく',
    svg: `${wiggle(40, 100, 240, 30)}
      ${cap('ふしごとに うごく')}`,
  };
  F['ewm-robot'] = {
    alt: 'ふしごとに ふとく なったり ほそく なったり して すすむ、ミミズの ような ロボット',
    svg: `${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + i * 40}" y="${i % 2 ? 84 : 76}" width="36" height="${i % 2 ? 32 : 48}" rx="8" style="fill:#c8d2d6;stroke:${C.gray};stroke-width:2"/>`).join('')}<path d="M30 140H290" style="stroke:${C.gray};stroke-width:3"/>
      ${cap('ミミズを まねた ロボット')}`,
  };
  F['ewm-look'] = {
    alt: 'しめった つちの うえで、からだの ふといところが どちらむきに うごいて いくか みる',
    svg: `${ground(110)}${worm(60, 100, 24, 9, { thick: i => (i % 8 < 3 ? 17 : 9) })}<path d="M250 80H120" class="arw"/>${T(180, 66, 'なみは どっちへ？', 'tx-s')}
      ${cap('なみの むきを みよう')}`,
  };

  // ---------- つち（ews-） ----------
  F['earthworm-soil'] = {
    alt: 'ミミズは おちばや つちを たべて、つぶつぶの ふんを だし、ふかふかの つちを つくる',
    svg: `${ground(100)}${leaf(80, 92)}${leaf(140, 94, 20)}${casts(230, 94)}<path d="M230 100V150Q230 170 200 170H120" style="fill:none;stroke:${SOILD};stroke-width:16"/>${wiggle(110, 170, 100, 6)}
      ${T(230, 70, 'ふん', 'tx-s')}`,
  };
  F['ews-eat'] = {
    alt: 'おちばや つちを たべて、つぶじょうの ふんに する',
    svg: `${leaf(50, 90, 0, 1.4)}${A('M100 90H130')}${worm(140, 90, 12, 9)}${A('M260 90H286')}${casts(300, 98)}
      ${cap('たべて ふんに する')}`,
  };
  F['ews-cast'] = {
    alt: 'あなの なかで たべた つちを、じめんの うえに もって きて ふんと して だす',
    svg: `${ground(90)}${casts(160, 84)}<path d="M160 90V180" style="stroke:${SOILD};stroke-width:16"/>${A('M180 170V100')}
      ${cap('つちを うえに はこぶ')}`,
  };
  F['ews-161'] = {
    alt: 'ダーウィンは、1エーカーで 1ねんに 161トンの つちを ミミズが もちあげると みつもった',
    svg: `${ground(110)}<rect x="60" y="50" width="200" height="60" rx="6" style="fill:${SOILD}"/>${T(160, 86, '161トン', 'tx-w')}${[0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 40} 160V120" class="arw"/>`).join('')}
      ${cap('1ねんに 161トン')}`,
  };
  F['ews-leaf'] = {
    alt: 'ミミズは おちばを じぶんの あなに ひきこむ',
    svg: `${ground(90)}<path d="M160 90V180" style="stroke:${SOILD};stroke-width:16"/><g transform="rotate(80 160 70)">${leaf(146, 70, 0, 1.4)}</g>${A('M190 60V100')}
      ${cap('おちばを ひきこむ')}`,
  };
  F['ews-ruins'] = {
    alt: 'ふるい いせきの いしだたみが、ミミズの ふんで すこしずつ うもれて いく',
    svg: `${ground(100)}${[0, 1, 2, 3].map(i => `<rect x="${50 + i * 60}" y="${100 + (i % 2) * 6}" width="54" height="20" style="fill:#c9c2b4;stroke:${C.gray}"/>`).join('')}${casts(80, 94)}${casts(200, 94)}
      ${cap('いしが うもれる')}`,
  };
  F['ews-white'] = {
    alt: '1789ねん、ギルバート・ホワイトは、ミミズが いなければ つちは つめたく かたく なると かいた',
    svg: `${yearTag(60, 36, '1789')}${adult(110, 66, 0.9, { shirt: '#4a4a4a' })}${say(170, 40, 130, 46, 'ミミズは だいじ')}
      ${cap('ミミズの みかたが かわる')}`,
  };
  F['ews-look'] = {
    alt: 'あめあがりの しばふや はたけで、つぶつぶの ふんの やまと あなの いりぐちを さがす',
    svg: `<rect x="0" y="100" width="320" height="100" style="fill:#7fa872"/>${casts(100, 96)}<ellipse cx="200" cy="104" rx="8" ry="4" style="fill:#3d2416"/><g transform="rotate(80 200 90)">${leaf(186, 90)}</g>
      ${cap('ふんと あなを さがそう')}`,
  };

  // ---------- ダーウィン（ewh-） ----------
  const darwin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${adult(0, 0, 1, { shirt: '#4a4a4a' })}<path d="M-14 12q14 26 28 0" style="fill:#e8e4dc"/></g>`;
  F['earthworm-history'] = {
    alt: 'しんかろんの ダーウィンが さいごに だした かがくの ほんは、ミミズの ほん',
    svg: `${darwin(100, 50, 1)}<rect x="170" y="60" width="100" height="120" rx="4" style="fill:${C.green}"/>${wiggle(184, 120, 70, 6, '#f2c6c6')}${T(220, 86, 'ミミズ', 'tx-w')}`,
  };
  F['ewh-pest'] = {
    alt: '18せいきの おわりごろ、ミミズは さくもつを あらす がいちゅうと おもわれて いた',
    svg: `${ground(110)}${[0, 1, 2, 3, 4].map(i => `<path d="M${50 + i * 50} 110v-30" style="stroke:${C.green};stroke-width:4"/><circle cx="${50 + i * 50}" cy="76" r="8" style="fill:${C.green}"/>`).join('')}${wiggle(110, 150, 100, 6)}${ng(160, 40, 12)}
      ${cap('むかしは こまりもの')}`,
  };
  F['ewh-white'] = {
    alt: '1789ねん、ホワイトは『セルボーンの はくぶつし』で ミミズの だいじさを かいた',
    svg: `${yearTag(60, 36, '1789')}<rect x="110" y="56" width="100" height="120" rx="4" style="fill:#b9926a"/>${T(160, 110, 'セルボーン', 'tx-s')}${wiggle(124, 150, 70, 5, '#f2c6c6')}`,
  };
  F['ewh-1837'] = {
    alt: '1837ねん、おじの はたけの つちの かんさつから、がっかいで ミミズと つちの ろんぶんを はっぴょう',
    svg: `${yearTag(60, 36, '1837')}${ground(110)}${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + i * 44}" y="${140 + (i % 2) * 8}" width="10" height="6" style="fill:#2f2f2f"/>`).join('')}<path d="M20 126H300" style="stroke:#c9a46a;stroke-width:2;stroke-dasharray:4 4"/>
      ${T(160, 184, 'まいた いしころが つちの したへ', 'tx-s')}${darwin(250, 40, 0.6)}`,
  };
  F['ewh-piano'] = {
    alt: 'ピアノや ファゴットを きかせても、ミミズは はんのう しなかった',
    svg: `<rect x="30" y="60" width="130" height="60" rx="4" style="fill:#3a3532"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${36 + i * 12}" y="104" width="10" height="16" style="fill:#ffffff"/>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${170 + i * 12} 70q6 10 0 20" style="fill:none;stroke:${C.yellow};stroke-width:2"/>`).join('')}
      <rect x="210" y="110" width="80" height="50" rx="6" style="fill:#e9e3d2"/>${wiggle(220, 134, 60, 5)}${T(250, 96, 'しらんぷり', 'tx-s')}
      ${cap('おとは きこえない？')}`,
  };
  F['ewh-family'] = {
    alt: 'むすこたちは ストーンヘンジや ローマの いせきで あなを ほって しらべた',
    svg: `${[0, 1, 2].map(i => `<rect x="${60 + i * 50}" y="60" width="22" height="80" style="fill:#c9c2b4"/>`).join('')}<rect x="54" y="50" width="134" height="16" style="fill:#c9c2b4"/>${ground(140)}${adult(250, 60, 0.7)}<path d="M266 110l20 30" style="stroke:${C.gray};stroke-width:4"/>
      ${cap('いせきを しらべる')}`,
  };
  F['ewh-1881'] = {
    alt: '1881ねん 10がつ 10か に しゅっぱん。はじめは『しゅの きげん』より はやく うれた',
    svg: `${yearTag(60, 36, '1881')}${[0, 1, 2, 3, 4].map(i => `<rect x="${100 + i * 30}" y="${70 - i * 4}" width="26" height="${90 + i * 4}" rx="3" style="fill:${C.green};stroke:#1f5e44"/>`).join('')}
      ${cap('ベストセラーに')}`,
  };
  F['ewh-table'] = {
    alt: 'ミミズの みかたの れきし。18せいき こまりもの、1789ねん ホワイト、1837ねん ダーウィンの はっぴょう、1881ねん ほん',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[50, '1700ねんだい', 'こまりもの'], [130, '1789', 'ホワイト'], [210, '1837', 'はっぴょう'], [280, '1881', 'ほん']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.gray, C.brown, C.blue, C.green][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('みかたが かわった')}`,
  };
  F['ewh-look'] = {
    alt: 'なんねんも そのままの いしや レンガの まわりで、じめんに しずんで いる ものを さがす',
    svg: `<rect x="0" y="110" width="320" height="90" style="fill:#7fa872"/><rect x="110" y="96" width="100" height="30" style="fill:#c66a4a;stroke:#8a3f2a"/>${casts(90, 106)}${casts(230, 106)}
      ${cap('しずんで いない？')}`,
  };

  // ---------- ことば（eww-） ----------
  F['earthworm-words'] = {
    alt: '「ミミズ」は「めみえず」から かわった なまえと いわれる',
    svg: `${worm(40, 110, 24, 10)}${T(160, 60, 'め みえず → ミミズ', 'tx')}`,
  };
  F['eww-memiezu'] = {
    alt: 'めが ないので「メミエズ」から「ミミズ」に なったと いわれる',
    svg: `${T(80, 80, 'メミエズ', 'tx-b')}${A('M140 76H180')}${T(240, 80, 'ミミズ', 'tx-b')}${worm(60, 140, 20, 10)}
      ${cap('めが みえない から？')}`,
  };
  F['eww-kanji'] = {
    alt: 'かんじでは「蚯蚓」。どちらの じにも むしへん',
    svg: `<text x="160" y="124" text-anchor="middle" style="font-size:80px;fill:#3a3532">蚯蚓</text><rect x="86" y="58" width="30" height="76" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/><rect x="166" y="58" width="30" height="76" rx="4" style="fill:none;stroke:${C.orange};stroke-width:3"/>
      ${cap('むしへんが ふたつ')}`,
  };
  F['eww-earth'] = {
    alt: 'えいごの earthworm は、earth（つち）と worm（はう むし）。worm は もとは ヘビや りゅう',
    svg: `${ground(120)}${T(80, 60, 'earth', 'tx-b')}${T(80, 86, 'つち', 'tx-s')}${T(160, 60, '＋', 'tx-b')}${T(240, 60, 'worm', 'tx-b')}${T(240, 86, 'はう いきもの', 'tx-s')}${wiggle(100, 160, 120, 8)}`,
  };
  F['eww-bend'] = {
    alt: 'worm の もとは「まがる、ねじれる」という いみの ふるい ことば',
    svg: `<path d="M40 120Q100 40 160 120T280 120" style="fill:none;stroke:${WORM};stroke-width:14;stroke-linecap:round"/>${T(160, 50, 'まがる・ねじれる', 'tx')}
      ${cap('くねくね')}`,
  };
  F['eww-idiom'] = {
    alt: 'ひっかいた ところが ほそながく あかく はれる ことを「ミミズばれ」と いう',
    svg: `<rect x="60" y="50" width="200" height="100" rx="40" style="fill:${C.skin}"/><path d="M90 100q40 -20 80 0t60 -4" style="fill:none;stroke:#e08a8a;stroke-width:6;stroke-linecap:round"/>
      ${cap('ミミズばれ')}`,
  };
  F['eww-look'] = {
    alt: 'じしょで「みみず」を ひいて、ミミズの つく ことばを かぞえる',
    svg: `<rect x="70" y="40" width="180" height="120" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M160 40V160" style="stroke:${C.gray}"/>${T(115, 80, 'みみず', 'tx')}${[0, 1, 2].map(i => `<path d="M180 ${80 + i * 20}H236" style="stroke:${C.gray};stroke-width:3"/>`).join('')}
      ${cap('じしょで さがそう')}`,
  };
})();
