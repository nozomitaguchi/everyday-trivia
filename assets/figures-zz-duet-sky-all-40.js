// 説明図：そらとけしき その40（たいよう）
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
  // すうじの おおい なふだ（はばを じぶんで きめる）
  const tagw = (cx, cy, s, w, z = 13.5, tx, ty) => `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${cx - w / 2}" y="${cy - 11}" width="${w}" height="22" rx="11" fill="${WHITE}"/>${T(cx, cy + z * 0.36, s, z)}</g>`;

  // ---------- こたえが ちかづく ----------
  add('tyo-h-converge', '320 280', '1761ねんと 1769ねんの かんそくで、こたえが いまの 1おく4960まんキロに ちかづいた', `${room(280, 224, '#e6dcc4', '#b98f64')}<rect x="10" y="12" width="300" height="196" rx="6" fill="#9a7048"/><rect x="18" y="20" width="284" height="180" rx="3" fill="#3f6656"/><path d="M18 20H302V26H18Z" fill="#345648"/><rect x="118" y="204" width="84" height="8" rx="3" fill="#74502f"/><path d="M128 203h20M158 203h12" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 40V164H288" stroke="#dfe8dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M48 66H286" stroke="#f6d86a" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>
    <path d="M80 152L128 128L202 82L254 73" stroke="#a9c8b8" stroke-width="3" fill="none"/>${[[80, 152], [128, 128], [202, 82], [254, 73]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i < 2 ? '#9ab8cc' : '#ee9a4a'}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="${WHITE}" opacity=".6"/>`).join('')}
    ${tagw(216, 44, '1おく4960まんキロ', 136)}${tag(104, 182, 'むかし', null, null, 13.5)}${tagw(228, 182, '1761・1769', 90)}
    ${cap(236, GREEN, 'こたえが ほんとうに ちかづいた')}`);

  // ---------- にほんに かんそくたい ----------
  const geo = a => `M${a.map(([o, l]) => `${f1(98 + (o - 128.6) * 12.6)} ${f1(228 - (l - 30.9) * 15.2)}`).join('L')}Z`;
  const JP = [
    [[140.3, 41.2], [140.9, 41.5], [141.4, 41.4], [141.4, 40.6], [142, 39.6], [141.5, 38.3], [140.9, 38], [141, 37], [140.6, 36.3], [140.8, 35.7], [140.3, 35.2], [139.8, 34.9], [139.8, 35.6], [139.2, 35.2], [138.8, 34.6], [138.5, 35.1], [138.2, 34.6], [137, 34.6], [136.8, 35], [136.6, 34.6], [136.9, 34.3], [136.3, 34.1], [135.8, 33.5], [135.1, 33.9], [135.2, 34.3], [135.4, 34.7], [134.8, 34.75], [133.9, 34.5], [133, 34.3], [132.3, 34.3], [131.9, 33.9], [130.9, 34], [130.9, 34.4], [131.8, 34.7], [132.7, 35.4], [133.3, 35.6], [134.3, 35.6], [135.3, 35.7], [136, 35.7], [136.1, 36.2], [136.7, 36.9], [137.3, 37.5], [137, 36.8], [137.4, 36.8], [138.3, 37.2], [138.9, 37.9], [139.5, 38.4], [140, 39.4], [139.8, 40], [140, 40.6]],
    [[130.9, 33.9], [131, 33.6], [131.7, 33.6], [131.9, 33.2], [131.9, 32.8], [131.4, 31.9], [131.3, 31.4], [130.9, 31.1], [130.7, 31.6], [130.6, 31.2], [130.2, 31.3], [130.2, 32.1], [130.6, 32.7], [129.8, 32.6], [129.6, 33.2], [130, 33.5], [130.4, 33.7]],
    [[132, 33.4], [132.8, 33.9], [133, 34.1], [133.6, 34.2], [134.5, 34.3], [134.7, 33.8], [134.2, 33.3], [133.6, 33.5], [133, 32.8], [132.5, 33]],
    [[140, 41.5], [140.1, 42.2], [139.8, 42.6], [140.5, 43.2], [141.3, 43.3], [141.7, 44], [141.7, 45.4], [142.5, 45], [143.8, 44.2], [145.3, 44.3], [145.2, 43.5], [144.3, 43], [143.3, 42], [141.9, 42.6], [141, 42.4], [140.4, 42.4], [141.1, 41.8], [140.5, 41.5]],
  ].map(geo).join('');
  const pin = (x, y) => `<path d="M${x} ${y}C${x - 4} ${y - 8} ${x - 10} ${y - 12} ${x - 10} ${y - 19}A10 10 0 0 1 ${x + 10} ${y - 19}C${x + 10} ${y - 12} ${x + 4} ${y - 8} ${x} ${y}Z" fill="#d9503c"/><circle cx="${x}" cy="${y - 19}" r="4" fill="${WHITE}"/>`;
  add('tyo-h-japan', '320 290', '1874ねん、フランス、アメリカ、メキシコが にほんに かんそくたいを おくった。ながさきと こうべ', `${bg(290, '#7fb4cc')}<path d="M0 40H320M0 100H320M0 160H320M0 220H320M50 0V246M120 0V246M190 0V246M260 0V246" stroke="#93c4d8" stroke-width="2"/>
    <path transform="translate(4 5)" d="${JP}" fill="#5f98b4" stroke="#5f98b4" stroke-width="2" stroke-linejoin="round"/><path d="${JP}" fill="#8fc48a" stroke="#8fc48a" stroke-width="2" stroke-linejoin="round"/><path d="M188 164L206 150L226 136L240 108M116 214L124 198M258 40L272 34" stroke="#6fa874" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    ${pin(114, 201)}${pin(181, 170)}${tag(56, 218, 'ながさき', 114, 201, 14)}${tag(214, 218, 'こうべ', 181, 170, 14)}
    <rect x="12" y="12" width="126" height="110" rx="14" fill="#5a4a6c"/>${[['フランス', 34], ['アメリカ', 67], ['メキシコ', 100]].map(([s, y]) => `${scope(36, y + 14, 0.52, -35)}<g class="lb">${T(92, y + 5, s, 15, '#fff', 'middle', 700)}</g>`).join('')}<path d="M24 51H126M24 84H126" stroke="#7a6a90" stroke-width="2"/>
    ${cap(246, '#3f6f8c', '1874ねん、にほんにも かんそくたい', 14)}`);

  // ---------- こうべの きんせいだい ----------
  add('tyo-h-kobe', '320 290', '1874ねん 12がつ 9か、こうべで しゃしんと じこくの かんそくに せいこう。いまの きんせいだいに きねんひ', `${back('x-tyo-h-kobe-s', 290, [[0, '#6fb0de'], [1, '#e3eee6']])}${sol('x-tyo-h-kobe-o', 282, 44, 22)}
    <path d="M0 146Q60 124 130 138T320 128V290H0Z" fill="#7fa8b8"/><path d="M0 178Q80 158 170 168T320 162V290H0Z" fill="#93bf80"/><path d="M0 206Q160 192 320 204V290H0Z" fill="#a9cc92"/>${tree(20, 182, 1.7)}${tree(116, 176, 1.2, '#4f8f72')}
    <path d="M36 206H112L118 222H30Z" fill="#8f9a9c"/><path d="M36 206H112L113 211H35Z" fill="#c4ccca"/><path d="M46 206V118Q48 100 72 98Q98 100 100 118V206Z" fill="#a9b2b0"/><path d="M46 206V118Q48 100 72 98Q80 98 86 102Q62 104 60 122V206Z" fill="#cfd6d2"/><path d="M80 124V188M68 124V170" stroke="#7f8a8a" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 7"/>
    ${shadow(164, 226, 24)}${scope(164, 226, 1.7, -42)}
    ${shadow(236, 230, 26)}<path d="M222 172L206 230M222 172L240 230" stroke="#7a5a44" stroke-width="4" stroke-linecap="round"/><rect x="204" y="150" width="34" height="28" rx="3" fill="#8a5f3f"/><rect x="204" y="150" width="34" height="7" rx="3" fill="#b0835a"/><path d="M204 156L192 152V176L204 172Z" fill="#5a4a3c"/><rect x="183" y="156" width="10" height="16" rx="2" fill="#c9a052"/>
    ${gent(280, 230, 2.5, '#4a5a7c', {})}${clock(255, 196, 11, 90)}<circle cx="259" cy="206" r="4.600" fill="#f3cfae"/>
    ${tag(72, 82, 'きねんひ', 72, 110, 14)}${tagw(152, 24, '1874ねん 12がつ 9か', 158, 14)}
    ${cap(246, GREEN, 'こうべの「きんせいだい」')}`);

  // ---------- ニューカム ----------
  add('tyo-h-newcomb', '320 280', 'ニューカムは たいようしさを 8.794びょうかくと した。いまの あたいに とても ちかい', `${room(280, 200, '#cfdcd6', '#a87f58')}<rect x="112" y="20" width="198" height="172" rx="6" fill="#8a6449"/><rect x="119" y="27" width="184" height="158" rx="3" fill="#f6efdc"/>
    <rect x="130" y="38" width="162" height="48" rx="10" fill="#f6c86a"/><rect x="130" y="126" width="162" height="48" rx="10" fill="#a9d0e4"/><circle cx="211" cy="106" r="15" fill="#c9503a"/><path d="M203 103H219M203 109.500H219M205 97.500h0M217 115h0" stroke="${WHITE}" stroke-width="3.400" stroke-linecap="round"/>
    <g class="lb">${T(211, 71, '8.794', 25, INK, 'middle', 700)}${T(211, 157, '8.794148（いま）', 17, INK, 'middle', 700)}</g>
    ${shadow(56, 226, 30)}${gent(56, 226, 3, '#4f5f7c', { hair: '#8a7a6c' })}<path d="M112 214L186 206L196 224L120 232Z" fill="#e6dcc0"/><path d="M116 212L150 204L186 210L152 219Z" fill="${WHITE}"/><path d="M128 212L146 208M134 214.500L152 210" stroke="#9ab0bc" stroke-width="2" stroke-linecap="round"/><path d="M206 220L236 208" stroke="#d9724a" stroke-width="5" stroke-linecap="round"/><path d="M206 220L201 222" stroke="#5a4a3c" stroke-width="4" stroke-linecap="round"/>
    ${tag(56, 82, 'ニューカム', null, null, 14)}
    ${cap(236, '#4a5f7c', 'いまと ほとんど おなじ')}`);

  // ---------- でんぱで はかる ----------
  add('tyo-h-radar', '320 290', 'でんぱを きんせいに あてて、はねかえるまでの じかんを はかる', `${back('x-tyo-h-radar-s', 290, [[0, '#16223f'], [1, '#4f6a94']])}${stars(320, 180, 54)}
    <circle cx="262" cy="56" r="33" fill="#e6c48a"/><path d="M232 44Q250 34 266 42T293 46M230 62Q250 54 270 62T294 64M240 78Q258 72 280 80" stroke="#f6e3b8" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M276 26A33 33 0 0 1 246 85A44 44 0 0 0 276 26Z" fill="#a87a4a" opacity=".4"/>
    <path d="M0 192Q50 160 110 178T230 176T320 160V290H0Z" fill="#4f8068"/><path d="M0 214Q160 190 320 208V290H0Z" fill="#6f9f78"/>
    <path d="M88 178L66 232H118L98 178Z" fill="#a9b6bc"/><path d="M98 178L118 232H102L90 178Z" fill="#7f8f98"/><rect x="56" y="228" width="72" height="12" rx="3" fill="#8a989e"/>
    <g transform="translate(92 164) rotate(48)"><path d="M-54 -18Q0 40 54 -18Z" fill="#dfe6e8"/><path d="M10 9Q40 2 54 -18H30Q24 0 10 9Z" fill="#a9b6bc"/><ellipse cy="-18" rx="54" ry="13" fill="#f3f6f4"/><ellipse cy="-15" rx="42" ry="8" fill="#c4d0d4"/><path d="M-30 -16L0 -56L30 -16" stroke="#8a989e" stroke-width="3.600" fill="none"/><circle cy="-57" r="6" fill="#d9724a"/></g>
    ${arrow(222, 58, 52, 88, '#f6b85a', 9)}${arrow(158, 142, 232, 88, '#7fc4e8', 9)}
    ${clock(276, 178, 25, 120)}
    ${tag(174, 232, 'アンテナ', 98, 200, 14)}${tag(262, 112, 'きんせい', 262, 76, 14)}
    ${cap(246, '#33456c', 'でんぱで はかる')}`);

  // ---------- 2012ねん ----------
  add('tyo-h-2012', '320 270', '2012ねん、1てんもんたんいを 1495おく9787まん700メートルと きめた', `${back('x-tyo-h-2012-s', 270, [[0, '#2f3f74'], [1, '#6f8fb8']])}${stars(320, 110, 26)}
    ${globe(34, 84, 20)}${sol('x-tyo-h-2012-o', 282, 80, 29)}
    <path d="M34 110V134M282 114V134" stroke="${WHITE}" stroke-width="3" stroke-dasharray="4 5"/>
    <path d="M14 138H306V186H14Z" fill="#a87a3c" transform="translate(3 5)" opacity=".5"/><rect x="14" y="134" width="292" height="50" rx="5" fill="#f2cf82"/><rect x="14" y="134" width="292" height="8" rx="4" fill="#fbe6b0"/><rect x="14" y="176" width="292" height="8" rx="4" fill="#d6a850"/><path d="${Array.from({ length: 32 }, (_, i) => `M${34 + i * 8} 134v${i % 5 ? 7 : 12}`).join('')}" stroke="#7a5a34" stroke-width="1.800"/><g class="lb">${T(160, 166, '1495おく9787まん700メートル', 17, INK, 'middle', 700)}</g>
    ${tagw(158, 80, '2012ねんに きめた', 142, 14.5)}
    <path d="M58 104H254" stroke="${WHITE}" stroke-width="3.600"/><path d="M46 104L60 96.500V111.500ZM250 104L236 96.500V111.500Z" fill="${WHITE}"/>
    ${tag(160, 206, '1てんもんたんい', null, null, 14)}
    ${cap(226, '#33456c', 'きょりの ものさしを きめた')}`);

  // ---------- ねんぴょう ----------
  const icon = [
    x => `${globe(x - 13, 0, 9)}${sol('x-tyo-h-table-a', x + 13, 0, 10, 0)}<path d="M${x - 3} 0H${x + 1}" stroke="${WHITE}" stroke-width="3"/>`,
    x => `${sol('x-tyo-h-table-b', x, 0, 19, 0)}<circle cx="${x - 7}" cy="-3" r="4" fill="${VEN}"/>`,
    x => `${clock(x - 12, -4, 12, 70)}${clock(x + 12, 6, 12, 110)}`,
    x => `<path d="M${x - 1} -21V8" stroke="#7a5a44" stroke-width="3"/><path d="M${x + 2} -20Q${x + 20} -10 ${x + 18} 4H${x + 2}ZM${x - 4} -15Q${x - 17} -6 ${x - 16} 4H${x - 4}Z" fill="${WHITE}"/><path d="M${x - 21} 8H${x + 22}Q${x + 18} 20 ${x + 10} 20H${x - 10}Q${x - 18} 19 ${x - 21} 8Z" fill="#a8703f"/>`,
    x => scope(x, 21, 0.78, -38),
    x => `<g transform="rotate(-24 ${x} 0)"><rect x="${x - 23}" y="-9" width="46" height="18" rx="3" fill="#f2cf82"/><path d="M${x - 16} -9v7M${x - 8} -9v10M${x} -9v7M${x + 8} -9v10M${x + 16} -9v7" stroke="#7a5a34" stroke-width="2"/></g>`,
  ];
  add('tyo-h-table', '320 330', 'ねんぴょう：むかし アリスタルコス、1639ねん ホロックス、1716ねん ハレー、1769ねん クック、1874ねん にほんでも、2012ねん きめる', `${back('x-tyo-h-table-s', 330, [[0, '#e9dfc6'], [1, '#d3dfe0']])}
    <path d="M54 62H266Q300 62 300 104T266 146H54Q22 146 22 188T54 230H292" stroke="#c4a878" stroke-width="0" fill="none"/>
    ${[['むかし', 'アリスタルコス', 'みつもり', '#6f8fb0'], ['1639', 'ホロックス', '', '#6f9a7c'], ['1716', 'ハレー', '', '#8f7fae'], ['1769', 'クック', '', '#4f94ac'], ['1874', 'にほん', '', '#c9785a'], ['2012', 'きめる', '', '#5f6f9c']].map(([y, a, b, c], i) => { const X = 54 + (i % 3) * 106, Y = 12 + Math.floor(i / 3) * 136; return `<rect x="${X - 47}" y="${Y + 3}" width="94" height="124" rx="14" fill="${INK}" opacity=".12"/><rect x="${X - 47}" y="${Y}" width="94" height="124" rx="14" fill="${c}"/><rect x="${X - 41}" y="${Y + 78}" width="82" height="40" rx="9" fill="${WHITE}"/><g class="lb">${T(X, Y + 22, y, 16, '#fff', 'middle', 700)}${b ? T(X, Y + 95, a, 11.5, INK, 'middle', 700) + T(X, Y + 111, b, 12, INK) : T(X, Y + 103, a, 14, INK, 'middle', 700)}</g><g transform="translate(0 ${Y + 51})">${icon[i](X)}</g>${i % 3 < 2 ? next(X + 50, Y + 52) : ''}`; }).join('')}
    ${cap(286, '#6f5a3f', 'たいようまでの きょりの ねんぴょう', 14)}`);

  // ---------- おやゆび ----------
  add('tyo-h-look', '320 290', 'おやゆびを たてて、みぎめと ひだりめで かわるがわる みると、うしろの けしきに たいして ずれる', `${back('x-tyo-h-look-s', 290, DAY)}${cloud(64, 40, 1.2)}${cloud(268, 58, 1)}<path d="M0 142Q70 112 160 130T320 116V290H0Z" fill="#a9c8a4"/><path d="M0 172Q160 156 320 170V290H0Z" fill="#8fbc7c"/>${tree(52, 166, 1.9)}${tree(268, 164, 1.9, '#4f8f72')}<path d="M136 162V126H184V162Z" fill="#f0dcb4"/><path d="M128 128L160 98L192 128Z" fill="#c9634e"/><rect x="152" y="140" width="16" height="22" fill="#8a6449"/>
    ${[[102, 0], [216, 0]].map(([x, o]) => `<g transform="translate(${x} 246)" opacity="${x === 102 ? 1 : 0.5}"><path d="M-26 0V-58Q-26 -70 -14 -72L-13 -108Q-12 -124 1 -124T15 -108V-72Q28 -70 28 -58V0Z" fill="#f3cfae"/><path d="M15 -72Q28 -70 28 -58V0H12Q18 -40 15 -72Z" fill="#e0b48e"/><path d="M-8 -108Q-7 -118 1 -118T9 -108V-100Q1 -96 -8 -100Z" fill="#fbe6d6"/><path d="M-22 -56H12M-22 -40H12M-22 -24H12" stroke="#d9a880" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
    <path d="M146 192H172" stroke="#e0803c" stroke-width="6"/><path d="M134 192L149 182V202ZM184 192L169 182V202Z" fill="#e0803c"/>
    ${tag(272, 90, 'うしろ', 186, 128, 14)}${tag(160, 24, 'みぎめ・ひだりめ', null, null, 14.5)}
    ${cap(246, GREEN, 'みる めを かえると ずれる')}`);

  // ---------- 日 と 火 ----------
  const fire = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0Q-36 -22 -20 -42Q-18 -32 -12 -30Q-14 -58 8 -74Q6 -54 18 -44Q22 -50 20 -56Q38 -36 30 -14Q28 -4 22 0Z" fill="#e2603a"/><path d="M-14 0Q-22 -16 -10 -28Q-8 -20 -3 -20Q-4 -36 7 -46Q6 -32 14 -26Q24 -14 14 0Z" fill="#f6a040"/><path d="M-6 0Q-10 -10 0 -20Q12 -10 7 0Z" fill="#fbe08a"/></g>`;
  add('tyo-w-hi', '320 280', 'たいようの「ひ（日）」と もえる「ひ（火）」は、もとは べつの ことば', `<rect width="160" height="280" fill="#8fc4e4"/><rect x="160" width="160" height="280" fill="#4a4468"/><path d="M0 200Q80 186 160 198V280H0Z" fill="#8fbc7c"/><path d="M160 198Q240 188 320 200V280H160Z" fill="#6a5a5c"/>${cloud(34, 128, 0.9)}${cloud(134, 34, 0.8)}
    ${rays(80, 68, 39, 52, 14, '#fbe39a', 5)}${sol('x-tyo-w-hi-o', 80, 68, 32, 0)}
    <circle cx="240" cy="82" r="58" fill="#f6a040" opacity=".18"/><path d="M212 122L268 108M212 108L268 122" stroke="#8a6449" stroke-width="10" stroke-linecap="round"/><path d="M212 122L240 115" stroke="#a87f58" stroke-width="10" stroke-linecap="round"/>${fire(238, 112, 1.15)}
    ${[[80, '日'], [240, '火']].map(([x, s]) => `<rect x="${x - 36}" y="142" width="72" height="80" rx="12" fill="${INK}" opacity=".15"/><rect x="${x - 36}" y="138" width="72" height="80" rx="12" fill="${WHITE}"/><g class="lb">${T(x, 199, s, 54, INK, 'middle', 700)}</g>`).join('')}
    <circle cx="160" cy="112" r="20" fill="#c9503a"/><path d="M149 106H171M149 118H171M167 99L153 125" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
    ${cap(236, '#7a4a42', 'おなじ「ひ」でも べつの ことば', 14)}`);

  // ---------- 日 の かたち ----------
  add('tyo-w-kanji', '320 280', 'かんじの 日は たいようの かたち。まんなかの てんは なかみが ある しるし', `${bg(280, '#c9ab84')}<path d="M0 40H320M0 118H320M0 196H320" stroke="#b8976c" stroke-width="3"/>
    <rect x="16" y="20" width="136" height="186" fill="${INK}" opacity=".14"/><rect x="12" y="16" width="136" height="186" fill="#fbf6e6"/><rect x="176" y="20" width="136" height="186" fill="${INK}" opacity=".14"/><rect x="172" y="16" width="136" height="186" fill="#fbf6e6"/><path d="M12 16H148V24H12ZM172 16H308V24H172Z" fill="#c9634e"/>
    ${rays(80, 96, 56, 63, 14, '#f6cf6a', 4.5)}<circle cx="80" cy="96" r="46" fill="#fbe39a"/><path d="M44 76Q62 48 92 52Q126 60 125 98Q120 138 82 141Q42 138 36 100Q36 86 44 76" stroke="${INK}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M72 92Q80 84 89 92Q92 102 81 105Q70 103 72 92Z" fill="${INK}"/>
    <g class="lb">${T(240, 134, '日', 104, INK, 'middle', 700)}</g>${next(157, 98, '#a8483c')}
    ${tag(80, 182, 'たいようの かたち', null, null, 13)}
    <path d="M-20 0L6 -7Q14 -8 22 0Q14 8 6 7Z" transform="translate(262 212) rotate(156)" fill="#3a3833"/><path d="M250 217L316 188" stroke="#8a5f3f" stroke-width="9" stroke-linecap="round"/>
    ${cap(236, '#6f4a34', 'まんなかの てんは なかみの しるし', 14)}`);
})();
