// べつばら: デザートようの いは ない → いの うえは ゆるんで ひろがる → のうの「おなかいっぱい」の さいぼうが あまい ものでは ごほうびの ぶっしつも だす（2025ねん、マウス）→ ひとの のうでも おなじ ばしょ。
// 色の約束：い＝ピンク、のう＝うすむらさき、まんぷくの あいず＝あお、ごほうび（βエンドルフィン）＝きいろの ほし、さとう＝しろ、マウス＝はいいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { st: '#e3aab2', stD: '#c9634e', brain: '#d9d2ee', brainD: '#8f83bf', full: '#6a98bd', joy: '#e5b844', mouse: '#b9c2c6', skin: '#f3d9c2', hair: '#4a3b30', cream: '#fff6e0' };

  // い（J の かたち）。w: うえの ふくらみ
  const stomach = (x, y, s = 1, w = 1, fill = 0.6) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-10 -60Q-14 -40 ${-30 * w} -30Q${-50 * w} 0 -30 30Q0 56 40 34Q56 24 50 10Q40 22 20 20Q-4 14 0 -20Q4 -40 2 -60Z" style="fill:${C.st};stroke:${C.stD};stroke-width:2"/>
      <path d="M${-26 * w} ${30 - 60 * fill}Q${-40 * w} 0 -24 26Q0 46 34 30Q44 24 44 18Q30 26 14 22Q-6 16 ${-6 * w} ${30 - 60 * fill}Z" style="fill:#f0e2b0;opacity:.85"/></g>`;
  const cake = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 10L24 10L24 -10L-24 -18Z" style="fill:${C.cream};stroke:#c9b48a"/><path d="M-24 -18L24 -10L18 -22Z" style="fill:#ffffff;stroke:#c9b48a"/><circle cx="6" cy="-22" r="6" class="red"/></g>`;
  const rice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0Q-22 22 0 22Q22 22 22 0Z" style="fill:#6a98bd"/><path d="M-20 0Q-16 -16 0 -16Q16 -16 20 0Z" style="fill:#ffffff;stroke:#c9c0a6"/></g>`;
  const mouse = (x, y, s = 1, face = 'ok') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="26" ry="16" style="fill:${C.mouse}"/><circle cx="22" cy="-6" r="12" style="fill:${C.mouse}"/><circle cx="18" cy="-18" r="7" style="fill:#e3aab2;stroke:${C.mouse};stroke-width:3"/><circle cx="27" cy="-8" r="1.8" class="coal"/><circle cx="34" cy="-3" r="2" style="fill:#e3aab2"/><path d="M-26 4Q-44 8 -46 -6" style="fill:none;stroke:${C.mouse};stroke-width:2.5"/></g>`;
  const brain = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 10Q-56 -30 -20 -40Q0 -56 24 -42Q56 -36 52 0Q56 26 30 30Q0 40 -24 30Q-50 30 -50 10Z" style="fill:${C.brain};stroke:${C.brainD};stroke-width:2"/><path d="M-30 -20Q-10 -6 -26 10M6 -36Q-2 -14 14 0M30 -20Q20 0 34 14" style="fill:none;stroke:${C.brainD};stroke-width:1.5"/></g>`;
  const star = (x, y, r = 8) => `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y - r * 0.2}L${x + r * 0.45} ${y + r * 0.25}L${x + r * 0.6} ${y + r}L${x} ${y + r * 0.55}L${x - r * 0.6} ${y + r}L${x - r * 0.45} ${y + r * 0.25}L${x - r} ${y - r * 0.2}L${x - r * 0.3} ${y - r * 0.3}Z" style="fill:${C.joy};stroke:#c9a23a;stroke-width:1"/>`;
  const dot = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.full}"/>`;
  const kid = (x, y, s = 1, mouth = 'smile') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="6" width="36" height="40" rx="12" style="fill:#2e8a63"/><circle r="20" style="fill:${C.skin}"/><path d="M-20 -2Q-20 -22 0 -22Q20 -22 20 -2Q8 -14 -20 -2Z" style="fill:${C.hair}"/><circle cx="-7" cy="0" r="2" class="coal"/><circle cx="7" cy="0" r="2" class="coal"/>${mouth === 'smile' ? '<path d="M-6 9q6 5 12 0" class="ln thin" style="fill:none"/>' : '<path d="M-5 10h10" class="ln thin"/>'}</g>`;

  F['dessert-stomach'] = {
    alt: 'ごはんで おなかが いっぱいの こども。でも ケーキを みると、まだ たべられそうな きが する',
    svg: `${rice(70, 120, 1.1)}${kid(160, 90, 1.5, 'flat')}${cake(254, 120, 1.3)}
      ${T(70, 156, 'いっぱい…', 'tx-s')}${T(254, 156, 'たべられる？', 'tx-s')}
      ${T(160, 194, 'どうして デザートは はいるの？', 'tx')}`,
  };

  F['ds-no-second'] = {
    alt: 'おなかの なかに いは ひとつだけ。デザートようの ふたつめの いは ない',
    svg: `${stomach(110, 100, 1.1)}
      <g opacity=".5"><path d="M220 60h60v80h-60z" style="fill:none;stroke:#9aa5a9;stroke-width:2;stroke-dasharray:6 5"/></g>
      ${T(250, 50, 'べつばら？', 'tx-s')}<path d="M226 66L274 134M274 66L226 134" style="stroke:${C.stD};stroke-width:3"/>
      ${T(30, 40, 'い は ひとつ', 'tx-s', 'start')}
      ${T(160, 196, 'デザートようの いは ない', 'tx')}`,
  };

  F['ds-relax'] = {
    alt: 'たべものが はいって くると、いの うえの ほうが ゆるんで ひろがり、たべものを うけいれる',
    svg: `${stomach(80, 104, 1, 1, 0.3)}${stomach(236, 104, 1, 1.35, 0.6)}
      ${A('M134 100H170')}
      ${L('M210 70L180 36')}${T(176, 30, 'ゆるんで ひろがる', 'tx-s', 'middle')}
      ${T(160, 188, 'いの うえは ふわっと ひろがる', 'tx')}`,
  };

  F['ds-soft'] = {
    alt: 'かたい ものは いが こまかく くだく てまが いる。アイスや プリンは やわらかくて てまが すくない',
    svg: `<g transform="translate(80 80)"><rect x="-26" y="-20" width="52" height="40" rx="6" class="brown"/></g>
      <g transform="translate(240 80)"><path d="M-24 18L-18 -10H18L24 18Z" style="fill:#f0d36a;stroke:#c9a23a"/><path d="M-18 -10Q0 -24 18 -10" style="fill:#b0835a"/></g>
      ${T(80, 130, 'かたい', 'tx-s')}${T(240, 130, 'やわらかい', 'tx-s')}
      ${T(80, 150, 'くだく てまが いる', 'tx-s')}${T(240, 150, 'てまが すくない', 'tx-s')}
      ${T(160, 190, 'やわらかい あまい もの', 'tx')}`,
  };

  F['ds-mice'] = {
    alt: 'おなかいっぱいの マウス。ふつうの えさは たべないが、あまい えさは たべる',
    svg: `${mouse(160, 90, 1.5)}
      <g transform="translate(60 120)"><path d="M-22 10h44l-4 -16h-36z" class="brown"/></g>
      <g transform="translate(262 120)">${[[-10, 0], [6, -4], [-2, -12], [12, 6]].map(([a, b]) => `<rect x="${a - 5}" y="${b - 5}" width="10" height="10" rx="1" style="fill:#ffffff;stroke:#9aa5a9"/>`).join('')}</g>
      <path d="M40 76L80 116M80 76L40 116" style="stroke:${C.stD};stroke-width:3;opacity:.7"/>
      ${T(60, 150, 'ふつうの えさ', 'tx-s')}${T(262, 150, 'あまい えさ', 'tx-s')}
      ${T(160, 190, 'まんぷくでも あまい ものは たべる', 'tx')}`,
  };

  F['ds-pomc'] = {
    alt: 'のうの なかの「おなかいっぱい」の さいぼう。あまい ものが くると、まんぷくの あいずと いっしょに ごほうびの ぶっしつ（βエンドルフィン）も だす',
    svg: `${brain(160, 92, 1.8)}
      <circle cx="150" cy="112" r="14" style="fill:#ffffff;stroke:${C.brainD};stroke-width:2"/>
      ${dot(126, 96)}${dot(118, 118)}${star(182, 98, 9)}${star(190, 124, 7)}
      ${L('M150 126L120 176')}${T(116, 186, 'いっぱいの さいぼう', 'tx-s', 'end')}
      ${T(214, 172, 'ごほうびの ほし', 'tx-s', 'start')}
      ${T(40, 40, 'いっぱい', 'tx-s', 'start')}${dot(30, 36)}`,
  };

  F['ds-only-sugar'] = {
    alt: 'ごほうびの あいずが でるのは さとうの ときだけ。ふつうの えさや あぶらっこい えさでは でない',
    svg: `${[[60, 'ふつう', false], [160, 'あぶら', false], [260, 'さとう', true]].map(([x, n, on]) => `
        <rect x="${x - 40}" y="30" width="80" height="100" rx="10" style="fill:${on ? '#fbefc8' : '#eef1f2'}"/>
        ${T(x, 120, n, 'tx-s')}${on ? `${star(x - 14, 70, 12)}${star(x + 16, 82, 9)}` : `<circle cx="${x}" cy="74" r="14" style="fill:none;stroke:#9aa5a9;stroke-width:2;stroke-dasharray:4 4"/>`}`).join('')}
      ${T(160, 172, 'ごほうびは さとうの ときだけ', 'tx')}`,
  };

  F['ds-taste'] = {
    alt: 'さとうみずが くちに はいった とたん、のうで ごほうびの ほしが でる。はじめての さとうでも でる',
    svg: `${mouse(80, 110, 1.3)}<path d="M126 100q10 -20 30 -14" style="fill:none;stroke:#8fb8d0;stroke-width:5"/>
      ${brain(236, 86, 0.9)}${star(236, 86, 10)}
      ${A('M150 86H180')}
      ${T(80, 156, 'はじめての さとうみず', 'tx-s')}
      ${T(160, 190, 'くちに はいった とたんに', 'tx')}`,
  };

  F['ds-human'] = {
    alt: 'さとうみずを のみながら のうを うつすと、マウスと おなじ ばしょが はんのうした',
    svg: `<rect x="20" y="40" width="130" height="90" rx="44" style="fill:#e6eef0;stroke:#9aa5a9;stroke-width:2"/>
      ${kid(85, 84, 0.9)}
      ${brain(236, 86, 1)}<circle cx="232" cy="96" r="10" style="fill:${C.joy};opacity:.8"/>
      ${T(85, 150, 'のうを うつす', 'tx-s')}${T(236, 150, 'おなじ ばしょ', 'tx-s')}
      ${T(160, 190, 'ひとの のうでも はんのう', 'tx')}`,
  };

  F['ds-rare'] = {
    alt: 'しぜんの なかでは あまい ものは めずらしい。みつけたら すぐ エネルギーに なる ごちそう',
    svg: `<rect x="10" y="20" width="300" height="120" rx="12" style="fill:#e6f2ea"/>
      ${[40, 90, 140, 190, 240, 280].map((x, i) => `<path d="M${x} 130V${80 + (i % 3) * 10}" style="stroke:#2e8a63;stroke-width:3"/><ellipse cx="${x}" cy="${76 + (i % 3) * 10}" rx="14" ry="9" style="fill:#7cc49a"/>`).join('')}
      <circle cx="190" cy="94" r="8" class="red"/>${star(206, 76, 7)}
      ${T(160, 176, 'あまい ものは めずらしい ごちそう', 'tx')}`,
  };

  F['ds-look'] = {
    alt: 'おなかいっぱいの ときに、ごはんの おかわりと デザートを おもいうかべて、どちらが たべたいか くらべる。むりに たべない',
    svg: `${kid(160, 110, 1.4)}
      <ellipse cx="70" cy="50" rx="50" ry="32" style="fill:#ffffff;stroke:#9aa5a9"/>${rice(70, 52, 0.8)}
      <ellipse cx="250" cy="50" rx="50" ry="32" style="fill:#ffffff;stroke:#9aa5a9"/>${cake(250, 56, 0.9)}
      <circle cx="116" cy="82" r="4" style="fill:#ffffff;stroke:#9aa5a9"/><circle cx="204" cy="82" r="4" style="fill:#ffffff;stroke:#9aa5a9"/>
      ${T(70, 102, 'おかわり', 'tx-s')}${T(250, 102, 'デザート', 'tx-s')}
      ${T(160, 194, 'おもいうかべて くらべる', 'tx')}`,
  };
})();
