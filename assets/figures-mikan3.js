// みかん（きほん mkb-・れきし mkh-・てが きいろく なる mky-）の絵。部品は figures-kit2.js。（figures-mikan2.js は ふさの え）
// 色の約束：みかん＝オレンジ、はっぱ＝みどり、たちばな＝きいろ、ひふ＝はだいろ、きいろく なった ところ＝きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, bar, sun, star, chip, flow } = window.AHA_KIT2;
  const OR = '#f0a040', ORD = '#d9822b', LEAF = '#2e8a63', TACHI = '#e5c84a';
  const mikan = (x, y, r = 30, col = OR, leaf = true) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.82}" style="fill:${col}"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${x - r * 0.5 + (i % 3) * r * 0.5}" cy="${y - r * 0.3 + Math.floor(i / 3) * r * 0.5}" r="${r * 0.05}" style="fill:${ORD}"/>`).join('')}
      <circle cx="${x}" cy="${y - r * 0.78}" r="${r * 0.12}" style="fill:${LEAF}"/>${leaf ? `<path d="M${x} ${y - r * 0.8}q${r * 0.5} ${-r * 0.5} ${r} ${-r * 0.2}q${-r * 0.5} ${r * 0.3} ${-r} ${r * 0.2}z" style="fill:${LEAF}"/>` : ''}`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="40" style="fill:${C.brown}"/><circle cx="0" cy="-20" r="40" style="fill:${LEAF}"/>${[[-20, -30], [14, -36], [-6, -6], [22, -6], [-26, -2]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" style="fill:${OR}"/>`).join('')}</g>`;
  const palm = (x, y, s = 1, col = C.skin) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-10" width="52" height="50" rx="16" style="fill:${col}"/>${[-18, -6, 6, 18].map((d, i) => `<rect x="${d - 5}" y="${-52 + Math.abs(i - 1.5) * 6}" width="10" height="${46 - Math.abs(i - 1.5) * 6}" rx="5" style="fill:${col}"/>`).join('')}<rect x="22" y="-6" width="10" height="30" rx="5" transform="rotate(-35 27 18)" style="fill:${col}"/></g>`;

  // ---------- きほん ----------
  F['mikan-basics'] = {
    alt: 'みかん（うんしゅう みかん）は、ふゆに たべる オレンジいろの くだもの。かわが むきやすく、あまい',
    svg: `${mikan(100, 110, 56)}${T(240, 80, 'ふゆの くだもの', 'tx-s')}${T(240, 110, 'かわが むきやすい', 'tx-s')}${T(240, 140, 'あまい', 'tx-s')}`,
  };
  F['mkb-unshu'] = {
    alt: 'ふだん「みかん」と よぶ ものの おおくは「うんしゅう みかん」と いう しゅるい',
    svg: `${mikan(90, 110, 50)}${T(220, 100, 'うんしゅう', 'tx-b')}${T(220, 136, 'みかん', 'tx-b')}`,
  };
  F['mkb-tree'] = {
    alt: 'みかんは きに なる。あたたかい ところで よく そだつ',
    svg: `${tree(110, 110, 1.4)}${sun(250, 60, 22)}${sub('みかんの き', 186)}`,
  };
  F['mkb-ranking'] = {
    alt: '2025ねんに たくさん とれた けんは、わかやま、えひめ、しずおか',
    svg: `${bar(110, 40, 145, 26, OR, 'わかやま', '14.5まん')}${bar(110, 86, 122, 26, OR, 'えひめ', '12.2まん')}${bar(110, 132, 90, 26, OR, 'しずおか', '9まん')}${sub('2025ねん（トン）', 190)}`,
  };
  F['mkb-season'] = {
    alt: 'しゅんは ふゆ。10がつより まえに とれる「わせ みかん」も ある',
    svg: `${[['あき', '#e3aab2'], ['ふゆ', '#cde2e8']].map(([s, c], i) => `<rect x="${40 + i * 130}" y="50" width="110" height="90" rx="12" style="fill:${c}"/>${T(95 + i * 130, 80, s, 'tx-s')}${mikan(95 + i * 130, 116, 20, i ? OR : '#c8c070', false)}`).join('')}${T(95, 170, 'わせ', 'tx-s')}${T(225, 170, 'しゅん', 'tx-s')}`,
  };
  F['mkb-inside'] = {
    alt: 'みかんの なかは ふさに わかれ、しろい すじが ある',
    svg: `<circle cx="110" cy="100" r="60" style="fill:${OR}"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M110 100L${110 + 58 * Math.cos(a)} ${100 + 58 * Math.sin(a)}" style="stroke:#fff3d8;stroke-width:3"/>`; }).join('')}<circle cx="110" cy="100" r="8" style="fill:#fff3d8"/>${T(240, 90, 'ふさ', 'tx-s')}${T(240, 120, 'しろい すじ', 'tx-s')}`,
  };
  F['mkb-look'] = {
    alt: 'みてみよう。みかんの はこや ふくろで、どこの けんで とれたか よむ',
    svg: `<rect x="40" y="70" width="160" height="90" rx="4" style="fill:#d8b888;stroke:#a88858;stroke-width:2"/>${T(120, 120, '○○けん', 'tx')}${mikan(260, 110, 34)}${sub('どこの けん？', 190)}`,
  };

  // ---------- れきし ----------
  F['mikan-history'] = {
    alt: 'みかんの れきし。むかしの たちばな、えどじだいの きしゅう みかん、いまの うんしゅう みかん',
    svg: `${mikan(60, 100, 22, TACHI)}${T(60, 150, 'たちばな', 'tx-s')}${mikan(160, 100, 20)}${mikan(186, 108, 14)}${T(170, 150, 'きしゅう', 'tx-s')}${mikan(270, 100, 34)}${T(270, 150, 'うんしゅう', 'tx-s')}${A('M90 100H132')}${A('M204 100H230')}`,
  };
  F['mkh-tajima'] = {
    alt: 'にほんしょきには、たじまもりが とおい くにから かおりの よい くだもの「ときじくの かくの このみ」を もちかえったと ある',
    svg: `<path d="M10 160Q160 140 310 160V200H10Z" style="fill:${C.water}"/><path d="M110 130H210L196 150H124Z" style="fill:${C.brown}"/><path d="M156 130V60L196 120Z" style="fill:#fff;stroke:#999"/>${mikan(230, 100, 18, TACHI)}${T(160, 40, 'たじまもり', 'tx-s')}`,
  };
  F['mkh-tachibana'] = {
    alt: 'にほんに もとから はえて いた かんきつは「たちばな」だけ',
    svg: `${mikan(110, 100, 40, TACHI)}${mikan(170, 110, 26, TACHI, false)}${T(250, 100, 'たちばな', 'tx-b')}${sub('もとから にほんに あった', 186)}`,
  };
  F['mkh-kishu'] = {
    alt: 'えどじだいは、たねの ある ちいさな「きしゅう みかん」が おもに たべられた',
    svg: `${[0, 1, 2, 3].map(i => mikan(70 + i * 50, 100, 20, OR, false)).join('')}${[0, 1, 2].map(i => `<ellipse cx="${100 + i * 50}" cy="150" rx="5" ry="3" style="fill:#f0e2b0;stroke:#c9b48a"/>`).join('')}${T(160, 180, 'ちいさくて たねが ある', 'tx-s')}`,
  };
  F['mkh-nagashima'] = {
    alt: 'うんしゅう みかんは、400〜500ねん まえに かごしまけんの ながしまで、たまたま めを だした きから うまれた と される',
    svg: `<path d="M60 160Q100 90 180 100Q260 110 280 160Z" style="fill:${C.green};opacity:.6"/>${tree(170, 100, 0.8)}${T(170, 186, 'かごしま・ながしま', 'tx-s')}${T(170, 30, '400〜500ねん まえ', 'tx-s')}`,
  };
  F['mkh-seedless'] = {
    alt: 'たねの ない うんしゅう みかんは、「いえが つづかない」と えどじだいには さけられた。めいじじだいに たべやすさで にんきに なった',
    svg: `<circle cx="100" cy="100" r="50" style="fill:${OR}"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M100 100L${100 + 48 * Math.cos(a)} ${100 + 48 * Math.sin(a)}" style="stroke:#fff3d8;stroke-width:2"/>`; }).join('')}${T(100, 172, 'たねが ない', 'tx-s')}
      ${T(240, 80, 'えど：さけられた', 'tx-s')}${T(240, 120, 'めいじ：にんき', 'tx-s')}`,
  };
  F['mkh-ehime'] = {
    alt: '1789ねん、えひめの よしだちょうに とさから みかんが もちこまれ、さいばいが さかんに なった',
    svg: `${tree(100, 110, 1.1)}${A('M200 70H160')}${T(250, 76, 'とさから', 'tx-s')}${T(160, 186, '1789ねん えひめ', 'tx-s')}`,
  };
  F['mkh-look'] = {
    alt: 'みてみよう。みかんを わって、たねが あるか しらべる',
    svg: `<circle cx="110" cy="100" r="54" style="fill:${OR}"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M110 100L${110 + 52 * Math.cos(a)} ${100 + 52 * Math.sin(a)}" style="stroke:#fff3d8;stroke-width:2"/>`; }).join('')}${T(240, 100, 'たね、ある？', 'tx-s')}`,
  };

  // ---------- てが きいろく なる ----------
  F['mikan-yellow-hands'] = {
    alt: 'みかんを たくさん たべると、てのひらが きいろく なる ことが ある',
    svg: `${palm(80, 120, 1.3)}${palm(220, 120, 1.3, '#f0d27a')}${A('M130 110H170')}${mikan(150, 40, 18)}`,
  };
  F['mky-pigment'] = {
    alt: 'みかんの きいろい いろの もと「ベータ・クリプトキサンチン」が、ひふの したの あぶらに たまる',
    svg: `${mikan(70, 100, 40)}${A('M120 100H160')}<rect x="170" y="70" width="130" height="24" style="fill:${C.skin}"/><rect x="170" y="94" width="130" height="40" style="fill:#f7e3a0"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${184 + i * 20}" cy="114" r="5" style="fill:${TACHI}"/>`).join('')}${T(235, 160, 'ひふの したの あぶら', 'tx-s')}`,
  };
  F['mky-where'] = {
    alt: 'きいろく なりやすいのは、てのひらと あしの うら',
    svg: `${palm(90, 120, 1.2, '#f0d27a')}<ellipse cx="230" cy="110" rx="30" ry="60" style="fill:#f0d27a"/>${T(90, 186, 'てのひら', 'tx-s')}${T(230, 186, 'あしの うら', 'tx-s')}`,
  };
  F['mky-name'] = {
    alt: 'この じょうたいを「かんぴしょう」と いう',
    svg: `${palm(80, 120, 1.2, '#f0d27a')}${T(220, 100, 'かんぴしょう', 'tx-b')}`,
  };
  F['mky-ok'] = {
    alt: 'からだに わるい ものでは なく、たべる かずを へらすと しぜんに もとに もどる',
    svg: `${palm(80, 120, 1.2, '#f0d27a')}${A('M130 110H180')}${palm(240, 120, 1.2)}${sub('しぜんに もどる', 190)}`,
  };
  F['mky-doctor'] = {
    alt: 'みかんを あまり たべて いないのに きいろく なるときは、ほかの びょうきの ことも ある。おとなに いって おいしゃさんへ',
    svg: `${kid(80, 70, 1.1)}${adult(230, 50, 0.95)}${A('M120 110H190')}${sub('たべて いないのに きいろい ときは', 190)}`,
  };
  F['mky-look'] = {
    alt: 'みてみよう。みかんを よく たべる じきに、じぶんの てのひらと かぞくの てのひらの いろを くらべる',
    svg: `${palm(90, 120, 1.2, '#f3d6a8')}${palm(230, 120, 1.2)}${sub('いろ、ちがう？', 190)}`,
  };
  // ---------- みがき ----------
  F['mkb-satsuma'] = {
    alt: 'うんしゅうみかんは がいこくでも 「サツマ」と よばれる。アメリカには 1876ねんに つたわった',
    svg: `${mikan(90, 100, 40)}${chip(220, 70, 'サツマ', '#fde3c0', 36)}${T(220, 140, '1876ねん アメリカへ', 'tx-s')}${sub('がいこくでの なまえ', 192)}`,
  };
  F['mky-carrot'] = {
    alt: 'にんじんや かぼちゃを たくさん たべても てが きいろく なる',
    svg: `<path d="M60 60L100 150L86 60Z" style="fill:#e8862a"/><path d="M80 60q-10 -20 0 -30q6 14 6 30" style="fill:${LEAF}"/>${T(80, 170, 'にんじん', 'tx-s')}<ellipse cx="170" cy="110" rx="40" ry="30" style="fill:#6a8a3a"/><path d="M170 80v-12" style="stroke:#8a6a3a;stroke-width:4"/>${T(170, 170, 'かぼちゃ', 'tx-s')}${palm(260, 100, 0.9, '#f2d36a')}${sub('みかんだけじゃ ない', 192)}`,
  };
  F['mky-eye'] = {
    alt: 'かんぴしょうでは しろめは きいろく ならない',
    svg: `<ellipse cx="110" cy="96" rx="60" ry="32" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><circle cx="110" cy="96" r="22" style="fill:#6b4f3a"/><circle cx="110" cy="96" r="10" class="coal"/>${T(110, 160, 'しろめは しろい', 'tx-s')}${palm(250, 100, 0.9, '#f2d36a')}${T(250, 160, 'ては きいろ', 'tx-s')}${sub('めは きいろく ならない', 192)}`,
  };
  F['mky-bone'] = {
    alt: 'みかんの いろの もとが ちの なかに おおい ひとは、ほねが もろく なりにくかった',
    svg: `${[0, 1, 2, 3].map(i => mikan(50 + i * 40, 80, 16, OR, false)).join('')}${T(110, 120, '1にち 4こ くらい', 'tx-s')}<g transform="translate(250 96)"><rect x="-10" y="-40" width="20" height="80" rx="8" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:2"/><circle cx="-12" cy="-42" r="10" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:2"/><circle cx="12" cy="-42" r="10" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:2"/><circle cx="-12" cy="42" r="10" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:2"/><circle cx="12" cy="42" r="10" style="fill:#f5f1ea;stroke:#c9b48a;stroke-width:2"/></g>${sub('ほねの けんきゅう', 192)}`,
  };
  F['mkh-mikkan'] = {
    alt: 'こうじの あとに あまい しゅるいが きて 「みつかん」と よばれた。むかしは ミッカンと よんだ',
    svg: `${mikan(80, 100, 26, TACHI, false)}${T(80, 150, 'こうじ', 'tx-s')}${T(140, 106, '→', 'tx')}${mikan(210, 100, 34)}${T(210, 160, 'ミッカン', 'tx-s')}${sub('あまい 「みつかん」', 192)}`,
  };
  F['mikan-words'] = {
    alt: '「みかん」の かんじの はじめは はちみつの 「みつ」。みつのように あまい',
    svg: `<path d="M60 70h60v70q-30 16 -60 0z" style="fill:#f2c94c;stroke:#c99a2e;stroke-width:2"/>${T(90, 166, 'はちみつ', 'tx-s')}${T(150, 106, '＋', 'tx')}${mikan(230, 100, 40)}${sub('みつのように あまい', 192)}`,
  };
  F['mkw-kigo'] = {
    alt: 'みかんの みは ふゆの きご、はなは なつの きご',
    svg: `${mikan(90, 100, 34)}${T(90, 160, 'み＝ふゆ', 'tx-s')}${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${230 + Math.cos(i * 1.256) * 14}" cy="${96 + Math.sin(i * 1.256) * 14}" rx="9" ry="6" transform="rotate(${i * 72} ${230 + Math.cos(i * 1.256) * 14} ${96 + Math.sin(i * 1.256) * 14})" style="fill:#ffffff;stroke:#ccc"/>`).join('')}<circle cx="230" cy="96" r="5" style="fill:#f2c94c"/>${T(230, 160, 'はな＝なつ', 'tx-s')}${sub('はいくの きせつ', 192)}`,
  };
  F['mkw-satsuma'] = {
    alt: 'えいごでは うんしゅうみかんを 「サツマ」と よぶ。さつまの くにの なまえから',
    svg: `<path d="M70 150q-10 -40 20 -70q30 -20 40 10q10 30 -20 60z" style="fill:#d6ecd0;stroke:#5d8a3e;stroke-width:2"/>${T(100, 170, 'さつまの くに', 'tx-s')}${T(170, 110, '→', 'tx')}${chip(250, 100, 'サツマ', '#fde3c0', 40)}${sub('くにの なまえが みかんの なまえに', 192)}`,
  };
  F['mkw-route'] = {
    alt: 'オレンジは サンスクリットごの ナーランガから いろいろな くにを へて えいごに',
    svg: `${flow(['ナーランガ', 'ナランジ', 'オレンジ'], 90, 60, 100, 38, ['#eeeeee', '#eeeeee', '#fde3c0'])}${T(60, 146, 'インド', 'tx-s')}${T(160, 146, 'アラビア', 'tx-s')}${T(260, 146, 'えいご', 'tx-s')}${sub('ことばの たび', 192)}`,
  };
  F['mkw-color'] = {
    alt: 'いろの なまえの オレンジは 1510ねんだいから。くだものの なまえが さき',
    svg: `${mikan(90, 100, 36, '#f08a20')}${T(160, 106, '→', 'tx')}<rect x="200" y="66" width="80" height="60" rx="8" style="fill:#f08a20"/>${T(240, 150, 'いろ 1510ねんだい', 'tx-s')}${sub('くだものから いろの なまえ', 192)}`,
  };
  F['mkw-look'] = {
    alt: 'みてみよう。みかんの はこや ふくろに サツマや うんしゅうの じが ないか さがす',
    svg: `<rect x="40" y="70" width="150" height="90" rx="4" style="fill:#d9b98a;stroke:#a8865a;stroke-width:2"/>${[0, 1, 2].map(i => mikan(80 + i * 40, 64, 18, OR, false)).join('')}<rect x="70" y="100" width="90" height="30" style="fill:#ffffff"/>${kid(250, 90, 0.85)}${sub('はこの じを さがそう', 192)}`,
  };
})();
