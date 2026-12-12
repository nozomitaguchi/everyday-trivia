// ネコの めが ひかる: めは ひかりを ださない → ライトの ひかりを めの おくの かがみ（タペタム）が はねかえす → もういちど あみまくを とおる。
// 色の約束：ライトの ひかり＝きいろ、はねかえった ひかり＝みどり、あみまく＝ピンク、タペタム＝みどりの きらきら、よる＝こい あお。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { night: '#2f3d55', cat: '#4a4a4a', glow: '#9fd36b', glowD: '#2e8a63', beam: '#f0d36a', skin: '#f3d9c2', hair: '#4a3b30', ret: '#e3aab2', tap: '#7cc49a', red: '#c9634e' };

  // ネコの かお（まえむき）。eyes: 'glow' | 'open' | 'dark' | 'red-blue'
  const catFace = (x, y, s = 1, eyes = 'open', body = C.cat) => {
    const eye = (ex, col) => `<ellipse cx="${ex}" cy="-4" rx="9" ry="10" style="fill:${col}"/>` + (eyes === 'glow' || eyes === 'red-blue' ? `<ellipse cx="${ex}" cy="-4" rx="13" ry="14" style="fill:${col};opacity:.35"/>` : `<ellipse cx="${ex}" cy="-4" rx="2.5" ry="8" class="coal"/>`);
    const L1 = eyes === 'glow' ? C.glow : eyes === 'red-blue' ? C.glow : eyes === 'dark' ? '#3a3a3a' : '#e5b844';
    const R1 = eyes === 'red-blue' ? '#e0644e' : L1;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 -14L-36 -50L-14 -32Q0 -36 14 -32L36 -50L40 -14Q44 26 0 30Q-44 26 -40 -14Z" style="fill:${body}"/>
      ${eye(-17, L1)}${eye(17, R1)}
      <path d="M-4 8L4 8L0 13Z" style="fill:#e3aab2"/>
      <path d="M-30 12L-52 8M-30 16L-52 18M30 12L52 8M30 16L52 18" style="stroke:#9a9a9a;stroke-width:1.4"/></g>`;
  };
  // かいちゅうでんとう（みぎむき）
  const torch = (x, y, s = 1, on = true, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
      <rect x="-30" y="-6" width="30" height="12" rx="3" class="gray"/><path d="M0 -6L10 -10V10L0 6Z" class="gray"/>
      <rect class="ln thin" x="-30" y="-6" width="30" height="12" rx="3" vector-effect="non-scaling-stroke"/>
      ${on ? `<path d="M10 -10L90 -34V34L10 10Z" style="fill:${C.beam};opacity:.45"/>` : ''}</g>`;
  // ひと（よこむき、かおだけ）
  const head = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="14" style="fill:${C.skin}"/><path d="M-14 -2Q-14 -16 0 -16Q14 -16 14 -4Q6 -12 -14 -2Z" style="fill:${C.hair}"/><circle cx="7" cy="0" r="1.8" class="coal"/><path d="M-10 14Q0 30 10 14" style="fill:${C.skin}"/></g>`;
  // めの だんめん（ひだりから ひかりが はいる）。cx,cy は めだまの まんなか
  const eyeSec = (cx, cy, r = 60, tap = true) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#ffffff"/><circle class="ln thin" cx="${cx}" cy="${cy}" r="${r}"/>
    <path d="M${cx + r * 0.94} ${cy - r * 0.34}A${r} ${r} 0 0 1 ${cx + r * 0.94} ${cy + r * 0.34}" style="fill:none;stroke:${C.ret};stroke-width:7"/>
    ${tap ? `<path d="M${cx + r * 0.94 + 7} ${cy - r * 0.32}A${r + 7} ${r + 7} 0 0 1 ${cx + r * 0.94 + 7} ${cy + r * 0.32}" style="fill:none;stroke:${C.tap};stroke-width:6"/>` : `<path d="M${cx + r * 0.94 + 7} ${cy - r * 0.32}A${r + 7} ${r + 7} 0 0 1 ${cx + r * 0.94 + 7} ${cy + r * 0.32}" style="fill:none;stroke:#5b4636;stroke-width:6"/>`}
    <path d="M${cx - r * 0.98} ${cy - 22}Q${cx - r * 1.18} ${cy} ${cx - r * 0.98} ${cy + 22}" style="fill:#cde2e8;stroke:#8fb8d0;stroke-width:1.5"/>
    <ellipse cx="${cx - r * 0.78}" cy="${cy}" rx="7" ry="18" style="fill:#cde2e8;stroke:#8fb8d0;stroke-width:1.5"/>`;
  const sparkle = (x, y, r = 6, col = C.glow) => `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z" style="fill:${col}"/>`;
  const bg = (x = 0, y = 0, w = 320, h = 200) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${C.night}"/>`;

  F['cat-eyes-glow'] = {
    alt: 'よるの みち。かいちゅうでんとうの ひかりが あたった ネコの めが、みどりに ピカッと ひかって いる',
    svg: `${bg(0, 0, 320, 170)}
      ${torch(40, 100, 1.1, true)}
      ${catFace(220, 96, 1.1, 'glow')}
      ${sparkle(184, 66, 6)}${sparkle(258, 66, 6)}
      ${T(160, 192, 'どうして めが ひかるの？', 'tx')}`,
  };

  F['ceg-not-emit'] = {
    alt: 'ふたつの え。ひだりは ライトが ない まっくらな ところで、ネコの めは ひかって いない。みぎは ライトを あてると、めが みどりに ひかる',
    svg: `${bg(6, 10, 148, 150)}${bg(166, 10, 148, 150)}
      ${catFace(80, 90, 0.8, 'dark', '#3d3d3d')}
      ${torch(190, 90, 0.6, true)}${catFace(262, 90, 0.8, 'glow')}
      ${T(80, 150, 'ライト なし', 'tx-w')}${T(240, 150, 'ライト あり', 'tx-w')}
      ${T(160, 188, 'ひかりを はねかえして いるだけ', 'tx')}`,
  };

  F['ceg-behind-light'] = {
    alt: 'かいちゅうでんとうを もった ひとの めには、ネコの めから もどって きた ひかりが とどく。よこに いる ひとには とどかない',
    svg: `${bg(0, 0, 320, 170)}
      ${head(36, 70, 1)}${torch(62, 82, 0.8, true)}
      ${catFace(262, 82, 0.8, 'glow')}
      <path d="M232 76L60 70" style="stroke:${C.glow};stroke-width:3;stroke-dasharray:6 4;fill:none"/>${A('M80 70.5L62 70')}
      ${head(130, 140, 0.9)}
      ${T(36, 30, 'みえる', 'tx-w')}${T(150, 148, 'あまり みえない', 'tx-w', 'start')}
      ${T(160, 192, 'ひかりは きた ほうへ もどる', 'tx')}`,
  };

  F['ceg-reflect'] = {
    alt: 'めの だんめん。ひかりが ひとみから はいって あみまくを とおりぬけ、うしろの タペタムで はねかえって もどって いく',
    svg: `${eyeSec(170, 92, 66, true)}
      <path d="M20 84H226" style="stroke:${C.beam};stroke-width:5;fill:none"/>${A('M214 79L228 84L214 89')}
      <path d="M228 100H60" style="stroke:${C.glowD};stroke-width:4;fill:none;stroke-dasharray:7 4"/>${A('M72 95L58 100L72 105')}
      ${L('M240 52L256 34')}${T(312, 26, 'タペタム（かがみ）', 'tx-s', 'end')}
      ${L('M232 140L256 166')}${T(258, 176, 'あみまく', 'tx-s', 'start')}
      ${T(40, 74, 'ライト', 'tx-s')}${T(40, 120, 'もどる', 'tx-s')}
      ${T(160, 194, 'あみまくの うしろで はねかえす', 'tx')}`,
  };

  F['ceg-second-chance'] = {
    alt: 'あみまくの ひかりを かんじる さいぼうを、ひかりが いきと かえりで 2かい とおる',
    svg: `<rect x="60" y="40" width="200" height="34" rx="6" style="fill:${C.ret}"/>
      <rect x="60" y="82" width="200" height="16" rx="4" style="fill:${C.tap}"/>
      ${[80, 120, 160, 200, 240].map(x => `<rect x="${x - 6}" y="44" width="12" height="26" rx="5" style="fill:#ffffff;stroke:#c9634e;stroke-width:1"/>`).join('')}
      <path d="M150 10V82" style="stroke:${C.beam};stroke-width:5"/>${A('M145 70L150 82L155 70')}
      <path d="M170 82V12" style="stroke:${C.glowD};stroke-width:4;stroke-dasharray:6 3"/>${A('M165 24L170 12L175 24')}
      ${T(140, 26, '1かいめ', 'tx-s', 'end')}${T(180, 26, '2かいめ', 'tx-s', 'start')}
      ${T(280, 60, 'あみまく', 'tx-s', 'start')}${T(280, 94, 'タペタム', 'tx-s', 'start')}
      ${T(160, 140, 'おなじ ひかりを', 'tx')}${T(160, 164, 'もう いちど つかまえる', 'tx')}`,
  };

  F['ceg-dim'] = {
    alt: 'みえる ために いる あかるさの くらべっこ。ひとは でんきゅう 6こぶん、ネコは 1こぶんで みえる',
    svg: `${head(40, 60, 1)}${catFace(40, 136, 0.55)}
      ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${90 + i * 34}" cy="60" r="12" style="fill:${C.beam}"/><circle class="ln thin" cx="${90 + i * 34}" cy="60" r="12"/>`).join('')}
      <circle cx="90" cy="136" r="12" style="fill:${C.beam}"/><circle class="ln thin" cx="90" cy="136" r="12"/>
      ${T(90, 92, 'ひと', 'tx-s', 'start')}${T(112, 140, 'ネコは これで みえる', 'tx-s', 'start')}
      ${T(160, 190, 'ひとの やく 6ぶんの 1の あかるさ', 'tx')}`,
  };

  F['ceg-blur'] = {
    alt: 'おなじ くっきりさで みるには、ネコは ひとより やく 7ばい ちかくに よる ひつようが ある',
    svg: `<circle cx="290" cy="80" r="12" style="fill:${C.red}"/>
      ${head(30, 60, 0.8)}${L('M50 60H276', 's-blue')}${T(160, 52, 'ひと', 'tx-s')}
      ${catFace(246, 132, 0.45)}${L('M266 132H280', 's-blue')}
      <circle cx="290" cy="132" r="12" style="fill:${C.red}"/>
      ${T(200, 136, 'ネコ', 'tx-s', 'end')}
      ${T(160, 180, 'くっきり みるには', 'tx')}${T(160, 198, 'やく 7ばい ちかくへ', 'tx-s')}`,
  };

  F['ceg-colors'] = {
    alt: 'ひかる いろの ちがい。ネコは きみどりや きいろ、シカは きいろや みどり、ワニは あかオレンジや ピンク',
    svg: `${bg(0, 0, 320, 160)}
      ${[[60, 'ネコ', C.glow, '#e5b844'], [160, 'シカ', '#e5b844', C.glow], [260, 'ワニ', '#e09d62', '#e3aab2']].map(([x, n, c1, c2]) => `
        <circle cx="${x - 16}" cy="70" r="11" style="fill:${c1}"/><circle cx="${x - 16}" cy="70" r="17" style="fill:${c1};opacity:.3"/>
        <circle cx="${x + 16}" cy="70" r="11" style="fill:${c2}"/><circle cx="${x + 16}" cy="70" r="17" style="fill:${c2};opacity:.3"/>
        ${T(x, 124, n, 'tx-w')}`).join('')}
      ${T(160, 186, 'どうぶつや むきで いろが かわる', 'tx')}`,
  };

  F['ceg-animals'] = {
    alt: 'タペタムが ある どうぶつ（ネコ・イヌ・ウシ・ウマ・ワニ・さかな）と、ない どうぶつ（ひと・サル・リス・とり・ブタ）',
    svg: `<rect x="8" y="10" width="148" height="150" rx="10" style="fill:#e6f2ea"/><rect x="164" y="10" width="148" height="150" rx="10" class="pale"/>
      ${T(82, 34, 'ある', 'tx-b')}${T(238, 34, 'ない', 'tx-b')}
      ${['ネコ', 'イヌ', 'ウシ', 'ウマ', 'ワニ', 'さかな'].map((n, i) => `${sparkle(30 + (i % 2) * 70, 62 + Math.floor(i / 2) * 34, 5)}${T(42 + (i % 2) * 70, 67 + Math.floor(i / 2) * 34, n, 'tx', 'start')}`).join('')}
      ${['ひと', 'サル', 'リス', 'とり', 'ブタ'].map((n, i) => T(206 + (i % 2) * 64, 67 + Math.floor(i / 2) * 34, n, 'tx', 'middle')).join('')}
      ${T(160, 188, 'よるに うごく どうぶつに おおい', 'tx')}`,
  };

  F['ceg-day-night'] = {
    alt: 'ひるに うごく どうぶつは くっきり みえる ほうが べんり、よるに うごく どうぶつは くらくても みえる ほうが べんり',
    svg: `<rect x="8" y="10" width="148" height="140" rx="10" style="fill:#fbefc8"/>${bg(164, 10, 148, 140)}
      <circle cx="40" cy="40" r="14" style="fill:#e5b844"/><path d="M276 30a14 14 0 1 0 10 24a11 11 0 1 1 -10 -24Z" style="fill:#f0e2b0"/>
      ${head(82, 96, 1.2)}${catFace(238, 98, 0.8, 'glow')}
      ${T(82, 140, 'くっきり', 'tx')}${T(238, 140, 'くらくても', 'tx-w')}
      ${T(160, 182, 'ひるの くらし と よるの くらし', 'tx')}`,
  };

  F['ceg-blue-eye'] = {
    alt: 'みぎと ひだりで めの いろが ちがう ネコ。あおい ほうの めだけ、あかく ひかる ことが ある',
    svg: `${bg(60, 10, 200, 150)}
      ${catFace(160, 92, 1.2, 'red-blue', '#f2f2f2')}
      ${T(118, 150, 'みどり', 'tx-w')}${T(204, 150, 'あか', 'tx-w')}
      ${T(160, 188, 'あおい めは あかく ひかる ことも', 'tx')}`,
  };

  F['ceg-human'] = {
    alt: 'ひとの めの だんめん。あみまくの うしろに かがみは なく、ひかりは すいこまれる。フラッシュの しゃしんでは ちの いろで あかく うつる',
    svg: `${eyeSec(150, 92, 66, false)}
      <path d="M10 92H210" style="stroke:${C.beam};stroke-width:5;fill:none"/>${A('M198 87L212 92L198 97')}
      ${L('M222 52L246 30')}${T(248, 26, 'すいこむ', 'tx-s', 'start')}
      <circle cx="280" cy="120" r="16" style="fill:#ffffff;stroke:#8c979b"/><circle cx="280" cy="120" r="8" style="fill:${C.red}"/>
      ${T(280, 152, 'しゃしんの あかめ', 'tx-s')}
      ${T(160, 194, 'ひとの めには かがみが ない', 'tx')}`,
  };

  F['ceg-look'] = {
    alt: 'よるに とった しゃしんを ならべて、ネコの めの いろと ひとの めの いろを くらべる。ネコの めに ライトを ちかくから あてない',
    svg: `<rect x="24" y="24" width="120" height="96" rx="6" style="fill:${C.night}"/><rect x="176" y="24" width="120" height="96" rx="6" style="fill:${C.night}"/>
      ${catFace(84, 76, 0.6, 'glow')}${head(236, 74, 1.4)}<circle cx="246" cy="74" r="3" style="fill:${C.red}"/>
      ${T(84, 140, 'みどり？', 'tx')}${T(236, 140, 'あか？', 'tx')}
      ${T(160, 172, 'しゃしんで くらべる', 'tx')}${T(160, 192, 'めに ライトを あてない', 'tx-s')}`,
  };
  F['ceg-reflector'] = {
    alt: 'ひかりが きた ほうへ ひかりを かえす みかたは、じてんしゃの はんしゃばんにも つかえる',
    svg: `${bg()}${catFace(70, 90, 0.8, 'glow')}${T(70, 160, 'ネコの め', 'tx-w')}<circle cx="200" cy="110" r="26" style="fill:none;stroke:#bbb;stroke-width:4"/><circle cx="270" cy="110" r="26" style="fill:none;stroke:#bbb;stroke-width:4"/><path d="M200 110L230 80H262L270 110" style="fill:none;stroke:#bbb;stroke-width:4"/><rect x="186" y="80" width="14" height="10" rx="2" style="fill:#e05a4a"/>${sparkle(193, 72, 8)}${T(235, 160, 'はんしゃばん', 'tx-w')}`,
  };
})();
