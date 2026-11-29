// アメンボ (2): きほん（カメムシの なかま・そだちかた・ふゆ）、ひみつ（はねの ながさ）、れきし（うみの アメンボ）、ことば（あめんぼう・みずうま）。
// アメンボは ちゃいろ、みずは みずいろ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const box = (x, y, w, h, cls = 'white', rx = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const timeline = window.AHA_TIMELINE;
  const BUG = '#8a6a4a';
  const eye = (x, y) => `<g transform="translate(${x} ${y})"><path class="white" d="M-16 0q16-14 32 0q-16 14-32 0Z"/><path class="ln thin" d="M-16 0q16-14 32 0q-16 14-32 0Z"/><circle class="coal" cx="0" cy="0" r="5"/></g>`;
  const person = (x, y, s = 1, cls = 'blue') => `<g transform="translate(${x} ${y}) scale(${s})"><circle class="pale" cx="0" cy="-60" r="13"/><circle class="ln thin" cx="0" cy="-60" r="13"/><path class="ln thin" d="M-5 -62h2M3 -62h2M-4 -55c3 2 5 2 8 0"/><path class="${cls}" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-14 -44h28l4 40h-36Z"/><path class="ln thin" d="M-8 -4v20M8 -4v20"/></g>`;
  const pond = (x, y, rx, ry) => `<ellipse class="glass" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse class="ln thin" style="stroke:#6a98bd" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
  const waterLine = (x1, x2, y, bottom = y + 40) => `<path class="glass" d="M${x1} ${y}H${x2}V${bottom}H${x1}Z"/><path class="ln thin" style="stroke:#6a98bd" d="M${x1} ${y}H${x2}"/>`;
  // うえから みた アメンボ（みぎむき）。wing: 'long' 'short' 'none'
  const top = (x, y, s = 1, rot = 0, o = {}) => {
    const st = `stroke:${o.col || BUG};stroke-width:1.6`;
    const body = o.col || BUG;
    const wing = o.wing === 'long' ? `<path class="yellow" d="M10 -3L-20 -2v4L10 3Z" opacity=".85"/><path class="ln thin" d="M10 -3L-20 -2v4L10 3Z"/>` : o.wing === 'short' ? `<path class="yellow" d="M10 -3L2 -2v4L10 3Z" opacity=".85"/><path class="ln thin" d="M10 -3L2 -2v4L10 3Z"/>` : '';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path class="ln" style="${st}" d="M14 -2l8 -8l7 -1M14 2l8 8l7 1"/>
    <path class="ln" style="${st}" d="M4 -3Q16 -22 40 -34M4 3Q16 22 40 34"/>
    <path class="ln" style="${st}" d="M-4 -3Q-18 -16 -46 -22M-4 3Q-18 16 -46 22"/>
    <ellipse cx="0" cy="0" rx="20" ry="4.5" style="fill:${body}"/><ellipse class="ln thin" cx="0" cy="0" rx="20" ry="4.5"/>
    <circle cx="22" cy="0" r="4" style="fill:${body}"/><circle class="ln thin" cx="22" cy="0" r="4"/>${wing}</g>`;
  };
  // よこから みた アメンボ（みぎむき）。x,y は みずの たかさ
  const side = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="ln" style="stroke:${BUG};stroke-width:1.8" d="M-6 -13Q-30 -26 -50 4M2 -13Q22 -28 46 4M14 -13q8 2 10 17"/>
    <ellipse cx="0" cy="-14" rx="22" ry="5" style="fill:${BUG}"/><ellipse class="ln thin" cx="0" cy="-14" rx="22" ry="5"/>
    <circle cx="23" cy="-15" r="4" style="fill:${BUG}"/><circle class="ln thin" cx="23" cy="-15" r="4"/></g>`;
  const fly = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="coal" cx="0" cy="0" rx="8" ry="4"/><ellipse class="white" cx="-2" cy="-6" rx="6" ry="3" opacity=".9"/><ellipse class="ln thin" cx="-2" cy="-6" rx="6" ry="3"/></g>`;
  const leafPile = (x, y) => `${[0, 1, 2, 3, 4].map(i => `<ellipse class="${['brown', 'orange', 'yellow', 'brown', 'orange'][i]}" cx="${x - 40 + i * 20}" cy="${y - (i % 2) * 6}" rx="22" ry="8" transform="rotate(${(i % 3) * 12 - 12} ${x - 40 + i * 20} ${y})" opacity=".9"/>`).join('')}`;
  const sun = (x, y, r = 14) => `<circle class="yellow" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r}"/>`;
  const bar = (x, y, w, h, cls) => `<rect class="${cls}" x="${x}" y="${y - h}" width="${w}" height="${h}"/><rect class="ln thin" x="${x}" y="${y - h}" width="${w}" height="${h}"/>`;

  // =============== きほん ===============
  F['water-strider-basics'] = {
    alt: 'アメンボは みずの うえに いるが、じつは カメムシの なかま。はりのような くちで、おちて きた むしの しるを すう',
    box: '0 0 320 190',
    svg: `
      ${pond(160, 120, 150, 54)}
      ${top(150, 118, 1.4)}${fly(222, 118, 1.1)}
      ${T(160, 30, 'カメムシの なかま', 'tx')}${T(160, 186, 'おちた むしの しるを すう', 'tx-s')}`,
  };

  const stinkbug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="green" d="M0 -30l22 14v26q0 18-22 24q-22-6-22-24v-26Z"/><path class="ln thin" d="M0 -30l22 14v26q0 18-22 24q-22-6-22-24v-26Z"/><path class="ln thin" d="M-22 -16h44M0 -16v50"/><circle class="green" cx="0" cy="-36" r="6"/><circle class="ln thin" cx="0" cy="-36" r="6"/><path class="ln thin" d="M-4 -40l-10-12M4 -40l10-12M-20 -4l-14-6M20 -4l14-6M-20 12l-14 6M20 12l14 6"/></g>`;
  F['wb-bug-family'] = {
    alt: 'アメンボは カメムシもく（はんしもく）アメンボかの むし。にほんに 20しゅ いじょう、せかいに やく1000しゅ',
    box: '0 0 320 190',
    svg: `
      ${stinkbug(80, 100, 1.3)}${top(230, 100, 1.3, -90)}
      ${T(80, 168, 'カメムシ', 'tx')}${T(230, 168, 'アメンボ', 'tx')}${T(155, 104, 'なかま', 'tx-s')}
      ${T(160, 24, 'にほん 20しゅ いじょう・せかい やく1000しゅ', 'tx-s')}`,
  };

  F['wb-rostrum'] = {
    alt: 'アメンボの くちは、あたまの まえから でる はり（こうふん）。えものに さして、うごけなく する だえきを いれ、しるを すう',
    box: '0 0 320 180',
    svg: `
      <ellipse cx="110" cy="90" rx="70" ry="18" style="fill:${BUG}"/><ellipse class="ln thin" cx="110" cy="90" rx="70" ry="18"/>
      <circle cx="190" cy="86" r="16" style="fill:${BUG}"/><circle class="ln thin" cx="190" cy="86" r="16"/>
      <path class="ln" style="stroke:#5a3e22;stroke-width:3" d="M204 92l46 22"/>
      ${fly(270, 120, 2)}
      ${T(226, 150, 'はりの くち', 'tx')}${L('M226 138l-4-26')}
      ${T(100, 150, 'しるを すう', 'tx-s')}`,
  };

  F['wb-prey'] = {
    alt: 'みずの おもてに おちた ちいさな むしを、まえあしで つかまえて しるを すう',
    box: '0 0 320 170',
    svg: `
      ${waterLine(0, 320, 110, 170)}
      ${side(130, 110, 1.6)}${fly(220, 108, 1.4)}
      <circle class="ln thin s-blue" cx="220" cy="112" r="14" opacity=".6"/><circle class="ln thin s-blue" cx="220" cy="112" r="24" opacity=".4"/>
      ${T(160, 40, 'まえあしで つかまえる', 'tx')}`,
  };

  F['wb-sizes'] = {
    alt: 'アメンボの おおきさは しゅるいで ちがう。シマアメンボは 5〜7ミリ、ナミアメンボは 11〜16ミリ、オオアメンボは 19〜27ミリ',
    box: '0 0 320 200',
    svg: `
      ${top(50, 90, 0.42, -90, { col: '#c7a14e' })}${top(150, 90, 0.85, -90)}${top(260, 90, 1.4, -90)}
      ${T(50, 178, 'シマアメンボ', 'tx-s')}${T(150, 178, 'ナミアメンボ', 'tx-s')}${T(260, 178, 'オオアメンボ', 'tx-s')}
      ${T(50, 194, '5〜7ミリ', 'tx-s')}${T(150, 194, '11〜16ミリ', 'tx-s')}${T(260, 194, '19〜27ミリ', 'tx-s')}`,
  };

  F['wb-sizes-ruler'] = {
    alt: 'からだの ながさを ものさしで くらべる。いちばん おおきい オオアメンボは、シマアメンボの 4ばいくらい',
    box: '0 0 320 150',
    svg: `
      <rect class="yellow" x="20" y="90" width="280" height="26" rx="3"/><rect class="ln thin" x="20" y="90" width="280" height="26" rx="3"/>
      ${Array.from({ length: 29 }, (_, i) => L(`M${20 + i * 10} 90v${i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6}`)).join('')}
      ${T(20, 134, '0', 'tx-s')}${T(120, 134, '10ミリ', 'tx-s')}${T(220, 134, '20ミリ', 'tx-s')}
      <rect class="brown" x="20" y="70" width="${7 * 10}" height="8" rx="4" opacity=".55"/><rect class="brown" x="20" y="56" width="${16 * 10}" height="8" rx="4"/><rect class="brown" x="20" y="42" width="${27 * 10}" height="8" rx="4" opacity=".9"/>
      ${T(96, 78, 'シマ', 'tx-s', 'start')}${T(186, 64, 'ナミ', 'tx-s', 'start')}${T(250, 36, 'オオ', 'tx-s')}`,
  };

  F['wb-pair'] = {
    alt: 'メスは オスを せなかに のせた まま、ものを つたって みずの なかに もぐって たまごを うむ',
    box: '0 0 320 200',
    svg: `
      ${waterLine(0, 320, 70, 200)}
      <path class="green" d="M210 200V40" style="stroke:#2e8a63;stroke-width:5;fill:none"/><ellipse class="green" cx="226" cy="120" rx="16" ry="6"/><ellipse class="green" cx="194" cy="150" rx="16" ry="6"/>
      <g transform="translate(176 110) rotate(70)">${top(0, 0, 0.9)}${top(-4, 0, 0.62, 0, { col: '#5a3e22' })}</g>
      ${T(90, 50, 'オスを のせた まま', 'tx-s')}${T(90, 130, 'みずに もぐる', 'tx')}${A('M130 126l30-6')}`,
  };

  F['wb-eggs'] = {
    alt: 'メスは みずから つきでた くさに つかまり、はうように みずに もぐって、はや くきに たまごを うみつける',
    box: '0 0 320 200',
    svg: `
      ${waterLine(0, 320, 60, 200)}
      <path d="M160 200V20" style="stroke:#2e8a63;stroke-width:5;fill:none"/>
      <ellipse class="green" cx="186" cy="120" rx="26" ry="9" transform="rotate(-15 186 120)"/><ellipse class="ln thin" cx="186" cy="120" rx="26" ry="9" transform="rotate(-15 186 120)"/>
      ${[0, 1, 2, 3, 4].map(i => `<ellipse class="white" cx="${172 + i * 7}" cy="${124 - i * 2}" rx="2.6" ry="1.6"/><ellipse class="ln thin" cx="${172 + i * 7}" cy="${124 - i * 2}" rx="2.6" ry="1.6"/>`).join('')}
      ${T(250, 150, 'はに たまご', 'tx')}${L('M232 142l-26-14')}
      ${T(80, 40, 'みずの おもて', 'tx-s')}${T(80, 110, 'みずの なか', 'tx-s')}`,
  };

  F['wb-instars'] = {
    alt: 'たまごから かえった こどもは、さなぎに ならず、5かい かわを ぬいで おとなに なる',
    box: '0 0 320 160',
    svg: `
      <ellipse class="white" cx="22" cy="80" rx="7" ry="4"/><ellipse class="ln thin" cx="22" cy="80" rx="7" ry="4"/>
      ${[0, 1, 2, 3, 4].map(i => top(60 + i * 38, 80, 0.3 + i * 0.07)).join('')}
      ${top(282, 80, 0.8, 0, { wing: 'long' })}
      ${T(22, 120, 'たまご', 'tx-s')}${T(136, 128, 'こども（5かい ぬぐ）', 'tx-s')}${T(282, 128, 'おとな', 'tx-s')}
      ${T(160, 30, 'さなぎに ならない', 'tx')}`,
  };

  F['wb-nymph-adult'] = {
    alt: 'こどもの アメンボは、おとなと ほとんど おなじ かたち。はねが ない だけ',
    box: '0 0 320 160',
    svg: `
      ${pond(160, 86, 150, 50)}
      ${top(90, 86, 0.6)}${top(220, 86, 1.1, 0, { wing: 'long' })}
      ${T(90, 152, 'こども', 'tx')}${T(220, 152, 'おとな', 'tx')}${T(160, 26, 'おなじ かたち', 'tx-s')}`,
  };

  F['wb-three-gens'] = {
    alt: 'こうちの ナミアメンボは、1987〜1995ねんには 1ねんに 3かい せだいを くりかえし、おとなで ふゆを こして いた',
    box: '0 0 320 160',
    svg: `
      <path class="ln thin s-soft" d="M30 90h260"/>
      ${['はる', 'なつ', 'あき', 'ふゆ'].map((t, i) => T(60 + i * 70, 130, t, 'tx-s')).join('')}
      ${[0, 1, 2].map(i => `<circle class="yellow" cx="${70 + i * 70}" cy="90" r="12"/><circle class="ln thin" cx="${70 + i * 70}" cy="90" r="12"/>${T(70 + i * 70, 95, i + 1, 'tx-k')}`).join('')}
      ${top(270, 90, 0.5)}
      ${T(160, 40, '1ねんに 3せだい', 'tx')}${T(270, 66, 'ふゆごし', 'tx-s')}`,
  };

  F['wb-winter'] = {
    alt: 'ふゆは みずを はなれ、はやしの じめんの おちばの したなどで おとなの まま すごし、はるさき また とんで みずに もどる',
    box: '0 0 320 190',
    svg: `
      ${pond(70, 150, 60, 20)}
      <path class="green" d="M220 40q30-30 60 0q20 30-30 40q-50-10-30-40Z"/><rect class="brown" x="244" y="76" width="12" height="70"/>
      ${leafPile(240, 156)}
      ${top(236, 150, 0.45, 0, { wing: 'long' })}
      ${A('M120 140q40-40 90 0')}
      ${T(70, 186, 'いけ', 'tx-s')}${T(240, 186, 'おちばの した', 'tx-s')}${T(165, 100, 'あきに', 'tx-s')}`,
  };

  F['wb-wing-link'] = {
    alt: 'おとなの アメンボには、はねの ながい ものと みじかい ものが いる',
    box: '0 0 320 140',
    svg: `
      ${top(90, 70, 1.3, 0, { wing: 'long' })}${top(230, 70, 1.3, 0, { wing: 'short' })}
      ${T(90, 128, 'ながい はね', 'tx-s')}${T(230, 128, 'みじかい はね', 'tx-s')}`,
  };

  F['wb-look'] = {
    alt: 'いけや すいろで、おおきい アメンボと ちいさい アメンボを きしから みくらべる。ちいさいのは こどもかも しれない。みずべに みを のりださない',
    box: '0 0 320 200',
    svg: `
      ${pond(150, 130, 140, 50)}
      ${top(110, 130, 1.1, 0, { wing: 'long' })}${top(200, 120, 0.5)}${top(190, 150, 0.4)}
      ${person(286, 190, 0.9, 'green')}${eye(250, 70)}
      ${T(150, 40, 'おおきい？ ちいさい？', 'tx')}`,
  };

  // =============== ひみつ（はね） ===============
  F['water-strider-wings'] = {
    alt: 'おなじ しゅるいの アメンボの なかに、はねが おしりの さきまで ある ものと、みじかい ものが いる',
    box: '0 0 320 160',
    svg: `
      ${pond(160, 86, 150, 56)}
      ${top(90, 86, 1.6, 0, { wing: 'long' })}${top(230, 86, 1.6, 0, { wing: 'short' })}
      ${T(90, 154, 'ながい はね', 'tx-s')}${T(230, 154, 'みじかい はね', 'tx-s')}`,
  };

  F['wg-two-forms'] = {
    alt: 'アメンボの おおくの しゅるいで、はねの ある かたと ない かた、または ながい はねの かたと みじかい はねの かたが、おなじ しゅるいの なかに あらわれる',
    box: '0 0 320 150',
    svg: `
      ${top(60, 70, 1.0, -90, { wing: 'long' })}${top(160, 70, 1.0, -90, { wing: 'short' })}${top(260, 70, 1.0, -90)}
      ${T(60, 140, 'ながい はね', 'tx-s')}${T(160, 140, 'みじかい はね', 'tx-s')}${T(260, 140, 'はね なし', 'tx-s')}`,
  };

  F['wg-species'] = {
    alt: 'ナミアメンボの おとなには ながい はねと みじかい はねが あり、シマアメンボの おとなは ふつう はねが なく、ときどき ながい はねの ものが いる',
    box: '0 0 320 170',
    svg: `
      ${box(20, 30, 130, 110, 'white', 8)}${box(170, 30, 130, 110, 'white', 8)}
      ${top(60, 90, 0.8, -90, { wing: 'long' })}${top(110, 90, 0.8, -90, { wing: 'short' })}
      ${top(215, 90, 0.5, -90, { col: '#c7a14e' })}${top(258, 90, 0.5, -90, { col: '#c7a14e', wing: 'long' })}
      ${T(85, 162, 'ナミアメンボ', 'tx-s')}${T(235, 162, 'シマアメンボ', 'tx-s')}
      ${T(258, 54, 'ときどき', 'tx-s')}`,
  };

  F['wg-fly'] = {
    alt: 'はねの ある アメンボは とぶ ことが できて、ほかの いけへ うつるのに むいて いると かんがえられて きた',
    box: '0 0 320 180',
    svg: `
      ${pond(70, 150, 60, 18)}${pond(250, 150, 60, 18)}
      ${top(160, 70, 1.0, -20, { wing: 'long' })}<path class="white" d="M156 66l-20-26 10 0 16 22Z" opacity=".8"/>
      ${A('M90 130q60-90 140 0')}
      ${T(70, 178, 'いけ', 'tx-s')}${T(250, 178, 'べつの いけ', 'tx-s')}`,
  };

  F['wg-eggs'] = {
    alt: 'ながい はねの メスが さいしょに うむ たまごの かずは、みじかい はねの メスより はっきり すくなかった',
    box: '0 0 320 190',
    svg: `
      ${bar(70, 150, 50, 50, 'yellow')}${bar(200, 150, 50, 100, 'yellow')}
      ${top(95, 172, 0.5, 0, { wing: 'long' })}${top(225, 172, 0.5, 0, { wing: 'short' })}
      ${T(95, 90, 'すくない', 'tx-s')}${T(225, 40, 'おおい', 'tx-s')}
      ${T(160, 20, 'さいしょの たまごの かず', 'tx')}`,
  };

  F['wg-daylength'] = {
    alt: 'こどもの ときに ひが みじかい じょうけんで そだつと、おもに ながい はねに なって ふゆごもりし、ひが ながいと みじかい はねに なって たまごを うんだ（1991ねん）',
    box: '0 0 320 194',
    svg: `
      ${box(20, 30, 130, 120, 'pale', 8)}${box(170, 30, 130, 120, 'glass', 8)}
      ${sun(50, 56, 10)}<rect class="coal" x="70" y="48" width="70" height="16" rx="4"/>
      ${sun(200, 56, 10)}<rect class="yellow" x="220" y="48" width="70" height="16" rx="4" opacity=".8"/>
      ${top(85, 108, 0.8, 0, { wing: 'long' })}${top(235, 108, 0.8, 0, { wing: 'short' })}
      ${T(85, 168, 'ひが みじかい', 'tx-s')}${T(85, 184, '→ ながい はね', 'tx-s')}${T(235, 168, 'ひが ながい', 'tx-s')}${T(235, 184, '→ みじかい はね', 'tx-s')}`,
  };

  F['wg-table'] = {
    alt: 'ひが みじかい あきに そだつと ながい はねが おおく ふゆごもり、ひが ながい なつに そだつと みじかい はねが おおく すぐ たまごを うむ',
    box: '0 0 320 160',
    svg: `
      ${box(20, 30, 130, 100, 'orange', 8)}${box(170, 30, 130, 100, 'green', 8)}
      ${T(85, 56, 'あき', 'tx-k')}${T(235, 56, 'なつ', 'tx-k')}
      ${top(85, 90, 0.7, 0, { wing: 'long' })}${top(235, 90, 0.7, 0, { wing: 'short' })}
      ${T(85, 150, 'ふゆごもりへ', 'tx-s')}${T(235, 150, 'すぐ たまご', 'tx-s')}`,
  };

  F['wg-muscle'] = {
    alt: '1995ねんには、ふゆの まえの おとなの やく60パーセントが、とぶ ための きんにくを そだてて いた',
    box: '0 0 320 170',
    svg: `
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => top(40 + (i % 5) * 60, 60 + Math.floor(i / 5) * 56, 0.55, 0, { wing: 'long', col: i < 6 ? BUG : '#c9b79a' })).join('')}
      ${T(160, 160, '10ぴきの うち 6ぴきが とべる きんにく（1995ねん）', 'tx-s')}`,
  };

  F['wg-density'] = {
    alt: 'たくさん いっしょに そだてると、すこしで そだてた ときより、ながい はねの おとなが おおく なった',
    box: '0 0 320 180',
    svg: `
      ${box(20, 30, 130, 110, 'white', 8)}${box(170, 30, 130, 110, 'white', 8)}
      ${[0, 1].map(i => top(60 + i * 50, 85, 0.5, 0, { wing: i ? 'short' : 'long' })).join('')}
      ${[0, 1, 2, 3, 4, 5].map(i => top(200 + (i % 3) * 40, 60 + Math.floor(i / 3) * 50, 0.45, 0, { wing: i === 5 ? 'short' : 'long' })).join('')}
      ${T(85, 164, 'すこし', 'tx-s')}${T(235, 164, 'たくさん → ながい はね', 'tx-s')}`,
  };

  F['wg-generations'] = {
    alt: 'こうちしの ナミアメンボの せだいの かずは、1987〜1995ねんの 1ねんに 3かいから、2007ねんに 4かい いじょう、2010〜2011ねんに 5かいに ふえた',
    box: '0 0 320 190',
    svg: `
      ${bar(50, 150, 50, 60, 'yellow')}${bar(140, 150, 50, 80, 'orange')}${bar(230, 150, 50, 100, 'red')}
      ${T(75, 82, '3かい', 'tx')}${T(165, 62, '4かい〜', 'tx')}${T(255, 42, '5かい', 'tx')}
      ${T(75, 170, '1987〜95', 'tx-s')}${T(165, 170, '2007', 'tx-s')}${T(255, 170, '2010〜11', 'tx-s')}
      ${T(160, 20, '1ねんの せだいの かず', 'tx-s')}`,
  };

  F['wg-critical'] = {
    alt: 'ふゆごもりに はいる ひの ながさの さかいめが、1991ねんより 2002ねんの ほうが みじかく なって いた',
    box: '0 0 320 170',
    svg: `
      ${T(40, 64, '1991', 'tx', 'start')}${T(40, 124, '2002', 'tx', 'start')}
      <rect class="yellow" x="90" y="50" width="${13 * 14}" height="18" rx="4"/><rect class="ln thin" x="90" y="50" width="${13 * 14}" height="18" rx="4"/>
      <rect class="yellow" x="90" y="110" width="150" height="18" rx="4" opacity=".8"/><rect class="ln thin" x="90" y="110" width="150" height="18" rx="4"/>
      ${T(160, 160, 'この ながさより ひが みじかいと ふゆごもり', 'tx-s')}${T(160, 30, 'さかいめが みじかく なった', 'tx')}`,
  };

  F['wg-muscle-drop'] = {
    alt: 'ふゆの まえに とぶ きんにくを もつ アメンボは、1995ねんの やく60パーセントから、2012〜2014ねんに 34.5〜8.5パーセント、2015ねんどに 0パーセントに へった',
    box: '0 0 320 190',
    svg: `
      <path class="ln thin" d="M40 150H300M40 150V30"/>
      ${bar(60, 150, 50, 60 * 1.6, 'blue')}${bar(150, 150, 50, 34.5 * 1.6, 'blue')}<rect class="blue" x="150" y="${150 - 8.5 * 1.6}" width="50" height="${8.5 * 1.6}" opacity=".4"/>${bar(240, 150, 50, 1, 'blue')}
      ${T(85, 46, 'やく60%', 'tx-s')}${T(175, 88, '34.5〜8.5%', 'tx-s')}${T(265, 140, '0%', 'tx-s')}
      ${T(85, 170, '1995', 'tx-s')}${T(175, 170, '2012〜14', 'tx-s')}${T(265, 170, '2015', 'tx-s')}
      ${T(170, 20, 'とぶ きんにくを もつ わりあい', 'tx-s')}`,
  };

  F['wg-winter-link'] = {
    alt: 'むかしは とんで はやしの おちばの したへ、いまは きしべで ふゆを こす ものの ほうが はるまで いきのこりやすく なったと かんがえられて いる',
    box: '0 0 320 170',
    svg: `
      ${pond(70, 130, 60, 20)}${leafPile(250, 136)}
      ${A('M120 120q60-50 110 0')}${top(110, 112, 0.4, 0)}
      ${T(170, 60, 'むかし', 'tx-s')}${T(70, 164, 'いま：きしべ', 'tx-s')}${T(250, 164, 'はやし', 'tx-s')}`,
  };

  F['wg-look'] = {
    alt: 'いけの アメンボの せなかを きしから みて、はねが おしりの さきまで とどいて いるか、みじかいかを みくらべる。きせつで ちがうか よそうする',
    box: '0 0 320 190',
    svg: `
      ${pond(140, 120, 130, 50)}
      ${top(100, 110, 1.1, 0, { wing: 'long' })}${top(190, 136, 1.1, 0, { wing: 'short' })}
      ${eye(280, 60)}${A('M264 66l-40 30')}
      ${T(140, 40, 'はねは ながい？ みじかい？', 'tx')}${T(150, 186, 'きしから みるだけ', 'tx-s')}`,
  };

  // =============== れきし（うみの アメンボ） ===============
  const waves = (y, x1 = 0, x2 = 320) => `<path class="glass" d="M${x1} ${y}${Array.from({ length: Math.ceil((x2 - x1) / 40) }, () => 'q10-6 20 0t20 0').join('')}V${y + 70}H${x1}Z"/><path class="ln thin" style="stroke:#6a98bd" d="M${x1} ${y}${Array.from({ length: Math.ceil((x2 - x1) / 40) }, () => 'q10-6 20 0t20 0').join('')}"/>`;
  const ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-50 0h100l-14 20h-72Z"/><path class="ln thin" d="M-50 0h100l-14 20h-72Z"/><path class="ln thin" d="M-20 0v-60M20 0v-50"/><path class="white" d="M-18 -56l30 26h-30ZM22 -46l24 22h-24Z"/><path class="ln thin" d="M-18 -56l30 26h-30ZM22 -46l24 22h-24Z"/></g>`;
  const sea = (x, y, s = 1) => top(x, y, s, 0, { col: '#3d4a52' });

  F['water-strider-history'] = {
    alt: 'りくから とおく はなれた うみの うえで くらす アメンボの なかま（ウミアメンボ）が いる。からだは 4ミリほどで、はねが ない',
    box: '0 0 320 190',
    svg: `
      ${waves(110)}
      ${sea(150, 112, 1.6)}
      <path class="ln thin s-soft" d="M20 60h80M30 72h50"/>
      ${T(160, 40, 'うみの まんなかで くらす', 'tx')}${T(160, 176, 'からだは 4ミリほど', 'tx-s')}`,
  };

  F['wsh-rurik'] = {
    alt: 'ロシアの ぐんかん リューリクごうの せかいいっしゅうの こうかい（1815〜1818ねん）に のった せんいの エッシュショルツが、1822ねんに なまえを つけた',
    box: '0 0 320 190',
    svg: `
      ${waves(140)}${ship(110, 140, 1.1)}
      ${person(240, 150, 1.0, 'gray')}
      ${T(110, 40, '1815〜1818ねん', 'tx')}${T(240, 186, 'エッシュショルツ', 'tx-s')}`,
  };

  F['wsh-1822'] = {
    alt: '1822ねん、エッシュショルツは さいしょの はっぴょうで 3しゅを かいた。その うち 2しゅは いまの ツヤウミアメンボと コガタウミアメンボ',
    box: '0 0 320 170',
    svg: `
      ${box(30, 30, 110, 120, 'white', 4)}${[0, 1, 2].map(i => sea(85, 60 + i * 34, 0.6)).join('')}
      ${T(85, 22, '1822ねん 3しゅ', 'tx')}
      ${T(230, 76, 'ツヤウミアメンボ', 'tx-s')}${T(230, 100, 'コガタウミアメンボ', 'tx-s')}${T(230, 124, 'など', 'tx-s')}`,
  };

  F['wsh-quiet'] = {
    alt: '1822ねんから 1883ねんまで、この むしの ろんぶんは ほとんど でなかった',
    box: '0 0 320 140',
    svg: `
      <path class="ln thin s-soft" d="M30 80h260"/>
      <circle class="yellow" cx="40" cy="80" r="8"/><circle class="ln thin" cx="40" cy="80" r="8"/><circle class="green" cx="280" cy="80" r="8"/><circle class="ln thin" cx="280" cy="80" r="8"/>
      ${T(40, 110, '1822', 'tx-s')}${T(280, 110, '1883', 'tx-s')}${T(160, 60, 'ほとんど ろんぶんが ない', 'tx-s')}`,
  };

  F['wsh-challenger'] = {
    alt: 'ちょうさせん チャレンジャーごうは 1872〜1876ねんに せかいの うみを しらべた。あつめた ウミアメンボを ホワイトが 1883ねんに 11しゅに まとめた',
    box: '0 0 320 190',
    svg: `
      ${waves(140)}${ship(90, 140, 1.0)}
      ${box(190, 40, 110, 90, 'white', 4)}${T(245, 74, '11しゅ', 'tx-b')}${T(245, 98, 'うち 6しゅは', 'tx-s')}${T(245, 114, 'あたらしい', 'tx-s')}
      ${T(90, 40, '1872〜1876ねん', 'tx-s')}${T(245, 30, '1883ねん', 'tx-s')}`,
  };

  F['wsh-esaki'] = {
    alt: 'にほんの かいがんの ちかくに すむ ウミアメンボと シロウミアメンボは、1924ねんに えさきが なまえを つけた',
    box: '0 0 320 170',
    svg: `
      <path class="green" d="M0 120q60-30 120-10t80 0V170H0Z"/><path class="ln thin" d="M0 120q60-30 120-10t80 0"/>
      ${waves(120, 200, 320)}
      ${sea(250, 122, 0.8)}${top(290, 140, 0.6, 0, { col: '#b8c0c4' })}
      ${T(260, 40, '1924ねん', 'tx')}${T(80, 156, 'にほんの かいがん', 'tx-k')}`,
  };

  F['wsh-cheng'] = {
    alt: 'スクリップスかいようけんきゅうじょに 1970ねんに きた チェンはかせが しらべはじめた。1973ねんには けんきゅうせんで ひょうほんを あつめた',
    box: '0 0 320 190',
    svg: `
      ${waves(140)}${ship(220, 140, 0.9)}
      ${person(80, 150, 1.0, 'red')}
      <path class="ln thin" d="M100 110l30 -10"/><circle class="white" cx="140" cy="96" r="10"/><circle class="ln thin" cx="140" cy="96" r="10"/>
      ${T(80, 186, 'チェンはかせ 1970ねん〜', 'tx-s')}${T(220, 60, '1973ねん', 'tx-s')}`,
  };

  F['wsh-handful'] = {
    alt: '1985ねん、チェンはかせは「10ねんほど まえまで、この むしを しって いたのは ひとにぎりの こんちゅうがくしゃ だけ だっただろう」と かいた',
    box: '0 0 320 160',
    svg: `
      ${person(60, 130, 0.8, 'gray')}${person(110, 130, 0.8, 'gray')}${person(160, 130, 0.8, 'gray')}
      ${box(200, 40, 100, 70, 'white', 8)}${sea(250, 76, 0.7)}
      ${T(110, 156, 'ひとにぎりの ひと', 'tx-s')}${T(250, 30, 'しって いた？', 'tx-s')}`,
  };

  F['wsh-table'] = {
    alt: 'ウミアメンボは やく50しゅ。がいように すむのは 5しゅだけ。あたたかい うみに いて、せかいの うみの ほぼ はんぶんに いる',
    box: '0 0 320 190',
    svg: `
      <ellipse class="glass" cx="160" cy="100" rx="140" ry="60"/><ellipse class="ln thin" cx="160" cy="100" rx="140" ry="60"/>
      <path class="yellow" d="M20 100q140-40 280 0q-140 40-280 0Z" opacity=".55"/>
      ${T(160, 24, 'やく50しゅ（がいようは 5しゅ）', 'tx-s')}${T(160, 106, 'あたたかい うみ', 'tx')}${T(160, 180, 'せかいの うみの ほぼ はんぶん', 'tx-s')}`,
  };

  F['wsh-body'] = {
    alt: 'ウミアメンボは とぶ ことも もぐる ことも できない。なみで みずに おしこまれても、からだの けが くうきを ためて いきが できる',
    box: '0 0 320 190',
    svg: `
      ${waves(80)}
      ${sea(80, 82, 1.2)}
      <g transform="translate(220 128)">${sea(0, 0, 1.0)}</g>
      <ellipse cx="220" cy="128" rx="28" ry="9" style="fill:#fffdf8;opacity:.5"/><ellipse class="ln thin" cx="220" cy="128" rx="28" ry="9" style="stroke:#fffdf8"/>
      ${T(80, 40, 'はね なし', 'tx')}${T(220, 40, 'くうきの まく', 'tx')}${L('M220 48v60')}`,
  };

  F['wsh-japan'] = {
    alt: 'こうちだいがくの はらださんたちは、けんきゅうせんで がいようの ウミアメンボを あつめて、あつさへの つよさを くらべた。コガタウミアメンボが いちばん あつさに つよかった',
    box: '0 0 320 180',
    svg: `
      ${waves(130)}${ship(80, 130, 0.9)}
      <rect class="white" x="210" y="40" width="20" height="90" rx="10"/><rect class="ln thin" x="210" y="40" width="20" height="90" rx="10"/><rect class="red" x="214" y="60" width="12" height="66" rx="6"/>
      ${sea(270, 126, 0.6)}
      ${T(260, 30, 'あつさに つよい', 'tx-s')}${T(80, 40, 'けんきゅうせん', 'tx-s')}`,
  };

  const feather = (x, y) => `<path class="white" d="M${x - 24} ${y}q24-12 48 0q-24 8-48 0Z"/><path class="ln thin" d="M${x - 24} ${y}q24-12 48 0q-24 8-48 0ZM${x - 28} ${y + 2}h56"/>`;
  F['wsh-substrate'] = {
    alt: 'たまごは うみに うかぶ もの、とりの はね、きぎれ、かいがら、しょくぶつの たね、タールの かたまりに うみつけられる',
    box: '0 0 320 170',
    svg: `
      ${waves(100)}
      ${feather(50, 98)}<rect class="brown" x="100" y="92" width="50" height="10" rx="4"/>
      <path class="pink" d="M180 98q14-16 28 0Z"/><circle class="coal" cx="250" cy="98" r="8"/>
      ${[0, 1, 2].map(i => `<ellipse class="white" cx="${118 + i * 7}" cy="92" rx="2.4" ry="1.6"/>`).join('')}
      ${T(50, 140, 'はね', 'tx-s')}${T(125, 140, 'きぎれ', 'tx-s')}${T(194, 140, 'かいがら', 'tx-s')}${T(250, 140, 'タール', 'tx-s')}
      ${T(160, 30, 'うかぶ ものに たまごを うむ', 'tx')}`,
  };

  F['wsh-rare'] = {
    alt: 'きたたいへいようの まんなかでは、たまごを うめる かたい ものは、うかぶ き・かるいし・かいがらの ような めったに ない もの だけ だった',
    box: '0 0 320 160',
    svg: `
      ${waves(90)}
      <rect class="brown" x="230" y="83" width="40" height="9" rx="4"/>
      ${T(160, 40, 'うみは ひろい、あしばは すくない', 'tx')}${T(250, 130, 'めったに ない', 'tx-k')}`,
  };

  F['wsh-plastic'] = {
    alt: 'きたたいへいようの プラスチックの こまかい かけらは 100ばいに ふえた。1972〜1973ねんは たまごと かんけい なかったが、2009〜2010ねんは プラスチックが おおい ところほど たまごが おおかった',
    box: '0 0 320 200',
    svg: `
      ${box(20, 30, 130, 120, 'glass', 8)}${box(170, 30, 130, 120, 'glass', 8)}
      <rect class="red" x="70" y="96" width="10" height="6"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect class="${['red', 'blue', 'yellow'][i % 3]}" x="${186 + (i % 3) * 38}" y="${56 + Math.floor(i / 3) * 30}" width="10" height="6"/>`).join('')}
      ${[0, 1, 2, 3, 4].map(i => `<ellipse class="white" cx="${191 + (i % 3) * 38}" cy="${53 + Math.floor(i / 3) * 30}" rx="2.4" ry="1.6"/><ellipse class="ln thin" cx="${191 + (i % 3) * 38}" cy="${53 + Math.floor(i / 3) * 30}" rx="2.4" ry="1.6"/>`).join('')}
      ${T(85, 22, '1972〜73ねん', 'tx-s')}${T(235, 22, '2009〜10ねん', 'tx-s')}
      ${T(85, 172, 'プラスチック すこし', 'tx-s')}${T(235, 172, '100ばい・たまごも', 'tx-s')}`,
  };

  F['wsh-people'] = {
    alt: 'ウミアメンボの ことは、エッシュショルツ、ホワイト、えさき、チェン、ゴールドスタインたちが すこしずつ あきらかに した',
    box: '0 0 320 150',
    svg: `
      ${[['なまえ', 'white'], ['11しゅ', 'white'], ['にほん', 'pale'], ['くらし', 'yellow'], ['たまご', 'blue']].map(([t, c], i) => `${box(8 + i * 62, 40, 56, 50, c, 8)}${T(36 + i * 62, 70, t, c === 'blue' ? 'tx-k' : 'tx-s')}`).join('')}
      ${A('M20 112h280')}${T(160, 136, '1822 → 2012', 'tx-s')}`,
  };

  F['wsh-timeline'] = timeline([
    { y: '1815', t: 'リューリクごうの せかいいっしゅう', c: 'white' },
    { y: '1822', t: 'エッシュショルツが なまえを つける', c: 'yellow' },
    { y: '1872', t: 'チャレンジャーごうの ちょうさ', t2: '（〜1876ねん）', c: 'white' },
    { y: '1883', t: 'ホワイトが 11しゅに まとめる', c: 'green' },
    { y: '1924', t: 'えさきが にほんの 2しゅに なまえ', c: 'pale' },
    { y: '1970', t: 'チェンはかせが しらべはじめる', c: 'red' },
    { y: '1985', t: 'チェンはかせの まとめ（44しゅ）', c: 'orange' },
    { y: '2012', t: 'プラスチックに たまごが ふえた', c: 'blue' },
  ], 'うみの アメンボの れきし。1815ねん リューリクごう、1822ねん エッシュショルツ、1872〜1876ねん チャレンジャーごう、1883ねん ホワイト、1924ねん えさき、1970ねん チェンはかせ、1985ねん まとめ、2012ねん プラスチックと たまご');

  F['wsh-look'] = {
    alt: 'うみべで、うちあげられた とりの はね、きぎれ、かいがら、プラスチックを みくらべて、うみに うかぶ あしばに なりそうな ものを かんがえる。ひろったり さわったり しない',
    box: '0 0 320 190',
    svg: `
      <path class="yellow" d="M0 120h320v70H0Z" opacity=".7"/>${waves(80, 0, 320).replace('V150', 'V120')}
      ${feather(60, 140)}<rect class="brown" x="110" y="146" width="40" height="9" rx="4"/><path class="pink" d="M180 152q12-14 24 0Z"/><rect class="blue" x="234" y="146" width="16" height="8"/>
      ${eye(270, 40)}${person(30, 110, 0.7, 'green')}
      ${T(160, 186, 'みるだけ・ひろわない', 'tx-s')}`,
  };

  // =============== ことば ===============
  const candy = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect class="orange" x="-15" y="-10" width="30" height="20" rx="10"/><rect class="ln thin" x="-15" y="-10" width="30" height="20" rx="10"/><path class="orange" d="M-15 0l-10-8v16ZM15 0l10-8v16Z"/><path class="ln thin" d="M-15 0l-10-8v16ZM15 0l10-8v16Z"/></g>`;
  F['water-strider-words'] = {
    alt: 'つかまえると あめの ような においが する ことから「あめんぼう」と よばれた、と いわれる',
    box: '0 0 320 170',
    svg: `
      ${top(100, 100, 1.5)}${candy(240, 90, 1.4)}
      <path class="ln thin s-soft" d="M200 60q-4-8 2-14M214 58q-4-8 2-14M228 60q-4-8 2-14"/>
      ${T(160, 30, 'あめ ＋ ぼう', 'tx-b')}${T(240, 140, 'あめの におい', 'tx-s')}`,
  };

  F['wsw-candy'] = {
    alt: 'にほんだいひゃっかぜんしょは「からだが あめの ような においが する ことに ゆらいする」、せかいだいひゃっかじてんは「こげた あめの ような におい」と かく',
    box: '0 0 320 170',
    svg: `
      ${box(20, 40, 130, 90, 'white', 8)}${candy(85, 86, 1.2)}
      ${box(170, 40, 130, 90, 'white', 8)}${candy(235, 86, 1.2).replace(/orange/g, 'brown')}
      ${T(85, 156, 'あめの におい', 'tx-s')}${T(235, 156, 'こげた あめ？', 'tx-s')}`,
  };

  F['wsw-smell'] = {
    alt: 'つかまえると あまい あめの ような においが するので「あめんぼう」と よばれるように なった そう、と つたえられて いる',
    box: '0 0 320 170',
    svg: `
      ${person(70, 140, 1.0, 'green')}
      <path class="white" d="M120 40h170q10 0 10 10v40q0 10-10 10H160l-26 18 4-18h-18q-10 0-10-10V50q0-10 10-10Z"/><path class="ln thin" d="M120 40h170q10 0 10 10v40q0 10-10 10H160l-26 18 4-18h-18q-10 0-10-10V50q0-10 10-10Z"/>
      ${T(205, 66, 'あめの においが', 'tx-s')}${T(205, 86, 'する そうだよ', 'tx-s')}`,
  };

  F['wsw-gland'] = {
    alt: 'カメムシの なかまには、おとなの むねの したがわに においを だす せん（しゅうせん）を もつ ものが おおい。アメンボの なかまにも ある',
    box: '0 0 320 180',
    svg: `
      <ellipse cx="150" cy="90" rx="90" ry="26" style="fill:${BUG}"/><ellipse class="ln thin" cx="150" cy="90" rx="90" ry="26"/>
      <circle cx="252" cy="86" r="18" style="fill:${BUG}"/><circle class="ln thin" cx="252" cy="86" r="18"/>
      <circle class="yellow" cx="170" cy="104" r="7"/><circle class="ln thin" cx="170" cy="104" r="7"/>
      <path class="ln thin s-soft" d="M168 120q-4 10 2 18M178 120q-4 10 2 18"/>
      ${T(170, 166, 'むねの したの においの せん', 'tx-s')}${T(150, 40, 'においの もとは まだ なぞ', 'tx-s')}`,
  };

  F['wsw-kanji'] = {
    alt: 'アメンボは かんじで みっつの かきかたが ある。「みず」と もう ひとつの じを あわせた かきかた、「みず」と「うま」、「あめ」と「ぼう」',
    box: '0 0 320 150',
    svg: `
      ${box(14, 40, 90, 60, 'glass', 8)}${box(116, 40, 90, 60, 'pale', 8)}${box(218, 40, 90, 60, 'orange', 8)}
      ${T(59, 76, 'みず＋？', 'tx-s')}${T(161, 76, 'みず＋うま', 'tx-s')}${T(263, 76, 'あめ＋ぼう', 'tx-k')}
      ${T(160, 130, 'みっつの かきかた', 'tx')}`,
  };

  const horse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="brown" d="M-30 0q0-20 20-20h30l10-16 8 4-6 14q6 6 6 18Z"/><path class="ln thin" d="M-30 0q0-20 20-20h30l10-16 8 4-6 14q6 6 6 18Z"/><path class="ln thin" d="M-24 0v20M-10 0v20M12 0v20M24 0v20"/></g>`;
  F['wsw-water-horse'] = {
    alt: 'かんじでは「みずの うま」と かいて「あめんぼう」と よむ',
    box: '0 0 320 160',
    svg: `
      ${box(30, 50, 80, 60, 'glass', 8)}${T(70, 86, 'みず', 'tx')}${T(130, 86, '＋', 'tx-b')}
      ${horse(190, 90, 1.1)}${A('M236 80h20')}${top(290, 80, 0.6)}
      ${T(160, 140, '「あめんぼう」と よむ', 'tx')}`,
  };

  F['wsw-mizusumashi'] = {
    alt: 'アメンボには「みずすまし」の べつめいも あるが、ふつう みずすましと いうと、みずの おもてを くるくる まわって およぐ こうちゅうの ミズスマシを さす',
    box: '0 0 320 180',
    svg: `
      ${pond(160, 100, 150, 56)}
      ${top(90, 100, 1.0)}
      <ellipse class="coal" cx="230" cy="100" rx="12" ry="8"/><path class="ln thin s-blue" d="M230 100m-26 0a26 20 0 1 1 52 0a26 20 0 1 1-52 0"/>
      ${A('M256 84q8 16-4 30')}
      ${T(90, 174, 'アメンボ', 'tx-s')}${T(230, 174, 'ミズスマシ（こうちゅう）', 'tx-s')}`,
  };

  F['wsw-haiku'] = {
    alt: 'はいくの きごじてんでは「みずうま」を「あめんぼう」とも「みずすまし」とも よみ、なつの きご。まぎれないように かんじが いる',
    box: '0 0 320 180',
    svg: `
      ${box(30, 30, 260, 110, 'white', 6)}${sun(270, 50, 10)}
      ${T(160, 70, 'みずうま → あめんぼう', 'tx')}${T(160, 98, 'みずうま → みずすまし', 'tx')}
      ${T(160, 128, 'なつの きご', 'tx-s')}${T(160, 168, 'かんじで みわける', 'tx-s')}`,
  };

  F['wsw-kawagumo'] = {
    alt: 'アメンボを「カワグモ」と よぶ ちいきも ある',
    box: '0 0 320 160',
    svg: `
      ${waterLine(0, 320, 100, 160)}${top(160, 100, 1.4)}
      ${T(160, 40, 'カワグモ', 'tx-b')}`,
  };

  F['wsw-gojuon'] = {
    alt: 'きたはら はくしゅうの し「ごじゅうおん」は 1922ねんに ざっし「たいかん」に はっぴょうされた。かきだしは「あめんぼ あかいな、ア、イ、ウ、エ、オ」',
    box: '0 0 320 190',
    svg: `
      ${box(30, 30, 140, 120, 'white', 4)}
      ${T(100, 70, 'あめんぼ', 'tx')}${T(100, 92, 'あかいな', 'tx')}${T(100, 120, 'ア・イ・ウ・エ・オ', 'tx-s')}
      ${person(240, 150, 1.0, 'gray')}${T(240, 182, '1922ねん', 'tx-s')}`,
  };

  F['wsw-black'] = {
    alt: 'ナミアメンボの からだは くろく、ときに ちゃいろっぽい',
    box: '0 0 320 160',
    svg: `
      ${pond(160, 86, 150, 52)}
      ${top(110, 86, 1.4, 0, { col: '#33322e' })}
      <ellipse class="red" cx="250" cy="86" rx="20" ry="6" opacity=".9"/><path class="ln s-red" d="M234 72l32 28M266 72l-32 28" style="stroke-width:3"/>
      ${T(110, 150, 'ほんとうは くろい', 'tx-s')}${T(250, 120, 'あかくは ない', 'tx-s')}`,
  };

  F['wsw-english'] = {
    alt: 'えいごでは「ウォーター・ストライダー（みずの うえを おおまたで あるく もの）」「ポンド・スケーター（いけの スケーター）」と よぶ',
    box: '0 0 320 170',
    svg: `
      ${waterLine(0, 320, 110, 170)}${top(110, 110, 1.2)}
      <path class="ln thin s-soft dash" d="M40 140h40M150 140h40"/>
      ${T(160, 36, 'ストライダー（おおまた）', 'tx')}${T(160, 60, 'スケーター', 'tx')}`,
  };

  F['wsw-skater'] = {
    alt: 'カナダでは「スケーター」、ある ちいきでは みずの うえを あるくので「ジーザス・バグ」と よぶ',
    box: '0 0 320 170',
    svg: `
      ${pond(160, 110, 150, 46)}${top(100, 110, 1.0)}${top(220, 110, 1.0, 180)}
      ${T(100, 50, 'スケーター', 'tx')}${T(220, 50, 'ジーザス・バグ', 'tx')}`,
  };

  F['wsw-look'] = {
    alt: 'いけの アメンボの からだの いろを きしから みる。うたの とおり あかいか、よそうしてから たしかめる。くるくる まわる ミズスマシと うごきかたも くらべる',
    box: '0 0 320 190',
    svg: `
      ${pond(140, 120, 130, 50)}
      ${top(110, 120, 1.2, 0, { col: '#33322e' })}<ellipse class="coal" cx="210" cy="130" rx="8" ry="5"/><path class="ln thin s-blue" d="M210 130m-16 0a16 12 0 1 1 32 0a16 12 0 1 1-32 0"/>
      ${eye(280, 60)}${A('M264 66l-40 30')}
      ${T(140, 40, 'なにいろ？', 'tx')}${T(150, 186, 'きしから みるだけ', 'tx-s')}`,
  };
})();
