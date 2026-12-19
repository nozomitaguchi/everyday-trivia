// ポップコーン（pcp-）、ブランコの こぎかた（swg-）、エレベーターで おなかが フワッ（stf-）。部品は figures-kit2.js。
// 色の約束：みず・ゆげ＝みずいろ、かわ＝ちゃいろ、でんぷん＝しろ、ゆれ＝あお、たされる いきおい＝みどり、ゆかが おす ちから＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, box, face, kid, adult, drop, ng, ok, chip, bar, say, flow } = window.AHA_KIT2;
  const SHELL = '#d9963a', STEAM = C.water, PUSH = C.red, ADD = C.green;

  // とうもろこしの つぶ（たてながの しずく がた）
  const kernel = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22Q20 -20 18 4Q16 22 0 24Q-16 22 -18 4Q-20 -20 0 -22Z" style="fill:${SHELL};stroke:#a86a20;stroke-width:${o.thick || 2}"/><path d="M-6 16Q0 24 6 16Q0 12 -6 16Z" style="fill:${C.pale}"/>${o.crack ? '<path d="M6 -16l-4 8l5 4l-4 8" style="stroke:#5b4636;stroke-width:2;fill:none"/>' : ''}</g>`;
  // はじけた ポップコーン
  const popped = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-12" cy="-6" r="14" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:1.5"/><circle cx="10" cy="-10" r="15" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:1.5"/><circle cx="2" cy="8" r="15" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:1.5"/><circle cx="-14" cy="12" r="10" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:1.5"/><path d="M-4 20Q2 28 10 20Q4 16 -4 20Z" style="fill:${SHELL}"/></g>`;
  const pan = (x, y, w = 160) => `<path d="M${x - w / 2} ${y}H${x + w / 2}L${x + w / 2 - 10} ${y + 20}H${x - w / 2 + 10}Z" style="fill:#555"/><rect x="${x + w / 2}" y="${y + 4}" width="60" height="8" rx="4" style="fill:#555"/>`;
  const fire = (x, y) => `<path d="M${x - 30} ${y}q6 -18 12 0q6 -22 12 0q6 -18 12 0q6 -22 12 0q6 -18 12 0" style="fill:${C.orange}"/>`;

  // ---------- ポップコーン ----------
  F['corn-popcorn-pop'] = {
    alt: 'なべの うえで、ちいさな つぶが ポンッと はじけて しろい ポップコーンに なる',
    svg: `${pan(140, 130)}${fire(140, 168)}${kernel(100, 112, 0.7)}${kernel(150, 114, 0.7)}${popped(190, 70, 1.1)}
      <text class="tx-b" x="250" y="50" text-anchor="middle">ポンッ</text>${A('M160 104L176 86')}
      ${cap('どうして ポンッと はじける？')}`,
  };
  F['pcp-water'] = {
    alt: 'つぶの なかには おみずが すこし はいって いる。おもさの じゅうさんから じゅうよんてんごパーセント',
    svg: `${kernel(110, 90, 2.6)}${drop(100, 80, 1.6)}${drop(122, 96, 1.6)}${drop(104, 106, 1.3)}
      ${T(240, 80, 'おみず', 'tx')}${T(240, 104, 'おもさの 13〜14.5%', 'tx-s')}${T(240, 124, '1つぶ やく 20ミリグラム', 'tx-s')}
      ${cap('つぶの なかに おみず')}`,
  };
  F['pcp-shell'] = {
    alt: 'つぶの そとがわの かわは かたくて、なかの おみずを にがさない。あつさは やく れいてんいちろくミリ',
    svg: `${kernel(110, 90, 2.6, { thick: 7 })}${drop(110, 90, 1.6)}
      ${A('M200 70L160 74')}${T(250, 66, 'かたい かわ', 'tx')}${T(250, 88, 'あつさ やく 0.16ミリ', 'tx-s')}${T(250, 120, 'おみずを にがさない', 'tx-s')}
      ${cap('かわが ふたを する')}`,
  };
  F['pcp-pressure'] = {
    alt: 'あつく すると、なかの おみずが ゆげに なろうと して、かわを うちがわから おす',
    svg: `${kernel(110, 86, 2.6)}${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return A(`M${110 + 12 * c} ${86 + 14 * s}L${110 + 34 * c} ${86 + 40 * s}`); }).join('')}
      ${fire(110, 168)}${T(240, 80, 'ゆげが', 'tx')}${T(240, 104, 'なかから おす', 'tx')}${T(240, 130, 'あつりょく なべ みたい', 'tx-s')}
      ${cap('なかから ぎゅうぎゅう', 194)}`,
  };
  F['pcp-180'] = {
    alt: 'ごじゅっつぶを ひゃくななじゅうどに すると はじけたのは じゅうななつぶ、ひゃくはちじゅうどでは よんじゅうはちつぶ',
    svg: `${T(60, 72, '170℃', 'tx-s')}${bar(90, 58, 17 * 4, 22, C.orange)}${T(166, 74, '17つぶ', 'tx-s', 'start')}
      ${T(60, 122, '180℃', 'tx-s')}${bar(90, 108, 48 * 4, 22, C.red)}${T(286, 124, '48', 'tx-s', 'start')}
      ${T(160, 160, '50つぶの うち はじけた かず', 'tx-s')}
      ${cap('180℃くらいで はじける')}`,
  };
  F['pcp-foam'] = {
    alt: 'かわが やぶれると、やわらかく なった でんぷんが あわのように いっきに ふくらむ',
    svg: `${kernel(70, 96, 1.6, { crack: true })}${A('M110 96H150')}${popped(220, 92, 1.8)}
      ${T(70, 150, 'かわが われる', 'tx-s')}${T(220, 150, 'でんぷんが ふくらむ', 'tx-s')}
      ${cap('あわのように ふくらむ')}`,
  };
  F['pcp-size'] = {
    alt: 'はんけいは やく さんてんいちミリから ろくてんごミリへ、やく にばいに なる。おもさは ほとんど かわらない',
    svg: `<circle cx="80" cy="92" r="20" style="fill:${SHELL}"/>${T(80, 140, '3.1ミリ', 'tx-s')}${A('M112 92H140')}
      <circle cx="220" cy="92" r="42" style="fill:#fffaf0;stroke:#d8cdb0;stroke-width:2"/>${T(220, 150, '6.5ミリ', 'tx-s')}
      ${T(160, 170, 'おもさは ほぼ おなじ', 'tx-s')}
      ${cap('おおきさは やく 2ばい')}`,
  };
  F['pcp-leg'] = {
    alt: 'ふくらんだ でんぷんが あしのように のびて なべの そこを おし、ばねのように はねて とびあがる',
    svg: `<rect x="20" y="140" width="280" height="14" style="fill:#555"/>
      ${kernel(60, 120, 0.9, { crack: true })}${T(60, 172, '1', 'tx-s')}
      <path d="M150 140v-12" style="stroke:#fffaf0;stroke-width:12;stroke-linecap:round"/><path d="M150 140v-12" style="stroke:#d8cdb0;stroke-width:1"/>${kernel(150, 108, 0.9)}${T(150, 172, '2 あしで おす', 'tx-s')}
      ${popped(250, 70, 0.9)}${A('M250 126V100')}${T(250, 172, '3 ぴょん', 'tx-s')}
      ${cap('あしで けって とぶ', 194)}`,
  };
  F['pcp-sound'] = {
    alt: 'ポンッと いう おとは、かわが われた すこし あとに なる。なかの ゆげが ぬける おとと かんがえられて いる',
    svg: `${popped(100, 92, 1.4)}${[0, 1, 2].map(i => `<path d="M${150 + i * 18} 70q10 22 0 44" style="stroke:${C.purple};stroke-width:3;fill:none"/>`).join('')}
      <path d="M120 70q14 -20 30 -30" style="stroke:${STEAM};stroke-width:6;fill:none;stroke-linecap:round"/>
      ${T(250, 86, 'ゆげが', 'tx-s')}${T(250, 106, 'ぬける おと？', 'tx-s')}
      ${cap('ポンッの おとの もと')}`,
  };
  F['pcp-crack'] = {
    alt: 'かわに きずが ある つぶは、そこから ゆげが もれて、なかが ぎゅうぎゅうに ならず、はじけない',
    svg: `${kernel(110, 92, 2.4, { crack: true })}<path d="M132 60q16 -10 26 -26M138 70q20 -6 34 -20" style="stroke:${STEAM};stroke-width:4;fill:none;stroke-linecap:round"/>
      ${T(240, 100, 'ゆげが もれる', 'tx-s')}${T(240, 124, '→ はじけない', 'tx-s')}
      ${cap('きずが あると はじけない')}`,
  };
  F['pcp-kinds'] = {
    alt: 'ポップコーンようの つぶは よく ふくらむ。ほかの しゅるいの とうもろこしは すこししか ふくらまない',
    svg: `${popped(90, 86, 1.5)}${T(90, 150, 'ポップコーンよう', 'tx-s')}
      ${kernel(230, 92, 1.4)}<path d="M216 72q14 -10 28 0" style="stroke:#fffaf0;stroke-width:6;fill:none"/>${T(230, 150, 'ほかの しゅるい', 'tx-s')}
      ${cap('かわの つよい しゅるいを つかう')}`,
  };
  F['pcp-look'] = {
    alt: 'おとなが ポップコーンを つくる ところを はなれて みる。はじけなかった つぶの かわに きずが あるか みる',
    svg: `${adult(80, 40, 1)}${pan(170, 110, 100)}${kid(270, 70, 0.9)}${A('M246 90L214 96')}
      ${kernel(170, 96, 0.5)}${T(270, 168, 'はなれて みる', 'tx-s')}
      ${cap('つくるのは おとな', 194)}`,
  };

  // ---------- ブランコ ----------
  // よこから みた ブランコ。a＝くさりの かたむき（ど）、lean＝からだの たおれ（ど、プラスで うしろ）、leg＝あしの のび（0〜1）
  const swingSide = (cx, top, len, a, lean = 0, leg = 0.5, stand = false) => {
    const r = a * Math.PI / 180, sx = cx + Math.sin(r) * len, sy = top + Math.cos(r) * len;
    const chain = `<path d="M${cx} ${top}L${sx} ${sy}" style="stroke:${C.gray};stroke-width:3"/>`;
    const seat = `<rect x="${sx - 16}" y="${sy - 3}" width="32" height="6" rx="2" style="fill:${C.brown}"/>`;
    if (stand) {
      const hip = [sx, sy - 34], head = [sx, sy - 66];
      return `${chain}${seat}<path d="M${sx - 4} ${sy}L${hip[0]} ${hip[1]}L${head[0]} ${head[1] + 12}" style="stroke:${C.shirt};stroke-width:9;stroke-linecap:round;fill:none"/><circle cx="${head[0]}" cy="${head[1]}" r="10" style="fill:${C.skin}"/>`;
    }
    const tr = (-lean) * Math.PI / 180, hx = sx + Math.sin(tr) * 34, hy = sy - Math.cos(tr) * 34;
    const lr = (90 - 50 * leg) * Math.PI / 180, kx = sx + 20, ky = sy, fx = kx + Math.cos(lr) * 22, fy = ky + Math.sin(lr) * 22;
    return `${chain}${seat}<path d="M${sx} ${sy - 2}L${hx} ${hy}" style="stroke:${C.shirt};stroke-width:10;stroke-linecap:round"/><circle cx="${hx + Math.sin(tr) * 10}" cy="${hy - Math.cos(tr) * 10}" r="9" style="fill:${C.skin}"/>
      <path d="M${sx} ${sy}L${kx} ${ky}L${fx} ${fy}" style="stroke:${C.pants};stroke-width:7;stroke-linecap:round;fill:none"/>`;
  };
  const frame = (cx, top, w = 160) => `<path d="M${cx - w / 2} ${top}H${cx + w / 2}" style="stroke:#7a6a5a;stroke-width:6;stroke-linecap:round"/>`;
  const arc = (cx, top, len, a1, a2, cls = 'arw') => { const p = a => [cx + Math.sin(a * Math.PI / 180) * len, top + Math.cos(a * Math.PI / 180) * len]; const [x1, y1] = p(a1), [x2, y2] = p(a2); return `<path class="${cls}" d="M${x1} ${y1}A${len} ${len} 0 0 ${a1 > a2 ? 1 : 0} ${x2} ${y2}"/>`; };

  F['swing-pumping'] = {
    alt: 'こどもが ブランコに すわって あしを こぐと、だんだん たかく ゆれる',
    svg: `${frame(160, 20, 200)}${swingSide(160, 20, 110, 30, 20, 1)}${arc(160, 20, 135, -30, 30)}
      ${cap('こぐと どうして たかく なる？')}`,
  };
  F['swg-pendulum'] = {
    alt: 'ブランコは ふりこ。いって かえって くる じかんは きまって いて、くさりが ながいほど ゆっくり',
    svg: `${frame(160, 20, 200)}<path d="M160 20L120 110M160 20L200 110" style="stroke:${C.grayL};stroke-width:3"/><path d="M160 20L160 130" style="stroke:${C.gray};stroke-width:3"/><circle cx="160" cy="136" r="10" style="fill:${C.blue}"/>
      ${arc(160, 20, 128, -24, 24)}${T(160, 166, 'いって かえる リズムは きまって いる', 'tx-s')}
      ${cap('ブランコは ふりこ')}`,
  };
  F['swg-seated'] = {
    alt: 'すわりこぎ。まえの はしでは からだを うしろに たおして あしを のばし、うしろの はしでは からだを まえに おこして あしを まげる',
    svg: `${frame(90, 20, 100)}${swingSide(90, 20, 100, -10, 35, 1)}${T(90, 160, 'うしろへ たおす', 'tx-s')}
      ${frame(240, 20, 100)}${swingSide(240, 20, 100, 10, -15, 0)}${T(240, 160, 'まえへ おこす', 'tx-s')}
      ${cap('すわりこぎ')}`,
  };
  F['swg-add'] = {
    alt: 'すわりこぎでは、いちおうふく ごとに ゆれに きまった ぶんが たされる',
    svg: `${[0, 1, 2, 3].map(i => `<rect x="${50 + i * 64}" y="${140 - (20 + i * 28)}" width="40" height="${20 + i * 28}" rx="4" style="fill:${C.blue}"/>${i ? `<rect x="${50 + i * 64}" y="${140 - (20 + i * 28)}" width="40" height="28" rx="4" style="fill:${ADD}"/>` : ''}`).join('')}
      ${T(160, 164, 'まいかい おなじ ぶん たす', 'tx-s')}
      ${cap('きまった ぶんずつ ふえる')}`,
  };
  F['swg-standing'] = {
    alt: 'たちこぎ。いちばん したで たちあがり、はしで しゃがむ。たつと ふりこが みじかく なって はやく なる',
    svg: `${frame(160, 16, 220)}${swingSide(160, 16, 110, 0, 0, 0, true)}${T(160, 160, 'したで たつ', 'tx-s')}
      ${swingSide(160, 16, 110, 34, 30, 0)}${T(282, 96, 'はしで', 'tx-s')}${T(282, 114, 'しゃがむ', 'tx-s')}
      ${cap('たちこぎ')}`,
  };
  F['swg-times'] = {
    alt: 'たちこぎでは、いちおうふく ごとに ゆれが なんばいかに なる',
    svg: `${[14, 24, 42, 72].map((h, i) => `<rect x="${50 + i * 64}" y="${140 - h * 1.4}" width="40" height="${h * 1.4}" rx="4" style="fill:${C.blue}"/>`).join('')}
      ${T(160, 164, 'まいかい なんばいかに', 'tx-s')}
      ${cap('なんばいかずつ ふえる')}`,
  };
  F['swg-compare'] = {
    alt: 'ゆれが ちいさい うちは すわりこぎ、おおきく なると たちこぎの ほうが よく きく',
    svg: `<path d="M40 150H290M40 150V40" class="ln"/>${T(165, 172, 'ゆれの おおきさ →', 'tx-s')}
      <path d="M40 110L290 70" style="stroke:${ADD};stroke-width:4;fill:none"/><path d="M40 146Q170 130 290 40" style="stroke:${C.blue};stroke-width:4;fill:none"/>
      ${T(90, 96, 'すわり', 'tx-s')}${T(260, 34, 'たち', 'tx-s')}
      ${cap('ちいさい ときは すわり', 194)}`,
  };
  F['swg-timing'] = {
    alt: 'ゆれが ちいさい うちは まんなかを まえへ とおる ときに うしろへ たおす。おおきく なると うしろの はしの ほうへ はやめる',
    svg: `${frame(160, 20, 220)}${arc(160, 20, 120, -40, 40, 'ln thin')}
      <circle cx="160" cy="140" r="9" style="fill:${ADD}"/>${T(160, 166, 'ちいさい ゆれ', 'tx-s')}
      <circle cx="${160 - Math.sin(32 * Math.PI / 180) * 120}" cy="${20 + Math.cos(32 * Math.PI / 180) * 120}" r="9" style="fill:${C.blue}"/>${T(70, 150, 'おおきい ゆれ', 'tx-s')}
      ${A('M150 128Q120 128 104 116')}
      ${cap('たおす タイミングが かわる')}`,
  };
  F['swg-study'] = {
    alt: 'くさりの ながさが ちがう みっつの ブランコで、じゅうにんの こぎかたを はかった',
    svg: `${[100, 112, 124].map((l, i) => `${frame(70 + i * 90, 20, 60)}<path d="M${70 + i * 90} 20V${20 + l}" style="stroke:${C.gray};stroke-width:3"/><rect x="${58 + i * 90}" y="${18 + l}" width="24" height="5" style="fill:${C.brown}"/>`).join('')}
      ${T(70, 168, '1.61', 'tx-s')}${T(160, 168, '1.81', 'tx-s')}${T(250, 168, '2.01メートル', 'tx-s')}
      ${cap('10にんの こぎかたを はかった', 194)}`,
  };
  F['swg-safe'] = {
    alt: 'ブランコは ふたりで のらない、たって こがない。こうえんの きまりを まもる',
    svg: `${frame(90, 30, 90)}${swingSide(90, 30, 90, 0)}${swingSide(80, 30, 90, 0, 10)}${ng(90, 150)}${T(90, 182, 'ふたりのり', 'tx-s')}
      ${frame(230, 30, 90)}${swingSide(230, 30, 90, 0, 0, 0, true)}${ng(230, 150)}${T(230, 182, 'たちこぎ', 'tx-s')}
      ${T(160, 20, 'きまりで だめな ことが ある', 'tx-s')}`,
  };
  F['swg-look'] = {
    alt: 'ブランコを こぐ ひとを はなれて みる。はしで からだが どちらに たおれて いるか みる',
    svg: `${frame(110, 20, 120)}${swingSide(110, 20, 100, 26, 30, 1)}${kid(260, 70, 0.9)}${A('M236 90L180 100')}
      ${T(260, 168, 'はなれて みる', 'tx-s')}
      ${cap('からだは どっちに たおれる？', 194)}`,
  };

  // ---------- エレベーターで フワッ ----------
  const car = (x, y, w = 110, h = 140) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:#e6eef0;stroke:${C.gray};stroke-width:3"/><path d="M${x + w / 2} ${y}V${y - 30}" style="stroke:${C.gray};stroke-width:3"/>`;
  const scale = (x, y, val) => `<rect x="${x - 24}" y="${y}" width="48" height="12" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${val ? T(x, y + 30, val, 'tx-s') : ''}`;
  const up = (x, y, len, col = PUSH, w = 5) => `<path d="M${x} ${y}V${y - len}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><path d="M${x - 8} ${y - len + 8}L${x} ${y - len - 2}L${x + 8} ${y - len + 8}" style="stroke:${col};stroke-width:${w};fill:none;stroke-linecap:round"/>`;

  F['elevator-stomach-float'] = {
    alt: 'エレベーターが さがりはじめた いっしゅん、おなかが フワッと する',
    svg: `${car(60, 30)}${kid(115, 66, 1, { mouth: 'o' })}${A('M210 60V140')}${T(250, 104, 'さがり', 'tx-s')}${T(250, 122, 'はじめ', 'tx-s')}
      <text class="tx-b" x="250" y="60" text-anchor="middle">フワッ</text>
      ${cap('おなかが フワッと するのは なぜ？', 194)}`,
  };
  F['stf-scale'] = {
    alt: 'たいじゅうけいが はかって いるのは、だいが からだを したから おしかえす ちから',
    svg: `${kid(160, 40, 1.1)}${scale(160, 128)}${up(120, 150, 50)}${up(200, 150, 50)}
      ${T(160, 172, 'ゆかが おしかえす ちから', 'tx-s')}
      ${cap('たいじゅうけいが はかる もの', 194)}`,
  };
  F['stf-up'] = {
    alt: 'エレベーターが うえへ はやく なりはじめると、ゆかが つよく おして、ろくじゅうはちキロの ひとが やく ななじゅうごキロに なる',
    svg: `${car(40, 34)}${kid(95, 60, 0.9)}${scale(95, 140)}${A('M180 150V60')}${T(230, 96, 'うえへ', 'tx-s')}${T(230, 114, 'うごきだす', 'tx-s')}
      ${T(230, 150, '68キロ → 75キロ', 'tx-s')}
      ${cap('うごきだしは おもく なる', 196)}`,
  };
  F['stf-down'] = {
    alt: 'したへ はやく なりはじめる ときと、うえへ いくのが とまりかける ときは、ゆかの おす ちからが よわく なって かるく なる。おなじ はやさの あいだは ふだんどおり',
    svg: `${[['さがり はじめ', 'かるい', 14], ['おなじ はやさ', 'ふだん', 36], ['のぼって とまる', 'かるい', 14]].map(([a, b, h], i) => `${T(60 + i * 100, 40, a, 'tx-s')}${up(60 + i * 100, 130, h + 20, PUSH, 6)}${T(60 + i * 100, 156, b, 'tx-s')}`).join('')}
      ${cap('うごきが かわる ときだけ', 194)}`,
  };
  F['stf-coaster'] = {
    alt: 'からだと ざせきが いっしょに おちると、ざせきは からだを ささえられない',
    svg: `<path d="M20 50Q80 40 120 60Q200 170 300 170" style="stroke:${C.gray};stroke-width:5;fill:none"/>
      <rect x="150" y="110" width="40" height="18" rx="5" transform="rotate(42 170 119)" style="fill:${C.red}"/>${face(176, 96, 0.8, { mouth: 'o' })}${A('M210 100L240 134')}
      ${T(90, 120, 'いっしょに おちる', 'tx-s')}
      ${cap('ざせきが ささえられない', 196)}`,
  };
  F['stf-otolith'] = {
    alt: 'みみの おくの じせききには、ちいさな おもい いしの つぶが のって いて、うえや したの うごきを しらせる',
    svg: `${face(70, 90, 2)}<circle cx="110" cy="90" r="8" style="fill:${C.purple}"/>${A('M122 90H160')}
      <rect x="170" y="70" width="110" height="60" rx="14" style="fill:#d9d2ee"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${190 + i * 18}" cy="88" r="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>`).join('')}<path d="M180 104H270" style="stroke:${C.purple};stroke-width:3"/>
      ${T(225, 150, 'ちいさな いし', 'tx-s')}
      ${cap('みみの おくの いしの つぶ', 194)}`,
  };
  F['stf-organs'] = {
    alt: 'いや ちょうは からだの なかで ゆるく ぶらさがって いて、からだが したへ うごきだすと いっしゅん おくれて ついて くる',
    svg: `<rect x="110" y="30" width="100" height="140" rx="40" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      <path d="M140 80Q170 60 185 90Q190 120 160 116Q140 112 140 80Z" style="fill:${C.pink}"/>${A('M240 50V120')}${T(270, 90, 'からだ', 'tx-s')}
      <path d="M150 64V50M180 64V54" style="stroke:${C.pink};stroke-width:2;stroke-dasharray:3 3"/>${T(60, 90, 'いぶくろ', 'tx-s')}${T(60, 108, 'おくれる？', 'tx-s')}
      ${cap('おなかの なかが おくれる？', 194)}`,
  };
  F['stf-trunk'] = {
    alt: 'みみの ほかに、どうたいにも おもさの むきを かんじる しくみが あるらしい。じんぞうや ちの うごきが かかわる',
    svg: `${face(160, 40, 1.2)}<rect x="122" y="66" width="76" height="100" rx="26" style="fill:${C.shirt}"/>
      <ellipse cx="146" cy="120" rx="9" ry="14" style="fill:${C.brown}"/><ellipse cx="174" cy="120" rx="9" ry="14" style="fill:${C.brown}"/>
      ${T(60, 44, 'みみ', 'tx-s')}${A('M80 44H134')}${T(260, 120, 'じんぞう', 'tx-s')}${A('M234 120H188')}
      ${cap('どうたいでも かんじる', 194)}`,
  };
  F['stf-mismatch'] = {
    alt: 'ないぞうの センサーと みみの いしでは、しらせの とどきかたが ちがい、くいちがう ことが ある',
    svg: `${say(40, 50, 100, 40, 'みみ：した！')}${say(180, 50, 110, 40, 'おなか：まだ')}
      ${T(160, 130, 'しらせが くいちがう', 'tx')}
      ${cap('よいや かんちがいの もと？', 194)}`,
  };
  F['stf-look'] = {
    alt: 'エレベーターで、おりる ときの うごきだしと、のぼって とまる ときに フワッと するか くらべる',
    svg: `${car(40, 34, 100, 130)}${kid(90, 66, 0.9)}${A('M160 60V140')}${T(160, 160, 'おりる', 'tx-s')}
      ${A('M240 140V60')}${T(240, 160, 'のぼって とまる', 'tx-s')}<text class="tx-b" x="200" y="44" text-anchor="middle">？</text>
      ${cap('どっちで フワッと する？', 196)}`,
  };
})();
