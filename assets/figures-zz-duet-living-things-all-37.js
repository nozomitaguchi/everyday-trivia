// いきものの説明図 その37（ダンゴムシの話：まがりかた）
(() => {
  const { INK, WHITE, T, tag, num, bg, shadow, cloud, sun, drop, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (c, d, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const f1 = n => +n.toFixed(1);
  const text = s => `<g class="lb">${s}</g>`;
  const def = (id, svg) => `<defs><g id="x-${id}">${svg}</g></defs>`;
  const u = (id, x, y, s, r = 0, f = 1, o = '') => `<use href="#x-${id}" transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${f1(r)})` : ''} scale(${s * f} ${s})"${o}/>`;
  const ar = (x0, y0, x1, y1, c, w = 5, o = '') => { const a = Math.atan2(y1 - y0, x1 - x0), k = w * 2.2, bx = x1 - Math.cos(a) * k, by = y1 - Math.sin(a) * k; return `<g${o}>${line(`M${f1(x0)} ${f1(y0)}L${f1(bx)} ${f1(by)}`, c, w)}${P(c, `M${f1(x1)} ${f1(y1)}L${f1(bx - Math.sin(a) * w * 1.5)} ${f1(by + Math.cos(a) * w * 1.5)}L${f1(bx + Math.sin(a) * w * 1.5)} ${f1(by - Math.cos(a) * w * 1.5)}Z`)}</g>`; };
  const tuft = (x, y, c = '#7fa565') => line(`M${x} ${y}q-2 -14 -8 -20M${x + 5} ${y}q0 -14 3 -22M${x + 9} ${y}q2 -10 9 -16`, c, 3.5);
  const loupe = (id, x, y, r, svg, a = 45, c = '#8a6449') => `<clipPath id="x-${id}-c"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g transform="translate(${x} ${y}) rotate(${a})"><rect x="${r}" y="-6" width="${f1(r * .75)}" height="12" rx="6" fill="${c}"/></g><circle cx="${x}" cy="${y}" r="${r + 6}" fill="${c}"/><g clip-path="url(#x-${id}-c)">${svg}</g><path d="M${f1(x - r * .8)} ${f1(y - r * .3)}Q${f1(x - r * .6)} ${f1(y - r * .75)} ${f1(x - r * .15)} ${f1(y - r * .85)}" stroke="${WHITE}" stroke-width="4" opacity=".75" fill="none" stroke-linecap="round"/>`;
  const rock = (x, y, s, a = '#9a9d9c', b = '#777b7c', c = '#b9bcba') => at(x, y, s, `${P(a, 'M-50 0C-56 -26 -40 -58 -12 -64C20 -70 46 -48 52 -22Q54 -6 48 0Z')}${P(b, 'M52 -22Q54 -6 48 0H-50Q-52 -8 -51 -16C-20 -4 26 -8 40 -46Q50 -36 52 -22Z')}${P(c, 'M-38 -40Q-28 -58 -8 -58Q-22 -48 -28 -34Z')}`);
  const arcs = ['M66.500 136.200C63.100 159.600 69.100 154.600 72.400 178', 'M80.100 119.300C79 142.700 87.800 154.600 88.900 178', 'M98.100 107.200C100 130.600 107.200 154.600 105.300 178', 'M119.100 100.800C124.300 124.200 127 154.600 121.800 178', 'M140.900 100.800C149.700 124.200 147 154.600 138.200 178', 'M161.900 107.200C174 130.600 166.800 154.600 154.700 178', 'M179.900 119.300C195 142.700 186.200 154.600 171.100 178', 'M193.500 136.200C210.900 159.600 204.900 154.600 187.600 178'].join('');
  const both = s => `${s}<g transform="scale(1 -1)">${s}</g>`;
  const leaf = (x, y, s, r, a = '#c98a4e', b = '#a96a35') => at(x, y, s, `${P(a, 'M-30 0C-18 -18 12 -20 32 -4C16 14 -14 16 -30 0Z')}${P(b, 'M-30 0Q0 -4 32 -4C16 14 -14 16 -30 0Z')}${line('M-38 3L26 -4', '#e0b27a', 2)}`, r);
  const bub = (x, y, w, h, tx, ty, s, z = 15, c = WHITE) => `<path d="M${x - 6} ${y + h / 2 - 3}L${tx} ${ty}L${x + 8} ${y + h / 2 - 3}Z" fill="${c}"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${c}"/>${s ? text(T(x, y + z * .36, s, z, '', 'middle', 700)) : ''}`;
  const mt = (x, y, s, r, c = '#4a3c36') => at(x, y, s, `${line('M0 -3L-6 -6L-9 -12M0 0L-9 0L-12 3M0 2L-7 7L-9 13M0 -3L6 -6L9 -12M0 0L9 0L12 3M0 2L7 7L9 13M-2 -12L-5 -18L-10 -19M2 -12L5 -18L10 -19', c, 1.5)}<ellipse cy="12" rx="5.400" ry="7.500" fill="${c}"/><ellipse rx="3.200" ry="5.200" fill="${c}"/><circle cy="-9.500" r="4.600" fill="${c}"/><path d="M-3 9Q-3 7 -1 6.500M-2 -11.500Q-1 -13 1 -12.700" stroke="${WHITE}" opacity=".45" stroke-width="1.600" fill="none" stroke-linecap="round"/>`, r);
  const TX = [-80, -62.5, -45, -27.5, -10, 7.5, 25, 42.5], AX = [42.5, 52, 61, 70, 78, 86, 97.5], hh = x => 51 * Math.sqrt(1 - (x / 98) ** 2);
  // よこむきの ダンゴムシ（左むき、足もと 0,0、x -100..76、y -93..0）。c = いろ、sp = てんてん
  const PG = { l: '#4a4f52', hd: '#647077', a: '#808d93', b: '#66737a', ln: '#4d585e', hi: '#aab5b9', w: '#d3dadc' };
  const SPT = [[78, 134], [95, 126], [113, 121], [132, 120], [152, 123], [172, 133], [187, 148], [84, 158], [101, 153], [118, 151], [136, 151], [154, 154], [172, 161]];
  const pillG = (c = PG) => `<g transform="translate(-130 -193)">${line('M78 178l-6 14M94 180l-5 14M110 181l-4 14M126 181l-2 14M142 181l2 14M158 180l5 14M174 178l7 13', c.l, 5)}${line('M62 160L40 150L30 162M66 154L46 136L32 142', c.l, 4.5)}${P(c.hd, 'M52 172C48 156 56 144 72 142V180C62 182 54 180 52 172Z')}${P(c.a, 'M56 178C56 119.500 93 100 130 100S204 119.500 204 178Z')}${P(c.b, 'M56 178Q66.200 189 72.400 178Q82.700 189 88.900 178Q99.100 189 105.300 178Q115.600 189 121.800 178Q132 189 138.200 178Q148.400 189 154.700 178Q164.900 189 171.100 178Q181.300 189 187.600 178Q197.800 189 204 178C204 131.200 189.200 111.700 170.700 109.400C189.200 154.600 130 162.400 56 165.500Z')}${line(arcs, c.ln, 3.4)}<g transform="translate(3 .5)">${line(arcs, c.hi, 2, ' opacity=".7"')}</g>${line('M84.100 118.700Q100.400 105.500 122.600 105.500', c.w, 5)}${c.sp ? `<g fill="${c.sp}">${SPT.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.600"/>`).join('')}</g>` : ''}<circle cx="62" cy="159" r="4.600" fill="${INK}"/><circle cx="60.500" cy="157.300" r="1.600" fill="${WHITE}"/></g>`;
  const pill = (x, y, s, f = 1, c = PG, r = 0) => at(x, y, s, pillG(c), r, f);
  // うえから みた ダンゴムシ（左むき、まんなか 0,0、x -137..98、y -72..72）
  const DG = { a: ['#8b989e', '#7d8b92'], ln: '#4d585e', l: '#4a4f52', hd: '#5d686e', w: '#d3dadc' }, DM = { a: ['#626b75', '#565f69'], ln: '#343b43', l: '#33373b', hd: '#434a52', w: '#a5afb8' }, DF = { a: ['#b39572', '#a38562'], ln: '#735a42', l: '#57483b', hd: '#7a6350', w: '#e9d9bf', sp: '#f6e29a' };
  const dorsal = (c = DG) => { const sg = (a, i, k) => { const x = a[i], y = a[i + 1], p = hh(x), q = hh(y); return P(c.a[i % 2], `M${x} ${f1(-p)}L${y} ${f1(-q)}Q${y + 9} 0 ${y} ${f1(q)}L${x} ${f1(p)}Q${x + 9} 0 ${x} ${f1(-p)}Z`) + line(`M${y} ${f1(-q)}Q${y + 9} 0 ${y} ${f1(q)}`, c.ln, k ? 1.800 : 2.600); };
    return `${both(line(TX.slice(0, 7).map(x => `M${x + 9} -28L${x + 5} ${f1(-hh(x + 9) - 11)}L${x - 3} ${f1(-hh(x + 9) - 20)}`).join(''), c.l, 5) + line('M-90 -12L-112 -34L-137 -31', c.l, 4.500))}<ellipse cx="-84" rx="21" ry="26" fill="${c.hd}"/><circle cx="-96" cy="-12" r="4.500" fill="${INK}"/><circle cx="-96" cy="12" r="4.500" fill="${INK}"/><circle cx="-97.500" cy="-13.500" r="1.500" fill="${WHITE}"/><circle cx="-97.500" cy="10.500" r="1.500" fill="${WHITE}"/>${AX.slice(0, 6).map((_, i) => sg(AX, i, 1)).join('')}${TX.slice(0, 7).map((_, i) => sg(TX, i, 0)).join('')}<path d="M97.500 0C97 28 56 51 0 51C-30 51 -58 45 -80 29Q-76 18 -74 8C-30 32 50 28 84 -26Q98 -14 97.500 0Z" fill="#2f3a40" opacity=".2"/>${c.sp ? `<g fill="${c.sp}">${TX.slice(0, 7).map(x => `<circle cx="${x + 13}" r="3.800"/><circle cx="${x + 11}" cy="-20" r="3.800"/><circle cx="${x + 11}" cy="20" r="3.800"/>`).join('')}<circle cx="59" cy="-12" r="3"/><circle cx="59" cy="12" r="3"/><circle cx="77" r="3"/></g>` : ''}${line('M-62 -27Q-38 -38 -8 -39', c.w, 5)}`; };
  const top = (x, y, s, r = 0, c = DG) => at(x, y, s, dorsal(c), r);
  const box = (x, y, l, w, c = INK, z = 13.500) => `<rect x="${x - w / 2}" y="${y - l.length * 9.500 - 2}" width="${w}" height="${l.length * 19 + 4}" rx="11" fill="${WHITE}"/>${text(l.map((t, i) => T(x, y - l.length * 9.500 + 14.500 + i * 19, t, z, c, 'middle', 700)).join(''))}`;
  const pebs = (l, c = '#c49d75') => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // ワラジムシ（ひらたい）
  const PW = { l: '#5a4c40', hd: '#75675a', a: '#a39080', b: '#867565', ln: '#64564a', hi: '#c9bbab', w: '#e4dacb' }, DW = { a: ['#a39080', '#958372'], ln: '#64564a', l: '#5a4c40', hd: '#75675a', w: '#e4dacb' };
  const wara = (x, y, s, f = 1) => at(x, y, s, `${line('M74 -12L92 -6M72 -8L88 0', '#5a4c40', 4)}<g transform="scale(1.080 .62)">${pillG(PW)}</g>`, 0, f);
  const lead = (x0, y0, x1, y1) => `<g class="lb"><path d="M${x0} ${y0}L${x1} ${y1}" stroke="${INK}" stroke-width="1.300"/><circle cx="${x1}" cy="${y1}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>`;
  const up1 = (l, c = '#6a98bd', r = 5) => l.map(([x, y]) => drop(x, y, r, 0, c) + line(`M${x - 4} ${y - 13}L${x} ${y - 18}L${x + 4} ${y - 13}`, c, 2.500)).join('');

  // うえきばち
  const pot = (x, y, s) => at(x, y, s, `${line('M0 -62Q-3 -84 -14 -98M0 -62Q4 -90 18 -104M0 -62V-96', '#5f8f5f', 4)}${P('#6fa565', 'M-14 -98C-34 -98 -38 -114 -32 -120C-18 -120 -10 -110 -14 -98ZM18 -104C12 -120 22 -132 34 -132C40 -120 32 -106 18 -104ZM0 -94C-12 -104 -10 -120 0 -128C10 -120 12 -104 0 -94Z')}${P('#c97a4e', 'M-32 -56H32L23 0H-23Z')}${P('#a95f38', 'M10 -56H32L23 0H4Z')}${P('#d98d60', 'M-37 -68H37V-54H-37Z')}${P('#b86d44', 'M12 -68H37V-54H12Z')}`);
  const R = '#cf5a3a';
  const dash = (d, c = R, w = 4) => line(d, c, w, ' stroke-dasharray="2 9"');

  // 1 あめあがり
  add('pb-look-rain', '320 266', 'はれたひのひると、あめあがりのあさやゆうがたで、うえきばちのまわりのダンゴムシのかずをくらべる', `<rect width="160" height="266" fill="#d5eaf0"/><rect x="160" width="160" height="266" fill="#b3c0cc"/>${sun(30, 62, 15)}${cloud(286, 70, .9, '#d8dfe5')}${cloud(196, 70, .7, '#d8dfe5')}
    ${P('#dcc08c', 'M0 172Q80 164 160 172V266H0Z')}${P('#8d7358', 'M160 172Q240 164 320 172V266H160Z')}<ellipse cx="206" cy="222" rx="30" ry="6" fill="#a9bfcd"/><ellipse cx="292" cy="192" rx="20" ry="4" fill="#a9bfcd"/>
    ${shadow(82, 200, 40, 6, .2)}${pot(80, 200, .95)}${shadow(242, 200, 40, 6, .28)}${pot(240, 200, .95)}${drop(214, 84, 3.500, 0, '#d6eaf5')}${drop(272, 112, 3.500, 0, '#d6eaf5')}
    ${shadow(134, 220, 17, 2.500, .2)}${pill(134, 219, .22)}${shadow(186, 208, 17, 2.500, .25)}${pill(186, 207, .22)}${pill(298, 212, .22, -1)}${pill(258, 222, .22)}
    ${tag(80, 26, 'はれの ひる', null, null, 14.500)}${tag(240, 26, 'あめあがり', null, null, 14.500)}${text(T(28, 158, '？', 30, '#a8502f', 'middle', 700) + T(186, 158, '？', 30, WHITE, 'middle', 700))}<path d="M160 0V266" stroke="${WHITE}" stroke-width="4"/>${tag(160, 244, 'どっちが おおいか よそう', null, null, 15)}`);

  // 2 かたまって いる ところ
  add('pb-look-group', '320 262', 'なんびきもかたまっているところをみつけたら、そこがひかげか、しめっているかをみる。みるだけ', `${def('pb-look-group-p', pillG())}${bg(262, '#d9c18f')}${P('#8fb06a', 'M0 0H320V46Q200 58 0 44Z')}${P('#c9cac4', 'M0 0H196V72H0Z')}${P('#a9aba6', 'M0 34H196V84H0Z')}${line('M66 34V84M132 34V84', '#8d908c', 3)}${P('#7d6247', 'M0 84H196L216 176Q206 206 150 210T0 212Z')}${P('#6c533b', 'M0 84H196L200 104Q100 96 0 104Z')}<ellipse cx="40" cy="190" rx="24" ry="5" fill="#a9bfcd" opacity=".8"/><ellipse cx="172" cy="186" rx="20" ry="4" fill="#a9bfcd" opacity=".8"/>${drop(18, 122, 4)}${drop(186, 122, 4)}${drop(24, 162, 4)}
    ${[[62, 136, 1], [104, 128, -1], [146, 138, 1], [80, 160, -1], [126, 162, 1], [98, 182, 1]].map(([x, y, f]) => shadow(x, y, 26, 4, .25) + u('pb-look-group-p', x, y - 1, .34, 0, f)).join('')}
    ${sun(292, 26, 11)}${shadow(262, 92, 24, 3)}${u('pb-look-group-p', 262, 91, .32, 0, -1)}${shadow(286, 152, 24, 3)}${u('pb-look-group-p', 284, 151, .32)}${shadow(242, 200, 24, 3)}${u('pb-look-group-p', 244, 199, .32, 0, -1)}${pebs([[232, 132, 4], [306, 112, 3], [300, 196, 4]], '#c4a970')}
    ${tag(86, 58, 'ひかげ？', null, null, 14.500)}${tag(88, 232, 'しめって いる？', null, null, 14.500)}${tag(252, 232, 'ばらばら', null, null, 14.500)}`);

  // 3 かわりばんこ（うえから みた めいろ）
  const wood = (h, a = '#d9b98c', b = '#cba877') => `${bg(h, a)}${line([...Array(6)].map((_, i) => `M0 ${24 + i * 48}H320`).join(''), b, 2)}`;
  const path = (d, w = 44) => `<g transform="translate(3 6)" opacity=".2">${line(d, '#2a2924', w + 10)}</g>${line(d, '#7f9aa3', w + 10)}${line(d, '#f4ead2', w)}`;
  const ZZ = 'M60 250V182H136V118H60';
  add('pb-turn-zigzag', '320 286', 'かべにぶつかってみぎにまがると、つぎはひだり、そのつぎはみぎと、こうごにまがる', `${wood(286)}${path('M50 290V196M22 196H140M140 238V116M94 116H292', 38)}
    ${line('M50 236V196H140V116H200', R, 5)}${P(R, 'M218 116L200 105V127Z')}${top(50, 254, .22, 90)}${top(262, 116, .25, 180)}
    ${num(50, 196, 1)}${num(140, 196, 2)}${num(140, 116, 3)}
    ${tag(114, 270, 'スタート', null, null, 12.500)}${tag(50, 150, '1 みぎ', null, null, 15)}${tag(212, 196, '2 ひだり', null, null, 15)}${tag(140, 70, '3 みぎ', null, null, 15)}${tag(236, 250, 'かわりばんこ', null, null, 16)}${tag(160, 24, 'こうごに まがる', null, null, 14.500)}`);

  // 4 ティーじ めいろ
  add('pb-turn-tmaze', '320 290', 'ティーのかたちのめいろをふたつつなげて、1つめとふたつめでまがったむきをくらべる', `${bg(290, '#a9c4bd')}<circle cx="60" cy="60" r="120" fill="#b8d0ca"/>${path('M76 276V170M26 170H140V70M80 70H204', 38)}
    ${line('M76 226V170H126', R, 5)}${P(R, 'M144 170L126 159V181Z')}${line('M140 146V108', R, 5)}${P(R, 'M140 92L129 110H151Z')}${dash('M124 70H108M156 70H176')}
    ${top(76, 250, .26, 90)}${num(76, 170, 1)}${num(140, 70, 2)}
    ${text(T(88, 77, '？', 19, R, 'middle', 700) + T(196, 77, '？', 19, R, 'middle', 700))}${tag(247, 170, '1つめ：みぎ', null, null, 15)}${tag(247, 116, '2つめ：ひだり？', null, null, 15)}${tag(160, 24, 'ティーじ めいろ', null, null, 15.500)}`);

  // 5 47ひきの うち 43びき
  add('pb-turn-rate', '320 268', 'あるめいろで、かべにふれるかくどが90どよりおおきかった47ひきのうち43びき（92%）がこうごにまがった', `${bg(268, '#e4e8cf')}<rect x="8" y="10" width="304" height="170" rx="14" fill="#cfd8b2"/><rect x="8" y="10" width="304" height="170" rx="14" fill="none" stroke="#a9b98a" stroke-width="3"/>
    ${(() => { const bug = `<g transform="translate(0 -1) scale(.68)">${line('M-7 1v5M-3 1v6M1 1v6M5 1v6M9 1v5M-10 -4l-5 -4l-3 1', '#4a4f52', 1.500)}<path d="M-11 2C-12 -4 -9 -5 -7 -5V3Z" fill="#647077"/><path d="M-10 3C-10 -7 -4 -10 2 -10S13 -7 13 3Z" fill="#808d93"/><path d="M-10 3H13C13 -4 11 -7 8 -8C9 -1 0 1 -10 1Z" fill="#66737a"/><path d="M-4 -7Q-2 -2 -4 3M1 -9Q3 -3 1 3M6 -8Q9 -2 6 3" stroke="#4d585e" stroke-width="1.200" fill="none"/><circle cx="-9" cy="-1" r="1.200" fill="${INK}"/></g>`, t = c => `<rect x="-11" y="-17" width="22" height="32" rx="7" fill="${c}"/>${bug}`; return def('pb-turn-rate-a', t('#f0b57a') + line('M-6 11h4v-4h5v-3', R, 1.800)) + def('pb-turn-rate-b', t('#f4f1e6') + line('M-5 9h9', '#9a9d8c', 1.800)); })()}
    ${[...Array(47)].map((_, i) => `<use href="#x-pb-turn-rate-${i < 43 ? 'a' : 'b'}" x="${28 + i % 12 * 24}" y="${42 + Math.floor(i / 12) * 38}"/>`).join('')}
    ${tag(160, 206, '47ひき のうち 43びき（92%）が', null, null, 15)}${tag(160, 238, 'こうごに まがった', null, null, 16)}`);

  // 6 ゆかを かたむける
  const plank = (x, y, a) => { return `<g transform="translate(${x} ${y}) rotate(${-a})"><rect x="-32" y="0" width="64" height="8" rx="2" fill="#b9854f"/><rect x="-32" y="0" width="64" height="3" rx="1.500" fill="#dcb078"/>${u('pb-turn-slope-p', 0, 0, .32, 0, -1)}</g>`; };
  const zig = (x, o) => `<rect x="${x - 27}" y="48" width="54" height="52" rx="9" fill="${WHITE}" opacity="${o < .3 ? .6 : 1}"/>${line(`M${x - 16} 92V80H${x - 5}V69H${x + 6}V58H${x + 16}`, R, 4, ` opacity="${o}"`)}`;
  add('pb-turn-slope', '320 264', 'ゆかをかたむけると、こうごにまがりにくくなる。たてにちかいほどきえやすい', `${def('pb-turn-slope-p', pillG())}${bg(264, '#dce5ea')}<rect y="196" width="320" height="68" fill="#a9b9a0"/><rect y="196" width="320" height="6" fill="#c0cdb8"/>
    ${[[42, 1], [120, .6], [198, .3], [276, .1]].map(([x, o]) => zig(x, o)).join('')}
    ${P('#8a97a0', 'M34 196L40 186H44L50 196Z')}${P('#8a97a0', 'M112 196L117 170H123L128 196Z')}${P('#8a97a0', 'M190 196L195 168H201L206 196Z')}${P('#8a97a0', 'M260 196V188H296V196Z')}
    ${shadow(42, 198, 34, 4)}${plank(42, 180, 0)}${plank(120, 170, 30)}${plank(198, 164, 60)}<g transform="translate(276 158) rotate(-90)"><rect x="-32" y="0" width="64" height="8" rx="2" fill="#b9854f"/><rect x="-32" y="0" width="64" height="3" rx="1.500" fill="#dcb078"/>${u('pb-turn-slope-p', 0, 0, .32, 0, -1)}</g>
    ${tag(160, 24, 'かたむくほど こうごに なりにくい', null, null, 14.500)}${['0ど', '30ど', '60ど', '90ど'].map((t, i) => tag(42 + i * 78, 218, t, null, null, 14.500)).join('')}${line('M30 246H280', '#e0904e', 5)}${P('#e0904e', 'M298 246L280 236V256Z')}`);

  // 7 あしの ふたん
  add('pb-turn-balm', '320 286', 'まがるとき、うちがわとそとがわのあしにかかるふたんがちがう。つぎははんたいにまがって、それをそろえる、というかんがえ（バームせつ）', `${bg(286, '#c8d8b4')}<circle cx="280" cy="250" r="110" fill="#d5e2c4"/>
    <g transform="translate(3 5)" opacity=".18">${line('M62 300V176Q62 92 150 92H176Q250 92 250 20V-10', '#2a2924', 82)}</g>${line('M62 300V176Q62 92 150 92H176Q250 92 250 20V-10', '#e9dcbb', 82)}
    ${line('M34 262V176Q34 64 150 64', '#cf5a3a', 6)}${P('#cf5a3a', 'M168 64L150 53V75Z')}${line('M90 262V176Q90 120 134 120', '#4f86ad', 6)}${P('#4f86ad', 'M152 120L134 109V131Z')}
    ${top(62, 218, .36, 90)}${dash('M178 92Q250 92 250 40', '#7a5638', 5)}${P('#7a5638', 'M250 18L238 38H262Z')}
    ${tag(112, 26, 'そとがわ：たくさん あるく', 100, 73, 13.500)}${tag(190, 158, 'うちがわ：すこし', 104, 135, 14)}${tag(250, 122, 'つぎは はんたいへ', 236, 74, 13)}${tag(214, 252, 'あしの ふたんを そろえる？', null, null, 13.500)}`);

  // 8 しょっかく
  add('pb-turn-antenna', '320 276', 'まがったあと、すこしはんたいがわにかたむいてすすむので、つぎのかべにははんたいがわのしょっかくがさきにふれ、そのぎゃくにまがる', `${bg(276, '#e6d6b0')}${P('#d6c293', 'M0 236Q160 226 320 236V276H0Z')}<rect width="320" height="50" fill="#9aa7a4"/><rect y="42" width="320" height="14" fill="#77857f"/><rect y="56" width="320" height="8" fill="#2a2924" opacity=".12"/>${line('M60 0V42M150 0V42M240 0V42M0 22H320', '#8a9894', 2)}
    ${dash('M60 262V236Q62 214 96 200', '#7a5638', 5)}<ellipse cx="156" cy="152" rx="44" ry="66" fill="#2a2924" opacity=".14" transform="rotate(22 156 152)"/>
    ${top(148, 142, .82, 112)}<circle cx="211" cy="55" r="9" fill="none" stroke="${R}" stroke-width="3"/>${line('M222 66l8 6M226 56h0', R, 3)}
    ${line('M96 100Q66 96 40 108', R, 9)}${P(R, 'M18 118L36 92L48 118Z')}
    ${box(240, 236, ['こっちの しょっかくが', 'さきに ふれる'], 148, '', 13)}${lead(262, 215, 214, 62)}${tag(50, 144, 'ぎゃくへ', null, null, 15.500)}`);

  // 9 とおくへ にげる
  add('pb-turn-escape', '320 266', 'さゆうこうごにまがると、ジグザグでももとのむきのまままっすぐとおくへすすめる。てきからにげるのにやくだつ', `${bg(266, '#a37a56')}${P('#b28863', 'M0 190L250 0H320V60L60 266H0Z')}${P('#8fb06a', 'M0 0H120Q90 40 0 60Z')}${P('#8fb06a', 'M320 200Q250 220 230 266H320Z')}${pebs([[70, 96, 4], [130, 60, 4], [290, 110, 5], [180, 206, 4], [30, 130, 3]])}${leaf(150, 44, .6, 20)}
    ${line('M66 214V184H104V154H142V124H180V94H218V66H240', R, 5)}<path d="M74 222L250 82" stroke="${WHITE}" stroke-width="4" stroke-dasharray="9 7" fill="none"/>${P(WHITE, 'M264 71L243 77L255 92Z')}
    ${shadow(270, 58, 30, 10, .2)}${top(268, 48, .32, 142)}${at(38, 236, 1, mt(0, 0, 1.250, 45))}
    ${tag(240, 158, 'まっすぐ とおくへ', null, null, 15)}${tag(238, 190, 'てきから にげやすい', null, null, 14)}${tag(98, 244, 'てき', null, null, 13)}`);

  // 10 つるつる ざらざら
  add('pb-turn-slippery', '320 280', 'かたがわだけすべりやすいめいろでは、おなじむきにまがりつづけるこたいがおおかった', `${bg(280, '#c3cfae')}<circle cx="270" cy="60" r="90" fill="#d0dabd"/><rect x="21" y="19" width="160" height="230" rx="8" fill="#2a2924" opacity=".16"/><rect x="16" y="12" width="160" height="232" rx="8" fill="#b9854f"/><rect x="24" y="20" width="72" height="216" fill="#cfe6ee"/><rect x="96" y="20" width="72" height="216" fill="#cdab7c"/>
    ${line('M34 60L58 34M40 80L80 38M34 196L74 154M44 212L88 166', WHITE, 4, ' opacity=".8"')}<g fill="#ab8656">${[...Array(44)].map((_, i) => `<circle cx="${102 + i * 37 % 62}" cy="${26 + i * 4.700 | 0}" r="${1.600 + i % 3 * .5}"/>`).join('')}</g>
    ${line('M136 216V60H56V178H102V148', R, 5)}${['M136 100L126 116H146Z', 'M72 60L88 50V70Z', 'M56 140L46 124H66Z'].map(d => P(R, d)).join('')}${top(102, 122, .24, 90)}
    ${tag(56, 262, 'つるつる', null, null, 14.500)}${tag(138, 262, 'ざらざら', null, null, 14.500)}${box(248, 104, ['おなじ むきに', 'まがりつづける'], 126, '', 15)}${tag(248, 164, 'まわりで かわる', null, null, 14.500)}`);
})();
