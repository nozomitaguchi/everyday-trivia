// いきものの説明図 その22（ありの話：においの みち・さばくの アリの かえりみち）
(() => {
  const { INK, WHITE, T, tag, bg, shadow, sun, person, add } = window.AHA_SCENE;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (c, d, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const f1 = n => +n.toFixed(1);
  const text = s => `<g class="lb">${s}</g>`;

  // ---------- アリ（よこむき・左むき。(0,0) は足もと、x -126..110、y -154..0） ----------
  const BK = ['#54443d', '#33291f', '#8d7a6f'], BA = ['#4a3c36', '#33291f', '#a08c80'];
  const legs = (c, w, l) => line(l.join(''), c, w);
  const ABD = ([a, b, c]) => `${P(a, 'M170 124C176 104 204 92 230 98C258 104 274 124 268 144C262 162 236 168 210 160C188 154 172 142 170 124Z')}${P(b, 'M268 144C262 162 236 168 210 160C188 154 172 142 170 126C190 146 232 150 262 118C268 126 270 136 268 144Z')}${line('M206 99C202 116 204 140 212 160M234 98C236 116 236 144 230 163', c, 3, ' opacity=".55"')}${line('M192 112C200 104 212 102 222 104', c, 6)}`;
  const THO = ([a, b, c]) => `${P(a, 'M108 118C112 102 130 98 144 102C160 106 168 118 164 130C156 142 126 142 114 134Z')}${P(b, 'M164 130C156 142 126 142 114 134L110 126C128 134 150 130 163 118C165 122 165 126 164 130Z')}${line('M126 108Q136 103 146 107', c, 4)}`;
  const HEAD = ([a, b, c]) => `${line('M56 146L46 158L58 160M68 152L60 164L72 162', b, 5)}${P(a, 'M50 122C48 100 68 84 90 88C110 92 120 108 114 126C108 146 88 156 70 154C58 152 51 138 50 122Z')}${P(b, 'M114 126C108 146 88 156 70 154C60 152 54 144 52 134C72 146 98 136 112 108C116 114 116 120 114 126Z')}${line('M66 102Q76 93 90 95', c, 5)}${line('M70 92L62 58L34 70M82 88L88 50L60 38', a, 5.5)}<ellipse cx="78" cy="117" rx="9" ry="10.500" fill="${WHITE}"/><circle cx="75.500" cy="118" r="6" fill="${INK}"/><circle cx="73.500" cy="116" r="2" fill="${WHITE}"/><circle cx="92" cy="133" r="5" fill="#c98a78" opacity=".75"/>`;
  const L1 = ['M136 132L112 160L96 184', 'M150 134L158 164L150 188', 'M160 132L196 156L214 186'], L2 = ['M126 134L98 152L74 188', 'M140 136L134 166L118 194', 'M154 134L180 160L190 194'];
  const ant = ({ h = BK, t = BK, a = BA, l = ['#54443d', '#2c2421'], l1 = L1, l2 = L2, up = 0, bend = 0, w = '#3d312c' } = {}) => { const g = s => up ? `<g transform="translate(0 ${-up})">${s}</g>` : s; return `<g transform="translate(-160 -192)">${legs(l[1], 5.5, l1)}${g((bend ? `<g transform="rotate(${bend} 168 125)">${ABD(a)}</g>` : ABD(a)) + P(w, 'M160 122C166 112 174 112 178 124C178 134 168 138 160 134Z') + THO(t))}${legs(l[0], 7, l2)}${g(HEAD(h))}</g>`; };
  // 小さなアリ（上から見た・上むき、長さ約 30）
  const mt = (x, y, s, r, c = '#4a3c36') => at(x, y, s, `${line('M0 -3L-6 -6L-9 -12M0 0L-9 0L-12 3M0 2L-7 7L-9 13M0 -3L6 -6L9 -12M0 0L9 0L12 3M0 2L7 7L9 13M-2 -12L-5 -18L-10 -19M2 -12L5 -18L10 -19', c, 1.5)}<ellipse cy="12" rx="5.400" ry="7.500" fill="${c}"/><ellipse rx="3.200" ry="5.200" fill="${c}"/><circle cy="-9.500" r="4.600" fill="${c}"/><path d="M-3 9Q-3 7 -1 6.500M-2 -11.500Q-1 -13 1 -12.700" stroke="${WHITE}" opacity=".45" stroke-width="1.600" fill="none" stroke-linecap="round"/>`, r);


  const def = (id, svg) => `<defs><g id="x-${id}">${svg}</g></defs>`;
  const u = (id, x, y, s, r = 0, f = 1, o = '') => `<use href="#x-${id}" transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${f1(r)})` : ''} scale(${s * f} ${s})"${o}/>`;
  const FIRE = { h: ['#b0573a', '#83392a', '#e0977a'], t: ['#b0573a', '#83392a', '#e0977a'], a: ['#6b3a30', '#4a2620', '#b07f70'], l: ['#a04e36', '#6b3024'], w: '#83392a' };
  const cookie = (x, y, s) => at(x, y, s, `<ellipse cy="2" rx="27" ry="19" fill="#b87c3a"/><ellipse cy="-3" rx="27" ry="18" fill="#dba863"/><path d="M-20 -9Q-12 -18 2 -18" stroke="#f0cd96" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#7a4f30"><circle cx="-10" cy="-6" r="3.500"/><circle cx="6" cy="-10" r="3.200"/><circle cx="14" cy="0" r="3.500"/><circle cx="-2" cy="5" r="3.200"/><circle cx="-16" cy="4" r="2.600"/></g>`);
  const crumb = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dba863"/><path d="M${x - r * .6} ${y - r * .4}q${r * .4} ${-r * .5} ${r} ${-r * .3}" stroke="#f3d8a8" stroke-width="${f1(r * .35)}" fill="none" stroke-linecap="round"/><circle cx="${f1(x + r * .3)}" cy="${f1(y + r * .3)}" r="${f1(r * .25)}" fill="#7a4f30"/>`;
  const SM = '#d0719a', NO = '#c9423a';
  const nest = (x, y, s, c = ['#b1875a', '#c9a070', '#4d3626', '#8f6a45']) => at(x, y, s, `${P(c[0], 'M-46 12C-40 -6 -24 -20 -2 -20C22 -20 38 -6 46 12Q0 24 -46 12Z')}${P(c[1], 'M-46 12C-40 -6 -24 -20 -2 -20C6 -20 12 -18 18 -15C-6 -14 -24 0 -30 16Q-40 14 -46 12Z')}<ellipse cx="4" cy="-7" rx="15" ry="7.500" fill="${c[2]}"/><g fill="${c[3]}"><circle cx="-24" cy="4" r="2.500"/><circle cx="26" cy="2" r="2.500"/><circle cx="-8" cy="12" r="2.200"/><circle cx="16" cy="12" r="2.200"/></g>`);
  const DN = ['#cf9a5e', '#e6bb82', '#5a3d28', '#b07f48'];
  const dots = (l, r, c = SM, o = 1) => `<g fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}>${l.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`).join('')}</g>`;
  const run = (x0, y0, x1, y1, n) => [...Array(n)].map((_, i) => [x0 + (x1 - x0) * i / (n - 1), y0 + (y1 - y0) * i / (n - 1)]);
  // まっすぐな 矢印（先が x1, y1）
  const ar = (x0, y0, x1, y1, c, w = 5, o = '') => { const a = Math.atan2(y1 - y0, x1 - x0), k = w * 2.2, bx = x1 - Math.cos(a) * k, by = y1 - Math.sin(a) * k; return `<g${o}>${line(`M${f1(x0)} ${f1(y0)}L${f1(bx)} ${f1(by)}`, c, w)}${P(c, `M${f1(x1)} ${f1(y1)}L${f1(bx - Math.sin(a) * w * 1.5)} ${f1(by + Math.cos(a) * w * 1.5)}L${f1(bx + Math.sin(a) * w * 1.5)} ${f1(by - Math.cos(a) * w * 1.5)}Z`)}</g>`; };

  // 1 みちが きえる（ピクニックの シート）
  add('ant-trail-6-gone', '320 226', 'えさがへると、においをつけてかえるアリがへり、みちはきえていく', `${def('ant-t6', ant(FIRE))}${bg(226, '#a9c98f')}${P('#97ba7d', 'M0 70Q80 50 160 64T320 54V226H0Z')}${line('M20 60q-2 -22 -10 -34M30 60q0 -20 8 -32M140 214q-2 -16 -10 -24M150 214q0 -14 8 -22', '#7fa565', 5)}
    ${P('#d8e6ee', 'M208 84L320 74V226H190Z')}${P('#9fbfd6', 'M232 82L256 80L250 226H222ZM282 77L306 75V226H284ZM206 112L320 104V130L202 138ZM198 166L320 158V188L194 196Z', ' opacity=".6"')}
    ${shadow(272, 150, 44, 12, .18)}<ellipse cx="270" cy="142" rx="44" ry="22" fill="#d6cfc2"/><ellipse cx="270" cy="139" rx="44" ry="21" fill="${WHITE}"/><ellipse cx="270" cy="140" rx="29" ry="12.500" fill="#e9e2d5"/><g fill="#dba863"><circle cx="258" cy="140" r="2.500"/><circle cx="276" cy="144" r="2"/><circle cx="284" cy="136" r="2.200"/></g>
    ${nest(52, 118, 1)}${dots(run(98, 134, 218, 150, 9).map(([x, y], i) => [x, y + Math.sin(i) * 4]), 4, '#f3bcd2', .75)}
    ${shadow(166, 121, 20, 3, .15)}${u('ant-t6', 166, 120, .22, 0, -1)}${shadow(112, 183, 20, 3, .15)}${u('ant-t6', 112, 182, .22)}
    ${tag(160, 30, 'みちが きえる', 144, 142, 15)}${tag(270, 192, 'えさ なし', null, null, 14)}`);

  // 2 つうこうどめ（だいどころの つくえ）
  const PH = { h: ['#d59a52', '#a87030', '#f0cb94'], t: ['#d59a52', '#a87030', '#f0cb94'], a: ['#b87838', '#6b4424', '#e3b478'], l: ['#c98a42', '#94602a'], w: '#a87030' };
  const stop = (x, y, s) => at(x, y, s, `<circle r="19" fill="${WHITE}"/><circle r="16.500" fill="${NO}"/><rect x="-11" y="-3.500" width="22" height="7" rx="2" fill="${WHITE}"/>`);
  add('ant-no-entry', '320 236', 'イエヒメアリは、えさのないわかれみちに「つうこうどめ」のにおいをつける', `${def('ant-ne', ant(PH))}${bg(236, '#bfd3cf')}${line('M0 24H320M40 0V24M120 0V24M200 0V24M280 0V24', '#a9c1bc', 3)}<rect y="48" width="320" height="188" fill="#e9d2b0"/><rect y="48" width="320" height="6" fill="#f6e6cc"/>${line('M0 96H90M150 92H250M210 214H320M0 196H60M100 224H180', '#dabd94', 3)}
    <path d="M30 136H130L252 92" stroke="${SM}" stroke-width="16" opacity=".28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${dots(run(34, 136, 130, 136, 7).concat(run(145, 130.6, 252, 92, 8)), 4)}
    <path d="M142 144L268 194" stroke="${NO}" stroke-width="13" opacity=".2" stroke-linecap="round"/>${dots(run(146, 146, 264, 193, 9), 4, NO)}
    <ellipse cx="280" cy="86" rx="36" ry="17" fill="${WHITE}"/><ellipse cx="280" cy="88" rx="26" ry="11" fill="#e3ddd0"/>${cookie(280, 78, .82)}
    ${stop(208, 170, 1.050)}
    ${shadow(74, 137, 30, 3, .18)}${u('ant-ne', 74, 136, .34, 0, -1)}${u('ant-ne', 194, 105, .24, -20, -1)}
    ${tag(74, 168, 'イエヒメアリ', null, null, 13)}${tag(282, 122, 'えさ', null, null, 14)}${tag(196, 212, 'つうこうどめ', null, null, 14)}`);

  // 3 においの もつ じかん（1ぷん = 2）
  const row = (y, l, w, c, d, ic, v, more = '') => `<rect x="12" y="${y}" width="296" height="60" rx="14" fill="${WHITE}"/>${at(42, y + 30, 1, ic)}<rect x="74" y="${y + 29}" width="${w}" height="20" rx="6" fill="${c}"/><rect x="74" y="${y + 29}" width="${w}" height="7" rx="3.500" fill="${WHITE}" opacity=".3"/><path d="M74 ${y + 26}V${y + 53}" stroke="#8a8578" stroke-width="2"/>${more}${text(T(74, y + 20, l, 13.5, '', 'start') + v)}`;
  add('ant-pheromone-time', '320 226', 'イエヒメアリのじっけんで、ふつうのみちのにおいはやく33ぷん、つうこうどめのにおいはやく78ふんきいた。なんにちものこるにおいもある', `${bg(226, '#d9c6a4')}${P('#ccb68e', 'M0 150Q100 136 200 146T320 140V226H0Z')}
    ${row(12, 'ふつうの みち', 66, SM, 0, `<circle r="22" fill="#f3dbe4"/>${dots([[-14, 8], [-5, 4], [4, 5], [13, 1]], 3)}${at(0, 4, .15, ant(PH))}`, T(150, 57, '33ぷん', 16, INK, 'start', 700))}
    ${row(82, 'つうこうどめ', 156, NO, 0, stop(0, 0, 1.150), T(240, 127, '78ふん', 16, INK, 'start', 700))}
    ${row(152, 'ながもち', 206, '#4f7fa8', 0, `<rect x="-19" y="-18" width="38" height="38" rx="5" fill="#e6eef0"/><path d="M-19 -8V-13Q-19 -18 -14 -18H14Q19 -18 19 -13V-8Z" fill="${NO}"/>${line('M-10 -21V-14M10 -21V-14', '#5d6877', 3)}<g fill="#4f7fa8">${[0, 1, 2].map(a => [0, 1, 2, 3].map(b => `<rect x="${-15 + b * 8}" y="${-4 + a * 7.500}" width="5.500" height="5" rx="1"/>`).join('')).join('')}</g>`, T(176, 196, 'なんにちも', 14, '#fff', 'middle', 700), P('#4f7fa8', 'M276 175L298 191L276 207Z'))}`);

  // 4 かみで さえぎる
  add('ant-trail-test', '320 236', 'ぎょうれつのとちゅうをかみでさえぎると、においがとぎれて、ありはまよったり、まわりみちをつくったりする', `${def('ant-tt', ant())}${bg(236, '#cfc7bb')}<g fill="#c0b7a9"><rect x="4" y="4" width="98" height="70" rx="5"/><rect x="110" y="4" width="98" height="70" rx="5"/><rect x="216" y="4" width="100" height="70" rx="5"/><rect x="-46" y="82" width="98" height="70" rx="5"/><rect x="60" y="82" width="98" height="70" rx="5"/><rect x="166" y="82" width="98" height="70" rx="5"/><rect x="272" y="82" width="98" height="70" rx="5"/><rect x="4" y="160" width="98" height="72" rx="5"/><rect x="110" y="160" width="98" height="72" rx="5"/><rect x="216" y="160" width="100" height="72" rx="5"/></g>${line('M264 78q-2 -12 -8 -16M268 78q2 -10 8 -14', '#7fa565', 4)}
    <path d="M0 132H320" stroke="${SM}" stroke-width="18" opacity=".32"/>${dots(run(6, 132, 118, 132, 9).concat(run(206, 132, 314, 132, 9)), 4)}
    ${P('#2a2924', 'M130 74L206 70L212 184L134 190Z', ' opacity=".18"')}${P(WHITE, 'M126 68L202 64L208 178L130 184Z')}${P('#e6dfd0', 'M202 64L208 178L192 179L184 65Z')}${line('M138 88L190 85.500M139 104L191 101.500M142 152L194 149.500M143 168L195 165.500', '#b9cfdc', 2.500)}
    <path d="M112 116C116 70 118 50 164 48S212 66 216 112" stroke="#d97f3a" stroke-width="4" fill="none" stroke-dasharray="3 8" stroke-linecap="round"/>${P('#d97f3a', 'M218 122L208 107L225 105Z')}
    ${u('ant-tt', 66, 136, .2, 0, -1)}${u('ant-tt', 98, 164, .2, 34, -1)}${u('ant-tt', 102, 98, .2, -50, -1)}${u('ant-tt', 18, 138, .2, 0, -1)}${u('ant-tt', 154, 52, .2, 0, -1)}${u('ant-tt', 252, 138, .2, 0, -1)}${u('ant-tt', 298, 136, .2, 0, -1)}
    ${text(T(72, 92, '？', 24, NO, 'middle', 700) + T(62, 184, '？', 20, NO, 'middle', 700))}${tag(166, 128, 'かみ', null, null, 15)}${tag(160, 212, 'まよう・まわりみちを さがす', null, null, 13.500)}`);

  // 5 みてみよう（ぎょうれつの むき）
  add('ant-look-trail', '320 232', 'みてみよう：ぎょうれつのなかで、すへむかうアリと、すからでるアリをくらべる。えさをもっているのはどちらむきか。においをつけるのは、えさをみつけてすへかえるアリ', `${def('ant-lt', ant())}${bg(232, '#cfe0d3')}${line('M12 44q-2 -20 -8 -30M300 40q4 -20 12 -28M22 44q2 -22 12 -34M290 40q-2 -14 -10 -22', '#7fa565', 5)}${P('#b98d5f', 'M0 40Q90 32 180 38T320 34V232H0Z')}${P('#d2ab7c', 'M0 40Q90 32 180 38T320 34V46Q200 50 100 46T0 52Z')}${P('#a87c50', 'M0 136Q160 130 320 136V232H0Z')}${line('M20 64Q60 60 110 66M200 62H270M30 218H100M190 222H290M236 150H300', '#a07448', 3)}
    <path d="M0 122H320" stroke="${SM}" stroke-width="10" opacity=".38"/>${dots(run(6, 122, 314, 122, 15), 3)}
    ${[56, 162, 268].map(x => shadow(x, 122, 34, 3, .2) + u('ant-lt', x, 121, .36) + crumb(x - 42, 101, 8.5)).join('')}
    ${[52, 158, 264].map(x => shadow(x, 203, 34, 3, .2) + u('ant-lt', x, 202, .36, 0, -1)).join('')}
    ${tag(160, 24, '← すへ（えさを もつ）', null, null, 14)}${tag(160, 218, 'そとへ →', null, null, 14)}`);

  // ---------- さばくの アリ ----------
  const DES = ant({ up: 44, bend: -14, l1: ['M136 88L104 116L84 186', 'M150 90L140 140L130 188', 'M158 88L220 104L246 188'], l2: ['M126 90L88 106L58 190', 'M140 92L112 138L104 194', 'M154 90L204 104L226 194'] });
  const DMT = mt(0, 0, 1, 0, '#3f332d');
  const sand = (h, a, b, c, p = 0) => `${bg(h, a)}${P(b, `M0 ${70 + p}Q80 ${46 + p} 170 ${62 + p}T320 ${48 + p}V${h}H0Z`)}${P(c, `M0 ${152 + p}Q110 ${128 + p} 210 ${146 + p}T320 ${138 + p}V${h}H0Z`)}`;
  add('ant-nav-far', '320 236', 'サハラさばくのサバクアリは、すからなんびゃくメートルもさきまで、えさをさがしにでる', `${bg(236, '#a9d2e4')}${sun(48, 40, 17)}${P('#efcf94', 'M0 96C50 64 90 60 128 86C176 58 230 48 320 90V236H0Z')}${P('#deb272', 'M60 68C92 66 110 72 128 86C112 98 86 104 50 110C76 96 80 82 60 68ZM236 56C270 64 296 76 320 90V128C280 124 262 112 268 92C268 78 256 66 236 56Z')}${P('#e8c07f', 'M0 136C80 110 190 118 320 132V236H0Z')}${P('#d6a462', 'M0 186Q120 168 320 184V236H0Z')}
    ${nest(284, 100, .42, DN)}<path d="M282 108C250 122 286 132 246 138S196 132 176 146S156 168 140 172" stroke="${WHITE}" stroke-width="4" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/>
    ${shadow(90, 206, 56, 6, .22)}${at(92, 206, .6, DES)}
    ${tag(196, 34, 'なんびゃく メートルも', 262, 122, 14)}${tag(236, 214, 'さばくの アリ', null, null, 14)}`);

  add('ant-nav-straight', '320 240', 'いきはくねくねあるいてえさをさがし、えさをみつけるとほぼまっすぐすへかえる。きたみちはたどらない', `${def('ant-ns', DMT)}${sand(240, '#f3dcae', '#eccd94', '#e2bb7c')}${line('M20 100q30 -10 60 0M220 200q30 -10 64 0M250 40q24 -8 50 0M120 226q20 -6 44 0', '#d9ae6c', 3)}
    <path d="M54 178C36 136 78 150 82 124S46 92 78 78S116 122 142 108S126 60 160 58S178 110 208 100S206 52 238 58S252 92 268 102" stroke="#4f7fa8" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>
    ${ar(254, 118, 82, 188, NO, 6)}
    ${nest(50, 200, .95, DN)}${shadow(282, 120, 20, 5, .2)}${at(282, 112, 1, `${P('#6b7a4a', 'M-16 2C-14 -12 6 -14 16 -2C10 10 -8 12 -16 2Z')}${P('#8d9e62', 'M-14 0C-10 -10 4 -12 12 -4C2 -6 -6 -4 -14 0Z')}${line('M-10 -8L-16 -16M0 -11L0 -20M9 -8L14 -16', '#55613a', 2.500)}`)}
    ${u('ant-ns', 147, 84, .85, -4)}${u('ant-ns', 170, 152, .95, -112)}
    ${tag(110, 28, 'いき（さがす）', 78, 78, 14)}${tag(224, 206, 'かえり（まっすぐ）', 206, 138, 14)}`);

  add('ant-nav-vector', '320 246', 'あるいたむきとながさを、あるきながらたしざんする（けいろせきぶん）。いつでも、いまのばしょからすをさすやじるしをもっている', `${def('ant-nv', DMT)}${bg(246, '#dfd3e2')}${P('#ecd2bd', 'M0 62Q90 44 180 58T320 46V246H0Z')}${P('#e2c0a2', 'M0 176Q120 156 220 170T320 160V246H0Z')}${line('M20 120q24 -8 44 0M130 220q24 -8 50 0M270 130q18 -6 40 0', '#d3ab88', 3)}
    ${nest(44, 204, .9, DN)}
    ${[[56, 186, 100, 112], [104, 108, 170, 122], [176, 118, 204, 66], [210, 64, 262, 84]].map(a => ar(...a, '#4f7fa8', 5)).join('')}<g fill="${WHITE}" stroke="#4f7fa8" stroke-width="2.500"><circle cx="101" cy="108" r="5"/><circle cx="175" cy="123" r="5"/><circle cx="206" cy="62" r="5"/></g>
    ${ar(262, 104, 78, 190, NO, 7)}
    <circle cx="282" cy="94" r="25" fill="${WHITE}" opacity=".55"/>${u('ant-nv', 282, 94, 1.150, -115)}
    ${tag(134, 26, 'むきと ながさを たしざん', 139, 115, 13.500)}${tag(222, 210, 'すへの やじるし', 140, 161, 14)}`);

  const sp = [...Array(76)].map((_, i) => { const a = i * .26 - .6, r = 5 + i * .72; return `${i ? 'L' : 'M'}${f1(230 + Math.cos(a) * r)} ${f1(128 + Math.sin(a) * r * .82)}`; }).join('');
  add('ant-nav-search', '320 250', 'べつのばしょにうつされたアリは、あたまのなかのやじるしのぶんだけはしり、すがあるはずのばしょで、だんだんおおきなわをえがいてさがす', `${def('ant-nr', DMT)}${sand(250, '#eebf86', '#e6b073', '#dba160')}${line('M16 150q24 -8 50 0M110 230q24 -8 50 0M20 196q20 -6 40 0', '#cd9250', 3)}
    <circle cx="230" cy="128" r="72" fill="#f3d3a0" opacity=".45"/><path d="${sp}" stroke="#4f7fa8" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${ar(64, 80, 214, 122, NO, 6)}
    <circle cx="46" cy="72" r="22" fill="${WHITE}" opacity=".6"/>${u('ant-nr', 46, 73, 1, 106)}${u('ant-nr', 289, 134, .85, 184)}
    ${tag(56, 28, 'うつされた', 45, 62, 14)}${tag(86, 186, 'やじるしの ぶん はしる', 124, 97, 13)}${tag(218, 226, 'わを ひろげて さがす', null, null, 13.500)}`);

  add('ant-nav-mirror', '320 256', '1911ねん、サンチは、すへかえるアリにかがみでたいようのひかりをあて、ひかりのくるむきをかえた。アリはすすむむきをかえ、かがみをどけるとすのほうへむきなおった', `${def('ant-nm', DES)}${bg(256, '#b9dbe6')}${sun(40, 40, 18)}${P('#d8c78c', 'M0 112Q90 92 190 106T320 98V256H0Z')}${P('#e8c98c', 'M0 150Q120 132 320 146V256H0Z')}${P('#d6ab68', 'M0 218Q160 206 320 216V256H0Z')}${line('M14 116q-2 -14 -8 -20M22 114q0 -14 6 -20M300 104q2 -14 8 -18M200 110q0 -10 6 -16', '#93934f', 4)}
    ${P('#f7dc7a', 'M60 44L236 88L238 104L56 54Z', ' opacity=".75"')}${P('#f7dc7a', 'M236 90L240 106L176 182L146 168Z', ' opacity=".75"')}
    ${shadow(284, 206, 26, 5, .2)}${person(284, 206, 2.3, { top: '#efe6d2', bottom: '#8a7a5c', hair: '#5a4334', arm: `<path d="M-6 -21.500L-15 -31M6 -21.500L8.600 -13.500" stroke="#e0d4ba" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.800" cy="-32.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>` })}${P('#d9c08a', 'M252 122Q284 108 316 122Q284 132 252 122Z')}${P('#ecd9a8', 'M266 118Q266 100 284 100T302 118Q284 124 266 118Z')}${P('#8a6246', 'M266 114Q284 121 302 114V119Q284 125 266 119Z')}
    <g transform="translate(243 104) rotate(-14)"><path d="M-1 22V34" stroke="#7d5a40" stroke-width="6" stroke-linecap="round"/><ellipse rx="13" ry="25" fill="#8a6246"/><ellipse cx="-2" rx="10" ry="21" fill="#dff0f5"/>${line('M-6 -10L1 -16M-7 0L4 -9', WHITE, 3)}</g>
    ${shadow(146, 208, 40, 5, .22)}${at(146, 208, .42, DES)}${line('M92 196Q66 194 50 176', NO, 6)}${P(NO, 'M41 163L60 172L46 185Z')}
    ${tag(196, 60, 'かがみ', 238, 92, 14)}${tag(74, 224, 'むきが かわる', null, null, 14)}${tag(238, 236, '1911ねん サンチ', null, null, 14)}`);
})();
