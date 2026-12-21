// ふねの絵（ship-basics と shp- きほん、shp-bb- こぶ（球状船首）、shp-ll- 満載喫水線、shp-lt- よるの あかり、shp-hi- れきし、shp-wd- ことば）。部品は figures-kit2.js。
// 色の約束：うみ・みず＝みずいろ（うえの なみせんは あお）、ふねの どう＝こい あおねずみ、ふなぞこ＝あか、ブリッジ（へや）＝しろ、てつ＝はいいろ、
// ちから（うきあがる・みずあつ）＝みどりの やじるし、おもさ＝ちゃいろの やじるし、よる＝こんいろの いた、さげん（ひだり）の あかり＝あか、うげん（みぎ）の あかり＝みどり、しろい あかり＝うすきいろ。
(() => {
  const F = (window.AHA_FIGURES = window.AHA_FIGURES || {});
  const { C, T, A, L, cap, sub, box, kid, adult, face, drop, dot, star, ng, ok, chip, bar, say, flow, moon } = window.AHA_KIT2;
  const HULL = '#55687a', DECK = '#3f4d5a', BOTTOM = C.red, SEA = C.waterL, SEAL = C.water, IRON = '#8c979b';
  const NIGHT = C.night, LRED = '#d9534f', LGRN = '#3fae6a', LWHT = '#fff6cc';
  const UP = C.green, DOWN = C.brown;
  // いろつきの やじるし
  const go = (d, col, w = 3.5) => {
    // パスの さいごの 2てんを もとめる（M L H V Q C の だいもじだけ）
    const tk = d.match(/[MLHVQC]|-?\d+(?:\.\d+)?/g); let cmd = 'M', cx = 0, cy = 0, px = 0, py = 0; const nums = [];
    const flush = () => {
      if (!nums.length) return;
      if (cmd === 'H') { px = cx; py = cy; cx = nums[nums.length - 1]; }
      else if (cmd === 'V') { px = cx; py = cy; cy = nums[nums.length - 1]; }
      else { const k = nums.length; px = k >= 4 ? nums[k - 4] : cx; py = k >= 4 ? nums[k - 3] : cy; cx = nums[k - 2]; cy = nums[k - 1]; }
      nums.length = 0;
    };
    tk.forEach(s => { if (/[A-Z]/.test(s)) { flush(); cmd = s; } else nums.push(+s); }); flush();
    const x1 = px, y1 = py, x2 = cx, y2 = cy;
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), si = Math.sin(a);
    const Lh = 9 + w * 1.4, H = 4 + w;
    const tx = x2 + c * Lh * 0.5, ty = y2 + si * Lh * 0.5, bx = tx - c * Lh, by = ty - si * Lh;
    return `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/><path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(bx - si * H).toFixed(1)} ${(by + c * H).toFixed(1)}L${(bx + si * H).toFixed(1)} ${(by - c * H).toFixed(1)}Z" style="fill:${col}"/>`;
  };
  const line = (d, col = C.gray, w = 2, dash = '') => `<path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ''}"/>`;
  // みず（y から したへ）。うえに すこし なみ。うえに かさねて かくので、みずの なかの ものは すけて みえる
  const water = (y, x0 = 0, x1 = 320, y1 = 176, op = 0.72) => {
    let d = `M${x0} ${y}`; let x = x0; for (; x + 20 <= x1; x += 20) d += `q5 -3 10 0t10 0`; if (x < x1) d += `H${x1}`;
    return `<path d="${d}V${y1}H${x0}Z" style="fill:${SEA};opacity:${op}"/><path d="${d}" style="fill:none;stroke:${SEAL};stroke-width:2"/>`;
  };
  // かもつせん（よこから、みぎむき）。(x,y) が かんぱん（デッキ）の まんなか。ながさ やく 200*s、かんぱんから ふなぞこまで 50*s
  const ship = (x, y, s = 1, o = {}) => {
    const bulb = o.bulb ? `<ellipse cx="94" cy="43" rx="15" ry="8" style="fill:${BOTTOM};stroke:${DECK};stroke-width:1.5"/>` : '';
    const box2 = o.cargo === false ? '' : [0, 1, 2, 3, 4].map(i => `<rect x="${-40 + i * 25}" y="-16" width="22" height="16" style="fill:${[C.orange, C.blue, C.green, C.red, C.yellow][i]};stroke:${DECK};stroke-width:1"/>`).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${bulb}
      <path d="M-100 0H100L88 44Q86 50 78 50H-92Q-100 50-100 42Z" style="fill:${HULL};stroke:${DECK};stroke-width:1.5"/>
      <path d="M-100 32H95.3L88 44Q86 50 78 50H-92Q-100 50-100 42Z" style="fill:${BOTTOM}"/>
      ${o.mark ? `<circle cx="0" cy="${o.markY || 24}" r="6" style="fill:none;stroke:#fff;stroke-width:1.6"/><path d="M-9 ${o.markY || 24}H9M14 ${(o.markY || 24) - 8}V${(o.markY || 24) + 6}M14 ${(o.markY || 24) - 6}h6M14 ${o.markY || 24}h6M14 ${(o.markY || 24) + 5}h6" style="stroke:#fff;stroke-width:1.6"/>` : ''}
      <rect x="-94" y="-34" width="36" height="34" style="fill:#fff;stroke:${DECK};stroke-width:1.5"/>
      <rect x="-98" y="-42" width="44" height="9" style="fill:#fff;stroke:${DECK};stroke-width:1.5"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${-94 + i * 10}" y="-40" width="6" height="4" style="fill:${C.blue}"/>`).join('')}
      <rect x="-84" y="-56" width="12" height="14" style="fill:${C.red};stroke:${DECK};stroke-width:1.2"/>
      ${box2}
      <path d="M100 0L104 -8H82V0" style="fill:${HULL};stroke:${DECK};stroke-width:1.2"/>
    </g>`;
  };
  // ちいさな ボート（よこから、みぎむき）。(x,y)＝ふちの まんなか
  const boat = (x, y, s = 1, col = C.brown) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0H40Q34 18 20 20H-24Q-36 18-40 0Z" style="fill:${col};stroke:#7a5a3c;stroke-width:1.5"/></g>`;
  // まるきぶね（よこから）
  const maruki = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -4Q-74 14-56 18H58Q74 14 70 -4Z" style="fill:${C.brown};stroke:#7a5a3c;stroke-width:1.5"/><path d="M-62 -4Q-60 6-50 8H50Q62 6 62 -4" style="fill:#7a5a3c"/><path d="M-70 -4H70" style="stroke:#7a5a3c;stroke-width:2"/></g>`;
  // ほの ふね（よこから、みぎむき）
  const sail = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-50 0H52Q44 20 30 22H-36Q-48 20-50 0Z" style="fill:${C.brown};stroke:#7a5a3c;stroke-width:1.5"/>
      <path d="M0 0V-80" style="stroke:#7a5a3c;stroke-width:3"/>
      ${o.flat ? `<path d="M2 -76L2 -6L34 -6Z" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>` : `<path d="M2 -76Q44 -40 30 -6H2Z" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/><path d="M-4 -74Q-40 -40 -28 -6H-4Z" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>`}
    </g>`;
  // がいりん（すいしゃ）の じょうきせん（よこから、みぎむき）
  const paddler = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-80 0H80Q70 22 56 24H-66Q-78 22-80 0Z" style="fill:${C.brown};stroke:#7a5a3c;stroke-width:1.5"/>
      <rect x="-50" y="-22" width="60" height="22" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>
      <rect x="-24" y="-56" width="10" height="34" style="fill:${DECK}"/>
      ${o.smoke === false ? '' : `<circle cx="-14" cy="-64" r="8" style="fill:${C.gray};opacity:.6"/><circle cx="-2" cy="-74" r="10" style="fill:${C.gray};opacity:.45"/>`}
      <circle cx="30" cy="4" r="${o.r || 24}" style="fill:${C.pale};stroke:${C.red};stroke-width:3"/>
      ${[0, 45, 90, 135].map(a => `<path d="M${30 - (o.r || 24) * Math.cos(a * Math.PI / 180)} ${4 - (o.r || 24) * Math.sin(a * Math.PI / 180)}L${30 + (o.r || 24) * Math.cos(a * Math.PI / 180)} ${4 + (o.r || 24) * Math.sin(a * Math.PI / 180)}" style="stroke:${C.red};stroke-width:2.5"/>`).join('')}
    </g>`;
  // スクリュー（うしろから みた はね 3まい）
  const prop = (x, y, r = 14, col = C.yellow) => `<g transform="translate(${x} ${y})">${[0, 120, 240].map(a => `<ellipse cx="0" cy="${-r * 0.55}" rx="${r * 0.32}" ry="${r * 0.55}" transform="rotate(${a})" style="fill:${col};stroke:#a8862a;stroke-width:1"/>`).join('')}<circle r="${r * 0.22}" style="fill:${IRON}"/></g>`;
  // よこから みた スクリュー（ふねの うしろの した）
  const propSide = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0H8" style="stroke:${IRON};stroke-width:3"/><ellipse cx="-2" cy="-7" rx="3" ry="8" style="fill:${C.yellow}"/><ellipse cx="-2" cy="7" rx="3" ry="8" style="fill:${C.yellow}"/></g>`;
  // まんさいきっすいせんの しるし。(x,y)＝まるの まんなか
  const llm = (x, y, s = 1, o = {}) => {
    const g = 14; // せんの かんかく
    const col = o.col || '#fff', bg = o.bg;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${bg ? `<rect x="-60" y="-70" width="170" height="110" rx="6" style="fill:${bg}"/>` : ''}
      <path d="M-50 -52H50" style="stroke:${col};stroke-width:3"/>
      <circle r="28" style="fill:none;stroke:${col};stroke-width:4"/><path d="M-40 0H40" style="stroke:${col};stroke-width:4"/>
      <path d="M62 ${-2 * g - 6}V${2 * g}" style="stroke:${col};stroke-width:3"/>
      <path d="M62 ${-g}h30M62 0h30M62 ${g}h30M62 ${2 * g}h30M62 ${-2 * g}h-26M62 ${-2 * g - 6}h-26" style="stroke:${col};stroke-width:3"/>
      ${o.letters ? `${T(102, -g + 4, 'T', 'tx-w', 'start')}${T(102, 4, 'S', 'tx-w', 'start')}${T(102, g + 4, 'W', 'tx-w', 'start')}${T(102, 2 * g + 4, 'WNA', 'tx-w', 'start')}${T(32, -2 * g + 4, 'F', 'tx-w', 'end')}${T(32, -2 * g - 10, 'TF', 'tx-w', 'end')}` : ''}
    </g>`;
  };
  // うえから みた ふね（へさきが うえ）。(x,y)＝まんなか
  const topShip = (x, y, s = 1, rot = 0, o = {}) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M0 -60Q22 -32 20 -4V46Q20 52 14 52H-14Q-20 52-20 46V-4Q-22 -32 0 -60Z" style="fill:${o.fill || '#dfe6ea'};stroke:${DECK};stroke-width:1.8"/>
      <rect x="-14" y="18" width="28" height="22" rx="3" style="fill:#fff;stroke:${DECK};stroke-width:1.2"/>
      ${o.lights === false ? '' : `<circle cx="-20" cy="-6" r="${o.lr || 6}" style="fill:${LRED}"/><circle cx="20" cy="-6" r="${o.lr || 6}" style="fill:${LGRN}"/>
      <circle cx="0" cy="-26" r="${o.lr || 5}" style="fill:${LWHT};stroke:${C.gray};stroke-width:1"/><circle cx="0" cy="50" r="${o.lr || 5}" style="fill:${LWHT};stroke:${C.gray};stroke-width:1"/>`}
    </g>`;
  // おうぎがた（へさき＝0ど、とけいまわり）。topShip と おなじ むきで つかう
  const wedge = (cx, cy, r, a0, a1, col, op = 0.35, rot = 0) => {
    const p = a => { const t = (a + rot - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" style="fill:${col};opacity:${op}"/>`;
  };
  // よるの いた
  const night = (x = 4, y = 4, w = 312, h = 170) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${NIGHT}"/>`;
  const glow = (x, y, col, r = 7) => `<circle cx="${x}" cy="${y}" r="${r * 2}" style="fill:${col};opacity:.25"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${col}"/>`;
  // よるに みえる ふねの かげ（まえから・よこから）
  const shadowFront = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0H30L22 20H-22Z" style="fill:#1f2a3c"/><rect x="-12" y="-26" width="24" height="26" style="fill:#1f2a3c"/><path d="M0 -26V-60" style="stroke:#1f2a3c;stroke-width:3"/></g>`;
  const tw = (x, y, w, h, rows, cols) => { // ひょう
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>`;
    const rh = h / rows.length;
    rows.forEach((r, i) => { if (i) s += `<path d="M${x} ${y + i * rh}H${x + w}" style="stroke:${C.grayL};stroke-width:1.5"/>`; let cx = x; r.forEach((c, j) => { s += T(cx + cols[j] / 2, y + i * rh + rh / 2 + 5, c, i ? 'tx-s' : 'tx-s'); cx += cols[j]; }); });
    if (rows.length) s = `<rect x="${x}" y="${y}" width="${w}" height="${rh}" rx="6" style="fill:${C.grayL}"/>` + s.replace(/^<rect[^>]*>/, m => m.replace('fill:#fff', 'fill:none'));
    return s;
  };
  const yearChip = (x, y, s, col = C.pale, hw = Math.max(34, s.length * 6.5 + 8)) => `<rect x="${x - hw}" y="${y - 13}" width="${hw * 2}" height="24" rx="12" style="fill:${col}"/>${T(x, y + 4, s, 'tx-s')}`;

  // ---------- きほん ----------
  F['ship-basics'] = {
    alt: 'うみに うかぶ おおきな かもつせん。みずの なかに ふなぞこの あかい ところが しずんで いる',
    svg: `${ship(160, 92, 1.15)}${water(118)}${cap('てつの ふねが、みずに うかぶ')}`,
  };
  F['shp-lump-box'] = {
    alt: 'みずに いれた てつの かたまりは しずむ。おなじ てつを うすい いたの はこに すると うく',
    svg: `${T(80, 28, 'かたまり', 'tx-s')}${T(240, 28, 'はこの かたち', 'tx-s')}
      <rect x="66" y="140" width="28" height="22" rx="3" style="fill:${IRON};stroke:${DECK};stroke-width:1.5"/>${go('M80 70V120', DOWN, 3)}
      <path d="M196 86H284L276 118H204Z" style="fill:${IRON};stroke:${DECK};stroke-width:1.5"/>
      ${water(100, 20, 300, 170)}${ng(116, 150, 10)}${ok(300, 70, 10)}
      ${cap('はこに すると うく')}`,
  };
  F['shp-archimedes'] = {
    alt: 'ふねが みずを おしのける。おしのけた みずの おもさと おなじ ちからで、したから おしあげられる',
    svg: `<path d="M70 60H200L188 104H82Z" style="fill:${IRON};stroke:${DECK};stroke-width:1.5"/>${water(80, 20, 250, 170)}
      <path d="M82 82H192L188 104H82Z" style="fill:${C.blue};opacity:.45"/>${go('M135 160V118', UP, 4)}
      ${T(276, 70, 'おしのけた', 'tx-s')}${T(276, 88, 'みずの', 'tx-s')}${T(276, 106, 'おもさ', 'tx-s')}${L('M246 96H200')}
      ${T(135, 40, 'ういて いる', 'tx-s')}
      ${cap('おしのけた みずの ぶん、おしあげる')}`,
  };
  F['shp-pressure'] = {
    alt: 'ふかい ところほど みずあつが おおきい。ふなぞこを したから おしあげる',
    svg: `<path d="M80 40H240L226 104H94Z" style="fill:${HULL};stroke:${DECK};stroke-width:1.5"/>${water(58, 20, 300, 170)}
      ${[100, 130, 160, 190, 220].map(x => go(`M${x} 160V116`, UP, 3)).join('')}
      ${go('M50 80H78', UP, 2)}${go('M270 80H242', UP, 2)}
      ${T(30, 120, 'あさい', 'tx-s', 'start')}${T(30, 160, 'ふかい', 'tx-s', 'start')}
      ${cap('ふかいほど つよく おす')}`,
  };
  F['shp-displacement'] = {
    alt: 'てんびんの かたほうに ふね、もうかたほうに ふねが おしのけた みずの かたまり。つりあって いる',
    svg: `<path d="M160 50V150M100 150H220" style="stroke:${C.gray};stroke-width:4"/><path d="M60 56H260" style="stroke:${C.gray};stroke-width:4"/><circle cx="160" cy="56" r="6" style="fill:${C.gray}"/>
      <path d="M60 56V80M260 56V80" style="stroke:${C.gray};stroke-width:2"/>
      ${ship(60, 92, 0.32, { cargo: false })}
      <rect x="226" y="82" width="68" height="34" rx="4" style="fill:${SEA};stroke:${SEAL};stroke-width:2"/>
      ${T(60, 136, 'ふね', 'tx-s')}${T(260, 136, 'おしのけた みず', 'tx-s')}
      ${cap('ふねの おもさ ＝ おしのけた みず')}`,
  };
  F['shp-edo-calc'] = {
    alt: 'えどじだいの ほん。はこ ひとつぶんの みずの おもさから、ふねに つめる おもさを けいさんした',
    svg: `<rect x="40" y="40" width="110" height="120" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/><path d="M95 40V160" style="stroke:${C.brown};stroke-width:1.5"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${54 + i * 8} 56V140" style="stroke:${C.gray};stroke-width:2;stroke-dasharray:6 4"/>`).join('')}
      <rect x="196" y="58" width="60" height="60" style="fill:${SEA};stroke:${SEAL};stroke-width:2"/>${T(226, 140, 'みず ひとはこ', 'tx-s')}
      ${go('M160 90H186', C.gray, 2.5)}
      ${cap('みずの おもさで けいさん')}`,
  };
  F['shp-fresh'] = {
    alt: 'うみの ふねと かわの ふね。かわの みずの ほうが かるいので、おなじ ふねが すこし ふかく しずむ',
    svg: `${T(80, 24, 'うみ', 'tx-s')}${T(240, 24, 'かわ', 'tx-s')}
      ${ship(80, 70, 0.6)}${water(96, 4, 156)}
      ${ship(240, 78, 0.6)}<g>${water(96, 164, 316).replace(new RegExp(SEA, 'g'), '#e4eef0')}</g>
      <path d="M160 30V172" style="stroke:${C.gray};stroke-width:1.5;stroke-dasharray:4 4"/>
      ${go('M300 54V72', DOWN, 2.5)}
      ${cap('かわでは すこし ふかく しずむ')}`,
  };
  F['shp-ballast'] = {
    alt: 'からの おおきな ふねは ういて ふらふら。ふなぞこの タンクに うみの みずを いれて おもしに する',
    svg: `${T(80, 24, 'から', 'tx-s')}${T(240, 24, 'みずを いれる', 'tx-s')}
      <g transform="translate(80 60) rotate(-6)">${ship(0, 0, 0.6, { cargo: false })}</g>${water(108, 4, 156)}
      ${ship(240, 76, 0.6, { cargo: false })}<rect x="186" y="96" width="108" height="9" rx="2" style="fill:${C.blue}"/>${water(100, 164, 316)}
      ${cap('うみの みずで おもしを する')}`,
  };
  F['shp-fish'] = {
    alt: 'さかなの うきぶくろと、ふねの バラストタンク。なかに いれる ものの りょうで うきかたを かえる',
    svg: `<ellipse cx="90" cy="96" rx="60" ry="28" style="fill:${C.orange}"/><path d="M150 96L176 74V118Z" style="fill:${C.orange}"/><circle cx="50" cy="90" r="4" class="coal"/>
      <ellipse cx="96" cy="98" rx="26" ry="9" style="fill:#fff;stroke:${C.gray};stroke-width:1.5"/>${T(96, 146, 'うきぶくろ', 'tx-s')}
      ${ship(250, 80, 0.45, { cargo: false })}<rect x="210" y="94" width="80" height="7" rx="2" style="fill:${C.blue}"/>${T(250, 146, 'タンク', 'tx-s')}
      ${cap('なかみの りょうで うきかたを かえる')}`,
  };
  F['shp-stop'] = {
    alt: 'おおきな ふねは、とまろうと してから とまるまで、やく 15ふん、やく 3キロ すすむ',
    svg: `${ship(60, 74, 0.4)}${water(96)}
      ${go('M110 120H290', C.gray, 3)}${T(200, 144, 'やく 3キロ', 'tx')}${T(200, 166, 'やく 15ふん', 'tx-s')}
      ${cap('すぐには とまれない')}`,
  };
  F['shp-screw'] = {
    alt: 'ふねの うしろの みずの なかで、スクリューが まわって みずを うしろへ おす',
    svg: `${ship(170, 56, 0.9, { cargo: false })}${propSide(76, 98, 1.6)}
      ${go('M60 98H18', SEAL, 3)}${go('M66 84H30', SEAL, 2)}${go('M66 112H30', SEAL, 2)}
      ${water(70)}${T(76, 146, 'スクリュー', 'tx-s')}
      ${cap('うしろで まわって みずを おす')}`,
  };
  F['shp-look'] = {
    alt: 'おふろで くらべる。まるめた アルミホイルの たまは しずみ、ふねの かたちの ホイルは うく',
    svg: `<rect x="20" y="60" width="280" height="100" rx="20" style="fill:#fff;stroke:${C.gray};stroke-width:2"/>
      ${water(84, 28, 292, 152)}
      <circle cx="100" cy="140" r="9" style="fill:#d7dde0;stroke:${C.gray};stroke-width:1.5"/>${T(100, 52, 'たま', 'tx-s')}
      <path d="M190 74H250L242 90H198Z" style="fill:#d7dde0;stroke:${C.gray};stroke-width:1.5"/>${T(220, 52, 'ふね', 'tx-s')}
      ${cap('どっちが うくか よそう しよう')}`,
  };

  // ---------- こぶ（きゅうじょうせんしゅ） ----------
  F['ship-bulbous-bow'] = {
    alt: 'おおきな ふねの さきの みずの なかに、まるく つきでた こぶが ある',
    svg: `${ship(140, 74, 1.1, { bulb: true })}${water(106)}${L('M256 136L286 152')}${T(290, 166, 'こぶ', 'tx', 'end')}${cap('みずの なかに まるい こぶ')}`,
  };
  const wakeTop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M40 0Q0 -40 -120 -70M40 0Q0 40 -120 70" style="fill:none;stroke:${SEAL};stroke-width:3"/>
      ${[1, 2, 3].map(i => `<path d="M${40 - i * 40} ${-i * 18}q-6 -10 -18 -14M${40 - i * 40} ${i * 18}q-6 10 -18 14" style="fill:none;stroke:${SEAL};stroke-width:2"/>`).join('')}
      <path d="M40 0L22 -10H-60V10H22Z" style="fill:${HULL}"/></g>`;
  F['shp-bb-wake'] = {
    alt: 'うえから みた ふね。へさきから ハの じに なみが ひろがる。なみを つくる ぶん、うしろへ ひっぱられる',
    svg: `<rect x="4" y="4" width="312" height="168" rx="10" style="fill:${SEA}"/>${wakeTop(220, 90, 1.2)}${go('M300 90H276', C.gray, 3)}${go('M60 150H24', DOWN, 3)}${T(110, 164, 'すすみにくい', 'tx-s')}${cap('なみを たてると すすみにくい')}`,
  };
  F['shp-bb-two'] = {
    alt: 'ふねを うしろへ ひっぱる ちからは 2つ。みずが ふねの はだを こする ちからと、なみを つくる ちから。おおきさは だいたい おなじ',
    svg: `${bar(90, 60, 120, 30, C.blue, 'こする', '')}${bar(90, 110, 120, 30, SEAL, 'なみ', '')}
      ${T(270, 112, 'だいたい', 'tx-s')}${T(270, 130, 'おなじ', 'tx-s')}
      ${cap('こする ちからと なみの ちから')}`,
  };
  const wave = (x0, x1, y, amp, len, ph = 0, col = SEAL, w = 3) => { let d = ''; for (let x = x0; x <= x1; x += 2) { const yy = y - amp * Math.sin((x - x0) / len * 2 * Math.PI + ph); d += (d ? 'L' : 'M') + x + ' ' + yy.toFixed(1); } return line(d, col, w); };
  F['shp-bb-cancel'] = {
    alt: 'ふねの なみ（あお）と、こぶの なみ（だいだい）。やまと たにが さかさまに かさなると、きえて たいらに なる',
    svg: `${T(36, 40, 'ふね', 'tx-s', 'start')}${wave(80, 300, 36, 14, 80)}
      ${T(36, 88, 'こぶ', 'tx-s', 'start')}${wave(80, 300, 84, 14, 80, Math.PI, C.orange)}
      ${T(36, 140, 'あわせる', 'tx-s', 'start')}${line('M80 136H300', C.green, 3)}${T(190, 160, 'たいらに なる', 'tx-s')}
      ${cap('やまと たにで うちけす')}`,
  };
  F['shp-bb-size'] = {
    alt: 'こぶの おおきさは、ふね ぜんたいが おしのける みずの やく 50ぶんの 1',
    svg: `${ship(150, 60, 1.05, { bulb: true })}${water(96)}<circle cx="249" cy="105" r="24" style="fill:none;stroke:${C.orange};stroke-width:3"/>${T(150, 160, 'ふね ぜんたいの やく 50ぶんの 1', 'tx-s')}${cap('こぶは ちいさい')}`,
  };
  F['shp-bb-bubble'] = {
    alt: 'シャボンだまの にじいろも、ひかりの なみの やまと たにが かさなって できる',
    svg: `<circle cx="100" cy="90" r="56" style="fill:#eef6f8;stroke:${C.purple};stroke-width:3"/><path d="M60 70q40 -26 80 0" style="fill:none;stroke:${C.yellow};stroke-width:5;opacity:.7"/><path d="M58 96q42 -22 84 0" style="fill:none;stroke:${C.pink};stroke-width:5;opacity:.7"/><path d="M62 120q38 -16 76 0" style="fill:none;stroke:${C.blue};stroke-width:5;opacity:.7"/>
      ${wave(190, 300, 70, 10, 50)}${wave(190, 300, 110, 10, 50, Math.PI, C.orange)}
      ${cap('ひかりの なみも かさなる')}`,
  };
  F['shp-bb-1867'] = {
    alt: '1867ねん、フルードは へさきの ふくらんだ もけい「スワン」と、ほそい もけい「レイブン」を かわで くらべた',
    svg: `${yearChip(160, 24, '1867ねん')}
      <path d="M30 70H200L240 78L200 86H30Z" style="fill:${C.gray};stroke:${DECK};stroke-width:1.5"/>${T(270, 84, 'レイブン', 'tx-s')}
      <path d="M30 120H196Q244 120 244 128Q244 136 196 136H30Z" style="fill:#fff;stroke:${DECK};stroke-width:1.5"/>${T(270, 134, 'スワン', 'tx-s')}
      ${cap('ふくらんだ へさきを ためす')}`,
  };
  F['shp-bb-1923'] = {
    alt: '1923ねん、アメリカの テイラーは 43の ふねの かたちを ためしたが、りくつが なく ききめは わからなかった',
    svg: `${yearChip(160, 24, '1923ねん')}
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${30 + (i % 4) * 70} ${54 + Math.floor(i / 4) * 34}h40q${8 + i} 0 ${8 + i} 8t-${8 + i} 8h-40z" style="fill:${C.grayL};stroke:${C.gray};stroke-width:1.5"/>`).join('')}
      ${cap('はかった だけでは わからない')}`,
  };
  F['shp-bb-hiraga'] = {
    alt: 'ぐんかんを せっけいした ひらがゆずるの しりょうにも、こぶの じっけんの データが のこって いる',
    svg: `<rect x="60" y="40" width="120" height="120" rx="4" style="fill:${C.pale};stroke:${C.brown};stroke-width:2"/>
      ${[0, 1, 2, 3].map(i => `<path d="M76 ${64 + i * 22}H164" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      <path d="M200 120H280L292 112Q300 106 292 102L280 96H200Z" style="fill:${C.gray};stroke:${DECK};stroke-width:1.5"/><ellipse cx="290" cy="118" rx="10" ry="6" style="fill:${BOTTOM}"/>
      ${cap('むかしの しりょうにも こぶ')}`,
  };
  F['shp-bb-1961'] = {
    alt: '1961ねん、くれないまるで こぶの ついた ほんものの ふねを はしらせて ためした',
    svg: `${yearChip(270, 22, '1961ねん')}${ship(160, 74, 0.95, { bulb: true, cargo: false })}${water(108)}${cap('ほんものの ふねで ためす')}`,
  };
  F['shp-bb-042'] = {
    alt: 'もけいの じっけんで、なみの ちからが もとの やく 10ぶんの 4に へった',
    svg: `${bar(100, 60, 180, 30, SEAL, 'こぶなし', '')}${bar(100, 110, 76, 30, C.green, 'こぶあり', '')}${T(200, 132, 'やく 10ぶんの 4', 'tx-s', 'start')}${cap('なみの ちからが へる')}`,
  };
  F['shp-bb-1962'] = {
    alt: '1962ねん、いぬい たかおが アメリカで はっぴょうし、10ねんも たたずに せかいの ふねに こぶが ついた',
    svg: `${yearChip(160, 24, '1962ねん')}${adult(70, 60, 0.8, { shirt: C.blue })}${say(110, 50, 80, 30, 'こぶで けす', 80, 70)}
      <circle cx="250" cy="96" r="44" style="fill:${SEA};stroke:${SEAL};stroke-width:2"/><path d="M216 80q20 -10 30 6t30 -4M220 110q24 6 30 -4t24 6" style="fill:none;stroke:${C.green};stroke-width:4"/>
      ${cap('せかいに ひろまる')}`,
  };
  F['shp-bb-table'] = {
    alt: 'こぶの れきしの ひょう。1867ねん フルード、1961ねん くれないまる、1962ねん いぬいの はっぴょう',
    svg: `${tw(20, 20, 280, 150, [['とし', 'だれ', 'なにを'], ['1867', 'フルード', 'ためす'], ['1961', 'いぬい', 'ほんもので'], ['1962', 'いぬい', 'せかいへ']], [70, 100, 110])}`,
  };
  F['shp-bb-speed'] = {
    alt: 'こぶの ききめは ふねの はやさで かわる。きめた はやさで いちばん よく きく',
    svg: `${L('M50 150H290', 'ln')}${L('M50 150V40', 'ln')}${line('M60 70Q120 74 160 130Q200 74 280 70', C.green, 3)}${dot(160, 130, 6, C.orange)}${T(160, 168, 'きめた はやさ', 'tx-s')}${T(36, 60, 'なみ', 'tx-s')}${cap('はやさで ききめが かわる')}`,
  };
  F['shp-bb-look'] = {
    alt: 'みなとの ふねの へさきの みずの あたりを きしから みる。おふろでは ゆび 1ぽんと 2ほんの なみを くらべる',
    svg: `${ship(120, 50, 0.7, { bulb: true })}${water(78, 4, 220)}${kid(270, 70, 0.8)}${L('M250 84L212 92')}
      ${T(270, 160, 'きしから みる', 'tx-s')}
      ${cap('へさきの なみを みて みよう')}`,
  };

  // ---------- まんさいきっすいせん ----------
  F['ship-load-line'] = {
    alt: 'ふねの よこの まんなか、みずの ちかくに、よこせんの とおった まると、はしごの ような よこせんが かいて ある',
    svg: `<rect x="4" y="4" width="312" height="168" rx="8" style="fill:${HULL}"/>${llm(120, 86, 1, { letters: true })}${water(130, 4, 316, 172)}${cap('まんさい きっすいせんの しるし')}`,
  };
  F['shp-draft'] = {
    alt: 'にもつを つむほど ふねは しずむ。みずの なかに はいって いる ふかさを きっすいと いう',
    svg: `${T(80, 24, 'から', 'tx-s')}${T(240, 24, 'つんだ', 'tx-s')}
      ${ship(80, 72, 0.6, { cargo: false })}${water(92, 4, 156)}${line('M140 92V102', C.orange, 3)}
      ${ship(240, 84, 0.6)}${water(92, 164, 316)}${line('M300 92V114', C.orange, 3)}
      ${T(160, 160, 'みずに はいる ふかさ ＝ きっすい', 'tx-s')}
      ${cap('つむほど しずむ')}`,
  };
  F['shp-ll-mark'] = {
    alt: 'まんさいきっすいせん。ここより ふかく しずむほど つんでは いけない せん',
    svg: `<rect x="4" y="4" width="312" height="168" rx="8" style="fill:${HULL}"/>${llm(110, 90, 1)}${water(120, 4, 316, 172)}${go('M250 50V76', C.yellow, 3)}${T(250, 40, 'ここまで', 'tx-w')}${cap('ここまでしか しずめない')}`,
  };
  F['shp-ll-s'] = {
    alt: 'まるの まんなかを とおる せんが、なつの うみの せん。みずが この せんより うえに きては いけない',
    svg: `<rect x="4" y="4" width="312" height="168" rx="8" style="fill:${HULL}"/>${llm(110, 86, 1)}<path d="M60 86H160" style="stroke:${C.yellow};stroke-width:5"/>${T(250, 92, 'なつの うみ', 'tx-w')}${water(110, 4, 316, 172)}${cap('まるの せんが なつの うみ')}`,
  };
  F['shp-ll-table'] = {
    alt: 'せんの いみの ひょう。たんすいは うえ、ねったいは すこし うえ、なつは まるの まんなか、ふゆは した',
    svg: `${tw(20, 14, 280, 160, [['しるし', 'いみ', 'ばしょ'], ['TF・F', 'たんすい', 'うえ'], ['T', 'ねったい', 'すこし うえ'], ['S', 'なつ', 'まんなか'], ['W・WNA', 'ふゆ', 'した']], [80, 100, 100])}`,
  };
  F['shp-ll-fresh'] = {
    alt: 'うみで つんだ ふねが かわの みなとに はいると、かわの みずは かるいので すこし しずむ。たんすいの せんが うえに ある',
    svg: `${T(80, 24, 'うみ', 'tx-s')}${T(240, 24, 'かわ', 'tx-s')}
      <rect x="20" y="40" width="120" height="110" style="fill:${HULL}"/>${llm(60, 100, 0.55)}${water(100, 20, 140, 150)}
      <rect x="180" y="40" width="120" height="110" style="fill:${HULL}"/>${llm(220, 110, 0.55)}${water(94, 180, 300, 150).replace(new RegExp(SEA, 'g'), '#e4eef0')}
      ${cap('かわでは たんすいの せんまで')}`,
  };
  F['shp-ll-winter'] = {
    alt: 'ふゆの うみの せんは なつの せんより した。ふゆは なつより すこししか つめない',
    svg: `${T(80, 24, 'なつ', 'tx-s')}${T(240, 24, 'ふゆ', 'tx-s')}
      ${ship(80, 80, 0.6)}${water(100, 4, 156)}
      ${ship(240, 72, 0.6, { cargo: false })}<rect x="216" y="62" width="40" height="10" style="fill:${C.orange}"/>${water(100, 164, 316)}${sun(150, 40, 10)}<g>${[0, 1, 2].map(i => `<path d="M${280 + i * 10} 30l6 6m0 -6l-6 6" style="stroke:${C.blue};stroke-width:2"/>`).join('')}</g>
      ${cap('ふゆは すこし しか つめない')}`,
  };
  function sun(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${C.yellow}"/>`; }
  F['shp-ll-timber'] = {
    alt: 'かんぱんに ざいもくを つむ ふねには、たての せんの うしろがわに べつの せんが かかれる',
    svg: `<rect x="4" y="4" width="312" height="168" rx="8" style="fill:${HULL}"/>${llm(150, 90, 0.9)}
      <path d="M100 ${90 - 14 * 0.9}h-30M100 90h-30M100 ${90 + 14 * 0.9}h-30M100 ${90 - 28 * 0.9}V${90 + 20}" style="stroke:${C.yellow};stroke-width:3"/>
      ${[0, 1, 2].map(i => `<rect x="${30 + i * 8}" y="${30 - i * 6}" width="60" height="10" rx="5" style="fill:${C.brown}"/>`).join('')}
      ${cap('ざいもくの ふねの せん')}`,
  };
  F['shp-ll-venice'] = {
    alt: '12せいきの ベネチアの ふねには、もう じゅうじの しるしが つけられて いた',
    svg: `${yearChip(160, 24, '12せいき')}${sail(160, 110, 0.9)}<path d="M150 116h20M160 108v16" style="stroke:#fff;stroke-width:3"/>${water(120)}${cap('むかしの しるし')}`,
  };
  F['shp-ll-coffin'] = {
    alt: '19せいきの イギリスには、にもつを つみすぎた あぶない ふねが あった。しずみそうに なって いる',
    svg: `<g transform="translate(160 86) rotate(8)">${ship(0, 0, 0.9)}<rect x="-40" y="-36" width="110" height="20" style="fill:${C.orange};stroke:${DECK};stroke-width:1"/><rect x="-30" y="-52" width="80" height="16" style="fill:${C.blue};stroke:${DECK};stroke-width:1"/></g>${water(88)}
      ${go('M160 20V40', DOWN, 3)}
      ${cap('つみすぎて しずむ ふね')}`,
  };
  F['shp-ll-lloyds'] = {
    alt: '1835ねん、ふねを けんさする ロイズが つむ りょうの ひょうを つくったが、つかったのは けんさした ふねだけ',
    svg: `${yearChip(160, 24, '1835ねん')}<rect x="50" y="48" width="100" height="110" rx="4" style="fill:#fff;stroke:${C.gray};stroke-width:2"/>${[0, 1, 2, 3].map(i => `<path d="M64 ${70 + i * 22}H136" style="stroke:${C.gray};stroke-width:2"/>`).join('')}
      ${ship(240, 90, 0.35, { cargo: false })}${ok(240, 66, 10)}${ship(240, 140, 0.35, { cargo: false })}${ng(240, 120, 8)}
      ${cap('けんさした ふねだけ')}`,
  };
  F['shp-ll-plimsoll'] = {
    alt: 'こっかいぎいんの プリムソルが、ふねの あんぜんを しらべて うったえた',
    svg: `${adult(100, 50, 0.95, { shirt: C.purple })}${say(150, 40, 140, 40, 'つみすぎを とめよう', 120, 70)}${llm(230, 130, 0.45, { col: HULL })}${cap('プリムソルが うったえた')}`,
  };
  F['shp-ll-timeline'] = {
    alt: '1876ねん しるしが ぎむに、1894ねん せんの いちが きまり、1906ねん がいこくの ふねにも',
    svg: `${L('M30 100H290', 'ln')}${[[60, '1876'], [160, '1894'], [260, '1906']].map(([x, y]) => `${dot(x, 100, 7, C.orange)}${T(x, 84, y + 'ねん', 'tx-s')}`).join('')}
      ${T(60, 130, 'ぎむに', 'tx-s')}${T(160, 130, 'いちが', 'tx-s')}${T(160, 148, 'きまる', 'tx-s')}${T(260, 130, 'がいこくの', 'tx-s')}${T(260, 148, 'ふねにも', 'tx-s')}
      ${cap('きまりが できるまで')}`,
  };
  F['shp-ll-table2'] = {
    alt: 'まんさいきっすいせんの れきしの ひょう',
    svg: `${tw(14, 10, 292, 166, [['とし', 'だれ', 'なにを'], ['12せいき', 'ベネチア', 'じゅうじ'], ['1835', 'ロイズ', 'ひょう'], ['1876', 'プリムソル', 'ぎむに'], ['1906', 'イギリス', 'がいこくにも'], ['1930', 'くにどうし', 'じょうやく']], [86, 106, 100])}`,
  };
  F['shp-ll-1930'] = {
    alt: '1930ねん、くにどうしで おなじ せんを つかう やくそく（じょうやく）が できた',
    svg: `${yearChip(160, 24, '1930ねん')}<circle cx="160" cy="100" r="50" style="fill:${SEA};stroke:${SEAL};stroke-width:2"/>${llm(150, 100, 0.5, { col: HULL })}
      ${[0, 60, 120, 180, 240, 300].map(a => `<rect x="${160 + 70 * Math.cos(a * Math.PI / 180) - 10}" y="${100 + 60 * Math.sin(a * Math.PI / 180) - 7}" width="20" height="14" style="fill:${[C.red, C.blue, C.green, C.yellow, C.purple, C.orange][a / 60]}"/>`).join('')}
      ${cap('せかいで おなじ せん')}`,
  };
  F['shp-ll-same'] = {
    alt: 'みえない きまりを みえる せんに する。ふねの しるし、えきの てんじブロックの うちがわの せん、タイヤの みぞの しるし',
    svg: `<rect x="14" y="40" width="88" height="90" rx="6" style="fill:${HULL}"/>${llm(48, 90, 0.4)}${T(58, 150, 'ふね', 'tx-s')}
      <rect x="116" y="40" width="88" height="90" rx="6" style="fill:#d9dde0"/><rect x="132" y="54" width="56" height="56" style="fill:${C.yellow}"/>${[0, 1, 2].map(i => `<rect x="${138 + i * 18}" y="60" width="8" height="44" rx="4" style="fill:#c9a237"/>`).join('')}<path d="M132 104H188" style="stroke:#c9a237;stroke-width:6"/>${T(160, 150, 'ホーム', 'tx-s')}
      <rect x="218" y="40" width="88" height="90" rx="44" style="fill:#3a3a3a"/>${[0, 1, 2].map(i => `<rect x="${240 + i * 16}" y="60" width="8" height="50" style="fill:#555"/>`).join('')}<rect x="236" y="80" width="48" height="8" style="fill:#777"/>${T(262, 150, 'タイヤ', 'tx-s')}
      ${cap('みえる せんで ここまでを しめす')}`,
  };
  F['shp-ll-look'] = {
    alt: 'みなとで ふねの よこの しるしを きしから さがす。つんだ ふねと からの ふねで みずと しるしの あいだを くらべる',
    svg: `${ship(110, 72, 0.75, { mark: true, markY: 26 })}${water(100, 4, 230)}${kid(268, 70, 0.8)}${L('M250 84L130 94')}${cap('しるしを さがそう')}`,
  };

  // ---------- よるの あかり ----------
  F['ship-lights'] = {
    alt: 'よるの うみを すすむ ふね。ひだりに あかい あかり、みぎに みどりの あかり、たかい ところと うしろに しろい あかり',
    svg: `${night()}${moon(280, 30, 12)}${topShip(160, 92, 1.1, 0)}${T(70, 96, 'ひだり', 'tx-w')}${T(252, 96, 'みぎ', 'tx-w')}${cap('ひだりは あか、みぎは みどり')}`,
  };
  F['shp-lt-side'] = {
    alt: 'うえから みた ふね。ひだりの あかい あかりは ひだりまえを、みぎの みどりの あかりは みぎまえを てらす',
    svg: `${night()}${wedge(160, 100, 90, -112.5, 0, LRED)}${wedge(160, 100, 90, 0, 112.5, LGRN)}${topShip(160, 104, 0.9, 0, { lr: 5 })}${T(40, 40, 'あか', 'tx-w', 'start')}${T(280, 40, 'みどり', 'tx-w', 'end')}${cap('ひだりは あか、みぎは みどり')}`,
  };
  F['shp-lt-mast'] = {
    alt: 'たかい ところの しろい マストとうは、まえの ひろい はんい（225ど）を てらす',
    svg: `${night()}${wedge(160, 100, 90, -112.5, 112.5, LWHT, 0.4)}${topShip(160, 104, 0.9, 0, { lr: 5 })}${T(160, 30, 'しろ', 'tx-w')}${cap('しろい あかりが まえを てらす')}`,
  };
  F['shp-lt-circle'] = {
    alt: 'まえを てらす しろい あかりと、うしろを てらす しろい あかりを あわせると、ぐるりと ひとまわり',
    svg: `${night()}${wedge(160, 92, 80, -112.5, 112.5, LWHT, 0.35)}${wedge(160, 92, 80, 112.5, 247.5, C.yellow, 0.45)}${topShip(160, 96, 0.8, 0, { lr: 5 })}${T(60, 40, 'まえ', 'tx-w')}${T(60, 160, 'うしろ', 'tx-w')}${cap('まえと うしろで ひとまわり')}`,
  };
  F['shp-lt-table'] = {
    alt: 'あかりの ひょう。マストとうは しろで まえ、げんとうは ひだり あか みぎ みどり、せんびとうは しろで うしろ',
    svg: `${tw(20, 20, 280, 150, [['あかり', 'いろ', 'むき'], ['マスト', 'しろ', 'まえ'], ['げんとう', 'あか・みどり', 'よこまえ'], ['せんび', 'しろ', 'うしろ']], [90, 100, 90])}`,
  };
  F['shp-lt-head'] = {
    alt: 'よる、あかと みどりが りょうほう みえたら、ふねは こちらへ まっすぐ むかって くる。こちらから みると みどりが ひだり、あかが みぎ',
    svg: `${night()}${shadowFront(160, 100, 1.3)}${glow(116, 108, LGRN)}${glow(204, 108, LRED)}${glow(160, 30, LWHT, 6)}${go('M160 140V160', '#fff', 3)}${cap('りょうほう みえたら こっちへ くる')}`,
  };
  F['shp-lt-which'] = {
    alt: 'みどりだけ みえたら ふねの みぎがわ、あかだけなら ひだりがわ、しろい あかりだけなら むこうへ すすんで いる',
    svg: `${night()}${[[60, LGRN, 'みどり', 90], [160, LRED, 'あか', -90], [260, LWHT, 'しろ', 0]].map(([x, c, s, r]) => `${topShip(x, 76, 0.5, r, { lights: false })}${glow(x, 140, c, 8)}${T(x, 168, s, 'tx-w')}`).join('')}
      ${cap('みえる いろで むきが わかる')}`,
  };
  F['shp-lt-two'] = {
    alt: 'ながい ふねは しろい マストとうを まえと うしろに 2つ。まえを ひくく する',
    svg: `${night()}${shadowFront(0, 0, 0)}<path d="M40 120H260L240 140H60Z" style="fill:#1f2a3c"/><path d="M90 120V60M210 120V36" style="stroke:#1f2a3c;stroke-width:4"/>${glow(90, 60, LWHT, 6)}${glow(210, 36, LWHT, 6)}${T(90, 160, 'まえ ひくい', 'tx-w')}${T(210, 160, 'うしろ たかい', 'tx-w')}${cap('2つの しろで むきが わかる')}`,
  };
  F['shp-lt-bicolor'] = {
    alt: 'ちいさな ふねは、あかと みどりを ひとつに まとめた あかり「りょうしょくとう」を まんなかに つけても よい',
    svg: `${night()}${boat(160, 110, 1.6, '#3a4658')}<path d="M160 110V70" style="stroke:#3a4658;stroke-width:3"/><path d="M148 64h12v12h-12z" style="fill:${LRED}"/><path d="M160 64h12v12h-12z" style="fill:${LGRN}"/>${cap('あかと みどりが ひとつに')}`,
  };
  F['shp-lt-range'] = {
    alt: 'ながさ 50メートル いじょうの ふねの マストとうは 6かいり（やく 11キロ）さきから みえる',
    svg: `${night()}${glow(40, 100, LWHT, 7)}${go('M60 100H280', '#fff', 2.5)}${T(170, 84, '6かいり', 'tx-w')}${T(170, 130, 'やく 11キロ', 'tx-w')}${cap('とおくから みえる')}`,
  };
  F['shp-lt-right'] = {
    alt: 'まむかいに いきあったら、どちらの ふねも みぎへ むきを かえ、あいての ひだりがわを とおる',
    svg: `<rect x="4" y="4" width="312" height="168" rx="10" style="fill:${SEA}"/>${topShip(130, 50, 0.45, 180, { lights: false })}${topShip(190, 130, 0.45, 0, { lights: false })}
      ${go('M120 78Q112 100 100 120', C.orange, 3)}${go('M200 104Q208 80 220 60', C.orange, 3)}
      ${cap('どちらも みぎへ よける')}`,
  };
  F['shp-lt-cross'] = {
    alt: 'みちが よこぎる とき、あいてを じぶんの みぎに みる ふねが よける。よるなら あいての あかい あかりが みえる',
    svg: `<rect x="4" y="4" width="312" height="168" rx="10" style="fill:${SEA}"/>${topShip(110, 120, 0.45, 0, { lights: false })}${topShip(230, 60, 0.45, -90, { lights: false })}
      <circle cx="230" cy="69" r="6" style="fill:${LRED}"/>${go('M110 86Q114 64 140 54', C.orange, 3)}${T(110, 166, 'よける', 'tx-s')}
      ${cap('みぎに あいてが いたら よける')}`,
  };
  F['shp-lt-car'] = {
    alt: 'くるまも うしろの ランプの いろが きまって いる。あかは とまる、しろは バック、オレンジは まがる',
    svg: `<rect x="70" y="60" width="180" height="80" rx="16" style="fill:${C.grayL};stroke:${C.gray};stroke-width:2"/><rect x="82" y="80" width="30" height="18" rx="4" style="fill:${C.red}"/><rect x="208" y="80" width="30" height="18" rx="4" style="fill:${C.red}"/>
      <rect x="82" y="102" width="30" height="10" rx="3" style="fill:#fff;stroke:${C.gray}"/><rect x="208" y="102" width="30" height="10" rx="3" style="fill:${C.orange}"/>
      <rect x="130" y="112" width="60" height="18" rx="3" style="fill:#fff;stroke:${C.gray}"/>
      ${T(97, 54, 'とまる', 'tx-s')}${T(223, 54, 'とまる', 'tx-s')}${T(60, 124, 'バック', 'tx-s', 'end')}${T(262, 124, 'まがる', 'tx-s', 'start')}
      ${cap('くるまも いろで つたえる')}`,
  };
  F['shp-lt-world'] = {
    alt: 'せかいの どの うみでも、おなじ いろの あかりを つかう',
    svg: `<circle cx="160" cy="92" r="70" style="fill:${SEA};stroke:${SEAL};stroke-width:2"/><path d="M110 60q20 -10 34 4t30 -6M120 120q30 10 44 -6t30 6" style="fill:none;stroke:${C.green};stroke-width:6"/>
      ${[[110, 92], [200, 70], [190, 130]].map(([x, y]) => `${dot(x - 6, y, 4, LRED)}${dot(x + 6, y, 4, LGRN)}`).join('')}
      ${cap('せかいで おなじ あかり')}`,
  };
  F['shp-lt-look'] = {
    alt: 'よる、はしの うえから ふねの あかりを みる。あかと みどりの どちらが みえるかで、ふねの すすむ むきを よそう する',
    svg: `${night()}<path d="M4 130H316" style="stroke:#4b5a73;stroke-width:6"/>${kid(60, 64, 0.8)}${shadowFront(220, 110, 0.8)}${glow(204, 114, LRED, 5)}${T(220, 158, 'どっちへ いく？', 'tx-w')}${cap('あかりの いろを みて よそう')}`,
  };

  // ---------- れきし ----------
  F['ship-history'] = {
    alt: 'まるきぶね、ほの ふね、すいしゃの じょうきせん、スクリューの ふね。ふねの すすみかたが かわって きた',
    svg: `${maruki(60, 60, 0.55)}${sail(250, 70, 0.5)}${paddler(76, 140, 0.55)}${ship(240, 128, 0.42)}${water(66, 4, 316, 80, 0.6)}${water(146, 4, 316, 172, 0.6)}${cap('すすみかたが かわって きた')}`,
  };
  F['shp-hi-maruki'] = {
    alt: 'やく 7000ねん まえの まるきぶね。1ぽんの きを こがしながら けずって つくった。ながさ やく 7メートル',
    svg: `${yearChip(160, 24, '7000ねん まえ')}${maruki(160, 90, 1.6)}<path d="M80 74q6 -14 0 -26M100 74q6 -14 0 -26" style="fill:none;stroke:${C.orange};stroke-width:3"/>${L('M48 130H272')}${T(160, 150, 'やく 7メートル', 'tx-s')}${cap('きを くりぬいた ふね')}`,
  };
  F['shp-hi-paddle'] = {
    alt: 'ひとが かいで こいで すすむ ちいさな ふね',
    svg: `${maruki(160, 104, 1.1)}<circle cx="150" cy="74" r="10" style="fill:${C.skin}"/><path d="M150 84V100" style="stroke:${C.shirt};stroke-width:10"/><path d="M130 70L190 130" style="stroke:${C.brown};stroke-width:4"/><ellipse cx="192" cy="132" rx="6" ry="12" transform="rotate(-45 192 132)" style="fill:${C.brown}"/>${water(110)}${cap('ぎっこ ぎっこ こいで すすむ')}`,
  };
  F['shp-hi-kitamae'] = {
    alt: 'ほの ふね きたまえぶねが、ほっかいどうと おおさかを いったりきたり。きたへ こめ、みなみへ こんぶ',
    svg: `<path d="M260 30q30 10 30 30t-30 20q-20 -4 -24 -20t24 -30z" style="fill:${C.green}"/><path d="M60 150q20 -10 40 0t30 10l-10 14h-60z" style="fill:${C.green}"/>
      ${T(272, 106, 'ほっかいどう', 'tx-s')}${T(90, 136, 'おおさか', 'tx-s')}${sail(170, 104, 0.45, { flat: true })}${go('M140 120Q180 100 230 74', C.orange, 2.5)}${go('M240 90Q190 120 150 140', C.green, 2.5)}
      ${T(214, 132, 'こんぶ', 'tx-s')}${T(170, 60, 'こめ', 'tx-s')}
      ${cap('ほの ふねが いききした')}`,
  };
  F['shp-hi-wind'] = {
    alt: 'ほの ふねは かぜが ないと すすめない。かぜの ない ひは とまって しまう',
    svg: `${T(80, 24, 'かぜ あり', 'tx-s')}${T(240, 24, 'かぜ なし', 'tx-s')}
      ${sail(80, 120, 0.8)}${go('M10 70H36', C.gray, 2.5)}${go('M10 90H36', C.gray, 2.5)}
      ${sail(240, 120, 0.8, { flat: true })}${T(240, 50, '…', 'tx-b')}
      ${water(126)}${cap('かぜが ないと すすめない')}`,
  };
  F['shp-hi-1807'] = {
    alt: '1807ねん、フルトンの じょうきせんが かわを 1にちはんで のぼった。ほの ふねなら ほぼ 1しゅうかん',
    svg: `${yearChip(160, 20, '1807ねん')}${paddler(110, 90, 0.9)}${water(100)}
      ${T(260, 70, '1にちはん', 'tx')}${T(260, 150, 'ほの ふねは', 'tx-s')}${T(260, 168, 'ほぼ 1しゅうかん', 'tx-s')}
      ${cap('けむりを だして すすむ ふね')}`,
  };
  F['shp-hi-paddle-wheel'] = {
    alt: 'すいしゃの はねが みずを うしろへ おすのは、いちばん したに きた ときだけ。ほかは みずを おしさげたり もちあげたり',
    svg: `<circle cx="160" cy="80" r="64" style="fill:none;stroke:${C.red};stroke-width:3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M160 80L${160 + 64 * Math.cos(r)} ${80 + 64 * Math.sin(r)}" style="stroke:${C.red};stroke-width:2"/><rect x="${160 + 64 * Math.cos(r) - 3}" y="${80 + 64 * Math.sin(r) - 9}" width="6" height="18" transform="rotate(${a} ${160 + 64 * Math.cos(r)} ${80 + 64 * Math.sin(r)})" style="fill:${C.red}"/>`; }).join('')}
      ${water(112, 4, 316, 172)}${go('M160 150H110', C.green, 3)}${go('M210 126L224 104', C.gray, 2.5)}${go('M110 126L96 140', C.gray, 2.5)}
      ${cap('うしろへ おすのは したの ときだけ')}`,
  };
  F['shp-hi-roll'] = {
    alt: 'なみで ふねが かたむくと、かたほうの すいしゃは ふかく しずみ、もう かたほうは みずから でて しまう',
    svg: `<g transform="translate(160 90) rotate(-14)"><rect x="-60" y="-10" width="120" height="40" rx="6" style="fill:${C.brown}"/><circle cx="-80" cy="10" r="26" style="fill:none;stroke:${C.red};stroke-width:4"/><circle cx="80" cy="10" r="26" style="fill:none;stroke:${C.red};stroke-width:4"/></g>
      ${water(100)}${T(60, 160, 'ふかすぎ', 'tx-s')}${T(250, 40, 'からまわり', 'tx-s')}
      ${cap('かたむくと ちからが でない')}`,
  };
  F['shp-hi-1837'] = {
    alt: '1837ねん、スミスの ねじの かたちの スクリューが はんぶん おれたのに、ふねは かえって はやく なった',
    svg: `${yearChip(160, 24, '1837ねん')}<path d="M50 90q20 -20 40 0t40 0t40 0" style="fill:none;stroke:${C.brown};stroke-width:10"/>${go('M180 90H216', C.gray, 3)}<path d="M240 90q20 -20 40 0" style="fill:none;stroke:${C.brown};stroke-width:10"/>
      ${T(110, 140, 'ながい ねじ', 'tx-s')}${T(260, 140, 'おれた', 'tx-s')}${T(260, 160, 'はやい！', 'tx-s')}
      ${cap('おれたら はやく なった')}`,
  };
  F['shp-hi-1845'] = {
    alt: '1845ねん、スクリューの ラトラーと すいしゃの アレクトが つなひき。スクリューの ふねが ひっぱって かった',
    svg: `${yearChip(160, 20, '1845ねん')}<g transform="translate(80 90) scale(-1 1)">${paddler(0, 0, 0.6, { r: 18 })}</g>
      ${ship(250, 84, 0.45, { cargo: false })}${propSide(198, 100, 1.2)}
      <path d="M128 96H196" style="stroke:${C.brown};stroke-width:3"/>${water(100)}${go('M220 140H290', C.green, 3)}
      ${T(76, 160, 'すいしゃ', 'tx-s')}${T(250, 160, 'スクリュー', 'tx-s')}
      ${cap('スクリューの かち')}`,
  };
  F['shp-hi-screw'] = {
    alt: 'スクリューは いつも みずの なかに あるので、ふねが かたむいても みずを おしつづけられる',
    svg: `<g transform="translate(160 76) rotate(-8)">${ship(0, 0, 0.8, { cargo: false })}</g>${propSide(84, 120, 1.6)}${water(84)}${go('M66 120H26', SEAL, 3)}${cap('いつも みずの なか')}`,
  };
  F['shp-hi-1853'] = {
    alt: '1853ねん、ペリーが 4せきの くろい ふねで うらがの おきに きた',
    svg: `${yearChip(160, 20, '1853ねん')}${[[70, 84], [160, 92], [250, 84], [120, 130]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(0.55)"><path d="M-60 0H60Q52 20 40 22H-48Q-58 20-60 0Z" style="fill:#2f3640"/><path d="M0 0V-70M-30 0V-56" style="stroke:#2f3640;stroke-width:3"/>${i < 2 ? `<rect x="-10" y="-30" width="8" height="30" style="fill:#2f3640"/><circle cx="-6" cy="-40" r="8" style="fill:${C.gray};opacity:.6"/>` : ''}</g>`).join('')}
      ${water(104, 4, 316, 172, 0.5)}${cap('4せきの くろふね')}`,
  };
  F['shp-hi-1961'] = {
    alt: '1961ねん、へさきの したの こぶで なみを けす ふねを ためした',
    svg: `${yearChip(270, 22, '1961ねん')}${ship(160, 78, 0.95, { bulb: true })}${water(112)}${cap('こぶで なみを けす')}`,
  };
  F['shp-hi-table'] = {
    alt: 'ふねの れきしの ひょう。7000ねんまえ まるきぶね、1807ねん じょうきせん、1845ねん スクリュー、1853ねん くろふね、1961ねん こぶ',
    svg: `${tw(14, 8, 292, 168, [['とし', 'だれ', 'なにを'], ['7000ねんまえ', 'いせき', 'まるきぶね'], ['1807', 'フルトン', 'じょうき'], ['1837・1845', 'スミスたち', 'スクリュー'], ['1853', 'ペリー', 'うらがへ'], ['1961', 'いぬいたち', 'こぶ']], [96, 100, 96])}`,
  };
  F['shp-hi-look'] = {
    alt: 'こうえんの いけの ボートや かわの ふねが、なにで すすんで いるかを みわける。かい、ペダル、スクリュー、ほ',
    svg: `${[['かい', 60], ['ペダル', 130], ['スクリュー', 200], ['ほ', 270]].map(([s, x]) => `${chip(x, 120, s, C.grayL, 30)}`).join('')}${boat(110, 60, 1, C.pale)}<path d="M90 60L70 86" style="stroke:${C.brown};stroke-width:3"/>${sail(230, 70, 0.4)}${water(70, 30, 290, 92, 0.6)}${cap('なにで すすんで いるかな')}`,
  };

  // ---------- ことば ----------
  F['ship-words'] = {
    alt: 'ふねの ことば。「船」と「舟」、ふねの なまえの まる、えいごの スターボードと ポート',
    svg: `${T(80, 70, '船', 'tx-b')}${T(80, 110, '舟', 'tx-b')}${ship(220, 70, 0.5)}${water(96, 140, 316, 130)}<rect x="170" y="136" width="100" height="26" rx="4" style="fill:${HULL}"/>${T(220, 154, '○○まる', 'tx-w')}${cap('ふねの ことば')}`,
  };
  F['shp-wd-two'] = {
    alt: 'おおきな きせんは「船」、てで こぐ ちいさな ふねは「舟」と かく ことが おおい',
    svg: `${ship(80, 80, 0.55)}${water(104, 4, 156)}${T(80, 150, '船', 'tx-b')}${boat(240, 98, 1.1)}<path d="M240 70L262 112" style="stroke:${C.brown};stroke-width:3"/>${water(104, 164, 316)}${T(240, 150, '舟', 'tx-b')}${cap('おおきい 船、こぐ 舟')}`,
  };
  F['shp-wd-funamori'] = {
    alt: 'おさしみを もりつける ふねの かたちの いれもの「ふなもり」も ふね と いう',
    svg: `<path d="M50 110H270Q256 150 220 150H96Q60 150 50 110Z" style="fill:${C.brown};stroke:#7a5a3c;stroke-width:2"/><path d="M270 110L296 84" style="stroke:#7a5a3c;stroke-width:4"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 34} 112q10 -22 24 0" style="fill:${[C.red, C.pink, C.orange, C.red, C.pink][i]}"/>`).join('')}<path d="M70 112q16 -10 30 0" style="fill:${C.green}"/>
      ${cap('おさしみの ふね')}`,
  };
  F['shp-wd-maru'] = {
    alt: 'にほんの ふねの なまえの おわりには、よく「まる」が つく',
    svg: `${ship(160, 60, 1.05, { cargo: false })}<rect x="40" y="72" width="140" height="20" rx="3" style="fill:none"/>${T(160, 88, '○○まる', 'tx-w')}${water(104)}${cap('なまえの おわりに まる')}`,
  };
  F['shp-wd-maru-why'] = {
    alt: '「まる」の ゆらいは はっきり しない。だいじな ものの よびな、あんぜんを ねがう、ふねを おしろに みたてた、などの せつ',
    svg: `${chip(60, 90, 'だいじ', '#f6dde1', 40)}${chip(160, 90, 'ぶじに', '#d6ecdf', 40)}${chip(260, 90, 'おしろ', C.pale, 40)}${T(160, 160, 'どれかは わからない', 'tx-s')}${cap('いくつかの せつ')}`,
  };
  F['shp-wd-name'] = {
    alt: 'ふねの そとがわには、ふねの なまえと、せきを おく みなとの なまえを かく',
    svg: `<rect x="20" y="30" width="280" height="110" rx="8" style="fill:${HULL}"/>${T(160, 70, '○○まる', 'tx-w')}${T(160, 110, 'みなとの なまえ', 'tx-w')}${water(130, 20, 300, 172)}${cap('なまえと みなとを かく')}`,
  };
  F['shp-wd-ship'] = {
    alt: 'えいごの シップは、むかしの えいごの スキプから。ドイツごの シッフと おなじ ねっこ',
    svg: `${chip(70, 90, 'スキプ', C.pale, 40)}${go('M114 90H140', C.gray, 2.5)}${chip(190, 60, 'シップ', C.waterL, 34)}${chip(190, 130, 'シッフ', '#d6ecdf', 34)}${T(270, 66, 'えいご', 'tx-s')}${T(270, 136, 'ドイツご', 'tx-s')}${cap('おなじ ねっこの ことば')}`,
  };
  F['shp-wd-cut'] = {
    alt: '「きる、さく」と いう ことばと むすびつける せつも あるが、はっきり した ごげんは わかって いない',
    svg: `${maruki(110, 90, 1)}<path d="M200 60L250 110" style="stroke:${IRON};stroke-width:6"/><path d="M244 104l16 16" style="stroke:${C.brown};stroke-width:8"/>${T(250, 150, '？', 'tx-b')}${cap('ごげんは わからない')}`,
  };
  F['shp-wd-she'] = {
    alt: 'えいごでは、ふねを ひとのように いう とき、むかしから「かのじょ」と よんで きた',
    svg: `${ship(130, 70, 0.8)}${water(100, 4, 240)}${say(210, 26, 100, 36, 'かのじょ', 180, 60)}${cap('ふねは「かのじょ」')}`,
  };
  F['shp-wd-star'] = {
    alt: 'むかしの ふねは みぎがわの かいで かじを とった。だから みぎを スターボード（かじを とる がわ）と いう',
    svg: `<rect x="4" y="4" width="312" height="168" rx="10" style="fill:${SEA}"/>${topShip(160, 92, 0.9, 0, { lights: false, fill: C.brown })}<path d="M178 120L230 160" style="stroke:#7a5a3c;stroke-width:5"/><ellipse cx="234" cy="162" rx="6" ry="12" transform="rotate(-52 234 162)" style="fill:#7a5a3c"/>
      ${T(268, 60, 'みぎ', 'tx-s')}${T(268, 80, 'スターボード', 'tx-s')}${cap('かじを とる がわ')}`,
  };
  F['shp-wd-port'] = {
    alt: 'みぎに かじが あるので、みなとでは ひだりがわを きしに つけた。だから ひだりを ポート（みなとの がわ）と いう',
    svg: `<rect x="4" y="4" width="312" height="168" rx="10" style="fill:${SEA}"/><rect x="4" y="4" width="80" height="168" rx="10" style="fill:#d9cbb0"/>${topShip(130, 92, 0.9, 0, { lights: false, fill: C.brown })}<path d="M148 120L196 154" style="stroke:#7a5a3c;stroke-width:5"/>
      ${T(44, 92, 'きし', 'tx-s')}${T(250, 60, 'ひだり＝', 'tx-s')}${T(250, 80, 'ポート', 'tx-s')}${cap('みなとに つける がわ')}`,
  };
  F['shp-wd-larboard'] = {
    alt: 'ひだりの むかしの ことば ラーボードは スターボードと ききまちがえやすいので、1844ねんに ポートに そろえた',
    svg: `${say(20, 40, 110, 36, 'ラーボード', 120, 110)}${say(190, 40, 110, 36, 'スターボード', 200, 110)}${T(160, 64, '？', 'tx-b')}${go('M160 110V134', C.gray, 2.5)}${chip(160, 154, 'ポート', '#d6ecdf', 24)}${cap('ききまちがえない ことばに')}`,
  };
  F['shp-wd-table'] = {
    alt: 'ことばの ひょう。みぎは スターボード、ひだりは ポート、むかしの ひだり ラーボードは つかわない',
    svg: `${tw(20, 20, 280, 150, [['がわ', 'えいご', 'いみ'], ['みぎ', 'スターボード', 'かじ'], ['ひだり', 'ポート', 'みなと'], ['ひだり（むかし）', 'ラーボード', 'つかわない']], [100, 100, 80])}`,
  };
  F['shp-wd-lights'] = {
    alt: 'ききまちがえない ことばと、みまちがえない いろ。ふねの ひだりは あか、みぎは みどり',
    svg: `${night()}${topShip(160, 96, 0.9)}${T(70, 100, 'ポート', 'tx-w')}${T(250, 100, 'スターボード', 'tx-w')}${cap('ことばも いろも まちがえない')}`,
  };
  F['shp-wd-look'] = {
    alt: 'みなとの ふねの なまえに まるが つくか みる。りょうせんと やくしょの ふねを くらべる',
    svg: `${ship(90, 60, 0.6, { cargo: false })}<rect x="40" y="70" width="80" height="14" style="fill:none"/>${T(90, 82, '○○まる', 'tx-w')}${water(96, 4, 180)}${kid(250, 60, 0.85)}${say(200, 10, 110, 30, 'まる ある？', 240, 40)}${cap('ふねの なまえを みて みよう')}`,
  };
})();
