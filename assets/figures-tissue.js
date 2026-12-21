// ティッシュの絵（tsb- きほん、tsm- つくりかた、tst- トイレ、tsh- れきし、tsw- ことば、tsp- つぎの いちまい）。部品は figures-kit2.js。
// 色の約束：ティッシュの かみ＝しろ（うすい はいいろの ふち）、2まいめ＝みずいろ、パルプ・き＝ちゃいろと みどり、みず＝みずいろ、ねつ＝だいだい。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, clock } = window.AHA_KIT2;
  const clockF = (x, y) => clock(x, y, 18, 0, 10);
  const PAPER = '#ffffff', EDGE = '#b9c2c5', PLY2 = C.waterL;
  // ティッシュの はこ（ななめうえから）。x,y は まえの めんの ひだりうえ
  const tbox = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0L30 -22H190L160 0Z" style="fill:${o.top || '#dfe9dc'};stroke:${C.gray};stroke-width:1.5"/>
      <rect x="0" y="0" width="160" height="62" style="fill:${o.side || '#cfe0d6'};stroke:${C.gray};stroke-width:1.5"/>
      <path d="M160 0L190 -22V40L160 62Z" style="fill:#bcd1c4;stroke:${C.gray};stroke-width:1.5"/>
      <ellipse cx="95" cy="-11" rx="52" ry="6" style="fill:#7f8f87"/>
      ${o.pop === false ? '' : `<path d="M70 -11Q60 -48 86 -58Q96 -40 104 -60Q128 -46 118 -11Z" style="fill:${PAPER};stroke:${EDGE};stroke-width:1.5"/><path d="M86 -58Q92 -30 98 -12" style="fill:none;stroke:${EDGE};stroke-width:1"/>`}
      ${o.label ? `<rect x="${o.wide ? 6 : 20}" y="14" width="${o.wide ? 148 : 120}" height="34" rx="4" style="fill:#ffffff"/>${T(80, 36, o.label, 'tx-s')}` : ''}</g>`;
  // 1まいの かみ（ひらいた ところ）
  const sheet = (x, y, w, h, fill = PAPER, rot = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" style="fill:${fill};stroke:${EDGE};stroke-width:1.5"/>`;
  // こまかい しわ（なみせん）
  const crepe = (x, y, w, amp = 3, step = 6, col = C.gray) => { let d = `M${x} ${y}`; for (let i = 0; i < w / step; i++) d += `q${step / 2} ${i % 2 ? amp : -amp} ${step} 0`; return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:1.8"/>`; };
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="0" width="10" height="30" style="fill:${C.brown}"/><circle cx="0" cy="-8" r="20" style="fill:${C.green}"/></g>`;
  const roll = (x, y, r = 26, col = PAPER) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:${EDGE};stroke-width:2"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" style="fill:${C.brown}"/>`;

  // 3まいの かみの おりかた（よこから）。あか→あお→きいろ
  const RED = '#c9634e', BLUE = '#6a98bd', YEL = '#e5b844';
  // よこから みた こうごの おりかた。うえから あか・あお・あか・きいろ・あお・（つぎ）・きいろ の そう
  const Ly = i => 92 + i * 12;
  const lf = (y0, y1, x1, col) => `<path d="M${x1} ${y0}H72Q56 ${(y0 + y1) / 2} 72 ${y1}H${x1}" style="fill:none;stroke:${col};stroke-width:5"/>`;
  const rf = (y0, y1, x0, col) => `<path d="M${x0} ${y0}H268Q284 ${(y0 + y1) / 2} 268 ${y1}H${x0}" style="fill:none;stroke:${col};stroke-width:5"/>`;
  const inter = (state = 'rest') => {
    const red = state === 'rest' ? lf(Ly(0), Ly(2), 236, RED)
      : state === 'pull' ? `<path d="M236 ${Ly(2)}H72Q50 ${Ly(1)} 120 ${Ly(0)}Q150 ${Ly(0)} 152 70V22" style="fill:none;stroke:${RED};stroke-width:5"/>` : '';
    const blue = state === 'stop' ? `<path d="M112 ${Ly(4)}H268Q284 ${(Ly(1) + Ly(4)) / 2} 268 ${Ly(1)}H170Q150 ${Ly(1)} 150 70V44" style="fill:none;stroke:${BLUE};stroke-width:5"/>`
      : state === 'pull' ? `<path d="M112 ${Ly(4)}H268Q284 ${(Ly(1) + Ly(4)) / 2} 268 ${Ly(1)}H178Q160 ${Ly(1)} 160 74V58" style="fill:none;stroke:${BLUE};stroke-width:5"/>`
      : rf(Ly(1), Ly(4), 112, BLUE);
    return `${lf(Ly(3), Ly(5), 236, YEL)}<path d="M120 ${Ly(6)}H268" style="stroke:${C.gray};stroke-width:5"/>${blue}${red}`;
  };
  const zfold = () => inter('rest');
  const slot = (y = 74) => `<path d="M40 ${y}H138M172 ${y}H290" style="stroke:#4a4a4a;stroke-width:4"/>`;
  // ---------- きほん（tsb-） ----------
  F['tissue-basics'] = {
    alt: 'ティッシュの はこから 1くみ でて いる。うすい かみが 2まい かさなって 1くみ',
    svg: `${tbox(20, 120, 0.85)}${sheet(236, 30, 56, 74, PLY2, 8)}${sheet(228, 34, 56, 74, PAPER, -4)}${T(258, 132, '2まいで 1くみ', 'tx-s')}
      ${cap('うすい かみが 2まい かさなって いる')}`,
  };
  F['tsb-pulp'] = {
    alt: 'き から ほそい せんい「パルプ」を とり、みずの なかで ひろげて すくい、うすい かみに する',
    svg: `${tree(52, 96, 1.2)}${A('M86 100H110')}
      <g>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${124 + i * 7} ${80 + (i % 2) * 8}q10 8 20 0t20 4" style="fill:none;stroke:${C.brown};stroke-width:2"/>`).join('')}</g>${T(152, 136, 'パルプ', 'tx-s')}
      ${A('M196 100H220')}${sheet(232, 66, 60, 70)}${T(262, 156, 'かみ', 'tx-s')}
      ${cap('きの ほそい せんいで できて いる')}`,
  };
  F['tsb-ply'] = {
    alt: '1くみの はしを こすると、2まいの かみに わかれる。2まい かさねると ふっくら つよい',
    svg: `${sheet(70, 46, 100, 110, PLY2, 6)}${sheet(60, 40, 100, 110, PAPER, -2)}
      <path d="M150 140q10 4 16 -4" style="fill:none;stroke:${C.skinD};stroke-width:8;stroke-linecap:round"/>
      ${T(240, 80, '1まい', 'tx-s')}${T(240, 120, '＋1まい', 'tx-s')}${L('M210 96H270')}${T(240, 150, '＝1くみ', 'tx')}
      ${cap('こすると 2まいに わかれる')}`,
  };
  F['tsb-label'] = {
    alt: 'はこの よこには、まいすう「400まい（200くみ）」と、たてと よこの ながさが かいて ある',
    svg: `${tbox(60, 80, 1.05, { pop: false, label: '400まい（200くみ）', wide: true })}
      ${T(160, 182, 'まいすう と くみの かず', 'tx-s')}`,
    box: '0 0 320 200',
  };
  F['tsb-crepe'] = {
    alt: 'ティッシュの ひょうめんを おおきく すると、こまかい しわ「クレープ」が ならんで いる。しわの ない かみは ぺったんこ',
    svg: `${T(80, 46, 'ティッシュ', 'tx-s')}${crepe(24, 90, 112, 5, 7)}${crepe(24, 104, 112, 5, 7)}
      ${T(240, 46, 'ふつうの かみ', 'tx-s')}<path d="M184 90H296M184 104H296" style="stroke:${C.gray};stroke-width:1.8"/>
      <circle cx="80" cy="97" r="54" style="fill:none;stroke:${C.gray};stroke-width:2"/>
      ${cap('こまかい しわで ふんわり')}`,
  };
  F['tsb-crepe-high'] = {
    alt: 'しわの たかさが たかい かみほど、さわった ときに やわらかい けいこう が ある',
    svg: `${crepe(30, 80, 110, 2, 8)}${T(85, 120, 'ひくい しわ', 'tx-s')}${T(85, 142, 'かため', 'tx-s')}
      ${crepe(180, 80, 110, 8, 8)}${T(235, 120, 'たかい しわ', 'tx-s')}${T(235, 142, 'やわらかい', 'tx-s')}
      ${cap('しわが たかいほど やわらかい')}`,
  };
  F['tsb-cardboard'] = {
    alt: 'ティッシュの こまかい しわは やわらかさを、ダンボールの おおきな なみは つよさを つくる',
    svg: `${crepe(24, 96, 120, 3, 6)}${T(84, 136, 'ティッシュ', 'tx-s')}${T(84, 156, 'やわらかく', 'tx-s')}
      <path d="M176 76H296M176 116H296" style="stroke:${C.brown};stroke-width:4"/>${crepe(176, 96, 120, 18, 20, C.brown)}${T(236, 136, 'ダンボール', 'tx-s')}${T(236, 156, 'つよく', 'tx-s')}
      ${cap('しわと なみで かわる')}`,
  };
  F['tsb-wet'] = {
    alt: 'ぬれた ティッシュは やぶれにくい。ぬれた トイレットペーパーは ばらばらに ほぐれる',
    svg: `${sheet(40, 50, 90, 90, '#e6f0f4')}${drop(85, 95, 1.6)}${T(85, 162, 'ティッシュ', 'tx-s')}${ok(85, 30, 12)}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${186 + (i % 4) * 22 + (i > 3 ? 8 : 0)}" y="${62 + Math.floor(i / 4) * 40 + (i % 2) * 6}" width="16" height="22" rx="3" transform="rotate(${i * 23} ${204 + (i % 4) * 22} ${72 + Math.floor(i / 4) * 40})" style="fill:#e6f0f4;stroke:${EDGE};stroke-width:1.2"/>`).join('')}
      ${T(234, 162, 'トイレットペーパー', 'tx-s')}
      ${cap('ぬれても やぶれにくい')}`,
  };
  F['tsb-amount'] = {
    alt: '1にんが 1ねんに つかう ティッシュは、180まい いりの はこで やく 18はこ ぶん（2013ねん）',
    svg: `${Array.from({ length: 18 }, (_, i) => `<g transform="translate(${44 + (i % 6) * 40} ${40 + Math.floor(i / 6) * 42})"><rect width="32" height="18" rx="2" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:1"/><ellipse cx="16" cy="3" rx="9" ry="2" style="fill:#7f8f87"/></g>`).join('')}
      ${cap('1にん 1ねんで やく 18はこ')}`,
  };
  F['tsb-look'] = {
    alt: '1くみを 2まいに わけて、1まいを まどの あかりに すかして しわを みる。はこの よこの まいすうと くみの かずも みる',
    svg: `<rect x="30" y="20" width="110" height="120" rx="4" style="fill:#eaf3f6;stroke:${C.gray};stroke-width:2"/><path d="M85 20V140M30 80H140" style="stroke:${C.gray};stroke-width:2"/>
      ${sheet(60, 50, 54, 60, 'rgba(255,255,255,.85)', -6)}${crepe(64, 70, 44, 2, 5)}${crepe(64, 82, 44, 2, 5)}
      ${tbox(176, 120, 0.7, { pop: false, label: '？まい（？くみ）' })}
      ${cap('すかして、かずも みよう')}`,
  };

  // ---------- つくりかた（tsm-） ----------
  const wire = (x, y, w) => `<path d="M${x} ${y}H${x + w}" style="stroke:${C.gray};stroke-width:4"/>${roll(x, y + 4, 10, C.grayL)}${roll(x + w, y + 4, 10, C.grayL)}`;
  const yankee = (x, y, r = 46) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:#d8dcdc;stroke:${C.gray};stroke-width:3"/><circle cx="${x}" cy="${y}" r="${r - 12}" style="fill:#f3dcc6"/>${T(x, y + 5, 'じょうき', 'tx-s')}`;
  F['tissue-making'] = {
    alt: 'ティッシュの こうじょう。パルプを あみで すくい、おおきな あつい つつで かわかし、はがして ロールに まく',
    svg: `<path d="M20 120H110" style="stroke:${C.waterL};stroke-width:10"/>${wire(30, 132, 80)}${yankee(170, 96, 44)}
      <path d="M110 120Q140 140 170 140" style="fill:none;stroke:${EDGE};stroke-width:3"/>
      <path d="M206 120L226 128" style="stroke:${C.coal || '#4a4a4a'};stroke-width:5"/>${crepe(226, 128, 40, 3, 5)}${roll(284, 124, 22)}
      ${T(66, 106, 'すく', 'tx-s')}${T(170, 162, 'かわかす', 'tx-s')}${T(260, 96, 'まく', 'tx-s')}
      ${cap('すく → かわかす → まく')}`,
  };
  F['tsm-wire'] = {
    alt: 'みずに まぜた パルプを うごく あみの うえに ながすと、みずが おちて、ぬれた かみが できる',
    svg: `<path d="M30 70h60v16h-60z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/><path d="M90 86q10 10 26 14" style="fill:none;stroke:${C.water};stroke-width:6"/>
      <path d="M100 104H290" style="stroke:${C.gray};stroke-width:4;stroke-dasharray:3 3"/><path d="M110 100H290" style="stroke:${EDGE};stroke-width:5"/>
      ${[0, 1, 2, 3, 4].map(i => drop(140 + i * 30, 128, 0.8)).join('')}${A('M200 84H260')}
      ${T(60, 60, 'パルプと みず', 'tx-s')}${T(200, 160, 'みずが おちる', 'tx-s')}
      ${cap('あみで すくって ぬれた かみに')}`,
  };
  F['tsm-yankee'] = {
    alt: 'ぬれた かみを、なかに あつい じょうきが はいった おおきな つつ「ヤンキードライヤー」に はりつけて、まわしながら かわかす',
    svg: `${yankee(160, 96, 64)}<path d="M60 160Q100 160 120 148" style="fill:none;stroke:${C.water};stroke-width:4"/>
      <path d="M96 96A64 64 0 0 1 224 96" style="fill:none;stroke:${EDGE};stroke-width:6"/>
      <path d="M240 60a30 30 0 0 1 0 60" style="fill:none;stroke:${C.orange};stroke-width:3"/>${A('M238 116l6 6l4 -8')}
      ${T(270, 40, 'まわる', 'tx-s')}
      ${cap('あつい つつで かわかす')}`,
  };
  F['tsm-crepe'] = {
    alt: 'かわいた かみを、つつに あてた は（ブレード）で はがすと、かみが つっかえて こまかい しわが よる',
    svg: `<path d="M40 180A130 130 0 0 1 170 50" style="fill:none;stroke:#d8dcdc;stroke-width:18"/><path d="M60 170A116 116 0 0 1 170 64" style="fill:none;stroke:${EDGE};stroke-width:4"/>
      <path d="M170 64L196 48" style="stroke:#4a4a4a;stroke-width:6;stroke-linecap:round"/>${T(206, 40, 'ブレード', 'tx-s', 'start')}
      ${crepe(180, 80, 110, 5, 7)}${A('M240 96H290')}${T(240, 124, 'しわが よる', 'tx-s')}
      ${cap('はがす ときに しわが できる')}`,
  };
  F['tsm-fast'] = {
    alt: 'かみが できはじめてから、おおきな ロールに まきとるまで、2びょうも かからない',
    svg: `${chip(70, 90, 'かみに', C.waterL, 32)}${A('M108 90H190')}${roll(240, 90, 40)}
      ${T(150, 76, '2びょう より', 'tx-s')}${T(150, 112, 'みじかい', 'tx-s')}
      ${cap('あっと いうまに ロールに')}`,
  };
  F['tsm-ply'] = {
    alt: 'ジャンボロール 2ほんから かみを だして 2まい かさね、しっとり タイプは ほしつの えきを ぬる',
    svg: `${roll(50, 60, 30)}${roll(50, 140, 30, PLY2)}<path d="M76 70Q130 96 170 98M76 130Q130 104 170 102" style="fill:none;stroke:${EDGE};stroke-width:4"/>
      <path d="M170 100H300" style="stroke:${EDGE};stroke-width:7"/>${[0, 1, 2].map(i => drop(210 + i * 26, 80, 0.8, C.pink)).join('')}
      ${T(236, 130, 'ほしつの えき', 'tx-s')}
      ${cap('2まい かさねる')}`,
  };
  F['tsm-fold'] = {
    alt: 'インターフォルダで、となりの かみと かみあう ように こうごに おりたたむ',
    svg: `${zfold()}${T(160, 60, 'となりの かみと かみあう', 'tx-s')}
      ${cap('こうごに おる')}`,
  };
  F['tsm-cut'] = {
    alt: 'おりたたんだ ながい たばを はこの ながさに きって、はこに つめる',
    svg: `<rect x="20" y="70" width="280" height="40" rx="3" style="fill:${PAPER};stroke:${EDGE};stroke-width:2"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M24 ${76 + i * 6}H296" style="stroke:${EDGE};stroke-width:1"/>`).join('')}
      <path d="M150 50V130" style="stroke:${C.red};stroke-width:3;stroke-dasharray:6 4"/>${T(150, 40, 'きる', 'tx-s')}
      ${tbox(196, 172, 0.5, { pop: false })}
      ${cap('きって はこに つめる')}`,
  };
  F['tsm-look'] = {
    alt: 'ティッシュを 3くみ つづけて ひき、つぎの くみの はしが まえの くみの おりめに はさまって いるのを のぞいて みる',
    svg: `${tbox(70, 120, 1, { pop: false })}<path d="M140 109Q130 60 150 40" style="fill:none;stroke:${EDGE};stroke-width:10"/><path d="M160 109Q170 70 160 50" style="fill:none;stroke:${PLY2};stroke-width:10"/>
      <circle cx="152" cy="96" r="22" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>${T(240, 50, 'はさまってる？', 'tx-s')}
      ${cap('つぎの くみの はしを みよう')}`,
  };

  F['tsm-blue'] = {
    alt: 'ティッシュに ときどき ついて いる あおい いろは、こうじょうで まいすうを たしかめる めじるし。たべものに つかう いろで いんさつ して ある',
    svg: `${sheet(60, 40, 120, 110)}<path d="M70 60H170" style="stroke:${C.blue};stroke-width:4;stroke-dasharray:10 6"/>
      ${T(240, 80, 'かずの', 'tx-s')}${T(240, 100, 'めじるし', 'tx-s')}${A('M206 92H176')}
      ${cap('あおい いろは かずの めじるし')}`,
  };

  // ---------- トイレに ながさない（tst-） ----------
  const cup = (x, y, inner = '') => `<path d="M${x - 34} ${y - 50}L${x - 26} ${y + 30}H${x + 26}L${x + 34} ${y - 50}Z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${inner}`;
  const bits = (x, y, n = 8, r = 26) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, d = 6 + (i * 7) % r; return `<rect x="${x + Math.cos(a) * d - 4}" y="${y + Math.sin(a) * d - 3}" width="9" height="6" rx="1.5" transform="rotate(${i * 37} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d})" style="fill:#ffffff;stroke:${EDGE};stroke-width:1"/>`; }).join('');
  F['tissue-toilet'] = {
    alt: 'ティッシュと トイレットペーパーは よく にて いるが、トイレに ながして よいのは トイレットペーパーだけ',
    svg: `${tbox(26, 120, 0.6)}${roll(222, 98, 34)}<path d="M222 132V170" style="stroke:${EDGE};stroke-width:10"/>
      ${T(80, 178, 'ティッシュ', 'tx-s')}${T(222, 186, 'トイレットペーパー', 'tx-s')}${ng(80, 40, 12)}${ok(222, 40, 12)}
      ${T(150, 40, 'トイレに', 'tx-s')}`,
  };
  F['tst-same'] = {
    alt: 'ティッシュも トイレットペーパーも おなじ パルプで できて いる。ちがうのは しあげの かこう',
    svg: `${chip(160, 40, 'パルプ', '#e8d5bf', 28)}${A('M140 62L104 94')}${A('M180 62L216 94')}
      ${sheet(70, 100, 50, 44)}${T(94, 164, 'ティッシュ', 'tx-s')}${roll(226, 122, 22)}${T(226, 164, 'トイレットペーパー', 'tx-s')}
      ${cap('しあげが ちがう')}`,
  };
  F['tst-agent'] = {
    alt: 'ティッシュには、ぬれても やぶれにくく する くすりが はいって いて、せんいどうしが ほどけにくい',
    svg: `${[0, 1, 2, 3, 4].map(i => `<path d="M${40 + i * 12} ${60 + i * 16}q50 -20 100 10t100 -6" style="fill:none;stroke:${C.brown};stroke-width:2.5"/>`).join('')}
      ${[[90, 70], [140, 86], [190, 76], [120, 110], [170, 120], [220, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:${C.green}"/>`).join('')}
      ${T(270, 60, 'つなぐ', 'tx-s')}${drop(260, 130, 1.3)}
      ${cap('ぬれても ほどけにくい')}`,
  };
  F['tst-jis'] = {
    alt: 'トイレットペーパーは、みずの なかで ほぐれやすい ことが たいせつ。ほぐれないと トイレが つまる',
    svg: `${roll(70, 90, 36)}${A('M120 90H160')}<path d="M176 60h110v70a20 20 0 0 1 -20 20h-70a20 20 0 0 1 -20 -20z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${bits(230, 108, 10)}
      ${cap('みずで ほぐれる ことが だいじ')}`,
  };
  F['tst-test'] = {
    alt: 'ほぐれやすさの しけん。みず 300ミリリットルの ビーカーで、そこの かいてんしを 1ぷんに 600かい まわし、かみが ほぐれるまでの じかんを はかる',
    svg: `${cup(100, 100, `<rect x="88" y="122" width="24" height="6" rx="3" style="fill:#4a4a4a"/>${bits(100, 92, 9, 18)}`)}
      <path d="M78 74a26 10 0 1 0 44 0" style="fill:none;stroke:${C.blue};stroke-width:2.5"/>${A('M120 74l4 -6')}
      ${T(220, 70, 'みず 300ml', 'tx-s')}${T(220, 96, '1ぷんに 600かい', 'tx-s')}${clockF(220, 138)}
      ${cap('ほぐれるまでの じかんを はかる')}`,
  };
  F['tst-pipe'] = {
    alt: 'トイレの はいすいかんの まがった ところで、ほぐれない かみが たまって つまる',
    svg: `<path d="M40 40V110Q40 150 80 150H280" style="fill:none;stroke:${C.gray};stroke-width:30;stroke-linejoin:round"/><path d="M40 40V110Q40 150 80 150H280" style="fill:none;stroke:${C.waterL};stroke-width:22"/>
      ${[0, 1, 2].map(i => sheet(56 + i * 14, 132 - i * 4, 24, 26, '#ffffff', i * 20)).join('')}${ng(150, 100, 12)}
      ${cap('ほぐれないと つまる')}`,
  };
  F['tst-only'] = {
    alt: 'トイレに ながして よいのは、トイレットペーパーと、ながせるように つくった ものだけ。いちどに たくさん ながさない',
    svg: `<path d="M90 70h140l-14 70h-112z" style="fill:#ffffff;stroke:${C.gray};stroke-width:3"/><ellipse cx="160" cy="70" rx="70" ry="14" style="fill:${C.waterL};stroke:${C.gray};stroke-width:3"/>
      ${roll(52, 76, 22)}${ok(52, 40, 10)}${tbox(240, 110, 0.36)}${ng(276, 52, 10)}
      ${cap('ながすのは トイレットペーパーだけ')}`,
  };
  F['tst-look'] = {
    alt: 'コップに みずを いれ、ティッシュと トイレットペーパーの きれはしを いれて、おなじ かいすう かきまぜて くらべる',
    svg: `${cup(90, 100, sheet(74, 80, 32, 30, '#ffffff', 10))}${cup(230, 100, bits(230, 96, 9, 18))}
      <path d="M110 30L100 90" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/><path d="M250 30L240 90" style="stroke:${C.gray};stroke-width:5;stroke-linecap:round"/>
      ${T(90, 160, 'ティッシュ', 'tx-s')}${T(230, 160, 'トイレットペーパー', 'tx-s')}
      ${cap('どっちが ほどける？')}`,
  };

  // ---------- れきし（tsh-） ----------
  const hanky = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-30" width="60" height="60" rx="4" style="fill:#ffffff;stroke:${C.blue};stroke-width:3"/><path d="M-30 -18H30M-30 18H30M-18 -30V30M18 -30V30" style="stroke:${C.blue};stroke-width:1.5"/></g>`;
  const yearTag = (x, y, s) => { const w = s.length * 10 + 30; return `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="26" rx="13" style="fill:${C.pale}"/>${T(x, y + 2, s, 'tx-s')}`; };
  const mask = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="34" ry="40" style="fill:#7e8a6e"/><circle cx="-13" cy="-10" r="10" style="fill:${C.waterL};stroke:#4a4a4a;stroke-width:3"/><circle cx="13" cy="-10" r="10" style="fill:${C.waterL};stroke:#4a4a4a;stroke-width:3"/><rect x="-12" y="22" width="24" height="30" rx="6" style="fill:#5b6650"/></g>`;
  F['tsh-before'] = {
    alt: 'ティッシュの まえは、せいようでは ぬのの ハンカチ、にほんでは ちりがみで はなを かんで いた',
    svg: `${hanky(90, 90, 1.2)}${T(90, 160, 'ぬのの ハンカチ', 'tx-s')}
      ${[0, 1, 2].map(i => `<rect x="${196 + i * 4}" y="${60 + i * 4}" width="70" height="56" style="fill:#e9e3d2;stroke:${C.gray};stroke-width:1.2"/>`).join('')}${T(236, 160, 'ちりがみ', 'tx-s')}
      ${cap('ティッシュの まえ')}`,
  };
  F['tsh-1914'] = {
    alt: '1914ねん、マーラーと キンバリーが ヨーロッパの こうじょうで、しわを よせた しょくぶつの せんいの わた を みつけた',
    svg: `${yearTag(60, 40, '1914')}${adult(90, 70, 0.8)}${adult(140, 70, 0.8, { shirt: C.blue })}
      <rect x="190" y="80" width="100" height="60" rx="8" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>${crepe(198, 96, 84, 3, 6)}${crepe(198, 110, 84, 3, 6)}${crepe(198, 124, 84, 3, 6)}
      ${cap('しわの ある かみわた')}`,
  };
  F['tsh-war'] = {
    alt: 'せんそうで めんが たりなく なり、かみわたを けがの てあてと ガスマスクの フィルターに つかった',
    svg: `${yearTag(80, 36, '1914〜1918')}${mask(110, 104)}${A('M150 104H186')}
      <rect x="196" y="80" width="90" height="50" rx="8" style="fill:#ffffff;stroke:${EDGE};stroke-width:2"/>${crepe(204, 96, 74, 3, 6)}${crepe(204, 112, 74, 3, 6)}${T(241, 150, 'フィルター', 'tx-s')}
      ${cap('ガスマスクの フィルターに')}`,
  };
  F['tsh-1924'] = {
    alt: '1924ねん、やわらかい かみに して「クリネックス」として うりだした',
    svg: `${yearTag(60, 36, '1924')}${tbox(70, 130, 0.9, { pop: false, label: 'Kleenex' })}
      ${cap('やわらかい かみの はこ')}`,
  };
  F['tsh-cream'] = {
    alt: 'さいしょは、かおに ぬった クリームを ふきとる 「けしょうおとし」の かみ として うられた',
    svg: `<circle cx="120" cy="96" r="44" style="fill:${C.skin}"/><circle cx="104" cy="88" r="4" class="coal"/><circle cx="136" cy="88" r="4" class="coal"/>
      <ellipse cx="146" cy="110" rx="16" ry="10" style="fill:#ffffff"/>${sheet(170, 86, 50, 44, '#ffffff', 10)}
      <rect x="250" y="80" width="34" height="40" rx="6" style="fill:${C.pink}"/>${T(267, 140, 'クリーム', 'tx-s')}
      ${cap('さいしょは けしょうおとし')}`,
  };
  F['tsh-popup'] = {
    alt: '1929ねん、かみを かみあわせて おりたたみ、1まい ひくと つぎが でる はこが できた',
    svg: `${yearTag(60, 36, '1929')}${tbox(80, 112, 0.9)}
      ${cap('つぎが でる はこ')}`,
  };
  F['tsh-1930'] = {
    alt: '1930ねん、「すてられる ハンカチ」と して うりだすと、うりあげが 2ばいに なった',
    svg: `${yearTag(60, 36, '1930')}${face(110, 100, 1.4, { eyes: 'closed', mouth: 'flat' })}${sheet(128, 92, 40, 40, '#ffffff', -10)}
      ${bar(190, 84, 40, 22, C.gray, '', '')}${bar(190, 116, 80, 22, C.green, '', '')}${T(230, 70, 'うりあげ', 'tx-s')}${T(236, 160, '2ばいに', 'tx-s')}
      ${cap('はなを かむ かみに')}`,
  };
  F['tsh-1964'] = {
    alt: '1964ねん、にほんで ティッシュが「こうきゅう けしょうし」として 1はこ 80〜100えんで うりだされた',
    svg: `${yearTag(60, 36, '1964')}${tbox(30, 130, 0.8)}<circle cx="262" cy="100" r="34" style="fill:${C.pale}"/>${T(262, 98, '80〜100', 'tx-s')}${T(262, 118, 'えん', 'tx-s')}
      ${cap('にほんでは こうきゅうな かみ')}`,
  };
  F['tsh-1971'] = {
    alt: '1971ねんに、とりだしぐちに とうめいな フィルムの まどが ついた はこが でた',
    svg: `${yearTag(60, 36, '1971')}<g transform="translate(70 130)"><path d="M0 0L30 -22H190L160 0Z" style="fill:#dfe9dc;stroke:${C.gray};stroke-width:1.5"/><rect x="0" y="0" width="160" height="40" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:1.5"/><path d="M160 0L190 -22V18L160 40Z" style="fill:#bcd1c4;stroke:${C.gray};stroke-width:1.5"/><ellipse cx="95" cy="-11" rx="60" ry="8" style="fill:rgba(205,226,232,.8);stroke:${C.blue};stroke-width:1.5"/><path d="M60 -11H130" style="stroke:#4a4a4a;stroke-width:2.5"/></g>
      ${T(250, 60, 'とうめいな まど', 'tx-s')}
      ${cap('とりだしぐちに まど')}`,
  };
  F['tsh-table'] = {
    alt: 'ティッシュの れきし。1914ねん かみわた、せんそうで フィルター、1924ねん クリネックス、1929ねん つぎが でる はこ、1964ねん にほんへ',
    svg: `<path d="M24 100H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '1914', 'わた'], [100, '1918', 'マスク'], [160, '1924', 'はこ'], [220, '1929', 'つぎが でる'], [282, '1964', 'にほん']].map(([x, y, l], i) => `<circle cx="${x}" cy="100" r="7" style="fill:${[C.brown, C.gray, C.green, C.blue, C.red][i]}"/>${T(x, 78, y, 'tx-s')}${T(x, i % 2 ? 150 : 126, l, 'tx-s')}`).join('')}
      ${cap('すこしずつ いまの かたちに')}`,
  };
  F['tsh-look'] = {
    alt: 'おうちの ティッシュの はこで、かいしゃの なまえと、とりだしぐちに フィルムが あるかを みる',
    svg: `${tbox(70, 116, 0.9, { pop: false, label: '？' })}<circle cx="155" cy="106" r="26" style="fill:none;stroke:${C.gray};stroke-width:2.5"/>
      ${cap('フィルムは ある？')}`,
  };

  // ---------- ことば（tsw-） ----------
  const loom = (x, y, w = 120, h = 90) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#fff7e6"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${x + 10 + i * (w - 20) / 6} ${y + 6}V${y + h - 6}" style="stroke:${C.blue};stroke-width:3"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<path d="M${x + 6} ${y + 14 + i * (h - 28) / 4}H${x + w - 6}" style="stroke:${C.orange};stroke-width:3;stroke-dasharray:${(w - 20) / 12} ${(w - 20) / 12};stroke-dashoffset:${i % 2 ? (w - 20) / 12 : 0}"/>`).join('')}`;
  F['tsw-weave'] = {
    alt: 'tissue は、フランスごの tissu「おられた もの」、ラテンごの texere「おる」から きた',
    svg: `${loom(30, 40)}${A('M162 86H190')}${T(240, 70, 'texere', 'tx')}${T(240, 94, '「おる」', 'tx-s')}${T(240, 130, 'tissue', 'tx-b')}
      ${cap('もとは「おった もの」')}`,
  };
  F['tsw-cloth'] = {
    alt: 'はじめは、きぬや きんや ぎんの いとで おった、ぜいたくな ぬのの こと',
    svg: `<rect x="60" y="50" width="200" height="90" rx="6" style="fill:${C.purple}"/>${[0, 1, 2, 3].map(i => `<path d="M60 ${66 + i * 20}H260" style="stroke:${C.yellow};stroke-width:3"/>`).join('')}${[0, 1, 2, 3, 4].map(i => star(80 + i * 40, 96, 6, '#e9e3d2')).join('')}
      ${cap('きんや ぎんの いとの ぬの')}`,
  };
  F['tsw-paper'] = {
    alt: 'きぬの ぬのを たたむ とき、あいだに うすい かみを はさんで まもった。これが tissue-paper',
    svg: `${[0, 1, 2].map(i => `<rect x="${70}" y="${60 + i * 26}" width="180" height="16" rx="3" style="fill:${C.pink}"/><rect x="66" y="${76 + i * 26}" width="188" height="8" style="fill:#ffffff;stroke:${EDGE};stroke-width:1"/>`).join('')}
      ${T(276, 90, 'かみ', 'tx-s', 'start')}${T(30, 76, 'きぬ', 'tx-s')}
      ${cap('きぬの あいだに はさむ かみ')}`,
  };
  F['tsw-text'] = {
    alt: 'text（テキスト、ぶんしょう）も、おなじ texere「おる」から きた ことば',
    svg: `${T(160, 40, 'texere「おる」', 'tx')}${A('M140 54L90 90')}${A('M180 54L230 90')}
      ${T(80, 120, 'tissue', 'tx-b')}${T(80, 146, 'ティシュー', 'tx-s')}${T(240, 120, 'text', 'tx-b')}${T(240, 146, 'テキスト', 'tx-s')}
      ${cap('おなじ ねっこの ことば')}`,
  };
  F['tsw-body'] = {
    alt: 'からだの「そしき」も、えいごで tissue と いう',
    svg: `${Array.from({ length: 15 }, (_, i) => `<ellipse cx="${80 + (i % 5) * 40 + (Math.floor(i / 5) % 2) * 20}" cy="${70 + Math.floor(i / 5) * 34}" rx="20" ry="15" style="fill:${C.pink};stroke:#c9634e;stroke-width:1.5"/><circle cx="${80 + (i % 5) * 40 + (Math.floor(i / 5) % 2) * 20}" cy="${70 + Math.floor(i / 5) * 34}" r="4" style="fill:#c9634e"/>`).join('')}
      ${cap('そしき＝tissue')}`,
  };
  F['tsw-kleenex'] = {
    alt: 'クリネックスの なまえは、Kleen（きれいに する）と、なかまの しょうひん コテックスの ex',
    svg: `${T(80, 96, 'Kleen', 'tx-b')}${T(80, 124, 'きれいに', 'tx-s')}${T(150, 96, '＋', 'tx-b')}${T(230, 96, 'ex', 'tx-b')}${T(230, 124, 'コテックスの なかま', 'tx-s')}
      ${cap('Kleenex の なまえ')}`,
  };
  F['tsw-name'] = {
    alt: 'しょうひんの なまえは「ティシュー」が おおい。ふだんは「ティッシュ」と よぶ',
    svg: `${tbox(40, 124, 0.7, { pop: false, label: 'ティシュー' })}${say(190, 60, 110, 44, 'ティッシュ', 230, 130)}
      ${cap('ティシュー と ティッシュ')}`,
  };
  F['tsw-look'] = {
    alt: 'はこと ポケットティッシュの ふくろで、どの かきかたか くらべる',
    svg: `${tbox(30, 130, 0.7, { pop: false, label: '？' })}<rect x="200" y="70" width="90" height="60" rx="10" style="fill:#e8eef0;stroke:${C.gray};stroke-width:2"/><path d="M220 100H270" style="stroke:#4a4a4a;stroke-width:2"/>${T(245, 150, '？', 'tx')}
      ${cap('どう かいて ある？')}`,
  };

  // ---------- つぎの いちまい（tsp-） ----------
  F['tsp-fold'] = {
    alt: 'よこから みた ところ。あかい かみの おりめの あいだに あおい かみの はし、あおの あいだに きいろの はしが はいって いる',
    svg: `${zfold()}${T(160, 60, 'よこから みた ところ', 'tx-s')}${T(36, Ly(1) + 4, 'あか', 'tx-s')}${T(298, Ly(2) + 6, 'あお', 'tx-s')}${T(36, Ly(4) + 4, 'きいろ', 'tx-s')}
      ${cap('はしが こうごに はさまる')}`,
  };
  F['tsp-friction'] = {
    alt: 'あかを ひきあげると、かさなった ところが こすれて、あおの まえの はしも いっしょに ひきあげられる',
    svg: `${inter('pull')}${slot()}${A('M190 50V20')}${T(200, 30, 'ひく', 'tx-s', 'start')}
      <circle cx="156" cy="80" r="16" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>${T(80, 50, 'こすれる', 'tx-s')}
      ${cap('こすれて あおも あがる')}`,
  };
  F['tsp-stop'] = {
    alt: 'あかが ぬけると、あおは せまい とりだしぐちに しめつけられて とまり、うえの ぶぶんだけ そとに のこる',
    svg: `${inter('stop')}${slot()}
      ${T(220, 44, 'あおが まつ', 'tx-s')}
      ${cap('でぐちで とまる')}`,
  };
  F['tsp-slot'] = {
    alt: 'とりだしぐちは、ゆびが はいるほど ひろく、かみを しめつけるほど せまく つくる',
    svg: `<rect x="40" y="70" width="240" height="60" rx="6" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:2"/><ellipse cx="160" cy="100" rx="70" ry="10" style="fill:#7f8f87"/>
      <path d="M90 100H230" style="stroke:${C.orange};stroke-width:2;stroke-dasharray:4 4"/>${T(160, 56, 'ゆびが はいる ひろさ', 'tx-s')}${T(160, 152, 'かみを しめつける せまさ', 'tx-s')}
      ${cap('ひろさと せまさの つりあい')}`,
  };
  F['tsp-fall'] = {
    alt: 'つぎの かみが とりだしぐちから なかに おちて しまう ことが ある。はこが たかい ときや、なかみが すくない ときに おきやすい',
    svg: `<rect x="90" y="40" width="140" height="130" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:2"/><path d="M130 40H190" style="stroke:#7f8f87;stroke-width:6"/>
      <rect x="100" y="146" width="120" height="18" style="fill:#ffffff;stroke:${EDGE};stroke-width:1.5"/><path d="M160 146Q150 100 168 60" style="fill:none;stroke:${BLUE};stroke-width:5"/>${A('M190 70V110')}
      ${T(270, 80, 'おちる', 'tx-s')}
      ${cap('なかみが へると おちやすい')}`,
  };
  F['tsp-s-cut'] = {
    alt: 'はこの うらの エスじの きりこみを なかへ おしこむと、かみが したから もちあがる',
    svg: `<rect x="40" y="50" width="120" height="100" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:2"/><path d="M80 120q10 -20 20 0t20 0" style="fill:none;stroke:#4a4a4a;stroke-width:3"/>${T(100, 168, 'はこの うら', 'tx-s')}
      <rect x="200" y="50" width="90" height="100" style="fill:#cfe0d6;stroke:${C.gray};stroke-width:2"/><rect x="206" y="96" width="78" height="18" style="fill:#ffffff;stroke:${EDGE}"/><path d="M230 150L245 116L260 150" style="fill:#bcd1c4;stroke:${C.gray};stroke-width:2"/>${A('M245 176V156')}
      ${cap('うらを おすと もちあがる')}`,
  };

  // ---------- しっとり（tsl-） ----------
  const glyc = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.pink}"/>`;
  F['tissue-lotion'] = {
    alt: 'しっとり ティッシュは、ふつうの ティッシュより つるっと している',
    svg: `${tbox(30, 126, 0.7)}${tbox(180, 126, 0.7, { top: '#e8dff3', side: '#dcd1ee' })}${T(86, 188, 'ふつう', 'tx-s')}${T(236, 188, 'しっとり', 'tx-s')}`,
  };
  F['tsl-notwet'] = {
    alt: 'しっとり ティッシュは ぬれて いない。グリセリンと いう ほしつせいぶんで、かみの なかの みずを おおく して いる',
    svg: `${sheet(50, 50, 90, 90)}${[[70, 70], [110, 80], [80, 110], [120, 120], [95, 95]].map(([x, y]) => glyc(x, y)).join('')}${T(95, 160, 'しっとり', 'tx-s')}
      ${sheet(180, 50, 90, 90, '#d6e8ef')}${[0, 1, 2].map(i => drop(205 + i * 22, 96, 0.9)).join('')}${T(225, 160, 'ウエット', 'tx-s')}
      ${cap('ぬれては いない')}`,
  };
  F['tsl-catch'] = {
    alt: 'ほしつせいぶんが、くうきの なかの みずを つかまえて、しっとり させる',
    svg: `${sheet(80, 90, 160, 70)}${[[110, 120], [150, 130], [190, 118], [220, 140]].map(([x, y]) => glyc(x, y, 6)).join('')}
      ${[[110, 50], [160, 40], [210, 56]].map(([x, y]) => drop(x, y, 0.9)).join('')}${A('M110 62L110 106')}${A('M160 52L152 116')}${A('M210 68L190 106')}
      ${cap('くうきの みずを つかまえる')}`,
  };
  F['tsl-friction'] = {
    alt: 'しっとり した かみは、はなを かむ ときの はだとの こすれを へらす',
    svg: `<ellipse cx="80" cy="100" rx="36" ry="46" style="fill:${C.skin}"/><path d="M110 90q20 10 0 24" style="fill:${C.skinD}"/>${sheet(130, 70, 60, 70, '#f6eefb', 0)}
      ${T(250, 80, 'つるっ', 'tx-b')}${T(250, 120, 'いたく', 'tx-s')}${T(250, 140, 'なりにくい', 'tx-s')}
      ${cap('こすれが へる')}`,
  };
  F['tsl-sweet'] = {
    alt: 'すこし あまいのは グリセリンの あじ。でも くちに いれると のどに つまるので いれない',
    svg: `${face(110, 96, 2, { mouth: 'flat' })}${sheet(160, 90, 40, 40, '#f6eefb', 10)}${ng(180, 110, 26)}
      ${T(260, 80, 'くちに', 'tx-s')}${T(260, 100, 'いれない', 'tx-s')}
      ${cap('くちには いれない')}`,
  };
  F['tsl-coat'] = {
    alt: '2まい かさねた かみの おもてと うらに ほしつの えきを ぬり、ロールの まま おいて しみこませる',
    svg: `<path d="M20 100H200" style="stroke:${EDGE};stroke-width:7"/>${roll(70, 60, 16, C.pink)}${roll(70, 140, 16, C.pink)}${roll(250, 100, 40)}
      ${[0, 1, 2].map(i => glyc(110 + i * 26, 100, 3)).join('')}${T(250, 160, 'しばらく おく', 'tx-s')}
      ${cap('ぬって、しみこませる')}`,
  };
  F['tsl-dry'] = {
    alt: 'かわいて しまったら、おふろばの ような しっけの おおい ところに おくと、しっとりかんが もどる',
    svg: `${tbox(30, 130, 0.7, { top: '#e8dff3', side: '#dcd1ee' })}${A('M180 110H210')}
      <path d="M220 130h80v-20h-80z" style="fill:${C.waterL};stroke:${C.gray};stroke-width:2"/>${[0, 1, 2].map(i => `<path d="M${236 + i * 22} 100q-6 -10 0 -20t0 -20" style="fill:none;stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${T(260, 160, 'おふろば', 'tx-s')}
      ${cap('しっけで もどる')}`,
  };
  F['tsl-look'] = {
    alt: 'ふつうの ティッシュと しっとり ティッシュを、てのこうに あてて さわりくらべる',
    svg: `<path d="M60 130q-10 -60 30 -80h120q30 20 20 80z" style="fill:${C.skin};stroke:${C.skinD};stroke-width:2"/>
      ${sheet(80, 56, 50, 50)}${sheet(160, 56, 50, 50, '#f6eefb')}${T(105, 156, 'ふつう', 'tx-s')}${T(185, 156, 'しっとり', 'tx-s')}
      ${cap('さわって くらべよう')}`,
  };
})();
