// みかん（きほん mkb-・れきし mkh-・てが きいろく なる mky-）の絵。部品は figures-kit2.js。（figures-mikan2.js は ふさの え）
// 色の約束：みかん＝オレンジ、はっぱ＝みどり、たちばな＝きいろ、ひふ＝はだいろ、きいろく なった ところ＝きいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, face, kid, adult, bar, sun, star } = window.AHA_KIT2;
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
})();
