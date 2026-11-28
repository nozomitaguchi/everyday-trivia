// くるま (7): かぎの つけたし（ACC、ブザー、ボタン）と、えいごの カーの ことば。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { T, A, car, person, kid, eye, ok, ng, q } = window.AHA_CAR;
  const horse = (x, y, s = 1, cls = 'brown') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="${cls}" d="M-30 -30h44q10 0 14-10l8-14q4-6 10-2l4 4-4 6 2 10-8 6-6 14v16H-30Z"/><path class="ln thin" d="M-30 -30h44q10 0 14-10l8-14q4-6 10-2l4 4-4 6 2 10-8 6-6 14v16H-30Z"/>
    <path class="ln thin" d="M-26 -16v16M-16 -16v16M14 -16v16M24 -16v16M-30 -28c-8 2-10 10-8 16"/><circle class="coal" cx="36" cy="-50" r="1.6"/></g>`;
  // うし（みぎむき）。x,y は あしもと
  const ox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="coal" d="M-34 -16v-22q0-10 10-10h40q8 0 12-6l6-4q8-2 10 4l2 10q0 8-8 10l-6 2v16Z"/>
    <path class="ln thin" style="stroke:#8c979b" d="M-30 -16v16M-20 -16v16M18 -16v16M26 -16v16"/>
    <path class="ln thin" style="stroke:#8c979b" d="M30 -58l-4-8M40 -58l4-8"/><circle class="white" cx="38" cy="-48" r="1.6"/></g>`;
  // くるまの わ（ほね つき）
  const wheel = (x, y, r = 24, n = 8) => `<circle class="ln" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.18}"/>
    ${Array.from({ length: n / 2 }, (_, i) => { const a = (i / (n / 2)) * Math.PI; return `<path class="ln thin" d="M${(x - Math.cos(a) * r).toFixed(1)} ${(y - Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}"/>`; }).join('')}`;
  // ぎっしゃ（うしが ひく くるま）。x,y は じめんの まんなか
  const gissha = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="purple" d="M-40 -82h56v44h-56Z"/><path class="ln thin" d="M-40 -82h56v44h-56Z"/>
    <path class="brown" d="M-46 -82q34-22 68 0Z"/><path class="ln thin" d="M-46 -82q34-22 68 0Z"/>
    <rect class="pale" x="-34" y="-74" width="20" height="26"/><path class="ln thin" d="M16 -46h44"/>
    ${wheel(-12, -28, 28, 10)}</g>`;
  // じんりきしゃ。x,y は じめんの まんなか
  const rickshaw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${wheel(0, -26, 26, 12)}
    <path class="red" d="M-28 -64h34l4 34h-38Z"/><path class="ln thin" d="M-28 -64h34l4 34h-38Z"/>
    <path class="coal" d="M-30 -64q16-18 36 0Z"/><path class="ln" d="M6 -36l54 6"/></g>`;
  // しんぶん
  const paper = (x, y, w, h) => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  const bigChar = (x, y, c, size = 40, cls = 'tx-b') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px">${c}</text>`;
  // キーの まるい スイッチ。pos = 0..3（LOCK・ACC・ON・START）
  const keySwitch = (x, y, pos, r = 46) => {
    const ang = [-120, -70, -20, 30][pos];
    return `<circle class="gray" cx="${x}" cy="${y}" r="${r}"/><circle class="ln" cx="${x}" cy="${y}" r="${r}"/>
      <g transform="translate(${x} ${y}) rotate(${ang + 90})"><rect class="coal" x="-7" y="-${r * 0.75}" width="14" height="${r * 1.5}" rx="4"/></g>`;
  };
  // ハンドル
  const wheelSteer = (x, y, r = 40, cls = 'coal') => `<circle class="ln" cx="${x}" cy="${y}" r="${r}" style="stroke-width:7"/><circle class="${cls}" cx="${x}" cy="${y}" r="${r * 0.28}"/>
    <path class="ln" d="M${x - r} ${y}H${x - r * 0.28}M${x + r * 0.28} ${y}H${x + r}M${x} ${y + r * 0.28}V${y + r}" style="stroke-width:5"/>`;
  const padlock = (x, y, s = 1, cls = 'yellow') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ln" d="M-8 -6v-8a8 8 0 0 1 16 0v8" style="stroke-width:3"/><rect class="${cls}" x="-12" y="-6" width="24" height="20" rx="3"/><rect class="ln thin" x="-12" y="-6" width="24" height="20" rx="3"/></g>`;
  const btn = (x, y, r = 34, label = true) => `<circle class="white" cx="${x}" cy="${y}" r="${r}"/><circle class="ln" cx="${x}" cy="${y}" r="${r}"/><circle class="ln thin" cx="${x}" cy="${y}" r="${r * 0.72}"/>
    ${label ? `${T(x, y - 2, 'エンジン', 'tx-s')}${T(x, y + 12, 'スイッチ', 'tx-s')}` : ''}`;
  const foot = (x, y, cls = 'pale') => `<path class="${cls}" d="M${x} ${y}q-4-26 10-30q14 0 12 18l-4 14Z"/><path class="ln thin" d="M${x} ${y}q-4-26 10-30q14 0 12 18l-4 14Z"/>`;
  const brakePedal = (x, y, down) => `<path class="ln" d="M${x} ${y - 46}v${down ? 30 : 22}"/><rect class="gray" x="${x - 18}" y="${y - (down ? 18 : 26)}" width="36" height="16" rx="4"/><rect class="ln thin" x="${x - 18}" y="${y - (down ? 18 : 26)}" width="36" height="16" rx="4"/>`;

  // ---------- かぎ / ことば ----------
  F['key-acc-steps'] = {
    alt: 'かぎをまわすほど、できることがふえる。LOCKはハンドルのじょう、ACCはいちぶのでんき、ONはぜんぶのでんき、STARTでエンジンをまわしはじめる',
    box: '0 0 320 214',
    svg: `
      ${[['LOCK', 'ハンドルの', 'じょう', 1], ['ACC', 'いちぶの', 'でんき', 2], ['ON', 'ぜんぶの', 'でんき', 3], ['START', 'エンジンを', 'まわす', 4]].map(([n, d, d2, k], i) => {
        const x = 10 + i * 77, h = 22 + k * 22;
        return `<rect class="${['gray', 'yellow', 'orange', 'red'][i]}" x="${x}" y="${150 - h}" width="68" height="${h}" rx="5"/><rect class="ln thin" x="${x}" y="${150 - h}" width="68" height="${h}" rx="5"/>
          ${T(x + 34, 170, n, 'tx')}${T(x + 34, 188, d, 'tx-s')}${T(x + 34, 203, d2, 'tx-s')}`;
      }).join('')}
      ${A('M24 30h250')}${T(150, 22, 'まわすほど できることが ふえる', 'tx-s')}`,
  };
  F['key-forget-buzzer'] = {
    alt: 'かぎをさしたまま、うんてんせきのドアをあけると、ブザーがなってぬきわすれをしらせる',
    svg: `
      <path class="blue" d="M30 150v-70q0-10 10-14l40-24h80v108Z"/><path class="ln thin" d="M30 150v-70q0-10 10-14l40-24h80v108Z"/>
      <path class="blue" d="M160 42l70 30v78h-70Z" opacity=".75"/><path class="ln thin" d="M160 42l70 30v78h-70Z"/>
      <rect class="glass" x="168" y="56" width="50" height="30" rx="3" transform="skewY(14) translate(0 -42)"/>
      ${keySwitch(100, 104, 1, 22)}
      <path class="ln s-red" d="M124 76q10-10 0-20M134 82q18-18 0-36" style="stroke-width:3"/>
      ${T(150, 40, 'ピーッ', 'tx-b')}
      ${person(270, 160, 0.8, 'green')}
      ${T(160, 188, 'さしたまま ドアを あけると なる', 'tx-s')}`,
  };
  F['key-button-brake'] = {
    alt: 'ボタンのくるまは、ブレーキをふんでおすとエンジンがかかる。ふまずにおすと、おすたびにOFF・ACC・ONがきりかわる',
    box: '0 0 320 220',
    svg: `
      ${T(80, 22, 'ブレーキを ふむ', 'tx')}${T(240, 22, 'ふまない', 'tx')}
      ${brakePedal(56, 120, true)}${foot(46, 104)}
      ${btn(118, 76, 26, false)}${A('M118 40v14')}
      ${A('M80 132v14')}
      <rect class="orange" x="30" y="152" width="100" height="30" rx="6"/>${T(80, 172, 'エンジン', 'tx-k')}
      <path class="ln thin s-soft" d="M160 36v170"/>
      ${brakePedal(206, 120, false)}
      ${btn(268, 76, 26, false)}${A('M268 40v14')}
      ${A('M240 132v14')}
      ${['OFF', 'ACC', 'ON'].map((n, i) => `<rect class="${['gray', 'yellow', 'pale'][i]}" x="${178 + i * 46}" y="152" width="40" height="30" rx="6"/>${T(198 + i * 46, 172, n, 'tx-k')}`).join('')}
      ${T(240, 204, 'おすたびに かわる', 'tx-s')}${T(80, 204, 'エンジンが かかる', 'tx-s')}`,
  };
  F['key-button-emergency'] = {
    alt: 'はしっているとちゅうにエンジンをとめるのは、2びょういじょうおしつづけるか、すばやく3かいいじょうおすとき。1かいさわっただけではとまらない',
    svg: `
      ${btn(60, 86, 34)}${T(60, 146, '1かい ちょん', 'tx-s')}${ok(60, 166, 10)}${T(60, 192, 'はしりつづける', 'tx-s')}
      ${btn(160, 86, 34)}${T(160, 146, '2びょう ぎゅー', 'tx-s')}
      ${btn(260, 86, 34)}${T(260, 146, '3かい トントントン', 'tx-s')}
      <rect class="red" x="120" y="158" width="180" height="26" rx="6"/>${T(210, 176, 'エンジンが とまる', 'tx-w')}`,
  };

  // ---------- くるまの ことば ----------
  F['car-words-carrus'] = {
    alt: 'えいごのカーは、ちゅうせいのえいごのカッレ、ラテンごのカッルス（にもつをはこぶにぐるま）をさかのぼり、ガリアのことばからきた',
    box: '0 0 320 220',
    svg: `
      ${[['いまの えいご', 'カー', 'yellow'], ['ちゅうせいの えいご', 'カッレ', 'pale'], ['ラテンご', 'カッルス（にぐるま）', 'orange'], ['ガリアの ことば', 'ケルトの なかま', 'green']].map(([a, b, c], i) => {
        const y = 22 + i * 48;
        return `<rect class="${c}" x="20" y="${y}" width="190" height="34" rx="6"/>${T(30, y + 15, a, 'tx-k', 'start')}${T(30, y + 29, b, 'tx-k', 'start')}${i < 3 ? `<path class="arw" d="M115 ${y + 46}v-8"/>` : ''}`;
      }).join('')}
      <g transform="translate(266 140) scale(.8)"><path class="brown" d="M-40 -50h70v26h-70Z"/><path class="ln thin" d="M-40 -50h70v26h-70Z"/>${wheel(-24, -14, 14, 6)}${wheel(14, -14, 14, 6)}</g>
      ${T(262, 160, 'にぐるま', 'tx-s')}${A('M230 60v40')}${T(262, 46, 'むかしへ', 'tx-s')}`,
  };
  F['car-words-car-meanings'] = {
    alt: 'えいごのカーは、じどうしゃのほかに、てつどうのしゃりょう、エレベーターのかご、ききゅうのかごもさす。ひとやにもつをのせてはこぶはこ',
    svg: `
      ${car(14, 92, 0.48, 'red')}${T(48, 120, 'じどうしゃ', 'tx-s')}
      <rect class="green" x="100" y="46" width="100" height="40" rx="5"/><rect class="ln thin" x="100" y="46" width="100" height="40" rx="5"/><rect class="glass" x="108" y="54" width="20" height="14"/><rect class="glass" x="136" y="54" width="20" height="14"/><rect class="glass" x="164" y="54" width="20" height="14"/>
      <circle class="coal" cx="120" cy="90" r="6"/><circle class="coal" cx="180" cy="90" r="6"/>${T(150, 120, 'てつどう', 'tx-s')}
      <circle class="red" cx="266" cy="44" r="30"/><circle class="ln thin" cx="266" cy="44" r="30"/><path class="ln thin" d="M244 66l12 26M288 66l-12 26"/><rect class="brown" x="252" y="90" width="28" height="16" rx="2"/>${T(266, 124, 'ききゅう', 'tx-s')}
      <rect class="ln" x="120" y="138" width="48" height="50"/><path class="ln thin" d="M144 138v-10"/><rect class="pale" x="124" y="142" width="40" height="42"/>${T(214, 168, 'エレベーター', 'tx-s')}
      ${T(40, 170, 'ぜんぶ カー', 'tx')}`,
  };
})();
