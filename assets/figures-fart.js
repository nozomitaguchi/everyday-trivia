// おなら: もとは のみこんだ くうき と だいちょうの さいきんが つくる ガス → ほとんどは におわない ガス → くさいのは ほんの すこしの いおうの ガス。
// 色の約束：のみこんだ くうき＝みずいろ、さいきんの ガス＝きみどり、くさい ガス＝むらさき、だいちょう＝ピンク、さいきん＝オレンジ。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const L = (d, c = 'thin') => `<path class="ln ${c}" d="${d}"/>`;
  const C = { air: '#cde2e8', airD: '#6a98bd', gas: '#bfe0a0', gasD: '#2e8a63', smell: '#8f83bf', gut: '#e3aab2', gutD: '#c9634e', bug: '#e09d62', skin: '#f3d9c2', hair: '#4a3b30', shirt: '#6a98bd' };

  const bubble = (x, y, r, col = C.gas) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:#ffffff;stroke-width:1.2"/>`;
  const bug = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="6" style="fill:${C.bug}"/><circle cx="-3" cy="-1" r="1.3" class="coal"/><circle cx="3" cy="-1" r="1.3" class="coal"/><path d="M-9 0l-4 -3M9 0l4 -3" style="stroke:${C.bug};stroke-width:1.5"/></g>`;
  // こども（よこむき、みぎを むく）
  const kid = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-16" y="-10" width="32" height="44" rx="12" style="fill:${C.shirt}"/>
      <rect x="-14" y="30" width="11" height="26" rx="4" style="fill:#5b4636"/><rect x="3" y="30" width="11" height="26" rx="4" style="fill:#5b4636"/>
      <circle cx="0" cy="-28" r="18" style="fill:${C.skin}"/><path d="M-18 -30Q-18 -48 0 -48Q18 -48 18 -34Q6 -42 -18 -30Z" style="fill:${C.hair}"/>
      <circle cx="9" cy="-28" r="2" class="coal"/><path d="M8 -18q5 3 9 -1" class="ln thin" style="fill:none"/></g>`;
  // おなかの なかの だいちょう（かんたんな わく）
  const gut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 40V-30Q-40 -40 -30 -40H30Q40 -40 40 -30V40" style="fill:none;stroke:${C.gut};stroke-width:16;stroke-linecap:round"/></g>`;
  const cloud = (x, y, r = 14, col = C.gas) => `<g style="fill:${col}">${[[0, 0, 1], [-0.9, 0.2, 0.7], [0.9, 0.2, 0.7], [0, -0.6, 0.7]].map(([a, b, k]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${k * r}"/>`).join('')}</g>`;

  F['poop-fart'] = {
    alt: 'こどもの おしりから、ぷうっと きみどりの おならの くもが でて いる',
    svg: `${kid(150, 100, 1.4)}
      ${cloud(100, 136, 16)}${cloud(70, 120, 10)}
      ${T(70, 92, 'ぷう', 'tx-b')}
      ${T(160, 194, 'おならは どこから？', 'tx')}`,
  };

  F['fa-sources'] = {
    alt: 'おならの もとは ふたつ。くちから のみこんだ くうきと、おなかの だいちょうに いる さいきんが つくる ガス',
    svg: `${kid(70, 96, 1.3)}
      ${bubble(104, 58, 6, C.air)}${bubble(116, 50, 4, C.air)}${A('M120 70L100 64')}
      ${T(150, 40, 'のみこんだ くうき', 'tx-s', 'start')}
      ${gut(236, 104, 0.8)}${bug(218, 92)}${bug(250, 112)}${bubble(236, 80, 6)}${bubble(258, 92, 4)}
      ${T(236, 160, 'さいきんの ガス', 'tx-s')}
      ${T(160, 192, 'もとは ふたつ', 'tx')}`,
  };

  F['fa-burp'] = {
    alt: 'のみこんだ くうきの おおくは げっぷで くちから でる。おしりまで いくのは すこしだけ',
    svg: `${kid(120, 100, 1.5)}
      ${bubble(150, 52, 7, C.air)}${bubble(166, 40, 9, C.air)}${A('M150 60L176 34')}
      ${T(200, 34, 'げっぷ（おおい）', 'tx-s', 'start')}
      ${bubble(96, 146, 4, C.air)}${A('M100 140L84 156')}${T(70, 172, 'すこし', 'tx-s')}
      ${T(160, 196, 'くうきの おおくは げっぷに', 'tx')}`,
  };

  F['fa-bacteria'] = {
    alt: 'だいちょうの なかで、さいきんが たべものの のこりを たべて、ガスの あわを つくって いる',
    svg: `<rect x="20" y="30" width="280" height="110" rx="40" style="fill:${C.gut}"/>
      <rect x="40" y="50" width="240" height="70" rx="30" style="fill:#f7dde0"/>
      ${[70, 120, 170, 220].map((x, i) => `<rect x="${x}" y="${84 + (i % 2) * 6}" width="22" height="10" rx="4" style="fill:#b0835a"/>${bug(x + 30, 74 + (i % 2) * 18)}`).join('')}
      ${bubble(92, 64, 5)}${bubble(150, 60, 6)}${bubble(202, 62, 5)}${bubble(254, 66, 6)}
      ${T(100, 160, 'のこり', 'tx-s')}${T(210, 160, 'ガス', 'tx-s')}
      ${T(160, 192, 'さいきんが のこりを たべて ガス', 'tx')}`,
  };

  F['fa-route'] = {
    alt: 'たべものは いから しょうちょうへ すすみ、のこりが だいちょうへ とどいて、そこで ガスが できる',
    svg: `${[['い', 50], ['しょうちょう', 160], ['だいちょう', 270]].map(([n, x], i) => `<circle cx="${x}" cy="80" r="36" style="fill:${i === 2 ? C.gut : '#f7dde0'}"/>${T(x, 136, n, 'tx-s')}`).join('')}
      ${A('M90 80H118')}${A('M200 80H228')}
      ${bug(260, 70, 0.9)}${bubble(282, 66, 5)}${bubble(276, 92, 4)}
      ${T(160, 182, 'のこりが だいちょうで ガスに', 'tx')}`,
  };

  F['fa-count'] = {
    alt: 'おならは 1にちに やく 13から 21かい。ぜんぶで やく 0.5から 1.5リットル、ペットボトル 1ぽんから 3ぼんくらい',
    svg: `${[0, 1, 2].map(i => `<g transform="translate(${190 + i * 40} 40)"><rect x="-12" y="12" width="24" height="70" rx="8" style="fill:${i ? '#e6f2ea' : C.gas}"/><rect x="-6" y="0" width="12" height="14" rx="2" class="gray"/><rect class="ln thin" x="-12" y="12" width="24" height="70" rx="8"/></g>`).join('')}
      ${T(230, 146, '0.5〜1.5リットル', 'tx-s')}
      ${[...Array(15)].map((_, i) => cloud(30 + (i % 5) * 24, 50 + Math.floor(i / 5) * 30, 8)).join('')}
      ${T(80, 146, '13〜21かい', 'tx-s')}
      ${T(160, 186, 'いちにちに でる おなら', 'tx')}`,
  };

  F['fa-five-gases'] = {
    alt: 'おならの 99パーセント いじょうは、ちっそ・さんそ・にさんかたんそ・すいそ・メタンの 5つの ガス。どれも においが ない',
    svg: `${[['ちっそ'], ['さんそ'], ['にさんか', 'たんそ'], ['すいそ'], ['メタン']].map((n, i) => `<circle cx="${40 + i * 60}" cy="70" r="24" style="fill:${C.gas}"/>${n.map((w, k) => T(40 + i * 60, 114 + k * 16, w, 'tx-s')).join('')}`).join('')}
      ${T(160, 168, 'ほとんどが この 5つ', 'tx')}${T(160, 190, 'どれも においが ない', 'tx-s')}`,
  };

  F['fa-smell'] = {
    alt: 'たくさんの においの ない ガスの つぶの なかに、くさい いおうの ガスの つぶが ほんの すこし まざって いる',
    svg: `<rect x="40" y="20" width="240" height="120" rx="16" style="fill:#f4f7f0;stroke:#9aa5a9"/>
      ${[...Array(48)].map((_, i) => `<circle cx="${60 + (i % 12) * 18}" cy="${40 + Math.floor(i / 12) * 26}" r="6" style="fill:${C.gas}"/>`).join('')}
      <circle cx="132" cy="66" r="7" style="fill:${C.smell}"/>
      ${L('M134 74L170 160')}${T(176, 166, 'くさい ガス（いおう）', 'tx-s', 'start')}
      ${T(160, 194, 'くさいのは ほんの すこし', 'tx')}`,
  };

  F['fa-charcoal'] = {
    alt: 'すみ（かっせいたん）の つぶに、くさい いおうの ガスが くっついて、においが とれる',
    svg: `<rect x="110" y="50" width="100" height="70" rx="10" class="coal"/>
      ${[[96, 60], [220, 70], [104, 112], [224, 116], [150, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${C.smell}"/>`).join('')}
      ${A('M104 66L118 74')}${A('M212 76L200 82')}
      ${T(160, 90, 'すみ', 'tx-w')}
      ${T(160, 160, 'すみが くさい ガスを', 'tx')}${T(160, 182, 'すいつける', 'tx')}`,
  };

  F['fa-foods'] = {
    alt: 'ガスが ふえやすい たべもの。まめ、キャベツ、くだもの、ぎゅうにゅう',
    svg: `<g transform="translate(50 76)">${[[-14, 0], [0, -6], [14, 2], [-4, 10], [10, 14]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="9" ry="6" class="brown"/>`).join('')}</g>
      <g transform="translate(125 76)"><circle r="26" style="fill:#b8d98e"/><path d="M-20 -6Q0 6 20 -6M-16 8Q0 18 16 8M0 -26V24" style="stroke:#2e8a63;stroke-width:1.5;fill:none"/></g>
      <g transform="translate(200 78)"><circle r="20" class="red"/><path d="M0 -20q2 -8 8 -10" style="stroke:#5b4636;stroke-width:2;fill:none"/></g>
      <g transform="translate(272 76)"><path d="M-14 -22h28v8l6 8v38h-40v-38l6 -8z" style="fill:#ffffff;stroke:#9aa5a9"/>${T(0, 16, 'ミルク', 'tx-s')}</g>
      ${T(50, 130, 'まめ', 'tx-s')}${T(125, 130, 'キャベツ', 'tx-s')}${T(200, 130, 'くだもの', 'tx-s')}${T(272, 130, 'ぎゅうにゅう', 'tx-s')}
      ${T(160, 182, 'さいきんの ごはんに なりやすい', 'tx')}`,
  };

  F['fa-normal'] = {
    alt: 'やさいや くだものを たくさん たべると、ほとんど だれでも おならが でる。おなかの さいきんが はたらいて いる しるし',
    svg: `${kid(70, 100, 1.2)}${kid(150, 100, 1.2)}${kid(230, 100, 1.2)}
      ${cloud(44, 130, 9)}${cloud(124, 130, 9)}${cloud(204, 130, 9)}
      ${T(160, 192, 'だれでも でる もの', 'tx')}`,
  };

  F['fa-look'] = {
    alt: 'カレンダーに、まめや キャベツを たべた ひと たべない ひの おならの かずを かきこんで くらべる',
    svg: `<rect x="40" y="20" width="240" height="120" rx="8" style="fill:#ffffff;stroke:#9aa5a9"/>
      <rect x="40" y="20" width="240" height="24" rx="8" class="red"/>
      ${['まめ', '', 'まめ', '', 'まめ', ''].map((n, i) => `<rect x="${52 + i * 38}" y="56" width="32" height="70" rx="4" style="fill:${n ? '#f4e6d4' : '#f4f7f0'}"/>${n ? T(68 + i * 38, 74, n, 'tx-s') : ''}${[...Array(n ? 3 : 2)].map((_, k) => cloud(68 + i * 38, 92 + k * 12, 4)).join('')}`).join('')}
      ${T(160, 168, 'たべた ひ と たべない ひ', 'tx')}${T(160, 190, 'かずを くらべる', 'tx-s')}`,
  };
})();
