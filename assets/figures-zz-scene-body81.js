// 場面の図：ひやけ（黒くなるしくみ・歴史）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, person, add } = window.AHA_SCENE;
  const UV = '#8274b8', MEL = '#6b4a32', CELL = '#fbeee2', NUC = '#6a98bd', SK = '#f3cfae', SH = '#e2b18b', TAN = '#c48f64', TANS = '#a97348', RED = '#e8a08c', REDS = '#d98472';
  const f1 = n => +n.toFixed(1);
  const wl = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9A-Za-z.%?]/.test(c) ? 0.64 : 1), 0);
  // 名札（| で改行。数字の幅をつめて計算）
  const lab = (cx, cy, s, tx, ty, z = 12, fill = WHITE) => {
    const L = s.split('|'), w = Math.max(...L.map(wl)) * z + 16, h = L.length * (z + 3.5) + 5;
    return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${f1(w)}" height="${h}" rx="10" fill="${fill}"/>${L.map((l, i) => T(cx, f1(cy + z * 0.36 + (i - (L.length - 1) / 2) * (z + 3.5)), l, z)).join('')}</g>`;
  };
  // しがいせん：ギザギザの矢印
  const uv = (x1, y1, x2, y2, c = UV, w = 3) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, m = l - 9, n = Math.max(3, Math.round(m / 9));
    let d = `M${x1} ${y1}`;
    for (let i = 1; i < n; i++) { const t = m * i / n, a = i % 2 ? 3.6 : -3.6; d += `L${f1(x1 + ux * t - uy * a)} ${f1(y1 + uy * t + ux * a)}`; }
    d += `L${f1(x1 + ux * m)} ${f1(y1 + uy * m)}`;
    return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path transform="translate(${x2} ${y2}) rotate(${f1(Math.atan2(dy, dx) * 57.3)})" d="M0 0L-10 -5.500V5.500Z" fill="${c}"/>`;
  };
  const rays = (x, y, r) => sun(x, y, r) + `<path d="${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return `M${f1(x + c * r * 1.35)} ${f1(y + s * r * 1.35)}L${f1(x + c * r * 1.75)} ${f1(y + s * r * 1.75)}`; }).join('')}" stroke="#e5b844" stroke-width="2.500" stroke-linecap="round"/>`;
  const bad = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}M${x + r * 0.4} ${y - r * 0.4}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/>`;
  const good = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9474"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="none" stroke="${WHITE}" stroke-width="2.600"/>`;
  const cell = (x, y, w, h, nuc = true, c = CELL) => `<rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="13" fill="#dcae95"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="${c}"/>${nuc ? `<ellipse cx="${x + w / 2}" cy="${y + h * 0.56}" rx="${w * 0.2}" ry="${h * 0.24}" fill="${NUC}"/><ellipse cx="${x + w / 2 - w * 0.05}" cy="${y + h * 0.5}" rx="${w * 0.1}" ry="${h * 0.1}" fill="#a3c3da"/>` : ''}`;
  const sac = (x, y, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="5.500" ry="3.800" transform="rotate(${r} ${x} ${y})" fill="${MEL}"/><circle cx="${x - 1.5}" cy="${y - 1.2}" r="1.300" fill="#b78a64"/>`;
  // うで。手首が (x,y)、指は右むき
  const arm = (x, y, rot, s, o = {}) => {
    const { c = SK, d = SH, len = 90, flip = 1, more = '' } = o;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * flip})"><path d="M8 -9L22 -23" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M-${len} -14L0 -10.500Q8 -16 26 -14L32 0L26 15Q8 16 0 10.500L-${len} 14Z" fill="${c}"/><path d="M-${len} 8L0 5.500Q14 11 28 9L26 15Q8 16 0 10.500L-${len} 14Z" fill="${d}"/><path d="M27 -10.500L50 -14M29 -3.200L57 -4.500M29 4.200L54 5.500M26 11.400L46 14.500" stroke="${c}" stroke-width="6.600" stroke-linecap="round"/><path d="M48 -14.300l2.500 -.3M55 -4.900l2.500 -.1M52 5l2.500 .1M44 14l2.500 .4" stroke="#fbe6d6" stroke-width="3.600" stroke-linecap="round"/>${more}</g>`;
  };
  // 胸から上の人。(x,y) は胸の下のまんなか、高さ約 80*s
  const bust = (x, y, s, o = {}) => {
    const { skin = SK, hair = '#5a4334', top = '#4d5b7a', dark = '#3d4964', beard = '', must = false, white = true, hat = '', body = '' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-29 0C-29 -22 -22 -31 -8 -34H8C22 -31 29 -22 29 0Z" fill="${top}"/><path d="M12 -33C24 -30 29 -21 29 0H17Z" fill="${dark}"/>${white ? `<path d="M-9 -35L0 -8L9 -35Z" fill="${WHITE}"/><path d="M-9 -35L-13 -27L-1 -7ZM9 -35L13 -27L1 -7Z" fill="${dark}"/>` : ''}${body}<path d="M-6 -44H6V-34Q0 -28 -6 -34Z" fill="${SH}"/><circle cx="-15.500" cy="-55" r="3.200" fill="${skin}"/><circle cx="15.500" cy="-55" r="3.200" fill="${skin}"/><path d="M-15.500 -60C-15.500 -76 15.500 -76 15.500 -60C16 -46 8 -38 0 -38S-16 -46 -15.500 -60Z" fill="${skin}"/>${beard ? `<path d="M-15.500 -56C-16 -40 -7 -31 0 -31S16 -40 15.500 -56C12 -47 7 -49 0 -49S-12 -47 -15.500 -56Z" fill="${beard}"/>` : ''}<path d="M-17 -55C-20 -72 -11 -80 1 -80S20 -72 17 -55C15 -64 10 -68 2 -67C-7 -67 -14 -64 -17 -55Z" fill="${hair}"/><path d="M-11 -72Q-5 -77 3 -77" stroke="${WHITE}" opacity=".25" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="-5.800" cy="-56" r="1.700" fill="${INK}"/><circle cx="5.800" cy="-56" r="1.700" fill="${INK}"/><circle cx="-10" cy="-51" r="2.700" fill="#e08f80" opacity=".6"/><circle cx="10" cy="-51" r="2.700" fill="#e08f80" opacity=".6"/>${must ? `<path d="M-7 -47Q-3 -51 0 -49Q3 -51 7 -47Q3 -46 0 -47Q-3 -46 -7 -47Z" fill="${beard || hair}"/>` : ''}<path d="M-3 -45Q0 -42.500 3 -45" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>${hat}</g>`;
  };
  const medal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -26H-1L4 -8H-3Z" fill="#4f7fa8"/><path d="M8 -26H1L-4 -8H3Z" fill="#6a98bd"/><circle r="11" fill="#c9942f"/><circle r="8.500" fill="#e9c35d"/><path d="M0 -5.500L1.600 -1.800L5.500 -1.600L2.500 1L3.500 5L0 2.800L-3.500 5L-2.500 1L-5.500 -1.600L-1.600 -1.800Z" fill="#b78325"/></g>`;
  const SPEC = ['#7a5aa8', '#4f6fbf', '#5fa5cf', '#5fa06f', '#ecc855', '#e09d62', '#c9634e'];
  // ひふの断面
  const skin = (x, y, w, h, top = '#f6dcc8') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e9b7a8"/><path d="M${x} ${y}H${x + w}V${y + h * 0.5}${Array.from({ length: Math.round(w / 20) }, (_, i, n = Math.round(w / 20)) => `q${-w / n / 2} ${i % 2 ? -7 : 7} ${-w / n} 0`).join('')}Z" fill="${top}"/><rect x="${x}" y="${y}" width="${w}" height="4" fill="#fbeee2"/>`;

  // ---------- くろく なる しくみ ----------
  {
    const row = (y, xs, w, h) => xs.map(x => cell(x, y, w, h, y > 0)).join('');
    add('hy-transfer', '320 224', 'いろの さいぼうは メラニンを ちいさな ふくろ（メラノソーム）に いれて、のばした うでの さきから まわりの ひふの さいぼうに わたす', `
      ${bg(224, '#efcdb8')}
      ${row(-20, [-66, 20, 106, 192, 278], 80, 58)}${row(46, [-24, 62, 166, 252], 82, 58)}${row(112, [-42, 278], 84, 56)}
      <path d="M0 176Q40 168 80 176T160 178T240 176T320 176V224H0Z" fill="#e3a596"/>
      <path d="M150 146C134 138 120 122 112 96M170 146C186 138 198 122 206 96M144 154C110 146 84 146 40 142M176 154C210 146 236 146 280 142M160 144C158 120 160 100 157 62" stroke="#a8784f" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M148 143C134 134 122 118 114 98M172 143C184 134 194 118 203 98M142 151C110 143 84 143 52 140M178 151C210 143 236 143 266 140" stroke="#c99a70" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="160" cy="154" rx="29" ry="20" fill="#a8784f"/><ellipse cx="158" cy="152" rx="26" ry="17" fill="#d0a57e"/><ellipse cx="160" cy="157" rx="10" ry="7" fill="${NUC}"/>
      ${[[142, 150], [150, 142], [162, 141], [173, 144], [178, 153], [144, 160]].map(p => sac(...p)).join('')}
      ${sac(128, 129, 55)}${sac(116, 109, 65)}${sac(192, 129, -55)}${sac(204, 109, -65)}${sac(112, 147, 6)}${sac(82, 144)}${sac(208, 147, -6)}${sac(238, 144)}${sac(159, 118, 90)}${sac(158, 88, 90)}
      ${sac(100, 86, 30)}${sac(116, 82)}${sac(86, 92)}${sac(218, 86, -30)}${sac(202, 82)}${sac(232, 92)}${sac(34, 136)}${sac(24, 126)}${sac(286, 136)}${sac(296, 126)}
      ${arrow(136, 100, 325, 16, '#e08a4a', 6)}${arrow(184, 100, 35, 16, '#e08a4a', 6)}${arrow(56, 160, 270, 18, '#e08a4a', 6)}${arrow(264, 160, 90, 18, '#e08a4a', 6)}
      ${tag(74, 20, 'メラニンの ふくろ', 86, 91)}${tag(246, 20, 'ひふの さいぼう', 238, 58)}
      ${tag(160, 206, 'いろの さいぼうが くばる', 160, 166, 12.5)}`);

    const dna = (x, y, broken) => `<path d="M${x - 22} ${y - 6}q11 -9 22 0t22 0M${x - 22} ${y + 6}q11 9 22 0t22 0" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x - 16} ${y - 8}v16M${x - 8} ${y - 8}v16M${x + 8} ${y - 4}v8M${x + 16} ${y - 3}v8" stroke="#cde2ee" stroke-width="2"/>${broken ? `<path d="M${x + 1} ${y - 14}l-5 9l8 5l-5 13" stroke="${NUC}" stroke-width="5" fill="none"/>${bad(x + 2, y, 8)}` : ''}`;
    const big = (x) => `<rect x="${x - 62}" y="86" width="124" height="104" rx="20" fill="#d9a88e"/><rect x="${x - 62}" y="82" width="124" height="104" rx="20" fill="${CELL}"/><path d="M${x - 62} 102Q${x - 62} 82 ${x - 42} 82H${x + 42}Q${x + 50} 82 ${x + 56} 88Q${x - 40} 86 ${x - 54} 160Q${x - 62} 172 ${x - 62} 160Z" fill="#fff8f0"/><ellipse cx="${x}" cy="146" rx="36" ry="27" fill="#4f7fa8"/><ellipse cx="${x - 2}" cy="144" rx="33" ry="24" fill="${NUC}"/>`;
    add('hy-cap', '320 236', 'メラニンを もらった ひふの さいぼうは、かくの うえ（ひふの おもての がわ）に メラニンを ぼうしの ように のせる。しがいせんを すいこんで、かくの なかの いでんしを まもる', `
      ${bg(236, '#efcdb8')}<rect width="320" height="58" fill="#cfe5ec"/><path d="M0 58Q40 50 80 58T160 58T240 58T320 58V72H0Z" fill="#f8e2d0"/>
      <rect y="196" width="320" height="40" fill="#e6bca6"/>
      ${big(82)}${big(238)}
      ${dna(80, 146, true)}${dna(236, 148)}
      <path d="M196 141C198 104 278 104 280 141C262 122 214 122 196 141Z" fill="${MEL}"/>
      ${[[204, 128], [213, 119], [225, 114], [238, 112], [251, 114], [263, 119], [272, 128], [220, 122], [244, 119], [257, 123], [232, 119]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#86603f"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.500" fill="#b78a64"/>`).join('')}
      ${uv(44, 38, 66, 130)}${uv(110, 38, 97, 128)}${uv(208, 38, 222, 108)}${uv(270, 38, 254, 108)}
      ${lab(80, 20, 'ぼうし なし', null, null, 13)}${lab(238, 20, 'メラニンの ぼうし', null, null, 13)}
      ${arrow(160, 28, 0, 20, '#6f8f9a', 6)}${tag(160, 66, 'おもて', null, null, 11.5)}
      ${lab(82, 214, 'いでんしに きず', null, null, 12.5)}${lab(238, 214, 'ぼうしが すいこむ', null, null, 12.5)}`);

    const gr = (x, y, c, l, n) => { let d = '', e = ''; for (let j = 0; j < 3; j++) for (let k = 0; k < n; k++) { const a = x + k * 17 + (j % 2) * 8, b = y + j * 12; d += `M${a} ${b}h.1`; e += `M${a - 1.5} ${b - 1.5}h.1`; } return `<path d="${d}" stroke="${c}" stroke-width="10.400" stroke-linecap="round"/><path d="${e}" stroke="${l}" stroke-width="3.200" stroke-linecap="round"/>`; };
    const grains = (x, c, l) => gr(x, 76, c, l, 7);
    const TY = [['#f8e2d2', '#c9854a'], ['#f1d2b5', '#6b4a35'], ['#ddb48e', '#4a382d'], ['#c08f66', '#3f322b'], ['#8f6342', '#332a26'], ['#664630', '#2c2523']];
    add('hy-types', '320 272', 'メラニンには、ちゃいろから くろの メラニン（しがいせんを よく ふせぐ）と、あかから きんいろの メラニン（しがいせんを とおしやすい）が ある。ひふの タイプは 6だんかいで、にほんの ひとは タイプ2から4くらい', `
      ${bg(136, '#cfe5ec')}<rect y="60" width="320" height="76" fill="#f3d6c2"/><rect y="112" width="320" height="24" fill="#e6b3a4"/><rect y="60" width="320" height="4" fill="#fbeee2"/><rect x="158" width="4" height="136" fill="${WHITE}"/>
      ${grains(24, MEL, '#a47b58')}${grains(184, '#dc8a48', '#f6cf8c')}
      ${uv(46, 32, 54, 69)}${uv(104, 32, 98, 69)}${uv(204, 32, 212, 120)}${uv(270, 32, 262, 120)}
      ${lab(80, 18, 'ちゃいろ〜くろ', null, null, 12.5)}${lab(240, 18, 'あか〜きんいろ', null, null, 12.5)}
      ${lab(80, 123, 'しがいせんを よく ふせぐ', null, null, 11.5)}${lab(238, 123, 'とおしやすい', null, null, 11.5)}
      <rect y="136" width="320" height="136" fill="#dfe9dc"/><rect y="206" width="320" height="66" fill="#d8bd97"/><rect y="203" width="320" height="4" fill="${WHITE}"/>
      <rect x="58" y="142" width="152" height="80" rx="12" fill="#f4d9a8"/><rect x="58" y="142" width="152" height="80" rx="12" fill="none" stroke="#c9634e" stroke-width="2" stroke-dasharray="5 4"/>
      ${TY.map(([s, h], i) => { const x = 34 + i * 50; return shadow(x, 218, 13) + person(x, 218, 1.18, { skin: s, hair: h, top: ['#6a98bd', '#e5b844', '#5f9f7f', '#c9634e', '#8f83bf', '#e09d62'][i], bottom: '#5a5f70', long: i % 2 === 1 }) + T(x, 159, i + 1, 13.5, '', 'middle', 700); }).join('')}
      ${T(134, 238, 'にほんの ひとは 2〜4くらい', 12.5, '#a34733')}
      ${T(8, 260, 'あかく なりやすい', 12, '', 'start')}${T(312, 260, 'くろく なりやすい', 12, '', 'end')}
      <path d="M124 256H190" stroke="#a98a63" stroke-width="2"/><path d="M118 256l8 -4v8zM196 256l-8 -4v8z" fill="#a98a63"/>`);

    add('hy-not-healthy', '320 240', '「ひやけは けんこうてき」は まちがい。ひやけは、しがいせんの ひがいを ふせごうと する からだの まもりの はんのう。ひやけの いろは ひふが いたんだ しるし', `
      ${bg(112, '#bfe0ea')}<rect y="66" width="320" height="24" fill="#6faac4"/><path d="M0 86Q90 74 180 84T320 80V112H0Z" fill="#ead4a0"/>${rays(292, 24, 11)}
      ${bust(52, 114, 1.12, { skin: TAN, top: '#e5b844', dark: '#c9942f', white: false })}
      <path d="M104 62L88 70L108 74Z" fill="${WHITE}"/><rect x="102" y="38" width="172" height="42" rx="14" fill="${WHITE}"/>${T(188, 64, 'ひやけは けんこうてき', 13.5)}${bad(274, 78, 14)}
      <rect y="112" width="320" height="128" fill="#d6e6da"/><rect y="164" width="320" height="76" fill="#cf9b72"/><rect y="164" width="320" height="5" fill="#e0b48c"/><rect y="204" width="320" height="36" fill="#e9b7a8"/>
      ${gr(4, 177, MEL, '#a47b58', 19)}
      ${uv(20, 118, 32, 160)}${uv(54, 118, 64, 160)}
      ${good(100, 138, 12)}${lab(212, 138, 'ひふを まもろうと する はんのう', null, null, 11.8)}
      ${lab(160, 222, 'いろは ひふが いたんだ しるし', null, null, 12.5)}`);
  }

  // ---------- いつ、どこで つよい ----------
  {
    const band = (y, sky, gr, txt, v, sc, o) => { const w = f1(v * 2.62); return `<rect y="${y}" width="320" height="58" fill="${sky}"/><path d="M0 ${y + 46}Q80 ${y + 42} 160 ${y + 46}T320 ${y + 44}V${y + 58}H0Z" fill="${gr}"/>${sc}${shadow(24, y + 53, 12)}${person(24, y + 53, 1.12, o)}${T(48, y + 19, txt, 12.5, '', 'start')}<rect x="48" y="${y + 28}" width="${w}" height="16" rx="${Math.min(4, w / 3)}" fill="#c98a2a"/><rect x="48" y="${y + 28}" width="${w}" height="11" rx="${Math.min(4, w / 3)}" fill="#e9b843"/>${T(54 + w, y + 41, v + 'ふん', 13, '', 'start', 700)}`; };
    const bare = (x, y) => `<path d="M${x} ${y}V${y - 26}M${x} ${y - 12}l-8 -10M${x} ${y - 16}l8 -10M${x} ${y - 22}l-5 -8" stroke="#8a6449" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
    add('hy-vitamin-d', '320 238', 'しがいせんで ひふの なかに ビタミンディーが できる。はれた ひの ひる、かおと てのこうで おなじ りょうを つくるのに かかる じかん。7がつの つくば 3.5ふん、12がつの つくば 22.4ふん、12がつの さっぽろ 76.4ふん', `
      ${bg(238, '#e8d2a6')}${T(160, 20, 'はれた ひの ひる 12じ、かおと てのこう', 12.5)}
      ${band(30, '#b5dcec', '#7fb087', '7がつ つくば', 3.5, rays(292, 48, 9) + tree(254, 80, 0.8) + tree(222, 78, 0.6), { top: '#e5b844', long: true })}
      ${band(88, '#d3e4ea', '#c4ad7c', '12がつ つくば', 22.4, sun(292, 112, 8) + bare(250, 136) + bare(222, 134), { top: '#4f7fa8', bottom: '#5a5f70' })}
      ${band(146, '#c7d5e2', '#f1f6f8', '12がつ さっぽろ', 76.4, sun(296, 160, 7) + `<path d="M218 174l10 -18l10 18zM238 174l9 -14l9 14z" fill="#e4edf2"/>`, { top: '#c9634e', bottom: '#4f6f8c' })}
      ${T(160, 226, 'ビタミンDを おなじ りょう つくるのに かかる じかん', 11.8)}`);

    // 10じ〜2じが 7わりに なる 山（標準偏差 1.93時間）
    const X = h => 20 + (h - 6) * 280 / 12, Y = h => 174 - 104 * Math.exp(-((h - 12) ** 2) / (2 * 1.93 ** 2));
    const crv = (a, b) => { let d = ''; for (let h = a; h <= b + 0.001; h += 0.4) d += `L${f1(X(h))} ${f1(Y(h))}`; return d; };
    add('hy-day', '320 236', '1にちの しがいせんの つよさ。しょうごごろが いちばん つよい。なつは ごぜん10じから ごご2じに、1にちの やく 70%を あびる', `
      ${bg(236, '#cfe6ee')}<rect x="${f1(X(10))}" width="${f1(X(14) - X(10))}" height="176" fill="#fbe6a6"/>
      ${cloud(48, 52, 0.8)}${cloud(276, 44, 0.8)}<path d="M20 150Q36 60 160 50T300 150" stroke="#e9b843" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/>
      <circle cx="22" cy="142" r="8" fill="#ecb27a"/><circle cx="298" cy="142" r="8" fill="#ecb27a"/>${rays(160, 50, 11)}
      <path d="M20 174${crv(6, 18)}L300 174Z" fill="#b3a8d6"/><path d="M${f1(X(10))} 174${crv(10, 14)}L${f1(X(14))} 174Z" fill="${UV}"/>
      <rect y="174" width="320" height="62" fill="#a9c79a"/><rect y="174" width="320" height="5" fill="#86b083"/>
      ${[[6, '6じ'], [10, '10じ'], [12, '12じ'], [14, '2じ'], [18, '6じ']].map(([h, t]) => `<path d="M${f1(X(h))} 171v9" stroke="${INK}" stroke-width="1.600"/>${T(f1(X(h)), 195, t, 12.5)}`).join('')}
      ${T(160, 138, 'やく', 13, WHITE)}${T(160, 160, '70%', 20, WHITE, 'middle', 700)}
      ${lab(160, 17, 'しょうごごろが いちばん つよい', null, null, 12.5)}${T(160, 222, 'なつの ごぜん10じ〜ごご2じ', 13)}`);

    const P = 0.96, base = 184;
    const col = (i, c, a, b, t, v) => { const x = i * 80; return `<rect x="${x}" width="80" height="${base}" fill="${c}"/>${b ? `<rect x="${x + 22}" y="${base - b * P}" width="36" height="${b * P}" rx="4" fill="#b3a8d6"/>` : ''}<rect x="${x + 22}" y="${f1(base - a * P)}" width="36" height="${f1(a * P)}" rx="4" fill="${UV}"/><rect x="${x + 25}" y="${f1(base - a * P + 4)}" width="5" height="${f1(a * P - 8)}" rx="2.500" fill="#a599d0"/>${lab(x + 40, f1(base - (b || a) * P - 13), v, null, null, 11.5)}`; };
    const wet = (x, y) => `<path d="M${x} ${y}l-3 8" stroke="#4f7fa8" stroke-width="2.200" stroke-linecap="round"/>`;
    add('hy-clouds', '320 236', 'かいせいを 100と すると、うすぐもりは 80から 90、くもりは やく 60、あめは やく 30。くもって いても しがいせんは とどく', `
      ${col(0, '#a9d6ea', 100, 0, '', '10わり')}${col(1, '#c4dfe9', 80, 90, '', '8〜9わり')}${col(2, '#c3cdd3', 60, 0, '', 'やく 6わり')}${col(3, '#a7b5bf', 30, 0, '', 'やく 3わり')}
      ${rays(40, 32, 13)}${sun(120, 30, 12)}<g opacity=".78">${cloud(114, 38, 1, '#eef4f6')}${cloud(136, 28, 0.8, '#eef4f6')}</g>
      ${cloud(206, 34, 1.25, '#8e9ba4')}${cloud(192, 44, 1, '#a5b0b7')}${cloud(284, 32, 1.25, '#6f7e89')}${cloud(272, 44, 1, '#83919b')}
      ${[[256, 64], [272, 60], [290, 66], [306, 60], [264, 84], [284, 88], [300, 82], [254, 106], [312, 104]].map(p => wet(...p)).join('')}
      <rect y="${base}" width="320" height="52" fill="#a9c79a"/><rect y="${base}" width="320" height="4" fill="#86b083"/><ellipse cx="280" cy="187" rx="34" ry="3" fill="#8dbbd3"/>
      ${['かいせい', 'うすぐもり', 'くもり', 'あめ'].map((t, i) => T(40 + i * 80, 204, t, 12.5)).join('')}
      ${T(160, 226, 'くもって いても しがいせんは とどく', 13)}`);

    const B = 1.9, rw = (i, t, a, b, v, c, tex, bar, bar2) => { const y = 32 + i * 40; return `<rect y="${y}" width="320" height="40" fill="${i % 2 ? '#dcebee' : '#cfe3ea'}"/><rect x="4" y="${y + 22}" width="40" height="15" rx="4" fill="${c}"/><g transform="translate(4 ${y + 22})">${tex}</g>${uv(8, y + 3, 23, y + 21, UV, 2)}${uv(25, y + 21, 40, y + 3, '#c9634e', 2)}${T(50, y + 25, t, 11.6, '', 'start')}<rect x="124" y="${y + 9}" width="${f1(b * B)}" height="22" rx="4" fill="${bar2}"/>${a ? `<rect x="124" y="${y + 9}" width="${f1(a * B)}" height="22" rx="4" fill="${bar}"/>` : ''}${T(f1(130 + b * B), y + 25, v, 13, '', 'start', 700)}`; };
    add('hy-reflect', '320 240', 'じめんで はねかえる しがいせん。しんせつ 80%、すなはま 10から25%、すいめん 10から20%、アスファルト 10%、しばふ・つち 10%いか', `
      ${bg(240, '#ead4a0')}${T(160, 21, 'じめんで はねかえる わりあい', 13.5)}
      ${rw(0, 'しんせつ', 80, 80, '80%', '#ffffff', '<path d="M3 5q8 -5 16 0t17 0" stroke="#c9dbe6" stroke-width="2.500" fill="none"/>', '#ffffff', '#ffffff')}
      ${rw(1, 'すなはま', 10, 25, '10〜25%', '#e6c887', '<path d="M7 5h.1M14 9h.1M22 5h.1M30 10h.1M34 5h.1M9 11h.1" stroke="#b08d4e" stroke-width="2.200" stroke-linecap="round"/>', '#d0a350', '#ecd196')}
      ${rw(2, 'すいめん', 10, 20, '10〜20%', '#6a98bd', '<path d="M4 5q4 -3 8 0t8 0t8 0t8 0M8 11q4 -3 8 0t8 0t8 0" stroke="#cde2ee" stroke-width="1.800" fill="none"/>', '#4f7fa8', '#9cc0d8')}
      ${rw(3, 'アスファルト', 10, 10, '10%', '#6f7880', '<path d="M4 7h9M18 7h9M31 7h6" stroke="#f2ede0" stroke-width="2.200"/>', '#6f7880', '#6f7880')}
      ${rw(4, 'しばふ・つち', 0, 10, '10%いか', '#a67c55', '<path d="M0 5V2l3 -4l2 4l3 -5l2 5l3 -4l3 4l3 -5l2 5l3 -4l3 4l3 -5l2 5l3 -4l3 4l2 -2V5Z" fill="#5f9f7f"/>', '', '#7fb087')}`);

    add('hy-shade', '320 240', 'ひかげでも、そらで ちらばった しがいせんが とどく。ひかげは ひなたの やく 50%。しがいせんの やく 6わりは ちらばった ひかり', `
      ${bg(240, '#b9dceb')}<path d="M0 166Q60 146 130 158T320 150V240H0Z" fill="#a4c993"/><rect y="176" width="320" height="64" fill="#8fbb84"/>
      <path d="M44 48L196 60L118 196H40Z" fill="#fbe9a8" opacity=".55"/>
      ${rays(34, 40, 14)}${cloud(120, 30, 0.8)}
      <ellipse cx="238" cy="192" rx="72" ry="13" fill="#54805c" opacity=".75"/>
      <path d="M200 194Q206 170 203 104H221Q218 170 226 194Z" fill="#8a6449"/><path d="M213 104h8Q218 170 226 194H214Z" fill="#6f4f3a"/>
      <circle cx="184" cy="84" r="25" fill="#5f9f7f"/><circle cx="240" cy="84" r="27" fill="#4a8567"/><circle cx="212" cy="66" r="33" fill="#5f9f7f"/><circle cx="222" cy="92" r="20" fill="#4a8567"/><circle cx="200" cy="54" r="15" fill="#86bb95"/><circle cx="178" cy="78" r="10" fill="#7bb28c"/>
      ${uv(60, 56, 72, 126, UV, 3.6)}${uv(152, 36, 100, 128, '#a294d2')}${uv(306, 44, 276, 138, '#a294d2')}${uv(312, 104, 286, 160, '#a294d2')}
      ${shadow(86, 197, 17)}${person(82, 196, 1.45, { top: '#e5b844', bottom: '#4f6f8c' })}${person(256, 196, 1.45, { top: '#d5806c', bottom: '#5a5f70', long: true, hair: '#4a382d', skin: '#e2bb98' })}
      ${lab(82, 214, 'ひなた 100', null, null, 12.5)}${lab(246, 214, 'ひかげ やく 50', null, null, 12.5)}
      ${lab(222, 17, 'ちらばった ひかりが やく 6わり', 299, 66, 11.5)}`);

    // ぼうしと ふく
    const HAT = `<path d="M-19 -66C-19 -86 -10 -90 0 -90S19 -86 19 -66Z" fill="#e6c887"/><path d="M8 -88C15 -86 19 -80 19 -66H9Z" fill="#cfa95f"/><path d="M-19 -72Q0 -66 19 -72V-65Q0 -60 -19 -65Z" fill="#c9634e"/><path d="M-46 -62Q0 -78 46 -62Q0 -50 -46 -62Z" fill="#e6c887"/><path d="M-46 -62Q0 -50 46 -62Q0 -44 -46 -62Z" fill="#b98f47"/><path d="M-19 -68Q0 -61 19 -68V-73Q0 -66 -19 -73Z" fill="#c9634e"/>`;
    add('hy-hat', '320 250', 'ぼうしの つばが 7センチ あると、しがいせんを やく 60% カットできる。そでの ながい えりつきの シャツの ように からだを おおう ぶぶんの おおい ふくは、くびや うで、かたを まもる', `
      ${bg(250, '#bfe0ea')}<rect x="160" width="160" height="250" fill="#d9ead6"/><path d="M0 170Q80 160 160 170V250H0Z" fill="#6faac4"/><path d="M0 190Q80 182 160 190V250H0Z" fill="#ead4a0"/><path d="M160 178Q240 164 320 178V250H160Z" fill="#a4c993"/><rect x="158" width="4" height="250" fill="${WHITE}"/>
      ${bust(80, 204, 1.35, { top: '#6a98bd', dark: '#4f7fa8', white: false, hat: `<g transform="translate(0 -9)">${HAT}</g>` })}
      ${uv(24, 38, 34, 98)}${uv(140, 38, 124, 98)}
      <path d="M107 122H142M107 117v10M142 117v10" stroke="${INK}" stroke-width="1.600"/>${T(131, 143, '7cm', 13.5, '', 'middle', 700)}
      ${lab(80, 20, 'つば 7センチ', null, null, 13)}${lab(80, 224, 'しがいせん|やく 60% カット', null, null, 12)}
      <g transform="translate(240 200) scale(1.45)"><path d="M-20 -46C-32 -42 -34 -24 -36 -4H-25L-20 -24Z" fill="#fbf4e2"/><path d="M20 -46C32 -42 34 -24 36 -4H25L20 -24Z" fill="#e2d5b8"/><circle cx="-30.500" cy="0" r="5" fill="${SK}"/><circle cx="30.500" cy="0" r="5" fill="${SK}"/><path d="M-36 -8H-25V-3H-36.500ZM36 -8H25V-3H36.500Z" fill="#cfbf9c"/><path d="M-22 -44Q0 -56 22 -44L21 4H-21Z" fill="#fbf4e2"/><path d="M10 -49L22 -44L21 4H12Z" fill="#e2d5b8"/><path d="M0 -40V4" stroke="#cfbf9c" stroke-width="1.500"/><path d="M3 -30h.1M3 -18h.1M3 -6h.1" stroke="#b0835a" stroke-width="2.800" stroke-linecap="round"/></g>
      <g transform="translate(240 200) scale(1.45)"><path d="M-6 -56H6V-46Q0 -40 -6 -46Z" fill="${SH}"/></g>${bust(240, 176, 1.35, { white: false }).replace(/<path d="M-29 0C[^>]*><path d="M12 -33C[^>]*>/, '').replace(/<path d="M-6 -44H6[^>]*>/, '')}
      <g transform="translate(240 200) scale(1.45)"><path d="M-10 -54L0 -41L-9 -35L-15 -48ZM10 -54L0 -41L9 -35L15 -48Z" fill="${WHITE}"/><path d="M-9 -35L0 -41L9 -35L15 -48" stroke="#cfbf9c" stroke-width="1.200" fill="none"/></g>
      ${uv(180, 66, 196, 132)}${uv(302, 66, 286, 132)}
      ${lab(240, 20, 'えりつき・ながそで', null, null, 13)}${lab(240, 226, 'くび・うで・かたを|まもる', null, null, 12)}`);

    add('hy-look', '320 240', 'なつの おわりに、Tシャツの そでを すこし めくって、そでの なかと そとの うでの いろを くらべる。どっちが くろい？ たいようは みない。ひなたで ながく ためさない', `
      ${room(240, 186, '#dfe9dc', '#d8bd97')}<rect x="214" y="10" width="90" height="66" rx="4" fill="${WHITE}"/><rect x="219" y="15" width="80" height="56" fill="#bfe0ea"/><path d="M219 60Q240 48 262 58T299 54V71H219Z" fill="#a4c993"/>${cloud(270, 34, 0.6)}<path d="M259 15V71" stroke="${WHITE}" stroke-width="4"/>
      <path d="M0 74C28 74 50 82 64 92L60 156C40 176 30 190 28 240H0Z" fill="#e09d62"/><path d="M0 176C24 172 44 164 60 156C40 176 30 190 28 240H0Z" fill="#c47f45"/>
      ${arm(222, 122, 0, 1.32, { c: TAN, d: TANS, len: 134 })}
      <path d="M46 103.500L134 107.300Q138 122 134 136.700L46 140.500Z" fill="${SK}"/><path d="M46 132L134 129.500Q135.500 133 134 136.700L46 140.500Z" fill="${SH}"/>
      <path d="M44 88Q62 84 80 92Q90 122 80 152Q62 160 44 154Z" fill="#eab27c"/><path d="M80 92Q90 122 80 152L71 154Q81 122 71 89Z" fill="#c47f45"/><path d="M50 90Q60 122 50 154" stroke="#d08c52" stroke-width="2" fill="none"/>
      ${arrow(44, 68, 270, 22, '#6f8f9a', 6)}
      ${lab(92, 48, 'そでを すこし めくる', 78, 98)}
      ${lab(108, 164, 'なか', 108, 124, 13)}${lab(172, 164, 'そと', 172, 124, 13)}
      ${T(256, 169, 'どっちが くろい？', 13, '', 'middle', 700)}
      ${bad(20, 216, 9)}${lab(88, 216, 'たいようを みない')}${bad(170, 216, 9)}${lab(246, 216, 'ひなたで ためさない')}`);
  }

  // ---------- れきし ----------
  {
    const WD = '#8a6449';
    const frame = (x, y, yr, n, o, icon) => `<rect x="${x - 38}" y="${y}" width="76" height="82" rx="5" fill="#9c6d3f"/><rect x="${x - 38}" y="${y}" width="76" height="4" rx="2" fill="#c89a62"/><rect x="${x - 32}" y="${y + 6}" width="64" height="70" fill="${o.wall}"/>${bust(x, y + 76, 0.84, o)}<g transform="translate(${x + 33} ${y + 70})"><circle r="16" fill="#8a5f36" opacity=".35" cy="2"/><circle r="15" fill="${WHITE}"/>${icon}</g>${lab(x, y + 100, `${yr}|${n}`, null, null, 12)}`;
    const jar = `<path d="M-9 -1H9L7 9H-7Z" fill="#e9b843"/><rect x="-10" y="-4" width="20" height="4" rx="2" fill="#c9942f"/><path d="M-7 -4Q-4 -11 0 -9Q5 -10 7 -4Z" fill="#dbe9ee"/>`;
    add('hyh-people', '320 280', 'ひやけの なぞに とりくんだ ひとたち。1801ねん リッター、1820ねん ホーム、1889ねん ウィドマルク、1903ねん フィンセン、1946ねん グライター', `
      ${bg(280, '#cfdccb')}<rect y="264" width="320" height="16" fill="#b0835a"/><rect y="260" width="320" height="5" fill="${WHITE}"/><path d="M0 8H320" stroke="#b9cab6" stroke-width="4"/>
      ${frame(56, 14, 1801, 'リッター', { wall: '#ddd3ea', top: '#6f62a8', dark: '#554a86', hair: '#6b4a35' }, `<path d="M-2 -8L6 6H-10Z" fill="#a9d0e2"/><path d="M2 -1L12 -4" stroke="#c9634e" stroke-width="2.500"/><path d="M3 1L12 1" stroke="#ecc855" stroke-width="2.500"/><path d="M4 3L11 6" stroke="#7a5aa8" stroke-width="2.500"/>`)}
      ${frame(160, 14, 1820, 'ホーム', { wall: '#e9dcc0', top: '#4d5b7a', dark: '#38445e', hair: '#9a8f82' }, `<path d="M-12 1H8" stroke="${SK}" stroke-width="7" stroke-linecap="round"/><path d="M-7 -6H6L8 7H-9Z" fill="#33322e"/>`)}
      ${frame(264, 14, 1889, 'ウィドマルク', { wall: '#d3e2e6', top: '#8a5a4a', dark: '#6c4438', hair: '#7a5a3c', beard: '#8a6a4a', must: true }, `<path d="M-14 5A15 15 0 0 0 14 5Z" fill="${SK}"/><ellipse cy="7" rx="7" ry="2.500" fill="#dd7f6c"/><path d="M-4 -10l3 5l-3 4l3 4M4 -10l3 5l-3 4l3 4" stroke="${UV}" stroke-width="2" fill="none"/>`)}
      ${frame(106, 134, 1903, 'フィンセン', { wall: '#d6e6d2', top: '#5a7a5a', dark: '#456146', hair: '#4a382d', beard: '#5a4636', must: true }, `<g transform="scale(.62) translate(0 6)">${medal(0, 0)}</g>`)}
      ${frame(214, 134, 1946, 'グライター', { wall: '#f0dcc0', top: '#4f7fa8', dark: '#3b658a', hair: '#8a6a45' }, jar)}`);

    const dark = h => `${bg(h, '#5b5568')}<path d="M0 0H320V20L0 60Z" fill="#676075"/>`;
    const fan = (px, py, x0, w, y, n = 7, o = 0.55) => SPEC.map((c, i) => `<path d="M${px} ${py}L${x0 + i * w} ${y}H${x0 + i * w + w}Z" fill="${c}" opacity="${o}"/>`).join('');
    const prism = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -20L22 16H-22Z" fill="#bfe0ea"/><path d="M0 -20L22 16H6Z" fill="#8dbbd3"/><path d="M-3 -10L-14 10" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/></g>`;
    const therm = (x, y, h, lv, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="${-h}" width="10" height="${h + 4}" rx="5" fill="${WHITE}"/><path d="M-1 ${-h + 8}h4M-1 ${-h + 15}h4M-1 ${-h + 22}h4" stroke="#b7bdbf" stroke-width="1"/><rect x="-1.800" y="${-lv}" width="3.600" height="${lv + 2}" fill="#c9634e"/><circle cy="5" r="7" fill="${WHITE}"/><circle cy="5" r="5" fill="#c9634e"/></g>`;
    add('hyh-herschel', '320 244', '1800ねん、ハーシェルが にじの あかの そとに みえない ひかり（せきがいせん）を みつけた。リッターは「あかの そとに あるなら、むらさきの そとにも あるはず」と かんがえた', `
      ${dark(244)}<path d="M320 0V34L206 60L200 44L300 0Z" fill="#fff3c4" opacity=".85"/>
      ${fan(196, 58, 102, 17, 140)}<path d="M196 58L221 140H292Z" fill="#c9634e" opacity=".16"/>
      <rect y="136" width="320" height="58" fill="${WD}"/><rect y="136" width="320" height="6" fill="#a98060"/><rect y="194" width="320" height="50" fill="#d9c094"/>
      ${SPEC.map((c, i) => `<rect x="${102 + i * 17}" y="146" width="17.300" height="32" fill="${c}"/>`).join('')}
      <rect x="221" y="146" width="70" height="32" fill="#e9a08c" opacity=".28"/><rect x="29" y="146" width="72" height="32" rx="3" fill="none" stroke="#d8c9ee" stroke-width="2" stroke-dasharray="4 3"/>${T(65, 170, '？', 21, '#f4ecff', 'middle', 700)}
      ${therm(270, 163, 40, 33)}${prism(200, 50, 1.1)}
      ${lab(70, 102, 'めに みえる ひかり', 134, 151)}${lab(268, 88, '1800ねん|ハーシェル', null, null, 12)}
      ${lab(228, 186, 'せきがいせん', 246, 163, 11.5)}${lab(65, 186, 'こっちにも？', null, null, 11.5)}
      ${bust(34, 244, 0.5, { top: '#6f62a8', dark: '#554a86', hair: '#6b4a35' })}<path d="M50 218L62 213V223Z" fill="${WHITE}"/>${lab(188, 218, 'リッター：むらさきの そとにも あるはず', null, null, 11.6)}`);

    const op = [0.96, 0.86, 0.58, 0.42, 0.3, 0.22, 0.15, 0.1, 0.06];
    add('hyh-ritter', '320 244', '1801ねん、リッターは ひかりで こわれて いく えんかぎんを、ひかりの いろごとに ならべ、どこで いちばん はやく こわれるかを はかった。いちばん はやかったのは、なにも みえない むらさきの そとがわ。この ひかりを かがくせんと よんだ', `
      ${dark(244)}<path d="M320 0V20L226 46L222 32Z" fill="#fff3c4" opacity=".85"/>
      ${fan(214, 46, 98, 28, 96, 7, 0.75)}<path d="M214 46L42 96H98Z" fill="#b9aee0" opacity=".35"/>
      <rect y="92" width="320" height="110" fill="${WD}"/><rect y="92" width="320" height="6" fill="#a98060"/><rect y="202" width="320" height="42" fill="#d9c094"/>
      ${SPEC.map((c, i) => `<rect x="${98 + i * 28}" y="98" width="28.300" height="56" fill="${c}" opacity=".8"/>`).join('')}<rect x="42" y="98" width="56" height="56" fill="#cfc6ea" opacity=".22"/>
      ${op.map((o, i) => { const x = 45 + i * 28; return `<rect x="${x + 1.5}" y="108" width="22" height="42" rx="3" fill="#2a2924" opacity=".3"/><rect x="${x}" y="105" width="22" height="42" rx="3" fill="#f6f3ec"/><rect x="${x + 2.5}" y="107.500" width="17" height="37" rx="2" fill="#2f2d2c" opacity="${o}"/>`; }).join('')}
      ${prism(218, 40, 1)}
      ${lab(52, 58, 'みえない', 62, 98)}
      ${lab(74, 180, 'いちばん はやい', 56, 140)}${lab(228, 176, 'えんかぎん：|くろく かわる はやさ', 222, 136, 11.6)}
      ${T(160, 228, '1801ねん リッター：「かがくせん」', 13.5)}`);

    const cuff = (x, y, c, d) => `<path d="M${x - 24} ${y + 60}L${x - 20} ${y}H${x + 20}L${x + 24} ${y + 60}Z" fill="${c}"/><path d="M${x + 8} ${y}H${x + 20}L${x + 24} ${y + 60}H${x + 10}Z" fill="${d}"/><rect x="${x - 19}" y="${y - 9}" width="38" height="11" rx="4" fill="${WHITE}"/>`;
    add('hyh-home', '320 256', '1820ねん、ホームは かたほうの てに くろい ぬのを かけ、ぬのの したと そとに おんどけいを おいて ひに あてた。ぬのの したは かし91ど、そとは 85どで、ぬのの したの ほうが あつかったのに、やけたのは ぬのの ない てだけ だった', `
      ${bg(256, '#a4c993')}<path d="M0 30Q80 18 160 30T320 26V0H0Z" fill="#bfe0ea"/>${rays(160, 28, 14)}
      <rect x="10" y="66" width="300" height="190" fill="#c9a27c"/><rect x="10" y="66" width="300" height="6" fill="#e0c09a"/><path d="M10 112H310M10 158H310" stroke="#b58c63" stroke-width="2"/>
      ${arm(76, 154, -90, 1.12, { c: RED, d: REDS, len: 40, flip: -1 })}${arm(244, 154, -90, 1.12, { len: 40 })}
      ${cuff(76, 190, '#4d5b7a', '#38445e')}${cuff(244, 190, '#4d5b7a', '#38445e')}
      ${therm(132, 156, 62, 39)}${therm(292, 156, 62, 46)}
      <path d="M200 84Q240 76 300 86L304 164Q292 172 280 165Q262 174 246 166Q226 174 200 165Q196 124 200 84Z" fill="#33322e"/><path d="M212 88Q208 122 214 162M238 86Q246 120 238 164M268 88Q262 124 270 164" stroke="#55534d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M285 94h14v30h-14z" fill="#33322e"/>${therm(292, 118, 58, 46).replace(/<circle.*?<\/g>/, '</g>')}<rect x="284" y="112" width="16" height="16" fill="#33322e"/>
      ${uv(136, 44, 92, 82)}${uv(184, 44, 222, 78)}
      ${lab(80, 212, 'ぬのなし：やけた', null, null, 12.5)}${lab(236, 212, 'くろい ぬの：やけない', null, null, 12.5)}
      ${lab(80, 238, 'おんど 85ど', null, null, 12)}${lab(236, 238, 'おんど 91ど（あつい）', null, null, 12)}`);

    add('hyh-charcot', '320 224', '1858ねん、シャルコーは でんきの アーク（2ほんの でんきょくの あいだに とぶ とても あかるい ひばな）の ひかりの じっけんから、ひふが いたむ じかの げんいんは しがいせんだと かんがえた', `
      ${bg(224, '#4c5568')}<circle cx="104" cy="82" r="78" fill="#6b7387"/><circle cx="104" cy="82" r="50" fill="#a3a7ad"/>
      <rect y="166" width="320" height="58" fill="#d9c094"/><rect y="160" width="320" height="7" fill="#a98060"/>
      <rect x="22" y="152" width="164" height="9" rx="3" fill="#6f4f3a"/><rect x="38" y="78" width="7" height="76" fill="#c9942f"/><rect x="163" y="78" width="7" height="76" fill="#a87a24"/><rect x="32" y="72" width="20" height="18" rx="3" fill="#e0b04e"/><rect x="156" y="72" width="20" height="18" rx="3" fill="#c9942f"/>
      <path d="M48 77H88L94 82L88 87H48ZM160 77H120L114 82L120 87H160Z" fill="#2c2b2a"/><path d="M50 79H88" stroke="#6d6a66" stroke-width="2"/>
      <circle cx="104" cy="82" r="17" fill="#fff3c4"/><path d="M92 82L98 73L103 88L108 74L116 82" stroke="#e9a52f" stroke-width="3.500" fill="none" stroke-linejoin="round"/><circle cx="104" cy="82" r="5" fill="${WHITE}"/>
      ${uv(126, 92, 242, 126, '#b9aee6', 3.4)}${uv(128, 76, 264, 124, '#b9aee6', 3.4)}
      ${arm(236, 138, 180, 1.05, { len: 90 })}<ellipse cx="254" cy="133" rx="22" ry="5" fill="${RED}" opacity=".85"/>
      ${lab(104, 22, 'でんきの アークの ひかり', 104, 64)}${lab(284, 98, 'ひふ', 286, 138)}
      ${T(160, 202, '1858ねん シャルコー：げんいんは しがいせん', 12.8)}`);

    const block = (x, red) => `<g>${skin(x, 132, 124, 48)}${red ? `<path d="M${x + 14} 132H${x + 110}Q${x + 100} 148 ${x + 62} 149Q${x + 24} 148 ${x + 14} 132Z" fill="${REDS}" opacity=".85"/>` : ''}<path d="M${x + 30} 132q-2 -8 2 -14M${x + 94} 132q-2 -8 2 -14" stroke="#8a6449" stroke-width="1.500" fill="none"/></g>`;
    add('hyh-widmark', '320 246', '1889ねん、ウィドマルクは、しがいせんで ひふが あかく なり、やけどの ように なる ことを じっけんで しめした。ひやけは ねつでは なく ひかりの なかの しがいせんの はたらき', `
      ${bg(212, '#f1ddc6')}<rect x="160" width="160" height="212" fill="#d9d3ea"/><rect y="180" width="320" height="66" fill="${'#cfae82'}"/><rect y="180" width="320" height="5" fill="#a98060"/><rect x="158" width="4" height="180" fill="${WHITE}"/>
      <path d="M80 34V46" stroke="#6f7f88" stroke-width="6"/><path d="M52 62Q54 44 80 44T108 62Z" fill="#8a5a4a"/><path d="M84 44Q106 46 108 62H92Z" fill="#6c4438"/><path d="M56 65H104" stroke="#e8743c" stroke-width="5" stroke-linecap="round"/>
      ${[62, 80, 98].map(x => `<path d="M${x} 76q-6 7 0 13t0 13t0 12" stroke="#e08a4a" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M${x} 125l-5.500 -9h11z" fill="#e08a4a"/>`).join('')}
      <path d="M240 34V46" stroke="#6f7f88" stroke-width="6"/><path d="M212 62Q214 44 240 44T268 62Z" fill="#4f5d65"/><path d="M244 44Q266 46 268 62H252Z" fill="#3b474e"/><path d="M216 65H264" stroke="#c9bdf0" stroke-width="5" stroke-linecap="round"/>
      ${uv(222, 74, 222, 127)}${uv(240, 74, 240, 127)}${uv(258, 74, 258, 127)}
      ${block(18)}${block(178, true)}
      ${lab(80, 20, 'ねつ だけ', null, null, 13)}${lab(240, 20, 'しがいせん', null, null, 13)}
      ${lab(80, 200, 'あかく ならない', null, null, 12.5)}${lab(240, 200, 'あかく なる', null, null, 12.5)}
      ${T(160, 234, '1889ねん ウィドマルクの じっけん', 13)}`);

    add('hyh-finsen', '320 250', 'フィンセンは、レンズで あつめた しがいせんの ひかりで、ひふの けっかくの かんじゃを ちりょうした。1903ねんに ノーベルしょうを うけた', `
      ${room(250, 178, '#dfe9e4', '#cfae82')}
      <rect x="8" y="12" width="70" height="96" rx="4" fill="${WHITE}"/><rect x="13" y="17" width="60" height="86" fill="#bfe0ea"/>${rays(42, 50, 13)}<path d="M13 92Q42 82 73 90V103H13Z" fill="#a4c993"/>
      <path d="M62 38L128 46V116L62 66Z" fill="#fbe9a8" opacity=".75"/><path d="M130 46L222 122L130 116Z" fill="#c9bdf0" opacity=".6"/>
      <path d="M129 118V186M112 190L129 178L146 190" stroke="#8a6449" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="129" cy="81" rx="13" ry="39" fill="#c9942f"/><ellipse cx="129" cy="81" rx="9.500" ry="35" fill="#cfe8f0"/><path d="M125 56Q122 78 125 98" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${uv(146, 66, 208, 113)}${uv(146, 102, 204, 119)}
      ${bust(290, 148, 0.92, { top: '#f3efe4', dark: '#d8d1bf', hair: '#4a382d', beard: '#5a4636', must: true })}
      <rect x="196" y="140" width="116" height="60" rx="6" fill="#8fb3a3"/><rect x="196" y="140" width="116" height="8" rx="4" fill="#b5d0c3"/><path d="M204 198v10M304 198v10" stroke="#8a6449" stroke-width="6"/>
      ${bust(250, 176, 0.8, { top: '#6a98bd', dark: '#4f7fa8', hair: '#8a5a35', white: false })}
      <path d="M238 160Q232 158 227 142" stroke="#6a98bd" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M232 144L224 124" stroke="${SK}" stroke-width="9" stroke-linecap="round"/><circle cx="222" cy="119" r="6.500" fill="${SK}"/><circle cx="226" cy="131" r="5" fill="#efe6ff"/><rect x="190" y="166" width="126" height="34" rx="6" fill="#7ba292"/><rect x="190" y="166" width="126" height="6" rx="3" fill="#a5c6b7"/>
      ${lab(148, 22, 'レンズで あつめる', 129, 50)}
      <rect y="212" width="320" height="38" fill="#e6cf9f"/>${T(137, 236, '1895ねん ちりょう → 1903ねん ノーベルしょう', 11.8)}${medal(296, 234, 1)}`);

    const kid = (x, y, s, o) => shadow(x, y, 11 * s) + person(x, y, s, o);
    const legs = (x, bent) => { const k = bent ? 12 : 0; return [-1, 1].map(d => `<path d="M${x + d * 9} 207Q${x + d * (9 + k)} 222 ${x + d * 9} 238" stroke="#d6cdb4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x + d * 9} 207Q${x + d * (9 + k)} 222 ${x + d * 9} 238" stroke="#fffaf0" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle cx="${x + d * 9 - 2.5}" cy="206" r="3.800" fill="#fffaf0"/><circle cx="${x + d * 9 + 2.5}" cy="206" r="3.800" fill="#fffaf0"/><circle cx="${x + d * 9 - 2.5}" cy="239" r="3.800" fill="#fffaf0"/><circle cx="${x + d * 9 + 2.5}" cy="239" r="3.800" fill="#fffaf0"/>`).join(''); };
    add('hyh-rickets', '320 254', 'くるびょうは ほねが やわらかく なって まがる こどもの びょうき。すいぎんとうの しがいせんや、びょういんの おくじょうの にっこうで、ほねが よく なった（1921ねん ニューヨーク）', `
      ${bg(254, '#e3ded0')}<rect y="152" width="160" height="42" fill="#cfae82"/><rect y="149" width="160" height="4" fill="${WHITE}"/>
      <rect x="160" width="160" height="194" fill="#b9dceb"/><path d="M160 152V106H178V90H196V112H208V76H214V66H220V76H226V120H244V96H264V118H280V84H300V110H320V152Z" fill="#8fb0c2"/><path d="M182 96h4M188 96h4M212 84h4M219 84h4M212 94h4M219 94h4M250 104h4M256 104h4M286 92h4M292 92h4M286 102h4M292 102h4" stroke="#d6e6ee" stroke-width="4"/>
      <rect x="160" y="152" width="160" height="42" fill="#b7aea0"/><path d="M160 136H320M170 136V154M200 136V154M230 136V154M260 136V154M290 136V154" stroke="#6f7f88" stroke-width="2.500"/><rect x="158" width="4" height="194" fill="${WHITE}"/>
      <path d="M22 186V52H60" stroke="#6f7f88" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M10 187H36" stroke="#4f5d65" stroke-width="5" stroke-linecap="round"/><path d="M54 62Q56 44 86 44T118 62Z" fill="#4f5d65"/><rect x="60" y="60" width="52" height="7" rx="3.500" fill="#d9cff7"/>
      ${uv(74, 74, 74, 118)}${uv(98, 74, 98, 118)}${kid(86, 184, 1.45, { top: '#e09d62', bottom: '#4f6f8c' })}
      ${rays(292, 54, 12)}${uv(274, 68, 252, 116)}${uv(290, 78, 282, 118)}
      ${kid(206, 184, 1.4, { top: '#c9634e', bottom: '#5a5f70', long: true, hair: '#6b4a35' })}${kid(250, 184, 1.45, { top: '#e5b844', bottom: '#4f6f8c' })}${kid(288, 184, 1.25, { top: '#5f9f7f', bottom: '#8a7a69', hair: '#3f322b' })}
      ${lab(80, 20, 'すいぎんとう', null, null, 13)}${lab(240, 20, 'おくじょうの にっこう', null, null, 12.5)}
      <rect y="194" width="320" height="60" fill="#b98f6a"/>${legs(46, true)}${next(84, 222, '#fbe6c4')}${legs(122)}${lab(226, 223, 'ほねが よく なった', null, null, 13.5)}`);

    add('hyh-windaus', '320 236', 'ヴィンダウスは、ビタミンDが エルゴステロールと いう ものから しがいせんの はたらきで できる ことを しめし、1928ねんに ノーベルかがくしょうを うけた', `
      ${bg(236, '#dce8e4')}<rect x="14" y="58" width="60" height="5" fill="#b0835a"/><path d="M20 58V40h9v18zM34 58V34h10v24zM50 58V44h12v14z" fill="#a9c8cf"/><path d="M20 58V50h9v8zM34 58V46h10v12zM50 58V51h12v7z" fill="#c9634e" opacity=".6"/>
      <rect y="156" width="320" height="80" fill="#cfae82"/><rect y="150" width="320" height="8" fill="#a98060"/>
      <path d="M118 44Q120 26 160 26T202 44Z" fill="#4f5d65"/><path d="M168 26Q200 28 202 44H182Z" fill="#3b474e"/><path d="M160 0V28" stroke="#6f7f88" stroke-width="5"/><rect x="126" y="43" width="68" height="7" rx="3.500" fill="#d9cff7"/>
      ${uv(136, 56, 92, 98)}${uv(158, 56, 104, 122)}
      ${shadow(72, 153, 40)}<path d="M62 84H82V108L108 142Q112 152 100 152H44Q32 152 36 142L62 108Z" fill="#eef7f8"/><path d="M52 122H92L107 142Q111 151 100 151H44Q33 151 37 142Z" fill="#ecd99a"/><path d="M82 122H92L107 142Q111 151 100 151H88Z" fill="#d9c07a"/><rect x="58" y="80" width="28" height="6" rx="3" fill="#cfe3e6"/><path d="M66 90V110L50 132" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${arrow(190, 122, 90, 52, '#e08a4a', 11)}
      ${shadow(244, 153, 30)}<path d="M222 152V108Q222 98 234 96V84H254V96Q266 98 266 108V152Z" fill="#d08a4e"/><path d="M252 96Q266 98 266 108V152H254Z" fill="#b06f38"/><rect x="231" y="74" width="26" height="13" rx="3" fill="#f3efe4"/><rect x="222" y="112" width="44" height="26" fill="${WHITE}"/>${T(244, 132, 'D', 19, '#a3632e', 'middle', 700)}<path d="M227 104V148" stroke="#eab583" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      ${lab(76, 176, 'エルゴステロール', null, null, 12.5)}${lab(244, 176, 'ビタミンD', null, null, 12.5)}${lab(238, 38, 'しがいせん', 141, 77, 12)}
      <rect y="196" width="320" height="40" fill="#e6cf9f"/>${T(142, 221, '1928ねん ヴィンダウス：ノーベルかがくしょう', 11.8)}${medal(300, 220, 0.95)}`);

    add('hyh-pale', '320 246', 'れきしの ほとんどで、しろい はだは ゆたかさ・けんこう・うつくしさの しるしと された', `
      ${bg(246, '#c5e1e6')}${rays(290, 28, 11)}<rect x="196" y="82" width="124" height="80" fill="#efe3cc"/><path d="M188 84L258 54L328 84Z" fill="#a8705a"/>${[208, 236, 264, 292].map(x => `<rect x="${x}" y="98" width="15" height="24" rx="7" fill="#8fb8c9"/><rect x="${x}" y="130" width="15" height="22" fill="#8fb8c9"/>`).join('')}
      <path d="M0 160Q90 146 180 156T320 154V246H0Z" fill="#9cc48d"/><path d="M0 214H320V246H0Z" fill="#e0c893"/>
      ${[14, 44, 190, 222, 254, 288].map((x, i) => `<circle cx="${x}" cy="${172 + (i % 2) * 6}" r="14" fill="#5f9f7f"/><circle cx="${x - 5}" cy="${168 + (i % 2) * 6}" r="3" fill="#e59fa0"/><circle cx="${x + 5}" cy="${175 + (i % 2) * 6}" r="3" fill="#f3d9dc"/>`).join('')}
      ${shadow(106, 213, 48)}<path d="M92 122H120C126 160 146 186 152 208Q106 220 60 208C66 186 86 160 92 122Z" fill="#a599d0"/><path d="M112 122H120C126 160 146 186 152 208Q140 212 128 213Q126 160 112 122Z" fill="#8274b8"/><path d="M62 200Q106 212 150 200L152 208Q106 220 60 208Z" fill="#e9e2f6"/><path d="M106 128Q100 170 92 206" stroke="#8f83bf" stroke-width="2.500" fill="none"/>
      <path d="M90 96Q106 88 122 96L120 126H92Z" fill="#a599d0"/><path d="M114 92L122 96L120 126H112Z" fill="#8274b8"/><path d="M92 98Q78 112 88 128L104 130" stroke="#a599d0" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="106" cy="130" r="5" fill="#fbe9de"/>
      <path d="M106 34V26M146 112L128 34" stroke="#8a6449" stroke-width="3.500" stroke-linecap="round"/><path d="M120 98Q134 118 145 108" stroke="#8274b8" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="146" cy="104" r="5" fill="#fbe9de"/>
      <path d="M100 82H112V94Q106 99 100 94Z" fill="#f0d3c2"/><circle cx="106" cy="50" r="9" fill="#5a4334"/><path d="M88 68C88 48 124 48 124 68C124 82 116 90 106 90S88 82 88 68Z" fill="#fbe9de"/><path d="M86 74C82 54 92 48 106 48S130 54 126 74C124 64 118 60 106 60S88 64 86 74Z" fill="#5a4334"/><circle cx="100" cy="72" r="1.700" fill="${INK}"/><circle cx="112" cy="72" r="1.700" fill="${INK}"/><circle cx="95" cy="78" r="3" fill="#efb3ae"/><circle cx="117" cy="78" r="3" fill="#efb3ae"/><path d="M103 82Q106 85 109 82" stroke="${INK}" stroke-width="1.300" fill="none" stroke-linecap="round"/>
      <path d="M64 50Q76 12 122 14Q168 14 184 44Q174 38 165 45Q154 38 144 45Q134 39 124 47Q114 41 104 48Q94 43 84 50Q74 45 64 50Z" fill="#eebcc0"/><path d="M122 14Q168 14 184 44Q174 38 165 45Q156 20 122 14Z" fill="#d9959c"/><path d="M122 14Q100 22 84 50M122 14Q124 30 124 47" stroke="#d9959c" stroke-width="1.800" fill="none"/><path d="M122 14V6" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/>
      ${lab(238, 122, 'しろい はだ|＝ゆたかさの しるし', 122, 80, 12.5)}
      ${T(160, 235, 'ながい あいだ、しろい はだが よいと された', 13)}`);

    add('hyh-chanel', '320 246', '1920ねんだい、ひやけした はだは ヨットで りょこうできる ひとの しるしに なった。ココ・シャネルが ふなたびで ひやけしたのが きっかけ、と よく いわれるが、とし でんせつだと する しりょうも ある', `
      ${bg(246, '#b5dcec')}${rays(32, 34, 14)}${cloud(284, 90, 0.8)}<path d="M190 138Q230 116 268 128T320 122V142H190Z" fill="#a9c79a"/>
      <rect y="136" width="320" height="110" fill="#5f9cbc"/><path d="M0 150q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#8fc0d6" stroke-width="3" fill="none"/>
      <path d="M116 158V16" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><path d="M122 22Q172 78 184 138H122Z" fill="#fffdf8"/><path d="M122 22Q172 78 184 138H160Q152 76 122 22Z" fill="#dfe3de"/><path d="M110 34Q86 80 66 134H110Z" fill="#f1ead8"/><path d="M116 16l18 6l-18 6z" fill="#c9634e"/>
      ${person(88, 166, 1.5, { skin: TAN, hair: '#33291f', top: '#f7f2e4', bottom: '#33425e', long: false })}<path d="M78 141h20M77.500 146h21" stroke="#33425e" stroke-width="2"/>
      ${person(144, 166, 1.5, { skin: TAN, hair: '#8a5a35', top: '#e5b844', bottom: '#4f6f8c' })}
      <path d="M28 156H208Q202 186 180 192H62Q38 184 28 156Z" fill="#fffdf8"/><path d="M34 170H204Q196 188 180 192H62Q44 186 34 170Z" fill="#c98d5a"/><path d="M44 180Q120 184 198 180Q190 190 180 192H62Q50 188 44 180Z" fill="#a86f40"/>
      <path d="M10 194q16 -7 32 0t32 0t32 0t32 0t32 0t32 0t32 0" stroke="#d6ecf3" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${lab(246, 46, 'シャネルの はなしは|「とし でんせつ」？', null, null, 11.8)}
      <rect y="208" width="320" height="38" fill="#e6cf9f"/>${T(160, 232, '1920ねんだい：ひやけが おしゃれに', 13.5)}`);

    const para = (x, y, a, b) => `<path d="M${x} ${y - 4}V${y + 60}" stroke="#8a6449" stroke-width="3"/><path d="M${x - 36} ${y + 20}Q${x - 28} ${y - 6} ${x} ${y - 6}T${x + 36} ${y + 20}Z" fill="${a}"/><path d="M${x - 12} ${y + 20}Q${x - 10} ${y} ${x} ${y - 6}Q${x + 10} ${y} ${x + 12} ${y + 20}Z" fill="${b}"/>`;
    add('hyh-first-sunscreen', '320 240', '1920ねんだいの おわり、アメリカで さいしょの かがくの ひやけどめ（にゅうえき）が でた。1935ねん、フランスの ロレアルが ひやけようの オイル「アンブル・ソレール」を うりだした', `
      ${bg(240, '#bfe0ea')}<rect x="160" width="160" height="240" fill="#f3dcb8"/><rect y="86" width="160" height="40" fill="#6faac4"/><rect x="160" y="86" width="160" height="40" fill="#4f8fb0"/><path d="M0 116Q80 108 160 116T320 114V240H0Z" fill="#ead4a0"/>${rays(26, 28, 10)}${rays(296, 30, 12)}
      ${para(134, 72, '#c9634e', '#fbf4e2')}${para(190, 72, '#4f7fa8', '#fbf4e2')}
      ${shadow(72, 178, 36)}<path d="M46 178V96Q46 84 60 80V64H84V80Q98 84 98 96V178Z" fill="#cfe0e2"/><path d="M50 176V104H94V176Z" fill="#fffdf8"/><path d="M84 80Q98 84 98 96V178H86V104Z" fill="#b3cbd0"/><rect x="57" y="50" width="30" height="16" rx="3" fill="#5a5f70"/><rect x="57" y="50" width="9" height="16" rx="3" fill="#7f8596"/><rect x="38" y="118" width="68" height="30" rx="4" fill="#f0dfb2"/>${T(72, 138, 'にゅうえき', 11.6)}
      ${shadow(252, 178, 34)}<path d="M224 178V104Q224 90 242 82V62H262V82Q280 90 280 104V178Z" fill="#d98a3e"/><path d="M262 82Q280 90 280 104V178H266V100Z" fill="#b56c28"/><path d="M231 172V106Q232 96 242 91" stroke="#f3c184" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="238" y="48" width="28" height="16" rx="3" fill="#f3efe4"/><rect x="224" y="118" width="56" height="30" fill="#fbf1d9"/>${T(252, 138, 'オイル', 13)}
      ${lab(78, 210, '1920ねんだいの おわり|アメリカ', null, null, 12)}${lab(242, 210, '1935ねん フランス|アンブル・ソレール', null, null, 12)}<rect x="158" width="4" height="240" fill="${WHITE}"/>`);

    add('hyh-greiter', '320 250', '1938ねん、かがくしゃの グライターは アルプスの ピッツ・ブインさんに のぼって ひやけした。1946ねん、ひやけどめ「グレッチャー・クレーム（ひょうがの クリーム）」を つくった。いまの すうじで SPFは 2', `
      ${bg(250, '#a9d3e8')}<path d="M0 126L34 84L62 112L112 44L176 130V250H0Z" fill="#8fa6b5"/><path d="M112 44L176 130V200H128L118 110Z" fill="#6f8a9c"/><path d="M112 44L90 74L100 80L108 72L118 86L126 76L138 80ZM34 84L22 99L32 98L40 103L48 98Z" fill="#fffdf8"/>
      <path d="M0 160Q60 136 110 160T190 168V250H0Z" fill="#eef4f6"/><path d="M0 182Q70 166 180 190V250H0Z" fill="#d7e5ec"/>
      ${rays(150, 28, 12)}${uv(134, 40, 78, 98)}${uv(142, 52, 92, 108)}
      <path d="M94 176L98 132" stroke="#8a6449" stroke-width="3" stroke-linecap="round"/><path d="M91 132H105" stroke="#6f7f88" stroke-width="3.500" stroke-linecap="round"/><rect x="48" y="138" width="42" height="26" rx="8" fill="#a86f40"/>
      ${shadow(69, 188, 20)}${person(69, 188, 1.75, { skin: '#eba491', hair: '#8a6a45', top: '#4f7fa8', bottom: '#8a6449', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -18" stroke="#4f7fa8" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#eba491"/><circle cx="15.500" cy="-18.500" r="2" fill="#eba491"/>` })}
      <rect x="180" width="140" height="250" fill="#f1e0c8"/><rect x="180" y="164" width="140" height="86" fill="#c9a27c"/><rect x="180" y="158" width="140" height="8" fill="#a98060"/><rect x="178" width="4" height="250" fill="${WHITE}"/>
      ${shadow(250, 160, 44)}<path d="M212 104H288L282 152Q281 159 272 159H228Q219 159 218 152Z" fill="#e9b843"/><path d="M272 104H288L282 152Q281 159 272 159H262Z" fill="#c9942f"/><ellipse cx="250" cy="104" rx="38" ry="9" fill="#c9942f"/><path d="M216 103Q220 88 238 88Q240 74 254 72Q252 82 264 88Q282 90 284 103Q250 114 216 103Z" fill="#fffdf8"/><path d="M264 88Q282 90 284 103Q270 108 256 109Q272 102 264 88Z" fill="#dfe6e4"/>
      <rect x="221" y="120" width="56" height="26" rx="3" fill="${WHITE}"/>${T(249, 138, 'クリーム', 12)}
      ${lab(250, 34, 'SPF 2', null, null, 17)}
      ${lab(88, 220, '1938ねん|ピッツ・ブインさん', null, null, 12.5)}${lab(250, 220, '1946ねん|ひやけどめ', null, null, 12.5)}`);
  }
})();
