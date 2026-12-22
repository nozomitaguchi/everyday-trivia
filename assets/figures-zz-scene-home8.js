// 場面の図：おうちのなか その8（かがみ・ペットボトルの、各話のさいしょの図）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const SKIN = '#f3cfae';
  // うしろをむいた人（大きさと足もとは person と同じ）。up：みぎてを あげる
  const back = (x, y, s, o = {}) => {
    const { hair = '#5a4334', top = '#c9634e', bottom = '#4f6f8c', up = false, legs = true, long = false } = o;
    const r = up ? `<path d="M6 -21.500L13 -33" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="14" cy="-35" r="2" fill="${SKIN}"/>` : `<path d="M6 -21.500L8.600 -13.500" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${SKIN}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-4.600 -1.200h2.800M1.800 -1.200h2.800" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>` : ''}<path d="M-6 -21.500L-8.600 -13.500" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/>${r}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><path d="M-3 -25h6v3h-6z" fill="#e8b993"/><circle cx="-8.600" cy="-30" r="1.700" fill="${SKIN}"/><circle cx="8.600" cy="-30" r="1.700" fill="${SKIN}"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C8.400 -26 ${long ? '9.500 -22 8 -19H-8C-9.500 -22' : '5 -23.600 0 -23.600S'} -8.400 -26 -8.700 -30.500Z" fill="${hair}"/><path d="M-5.500 -35Q-3.500 -38.500 0 -38.800" stroke="#fff" stroke-width="1.600" opacity=".22" fill="none" stroke-linecap="round"/></g>`;
  };
  const upArm = top => `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -33" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><circle cx="14" cy="-35" r="2" fill="${SKIN}"/>`;
  // ペットボトル。(x, y) は底のまんなか、高さ約 100*s
  const bottle = (x, y, s, o = {}) => {
    const { cap = WHITE, capD = '#d9d6cc', liq = '#8dc3dc', liqD = '#6ba8c6', body = '#cfe6ee', label = '#5f9f7f', labelD = '#4a8468', neck = '#e3f1f5' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -90H7V-82C7 -74 18 -72 18 -58V-4Q18 0 14 0H-14Q-18 0 -18 -4V-58C-18 -72 -7 -74 -7 -82Z" fill="${body}"/>${liq ? `<path d="M-17 -64H17Q18 -61 18 -58V-4Q18 0 14 0H-14Q-18 0 -18 -4V-58Q-18 -61 -17 -64Z" fill="${liq}"/><path d="M10 -64H17Q18 -61 18 -58V-4Q18 0 14 0H8Q11 0 11 -4V-58Z" fill="${liqD}"/>` : `<path d="M10 -67Q18 -64 18 -58V-4Q18 0 14 0H8Q11 0 11 -4V-58Q11 -63 10 -67Z" fill="#2a2924" opacity=".1"/>`}<path d="M-7 -90H7V-82H-7Z" fill="${neck}"/><rect x="-9" y="-85" width="18" height="3" rx="1.500" fill="${neck}"/>${label ? `<path d="M-18.500 -48H18.500V-22H-18.500Z" fill="${label}"/><path d="M11 -48H18.500V-22H11Z" fill="${labelD}"/><path d="M-18.500 -44H18.500M-18.500 -26H18.500" stroke="${WHITE}" stroke-width="1.500"/>` : ''}<path d="M-12 -58Q-12 -65 -7 -69M-13 -16V-7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".85"/>${cap ? `<rect x="-8.500" y="-99" width="17" height="12" rx="2" fill="${cap}"/><path d="M4 -99H6.500Q8.500 -99 8.500 -97V-89Q8.500 -87 6.500 -87H4Z" fill="${capD}"/>` : ''}</g>`;
  };
  // 小さな絵をくりかえす ための 型（<use>）。色は color と --h・--l・--c で かえる
  const defP = id => `<g id="${id}"><path d="M-5.600 -14H5.600L5 0H.8L0 -10L-.8 0H-5Z" fill="var(--b,#4f6f8c)"/><path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="currentColor"/><circle cy="-31" r="8.400" fill="${SKIN}"/><path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.400 1.500 -35.200C-2 -35 -6.600 -34.500 -8.700 -30.500Z" fill="var(--h,#5a4334)"/><path d="M-3 -30.400h0M3 -30.400h0" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/><path d="M-5.200 -28h0M5.200 -28h0" stroke="#e3aab2" stroke-width="3" stroke-linecap="round"/><path d="M-1.800 -27.600Q0 -26 1.800 -27.600" stroke="${INK}" fill="none"/></g>`;
  const defB = (id, label = 1) => `<g id="${id}"><path d="M-7 -90H7V-82C7 -74 18 -72 18 -58V-4Q18 0 14 0H-14Q-18 0 -18 -4V-58C-18 -72 -7 -74 -7 -82Z" fill="var(--g,#d5eaf1)"/><path d="M-17 -64H17Q18 -61 18 -58V-4Q18 0 14 0H-14Q-18 0 -18 -4V-58Q-18 -61 -17 -64Z" fill="var(--l,#8dc3dc)"/>${label ? '<path d="M-18.500 -48H18.500V-22H-18.500Z" fill="currentColor"/>' : ''}<path d="M-9.500 -99H9.500V-86H-9.500Z" fill="var(--c,#fffdf8)"/><path d="M4 -99H9.500V-86H4ZM10 -67Q18 -64 18 -58V-4Q18 0 14 0H10Z" fill="#2a2924" opacity=".16"/><path d="M-12 -58Q-12 -65 -7 -69M-13 -16V-7" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".85"/></g>`;
  const use = (id, x, y, s, st = '') => `<use href="#${id}" transform="translate(${x} ${y}) scale(${s})"${st ? ` style="${st}"` : ''}/>`;
  const steam = (x, y, h = 30, c = WHITE, w = 4) => `<path d="M${x} ${y}q-7 ${-h * 0.25} 0 ${-h * 0.5}t0 ${-h * 0.5}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const tiles = (h, wall, line, dx = 40, dy = 32) => { let d = ''; for (let x = dx; x < 320; x += dx) d += `M${x} 0V${h}`; for (let y = dy; y < h; y += dy) d += `M0 ${y}H320`; return `<rect width="320" height="${h}" fill="${wall}"/><path d="${d}" stroke="${line}" stroke-width="1.600"/>`; };

  // ---------- ガラスと ぎん ----------
  add('mirror-silver', '320 256', 'かがみはガラスのうらにぎんがぬってあり、ぎんがひかりをはねかえす', `
    ${tiles(214, '#c4dade', '#d5e6e9')}<rect y="214" width="320" height="42" fill="#c9a27c"/><rect y="210" width="320" height="6" fill="${WHITE}"/>
    <path d="M0 26H30" stroke="#7d8d96" stroke-width="5"/><path d="M26 18L46 30L38 46L16 36Z" fill="#c9634e"/><path d="M38 24L46 30L38 46L30 42Z" fill="#a84c39"/><circle cx="43" cy="44" r="19" fill="#f7e08a" opacity=".4"/><circle cx="43" cy="44" r="10" fill="#fbeeb0"/>
    <path d="M48 40L217 118L78 186L82 170L190 118L42 54Z" fill="#fff3bf" opacity=".5"/>
    <path d="M150 214H270V226H150Z" fill="#94694a"/><path d="M150 208H270V216H150Z" fill="#b98d61"/>
    <path d="M178 40L206 22H248L220 40Z" fill="#e9f6f9"/><path d="M216 40L244 22H252L224 40Z" fill="#dfe4e8"/><path d="M224 40L252 22H264L236 40Z" fill="#a07a5e"/>
    <rect x="178" y="40" width="38" height="168" fill="#a5d6e6"/><rect x="178" y="40" width="6" height="168" fill="#dff2f7"/><path d="M196 40H208L190 208H184V150Z" fill="#fff" opacity=".28"/>
    <rect x="216" y="40" width="8" height="168" fill="#b4bcc3"/><rect x="216" y="40" width="3" height="168" fill="#f3f6f8"/><rect x="224" y="40" width="12" height="168" fill="#8a6449"/>
    <path d="M236 40L264 22V190L236 208Z" fill="#6f4f3a"/>
    <path d="M52 48L215 118L74 183.500" stroke="#e5b03a" stroke-width="4.500" fill="none" stroke-linejoin="round"/>
    <path transform="translate(130 81.500) rotate(23.200)" d="M10 0L-7 9V-9Z" fill="#e5b03a"/><path transform="translate(140 153) rotate(155)" d="M10 0L-7 9V-9Z" fill="#e5b03a"/>
    <circle cx="215" cy="118" r="8" fill="#fff" opacity=".75"/><path d="M203 104l-4 -5M200 132l-4 5M212 100v-7" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>
    ${shadow(54, 246, 24, 4)}${person(54, 246, 1.75, { top: '#e5b844', bottom: '#6a98bd' })}
    ${tag(108, 38, 'ひかり', 92, 65)}${tag(142, 192, 'ガラス', 190, 180)}${tag(288, 78, 'ぎん', 220, 92)}${tag(264, 240, 'うらの ぬりもの', 230, 180)}`);

  // ---------- 2つの工場 ----------
  {
    const rollers = (x, n, y) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 15}" cy="${y}" r="5" fill="#7d8d96"/><circle cx="${x - 1 + i * 15}" cy="${y - 1}" r="2" fill="#cfd9dc"/>`).join('');
    const hall = (x, c, d) => `<path d="M${x} 60V38L${x + 18} 24V38L${x + 54} 24V38L${x + 90} 24V38L${x + 126} 24V60Z" fill="${d}"/><rect x="${x}" y="50" width="142" height="142" fill="${c}"/><rect x="${x}" y="48" width="142" height="5" fill="${d}"/>`;
    add('mirror-making', '320 240', 'かがみづくりは、ガラスのこうじょうで いたガラスをつくり、かがみのこうじょうで ぎんをつける', `
      ${bg(240, '#dcebee')}${cloud(164, 20, 0.7)}<rect y="192" width="320" height="48" fill="#c4b594"/>
      ${hall(8, '#f8e6cf', '#c9634e')}${hall(170, '#e4ecee', '#4f7fa8')}
      <path d="M12 96H50V188H12Z" fill="#a85a44"/><path d="M40 96H50V188H40Z" fill="#8c4735"/><path d="M12 116H50M12 136H50M12 156H50M12 174H50" stroke="#c07a63" stroke-width="1.500"/><path d="M18 106H50V128H18Z" fill="#f7c65a"/><path d="M18 112q8 -4 16 0t16 0V128H18Z" fill="#ee9440"/>
      <path d="M48 116C60 116 58 140 70 141H140V147H64C52 147 56 128 48 126Z" fill="#ee9440"/><path d="M86 141H140V147H78Z" fill="#c9dfca"/><path d="M106 141H146V147H100Z" fill="#a9d9e6"/>
      <path d="M54 142H136V170H54Z" fill="none"/><path d="M58 147H134V166H58Z" fill="#b4bdc4"/><path d="M58 149q9 -3 19 0t19 0t19 0t19 0" stroke="#eef2f4" stroke-width="2" fill="none"/><path d="M52 142H58V166H134V144H140V174H52Z" fill="#6f7f88"/><path d="M62 174H70V190H62ZM122 174H130V190H122Z" fill="#5d6c75"/>
      <path d="M70 141H146V143H72Z" fill="#fff" opacity=".6"/>
      
      <path d="M186 82H298V90H186Z" fill="#6f7f88"/>${[206, 242, 278].map(x => `<path d="M${x - 5} 90H${x + 5}V100L${x + 2} 106H${x - 2}L${x - 5} 100Z" fill="#8d9ca4"/><path d="M${x + 1} 90H${x + 5}V100L${x + 2} 106H${x + 1}Z" fill="#6f7f88"/><path d="M${x} 107L${x - 15} 145H${x + 15}Z" fill="#fff" opacity=".6"/>${[[-6, 124], [0, 118], [5, 128], [-9, 138], [0, 136], [9, 139]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="1.600" fill="#9aa6ae"/>`).join('')}`).join('')}
      <rect x="180" y="145" width="124" height="4" rx="1" fill="#aeb8bf"/><rect x="180" y="145" width="124" height="1.600" fill="#fff"/><rect x="180" y="149" width="124" height="7" rx="1" fill="#a9d9e6"/>
      ${rollers(188, 8, 161)}<rect x="176" y="166" width="132" height="6" fill="#5d6c75"/><path d="M186 172H194V190H186ZM290 172H298V190H290Z" fill="#5d6c75"/>
      ${arrow(172, 146, 90, 13, '#e09d62', 9)}
      ${tag(78, 66, 'ガラスの こうじょう', null, null, 11.500)}${tag(242, 66, 'かがみの こうじょう', null, null, 11.500)}
      ${T(79, 218, 'いたを つくる', 15)}${T(241, 218, 'ぎんを つける', 15)}`);
  }

  // ---------- くもる かがみ ----------
  {
    let dots = ''; const R = [3, 4, 5, 2.6, 3.6, 4.6];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const x = 58 + c * 12 + (r % 2 ? 5 : 0), y = 58 + r * 13 + (c % 3) * 2, q = R[(r * 5 + c * 7) % 6]; if (x < 152) dots += `<circle cx="${x}" cy="${y}" r="${q}"/>`; }
    const frame = (x, inner) => `<rect x="${x + 3}" y="45" width="116" height="118" rx="10" fill="#2a2924" opacity=".13"/><rect x="${x}" y="42" width="116" height="118" rx="10" fill="#8fa3ad"/><rect x="${x}" y="42" width="116" height="114" rx="10" fill="#cfd9dc"/><rect x="${x + 5}" y="47" width="106" height="106" rx="6" fill="#b9dbe6"/>${inner}`;
    add('mirror-fog', '320 262', 'くもるかがみにはちいさなみずのつぶがたくさん。くもりどめをぬると、みずがうすいまくになる', `
      ${tiles(262, '#a9cbd3', '#bcd9df', 40, 40)}
      ${frame(46, `<ellipse cx="104" cy="114" rx="27" ry="29" fill="#d3c4b6"/><path d="M76 106C76 84 90 78 104 78S132 84 132 106Q104 92 76 106Z" fill="#a59e98"/><rect x="51" y="47" width="106" height="106" rx="6" fill="#eef4f5" opacity=".62"/><g fill="#fff" stroke="#9dbcc7" stroke-width=".9">${dots}</g>`)}
      <clipPath id="mirror-fog-c"><rect x="185" y="47" width="106" height="106" rx="6"/></clipPath>
      ${frame(180, `<g clip-path="url(#mirror-fog-c)">${person(238, 206, 2.900, { top: SKIN, legs: false, long: true, hair: '#6b4a35' })}<rect x="185" y="47" width="106" height="106" fill="#8fd0ea" opacity=".1"/><path d="M185 47H212L185 100ZM291 80V132L262 153H246Z" fill="#fff" opacity=".28"/><path d="M185 143q13 -5 27 0t27 0t27 0t25 0V153H185Z" fill="#6bb4d6" opacity=".55"/></g>`)}
      <g opacity=".85">${steam(22, 206, 80)}${steam(36, 214, 64)}${steam(168, 214, 70)}${steam(304, 212, 70)}</g>
      <path d="M0 214H320V262H0Z" fill="#8dc9dd"/><path d="M0 214q20 -5 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V222H0Z" fill="#bfe3ee"/>
      ${back(104, 250, 1.500, { top: SKIN, legs: false })}${back(238, 250, 1.500, { top: SKIN, legs: false, hair: '#6b4a35' })}
      <path d="M0 221H320V262H0Z" fill="#8dc9dd" opacity=".93"/><path d="M82 224q22 6 44 0M216 224q22 6 44 0" stroke="#dff2f7" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <rect y="238" width="320" height="24" fill="#e6e2d8"/><rect y="236" width="320" height="8" rx="3" fill="${WHITE}"/>
      ${tag(24, 114, 'ゆげ')}${tag(104, 22, 'つぶつぶで くもる')}${tag(238, 14, 'うすい みずの まく')}${T(238, 37, '（くもりどめ）', 12)}`);
  }

  // ---------- 歴史のこま ----------
  // pic は 148×h の中にかく。左上に年の札
  const panel = (id, x, y, h, wall, pic) => `<g transform="translate(${x} ${y})" clip-path="url(#${id})"><rect width="148" height="${h}" fill="${wall}"/>${pic}</g>`;
  const caps = (x, y, h, yr, yw, l1, l2) => { const c = x + 74, t = (X, Y, v) => `<text x="${X}" y="${Y}">${v}</text>`; return [`<rect x="${x + 4}" y="${y + 4}" width="${yw}" height="18" rx="9"/>`, t(x + 4 + yw / 2, y + 17.4, yr), l2 ? t(c, y + h + 13, l1) + t(c, y + h + 27, l2) : t(c, y + h + 16, l1)]; };
  const history = (id, h, row, pics) => { const xy = i => [i % 2 ? 166 : 6, row(i >> 1), h], c = pics.map((p, i) => caps(...xy(i), ...p)); return `<clipPath id="${id}"><rect width="148" height="${h}" rx="8"/></clipPath>${pics.map((p, i) => panel(id, ...xy(i), p[4], p[5])).join('')}<g class="lb" fill="#4f6f8c">${c.map(v => v[0]).join('')}</g><g class="lb tx" text-anchor="middle" style="font-size:12px;letter-spacing:0;fill:#fff;font-weight:700">${c.map(v => v[1]).join('')}</g><g class="lb tx" text-anchor="middle" style="font-size:12px;letter-spacing:0">${c.map(v => v[2]).join('')}</g>`; };
  {
    const floor = (c, y = 48) => `<rect y="${y}" width="148" height="30" fill="${c}"/>`;
    const disc = (x, y, r, a, b, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${x - r * 0.05}" cy="${y - r * 0.05}" r="${r * 0.88}" fill="${a}"/><path d="M${x - r * 0.6} ${y - r * 0.1}Q${x - r * 0.5} ${y - r * 0.6} ${x} ${y - r * 0.65}" stroke="${c}" stroke-width="${r * 0.14}" fill="none" stroke-linecap="round"/>`;
    const bronzeBack = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a7440"/><circle cx="${x}" cy="${y}" r="${r * 0.86}" fill="#a8925a"/><circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#6f7f58" stroke-width="${r * 0.12}" stroke-dasharray="${r * 0.18} ${r * 0.14}"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="#c9b67c"/>`;
    const H = 62, row = i => 8 + i * 101;
    const P = 'mirror-history-p';
    const pics = [
      ['むかし', 46, 'みずに うつす', '（みずかがみ）', '#cfe3e0', `<path d="M0 26Q40 18 148 26V62H0Z" fill="#8fb583"/><path d="M30 36Q90 28 148 36V62H22Z" fill="#7fb5cf"/><g transform="translate(0 72) scale(1 -1)" opacity=".5">${use(P, 92, 35, 0.8, 'color:#a98a63;--b:#8a6449')}</g><path d="M66 50h16M100 56h22M112 43h18" stroke="#cde7f0" stroke-width="2" stroke-linecap="round"/><path d="M64 38Q92 31 122 38Q92 42 64 38Z" fill="#a9c79a"/>${use(P, 92, 37, 0.8, 'color:#a98a63;--b:#8a6449')}`],
      ['8000ねんまえ', 90, 'くろい いし', '（こくようせき）', '#e6cfae', `${floor('#c4a67c', 46)}<path d="M26 56L36 42L50 40L60 54L52 60H32Z" fill="#3f4248"/><path d="M36 42L50 40L46 50L34 54Z" fill="#6a7078"/>${shadow(118, 56, 28, 4)}${disc(118, 34, 23, '#2f3338', '#565c64', '#aeb8c2')}<g opacity=".5">${use(P, 118, 53, 0.62, 'color:#8a6449')}</g><path d="M100 26Q108 16 120 15" stroke="#e8eef2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`],
      ['4000ねんまえ', 90, 'せいどうの かがみ', '', '#efd9a8', `<path d="M0 50L26 26L52 50ZM34 50L62 22L92 50Z" fill="#d9b777"/><path d="M26 26L52 50H34ZM62 22L92 50H72Z" fill="#c49f60"/>${floor('#c9a86c', 48)}${shadow(112, 57, 24, 4)}${disc(112, 34, 22, '#e0b968', '#a3823f', '#fbe9b8')}<path d="M104 55H120L123 60H101Z" fill="#8a6449"/>`],
      ['239ねん', 58, 'ひみこが どうきょう', '100まい', '#d9e2cf', `<path d="M96 12H148V48H96Z" fill="#c9a87a"/><path d="M88 14L122 -8L156 14Z" fill="#a0774c"/>${floor('#c4b088', 48)}${[[62, 52], [74, 52], [86, 52], [68, 42], [80, 42], [74, 32]].map(([x, y]) => bronzeBack(x, y, 7)).join('')}${[0, 1, 2, 3, 4].map(i => `<ellipse cx="22" cy="${56 - i * 5}" rx="14" ry="4" fill="${i % 2 ? '#a8925a' : '#8a7440'}"/>`).join('')}<g transform="translate(116 60)"><path d="M-9 -24H9L15 0H-15Z" fill="#fbf4e4"/><path d="M4 -24H9L15 0H6Z" fill="#e2d6bd"/><path d="M-10 -14H10" stroke="#c9634e" stroke-width="3"/></g><path d="M107.500 28C106 40 107 44 108 47H124C125 44 126 40 124.500 28Z" fill="#2f2b28"/>${use(P, 116, 60, 1, 'color:#fbf4e4;--b:#fbf4e4;--h:#2f2b28')}<path d="M108 23H124" stroke="#e5b844" stroke-width="2.600"/>`],
      ['1507ねん', 64, 'ヴェネツィアの', 'すいぎんの かがみ', '#f0dcc0', `<path d="M4 24H26V50H4ZM30 28H50V50H30Z" fill="#d98e6f"/><path d="M8 30h5v8h-5zM17 30h5v8h-5zM35 33h4v8h-4zM42 33h4v8h-4z" fill="#fbead3"/>${floor('#7fb5cf', 48)}<path d="M8 52Q30 62 62 52Q66 50 68 45Q58 52 38 53Q18 54 8 52Z" fill="#4a3f3a"/>${use(P, 24, 54, 0.62, 'color:#fbf4e4')}<path d="M32 26L46 60" stroke="#8a6449" stroke-width="1.800"/><path d="M84 6Q110 -4 136 6L138 56H82Z" fill="#c99a3f"/><path d="M130 4L136 6L138 56H131Z" fill="#a67c2c"/><circle cx="110" cy="5" r="4" fill="#f0cf73"/><circle cx="84" cy="54" r="4" fill="#f0cf73"/><circle cx="136" cy="54" r="4" fill="#f0cf73"/><rect x="90" y="11" width="40" height="40" rx="2" fill="#cfe0e6"/><path d="M96 11H110L90 42V22ZM130 24V36L118 51H112Z" fill="#fff" opacity=".6"/>`],
      ['1835ねん', 64, 'リービッヒの', 'ぎんの かがみ', '#cbd6cf', `${use(P, 32, 65, 1, 'color:#4a4f58;--h:#7a5a40')}<rect y="52" width="148" height="12" fill="#a87c52"/><rect y="50" width="148" height="4" fill="#c49a6c"/><path d="M62 24H70V32L79 47Q80 50 77 50H55Q52 50 53 47L62 32Z" fill="#e3eff2"/><path d="M58 40H74L79 47Q80 50 77 50H55Q52 50 53 47Z" fill="#aab6be"/><path d="M61 23H71" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M92 10H132V50H92Z" fill="#a9d9e6"/><path d="M96 10H136V50H96Z" fill="#c3cad0"/><path d="M96 10H112L96 38ZM136 20V36L124 50H114Z" fill="#fff" opacity=".75"/>`],
      ['1890ねんごろ', 90, 'にっぽんで', 'ガラスの かがみ', '#efe3cc', `<path d="M96 0V46M122 0V46M96 22H148" stroke="#c9b48e" stroke-width="2"/>${floor('#b9bf86', 46)}<path d="M0 54H148" stroke="#8f9660" stroke-width="2"/><path d="M96 44H136V58H96Z" fill="#8c4735"/><path d="M127 44H136V58H127Z" fill="#6f3528"/><path d="M99 50H124" stroke="#c07a63" stroke-width="2"/><path d="M99 8H103V44H99ZM129 8H133V44H129Z" fill="#8c4735"/><rect x="102" y="4" width="28" height="38" rx="3" fill="#a85a44"/><rect x="105" y="7" width="22" height="32" rx="1.500" fill="#cde5ec"/><path d="M105 7H115L105 25ZM127 20V30L119 39H114Z" fill="#fff" opacity=".7"/><circle cx="70" cy="26" r="4" fill="#2f2b28"/>${use(P, 70, 62, 0.85, 'color:#8d6aa0;--b:#8d6aa0;--h:#2f2b28')}<path d="M64 50H76L79 62H61Z" fill="#8d6aa0"/><path d="M63.500 45.500h13v4.500h-13z" fill="#e5b844"/><path d="M66 41.500L70 46L74 41.500" stroke="${WHITE}" stroke-width="2" fill="none"/>`],
      ['1952ねん', 64, 'うかべて つくる', 'いたガラス', '#d5dfe2', `${floor('#b9aa8c', 52)}<path d="M4 26H36V56H4Z" fill="#a85a44"/><path d="M28 26H36V56H28Z" fill="#8c4735"/><path d="M10 30H36V40H10Z" fill="#f2a548"/><path d="M34 32C42 32 42 37 50 37H64V41H46C40 41 40 39 34 39Z" fill="#ee9440"/><path d="M60 37H140V41H60Z" fill="#a9d9e6"/><path d="M60 37H140V38.500H60Z" fill="#fff"/><path d="M48 41H116V52H48Z" fill="#b4bdc4"/><path d="M50 44q8 -2 16 0t16 0t16 0t16 0" stroke="#eef2f4" stroke-width="1.600" fill="none"/><path d="M42 38H48V52H116V41H121V57H42Z" fill="#6f7f88"/><circle cx="128" cy="45" r="4" fill="#7d8d96"/><circle cx="139" cy="45" r="4" fill="#7d8d96"/>`],
    ];
    add('mirror-history', '320 412', 'かがみのれきし。みずかがみ、くろいいし、せいどうのかがみ、ひみこの100まい、ヴェネツィアのすいぎんのかがみ、リービッヒのぎんのかがみ、にっぽんではめいじにガラスのかがみ、フロートほう', `
      ${bg(412, '#f6ead6')}${[0, 1, 2, 3].map(r => `<rect y="${row(r) - 4}" width="320" height="101" fill="${r % 2 ? '#efdfc4' : '#f6ead6'}"/>`).join('')}
      <defs>${defP('mirror-history-p')}</defs>${history('mirror-history-c', H, row, pics)}
      ${[0, 1, 2, 3].map(r => next(157, row(r) + 31)).join('')}`);
  }

  // ---------- ことば ----------
  add('mirror-words', '320 262', 'かがみは「かげみ」から。かげはすがたのこと。かがみもちは、まるいきんぞくのかがみににているから', `
    ${bg(262, '#efe0c4')}<path d="M0 0H320V44H0Z" fill="#e4cfa8"/><path d="M0 44H320" stroke="#a87c52" stroke-width="5"/><path d="M188 46V200" stroke="#a87c52" stroke-width="7"/><path d="M191 46V200" stroke="#865e3a" stroke-width="2"/>
    <rect y="200" width="320" height="62" fill="#b9bf86"/><path d="M0 230H320M110 200L96 262M230 200L246 262" stroke="#949b64" stroke-width="2.500"/><path d="M192 176H320V206H192Z" fill="#94694a"/><path d="M192 172H320V182H192Z" fill="#b98d61"/>
    <path d="M58 190L74 158H110L126 190H118L104 168H80L66 190Z" fill="#8c4735"/><circle cx="95" cy="116" r="50" fill="#2a2924" opacity=".1"/><circle cx="92" cy="113" r="50" fill="#a3823f"/><circle cx="91" cy="112" r="46" fill="#cfa552"/><circle cx="92" cy="113" r="42" fill="#f0d9a0"/>
    <clipPath id="mirror-words-c"><circle cx="92" cy="113" r="42"/></clipPath><g clip-path="url(#mirror-words-c)">${person(92, 184, 2, { top: '#c9634e', legs: false })}<path d="M50 71H86L50 126ZM134 100V140L112 155H98Z" fill="#fff" opacity=".22"/></g>
    ${shadow(92, 254, 24, 4)}${back(92, 254, 1.500, { top: '#c9634e' })}
    <path d="M200 170L206 152H228L234 170Z" fill="#8c4735"/><circle cx="217" cy="136" r="24" fill="#a3823f"/><circle cx="216" cy="135" r="21.500" fill="#e0bb6c"/><path d="M202 130Q206 119 217 118" stroke="#fbe9b8" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M250 150H310V156H250Z" fill="#dfb98a"/><path d="M256 156H304L300 172H260Z" fill="#c99e6b"/><circle cx="280" cy="164" r="4" fill="#94694a"/><path d="M252 150L256 140H304L308 150Z" fill="${WHITE}"/><path d="M256 140Q256 124 280 124T304 140Q304 147 280 147T256 140Z" fill="#fbf6ea"/><path d="M256 140Q256 147 280 147T304 140Q304 134 300 130Q298 140 280 141T258 134Q256 137 256 140Z" fill="#e2d9c4"/>
    <path d="M263 122Q263 110 280 110T297 122Q297 128 280 128T263 122Z" fill="#fbf6ea"/><path d="M263 122Q263 128 280 128T297 122Q297 118 294 115Q292 122 280 123T265 117Q263 120 263 122Z" fill="#e2d9c4"/>
    <circle cx="280" cy="103" r="9" fill="#e58a3c"/><circle cx="277.500" cy="100.500" r="4" fill="#f2ab66"/><path d="M280 95Q286 88 292 92Q288 97 280 95Z" fill="#5f9f7f"/>
    ${T(160, 29, 'かげ ＋ み ＝ かがみ', 20, '', 'middle', 700)}
    ${tag(54, 180, 'すがた（かげ）', 84, 150, 11.500)}${tag(150, 214, 'みる', 107, 206)}
    ${tag(238, 68, 'まるい きんぞくの かがみ', 217, 124, 11.500)}${tag(262, 200, 'かがみもち', 280, 140)}${tag(254, 234, 'かたちが にて いる')}`);

  // ---------- みぎと ひだり ----------
  add('mirror-left-right', '320 284', 'かがみのまえでみぎてをあげると、かがみのなかでもおなじがわのてがあがる。かがみがはんたいにするのはまえとうしろ', `
    ${room(284, 214, '#dfe9dc', '#d8bd97')}
    <path d="M16 214V150H70V214Z" fill="#b98d61"/><path d="M16 166H70M16 188H70" stroke="#94694a" stroke-width="2"/><circle cx="43" cy="158" r="2" fill="#f0cf73"/><circle cx="43" cy="177" r="2" fill="#f0cf73"/><circle cx="43" cy="200" r="2" fill="#f0cf73"/>${plant(30, 150)}
    <path d="M138 222L146 232H292L300 222Z" fill="#2a2924" opacity=".12"/>
    <rect x="136" y="42" width="166" height="186" rx="10" fill="#a87c52"/><path d="M294 43Q302 44 302 52V218Q302 228 292 228H146Q138 228 137 222H294Z" fill="#865e3a"/>
    <clipPath id="mirror-left-right-c"><rect x="145" y="51" width="148" height="168" rx="4"/></clipPath>
    <g clip-path="url(#mirror-left-right-c)"><rect x="145" y="51" width="148" height="168" fill="#d5e8ea"/><rect x="145" y="190" width="148" height="30" fill="#d3c3a4"/><rect x="145" y="187" width="148" height="4" fill="#f3f8f6"/><rect x="250" y="96" width="34" height="44" rx="2" fill="#fffdf8"/><rect x="254" y="100" width="26" height="36" fill="#b9dbe6"/>
    ${shadow(212, 209, 30, 4)}${person(212, 209, 2.700, { top: '#6a98bd', bottom: '#5a5f70', arm: upArm('#6a98bd') })}<path d="M145 51H180L145 118ZM293 150V196L268 219H244Z" fill="#fff" opacity=".28"/></g>
    ${shadow(98, 252, 42, 6)}${back(98, 252, 3.400, { top: '#6a98bd', bottom: '#5a5f70', up: true })}
    ${tag(98, 20, 'おなじ がわの てが あがる', 145, 131)}<path class="lb" d="M150 26L248 113" stroke="${INK}" stroke-width="1.300"/><circle class="lb" cx="249" cy="114" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${tag(98, 20, 'おなじ がわの てが あがる')}
    ${tag(250, 223, 'かがみの なか')}${tag(82, 268, 'うしろから みた じぶん')}${tag(240, 250, 'はんたいに なるのは')}${tag(240, 270, 'まえと うしろ')}`);

  // ---------- あわせかがみ ----------
  {
    // level k：かがみ1まいぶんの けしき。つぎの かがみは その中に ちいさく うつる
    const V = [168, 108], r = 0.7;
    const kid = f => (f ? person : back)(84, 200, 2.100, { top: '#c9634e', bottom: '#4f6f8c' });
    let deep = '';
    for (let k = 6; k >= 1; k--) deep = `<g transform="translate(${V[0]} ${V[1]}) scale(${r}) translate(${-V[0]} ${-V[1]})"><use href="#mirror-green-m"/>${deep}<use href="#mirror-green-${k % 2 ? 'f' : 'b'}"/><rect x="30" y="8" width="276" height="196" fill="#2f7a4c" opacity=".22"/><rect x="30" y="8" width="276" height="196" fill="#12301f" opacity=".07"/></g>`;
    add('mirror-green', '320 250', 'あわせかがみのトンネル。おくへいくほど、うつったものがくらく、みどりっぽくなる', `
      <defs><g id="mirror-green-m"><rect x="22" y="0" width="292" height="212" rx="5" fill="#a87c52"/><path d="M306 1Q314 1 314 6V206Q314 212 308 212H30Q24 212 22 206H306Z" fill="#865e3a"/><rect x="30" y="8" width="276" height="196" fill="#f3efe2"/><rect x="30" y="164" width="276" height="40" fill="#dcc6a0"/><rect x="30" y="161" width="276" height="4" fill="#fff"/></g><g id="mirror-green-f">${kid(1)}</g><g id="mirror-green-b">${kid(0)}</g></defs>
      ${room(250, 186, '#f3e6d6')}
      ${deep}
      ${shadow(56, 244, 30, 5)}${back(56, 244, 2.700, { top: '#c9634e', bottom: '#4f6f8c' })}
      ${tag(222, 18, 'おくほど くらく、みどりに', 172, 103, 13)}`);
  }

  // ---------- カーブミラー ----------
  {
    const car = (x, y, s, c = '#c9634e', d = '#a84c39') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="17" ry="2.500" fill="#2a2924" opacity=".25"/><path d="M-13 -5h5v6h-5zM8 -5h5v6h-5z" fill="#2f3336"/><path d="M-11 -14L-7.500 -23H7.500L11 -14Z" fill="${d}"/><path d="M-8.500 -14.500L-6 -21H6L8.500 -14.500Z" fill="#cfe6ee"/><path d="M-15 -11Q-15 -15 -11 -15H11Q15 -15 15 -11V-3H-15Z" fill="${c}"/><circle cx="-10.500" cy="-9.500" r="2.300" fill="#fff3bf"/><circle cx="10.500" cy="-9.500" r="2.300" fill="#fff3bf"/><path d="M-5 -7h10" stroke="${d}" stroke-width="2"/></g>`;
    let blocks = '';
    for (let i = 1; i < 6; i++) blocks += `M0 ${60 + i * 26}L128 ${84 + i * 18.5}`;
    for (const [a, i0] of [[26, 0], [58, 1], [84, 0], [106, 1]]) for (let i = i0; i < 6; i += 2) { const t = a / 128, y = i => (60 + i * 26) * (1 - t) + (84 + i * 18.5) * t; blocks += `M${a} ${y(i).toFixed(1)}V${y(i + 1).toFixed(1)}`; }
    add('mirror-curve', '320 262', 'まがりかどにたつ、オレンジのはしらのまるいかがみ、カーブミラー', `
      ${bg(262, '#dcebee')}${cloud(150, 26, 0.8)}
      <path d="M244 132V96L278 74L312 96V132Z" fill="#f8efdc"/><path d="M238 98L278 70L320 100V92L278 62L234 92Z" fill="#8a6f66"/><rect x="268" y="100" width="20" height="18" rx="2" fill="#a9cfe0"/>
      <path d="M118 176V148Q132 136 146 146Q160 134 176 146Q192 134 206 146Q222 134 238 146Q254 134 270 146Q286 134 302 146Q312 138 320 144V176Z" fill="#6fa582"/><path d="M118 176V162Q160 154 220 162T320 160V176Z" fill="#5b8f6e"/>
      <path d="M100 174H320V182H100Z" fill="#cfc9bb"/><path d="M0 182H320V262H0Z" fill="#8f989c"/><path d="M100 182H320V188H100Z" fill="#a9b1b4"/><path d="M128 213H320L320 219H128Z" fill="${WHITE}" opacity=".85"/>
      <path d="M0 216L128 195L150 197L62 262H0Z" fill="#c9c3b4"/><path d="M150 197L62 262H72L156 198Z" fill="#e8e3d6"/>
      <path d="M0 60L128 84V195L0 216Z" fill="#c0b39c"/><path d="M128 84L140 86V196L128 195Z" fill="#94876f"/><path d="M0 52L128 78L142 80V88L128 86L0 62Z" fill="#d9cdb6"/><path d="${blocks}" stroke="#a5977e" stroke-width="1.600" fill="none"/>
      ${shadow(222, 180, 14, 2.500)}<rect x="217" y="92" width="10" height="89" fill="#e8893a"/><rect x="223" y="92" width="4" height="89" fill="#c76d25"/><path d="M212 178H232V182H212Z" fill="#a9a290"/>
      <circle cx="222" cy="72" r="47" fill="#c76d25"/><circle cx="221" cy="71" r="46" fill="#ee9648"/>
      <clipPath id="mirror-curve-c"><circle cx="221" cy="72" r="39"/></clipPath><g clip-path="url(#mirror-curve-c)"><rect x="180" y="30" width="84" height="84" fill="#cfe6ee"/><path d="M180 74Q221 60 262 74V114H180Z" fill="#a9c79a"/><path d="M218 67Q224 66 228 67C236 82 252 98 258 114H186C200 98 214 82 218 67Z" fill="#8f989c"/><path d="M223 70C223 82 222 98 221 112" stroke="${WHITE}" stroke-width="2" stroke-dasharray="7 5" fill="none"/><path d="M230 67C238 80 254 94 262 104V52Q246 48 233 52Z" fill="#c0b39c"/><path d="M230 67C238 80 254 94 262 104V98C250 86 240 74 234 60Z" fill="#a5977e"/>${tree(198, 74, 0.55)}${car(210, 95, 0.62)}</g>
      <path d="M188 62Q194 42 214 37" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".85"/><path d="M171 72A50.500 50.500 0 0 1 272 72L262 66A41 41 0 0 0 181 66Z" fill="#e8893a"/><path d="M171 72A50.500 50.500 0 0 1 221 21.500V26A46 46 0 0 0 176 69Z" fill="#f4b27a"/>
      ${shadow(112, 248, 22, 4)}${back(100, 248, 1.500, { top: '#e5b844' })}${back(126, 246, 1.200, { top: '#5f9f7f', bottom: '#c9634e', hair: '#6b4a35' })}
      ${tag(46, 36, 'へい', 56, 100)}${tag(266, 148, 'カーブミラー', 224, 116)}`);
  }

  // ---------- なにから できて いる ----------
  {
    const tank = (x, c, d) => `<rect x="${x}" y="94" width="46" height="60" rx="5" fill="${c}"/><path d="M${x + 33} 94H${x + 41}Q${x + 46} 94 ${x + 46} 99V149Q${x + 46} 154 ${x + 41} 154H${x + 33}Z" fill="${d}"/><ellipse cx="${x + 23}" cy="95" rx="23" ry="6" fill="${WHITE}" opacity=".55"/><path d="M${x + 8} 106V136" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
    add('pet-bottle-materials', '320 276', 'ペットはテレフタルさんとエチレングリコールをつないだもの。どちらももとはせきゆ。おもさの3ぶんの1はくうきのさんそ', `
      ${bg(276, '#d6e8ee')}${cloud(236, 20, 0.7)}
      <rect y="154" width="320" height="122" fill="#c4a67c"/><rect y="154" width="320" height="8" fill="#8fb583"/><path d="M0 206Q90 192 180 208T320 204V276H0Z" fill="#a98a63"/>
      <path d="M8 246Q18 220 56 222T122 240Q132 262 90 266T20 264Q4 260 8 246Z" fill="#6b5440"/><path d="M14 248Q24 230 58 232T114 244Q120 260 86 262T24 260Q12 256 14 248Z" fill="#2f2a28"/><path d="M28 243Q46 236 68 240" stroke="#6f655f" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M52 154V236" stroke="#7d8d96" stroke-width="7"/><path d="M52 158V240" stroke="#2f2a28" stroke-width="3"/>
      <path d="M18 154L30 112L42 154M22 140H38" stroke="#4f7fa8" stroke-width="4" fill="none"/><path d="M6 118L52 100" stroke="#c9634e" stroke-width="6" stroke-linecap="round"/><path d="M52 92Q62 102 54 114L48 104Z" fill="#a84c39"/><path d="M54 110V152" stroke="#5d6c75" stroke-width="2"/><rect x="0" y="116" width="12" height="16" rx="2" fill="#5d6c75"/>
      <path d="M54 176H116V154M116 176H172V154" stroke="#7d8d96" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M54 176H116V154M116 176H172V154" stroke="#4a403a" stroke-width="4.500" fill="none" stroke-linejoin="round"/>${arrow(96, 176, 90, 14, '#f0b27a', 6)}
      ${tank(94, '#e5b46a', '#c99346')}${tank(150, '#8cc0ae', '#69a18e')}
      ${arrow(222, 126, 90, 16, '#e09d62', 9)}
      <path d="M12 38q14 -9 27 0t27 0M18 54q12 -7 24 0t24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>${[[14, 26], [82, 30], [76, 58], [30, 70], [8, 66]].map(([x, y]) => `<circle cx="${x - 2.600}" cy="${y}" r="3.600" fill="#5b9cc4"/><circle cx="${x + 2.600}" cy="${y}" r="3.600" fill="#7fb8d8"/>`).join('')}
      ${arrow(118, 86, 160, 26, '#5b9cc4', 7)}${arrow(168, 86, 124, 68, '#5b9cc4', 7)}
      ${shadow(266, 157, 30, 4)}${bottle(266, 156, 1.200, { liq: '', label: '' })}<path d="M244.400 118H287.600V151Q287.600 156 283 156H249Q244.400 156 244.400 151Z" fill="#5b9cc4"/><path d="M279 118H287.600V151Q287.600 156 283 156H275Q279 156 279 151Z" fill="#437fa6"/><path d="M250 126V146" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".7"/><path d="M238 118H294" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>
      ${tag(46, 15, 'くうき')}${tag(66, 252, 'せきゆ')}${tag(152, 21, 'ふたつの ざいりょう')}
      ${tag(110, 202, 'テレフタルさん', 112, 145, 11.500)}${tag(192, 246, 'エチレングリコール', 178, 145, 11.500)}
      ${tag(252, 192, 'おもさの 3ぶんの1', 262, 140, 11.500)}${T(256, 217, 'くうきの さんそ', 12, WHITE)}`);
  }

  // ---------- つくりかた ----------
  {
    const pre = (x, y, c = '#cfe9f1', d = '#9cc8d6') => `<path d="M${x - 11} ${y + 20}H${x + 11}V${y + 70}Q${x + 11} ${y + 82} ${x} ${y + 82}T${x - 11} ${y + 70}Z" fill="${c}"/><path d="M${x + 4} ${y + 20}H${x + 11}V${y + 70}Q${x + 11} ${y + 80} ${x + 2} ${y + 82}Q${x + 4} ${y + 78} ${x + 4} ${y + 70}Z" fill="${d}"/><path d="M${x - 6} ${y + 28}V${y + 66}" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="${x - 9}" y="${y}" width="18" height="17" fill="#e6f4f8"/><path d="M${x - 11} ${y + 4}L${x + 11} ${y + 6}M${x - 11} ${y + 10}L${x + 11} ${y + 12}" stroke="${d}" stroke-width="2.600" stroke-linecap="round"/><rect x="${x - 14}" y="${y + 16}" width="28" height="5" rx="2" fill="#e6f4f8"/>`;
    add('pet-bottle-making', '320 250', 'しけんかんのようなちいさなつつをあたためて、かたのなかでくうきをふきこんでふくらませる', `
      ${bg(250, '#dfe6e4')}<path d="M0 0H320V26H0Z" fill="#c9d3d3"/><path d="M0 14H320" stroke="#8fa3ad" stroke-width="6"/><rect y="204" width="320" height="46" fill="#a8a493"/><rect y="200" width="320" height="6" fill="#c4c0b0"/>
      <rect x="8" y="176" width="186" height="12" rx="6" fill="#5d6c75"/><path d="M14 178H188" stroke="#8d9ca4" stroke-width="3"/>${[18, 48, 78, 108, 138, 168].map(x => `<circle cx="${x + 6}" cy="182" r="4" fill="#cfd9dc"/>`).join('')}<path d="M26 188H34V206H26ZM166 188H174V206H166Z" fill="#5d6c75"/>
      ${pre(42, 92)}<path d="M34 170H50L52 176H32Z" fill="#7d8d96"/>
      ${arrow(82, 138, 90, 14, '#e09d62', 8)}
      <path d="M90 80H106V176H90ZM150 80H166V176H150Z" fill="#6f5a55"/><path d="M90 74H166V84H90Z" fill="#5a4742"/>${[96, 112, 128, 144, 160].map(y => `<path d="M104 ${y}H110M152 ${y}H146" stroke="#f0703a" stroke-width="6" stroke-linecap="round"/>`).join('')}<path d="M108 88H148V170H108Z" fill="#f7a35c" opacity=".35"/>
      ${pre(128, 92, '#f3dcc8', '#e3ae86')}<path d="M120 170H136L138 176H118Z" fill="#7d8d96"/><path d="M115 118q-3 5 0 10t0 10M141 118q3 5 0 10t0 10" stroke="#f0703a" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${arrow(192, 138, 90, 14, '#e09d62', 8)}
      <path d="M198 66H304V200H198Z" fill="#7d8d96"/><path d="M198 66H304V74H198Z" fill="#a9b7bd"/><path d="M290 74H304V200H290Z" fill="#66757e"/><path d="M251 66V80M251 184V200" stroke="#4a565d" stroke-width="2.500"/>
      <path d="M240 66H262V84C262 98 284 98 284 116V178Q284 186 276 186H226Q218 186 218 178V116C218 98 240 98 240 84Z" fill="#cfe9f1"/><path d="M262 84C262 98 284 98 284 116V178Q284 186 276 186H264Q272 186 272 178V116C272 100 252 98 252 84Z" fill="#9cc8d6"/><path d="M227 122V170" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <rect x="240" y="52" width="22" height="16" fill="#e6f4f8"/><path d="M238 56L264 58M238 62L264 64" stroke="#9cc8d6" stroke-width="2.600" stroke-linecap="round"/><path d="M243 20H259V44L255 52H247L243 44Z" fill="#4f7fa8"/><path d="M253 20H259V44L255 52H253Z" fill="#3d678a"/>
      <path d="M251 54V112" stroke="#e09d62" stroke-width="5" stroke-linecap="round"/>${arrow(222, 136, -90, 20, '#e09d62', 8)}${arrow(280, 136, 90, 20, '#e09d62', 8)}${arrow(251, 180, 180, 60, '#e09d62', 8)}
      ${tag(50, 64, 'ちいさな つつ', 42, 96)}${tag(136, 48, 'あたためる', 128, 126)}${tag(212, 36, 'くうき', 249, 46)}${tag(282, 88, 'かた', 294, 116)}
      ${T(82, 232, 'つつを あたためる', 13)}${T(236, 232, 'かたの なかで ふくらむ', 13)}`);
  }

  // ---------- ペットボトルの れきし ----------
  {
    const floor = (c, y = 38) => `<rect y="${y}" width="148" height="20" fill="${c}"/>`;
    const H = 49, row = i => 5 + i * 82;
    const P = 'pet-bottle-history-p', B = 'pet-bottle-history-b', N = 'pet-bottle-history-n';
    const pics = [
      ['1846ねん', 64, 'テレフタルさんに', 'なまえが つく', '#dccfb4', `${use(P, 86, 58, 0.95, 'color:#6b5a72;--h:#8a7a69')}${floor('#a87c52', 40)}<path d="M114 10H122V18L132 36Q133 40 129 40H107Q103 40 104 36L114 18Z" fill="#e3eff2"/><path d="M108 30H128L132 36Q133 40 129 40H107Q103 40 104 36Z" fill="#fff"/><path d="M22 43L30 26H60L56 43Z" fill="#fff"/><path d="M33 31H52M31 36H48" stroke="#8a7a69"/><path d="M50 37Q56 22 68 16Q66 28 50 37Z" fill="#8fb3c9"/>`],
      ['1941ねん', 64, 'イギリスで ペットが', 'うまれる（せんいとして）', '#cfdcd9', `${floor('#8a6f5a', 40)}<path d="M34 25H60V44H34Z" fill="#eef8fb"/><path d="M36 31H58V40Q58 42 56 42H38Q36 42 36 40Z" fill="#f0ddb0"/><path d="M48 31C52 22 68 27 76 16S96 12 104 20" stroke="#fff" stroke-width="2" fill="none"/><path d="M98 8H134V13H98ZM98 36H134V41H98Z" fill="#a87c52"/><path d="M102 13H130V36H102Z" fill="#fff"/><path d="M102 18H130M102 24H130M102 30H130" stroke="#cbd5d8"/><path d="M124 13H130V36H124Z" fill="#2a2924" opacity=".1"/>`],
      ['1967ねん', 64, 'ワイエスさんの', 'れいぞうこの じっけん', '#ecdcc4', `${floor('#b9936a', 43)}${use(P, 40, 48, 0.6, 'color:#6a98bd')}<rect x="64" y="-4" width="60" height="50" rx="4" fill="#7d99a6"/><rect x="68" y="-2" width="52" height="44" fill="#dff0f5"/><path d="M124 -4L144 2V48L124 46Z" fill="#a9bfc9"/><path d="M68 6H120M68 39H120" stroke="#8fa9b5" stroke-width="3"/><path d="M89 8H99V11C100 13 112 14 112 25S106 38 94 38S76 36 76 25S88 13 89 11Z" fill="#e5b45a"/><path d="M99 11C100 13 112 14 112 25S106 38 98 38Q105 34 105 25T99 11Z" fill="#c9923a"/><path d="M82 25Q82 19 87 17" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M74 16l-4 -3M73 34l-4 2M114 16l4 -3M115 34l4 2" stroke="#c9634e" stroke-width="2" stroke-linecap="round"/>`],
      ['1973ねん', 64, 'のばして ふくらませる', 'ボトルの とっきょ', '#d5e0dc', `${floor('#b4b19f', 43)}<path d="M20 24H28V40Q28 45 24 45T20 40Z" fill="#a9d3e0"/><rect x="19" y="23" width="10" height="3" fill="#6ba8c6"/>${arrow(48, 35, 90, 8, '#e09d62', 6)}${use(N, 78, 47, 0.44, '--l:#a9d3e0;--g:#a9d3e0;--c:#a9d3e0')}<path d="M98 6H138V42H98Z" fill="${WHITE}"/><path d="M104 13H132M104 19H132M104 25H122" stroke="#b9a98a" stroke-width="2" stroke-linecap="round"/><path d="M124 34L121 46L126 43L131 46L128 34Z" fill="#a84c39"/><circle cx="126" cy="32" r="6" fill="#c9634e"/><circle cx="126" cy="32" r="3" fill="#e5b844"/>`],
      ['1977ねん', 64, 'にほんで しょうゆの', 'ペットボトル', '#e8d2ae', `${floor('#a87c52', 38)}${shadow(98, 46, 13, 2.500)}${use(B, 98, 46, 0.43, 'color:#e5b844;--c:#c9634e;--l:#4a2f26')}<ellipse cx="50" cy="42" rx="22" ry="5" fill="#fffdf8"/><path d="M34 34H52Q55 34 55 38V41H32V37Z" fill="#fff"/><path d="M31 36Q43 26 56 35Q43 33 31 36Z" fill="#e58a6a"/><ellipse cx="128" cy="43" rx="12" ry="4" fill="#cfd9dc"/><ellipse cx="128" cy="42" rx="9" ry="2.500" fill="#4a2f26"/>`],
      ['1982ねん', 64, 'にほんで', 'のみものにも', '#cfe3ea', `${floor('#c9a27c', 40)}${use(B, 94, 46, 0.43, 'color:#fff3d8;--c:#5f9f7f;--l:#f0a548')}${use(B, 118, 46, 0.43, 'color:#4f7fa8;--l:#a9d8e8')}${use(P, 40, 48, 0.6, 'color:#c9634e')}`],
      ['1993ねん', 64, 'さんかくの マーク・', 'リサイクルが はじまる', '#d3e4cf', `${floor('#a9b1a4', 42)}<g transform="translate(82 22) scale(.34)">MARK</g><path d="M104 18H144L140 47H108Z" fill="#4f7fa8"/><path d="M134 18H144L140 47H132Z" fill="#3d678a"/><use href="#${N}" transform="translate(116 24) rotate(-14) scale(.24)"/>${use(N, 131, 24, 0.24)}<path d="M101 17H147V23H101Z" fill="#6a98bd"/><path d="M114 34H132" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`],
      ['1996ねん', 64, '500ミリリットルが', 'ひろまる', '#f3e0c0', `${floor('#8fb583', 40)}${use(P, 32, 49, 0.62, 'color:#6a98bd')}${use(B, 46, 46, 0.2, 'color:#c9634e')}${[[80, '#5f9f7f', '#c9d98a'], [98, '#c9634e', '#8a5a40'], [116, '#4f7fa8', '#a9d8e8'], [134, '#e5b844', '#f0a548']].map(([x, a, c]) => use(B, x, 46, 0.33, `color:${a};--l:${c}`)).join('')}`],
      ['2000ねん', 64, 'あたためて うれる', 'ホットよう', '#f2c79a', `<path d="M66 -2H146V46H66Z" fill="#a85a44"/><path d="M71 0H141V40H71Z" fill="#fbe3b8"/><path d="M71 0H141V5H71Z" fill="#f7a35c"/><path d="M66 40H146V49H66Z" fill="#8c4735"/>${[84, 106, 128].map(x => use(B, x, 40, 0.33, 'color:#5f9f7f;--c:#ee8a34;--l:#c9b45a')).join('')}${floor('#c9a27c', 45)}${steam(95, 36, 22, '#e0704a', 2.4)}${steam(117, 36, 22, '#e0704a', 2.4)}${use(P, 36, 48, 0.6, 'color:#e5b844')}`],
      ['2001ねん', 64, 'いろの ついた', 'ボトルを やめる', '#dfe4d6', `${floor('#c4b594', 42)}${use(N, 86, 47, 0.44, '--l:#5fa56f;--g:#7fbf8c')}<path d="M75 19L97 44M97 19L75 44" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>${arrow(114, 34, 90, 7, '#e09d62', 6)}${use(N, 129, 47, 0.46, '--l:#e3f3f7;--g:#e3f3f7')}`],
    ];
    add('pet-bottle-history', '320 418', 'ペットボトルのれきし。1846ねんテレフタルさんになまえ、1941ねんイギリスでペット、1967ねんワイエスのれいぞうこのじっけん、1973ねんとっきょ、1977ねんにほんでしょうゆ、1982ねんのみもの、1993ねんマークとリサイクル、1996ねん500ミリリットル、2000ねんホットよう、2001ねんいろつきをやめる', `
      ${bg(418, '#e6eeea')}${[0, 1, 2, 3, 4].map(r => `<rect y="${row(r) - 4}" width="320" height="${r === 4 ? 90 : 82}" fill="${r % 2 ? '#d8e5e1' : '#e8f0ec'}"/>`).join('')}
      <defs>${defP(P)}${defB(N, 0)}<g id="${B}"><use href="#${N}"/><path d="M-18.500 -48H18.500V-22H-18.500Z" fill="currentColor"/><path d="M10 -48H18.500V-22H10Z" opacity=".16"/></g></defs>${history('pet-bottle-history-c', H, row, pics).replace('MARK', () => mark(true))}
      ${[0, 1, 2, 3, 4].map(r => next(157, row(r) + 25)).join('')}`);
  }
  // 識別マーク：やじるし3本の さんかくの中に1、下に PET。中心 (0,0)、幅 約100
  function mark(small) {
    const a = [0, 120, 240].map(r => `<g transform="rotate(${r} 0 6)"><path d="M5.800 -47L37 7" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M45 21L25.500 11L43.500 .500Z" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></g>`).join('');
    return `${a}<path d="M-8 -7L2 -14V22" stroke="${INK}" stroke-width="7.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${small ? '' : `<text x="0" y="72" text-anchor="middle" style="font:700 30px sans-serif;fill:${INK}">PET</text>`}`;
  }

  // ---------- PET の もじ ----------
  {
    const block = (x, l, c, d, e) => `<path d="M${x - 31} 112L${x - 21} 100H${x + 41}L${x + 31} 112Z" fill="${e}"/><path d="M${x + 31} 112L${x + 41} 100V164L${x + 31} 176Z" fill="${d}"/><rect x="${x - 31}" y="112" width="62" height="64" rx="3" fill="${c}"/><rect x="${x - 25}" y="118" width="50" height="52" rx="4" fill="${WHITE}" opacity=".9"/>${`<text x="${x}" y="160" text-anchor="middle" style="font:800 44px sans-serif;fill:${d}">${l}</text>`}`;
    add('pet-bottle-words', '320 240', 'ペットは、ポリエチレンテレフタレートのあたまのもじ、ピー・イー・ティー', `
      ${room(240, 156, '#dfe9dc', '#c99e6b')}<path d="M0 190H320M0 222H320" stroke="#b5895a" stroke-width="2"/>
      <path d="M42 22H302L292 39L302 56H42L52 39Z" fill="#4f7fa8"/><path d="M52 17H292V51H52Z" fill="#fbf4e4"/><path d="M52 48H292V51H52Z" fill="#e2d6bd"/>
      ${shadow(30, 184, 24, 4)}${bottle(28, 183, 1.150, { label: '#c9634e', labelD: '#a84c39' })}
      <ellipse cx="176" cy="178" rx="132" ry="7" fill="#2a2924" opacity=".14"/>
      ${block(84, 'P', '#e09d62', '#a8622c', '#f0bd8e')}${block(158, 'E', '#7fb5cf', '#33698c', '#b0d5e5')}${block(252, 'T', '#8fbf8a', '#3f7a52', '#b9d9b3')}
      ${T(172, 40, 'ポリエチレンテレフタレート', 16, '', 'middle', 700)}
      ${arrow(84, 94, 180, 22, '#e09d62', 7)}${arrow(158, 94, 180, 22, '#7fb5cf', 7)}${arrow(252, 94, 180, 22, '#8fbf8a', 7)}
      ${tag(84, 206, 'ポリ', null, null, 13)}${tag(158, 206, 'エチレン', null, null, 13)}${tag(252, 206, 'テレフタレート', null, null, 13)}`);
  }

  // ---------- はなびらの そこ ----------
  {
    const petal = [0, 72, 144, 216, 288].map(r => `<g transform="rotate(${r})"><path d="M0 -12C-10 -18 -25 -30 -23 -44C-20 -57 20 -57 23 -44C25 -30 10 -18 0 -12Z" fill="#8cc6dc"/><path d="M0 -16C-7 -22 -17 -32 -15 -42C-12 -50 12 -50 15 -42C17 -32 7 -22 0 -16Z" fill="#bfe3ee"/><ellipse cx="0" cy="-41" rx="11" ry="5.500" fill="#e6f5f9"/></g>`).join('');
    add('pet-bottle-petaloid-bottom', '320 256', 'たんさんのペットボトルのそこは、なかからおされてもたてるように、はなびらのかたちをしている', `
      ${room(256, 176, '#f6e3c8', '#c99e6b')}
      ${shadow(86, 214, 50, 7)}
      <path d="M72 40H100V52C100 70 128 74 128 98V190C128 198 125 210 117 212H107C102 212 101 206 98 200C94 194 78 194 74 200C71 206 70 212 65 212H55C47 210 44 198 44 190V98C44 74 72 70 72 52Z" fill="#cfe6ee"/>
      <path d="M46 88Q86 82 126 88Q128 92 128 98V190C128 198 125 210 117 212H107C102 212 101 206 98 200C94 194 78 194 74 200C71 206 70 212 65 212H55C47 210 44 198 44 190V98Q44 92 46 88Z" fill="#e6b15c"/><path d="M116 87L126 88Q128 92 128 98V190C128 198 125 210 117 212H109C115 208 116 198 116 190Z" fill="#c98f3a"/>
      <path d="M70 180Q74 196 86 196T102 180" stroke="#c98f3a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M52 180V200M120 180V200" stroke="#f5d59a" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <path d="M54 100Q56 84 70 76" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="68" y="50" width="36" height="5" rx="2.500" fill="#e3f1f5"/><rect x="69" y="26" width="34" height="22" rx="3" fill="#c9634e"/><path d="M93 26H100Q103 26 103 29V45Q103 48 100 48H93Z" fill="#a84c39"/><path d="M75 31V43M81 31V43M87 31V43" stroke="#e08e7c" stroke-width="2"/>
      <path d="M46 90q10 -4 20 0t20 0t20 0t20 0" stroke="#fbe9c4" stroke-width="3" fill="none"/>
      ${[[62, 108, 4], [76, 100, 3], [98, 106, 4.5], [112, 118, 3], [60, 164, 4], [74, 178, 3.4], [104, 170, 4], [114, 156, 3], [100, 186, 3], [56, 124, 2.6], [84, 116, 2.8], [66, 186, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/><circle cx="${x + r * 0.25}" cy="${y + r * 0.25}" r="${r * 0.55}" fill="#e6b15c" opacity=".6"/>`).join('')}
      ${arrow(48, 140, -90, 24, '#c9634e', 8)}${arrow(124, 140, 90, 24, '#c9634e', 8)}${arrow(86, 92, 0, 32, '#c9634e', 8)}${arrow(86, 192, 180, 34, '#c9634e', 8)}<circle cx="86" cy="140" r="8" fill="#c9634e"/>
      <circle cx="231" cy="126" r="66" fill="#2a2924" opacity=".12"/><circle cx="228" cy="122" r="65" fill="${WHITE}"/><circle cx="228" cy="122" r="58" fill="#5f9fbd"/><g transform="translate(228 124)">${petal}<circle r="11" fill="#7fb8d0"/><circle r="4" fill="#d6edf4"/></g>
      ${tag(88, 236, 'あわが なかから おす')}${tag(228, 36, 'そこを したから みると')}${tag(228, 206, 'はなびらの かたち', 228, 168, 13)}`);
  }

  // ---------- しろい くち ----------
  {
    const top = (x, w, liq, liqD, extra = '') => {
      const [a, b, c, d] = w ? ['#fbf8f0', '#d8d3c6', '#c2bcad', '#ece7da'] : ['#dff1f6', '#a9d0de', '#86b8ca', '#cfe8f0'];
      return `<path d="M${x - 34} 124H${x + 34}C${x + 36} 146 ${x + 58} 150 ${x + 58} 184V250H${x - 58}V184C${x - 58} 150 ${x - 36} 146 ${x - 34} 124Z" fill="#d3eaf1"/><path d="M${x - 55} 168H${x + 55}Q${x + 58} 176 ${x + 58} 184V250H${x - 58}V184Q${x - 58} 176 ${x - 55} 168Z" fill="${liq}"/><path d="M${x + 38} 168H${x + 55}Q${x + 58} 176 ${x + 58} 184V250H${x + 40}V184Q${x + 40} 176 ${x + 38} 168Z" fill="${liqD}"/>${extra}<path d="M${x - 47} 190Q${x - 47} 166 ${x - 34} 152" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="${x - 30}" y="78" width="60" height="38" fill="${a}"/><rect x="${x + 12}" y="78" width="18" height="38" fill="${b}"/><path d="M${x - 33} 88L${x + 33} 92M${x - 33} 101L${x + 33} 105" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 33} 86.500L${x + 10} 89M${x - 33} 99.500L${x + 10} 102" stroke="${w ? '#fff' : '#f2fafc'}" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="${x}" cy="78" rx="30" ry="6" fill="${d}"/><ellipse cx="${x}" cy="78" rx="23" ry="4" fill="${c}"/><rect x="${x - 40}" y="114" width="80" height="11" rx="4" fill="${a}"/><path d="M${x + 18} 114H${x + 36}Q${x + 40} 114 ${x + 40} 118V121Q${x + 40} 125 ${x + 36} 125H${x + 18}Z" fill="${b}"/>`;
    };
    const cap = (x, c, d, e) => `<path d="M${x - 33} 40H${x + 33}V58Q${x + 33} 63 ${x} 63T${x - 33} 58Z" fill="${c}"/><path d="M${x + 14} 40H${x + 33}V58Q${x + 33} 61 ${x + 14} 62.500Z" fill="${d}"/><ellipse cx="${x}" cy="41" rx="33" ry="6" fill="${e}"/><path d="M${x - 24} 49V58M${x - 14} 50V60M${x - 4} 50V60M${x + 6} 50V60" stroke="${d}" stroke-width="2.400" stroke-linecap="round"/>`;
    add('pet-bottle-white-neck', '320 286', 'くちがしろいボトルと、とうめいなボトル。しろいのは、あついままつめるために、くちだけねつでかたくしたしるし', `
      ${bg(286, '#d9b98f')}<rect width="160" height="250" fill="#bcd9e0"/><rect x="160" width="160" height="250" fill="#efc9a4"/><rect y="236" width="320" height="50" fill="#a87c52"/><rect y="234" width="320" height="5" fill="#c49a6c"/>
      ${top(82, 0, '#a6d6e6', '#7fb9ce', [[52, 200, 4], [70, 188, 3], [92, 206, 4], [108, 190, 3], [66, 222, 3], [100, 226, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/>`).join(''))}${top(238, 1, '#c79a4a', '#a67c30')}
      ${cap(82, '#6a98bd', '#4f7fa8', '#8db4d2')}${cap(238, '#fffdf8', '#d9d6cc', '#ffffff')}
      ${steam(180, 156, 40, WHITE, 4)}${steam(296, 156, 40, WHITE, 4)}${steam(188, 80, 28, WHITE, 3.5)}${steam(290, 80, 28, WHITE, 3.5)}
      ${tag(160, 18, 'キャップの したを みると', null, null, 13)}
      ${tag(136, 146, 'とうめい', 102, 108)}${tag(182, 176, 'しろい', 216, 108)}
      ${tag(82, 214, 'たんさん・みず')}${tag(238, 214, 'あつい まま つめる')}${T(160, 266, 'くちだけ ねつで かたく した しるし', 13, WHITE)}`);
  }

  // ---------- オレンジの キャップ ----------
  {
    const B = 'pet-bottle-orange-cap-b', hot = 'color:#c9634e;--c:#ee8a34;--l:#c9a24a', cold = 'color:#4f7fa8;--l:#a6d6e6', cold2 = 'color:#5f9f7f;--l:#c2d58a';
    const shelf = (x, f, i, l, d) => `<rect x="${x}" y="30" width="146" height="196" rx="6" fill="${f}"/><rect x="${x + 8}" y="62" width="130" height="152" fill="${i}"/><rect x="${x + 8}" y="62" width="130" height="7" fill="${l}"/><rect x="${x + 8}" y="136" width="130" height="7" fill="${d}"/><rect x="${x + 8}" y="208" width="130" height="7" fill="${d}"/>`;
    add('pet-bottle-orange-cap', '320 276', 'オレンジのキャップはあたためてもだいじょうぶなペットボトルのしるし', `
      <defs>${defB(B)}</defs>${bg(276, '#ece4d4')}<rect y="222" width="320" height="54" fill="#c9bfab"/><path d="M0 248H320M80 222L66 276M160 222V276M240 222L254 276" stroke="#b8ad97" stroke-width="2"/>
      ${shelf(8, '#b8573f', '#fbdcae', '#f7a35c', '#8c4735')}${shelf(166, '#4f7fa8', '#d3ebf3', '#f3fbfd', '#3d678a')}
      <circle cx="81" cy="70" r="26" fill="#fff1c4" opacity=".6"/>
      ${[38, 81, 124].map(x => use(B, x, 136, 0.62, hot)).join('')}${[38, 81, 124].map(x => use(B, x, 208, 0.62, hot)).join('')}
      ${use(B, 196, 136, 0.62, cold)}${use(B, 239, 136, 0.62, cold2)}${use(B, 282, 136, 0.62, cold)}${use(B, 196, 208, 0.62, cold2)}${use(B, 239, 208, 0.62, cold)}${use(B, 282, 208, 0.62, cold2)}
      ${[59.5, 102.5].map(x => steam(x, 130, 34, '#e0704a', 3) + steam(x, 202, 34, '#e0704a', 3)).join('')}
      <path d="M217 84v12M212 87l10 6M222 87l-10 6M260 160v12M255 163l10 6M265 163l-10 6" stroke="#6ba8c6" stroke-width="2" stroke-linecap="round"/><path d="M296 69L254 208H270L304 96V69Z" fill="#fff" opacity=".25"/>
      ${shadow(166, 270, 18, 3)}${back(166, 270, 1.100, { top: '#e5b844', long: true, hair: '#6b4a35' })}
      ${tag(81, 46, 'あたためて うれる')}${tag(239, 46, 'つめたい のみもの')}${tag(72, 248, 'オレンジの キャップ', 38, 152)}`);
  }

  // ---------- さんかくの マーク ----------
  add('pet-bottle-mark', '320 256', 'やじるしのさんかくのなかに1、したにペット。ほうりつできまった、わけてあつめるためのしるし', `
    <defs>${defB('pet-bottle-mark-b', 0)}</defs>${bg(256, '#dcebee')}${cloud(270, 28, 0.9)}<path d="M0 150Q80 130 170 146T320 138V220H0Z" fill="#a9c79a"/><rect y="200" width="320" height="56" fill="#c4bba6"/><rect y="198" width="320" height="4" fill="#ddd6c6"/>
    ${tree(302, 176, 1.100)}
    ${shadow(66, 238, 48, 6)}${bottle(62, 238, 2.050, { label: '#5f9f7f', labelD: '#4a8468' })}
    <path d="M73 173L192 136L108 44L61 159Z" fill="#fff" opacity=".45"/><circle cx="67" cy="166" r="9" fill="${WHITE}"/><g transform="translate(67 164) scale(.11)">${mark()}</g>
    <circle cx="153" cy="93" r="62" fill="#2a2924" opacity=".13"/><circle cx="150" cy="90" r="62" fill="#4f7fa8"/><circle cx="150" cy="90" r="57" fill="${WHITE}"/><g transform="translate(150 84) scale(.74)">${mark()}</g>
    ${shadow(256, 236, 46, 6)}<path d="M216 172H296L288 236H224Z" fill="#4f7fa8"/><path d="M278 172H296L288 236H274Z" fill="#3d678a"/><g transform="translate(240 178) rotate(-14)">${use('pet-bottle-mark-b', 0, 0, 0.42)}</g>${use('pet-bottle-mark-b', 258, 180, 0.42)}<g transform="translate(277 180) rotate(16)">${use('pet-bottle-mark-b', 0, 0, 0.42)}</g><rect x="212" y="168" width="88" height="10" rx="3" fill="#6a98bd"/><g transform="translate(250 203) scale(.29)"><circle cy="15" r="76" fill="${WHITE}"/>${mark()}</g>
    ${shadow(178, 238, 20, 4)}${person(178, 238, 1.450, { top: '#e5b844', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -27" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${SKIN}"/><circle cx="15.500" cy="-28" r="1.900" fill="${SKIN}"/>` })}<g transform="translate(206 200) rotate(24)">${use('pet-bottle-mark-b', 0, 8, 0.3)}</g>
    ${tag(260, 62, 'わけて あつめる')}${T(260, 88, 'しるし', 13)}`);
})();
