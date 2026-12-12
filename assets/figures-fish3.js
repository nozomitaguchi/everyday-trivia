// さかな（きほん fsb-・れきし fsh-）の絵。部品は figures-kit2.js。（えら・のどの かわき・すいぞくかんは figures-fish.js など）
// 色の約束：さかな＝あお、ひれ＝こい あお、うろこ＝しろの せん、えら＝あか、うきぶくろ＝しろ、みず＝うすい みずいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, sub, kid, adult, chip, ok, ng } = window.AHA_KIT2;
  const BODY = '#6a98bd', FIN = '#4f7a9e', GILL = '#d9776c', BLAD = '#f4f6f8', SEA = '#e3f1f7', FOSSIL = '#c9b48a', ROCK = '#e8dcc0';
  // よこむきの さかな（みぎが あたま）
  const fish = (x, y, s = 1, col = BODY, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0L-96 -22V22Z" style="fill:${FIN}"/><path d="M-20 -26L0 -44L20 -26Z" style="fill:${FIN}"/><path d="M-30 24L-20 38L-8 24Z" style="fill:${FIN}"/><path d="M14 22L26 36L32 20Z" style="fill:${FIN}"/><ellipse cx="0" cy="0" rx="72" ry="30" style="fill:${col}"/><path d="M36 -16Q28 0 36 16" style="fill:none;stroke:${GILL};stroke-width:3"/><path d="M40 6L54 18L44 4Z" style="fill:${FIN}"/><circle cx="52" cy="-8" r="5" style="fill:#ffffff"/><circle cx="53" cy="-8" r="2.5" style="fill:#222"/>${extra}</g>`;
  const scales = `${[-40, -20, 0, 20].map(x => [-10, 6].map(y => `<path d="M${x} ${y}q6 6 0 12" style="fill:none;stroke:#ffffff;stroke-width:1.5;opacity:.8"/>`).join('')).join('')}`;
  const lateral = `<path d="M-64 -2Q0 -8 34 -4" style="fill:none;stroke:#ffffff;stroke-width:2;stroke-dasharray:3 4"/>`;
  const bladder = `<ellipse cx="-10" cy="-4" rx="30" ry="9" style="fill:${BLAD};stroke:#9ab;stroke-width:1.5"/>`;
  const sea = () => `<rect x="0" y="0" width="320" height="200" style="fill:${SEA}"/>`;

  // ---------- きほん ----------
  F['fish-basics'] = {
    alt: 'さかなの からだには、ひれ、うろこ、えら、そくせん、うきぶくろが ある',
    svg: `${sea()}${fish(150, 96, 1.4, BODY, `${scales}${lateral}`)}${T(60, 40, 'ひれ', 'tx-s')}${T(260, 50, 'えら', 'tx-s')}${T(150, 170, 'うろこ・そくせん', 'tx-s')}`,
  };
  F['fsb-fins'] = {
    alt: 'おびれは ふねの スクリューのように すすむ ちから。むなびれで むきを かえ、しりびれは からだを まっすぐに たもつ',
    svg: `${sea()}${fish(160, 96, 1.4)}<circle cx="34" cy="96" r="22" style="fill:none;stroke:${C.red};stroke-width:2;stroke-dasharray:4 3"/>${T(34, 140, 'おびれ：すすむ', 'tx-s')}${T(250, 160, 'むなびれ：むき', 'tx-s')}${T(150, 30, 'せびれ', 'tx-s')}${T(130, 186, 'しりびれ：まっすぐ', 'tx-s')}`,
  };
  F['fsb-scales'] = {
    alt: 'うろこは かさなりあって ひふを まもる。うろこの わで としが わかる ことも ある。うろこの ない さかなも いる',
    svg: `${sea()}${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<path d="M${70 + c * 36 + (r % 2) * 18} ${50 + r * 26}a20 20 0 0 1 36 0" style="fill:#9fc0da;stroke:#ffffff;stroke-width:2"/>`).join('')).join('')}${sub('かさなって まもる', 192)}`,
  };
  F['fsb-lateral'] = {
    alt: 'そくせんは からだの よこに ならぶ ちいさな あなの れつ。えさや てき、なかま、しょうがいぶつの みずの ゆれを かんじる',
    svg: `${sea()}${fish(130, 96, 1.2, BODY, lateral)}${[0, 1, 2].map(i => `<path d="M${240 + i * 14} ${80}q8 16 0 32" style="fill:none;stroke:#9ab;stroke-width:2.5"/>`).join('')}${T(160, 30, 'そくせんで ゆれを かんじる', 'tx-s')}${sub('みずの ゆれの センサー', 192)}`,
  };
  F['fsb-bladder'] = {
    alt: 'うきぶくろは ガスの はいった ふくろで、うく ちからを かえて、きまった ふかさに いられる。サメには うきぶくろが ない',
    svg: `${sea()}${fish(130, 80, 1.2, BODY, bladder)}${T(130, 150, 'うきぶくろ', 'tx-s')}${T(270, 60, 'サメ：なし', 'tx-s')}${A('M270 70V110')}${T(270, 132, 'およぎつづける', 'tx-s')}${sub('うく ちからを かえる', 192)}`,
  };
  F['fsb-look'] = {
    alt: 'みてみよう。すいぞくかんや さかなやさんで、ひれの かずと そくせんを さがす',
    svg: `${sea()}${fish(120, 96, 1, BODY, lateral)}${kid(260, 90, 0.9)}${sub('ひれと そくせんを さがそう', 192)}`,
  };

  // ---------- れきし ----------
  F['fish-history'] = {
    alt: 'さかなの れきし：やく 5おく1800まんねん まえの あごの ない さかなから、あごの ある さかな、りくに あがる なかまへ',
    svg: `${chip(56, 90, '5おく', '#e8dcc0', 34)}${chip(160, 90, 'あご', '#d6ecf5', 34)}${chip(264, 90, 'りくへ', '#d8e8cc', 34)}${A('M92 90H124')}${A('M196 90H228')}${T(56, 148, 'あごなし', 'tx-s')}${T(160, 148, 'あごが できる', 'tx-s')}${T(264, 148, 'ティクターリク', 'tx-s')}${sub('さかなの うつりかわり', 192)}`,
  };
  F['fsh-haikou'] = {
    alt: 'しられて いる いちばん ふるい さかなは やく 5おく1800まんねん まえの ハイコウイクチス。あごが なく、ほねの ある どうぶつの なかでも いちばん ふるい なかま',
    svg: `<rect x="0" y="0" width="320" height="200" style="fill:${ROCK}"/><path d="M90 100Q160 70 230 100Q160 120 90 100Z" style="fill:none;stroke:#8a7450;stroke-width:3"/><path d="M110 90L114 110M130 86L134 112M150 84L154 114M170 84L174 114M190 86L194 112" style="stroke:#8a7450;stroke-width:1.5"/>${T(160, 150, 'ハイコウイクチス', 'tx-s')}${sub('5おく1800まんねん まえ', 192)}`,
  };
  F['fsh-jawless'] = {
    alt: 'やく 4おくねん まえの ケファラスピスは あごの ない さかなで、くちが あたまの したに あった',
    svg: `${sea()}<path d="M60 110Q60 70 140 70L200 96L270 100L200 110Q140 130 60 110Z" style="fill:#a8865a"/><circle cx="110" cy="88" r="4" style="fill:#222"/><ellipse cx="100" cy="118" rx="12" ry="4" style="fill:#5a4028"/>${A('M100 150V126')}${T(100, 166, 'くちが した', 'tx-s')}${sub('あごの ない さかな', 192)}`,
  };
  F['fsh-jaws'] = {
    alt: 'あごは シルルきに できた。デボンきには、よろいの ような ほねを もつ おおきな さかな ダンクルオステウス（やく 5メートル）も いた',
    svg: `${sea()}<path d="M40 110Q60 70 140 70H200Q240 80 250 110Q240 130 200 136H140Q60 140 40 110Z" style="fill:#7a8a96"/><path d="M200 70Q250 80 270 110L240 112L270 120Q250 140 200 136" style="fill:#5a6a76"/><path d="M240 112H270" style="stroke:#ffffff;stroke-width:3"/>${T(160, 170, 'ダンクルオステウス やく 5メートル', 'tx-s')}${sub('あごの ある さかな', 192)}`,
  };
  F['fsh-tiktaalik'] = {
    alt: 'やく 3おく7500まんねん まえの ティクターリクは、えらも はいも あり、みずから りくへ うつる とちゅうの すがたを しめす',
    svg: `<rect x="0" y="120" width="320" height="80" style="fill:${SEA}"/><rect x="0" y="0" width="320" height="120" style="fill:#f6eedc"/><path d="M40 130Q80 100 160 104L230 110Q250 120 230 128L160 136Q80 146 40 130Z" style="fill:#8a9a5a"/><path d="M150 134L140 160M190 130L184 156" style="stroke:#6a7a3a;stroke-width:6"/><circle cx="210" cy="112" r="3" style="fill:#222"/>${T(160, 60, 'えらも はいも ある', 'tx-s')}${sub('みずから りくへ', 192)}`,
  };
  F['fsh-look'] = {
    alt: 'みてみよう。はくぶつかんで、さかなの かせきを さがして みる',
    svg: `<rect x="40" y="50" width="150" height="100" rx="6" style="fill:${ROCK};stroke:#a89c86;stroke-width:2"/><path d="M70 100Q115 80 160 100Q115 116 70 100Z" style="fill:none;stroke:#8a7450;stroke-width:3"/>${kid(260, 90, 0.9)}${sub('はくぶつかんで かせきを みよう', 192)}`,
  };
})();
