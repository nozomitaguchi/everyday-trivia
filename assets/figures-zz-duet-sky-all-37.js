// 説明図：そらとけしき その37（たいよう）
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

  // ---------- しゃしんで くらべる ----------
  const photo = (id, x, rot, art) => `<g transform="translate(${x} 104) rotate(${rot})"><rect x="-64" y="-72" width="134" height="152" rx="4" fill="${INK}" opacity=".16"/><rect x="-68" y="-76" width="134" height="152" rx="4" fill="${WHITE}"/><rect x="-60" y="-68" width="118" height="118" fill="#22335c"/>${sol(id, -1, -9, 48, 0)}${art}</g>`;
  add('tyo-look-spots', '320 280', 'たいようは みないで、たいようの しゃしんで こくてんを さがし、1しゅうかん あとと くらべる', `${bg(280, '#c99a6a')}<path d="M0 46H320M0 98H320M0 150H320M0 202H320" stroke="#b5855a" stroke-width="3"/><path d="M20 22h60M200 74h70M30 126h40M240 178h50M90 224h70" stroke="#d9b084" stroke-width="4" stroke-linecap="round"/>
    ${photo('x-tyo-look-spots-a', 82, -2, `${spot(-24, -16, 0.7, 0.8)}${spot(-13, -10, 0.35)}`)}${photo('x-tyo-look-spots-b', 240, 2, `${spot(24, -16, 0.7, 0.8)}${spot(34, -9, 0.35, 0.8)}`)}
    <g transform="translate(60 88)"><path d="M18 20L44 62" stroke="#7a4a42" stroke-width="10" stroke-linecap="round"/><circle r="26" fill="#eaf6fa" opacity=".1"/><circle r="26" fill="none" stroke="#5f7f9c" stroke-width="6"/><path d="M-15 -8Q-10 -17 0 -18" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none"/></g>
    ${arrow(170, 204, 90, 26, WHITE, 11)}
    ${tag(78, 204, 'きょう', null, null, 14.5)}${tag(244, 204, '1しゅうかん あと', null, null, 14.5)}
    ${cap(236, GREEN, 'しゃしんで しみの ばしょを くらべる', 13.5)}`);

  // ---------- みないで うつす ----------
  add('tyo-p-safe', '320 290', 'ピンホールは たいようを ちょくせつ みないので あんぜん', `${back('x-tyo-p-safe-s', 290, DAY)}${day('x-tyo-p-safe-o', 48, 28)}${cloud(150, 30, 1)}${cloud(196, 54, 0.8)}<path d="M0 124Q90 100 180 116T320 110V200H0Z" fill="#a9c8a4"/>${tree(24, 142, 1.5)}${tree(294, 132, 1.3)}<path d="M0 140Q160 126 320 138V290H0Z" fill="#e2cfa4"/><path d="M0 140Q160 126 320 138V148Q160 136 0 150Z" fill="#8fbc7c"/>
    <path d="M146 212Q190 200 236 212L262 228Q218 240 176 232Z" fill="#8f8468" opacity=".55"/><path d="M60 58L176 130L180 126Z" fill="#fbdc6a" opacity=".7"/><path d="M176 130L181 127L244 219L222 222Z" fill="#fbe39a" opacity=".85"/>${spots([[233, 221, 13]], 0.6)}${spots([[233, 221, 9]], 0.6, WHITE)}
    ${shadow(116, 230, 34)}${person(116, 230, 2.9, { top: '#d9724a', bottom: '#4f6f8c', arm: arms('M-6 -21L4 -18L13 -29M6 -21.500L14 -24L20 -31', '#d9724a', []) })}
    <path d="M144 124L200 114L212 138L156 150Z" fill="${WHITE}"/><path d="M156 150L212 138L213 142L157 154Z" fill="#cfd3cf"/><circle cx="178" cy="131" r="3.600" fill="${INK}"/><circle cx="155" cy="146" r="6" fill="#f3cfae"/><circle cx="174" cy="146" r="6" fill="#f3cfae"/>
    ${ok(276, 178, 17, 7)}
    ${cap(246, GREEN, 'みないで うつすから あんぜん')}`);

  // ---------- あなを のぞかない ----------
  add('tyo-p-dontlook', '320 280', 'あなを とおして たいようを のぞいては いけない', `${back('x-tyo-p-dontlook-s', 280, [[0, '#7fb8dc'], [1, '#e6f0ea']])}${rays(56, 74, 50, 64, 14)}${sol('x-tyo-p-dontlook-o', 56, 74, 40, 0)}<path d="M0 196Q90 172 180 190T320 180V280H0Z" fill="#8fbc7c"/>${tree(36, 214, 1.4)}
    <path d="M92 58L154 118L238 124L154 124L70 112Z" fill="#fbd04e" opacity=".55"/>
    <path d="M206 236Q208 184 246 178Q292 180 300 236Z" fill="#4f8f9c"/><path d="M238 168H266V188Q252 196 238 188Z" fill="#e3b48f"/>
    <path d="M208 122Q196 134 200 140Q204 143 209 142Q210 176 248 176Q290 174 292 128Q290 84 250 82Q210 84 208 122Z" fill="#f3cfae"/><path d="M212 102Q206 78 238 70Q286 62 300 104Q304 138 288 152Q276 146 274 128Q262 116 256 102Q232 108 212 102Z" fill="#5a4334"/><ellipse cx="274" cy="132" rx="8" ry="11" fill="#f3cfae"/><path d="M272 128q5 3 1 8" stroke="#d9a884" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="222" cy="124" r="4" fill="${INK}"/><path d="M215 113Q222 108 229 112" stroke="#5a4334" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="234" cy="144" r="8" fill="#e3aab2" opacity=".7"/><path d="M212 154Q218 155 223 152" stroke="${INK}" stroke-width="2.400" stroke-linecap="round" fill="none"/>
    <path d="M148 78L172 70V172L148 180Z" fill="#d9b98a"/><path d="M172 70L177 72V174L172 172Z" fill="#b8956a"/><ellipse cx="160" cy="124" rx="4" ry="6.500" fill="${INK}"/>
    <path d="M232 226Q196 222 174 168" stroke="#5f9fac" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M160 158Q164 150 178 152Q190 158 184 172Q172 180 162 172Z" fill="#f3cfae"/><path d="M161 164H172" stroke="#d9a884" stroke-width="1.800" stroke-linecap="round"/>
    ${ng(126, 118, 26, 11)}
    ${cap(236, RED, 'あなを のぞかない', 15.5)}`);

  // ---------- まっすぐ すすむ ----------
  add('tyo-p-straight', '320 270', 'たいようの うえと したから きた ひかりは まっすぐ すすみ、あなで いれかわって さかさまに うつる', `${back('x-tyo-p-straight-s', 270, [[0, '#33507c'], [1, '#6f8fb0']])}<rect y="196" width="320" height="30" fill="#54708f"/>
    <circle cx="54" cy="104" r="66" fill="#f8c95c" opacity=".2"/><defs><linearGradient id="x-tyo-p-straight-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee7440"/><stop offset=".5" stop-color="#ffd95e"/><stop offset="1" stop-color="#6fb2e0"/></linearGradient></defs><circle cx="54" cy="104" r="46" fill="url(#x-tyo-p-straight-g)"/>
    <path d="M54 58L160 106L282 161.200M54 150L160 106L282 55.400" stroke="${WHITE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".25"/>
    <path d="M150 28H164V101H150ZM150 111H164V196H150Z" fill="#8a6449"/><path d="M164 28H172V103H164ZM164 109H172V196H164Z" fill="#6b4a34"/><path d="M138 196H184V204H138Z" fill="#6b4a34"/>
    <path d="M280 28L292 22V188L280 196Z" fill="${WHITE}"/><path d="M292 22L298 26V190L292 188Z" fill="#cfd8dc"/>
    <ellipse cx="286" cy="108" rx="5" ry="53" fill="url(#x-tyo-p-straight-h)"/><defs><linearGradient id="x-tyo-p-straight-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb2e0"/><stop offset=".5" stop-color="#ffd95e"/><stop offset="1" stop-color="#ee7440"/></linearGradient></defs>
    <path d="M54 58L158 106L284 161.200" stroke="#f08a5c" stroke-width="3.600" stroke-linecap="round" fill="none"/><path d="M54 150L158 106L284 55.400" stroke="#9fd0f0" stroke-width="3.600" stroke-linecap="round" fill="none"/>
    <path transform="translate(118 87.500) rotate(114.800)" d="M0 -8L7 5H-7Z" fill="#f08a5c"/><path transform="translate(228 136.700) rotate(113.700)" d="M0 -8L7 5H-7Z" fill="#f08a5c"/><path transform="translate(118 122.900) rotate(67)" d="M0 -8L7 5H-7Z" fill="#9fd0f0"/><path transform="translate(228 77.900) rotate(68)" d="M0 -8L7 5H-7Z" fill="#9fd0f0"/>
    <circle cx="54" cy="58" r="7" fill="#d9503c" stroke="${WHITE}" stroke-width="2"/><circle cx="54" cy="150" r="7" fill="#3f7fb8" stroke="${WHITE}" stroke-width="2"/><circle cx="285" cy="161" r="7" fill="#d9503c" stroke="${WHITE}" stroke-width="2"/><circle cx="285" cy="55" r="7" fill="#3f7fb8" stroke="${WHITE}" stroke-width="2"/>
    ${tag(54, 32, 'うえ', null, null, 13)}${tag(54, 178, 'した', null, null, 13)}${tag(208, 178, 'あな', 162, 106, 14)}${tag(262, 208, 'かみ', 286, 180, 14)}
    ${cap(226, '#33456c', 'ひかりは まっすぐ すすむ')}`);

  // ---------- どの あなでも まる ----------
  const hole = [['M0 -11L12 9H-12Z', 58], ['M-10 -10H10V10H-10Z', 160], ['M-11 0A11 11 0 1 1 11 0A11 11 0 1 1 -11 0Z', 262]];
  add('tyo-p-round', '320 280', 'あなが さんかくでも しかくでも、はなれた ところには まるい たいようが うつる', `${back('x-tyo-p-round-s', 280, [[0, '#a9d0e6'], [1, '#eef2e4']])}<path d="M0 142H320V280H0Z" fill="#d9c49a"/><path d="M0 142H320V150H0Z" fill="#8fbc7c"/><path d="M14 224h18M104 230h12M210 228h14M296 222h14M108 160h10M206 160h12" stroke="#c3ab7c" stroke-width="4" stroke-linecap="round"/>
    ${hole.map(([d, x]) => `<path d="M${x - 46} 178Q${x} 166 ${x + 46} 178L${x + 40} 204Q${x} 214 ${x - 40} 204Z" fill="#7f7458" opacity=".7"/>`).join('')}
    ${hole.map(([d, x]) => `<path d="M${x - 7} 84H${x + 7}L${x + 21} 190H${x - 21}Z" fill="#fbe39a" opacity=".55"/><path d="M${x - 40} 46H${x + 40}L${x + 46} 106H${x - 46}Z" fill="${WHITE}"/><path d="M${x - 46} 106H${x + 46}V111H${x - 46}Z" fill="#c9d0d0"/><path transform="translate(${x} 78) scale(1.350)" d="${d}" fill="#f2b838"/><path transform="translate(${x} 78) scale(1.350)" d="${d}" fill="none" stroke="#b8894a" stroke-width="1.600" stroke-linejoin="round"/><ellipse cx="${x}" cy="190" rx="22" ry="14" fill="#ffe9a0"/><ellipse cx="${x}" cy="190" rx="17" ry="10.500" fill="${WHITE}"/>`).join('')}
    ${tag(160, 24, 'あなの かたち', null, null, 14)}${tag(160, 222, 'うつる かたち', null, null, 14)}
    ${cap(236, GREEN, 'どの あなでも まるが うつる')}`);

  // ---------- はなすほど おおきい ----------
  add('tyo-p-size', '320 300', 'かみを はなすほど まるが おおきい。1メートルで ちょっけい やく 9ミリ、2メートルで やく 1.9センチ', `${back('x-tyo-p-size-s', 300, [[0, '#4a6590'], [1, '#8fa9c0']])}
    <path d="M78 -10H86L84 38H80Z" fill="#fbe39a" opacity=".8"/><path d="M80 38H84L102 142H62Z" fill="#fbe39a" opacity=".6"/><path d="M71 142H93L118 232H46Z" fill="#fbe39a" opacity=".4"/>
    <path d="M22 32H142L150 44H14Z" fill="#e2c090"/><path d="M14 44H150V49H14Z" fill="#b8925f"/><ellipse cx="82" cy="38" rx="5" ry="2.600" fill="${INK}"/>
    <path d="M28 130H136L146 152H18Z" fill="${WHITE}" opacity=".94"/><path d="M18 152H146V156H18Z" fill="#c3ccd2"/><ellipse cx="82" cy="141" rx="13" ry="5.500" fill="#f8c23c"/>
    <path d="M22 216H142L154 244H10Z" fill="${WHITE}"/><path d="M10 244H154V249H10Z" fill="#c3ccd2"/><ellipse cx="82" cy="230" rx="27" ry="10" fill="#f8c23c"/>
    ${tag(222, 78, 'きょりの 108ぶんの 1', null, null, 13)}
    <path d="M150 141H172M156 230H172" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="3 5" stroke-linecap="round"/>
    ${[[141, '1メートル', 'やく 9ミリ'], [226, '2メートル', 'やく 1.9センチ']].map(([y, a, b]) => `<rect x="176" y="${y - 27}" width="134" height="54" rx="13" fill="${WHITE}"/><path d="M176 ${y - 2}V${y - 14}A13 13 0 0 1 189 ${y - 27}H297A13 13 0 0 1 310 ${y - 14}V${y - 2}Z" fill="#4f7fa8"/><g class="lb">${T(243, y - 9, a, 14, WHITE, 'middle', 700)}${T(243, y + 18, b, 15, INK, 'middle', 700)}</g>`).join('')}
    ${cap(256, '#33456c', 'はなすほど おおきく うつる')}`);

  // ---------- あなが おおいと たいようも たくさん ----------
  const gnd = `<rect width="105" height="220" fill="#b9d8e4"/><path d="M0 104H105V220H0Z" fill="#d9c49a"/>`;
  const many = (x0, y0, nx, ny, dx, dy, r) => spots(Array.from({ length: nx * ny }, (_, i) => [x0 + (i % nx) * dx + (Math.floor(i / nx) % 2) * dx / 2, y0 + Math.floor(i / nx) * dy, r]), 0.62);
  add('tyo-p-colander', '320 264', 'ざるや むぎわらぼうし、くんだ ゆびの すきまで、たいようが たくさん うつる', `${bg(264, WHITE)}
    ${pan(0, 0, 105, 220, `${gnd}<path d="M6 154Q52 122 99 154Q90 184 52 186Q14 184 6 154Z" fill="#7f7458" opacity=".75"/>${many(26, 146, 5, 4, 12, 9, 4)}
      <path d="M8 44Q12 96 52 96T97 44Z" fill="#c3d0d8"/><path d="M52 96Q92 96 97 44H76Q76 84 52 96Z" fill="#9fb0bc"/><ellipse cx="52" cy="44" rx="46" ry="12" fill="#dfe8ec"/><ellipse cx="52" cy="46" rx="39" ry="8" fill="#a9bac4"/><path d="M8 42Q-2 42 2 52L10 54M97 42Q107 42 103 52L95 54" stroke="#9fb0bc" stroke-width="5" fill="none" stroke-linecap="round"/>${dots([[24, 64], [36, 68], [50, 70], [64, 68], [78, 64], [30, 76], [43, 80], [57, 80], [71, 76], [40, 88], [52, 90], [64, 88]], 2.4, '#5f7482')}`)}
    ${pan(107, 0, 106, 220, `${gnd}<path d="M4 156Q52 124 102 156Q94 186 53 188Q12 186 4 156Z" fill="#7f7458" opacity=".75"/>${many(20, 150, 6, 4, 11.5, 8.5, 3.4)}
      <ellipse cx="53" cy="74" rx="50" ry="17" fill="#e6c46e"/><path d="M53 91Q100 90 103 74Q100 66 84 62L82 74Q70 84 53 84Z" fill="#c9a24e"/><path d="M24 74Q22 32 53 32T82 74Q68 82 53 82T24 74Z" fill="#f0d488"/><path d="M53 32Q84 32 82 74Q74 79 66 80Q72 50 53 32Z" fill="#d9b45e"/><path d="M24 66Q52 80 82 66V74Q53 88 24 74Z" fill="#b8564a"/><path d="M32 46Q52 56 74 46M28 56Q52 68 80 56M42 36L38 70M64 36L70 70M53 33V74" stroke="#b8934a" stroke-width="1.800" fill="none" opacity=".7"/><path d="M8 78Q30 90 53 89T98 78M16 68L8 76M90 68L98 76M30 82L26 90M76 82L80 90M53 84V91" stroke="#b8934a" stroke-width="1.800" fill="none" opacity=".7"/>`)}
    ${pan(215, 0, 105, 220, `${gnd}<path d="M12 152Q24 132 52 130T94 152Q92 182 52 188Q14 182 12 152Z" fill="#7f7458" opacity=".75"/>${many(30, 146, 4, 4, 13, 10, 4.2)}
      <path d="M-4 40L16 26L30 92L-4 106Z" fill="#edc29c"/><path d="M109 40L89 26L75 92L109 106Z" fill="#e2b08a"/><path d="M22 34L74 58M24 50L74 74M26 66L72 88M28 82L62 98" stroke="#f6d3b2" stroke-width="8.500" stroke-linecap="round"/><path d="M83 34L31 58M81 50L31 74M79 66L33 88M77 82L43 98" stroke="#dfa67c" stroke-width="8.500" stroke-linecap="round"/><path d="M50 47L74 58M50 62L74 74M50 78L72 88" stroke="#f6d3b2" stroke-width="8.500" stroke-linecap="round"/>`)}
    ${tag(52, 206, 'ざる', null, null, 13.5)}${tag(160, 206, 'むぎわらぼうし', null, null, 12.5)}${tag(267, 206, 'くんだ ゆび', null, null, 13)}
    ${cap(220, GREEN, 'あなが おおいと たいようも たくさん', 14)}`);

  // ---------- こもれび ----------
  const wood = `<path d="M70 66H88L94 156H62Z" fill="#8a6449"/><path d="M82 66H88L94 156H84Z" fill="#6f4e38"/><path d="M30 60Q22 30 50 26Q58 4 86 12Q114 6 122 32Q146 40 134 66Q130 88 104 82Q84 96 64 82Q36 88 30 60Z" fill="#5f9f7f"/><path d="M122 32Q146 40 134 66Q130 88 104 82Q84 96 64 82Q112 78 122 32Z" fill="#4a8468"/><path d="M46 44q10 -10 22 -8M84 26q12 -6 24 2M56 66q10 6 20 0" stroke="#8fc4a0" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  const PT = [[36, 170, 10], [62, 180, 11], [88, 168, 10], [114, 178, 11], [48, 194, 9], [78, 198, 10], [106, 196, 9]];
  add('tyo-p-leaves', '320 280', 'きの はの すきまが ピンホールに なる。ぶぶんにっしょくの ときは みかづきがたの ひかりが ならぶ', `${bg(280, WHITE)}
    ${pan(0, 0, 159, 236, `${back('x-tyo-p-leaves-s', 236, DAY)}<path d="M0 146H159V236H0Z" fill="#b9c08a"/>${sol('x-tyo-p-leaves-o', 22, 22, 13, 0)}${rays(22, 22, 17, 23, 10, '#fbe39a', 3)}${wood}<ellipse cx="76" cy="182" rx="66" ry="28" fill="#6f7450" opacity=".75"/>${spots(PT, 0.68)}${spots([[56, 40, 3], [96, 46, 3], [74, 58, 3], [114, 58, 3]], 1)}`)}
    ${pan(161, 0, 159, 236, `${back('x-tyo-p-leaves-t', 236, [[0, '#6f9cc0'], [1, '#c9d8d4']])}<path d="M0 146H159V236H0Z" fill="#a3aa7a"/>${rays(22, 22, 17, 23, 10, '#fbe39a', 3)}${sol('x-tyo-p-leaves-q', 22, 22, 13, 0)}<circle cx="29" cy="22" r="12" fill="#3f5f80"/>${wood}<ellipse cx="76" cy="182" rx="66" ry="28" fill="#5a6044" opacity=".8"/>${PT.map(([x, y, r]) => `<path transform="translate(${x} ${y}) scale(${r / 10} ${f1(r * 0.072 * 100) / 100})" d="M-5 -9A10 10 0 1 1 -5 9A9 9 0 0 0 -5 -9Z" fill="#fff0b0"/>`).join('')}${spots([[56, 40, 3], [96, 46, 3], [74, 58, 3], [114, 58, 3]], 1)}`)}
    ${tag(80, 221, 'いつも', null, null, 14)}${tag(240, 221, 'ぶぶんにっしょく', null, null, 14)}
    ${cap(236, GREEN, 'こもれびは たいようの かたち')}`);

  // ---------- にっしょくグラスの やくそく ----------
  const gl = (y = 0) => `<path d="M-32 ${y - 10}H32V${y + 8}Q20 ${y + 14} 8 ${y + 10}L0 ${y + 3}L-8 ${y + 10}Q-20 ${y + 14} -32 ${y + 8}Z" fill="#e8c05a"/><path d="M-27 ${y - 6}H-6V${y + 4}Q-16 ${y + 9} -27 ${y + 5}ZM6 ${y - 6}H27V${y + 5}Q16 ${y + 9} 6 ${y + 4}Z" fill="#33383d"/><path d="M-24 ${y - 3}h7M9 ${y - 3}h7" stroke="#7a828a" stroke-width="2.200" stroke-linecap="round"/>`;
  const head = (x, y, top, long, ex) => `<g transform="translate(${x} ${y})">${long ? '<path d="M-32 -6Q-36 26 -28 40H28Q36 26 32 -6Z" fill="#5a4334"/>' : ''}<path d="M-34 78Q-32 44 0 42Q32 44 34 78Z" fill="${top}"/><path d="M-8 28H8V44Q0 50 -8 44Z" fill="#e3b48f"/><circle r="31" fill="#f3cfae"/><path d="M-32 0C-36 -26 -20 -40 0 -40S36 -26 32 0C28 -14 18 -19 5 -18C-8 -17 -24 -14 -32 0Z" fill="#5a4334"/><circle cx="-20" cy="15" r="5" fill="#e3aab2"/><circle cx="20" cy="15" r="5" fill="#e3aab2"/><path d="M-6 18Q0 23 6 18" stroke="${INK}" stroke-width="2.200" stroke-linecap="round" fill="none"/>${gl(1)}${ex}</g>`;
  const hands = c => `<path d="M-32 66Q-50 40 -36 8M32 66Q50 40 36 8" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="-34" cy="3" r="7" fill="#f3cfae"/><circle cx="34" cy="3" r="7" fill="#f3cfae"/>`;
  add('tyo-p-glasses', '320 270', 'にっしょくグラスの やくそく。めに しっかり あてる、たいように かおを むけて いる あいだは はずさない、みる じかんは みじかく', `${bg(270, WHITE)}
    ${pan(0, 0, 105, 226, `<rect width="105" height="226" fill="#cfe0e6"/>${head(52, 94, '#d9724a', false, hands('#d9724a'))}`)}
    ${pan(107, 0, 106, 226, `${back('x-tyo-p-glasses-s', 226, DAY)}${rays(86, 22, 17, 24, 10, '#fbe39a', 3)}${sol('x-tyo-p-glasses-o', 86, 22, 13, 0)}<g transform="rotate(8 53 100)">${head(50, 98, '#4f8f9c', true, '')}</g>`)}
    ${pan(215, 0, 105, 226, `<rect width="105" height="226" fill="#f0dfc0"/><circle cx="52" cy="66" r="38" fill="#5f7f9c"/><circle cx="52" cy="66" r="32" fill="${WHITE}"/><path d="M52 66V38A28 28 0 0 1 59 39Z" fill="#e88a5a"/><path d="M52 41V44M77 66H74M52 91V88M27 66H30" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M52 66V42M52 66L36 74" stroke="${INK}" stroke-width="3.600" stroke-linecap="round"/><circle cx="52" cy="66" r="4" fill="${INK}"/><g transform="translate(52 142)">${gl(0)}</g>`)}
    ${num(16, 18, 1)}${num(123, 18, 2)}${num(231, 18, 3)}
    ${tag(52, 184, 'しっかり', null, null, 13)}${tag(52, 208, 'めに あてる', null, null, 13)}${tag(160, 184, 'みている あいだ', null, null, 12)}${tag(160, 208, 'はずさない', null, null, 13)}${tag(267, 184, 'みる じかんは', null, null, 13)}${tag(267, 208, 'みじかく', null, null, 13)}
    ${cap(226, GREEN, 'にっしょくグラスの 3つの やくそく')}`);

  // ---------- いう とおりに ----------
  add('tyo-p-expert', '320 290', 'じぶんで かんがえた やりかたは ためさない。おとなや せんもんかの いう とおりに する', `${back('x-tyo-p-expert-s', 290, DAY)}${cloud(40, 34, 1)}<path d="M0 142Q80 122 160 136T320 128V290H0Z" fill="#9fc88a"/><path d="M0 172Q160 158 320 170V290H0Z" fill="#8fbc7c"/>${tree(24, 160, 1.7)}
    ${shadow(110, 224, 34)}${person(110, 224, 4, { top: '#4f7f8c', bottom: '#5a5648', hair: '#4a3a30', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L9 -13.500', '#4f7f8c', [[-8.9, -12.2], [9.2, -12.2]]) })}
    ${shadow(204, 224, 26)}${person(206, 224, 2.7, { top: '#d9724a', bottom: '#4f6f8c', long: true, arm: arms('M-6 -21.500L-9 -14M6 -21.500L9 -14', '#d9724a', [[-9.2, -12.6], [9.2, -12.6]]) })}
    <path d="M158 58L142 74L172 66Z" fill="${WHITE}"/><rect x="150" y="18" width="156" height="48" rx="22" fill="${WHITE}"/><g class="lb">${T(228, 49, 'いう とおりに', 18, INK, 'middle', 700)}</g>
    <rect x="248" y="84" width="66" height="66" rx="12" fill="#f3e6d6"/><rect x="248" y="158" width="66" height="66" rx="12" fill="#f3e6d6"/>
    <path d="M254 114H276Q279 116 278 122Q276 135 266 135Q254 135 253 120ZM286 114H308L309 120Q308 135 296 135Q286 135 284 122Q283 116 286 114Z" fill="#4a3f3a"/><path d="M258 118h8l-5 8zM290 118h8l-5 8z" fill="#9a918a" opacity=".8"/><path d="M276 118Q281 114 286 118" stroke="#4a3f3a" stroke-width="3.500" fill="none"/>
    <g transform="rotate(-8 281 191)"><rect x="260" y="170" width="42" height="44" rx="4" fill="#d97f86" opacity=".85"/><path d="M270 176H282L272 208H264Z" fill="${WHITE}" opacity=".4"/></g>
    ${ng(303, 95, 9, 6)}${ng(303, 169, 9, 6)}
    ${cap(246, RED, 'じぶんの やりかたは ためさない')}`);
})();
