// 場面の図 まち その7：じどうはんばいき・ブランコ・すべりだい（各話の1枚目）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const R = Math.PI / 180, r1 = n => +n.toFixed(1), pl = a => 'M' + a.map(p => p.map(r1).join(' ')).join('L');
  // 横をむいた人（右むき）。(x, y) は腰。robe は きもの（帯の色）
  const kid = (x, y, s, o = {}) => {
    const { rot = 0, head = 0, flip = 1, top = '#c9634e', robe, hair = '#5a4334', skin = '#f3cfae', long = false, armN = [[0, -13], [3, -7], [6, -2]], armF, legN = [[1, 0], [2, 9], [1, 17]], legF = [[-1, 0], [-3, 9], [-4, 17]], toe = 0, happy = false, over = '' } = o;
    const bottom = o.bottom || (robe ? top : '#4f6f8c');
    const leg = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${bottom}" stroke-width="${robe ? 8 : 6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${e.join(' ')}) rotate(${toe})" d="M-.5 1.500H3.500" stroke="${robe ? '#8a6449' : INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const arm = l => { const e = l[l.length - 1]; return `<path d="${pl(l)}" stroke="${top}" stroke-width="${robe ? 5.4 : 4.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="2.400" fill="${skin}"/>`; };
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s * flip} ${s}) rotate(${rot})">${armF ? arm(armF) : ''}${leg(legF)}${leg(legN)}<path d="M-5 2L-5 -13Q-4 -18 0 -18Q5 -18 5.500 -12L5.500 2Z" fill="${top}"/><path d="M-5 2L-5 -13Q-4 -18 0 -18Q-2 -10 -1.500 2Z" fill="${INK}" opacity=".1"/>${robe ? `<path d="M-5.200 -8H5.700V-3H-5.200Z" fill="${robe}"/>` : ''}<g transform="translate(1 -25) rotate(${head})">${long ? `<path d="M-9 -2Q-12 8 -8 12L-2 9V0Z" fill="${hair}"/>` : ''}<circle r="9" fill="${skin}"/><path d="M8.600 0l1.800 1.600l-2 1.200z" fill="${skin}"/><path d="M7.500 -5.500C2 -4.500 -1 -3 -2 1C-2.500 5 -4 8 -6 7.500C-10.500 4 -11 -3 -8 -7C-4 -12 6 -12 7.500 -5.500Z" fill="${hair}"/><circle cx="-.5" cy="1.800" r="1.700" fill="${skin}"/><circle cx="5.200" cy="-.2" r="1.100" fill="${INK}"/><circle cx="4" cy="3.400" r="1.700" fill="#e3aab2"/><path d="${happy ? 'M5 4.500Q6.500 7 8 4.200Z' : 'M5.800 5Q7 5.800 8 4.600'}" stroke="${INK}" stroke-width=".9" fill="${happy ? '#8e3b30' : 'none'}" stroke-linecap="round"/></g>${over}${arm(armN)}</g>`;
  };
  const park = (h, y, sky = '#dcebee') => `${bg(h, sky)}<path d="M0 ${y}Q70 ${y - 18} 150 ${y - 6}T320 ${y - 10}V${h}H0Z" fill="#a9c79a"/><path d="M0 ${y + 18}Q90 ${y + 6} 190 ${y + 14}T320 ${y + 10}V${h}H0Z" fill="#9abd8c"/>`;
  // ブランコ。(px, py) は手前の くさりの つけね、a は ゆれの角度（右が ＋）、L は長さ、s は乗る人の大きさ
  const at = (px, py, a, L) => [px + L * Math.sin(a * R), py + L * Math.cos(a * R)];
  const swing = (px, py, a, L, s, o = {}) => {
    const { g = [15, -4], lean = 0, rope = '#5d6c75', dash = '4.500 1.800', seat = '#c9a27c', edge = '#a97b55' } = o;
    const u = [Math.sin(a * R), Math.cos(a * R)], t = [u[1], -u[0]], N = at(px, py, a, L), F = [N[0] + g[0], N[1] + g[1]], w = 8;
    const H = [N[0] + g[0] / 2 - u[0] * 4 * s, N[1] + g[1] / 2 - u[1] * 4 * s], rot = -a - lean, c = Math.cos(rot * R), n = Math.sin(rot * R);
    const loc = p => { const x = (p[0] - H[0]) / s, y = (p[1] - H[1]) / s; return [x * c + y * n, -x * n + y * c]; };
    const hn = loc(at(px, py, a, L - 15 * s)), hf = loc([at(px, py, a, L - 15 * s)[0] + g[0], at(px, py, a, L - 15 * s)[1] + g[1]]);
    const arm = h => [[0, -13.5], [(h[0] + 0) / 2 + 1.5, (h[1] - 13.5) / 2 + 3], h];
    const line = (x, y, e, wd, k) => `<path d="M${r1(x)} ${r1(y)}L${r1(e[0])} ${r1(e[1])}" stroke="${k}" stroke-width="${wd}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    const q = (d, k) => `<path d="M${[[N, 1], [F, 1], [F, -1], [N, -1]].map(([p, m]) => `${r1(p[0] + t[0] * w * m + u[0] * d)} ${r1(p[1] + t[1] * w * m + u[1] * d)}`).join('L')}Z" fill="${k}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>`;
    return `${line(px + g[0], py + g[1], F, 2.6, rope)}${q(3, edge)}${q(0, seat)}${o.empty ? '' : kid(H[0], H[1], s, { rot: r1(rot), armN: arm(hn), armF: arm(hf), legN: [[1, 1], [11, 1], [19, 6]], legF: [[0, 0], [11, 0], [20, 9]], ...o })}${line(px, py, N, 3, rope)}${o.empty ? '' : (p => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(2.6 * s)}" fill="#f3cfae"/>`)(at(px, py, a, L - 15 * s))}`;
  };
  const leg = (a, b, x, y, c = '#5a8bb0', d = '#3f6f94') => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M${a + 2} ${b}L${x + 2} ${y}" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
  const beam = (a, b, c, d) => `<path d="M${a} ${b}L${c} ${d}" stroke="#4f7fa8" stroke-width="10" stroke-linecap="round"/><path d="M${a} ${b - 2}L${c} ${d - 2}" stroke="#7fa9c9" stroke-width="3.500" stroke-linecap="round"/>`;
  // ゆれの 弧。りょうはしに 矢じり
  const arc = (px, py, L, a, b, c, w = 3.5, both = true) => {
    const p = at(px, py, a, L), q = at(px, py, b, L), h = (e, an, m) => `<path transform="translate(${r1(e[0])} ${r1(e[1])}) rotate(${r1(-an + (m > 0 ? 0 : 180))})" d="M-1 -${w * 1.7}L${w * 2.6} 0L-1 ${w * 1.7}Z" fill="${c}" stroke="${c}" stroke-width="1.500" stroke-linejoin="round"/>`;
    return `<path d="M${r1(p[0])} ${r1(p[1])}A${L} ${L} 0 0 0 ${r1(q[0])} ${r1(q[1])}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="8 6"/>${h(q, b, 1)}${both ? h(p, a, -1) : ''}`;
  };
  // のみもの
  const can = (x, y, c, d, i) => i % 3 === 1 ? `<path d="M${x - 6} ${y}V${y - 15}L${x - 3} ${y - 21}V${y - 24}H${x + 3}V${y - 21}L${x + 6} ${y - 15}V${y}Z" fill="${c}"/><path d="M${x - 6} ${y - 12}H${x + 6}V${y - 4}H${x - 6}Z" fill="${WHITE}" opacity=".8"/><path d="M${x + 2.5} ${y - 16}L${x + 6} ${y - 15}V${y}H${x + 2.5}Z" fill="${d}" opacity=".5"/>`
    : `<rect x="${x - 7}" y="${y - 21}" width="14" height="21" rx="2.500" fill="${c}"/><path d="M${x + 2.5} ${y - 21}H${x + 5}Q${x + 7} ${y - 21} ${x + 7} ${y - 19}V${y - 2}Q${x + 7} ${y} ${x + 5} ${y}H${x + 2.5}Z" fill="${d}"/><rect x="${x - 6}" y="${y - 23}" width="12" height="3" rx="1.500" fill="#dfe6e8"/><circle cx="${x - 1}" cy="${y - 10}" r="3.500" fill="${WHITE}" opacity=".8"/>`;
  const cs = [['#c9634e', '#a84c39'], ['#e09d62', '#c97f3e'], ['#5f9f7f', '#46806a'], ['#9a86bd', '#7b68a0'], ['#6a98bd', '#4f7fa8'], ['#e5b844', '#c4972c'], ['#a97b55', '#875d3c'], ['#e3aab2', '#c98690']];
  // 正面から見た 自販機。大きさ 122×220。c は 箱の色 3つ、red は 赤い ふだの はじまる番号
  const machine = (x, y, s, [c, hi, side], red = 6, low = '') => {
    const cx = i => 21 + (i % 4) * 26.5, cy = i => (i < 4 ? 52 : 96), z = i => `<rect x="${cx(i) - 11}" y="${cy(i) + 4}" width="22" height="9" rx="2.500" fill="${i >= red ? '#c9634e' : '#4f7fa8'}"/><rect x="${cx(i) - 8}" y="${cy(i) + 7.5}" width="16" height="2" rx="1" fill="${WHITE}" opacity=".8"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M120 4L133 11V213L120 220Z" fill="${side}"/><rect width="122" height="220" rx="5" fill="${c}"/><path d="M5 0H117Q122 0 122 5V12H0V5Q0 0 5 0Z" fill="${hi}"/>
      <rect x="5" y="18" width="112" height="96" rx="3" fill="#4a565d"/><rect x="8" y="21" width="106" height="90" rx="2" fill="#e9f5f7"/><rect x="8" y="21" width="106" height="6" fill="${WHITE}"/><path d="M8 52H114V67H8ZM8 96H114V111H8Z" fill="#c3d2d8"/>${cs.map(([a, b], i) => can(cx(i), cy(i), a, b, i) + z(i)).join('')}
      <rect x="76" y="122" width="38" height="46" rx="4" fill="#dfe4e4"/><circle cx="86" cy="134" r="6" fill="#a3aeb1"/><path d="M86 130V138" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><rect x="97" y="130" width="12" height="4" rx="1" fill="${INK}"/><rect x="82" y="152" width="26" height="5" rx="1.500" fill="${INK}"/>
      <rect x="8" y="176" width="74" height="30" rx="4" fill="#4a565d"/><rect x="12" y="180" width="66" height="22" rx="2" fill="#2f3a40"/><path d="M12 180H78V188H12Z" fill="#8fa3ad" opacity=".75"/><rect x="90" y="180" width="24" height="22" rx="4" fill="#4a565d"/><path d="M93 185H111V195Q111 199 102 199T93 195Z" fill="#2f3a40"/><path d="M0 211H122V215Q122 220 117 220H5Q0 220 0 215Z" fill="${side}"/>${low}</g>`;
  };

  // ---------- じはんき：こうかを みわける ----------
  {
    const A = 19.65, on = t => [66 + 140 * t, 76 + 50 * t], c0 = t => { const [x, y] = on(t); return [x + 14.5 * Math.sin(A * R), y - 14.5 * Math.cos(A * R)]; };
    const coin = ([x, y], c = '#c9d0d3', d = '#9ba6ab', r = 12, o = 1) => `<g opacity="${o}"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${d}"/><circle cx="${r1(x - 0.8)}" cy="${r1(y - 0.8)}" r="${r - 1.6}" fill="${c}"/><circle cx="${r1(x - 0.8)}" cy="${r1(y - 0.8)}" r="${r * 0.55}" fill="none" stroke="${d}" stroke-width="1.600"/></g>`;
    const k = c0(0.4), l = c0(0.78);
    add('vending-machine-coins', '320 290', 'こうかが みちを ころがり、コイルと ひかりの センサーで しらべられる。ほんものは なかへ、ちがう ものは へんきゃくぐちへ', `
      ${bg(290, '#efe0c8')}<path d="M0 60H60M0 110H60M0 160H60M0 210H60M30 10v50M14 60v50M40 110v50M20 160v50M44 210v44" stroke="#dfcba9" stroke-width="2.500"/>
      <rect y="254" width="320" height="36" fill="#c9bca2"/><rect y="254" width="320" height="4" fill="#ab9d82"/>
      <path d="M58 10H320V262H58Z" fill="#4f5d65"/><path d="M68 20H320V252H68Z" fill="#6f7f88"/><path d="M68 20H320V30H68ZM68 20H74V252H68Z" fill="#5d6c75"/>
      <path d="M58 6H320V20H58Z" fill="#a84c39"/><path d="M54 6H68V262H54Z" fill="#c9634e"/><path d="M54 6H58V262H54Z" fill="#dc8472"/>
      <path d="M52 44H70V78H52Z" fill="#2f3a40"/><path d="M50 40H70V47H50ZM50 76H70V83H50Z" fill="#c3cbcd"/>
      <path d="M68 78L206 127" stroke="#3f4b52" stroke-width="7" stroke-linecap="round"/><path d="M68 76L206 125" stroke="#c3cbcd" stroke-width="3.500" stroke-linecap="round"/>
      ${[24, 19.5, 15].map(r => `<circle cx="${r1(k[0])}" cy="${r1(k[1])}" r="${r}" fill="none" stroke="${r === 19.5 ? '#c97f3e' : '#e0a066'}" stroke-width="3.400"/>`).join('')}<path d="M${r1(k[0] + 23)} ${r1(k[1] - 6)}Q${r1(k[0] + 34)} ${r1(k[1] - 22)} ${r1(k[0] + 28)} 30" stroke="#e0a066" stroke-width="2.400" fill="none"/>
      <g transform="translate(${r1(l[0])} ${r1(l[1])}) rotate(${A})"><path d="M-9 -34H9V-24H-9Z" fill="#3f4b52"/><path d="M-5 -24H5V-20H-5Z" fill="#f7e08a"/><path d="M-5 -20H5L8 13H-8Z" fill="#f7e08a" opacity=".45"/><path d="M0 -19V18" stroke="#f7e08a" stroke-width="3" stroke-dasharray="4 3"/><path d="M-9 19H9V28H-9Z" fill="#3f4b52"/></g>
      ${coin(c0(0.1))}${coin(k, '#dfe4e6', '#9ba6ab', 11)}${coin(l, '#c9d0d3', '#9ba6ab', 12, 0.75)}
      <path d="M222 134L262 152V188" stroke="#3f4b52" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M222 132L264 151V188" stroke="#c3cbcd" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M292 128V188" stroke="#c3cbcd" stroke-width="3" stroke-linecap="round"/>
      <path d="M200 160L70 220" stroke="#3f4b52" stroke-width="7" stroke-linecap="round"/><path d="M200 158L70 218" stroke="#c3cbcd" stroke-width="3.500" stroke-linecap="round"/><path d="M226 140V150Q222 160 208 160" stroke="#c3cbcd" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M212 132L196 146" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><circle cx="213" cy="131" r="4.500" fill="#c4972c"/>
      ${coin([246, 129])}${coin([278, 174])}
      <path d="M246 196H308V246H246Z" fill="#3f4b52"/><path d="M250 200H304V242H250Z" fill="#8fa3ad"/>${[0, 1].map(j => rep(5 - j, i => `<rect x="${254 + j * 25}" y="${236 - i * 6.5}" width="21" height="5.500" rx="2.500" fill="#dfe4e6"/><path d="M${256 + j * 25} ${240.5 - i * 6.5}h17" stroke="#9ba6ab" stroke-width="1.200"/>`)).join('')}
      ${coin([156, 163], '#dcae72', '#a9764a', 13)}
      <path d="M52 208H70V246H52Z" fill="#2f3a40"/><path d="M34 236H70V248H40Q34 248 34 242Z" fill="#c3cbcd"/><path d="M34 236H70V239H34Z" fill="#e6e9e6"/>${coin([50, 226], '#dcae72', '#a9764a', 11)}
      <path d="M0 50Q14 46 24 50L40 52Q47 54 45 60Q43 64 34 62L26 72Q12 78 0 76Z" fill="#f3cfae"/><path d="M24 58L42 62Q49 65 45 70Q42 73 35 71L18 70Z" fill="#e8b993"/><path d="M0 44H10V82H0Z" fill="#6a98bd"/>${coin([52, 62], '#c9d0d3', '#9ba6ab', 11)}<path d="M34 53L43 55Q48 57 46 61L36 61Z" fill="#f3cfae"/>
      ${arrow(98, 212, 245, 20, '#f0b27a', 6)}${arrow(306, 172, 180, 22, '#9fd0b4', 6)}
      ${tag(110, 38, 'コイル', r1(k[0] - 10), r1(k[1] - 17))}${tag(222, 48, 'ひかり', r1(l[0] + 6), r1(l[1] - 10))}
      ${tag(276, 100, 'ほんもの', 250, 121)}${tag(110, 142, 'ちがう もの', 149, 158)}
      ${tag(214, 200, 'なかへ', 252, 210)}${tag(152, 230, 'へんきゃくぐちへ', 62, 230)}
      ${T(166, 279, 'かたちと きんぞくで みわける', 14)}`);
  }

  // ---------- じはんき：つめたい と あたたかい ----------
  {
    const flake = (x, y, r, c = WHITE, w = 2) => `<path d="${[0, 60, 120].map(a => `M${r1(x - r * Math.cos(a * R))} ${r1(y - r * Math.sin(a * R))}L${r1(x + r * Math.cos(a * R))} ${r1(y + r * Math.sin(a * R))}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    add('vending-machine-hot-cold', '320 270', 'ふゆの じはんきには、つめたい のみもの（あおい ふだ）と あたたかい のみもの（あかい ふだ）が ならぶ', `
      ${bg(270, '#b9ccd8')}<path d="M0 118H34V96H78V130H320V270H0Z" fill="#a3bac8"/><path d="M34 90H78V97H34ZM0 112H34V119H0Z" fill="${WHITE}"/><path d="M42 104h8v9h-8zM60 104h8v9h-8z" fill="#f2d98f"/>
      <path d="M0 204Q80 196 160 202T320 200V270H0Z" fill="#eef3f5"/><path d="M0 236Q90 226 180 234T320 230V270H0Z" fill="#dbe6ec"/>
      ${shadow(160, 240, 84, 8)}${machine(94, 22, 0.99, ['#5f9f7f', '#7fb99b', '#46806a'], 4, `<path d="M10 124H68V166H10Z" fill="#cfe0d6"/>${flake(26, 145, 9, '#4f7fa8', 2.4)}<path d="M48 155q-4 -5 0 -10t0 -10M57 155q-4 -5 0 -10t0 -10" stroke="#c9634e" stroke-width="2.600" fill="none" stroke-linecap="round"/>`)}
      <path d="M92 24Q90 12 102 13Q118 8 136 12Q160 7 180 12Q200 8 214 13L228 20Q230 28 224 30Q216 24 206 28Q190 22 170 27Q140 22 120 28Q100 22 92 24Z" fill="${WHITE}"/>
      ${[[20, 40], [70, 22], [244, 24], [300, 44], [14, 170], [66, 186], [258, 168], [310, 150], [38, 136], [250, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${2.4 + i % 2}" fill="${WHITE}"/>`).join('')}
      ${shadow(278, 252, 20, 4)}${person(278, 252, 1.7, { top: '#c98a4a', bottom: '#5a5f70', long: true, arm: '<path d="M-6 -20L-6 -14L-1 -16M6 -20L6 -14L1 -16" stroke="#b0753a" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-3 -20H3V-12H-3Z" fill="#c9634e"/>' })}
      <path d="M266 211Q278 217 290 211V217Q278 223 266 217Z" fill="#6a98bd"/><path d="M285 216h6l1 13h-6z" fill="#4f7fa8"/><rect x="272" y="220" width="12" height="14" rx="2" fill="#c9634e"/><rect x="273" y="218.500" width="10" height="3" rx="1.500" fill="#dfe6e8"/><path d="M270 224l5 3M286 224l-5 3" stroke="#f3cfae" stroke-width="5" stroke-linecap="round"/><path d="M263 188Q262 172 278 172T293 188Q278 182 263 188Z" fill="#c9634e"/><path d="M262 186Q278 179 294 186V191Q278 185 262 191Z" fill="#dc8472"/><circle cx="278" cy="171" r="4.500" fill="${WHITE}"/>
      ${flake(46, 54, 13, '#3f6f94', 3)}<path d="M264 92q-5 -6 0 -12t0 -12M274 92q-5 -6 0 -12t0 -12M284 92q-5 -6 0 -12t0 -12" stroke="#c9634e" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${tag(46, 84, 'つめたい', 107, 82)}${tag(272, 108, 'あたたかい', 204, 124)}
      ${tag(58, 255, 'ふゆの じはんき')}`);
  }

  // ---------- じはんき：じゅうしょの ステッカー ----------
  add('vending-machine-address', '320 274', 'じはんきに はって ある じゅうしょの ステッカー。110ばんや 119ばんで いまの ばしょを つたえる めじるし', `
      ${bg(274, '#dcebee')}${cloud(276, 26, 0.7)}
      <path d="M160 224V92H206V110H250V70H296V224Z" fill="#c6d8de"/><path d="M258 80h9v8h-9zM276 80h9v8h-9zM258 98h9v8h-9zM276 98h9v8h-9z" fill="#dcebee"/>
      <path d="M0 176H320V224H0Z" fill="#8fb583"/><path d="M0 176q10 -9 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0Z" fill="#8fb583"/><rect y="222" width="320" height="52" fill="#c9bca2"/><rect y="222" width="320" height="4" fill="#ab9d82"/>
      ${shadow(82, 240, 78, 7)}${machine(18, 18, 1, ['#f3f1ea', '#5a8bb0', '#b9c2c2'], 6, '<path d="M12 126H64V160H12Z" fill="#c9634e"/><path d="M14.500 128.500H61.500V157.500H14.500Z" fill="#fffdf8"/><path d="M20 136h22M20 143h34M20 150h28" stroke="#7d8d96" stroke-width="2.400"/>')}
      <path d="M56 160L166 116L160 52Z" fill="${WHITE}" opacity=".5"/>
      <path d="M233 107L250 126" stroke="#8a5a3a" stroke-width="10" stroke-linecap="round"/><circle cx="204" cy="76" r="49" fill="#5d6c75"/><circle cx="204" cy="76" r="44" fill="#eef6f6"/>
      <path d="M168 54H240V100H168Z" fill="#c9634e"/><path d="M171 57H237V97H171Z" fill="${WHITE}"/>${T(204, 72, 'じゅうしょ', 12, '#a8442f', 'middle', 700)}<path d="M178 80H230M178 88H216" stroke="#7d8d96" stroke-width="3" stroke-linecap="round"/>
      <path d="M170 60A38 38 0 0 1 196 39" stroke="${WHITE}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
      ${shadow(284, 256, 20, 4)}${person(284, 256, 1.7, { top: '#e5b844', arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21L-11.500 -20L-9.500 -26" stroke="#d3a531" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-11.800" y="-34" width="4" height="9" rx="1.200" fill="#3a3f42"/><circle cx="-9.400" cy="-27" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>', mouth: 'M-1.500 -28Q0 -25 1.500 -28Z' })}
      <g class="lb"><path d="M250 192L262 208L262 190Z" fill="${WHITE}"/><rect x="158" y="152" width="112" height="42" rx="12" fill="${WHITE}"/>${T(214, 169, '110ばん 119ばん', 12, '', 'middle', 700)}${T(214, 186, 'いま ここです', 12)}</g>
      ${tag(232, 138, 'じゅうしょの ステッカー', 206, 98)}
      ${T(140, 263, 'ばしょを つたえる めじるし', 14)}`);

  // ---------- じはんき：1904ねんの からくり ----------
  {
    const gear = (x, y, r, n, c, d) => `<path d="M${rep(n * 2, i => { const a = Math.PI * i / n, q = i % 2 ? r : r - 4, b = a + Math.PI / n * 0.6; return `${i ? 'L' : ''}${r1(x + q * Math.cos(a))} ${r1(y + q * Math.sin(a))}L${r1(x + q * Math.cos(b))} ${r1(y + q * Math.sin(b))}`; })}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r - 8}" fill="${d}"/><path d="M${x - r + 8} ${y}H${x + r - 8}M${x} ${y - r + 8}V${y + r - 8}" stroke="${c}" stroke-width="3.500"/><circle cx="${x}" cy="${y}" r="3.500" fill="#5a3a2c"/>`;
    const stampA = `<path d="M0 0H22V27H0Z" fill="${WHITE}"/><path d="M0 0H22M22 0V27M22 27H0M0 27V0" stroke="#e6cfa6" stroke-width="2.500" stroke-dasharray="2 2"/><path d="M3 3H19V24H3Z" fill="#c9634e"/><circle cx="11" cy="12" r="5" fill="#f3d9b8"/><path d="M5 20h12" stroke="#f3d9b8" stroke-width="1.600"/>`;
    add('vending-machine-history', '320 300', '1904ねんに たわらや たかしちが つくった、きってと はがきを うる きの きかい。でんきを つかわず、いれた こうかで からくりが うごく', `
      ${bg(300, '#e6d3b0')}<path d="M0 150H320V240H0Z" fill="#b98f62"/><path d="M0 146H320V153H0Z" fill="#8f6a45"/><path d="M26 153V240M62 153V240M250 153V240M286 153V240" stroke="#a57c51" stroke-width="2"/>
      <path d="M236 44H312V128H236Z" fill="#8f6a45"/><path d="M241 49H307V123H241Z" fill="#dcebee"/><path d="M241 98Q262 84 280 96T307 92V123H241Z" fill="#a9c79a"/><path d="M274 49V123M241 86H307" stroke="#8f6a45" stroke-width="4"/>
      <rect y="238" width="320" height="62" fill="#cfa877"/><path d="M0 238H320V242H0Z" fill="#a57c51"/>
      ${shadow(156, 252, 72, 8)}
      <path d="M98 232H112V252H98ZM196 232H210V252H196Z" fill="#6e4a2f"/>
      <path d="M212 50L226 58V226L212 238Z" fill="#7a5236"/><path d="M96 50H212V238H96Z" fill="#a9764a"/><path d="M96 50H102V238H96Z" fill="#c08c5c"/><path d="M88 42H220L230 48V54H88Z" fill="#8a5a3a"/><path d="M88 42H220V46H88Z" fill="#b98055"/><path d="M112 30H196L208 42H100Z" fill="#9a6a42"/>
      <path d="M106 60H202V184H106Z" fill="#6e4a2f"/><path d="M110 64H198V180H110Z" fill="#e9d3a8"/><path d="M110 64H198V71H110Z" fill="#cbb084"/>
      <path d="M92 74H110V86H92Z" fill="#c9a24a"/><path d="M92 78H110V82H92Z" fill="${INK}"/>
      <path d="M110 86L126 92" stroke="#a57c51" stroke-width="4" stroke-linecap="round"/>
      <path d="M122 108L186 88" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/><circle cx="156" cy="97.500" r="4" fill="#5a3a2c"/><path d="M112 102Q114 116 124 116T134 100Z" fill="#8a5a3a"/>
      <circle cx="123" cy="99" r="8" fill="#a9643c"/><circle cx="122" cy="98" r="6.500" fill="#cf8f5c"/>
      <path d="M186 88V150" stroke="#5a3a2c" stroke-width="1.600"/><path d="M179 150H193L195 166H177Z" fill="#5d6c75"/>
      ${gear(132, 146, 23, 12, '#b98055', '#e9d3a8')}${gear(164, 126, 17, 9, '#9a6a42', '#e9d3a8')}
      <path d="M145 158L152 178" stroke="#8a5a3a" stroke-width="5" stroke-linecap="round"/>
      <path d="M108 192H200V226H108Z" fill="#5a3a2c"/><path d="M112 196H196V222H112Z" fill="#3f2a20"/><path d="M104 224H206V231H104Z" fill="#c08c5c"/>
      <g transform="translate(124 197)">${stampA}</g><path d="M158 198H188L186 226H156Z" fill="#fbf3df"/><path d="M178 201h7l-.6 9h-7z" fill="#c9634e"/><path d="M161 208h12M160.500 214h12" stroke="#b9a98c" stroke-width="1.500"/>
      ${shadow(48, 260, 38, 5)}<path d="M16 226H78V233H16Z" fill="#c08c5c"/><path d="M20 233H30V260H20ZM64 233H74V260H64Z" fill="#8a5a3a"/><path d="M30 244H64V250H30Z" fill="#8a5a3a"/>${kid(50, 180, 2.4, { top: '#5f7fa0', robe: '#3f4b63', legN: [[1, 0], [2, 9], [2, 17]], legF: [[-1, 0], [-2, 9], [-3, 17]], armN: [[1, -13], [10, -23], [14, -40]], head: -16, hair: '#3f3a36' })}<circle cx="88" cy="80" r="7.500" fill="#a9643c"/><circle cx="87" cy="79" r="6" fill="#cf8f5c"/>
      ${T(12, 28, '1904ねん', 20, '#a8442f', 'start', 700)}
      ${tag(222, 18, 'たわらや たかしちが つくった')}
      ${tag(270, 146, 'からくり', 177, 130)}${tag(276, 184, 'きって', 143, 206)}${tag(276, 214, 'はがき', 182, 216)}${tag(40, 52, 'こうか', 86, 77)}
      ${T(170, 284, 'でんきを つかわず、こうかで うごく', 14)}`);
  }

  // ---------- 「じはんき」の ことば ----------
  {
    const bd = (x, w, y, h, s, on, sz) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#8a5a3a"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="3" fill="#fff6dc"/><text class="tx" x="${x + w / 2}" y="${y + h / 2 + sz * 0.36}" text-anchor="middle" style="font-size:${sz}px;letter-spacing:0;font-weight:700;fill:${INK}"><tspan style="fill:#b8442f">${s.slice(0, on)}</tspan>${s.slice(on)}</text>`;
    add('vending-machine-words', '320 270', '「じどうはんばいき」を みじかく して「じはんき」', `
      ${bg(270, '#f3dfb8')}<path d="M0 206V120H44V98H92V206ZM234 206V104H276V126H320V206Z" fill="#e6cb9b"/><path d="M10 134h10v10h-10zM28 134h10v10h-10zM56 112h10v10h-10zM74 112h10v10h-10zM244 118h10v10h-10zM260 118h10v10h-10zM288 140h10v10h-10z" fill="#f6e6c2"/>
      <rect y="204" width="320" height="66" fill="#b9ad97"/><rect y="204" width="320" height="4" fill="#9a8e78"/>
      <path d="M40 58V206M280 58V206" stroke="#8a7a69" stroke-width="5"/>
      ${bd(20, 86, 18, 44, 'じどう', 1, 23)}${bd(112, 116, 18, 44, 'はんばい', 2, 23)}${bd(234, 60, 18, 44, 'き', 1, 23)}
      <path d="M36 70Q40 86 130 91M264 70Q260 86 190 91" stroke="#c97f3e" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 5"/>
      ${arrow(160, 101, 180, 31, '#c97f3e', 10)}
      ${shadow(162, 252, 62, 6)}${machine(118, 116, 0.6, ['#6a98bd', '#8fb8d6', '#4f7390'], 6)}
      ${bd(98, 126, 104, 42, 'じはんき', 4, 25)}
      ${person(66, 254, 1.55, { top: '#5f9f7f', hair: '#8d8a84', bottom: '#5a5f70' })}${person(262, 254, 1.3, { top: '#c9634e', long: true, arm: '<path d="M-6 -21.500L-13 -24M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14.500" cy="-24.500" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${shadow(66, 255, 16, 3)}${shadow(262, 255, 14, 3)}
      ${tag(264, 164, 'みじかく する')}`);
  }

  // ---------- ブランコ：おもさと リズム ----------
  {
    const A = 27, L = 104, sa = (x, y) => shadow(x, y, 24, 5);
    add('swing-period', '320 280', 'となりの ブランコに おおきい ひとと ちいさい ひとが のっても、いって かえる じかんは ほぼ おなじ', `
      ${park(280, 140)}${cloud(34, 28, 0.7)}${cloud(286, 24, 0.6)}${tree(18, 152, 1.1)}${tree(304, 150, 1.2)}
      <path d="M12 224Q60 176 180 176T316 210Q290 244 160 246T12 224Z" fill="#d9c08f"/><path d="M12 224Q90 246 160 246T316 210Q300 240 160 252T12 224Z" fill="#bfa470"/>
      ${leg(270, 34, 248, 188, '#6f98b8', '#557f9f')}${leg(270, 34, 298, 192, '#6f98b8', '#557f9f')}
      ${beam(50, 58, 272, 32)}
      <g opacity=".3">${swing(200, 41, -A, L, 1.6, { empty: 1 })}${swing(92, 54, -A, L, 1.6, { empty: 1 })}</g>
      ${sa(244, 190)}${sa(146, 206)}
      ${swing(200, 41, A, L, 1.75, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36', happy: true })}
      ${swing(92, 54, A, L, 1.15, { top: '#e5b844', bottom: '#c9634e', long: true, happy: true })}
      ${leg(50, 58, 24, 222)}${leg(50, 58, 78, 226)}
      ${arc(92, 54, 134, -22, 22, WHITE)}${arc(200, 41, 134, -22, 22, WHITE)}
      ${tag(120, 22, 'ちいさい ひと', 128, 118)}${tag(232, 18, 'おおきい ひと', 229, 84)}
      ${tag(178, 228, 'いち、に… おなじ リズム', null, null, 13)}
      ${T(160, 271, 'おもさで かわらない', 15)}`);
  }

  // ---------- ブランコ：こぐ ----------
  {
    const P = [150, 40], L = 118;
    add('swing-pumping', '320 280', 'こどもが ブランコに すわって あしを こぐと、だんだん たかく ゆれる', `
      ${park(280, 166, '#cfe4ea')}${cloud(52, 30, 0.8)}${cloud(276, 60, 0.7)}${tree(24, 180, 1.1)}${tree(300, 184, 1)}
      <path d="M20 234Q60 200 160 200T304 232Q280 256 160 256T20 234Z" fill="#d9c08f"/>
      ${leg(222, 30, 208, 208, '#6f98b8', '#557f9f')}${leg(222, 30, 262, 208, '#6f98b8', '#557f9f')}
      ${beam(94, 46, 222, 30)}
      ${arc(...P, 150, -14, 14, '#f0b27a', 4)}${arc(...P, 163, -27, 27, '#e09d62', 4.5)}${arc(...P, 176, -40, 40, '#c97f3e', 5)}
      <g opacity=".45">${swing(...P, -44, L, 1.5, { top: '#6a98bd', lean: -26, legN: [[1, 1], [10, 2], [7, 12]], legF: [[0, 0], [10, 1], [6, 11]] })}</g>
      ${swing(...P, 52, L, 1.6, { top: '#6a98bd', lean: 14, happy: true, toe: -40, head: 20, legN: [[1, 1], [12, -1], [23, 0]], legF: [[0, 0], [12, -3], [23, -4]] })}
      ${leg(94, 46, 60, 232)}${leg(94, 46, 126, 232)}
      ${tag(262, 144, 'あしを こぐ', 250, 86)}${tag(190, 238, 'だんだん たかく')}
      ${T(160, 273, 'こぐと どうして たかく なる？', 14)}`);
  }

  // ---------- ブランコ：ちかづかない ----------
  add('swing-safety', '320 276', 'うごいて いる ブランコの まえや うしろを とおると、もどって きた いすに ぶつかる。ちかづかない', `
      ${park(276, 150)}${cloud(286, 28, 0.7)}${cloud(26, 24, 0.6)}
      <path d="M0 232Q40 196 160 192T320 220V276H0Z" fill="#d9c08f"/>
      <path d="M22 224Q54 200 136 200T244 222Q220 246 130 246T22 224Z" fill="#dc8472" opacity=".6"/><path d="M22 224Q54 200 136 200T244 222Q220 246 130 246T22 224Z" stroke="#c9634e" stroke-width="2.500" stroke-dasharray="7 5" fill="none"/>
      ${leg(196, 34, 180, 202, '#6f98b8', '#557f9f')}${leg(196, 34, 230, 204, '#6f98b8', '#557f9f')}${beam(76, 48, 196, 34)}
      <g opacity=".35">${swing(130, 42, -36, 112, 1.5, { empty: 1 })}</g>
      ${swing(130, 42, 36, 112, 1.5, { top: '#6a98bd', toe: -20 })}
      ${leg(76, 48, 44, 226)}${leg(76, 48, 108, 228)}
      ${arc(130, 42, 150, -32, 32, WHITE, 4.5)}
      ${shadow(280, 240, 18, 4)}${kid(280, 211, 1.55, { flip: -1, top: '#5f9f7f', legN: [[1, 0], [5, 8], [4, 17]], legF: [[-1, 0], [-3, 9], [-7, 16]], armN: [[0, -13], [5, -8], [9, -11]] })}
      <g><circle cx="280" cy="126" r="17" fill="${WHITE}"/><path d="M272 118L288 134M288 118L272 134" stroke="#c9634e" stroke-width="5.500" stroke-linecap="round"/></g>
      ${tag(259, 86, 'もどって くる いす', 205, 130)}${tag(36, 190, 'うしろ')}${tag(222, 236, 'まえ')}
      ${T(160, 267, 'うごいて いたら ちかづかない', 14)}`);

  // ---------- ブランコの れきし ----------
  {
    const c = 'swing-history-c', fl = (x, y, k) => `<path d="M${x} ${y}v8" stroke="#5f8f5a" stroke-width="1.800"/><circle cx="${x}" cy="${y}" r="3.200" fill="${k}"/><circle cx="${x}" cy="${y}" r="1.200" fill="#f7e08a"/>`;
    add('swing-history', '320 392', 'ブランコは 4000ねん いじょう まえから ある。むかしは おとなの じょせいが はるに のる、ほうさくを ねがう ぎしきだった', `
      ${bg(196, '#f3e3bd')}${sun(278, 82, 15)}
      <path d="M0 112Q60 92 130 106T320 98V196H0Z" fill="#d9c58c"/><path d="M206 104V84H222V74H252V84H268V104Z" fill="#cba873"/><path d="M252 74V84H268V104H258V84H246V74Z" fill="#b08c58"/>
      <path d="M0 130Q90 114 190 126T320 120V196H0Z" fill="#a9bd74"/>
      ${rep(4, j => rep(9, i => `<path d="M${196 + i * 15 - j * 4} ${138 + j * 15}q-1 -6 -4 -8M${196 + i * 15 - j * 4} ${138 + j * 15}q1 -6 4 -8" stroke="#6f9a4e" stroke-width="2" fill="none" stroke-linecap="round"/>`))}
      <path d="M28 184C34 140 22 90 30 40L46 36C44 90 50 140 58 184Z" fill="#8a6449"/><path d="M46 36C44 90 50 140 58 184H48C42 140 38 90 40 38Z" fill="#6e4c36"/><path d="M36 52Q90 34 172 44" stroke="#8a6449" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M40 55Q92 39 172 47" stroke="#6e4c36" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="26" cy="30" r="26" fill="#7fae6d"/><circle cx="62" cy="18" r="26" fill="#8fbb7b"/><circle cx="104" cy="22" r="19" fill="#7fae6d"/><circle cx="178" cy="38" r="15" fill="#8fbb7b"/><circle cx="8" cy="54" r="18" fill="#8fbb7b"/>${[[20, 22], [48, 12], [72, 28], [104, 18], [180, 34], [34, 42], [8, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f3c6cf"/>`).join('')}
      ${shadow(146, 180, 26, 5)}
      ${swing(104, 44, 24, 108, 1.6, { top: '#e3aab2', robe: '#c9634e', long: true, hair: '#4a3b30', rope: '#a57c51', dash: '', happy: true, over: '<path d="M-7 -31Q1 -37 9 -31" stroke="#f2cf6b" stroke-width="2.500" fill="none"/>' })}
      ${[[84, 176, '#c9634e'], [98, 184, '#e3aab2'], [70, 186, '#e5b844']].map(a => fl(...a)).join('')}
      <g transform="translate(0 196)">${park(196, 90, '#cde2e8')}${cloud(40, 30, 0.7)}${tree(26, 104, 1.1)}
      <path d="M64 146Q100 116 180 118T300 140Q270 164 180 164T64 146Z" fill="#d9c08f"/>${shadow(200, 140, 20, 4)}
      ${leg(228, 24, 214, 128, '#6f98b8', '#557f9f')}${leg(228, 24, 256, 128, '#6f98b8', '#557f9f')}${beam(124, 34, 228, 24)}
      ${swing(158, 31, 28, 82, 1.2, { top: '#6a98bd', happy: true })}${leg(124, 34, 96, 148)}${leg(124, 34, 150, 150)}
      </g>
      <path d="M0 194H320V198H0Z" fill="${WHITE}" opacity=".7"/>
      ${tag(222, 22, '4000ねん いじょう まえ', null, null, 13)}${tag(248, 52, 'おとなの じょせい', 148, 114)}
      ${tag(222, 172, 'はるに ほうさくを ねがう ぎしき', null, null, 11.5)}
      ${arrow(286, 238, 180, 48, '#e09d62', 11)}
      ${tag(276, 262, 'いま', null, null, 13)}${tag(276, 290, 'こども', 197, 276)}
      ${T(160, 381, 'ぎしきから あそびへ', 15)}`);
  }

  // ---------- 「ブランコ」の ことば ----------
  add('swing-words', '320 270', '「ブランコ」は、ぶらーんと さがる ようすから きた ことばと いう せつが ある', `
      ${park(270, 170, '#f7dfc0')}<circle cx="42" cy="124" r="22" fill="#f0b27a"/><circle cx="42" cy="124" r="34" fill="#f0b27a" opacity=".3"/><path d="M0 170Q70 152 150 164T320 160V270H0Z" fill="#a9c08c"/><path d="M0 192Q90 178 190 186T320 182V270H0Z" fill="#97b57e"/>
      <path d="M322 0V214H280Q292 120 282 0Z" fill="#8a6449"/><path d="M322 0V214H304Q312 120 306 0Z" fill="#6e4c36"/><path d="M300 44Q220 18 60 34" stroke="#8a6449" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M296 48Q220 24 62 38" stroke="#6e4c36" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="292" cy="6" r="30" fill="#7fae6d"/><circle cx="244" cy="4" r="26" fill="#8fbb7b"/><circle cx="188" cy="4" r="20" fill="#7fae6d"/><circle cx="50" cy="22" r="22" fill="#8fbb7b"/><circle cx="82" cy="10" r="20" fill="#7fae6d"/><circle cx="312" cy="34" r="18" fill="#8fbb7b"/>
      ${shadow(82, 214, 30, 6)}
      <g opacity=".3">${swing(116, 34, 11, 142, 1.9, { rope: '#a57c51', dash: '', empty: 1 })}</g>
      ${swing(116, 34, -17, 142, 1.9, { rope: '#a57c51', dash: '', top: '#6a98bd', happy: true, g: [18, -2] })}
      ${arc(116, 34, 172, -15, 15, WHITE, 4.5)}
      ${[['ぶ', 192, 82, 25, -14], ['ら', 217, 92, 24, -6], ['ー', 241, 97, 22, 0], ['ん', 263, 94, 22, 8]].map(([t, x, y, z, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${T(0, 0, t, z, '#a8442f', 'middle', 700)}</g>`).join('')}
      ${arrow(228, 142, 180, 22, '#c97f3e', 9)}
      <path d="M190 176V214M266 176V214" stroke="#6e4c36" stroke-width="5"/><rect x="178" y="148" width="100" height="36" rx="4" fill="#8a5a3a"/><rect x="181" y="151" width="94" height="30" rx="3" fill="#fff6dc"/>${T(228, 174, 'ブランコ', 21, INK, 'middle', 700)}
      ${tag(238, 224, 'と いう せつが ある')}
      ${T(150, 259, 'ぶらーんと さがる', 15)}`);

  // ---------- すべりだい：まさつ ----------
  add('slide-friction', '320 256', 'さかの うえの はこ。さかに そって したへ ひっぱる ちからと、うごきを じゃまする まさつの ちからが くらべっこを して いる', `
      ${park(256, 150)}${cloud(212, 30, 0.8)}${tree(296, 156, 1.2)}${tree(262, 152, 0.8)}
      <path d="M0 226Q50 202 160 202T320 222V256H0Z" fill="#d9c08f"/>${shadow(170, 222, 130, 7)}
      <path d="M30 92V222M66 92V222" stroke="#5a8bb0" stroke-width="7" stroke-linecap="round"/><path d="M32 92V222M68 92V222" stroke="#3f6f94" stroke-width="2.500"/><path d="M30 130L66 176M66 130L30 176" stroke="#5a8bb0" stroke-width="3.500"/><path d="M158 134V220M244 174V220" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/>
      <path d="M20 86V44Q20 40 24 40H60Q64 40 64 44V80M20 62H64" stroke="#5a8bb0" stroke-width="4.500" fill="none"/>
      ${kid(40, 56, 1.35, { top: '#6a98bd', legN: [[1, 0], [2, 9], [1, 18]], legF: [[-1, 0], [-3, 9], [-4, 18]], armN: [[0, -13], [6, -13], [11, -17]], happy: true })}
      <path d="M12 84H72V94H12Z" fill="#e5b844"/><path d="M12 90H72V94H12Z" fill="#c4972c"/>
      <path d="M68 74L284 177H306V190H280L68 89Z" fill="#a84c39"/>
      <g transform="translate(160 127) rotate(25.500)"><path d="M-26 -42L-18 -50H36L28 -42Z" fill="#e8c795"/><path d="M28 -42L36 -50V-8L28 0Z" fill="#a97b4f"/><path d="M-26 -42H28V0H-26Z" fill="#cf9f68"/><path d="M-4 -42H6V0H-4Z" fill="#e6d3a6"/><path d="M-4 -42L4 -50H14L6 -42Z" fill="#f0e2bd"/><path d="M-24 1.500q2.500 -4 5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0t5 0" stroke="#2e8a63" stroke-width="2.400" fill="none"/></g>
      <path d="M68 86L284 189H306" stroke="#d98472" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 92L284 195H306" stroke="#c9634e" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(160 127) rotate(25.500)">${arrow(92, -22, 90, 42, '#8f73b8', 10)}${arrow(-78, -11, 270, 40, '#2e8a63', 9)}</g>
      ${tag(258, 104, 'ひっぱる', 224, 131)}${tag(130, 54, 'まさつ', 109, 90)}
      ${T(160, 247, 'ひっぱる ちから と まさつ', 14)}`);

  // ---------- すべりだい：なつは あつい ----------
  {
    const ch = 'M212 78C166 88 134 156 100 178Q90 185 74 185', heat = (x, y) => `<path d="M${x} ${y}q-7 -7 0 -14t0 -14" stroke="#c9634e" stroke-width="3.400" fill="none" stroke-linecap="round"/>`;
    add('slide-hot', '320 256', 'なつの ひざしで あつく なった きんぞくの すべりだい。すべる めんから ゆらゆらと ねつが でて いる', `<defs><linearGradient id="slide-hot-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f4"/><stop offset="1" stop-color="#f0b08c"/></linearGradient></defs>
      ${park(256, 150, '#a9d6e8')}<path d="M70 44L212 70L96 170Z" fill="#fbeeb8" opacity=".55"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="translate(62 44) rotate(${a})" d="M27 0H35" stroke="#e5b844" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cx="62" cy="44" r="22" fill="#e5b844"/><circle cx="58" cy="40" r="14" fill="#f2cf6b"/>
      <path d="M30 222Q70 198 190 200T320 214V256H0V232Q8 226 30 222Z" fill="#e6cf98"/>${shadow(226, 222, 62, 6)}${shadow(100, 216, 36, 5)}
      <path d="M208 84V220M240 84V220" stroke="#5a8bb0" stroke-width="7" stroke-linecap="round"/><path d="M210 84V220M242 84V220" stroke="#3f6f94" stroke-width="2.500"/><path d="M208 128L240 166M240 128L208 166" stroke="#5a8bb0" stroke-width="3.500"/><path d="M124 166V218M82 190V218" stroke="#5a8bb0" stroke-width="6" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${285 - i * 7} ${200 - i * 20}h-20" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/><path d="M${285 - i * 7} ${202 - i * 20}h-20" stroke="#c4972c" stroke-width="1.800"/>`).join('')}<path d="M292 218L246 80" stroke="#3f6f94" stroke-width="6" stroke-linecap="round"/>
      <path d="M210 80V36Q210 32 214 32H240Q244 32 244 36V80M210 54H244" stroke="#5a8bb0" stroke-width="4.500" fill="none"/><rect x="204" y="78" width="46" height="8" rx="2" fill="#e5b844"/><rect x="204" y="83" width="46" height="3" fill="#c4972c"/>
      <path d="${ch}" transform="translate(-5 -8)" stroke="#8fa3ad" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${ch}" stroke="url(#slide-hot-g)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${ch}" transform="translate(3 6)" stroke="#a9b6bb" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M168 92L160 100M150 113L143 122" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>
      ${heat(176, 72)}${heat(153, 92)}${heat(133, 120)}${heat(112, 146)}
      ${kid(34, 200, 1.35, { top: '#e5b844', bottom: '#5f9f7f', armN: [[0, -13], [5, -18], [9, -24]], armF: [[1, -13], [5, -6], [6, -2]], over: '' })}<path d="M18 160H56Q50 152 46 152Q44 142 35 142T25 152Q20 153 18 160Z" fill="#e8cf94"/><path d="M25 152H46V155H25Z" fill="#c9634e"/>${shadow(34, 227, 16, 3)}
      ${tag(168, 188, 'きんぞく', 150, 126)}${tag(82, 104, 'ねつ', 133, 106)}
      ${T(166, 248, 'なつの すべりだいは あつい', 14)}`);
  }

  // ---------- すべりだい：すきまを つくらない ----------
  add('slide-gaps', '320 270', 'すべりだいの てっぺんの すべりだし。フードの ひもが ひっかかる すきまや でっぱりを つくらない', `
      ${bg(270, '#cfe6ec')}${cloud(262, 124, 0.7)}<path d="M0 214Q70 196 150 206T320 196V270H0Z" fill="#a9c79a"/><path d="M0 232Q90 220 190 228T320 222V270H0Z" fill="#9abd8c"/>${tree(296, 206, 1.2)}
      <path d="M28 180V270M126 180V270" stroke="#5a8bb0" stroke-width="13"/><path d="M32 180V270M130 180V270" stroke="#3f6f94" stroke-width="4"/>
      <path d="M22 60Q22 48 34 48H118Q132 48 140 62Q156 96 188 122L320 206V250L160 166H22Z" fill="#e0a83c"/><path d="M22 60Q22 48 34 48H118Q132 48 140 62Q156 96 188 122L320 206V213L184 130Q150 102 134 66Q128 56 116 56H36Q30 56 30 62V166H22Z" fill="#f2cf6b"/>
      ${kid(136, 154, 2.35, { top: '#6a98bd', bottom: '#5a5f70', head: 0, legN: [[1, 1], [12, 1], [23, 8]], legF: [[0, 0], [12, 0], [24, 6]], armN: [[0, -13], [5, -7], [12, -4]], over: `<path d="M-7 -17Q-11 -10 -6 -8Q-2 -12 3 -14L5 -18Q-2 -14 -7 -17Z" fill="#4f7fa8"/><path d="M4 -14.500Q5.500 -11 4.500 -7M2.500 -14Q3 -10 2 -6" stroke="${WHITE}" stroke-width="1.100" fill="none" stroke-linecap="round"/>` })}
      <path d="M14 164H150V180H14Z" fill="#5a8bb0"/><path d="M14 164H150V169H14Z" fill="#7fa9c9"/><path d="M14 176H150V180H14Z" fill="#3f6f94"/>
      <path d="M150 164Q176 164 200 178L320 244V262L196 196Q176 184 150 182Z" fill="#c9634e"/><path d="M150 164Q176 164 200 178L320 244V249L198 184Q174 170 150 170Z" fill="#dc8472"/>
      <circle cx="152" cy="172" r="21" fill="none" stroke="#2e8a63" stroke-width="4.500"/><path d="M196 206l6 7l12 -15" stroke="#2e8a63" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-13 -2)"/>
      ${tag(74, 216, 'すきまが ない', 150, 174)}${tag(224, 82, 'でっぱりが ない', 170, 107)}${tag(60, 108, 'フードの ひも', 147, 128)}
      ${T(160, 28, 'ひっかかる ところが ない', 14)}`);

  // ---------- すべりだいの れきし ----------
  add('slide-history', '320 266', 'むかしの きの すべりだい。いたを ななめに たてかけた かたち', `
      ${bg(266, '#e9dfc4')}${cloud(282, 24, 0.7, '#f7f0dc')}
      <path d="M96 70H320V176H96Z" fill="#b98f62"/><path d="M96 86H320M96 160H320" stroke="#a57c51" stroke-width="2.500"/><path d="M80 72L108 34H320V72Z" fill="#6f7f88"/><path d="M80 72L84 66H320V72Z" fill="#5d6c75"/><path d="M118 44H320M106 56H320" stroke="#5d6c75" stroke-width="1.800"/>
      ${[176, 226, 276].map(x => `<path d="M${x} 94h36v52h-36z" fill="#7a5236"/><path d="M${x + 3} 97h30v46h-30z" fill="#f6ecd0"/><path d="M${x + 18} 97v46M${x + 3} 112h30M${x + 3} 128h30" stroke="#7a5236" stroke-width="2"/>`).join('')}
      <path d="M0 176Q40 166 96 172H320V266H0Z" fill="#d6bd8c"/><path d="M0 206Q90 192 190 200T320 196V266H0Z" fill="#cdb07a"/>${tree(24, 180, 1.7, '#7fa36d')}
      ${shadow(168, 226, 118, 7)}
      <path d="M112 90V220M128 92V222" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/><path d="M196 146V218" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>
      <path d="M62 220L104 86" stroke="#7a5236" stroke-width="6" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${r1(66 + i * 6.3)} ${204 - i * 20}h20" stroke="#c08c5c" stroke-width="5.500" stroke-linecap="round"/><path d="M${r1(66 + i * 6.3)} ${206 - i * 20}h20" stroke="#8a5a3a" stroke-width="1.800"/>`).join('')}<path d="M80 224L122 88" stroke="#a9764a" stroke-width="6" stroke-linecap="round"/>
      <path d="M130 80L290 204" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/>
      ${kid(176, 120, 1.4, { rot: 14, top: '#c9634e', robe: '#e5b844', hair: '#3f3a36', long: true, happy: true, legN: [[1, 1], [10, 4], [19, 9]], legF: [[0, 0], [10, 3], [20, 7]], toe: 30, armN: [[0, -14], [7, -19], [12, -26]], armF: [[0, -14], [-7, -19], [-10, -26]] })}
      <path d="M98 84H130L292 212" stroke="#d9b07c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M98 90H128L288 217" stroke="#a9764a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${kid(74, 146, 1.4, { top: '#5f7fa0', robe: '#e6d3a6', hair: '#3f3a36', legN: [[1, 0], [8, 3], [9, 12]], legF: [[-1, 0], [0, 10], [2, 25]], armN: [[1, -13], [9, -14], [15, -21]], armF: [[1, -13], [9, -18], [17, -28]] })}
      ${tag(36, 34, 'むかし', null, null, 13)}${tag(266, 122, 'ななめの いた', 250, 178)}
      ${T(160, 253, 'はじめは きで できて いた', 14)}`);
})();
