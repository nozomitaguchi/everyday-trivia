// 説明図：そらとけしき その41（たいよう・はなび）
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
  // ちきゅう・ぼうえんきょう・むかしの ひと・とけい
  const globe = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${f1(r * 2) / 100})"><circle r="57" fill="#8fc4e8" opacity=".25"/><circle r="50" fill="#4f94cc"/><path d="M-41 -24Q-30 -42 -10 -45Q2 -36 -8 -26Q-2 -14 -16 -8Q-24 6 -36 -2ZM-14 4Q4 0 9 14Q4 34 -6 39Q-12 24 -18 16ZM16 -36Q34 -34 43 -16Q44 2 34 10Q26 -4 14 -10Q10 -24 16 -36Z" fill="#7fb878"/><path d="M22 -45A50 50 0 0 1 -20 46A60 60 0 0 0 22 -45Z" fill="#25507c" opacity=".35"/><path d="M-38 -14Q-34 -30 -20 -38" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/></g>`;
  const scope = (x, y, s, a = -35, c = ['#c9a052', '#e6c67c', '#a87f38']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -34L-14 0M0 -34L14 0M0 -34V-2" stroke="#7a5a44" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 -37) rotate(${a})"><rect x="-26" y="-6" width="44" height="12" rx="3" fill="${c[0]}"/><rect x="-26" y="-6" width="44" height="4" rx="2" fill="${c[1]}"/><rect x="16" y="-8.500" width="16" height="17" rx="3" fill="${c[2]}"/><rect x="-35" y="-4" width="11" height="8" rx="2" fill="#5a4a3c"/></g><circle cy="-35" r="4" fill="#5a4a3c"/></g>`;
  const gent = (x, y, s, c, o = {}) => `${person(x, y, s, { top: c, bottom: '#5a5648', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7.200 -14L-8.200 -5.500L-1 -8V-14ZM7.200 -14L8.200 -5.500L1 -8V-14Z" fill="${c}"/><path d="M-3 -23.500H3L2 -17.500L0 -15.500L-2 -17.500Z" fill="${WHITE}"/></g>`;
  const clock = (x, y, r, a = 60) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b0835a"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.8)}" fill="${WHITE}"/><path d="M${x} ${f1(y - r * 0.55)}V${y}" stroke="${INK}" stroke-width="${f1(r * 0.14)}" stroke-linecap="round"/><path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}V${f1(y - r * 0.4)}" stroke="#c9503a" stroke-width="${f1(r * 0.16)}" stroke-linecap="round"/>`;
  const VEN = '#2a2438';

  // ---------- 大陽 から 太陽 ----------
  add('tyo-w-taiyo', '320 270', '814ねんの ほんには「大陽」。「太陽」と かくのは えどじだいの おわりから', `${bg(270, '#b98f64')}<path d="M0 54H320M0 118H320M0 182H320" stroke="#a67c52" stroke-width="3"/>
    <path d="M16 42H142V170H16Z" fill="${INK}" opacity=".16"/><path d="M12 36H138V164H12Z" fill="#c9b482"/><path d="M18 36H138V160H18Z" fill="#f3e6c4"/><path d="M126 36H138V160H126Z" fill="#8f7a4c"/><path d="M124 50H138M124 78H138M124 118H138M124 146H138" stroke="#f3e6c4" stroke-width="3"/><path d="M30 46V150M116 46V150" stroke="#dcc894" stroke-width="2.500"/>
    <path d="M186 42H312V170H186Z" fill="${INK}" opacity=".16"/><path d="M182 36H308V166H182Z" fill="#7a3f3a"/><path d="M188 40H308V158H188Z" fill="#e4dcc8"/><path d="M188 36H308V154H188Z" fill="${WHITE}"/><path d="M196 46H300V146H196Z" fill="none" stroke="#c9b89a" stroke-width="2.500"/><path d="M182 36H190V166H182Z" fill="#9a5a50"/>
    <g class="lb">${T(73, 113, '大陽', 41, INK, 'middle', 700)}${T(248, 113, '太陽', 41, INK, 'middle', 700)}</g><circle cx="226" cy="112" r="10" fill="none" stroke="#d9503c" stroke-width="3.600"/>
    ${arrow(177, 100, 90, 18, '#fbe39a', 11)}
    <g class="lb"><rect x="30" y="180" width="86" height="23" rx="11.500" fill="${WHITE}"/>${T(73, 196.500, '814ねん', 14.5)}</g>${tag(238, 191, 'えどの おわり〜めいじ', null, null, 13)}
    ${cap(226, '#6f4a34', '「大陽」から「太陽」へ')}`);

  // ---------- 太陽 と 太陰 ----------
  add('tyo-w-taiin', '320 300', 'たいよう（太陽）の ついに なる ことばは たいいん（太陰）、つきの こと', `${back('x-tyo-w-taiin-s', 130, [[0, '#7fbce2'], [1, '#d3e8ea']])}<rect y="128" width="320" height="172" fill="#26365f"/><svg x="0" y="128" width="320" height="128" viewBox="0 0 320 128">${stars(320, 128, 44)}</svg>
    ${cloud(150, 112, 0.8)}${rays(76, 64, 43, 55, 14, '#fbe39a', 5)}${sol('x-tyo-w-taiin-o', 76, 64, 36, 0)}
    <circle cx="76" cy="192" r="50" fill="#f6e6a8" opacity=".12"/><circle cx="76" cy="192" r="37" fill="#f3e2a6"/><path d="M84 156A37 37 0 0 1 66 227.700A46 46 0 0 0 84 156Z" fill="#d6bd7a" opacity=".6"/><circle cx="62" cy="182" r="7" fill="#dfc88a"/><circle cx="80" cy="204" r="9" fill="#dfc88a"/><circle cx="84" cy="176" r="4.500" fill="#dfc88a"/><circle cx="58" cy="206" r="4" fill="#dfc88a"/>
    <rect x="148" y="30" width="146" height="70" rx="16" fill="${WHITE}"/><rect x="148" y="158" width="146" height="70" rx="16" fill="${WHITE}"/><g class="lb">${T(221, 83, '太陽', 50, '#b8602c', 'middle', 700)}${T(221, 211, '太陰', 50, '#3f5a94', 'middle', 700)}</g>
    <path d="M221 118V140" stroke="#ee9a4a" stroke-width="8"/><path d="M221 104L234 120H208ZM221 154L234 138H208Z" fill="#ee9a4a"/>
    ${cap(256, '#4a5f94', 'つきは「たいいん」')}`);

  // ---------- いろいろな よびかた ----------
  add('tyo-w-names', '320 300', 'たいようの よびかた：にちりん、かりん、きんう、おひさま、おてんとさま、こんにちさま', `${back('x-tyo-w-names-s', 300, [[0, '#6fb0de'], [1, '#e6efe0']])}<path d="M0 214Q90 188 180 204T320 196V300H0Z" fill="#8fbc7c"/>
    <path d="M160 116L160 34M160 116L262 76M160 116L262 152M160 116V196M160 116L58 152M160 116L58 76" stroke="#fbe39a" stroke-width="13" stroke-linecap="round" opacity=".85"/>${sol('x-tyo-w-names-o', 160, 114, 44)}
    ${tag(160, 26, 'にちりん', null, null, 15.5)}${tag(262, 72, 'かりん', null, null, 15.5)}${tag(262, 154, 'きんう', null, null, 15.5)}${tag(160, 200, 'おひさま', null, null, 15.5)}${tag(60, 154, 'おてんとさま', null, null, 14.5)}${tag(60, 72, 'こんにちさま', null, null, 14.5)}
    ${shadow(46, 246, 20)}${shadow(274, 246, 20)}${person(46, 246, 1.8, { top: '#d9724a', bottom: '#4f6f8c', mouth: 'M-2 -28Q0 -24.500 2 -28' })}${person(274, 246, 1.8, { top: '#4f8f9c', bottom: '#5a5648', long: true, mouth: 'M-2 -28Q0 -24.500 2 -28' })}
    ${cap(256, GREEN, 'たいようの いろいろな よびかた')}`);

  // ---------- こじき ----------
  add('tyo-w-kojiki', '320 300', 'こじきでは、ひだりの めから たいようの かみ、みぎの めから つきの かみが うまれた', `<defs><linearGradient id="x-tyo-w-kojiki-s"><stop offset=".2" stop-color="#33456c"/><stop offset=".5" stop-color="#a8a4b4"/><stop offset=".8" stop-color="#f3cf94"/></linearGradient></defs><rect width="320" height="300" fill="url(#x-tyo-w-kojiki-s)"/><svg width="110" height="150" viewBox="0 0 110 150">${stars(110, 150, 16)}</svg>
    <path d="M0 214H320V300H0Z" fill="#5f9ab4"/><path d="M0 214H320V221H0Z" fill="#a9d0da"/>
    <path d="M136 116Q96 116 64 82" stroke="#f6eec4" stroke-width="13" stroke-linecap="round" fill="none" opacity=".45"/><path d="M184 116Q224 116 256 82" stroke="#ffe08a" stroke-width="13" stroke-linecap="round" fill="none" opacity=".75"/>
    <path d="M98 258Q98 196 128 180L160 172L192 180Q222 196 222 258Z" fill="${WHITE}"/><path d="M192 180Q222 196 222 258H196Q206 214 184 178Z" fill="#dcdcd4"/><path d="M144 172L160 206L176 172Z" fill="#f3cfae"/><path d="M138 172L160 212L182 172" stroke="#c9634e" stroke-width="7" stroke-linejoin="round" fill="none"/>
    <circle cx="160" cy="114" r="52" fill="#f3cfae"/><path d="M107 118Q100 58 160 54Q220 58 213 118Q202 88 172 84Q160 78 148 84Q118 88 107 118Z" fill="#3f322c"/><ellipse cx="160" cy="48" rx="17" ry="12" fill="#3f322c"/><path d="M102 112Q88 128 98 150Q110 162 116 146Q116 126 108 110ZM218 112Q232 128 222 150Q210 162 204 146Q204 126 212 110Z" fill="#3f322c"/><path d="M95 131H115M205 131H225" stroke="#c9634e" stroke-width="5" stroke-linecap="round"/>
    <circle cx="140" cy="117" r="10" fill="#f6eec4" opacity=".9"/><circle cx="180" cy="117" r="10" fill="#ffd860" opacity=".9"/><circle cx="140" cy="117" r="4.600" fill="${INK}"/><circle cx="180" cy="117" r="4.600" fill="${INK}"/><circle cx="128" cy="134" r="7" fill="#e3aab2" opacity=".8"/><circle cx="192" cy="134" r="7" fill="#e3aab2" opacity=".8"/><path d="M151 140Q160 147 169 140" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M70 252q12 -8 24 0t24 0t24 0t24 0t24 0t24 0t24 0" stroke="#a9d0da" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M12 236q9 -6 18 0t18 0M262 238q9 -6 18 0t18 0" stroke="#a9d0da" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="46" cy="58" r="38" fill="#f6e6a8" opacity=".16"/><circle cx="46" cy="58" r="27" fill="#f3e2a6"/><circle cx="37" cy="50" r="5" fill="#dfc88a"/><circle cx="52" cy="66" r="6.500" fill="#dfc88a"/><circle cx="56" cy="46" r="3.600" fill="#dfc88a"/>
    ${rays(274, 58, 35, 43, 14, '#fff0b0', 4.5)}${sol('x-tyo-w-kojiki-o', 274, 58, 29, 0)}
    ${tag(52, 180, 'みぎの め', 133, 120, 14)}${tag(268, 180, 'ひだりの め', 187, 120, 14)}
    ${cap(256, '#7a4a42', 'ひだりの めから たいようの かみ', 14)}`);

  // ---------- えいごの サン ----------
  add('tyo-w-sun', '320 300', 'ふるい えいごの スンネは おんなの ことば。16せいきまで たいようを「かのじょ」と よんだ', `${back('x-tyo-w-sun-s', 300, [[0, '#8fbcd4'], [1, '#f0e8cc']])}<path d="M0 194Q80 172 170 188T320 178V300H0Z" fill="#a9c08c"/><path d="M0 222Q160 206 320 220V300H0Z" fill="#8fae78"/><path d="M8 210V172H24V160H34V172H50V210Z" fill="#b8b0a4"/><path d="M8 172V165H13V172ZM18 172V165H24V172ZM45 172V165H50V172Z" fill="#b8b0a4"/><path d="M36 172H50V210H40Z" fill="#978f86"/><path d="M24 210V196Q29 188 34 196V210Z" fill="#6f665e"/>
    ${rays(66, 74, 51, 61, 16, '#fff0b0', 5)}${sol('x-tyo-w-sun-o', 66, 74, 43, 0)}${tag(66, 148, 'サン', null, null, 16)}
    <path d="M196 60L204 82L214 60Z" fill="${WHITE}"/><rect x="136" y="20" width="178" height="44" rx="18" fill="${WHITE}"/><path d="M262 140L272 160L280 140Z" fill="${WHITE}"/><rect x="176" y="104" width="138" height="40" rx="18" fill="${WHITE}"/><g class="lb">${T(225, 47.5, 'かのじょ（16せいきまで）', 13.5, '#a8483c', 'middle', 700)}${T(245, 129, 'それから「かれ」', 14, '#3f5a94', 'middle', 700)}</g>${arrow(258, 100, 180, 18, '#e0803c', 10)}
    ${shadow(168, 246, 26)}${shadow(272, 246, 24)}<path d="M150 246Q154 210 160 192H176Q182 210 186 246Z" fill="#7a5a8c"/>${person(168, 246, 2.4, { top: '#8f6fa4', bottom: '#7a5a8c', long: true, hair: '#8a5f3f', legs: false })}${gent(272, 246, 2, '#4f6f8c', { hair: '#5a4334' })}
    ${cap(256, '#6f5a3f', 'えいごの たいようは もと おんなの ことば', 13.5)}`);

  // ---------- おなじ ねっこ ----------
  add('tyo-w-sol', '320 310', 'サン、ラテンごの ソル、ギリシャごの ヘーリオスは おなじ ねっこ。ソーラーは ソルから', `${back('x-tyo-w-sol-s', 310, [[0, '#8fc8e6'], [0.7, '#e9f1e2']])}<path d="M0 176Q160 164 320 176V310H0Z" fill="#a07850"/><path d="M0 176Q160 164 320 176V186Q160 174 0 186Z" fill="#8fbc7c"/><path d="M30 236h8M292 246h8M70 252h6M24 206h6M300 208h6" stroke="#c49c70" stroke-width="6" stroke-linecap="round"/>
    <path d="M140 186Q134 214 92 232M150 186Q148 226 128 258M160 186V262M170 186Q172 226 192 258M178 186Q188 210 222 230" stroke="#5f4230" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M138 190Q148 168 148 128H172Q172 168 182 190Z" fill="#8a6449"/><path d="M164 128H172Q172 168 182 190H168Q166 160 164 128Z" fill="#6f4e38"/>
    <path d="M154 140Q110 130 66 84M160 140V60M166 140Q210 130 254 84" stroke="#8a6449" stroke-width="13" stroke-linecap="round" fill="none"/>
    ${[[62, 66, 44, '#5f9f7f'], [258, 66, 48, '#5f9f7f'], [160, 48, 44, '#6fae8a']].map(([x, y, r, c]) => `<circle cx="${x - r * 0.45}" cy="${y + 8}" r="${f1(r * 0.6)}" fill="#4a8468"/><circle cx="${x + r * 0.45}" cy="${y + 8}" r="${f1(r * 0.6)}" fill="#4a8468"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.82)}" fill="${c}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.4)}" r="${f1(r * 0.25)}" fill="${WHITE}" opacity=".18"/>`).join('')}
    ${tag(62, 66, 'サン', null, null, 16)}${tag(160, 48, 'ソル', null, null, 16)}${tag(258, 66, 'ヘーリオス', null, null, 14)}
    <path d="M178 66Q204 92 232 126" stroke="${WHITE}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M178 66Q204 92 230 124" stroke="#ee8a34" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M240 138L222 129L236 118Z" fill="#ee8a34"/>
    <path d="M252 174V196M288 174V196" stroke="#7f8f98" stroke-width="5"/><path d="M224 144H292L312 184H240Z" fill="#dfe6e8"/><path d="M228 147H290L307 181H242Z" fill="#33588c"/><path d="M228 147H290L294 155H232Z" fill="#5f86b8"/><path d="M249 147L264 181M270 147L286 181M234 164H299" stroke="#a9c4dc" stroke-width="2"/>
    ${tag(268, 208, 'ソーラー', 268, 172, 14)}
    ${cap(266, '#6f4a34', 'おなじ ねっこの ことば')}`);

  // ---------- サンデー ----------
  add('tyo-w-sunday', '320 300', 'サンデーは「たいようの ひ」。ギリシャご、ラテンご、えいごへと うつされた', `${back('x-tyo-w-sunday-s', 300, [[0, '#e6d3ae'], [1, '#d6b98c']])}
    ${[[58, 'ギリシャご', '#cfc8b8', '#aaa292'], [160, 'ラテンご', '#e2c48c', '#bf9a5c'], [262, 'えいご', '#c9dcd4', '#94b4a6']].map(([x, s, c, d], i) => `<path d="M${x - 40} 22H${x + 44}V136H${x - 40}Z" fill="${d}"/><path d="M${x - 43} 18H${x + 40}V131H${x - 43}Z" fill="${c}"/><path d="M${x - 43} 18H${x + 40}V24H${x - 43}Z" fill="${WHITE}" opacity=".45"/>${rays(x - 1, 62, 24, 31, 12, '#e0803c', 4)}<circle cx="${x - 1}" cy="62" r="18" fill="#f2b23c"/><path d="M${x - 12} 58Q${x - 10} 49 ${x - 1} 48" stroke="#fbe39a" stroke-width="4" stroke-linecap="round" fill="none"/>${tag(x - 1, 113, s, null, null, 13)}`).join('')}${[109, 211].map(x => `<circle cx="${x}" cy="76" r="13" fill="${WHITE}"/>${next(x - 3, 76, '#c9503a')}`).join('')}
    <rect x="107" y="162" width="112" height="90" rx="8" fill="${INK}" opacity=".15"/><rect x="104" y="158" width="112" height="90" rx="8" fill="${WHITE}"/><path d="M104 188V166Q104 158 112 158H208Q216 158 216 166V188Z" fill="#c9503a"/><path d="M128 152V166M192 152V166" stroke="#7a5a44" stroke-width="6" stroke-linecap="round"/><g class="lb">${T(160, 181.500, 'サンデー', 18, '#fff', 'middle', 700)}</g>${rays(160, 218, 20, 25, 12, '#f2b23c', 3.600)}${sol('x-tyo-w-sunday-o', 160, 218, 16, 0)}
    ${cap(256, '#7a4a42', 'どの ことばでも「たいようの ひ」', 14)}`);

  // ---------- にちようび ----------
  const DOW = ['日', '月', '火', '水', '木', '金', '土'];
  add('tyo-w-nichiyo', '320 290', 'にちようびの「日」も たいよう', `${room(290, 218, '#f3e6d6', '#c9a478')}<path d="M0 0H52V120H0Z" fill="${WHITE}"/><path d="M0 0H44V112H0Z" fill="#8fc8e6"/><path d="M0 86Q22 74 44 84V112H0Z" fill="#8fbc7c"/><path d="M20 0V112M0 56H44" stroke="${WHITE}" stroke-width="4"/>
    <rect x="72" y="20" width="240" height="186" rx="8" fill="${INK}" opacity=".13"/><rect x="68" y="14" width="240" height="186" rx="8" fill="${WHITE}"/><path d="M68 44V22Q68 14 76 14H300Q308 14 308 22V44Z" fill="#c9503a"/><path d="M104 8V24M272 8V24" stroke="#7a5a44" stroke-width="6" stroke-linecap="round"/>
    <rect x="72" y="50" width="34" height="146" rx="8" fill="#fbe6b4"/><g class="lb">${DOW.map((d, i) => T(89 + i * 33, 78, d, 22, i ? (i === 6 ? '#3f6fa8' : INK) : '#c9503a', 'middle', 700)).join('')}</g><circle cx="89" cy="70" r="16.500" fill="none" stroke="#c9503a" stroke-width="3.400"/>
    <path d="M110 92H302M110 118H302M110 144H302M110 170H302M106 52V194M139 52V194M172 52V194M205 52V194M238 52V194M271 52V194" stroke="#dcd3c2" stroke-width="2"/>
    ${[108, 140, 172].map((y, i) => `${rays(89, y, 13, 16, 10, '#ee9a3c', 2.800)}${sol(`x-tyo-w-nichiyo-${i}`, 89, y, 10, 0)}`).join('')}
    ${shadow(38, 238, 24)}${person(38, 238, 2.500, { top: '#5f9f7f', bottom: '#4f6f8c', mouth: 'M-2 -28Q0 -24.500 2 -28', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -28', '#5f9f7f', [[-8.900, -12.200], [15.500, -29.500]]) })}
    ${cap(246, '#7a4a42', 'にちようびは たいようの ひ')}`);

  // ---------- にち と げつ ----------
  add('tyo-w-look', '320 290', 'カレンダーの ようびを みて、そらに ある ものの なまえを さがす', `${bg(290, '#4f7f8c')}<path d="M0 206H320V290H0Z" fill="#b08458"/><path d="M0 206H320V212H0Z" fill="#cfa67a"/>
    ${shadow(160, 214, 146, 9, 0.25)}<path d="M20 206L30 56H290L300 206Z" fill="#7a5a44"/><rect x="16" y="50" width="288" height="154" rx="7" fill="${WHITE}"/><path d="M16 84V57Q16 50 23 50H297Q304 50 304 57V84Z" fill="#33456c"/><path d="${Array.from({ length: 13 }, (_, i) => `M${34 + i * 21} 42V60`).join('')}" stroke="#dfe6e8" stroke-width="4" stroke-linecap="round"/>
    <g class="lb">${T(160, 77.500, 'サンデーと マンデー', 14.500, '#fff', 'middle', 700)}</g>
    <rect x="20" y="88" width="38" height="112" rx="8" fill="#fbe6b4"/><rect x="60" y="88" width="38" height="112" rx="8" fill="#d3dcee"/><g class="lb">${DOW.map((d, i) => T(39 + i * 40.300, 118, d, 25, i ? INK : '#c9503a', 'middle', 700)).join('')}</g><path d="M100 90V198M140 90V198M180 90V198M221 90V198M261 90V198M102 132H300M102 166H300" stroke="#dcd3c2" stroke-width="2"/>
    ${rays(39, 164, 17, 21, 12, '#ee9a3c', 3.200)}${sol('x-tyo-w-look-o', 39, 164, 13, 0)}<circle cx="79" cy="164" r="16" fill="#6f86b4"/><path d="M84 151A14 14 0 1 0 92 170A12 12 0 0 1 84 151Z" fill="#f6e6a8"/>
    <circle cx="39" cy="109" r="17" fill="none" stroke="#e0803c" stroke-width="3.600"/><circle cx="79" cy="109" r="17" fill="none" stroke="#e0803c" stroke-width="3.600"/>
    <path d="M262 176L292 214" stroke="#7a4a34" stroke-width="12" stroke-linecap="round"/><path d="M256 168L264 178" stroke="#c9a052" stroke-width="9"/><circle cx="240" cy="150" r="25" fill="#cfe6ee" opacity=".7"/><circle cx="240" cy="150" r="25" fill="none" stroke="#c9a052" stroke-width="6"/><path d="M225 146Q228 136 238 134" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${cap(246, '#5a4334', 'にちと げつを さがそう')}`);

  // ---------- はなびの たま ----------
  add('fwb-round', '320 244', 'にほんの はなびの たまは まるい。がいこくでは つつの かたちが おおい', `${back('x-fwb-round-s', 244, [[0, '#1c2748'], [1, '#4f5f90']])}${stars(320, 110, 26)}
    <g transform="translate(0 -36)">
    <path d="M0 186H320V280H0Z" fill="#8a6449"/><path d="M0 186H320V194H0Z" fill="#b0835a"/><path d="M0 214H320" stroke="#74523a" stroke-width="3"/>
    ${shadow(90, 194, 56, 8, 0.3)}<path d="M50 176H130L138 196H42Z" fill="#d9b98a"/><path d="M50 176H130L132 181H48Z" fill="#efd8ae"/><defs><radialGradient id="x-fwb-round-o" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#e6c08c"/><stop offset=".6" stop-color="#bf8f58"/><stop offset="1" stop-color="#8a5f38"/></radialGradient></defs><path d="M80 84V72Q90 60 100 72V84" stroke="#e9dcc0" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="90" cy="132" r="51" fill="url(#x-fwb-round-o)"/><path d="M41 120Q90 142 139 120M43 150Q90 168 137 150M62 90Q50 132 66 176M118 90Q130 132 114 176M90 81V183" stroke="#a87840" stroke-width="3" fill="none" opacity=".6"/><path d="M82 82H98V88H82Z" fill="#7a5230"/>
    ${shadow(236, 194, 48, 8, 0.3)}<path d="M236 84Q240 64 256 62" stroke="#e9dcc0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M196 94V180Q196 194 236 194T276 180V94Z" fill="#bf8f58"/><path d="M250 94H276V180Q276 192 250 193.500Z" fill="#8f6238"/><path d="M204 98H216V188Q204 186 204 180Z" fill="#e0b880" opacity=".8"/><ellipse cx="236" cy="94" rx="40" ry="12" fill="#dcb47c"/><ellipse cx="236" cy="94" rx="27" ry="7.500" fill="#c49860"/><path d="M196 122Q236 138 276 122M196 152Q236 168 276 152" stroke="#f0e2c0" stroke-width="4" fill="none"/>
    ${tag(90, 214, 'にほん', null, null, 15)}${tag(236, 214, 'がいこく', null, null, 15)}</g>
    ${cap(200, '#33456c', 'まるい たまと つつの たま')}`);
})();
