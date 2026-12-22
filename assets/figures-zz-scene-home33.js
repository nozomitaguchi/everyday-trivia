// 場面の図：はみがきこの つくりかた・れきし
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const R1 = n => +n.toFixed(1);
  // よこむきの チューブ。原点は おしりの まんなか、右が キャップ。L=長さ R=おしりの半分の幅
  const BLUE = { c: '#f7f5ee', d: '#d5d9d8', band: '#6a98bd', bd: '#4f7fa8', cap: '#4f7fa8', cd: '#3d6688' };
  const GREEN = { ...BLUE, band: '#7fb58f', bd: '#5f9f7f', cap: '#5f9f7f', cd: '#477f63' };
  const RED = { ...BLUE, band: '#d98472', bd: '#c9634e', cap: '#c9634e', cd: '#a84c39' };
  const TIN = { c: '#c3c8c9', d: '#969fa2', cap: '#7d878b', cd: '#5f696d' };
  const ALU = { c: '#e6ecee', d: '#b5c1c6', cap: '#a9b6bc', cd: '#84939a' };
  const tube = (L, R, o = BLUE) => {
    const r = R * 0.84, e = L + R * 0.45, k = R * 0.42, cw = R * 0.8;
    return `<path d="M0 ${-R}L${L} ${R1(-r)}Q${R1(e)} ${R1(-r)} ${R1(e)} ${R1(-k)}V${R1(k)}Q${R1(e)} ${R1(r)} ${L} ${R1(r)}L0 ${R}Z" fill="${o.c}"/>`
      + (o.band ? `<path d="M${R1(L * 0.22)} ${R1(-R * 0.62)}L${R1(L * 0.9)} ${R1(-R * 0.55)}V${R1(R * 0.55)}L${R1(L * 0.22)} ${R1(R * 0.62)}Z" fill="${o.band}"/>` : '')
      + `<path d="M0 ${R1(R * 0.5)}L${R1(e)} ${R1(k * 0.8)}V${R1(k)}Q${R1(e)} ${R1(r)} ${L} ${R1(r)}L0 ${R}Z" fill="${o.band ? '#8b9aa0' : o.d}" opacity="${o.band ? 0.38 : 1}"/><path d="M${R1(R * 0.6)} ${R1(-R * 0.76)}L${R1(L * 0.94)} ${R1(-R * 0.66)}" stroke="${WHITE}" stroke-width="${R1(R * 0.13)}" stroke-linecap="round" opacity=".8"/>`
      + `<rect x="0" y="${-R}" width="${R1(R * 0.36)}" height="${2 * R}" fill="${o.d}"/>${R > 11 ? `<path d="M${R1(R * 0.18)} ${R1(-R + 1.5)}V${R1(R - 1.5)}" stroke="#9aa6aa" stroke-width="${R1(R * 0.2)}" stroke-dasharray="1.200 2"/>` : ''}`
      + (o.sq ? `<rect x="${R1(R * 0.46)}" y="${R1(-R * 0.9)}" width="${R1(R * 0.42)}" height="${R1(R * 0.42)}" fill="${o.sq}"/>` : '')
      + `<rect x="${R1(e - 0.5)}" y="${R1(-R * 0.5)}" width="${R1(cw)}" height="${R}" rx="${R1(R * 0.12)}" fill="${o.cap}"/><rect x="${R1(e - 0.5)}" y="${R1(R * 0.12)}" width="${R1(cw)}" height="${R1(R * 0.38)}" rx="${R1(R * 0.12)}" fill="${o.cd}"/>`;
  };
  const tu = (x, y, L, R, o, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}">${tube(L, R, o)}</g>`;
  // おしりを うえに たてた チューブ
  const up = (x, y, L, R, o) => `<g transform="translate(${x} ${y}) rotate(90) scale(1 -1)">${tube(L, R, o)}</g>`;
  // おしりが まるく あいた チューブ。なかが すけて みえる。lv=なかみの うえの はし（0から1、1は から）
  const open = (x, y, w, h, lv) => {
    const a = w / 2, py = R1(y + 8 + (h - 14) * lv);
    return `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="6" fill="#b9c4c7"/><path d="M${x - a} ${y}A${a} 6 0 0 0 ${x + a} ${y}V${y + h - 8}Q${x + a} ${y + h} ${x + 9} ${y + h + 4}H${x - 9}Q${x - a} ${y + h} ${x - a} ${y + h - 8}Z" fill="#eef2f1"/>`
      + (lv < 1 ? `<path d="M${x - a + 4} ${py}H${x + a - 4}V${y + h - 8}Q${x + a - 5} ${y + h - 2} ${x + 7} ${y + h}H${x - 7}Q${x - a + 5} ${y + h - 2} ${x - a + 4} ${y + h - 8}Z" fill="#8fcab4"/><ellipse cx="${x}" cy="${py}" rx="${a - 4}" ry="4" fill="#b5e0cf"/>` : '')
      + `<path d="M${x + a - 9} ${y + 5}Q${x + a - 3} ${y + 4} ${x + a} ${y}V${y + h - 8}Q${x + a} ${y + h - 3} ${x + a - 9} ${y + h}Z" fill="#7d99a6" opacity=".28"/><path d="M${x - a + 7} ${y + 13}V${y + h - 12}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".9"/>`
      + `<rect x="${x - 10}" y="${y + h + 3}" width="20" height="14" rx="2" fill="#4f7fa8"/><rect x="${x + 3}" y="${y + h + 3}" width="7" height="14" rx="2" fill="#3d6688"/>`;
  };
  // 工場：かべ と まど
  const plantWall = (h, y, c = '#dbe7e4') => `${bg(h, c)}<rect y="${y - 26}" width="320" height="${h - y + 26}" fill="#c3d3cf"/><rect y="${y - 28}" width="320" height="3" fill="${WHITE}"/>`;
  const belt = (y, h) => `<rect y="${y}" width="320" height="9" fill="#5d6c75"/><rect y="${y}" width="320" height="3" fill="#7d8d96"/><rect y="${y + 9}" width="320" height="${h - y - 9}" fill="#93a5a8"/>${rep(9, i => `<circle cx="${16 + i * 36}" cy="${y + 17}" r="6" fill="#6f8087"/><circle cx="${15 + i * 36}" cy="${y + 16}" r="2.500" fill="#c3cfd1"/>`)}`;
  const cup = (x, y) => `<path d="M${x - 17} ${y - 16}H${x + 17}L${x + 14} ${y}H${x - 14}Z" fill="#e0a55f"/><path d="M${x + 5} ${y - 16}H${x + 17}L${x + 14} ${y}H${x + 4}Z" fill="#bd8342"/>`;
  const ok = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><path d="M${x - r * 0.45} ${y}l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.66}" stroke="${WHITE}" stroke-width="${r * 0.24}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e"/><path d="M${x - r * 0.4} ${y - r * 0.4}l${r * 0.8} ${r * 0.8}m0 ${-r * 0.8}l${-r * 0.8} ${r * 0.8}" stroke="${WHITE}" stroke-width="${r * 0.24}" stroke-linecap="round"/>`;
  const tooth = (x, y, s, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-15 -14C-11 -20 -4 -18 0 -15.500C4 -18 11 -20 15 -14C19 -7 16 1 13.500 7C11 13 11 21 7 22C3 23 3 10 0 10S-3 23 -7 22C-11 21 -11 13 -13.500 7C-16 1 -19 -7 -15 -14Z" fill="${c}"/>`;
  const arms = (top, l, r, skin = '#f3cfae') => `<path d="M-6 -21.500L${l[0]} ${l[1]}M6 -21.500L${r[0]} ${r[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="2" fill="${skin}"/><circle cx="${r[0]}" cy="${r[1]}" r="2" fill="${skin}"/>`;
  const DOWN = [-8.7, -12.8], DOWNR = [8.7, -12.8];

  // ---------- つくりかた ----------
  add('tp-make-fill', '320 226', 'きまったりょうのはみがきこを、あいているおしりがわからいれる', `
    ${plantWall(226, 176)}
    <path d="M118 0H202V30L176 50H144L118 30Z" fill="#9fb2b9"/><path d="M168 0H202V30L176 50H164Z" fill="#7d929b"/><path d="M126 0V28" stroke="#d3dee1" stroke-width="5"/><rect x="112" y="6" width="96" height="6" fill="#6f8087"/>
    <rect x="150" y="50" width="20" height="16" fill="#6f8087"/><rect x="154" y="66" width="12" height="18" fill="#93a5a8"/><rect x="161" y="66" width="5" height="18" fill="#7d8d96"/>
    ${[62, 160, 258].map(x => cup(x, 184)).join('')}
    ${open(62, 88, 40, 72, 1)}${open(160, 88, 40, 72, 0.5)}${open(258, 88, 40, 72, 0.06)}
    <path d="M155 84H165V126Q160 130 155 126Z" fill="#8fcab4"/><path d="M157 84V124" stroke="#b5e0cf" stroke-width="2"/>
    ${[62, 160, 258].map(x => `<path d="M${x - 17} 168H${x + 17}L${x + 14} 184H${x - 14}Z" fill="#e0a55f"/><path d="M${x + 5} 168H${x + 17}L${x + 14} 184H${x + 4}Z" fill="#bd8342"/>`).join('')}
    ${belt(184, 226)}
    ${tag(66, 52, 'あいて いる おしり', 62, 87, 11.5)}${tag(250, 34, 'はみがきこ', 162, 104)}
    ${tag(62, 209, 'から')}${tag(160, 209, 'いれて いる')}${tag(258, 209, 'いっぱい')}`);

  add('tp-make-seal', '320 226', 'いれおわったら、おしりをねつでとじる', `
    ${plantWall(226, 176, '#e6e0d2')}
    <rect x="16" y="0" width="140" height="22" fill="#7d929b"/><rect x="16" y="16" width="140" height="6" fill="#5d6c75"/>
    <path d="M30 22h12v36h-12zM130 22h12v36h-12z" fill="#93a5a8"/>
    ${cup(86, 184)}${up(86, 62, 88, 21, { ...BLUE, d: '#e6e9e6' })}
    <path d="M22 52H70V74H22Z" fill="#c9634e"/><path d="M22 52H70V58H22Z" fill="#e0897a"/><path d="M62 52H70V74H62Z" fill="#f0a25c"/>
    <path d="M102 52H150V74H102Z" fill="#b8503c"/><path d="M102 52H150V58H102Z" fill="#d98472"/><path d="M102 52H110V74H102Z" fill="#f0a25c"/>
    ${[74, 86, 98].map(x => `<path d="M${x} 48q-5 -5 0 -10t0 -10" stroke="#e09d62" stroke-width="2.600" fill="none" stroke-linecap="round"/>`).join('')}
    ${arrow(58, 88, 90, 18, '#e09d62', 7)}${arrow(114, 88, 270, 18, '#e09d62', 7)}
    ${arrow(180, 130, 90, 26, '#e09d62', 9)}
    ${cup(238, 184)}${up(238, 62, 88, 23, { ...BLUE, d: '#c3cbcc' })}<path d="M218 66l4 -3l4 3l4 -3l4 3l4 -3l4 3l4 -3l4 3l4 -3l4 3" stroke="#7d8d96" stroke-width="1.600" fill="none"/>
    ${[86, 238].map(x => `<path d="M${x - 17} 168H${x + 17}L${x + 14} 184H${x - 14}Z" fill="#e0a55f"/><path d="M${x + 5} 168H${x + 17}L${x + 14} 184H${x + 4}Z" fill="#bd8342"/>`).join('')}
    ${belt(184, 226)}
    ${tag(86, 209, 'あつい きかいで はさむ')}${tag(238, 32, 'ぴったり とじた', 238, 64)}`);

  // ほそながい はこ（よこむき）
  const carton = (x, y, w, h, c = BLUE) => `<path d="M${x} ${y}l6 -6h${w}l-6 6z" fill="#fff"/><path d="M${x + w} ${y}l6 -6v${h}l-6 6z" fill="${c.cd}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2f0e8"/><rect x="${x + 5}" y="${y + h * 0.25}" width="${w * 0.6}" height="${h * 0.5}" rx="2" fill="${c.band}"/><rect y="${y}" x="${x + w - 12}" width="12" height="${h}" fill="${c.bd}"/>`;
  add('tp-make-box', '320 210', '1ぽんずつはこにいれ、さらにダンボールばこにつめる', `
    ${bg(210, '#e6e0d2')}<rect x="20" y="18" width="70" height="44" rx="3" fill="#cfe3ea"/><path d="M55 18V62" stroke="${WHITE}" stroke-width="4"/>
    <rect y="140" width="320" height="70" fill="#c9a77d"/><rect y="140" width="320" height="6" fill="#dfc199"/>
    ${shadow(98, 166, 76, 8)}
    <path d="M90 122l8 -8h70l-8 8z" fill="#cfd4d2"/><rect x="92" y="117" width="10" height="44" fill="#a9b3b4"/>
    ${tu(18, 141, 62, 16, BLUE)}
    <rect x="96" y="122" width="64" height="40" fill="#f2f0e8"/><path d="M160 122l8 -8v40l-8 8z" fill="#3d6688"/><rect x="104" y="132" width="40" height="20" rx="3" fill="#6a98bd"/><rect x="150" y="122" width="10" height="40" fill="#4f7fa8"/>
    <path d="M96 122l-13 -9h64l13 9z" fill="${WHITE}"/><path d="M96 162l-13 7v-38l13 -9z" fill="#dcdcd4"/>
    ${arrow(76, 106, 90, 26, '#e09d62', 8)}
    ${next(180, 134, '#c97f3e')}
    ${shadow(254, 178, 62, 8)}
    <path d="M200 106L212 70H300L308 106Z" fill="#8a6440"/><path d="M200 106L184 88L197 58L212 70Z" fill="#d0a26c"/><path d="M308 106L317 88L307 58L300 70Z" fill="#b58550"/>
    ${carton(213, 74, 78, 15)}${carton(210, 91, 84, 16)}
    <path d="M200 106H308V178H200Z" fill="#c79961"/><path d="M200 106H308V112H200Z" fill="#d9b07b"/><path d="M288 106H308V178H288Z" fill="#b1824b"/>
    <path d="M246 178V106h16v72z" fill="#dcbc8c"/><path d="M216 166v-14l-4 5m4 -5l4 5M226 166v-14l-4 5m4 -5l4 5" stroke="#7d5a35" stroke-width="2" fill="none"/>
    ${tag(130, 88, 'はこ', 128, 118)}${tag(248, 40, 'ダンボールに つめる', 252, 76)}
    ${T(98, 194, '1ぽんずつ はこに いれる', 12.5)}`);

  add('tp-laminate-layers', '320 262', 'ラミネートチューブは、すくなくとも5つのそうをかさねたシート。そうのひとつは、なかみをまもるバリアそうで、うすいアルミなどがつかわれる', `
    ${bg(262, '#dfe8e6')}<rect y="176" width="320" height="86" fill="#c9b391"/><rect y="176" width="320" height="4" fill="#dcc9a9"/>
    ${[['#cfe0dc', '#a9c4bd', 'inner'], ['#f0dcae', '#d0b57b', ''], ['#aab7bd', '#7d8d95', 'alu'], ['#f0dcae', '#d0b57b', ''], ['#7fb0d0', '#4f7fa8', 'print']].map(([c, d, k], i) => { const y = 142 - i * 23; return `<path d="M20 ${y}L54 ${y - 21}H168L134 ${y}Z" fill="${c}"/><path d="M20 ${y}H134V${y + 5}H20ZM134 ${y}L168 ${y - 21}v5L134 ${y + 5}Z" fill="${d}"/>${k === 'alu' ? `<path d="M40 ${y - 3}L68 ${y - 18}h16L56 ${y - 3}Z" fill="#dfe7ea"/>` : k === 'print' ? `<path d="M50 ${y - 5}l17 -11h64l-17 11z" fill="${WHITE}"/><path d="M66 ${y - 7}l9 -6h40l-9 6z" fill="#e09d62"/>` : ''}`; }).join('')}
    ${tag(238, 46, 'そと（いんさつ）', 152, 42)}${tag(238, 71, 'プラスチック', 152, 66)}${tag(238, 96, 'バリア（アルミ など）', 152, 90)}${tag(238, 121, 'プラスチック', 152, 113)}${tag(238, 146, 'うち（なかみがわ）', 152, 136)}
    ${T(160, 20, '5つ いじょうの そう', 14.5, '', 'middle', 700)}
    <path d="M22 224l18 -30h48l-18 30z" fill="#7fb0d0"/><path d="M22 224h48v3h-48z" fill="#4f7fa8"/><path d="M36 218l10 -17h26l-10 17z" fill="${WHITE}" opacity=".85"/>
    ${next(104, 209)}
    <path d="M130 224C120 214 122 196 138 190H190C178 194 172 212 182 224Z" fill="#7fb0d0"/><path d="M130 224C138 226 148 220 150 210H200C198 220 190 226 182 224Z" fill="#cfe0dc"/><path d="M130 224C138 226 148 220 150 210H156C154 221 143 228 130 227Z" fill="#a9c4bd"/>
    ${next(214, 209)}
    <path d="M242 192H298A7 16 0 0 1 298 224H242Z" fill="#7fb0d0"/><path d="M242 214H303Q301 222 298 224H242Z" fill="#4f7fa8"/><ellipse cx="242" cy="208" rx="7" ry="16" fill="#cfe0dc"/><ellipse cx="243" cy="208" rx="4.500" ry="13" fill="#93b1a9"/><path d="M249 203H304" stroke="#e8794f" stroke-width="3.500"/><path d="M262 199q-3 -4 0 -7t0 -7M278 199q-3 -4 0 -7t0 -7" stroke="#e8794f" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${T(160, 249, 'まるめて あわせめを ねつで つなぐ', 13)}`);

  add('tp-eye-mark', '320 220', 'チューブのはしのいろつきのしかくは、きかいのひかりセンサーがよむめじるし。チューブのはしとむきをしって、ただしいいちでいれてきってとじる', `
    ${plantWall(220, 150)}
    <path d="M0 8H320V20H0Z" fill="#93a5a8"/><path d="M0 16H320V20H0Z" fill="#7d8d96"/><rect x="60" y="14" width="14" height="16" fill="#6f8087"/>
    <path d="M62 66L51 108H79L72 66Z" fill="#f5b04e" opacity=".55"/>
    ${belt(160, 220)}
    ${shadow(170, 161, 124, 5)}
    ${tu(46, 128, 190, 31, { ...BLUE, sq: '' })}
    <rect x="59" y="100" width="13" height="13" fill="#4f7fa8"/><path d="M59 100h13v13h-13z" fill="none" stroke="#f5b04e" stroke-width="2.500"/>
    <rect x="42" y="28" width="50" height="32" rx="5" fill="#5d6c75"/><rect x="42" y="28" width="50" height="9" rx="4" fill="#7d8d96"/><circle cx="82" cy="48" r="3.500" fill="#8fcab4"/><rect x="58" y="58" width="18" height="9" rx="2" fill="#3a4449"/><ellipse cx="67" cy="67" rx="7" ry="3" fill="#f7cf7a"/>
    ${tag(190, 46, 'ひかりの センサー', 78, 46)}
    <g class="lb"><path d="M98 66L82 70L100 78Z" fill="#fbe3b5"/><rect x="96" y="62" width="132" height="24" rx="12" fill="#fbe3b5"/>${T(162, 79, '「ここが はしだ！」', 13)}</g>
    ${tag(160, 198, 'しかくは きかいの ための めじるし', 71, 112, 12.5)}`);

  // たてた チューブの え。t=かたむき
  const pic = (id, x, y, t) => `<clipPath id="${id}"><path d="M${x - 27} ${y + 12}H${x + 27}L${x + 23} ${y + 92}H${x - 23}Z"/></clipPath><g clip-path="url(#${id})"><g transform="rotate(${t} ${x} ${y + 48})"><rect x="${x - 50}" y="${y + 28}" width="100" height="42" fill="#7fb0d0"/><rect x="${x - 50}" y="${y + 28}" width="100" height="5" fill="#4f7fa8"/><rect x="${x - 50}" y="${y + 65}" width="100" height="5" fill="#4f7fa8"/>${tooth(x, y + 48, 0.62)}</g></g>`;
  add('tp-eye-mark-align', '320 236', 'きかいはしるしをひかりでみて、チューブのむきをそろえてからとじる。むきがずれたままとじると、えがななめになる', `
    ${bg(236, '#dbe7e4')}<path d="M160 0H320V236H160Z" fill="#efdccd"/>
    <rect y="184" width="320" height="52" fill="#93a5a8"/><rect y="176" width="320" height="9" fill="#5d6c75"/><rect y="176" width="320" height="3" fill="#7d8d96"/>
    ${[66, 242].map((x, i) => `${up(x, 48, 96, 28, { ...BLUE, band: '' })}${pic('tp-eye-mark-align-' + i, x, 48, i ? 17 : 0)}<path d="M${x + 14} 62L${x + 26} 62L${x + 22} 144H${x + 13}Z" fill="#7d99a6" opacity=".22"/><path d="M${x - 24} 160H${x + 24}L${x + 20} 176H${x - 20}Z" fill="#e0a55f"/><path d="M${x + 8} 160H${x + 24}L${x + 20} 176H${x + 7}Z" fill="#bd8342"/>`).join('')}
    <rect x="80" y="62" width="11" height="11" fill="#3a3833"/>
    <path d="M124 60L92 63V72L124 78Z" fill="#f5b04e" opacity=".6"/><rect x="122" y="54" width="30" height="30" rx="5" fill="#5d6c75"/><rect x="122" y="54" width="30" height="8" rx="4" fill="#7d8d96"/><circle cx="125" cy="70" r="6" fill="#f7cf7a"/><path d="M134 84h8v92h-8z" fill="#7d8d96"/>
    <rect x="228" y="62" width="11" height="11" fill="#3a3833"/>
    ${tag(80, 24, 'しるしで むきを あわせる', 85.5, 63, 11.5)}
    ${ok(24, 209)}${tag(76, 209, 'まっすぐ', null, null, 13)}${ng(180, 209)}${tag(250, 209, 'ずれると ななめ', null, null, 13)}`);

  add('tp-eye-mark-myth', '320 226', 'しかくのいろでなかみがわかる、といううわさはまちがい。なかみはせいぶんひょうじをみる', `
    ${bg(226, '#dfe8e6')}<path d="M0 46H320M0 92H320M0 138H320M54 0V160M108 0V160M162 0V160M216 0V160M270 0V160" stroke="${WHITE}" stroke-width="2" opacity=".7"/>
    <rect y="164" width="320" height="62" fill="#cfa87a"/><rect y="164" width="320" height="6" fill="#e2c299"/>
    <path d="M18 18H164Q172 18 172 26V88Q172 96 164 96H92L72 106L74 96H18Q10 96 10 88V26Q10 18 18 18Z" fill="#fbf1d9"/>
    ${['#5f9f7f', '#4f7fa8', '#c9634e', '#3a3833'].map((c, i) => `<rect x="${30 + i * 32}" y="32" width="22" height="22" fill="${c}"/><path d="M${30 + i * 32} 32h22l-22 22z" fill="#fff" opacity=".14"/>`).join('')}
    ${T(89, 80, 'いろで なかみが わかる？', 12)}
    ${person(62, 180, 1.7, { top: '#e0a55f', bottom: '#5a5f70', mouth: 'M-1.500 -27Q0 -28.200 1.500 -27' })}
    ${ng(158, 96, 14)}${tag(134, 134, 'まちがい', null, null, 13)}
    ${shadow(246, 180, 58, 7)}
    <path d="M194 34l8 -8h104l-8 8z" fill="#fff"/><path d="M298 34l8 -8v144l-8 8z" fill="#3d6688"/><rect x="194" y="34" width="104" height="144" fill="#f4f1e6"/><rect x="194" y="34" width="104" height="30" fill="#6a98bd"/>
    ${T(246, 54, 'せいぶん', 14, '#fff', 'middle', 700)}
    ${[78, 94, 110, 126, 142, 158].map((y, i) => `<circle cx="206" cy="${y}" r="2.500" fill="#8a7a69"/><path d="M214 ${y}h${[70, 56, 74, 48, 66, 52][i]}" stroke="#8a7a69" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M262 132L286 158" stroke="#8a6449" stroke-width="8" stroke-linecap="round"/><circle cx="246" cy="114" r="25" fill="#5d6c75"/><circle cx="246" cy="114" r="20" fill="#e6f3f6"/><path d="M231 105h30M231 114h24M231 123h28" stroke="#5a4a3c" stroke-width="5" stroke-linecap="round"/>
    ${ok(38, 206)}${T(56, 211, 'なかみは せいぶんひょうじを みる', 13.5, '', 'start')}`);

  add('tp-look-crimp', '320 226', 'チューブのおしりのたいらなとじめとギザギザ、そばのいろつきのしかくをみる。ちがうチューブでしかくのいろをくらべる', `
    ${bg(226, '#d8bd97')}<path d="M0 52H320M0 118H320M0 180H320" stroke="#c7a87d" stroke-width="2"/>
    <rect x="10" y="38" width="300" height="146" rx="10" fill="#b8d2cf"/><rect x="10" y="38" width="300" height="140" rx="10" fill="#cfe3df"/>
    ${[[78, GREEN, '#5f9f7f'], [142, BLUE, '#4f7fa8']].map(([y, o, c]) => `${shadow(166, y + 27, 124, 5)}${tu(38, y, 188, 28, o)}<path d="M39 ${y - 28}H48V${y + 28}H39Z" fill="#c3cbcc"/><path d="M41 ${y - 26}${rep(9, () => 'l5 3l-5 3')}" stroke="#7d8d96" stroke-width="1.600" fill="none"/><rect x="52" y="${y - 24}" width="13" height="13" fill="${c}"/>`).join('')}
    ${tag(160, 20, 'しかくの いろは チューブの いろと にてる？', 60, 56, 12.5)}
    ${tag(78, 206, 'ギザギザの とじめ', 44, 162)}${tag(236, 206, 'おしりを くらべる', null, null, 13)}`);

  // ---------- れきし：えどじだいまで ----------
  add('tp-ebers', '320 224', 'きげんぜん1550ねんごろのエジプトのいがくしょに、はのびょうきと、はがいたいときのくすりがかかれている', `
    ${bg(224, '#f3dcae')}${sun(276, 34, 13)}
    <path d="M196 92L240 34L290 92Z" fill="#dcb473"/><path d="M240 34L290 92H252Z" fill="#c1955a"/><path d="M152 92L182 56L212 92Z" fill="#dcb473"/><path d="M182 56L212 92H190Z" fill="#c1955a"/>
    <path d="M0 90Q80 80 160 90T320 88V140H0Z" fill="#e2bf82"/>
    <path d="M0 0H30V150H0Z" fill="#cda066"/><path d="M20 0H30V150H20Z" fill="#b1854e"/><path d="M0 22H30M0 30H30" stroke="#c9634e" stroke-width="4"/>
    <rect y="126" width="320" height="98" fill="#b98e5e"/><rect y="126" width="320" height="5" fill="#d3ab7a"/>
    ${shadow(164, 172, 126, 8)}
    <path d="M56 82H264V166H56Z" fill="#ecd7a2"/><path d="M56 82H264V90H56ZM56 158H264V166H56Z" fill="#dfc688"/>
    ${[78, 110, 142, 174, 206, 238].map(x => `<path d="M${x} 82V166" stroke="#d9bf82" stroke-width="1"/>`).join('')}
    ${[0, 1].map(b => [100, 112, 124, 136, 148].map((y, i) => `<path d="M${78 + b * 92} ${y}q3 -5 6 0m4 -3v5m4 -5h7m3 3q3 -6 7 0m5 -3l4 5m3 -5v5m5 -2q3 -4 6 0${i % 2 ? 'm4 -3h6' : 'm5 -3v5m3 -5h5'}" stroke="${i ? '#5a4334' : '#b8503c'}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')).join('')}
    ${[50, 258].map(x => `<rect x="${x}" y="76" width="16" height="96" rx="8" fill="#d2b06e"/><path d="M${x + 10} 76Q${x + 16} 76 ${x + 16} 84V164Q${x + 16} 172 ${x + 10} 172Z" fill="#b08c4e"/><path d="M${x + 5} 82V166" stroke="#ecd7a2" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
    <path d="M96 14H154Q164 14 164 24V52Q164 62 154 62H132L125 76L118 62H96Q86 62 86 52V24Q86 14 96 14Z" fill="#fbf1d9"/>${tooth(107, 37, 0.8, '#cfd9dc')}${tooth(105.5, 36, 0.76)}<path d="M108 25l-4 7l5 4l-4 8" stroke="#c9634e" stroke-width="2" fill="none"/>
    <path d="M128 38H154Q152 50 141 50T128 38Z" fill="#9a7b52"/><ellipse cx="141" cy="38" rx="13" ry="3.500" fill="#7fb58f"/><path d="M146 36L156 24" stroke="#d2b06e" stroke-width="4" stroke-linecap="round"/>
    ${T(160, 194, 'エジプトの いがくしょ：はの くすり', 13.5, '#fffdf8')}${T(160, 213, 'いまから やく 3500ねん まえ', 13, '#fffdf8')}`);

  const willow = (x, y, l, s = 1) => `<path d="M${x} ${y}q${6 * s} ${l * 0.5} ${2 * s} ${l}" stroke="#7a9a5c" stroke-width="1.800" fill="none"/>${rep(Math.floor(l / 9), i => `<path transform="translate(${R1(x + s * 4 * Math.sin((i + 1) * 9 / l * 3))} ${y + 6 + i * 9}) rotate(${i % 2 ? 28 : -28})" d="M0 0Q3 7 0 14Q-3 7 0 0Z" fill="${i % 2 ? '#8fb06b' : '#6f9a5a'}"/>`)}`;
  add('tp-fusayoji', '320 220', 'ふさようじは、やなぎのえだのかたほうをつぶしてブラシのようにし、はんたいがわはけずってつまようじにしたもの', `
    ${bg(220, '#d3dfc4')}<path d="M0 74H320V220H0Z" fill="#b98a5c"/><path d="M0 74H320V80H0Z" fill="#d6ab7c"/><path d="M0 126H320M0 176H320" stroke="#a5784c" stroke-width="2"/>
    ${[[14, 60], [34, 44], [54, 30], [266, 28], [286, 46], [306, 62]].map(([x, l], i) => willow(x, 0, l, i % 2 ? -1 : 1)).join('')}
    ${shadow(172, 125, 128, 5)}
    ${rep(13, i => { const a = -15 + i * 2.5; return `<path d="M78 ${R1(107 + a * 0.55)}Q52 ${R1(107 + a * 0.9)} ${28 + Math.abs(i - 6)} ${R1(107 + a * 1.5)}" stroke="${['#f0dcae', '#dcc08a', '#e8d09c'][i % 3]}" stroke-width="3" fill="none" stroke-linecap="round"/>`; })}
    <path d="M74 98H214L300 106.500Q304 108 300 109.500L214 116H74Q70 107 74 98Z" fill="#e3c48c"/><path d="M73 109H300L214 116H74Q73 113 73 109Z" fill="#bf9759"/><path d="M80 101.500H212L262 106" stroke="#f4e2b8" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M214 98L300 106.500L214 109Z" fill="#f0dcae"/>
    ${tag(160, 50, 'ふさようじ（やなぎの えだ）', 160, 101, 13)}
    ${tag(74, 146, 'つぶして ブラシ', 50, 107)}${tag(236, 146, 'けずって つまようじ', 284, 107)}
    ${shadow(46, 205, 34, 4)}<path d="M14 184H78Q74 206 58 206H34Q18 206 14 184Z" fill="#7fa3b8"/><path d="M50 206H58Q74 206 78 184H62Q62 200 50 206Z" fill="#5c8299"/><path d="M20 184Q34 166 46 166T72 184Z" fill="${WHITE}"/><path d="M46 166Q58 166 72 184H54Q56 174 46 166Z" fill="#dde3e2"/><ellipse cx="46" cy="184" rx="32" ry="4" fill="#a9c4d2"/><path d="M22 183Q34 167 46 167T70 183Q46 188 22 183Z" fill="${WHITE}"/>
    ${T(94, 200, 'まえは しおで みがいて いた', 13, '#fffdf8', 'start')}`);

  add('tp-boshu-suna', '320 226', 'ちょうじやのはみがきこは、ぼうしゅうのうみべのこまかいすなに、ちょうじなどのかおりをまぜたこな', `
    ${bg(226, '#d6e8ec')}${cloud(270, 22, 0.8)}
    <path d="M0 62Q40 40 92 62Z" fill="#8fb583"/><path d="M0 62H320V104H0Z" fill="#6fa5bd"/><path d="M20 74q8 -4 16 0t16 0M190 70q8 -4 16 0t16 0M120 82q8 -4 16 0t16 0M270 80q8 -4 16 0t16 0" stroke="#cde2e8" stroke-width="2.200" fill="none" stroke-linecap="round"/>
    <path d="M0 100Q50 90 110 100T220 98T320 94V226H0Z" fill="#fff" opacity=".8"/><path d="M0 106Q50 96 110 106T220 104T320 100V226H0Z" fill="#e6d2a6"/><path d="M0 184Q120 172 320 186V226H0Z" fill="#d3ba88"/>
    ${shadow(78, 176, 66, 7)}<path d="M14 176Q42 128 70 122Q84 120 96 130Q124 148 142 176Q78 184 14 176Z" fill="#f3e4bf"/><path d="M84 122Q124 146 142 176Q116 181 92 180Q112 152 84 122Z" fill="#d6bd88"/>${[[50, 150], [62, 162], [78, 144], [40, 168], [72, 172], [96, 166], [106, 156], [88, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#b79a62"/>`).join('')}
    ${[[52, 58, -24], [80, 54, 6], [108, 60, 30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-3 0H3L1.800 24Q0 27 -1.800 24Z" fill="#7d4f35"/><path d="M0 2L-8 -5M0 2L8 -5M0 2L-3 -8M0 2L4 -8" stroke="#6b412b" stroke-width="3.500" stroke-linecap="round"/><circle cy="-5" r="5" fill="#a9714d"/><circle cx="-1.500" cy="-6.500" r="2" fill="#c89672"/></g>`).join('')}
    ${arrow(80, 116, 180, 14, '#c97f3e', 7)}${arrow(182, 136, 90, 24, '#c97f3e', 9)}
    ${shadow(244, 184, 52, 7)}
    <path d="M200 74H290L294 182H196Z" fill="#f6edd8"/><path d="M272 74H290L294 182H272Z" fill="#dccbaa"/><path d="M200 74L208 62H282L290 74Z" fill="#e6d8b9"/><path d="M200 74H290V84H200Z" fill="#c9634e"/>
    <rect x="212" y="98" width="62" height="58" fill="#fffdf8"/><path d="M212 98h62v58h-62z" fill="none" stroke="#c9634e" stroke-width="2"/>${T(243, 122, 'たいみん', 13, '', 'middle', 700)}${T(243, 144, 'こうやく', 13, '', 'middle', 700)}
    <path d="M202 184Q214 170 228 184Z" fill="#f3e4bf"/>
    ${tag(84, 24, '＋ ちょうじ（クローブ）', 81, 47)}${tag(92, 206, 'ぼうしゅうの うみべの すな', 60, 160)}${tag(248, 206, 'こなの はみがき', 216, 181)}`);

  // えどの ひと：まげ
  const edo = (x, y, s, o) => `${person(x, y, s, { legs: true, hair: '#3f3a36', ...o })}<rect x="${x - 3 * s}" y="${y - 45 * s}" width="${6 * s}" height="${6 * s}" rx="${2.5 * s}" fill="#3f3a36"/><path d="M${x - 7 * s} ${y - 15 * s}h${14 * s}l${s} ${10 * s}h${-16 * s}z" fill="${o.top}"/><path d="M${x - 7.2 * s} ${y - 15.5 * s}h${14.4 * s}v${3 * s}h${-14.4 * s}z" fill="#3f4d66"/>`;
  const packs = (x, y, n, w = 9, h = 12) => rep(n, i => `<path d="M${x + i * (w + 2)} ${y}h${w}v${h}h${-w}z" fill="${['#f6edd8', '#e8a69a', '#a9cfe0', '#f0cf73', '#b5d3a8'][(i * 3 + y) % 5]}"/><path d="M${x + i * (w + 2)} ${y}h${w}v3h${-w}z" fill="${['#c9634e', '#5a4334', '#4f7fa8'][(i + y) % 3]}"/>`);
  add('tp-edo-shop', '320 234', '1800ねんだいのはじめには100しゅるいをこえ、こまものやや、せんとう、おてらやじんじゃのけいだいでうられた', `
    ${bg(234, '#d9e8ea')}${cloud(238, 24, 0.7)}<path d="M200 128Q250 70 320 92V170H200Z" fill="#8fb583"/><rect y="164" width="320" height="70" fill="#d3bb91"/><path d="M0 164H320V168H0Z" fill="#e3cfa9"/>
    <path d="M6 74H106V166H6Z" fill="#a97b52"/><path d="M12 84H100V166H12Z" fill="#6b4a35"/><path d="M0 76L12 50H100L112 76Z" fill="#6f7f88"/><path d="M0 76H112V70H3Z" fill="#54636b"/><path d="M24 50L16 70M42 50L38 70M62 50V70M80 50L84 70" stroke="#8d9ca4" stroke-width="2"/>
    ${[84, 102, 120].map(y => `${packs(17, y, 7)}<rect x="12" y="${y + 12}" width="88" height="3.500" fill="#c9a27c"/>`).join('')}
    <path d="M118 66H204V166H118Z" fill="#ddc49b"/><path d="M112 68L126 38Q161 24 196 38L210 68Z" fill="#6f7f88"/><path d="M112 68H210L207 62H115Z" fill="#54636b"/><path d="M136 78H186V166H136Z" fill="#6b4a35"/><path d="M134 76H188V108H134Z" fill="#4f7fa8"/><path d="M152 76V108M170 76V108" stroke="#3d6688" stroke-width="2"/>${T(161, 100, 'ゆ', 21, '#fffdf8', 'middle', 700)}
    ${packs(138, 126, 4)}<rect x="134" y="138" width="54" height="5" fill="#c9a27c"/><path d="M138 143v22M183 143v22" stroke="#a97b52" stroke-width="4"/>
    <path d="M226 58V166M294 58V166" stroke="#c9634e" stroke-width="8"/><path d="M297 58V166" stroke="#a84c39" stroke-width="3"/><path d="M216 56Q260 64 304 56V46Q260 54 216 46Z" fill="#c9634e"/><path d="M216 46Q260 54 304 46V42Q260 50 216 42Z" fill="#4a4f52"/><path d="M220 74H300V80H220Z" fill="#b8503c"/>
    <path d="M240 108L246 96H290L296 108Z" fill="#e9dcc0"/><path d="M251 96h9l-1 12h-10zM271 96h9l5 12h-10z" fill="#c9634e"/><path d="M243 108V166M293 108V166" stroke="#8a6449" stroke-width="3"/>${packs(247, 128, 4)}<path d="M240 140H296V154H240Z" fill="#c9a27c"/><path d="M240 150H296V154H240Z" fill="#a97b52"/>
    ${edo(86, 182, 1.05, { top: '#5f9f7f' })}${edo(200, 182, 1, { top: '#8a6f9a' })}${edo(224, 184, 0.98, { top: '#c98a4e' })}
    ${tag(56, 28, 'こまものや', 56, 60)}${tag(162, 20, 'せんとう', 162, 44)}${tag(256, 20, 'おてらや じんじゃ', 260, 51, 11.5)}
    ${T(160, 216, '100しゅるい いじょうの はみがきこ', 14.5, '', 'middle', 700)}`);

  // ---------- えのぐの チューブ ----------
  add('tp-bladder', '320 226', 'チューブのまえ、がかはえのぐをブタのぼうこうのふくろにつめてひもでしばり、びょうでつついてあなをあけてだした。あなはふさげず、よくやぶれた', `
    ${bg(226, '#ddd3c0')}<path d="M160 0H320V226H160Z" fill="#d5bfae"/><path d="M0 148H320V226H0Z" fill="#a97b52"/><path d="M0 148H320V153H0Z" fill="#c79a70"/>
    ${shadow(76, 171, 44, 6)}
    <path d="M72 74C78 88 60 88 44 104C26 124 28 160 52 168C68 173 88 173 100 168C124 158 126 122 108 104C94 88 76 90 80 74Z" fill="#e6c3a6"/><path d="M80 74C76 90 94 88 108 104C126 122 124 158 100 168C92 171 84 171 78 171C108 158 108 122 92 106C82 94 76 90 76 74Z" fill="#c99e80"/><path d="M42 122Q38 140 48 154" stroke="#f7e2cf" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M58 60Q76 50 94 60Q84 70 80 76H72Q68 70 58 60Z" fill="#dcb494"/>
    <path d="M69 74h14M69 79h14" stroke="#7d5a35" stroke-width="3.500" stroke-linecap="round"/><path d="M82 78q12 4 14 14" stroke="#7d5a35" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M113 128L134 124" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/><ellipse cx="136" cy="123.500" rx="4" ry="10" transform="rotate(-10 136 123.500)" fill="#b58a3e"/><ellipse cx="138" cy="123" rx="4" ry="9" transform="rotate(-10 138 123)" fill="#e5b844"/><path d="M113 128q-1 8 1 12q3 3 3 -2q0 -5 -4 -10z" fill="#4f7fa8"/>
    ${arrow(176, 112, 90, 14, '#c97f3e', 8)}
    ${shadow(250, 172, 52, 6)}<path d="M206 166Q220 156 250 160T306 168Q290 182 250 179T206 166Z" fill="#4f7fa8"/>
    <path d="M242 82C248 94 232 96 218 110C202 128 204 158 224 166C242 171 262 171 276 166C298 156 298 128 282 110C268 96 246 96 250 82Z" fill="#dcb494"/><path d="M250 82C246 96 268 96 282 110C298 128 298 156 276 166C268 169 258 169 252 169C282 156 280 126 264 111C254 100 246 98 246 82Z" fill="#c39576"/><path d="M229 68Q246 60 263 68Q254 77 250 84H242Q238 77 229 68Z" fill="#d1a686"/><path d="M239 82h14M239 87h14" stroke="#7d5a35" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M262 112L254 126L266 130L252 142L262 150L250 168Q272 172 280 164L276 146L284 138L272 128L276 116Z" fill="#4f7fa8"/><path d="M262 118L260 126L270 132L260 142L268 152L262 166" stroke="#7fb0d0" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tag(50, 18, 'ひもで しばる', 72, 74)}${tag(112, 43, 'びょうで つつく', 136, 118, 11.5)}
    ${tag(84, 198, 'ブタの ぼうこうの ふくろ', 60, 158)}${tag(246, 28, 'ふさげない・やぶれる', 264, 122)}${ng(300, 90, 11)}${tag(246, 204, 'えのぐ', 226, 172)}`);

  const beret = (x, y, s, c = '#4a5568') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9.500 -35.500C-13 -42 -5 -46 2 -45C10 -44 12 -39 9 -35.500Q0 -38.500 -9.500 -35.500Z" fill="${c}"/>`;
  add('tp-rand-tube', '320 232', '1841ねん、がかのランドが、えのぐがかわかないスズのチューブをはつめいした。がかがそとでえをかけるようになった', `
    ${bg(232, '#cfe4ea')}${cloud(166, 62, 0.7)}${sun(292, 28, 12)}
    <path d="M0 120Q60 78 130 112T320 92V160H0Z" fill="#a9c79a"/><path d="M118 118Q190 106 320 112V136H128Z" fill="#8dbbd3"/><path d="M0 134Q120 120 320 134V232H0Z" fill="#8fb583"/>${tree(24, 124, 1.1)}${tree(120, 118, 0.8, '#6fa877')}
    <path d="M222 140L204 194M282 140L300 194M252 140V186" stroke="#8a6449" stroke-width="4.500" stroke-linecap="round"/><path d="M252 62V74" stroke="#8a6449" stroke-width="5"/>
    <rect x="208" y="72" width="88" height="66" fill="#fffdf8"/><path d="M212 76H292V134H212Z" fill="#cfe4ea"/><circle cx="278" cy="88" r="6" fill="#f2cf6b"/><path d="M212 112Q240 96 262 108T292 104V134H212Z" fill="#a9c79a"/><path d="M232 114H292V122H240Z" fill="#8dbbd3"/><circle cx="224" cy="108" r="8" fill="#5f9f7f"/><path d="M212 122H292V134H212Z" fill="#8fb583"/><path d="M204 138H300V143H204Z" fill="#a97b52"/>
    ${shadow(178, 196, 20, 4)}${person(178, 196, 1.7, { top: '#6a78a0', bottom: '#5a5046', hair: '#6b4a35', arm: arms('#6a78a0', [-9, -14], [15, -27]) })}${beret(178, 196, 1.7, '#8f4f43')}<path d="M202 152L213 139" stroke="#8a6449" stroke-width="2.600" stroke-linecap="round"/><circle cx="213" cy="139" r="2.500" fill="#5f9f7f"/><path d="M144 168q14 -8 22 2q4 10 -10 12q-14 0 -12 -14z" fill="#d9b07b"/><circle cx="150" cy="172" r="2.500" fill="#c9634e"/><circle cx="157" cy="170" r="2.500" fill="#e5b844"/><circle cx="154" cy="178" r="2.500" fill="#4f7fa8"/>
    ${shadow(66, 190, 60, 5)}${tu(16, 170, 74, 20, { ...TIN, band: '#d98472' })}<path d="M36 170h38" stroke="#fbf1d9" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    ${tag(76, 24, '1841ねん ランド', null, null, 13)}${tag(76, 134, 'スズの えのぐ チューブ', 60, 153, 11.5)}
    ${T(66, 215, 'かわかない！', 14, '', 'middle', 700)}${tag(246, 48, 'そとで えが かける', null, null, 12)}`);

  add('tp-paint-tube-idea', '320 236', 'はいしゃのむすこルシアスは、パリでがかがチューブからえのぐをしぼりだすのをみて、はみがきにつかうことをおもいついた', `
    ${room(236, 186, '#e9dcc6', '#b98e63')}
    <rect x="14" y="22" width="92" height="78" fill="#fffdf8"/><path d="M19 27H101V95H19Z" fill="#cfe4ea"/><path d="M19 95V72H34L38 58H64L68 72H78V64L84 54H101V95Z" fill="#8d9ca8"/><path d="M19 95V74H68V95Z" fill="#e8dcc4"/><path d="M78 95V68H101V95Z" fill="#dccdb0"/><path d="M44 63h5v7h-5zM54 63h5v7h-5zM27 80h5v9h-5zM39 80h5v9h-5zM51 80h5v9h-5zM85 75h5v9h-5z" fill="#6f8794"/><path d="M42 58v-8h5v8M90 54v-7h5v7" fill="#b8705a"/><path d="M60 27V95" stroke="#fffdf8" stroke-width="4"/>
    ${shadow(58, 206, 28, 4)}${person(58, 206, 2.15, { top: '#e0a55f', bottom: '#5a5046', hair: '#6b4a35', arm: arms('#e0a55f', [13, -13], [20, -21]) })}${beret(58, 206, 2.15, '#4f6f8c')}
    ${shadow(142, 208, 34, 4)}<path d="M112 184L104 208M170 184L178 208" stroke="#7d5a35" stroke-width="5" stroke-linecap="round"/><rect x="102" y="178" width="78" height="8" rx="2" fill="#8a6449"/><path d="M112 178Q114 168 138 168T170 175Q170 179 160 178Z" fill="#dcb47e"/><circle cx="160" cy="174" r="3" fill="#e5b844"/><circle cx="126" cy="173" r="3" fill="#4f7fa8"/>
    ${tu(98, 146, 30, 11, { ...TIN, band: '#d98472', cap: '#969fa2', cd: '#7d878b' }, 18)}<path d="M138 159Q147 162 145 168Q142 175 150 174" stroke="#c9634e" stroke-width="5.500" fill="none" stroke-linecap="round"/><circle cx="101" cy="161" r="4.300" fill="#f3cfae"/>
    ${shadow(242, 206, 28, 4)}${person(242, 206, 2.15, { top: '#4f6f8c', bottom: '#4a4f5c', hair: '#8a5f3f', arm: arms('#4f6f8c', DOWN, [13, -29]), mouth: 'M-2 -28Q0 -25 2 -28' })}<path d="M242 154l-5 6l5 14l5 -14z" fill="#c9634e"/>
    <path d="M198 40H296Q308 40 308 52V78Q308 90 296 90H198Q186 90 186 78V52Q186 40 198 40Z" fill="#fffdf8"/><circle cx="218" cy="97" r="5" fill="#fffdf8"/><circle cx="224" cy="107" r="3" fill="#fffdf8"/>
    ${tu(204, 65, 62, 16, { ...BLUE, band: '#8fcab4', cap: '#5f9f7f', cd: '#477f63' })}<path d="M288 65q8 -1 8 6" stroke="#8fcab4" stroke-width="7" fill="none" stroke-linecap="round"/>${tooth(234, 65, 0.38)}
    ${T(247, 27, 'ひらめいた！', 16, '#a84c39', 'middle', 700)}
    ${tag(151, 118, 'はみがきも チューブに', 200, 84, 11.5)}
    ${tag(58, 222, 'パリの がか', null, null, 12.5)}${tag(242, 222, 'むすこの ルシアス', null, null, 12.5)}`);

  // えの ない チューブを たてて ならべる
  add('tp-sheffield-creme', '320 230', '1880ねん、シェフィールドはかいしゃをつくり、はみがきをチューブでうりだした。1892ねんからはチューブもじぶんでつくった', `
    ${bg(230, '#d6e6ea')}<path d="M164 0H320V230H164Z" fill="#e6dccb"/><path d="M0 172H164V230H0Z" fill="#c4b594"/><path d="M164 172H320V230H164Z" fill="#a98a66"/>
    <path d="M14 70H104V174H14Z" fill="#c67f66"/><path d="M90 70H104V174H90Z" fill="#a5624c"/><path d="M8 62H110V72H8Z" fill="#8a5a48"/><path d="M14 84h76M14 98h76M14 112h76" stroke="#b56f57" stroke-width="1.500"/>${[24, 46, 68].map(x => `<rect x="${x}" y="82" width="14" height="22" fill="#cfe4ea"/><path d="M${x + 7} 82v22M${x} 93h14" stroke="#fffdf8" stroke-width="1.600"/>`).join('')}
    <path d="M18 116H88V124H18Z" fill="#fbf1d9"/><rect x="22" y="130" width="36" height="30" fill="#f6e6b8"/><path d="M22 150h36v4h-36z" fill="#8a6449"/>${[28, 38, 48].map(x => `<rect x="${x}" y="136" width="5" height="14" rx="1" fill="#e2999a"/>`).join('')}<rect x="66" y="130" width="18" height="44" fill="#7d5a35"/><circle cx="80" cy="152" r="1.600" fill="#e5b844"/>
    ${person(136, 178, 1.3, { top: '#5a5f70', bottom: '#4a4f5c', hair: '#8a8178' })}
    ${shadow(70, 195, 60, 4)}${tu(14, 179, 80, 16, { ...TIN, c: '#dfe3e2', band: '#e2999a', bd: '#c9777a', cap: '#c9777a', cd: '#a65b60' })}
    <rect x="196" y="58" width="104" height="24" rx="3" fill="#6f7f88"/><rect x="196" y="58" width="104" height="7" rx="3" fill="#93a5a8"/><path d="M204 82h12v90h-12zM282 82h12v90h-12z" fill="#5d6c75"/><path d="M204 82h4v90h-4zM282 82h4v90h-4z" fill="#8d9ca4"/>
    <rect x="240" y="82" width="18" height="24" fill="#b7bdbf"/><rect x="250" y="82" width="8" height="24" fill="#8d9ca4"/><rect x="234" y="104" width="30" height="8" fill="#5d6c75"/>${arrow(272, 112, 180, 18, '#e09d62', 5)}
    <path d="M190 158H308V168H190Z" fill="#8a6449"/><path d="M190 158H308V161H190Z" fill="#b0835a"/>
    ${up(249, 113, 33, 9, TIN)}${up(226, 118, 28, 8, TIN)}${up(272, 118, 28, 8, TIN)}
    ${person(184, 182, 1.3, { top: '#6a98bd', bottom: '#5a5046' })}${[214, 236, 258, 280, 302].map(x => tu(x - 8, 184, 14, 6, TIN, -8)).join('')}
    ${tag(82, 20, '1880', null, null, 13)}${T(82, 50, 'シェフィールドの かいしゃ', 12.5)}${tag(242, 20, '1892〜', null, null, 13)}
    ${T(82, 208, 'さいしょの', 12)}${T(82, 223, 'チューブ はみがき', 12.5)}${T(242, 212, 'チューブも じぶんで', 13, '#fffdf8')}`);

  add('tp-jar-to-tube', '320 222', 'コルゲートしゃは1873ねんにガラスのびん、1896ねんにチューブではみがきをうりだした', `
    ${bg(222, '#c9b79a')}<path d="M0 0H320V14H0Z" fill="#8a6449"/><path d="M0 14H320V18H0Z" fill="#6b4a35"/>${rep(8, i => `<path d="M${i * 42} 18V160" stroke="#bda988" stroke-width="2"/>`)}
    <rect y="156" width="320" height="66" fill="#8a6449"/><rect y="156" width="320" height="7" fill="#b0835a"/><path d="M14 176H146V214H14ZM174 176H306V214H174Z" fill="#7a563d"/>
    <path d="M42 150Q42 158 50 158H106Q114 158 114 150V82H42Z" fill="#cfe3e6"/><path d="M48 96H108V146Q108 152 102 152H54Q48 152 48 146Z" fill="#f2b9b4"/><ellipse cx="78" cy="96" rx="30" ry="4" fill="#f9d8d3"/><path d="M98 84H114V150Q114 158 106 158H96Q100 152 98 84Z" fill="#7d99a6" opacity=".35"/><path d="M53 92V146" stroke="#fffdf8" stroke-width="4.500" stroke-linecap="round" opacity=".9"/><rect x="60" y="110" width="38" height="28" rx="2" fill="#fbf1d9"/><path d="M66 118h26M66 124h26M66 130h16" stroke="#a9714d" stroke-width="2.500"/>
    <rect x="38" y="64" width="80" height="18" rx="4" fill="#b7bdbf"/><rect x="38" y="74" width="80" height="8" rx="4" fill="#8d9ca4"/><path d="M44 68h50" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${arrow(166, 118, 90, 26, '#e0a55f', 9)}
    ${shadow(236, 159, 66, 5)}${tu(178, 136, 92, 22, { ...TIN, c: '#dfe3e2', band: '#d98472', bd: '#c9634e', cap: '#c9634e', cd: '#a84c39' })}<path d="M206 132h48M206 140h30" stroke="#fbf1d9" stroke-width="4" stroke-linecap="round"/>
    <path d="M188 100h26v-22h-26zM222 100h26v-22h-26zM256 100h26v-22h-26z" fill="#e9dcc6"/><path d="M188 78h26v6h-26zM222 78h26v6h-26zM256 78h26v6h-26z" fill="#d98472"/><rect x="176" y="100" width="118" height="6" fill="#8a6449"/>
    ${tag(160, 40, 'コルゲートしゃ', null, null, 13.5)}
    ${tag(78, 194, '1873 びん', null, null, 14)}${tag(238, 194, '1896 チューブ', null, null, 14)}`);

  // ---------- にほん ----------
  const coin = (x, y, r = 6) => `<circle cx="${x}" cy="${y + 1.5}" r="${r}" fill="#8a5a34"/><circle cx="${x}" cy="${y}" r="${r}" fill="#c98a55"/><circle cx="${x}" cy="${y}" r="${r * 0.66}" fill="#dba775"/>`;
  add('tp-shiseido-jar', '320 238', '1888ねん、しせいどうがにほんではじめてのねりはみがきをうりだした。とうきのいれもので25せん。こなは1ふくろ2〜3せんだった', `
    ${bg(238, '#e8dcc3')}<path d="M0 0H320V8H0ZM104 0h6V108h-6zM212 0h6V108h-6z" fill="#b08a62"/><path d="M0 52H320" stroke="#cbb48e" stroke-width="3"/>
    <rect y="104" width="320" height="134" fill="#b07c52"/><rect y="104" width="320" height="6" fill="#d0a077"/><path d="M0 172H320" stroke="#9c6b44" stroke-width="2"/>
    ${shadow(90, 143, 62, 8)}
    <path d="M36 84V122Q36 144 90 144T144 122V84Z" fill="#f4f2ea"/><path d="M116 88H144V122Q144 138 112 143Q122 124 116 88Z" fill="#cdd5d6"/><ellipse cx="90" cy="84" rx="54" ry="14" fill="#dfe4e3"/><ellipse cx="90" cy="85" rx="47" ry="10.500" fill="#f2b9b4"/><path d="M62 85q12 -10 26 -4t28 1" stroke="#fbdcd8" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M36 98Q48 112 90 112T144 98V103Q132 117 90 117T36 103Z" fill="#6a98bd"/><path d="M80 128q10 -9 20 0q-10 9 -20 0z" fill="#6a98bd"/>
    <path d="M134 140Q152 128 172 134L176 146Q156 154 138 150Z" fill="#dfe4e3"/><path d="M137 147Q156 143 176 143V147Q156 155 138 151Z" fill="#aebabd"/>
    ${shadow(246, 144, 34, 6)}<path d="M220 74H270L274 142H216Z" fill="#f3e4bf"/><path d="M258 74H270L274 142H256Z" fill="#d3bd8c"/><path d="M220 74L226 64H264L270 74Z" fill="#e2cf9f"/><path d="M220 74H270V82H220Z" fill="#c9634e"/><circle cx="240" cy="108" r="12" fill="#c9634e"/>${tooth(240, 107, 0.4)}<path d="M200 144Q212 132 224 144Z" fill="#fbf6e6"/>
    ${rep(25, i => coin(50 + (i % 9) * 12, 184 + Math.floor(i / 9) * 13, 5.5))}${coin(236, 190, 5.5)}${coin(248, 190, 5.5)}<g opacity=".5">${coin(260, 190, 5.5)}</g>
    ${tag(160, 24, '1888ねん にほん はじめての ねり はみがき', null, null, 12.5)}
    ${tag(82, 54, 'とうきの いれもの', 60, 92)}${tag(248, 48, 'こな 1ふくろ', 248, 72)}
    ${T(98, 171, '25せん', 15, '#fffdf8', 'middle', 700)}${T(248, 171, '2〜3せん', 15, '#fffdf8', 'middle', 700)}`);

  const three = (h, gy, cs, fs) => `${[0, 1, 2].map(i => `<rect x="${i * 107}" width="107" height="${h}" fill="${cs[i]}"/><rect x="${i * 107}" y="${gy}" width="107" height="${h - gy}" fill="${fs[i]}"/>`).join('')}`;
  const nexts = y => `<g class="lb">${[107, 214].map(x => `<circle cx="${x}" cy="${y}" r="9" fill="${WHITE}"/>${next(x - 3, y).replace(/7/g, '7')}`).join('')}</g>`;
  add('tp-lion-tube', '320 226', 'ライオンは1896ねんにこなのはみがき、1911ねんにチューブいりをだした。チューブはゆにゅう。1922ねんにチューブをにほんでつくれるようになった', `
    ${three(226, 140, ['#e8dcc3', '#cfe4ea', '#e0dccb'], ['#b98e63', '#c4b594', '#93a5a8'])}
    <path d="M0 48H107" stroke="#b08a62" stroke-width="5"/>${[8, 32, 56, 80].map(x => `<path d="M${x} 46V26H${x + 18}V46Z" fill="#f6edd8"/><path d="M${x} 26H${x + 18}V31H${x}Z" fill="#c9634e"/>`).join('')}
    ${shadow(52, 156, 34, 5)}<path d="M26 82H78L83 154H21Z" fill="#f3e4bf"/><path d="M66 82H78L83 154H64Z" fill="#d3bd8c"/><path d="M26 82L32 71H72L78 82Z" fill="#e2cf9f"/><path d="M26 82H78V90H26Z" fill="#c9634e"/>${tooth(46, 118, 0.62)}<path d="M66 156Q82 140 98 156Z" fill="#fbf6e6"/>
    <path d="M107 86H214V140H107Z" fill="#6fa5bd"/><path d="M114 98q6 -3 12 0t12 0M186 94q6 -3 12 0t10 0" stroke="#cde2e8" stroke-width="2" fill="none"/>
    <path d="M124 82H204L194 102H134Z" fill="#4a4f52"/><path d="M127 88H201L198 94H130Z" fill="#c9634e"/><path d="M140 82V70H184V82Z" fill="#fbf1d9"/><path d="M154 70V48H165V70Z" fill="#c9634e"/><path d="M154 48H165V54H154Z" fill="#4a4f52"/><path d="M160 44q4 -10 14 -8t16 -6" stroke="#fffdf8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M118 126H204V160H118Z" fill="#c79961"/><path d="M118 126H204V132H118Z" fill="#dfb985"/><path d="M118 146H204" stroke="#a97b48" stroke-width="2"/>${tu(130, 124, 42, 11, RED, -7)}
    <path d="M228 40H308V54H228Z" fill="#6f7f88"/><path d="M228 40H308V45H228Z" fill="#8d9ca4"/>${[240, 268, 296].map(x => `<rect x="${x - 5}" y="54" width="10" height="16" fill="#b7bdbf"/><rect x="${x}" y="54" width="5" height="16" fill="#8d9ca4"/><rect x="${x - 8}" y="68" width="16" height="5" fill="#5d6c75"/>`).join('')}
    ${[240, 268, 296].map(x => up(x, 88, 38, 10, { ...RED, d: '#c3cbcc' })).join('')}<path d="M214 140H320V148H214Z" fill="#5d6c75"/>${[230, 254, 278, 302].map(x => `<circle cx="${x}" cy="156" r="5" fill="#6f8087"/>`).join('')}
    <path d="M107 0V226M214 0V226" stroke="#fffaf0" stroke-width="3"/>${nexts(112)}
    ${T(53, 18, '1896', 14.5, '', 'middle', 700)}${T(160, 18, '1911', 14.5, '', 'middle', 700)}${T(267, 18, '1922', 14.5, '', 'middle', 700)}
    ${T(53, 184, 'こなの', 13)}${T(53, 202, 'はみがき', 13)}${T(160, 184, 'チューブいり', 13)}${T(160, 202, '（ゆにゅう）', 13)}${T(267, 184, 'にほんで', 13)}${T(267, 202, 'チューブを つくる', 11.8)}`);

  // ---------- ざいりょう ----------
  add('tp-tube-metal', '320 226', 'はじめのチューブはなまりやスズ。アルミのチューブをつくるきかいは1914ねんにドイツでできたが、アルミにかわったのは1940ねんだい', `
    ${three(226, 142, ['#d9cdb8', '#d3dad2', '#d8e6ec'], ['#a98a66', '#8fa09b', '#8fb0c0'])}
    ${shadow(54, 158, 44, 5)}${tu(12, 104, 58, 15, TIN, -8)}${tu(16, 140, 58, 15, { ...TIN, c: '#b3b8b7', d: '#878f90' }, 4)}
    <path d="M118 44H204V64H118Z" fill="#5d6c75"/><path d="M118 44H204V50H118Z" fill="#8d9ca4"/><path d="M122 64h11v82h-11zM189 64h11v82h-11z" fill="#6f7f88"/><path d="M122 64h4v82h-4zM189 64h4v82h-4z" fill="#93a5a8"/><circle cx="196" cy="54" r="13" fill="#4a565c"/><circle cx="196" cy="54" r="8" fill="#93a5a8"/><circle cx="196" cy="54" r="3" fill="#4a565c"/>
    <path d="M152 64h18v24h-18z" fill="#b7bdbf"/><path d="M162 64h8v24h-8z" fill="#8d9ca4"/>${arrow(180, 90, 180, 16, '#e09d62', 4.5)}<path d="M150 88h22v7h-22z" fill="#5d6c75"/>
    ${up(161, 96, 34, 10, ALU)}<path d="M114 144H208V154H114Z" fill="#4a565c"/><path d="M114 144H208V147H114Z" fill="#7d8d96"/>
    ${shadow(268, 158, 44, 5)}${tu(224, 72, 58, 15, ALU, -6)}${tu(224, 108, 58, 15, ALU, 3)}${tu(224, 143, 58, 15, ALU, -3)}${[[298, 50], [230, 88], [306, 122]].map(([x, y]) => `<path d="M${x} ${y - 7}l1.800 5.200l5.200 1.800l-5.200 1.800l-1.800 5.200l-1.800 -5.200l-5.200 -1.800l5.200 -1.800z" fill="#fffdf8"/>`).join('')}
    <path d="M107 0V226M214 0V226" stroke="#fffaf0" stroke-width="3"/>${nexts(112)}
    ${T(53, 22, 'はじめ', 14, '', 'middle', 700)}${T(160, 22, '1914', 14.5, '', 'middle', 700)}${T(267, 22, '1940ねんだい', 13.5, '', 'middle', 700)}
    ${T(53, 184, 'なまり・スズの', 12.5)}${T(53, 202, 'チューブ', 12.5)}${T(160, 184, 'アルミの きかい', 12.5)}${T(160, 202, '（ドイツ）', 12.5)}${T(267, 184, 'アルミに', 12.5)}${T(267, 202, 'いれかわる', 12.5)}`);

  add('tp-war-tube', '320 232', 'せんそうちゅうスズがたりなくなり、つかいおわったはみがきのチューブをあつめた。1941ねん9がつには、いれものやふたにブリキやアルミをつかうことがきんしされた', `
    ${bg(232, '#d8d9cd')}<path d="M0 116V72H30L48 54L66 72H112V60L134 44L156 60V116Z" fill="#b9b39f"/><path d="M0 72H26L48 50L70 72" stroke="#8f8976" stroke-width="5" fill="none"/><rect y="112" width="320" height="120" fill="#c2ac86"/><path d="M0 112H320V117H0Z" fill="#d6c4a3"/>
    ${person(32, 184, 1.7, { top: '#8a7a69', bottom: '#5a5f50', arm: arms('#8a7a69', DOWN, [13, -21]) })}${tu(48, 148, 22, 8, TIN, 8)}
    ${person(142, 184, 1.45, { top: '#a8786a', bottom: '#5a5f70', long: true, hair: '#4a3a30', arm: arms('#a8786a', [-13, -20], DOWNR) })}${tu(100, 146, 20, 7, TIN, 12)}
    ${shadow(92, 197, 44, 5)}
    ${tu(62, 170, 24, 8, TIN, -24)}${tu(92, 160, 24, 8, { ...TIN, c: '#b3b8b7' }, 32)}${tu(76, 166, 26, 8, TIN, 8)}${tu(58, 176, 26, 8, TIN, 12)}${tu(94, 178, 26, 8, TIN, -18)}
    <path d="M52 174H132L124 198H60Z" fill="#b0814c"/><path d="M52 174H132V180H50Z" fill="#cfa06a"/><path d="M112 180H130L124 198H110Z" fill="#8f6538"/><path d="M58 187H127" stroke="#94693a" stroke-width="2"/>
    <path d="M194 60V200M296 60V200" stroke="#7d5a35" stroke-width="7"/><path d="M180 48L245 30L310 48V56H180Z" fill="#6b4a35"/><rect x="184" y="56" width="122" height="128" fill="#a97b52"/><rect x="190" y="62" width="110" height="116" fill="#fbf1d9"/>
    ${T(245, 80, '1941ねん 9がつ', 13, '', 'middle', 700)}
    <path d="M206 98V122Q218 128 230 122V98Z" fill="#b7bdbf"/><path d="M222 98H230V122Q226 125 221 125Z" fill="#8d9ca4"/><ellipse cx="218" cy="98" rx="12" ry="4" fill="#dfe4e5"/><ellipse cx="272" cy="117" rx="15" ry="6" fill="#8d9ca4"/><path d="M257 108V117H287V108Z" fill="#8d9ca4"/><ellipse cx="272" cy="108" rx="15" ry="6" fill="#d5dadb"/>
    ${ng(245, 110, 11)}
    ${T(245, 139, 'ブリキ・アルミの', 12)}${T(245, 154, 'いれもの・ふたは', 12)}${T(245, 172, 'だめ', 14, '#b8503c', 'middle', 700)}
    ${tag(94, 22, 'からの チューブを あつめる', null, null, 12.5)}${tag(92, 214, 'スズの チューブ', 74, 183)}`);

  add('tp-laminate-1970', '320 222', '1950ねんだいにプラスチックのチューブ、1960ねんだいのはじめにラミネートチューブ。にほんでは1970ねんにライオンがラミネートチューブいりをうりだした', `
    ${three(222, 140, ['#dfe9d8', '#d3e2ec', '#f2dcc6'], ['#a9c08f', '#8fb0c8', '#cf9a68'])}
    <path d="M0 40H104M0 76H104M0 112H104M34 30V140M70 30V140" stroke="#fffdf8" stroke-width="2" opacity=".8"/>
    ${shadow(53, 141, 24, 4)}${up(53, 48, 68, 20, { ...GREEN, c: '#eef4e6', d: '#d5dfc9' })}
    ${shadow(160, 141, 26, 4)}${up(160, 48, 68, 20, BLUE)}
    <path d="M142 78H178V108H142Z" fill="#d5dadb"/><path d="M142 78H178V108H142Z" fill="none" stroke="#fffdf8" stroke-width="2"/><path d="M143 79H152V107H143Z" fill="#f0dcae"/><path d="M152 79H168V107H152Z" fill="#9aa9b1"/><path d="M156 79h5l-4 28h-4z" fill="#dfe7ea"/><path d="M168 79H177V107H168Z" fill="#f0dcae"/>
    <path d="M222 44H312M222 78H312" stroke="#b98350" stroke-width="4"/>${rep(5, i => `<path d="M${226 + i * 17} 42V34H${240 + i * 17}V42Z" fill="${['#8fb0c8', '#a9c08f', '#e5b844'][i % 3]}"/>`)}${rep(4, i => carton(226 + i * 22, 62, 14, 14, { cd: '#c97f3e', bd: '#e09d62', band: '#e09d62' }))}
    ${shadow(262, 158, 44, 5)}${tu(230, 133, 54, 17, { ...BLUE, band: '#e8a860', cap: '#c97f3e', cd: '#a5642c' })}${carton(228, 96, 66, 16, { cd: '#a5642c', bd: '#c97f3e', band: '#e8a860' })}
    <path d="M107 0V222M214 0V222" stroke="#fffaf0" stroke-width="3"/>${nexts(106)}
    ${T(53, 22, '1950ねんだい', 13.5, '', 'middle', 700)}${T(160, 22, '1960ねんだい', 13.5, '', 'middle', 700)}${T(267, 22, '1970', 14.5, '', 'middle', 700)}
    ${T(53, 180, 'プラスチックの', 12.5)}${T(53, 198, 'チューブ', 12.5)}${T(160, 180, 'ラミネート', 12.5)}${T(160, 198, 'チューブ', 12.5)}${T(267, 177, 'にほんで', 12.5)}${T(267, 193, 'ライオンが', 12.5)}${T(267, 209, 'うりだす', 12.5)}`);

  // ---------- フッかぶつ ----------
  const stained = (x, y, w, h, i) => `<path d="M${x} ${y}h${w}v${h - 7}q0 7 -${w / 2} 7t-${w / 2} -7z" fill="#fffdf8"/><path d="M${x + w - 4} ${y}h4v${h - 7}q0 5 -5 6.500z" fill="#dcd8c8"/><path d="M${x + 4} ${y + 9 + (i % 2) * 4}q5 -5 9 -1q3 4 -2 6q-6 2 -7 -5z" fill="#b5834f" opacity=".85"/><path d="M${x + 9} ${y + 21 + (i % 3) * 2}q4 -3 6 0q1 4 -3 4q-4 0 -3 -4z" fill="#c99b68" opacity=".85"/>`;
  add('tp-mckay-notice', '320 236', 'コロラドスプリングズのまちのひとのはには、ちゃいろいしみがおおかった。でもなぜか、むしばがすくなかった', `
    ${bg(236, '#d3e6ec')}<path d="M0 120L50 62L84 94L130 44L186 100L230 66L320 122V160H0Z" fill="#a99a92"/><path d="M130 44L186 100L160 110L138 84Z" fill="#8d7f79"/><path d="M130 44L112 64L122 62L130 70L138 62L150 64Z" fill="#fffdf8"/><path d="M50 62L40 74L50 72L60 72Z" fill="#fffdf8"/>
    <rect y="146" width="320" height="90" fill="#cdb78c"/><path d="M0 146H320V150H0Z" fill="#e0cda6"/>
    <path d="M0 104H36V148H0Z" fill="#c67f66"/><path d="M0 98H40V106H0Z" fill="#8a5a48"/><rect x="8" y="114" width="12" height="14" fill="#f6e6b8"/>
    ${shadow(54, 200, 24, 4)}${person(54, 200, 1.95, { top: '#fffdf8', bottom: '#5a5046', hair: '#6b4a35', arm: arms('#eeeae0', DOWN, [15, -20]) })}<path d="M83 161L94 152" stroke="#8d9ca4" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="149" r="6" fill="#8d9ca4"/><circle cx="98" cy="149" r="4" fill="#e6f3f6"/>
    <path d="M114 144L100 146L118 122Z" fill="#fbead3"/><rect x="108" y="38" width="204" height="106" rx="16" fill="#fbead3"/><path d="M108 100H312V128Q312 144 296 144H124Q108 144 108 128Z" fill="#f3cfae"/><path d="M108 54Q108 38 124 38H296Q312 38 312 54V104H108Z" fill="#f3cfae"/>
    <path d="M118 74Q164 58 210 68Q256 58 302 74Q280 130 210 130T118 74Z" fill="#d98a80"/><path d="M130 78Q210 66 290 78Q270 120 210 120T130 78Z" fill="#8e3b30"/>
    <path d="M160 116Q210 100 260 116Q240 121 210 121T160 116Z" fill="#e58f86"/>
    ${rep(6, i => stained(147 + i * 21, [77, 75, 74, 74, 75, 77][i], 20, [27, 30, 32, 32, 30, 27][i], i))}
    ${person(150, 196, 1.1, { top: '#c9634e', bottom: '#5a5f70' })}${person(182, 198, 1.1, { top: '#e5b844', bottom: '#5f9f7f', long: true })}${person(214, 196, 1.1, { top: '#6a98bd', bottom: '#5a5046', hair: '#a5714a' })}${person(244, 198, 0.9, { top: '#8a6f9a', bottom: '#4f6f8c', long: true, hair: '#6b4a35' })}${ok(282, 176, 13)}
    ${tag(60, 22, '1901ねん〜', null, null, 13)}${tag(216, 20, 'ちゃいろい しみの は', 200, 84, 13)}
    ${tag(70, 220, 'はいしゃの マッケイ')}${tag(226, 220, 'なぜか むしばが すくない', null, null, 12.5)}`);

  add('tp-water-fluoride', '320 236', '1931ねん、アルコアのかがくしゃチャーチルが、しみのおおいまちのみずに、フッかぶつがおおくはいっているのをみつけた', `
    ${bg(236, '#dfe5da')}<rect x="14" y="20" width="92" height="84" fill="#fffdf8"/><path d="M19 25H101V99H19Z" fill="#cfe4ea"/><path d="M19 84Q60 72 101 84V99H19Z" fill="#a9c79a"/><path d="M62 60L56 92M84 60L90 92M73 60V92M59 78H87" stroke="#7d8d96" stroke-width="2.500"/><path d="M56 40H90V60Q73 68 56 60Z" fill="#8fa3ad"/><path d="M78 40H90V60Q84 63 78 64Z" fill="#6f8794"/><path d="M54 41L73 30L92 41Z" fill="#c9634e"/><path d="M26 92V80L35 73L44 80V92Z" fill="#fbf1d9"/><path d="M24 81L35 71L46 81" stroke="#c9634e" stroke-width="3" fill="none"/>
    <rect y="166" width="320" height="70" fill="#a97b52"/><rect y="166" width="320" height="7" fill="#c79a70"/>
    ${shadow(60, 172, 34, 4)}<path d="M32 112H88L82 170H38Z" fill="#e6f3f6"/><path d="M34 126H86L82 168H38Z" fill="#9fcbdd"/><ellipse cx="60" cy="126" rx="26" ry="4" fill="#c3e0ea"/><path d="M76 112H88L82 170H74Z" fill="#7d99a6" opacity=".25"/><path d="M39 118L43 162" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round" opacity=".85"/>
    ${[[52, 138], [66, 134], [72, 148], [48, 154], [60, 162], [60, 147], [74, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.600" fill="#5f9f7f"/><circle cx="${x - 1}" cy="${y - 1}" r="1.300" fill="#c5e3cf"/>`).join('')}
    ${arrow(120, 142, 90, 18, '#c97f3e', 8)}
    ${person(166, 196, 2.4, { top: '#f6f3ea', bottom: '#5a5046', hair: '#7a6a5c', arm: arms('#c6cdc6', [-12, -17], [13, -25]) })}<path d="M166 139l-6 8l6 22l6 -22z" fill="#4f7fa8"/>
    <circle cx="158.800" cy="123" r="6" fill="none" stroke="#5a4334" stroke-width="1.600"/><circle cx="173.200" cy="123" r="6" fill="none" stroke="#5a4334" stroke-width="1.600"/>
    <rect y="172" width="320" height="64" fill="#a97b52"/><rect y="166" width="320" height="7" fill="#c79a70"/>
    <path d="M193 112H203V146Q203 152 198 152T193 146Z" fill="#e6f3f6"/><path d="M193 126H203V146Q203 152 198 152T193 146Z" fill="#9fcbdd"/><circle cx="197" cy="134" r="2" fill="#5f9f7f"/><circle cx="199" cy="142" r="2" fill="#5f9f7f"/><path d="M191 134h7" stroke="#f3cfae" stroke-width="5" stroke-linecap="round"/>
    <path d="M204 126L224 106V142Z" fill="#fffdf8" opacity=".7"/><circle cx="260" cy="110" r="44" fill="#5d6c75"/><circle cx="260" cy="110" r="39" fill="#b9dce8"/><path d="M299 110A39 39 0 0 1 232 137Q276 140 290 86Q299 96 299 110Z" fill="#8dc3dc"/>
    ${[[238, 92], [258, 82], [280, 96], [246, 114], [268, 112], [284, 122], [236, 130], [258, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.500" fill="#4f8a69"/><circle cx="${x - 1}" cy="${y - 1}" r="6" fill="#7fb58f"/><circle cx="${x - 2.500}" cy="${y - 2.500}" r="2" fill="#d5ecdc"/>`).join('')}
    ${tag(186, 20, '1931ねん チャーチル', 172, 98, 12.5)}${tag(251, 52, 'フッかぶつが おおい！', 258, 80, 11.5)}
    ${tag(60, 190, 'まちの みず', 60, 168)}${tag(166, 190, 'しらべる')}
    ${T(160, 224, 'しみの もとは みずの フッかぶつ', 14, '#fffdf8')}`);
})();
