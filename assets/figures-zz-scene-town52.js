// 場面の図：まちなか その52（ふだ・でんせんの たま・はし）。部品は figures-zz-0kit.js、ひとと でんちゅうの 見た目は その48〜51 と おなじ
(() => {
  const { INK, WHITE, T, shadow, cloud, tree, arrow, bg, add } = window.AHA_SCENE;
  const pl = a => 'M' + a.map(p => p.join(' ')).join('L');
  const n1 = v => +v.toFixed(1);
  const B = (x, y, s, c = '', z = 14.5) => T(x, y, s, z, c, 'middle', 700);
  const tg = (cx, cy, s, tx, ty, z = 12, c = INK) => { const w = n1([...s].reduce((n, k) => n + (k === ' ' ? 0.35 : /[ -~]/.test(k) ? 0.62 : 1), 0) * z + 15); return `<g class="lb">${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${c}" stroke-width="1.300"/><circle cx="${tx}" cy="${ty}" r="2.800" fill="${c}" stroke="${WHITE}" stroke-width="1.200"/>`}<rect x="${n1(cx - w / 2)}" y="${cy - 10}" width="${w}" height="20" rx="10" fill="${WHITE}"/>${T(cx, n1(cy + z * 0.36), s, z)}</g>`; };
  const box = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}"/>`;
  const mt = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const NAVY = '#36506b', GOLD = '#fbe08a', RED = '#d9503f', BLU = '#3f78ab', CH = '#e5b844', TEAL = '#35606a', BRN = '#6b4a33', SK = '#f3cfae', PT = '#4f6f8c';
  const hatOf = (h, c) => h ? `<path d="M-9.500 -2.500Q-10 -13 0 -13T9 -4.500L12 -3.500V-2Z" fill="${c}"/><path d="M-5 -10.500Q-2 -12 1 -11.500" stroke="#fff" stroke-width="1.500" opacity=".6" fill="none" stroke-linecap="round"/>` : '';
  const kid = (x, y, s, o = {}) => {
    const { flip = 1, coat, top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', long = false, armN = [[0, -13], [3, -7], [6, -2]], legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], robe, obi = '#e9d9a8', skirt, sit, hat, hc = '#4a4f5c', happy = false, head = 0, ex = '', har } = o, R = robe || top;
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e[0] - 0.5} ${e[1] + 1.5}h4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const e = armN[armN.length - 1];
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s * flip} ${s})">${sit ? mt('M-6 -3Q-11 0 -10 7H14Q16 1 6 -2Z', R) + mt('M-10 4H14V7H-10Z', INK).replace('/>', ' opacity=".18"/>') : robe ? mt('M-5.500 0L-6 17H7L6 0Z', R) + mt('M-6 17H7L5.500 19.300H-5Z', INK) : leg(legF) + leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${R}"/>${coat ? mt('M-5 -3H5.500L8 10H-8Z', coat) : ''}${har ? '<path d="M-3.500 -17L3.500 -3M4.500 -17L-3 -3M-5 -3H5.500M-3 -2L-3 3M3 -2L4 3" stroke="#e8742f" stroke-width="1.900" fill="none"/>' : ''}${skirt ? mt('M-5 -3H5.500L8 17H-9Z', skirt) : ''}${robe ? box(-5.2, -6, 10.8, 5, obi) + mt('M-1 -18L5 -11L5.400 -14L3 -18Z', WHITE) : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${SK}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${SK}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${SK}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/>${hatOf(hat, hat === 'bun' ? hair : hc)}</g><path d="${pl(armN)}" stroke="${R}" stroke-width="${robe ? 6 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl(armN)}" stroke="${INK}" stroke-width="${robe ? 6 : 4.4}" opacity=".1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e[0]}" cy="${e[1]}" r="2.400" fill="${SK}"/>${ex}</g>`;
  };
  const stand = ([x, y], s, o = {}) => kid(x, y - 19.3 * s, s, { armN: [[1, -13], [7, -12], [12, -15]], ...o });
  const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const cap = (h, y, s, c, z = 17) => box(0, y, 320, h - y, c) + B(160, n1((y + h) / 2 + z * 0.36), s, WHITE, z);
  const GR = (y, h, c = '#cdbb99', d = '#b8a582') => box(0, y, 320, h, c) + box(0, y, 320, 5, d);
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const pole = (x, t, b, a, c, sh = 1) => (sh ? shadow(x, b, c * 1.3, c * 0.25) : '') + mt(`M${n1(x - a / 2)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x - c / 2)}Z`, '#b9bdbc') + mt(`M${n1(x + a * 0.16)} ${t}H${n1(x + a / 2)}L${n1(x + c / 2)} ${b}H${n1(x + c * 0.16)}Z`, '#92979a') + mt(`M${n1(x - a / 2)} ${t}h${n1(a * 0.22)}L${n1(x - c * 0.28)} ${b}H${n1(x - c / 2)}Z`, '#d5d8d6') + `<ellipse cx="${x}" cy="${t}" rx="${n1(a / 2)}" ry="${n1(a * 0.18)}" fill="#d5d8d6"/>`;
  const ins = (x, y, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><path d="M-2 0V-3H-6V-6H-3V-8H-5V-11H5V-8H3V-6H6V-3H2V0Z" fill="${WHITE}"/><path d="M0 0V-3H6V-6H3V-8H5V-11H2V0Z" fill="#c3cdd1"/></g>`;
  const arm = (x, y, w, t = 5) => box(n1(x - w), n1(y), n1(2 * w), t, '#8d9ca4') + box(n1(x - w), n1(y + t * 0.6), n1(2 * w), n1(t * 0.4), '#6f7f88');
  const house = (x, b, s, c = '#c9634e', d = '#a94f3d', lit) => `<g transform="translate(${x} ${b}) scale(${s})">${box(-30, -34, 60, 34, '#f6ecd6') + box(18, -34, 12, 34, '#dccbab') + mt('M-38 -32L-24 -58H24L38 -32Z', c) + mt('M24 -58L38 -32H20L12 -58Z', d) + box(-22, -25, 18, 14, lit ? '#ffe08a' : '#8fb8cb') + box(-14, -25, 2, 14, WHITE) + box(4, -24, 11, 24, '#8a5f3f')}</g>`;
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const wire = (d, c = HV, w = 6) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path transform="translate(0 ${-w * 0.2})" d="${d}" stroke="#fff" stroke-width="${n1(w * 0.22)}" opacity=".4" fill="none"/>`;
  const PC = { e: ['#fbf0cf', '#e8d6a4', '#d9705c'], p: ['#d9eaf5', '#b5d0e3', '#3f78ab'], o: ['#f4c93c', '#d8a81f', '#f4c93c'], w: ['#fffdf8', '#d5dbdb', '#fffdf8'] };
  const fuda = (x, y, w, h, k, o = {}) => { const [a, b, c] = PC[k], l = n1(x - w / 2); return box(l + 2, y + 2, w, h, '#6f787b') + box(l, y, w, h, a) + box(n1(x + w * 0.34), y, n1(w * 0.16), h, b) + (o.mark === 0 ? '' : box(l, y, w, n1(h * 0.12), c)); };
  const wall = (y, b, c = '#e0cda9', d = '#d8c39c') => box(0, y, 320, b - y, '#c3ab80') + rep(6, i => box(i * 56 - 10, y, 54, b - y, i % 2 ? c : d)) + box(0, y - 5, 320, 6, '#a98a63');
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const WK = { top: '#6f9fc4', bottom: '#46586a', hat: 1, hc: '#f0c94a' };
  const SKY = '#cfe5ec', GN = '#2f5f58', DK = '#5b666c';
  // やじるし：(x1, y1) から (x2, y2) へ
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  // ---------- でんせん・たま・てっとう ----------
  // たるんだ せん。d は たるみ。p(t) で せんの うえの 点
  const sag = (x1, y1, x2, y2, d) => { const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + 2 * d; return { d: `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`, p: t => [n1(x1 * (1 - t) ** 2 + 2 * cx * t * (1 - t) + x2 * t * t), n1(y1 * (1 - t) ** 2 + 2 * cy * t * (1 - t) + y2 * t * t)] }; };
  const line = (d, w = 1.8, c = '#4a4f52') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const BC = { r: ['#d9533c', '#b03f2c'], w: ['#fffdf8', '#b7c6ca'], o: ['#ea8436', '#c5661f'], y: ['#f0c53f', '#cf9f22'] };
  const bal = (x, y, r, k) => `<g transform="translate(${x} ${y}) scale(${n1(r) / 10})"><circle r="10" fill="${BC[k][0]}"/><path d="M4.700 -8.800A10 10 0 1 1 -8.200 5.600Q6 6 4.700 -8.800Z" fill="${BC[k][1]}"/><circle cx="-3.500" cy="-3.800" r="2.400" fill="#fff" opacity=".65"/></g>`;
  // ほねぐみの てっとう。t は てっぺん、b は ねもと、w は ねもとの はばの はんぶん、cs は うえから じゅんの いろ
  const tw = (x, t, b, w, cs = ['#8d9ca4'], o = {}) => {
    const { n = 6, lw = 2, arms = [0.1, 0.22, 0.34], aw = w * 0.95 } = o, h = b - t, hw = y => w * (0.13 + 0.87 * ((y - t) / h) ** 1.25);
    const ys = [...Array(n + 1)].map((_, i) => t + h * i / n);
    return arms.map((f, i) => { const y = n1(t + h * f), a = n1(aw * (i === 1 ? 1.25 : 1)); return `<path d="M${n1(x - a)} ${y}H${n1(x + a)}M${n1(x - a)} ${y}L${x} ${n1(y - h * 0.05)}L${n1(x + a)} ${y}" stroke="${o.ac || '#7f8d94'}" stroke-width="${n1(lw * 0.8)}" fill="none"/><path d="M${n1(x - a)} ${y}v${n1(h * 0.045)}M${n1(x + a)} ${y}v${n1(h * 0.045)}" stroke="${WHITE}" stroke-width="${n1(lw * 1.1)}"/>`; }).join('')
      + rep(n, i => { const a = ys[i], c = ys[i + 1], p = hw(a), q = hw(c); return `<path d="M${n1(x - p)} ${n1(a)}L${n1(x - q)} ${n1(c)}H${n1(x + q)}L${n1(x + p)} ${n1(a)}H${n1(x - p)}L${n1(x + q)} ${n1(c)}M${n1(x + p)} ${n1(a)}L${n1(x - q)} ${n1(c)}" stroke="${cs[i % cs.length]}" stroke-width="${lw}" fill="none" stroke-linejoin="round"/>`; });
  };
  const hill = (d, c) => mt(`M0 ${d}V400H0Z`, c);
  const wave = (a, c = '#cfe6ef') => `<path d="${a.map(([x, y, s = 1]) => `M${x} ${y}q${4 * s} ${-3 * s} ${8 * s} 0t${8 * s} 0`).join('')}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  const fir = (x, y, s, c = '#3f7a5c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-1.500 0V-5H-11L-5 -14H-8L0 -28L8 -14H5L11 -5H1.500V0Z" fill="${c}"/>`;
  const dim = (x1, x2, y, c = NAVY) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12" stroke="${c}" stroke-width="2.400" stroke-linecap="round"/>`;

  // ---------- となりの ふだ ----------
  add('plate-look-next', '320 252', 'となりのでんちゅうのふだとくらべる。なまえはおなじで、すうじだけちがうかたしかめる', `
    ${bg(252, SKY)}${cloud(160, 78, 0.8)}${house(160, 178, 1.25, '#7fa08a', '#64866f')}${wall(156, 200)}${GR(196, 56)}
    ${wire('M-4 58Q30 66 62 58Q160 80 258 58Q290 66 324 58', '#4a4f52', 2)}
    ${[62, 258].map(x => pole(x, 44, 206, 24, 32) + arm(x, 64, 28, 5) + ins(x - 18, 64, 0.8) + ins(x + 18, 64, 0.8)).join('')}
    ${fuda(62, 92, 58, 78, 'e')}${fuda(258, 92, 58, 78, 'e')}
    ${B(59, 128, '○○', INK, 17)}${B(59, 156, '12', RED, 22)}${B(255, 128, '？', INK, 19)}${B(255, 156, '？', RED, 22)}
    ${shadow(140, 211, 20, 3)}${stand([140, 210], 1.4, { ...KID, head: -6, armN: POINT, happy: true })}
    ${av(112, 108, 210, 108, '#e8742f', 9)}
    ${B(160, 32, 'となりは', INK, 22)}
    ${cap(252, 214, 'なまえは おなじ？ すうじは？', NAVY, 17)}`);

  // ---------- みえにくい せん ----------
  {
    const s = sag(30, 74, 290, 70, 34);
    add('ball-thin-wire', '320 236', 'ほそいでんせんは、やまやそらのいろにとけこんで、そらからはみえにくい', `
      ${bg(236, '#cfe1e4')}${cloud(60, 40, 0.7, '#dfebec')}${cloud(276, 34, 0.6, '#dfebec')}
      <path d="M0 96Q50 62 106 92T214 84T320 78V236H0Z" fill="#b4cfc8"/><path d="M0 116Q60 78 124 116Q170 146 214 112Q264 76 320 104V236H0Z" fill="#9bbfae"/>
      <path d="M0 128Q60 116 104 160Q136 192 142 236H0Z" fill="#83ae97"/><path d="M320 122Q256 122 214 164Q184 196 182 236H320Z" fill="#8cb69f"/><path d="M142 236Q146 196 164 172H172Q180 200 182 236Z" fill="#8bb4c6"/>
      ${[[18, 170, 0.8], [52, 184, 0.9], [84, 212, 0.9], [26, 216, 1], [240, 186, 0.8], [292, 170, 0.8], [220, 222, 0.9]].map(a => fir(...a, '#6f9f87')).join('')}
      ${tw(30, 74, 134, 11, ['#a3b9b6'], { lw: 1, ac: '#a3b9b6' })}${tw(290, 70, 132, 11, ['#a3b9b6'], { lw: 1, ac: '#a3b9b6' })}
      ${line(s.d, 1, '#8fb0a9')}${line(sag(20, 84, 280, 80, 34).d, 0.9, '#93b4ac')}
      ${B(160, 34, 'でんせんは どこ？', INK, 21)}
      ${tg(224, 206, 'ほそくて みえにくい', ...s.p(0.62), 13)}`);
  }

  // ---------- パイロットから ----------
  {
    const s = sag(-10, 92, 330, 86, 26), FR = '#3d474d';
    add('ball-pilot-view', '320 252', 'たまをつけると、ヘリコプターやひこうきのパイロットから、でんせんがあることがわかる', `
      ${bg(252, '#bfdde8')}${cloud(70, 58, 0.6)}${cloud(250, 60, 0.5)}
      <path d="M0 116Q60 78 124 116Q170 146 214 112Q264 76 320 104V252H0Z" fill="#a3c6ad"/><path d="M0 134Q70 122 112 160Q134 182 138 252H0Z" fill="#6fa57f"/><path d="M320 128Q256 128 214 162Q186 190 184 252H320Z" fill="#7fb58f"/><path d="M138 252Q146 180 164 160H172Q182 190 184 252Z" fill="#6a98bd"/>
      ${[[50, 172, 0.8], [90, 184, 0.7], [246, 176, 0.7], [226, 188, 0.7]].map(a => fir(...a)).join('')}
      ${line(s.d, 1.6)}${[['r', 0.24], ['w', 0.5], ['r', 0.76]].map(([k, t]) => bal(...s.p(t), 14, k)).join('')}
      <path fill-rule="evenodd" d="M0 0H320V252H0ZM34 40Q22 40 20 54L12 168Q12 178 22 178H298Q308 178 308 168L300 54Q298 40 286 40Z" fill="${FR}"/><path d="M34 40Q22 40 20 54L12 168" stroke="#6d7a81" stroke-width="3" fill="none"/>
      <path d="M0 188Q160 168 320 188V252H0Z" fill="#59666d"/><path d="M0 188Q160 168 320 188V193Q160 173 0 193Z" fill="#7a888f"/>
      ${[[50, 212], [90, 209], [130, 208]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="#2c3438"/><circle cx="${x}" cy="${y}" r="12" fill="#e9efe9"/><path d="M${x} ${y}L${x + [6, -5, 3][i]} ${y - 7}" stroke="${RED}" stroke-width="2.400" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`).join('')}
      ${[0, 1, 2, 3].map(i => `<circle cx="${42 + i * 28}" cy="238" r="4" fill="${['#e5b844', '#5fae8c', '#c9634e', '#8fc0dc'][i]}"/>`).join('')}
      <path d="M196 252Q198 226 226 222H262Q290 226 292 252Z" fill="#4f7fa8"/><path d="M262 222Q290 226 292 252H272Q272 232 256 222Z" fill="#3b658a"/><path d="M234 210H254V226Q244 232 234 226Z" fill="#e8b993"/><circle cx="244" cy="192" r="25" fill="#5a4334"/><path d="M220 192Q218 164 244 164T268 192" stroke="#e8edec" stroke-width="5" fill="none"/><path d="M214 184h9v22h-9q-4 -11 0 -22zM265 184h9q4 11 0 22h-9z" fill="#cdd5d6"/>
      ${B(160, 28, 'パイロットから みえる', WHITE, 19)}`);
  }

  // ---------- どこに ついている ----------
  {
    const s = sag(24, 52, 136, 52, 25);
    add('ball-where', '320 246', 'たまがついているのは、たにやかわをまたぐたかいせん。まちのでんちゅうのでんせんにはついていない', `
      ${bg(246, SKY)}
      <path d="M0 116Q40 96 80 112T160 106V206H0Z" fill="#a9c9b8"/><path d="M50 206V180H112V206Z" fill="#6a98bd"/>${wave([[62, 190], [84, 200]])}
      <path d="M0 122H38Q46 160 60 206H0Z" fill="#6fa57f"/><path d="M160 122H124Q116 160 102 206H160Z" fill="#7fb58f"/>
      ${line(sag(12, 72, 126, 72, 25).d, 1.1, '#7d8a90')}${line(s.d, 1.6)}${tw(24, 52, 124, 13, ['#e07a34', WHITE], { lw: 1.8 })}${tw(136, 52, 124, 13, ['#e07a34', WHITE], { lw: 1.8 })}
      ${[['r', 0.25], ['w', 0.5], ['r', 0.75]].map(([k, t]) => bal(...s.p(t), 7.5, k)).join('')}
      <path d="M160 0H320V206H160Z" fill="#e7e6d6"/><path d="M160 186H320V206H160Z" fill="#b9b2a2"/><path d="M160 186H320V189H160Z" fill="#9c9585"/>
      ${line('M160 90Q172 96 188 92Q240 108 292 92Q306 96 320 92M160 98Q172 104 188 100Q240 116 292 100Q306 104 320 100', 1.4)}
      ${house(240, 187, 0.98)}${[188, 292].map(x => pole(x, 80, 192, 9, 12) + arm(x, 90, 13, 3)).join('')}
      <path d="M158.500 0h3V206h-3z" fill="${WHITE}"/>
      ${mark(80, 28, 1, 14)}${mark(240, 28, 0, 14)}
      ${box(0, 206, 160, 40, GN)}${box(160, 206, 160, 40, '#7a5140')}${B(80, 231.500, 'かわを またぐ せん', WHITE, 14.5)}${B(240, 231.500, 'まちの でんせん', WHITE, 14.5)}`);
  }

  // ---------- 60メートル いじょう ----------
  {
    const s = sag(40, 28, 280, 28, 22), c = s.p(0.5);
    add('ball-law-60m', '320 256', 'きまり。じめんやみずのめんから60メートルいじょうのたかさで、おおきなみちやかわ、せんろとまじわるせんなどに、ひるまのめじるしをつける', `
      ${bg(256, SKY)}${cloud(100, 104, 0.7)}${cloud(236, 84, 0.5)}
      <path d="M0 176Q50 150 110 168T220 160T320 166V256H0Z" fill="#a9c9b8"/><path d="M0 202H320V256H0Z" fill="#6a98bd"/><path d="M0 202H320V210H0Z" fill="#8dbbd3"/>
      <path d="M0 184H64Q72 200 92 256H0Z" fill="#6fa57f"/><path d="M320 184H256Q248 200 228 256H320Z" fill="#7fb58f"/>${wave([[108, 226], [196, 222], [150, 244], [184, 240]])}
      <path d="M96 206H124L119 214H101Z" fill="#c9634e"/><path d="M104 199H115V206H104Z" fill="${WHITE}"/>
      ${line(sag(26, 48, 266, 48, 22).d, 1.2, '#7d8a90')}${line(sag(54, 48, 294, 48, 22).d, 1.2, '#7d8a90')}${line(s.d, 2)}
      ${tw(40, 28, 188, 22, ['#e07a34', WHITE], { lw: 2.6, n: 7 })}${tw(280, 28, 188, 22, ['#e07a34', WHITE], { lw: 2.6, n: 7 })}
      ${[['r', 0.27], ['w', 0.5], ['r', 0.73]].map(([k, t]) => bal(...s.p(t), 10, k)).join('')}
      <path d="M160 56V206M152 56h16M152 206h16" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
      <g class="lb"><rect x="102" y="116" width="116" height="50" rx="12" fill="${WHITE}"/>${T(160, 138, '60メートル', 19, RED, 'middle', 700)}${T(160, 158, 'いじょう', 14, INK, 'middle', 700)}</g>
      ${tg(160, 18, 'ひるまの めじるし', ...s.p(0.27), 12)}${tg(204, 240, 'かわ', 178, 226, 13)}`);
  }

  // ---------- おおきさと あいだ ----------
  add('ball-size-spacing', '320 262', 'たまは、はば50センチいじょう。あかまたはオレンジのたまとしろいたまを、じゅんばんに45メートルおきにつける', `
    ${bg(262, '#c6e0ea')}${cloud(28, 122, 0.7)}
    <path d="M0 196Q80 160 170 186T320 176V262H0Z" fill="#9cc39a"/><path d="M0 210Q110 186 220 208T320 204V262H0Z" fill="#7fb07f"/>
    ${line('M-4 33Q160 51 324 33', 2.6)}${bal(50, 38, 15, 'r')}${bal(160, 42, 15, 'w')}${bal(270, 38, 15, 'r')}
    ${dim(50, 157, 72)}${dim(163, 270, 72)}${B(104, 94, '45メートル', NAVY, 16)}${B(216, 94, '45メートル', NAVY, 16)}
    ${shadow(80, 215, 24, 4)}${shadow(142, 215, 24, 4)}${stand([80, 214], 1.65, { ...BOY, happy: true, armN: [[1, -13], [8, -8], [15, -6]] })}${bal(142, 194, 20, 'r')}
    <path d="M122 163V169M162 163V169M122 166H162" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/>
    ${tg(226, 138, '50センチ いじょう', 142, 166, 14, RED)}
    ${cap(262, 224, 'あか（オレンジ）と しろを じゅんばんに', NAVY, 15.5)}`);

  // ---------- しまもようの てっとう ----------
  {
    const st = rep(7, i => { const h = 25, y = 34 + i * h, a = 8 + i * 4, b = a + 4, c = i % 2 ? [WHITE, '#ccd5d6'] : ['#ea8436', '#c5661f']; return `<path d="M${72 - a} ${y}L${72 - b} ${y + h}H${72 + b}L${72 + a} ${y}Z" fill="${c[0]}" opacity=".32"/><path d="M${72 - a} ${y}L${72 - b} ${y + h}M${72 + a} ${y}L${72 + b} ${y + h}" stroke="${c[0]}" stroke-width="5.500"/><path d="M${72 - a} ${y}L${72 + b} ${y + h}M${72 + a} ${y}L${72 - b} ${y + h}M${72 - b} ${y + h - 1.5}H${72 + b}" stroke="${c[1]}" stroke-width="3" fill="none"/><path d="M${72 - a} ${y + 1.5}H${72 + a}" stroke="${c[0]}" stroke-width="3.500"/>`; });
    add('tower-stripes', '320 262', 'たかいてっとうは、いちばんうえからオレンジとしろをじゅんばんにおびのかたちにぬる。しろくひかるあかりをつければ、ぬらなくてよい', `
      ${bg(262, '#a9cfdf')}${cloud(170, 176, 0.8)}
      <path d="M0 196Q70 170 160 190T320 182V262H0Z" fill="#8fbd9b"/><path d="M0 208Q120 198 320 206V262H0Z" fill="#6fa57f"/>${fir(136, 214, 0.9)}${fir(162, 216, 0.7)}${fir(218, 214, 0.8)}
      ${shadow(72, 210, 46, 5)}${st}${shadow(268, 210, 40, 5)}${tw(268, 34, 209, 34, ['#7d8b92'], { lw: 3.4, n: 7, arms: [] })}
      <circle cx="268" cy="27" r="22" fill="#fff" opacity=".35"/><circle cx="268" cy="27" r="14" fill="#fff" opacity=".6"/><circle cx="268" cy="27" r="8" fill="#fff"/><path d="M268 7V2M249 14L245 10M287 14L291 10M243 28H237M293 28H299" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      ${tg(158, 18, 'いちばん うえは オレンジ', 78, 44, 12)}
      <g class="lb"><rect x="118" y="82" width="122" height="46" rx="12" fill="${WHITE}"/>${T(179, 101, 'オレンジと しろを', 13)}${T(179, 119, 'じゅんばんに 7つ', 13)}</g>
      ${cap(262, 222, 'しろい ひかりが あれば ぬらなくて よい', NAVY, 15)}`);
  }

  // ---------- にほんと アメリカ ----------
  {
    const a = sag(-10, 39, 330, 39, 4), b = sag(-10, 158, 330, 158, 3);
    add('ball-jp-us', '320 262', 'にほんは、はば50センチいじょうのあかとしろを45メートルおき。アメリカは、やく91センチのオレンジ、しろ、きいろをやく61メートルおき', `
      ${bg(262, SKY)}<path d="M0 76Q40 44 90 74T200 66T320 74V131H0Z" fill="#a9cbaa"/><path d="M0 92Q160 80 320 92V131H0Z" fill="#8cb98c"/>
      ${box(0, 131, 320, 131, '#f3dcb8')}<path d="M0 214V186H34L40 176H78L86 200H150L160 188H208L216 204H262L268 182H306L312 196H320V262H0Z" fill="#d99f72"/><path d="M0 222Q160 208 320 222V262H0Z" fill="#c98a5e"/>${box(0, 129, 320, 4, WHITE)}
      ${line(a.d, 2.4)}${line(b.d, 2.4)}
      ${[['r', 116], ['w', 188], ['r', 260]].map(([k, x]) => bal(x, 43, 10, k)).join('')}${[['o', 98], ['w', 195.6], ['y', 293.2]].map(([k, x]) => bal(x, 161, 18.2, k)).join('')}
      ${dim(118, 186, 66)}${dim(190, 260, 66)}${dim(98, 193, 190)}${dim(198, 293, 190)}
      ${tg(38, 20, 'にほん', null, null, 14)}${tg(42, 145, 'アメリカ', null, null, 14)}
      ${B(160, 116, '50センチ いじょう・45メートルおき', INK, 15)}${B(160, 246, 'やく91センチ・やく61メートルおき', INK, 15)}`);
  }

  // ---------- いちばん たかい せん ----------
  {
    const s = sag(38, 36, 282, 36, 20), lo = [[14, 74], [62, 74]].map(([p]) => sag(p, 70, p + 244, 70, 22)), l2 = [11, 65].map(p => sag(p, 92, p + 244, 92, 22));
    add('ball-highest-wire', '320 252', 'アメリカのてびきでは、たまはいちばんたかいせんにつける', `
      ${bg(252, '#d7e6ea')}<path d="M0 206V176H40L48 160H92L102 186H214L224 166H276L284 180H320V206Z" fill="#e0b48c"/>${box(0, 200, 320, 52, '#cf9a6c')}
      ${[...lo, ...l2].map(l => line(l.d, 1.5, '#66737a')).join('')}${line(s.d, 2.4)}
      ${tw(38, 36, 206, 25, ['#7d8b92'], { lw: 2.8, arms: [0.18, 0.31] })}${tw(282, 36, 206, 25, ['#7d8b92'], { lw: 2.8, arms: [0.18, 0.31] })}
      ${[['o', 0.27], ['w', 0.5], ['y', 0.73]].map(([k, t]) => bal(...s.p(t), 11, k)).join('')}
      ${tg(160, 18, 'いちばん たかい せん', ...s.p(0.39), 14)}${tg(160, 154, 'したの せんには つけない', ...l2[0].p(0.5), 14)}
      ${cap(252, 214, 'アメリカの てびき', '#7a5140', 17)}`);
  }
  // ---------- 1971ねん ----------
  const plane = (x, y, s, r = 0, win = '') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-44 -4L-54 -24H-44L-30 -6Z" fill="#c9634e"/><path d="M-50 -2C-46 -9 -20 -13 6 -13C26 -13 42 -8 46 0C42 8 20 10 0 10C-22 10 -44 6 -50 -2Z" fill="#fffdf8"/><path d="M-50 -2C-30 4 20 5 46 0C42 8 20 10 0 10C-22 10 -44 6 -50 -2Z" fill="#c3ced2"/><path d="M-46 -1Q0 5 45 1" stroke="#c9634e" stroke-width="2.400" fill="none"/><path d="M24 -10Q36 -8 40 -3H25Z" fill="#5d7f93"/><path d="M-12 -9h9v7h-9zM1 -9h9v7H1zM-25 -8h8v6h-8z" fill="#5d7f93"/>${win}<path d="M10 3L-14 24H-26L-10 3Z" fill="#9aa9b0"/><path d="M-4 12H12Q16 14 12 18H-8Z" fill="#7d8b92"/><path d="M14 4V26" stroke="#4a4f52" stroke-width="2" opacity=".55"/><path d="M-50 -3L-62 -6H-52Z" fill="#a94f3d"/></g>`;
  add('ball-rockefeller', '320 262', '1971ねん、アメリカのアーカンソーしゅうのちじがのったひこうきがくうこうにちかづいたとき、ゆくてにでんせんがあるのをみた。ちじはせんをめだたせるほうほうをさがすようにいった', `
    ${bg(262, '#cfe3e6')}${cloud(286, 108, 0.6)}
    <path d="M0 182Q60 156 130 176T320 168V262H0Z" fill="#a9cbaa"/><path d="M0 196Q160 184 320 194V262H0Z" fill="#86b283"/>
    <path d="M262 220L282 196H292L312 220Z" fill="#7d8386"/><path d="M286.500 199L286.800 204M287 208V215" stroke="#fff" stroke-width="2"/><path d="M296 194V178H300V194Z" fill="#c9bfa8"/><path d="M291 178L293 169H303L305 178Z" fill="#7fb0c4"/><path d="M291 169h14v-3h-14z" fill="#c9634e"/>
    ${[[138, 122, 202], [232, 126, 202]].map(([x, t, b]) => tw(x, t, b, 13, ['#66737a'], { lw: 2 })).join('')}
    ${line(sag(-6, 126, 138, 122, 9).d + sag(138, 122, 232, 126, 9).d + sag(232, 126, 330, 126, 9).d, 1.4)}
    ${plane(72, 72, 1.05, 4, '<circle cx="5.500" cy="-5" r="3" fill="#f3cfae"/><path d="M2.500 -5.500Q2.500 -9 5.500 -9T8.500 -5.500Q5.500 -7 2.500 -5.500Z" fill="#8a7a69"/>')}
    <g class="lb"><path d="M154 40H292Q302 40 302 50V72Q302 82 292 82H154Q144 82 144 72V68L92 66L144 56V50Q144 40 154 40Z" fill="${WHITE}"/>${B(223, 68, 'せんが ある！', RED, 20)}</g>
    ${B(58, 32, '1971ねん', INK, 20)}
    ${cap(262, 220, 'めだたせる ほうほうを さがせ', '#7a5140', 18)}`);

  // ---------- ひろまるまで ----------
  {
    const Y = [['1950', 'ねんだい', '#7a5140', '#e6d3ae', '#cdb283'], ['1971', 'ねん', GN, '#cfe3e6', '#9cc39a'], ['1977', 'ねん', NAVY, '#f3dcb8', '#d1a879']];
    const row = (i, pic, l) => `<g transform="translate(0 ${i * 88})">${box(0, 0, 320, 88, Y[i][3])}${box(70, 66, 250, 22, Y[i][4])}${pic}${box(0, 0, 72, 88, Y[i][2])}${B(36, 44, Y[i][0], WHITE, 20)}${B(36, 62, Y[i][1], WHITE, 13)}<g class="lb"><rect x="174" y="${44 - l.length * 10 - 4}" width="140" height="${l.length * 20 + 8}" rx="11" fill="${WHITE}"/>${l.map((s, k) => T(244, 44 - l.length * 10 + 14.5 + k * 20, s, i < 1 ? 12 : i === 1 && k === 2 ? 12.5 : 13.5, k && i === 1 && k === 2 ? RED : INK, 'middle', i === 1 && k === 2 ? 700 : 600)).join('')}</g></g>`;
    const s = sag(88, 16, 178, 16, 9);
    add('ball-not-invention', '320 264', 'たまは1950ねんだいからつかわれていたというしりょうもある。1971ねんのできごとははつめいではなく、ひろまるきっかけ。1977ねんにたまのかいしゃができた', `
      ${row(0, line(s.d, 1.6) + tw(88, 16, 74, 10, ['#8a7a69'], { lw: 1.6, n: 5 }) + bal(...s.p(0.35), 8, 'o') + bal(...s.p(0.68), 8, 'o') + B(135, 60, '？', '#7a5140', 24), ['もう つかわれて いた？', 'そういう しりょうも', 'ある'])}
      ${row(1, line('M70 58Q110 66 152 56Q164 60 180 58', 1.4) + tw(152, 54, 80, 8, ['#66737a'], { lw: 1.5, n: 4 }) + plane(122, 30, 0.72, 4), ['ちじが でんせんに', 'おどろく', 'ひろまる きっかけ'])}
      ${row(2, `<path d="M82 74V34L104 22V34L126 22V34L148 22V74Z" fill="#c9634e"/><path d="M104 22V34L82 34ZM126 22V34L104 34ZM148 22V34L126 34Z" fill="#a94f3d"/>${box(82, 40, 66, 34, '#efe0c2')}${box(138, 40, 10, 34, '#d6c096')}${box(90, 46, 26, 28, '#5d6c75')}${box(122, 48, 12, 10, '#8fb8cb')}` + bal(98, 72, 7, 'o') + bal(112, 72, 7, 'w') + bal(130, 74, 7, 'y') + bal(158, 74, 7, 'o'), ['たまの かいしゃが', 'できる'])}
      ${box(0, 87, 320, 2.5, WHITE)}${box(0, 175, 320, 2.5, WHITE)}`);
  }

  // ---------- はしの うえから さがす ----------
  {
    const s = sag(-20, 62, 288, 46, 20);
    add('ball-look', '320 262', 'おおきなかわのはしから、かわをまたぐそうでんせんをさがす。たまのいろがあか、しろ、あかとじゅんばんかかぞえる', `
      ${bg(262, SKY)}${cloud(40, 100, 0.6)}
      <path d="M0 142Q70 122 150 138T320 130V170H0Z" fill="#a9c9b8"/><path d="M0 150H320V262H0Z" fill="#6a98bd"/><path d="M0 150H320V158H0Z" fill="#8dbbd3"/><path d="M320 146H256Q246 158 262 172Q284 196 320 204Z" fill="#7fb58f"/>${wave([[150, 172], [196, 186], [224, 166], [96, 168]])}
      ${line(s.d, 1.8)}${tw(288, 46, 160, 17, ['#e07a34', WHITE], { lw: 2.4, n: 7 })}
      ${[['r', 0.42], ['w', 0.61], ['r', 0.8]].map(([k, t]) => bal(...s.p(t), 9.500, k)).join('')}
      <path d="M0 196H320V222H0Z" fill="#c9c6ba"/><path d="M0 196H320V201H0Z" fill="#e0ddd2"/>${rep(16, i => box(8 + i * 21, 166, 3.5, 34, '#eef1f2'))}${box(0, 180, 320, 3, '#d5dcde')}${box(0, 162, 320, 6, '#8d9ca4')}${box(0, 162, 320, 2, '#b7c2c7')}
      ${shadow(40, 211, 20, 3)}${shadow(84, 212, 18, 3)}${stand([40, 210], 1.75, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36', head: -12, armN: POINT })}${stand([86, 211], 1.25, { ...KID, head: -14, happy: true, armN: POINT })}
      ${B(160, 30, 'あか・しろ・あか？', INK, 21)}
      ${cap(262, 220, 'はしの うえから', GN, 18)}`);
  }

  // ---------- てっとうの いちばん うえ ----------
  {
    const X = 252;
    add('ball-look-tower', '320 256', 'あかとしろのてっとうがあったら、いちばんうえがあかかしろかをとおくからみる', `
      ${bg(256, '#c3dde8')}${cloud(40, 92, 0.6)}${cloud(186, 128, 0.7)}
      <path d="M0 176Q80 142 170 168T320 158V256H0Z" fill="#a3c6ad"/><path d="M0 190Q120 210 200 186T320 178V256H0Z" fill="#86b792"/>${fir(204, 190, 0.7)}${fir(306, 190, 0.8)}${fir(180, 196, 0.6)}
      ${line(sag(X, 38, 420, 40, 14).d, 1.4)}
      ${tw(X, 38, 188, 26, ['#e07a34', WHITE], { lw: 3.2, n: 7 })}
      <circle cx="${X}" cy="46" r="20" fill="none" stroke="${RED}" stroke-width="3.500"/>
      <path d="M92 138L230 52" stroke="${NAVY}" stroke-width="2.400" stroke-dasharray="6 5"/>
      <path d="M0 200Q60 186 130 210H0Z" fill="#6fa57f"/>${shadow(66, 210, 24, 4)}${stand([66, 209], 1.75, { ...BOY, head: -14, happy: true, armN: [[1, -13], [7, -15], [9, -22]] })}
      ${B(112, 34, 'いちばん うえは', INK, 18)}${B(112, 60, 'なにいろ？', RED, 21)}
      ${cap(256, 212, 'とおくから みるだけ', NAVY, 18)}`);
  }

  // ---------- はしの 部品 ----------
  const CC = ['#c9bfa8', '#dcd4c0', '#a3987f'], ST = ['#9aa9b0', '#c1ccd0', '#74848c'];
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const RC = ['#c9634e', '#a84c39'], BC2 = ['#6a98bd', '#4f7fa8'], GC = ['#5f9f7f', '#46806a'];
  const pier = (x, y, b, w, k = 1.7) => box(n1(x - w / 2), y, w, b - y, CC[0]) + box(n1(x - w / 2), y, n1(w * 0.24), b - y, CC[1]) + box(n1(x + w * 0.2), y, n1(w * 0.3), b - y, CC[2]) + (k ? mt(`M${n1(x - w * k / 2)} ${y}H${n1(x + w * k / 2)}V${n1(y + w * 0.3)}L${n1(x + w / 2)} ${n1(y + w * 0.62)}H${n1(x - w / 2)}L${n1(x - w * k / 2)} ${n1(y + w * 0.3)}Z`, CC[1]) + mt(`M${n1(x + w * 0.2)} ${y}H${n1(x + w * k / 2)}V${n1(y + w * 0.3)}L${n1(x + w / 2)} ${n1(y + w * 0.62)}H${n1(x + w * 0.2)}Z`, CC[2]) : '');
  const deck = (y, h, x = 0, w = 320) => box(x, y, w, h, ST[0]) + box(x, y, w, n1(h * 0.28), ST[1]) + box(x, n1(y + h * 0.74), w, n1(h * 0.26), ST[2]);
  const rail = (y, h = 12, x = 0, w = 320, n = 16) => `<path d="M${x} ${y - h}H${x + w}M${x} ${n1(y - h / 2)}H${x + w}${rep(n, i => `M${n1(x + (i + 0.5) * w / n)} ${y - h}V${y}`)}" stroke="#eef1f2" stroke-width="2"/>`;

  // ---------- いろいろな ものを こえる ----------
  add('brgb-over', '320 256', 'はしは、かわ・みち・せんろの うえを こえる', `
    ${bg(256, SKY)}${cloud(40, 26, 0.7)}${cloud(220, 22, 0.6)}<path d="M0 112Q60 88 130 106T320 98V214H0Z" fill="#a9c9b8"/><path d="M0 118H320V214H0Z" fill="#8fbd8f"/>
    <path d="M42 118H70L104 214H6Z" fill="#6a98bd"/>${wave([[48, 134, 0.8], [34, 158], [60, 176, 1.2], [26, 196, 1.2]])}
    <path d="M150 118H170L206 214H114Z" fill="#7d8386"/><path d="M159.300 122h1.400l.4 10h-2.200zM158.600 140h2.800l.6 16h-4zM157.600 168h4.800l1 26h-6.800z" fill="#fff"/><path d="M150 118H151.500L119 214H114ZM170 118H168.500L201 214H206Z" fill="#fff"/>
    <g transform="translate(180 178)"><path d="M-15 -4V-14L-10 -26H10L15 -14V-4Z" fill="${BC2[0]}"/><path d="M-11.500 -15L-8 -23.500H8L11.500 -15Z" fill="#dcebee"/><path d="M-15 -8H15V-3H-15Z" fill="${BC2[1]}"/><path d="M-13 -3h6v4h-6zM7 -3h6v4H7z" fill="${INK}"/><circle cx="-11" cy="-10.500" r="2.200" fill="#f2cf6b"/><circle cx="11" cy="-10.500" r="2.200" fill="#f2cf6b"/></g>
    <path d="M254 118H278L312 214H220Z" fill="#b8a88c"/><path d="${rep(8, i => { const t = (i + 0.3) / 8, y = 118 + 96 * t * t + 4 * t, k = (y - 118) / 96; return `M${n1(256 - 30 * k)} ${n1(y)}H${n1(276 + 30 * k)}`; })}" stroke="#8a6449" stroke-width="4"/><path d="M260 118L238 214M272 118L294 214" stroke="#dfe6e8" stroke-width="3.500"/>
    <g transform="translate(266 174)"><path d="M-19 0V-34Q-19 -44 -9 -44H9Q19 -44 19 -34V0Z" fill="#f1efe6"/><path d="M8 -44H9Q19 -44 19 -34V0H8Z" fill="#d3d4cb"/><path d="M-19 -14H19V-6H-19Z" fill="${GC[0]}"/><path d="M-15 -36H-2V-19H-15ZM2 -36H15V-19H2Z" fill="#5d7f93"/><path d="M-15 0H15V6H-15Z" fill="${INK}"/><circle cx="-13" cy="-3" r="2.400" fill="#f2cf6b"/><circle cx="13" cy="-3" r="2.400" fill="#f2cf6b"/></g>
    ${[3, 109, 213, 317].map(x => pier(x, 84, 184, 13)).join('')}${rail(70, 13)}${deck(68, 18)}${car(70, 70, 0.72, ...RC, -1)}${car(226, 70, 0.72, '#e5b844', '#c4972c', -1)}
    ${tg(56, 202, 'かわ', null, null, 14)}${tg(160, 202, 'みち', null, null, 14)}${tg(266, 202, 'せんろ', null, null, 14)}
    ${cap(256, 216, 'いろいろな ものの うえを こえる', GN, 16.5)}`);

  // ---------- けた・きょうだい・きょうきゃく ----------
  add('brgb-parts', '320 256', 'よこに ながい けた、りょうはしの きょうだい、とちゅうの きょうきゃく', `
    ${bg(256, SKY)}${cloud(50, 40, 0.8)}<path d="M0 124Q70 92 160 116T320 108V170H0Z" fill="#a9c9b8"/>
    <path d="M0 158H320V214H0Z" fill="#6a98bd"/><path d="M0 158H320V168H0Z" fill="#8dbbd3"/>${wave([[92, 180], [204, 184], [112, 200], [186, 202]])}
    <path d="M0 98H30L68 214H0ZM320 98H290L252 214H320Z" fill="#a98f6b"/><path d="M0 98H30L37 118H0ZM320 98H290L283 118H320Z" fill="#8fb583"/>
    ${[0, 1].map(i => `<g transform="translate(${i * 320} 0) scale(${i ? -1 : 1} 1)">${box(0, 96, 50, 102, CC[0])}${box(38, 96, 12, 102, i ? CC[1] : CC[2])}${box(0, 96, 50, 6, CC[1])}</g>`).join('')}
    ${pier(160, 96, 206, 26, 2)}<path d="M138 204q11 -5 22 0t22 0" stroke="#dff0f6" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    ${rail(76, 13)}${deck(74, 22)}${car(84, 76, 0.85, ...RC, -1)}
    ${tg(196, 34, 'けた（うえの ところ）', 196, 86, 13)}${tg(98, 134, 'きょうだい', 42, 142, 13)}${tg(230, 134, 'きょうきゃく', 162, 146, 13)}
    ${cap(256, 214, 'うえの けたを、したで うける', GN, 17)}`);

  // ---------- おもさの とおりみち ----------
  add('brgb-path', '320 256', 'くるまの おもさが、けたを とおって はしらへ、じめんへと つたわる', `
    ${bg(256, '#dcebee')}${cloud(48, 30, 0.7)}${cloud(280, 40, 0.6)}<path d="M0 156V130H22V118H52V156ZM110 156V126H132V134H176V122H206V156ZM274 156V112H300V126H320V156Z" fill="#c3d6da"/>
    <path d="M0 154H320V256H0Z" fill="#c4a67b"/><path d="M0 154H320V164H0Z" fill="#86b283"/><path d="M20 196h12M148 186h14M290 200h12M124 206h10M186 204h12" stroke="#a98a60" stroke-width="4" stroke-linecap="round"/>
    ${[78, 242].map(x => pier(x, 88, 178, 30, 1.9) + box(x - 28, 176, 56, 12, CC[0]) + box(x + 8, 176, 20, 12, CC[2])).join('')}${rail(64, 12)}${deck(62, 26)}
    ${car(160, 64, 1.25, ...BC2)}
    ${av(146, 75, 96, 75)}${av(174, 75, 224, 75)}${[78, 242].map(x => av(x, 104, x, 164) + av(x - 14, 192, x - 26, 208, RED, 5) + av(x, 192, x, 212, RED, 5) + av(x + 14, 192, x + 26, 208, RED, 5)).join('')}
    ${tg(160, 122, 'おもさの とおりみち', null, null, 12)}
    ${cap(256, 218, 'けた → はしら → じめん', GN, 18)}`);

  // ---------- ししょう ----------
  add('brgb-bearing', '320 256', 'けたと はしらの あいだに、ししょうが はさまって いる', `
    ${bg(256, '#cfe5ec')}<path d="M0 170Q70 140 150 160T320 150V256H0Z" fill="#a9c9b8"/><path d="M0 192H320V256H0Z" fill="#8fb8cb"/>
    <path d="M78 164H242V188L222 200V256H98V200L78 188Z" fill="${CC[0]}"/><path d="M78 164H242V171H78Z" fill="${CC[1]}"/><path d="M190 171H242V188L222 200V256H190Z" fill="${CC[2]}"/>
    ${box(0, 56, 320, 12, '#7f8b92')}${box(0, 68, 320, 6, '#e3e6e2')}${box(0, 74, 320, 10, ST[1])}${box(0, 84, 320, 40, ST[0])}${box(0, 84, 320, 7, ST[2])}${box(0, 124, 320, 9, ST[1])}${box(0, 130, 320, 4, ST[2])}${[24, 104, 216, 296].map(x => box(x, 84, 5, 40, ST[1]) + box(x + 5, 84, 3, 40, ST[2])).join('')}
    ${box(118, 134, 84, 6, '#5d6c75')}${box(126, 140, 68, 18, '#3d4245')}<path d="M126 144.500H194M126 149H194M126 153.500H194" stroke="#6b7276" stroke-width="1.400"/>${box(126, 140, 8, 18, '#5a6165')}${box(112, 158, 96, 6, '#5d6c75')}${box(112, 158, 96, 2, '#8d9ca4')}${[118, 202].map(x => `<circle cx="${x}" cy="156" r="3" fill="#b7bdbf"/>`).join('')}
    ${car(160, 58, 1.35, ...RC, -1)}${av(160, 86, 160, 126, RED, 10)}
    ${tg(50, 106, 'けた', null, null, 14)}${tg(270, 148, 'ししょう', 190, 149, 14)}${tg(146, 192, 'はしら', null, null, 14)}
    ${cap(256, 214, 'あいだの「ししょう」が うける', GN, 17)}`);

  // ---------- はしらの かずと ながれ ----------
  {
    const side = (x, ps, m) => `<g transform="translate(${x} 0)">${box(0, 0, 158, 212, SKY)}<path d="M0 92Q40 70 84 88T158 82V212H0Z" fill="#a9c9b8"/><path d="M0 106H158V212H0Z" fill="#6a98bd"/><path d="M0 106H158V${ps.length > 1 ? 134 : 114}H0Z" fill="${ps.length > 1 ? '#a6cfe0' : '#8dbbd3'}"/>${ps.map(p => pier(p, 68, 160, ps.length > 1 ? 13 : 16, ps.length > 1 ? 1.4 : 2)).join('')}${rail(52, 9, 0, 158, 9)}${deck(50, 18, 0, 158)}${m}</g>`;
    const P = [17, 48, 79, 110, 141];
    add('brgb-river', '320 256', 'はしらが おおいと みずが とおりにくく、すくないと とおりやすい', `
      ${bg(256, WHITE)}
      ${side(0, P, P.map(x => `<path d="M${x - 11} 158Q${x} 168 ${x + 11} 158" stroke="#dff0f6" stroke-width="2.800" fill="none" stroke-linecap="round"/>`).join('') + [32.5, 63.5, 94.5, 125.5].map(x => `<path d="M${x - 6} 126C${x - 7} 116 ${x + 7} 115 ${x + 6} 124C${x + 5} 131 ${x - 3} 129 ${x - 1} 124" stroke="${WHITE}" stroke-width="2.600" fill="none" stroke-linecap="round"/>` + av(x, 144, x, 176, WHITE, 4)).join(''))}
      ${side(162, [79], `<path d="M66 159Q79 170 92 159" stroke="#dff0f6" stroke-width="2.800" fill="none" stroke-linecap="round"/>` + av(38, 116, 32, 196, WHITE, 12) + av(120, 116, 126, 196, WHITE, 12))}
      ${tg(79, 26, 'おおい', null, null, 16)}${tg(241, 26, 'すくない', null, null, 16)}
      ${cap(256, 212, 'かわの ながれも かんがえる', GN, 18)}`);
  }

  // ---------- やく 72まん ----------
  {
    const f = x => 158 + 22 * Math.sin(x / 46), pts = [...Array(19)].map((_, i) => [i * 20 - 20, n1(f(i * 20 - 20))]), riv = pl(pts), X = [28, 72, 116, 160, 204, 248, 292];
    const hs = (x, y, c) => `<path d="M${x - 9} ${y}h18v9h-18z" fill="#f6ecd6"/><path d="M${x - 11} ${y}L${x} ${y - 8}L${x + 11} ${y}Z" fill="${c}"/>`;
    add('brgb-count', '320 256', 'にほんの どうろの はしは やく 72まん', `
      ${bg(256, SKY)}${cloud(28, 40, 0.6)}${cloud(294, 34, 0.6)}<path d="M0 92Q50 62 110 84T220 78T320 84V256H0Z" fill="#a9c9b8"/><path d="M0 102Q160 88 320 102V256H0Z" fill="#9cc39a"/>
      <path d="${riv}" stroke="#d8c79c" stroke-width="42" fill="none"/><path d="${riv}" stroke="#6a98bd" stroke-width="34" fill="none"/><path transform="translate(0 -7)" d="${riv}" stroke="#8dbbd3" stroke-width="3" stroke-dasharray="14 18" fill="none"/>
      <path d="M0 114H320" stroke="#8a9093" stroke-width="7"/>
      ${X.map((x, i) => { const y = n1(f(x)); return `<path d="M${x} 114V214" stroke="#8a9093" stroke-width="13"/>` + box(x - 11, n1(y - 24), 22, 52, '#4f7fa8') + box(x - 10, n1(y - 27), 20, 50, i % 2 ? '#c3ced2' : '#d98472') + box(x - 6.5, n1(y - 27), 13, 50, '#7d8386') + `<path d="M${x} 118V212" stroke="#fff" stroke-width="1.400" stroke-dasharray="6 5"/>` + (i % 3 === 0 ? `<path d="M${x - 5} ${n1(y - 9)}h5v11h-5z" fill="${['#c9634e', '#e5b844', '#fffdf8'][i / 3]}"/>` : ''); }).join('')}
      ${hs(94, 124, '#c9634e')}${hs(182, 198, '#6f8fa8')}${hs(226, 198, '#c9634e')}${hs(270, 190, '#7fa08a')}${tree(138, 214, 0.6)}${tree(50, 134, 0.5)}${tree(270, 134, 0.5)}${tree(94, 214, 0.6)}
      <g class="lb"><rect x="64" y="14" width="192" height="50" rx="16" fill="${WHITE}"/>${T(160, 50, 'やく 72まん', 32, RED, 'middle', 700)}</g>
      ${cap(256, 214, 'どうろの はしの かず', GN, 18)}`);
  }

  // ---------- ちかくで みる ----------
  add('brgb-check', '320 256', 'ひとが はしの ちかくまで いって、めで みて たしかめて いる。5ねんに 1かい', `
    ${bg(256, '#cfe5ec')}<path d="M0 168Q70 138 150 158T320 146V256H0Z" fill="#a9c9b8"/>${box(0, 186, 320, 70, '#cdbb99')}${box(0, 186, 320, 5, '#b8a582')}
    ${pier(276, 58, 196, 40, 1.7)}${box(0, 12, 320, 12, '#e3e6e2')}${box(0, 24, 320, 30, ST[0])}${box(0, 24, 320, 6, ST[2])}${box(0, 52, 320, 8, ST[1])}${box(0, 57, 320, 4, ST[2])}${[30, 104, 178].map(x => box(x, 24, 5, 28, ST[1]) + box(x + 5, 24, 3, 28, ST[2])).join('')}
    <path d="M116 74L122 60H156L128 78Z" fill="#fff3b0" opacity=".75"/><ellipse cx="139" cy="58" rx="17" ry="4" fill="#fff8d8"/>
    ${shadow(92, 206, 56, 5)}<path d="M60 146L122 172L60 198M122 146L60 172L122 198" stroke="#c4972c" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M60 146L122 172L60 198" stroke="#e5b844" stroke-width="6" fill="none" stroke-linejoin="round"/>${box(46, 194, 92, 10, '#5d6c75')}<circle cx="60" cy="205" r="6" fill="${INK}"/><circle cx="124" cy="205" r="6" fill="${INK}"/>
    ${stand([86, 140], 1.55, { ...WK, head: -20, armN: [[1, -13], [9, -14], [14, -22]], ex: '<path d="M12.500 -20L16 -27.500L20 -25.500L15.500 -18.500Z" fill="#4a4f52"/><path d="M15.500 -28.500L21 -25.800L19.600 -24L14.700 -26.300Z" fill="#f2cf6b"/>' })}
    <path d="M46 108H138M46 123H138M48 108V140M78 108V140M106 108V140M136 108V140" stroke="#e5b844" stroke-width="3.500"/>${box(42, 138, 100, 9, '#c4972c')}${box(42, 138, 100, 3, '#f0cf73')}
    <g class="lb"><rect x="156" y="96" width="84" height="62" rx="12" fill="${WHITE}"/>${T(198, 119, '5ねんに', 17, INK, 'middle', 700)}${T(198, 147, '1かい', 24, RED, 'middle', 700)}</g>
    ${cap(256, 214, 'ちかくで みて たしかめる', GN, 18)}`);

  // ---------- とおくから はしらを さがす ----------
  add('brgb-look', '320 256', 'こどもが とおくから はしを ながめて、はしらを みつけて いる', `
    ${bg(256, SKY)}${cloud(46, 40, 0.8)}${cloud(250, 32, 0.7)}<path d="M0 116Q70 88 150 106T320 98V150H0Z" fill="#a9c9b8"/>
    <path d="M0 138H320V214H0Z" fill="#6a98bd"/><path d="M0 138H320V146H0Z" fill="#8dbbd3"/>${wave([[132, 156], [236, 160], [282, 150], [160, 172]])}
    <path d="M320 82H296L280 160H320Z" fill="#a98f6b"/><path d="M320 82H296L292 100H320Z" fill="#8fb583"/>${[46, 121, 196, 262].map(x => pier(x, 82, 152, 13, 1.8) + `<path d="M${x - 11} 151q5.500 -3 11 0t11 0" stroke="#dff0f6" stroke-width="2" fill="none"/>`).join('')}${rail(68, 9)}${deck(66, 16)}${car(244, 68, 0.62, ...RC, -1)}
    <circle cx="196" cy="118" r="34" fill="#fff" opacity=".22"/><circle cx="196" cy="118" r="34" fill="none" stroke="#e5b844" stroke-width="4.500"/>
    <path d="M0 184Q90 164 190 190T320 196V256H0Z" fill="#86b283"/><path d="M0 184Q90 164 190 190T320 196V201Q240 200 190 195T0 190Z" fill="#a3c98f"/>
    <path d="M108 148L160 128" stroke="${NAVY}" stroke-width="2.400" stroke-dasharray="6 5"/>
    ${shadow(70, 210, 22, 4)}${stand([70, 209], 1.65, { ...BOY, happy: true, head: -6, armN: [[1, -13], [9, -15], [17, -18]] })}${tree(290, 208, 0.8)}
    ${cap(256, 214, 'とおくから、はしらを さがそう', GN, 17)}`);

  // ---------- けたばし ----------
  add('brgt-girder', '320 256', 'まっすぐな けたが、おもさで したへ まがろうと するのを こらえる', `
    ${bg(256, SKY)}${cloud(48, 36, 0.8)}${cloud(286, 48, 0.6)}<path d="M0 142Q70 112 160 134T320 124V178H0Z" fill="#a9c9b8"/><path d="M0 172H320V216H0Z" fill="#6a98bd"/><path d="M0 172H320V180H0Z" fill="#8dbbd3"/>${wave([[128, 192], [176, 202], [16, 196], [286, 194]])}
    ${pier(54, 104, 206, 26, 1.9)}${pier(266, 104, 206, 26, 1.9)}
    <path d="M54 104Q160 158 266 104" stroke="${RED}" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
    ${deck(80, 24)}${rail(82, 11)}${car(160, 82, 1.2, ...BC2, -1)}
    ${av(160, 110, 160, 160, RED, 11)}
    <g class="lb"><path d="M212 18H298Q308 18 308 28V44Q308 54 298 54H212L190 60L202 46V28Q202 18 212 18Z" fill="${WHITE}"/>${B(255, 41.500, 'まがらないよ', INK, 15)}</g>
    ${cap(256, 214, 'まっすぐな けたで ふんばる', '#36506b', 18)}`);

  // ---------- トラスきょう ----------
  {
    const R1 = '#c9634e', R2 = '#a84f3d', R3 = '#dd8a78', b = 152, t = 82, bx = [32, 83.2, 134.4, 185.6, 236.8, 288], tx = [57.6, 108.8, 160, 211.2, 262.4], z = bx.map((x, i) => `${x} ${b}` + (i < 5 ? `L${tx[i]} ${t}L` : '')).join('');
    add('brgt-truss', '320 256', 'さんかくの ほねぐみが ならぶ トラスきょう', `
      ${bg(256, '#dcebee')}${cloud(270, 40, 0.7)}<path d="M0 144Q60 96 124 134Q190 92 244 126Q290 104 320 118V190H0Z" fill="#a9c9b8"/><path d="M0 184H320V216H0Z" fill="#6a98bd"/><path d="M0 184H320V191H0Z" fill="#8dbbd3"/>${wave([[120, 200], [170, 206], [208, 198]])}
      <path d="M0 160H54L74 216H0ZM320 160H266L246 216H320Z" fill="#a98f6b"/><path d="M0 156H54L58 168H0ZM320 156H266L262 168H320Z" fill="#8fb583"/>${box(20, 160, 38, 26, CC[0])}${box(46, 160, 12, 26, CC[2])}${box(262, 160, 38, 26, CC[0])}${box(262, 160, 8, 26, CC[1])}
      <path transform="translate(5 -5)" d="M${z}M${tx[0]} ${t}H${tx[4]}" stroke="${R2}" stroke-width="5" opacity=".35" fill="none" stroke-linejoin="round"/>
      <path d="M83.200 152L108.800 82L134.400 152Z" fill="#fbdc6a" opacity=".85"/>
      ${car(212, 152, 0.9, ...BC2, -1)}
      <path d="M${z}M${tx[0]} ${t}H${tx[4]}" stroke="${R1}" stroke-width="7.500" fill="none" stroke-linejoin="round"/><path transform="translate(-1.500 -1.500)" d="M${z}M${tx[0]} ${t}H${tx[4]}" stroke="${R3}" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <path d="M83.200 152L108.800 82L134.400 152Z" stroke="#e5a82a" stroke-width="7.500" fill="none" stroke-linejoin="round"/>
      ${box(0, 150, 320, 12, R1)}${box(0, 150, 320, 3, R3)}${box(0, 158, 320, 4, R2)}${[...bx.map(x => [x, b]), ...tx.map(x => [x, t])].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${R2}"/><circle cx="${x}" cy="${y}" r="2" fill="${R3}"/>`).join('')}
      ${tg(130, 44, 'さんかくが いっぱい', 109, 122, 15)}
      ${cap(256, 214, 'さんかくの ほねぐみ', NAVY, 18)}`);
  }

  // ---------- アーチきょう ----------
  {
    const P = t => [46 * (1 - t) ** 2 + 320 * t * (1 - t) + 274 * t * t, 184 * (1 - t) ** 2 + 72 * t * (1 - t) + 184 * t * t];
    const O = '#e09d62', O2 = '#a86a3c', O3 = '#efbd8b', yA = x => { let a = 0, b = 1; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; P(m)[0] < x ? a = m : b = m; } return n1(P(a)[1]); };
    // アーチの うちがわを はしへ ながれる やじるし
    const in1 = (t, u) => { const f = v => { const [x, y] = P(v); const dx = 228, dy = 296 * (v - 0.5) * 2, l = Math.hypot(dx, dy); return [x - dy / l * 19, y + dx / l * 19]; }; return av(...f(t), ...f(u), RED, 7); };
    add('brgt-arch', '320 262', 'まるい アーチが、おもさを りょうはしへ ながす', `
      ${bg(262, SKY)}${cloud(44, 34, 0.8)}${cloud(272, 30, 0.7)}<path d="M0 128Q70 96 150 122T320 108V220H0Z" fill="#a9c9b8"/><path d="M0 198H320V220H0Z" fill="#6a98bd"/><path d="M0 198H320V204H0Z" fill="#8dbbd3"/>${wave([[122, 212], [180, 212]])}
      <path d="M0 92H36L60 176L92 220H0ZM320 92H284L260 176L228 220H320Z" fill="#a98f6b"/><path d="M36 92L60 176L92 220H78L46 178L24 92ZM284 92L260 176L228 220H242L274 178L296 92Z" fill="#8f7654"/><path d="M0 90H36L39 102H0ZM320 90H284L281 102H320Z" fill="#8fb583"/>
      <path d="${[70, 96, 122, 148, 172, 198, 224, 250].map(x => `M${x} 88V${yA(x)}`).join('')}" stroke="${O2}" stroke-width="6"/>
      <path d="M46 187Q160 39 274 187" stroke="${O2}" stroke-width="17" fill="none"/><path d="M46 184Q160 36 274 184" stroke="${O}" stroke-width="14" fill="none"/><path d="M45 180Q160 32 275 180" stroke="${O3}" stroke-width="4" fill="none"/>
      <path d="M26 176L50 164L66 188L40 204ZM294 176L270 164L254 188L280 204Z" fill="${CC[0]}"/><path d="M50 164L66 188L58 193L43 167.500ZM270 164L254 188L262 193L277 167.500Z" fill="${CC[1]}"/>
      ${rail(80, 11)}${deck(78, 16)}${car(160, 80, 1.05, ...BC2, -1)}
      ${in1(0.46, 0.33)}${in1(0.29, 0.15)}${in1(0.54, 0.67)}${in1(0.71, 0.85)}${av(38, 188, 14, 214, RED, 8)}${av(282, 188, 306, 214, RED, 8)}
      ${cap(262, 220, 'おもさを、おす ちからに かえる', NAVY, 17)}`);
  }
})();
