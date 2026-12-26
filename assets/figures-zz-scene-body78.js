// 場面の図：からだ body78（あざの いろ・れきし・ことば）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, room, shadow, person, plant, add } = window.AHA_SCENE;
  const SK = ['#f3cfae', '#e6b58e'], R = '#c9634e', GR = '#7fae62', YE = '#ecc650', PU = '#7f79b5';
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9.]/.test(c) ? 0.6 : 1), 0);
  const ink = (d, c = INK, w = 2, f = 'none') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // なん行かの 名札
  const box = (cx, cy, ls, z = 12, o = {}) => {
    const w = o.w || Math.max(...ls.map(len)) * z + 16, lh = z + 4, h = ls.length * lh + 6;
    return `<g class="lb">${o.to ? `<path d="M${cx} ${cy}L${o.to[0]} ${o.to[1]}" stroke="${INK}" stroke-width="1.3"/><circle cx="${o.to[0]}" cy="${o.to[1]}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>` : ''}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="10" fill="${o.f || WHITE}"/>${ls.map((s, i) => T(cx, +(cy - h / 2 + 3 + lh * (i + .5) + z * .36).toFixed(1), s, z)).join('')}</g>`;
  };
  const no = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${R}"/>${ink(`M${x - 3} ${y - 3}l6 6M${x + 3} ${y - 3}l-6 6`, '#fff', 2.2)}`;
  const mark = (x, y, s, r = 0, c = ['#a9a3cf', '#7f79b5', '#5f5f9f']) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="13" ry="17" fill="${c[0]}" opacity=".5"/><ellipse cx=".5" cy="1" rx="10" ry="13.5" fill="${c[1]}" opacity=".6"/><ellipse cx="1" cy="1" rx="6" ry="8" fill="${c[2]}" opacity=".55"/></g>`;
  const REDM = ['#eda9a0', '#dd8a80', '#cf7468'], YEM = ['#f0d98a', '#e6c24e', '#cfa234'], GRM = ['#b9d09c', '#8fb46c', '#6d9450'];
  const leg = (x, y, s, more = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0H20C24 26 23 40 19 52C22 78 16 104 13 126C18 138 36 142 41 151C44 159 38 163 28 163H-12C-20 152 -15 134 -14 120C-29 92 -29 66 -21 50C-24 34 -24 18 -22 0Z" fill="${SK[0]}"/><path d="M-21 50C-29 66 -29 92 -14 120C-15 134 -20 152 -12 163H2C-6 146 -2 130 -3 116C-16 92 -18 70 -12 50C-14 34 -14 18 -12 0H-22C-24 18 -24 34 -21 50Z" fill="${SK[1]}"/>${ink('M6 40Q14 46 19 42', SK[1], 3)}${more}<path d="M-30 -30H28L27 20Q0 28 -29 20Z" fill="#4f6f8c"/><path d="M-30 -30H-17L-16 23L-29 20Z" fill="#355672"/>${ink('M-29 14Q0 22 27 14', '#7f9fb8', 2)}</g>`;
  // よこに のばした あし（つまさきは みぎ）。(x,y) は ひざの うえの はし
  const lleg = (x, y, s, more = '', rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -12C22 -15 44 -9 64 -7C68 -10 68 -20 73 -24C79 -26 81 -20 80 -12L79 5Q77 10 70 9C48 12 22 15 0 13Z" fill="${SK[0]}"/><path d="M0 4C26 6 50 4 79 1L79 5Q77 10 70 9C48 12 22 15 0 13Z" fill="${SK[1]}"/>${more}<path d="M-30 -15H4L6 15H-30Z" fill="#4f6f8c"/><path d="M-30 5H5.500L6 15H-30Z" fill="#355672"/></g>`;
  // むねから うえの 人。(0,0) は かおの まんなか、したは y=50
  const bust = (x, y, s, o = {}) => {
    const { skin = SK, hair = '#5a4334', top = '#4d5b7a', topD = '#3b4762', collar = 'west', style = 'west', beard, glass, lite, extra = '', mouth = 'M-5 10Q0 13.5 5 10' } = o;
    const H = {
      west: `<path d="M-19 0C-22 -20 -10 -27 2 -26C16 -26 22 -14 19 0C17 -6 15 -9 12 -12C4 -9 -6 -10 -12 -14C-15 -10 -18 -6 -19 0Z" fill="${hair}"/>`,
      kid: `<path d="M-20 1C-25 -19 -12 -28 1 -28S25 -19 20 1C19 -5 17 -8 14 -11C6 -8 -8 -8 -14 -11C-17 -8 -19 -5 -20 1Z" fill="${hair}"/>`,
      edo: `<path d="M-19 -1C-22 -14 -18 -20 -13 -21C-14 -15 -16 -8 -19 -1ZM19 -1C22 -14 18 -20 13 -21C14 -15 16 -8 19 -1Z" fill="${hair}"/><path d="M-5 -20Q-6 -30 0 -31Q6 -30 5 -20Q0 -18 -5 -20Z" fill="${hair}"/><path d="M-4 -26H4" stroke="#fffdf8" stroke-width="1.6"/>`,
      ebo: `<path d="M-19 -2C-20 -10 -18 -14 -15 -15H15C18 -14 20 -10 19 -2L15 -10H-15Z" fill="${hair}"/><path d="M-16 -12L-13 -38Q-2 -46 10 -40L16 -12Q0 -17 -16 -12Z" fill="#35343a"/><path d="M4 -42Q8 -42 10 -40L16 -12Q12 -14 7 -14Z" fill="#54525c"/>`,
      long: `<path d="M-20 4C-24 -20 -10 -28 0 -28S24 -20 20 4C17 -6 10 -16 0 -21C-10 -16 -17 -6 -20 4Z" fill="${hair}"/>`,
    }[style];
    const C = {
      west: `<path d="M-9 26L0 42L9 26Z" fill="${WHITE}"/><path d="M-2.500 31H2.500L3.500 42L0 46L-3.500 42Z" fill="#8a4b40"/><path d="M-10 25L0 43L-6 48L-17 28Z" fill="${topD}"/><path d="M10 25L0 43L6 48L17 28Z" fill="${topD}"/>`,
      kimono: `<path d="M-9 26L3 44L9 26Z" fill="${WHITE}"/>${ink('M-11 26L5 50M11 26L1 41', topD, 5)}`,
      kid: `<path d="M-9 26Q0 34 9 26Z" fill="${skin[1]}"/>`,
    }[collar];
    return `<g transform="translate(${x} ${y}) scale(${s})">${style === 'long' ? `<path d="M-20 -8C-26 14 -26 34 -27 50H27C26 34 26 14 20 -8Z" fill="${hair}"/>` : ''}<path d="M-33 50C-33 32 -20 26 0 25S33 32 33 50Z" fill="${top}"/>${lite ? '' : `<path d="M20 28C29 31 33 38 33 50H22Z" fill="${topD}"/>`}<path d="M-7 14H7V27Q0 33 -7 27Z" fill="${skin[1]}"/>${C}${lite ? `<ellipse cy="2" rx="21" ry="5" fill="${skin[0]}"/>` : `<ellipse cx="-18.500" cy="2" rx="3.500" ry="5" fill="${skin[0]}"/><ellipse cx="18.500" cy="2" rx="3.500" ry="5" fill="${skin[1]}"/>`}<path d="M-18 -4C-18 -17 -10 -22 0 -22S18 -17 18 -4C18 12 10 20 0 20S-18 12 -18 -4Z" fill="${skin[0]}"/>${lite ? '' : `<path d="M14 -15C17 -12 18 -8 18 -4C18 12 10 20 0 20C12 14 16 2 14 -15Z" fill="${skin[1]}" opacity=".7"/>`}${beard ? `<path d="M-17.500 2C-14 6 -8 6 0 6S14 6 17.500 2C17 16 9 24 0 24S-17 16 -17.500 2Z" fill="${beard}"/>` : ''}${lite ? '' : `<circle cx="-11" cy="6" r="3" fill="#eda9a0" opacity=".7"/><circle cx="11" cy="6" r="3" fill="#eda9a0" opacity=".7"/>`}<circle cx="-7" cy="-1" r="2" fill="${INK}"/><circle cx="7" cy="-1" r="2" fill="${INK}"/>${glass ? `<circle cx="-7" cy="-1" r="5.200" fill="none" stroke="#6b5a4c" stroke-width="1.300"/><circle cx="7" cy="-1" r="5.200" fill="none" stroke="#6b5a4c" stroke-width="1.300"/><path d="M-1.800 -1H1.800" stroke="#6b5a4c" stroke-width="1.300"/>` : ''}${ink(mouth, beard ? '#fbe3cb' : '#8a4b40', 1.6)}${H}${extra}</g>`;
  };
  const VIR = { hair: '#5f4a3a', beard: '#7a6250', glass: 1 };
  const doc = (x, y, s, o = {}) => person(x, y, s, { top: '#fbfcfa', bottom: '#6f8794', ...o }) + `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -14H7L8 -5.500H-8Z" fill="#fbfcfa"/><path d="M3 -23Q7 -22 7 -14L8 -5.500H4Z" fill="#d5dfe2"/><path d="M0 -12V-5.500" stroke="#b9c7cc" stroke-width=".8"/>${ink('M-3.500 -23.500Q-3 -17 0 -16.500Q3 -17 3.500 -23.500M0 -16.500V-14', '#4f7b9e', 1.1)}<circle cy="-13.300" r="1.400" fill="#4f7b9e"/></g>`;
  // ひふを きった ところ
  const cut = (x, y, w, more = '') => `<g transform="translate(${x} ${y})"><path d="M0 4Q${w / 2} -3 ${w} 4V84H0Z" fill="#f0dc9c"/>${[14, 40, 68, 94, 118].filter(a => a < w - 8).map((a, i) => `<ellipse cx="${a}" cy="${70 + (i % 2) * 5}" rx="11" ry="6.500" fill="#f8ebbd"/>`).join('')}<path d="M0 4Q${w / 2} -3 ${w} 4V58Q${w * .75} 65 ${w / 2} 58T0 58Z" fill="#f0c3a4"/><path d="M0 4Q${w / 2} -3 ${w} 4V13Q${w / 2} 6 0 13Z" fill="#fbe0c8"/>${more}</g>`;
  const cry = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-16 0L-4 -9L16 0L4 9Z" fill="#eb9a55"/><path d="M-16 0L16 0L4 9Z" fill="#cc7735"/><path d="M-16 0L-4 -9L1 -6.700L-9 0Z" fill="#f8c592"/></g>`;
  // ちの あかい もと（ヘム）と、いろの つぶ
  const heme = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-22" width="44" height="44" rx="12" transform="rotate(45)" fill="${R}"/><path d="M27 -5Q32 0 27 5L5 27Q0 32 -5 27L-9 23Q18 12 23 -9Z" fill="#a34a38"/><circle r="13" fill="${WHITE}"/><g class="lb">${T(0, 4.500, 'てつ', 12)}</g></g>`;
  const blob = (x, y, w, s, c, d, z = 12.5) => `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="15" fill="${d}"/><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="26" rx="13" fill="${c}"/><g class="lb">${T(x, y + 3, s, z)}</g>`;
  const GB = (x, y, w = 92) => blob(x, y, w, 'ビリベルジン', '#a9cc84', '#7fa35a'), YB = (x, y, w = 80) => blob(x, y, w, 'ビリルビン', '#f3d468', '#cfa638');
  // こうそ：いろを かえる おてつだいさん
  const enz = (x, y, s, c = '#b3a4dc', d = '#8f7fc0', hold = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 6C-32 -14 -18 -28 0 -27S32 -14 26 6C24 22 12 26 0 25S-24 22 -26 6Z" fill="${c}"/><path d="M20 -18C30 -8 28 2 26 6C24 22 12 26 0 25C16 18 24 2 20 -18Z" fill="${d}"/><ellipse cx="-12" cy="-15" rx="7" ry="4" transform="rotate(-30 -12 -15)" fill="${WHITE}" opacity=".5"/><circle cx="-8" cy="-2" r="2.500" fill="${INK}"/><circle cx="8" cy="-2" r="2.500" fill="${INK}"/><circle cx="-14" cy="5" r="3" fill="#e3aab2"/><circle cx="14" cy="5" r="3" fill="#e3aab2"/>${ink('M-5 6Q0 11 5 6', INK, 2)}${hold}</g>`;
  const scope = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0Q-24 -8 -14 -8H20Q26 -8 26 0Z" fill="#46535b"/><path d="M8 -8C26 -20 28 -48 6 -58L2 -50C16 -42 14 -24 0 -14V-8Z" fill="#6f7f88"/><path d="M-22 -24H10V-19H-22Z" fill="#46535b"/><g transform="rotate(-18 -4 -46)"><rect x="-10" y="-76" width="12" height="40" rx="2" fill="#d9b25c"/><rect x="-1" y="-76" width="3" height="40" fill="#b08a3a"/><rect x="-12" y="-82" width="16" height="7" rx="2" fill="#46535b"/><rect x="-7" y="-37" width="7" height="9" fill="#b08a3a"/></g></g>`;
  const ice = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -4L-1 -10L12 -4L1 2Z" fill="#eef8fb"/><path d="M-12 -4L1 2V15L-12 8Z" fill="#a9d3e4"/><path d="M12 -4L1 2V15L12 8Z" fill="#7fb6cf"/></g>`;
  const pack = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-28 12C-32 -4 -22 -16 -8 -15C0 -20 16 -18 22 -11C32 -6 32 6 28 12Q0 20 -28 12Z" fill="#f0c566"/><path d="M-28 12C-14 6 14 6 28 12Q0 20 -28 12Z" fill="#cf9f3f"/><path d="M-12 -14C-16 -4 -4 2 6 -2S20 -8 16 -14Q4 -19 -8 -15Z" fill="#cfe8f1"/><path d="M-6 -12l7 -3l5 5l-7 4zM6 -13l6 -1l2 5l-6 1z" fill="#8fc0d6"/>${ink('M-22 2Q-20 8 -14 9M23 0Q22 6 17 8', '#cf9f3f', 2)}</g>`;
  const clock = (x, y, r, m = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7b9e"/><circle cx="${x}" cy="${y}" r="${r * .82}" fill="${WHITE}"/>${m ? `<path d="M${x} ${y}V${y - r * .78}A${r * .78} ${r * .78} 0 0 1 ${x + r * .78} ${y}Z" fill="#f2b36f"/>` : ''}${ink(`M${x} ${y - r * .58}V${y}H${x + r * (m ? .58 : .4)}`, INK, 2)}`;
  const flask = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -46H8V-22C22 -18 28 -8 28 4A28 26 0 0 1 -28 4C-28 -8 -22 -18 -8 -22Z" fill="#eef6f6"/><path d="M-26.500 -2H26.500A25 23 0 0 1 -26.500 -2Z" fill="${c}" transform="translate(0 2)"/><path d="M-25 2A25.500 24 0 0 0 25 2Q0 8 -25 2Z" fill="${c}"/><path d="M25 2A25.500 24 0 0 1 2 26Q18 18 18 4Z" fill="${d}"/><rect x="-10" y="-49" width="20" height="5" rx="2" fill="#a9bcc4"/>${ink('M-20 -8Q-17 -14 -11 -16', '#fff', 3)}</g>`;
  const bottle = (x, y, c, d) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-92" width="26" height="14" rx="4" fill="#a8764c"/><rect x="5" y="-92" width="8" height="14" rx="3" fill="#8a5d3a"/><path d="M-14 -79H14V-70C28 -66 32 -60 32 -50V-6Q32 0 26 0H-26Q-32 0 -32 -6V-50C-32 -60 -28 -66 -14 -70Z" fill="#eaf4f4"/><path d="M-28 -46H28V-7Q28 -4 25 -4H-25Q-28 -4 -28 -7Z" fill="${c}"/><path d="M18 -46H28V-7Q28 -4 25 -4H14Q18 -20 18 -46Z" fill="${d}"/><ellipse cy="-46" rx="28" ry="4" fill="${WHITE}" opacity=".45"/></g>`;

  // ---------- おいしゃさんに みて もらう とき ----------
  const card = (cx, pic, a, b) => `<rect x="${cx - 48}" y="12" width="98" height="110" rx="9" fill="#2a2924" opacity=".12"/><rect x="${cx - 49}" y="10" width="98" height="110" rx="9" fill="${WHITE}"/><rect x="${cx - 43}" y="16" width="86" height="60" rx="6" fill="#cfe2dc"/>${pic}<g class="lb">${T(cx, 93, a, 12.5)}${T(cx, 110, b, 12.5)}</g>`;
  add('bz-doctor', '320 250', 'おいしゃさんに みて もらう とき：ぶつけて いないのに あざが できた。ひどく はれて いたい。2しゅうかん たっても きえない', `${room(250, 210, '#b7d3cd', '#d3b68d')}
    ${card(55, `${lleg(34, 52, .62, mark(34, -2, .55, 80))}<g class="lb">${T(80, 38, '？', 20, R, 'middle', 700)}</g>`, 'ぶつけて', 'いないのに')}
    ${card(160, `${lleg(139, 52, .62, `<path d="M12 -11C18 -28 46 -28 54 -8L52 8C40 16 22 16 12 11Z" fill="#ec9f8a"/><path d="M12 5C26 9 42 8 53 2L52 8C40 16 22 16 12 11Z" fill="#d57f6b"/>${mark(33, -6, .6, 80)}`)}${ink('M150 30L146 24M161 27V20M172 30L177 24', R, 2.8)}`, 'ひどく はれて', 'いたい')}
    ${card(265, `<rect x="232" y="24" width="40" height="42" rx="3" fill="${WHITE}"/><path d="M232 34V27Q232 24 235 24H269Q272 24 272 27V34Z" fill="${R}"/>${[0, 1].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => ink(`M${235.500 + c * 5} ${43 + r * 11}l2.600 4`, '#7f939c', 1.600)).join('')).join('')}<circle cx="290" cy="46" r="14" fill="${SK[0]}"/>${mark(290, 46, .6, 80)}`, '2しゅうかん', 'きえない')}
    <rect x="16" y="150" width="70" height="46" rx="4" fill="${WHITE}"/><path d="M46 159h10v9h9v10h-9v9h-10v-9h-9v-10h9z" fill="#5f9f7f"/>
    ${shadow(134, 238, 24)}${shadow(192, 238, 22)}<path d="M175 216H209V222H175Z" fill="#6a98bd"/><path d="M178 222V238M206 222V238" stroke="#6f7f88" stroke-width="3"/>
    ${doc(134, 238, 2.1, { hair: '#3f3a36' })}${person(192, 238, 1.62, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${box(264, 170, ['おいしゃさんに', 'みて もらう'], 12)}`);

  // ---------- もうこはん ----------
  const cell = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-10 0Q-4 -5 0 -4T10 0Q4 4 0 4T-10 0Z" fill="#54789c"/><circle cx="-2" r="1.200" fill="#2f4560"/><circle cx="2" cy=".5" r="1.200" fill="#2f4560"/></g>`;
  add('bz-mongolian', '320 290', 'ひだり：ぶつけた あざは、ひふの したに ちが たまった もの。いたくて、すぐ いろが かわる。みぎ：もうこはんは、ひふの ふかい ところに メラニンを もつ さいぼうが いる もの。いたくなく、なんかげつも かけて うすく なる', `${bg(290, '#f1dcc4')}<path d="M160 0H320V290H160Z" fill="#cfe0e4"/><rect x="0" y="108" width="160" height="182" fill="#dcbd94"/><rect x="160" y="108" width="160" height="182" fill="#a9c6cf"/>
    ${tag(80, 18, 'ぶつけた あざ', null, null, 13)}${tag(240, 18, 'もうこはん', null, null, 13)}
    ${shadow(80, 98, 58, 6)}${lleg(46, 78, 1.05, mark(36, -3, .75, 82))}${ink('M76 56L72 49M86 54V46M96 56L101 49', R, 3)}
    <ellipse cx="240" cy="101" rx="66" ry="9" fill="#fbf1d9"/>
    <path d="M206 98C198 98 196 90 204 88L226 86L224 98Z" fill="${SK[1]}"/><path d="M212 66C190 62 190 96 210 96H236V62C226 60 218 62 212 66Z" fill="${WHITE}"/><path d="M196 86C200 94 206 96 210 96H236V88Q214 94 196 86Z" fill="#cfdbe0"/><path d="M222 63C240 56 260 54 272 60L274 88C258 94 238 94 226 90C230 80 228 70 222 63Z" fill="${SK[0]}"/><path d="M226 88C240 90 258 88 274 82V88C258 94 238 94 226 90Z" fill="${SK[1]}"/><ellipse cx="237" cy="68" rx="8.500" ry="6" transform="rotate(-12 237 68)" fill="#6f8fb5" opacity=".75"/><path d="M264 76L268 98H258L254 78Z" fill="${SK[1]}"/><circle cx="280" cy="60" r="18" fill="${SK[0]}"/><path d="M262 60C260 44 272 38 284 42C290 44 294 48 296 52C286 50 276 50 272 58C270 62 264 64 262 60Z" fill="#6b4a35"/><circle cx="288" cy="60" r="2" fill="${INK}"/><circle cx="284" cy="67" r="3" fill="#eda9a0"/>${ink('M290 68Q293 69 295 66', '#8a4b40', 1.6)}
    ${cut(14, 122, 132, `<path d="M20 48C34 28 98 28 114 48C108 62 28 64 20 48Z" fill="#c9634e" opacity=".9"/><path d="M36 50C50 56 88 56 104 48C94 60 44 62 36 50Z" fill="#a34a38"/><path d="M0 38Q20 34 38 40M132 38Q112 34 98 40" stroke="#b8503c" stroke-width="5" fill="none"/>`)}
    ${cut(174, 122, 132, [[18, 42, 10], [38, 50, -8], [44, 36, 12], [62, 45, 0], [84, 38, -10], [86, 52, 8], [106, 46, -6], [120, 36, 10]].map(a => cell(...a)).join(''))}
    ${box(80, 222, ['ちが たまる'], 12)}${box(240, 222, ['メラニンを もつ さいぼう'], 11.5)}
    ${T(80, 252, 'いたい', 13)}${T(80, 273, 'すぐ いろが かわる', 13)}${T(240, 248, 'いたくない', 13)}${T(240, 264, 'なんかげつも', 12.5)}${T(240, 280, 'かけて うすく', 12.5)}`);

  // ---------- みてみよう ----------
  add('bz-look', '320 252', 'すねの あざを まいにち おなじ あかるさの ところで みる。まんなかと ふちの どちらから みどりや きいろに なるか くらべる。あざは おさない', `${room(252, 204, '#f1dfc6', '#cfa97c')}
    <rect x="8" y="16" width="46" height="74" rx="3" fill="${WHITE}"/><rect x="12" y="20" width="38" height="66" fill="#bfe0ea"/><circle cx="38" cy="36" r="9" fill="#f2cf6b"/><path d="M31 20V86M12 54H50" stroke="${WHITE}" stroke-width="3"/><path d="M12 90H54L128 204H40Z" fill="#fff3bf" opacity=".6"/>
    ${shadow(88, 216, 44, 6)}${leg(78, 52, 1, mark(10, 80, .95))}
    <path d="M104 109L150 74M110 158L176 178" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 4"/><path d="M106 152L126 176" stroke="#8a5d3a" stroke-width="8" stroke-linecap="round"/><circle cx="89" cy="133" r="25" fill="#e8f5f7" opacity=".3"/><circle cx="89" cy="133" r="25" fill="none" stroke="#5f6b73" stroke-width="4.500"/>
    <circle cx="224" cy="110" r="74" fill="#5f6b73"/><circle cx="224" cy="110" r="69" fill="${SK[0]}"/><path d="M270 59A69 69 0 0 1 176 159Q270 158 270 59Z" fill="${SK[1]}" opacity=".45"/>
    <ellipse cx="222" cy="106" rx="50" ry="40" fill="#a9a3cf" opacity=".6"/><ellipse cx="222" cy="106" rx="39" ry="30" fill="#7f79b5" opacity=".75"/><ellipse cx="222" cy="106" rx="22" ry="16" fill="#5f5f9f" opacity=".7"/>
    ${tag(184, 62, 'まんなか？', 222, 106, 12.5)}${tag(284, 158, 'ふち？', 263, 122, 12.5)}
    ${tag(66, 236, 'おなじ あかるさ')}${no(202, 236)}${T(215, 240.500, 'あざは おさない', 13, '', 'start')}`);

  // ---------- なぞに とりくんだ ひとたち ----------
  const rows = [
    ['1847', [VIR], ['ウィルヒョウ'], 'オレンジ', '#e09d62'],
    ['1863', [{ hair: '#3f3328', top: '#6b5a4c', topD: '#54463b', beard: '' }], ['シュテーデラー'], 'きいろ', YE],
    ['1911', [{ hair: '#3f3328', glass: 1, top: '#5a5f70', topD: '#444959' }], ['フィッシャー'], 'ちの もと', '#e08a78'],
    ['1965', [{ hair: '#6b5a48', top: '#5f8a70', topD: '#476e57' }, { hair: '#4a3b30', glass: 1, top: '#8a7a69', topD: '#6d5f50' }], ['シングルトン', 'ラスター'], 'みどり', '#a3c97e'],
    ['1968', [{ hair: '#8a6a45', top: '#4f7b9e', topD: '#3b607e' }, { hair: '#4a3b30', top: '#a3685a', topD: '#844f43' }, { hair: '#6b5a48', glass: 1, top: '#7a5a6a', topD: '#5f4452' }], ['テンフネン', 'マーバー', 'シュミット'], 'こうそ', '#c3b6e6'],
  ];
  add('bzh-people', '320 300', 'あざの いろの なぞに とりくんだ ひとたち。1847ねん ウィルヒョウ、1863ねん シュテーデラー、1911ねん フィッシャー、1965ねん シングルトンと ラスター、1968ねん テンフネンと マーバーと シュミット', `${bg(300, '#c5d3c4')}${rows.map(([y, ps, ns, k, c], i) => {
    const t = i * 60;
    return `${i % 2 ? `<rect y="${t}" width="320" height="60" fill="#b7c8b7"/>` : ''}<rect y="${t + 54}" width="320" height="6" fill="#a8764c"/>${T(28, t + 35, y, 16, '', 'middle', 700)}${ps.map((p, j) => { const x = 74 + j * 44; return `<rect x="${x - 20}" y="${t + 5}" width="40" height="49" rx="2" fill="#8a5d3a"/><rect x="${x - 17}" y="${t + 8}" width="34" height="43" fill="#eadfc6"/>${bust(x, t + 27.5, .47, { ...p, lite: 1 })}`; }).join('')}${T(ps.length === 3 ? 186 : ps.length === 2 ? 146 : 104, t + (ns.length === 3 ? 18 : ns.length === 2 ? 25 : 33), ns[0], ns[2] ? 11.5 : 12, '', 'start')}${ns[1] ? T(ps.length === 3 ? 186 : 146, t + (ns.length === 3 ? 33 : 42), ns[1], ns[2] ? 11.5 : 12, '', 'start') : ''}${ns[2] ? T(186, t + 48, ns[2], 11.5, '', 'start') : ''}<rect x="250" y="${t + 17}" width="62" height="24" rx="12" fill="${c}"/>${T(281, t + 33.500, k, 12)}${i < 4 ? `<path d="M276 ${t + 46}h10l-5 7z" fill="${WHITE}" transform="translate(0 2)"/>` : ''}`;
  }).join('')}`);

  // ---------- ウィルヒョウの ざっし ----------
  add('bzh-virchow', '320 230', '1847ねん、ドイツの いしゃ ウィルヒョウが、じぶんで はじめた いがくの ざっしの だい1かんに「びょうきで できる しきそ」と いう ろんぶんを かいた', `${bg(230, '#c9b795')}
    <rect x="16" y="54" width="54" height="80" rx="3" fill="#8a5d3a"/><rect x="20" y="58" width="46" height="72" fill="#cfe0e4"/><path d="M43 58V130M20 92H66" stroke="#8a5d3a" stroke-width="3"/><path d="M20 130V116L32 104L44 114L54 100L66 112V130Z" fill="#a5b7a0"/>
    ${bust(106, 118, 1.25, VIR)}<rect y="178" width="320" height="52" fill="#8a5d3a"/><rect y="178" width="320" height="6" fill="#b0835a"/>
    ${scope(34, 192, .8)}
    <path d="M182 44H286Q294 44 294 52V192H190Q182 192 182 184Z" fill="#5f3f2a"/><path d="M190 184H290V190H190Z" fill="#fbf1d9"/><path d="M184 40H290V184H184Q178 184 178 178V46Q178 40 184 40Z" fill="#9c5a46"/><path d="M178 46Q178 40 184 40H192V184H184Q178 184 178 178Z" fill="#7d4334"/><path d="M200 50H282V174H200Z" fill="none" stroke="#e0b878" stroke-width="1.500"/>
    <rect x="203" y="62" width="76" height="24" rx="3" fill="#fbf1d9"/>${T(241, 79, 'だい1かん', 13)}${cry(224, 112, .7, 10)}${cry(254, 122, .7, -20)}${cry(234, 138, .6, 30)}
    <path d="M98 196L140 188L166 200L122 212Z" fill="${WHITE}"/><path d="M112 197l28 -5M118 201l28 -5M124 205l22 -4" stroke="#b9ab95" stroke-width="1.500"/><path d="M150 196L172 166Q180 158 182 160Q180 170 172 176Z" fill="#eef4f4"/><path d="M150 196L172 170" stroke="#8fa3ad" stroke-width="1.300"/>
    ${tag(106, 20, '1847ねん', null, null, 13.5)}${tag(106, 46, 'ウィルヒョウ', null, null, 12)}${tag(236, 20, 'じぶんの いがくの ざっし', null, null, 11.5)}${tag(222, 212, '「びょうきで できる しきそ」', null, null, 12)}`);

  // ---------- ふるい しゅっけつの あと ----------
  add('bzh-extravasation', '320 256', 'ふるい しゅっけつの あと。くだの そとに もれて じかんが たった ちの なかに、オレンジや きいろの しきそが できる。ウィルヒョウは、ちの あかい しきそが こわれて できたと かんがえた', `${bg(256, '#cfdcd4')}<rect y="138" width="320" height="118" fill="#b3c6bc"/>
    ${shadow(76, 127, 64, 6)}${shadow(244, 127, 64, 6)}
    ${cut(14, 40, 124, `<path d="M16 36C28 20 96 20 108 36C102 52 24 54 16 36Z" fill="${R}"/><path d="M28 40C46 46 84 46 100 38C90 50 38 52 28 40Z" fill="#a34a38"/><path d="M0 32Q16 28 32 34M124 32Q108 28 92 34" stroke="#b8503c" stroke-width="5.500" fill="none"/>`)}
    ${cut(182, 40, 124, `<path d="M16 36C28 20 96 20 108 36C102 52 24 54 16 36Z" fill="#edcf6a"/><path d="M28 40C46 46 84 46 100 38C90 50 38 52 28 40Z" fill="#d6ad45"/><path d="M0 32Q18 28 36 33H88Q106 28 124 32" stroke="#b8503c" stroke-width="5.500" fill="none" opacity="0"/>${cry(42, 34, .62, 12)}${cry(64, 39, .62, -20)}${cry(84, 33, .55, 25)}`)}
    ${arrow(178, 84, 90, 24)}${box(160, 58, ['じかん'], 12, { w: 50 })}
    ${tag(76, 20, 'もれた ばかりの ち', null, null, 12)}${tag(244, 20, 'ふるい ちの あと', null, null, 12)}
    ${bust(58, 196, 1.2, VIR)}<path d="M106 188L92 196L108 202Z" fill="${WHITE}"/>${box(208, 192, ['ちの あかい しきそが', 'こわれて、オレンジや', 'きいろに なる？'], 13, { w: 206 })}${tag(268, 238, 'ウィルヒョウ', null, null, 11.5)}`);

  // ---------- けんびきょうで みた ヘマトイジン ----------
  add('bzh-crystal', '320 236', 'けんびきょうで みた ヘマトイジン。オレンジいろの ひしがたの いたのような けっしょう', `${bg(236, '#8fa9ad')}<rect y="176" width="320" height="60" fill="#a8764c"/><rect y="176" width="320" height="5" fill="#c9996c"/>
    ${shadow(276, 202, 34, 5)}${scope(274, 202, 1.05)}<path d="M176 70L250 118L176 158Z" fill="#fff3d0" opacity=".45"/>
    <circle cx="106" cy="108" r="96" fill="#46535b"/><circle cx="106" cy="108" r="89" fill="#fbeccb"/><path d="M165 42A89 89 0 0 1 48 176Q164 168 165 42Z" fill="#f0d9a6"/>
    <path d="M40 90C50 60 90 44 120 52C160 58 180 100 162 134C140 166 76 168 54 142C44 128 36 108 40 90Z" fill="#f2cf8a" opacity=".6"/>
    ${cry(78, 70, 1.55, 12)}${cry(136, 78, 1.35, -28)}${cry(100, 114, 1.75, 38)}${cry(152, 122, 1.1, 8)}${cry(58, 118, 1.05, -42)}${cry(112, 158, 1.05, -8)}
    ${box(256, 36, ['ヘマトイジン'], 14)}${box(258, 76, ['オレンジいろの', 'ひしがたの いた'], 11.5, { to: [160, 121] })}
    ${tag(222, 220, 'ふるい ちの あとに できる', null, null, 12)}`);

  // ---------- おなじ もの？ ----------
  const dish = (x, y, c) => `<ellipse cx="${x}" cy="${y + 6}" rx="56" ry="25" fill="#2a2924" opacity=".16"/><ellipse cx="${x}" cy="${y + 3}" rx="54" ry="24" fill="#8fb0bb"/><ellipse cx="${x}" cy="${y}" rx="54" ry="23" fill="#dcecef"/><ellipse cx="${x}" cy="${y + 1}" rx="47" ry="18" fill="${c}"/>`;
  add('bzh-debate', '320 240', 'ひだりは たんじゅうの しきそから とった けっしょう、みぎは ふるい ちの あとの けっしょう。みための かたちは にて いるが、おなじ ものかどうか ぎろんに なった', `${bg(240, '#d8cbb0')}<rect y="104" width="320" height="136" fill="#a8825c"/><rect y="104" width="320" height="6" fill="#c49e74"/>
    ${flask(76, 84, .82, '#c9b544', '#a3913a')}
    <path d="M216 108L208 66H276L268 108Z" fill="#e6edec"/><path d="M212 82H272L268 108H216Z" fill="#a85a40"/><path d="M256 82H272L268 108H254Z" fill="#854330"/><ellipse cx="242" cy="66" rx="34" ry="5" fill="#f6faf9"/>
    ${arrow(76, 124, 180, 10, WHITE, 6)}${arrow(242, 124, 180, 10, WHITE, 6)}
    ${dish(76, 152, '#f4ecd2')}${dish(242, 152, '#f4ecd2')}${cry(58, 149, .9, 10)}${cry(94, 156, .8, -20)}${cry(224, 150, .9, -12)}${cry(260, 155, .8, 22)}
    <circle cx="159" cy="152" r="21" fill="${WHITE}"/>${T(163, 158.500, '＝？', 17, R, 'middle', 700)}
    ${tag(76, 20, 'たんじゅうから', null, null, 12.5)}${tag(242, 20, 'ふるい ちの あとから', null, null, 12.5)}
    ${box(160, 206, ['みためは にて いても、おなじ ものとは かぎらない', '（1859ねん ブリュッケの ほうこく）'], 11.5)}`);

  // ---------- なまえ ----------
  add('bzh-names', '320 236', 'たんじゅうの しきそには、きいろっぽい かたちと、みどりの かたちが ある。1863ねん、きいろい ほうが「ビリルビン」と なづけられた。みどりは のちの「ビリベルジン」', `${bg(236, '#b9cbd0')}<rect y="0" width="320" height="34" fill="#a8bdc3"/><rect y="170" width="320" height="66" fill="#8a6a4c"/><rect y="170" width="320" height="6" fill="#b08d68"/>
    <rect x="142" y="162" width="36" height="8" fill="#5f6b73"/><path d="M147 162L140 112M173 162L180 112" stroke="#5f6b73" stroke-width="3"/>${flask(160, 96, .95, '#b9b24a', '#96903a')}
    ${arrow(108, 134, 238, 20, WHITE, 6)}${arrow(212, 134, 122, 20, WHITE, 6)}
    ${shadow(60, 176, 36, 5)}${shadow(260, 176, 36, 5)}${bottle(60, 176, '#f0cc55', '#cfa638')}${bottle(260, 176, '#96c070', '#739c50')}
    ${T(60, 156, 'きいろ', 13)}${T(260, 156, 'みどり', 13)}${tag(160, 28, 'たんじゅう', 160, 102, 13)}
    ${box(68, 209, ['1863ねん', '「ビリルビン」'], 13)}${box(252, 209, ['のちの', '「ビリベルジン」'], 13)}`);

  // ---------- フィッシャー ----------
  add('bzh-fischer', '320 220', '1911ねん、フィッシャーは、ビリルビンは ちの あかい いろの もと ヘムが こわれて できた ものだ、と いう かんがえを ささえた', `${bg(220, '#dccbaa')}<rect y="196" width="320" height="24" fill="#a8825c"/>
    <rect x="86" y="14" width="224" height="150" rx="4" fill="#8a5d3a"/><rect x="93" y="21" width="210" height="136" fill="#4c6e60"/><path d="M93 21H303L240 157H93Z" fill="#567a6b"/><rect x="92" y="160" width="212" height="7" fill="#b0835a"/><path d="M250 158h16v3h-16zM272 158h12v3h-12z" fill="${WHITE}"/>
    ${heme(144, 78, .86)}${arrow(208, 78, 90, 24, '#f0b27a')}${T(192, 58, 'こわれる', 12.5, WHITE)}${YB(254, 78, 82)}
    ${T(166, 128, 'ヘム', 13.5, WHITE)}${T(166, 146, '（ちの あかい もと）', 12, WHITE)}
    <path d="M70 158L100 118" stroke="#5a5f70" stroke-width="15" stroke-linecap="round"/><circle cx="103" cy="113" r="7" fill="${SK[0]}"/><path d="M103 113L112 100" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${bust(48, 138, 1.35, { hair: '#3f3328', glass: 1, top: '#5a5f70', topD: '#444959' })}<path d="M3 204H94V220H3Z" fill="#a8825c"/>
    ${box(43, 28, ['1911ねん'], 13)}${box(44, 56, ['フィッシャー'], 11.5, { w: 78 })}`);

  // ---------- みどりを きいろに かえる こうそ ----------
  const mor = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0C-40 -8 -34 -30 -10 -31C6 -36 30 -30 34 -14C36 -6 30 0 22 0Z" fill="#c98f5c"/><path d="M-12 -31C0 -34 6 -32 10 -30C12 -20 10 -8 6 0H-14C-18 -10 -18 -22 -12 -31Z" fill="#fbeedb"/><path d="M-30 0C-34 -3 -35 -7 -35 -10C-20 -2 14 -2 34 -10C34 -4 30 0 22 0Z" fill="#8a5d3a" opacity=".35"/><ellipse cx="14" cy="-29" rx="5" ry="6" transform="rotate(-30 14 -29)" fill="#a8764c"/><circle cx="23" cy="-19" r="2.400" fill="${INK}"/><circle cx="33" cy="-13" r="1.800" fill="#a35f55"/>${ink('M-20 0h6M12 0h6M22 0h4', '#e59f9b', 3)}</g>`;
  add('bzh-reductase', '320 240', '1965ねん、シングルトンと ラスターが モルモットの かんぞうで しらべた こうそ。みどりの ビリベルジンを きいろの ビリルビンに かえる', `${bg(240, '#dfe3cd')}<rect y="196" width="320" height="44" fill="#b9c49a"/>
    <path d="M12 74C10 34 60 22 120 28C190 18 300 26 310 60C314 96 270 130 214 142C176 152 160 170 110 172C40 172 14 130 12 74Z" fill="#b56a58"/><path d="M310 60C314 96 270 130 214 142C176 152 160 170 110 172C70 172 44 160 30 140C90 160 150 150 200 128C250 110 296 96 310 60Z" fill="#94503f"/><path d="M34 58C46 44 76 38 104 40" stroke="#d6937f" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${GB(64, 98)}${arrow(134, 98, 90, 14, '#fbe3cb', 6)}${enz(164, 92, .95)}${arrow(212, 98, 90, 14, '#fbe3cb', 6)}${YB(258, 98, 84)}
    ${T(64, 74, 'みどり', 13, WHITE)}${T(258, 74, 'きいろ', 13, WHITE)}
    ${tag(160, 142, 'ビリベルジン かんげん こうそ', null, null, 12)}
    ${shadow(58, 226, 36, 4)}${mor(58, 226, 1.05)}${box(206, 211, ['1965ねん', 'モルモットの かんぞう'], 13)}${tag(262, 20, 'かんぞう', 256, 44, 12)}`);

  // ---------- ヘムオキシゲナーゼ ----------
  const sci = `<g transform="translate(-30 2) rotate(-90)"><path d="M-3 0L5 -22M3 0L-5 -22" stroke="#dfe6e8" stroke-width="4" stroke-linecap="round"/><circle cx="-5" cy="5" r="4.500" fill="none" stroke="#e5b844" stroke-width="3"/><circle cx="5" cy="5" r="4.500" fill="none" stroke="#e5b844" stroke-width="3"/></g>`;
  add('bzh-heme-oxygenase', '320 270', '1968ねんに みつかった ヘムオキシゲナーゼ。ヘムを こわして、みどりの ビリベルジンと いっさんかたんそを おなじ かずずつ だす。ビリベルジンは すぐ きいろの ビリルビンに かわる', `${bg(270, '#f0c3a4')}<rect width="320" height="36" fill="#fbe0c8"/><path d="M0 32Q40 40 80 34T160 34T240 34T320 34V44Q280 48 240 43T160 44T80 43T0 44Z" fill="#e6ab88"/><path d="M0 218Q60 206 130 216T320 210V270H0Z" fill="#edd48e"/><ellipse cx="40" cy="248" rx="26" ry="12" fill="#f6e6b0"/><ellipse cx="284" cy="246" rx="26" ry="12" fill="#f6e6b0"/>
    ${T(160, 24, '1968ねん：あか → みどり → きいろ', 14)}
    ${heme(44, 96)}${tag(40, 153, 'ヘム', null, null, 12.500)}${enz(124, 96, .95, undefined, undefined, sci)}
    ${arrow(186, 82, 70, 18, WHITE, 6)}${arrow(186, 116, 125, 18, WHITE, 6)}
    ${GB(248, 72, 96)}
    <circle cx="206" cy="134" r="9" fill="#8a8f94"/><circle cx="220" cy="134" r="10" fill="#c7cdd0"/><circle cx="217" cy="131" r="3" fill="${WHITE}" opacity=".7"/>${box(270, 134, ['いっさん', 'かたんそ'], 11.5)}
    ${box(252, 103, ['おなじ かずずつ'], 11.5, { f: '#fbe9c0' })}
    ${tag(130, 153, 'ヘムオキシゲナーゼ', null, null, 12)}
    <path d="M304 74Q318 130 304 176Q296 194 262 196" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M252 196L265 188V204Z" fill="${WHITE}"/>${YB(204, 196, 84)}${tag(246, 168, 'すぐ かわる', null, null, 12)}
    ${tag(160, 246, 'テンフネン、マーバー、シュミット', null, null, 12)}`);

  // ---------- むかしの きょうかしょ ----------
  const chart = (x, nm, c, rs) => `<path d="M${x + 4} 46H${x + 146}V190H${x + 4}Z" fill="#2a2924" opacity=".15"/><path d="M${x} 40H${x + 142}V184H${x}Z" fill="${c}"/><path d="M${x + 6} 44H${x + 137}V179H${x + 6}Z" fill="#e9dcc0"/><path d="M${x + 6} 44H${x + 134}V176H${x + 6}Z" fill="#fdf7e6"/><path d="M${x + 6} 44H${x + 16}V176H${x + 6}Z" fill="#eadfc6"/>${rs.map(([d, m], i) => `<rect x="${x + 24}" y="${50 + i * 31}" width="44" height="27" rx="5" fill="${SK[0]}"/>${mark(x + 46, 63.500 + i * 31, .68, 90, m)}${T(x + 76, 68 + i * 31, `${d}にちめ`, 13, '', 'start')}`).join('')}${tag(x + 71, 22, nm, null, null, 12.500)}`;
  const PM = undefined;
  add('bzh-old-chart', '320 236', 'むかしの きょうかしょには、あざの いろが ひにちごとに きまった じゅんに かわる ひょうが のって いた。でも きょうかしょ どうしで、いろの じゅんばんも ひにちも そろって いなかった', `${bg(236, '#b58d64')}<path d="M0 60H320M0 124H320M0 196H320" stroke="#a37c55" stroke-width="2"/>
    ${chart(10, 'きょうかしょ あ', '#4f7b9e', [[1, REDM], [3, PM], [6, GRM], [9, YEM]])}${chart(168, 'きょうかしょ い', '#a35a48', [[1, REDM], [2, GRM], [5, PM], [7, YEM]])}
    ${box(160, 212, ['じゅんばんも ひにちも そろって いない', '（えは たとえ）'], 12.5)}`);

  // ---------- きいろは 18じかんより ふるい ----------
  const photo = (x, y, r, m) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-19" width="36" height="42" fill="#2a2924" opacity=".15"/><rect x="-18" y="-21" width="36" height="42" fill="${WHITE}"/><rect x="-15" y="-18" width="30" height="29" fill="${SK[0]}"/>${mark(0, -3.500, .62, 80, m)}</g>`;
  add('bzh-yellow-18h', '320 230', '1991ねん、89にんの あざの しゃしん 369まいを しらべて、はっきり いえたのは「きいろい あざは 18じかんより ふるい」と いう ことだけ', `${bg(230, '#7f9a8e')}<rect y="186" width="320" height="44" fill="#6d877b"/>
    <rect x="10" y="34" width="138" height="146" rx="4" fill="#a8764c"/><rect x="16" y="40" width="126" height="134" fill="#d9b98a"/>
    ${photo(38, 72, -4, PM)}${photo(79, 70, 3, YEM)}${photo(120, 73, -2, GRM)}${photo(38, 124, 4, REDM)}${photo(79, 126, -3, YEM)}${photo(120, 123, 3, PM)}
    ${box(79, 164, ['しゃしん 369まい', '（89にん）'], 12)}
    ${arrow(172, 98, 90, 14, WHITE, 7)}
    <circle cx="238" cy="96" r="62" fill="#fbf1d9"/><circle cx="228" cy="96" r="44" fill="${SK[0]}"/><path d="M262 68A44 44 0 0 1 202 131Q262 128 262 68Z" fill="${SK[1]}" opacity=".6"/>${mark(226, 96, 1.55, 85, YEM)}${clock(286, 56, 19)}
    ${tag(79, 18, '1991ねん', null, null, 13)}${box(238, 152, ['きいろ なら', '18じかんより ふるい'], 13)}${tag(160, 208, 'はっきり いえたのは これだけ', null, null, 13.5)}`);

  // ---------- あてられた わりあい ----------
  const bar = (x, v, c, d) => { const h = +(v * 2.6).toFixed(2), y = +(184 - h).toFixed(2); return `<rect x="${x}" y="${y}" width="36" height="${h}" fill="${c}"/><rect x="${x + 27}" y="${y}" width="9" height="${h}" fill="${d}"/>${T(x + 18, +(y - 7).toFixed(1), v, 16, '', 'middle', 700)}`; };
  add('bzh-accuracy', '320 240', '2003ねんの けんきゅう。あざが できてからの じかんを 24じかんの はばで あてられた わりあいは、こどもの きゅうきゅうの いしゃで 47.6パーセント、ほかの いしゃで 29.4パーセント、けんしゅうちゅうの いしゃで 36.8パーセント', `${bg(240, '#bcd4d6')}<rect y="184" width="320" height="56" fill="#d8c19a"/><rect y="182" width="320" height="4" fill="${WHITE}"/>
    ${T(160, 25, '24じかんの はばで あたった（100のうち）', 13.5)}
    ${bar(12, 47.6, PU, '#625c98')}${bar(118, 29.4, PU, '#625c98')}${bar(222, 36.8, PU, '#625c98')}
    ${doc(76, 184, 1.62, { hair: '#6b4a35', long: true })}<g transform="translate(94 184)"><circle cx="-5" cy="-23" r="3" fill="#a8764c"/><circle cx="5" cy="-23" r="3" fill="#a8764c"/><ellipse cy="-6" rx="8" ry="7.500" fill="#b98757"/><circle cy="-17" r="7.500" fill="#b98757"/><ellipse cy="-15" rx="3.500" ry="2.600" fill="#f0d9b8"/><circle cx="-3" cy="-18.500" r="1" fill="${INK}"/><circle cx="3" cy="-18.500" r="1" fill="${INK}"/></g>
    ${doc(180, 184, 1.62, { hair: '#7a7470' })}${doc(285, 184, 1.62, { hair: '#3f3a36' })}<path d="M294 156l12 -3l3 17l-12 3z" fill="#e5b844"/><path d="M297 160l7 -1.700M298 164l7 -1.700" stroke="#a8764c" stroke-width="1.300"/>
    ${T(56, 205, 'こどもの', 13)}${T(56, 223, 'きゅうきゅう', 13)}${T(160, 214, 'ほかの いしゃ', 13)}${T(264, 214, 'けんしゅうちゅう', 12.5)}`);

  // ---------- ヒルの びん ----------
  const hiru = d => `${ink(d, '#4a4038', 8)}${ink(d, '#75665a', 2.5)}`;
  add('bzh-leech', '320 236', '1900ねんだいに はいっても しばらく、アメリカの さかばや とこやに ヒルの はいった びんが おいて あり、はれたり くろく なったり した めの てあてに つかわれた', `${bg(236, '#d3b98f')}<path d="M0 0H320V150H0Z" fill="#a9c2b6"/><path d="M0 146H320V152H0Z" fill="#8a5d3a"/>
    <rect x="120" y="40" width="72" height="88" rx="6" fill="#8a5d3a"/><rect x="126" y="46" width="60" height="76" rx="3" fill="#dcebee"/><path d="M130 100L166 48H180L136 118Z" fill="${WHITE}" opacity=".6"/>
    <rect x="292" y="44" width="16" height="70" fill="${WHITE}"/>${[0, 1, 2].map(i => `<path d="M292 ${58 + i * 23}L308 ${46 + i * 23}V${54 + i * 23}L292 ${66 + i * 23}Z" fill="${R}"/><path d="M292 ${69 + i * 23}L308 ${57 + i * 23}V${64 + i * 23}L292 ${76 + i * 23}Z" fill="#4f7b9e" transform="translate(0 -1)"/>`).join('')}<rect x="289" y="36" width="22" height="9" rx="3" fill="#b99b4e"/><rect x="289" y="113" width="22" height="9" rx="3" fill="#b99b4e"/>
    ${bust(228, 108, 1.55, { hair: '#5a4334', top: '#fbf4e4', topD: '#d9ccb0', collar: 'kid', mouth: 'M-5 12Q0 9 5 12', extra: `<ellipse cx="7.500" cy="0" rx="7.500" ry="6.500" fill="#7f79b5" opacity=".75"/><ellipse cx="7.500" cy="1.500" rx="5" ry="4" fill="#5f5f9f" opacity=".7"/><path d="M3.500 -.5Q7.500 2 11 -.5" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/>` })}
    <rect y="180" width="320" height="56" fill="#8a5d3a"/><rect y="176" width="320" height="8" fill="#b0835a"/>
    <path d="M36 80H98V92Q108 96 108 108V172Q108 180 100 180H34Q26 180 26 172V108Q26 96 36 92Z" fill="#e4f1f2" opacity=".85"/><path d="M29 112H105V171Q105 177 99 177H35Q29 177 29 171Z" fill="#a9d0da"/><path d="M92 112H105V171Q105 177 99 177H88Q93 150 92 112Z" fill="#84b4c2"/><rect x="32" y="70" width="70" height="13" rx="4" fill="#a8764c"/><rect x="32" y="78" width="70" height="5" fill="#8a5d3a"/>
    ${hiru('M42 128Q52 120 60 130')}${hiru('M72 146Q84 138 90 150')}${hiru('M44 166Q56 172 66 162')}${ink('M36 104V160', '#fff', 3)}
    ${tag(66, 52, 'ヒルの びん', 66, 126, 12.5)}${tag(108, 18, 'アメリカの さかばや とこや', null, null, 12.5)}${tag(160, 210, 'めの まわりの あざの てあてに つかった', null, null, 13)}`);

  // ---------- うちみの くすり ----------
  add('bzh-uchimi', '320 226', '1714ねんの じょうるり『てんじんき』に「うちみの くすり」と いう ことばが でて くる', `${bg(226, '#e8c98c')}<rect y="176" width="320" height="50" fill="#8a5d3a"/><rect y="176" width="320" height="5" fill="#b0835a"/>
    ${[R, '#4f7b9e', '#5f8a70'].map((c, i) => [0, 1, 2, 3].map(k => `<rect x="${(k * 3 + i) * 27}" width="27" height="34" fill="${c}"/>`).join('')).join('')}<path d="M0 34H320V38H0Z" fill="#6b4a35"/>
    <path d="M54 52H94V168H54Z" fill="#2a2924" opacity=".15"/><path d="M50 48H90V164H50Z" fill="${WHITE}"/><path d="M46 44H94V50H46ZM46 162H94V168H46Z" fill="#6b4a35"/>${[...'てんじんき'].map((c, i) => T(70, 71 + i * 21, c, 17)).join('')}
    <path d="M124 176C124 146 140 134 172 134S220 146 220 176Z" fill="#3f5f7c"/>${bust(172, 104, 1.2, { style: 'edo', hair: '#35302c', collar: 'kimono', top: '#5f7f9c', topD: '#3f5f7c', mouth: 'M-3 11Q0 15 3 11Q0 8 -3 11Z' })}<path d="M126 148L142 128L158 164H124ZM218 148L202 128L186 164H220Z" fill="#8fa9bd"/>
    <path d="M138 162H206L210 170H134Z" fill="#a34a38"/><path d="M146 156L172 160L198 156V163L172 167L146 163Z" fill="${WHITE}"/><path d="M152 170H158V196H152ZM186 170H192V196H186Z" fill="#a34a38"/><path d="M140 194H204V201H140Z" fill="#7d3527"/>
    <path d="M216 104L196 114L220 116Z" fill="${WHITE}"/>${box(262, 100, ['「うちみの', 'くすり」'], 16)}${box(248, 208, ['1714ねん じょうるり'], 12.5)}`);

  // ---------- ライス ----------
  const step4 = [['やすむ', '#c9c2e2'], ['ひやす', '#bfdde8'], ['おさえる', '#f3dc98'], ['たかく', '#c3d9a8']];
  const pics = [
    `<path d="M10 78Q8 62 18 62H22V78H70V92H10Z" fill="#8f7fc0"/><path d="M10 84H70V92H10Z" fill="#6f62a8"/>${lleg(38, 72, .42)}`,
    `${lleg(114, 84, .46, mark(36, -4, .6, 80))}${pack(131, 71, .5)}`,
    `${lleg(190, 80, .5, `<path d="M20 -13L52 -9V11L20 14Z" fill="#fbf4e4"/><path d="M26 -12L22 13M34 -11L30 13M42 -10L38 13M50 -9L46 12" stroke="#d6c39c" stroke-width="2"/>`)}`,
    `<path d="M258 92Q254 72 276 70H298Q308 72 304 92Z" fill="${WHITE}"/><path d="M257 84Q280 90 305 82L304 92H258Z" fill="#d5dfe2"/>${lleg(259, 82, .5, '', -20)}`,
  ];
  add('bzh-rice', '320 266', '1978ねん、アメリカの いしゃ マーキンが「ライス」（やすむ・ひやす・おさえる・たかく する）と いう ことばを つくった。のちに ほんにんが、こおりと ずっと やすむ ことは なおるのを おくらせるかも しれない、と かきなおした', `${bg(266, '#e6d3b0')}<rect y="140" width="320" height="126" fill="#b8cdd0"/><rect y="136" width="320" height="5" fill="${WHITE}"/>
    ${tag(160, 20, '1978ねん「ライス」', null, null, 13.5)}
    ${step4.map(([n, c], i) => `<rect x="${7 + i * 78}" y="38" width="72" height="88" rx="8" fill="${c}"/>`).join('')}${pics.join('')}${step4.map(([n], i) => T(43 + i * 78, 117, n, 13.5)).join('')}
    ${bust(46, 204, 1.26, { hair: '#8d857c', top: '#6a98bd', topD: '#4f7b9e', collar: 'west' })}<path d="M96 200L82 208L98 214Z" fill="${WHITE}"/>${box(201, 200, ['のちに ほんにんが かきなおす', '「こおりと ずっと やすむのは', 'なおるのを おくらせるかも」'], 13, { w: 214 })}${tag(46, 156, 'マーキン', null, null, 12)}`);

  // ---------- こおりは きく？ ----------
  add('bzh-peace-love', '320 236', 'ひだり：2019ねん、こおりが きくと いう しつの たかい しょうこは ない、と いう ろんぶん。みぎ：アメリカ こくりつ いがく としょかんは、いまも タオルで つつんだ こおりを 1じかんに 15ふんまで すすめて いる', `${bg(236, '#d3b48a')}<path d="M160 0H320V192H160Z" fill="#cfe0e4"/><path d="M160 142H320V192H160Z" fill="#c98472"/><rect x="158" width="4" height="192" fill="${WHITE}"/><rect y="192" width="320" height="44" fill="#8fae9c"/>
    <path d="M28 46L118 38L128 134L38 142Z" fill="#2a2924" opacity=".14"/><path d="M24 42L114 34L124 130L34 138Z" fill="${WHITE}"/><path d="M34 52L104 46" stroke="#4f7b9e" stroke-width="6"/><path d="M36 66L66 63M37 76L64 74M38 86L66 84M39 96L64 94M40 106L70 103M41 118L112 112M42 126L98 121" stroke="#cbbfa8" stroke-width="3"/>
    ${ice(94, 78, 1.5)}${T(130, 72, '？', 34, R, 'middle', 700)}
    ${shadow(236, 148, 60, 7)}${lleg(196, 126, 1.15, mark(34, -3, .8, 80))}${pack(236, 103, .95)}${clock(294, 60, 18, 1)}
    ${tag(80, 18, '2019ねん', null, null, 13)}${tag(240, 18, 'いまの すすめ', null, null, 13)}
    ${box(80, 164, ['きくと いう しつの', 'たかい しょうこは ない'], 12)}${box(240, 166, ['タオルで つつんで', '1じかんに 15ふんまで'], 12)}
    ${T(160, 219, '「ひやす」は いまも しらべられて いる', 14)}`);

  // ---------- カレンダーに メモ ----------
  const memo = (x, nm, c, ds) => `<path d="M${x + 3} 15H${x + 151}V104H${x + 3}Z" fill="#2a2924" opacity=".13"/><path d="M${x} 12H${x + 148}V101H${x}Z" fill="${WHITE}"/><path d="M${x} 12H${x + 148}V34H${x}Z" fill="${c}"/>${T(x + 74, 28, nm, 13, WHITE)}${[1, 2, 3, 4, 5, 6].map(i => `<path d="M${x + 4 + i * 20} 38V97" stroke="#d9d2c2" stroke-width="1.200"/>`).join('')}<path d="M${x + 4} 67H${x + 144}" stroke="#d9d2c2" stroke-width="1.200"/>${ds.map(([d, m]) => mark(x + 14 + (d % 7) * 20, 53 + Math.floor(d / 7) * 29, .56, 0, m)).join('')}`;
  const BM = ['#a9bfdc', '#7f9cc8', '#6480b0'];
  add('bzh-look', '320 250', 'カレンダーに、あざが あおむらさき、みどり、きいろに みえた ひを メモする。かぞくの メモと くらべる。あざは おさない', `${room(250, 214, '#f0dcc0', '#c99f72')}
    ${memo(8, 'じぶんの メモ', R, [[0, PM], [1, PM], [2, BM], [4, GRM], [6, GRM], [8, YEM], [10, YEM]])}${memo(164, 'かぞくの メモ', '#4f7b9e', [[0, PM], [2, PM], [5, BM], [7, GRM], [9, YEM], [11, YEM], [13, YEM]])}
    ${shadow(128, 226, 20)}${shadow(192, 226, 24)}${person(126, 226, 1.75, { top: '#e5b844', bottom: '#4f6f8c', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-12 -30" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-12.600" cy="-31" r="1.800" fill="${SK[0]}"/><circle cx="8.900" cy="-12.200" r="1.800" fill="${SK[0]}"/>` })}${person(192, 226, 2.25, { top: '#5f8a70', bottom: '#8a6a4c', long: true, hair: '#4a3b30' })}
    ${box(52, 146, ['みどり＝', 'ビリベルジン'], 12, { f: '#d3e6bd' })}${box(268, 146, ['きいろ＝', 'ビリルビン'], 12, { f: '#f8e39c' })}
    ${no(14, 236)}${T(26, 240.500, 'あざは おさない', 13, '', 'start')}`);

  // ---------- どちらも あざ ----------
  add('bzw-two-kinds', '320 236', 'ひだり：うまれつき ひふに ある あかや あおの しるし「ぼはん」も あざ。みぎ：ぶつけて できた ひかしゅっけつも あざ', `${bg(236, '#f2dcc6')}<path d="M160 0H320V236H160Z" fill="#cfe0dc"/><path d="M0 164H160V236H0Z" fill="#e0b9a2"/><path d="M160 190H320V236H160Z" fill="#a9c0a4"/><rect x="158" width="4" height="236" fill="${WHITE}"/>
    ${bust(66, 104, 1.75, { style: 'kid', collar: 'kid', hair: '#6b4a35', top: '#e5b844', topD: '#c99a35', extra: `<path d="M8 3C13 -1 18 2 17 7C16 13 12 17 8 14C4 12 4 6 8 3Z" fill="#d8776a" opacity=".85"/>` })}
    <path d="M256 128H320V138H256Z" fill="#c99565"/><path d="M256 138H320V146H262Q256 144 256 138Z" fill="#a0703f"/><path d="M292 146H306V206H292Z" fill="#8a5d3a"/>${shadow(212, 206, 38, 5)}${leg(200, 62, .88, mark(10, 80, 1))}${ink('M240 128L246 122M242 148L248 153', R, 3)}
    ${tag(80, 20, 'うまれつき', null, null, 13.5)}${tag(240, 20, 'あとから', null, null, 13.5)}${tag(126, 158, 'ぼはん', 88, 118, 13)}${tag(268, 92, 'ひかしゅっけつ', 210, 133, 11.5)}${tag(160, 217, 'どちらも「あざ」', null, null, 14.5)}`);

  // ---------- いちばん ふるい れい ----------
  const wr = (x, y, n) => Array.from({ length: n }, (_, i) => ink(`M${x - 3.500} ${y + i * 12}h7M${x} ${y - 3 + i * 12}v7${i % 2 ? `M${x - 3} ${y + 5 + i * 12}l6 -2` : `M${x - 3} ${y + 4 + i * 12}h6`}`, '#7a6650', 1.500)).join('');
  add('bzw-oldest', '320 236', '850ねんごろの ぶっきょうの ほんに、「アサ」と いう よみが かきこまれて いる。1221ねんごろの『うじしゅういものがたり』には「かおに あざの ある おとこ」が でて くる', `${bg(236, '#cdb48a')}<path d="M0 0H160V60H0Z" fill="#b89c70"/><path d="M160 0H320V236H160Z" fill="#b7cbb4"/><path d="M160 150Q200 128 240 146T320 138V236H160Z" fill="#95b08d"/><rect x="158" width="4" height="236" fill="${WHITE}"/>
    <path d="M10 160H150V176H10Z" fill="#8a4a38"/><path d="M18 176H28V200H18ZM132 176H142V200H132Z" fill="#6f382a"/><path d="M10 160H150V165H10Z" fill="#a85f4a"/>
    <rect x="20" y="58" width="120" height="96" fill="#f6e8c6"/><path d="M20 146H140V154H20Z" fill="#e0cc9e"/>${[[12], [140]].map(([x]) => `<rect x="${x}" y="50" width="9" height="112" rx="4" fill="#8a5d3a"/><rect x="${x + 6}" y="50" width="3" height="112" rx="1.500" fill="#6b4529"/>`).join('')}
    ${wr(124, 72, 6)}${wr(56, 72, 6)}${wr(38, 72, 6)}${T(82, 106, '疣', 25, '#4a3b30')}${T(103, 92, 'ア', 12.5, R)}${T(103, 105, 'サ', 12.5, R)}
    <rect x="50" y="24" width="62" height="25" rx="12" fill="${WHITE}"/><path d="M92 46L102 77" stroke="${INK}" stroke-width="1.300"/><circle cx="102" cy="77" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>${T(81, 42.500, '「アサ」', 15, R, 'middle', 700)}
    ${bust(240, 90, 1.6, { style: 'ebo', collar: 'kimono', hair: '#35302c', top: '#7f9cb3', topD: '#5a788f', extra: mark(-9, 6, .4, 60) })}
    ${box(80, 208, ['850ねんごろ', 'ぶっきょうの ほん'], 13)}${box(240, 200, ['1221ねんごろ', '「かおに あざの', 'ある おとこ」'], 13)}`);

  // ---------- へいあんじだいの ことば ----------
  const HE = { collar: 'kimono', hair: '#35302c' };
  add('bzw-hokuro', '320 250', 'へいあんじだいの ことば。いまの ほくろは「ははくそ」。そのころの「あざ」は ほくろも ふくみ、「ふすべ」は こぶ・いぼ・ほくろの ように もりあがった もの', `${bg(250, '#e3cf9f')}<rect y="152" width="320" height="98" fill="#a9b77e"/><rect y="152" width="320" height="4" fill="#6b4a35"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${i * 107 - 4} 0H${i * 107 + 4}V152H${i * 107 - 4}Z" fill="#8a4a38"/>`).join('')}<path d="M0 32H320V38H0Z" fill="#8a4a38"/>
    ${bust(53, 92, 1.18, { ...HE, style: 'long', top: '#d98472', topD: '#b8604f', extra: `<circle cx="9" cy="11" r="2.300" fill="#3a2f2a"/>` })}
    ${bust(160, 92, 1.18, { ...HE, style: 'ebo', top: '#6f8fa8', topD: '#4f6f8c', extra: `${mark(-10, 7, .38, 60)}<circle cx="11" cy="9" r="2.200" fill="#3a2f2a"/>` })}
    ${bust(267, 92, 1.18, { ...HE, style: 'ebo', top: '#8fa46a', topD: '#6d8450', extra: `<path d="M14 0C24 -4 30 4 27 11C24 18 14 17 12 11Z" fill="#f3c6a2"/><path d="M27 4C30 10 26 17 18 16C24 13 27 9 27 4Z" fill="#d79c74"/>` })}
    ${tag(160, 18, 'へいあんじだいの ことば', null, null, 13.5)}
    ${[['ははくそ', 'いまの ほくろ'], ['あざ', 'ほくろも ふくむ'], ['ふすべ', 'もりあがった もの']].map(([a, b], i) => { const x = 54 + i * 106; return `<g class="lb"><rect x="${x - 51.500}" y="164" width="103" height="46" rx="10" fill="${WHITE}"/>${T(x, 183, a, 16, '', 'middle', 700)}${T(x, 202, b, i === 2 ? 11.5 : 12)}</g>`; }).join('')}
    ${T(160, 235, 'くべつは あいまい だった', 14)}`);

  // ---------- えどじだいの あざ ----------
  add('bzw-edo', '320 226', 'えどじだいの「あざ」の いみ。1772ねんの せんりゅうの ほんでは いれずみ、1790ねんの ほんでは ほくろの いみにも つかわれた', `${bg(226, '#d9c39a')}<path d="M160 0H320V226H160Z" fill="#b9cdd3"/>${[0, 1, 2, 3].map(i => `<path d="M${14 + i * 40} 34V150" stroke="#b99c6c" stroke-width="3"/>`).join('')}<path d="M0 60H160M0 104H160" stroke="#b99c6c" stroke-width="3"/><path d="M0 150H160V226H0Z" fill="#a9b77e"/><path d="M160 150H320V226H160Z" fill="#8a6a4c"/><path d="M176 40H304V58H176Z" fill="#6b4a35"/><path d="M180 58H300V92Q290 86 280 92T260 92T240 92T220 92T200 92T180 92Z" fill="#4f7b9e"/><rect x="158" width="4" height="226" fill="${WHITE}"/>
    <path d="M0 78L44 70L58 138L0 154Z" fill="#4f6f8c"/><path d="M0 132L54 118L58 138L0 154Z" fill="#355672"/><path d="M46 84C74 82 98 78 116 74C124 66 136 64 142 70C150 72 152 80 146 86C142 94 130 98 120 96C100 108 76 118 54 122Z" fill="${SK[0]}"/><path d="M52 110C78 106 100 98 118 88C128 92 140 90 147 84C144 94 130 98 120 96C100 108 76 118 54 122Z" fill="${SK[1]}"/>${ink('M142 71Q136 74 130 74M147 78Q140 82 133 81', SK[1], 2)}
    <path d="M63 88Q68 100 68 114M71 87Q76 98 76 112" stroke="#54789c" stroke-width="4" fill="none"/><g transform="translate(92 94)" fill="#54789c">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-5.500" rx="3.200" ry="4.500" transform="rotate(${r})"/>`).join('')}</g><circle cx="92" cy="94" r="2" fill="${SK[0]}"/>
    ${bust(240, 104, 1.45, { style: 'edo', collar: 'kimono', hair: '#35302c', top: '#c98a5c', topD: '#9c6239', extra: `<circle cx="10" cy="11" r="2" fill="#3a2f2a"/>` })}<path d="M190 172H290V184H190Z" fill="#8a6a4c"/>
    ${tag(80, 20, '1772ねん', null, null, 14)}${tag(240, 20, '1790ねん', null, null, 14)}${tag(84, 144, 'いれずみ', 92, 101, 13.5)}${tag(287, 142, 'ほくろ', 254.500, 120, 12)}
    ${T(80, 184, 'せんりゅうの ほんの', 12.5)}${T(80, 203, '「あざ」', 14)}${T(240, 203, 'べつの ほんの「あざ」', 12.5, WHITE)}`);
})();
