// 説明図：そらとけしき その52（そらの くも・かみなり）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  const puff = (p, r, a = '#ffffff', b = '#c0cedd') => dots(p.map(([x, y]) => [f1(x + r * 0.2), f1(y + r * 0.35)]), r, b) + dots(p, f1(r * 0.88), a);
  const grid = (n, m, x, y, dx, dy, k) => Array.from({ length: n * m }, (_, i) => { const c = i % n, q = i / n | 0; return [f1(x + c * dx + q * k + Math.sin(i * 2.3) * dx * 0.13), f1(y + q * dy + Math.cos(i * 1.7) * dy * 0.16 - c * dy * 0.14)]; });
  const plate = (x, y, w, ls, z = 12, c = INK) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${ls.length * (z + 3) + 7}" rx="9" fill="${WHITE}"/>${ls.map((s, i) => T(x, y + (i + 1) * (z + 3), s, z, i ? '' : c, 'middle', i ? '' : 700)).join('')}</g>`;
  const rear = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31.200" r="9.200" fill="${o.hair || '#5a4334'}"/><path d="M-5 -37Q-1 -39.500 3 -38" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".25"/>${o.long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${o.hair || '#5a4334'}"/>` : ''}</g>`;
  const pane = (id, x, y, w, h, r, g) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
  const fish = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 0Q-8 -8 8 -6.500Q18 -5 21 0Q16 6 4 6.500Q-10 6 -20 0Z" fill="#dfe8ec"/><path d="M-20 0Q-8 -8 8 -6.500Q18 -5 21 0Q4 -2 -20 0Z" fill="#4a7898"/><path d="M-18 0L-28 -6.500L-25 0L-28 6.500Z" fill="#4a7898"/><path d="M-9 1.800h0M-3 2h0M3 2h0M9 1.600h0" stroke="#4a7898" stroke-width="2.200" stroke-linecap="round"/><circle cx="15.500" cy="-1" r="1.500" fill="${INK}"/></g>`;
  const storm = (x, y, s, a = '#97a1b7', b = '#6d7891', c = '#566079') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-92 0C-114 -2 -114 -32 -92 -36C-94 -62 -62 -74 -46 -60C-36 -90 14 -92 28 -66C46 -82 78 -70 76 -44C104 -46 114 -4 90 0Z" fill="${b}"/><path d="M-94 -12C-106 -18 -102 -32 -86 -33C-88 -57 -62 -66 -46 -53C-34 -82 10 -84 24 -60C42 -74 70 -64 69 -40C58 -46 42 -42 38 -30C22 -40 2 -36 -4 -24C-20 -34 -42 -30 -48 -18C-64 -26 -84 -22 -94 -12Z" fill="${a}"/><path d="M-103 -8Q-70 -14 -40 -7T24 -8T101 -10Q98 -1 90 0H-92Q-100 0 -103 -8Z" fill="${c}"/></g>`;
  const bolt = (d, w = 4, g = 1) => `${g ? `<path d="${d}" stroke="#f7e08a" stroke-width="${w * 3.6}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".22"/>` : ''}<path d="${d}" stroke="#f3c94e" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="#fff8d8" stroke-width="${f1(w * 0.4)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const land = (y, h, a = '#5a7a66', b = '#48664f') => `<path d="M0 ${y}Q80 ${y - 12} 160 ${y - 2}T320 ${y - 6}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 22}Q160 ${y + 10} 320 ${y + 20}V${h}H0Z" fill="${b}"/>`;
  const bld = (x, y, w, h, a = '#c9b79c', b = '#a4927a', on = '#f6d87a') => { const n = Math.floor(h / 18), m = Math.floor((w * 0.72 - 4) / 11); return `<path d="M${x} ${y - h}H${x + w}V${y}H${x}Z" fill="${a}"/><path d="M${f1(x + w * 0.74)} ${y - h}H${x + w}V${y}H${f1(x + w * 0.74)}Z" fill="${b}"/><path d="M${x - 2} ${y - h - 4}H${x + w + 2}V${y - h}H${x - 2}Z" fill="${b}"/><path d="${Array.from({ length: n * m }, (_, i) => `M${x + 5 + i % m * 11} ${y - h + 7 + (i / m | 0) * 18}h7v9h-7z`).join('')}" fill="${on}"/>`; };
  const house = (x, y, s = 1, on = '#f8dd8e') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 -30H24V0H-24Z" fill="#f3e6d0"/><path d="M10 -30H24V0H10Z" fill="#dcc8a6"/><path d="M-31 -28L0 -54L31 -28Z" fill="#c9634e"/><path d="M0 -54L31 -28H18Z" fill="#a84b3b"/><rect x="-17" y="-23" width="14" height="13" rx="1.500" fill="${on}"/><path d="M-10 -23V-10M-17 -16.500H-3" stroke="${WHITE}" stroke-width="1.600"/><path d="M4 -20H14V0H4Z" fill="#8a6449"/></g>`;
  const sheep = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 6V15M-3 7V16M5 7V16M10 6V15" stroke="#6a5a50" stroke-width="3" stroke-linecap="round"/>${dots([[-11, 0], [-5, -6], [3, -7], [10, -3], [11, 4], [4, 6], [-5, 6]], 7, '#d4dbe0')}${dots([[-11, -1], [-5, -7], [3, -8], [9, -4], [2, 1], [-6, 2]], 6.4, '#ffffff')}<ellipse cx="17" cy="-5" rx="6" ry="7" fill="#e8cdb0"/><path d="M12 -8Q8 -8 8 -4Q11 -3 13 -5Z" fill="#d0b090"/>${dots([[13, -12], [18, -13]], 4, '#ffffff')}<circle cx="19" cy="-6" r="1.200" fill="${INK}"/></g>`;

  // ---------- みる ひとで かわる よびな ----------
  add('cld-w-names', '320 300', 'おなじ くもでも、いわしの むれ、さばの もよう、さかなの うろこ、ひつじの むれと、いろいろに みえる', `${bg(256, '#b9d3dc')}
    ${[[8, 8, 'いわし？', '#6fa8c4'], [212, 8, 'さば？', '#8fc0c4'], [8, 134, 'うろこ？', '#c4d0c0'], [212, 134, 'ひつじ？', '#a9cc90']].map(([x, y, s, c], i) => `<path d="M${x + 50} ${y + 45}L160 131" stroke="${WHITE}" stroke-width="5"/>`).join('')}
    ${[[8, 8, 'いわし？', '#6fa8c4'], [212, 8, 'さば？', '#a9d0d0'], [8, 134, 'うろこ？', '#7f9fae'], [212, 134, 'ひつじ？', '#a9cc90']].map(([x, y, s, c], i) => `<rect x="${x - 3}" y="${y - 3}" width="106" height="118" rx="13" fill="${WHITE}"/>${pane(`x-cld-w-names-${i}`, x, y, 100, 84, 10, `<rect x="${x}" y="${y}" width="100" height="84" fill="${c}"/><g transform="translate(${x + 50} ${y + 42})">${[
      () => [[-20, -26], [24, -14], [-22, -1], [22, 12], [-20, 26]].map(([p, q]) => fish(p, q, 1)).join(''),
      () => `<path d="M-40 2Q-18 -23 14 -19Q36 -15 43 2Q32 18 8 20Q-20 19 -40 2Z" fill="#eef2ee"/><path d="M-40 2Q-18 -23 14 -19Q36 -15 43 2Q4 -5 -40 2Z" fill="#4f9aa0"/><path d="M-37 2L-49 -13L-45 2L-49 17Z" fill="#4f9aa0"/><path d="M4 -19L12 -28L20 -18ZM-6 18L0 26L8 19Z" fill="#3f8088"/><path d="M-22 -11q4 4 0 9M-12 -15q5 5 0 12M-2 -18q5 6 0 14M8 -19q5 6 0 15M18 -18q5 6 0 14" stroke="#24505c" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="33" cy="-4" r="4" fill="${WHITE}"/><circle cx="33.500" cy="-4" r="2.200" fill="${INK}"/>`,
      () => [4, 3, 2, 1, 0].map(r => { const q = -46 + r * 18, xs = [0, 1, 2, 3, 4].map(k => -50 + k * 25 + r % 2 * 12); return `<path d="${xs.map(p => `M${p - 12} ${q}q0 25 12 27q13 -2 13 -27z`).join('')}" fill="#b4c8d2"/><path d="${xs.map(p => `M${p - 12} ${q}q0 25 12 27q-4 -12 -2 -27z`).join('')}" fill="#d3e0e5"/><path d="${xs.map(p => `M${p - 11.5} ${q + 9}q2 16 11.500 18q11 -2 12.500 -18`).join('')}" stroke="#7d9aaa" stroke-width="1.800" fill="none"/>`; }).join(''),
      () => sheep(-22, -16, 0.9) + sheep(22, -6, 0.9) + sheep(-14, 20, 0.95)][i]()}</g>`)}<g class="lb">${T(x + 50, y + 104, s, 15.5, '', 'middle', 700)}</g>`).join('')}
    <circle cx="160" cy="129" r="49" fill="${WHITE}"/><defs><clipPath id="x-cld-w-names-c"><circle cx="160" cy="129" r="44"/></clipPath></defs><g clip-path="url(#x-cld-w-names-c)"><rect x="114" y="84" width="92" height="92" fill="#4f98cc"/><g transform="translate(0 40) scale(1 .7)">${puff(grid(8, 6, 114, 78, 13, 19, 2), 6, '#ffffff', '#a9c4dc')}</g></g>
    ${cap(256, '#46607a', 'みる ひとで よびなが かわる', 16)}`);

  // ---------- かぞくで いいあう ----------
  add('cld-w-look', '320 312', 'かぞくで うろこぐもを みて、なにに みえるか いいあう', `${back('x-cld-w-look-s', 268, [[0, '#3f8ac6'], [0.7, '#bfdde8'], [1, '#ecead2']])}<g transform="scale(1 .66)">${puff(grid(14, 6, 2, 34, 24, 26, 5), 9.5, '#ffffff', '#a9c4dc')}</g>
    <path d="M0 176Q70 158 160 170T320 164V268H0Z" fill="#d3b468"/><path d="M0 200Q160 186 320 198V268H0Z" fill="#b4a45c"/>${tree(26, 190, 1.1, '#d08a4c')}${tree(300, 184, 0.9, '#c9704a')}${[16, 60, 250, 296].map(x => `<path d="M${x} 262q-2 -16 -8 -24M${x} 262q1 -18 5 -28M${x} 262q4 -12 11 -18" stroke="#e8d89c" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('')}
    ${shadow(104, 262, 24)}${shadow(164, 262, 16)}${shadow(218, 262, 22)}
    ${rear(104, 262, 2.6, { top: '#5f86a8', bottom: '#4a4f5c', hair: '#3f342c' })}${rear(164, 262, 1.6, { top: '#e8b04c', bottom: '#4f6f8c', long: true, arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L13.500 -30', '#e8b04c', [[-8.9, -12.2], [14.6, -31]]) })}${rear(218, 262, 2.35, { top: '#c9705a', bottom: '#6a5a50', long: true, hair: '#6a4a38' })}
    <path d="M196 116H296Q308 116 308 128V148Q308 160 296 160H206L186 186L192 158Q184 156 184 148V128Q184 116 196 116Z" fill="${WHITE}"/>${sheep(210, 138, 0.9)}<g class="lb">${T(266, 144, 'ひつじ！', 16, '#a0432c', 'middle', 700)}</g>
    ${cap(268, '#6a5a3c', 'なにに みえるか いいあおう', 16)}`);

  // ---------- 2つの ほうでん ----------
  add('kb-two-kinds', '320 280', 'くもと じめんの あいだの ほうでんを たいち ほうでん（らくらい）、くもの なかや くもと くもの あいだの ほうでんを くも ほうでんと いう', `${back('x-kb-two-kinds-s', 280, [[0, '#37435e'], [0.8, '#8a90aa'], [1, '#9a98a8']])}${land(212, 280)}
    ${storm(66, 92, 0.78)}${storm(246, 96, 0.8)}
    ${bolt('M64 92L50 122L66 126L48 160L62 163L52 206', 5)}${bolt('M50 122L34 138M48 160L32 172', 2.4, 0)}<ellipse cx="52" cy="208" rx="24" ry="6" fill="#f7e08a" opacity=".5"/>
    ${bolt('M124 74L142 82L138 90L164 88L160 78L182 82', 4.4)}${bolt('M224 46L240 58L232 64L254 74L250 80L268 86', 4.4)}
    ${house(118, 216, 0.8)}${tree(292, 214, 0.8, '#4f7f66')}${tree(268, 216, 0.6, '#4f7f66')}
    ${plate(80, 232, 142, ['たいち ほうでん', '（らくらい）'], 14, '#a0532c')}${plate(236, 116, 156, ['くも ほうでん', 'くもの なか・くもと くも'], 12.5, '#33618a')}`);

  // ---------- くもの なかの ほうが おおい ----------
  add('kb-cloud-more', '320 290', 'くもの なかに とどまる ほうでんは、じめんへ いく ほうでんの およそ 5〜10ばい ある', `${back('x-kb-cloud-more-s', 246, [[0, '#454a6c'], [1, '#a89cae']])}${land(206, 246, '#6a7a5c', '#56664c')}
    ${storm(150, 146, 1.45, '#8a93ac', '#66708a', '#4c566e')}
    ${[[32, 92], [84, 62], [122, 40], [160, 58], [66, 112], [106, 98], [146, 104], [190, 88]].map(([x, y]) => bolt(`M${x} ${y}l13 9l-9 5l14 11`, 3.6)).join('')}
    ${bolt('M224 146L210 168L224 171L208 204', 5)}<ellipse cx="208" cy="206" rx="22" ry="5" fill="#f7e08a" opacity=".5"/>
    ${bld(20, 226, 30, 44, '#8a8494', '#6c6678')}${house(92, 224, 0.75)}${tree(294, 220, 0.9, '#4f7f5c')}${tree(150, 218, 0.7, '#4f7f5c')}
    ${tag(66, 24, 'くもの なか', null, null, 15, '#33618a')}${tag(270, 180, 'じめんへ', null, null, 14.5)}
    ${cap(246, '#4a4460', 'くもの なかが 5〜10ばい おおい', 15.5)}`);

  // ---------- 1かいの かみなりの すうじ ----------
  add('kb-numbers', '320 300', '1かいの かみなりの すうじ。でんあつ やく1おくボルト、でんりゅう 1000〜20まんアンペア、ひかる じかん 1000ぶんの1びょう〜1びょう、ながさ すうキロ、ふとさ やく2〜3センチ、まわりの くうき やく3まんど', `${back('x-kb-numbers-s', 300, [[0, '#3f4a68'], [1, '#8f8ca6']])}${storm(38, 40, 0.6)}${storm(286, 38, 0.56)}
    ${tag(160, 26, '1かいの かみなり', null, null, 16)}
    ${[['でんあつ', 'やく 1おく ボルト', '#e0a83c', `<path d="M2 -12L-8 2H-1L-3 12L8 -3H1L5 -12Z" fill="${WHITE}"/>`],
      ['でんりゅう', '1000〜20まん アンペア', '#5f8fc0', `<path d="M-11 -5H5M-11 5H5" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/><path d="M4 -10L11 -5L4 0ZM4 0L11 5L4 10Z" fill="${WHITE}"/>`],
      ['ひかる じかん', '1000ぶんの1〜1びょう', '#6fa080', `<circle r="10" fill="${WHITE}"/><path d="M0 -6V0L4.500 2.500" stroke="#4f8064" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-3 -13H3" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`],
      ['ながさ', 'すう キロメートル', '#8a7fb8', `<path d="M0 -11V11" stroke="${WHITE}" stroke-width="3"/><path d="M-5 -6L0 -13L5 -6ZM-5 6L0 13L5 6Z" fill="${WHITE}"/>`],
      ['ふとさ', 'やく 2〜3センチ', '#c07f5c', `<path d="M-3.500 -11V11M3.500 -11V11" stroke="${WHITE}" stroke-width="2.400"/><path d="M-13 -4L-6 0L-13 4ZM13 -4L6 0L13 4Z" fill="${WHITE}"/>`],
      ['くうきの おんど', 'やく 3まんど', '#c9583c', `<path d="M-3.500 -10Q0 -14 3.500 -10V2A6.500 6.500 0 1 1 -3.500 2Z" fill="${WHITE}"/><circle cy="7" r="4" fill="#c9583c"/><path d="M0 -7V6" stroke="#c9583c" stroke-width="2.600"/>`]].map(([a, b, c, g], i) => { const y = 66 + i * 40; return `<rect x="8" y="${y - 17}" width="304" height="35" rx="11" fill="${WHITE}"/><path d="M19 ${y - 17}H46V${y + 18}H19Q8 ${y + 18} 8 ${y + 7}V${y - 6}Q8 ${y - 17} 19 ${y - 17}Z" fill="${c}"/><g transform="translate(27 ${y})">${g}</g><g class="lb">${T(54, y + 5, a, 13, '', 'start')}${T(304, y + 5.5, b, 14.5, '#a0432c', 'end', 700)}</g>`; }).join('')}`);

  // ---------- たいようの 5ばい ----------
  add('kb-hot', '320 300', 'いなずまは とおりみちの くうきを たいようの ひょうめんの 5ばいの あつさに する。かみなりそのものに おんどは なく、あつく なるのは まわりの くうき', `${bg(256, '#3a4460')}
    ${pane('x-kb-hot-a', 8, 10, 142, 236, 12, `${back('x-kb-hot-s', 250, [[0, '#4a5474'], [1, '#8a88a4']])}<path d="M44 40Q28 60 34 86T24 134T32 184Q30 214 52 214Q82 212 84 180T92 132T96 84Q100 54 84 40Z" fill="#e0764a" opacity=".55"/><path d="M52 44Q42 66 46 88T38 134T42 180Q44 200 56 200Q70 196 70 174T78 130T82 84Q84 58 76 44Z" fill="#f3a85c" opacity=".85"/>${storm(66, 48, 0.68)}${bolt('M68 48L54 82L68 86L48 132L62 136L50 196', 4.6)}`)}
    ${pane('x-kb-hot-b', 170, 10, 142, 236, 12, `<rect x="170" y="10" width="142" height="236" fill="#28324e"/>${dots([[186, 32], [228, 24], [290, 40], [182, 96], [300, 170], [196, 214], [262, 232]], 1.2, '#cfd6e6')}<path d="${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, p = (r, d) => `${f1(228 + r * Math.cos(a + d))} ${f1(108 + r * Math.sin(a + d))}`; return `M${p(40, -0.14)}L${p(56, 0)}L${p(40, 0.14)}Z`; }).join('')}" fill="#f6c95c"/><circle cx="228" cy="108" r="46" fill="#f6b84c" opacity=".35"/><circle cx="228" cy="108" r="36" fill="#f3b040"/><circle cx="225" cy="105" r="31" fill="#f8d066"/>`)}
    ${[0, 1, 2, 3, 4].map(i => `<rect x="112" y="${174 - i * 30}" width="28" height="27" rx="5" fill="${['#f0b45c', '#ec9c50', '#e58448', '#dc6c42', '#cf5440'][i]}"/>`).join('')}<rect x="274" y="174" width="28" height="27" rx="5" fill="#f0b45c"/><path d="M106 204H146M268 204H308" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="112" r="17" fill="${WHITE}"/><path d="M154 103L167 112L154 121" stroke="#c9583c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    ${tag(74, 228, 'まわりの くうき', 34, 184, 14)}${tag(236, 228, 'たいよう', null, null, 14.5)}
    ${cap(256, '#8a4a3c', 'たいようの ひょうめんの 5ばい', 15.5)}`);

  // ---------- 2かげつぶんの でんき ----------
  add('kb-energy', '320 290', '1かいの かみなりの エネルギーは やく15おくジュール、やく400キロワットじ。いえで つかう でんきの 2かげつぶん', `${back('x-kb-energy-s', 246, [[0, '#4a4f74'], [0.8, '#b09cb0'], [1, '#c9b0a8']])}${land(190, 246, '#6f8a68', '#5a7456')}
    ${storm(70, 74, 0.8)}<circle cx="66" cy="128" r="54" fill="#f7e08a" opacity=".2"/>${bolt('M70 74L52 114L70 118L48 160L62 163L52 200', 7)}
    ${arrow(148, 146, 90, 26, '#f0c060', 12)}
    <circle cx="230" cy="172" r="66" fill="#fbe6a4" opacity=".22"/>${shadow(230, 226, 62, 7)}${house(230, 224, 1.75)}
    ${[[182, 30], [252, 30]].map(([x, y]) => `<rect x="${x + 3}" y="${y + 4}" width="56" height="58" rx="5" fill="#2a2438" opacity=".25"/><rect x="${x}" y="${y}" width="56" height="58" rx="5" fill="${WHITE}"/><path d="M${x} ${y + 5}q0 -5 5 -5h46q5 0 5 5v9h-56z" fill="#c9634e"/><path d="M${x + 14} ${y - 4}v8M${x + 42} ${y - 4}v8" stroke="#6a5a60" stroke-width="3" stroke-linecap="round"/><path d="${Array.from({ length: 30 }, (_, i) => `M${x + 8 + i % 7 * 6.7} ${y + 21 + (i / 7 | 0) * 7.6}h0`).join('')}" stroke="#9aa6b4" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${tag(245, 104, '2かげつぶん', null, null, 16, '#a0432c')}${tag(82, 224, 'やく 15おくジュール', null, null, 13)}
    ${cap(246, '#54486a', 'やく 400キロワットじ', 16.5)}`);

  // ---------- 1 ステップトリーダ ----------
  add('kb-step-leader', '320 290', '1. ステップトリーダ。くもから ほそい ほうでんが 50メートルほど のびては やすみ、を くりかえして じめんへ ちかづく', `${back('x-kb-step-leader-s', 290, [[0, '#2f3a56'], [1, '#7a84a2']])}${storm(130, 82, 1.2)}${land(248, 290, '#4f6e5c', '#405c4a')}
    ${bld(190, 264, 40, 50, '#8f8a98', '#716c7e')}${tree(40, 256, 0.9, '#4a7560')}${tree(276, 258, 0.8, '#4a7560')}${tree(300, 262, 0.6, '#4a7560')}
    ${bolt('M124 82L108 112L126 134L106 164L122 190', 2.6)}<path d="M122 190L112 212" stroke="#f7e08a" stroke-width="2.200" stroke-dasharray="1 5" stroke-linecap="round"/>
    ${[[108, 112], [126, 134], [106, 164], [122, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#f7e08a" opacity=".3"/><circle cx="${x}" cy="${y}" r="4.600" fill="#f3c94e"/>`).join('')}
    <path d="M146 134H154V164H146" stroke="${WHITE}" stroke-width="2.200" fill="none"/>${arrow(76, 200, 180, 60, '#e09d62', 9)}
    ${num(22, 22, 1)}${tag(232, 116, '50メートルずつ', 154, 149, 14.5)}${tag(232, 184, 'のびては やすむ', 126, 190, 14)}`);

  // ---------- 2 おむかえ ほうでん ----------
  add('kb-step-upward', '320 290', '2. おむかえ ほうでん。さきが じめんに ちかづくと、ちじょうの たかい ものから うわむきの ほうでんが でて、ひとつが つながる', `${back('x-kb-step-upward-s', 290, [[0, '#343a5c'], [1, '#8f86a6']])}${storm(124, 48, 1.2)}${land(250, 290, '#5a7460', '#48604e')}
    ${bolt('M118 48L104 70L120 88L106 110', 2.8)}<circle cx="110" cy="122" r="22" fill="#f7e08a" opacity=".3"/><circle cx="110" cy="122" r="11" fill="#fbeeb8" opacity=".6"/>
    <path d="M110 176V160" stroke="#d9d4dc" stroke-width="4" stroke-linecap="round"/>${bolt('M110 158L118 146L106 134L110 122L106 110', 3.6)}
    ${bld(84, 266, 54, 88, '#b4a894', '#918674')}${bld(190, 266, 40, 52, '#8f8a9c', '#716c80')}${tree(34, 262, 1.5, '#4f7f66')}${tree(278, 262, 1.1, '#4f7f66')}
    ${bolt('M34 202L40 190L32 180', 2.6)}${bolt('M210 208L204 196L212 186', 2.6)}
    ${num(22, 22, 2)}${plate(246, 104, 128, ['じめんからも', 'うわむきに のびる'], 13.5, '#a0532c')}${arrow(74, 122, 0, 34, '#e09d62', 9)}`);

  // ---------- 3 リターンストローク ----------
  add('kb-step-return', '320 290', '3. リターンストローク。みちが つながると、じめんから くもへ とても あかるい ひかりが かけあがる。はやさは ひかりの 3ぶんの1', `${back('x-kb-step-return-s', 290, [[0, '#4f5a86'], [1, '#c0aebc']])}<circle cx="112" cy="130" r="108" fill="#fbf0b8" opacity=".22"/><circle cx="112" cy="130" r="76" fill="#fbf0b8" opacity=".32"/>
    ${storm(124, 56, 1.2, '#b9bfd0', '#8a93ac', '#dcd0a4')}${land(250, 290, '#7f9a74', '#64805e')}
    <path d="M110 180V164" stroke="#e6e0e0" stroke-width="4" stroke-linecap="round"/>${bld(84, 266, 54, 88, '#e6d8ba', '#b4a68c')}${tree(34, 262, 1.5, '#6a9a74')}${tree(278, 262, 1.1, '#6a9a74')}${bld(190, 266, 40, 52, '#b4aebc', '#8f899a')}
    ${bolt('M110 164L118 146L104 122L120 92L104 74L118 56', 9)}
    ${arrow(62, 82, 0, 80, '#e07a3c', 11)}
    ${num(22, 22, 3)}${tag(236, 92, 'いちばん あかるい', 116, 98, 14.5)}${plate(238, 134, 142, ['ひかりの', '3ぶんの1の はやさ'], 14, '#33618a')}`);
})();
