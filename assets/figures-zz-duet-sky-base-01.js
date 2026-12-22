// きほんの図：そらとけしき その1（つき・そらの いろ・あめと ゆき・たいよう・はなび・くも）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, sun, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const lin = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const back = (id, h, stops) => `<defs>${lin(id, stops)}</defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (l, c = '#fdf3cf') => `<g stroke="${c}" stroke-linecap="round">${l.map(([x, y, r]) => `<path d="M${x} ${y}h.1" stroke-width="${r * 2}"/>`).join('')}</g>`;
  const puff = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  // 雪の結晶
  const flakes = (l, w = 1.8) => `<path d="${l.map(([x, y, r]) => [0, 60, 120, 180, 240, 300].map(a => { const p = (d, t) => `${f1(x + Math.sin((a + t) * Math.PI / 180) * d * r)} ${f1(y - Math.cos((a + t) * Math.PI / 180) * d * r)}`; return `M${x} ${y}L${p(1, 0)}M${p(0.86, 26)}L${p(0.5, 0)}L${p(0.86, -26)}`; }).join('')).join('')}" stroke="${WHITE}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;

  // ---------- つき ----------
  add('moon-basics', '320 210', 'つきのおおきさはちきゅうのやく4ぶんの1。ちきゅうから38まんキロはなれている', `<defs><clipPath id="moon-basics-e"><circle cx="66" cy="92" r="48"/></clipPath></defs>${back('moon-basics-s', 210, [[0, '#2a3150'], [1, '#4c5378']])}
    ${dots([[18, 24, 1.2], [44, 14, 0.9], [128, 26, 1.4], [150, 154, 1], [170, 40, 0.9], [206, 22, 1.2], [238, 48, 0.9], [262, 24, 1.4], [302, 40, 1], [308, 132, 1.3], [214, 172, 1.2], [134, 186, 1], [180, 196, 0.9], [16, 162, 1.1], [246, 140, 0.9], [300, 190, 1]])}
    <circle cx="66" cy="92" r="55" fill="#8fc0dc" opacity=".22"/><circle cx="66" cy="92" r="48" fill="#5b97c4"/>
    <g clip-path="url(#moon-basics-e)"><path d="M30 58C40 44 58 42 70 50C82 48 88 56 82 64C76 68 74 76 64 76C60 86 50 82 46 74C36 76 26 70 30 58Z" fill="#6bab78"/><path d="M70 92C82 84 98 92 98 104C96 118 86 130 78 134C72 126 74 116 68 108C62 102 64 96 70 92Z" fill="#6bab78"/><path d="M98 58C106 54 116 62 116 76L104 78C98 72 94 64 98 58ZM20 104C30 102 36 110 32 120L22 122Z" fill="#6bab78"/><path d="M48 44Q66 36 86 46Q68 52 48 44ZM50 138Q68 130 88 136V144H50Z" fill="${WHITE}"/><path d="M22 86Q38 80 52 88T80 84M40 120Q56 114 70 122" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
    <path d="M86 40C116 62 114 124 78 142H124V40Z" fill="#1f2b4f" opacity=".3"/></g>
    <path d="M124 92H254" stroke="#f0e2b0" stroke-width="2.500" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M128 86l-7 6l7 6M250 86l7 6l-7 6" stroke="#f0e2b0" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="276" cy="92" r="17" fill="#f6ecc6" opacity=".16"/><circle cx="276" cy="92" r="13" fill="#eae3cd"/><path d="M281 80A13 13 0 0 1 270 103.600A15 15 0 0 0 281 80Z" fill="#b8b1a4"/><circle cx="272" cy="88" r="3.400" fill="#c5bda9"/><circle cx="277" cy="95" r="2.300" fill="#c5bda9"/><circle cx="269" cy="95.500" r="1.600" fill="#c5bda9"/>
    ${tag(189, 70, '38まん キロ', null, null, 14)}<g class="lb">${T(187, 113, '（ほんとうは もっと とおい）', 11.5, '#fdf3cf')}</g>
    ${tag(66, 166, 'ちきゅう', null, null, 13)}${tag(276, 128, 'つき', null, null, 13)}<g class="lb">${T(312, 158, 'ちきゅうの 4ぶんの 1', 12.5, '#fdf3cf', 'end')}</g>`);

  // ---------- そらの いろ ----------
  // くうきのつぶ：あちこちへ はねる 青い光
  const scat = (x, y, r0 = 0) => `<g transform="translate(${x} ${y}) rotate(${r0})">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0 -8V-15M-3.200 -13L0 -17.500L3.200 -13" stroke="#3f78ad" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<circle r="4.600" fill="${WHITE}"/><circle cx="1.200" cy="1.200" r="3" fill="#c3d3dc"/></g>`;
  const toEye = [[60, 122], [104, 90], [198, 66], [252, 110]];
  add('sky-color-basics', '320 240', 'おひさまのひかりがくうきのつぶではねて、そらいっぱいからあおいひかりがめにとどく。そらのいろはひかりのいろ', `${back('sky-color-basics-s', 240, [[0, '#8cc4e2'], [0.8, '#d4ebf2'], [1, '#e6f3f2']])}
    <path d="M0 186Q80 168 160 182T320 176V240H0Z" fill="#a3cb8c"/><path d="M0 206Q90 194 180 204T320 198V240H0Z" fill="#86b973"/>
    ${sun(38, 36, 19)}
    <g stroke="#fff6cf" stroke-width="5" stroke-linecap="round"><path d="M42 67L56 102M55 60L91 78M67 41L178 60M65 47L232 102" opacity=".85"/></g>
    <g stroke="#4f8fc0" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="7 5">${toEye.map(([x, y]) => { const ex = 146, ey = 158, d = Math.hypot(ex - x, ey - y), u = (ex - x) / d, v = (ey - y) / d; return `<path d="M${f1(x + u * 22)} ${f1(y + v * 22)}L${f1(ex - u * 23)} ${f1(ey - v * 23)}"/>`; }).join('')}</g>
    ${toEye.map(([x, y]) => { const a = Math.atan2(158 - y, 146 - x) * 180 / Math.PI + 90, r = a * Math.PI / 180; return arrow(f1(146 - Math.sin(r) * 19), f1(158 + Math.cos(r) * 19), f1(a), 7, '#4f8fc0', 5); }).join('')}
    ${toEye.map(([x, y], i) => scat(x, y, i * 13)).join('')}${scat(266, 34, 20)}${scat(144, 26, 8)}
    ${shadow(146, 214, 18, 3, 0.16)}${person(146, 214, 1.75, { top: '#e5b844', bottom: '#8f6a4c' })}
    ${tag(264, 150, 'くうきの つぶ', 252, 111)}
    ${tag(160, 226, 'くうきで はねた ひかりが そらの いろ', null, null, 13)}`);

  // ---------- あめと ゆき ----------
  const grayCloud = x => `${puff('#7d8894', [[x - 40, 38, 17], [x - 14, 44, 18], [x + 16, 44, 18], [x + 42, 38, 16]])}${puff('#9aa5b0', [[x - 44, 28, 17], [x - 18, 22, 24], [x + 14, 20, 25], [x + 44, 29, 17], [x, 34, 20]])}${puff('#b7c0c9', [[x - 24, 16, 15], [x + 8, 12, 17], [x - 46, 24, 10]])}`;
  add('rain-snow', '320 260', 'おなじような くもから ゆきが おちる。ひだりは とちゅうに あったかい くうきが あって とけて あめに なる。みぎは じめんまで さむいので ゆきの まま つく', `<defs>${lin('rain-snow-c', [[0, '#8fb0c8'], [1, '#b4cddb']])}</defs><rect width="320" height="260" fill="url(#rain-snow-c)"/>
    <path d="M0 118H158V216H0Z" fill="#f0c9a0"/><path d="M0 118H158V134Q140 142 118 134T78 136T38 134T0 136Z" fill="#dcccb8"/><path d="M0 118H158" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="6 5"/>
    <path d="M0 208Q80 198 158 206V260H0Z" fill="#92b67c"/><ellipse cx="86" cy="217" rx="38" ry="5" fill="#8db7cd"/><path d="M66 216h16M92 218h14" stroke="${WHITE}" stroke-width="1.600" stroke-linecap="round" opacity=".8"/>
    <path d="M162 206Q200 194 240 202T320 198V260H162Z" fill="${WHITE}"/><path d="M162 226Q220 216 320 224V260H162Z" fill="#dce6ee"/>
    ${grayCloud(79)}${grayCloud(241)}<rect x="158" width="4" height="260" fill="${WHITE}"/>
    ${flakes([[30, 80, 9], [58, 98, 9], [84, 78, 9], [106, 100, 8.5], [142, 100, 8.5]])}
    ${[[58, 136], [94, 142], [130, 136]].map(([x, y]) => drop(x, y + 3, 6.500, 0, '#7fb0cf')).join('')}${flakes([[58, 133, 7], [94, 139, 7], [130, 133, 7]], 1.6)}
    ${[[24, 160], [50, 168], [78, 164], [106, 166], [140, 164], [30, 190], [62, 194]].map(([x, y]) => drop(x, y, 4.8, 0, '#4f86b8')).join('')}
    ${flakes([[190, 80, 9], [224, 92, 9], [258, 78, 9], [294, 90, 9], [194, 122, 9], [240, 148, 9], [280, 144, 9], [206, 158, 9], [302, 172, 8], [258, 176, 9], [186, 188, 8], [226, 186, 8]])}
    ${tag(24, 118, '0℃', null, null, 12)}${tag(126, 76, 'さむい')}${tag(114, 190, 'あったかい')}${tag(266, 117, 'ずっと さむい')}
    ${tag(79, 241, 'とけて あめ', null, null, 14)}${tag(241, 241, 'ゆきの まま', null, null, 14)}`);

  // ---------- たいよう ----------
  add('sun-basics', '320 220', 'うちゅうに うかぶ おおきな たいようと、ちいさな ちきゅう', `<defs><radialGradient id="sun-basics-g"><stop offset=".68" stop-color="#f2b34a" stop-opacity=".6"/><stop offset="1" stop-color="#e07f3e" stop-opacity="0"/></radialGradient><radialGradient id="sun-basics-b" cx=".4" cy=".36" r=".7"><stop offset="0" stop-color="#fbe69a"/><stop offset=".6" stop-color="#f2c14c"/><stop offset="1" stop-color="#e2914a"/></radialGradient></defs>${bg(220, '#2a3150')}
    ${dots([[214, 28, 1.3], [236, 62, 1], [262, 20, 1], [296, 44, 1.5], [308, 88, 1], [228, 156, 1.2], [298, 160, 1.4], [270, 178, 1], [246, 134, 0.8], [312, 128, 0.9], [204, 188, 1]])}
    <circle cx="92" cy="92" r="142" fill="url(#sun-basics-g)"/>
    <circle cx="92" cy="92" r="104" fill="url(#sun-basics-b)"/>
    <g fill="none" stroke="#fbe9ae" stroke-width="6" stroke-linecap="round" opacity=".6"><path d="M30 60q14 -10 26 0t26 -2M104 42q12 -10 24 0M46 104q12 10 26 0t26 4M116 88q14 -10 28 2M70 146q12 -10 26 0M124 134q12 10 24 0"/></g><g fill="none" stroke="#e09d4c" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M66 30q10 8 22 0M22 86q8 8 18 2M86 74q12 8 24 0M150 62q8 8 18 2M108 116q10 8 22 -2M40 134q8 8 20 2M96 170q12 6 24 -2M158 108q8 6 16 0"/></g>
    <circle cx="258" cy="104" r="9" fill="#8fc0dc" opacity=".25"/><circle cx="258" cy="104" r="5.500" fill="#6aa5cf"/><path d="M254 101q3 -3 5 -1t0 4q-4 1 -5 -3zM259 106q3 -1 3 1l-2 2z" fill="#6bab78"/>
    ${tag(258, 82, 'ちきゅう', null, null, 13)}${tag(160, 202, 'じぶんで ひかる おおきな ガスの たま', null, null, 13)}`);

  // ---------- はなび ----------
  const cols = ['#e5b844', '#d9695a', '#5aa57e', '#6a98bd'];
  const ring = (r, n, s, o = 0) => Array.from({ length: n }, (_, i) => { const a = (i + o) / n * 2 * Math.PI, x = f1(112 + Math.cos(a) * r), y = f1(124 + Math.sin(a) * r), c = cols[i % 4]; return `<circle cx="${x}" cy="${y}" r="${s}" fill="${c}"/><circle cx="${f1(x - s * 0.3)}" cy="${f1(y - s * 0.35)}" r="${f1(s * 0.32)}" fill="${WHITE}" opacity=".6"/>`; }).join('');
  const grain = Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 34) * 37; return `M${f1(112 + Math.cos(a) * r)} ${f1(124 + Math.sin(a) * r)}h.1`; }).join('');
  const burst = (x, y, r, c) => `<path d="${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * Math.PI; return `M${f1(x + Math.cos(a) * r * 0.35)} ${f1(y + Math.sin(a) * r * 0.35)}L${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}`; }).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round" opacity=".75"/>`;
  add('fireworks-basics', '320 230', 'うちあげはなびの たまの なかには、ひかる つぶ「ほし」と、たまを わる かやく「わりやく」が つまって いる', `${back('fireworks-basics-s', 230, [[0, '#2f3558'], [1, '#6a6490']])}
    ${burst(270, 44, 34, '#e5b844')}${burst(270, 44, 17, '#eba08f')}${dots([[30, 30, 1.2], [200, 26, 1], [218, 70, 0.9], [308, 100, 1.1], [22, 90, 0.9], [214, 208, 1.1], [300, 212, 1.2]])}
    <path d="M0 214Q60 202 130 212T320 206V230H0Z" fill="#33375a"/>
    <path d="M106 40C104 26 120 26 118 40" stroke="#8a6246" stroke-width="5" fill="none"/><rect x="100" y="36" width="24" height="9" rx="3" fill="#8a6246"/>
    <defs><linearGradient id="fireworks-basics-k" x1=".15" y1=".1" x2=".85" y2=".9"><stop offset="0" stop-color="#cb9d70"/><stop offset="1" stop-color="#8a5f3d"/></linearGradient></defs><circle cx="112" cy="124" r="84" fill="url(#fireworks-basics-k)"/><path d="M36 106A78 78 0 0 1 80 53" stroke="#dcb68c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="112" cy="124" r="73" fill="#f0e0c2"/><path d="M112 51A73 73 0 0 0 39 124H46A66 66 0 0 1 112 58Z" fill="#d8c19a"/>
    ${ring(60, 20, 8.4)}
    <circle cx="112" cy="124" r="45" fill="#e3cfa8"/><circle cx="112" cy="124" r="42" fill="#5e5a63"/><path d="${grain}" stroke="#8b8690" stroke-width="6" stroke-linecap="round"/><path d="${grain}" transform="translate(3 3.500)" stroke="#47434d" stroke-width="3" stroke-linecap="round"/>
    ${tag(256, 100, 'ほし：ひかる', 169, 105.500, 13)}${tag(256, 136, 'わりやく：わる', 138, 128, 13)}${tag(256, 172, 'たまかわ', 182, 158, 13)}`);

  // ---------- くも ----------
  add('cloud-basics', '320 230', 'あおい そらに しろい もくもくの くも。くもを おおきく すると、ちいさな みずや こおりの つぶが たくさん うかんで いる', `${back('cloud-basics-s', 230, [[0, '#7fb6d6'], [1, '#d6ebf0']])}
    <path d="M0 196Q70 178 150 190T320 184V230H0Z" fill="#a3cb8c"/><path d="M0 212Q90 200 180 208T320 204V230H0Z" fill="#86b973"/>
    ${puff('#b4cbd9', [[34, 126, 24], [70, 132, 24], [108, 132, 24], [142, 126, 22]])}${puff('#dfe9ee', [[32, 112, 24], [60, 108, 32], [104, 108, 34], [142, 114, 23]])}${puff(WHITE, [[34, 104, 19], [56, 82, 28], [92, 66, 32], [122, 88, 26], [80, 96, 26], [142, 106, 16]])}
    <path d="M42 74Q50 62 62 64M78 46Q92 38 106 46" stroke="#e4edf1" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="94" r="10" fill="none" stroke="#4f7fa8" stroke-width="2.500"/><path d="M130 84L212 38M132 103L206 148" stroke="#4f7fa8" stroke-width="2" stroke-dasharray="4 4"/>
    <circle cx="240" cy="92" r="66" fill="${WHITE}"/><circle cx="240" cy="92" r="61" fill="#d3e6ee"/><path d="M286 52A61 61 0 0 1 200 138A70 70 0 0 0 286 52Z" fill="#bfd8e4"/>
    ${[[214, 62, 6.5], [240, 48, 5.5], [270, 64, 7], [200, 90, 5.5], [246, 80, 7], [282, 94, 6], [222, 112, 7], [256, 120, 6], [236, 138, 5.5], [272, 136, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9cc6"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.35)}" fill="${WHITE}" opacity=".85"/>`).join('')}
    ${flakes([[224, 86, 8], [262, 100, 8], [252, 60, 6.5], [204, 122, 7]])}
    ${tag(160, 210, 'ちいさな みずや こおりの つぶの あつまり', null, null, 13)}`);
})();
