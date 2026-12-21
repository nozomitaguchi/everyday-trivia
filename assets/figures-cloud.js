// そらの くも の絵（cld- きほん、cld-（しゅるい）、cld-cb- にゅうどうぐも、cld-h- れきし、cld-w- ことば）。部品は figures-kit2.js。
// 色の約束：そら＝うすい みずいろ、くも＝しろ（はいいろの ふち）、あまぐも＝はいいろ、みずの つぶ＝あお、こおり＝うすい みずいろの ほし、
// あがる くうき＝だいだいの やじるし、じめん＝みどり、きけん＝あか。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, sun, flow } = window.AHA_KIT2;
  const SKY = '#e3eff4', CW = '#ffffff', CE = '#b9c2c5', CG = '#b7c0c4', CD = '#7d878c';
  const sky = (x = 0, y = 0, w = 320, h = 176) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${SKY}"/>`;
  const ground = (y = 160, x = 0, w = 320) => `<rect x="${x}" y="${y}" width="${w}" height="${176 - y}" style="fill:#a9cf9a"/>`;
  // もくもくの くも（はば 約100、たかさ 約52、(x,y) は そこの まんなか）
  const puff = (x, y, s = 1, fill = CW, edge = CE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-46 0Q-54 -16 -36 -20Q-36 -38 -14 -34Q-4 -52 16 -40Q36 -46 40 -24Q56 -20 50 0Z" style="fill:${fill};stroke:${edge};stroke-width:${2 / s}"/>`;
  // ひらたい くも
  const layer = (x, y, w, h = 16, fill = CW, edge = CE) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:${fill};stroke:${edge};stroke-width:1.5"/>`;
  // すじぐも
  const cirrus = (x, y, s = 1, col = '#ffffff') => `<g transform="translate(${x} ${y}) scale(${s})" style="fill:none;stroke:${col};stroke-width:3.5;stroke-linecap:round"><path d="M0 10Q24 8 44 -4Q50 -8 48 -14"/><path d="M10 20Q36 18 58 6Q64 2 62 -4"/><path d="M-6 0Q14 -2 28 -12"/></g><g transform="translate(${x} ${y}) scale(${s})" style="fill:none;stroke:${CE};stroke-width:1;stroke-linecap:round"><path d="M0 10Q24 8 44 -4Q50 -8 48 -14"/><path d="M10 20Q36 18 58 6Q64 2 62 -4"/><path d="M-6 0Q14 -2 28 -12"/></g>`;
  // うろこぐも（ちいさな まるの ならび）
  const scales = (x, y, cols = 6, rows = 3, r = 6, fill = CW) => { let o = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) o += `<ellipse cx="${x + i * r * 2.6 + (j % 2) * r * 1.3}" cy="${y + j * r * 1.8}" rx="${r}" ry="${r * 0.7}" style="fill:${fill};stroke:${CE};stroke-width:1"/>`; return o; };
  // ひつじぐも（すこし おおきい まるの ならび）
  const sheep = (x, y, n = 4, r = 12) => Array.from({ length: n }, (_, i) => puff(x + i * r * 3, y + (i % 2) * 8, r / 40)).join('');
  // にゅうどうぐも（そこ y、たかさ h）
  const tower = (x, y, h = 120, s = 1, fill = CW, anvil = true) => { const kx = s, ky = s * h / 140;
    const top = anvil ? 'L-70 -118Q-80 -132 -56 -136Q-20 -146 20 -142Q60 -144 80 -132Q90 -122 72 -118L28 -106' : 'Q-26 -128 -4 -132Q6 -146 22 -132Q36 -122 28 -106';
    return `<path transform="translate(${x} ${y}) scale(${kx} ${ky})" vector-effect="non-scaling-stroke" d="M-52 0Q-62 -14 -46 -24Q-58 -44 -38 -52Q-48 -74 -30 -82Q-40 -100 -24 -106${top}Q42 -98 32 -82Q50 -74 40 -54Q60 -46 48 -24Q64 -14 54 0Z" style="fill:${fill};stroke:${CE};stroke-width:2"/>`; };
  const wdrop = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.blue}"/>`;
  const ice = (x, y, r = 6) => `<path d="M${x - r} ${y}H${x + r}M${x - r / 2} ${y - r * 0.87}L${x + r / 2} ${y + r * 0.87}M${x + r / 2} ${y - r * 0.87}L${x - r / 2} ${y + r * 0.87}" style="stroke:#7fb2cc;stroke-width:2;stroke-linecap:round"/>`;
  const dust = (x, y, r = 2.5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.brown}"/>`;
  const up = (x, y1, y2, col = C.orange) => `<path d="M${x} ${y1}V${y2}" style="stroke:${col};stroke-width:4;stroke-linecap:round"/><path d="M${x - 7} ${y2 + 8}L${x} ${y2 - 2}L${x + 7} ${y2 + 8}" style="fill:none;stroke:${col};stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>`;
  const down = (x, y1, y2, col = C.blue) => `<path d="M${x} ${y1}V${y2}" style="stroke:${col};stroke-width:3;stroke-linecap:round"/><path d="M${x - 6} ${y2 - 7}L${x} ${y2 + 1}L${x + 6} ${y2 - 7}" style="fill:none;stroke:${col};stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0V-26L0 -44L24 -26V0Z" style="fill:#f0e2b0;stroke:${C.brown};stroke-width:2"/><path d="M-30 -24L0 -48L30 -24" style="fill:none;stroke:${C.red};stroke-width:5;stroke-linecap:round"/><rect x="-7" y="-18" width="14" height="18" style="fill:${C.brown}"/></g>`;
  const mount = (x, y, w = 120, h = 60, fill = '#8fb38a') => `<path d="M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z" style="fill:${fill}"/>`;
  const rainL = (x, y, n = 5, dx = 10, len = 12) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * dx} ${y + (i % 2) * 6}l-3 ${len}" style="stroke:${C.blue};stroke-width:2;stroke-linecap:round"/>`).join('');
  const bolt = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0L-10 22H0L-6 42L14 14H4L10 0Z" style="fill:${C.yellow};stroke:#b98d1c;stroke-width:1"/>`;
  const plane = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0H16Q22 0 22 -2Q22 -4 16 -4H-18Z" style="fill:#6f7b80"/><path d="M-2 -2L-10 -14H-5L6 -2ZM-2 -2L-10 10H-5L6 -2ZM-18 -2L-22 -10H-18L-12 -2Z" style="fill:#6f7b80"/></g>`;
  const fish = (x, y, s = 1, col = '#8fa6b8') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="14" ry="6" style="fill:${col}"/><path d="M12 0L22 -6V6Z" style="fill:${col}"/><circle cx="-8" cy="-1" r="1.5" class="coal"/></g>`;
  const ruler = (x, y1, y2, labels) => `<path d="M${x} ${y1}V${y2}" style="stroke:${C.gray};stroke-width:2"/>` + labels.map(([y, s]) => `<path d="M${x - 4} ${y}H${x + 4}" style="stroke:${C.gray};stroke-width:2"/>${T(x - 8, y + 4, s, 'tx-s', 'end')}`).join('');
  const book = (x, y, w = 60, h = 44, col = C.brown) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${col}"/><rect x="${x + 4}" y="${y + 3}" width="${w - 8}" height="${h - 6}" rx="2" style="fill:#fffaf0"/><path d="M${x + w / 2} ${y + 3}V${y + h - 3}" style="stroke:${CE};stroke-width:1.5"/>`;

  // ---------- きほん ----------
  F['cloud-basics'] = {
    alt: 'あおい そらに しろい もくもくの くも。くもを おおきく すると、ちいさな みずの つぶが たくさん うかんで いる',
    svg: `${sky()}${puff(110, 110, 1.4)}<circle cx="236" cy="78" r="56" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>
      ${[[210, 60], [236, 50], [262, 64], [220, 88], [248, 84], [270, 100], [204, 106], [236, 112], [258, 46]].map(([x, y]) => wdrop(x, y, 5)).join('')}${ice(226, 70, 6)}
      ${L('M150 84L182 74')}${ground(160)}
      ${cap('ちいさな みずや こおりの つぶの あつまり')}`,
  };
  F['cld-what'] = {
    alt: 'くもの なかは、みずの つぶ、こおりの つぶ、ときどき ちりや けむりの つぶ',
    svg: `${sky()}${puff(70, 100, 1.1)}<circle cx="210" cy="86" r="66" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${L('M118 78L146 78')}
      ${[[180, 60], [204, 46], [236, 58], [190, 96], [220, 104], [252, 92]].map(([x, y]) => wdrop(x, y, 6)).join('')}${ice(214, 76, 8)}${ice(246, 120, 7)}${ice(176, 124, 7)}${dust(258, 64, 3)}${dust(200, 130, 3)}
      ${T(212, 168, 'みず・こおり・ちょっぴり ちり', 'tx-s')}
      ${cap('くもは ちいさな つぶが うかんだ もの')}`,
  };
  F['cld-fog'] = {
    alt: 'そらに うかぶ つぶは くも、じめんの ところで みとおしを わるく する つぶは きり',
    svg: `${sky()}${puff(160, 60, 1)}${T(250, 50, 'くも', 'tx')}${ground(140)}
      <rect x="10" y="104" width="300" height="50" rx="20" style="fill:#ffffff;opacity:0.85"/>${house(90, 150, 0.8)}${kid(220, 92, 0.6)}${T(160, 128, 'きり', 'tx')}
      ${cap('じめんの ところの つぶは「きり」')}`,
  };
  F['cld-size'] = {
    alt: 'かみの けの ふとさと くらべると、くもの つぶは ずっと ちいさい',
    svg: `<rect x="20" y="40" width="280" height="40" rx="6" style="fill:${C.hair}"/>${T(160, 66, 'かみの け（おおきく した ところ）', 'tx-w')}
      ${wdrop(80, 120, 8)}${wdrop(110, 124, 6)}${wdrop(136, 118, 8)}${wdrop(164, 126, 7)}${T(230, 128, '← くもの つぶ', 'tx-s')}
      ${sub('かみの けより ずっと ほそい つぶ', 160)}
      ${cap('くもの つぶは とても ちいさい')}`,
  };
  F['cld-fall'] = {
    alt: 'つぶが おおきいほど はやく おちる。ちいさい つぶは 1びょうに すこししか おちない',
    svg: `${T(160, 24, '1びょうに おちる ながさ', 'tx-s')}
      ${wdrop(40, 60, 3)}${bar(70, 52, 19, 16, C.blue, '', '0.3センチ')}
      ${wdrop(40, 96, 5)}${bar(70, 88, 76, 16, C.blue, '', '1.2センチ')}
      ${wdrop(40, 132, 8)}${bar(70, 124, 170, 16, C.blue, '', '')}${T(246, 136, '4.7センチ', 'tx-s', 'start')}
      ${T(40, 160, 'つぶ', 'tx-s')}
      ${cap('ちいさい つぶほど ゆっくり おちる')}`,
  };
  F['cld-fall-time'] = {
    alt: 'たかさ 1000メートルから、1びょうに 1.2センチで おちると、やく 23じかん かかる',
    svg: `${sky()}${puff(70, 44, 0.6)}${ground(160)}${ruler(200, 30, 160, [[30, '1000メートル'], [160, '0']])}
      ${down(70, 56, 140)}${wdrop(70, 52, 4)}
      ${chipClock(264, 84)}${T(264, 136, 'やく 23じかん', 'tx')}
      ${cap('じめんまで まる1にち ちかく かかる')}`,
  };
  function chipClock(x, y) { return `<circle cx="${x}" cy="${y}" r="26" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><path d="M${x} ${y}V${y - 18}M${x} ${y}L${x + 12} ${y + 6}" style="stroke:#5b4636;stroke-width:3;stroke-linecap:round"/><path d="M${x + 30} ${y - 16}a34 34 0 1 1 -14 -14" style="fill:none;stroke:${C.orange};stroke-width:2.5"/>`; }
  F['cld-updraft'] = {
    alt: 'くもの したから うえへ ふく かぜが、くもを ささえて いる',
    svg: `${sky()}${puff(160, 80, 1.6)}${up(110, 150, 96)}${up(160, 156, 100)}${up(210, 150, 96)}${ground(160)}
      ${T(270, 130, 'うえへ', 'tx-s')}${T(270, 144, 'ふく かぜ', 'tx-s')}
      ${cap('したからの かぜが くもを ささえる')}`,
  };
  F['cld-rise-cool'] = {
    alt: 'くうきが のぼると ふくらんで ひえる。みえない みずが つぶに なって くもに なる',
    svg: `${sky()}${ground(160)}<circle cx="60" cy="134" r="18" style="fill:#f6d7bd;stroke:${C.orange};stroke-width:2;stroke-dasharray:4 3"/>${T(60, 138, 'あたたか', 'tx-s')}
      ${up(60, 110, 70)}<circle cx="60" cy="44" r="26" style="fill:#dcecf3;stroke:${C.blue};stroke-width:2;stroke-dasharray:4 3"/>${T(60, 48, 'ひえる', 'tx-s')}
      ${A('M92 44H130')}${puff(200, 70, 1)}${wdrop(184, 48, 3)}${wdrop(204, 44, 3)}${ice(222, 54, 5)}
      ${T(200, 104, 'みずや こおりの つぶ', 'tx-s')}
      ${cap('のぼって ひえると つぶが できる')}`,
  };
  F['cld-dust'] = {
    alt: 'ちりが あると、みずが ちりに くっついて つぶに なりやすい。ちりが ないと なかなか つぶに ならない',
    svg: `${box(10, 20, 140, 130)}${box(170, 20, 140, 130)}${T(80, 42, 'ちり なし', 'tx')}${T(240, 42, 'ちり あり', 'tx')}
      ${[[40, 80], [80, 70], [120, 90], [60, 110], [100, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" style="fill:none;stroke:${C.blue};stroke-width:1.5"/>`).join('')}
      ${T(80, 140, 'つぶに ならない', 'tx-s')}
      ${[[200, 80], [250, 74], [280, 106], [220, 116]].map(([x, y]) => `${wdrop(x, y, 8)}${dust(x, y, 2.5)}`).join('')}
      ${T(240, 140, 'ちりを しんに つぶ', 'tx-s')}
      ${cap('ちりが つぶの しんに なる')}`,
  };
  F['cld-water'] = {
    alt: '1りっぽうメートルの なかの みずは、うすい くもは すこし、にゅうどうぐもは たくさん',
    svg: `${T(160, 22, '1りっぽうメートルの なかの みず', 'tx-s')}
      ${layer(16, 40, 80, 18)}${bar(150, 42, 20, 14, C.blue, '', '0.05〜0.5グラム')}${T(100, 70, 'うすく ひろがる くも', 'tx-s')}
      ${puff(56, 108, 0.5)}${bar(150, 92, 16, 14, C.blue, '', '0.3〜0.4グラム')}${T(56, 122, 'わたぐも', 'tx-s')}
      ${tower(36, 172, 110, 0.36)}${bar(150, 142, 120, 14, C.blue, '', '')}${T(276, 136, '1〜3グラム', 'tx-s', 'end')}${T(64, 170, 'にゅうどうぐも', 'tx-s', 'start')}
      ${cap('にゅうどうぐもは みずが おおい')}`,
  };
  F['cld-weight'] = {
    alt: '1ぺん 1キロメートルの はこに はいる わたぐもの みずは、やく 300トン。1リットルの パック やく 30まんぼん ぶん',
    svg: `${sky()}<path d="M40 60L70 36H170L140 60Z" style="fill:#f4f7f8;stroke:${C.gray};stroke-width:1.5"/><rect x="40" y="60" width="100" height="90" style="fill:none;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:5 4"/><path d="M140 60L170 36V126L140 150" style="fill:none;stroke:${C.gray};stroke-width:1.5;stroke-dasharray:5 4"/>
      ${puff(100, 128, 0.9)}${T(90, 166, '1ぺん 1キロメートル', 'tx-s')}
      ${A('M184 96H206')}<rect x="220" y="64" width="24" height="44" rx="2" style="fill:#ffffff;stroke:${C.blue};stroke-width:2"/><path d="M220 64L232 54L244 64" style="fill:#ffffff;stroke:${C.blue};stroke-width:2"/>${T(262, 92, '×', 'tx-b')}
      ${T(262, 126, '30まんぼん', 'tx')}${T(262, 144, '（やく 300トン）', 'tx-s')}
      ${cap('わたぐもの なかの みずは やく 300トン')}`,
  };
  F['cld-breath'] = {
    alt: 'さむい ひの しろい いきも、そらの くもも、あたたかく しめった くうきが ひえて できた つぶ',
    svg: `${sky()}${puff(250, 60, 0.9)}${T(250, 96, 'そらの くも', 'tx-s')}${kid(70, 80, 0.9)}
      <path d="M94 84Q116 70 132 82Q148 70 160 86Q150 100 130 96Q112 104 94 92Z" style="fill:#ffffff;stroke:${CE};stroke-width:1.5"/>${T(140, 120, 'しろい いき', 'tx-s')}
      ${T(196, 76, '＝', 'tx-b')}${ground(160)}
      ${cap('しろい いきも くもの なかま')}`,
  };
  F['cld-look'] = {
    alt: 'たいようを せなかに して、わたぐもの そこの たかさが そろって いるか みる',
    svg: `${sky()}${puff(70, 70, 0.6)}${puff(160, 74, 0.8)}${puff(250, 70, 0.6)}<path d="M20 74H300" style="stroke:${C.orange};stroke-width:2;stroke-dasharray:6 4"/>${T(300, 92, 'そこの たかさ？', 'tx-s', 'end')}
      ${ground(150)}${kid(160, 112, 0.5)}${sun(24, 140, 8)}${T(52, 144, 'せなかがわ', 'tx-s', 'start')}
      ${cap('そこが そろって いるか みよう')}`,
  };

  // ---------- しゅるい ----------
  F['cloud-kinds'] = {
    alt: 'たかい ところの すじぐもと うろこぐも、まんなかの ひつじぐも、ひくい ところの わたぐもと にゅうどうぐも',
    svg: `${sky()}${cirrus(30, 24, 0.9)}${scales(170, 20, 6, 2, 5)}${sheep(170, 78, 4, 11)}${puff(250, 150, 0.6)}${tower(80, 160, 100, 0.6)}${ground(160)}
      ${cap('くもは たかさと かたちで わける')}`,
  };
  F['cld-ten'] = {
    alt: 'くもの かたちは 10しゅるい',
    svg: `${['すじ', 'うろこ', 'うす', 'ひつじ', 'おぼろ', 'あま', 'うね', 'きり', 'わた', 'にゅうどう'].map((s, i) => { const x = 36 + (i % 5) * 62, y = 52 + Math.floor(i / 5) * 72; return `<circle cx="${x}" cy="${y}" r="26" style="fill:${i === 5 || i === 9 ? '#dfe4e6' : '#ffffff'};stroke:${CE};stroke-width:1.5"/>${T(x, y + 4, s, 'tx-s')}${T(x, y + 42, 'ぐも', 'tx-s')}`; }).join('')}
      ${cap('くもは 10しゅるいに わける')}`,
  };
  F['cld-levels'] = {
    alt: 'たかさで 3つに わける。たかい くもは 5〜13キロ、まんなかは 2〜7キロ、ひくい くもは 2キロまで',
    svg: `${sky(60, 4, 256, 172)}<rect x="60" y="4" width="256" height="62" style="fill:#d4e6ee"/><rect x="60" y="66" width="256" height="70" style="fill:#e3eff4"/>
      ${ruler(56, 8, 172, [[10, '13キロ'], [66, '5〜7'], [136, '2キロ'], [172, '0']])}
      ${cirrus(110, 34, 0.7)}${T(260, 40, 'たかい（じょうそう）', 'tx-s')}
      ${sheep(100, 104, 3, 10)}${T(260, 106, 'まんなか（ちゅうそう）', 'tx-s')}
      ${puff(130, 166, 0.5)}${T(260, 160, 'ひくい（かそう）', 'tx-s')}
      ${cap('たかさで 3つに わける')}`,
  };
  F['cld-table'] = {
    alt: 'たかい ところに 3しゅるい、まんなかに 3しゅるい、ひくい ところに 4しゅるい',
    svg: `${[['たかい', 'すじ・うろこ・うす', '#d4e6ee'], ['まんなか', 'ひつじ・おぼろ・あま', '#e3eff4'], ['ひくい', 'うね・きり・わた・にゅうどう', '#eef6f8']].map(([a, b, c], i) => `<rect x="14" y="${16 + i * 52}" width="292" height="44" rx="8" style="fill:${c}"/>${T(60, 43 + i * 52, a, 'tx')}${T(196, 43 + i * 52, b + 'ぐも', 'tx-s')}`).join('')}
      ${cap('たかさごとの くもの なかま')}`,
  };
  F['cld-high'] = {
    alt: 'いちばん たかい すじぐもは、こおりの つぶで できて いる',
    svg: `${sky()}${cirrus(60, 60, 1.6)}<circle cx="246" cy="76" r="44" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/>${ice(226, 64, 9)}${ice(260, 60, 8)}${ice(244, 96, 9)}${L('M170 66L200 70')}
      ${T(246, 140, 'こおりの つぶ', 'tx-s')}${plane(110, 150, 0.8)}
      ${cap('すじぐもは こおりで できて いる')}`,
  };
  F['cld-two'] = {
    alt: 'もくもくの「せき」の なかまと、うすく ひろがる「そう」の なかま',
    svg: `${box(10, 14, 144, 150, '#eef6f8')}${box(166, 14, 144, 150, '#eef6f8')}${T(82, 36, 'もくもく（せき）', 'tx')}${T(238, 36, 'ひろがる（そう）', 'tx')}
      ${scales(40, 54, 5, 1, 5)}${T(130, 58, 'たかい', 'tx-s')}${sheep(32, 100, 3, 9)}${puff(64, 148, 0.45)}${T(130, 148, 'ひくい', 'tx-s')}
      ${layer(184, 54, 100, 10, '#ffffff')}${layer(184, 90, 108, 14, '#eef1f2')}${layer(184, 132, 112, 18, '#e2e6e8')}
      ${cap('もくもくと ひろがる の 2つの なかま')}`,
  };
  F['cld-four'] = {
    alt: 'うねぐもは あいだ、あまぐもは あめ、にゅうどうぐもは かみなり、すじぐもは たかい すじ',
    svg: `${[0, 1, 2, 3].map(i => box(8 + i * 78, 20, 70, 140, '#eef6f8')).join('')}
      ${[0, 1, 2].map(i => puff(28 + i * 18, 92 + (i % 2) * 6, 0.22)).join('')}${layer(14, 106, 58, 10)}${T(43, 150, 'うね', 'tx-s')}
      ${layer(90, 74, 62, 22, '#c3cacd', CD)}${rainL(98, 102, 5, 10)}${T(121, 150, 'あま', 'tx-s')}
      ${tower(199, 132, 92, 0.42)}${bolt(204, 110, 0.5)}${T(199, 150, 'にゅうどう', 'tx-s')}
      ${cirrus(250, 84, 0.8, '#ffffff')}${T(277, 150, 'すじ', 'tx-s')}
      ${cap('のこりの 4つの くも')}`,
  };
  F['cld-rain'] = {
    alt: 'なまえに「らん」が つく あまぐもと にゅうどうぐもが、あめを ふらせる',
    svg: `${sky()}${layer(20, 40, 130, 34, '#c3cacd', CD)}${rainL(36, 82, 10, 11, 14)}${T(85, 130, 'あまぐも', 'tx')}${T(85, 148, '（らんそううん）', 'tx-s')}
      ${tower(236, 120, 96, 0.7, '#e7eaeb')}${rainL(212, 122, 5, 10, 14)}${T(236, 148, 'にゅうどうぐも', 'tx-s')}${T(236, 164, '（せきらんうん）', 'tx-s')}
      ${cap('「らん」の つく くもが あめを ふらせる')}`,
  };
  F['cld-tall'] = {
    alt: 'にゅうどうぐもは、そこは ひくい ところ、てっぺんは たかい ところまで とどく',
    svg: `<rect x="40" y="6" width="276" height="56" style="fill:#d4e6ee"/><rect x="40" y="62" width="276" height="56" style="fill:#e3eff4"/><rect x="40" y="118" width="276" height="50" style="fill:#eef6f8"/>
      ${T(46, 22, 'たかい', 'tx-s', 'start')}${T(46, 78, 'まんなか', 'tx-s', 'start')}${T(46, 134, 'ひくい', 'tx-s', 'start')}
      ${tower(140, 166, 156, 0.95)}${puff(260, 160, 0.5)}${T(262, 112, 'わたぐも', 'tx-s')}
      ${cap('にゅうどうぐもは うえまで つきぬける')}`,
  };
  F['cld-nick'] = {
    alt: 'ひつじの むれのような ひつじぐも、さかなの うろこのような うろこぐも、わたのような わたぐも',
    svg: `${sky()}${sheep(30, 60, 4, 11)}${T(80, 92, 'ひつじぐも', 'tx-s')}
      ${scales(190, 36, 6, 3, 5)}${T(240, 92, 'うろこぐも', 'tx-s')}
      ${puff(90, 150, 0.6)}${T(160, 150, 'わたぐも', 'tx-s', 'start')}${cirrus(230, 120, 0.7)}${T(260, 164, 'すじぐも', 'tx-s')}
      ${cap('みた かたちで よびなが ついた')}`,
  };
  F['cld-front'] = {
    alt: 'さいしょは たかい くもだけ。くもが ふえて ひくく なると、あめが ちかい',
    svg: `${sky()}${scales(30, 40, 4, 2, 5)}${T(60, 80, 'たかい くもだけ', 'tx-s')}
      ${A('M112 60H140')}${sheep(150, 52, 3, 10)}${T(184, 80, 'ふえて くる', 'tx-s')}
      ${A('M222 60H246')}${layer(250, 40, 64, 30, '#c3cacd', CD)}${rainL(260, 76, 5, 10)}${T(282, 112, 'あめ', 'tx-s')}
      ${ground(150)}${cap('くもが ふえて くると あめが ちかい')}`,
  };
  F['cld-kasa'] = {
    alt: 'やまの てっぺんに かさのような くもが かかる「かさぐも」',
    svg: `${sky()}${mount(160, 160, 220, 96, '#7d9fb3')}<path d="M128 74L160 64L192 74Z" style="fill:#ffffff"/>
      <path d="M110 70Q160 36 210 70Q160 58 110 70Z" style="fill:#ffffff;stroke:${CE};stroke-width:1.5"/>${T(250, 46, 'かさぐも', 'tx')}${L('M220 50L196 60')}
      ${ground(160)}${cap('やまの かさぐもで てんきを よんだ')}`,
  };
  F['cld-look-kinds'] = {
    alt: 'そらを みあげて、もくもくか ひろがって いるかを わけて みる。1じかん あとに また みる',
    svg: `${sky()}${puff(80, 60, 0.6)}${layer(180, 36, 110, 14)}${ground(150)}${kid(150, 108, 0.5, { arms: 'up' })}
      ${T(80, 90, 'もくもく？', 'tx-s')}${T(236, 70, 'ひろがる？', 'tx-s')}${chipClock(270, 120)}
      ${cap('もくもくか ひろがるか わけて みよう')}`,
  };

  // ---------- にゅうどうぐも ----------
  F['cloud-cumulonimbus'] = {
    alt: 'なつの そらに そびえる おおきな にゅうどうぐも。したでは あめと かみなり',
    svg: `${sky()}${tower(170, 150, 140, 1, '#ffffff')}<path d="M118 150H226" style="stroke:${CG};stroke-width:6"/>${rainL(126, 154, 9, 11, 10)}${bolt(212, 120, 0.6)}${ground(166)}
      ${cap('そびえる にゅうどうぐも')}`,
  };
  F['cld-cb-what'] = {
    alt: 'にゅうどうぐもは、せきらんうんの よびな。あたまが まるく もりあがって いる',
    svg: `${sky()}${tower(110, 160, 130, 0.9, '#ffffff', false)}${T(236, 64, 'にゅうどうぐも', 'tx')}${T(236, 84, '＝せきらんうん', 'tx-s')}${T(236, 120, 'なつの くも', 'tx-s')}${ground(160)}
      ${cap('むくむく もりあがる なつの くも')}`,
  };
  F['cld-cb-updraft'] = {
    alt: 'つよい うえむきの かぜで、くもが たてに のびて いく',
    svg: `${sky()}${tower(160, 160, 130, 0.9)}${up(160, 156, 50, C.orange)}${up(132, 150, 90, C.orange)}${up(188, 150, 90, C.orange)}${ground(160)}
      ${T(270, 100, 'つよい', 'tx-s')}${T(270, 114, 'うえむきの かぜ', 'tx-s')}
      ${cap('つよく のぼる くうきで たてに のびる')}`,
  };
  F['cld-cb-unstable'] = {
    alt: 'うえに つめたい くうき、したに あたためられた くうき。あたたかい くうきが うえへ のぼる',
    svg: `<rect x="10" y="10" width="300" height="56" rx="8" style="fill:#d3e4f0"/>${T(160, 42, 'うえ：つめたい くうき', 'tx')}
      <rect x="10" y="100" width="300" height="56" rx="8" style="fill:#f8dcc4"/>${T(160, 132, 'した：あたたまった しめった くうき', 'tx')}
      ${up(70, 98, 66)}${up(160, 98, 66)}${up(250, 98, 66)}${sun(290, 86, 8)}
      ${cap('したが あたたかいと くうきが のぼる')}`,
  };
  F['cld-cb-size'] = {
    alt: 'にゅうどうぐもの たかさは 10キロを こえる。ひこうきが とぶ たかさより たかい',
    svg: `${sky(60, 4, 256, 172)}${ruler(56, 10, 166, [[10, '10キロ'], [88, '5キロ'], [166, '0']])}${tower(170, 166, 152, 1)}${plane(282, 40, 0.8)}${T(282, 62, 'ひこうき', 'tx-s')}${house(100, 166, 0.3)}
      ${T(170, 186, '', 'tx-s')}${cap('たかさは 10キロを こえる')}`,
  };
  F['cld-cb-levels'] = {
    alt: 'ほかの くもは じぶんの たかさに とどまる。にゅうどうぐもは したから うえまで',
    svg: `<rect x="40" y="6" width="276" height="56" style="fill:#d4e6ee"/><rect x="40" y="62" width="276" height="56" style="fill:#e3eff4"/><rect x="40" y="118" width="276" height="50" style="fill:#eef6f8"/>
      ${T(46, 22, 'たかい', 'tx-s', 'start')}${T(46, 78, 'まんなか', 'tx-s', 'start')}${T(46, 134, 'ひくい', 'tx-s', 'start')}
      ${cirrus(220, 30, 0.6)}${sheep(220, 96, 3, 8)}${puff(250, 162, 0.4)}${tower(130, 166, 156, 0.9)}<path d="M230 14Q270 10 300 18" style="stroke:#ffffff;stroke-width:3;fill:none"/>
      ${cap('したから うえまで ひとつの くも')}`,
  };
  F['cld-cb-water'] = {
    alt: 'にゅうどうぐもの なかの みずは、うすく ひろがる くもの なんばいも ある',
    svg: `${layer(30, 50, 90, 18)}${T(75, 90, 'うすい くも', 'tx-s')}${wdrop(64, 110, 4)}${wdrop(84, 110, 4)}
      ${tower(230, 150, 120, 0.8)}${[[200, 100], [220, 90], [240, 104], [260, 92], [210, 120], [232, 126], [254, 118], [226, 70], [248, 76]].map(([x, y]) => wdrop(x, y, 5)).join('')}
      ${T(150, 110, '＜', 'tx-b')}${cap('にゅうどうぐもは みずを たくさん もつ')}`,
  };
  F['cld-cb-danger'] = {
    alt: 'にゅうどうぐもは、おおあめ、かみなり、ひょう、たつまきを つれて くる',
    svg: `${sky()}${tower(160, 100, 90, 0.9, '#d6dbdd')}
      ${[['おおあめ', 40], ['かみなり', 120], ['ひょう', 200], ['たつまき', 280]].map(([s, x]) => `<circle cx="${x}" cy="140" r="24" style="fill:#ffffff;stroke:${C.red};stroke-width:2"/>${T(x, 178 - 4, s, 'tx-s')}`).join('')}
      ${rainL(30, 128, 3, 8, 14)}${bolt(124, 124, 0.55)}${[0, 1, 2].map(i => `<circle cx="${192 + i * 8}" cy="${136 + (i % 2) * 8}" r="4" style="fill:#ffffff;stroke:#7fb2cc;stroke-width:2"/>`).join('')}<path d="M270 126H292L284 138H276L280 152" style="fill:none;stroke:${CD};stroke-width:3;stroke-linecap:round"/>
      ${cap('はげしい てんきを つれて くる')}`,
  };
  F['cld-cb-life'] = {
    alt: 'ひとつの にゅうどうぐもの はげしい あめは 30ぷんから 1じかんくらい。となりの まちは はれて いる ことも',
    svg: `${sky()}${tower(76, 110, 90, 0.7, '#d6dbdd')}${rainL(52, 112, 6, 9, 30)}${house(76, 166, 0.5)}${sun(250, 50, 14)}${house(250, 166, 0.5)}${ground(166)}
      ${chipClock(176, 56)}${T(176, 104, '30ぷん〜1じかん', 'tx-s')}
      ${cap('せまい ところで みじかい じかん')}`,
  };
  F['cld-cb-signs'] = {
    alt: 'ちかづく サインは 3つ。くろい くも、かみなりの おと、つめたい かぜ',
    svg: `${box(8, 16, 96, 140, '#eef1f2')}${box(112, 16, 96, 140, '#eef1f2')}${box(216, 16, 96, 140, '#eef1f2')}
      ${puff(56, 80, 0.7, '#59646a', '#59646a')}${T(56, 130, 'くろい くも', 'tx-s')}
      ${T(160, 72, 'ゴロゴロ', 'tx')}${bolt(164, 78, 0.5)}${T(160, 130, 'かみなりの おと', 'tx-s')}
      ${[0, 1, 2].map(i => `<path d="M${236} ${58 + i * 14}q14 -8 28 0t24 -2" style="fill:none;stroke:${C.blue};stroke-width:3;stroke-linecap:round"/>`).join('')}${T(264, 130, 'つめたい かぜ', 'tx-s')}
      ${cap('この 3つで すぐ たてものへ')}`,
  };
  F['cld-cb-shelter'] = {
    alt: 'サインに きが ついたら、すぐ たてものの なかに はいって とおりすぎるのを まつ',
    svg: `${sky()}${puff(80, 50, 0.9, '#59646a', '#59646a')}${rainL(46, 60, 7, 10, 20)}${house(220, 150, 1.6)}${kid(130, 92, 0.6)}${A('M150 130H184')}${ground(150)}
      ${cap('すぐ たてものに はいって まつ')}`,
  };
  F['cld-cb-look'] = {
    alt: 'いえの まどから とおくの にゅうどうぐもを みる。10ぷんごとに てっぺんの かたちを くらべる',
    svg: `<rect x="20" y="14" width="200" height="150" rx="6" style="fill:#d9c3a0"/><rect x="32" y="26" width="176" height="126" style="fill:${SKY}"/><path d="M120 26V152" style="stroke:#d9c3a0;stroke-width:5"/>
      ${tower(80, 150, 90, 0.5)}${tower(166, 150, 116, 0.5)}${T(80, 170 + 4, 'いま', 'tx-s')}${T(166, 174, '10ぷん あと', 'tx-s')}${kid(272, 92, 0.75)}
      ${cap('まどから のびるのを くらべる')}`,
  };

  // ---------- れきし ----------
  F['cloud-history'] = {
    alt: 'ハワードが くもを 3つの かたちに わけた。すじ、もくもく、そう',
    svg: `${sky()}${cirrus(30, 50, 0.9)}${T(64, 92, 'シーラス', 'tx-s')}${puff(160, 80, 0.6)}${T(160, 100, 'キュムラス', 'tx-s')}${layer(220, 66, 84, 16)}${T(262, 100, 'ストラタス', 'tx-s')}
      ${adult(160, 120, 0.4)}${ground(166)}${cap('1802ねん、くもに なまえが ついた')}`,
  };
  F['cld-h-poem'] = {
    alt: 'むかしは、くもを しの ことばで かたって いた。きまった なまえは なかった',
    svg: `${sky()}${puff(100, 70, 0.9)}${say(176, 30, 130, 40, 'ふわふわ ながれる…')}${adult(160, 110, 0.5)}${ground(166)}
      ${T(250, 120, 'なまえは？', 'tx-s')}
      ${cap('むかしは きまった なまえが なかった')}`,
  };
  F['cld-h-problem'] = {
    alt: 'よびかたが ちがうと、ふたりが みた くもを くらべられない',
    svg: `${adult(70, 60, 0.6)}${adult(250, 60, 0.6, { shirt: C.blue })}${say(16, 8, 110, 32, 'ふわふわぐも', 70, 46)}${say(194, 8, 110, 32, 'もこもこぐも', 250, 46)}
      ${puff(160, 120, 0.6)}${T(160, 150, 'おなじ くも？', 'tx')}
      ${cap('なまえが ちがうと くらべられない')}`,
  };
  F['cld-h-lamarck'] = {
    alt: '1801ねん、フランスの ラマルクが なまえを かんがえたが、ひろまらなかった',
    svg: `${adult(80, 50, 0.7, { shirt: C.purple })}${T(80, 152, 'ラマルク', 'tx')}${book(180, 50, 90, 64)}${T(225, 80, 'くもの', 'tx-s')}${T(225, 96, 'なまえ', 'tx-s')}${ng(270, 120, 12)}
      ${T(225, 152, '1801ねん', 'tx-s')}${cap('ラマルクの なまえは ひろまらない')}`,
  };
  F['cld-h-howard'] = {
    alt: '1772ねん ロンドン うまれの ハワード。くすりの しごとを ならい、てんきを しらべるのが すきだった',
    svg: `${adult(90, 40, 0.8)}${T(90, 160, 'ハワード', 'tx')}<rect x="170" y="70" width="40" height="56" rx="6" style="fill:#ffffff;stroke:${C.gray};stroke-width:2"/><rect x="176" y="96" width="28" height="24" style="fill:${C.pink}"/>${T(190, 142, 'くすり', 'tx-s')}
      ${puff(268, 74, 0.5)}${T(268, 100, 'てんき', 'tx-s')}${T(268, 142, '1772ねん うまれ', 'tx-s')}
      ${cap('くすりを まなび、てんきが すき')}`,
  };
  F['cld-h-latin'] = {
    alt: 'シーラスは まきげ、キュムラスは つみかさなり、ストラタスは そう、ニンバスは あめぐも',
    svg: `${box(6, 14, 74, 140, '#eef6f8')}${box(84, 14, 74, 140, '#eef6f8')}${box(162, 14, 74, 140, '#eef6f8')}${box(240, 14, 74, 140, '#eef6f8')}
      ${cirrus(16, 64, 0.8)}${T(43, 116, 'シーラス', 'tx-s')}${T(43, 136, 'まきげ', 'tx')}
      ${puff(121, 76, 0.55)}${T(121, 116, 'キュムラス', 'tx-s')}${T(121, 136, 'つみかさね', 'tx-s')}
      ${layer(170, 56, 58, 12)}${layer(174, 72, 50, 10)}${T(199, 116, 'ストラタス', 'tx-s')}${T(199, 136, 'そう', 'tx')}
      ${layer(248, 50, 58, 22, '#c3cacd', CD)}${rainL(254, 78, 5, 10)}${T(277, 116, 'ニンバス', 'tx-s')}${T(277, 136, 'あめぐも', 'tx-s')}
      ${cap('ラテンごの なまえと いみ')}`,
  };
  F['cld-h-combine'] = {
    alt: 'シーラスと キュムラスを くみあわせて シーロ・キュムラス。あいだの くもも よべる',
    svg: `${cirrus(20, 60, 0.7)}${T(50, 100, 'シーラス', 'tx-s')}${T(100, 64, '＋', 'tx-b')}${puff(150, 74, 0.5)}${T(150, 100, 'キュムラス', 'tx-s')}${A('M196 64H220')}
      ${scales(232, 50, 4, 2, 5)}${T(262, 100, 'シーロ・キュムラス', 'tx-s')}
      ${sub('くみあわせて あいだの くもを よぶ', 140)}${cap('2つを くみあわせて なまえに')}`,
  };
  F['cld-h-1803'] = {
    alt: '1803ねん、ざっしに 2かいに わけて のせ、2かいめに くもの え',
    svg: `${book(30, 40, 110, 90)}${T(85, 70, '1かいめ', 'tx-s')}${T(85, 90, 'ぶんしょう', 'tx-s')}${book(180, 40, 110, 90)}${cirrus(194, 70, 0.4)}${puff(256, 96, 0.3)}${layer(196, 108, 40, 8)}${T(235, 150, '2かいめ：くもの え', 'tx-s')}
      ${cap('1803ねん、ざっしに のせた')}`,
  };
  F['cld-h-goethe'] = {
    alt: 'ドイツの しじん ゲーテが ハワードの わけかたに しを ささげた',
    svg: `${adult(80, 40, 0.7, { shirt: C.red })}${T(80, 150, 'ゲーテ', 'tx')}${say(140, 30, 160, 44, 'ハワードに しを')}${puff(220, 130, 0.5)}
      ${cap('しじんも くもの なまえを たたえた')}`,
  };
  F['cld-h-added'] = {
    alt: 'ほかの ひとたちが なまえを たして いった。1840ねん うねぐも、1870ねん ひつじぐも、1877ねん おぼろぐも、1880ねん にゅうどうぐも、1930ねん あまぐも',
    svg: `<path d="M20 90H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[40, '1840', 'うね'], [100, '1870', 'ひつじ'], [160, '1877', 'おぼろ'], [220, '1880', 'にゅうどう'], [280, '1930', 'あま']].map(([x, y, s]) => `<circle cx="${x}" cy="90" r="6" style="fill:${C.blue}"/>${T(x, 70, y, 'tx-s')}${T(x, 118, s, 'tx-s')}${T(x, 134, 'ぐも', 'tx-s')}`).join('')}
      ${cap('なまえを たして いった 100ねん')}`,
  };
  F['cld-h-1896'] = {
    alt: '1896ねん、いろつきの え 28まいの こくさい くもずちょう。3つの ことばで かいて ある',
    svg: `${book(30, 30, 130, 110, C.blue)}${[0, 1, 2, 3].map(i => `<rect x="${44 + (i % 2) * 30}" y="${44 + Math.floor(i / 2) * 40}" width="24" height="32" style="fill:${SKY}"/>`).join('')}${puff(59, 70, 0.15)}${cirrus(76, 60, 0.25)}${layer(46, 96, 20, 6)}${puff(89, 108, 0.15)}
      ${T(132, 86, '28まい', 'tx-s')}${T(240, 60, 'フランスご', 'tx-s')}${T(240, 84, 'ドイツご', 'tx-s')}${T(240, 108, 'えいご', 'tx-s')}
      ${cap('1896ねん、せかいで おなじ ずかん')}`,
  };
  F['cld-h-wmo'] = {
    alt: 'しゃしんが ふえて ずかんが おおきく なった。1939ねんは 174まい',
    svg: `${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 18}" y="${40 + i * 10}" width="90" height="70" rx="3" style="fill:#ffffff;stroke:${C.gray};stroke-width:1.5"/>`).join('')}${puff(150, 140, 0.3)}
      ${T(236, 70, '1939ねん', 'tx-s')}${T(236, 92, '174まい', 'tx')}${T(236, 124, '1956ねん', 'tx-s')}${T(236, 144, '2さつ くみ', 'tx')}
      ${cap('しゃしんの ずかんに なった')}`,
  };
  F['cld-h-2017'] = {
    alt: '2017ねん、ずかんは インターネットで みられるように なり、あたらしい くもの とくちょう アスペリタスが くわわった',
    svg: `<rect x="30" y="24" width="150" height="104" rx="8" style="fill:#5b6770"/><rect x="38" y="32" width="134" height="88" style="fill:${SKY}"/>
      <path d="M44 70Q60 56 76 70T108 70T140 70T168 70V96H44Z" style="fill:#c3cacd"/><path d="M60 140H150" style="stroke:#5b6770;stroke-width:6"/>
      ${T(246, 62, 'アスペリタス', 'tx')}${T(246, 86, '（あたらしい）', 'tx-s')}${kid(230, 110, 0.45)}${kid(270, 110, 0.45, { hair: 'pony' })}${T(250, 170, 'しゃしんを おくった ひと', 'tx-s')}
      ${cap('2017ねん、インターネットの ずかん')}`,
  };
  F['cld-h-table'] = {
    alt: 'ねんぴょう：1801ねん ラマルク、1802ねん ハワード、1896ねん こくさい くもずちょう、2017ねん インターネットの ずかん',
    svg: `<path d="M20 90H300" style="stroke:${C.gray};stroke-width:3"/>
      ${[[36, '1801', 'ラマルク'], [96, '1802', 'ハワード'], [160, '1880', 'なまえ'], [222, '1896', 'ずかん'], [286, '2017', 'ネット']].map(([x, y, s], i) => `<circle cx="${x}" cy="90" r="7" style="fill:${i === 1 ? C.orange : C.blue}"/>${T(x, 70, y, 'tx-s')}${T(x, 120, s, 'tx-s')}`).join('')}
      ${cap('くもの なまえの ねんぴょう')}`,
  };
  F['cld-h-look'] = {
    alt: 'そらの くもを、すじ、もくもく、ひろがる の 3つに わけて みる',
    svg: `${sky()}${cirrus(30, 40, 0.7)}${puff(150, 70, 0.5)}${layer(210, 40, 90, 14)}${T(60, 90, 'すじ？', 'tx-s')}${T(150, 90, 'もくもく？', 'tx-s')}${T(256, 76, 'ひろがる？', 'tx-s')}
      ${ground(150)}${kid(160, 110, 0.45, { arms: 'up' })}${cap('3つの かたちに わけて みよう')}`,
  };

  // ---------- ことば ----------
  F['cloud-words'] = {
    alt: 'かんじの 雲。うえが 雨、したが 云',
    svg: `${sky()}<text x="110" y="120" text-anchor="middle" style="font-size:96px;fill:#4a4a4a">雲</text>${T(230, 66, '雨', 'tx-b')}${T(230, 120, '云', 'tx-b')}${T(230, 96, '＋', 'tx-s')}${puff(272, 150, 0.4)}
      ${cap('「くも」は ふるい ことば')}`,
  };
  F['cld-w-kojiki'] = {
    alt: '712ねんの こじきの うたに「くも」が でて くる',
    svg: `${book(40, 40, 120, 90, C.brown)}${T(70, 80, 'こじき', 'tx-s')}${T(130, 80, '712', 'tx-s')}${T(100, 108, '「くも」', 'tx')}${mount(250, 140, 120, 70, '#8fb38a')}${puff(250, 70, 0.5)}
      ${cap('1300ねん まえの うたにも くも')}`,
  };
  F['cld-w-origin'] = {
    alt: 'くもの ごげんには、こもる から という せつと、みずを くむ から という せつが ある',
    svg: `${box(10, 20, 144, 136, '#eef6f8')}${box(166, 20, 144, 136, '#eef6f8')}${T(82, 44, '「こもる」から？', 'tx')}${T(238, 44, '「くむ」から？', 'tx')}
      ${mount(82, 140, 100, 56, '#8fb38a')}${layer(36, 100, 92, 18)}
      ${puff(238, 92, 0.5)}${up(238, 146, 106, C.blue)}${T(238, 166 - 4, '', 'tx-s')}
      ${cap('どちらも「せつ」で、きまって いない')}`,
  };
  F['cld-w-kanji'] = {
    alt: '雲の したの 云は、もともと くもの じ。くもが うずを まいて のぼる すがた',
    svg: `<text x="70" y="120" text-anchor="middle" style="font-size:80px;fill:#4a4a4a">雲</text>${A('M120 90H150')}<text x="196" y="120" text-anchor="middle" style="font-size:80px;fill:#4a4a4a">云</text>
      <path d="M260 140Q246 120 262 108Q280 96 266 80Q256 70 270 56" style="fill:none;stroke:${C.blue};stroke-width:4;stroke-linecap:round"/>${T(270, 160, 'うずまく くも', 'tx-s')}
      ${cap('「云」は もともと くもの じ')}`,
  };
  F['cld-w-setsumon'] = {
    alt: 'むかしの じしょは、くもを「やまや かわの き」と せつめいした',
    svg: `${mount(110, 160, 160, 90, '#8fb38a')}<path d="M20 166Q90 150 160 162T300 160" style="fill:none;stroke:${C.blue};stroke-width:6"/>${up(110, 76, 44, C.gray)}${up(220, 150, 60, C.gray)}${puff(170, 40, 0.6)}
      ${T(260, 30, 'やまや かわの き', 'tx-s')}${cap('やまや かわから のぼる もの')}`,
  };
  F['cld-w-cloud'] = {
    alt: 'えいごの クラウドは、もとは いわの かたまり。もくもくの くもが いわに にて いた',
    svg: `<path d="M30 150Q26 110 60 100Q70 76 100 84Q130 70 140 100Q160 110 150 150Z" style="fill:#a89a8a"/>${T(90, 172 - 4, 'いわの かたまり', 'tx-s')}
      ${T(170, 112, '→', 'tx-b')}${sky(196, 50, 116, 110)}${puff(254, 130, 0.8)}${T(254, 172 - 4, 'くも（1300ねんごろ）', 'tx-s')}
      ${T(160, 30, 'クラウド', 'tx')}${cap('クラウドは もと いわの かたまり')}`,
  };
  F['cld-w-welkin'] = {
    alt: 'ふるい えいごで くもは ウェオルカン。いまは そらを あらわす ウェルキンに のこる。スカイも もとは くも',
    svg: `${sky()}${puff(80, 70, 0.6)}${T(80, 100, 'ウェオルカン', 'tx-s')}${A('M130 60H170')}${T(236, 64, 'ウェルキン（そら）', 'tx-s')}${puff(80, 140, 0.6)}${T(80, 166, 'スカイ（くも）', 'tx-s')}${A('M130 132H170')}${T(236, 136, 'スカイ（そら）', 'tx-s')}
      ${cap('くもの ことばが そらの ことばに')}`,
  };
  F['cld-w-kenun'] = {
    alt: 'けんうんは 1964ねんから「絹雲」と かいたが、1988ねんに「巻雲」に もどった',
    svg: `<path d="M20 110H300" style="stroke:${C.gray};stroke-width:3"/>${[[50, '〜1964'], [160, '1964〜1988'], [270, '1988〜']].map(([x, y]) => `<circle cx="${x}" cy="110" r="6" style="fill:${C.blue}"/>${T(x, 138, y, 'tx-s')}`).join('')}
      <text x="50" y="80" text-anchor="middle" style="font-size:30px;fill:#4a4a4a">巻雲</text><text x="160" y="80" text-anchor="middle" style="font-size:30px;fill:#4a4a4a">絹雲</text><text x="270" y="80" text-anchor="middle" style="font-size:30px;fill:#4a4a4a">巻雲</text>
      ${cap('24ねん だけ「絹雲」だった')}`,
  };
  F['cld-w-nyudo'] = {
    alt: 'あたまが まるく もりあがった くもが、おおきな ひとが たって いるように みえるので にゅうどうぐも',
    svg: `${sky()}${tower(110, 160, 130, 0.9, '#ffffff', false)}<circle cx="96" cy="58" r="3" class="coal"/><circle cx="122" cy="58" r="3" class="coal"/><path d="M100 72q9 6 18 0" class="ln thin" style="fill:none"/>
      ${T(240, 70, 'ぼうずあたまの', 'tx-s')}${T(240, 88, 'おおおとこ？', 'tx')}${ground(160)}
      ${cap('まるい あたまの おおきな ひとみたい')}`,
  };
  F['cld-w-taro'] = {
    alt: 'にゅうどうぐもの ちほうの よびな。かんとうの ばんどうたろう、かんさいの たじまたろう、きゅうしゅうの ひこたろう',
    svg: `${[[60, 'ばんどう', 'かんとう'], [160, 'たじま', 'かんさい'], [260, 'ひこ', 'きゅうしゅう']].map(([x, a, b]) => `${tower(x, 120, 80, 0.5, '#ffffff', false)}${T(x, 140, a + 'たろう', 'tx-s')}${T(x, 158, '（' + b + '）', 'tx-s')}`).join('')}
      ${cap('ちほうごとの「〇〇たろう」')}`,
  };
  F['cld-w-iwashi'] = {
    alt: 'うろこのような いわしぐも。いわしが たくさん とれる しるしと いわれた',
    svg: `${sky(0, 0, 320, 100)}${scales(40, 24, 10, 4, 6)}<rect x="0" y="100" width="320" height="76" style="fill:#9cc3d6"/>
      ${[[60, 130], [96, 140], [130, 126], [170, 144], [206, 130], [244, 140]].map(([x, y]) => fish(x, y, 0.8)).join('')}
      ${cap('いわしぐもは たいりょうの しるし？')}`,
  };
  F['cld-w-names'] = {
    alt: 'おなじ くもでも、いわしの むれ、さばの もよう、さかなの うろこ、ひつじの むれと、いろいろに みえる',
    svg: `${sky(80, 50, 160, 70)}${scales(96, 66, 7, 3, 5)}
      ${T(50, 30, 'いわし？', 'tx-s')}${T(270, 30, 'さば？', 'tx-s')}${T(50, 150, 'うろこ？', 'tx-s')}${T(270, 150, 'ひつじ？', 'tx-s')}
      ${fish(50, 50, 0.7)}${fish(270, 50, 0.7, '#6f8fa6')}${puff(270, 138, 0.25)}
      ${cap('みる ひとで よびなが かわる')}`,
  };
  F['cld-w-look'] = {
    alt: 'かぞくで うろこぐもを みて、なにに みえるか いいあう',
    svg: `${sky()}${scales(80, 30, 9, 3, 6)}${ground(150)}${adult(100, 96, 0.5)}${kid(160, 110, 0.45, { arms: 'up' })}${kid(210, 112, 0.42, { hair: 'pony' })}
      ${say(222, 86, 90, 26, 'ひつじ！', 214, 110)}${cap('なにに みえるか いいあおう')}`,
  };
})();
