// 説明図：そらとけしき その51（そらの くも）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  const cum = (x, y, s, a = '#ffffff', b = '#c0cedd', o = 1) => `<g transform="translate(${x} ${y}) scale(${s})"${o < 1 ? ` opacity="${o}"` : ''}><path d="M-46 0C-60 0 -61 -19 -46 -21C-47 -38 -27 -45 -17 -35C-11 -57 18 -57 23 -36C37 -43 50 -32 45 -20C60 -19 60 0 47 0Z" fill="${b}"/><path d="M-46 -5C-56 -7 -55 -19 -43 -20C-44 -36 -27 -41 -17 -32C-10 -54 14 -54 19 -34C32 -40 42 -30 38 -20C30 -26 20 -22 18 -14C8 -20 -6 -16 -8 -9C-18 -14 -32 -12 -34 -5C-38 -7 -43 -6 -46 -5Z" fill="${a}"/></g>`;
  const nyu = (x, y, s, b = '#a9b9cc', a = '#ffffff') => {
    const rows = [[[-4, -106, 19], [18, -104, 14]], [[-24, -80, 20], [14, -80, 23]], [[-38, -48, 21], [0, -50, 25], [36, -48, 21]], [[-46, -16, 17], [-18, -18, 20], [16, -18, 20], [46, -16, 17]]];
    const disc = (r, k, d, c) => `<path d="${r.map(([p, q, z]) => `${(m => `M${p + d - m} ${q + d}a${m} ${m} 0 1 0 ${2 * m} 0a${m} ${m} 0 1 0 ${-2 * m} 0`)(Math.round(z * k))}`).join('')}" fill="${c}"/>`;
    return `<svg x="${f1(x - 84 * s)}" y="${f1(y - 150 * s)}" width="${f1(168 * s)}" height="${f1(150 * s)}" viewBox="-84 -150 168 150"><path d="M-80 -133Q-46 -147 0 -147T82 -135Q56 -122 20 -114H-20Q-50 -121 -80 -133Z" fill="${b}"/><path d="M-80 -133Q-46 -147 0 -147T70 -139Q30 -134 8 -120H-18Q-50 -124 -80 -133Z" fill="${a}"/>${rows.map(r => disc(r, 1.2, 0, b) + disc(r, 1.06, -3, a)).join('')}<path d="M-66 -12Q-40 -4 -20 -10T24 -9T66 -14V-4Q66 0 60 0H-60Q-66 0 -66 -4Z" fill="${b}"/></svg>`;
  };
  const puff = (p, r, a = '#ffffff', b = '#c0cedd') => dots(p.map(([x, y]) => [f1(x + r * 0.2), f1(y + r * 0.35)]), r, b) + dots(p, f1(r * 0.88), a);
  const grid = (n, m, x, y, dx, dy, k) => Array.from({ length: n * m }, (_, i) => { const c = i % n, q = i / n | 0; return [f1(x + c * dx + q * k + Math.sin(i * 2.3) * dx * 0.13), f1(y + q * dy + Math.cos(i * 1.7) * dy * 0.16 - c * dy * 0.14)]; });
  const plate = (x, y, w, ls, z = 12, c = INK) => `<g class="lb"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${ls.length * (z + 3) + 7}" rx="9" fill="${WHITE}"/>${ls.map((s, i) => T(x, y + (i + 1) * (z + 3), s, z, i ? '' : c, 'middle', i ? '' : 700)).join('')}</g>`;
  const rear = (x, y, s, o = {}) => `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-31.200" r="9.200" fill="${o.hair || '#5a4334'}"/><path d="M-5 -37Q-1 -39.500 3 -38" stroke="${WHITE}" stroke-width="1.500" stroke-linecap="round" fill="none" opacity=".25"/>${o.long ? `<path d="M-8.600 -32C-9.600 -26 -9.400 -21 -8 -19H8C9.400 -21 9.600 -26 8.600 -32Z" fill="${o.hair || '#5a4334'}"/>` : ''}</g>`;
  const pane = (id, x, y, w, h, r, g) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
  const mt = (x, y, w, h, a, b) => `<path d="M${f1(x - w / 2)} ${y}Q${f1(x - w * 0.2)} ${f1(y - h * 0.55)} ${f1(x - w * 0.07)} ${f1(y - h * 0.95)}Q${x} ${f1(y - h * 1.05)} ${f1(x + w * 0.07)} ${f1(y - h * 0.95)}Q${f1(x + w * 0.2)} ${f1(y - h * 0.55)} ${f1(x + w / 2)} ${y}Z" fill="${b}"/><path d="M${f1(x - w / 2)} ${y}Q${f1(x - w * 0.2)} ${f1(y - h * 0.55)} ${f1(x - w * 0.07)} ${f1(y - h * 0.95)}Q${x} ${f1(y - h * 1.03)} ${f1(x + w * 0.02)} ${f1(y - h)}Q${f1(x - w * 0.04)} ${f1(y - h * 0.6)} ${f1(x + w * 0.06)} ${f1(y - h * 0.4)}Q${f1(x + w * 0.02)} ${f1(y - h * 0.2)} ${f1(x + w * 0.1)} ${y}Z" fill="${a}"/>`;
  const fish = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 0Q-8 -8 8 -6.500Q18 -5 21 0Q16 6 4 6.500Q-10 6 -20 0Z" fill="#dfe8ec"/><path d="M-20 0Q-8 -8 8 -6.500Q18 -5 21 0Q4 -2 -20 0Z" fill="#4a7898"/><path d="M-18 0L-28 -6.500L-25 0L-28 6.500Z" fill="#4a7898"/><path d="M-9 1.800h0M-3 2h0M3 2h0M9 1.600h0" stroke="#4a7898" stroke-width="2.200" stroke-linecap="round"/><circle cx="15.500" cy="-1" r="1.500" fill="${INK}"/></g>`;
  const old = (x, y, w, h) => `<path d="M${x + 5} ${y + 8}H${x + w + 5}V${y + h + 8}H${x + 5}Z" fill="#2a1c12" opacity=".2"/><path d="M${x - 5} ${y - 3}H${x + w + 5}V${y + h + 5}H${x - 5}Z" fill="#7a5038"/><path d="M${x} ${y}Q${x + w / 4} ${y - 7} ${x + w / 2} ${y}V${y + h}Q${x + w / 4} ${y + h - 7} ${x} ${y + h}Z" fill="#f6ecd2"/><path d="M${x + w} ${y}Q${x + w * 0.75} ${y - 7} ${x + w / 2} ${y}V${y + h}Q${x + w * 0.75} ${y + h - 7} ${x + w} ${y + h}Z" fill="#fbf4e2"/><path d="M${x + w / 2} ${y}V${y + h}L${x + w / 2 - 9} ${y + h - 3}V${y - 3}Z" fill="#d9c49c" opacity=".7"/>`;
  const vline = (x, y, h, n, d = 11) => `<path d="${Array.from({ length: n }, (_, i) => `M${x - i * d} ${y}v${f1(i === n - 1 ? h * 0.6 : h)}`).join('')}" stroke="#a8946c" stroke-width="3.200" stroke-linecap="round" stroke-dasharray="7 6.500"/>`;
  const birds = (x, y, s = 1, c = WHITE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-8 -3Q-4 -7 0 0Q4 -7 8 -3M14 6Q18 2 22 9Q26 2 30 6M-22 10Q-18 6 -14 13Q-10 6 -6 10" stroke="${c}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- 712ねんの こじき ----------
  add('cld-w-kojiki', '320 300', '712ねんの こじきの うたに「くも」が でて くる', `${back('x-cld-w-kojiki-s', 200, [[0, '#8fc0da'], [1, '#e6eedd']])}${cum(52, 58, 0.62)}${mt(60, 170, 190, 62, '#b3cdb4', '#a2c0a8')}${mt(200, 172, 250, 122, '#7fae84', '#5f9170')}${cum(154, 104, 0.62)}${cum(250, 88, 0.72)}${cum(206, 128, 0.5)}
    <path d="M0 150Q90 140 170 148T320 146V200H0Z" fill="#9cc088"/>${tree(24, 160, 0.7)}${tree(296, 160, 0.8)}
    <path d="M0 164H320V256H0Z" fill="#b98a5c"/><path d="M0 164H320V169H0Z" fill="#d3a878"/><path d="M0 192H320M0 222H320" stroke="#a57848" stroke-width="2"/>
    ${old(70, 142, 180, 98)}${vline(236, 156, 70, 4, 13)}<rect x="164" y="152" width="24" height="76" rx="6" fill="#f3cfa6"/>${[['く', 183], ['も', 207]].map(([s, y]) => `<g class="lb">${T(176, y, s, 21, '#a0432c', 'middle', 700)}</g>`).join('')}${vline(146, 156, 70, 5, 14)}
    ${plate(42, 178, 74, ['こじき', '712ねん'], 14.5, '#33618a')}
    ${cap(256, '#4f6a5a', '1300ねん まえの うたにも くも', 15.5)}`);

  // ---------- こもる・くむ ----------
  add('cld-w-origin', '320 300', 'くもの ごげんには、こもる から という せつと、みずを くむ から という せつが ある', `${bg(256, '#d8cdb6')}
    ${pane('x-cld-w-origin-a', 8, 44, 148, 202, 12, `<rect x="8" y="44" width="148" height="202" fill="#a9cbd8"/><path d="M8 44H156V110H8Z" fill="#8fbcd2"/>${mt(82, 222, 176, 148, '#7fa98a', '#5f8f74')}<path d="M8 214Q80 204 156 214V246H8Z" fill="#8fb878"/>${cum(48, 170, 0.92)}${cum(118, 176, 0.96)}${cum(82, 144, 0.9)}${cum(82, 190, 1.1)}${tree(28, 232, 0.6)}${tree(140, 234, 0.6)}`)}
    ${pane('x-cld-w-origin-b', 164, 44, 148, 202, 12, `<rect x="164" y="44" width="148" height="202" fill="#7fb8d8"/><path d="M164 150H312V246H164Z" fill="#cfe4e6"/>${cum(238, 116, 1.12)}<path d="M164 200Q238 188 312 200V246H164Z" fill="#96c07e"/><ellipse cx="238" cy="224" rx="60" ry="15" fill="#5f98bc"/><ellipse cx="236" cy="222" rx="54" ry="11" fill="#86b8d4"/><path d="M238 114V164" stroke="#a87a4c" stroke-width="3"/><path d="M222 172Q222 158 238 158T254 172" stroke="#6a5038" stroke-width="2.500" fill="none"/><path d="M220 170H256L252 200H224Z" fill="#b98656"/><path d="M243 170H256L252 200H241Z" fill="#96683e"/><path d="M221.500 179H254.500M223 191H253" stroke="#6a5038" stroke-width="2.500"/><ellipse cx="238" cy="170" rx="18" ry="4.500" fill="#9fd0e6"/>${drop(228, 210, 4)}${drop(246, 212, 4.5)}${arrow(284, 134, 0, 56, '#4f8fc4', 10)}`)}
    ${tag(82, 24, '「こもる」から？', null, null, 14.5, '#33618a')}${tag(238, 24, '「くむ」から？', null, null, 14.5)}
    ${cap(256, '#6a5a50', 'どちらも「せつ」で、きまって いない', 14.5)}`);

  // ---------- 雲と 云 ----------
  add('cld-w-kanji', '320 300', '雲の したの 云は、もともと くもの じ。くもが うずを まいて のぼる すがた', `${bg(256, '#c9a478')}<path d="M0 64H320M0 128H320M0 192H320" stroke="#b98f62" stroke-width="2.500"/>
    ${[12, 134].map((y, i) => `<path d="M18 ${y + 6}H130V${y + 116}H18Z" fill="#2a1c12" opacity=".18"/><rect x="13" y="${y}" width="112" height="110" rx="3" fill="#fbf6e8"/><rect x="19" y="${y + 6}" width="100" height="98" fill="none" stroke="#dcb8a0" stroke-width="1.500"/>`).join('')}
    <defs><clipPath id="x-cld-w-kanji-u"><rect x="13" y="12" width="112" height="57"/></clipPath><clipPath id="x-cld-w-kanji-d"><rect x="13" y="69" width="112" height="53"/></clipPath></defs>
    <g clip-path="url(#x-cld-w-kanji-u)"><g class="lb">${T(69, 98, '雲', 86, INK)}</g></g><g clip-path="url(#x-cld-w-kanji-d)"><g class="lb">${T(69, 98, '雲', 86, '#c0533a')}</g></g><g class="lb">${T(69, 220, '云', 86, '#c0533a')}</g>
    <circle cx="69" cy="128" r="12" fill="${WHITE}"/>${next(66, 128).replace('<path', '<path transform="rotate(90 69 128)"')}
    ${pane('x-cld-w-kanji-p', 158, 12, 150, 232, 12, `${back('x-cld-w-kanji-s', 260, [[0, '#4f96cc'], [1, '#cfe6ec']])}<path d="M150 222Q230 206 320 220V250H150Z" fill="#8fbf80"/>
      ${[['#a9c0d6', 23, 3], ['#ffffff', 17, 0]].map(([c, w, d]) => `<path transform="translate(${d} ${d})" d="M184 204H256Q288 202 284 174Q278 152 254 158Q238 166 246 180Q254 188 262 180M204 178Q176 172 180 146Q188 124 212 130Q230 138 222 154Q212 162 206 150M232 128Q214 112 224 92Q238 74 258 84Q272 96 262 110Q250 116 246 104M242 72Q234 58 244 48" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`).join('')}${arrow(286, 44, 0, 74, '#f0c060', 9)}`)}<circle cx="142" cy="189" r="12" fill="${WHITE}"/>${next(139, 189)}
    ${tag(220, 228, 'うずまく くも', null, null, 14)}
    ${cap(256, '#6a4c38', '「云」は もともと くもの じ', 16)}`);

  // ---------- やまや かわの き ----------
  add('cld-w-setsumon', '320 300', 'むかしの じしょは、くもを「やまや かわの き」と せつめいした', `${back('x-cld-w-setsumon-s', 200, [[0, '#a8c4c8'], [1, '#ece4c8']])}${mt(46, 166, 150, 66, '#b9ccba', '#a8bfb0')}${mt(104, 176, 190, 112, '#7f9f8c', '#5f8474')}
    <path d="M0 160Q100 150 200 160T320 158V262H0Z" fill="#a9b884"/><path d="M318 160Q262 160 226 168Q196 178 232 188Q286 200 262 262H156Q196 214 168 194Q140 176 214 162Q260 154 318 156Z" fill="#7fb0c4"/><path d="M212 170Q194 178 222 188M244 206Q240 226 226 244" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round" fill="none" opacity=".7"/>
    ${[[60, 128], [100, 112], [142, 130], [204, 158], [228, 160], [252, 156]].map(([x, y], i) => `<path d="M${x} ${y}q-9 -9 0 -18t0 -18q-7 -8 1 -${i > 2 ? 34 : 14}" stroke="#fffdf4" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>`).join('')}
    ${cum(184, 66, 1.12, '#fffdf4', '#ccd0cc')}${arrow(56, 58, 0, 40, '#e09d62', 9)}${arrow(278, 74, 0, 58, '#e09d62', 9)}
    ${tag(46, 128, 'やま', null, null, 14)}${tag(292, 182, 'かわ', null, null, 14)}
    ${old(58, 186, 204, 62)}<g class="lb">${T(109, 212, 'むかしの', 14)}${T(109, 233, 'じしょ', 15, '', 'middle', 700)}${T(212, 212, '「やまや', 15.5, '#a0432c', 'middle', 700)}${T(212, 234, 'かわの き」', 15.5, '#a0432c', 'middle', 700)}</g>
    ${cap(256, '#5a6a5c', 'やまや かわから のぼる もの', 16)}`);

  // ---------- クラウド ----------
  add('cld-w-cloud', '320 300', 'えいごの クラウドは、もとは いわの かたまり。もくもくの くもが いわに にて いた', `${back('x-cld-w-cloud-s', 256, [[0, '#5fa4d2'], [0.7, '#cfe4e8'], [1, '#e8ead2']])}<path d="M0 178Q80 166 160 176T320 170V256H0Z" fill="#a8bf80"/><path d="M0 206Q160 194 320 204V256H0Z" fill="#93ad6c"/>
    ${shadow(84, 204, 74, 8, 0.2)}<path d="M12 202L10 178L20 160L34 156L36 134L52 118L70 120L84 100L106 102L118 122L134 124L144 142L142 158L156 172L158 200L140 206L30 206Z" fill="#8a8378"/><path d="M12 202L10 178L20 160L42 158L52 172L40 188ZM36 134L52 118L74 122L70 146L50 152ZM84 100L106 102L112 120L94 134L76 122ZM100 150L122 134L140 142L132 158L112 166ZM62 176L84 158L104 172L98 192L72 196Z" fill="#b5ada0"/><path d="M142 158L156 172L158 200L140 206L122 196L128 170ZM104 172L122 168L122 196L98 206Z" fill="#6f685e"/><path d="M24 206q-3 -9 -8 -12M24 206q0 -10 4 -13M140 208q-2 -9 -7 -12M140 208q1 -9 6 -13" stroke="#6f9450" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${cum(250, 138, 1.14)}<circle cx="166" cy="112" r="14" fill="${WHITE}"/>${next(163, 112)}
    ${tag(160, 26, 'クラウド', null, null, 18, '#33618a')}
    ${tag(82, 230, 'いわの かたまり', null, null, 14)}${tag(242, 166, 'くも', null, null, 15)}${tag(242, 190, '1300ねんごろ', null, null, 13.5)}
    ${cap(256, '#5a6a50', 'クラウドは もと いわの かたまり', 15.5)}`);

  // ---------- ウェオルカンと スカイ ----------
  add('cld-w-welkin', '320 300', 'ふるい えいごで くもは ウェオルカン。いまは そらを あらわす ウェルキンに のこる。スカイも もとは くも', `${bg(256, '#c4d3d6')}
    ${[['ウェオルカン', 'ウェルキン', '#33618a', 8], ['スカイ', 'スカイ', '#a0432c', 132]].map(([a, b, c, y], i) => `<rect x="8" y="${y}" width="304" height="116" rx="14" fill="${WHITE}"/>
      ${pane(`x-cld-w-welkin-a${i}`, 14, y + 6, 128, 72, 9, `<rect x="14" y="${y + 6}" width="128" height="72" fill="#9cc4da"/>${i ? cum(54, y + 62, 0.66) + cum(104, y + 72, 0.72) : cum(78, y + 70, 1.12)}`)}
      ${pane(`x-cld-w-welkin-b${i}`, 178, y + 6, 128, 72, 9, `${back(`x-cld-w-welkin-s${i}`, 72, i ? [[0, '#e0876a'], [0.6, '#f3c48c'], [1, '#f8e4b8']] : [[0, '#2f78b8'], [1, '#a9d6ea']], y + 6)}${i ? `<circle cx="242" cy="${y + 72}" r="17" fill="#fbe6a4"/><path d="M178 ${y + 72}Q240 ${y + 62} 306 ${y + 70}V${y + 80}H178Z" fill="#8a7a78"/>` : `<path d="M178 ${y + 72}Q240 ${y + 62} 306 ${y + 70}V${y + 80}H178Z" fill="#7fb078"/>`}${birds(242, y + 32, 0.9)}`)}
      ${arrow(171, y + 42, 90, 16, '#e09d62', 9)}<g class="lb">${T(78, y + 96, a, 15, c, 'middle', 700)}${T(78, y + 111, '（くも）', 12.5)}${T(242, y + 96, b, 15, c, 'middle', 700)}${T(242, y + 111, '（そら）', 12.5)}</g>`).join('')}
    ${cap(256, '#46607a', 'くもの ことばが そらの ことばに', 15.5)}`);

  // ---------- 巻雲と 絹雲 ----------
  add('cld-w-kenun', '320 292', 'けんうんは 1964ねんから「絹雲」と かいたが、1988ねんに「巻雲」に もどった', `${back('x-cld-w-kenun-s', 248, [[0, '#3f88c4'], [0.6, '#a9d2e6'], [1, '#e4eedf']])}
    <path d="M-10 58Q60 52 120 26Q150 10 178 18M20 72Q90 66 150 38Q178 24 204 30M70 78Q140 70 196 44Q226 30 260 34M150 74Q210 66 262 46Q290 34 326 40" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M0 66Q70 60 130 34M50 74Q120 66 172 40M110 76Q170 68 224 44M200 72Q250 62 300 46" stroke="${WHITE}" stroke-width="2.200" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M0 214Q160 202 320 212V248H0Z" fill="#8fbf80"/>
    <path d="M10 216H298" stroke="${WHITE}" stroke-width="9" stroke-linecap="round"/><path d="M112 216H210" stroke="#e09d62" stroke-width="9"/><path d="M296 202L316 216L296 230Z" fill="${WHITE}"/>
    ${[['巻雲', '〜1964', 56], ['絹雲', '1964〜1988', 161], ['巻雲', '1988〜', 266]].map(([k, n, x], i) => `<path d="M${x} 176V210" stroke="${i === 1 ? '#b9743c' : '#5f7f98'}" stroke-width="7"/><path d="M${x - 43} 101H${x + 49}V184H${x - 43}Z" fill="#1f3c58" opacity=".18"/><rect x="${x - 47}" y="96" width="94" height="82" rx="9" fill="${i === 1 ? '#e09d62' : '#5f86a8'}"/><rect x="${x - 42}" y="101" width="84" height="72" rx="6" fill="${WHITE}"/><g class="lb">${T(x, 151, k, 38, i === 1 ? '#a0432c' : '#33618a')}</g><circle cx="${x}" cy="216" r="7" fill="${i === 1 ? '#a0532c' : '#33618a'}"/>${tag(x, 237, n, null, null, 12)}`).join('')}
    ${cap(248, '#46607a', '24ねん だけ「絹雲」だった', 16)}`);

  // ---------- にゅうどうぐも ----------
  add('cld-w-nyudo', '320 312', 'あたまが まるく もりあがった くもが、おおきな ひとが たって いるように みえるので にゅうどうぐも', `${back('x-cld-w-nyudo-s', 268, [[0, '#2f82c4'], [0.7, '#9fd0e8'], [1, '#dcecdc']])}
    ${[['#a9bfd4', 1.16, 4], ['#ffffff', 1, 0]].map(([c, k, d]) => `<path d="${[[112, 56, 38], [86, 104, 26], [138, 104, 28], [58, 132, 30], [112, 130, 36], [166, 134, 31], [36, 172, 28], [84, 172, 36], [138, 174, 36], [186, 174, 28], [24, 208, 24], [66, 206, 28], [112, 208, 30], [160, 206, 28], [200, 208, 22]].map(([x, y, r]) => { const q = Math.round(r * k); return `M${x + d - q} ${y + d}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0`; }).join('')}" fill="${c}"/>`).join('')}
    <path d="M60 150Q74 164 92 156M130 158Q148 166 164 152M44 188Q58 198 74 190M122 192Q138 200 154 192M92 90Q112 102 134 90" stroke="#bccfe0" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M84 40Q92 28 106 26" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="100" cy="58" r="3.600" fill="${INK}"/><circle cx="126" cy="58" r="3.600" fill="${INK}"/><path d="M106 70Q113 76 120 70" stroke="${INK}" stroke-width="2.800" stroke-linecap="round" fill="none"/><circle cx="90" cy="68" r="5" fill="#f0c4c4"/><circle cx="136" cy="68" r="5" fill="#f0c4c4"/>
    <path d="M0 212Q80 200 160 210T320 204V268H0Z" fill="#7fb87c"/><path d="M0 232Q160 220 320 230V268H0Z" fill="#6aa468"/>${tree(20, 224, 0.8)}${tree(296, 220, 0.9)}
    ${shadow(226, 260, 15)}${shadow(264, 260, 13)}${rear(226, 260, 1.7, { top: '#e8b04c', bottom: '#4f6f8c', hair: '#3f342c', arm: arms('M-6 -21.500L-13.500 -29M6 -21.500L8.600 -13.500', '#e8b04c', [[-14.6, -30], [8.9, -12.2]]) })}${rear(264, 260, 1.4, { top: '#d8705c', bottom: '#5a5a6c', long: true })}
    ${plate(252, 84, 118, ['ぼうずあたまの', 'おおおとこ？'], 14.5, '#33618a')}
    ${cap(268, '#3f6a5a', 'まるい あたまの おおきな ひとみたい', 14.5)}`);

  // ---------- 〇〇たろう ----------
  add('cld-w-taro', '320 300', 'にゅうどうぐもの ちほうの よびな。かんとうの ばんどうたろう、かんさいの たじまたろう、きゅうしゅうの ひこたろう', `${bg(256, '#e8dcc0')}
    ${[['ばんどうたろう', 'かんとう', '#4f94c8', '#7fb87c'], ['たじまたろう', 'かんさい', '#5fa8c0', '#9cb868'], ['ひこたろう', 'きゅうしゅう', '#5f8fd0', '#74b094']].map(([a, b, c, g], i) => { const x = 6 + i * 104, m = x + 50; return `<rect x="${x}" y="10" width="100" height="238" rx="12" fill="${WHITE}"/>${pane(`x-cld-w-taro-${i}`, x + 4, 14, 92, 172, 9, `<rect x="${x + 4}" y="14" width="92" height="172" fill="${c}"/><path d="M${x} 120H${x + 100}V190H${x}Z" fill="${WHITE}" opacity=".3"/>${nyu(m, 166, [0.92, 0.84, 0.88][i])}<g transform="translate(${m} ${[92, 100, 96][i]})"><circle cx="-8" cy="0" r="2.600" fill="${INK}"/><circle cx="8" cy="0" r="2.600" fill="${INK}"/><path d="M-4 7Q0 11 4 7" stroke="${INK}" stroke-width="2.200" stroke-linecap="round" fill="none"/><circle cx="-15" cy="7" r="3.600" fill="#f0c4c4"/><circle cx="15" cy="7" r="3.600" fill="#f0c4c4"/></g><path d="M${x} 164Q${m} ${[152, 160, 156][i]} ${x + 100} 164V190H${x}Z" fill="${g}"/>${tree(x + 18, 178, 0.55)}${tree(x + 84, 176, 0.5)}`)}<g class="lb">${T(m, 209, a, 13, '#33618a', 'middle', 700)}${T(m, 233, `（${b}）`, 12.5)}</g>`; }).join('')}
    ${cap(256, '#6a5a50', 'ちほうごとの「〇〇たろう」', 16)}`);

  // ---------- いわしぐも ----------
  add('cld-w-iwashi', '320 312', 'うろこのような いわしぐも。いわしが たくさん とれる しるしと いわれた', `${back('x-cld-w-iwashi-s', 160, [[0, '#4a90c8'], [1, '#cfe4e6']])}<g transform="scale(1 .62)">${puff(grid(13, 6, 4, 40, 25, 25, 6), 10, '#ffffff', '#a9c4dc')}</g>
    <path d="M0 150H320V268H0Z" fill="#5f98b8"/><path d="M0 150H320V164H0Z" fill="#8abdd0"/><path d="M0 214H320V268H0Z" fill="#4a7f9f"/>
    <path d="M196 118V160" stroke="#8a6449" stroke-width="4"/><path d="M198 102Q214 96 230 103T256 101V124Q242 129 228 124T198 126Z" fill="#c9583c"/><path d="M198 109Q214 103 230 110T256 108V116Q242 121 228 116T198 118Z" fill="${WHITE}"/><path d="M196 100V160" stroke="#8a6449" stroke-width="4" stroke-linecap="round"/>
    <path d="M136 134H176V160H136Z" fill="#fbf4e2"/><path d="M162 134H176V160H162Z" fill="#dccdae"/><path d="M131 128H181V136H131Z" fill="#4f7fa8"/><rect x="142" y="141" width="14" height="10" rx="2" fill="#7fb0c8"/>
    <path d="M100 156H262Q252 184 236 188H122Q108 182 100 156Z" fill="#f3ead8"/><path d="M103 164H259Q250 184 236 188H122Q110 182 103 164Z" fill="#3f6a8c"/>${fish(218, 154, 0.6, -14)}${fish(236, 155, 0.6, 12)}${fish(226, 150, 0.6, -4)}
    <path d="M88 188Q102 182 116 188T144 188T172 188T200 188T228 188T256 188T276 188V194H88Z" fill="#8abdd0"/>
    ${[[34, 212, 0.95], [88, 206, 0.9], [142, 210, 0.95], [198, 206, 0.9], [254, 210, 0.95], [300, 226, 0.85], [62, 232, 1], [118, 230, 0.95], [172, 233, 1], [228, 230, 0.95], [30, 254, 0.95], [92, 254, 1], [148, 256, 0.95], [204, 255, 1], [264, 252, 1]].map(([x, y, s], i) => fish(x, y, s, i % 3 * 3 - 3)).join('')}
    ${tag(74, 128, 'いわしぐも', null, null, 16, '#33618a')}
    ${cap(268, '#33566e', 'いわしぐもは たいりょうの しるし？', 15)}`);
})();
