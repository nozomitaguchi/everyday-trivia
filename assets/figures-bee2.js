// はち（きほん・れきし）: ハチとは なにか（はね 4まい、さすのは メスだけ、みつばちの いっか、しごとは としで かわる、3しゅるいの ちがい、ねっさつほうきゅう）/ はちみつの とりかたの れきし（さがして とる → こわして とる → ラングストロスの わく → きかい → にほん）。
// 1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const HONEY = '#e5b844', WAX = '#f0e2b0';
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const hexPts = (cx, cy, r) => Array.from({ length: 6 }, (_, k) => { const a = (-90 + 60 * k) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const hex = (cx, cy, r, c = WAX) => `<polygon style="fill:${c}" points="${hexPts(cx, cy, r)}"/><polygon class="ln thin" points="${hexPts(cx, cy, r)}"/>`;
  const comb = (x0, y0, r, cols, rows, paint = () => WAX) => { const w = Math.sqrt(3) * r; let s = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const c = paint(i, j); if (c) s += hex(x0 + i * w + (j % 2 ? w / 2 : 0), y0 + j * 1.5 * r, r, c); } return s; };
  // みつばち（よこ、あたまは ひだり）。o.big=女王（おなかが ながい）、o.drone=オス（めが おおきい）
  const bee = (x, y, s = 1, o = {}) => { const L = o.big ? 22 : 13; return `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">
      <path class="ln thin" d="M-6 6l-4 9M0 7l0 10M6 6l5 9"/>
      <ellipse class="glass" cx="-2" cy="-12" rx="11" ry="6" transform="rotate(-25 -2 -12)" opacity=".9"/><ellipse class="ln thin" cx="-2" cy="-12" rx="11" ry="6" transform="rotate(-25 -2 -12)"/>
      <ellipse class="glass" cx="6" cy="-11" rx="9" ry="5" transform="rotate(-8 6 -11)" opacity=".9"/><ellipse class="ln thin" cx="6" cy="-11" rx="9" ry="5" transform="rotate(-8 6 -11)"/>
      <ellipse style="fill:${HONEY}" cx="${3 + L}" cy="2" rx="${L}" ry="${o.drone ? 10 : 9}"/>
      <path d="M${L - 1} -6.5v17M${L + 6} -6v16${o.big ? `M${L + 13} -5v14` : ''}" style="stroke:#33322e;stroke-width:3.2"/>
      <ellipse class="ln thin" cx="${3 + L}" cy="2" rx="${L}" ry="${o.drone ? 10 : 9}"/>
      <ellipse class="brown" cx="0" cy="0" rx="8" ry="7"/><ellipse class="ln thin" cx="0" cy="0" rx="8" ry="7"/>
      <circle class="coal" cx="-12" cy="0" r="${o.drone ? 7.5 : 6}"/>
      ${o.drone ? '<ellipse cx="-13" cy="-2" rx="5" ry="6" style="fill:#3a3a3a"/>' : ''}
      <path class="ln thin" d="M-15 -5l-5 -8M-13 -6l-1 -9"/></g>`; };
  // ほそい こしの ハチ（アシナガバチ・スズメバチ）。legs=true で あしを ながく さげる
  const wasp = (x, y, s = 1, legs = false, cls = 'yellow') => `<g transform="translate(${x} ${y}) scale(${s})">
      ${legs ? '<path class="ln thin" d="M-4 6l-6 26M2 6l2 30M8 6l10 26"/>' : '<path class="ln thin" d="M-4 6l-4 9M2 7v10M8 6l4 9"/>'}
      <ellipse class="glass" cx="2" cy="-12" rx="13" ry="5" transform="rotate(-15 2 -12)" opacity=".9"/><ellipse class="ln thin" cx="2" cy="-12" rx="13" ry="5" transform="rotate(-15 2 -12)"/>
      <ellipse class="${cls}" cx="30" cy="4" rx="14" ry="8"/><path d="M26 -3v14M33 -3v14" style="stroke:#33322e;stroke-width:3"/><ellipse class="ln thin" cx="30" cy="4" rx="14" ry="8"/>
      <path class="ln thin" d="M10 2h6"/>
      <ellipse class="${cls === 'yellow' ? 'brown' : cls}" cx="2" cy="0" rx="9" ry="6"/><ellipse class="ln thin" cx="2" cy="0" rx="9" ry="6"/>
      <circle class="${cls}" cx="-11" cy="0" r="6"/><circle class="ln thin" cx="-11" cy="0" r="6"/><circle class="coal" cx="-13" cy="-1" r="2.4"/>
      <path class="ln thin" d="M-14 -5l-5 -8M-12 -6l-1 -9"/></g>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pale" cx="0" cy="-60" r="12"/><circle class="ln thin" cx="0" cy="-60" r="12"/>
    <path class="${cls}" d="M-13 -46h26l4 38h-34Z"/><path class="ln thin" d="M-13 -46h26l4 38h-34Z"/>
    <path class="ln thin" d="M-7 -8v28M7 -8v28"/></g>`;
  const card = (x, y, w, h, c = 'white') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;

  // ================= きほん =================
  F['bee-basics'] = {
    alt: 'ハチは アリと おなじ なかまの こんちゅう。はねは 4まいで、からだは あたま・むね・おなかの 3つ。みつばちは じょおう・はたらきばち・オスで くらす',
    box: '0 0 320 200',
    svg: `
      ${comb(30, 150, 14, 12, 2)}
      ${bee(56, 80, 1.4)}${bee(146, 76, 1.3, { big: true })}${bee(262, 84, 1.3, { drone: true })}
      ${T(66, 122, 'はたらきばち', 'tx-s')}${T(170, 122, 'じょおう', 'tx-s')}${T(272, 122, 'オス', 'tx-s')}`,
  };

  F['bk-order'] = {
    alt: 'ハチは ハチもく（まくしもく）の こんちゅうで、アリも おなじ なかま。にほんには やく 4300しゅるいの ハチの なかまが いる',
    box: '0 0 320 190',
    svg: `
      <rect class="pale" x="20" y="30" width="280" height="110" rx="14" opacity=".6"/><rect class="ln thin" x="20" y="30" width="280" height="110" rx="14"/>
      ${T(160, 22, 'ハチの なかま（ハチもく）', 'tx')}
      ${bee(70, 90, 1.2)}${wasp(150, 88, 1.1)}
      <g transform="translate(240 96)"><ellipse class="coal" cx="-14" cy="0" rx="7" ry="6"/><ellipse class="coal" cx="0" cy="0" rx="6" ry="5"/><ellipse class="coal" cx="18" cy="0" rx="12" ry="9"/><path class="ln thin" d="M-6 4l-6 10M0 4v12M6 4l6 10M-18 -4l-6 -10"/></g>
      ${T(70, 128, 'ミツバチ', 'tx-s')}${T(170, 128, 'アシナガバチ', 'tx-s')}${T(244, 128, 'アリ', 'tx-s')}
      ${T(160, 176, 'にほんに やく 4300しゅるい', 'tx-s')}`,
  };

  F['bk-wings'] = {
    alt: 'ハチの はねは 2たい 4まい。ハエや アブは 1たい 2まいなので、はねの かずで みわけられる',
    box: '0 0 320 190',
    svg: `
      ${bee(90, 100, 2)}
      <g transform="translate(240 96) scale(1.8)">
        <ellipse class="glass" cx="0" cy="-12" rx="12" ry="6" transform="rotate(-20 0 -12)" opacity=".9"/><ellipse class="ln thin" cx="0" cy="-12" rx="12" ry="6" transform="rotate(-20 0 -12)"/>
        <ellipse class="gray" cx="10" cy="2" rx="12" ry="8"/><ellipse class="ln thin" cx="10" cy="2" rx="12" ry="8"/>
        <circle class="coal" cx="-6" cy="0" r="6"/><circle class="red" cx="-9" cy="-2" r="3"/>
      </g>
      ${T(90, 160, 'ハチ：4まい', 'tx')}${T(240, 160, 'ハエ：2まい', 'tx')}`,
  };

  F['bk-hamuli'] = {
    alt: 'うしろばねの ふちに ちいさな かぎ（ハミュリ）が ならび、まえばねを ひっかけて 2まいを つなぐ',
    box: '0 0 320 190',
    svg: `
      <path class="glass" d="M20 70q120-60 280-10q-60 30-280 10Z" opacity=".9"/><path class="ln thin" d="M20 70q120-60 280-10q-60 30-280 10Z"/>
      <path class="glass" d="M60 92q90-20 200-12q-40 40-200 12Z" opacity=".9"/><path class="ln thin" d="M60 92q90-20 200-12q-40 40-200 12Z"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="ln thin s-red" d="M${150 + i * 10} 84v-6q0-4 4-4"/>`).join('')}
      <circle class="ln s-red" cx="176" cy="80" r="26"/>
      ${T(60, 40, 'まえばね', 'tx-s')}${T(110, 130, 'うしろばね', 'tx-s')}
      ${T(230, 140, 'ちいさな かぎで つなぐ', 'tx-s')}`,
  };

  F['bk-body'] = {
    alt: 'ハチの からだは あたま・むね・おなかの 3つ。はね 2たいと あし 3たい（6ぽん）は むねに ついて いる',
    box: '0 0 320 200',
    svg: `
      ${bee(140, 90, 3)}
      ${T(100, 170, 'あたま', 'tx-s')}${T(150, 170, 'むね', 'tx-s')}${T(230, 170, 'おなか', 'tx-s')}
      ${A('M100 158l-2-46')}${A('M150 158l-8-46')}${A('M230 158l-10-50')}
      ${T(270, 40, 'はねと あしは', 'tx-s')}${T(270, 56, 'むねから', 'tx-s')}`,
  };

  F['bk-sting'] = {
    alt: 'ハチの はりは、たまごを うむ くだ（さんらんかん）が かわった もの。だから はりが あるのは メスだけ',
    box: '0 0 320 190',
    svg: `
      <g transform="translate(40 80)"><ellipse class="yellow" cx="40" cy="0" rx="40" ry="20"/><ellipse class="ln thin" cx="40" cy="0" rx="40" ry="20"/>
        <path class="ln" d="M80 0h20"/><ellipse class="white" cx="108" cy="0" rx="6" ry="4"/><ellipse class="ln thin" cx="108" cy="0" rx="6" ry="4"/></g>
      ${T(100, 130, 'たまごを うむ くだ', 'tx-s')}
      ${A('M160 80h24')}
      <g transform="translate(196 80)"><ellipse class="yellow" cx="40" cy="0" rx="40" ry="20"/><ellipse class="ln thin" cx="40" cy="0" rx="40" ry="20"/>
        <path class="ln" d="M80 0l22 0" style="stroke-width:3"/><path class="ln thin" d="M96 -3l6 3-6 3"/></g>
      ${T(256, 130, 'はり', 'tx-s')}
      ${T(160, 176, 'はりが あるのは メスだけ', 'tx')}`,
  };

  F['bk-drone'] = {
    alt: 'オスバチには はりが ない。めが おおきく、からだが ずんぐり して いる',
    box: '0 0 320 180',
    svg: `
      ${bee(110, 90, 2.2, { drone: true })}
      ${T(250, 80, 'オスバチ', 'tx')}${T(250, 104, 'はりは ない', 'tx-s')}${ng(250, 136)}`,
  };

  F['bk-barb'] = {
    alt: 'はたらきばちの はりには かえしが あり、さすと どくの ふくろと いっしょに ちぎれて のこる。さした はたらきばちは しんで しまう',
    box: '0 0 320 190',
    svg: `
      <path class="pale" d="M20 130h280v40H20Z"/><path class="ln thin" d="M20 130h280"/>
      <path class="ln" d="M150 90v60" style="stroke-width:3"/>
      ${[0, 1, 2, 3].map(i => `<path class="ln thin" d="M150 ${104 + i * 12}l-6 -6M150 ${104 + i * 12}l6 -6"/>`).join('')}
      <ellipse class="yellow" cx="150" cy="78" rx="10" ry="12"/><ellipse class="ln thin" cx="150" cy="78" rx="10" ry="12"/>
      ${T(176, 82, 'どくの ふくろ', 'tx-s', 'start')}${T(176, 116, 'かえし', 'tx-s', 'start')}${A('M174 112h-16')}
      ${T(76, 156, 'ひふ', 'tx-s')}
      ${T(160, 30, 'はりが ちぎれて のこる', 'tx')}`,
  };

  F['bk-family-table'] = {
    alt: 'みつばちの いっか。じょおうばちは 1ぴきで たまごを うむ。はたらきばちは メスで、すの しごとを ぜんぶ する。オスバチは はりが なく、じょおうと けっこんする ための ハチ',
    box: '0 0 320 230',
    svg: `
      ${[['じょおう', 'たまごを うむ', { big: true }], ['はたらきばち（メス）', 'しごとを ぜんぶ', {}], ['オス', 'はりが ない', { drone: true }]].map(([n, t, o], i) => `
        ${card(20, 16 + i * 70, 280, 60)}${bee(70, 50 + i * 70, 1.1, o)}${T(130, 42 + i * 70, n, 'tx', 'start')}${T(130, 62 + i * 70, t, 'tx-s', 'start')}`).join('')}`,
  };

  F['bk-queen'] = {
    alt: 'じょおうばちは、いちばん さかんな ときには 1にちに 1500こまで たまごを うむ。2〜3ねん いきる',
    box: '0 0 320 190',
    svg: `
      ${comb(170, 40, 13, 6, 6, (i, j) => '#fffaf0')}
      ${Array.from({ length: 24 }, (_, k) => { const i = k % 6, j = Math.floor(k / 6); const w = Math.sqrt(3) * 13; return `<ellipse class="white" cx="${170 + i * w + (j % 2 ? w / 2 : 0)}" cy="${40 + j * 19.5}" rx="1.8" ry="4"/><ellipse class="ln thin" cx="${170 + i * w + (j % 2 ? w / 2 : 0)}" cy="${40 + j * 19.5}" rx="1.8" ry="4"/>`; }).join('')}
      ${bee(80, 90, 1.6, { big: true })}
      ${T(80, 140, '1にち 1500こまで', 'tx')}${T(80, 160, '2〜3ねん いきる', 'tx-s')}`,
  };

  F['bk-colony-size'] = {
    alt: 'ひとつの すの ハチの かず。ニホンミツバチは すうせん〜2まんびき、セイヨウミツバチは 2まん〜4まんびき。はたらきばちは いちばん おおい ときで やく 6まんびき',
    box: '0 0 320 202',
    svg: `
      <path class="ln thin s-soft" d="M40 150h260"/>
      <rect class="yellow" x="60" y="${150 - 20 * 1.8}" width="70" height="${20 * 1.8}"/>${T(95, 150 - 20 * 1.8 - 8, '〜2まん', 'tx-s')}
      <rect class="orange" x="190" y="${150 - 40 * 1.8}" width="70" height="${40 * 1.8}"/>${T(225, 150 - 40 * 1.8 - 8, '2まん〜4まん', 'tx-s')}
      ${T(95, 170, 'ニホンミツバチ', 'tx-s')}${T(225, 170, 'セイヨウミツバチ', 'tx-s')}
      ${T(160, 196, '1つの すの ハチの かず（ひき）', 'tx-s')}`,
  };

  F['bk-worker-life'] = {
    alt: 'なつの はたらきばちの いのちは やく 6しゅうかん',
    box: '0 0 320 160',
    svg: `
      ${Array.from({ length: 6 }, (_, i) => `<rect class="${i < 6 ? 'yellow' : 'pale'}" x="${30 + i * 44}" y="50" width="38" height="38" rx="6"/><rect class="ln thin" x="${30 + i * 44}" y="50" width="38" height="38" rx="6"/>${T(49 + i * 44, 74, String(i + 1), 'tx-k')}`).join('')}
      ${T(160, 120, 'なつの はたらきばちは やく 6しゅうかん', 'tx')}
      ${T(160, 40, '（1マス ＝ 1しゅうかん）', 'tx-s')}`,
  };

  const job = (n, day, title, pic) => ({
    alt: `はたらきばちの しごと ${n}：${day}、${title}`,
    box: '0 0 320 170',
    svg: `${card(14, 20, 292, 130, 'pale')}
      <circle class="yellow" cx="44" cy="50" r="16"/><circle class="ln thin" cx="44" cy="50" r="16"/>${T(44, 55, String(n), 'tx-k')}
      ${T(70, 46, day, 'tx-s', 'start')}${T(70, 66, title, 'tx', 'start')}
      ${pic}`,
  });
  F['bk-job-clean'] = job(1, 'うまれて すぐ', 'へやの そうじ', `${comb(60, 112, 14, 5, 2)}${bee(250, 110, 1.2)}`);
  F['bk-job-nurse'] = job(2, 'やく 6にち から', 'こどもの せわ', `${comb(60, 112, 14, 5, 2, (i, j) => (i + j) % 2 ? '#fffaf0' : WAX)}${bee(250, 110, 1.2)}${A('M222 108h-30')}`);
  F['bk-job-wax'] = job(3, 'やく 12にち から', 'ろうを だして すを つくる', `${comb(60, 112, 14, 3, 2)}<ellipse class="white" cx="190" cy="118" rx="6" ry="4"/><ellipse class="ln thin" cx="190" cy="118" rx="6" ry="4"/>${bee(250, 110, 1.2)}`);
  F['bk-job-guard'] = job(4, '18〜24にち から', 'すの いりぐちの もんばん', `<rect class="brown" x="40" y="96" width="140" height="44" rx="4"/><rect class="coal" x="90" y="124" width="40" height="10"/>${bee(150, 112, 1.2)}`);
  F['bk-job-forage'] = job(5, '21にち から', 'そとで みつと かふんを あつめる', `<circle class="pink" cx="80" cy="116" r="14"/><circle class="yellow" cx="80" cy="116" r="6"/><path class="ln thin s-soft" d="M80 130v16"/>${bee(170, 108, 1.2)}`);

  F['bk-three-table'] = {
    alt: 'ミツバチ・アシナガバチ・スズメバチの ちがい。すの ざいりょうは、みつろう、しょくぶつの せんい、かみくだいた き。こどもの えさは、はなの みつと かふん、ガや チョウの ようちゅう、こうちゅうや カマキリ',
    box: '0 0 320 250',
    svg: `
      ${T(166, 22, 'す', 'tx-s')}${T(262, 22, 'こどもの えさ', 'tx-s')}
      ${[['ミツバチ', 'みつろう', 'みつ・かふん', 0], ['アシナガバチ', 'しょくぶつの せんい', 'イモムシ', 1], ['スズメバチ', 'かみくだいた き', 'こうちゅうなど', 2]].map(([n, a, b, i]) => `
        ${card(10, 32 + i * 72, 300, 64)}
        ${i === 0 ? bee(50, 56 + i * 72, 0.8) : wasp(44, 56 + i * 72, 0.7, false, i === 2 ? 'orange' : 'yellow')}
        ${T(54, 88 + i * 72, n, 'tx-s')}
        ${T(166, 70 + i * 72, a, 'tx-s')}${T(262, 70 + i * 72, b, 'tx-s')}`).join('')}`,
  };

  F['bk-jp-wasps'] = {
    alt: 'にほんには スズメバチが 8しゅ、アシナガバチが 8しゅるい いる。オオスズメバチの おとなは、じぶんでは じゅえきや くだもの、はなの みつを なめる',
    box: '0 0 320 190',
    svg: `
      ${wasp(70, 70, 1.2, false, 'orange')}${wasp(220, 66, 1.2, true)}
      ${T(90, 120, 'スズメバチ 8しゅ', 'tx')}${T(240, 120, 'アシナガバチ 8しゅ', 'tx')}
      ${T(160, 164, 'オオスズメバチの おとなは じゅえきを なめる', 'tx-s')}`,
  };

  F['bk-species'] = {
    alt: 'みつや かふんを あつめる ハナバチは、せかいに 2まんしゅ いじょう。にほんでは 391しゅが しられて いる',
    box: '0 0 320 180',
    svg: `
      <circle class="pale" cx="110" cy="90" r="70"/><circle class="ln thin" cx="110" cy="90" r="70"/>
      <circle class="yellow" cx="250" cy="110" r="22"/><circle class="ln thin" cx="250" cy="110" r="22"/>
      ${T(110, 86, 'せかい', 'tx')}${T(110, 106, '2まんしゅ いじょう', 'tx-s')}
      ${T(250, 76, 'にほん', 'tx')}${T(250, 115, '391', 'tx-k')}
      ${T(160, 176, '（ハナバチの しゅるい）', 'tx-s')}`,
  };

  F['bk-two-honeybees'] = {
    alt: 'ニホンミツバチは にほんに もとから いる ミツバチで、はたらきばちの からだは やく 12ミリと セイヨウミツバチより ちいさい。セイヨウミツバチは めいじに がいこくから いれられた',
    box: '0 0 320 180',
    svg: `
      ${bee(90, 80, 1.5)}${bee(230, 80, 1.9)}
      <path class="ln thin" d="M58 120h48"/><path class="ln thin" d="M58 114v12M106 114v12"/>
      ${T(90, 140, 'やく 12ミリ', 'tx-s')}
      ${T(90, 166, 'ニホンミツバチ', 'tx')}${T(236, 166, 'セイヨウミツバチ', 'tx')}
      ${T(236, 140, 'めいじに やってきた', 'tx-s')}`,
  };

  F['bk-heat-ball'] = {
    alt: 'ニホンミツバチは、すに きた オオスズメバチを おおぜいで とりかこんで「はちの たま」を つくる。なかは 46〜47ど。オオスズメバチは やく 45どで しぬが、ニホンミツバチは やく 49どまで たえる',
    box: '0 0 320 210',
    svg: `
      <circle cx="100" cy="100" r="62" style="fill:#e09d62;opacity:.35"/>
      ${Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return bee(100 + Math.cos(a) * 46, 100 + Math.sin(a) * 46, 0.55, { flip: Math.cos(a) > 0 }); }).join('')}
      ${wasp(90, 100, 0.6, false, 'orange')}
      ${T(100, 186, '46〜47ど', 'tx')}
      <path class="ln thin s-soft" d="M230 40v130"/>
      ${[[45, 'スズメバチが しぬ', 'red'], [47, 'たまの なか', 'orange'], [49, 'ミツバチが しぬ', 'blue']].map(([t, n, c]) => `<circle class="${c}" cx="230" cy="${170 - (t - 40) * 13}" r="6"/>${T(220, 175 - (t - 40) * 13, t + 'ど', 'tx-s', 'end')}${T(242, 175 - (t - 40) * 13, n, 'tx-s', 'start')}`).join('')}`,
  };

  F['bk-safety'] = {
    alt: 'ハチが ちかくに きたら、てで はらったり はしったり せず、あたまを ひくくして しずかに はなれる。ハチは くろい いろに むかって くるので、あかるい いろの ふくが よい',
    box: '0 0 320 210',
    svg: `
      ${person(80, 160, 1.1, 'gray')}<path class="ln" d="M60 100l-24 -20M100 100l24 -20"/>${ng(80, 30)}
      ${T(80, 196, 'てで はらう', 'tx-s')}
      <g transform="translate(230 160) rotate(-12)">${person(0, 0, 1.1, 'white')}</g>${ok(230, 30)}
      ${T(230, 196, 'しずかに はなれる', 'tx-s')}
      ${wasp(150, 60, 0.7)}`,
  };

  F['bk-look'] = {
    alt: 'はなに きた ハチを、すこし はなれた ところから みる。とんで いる ときに あしを だらんと さげて いれば アシナガバチ。ミツバチは うしろあしに かふんの だんごを つけて いる ことが ある',
    box: '0 0 320 210',
    svg: `
      <circle class="pink" cx="160" cy="150" r="20"/><circle class="yellow" cx="160" cy="150" r="8"/><path class="ln thin s-soft" d="M160 170v34"/>
      ${bee(90, 80, 1.4)}<circle class="orange" cx="94" cy="100" r="5"/>
      ${wasp(220, 70, 1.1, true)}
      ${T(90, 130, 'かふんの だんご？', 'tx-s')}${T(236, 140, 'あしを さげる？', 'tx-s')}
      ${T(160, 24, 'はなれて みる', 'tx')}`,
  };

  // ================= れきし =================
  F['bee-history'] = {
    alt: 'はちみつの とりかたは、しぜんの すを さがして こわして とる → すばこで かう → わくを とりだして すを こわさずに とる、と かわって きた',
    box: '0 0 320 200',
    svg: `
      <path class="brown" d="M30 60q30-20 50 0v60q-20 16-50 0Z" opacity=".8"/>${T(55, 150, 'しぜんの す', 'tx-s')}
      ${A('M92 90h24')}
      <path d="M130 120q0-70 40-70t40 70Z" style="fill:#e5b844;opacity:.8"/>${[0, 1, 2, 3].map(i => `<path class="ln thin" d="M${134 + i * 2} ${110 - i * 18}h${72 - i * 4}"/>`).join('')}${T(170, 150, 'かご', 'tx-s')}
      ${A('M218 90h24')}
      ${[0, 1, 2].map(i => `<rect class="white" x="${250 + i * 18}" y="50" width="12" height="70"/><rect class="ln thin" x="${250 + i * 18}" y="50" width="12" height="70"/>`).join('')}${T(278, 150, 'わく', 'tx-s')}
      ${T(160, 186, 'こわして とる → こわさず とる', 'tx')}`,
  };

  F['bhy-cave'] = {
    alt: 'スペインの アラーニャどうくつの かべの えには、がけの すから はちみつを あつめる ひとが かかれて いる',
    box: '0 0 320 210',
    svg: `
      <rect x="10" y="10" width="300" height="180" rx="10" style="fill:#d9c7a3"/>
      <path class="ln" style="stroke:#8a4b2a" d="M240 20v160"/>
      <path d="M232 40q-12 10 0 24t0 20" style="fill:#8a4b2a"/>
      <path class="ln" style="stroke:#8a4b2a" d="M120 180q40-80 60-150"/>
      <g style="stroke:#8a4b2a;stroke-width:3;fill:none;stroke-linecap:round"><circle cx="190" cy="58" r="6" style="fill:#8a4b2a"/><path d="M190 64v26M190 72l30 -14M190 72l-14 10M190 90l-8 18M190 90l8 18"/></g>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${246 + i * 8}" cy="${50 + (i % 2) * 10}" r="2" style="fill:#8a4b2a"/>`).join('')}
      ${T(160, 204, 'どうくつの えの まね', 'tx-s')}`,
  };

  F['bhy-crush'] = {
    alt: 'むかしの やりかたでは、しぜんに できた すを さがして とり、くだいて はちみつを しぼりとった',
    box: '0 0 320 190',
    svg: `
      ${comb(40, 60, 12, 5, 4, (i, j) => (i + j) % 3 ? '#e5b844' : WAX)}
      ${A('M160 90h30')}
      <path class="white" d="M210 60h80l-10 80h-60Z"/><path class="ln thin" d="M210 60h80l-10 80h-60Z"/>
      <path d="M216 100h68l-5 38h-58Z" style="fill:#e5b844"/>
      ${T(100, 170, 'すを くだく', 'tx-s')}${T(250, 170, 'しぼって とる', 'tx-s')}`,
  };

  F['bhy-egypt'] = {
    alt: 'エジプトでは、きげんぜん 2400ねんごろの たいようしんでんの かべに、やきものの つつの すばこが かかれて いる',
    box: '0 0 320 190',
    svg: `
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect class="brown" x="${60 + c * 50}" y="${60 + r * 30}" width="46" height="26" rx="12" opacity=".85"/><rect class="ln thin" x="${60 + c * 50}" y="${60 + r * 30}" width="46" height="26" rx="12"/><circle class="coal" cx="${66 + c * 50}" cy="${73 + r * 30}" r="3"/>`).join('')).join('')}
      ${T(160, 40, 'きげんぜん 2400ねんごろ', 'tx')}${T(160, 172, 'つちの つつを つみかさねた すばこ', 'tx-s')}`,
  };

  F['bhy-skep'] = {
    alt: 'ヨーロッパでは、わらを まいて つくった かご（スケップ）を さかさに して すばこに した',
    box: '0 0 320 190',
    svg: `
      <path d="M100 150q0-100 60-100t60 100Z" style="fill:#e5b844"/>
      ${[0, 1, 2, 3, 4].map(i => { const y = 140 - i * 16, t = (150 - y) / 75, hw = 60 * Math.sqrt(Math.max(0, 1 - t * t * 0.55)) - 4; return `<path class="ln thin" style="stroke:#8a6d1e" d="M${160 - hw} ${y}h${hw * 2}"/>`; }).join('')}
      <path class="ln thin" d="M100 150q0-100 60-100t60 100Z"/>
      <rect class="coal" x="150" y="138" width="20" height="10" rx="3"/>
      <path class="ln" d="M80 150h160"/>
      ${T(160, 176, 'わらの かご（スケップ）', 'tx-s')}`,
  };

  F['bhy-sulfur'] = {
    alt: 'わくの ない すばこでは、はちみつを とるときに すを こわすしか なかった。いおうの けむりで ハチを ころす やりかたも あった',
    box: '0 0 320 190',
    svg: `
      <path d="M60 130q0-80 50-80t50 80Z" style="fill:#e5b844"/><path class="ln thin" d="M60 130q0-80 50-80t50 80Z"/>
      <path class="ln s-soft" d="M90 150q-10-20 6-30M110 154q-8-24 8-36M130 150q-10-20 4-32"/>
      ${T(110, 172, 'けむりで ころす', 'tx-s')}
      ${A('M176 90h26')}
      ${comb(220, 70, 10, 4, 3, (i, j) => (i * j) % 2 ? '#e5b844' : WAX)}
      <path class="ln s-red" d="M216 60l70 60M286 60l-70 60"/>
      ${T(252, 172, 'すも こわれる', 'tx-s')}`,
  };

  F['bhy-643'] = {
    alt: '643ねん、にほんしょきに、くだらの たいし よほうが みつばちの す 4まいを みわやまに はなして かったが、ふえなかった と かかれて いる',
    box: '0 0 320 200',
    svg: `
      <path class="green" d="M20 170q80-120 140-120t140 120Z" opacity=".75"/><path class="ln thin" d="M20 170q80-120 140-120t140 120"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${110 + i * 26}" y="120" width="20" height="30" rx="4" style="fill:#f0e2b0"/><rect class="ln thin" x="${110 + i * 26}" y="120" width="20" height="30" rx="4"/>`).join('')}
      ${bee(140, 96, 0.6)}${bee(190, 90, 0.6)}
      ${T(160, 34, '643ねん みわやま', 'tx')}
      ${T(160, 192, 'すを 4まい はなしたが、ふえなかった', 'tx-s')}`,
  };

  F['bhy-kumano'] = {
    alt: 'えど じだいには ほんかくてきな ようほうが あちこちで はじまった。くまのの はちみつは じょうとうと され、1799ねんの ほん「にほんさんかいめいさんずえ」にも かかれた',
    box: '0 0 320 200',
    svg: `
      <rect class="white" x="50" y="30" width="110" height="140" rx="3"/><rect class="ln thin" x="50" y="30" width="110" height="140" rx="3"/>
      <rect class="blue" x="50" y="30" width="16" height="140"/>
      ${[0, 1, 2, 3, 4].map(i => `<path class="ln thin s-soft" d="M${140 - i * 16} 46v60"/>`).join('')}
      ${bee(110, 136, 0.7)}
      ${T(105, 190, '1799ねんの ほん', 'tx-s')}
      <rect class="yellow" x="210" y="80" width="60" height="70" rx="10"/><rect class="ln thin" x="210" y="80" width="60" height="70" rx="10"/><rect class="brown" x="220" y="66" width="40" height="16" rx="3"/>
      ${T(240, 120, 'くまの', 'tx-k')}${T(240, 172, 'くまのの みつ', 'tx-s')}`,
  };

  F['bhy-gora'] = {
    alt: 'くまのの こざがわ ちいきには、いまも「ゴーラ」と よばれる ミツバチの ための すばこが たくさん おかれて いる',
    box: '0 0 320 190',
    svg: `
      <rect class="brown" x="130" y="40" width="60" height="110" rx="6" opacity=".85"/><rect class="ln thin" x="130" y="40" width="60" height="110" rx="6"/>
      <path class="gray" d="M120 40h80l-6 -14h-68Z"/><path class="ln thin" d="M120 40h80l-6 -14h-68Z"/>
      <rect class="coal" x="152" y="130" width="16" height="6" rx="2"/>
      ${bee(220, 120, 0.7)}
      <path class="ln" d="M60 150h200"/>
      ${T(160, 176, 'ゴーラ（ミツバチの すばこ）', 'tx-s')}`,
  };

  F['bhy-beespace'] = {
    alt: '1851ねん、アメリカの ラングストロスは、ハチは じぶんが とおれる くらいの すきま（やく 6ミリ）は ろうで ふさがない ことに きづいた。これを「ビー・スペース（ハチの すきま）」と いう',
    box: '0 0 320 200',
    svg: `
      ${T(80, 26, 'せまい すきま', 'tx-s')}${T(241, 26, 'とおれる すきま', 'tx-s')}
      <rect class="white" x="30" y="40" width="40" height="120"/><rect class="ln thin" x="30" y="40" width="40" height="120"/>
      <rect class="white" x="84" y="40" width="40" height="120"/><rect class="ln thin" x="84" y="40" width="40" height="120"/>
      <rect x="70" y="40" width="14" height="120" style="fill:#e5b844"/>${T(77, 180, 'ふさぐ', 'tx-s')}
      <rect class="white" x="180" y="40" width="40" height="120"/><rect class="ln thin" x="180" y="40" width="40" height="120"/>
      <rect class="white" x="262" y="40" width="40" height="120"/><rect class="ln thin" x="262" y="40" width="40" height="120"/>
      <g transform="translate(241 100) rotate(90)">${bee(0, 0, 0.8)}</g>
      <path class="ln thin s-red" d="M220 170h42M220 164v12M262 164v12"/>${T(241, 190, 'やく 6ミリ', 'tx-s')}
      ${ng(112, 176)}${ok(294, 186)}`,
  };

  F['bhy-frame'] = {
    alt: '1852ねん10がつ5か、ラングストロスは「うごかせる わく」の すばこの とっきょを とった。すは わくの なかに つくられ、はこの よこや そこに くっつかない',
    box: '0 0 320 210',
    svg: `
      <path class="brown" d="M40 70h240v110H40Z" opacity=".55"/><path class="ln thin" d="M40 70h240v110H40Z"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="white" x="${62 + i * 36}" y="56" width="24" height="112"/><rect class="ln thin" x="${62 + i * 36}" y="56" width="24" height="112"/><rect x="${65 + i * 36}" y="66" width="18" height="96" style="fill:#e5b844;opacity:.7"/>`).join('')}
      ${T(160, 36, '1852ねん とっきょ', 'tx')}${T(160, 200, 'すは わくの なかだけ（はこに くっつかない）', 'tx-s')}`,
  };

  F['bhy-lift'] = {
    alt: 'わくを 1まいずつ もちあげて、すを こわさずに なかを みたり、はちみつを とったり できるように なった',
    box: '0 0 320 210',
    svg: `
      <path class="brown" d="M40 110h240v80H40Z" opacity=".55"/><path class="ln thin" d="M40 110h240v80H40Z"/>
      ${[0, 1, 3, 4, 5].map(i => `<rect class="white" x="${62 + i * 36}" y="100" width="24" height="80"/><rect class="ln thin" x="${62 + i * 36}" y="100" width="24" height="80"/>`).join('')}
      <rect class="white" x="134" y="20" width="24" height="84"/><rect class="ln thin" x="134" y="20" width="24" height="84"/>
      ${comb(140, 34, 4, 3, 9, () => '#e5b844')}
      ${A('M172 90v-50')}
      ${T(230, 50, 'もちあげて みる', 'tx-s')}${ok(290, 30)}`,
  };

  F['bhy-foundation'] = {
    alt: '1857ねん、ドイツの メーリングが、すの どだいに なる ろうの いた（じんこう すそ）を かんがえた',
    box: '0 0 320 190',
    svg: `
      <rect class="white" x="60" y="40" width="200" height="110"/><rect class="ln thin" x="60" y="40" width="200" height="110"/>
      ${comb(74, 52, 9, 12, 7, () => WAX)}
      ${T(160, 176, 'ろうの いた（1857ねん）', 'tx-s')}`,
  };

  F['bhy-extractor'] = {
    alt: '1865ねん、オーストリアの フルシュカが、わくを まわして はちみつを とびださせる きかい（えんしんぶんりき）を つくったと いわれる',
    box: '0 0 320 200',
    svg: `
      <path class="gray" d="M90 40h140v130H90Z" opacity=".6"/><path class="ln thin" d="M90 40h140v130H90Z"/>
      <rect class="white" x="120" y="60" width="30" height="70"/><rect class="ln thin" x="120" y="60" width="30" height="70"/>
      <rect class="white" x="170" y="60" width="30" height="70"/><rect class="ln thin" x="170" y="60" width="30" height="70"/>
      <path class="arw" d="M110 150q50 24 100 0"/>
      ${[[106, 90], [214, 84], [212, 110], [104, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:#e5b844"/>`).join('')}
      ${T(160, 192, 'まわして みつを とばす（1865ねん）', 'tx-s')}`,
  };

  F['bhy-1877'] = {
    alt: 'にほんには 1876ねんに セイヨウミツバチが いれられた。1877ねん12がつには、かんのうきょくが アメリカから イタリアしゅの ミツバチを かい、しんじゅくしけんじょうで にほんの ハチと くらべた',
    box: '0 0 320 200',
    svg: `
      <path class="blue" d="M20 150h280v30H20Z" opacity=".35"/>
      <path class="white" d="M40 140h80l-10 14H50Z"/><path class="ln thin" d="M40 140h80l-10 14H50Z"/><path class="ln thin" d="M80 140V100l24 30"/>
      ${A('M130 130h50')}
      <rect class="brown" x="200" y="90" width="40" height="50" rx="4" opacity=".85"/><rect class="brown" x="250" y="90" width="40" height="50" rx="4" opacity=".55"/>
      ${bee(220, 74, 0.7)}${bee(270, 76, 0.55)}
      ${T(80, 84, 'アメリカから', 'tx-s')}${T(245, 160, 'しんじゅく', 'tx-s')}
      ${T(160, 30, '1876〜1877ねん', 'tx')}`,
  };

  F['bhy-today'] = {
    alt: '2023ねん（れいわ5ねん）、にほんで つかう はちみつは やく 4まん5せんトン。にほんで とれたのは やく 2600トンで、やく 6パーセント。のこりは がいこくから',
    box: '0 0 320 190',
    svg: `
      <rect class="orange" x="30" y="70" width="${260 * 0.94}" height="40"/><rect class="yellow" x="${30 + 260 * 0.94}" y="70" width="${260 * 0.06}" height="40"/>
      <rect class="ln thin" x="30" y="70" width="260" height="40"/>
      ${T(140, 96, 'がいこく やく 4まん2せんトン', 'tx-k')}
      ${T(282, 136, 'にほん やく 6パーセント', 'tx-s', 'end')}${A('M282 124v-12')}
      ${T(160, 40, 'にほんで つかう はちみつ（2023ねん）', 'tx')}`,
  };

  F['bhy-people'] = window.AHA_TIMELINE([
    { y: 'むかし', t: 'どうくつの え', t2: 'がけの すから とる', c: 'gray' },
    { y: 'まえ2400', t: 'エジプト', t2: 'つちの つつの すばこ' },
    { y: '643', t: 'よほう（みわやま）', t2: 'にほんで かうが ふえず', c: 'red' },
    { y: '1799', t: 'にほんさんかいめいさんずえ', t2: 'くまのの みつ', c: 'red' },
    { y: '1851', t: 'ラングストロス', t2: 'ハチの すきま' },
    { y: '1852', t: 'とっきょ 9300ごう', t2: 'うごかせる わく' },
    { y: '1857', t: 'メーリング', t2: 'ろうの いた' },
    { y: '1865', t: 'フルシュカ', t2: 'みつを とばす きかい' },
    { y: '1877', t: 'かんのうきょく', t2: 'セイヨウミツバチを かう', c: 'red' },
  ], 'はちみつの とりかたの れきし。どうくつの え、きげんぜん2400ねんの エジプト、643ねんの みわやま、1799ねんの くまの、1851ねんの ラングストロス、1852ねんの とっきょ、1857ねんの メーリング、1865ねんの フルシュカ、1877ねんの かんのうきょく');

  F['bhy-look'] = {
    alt: 'みせで はちみつの びんの ラベルを みて、どこの くにで とれたかを たしかめる。こくさんと がいこくの ものを くらべて みる',
    box: '0 0 320 200',
    svg: `
      ${[[90, 'にほん', 'yellow'], [230, 'がいこく', 'orange']].map(([x, n, c]) => `
        <rect class="${c}" x="${x - 34}" y="60" width="68" height="100" rx="12" opacity=".9"/><rect class="ln thin" x="${x - 34}" y="60" width="68" height="100" rx="12"/>
        <rect class="brown" x="${x - 26}" y="42" width="52" height="20" rx="4"/>
        <rect class="white" x="${x - 26}" y="92" width="52" height="34" rx="3"/>${T(x, 114, n, 'tx-k')}`).join('')}
      ${T(160, 190, 'ラベルで とれた くにを みる', 'tx-s')}`,
  };
})();
