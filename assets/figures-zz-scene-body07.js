// 場面の図：からだの あぶら（なに・なにで できて いる・どこから くる）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, tree, person, add } = window.AHA_SCENE;
  const Y = '#e5c25c', YL = '#f4e2a0', YD = '#bf9438', OR = '#e09d62', RED = '#c9634e', PK = '#e3aab2', WA = '#9cc8dc';
  const f1 = n => +n.toFixed(1);
  // しぼうさんの くさり。turns は [ふし の番号, かわる角度]
  const zig = (x, y, n, s = 1, dir = 0, bend = null) => {
    let d = `M${f1(x)} ${f1(y)}`, a = dir, px = x, py = y;
    for (let i = 1; i <= n; i++) {
      if (bend && i === bend[0]) a += bend[1];
      px += Math.cos(a * Math.PI / 180) * 8 * s; py += Math.sin(a * Math.PI / 180) * 8 * s;
      const k = i % 2 ? 5 * s : 0, r = (a + 90) * Math.PI / 180;
      d += `L${f1(px + Math.cos(r) * k)} ${f1(py + Math.sin(r) * k)}`;
    }
    return d;
  };
  const rope = (d, w = 5) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(0 1.6)" d="${d}" stroke="${YD}" stroke-width="${w}"/><path d="${d}" stroke="#e8bf4e" stroke-width="${w * 0.8}"/><path transform="translate(-.4 -.9)" d="${d}" stroke="#f8e6a8" stroke-width="${w * 0.22}"/></g>`;
  const ball = (x, y, r, c = RED, l = '#e09a86') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.32)}" r="${f1(r * 0.38)}" fill="${l}"/>`;
  // しぼうさん 1ぽん（あたまは 左）
  const fa = (x, y, n, s = 1, dir = 0, bend) => rope(zig(x, y - 2 * s, n, s, dir, bend), 5 * s) + ball(x, y, 5.6 * s);
  // グリセリンの しん。手は 36 おき
  const gly = (hands = [-36, 0, 36]) => `<path d="${hands.map(h => `M4 ${h}H24`).join('')}" stroke="#b97640" stroke-width="9" stroke-linecap="round"/><rect x="-13" y="-52" width="26" height="104" rx="12" fill="#b97640"/><rect x="-13" y="-52" width="21" height="102" rx="10" fill="${OR}"/><path d="M-7 -40V28" stroke="#f3c79b" stroke-width="4" stroke-linecap="round"/>`;
  const tg = (x, y, s, n) => `<g transform="translate(${x} ${y}) scale(${s})">${gly()}${[-36, 0, 36].map(h => fa(30, h, n)).join('')}</g>`;
  const fat = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${YD}"/><circle cx="${f1(x - r * 0.06)}" cy="${f1(y - r * 0.07)}" r="${f1(r * 0.92)}" fill="${Y}"/><ellipse cx="${f1(x - r * 0.36)}" cy="${f1(y - r * 0.42)}" rx="${f1(r * 0.3)}" ry="${f1(r * 0.2)}" transform="rotate(-38 ${f1(x - r * 0.36)} ${f1(y - r * 0.42)})" fill="${YL}"/>`;
  // しぼうさいぼう：かくは みぎの はし
  const cell = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9b49a"/><circle cx="${f1(x - r * 0.02)}" cy="${f1(y - r * 0.03)}" r="${f1(r * 0.96)}" fill="#f7e6d6"/>${fat(f1(x - r * 0.05), y, f1(r * 0.86))}<ellipse cx="${f1(x + r * 0.88)}" cy="${y}" rx="${f1(r * 0.09)}" ry="${f1(r * 0.27)}" fill="#8f83bd"/>`;
  // はこびだま
  const kyro = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b98ea6"/><circle cx="${x - 0.6}" cy="${y - 0.8}" r="${f1(r * 0.93)}" fill="#f0dbe2"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.86)}" fill="none" stroke="#a5748f" stroke-width="${f1(r * 0.16)}" stroke-linecap="round" stroke-dasharray="0 ${f1(r * 0.54)}"/>${fat(x, y, f1(r * 0.64))}`;
  const flame = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-12 0 -15 -11 -9 -20C-7 -15 -4 -15 -4 -19C-5 -28 1 -34 4 -38C4 -28 14 -22 13 -11C13 -4 8 0 0 0Z" fill="#d9744e"/><path d="M0 0C-8 0 -9 -8 -5 -13C-3 -10 0 -12 1 -21C8 -14 10 0 0 0Z" fill="#f2c25c"/><path d="M0 0C-4 0 -4 -5 0 -9C4 -5 4 0 0 0Z" fill="#fbeab8"/></g>`;
  const cube = (x, y, s, a, b, c) => `<path d="M${x} ${y}l${s * .28} ${-s * .24}h${s}l${-s * .28} ${s * .24}z" fill="${b}"/><path d="M${x + s} ${y}l${s * .28} ${-s * .24}v${s}l${-s * .28} ${s * .24}z" fill="${c}"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${a}"/>`;
  // はさみの こうそ。(x,y) は かなめ、rot=0 で はが 上
  const scis = (x, y, s, rot = 0, c = '#5f9f7f', d = '#3f7a5e') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none"><circle cx="-8" cy="15" r="5.500" stroke="${d}" stroke-width="4"/><circle cx="8" cy="15" r="5.500" stroke="${c}" stroke-width="4"/><path d="M-5 11L1.500 0L9 -20Q0 -14 -3.500 0L2 8Z" fill="${d}"/><path d="M5 11L-1.500 0L-9 -20Q0 -14 3.500 0L-2 8Z" fill="${c}"/><circle r="2" fill="${WHITE}"/></g>`;
  const steam = (x, y) => `<path d="M${x} ${y}q-6 -7 0 -14t0 -14" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>`;

  // ---------- なに？ ----------
  add('bfb-float', '320 222', 'みず1りっぽうセンチは1グラム。あぶらはやく0.90グラムでうき、しぼうをのぞいたからだはやく1.10グラムでしずむ', `
    ${room(222, 172, '#dfe9dc', '#cfa877')}${shadow(160, 191, 134, 9)}
    <path d="M44 48H276V190H44Z" fill="#edf6f7"/><path d="M48 58H272L276 68H44Z" fill="#c9e4ec"/><rect x="44" y="68" width="232" height="120" fill="#a9d3e2"/>
    ${cube(76, 64, 40, Y, YL, YD)}${cube(192, 146, 40, '#c9736a', '#e09a8e', '#a5524a')}
    <path d="M196 156q16 -5 32 0M196 168q16 -5 32 0M196 179q16 -5 32 0" stroke="#e3a197" stroke-width="2.500" fill="none"/>
    <path d="M44 68H276V188H44Z" fill="#7fb9d2" opacity=".28"/><path d="M44 68H70M130 68H276" stroke="${WHITE}" stroke-width="2.500"/>
    <path d="M42 44V186Q42 191 47 191H273Q278 191 278 186V44" fill="none" stroke="#8fb4c0" stroke-width="4"/><path d="M52 78V172" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <g fill="${WHITE}" opacity=".75"><circle cx="196" cy="126" r="3"/><circle cx="242" cy="124" r="2.400"/></g>
    ${arrow(97, 114, 0, 20, '#fdf3d0')}${arrow(253, 170, 180, 22, '#fdf3d0')}
    ${tag(96, 26, 'あぶら 0.90', 96, 80)}${tag(206, 100, 'きんにくなど 1.10', 214, 150)}${tag(86, 160, 'みず 1', 140, 134)}
    ${T(160, 211, '1りっぽうセンチの おもさ（グラム）', 13)}`);

  {
    const bar = (x, a, b) => `<rect x="${x}" y="147" width="124" height="18" rx="3" fill="#7f939c"/><rect x="${x + 2}" y="149" width="120" height="13" fill="#dbe4e6"/><rect x="${x + 2}" y="149" width="${f1(b * 1.2)}" height="13" fill="${YL}"/><rect x="${x + 2}" y="149" width="${f1(a * 1.2)}" height="13" fill="${YD}"/>`;
    add('bfb-essential', '320 222', 'しぼうがまったくないのもこまる。おとこのひとでもたいじゅうのすうパーセント、おんなのひとでは1わりほどは、いきるのにかかせないしぼう', `
      ${room(222, 132, '#e6dcea', '#d3b48c')}
      <rect x="138" y="62" width="44" height="50" rx="3" fill="#cfe3ea"/><path d="M160 62V112M138 87H182" stroke="${WHITE}" stroke-width="3"/>
      ${shadow(82, 168, 66, 5)}${shadow(238, 168, 66, 5)}${bar(20, 2, 5)}${bar(176, 10, 13)}
      ${person(82, 146, 2.05, { top: '#6a98bd', bottom: '#5a5f70' })}${person(238, 146, 2, { top: '#d98a94', bottom: '#8a6f94', long: true, hair: '#6b4a35' })}
      ${tag(160, 18, 'いきるのに かかせない しぼう', null, null, 13)}
      ${tag(82, 46, 'おとこの ひと')}${tag(238, 46, 'おんなの ひと')}
      ${tag(50, 200, '2〜5%', 25, 157, 13)}${tag(212, 200, '10〜13%', 184, 157, 13)}
      ${T(144, 179, 'たいじゅう', 11.5, '', 'end')}${T(300, 179, 'たいじゅう', 11.5, '', 'end')}`);
  }

  {
    const lay = (y0, y1, c) => `<path d="M0 ${y0}q19 -8 38 0t38 0t38 0t38 0t38 0t38 0V${y1}q-19 8 -38 0t-38 0t-38 0t-38 0t-38 0t-38 0Z" fill="${c}"/>`;
    const slice = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><g opacity=".22" transform="translate(2 4)">${lay(0, 52, '#2a2924')}</g>${lay(0, 52, '#fbf0e2')}${lay(6, 17, '#c2574c')}${lay(8, 11, '#d67d6e')}${lay(27, 42, '#c2574c')}${lay(30, 34, '#d67d6e')}${lay(49, 52, '#ecd3bd')}</g>`;
    add('bfb-look', '320 226', 'ベーコンのあかいにくのあいだのしろいおびが、ブタのしぼうそしき', `
      ${bg(226, '#c99f72')}<path d="M0 60H320M0 128H320M0 196H320" stroke="#b98c5f" stroke-width="2"/>
      <rect x="18" y="42" width="288" height="152" rx="16" fill="#2a2924" opacity=".14"/><rect x="14" y="36" width="288" height="152" rx="16" fill="#e8ecea"/><rect x="24" y="46" width="268" height="132" rx="10" fill="#4f6f64"/><path d="M24 56Q24 46 34 46H282Q292 46 292 56V60H24Z" fill="#3f5a50"/>
      ${slice(44, 118, -2)}${slice(48, 88, 1)}${slice(42, 58, -1)}
      <g transform="translate(270 158)"><circle r="19" fill="${WHITE}"/><path d="M-11 -11l2 8l6 -5zM11 -11l-2 8l-6 -5z" fill="#d98a94"/><circle r="11.500" fill="#efb6bb"/><ellipse cy="3" rx="5.500" ry="4" fill="#d98a94"/><g fill="${INK}"><circle cx="-2" cy="3" r="1"/><circle cx="2" cy="3" r="1"/><circle cx="-5" cy="-3" r="1.200"/><circle cx="5" cy="-3" r="1.200"/></g></g>
      ${tag(92, 19, 'あかい ところ＝きんにく', 100, 69)}${tag(112, 208, 'しろい ところ＝しぼう', 134, 159)}`);
  }

  // ---------- なにで できて いる？ ----------
  add('bft-tg', '320 226', 'グリセリンの3つのてに、しぼうさんが1ぽんずつつながる。これがちゅうせいしぼう（トリ＝3つ）', `
    ${bg(226, '#a8cdb4')}<circle cx="290" cy="216" r="46" fill="#9cc3a9"/><circle cx="12" cy="150" r="40" fill="#9cc3a9"/>
    <path d="M22 40L40 24L200 50L20 60Z" fill="#fdf3d6" opacity=".55"/>${cell(32, 28, 21)}
    <rect x="16" y="50" width="292" height="138" rx="16" fill="#8fb59d"/><rect x="16" y="47" width="292" height="138" rx="16" fill="#fdf0cf"/>
    ${tg(48, 116, 1.08, 25)}
    ${tag(214, 22, 'つなぎめ（エステル）', 81, 76)}${tag(96, 206, 'グリセリン（3つの て）', 46, 164)}${tag(248, 206, 'しぼうさん × 3', 236, 157)}`);

  add('bft-neutral', '320 240', 'しぼうさんはさんのあたまをもつが、グリセリンとつながるときにそのあたまがつかわれ、でんきをおびたぶぶんがのこらない', `
    ${bg(240, '#cfe3cf')}<path d="M0 0H320V96Q240 108 160 100T0 104Z" fill="#5f7f96"/>
    <circle cx="58" cy="62" r="25" fill="#f2cf6b" opacity=".35"/>${rope(zig(70, 60, 26, 1), 6)}${ball(58, 62, 14)}
    <g fill="#f6d873"><path d="M30 36l8 5l-3 2l6 7l-10 -5l3 -2zM26 84l9 -6l0 4l9 -3l-9 8l0 -4zM86 34l-7 6l4 1l-5 8l9 -7l-4 -1z"/></g>
    <g class="lb">${T(58, 69, '−', 19, '#fff', 'middle', 700)}</g>
    ${arrow(172, 126, 180, 28, OR, 9)}${tg(54, 166, 0.85, 27)}
    ${tag(142, 24, 'さんの あたま', 63, 50)}${tag(236, 86, 'しぼうさん', 200, 63)}${tag(196, 222, 'でんきを おびない＝ちゅうせい', null, null, 12.5)}`);

  {
    const C = i => [30 + i * 52, i % 2 ? 84 : 66];
    let bonds = 'M0 74', hy = '', cs = '';
    for (let i = 0; i < 6; i++) { const [x, y] = C(i), k = i % 2 ? 24 : -24; bonds += `L${x} ${y}`; for (const h of [-12, 12]) { hy += `<path d="M${x} ${y}L${x + h} ${y + k}" stroke="#a9b4b6" stroke-width="4"/>${ball(x + h, y + k, 8, '#d8dcd8', WHITE)}`; } cs += ball(x, y, 13, '#4a4f52', '#8b9396'); }
    const dots = (x, y, n, w, c) => { let s = ''; for (let i = 0; i * w < n; i++) { const m = Math.min(w, n - i * w); s += `M${x} ${y + i * 8}h${(m - 1) * 8 + 0.1}`; } return `<path d="${s}" stroke="${c}" stroke-width="6.600" stroke-linecap="round" stroke-dasharray="0 8" fill="none"/>`; };
    const tray = (x, w) => `<rect x="${x}" y="137" width="${w}" height="74" rx="7" fill="#8f6a49"/><rect x="${x + 4}" y="141" width="${w - 8}" height="66" rx="4" fill="#a98360"/>`;
    add('bft-chain', '320 268', 'しぼうさんのくさりは、たんそがならび、まわりをすいそがとりかこむ。ひとのしぼうのへいきんはたんそ55、すいそ104、さんそ6', `
      ${bg(268, '#cfe0e6')}<rect y="126" width="320" height="142" fill="#d3b083"/><rect y="126" width="320" height="4" fill="#e6caa3"/>
      <path d="${bonds}L320 74" stroke="#7b8589" stroke-width="6" fill="none"/>${hy}${cs}
      ${tray(8, 98)}${tray(112, 114)}${tray(232, 80)}${dots(17, 153, 55, 11, '#3f4447')}${dots(121, 146.5, 104, 13, '#f6f4ec')}${dots(260, 168, 6, 3, RED)}
      ${tag(82, 17, 'たんそ', 82, 78)}${tag(210, 17, 'すいそ', 148, 39)}
      ${tag(57, 225, 'たんそ 55')}${tag(169, 225, 'すいそ 104')}${tag(272, 225, 'さんそ 6')}
      ${T(160, 256, 'さんそが とても すくない', 13)}`);
  }

  {
    const tower = (x, n, a, l, d) => Array.from({ length: n }, (_, i) => `<path d="M${x - 24} ${164 - i * 13}h40v12h-40z" fill="${a}"/><path d="M${x + 16} ${164 - i * 13}l8 -4v12l-8 4z" fill="${d}"/><path d="M${x - 24} ${164 - i * 13}h40v2.500h-40z" fill="${l}"/>`).join('') + `<path d="M${x - 24} ${177 - n * 13}l8 -4h40l-8 4z" fill="${l}"/>`;
    const N = (x, y, n) => T(x, y, n, 24, '', 'middle', 700);
    add('bft-9-4', '320 232', '1グラムあたり、しぼうはやく9キロカロリー、とうとたんぱくしつはやく4キロカロリー', `
      ${room(232, 150, '#f3dfc8', '#b98c63')}
      ${shadow(66, 179, 36, 5)}${shadow(160, 179, 36, 5)}${shadow(254, 179, 36, 5)}
      ${tower(66, 9, Y, YL, YD)}${tower(160, 4, '#f4f1e8', WHITE, '#cfd0c8')}${tower(254, 4, '#dd9a9c', '#efc0c0', '#b97378')}
      <ellipse cx="66" cy="196" rx="24" ry="6" fill="#e8f0f0"/>${cube(54, 182, 14, '#f3dd8c', '#fbf0c2', '#d8b85c')}
      <ellipse cx="160" cy="196" rx="24" ry="6" fill="#7fa6b8"/>${cube(152, 182, 14, WHITE, '#fff', '#d5d8d6')}
      <ellipse cx="254" cy="196" rx="24" ry="6" fill="#e8f0f0"/><path d="M236 192C236 180 270 180 273 189C274 197 238 200 236 192Z" fill="#b85a50"/><path d="M239 189C242 182 266 182 269 187C268 192 242 194 239 189Z" fill="#d98472"/>
      <g class="lb">${N(66, 48, '9')}${N(160, 111, '4')}${N(254, 111, '4')}</g>${flame(136, 40, 0.75)}
      ${tag(230, 28, '1グラムの キロカロリー')}
      ${tag(66, 216, 'しぼう', null, null, 13)}${tag(160, 216, 'とう', null, null, 13)}${tag(254, 216, 'たんぱくしつ', null, null, 13)}`);
  }

  add('bft-water', '320 244', 'グリコーゲンはかわいた1グラムにつきやく2グラムのみずをかかえてたまる。しぼうはみずなしでたまるので、たまったかたちでくらべると6.75ばいのエネルギー', `
    ${room(244, 194, '#dccfe0', '#c09a72')}${shadow(160, 208, 40, 6)}
    <path d="M152 160H168L176 206H144Z" fill="#7d6f60"/><path d="M152 160H160L158 206H144Z" fill="#9a8a78"/><rect x="32" y="156" width="256" height="9" rx="4" fill="#8a6449"/><rect x="32" y="156" width="256" height="3.500" rx="1.700" fill="#b0835a"/>
    <circle cx="78" cy="122" r="35" fill="#6fa9c4"/><circle cx="77" cy="121" r="33" fill="#a9d6e6"/><path d="M52 108Q58 96 70 93" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M78 124L66 112M78 124L92 114M78 124L70 137M78 124L90 136M66 112l-1 -8M92 114l1 -9M78 124V106" stroke="#cbb894" stroke-width="4"/><path d="M78 124h0M66 112h0M92 114h0M70 137h0M90 136h0M78 107h0M63 126h0M94 126h0M80 139h0" stroke="#faf3e2" stroke-width="10.500" stroke-linecap="round"/>
    ${fat(242, 121, 35)}
    ${flame(78, 82, 0.65)}${flame(242, 82, 1.69)}
    ${T(160, 42, 'エネルギー', 12.5)}${T(160, 65, '6.75ばい', 20, '#a8482f', 'middle', 700)}${next(160, 82)}
    ${tag(160, 140, 'おなじ おもさ', null, null, 11.5)}${tag(28, 84, 'みず', 52, 108)}
    ${tag(78, 182, 'グリコーゲン')}${tag(242, 182, 'しぼう')}
    ${T(78, 219, 'みずを かかえる', 13)}${T(242, 219, 'みずなし', 13)}`);

  {
    const scale = x => `${shadow(x, 200, 42, 5)}<rect x="${x - 34}" y="184" width="68" height="14" rx="5" fill="#6f8c98"/><rect x="${x - 34}" y="182" width="68" height="7" rx="3.500" fill="#cfdde0"/>`;
    const up = c => ({ top: c, bottom: '#5a5f70', arm: `<path d="M-6 -21.500L-12 -30L-9.500 -41M6 -21.500L12 -30L9.500 -41" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-9" cy="-43" r="2" fill="#f3cfae"/><circle cx="9" cy="-43" r="2" fill="#f3cfae"/>` });
    add('bft-64kg', '320 236', 'たいじゅう70キロのひとがしぼう11キロのぶんをグリコーゲンでためたら、たいじゅうは64キロもおもくなるけいさん', `
      ${room(236, 168, '#cfe0d6', '#d0ab80')}<rect x="8" y="80" width="26" height="60" rx="3" fill="#e9f3f3"/><path d="M12 128L28 96" stroke="${WHITE}" stroke-width="4"/>
      ${scale(86)}${scale(212)}
      ${fat(86, 95, 17)}
      <circle cx="212" cy="80" r="32.500" fill="#6fa9c4"/><circle cx="211" cy="79" r="30.500" fill="#a9d6e6"/><path d="M199 70h0M222 68h0M210 82h0M196 88h0M225 88h0M211 60h0M211 99h0" stroke="#faf3e2" stroke-width="11" stroke-linecap="round"/><path d="M187 68Q191 58 199 54" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      ${person(86, 184, 1.7, up('#6a98bd'))}${person(212, 184, 1.7, { ...up('#6a98bd'), mouth: 'M-2 -26.300Q0 -28 2 -26.300' })}
      <path d="M176 118l-6 -5M172 130h-8M248 118l6 -5M252 130h8" stroke="${OR}" stroke-width="3" stroke-linecap="round"/>
      ${tag(160, 20, 'おなじ エネルギーなら', null, null, 13)}${tag(66, 58, 'しぼう 11キロ', 84, 92)}${tag(272, 50, 'グリコーゲン', 226, 78, 11.5)}
      ${T(86, 222, '70キロの ひと', 13)}${T(212, 222, '64キロ おもく', 15, '#8f3a27', 'middle', 700)}`);
  }

  {
    const rows = [['オレイン', 45, 47, 30, 45, Y, YL], ['パルミチン', 24, 26, 20, 30, OR, '#f3c9a0'], ['ステアリン', 5, 8, 15, 30, RED, '#e9ab9c'], ['リノール', 8, 11, 1, 6, '#5f9f7f', '#a9cfb8']];
    const row = ([n, a, b, c, d, k, l], i) => { const y = 88 + i * 40, L = 116, R = 204, u = 2.1; return `<path d="M${f1(L - b * u)} ${y}H${L}v17H${f1(L - b * u)}ZM${R} ${y}h${f1(d * u)}v17h${f1(-d * u)}Z" fill="${l}"/><path d="M${f1(L - a * u)} ${y}H${L}v17H${f1(L - a * u)}ZM${R} ${y}h${f1(c * u)}v17h${f1(-c * u)}Z" fill="${k}"/>${tag(160, y + 9, n)}${T(L - 5, y + 30, `${a}〜${b}%`, 11.5, '', 'end')}${T(R + 5, y + 30, `${c}〜${d}%`, 11.5, '', 'start')}`; };
    add('bft-compare', '320 278', 'ひとのひかしぼうはオレインさんがやく45%でステアリンさんが5〜8%。ぎゅうしはステアリンさんが15〜30%とおおい', `
      ${bg(278, '#dfeadb')}<path d="M0 60Q80 48 160 58T320 56V76H0Z" fill="#a9cb9c"/><rect y="74" width="320" height="204" fill="#f0e2c4"/><path d="M116 82V240M204 82V240" stroke="#b79b72" stroke-width="2"/>
      ${person(36, 74, 1.55, { top: '#6a98bd', bottom: '#5a5f70' })}
      <g transform="translate(284 74)"><path d="M-30 -14V-1M-22 -14V-1M8 -14V-1M16 -14V-1" stroke="#6b4a35" stroke-width="5"/><path d="M-34 -36Q-36 -42 -28 -43H14Q24 -42 23 -28Q22 -12 14 -12H-26Q-34 -14 -34 -28Z" fill="#8a5f45"/><path d="M-34 -30Q-30 -14 -20 -12H14Q21 -13 22 -20Q0 -14 -34 -30Z" fill="#6b4a35"/><path d="M23 -36q5 8 2 20" stroke="#6b4a35" stroke-width="2.500" fill="none"/><path d="M-46 -52l5 7M-28 -53l-4 7" stroke="#e9dcc0" stroke-width="3.500" stroke-linecap="round"/><path d="M-52 -42l8 2v5zM-22 -42l-8 2v5z" fill="#6b4a35"/><path d="M-45 -46Q-37 -50 -29 -46L-31 -28Q-37 -22 -43 -28Z" fill="#9c6f52"/><ellipse cx="-37" cy="-28" rx="7" ry="5" fill="#e7c3ae"/><g fill="${INK}"><circle cx="-41" cy="-39" r="1.300"/><circle cx="-33" cy="-39" r="1.300"/></g></g>
      ${rows.map(row).join('')}
      ${tag(104, 26, 'ひとの しぼう')}${tag(194, 26, 'ぎゅうし')}
      ${T(160, 265, 'ぼうの ながさ＝わりあい（だいたい）', 12.5)}`);
  }

  add('bft-melt', '320 244', 'まっすぐなくさりはぎっしりならんでかたまりやすく、おれまがったくさりはすきまができてかたまりにくい', `
    <rect width="160" height="244" fill="#c3d9e4"/><rect x="160" width="160" height="244" fill="#f3d3b0"/><path d="M0 172H160V244H0Z" fill="#9db9c8"/><path d="M160 172H320V244H160Z" fill="#dcae80"/>
    <rect x="10" y="12" width="140" height="106" rx="14" fill="#f3f7f5"/><rect x="170" y="12" width="140" height="106" rx="14" fill="#fff3dc"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => fa(22, 24 + i * 13.4, 14, 1)).join('')}
    ${fa(184, 26, 13, 1, 18, [7, -40])}${fa(186, 62, 13, 1, 12, [7, -36])}${fa(190, 104, 13, 1, -14, [7, 32])}
    ${shadow(80, 199, 56, 7)}<ellipse cx="80" cy="192" rx="56" ry="11" fill="#7f9fb2"/><ellipse cx="80" cy="190" rx="50" ry="8" fill="#e9f1f2"/>
    <path d="M44 190L50 164L74 156L112 162L118 188Q84 196 44 190Z" fill="#e6dcc4"/><path d="M50 164L74 156L112 162L92 170Z" fill="${WHITE}"/><path d="M50 164L92 170L96 193Q68 194 44 190Z" fill="#f6efdc"/>
    ${shadow(240, 199, 56, 7)}<path d="M184 178H296Q292 202 260 203H220Q188 202 184 178Z" fill="#7f9fb2"/><ellipse cx="240" cy="178" rx="56" ry="13" fill="#e9f1f2"/><ellipse cx="240" cy="180" rx="49" ry="10" fill="${YD}"/><ellipse cx="238" cy="179" rx="46" ry="8.500" fill="${Y}"/><path d="M206 177Q218 171 236 172" stroke="${YL}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${tag(80, 134, 'まっすぐ', null, null, 13)}${tag(240, 134, 'おれまがる', null, null, 13)}
    ${T(80, 228, 'かたまりやすい', 13)}${T(240, 228, 'すきま → やわらかい', 13)}`);
  // ---------- からだに はいるまで ----------
  const bit = (x, y, r = 0, n = 5) => fa(0, 0, n, 0.8).replace(/^/, `<g transform="translate(${x} ${y}) rotate(${r})">`) + '</g>';
  const rbc = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="7" fill="#a8453a"/><ellipse cy="-1" rx="10" ry="5.600" fill="#c9634e"/><ellipse cy="-.5" rx="5" ry="2.400" fill="#a8453a" opacity=".6"/></g>`;
  add('bft-r1', '320 226', 'たべもののしぼうはしょうちょうでいったんほどかれてきゅうしゅうされ、くみなおされてキロミクロンというはこびだまでけつえきへおくられる', `
    ${bg(226, '#f5e3bf')}<path d="M92 0H230V226H92Z" fill="#cf8f90"/>
    ${[[-60, 82], [28, 150], [184, 80]].map(([y, h]) => `<path d="M98 ${y}H218a7 7 0 0 1 7 7V${y + h - 7}a7 7 0 0 1 -7 7H98Z" fill="#edbcb8"/><path d="M98 ${y}H218a7 7 0 0 1 7 7v3H98Z" fill="#f6d3ce"/>`).join('')}
    <path d="M97 3V226" stroke="#e5a9a6" stroke-width="14" stroke-dasharray="4.500 3"/>
    <path d="M232 0H320V226H232Z" fill="#b9574b"/><path d="M240 0H320V226H240Z" fill="#dc8d7c"/>
    ${rbc(264, 48, 20)}${rbc(300, 78, -30)}${rbc(258, 200, -10)}${rbc(298, 214, 15)}
    ${fat(42, 60, 18)}${arrow(42, 104, 180, 14, '#b98a55')}${bit(16, 122, 12)}${bit(40, 140, -14)}${bit(10, 156, -6)}
    ${arrow(116, 106, 90, 20, WHITE)}${tg(127, 106, 0.42, 6)}${arrow(182, 106, 90, 8, WHITE, 5.5)}${kyro(202, 106, 17)}
    ${arrow(254, 106, 90, 22, WHITE)}${kyro(282, 130, 20)}
    <ellipse cx="190" cy="158" rx="17" ry="10" fill="#a68bb0"/><ellipse cx="187" cy="155" rx="8" ry="4" fill="#c3aeca"/>
    ${tag(146, 17, 'しょうちょうの さいぼう', 160, 50)}${tag(276, 17, 'けつえき')}${tag(44, 184, 'ほどいて', 44, 150)}${tag(148, 204, 'くみなおす', 142, 118)}${tag(270, 174, 'キロミクロン', 282, 142)}`);

  add('bft-r2', '320 222', 'しぼうそしきのもうさいけっかんのかべにいるリポたんぱくしつリパーゼが、はこびだまのちゅうせいしぼうをしぼうさんにほどく', `
    ${bg(222, '#f2d6bd')}${[[20, 10, 34], [150, 4, 34], [296, 6, 36], [214, 184, 40], [292, 190, 38]].map(a => cell(...a)).join('')}
    <path d="M0 44Q160 36 320 44V134Q160 126 0 134Z" fill="#c98d86"/><path d="M0 48Q160 40 320 48M0 130Q160 122 320 130" stroke="#eebfb4" stroke-width="6" stroke-dasharray="56 3" fill="none"/><path d="M0 53Q160 45 320 53V125Q160 117 0 125Z" fill="#c9705f"/><path d="M0 60Q160 52 320 60V98Q160 90 0 98Z" fill="#dc8d7c"/>
    ${rbc(22, 72, 15)}${rbc(28, 108, -20)}${rbc(300, 72, -10)}
    ${kyro(98, 86, 28)}
    ${scis(150, 102, 1.25, -62)}
    ${bit(180, 72, -8, 7)}${bit(204, 98, 8, 7)}${bit(238, 80, 4, 7)}
    ${tag(66, 20, 'もうさいけっかん', 58, 46)}${tag(236, 20, 'しぼうさんに ほどける', 206, 66)}
    ${tag(84, 166, 'はさみの こうそ', 160, 113)}${tag(84, 192, 'リポたんぱくしつリパーゼ', null, null, 11.5)}`);

  add('bft-r3', '320 234', 'ほどかれたしぼうさんはしぼうさいぼうにはいり、ふたたびちゅうせいしぼうにくみなおされて、あぶらのつぶにたまる', `
    ${bg(234, '#efd0bb')}${cell(96, -8, 38)}${cell(312, 6, 36)}${cell(86, 246, 34)}${cell(318, 230, 34)}
    <path d="M0 0H40Q30 110 42 234H0Z" fill="#c98d86"/><path d="M0 0H33Q23 110 35 234H0Z" fill="#dc8d7c"/>${rbc(12, 40, 60)}${rbc(12, 160, 80)}
    ${cell(208, 112, 88)}
    ${bit(42, 82, 10, 6)}${bit(52, 112, 0, 6)}${bit(42, 142, -10, 6)}
    ${arrow(140, 112, 90, 24, RED, 8)}
    <circle cx="188" cy="112" r="38" fill="#fdf3d0" opacity=".75"/>${tg(166, 112, 0.5, 9)}
    ${tag(68, 178, 'しぼうさん', 60, 143)}${tag(212, 48, 'ちゅうせいしぼう', 192, 92)}${tag(214, 172, 'あぶらの つぶ')}${tag(206, 218, 'くみなおして ためる', null, null, 13)}`);

  add('bft-dnl', '320 230', 'ごはんのとうからしぼうをつくるみちもあるが、ひとではふだんはおもなみちではない。とうをたべるとまずしぼうのかわりにとうをもやす', `
    ${bg(230, '#cfe5ea')}<path d="M0 56Q80 30 170 50T320 40V230H0Z" fill="#a9cb9c"/><path d="M0 96Q120 70 320 92V230H0Z" fill="#93bb88"/>
    <path d="M84 116Q150 72 232 84L236 104Q160 98 108 136Z" fill="#d3b083"/><path d="M88 119Q152 78 233 88" stroke="#ead2ac" stroke-width="4" fill="none"/>
    <path d="M96 138Q112 158 132 170" stroke="#ead2ac" stroke-width="5" stroke-dasharray="7 6" fill="none"/>
    ${tree(150, 62, 0.8)}${tree(300, 66, 0.9)}${tree(20, 72, 1)}
    ${shadow(58, 153, 44, 6)}<path d="M22 122C22 82 94 82 94 122Z" fill="#fffdf8"/><path d="M34 112h5M48 102h5M62 108h5M76 114h5M56 96h5M44 116h4M68 118h4" stroke="#d9d6c8" stroke-width="3" stroke-linecap="round"/><path d="M16 120H100Q98 146 74 152H42Q18 146 16 120Z" fill="#4f7fa8"/><path d="M16 120H100L99 126H17Z" fill="#8dbbd3"/>
    ${arrow(196, 88, 88, 46, WHITE, 9)}
    <ellipse cx="254" cy="100" rx="28" ry="6" fill="#6f9468"/><path d="M234 102L272 92M236 92L274 102" stroke="#8a6449" stroke-width="7" stroke-linecap="round"/>${flame(254, 97, 1.5)}
    ${cell(154, 182, 21)}
    ${tag(58, 172, 'ごはんの とう')}${tag(254, 121, 'まず もやす', null, null, 13)}
    ${T(182, 176, 'しぼうに なるのは', 12, '', 'start')}${T(182, 194, 'たべすぎが つづく とき', 12, '', 'start')}`);

  {
    const sig = (x, g) => `<rect x="${x - 2.5}" y="196" width="5" height="22" fill="#6f7f88"/><rect x="${x - 28}" y="168" width="56" height="30" rx="10" fill="#4a5a62"/><circle cx="${x - 13}" cy="183" r="10" fill="${g ? '#7fcfa0' : '#37474d'}"/><circle cx="${x + 13}" cy="183" r="10" fill="${g ? '#37474d' : '#e0604c'}"/><circle cx="${g ? x - 16 : x + 10}" cy="180" r="3" fill="${WHITE}" opacity=".7"/>`;
    const n = (x, y, k) => `<g class="lb"><circle cx="${x}" cy="${y}" r="9" fill="#3f7a5e"/>${T(x, y + 4.4, k, 12.5, '#fff', 'middle', 700)}</g>`;
    add('bft-lipolysis', '320 252', 'つかうときは、ちゅうせいしぼうからしぼうさんを1ぽんずつはずす。さいしょはATGL、2ほんめはホルモンかんじゅせいリパーゼ。アドレナリンですすみ、インスリンでとまる', `
      ${bg(252, '#f7e7c0')}<circle cx="60" cy="70" r="118" fill="#fbf0d2"/><rect y="154" width="320" height="98" fill="#a5bfae"/><rect y="154" width="320" height="4" fill="#bdd2c3"/>
      <g transform="translate(28 88)">${gly()}${fa(30, 0, 14)}${fa(30, 36, 14)}</g>
      ${fa(92, 34, 11, 1, -6)}
      ${scis(68, 40, 0.95, 160)}${scis(75, 98, 0.75, -62)}
      ${n(94, 54, '1')}${n(104, 106, '2')}${arrow(184, 40, 84, 16, OR)}
      ${n(204, 26, '1')}${T(217, 31, '1ぽんめ', 13, '', 'start')}${T(196, 50, 'エーティージーエル', 12, '', 'start')}
      ${n(204, 82, '2')}${T(217, 87, '2ほんめ', 13, '', 'start')}${T(196, 106, 'ホルモンかんじゅせい', 11.5, '', 'start')}${T(196, 123, 'リパーゼ', 11.8, '', 'start')}
      ${sig(82, 1)}${sig(238, 0)}${tag(82, 230, 'アドレナリン すすむ')}${tag(238, 230, 'インスリン とまる')}`);
  }

  {
    const bowl = (x, c, d, l) => `${shadow(x, 166, 48, 7)}<path d="M${x - 66} 96Q${x - 62} 158 ${x - 28} 164H${x + 28}Q${x + 62} 158 ${x + 66} 96Z" fill="${c}"/><path d="M${x + 20} 164H${x + 28}Q${x + 62} 158 ${x + 66} 96H${x + 44}Q${x + 42} 150 ${x + 20} 164Z" fill="${d}"/><ellipse cx="${x}" cy="96" rx="66" ry="25" fill="${l}"/>`;
    const eye = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 0.55)}" fill="#f6d873"/><path d="M${f1(x - r * 0.6)} ${f1(y - r * 0.12)}q${f1(r * 0.3)} ${f1(-r * 0.3)} ${f1(r * 0.8)} ${f1(-r * 0.2)}" stroke="${WHITE}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`;
    add('bft-look', '320 214', 'スープのひょうめんのひかるまるいつぶがあぶら。みずよりかるいのでうかぶ。さめるとどうぶつのあぶらはしろくかたまる', `
      <rect width="160" height="214" fill="#f3d9b8"/><rect x="160" width="160" height="214" fill="#c9dbe4"/><rect y="124" width="320" height="90" fill="#b98c63"/><path d="M0 124H320" stroke="#d3ab80" stroke-width="4"/>
      ${bowl(84, '#c9634e', '#a84f3e', '#e3988a')}<ellipse cx="84" cy="98" rx="58" ry="20" fill="#b87436"/><ellipse cx="82" cy="97" rx="54" ry="17" fill="#cd8a45"/>
      ${eye(54, 94, 10)}${eye(78, 104, 12)}${eye(108, 96, 11)}${eye(84, 88, 7)}${eye(62, 107, 5)}${eye(124, 103, 6)}${eye(100, 109, 5)}
      ${steam(60, 76)}${steam(86, 70)}${steam(110, 76)}
      ${bowl(236, '#4f7fa8', '#3f688c', '#9cc0d6')}<ellipse cx="236" cy="98" rx="58" ry="20" fill="#b87436"/><path d="M181 97Q182 84 210 80Q246 74 276 84Q294 91 290 102Q280 115 240 117Q190 117 181 97Z" fill="#dcd3bf"/><path d="M181 95Q182 82 210 78Q246 72 276 82Q294 89 290 100Q280 113 240 115Q190 115 181 95Z" fill="#fffaf0"/><path d="M200 88L222 95L216 104M222 95L254 90L266 100M254 90L258 82" stroke="#ddd3bd" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${tag(84, 24, 'あたたかい', null, null, 13)}${tag(236, 24, 'さめた', null, null, 13)}${tag(84, 192, 'きらきら うく', 78, 104, 13)}${tag(236, 192, 'しろく かたまる', 236, 104, 13)}`);
  }

  // ---------- どこから くる？ ----------
  const run = { top: '#5f9f7f', bottom: '#4f6f8c', legs: false, arm: `<path d="M-5 -13L-11 -7L-17 -10M4 -13L9 -6L4 1" stroke="#4f6f8c" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-18 -11l-1 4M3 2h5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M-6 -21L-13 -17L-11 -11M6 -21L13 -19L16 -25" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-11" cy="-10" r="1.900" fill="#f3cfae"/><circle cx="16.500" cy="-26" r="1.900" fill="#f3cfae"/>` };
  const rice = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -16C-17 -34 17 -34 17 -16Z" fill="${WHITE}"/><path d="M-20 -17H20Q18 -2 8 0H-8Q-18 -2 -20 -17Z" fill="#c9634e"/><path d="M-20 -17H20L19.500 -13H-19.500Z" fill="#e09a86"/></g>`;
  add('bfe-inout', '320 230', 'たべてとりこむエネルギーと、からだがつかうエネルギーのさで、たいじゅうがきまる', `
    ${room(230, 164, '#f6e3b8', '#c99f72')}<rect x="8" y="34" width="28" height="44" rx="3" fill="#d8ebee"/><rect x="284" y="34" width="28" height="44" rx="3" fill="#d8ebee"/>
    ${shadow(160, 196, 52, 7)}<rect x="116" y="176" width="88" height="18" rx="6" fill="#6f8c98"/><rect x="116" y="172" width="88" height="10" rx="5" fill="#cfdde0"/>
    <path d="M155 60H165L168 172H152Z" fill="#8a7a69"/><path d="M155 60H160V172H152Z" fill="#a5937f"/><rect x="66" y="58" width="188" height="8" rx="4" fill="#8a6449"/><rect x="66" y="58" width="188" height="3" rx="1.500" fill="#b0835a"/><circle cx="160" cy="62" r="9" fill="#e5b844"/><circle cx="157" cy="59" r="3" fill="#f8e6a8"/>
    <path d="M70 62L28 134M70 62L112 134M250 62L208 134M250 62L292 134" stroke="#8a7a69" stroke-width="1.600"/>
    ${rice(52, 135, 0.95)}<ellipse cx="90" cy="132" rx="17" ry="4" fill="#e8f0f0"/><path d="M76 128q10 -10 20 -2l7 -5v11l-7 -3q-10 6 -20 -1z" fill="#7f9fb2"/>
    ${person(238, 133, 1.15, run)}${flame(272, 133, 0.85)}
    <path d="M24 134H116Q108 146 70 146T24 134ZM204 134H296Q288 146 250 146T204 134Z" fill="#7f9fb2"/><path d="M24 134H116L114 137H26ZM204 134H296L294 137H206Z" fill="#c3d6dd"/>
    ${tag(70, 158, 'たべる', null, null, 13)}${tag(250, 158, 'つかう', null, null, 13)}${tag(160, 24, 'ふたつの さ', 160, 56, 13)}
    ${T(160, 217, 'さで たいじゅうが きまる', 13)}`);

  add('bfe-burn', '320 232', 'つかうエネルギーには、いきるためのきそたいしゃ、たべたあとにでるねつ、うごくことのみっつがある', `
    ${bg(232, '#cfe3e8')}<path d="M2 40L30 10H290L318 40Z" fill="#c9634e"/><path d="M30 10H290L296 17H24Z" fill="#dc8d7c"/><rect y="176" width="320" height="56" fill="#b9cc9f"/><rect x="8" y="38" width="304" height="142" fill="#e9dcc3"/>
    <rect x="12" y="42" width="96" height="134" fill="#6d82a6"/><rect x="112" y="42" width="96" height="134" fill="#f6dcae"/><rect x="212" y="42" width="96" height="134" fill="#d6e6cf"/><path d="M12 154H108V176H12ZM112 154H208V176H112ZM212 154H308V176H212Z" fill="#b98c63"/>
    <path d="M88 54a11 11 0 1 0 10 14a9 9 0 0 1 -10 -14z" fill="#f2dd92"/>
    <rect x="18" y="122" width="6" height="42" fill="#8a6449"/><rect x="20" y="146" width="84" height="12" fill="#a57a57"/><rect x="22" y="136" width="82" height="12" rx="4" fill="${WHITE}"/><ellipse cx="38" cy="130" rx="14" ry="7" fill="#e6ecee"/>
    <circle cx="42" cy="122" r="12" fill="#f3cfae"/><path d="M30 122C28 108 44 104 52 114Q42 112 38 120Q34 120 30 122Z" fill="#5a4334"/><path d="M42 122q2 2 4 0M49 122q2 1.500 3.500 0M46 127q1.500 1 3 0" stroke="${INK}" stroke-width="1.200" fill="none" stroke-linecap="round"/>
    <path d="M54 146Q52 124 70 122Q94 122 104 134V148H54Z" fill="#d9a0a8"/><path d="M54 146Q52 124 70 122L76 122Q62 128 62 147Z" fill="#edc3c8"/>
    <path d="M78 102C64 93 66 82 73 82Q77 82 78 87Q79 82 83 82C90 82 92 93 78 102Z" fill="${RED}"/><path d="M61 86q-3 5 0 10M95 86q3 5 0 10" stroke="#e8b8b0" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    <circle cx="160" cy="112" r="40" fill="#f2b56b" opacity=".45"/><circle cx="160" cy="112" r="28" fill="#ee9a5e" opacity=".35"/>
    ${person(160, 162, 1.6, { top: '#e5b844', legs: false })}<path d="M136 74q-4 -6 0 -11t0 -11M184 74q-4 -6 0 -11t0 -11" stroke="#d9744e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="118" y="142" width="84" height="7" rx="2" fill="#8a6449"/><path d="M124 149V172M196 149V172" stroke="#8a6449" stroke-width="5"/><path d="M150 135H170Q168 142 163 142H157Q152 142 150 135Z" fill="#4f7fa8"/>
    ${person(248, 160, 1.55, run)}<circle cx="272" cy="166" r="8" fill="${WHITE}"/><path d="M272 161l4 3l-1.500 5h-5l-1.500 -5z" fill="#6f7f88"/>
    <path d="M294 92V146" stroke="#b0835a" stroke-width="3"/><path d="M288 144h12l3 20h-18z" fill="#e5c25c"/><path d="M288 144h12l.6 4h-13z" fill="${RED}"/>
    ${T(60, 200, 'きそたいしゃ', 13)}${T(60, 218, '（いきる）', 12)}${T(160, 200, 'たべた あとの', 13)}${T(160, 218, 'ねつ', 13)}${T(259, 200, 'うごく', 13)}${T(259, 218, '（あそぶ・かじ）', 12)}`);

  {
    const st = (x, n, k = 9) => Array.from({ length: n }, (_, i) => i < k ? cube(x, 158 - i * 21, 20, OR, '#f3c9a0', '#b97640') : cube(x, 158 - i * 21, 20, Y, YL, YD)).join('');
    add('bfe-surplus', '320 236', 'とりこむほうがつかうほうよりおおいとあまったぶんがしぼうとしてたまる。しぼうのかたまり1キロにはやく7200キロカロリーというめやす', `
      ${room(236, 166, '#d5e4ea', '#cfa877')}
      ${shadow(56, 180, 30, 5)}${shadow(126, 180, 30, 5)}${st(42, 6, 4)}${st(112, 4)}
      <path d="M30 90H172" stroke="${RED}" stroke-width="2.200" stroke-dasharray="6 5"/>
      ${rice(54, 45, 0.9)}${person(126, 85, 1.05, run)}
      <path d="M80 70Q130 14 200 34" stroke="${YD}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M197 24L214 40L193 44Z" fill="${YD}"/>
      ${cell(250, 52, 36)}
      <ellipse cx="250" cy="184" rx="40" ry="5" fill="#2a2924" opacity=".14"/><path d="M222 160H278L286 184H214Z" fill="#6f8c98"/><circle cx="250" cy="173" r="8.500" fill="${WHITE}"/><path d="M250 173l3 -5" stroke="${RED}" stroke-width="1.800"/><rect x="212" y="154" width="76" height="6" rx="3" fill="#cfdde0"/><path d="M226 154Q220 130 240 128Q266 122 274 136Q280 150 272 154Z" fill="${Y}"/><path d="M262 127Q280 132 278 148L272 154H254Q270 144 262 127Z" fill="${YD}"/><path d="M233 139q4 -5 11 -5" stroke="${YL}" stroke-width="4" stroke-linecap="round" fill="none"/>
      ${tag(250, 106, 'あまりは しぼうへ')}${tag(56, 200, 'とりこむ', null, null, 13)}${tag(128, 200, 'つかう', null, null, 13)}
      ${T(246, 206, '1キロで やく7200', 13)}${T(246, 223, 'キロカロリー', 12.5)}`);
  }

  add('bfe-7200', '320 226', '7200キロカロリーおおくたべたらちょうど1キロふえる、というけいさんどおりにはならない。たいじゅうにはみずやきんにくもふくまれ、からだのつかいかたもかわる', `
    ${room(226, 176, '#f1dcc6', '#bf9670')}
    <rect x="10" y="12" width="192" height="176" rx="5" fill="#a57a57"/><rect x="16" y="18" width="180" height="162" rx="2" fill="#4f7566"/><path d="M16 18H196V24H16Z" fill="#43655a"/><rect x="60" y="184" width="90" height="6" rx="2" fill="#8a6449"/><path d="M72 183h12M94 183h9" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <path d="M34 48V152H188" stroke="#e8efe6" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M35 151L186 52" stroke="#f0a08e" stroke-width="3.500" stroke-dasharray="8 6"/><path d="M35 151C80 121 130 108 186 104" stroke="#f2d56f" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${T(26, 40, 'かわった おもさ', 12, '#fffdf8', 'start')}${T(110, 170, 'ひにち →', 12.5, '#fffdf8')}
    ${shadow(260, 200, 40, 5)}<rect x="228" y="184" width="64" height="14" rx="5" fill="#6f8c98"/><rect x="228" y="181" width="64" height="8" rx="4" fill="#cfdde0"/>${person(260, 184, 1.85, { top: '#6a98bd', bottom: '#5a5f70' })}
    ${tag(92, 66, 'けいさん', 142, 81)}${tag(152, 134, 'ほんとう', 128, 113)}
    ${tag(261, 40, 'みずや きんにくも', null, null, 11.5)}${tag(261, 64, 'はいって いる', null, null, 11.5)}
    ${T(160, 215, 'けいさんどおりには ならない', 13)}`);

  // せいちょうの おび。x0..x1、下 y0 から 高さ h、はんぶんの はば w0→w1
  const band = (x0, x1, y0, h, w0, w1, c, o = 1) => { const at = t => [f1(x0 + (x1 - x0) * t), y0 - h * Math.pow(t, 0.62), w0 + (w1 - w0) * t]; const ts = [0, 0.04, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1]; const up = ts.map(at).map(([x, y, w]) => `${x} ${f1(y - w)}`), dn = ts.map(at).reverse().map(([x, y, w]) => `${x} ${f1(y + w)}`); return { at, svg: `<path d="M${up.join('L')}L${dn.join('L')}Z" fill="${c}" opacity="${o}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>` }; };
  const grid = (x, y, w, h) => { let d = ''; for (let i = 0; i <= 5; i++) d += `M${f1(x + w * i / 5)} ${y}v${h}`; for (let i = 0; i <= 4; i++) d += `M${x} ${f1(y + h * i / 4)}h${w}`; return `<path d="${d}" stroke="#d9dcd2" stroke-width="1"/>`; };
  add('bfe-grow', '320 252', 'ぼしけんこうてちょうのはついくきょくせんでは、しんちょうのおびとたいじゅうのおびがいっしょにみぎうえへのびていく', `
    ${bg(252, '#b9d3c0')}<rect x="14" y="14" width="296" height="150" rx="8" fill="#93b39c"/><rect x="12" y="10" width="296" height="150" rx="8" fill="#fffdf8"/>${grid(24, 20, 272, 130)}
    ${band(24, 296, 98, 62, 6, 12, '#8dbbd3').svg}${band(24, 296, 142, 52, 5, 13, '#eeb27c').svg}
    <path d="M0 214Q160 204 320 212V252H0Z" fill="#8fb27f"/>
    ${shadow(52, 218, 22, 4)}<ellipse cx="60" cy="210" rx="20" ry="8.500" fill="#edc3c8"/><path d="M46 214Q60 222 79 212Q72 219 58 218.500Q50 218 46 214Z" fill="#d9a0a8"/><circle cx="38" cy="207" r="9.500" fill="#f3cfae"/><path d="M30 202q3 -6 9 -4" stroke="#5a4334" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M33 208q1.500 1.500 3 0M40 208q1.500 1.500 3 0" stroke="${INK}" stroke-width="1.100" fill="none"/>
    ${shadow(122, 218, 13, 3)}${shadow(196, 218, 16, 3)}${shadow(274, 218, 20, 3)}${person(122, 218, 0.82, { top: '#e5b844', bottom: '#c9634e' })}${person(196, 218, 1.08, { top: '#e5b844', bottom: '#c9634e' })}${person(274, 218, 1.36, { top: '#e5b844', bottom: '#c9634e' })}
    ${next(88, 200, '#fdf3d0')}${next(158, 196, '#fdf3d0')}${next(232, 190, '#fdf3d0')}
    ${tag(126, 28, 'しんちょう', 150, 57)}${tag(178, 140, 'たいじゅう', 196, 104)}${T(160, 241, 'ねんれい →', 13)}`);

  {
    const limb = d => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#eebf9a" stroke-width="25"/><path d="${d}" stroke="${Y}" stroke-width="20"/><path d="${d}" stroke="#d98a86" stroke-width="10"/><path d="${d}" stroke="#eab0aa" stroke-width="3"/></g>`;
    const skin = d => `<path d="${d}" stroke="#f3cfae" stroke-width="25" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    add('bfe-place', '320 262', 'たまったしぼうは、うでやあし、おしりなどのひふのした（ひかしぼう）や、おなかのないぞうのまわり（ないぞうしぼう）につく', `
      ${room(262, 214, '#cfe3dc', '#d3b083')}${shadow(154, 246, 58, 7)}
      ${skin('M124 92L98 74L94 42')}<circle cx="93" cy="34" r="14" fill="#f3cfae"/>
      ${skin('M138 176V230')}${limb('M172 178V224')}
      ${limb('M182 94L206 122L208 148')}<circle cx="209" cy="163" r="13" fill="#f3cfae"/>
      <path d="M126 236h24q4 0 4 8h-34q0 -8 6 -8zM160 236h24q6 0 6 8h-34q0 -8 4 -8z" fill="#4a4f52"/>
      <path d="M120 150H188L193 198Q174 203 157 198L154 182L151 198Q134 203 117 198Z" fill="#4f7fa8"/>
      <path d="M181 152Q198 168 193 194L183 196Q188 172 176 154Z" fill="#eebf9a"/><path d="M180 155Q194 170 190 193L180 195Q184 172 173 156Z" fill="${Y}"/>
      <path d="M130 74H178Q192 78 193 96L187 156Q154 164 121 156L115 96Q116 78 130 74Z" fill="#e58f6b"/><path d="M178 74Q192 78 193 96L187 156Q180 159 172 160Q180 110 166 74Z" fill="#cf7752"/>
      <path d="M143 64H165V78Q154 86 143 78Z" fill="#e8b993"/>
      <circle cx="154" cy="42" r="28" fill="#f3cfae"/><path d="M125 44C122 18 138 8 154 8S186 18 183 44C179 32 170 27 158 28C146 29 132 30 125 44Z" fill="#5a4334"/><g fill="${INK}"><circle cx="144" cy="45" r="2.600"/><circle cx="164" cy="45" r="2.600"/></g><circle cx="137" cy="53" r="4.500" fill="#e3aab2"/><circle cx="171" cy="53" r="4.500" fill="#e3aab2"/><path d="M149 54Q154 59 159 54" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="152" cy="126" r="29" fill="${WHITE}"/><circle cx="152" cy="126" r="26" fill="${Y}"/><path d="M131 116q6 -9 15 -10" stroke="${YL}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M140 117H162Q169 117 169 122T162 127H144Q137 127 137 132T144 137H160" fill="none" stroke="#c97f88" stroke-width="9" stroke-linecap="round"/><path d="M140 116H162Q168 116 168 121T162 126H144Q138 126 138 131T144 136H160" fill="none" stroke="#eab3b8" stroke-width="5.500" stroke-linecap="round"/>
      ${tag(258, 26, 'ひふの した', null, null, 13)}${T(258, 52, '（ひかしぼう）', 12)}
      ${tag(276, 98, 'うで', 205, 108)}${tag(272, 184, 'おしり', 187, 174)}${tag(276, 224, 'あし', 179.5, 212)}
      ${tag(62, 156, 'ないぞうの まわり', 131, 134)}${T(62, 182, '（ないぞうしぼう）', 12)}`);
  }

  {
    const page = (x, y0, h, c) => { const b = band(x + 12, x + 132, y0, h, 10, 20, c, 0.75), p = [0.03, 0.25, 0.48, 0.72, 0.95].map(t => { const [a, y] = b.at(t); return [a, f1(y + (t > 0.3 ? -2 : 2))]; }); return `${grid(x + 12, 64, 120, 100)}${b.svg}<path d="M${p.map(q => q.join(' ')).join('L')}" stroke="#a84f3e" stroke-width="2" fill="none"/>${p.map(([a, y]) => ball(a, y, 4.6)).join('')}`; };
    add('bfe-look', '320 256', 'ぼしけんこうてちょうのしんちょうとたいじゅうのはついくきょくせんのページで、じぶんのきろくのてんがみぎうえへすすむのをみる。いろのおびにはおなじつき・ねんれいのこどもの94パーセントがはいる', `
      ${bg(256, '#c99f72')}<path d="M0 70H320M0 150H320M0 216H320" stroke="#b98c5f" stroke-width="2"/>
      <rect x="10" y="38" width="304" height="144" rx="8" fill="#2a2924" opacity=".15"/><rect x="6" y="32" width="308" height="144" rx="7" fill="#d98a94"/><path d="M12 36H152Q160 36 160 42V174Q158 170 150 170H12Z" fill="#fffdf8"/><path d="M308 36H168Q160 36 160 42V174Q162 170 170 170H308Z" fill="#fffdf8"/><path d="M146 36Q160 36 160 42V174Q158 170 146 170Z" fill="#e6e2d6"/>
      ${page(10, 144, 58, '#a9cfb8')}${page(166, 150, 52, '#a9cfb8')}
      ${T(48, 54, 'しんちょう', 12.5)}${T(240, 54, 'たいじゅう', 12.5)}
      <path d="M-6 262L30 206L58 226L34 270Z" fill="#6a98bd"/><path d="M30 208Q38 192 52 190L72 170Q79 166 81 173L68 194Q72 206 60 222Q46 226 30 208Z" fill="#f3cfae"/><path d="M68 194Q72 206 60 222Q54 224 48 221Q62 212 60 198Z" fill="#e3b48f"/>
      ${tag(86, 17, 'じぶんの きろく', 80, 99.5)}${tag(236, 198, '94%が はいる おび', 272, 118)}
      ${tag(198, 236, 'ほかの こどもと くらべる ためでは ない', null, null, 11.5)}`);
  }

})();
