// 場面の図：風の速さ（ws-）、風の音（wsd-）、海の塩 35グラム
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, tree, plant, person, add } = window.AHA_SCENE;
  const BL = '#4f7fa8', RD = '#c9634e', OR = '#e09d62', GR = '#5f9f7f';
  // 風のすじ
  const wind = (x, y, l, c = WHITE, w = 3) => `<path d="M${x} ${y}h${l}q9 0 9 -7t-7 -6" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // うず。cw=1 で時計まわり。外がわの先に矢じり
  const swirl = (x, y, r, cw = 1, c = BL, w = 3, a0 = 0) => {
    let d = '', n = 14, e = Math.PI * 3.1, p;
    for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + cw * e * (t - 1), q = r * (0.14 + 0.86 * t); p = [x + q * Math.cos(a), y + q * Math.sin(a)]; d += (i ? 'L' : 'M') + p.map(v => v.toFixed(1)).join(' '); }
    // なめらかに：中点をつなぐ
    const P = d.slice(1).split('L').map(s => s.split(' ').map(Number)); d = `M${P[0].join(' ')}`;
    for (let i = 1; i < n; i++) d += `Q${P[i].join(' ')} ${((P[i][0] + P[i + 1][0]) / 2).toFixed(1)} ${((P[i][1] + P[i + 1][1]) / 2).toFixed(1)}`;
    d += `L${P[n].join(' ')}`;
    const g = a0 * 180 / Math.PI + (cw > 0 ? 180 : 0), h = w * 1.7;
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${P[n].map(v => v.toFixed(1)).join(' ')}) rotate(${g.toFixed(0)})" d="M0 ${(-h * 1.5).toFixed(1)}L${h.toFixed(1)} ${(h * .3).toFixed(1)}H${(-h).toFixed(1)}Z" fill="${c}"/>`;
  };
  // 線の切り口
  const cut = (x, y, r, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="#4a5359"/><circle cx="${x - r * .1}" cy="${y - r * .1}" r="${(r * .78).toFixed(1)}" fill="#7d8a92"/><circle cx="${(x - r * .3).toFixed(1)}" cy="${(y - r * .32).toFixed(1)}" r="${(r * .3).toFixed(1)}" fill="#b7c3c8"/></g>`;
  // 風速計。プロペラが左（風上）、しっぽが右
  const meter = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M22 -4L50 -20V20L22 4Z" fill="#dfe6e8"/><path d="M22 0H50V20L22 4Z" fill="#b7c3c8"/><path d="M-24 -8H14Q26 -6 30 0Q26 6 14 8H-24Q-32 6 -32 0T-24 -8Z" fill="${WHITE}"/><path d="M-32 0H30Q26 6 14 8H-24Q-32 6 -32 0Z" fill="#cfd8db"/><path d="M-5 7H5V24H-5Z" fill="#93a7b1"/><ellipse cx="-31" cy="-15" rx="4.500" ry="15" fill="${OR}"/><ellipse cx="-31" cy="15" rx="4.500" ry="15" fill="#c97f3e"/><circle cx="-32" r="5" fill="#4a5359"/></g>`;
  // 風でかたむく木（k は右へのたおれ）
  const bent = (x, y, s, k, c = GR) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q-2 -16 ${k * .8 - 1} -26L${k * .8 + 2} -25Q2 -14 3 0Z" fill="#8a6449"/><g transform="translate(${k} -34) rotate(${k * 1.1}) scale(${1 + k * .012} ${1 - k * .010})"><ellipse rx="17" ry="15" fill="${c}"/><ellipse cx="-5" cy="-5" rx="8" ry="6" fill="${WHITE}" opacity=".16"/></g></g>`;
  const leaf = (x, y, r, c = '#7fa86a') => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-5 0Q0 -5 5 0Q0 5 -5 0Z" fill="${c}"/>`;
  // 電柱
  const pole = (x, y, h, w = 7) => `<path d="M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z" fill="#a39a8c"/><path d="M${x} ${y}V${y - h}H${x + w / 2}V${y}Z" fill="#857c70"/><path d="M${x - 20} ${y - h + 8}H${x + 20}M${x - 15} ${y - h + 24}H${x + 15}" stroke="#6b645a" stroke-width="4" stroke-linecap="round"/>${[-17, 17].map(k => `<rect x="${x + k - 2}" y="${y - h + 1}" width="4" height="6" fill="${WHITE}"/>`).join('')}`;
  const earArm = top => `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L12.500 -22.500L10.500 -28" stroke="${top}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="10" cy="-29.500" r="2" fill="#f3cfae"/>`;
  const earArmL = top => `<g transform="scale(-1 1)">${earArm(top)}</g>`;
  const back = (x, y, s, top, hair = '#5a4334') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0Q-10 -13 0 -13T10 0Z" fill="${top}"/><rect x="-2.500" y="-16" width="5" height="5" fill="#f3cfae"/><circle cx="-8.800" cy="-23" r="2" fill="#f3cfae"/><circle cx="8.800" cy="-23" r="2" fill="#f3cfae"/><circle cy="-24" r="8.800" fill="${hair}"/></g>`;
  const L = (x, y, s, z = 12.5, a = 'middle', f = '', w = '') => `<g class="lb">${T(x, y, s, z, f, a, w)}</g>`;
  // 幅を決めた名札
  const pill = (cx, cy, s, w, z = 12) => `<g class="lb"><rect x="${cx - w / 2}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, cy + 4.4, s, z)}</g>`;
  const hill = (y, c, k = 14) => `<path d="M0 ${y}Q80 ${y - k} 160 ${y - 2}T320 ${y - 4}V400H0Z" fill="${c}"/>`;

  // ---------- 風速の数字 ----------
  {
    const G = 176, u = 4.4, col = (x, v, c, o, dash) => `<rect x="${x}" y="${G - v * u}" width="46" height="${v * u}" rx="4" fill="${c}" opacity="${o}"/>${dash ? `<rect x="${x + 1}" y="${G - v * u + 1}" width="44" height="${v * u - 2}" rx="4" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="6 4"/>` : ''}`;
    add('ws-ratio', '320 228', 'しゅんかんふうそくは、へいきんふうそくの1.5ばいくらいになることがおおく、3ばいいじょうになることもある', `
      ${bg(228, '#c5dbe3')}${cloud(40, 40, .9, '#e6f0f2')}${cloud(150, 30, .7, '#e6f0f2')}
      ${hill(168, '#a9c69a', 8)}<path d="M0 ${G}H320V228H0Z" fill="#d6c79c"/><path d="M0 ${G}H320V180H0Z" fill="#8db57e"/>
      ${col(62, 10, '#6a98bd', .85)}${col(158, 15, OR, .9)}${col(256, 30, RD, .72, 1)}
      <path d="M62 ${G - 10 * u}H312" stroke="${BL}" stroke-width="1.6" stroke-dasharray="4 4"/>
      ${wind(70, 156, 20)}${wind(166, 160, 20)}${wind(168, 138, 16)}${[164, 140, 116, 92, 68].map((y, i) => wind(264 + i % 2 * 4, y, 20 - i % 2 * 4)).join('')}
      ${bent(30, G, 1, 3)}${bent(126, G, .85, 9)}${bent(216, G, .85, 19)}${leaf(238, 100, 20)}${leaf(222, 88, -30)}${leaf(146, 116, 10)}
      ${L(85, 125, '10', 17, 'middle', '', 700)}${L(181, 103, '15', 17, 'middle', '', 700)}${L(279, 37, '30', 17, 'middle', '', 700)}
      ${L(85, 197, 'へいきん')}${L(181, 197, '1.5ばい')}${L(279, 197, '3ばいも')}
      <path d="M140 203V207H312V203" fill="none" stroke="#8a7650" stroke-width="1.5"/>${L(226, 221, 'しゅんかん ふうそく', 12)}`);

    add('ws-10m', '320 236', 'かぜをはかるどうぐは、たいらでひらけたばしょに、とうやはしらをたてて、じめんから10メートルのたかさにつけるのがひょうじゅん', `
      ${bg(236, '#cfe4ea')}${cloud(282, 88, .9)}${cloud(36, 34, .8)}
      <path d="M0 164Q60 148 130 160T320 154V200H0Z" fill="#b9d2bd"/>
      ${[12, 34, 280, 304].map((x, i) => tree(x, 172, .42 + i % 2 * .06, '#7fae8a')).join('')}
      <path d="M0 171H320V236H0Z" fill="#a5c98f"/><path d="M0 200H320V236H0Z" fill="#8db57e"/>
      ${shadow(174, 195, 30, 3)}
      <path d="M158 194L160.500 60H163.500L166 194Z" fill="#dfe6e8"/><path d="M162 60H163.500L166 194H162Z" fill="#93a7b1"/><rect x="150" y="190" width="24" height="7" rx="1.500" fill="#b7bdbf"/>
      <path d="M162 92L122 192M162 92L204 192" stroke="#93a7b1" stroke-width="1"/>
      ${meter(162, 54, .62)}
      ${wind(70, 50, 34)}${wind(58, 74, 40)}${wind(82, 96, 26)}
      <path d="M226 56V194M219 56H233M219 194H233" stroke="${RD}" stroke-width="2"/><path d="M226 54l-5 9h10ZM226 196l-5 -9h10Z" fill="${RD}"/>
      ${person(94, 196, .56, { top: '#e5b844' })}
      ${tag(226, 122, '10メートル')}${tag(238, 24, 'かぜを はかる どうぐ', 168, 52)}${tag(62, 144, 'はしら', 160.500, 128)}
      ${L(160, 224, 'たいらで ひらけた ばしょ', 13)}`);

    const cx = 112, cy = 108;
    add('ws-direction', '320 216', 'かざむきはかぜのふいてくるほうこう。きたかぜは、きたからみなみへふくかぜ', `
      ${bg(216, '#a5c98f')}<path d="M0 0H320V20Q200 40 120 14T0 30Z" fill="#97bf83"/><path d="M0 216V176Q90 160 190 190T320 170V216Z" fill="#8db57e"/>
      <path d="M206 216Q214 160 268 150T330 128V108Q300 128 258 130Q196 140 184 216Z" fill="#dccba0"/>
      <g transform="translate(276 184)"><rect x="-26" y="-14" width="58" height="36" fill="#2a2924" opacity=".13"/><rect x="-30" y="-20" width="58" height="19" fill="#d98472"/><rect x="-30" y="-1" width="58" height="19" fill="#b5533f"/></g>
      <circle cx="${cx}" cy="${cy}" r="70" fill="#f3e6c4"/><circle cx="${cx}" cy="${cy}" r="62" fill="#e3efe9"/>
      <path d="M${cx} ${cy - 60}L${cx + 9} ${cy - 9}L${cx + 60} ${cy}L${cx + 9} ${cy + 9}L${cx} ${cy + 60}L${cx - 9} ${cy + 9}L${cx - 60} ${cy}L${cx - 9} ${cy - 9}Z" fill="#c3d6cd"/>
      ${[-34, 34].map(k => `<path d="M${cx + k} ${cy - 44}V${cy + 24}q0 9 7 9t6 -7" fill="none" stroke="#8fc0dc" stroke-width="3.500" stroke-linecap="round"/>`).join('')}
      ${arrow(cx, cy + 56, 180, 104, BL, 13)}
      ${tag(cx, 22, 'きた', null, null, 13)}${tag(cx, 194, 'みなみ', null, null, 13)}${tag(28, cy, 'にし', null, null, 13)}${tag(200, cy, 'ひがし', null, null, 13)}
      <g class="lb"><rect x="194" y="20" width="118" height="68" rx="12" fill="${WHITE}"/>${T(253, 41, 'きたから')}${T(253, 58, 'ふいて くる')}${T(253, 79, '＝ きたかぜ', 14, '#3f6d96', 'middle', 700)}</g>`);

    let tick = '';
    for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, r = i % 9 ? 50 : 45, s = Math.sin(a), c = Math.cos(a); tick += `M${(160 + r * s).toFixed(1)} ${(104 - r * c).toFixed(1)}L${(160 + 57 * s).toFixed(1)} ${(104 - 57 * c).toFixed(1)}`; }
    add('ws-36', '320 236', '36ほういは、きたをきじゅんにとけいまわりに36にわけたもの。きしょうだいのデータでは、きたかぜは36とかく', `
      ${room(236, 204, '#dfe8e2', '#c9a27c')}
      <rect x="86" y="30" width="148" height="148" rx="16" fill="#2a2924" opacity=".12"/><rect x="84" y="26" width="152" height="152" rx="16" fill="#8a9aa2"/><rect x="84" y="26" width="152" height="146" rx="16" fill="#aebbc1"/>
      <circle cx="160" cy="104" r="64" fill="#6f7f88"/><circle cx="160" cy="104" r="60" fill="${WHITE}"/><path d="M160 104V44A60 60 0 0 1 220 104Z" fill="#eaf2f0"/>
      <path d="${tick}" stroke="${INK}" stroke-width="1.700"/>
      <path d="M174 66A40 40 0 0 1 198.500 90" fill="none" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><path d="M203 101L190.500 91.500L205 86.500Z" fill="${OR}"/>
      <path d="M160 50L166 106H154Z" fill="${RD}"/><path d="M160 50L160 106H154Z" fill="#d98472"/><path d="M154 106H166L160 132Z" fill="#93a7b1"/><circle cx="160" cy="104" r="7" fill="#4a5359"/><circle cx="158.500" cy="102.500" r="2.500" fill="#93a7b1"/>
      ${plant(38, 204)}<rect x="270" y="188" width="36" height="14" rx="2" fill="${BL}"/><rect x="274" y="177" width="30" height="11" rx="2" fill="${OR}"/>
      ${tag(160, 20, '36（きた）')}${pill(277, 104, '9（ひがし）', 78)}${tag(160, 186, '18（みなみ）')}${pill(43, 104, '27（にし）', 76)}
      ${L(160, 225, 'きたから とけいまわりに 36', 13)}`);

    const row = (i, c, d, name, sp, tx, pic) => `<rect y="${i * 58}" width="320" height="58" fill="${c}"/><rect y="${i * 58}" width="88" height="58" fill="${d}"/><g transform="translate(0 ${i * 58})"><path d="M0 50H88V58H0Z" fill="#8c9a86"/>${pic}</g>${L(98, i * 58 + 24, name, 12.5, 'start', '', 700)}${L(313, i * 58 + 24, sp, 12.5, 'end')}${L(98, i * 58 + 45, tx, 12, 'start')}`;
    add('ws-words', '320 232', 'よほうのことば。ややつよいかぜ10から15、つよいかぜ15から20、ひじょうにつよいかぜ20から30、もうれつなかぜ30いじょう（まいびょうメートル）', `
      ${row(0, '#f6e7b4', '#c9dfe4', 'ややつよい かぜ', '10〜15 m/s', 'かさが させない', `${wind(6, 20, 18)}${wind(4, 38, 12)}<path d="M48 40L64 16" stroke="#4a5359" stroke-width="2"/><path d="M50 8Q58 14 64 16Q72 22 76 32Q82 18 74 9Q64 2 50 8Z" fill="${RD}"/><path d="M50 8Q58 14 64 16Q66 8 74 9Q64 2 50 8Z" fill="#d98472"/>${person(42, 53, .82, { top: '#e5b844', arm: '<path d="M-6 -21L-8.600 -13.500M6 -21L9 -17" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/>' })}`)}
      ${row(1, '#f2cda4', '#b3cad3', 'つよい かぜ', '15〜20 m/s', 'でんせんが なる', `<path d="M15 50V8M73 50V8" stroke="#857c70" stroke-width="4"/><path d="M7 13H23M65 13H81" stroke="#6b645a" stroke-width="3"/><path d="M9 11Q38 26 67 11M21 11Q50 26 79 11" fill="none" stroke="${INK}" stroke-width="1.500"/>${wind(26, 38, 18)}<path d="M34 28q3 -4 6 0t6 0t6 0t6 0" fill="none" stroke="${RD}" stroke-width="2"/>`)}
      ${row(2, '#e8b0a0', '#93a9b5', 'ひじょうに つよい かぜ', '20〜30 m/s', 'たって いられない', `${wind(4, 22, 18)}${wind(4, 40, 14)}<path d="M37 50V4H42V50Z" fill="#6b645a"/><g transform="rotate(24 48 50)">${person(56, 50, .82, { top: GR, arm: `<path d="M-6 -21L-16 -20M6 -21L-14 -15" stroke="#4d8768" stroke-width="3.600" stroke-linecap="round"/>`, mouth: 'M-1.800 -26.500Q0 -28 1.800 -26.500' })}</g>${leaf(76, 14, 20)}`)}
      ${row(3, '#c9b5d3', '#707f90', 'もうれつな かぜ', '30〜 m/s', 'そとは とても きけん', `${wind(4, 21, 34)}${wind(32, 34, 22)}<path d="M8 50L12 34L16 35L13 50Z" fill="#8a6449"/><path d="M12 36L34 40L33 44L13 41Z" fill="#a27a5a"/><ellipse cx="38" cy="43" rx="11" ry="8" fill="#5f8a6d"/><rect x="62" y="6" width="17" height="12" transform="rotate(28 70 12)" fill="${OR}"/>${leaf(52, 38, 30)}${leaf(76, 36, -20)}${leaf(16, 24, 10)}`)}
      <path d="M0 58H320M0 116H320M0 174H320" stroke="${WHITE}" stroke-width="2"/>`);

    const house = (x, y, w, c) => `<rect x="${x}" y="${y - 24}" width="${w}" height="24" fill="${c}"/><rect x="${x + w * .6}" y="${y - 24}" width="${w * .4}" height="24" fill="#2a2924" opacity=".1"/><path d="M${x - 5} ${y - 23}L${x + 8} ${y - 38}H${x + w - 8}L${x + w + 5} ${y - 23}Z" fill="#5b6670"/><path d="M${x + 2} ${y - 30}H${x + w - 2}" stroke="#7d8a92" stroke-width="1.500"/><rect x="${x + 6}" y="${y - 17}" width="13" height="10" fill="#f0dca0"/><path d="M${x + 12.5} ${y - 17}v10M${x + 6} ${y - 12}h13" stroke="#6b4a35"/><rect x="${x + w - 15}" y="${y - 18}" width="10" height="18" fill="#6b4a35"/>`;
    add('ws-record', '320 224', 'とうきょうでいちばんつよかったしゅんかんふうそくは、1938ねん9がつ1にちのまいびょう46.7メートル', `
      ${bg(224, '#8fa3b0')}${cloud(50, 40, 1.500, '#7b8f9c')}${cloud(270, 54, 1.600, '#7b8f9c')}${cloud(290, 84, 1, '#a5b6c0')}
      <path d="M0 150H40V138H76V152H120V142H200V150H252V140H320V190H0Z" fill="#7b8f9c"/>
      <path d="M0 184H320V224H0Z" fill="#c9b48c"/>
      ${house(10, 184, 62, '#b89a74')}
      <rect x="126" y="44" width="68" height="140" rx="5" fill="${RD}"/><path d="M126 49Q126 44 131 44H146V184H126Z" fill="#d98472"/>
      <rect x="226" y="154" width="68" height="30" rx="5" fill="#a9d0de"/>
      ${[170, 148, 126, 104, 82, 64].map((y, i) => wind(136 + i % 2 * 8, y, 34 - i % 3 * 5)).join('')}${wind(240, 174, 26)}
      ${bent(88, 184, .9, 20, '#5f8a6d')}${leaf(112, 100, 20)}${leaf(208, 80, -20)}${leaf(222, 112, 30)}${leaf(100, 74, -10)}
      ${tag(160, 26, '46.7メートル（まいびょう）', null, null, 13)}${tag(260, 138, '10メートル')}
      ${L(160, 210, '1938ねん9がつ1にち とうきょう', 13)}`);

    add('ws-look', '320 228', 'みてみよう。てんきよほうで、さいだいふうそくとさいだいしゅんかんふうそくのふたつのかずをさがし、しゅんかんのほうが1.5ばいくらいおおきいかくらべる', `
      ${room(228, 178)}
      <path d="M30 168H238V194H30Z" fill="#a27a5a"/><path d="M30 168H238V173H30Z" fill="#c09a74"/><path d="M134 173V194" stroke="#85624a" stroke-width="2"/>${shadow(134, 196, 112, 4)}
      <path d="M112 158H156L162 168H106Z" fill="#4a5359"/>
      <rect x="16" y="18" width="236" height="142" rx="7" fill="#3a3f42"/><rect x="22" y="24" width="224" height="130" rx="3" fill="#b9d8e4"/><path d="M22 24H246V52H22Z" fill="${BL}"/>
      ${cloud(222, 38, .6)}<path d="M34 34h9q5 0 5 -4M34 42h15q5 0 5 -4" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <rect x="30" y="60" width="208" height="38" rx="6" fill="#eaf4f6"/><rect x="30" y="106" width="208" height="38" rx="6" fill="#f6dfc4"/>
      ${L(134, 43, 'あしたの かぜ', 14, 'middle', '#fff', 700)}${L(40, 83, 'さいだい ふうそく', 12.5, 'start')}${L(230, 84, '？ m/s', 14, 'end', '', 700)}${L(40, 129, 'さいだい しゅんかん', 12.5, 'start')}${L(230, 130, '？ m/s', 14, 'end', '', 700)}
      ${shadow(284, 204, 20, 4)}${person(284, 204, 1.750, { top: '#e5b844', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-15 -25" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="-16.600" cy="-25.600" r="1.900" fill="#f3cfae"/>` })}
      ${L(134, 216, 'しゅんかんの ほうが おおきい？', 13)}`);

    add('ws-look-flag', '320 226', 'みてみよう。きたかぜのひ、はたはきたからふいてくるかぜで、みなみのほうへなびいているか', `
      ${bg(226, '#ead9c0')}<rect x="28" y="12" width="264" height="162" fill="#c5dfe8"/>
      ${cloud(246, 74, .8)}
      <path d="M28 138Q100 126 170 136T292 130V174H28Z" fill="#a5c98f"/><g transform="translate(-24 4)"><path d="M196 138V112H252V138Z" fill="#f0e2c8"/><path d="M190 113L200 100H248L258 113Z" fill="#8a9aa2"/><path d="M204 119h9v9h-9zM220 119h9v9h-9zM236 119h9v9h-9z" fill="#8fc0dc"/></g>
      <path d="M148 160V34H152V160Z" fill="#dfe6e8"/><path d="M150 34H152V160H150Z" fill="#93a7b1"/><circle cx="150" cy="33" r="3.500" fill="#e5b844"/>
      <path d="M152 40Q168 32 184 40T218 38V74Q200 84 184 76T152 76Z" fill="${RD}"/><path d="M168 36.500Q178 37 184 40T200 41V79Q192 79.500 184 76T168 73Z" fill="#d98472"/>
      ${wind(72, 62, 44)}${wind(60, 84, 50)}${wind(80, 106, 40)}
      <path d="M28 12H292V174H28Z" fill="none" stroke="${WHITE}" stroke-width="7"/>
      <path d="M14 6H46Q50 90 34 178H14Z" fill="#e9b98c"/><path d="M26 6H34Q38 90 26 178H20Q30 90 26 6Z" fill="#d9a070"/><path d="M306 6H274Q270 90 286 178H306Z" fill="#e9b98c"/><path d="M294 6H286Q282 90 294 178H300Q290 90 294 6Z" fill="#d9a070"/>
      <rect y="174" width="320" height="8" fill="${WHITE}"/><rect y="182" width="320" height="44" fill="#d3b58c"/>
      ${back(256, 182, 1.900, '#e5b844')}
      ${tag(70, 32, 'きた', null, null, 13)}${tag(248, 32, 'みなみ', null, null, 13)}
      ${L(160, 210, 'はたは みなみへ なびく？', 13)}`);
  }

  // ---------- 風の音 ----------
  {
    const hyu = (x, y, s, z, r = -6) => `<g class="lb"><text class="tx" transform="translate(${x} ${y}) rotate(${r})" text-anchor="middle" style="font-size:${z}px;letter-spacing:0;font-weight:700;fill:#3f6d96">${s}</text></g>`;
    add('wsd-wire', '320 222', 'かぜのつよいときにでんせんがヒューヒューなるげんしょうは、きげんぜんからしられ、エオルスおんとよばれる', `
      ${bg(222, '#c9d9df')}${cloud(60, 34, 1.200, '#dfe9ec')}${cloud(262, 28, 1, '#dfe9ec')}
      ${hill(170, '#9fbfa0')}<path d="M112 190V162H158V190Z" fill="#f0e2c8"/><path d="M104 164L135 142L166 164Z" fill="${RD}"/><path d="M135 142L166 164H146Z" fill="#a94f3d"/><rect x="126" y="170" width="16" height="12" fill="#8fc0dc"/>
      <path d="M0 188H320V222H0Z" fill="#c9b893"/>
      ${bent(84, 188, .9, 12)}${bent(204, 188, 1, 13)}${bent(234, 188, .8, 11)}
      ${pole(36, 190, 146)}${pole(284, 190, 146)}
      <path d="M53 45Q160 68 267 45M19 45Q-4 48 -10 50M301 45Q320 48 330 50M49 62Q160 88 271 62" fill="none" stroke="${INK}" stroke-width="2.200"/>
      <path d="M53 45Q160 74 267 45M53 45Q160 62 267 45M49 62Q160 94 271 62" fill="none" stroke="${INK}" stroke-width="1" opacity=".35"/>
      ${wind(60, 100, 44)}${wind(76, 122, 52)}${wind(176, 134, 40)}
      ${hyu(162, 40, 'ヒュー', 22)}${hyu(222, 100, 'ヒュー', 17, 5)}
      ${L(160, 210, 'エオルスおん', 15, 'middle', '', 700)}`);

    add('wsd-karman', '320 268', 'カルマンうず。ほそいはしらのうしろに、ひだりとみぎからかわりばんこにはがれていくうずのれつ', `
      ${bg(268, '#d3e6ec')}<path d="M88 0H232V236H88Z" fill="#e3f0f3"/>
      <path d="M20 236V110M20 80V0M76 236V170M76 124V104M76 54V0M244 236V204M244 160V136M244 92V64M300 236V204M300 160V20" stroke="#eef6f8" stroke-width="3" stroke-linecap="round"/>
      <path d="M112 236V212C112 186 96 178 96 150M136 236V214C136 190 126 190 125 172M184 236V214C184 190 194 190 195 172M208 236V212C208 186 224 178 224 150" fill="none" stroke="#8fc0dc" stroke-width="3" stroke-linecap="round"/>
      ${arrow(112, 208, 0, 14, '#6a98bd', 7)}${arrow(208, 208, 0, 14, '#6a98bd', 7)}
      ${swirl(136, 146, 18, 1, BL, 3.200, -1.6)}${swirl(184, 114, 20, -1, RD, 3.200, -1.6)}${swirl(134, 78, 22, 1, BL, 3.200, -1.6)}${swirl(186, 40, 24, -1, RD, 3.200, -1.6)}
      ${cut(160, 184, 15)}
      <path d="M0 236H320V268H0Z" fill="#a9c8d4"/>
      ${tag(48, 146, 'ひだり', 120.5, 146, 12, BL)}${tag(272, 114, 'みぎ', 201, 114, 12, RD)}${tag(48, 78, 'ひだり', 115, 78, 12, BL)}${tag(272, 40, 'みぎ', 206.5, 40, 12, RD)}
      ${tag(262, 184, 'せんの きりくち', 170, 184)}${tag(48, 212, 'かぜ', 112, 226)}
      ${L(160, 257, 'かわりばんこに はがれる うず', 13)}`);

    add('wsd-sway', '320 222', 'うずがひだりみぎかわりばんこにはがれると、せんはかぜとちょっかくのむきにゆれ、くうきがおされて、そのくりかえしがおとになる', `
      ${bg(222, '#d3e6ec')}${cloud(276, 52, .9, '#eaf4f6')}<path d="M0 172Q100 160 200 170T320 166V222H0Z" fill="#a5c98f"/><path d="M0 188H320V222H0Z" fill="#c9b893"/>
      ${wind(8, 88, 36, '#6a98bd')}${wind(8, 112, 36, '#6a98bd')}${wind(16, 136, 28, '#6a98bd')}
      ${cut(92, 76, 13, .35)}${cut(92, 128, 13, .35)}${cut(92, 102, 14)}
      ${arrow(92, 37, 0, 18, OR, 8)}${arrow(92, 167, 180, 18, OR, 8)}
      ${swirl(132, 80, 13, 1, BL, 2.600, -1.500)}${swirl(162, 124, 13, -1, RD, 2.600, 1.500)}
      ${[188, 206, 224, 242].map((x, i) => `<path d="M${x} ${76 - i * 5}Q${x + 13 + i * 2} 102 ${x} ${128 + i * 5}" fill="none" stroke="#9b8fc4" stroke-width="3" stroke-linecap="round" opacity="${1 - i * .17}"/>`).join('')}
      ${shadow(286, 186, 18, 3)}${person(288, 186, 1.700, { top: RD, arm: earArmL(RD) })}
      ${tag(160, 22, 'かぜと ちょっかくに ゆれる', null, null, 13)}
      ${L(84, 208, 'うえ・した に ゆれる', 12.5)}${L(236, 208, 'くうきの ふるえ ＝ おと', 12.5)}`);

    add('wsd-mic', '320 222', 'マイクにはいるかぜのざつおんのほとんどは、とおくからつたわるおとではなく、そのばでみだれたかぜがあつりょくをゆらしているもの', `
      ${bg(222, '#cfe0dc')}<path d="M0 150Q70 128 150 146T320 136V222H0Z" fill="#a9c69a"/>${tree(288, 150, .8, '#7fae8a')}${tree(262, 148, .6, '#7fae8a')}<path d="M0 176H320V222H0Z" fill="#8db57e"/>
      ${shadow(222, 186, 44, 5)}<path d="M219 118H225V176L250 186H244L222 178L200 186H194L219 176Z" fill="#4a5359"/>
      <path d="M212 84H232L228 126H216Z" fill="#6f7f88"/><path d="M222 84H232L228 126H222Z" fill="#566269"/><rect x="208" y="82" width="28" height="7" rx="3" fill="#b7bdbf"/>
      <circle cx="222" cy="64" r="22" fill="#4a5359"/><circle cx="218" cy="60" r="15" fill="#6f7f88"/><path d="M203 56H241M201 66H243M205 76H239M212 44V84M222 42V86M232 44V84" stroke="#3a3f42" stroke-width="1" opacity=".6"/>
      ${wind(8, 62, 62)}${wind(16, 90, 58)}${wind(8, 118, 70)}
      ${swirl(120, 58, 15, 1, BL, 3, 2)}${swirl(166, 48, 13, -1, RD, 3, 1)}${swirl(152, 86, 16, -1, BL, 3, 0)}${swirl(186, 104, 13, 1, RD, 3, 3)}${swirl(114, 104, 12, 1, BL, 2.600, 1)}
      ${tag(74, 144, 'みだれた かぜ', 107, 111)}${tag(282, 100, 'マイク', 236, 72)}
      ${tag(160, 18, 'マイクの「ゴー」の おおくは', null, null, 13)}${L(160, 208, 'とおくからの おとでは ない', 13.5)}`);

    const chalk = '#f4f1e4';
    add('wsd-formula', '320 226', '1びょうにうずができるかずは、かぜのはやさわる、せんのふとさかける5で、およそきまる。そのかずがおとのたかさになる', `
      ${room(226, 206, '#ecdfc8', '#c9a27c')}
      <rect x="10" y="12" width="300" height="182" rx="4" fill="#a27a5a"/><rect x="10" y="12" width="300" height="5" fill="#c09a74"/><rect x="18" y="20" width="284" height="162" fill="#4b7462"/><path d="M18 20H302L18 120Z" fill="#547e6b"/><rect x="18" y="182" width="284" height="8" fill="#c09a74"/><rect x="236" y="179" width="16" height="4" rx="1" fill="${WHITE}"/><rect x="256" y="179" width="12" height="4" rx="1" fill="#f0c890"/>
      ${swirl(42, 38, 8, 1, '#a9d0de', 2.200, -1)}${swirl(278, 40, 8, -1, '#f0b9a8', 2.200, 1)}
      ${wind(44, 72, 22, '#a9d0de', 2.600)}${cut(54, 101, 7)}
      <path d="M80 84H240" stroke="${chalk}" stroke-width="2.400" stroke-linecap="round"/>
      ${L(160, 43, '1びょうに できる うずの かず', 13, 'middle', '#f2cf6b')}${L(160, 75, 'かぜの はやさ', 15, 'middle', chalk)}${L(160, 106, 'せんの ふとさ × 5', 15, 'middle', chalk)}
      ${L(160, 139, '＝ おとの たかさ（ヘルツ）', 14, 'middle', '#f2cf6b')}
      ${L(160, 168, '5ぶんの1＝ストローハルすう（やく0.2）', 12, 'middle', chalk)}`);

    // うずの間かくと大きさは太さに比例（1ミリ : 3ミリ）
    const row = (y, r, x0, x1, w) => { let s = ''; const g = r * 3.2; for (let i = 0, x = x0 + r * 3.4; x < x1; i++, x += g) s += swirl(+x.toFixed(1), y + (i % 2 ? 1 : -1) * r * 1.25, +(r * 1.25).toFixed(1), i % 2 ? -1 : 1, i % 2 ? RD : BL, w, i % 2 ? 1.5 : -1.5); return s + cut(x0, y, r); };
    add('wsd-pitch', '320 250', 'せんがほそいほど、かぜがはやいほど、たかいおとになる。ふとさ1ミリでまいびょう5メートルならやく1000ヘルツ、ふとさ3ミリでまいびょう10メートルならやく670ヘルツ', `
      ${bg(250, '#d3e6ec')}<path d="M0 126H320V250H0Z" fill="#bcd6df"/><path d="M0 222H320V250H0Z" fill="#a9c8d4"/>
      ${arrow(64, 82, 90, 21, '#6a98bd', 7)}${arrow(60, 182, 90, 42, '#6a98bd', 7)}
      ${row(82, 4.500, 80, 200, 1.600)}${row(182, 13.500, 80, 218, 3)}
      ${tag(156, 20, 'ほそいほど・はやいほど たかい', null, null, 13)}
      ${pill(56, 54, '1ミリ・5m/s', 88)}${tag(146, 108, 'うずが たくさん できる')}${pill(58, 144, '3ミリ・10m/s', 94)}
      ${T(274, 70, 'やく', 12.5)}${T(274, 87, '1000ヘルツ', 14, '', 'middle', 700)}${T(276, 178, 'やく', 12.5)}${T(276, 195, '670ヘルツ', 14, '', 'middle', 700)}
      ${next(246, 66, OR)}${next(248, 174, OR)}
      ${L(160, 240, 'せんを きった ところ', 12)}`);

    const coil = (x, y, c, d) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${d}" stroke-width="7"/><circle cx="${x - .8}" cy="${y - .8}" r="10" fill="none" stroke="${c}" stroke-width="3.500"/>`;
    add('wsd-indep', '320 250', 'エオルスおんのたかさは、はりがねのざいりょう、ながさ、はりぐあいにはかんけいなく、かぜのはやさにひれいし、ふとさにはんぴれいする', `
      ${bg(250, '#d8bd97')}<path d="M0 60H320M0 130H320M0 196H320" stroke="#c9a97e" stroke-width="2"/>
      <rect x="10" y="42" width="146" height="164" rx="8" fill="#2a2924" opacity=".12"/><rect x="8" y="38" width="146" height="164" rx="8" fill="#dcdcd4"/>
      <rect x="168" y="42" width="146" height="164" rx="8" fill="#2a2924" opacity=".12"/><rect x="166" y="38" width="146" height="164" rx="8" fill="#cfe4ea"/>
      ${coil(104, 88, '#e0a070', '#b0683e')}${coil(134, 88, '#dfe6e8', '#8a9aa2')}
      <path d="M92 124H112M92 133H144" stroke="#6f7f88" stroke-width="3" stroke-linecap="round"/>
      <path d="M94 160H142M94 176Q118 194 142 176" fill="none" stroke="#6f7f88" stroke-width="2.500"/><path d="M93 154v12M143 154v12M93 170v12M143 170v12" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
      ${wind(266, 90, 8, BL)}${wind(262, 110, 30, BL)}
      ${cut(264, 158, 4)}${cut(290, 158, 12)}
      ${L(81, 60, 'かんけい ない', 13.5, 'middle', '', 700)}${L(239, 60, 'きめる', 13.500, 'middle', '#a94f3d', 700)}
      ${L(18, 93, 'ざいりょう', 12, 'start')}${L(18, 133, 'ながさ', 12, 'start')}${L(18, 174, 'はりぐあい', 12, 'start')}
      ${L(174, 93, 'かぜの はやさ', 12, 'start')}${L(174, 162, 'せんの ふとさ', 12, 'start')}
      ${tag(160, 20, 'おとの たかさを きめるのは', null, null, 13)}
      <g transform="translate(46 226) rotate(-84) scale(.9)"><rect x="-3" y="-10" width="6" height="52" fill="#6b4a35"/><path d="M-5 40H5L4 54H-4Z" fill="#85624a"/><ellipse cy="-28" rx="17" ry="14" fill="#c97f3e"/><ellipse cy="-6" rx="13" ry="11" fill="#c97f3e"/><path d="M-9 -20H9V-10H-9Z" fill="#c97f3e"/><ellipse cx="4" cy="-29" rx="11" ry="10" fill="#dda06a"/><ellipse cx="3" cy="-6" rx="8" ry="8" fill="#dda06a"/><rect x="-3" y="-8" width="6" height="16" fill="#6b4a35"/><circle cy="-14" r="5" fill="#5a4334"/><rect x="-7" y="-34" width="14" height="3" fill="#5a4334"/><path d="M-1.500 -32V50M1.500 -32V50" stroke="${WHITE}" stroke-width=".8"/></g>
      ${L(208, 232, 'ギターの げんとは ちがう', 13)}`);

    add('wsd-strouhal', '320 236', '1878ねん、ストローハルがはりがねをたてにつけたドラムをまわして、おとのたかさをしらべた。かかりすうは0.185だった', `
      ${room(236, 186, '#e3d6bd', '#b08d67')}<rect x="14" y="44" width="50" height="66" fill="#8a6449"/><rect x="18" y="48" width="42" height="58" fill="#cfe4ea"/><path d="M39 48V106M18 77H60" stroke="#8a6449" stroke-width="3"/>
      ${shadow(142, 208, 74, 7)}
      <path d="M84 196H200L208 208H76Z" fill="#7a573f"/><rect x="76" y="206" width="132" height="6" fill="#64452f"/>
      <rect x="138" y="42" width="8" height="156" fill="#8a9aa2"/><rect x="138" y="42" width="3" height="156" fill="#cfd8db"/>
      <ellipse cx="142" cy="172" rx="58" ry="14" fill="#8a6449"/><ellipse cx="142" cy="168" rx="58" ry="14" fill="#c09a74"/><ellipse cx="142" cy="168" rx="8" ry="2.500" fill="#6f7f88"/>
      <path d="M88 70V166M196 70V166" stroke="${RD}" stroke-width="2.600"/>
      <rect x="138" y="70" width="8" height="98" fill="#8a9aa2"/><rect x="138" y="70" width="3" height="98" fill="#cfd8db"/>
      <ellipse cx="142" cy="70" rx="58" ry="14" fill="#8a6449"/><ellipse cx="142" cy="66" rx="58" ry="14" fill="#d3ae86"/><rect x="138" y="42" width="8" height="25" fill="#8a9aa2"/><rect x="138" y="42" width="3" height="25" fill="#cfd8db"/>
      <path d="M94 184Q142 204 186 186" fill="none" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><path d="M200 178L190.500 193L182.500 180Z" fill="${OR}"/>
      ${shadow(262, 210, 24, 4)}${person(262, 210, 2.100, { top: '#4a5568', bottom: '#5b5048', hair: '#6b4a35', arm: `<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-13 -19" stroke="#4a5568" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="-15" cy="-18.400" r="1.900" fill="#f3cfae"/>` })}<path d="M258 163L262 170L266 163Z" fill="${WHITE}"/>
      ${tag(160, 20, '1878ねん ストローハル', null, null, 13)}${tag(256, 96, 'はりがね', 196, 104)}
      ${tag(43, 134, 'かかりすう')}<g class="lb"><rect x="11" y="148" width="64" height="26" rx="13" fill="#4f7fa8"/>${T(43, 166.500, '0.185', 16, '#fff', 'middle', 700)}</g>
      ${L(142, 229, 'ドラムを まわす', 12.5)}`);

    add('wsd-hiemenz', '320 244', 'カルマンのきっかけは、だいがくいんせいヒーメンツのみずそうのじっけん。えんちゅうのまわりのみずをさゆうたいしょうにながそうとしても、いつもゆれた', `
      ${room(244, 200, '#dfe5dc', '#b08d67')}
      ${person(274, 170, 2.100, { top: '#6f8f7a', bottom: '#5b5048', hair: '#6b4a35', legs: false })}
      <rect y="148" width="320" height="12" fill="#a27a5a"/><rect y="148" width="320" height="4" fill="#c09a74"/><path d="M20 160H32V206H20ZM288 160H300V206H288Z" fill="#85624a"/>
      <path d="M14 62H226V148H14Z" fill="#a9d6e6"/><path d="M14 62H226V72H14Z" fill="#cde8f0"/><path d="M14 128H226V148H14Z" fill="#8fc3d8"/>
      ${arrow(46, 90, 90, 16, '#6a98bd', 6)}${arrow(46, 122, 90, 16, '#6a98bd', 6)}
      <path d="M78 106C96 106 98 92 112 92S134 122 150 122S172 90 188 90S208 120 224 116" fill="none" stroke="${OR}" stroke-width="4" stroke-linecap="round"/>
      ${swirl(110, 116, 8, -1, RD, 2, 1.5)}${swirl(148, 95, 9, 1, BL, 2, -1.5)}${swirl(186, 118, 10, -1, RD, 2, 1.500)}
      ${cut(68, 106, 12)}
      <path d="M14 50V148H226V50" fill="none" stroke="#7fa3b0" stroke-width="4" stroke-linejoin="round"/><path d="M22 76V136" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      ${tag(74, 22, 'みずそうの じっけん')}${tag(180, 44, 'いつも ゆれる', 188, 90, 13)}${tag(272, 72, 'ヒーメンツ')}
      ${tag(72, 180, 'えんちゅう', 68, 114)}
      ${L(200, 184, 'ずれた ならびだけが あんてい', 12, 'middle', '', 700)}${L(160, 230, '1911〜1912ねん カルマン', 13)}`);

    const harp = (x, y, w, h, n, vary) => { let s = ''; for (let i = 0; i < n; i++) { const yy = +(y + 5 + i * (h - 10) / (n - 1)).toFixed(1); s += `<path d="M${x + 10} ${yy}H${x + w - 10}" stroke="#fff3d0" stroke-width="${vary ? (.6 + i * .36).toFixed(2) : 1.2}"/>`; } return `<path d="M${x} ${y + h}H${x + w}V${y + h + 12}H${x}Z" fill="#7a4f33"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b87a4c"/><path d="M${x} ${y}H${x + w}V${y + 3}H${x}Z" fill="#d09a6c"/><ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="11" ry="${h * .24}" fill="#5a3a28"/>${s}<path d="M${x + 9} ${y + 2}V${y + h - 2}M${x + w - 9} ${y + 2}V${y + h - 2}" stroke="#5a3a28" stroke-width="3.500"/>`; };
    const col = (x, y, h) => `<rect x="${x}" y="${y - h}" width="13" height="${h}" fill="#f0e6d2"/><rect x="${x + 8}" y="${y - h}" width="5" height="${h}" fill="#d3c4a6"/><path d="M${x + 4} ${y - h}V${y}" stroke="#ddd0b6"/><rect x="${x - 3}" y="${y - h - 4}" width="19" height="5" fill="#f7efdf"/><rect x="${x - 3}" y="${y - 3}" width="19" height="4" fill="#d3c4a6"/>`;
    add('wsd-harp', '320 232', 'なまえのエオルスはギリシャしんわのかぜのかみアイオロスから。かぜでなることエオリアンハープはこだいからしられた', `
      ${bg(232, '#bcdae6')}<path d="M0 128H320V170H0Z" fill="#6a9fc0"/><path d="M0 128H320V133H0Z" fill="#8fbcd4"/>
      <path d="M150 178Q230 150 320 156V232H0V190Q70 196 150 178Z" fill="#c9bb8a"/><path d="M0 200H320V232H0Z" fill="#d6c79c"/>
      ${col(232, 162, 64)}${col(262, 162, 64)}${col(292, 162, 64)}<path d="M224 94H314V86H224Z" fill="#f0e6d2"/><path d="M222 86L269 66L316 86Z" fill="#f7efdf"/><path d="M269 66L316 86H288Z" fill="#d3c4a6"/>
      ${cloud(70, 104, 2.400, '#eaf4f6')}
      <g transform="translate(66 98) scale(2.100)"><path d="M-9 0Q-10 -13 0 -14T9 0Z" fill="${WHITE}"/><path d="M-6 -12Q4 -8 8 0H1Q-2 -8 -6 -12Z" fill="#8fc0dc"/><circle cy="-22" r="8.400" fill="#f3cfae"/><path d="M-8.500 -20Q-10 -31 0 -31.500T8.500 -21Q6 -26 0 -26T-8.500 -20Z" fill="#e8e4da"/><path d="M-8.500 -20Q-8 -8 1 -8Q8 -9 8.400 -18Q5 -15.500 0 -16.500Q-5 -15 -8.500 -20Z" fill="#e8e4da"/><path d="M-1.500 -23.200a1 1 0 1 0 .01 0M4 -23.200a1 1 0 1 0 .01 0" fill="${INK}"/><circle cx="4" cy="-17.600" r="1.500" fill="#b5705f"/><circle cx="-4.500" cy="-20" r="1.500" fill="#e3aab2"/><circle cx="7" cy="-20" r="1.300" fill="#e3aab2"/></g>
      ${wind(92, 58, 44)}${wind(100, 76, 60)}${wind(112, 98, 66)}${wind(116, 118, 50)}
      ${shadow(170, 196, 84, 5)}<rect x="106" y="178" width="22" height="16" fill="#b5a88c"/><rect x="208" y="178" width="22" height="16" fill="#b5a88c"/>
      ${harp(92, 138, 154, 32, 6)}
      ${tag(98, 20, 'かぜの かみ アイオロス', null, null, 13)}${tag(248, 44, 'エオリアン・ハープ', 190, 141)}
      ${L(160, 220, 'こだいから しられていた', 13)}`);

    add('wsd-window', '320 246', 'エオリアンハープは、まどをすこしだけあけたまどべにおいてつかった。げんはすべておなじおとにあわせ、ふとさのちがうげんでちがうばいおんがでる', `
      ${bg(246, '#dfcfb4')}<path d="M0 196H320V246H0Z" fill="#c4a27a"/>
      <rect x="62" y="16" width="196" height="138" fill="#bcdae6"/><path d="M62 112Q120 96 170 108T258 100V154H62Z" fill="#a5c98f"/>${tree(226, 116, .8)}${tree(96, 118, .7)}${cloud(120, 44, .8)}
      <path d="M66 82V20H254V82" fill="none" stroke="${WHITE}" stroke-width="6"/><path d="M129 20V78M191 20V78" stroke="${WHITE}" stroke-width="4"/>
      <path d="M66 74H254V128H66Z" fill="#dcebee" opacity=".45"/><path d="M66 74H254V128H66Z" fill="none" stroke="#f4ead6" stroke-width="7"/><path d="M129 74V128M191 74V128" stroke="#f4ead6" stroke-width="4"/><path d="M62 129H258V132H62Z" fill="#c9b893"/>
      <path d="M58 12H262V156H258V16H62V156H58Z" fill="#b89a74"/>
      <rect x="40" y="172" width="240" height="14" fill="${WHITE}"/><rect x="40" y="184" width="240" height="7" fill="#c9b893"/>
      ${harp(76, 144, 168, 24, 6, 1)}
      ${[92, 144, 196].map(x => `<path d="M${x} 137h22q8 0 8 5" fill="none" stroke="${WHITE}" stroke-width="2.800" stroke-linecap="round"/>`).join('')}
      <path d="M18 8H58Q60 80 46 120Q40 160 30 194H12Z" fill="#7fae9a"/><path d="M30 8H42Q44 90 32 130L20 194H16Q34 90 30 8Z" fill="#659682"/><path d="M302 8H262Q260 80 274 120Q280 160 290 194H308Z" fill="#7fae9a"/><path d="M290 8H278Q276 90 288 130L300 194H304Q286 90 290 8Z" fill="#659682"/>
      ${tag(160, 101, 'すこし あく', 160, 138)}${tag(214, 209, 'ふとさの ちがう げん', 214, 163)}
      ${L(160, 236, 'まどを すこし あけて おく', 13)}`);

    const pylon = (x, y, s, c = '#8a9aa2') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0L-5 -70V-112L0 -122L5 -112V-70L16 0M-16 0L9 -44M16 0L-9 -44M-9 -44L5 -76M9 -44L-5 -76M-5 -76L5 -100M5 -76L-5 -100M-26 -104H26L5 -112M-26 -104L-5 -112M-22 -84H22" fill="none" stroke="${c}" stroke-width="2.600" stroke-linejoin="round"/></g>`;
    add('wsd-damper', '320 236', 'そうでんせんはカルマンうずでゆれ、ながくつづくとほそいせんがつかれてきれる。おもりのついたストックブリッジダンパーでゆれをへらす', `
      ${bg(236, '#cfe0e6')}<path d="M0 160L60 116L110 146L180 104L250 150L320 118V236H0Z" fill="#a9c0c4"/><path d="M0 176Q90 146 180 170T320 160V236H0Z" fill="#9fbf98"/><path d="M0 204H320V236H0Z" fill="#c9b893"/>
      ${pylon(282, 190, .95)}${pylon(196, 172, .4, '#9fb0b6')}
      <path d="M0 62Q130 92 257 91" fill="none" stroke="#4a5359" stroke-width="6" opacity=".18"/><path d="M0 50Q130 104 257 91M0 76Q130 78 257 91" fill="none" stroke="#4a5359" stroke-width="3" opacity=".3"/>
      <path d="M0 62Q130 92 257 91" fill="none" stroke="#4a5359" stroke-width="5"/><path d="M0 61Q130 91 257 90" fill="none" stroke="#93a7b1" stroke-width="1.600"/>
      <path d="M94 72H106V100H94Z" fill="#6f7f88"/><path d="M94 72H99V100H94Z" fill="#93a7b1"/><circle cx="100" cy="92" r="2.500" fill="#dfe6e8"/>
      <path d="M58 106Q100 92 142 106" fill="none" stroke="#6f7f88" stroke-width="3.500"/>
      <rect x="38" y="97" width="30" height="18" rx="6" fill="#4f6f8c"/><rect x="38" y="97" width="30" height="8" rx="4" fill="#7fa0bb"/><rect x="132" y="97" width="30" height="18" rx="6" fill="#4f6f8c"/><rect x="132" y="97" width="30" height="8" rx="4" fill="#7fa0bb"/>
      ${arrow(212, 60, 0, 15, OR, 8)}${arrow(212, 122, 180, 15, OR, 8)}
      ${wind(12, 24, 30)}${wind(8, 41, 20)}
      ${tag(100, 140, 'ダンパー', 100, 98)}${tag(52, 162, 'おもり', 50, 110)}
      ${tag(180, 20, 'かぜ まいびょう 1〜7メートル')}${tag(166, 44, '1びょうに 3〜150かい ゆれる')}
      ${L(160, 224, 'ながく ゆれると せんが きれる', 13)}`);

    let h1 = '';
    const deck = t => 138 - Math.sin(Math.PI * t) * 6, tw = t => Math.sin(2 * Math.PI * t) * 13, cab = t => 58 + 66 * (1 - (2 * t - 1) ** 2);
    let up = [], lo = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20, x = 66 + 188 * t; up.push([x.toFixed(1), (deck(t) - tw(t) - 2.5).toFixed(1)]); lo.push([x.toFixed(1), (deck(t) + tw(t) + 2.5).toFixed(1)]); if (i % 2 === 0 && i && i < 20) h1 += `M${x.toFixed(1)} ${cab(t).toFixed(1)}V${Math.max(cab(t) + 1, Math.min(deck(t) + tw(t), deck(t) - tw(t))).toFixed(1)}`; }
    const j = a => a.map(p => p.join(' ')).join('L');
    const A = `M${j(up.slice(0, 11))}L${j(lo.slice(0, 11).reverse())}Z`, B = `M${j(up.slice(10))}L${j(lo.slice(10).reverse())}Z`;
    const mid = up.map((p, i) => [p[0], deck(i / 20).toFixed(1)]);
    const tower = x => `<path d="M${x - 8} 182V44H${x - 3}V182ZM${x + 4} 182V44H${x + 9}V182Z" fill="#8fa38f"/><path d="M${x + 6} 182V44H${x + 9}V182Z" fill="#6f8470"/><path d="M${x - 8} 48H${x + 9}M${x - 8} 78H${x + 9}M${x - 8} 108H${x + 9}" stroke="#7b917c" stroke-width="4"/><rect x="${x - 15}" y="170" width="31" height="16" fill="#b7b2a4"/>`;
    add('wsd-tacoma', '320 246', 'よくあるごかい。1940ねんのタコマナローズばしのらっかは、きょうめいのれいとされてきたが、そのせつめいはまちがい。おもなせつめいはねじれフラッター', `
      ${bg(246, '#cddade')}${cloud(160, 60, 1.200, '#dfe9ec')}<path d="M0 150Q40 128 90 142T200 136T320 126V180H0Z" fill="#a3b9ae"/><path d="M0 164H320V246H0Z" fill="#7fa6b8"/><path d="M0 164H320V168H0Z" fill="#a5c4d1"/><path d="M96 178h30M180 184h34M136 196h40M22 196h28M262 194h36" stroke="#a5c4d1" stroke-width="2.500" stroke-linecap="round"/>
      <path d="M0 136H66V143H0ZM254 136H320V143H254Z" fill="#8a9aa2"/><path d="M0 143H66M254 143H320" stroke="#5b6b74" stroke-width="2.500"/>
      <path d="${h1}M20 90V136M42 73V136M278 73V136M300 90V136" stroke="#6f7f88" stroke-width="1.200"/>
      ${tower(66)}${tower(254)}
      <path d="M0 105L66 46Q160 200 254 46L320 105" fill="none" stroke="none"/><path d="M0 106L66 ${cab(0)}Q160 ${cab(0) + 132} 254 ${cab(0)}L320 106" fill="none" stroke="#4a5359" stroke-width="3"/>
      <path d="${A}" fill="#d9dcd8"/><path d="${B}" fill="#5b6b74"/><path d="M${j(lo.slice(0, 11))}" fill="none" stroke="#5b6b74" stroke-width="3"/><path d="M${j(lo.slice(10))}" fill="none" stroke="#8a9aa2" stroke-width="3"/>
      <path d="M${j(mid.slice(1, 9))}" fill="none" stroke="#e5b844" stroke-width="1.500" stroke-dasharray="5 4"/>
      <path d="M100 112Q88 130 98 154" fill="none" stroke="${OR}" stroke-width="4" stroke-linecap="round"/><path d="M103 164L91 156L104 150Z" fill="${OR}"/><path d="M220 160Q232 142 222 118" fill="none" stroke="${OR}" stroke-width="4" stroke-linecap="round"/><path d="M217 108L229 116L216 122Z" fill="${OR}"/>
      ${wind(8, 62, 26)}${wind(126, 76, 26)}
      ${tag(160, 20, '1940ねん タコマナローズばし', null, null, 13)}
      <g class="lb"><rect x="8" y="208" width="138" height="26" rx="13" fill="#e6e2da"/><path d="M18 216l10 10M28 216l-10 10" stroke="${RD}" stroke-width="3.500" stroke-linecap="round"/>${T(89, 225.500, '「きょうめい」だけ', 11.5)}<rect x="156" y="208" width="156" height="26" rx="13" fill="${WHITE}"/><circle cx="175" cy="221" r="6.500" fill="none" stroke="${GR}" stroke-width="3.500"/>${T(245, 226, 'ねじれフラッター', 14, '', 'middle', 700)}</g>`);

    add('wsd-look', '320 230', 'みてみよう。かぜのつよいひにいえのなかで、そとのヒューというおとをきき、かぜがつよくなるとおとがたかくなるか、よそうしてからききくらべる', `
      ${bg(230, '#a9bdc8')}${cloud(250, 30, 1.300, '#c3d2da')}${cloud(196, 54, .9, '#bccdd6')}
      <path d="M160 168Q230 154 320 162V230H160Z" fill="#8fae92"/><path d="M0 196H320V230H0Z" fill="#c4b38c"/>
      ${pole(296, 196, 118, 6)}<path d="M279 80Q220 100 176 84M313 80Q318 82 322 84" fill="none" stroke="${INK}" stroke-width="2"/>${bent(238, 196, 1.200, 15)}${bent(270, 196, .8, 12)}${leaf(264, 116, 20)}
      <path d="M12 196V84H176V196Z" fill="#efe0c4"/><path d="M160 84H176V196H160Z" fill="#d9c5a0"/><path d="M0 88L30 34H158L190 88Z" fill="${RD}"/><path d="M0 88L5 79H185L190 88Z" fill="#a94f3d"/><path d="M20 62H172M26 48H164" stroke="#b5533f" stroke-width="2"/>
      <rect x="30" y="98" width="118" height="76" fill="#f8e6b0"/><rect x="30" y="98" width="118" height="20" fill="#fbefc8"/><rect x="42" y="112" width="24" height="18" fill="#8fc0dc"/><path d="M42 130L52 119L66 130Z" fill="${GR}"/>
      <g>${person(98, 182, 1.650, { top: '#e5b844', arm: earArm('#e5b844') })}</g>
      <path d="M30 172H148V196H30Z" fill="#efe0c4"/><path d="M27 98H151V174H27Z" fill="none" stroke="${WHITE}" stroke-width="6"/><path d="M78 98V174" stroke="${WHITE}" stroke-width="4"/><path d="M34 160L64 106M112 166L142 112" stroke="${WHITE}" stroke-width="4" opacity=".35"/>
      <rect x="24" y="174" width="130" height="6" fill="#c9b893"/>
      ${wind(196, 128, 14)}${wind(190, 150, 20)}
      ${hyu(226, 72, 'ヒュー', 20)}${tag(248, 24, 'つよいと たかい？', null, null, 13)}
      ${L(94, 217, 'まどを しめて きく', 13)}`);

    add('wsd-look-table', '320 232', 'きしょうちょうのひょうでは、つよいかぜ（まいびょう15から20メートル）ででんせんがなりはじめる。よほうのふうそくときこえるおとをくらべる', `
      ${bg(232, '#d3b58c')}<path d="M0 44H320M0 104H320M0 162H320M0 206H320" stroke="#c2a176" stroke-width="2"/>
      <g transform="rotate(-1.500 160 64)"><rect x="19" y="17" width="286" height="102" fill="#2a2924" opacity=".13"/><rect x="15" y="12" width="286" height="102" fill="${WHITE}"/><rect x="25" y="40" width="266" height="64" rx="4" fill="#f2cda4"/><rect x="25" y="40" width="72" height="64" rx="4" fill="#b3cad3"/>
      <path d="M38 104V50M84 104V50" stroke="#857c70" stroke-width="4"/><path d="M30 55H46M76 55H92" stroke="#6b645a" stroke-width="3"/><path d="M32 53Q55 68 78 53M44 53Q67 68 90 53" fill="none" stroke="${INK}" stroke-width="1.500"/>${wind(44, 90, 18)}<path d="M50 72q3 -4 6 0t6 0t6 0" fill="none" stroke="${RD}" stroke-width="2"/>
      ${L(158, 31, 'きしょうちょうの ひょう', 13)}${L(106, 64, 'つよい かぜ 15〜20m/s', 13.500, 'start', '', 700)}${L(106, 90, '「でんせんが なりはじめる」', 12, 'start')}</g>
      <rect x="25" y="133" width="106" height="62" rx="7" fill="#2a2924" opacity=".15"/><rect x="22" y="129" width="106" height="62" rx="7" fill="#3a3f42"/><rect x="28" y="135" width="94" height="50" rx="2" fill="#b9d8e4"/>${cloud(48, 150, .55)}<path d="M38 170h14q5 0 5 -4M38 177h20q5 0 5 -4" stroke="${WHITE}" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      ${L(96, 153, 'よほう', 12)}${L(92, 176, '？ m/s', 13.500, 'middle', '', 700)}
      ${arrow(178, 160, 90, 14, RD, 7)}${arrow(142, 160, 270, 14, RD, 7)}
      <path d="M192 129H298V191H192Z" fill="#b9d0da"/><path d="M192 170H298V191H192Z" fill="#8fae92"/><path d="M192 142Q244 158 298 142" fill="none" stroke="${INK}" stroke-width="1.800"/>${bent(214, 180, .7, 12)}<rect x="192" y="129" width="106" height="62" fill="none" stroke="${WHITE}" stroke-width="5"/><path d="M188 192H302V197H188Z" fill="#a27a5a"/>
      ${hyu(264, 178, 'ヒュー', 17, -4)}
      ${L(160, 222, 'よほうの ふうそくと くらべる', 13)}`);
  }

  // ---------- 海の水 1キログラム ----------
  {
    const cube = (x, y, s, r) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" transform="rotate(${r} ${x} ${y})" fill="${WHITE}"/>`;
    add('sea-salty-35g', '320 236', 'うみの みず 1キログラムを かわかすと、とけて いた しおなどが やく 35グラム のこる。おもさの やく 3.5パーセント', `
      ${bg(236, '#b9dce8')}<path d="M0 50H320V120H0Z" fill="#4f8cb5"/><path d="M0 50H320V56H0Z" fill="#3f78a0"/><path d="M12 72h28M140 66h34M160 86h26M250 72h40M212 92h30" stroke="#8fc0dc" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 106Q80 96 160 106T320 102V236H0Z" fill="#e6cba0"/><path d="M0 106Q80 96 160 106T320 102V107Q240 101 160 111T0 111Z" fill="#f4ead2"/><path d="M0 200H320V236H0Z" fill="#d6b582"/>
      <circle cx="284" cy="28" r="22" fill="#f2cf6b" opacity=".35"/><circle cx="284" cy="28" r="14" fill="#f2cf6b"/>
      ${shadow(80, 170, 54, 6)}<path d="M36 64H124V158Q124 168 114 168H46Q36 168 36 158Z" fill="#5f9fc4"/><path d="M100 64H124V158Q124 168 114 168H94Q100 166 100 156Z" fill="#4683ab"/><ellipse cx="80" cy="64" rx="44" ry="7" fill="#8fc0dc"/>
      ${[[54, 84, 10], [78, 96, 40], [104, 82, 25], [60, 116, 60], [92, 124, 15], [112, 108, 50], [50, 144, 30], [78, 148, 5], [106, 150, 40]].map(p => cube(p[0], p[1], 5, p[2])).join('')}
      <path d="M34 44V158Q34 170 46 170H114Q126 170 126 158V44" fill="none" stroke="#eef6f6" stroke-width="4" opacity=".9"/><ellipse cx="80" cy="44" rx="46" ry="7.500" fill="none" stroke="#eef6f6" stroke-width="3"/><path d="M45 78V148" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
      ${arrow(188, 134, 90, 34, OR, 10)}
      ${shadow(246, 170, 50, 6)}<path d="M200 152H292Q286 168 270 168H222Q206 168 200 152Z" fill="#b5533f"/><ellipse cx="246" cy="152" rx="46" ry="9" fill="${RD}"/><ellipse cx="246" cy="152" rx="37" ry="6" fill="#a94f3d"/>
      <path d="M220 154Q232 150 238 140Q246 132 254 140Q260 150 272 154Q246 161 220 154Z" fill="${WHITE}"/><path d="M250 137Q260 150 272 154Q258 158 246 157.500Q256 150 250 137Z" fill="#dfe3e0"/>${cube(222, 152, 4, 20)}${cube(268, 151, 4, 50)}
      ${tag(162, 112, 'かわかす')}
      ${L(80, 191, 'うみの みず', 13)}${L(80, 209, '1キログラム', 14.500, 'middle', '', 700)}${L(246, 191, 'しおなど', 13)}${L(246, 209, 'やく 35グラム', 14.500, 'middle', '', 700)}${L(160, 228, 'おもさの やく 3.5パーセント', 12)}`);
  }
})();
