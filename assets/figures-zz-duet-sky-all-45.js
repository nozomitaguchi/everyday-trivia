// 説明図：そらとけしき その45（はなび）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), f2 = n => +n.toFixed(2);
  const back = (id, h, stops, y = 0) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect y="${y}" width="320" height="${h}" fill="url(#${id})"/>`;
  const dots = (pts, r, c) => `<path d="${pts.map(([x, y]) => `M${x} ${y}h0`).join('')}" stroke="${c}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
  const cap = (y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="44" fill="${c}"/>${tag(160, y + 22, s, null, null, z)}`;
  const two = (x, y, a, b, c = INK, z = 12.5) => { const w = Math.max(...[a, b].map(s => [...s].reduce((n, k) => n + (k === ' ' ? 0.35 : 1), 0))) * z + 18; return `<g class="lb"><rect x="${f1(x - w / 2)}" y="${y - 20}" width="${f1(w)}" height="40" rx="12" fill="${WHITE}"/>${T(x, y - 4, a, z, c, 'middle', 700)}${T(x, y + 13, b, z)}</g>`; };
  const stars = (w, h, n, c = '#fbf3d0') => { const a = [[], []]; for (let i = 0; i < n; i++) a[i % 3 ? 0 : 1].push([f1(4 + ((i + 1) * 0.75488 % 1) * (w - 8)), f1(4 + ((i + 1) * 0.56984 % 1) * (h - 8))]); return dots(a[0], 0.9, c) + dots(a[1], 1.5, c); };
  const pan = (x, y, w, h, s) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const arms = (d, c, h) => `<path d="${d}" stroke="${c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${h.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f3cfae"/>`).join('')}`;
  const burst = (x, y, r, cs, n = 24, o = 0.2) => {
    const ring = (q, k, w, c, t = 0, a = 1) => { const L = 2 * Math.PI * q * r / k; return `<circle r="${f2(q * r)}" stroke="${c}" stroke-width="${f1(w)}" stroke-dasharray="${f2(t)} ${f2(L - t)}"${t ? ` opacity="${a}"` : ` stroke-linecap="round"`}/>`; };
    return `<g transform="translate(${x} ${y})"><circle r="${f1(r * 1.12)}" fill="${cs[0]}" opacity="${o}"/><circle r="${f1(r * 0.6)}" fill="${cs[0]}" opacity="${o}"/><g fill="none">${ring(0.6, n, r * 0.72, cs[0], Math.max(1, r * 0.024), 0.75)}${ring(0.36, n / 2, r * 0.3, WHITE, Math.max(1, r * 0.03), 0.6)}${ring(1, n, r * 0.1, cs[0])}<g transform="rotate(${f1(180 / n)})">${ring(0.76, n, r * 0.075, cs[1] || cs[0])}</g>${ring(0.5, n / 2, r * 0.075, cs[2] || cs[1] || cs[0])}</g><circle r="${f1(r * 0.12)}" fill="${WHITE}" opacity=".9"/></g>`;
  };
  const rear = (x, y, s, o = {}) => { const h = o.hair || '#4a372c', c = o.top || '#4f6f9c'; return `${person(x, y, s, o)}<g transform="translate(${x} ${y}) scale(${s})">${o.robe ? `<path d="M-7 -15H7L8 -3H-8Z" fill="${c}"/><path d="M-7.300 -17.500H7.300V-13.300H-7.300Z" fill="${o.robe}"/><path d="M-3.500 -18H3.500V-12.800H-3.500Z" fill="${WHITE}" opacity=".45"/>` : ''}<path d="M-3 -25H3V-22H-3Z" fill="#e4bb98"/><circle cx="-8.400" cy="-30" r="1.800" fill="#e4bb98"/><circle cx="8.400" cy="-30" r="1.800" fill="#e4bb98"/><path d="M-8.800 -31C-9.600 -38 -5.500 -41.200 0 -41.200S9.600 -38 8.800 -31C8.600 -26 5 -22.800 0 -22.800S-8.600 -26 -8.800 -31Z" fill="${h}"/>${o.bun ? `<circle cy="-41" r="4.200" fill="${h}"/><circle cx="3.500" cy="-39" r="1.800" fill="#e8909c"/>` : ''}</g>`; };
  const ball = (id, x, y, r) => `<defs><radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ecc994"/><stop offset=".6" stop-color="#c1915a"/><stop offset="1" stop-color="#8a5f38"/></radialGradient></defs><g transform="translate(${x} ${y}) scale(${f2(r / 50)})"><path d="M-10 -48V-60Q0 -72 10 -60V-48" stroke="#e9dcc0" stroke-width="6" fill="none"/><circle r="50" fill="url(#${id})"/><path d="M-48 -12Q0 10 48 -12M-46 18Q0 36 46 18M-28 -41Q-40 0 -24 43M28 -41Q40 0 24 43M0 -50V50" stroke="#a87840" stroke-width="3" fill="none" opacity=".6"/><path d="M-8 -50H8V-43H-8Z" fill="#7a5230"/></g>`;
  const RED = ['#f0705c', '#ffb09a', '#ffe0c4'], YEL = ['#f7d451', '#ffeb9c', '#fff6d0'], GRN = ['#63c98a', '#b4ecbe', '#eefbd8'], ORG = ['#f59a3c', '#ffc67c', '#ffe9b8'], GLD = ['#e6b04a', '#f6d68a', '#fff0c4'], SLV = ['#dfe8f4', '#ffffff', '#ffffff'], PUR = ['#b07be0', '#dcb8f6', '#f6e6ff'], MIX = ['#f58a6a', '#f7d451', '#8fd0f0'];
  const hills = (y, a, b, h) => `<path d="M0 ${y}Q60 ${y - 26} 130 ${y - 6}T250 ${y - 14}T320 ${y - 8}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y - 2} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  const spark = (x, y, r, c = '#ffd860') => `<circle cx="${x}" cy="${y}" r="${f1(r * 1.3)}" fill="${c}" opacity=".3"/><path transform="translate(${x} ${y}) scale(${f2(r / 10)})" d="M0 -11L2.500 -3.500L9 -7L4.500 -.5L11 3L3.500 3.500L3 11L-1.500 4.500L-8 8L-5 1L-11 -3L-3.500 -3.500Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${f1(r * 0.35)}" fill="${WHITE}"/>`;
  const senko = (x, y0, y1, r = 0, c = ['#ffd35c', '#f2782e']) => `<path d="M${x} ${y0}V${y1}" stroke="#d9709c" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y0}V${y1}" stroke="#f7d070" stroke-width="5" stroke-dasharray="4 9"/><path d="M${x + 1.5} ${y0}V${y1}" stroke="#8f3f6a" stroke-width="1.500" opacity=".5"/>${r ? `<circle cx="${x}" cy="${y1 + r * 0.8}" r="${f1(r * 2.3)}" fill="${c[1]}" opacity=".25"/><circle cx="${x}" cy="${y1 + r * 0.8}" r="${r}" fill="${c[1]}"/><circle cx="${f1(x - r * 0.2)}" cy="${f1(y1 + r * 0.6)}" r="${f1(r * 0.6)}" fill="${c[0]}"/>` : ''}`;
  const twig = (x, y, a, l, d) => { const p = [f1(x + l * Math.cos(a)), f1(y + l * Math.sin(a))]; return `M${f1(x)} ${f1(y)}L${p[0]} ${p[1]}` + (d ? [-0.62, 0, 0.62].map(k => twig(p[0], p[1], a + k, l * 0.52, d - 1)).join('') : ''); };
  const matsu = (x, y, r0, l, n, d, w, c = '#ffd860') => `<path d="${Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n + (i % 2 ? 0.1 : -0.08); return twig(x + r0 * Math.cos(a), y + r0 * Math.sin(a), a, l * (i % 3 ? 1 : 0.8), d); }).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const edo = (x, y, s, o = {}) => `${person(x, y, s, { hair: '#3a302a', ...o })}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -14H7L8 -2.500H-8Z" fill="${o.top}"/><path d="M1 -14L7 -14L8 -2.500H3Z" fill="${INK}" opacity=".12"/><path d="M-3.500 -23.800L1 -14.500L3.500 -23.800" stroke="${WHITE}" stroke-width="1.700" fill="none"/><path d="M-7.200 -16H7.200V-13H-7.200Z" fill="${o.obi || '#4a4038'}"/>${o.haori ? `<path d="M-7 -23Q-9.500 -14 -9 -4H-4.500L-3 -23.500ZM7 -23Q9.500 -14 9 -4H4.500L3 -23.500Z" fill="${o.haori}"/>` : ''}${o.cap || '<path d="M-5.500 -36.500Q-4.500 -41 0 -41T5.500 -36.500Q0 -38 -5.500 -36.500Z" fill="#e4bb98"/><path d="M-1.600 -44Q0 -45.500 1.600 -44L1.400 -38.500H-1.400Z" fill="#3a302a"/>'}</g>`;
  // きの はし（りょうごくばし）：x0 から x1、まんなかが h たかい
  const wood = (x0, x1, y, h, c = ['#a87a50', '#7d5636', '#5c3d28']) => {
    const m = (x0 + x1) / 2, at = t => [f1(x0 + (x1 - x0) * t), f1(y - 4 * h * t * (1 - t))], arc = d => `M${x0} ${y + d}Q${m} ${y - 2 * h + d} ${x1} ${y + d}`;
    const ts = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9];
    return `<path d="${ts.map(t => { const [x, q] = at(t); return `M${x - 7} ${q + 4}V${y + 34}M${x + 7} ${q + 4}V${y + 34}M${x - 11} ${f1(q + 20)}H${x + 11}`; }).join('')}" stroke="${c[2]}" stroke-width="5"/><path d="${arc(0)}V${y + 11}Q${m} ${y - 2 * h + 11} ${x0} ${y + 11}Z" fill="${c[1]}"/><path d="${arc(0)}V${y + 4}Q${m} ${y - 2 * h + 4} ${x0} ${y + 4}Z" fill="${c[0]}"/><path d="${arc(-15)}" stroke="${c[0]}" stroke-width="4" fill="none"/><path d="${arc(-8)}" stroke="${c[1]}" stroke-width="2.500" fill="none"/><path d="${Array.from({ length: 15 }, (_, i) => { const [x, q] = at((i + 0.5) / 15); return `M${x} ${q + 1}V${f1(q - 17)}`; }).join('')}" stroke="${c[1]}" stroke-width="3"/>`;
  };
  // かわの ひかり
  const glint = (y, h, c, n = 12) => `<path d="${Array.from({ length: n }, (_, i) => `M${f1(8 + ((i + 1) * 0.618 % 1) * 270)} ${f1(y + ((i + 1) * 0.382 % 1) * h)}h${14 + i * 7 % 18}`).join('')}" stroke="${c}" stroke-width="2.500" stroke-linecap="round" opacity=".45"/>`;
  // こぶね（ちょうちん つき）
  const boat = (x, y, s, c = '#8a5f40') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -18V-4M22 -18V-4" stroke="#5c3d28" stroke-width="2"/><path d="M-27 -17Q0 -26 27 -17L25 -14H-25Z" fill="#5c3d28"/><path d="M-16 -13h7v8h-7ZM-3.500 -13h7v8h-7ZM9 -13h7v8h-7Z" fill="#f4c25c"/><path d="M-36 -8Q-30 -3 -18 -3H20Q32 -3 38 -10L30 7H-26Z" fill="${c}"/><path d="M-30 1H33L30 7H-26Z" fill="#5c3d28"/></g>`;
  const pipe = (x, y, w = 20, h = 34) => `<path d="M${x - w / 2} ${y - h}H${x + w / 2}V${y}H${x - w / 2}Z" fill="#7a7f8c"/><path d="M${x + w * 0.2} ${y - h}H${x + w / 2}V${y}H${x + w * 0.2}Z" fill="#565b68"/><ellipse cx="${x}" cy="${y - h}" rx="${w / 2}" ry="${f1(w * 0.18)}" fill="#33363f"/>`;
  // てもちはなび：もつ ところから さきへ
  const temo = (x, y, rot, s = 1, c = '#d9709c') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 4V-24" stroke="#cfc6b2" stroke-width="3" stroke-linecap="round"/><path d="M0 -20V-48" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M0 -20V-48" stroke="#f7d070" stroke-width="7" stroke-dasharray="4 7"/><ellipse cy="-78" rx="24" ry="32" fill="#ffc25c" opacity=".25"/><path d="M0 -52V-110M0 -52L-9 -106M0 -52L10 -104M0 -52L-18 -96M0 -52L19 -94M0 -52L-24 -80M0 -52L25 -78" stroke="#ffd860" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="26 4 8 5"/><path d="M0 -50L-6 -66L-2 -62L0 -76L3 -62L7 -66Z" fill="#fff6d0"/></g>`;
  const NIGHT = [[0, '#141b3a'], [1, '#4a4c7c']];
  const speak = (x, y, w, s, c, tx, ty, z = 17) => `<g class="lb"><path d="M${x - 9} ${y + 12}L${tx} ${ty}L${x + 9} ${y + 12}Z" fill="${WHITE}"/><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="${WHITE}"/>${T(x, y + z * 0.36, s, z, c, 'middle', 700)}</g>`;

  // ---------- 1733ねん ----------
  add('fwh-1733', '320 312', '1733ねん 5がつ 28にち、かぎやが りょうごくで おおはなびを あげた。えどの うちあげはなびの はじまりと される', `${back('x-fwh-1733-s', 190, NIGHT)}${stars(320, 130, 30)}<path d="M0 176Q50 164 110 172T220 168T320 174V196H0Z" fill="#2c3558"/><path d="M0 188H320V270H0Z" fill="#33466e"/>
    <ellipse cx="160" cy="214" rx="90" ry="16" fill="#f59a3c" opacity=".22"/>${glint(198, 40, '#f7c27a', 14)}
    ${burst(160, 94, 60, ORG, 26, 0.18)}${wood(-14, 334, 196, 15)}
    ${boat(64, 228, 0.9)}${boat(262, 232, 1)}
    <path d="M0 262Q160 246 320 262V270H0Z" fill="#4a4a4c"/>
    ${rear(118, 276, 1.5, { top: '#5f7fa8', robe: '#c9a85c', bottom: '#5f7fa8' })}${rear(160, 280, 1.3, { top: '#c9735c', robe: '#f0d89a', bottom: '#c9735c', bun: 1 })}${rear(202, 276, 1.5, { top: '#6f8f6a', robe: '#8a4a42', bottom: '#6f8f6a' })}
    ${two(272, 66, 'かぎや', 'おおはなび', '#a8602c', 13)}${tag(52, 160, 'りょうごく', 84, 186, 13)}
    ${cap(268, '#3a3448', '1733ねん 5がつ 28にち', 16)}${tag(160, 14, 'えどの うちあげはなびの はじまりと される', null, null, 12)}`);

  // ---------- たまやと かぎや ----------
  add('fwh-tamaya', '320 300', '1810ねんに たまやが はじまった。りょうごくばしの かみてを たまや、しもてを かぎやが うけもった', `${back('x-fwh-tamaya-s', 126, NIGHT)}${stars(320, 100, 26)}<path d="M0 116Q80 106 160 114T320 112V134H0Z" fill="#2a3152"/><path d="M0 126H320V256H0Z" fill="#3a5078"/><path d="M0 126H320V134H0Z" fill="#53508a" opacity=".5"/>
    <ellipse cx="72" cy="150" rx="50" ry="9" fill="#f7d451" opacity=".22"/><ellipse cx="250" cy="150" rx="50" ry="9" fill="#f0705c" opacity=".25"/>${glint(140, 100, '#9fb4d8', 16)}
    ${burst(60, 56, 41, YEL, 22)}${burst(260, 56, 41, RED, 22)}
    <path d="M146 126L118 256H102V262H222V256H202L176 126Z" fill="#2c3c60" opacity=".55"/><path d="M147 122H173L206 256H114Z" fill="#a87a50"/><path d="M167 122H173L206 256H186Z" fill="#8a623e"/><path d="M145 134H175M142 146H178M139 160H182M135 177H186M130 197H191M124 222H198" stroke="#7d5636" stroke-width="2"/><path d="M146 112L112 238M174 112L208 238" stroke="#c4976a" stroke-width="5" stroke-linecap="round"/><path d="M146 112V126M141 130V146M134 156V174M126 186V206M114 230V256M174 112V126M179 130V146M186 156V174M194 186V206M206 230V256" stroke="#7d5636" stroke-width="4"/>
    ${boat(56, 184, 1.05)}${boat(262, 184, 1.05)}
    <path d="M20 206H84" stroke="#cfe0f2" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M82 197L96 206L82 215Z" fill="#cfe0f2" opacity=".7"/><path d="M226 206H290" stroke="#cfe0f2" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M288 197L302 206L288 215Z" fill="#cfe0f2" opacity=".7"/>
    ${two(56, 238, 'たまや', 'かみて', '#a8742c', 14)}${two(264, 238, 'かぎや', 'しもて', '#b0483c', 14)}${tag(160, 96, 'りょうごくばし', 160, 140, 13)}
    ${cap(256, '#3a3448', '1810ねん たまやが はじまる', 15.5)}`);

  // ---------- 1843ねん ----------
  add('fwh-1843', '320 300', 'たまやは 1843ねんに かじを だして えどを おわれ、いちだいで おわった', `${back('x-fwh-1843-s', 200, [[0, '#8a86a0'], [1, '#e8c8a4']])}<path d="M0 150Q70 132 150 146T320 138V206H0Z" fill="#a39a9c"/><path d="M0 196H320V300H0Z" fill="#c9b48e"/><path d="M0 196H320V203H0Z" fill="#b09a74"/><path d="M196 196L320 226V256H150Q210 226 172 196Z" fill="#dcc9a4"/>
    <path d="M60 60Q30 40 52 18Q70 -6 104 6Q130 -10 156 8Q184 20 168 46Q160 62 130 58Z" fill="#6c6874" opacity=".75"/><path d="M70 64Q52 46 70 30Q88 14 108 26Q134 20 138 42Q136 58 116 62Z" fill="#8f8a94" opacity=".8"/>
    <path d="M66 78Q56 52 74 34Q74 50 84 54Q84 30 104 18Q102 40 114 48Q122 40 122 28Q142 50 132 78Z" fill="#ee7a34"/><path d="M80 78Q74 62 86 54Q92 62 98 60Q98 46 106 40Q110 54 118 58Q124 68 116 78Z" fill="#ffd35c"/>
    <path d="M28 108H170V204H28Z" fill="#b8946a"/><path d="M36 122H162V204H36Z" fill="#5a4030"/><path d="M36 150H100V204H36Z" fill="#9a744c"/><path d="M48 150V204M62 150V204M76 150V204M90 150V204" stroke="#7a5838" stroke-width="2"/>
    <path d="M10 112L38 66H160L188 112Z" fill="#59626e"/><path d="M52 70L36 108M82 70L76 108M116 70L120 108M146 70L162 108" stroke="#474f5a" stroke-width="3"/><path d="M8 110H190V118H8Z" fill="#3f4650"/>
    <rect x="58" y="78" width="82" height="36" rx="4" fill="#5a3a26"/><rect x="62" y="82" width="74" height="28" rx="2" fill="#e6c890"/><g class="lb">${T(99, 103.500, 'たまや', 20, INK, 'middle', 700)}</g><path d="M36 122H162V142Q99 148 36 142Z" fill="#7f4a5c"/><path d="M78 122V145M120 122V145" stroke="#5a4030" stroke-width="2"/>
    ${shadow(244, 246, 26)}<g transform="translate(-12 14)"><path d="M222 176Q210 160 226 150Q246 144 252 160L250 180Z" fill="#5f8f74"/><path d="M226 150Q220 142 228 138L234 148L242 140Q248 146 240 152Z" fill="#78a88a"/></g>${edo(244, 246, 2.3, { top: '#6f7f98', obi: '#4a4038', mouth: 'M-1.600 -26.800Q0 -28 1.600 -26.800', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L1 -19', '#6f7f98', [[-8.9, -12.2], [-0.5, -19]]) })}<path d="M226 184Q238 192 248 199" stroke="#5f8f74" stroke-width="5" stroke-linecap="round"/>
    ${arrow(306, 212, 90, 22, '#e09d62', 9)}
    ${tag(196, 34, 'かじ', 126, 56, 14)}${tag(252, 126, 'いちだいで おわる', null, null, 12.5)}
    ${cap(256, '#5a4a4a', '1843ねん かじで えどを はなれる', 14.5)}`);

  // ---------- 1978ねんから ----------
  add('fwh-1978', '320 310', 'りょうごくの かわびらきは 1978ねんから すみだがわ はなびたいかいと なまえを かえた', `${back('x-fwh-1978-s', 160, NIGHT)}${stars(320, 80, 16)}
    ${burst(62, 58, 42, GRN, 20)}${burst(254, 52, 44, PUR, 20)}${burst(160, 68, 54, MIX, 24)}
    <path d="M0 116H26V104H54V128H78V110H104V132H136V122H158V136H190V114H214V130H238V100H266V124H292V112H320V170H0Z" fill="#2a3054"/><path d="${[[6, 124], [16, 134], [34, 112], [44, 124], [34, 134], [84, 118], [94, 128], [142, 130], [196, 122], [206, 132], [246, 108], [256, 120], [246, 130], [298, 120], [308, 130], [112, 140], [170, 144], [226, 138], [278, 134]].map(([x, y]) => `M${x} ${y}h5`).join('')}" stroke="#f4d58a" stroke-width="5"/>
    <path d="M0 154H320V212H0Z" fill="#30436c"/><ellipse cx="62" cy="176" rx="40" ry="7" fill="#63c98a" opacity=".28"/><ellipse cx="160" cy="180" rx="50" ry="8" fill="#f58a6a" opacity=".3"/><ellipse cx="254" cy="176" rx="40" ry="7" fill="#b07be0" opacity=".3"/>${glint(166, 40, '#a9bce0', 16)}
    <path d="M0 146H320V153H0Z" fill="#7f9fb4"/><path d="M0 153H320V157H0Z" fill="#4f6f86"/><path d="M4 146Q54 112 104 146M108 146Q160 112 212 146M216 146Q266 112 316 146" stroke="#7f9fb4" stroke-width="5" fill="none"/><path d="M29 134V146M54 129V146M79 134V146M134 134V146M160 129V146M186 134V146M241 134V146M266 129V146M291 134V146" stroke="#7f9fb4" stroke-width="2.500"/><path d="M100 157H112V174H100ZM208 157H220V174H208Z" fill="#5a7488"/>
    ${boat(54, 200, 0.95, '#a8604a')}${boat(258, 200, 1, '#a8604a')}
    <path d="M0 210H320V266H0Z" fill="#4a5a78"/><path d="M0 210H320V214H0Z" fill="#6a7a98"/>
    ${two(72, 240, 'りょうごくの', 'かわびらき', INK, 13)}<circle cx="146" cy="240" r="12" fill="${WHITE}"/>${next(143, 240)}${two(236, 240, 'すみだがわ', 'はなびたいかい', '#b0483c', 14)}
    ${cap(266, '#333a58', '1978ねんから なまえが かわる', 15)}`);

  // ---------- たまやー ----------
  add('fwh-look', '320 300', 'みてみよう。はなびの ときに「たまやー」「かぎやー」と こえを かけて みる', `${back('x-fwh-look-s', 220, NIGHT)}${stars(320, 160, 30)}${burst(160, 78, 74, RED, 28, 0.17)}${burst(34, 40, 24, YEL, 16)}${burst(290, 44, 26, GRN, 16)}
    ${hills(206, '#2c3458', '#34445a', 256)}<path d="M0 226Q160 210 320 226V256H0Z" fill="#46603f"/>
    ${rear(98, 266, 2.7, { top: '#4f6f9c', robe: '#e0b85c', bottom: '#4f6f9c', arm: arms('M-6 -21.500L-9 -28M6 -21.500L9 -28', '#4f6f9c', [[-8.6, -29.5], [8.6, -29.5]]) })}${rear(162, 262, 1.8, { top: '#e8a0ac', robe: '#c9634e', bottom: '#e8a0ac', bun: 1, arm: arms('M-6 -21.500L-15 -31M6 -21.500L15 -31', '#e8a0ac', [[-16, -32.5], [16, -32.5]]) })}${rear(226, 266, 2.5, { top: '#5f8f7c', robe: '#f0e2c0', bottom: '#5f8f7c', hair: '#5f4030' })}
    ${speak(56, 128, 96, 'たまやー！', '#c0503c', 84, 158)}${speak(264, 128, 96, 'かぎやー！', '#3f7a5c', 240, 162)}
    ${cap(256, '#33423a', 'こえを かけて みよう', 15.5)}`);

  // ---------- えんか ----------
  add('fww-enka', '320 290', 'ほうりつなどの かたい ことばでは、はなびを「えんか」と いう', `${bg(290, '#d8cdb4')}<path d="M0 0H146V246H0Z" fill="#1c2448"/>${pan(0, 0, 146, 246, `${stars(146, 160, 16)}${burst(73, 88, 56, ORG, 24)}<path d="M0 196Q40 184 80 192T146 188V246H0Z" fill="#2c3a50"/>${rear(56, 240, 1.4, { top: '#c9735c' })}${rear(92, 240, 1.1, { top: '#5f9fb8' })}`)}
    <path d="M146 206H320V246H146Z" fill="#8a5f42"/><path d="M146 206H320V212H146Z" fill="#b0845c"/>
    <path d="M160 22H306V28H160ZM160 74H306V80H160Z" fill="#8a5f42"/><path d="M168 74V36H182V74ZM184 74V40H196V74ZM216 74V34H232V74ZM234 74V38H246V74Z" fill="#7f4a42"/><path d="M198 74V34H214V74ZM256 74V36H272V74ZM274 74V40H288V74Z" fill="#4f6a86"/><path d="M171 44h8M201 42h10M219 42h10M259 44h10" stroke="#e6cf9a" stroke-width="3"/>
    <path d="M178 212L188 108H288L298 212Z" fill="${INK}" opacity=".12"/><path d="M160 204L170 104Q206 94 236 106Q268 94 304 104L314 204Q272 194 237 208Q202 194 160 204Z" fill="#6f3a36"/><path d="M168 198L177 100Q208 92 236 104V202Q202 188 168 198Z" fill="${WHITE}"/><path d="M306 198L297 100Q266 92 236 104V202Q272 188 306 198Z" fill="#f3ecda"/><path d="M188 114Q208 109 224 115M186 126Q206 121 224 127M184 168Q204 162 224 169M183 180Q204 174 224 181M250 115Q268 109 286 114M250 169Q270 162 290 168M250 181Q270 174 291 180" stroke="#b8b0a0" stroke-width="2.500" fill="none"/>
    <g class="lb"><rect x="186" y="131" width="104" height="30" rx="4" fill="#f6dfa4"/>${T(238, 153.500, 'えんか', 21, '#8a3f34', 'middle', 700)}</g>
    <circle cx="146" cy="146" r="14" fill="${WHITE}"/>${next(143, 146)}
    ${tag(73, 172, 'はなび', null, null, 16)}${tag(236, 228, 'ほうりつの ほん', 250, 196, 12.5)}
    ${cap(246, '#5a4438', 'かたい ことばでは「えんか」')}`);

  // ---------- かぞえかた ----------
  add('fww-count', '320 290', 'うちあげはなびは いっぱつ、てもちの はなびは いっぽんと かぞえる', `${back('x-fww-count-s', 246, NIGHT)}${stars(320, 130, 24)}<path d="M160 0H320V246H160Z" fill="#33305a" opacity=".65"/><path d="M0 204H320V246H0Z" fill="#3c4c4a"/><path d="M0 204H320V210H0Z" fill="#54685e"/><path d="M160 0V246" stroke="${WHITE}" stroke-width="2" opacity=".25"/>
    ${burst(80, 70, 58, YEL, 26)}<path d="M80 172Q76 150 80 134" stroke="#f7d6a0" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>${pipe(80, 208, 22, 34)}
    ${shadow(204, 224, 22)}${person(204, 224, 3, { top: '#e0a24c', bottom: '#4f7f9c', long: true, mouth: 'M-2 -28Q0 -24.500 2 -28', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -21', '#e0a24c', [[-8.9, -12.2], [15.5, -21]]) })}${temo(251, 164, 28, 0.95)}
    ${tag(80, 226, 'いっぱつ', null, null, 17)}${tag(268, 226, 'いっぽん', null, null, 17)}${tag(48, 152, 'うちあげ', null, null, 12.5)}${tag(204, 40, 'てもち', null, null, 12.5)}
    ${cap(246, '#3a3a58', 'はなびの かぞえかた', 15.5)}`);

  // ---------- ポカもの ----------
  add('fww-poka', '320 290', 'たまを わる ときの ポカッと いう おとから「ポカもの」と いう なまえが ついた', `${back('x-fww-poka-s', 246, [[0, '#161d42'], [1, '#54507f']])}${stars(320, 200, 30)}
    <ellipse cx="140" cy="126" rx="112" ry="84" fill="#ffc25c" opacity=".13"/><ellipse cx="140" cy="126" rx="74" ry="56" fill="#ffd98a" opacity=".18"/>
    <g transform="translate(76 116) rotate(-24)"><path d="M10 -56A56 56 0 0 0 10 56Z" fill="#c1915a"/><path d="M-10 -52A56 56 0 0 0 -22 44Q-44 0 -10 -52Z" fill="#ecc994"/><path d="M-20 -44Q-34 0 -20 44M-46 -10H-4M-40 26H0" stroke="#a87840" stroke-width="3" fill="none" opacity=".6"/><ellipse cx="10" rx="16" ry="56" fill="#7a5230"/><ellipse cx="11" rx="11" ry="48" fill="#4f3522"/></g>
    <g transform="translate(204 116) rotate(24)"><path d="M-10 -56A56 56 0 0 1 -10 56Z" fill="#a87a48"/><path d="M4 -54A56 56 0 0 1 20 -42Q40 -10 26 34Q22 -20 4 -54Z" fill="#c99c64"/><path d="M20 -44Q34 0 20 44M46 -10H6M40 26H0" stroke="#83592f" stroke-width="3" fill="none" opacity=".6"/><ellipse cx="-10" rx="16" ry="56" fill="#7a5230"/><ellipse cx="-11" rx="11" ry="48" fill="#4f3522"/></g>
    ${spark(140, 98, 20, '#ffd860')}${[[112, 74, '#f0705c'], [140, 58, '#f7d451'], [168, 74, '#63c98a'], [120, 134, '#f7d451'], [160, 138, '#f0705c'], [140, 160, '#63c98a'], [112, 172, '#f0705c'], [170, 176, '#f7d451'], [142, 196, '#f0705c']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" opacity=".3"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="${WHITE}"/>`).join('')}
    <g class="lb"><path d="M212 40L200 62L228 50Z" fill="${WHITE}"/><rect x="206" y="14" width="102" height="42" rx="20" fill="${WHITE}"/>${T(257, 44, 'ポカッ', 24, '#c0503c', 'middle', 700)}</g>
    ${tag(44, 26, 'たまを わる', 62, 78, 12.5)}${tag(256, 220, '「ポカもの」', null, null, 16)}
    ${cap(246, '#3f3a5c', 'おとから ついた なまえ', 15.5)}`);

  // ---------- ファイヤーワークス ----------
  add('fww-english', '320 300', 'えいごの ファイヤーワークスは、ファイヤー（ひ）と ワークス（しかけ）を あわせた ことば', `${bg(300, '#e9dcc0')}<path d="M0 0H320V122H0Z" fill="#1c2448"/>${pan(0, 0, 320, 122, `${stars(320, 110, 26)}${burst(160, 66, 50, MIX, 24)}${burst(48, 50, 28, GLD, 18)}${burst(272, 50, 28, RED, 18)}`)}
    <path d="M160 126L176 144H168V154H152V144H144Z" fill="#e09d62"/>
    <rect x="16" y="142" width="122" height="104" rx="14" fill="#f6c89a"/><rect x="182" y="142" width="122" height="104" rx="14" fill="#a9c4d4"/>
    <path d="M77 150C94 172 100 180 95 194Q90 206 77 206T59 194C55 180 70 170 77 150Z" fill="#e8662e"/><path d="M78 172C88 184 88 192 84 198Q77 206 70 198C64 190 74 184 78 172Z" fill="#ffd35c"/><path d="M52 210L102 202M52 202L102 210" stroke="#8a5f40" stroke-width="6" stroke-linecap="round"/>
    ${pipe(212, 208, 24, 44)}${ball('x-fww-english-a', 252, 192, 17)}<path d="M280 206V170" stroke="#d9709c" stroke-width="9"/><path d="M280 206V170" stroke="#f7d070" stroke-width="9" stroke-dasharray="5 7"/><path d="M280 168Q276 158 284 152" stroke="#6a5a4a" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <g class="lb">${T(160, 204, '＋', 30, INK, 'middle', 700)}</g>
    ${tag(77, 142, 'ファイヤー', null, null, 14)}${tag(243, 142, 'ワークス', null, null, 14)}${tag(77, 230, 'ひ', null, null, 15)}${tag(243, 230, 'しかけ', null, null, 15)}${tag(160, 14, 'ファイヤーワークス', null, null, 14)}
    ${cap(256, '#6a5038', '1570ねんだいからの ことば', 15.5)}`);

  // ---------- はなびの つく ことば ----------
  add('fww-look', '320 300', 'みてみよう。「はなび」の つく ことばを さがす', `${room(300, 214, '#e3d9c0', '#c49a6c')}<rect x="6" y="10" width="308" height="132" rx="8" fill="#b08a5c"/><rect x="12" y="16" width="296" height="120" rx="4" fill="#d8bb88"/>
    ${[['せんこう', 60, -2], ['うちあげ', 160, 1], ['てもち', 260, 2]].map(([s, x, r], i) => `<g transform="rotate(${r} ${x} 76)"><rect x="${x - 43}" y="27" width="92" height="104" fill="${INK}" opacity=".12"/><rect x="${x - 46}" y="23" width="92" height="104" fill="${WHITE}"/>${pan(x - 40, 29, 80, 62, `${bg(62, '#1c2448', 80)}${[`${matsu(40, 33, 6, 10, 10, 1, 1.6)}${senko(40, 0, 27, 6)}`, burst(40, 30, 23, YEL, 18), temo(18, 58, 46, 0.62)][i]}`)}<circle cx="${x}" cy="25" r="4" fill="#c9634e"/><g class="lb"><text class="tx" x="${x}" y="114" text-anchor="middle" style="font-size:12.500px;letter-spacing:0;font-weight:700"><tspan>${s}</tspan><tspan fill="#c0503c" style="fill:#c0503c">はなび</tspan></text></g></g>`).join('')}
    ${person(96, 250, 2.5, { top: '#5f8fb4', bottom: '#4a4a5c', hair: '#4a372c', arm: arms('M-6 -21.500L-8.600 -13.500M6 -21.500L14 -28', '#5f8fb4', [[-8.9, -12.2], [15.2, -29.2]]) })}${person(216, 250, 2.2, { top: '#e0a24c', long: true, mouth: 'M-2 -28Q0 -24.500 2 -28', arm: arms('M-6 -21.500L-13 -29M6 -21.500L8.600 -13.500', '#e0a24c', [[-14.2, -30.2], [8.9, -12.2]]) })}
    ${cap(256, '#6a4a34', '「はなび」を さがそう', 16)}`);
})();
