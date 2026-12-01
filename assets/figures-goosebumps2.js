// とりはだ（きほん・れきし）: ぶつぶつは けあなの ばしょだけ、てのひらには たたない、りつもうきんの つくり、
// ねつの とき、じぶんで たてられる ひと。ケリカー、ダーウィン、ラングレー、キャノン、ベネデク、2020ねん。
// 1まいに ひとつの こと。ヘルパーは figures-goosebumps.js の window.AHA_GB、ねんぴょうは window.AHA_TIMELINE。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const A = d => `<path class="arw" d="${d}"/>`;
  const G = window.AHA_GB;
  const C = G.C;
  const card = (x, y, w, h, fill = '#fbf6ea') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}"/><rect class="ln thin" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const ok = (x, y, r = 11) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2} ${y}l${r / 3} ${r / 3} ${r / 2}-${r / 2}"/>`;
  const ng = (x, y, r = 11) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const hairDots = (pts) => pts.map(([a, b]) => `<path d="M${a} ${b}l2 -5" style="stroke:${C.hair};stroke-width:1.2;stroke-linecap:round"/>`).join('');
  // an open hand, palm toward us
  const hand = (x, y, s = 1, fill = C.skin) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22 40V0Q-22 -6 -16 -6Q-12 -6 -12 0V-30Q-12 -36 -6 -36Q0 -36 0 -30V-36Q0 -42 6 -42Q12 -42 12 -36V-30Q12 -36 18 -36Q24 -36 24 -30V-2Q28 -14 34 -12Q40 -10 36 0L26 30Q22 40 10 40Z" style="fill:${fill}"/>
    <path class="ln thin" vector-effect="non-scaling-stroke" d="M-22 40V0Q-22 -6 -16 -6Q-12 -6 -12 0V-30Q-12 -36 -6 -36Q0 -36 0 -30V-36Q0 -42 6 -42Q12 -42 12 -36V-30Q12 -36 18 -36Q24 -36 24 -30V-2Q28 -14 34 -12Q40 -10 36 0L26 30Q22 40 10 40Z"/></g>`;
  // a microscope
  const scope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="40" width="60" height="10" rx="3" class="gray"/><rect class="ln thin" x="-30" y="40" width="60" height="10" rx="3"/>
    <path class="ln" d="M10 40V0Q10 -14 -2 -20"/><rect x="-14" y="-50" width="12" height="44" rx="3" transform="rotate(-20 -8 -28)" class="blue"/><rect class="ln thin" x="-14" y="-50" width="12" height="44" rx="3" transform="rotate(-20 -8 -28)"/>
    <rect x="-22" y="18" width="34" height="5" class="pale"/><rect class="ln thin" x="-22" y="18" width="34" height="5"/></g>`;
  // a simple monkey face/body
  const monkey = (x, y, s = 1, up = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${up ? '<path d="M-24 -6l-8 -6M-22 -20l-8 -8M-12 -32l-4 -9M0 -36v-10M12 -32l4 -9M22 -20l8 -8M24 -6l8 -6" style="stroke:#8a6446;stroke-width:3;stroke-linecap:round"/>' : ''}
    <ellipse cx="0" cy="-8" rx="${up ? 26 : 22}" ry="${up ? 30 : 26}" style="fill:#8a6446"/><ellipse class="ln thin" vector-effect="non-scaling-stroke" cx="0" cy="-8" rx="${up ? 26 : 22}" ry="${up ? 30 : 26}"/>
    <ellipse cx="0" cy="-12" rx="14" ry="12" style="fill:#e6bfa0"/>
    <circle cx="-5" cy="-15" r="2" class="coal"/><circle cx="5" cy="-15" r="2" class="coal"/><path class="ln thin" vector-effect="non-scaling-stroke" d="M-4 -6q4 ${up ? -3 : 3} 8 0"/>
    <circle cx="-22" cy="-14" r="6" style="fill:#e6bfa0"/><circle cx="22" cy="-14" r="6" style="fill:#e6bfa0"/></g>`;
  const snake = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 10Q-24 -10 -8 10T24 10T48 0" style="stroke:${C.green};stroke-width:9;fill:none;stroke-linecap:round"/><circle cx="50" cy="-2" r="7" class="green"/><circle cx="52" cy="-4" r="1.4" class="coal"/></g>`;
  const book = (x, y, w = 70, h = 52, c = 'brown') => `<path class="${c}" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="ln thin" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="ln thin" d="M${x + w / 2} ${y}v${h}"/>`;

  // ================= きほん：いちばん うえ =================
  F['goosebumps-basics'] = {
    alt: 'うでと てのひら。うでには けが あって、とりはだの ぶつぶつが ある。てのひらには けが なく、ぶつぶつも ない',
    box: '0 0 320 190',
    svg: `
      ${G.arm(14, 70, 170, 44)}
      ${G.bumps([[40, 84], [58, 96], [76, 82], [94, 98], [112, 84], [130, 96], [148, 82], [166, 98], [50, 104], [122, 104]])}
      ${hand(250, 90, 1.25)}
      ${T(100, 150, 'うで：ぶつぶつ', 'tx')}${ok(100, 40)}
      ${T(254, 150, 'てのひら：ない', 'tx')}${ng(254, 36)}
      ${T(160, 180, 'ぶつぶつは けの ある ところだけ', 'tx-s')}`,
  };

  // ================= からだの どこに できる？ =================
  const body = (x, y) => `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="-90" r="18" style="fill:${C.skin}"/><circle class="ln thin" cx="0" cy="-90" r="18"/>
    <path d="M-6 -78q6 3 12 0" style="stroke:${C.muscle};stroke-width:4;stroke-linecap:round"/>
    <path d="M-22 -68h44l6 70h-56Z" style="fill:${C.skin}"/><path class="ln thin" d="M-22 -68h44l6 70h-56Z"/>
    <path d="M-22 -66l-22 60M22 -66l22 60" style="stroke:${C.skin};stroke-width:12;stroke-linecap:round"/><path class="ln thin" d="M-22 -66l-22 60M22 -66l22 60" style="opacity:.0"/>
    <path d="M-14 2l-4 70M14 2l4 70" style="stroke:${C.skin};stroke-width:16;stroke-linecap:round"/>
    <ellipse cx="-46" cy="0" rx="8" ry="10" class="gray"/><ellipse cx="46" cy="0" rx="8" ry="10" class="gray"/>
    <ellipse cx="-20" cy="80" rx="12" ry="6" class="gray"/><ellipse cx="20" cy="80" rx="12" ry="6" class="gray"/>
    ${hairDots([[-34, -40], [-38, -24], [34, -40], [38, -24], [-10, -40], [8, -30], [-8, -10], [10, -50], [-16, 20], [-18, 44], [16, 20], [18, 44]])}
  </g>`;
  F['gbb-where'] = {
    alt: 'からだの え。けの ある ところ（うで・むね・あし など）には とりはだが できる。はいいろの てのひら・あしの うらと、あかい くちびるには けが なく、とりはだも できない',
    box: '0 0 320 230',
    svg: `
      ${body(110, 120)}
      <ellipse cx="216" cy="70" rx="8" ry="10" class="gray"/>${T(232, 75, 'てのひら・あしの うら', 'tx-s', 'start')}
      <path d="M210 104q6 3 12 0" style="stroke:${C.muscle};stroke-width:4;stroke-linecap:round"/>${T(232, 108, 'くちびる', 'tx-s', 'start')}
      ${hairDots([[214, 144], [222, 136]])}${T(232, 145, 'け が ある ところ', 'tx-s', 'start')}
      ${T(160, 222, 'けの ない ところには できない', 'tx')}`,
  };

  F['gbb-count'] = {
    alt: 'けあなの かず。からだぜんぶで やく500まん。あたまの かみの けは やく10まん本。からだの けの ほとんどは ほそくて みじかい うぶげ',
    box: '0 0 320 196',
    svg: `
      ${card(10, 14, 300, 70)}
      ${Array.from({ length: 40 }, (_, i) => `<path d="M${22 + (i % 20) * 14} ${i < 20 ? 42 : 66}l2 -10" style="stroke:${C.hair};stroke-width:1.2;stroke-linecap:round"/>`).join('')}
      ${T(160, 104, 'からだ ぜんぶで やく 500まん', 'tx-b')}
      ${card(10, 118, 140, 68)}${card(170, 118, 140, 68)}
      <path d="M40 166q20 -40 60 -36" style="stroke:${C.hair};stroke-width:4;fill:none;stroke-linecap:round"/>
      ${T(80, 180, 'かみの け：やく10まん', 'tx-s')}
      <path d="M220 160l3 -14M240 160l3 -14M260 160l3 -14" style="stroke:${C.hair};stroke-width:1.2;stroke-linecap:round"/>
      ${T(240, 180, 'ほとんどは うぶげ', 'tx-s')}`,
  };

  F['gbb-fetus'] = {
    alt: 'けあなは おなかの なかの あかちゃんの ときに できる。うまれる まえに いっしょうぶんが ほぼ そろい、おとなに なってから あたらしく できる ことは ふつう ないと かんがえられて いる',
    box: '0 0 320 180',
    svg: `
      <ellipse cx="70" cy="80" rx="52" ry="58" class="pink"/><ellipse class="ln thin" cx="70" cy="80" rx="52" ry="58"/>
      <circle cx="62" cy="64" r="16" style="fill:${C.skin}"/><circle class="ln thin" cx="62" cy="64" r="16"/>
      <path d="M50 78q-6 30 24 36q18 2 14 -24q-4 -16 -22 -14" style="fill:${C.skin}"/><path class="ln thin" d="M50 78q-6 30 24 36q18 2 14 -24q-4 -16 -22 -14"/>
      ${T(70, 158, 'うまれる まえに', 'tx-s')}${T(70, 172, 'ほぼ そろう', 'tx-s')}
      ${A('M134 80H170')}
      ${G.person(240, 130, 1.5)}
      ${T(240, 158, 'おとなに なっても', 'tx-s')}${T(240, 172, 'ふつうは ふえない', 'tx-s')}`,
  };

  // ================= りつもうきんの つくり =================
  F['gbb-anatomy'] = {
    alt: 'ひふを よこから きった え。け と けを つつむ もうほう。りつもうきんは、もうほうの とちゅうの すこし ふくらんだ ところ（もうりゅうき）と、ひふの あさい ところを ななめに つなぐ。もうりゅうきには あたらしい けの もとに なる さいぼうが いる',
    box: '0 0 320 220',
    svg: `
      <rect x="10" y="40" width="300" height="160" style="fill:${C.derm}"/><rect x="10" y="40" width="300" height="16" style="fill:${C.skin}"/><path class="ln thin" d="M10 40H310"/>
      <path d="M150 40L104 180" style="stroke:${C.skinD};stroke-width:22;stroke-linecap:round"/>
      <path d="M156 40L104 180M150 -4" style="stroke:${C.hair};stroke-width:3;stroke-linecap:round"/>
      <path d="M156 40Q190 20 220 14" style="stroke:${C.hair};stroke-width:3;fill:none;stroke-linecap:round"/>
      <circle cx="104" cy="180" r="10" style="fill:${C.skinD}"/><circle class="ln thin" cx="104" cy="180" r="10"/>
      <ellipse cx="126" cy="112" rx="11" ry="8" style="fill:${C.stem}"/><ellipse class="ln thin" cx="126" cy="112" rx="11" ry="8"/>
      <path d="M134 118Q190 100 236 58" style="stroke:${C.muscle};stroke-width:8;fill:none;stroke-linecap:round"/>
      <ellipse cx="160" cy="84" rx="14" ry="10" class="yellow"/><ellipse class="ln thin" cx="160" cy="84" rx="14" ry="10"/>
      ${T(244, 96, 'りつもうきん', 'tx', 'start')}
      ${T(82, 116, 'もうりゅうき', 'tx-s', 'end')}
      ${T(94, 82, 'ひしせん', 'tx-s', 'end')}<path class="ln thin" d="M98 80L146 84"/>
      ${T(84, 196, 'もうほう', 'tx-s', 'end')}
      ${T(230, 30, 'け', 'tx-s', 'start')}`,
  };

  F['gbb-smooth'] = {
    alt: 'きんにくの くらべ。うでや あしを うごかす きんにくには こまかい しまもようが あり、じぶんで うごかせる。りつもうきんは しまもようの ない きんにく（へいかつきん）で、こうかんしんけいに うごかされ、じぶんでは うごかせない',
    box: '0 0 320 190',
    svg: `
      ${card(8, 10, 148, 140)}${card(164, 10, 148, 140)}
      <rect x="28" y="40" width="108" height="40" rx="18" class="red"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${38 + i * 8} 44v32" style="stroke:#fff;stroke-width:2;opacity:.7"/>`).join('')}
      <rect class="ln thin" x="28" y="40" width="108" height="40" rx="18"/>
      ${T(82, 104, 'しまもよう あり', 'tx')}${ok(82, 128, 10)}${T(82, 170, 'うでを まげる きんにく', 'tx-s')}
      ${[0, 1, 2, 3].map(i => `<path d="M${186 + i * 4} ${44 + i * 9}q50 -6 100 0q-50 6 -100 0Z" class="red"/><path class="ln thin" d="M${186 + i * 4} ${44 + i * 9}q50 -6 100 0q-50 6 -100 0Z"/>`).join('')}
      ${T(238, 104, 'しまもよう なし', 'tx')}${ng(238, 128, 10)}${T(238, 170, 'りつもうきん：かってに', 'tx-s')}`,
  };

  F['gbb-sebum'] = {
    alt: 'りつもうきんが ちぢむと、もうほうの よこの ひしせんが おされて、ひふの あぶら（ひし）が けあなへ でるのを たすける',
    box: '0 0 320 190',
    svg: `
      <rect x="10" y="40" width="300" height="140" style="fill:${C.derm}"/><rect x="10" y="40" width="300" height="14" style="fill:${C.skin}"/><path class="ln thin" d="M10 40H310"/>
      <path d="M150 40L120 170" style="stroke:${C.skinD};stroke-width:20;stroke-linecap:round"/><path d="M150 40L120 170" style="stroke:${C.hair};stroke-width:3"/>
      <path d="M150 40L156 0" style="stroke:${C.hair};stroke-width:3;stroke-linecap:round"/>
      <ellipse cx="166" cy="88" rx="16" ry="12" class="yellow"/><ellipse class="ln thin" cx="166" cy="88" rx="16" ry="12"/>
      <path d="M134 128Q196 110 240 56" style="stroke:${C.muscle};stroke-width:9;fill:none;stroke-linecap:round"/>
      ${A('M196 106L180 96')}
      <circle cx="152" cy="50" r="4" class="yellow"/><circle cx="148" cy="36" r="3" class="yellow"/>
      ${A('M160 76L152 56')}
      ${T(26, 112, 'ひしせんが おされる', 'tx-s', 'start')}
      ${T(36, 30, 'あぶらが けあなへ', 'tx-s', 'start')}
      ${T(250, 130, 'りつもうきん', 'tx-s')}`,
  };

  F['gbb-palm'] = {
    alt: 'てのひらと あしの うらには けが ない。けが ないので、りつもうきんも なく、どんなに さむくても とりはだは たたない',
    box: '0 0 320 180',
    svg: `
      ${hand(80, 80, 1.4)}
      <g transform="translate(228 84)"><path d="M-22 -50Q-26 -60 -16 -62Q20 -64 22 -50L26 30Q26 50 4 50Q-20 50 -20 30Z" style="fill:${C.skin}"/><path class="ln thin" d="M-22 -50Q-26 -60 -16 -62Q20 -64 22 -50L26 30Q26 50 4 50Q-20 50 -20 30Z"/></g>
      ${G.flake(150, 40, 6)}${G.flake(170, 70, 5)}${G.flake(150, 100, 4)}
      ${T(84, 160, 'てのひら', 'tx')}${T(230, 160, 'あしの うら', 'tx')}
      ${T(160, 176, 'け が ない → とりはだ なし', 'tx-s')}`,
  };

  F['gbb-fever'] = {
    alt: 'ねつが あがる とき。からだは ぞくぞく さむけが して、ふるえと いっしょに とりはだが でる ことも ある',
    box: '0 0 320 180',
    svg: `
      ${G.person(90, 140, 1.7, '#8f83bf')}
      <path class="ln" d="M50 70l-8 4l8 4M130 70l8 4l-8 4" style="stroke:${C.blue}"/>
      <rect x="196" y="30" width="14" height="100" rx="7" class="white"/><rect class="ln thin" x="196" y="30" width="14" height="100" rx="7"/>
      <rect x="199" y="60" width="8" height="66" rx="4" class="red"/><circle cx="203" cy="132" r="12" class="red"/><circle class="ln thin" cx="203" cy="132" r="12"/>
      ${A('M226 110V50')}
      ${T(250, 80, 'ねつが', 'tx-s', 'start')}${T(250, 96, 'あがる', 'tx-s', 'start')}
      ${T(160, 172, 'ぞくぞく ＋ とりはだ', 'tx')}`,
  };

  F['gbb-voluntary'] = {
    alt: 'じぶんで とりはだを たてられる ひとを 32にん しらべた。7わりあまりの ひとは、あたまの うしろや くびから はじまると こたえた。たてるまでの じかんは、すぐの ひとから 15びょう いじょうの ひとまで',
    box: '0 0 320 200',
    svg: `
      <g transform="translate(80 150)">
        <circle cx="0" cy="-80" r="26" style="fill:${C.skin}"/><circle class="ln thin" cx="0" cy="-80" r="26"/>
        <path d="M-26 -84Q-24 -110 0 -110Q24 -110 26 -84Q14 -96 0 -96Q-14 -96 -26 -84Z" style="fill:#5b4636"/>
        <path d="M-30 -50h60l8 50h-76Z" class="blue"/><path class="ln thin" d="M-30 -50h60l8 50h-76Z"/>
        <path d="M18 -64q10 4 14 14" style="stroke:${C.nerve};stroke-width:4;fill:none;stroke-linecap:round"/>
      </g>
      ${T(124, 74, 'くびの うしろから', 'tx-s', 'start')}
      ${card(180, 96, 130, 50)}${T(245, 118, '32にん', 'tx')}${T(245, 136, 'しらべた', 'tx-s')}
      ${T(160, 178, 'すぐ 〜 15びょう いじょう', 'tx')}
      ${T(160, 194, 'じぶんで たてられる ひと', 'tx-s')}`,
  };

  F['gbb-table'] = {
    alt: 'ばしょごとの くらべ。うで・ふともも・すねは うぶげが おおく、とりはだが たちやすい。あたまの かみが たつ ことは きわめて まれ。てのひら・あしの うら・くちびるは けが なく、たたない',
    box: '0 0 320 186',
    svg: `
      ${[['うで・ふともも', 'たちやすい', 'green'], ['あたま', 'きわめて まれ', 'yellow'], ['てのひら・くちびる', 'たたない', 'red']].map(([a, b, c], i) => `
        ${card(10, 10 + i * 58, 300, 50)}
        <circle class="${c}" cx="34" cy="${35 + i * 58}" r="10"/><circle class="ln thin" cx="34" cy="${35 + i * 58}" r="10"/>
        ${T(56, 40 + i * 58, a, 'tx', 'start')}${T(296, 40 + i * 58, b, 'tx', 'end')}`).join('')}`,
  };

  F['gbb-look-palm'] = {
    alt: 'みてみよう。とりはだが たったら、うでの そとがわ・うちがわ・てのこう・てのひらを じゅんに みる。ぶつぶつの ある ところに けが あるか。わざと からだを ひやさない',
    box: '0 0 320 196',
    svg: `
      ${G.arm(10, 60, 150, 40)}${G.bumps([[34, 74], [52, 86], [70, 72], [88, 86], [106, 74], [124, 86], [142, 74]])}
      <circle cx="80" cy="80" r="34" class="ln" style="stroke:${C.blue}"/>
      ${hand(240, 84, 1.2)}
      <circle cx="248" cy="96" r="34" class="ln" style="stroke:${C.blue}"/>
      ${T(1 + 80, 140, '1 うでの そとがわ', 'tx-s')}${T(248, 148, '2 てのひら', 'tx-s')}
      ${T(160, 174, 'ぶつぶつの ある ところに け？', 'tx')}
      ${T(160, 190, 'わざと ひやさない', 'tx-s')}`,
  };

  // ================= れきし：ねんぴょう =================
  F['goosebumps-history'] = window.AHA_TIMELINE([
    { y: 'むかし', t: '「みのけが よだつ」', t2: '（せいしょ・おきょう）', c: 'pale' },
    { y: '1840ねんだい', t: 'けの ねもとに', t2: 'ちいさな きんにく（ケリカー）', c: 'blue' },
    { y: '1872', t: 'さむさでも こわさでも', t2: 'ちぢむ はんしゃ（ダーウィン）' },
    { y: '1893', t: 'ネコの けから', t2: 'しんけいの ちず（ラングレー）', c: 'orange' },
    { y: '1915', t: 'こわいと からだじゅうで', t2: 'しんけいが はたらく（キャノン）', c: 'orange' },
    { y: '2010', t: 'カメラで とりはだを', t2: 'はかる（ベネデク）', c: 'green' },
    { y: '2020', t: 'けを はやす あいずも', t2: 'つたえる（スー）', c: 'green' },
  ], 'とりはだの しくみが わかって きた れきし：むかしの きろく、1840ねんだい ケリカー、1872ねん ダーウィン、1893ねん ラングレー、1915ねん キャノン、2010ねん ベネデク、2020ねん スー');

  F['gbh-job'] = {
    alt: 'きゅうやくせいしょの ヨブき。れいが かおの まえを とおりすぎた とき、「みのけが よだった」と かいて ある',
    box: '0 0 320 180',
    svg: `
      ${book(30, 50, 100, 70)}
      ${T(80, 140, 'ヨブき', 'tx')}
      <path d="M180 40q30 -20 60 0q20 20 0 40q-30 10 -60 0q-14 -20 0 -40Z" style="fill:#cde2e8;opacity:.8"/>
      ${G.person(270, 140, 1.4)}
      <path d="M262 64l-4 -10M270 62v-12M278 64l4 -10" style="stroke:${C.hair};stroke-width:2.4;stroke-linecap:round"/>
      ${T(200, 170, '「みのけが よだった」', 'tx')}`,
  };

  F['gbh-iyodatsu'] = {
    alt: '883ねんに よみがなを つけた おきょうに 「け いよだつ」と ある。こころが つよく うごいた しるしと して かかれた',
    box: '0 0 320 180',
    svg: `
      <rect x="40" y="20" width="110" height="130" class="pale"/><rect class="ln thin" x="40" y="20" width="110" height="130"/>
      ${[60, 80, 100, 120].map(x => `<path class="ln thin s-soft" d="M${x + 10} 34V136"/>`).join('')}
      ${T(95, 170, '883ねん', 'tx')}
      ${T(240, 80, 'け', 'tx-b')}${T(240, 110, 'いよだつ', 'tx-b')}
      ${A('M160 90H190')}
      ${T(240, 150, '→ のちの 「よだつ」', 'tx-s')}`,
  };

  F['gbh-people'] = {
    alt: 'すこしずつ わかって きた ひとたち。ケリカー：けの ねもとの きんにく。ダーウィン：はんしゃ。ラングレー：しんけいの ちず。キャノン：こわいと しんけいが はたらく。ベネデク：カメラで はかる。スー：けを はやす あいず',
    box: '0 0 320 240',
    svg: `
      ${[['1840ねんだい', 'ケリカー', 'きんにく', 'blue'], ['1872', 'ダーウィン', 'はんしゃ', 'yellow'], ['1893', 'ラングレー', 'しんけいの ちず', 'orange'], ['1915', 'キャノン', 'こわいと はたらく', 'orange'], ['2010', 'ベネデク', 'カメラで はかる', 'green'], ['2020', 'スー', 'けを はやす', 'green']].map(([y, n, w, c], i) => `
        ${card(8, 6 + i * 38, 304, 32)}
        <circle class="${c}" cx="24" cy="${22 + i * 38}" r="7"/><circle class="ln thin" cx="24" cy="${22 + i * 38}" r="7"/>
        ${T(38, 27 + i * 38, y, 'tx-s', 'start')}${T(126, 27 + i * 38, n, 'tx', 'start')}${T(304, 27 + i * 38, w, 'tx-s', 'end')}`).join('')}`,
  };

  F['gbh-kolliker'] = {
    alt: 'ケリカーは けんびきょうで からだの しまもようの ない きんにくを しらべ、けの ねもとにも ちいさな きんにくの たばが あるのを みつけた',
    box: '0 0 320 196',
    svg: `
      ${scope(80, 100, 1.4)}
      <circle cx="230" cy="80" r="62" class="white"/><circle class="ln" cx="230" cy="80" r="62"/>
      <path d="M210 30L190 130" style="stroke:${C.skinD};stroke-width:16;stroke-linecap:round"/><path d="M210 30L190 130" style="stroke:${C.hair};stroke-width:3"/>
      <path d="M200 98Q240 80 262 40" style="stroke:${C.muscle};stroke-width:9;fill:none;stroke-linecap:round"/>
      ${A('M134 80H164')}
      ${T(80, 188, 'けんびきょう', 'tx-s')}${T(230, 166, 'けの ねもとの きんにく', 'tx-s')}`,
  };

  F['gbh-kolliker-palm'] = {
    alt: 'ケリカーは、うで・むね・おなか・せなか・ふとももで けの ねもとの きんにくを たしかめ、けの ない てのひらや あしの うらには まったく ないと かいた',
    box: '0 0 320 180',
    svg: `
      ${card(8, 10, 160, 150)}${card(176, 10, 136, 150)}
      ${['うで', 'むね', 'おなか', 'せなか', 'ふともも'].map((w, i) => `${T(30, 38 + i * 24, w, 'tx-s', 'start')}${ok(140, 34 + i * 24, 8)}`).join('')}
      ${hand(244, 70, 0.9)}
      ${ng(244, 128, 11)}${T(244, 154, 'てのひら：ない', 'tx-s')}`,
  };

  F['gbh-darwin-snake'] = {
    alt: 'ダーウィンは へびの はくせいを サルの へやに もちこんだ。なんしゅるいかの サルの けが すぐに たった',
    box: '0 0 320 180',
    svg: `
      <rect x="10" y="10" width="300" height="140" rx="8" style="fill:#fbf6ea"/>
      ${[40, 80, 120, 160, 200, 240, 280].map(x => `<path class="ln thin s-soft" d="M${x} 10V150"/>`).join('')}
      <rect class="ln thin" x="10" y="10" width="300" height="140" rx="8"/>
      ${snake(90, 120, 0.9)}
      ${monkey(200, 90, 1, true)}${monkey(266, 96, 0.8, true)}
      ${T(90, 100, 'へびの はくせい', 'tx-s')}
      ${T(160, 172, 'サルの けが すぐに たった', 'tx')}`,
  };

  F['gbh-darwin-reflex'] = {
    alt: 'ダーウィンの かんがえ。こわい ときにも、ひふを ひやした ときにも、おなじ ちいさな きんにくが ちぢむ。だから けが たつのは いしと かんけい なく おきる はんしゃ',
    box: '0 0 320 190',
    svg: `
      ${card(8, 10, 140, 70)}${card(172, 10, 140, 70)}
      ${snake(62, 38, 0.6)}${T(78, 70, 'こわい', 'tx-s')}
      ${G.flake(226, 36, 8)}${G.flake(258, 44, 6)}${T(242, 70, 'ひやす', 'tx-s')}
      ${A('M78 84L140 112')}${A('M242 84L180 112')}
      <g transform="translate(124 108) scale(0.48)">${G.skin(0, 0, true, false)}</g>
      ${T(160, 184, 'おなじ きんにく → はんしゃ', 'tx')}`,
  };

  F['gbh-darwin-naked'] = {
    alt: 'ひとの ほとんど けの ない からだにも、けを たてる ちいさな きんにくが のこって いて、こわい ときに けの おおい なかまの どうぶつと おなじように ちぢむ',
    box: '0 0 320 190',
    svg: `
      ${monkey(80, 100, 1.4, true)}
      ${G.person(232, 150, 1.8)}
      ${[[214, 120], [222, 104], [248, 112], [242, 128]].map(([a, b]) => `<path d="M${a} ${b}l1 -6" style="stroke:${C.hair};stroke-width:1.2"/>`).join('')}
      ${T(80, 166, 'けの おおい なかま', 'tx-s')}${T(232, 170, 'ひと：けは まばら', 'tx-s')}
      ${T(160, 24, 'おなじ きんにくが のこって いる', 'tx')}`,
  };

  F['gbh-langley-cat'] = {
    alt: 'ラングレーは、ネコの けが たつ ばしょを たよりに、こうかんしんけいが からだの どこへ ひろがって いるかの ちずを つくった',
    box: '0 0 320 190',
    svg: `
      ${G.cat(110, 140, 1.4, true)}
      <path d="M200 30V150" style="stroke:${C.nerve};stroke-width:5;stroke-linecap:round"/>
      ${[50, 80, 110, 140].map((y, i) => `<path d="M200 ${y}h${30 + i * 6}" style="stroke:${C.nerve};stroke-width:3;stroke-linecap:round"/><circle cx="${230 + i * 6}" cy="${y}" r="5" class="orange"/>`).join('')}
      ${T(252, 24, 'しんけいの ちず', 'tx-s')}
      ${T(110, 176, 'ネコの けが たつ ばしょ', 'tx-s')}`,
  };

  F['gbh-cannon-cat'] = {
    alt: 'キャノンが かいた こわがる ネコ。ひとみが ひらき、いや ちょうの うごきが とまり、しんぞうが はやく うち、せなかと しっぽの けが たつ',
    box: '0 0 320 200',
    svg: `
      ${G.cat(100, 150, 1.5, true)}
      ${[['ひとみが ひらく', 'blue'], ['いが とまる', 'yellow'], ['しんぞうが はやく', 'red'], ['せなかと しっぽの け', 'brown']].map(([w, c], i) => `<circle class="${c}" cx="196" cy="${40 + i * 34}" r="7"/><circle class="ln thin" cx="196" cy="${40 + i * 34}" r="7"/>${T(210, 45 + i * 34, w, 'tx-s', 'start')}`).join('')}
      ${T(160, 190, 'からだの はしから はしまで', 'tx')}`,
  };

  F['gbh-goosecam'] = {
    alt: 'うでに つけた ひかりで みる そうちが、とりはだを じどうで つづけて はかる',
    box: '0 0 320 180',
    svg: `
      ${G.arm(10, 80, 300, 46)}
      ${G.bumps([[60, 96], [80, 108], [240, 96], [260, 108]])}
      <rect x="130" y="58" width="64" height="40" rx="8" class="gray"/><rect class="ln thin" x="130" y="58" width="64" height="40" rx="8"/>
      <circle cx="162" cy="78" r="10" class="blue"/><circle class="ln thin" cx="162" cy="78" r="10"/>
      <path class="ln thin" d="M194 70Q240 30 290 36"/>
      <path class="ln" d="M220 30h16l6 -10l8 20l6 -10h20" style="stroke:${C.green}"/>
      ${T(160, 156, 'ひかりで みて じどうで はかる', 'tx')}`,
  };

  F['gbh-moved'] = {
    alt: 'がくせい50にんに こころを うごかす ばめんを みきき して もらった。めに みえる とりはだが でたのは 4わり。とりはだの とき、ひふの でんきの ながれやすさが たかまり、いきが ふかく なった',
    box: '0 0 320 196',
    svg: `
      ${Array.from({ length: 10 }, (_, i) => G.person(24 + i * 30, 80, 0.9, i < 4 ? '#e09d62' : '#cfc7b3')).join('')}
      ${T(160, 106, '10にんの うち 4にん（4わり）', 'tx')}
      ${card(10, 120, 145, 60)}${card(165, 120, 145, 60)}
      <path class="ln" d="M24 146h20l6 -10l8 16l6 -8h24" style="stroke:${C.green}"/>${T(82, 174, 'ひふの でんき', 'tx-s')}
      <path class="ln" d="M180 146q20 -14 40 0t40 0t30 0" style="stroke:${C.blue}"/>${T(238, 174, 'いきが ふかく', 'tx-s')}`,
  };

  F['gbh-2020'] = {
    alt: '2020ねん、マウスで、こうかんしんけいと りつもうきんが、けの もとに なる さいぼうの はたらきを ととのえる すみかに なって いる ことが わかった',
    box: '0 0 320 180',
    svg: `
      <g transform="translate(70 20) scale(1)">${G.skin(0, 0, false, false)}</g>
      <path d="M40 150Q100 140 130 100" style="stroke:${C.nerve};stroke-width:4;fill:none;stroke-linecap:round"/>
      <ellipse cx="114" cy="122" rx="10" ry="7" style="fill:${C.stem}"/><ellipse class="ln thin" cx="114" cy="122" rx="10" ry="7"/>
      ${T(256, 70, 'しんけい', 'tx-s')}${T(256, 90, '＋ きんにく', 'tx-s')}${T(256, 110, '＝ すみか', 'tx-s')}
      ${T(160, 172, 'けの もとの さいぼうを ととのえる', 'tx')}`,
  };

  F['gbh-look'] = {
    alt: 'みてみよう。すきな おんがくを きく とき、ぜんわん（ひじから てくびまで）の そとがわを みる。たたなくても ふつう。いえの ひとと くらべる',
    box: '0 0 320 190',
    svg: `
      <path d="M40 40q0 -24 24 -24q24 0 24 24" class="ln"/><rect x="30" y="38" width="14" height="24" rx="6" class="blue"/><rect x="84" y="38" width="14" height="24" rx="6" class="blue"/>
      <path class="ln thin" d="M120 30l10 -6v20M150 24l10 -6v20"/><circle cx="126" cy="44" r="5" class="coal"/><circle cx="156" cy="38" r="5" class="coal"/>
      ${G.arm(20, 92, 280, 42)}
      <circle cx="160" cy="113" r="36" class="ln" style="stroke:${C.blue}"/>
      ${T(160, 160, 'ぜんわんの そとがわ', 'tx')}${T(160, 178, 'たたなくても ふつう', 'tx-s')}`,
  };
})();
