// 場面の図 home37：かがみ（つくりかた・くもり・れきし）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, plant, drop, person, add } = window.AHA_SCENE;
  const RAY = '#dd962a', GL = '#b9dce8', GH = '#dcf0f5', SV = '#bcc5cf', SD = '#8f9ca8', CU = '#c07a45', PA = '#71805f', TIN = '#9b86bd', RED = '#c9523e';
  const f = n => +n.toFixed(1);
  // ひかりの線（先に矢じり）
  const ray = (x1, y1, x2, y2, w = 3, c = RAY, head = 1) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = head ? w * 2.6 + 2 : 0, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), k = h * 0.55;
    return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${head ? `<path d="M${f(x2)} ${f(y2)}L${f(bx - k * Math.sin(a))} ${f(by + k * Math.cos(a))}L${f(bx + k * Math.sin(a))} ${f(by - k * Math.cos(a))}Z" fill="${c}"/>` : ''}`;
  };
  // よこむきの こども（右むき、せ 100、あしが原点）。め (9,-83)、おでこ (12,-93)、あご (8,-67)、つまさき (13,-1)
  const side = (x, y, s, top = '#6a98bd', legs = true) => `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `<path d="M-7 -35H7L8 -3H-5Z" fill="#4f6f8c"/><path d="M-5 -35H-1L0 -3H-5Z" fill="#41607c"/><path d="M-6 -5H7Q14 -4 14 0H-6Z" fill="${INK}"/>` : ''}<path d="M-6 -67H4Q10 -62 10 -48V-32H-9V-48Q-10 -62 -6 -67Z" fill="${top}"/><path d="M-6 -67Q-10 -62 -9 -48V-32H-4V-56Z" fill="#2a2924" opacity=".12"/>${legs ? `<path d="M0 -57L2 -38" stroke="#2a2924" stroke-opacity=".16" stroke-width="7" stroke-linecap="round"/><circle cx="2.500" cy="-33.500" r="3.200" fill="#f3cfae"/>` : ''}<circle cy="-82" r="16" fill="#f3cfae"/><circle cx="15.500" cy="-79.500" r="2.400" fill="#f3cfae"/><path d="M12.500 -93C8 -101 -4 -102 -11 -97C-20 -91 -20 -76 -13 -69C-9 -70 -7 -76 -6 -82C-4 -90 4 -92 12.500 -93Z" fill="#5a4334"/><path d="M-12 -92C-8 -97 -2 -98 3 -97.500" stroke="#80604b" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-3" cy="-80" r="3" fill="#e9bd99"/><circle cx="9" cy="-83" r="1.700" fill="${INK}"/><circle cx="6.500" cy="-76.500" r="2.500" fill="#e3aab2"/><path d="M9.500 -73Q12 -71.500 13.500 -73" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>`;
  // うしろすがた
  const back = (x, y, s, top) => person(x, y, s, { top }) + `<circle cx="${x}" cy="${f(y - 31.8 * s)}" r="${f(9 * s)}" fill="#5a4334"/><path d="M${f(x - 5 * s)} ${f(y - 36 * s)}q${f(3 * s)} ${f(-3 * s)} ${f(7 * s)} ${f(-2 * s)}" stroke="#80604b" stroke-width="${f(1.2 * s)}" fill="none" stroke-linecap="round"/>`;
  // たての だんめん：ガラスと ぎん
  const pane = (x, y, w, h, sv = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GL}"/><rect x="${x}" y="${y}" width="${f(w * 0.28)}" height="${h}" fill="${GH}"/><rect x="${x + w}" y="${y}" width="${sv}" height="${h}" fill="${SD}"/><rect x="${x + w}" y="${y}" width="${f(sv * 0.4)}" height="${h}" fill="#e6ebf0"/>`;
  // ななめから見た板
  const slab = (x, y, w, t, d, top, front, sd) => `<path d="M${x} ${y}L${x + d} ${f(y - d * 0.55)}H${x + d + w}L${x + w} ${y}Z" fill="${top}"/><rect x="${x}" y="${y}" width="${w}" height="${t}" fill="${front}"/><path d="M${x + w} ${y}L${x + w + d} ${f(y - d * 0.55)}v${t}L${x + w} ${y + t}Z" fill="${sd}"/>`;
  const shine = (x, y, s = 1) => `<path d="M${x} ${y + 26 * s}L${x + 26 * s} ${y}M${x + 4 * s} ${y + 40 * s}L${x + 40 * s} ${y + 4 * s}" stroke="${WHITE}" stroke-width="${4 * s}" stroke-linecap="round" opacity=".75"/>`;
  const rollers = (y, x0 = 14, x1 = 320, r = 9, st = 36) => { let o = ''; for (let x = x0; x < x1; x += st) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#6d7c86"/><circle cx="${x - 2}" cy="${y - 2}" r="${r * 0.5}" fill="#97a5ad"/>`; return o; };
  const factory = (h, y, wall = '#dfe5e2', floor = '#b9b09d') => `${bg(h, wall)}<path d="M0 34H320M0 78H320" stroke="#cfd7d3" stroke-width="3"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="4" fill="#a39a87"/>`;

  // おふろの タイルの かべと だい
  const bath = (h, y, wall = '#cfe0dd', line = '#e2eeeb', floor = '#b4c8c6') => `${bg(h, wall)}<path d="${[30, 74, 118, 162].filter(v => v < y).map(v => `M0 ${v}H320`).join('')}${[40, 100, 160, 220, 280].map(v => `M${v} 0V${y}`).join('')}" stroke="${line}" stroke-width="2"/><rect y="${y}" width="320" height="${h - y}" fill="${floor}"/><rect y="${y}" width="320" height="5" fill="#dbe8e6"/>`;
  // かべの かがみ（まえから）
  const mir = (id, x, y, w, h, inner = '', c = '#8aa0a8') => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="6" fill="#2a2924" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><clipPath id="${id}"><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="3"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c5dfe8"/>${inner}</g>`;
  const FOG = '#edf3f3';
  // かがみの ひだりの めんに ついた みずの つぶ
  const bead = (x, y, r) => `<path d="M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z" fill="#5f9fc8"/><path d="M${f(x - r * 0.35)} ${f(y - r * 0.6)}Q${f(x - r * 0.75)} ${f(y - r * 0.3)} ${f(x - r * 0.7)} ${f(y + r * 0.1)}" stroke="${WHITE}" stroke-width="${f(r * 0.28)}" fill="none" stroke-linecap="round"/>`;
  const dot = (x, y, r = 3, c = '#5f9fc8') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const steam = (x, y, s = 1, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-10 -12 10 -20 0 -34S8 -54 0 -64" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const cup = (x, y, s = 1, front = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -64H22L17 0H-17Z" fill="#e6f2f5"/><path d="M-20.500 -46H20.500L16.500 -3H-16.500Z" fill="#dd9a4a"/><path d="M-20.500 -46H-10L-9 -3H-16.500Z" fill="#edb876"/><path d="M-14 -54l12 -3 3 11 -12 3zM3 -52l11 2 -2 11 -11 -2z" fill="${WHITE}" opacity=".85"/><path d="M-22 -64H22" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>${(front ? [[-12, -30], [-3, -20], [8, -32], [12, -14], [-9, -10], [2, -38], [3, -7]] : [[-21, -50], [-20, -36], [-19, -22], [-18, -9], [21, -50], [20, -36], [19, -22], [18, -9], [-6, -28], [6, -16]]).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.800" fill="#5f9fc8"/><circle cx="${a - 0.8}" cy="${b - 0.9}" r="1" fill="${WHITE}"/>`).join('')}</g>`;
  const head = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-5 0L-4 34H4L5 0Z" fill="#8d9ca4"/><path d="M-17 -7Q0 -16 17 -7L13 4H-13Z" fill="#7d8d96"/><path d="M-17 -7Q0 -16 17 -7Q0 -3 -17 -7Z" fill="#dfe8ea"/></g>`;
  const foam = (x0, x1, y) => { let o = ''; for (let x = x0, i = 0; x <= x1; x += 9, i++) o += `<circle cx="${x}" cy="${y - (i * 5) % 7}" r="${7 + (i * 3) % 4}" fill="${i % 3 ? WHITE : '#e4eef6'}"/>`; return o; };

  // ---------- つくりかた ----------
  add('mr-m-spray', '320 226', 'しょうさんぎんのえき、アルカリ、かんげんざいをいっしょにふきつけると、ぎんがガラスにつもる', `
    ${factory(226, 180, '#dbe6e4', '#a9b3ae')}<path d="M0 164H320V180H0Z" fill="#53616a"/>${rollers(164, 20)}
    <path d="M0 146L14 130H320V146Z" fill="#dfe5eb"/><path d="M0 146V141Q30 136 60 141T120 141T180 141T240 141T320 141V146Z" fill="${SV}"/><rect y="146" width="320" height="12" fill="${GL}"/><path d="M0 145.500H320" stroke="${SD}" stroke-width="2.500"/>
    <path d="M30 40H290V50H30Z" fill="#7d8d96"/><path d="M30 40H290V44H30Z" fill="#a3b1b8"/>
    ${[[76, '#b4bfca', '#8796a6'], [160, '#9cc4c0', '#5f9f98'], [244, '#f0d488', '#cfa23c']].map(([x, c, d]) => `<path d="M${x - 4} 74L${x - 46} 138H${x + 46}L${x + 4} 74Z" fill="${c}" opacity=".5"/><path d="M${x - 8} 50H${x + 8}V60H${x + 11}L${x + 6} 75H${x - 6}L${x - 11} 60H${x - 8}Z" fill="${d}"/><path d="M${x - 11} 60H${x - 4}L${x - 2} 75H${x - 6}Z" fill="${c}"/>${[[0, 86], [-7, 98], [8, 102], [-17, 114], [2, 114], [19, 118], [-29, 128], [-8, 128], [12, 130], [31, 130]].map(([a, b]) => dot(x + a, b, 2.4, d)).join('')}`).join('')}
    ${tag(68, 20, 'ぎんの えき')}${tag(160, 20, 'アルカリ')}${tag(252, 20, 'ブドウとう')}${tag(44, 201, 'ぎん', 36, 141)}
    ${T(192, 206, 'シューッ。やく 70ナノメートル', 14)}`);

  add('mr-m-copper', '320 232', 'ぎんのうえにどうをメッキする。いまはどうのかわりに、ぎんをさびにくくするえきでしょりするかがみもある', `
    ${bg(232, '#e6ddd0')}<path d="M0 44H320" stroke="#d6cab8" stroke-width="3"/><rect y="128" width="320" height="104" fill="#9aabb0"/><rect y="128" width="320" height="5" fill="#b6c4c8"/>
    <path d="M22 176H150L186 156V166L154 186H26Z" fill="#2a2924" opacity=".18"/>${slab(18, 160, 132, 16, 36, GH, GL, '#92c0d0')}${slab(18, 151, 132, 9, 36, '#e3e8ed', SV, SD)}${slab(18, 139, 86, 12, 36, '#d99a66', CU, '#9c5f33')}
    <path d="M36 132L54 123M48 134L76 121" stroke="#efc29b" stroke-width="3" stroke-linecap="round"/>
    <path d="M206 176H280L308 160V168L284 186H210Z" fill="#2a2924" opacity=".18"/>${slab(204, 160, 78, 16, 28, GH, GL, '#92c0d0')}${slab(204, 151, 78, 9, 28, '#e3e8ed', SV, SD)}
    <path d="M214 149Q222 141 240 143Q262 138 276 143Q290 140 292 146Q286 151 262 150Z" fill="#a8d4c4" opacity=".9"/>
    <g transform="translate(270 88) rotate(-38)"><rect x="-13" y="-22" width="26" height="36" rx="5" fill="#5f9f98"/><rect x="-13" y="-22" width="9" height="36" rx="4" fill="#8cc4bb"/><rect x="-6" y="-31" width="12" height="10" rx="2" fill="#4d5a63"/></g><path d="M251 66Q245 70 246 82V142" stroke="#a8d4c4" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${tag(46, 92, 'どう', 62, 132, 13)}${tag(128, 104, 'ぎん', 150, 141, 13)}${T(94, 212, 'ぎんの うえに どう', 14)}
    ${T(196, 22, 'いまは どうを つかわない かがみも', 13)}${tag(218, 48, 'さびにくくする えき', 246, 96, 11.5)}${T(248, 212, 'どうの かわり', 13)}`);

  {
    add('mr-m-paint', '320 236', 'ぬっていないがわからあたためて、ぬりものをぬり、トンネルのようなろでかわかす', `
      ${factory(236, 192, '#e3ddd0', '#a99f8d')}
      <path d="M0 116H320V128H0Z" fill="${GL}"/><path d="M0 116H320V119H0Z" fill="${GH}"/><path d="M0 112H320V116H0Z" fill="${CU}"/><path d="M106 104H320V112H106Q100 112 100 108T106 104Z" fill="${PA}"/><path d="M106 104H320V107H104Z" fill="#8b9a76"/>
      <path d="M84 50H132V74L114 86H102L84 74Z" fill="#7d8d96"/><path d="M84 50H96V78L84 74Z" fill="#a3b1b8"/><rect x="80" y="44" width="56" height="9" rx="2" fill="#5d6c75"/><path d="M88 53H128V57H88Z" fill="${PA}"/><path d="M103 86H113L112 108H104Z" fill="${PA}"/><path d="M103 86H107V108H104Z" fill="#8b9a76"/>
      <path d="M222 192V106Q222 58 268 58H320V192H290V130Q290 96 268 96Q246 96 246 130V192Z" fill="#b5674b"/><path d="M222 106Q222 58 268 58H320V68H270Q232 70 232 110V192H222Z" fill="#cc8264"/><path d="M246 104V130Q246 96 268 96Q290 96 290 130V192H246Z" fill="#6d2f22" opacity=".0"/><path d="M246 192V126Q246 88 283 88H320V192Z" fill="#7a3a2a"/><path d="M246 104H320V112H246Z" fill="${PA}"/><path d="M246 112H320V116H246Z" fill="${CU}"/><path d="M246 116H320V128H246Z" fill="${GL}"/><path d="M262 98q5 -4 0 -8M282 98q5 -4 0 -8M302 98q5 -4 0 -8" stroke="#f0a04c" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${rollers(138, 14, 320, 9, 34)}<path d="M0 148H246V154H0Z" fill="#53616a"/><path d="M246 148H320V154H246Z" fill="#53616a"/>
      ${[31, 65, 99].map(x => arrow(x, 131, 0, 28, '#d9583c', 7)).join('')}<path d="M10 176H122V184H10Z" fill="#5d6c75"/><path d="M14 168H118V176H14Z" fill="#e8873a"/><path d="M14 168H118V171H14Z" fill="#f8d36c"/>
      ${tag(108, 24, 'ぬりもの（やく 0.025ミリ）', 108, 96, 12.5)}${tag(262, 44, 'トンネルの ろ', 262, 74, 12.5)}${arrow(212, 94, 90, 40, '#c97f3e', 6)}
      ${T(76, 216, 'したから あたためる', 14)}${T(258, 216, 'かわかす', 14)}`);
  }

  {
    // 手作業の5コマ＋時計
    const cell = (i, x, y, lab, top, over) => `<g transform="translate(${x} ${y})"><path d="M8 66H90L98 54V60L92 72H12Z" fill="#2a2924" opacity=".2"/><path d="M6 58L22 42H98L84 58Z" fill="${top}"/><path d="M6 58H84V${top === GH ? 65 : 61}H6Z" fill="${top === GH ? GL : top === '#d99a66' ? CU : SD}"/>${top === GH ? '' : `<path d="M6 61H84V67H6Z" fill="${GL}"/>`}<path d="M84 58L98 42V50L84 66Z" fill="#92c0d0"/>${over}</g>${num(x + 10, y + 10, i)}${T(x + 52, y + 87, lab, 13)}`;
    const can = (c, l) => `<g transform="translate(76 14)"><path d="M-14 -6H8V12H-14Z" fill="${c}"/><path d="M-14 -6H-7V12H-14Z" fill="${l}"/><path d="M8 -4Q18 -2 14 10H8" stroke="${c}" stroke-width="3" fill="none"/><path d="M-13 8L-28 -2" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M-33 0L-25 -9L-23 -4L-29 4Z" fill="${l}"/></g>`;
    const rain = c => [[44, 20], [38, 22], [47, 30], [36, 34], [42, 40], [50, 42], [32, 46]].map(([a, b]) => dot(a, b, 2.2, c)).join('');
    const jug = `<g transform="translate(70 12) rotate(-30)"><path d="M-10 -8H10V12H-10Z" fill="#eef6f8"/><path d="M-8 -2H8V10H-8Z" fill="#aab6c2"/><path d="M10 -5Q18 2 10 9" stroke="#eef6f8" stroke-width="3" fill="none"/></g><path d="M58 9Q50 16 50 48" stroke="#aab6c2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M34 51Q46 44 64 48Q72 52 56 54Q40 56 34 51Z" fill="#aab6c2"/>`;
    add('mr-m-hand', '320 262', 'まちのこうじょうのてさぎょう。みがく、スズのえきをじょうろでかける、ぎんのえきを2かいかける、うらにどう。20ぷんほどでできる', `
      ${bg(262, '#d3bd9a')}<rect width="320" height="32" fill="#b89d78"/><path d="M0 128H320" stroke="#bfa57f" stroke-width="3"/><rect y="228" width="320" height="34" fill="#b89d78"/>
      ${cell(1, 6, 38, 'みがく', GH, `<path d="M34 48Q42 38 62 42L66 50Q50 56 34 48Z" fill="#c9634e"/><path d="M34 48Q42 38 62 42L60 45Q46 42 34 48Z" fill="#dc8573"/><path d="M62 45L78 26" stroke="#6a98bd" stroke-width="10" stroke-linecap="round"/><circle cx="56" cy="45" r="6" fill="#f3cfae"/><path d="M26 34q-6 6 -2 12M74 52q7 -2 8 -8" stroke="${WHITE}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`)}
      ${cell(2, 110, 38, 'スズ', GH, can('#4f8f80', '#7fb5a6') + rain(TIN))}
      ${cell(3, 214, 38, 'ぎん', '#cfd6de', jug)}
      ${cell(4, 6, 136, 'もういちど', '#dfe5eb', jug)}
      ${cell(5, 110, 136, 'うらに どう', '#d99a66', `<g transform="translate(54 46)"><path d="M2 -4L22 -26" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><path d="M-10 -2L2 -8L8 0L-2 6Z" fill="${CU}"/></g><path d="M26 52H52" stroke="#efc29b" stroke-width="3" stroke-linecap="round"/>`)}
      <circle cx="266" cy="180" r="36" fill="#7d8d96"/><circle cx="265" cy="179" r="32" fill="#fbf6ea"/><path d="M265 179V151A28 28 0 0 1 289.200 193Z" fill="#e8b93f"/><path d="M265 179V155M265 179L286 191" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="265" cy="179" r="3" fill="${INK}"/><path d="M265 149v3M295 179h-3M265 209v-3M235 179h3" stroke="${INK}" stroke-width="2"/>
      ${T(160, 21, '60×90センチの ガラス', 13.5)}${T(160, 250, 'えきを よういして おけば 20ぷん', 14)}`);
  }

  {
    // はなして ならべた いた（ななめ）
    const sh = (x, c, l) => `<path d="M${x} 76L${x + 34} 56V136L${x} 156Z" fill="${c}"/><path d="M${x} 76L${x + 34} 56V62L${x} 82Z" fill="${l}"/><path d="M${x} 76L${x - 4} 74V154L${x} 156Z" fill="${l}"/>`;
    add('mr-m-copperfree', '320 236', 'むかしのかがみはどうとなまりいりのぬりものでまもっていた。なまりにはどくがあるので、どうもなまりもほぼつかわないかがみにかわった', `
      <rect width="160" height="236" fill="#d9c6a8"/><rect x="160" width="160" height="236" fill="#cfe2dd"/><path d="M0 164H160V236H0Z" fill="#b99d76"/><path d="M160 164H320V236H160Z" fill="#9dbcb4"/><path d="M0 164H160" stroke="#cdb48f" stroke-width="5"/><path d="M160 164H320" stroke="#b7d0c9" stroke-width="5"/>
      <ellipse cx="80" cy="160" rx="68" ry="7" fill="#2a2924" opacity=".15"/><ellipse cx="244" cy="160" rx="54" ry="7" fill="#2a2924" opacity=".15"/>
      ${sh(14, GL, GH)}${sh(42, SV, '#e9edf1')}${sh(70, CU, '#d99a66')}${sh(100, '#7f8486', '#a3a8a9')}
      ${sh(192, GL, GH)}${sh(222, SV, '#e9edf1')}${sh(256, PA, '#8b9a76')}
      <path d="M150 96H164V88L178 103L164 118V110H150Z" fill="#c97f3e"/>
      ${T(80, 24, 'むかし', 15, '', 'middle', 700)}${T(244, 24, 'いま', 15, '', 'middle', 700)}
      ${tag(72, 44, 'どう', 88, 78)}${tag(118, 178, 'なまり', 118, 122)}${tag(44, 178, 'どくが ある', null, null, 11.5, '#9c3a29')}<path d="M85 178H92" stroke="${INK}" stroke-width="1.300"/>
      ${tag(240, 178, 'どうなし・なまりなし', 272, 112)}
      <path d="M0 196H320V236H0Z" fill="#8fa79a"/>
      ${T(160, 221, '2012ねん にほんで はじめての どうなし', 13.5)}`);
  }

  add('mr-m-edge', '320 254', 'かがみをきるとふちのぎんがそとにでる。みずがついたままや、かなぐのなかにみずがたまるといたみやすい', `
    ${bath(254, 206)}<rect x="206" width="114" height="206" fill="#a9bfbd"/><rect x="206" width="5" height="206" fill="#8fa9a7"/>
    <rect x="146" y="46" width="34" height="126" fill="${GL}"/><rect x="146" y="46" width="10" height="126" fill="${GH}"/><rect x="180" y="46" width="9" height="126" fill="${SV}"/><rect x="180" y="46" width="3" height="126" fill="#eef2f5"/><rect x="189" y="46" width="17" height="126" fill="${PA}"/><rect x="189" y="46" width="5" height="126" fill="#8b9a76"/>
    <path d="M168 46Q170 34 184 34T200 46Z" fill="#5f9fc8"/><path d="M174 41Q177 37 182 37" stroke="${WHITE}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M146 60Q138 64 138 72T146 82Z" fill="#5f9fc8"/><path d="M146 98Q140 101 140 107T146 114Z" fill="#5f9fc8"/>
    <path d="M136 156H206V184H136Z" fill="#8cc1dd"/><path d="M146 156H206V172H146Z" fill="none"/><rect x="146" y="150" width="34" height="22" fill="${GL}"/><rect x="146" y="150" width="10" height="22" fill="${GH}"/><rect x="180" y="150" width="9" height="22" fill="${SD}"/><rect x="189" y="150" width="17" height="22" fill="${PA}"/>
    <path d="M128 148H136V184H206V192H128Z" fill="#6d7c86"/><path d="M128 148H132V192H128Z" fill="#a3b1b8"/>
    <circle cx="184" cy="47" r="19" fill="none" stroke="${RED}" stroke-width="3"/>
    ${T(264, 38, 'ふちは', 13)}${T(264, 56, 'ぎんが', 13)}${T(264, 74, 'むきだし', 13)}<path d="M232 47H206" stroke="${INK}" stroke-width="1.300"/>
    ${tag(82, 24, 'きった ところ', 162, 46)}${tag(66, 118, 'みずの つぶ', 142, 108)}${tag(64, 170, 'かなぐ', 132, 170)}${tag(262, 160, 'たまった みず', 192, 178)}
    ${T(160, 226, 'みずを つけた ままに しない', 13.5)}${T(160, 244, 'かなぐの なかの みずにも ちゅうい', 11.5)}`);

  add('mr-m-blackedge', '320 230', 'せんざいがかがみのふちにながくついたままだと、ふちがくろくなるいたみがおきる', `
    ${bath(230, 176, '#e0d6e2', '#eee7ef', '#bcaec0')}
    ${mir('mr-m-blackedge-a', 14, 40, 124, 126, shine(28, 54, 0.9))}${foam(24, 132, 160)}${[[40, 142], [70, 138], [104, 143]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${WHITE}" opacity=".8"/>`).join('')}
    ${mir('mr-m-blackedge-b', 184, 40, 124, 126, `${shine(198, 54, 0.9)}<path d="M184 166V146Q192 140 199 148Q208 156 218 147Q226 140 236 150Q246 158 256 148Q264 143 272 150Q284 156 292 146Q300 140 308 148V166Z" fill="#6b625b"/><path d="M184 166V155Q196 150 206 158Q220 162 232 156Q246 164 262 156Q280 162 308 154V166Z" fill="#35322e"/>${[[206, 138], [246, 137], [282, 139], [228, 134]].map(([x, y], i) => dot(x, y, 2 + i % 2, '#6b625b')).join('')}`)}
    <g transform="translate(74 100)"><path d="M-13 -8Q-13 -14 -6 -15H6Q13 -14 13 -8V28H-13Z" fill="#d9793a"/><path d="M-13 -8Q-13 -14 -6 -15V28H-13Z" fill="#eda06a"/><rect x="-13" y="2" width="26" height="14" fill="#fbf0dc"/><path d="M-5 -22H5V-15H-5ZM-14 -31H9V-22H-2L-6 -17H-10L-8 -23H-14Z" fill="${INK}"/></g>
    ${arrow(174, 92, 90, 18, '#c97f3e', 9)}
    ${tag(76, 20, 'せんざいが ついた まま', 60, 152, 12)}${tag(246, 20, 'くろい ふち', 246, 158, 13)}${T(160, 208, 'ながく ついた ままだと くろく なる', 14)}`.replace('<g transform="translate(74 100)">', '<g transform="translate(161 148)">'));

  add('mr-look-edge', '320 240', 'おふろのかがみと、へやのかがみのふちをみくらべる。くろっぽいしみがでているのはどちらか', `
    ${bath(240, 196)}<rect x="160" width="160" height="240" fill="#f0dcc4"/><rect x="160" y="196" width="160" height="44" fill="#c9a77c"/><rect x="160" y="192" width="160" height="5" fill="${WHITE}"/><rect x="157" width="6" height="240" fill="#fbf3e4"/>
    ${mir('mr-look-edge-a', 26, 40, 108, 116, `${shine(38, 54, 0.9)}${[[34, 148, 3], [50, 151, 5], [66, 149, 2.500], [84, 152, 5], [100, 149, 3], [122, 150, 5], [128, 138, 3], [31, 134, 2.500]].map(([x, y, r]) => dot(x, y, r, '#46413b')).join('')}`)}
    <rect x="22" y="160" width="60" height="6" rx="2" fill="#8fa9a7"/><path d="M34 160V146Q34 142 38 142H46Q50 142 50 146V160Z" fill="#c9634e"/><path d="M40 142V136H50" stroke="#fbf6ea" stroke-width="3" fill="none"/><rect x="58" y="152" width="18" height="8" rx="3" fill="#f2cf9b"/>
    ${mir('mr-look-edge-b', 186, 40, 108, 116, shine(198, 54, 0.9), '#a87448')}
    ${plant(292, 192)}${shadow(160, 226, 34, 5, 0.18)}${back(160, 224, 1.9, '#e0b04c')}
    ${tag(80, 20, 'おふろ', null, null, 14)}${tag(240, 20, 'へや', null, null, 14)}<circle cx="160" cy="98" r="17" fill="${RED}"/>${T(160, 106, '？', 22, WHITE, 'middle', 700)}
    ${T(74, 214, 'ふちを', 13.5)}${T(74, 231, 'みくらべる', 13.5)}${T(248, 222, 'さわらない', 13.5)}`);

  // ---------- くもり ----------
  {
    const air = (x, y, r, pts, c, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>${pts.map(([a, b]) => drop(x + a, y + b, 5, 0, d)).join('')}`;
    add('mr-f-capacity', '320 236', 'くうきがふくめるみずのりょうはおんどできまり、あたたかいくうきほどたくさんふくめる', `
      <rect width="160" height="236" fill="#b9d2e2"/><rect x="160" width="160" height="236" fill="#f3d3b4"/><path d="M0 178Q40 166 84 176T160 172V236H0Z" fill="#eef4f7"/><path d="M0 200Q60 188 160 198V236H0Z" fill="#d6e4ec"/>
      ${[[14, 40], [30, 142], [146, 52], [138, 150], [16, 96], [150, 104]].map(([x, y]) => dot(x, y, 2.6, WHITE)).join('')}
      <rect x="160" y="196" width="160" height="40" fill="#c99a72"/><path d="M160 70H320M160 126H320M214 0V196M268 0V196" stroke="#f9e2cb" stroke-width="2"/>
      ${air(80, 88, 48, [[-20, 4], [4, -14], [20, 14]], '#6a98bd', '#4f87b0')}
      ${air(240, 88, 48, [[-28, -14], [-10, -26], [10, -28], [28, -14], [-34, 4], [-13, -6], [8, -8], [33, 6], [-22, 22], [-2, 14], [18, 18], [0, 34]], '#d9793a', '#4f87b0')}
      ${person(80, 206, 1.3, { top: '#4f7fa8' })}<path d="M70 176Q80 181 90 176V181Q80 186 70 181Z" fill="${RED}"/><path d="M86 180L88 194H83L82 182Z" fill="${RED}"/><path d="M69 165Q69 150 80 150T91 165Z" fill="${RED}"/><path d="M68 163H92V168H68Z" fill="#e5a08e"/><circle cx="80" cy="149" r="4" fill="${WHITE}"/>
      ${person(240, 208, 1.5, { top: '#f3cfae', legs: false })}<path d="M184 176H296L288 210H192Z" fill="${WHITE}"/><path d="M184 176H200L206 210H192Z" fill="${WHITE}"/><path d="M270 176H296L288 210H266Z" fill="#dbe3e4"/><rect x="180" y="172" width="120" height="7" rx="3.500" fill="#eef3f3"/>
      ${tag(80, 20, 'つめたい くうき', null, null, 13)}${tag(240, 20, 'あたたかい くうき', null, null, 13)}${T(80, 228, 'みずは すこし', 14)}${T(240, 229, 'みずは たくさん', 14)}`);
  }
  add('mr-f-dew', '320 238', 'あたたかくしめったくうきがつめたいかがみにふれてひえると、みずのつぶになってつく。つめたいコップのそとがわとおなじ', `
    ${bath(238, 200)}<rect x="196" width="124" height="238" fill="#efdcc0"/><rect x="196" y="164" width="124" height="74" fill="#c99f70"/><rect x="196" y="164" width="124" height="5" fill="#dcb98d"/>
    ${pane(166, 24, 22, 176, 8)}<rect x="196" width="6" height="238" fill="#8fa9a7"/>
    ${[40, 57, 75, 92, 110, 128, 145, 163, 181].map((y, i) => bead(166, y, 7 + (i % 3))).join('')}
    ${steam(28, 156, 1.35)}${steam(58, 150, 1.2)}${steam(88, 156, 1.35)}${[[40, 62], [72, 82], [100, 66], [46, 112], [104, 118], [18, 88], [74, 52]].map(([x, y]) => dot(x, y, 2.4)).join('')}
    ${arrow(146, 74, 90, 24, '#e09d62', 7)}${arrow(146, 118, 90, 24, '#e09d62', 7)}
    <path d="M0 166H118V200H0Z" fill="#dbe6e8"/><path d="M0 172H112V200H0Z" fill="${WHITE}"/><rect y="162" width="124" height="8" rx="3" fill="${WHITE}"/><path d="M0 158Q14 153 28 158T56 158T84 158T112 158V163H0Z" fill="#8cc1dd"/>
    ${shadow(262, 178, 30, 5)}${cup(262, 176, 1.25, false)}
    ${tag(56, 26, 'ゆげ', 60, 78, 13)}${tag(114, 220, 'つめたい かがみ', 176, 190, 13)}${tag(128, 22, 'つぶ', 160, 40, 12)}${T(262, 58, 'つめたい', 13)}${T(262, 76, 'コップ', 13)}${T(262, 210, 'コップと おなじ', 13.5)}`);

  add('mr-f-scatter', '320 226', 'ちいさなみずのつぶがひかりをいろいろなむきにまげてはねかえすので、ぞうがくずれてしろくみえる', `
    ${bath(226, 200, '#b9cfd2', '#c8dbdd', '#94aeb0')}<rect x="164" width="156" height="226" fill="#a5bdc0"/>
    ${pane(140, 0, 18, 200, 6)}${[14, 44, 74, 104, 134, 164].map((y, i) => bead(140, y, i === 3 ? 15 : 13)).join('')}
    ${ray(12, 104, 121, 104, 5, '#e8a93a')}${[[24, 58], [86, 20], [30, 146], [66, 164]].map(([x, y]) => { const a = Math.atan2(y - 104, x - 128); return ray(128 + 12 * Math.cos(a), 104 + 16 * Math.sin(a), x, y, 2.8, '#f3c765'); }).join('')}
    ${mir('mr-f-scatter-m', 190, 26, 112, 136, `<g opacity=".5">${person(246, 196, 3.4, { top: '#6a98bd', legs: false })}</g><rect x="190" y="26" width="112" height="136" fill="${FOG}" opacity=".78"/>${[...Array(46)].map((_, i) => `<circle cx="${196 + (i * 61 + i * i * 7) % 100}" cy="${32 + (i * 29 + i * i * 11) % 124}" r="${1.6 + i % 3 * 0.7}" fill="${i % 2 ? WHITE : '#c3d6db'}"/>`).join('')}`)}
    ${tag(36, 30, 'ばらばら')}${tag(36, 86, 'ひかり', 60, 104)}${tag(76, 186, 'みずの つぶ', 134, 166)}${T(246, 188, 'しろく みえる', 14.5)}`);

  {
    const face = (x, y, s = 1.9) => person(x, y, s, { top: '#6a98bd', legs: false });
    const fogm = (id, x, clear, extra) => mir(id, x, 58, 92, 110, `${face(x + 46, 170, 2.4)}<path fill-rule="evenodd" d="M${x} 58h92v110h-92z${clear}" fill="${FOG}" opacity=".93"/>${extra}`);
    add('mr-f-three', '320 224', 'くもりをとるほうほうは、おゆをかける、ヒーターであたためる、くもりどめのまく、の3つ', `
      ${bath(224, 180)}
      ${fogm('mr-f-three-a', 12, 'M34 58Q28 110 30 168H86Q88 110 82 58Z', `<path d="M40 150Q42 158 40 168M74 140Q76 156 74 168" stroke="#7fb5d4" stroke-width="3" fill="none"/>`)}
      <path d="M58 0V18" stroke="#8d9ca4" stroke-width="8"/><path d="M38 28Q40 16 58 16T78 28Z" fill="#7d8d96"/><path d="M38 28Q40 16 56 16Q46 20 45 28Z" fill="#b3c0c6"/>${[42, 50, 58, 66, 74].map((x, i) => `<path d="M${x} 33L${x + (i - 2) * 2} 68" stroke="#5f9fc8" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 6"/>`).join('')}
      ${fogm('mr-f-three-b', 114, 'M126 70h68v84h-68z', `<path d="M128 76H190Q196 76 196 83T190 90H130Q124 90 124 97T130 104" stroke="none" fill="none"/>`)}
      <path d="M124 72H190Q196 72 196 80T190 88H130Q124 88 124 96T130 104H190Q196 104 196 112T190 120H130Q124 120 124 128T130 136H190Q196 136 196 144T190 152H124" stroke="#e0694a" stroke-width="2.600" fill="none" opacity=".75"/><path d="M206 146H212V180" stroke="${INK}" stroke-width="2.600" fill="none"/>
      ${mir('mr-f-three-c', 216, 58, 92, 110, `${face(262, 170, 2.4)}<rect x="216" y="58" width="92" height="110" fill="#8ccab8" opacity=".32"/>`)}<path d="M304 62V88L278 62Z" fill="#cfe0dd"/><path d="M278 62Q282 78 280 86Q292 82 304 88Z" fill="#a8d8ca"/><path d="M278 62Q282 78 280 86L286 84Q287 74 278 62Z" fill="#c9eadf"/>
      ${steam(166, 50, 0.6)}${steam(246, 50, 0.6)}${steam(280, 50, 0.6)}${steam(136, 50, 0.6)}
      ${num(24, 204, 1)}${T(62, 209, 'おゆ', 15)}${num(114, 204, 2)}${T(162, 209, 'ヒーター', 15)}${num(238, 204, 3)}${T(272, 209, 'まく', 15)}`);
  }

  add('mr-f-hotwater', '320 246', 'シャワーでおゆをしばらくかけて、かがみそのものをあたためると、くもりがかるくなる', `
    ${bath(246, 208)}
    ${mir('mr-f-hotwater-m', 50, 14, 220, 150, `${person(146, 194, 3.3, { top: '#e0b04c', legs: false, arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500Q12 -18 18 -21" stroke="#e0b04c" stroke-width="3.600" stroke-linecap="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}${shine(116, 24, 0.6)}<path fill-rule="evenodd" d="M50 14H270V164H50ZM112 26Q104 60 106 164H196Q200 120 192 60Q190 30 168 22Q130 14 112 26Z" fill="${FOG}" opacity=".94"/>${[[64, 40], [84, 70], [70, 108], [90, 140], [222, 50], [246, 84], [226, 120], [252, 142], [250, 34], [66, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#c3d6db"/>`).join('')}<path d="M112 120V164M188 100V164M126 146V164" stroke="#8cc1dd" stroke-width="3.500" stroke-linecap="round"/>`)}
    ${[[176, 60], [186, 80], [190, 104], [182, 130]].map(([x, y]) => `<path d="M226 152L${x} ${y}" stroke="#5f9fc8" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 7"/>`).join('')}
    <path d="M241 180Q262 206 290 198T322 206" stroke="#8d9ca4" stroke-width="5" fill="none"/>${head(228, 156, -38)}
    <path d="M168 206Q200 214 240 188" stroke="#e0b04c" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="243" cy="184" r="8" fill="#f3cfae"/>
    ${back(146, 270, 2.4, '#e0b04c').replace(/<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500"/, '<path d="M-6 -21.500L-8.600 -13.500"').replace('<circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>', '')}
    ${tag(46, 186, 'くもり', 76, 128)}${tag(282, 176, 'おゆ', 214, 137)}${T(266, 226, 'おゆが かかった', 12, '', 'middle')}${T(266, 241, 'ところが みえる', 12)}`);

  add('mr-f-heater', '320 246', 'ヒーターしきは、かがみをつゆがでるおんどよりうえにあたためる。きくまで2から3ぷん', `
    ${room(246, 210, '#dfe6ee', '#b9a58c')}<rect x="190" width="130" height="246" fill="#d2c0a8"/><path d="M190 40H320M190 84H320M190 128H320M190 172H320M190 216H320M250 0V40M220 40V84M284 40V84M250 84V128M220 128V172M284 128V172M250 172V216" stroke="#c3ae93" stroke-width="2.500"/>
    ${side(28, 252, 1.25, '#c9634e', false)}<rect y="210" width="190" height="36" fill="#b9a58c"/>
    ${pane(152, 20, 24, 190, 6)}<path d="M182 28H194V46H182V64H194V82H182V100H194V118H182V136H194V154H182V172H194V190H182" fill="none" stroke="#e0563c" stroke-width="4" stroke-linejoin="round"/>
    ${[50, 100, 150].map(y => `<path d="M146 ${y - 10}q-6 5 0 10t0 10M136 ${y - 8}q-5 4 0 8t0 8" stroke="#e8926a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <circle cx="52" cy="54" r="30" fill="#7d8d96"/><circle cx="51" cy="53" r="26" fill="#fbf6ea"/><path d="M51 53V29A24 24 0 0 1 58.400 30.200Z" fill="#e0563c"/><path d="M51 53V32M51 53L58 32.500" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="M51 28v3M76 53h-3M51 78v-3M26 53h3" stroke="${INK}" stroke-width="2"/>
    <rect x="102" y="50" width="16" height="98" rx="8" fill="${WHITE}"/><circle cx="110" cy="154" r="13" fill="${WHITE}"/><circle cx="110" cy="154" r="9" fill="#e0563c"/><path d="M110 154V74" stroke="#e0563c" stroke-width="7" stroke-linecap="round"/><path d="M98 112H122" stroke="#4f87b0" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M194 190H222" stroke="${INK}" stroke-width="3" fill="none"/><rect x="222" y="181" width="16" height="18" rx="4" fill="${INK}"/><rect x="242" y="174" width="26" height="32" rx="4" fill="${WHITE}"/><path d="M238 186H249M238 194H249" stroke="#8d9ca4" stroke-width="2.500"/><circle cx="292" cy="190" r="13" fill="#c39a3c"/><circle cx="291" cy="189" r="10.500" fill="#e8c35c"/>${T(291, 194, '¥', 14, '#8a6a22', 'middle', 700)}
    ${tag(256, 60, 'あたためる', 194, 72, 13.5)}${tag(68, 13, 'きくまで 2〜3ぷん')}${T(62, 100, 'つゆが でる', 11.5)}${T(62, 114, 'おんど', 11.5)}${T(258, 158, 'でんきだいが かかる', 12.5)}${T(95, 234, 'つゆが でる おんどより うえ', 13)}`);

  add('mr-f-film', '320 236', 'くもりどめのまくはみずをすいこみ、すいきれなくなるとうすいみずのまくになる。つぶにならないのでぞうがくずれない', `
    ${bath(236, 196, '#d5e3ea', '#e6eff3', '#aabfc8')}<rect x="154" width="6" height="196" fill="#8fa4ae"/><rect x="314" width="6" height="196" fill="#8fa4ae"/>
    ${pane(122, 0, 26, 196, 6)}<rect x="98" width="24" height="196" fill="#8ccab8"/><rect x="98" width="7" height="196" fill="#b5e0d3"/>
    ${[...Array(22)].map((_, i) => dot(105 + (i * 7) % 13, 8 + i * 8.6, 2.2, '#4f87b0')).join('')}
    ${[[30, 74], [44, 98], [24, 124], [50, 150], [30, 170], [54, 60]].map(([x, y]) => dot(x, y, 4)).join('')}${[80, 116, 152].map(y => arrow(94, y, 90, 20, '#5f9fc8', 7)).join('')}
    ${pane(282, 0, 26, 196, 6)}<rect x="258" width="24" height="196" fill="#8ccab8"/><rect x="258" width="7" height="196" fill="#9fd4c5"/>${[...Array(44)].map((_, i) => dot(262 + (i * 7) % 17, 5 + i * 4.3, 2.2, '#4f87b0')).join('')}<rect x="246" width="12" height="196" fill="#5f9fc8"/><rect x="246" width="4" height="196" fill="#a9d3e8"/>
    ${ray(176, 74, 308, 112, 3, RAY, 0)}${ray(308, 112, 176, 150)}
    ${tag(50, 24, 'くもりどめ', 110, 40)}${tag(204, 24, 'みずの まく', 252, 42)}${tag(204, 176, 'つぶに ならない', 249, 158, 11.5)}
    ${T(80, 220, 'すいこむ', 14.5)}<path d="M146 210H160V203L172 215L160 227V220H146Z" fill="#c97f3e"/>${T(246, 220, 'うすい みずの まく', 14)}`);

  {
    const bot = (x, y, c, l) => `<g transform="translate(${x} ${y})"><path d="M-15 -8Q-15 -18 -6 -20H6Q15 -18 15 -8V36H-15Z" fill="${c}"/><path d="M-15 -8Q-15 -18 -6 -20V36H-15Z" fill="${l}"/><rect x="-15" y="4" width="30" height="18" fill="#fbf0dc"/><path d="M-5 -28H5V-20H-5ZM-9 -38H16V-28H6L10 -20H6L2 -28H-9Z" fill="${INK}"/></g>`;
    const mist = (x, y, w) => `<path d="M${x} ${y}L${x + w} ${y - 22}V${y + 26}Z" fill="#8cc1dd" opacity=".45"/>${[[0.35, -3], [0.5, 5], [0.62, -8], [0.8, 2], [0.85, -14], [0.86, 15]].map(([a, b]) => dot(f(x + w * a), y + b, 2.200)).join('')}`;
    add('mr-f-spray', '320 236', 'せっけんのなかまをぬるくもりどめは、ぬりつづけなければならない。コーティングしたかがみでは、くもりどめざいがコーティングをおとしてしまう', `
      ${bath(236, 178)}<rect x="160" width="160" height="236" fill="#e6dccb"/><path d="M160 74H320M160 118H320M160 162H320M220 0V178M280 0V178" stroke="#f1eadd" stroke-width="2"/><rect x="160" y="178" width="160" height="58" fill="#bba98c"/><rect x="160" y="178" width="160" height="5" fill="#d3c4aa"/><rect x="157" width="6" height="236" fill="#fbf3e4"/>
      ${mir('mr-f-spray-a', 82, 52, 66, 108, shine(90, 64, 0.8))}${bot(32, 140, '#4f7fa8', '#7ba6c9')}${mist(49, 107, 46)}
      <path d="M17 84A22 22 0 0 1 56 66" stroke="#d9793a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M64 74L48 70L59 58Z" fill="#d9793a"/>
      ${mir('mr-f-spray-b', 236, 52, 70, 108, shine(250, 60, 0.6), '#a87448')}<path d="M240 56H302V96L290 104L298 116L280 112L270 126L262 114L240 122Z" fill="#c9b3e0" opacity=".6"/><path d="M262 114L270 126L280 112L272 110ZM290 104L298 116L302 96Z" fill="#a98fc9"/>${[[256, 136, 20], [276, 144, -30], [294, 134, 50], [250, 170, 10], [284, 174, -15]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-6 3L-2 -5L7 -2L4 5Z" fill="#a98fc9"/>`).join('')}
      ${bot(188, 140, '#4f7fa8', '#7ba6c9')}${mist(205, 107, 38)}<circle cx="190" cy="74" r="14" fill="${RED}"/><path d="M184 68L196 80M196 68L184 80" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
      ${tag(78, 24, 'せっけんの なかま')}${tag(240, 24, 'コーティングの かがみ', 262, 82, 11.5)}${T(78, 212, 'ぬりつづける', 14.5)}${T(240, 212, 'コーティングが おちる', 13)}`);
  }

  {
    const mins = [[-14, -10], [8, -16], [16, 4], [-4, 6], [-18, 10], [6, 20], [-6, -22], [18, -12]];
    add('mr-f-scale', '320 226', 'すいどうのみずにはカルシウムやケイそがとけていて、みずがじょうはつするとしろくのこる', `
      ${bg(226, '#cfe0dd')}<path d="M0 186H320V226H0Z" fill="#a9bfbd"/><path d="M0 186H320V191H0Z" fill="#dbe8e6"/>${mir('mr-f-scale-m', 8, 8, 304, 172, `<path d="M8 8H120L40 180H8ZM160 8H200L120 180H80Z" fill="#d6eaf1"/>`)}
      <path d="M66 66C84 58 116 60 124 84C130 106 118 132 92 132C62 132 50 112 52 92C53 78 58 70 66 66Z" fill="#6aa8ce"/><path d="M68 74C84 66 108 68 114 86C118 104 108 122 90 122C68 122 60 108 61 94C62 84 64 78 68 74Z" fill="#8cc1dd"/><path d="M70 84Q76 74 90 73" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${mins.map(([a, b]) => dot(89 + a, 98 + b, 3.4, WHITE)).join('')}
      ${arrow(186, 98, 90, 34, '#e09d62', 10)}${steam(158, 86, 0.45)}${steam(172, 86, 0.45)}
      <path d="M214 66C232 58 264 60 272 84C278 106 266 132 240 132C210 132 198 112 200 92C201 78 206 70 214 66Z" fill="#eef1ee"/><path d="M219 75C234 68 256 70 263 88C267 104 258 123 240 123C218 123 209 108 210 95C211 84 214 78 219 75Z" fill="#cfe2e6"/><path d="M203 86L210 90M212 122L217 116M262 124L257 117M272 94L265 96M236 61L238 70" stroke="#cdd6d3" stroke-width="2.500"/>${mins.map(([a, b], i) => `<path transform="translate(${238 + a} ${98 + b}) rotate(${i * 40})" d="M-5 2L-1 -4L5 -1L2 4Z" fill="${WHITE}"/>`).join('')}
      ${T(164, 124, 'かわく', 14)}${tag(88, 34, 'みずの つぶ', 88, 66, 13)}${tag(238, 34, 'しろい うろこ', 238, 66, 13)}${tag(89, 156, 'とけて いる', 95, 118)}${tag(238, 156, 'のこる', 244, 118)}${T(160, 213, 'カルシウム・ケイそが のこる', 14.5)}`);
  }

  add('mr-look-fog', '320 236', 'おゆがかかったところだけくもりがきえる。つめたいコップのそとのみずのつぶとくらべる', `
    ${bath(236, 184, '#e0e6da', '#edf1e8', '#c3a987')}
    ${mir('mr-look-fog-m', 16, 28, 180, 144, `${person(104, 196, 3.1, { top: '#7fb58f', legs: false })}<path fill-rule="evenodd" d="M16 28H196V172H16ZM66 28Q84 90 62 172H146Q164 90 142 28Z" fill="${FOG}" opacity=".95"/>${[...Array(26)].map((_, i) => { const L = i % 2; return `<circle cx="${(L ? 22 : 160) + (i * 17) % (L ? 44 : 32)}" cy="${36 + (i * 29) % 130}" r="${2 + i % 3 * 0.7}" fill="#b9d2da"/>`; }).join('')}<path d="M72 120V172M140 104V172M80 150V172" stroke="#8cc1dd" stroke-width="3.500" stroke-linecap="round"/>`)}
    ${shadow(260, 204, 34, 6)}${cup(260, 202, 1.7)}
    ${tag(48, 16, 'くもり', 40, 60)}${tag(134, 16, 'おゆの あと', 128, 42)}${tag(260, 64, 'つめたい コップ')}${T(100, 214, 'どこが はっきり みえる？', 13.5)}${T(260, 226, 'みずの つぶ', 13)}`);

  add('mr-look-scale', '320 240', 'くもりがきえたあと、かがみにしろいうろこのようなてんがのこっていないかみる', `
    ${bath(240, 196, '#d9d3df', '#e8e3ec', '#b3a7b8')}
    ${mir('mr-look-scale-m', 30, 14, 196, 164, `${person(100, 190, 2.7, { top: '#c9634e', legs: false })}${shine(42, 24, 0.7)}${[[52, 96, 6], [66, 128, 5], [146, 44, 6], [160, 92, 7], [186, 60, 5], [142, 146, 5], [200, 140, 6], [180, 112, 4], [206, 96, 5], [50, 156, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e3ebea" stroke="${WHITE}" stroke-width="3"/>`).join('')}`)}
    ${back(100, 262, 2.3, '#c9634e')}
    <path d="M286 138L306 164" stroke="#8a6449" stroke-width="11" stroke-linecap="round"/><circle cx="254" cy="98" r="47" fill="#8a6449"/><circle cx="254" cy="98" r="41" fill="#b4d5e0"/><path d="M236 78C248 70 270 74 276 90C280 106 270 122 254 122C236 122 228 110 229 97C229 88 231 82 236 78Z" fill="${WHITE}"/><path d="M241 86C250 80 263 83 268 93C271 104 264 113 253 113C242 113 237 106 237 98C237 92 238 88 241 86Z" fill="#cfe2e6"/>${[[248, 94], [258, 98], [250, 105], [262, 90], [243, 100]].map(([x, y]) => dot(x, y, 2.4, WHITE)).join('')}<path d="M222 82Q228 70 240 65" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${tag(258, 30, 'しろい てん', 256, 78, 13)}${T(232, 216, 'かわいた あとの', 14)}${T(232, 233, 'しろい てん', 14)}`);

  // ---------- れきし ----------
  add('mr-h-water', '320 254', 'かがみがなかったころは、うつわにくんだみずにかおをうつした', `
    ${bg(254, '#d5e3da')}${cloud(56, 34, 1)}${cloud(268, 48, 0.8)}<path d="M0 128Q50 84 104 116T220 104T320 122V170H0Z" fill="#a9c79a"/><path d="M0 146Q90 128 180 142T320 138V254H0Z" fill="#8fb583"/><path d="M0 188Q160 172 320 188V254H0Z" fill="#c8b286"/>
    <path d="M36 176V96" stroke="#8a6449" stroke-width="8"/><path d="M36 100Q8 92 14 70Q20 48 40 50Q66 50 64 76Q62 98 36 100Z" fill="#5f9f7f"/><path d="M14 72Q20 50 40 50Q30 60 28 80Z" fill="#7fb58f"/>
    ${person(160, 172, 2.8, { top: '#b98a4e', legs: false })}<circle cx="160" cy="52" r="10" fill="#5a4334"/><path d="M147 106L160 122L173 106" stroke="#f6e8c9" stroke-width="5" fill="none" stroke-linejoin="round"/>
    ${shadow(160, 222, 82, 8, 0.2)}<path d="M62 158Q66 212 124 220H196Q254 212 258 158Z" fill="#6f8f7a"/><path d="M62 158Q66 212 124 220H140Q92 204 86 158Z" fill="#93b09a"/><path d="M80 186Q160 210 240 186" stroke="#54705f" stroke-width="4" fill="none"/><path d="M62 168Q48 170 52 184Q58 192 70 186M258 168Q272 170 268 184Q262 192 250 186" stroke="#54705f" stroke-width="6" fill="none"/>
    <ellipse cx="160" cy="158" rx="98" ry="29" fill="#93b09a"/><clipPath id="mr-h-water-c"><ellipse cx="160" cy="159" rx="90" ry="24"/></clipPath><g clip-path="url(#mr-h-water-c)"><rect x="60" y="130" width="200" height="60" fill="#7fb3d0"/><g transform="translate(0 316) scale(1 -1)">${person(160, 240, 2.55, { top: '#b98a4e', legs: false })}</g><rect x="60" y="130" width="200" height="60" fill="#7fb3d0" opacity=".3"/><path d="M82 152H112M206 168H236M92 164H106M214 150H232" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" opacity=".8"/></g>
    ${tag(262, 96, 'うつった かお', 176, 166)}${T(160, 246, 'みずの かがみ（かん）', 15)}`);

  add('mr-h-obsidian', '320 246', 'やく8000ねんまえのアナトリアのかがみは、くろいガラスのようないし、こくようせきをみがいたもの。めんはすこしふくらんでいる', `
    ${bg(246, '#f0d9b8')}<path d="M170 128L226 58Q236 52 248 58L320 132V170H150Z" fill="#b79a86"/><path d="M226 58Q236 52 248 58L262 72L250 80L240 72L228 82L214 73Z" fill="${WHITE}"/><path d="M248 58L320 132V170H262Q270 110 248 58Z" fill="#a08370"/>
    <path d="M0 146H320V246H0Z" fill="#d3ac78"/><path d="M176 122H214V150H176ZM214 132H258V152H214ZM258 118H300V150H258Z" fill="#e6c79a"/><path d="M204 122H214V150H204ZM248 132H258V152H248ZM290 118H300V150H290Z" fill="#c9a473"/><path d="M176 119H216V124H176ZM256 115H302V120H256Z" fill="#a97f52"/><path d="M186 132h8v8h-8zM270 130h8v8h-8z" fill="#7a5a40"/>
    <path d="M44 246Q34 210 58 186L82 172L120 178L104 200Q100 226 104 246Z" fill="#e3b68f"/><path d="M44 246Q34 210 58 186L70 179Q56 214 66 246Z" fill="#f0c9a4"/>
    <circle cx="98" cy="112" r="74" fill="#1f1f22"/><circle cx="96" cy="110" r="71" fill="#36363c"/><clipPath id="mr-h-obsidian-c"><circle cx="96" cy="110" r="71"/></clipPath><g clip-path="url(#mr-h-obsidian-c)"><g opacity=".62">${person(98, 212, 3.2, { top: '#a9784a', legs: false })}</g><circle cx="96" cy="110" r="71" fill="#26262b" opacity=".35"/></g><path d="M42 84Q56 52 90 48" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M62 184Q70 172 82 176Q92 172 100 178Q112 174 120 182Q122 190 108 192L80 200Z" fill="#f0c9a4"/><path d="M84 178L86 192M101 180L102 190" stroke="#d3a57c" stroke-width="2" stroke-linecap="round"/>
    <path d="M200 208Q240 184 280 208V214H200Z" fill="#26262b"/><path d="M206 204Q240 186 272 203" stroke="#8b8b94" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${T(244, 26, 'やく 8000ねん まえ', 14, '', 'middle', 700)}${T(244, 44, 'いまの トルコ', 13)}${tag(80, 19, 'こくようせき', 92, 46, 13)}${tag(240, 176, 'よこから みると', null, null, 11.5)}${T(240, 233, 'すこし ふくらむ', 13.5)}`);

  add('mr-h-bronze', '320 260', 'せいどうのかがみはエジプトではやくつくられた。ちゅうごくでいちばんふるいのは、きげんぜん2000ねんごろ', `
    <rect width="160" height="194" fill="#f3dfb4"/><rect x="160" width="160" height="194" fill="#cfe0d6"/>
    <path d="M0 140L44 74L88 140Z" fill="#dcb673"/><path d="M44 74L88 140H56Z" fill="#c09655"/><path d="M96 140L128 96L160 140Z" fill="#dcb673"/><path d="M128 96L160 140H136Z" fill="#c09655"/><path d="M0 138H160V194H0Z" fill="#e3c184"/>
    <path d="M160 126Q190 84 220 112Q252 74 284 106Q306 88 320 104V194H160Z" fill="#9dbf9d"/><path d="M160 142Q240 126 320 142V194H160Z" fill="#c9b182"/>
    ${shadow(82, 180, 26, 4, 0.2)}<path d="M75 122H85L88 178H72Z" fill="#8a6449"/><path d="M75 122H79L78 178H72Z" fill="#a98263"/><path d="M66 126Q80 114 94 126L88 134H72Z" fill="#c39a4c"/><ellipse cx="80" cy="90" rx="38" ry="35" fill="#b5894a"/><ellipse cx="79" cy="89" rx="35" ry="32" fill="#e0b873"/><path d="M52 84Q60 66 78 63M58 98L88 68" stroke="#f8e6bd" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${shadow(240, 178, 42, 6, 0.2)}<path d="M206 176Q240 186 274 176L268 164H212Z" fill="#8a6449"/><circle cx="240" cy="122" r="48" fill="#a87d3f"/><circle cx="239" cy="121" r="44" fill="#d9ad66"/><path d="M206 114Q214 92 236 87M212 134L250 92" stroke="#f8e6bd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="158" width="4" height="194" fill="#fbf3e4"/><rect y="194" width="320" height="66" fill="#b98f68"/><rect y="194" width="320" height="4" fill="#d0ab86"/>
    <path d="M22 236L30 218H70L78 236Z" fill="${CU}"/><path d="M30 218H70L66 224H34Z" fill="#d99a66"/><path d="M108 236L116 218H156L164 236Z" fill="#aab4bd"/><path d="M116 218H156L152 224H120Z" fill="#dbe1e6"/><path d="M212 238L222 214H282L292 238Z" fill="#c4974f"/><path d="M222 214H282L278 221H226Z" fill="#ecc886"/>
    ${T(93, 234, '＋', 18, WHITE, 'middle', 700)}${T(188, 234, '＝', 18, WHITE, 'middle', 700)}${T(50, 253, 'どう', 13, WHITE)}${T(136, 253, 'スズ', 13, WHITE)}${T(252, 254, 'せいどう', 13, WHITE)}
    ${T(80, 24, 'エジプトで はやく', 14, '', 'middle', 700)}${tag(48, 178, 'みがいた めん', 58, 106, 11.5)}
    ${T(240, 24, 'ちゅうごく', 14, '', 'middle', 700)}${T(240, 43, 'きげんぜん 2000ねんごろ', 12.5)}`);

  {
    const flower = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-5.500" rx="3.800" ry="5" fill="#efcf8e" transform="rotate(${a})"/>`).join('')}<circle r="2.400" fill="#8a6532"/></g>`;
    const bird = (x, y, s, fx = 1) => `<g transform="translate(${x} ${y}) scale(${s * fx} ${s})"><path d="M-16 3Q-6 -5 4 -4Q8 -9 12 -7L17 -6L12 -3Q10 6 0 6Q-8 7 -16 3Z" fill="#efcf8e"/><path d="M-4 -2Q-12 -14 -18 -13Q-12 -4 -2 3Z" fill="#f8e2b0"/><circle cx="11" cy="-5" r="1" fill="#6d4e25"/></g>`;
    const stand = x => `<path d="M${x - 46} 176L${x - 30} 160H${x + 30}L${x + 46} 176Z" fill="#8f3f34"/><path d="M${x - 46} 176H${x + 46}V184H${x - 46}Z" fill="#6f2e27"/><path d="M${x - 40} 166L${x - 52} 118M${x + 40} 166L${x + 52} 118" stroke="#8f3f34" stroke-width="6" stroke-linecap="round"/>`;
    add('mr-h-back', '320 236', 'きんぞくのかがみは、かためんをよくみがいてうつるめんにし、うらにはおめでたいもようをつけた', `
      ${bg(236, '#e6d3ad')}<path d="M0 0H320V14H0Z" fill="#9c7650"/><path d="M156 14H164V176H156Z" fill="#b08a60"/><path d="M12 40Q40 28 70 40M250 30Q280 22 308 34" stroke="#dcc595" stroke-width="7" stroke-linecap="round" fill="none"/><rect y="176" width="320" height="60" fill="#a9b07a"/><path d="M0 176H320V181H0Z" fill="#c1c794"/><path d="M160 181V236" stroke="#6f7a4f" stroke-width="5"/>
      ${shadow(82, 186, 54, 5, 0.2)}${shadow(238, 186, 54, 5, 0.2)}${stand(82)}${stand(238)}
      <circle cx="82" cy="102" r="62" fill="#a87d3f"/><circle cx="81" cy="101" r="57" fill="#ecca8c"/><clipPath id="mr-h-back-c"><circle cx="81" cy="101" r="57"/></clipPath><g clip-path="url(#mr-h-back-c)"><g opacity=".8">${person(82, 184, 2.6, { top: '#b0577a', legs: false, long: true, hair: '#3f3630' })}</g><rect x="20" y="40" width="122" height="122" fill="#ecca8c" opacity=".3"/></g><path d="M36 84Q44 62 62 54" stroke="#fdf1d0" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="238" cy="102" r="62" fill="#8a6532"/><circle cx="237" cy="101" r="57" fill="#b5894a"/><circle cx="237" cy="101" r="50" fill="none" stroke="#d9b277" stroke-width="2.500"/><path d="M200 126Q214 146 238 142Q262 146 276 124" stroke="#d9b277" stroke-width="3" fill="none"/>
      ${flower(237, 142, 1.3)}${flower(210, 131, 1.1, 20)}${flower(265, 130, 1.1, -20)}${flower(237, 64, 1.1)}${bird(211, 94, 1.15)}${bird(264, 94, 1.15, -1)}<circle cx="237" cy="103" r="9" fill="#8a6532"/><circle cx="236" cy="101.500" r="7.500" fill="#dcb674"/><path d="M190 80Q200 60 218 52" stroke="#e8c68c" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/>
      ${T(82, 206, 'おもて', 14.5, '', 'middle', 700)}${T(82, 224, 'みがいて うつる', 13)}${T(240, 206, 'うら', 14.5, '', 'middle', 700)}${T(240, 224, 'おめでたい もよう', 13)}`);
  }

  {
    // 細い線の三角もようを 輪にならべる
    const ring = (r1, r2, n) => { let o = ''; for (let i = 0; i < n; i++) { const p = (r, t) => `${f(r * Math.cos(t))} ${f(r * Math.sin(t))}`, a = i / n * 2 * Math.PI, d = Math.PI / n; o += `M${p(r2, a - d)}L${p(r1, a)}L${p(r2, a + d)}`; for (const k of [0.35, 0.68]) o += `M${p(r1 + (r2 - r1) * k, a - d * k)}L${p(r2, a + d * (1 - 2 * (1 - k)))}`; } return o; };
    add('mr-h-tachu', '320 246', 'にっぽんにさいしょにきたかがみは、ちょうせんはんとうでつくられた、うらにつまみがいくつもあるたちゅうさいもんきょう', `
      ${bg(246, '#cfe3ea')}${cloud(20, 26, 0.6)}<path d="M0 96Q26 78 60 92L70 104H0Z" fill="#9dbf9d"/><rect y="102" width="320" height="100" fill="#7fb0c8"/><path d="M196 116h20M282 128h22M208 178h26M16 176h18M286 184h20M198 146h12" stroke="#b9d8e4" stroke-width="3" stroke-linecap="round"/><path d="M0 200Q160 186 320 200V246H0Z" fill="#d9c190"/>
      <g transform="translate(268 160)"><path d="M-36 -6Q0 10 36 -10Q30 14 14 14H-16Q-30 12 -36 -6Z" fill="#8a6449"/><path d="M-36 -6Q0 10 36 -10L34 -4Q0 14 -34 0Z" fill="#a98263"/></g>${person(256, 168, 0.8, { top: '#f0e4c8', legs: false })}${person(278, 168, 0.8, { top: '#f0e4c8', legs: false })}<path d="M264 146L246 182" stroke="#6d4e35" stroke-width="3" stroke-linecap="round"/>
      <circle cx="107" cy="110" r="80" fill="#2a2924" opacity=".16"/><circle cx="104" cy="106" r="80" fill="#7d6234"/><circle cx="103" cy="105" r="75" fill="#b5894a"/><path d="M103 30A75 75 0 0 0 28 105H40A63 63 0 0 1 103 42Z" fill="#cfa564"/>
      <g transform="translate(103 105)" stroke="#6d5228" stroke-width="1" fill="none"><circle r="70"/><circle r="50"/><circle r="47"/><circle r="28"/><path d="${ring(50, 70, 26)}"/><path d="${ring(28, 47, 18)}"/><path d="M-26 -10H26M-28 4H28M-23 16H23M-26 -10L-19 4L-12 -10L-5 4L2 -10L9 4L16 -10L23 4M-23 -10L-19 -2L-15 -10M-9 -10L-5 -2L-1 -10M5 -10L9 -2L13 -10M-23 4L-16 16L-9 4L-2 16L5 4L12 16L19 4M-19 4L-16 10L-13 4M-5 4L-2 10L1 4M9 4L12 10L15 4M-14 -24L-7 -10L0 -24L7 -10L14 -24M-12 25L-6 16L0 27L6 16L12 25"/></g>
      <path d="M84 80Q103 96 122 80M84 80Q80 40 103 40T122 80" stroke="#c9523e" stroke-width="4" fill="none" stroke-linecap="round"/>${[84, 122].map(x => `<ellipse cx="${x + 1}" cy="83" rx="11" ry="7" fill="#6d5228"/><ellipse cx="${x}" cy="81" rx="10.500" ry="6.500" fill="#e0bb7c"/><path d="M${x - 6} 79Q${x} 75 ${x + 5} 78" stroke="#f8e6bd" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}
      ${tag(236, 62, 'つまみが いくつも', 126, 82, 12.5)}${tag(236, 96, 'ほそい せん', 166, 112, 12.5)}${T(248, 26, 'うらがわ', 14, '', 'middle', 700)}
      ${T(160, 222, 'ちょうせんはんとうから', 13.5)}${T(160, 239, 'やよいじだいに きた かがみ', 13)}`);
  }
})();
