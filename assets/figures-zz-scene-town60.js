// 場面の図：まちなか その60（すべりだいの まさつ・あつさ・すきま）。部品は figures-zz-0kit.js、すべりだいの 形は その59 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, sun, arrow, bg, tree, plant, drop, person, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', RED = '#d9503f', TIP = '#e8742f', SK = '#f3cfae', PT = '#4f6f8c', HILL = '#a9c79a', GR = '#2e8a63', r1 = n1, R = Math.PI / 180, hatOf = () => '';
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  const C = (s, c, z = 17) => cap(246, 208, s, c, z);
  const ln = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const halves = (a, b, art) => `${box(0, 0, 159, 208, a)}${box(161, 0, 159, 208, b)}${art}${box(159, 0, 2, 208, WHITE)}`;
  const park = (h, y, sky = '#dcebee') => `${bg(h, sky)}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;
  const sand = (y, h = 208) => `${box(0, y, 320, h - y, '#d9c08f')}<path d="M0 ${y}Q80 ${y - 5} 160 ${y}T320 ${y}V${y + 5}Q240 ${y + 9} 160 ${y + 5}T0 ${y + 5}Z" fill="#bfa470"/>`;
  const CH = 'M82 -120Q98 -121 110 -111L186 -43Q202 -27 222 -25H258';
  const st1 = (c, w, x, y) => `<path d="${CH}" transform="translate(${x} ${y})" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  const top = (s, o = {}) => rider(90, -125, s, { legN: [[1, 1], [11, 2], [20, 9]], legF: [[0, 0], [12, 1], [21, 7]], toe: 20, ...o });
  const clip = (id, x, y, w, h, art) => `<clipPath id="${id}"><path d="M${x} ${y}h${w}v${h}h${-w}z"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
  const SA = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const rider = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', robe, hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false, over = '' } = o;
    const bottom = o.bottom || (robe ? top : '#4f6f8c');
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="${robe ? 8 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${robe ? '#8a6449' : INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="${robe ? 5.4 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF)}${leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/>${robe ? `<path d="M-5.200 -8H5.700V-3H-5.200Z" fill="${robe}"/>` : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${over}${arm(armN)}</g>`;
  };
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const MT = ['#7b8a92', '#8d9ba2', '#eef3f4', '#b4c0c5'], CR = ['#a84c39', '#bd5744', '#e08a76', '#c9634e'];
  const sl = (x, y, s, o = {}, c = o.m ? MT : CR) => `<g transform="translate(${x} ${y}) scale(${o.fl ? -s : s} ${s})">${o.nosh ? '' : shadow(60, 1, 66, 5) + shadow(216, 1, 48, 4)}
    <path d="M50 -116V0M80 -116V0" stroke="#5a8bb0" stroke-width="6.500" stroke-linecap="round"/><path d="M52 -116V0M82 -116V0" stroke="#3f6f94" stroke-width="2.400"/><path d="M50 -78L80 -42M80 -78L50 -42" stroke="#5a8bb0" stroke-width="3.200"/><path d="M160 -60V0M240 -20V0" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/><path d="M162 -60V0M242 -20V0" stroke="#3f6f94" stroke-width="2.200"/>
    <path d="M0 0L42 -118" stroke="#3f6f94" stroke-width="5.500" stroke-linecap="round"/>${rep(6, i => `<path d="M${n1(3 + i * 6.2)} ${-14 - i * 17.4}h18" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M${n1(3 + i * 6.2)} ${n1(-12.2 - i * 17.4)}h18" stroke="#c4972c" stroke-width="1.700"/>`)}<path d="M8 -40L44 -141" stroke="#5a8bb0" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M44 -120V-160Q44 -165 49 -165H77Q82 -165 82 -160V-120M44 -143H82" stroke="#5a8bb0" stroke-width="4.200" fill="none"/>
    <path d="M40 -123H86V-114H40Z" fill="#e5b844"/><path d="M40 -117H86V-114H40Z" fill="#c4972c"/>
    ${o.b || ''}${st1(c[0], 10, 5, -7)}${st1(c[1], 6, 2, -1)}${o.k || ''}${st1(c[2], 4, -1, 1.5)}${st1(c[3], 8, -2, 7)}${mt('M256 -14L263 -27V-36L256 -22Z', c[0])}${o.f || ''}</g>`;
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const wave = (x, y, h = 24, c = RED) => ln(`M${x} ${y}q${-h * 0.25} ${-h * 0.25} 0 ${-h * 0.5}t0 ${-h * 0.5}`, c, 3);
  const dim = (x1, y1, x2, y2, c = RED) => { const v = x1 === x2; return ln(`M${x1} ${y1}L${x2} ${y2}` + (v ? `M${x1 - 5} ${y1}h10M${x2 - 5} ${y2}h10` : `M${x1} ${y1 - 5}v10M${x2} ${y2 - 5}v10`), c, 2.6); };
  // 横から見た手。(x, y) は てのひらの した
  const hand = (x, y, s = 1, c = '#6a98bd') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -23Q-14 -27 4 -21L32 -12Q38 -9 36 -4Q34 0 26 0H-18Q-32 -1 -40 -5Z" fill="${SK}"/><path d="M-40 -9Q-20 -4 34 -3Q32 0 26 0H-18Q-32 -1 -40 -5Z" fill="#dcae88"/><path d="M-16 -14Q-2 -13 6 -5" stroke="#dcae88" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-72 -27H-40Q-36 -14 -40 -2H-72Z" fill="${c}"/><path d="M-72 -10H-38L-40 -2H-72Z" fill="${INK}" opacity=".12"/></g>`;
  // おんどけい。(x, y) は たまの まんなか。1ど ＝ k
  const therm = (x, y, v, k, c) => `<rect x="${x - 8}" y="${n1(y - 14 - 80 * k)}" width="16" height="${n1(80 * k + 16)}" rx="8" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="13" fill="${WHITE}"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/>${box(x - 3.5, n1(y - 8 - v * k), 7, n1(v * k + 8), c)}${ln(rep(9, i => `M${x + 8} ${n1(y - 8 - i * 10 * k)}h${i % 2 ? 3 : 6}`), '#7a868c', 1.4)}`;
  const box3 = (x, y) => `<path d="M${x - 9} ${y - 16}h18v16h-18z" fill="#d2a06a"/><path d="M${x - 9} ${y - 5}h18v5h-18z" fill="#b07f4c"/><path d="M${x - 2.5} ${y - 16}h5v16h-5z" fill="#ecd7a4"/>`;

  // ===== まさつ =====
  {
    const ramp = (x, a, L, G, ps, vs) => { const u = [Math.cos(a * R), Math.sin(a * R)], y = G - 12 - L * u[1], m = L * 0.6;
      return `${shadow(n1(x + L * u[0] / 2), G + 1, n1(L * u[0] / 2 + 6), 4)}${[[-14, 0], [m * u[0], m * u[1]]].map(([p, q]) => box(n1(x + p), n1(y + q + 3), 7, n1(G - y - q - 3), '#5a8bb0') + box(n1(x + p + 5), n1(y + q + 3), 2, n1(G - y - q - 3), '#3f6f94')).join('')}${box(x - 20, n1(y - 1), 22, 8, '#e5b844')}<g transform="translate(${x} ${n1(y)}) rotate(${a})"><path d="M-2 -8H${L}V2H-2Z" fill="#a84c39"/>${ps.map((p, i) => `<g opacity="${[0.4, 0.6, 0.8, 1][i]}">${box3(p, 0)}</g>`).join('')}<path d="M-2 0H${L}V10H-2Z" fill="#c9634e"/><path d="M-2 0H${L}V3.500H-2Z" fill="#e08a76"/>${ps.map((p, i) => arrow(n1(p + vs[i] / 2), -27, 90, vs[i], TIP, 5)).join('')}</g>`; };
    add('sld-steady', '320 246', 'さかの かたむきが まさつと ちょうど つりあうと、おなじ はやさで すべる。もっと きゅうだと どんどん はやく なる', `
      ${halves('#dcebee', '#f3e4c6', '')}<path d="M0 140Q80 126 159 136V208H0Z" fill="${HILL}"/><path d="M161 136Q240 124 320 140V208H161Z" fill="#b9c78c"/>${box(0, 172, 159, 36, '#d9c08f')}${box(161, 172, 159, 36, '#d9c08f')}
      ${ramp(24, 20, 132, 178, [14, 47, 80, 113], [20, 20, 20, 20])}${ramp(186, 42, 152, 178, [14, 37, 73, 122], [9, 18, 27, 36])}
      ${tg(80, 20, 'つりあう さか', null, null, 13.5)}${tg(246, 20, 'もっと きゅうな さか', null, null, 13)}${tg(80, 194, 'おなじ はやさ', null, null, 13)}${tg(240, 194, 'どんどん はやく', null, null, 13)}
      ${C('かたむきで はやさが かわる', '#3f6b4a', 18)}`);
  }

  {
    // ほん。左下の かどが (0, 0)、上の めんの おくゆきは (d*.5, -d)
    const book = (L, d, c, e) => `<path d="M0 0H${L}V-4H0Z" fill="${e}"/><path d="M4 -4H${L - 4}V-13H4Z" fill="#f3ead2"/><path d="M4 -7H${L - 4}M4 -10H${L - 4}" stroke="#d8c9a4" stroke-width="1"/><path d="M0 -13H${L}V-17H0Z" fill="${e}"/><path d="M0 -17L${d * 0.5} ${-17 - d}H${L + d * 0.5}L${L} -17Z" fill="${c}"/><path d="M${L} 0L${L + d * 0.5} ${-d}V${-17 - d}L${L} -17Z" fill="${e}"/>`;
    const coin = (x, y, r = 14) => `<ellipse cx="${x}" cy="${y + 3}" rx="${r}" ry="${r * 0.5}" fill="#8f5f34"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.5}" fill="#c58a52"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.7}" ry="${r * 0.33}" fill="none" stroke="#e0b184" stroke-width="1.500"/>`;
    add('sld-angle', '320 246', 'ほんの うえに コインを のせて、ほんを ゆっくり かたむける。ある かたむきで コインが すべりだす', `
      ${bg(246, '#f1e4d0')}${box(28, 16, 84, 74, WHITE)}${box(34, 22, 72, 62, '#bfe0ea')}${box(68, 22, 4, 62, WHITE)}<path d="M34 84V72Q52 62 68 70V84ZM72 84V68Q92 62 106 72V84Z" fill="${HILL}"/>
      ${box(0, 150, 320, 58, '#c79a6b')}${box(0, 150, 320, 5, '#dcb487')}${ln('M0 174H120M170 192H320M210 168H320', '#b98a5a', 1.6)}
      ${shadow(150, 183, 104, 6)}${ln('M60 180H248', '#8a6446', 2.4, ' stroke-dasharray="6 5"')}
      <g transform="translate(58 180) rotate(-24)">${book(184, 34, '#6a98bd', '#4f7fa8')}${coin(112, -34)}${av(92, -34, 48, -34, TIP, 8)}</g>
      <path d="M136 180A78 78 0 0 0 129 148" stroke="${RED}" stroke-width="3.500" fill="none"/>
      <g transform="translate(-15 -2)">${mt('M336 54L262 92L272 116L336 100Z', '#e58f86')}${mt('M336 82L267 105L272 116L336 100Z', '#cf776f')}<path d="M266 92Q246 86 234 94Q230 100 238 103L250 106Q254 118 268 114Z" fill="${SK}"/><path d="M236 98Q246 98 252 103" stroke="#dcae88" stroke-width="2" fill="none"/></g>
      ${tg(152, 56, 'コイン', 148, 102, 14)}${tg(182, 165, 'かたむき', null, null, 13)}${tg(210, 196, 'ゆっくり もちあげる', null, null, 12)}
      ${C('どの かたむきで すべりだす？', '#3f6b4a', 18)}`);

    add('sld-fric-look', '320 246', 'ほんの うえに コインと けしゴムを ならべて、ゆっくり かたむけ、どちらが さきに すべりだすか よそうして たしかめる', `
      ${bg(246, '#dfe8da')}${box(204, 24, 92, 6, '#a97b55')}${box(214, 2, 9, 22, '#c9634e')}${box(224, 0, 11, 24, '#e5b844')}${box(236, 4, 8, 20, '#5f9f7f')}${plant(280, 24)}
      ${person(60, 182, 2.5, { top: '#e58f86', long: true, hair: '#6b4a35', legs: false, arm: ' ' })}
      ${box(0, 146, 320, 62, '#d2a878')}${box(0, 146, 320, 5, '#e6c497')}${ln('M0 170H70M210 190H320', '#bd9160', 1.6)}
      ${shadow(180, 187, 96, 6)}
      <g transform="translate(88 118) rotate(21)">${book(176, 48, '#5f9f7f', '#3f7f60')}${coin(76, -28)}
        <path d="M84 -47L92 -61H122L114 -47Z" fill="#fffdf8"/><path d="M84 -47H114V-38H84Z" fill="#e4ded0"/><path d="M114 -47L122 -61V-52L114 -38Z" fill="#cfc8b6"/><path d="M94 -47L102 -61H122L114 -47Z" fill="#6a98bd"/><path d="M94 -47H114V-38H94Z" fill="#4f7fa8"/><path d="M114 -47L122 -61V-52L114 -38Z" fill="#3f6f94"/>
        ${av(98, -27, 124, -27, TIP, 7)}${av(130, -48, 156, -48, TIP, 7)}</g>
      ${ln('M48 134Q56 132 86 118', '#e58f86', 11)}<path d="M84 122Q88 106 104 107Q110 110 104 114L98 116Q96 126 88 126Z" fill="${SK}"/>
      ${tg(114, 186, 'コイン', 170, 125, 14)}${tg(254, 72, 'けしゴム', 205, 112, 14)}${B(104, 66, '？', TIP, 34)}
      ${C('どっちが さきに すべる？', '#3f6b4a', 19)}`);
  }

  {
    const k = 100, sh = '#8a6446', row = (i, s, v, c, d, ic) => { const y = 8 + i * 40, w = n1(v * k); return `${box(8, y + 32, 304, 5, '#b98d62')}${box(8, y + 35, 304, 2, sh)}<g transform="translate(34 ${y + 32})">${ic}</g>${box(180, y + 6, w, 22, c)}${box(180, y + 23, w, 5, d)}<g class="lb">${T(59, y + 22, s, 12, INK, 'start')}${T(n1(186 + w), y + 23, v === 1 ? '1.0' : v, 15, INK, 'start', 700)}</g>`; };
    const slab = (c, d) => box(-22, -9, 44, 9, c) + box(-22, -3, 44, 3, d), up = (c, d) => box(-13, -21, 26, 12, c) + box(-13, -13, 26, 4, d);
    add('sld-pairs', '320 246', 'まさつの おおきさは ものの くみあわせで ちがう。ゴムと かわいた コンクリートは おおきく、あぶらを さした てつどうしや こおりは ちいさい', `
      ${bg(246, '#e9e2cf')}
      ${row(0, 'ゴムと コンクリート', 1, '#2e8a63', '#236c4d', slab('#b9bdb8', '#989d99') + '<circle cx="0" cy="-20" r="11" fill="#46515c"/><circle cx="0" cy="-20" r="5" fill="#aab6ba"/>')}
      ${row(1, 'てつと てつ', 0.6, '#5f9f7f', '#4a8467', slab('#8a9a9f', '#6c7c83') + up('#aab6ba', '#8a9a9f'))}
      ${row(2, 'きと き', 0.5, '#5f9f7f', '#4a8467', slab('#c9a27c', '#a97b55') + up('#d9b07c', '#b98d62'))}
      ${row(3, 'くつと こおり', 0.1, '#6a98bd', '#4f7fa8', slab('#cfe9f2', '#a5cfe0') + '<path d="M-13 -11V-24H-3Q0 -18 9 -17Q14 -16 14 -11Z" fill="#c9634e"/><path d="M-13 -12H14V-9H-13Z" fill="#fffdf8"/>')}
      ${row(4, 'てつと てつ＋あぶら', 0.05, '#6a98bd', '#4f7fa8', slab('#8a9a9f', '#6c7c83') + up('#aab6ba', '#8a9a9f') + box(-20, -10.5, 40, 3, '#e5b844') + drop(19, -20, 4, 0, '#e5b844'))}
      ${C('くみあわせで まさつが ちがう', '#3f6b4a', 18)}`);
  }

  {
    const car = (x) => `<path d="M${x} -58Q${x} -64 ${x + 6} -64H${x + 92}Q${x + 98} -64 ${x + 98} -58V-14H${x}Z" fill="#e6ebe8"/>${box(x, -30, 98, 8, '#2e8a63')}${box(x, -18, 98, 6, '#aab6ba')}${[8, 38, 68].map(a => `<rect x="${x + a}" y="-55" width="22" height="18" rx="2" fill="#7fa9bd"/><path d="M${x + a} -45l10 -10h7l-17 17z" fill="#fff" opacity=".3"/>`).join('')}${[16, 34, 66, 84].map(a => `<circle cx="${x + a}" cy="-7" r="7" fill="#5d6c75"/><circle cx="${x + a}" cy="-7" r="3" fill="#aab6ba"/>`).join('')}`;
    add('sld-train', '320 246', 'てつの しゃりんと てつの レールは まさつが ちいさく、でんしゃは きゅうな さかが にがて。すべりだいとは はんたいの くふう', `
      ${bg(246, '#cfe5ec')}${cloud(60, 34, 0.8)}<path d="M0 120Q50 60 110 96T230 70T320 60V208H0Z" fill="#a3c4b4"/>
      <g transform="translate(0 168) rotate(-5)">${box(-10, 6, 350, 70, '#9abd8c')}${mt('M-10 3H340V16H-10Z', '#a99a86')}${rep(23, i => box(-6 + i * 15, 2, 8, 4, '#7a6a58'))}${ln('M-10 0H340', '#6c7c83', 4)}${ln('M-10 -1.500H340', '#c3cdd1', 1.4)}
        ${ln('M-10 -84H340', '#5d6c75', 1.6)}${ln('M70 -65L80 -74L70 -83M62 -84H80', '#5d6c75', 2.4)}${car(-52)}${car(50)}${mt('M148 -58L148 -14H156Q158 -38 150 -60Q148 -64 142 -64V-58Z', '#2e8a63')}</g>
      ${box(0, 178, 320, 30, '#9abd8c').replace('<path', '<path opacity="0"')}
      ${mt('M125 157L186 74V176Z', WHITE).replace('/>', ' opacity=".55"/>')}<circle cx="125" cy="157" r="9" fill="none" stroke="${WHITE}" stroke-width="3"/>
      <clipPath id="sld-train-a"><circle cx="244" cy="126" r="62"/></clipPath><circle cx="244" cy="126" r="66" fill="${WHITE}"/><g clip-path="url(#sld-train-a)">${box(180, 60, 130, 130, '#e9e2cf')}<g transform="rotate(-5 244 156)"><circle cx="244" cy="98" r="58" fill="#6c7c83"/><circle cx="244" cy="98" r="50" fill="#8a9a9f"/><circle cx="244" cy="98" r="30" fill="#aab6ba"/><circle cx="244" cy="98" r="10" fill="#5d6c75"/>${box(170, 156, 150, 11, '#c3cdd1')}${box(170, 164, 150, 5, '#8a9a9f')}${box(170, 169, 150, 30, '#7a868c')}</g></g>
      ${tg(244, 78, 'てつの しゃりん', null, null, 12.5)}${tg(170, 195, 'てつの レール', 212, 164, 12.5)}${tg(226, 28, 'てつと てつは すべりやすい', null, null, 13)}${tg(66, 194, 'のぼりざか', null, null, 13)}
      ${C('でんしゃは さかが にがて', '#3f6b4a', 19)}`);
  }

  // ===== あつい すべりだい =====
  const HC = '#8a4a38', SKH = '#bfe3ee';
  add('sld-70', '320 246', 'きおん 31どの ひでも、ひざしに あたった ゆうぐは 70ど いじょうに なる ことが ある', `
    ${park(246, 130, SKH)}${sun(226, 30, 16)}${cloud(84, 26, 0.7)}${sand(184)}
    ${sl(74, 192, 0.72, { m: 1 })}${wave(164, 100, 22)}${wave(184, 118, 22)}${wave(204, 136, 22)}
    ${therm(34, 158, 31, 1.3, '#e09d62')}${therm(286, 158, 70, 1.3, RED)}
    ${tg(56, 194, 'くうき 31ど', null, null, 14)}${tg(240, 194, 'ゆうぐ 70ど いじょう', null, null, 14)}
    ${C('くうきより ずっと あつく なる', HC, 18)}`);

  add('sld-10s', '320 246', '55ど いじょうの きんぞくや 65ど いじょうの いしに 10びょう いじょう ふれると、やけどを する かもしれない', `
    ${halves('#cfe5ec', '#dfe8da', '')}<path d="M0 118Q80 104 159 114V208H0Z" fill="${HILL}"/><path d="M161 114Q240 102 320 118V208H161Z" fill="#9abd8c"/>
    ${mt('M0 142L159 158V188L0 172Z', '#b4c0c5')}${mt('M0 142L159 158V163L0 147Z', '#eef3f4')}${mt('M0 163L159 179V188L0 172Z', '#8d9ba2')}${box(0, 188, 159, 20, '#d9c08f')}${mt('M0 172L159 188H0Z', '#d9c08f')}
    <path d="M176 156Q178 146 192 146H296Q308 146 310 156L314 200H172Z" fill="#b3aca0"/><path d="M176 156Q178 146 192 146H296Q308 146 310 156Z" fill="#cfc9bd"/>${[[196, 176], [230, 166], [262, 184], [292, 172], [218, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#8f887b"/>`).join('')}${box(161, 198, 159, 10, '#8fb182')}
    <g transform="rotate(5.700 72 132)">${hand(78, 143, 1)}</g>${hand(246, 142, 1, '#e5b844')}
    ${wave(134, 148, 18)}${wave(148, 149, 18)}${wave(292, 140, 18)}${wave(304, 142, 18)}
    <circle cx="160" cy="66" r="33" fill="${WHITE}"/><circle cx="160" cy="66" r="29" fill="#f3ead2"/><path d="M160 66V37A29 29 0 0 1 185.100 51.500Z" fill="${TIP}"/>${ln(rep(12, i => `M${n1(160 + 25 * Math.sin(i * 30 * R))} ${n1(66 - 25 * Math.cos(i * 30 * R))}L${n1(160 + 28 * Math.sin(i * 30 * R))} ${n1(66 - 28 * Math.cos(i * 30 * R))}`), INK, 1.8)}${ln('M160 66L181 54', INK, 3)}<circle cx="160" cy="66" r="3.500" fill="${INK}"/>
    ${tg(62, 22, 'きんぞく', null, null, 14)}${tg(258, 22, 'いし', null, null, 14)}<g class="lb">${T(62, 64, '55ど', 27, HC, 'middle', 700)}${T(258, 64, '65ど', 27, HC, 'middle', 700)}${T(62, 84, 'いじょう', 14)}${T(258, 84, 'いじょう', 14)}</g>${tg(160, 20, '10びょう', null, null, 13)}
    ${C('10びょう ふれると やけどの おそれ', HC, 17)}`);

  add('sld-metal', '320 246', 'きんぞくの すべる めんは、なつの ひざしで とても あつく なる ことが ある', `
    ${bg(246, SKH)}<path d="M0 140Q80 118 170 134T320 122V208H0Z" fill="${HILL}"/><path d="M0 164Q90 152 190 160T320 156V208H0Z" fill="#9abd8c"/>${sand(186)}
    ${clip('sld-metal-a', 0, 0, 320, 208, sl(-150, 204, 1.62, { m: 1 }))}
    ${sun(284, 34, 19)}${[[250, 44, 128, 72], [260, 60, 170, 110], [274, 68, 214, 146]].map(a => av(...a, '#f0b93a', 8)).join('')}
    ${wave(96, 40, 24)}
    ${ln('M66 54L96 81M106 90L116 99', WHITE, 5)}
    ${tg(76, 180, 'きんぞくの めん', 134, 122, 14)}${tg(166, 24, 'なつの ひざし', null, null, 14)}
    ${C('ひざしで めんが あつく なる', HC, 18)}`);

  add('sld-cond', '320 246', 'あつい きんぞくは ねつを どんどん てに おくる。おなじ あつさの きは ねつを ゆっくりしか おくらない', `
    ${halves('#cfe5ec', '#dfe8da', '')}<path d="M0 104Q80 90 159 100V208H0Z" fill="${HILL}"/><path d="M161 100Q240 88 320 104V208H161Z" fill="#9abd8c"/>
    ${box(0, 118, 159, 62, '#b4c0c5')}${box(0, 118, 159, 6, '#eef3f4')}${box(0, 170, 159, 10, '#8d9ba2')}${box(0, 180, 159, 28, '#d9c08f')}
    ${box(161, 118, 159, 62, '#c9a27c')}${box(161, 118, 159, 6, '#e6c9a0')}${box(161, 170, 159, 10, '#a97b55')}${ln('M161 138Q220 132 320 140M161 156Q240 162 320 154', '#b58b62', 2)}${box(161, 180, 159, 28, '#d9c08f')}
    ${hand(90, 118, 1.15)}${hand(252, 118, 1.15)}
    ${[62, 80, 98, 116].map(x => arrow(x, 104, 0, 44, RED, 8)).join('')}${arrow(250, 112, 0, 22, RED, 6)}
    ${tg(80, 24, 'きんぞく', null, null, 15)}${tg(240, 24, 'き', null, null, 15)}${tg(80, 52, 'どんどん', null, null, 13, HC)}${tg(240, 52, 'ゆっくり', null, null, 13, HC)}
    ${tg(160, 194, 'おなじ あつさ', null, null, 13.5)}${tg(28, 158, 'ねつ', 59, 146, 12.5)}
    ${C('きんぞくは ねつを はやく おくる', HC, 17.5)}`);

  {
    const lay = (id, cx, t, c) => `${mt(`M${cx - 34} 158L${cx - 6} 60L${cx + 20} 142Z`, WHITE).replace('/>', ' opacity=".55"/>')}<circle cx="${cx + 14}" cy="98" r="47" fill="${WHITE}"/><clipPath id="${id}"><circle cx="${cx + 14}" cy="98" r="43"/></clipPath><g clip-path="url(#${id})">${box(cx - 32, 50, 94, 34, '#e3f0f3')}${box(cx - 32, 78, 94, 70, '#e8a9a0')}${box(cx - 32, 78, 94, t, '#efc49d')}${box(cx - 32, 78, 94, 4, '#f8dcc0')}${rep(6, i => `<circle cx="${cx - 24 + i * 16}" cy="${128 + (i % 2) * 6}" r="4" fill="#f1c0b8"/>`)}</g>`;
    add('sld-skin', '320 246', 'こどもの ひふは おとなより うすい ので、やけどが ひどく なりやすい', `
      ${halves('#d6e8ee', '#f3e4c6', '')}<path d="M0 134Q80 120 159 130V208H0Z" fill="${HILL}"/><path d="M161 130Q240 118 320 134V208H161Z" fill="#b9c78c"/>${box(0, 184, 159, 24, '#d9c08f')}${box(161, 184, 159, 24, '#d9c08f')}
      ${shadow(31, 198, 22, 4)}${person(31, 198, 2.5, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#4a3328' })}${shadow(189, 198, 18, 3)}${person(189, 198, 1.75, { top: '#e58f86', long: true, hair: '#6b4a35' })}
      ${lay('sld-skin-a', 92, 28, 0).replace('M58 158L86 60L112 142Z', 'M54 168L86 57L132 141Z')}${lay('sld-skin-b', 246, 14, 0).replace('M212 158L240 60L266 142Z', 'M205 177L217 72L286 137Z')}
      ${tg(38, 20, 'おとな', null, null, 14)}${tg(200, 20, 'こども', null, null, 14)}
      ${tg(112, 168, 'ひふ', 112, 96, 13)}${tg(266, 168, 'ひふ', 266, 87, 13)}${tg(118, 34, 'ぶあつい', null, null, 13)}${tg(270, 34, 'うすい', null, null, 13)}
      ${C('こどもの ひふは うすい', HC, 19)}`);
  }

  add('sld-closed', '320 246', 'あつすぎる ひは「つかえません」と はりがみを して、すべりだいを つかえなく する ことも ある', `
    ${park(246, 122, SKH)}${sun(30, 30, 15)}${sand(180)}
    ${sl(312, 192, 1, { m: 1, fl: 1 })}
    ${wave(150, 82, 22)}${wave(172, 66, 22)}
    ${[[210, 200], [300, 200]].map(([x, y]) => `${mt(`M${x - 11} ${y}L${x - 3} ${y - 40}H${x + 3}L${x + 11} ${y}Z`, TIP)}${mt(`M${x - 6.500} ${y - 22}L${x - 4.500} ${y - 32}H${x + 4.500}L${x + 6.500} ${y - 22}Z`, WHITE)}${box(x - 13, y - 1, 26, 4, '#b85a24')}`).join('')}${ln('M210 162Q255 172 300 162', '#e5b844', 5)}${ln('M210 162Q255 172 300 162', INK, 5, ' stroke-dasharray="1 11"')}
    <rect x="190" y="92" width="116" height="62" rx="4" fill="${RED}"/><rect x="194" y="96" width="108" height="54" rx="2" fill="${WHITE}"/>${B(248, 119, 'つかえません', RED, 16)}${B(248, 140, 'あつい ので', INK, 14)}${box(240, 88, 16, 8, '#e9d9a8')}
    ${shadow(64, 200, 50, 4)}${person(42, 199, 2.1, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#4a3328', long: true })}${person(84, 199, 1.35, { top: '#e5b844', hair: '#3f3a36' })}
    ${C('あつすぎて おやすみの ことも', HC, 18)}`);

  {
    const half = (id, y, sky, art) => clip(id, 0, y, 320, 103, `<g transform="translate(0 ${y})">${box(0, 0, 320, 104, sky)}<path d="M0 62Q80 50 170 58T320 54V104H0Z" fill="#b9d3a8"/>${box(0, 80, 320, 24, '#d9c08f')}${art}</g>`);
    const S = o => sl(158, 92, 0.52, { m: 1, nosh: 1, ...o }), shade = '<path d="M40 -122H86Q108 -122 188 -42Q204 -27 260 -26V-12H222Q196 -14 178 -34L104 -104H40Z" fill="#2f4a5a" opacity=".42"/>';
    add('sld-hot-look', '320 246', 'すべる めんに ひが あたって いるか、かげに なって いるかを、あさと ひるで くらべる', `
      ${half('sld-hot-look-a', 0, '#f6e3c6', `${sun(24, 40, 13)}<path d="M92 91Q150 80 310 84Q318 92 306 99Q150 103 92 95Z" fill="#2a2924" opacity=".26"/>${S({ f: shade })}${tree(96, 94, 1.95)}`)}
      ${half('sld-hot-look-b', 105, SKH, `${sun(128, 18, 12)}<ellipse cx="94" cy="95" rx="32" ry="6" fill="#2a2924" opacity=".28"/>${shadow(230, 94, 66, 4)}${S({})}${wave(238, 46, 18)}${wave(256, 62, 18)}${tree(96, 94, 1.95)}`)}
      ${box(0, 103, 320, 2, WHITE)}
      ${tg(34, 90, 'あさ', null, null, 14)}${tg(34, 195, 'ひる', null, null, 14)}${tg(274, 28, 'かげ', 233, 55, 14)}${tg(290, 128, 'ひなた', 233, 160, 14)}
      ${C('ひが あたって いる？', HC, 19)}`);
  }

  // ===== すきまと おおきさの きまり =====
  const GC = '#36506b';
  const pack = (x, y, s = 1, st = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${st ? ln('M-13 -26Q0 -52 13 -26', '#8f3f30', 3.5) : ''}<rect x="-20" y="-30" width="40" height="30" rx="6" fill="#c9634e"/><path d="M-20 -24Q-20 -30 -14 -30H14Q20 -30 20 -24V-18Q0 -8 -20 -18Z" fill="#dc8472"/><path d="M-20 -7V-6Q-20 0 -14 0H14Q20 0 20 -6V-7Z" fill="#a84c39"/><circle cx="0" cy="-13" r="3" fill="#f2cf6b"/></g>`;
  add('sld-hood', '320 246', 'すべりだしに すきまが あると、フードや かたかけかばんの ひもが ひっかかる。だから すきまを つくっては いけない', `
    ${bg(246, '#dcebee')}${cloud(270, 34, 0.8)}<path d="M0 162Q70 146 150 156T320 150V208H0Z" fill="${HILL}"/>
    ${box(22, 118, 14, 90, '#5a8bb0')}${box(32, 118, 4, 90, '#3f6f94')}${box(106, 118, 14, 90, '#5a8bb0')}${box(116, 118, 4, 90, '#3f6f94')}
    ${mt('M154 82Q184 84 214 108L320 186V160L222 86Q190 64 154 62Z', '#a84c39')}
    ${mt('M36 104Q30 84 48 78Q52 62 70 64Q86 66 86 80Q100 86 98 104Z', '#5f9f7f')}<path d="M52 82Q54 68 69 69Q82 70 81 82Q68 92 52 82Z" fill="#3f7f60"/><path d="M36 104Q35 98 37 93Q60 100 98 96V104Z" fill="#4a8467"/>
    ${box(0, 104, 134, 20, '#e5b844')}${box(0, 116, 134, 8, '#c4972c')}${box(0, 104, 134, 3, '#f2cf6b')}
    ${ln('M76 86Q92 90 108 98Q132 100 140 112Q142 124 139 136', WHITE, 3)}<circle cx="139" cy="138" r="3.500" fill="#e9d9a8"/>
    ${ln('M206 104Q184 72 160 92Q146 100 146 118Q144 140 150 146Q156 142 151 122Q150 108 164 100Q182 92 222 124', '#8f3f30', 4)}
    <g transform="rotate(37 224 132)">${pack(224, 128, 1.15, 0)}</g>
    ${mt('M154 96Q182 98 206 116L320 200V208H288L198 142Q178 126 154 124Z', '#c9634e')}${mt('M154 96Q182 98 206 116L320 200V207L202 122Q180 104 154 102Z', '#e08a76')}
    <circle cx="144" cy="112" r="27" fill="none" stroke="${RED}" stroke-width="3.500" stroke-dasharray="7 5"/>${mark(144, 66, false, 13)}
    ${tg(180, 184, 'すきま', 145, 128, 14)}${tg(66, 40, 'フードの ひも', 92, 92, 13)}${tg(250, 72, 'かばんの ひも', 190, 89, 13)}
    ${C('ひもが はさまる すきまは だめ', GC, 18)}`);

  add('sld-bag', '320 246', 'ゆうぐで あそぶ ときは、かばんや すいとうを おいて、ひもや フードの ない ふくに する', `
    ${park(246, 118)}${tree(24, 126, 1.3)}${sand(172)}
    ${clip('sld-bag-a', 0, 0, 320, 208, sl(222, 184, 0.92))}
    ${shadow(74, 199, 64, 5)}${box(24, 164, 7, 34, '#6c7c83')}${box(116, 164, 7, 34, '#6c7c83')}${box(12, 156, 124, 9, '#c9a27c')}${box(12, 162, 124, 3, '#a97b55')}${box(12, 126, 124, 8, '#c9a27c')}${box(12, 138, 124, 8, '#b98d62')}${box(24, 122, 5, 36, '#6c7c83')}${box(118, 122, 5, 36, '#6c7c83')}
    ${pack(56, 157, 1.05)}<rect x="94" y="122" width="19" height="35" rx="5" fill="#6a98bd"/>${box(107, 126, 6, 28, '#4f7fa8')}<rect x="96" y="112" width="15" height="12" rx="3" fill="#e5b844"/>${ln('M96 126Q82 140 88 156M111 126Q122 142 116 155', '#36506b', 2.6)}
    ${shadow(186, 200, 24, 4)}${stand([184, 199], 2, { ...SA, happy: true, armN: [[1, -13], [8, -12], [14, -17]], legN: [[1, 0], [5, 8], [6, 17]], legF: [[-1, 0], [-4, 9], [-8, 16]] })}
    ${mark(224, 104, true, 12)}
    ${tg(44, 96, 'かばん', 52, 140, 13)}${tg(108, 88, 'すいとう', 104, 130, 13)}${tg(74, 184, 'おいて から', null, null, 13.5)}${tg(192, 62, 'フードの ない ふく', null, null, 13)}
    ${C('かばんや すいとうは おいて', GC, 18)}`);

  const bar = (x, y, h, w = 10) => box(x, y, w, h, '#5a8bb0') + box(x, y, 3, h, '#8fb5d0') + box(x + w - 3, y, 3, h, '#3f6f94');
  add('sld-100', '320 246', 'さくの すきまは 10センチより せまく して あたまが はいらないように する。とおす ときは 23センチの まるが とおる ひろさに する', `
    ${park(246, 104)}
    ${[12, 49, 86, 122, 178, 214, 298].map(x => bar(x, 58, 104)).join('')}
    ${[[6, 96], [116, 78], [208, 106]].map(([x, w]) => `<rect x="${x}" y="50" width="${w}" height="11" rx="5.500" fill="#4f7fa8"/>${box(x + 4, 52, w - 8, 3, '#9dc0d8')}`).join('')}
    ${box(0, 160, 320, 14, '#e5b844')}${box(0, 169, 320, 5, '#c4972c')}${box(0, 174, 320, 34, '#8fb182')}
    <circle cx="261" cy="124" r="34.500" fill="${GR}"/><circle cx="253" cy="114" r="15" fill="#fff" opacity=".18"/>${dim(227, 78, 295.5, 78, GR)}${dim(60, 110, 85, 110, GR)}${dim(23, 110, 48, 110, GR)}${dim(133, 110, 177, 110)}
    ${mark(54, 84, true, 11)}${mark(155, 84, false, 11)}${mark(261, 124, true, 13)}
    ${tg(57, 190, '10センチ みまん', null, null, 11.5)}${tg(160, 190, 'あいだは だめ', null, null, 11.5)}${tg(263, 190, '23センチ', null, null, 14)}${tg(160, 26, 'さくの すきま', null, null, 14)}
    ${C('あたまが はさまらない すきま', GC, 18)}`);

  {
    // V の 半分の かく：14ど と 33ど（ひらく かくど 28ど と 66ど）
    const D = 96, v = (cx, a) => { const w = n1(D * Math.tan(a * R)); return [n1(cx - w), n1(cx + w)]; }, [a, b] = v(78, 14), [c, d] = v(226, 33), Y = 56, V = Y + D;
    const ar = (cx, h, r, k) => `<path d="M${n1(cx - r * Math.sin(h * R))} ${n1(V - r * Math.cos(h * R))}A${r} ${r} 0 0 1 ${n1(cx + r * Math.sin(h * R))} ${n1(V - r * Math.cos(h * R))}" stroke="${k}" stroke-width="3.500" fill="none"/>`;
    add('sld-v', '320 246', 'うえむきの Vじの すきまは、ひらく かくどが 55どより せまいと、くびが はさまる ので つくらない', `
      ${park(246, 122, '#d6e8ee')}${cloud(160, 28, 0.7)}
      ${mt(`M10 208V${Y}H${a}L78 ${V}L${b} ${Y}H${c}L226 ${V}L${d} ${Y}H310V208Z`, '#e5b844')}${mt(`M10 196H310V208H10Z`, '#c4972c')}${ln('M10 100H60M96 100H190M262 100H310M10 156H310', '#d2a436', 2)}
      ${ln(`M12 ${Y}H${a}L78 ${V}L${b} ${Y}H${c}L226 ${V}L${d} ${Y}H308`, '#5a8bb0', 7)}${ln(`M12 ${Y - 2}H${a}M${b} ${Y - 2}H${c}M${d} ${Y - 2}H308`, '#9dc0d8', 2)}
      ${ar(78, 14, 52, RED)}${ar(226, 33, 44, GR)}
      ${mark(78, 30, false, 14)}${mark(226, 36, true, 14)}
      ${tg(78, 180, 'せまい V', null, null, 14.5)}${tg(226, 180, '55ど いじょう', null, null, 14.5)}
      ${C('くびが はさまらない かくど', GC, 18.5)}`);
  }

  {
    // 1ミリ ＝ 2.4。あなは 16ミリ
    const pl2 = (cx) => `${box(cx - 74, 112, 54.8, 28, '#5a8bb0')}${box(cx - 74, 112, 54.8, 5, '#9dc0d8')}${box(cx - 74, 133, 54.8, 7, '#3f6f94')}${box(cx + 19.2, 112, 54.8, 28, '#5a8bb0')}${box(cx + 19.2, 112, 54.8, 5, '#9dc0d8')}${box(cx + 19.2, 133, 54.8, 7, '#3f6f94')}`;
    const rod = (cx, w, y1, y2) => `${box(cx - w / 2, y1, w, y2 - y1, '#d9b07c')}${box(n1(cx - w / 2), y1, n1(w * 0.25), y2 - y1, '#edd0a4')}${box(n1(cx + w * 0.22), y1, n1(w * 0.28), y2 - y1, '#b98d62')}<ellipse cx="${cx}" cy="${y1}" rx="${w / 2}" ry="${n1(w * 0.14)}" fill="#f3dcb4"/>`;
    add('sld-finger', '320 246', '8ミリの ぼうが はいって 25ミリの ぼうが はいらない あなは、ゆびが ぬけなく なる ので つくらない', `
      ${halves('#e6ebdc', '#f1e4d0', '')}${box(0, 176, 159, 32, '#b98d62')}${box(161, 176, 159, 32, '#b98d62')}${box(0, 176, 320, 4, '#d2a878')}
      ${box(6, 140, 10, 36, '#8a9a9f')}${box(143, 140, 10, 36, '#8a9a9f')}${box(167, 140, 10, 36, '#8a9a9f')}${box(304, 140, 10, 36, '#8a9a9f')}
      ${pl2(80)}${rod(80, 19.2, 62, 160)}${pl2(240)}${rod(240, 60, 62, 111)}
      ${dim(70.4, 48, 89.6, 48, NAVY)}${dim(210, 46, 270, 46, NAVY)}${arrow(116, 104, 180, 30, GR, 8)}${ln('M288 74V96M279 98H297', RED, 5)}
      ${tg(80, 26, '8ミリ', null, null, 14.5)}${tg(240, 26, '25ミリ', null, null, 14.5)}${tg(80, 192, 'はいる', null, null, 13.5)}${tg(240, 192, 'はいらない', null, null, 13.5)}${tg(160, 160, 'おなじ あな', null, null, 13)}${mark(160, 126, false, 14)}
      ${C('ゆびが ぬけない あなは だめ', GC, 18.5)}`);
  }

  add('sld-fence', '320 246', 'おどりばの まわりの さくは、すりぬけられず、うえに たちにくい かたちに する', `
    ${bg(246, '#cfe5ec')}${cloud(290, 60, 0.7)}<path d="M0 176Q80 160 170 168T320 162V208H0Z" fill="${HILL}"/>
    ${box(56, 170, 14, 38, '#5a8bb0')}${box(66, 170, 4, 38, '#3f6f94')}${box(250, 170, 14, 38, '#5a8bb0')}${box(260, 170, 4, 38, '#3f6f94')}
    ${person(124, 166, 3.25, { top: '#e58f86', long: true, hair: '#6b4a35' })}${person(206, 166, 3.05, { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' })}
    ${rep(10, i => { const x = 50 + i * 24, y = n1(110 - 15 * Math.sin((i + 0.2) / 9.4 * Math.PI)); return bar(x, y, n1(162 - y), 8); })}
    <path d="M50 109Q160 79 272 109" stroke="#4f7fa8" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M52 106Q160 76 270 106" stroke="#9dc0d8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${box(36, 160, 250, 15, '#e5b844')}${box(36, 169, 250, 6, '#c4972c')}
    ${tg(160, 18, 'うえは たちにくい かたち', 252, 103, 13).replace('M160 18L252 103', 'M238 26L252 103')}${tg(160, 192, 'すりぬけられない', 174, 146, 13.5)}
    ${C('おどりばの さく', GC, 20)}`);

  {
    // うえから みた ず。1メートル ＝ 30。すべりだいは 4.6メートル、まわりに 1.8メートル
    const tp = (x, y, r) => `${shadow(x + 4, y + 5, r, r)}<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9f7f"/><circle cx="${n1(x - r * 0.25)}" cy="${n1(y - r * 0.25)}" r="${n1(r * 0.55)}" fill="#7db594"/>`;
    add('sld-zone', '320 246', 'すべりだいの まわりには、ほかの ゆうぐを おかない ばしょを 1.5メートルから 1.8メートル とる', `
      ${bg(246, '#a9c79a')}${ln('M0 24Q40 18 60 28M250 200Q290 192 320 198', '#9abd8c', 6)}${tp(8, 12, 22)}${tp(312, 186, 20)}
      ${box(292, 6, 40, 52, '#8a6446')}${box(297, 11, 35, 42, '#e6cf9c')}
      <rect x="37" y="42" width="246" height="134" rx="30" fill="#e6d4a4"/><rect x="37" y="42" width="246" height="134" rx="30" fill="none" stroke="${GR}" stroke-width="3.500" stroke-dasharray="9 6"/>
      ${box(94, 100, 140, 27, '#2a2924').replace('/>', ' opacity=".14"/>')}
      ${box(91, 97, 28, 3, '#5a8bb0')}${box(91, 119, 28, 3, '#5a8bb0')}${rep(4, i => box(92 + i * 7, 98, 4, 23, '#e5b844'))}
      ${box(119, 94, 22, 30, '#e5b844')}${box(119, 93, 24, 4, '#4f7fa8')}${box(119, 121, 24, 4, '#4f7fa8')}
      ${box(141, 95, 88, 28, '#a84c39')}${box(141, 99, 88, 20, '#c9634e')}${box(141, 102, 60, 6, '#e08a76')}${box(201, 99, 28, 20, '#dc8472')}
      ${[[91, 109, 39, 109], [229, 109, 281, 109], [160, 93, 160, 44], [160, 125, 160, 174]].map(([a, b, c, d]) => av(a + Math.sign(c - a) * 4, b + Math.sign(d - b) * 4, c, d, GR, 7)).join('')}
      ${tg(160, 22, 'まわりに あける ばしょ', null, null, 14)}${tg(254, 130, '1.8m', null, null, 12)}${tg(66, 130, '1.8m', null, null, 12)}${tg(288, 72, 'すなば', null, null, 12)}${tg(110, 192, 'うえから みた ところ', null, null, 12.5)}
      ${C('1.5〜1.8メートル あける', GC, 19)}`);
  }

  {
    // 1メートル ＝ 40。おどりばの たかさ 120 が 2m／3m
    const G = 196, M = 40;
    add('sld-fall', '320 246', 'おちる かもしれない たかさは、ようじむけで 2メートル、じどうむけで 3メートルまで', `
      ${park(246, 124, '#dcebee')}${sand(182)}
      ${clip('sld-fall-a', 0, 0, 320, 208, sl(132, G, n1(2 * M / 123 * 100) / 100, { fl: 1, k: top(1.5, { top: '#e58f86', bottom: PT, hair: '#6b4a35', long: true, happy: true }) }) + sl(186, G, n1(3 * M / 123 * 100) / 100, { k: top(1.35, { ...SA, happy: true }) }))}
      ${box(153, G - 3 * M, 14, 3 * M, '#f3dcb4')}${box(163, G - 3 * M, 4, 3 * M, '#d9b07c')}${ln(rep(7, i => `M153 ${G - i * 20}h${i % 2 ? 5 : 10}`), INK, 1.6)}
      ${ln(`M106 ${G - 80}H153M167 ${G - 120}H226`, RED, 3, ' stroke-dasharray="6 5"')}
      ${tg(130, 96, '2m', null, null, 16)}${tg(182, 56, '3m', null, null, 16)}
      ${tg(60, 58, 'ようじむけ', null, null, 13.5)}${tg(184, 24, 'じどうむけ', null, null, 13.5)}
      ${C('おちる たかさの うえの げん', GC, 18.5)}`);
  }

  add('sld-ground', '320 246', 'すべりだいの したを コンクリートや アスファルトの かたい じめんに しない', `
    ${halves('#e3e0ee', '#dcebee', '')}<path d="M0 118Q80 102 159 112V208H0Z" fill="#b9c78c"/><path d="M161 112Q240 100 320 118V208H161Z" fill="${HILL}"/>
    ${box(0, 150, 78, 58, '#b9bdb8')}${box(0, 150, 78, 5, '#d4d7d2')}${box(78, 150, 81, 58, '#5f656b')}${box(78, 150, 81, 5, '#7d848a')}${rep(14, i => `<circle cx="${84 + (i * 23) % 72}" cy="${162 + (i * 17) % 42}" r="1.600" fill="#8a9197"/>`)}${ln('M24 156V208M54 156V208', '#a5aaa5', 1.5)}
    ${box(161, 150, 159, 58, '#d9c08f')}<path d="M161 152Q200 144 240 151T320 150V158H161Z" fill="#e8d3a4"/>${rep(16, i => `<circle cx="${168 + (i * 29) % 148}" cy="${164 + (i * 19) % 40}" r="1.900" fill="#bfa06a"/>`)}
    ${clip('sld-ground-a', 0, 0, 159, 208, sl(4, 153, 0.58))}${clip('sld-ground-b', 161, 0, 159, 208, sl(165, 153, 0.58))}
    ${mark(118, 34, false, 16)}${mark(280, 34, true, 16)}
    ${tg(47, 171, 'コンクリート', null, null, 11.5)}${tg(112, 195, 'アスファルト', null, null, 11.5)}${tg(240, 188, 'すな', null, null, 14)}
    ${C('かたい じめんには おかない', GC, 18.5)}`);

  add('sld-check', '320 246', 'ゆうぐは とし 1かい いじょう くわしく てんけんする。ゆうぐの あんぜんの しるし SPマークも めじるしに なる', `
    ${park(246, 122, '#e6ebdc')}${tree(18, 128, 1.2)}${sand(180)}
    ${sl(92, 194, 0.98)}
    ${shadow(66, 201, 28, 4)}${stand([62, 200], 2.15, { top: '#5f9f7f', bottom: '#4a4f5c', hair: '#3f3a36', armN: [[1, -13], [7, -8], [13, -11]], ex: '<path d="M-9 -28Q-9 -36 1 -36Q11 -36 11 -28L14 -27H-9Z" fill="#e5b844"/><path d="M8 -9L21 -13L18 -24L6 -20Z" fill="#a97b55"/><path d="M9 -11L19 -14L16.500 -22.500L7.500 -19.500Z" fill="#fffdf8"/><path d="M10 -18l6 -2M10.500 -15l6 -2" stroke="#8a9a9f" stroke-width="1.200"/><circle cx="13" cy="-10.500" r="2.400" fill="#f3cfae"/>' })}
    ${mt('M161 136L204 76V122Z', WHITE).replace('/>', ' opacity=".6"/>')}<rect x="150" y="128" width="22" height="16" rx="3" fill="${WHITE}" stroke="${GR}" stroke-width="2"/>
    <rect x="204" y="30" width="96" height="58" rx="10" fill="${WHITE}" stroke="${GR}" stroke-width="4"/>${B(252, 70, 'SP', GR, 30)}
    ${tg(250, 104, 'あんぜんの しるし', null, null, 13)}${tg(56, 74, 'てんけん', null, null, 14)}
    ${C('とし 1かい いじょう てんけん', GC, 18.5)}`);

  {
    // のって いる 人の めで みた おりぐち。みぞは おくへ すぼまる
    const f = (i, y) => n1(160 + (i - 8) * (13 + (y - 40) * 0.055)), Q = (i, j, a, b, c) => mt(`M${f(i, a)} ${a}H${f(j, a)}L${f(j, b)} ${b}H${f(i, b)}Z`, c);
    const shoe = x => `<ellipse cx="${x}" cy="176" rx="15" ry="26" fill="#a84c39"/><ellipse cx="${x}" cy="173" rx="13" ry="24" fill="#c9634e"/><path d="M${x - 9} 176Q${x} 166 ${x + 9} 176V208H${x - 9}Z" fill="#4f6f8c"/><path d="M${x - 6} 160h12M${x - 6} 166h12" stroke="#fffdf8" stroke-width="2.200"/>`;
    add('sld-escalator', '320 246', 'エスカレーターの おりぐちの「くし」は、だんの みぞに かみあって、くつや ゆびが すきまに はいらないように して いる', `
      ${bg(246, '#ddd3bf')}${box(0, 0, 320, 40, '#e9dfcb')}${ln('M0 40H320', '#c9bda4', 3)}
      ${mt(`M0 208V120L${f(0, 40) - 16} 40H${f(0, 40)}L${f(0, 208)} 208Z`, '#aab6ba')}${mt(`M320 208V120L${f(16, 40) + 16} 40H${f(16, 40)}L${f(16, 208)} 208Z`, '#aab6ba')}${mt('M0 208V150L36 40H46L14 208Z', INK)}${mt('M320 208V150L284 40H274L306 208Z', INK)}
      ${Q(0, 16, 40, 208, '#4f5c64')}${rep(16, i => Q(i + 0.02, i + 0.52, 88, 208, '#c3cdd1'))}${rep(16, i => Q(i + 0.4, i + 0.52, 88, 208, '#8a9a9f'))}
      ${rep(16, i => { const a = i + 0.56, b = i + 0.96; return mt(`M${f(a, 88)} 88H${f(b, 88)}L${f(b - 0.08, 122)} 122Q${f(i + 0.76, 126)} 128 ${f(a + 0.08, 122)} 122Z`, '#f2cf6b'); })}
      ${Q(0, 16, 46, 92, '#e5b844')}${Q(0, 16, 86, 92, '#c4972c')}${Q(0, 16, 46, 50, '#f2cf6b')}${rep(5, i => `<circle cx="${80 + i * 40}" cy="68" r="3" fill="#a97b24"/>`)}
      ${shoe(142)}${shoe(180)}${arrow(238, 142, 0, 40, TIP, 10)}
      ${tg(160, 22, 'おりぐち', null, null, 13.5)}${tg(50, 104, 'くし', f(3.76, 110), 110, 14)}${tg(62, 188, 'だんの みぞ', f(3.76, 150), 150, 13)}
      ${C('すきまの かたちを きめて ふせぐ', GC, 17.5)}`);
  }

  add('sld-gap-look', '320 246', 'すべりだしの まわりを よこから みて、てすりと ゆかの つなぎめに、ひもが はさまりそうな すきまが ないかを さがす', `
    ${park(246, 124, '#f3e8d2')}${sand(180)}
    ${clip('sld-gap-look-a', 0, 0, 320, 208, sl(84, 204, 1.02))}
    ${shadow(46, 202, 26, 4)}${stand([42, 201], 1.95, { top: '#8f73b8', bottom: PT, long: true, hair: '#6b4a35', head: -16, armN: [[1, -13], [8, -14], [10, -23]] })}
    <path d="M66 110L154 83" stroke="${TIP}" stroke-width="2.600" stroke-dasharray="6 5"/>
    ${mt('M170 66L206 34L236 122Z', WHITE).replace('/>', ' opacity=".6"/>')}<circle cx="170" cy="80" r="15" fill="none" stroke="${WHITE}" stroke-width="3.500"/>
    <circle cx="252" cy="78" r="58" fill="${WHITE}"/><clipPath id="sld-gap-look-b"><circle cx="252" cy="78" r="53"/></clipPath><g clip-path="url(#sld-gap-look-b)">${box(190, 20, 130, 120, '#cfe5ec')}${mt('M252 62Q284 64 320 96V120L252 84Z', '#a84c39')}${box(190, 84, 64, 20, '#e5b844')}${box(190, 97, 64, 7, '#c4972c')}${box(236, 14, 15, 72, '#5a8bb0')}${box(246, 14, 5, 72, '#3f6f94')}${mt('M252 80Q284 82 320 114V136L250 104Z', '#c9634e')}${mt('M252 80Q284 82 320 114V120L252 87Z', '#e08a76')}</g><circle cx="250" cy="86" r="19" fill="none" stroke="${TIP}" stroke-width="3.500" stroke-dasharray="6 4"/>
    ${tg(196, 18, 'てすり', 243, 44, 13)}${tg(188, 134, 'ゆか', 214, 94, 13)}${tg(256, 156, 'すきまは ない？', 251, 88, 13)}${tg(48, 82, 'よこから', null, null, 13)}
    ${C('つなぎめの すきまを みる', GC, 18.5)}`);
})();
