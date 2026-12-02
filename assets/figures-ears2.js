// みみ：じかいの でこぼこ（おとの ほうこう）と、みみの ことば。
// 色の約束：ひふ＝はだいろ、なんこつ＝こい はだいろ、おと＝むらさきの なみ、ちがい＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = { skin: '#f3d9c2', skinD: '#e2b896', cart: '#e8bfa0', hair: '#4a3b30', sound: '#8f83bf', red: '#c9634e', green: '#2e8a63', gray: '#8a8f94', mold: '#cde2e8', bread: '#e9c98a', crust: '#b0835a', gold: '#e5b844' };
  const ln = (d, w = 1.4) => `<path d="${d}" style="fill:none;stroke:#3a3934;stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const sh = (d, fill) => `<path d="${d}" style="fill:${fill}"/>${ln(d)}`;
  const A = (d, c = C.gray, w = 2.2) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const dash = d => `<path d="${d}" style="fill:none;stroke:#7a786f;stroke-width:1.1;stroke-dasharray:2 3"/>`;
  const wave = (x, y, n = 3, h = 10, c = C.sound, gap = 9, dir = 1) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * gap * dir} ${y - h}q${6 * dir} ${h} 0 ${h * 2}" style="fill:none;stroke:${c};stroke-width:2.2;stroke-linecap:round" opacity="${1 - i * 0.22}"/>`).join('');
  const ok = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.green}"/><path d="M${x - r * 0.45} ${y}l${r * 0.3} ${r * 0.35}l${r * 0.55} ${-r * 0.65}" style="fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const no = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.red}"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" style="stroke:#fff;stroke-width:2;stroke-linecap:round"/>`;
  const q = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#e09d62"/>${T(x, y + 5, '？', 'tx-w')}`;

  // じかい（みぎの みみを よこから）。x,y は みみの あな、s は おおきさ
  const pinna = (x, y, s = 1, o = {}) => {
    const { mold = false, cart = false } = o;
    const outer = 'M-6 -64Q40 -70 46 -20Q50 14 26 36Q12 48 14 66Q14 86 -2 86Q-18 86 -16 62Q-14 44 -24 30Q-38 8 -34 -26Q-30 -60 -6 -64Z';
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${sh(outer, cart ? C.cart : C.skin)}
      ${cart ? `<path d="M14 56Q14 86 -2 86Q-18 86 -16 56Z" style="fill:${C.skin}"/>${ln('M14 56Q14 86 -2 86Q-18 86 -16 56')}` : ''}
      ${ln('M-14 -48Q28 -56 32 -18Q34 10 16 26', 2.4)}
      ${ln('M-18 -30Q14 -36 18 -10Q20 6 8 16', 1.8)}
      <path d="M-14 -12Q8 -18 10 0Q12 16 -4 22Q-16 24 -18 10Z" style="fill:${C.skinD}"/>${ln('M-14 -12Q8 -18 10 0Q12 16 -4 22Q-16 24 -18 10')}
      <ellipse cx="-8" cy="4" rx="5" ry="7" style="fill:#7a5a44"/>
      ${ln('M-22 -6Q-30 2 -22 12', 2.2)}
      ${mold ? `<path d="M-18 -16Q12 -22 14 0Q16 20 -6 26Q-20 26 -22 8Z" style="fill:${C.mold}" opacity="0.92"/>${ln('M-18 -16Q12 -22 14 0Q16 20 -6 26Q-20 26 -22 8Z')}` : ''}
    </g>`;
  };
  // うえから みた あたま（はなが うえ）
  const headTop = (x, y, r = 40) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.skin}"/>${ln(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`)}
    <path d="M${x - 6} ${y - r + 2}L${x} ${y - r - 10}L${x + 6} ${y - r + 2}" style="fill:${C.skin}"/>${ln(`M${x - 6} ${y - r + 2}L${x} ${y - r - 10}L${x + 6} ${y - r + 2}`)}
    <ellipse cx="${x - r - 4}" cy="${y}" rx="6" ry="12" style="fill:${C.skinD}"/>${ln(`M${x - r - 10} ${y}a6 12 0 1 0 12 0a6 12 0 1 0 -12 0`)}
    <ellipse cx="${x + r + 4}" cy="${y}" rx="6" ry="12" style="fill:${C.skinD}"/>${ln(`M${x + r - 2} ${y}a6 12 0 1 0 12 0a6 12 0 1 0 -12 0`)}`;

  F['ear-pinna'] = {
    alt: 'みぎの みみ（じかい）を よこから みた え。そとがわを まく ふち、その うちがわの もう 1ぽんの やま、みみの あなの まわりの くぼみ、あなの まえの ちいさな でっぱり、みみたぶ',
    box: '0 0 320 220',
    svg: `${pinna(150, 98, 1.2)}
      ${T(260, 30, 'そとがわの ふち', 'tx-s')}${dash('M220 36L188 44')}
      ${T(270, 74, 'うちがわの やま', 'tx-s')}${dash('M226 76L172 80')}
      ${T(270, 118, 'あなの まわりの', 'tx-s')}${T(270, 132, 'くぼみ', 'tx-s')}${dash('M226 120L160 106')}
      ${T(54, 60, 'まえの', 'tx-s')}${T(54, 74, 'でっぱり', 'tx-s')}${dash('M70 82L118 98')}
      ${T(60, 196, 'みみたぶ', 'tx-s')}${dash('M86 192L140 192')}`
  };

  F['ep-time'] = {
    alt: 'うえから みた あたま。みぎから きた おとは、みぎの みみに さきに、ひだりの みみに すこし おくれて とどく。まよこの おとで、さは さいだい やく 700マイクロびょう（1まんぶんの 7びょう）',
    box: '0 0 320 200',
    svg: `${headTop(130, 100, 44)}
      ${wave(260, 100, 3, 16, C.sound, 10, -1)}
      ${A('M240 100H184', C.sound, 2.6)}
      ${A('M240 70Q140 30 86 92', C.sound, 2)}
      ${T(196, 132, 'さき', 'tx')}${T(66, 132, 'あと', 'tx')}
      ${T(130, 106, 'はな↑', 'tx-s')}
      ${T(160, 180, 'さは さいだい やく 1まんぶんの 7びょう', 'tx-s')}`
  };

  F['ep-rayleigh'] = {
    alt: 'みぎと ひだりの みみに とどく なみの やまの ずれ。この ずれを のうが つかえるのは、1びょうに やく 1500かいより ひくい おとだけ。1907ねんに レイリーきょうが、みみは なみの ずれを かんじとれると けつろんした',
    box: '0 0 320 190',
    svg: `${T(30, 50, 'みぎ', 'tx', 'start')}${T(30, 110, 'ひだり', 'tx', 'start')}
      <path d="M80 50q15 -24 30 0t30 0t30 0t30 0t30 0t30 0t30 0" style="fill:none;stroke:${C.sound};stroke-width:2.4"/>
      <path d="M96 110q15 -24 30 0t30 0t30 0t30 0t30 0t30 0" style="fill:none;stroke:${C.sound};stroke-width:2.4"/>
      ${dash('M95 30V130')}${dash('M111 30V130')}
      ${T(103, 148, 'ずれ', 'tx-s')}
      ${T(160, 172, 'ひくい おと（1500ヘルツより したで つかえる）', 'tx-s')}`
  };

  F['ep-shadow'] = {
    alt: 'たかい おとは あたまに さえぎられて、とおい ほうの みみの がわに おとの かげが できる。とおい ほうの みみでは おとが ちいさく なる',
    box: '0 0 320 200',
    svg: `<path d="M130 56L20 40V160L130 144Z" style="fill:#8a8f94" opacity="0.18"/>
      ${headTop(150, 100, 44)}
      ${[0, 1, 2, 3].map(i => `<path d="M${290 - i * 14} 40q-10 60 0 120" style="fill:none;stroke:${C.sound};stroke-width:2.2" opacity="${1 - i * 0.15}"/>`).join('')}
      ${T(60, 30, 'おとの かげ', 'tx')}
      ${T(60, 186, 'ちいさく きこえる', 'tx-s')}${T(250, 186, 'たかい おと', 'tx-s')}`
  };

  F['ep-cone'] = {
    alt: 'あたまの よこに ひろがる えんすいの かたちの ばしょ。この うえの どこから おとが きても、2つの みみの じかんの さも おおきさの さも おなじに なる（こんどうの えんすい）。まえ うえと うしろ したの おとが まぎれる',
    box: '0 0 320 210',
    svg: `<path d="M140 105L300 30V180Z" style="fill:#e3aab2" opacity="0.45"/>${ln('M140 105L300 30M140 105L300 180')}
      <ellipse cx="300" cy="105" rx="18" ry="75" style="fill:none;stroke:#c9634e;stroke-width:1.6;stroke-dasharray:4 4"/>
      ${headTop(100, 105, 40)}
      <circle cx="292" cy="44" r="7" style="fill:${C.sound}"/><circle cx="296" cy="166" r="7" style="fill:${C.sound}"/>
      ${T(250, 26, 'まえ うえ', 'tx-s')}${T(252, 200, 'うしろ した', 'tx-s')}
      ${T(230, 110, 'おなじに なる', 'tx')}`
  };

  F['ep-turn'] = {
    alt: 'くびを すこし まわすと、2つの みみの さが かわって、まえか うしろかの まよいが とけやすく なる',
    box: '0 0 320 190',
    svg: `${headTop(160, 104, 46)}
      ${A('M104 50Q160 20 216 50', C.red, 2.6)}
      ${T(160, 18, 'くびを まわす', 'tx')}
      <circle cx="40" cy="104" r="8" style="fill:${C.sound}"/>${T(40, 134, 'おと', 'tx-s')}
      ${T(160, 180, 'さが かわって わかりやすく', 'tx-s')}`
  };

  // ほうこうで かわる おとの もよう
  const spec = (x, y, notch) => `<path d="M${x} ${y}h80" style="stroke:#3a3934;stroke-width:1"/>
    <path d="M${x} ${y - 14}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const px = x + i * 10 + 10; const py = y - 14 - (Math.abs(i - notch) < 1 ? -10 : i === notch + 2 ? 8 : 0); return `L${px} ${py}`; }).join('')}" style="fill:none;stroke:${C.red};stroke-width:2"/>`;
  F['ep-filter'] = {
    alt: 'まえ・うえ・うしろから きた おとは、じかいの でこぼこで はねかえり かたが かわり、おとの なかの たかい ぶぶんの やまと たにの もようが それぞれ ちがう。まうえの おとでは 7000ヘルツ ちかくの やまが てがかり',
    box: '0 0 320 220',
    svg: `${pinna(160, 120, 0.85)}
      ${A('M160 20V54', C.sound, 2.4)}${T(160, 16, 'うえ', 'tx-s')}
      ${A('M290 120H210', C.sound, 2.4)}${T(296, 108, 'うしろ', 'tx-s', 'end')}
      ${A('M30 120H110', C.sound, 2.4)}${T(30, 108, 'まえ', 'tx-s', 'start')}
      ${spec(200, 44, 5)}${spec(222, 176, 3)}${spec(18, 176, 1)}
      ${T(160, 214, 'くる むきで、もようが ちがう', 'tx')}`
  };

  F['ep-hrtf'] = {
    alt: 'おとは あたまと じかいを とおると、むきごとに すこし かわって こまくに とどく。この かわりかたを とうぶでんたつかんすうと いい、うえか したかを しる てがかりに なる',
    box: '0 0 320 170',
    svg: `<rect x="10" y="60" width="70" height="50" rx="8" style="fill:#e8e4f2"/>${T(45, 90, 'おと', 'tx')}
      ${A('M84 85H116')}
      <rect x="120" y="50" width="90" height="70" rx="8" style="fill:${C.skin}"/>${ln('M128 50H202Q210 50 210 58V112Q210 120 202 120H128Q120 120 120 112V58Q120 50 128 50Z')}
      ${T(165, 80, 'あたまと', 'tx-k')}${T(165, 98, 'じかい', 'tx-k')}
      ${A('M214 85H246')}
      <rect x="250" y="60" width="62" height="50" rx="8" style="fill:#dde9ee"/>${T(281, 90, 'こまく', 'tx-k')}
      ${T(160, 150, 'むきごとに おとが すこし かわる', 'tx')}`
  };

  F['ep-lobe'] = {
    alt: 'じかいは ほとんどが なんこつ（こい いろ）で できて いるが、みみたぶだけは なんこつが なく、やわらかい しぼうと せんいで できて いる',
    box: '0 0 320 210',
    svg: `${pinna(140, 96, 1.15, { cart: true })}
      <rect x="230" y="50" width="16" height="16" rx="3" style="fill:${C.cart}"/>${ln('M230 50h16v16h-16z')}${T(252, 63, 'なんこつ', 'tx-s', 'start')}
      <rect x="230" y="80" width="16" height="16" rx="3" style="fill:${C.skin}"/>${ln('M230 80h16v16h-16z')}${T(252, 93, 'なんこつ なし', 'tx-s', 'start')}
      ${T(70, 196, 'みみたぶ', 'tx-s')}${dash('M96 192L132 184')}`
  };

  F['ep-mold'] = {
    alt: 'じかいの くぼみに かたを はめて かたちを かえると、うえか したかが ほとんど わからなく なった（1998ねんの じっけん）',
    box: '0 0 320 210',
    svg: `${pinna(110, 104, 1.1, { mold: true })}
      ${T(110, 200, 'かたを はめた みみ', 'tx-s')}
      ${A('M250 30V70', C.sound, 2)}${A('M250 180V140', C.sound, 2)}
      ${T(250, 22, 'うえ？', 'tx')}${T(250, 200, 'した？', 'tx')}
      ${q(250, 105)}`
  };

  F['ep-weeks'] = {
    alt: 'かたを はめた ちょくごに うえ したの せいかくさが おおきく さがり、くらす うちに しだいに もどって、すうしゅうかんで ただしく ききわけられた。ひだり みぎは ずっと ふつう',
    box: '0 0 320 200',
    svg: `${ln('M40 30V160H300')}
      ${T(30, 40, 'よい', 'tx-s', 'end')}${T(30, 156, 'わるい', 'tx-s', 'end')}
      <path d="M40 46H80L84 146Q150 110 200 70Q240 52 290 48" style="fill:none;stroke:${C.red};stroke-width:2.6"/>
      <path d="M40 40H290" style="fill:none;stroke:${C.green};stroke-width:2.2;stroke-dasharray:6 4"/>
      ${A('M84 22V40', '#3a3934', 1.6)}${T(84, 18, 'かたを はめる', 'tx-s')}
      ${T(170, 180, 'すうしゅうかん', 'tx')}
      ${T(200, 104, 'うえ した', 'tx-s')}${T(250, 30, 'ひだり みぎ', 'tx-s')}`
  };

  F['ep-both'] = {
    alt: 'かたを はずすと、すぐに もとの みみで ふつうに ききわけられた。あたらしい みみも もとの みみも、どちらも つかえた',
    box: '0 0 320 200',
    svg: `${pinna(90, 96, 0.95, { mold: true })}${pinna(230, 96, 0.95)}
      ${ok(90, 180)}${ok(230, 180)}
      ${T(90, 22, 'かた あり', 'tx')}${T(230, 22, 'かた なし', 'tx')}
      ${T(160, 100, 'どちらも', 'tx-s')}`
  };

  // ネコと ひと
  F['ep-dogcat'] = {
    alt: 'ひだり：ネコは きに なる おとの ほうへ みみを くるっと むける。みぎ：ひとは みみを おとの ほうへ むけない',
    box: '0 0 320 200',
    svg: `<g transform="translate(80 120)"><ellipse cx="0" cy="10" rx="40" ry="34" style="fill:#e09d62"/>${ln('M-40 10a40 34 0 1 0 80 0a40 34 0 1 0 -80 0')}
        <path d="M-30 -14L-34 -52L-6 -26Z" style="fill:#e09d62"/>${ln('M-30 -14L-34 -52L-6 -26')}
        <path d="M14 -26L40 -46L34 -8Z" style="fill:#e09d62"/>${ln('M14 -26L40 -46L34 -8')}
        <circle cx="-14" cy="4" r="3.5" style="fill:#33322e"/><circle cx="14" cy="4" r="3.5" style="fill:#33322e"/>
        <path d="M-4 16l4 4l4 -4" style="fill:none;stroke:#3a3934;stroke-width:1.6"/></g>
      ${A('M126 70Q132 50 120 40', C.red, 2)}
      ${wave(150, 70, 2, 10, C.sound, 9)}
      ${T(80, 190, 'ネコ：みみを むける', 'tx-s')}
      <g transform="translate(240 116)"><circle cx="0" cy="0" r="38" style="fill:${C.skin}"/>${ln('M-38 0a38 38 0 1 0 76 0a38 38 0 1 0 -76 0')}
        <path d="M-38 -6Q-50 -8 -50 6Q-50 18 -38 14Z" style="fill:${C.skinD}"/>${ln('M-38 -6Q-50 -8 -50 6Q-50 18 -38 14')}
        <path d="M38 -6Q50 -8 50 6Q50 18 38 14Z" style="fill:${C.skinD}"/>${ln('M38 -6Q50 -8 50 6Q50 18 38 14')}
        <circle cx="-12" cy="-4" r="3" style="fill:#33322e"/><circle cx="12" cy="-4" r="3" style="fill:#33322e"/>
        <path d="M-8 14q8 6 16 0" style="fill:none;stroke:#b36a5e;stroke-width:1.6"/></g>
      ${T(240, 190, 'ひと：むけない', 'tx-s')}`
  };

  F['ep-fossil'] = {
    alt: 'みみの うえの ちいさな きんにく（じょうじかいきん）。みみを うごかす しくみは やく 2500まんねん まえから「しんけいの かせき」として のうに のこって いる。ききとりにくい はなしを きこうと すると、この きんにくが つよく はたらいた',
    box: '0 0 320 210',
    svg: `<path d="M150 30Q90 30 86 90Q84 120 100 136L96 176H180Q190 158 198 148Q216 148 218 132L214 120L226 112L214 92Q220 30 150 30Z" style="fill:${C.skin}"/>${ln('M150 30Q90 30 86 90Q84 120 100 136L96 176H180Q190 158 198 148Q216 148 218 132L214 120L226 112L214 92Q220 30 150 30Z')}
      <path d="M122 92Q106 88 106 106Q106 120 122 118" style="fill:${C.skinD}"/>${ln('M122 92Q106 88 106 106Q106 120 122 118')}
      <path d="M104 72Q118 60 134 70L130 84Q118 78 108 84Z" style="fill:${C.red}" opacity="0.8"/>
      <circle cx="190" cy="84" r="3" style="fill:#33322e"/>
      ${T(60, 40, 'みみの うえの', 'tx-s')}${T(60, 54, 'きんにく', 'tx-s')}${dash('M70 60L106 72')}
      ${T(270, 40, 'やく 2500まんねん', 'tx-s')}${T(270, 54, 'のこる', 'tx-s')}
      ${T(160, 200, 'ききとりにくい と ピクッ', 'tx')}`
  };

  F['ep-look'] = {
    alt: 'みてみよう。めを つぶった ひとの まわりで、ほかの ひとが てを 1かい たたき、どこで なったか ゆびさして もらう。まえと うしろで まちがえるか よそうする',
    box: '0 0 320 200',
    svg: `${headTop(160, 104, 38)}
      ${[[160, 30, 'まえ'], [160, 186, 'うしろ'], [50, 104, 'ひだり'], [270, 104, 'みぎ']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="12" style="fill:#f0e2b0"/>${ln(`M${x - 12} ${y}a12 12 0 1 0 24 0a12 12 0 1 0 -24 0`)}${T(x + (x < 100 ? -2 : x > 220 ? 2 : 22), y + (x === 160 ? 5 : 30), t, 'tx-s', x === 160 ? 'start' : 'middle')}`).join('')}
      ${T(270, 30, 'パン！', 'tx')}`
  };

  // ---------- ことば ----------
  F['ear-words'] = {
    alt: 'みみの えと、「耳」と いう じと、しょくパンの みみ。どれも「みみ」',
    box: '0 0 320 190',
    svg: `${pinna(60, 86, 0.8)}
      <text x="160" y="120" text-anchor="middle" style="font:500 72px var(--font);fill:#3a3934">耳</text>
      <rect x="226" y="54" width="76" height="76" rx="14" style="fill:${C.crust}"/><rect x="234" y="62" width="60" height="60" rx="8" style="fill:#f6ecd2"/>
      ${T(60, 178, 'からだの みみ', 'tx-s')}${T(160, 178, 'じ', 'tx-s')}${T(264, 178, 'パンの みみ', 'tx-s')}`
  };

  F['eword-kanji'] = {
    alt: 'みみの かたちを かたどって、「耳」と いう じが できた（しょうけいもじ）。おんよみは「ジ」、くんよみは「みみ」',
    box: '0 0 320 180',
    svg: `${pinna(70, 86, 0.9)}
      ${A('M130 90H180', C.red, 2.6)}${T(155, 76, 'かたちから', 'tx-s')}
      <text x="240" y="120" text-anchor="middle" style="font:500 80px var(--font);fill:#3a3934">耳</text>
      ${T(240, 168, 'ジ ／ みみ', 'tx')}`
  };

  F['eword-nomi'] = {
    alt: 'かんぶんでは「耳」を「のみ」と よみ、「〜だけ」と いう いみの じとしても つかう',
    box: '0 0 320 160',
    svg: `<rect x="40" y="30" width="240" height="90" rx="10" style="fill:#f0e2b0"/>${ln('M50 30H270Q280 30 280 40V110Q280 120 270 120H50Q40 120 40 110V40Q40 30 50 30Z')}
      <text x="110" y="96" text-anchor="middle" style="font:500 52px var(--font);fill:#3a3934">耳</text>
      ${A('M150 76H180')}
      ${T(230, 70, 'のみ', 'tx-b')}${T(230, 92, '（〜だけ）', 'tx')}
      ${T(160, 150, 'かりて つかう いみ', 'tx-s')}`
  };

  F['eword-edge'] = {
    alt: 'ひらたい ものの ふちも「みみ」。しょくパンの まわり、かみの ふち、ぬのの はしで よこいとが おりかえす ところ',
    box: '0 0 320 180',
    svg: `<rect x="16" y="40" width="84" height="84" rx="14" style="fill:${C.crust}"/>${ln('M30 40H86Q100 40 100 54V110Q100 124 86 124H30Q16 124 16 110V54Q16 40 30 40Z')}<rect x="26" y="50" width="64" height="64" rx="8" style="fill:#f6ecd2"/>
      <rect x="120" y="40" width="80" height="84" style="fill:#fffdf8"/>${ln('M120 40H200V124H120Z')}<path d="M120 40V124" style="stroke:${C.red};stroke-width:4"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M128 ${56 + i * 14}H192" style="stroke:#cde2e8;stroke-width:1.2"/>`).join('')}
      <rect x="220" y="40" width="84" height="84" style="fill:#8fb3d1"/>${ln('M220 40H304V124H220Z')}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M224 ${48 + i * 11}H300" style="stroke:#e9f1f7;stroke-width:1.4"/><path d="M300 ${48 + i * 11}q6 3 0 5.5" style="fill:none;stroke:${C.red};stroke-width:1.6"/>`).join('')}
      ${T(58, 148, 'パンの みみ', 'tx-s')}${T(160, 148, 'かみの みみ', 'tx-s')}${T(262, 148, 'ぬのの みみ', 'tx-s')}
      ${T(160, 174, 'どれも ひらたい ものの ふち', 'tx')}`
  };

  F['eword-koban'] = {
    alt: 'こばんの まわりの ふちも「みみ」。こばんの ふちから、こばんの まいすうの いみにも ひろがった',
    box: '0 0 320 190',
    svg: `<ellipse cx="100" cy="94" rx="50" ry="74" style="fill:${C.gold}"/>${ln('M50 94a50 74 0 1 0 100 0a50 74 0 1 0 -100 0', 2)}
      <ellipse cx="100" cy="94" rx="42" ry="66" style="fill:none;stroke:#b8902a;stroke-width:1.4"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M68 ${50 + i * 13}H132" style="stroke:#c9a23c;stroke-width:1.2"/>`).join('')}
      ${dash('M146 70L196 50')}${T(240, 48, 'ふち＝みみ', 'tx')}
      ${A('M196 100H226')}${T(270, 100, 'まいすう', 'tx')}
      ${T(240, 160, '1694ねんの ほんに', 'tx-s')}${T(240, 176, '「こばんの みみを そろえ」', 'tx-s')}`
  };

  F['eword-oldest'] = {
    alt: 'からだの「みみ」の いちばん ふるい つかいかたは、720ねんの にほんしょきの はなし。きずを さぐると、モズが みみから とびだして いった',
    box: '0 0 320 190',
    svg: `<rect x="20" y="40" width="130" height="110" rx="4" style="fill:#f0e2b0"/>${ln('M20 40H150V150H20Z')}
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${130 - i * 20} 52V138" style="stroke:#b0835a;stroke-width:1.2"/>`).join('')}
      ${T(85, 172, 'にほんしょき（720ねん）', 'tx-s')}
      <g transform="translate(240 80)"><ellipse cx="0" cy="0" rx="22" ry="12" style="fill:#b0835a"/>${ln('M-22 0a22 12 0 1 0 44 0a22 12 0 1 0 -44 0')}
        <circle cx="20" cy="-8" r="9" style="fill:#b0835a"/>${ln('M11 -8a9 9 0 1 0 18 0a9 9 0 1 0 -18 0')}<path d="M29 -8l7 2l-7 2" style="fill:#e5b844"/>
        <path d="M-6 -6L-26 -30L6 -10Z" style="fill:#8c6a48"/>${ln('M-6 -6L-26 -30L6 -10')}<path d="M-22 2L-40 8L-22 6Z" style="fill:#8c6a48"/>
        <circle cx="22" cy="-10" r="1.8" style="fill:#33322e"/></g>
      ${T(240, 124, 'モズ', 'tx')}${T(240, 142, 'みみから とびだした', 'tx-s')}`
  };

  F['eword-drum'] = {
    alt: '「こまく」は オランダごの トロンメル・フリース（たいこの まく）を やくした ことば。1774ねんの かいたいしんしょに でて くる。えいごの ティンパヌムも ギリシャごの「たいこ」から',
    box: '0 0 320 190',
    svg: `<ellipse cx="90" cy="60" rx="56" ry="16" style="fill:#f6efe1"/>${ln('M34 60a56 16 0 1 0 112 0a56 16 0 1 0 -112 0')}
      <path d="M34 60V130Q90 150 146 130V60" style="fill:#c9634e"/>${ln('M34 60V130Q90 150 146 130V60')}
      ${[0, 1, 2, 3].map(i => `<path d="M${44 + i * 28} 74L${58 + i * 28} 136" style="stroke:#f0e2b0;stroke-width:2"/>`).join('')}
      ${T(90, 172, 'たいこの まく', 'tx-s')}
      ${A('M160 96H190')}
      <circle cx="250" cy="90" r="44" style="fill:#e6eef2"/>${ln('M206 90a44 44 0 1 0 88 0a44 44 0 1 0 -88 0', 2)}
      ${T(250, 96, 'こまく', 'tx')}${T(250, 172, '1774ねん かいたいしんしょ', 'tx-s')}`
  };

  const snailShell = (cx, cy, r) => {
    const pts = []; for (let i = 0; i <= 100; i++) { const t = i / 100, a = t * 2.5 * 2 * Math.PI, rr = r * (1 - t * 0.85); pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`); }
    return `<path d="M${pts.join('L')}" style="fill:none;stroke:#3a3934;stroke-width:2"/>`;
  };
  F['eword-snail'] = {
    alt: '「かぎゅう（蝸牛）」は もとは カタツムリの こと。うちみみの、カタツムリの からの かたちの ところの なまえに なった',
    box: '0 0 320 180',
    svg: `<path d="M20 140H130Q140 140 136 128L120 120" style="fill:#d9b98f"/>${ln('M20 140H130Q140 140 136 128')}
      <circle cx="80" cy="96" r="44" style="fill:#e09d62"/>${snailShell(80, 96, 42)}
      <path d="M118 124Q140 96 136 74" style="fill:none;stroke:#3a3934;stroke-width:1.4"/><circle cx="136" cy="72" r="3" style="fill:#3a3934"/>
      ${T(80, 168, 'カタツムリ', 'tx-s')}
      ${A('M160 96H190')}
      <circle cx="250" cy="96" r="44" style="fill:#9cc3d9"/>${snailShell(250, 96, 42)}
      ${T(250, 168, 'かぎゅう（うちみみ）', 'tx-s')}`
  };

  F['eword-bones'] = {
    alt: '3つの ほねの なまえは かたちから。つちこつは ハンマー、あぶみこつは うまに のる ときの あぶみ、きぬたこつは おくばの ような かたち',
    box: '0 0 320 200',
    svg: `<rect x="50" y="34" width="44" height="22" rx="3" style="fill:#8a8f94"/>${ln('M50 34h44v22h-44z')}<rect x="66" y="56" width="10" height="56" style="fill:#b0835a"/>${ln('M66 56h10v56h-10z')}
      ${T(72, 136, 'つち（ハンマー）', 'tx-s')}
      <path d="M150 50L186 50Q196 110 168 110Q140 110 150 50Z" style="fill:none;stroke:#3a3934;stroke-width:3"/><path d="M150 110H186" style="stroke:#3a3934;stroke-width:6"/><path d="M168 30V50" style="stroke:#b0835a;stroke-width:4"/>
      ${T(168, 136, 'あぶみ', 'tx-s')}
      <path d="M232 52Q244 40 256 52Q268 40 280 52Q284 80 272 108L264 90L256 112L248 90L240 108Q228 80 232 52Z" style="fill:#fffdf8"/>${ln('M232 52Q244 40 256 52Q268 40 280 52Q284 80 272 108L264 90L256 112L248 90L240 108Q228 80 232 52Z')}
      ${T(256, 136, 'おくば', 'tx-s')}
      ${T(72, 168, 'つちこつ', 'tx')}${T(168, 168, 'あぶみこつ', 'tx')}${T(256, 168, 'きぬたこつ', 'tx')}
      ${T(160, 194, 'かたちから なまえが ついた', 'tx-s')}`
  };

  F['eword-kinuta'] = {
    alt: 'ひだり：きぬた（砧）は、きづちで ぬのを うって やわらかく する きや いしの だい。みぎ：ラテンごの なまえ インクスは かなとこ（てつを うつ だい）。どちらも うえから うたれる だい',
    box: '0 0 320 200',
    svg: `<rect x="30" y="110" width="110" height="40" rx="4" style="fill:#b0835a"/>${ln('M30 110h110v40h-110z')}
      <path d="M40 104H130" style="stroke:#e3aab2;stroke-width:10;stroke-linecap:round"/>
      <g transform="rotate(-25 100 60)"><rect x="60" y="50" width="50" height="18" rx="4" style="fill:#d9b98f"/>${ln('M60 50h50v18h-50z')}<rect x="80" y="68" width="8" height="40" style="fill:#d9b98f"/>${ln('M80 68h8v40h-8z')}</g>
      ${T(85, 176, 'きぬた（ぬのを うつ だい）', 'tx-s')}
      <path d="M190 100H300L286 120H260L266 150H222L228 120H204Z" style="fill:#5b5a52"/>${ln('M190 100H300L286 120H260L266 150H222L228 120H204Z')}
      <path d="M190 100L170 96L190 108Z" style="fill:#5b5a52"/>
      ${T(244, 176, 'かなとこ（インクス）', 'tx-s')}
      ${T(160, 30, 'どちらも「うたれる だい」', 'tx')}`
  };

  F['eword-stirrup'] = {
    alt: 'あぶみこつを 1546ねんに みつけた イングラッシアは、シチリアで うまや ロバに のる ときに つかう きの あぶみに たとえた',
    box: '0 0 320 190',
    svg: `<path d="M60 40L110 40Q126 120 85 120Q44 120 60 40Z" style="fill:none;stroke:#b0835a;stroke-width:8;stroke-linejoin:round"/><rect x="50" y="116" width="70" height="14" rx="3" style="fill:#b0835a"/>${ln('M50 116h70v14h-70z')}
      <path d="M85 20V40" style="stroke:#5b5a52;stroke-width:3"/>
      ${T(85, 160, 'きの あぶみ', 'tx-s')}
      ${A('M150 84H180')}
      <g transform="translate(250 84) scale(2.2)">${sh('M-16 -14H16L12 14H-12Z', '#fffdf8')}<path d="M-9 -8H9L7 8H-7Z" style="fill:#f6efe1"/>${ln('M-9 -8H9L7 8H-7Z')}</g>
      ${T(250, 160, 'あぶみこつ', 'tx-s')}
      ${T(160, 184, '1546ねん イングラッシア', 'tx-s')}`
  };

  F['eword-corn'] = {
    alt: 'えいごでは、からだの みみも、むぎや トウモロコシの ほも「イヤー（ear）」。でも、もとは べつの ことば',
    box: '0 0 320 190',
    svg: `${pinna(80, 86, 0.8)}
      <g transform="translate(240 104)"><path d="M0 66V-20" style="stroke:#8aa05a;stroke-width:3"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${i % 2 ? 7 : -7}" cy="${-50 + i * 12}" rx="6" ry="10" transform="rotate(${i % 2 ? 25 : -25} ${i % 2 ? 7 : -7} ${-50 + i * 12})" style="fill:#e5b844"/>`).join('')}</g>
      ${T(80, 30, 'イヤー', 'tx')}${T(240, 30, 'イヤー', 'tx')}
      ${T(80, 178, 'からだの みみ', 'tx-s')}${T(240, 178, 'むぎの ほ', 'tx-s')}
      ${T(160, 100, '≠', 'tx-b')}`
  };

  F['eword-itai'] = {
    alt: '「みみが いたい」は、ほかの ひとの ことばが じぶんの よわい ところを ついて いて、きくのが つらい と いう いみ',
    box: '0 0 320 180',
    svg: `<circle cx="90" cy="90" r="40" style="fill:${C.skin}"/>${ln('M50 90a40 40 0 1 0 80 0a40 40 0 1 0 -80 0')}
      <circle cx="78" cy="84" r="3" style="fill:#33322e"/><circle cx="102" cy="84" r="3" style="fill:#33322e"/><path d="M80 104q10 -6 20 0" style="fill:none;stroke:#b36a5e;stroke-width:1.6"/>
      <path d="M128 82Q140 80 140 92Q140 104 128 100" style="fill:${C.skinD}"/>${ln('M128 82Q140 80 140 92Q140 104 128 100')}
      <rect x="180" y="40" width="120" height="50" rx="12" style="fill:#fffdf8"/>${ln('M192 40H288Q300 40 300 52V78Q300 90 288 90H220L204 102L208 90H192Q180 90 180 78V52Q180 40 192 40Z')}
      ${T(240, 70, 'いつも おそいよ', 'tx-s')}
      ${T(90, 160, 'きくのが つらい', 'tx')}`
  };

  F['eword-look'] = {
    alt: 'みてみよう。しょくパンの みみ、ノートの かみの ふち、タオルの はしを みくらべる。どれも ひらたい ものの ふち',
    box: '0 0 320 180',
    svg: `<rect x="20" y="40" width="80" height="80" rx="14" style="fill:${C.crust}"/><rect x="30" y="50" width="60" height="60" rx="8" style="fill:#f6ecd2"/>${ln('M34 40H86Q100 40 100 54V106Q100 120 86 120H34Q20 120 20 106V54Q20 40 34 40Z')}
      <rect x="124" y="40" width="72" height="80" style="fill:#fffdf8"/>${ln('M124 40h72v80h-72z')}${[0, 1, 2, 3, 4].map(i => `<path d="M132 ${56 + i * 13}H190" style="stroke:#cde2e8;stroke-width:1.2"/>`).join('')}
      <rect x="220" y="40" width="80" height="80" rx="4" style="fill:#e3aab2"/>${ln('M224 40h72q4 0 4 4v72q0 4 -4 4h-72q-4 0 -4 -4v-72q0 -4 4 -4z')}<path d="M220 52H300M220 108H300" style="stroke:#c9808c;stroke-width:3"/>
      <rect x="20" y="40" width="80" height="80" rx="14" style="fill:none;stroke:${C.red};stroke-width:3"/><path d="M124 40V120" style="stroke:${C.red};stroke-width:4"/><path d="M220 52H300M220 108H300" style="stroke:${C.red};stroke-width:2.5"/>
      ${T(60, 146, 'パン', 'tx-s')}${T(160, 146, 'ノート', 'tx-s')}${T(260, 146, 'タオル', 'tx-s')}
      ${T(160, 172, 'ふちを みくらべよう', 'tx')}`
  };
})();
