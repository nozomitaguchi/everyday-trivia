// かげ: かげの いろ（trivia/shadow-color.md）
// かげの なかは そらの ひかり → ひなたは たいようが つよい → そらが あおい わけ → ゆきの うえ → ゆうがた → ゆきの いろでは ない
// → めは くらべて みる → しろい かみ → あか・みどり・あおの ライト（ひょう・ふたつ さえぎる・3つの さいぼう・ライト1つ）→ みてみよう
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const S = window.AHA_SHADOW;
  if (!S) return;
  const { T, A, sun, ground, kid, lying, standing, ray } = S;
  const LY = '#e5b844';
  const INK = '#33322e';
  const SKY = '#6a98bd';
  const BSH = '#7f93b8'; // あおっぽい かげ
  const card = (x, y, w, h, fill = '#fffdf8', st = '#b0835a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill};stroke:${st};stroke-width:1.6"/>`;
  const line = (d, c = INK, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  const skyray = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="fill:none;stroke:${SKY};stroke-width:2;stroke-dasharray:3 4;stroke-linecap:round"/>`;
  const skyband = (h = 40) => `<rect x="8" y="6" width="304" height="${h}" rx="8" style="fill:#cde2e8"/>`;
  const wall = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#fffdf8;stroke:#a99f8c;stroke-width:1.4"/>`;
  const RGB = { r: '#d9534f', g: '#3f9e5b', b: '#4a78c8' };
  const lamp = (x, y, c) => `<circle cx="${x}" cy="${y}" r="11" style="fill:${c};stroke:${INK};stroke-width:1.4"/>`;
  const handShape = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 18v-20q0-5 4-5v-12q0-4 3-4t3 4v10v-14q0-4 3-4t3 4v14v-12q0-4 3-4t3 4v24q0 15-12 15h-2q-10 0-12-10Z" class="pale"/><path d="M-10 18v-20q0-5 4-5v-12q0-4 3-4t3 4v10v-14q0-4 3-4t3 4v14v-12q0-4 3-4t3 4v24q0 15-12 15h-2q-10 0-12-10Z" class="ln thin"/></g>`;

  F['shadow-color'] = {
    alt: 'はれた ひの かげは まっくろでは なく、すこし あおっぽい',
    svg: `
      ${skyband(50)}
      ${sun(40, 30, 12)}
      <rect x="8" y="140" width="304" height="54" rx="6" style="fill:#f4efe4"/>
      ${kid(140, 140, 1.4)}
      <g style="fill:${BSH};opacity:.7"><rect x="140" y="139" width="52" height="11" rx="4"/><circle cx="202" cy="144" r="9"/></g>
      ${T(250, 86, 'まっくろ？', 'tx')}${T(250, 106, 'すこし あおい？', 'tx')}`,
  };

  F['shc-skylight'] = {
    alt: 'かげの なかには たいようの ひかりは とどかないが、あおい そらの ひかりは とどく',
    svg: `
      ${skyband(44)}
      ${sun(36, 26, 11)}
      ${ray(48, 36, 120, 150)}
      <rect x="140" y="80" width="40" height="70" class="brown"/><rect x="140" y="80" width="40" height="70" class="ln thin"/>
      <rect x="180" y="150" width="120" height="16" style="fill:${BSH};opacity:.6"/>
      <rect x="20" y="150" width="120" height="16" style="fill:#f6ecc4"/>
      ${skyray(200, 48, 220, 148)}${skyray(250, 48, 250, 148)}${skyray(300, 48, 280, 148)}
      ${line('M20 166H300', '#a99f8c', 1.4)}
      ${T(80, 186, 'ひなた', 'tx')}${T(240, 186, 'かげ：そらの ひかりだけ', 'tx-s')}
      ${T(236, 30, 'そらの あおい ひかり', 'tx-s')}`,
  };

  F['shc-sunny-side'] = {
    alt: 'ひなたにも そらの ひかりは くるが、たいようの しろい ひかりの ほうが ずっと あかるい',
    svg: `
      <rect x="40" y="130" width="70" height="20" style="fill:${SKY};opacity:.6"/>
      <rect x="40" y="40" width="70" height="90" style="fill:#f6ecc4;stroke:#a99f8c;stroke-width:1.2"/>
      ${T(75, 172, 'ひなた', 'tx')}
      ${T(140, 90, 'たいよう', 'tx-s', 'start')}${T(140, 140, 'そら', 'tx-s', 'start')}
      <rect x="210" y="130" width="70" height="20" style="fill:${SKY};opacity:.6"/>
      ${T(245, 172, 'かげ', 'tx')}
      ${T(160, 24, 'あかるさの くらべ', 'tx')}
      ${T(245, 120, 'そらの ひかりだけ', 'tx-s')}`,
  };

  F['shc-why-blue-sky'] = {
    alt: 'くうきが あおい ひかりを つよく ちらす。ちらされた あおい ひかりが そら ぜんたいから じめんに ふりそそぐ',
    svg: `
      ${sun(30, 40, 12)}
      ${ray(46, 44, 160, 74)}
      ${[[160, 74], [200, 60], [240, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:#cde2e8;stroke:#8a8476;stroke-width:1"/>`).join('')}
      ${skyray(160, 74, 120, 160)}${skyray(160, 74, 200, 160)}${skyray(200, 60, 260, 160)}${skyray(240, 90, 160, 160)}${skyray(240, 90, 300, 140)}
      <rect x="20" y="160" width="290" height="10" rx="3" style="fill:#e6dcc4"/>
      ${T(200, 36, 'くうきが あおを ちらす', 'tx-s')}
      ${T(160, 192, 'そら ぜんたいから あおい ひかり', 'tx-s')}`,
  };

  F['shc-snow'] = {
    alt: 'ゆきの うえに のびる きの ながい かげは、あおむらさきに みえる',
    svg: `
      ${skyband(40)}
      <rect x="8" y="120" width="304" height="74" rx="6" style="fill:#fbfaf6;stroke:#d9d4ca;stroke-width:1"/>
      <rect x="54" y="60" width="10" height="64" class="brown"/>
      <circle cx="59" cy="54" r="22" class="green"/>
      <path d="M54 124L300 150L300 166L64 124Z" style="fill:#8b86c4;opacity:.65"/>
      ${T(220, 186, 'あおむらさきの かげ', 'tx')}
      ${T(200, 90, 'ゆきの うえ', 'tx-s')}`,
  };

  F['shc-evening'] = {
    alt: 'ゆうがたの きんいろの ひかりの なかでは、ゆきの うえの かげは はっきり あおむらさきに なる。めが まわりと くらべる はたらきも かかわる',
    svg: `
      <rect x="8" y="6" width="304" height="40" rx="8" style="fill:#f3d9a8"/>
      ${sun(290, 52, 11)}
      <rect x="8" y="120" width="304" height="74" rx="6" style="fill:#f6e4bf"/>
      ${kid(160, 130, 1.2)}
      <g style="fill:#7d73c0;opacity:.7"><rect x="108" y="128" width="52" height="11" rx="4"/><circle cx="98" cy="133" r="9"/></g>
      ${T(90, 186, 'きんいろの ひなた', 'tx-s')}${T(80, 100, 'ゆうがた', 'tx')}
      ${T(210, 186, 'あおむらさきの かげ', 'tx-s')}`,
  };

  F['shc-not-snow-color'] = {
    alt: 'ゆきが ふかい ところで あおいのは、こおりが あかい ひかりを すうから。かげの あおは ひかりの いろ',
    svg: `
      ${card(10, 30, 145, 140)}${card(165, 30, 145, 140)}
      <path d="M40 70h86v70h-86Z" style="fill:#fbfaf6;stroke:#d9d4ca;stroke-width:1"/>
      <path d="M70 70h26v70h-26Z" style="fill:#9cc6d8"/>
      ${T(82, 160, 'ゆきの あな', 'tx-s')}
      <rect x="195" y="70" width="86" height="70" style="fill:#fbfaf6;stroke:#d9d4ca;stroke-width:1"/>
      <rect x="230" y="100" width="51" height="40" style="fill:${BSH};opacity:.55"/>
      ${T(237, 160, 'かげ', 'tx-s')}
      ${T(82, 52, 'こおりが あかを すう', 'tx-s')}${T(237, 52, 'てらす ひかりが あおい', 'tx-s')}`,
  };

  F['shc-relative'] = {
    alt: 'めは いろ そのものより、まわりと くらべた いろを みるのが とくい。だから そとが うっすら あおいことに きづかない',
    svg: `
      <rect x="20" y="40" width="130" height="120" style="fill:#f1d9a8"/><rect x="170" y="40" width="130" height="120" style="fill:#bcd0e6"/>
      <rect x="60" y="80" width="50" height="40" style="fill:#c9c9c9"/><rect x="210" y="80" width="50" height="40" style="fill:#c9c9c9"/>
      ${T(160, 26, 'まんなかは おなじ いろ', 'tx')}
      ${T(160, 186, 'まわりで ちがって みえる', 'tx-s')}`,
  };

  F['shc-white-paper'] = {
    alt: 'かげの なかの しろい かみも、まっくろではなく しろく みえる',
    svg: `
      ${skyband(36)}
      ${sun(36, 22, 10)}
      <rect x="20" y="110" width="280" height="70" rx="6" style="fill:#e6dcc4"/>
      <rect x="160" y="110" width="140" height="70" style="fill:${BSH};opacity:.55"/>
      <path d="M60 130h70v36h-70Z" style="fill:#fffdf8;stroke:#a99f8c;stroke-width:1.2"/>
      <path d="M200 130h70v36h-70Z" style="fill:#e7ebf2;stroke:#a99f8c;stroke-width:1.2"/>
      ${T(95, 100, 'ひなた', 'tx')}${T(235, 100, 'かげ', 'tx')}
      ${T(235, 196, 'しろく みえる', 'tx-s')}`,
  };

  F['shc-rgb-table'] = {
    alt: 'あかを さえぎると みずいろ、みどりを さえぎると あかむらさき、あおを さえぎると きいろの かげ',
    svg: `
      ${[['r', '#3fb8c8', 'みずいろ'], ['g', '#c24fa8', 'あかむらさき'], ['b', '#e5c537', 'きいろ']].map(([k, sc, nm], i) => {
        const y = 22 + i * 60;
        return `${lamp(30, y + 18, RGB.r)}${lamp(56, y + 18, RGB.g)}${lamp(82, y + 18, RGB.b)}
          ${line(`M${k === 'r' ? 22 : k === 'g' ? 48 : 74} ${y + 10}l16 16M${k === 'r' ? 38 : k === 'g' ? 64 : 90} ${y + 10}l-16 16`, INK, 2.4)}
          ${A(`M100 ${y + 18}H140`)}
          <rect x="150" y="${y + 2}" width="56" height="32" rx="4" style="fill:${sc}"/>
          ${T(216, y + 23, nm, 'tx', 'start')}`;
      }).join('')}
      ${T(56, 196, 'さえぎる ひかり', 'tx-s')}${T(178, 196, 'かげの いろ', 'tx-s')}`,
  };

  F['shc-two-blocked'] = {
    alt: 'あかと あおを さえぎると、みどりだけが とどいて みどりの かげに なる',
    svg: `
      ${lamp(40, 50, RGB.r)}${lamp(40, 100, RGB.g)}${lamp(40, 150, RGB.b)}
      ${line('M32 42l16 16M48 42l-16 16M32 142l16 16M48 142l-16 16', INK, 2.4)}
      ${line('M54 100H230', RGB.g, 2, '4 4')}
      ${wall(240, 30, 60, 140)}
      <rect x="250" y="80" width="40" height="40" rx="4" style="fill:${RGB.g}"/>
      ${T(150, 90, 'みどりだけ とどく', 'tx-s')}
      ${T(270, 190, 'みどりの かげ', 'tx-s')}`,
  };

  F['shc-three-cells'] = {
    alt: 'あか・みどり・あおは ひかりの さんげんしょく。めには あか・みどり・あおに よく はんのうする 3しゅるいの さいぼうが ある',
    svg: `
      <circle cx="90" cy="80" r="40" style="fill:${RGB.r};opacity:.75"/>
      <circle cx="130" cy="80" r="40" style="fill:${RGB.g};opacity:.75"/>
      <circle cx="110" cy="114" r="40" style="fill:${RGB.b};opacity:.75"/>
      ${T(110, 186, 'ひかりの さんげんしょく', 'tx-s')}
      ${[[220, RGB.r], [250, RGB.g], [280, RGB.b]].map(([x, c]) => `<rect x="${x - 8}" y="60" width="16" height="60" rx="8" style="fill:${c}"/>`).join('')}
      ${T(250, 150, 'めの 3しゅるいの', 'tx-s')}${T(250, 166, 'さいぼう', 'tx-s')}`,
  };

  F['shc-one-light'] = {
    alt: 'あかるい へやで あかい ひかりの かげを つくると、かげは うすい みどりに みえる',
    svg: `
      <rect x="8" y="8" width="304" height="184" rx="8" style="fill:#f8f1e3"/>
      <rect x="30" y="80" width="30" height="20" rx="4" class="gray"/><rect x="58" y="76" width="8" height="28" style="fill:${RGB.r}"/>
      ${line('M66 90L240 50M66 90L240 150', RGB.r, 1.6, '4 4')}
      <rect x="240" y="30" width="56" height="140" rx="4" style="fill:#f0c4bc;stroke:#a99f8c;stroke-width:1.4"/>
      ${handShape(150, 84, 1.1)}
      <rect x="250" y="76" width="36" height="48" rx="6" style="fill:#bfe0c4"/>
      ${T(268, 186, 'うすい みどり', 'tx-s')}${T(60, 130, 'あかい ひかり', 'tx-s')}
      ${T(150, 30, 'あかるい へや', 'tx-s')}`,
  };

  F['shc-look-paper'] = {
    alt: 'はれた ひに、しろい かみの ひなたと かげの さかいめを くらべる。たいようは みない',
    svg: `
      <rect x="20" y="70" width="280" height="110" rx="6" style="fill:#fffdf8;stroke:#a99f8c;stroke-width:1.4"/>
      <path d="M160 70H300V180H120Z" style="fill:${BSH};opacity:.45"/>
      ${T(80, 130, 'ひなた', 'tx')}${T(240, 130, 'かげ', 'tx')}
      ${T(160, 40, 'さかいめの いろを くらべる', 'tx')}
      ${T(160, 198, 'たいようは みない', 'tx-s')}`,
  };

  F['shc-look-evening'] = {
    alt: 'ゆうがた、ながい かげと きんいろの ひなたを ならべて みる',
    svg: `
      <rect x="8" y="120" width="304" height="74" rx="6" style="fill:#f6e4bf"/>
      <rect x="8" y="6" width="304" height="40" rx="8" style="fill:#f3d9a8"/>
      <rect x="40" y="70" width="12" height="54" style="fill:#8a8476"/>
      <path d="M46 124L300 150L300 160L52 124Z" style="fill:#7d73c0;opacity:.6"/>
      ${T(200, 186, 'ながい かげの いろは？', 'tx')}
      ${T(200, 90, 'ゆうがたの ポール', 'tx-s')}`,
  };
})();
