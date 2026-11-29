// ハトは あるく とき、どうして くびを ふるの？:
// あたまは うしろへ もどらない → とまる（ホールド）と つきだす（スラスト）→ あしを つく たびに とまる
// → とまると けしきが ぶれない → ランニングマシンでは ふらない・てで はこぶと ふる → はやく はしると とまらない → ふる とり・ふらない とり。
// 色の約束：ハト＝はいいろ、あたまの うごき＝あか、からだの うごき＝あおの てんせん、じめん＝うすい ちゃいろ、みず＝みずいろ、ひと＝みどり。1まいに ひとつの こと。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const C = {
    sky: '#cde2e8', body: '#9aa3ad', bodyD: '#7d8894', wing: '#b4bcc4', bar: '#4f5862', neck: '#5f9a82', neck2: '#8f83bf',
    eye: '#e09d62', cere: '#fffdf8', beak: '#5f6a75', leg: '#c9634e', ground: '#e6dcc0', groundD: '#c9b98f',
    water: '#a9cbd8', waterD: '#6a98bd', skin: '#f3d9c2', hair: '#4a3b30', coat: '#2e8a63',
    red: '#c9634e', green: '#2e8a63', blue: '#6a98bd', orange: '#e09d62', purple: '#8f83bf', yellow: '#e5b844', brown: '#b0835a',
    fence: '#b0835a', tree: '#2e8a63', trunk: '#8a6340', belt: '#5b5a52',
  };
  const ln = 'class="ln thin" vector-effect="non-scaling-stroke"';
  const panel = (x, y, w, h, fill = '#ffffff', o = 0.55) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${fill}" opacity="${o}"/><rect class="ln thin s-soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  const A = (d, c = '#5b5a52', w = 2.4) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-end:url(#ah)"/>`;
  const A2 = (d, c = '#5b5a52', w = 2.4) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;marker-start:url(#ah);marker-end:url(#ah)"/>`;
  const dash = (d, c = '#8a9296', w = 1.4) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-dasharray:3 4"/>`;
  const ring = (x, y, r, c = C.red) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${c};stroke-width:2.4;stroke-dasharray:5 4"/>`;
  const ok = (x, y, r = 10) => `<circle class="green" cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r / 2} ${y}l${r / 3} ${r / 3}l${r / 1.6} -${r / 1.6}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/>`;
  const ng = (x, y, r = 10) => `<circle class="red" cx="${x}" cy="${y}" r="${r}"/><path class="ln" style="stroke:#fff" d="M${x - r / 2.4} ${y - r / 2.4}l${r / 1.2} ${r / 1.2}M${x + r / 2.4} ${y - r / 2.4}l-${r / 1.2} ${r / 1.2}"/>`;
  const groundR = (x, y, w, h = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${C.ground}"/><path d="M${x} ${y}h${w}" style="stroke:${C.groundD};stroke-width:1.6"/>`;

  // ハト（よこむき。dir=1 で みぎむき）。x,y は からだの まんなか。
  // hx：くびの のび（0＝あたまを ひいた、1＝まえへ のばした）。step：あしの ひらき（0＝そろう、1＝まえあしを だす）
  // fly：とぶ（はねを あげる・あしを たたむ）。headX(x,s,dir,hx) で あたまの まんなかの x が わかる。
  const HX = (hx) => 20 + 28 * hx;
  const headX = (x, s, dir, hx) => x + dir * s * HX(hx);
  const pigeon = (x, y, s = 1, dir = 1, o = {}) => {
    const { hx = 0.5, step = 0, fly = false, still = false } = o;
    const h = HX(hx);
    const bodyP = 'M-34 6Q-30 -16 0 -18Q22 -20 30 -10Q36 4 22 16Q0 26 -26 16Q-36 12 -34 6Z';
    const f1 = 0 - 12 * step, f2 = 16 + 12 * step;
    const legs = fly
      ? `<path d="M0 18L-14 24M10 16L-6 24" style="fill:none;stroke:${C.leg};stroke-width:2.6;stroke-linecap:round"/>`
      : `<path d="M2 18L${f1} 34M14 16L${f2} 34M${f1 - 6} 34h10M${f2 - 4} 34h10" style="fill:none;stroke:${C.leg};stroke-width:2.6;stroke-linecap:round"/>`;
    const wing = fly
      ? `<path d="M-20 -6Q-30 -56 -2 -74Q4 -40 12 -10Z" style="fill:${C.wing}"/><path ${ln} d="M-20 -6Q-30 -56 -2 -74Q4 -40 12 -10Z"/>`
      : `<path d="M-30 2Q-16 -14 10 -10Q20 4 8 12Q-12 18 -30 8Z" style="fill:${C.wing}"/><path ${ln} d="M-30 2Q-16 -14 10 -10Q20 4 8 12Q-12 18 -30 8Z"/>
         <path d="M-14 -4L-6 8M-4 -6L4 8" style="stroke:${C.bar};stroke-width:3;stroke-linecap:round"/>`;
    const neckP = `M14 -12L${h - 9} -33L${h + 7} -28L32 -6Z`;
    const mark = still ? `<circle cx="${h}" cy="-36" r="15" style="fill:none;stroke:${C.red};stroke-width:2"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
      ${legs}
      <path d="M-30 2L-62 12L-60 22L-26 14Z" style="fill:${C.bodyD}"/><path ${ln} d="M-30 2L-62 12L-60 22L-26 14Z"/>
      <path d="${bodyP}" style="fill:${C.body}"/><path ${ln} d="${bodyP}"/>
      <path d="${neckP}" style="fill:${C.neck}"/><path d="M${h - 6} -30L${h + 6} -27L${h + 2} -20L${h - 10} -24Z" style="fill:${C.neck2}" opacity="0.8"/>
      ${wing}
      <circle cx="${h}" cy="-36" r="10.5" style="fill:${C.body}"/><circle ${ln} cx="${h}" cy="-36" r="10.5"/>
      <path d="M${h + 9} -38L${h + 21} -34L${h + 9} -32Z" style="fill:${C.beak}"/>
      <ellipse cx="${h + 10.5}" cy="-38" rx="3.8" ry="2.6" style="fill:${C.cere}"/><ellipse ${ln} cx="${h + 10.5}" cy="-38" rx="3.8" ry="2.6"/>
      <circle cx="${h + 3}" cy="-38" r="3.2" style="fill:${C.eye}"/><circle cx="${h + 3.6}" cy="-38" r="1.4" class="coal"/>${mark}
    </g>`;
  };
  // ひと（こども）。dir=1 で みぎむき
  const kid = (x, y, dir = 1, s = 1) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
    <path d="M-12 18Q-15 44 -10 54H10Q15 44 12 18Q0 12 -12 18Z" style="fill:${C.coat}"/><path ${ln} d="M-12 18Q-15 44 -10 54H10Q15 44 12 18Q0 12 -12 18Z"/>
    <path d="M-6 54v14M6 54v14" style="stroke:#5b5a52;stroke-width:4;stroke-linecap:round"/>
    <circle cx="0" cy="0" r="13" style="fill:${C.skin}"/><circle ${ln} cx="0" cy="0" r="13"/>
    <path d="M-13 -2Q-14 -16 0 -16Q12 -16 13 -5Q3 -10 -4 -7Q-8 -2 -13 -2Z" style="fill:${C.hair}"/>
    <circle cx="6" cy="-1" r="1.7" class="coal"/><path d="M5 6q3 2 5 -1" style="fill:none;stroke:#b36a5e;stroke-width:1.4"/></g>`;
  const adult = (x, y, dir = 1, s = 1) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">
    <path d="M-14 20Q-18 58 -12 72H12Q18 58 14 20Q0 13 -14 20Z" style="fill:${C.blue}"/><path ${ln} d="M-14 20Q-18 58 -12 72H12Q18 58 14 20Q0 13 -14 20Z"/>
    <path d="M-7 72v18M7 72v18" style="stroke:#5b5a52;stroke-width:4.4;stroke-linecap:round"/>
    <circle cx="0" cy="0" r="14" style="fill:${C.skin}"/><circle ${ln} cx="0" cy="0" r="14"/>
    <path d="M-14 -3Q-14 -18 0 -18Q14 -18 14 -3Q6 -12 -14 -3Z" style="fill:${C.hair}"/>
    <circle cx="7" cy="-3" r="1.8" class="coal"/></g>`;
  // ほかの とり（みぎむき）。x,y は からだの まんなか
  const chicken = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-4 16L-6 32M8 16L10 32M-12 32h10M4 32h10" style="fill:none;stroke:${C.yellow};stroke-width:2.6;stroke-linecap:round"/>
    <path d="M-30 -10Q-40 -34 -22 -30Q-28 -16 -20 -8Z" style="fill:${C.brown}"/>
    <ellipse cx="0" cy="2" rx="28" ry="18" style="fill:#fffdf8"/><ellipse ${ln} cx="0" cy="2" rx="28" ry="18"/>
    <path d="M14 -8Q16 -26 22 -30L32 -24Q30 -10 24 0Z" style="fill:#fffdf8"/><path ${ln} d="M14 -8Q16 -26 22 -30L32 -24Q30 -10 24 0Z"/>
    <circle cx="26" cy="-30" r="9" style="fill:#fffdf8"/><circle ${ln} cx="26" cy="-30" r="9"/>
    <path d="M20 -38q2 -8 5 -2q3 -8 5 -1q4 -5 4 3Z" class="red"/><path d="M28 -22q3 6 0 9q-3 -4 0 -9Z" class="red"/>
    <path d="M34 -31L41 -28L34 -26Z" style="fill:${C.yellow}"/><circle cx="29" cy="-31" r="1.6" class="coal"/></g>`;
  const heron = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-2 10L-4 46M6 10L10 46M-10 46h10M4 46h10" style="fill:none;stroke:${C.yellow};stroke-width:2.2;stroke-linecap:round"/>
    <path d="M-30 -2Q-20 -16 6 -12Q16 -4 8 8Q-10 14 -30 -2Z" style="fill:#c7ccd2"/><path ${ln} d="M-30 -2Q-20 -16 6 -12Q16 -4 8 8Q-10 14 -30 -2Z"/>
    <path d="M4 -10Q18 -20 8 -34Q2 -46 14 -52" style="fill:none;stroke:#e9ecef;stroke-width:7;stroke-linecap:round"/>
    <path d="M4 -10Q18 -20 8 -34Q2 -46 14 -52" style="fill:none;stroke:#8a9296;stroke-width:1"/>
    <circle cx="16" cy="-53" r="6" style="fill:#e9ecef"/><circle ${ln} cx="16" cy="-53" r="6"/>
    <path d="M21 -54L40 -51L21 -50Z" style="fill:${C.yellow}"/><circle cx="17" cy="-54" r="1.4" class="coal"/>
    <path d="M12 -56L0 -58" style="stroke:#3c4a5c;stroke-width:2;stroke-linecap:round"/></g>`;
  const water = (x, y, w, h = 20) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${C.water}"/><path d="M${x} ${y}h${w}" style="stroke:${C.waterD};stroke-width:1.6"/>`;
  const coot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-26 0Q-24 -16 0 -16Q20 -16 22 0Z" style="fill:#3c4248"/><path ${ln} d="M-26 0Q-24 -16 0 -16Q20 -16 22 0Z"/>
    <path d="M10 -12Q12 -24 18 -28L26 -24Q22 -14 20 -6Z" style="fill:#3c4248"/>
    <circle cx="22" cy="-28" r="8" style="fill:#3c4248"/>
    <path d="M27 -34Q32 -30 30 -26L36 -25L29 -22Z" style="fill:#fffdf8"/><circle cx="24" cy="-30" r="1.6" class="red"/></g>`;
  const duck = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-28 0Q-30 -18 -2 -16Q22 -16 24 0Z" style="fill:#b9a58c"/><path ${ln} d="M-28 0Q-30 -18 -2 -16Q22 -16 24 0Z"/>
    <path d="M-10 -12Q4 -18 12 -10" style="fill:none;stroke:${C.blue};stroke-width:4;stroke-linecap:round"/>
    <path d="M12 -12Q12 -22 18 -26L26 -22Q22 -14 22 -6Z" style="fill:${C.green}"/>
    <circle cx="20" cy="-28" r="8" style="fill:${C.green}"/><path d="M26 -30Q36 -30 38 -26Q32 -24 26 -25Z" style="fill:${C.yellow}"/>
    <path d="M12 -18h12" style="stroke:#fffdf8;stroke-width:2"/><circle cx="22" cy="-30" r="1.5" class="coal"/></g>`;
  const swan = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 0Q-34 -22 -4 -18Q18 -16 22 0Z" style="fill:#fffdf8"/><path ${ln} d="M-30 0Q-34 -22 -4 -18Q18 -16 22 0Z"/>
    <path d="M10 -14Q22 -30 12 -44Q8 -56 20 -58" style="fill:none;stroke:#fffdf8;stroke-width:7;stroke-linecap:round"/>
    <path d="M10 -14Q22 -30 12 -44Q8 -56 20 -58" style="fill:none;stroke:#8a9296;stroke-width:1"/>
    <path d="M22 -60L34 -55L22 -54Z" style="fill:${C.orange}"/><circle cx="21" cy="-59" r="1.4" class="coal"/></g>`;
  const fence = (x, y, n, gap = 26, h = 44) => {
    let s = `<path d="M${x - 6} ${y - h + 10}h${(n - 1) * gap + 12}M${x - 6} ${y - 14}h${(n - 1) * gap + 12}" style="stroke:${C.fence};stroke-width:3"/>`;
    for (let i = 0; i < n; i++) s += `<rect x="${x + i * gap - 3}" y="${y - h}" width="6" height="${h}" style="fill:${C.fence}"/>`;
    return s;
  };
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-30" width="8" height="30" style="fill:${C.trunk}"/><circle cx="0" cy="-44" r="20" style="fill:${C.tree}"/></g>`;
  const foot = (x, y, c = C.leg) => `<path d="M${x} ${y}l-6 -7M${x} ${y}l0 -9M${x} ${y}l6 -7M${x} ${y}l0 4" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round"/>`;
  const dot = (x, y, r = 5, c = C.red) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c}"/>`;

  // いちばん うえ：あるく ハトと「くびを ふって いる？」
  F['bird-pigeon-head-bob'] = {
    alt: 'こうえんを あるく ハト。あるく たびに くびを ククッ ククッと まえと うしろに ふって いるように みえる',
    box: '0 0 320 180',
    svg: `${panel(4, 4, 312, 172, C.sky, 0.35)}
      ${groundR(4, 140, 312, 36)}
      ${pigeon(150, 106, 1, 1, { hx: 0.6, step: 0.6 })}
      ${A2(`M${headX(150, 1, 1, 0) - 2} 52H${headX(150, 1, 1, 1) + 6}`, C.red)}
      ${T(196, 40, 'ククッ ククッ', 'tx', 'start')}
      ${T(60, 40, 'くびを', 'tx')}${T(60, 58, 'ふって いる？', 'tx')}`,
  };

  // くびは うしろへ もどらない（3つの こまを じめんの めじるしで くらべる）
  const ill = (() => {
    const s = 0.62, x0 = 64;
    const rows = [
      { y: 76, bx: x0, hx: 1, t1: '① あたまを まえへ', t2: '' },
      { y: 146, bx: x0 + 28 * s, hx: 0, t1: '② あたまは そのまま', t2: 'からだが おいつく' },
      { y: 216, bx: x0 + 28 * s, hx: 1, t1: '③ また まえへ', t2: '' },
    ];
    const hA = headX(x0, s, 1, 1), hC = headX(x0 + 28 * s, s, 1, 1);
    let out = '';
    rows.forEach((r) => {
      out += `${groundR(10, r.y + 22, 300, 6)}${pigeon(r.bx, r.y, s, 1, { hx: r.hx, step: r.hx > 0.5 ? 0.6 : 0, still: r.hx < 0.5 })}`;
      out += T(176, r.y - 12, r.t1, 'tx-s', 'start') + (r.t2 ? T(190, r.y + 6, r.t2, 'tx-s', 'start') : '');
    });
    out += dash(`M${hA} 34V170`, C.red, 1.8) + dash(`M${hC} 172V236`, C.red, 1.8);
    out += A(`M${hA + 2} 196H${hC - 4}`, C.red, 2);
    return out;
  })();
  F['phb-illusion'] = {
    alt: 'じめんを めじるしに して、ハトの 3つの こまを くらべる。①あたまを まえへ だす。②あたまは おなじ ばしょに とまった まま、からだが あるいて おいつく。③また あたまを まえへ だす。あたまは うしろへは もどらない',
    box: '0 0 320 266',
    svg: `${panel(4, 4, 312, 258, '#ffffff', 0.5)}
      ${T(160, 24, 'じめんから みた あたまの ばしょ', 'tx')}
      ${ill}
      ${T(160, 256, 'あたまは うしろへ もどらない', 'tx')}`,
  };

  // とまる（ホールド）と つきだす（スラスト）の グラフ
  const stair = (() => {
    let d = 'M40 160', x = 40, y = 160;
    while (x + 52 <= 300) { d += 'h38l14 -24'; x += 52; y -= 24; }
    return d;
  })();
  F['phb-hold-thrust'] = {
    alt: 'じかんと、まえへ すすんだ ながさの グラフ。からだは まっすぐ すこしずつ すすむ。あたまは かいだんの ように、たいらな ところ（とまる）と、きゅうに あがる ところ（つきだす）を くり返す',
    box: '0 0 320 230',
    svg: `${panel(4, 4, 312, 222, '#ffffff', 0.5)}
      <path d="M40 196H304M40 196V44" style="stroke:#5b5a52;stroke-width:1.6;fill:none"/>
      ${T(300, 214, 'じかん →', 'tx-s', 'end')}${T(46, 34, '↑ まえへ すすんだ ながさ', 'tx-s', 'start')}
      <path d="M40 186L300 66" style="fill:none;stroke:${C.blue};stroke-width:2.4;stroke-dasharray:6 5"/>
      <path d="${stair}" style="fill:none;stroke:${C.red};stroke-width:3;stroke-linejoin:round"/>
      ${dash('M110 132L96 104', '#5b5a52')}${T(96, 96, 'とまる', 'tx-s')}
      ${dash('M192 98L222 120', '#5b5a52')}${T(226, 128, 'つきだす', 'tx-s', 'start')}
      <path d="M226 176h18" style="stroke:${C.red};stroke-width:3"/>${T(250, 180, 'あたま', 'tx-s', 'start')}
      <path d="M226 158h18" style="stroke:${C.blue};stroke-width:2.4;stroke-dasharray:6 5"/>${T(250, 162, 'からだ', 'tx-s', 'start')}`,
  };

  // からだから みると・じめんから みると
  F['phb-two-views'] = {
    alt: 'おなじ うごきを 2とおりに みる。からだを めじるしに すると、あたまは まえと うしろに いったり きたり する。じめんを めじるしに すると、あたまは まえへ すすむか、とまるか だけ',
    box: '0 0 320 190',
    svg: `${panel(4, 4, 152, 182, C.sky, 0.3)}${panel(164, 4, 152, 182, '#ffffff', 0.5)}
      ${T(80, 26, 'からだから みると', 'tx')}${T(240, 26, 'じめんから みると', 'tx')}
      ${pigeon(66, 118, 0.8, 1, { hx: 0.5 })}
      ${A2(`M${headX(66, 0.8, 1, 0) - 2} 64H${headX(66, 0.8, 1, 1) + 6}`, C.red)}
      ${T(80, 168, 'まえ・うしろ', 'tx-s')}
      ${groundR(168, 150, 144, 6)}
      ${A('M180 70H214', C.red)}${A('M232 70H266', C.red)}
      ${dot(222, 70, 5)}${dot(274, 70, 5)}
      ${T(222, 94, 'ピタッ', 'tx-s')}${T(274, 94, 'ピタッ', 'tx-s')}
      ${T(240, 168, 'まえへ・とまる だけ', 'tx-s')}`,
  };

  // あたまの はやさ（とまって いる とき・つきだす とき）
  F['phb-speed'] = {
    alt: 'あたまの はやさの くらべ。とまって いる ときは 1びょうに やく 3ミリしか うごかない。つきだす ときは 1びょうに やく 50〜80センチ。つきだす じかんは 0.1〜0.15びょう ほど',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, '#ffffff', 0.5)}
      ${T(160, 26, '1びょうに すすむ ながさ', 'tx')}
      ${T(20, 64, 'とまって いる とき', 'tx-s', 'start')}
      ${dot(24, 82, 2.4, C.blue)}${T(36, 87, 'やく 3ミリ（ほとんど うごかない）', 'tx-s', 'start')}
      ${T(20, 120, 'つきだす とき', 'tx-s', 'start')}
      <rect x="20" y="130" width="180" height="14" rx="3" style="fill:${C.red}"/>
      <rect x="200" y="130" width="96" height="14" rx="3" style="fill:${C.red}" opacity="0.45"/>
      ${T(200, 162, 'やく 50〜80センチ', 'tx-s')}
      ${T(160, 186, 'つきだすのは 0.1〜0.15びょう ほど', 'tx-s')}`,
  };

  // あしを つくと あたまが とまる
  const prints = (() => {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 46, y = i % 2 ? 196 : 182;
      s += foot(x, y) + dot(x, 160, 4.5) + dash(`M${x} 166V${y - 12}`, '#8a9296', 1);
    }
    return s;
  })();
  F['phb-step-sync'] = {
    alt: 'ハトが まえの あしを じめんに トンと つく とき、あたまが ピタッと とまる。したの あしあとの れつでは、みぎ・ひだりの 1ぽごとに、あたまが 1かい とまる',
    box: '0 0 320 214',
    svg: `${panel(4, 4, 312, 206, '#ffffff', 0.5)}
      ${groundR(8, 112, 304, 6)}
      ${pigeon(130, 78, 0.85, 1, { hx: 0.2, step: 1, still: true })}
      ${T(192, 44, 'あたまが ピタッ', 'tx', 'start')}
      ${T(176, 106, 'トン', 'tx-s', 'start')}
      ${T(160, 142, '1ぽに 1かい とまる（あかい まる）', 'tx-s')}
      ${prints}`,
  };

  // 1ぽに なんかい？（サギ・セイタカシギ）
  const pat = (y, n, every, label) => {
    let s = T(16, y - 20, label, 'tx-s', 'start');
    for (let i = 0; i < n; i++) {
      const x = 40 + i * 50;
      s += foot(x, y + (i % 2 ? 8 : 0));
    }
    every.forEach((x) => { s += dot(x, y - 6, 4.5); });
    return s;
  };
  F['phb-step-patterns'] = {
    alt: 'あしあと（1ぽ）と、あたまが とまる かず（あかい まる）。いちばん おおいのは 1ぽに 1かい。ゆっくり あるく サギでは 2ほに 1かい。セイタカシギでは 1ぽに 2かいの ことも ある',
    box: '0 0 320 216',
    svg: `${panel(4, 4, 312, 208, '#ffffff', 0.5)}
      ${pat(52, 6, [40, 90, 140, 190, 240, 290], '1ぽに 1かい（いちばん おおい）')}
      ${pat(120, 6, [40, 140, 240], '2ほに 1かい（ゆっくり あるく サギ）')}
      ${pat(188, 6, [28, 52, 78, 102, 128, 152, 178, 202, 228, 252, 278, 302], '1ぽに 2かい（セイタカシギ）')}`,
  };

  // とまると けしきが ぶれない
  F['phb-still-view'] = {
    alt: 'ハトの めに うつる けしき。あたまが とまって いる ときは、けしきが とまって くっきり みえ、うごく むしが すぐ わかる。あたまが うごいて いる ときは、けしきが ながれて みえる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, '#ffffff', 0.5)}
      ${pigeon(56, 130, 0.75, 1, { hx: 0.3, still: true })}
      ${T(56, 192, 'あたまが ピタッ', 'tx-s')}
      <rect x="128" y="34" width="176" height="74" rx="6" style="fill:${C.sky}"/><rect ${ln} x="128" y="34" width="176" height="74" rx="6"/>
      <rect x="128" y="90" width="176" height="18" style="fill:${C.ground}"/>
      ${tree(160, 92, 0.7)}${tree(270, 92, 0.55)}
      <ellipse cx="220" cy="84" rx="7" ry="4" style="fill:#3c4248"/><path d="M214 80l-4 -5M226 80l4 -5" style="stroke:#3c4248;stroke-width:1.4"/>
      ${A('M232 84h16', C.red, 1.8)}${ring(222, 84, 13, C.red)}
      ${T(216, 26, 'とまる：くっきり', 'tx-s')}
      <rect x="128" y="132" width="176" height="56" rx="6" style="fill:${C.sky}" opacity="0.6"/><rect ${ln} x="128" y="132" width="176" height="56" rx="6"/>
      <path d="M140 150h60M170 160h90M150 170h70M210 150h80M200 178h70" style="stroke:#8a9296;stroke-width:2.4;stroke-linecap:round"/>
      ${T(216, 202, 'うごく：ながれる', 'tx-s')}`,
  };

  // ひとは めだまを、ハトは あたまを うごかす
  F['phb-eyes-vs-head'] = {
    alt: 'みたい ものへ めを むける とき。ひとは めだまを うごかす。ハトは めだまは あまり うごかさず、あたまごと うごかす',
    box: '0 0 320 186',
    svg: `${panel(4, 4, 152, 178, C.sky, 0.3)}${panel(164, 4, 152, 178, '#ffffff', 0.5)}
      ${T(80, 28, 'ひと', 'tx')}${T(240, 28, 'ハト', 'tx')}
      <circle cx="80" cy="96" r="40" style="fill:${C.skin}"/><circle ${ln} cx="80" cy="96" r="40"/>
      <path d="M40 90Q38 52 80 52Q122 52 120 86Q100 66 70 70Q54 76 40 90Z" style="fill:${C.hair}"/>
      <ellipse cx="64" cy="98" rx="10" ry="7" style="fill:#fffdf8"/><ellipse cx="96" cy="98" rx="10" ry="7" style="fill:#fffdf8"/>
      <circle cx="70" cy="98" r="4.4" class="coal"/><circle cx="102" cy="98" r="4.4" class="coal"/>
      <path d="M72 118q8 5 16 0" style="fill:none;stroke:#b36a5e;stroke-width:1.6"/>
      ${A('M60 152h40', C.red)}${T(80, 172, 'めだまを うごかす', 'tx-s')}
      ${groundR(168, 136, 144, 6)}
      ${pigeon(220, 104, 0.8, 1, { hx: 0.9 })}
      ${A(`M${headX(220, 0.8, 1, 0.3)} 56H${headX(220, 0.8, 1, 0.9) + 14}`, C.red)}
      ${T(240, 172, 'あたまごと うごかす', 'tx-s')}`,
  };

  // ランニングマシンの うえでは ふらない
  F['phb-treadmill'] = {
    alt: 'ランニングマシンの うえを あるく ハト。ベルトが うしろへ うごくので、ハトは まわりに たいして おなじ ばしょに いる。まわりの けしきが うごかないので、くびを ふらない',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.sky, 0.3)}
      ${tree(48, 120, 0.9)}${tree(276, 120, 0.8)}
      <rect x="70" y="138" width="180" height="16" rx="8" style="fill:${C.belt}"/>
      <circle cx="78" cy="146" r="6" style="fill:#d9dcd8"/><circle cx="242" cy="146" r="6" style="fill:#d9dcd8"/>
      <path d="M78 154v26M242 154v26" style="stroke:${C.belt};stroke-width:4"/>
      ${A('M196 168H124', '#5b5a52', 2)}${T(160, 192, 'ベルトが うしろへ うごく', 'tx-s')}
      ${pigeon(156, 102, 0.85, 1, { hx: 0.5, step: 0.5 })}
      ${ok(232, 46)}${T(160, 28, 'けしきが うごかない', 'tx')}${T(160, 46, '→ くびを ふらない', 'tx-s')}`,
  };

  // てで もって まえへ はこぶと ふる
  F['phb-carried'] = {
    alt: 'ひとが ハトを てで もって まえへ はこぶ。ハトは あるいて いないのに、あたまを その ばに のこして、それから まえへ つきだす。くびふりを おこすのは、あしでは なく、みえる けしきの うごき',
    box: '0 0 320 196',
    svg: `${panel(4, 4, 312, 188, '#ffffff', 0.5)}
      ${pigeon(120, 112, 0.95, 1, { hx: 0.05, fly: false, step: 0 })}
      <path d="M86 108Q96 136 132 132Q150 128 150 112Q132 120 112 118Q96 116 86 108Z" style="fill:${C.skin}"/><path ${ln} d="M86 108Q96 136 132 132Q150 128 150 112Q132 120 112 118Q96 116 86 108Z"/>
      ${A('M80 170H200', C.blue)}${T(140, 188, 'てで まえへ はこぶ', 'tx-s')}
      ${dash(`M${headX(120, 0.95, 1, 0.05)} 40V100`, C.red, 1.8)}
      ${T(196, 44, 'あたまは その ばに', 'tx-s', 'start')}${T(196, 62, 'のこる → ククッ', 'tx-s', 'start')}
      ${T(250, 120, 'あるいて', 'tx-s')}${T(250, 136, 'いないのに', 'tx-s')}`,
  };

  // バランスの ためでは ない？
  F['phb-balance'] = {
    alt: 'ランニングマシンの うえで くびを ふらずに あるく ハトも、ころばずに あるける。くびふりが バランスに やくだつ ぶんは ちいさい',
    box: '0 0 320 186',
    svg: `${panel(4, 4, 312, 178, '#ffffff', 0.5)}
      <rect x="60" y="134" width="200" height="14" rx="7" style="fill:${C.belt}"/>
      ${pigeon(160, 100, 0.85, 1, { hx: 0.5, step: 0.4 })}
      ${dot(158, 92, 5, C.yellow)}${dash('M158 98V130', '#5b5a52')}
      ${ok(244, 60)}${T(160, 28, 'くびを ふらなくても', 'tx')}${T(160, 46, 'ころばずに あるける', 'tx-s')}
      ${T(160, 172, 'きいろ＝おもさの まんなか', 'tx-s')}`,
  };

  // はやく はしると とまらない
  const wave = (() => {
    let d = 'M180 176', x = 180;
    while (x + 22 <= 304) { d += 'q6 -6 11 -8t11 -16'; x += 22; }
    return d;
  })();
  F['phb-fast'] = {
    alt: 'あたまの すすみ方の グラフ。ゆっくり あるく ときは、たいらな ところ（とまる）が ある かいだんの かたち。はやく はしる ときは、たいらな ところが なく、あたまは ずっと まえへ すすむ',
    box: '0 0 320 214',
    svg: `${panel(4, 4, 152, 206, '#ffffff', 0.5)}${panel(164, 4, 152, 206, '#ffffff', 0.5)}
      ${T(80, 28, 'ゆっくり', 'tx')}${T(240, 28, 'はやく', 'tx')}
      <path d="M20 190H144M20 190V48M180 190H304M180 190V48" style="stroke:#5b5a52;stroke-width:1.4;fill:none"/>
      <path d="M20 176h18l8 -18h18l8 -18h18l8 -18h18l8 -18" style="fill:none;stroke:${C.red};stroke-width:3;stroke-linejoin:round"/>
      <path d="${wave}" style="fill:none;stroke:${C.red};stroke-width:3"/>
      ${T(80, 70, 'とまる じかん あり', 'tx-s')}${T(240, 70, 'とまらない', 'tx-s')}
      ${T(140, 206, 'じかん →', 'tx-s', 'end')}${T(300, 206, 'じかん →', 'tx-s', 'end')}`,
  };

  // おりる ときの とびかた
  F['phb-landing'] = {
    alt: 'ハトが じめんに おりようと して ゆっくり とぶ ときも、あるく ときと にた リズムで あたまが うごく。でも、あたまが とまる じかんは ない',
    box: '0 0 320 196',
    svg: `${panel(4, 4, 312, 188, C.sky, 0.35)}
      ${groundR(4, 162, 312, 30)}
      ${dash('M40 48Q150 60 230 150', '#5b5a52')}
      ${pigeon(150, 100, 0.85, 1, { hx: 0.6, fly: true })}
      ${A2(`M${headX(150, 0.85, 1, 0.2)} 52H${headX(150, 0.85, 1, 1) + 6}`, C.red)}
      ${T(214, 40, 'リズムは ある', 'tx-s', 'start')}${T(214, 58, 'とまらない', 'tx-s', 'start')}`,
  };

  // くびを ふる とり・ふらない とり
  F['phb-who-bobs'] = {
    alt: 'くびを ふる とりと ふらない とり。ふる とり：ハト、ニワトリ、サギ、オオバン（およぐ ときも ふる）。ふらない とり：カモ、ハクチョウ（みずかきの ある みずどり。あるく ときも およぐ ときも ふらない）',
    box: '0 0 320 270',
    svg: `${panel(4, 4, 312, 262, '#ffffff', 0.5)}
      <path d="M160 40V258" style="stroke:#c9c4b4;stroke-width:1.4"/>
      ${ok(34, 26, 9)}${T(84, 31, 'ふる', 'tx')}${ng(194, 26, 9)}${T(244, 31, 'ふらない', 'tx')}
      ${pigeon(50, 86, 0.45, 1, { hx: 0.6 })}${T(50, 118, 'ハト', 'tx-s')}
      ${chicken(122, 84, 0.55)}${T(122, 118, 'ニワトリ', 'tx-s')}
      ${heron(46, 186, 0.62)}${T(46, 228, 'サギ', 'tx-s')}
      ${water(90, 200, 66, 16)}${coot(120, 202, 0.75)}${T(122, 236, 'オオバン', 'tx-s')}${T(122, 252, 'およいでも ふる', 'tx-s')}
      ${water(166, 104, 146, 16)}${duck(200, 106, 0.85)}${swan(272, 106, 0.8)}
      ${T(200, 136, 'カモ', 'tx-s')}${T(272, 136, 'ハクチョウ', 'tx-s')}
      ${T(238, 178, 'みずかきの ある', 'tx-s')}${T(238, 196, 'みずどりは', 'tx-s')}${T(238, 214, 'あるいても', 'tx-s')}${T(238, 232, 'およいでも ふらない', 'tx-s')}`,
  };

  // めの むき（うえから みた ところ）
  const headTop = (x, y, front) => {
    const eyes = front
      ? `<circle cx="${x - 8}" cy="${y - 10}" r="4" class="coal"/><circle cx="${x + 8}" cy="${y - 10}" r="4" class="coal"/>`
      : `<circle cx="${x - 15}" cy="${y}" r="4" class="coal"/><circle cx="${x + 15}" cy="${y}" r="4" class="coal"/>`;
    const fan = front
      ? `<path d="M${x - 8} ${y - 12}L${x - 30} ${y - 64}L${x + 12} ${y - 68}Z" style="fill:${C.yellow}" opacity="0.45"/><path d="M${x + 8} ${y - 12}L${x + 30} ${y - 64}L${x - 12} ${y - 68}Z" style="fill:${C.yellow}" opacity="0.45"/>`
      : `<path d="M${x - 16} ${y}L${x - 64} ${y - 46}L${x - 64} ${y + 40}Z" style="fill:${C.yellow}" opacity="0.45"/><path d="M${x + 16} ${y}L${x + 64} ${y - 46}L${x + 64} ${y + 40}Z" style="fill:${C.yellow}" opacity="0.45"/>`;
    return `${fan}<ellipse cx="${x}" cy="${y}" rx="17" ry="20" style="fill:${front ? C.brown : C.body}"/><ellipse ${ln} cx="${x}" cy="${y}" rx="17" ry="20"/>
      <path d="M${x - 5} ${y - 18}L${x} ${y - 30}L${x + 5} ${y - 18}Z" style="fill:${front ? C.yellow : C.beak}"/>${eyes}`;
  };
  F['phb-eye-direction'] = {
    alt: 'あたまを うえから みた ところ。めが まえを むいて いる タカの なかまは くびを ふらない。めが よこに ついて いる とりには、くびを ふる ものが おおい。きいろは みえる ほうこう',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 152, 192, '#ffffff', 0.5)}${panel(164, 4, 152, 192, '#ffffff', 0.5)}
      ${headTop(80, 124, true)}${headTop(240, 124, false)}
      ${T(80, 24, 'め が まえむき', 'tx')}${T(240, 24, 'め が よこむき', 'tx')}
      ${T(80, 170, 'タカの なかま', 'tx-s')}${T(80, 186, 'ふらない', 'tx-s')}
      ${T(240, 170, 'ふる ものが', 'tx-s')}${T(240, 186, 'おおい', 'tx-s')}
      ${T(80, 44, '↑ すすむ ほう', 'tx-s')}${T(240, 44, '↑ すすむ ほう', 'tx-s')}`,
  };

  // ちかくは おおきく うごいて みえる（たしかめられて いない）
  F['phb-depth'] = {
    alt: 'あたまを つきだす とき、ちかくの こいしは おおきく、とおくの きは すこしだけ うごいて みえる。うごき方の ちがいで とおさが わかるかも しれない、という かんがえ。あるく とりでは まだ たしかめられて いない',
    box: '0 0 320 200',
    svg: `${panel(4, 4, 312, 192, C.sky, 0.3)}
      ${groundR(4, 126, 312, 66)}
      ${tree(250, 126, 0.6)}${A('M266 78h-14', C.blue, 2)}${T(250, 66, 'とおく：すこし', 'tx-s')}
      <ellipse cx="200" cy="166" rx="12" ry="7" style="fill:#a9a49a"/>${A('M220 182h-44', C.blue, 2)}${T(200, 152, 'ちかく：おおきく', 'tx-s')}
      ${pigeon(70, 104, 0.8, 1, { hx: 1, step: 0.6 })}${A(`M${headX(70, 0.8, 1, 1) + 18} 60h22`, C.red, 2)}
      ${T(160, 26, 'つきだす とき、みえる うごき', 'tx')}
      ${T(160, 44, '（まだ たしかめられて いない）', 'tx-s')}`,
  };

  // みてみよう：さくを めじるしに ハトの あたまを みる
  F['phb-look-park'] = {
    alt: 'こどもが はなれた ところから、あるく ハトを よこから みる。ハトの うしろの さくの ぼうを めじるしに、あたまが とまって から まえへ でるか、うしろへ もどるかを みる',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.sky, 0.35)}
      ${groundR(4, 160, 312, 46)}
      ${fence(150, 160, 7, 26, 60)}
      ${kid(44, 100, 1, 1)}
      ${pigeon(214, 140, 0.6, -1, { hx: 0.5, step: 0.5 })}
      ${ring(headX(214, 0.6, -1, 0.5), 118, 13, C.red)}
      <path d="M70 156H160" style="stroke:#5b5a52;stroke-width:1.4;stroke-dasharray:4 4"/>${T(110, 196, 'はなれて みる', 'tx-s')}
      ${T(160, 26, 'さくの ぼうを めじるしに', 'tx')}${T(160, 44, 'あたまを みる', 'tx-s')}`,
  };

  // みてみよう：いけで カモと ハトを くらべる
  F['phb-look-pond'] = {
    alt: 'おとなと こどもが いけの ちかくで、カモと ハトの うごき方を くらべる。カモは くびを ふらない。ハトは ふる。みずには ちかづきすぎない',
    box: '0 0 320 210',
    svg: `${panel(4, 4, 312, 202, C.sky, 0.35)}
      ${groundR(4, 150, 312, 56)}${water(180, 150, 136, 56)}
      ${adult(34, 80, 1, 0.95)}${kid(76, 104, 1, 0.9)}
      ${pigeon(138, 136, 0.5, -1, { hx: 0.6, step: 0.5 })}${T(132, 102, 'ハト：ふる？', 'tx-s')}
      ${duck(250, 176, 0.9)}${T(250, 138, 'カモ：ふらない？', 'tx-s')}
      ${T(160, 26, 'くらべて みよう', 'tx')}${T(160, 44, 'みずに ちかづきすぎない', 'tx-s')}`,
  };
})();
