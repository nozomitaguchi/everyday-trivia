// 場面の図 おうちのなか：ファスナーの れきし（zph）と ことば（zpw）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const f = v => Number(v.toFixed(1)), S = '#f3cfae', SD = '#e0ad86', G = '#e3b850', GD = '#b98a2c', RED = '#c9634e', RD = '#a04635';
  const B = (x, y, s, z = 15, c = '') => T(x, y, s, z, c, 'middle', 700);
  // スライダー：ひろい ほう（2つの くち）が うえ
  const slider = (x, y, k, r = 0, p = RED, pd = RD) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${r})` : ''} scale(${k})"><path d="M-23 -15Q-12 -19 0 -9Q12 -19 23 -15L16 17Q0 21 -16 17Z" fill="#b9c4c9"/><path d="M23 -15L16 17Q11 19 6 19L10 -16Q18 -18 23 -15Z" fill="#8c9aa1"/><path d="M-18 -12L-13 12" stroke="#edf3f5" stroke-width="3" stroke-linecap="round"/><rect x="-5" y="-6" width="10" height="13" rx="3" fill="#5f6d75"/><path d="M-6 1H6L9 38Q9 45 0 45T-9 38Z" fill="${p}"/><path d="M1 1H6L9 38Q9 45 0 45Q5 42 4 36Z" fill="${pd}"/><rect x="-3.500" y="28" width="7" height="9" rx="3.500" fill="#4a2a20" opacity=".5"/></g>`;
  // ファスナー（たて）。したは しまり、うえは sp だけ ひらく。はは 左右で はんぶん ずれる
  const zip = (cx, yT, yS, yB, sp, k = 1, o = {}) => {
    const { tape = '#f0e2b0', td = '#d3c182', L = G, R = GD, sl = 1, pull = RED, pd = RD } = o;
    const p = (s, d) => `M${f(cx + s * d * k)} ${yB}V${yS}${yT < yS ? `L${f(cx + s * (d * k + sp))} ${yT}` : ''}`;
    return `<g fill="none"><path d="${p(-1, 10)}${p(1, 10)}" stroke="${tape}" stroke-width="${f(13 * k)}"/><path d="${p(-1, 13)}${p(1, 13)}" stroke="${td}" stroke-width="${f(1.4 * k)}"/><path d="${p(-1, 3)}" stroke="${L}" stroke-width="${f(10 * k)}" stroke-dasharray="${f(3 * k)} ${f(4 * k)}"/><path d="${p(1, 3)}" stroke="${R}" stroke-width="${f(10 * k)}" stroke-dasharray="${f(3 * k)} ${f(4 * k)}" stroke-dashoffset="${f(3.5 * k)}"/></g>${sl ? slider(cx, yS, k, 0, pull, pd) : ''}`;
  };
  // よこむきの ファスナー。x0〜x1 が しまり、x1〜x2 が ひらく
  const hzip = (x0, x1, x2, y, sp, k, o) => `<g transform="translate(${x1} ${y}) rotate(90)">${zip(0, x1 - x2, 0, x1 - x0, sp, k, o)}</g>`;
  // ゆびで つまむ て。つまむ ところが (x, y)、うでは みぎへ
  const hand = (x, y, s = 1, r = 0, c = '#6a98bd') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M80 32L32 9L26 27L80 58Z" fill="${c}"/><path d="M34 7L12 -5Q2 -9 0 -3L-2 5Q-2 11 6 12L10 21Q16 25 28 25Z" fill="${S}"/><path d="M6 3L16 7M7 11L17 14" stroke="${SD}" stroke-width="2" stroke-linecap="round"/></g>`;
  // せびろの ひと
  const man = (x, y, s, o = {}) => {
    const { hat = 0, mous = 0, suit = 1, tie = RED, lap = '#2f343a' } = o;
    return person(x, y, s, o) + `<g transform="translate(${x} ${y}) scale(${s})">${suit ? `<path d="M-3.200 -24H3.200L0 -15.500Z" fill="${WHITE}"/><path d="M-1 -23H1L1.200 -18L0 -16L-1.200 -18Z" fill="${tie}"/><path d="M-3.200 -24L0 -15.500L-4.600 -19ZM3.200 -24L0 -15.500L4.600 -19Z" fill="${lap}"/>` : ''}${mous ? `<path d="M-3.400 -27Q-1.500 -29.300 0 -28.200Q1.500 -29.300 3.400 -27Q0 -26.600 -3.400 -27Z" fill="${mous}"/>` : ''}${hat ? `<path d="M-8 -36.500C-8.500 -47 8.500 -47 8 -36.500Z" fill="${hat}"/><rect x="-11.500" y="-38" width="23" height="2.800" rx="1.400" fill="${hat}"/><path d="M-7.900 -39.500H7.900" stroke="${WHITE}" stroke-width="1.300" opacity=".45"/>` : ''}</g>`;
  };
  // ゴムの ながぐつ（よこむき、つまさきは みぎ）。zip は すじ
  const boot = (x, y, s, z = '', c = ['#4d565b', '#353d42', '#6d787e']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M2 0H58Q62 0 62 6V80Q63 96 80 101L98 107Q110 112 110 134H2Q-3 132 -1 124Q8 96 0 8Q-1 0 2 0Z" fill="${c[0]}"/><path d="M62 80Q63 96 80 101L98 107Q110 112 110 134H64Q92 124 68 102Q58 92 62 80Z" fill="${c[1]}"/><path d="M8 14Q18 70 10 122" stroke="${c[2]}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-2 -2H64V8H-2Z" fill="${c[2]}"/><path d="M-3 132H111V143H42V140H32V143H-3Z" fill="#2b3135"/>${z}</g>`;
  const purse = (x, y, w, h, c = RED, d = RD) => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="8" fill="#2a2924" opacity=".2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${d}"/><path d="M${x + 8} ${y}H${x + w - 8}Q${x + w} ${y} ${x + w} ${y + 8}V${y + h - 12}Q${x + w - 1} ${y + h - 5} ${x + w - 10} ${y + h - 5}H${x + 8}Q${x} ${y + h - 5} ${x} ${y + h - 13}V${y + 8}Q${x} ${y} ${x + 8} ${y}Z" fill="${c}"/>`;
  const say = (x, y, s, tx, ty, z = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : 1), 0) * z + 18; return `<g class="lb"><path d="M${x - 6 + (tx - x) * 0.3} ${y + 8}H${x + 6 + (tx - x) * 0.3}L${tx} ${ty}Z" fill="${WHITE}"/><rect x="${f(x - w / 2)}" y="${y - 13}" width="${f(w)}" height="26" rx="13" fill="${WHITE}"/>${B(x, y + z * 0.36, s, z)}</g>`; };
  // すうじの はいった 名札（はばを つめる）
  const pl = (x, y, s, z = 13) => { const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9.]/.test(c) ? 0.62 : 1), 0) * z + 16; return `<g class="lb"><rect x="${f(x - w / 2)}" y="${f(y - z * 0.8)}" width="${f(w)}" height="${f(z * 1.6)}" rx="${f(z * 0.8)}" fill="${WHITE}"/>${B(x, f(y + z * 0.36), s, z)}</g>`; };
  // とっきょの しょるい
  const paper = (x, y, w, h, r = 0, seal = 1) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M3 4H${w + 3}V${h + 4}H3Z" fill="#2a2924" opacity=".2"/><rect width="${w}" height="${h}" fill="${WHITE}"/><path d="M${w * 0.14} ${h * 0.14}H${w * 0.86}M${w * 0.14} ${h * 0.26}H${w * 0.86}M${w * 0.14} ${h * 0.38}H${w * 0.6}" stroke="#c4bba6" stroke-width="${f(h * 0.045)}"/>${seal ? `<circle cx="${w * 0.74}" cy="${h * 0.76}" r="${f(h * 0.11)}" fill="${RED}"/><circle cx="${w * 0.74}" cy="${h * 0.76}" r="${f(h * 0.06)}" fill="#e08a76"/>` : ''}</g>`;
  // はを テープに つける きかい。(x, y) は ゆか
  const mach = (x, y, s, c = ['#7f9a92', '#5d776f', '#a5bcb4'], out = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(2, 0, 38, 5)}<path d="M-26 -34H26V0H18V-10H-18V0H-26Z" fill="${c[1]}"/><path d="M-30 -74H22V-32H-30Z" fill="${c[0]}"/><path d="M22 -74L32 -80V-38L22 -32Z" fill="${c[1]}"/><path d="M-30 -74L-20 -80H32L22 -74Z" fill="${c[2]}"/><path d="M-12 -80V-98" stroke="#5f6d75" stroke-width="4"/><circle cx="-12" cy="-100" r="13" fill="#e8d9ae"/><circle cx="-12" cy="-100" r="8" fill="none" stroke="#cdb673" stroke-width="1.500"/><circle cx="-12" cy="-100" r="4" fill="#8a6449"/><path d="M1 -100V-46" stroke="#e8d9ae" stroke-width="5"/><circle cx="-15" cy="-54" r="12" fill="#39464a"/><circle cx="-15" cy="-54" r="8.500" fill="#b9c4c9"/><path d="M-15 -62V-46M-23 -54H-7" stroke="#39464a" stroke-width="2.400"/><rect x="-5" y="-66" width="18" height="24" rx="2" fill="#d5dee1"/><path d="M7 -66H13V-42H7Z" fill="#9dabb1"/>${out ? `<path d="M3 -42V-16Q3 -7 12 -7H20" stroke="#f0e2b0" stroke-width="9" fill="none"/><path d="M3 -42V-16Q3 -7 12 -7H20" stroke="${GD}" stroke-width="4" stroke-dasharray="1.800 1.600" fill="none"/>` : ''}</g>`;

  // ---------- zph-guide ----------
  {
    const px = y => 102 + 46 * y / 132, cl = (x, y, r, q, c, d) => `<g transform="translate(${f(x)} ${y}) rotate(${r}) scale(${q} 1)"><rect x="-15" y="-4" width="27" height="8" rx="4" fill="${c}"/><path d="M-15 1H12Q12 4 8 4H-11Q-15 4 -15 1Z" fill="${d}"/></g>`;
    let c = '';
    for (let y = 10; y < 128; y += 20) c += cl(px(y), y, -19, 1, '#8dbbd3', '#4f7fa8') + cl(320 - px(y), y, 19, -1, '#eab184', '#bf7a3f');
    for (let y = 142; y < 240; y += 20) c += cl(154, y, 0, 1, '#8dbbd3', '#4f7fa8') + cl(166, y + 10, 0, -1, '#eab184', '#bf7a3f');
    add('zph-guide', '320 236', 'ジャドソンの とっきょの うごく あんない。まえの くちは 2つの みちに わかれ、うしろで 1つの みちに あわさる。いまの スライダーの せんぞ', `
      <defs><clipPath id="zph-guide-c"><path d="M90 62Q122 46 160 70Q198 46 230 62L204 190Q160 202 116 190Z"/></clipPath></defs>
      ${bg(236, '#4f3322')}<path d="M0 0H92L142 138V236H0Z" fill="#a8734f"/><path d="M320 0H228L178 138V236H320Z" fill="#8a5a3c"/><path d="M80 0L130 140V236M240 0L190 140V236" stroke="#d9b083" stroke-width="2" stroke-dasharray="6 4" fill="none"/><path d="M0 0H26Q14 120 34 236H0Z" fill="#bd8a63"/><path d="M320 0H296Q306 120 290 236H320Z" fill="#6f452c"/>
      <path d="M90 62Q122 46 160 70Q198 46 230 62L204 190Q160 202 116 190Z" fill="#2a2924" opacity=".3" transform="translate(5 6)"/><path d="M90 62Q122 46 160 70Q198 46 230 62L204 190Q160 202 116 190Z" fill="#c3cdd1"/><path d="M230 62L204 190Q180 197 160 197V70Q198 46 230 62Z" fill="#a3b0b6"/><path d="M98 66L120 182" stroke="#eef3f4" stroke-width="4" stroke-linecap="round"/>
      <g clip-path="url(#zph-guide-c)"><path d="M120 40L149 122Q160 138 160 152V210M200 40L171 122Q160 138 160 152" stroke="#59666d" stroke-width="35" fill="none"/></g><path d="M160 72L143 62L160 106L177 62Z" fill="#dfe6e8"/>
      ${c}${arrow(144, 42, 161, 20, '#8dbbd3', 6)}${arrow(176, 42, 199, 20, '#eab184', 6)}
      ${tag(50, 84, '2つの みち', 126, 84)}${tag(264, 116, 'うごく あんない', 209, 134)}${tag(262, 178, '1つに あわさる', 172, 178)}`);
  }

  // ---------- zph-1891-1893 ----------
  {
    const spokes = [0, 30, 60, 90, 120, 150].map(a => `<path transform="rotate(${a} 292 62)" d="M292 38V86"/>`).join('');
    add('zph-1891-1893', '320 214', 'ジャドソンの とっきょ。1891ねんに だして、1893ねんに みとめられた。どちらの としも まちがいでは ない', `
      <rect width="160" height="214" fill="#e6d2ae"/><rect x="160" width="160" height="214" fill="#bcd8e2"/>
      <rect x="92" y="44" width="58" height="60" fill="#a9845c"/>${[48, 63, 78].map(y => `<rect x="96" y="${y}" width="23" height="11" fill="#c9a27c"/><rect x="123" y="${y}" width="23" height="11" fill="#c9a27c"/>`).join('')}
      <rect y="164" width="160" height="50" fill="#d8bd97"/><rect x="160" y="164" width="160" height="50" fill="#dccda6"/>
      ${person(120, 152, 1.75, { top: '#6f7f88', bottom: '#4a4f52', hair: '#8a7a69' })}<rect x="84" y="120" width="76" height="46" fill="#8a5a3c"/><rect x="80" y="115" width="80" height="7" fill="#b0835a"/><rect x="92" y="128" width="26" height="30" fill="#7a4c31"/><rect x="126" y="128" width="26" height="30" fill="#7a4c31"/>
      ${man(42, 170, 1.9, { top: '#4f5d65', bottom: '#5a5048', hat: '#3f3a36', mous: '#5a4334', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L15 -21" stroke="#4f5d65" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="17" cy="-21" r="1.800" fill="#f3cfae"/>' })}${paper(74, 90, 26, 32, 8, 0)}
      <g fill="none" stroke="#f4f7f5" stroke-width="1.500"><circle cx="292" cy="62" r="24" stroke-width="3"/>${spokes}<path d="M292 62L278 110M292 62L306 110" stroke-width="3"/></g>
      <path d="M168 164V96H272V164Z" fill="#f2ecdc"/><path d="M162 98L220 72L278 98Z" fill="#fbf7ea"/><path d="M220 72L278 98H220Z" fill="#ddd3bb"/><path d="M178 104V160M194 104V160M246 104V160M262 104V160" stroke="#d5cab0" stroke-width="6"/><path d="M206 164V122Q220 106 234 122V164Z" fill="#8d9ca4"/>
      ${man(196, 170, 1.6, { top: '#4f5d65', bottom: '#5a5048', hat: '#3f3a36', mous: '#5a4334' })}${paper(205, 139, 22, 27, 6)}
      <rect x="244" y="138" width="66" height="32" fill="${RED}"/><path d="M244 138H310V146Q299 152 288 146T266 146T244 146Z" fill="#e08a76"/>${boot(260, 103, 0.24, '<path d="M30 8V124" stroke="#e3b850" stroke-width="8" stroke-dasharray="6 5"/>', ['#8a5a3c', '#6f452c', '#a8734f'])}
      <circle cx="160" cy="70" r="14" fill="${WHITE}"/>${next(157, 70)}
      ${pl(76, 24, '1891ねん', 15)}${pl(230, 24, '1893ねん', 15)}${T(78, 194, 'とっきょを だす', 13)}${T(240, 188, 'みとめられる', 13)}${T(240, 206, 'ばんぱくに だす', 13)}`);
  }

  // ---------- zph-europe ----------
  add('zph-europe', '320 208', '1911ねん、ヨーロッパでも にた とめぐの とっきょが とられたが、つくられる ことは なかったらしい', `
      ${bg(208, '#a97a52')}<path d="M0 52H320M0 118H320M0 176H320" stroke="#97693f" stroke-width="2"/>
      ${paper(28, 34, 106, 144, -4)}<g transform="rotate(-4 28 34)" fill="none"><path d="M54 112V154M54 112L44 94M62 112V154M62 112L72 94" stroke="#6f7f88" stroke-width="5"/><path d="M58 112V154" stroke="#6f7f88" stroke-width="7" stroke-dasharray="2 2.500"/></g>
      <path d="M142 150L112 176L108 188L120 183L150 158Z" fill="#3f3a36"/><path d="M112 176L108 188L120 183Z" fill="#e5c25a"/>
      <g transform="rotate(3 236 60)"><rect x="169" y="17" width="132" height="86" fill="#2a2924" opacity=".2"/><rect x="166" y="13" width="132" height="86" fill="#f7efdc"/><rect x="171" y="18" width="122" height="76" fill="#bcd8e2"/>${cloud(230, 32, 0.45)}
      <path d="M178 94V52L190 38L202 52V94Z" fill="#d98472"/><path d="M202 94V58H206V52H210V46H218V52H222V58H226V94Z" fill="#e5c98a"/><path d="M226 94V56L239 42L252 56V94Z" fill="#8fb7a4"/><path d="M256 94V48L264 22L272 48V94Z" fill="#c9b79a"/><path d="M264 22L272 48V94H264Z" fill="#ad9878"/><path d="M272 94V64H293V94Z" fill="#d98472"/><path d="M185 60v8M195 60v8M185 76v8M195 76v8M210 64v8M219 64v8M210 80v8M219 80v8M234 64v8M244 64v8M234 80v8M244 80v8M280 74v8M288 74v8" stroke="${WHITE}" stroke-width="4"/><circle cx="264" cy="56" r="4.500" fill="${WHITE}"/></g>
      <rect x="164" y="132" width="136" height="34" rx="6" fill="#c0946a"/><path d="M172 142H292M172 156H292" stroke="#ecd9b4" stroke-width="2" stroke-dasharray="5 4"/><path d="M176 149H262" stroke="#ecd9b4" stroke-width="9" stroke-dasharray="2 5"/><path d="M262 139L280 143V155L262 159Z" fill="none" stroke="#ecd9b4" stroke-width="2" stroke-dasharray="4 3"/>
      ${tag(82, 20, 'とっきょ', null, null, 13)}${pl(232, 114, '1911ねん ヨーロッパ')}${tag(232, 186, 'つくられなかった らしい', null, null, 12.5)}`);

  // ---------- zph-per-inch ----------
  {
    const Y = 62, H = 104, clasp = (y, o) => `<g opacity="${o}"><path d="M76 ${y - 7}H112Q120 ${y - 7} 120 ${y}T112 ${y + 7}H76Z" fill="#c4902e"/><path d="M76 ${y - 7}H112Q118 ${y - 7} 119 ${y - 2}H76Z" fill="#f0cd72"/><circle cx="106" cy="${y}" r="3.600" fill="#5f4027"/><path d="M50 ${y - 5}H82V${y + 5}H50Z" fill="#8c9aa1"/><path d="M50 ${y - 5}H82V${y - 1}H50Z" fill="#cdd6da"/></g>`;
    const tooth = (y, q, o) => `<g opacity="${o}" transform="translate(236 ${f(y)}) scale(${q} 1)"><path d="M-20 -3.700H6Q9 0 6 3.700H-20Z" fill="${q > 0 ? G : '#cf9c3a'}"/><path d="M-20 -3.700H6L7.500 -1H-20Z" fill="#f6dc8e"/></g>`;
    let a = '', b = '';
    for (let i = -2; i < 6; i++) a += clasp(Y + H / 8 + i * H / 4, i >= 0 && i < 4 ? 1 : 0.28);
    for (let i = -6; i < 16; i++) b += tooth(Y + H / 20 + i * H / 10, i % 2 ? -1 : 1, i >= 0 && i < 10 ? 1 : 0.28);
    const mm = Array.from({ length: 9 }, (_, i) => `M148 ${f(Y + (i) * H / 8)}h${i % 8 ? (i % 4 ? 8 : 13) : 24}`).join('');
    add('zph-per-inch', '320 236', 'スンドバックは、とめぐの かずを 1インチ（やく 2.5センチ）に 4つから 10に ふやして、ちいさな はに した', `
      ${bg(236, '#8fa8a0')}<path d="M0 22H320M0 206H320" stroke="#82998f" stroke-width="3"/>
      <rect x="34" width="106" height="206" fill="#2a2924" opacity=".12" transform="translate(4 0)"/><rect x="34" width="42" height="206" fill="#8a5a3c"/><rect x="98" width="42" height="206" fill="#7a4c31"/><path d="M44 0V206M130 0V206" stroke="#d9b083" stroke-width="2" stroke-dasharray="6 4"/>
      <rect x="186" width="100" height="206" fill="#2a2924" opacity=".12" transform="translate(4 0)"/><rect x="186" width="42" height="206" fill="#f0e2b0"/><rect x="244" width="42" height="206" fill="#e4d39b"/><path d="M200 0V206M272 0V206" stroke="#c9b571" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M34 ${Y}H286M34 ${Y + H}H286" stroke="${RED}" stroke-width="2" stroke-dasharray="7 4"/>
      ${a}${b}<rect x="147" width="32" height="206" fill="#e9c98f"/><path d="M173 0H179V206H173Z" fill="#cfa865"/><rect x="147" y="${Y}" width="32" height="${H}" fill="#f7e3b4"/><path d="${mm}" stroke="${RED}" stroke-width="2.200"/>
      <rect y="206" width="320" height="30" fill="#7d968d"/>
      ${tag(87, 34, '4つ', null, null, 17)}${tag(236, 34, '10', null, null, 17)}${tag(160, 217, '1インチ（やく 2.5センチ）に', null, null, 13.5)}`);
  }

  // ---------- zph-boots ----------
  add('zph-boots', '320 226', '1917ねん かいぐんの ひこうふく、1923ねん ゴムの ながぐつと ジッパーと いう なまえ、1920ねんだいの おわりから ふくに', `
      <rect width="107" height="226" fill="#bcd8e2"/><rect x="107" width="106" height="226" fill="#c2ccd0"/><rect x="213" width="107" height="226" fill="#ecd3bf"/>
      <rect y="150" width="107" height="76" fill="#a9c08a"/><rect x="107" y="150" width="106" height="76" fill="#a3afb4"/><rect x="213" y="150" width="107" height="76" fill="#cfa982"/>
      <path d="M0 66H107V73H0ZM0 112H107V119H0Z" fill="#d9b765"/><path d="M12 73V112M92 73V112" stroke="#8a6449" stroke-width="3"/>
      ${shadow(54, 168, 26, 4)}${person(54, 168, 2.35, { top: '#a58a5b', bottom: '#a58a5b', mouth: 'M-1.800 -27.600Q0 -26 1.800 -27.600' })}
      <g transform="translate(54 168) scale(2.35)"><path d="M-9 -28C-10.500 -44 10.500 -44 9 -28L7.500 -28C8 -35 5 -36.500 0 -36.500S-8 -35 -7.500 -28Z" fill="#6b4a35"/><path d="M-7 -37.500H7" stroke="#3f3a36" stroke-width="1.600"/><circle cx="-3.200" cy="-37.500" r="2.500" fill="#cfe4ea" stroke="#3f3a36" stroke-width=".8"/><circle cx="3.200" cy="-37.500" r="2.500" fill="#cfe4ea" stroke="#3f3a36" stroke-width=".8"/><path d="M-5 -24.500H5L3 -21.500H-3Z" fill="#7d663f"/></g>${zip(54, 118, 122, 150, 2, 0.32, { pull: '#5f6d75', pd: '#4a4f52' })}
      ${[[118, 20], [142, 48], [196, 60], [186, 30], [128, 80], [204, 104], [116, 120]].map(([x, y]) => `<path d="M${x} ${y + 24}l-3 10" stroke="#8fb0c2" stroke-width="2" stroke-linecap="round"/>`).join('')}<ellipse cx="160" cy="166" rx="48" ry="7" fill="#8dbbd3"/>
      ${boot(138, 74, 0.6, '')}<g transform="translate(158 0)">${zip(0, 80, 92, 148, 3, 0.5)}</g>
      <path d="M222 56H312" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/><path d="M240 56V68M288 56V68" stroke="#6f7f88" stroke-width="2"/>
      <path d="M231 68H249L262 78L258 98L252 95V130H228V95L222 98L218 78Z" fill="#6a98bd"/><path d="M249 68L262 78L258 98L252 95V130H244V74Z" fill="#4f7fa8"/>${zip(240, 69, 82, 130, 5, 0.34)}
      <path d="M279 68Q288 76 297 68L304 78L298 86L300 108L314 156H262L276 108L278 86L272 78Z" fill="#d98472"/><path d="M297 68L304 78L298 86L300 108L314 156H296L290 108V73Z" fill="#c06b5a"/><path d="M276 108H300" stroke="#f0cd72" stroke-width="3"/>${zip(288, 75, 78, 106, 1, 0.3)}
      ${pl(54, 22, '1917ねん')}${pl(160, 22, '1923ねん')}${pl(266, 22, '1920ねんだい')}${T(266, 46, 'おわりから', 12)}
      ${T(54, 192, 'かいぐんの', 12.5)}${T(54, 210, 'ひこうふく', 12.5)}${T(160, 192, 'ながぐつ', 12.5)}${T(160, 210, '「ジッパー」', 12.5)}${T(266, 200, 'ふくに', 13.5)}`);

  // れきしの 図で つかう 小さな 絵
  const IC = {
    howe: `<path d="M-20 -21V21M20 -21V21" stroke="#c9634e" stroke-width="12"/><path d="M-13 -21V21M13 -21V21" stroke="#8c9aa1" stroke-width="3.500"/><path d="M-13 -14L13 -6L-13 2L13 10L-13 18" stroke="#fbf4e4" stroke-width="2" fill="none"/>${[[-13, -14], [13, -6], [-13, 2], [13, 10], [-13, 18]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 3.5}" width="10" height="7" rx="2" fill="#dcae45"/>`).join('')}`,
    guide: `<path d="M-30 -20Q-14 -26 0 -14Q14 -26 30 -20L18 20Q0 25 -18 20Z" fill="#b9c4c9"/><path d="M30 -20L18 20Q9 23 0 23V-14Q14 -26 30 -20Z" fill="#9dabb1"/><path d="M-17 -21L-3 0V23M17 -21L3 0V23" stroke="#59666d" stroke-width="7" fill="none"/>`
  };

  // ---------- zph-people ----------
  {
    const row = (i, c, yr, who, what, face, obj) => { const y = i * 52; return `<rect y="${y}" width="320" height="52" fill="${c}"/><rect y="${y + 49}" width="320" height="3" fill="#8a6449" opacity=".35"/><rect x="14" y="${y + 4}" width="46" height="43" rx="3" fill="#8a5a3c"/><rect x="17" y="${y + 7}" width="40" height="37" fill="#dfe6da"/><g transform="translate(17 ${y + 7})">${face}</g>${pl(100, y + 15, yr, 12.5)}${T(142, y + 20, who, 13.5, '', 'start', 700)}${T(70, y + 42, what, 13, '', 'start')}<g transform="translate(270 ${y + 26})">${obj}</g>`; };
    add('zph-people', '320 260', 'すこしずつ いまの かたちに した ひとたち。ハウ、ジャドソン、スンドバック、グッドリッチしゃ、よしだただお', `
      ${row(0, '#ecd9b4', '1851ねん', 'ハウ', 'すべる とめがね', man(20, 48.5, 1, { legs: false, top: '#3f3a36', hair: '#4a3a30' }) + `<path d="M12.500 19Q13 26.500 20 26.500T27.500 19Q24 22.500 20 22.500T12.500 19Z" fill="#4a3a30"/>`, IC.howe)}
      ${row(1, '#d9dfc6', '1891ねん', 'ジャドソン', 'うごく あんない', man(20, 48.5, 1, { legs: false, top: '#4f5d65', hat: '#3f3a36', mous: '#5a4334' }), IC.guide)}
      ${row(2, '#ecd9b4', '1913〜', 'スンドバック', 'ちいさな は', man(20, 48.5, 1, { legs: false, top: '#6f7f88', hair: '#b08a55', tie: '#4f7fa8', lap: '#59666d' }), `<g transform="rotate(90)">${zip(0, -40, -40, 26, 0, 1.3, { sl: 0 })}</g>`)}
      ${row(3, '#c9dade', '1923ねん', 'グッドリッチしゃ', '「ジッパー」', `<rect width="40" height="37" fill="#bcd8e2"/><path d="M28 6H34V20H28Z" fill="#a04635"/><path d="M3 37V18L12 12V18L21 12V18L30 12V37Z" fill="#c9634e"/><path d="M30 18H38V37H30Z" fill="#a04635"/><path d="M7 23h5M15 23h5M23 23h5M7 30h5M15 30h5M23 30h5" stroke="#f3e6d6" stroke-width="4"/>`, `${boot(-2, -22, 0.32, '<path d="M30 10V124" stroke="#e8d9ae" stroke-width="18"/><path d="M30 10V124" stroke="#b98a2c" stroke-width="10" stroke-dasharray="5 4"/>')}`)}
      ${row(4, '#ecd3bf', '1934〜', 'よしだ ただお', 'きかいで つくる', man(20, 48.5, 1, { legs: false, top: '#5a5f70', hair: '#2f2c2a', tie: '#4f7fa8', lap: '#474c5c' }), mach(-6, 21, 0.4) + `<circle cx="22" cy="10" r="12" fill="#f0e2b0"/><circle cx="22" cy="10" r="9" fill="none" stroke="${GD}" stroke-width="3" stroke-dasharray="2 1.500"/><circle cx="22" cy="10" r="4" fill="#8a6449"/>`)}`);
  }

  // ---------- zph-gamaguchi ----------
  add('zph-gamaguchi', '320 226', '1917ねん、がいこくから かえった しんしが ファスナーつきの さいふを おみやげに もちかえった。1927ねん ひろしまで チャックじるしの さいふが つくられた', `
      <rect width="160" height="226" fill="#bcd8e2"/><rect y="112" width="160" height="40" fill="#7fa9bf"/><rect y="150" width="160" height="76" fill="#c9b99a"/><path d="M0 152H160" stroke="#a9977a" stroke-width="4"/>
      <path d="M52 104H164V134H70Q56 124 52 104Z" fill="#3f4a50"/><path d="M58 122H164V134H70Q62 130 58 122Z" fill="#a04635"/><rect x="82" y="84" width="82" height="20" fill="#f4efe0"/><path d="M90 94H160" stroke="#8c9aa1" stroke-width="5" stroke-dasharray="6 6"/><rect x="100" y="50" width="16" height="34" fill="${RED}"/><rect x="132" y="50" width="16" height="34" fill="${RED}"/><path d="M100 50H116V59H100ZM132 50H148V59H132Z" fill="#3f4a50"/>
      ${shadow(46, 180, 28, 4)}${man(44, 180, 2.1, { top: '#6b5a4c', bottom: '#4a4036', hat: '#4a4036', mous: '#2f2c2a', hair: '#2f2c2a', tie: '#4f7fa8', lap: '#574839', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -16" stroke="#6b5a4c" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${purse(74, 136, 52, 32, '#b0835a', '#8a5f3a')}${hzip(79, 104, 119, 146, 2, 0.36)}<ellipse cx="75" cy="150" rx="5" ry="4" fill="${S}"/>
      <path d="M100 178H146V196H100Z" fill="#8a5a3c"/><path d="M110 178V196M136 178V196" stroke="#c9996f" stroke-width="4"/><path d="M116 178Q116 172 123 172T130 178" stroke="#5f4027" stroke-width="3" fill="none"/>
      <rect x="160" width="160" height="226" fill="#e9d3a8"/><path d="M160 0H320V46H160Z" fill="#5f4a3a"/><path d="M160 46H320V52H160Z" fill="#463628"/><path d="M164 52V150M316 52V150" stroke="#7a5a40" stroke-width="8"/>
      <path d="M172 56H308V70H172Z" fill="#4f6f8c"/><path d="M206 56V70M240 56V70M274 56V70" stroke="#3d5a74" stroke-width="2"/>
      ${person(206, 152, 1.9, { top: '#6f8f7f', hair: '#2f2c2a', legs: false })}<path transform="translate(206 152) scale(1.900)" d="M-3.500 -24.200L1.500 -15M3.500 -24.200L-1.500 -15" stroke="${WHITE}" stroke-width="1.800"/>
      <rect x="160" y="134" width="160" height="92" fill="#b98f66"/><rect x="160" y="130" width="160" height="7" fill="#d8b288"/>
      ${purse(236, 84, 74, 46)}${hzip(243, 284, 303, 97, 2, 0.45)}${T(273, 121, 'チャック', 12.5, '#fff', 'middle', 700)}
      <rect x="172" y="146" width="58" height="34" rx="6" fill="#4f7fa8"/>${hzip(177, 206, 224, 156, 1.5, 0.36)}<rect x="248" y="146" width="58" height="34" rx="6" fill="#5f9f7f"/>${hzip(253, 282, 300, 156, 1.5, 0.36)}
      ${pl(80, 24, '1917ねん', 14)}${pl(240, 24, '1927ねん', 14)}${T(80, 213, 'おみやげの さいふ', 13)}${T(240, 204, 'ひろしまで つくる', 13)}`);

  // ---------- zph-hand ----------
  {
    const worker = (x, c) => `${person(x, 156, 2, { top: c, hair: '#2f2c2a', legs: false, arm: `<path d="M-6 -21.500L-9.500 -14L-4 -10M6 -21.500L9.500 -14L4 -10" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` })}<path transform="translate(${x} 156) scale(2)" d="M-9 -35.500C-8 -43 8 -43 9 -35.500Q0 -38.500 -9 -35.500Z" fill="#f4efe0"/><path transform="translate(${x} 156) scale(2)" d="M-3.200 -24.200L0 -20L3.200 -24.200Z" fill="${WHITE}"/>`;
    add('zph-hand', '320 208', 'てさぎょうの ファスナーづくり。1938ねんの こうじょうでも、1にちに 80から 100ぽんしか つくれなかった', `
      ${bg(208, '#cdb48c')}<path d="M40 0V130M92 0V130M144 0V130" stroke="#bfa57c" stroke-width="2"/><rect x="18" y="38" width="66" height="50" fill="#8a6449"/><rect x="22" y="42" width="58" height="42" fill="#dcebee"/><path d="M51 42V84M22 63H80" stroke="#8a6449" stroke-width="3"/>
      <path d="M120 0V16" stroke="#5f4a3a" stroke-width="2"/><path d="M106 26Q120 8 134 26Z" fill="#5d776f"/><circle cx="120" cy="27" r="5" fill="#f7e3a0"/>
      <path d="M182 36H312" stroke="#7a5a40" stroke-width="6" stroke-linecap="round"/><path d="M188 41H308V132H188Z" fill="#2a2924" opacity=".08"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => zip(196 + i * 15, 38, 38, 118 + (i % 3) * 4, 0, 0.4, { sl: 0 })).join('')}
      ${worker(54, '#6f8f9f')}${worker(126, '#8a9a72')}
      <rect y="136" width="320" height="84" fill="#a97a52"/><rect y="132" width="320" height="7" fill="#c99a6b"/>
      ${[54, 126].map(x => `<g transform="translate(${x} 150) rotate(90)">${zip(0, -26, -26, 26, 0, 0.55, { sl: 0 })}</g><ellipse cx="${x - 9}" cy="143" rx="6" ry="5" fill="${S}"/><ellipse cx="${x + 9}" cy="143" rx="6" ry="5" fill="${S}"/>`).join('')}
      <path d="M170 146H216L210 164H176Z" fill="#8c9aa1"/><ellipse cx="193" cy="146" rx="23" ry="5" fill="#b9c4c9"/><path d="M178 146h30M182 143.500h24M184 148.500h20" stroke="${G}" stroke-width="2.400" stroke-dasharray="3 2"/><path d="M236 158L270 146M240 146L268 160" stroke="#5f6d75" stroke-width="4" stroke-linecap="round"/><path d="M236 158L250 153M240 146L252 152" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>
      ${tag(90, 186, 'てで くみたてる', null, null, 13)}${pl(232, 186, '1にち 80〜100ぽん', 13.5)}`);
  }

  // ---------- zph-price ----------
  add('zph-price', '320 226', '1947ねん、よしだは 1ぽん 9セントで うると いったが、アメリカの かいつけにんは アメリカせいを 7セント40で うれると いった', `
      ${room(226, 150, '#d6dcc6', '#b98f66')}<rect x="124" y="44" width="72" height="62" rx="2" fill="#8a6449"/><rect x="129" y="49" width="62" height="52" fill="#dcebee"/><path d="M129 88Q146 74 160 84T191 78V101H129Z" fill="#8fb7a4"/><path d="M160 49V101M129 74H191" stroke="#8a6449" stroke-width="3"/>
      ${man(62, 182, 2.5, { top: '#5a5f70', hair: '#2f2c2a', tie: '#4f7fa8', lap: '#474c5c', legs: false })}${man(258, 182, 2.5, { top: '#b39a6b', hair: '#b0783f', lap: '#927b50', legs: false })}<path transform="translate(258 182) scale(2.500)" d="M-8 -37.500C-7 -46 -3 -45 0 -44C3 -45 7 -46 8 -37.500ZM-12 -38Q0 -34.500 12 -38Q0 -40.500 -12 -38Z" fill="#8a7a5a"/>
      <rect y="152" width="320" height="74" fill="#a9754a"/><rect y="146" width="320" height="8" fill="#c99a6b"/>
      ${hzip(22, 104, 122, 172, 2, 0.6)}${hzip(198, 280, 298, 172, 2, 0.6, { tape: '#cfe0e6', td: '#a5bfc9', L: '#c3cdd1', R: '#8c9aa1', pull: '#4f7fa8', pd: '#3d6485' })}
      ${say(68, 46, '9セント', 66, 72, 16)}${say(258, 46, '7セント40', 254, 66, 16)}
      ${T(68, 22, 'よしだ', 13.5)}${T(252, 22, 'かいつけにん', 13.5)}${pl(160, 24, '1947ねん', 12.5)}${T(70, 207, 'にほんせい', 13.5, '#fffdf8')}${T(248, 207, 'アメリカせい', 13.5, '#fffdf8')}`);

  // ---------- zph-machine ----------
  add('zph-machine', '320 224', '1950ねん、アメリカの チェーンマシンが 4だい とどいた。はを テープに つけて ファスナーの おびを つくる きかい', `
      ${bg(224, '#dcd3b8')}<path d="M0 58H320" stroke="#c9bf9f" stroke-width="3"/>${[14, 92, 170, 248].map(x => `<rect x="${x}" y="50" width="58" height="42" fill="#cfe4ea"/><path d="M${x + 29} 50V92M${x} 71H${x + 58}" stroke="#a99b78" stroke-width="3"/>`).join('')}
      <rect y="140" width="320" height="84" fill="#b7a27c"/><path d="M0 140H320" stroke="#9d8963" stroke-width="4"/><path d="M0 168H320M0 196H320" stroke="#a8936c" stroke-width="1.500"/>
      ${[42, 120, 198, 276].map((x, i) => mach(x, 174, 0.96) + `<path d="M${x + 14} 167H${x + 20}Q${x + 26} 167 ${x + 26} 174V178" stroke="#f0e2b0" stroke-width="8.600" fill="none"/><path d="M${x + 14} 167H${x + 20}Q${x + 26} 167 ${x + 26} 174V178" stroke="${GD}" stroke-width="3.800" stroke-dasharray="1.800 1.600" fill="none"/><path d="M${x + 10} 176H${x + 40}L${x + 36} 190H${x + 14}Z" fill="#8a5f3a"/><path d="M${x + 10} 176H${x + 40}V179H${x + 10}Z" fill="#c9996f"/>`).join('')}
      ${pl(160, 24, '1950ねん 4だい', 15)}${tag(160, 207, 'はを テープに つける きかい', null, null, 13)}`);

  // ---------- zph-cm6 ----------
  add('zph-cm6', '320 226', 'ワイケイケイが じぶんで つくった きかい。1959ねん シーエムスリー、1964ねん シーエムシックス。シーエムシックスは 2011ねんに きかいいさんに えらばれた', `
      ${bg(226, '#c8d3d6')}<rect y="156" width="320" height="70" fill="#baa98f"/><path d="M0 156H320" stroke="${WHITE}" stroke-width="4"/><path d="M140 0L104 156H240L204 0Z" fill="#fff8d8" opacity=".35"/>
      ${mach(52, 170, 0.86, ['#8c9aa1', '#6f7f88', '#b9c4c9'])}
      <path d="M92 164H250L262 176H80Z" fill="#e6dcc6"/><rect x="80" y="176" width="182" height="9" fill="#c4b594"/>
      <path d="M104 84H214V160H104Z" fill="#5f9f8f"/><path d="M214 84L228 76V152L214 160Z" fill="#437a6c"/><path d="M104 84L118 76H228L214 84Z" fill="#8fc2b4"/><path d="M104 146H214V160H104Z" fill="#437a6c"/>
      <circle cx="132" cy="58" r="17" fill="#e8d9ae"/><circle cx="132" cy="58" r="11" fill="none" stroke="#cdb673" stroke-width="2"/><circle cx="132" cy="58" r="5" fill="#8a6449"/><path d="M132 75V80" stroke="#5f6d75" stroke-width="5"/>
      <path d="M149 58Q184 58 184 96V122Q184 134 196 134H236" stroke="#f0e2b0" stroke-width="9" fill="none"/><path d="M184 112V122Q184 134 196 134H236" stroke="${GD}" stroke-width="4" stroke-dasharray="2 1.700" fill="none"/>
      <rect x="170" y="92" width="28" height="24" rx="3" fill="#d5dee1"/><path d="M189 92H195Q198 92 198 95V116H189Z" fill="#9dabb1"/>
      <circle cx="132" cy="114" r="20" fill="#39464a"/><circle cx="132" cy="114" r="15" fill="#c3cdd1"/><path d="M132 100V128M118 114H146" stroke="#39464a" stroke-width="3.500"/><circle cx="132" cy="114" r="4" fill="${RED}"/>
      <circle cx="246" cy="146" r="14" fill="#f0e2b0"/><circle cx="246" cy="146" r="10" fill="none" stroke="${GD}" stroke-width="4" stroke-dasharray="2 1.700"/><circle cx="246" cy="146" r="4" fill="#8a6449"/>
      <path d="M264 68L256 96L266 92L272 100L278 72ZM282 68L290 96L280 92L274 100L268 72Z" fill="${RED}"/><circle cx="273" cy="56" r="21" fill="#c4902e"/><circle cx="272" cy="55" r="17.500" fill="#f0cd72"/><path d="M272 44L275.500 51.500L283.500 52.500L277.500 58L279 66L272 62L265 66L266.500 58L260.500 52.500L268.500 51.500Z" fill="#c4902e"/>
      ${pl(272, 18, '2011ねん', 13)}${tag(272, 114, 'きかいいさん', null, null, 12)}${T(50, 198, 'シーエム3', 13)}${T(50, 215, '1959ねん', 13)}${T(172, 202, 'シーエム6', 14, '', 'middle', 700)}${T(172, 219, '1964ねん', 13)}`);


  // ---------- zph-timeline ----------
  {
    const H = 484, row = (i, yr, t, ic, k = 1, t2 = '') => { const y = i * 50 + 4; return `<rect y="${i ? y : 0}" width="320" height="${i ? 50 : 54}" fill="${['#cfe0e2', '#dce9e8', '#efdcb8', '#f5e6ca'][(i > 4 ? 2 : 0) + i % 2]}"/><g transform="translate(36 ${y + 25})${k === 1 ? '' : ` scale(${k})`}">${ic}</g>${pl(141, y + 14, yr)}${T(112, y + 39, t, 12.5, '', 'start')}${t2 ? T(182, y + 19, t2, 12, '', 'start') : ''}`; };
    add('zph-timeline', `320 ${H}`, 'ファスナーの ねんぴょう。1851ねん ハウ、1891ねん ジャドソンが とっきょを だし 1893ねんに みとめられる、1914ねん かぎなしの フックレス2ごう、1917ねん ひこうふく、1923ねん ジッパーと いう なまえ、1927ねん ひろしまで チャックじるし、1934ねん よしだただおが はじめる、1950ねん アメリカの きかい 4だい、1964ねん シーエム6', `
      ${bg(H, '#efdcb8')}
      ${row(0, '1851', 'ハウの すべる とめがね', IC.howe, 0.9)}
      ${row(1, '1891', 'ジャドソンが とっきょを だす', IC.guide, 0.85, '1893 みとめられる')}
      ${row(2, '1914', 'かぎなしの「フックレス2ごう」', zip(0, -20, -20, 20, 0, 1, { sl: 0 }))}
      ${row(3, '1917', 'かいぐんの ひこうふくに', `<g transform="translate(0 38) scale(1.300)">${person(0, 0, 1, { top: '#a58a5b', legs: false })}<path d="M-9 -28C-10.500 -44 10.500 -44 9 -28H7.500C8 -35 5 -36.500 0 -36.500S-8 -35 -7.500 -28Z" fill="#6b4a35"/><circle cx="-3.200" cy="-38" r="2.500" fill="#cfe4ea" stroke="#3f3a36"/><circle cx="3.200" cy="-38" r="2.500" fill="#cfe4ea" stroke="#3f3a36"/><path d="M0 -22V-12" stroke="${G}" stroke-width="3" stroke-dasharray="1.200 1"/></g>`)}
      ${row(4, '1923', '「ジッパー」と いう なまえ', boot(-18, -22, 0.32, '<path d="M30 10V124" stroke="#e8d9ae" stroke-width="18"/><path d="M30 10V124" stroke="#b98a2c" stroke-width="10" stroke-dasharray="5 4"/>'))}
      ${row(5, '1927', 'ひろしまで「チャックじるし」', purse(-26, -17, 52, 34) + hzip(-21, 19, 19, -3, 0, 0.5, { sl: 0 }))}
      ${row(6, '1934', 'よしだ ただおが 3にんで はじめる', `<g id="zph-timeline-p">${person(-16, 20, 0.85, { top: '#8a9a72', hair: '#2f2c2a' })}</g><use href="#zph-timeline-p" x="32"/><use href="#zph-timeline-p" x="16" y="2"/><path transform="translate(0 22) scale(.85)" d="M-5 -24H5Q7 -23.500 9 -14L7 -12.500Q0 -11 -7 -12.500L-9 -14Q-7 -23.500 -5 -24Z" fill="#5a5f70"/><path d="M-2.700 1.600H2.700L0 9Z" fill="${WHITE}"/><path d="M0 2.500V8" stroke="#4f7fa8" stroke-width="1.600"/>`)}
      ${row(7, '1950', 'アメリカの きかい 4だい', `<g id="zph-timeline-m">${mach(-13, 0, 0.205, undefined, 0)}</g>${[[26, 0], [0, 23], [26, 23]].map(([x, y]) => `<use href="#zph-timeline-m" x="${x}" y="${y}"/>`).join('')}`)}
      ${row(8, '1964', 'じぶんで つくった シーエム6', mach(0, 22, 0.42, ['#5f9f8f', '#437a6c', '#8fc2b4']))}
      <g transform="translate(88 ${H}) rotate(180)">${zip(0, -2, 26, H + 4, 6, 0.8)}</g>`);
  }

  // ---------- zph-look ----------
  {
    const col = (i, s) => `${tag(40 + i * 80, 126, s, null, null, 13)}${[0, 1, 2, 3, 4].map(j => `<rect x="${10 + i * 80 + j * 12.4}" y="158" width="10" height="13" rx="2" fill="#fffdf8" stroke="#a89a80" stroke-width="1.300"/>`).join('')}`;
    add('zph-look', '320 224', 'いえの くつや かばんや うわぎで、しめるのに ひも・ボタン・かぎ・ファスナーの どれを つかって いるか かぞえる', `
      ${bg(224, '#dfe6d3')}<rect y="138" width="320" height="86" fill="#c9a27c"/><path d="M92 14H314" stroke="#a97a52" stroke-width="9" stroke-linecap="round"/><path d="M120 16V26M200 16V26M280 16V26" stroke="#6f7f88" stroke-width="4" stroke-linecap="round"/><rect y="106" width="84" height="8" fill="#a97a52"/><path d="M12 114V138M72 114V138" stroke="#8a5f3a" stroke-width="5"/>
      <path d="M12 62Q22 68 34 60L58 80Q74 82 75 97H10Q6 78 12 62Z" fill="#6a98bd"/><path d="M34 60L58 80Q66 81 71 87L50 90L26 64Z" fill="#8dbbd3"/><path d="M8 95H76V101Q76 106 71 106H13Q8 106 8 101Z" fill="${WHITE}"/><path d="M29 70L41 62M36 76L48 69M43 82L55 76M29 66L45 68M36 72L52 75" stroke="${WHITE}" stroke-width="2.600" stroke-linecap="round"/><path d="M34 62Q18 48 24 46Q32 46 35 61Q36 46 44 46Q50 50 36 62" stroke="${WHITE}" stroke-width="2.600" fill="none"/>
      <path d="M106 28L120 38L134 28L150 40L154 90L143 92L140 58V106H100V58L97 92L86 90L90 40Z" fill="#e5b844"/><path d="M134 28L150 40L154 90L143 92L140 58V106H120V38Z" fill="#cc9d2f"/><path d="M106 28L120 52L134 28L130 27L120 44L110 27Z" fill="#a97f22"/><path d="M120 50V106" stroke="#a97f22" stroke-width="2"/>${[60, 74, 88, 100].map(y => `<circle cx="124.500" cy="${y}" r="3.600" fill="${WHITE}"/><path d="M123.200 ${y}h2.600" stroke="#8a6449" stroke-width="1.300"/>`).join('')}
      <path d="M176 30H224L236 108H164Z" fill="#8f83bf"/><path d="M210 30H224L236 108H214Z" fill="#7467a6"/><path d="M174 28H226L228 44H172Z" fill="#a79cd0"/><path d="M204 28H226L228 44H204Z" fill="#8f83bf"/><path d="M204 44V86" stroke="#7467a6" stroke-width="2"/><path d="M194 36H207Q212 36 211 40H206" stroke="#e8edef" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M212 31V42" stroke="#4a4f52" stroke-width="3" stroke-linecap="round"/><path d="M186 54L180 104M220 54L226 104" stroke="#7467a6" stroke-width="2"/>
      <path d="M272 34Q272 24 280 24T288 34" stroke="#7a3a2c" stroke-width="4" fill="none"/><path d="M252 58Q252 32 280 32T308 58V98Q308 107 299 107H261Q252 107 252 98Z" fill="${RED}"/><path d="M294 35Q308 40 308 58V98Q308 107 299 107H290Q297 80 294 35Z" fill="${RD}"/><rect x="258" y="78" width="44" height="24" rx="5" fill="#d98472"/>${hzip(256, 282, 304, 58, 2, 0.45, { pull: '#e5b844', pd: '#b98a2c' })}
      <path d="M4 148H316V182H4Z" fill="#2a2924" opacity=".18" transform="translate(3 4)"/><rect x="4" y="146" width="312" height="36" rx="3" fill="#f4ead0"/><path d="M80 150V178M160 150V178M240 150V178" stroke="#d9cba8" stroke-width="2"/>
      ${col(0, 'ひも')}${col(1, 'ボタン')}${col(2, 'かぎ')}${col(3, 'ファスナー').replace(/<g class="lb">.*?<\/g>/, tag(276, 126, 'ファスナー', null, null, 12))}
      <g transform="translate(252 204) rotate(-8)"><path d="M0 -4H48V5H0Z" fill="#6a98bd"/><path d="M0 2H48V5H0Z" fill="#4f7fa8"/><path d="M0 -4L-13 .5L0 5Z" fill="#f3cfae"/><path d="M-8 -1.200L-13 .5L-8 2.200Z" fill="${INK}"/></g>
      ${T(130, 209, 'いくつ あるかな', 14.5, '', 'middle', 700)}`);
  }

  // ---------- zpw-fastener ----------
  add('zpw-fastener', '320 240', 'ファスナーは えいごの とめぐ。イギリスなどでは スライドファスナー、アメリカでは ジッパー', `
      <rect width="320" height="110" fill="#5f9f7f"/><path d="M0 0H320V8H0Z" fill="#7bb596"/><path d="M0 28H320M0 82H320" stroke="#46806a" stroke-width="2" stroke-dasharray="6 4"/>
      <path d="M206 55L324 34V76Z" fill="#46806a"/>${hzip(-6, 196, 330, 55, 18, 1.15)}
      ${arrow(262, 88, 90, 40, '#f0cd72', 7)}
      ${tag(76, 18, 'ファスナー ＝ とめぐ', null, null, 13)}${tag(116, 92, 'スライド ＝ すべらせる', null, null, 13)}
      <rect y="110" width="160" height="130" fill="#cdd9d6"/><rect x="160" y="110" width="160" height="130" fill="#bcd8e2"/>
      <path d="M16 214V170L25 153L34 170V214Z" fill="#c9a878"/><path d="M25 153L34 170V214H25Z" fill="#ab8b5d"/><circle cx="25" cy="177" r="6.500" fill="${WHITE}"/><path d="M25 173V177L28 179" stroke="${INK}" stroke-width="1.300" fill="none"/><path d="M34 190H62V214H34Z" fill="#c9a878"/><path d="M40 196v10M48 196v10M56 196v10" stroke="#8d7049" stroke-width="3"/><rect x="124" y="172" width="24" height="44" rx="2" fill="${RED}"/><rect x="128" y="180" width="16" height="28" fill="#dcebee"/><path d="M136 180V208M128 189H144M128 198H144" stroke="${RED}" stroke-width="1.600"/><path d="M140 172H148V216H144V180H140Z" fill="${RD}"/>
      <path d="M172 214V178H192V214ZM264 214V166H282V214ZM286 214V184H312V214Z" fill="#8fa9b5"/><path d="M196 214V158H200V146L206 134L212 146V158H216V214Z" fill="#a9bfc9"/><path d="M178 184v24M186 184v24M270 172v36M277 172v36M294 190v20M303 190v20M203 164v44M209 164v44" stroke="#dfeaee" stroke-width="2.600" stroke-dasharray="4 4"/>
      <rect y="212" width="160" height="28" fill="#a9b7a4"/><rect x="160" y="212" width="160" height="28" fill="#a3afb4"/>
      ${person(92, 218, 1.45, { top: '#4f6f8c', bottom: '#8a7a69', hair: '#8a5a3c', mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}${person(240, 218, 1.45, { top: '#e5b844', bottom: '#4f6f8c', skin: '#c98f66', hair: '#3a2f2a', long: true, mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}
      ${say(82, 133, 'スライドファスナー', 92, 157, 13)}${say(240, 133, 'ジッパー', 240, 157, 14)}
      ${T(80, 233, 'イギリスなど', 13)}${T(240, 233, 'アメリカ', 13)}`);

  // ---------- zpw-jis ----------
  add('zpw-jis', '320 214', 'にほんの きかくの なまえは のばす せんの ない スライドファスナ。きかくの なかでは みじかく ファスナと よぶ', `
      ${bg(214, '#7f9a92')}<path d="M0 60H320M0 128H320M0 192H320" stroke="#738d85" stroke-width="2"/>
      <path d="M58 18H274V172H58Z" fill="#2a2924" opacity=".22"/><path d="M50 10H266L270 164H54Z" fill="#d6ccb2"/><rect x="50" y="10" width="216" height="152" fill="${WHITE}"/><rect x="50" y="10" width="13" height="152" fill="#6a98bd"/><path d="M60 10H63V162H60Z" fill="#4f7fa8"/>
      ${T(160, 38, 'ジス エス 3015', 13.5)}<path d="M84 48H248" stroke="#c4bba6" stroke-width="2"/>
      ${B(147, 80, 'スライドファスナ', 19)}<circle cx="240" cy="73" r="11" fill="#f7d9d0" stroke="${RED}" stroke-width="2.200" stroke-dasharray="4 3"/>
      ${T(142, 146, 'みじかく「ファスナ」', 14)}${hzip(78, 188, 224, 112, 4, 0.7)}
      <g transform="rotate(-3 160 180)"><path d="M284 20H308V150H284Z" fill="#e9c98f"/><path d="M304 20H308V150H304Z" fill="#cfa865"/><path d="M284 30h10M284 40h6M284 50h6M284 60h10M284 70h6M284 80h6M284 90h10M284 100h6M284 110h6M284 120h10M284 130h6M284 140h6" stroke="#8a6449" stroke-width="1.600"/></g>
      <path d="M12 40L20 26L28 40V150H12Z" fill="${RED}"/><path d="M22 40H28V150H22Z" fill="${RD}"/><path d="M12 40L20 26L28 40Z" fill="#f3cfae"/><path d="M17 31L20 26L23 31Z" fill="${INK}"/>
      ${tag(226, 188, 'さいごの「ー」が ない', 240, 84, 13)}`);

  // ---------- zpw-zip ----------
  add('zpw-zip', '320 226', '1923ねん、ゴムの ながぐつに つけた ファスナーを、しめる ときの ジッと いう おとから ジッパーと なづけた', `
      ${bg(226, '#e6d2ae')}<path d="M20 0V170M60 0V170M100 0V170M140 0V170M180 0V170M220 0V170M260 0V170M300 0V170" stroke="#dcc598" stroke-width="10"/><rect y="170" width="320" height="56" fill="#a97a52"/><rect y="165" width="320" height="7" fill="#c99a6b"/>
      <ellipse cx="92" cy="198" rx="80" ry="11" fill="#2a2924" opacity=".18"/>${boot(22, 16, 1.26, '')}
      <path d="M52 27H88L76 72H64Z" fill="#23292c"/>${zip(70, 26, 84, 176, 11, 0.95)}
      ${hand(71, 116, 0.85, -14, '#8a9a72')}
      ${arrow(38, 74, 0, 62, '#e09d62', 8)}
      <path d="M96 78L108 72M98 88H112M94 66L102 56" stroke="${RED}" stroke-width="3.400" stroke-linecap="round"/><g class="lb">${T(142, 62, 'ジッ', 32, '#b8503c', 'middle', 700)}</g>
      <rect x="183" y="20" width="126" height="86" rx="5" fill="#2a2924" opacity=".2"/><rect x="180" y="16" width="126" height="86" rx="5" fill="#8a5a3c"/><rect x="186" y="22" width="114" height="74" rx="2" fill="#f7efdc"/>
      ${B(243, 41, '1923ねん', 14)}${T(243, 61, 'ながぐつの なまえ', 12.5)}${B(243, 85, '「ジッパー」', 17, '#b8503c')}
      <path d="M208 200H290V148H208Z" fill="#c9a27c"/><path d="M270 148H290V200H270Z" fill="#ab845c"/><path d="M202 138H296V150H202Z" fill="#dcb98f"/><path d="M276 138H296V150H276Z" fill="#c19a6f"/>`);

  // ---------- zpw-chuck ----------
  add('zpw-chuck', '320 226', 'チャックは きんちゃくを もじった なまえ。ひもを しぼって くちを とじる きんちゃくぶくろと、チャックじるしの さいふ', `
      ${bg(226, '#dcd9b4')}<path d="M0 34H320M0 58H320M0 82H320M0 106H320M0 130H320M0 154H320M0 178H320M0 202H320" stroke="#cfcb9f" stroke-width="2"/><rect x="156" width="8" height="226" fill="#5f7f6f"/>
      <ellipse cx="82" cy="172" rx="56" ry="10" fill="#2a2924" opacity=".18"/><path d="M66 86C30 104 20 130 26 152C30 176 134 176 138 152C144 130 134 104 98 86Z" fill="#8f83bf"/><path d="M98 86C134 104 144 130 138 152C136 166 108 171 82 171C116 160 112 114 90 86Z" fill="#7467a6"/><path d="M50 58Q58 52 66 58Q74 50 82 57Q90 50 98 58Q106 52 114 58Q104 74 98 84H66Q60 74 50 58Z" fill="#a79cd0"/><path d="M98 58Q106 52 114 58Q104 74 98 84H86Q94 72 98 58Z" fill="#8f83bf"/><path d="M70 92Q56 112 54 134M82 92V126M94 92Q106 110 110 130" stroke="#6a5d9c" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      ${[[52, 134], [104, 144], [78, 150]].map(([x, y]) => `<path d="M${x} ${y - 7}Q${x + 7} ${y - 7} ${x + 7} ${y}T${x} ${y + 7}T${x - 7} ${y}T${x} ${y - 7}Z" fill="#f3d9e0"/><circle cx="${x}" cy="${y}" r="2.500" fill="${G}"/>`).join('')}
      <path d="M62 86Q82 93 102 86" stroke="${RED}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M64 87Q40 80 32 104M100 87Q124 80 134 104" stroke="${RED}" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M28 104h8l2 13h-12zM130 104h8l2 13h-12z" fill="${G}"/>${arrow(24, 70, -70, 20, RED, 6)}${arrow(140, 70, 70, 20, RED, 6)}
      ${purse(192, 84, 102, 74)}<path d="M200 90H286" stroke="#d98472" stroke-width="2"/>${hzip(200, 258, 284, 106, 2.500, 0.66)}${B(243, 141, 'チャック', 17, '#fff')}
      <circle cx="160" cy="118" r="15" fill="${WHITE}"/>${next(157, 118)}
      <g class="lb"><rect x="25" y="16" width="114" height="26" rx="13" fill="${WHITE}"/>${T(82, 34, 'きん「<tspan fill="#b8503c" font-weight="700" style="fill:#b8503c">ちゃく</tspan>」', 14)}</g>
      ${pl(243, 29, '1927ねん', 14)}${tag(82, 198, 'ひもを しぼる ふくろ', null, null, 12.5)}${tag(243, 198, 'チャックじるし', null, null, 13)}`);

  // ---------- zpw-dict ----------
  add('zpw-dict', '320 220', 'じしょの チャックには 2つの いみ。きかいで ものを しめつけて とめる どうぐ（えいごの チャック）と、ファスナーの こと', `
      ${bg(220, '#8a6449')}<path d="M0 40H320M0 110H320M0 184H320" stroke="#7a563d" stroke-width="2"/>
      <path d="M8 22H312V206H8Z" fill="#2a2924" opacity=".25" transform="translate(3 5)"/><path d="M8 20H312V206H8Z" fill="#4f7fa8"/><path d="M14 198H306V202H14Z" fill="#d6ccb2"/>
      <path d="M160 22Q90 8 14 18V198Q90 188 160 202Z" fill="#fbf4e4"/><path d="M160 22Q230 8 306 18V198Q230 188 160 202Z" fill="#fbf4e4"/><path d="M160 22Q154 20 149 19V200Q155 200.500 160 202Z" fill="#dccfb0"/><path d="M160 22Q168 19.500 174 18.500V199Q166 200 160 202Z" fill="#ebe0c6"/>
      <circle cx="84" cy="102" r="41" fill="#59666d"/><circle cx="81" cy="99" r="40" fill="#b9c4c9"/><circle cx="81" cy="99" r="34" fill="none" stroke="#9dabb1" stroke-width="2"/><path d="M50 78A37 37 0 0 1 78 62" stroke="#eef3f4" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="81" cy="99" r="16" fill="#39464a"/>
      ${[0, 120, 240].map(a => `<g transform="rotate(${a} 81 99)"><path d="M73 64H89V84L84 90H78L73 84Z" fill="#6f7f88"/><path d="M73 64H79V85L78 90L73 84Z" fill="#8c9aa1"/><path d="M75 69H87M75 75H87" stroke="#4f5d65" stroke-width="1.600"/></g>`).join('')}<circle cx="81" cy="99" r="9.500" fill="${GD}"/><circle cx="80" cy="98" r="7.500" fill="#f0cd72"/>
      ${zip(240, 50, 84, 144, 12, 0.95)}
      <g class="lb"><circle cx="36" cy="44" r="11" fill="${RED}"/>${B(36, 49, '1', 14, '#fff')}<circle cx="200" cy="44" r="11" fill="${RED}"/>${B(200, 49, '2', 14, '#fff')}</g>${T(94, 45, 'チャック', 14, '', 'middle', 700)}${T(82, 163, 'しめつける どうぐ', 13)}${T(78, 182, '（えいごの チャック）', 12)}${T(240, 170, 'ファスナーの こと', 13)}`);

  // ---------- zpw-trademark ----------
  {
    const kid = (y, s, o) => `${person(210, y, 1.6, { legs: false, mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z', ...o })}${say(272, y - 47, s, 228, y - 40, 14.5)}`;
    add('zpw-trademark', '320 262', 'かいしゃの しょうひんの なまえが、みんなの ことばに なった。チャックじるしから チャック、グッドリッチの しょうひょうから ジッパー', `
      <rect width="160" height="262" fill="#ead2ae"/><rect x="160" width="160" height="262" fill="#c5dcd3"/>
      <rect y="108" width="152" height="10" fill="#a97a52"/><rect y="196" width="152" height="10" fill="#a97a52"/><path d="M0 118H152V123H0ZM0 206H152V211H0Z" fill="#8a5f3a" opacity=".5"/>
      ${purse(42, 48, 76, 46)}${hzip(49, 92, 111, 61, 2, 0.46)}${T(80, 85, 'チャック', 12.5, '#fff', 'middle', 700)}
      ${boot(58, 128, 0.47, `<path d="M30 10V124" stroke="#e8d9ae" stroke-width="20"/><path d="M30 10V124" stroke="${GD}" stroke-width="11" stroke-dasharray="5 4"/>`)}
      ${kid(138, 'チャック', { top: '#6a98bd' })}<rect x="160" y="118" width="160" height="5" fill="#a8c4b9"/>
      ${kid(226, 'ジッパー', { top: '#e5b844', long: true, hair: '#6b4a35' })}<rect x="160" y="206" width="160" height="5" fill="#a8c4b9"/>
      <rect y="211" width="320" height="51" fill="#8fa8a0"/>
      ${arrow(178, 84, 90, 26, '#c97f3e', 8)}${arrow(178, 172, 90, 26, '#c97f3e', 8)}
      ${T(80, 26, 'しょうひんの なまえ', 13.5, '', 'middle', 700)}${T(240, 26, 'みんなの ことば', 13.5, '', 'middle', 700)}
      ${tag(80, 110, 'チャックじるし', null, null, 12.5)}${tag(80, 199, 'グッドリッチ', null, null, 12.5)}
      ${hzip(22, 268, 302, 226, 2, 0.5, { tape: '#5f7f9a', td: '#4c6a84', L: '#f3f0e4', R: '#d3cdb8', pull: '#e5b844', pd: '#b98a2c' })}
      ${T(160, 254, 'ビスロンも ワイケイケイの しょうひょう', 13)}`);
  }

  // ---------- zpw-mushi ----------
  {
    const t = (x, y, r, c, d) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${r})"><path d="M-4.200 -24H4.200V4Q0 9 -4.200 4Z" fill="${c}"/><path d="M1 -24H4.200V4Q3 6.500 1 7.200Z" fill="${d}"/><path d="M-5.500 -24H5.500V-15H-5.500Z" fill="${d}"/></g>`;
    let a = '', b = ''; const X = 176, Y = 112;
    for (let x = 8; x < X; x += 18) a += t(x, Y, 0, '#ecca6c', '#b98a2c') + t(x + 9, Y, 180, '#e2b454', '#a97f22');
    for (let i = 1; i < 11; i++) { const x = X + i * 18; b += t(x, Y - 9 - i * 5.2, -16, '#ecca6c', '#b98a2c') + t(x + 9, Y + 9 + (i + .5) * 5.2, 196, '#e2b454', '#a97f22'); }
    add('zpw-mushi', '320 224', 'ファスナーの はは エレメント、また むしとも よぶ。もちては ひきて', `
      ${bg(224, '#8f83bf')}<path d="M0 0H320V20H0Z" fill="#a79cd0"/><path d="M0 200H320V224H0Z" fill="#7467a6"/><path d="M${X} ${Y}L340 62V162Z" fill="#3f3860"/>
      <path d="M-4 ${Y - 27}H${X}L340 37" stroke="#f0e2b0" stroke-width="28" fill="none"/><path d="M-4 ${Y + 27}H${X}L340 187" stroke="#e4d39b" stroke-width="28" fill="none"/>
      <path d="M-4 ${Y - 35}H${X}L340 29M-4 ${Y + 35}H${X}L340 195" stroke="#c9b571" stroke-width="1.800" stroke-dasharray="6 4" fill="none"/><path d="M-4 ${Y - 46}H${X - 2}L340 18M-4 ${Y + 46}H${X - 2}L340 206" stroke="#6a5d9c" stroke-width="2.200" stroke-dasharray="7 5" fill="none"/>
      ${a}${b}${slider(X + 6, Y, 1.75, 90)}
      ${tag(92, 34, 'は ＝ エレメント ＝ むし', 80, 96, 13)}${tag(82, 194, 'ひきて', 118, 118, 14)}`);
  }

  // ---------- zpw-world ----------
  {
    const rows = [
      ['アメリカ', 'ジッパー', '<path d="M-6 13V-2H-3V-8L0 -15L3 -8V-2H6V13ZM-13 13V2H-8V13ZM8 13V-1H13V13Z" fill="#6f8fa3"/><path d="M0 -15L3 -8V-2H6V13H1Z" fill="#547385"/>'],
      ['イギリスなど', 'スライドファスナー', `<path d="M-5 13V-8L0 -15L5 -8V13Z" fill="#c9a26a"/><path d="M0 -15L5 -8V13H1Z" fill="#a9844f"/><circle cy="-3" r="3.600" fill="${WHITE}"/><path d="M-13 13V5H-5V13Z" fill="#c9a26a"/>`],
      ['フランスご', 'フェルメチュール・ア・グリシェール', '<path d="M0 -15L2 -4L9 13H4Q0 4 -4 13H-9L-2 -4Z" fill="#8a7a69"/><path d="M-5 1H5M-3 -5H3" stroke="#6b5a4c" stroke-width="2"/>'],
      ['ドイツご', 'ライスフェアシュルース', '<path d="M-14 -7H14V-3H-14ZM-13 -3H-10V11H-13ZM-7 -3H-4V11H-7ZM-1.500 -3H1.500V11H-1.500ZM4 -3H7V11H4ZM10 -3H13V11H10ZM-15 11H15V13H-15Z" fill="#c9b48a"/><path d="M-8 -11H8V-7H-8Z" fill="#ab9568"/><path d="M-5 -14H5V-11H-5Z" fill="#7fa08c"/>'],
      ['イタリアご', 'キウズーレ・ランポ', '<g transform="rotate(7)"><path d="M-6 13V-12H6V13Z" fill="#f4efe0"/><path d="M2 -12H6V13H2Z" fill="#d3c9ad"/><path d="M-7 -9H7M-7 -3.500H7M-7 2H7M-7 7.500H7" stroke="#b9ab88" stroke-width="1.800"/></g>'],
      ['ちゅうごくご', 'ラーリェン', '<path d="M-16 13V2L-6 -2V-10H4V-2L16 4V13Z" fill="#b9a584"/><path d="M-6 -12H-3.500V-9H-6ZM-2.200 -12H.2V-9H-2.200ZM1.500 -12H4V-9H1.500Z" fill="#b9a584"/><path d="M-16 6L-6 2H4L16 8V13H-16Z" fill="#9b8765"/><path d="M-2.500 -6H.5V0H-2.500Z" fill="#6b5a4c"/>'],
      ['ちゅうべい', 'シェレス・レランパゴス', '<path d="M-15 13V8H-11V3H-8V-2H-5V-6H5V-2H8V3H11V8H15V13Z" fill="#d1ac76"/><path d="M-4 -12H4V-6H-4Z" fill="#b08c57"/><path d="M-2.500 13L-1.500 -6H1.500L2.500 13Z" fill="#8d6d40"/>']];
    add('zpw-world', '320 274', 'せかいの よびな。アメリカは ジッパー、イギリスなどは スライドファスナー、フランスごは フェルメチュール・ア・グリシェール、ドイツごは ライスフェアシュルース、イタリアごは キウズーレ・ランポ、ちゅうごくごは ラーリェン、ちゅうべいは シェレス・レランパゴス', `
      ${bg(274, '#a9cbd6')}${rows.map(([a, n, ic], i) => { const y = 4 + i * 38, c = ['#c9634e', '#6a98bd', '#5f9f7f', '#8f83bf', '#e09d62', '#c9634e', '#5f9f7f'][i], w = [...n].length * (i === 2 ? 11.5 : 12.5) + (i === 2 ? 9 : 16); return `<rect y="${i ? y : 0}" width="320" height="${i % 6 ? 38 : 42}" fill="${i % 2 ? '#c3dbe2' : '#b2d0da'}"/><path d="M4 ${y + 32}H36" stroke="#8fae7f" stroke-width="4" stroke-linecap="round"/><g transform="translate(20 ${y + 18})">${ic}</g>${T(39, y + 23.5, a, 12, '', 'start')}<rect x="120" y="${y + 5}" width="196" height="28" rx="3" fill="${c}" opacity=".9"/><path d="M122 ${y + 9}H314M122 ${y + 29}H314" stroke="#f7e3a0" stroke-width="3" stroke-dasharray="2 2.500"/>`+ `<g class="lb"><rect x="${f((i === 2 ? 211 : 218) - w / 2)}" y="${y + 10}" width="${f(w)}" height="18" rx="9" fill="${WHITE}"/>${T(i === 2 ? 211 : 218, y + 23.3, n, i === 2 ? 11.5 : 12.5)}</g>`; }).join('')}`);
  }

  // ---------- zpw-lightning ----------
  add('zpw-lightning', '320 226', 'メキシコなど ちゅうべいでは、ファスナーを いなずまを あらわす シェレス・レランパゴスと よぶ', `
      ${bg(226, '#46587a')}<path d="M0 0H320V34Q290 52 262 40Q232 60 200 42Q168 58 138 42Q104 60 74 42Q38 56 0 36Z" fill="#33425f"/><path d="M0 0H320V18Q270 34 220 20Q150 36 90 20Q40 34 0 18Z" fill="#5d6f92"/>
      <path d="M92 38L62 96H84L66 150L118 82H93L114 38Z" fill="#f2cf6b" opacity=".25" stroke="#f2cf6b" stroke-width="10" stroke-linejoin="round"/><path d="M92 38L62 96H84L66 150L118 82H93L114 38Z" fill="#f2cf6b"/><path d="M92 38L62 96H72L100 38Z" fill="#fbeaa8"/>
      <path d="M0 160L60 138L120 156L200 140L320 162V226H0Z" fill="#5f6b5a"/><rect y="168" width="320" height="58" fill="#a98f62"/><path d="M0 168H320" stroke="#c2a878" stroke-width="4"/>
      <path d="M58 170V158H70V146H82V134H94V124H132V134H144V146H156V158H168V170Z" fill="#8f7a56"/><path d="M98 112H128V124H98Z" fill="#7a6748"/><path d="M108 170L110 124H116L118 170Z" fill="#6b5a3f"/><path d="M132 124V134H144V146H156V158H168V170H140L126 124Z" fill="#6f5d40" opacity=".6"/><path d="M109 115h8v9h-8z" fill="#4a3f2e"/>
      <path d="M26 190V128Q26 121 32 121T38 128V190Z" fill="#5f9f7f"/><path d="M33 121Q38 122 38 128V190H33Z" fill="#46806a"/><path d="M28 164H18Q13 164 13 158V146M36 154H46Q51 154 51 148V138" stroke="#5f9f7f" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${shadow(238, 206, 34, 5)}${person(238, 206, 2.6, { top: '#c9634e', bottom: '#4f6f8c', skin: '#d9a273', hair: '#2f2622', mouth: 'M-1.600 -27.800Q0 -24.600 1.600 -27.800Z' })}${zip(238, 144, 152, 176, 3, 0.4, { pull: '#6a98bd', pd: '#4f7fa8' })}
      ${tag(178, 49, '「いなずま」', 104, 58, 14)}${say(226, 81, 'シェレス・レランパゴス', 238, 101, 13)}${tag(60, 206, 'ちゅうべい', null, null, 13)}`);

  // ---------- zpw-look ----------
  add('zpw-look', '320 226', 'ふくの タグや おみせの ふだに、ファスナー・ジッパー・チャックの どれが かいて あるか みる', `
      ${room(226, 176, '#ecd9c4', '#c9a27c')}<path d="M10 26H132" stroke="#8a9aa1" stroke-width="5" stroke-linecap="round"/><path d="M16 26V178M126 26V178" stroke="#8a9aa1" stroke-width="4"/><path d="M71 26V36" stroke="#6f7f88" stroke-width="3"/>
      <path d="M50 38Q71 48 92 38L112 52L118 118L102 121L98 78V140H44V78L40 121L24 118L30 52Z" fill="#5f9f7f"/><path d="M92 38L112 52L118 118L102 121L98 78V140H71V44Q82 43 92 38Z" fill="#4c8a6c"/>${zip(71, 42, 60, 140, 8, 0.6)}
      <path d="M96 68Q112 72 112 82" stroke="#8a6449" stroke-width="1.600" fill="none"/><g transform="rotate(5 112 100)"><path d="M84 88L92 80H138V126H84Z" fill="#2a2924" opacity=".2" transform="translate(3 3)"/><path d="M78 90L88 80H146V126H78Z" fill="${WHITE}"/><circle cx="112" cy="86" r="2.800" fill="#c4bba6"/>${T(112, 104, 'ファスナー', 12)}${B(112, 121, '？', 14, '#b8503c')}</g>
      <rect x="178" y="20" width="134" height="158" fill="#a97a52"/><rect x="184" y="26" width="122" height="66" fill="#7f5a3c"/><rect x="184" y="100" width="122" height="72" fill="#7f5a3c"/>
      ${[0, 1, 2, 3].map(i => zip(200 + i * 30, 30, 30, 70, 0, 0.55, { sl: 0, tape: ['#d98472', '#8dbbd3', '#e5c98a', '#a79cd0'][i], td: ['#c06b5a', '#6a98bd', '#c9a862', '#8f83bf'][i] })).join('')}
      ${purse(192, 106, 46, 34, '#6a98bd', '#4f7fa8')}${hzip(196, 218, 233, 116, 1.500, 0.32)}${purse(252, 106, 46, 34, '#e09d62', '#bf7a3f')}${hzip(256, 278, 293, 116, 1.500, 0.32)}
      <rect x="180" y="72" width="130" height="24" rx="3" fill="#f7e3b4"/><rect x="180" y="146" width="130" height="24" rx="3" fill="#f7e3b4"/>${B(245, 89, 'ジッパー', 14)}${B(245, 163, 'チャック', 14)}
      ${shadow(158, 200, 18, 3)}${person(158, 200, 1.7, { top: '#e5b844', long: true, hair: '#6b4a35' })}
      ${T(160, 218, 'どの なまえが かいて あるかな', 13.5)}`);
})();
