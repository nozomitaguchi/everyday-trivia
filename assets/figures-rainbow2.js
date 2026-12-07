// にじ（2）：虹とは何か（きほん）と、虹のなぞときの歴史・過剰虹（れきし）。1つの絵に1つのこと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const fill = c => `style="fill:${c}"`;
  const COLS = ['#c9634e', '#e09d62', '#e5b844', '#2e8a63', '#6a98bd', '#8f83bf']; // あか → むらさき
  const RED = COLS[0], VIO = COLS[5], SUNC = '#e5b844';
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  const f1 = v => Math.round(v * 10) / 10;
  const bow = (cx, cy, r, w = 4, rev = false, op = 1, from = 180, to = 0) => {
    const cs = rev ? [...COLS].reverse() : COLS;
    return `<g opacity="${op}">${cs.map((c, i) => {
      const rr = r - i * w;
      const [x1, y1] = P(cx, cy, rr, from), [x2, y2] = P(cx, cy, rr, to);
      return `<path d="M${f1(x1)} ${f1(y1)}A${rr} ${rr} 0 0 1 ${f1(x2)} ${f1(y2)}" style="fill:none;stroke:${c};stroke-width:${w + 0.6}"/>`;
    }).join('')}</g>`;
  };
  const sun = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(SUNC)}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const [x1, y1] = P(x, y, r + 4, a), [x2, y2] = P(x, y, r + 9, a); return `<path class="ln thin s-soft" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`; }).join('')}`;
  const kid = (x, y, s = 1, c = '#6a98bd') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="8" ${fill('#f2c9a5')}/><circle class="ln thin" cx="0" cy="-34" r="8"/><path d="M-9 -24h18l3 18h-24Z" ${fill(c)}/><path class="ln thin" d="M-9 -24h18l3 18h-24Z"/><path class="ln" d="M-5 -6v6M5 -6v6"/></g>`;
  const drop = (cx, cy, r) => `<circle class="glass" cx="${cx}" cy="${cy}" r="${r}"/><circle class="ln${r < 12 ? ' thin' : ''}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const ray = (d, c = SUNC, w = 3) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const ok = (x, y) => `<circle class="green" cx="${x}" cy="${y}" r="9"/><path class="ln thin" style="stroke:#fff" d="M${x - 4} ${y}l3 3 5-6"/>`;
  const ng = (x, y) => `<circle class="red" cx="${x}" cy="${y}" r="9"/><path class="ln thin" style="stroke:#fff" d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8"/>`;
  const ground = (y = 170, x1 = 10, x2 = 310) => `<path class="ln" d="M${x1} ${y}H${x2}"/>`;
  const prism = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="glass" d="M-30 40L0 -26L30 40Z"/><path class="ln" d="M-30 40L0 -26L30 40Z"/></g>`;
  const spread = (x, y, x2, y0, gap) => COLS.map((c, i) => ray(`M${x} ${y}L${x2} ${y0 + i * gap}`, c, 2.6)).join('');
  const whiteRay = (x1, y, x2) => `${ray(`M${x1} ${y}H${x2}`, '#fffdf8', 6)}<path class="ln thin" d="M${x1} ${y - 3}H${x2}M${x1} ${y + 3}H${x2}"/>`;
  const card = (x, y, w, h) => `<rect class="white" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const eye = (x, y, open = true) => open
    ? `<ellipse class="white" cx="${x}" cy="${y}" rx="14" ry="9"/><ellipse class="ln thin" cx="${x}" cy="${y}" rx="14" ry="9"/><circle class="coal" cx="${x}" cy="${y}" r="4.5"/>`
    : `<path class="ln" d="M${x - 14} ${y}q14 8 28 0"/>`;

  // ================= きほん =================
  F['rainbow-basics'] = {
    alt: 'にじは、そらにうかんでいるものではない。じぶんのめにむかってくるひかりのむき。めをてっぺんにしたえんすいのうえのあめつぶから、ひかりがとどく',
    svg: `
      ${sun(28, 30)}
      ${ground(172)}
      ${kid(70, 172, 1.1)}
      <path d="M70 134L300 30L300 172Z" style="fill:#e5b844;opacity:.16"/>
      <path class="ln thin dash" d="M70 134L300 30M70 134L300 172"/>
      <ellipse class="ln thin" cx="300" cy="101" rx="12" ry="71"/>
      ${[[288, 40], [296, 60], [304, 150], [292, 162], [310, 90]].map(([x, y]) => drop(x, y, 5)).join('')}
      ${T(200, 196, 'めが てっぺんの えんすい', 'tx-s')}`,
  };
  F['rbw-white-mix'] = {
    alt: 'しろくみえるおひさまのひかりには、あかからむらさきまで、いろいろないろのひかりがまざっている',
    svg: `
      ${sun(50, 100, 22)}
      ${whiteRay(84, 100, 150)}
      ${T(118, 84, 'しろい ひかり', 'tx-s')}
      ${COLS.map((c, i) => `<rect x="${188 + i * 20}" y="72" width="18" height="56" rx="4" ${fill(c)}/>`).join('')}
      ${T(246, 152, 'いろいろな いろが まざる', 'tx-s')}
      <text class="tx-b" x="170" y="106" text-anchor="middle">=</text>`,
  };
  F['rbw-two-prisms'] = {
    alt: 'ニュートンは、プリズムでわけたひかりのうち、いっしょくだけをいたのあなにとおして、2つめのプリズムにいれた。いろはかわらなかった',
    svg: `
      ${whiteRay(10, 70, 64)}
      ${prism(80, 70, 0.9)}
      ${spread(90, 76, 150, 50, 10)}
      <rect class="brown" x="150" y="36" width="8" height="80"/>
      ${ray('M154 80L214 96', COLS[3], 3)}
      ${prism(230, 96, 0.9)}
      ${ray('M238 102L306 134', COLS[3], 3)}
      ${T(80, 140, '1つめ', 'tx-s')}${T(154, 28, 'あなの あいた いた', 'tx-s')}${T(230, 150, '2つめ', 'tx-s')}
      ${T(160, 186, 'みどりは みどりの まま', 'tx')}`,
  };
  F['rbw-cone'] = {
    alt: 'おなじいろをおくってくるあめつぶは、たいようとあたまをむすぶせんのまわりに、ぐるりとえんすいのかたちにならんでいる',
    svg: `
      ${sun(20, 22, 10)}
      <path class="ln thin dash" d="M28 30L310 150"/>
      ${kid(70, 116, 0.9)}
      <path class="ln thin" d="M70 85L255 30M70 85L255 170"/>
      <ellipse cx="255" cy="110" rx="24" ry="80" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      ${[0, 60, 120, 180, 240, 300].map(a => drop(f1(255 + 24 * Math.cos(a * Math.PI / 180)), f1(110 - 80 * Math.sin(a * Math.PI / 180)), 5)).join('')}
      ${T(130, 196, 'わの うえの あめつぶ → おなじ いろ', 'tx-s')}`,
  };
  F['rbw-friend'] = {
    alt: 'となりにたっているひとのにじは、べつのあめつぶからきたひかりでできている。ふたりはべつべつのにじをみている',
    svg: `
      ${ground(176)}
      <clipPath id="rbwfr"><rect x="0" y="0" width="320" height="176"/></clipPath>
      <g clip-path="url(#rbwfr)">${bow(150, 176, 100, 3.4, false, 0.85)}${bow(196, 176, 100, 3.4, false, 0.45)}</g>
      ${kid(150, 176, 0.9)}${kid(196, 176, 0.9, '#e09d62')}
      <path class="ln thin s-blue" d="M150 140L90 60"/><path class="ln thin s-red" d="M196 140L136 60"/>
      ${T(60, 194, 'じぶんの にじ', 'tx-s')}${T(268, 194, 'ともだちの にじ', 'tx-s')}`,
  };
  F['rbw-two-eyes'] = {
    alt: 'みぎめとひだりめは、すこしはなれているので、ちがうあめつぶのひかりをみている。にじのいちがすこしずれる',
    svg: `
      ${card(16, 30, 136, 120)}${card(168, 30, 136, 120)}
      <clipPath id="rbwe1"><rect x="16" y="30" width="136" height="100"/></clipPath><clipPath id="rbwe2"><rect x="168" y="30" width="136" height="100"/></clipPath>
      <g clip-path="url(#rbwe1)">${bow(74, 130, 54, 3)}</g>
      <g clip-path="url(#rbwe2)">${bow(246, 130, 54, 3)}</g>
      <path class="ln thin" d="M16 130H152M168 130H304"/>
      <path class="ln thin dash" d="M84 36V130M236 36V130"/>
      ${eye(60, 172, true)}${eye(104, 172, false)}${eye(216, 172, false)}${eye(260, 172, true)}
      ${T(84, 196, 'ひだりめ だけ', 'tx-s')}${T(236, 196, 'みぎめ だけ', 'tx-s')}`,
  };
  F['rbw-no-end'] = {
    alt: 'にじのはしにいっても、そこにはなにもない。あるくと、あたらしいあめつぶのあたらしいにじがみえる',
    svg: `
      ${ground(172)}
      <clipPath id="rbwne"><rect x="0" y="0" width="320" height="172"/></clipPath>
      <g clip-path="url(#rbwne)">${bow(190, 172, 100, 3.6)}</g>
      ${kid(36, 172, 0.95)}
      ${A('M54 160H110')}
      <circle class="ln thin dash" cx="268" cy="160" r="14"/>${T(268, 164, '？', 'tx')}
      ${T(268, 194, 'はしには なにも ない', 'tx-s')}
      ${T(90, 194, 'あるくと にじも うごく', 'tx-s')}`,
  };
  F['rbw-continuous'] = {
    alt: 'にじのいろは7つのはこにわかれているのではなく、すこしずつかわりながらつながっている。7つよりずっとおおい',
    svg: `
      <defs><linearGradient id="rbwgrad" x1="0" x2="1"><stop offset="0" stop-color="#c9634e"/><stop offset=".2" stop-color="#e09d62"/><stop offset=".4" stop-color="#e5b844"/><stop offset=".6" stop-color="#2e8a63"/><stop offset=".8" stop-color="#6a98bd"/><stop offset="1" stop-color="#8f83bf"/></linearGradient></defs>
      ${COLS.concat(['#7a6fae']).map((c, i) => `<rect x="${30 + i * 37}" y="34" width="35" height="36" ${fill(c)}/>`).join('')}
      ${ng(300, 52)}${T(160, 26, '7つの はこ', 'tx-s')}
      <rect x="30" y="112" width="259" height="36" fill="url(#rbwgrad)"/>
      ${ok(300, 130)}${T(160, 104, 'すこしずつ かわる', 'tx-s')}
      ${T(160, 180, 'いろは 7つより ずっと おおい', 'tx')}`,
  };
  F['rbw-wavelength'] = {
    alt: 'あかはひかりのなみのやまからやままでがながく、やく780ナノメートル。むらさきはみじかく、やく380ナノメートル。そのそとのひかりはめにみえない',
    svg: `
      <path d="M30 60${[...Array(6)].map((_, i) => `q12 -26 24 0q12 26 24 0`).join('').replace(/^/, '')}" style="fill:none;stroke:#c9634e;stroke-width:3"/>
      ${T(30, 40, 'あか やく 780ナノメートル', 'tx-s', 'start')}
      <path d="M30 140${[...Array(12)].map(() => `q6 -14 12 0q6 14 12 0`).join('')}" style="fill:none;stroke:#8f83bf;stroke-width:3"/>
      ${T(30, 118, 'むらさき やく 380ナノメートル', 'tx-s', 'start')}
      <path class="ln thin" d="M42 76H90"/><path class="ln thin" d="M42 72v8M90 72v8"/>
      ${T(160, 186, 'なみが ながいほど あかい', 'tx')}`,
  };
  F['rbw-look-eyes'] = {
    alt: 'たいようをせなかにして、ホースのみずしぶきのにじを、みぎめだけ、ひだりめだけでみくらべる。たいようはみない',
    box: '0 0 320 220',
    svg: `
      ${sun(24, 30)}${T(24, 62, 'みない', 'tx-s')}
      ${ground(170)}
      ${kid(80, 170, 1.1)}
      <path class="ln" style="stroke:#2e8a63;stroke-width:4" d="M94 140q14 2 24-6"/>
      ${[...Array(24)].map((_, i) => `<circle cx="${130 + (i * 37) % 120}" cy="${80 + (i * 23) % 70}" r="1.8" ${fill('#9cc3dc')}/>`).join('')}
      <clipPath id="rbwle"><rect x="120" y="60" width="140" height="110"/></clipPath><g clip-path="url(#rbwle)">${bow(200, 170, 58, 3.2)}</g>
      ${eye(250, 30, true)}${eye(290, 30, false)}
      ${T(270, 58, 'かためずつ', 'tx-s')}
      ${T(160, 206, 'にじは ずれるかな？', 'tx')}`,
  };

  // ================= れきし =================
  // 過剰虹：ふつうの虹の内がわに、ピンクとみどりのすじ
  const supers = (cx, cy, r, w = 3, n = 2) => [...Array(n)].map((_, k) => {
    const rr = r - 6 * w - 4 - k * 2 * w;
    return [['#d98aa0', rr], ['#2e8a63', rr - w]].map(([c, q]) => `<path d="M${cx - q} ${cy}A${q} ${q} 0 0 1 ${cx + q} ${cy}" style="fill:none;stroke:${c};stroke-width:${w};opacity:${0.75 - k * 0.2}"/>`).join('');
  }).join('');
  const superPic = (label) => `
      ${ground(176)}
      ${bow(160, 176, 120, 4)}
      ${supers(160, 176, 120, 3.5, 3)}
      ${label ? `${A('M240 60L206 84')}${T(250, 52, 'ピンクと みどりの すじ', 'tx-s')}` : ''}`;
  F['rainbow-history'] = {
    alt: 'にじのいちばんうちがわのむらさきのすぐしたに、うすいピンクとみどりのすじがくりかえしならぶことがある。これをかじょうこうという',
    svg: superPic(true),
  };
  F['rbw-history-super'] = {
    alt: 'にじのうちがわに、ピンクとみどりのほそいすじがしましまにならぶ',
    svg: `${superPic(false)}${T(160, 196, 'むらさきの したの しましま', 'tx-s')}`,
  };
  F['rbw-history-timeline'] = window.AHA_TIMELINE([
    { y: 'まえ 4せいき', t: 'アリストテレス', t2: 'にじは はねかえり', c: 'pale' },
    { y: '1300ねんごろ', t: 'テオドリクスと ファーリスィー', t2: 'みずを いれた ガラスの たま', c: 'glass' },
    { y: '1637', t: 'デカルト', t2: '42どを けいさん', c: 'yellow' },
    { y: '1704', t: 'ニュートン', t2: 'いろごとに まがりかたが ちがう', c: 'yellow' },
    { y: '1722', t: 'ラングウィズ', t2: 'よぶんな すじを ほうこく', c: 'pink' },
    { y: '1803', t: 'ヤング', t2: 'ひかりの なみが かさなる', c: 'green' },
    { y: '1838', t: 'エアリー', t2: 'なみの すうしき', c: 'blue' },
    { y: '1908', t: 'ミー', t2: 'まるい つぶを せいかくに', c: 'purple' },
  ], 'にじをせつめいしてきたひとたち。アリストテレス、テオドリクスとファーリスィー、デカルト、ニュートン、ラングウィズ、ヤング、エアリー、ミー');
  F['rbw-aristotle-sight'] = {
    alt: 'アリストテレスは、めからでたみるちからがくもではねかえって、たいようにむかうのがにじだとかんがえた',
    svg: `
      ${sun(290, 40)}
      <path class="ln thin" d="M180 70q-20 -24 6 -30q10 -20 36 -10q24 -6 26 18q16 10 -4 22Z" style="fill:#e2e4e6"/>
      ${kid(60, 170, 1)}
      ${ground(170, 20, 310)}
      <path class="ln thin dash s-blue" d="M64 138L200 62L280 46"/>
      ${A('M64 138L190 68')}
      ${T(110, 70, 'みる ちから？', 'tx-s')}
      ${T(170, 196, 'くもで はねかえる と かんがえた', 'tx-s')}`,
  };
  F['rbw-farisi-room'] = {
    alt: 'ファーリスィーは、あながひとつだけのくらいへやをつくり、みずをいれたまるいガラスのびんにひかりをとおしてしらべた',
    svg: `
      <rect class="coal" x="30" y="30" width="260" height="140" rx="6"/>
      <rect x="26" y="88" width="10" height="24" ${fill('#fffdf8')}/>
      ${ray('M10 100H150', '#fffdf8', 5)}
      <circle class="glass" cx="180" cy="100" r="34"/><circle class="ln" style="stroke:#e3e6e6" cx="180" cy="100" r="34"/>
      <path style="fill:none;stroke:#e3e6e6;stroke-width:1.6" d="M170 66v-10h20v10"/>
      ${COLS.map((c, i) => ray(`M160 120L${70 + i * 10} 160`, c, 2)).join('')}
      <text class="tx-w" x="160" y="52" text-anchor="middle" style="font-size:12px">くらい へや</text>
      ${T(40, 188, 'あな ひとつ', 'tx-s', 'start')}${T(240, 188, 'みずの びん', 'tx-s')}`,
  };
  F['rbw-newton-angles'] = {
    alt: 'ニュートンは、ふつうのにじのはんけいはいちばんおおきいところで42ど2ふん、ふくこうはいちばんちいさいところで50ど57ふんとけいさんした',
    svg: `
      ${ground(176)}
      ${bow(160, 176, 92, 3.6)}
      ${bow(160, 176, 126, 3.6, true, 0.5)}
      <circle class="coal" cx="160" cy="176" r="3"/>
      <path class="ln thin dash" d="M160 176L${f1(160 + 92 * Math.cos(1.2))} ${f1(176 - 92 * Math.sin(1.2))}M160 176L${f1(160 - 126 * Math.cos(1.0))} ${f1(176 - 126 * Math.sin(1.0))}"/>
      ${T(232, 92, '42ど 2ふん', 'tx-s', 'start')}${T(20, 70, '50ど 57ふん', 'tx-s', 'start')}
      ${T(160, 196, 'ニュートン 1704ねん', 'tx-s')}`,
  };
  F['rbw-langwith'] = {
    alt: '1722ねん8がつ21にちのゆうがた、ラングウィズは、にじのむらさきのしたに、あかむらさきとみどりのアーチが2ほんずつかわるがわるならぶのをみた',
    svg: `
      ${superPic(false)}
      ${[0, 1].map(i => `<rect x="196" y="${16 + i * 18}" width="14" height="12" ${fill(i % 2 ? '#2e8a63' : '#c77a9a')}/>`).join('')}
      ${T(216, 26, 'あかむらさき 2ほん', 'tx-s', 'start')}${T(216, 44, 'みどり 2ほん', 'tx-s', 'start')}
      ${T(14, 26, '1722ねん 8がつ21にち', 'tx-s', 'start')}${T(14, 42, 'ゆうがた 5じはん', 'tx-s', 'start')}
      ${T(160, 196, 'ラングウィズの てがみ', 'tx-s')}`,
  };
  F['rbw-ray-idea'] = {
    alt: 'ひかりをまっすぐすすむせんとかんがえると、にじのうちがわはただあかるくなるだけで、いろのすじがくりかえすわけがない',
    svg: `
      ${card(16, 26, 136, 130)}${card(168, 26, 136, 130)}
      <path d="M30 140A54 54 0 0 1 138 140Z" style="fill:#fbf3da"/>${bow(84, 140, 54, 3)}
      <path d="M182 140A54 54 0 0 1 290 140Z" style="fill:#fbf3da"/>${bow(236, 140, 54, 3)}${supers(236, 140, 54, 2.4, 2)}
      <path class="ln thin" d="M16 140H152M168 140H304"/>
      ${T(84, 176, 'せんの かんがえ', 'tx-s')}${T(236, 176, 'ほんとうの にじ', 'tx-s')}
      ${T(160, 196, 'すじが せつめい できない', 'tx-s')}`,
  };
  // 雨粒の中の2つの道
  F['rbw-two-paths'] = {
    alt: 'あめつぶのうしろではねかえってでてくるひかりのうち、ちがうみちをとおってきた2つのぶぶんが、おなじむきにでてかさなる',
    svg: `
      ${drop(170, 96, 66)}
      ${(() => {
        const a1 = P(170, 96, 66, 120), b1 = P(170, 96, 66, -26), x1 = P(170, 96, 66, 222);
        const a2 = P(170, 96, 66, 76), b2 = P(170, 96, 66, -8), x2 = P(170, 96, 66, 236);
        const E = [40, 178];
        return `${ray(`M10 ${f1(a1[1])}H${f1(a1[0])}L${f1(b1[0])} ${f1(b1[1])}L${f1(x1[0])} ${f1(x1[1])}L${E[0]} ${E[1]}`, '#c9634e', 2.6)}
          ${ray(`M10 ${f1(a2[1])}H${f1(a2[0])}L${f1(b2[0])} ${f1(b2[1])}L${f1(x2[0])} ${f1(x2[1])}L${E[0]} ${E[1]}`, '#6a98bd', 2.6)}
          <ellipse class="white" cx="${E[0] - 12}" cy="${E[1] + 6}" rx="12" ry="8"/><ellipse class="ln thin" cx="${E[0] - 12}" cy="${E[1] + 6}" rx="12" ry="8"/><circle class="coal" cx="${E[0] - 9}" cy="${E[1] + 4}" r="4"/>`;
      })()}
      ${T(14, 26, 'みち 1', 'tx-s', 'start')}${T(14, 54, 'みち 2', 'tx-s', 'start')}
      ${T(300, 186, 'めの ところで かさなる', 'tx-s', 'end')}`,
  };
  const wave = (x, y, n, a, phase = 0, c = '#6a98bd') => `<path d="M${x} ${y}${[...Array(n)].map((_, i) => `q10 ${(i + phase) % 2 ? a : -a} 20 0`).join('')}" style="fill:none;stroke:${c};stroke-width:2.6"/>`;
  F['rbw-interference'] = {
    alt: 'なみとなみがかさなると、やまとやまがそろうところではつよめあい、やまとたにがそろうところではうちけしあう',
    svg: `
      ${card(12, 16, 144, 150)}${card(164, 16, 144, 150)}
      ${wave(24, 44, 6, 14)}${wave(24, 80, 6, 14)}
      ${T(84, 112, '↓', 'tx')}
      ${wave(24, 134, 6, 26, 0, '#c9634e')}
      ${wave(176, 44, 6, 14)}${wave(176, 80, 6, 14, 1)}
      ${T(236, 112, '↓', 'tx')}
      <path d="M176 134H296" style="fill:none;stroke:#c9634e;stroke-width:2.6"/>
      ${T(84, 186, 'つよめあう → あかるい', 'tx-s')}${T(236, 186, 'うちけしあう → くらい', 'tx-s')}`,
  };
  F['rbw-same-size'] = {
    alt: 'すじがはっきりみえるのは、あめつぶのおおきさがそろっているとき。ヤングのけいさんでは、ちょっけいやく0.33ミリ',
    svg: `
      ${card(16, 20, 136, 120)}${card(168, 20, 136, 120)}
      ${[...Array(9)].map((_, i) => drop(40 + (i % 3) * 44, 46 + Math.floor(i / 3) * 34, 9)).join('')}
      ${[[194, 50, 5], [230, 44, 13], [276, 54, 8], [200, 94, 11], [246, 90, 4], [282, 104, 10], [214, 124, 6], [262, 124, 9]].map(([x, y, r]) => drop(x, y, r)).join('')}
      ${ok(84, 160)}${ng(236, 160)}
      ${T(84, 188, 'そろって いる', 'tx-s')}${T(236, 188, 'ばらばら', 'tx-s')}
      ${T(20, 14, 'やく 0.33ミリ', 'tx-s', 'start')}`,
  };
  F['rbw-wave-wins'] = {
    alt: 'かじょうこうは、ひかりのなみのかんがえを、19せいきのしゅやくのざにおくりだした',
    svg: `
      ${card(16, 40, 120, 100)}${card(184, 40, 120, 100)}
      ${[...Array(5)].map((_, i) => `<circle cx="${40 + i * 18}" cy="90" r="5" class="yellow"/><circle class="ln thin" cx="${40 + i * 18}" cy="90" r="5"/>`).join('')}
      ${wave(200, 90, 4, 16)}
      ${T(76, 160, 'ひかりは つぶ？', 'tx-s')}${T(244, 160, 'ひかりは なみ！', 'tx-s')}
      ${A('M142 90H178')}
      ${T(160, 26, 'すじが きめてに', 'tx')}`,
  };
  F['rbw-airy'] = {
    alt: '1838ねん、エアリーは、ひかりがつよくあつまるばしょのちかくのあかるさを、なみのかんがえでけいさんした',
    svg: `
      <path class="ln thin" d="M30 160H300M30 160V30"/>
      <path d="M30 154C80 154 110 150 130 120C146 92 150 40 162 40C178 40 182 110 196 120C210 128 214 80 226 82C240 84 242 130 254 130C266 130 270 100 282 104C292 106 296 140 300 140" style="fill:none;stroke:#6a98bd;stroke-width:2.6"/>
      ${T(162, 30, 'にじ', 'tx-s')}${T(240, 70, 'すじ', 'tx-s')}
      ${T(36, 26, 'あかるさ', 'tx-s', 'start')}${T(34, 178, 'そとがわ', 'tx-s', 'start')}${T(300, 178, 'うちがわ', 'tx-s', 'end')}
      ${T(160, 196, 'エアリー 1838ねん', 'tx-s')}`,
  };
  F['rbw-mie'] = {
    alt: '1908ねん、ミーは、まるいつぶがひかりをちらすようすを、せいかくにけいさんした',
    svg: `
      ${drop(160, 100, 40)}
      ${whiteRay(10, 100, 120)}
      ${[0, 30, 60, 120, 150, 210, 240, 300, 330].map(a => { const [x1, y1] = P(160, 100, 46, a), [x2, y2] = P(160, 100, 46 + (a === 0 ? 70 : 40), a); return `<path class="arw" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`; }).join('')}
      ${T(160, 192, 'ミー 1908ねん', 'tx-s')}`,
  };
  F['rbw-look-super'] = {
    alt: 'つぎににじがでたら、いちばんうちがわのむらさきのすぐしたに、ピンクとみどりのすじがなんぼんあるかかぞえる。たいようはみない',
    box: '0 0 320 220',
    svg: `
      ${sun(26, 30, 11)}${T(26, 60, 'みない', 'tx-s')}
      ${ground(176)}
      ${bow(180, 176, 120, 4)}
      ${supers(180, 176, 120, 3.5, 2)}
      <circle class="ln" style="stroke:#c9634e" cx="180" cy="86" r="22"/>
      ${A('M240 40L200 72')}${T(246, 34, 'ここを みる', 'tx-s', 'start')}
      ${T(180, 212, 'すじは なんぼん？', 'tx')}`,
  };
})();
