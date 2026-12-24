// 説明図：そらとけしき その38（たいよう）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const back = (id, h, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  // したの おび
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  // しろい カード（なんぎょうか）
  const card = (cx, y, w, rows, c = WHITE) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${rows.length * 21 + 13}" rx="13" fill="${c}"/><g class="lb">${rows.map(([s, z = 14, k = INK], i) => T(cx, y + 23 + i * 21, s, z, k, 'middle', 700)).join('')}</g>`;
  // たいよう（ひょうめんは やわらかい すじ だけ）
  const flame = (x, y, r, c = '#f9b545', o = 0.6, n = 18) => `<path d="${Array.from({ length: n }, (_, i) => { const P = (a, d) => `${f1(x + d * Math.cos(a))} ${f1(y + d * Math.sin(a))}`, t = i * 2 * Math.PI / n, w = Math.PI / n, l = r * (i % 3 ? 1.17 : 1.25); return `${i ? 'L' : 'M'}${P(t - w, r * 1.03)}Q${P(t - w * 0.1, r * 1.05)} ${P(t + w * 0.5, l)}Q${P(t + w * 0.7, r * 1.08)} ${P(t + w, r * 1.03)}`; }).join('')}Z" fill="${c}" opacity="${o}"/>`;
  const sol = (id, x, y, r, g = 1) => `<defs><radialGradient id="${id}" cx=".36" cy=".32" r=".76"><stop offset="0" stop-color="#fff6bc"/><stop offset=".45" stop-color="#ffcf45"/><stop offset=".8" stop-color="#f99a30"/><stop offset="1" stop-color="#ee7429"/></radialGradient></defs>${g ? `<circle cx="${x}" cy="${y}" r="${f1(r * 1.34)}" fill="#f6b84a" opacity=".16"/>${flame(x, y, r)}` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/><g transform="translate(${x} ${y}) scale(${f1(r) / 100})" stroke-linecap="round" fill="none"><path d="M-66 -30Q-44 -48 -20 -36T26 -44M-78 12Q-50 -4 -22 8T34 0T78 8M-52 52Q-24 38 4 50T58 42" stroke="#fff3b8" stroke-width="13" opacity=".16"/><path d="M-34 -68Q-14 -78 8 -70M-6 26Q18 18 40 28M-26 78Q0 70 26 78M44 -26Q58 -30 72 -22" stroke="#ec7a26" stroke-width="8" opacity=".12"/></g>`;
  const stars = (w, h, n, c = '#fbf3d0') => { const a = [[], []]; for (let i = 0; i < n; i++) a[i % 3 ? 0 : 1].push([f1(4 + ((i + 1) * 0.75488 % 1) * (w - 8)), f1(4 + ((i + 1) * 0.56984 % 1) * (h - 8))]); return dots(a[0], 1, c) + dots(a[1], 1.7, c); };
  const NIGHT = [[0, '#1f2f56'], [1, '#46608c']];
  const rays = (x, y, a, b, n, c = '#fbe39a', w = 5) => `<path d="${Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n; return `M${f1(x + a * Math.cos(t))} ${f1(y + a * Math.sin(t))}L${f1(x + b * Math.cos(t))} ${f1(y + b * Math.sin(t))}`; }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  // こくてん
  const spot = (x, y, s, q = 1) => `<g transform="translate(${x} ${y}) scale(${f1(s * q * 100) / 100} ${s})"><path d="M-13 -2Q-14 -10 -5 -11Q4 -14 11 -7Q16 1 9 8Q1 13 -8 9Q-14 5 -13 -2Z" fill="#c4622a"/><path d="M-7 -1Q-7 -6 -1 -6Q6 -7 7 -1Q7 5 1 5Q-6 6 -7 -1Z" fill="#54281c"/></g>`;

  const ng = (x, y, r, w = 5) => `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${WHITE}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#cf4f42" stroke-width="${w}" stroke-linecap="round"/>`;
  const ok = (x, y, r, w = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${WHITE}" stroke-width="${w + 4}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3f9a72" stroke-width="${w}"/>`;
  const pan = (x, y, w, h, s) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const day = (id, x, r) => `${rays(x, r + 14, r + 7, r + 16, 12)}${sol(id, x, r + 14, r, 0)}`;
  const spots = (a, k = 0.6, c = '#fff0b0') => a.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * k)}" fill="${c}"/>`).join('');
  const DAY = [[0, '#8fc4e4'], [1, '#e9f1e6']], GREEN = '#4f7f6c', RED = '#a8483c';
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;

  // しろい たいよう・ちきゅう・いろの ならび
  const white = (id, x, y, r) => `<defs><radialGradient id="${id}"><stop offset=".5" stop-color="#ffffff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${f1(r * 1.8)}" fill="url(#${id})"/>${rays(x, y, r * 1.22, r * 1.5, 14, WHITE, f1(r * 0.12))}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff"/>`;
  const HUE = ['#d9503c', '#ee9a4a', '#f7d451', '#5fae72', '#4f94cc', '#8a78c4'];
  const SKY = [[0, '#6fb0de'], [1, '#dcebea']];

  // ---------- ためして みよう ----------
  add('tyo-p-look', '320 290', 'きの したで まるい こもれびを みる。かみの あなで うつして、かみを たかく すると まるが どう なるか ためす', `${back('x-tyo-p-look-s', 290, DAY)}${rays(180, 30, 21, 29, 12)}${sol('x-tyo-p-look-o', 180, 30, 16, 0)}<path d="M0 130Q90 108 180 122T320 114V290H0Z" fill="#a9c8a4"/><path d="M0 148Q160 134 320 146V290H0Z" fill="#d9c49a"/><path d="M0 148Q160 134 320 146V156Q160 144 0 158Z" fill="#8fbc7c"/>
    <path d="M36 78H56L62 178H28Z" fill="#8a6449"/><path d="M50 78H56L62 178H52Z" fill="#6f4e38"/><path d="M-12 70Q-20 34 12 30Q22 4 52 14Q84 6 92 36Q120 46 106 74Q100 98 74 92Q52 106 32 92Q-4 100 -12 70Z" fill="#5f9f7f"/><path d="M92 36Q120 46 106 74Q100 98 74 92Q52 106 32 92Q84 88 92 36Z" fill="#4a8468"/><path d="M8 52q10 -12 24 -8M52 30q14 -6 26 4M18 78q12 6 24 0" stroke="#8fc4a0" stroke-width="7" stroke-linecap="round" fill="none"/>${spots([[24, 58, 3], [60, 50, 3], [80, 68, 3], [46, 74, 3]], 1)}
    <ellipse cx="70" cy="212" rx="74" ry="26" fill="#8f8060" opacity=".65"/>${spots([[22, 206, 9], [46, 218, 10], [66, 200, 9], [38, 196, 8], [128, 212, 8], [70, 226, 9]], 0.62)}
    ${shadow(102, 218, 22)}${person(102, 218, 2.3, { top: '#4f8f9c', bottom: '#5a5648', long: true, mouth: 'M-1.500 -27.800Q0 -25 1.500 -27.800' })}
    <path d="M206 214Q236 204 270 212L282 226Q246 236 214 230Z" fill="#8f8060" opacity=".65"/><path d="M247 132H253L262 218H238Z" fill="#fbe39a" opacity=".8"/>${spots([[250, 219, 12]], 0.6)}${spots([[250, 219, 8]], 0.6, WHITE)}
    ${shadow(206, 228, 26)}${person(206, 228, 2.6, { top: '#d9724a', bottom: '#4f6f8c', arm: arms('M-6 -21L4 -19L11 -33M6 -21.500L13 -25L19 -34', '#d9724a', []) })}
    <path d="M226 128L274 122L284 138L234 146Z" fill="${WHITE}"/><path d="M234 146L284 138L285 142L235 150Z" fill="#cfd3cf"/><circle cx="252" cy="134" r="3.200" fill="${INK}"/><circle cx="236" cy="143" r="5.400" fill="#f3cfae"/><circle cx="256" cy="140" r="0" fill="#f3cfae"/>
    ${arrow(286, 76, 0, 34, '#e0803c', 11)}${tag(268, 58, 'たかく？', null, null, 14.5)}
    ${cap(246, GREEN, 'こもれびと あなで ためそう')}`);

  // ---------- ぜんぶ まざって しろ ----------
  add('tyo-white', '320 270', 'たいようの ひかりには いろいろな いろが まざって いて、めには しろく みえる', `${back('x-tyo-white-s', 270, NIGHT)}${stars(320, 226, 46)}
    ${HUE.map((c, i) => `<path d="M64 112C110 ${f1(42 + i * 28)} 190 ${f1(42 + i * 28)} 250 146" stroke="${c}" stroke-width="13" fill="none"/>`).join('')}
    ${white('x-tyo-white-o', 64, 112, 44)}
    <path d="M226 162Q230 128 268 124Q306 128 310 162Z" fill="none"/><path d="M216 156Q264 110 312 156Q264 198 216 156Z" fill="${WHITE}"/><circle cx="262" cy="155" r="19" fill="#8a6449"/><circle cx="262" cy="155" r="10" fill="${INK}"/><circle cx="256" cy="148" r="4.500" fill="${WHITE}"/><path d="M212 154Q264 104 316 154" stroke="#f3cfae" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M220 122Q262 92 308 120" stroke="#5a4334" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="276" cy="92" r="4" fill="${WHITE}"/><circle cx="268" cy="80" r="6" fill="${WHITE}"/><path d="M216 66Q196 62 204 44Q204 24 226 24Q240 6 262 14Q288 6 296 26Q316 32 308 52Q302 70 282 66Q268 78 250 70Q232 78 216 66Z" fill="#6f8fb8"/><circle cx="257" cy="43" r="25" fill="${WHITE}" opacity=".35"/><circle cx="257" cy="43" r="18" fill="${WHITE}"/>
    ${cap(226, '#33456c', 'ぜんぶの いろが まざって しろ')}`);

  // ---------- うちゅうひこうし ----------
  add('tyo-astronaut', '320 280', 'うちゅうひこうしには、たいようが しろく みえる', `${back('x-tyo-astronaut-s', 280, [[0, '#0f1a34'], [1, '#26395f']])}${stars(320, 236, 80)}${white('x-tyo-astronaut-o', 74, 70, 34)}
    <circle cx="276" cy="300" r="128" fill="#8fc4e8" opacity=".25"/><circle cx="276" cy="300" r="120" fill="#4f94cc"/><path d="M196 230Q216 200 250 196Q262 208 246 222Q250 238 222 240ZM276 190Q306 184 330 196V236Q300 238 290 218Q270 210 276 190Z" fill="#7fb878"/><path d="M188 224q20 -10 38 -4M236 206q26 -10 48 2M266 230q20 -8 44 0" stroke="${WHITE}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>
    <g transform="translate(196 112) rotate(-14)"><rect x="-35" y="-22" width="70" height="70" rx="14" fill="#9fb0bc"/><path d="M-20 60L-26 96M18 60L30 90" stroke="#dfe6ea" stroke-width="22" stroke-linecap="round"/><path d="M-32 102h16M24 98l14 -8" stroke="#8a9aa8" stroke-width="13" stroke-linecap="round"/><path d="M-28 6L-58 -14M28 6L54 26" stroke="#eef2f2" stroke-width="19" stroke-linecap="round"/><circle cx="-63" cy="-18" r="9.500" fill="#5f7f9c"/><circle cx="59" cy="30" r="9.500" fill="#5f7f9c"/><path d="M-28 -2Q0 -14 28 -2L30 56Q0 72 -30 56Z" fill="${WHITE}"/><path d="M14 -8Q26 -6 28 -2L30 56Q22 62 10 64Q20 30 14 -8Z" fill="#d3dce0"/><rect x="-16" y="18" width="32" height="20" rx="5" fill="#b9c8d2"/><path d="M-9 28h0M0 28h0M9 28h0" stroke="#d9724a" stroke-width="6" stroke-linecap="round"/>
      <circle cy="-34" r="34" fill="${WHITE}"/><path d="M20 -61A34 34 0 0 1 0 0Q30 -20 20 -61Z" fill="#d3dce0"/><circle cx="-3" cy="-34" r="25" fill="#33507c"/><circle cx="-3" cy="-32" r="19" fill="#f3cfae"/><path d="M-22 -34Q-20 -53 -3 -53T16 -34Q6 -44 -3 -43T-22 -34Z" fill="#5a4334"/><circle cx="-11" cy="-31" r="2.300" fill="${INK}"/><circle cx="4" cy="-31" r="2.300" fill="${INK}"/><circle cx="-16" cy="-25" r="3.400" fill="#e3aab2"/><circle cx="9" cy="-25" r="3.400" fill="#e3aab2"/><path d="M-8 -23Q-3.500 -19 1 -23" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M-24 -42Q-20 -54 -10 -57" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/></g>
    ${cap(236, '#33456c', 'うちゅうから みると しろ')}`);

  // ---------- いちばん つよい いろ ----------
  add('tyo-peak', '320 290', 'たいようの ひかりは あおみどりの あたりが いちばん つよいが、あかから むらさきまで ぜんぶ つよい', `${back('x-tyo-peak-s', 290, NIGHT)}${stars(320, 60, 16)}
    ${[['#8a78c4', '#a99ada', 112], ['#4f94cc', '#7fb8e4', 138], ['#3fa8a0', '#74d0c4', 152], ['#5fae72', '#8fd09a', 146], ['#f0c840', '#fbe48a', 130], ['#ee9a4a', '#fbc27e', 116], ['#d9503c', '#f0846c', 98]].map(([c, l, h], i) => `<g transform="translate(${28 + i * 38} 0)"><path d="M0 206V${206 - h}Q0 ${196 - h} 16 ${196 - h}T32 ${206 - h}V206Z" fill="${c}"/><path d="M4 206V${206 - h}Q4 ${201 - h} 13 ${201 - h}V206Z" fill="${l}" opacity=".8"/></g>`).join('')}
    <path d="M18 208H302" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${tag(120, 22, 'いちばん つよい', 120, 48, 14.5)}${tag(50, 228, 'むらさき', null, null, 13.5)}${tag(272, 228, 'あか', null, null, 13.5)}
    ${cap(246, '#33456c', 'どの いろも つよい ＝ しろ')}`);

  // ---------- あおが ちらばる ----------
  const scat = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0q5 -8 10 0t10 0t10 0" stroke="#2f78c0" stroke-width="4.600" stroke-linecap="round" fill="none"/><path d="M41 0L31 -6.500V6.500Z" fill="#2f78c0"/></g>`;
  add('tyo-air', '320 290', 'くうきが あおい ひかりを ちらすので、たいようは すこし きいろっぽく、そらは あおく みえる', `${back('x-tyo-air-s', 290, [[0, '#4f9cd8'], [0.75, '#b5daee']])}
    <path d="M58 60L240 172L250 156Z" fill="#fff0a8" opacity=".6"/><circle cx="54" cy="52" r="50" fill="#fff6c8" opacity=".35"/>${rays(54, 52, 43, 53, 14, '#fff3b8', 5)}<defs><radialGradient id="x-tyo-air-o" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#fff3ae"/><stop offset="1" stop-color="#fbdc6e"/></radialGradient></defs><circle cx="54" cy="52" r="35" fill="url(#x-tyo-air-o)"/>
    ${[[104, 88], [146, 114], [190, 141]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="3" fill="#2f78c0"/>`).join('')}${scat(110, 82, -58)}${scat(100, 96, 112)}${scat(154, 108, -74)}${scat(142, 122, 98)}${scat(198, 134, -48)}${scat(186, 149, 122)}
    ${dots([[200, 40], [240, 66], [290, 40], [286, 100], [120, 30], [30, 130], [70, 160], [250, 26]], 2.6, '#8fc4ec')}
    <path d="M0 214Q80 196 160 206T320 200V290H0Z" fill="#8fbc7c"/>${tree(24, 226, 1.6)}${shadow(262, 236, 26)}${person(262, 236, 2.5, { top: '#d9724a', bottom: '#4f6f8c' })}
    ${tag(112, 192, 'あおが ちらばる', null, null, 14)}
    ${cap(246, '#3f6f98', 'あおが ちって すこし きいろっぽい', 14)}`);

  // ---------- ゆうがた ----------
  add('tyo-sunset', '320 280', 'ゆうがたは ひかりが くうきの なかを ながく とおるので、あかい ひかりが おおく とどく', `${back('x-tyo-sunset-s', 280, [[0, '#6f6f9c'], [0.35, '#d98a7c'], [0.68, '#f6b070']])}<path d="M20 40Q70 28 120 38T230 32M150 62Q200 52 270 62" stroke="#f6c4a0" stroke-width="9" stroke-linecap="round" fill="none" opacity=".6"/>
    
    <path d="M0 172H320V280H0Z" fill="#7a6a94"/><path d="M0 172H320V178H0Z" fill="#a98aa4"/><path d="M12 184H82L74 191H20ZM22 196H70L64 202H28Z" fill="#f09a70" opacity=".8"/><path d="M110 196h26M160 208h20M96 214h16M196 190h18" stroke="#a090b0" stroke-width="4" stroke-linecap="round"/>
    <path d="M198 236Q222 200 262 198T320 192V280H190Z" fill="#8a7458"/><path d="M198 236Q222 200 262 198T320 192V200Q290 204 264 206Q230 210 210 236Z" fill="#a8946c"/>
    <path d="M46 150L254 141V148L46 172Z" fill="#e2503a"/><path d="M46 142L210 139L254 141L46 154Z" fill="#f2a04a"/><path d="M46 134L156 135L172 139L46 147Z" fill="#f6dc6a"/><path d="M46 126L122 130L134 135L46 141Z" fill="#6fa8dc"/><svg x="0" y="0" width="320" height="172"><circle cx="46" cy="166" r="62" fill="#f8a860" opacity=".35"/><circle cx="46" cy="166" r="48" fill="#f58a50" opacity=".45"/><circle cx="46" cy="166" r="34" fill="#e2503a"/><path d="M14 156A34 34 0 0 1 52 132.500Q26 138 14 156Z" fill="#f6886a"/></svg>
    ${[[98, 124, -64], [122, 128, -40]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(.8)"><path d="M0 0q5 -8 10 0t10 0" stroke="#5f9ad8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M31 0L21 -6.500V6.500Z" fill="#5f9ad8"/></g>`).join('')}
    ${shadow(280, 212, 22)}${person(280, 212, 2.2, { top: '#4f7f8c', bottom: '#4a4a5c', long: true })}
    <path d="M70 88H252" stroke="${WHITE}" stroke-width="3.600"/><path d="M60 88L73 81V95ZM262 88L249 81V95Z" fill="${WHITE}"/>${tag(164, 88, 'ながい みち', null, null, 14.5)}
    ${cap(236, '#7a3f44', 'ながく とおると あかが のこる')}`);

  // ---------- きいろ わいせい ----------
  add('tyo-dwarf', '320 270', 'ほしの なかま わけでは「きいろ わいせい」という なまえ。みえる いろとは べつ', `${back('x-tyo-dwarf-s', 270, NIGHT)}${stars(320, 226, 60)}
    <path d="M78 24V58" stroke="#d9b98a" stroke-width="0"/><g transform="rotate(-3 82 108)"><path d="M26 60H132L154 108L132 156H26Q14 156 14 144V72Q14 60 26 60Z" fill="#c99a4a"/><path d="M26 55H132L154 103L132 151H26Q14 151 14 139V67Q14 55 26 55Z" fill="#fbdc7a"/><circle cx="137" cy="103" r="6.500" fill="#33456c"/><path d="M137 103Q160 96 154 70T170 34" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="22" y="66" width="102" height="74" rx="8" fill="${WHITE}"/><g class="lb">${T(73, 92, 'なかま わけの', 13, INK, 'middle', 700)}${T(73, 122, 'きいろ わいせい', 13, '#a8702a', 'middle', 700)}</g></g>
    <circle cx="180" cy="108" r="17" fill="#c9503a"/><path d="M171 103H189M171 113H189M186 97L174 119" stroke="${WHITE}" stroke-width="3.600" stroke-linecap="round"/>
    ${white('x-tyo-dwarf-o', 260, 104, 36)}${tag(260, 184, 'みえる いろ', 260, 122, 14.5)}
    ${cap(226, '#33456c', 'なまえと いろは べつの はなし')}`);

  // ---------- なんいろ？ ----------
  add('tyo-survey', '320 300', '100かこく 1まん2015にんに きくと、きいろ 45.6パーセント、あか 20.0パーセント、オレンジ 12.1パーセント', `${back('x-tyo-survey-s', 300, [[0, '#d6e6ec'], [1, '#f0ece0']])}<circle cx="160" cy="150" r="118" fill="${WHITE}" opacity=".5"/><path d="M42 150H278M160 32Q90 150 160 268M160 32Q230 150 160 268M58 92H262M58 208H262" stroke="#c4dae2" stroke-width="3" fill="none" opacity=".7"/>
    ${[[78, 'きいろ', '45.6％', 45.6, '#f3c63c', '#fbe08a', '#dba326'], [128, 'あか', '20.0％', 20, '#d9503c', '#ee8a76', '#b43f30'], [178, 'オレンジ', '12.1％', 12.1, '#ee8f3c', '#fbbd80', '#cf7228']].map(([y, a, b, v, c, l, d]) => `${rays(28, y, 15, 20, 10, c, 3.4)}<circle cx="28" cy="${y}" r="11.500" fill="${c}"/><path d="M20 ${y - 2}A8 8 0 0 1 28 ${y - 8}" stroke="${l}" stroke-width="3" stroke-linecap="round" fill="none"/><g class="lb">${T(82, y + 5, a, 14, INK, 'middle', 700)}</g><rect x="116" y="${y - 15}" width="${f1(v * 3)}" height="30" rx="5" fill="${c}"/><rect x="116" y="${y - 15}" width="${f1(v * 3)}" height="8" rx="4" fill="${l}"/><rect x="116" y="${y + 10}" width="${f1(v * 3)}" height="5" rx="2.500" fill="${d}"/><g class="lb">${T(124 + v * 3, y + 6, b, 16, INK, 'start', 700)}</g>`).join('')}<path d="M115 54V202" stroke="#8a9aa8" stroke-width="3" stroke-linecap="round"/>
    ${tag(160, 26, '100かこくの 1まん2015にん', null, null, 14)}${tag(160, 228, 'にほんでは オレンジが おおい', null, null, 13.5)}
    ${cap(256, '#4f6f8c', 'せかいでは きいろが いちばん')}`);

  // ---------- こどもの え ----------
  const cray = (x, y, r, c, w = 5) => `<path d="M${x - r * 0.8} ${y - r * 0.4}L${x - r * 0.2} ${y - r * 0.9}L${x - r * 0.9} ${y + r * 0.2}L${x + r * 0.5} ${y - r * 0.8}L${x - r * 0.7} ${y + r * 0.6}L${x + r * 0.85} ${y - r * 0.3}L${x - r * 0.3} ${y + r * 0.9}L${x + r * 0.9} ${y + r * 0.2}L${x + r * 0.3} ${y + r * 0.9}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>${rays(x, y, r + 7, r + 16, 9, c, w)}`;
  const crayon = (x, y, a, c, d) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-26" y="-6.500" width="42" height="13" rx="2" fill="${c}"/><rect x="-26" y="1" width="42" height="5.500" rx="2" fill="${d}"/><path d="M16 -5L27 -2V2L16 5Z" fill="${c}"/><rect x="-16" y="-6.500" width="20" height="13" fill="${WHITE}" opacity=".6"/></g>`;
  const pict = (x, rot, art) => `<g transform="translate(${x} 74) rotate(${rot})"><rect x="-66" y="-60" width="138" height="128" fill="${INK}" opacity=".13"/><rect x="-70" y="-64" width="138" height="128" fill="${WHITE}"/><path d="M-62 48Q-30 40 0 47T60 44" stroke="#7fb26a" stroke-width="8" stroke-linecap="round" fill="none"/>${art}<rect x="-16" y="-72" width="32" height="14" fill="#e9d48a" opacity=".85"/></g>`;
  add('tyo-kids', '320 280', 'スペインの こどもは 83.5パーセントが きいろで かいた。にほんの こどもは あかや オレンジが おおい', `${bg(280, '#dfe8dc')}<path d="M0 206H320V280H0Z" fill="#d0a878"/><path d="M0 202H320V209H0Z" fill="#e6c79c"/>
    ${pict(82, -2, `${cray(-1, -8, 23, '#f2c230')}<path d="M36 44V24M30 20q6 -8 12 0q8 4 0 10q-6 6 -12 0q-8 -6 0 -10" stroke="#d97f86" stroke-width="4" stroke-linecap="round" fill="none"/>`)}
    ${pict(238, 2, `${cray(-34, -8, 17, '#d9503c', 4.5)}${cray(32, -8, 17, '#ee8a34', 4.5)}`)}
    ${crayon(82, 222, -8, '#f2c230', '#d6a424')}${crayon(210, 222, 8, '#d9503c', '#b43f30')}${crayon(270, 222, -10, '#ee8a34', '#cf7024')}
    ${card(82, 146, 126, [['スペイン', 13], ['きいろ 83.5％', 14.5, '#a8702a']])}${card(238, 146, 126, [['にほん', 13], ['あか・オレンジ', 14.5, '#b8432e']])}
    ${cap(236, GREEN, 'こどもの えでも ちがう')}`);

  // ---------- ひのまる ----------
  add('tyo-flag', '320 290', 'にほんの ひのまるが「たいようは あか」という おもいこみを つくった という かんがえ', `${back('x-tyo-flag-s', 290, [[0, '#8fc0de'], [1, '#e3eee6']])}${cloud(120, 176, 1.2)}<path d="M0 214Q90 196 170 208T320 202V290H0Z" fill="#8fbc7c"/>${tree(150, 220, 1.2)}
    <path d="M18 22H26V236H18Z" fill="#b8c4ca"/><path d="M23 22H26V236H23Z" fill="#8f9ea8"/><circle cx="22" cy="18" r="7" fill="#e0b040"/>
    <path d="M26 32Q58 22 90 32T158 32V120Q124 130 90 120T26 120Z" fill="${WHITE}"/><path d="M58 27.500Q74 27 90 32T122 36V124.500Q106 125 90 120T58 115.500Z" fill="#dfe6e6" opacity=".45"/><circle cx="92" cy="76.500" r="26.500" fill="#c8342e"/>
    ${shadow(230, 238, 26)}${person(230, 238, 2.6, { top: '#e0a040', bottom: '#4f6f8c', long: true })}
    <circle cx="238" cy="124" r="4" fill="${WHITE}"/><circle cx="242" cy="113" r="6" fill="${WHITE}"/><rect x="174" y="14" width="138" height="90" rx="28" fill="${WHITE}"/>${rays(243, 42, 18, 24, 12, '#d9503c', 3.6)}<circle cx="243" cy="42" r="14" fill="#d9503c"/><path d="M233 39Q236 32 243 31" stroke="#f0846c" stroke-width="3" stroke-linecap="round" fill="none"/><g class="lb">${T(243, 90, 'たいよう＝あか？', 14.5, INK, 'middle', 700)}</g>
    ${tag(92, 146, 'ひのまるの えいきょう', null, null, 13)}
    ${cap(246, '#7a4a42', 'はたが いろの イメージを つくる？')}`);
})();
