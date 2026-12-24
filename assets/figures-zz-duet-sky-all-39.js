// 説明図：そらとけしき その39（たいよう）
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

  // ---------- まわりと くらべる ----------
  const hill = (x, sky, g1, g2) => pan(x, 0, 159, 226, `<rect width="159" height="226" fill="${sky}"/><path d="M0 172Q50 146 104 164T159 158V226H0Z" fill="${g1}"/><path d="M0 194Q80 178 159 192V226H0Z" fill="${g2}"/><circle cx="79.500" cy="96" r="37" fill="#fbf1c4"/>`);
  add('tyo-compare', '320 270', 'おなじ いろでも、まわりの いろで ちがって みえる。あおい そらの なかの たいようは きいろっぽく みえる', `${bg(270, WHITE)}${hill(0, '#4a90cc', '#6fae7c', '#8fc48a')}${hill(161, '#e4d6a2', '#cfc08c', '#dccf9c')}
    <g class="lb"><path d="M160 26L79.500 72M160 26L240.500 72" stroke="${INK}" stroke-width="1.600"/><circle cx="79.500" cy="72" r="3" fill="${INK}"/><circle cx="240.500" cy="72" r="3" fill="${INK}"/></g>${tag(160, 24, 'おなじ いろ', null, null, 14.5)}
    ${tag(79.5, 206, 'きいろっぽく みえる？', null, null, 12.5)}${tag(240.5, 206, 'しろっぽく みえる？', null, null, 12.5)}
    ${cap(226, '#3f6f98', 'まわりと くらべて いろを みる')}`);

  // ---------- かみと えほん ----------
  add('tyo-look-color', '320 300', 'たいようは みないで、ひなたに おいた しろい かみの いろと、えほんの たいようの いろを くらべる', `${back('x-tyo-look-color-s', 300, DAY)}<path d="M0 86Q80 66 170 80T320 72V300H0Z" fill="#a9c8a4"/><path d="M0 108Q160 92 320 106V300H0Z" fill="#93bf80"/>${tree(24, 104, 1.5)}${tree(296, 100, 1.3, '#4f8f72')}<path d="M0 0H70L170 220H20Z" fill="#fff3b8" opacity=".35"/>
    ${shadow(148, 170, 30)}${person(148, 170, 3, { top: '#d9724a', bottom: '#4f6f8c', long: true })}
    <path d="M26 194L52 156H138L122 194Z" fill="#6f9a62" opacity=".6"/><path d="M22 188L48 150H134L118 188Z" fill="#ffffff"/><path d="M22 188H118L119 192H23Z" fill="#cfd8d4"/>
    <path d="M176 164Q208 148 242 162Q276 148 310 164V236Q276 222 242 236Q208 222 176 236Z" fill="#4f7fa8"/><path d="M181 160Q212 146 242 160V229Q212 216 181 230Z" fill="${WHITE}"/><path d="M305 160Q274 146 242 160V229Q274 216 305 230Z" fill="#f3ecdc"/><path d="M242 160Q236 156 230 154.500V222Q236 224 242 229Z" fill="#d8cfba" opacity=".6"/>
    ${rays(207, 186, 17, 24, 10, '#f2b92f', 3.6)}<circle cx="207" cy="186" r="13" fill="#f7ca45"/><circle cx="273" cy="186" r="19" fill="#d9503c"/><path d="M260 183Q263 173 273 171" stroke="#f0846c" stroke-width="3.600" stroke-linecap="round" fill="none"/><path d="M188 217Q208 208 234 214M250 214Q276 208 298 217" stroke="#8fbc7c" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${tag(70, 212, 'しろい かみ', 70, 180, 14)}${tag(253, 134, 'えほんの たいよう', null, null, 13)}${tag(243, 245, 'なにいろが おおい？', null, null, 13.5)}
    ${cap(256, GREEN, 'かみと えほんで くらべよう')}`);

  // ---------- 20ぶんの 1 ----------
  add('tyo-h-aristarchus', '320 260', 'むかしの みつもりは、ほんとうの きょりの 20ぶんの 1しか なかった', `${back('x-tyo-h-aristarchus-s', 260, NIGHT)}${stars(320, 216, 56)}
    ${sol('x-tyo-h-aristarchus-o', 286, 84, 27)}${globe(28, 98, 13)}
    <path d="M28 114V132M286 114V132" stroke="${WHITE}" stroke-width="2.500" stroke-dasharray="3 4"/>
    <rect x="26" y="132" width="262" height="22" rx="4" fill="${WHITE}"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${f1(28 + i * 12.9)}" y="134" width="12.900" height="18" fill="${i ? (i % 2 ? '#8fb4d4' : '#c9dce8') : '#ee8a34'}"/>`).join('')}
    ${tag(82, 54, 'むかしの みつもり', 34.5, 143, 14)}${tag(190, 182, 'ほんとう：20ばい とおい', 190, 146, 14)}
    ${cap(216, '#33456c', 'むかしは ちかすぎると おもって いた')}`);

  // ---------- まだ たりない はしご ----------
  const ladder = (x, y0, y1, w, c, d) => `<path d="M${x - w} ${y0}V${y1}M${x + w} ${y0}V${y1}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="${Array.from({ length: Math.max(1, Math.floor((y0 - y1) / 13)) }, (_, i) => `M${x - w} ${y0 - 7 - i * 13}H${x + w}`).join('')}" stroke="${d}" stroke-width="4"/>`;
  add('tyo-h-small', '320 310', 'ぼうえんきょうの じだいの みつもりも、ちきゅうの はんけいの やく 1まん5000ばい。まだ ちいさすぎた', `${back('x-tyo-h-small-s', 310, [[0, '#1f2f56'], [0.75, '#6f8fb8']])}${stars(320, 200, 50)}${sol('x-tyo-h-small-o', 160, 42, 28)}
    <circle cx="160" cy="620" r="400" fill="#8fc4e8" opacity=".25"/><circle cx="160" cy="620" r="390" fill="#4f94cc"/><path d="M36 262Q60 246 128 236Q190 226 250 244Q290 254 300 280H40Z" fill="#7fb878"/>
    ${ladder(160, 238, 116, 13, '#e8b35c', '#c98f3c')}${ladder(62, 249, 239, 12, '#e8b35c', '#c98f3c')}
    <path d="M160 108V76" stroke="${WHITE}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
    ${shadow(268, 252, 20)}${scope(246, 250, 1.35, -48)}
    ${tag(62, 212, 'むかし', 62, 240, 13.5)}${tag(76, 148, '1まん5000ばい', 147, 122, 13.5)}${tag(248, 92, 'まだ ちいさすぎ', 160, 92, 13.5)}
    ${cap(266, '#33456c', 'すこし とおく なったが まだ たりない', 14)}`);

  // ---------- ホロックス ----------
  add('tyo-h-horrocks', '320 280', '1639ねん、ホロックスが きんせいが たいようの まえを とおるのを みて、9570まんキロと みつもった', `${back('x-tyo-h-horrocks-s', 280, [[0, '#7fa8c4'], [1, '#e9e0c4']])}${cloud(60, 40, 1.2)}<path d="M0 166Q80 146 170 160T320 150V280H0Z" fill="#a8b88c"/><path d="M0 192Q160 178 320 190V280H0Z" fill="#8fa876"/><path d="M4 178V150L20 136L36 150V180ZM36 180V156H52V180Z" fill="#c4ab8c"/><path d="M0 152L20 132L40 152Z" fill="#8a6450"/>
    ${sol('x-tyo-h-horrocks-o', 226, 84, 54)}<circle cx="198" cy="76" r="6.500" fill="${VEN}"/>
    ${shadow(44, 218, 26)}${shadow(108, 220, 26)}${gent(44, 218, 2.7, '#4f6f5c', { hair: '#6f4f38', long: true })}${scope(108, 220, 1.7, -42)}
    ${tag(48, 94, 'ホロックス', null, null, 14)}${tag(213, 184, '1639ねん：9570まんキロ', null, null, 12.5)}
    ${cap(236, '#6f5a3f', 'きんせいを みて みつもった')}`);

  // ---------- むきの ずれ ----------
  add('tyo-h-parallax', '320 280', 'はなれた 2かしょから みると、むきが すこし ずれる。とおいほど ずれは ちいさい', `${back('x-tyo-h-parallax-s', 280, NIGHT)}${stars(320, 236, 40)}
    <path d="M44 58L290 118L44 178" stroke="#a9d4ee" stroke-width="3" fill="none"/><path d="M44 58L128 118L44 178" stroke="#f6a86a" stroke-width="3.600" fill="none"/>
    <path d="M128 118L105 101.500A28 28 0 0 0 105 134.500Z" fill="#f6a86a" opacity=".85"/><path d="M290 118L242 106.300A49 49 0 0 0 242 129.700Z" fill="#a9d4ee" opacity=".85"/>
    <circle cx="128" cy="118" r="13" fill="#d9603c"/><path d="M118 115Q120 107 128 106" stroke="#f6a88c" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="290" cy="118" r="14" fill="#f2c24a"/><path d="M280 114Q282 107 290 106" stroke="#fbe8a8" stroke-width="3" stroke-linecap="round" fill="none"/>
    <circle cx="44" cy="58" r="17" fill="#4f8f72"/><circle cx="44" cy="178" r="17" fill="#4f8f72"/><g class="lb">${T(44, 64, 'ア', 17, '#fff', 'middle', 700)}${T(44, 184, 'イ', 17, '#fff', 'middle', 700)}</g>
    ${tag(140, 34, 'ちかい：ずれ おおきい', 110, 112, 13.5)}${tag(222, 202, 'とおい：ずれ ちいさい', 252, 122, 13.5)}
    ${cap(236, '#33456c', 'とおいほど ずれが ちいさい')}`);

  // ---------- ハレー ----------
  add('tyo-h-halley', '320 290', 'ハレーは、きんせいが たいようの まえを とおる じこくを とおく はなれた 2かしょで はかれば よいと かんがえた', `${room(290, 206, '#d9c4a0', '#a87f58')}<path d="M0 60H104V66H0ZM0 6H104V12H0Z" fill="#8a6449"/>${[[6, 20, '#7a4a42'], [18, 26, '#4f6f8c'], [31, 18, '#4f7f6c'], [42, 24, '#b08a4a'], [56, 20, '#6f5a7c'], [70, 26, '#7a4a42'], [83, 22, '#4f6f8c']].map(([x, h, c]) => `<rect x="${x}" y="${60 - h * 1.7}" width="11" height="${h * 1.7}" rx="1.500" fill="${c}"/>`).join('')}
    <circle cx="92" cy="146" r="4" fill="#2f4474"/><circle cx="102" cy="134" r="6" fill="#2f4474"/><rect x="106" y="12" width="206" height="186" rx="26" fill="#2f4474"/><svg x="106" y="12" width="206" height="186" viewBox="0 0 206 186">${stars(200, 180, 26)}</svg>
    ${sol('x-tyo-h-halley-o', 258, 68, 34)}<circle cx="243" cy="62" r="4" fill="${VEN}"/><circle cx="243" cy="75" r="4" fill="${VEN}"/>
    ${globe(174, 128, 44)}${[[148, 104], [202, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="4.500" fill="#d9503c"/>`).join('')}<path d="M148 104L136 70M202 150L236 162" stroke="${WHITE}" stroke-width="2.500"/>${clock(134, 56, 18, 70)}${clock(252, 164, 18, 110)}
    ${shadow(50, 236, 30)}${gent(50, 236, 3, '#7a6aa0', { hair: '#4a382c', long: true })}
    ${tag(50, 94, 'ハレー', null, null, 14)}${tag(176, 222, '1716ねん', null, null, 14)}
    ${cap(246, '#5a4334', '2かしょで じこくを はかる')}`);

  // ---------- すじが ずれる ----------
  const track = (y, d) => `<path d="M50 ${y - d}L214 ${y + d}" stroke="#8a4a24" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>${[82, 134, 186].map(x => `<circle cx="${x}" cy="${f1(y - d + (x - 50) / 164 * d * 2)}" r="9" fill="${VEN}"/>`).join('')}`;
  add('tyo-h-transit', '320 280', 'きんせいが たいようの まえを とおる。みる ばしょで とおる すじが ずれる', `${back('x-tyo-h-transit-s', 280, [[0, '#0f1a34'], [1, '#33456c']])}${stars(320, 236, 60)}${sol('x-tyo-h-transit-o', 132, 118, 90)}
    ${track(94, 5)}${track(138, 5)}
    ${tag(272, 82, 'ばしょ ア', 214, 99, 14)}${tag(272, 162, 'ばしょ イ', 214, 143, 14)}
    ${cap(236, '#7a4a2c', 'みる ばしょで すじが ずれる')}`);

  // ---------- 2かいが くみ ----------
  add('tyo-h-pairs', '320 280', 'きんせいの たいようめん つうかは 8ねん はなれた 2かいが くみ。つぎは 100ねん いじょう あと', `${back('x-tyo-h-pairs-s', 280, NIGHT)}${stars(320, 236, 44)}
    ${[['1631', '1639'], ['1761', '1769'], ['1874', '1882'], ['2004', '2012']].map(([a, b], i) => { const x = 41 + i * 79.3; return `<rect x="${f1(x - 32)}" y="42" width="64" height="184" rx="16" fill="#5f7fac" opacity=".75"/>${[[74, a, -7], [166, b, 6]].map(([y, s, d], k) => `${sol(`x-tyo-h-pairs-${i}${k}`, f1(x), y, 19, 0)}<circle cx="${f1(x + d)}" cy="${y + d * 0.7}" r="3.600" fill="${VEN}"/><g class="lb">${T(f1(x), y + 38, s, 15, '#fff', 'middle', 700)}</g>`).join('')}<path d="M${f1(x)} 118V142" stroke="#f6c86a" stroke-width="3"/>${tag(f1(x), 130, '8ねん', null, null, 12.5)}${i < 3 ? next(f1(x + 36.2), 134, '#f6c86a') : ''}`; }).join('')}
    ${tag(160, 22, 'つぎは 100ねん いじょう あと', null, null, 13.5)}
    ${cap(236, '#33456c', '8ねん はなれた 2かいが くみ')}`);

  // ---------- クックの ふね ----------
  add('tyo-h-cook', '320 280', '1769ねん、クックの たんけんたいが たいへいようで かんそく。きんせいが くろい しずくのように のびて、じこくが はっきり しない', `${back('x-tyo-h-cook-s', 280, [[0, '#7fbede'], [0.6, '#e4efe4']])}${cloud(46, 36, 1.3)}<path d="M0 154H320V280H0Z" fill="#3f8fae"/><path d="M0 154H320V162H0Z" fill="#7fc0cc"/>
    <path d="M90 60V166M58 78V166M124 82V164" stroke="#7a5a44" stroke-width="5" stroke-linecap="round"/><path d="M66 70Q92 80 114 70Q122 94 114 116Q90 106 66 116Q74 94 66 70Z" fill="${WHITE}"/><path d="M96 75Q106 74 114 70Q122 94 114 116Q104 112 94 111Q102 94 96 75Z" fill="#d9dccc"/><path d="M36 86Q54 94 68 86Q74 106 68 126Q52 118 36 126Q42 106 36 86Z" fill="#f3eedc"/><path d="M112 90Q126 96 138 90Q144 108 138 126Q124 120 112 126Q118 108 112 90Z" fill="#e6e2d0"/><path d="M64 120Q90 112 118 120V146Q92 138 64 146Z" fill="${WHITE}"/><path d="M90 58L108 52L90 47Z" fill="#c9503a"/><path d="M20 150H40V158H132L154 146Q150 184 128 190H50Q28 186 20 150Z" fill="#9a6a44"/><path d="M26 172Q32 186 50 190H128Q142 186 148 172Z" fill="#74492f"/><path d="M22 160H150" stroke="#e0b46a" stroke-width="4"/><path d="M14 190q10 -7 20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="#8fd0d8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M190 194q8 -6 16 0t16 0M260 178q8 -6 16 0t16 0M210 222q8 -6 16 0t16 0" stroke="#7fc0cc" stroke-width="4" stroke-linecap="round" fill="none"/>
    <defs><clipPath id="x-tyo-h-cook-c"><circle cx="236" cy="88" r="68"/></clipPath></defs><circle cx="236" cy="88" r="75" fill="#c9a052"/><circle cx="236" cy="88" r="71" fill="#8a6a34"/><g clip-path="url(#x-tyo-h-cook-c)"><rect x="160" y="10" width="152" height="156" fill="#1f2440"/><g transform="translate(4 -4) translate(224 86) scale(1.15) translate(-224 -86)">${sol('x-tyo-h-cook-o', 256, 128, 78, 0)}<circle cx="224" cy="86" r="17" fill="#1f2440"/><path d="M219 57Q214 65 219 71Q224 76 233 79L215 92Q214 83 211 78Q206 72 198 74L200 52Z" fill="#1f2440"/></g></g>
    ${tag(84, 212, 'クックの ふね', null, null, 14)}${tag(250, 184, 'くろい しずく', 224, 90, 14)}
    ${cap(236, '#2f5f7c', 'くろい しずくで じこくが ずれた')}`);
})();
