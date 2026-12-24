// 場面の図：まちなか その54（はしの れきし・はしの ことば・じはんき）。部品は figures-zz-0kit.js、はしと ひとの 見た目は その53 と おなじ
(() => {
  const { INK, WHITE, T, person, shadow, cloud, tree, arrow, next, bg, add } = window.AHA_SCENE;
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
  const POINT = [[1, -13], [8, -18], [14, -24]];
  const mark = (x, y, ok, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ok ? '#4f9a6b' : RED}" stroke="${WHITE}" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 11})" d="${ok ? 'M-5 0L-1.500 4L5 -4' : 'M-4 -4L4 4M4 -4L-4 4'}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const KID = { top: '#e58f86', bottom: PT, long: true, hair: '#6b4a35' }, BOY = { top: '#6a98bd', bottom: '#4a4f5c', hair: '#3f3a36' };
  const SKY = '#cfe5ec', GN = '#2f5f58', DK = '#5b666c';
  const av = (x1, y1, x2, y2, c = RED, w = 7) => arrow(n1(x2), n1(y2), n1(Math.atan2(x2 - x1, y1 - y2) * 180 / Math.PI), n1(Math.hypot(x2 - x1, y2 - y1)), c, w);
  const wave = (a, c = '#cfe6ef') => `<path d="${a.map(([x, y, s = 1]) => `M${x} ${y}q${4 * s} ${-3 * s} ${8 * s} 0t${8 * s} 0`).join('')}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
  const fir = (x, y, s, c = '#3f7a5c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-1.500 0V-5H-11L-5 -14H-8L0 -28L8 -14H5L11 -5H1.500V0Z" fill="${c}"/>`;
  const CC = ['#c9bfa8', '#dcd4c0', '#a3987f'], ST = ['#9aa9b0', '#c1ccd0', '#74848c'];
  const car = (x, y, s, c, d, flip = 1) => `<g transform="translate(${x} ${y}) scale(${n1(s * flip * 100) / 100} ${s})"><path d="M-30 -6V-13Q-30 -18 -24 -19L-18 -20L-11 -30Q-9 -33 -5 -33H6Q9 -33 11 -30L18 -20L25 -18Q31 -17 31 -11V-6Z" fill="${c}"/><path d="M-30 -11H31V-6H-30Z" fill="${d}"/><path d="M-13 -20L-8 -28.500H-1V-20ZM2 -20V-28.500H7L13 -20Z" fill="#dcebee"/><path d="M27 -16h4v4h-4z" fill="#f2cf6b"/><circle cx="-17" cy="-6" r="6.500" fill="${INK}"/><circle cx="18" cy="-6" r="6.500" fill="${INK}"/><circle cx="-17" cy="-6" r="2.800" fill="#b7bdbf"/><circle cx="18" cy="-6" r="2.800" fill="#b7bdbf"/></g>`;
  const RC = ['#c9634e', '#a84c39'], BC2 = ['#6a98bd', '#4f7fa8'], GC = ['#5f9f7f', '#46806a'];
  const pier = (x, y, b, w, k = 1.7) => box(n1(x - w / 2), y, w, b - y, CC[0]) + box(n1(x - w / 2), y, n1(w * 0.24), b - y, CC[1]) + box(n1(x + w * 0.2), y, n1(w * 0.3), b - y, CC[2]) + (k ? mt(`M${n1(x - w * k / 2)} ${y}H${n1(x + w * k / 2)}V${n1(y + w * 0.3)}L${n1(x + w / 2)} ${n1(y + w * 0.62)}H${n1(x - w / 2)}L${n1(x - w * k / 2)} ${n1(y + w * 0.3)}Z`, CC[1]) + mt(`M${n1(x + w * 0.2)} ${y}H${n1(x + w * k / 2)}V${n1(y + w * 0.3)}L${n1(x + w / 2)} ${n1(y + w * 0.62)}H${n1(x + w * 0.2)}Z`, CC[2]) : '');
  const deck = (y, h, x = 0, w = 320) => box(x, y, w, h, ST[0]) + box(x, y, w, n1(h * 0.28), ST[1]) + box(x, n1(y + h * 0.74), w, n1(h * 0.26), ST[2]);
  const rail = (y, h = 12, x = 0, w = 320, n = 16) => `<path d="M${x} ${y - h}H${x + w}M${x} ${n1(y - h / 2)}H${x + w}${rep(n, i => `M${n1(x + (i + 0.5) * w / n)} ${y - h}V${y}`)}" stroke="#eef1f2" stroke-width="2"/>`;
  const TIP = '#e8742f', HB = '#7a5140', WB = '#4b5478', VB = '#2f5f58', SN = ['#c4bba6', '#ddd6c4', '#9c927c'], WD = ['#b0835a', '#cda67c', '#875d3c'], IR = '#4a565d', IR2 = '#77868e';
  const hill = (d, c = '#a9c9b8') => mt(d, c);
  const water = (y, b, c = '#6a98bd', l = '#8dbbd3') => box(0, y, 320, b - y, c) + box(0, y, 320, 6, l);
  const vou = (cx, cy, r, w, n, a0 = 0, a1 = 180) => `M${rep(n + 1, i => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return `${i ? 'M' : ''}${n1(cx + r * c)} ${n1(cy - r * s)}L${n1(cx + (r + w) * c)} ${n1(cy - (r + w) * s)}`; })}`;
  const hole = (cx, y, r, b) => `M${n1(cx - r)} ${b}V${y}A${r} ${r} 0 0 1 ${n1(cx + r)} ${y}V${b}Z`;
  const span = (x1, x2, y, c = RED) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;

  // ひらたい いしの アーチ（はば 126、たかさ 26）。(x, y) は アーチの つけねの まんなか
  const flatB = (x, y, s = 1) => { const eh = d => Math.sqrt(89.3 ** 2 - d * d) - 63.3, body = `M-84 6V-22Q0 -56 84 -22V6H63A89.300 89.300 0 0 0 -63 6Z`, sm = [[43, 5.5, 20], [57, 5, 15]].map(([d, r, h]) => [-d, d].map(k => hole(k, -h, r, n1(-eh(d) - 3))).join('')).join(''); return `<g transform="translate(${x} ${y - 6 * s}) scale(${s})"><g transform="translate(4 0)"><path fill-rule="evenodd" d="${body}${sm}" fill="${SN[2]}"/></g><path fill-rule="evenodd" d="${body}${sm}" fill="${SN[0]}"/><path d="M-63 6A89.300 89.300 0 0 1 63 6" stroke="${SN[1]}" stroke-width="6" fill="none"/><path transform="translate(0 6)" d="${vou(0, 63.3, 86.5, 6, 19, 45, 135)}" stroke="${SN[2]}" stroke-width="1"/><path d="M-86 -23Q0 -57 86 -23" stroke="${SN[1]}" stroke-width="4" fill="none"/></g>`; };
  // てつの はし。(x, y) は つけねの まんなか、はば 164
  const ironB = (x, y, s = 1) => { const ry = d => 60 * Math.sqrt(Math.max(0, 1 - (d / 80) ** 2)), top = d => -78 + Math.abs(d) * 0.1; return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(5 -3)" stroke="${IR2}" fill="none"><path d="M-80 0A80 64 0 0 1 80 0" stroke-width="3"/><path d="M-66 0A66 52 0 0 1 66 0" stroke-width="2.500"/></g><path d="${rep(9, i => { const a = (18 + i * 18) * Math.PI / 180; return `M${n1(80 * Math.cos(a))} ${n1(-64 * Math.sin(a))}L${n1(58 * Math.cos(a))} ${n1(-46 * Math.sin(a))}`; })}" stroke="${IR}" stroke-width="2.200"/><g stroke="${IR}" fill="none"><path d="M-80 0A80 64 0 0 1 80 0" stroke-width="5"/><path d="M-69 0A69 54.500 0 0 1 69 0" stroke-width="3.500"/><path d="M-58 0A58 46 0 0 1 58 0" stroke-width="3"/><path d="M-80 0V-70M80 0V-70M-62 -40V-72M62 -40V-72" stroke-width="3.500"/><circle cx="-69" cy="-57" r="7" stroke-width="2.500"/><circle cx="69" cy="-57" r="7" stroke-width="2.500"/></g><path d="M-112 -66L0 -80L112 -66V-59L0 -73L-112 -59Z" fill="${IR}"/><path d="M-112 -66L0 -80L112 -66V-64L0 -78L-112 -64Z" fill="${IR2}"/><path d="M-112 -76L0 -90L112 -76${rep(15, i => `M${-105 + i * 15} ${n1(-65 - 13 * (1 - Math.abs(i - 7) / 7.5))}v-10`)}" stroke="${IR}" stroke-width="1.600" fill="none"/></g>`; };
  // つりばし。a, b は とうの まんなか、t は とうの てっぺん、d は みちの たかさ、w は みずの めん、k は たるみの いちばん ひくい ところ、e は りょうはしまでの ながさ
  const susp = (a, b, t, d, w, k, e, o = {}) => { const { tw = 7, tc = ['#8fb0ab', '#c4d8d3', '#67908b'], cb = '#5f8784', n = 15, th = 5, stay, cw = 3 } = o, m = (a + b) / 2, h = (b - a) / 2, y = x => t + 2 + (k - t - 2) * (1 - ((x - m) / h) ** 2);
    const sy = q => t + 2 + (d - t - 2) * q ** 0.86; return `<path d="${rep(n, i => { const x = n1(a + (b - a) * (i + 1) / (n + 1)); return `M${x} ${n1(y(x))}V${d}`; })}${rep(5, i => { const q = (i + 1) / 6; return `M${n1(a - e * q)} ${n1(t + 2 + (d - t - 2) * q)}V${d}M${n1(b + e * q)} ${n1(t + 2 + (d - t - 2) * q)}V${d}`; })}" stroke="${cb}" stroke-width="1.100" opacity=".75"/>${stay ? `<path d="${[a, b].map(x => rep(stay, i => [-1, 1].map(g => `M${x} ${t + 3}L${n1(x + g * (i + 1) * 9)} ${d}`).join(''))).join('')}" stroke="${cb}" stroke-width="1"/>` : ''}<path d="M${a - e} ${d}L${a} ${t + 1}Q${m} ${n1(2 * k - t - 1)} ${b} ${t + 1}L${b + e} ${d}" stroke="${cb}" stroke-width="${cw}" fill="none" stroke-linejoin="round"/>${[a, b].map(x => box(n1(x - tw / 2), t, tw, w - t, tc[0]) + box(n1(x - tw / 2), t, n1(tw * 0.3), w - t, tc[1]) + box(n1(x + tw * 0.2), t, n1(tw * 0.3), w - t, tc[2]) + (stay ? box(x - tw / 2 - 1.5, t - 2, tw + 3, 4, tc[1]) : '')).join('')}${box(n1(a - e), d, n1(b - a + 2 * e), th, ST[0])}${box(n1(a - e), d, n1(b - a + 2 * e), 1.5, ST[1])}${box(n1(a - e), d + th - 1.5, n1(b - a + 2 * e), 1.5, ST[2])}`; };
  const BRK = { tw: 13, tc: ['#b89c7f', '#d8c0a4', '#8f745a'], cb: '#7a6a5c', stay: 4, th: 6 };

  // ---------- ローマの すいどうばし ----------
  {
    const cs = [47, 122, 197, 272], w = `M0 40H320V200H0Z` + cs.map(x => hole(x, 134, 28, 200)).join('') + rep(11, i => hole(17.5 + i * 28.5, 72, 9, 84));
    add('brgh-rome', '320 256', 'いしの はんえんの アーチが ならぶ、ローマの すいどうばし', `
      ${bg(256, SKY)}${cloud(60, 20, 0.6)}${cloud(250, 22, 0.7)}${hill('M0 130Q70 96 150 122T320 108V214H0Z')}
      <path d="M0 176Q90 160 170 172T320 168V214H0Z" fill="#b9c98f"/>
      <path transform="translate(6 0)" fill-rule="evenodd" d="${w}" fill="${SN[2]}"/><path fill-rule="evenodd" d="${w}" fill="${SN[0]}"/>
      <path d="${cs.map(x => vou(x, 134, 28, 10, 9)).join('')}${rep(11, i => vou(17.5 + i * 28.5, 72, 9, 5, 5))}M9.500 150v0M9.500 148h-9.500M75 148h19M150 148h19M225 148h19M300 148h20M75 162h19M150 162h19M225 162h19M300 162h20M0 162h19M75 178h19M150 178h19M225 178h19M300 178h20M0 178h19" stroke="${SN[2]}" stroke-width="1.300"/>
      ${box(0, 88, 320, 6, SN[1])}${box(0, 94, 320, 2, SN[2])}${box(0, 50, 320, 5, SN[1])}${box(0, 55, 320, 2, SN[2])}${box(0, 40, 320, 10, SN[0])}${box(0, 36, 320, 7, '#5f9cc6')}${box(0, 36, 320, 2.5, '#b7dcec')}${[72, 147, 222, 297].map(x => box(x, 132, 25, 4, SN[1])).join('')}${box(0, 132, 22, 4, SN[1])}
      <path d="M96 214Q104 196 86 186T140 176H214Q190 188 214 198T236 214Z" fill="#6a98bd"/><path d="M0 194Q50 188 92 196L98 214H0ZM320 192Q260 188 218 198L236 214H320Z" fill="#a3b878"/>${wave([[128, 190], [150, 202], [180, 194]])}
      ${shadow(47, 207, 13, 3)}${stand([47, 206], 0.95, { top: '#f1e7d3', skirt: '#f1e7d3', bottom: SK, hair: '#5a4334', armN: POINT })}${fir(284, 208, 0.9, '#5f8a5a')}
      ${cap(256, 214, 'まるい アーチを ならべた', HB, 18)}`);
  }

  // ---------- はんえんと ひらたい ----------
  {
    const CN = { robe: '#7f9fb0', obi: '#e3cf9c', hair: '#3f3a36' };
    add('brgh-flat', '320 256', 'はんえんの アーチは ひろげると たかく なる。ひらたい アーチは ひくい まま ながく またげる', `
      ${box(0, 0, 137, 214, SKY)}${box(139, 0, 181, 214, '#dcebee')}${hill('M0 136Q60 104 137 128V214H0ZM139 132Q220 106 320 128V214H139Z')}${water(178, 214)}
      ${mt('M0 168H18L26 214H0ZM137 168H120L112 214H137ZM139 168H164L172 214H139ZM320 168H298L290 214H320Z', '#a98f6b')}
      <path d="M20 178A49 49 0 0 1 118 178H112A46 46 0 0 0 26 178Z" fill="${SN[2]}"/><path d="M2 178V162Q40 118 69 116T136 162V178H118A49 49 0 0 0 20 178Z" fill="${SN[0]}"/><path d="M20 178A49 49 0 0 1 118 178" stroke="${SN[1]}" stroke-width="7" fill="none"/><path d="${vou(69, 178, 46, 7, 15)}" stroke="${SN[2]}" stroke-width="1.100"/><path d="M1 162Q40 117 69 115T137 162" stroke="${SN[1]}" stroke-width="4" fill="none"/>
      ${flatB(231, 178)}
      ${stand([69, 114], 0.8, CN)}${stand([210, 137], 0.8, { ...CN, robe: '#b9826a' })}
      ${av(69, 176, 69, 136, RED, 7)}${span(168, 294, 192)}
      ${wave([[34, 200], [86, 204], [196, 206], [250, 204]])}
      ${box(137, 0, 2.5, 214, WHITE)}${tg(69, 28, 'はんえん', null, null, 15.5)}${tg(230, 28, 'ひらたい', null, null, 15.5)}
      ${cap(256, 214, 'ひらたいと ひくくて ながい', HB, 18)}`);
  }

  // ---------- おぼうさん ----------
  {
    const W = { robe: '#c4a06c', obi: '#8a6449', hair: '#3f3a36' }, post = x => box(x - 5, 118, 10, 84, WD[0]) + box(x - 5, 118, 3, 84, WD[1]) + box(x + 2, 118, 3, 84, WD[2]);
    add('brgh-monk', '320 256', 'むかしの にほんでは、おぼうさんが はしづくりを おしえた', `
      ${bg(256, SKY)}${cloud(206, 26, 0.7)}${cloud(50, 32, 0.5)}${hill('M0 110Q60 70 130 96T320 80V214H0Z')}${water(150, 214)}${wave([[150, 178], [220, 170], [252, 194], [176, 200], [296, 180]])}
      ${mt('M0 142H128L148 214H0Z', '#a98f6b')}${mt('M0 136H126L132 150Q60 144 0 150Z', '#8fb583')}${mt('M0 146Q70 142 131 148L148 214H0Z', '#c2a87f')}
      ${[164, 218, 272].map(post).join('')}<path d="M164 164L218 140M218 164L272 140" stroke="${WD[2]}" stroke-width="4"/>
      ${box(112, 112, 176, 9, WD[0])}${box(112, 112, 176, 3, WD[1])}${rep(12, i => box(114 + i * 13, 107, 11, 6, i % 2 ? WD[1] : '#dcb88a'))}
      ${stand([176, 107], 1.35, { ...W, flip: -1, armN: [[1, -12], [8, -6], [14, -4]] })}${stand([238, 107], 1.35, { ...W, robe: '#a9785a', obi: '#e3cf9c', armN: [[1, -12], [8, -6], [14, -4]] })}
      <path d="M158 100.500H262" stroke="#dcb88a" stroke-width="7"/><path d="M158 103H262" stroke="${WD[2]}" stroke-width="2"/>
      ${shadow(58, 202, 30, 5)}${stand([58, 200], 2.35, { robe: '#d98f4e', obi: '#d98f4e', hair: '#dcb795', happy: true, armN: [[1, -13], [9, -15], [17, -20]], ex: '<path d="M-5 -14L5.600 0V6L-5.300 -7Z" fill="#7a5140"/>' })}
      ${cap(256, 214, 'おぼうさんが はしを かけた', HB, 18)}`);
  }

  // ---------- めがねばし ----------
  {
    const b = `M34 122V98Q160 54 286 98V122Z` + [106, 214].map(x => `M${x - 42} 122A42 42 0 0 1 ${x + 42} 122Z`).join(''), br = `<path transform="translate(5 0)" fill-rule="evenodd" d="${b}" fill="${SN[2]}"/><path fill-rule="evenodd" d="${b}" fill="${SN[0]}"/><path d="${[106, 214].map(x => `M${x - 42} 122A42 42 0 0 1 ${x + 42} 122`).join('')}" stroke="${SN[1]}" stroke-width="8" fill="none"/><path d="${[106, 214].map(x => vou(x, 122, 38, 8, 13)).join('')}M46 104h18M50 112h12M256 104h20M260 112h16M150 84h20M154 96h12" stroke="${SN[2]}" stroke-width="1.300"/>`;
    const wall = rep(4, j => `M0 ${104 + j * 12}H320`) ;
    add('brgh-megane', '320 256', 'いしの アーチが ふたつ。みずに うつって めがねに みえる', `
      ${bg(256, SKY)}${cloud(56, 26, 0.7)}${cloud(262, 30, 0.6)}${hill('M0 84Q90 50 170 70T320 62V130H0Z')}${tree(20, 98, 1.3)}${tree(300, 98, 1.4)}${tree(272, 92, 0.9, '#7fb08f')}
      ${box(0, 96, 320, 28, '#b3aa95')}<path d="${wall}M20 96v8M60 96v8M280 96v8M8 104v12M40 104v12M300 104v12M22 116v8M290 116v8" stroke="#978d78" stroke-width="1.300"/>${mt('M0 92H36V98H0ZM284 92H320V98H284Z', '#8fb583')}
      ${water(122, 214)}<g transform="translate(0 244) scale(1 -1)" opacity=".5">${br}</g>
      <g>${mt('M64 122A42 42 0 0 1 148 122ZM172 122A42 42 0 0 1 256 122Z', '#c8dfe0')}${br}</g>
      <path d="M34 96Q160 52 286 96" stroke="${SN[1]}" stroke-width="5" fill="none"/>${rep(8, i => { const t = (i + 0.5) / 8, x = 34 + 252 * t, y = 98 * (1 - t) ** 2 + 108 * t * (1 - t) + 98 * t * t; return box(n1(x - 2.5), n1(y - 12), 5, 12, SN[0]); })}<path d="M34 86Q160 42 286 86" stroke="${SN[1]}" stroke-width="4" fill="none"/>
      ${box(153, 118, 14, 8, SN[2])}${wave([[20, 150], [280, 156], [96, 190], [190, 194], [146, 142], [44, 200]], '#dff0f6')}
      ${cap(256, 214, 'みずに うつると めがね みたい', HB, 18)}`);
  }

  // ---------- きんたいきょう ----------
  {
    const P = [-6, 58, 126, 194, 262, 326], H = [20, 34, 34, 34, 20], arc = (i, d) => `M${P[i] + 2} ${138 + d}Q${(P[i] + P[i + 1]) / 2} ${138 - H[i] * 2 + d} ${P[i + 1] - 2} ${138 + d}`, all = d => rep(5, i => arc(i, d));
    const rl = rep(5, i => rep(7, j => { const t = (j + 0.5) / 7, x = P[i] + 2 + (P[i + 1] - P[i] - 4) * t, y = 138 - 4 * H[i] * t * (1 - t); return `M${n1(x)} ${n1(y)}v-13`; }));
    add('brgh-kintai', '320 256', 'きの アーチが 5つ つづく きんたいきょう', `
      ${bg(256, SKY)}${cloud(270, 24, 0.6)}${hill('M0 96Q50 40 120 66T230 58T320 84V170H0Z', '#8fbd9c')}${hill('M0 126Q90 96 170 112T320 104V170H0Z', '#a9cfa6')}
      ${water(150, 214)}${wave([[20, 180], [84, 176], [148, 186], [216, 178], [284, 188], [50, 202], [250, 204]])}
      ${P.slice(1, 5).map(x => mt(`M${x - 13} 136H${x + 13}L${x + 19} 172H${x - 19}Z`, SN[0]) + mt(`M${x + 4} 136H${x + 13}L${x + 19} 172H${x + 7}Z`, SN[2]) + box(x - 14, 134, 28, 5, SN[1]) + `<path d="M${x - 15} 148H${x + 5}M${x - 17} 160H${x + 6}" stroke="${SN[2]}" stroke-width="1.200"/>` + mt(`M${x - 21} 172H${x + 21}V175H${x - 21}Z`, '#cfe6ef')).join('')}
      <path d="${all(6)}" stroke="${WD[2]}" stroke-width="7" fill="none"/><path d="${all(0)}" stroke="${WD[0]}" stroke-width="7" fill="none"/><path d="${all(-3)}" stroke="${WD[1]}" stroke-width="3" fill="none"/>
      <path d="${rl}" stroke="${WD[2]}" stroke-width="1.800"/><path d="${all(-14)}" stroke="${WD[0]}" stroke-width="3" fill="none"/>
      ${rep(5, i => { const x = [27, 92, 160, 228, 293][i]; return `<circle cx="${x}" cy="${i % 4 ? 131 : 142}" r="9.500" fill="${WHITE}"/>` + T(x, (i % 4 ? 131 : 142) + 5, i + 1, 13.5, RED, 'middle', 700); })}
      ${tg(160, 30, '5つの きの アーチ', null, null, 15.5)}
      ${cap(256, 214, 'ながされても、かけなおした', HB, 18)}`);
  }

  // ---------- てつの はし ----------
  add('brgh-iron', '320 256', 'せかいで はじめての てつの はし。ほそい てつの アーチが ならぶ', `
    ${bg(256, '#e3e8d8')}${cloud(40, 28, 0.6)}${cloud(286, 34, 0.6)}${hill('M0 100Q60 40 130 74T320 52V190H0Z', '#8fb58a')}${hill('M0 130Q80 96 170 116T320 100V190H0Z', '#a9c79a')}
    ${rep(3, i => `<g transform="translate(${[14, 270, 298][i]} ${[98, 90, 96][i]})">${box(-9, -12, 18, 14, '#c98d6a') + box(3, -12, 6, 14, '#a8704f') + mt('M-12 -11L0 -22L12 -11Z', '#6f6153') + box(-6, -7, 5, 5, '#f2dfb4')}</g>`)}
    ${water(174, 214, '#6f9aa8', '#95bcc4')}${wave([[84, 200], [206, 204], [240, 192]])}
    ${mt('M0 92H54V190L66 214H0Z', '#b99a78')}${mt('M42 92H54V190L66 214H48Z', '#94785a')}${mt('M320 92H266V190L254 214H320Z', '#b99a78')}${mt('M266 92H273V190L264 214H254L266 190Z', '#d6bb99')}<path d="M0 112H42M0 130H42M0 148H42M0 166H42M0 184H42M273 112H320M273 130H320M273 148H320M273 166H320M273 184H320M20 92v20M30 112v18M14 130v18M28 148v18M296 92v20M306 112v18M290 130v18M302 148v18" stroke="#94785a" stroke-width="1.300"/>${box(0, 88, 56, 6, '#d6bb99')}${box(264, 88, 56, 6, '#d6bb99')}
    ${ironB(160, 184, 1.28)}
    <g transform="translate(160 192)"><path d="M-1.500 -44H1.500V0H-1.500Z" fill="#6b4a33"/><path d="M3 -42Q24 -28 20 -10H3Z" fill="#f6ecd6"/><path d="M-3 -38Q-16 -24 -14 -10H-3Z" fill="#e0d0b0"/><path d="M-26 -6H26L18 7H-19Z" fill="#8a5a3c"/><path d="M-26 -6H26L24 -2H-24Z" fill="#b0835a"/></g>
    ${tg(160, 28, '1779ねん', null, null, 17, RED)}
    ${cap(256, 214, 'せかいで はじめての てつの はし', HB, 18)}`);

  // ---------- てつから はがねへ ----------
  {
    const an = x => shadow(x, 86, 34, 3) + mt(`M${x - 26} 58H${x + 26}L${x + 12} 70V78H${x + 20}V86H${x - 20}V78H${x - 12}V70Z`, '#5d5148') + box(x - 26, 58, 52, 4, '#7d7065');
    add('brgh-steel', '320 256', 'ざいりょうが、もろい てつから ねばりづよい はがねに かわり、つりばしが ながく なった', `
      ${box(0, 0, 320, 92, '#e6cdb0')}${box(0, 80, 320, 14, '#b98d5f')}${an(88)}${an(232)}
      ${mt('M46 40L88 47L84 51L90 55L44 50Z', '#8a9298')}${mt('M46 40L88 47L87 49.500L45 43Z', '#b7bfc3')}${mt('M94 47L132 40L134 50L95 56L91 52Z', '#8a9298')}${mt('M94 47L132 40L132.500 43L93 49.500Z', '#b7bfc3')}<path d="M90 38l-3 -9M96 38l5 -8M84 39l-8 -6" stroke="${RED}" stroke-width="2.600" stroke-linecap="round"/>
      <path d="M188 37Q232 71 276 37" stroke="#4a7598" stroke-width="11" fill="none"/><path d="M188 34.500Q232 68.500 276 34.500" stroke="#86b0d0" stroke-width="4.500" fill="none"/>
      ${av(142, 66, 180, 66, TIP, 9)}
      ${tg(38, 16, 'もろい', null, null, 14.5, RED)}${tg(232, 16, 'ねばりづよい', null, null, 14.5, NAVY)}
      ${box(0, 94, 320, 120, '#f3dcc0')}${rep(9, i => box([0, 20, 34, 58, 250, 268, 284, 300, 312][i], 172 - [22, 30, 18, 24, 20, 32, 24, 36, 22][i], [18, 12, 22, 10, 16, 14, 14, 10, 8][i], 40, i % 2 ? '#dcc3a8' : '#d3b79a'))}${water(176, 214, '#5f93ad', '#8fb8c6')}
      ${susp(74, 246, 112, 162, 196, 156, 100, BRK)}${[74, 246].map(x => box(x - 11, 188, 22, 10, SN[0]) + box(x + 3, 188, 8, 10, SN[2])).join('')}
      ${wave([[20, 192], [110, 204], [270, 204]])}<path d="M134 194H176L170 204H140Z" fill="#c9634e"/>${box(144, 186, 20, 8, WHITE)}${box(152, 176, 5, 10, IR)}
      ${span(74, 246, 120)}${tg(160, 120, '486メートル', null, null, 15)}${box(0, 92, 320, 2.5, WHITE)}
      ${cap(256, 214, 'てつから はがねへ', HB, 18)}`);
  }

  // ---------- かぜで ねじれた はし ----------
  {
    const X = i => 86 + i * 148 / 24, ph = i => Math.sin(i / 12 * Math.PI), nY = i => n1(131 + 13 * ph(i)), fY = i => n1(121 - 13 * ph(i)), off = 0;
    const seg = rep(24, i => { const up = (nY(i) + nY(i + 1)) > (fY(i) + fY(i + 1)); return `<path d="M${n1(X(i))} ${nY(i)}L${n1(X(i + 1) + 0.4)} ${nY(i + 1)}V${fY(i + 1)}L${n1(X(i))} ${fY(i)}Z" fill="${up ? '#8a9499' : '#566269'}"/>`; });
    const ln = f => rep(25, i => `${i ? 'L' : 'M'}${n1(X(i))} ${f(i)}`), cy = x => 32 + 72 * (1 - ((x - 160) / 74) ** 2), tw = (x, y, c) => box(x - 5, 30 + y, 10, 160, c[0]) + box(x - 5, 30 + y, 3, 160, c[1]) + box(x + 2, 30 + y, 3, 160, c[2]), TC = ['#8fa09a', '#c1cdc6', '#66786f'], TB = ['#a9b7b0', '#bac6bf', '#94a49c'];
    const cab = d => `M-6 ${128 + d}Q50 ${84 + d} 86 ${32 + d}Q160 ${176 + d} 234 ${32 + d}Q270 ${84 + d} 326 ${128 + d}`;
    add('brgh-tacoma', '320 256', 'かぜで みちが ねじれるように ゆれる つりばし', `
      ${bg(256, '#c9d6da')}${cloud(150, 26, 0.8, '#e6ecec')}${cloud(296, 36, 0.8, '#e6ecec')}${hill('M0 118Q50 96 100 110T220 104T320 96V180H0Z', '#93b0a4')}${rep(9, i => fir([6, 24, 40, 58, 262, 276, 292, 306, 318][i], [131, 127, 130, 132, 132, 128, 131, 127, 131][i], 0.8, '#6f9684'))}
      ${water(158, 214, '#6b8fa3', '#8fb0bd')}${wave([[16, 184], [120, 196], [170, 186], [262, 194], [286, 178]])}
      ${tw(86, -8, TB)}${tw(234, -8, TB)}<path d="${cab(-8)}" stroke="#c9b49a" stroke-width="2.500" fill="none"/><path d="${rep(11, i => { const k = 2 + i * 2; return `M${n1(X(k))} ${n1(cy(X(k)) - 8)}V${fY(k)}`; })}" stroke="#c9b49a" stroke-width="1.200"/>
      ${mt('M0 121H86V131H0ZM234 121H320V131H234Z', '#8a9499')}${mt('M0 131H86V136H0ZM234 131H320V136H234Z', ST[2])}
      ${seg}<path d="${ln(i => n1((nY(i) + fY(i)) / 2))}" stroke="#f2dfa0" stroke-width="2" stroke-dasharray="9 6" fill="none"/><path d="M0 126H86M234 126H320" stroke="#f2dfa0" stroke-width="2" stroke-dasharray="9 6"/><path d="${ln(fY)}" stroke="#74848c" stroke-width="3" fill="none"/><path d="${ln(i => nY(i) + 2)}" stroke="#74848c" stroke-width="5" fill="none"/><path d="${ln(nY)}" stroke="#c1ccd0" stroke-width="1.500" fill="none"/>
      <path d="${rep(11, i => { const k = 2 + i * 2; return `M${n1(X(k))} ${n1(cy(X(k)))}V${nY(k)}`; })}" stroke="${WD[2]}" stroke-width="1.300"/>
      ${tw(86, 0, TC)}${tw(234, 0, TC)}<path d="${cab(0)}" stroke="#b8763f" stroke-width="4" fill="none"/>${[86, 234].map(x => box(x - 14, 184, 28, 12, SN[0]) + box(x + 4, 184, 10, 12, SN[2])).join('')}
      <path transform="translate(0 2)" d="M10 60h34q11 -1 9 -10t-12 -4M10 72h50M10 84h40q11 1 9 10t-12 4" stroke="${WHITE}" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      
      ${tg(34, 22, 'かぜ', null, null, 15, NAVY)}${tg(279, 72, 'ぐらぐら', null, null, 15, RED)}
      ${cap(256, 214, 'かぜで ねじれて おちた', HB, 18)}`);
  }

  // ---------- あかしかいきょうおおはし ----------
  add('brgh-akashi', '320 256', 'うみを こえる あかしかいきょうおおはし。とうの あいだは 1991メートル。ちいさな もけいで かぜの じっけん', `
    ${box(0, 0, 320, 122, SKY)}${cloud(34, 22, 0.55)}${cloud(284, 20, 0.55)}${hill('M0 84Q30 66 70 86V100H0ZM320 78Q280 62 236 88V100H320Z', '#a9c9b8')}${water(90, 122, '#4f7fa8', '#7fb0cd')}${mt('M0 82H16L24 98H0ZM320 82H304L296 98H320Z', '#8fb583')}
    ${susp(80, 240, 40, 78, 96, 73, 77, { tw: 6, n: 19, th: 4, cw: 2.6 })}${box(0, 74, 9, 20, CC[0])}${box(311, 74, 9, 20, CC[0])}${[80, 240].map(x => box(x - 8, 93, 16, 6, CC[1])).join('')}<path d="M150 104H174L170 110H154Z" fill="#c9634e"/>${box(156, 99, 10, 5, WHITE)}${wave([[30, 110], [106, 112], [206, 108], [268, 114]])}
    ${span(80, 240, 24)}${tg(160, 24, '1991メートル', null, null, 15.5)}
    ${box(0, 122, 320, 92, '#e6e3d6')}${box(0, 200, 320, 14, '#b9b3a2')}${box(8, 132, 226, 66, '#5f7480')}${box(12, 136, 218, 58, '#d3e4e8')}${box(12, 182, 218, 12, '#b3c8ce')}
    <circle cx="34" cy="160" r="20" fill="#4a565d"/>${rep(4, i => `<path transform="rotate(${i * 90 + 20} 34 160)" d="M34 160Q46 154 44 143Q34 141 34 160Z" fill="#c1ccd0"/>`)}<circle cx="34" cy="160" r="4" fill="#e5b844"/>
    <path d="M60 146h22q8 0 7 -6M60 158h30M60 170h22q8 0 7 6" stroke="${WHITE}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    ${susp(130, 194, 146, 170, 184, 166, 28, { tw: 5, n: 7, th: 4, cw: 2 })}
    ${shadow(278, 208, 17, 3)}${stand([278, 207], 1.05, { top: WHITE, coat: WHITE, bottom: PT, hair: '#3f3a36', flip: -1, happy: true, armN: [[1, -13], [8, -10], [15, -12]] })}
    ${tg(276, 135, 'もけい', 196, 152, 13.5)}${box(0, 121, 320, 2.5, WHITE)}
    ${cap(256, 214, 'もけいに かぜを あてて ためした', HB, 17.5)}`);

  // ---------- あかしと トルコ ----------
  {
    // 1メートル = 0.118
    const k = 0.118, a = 40, e1 = n1(a + 1991 * k), e2 = n1(a + 2023 * k), R2 = { tw: 7, tc: ['#c9634e', '#e08a76', '#a03f30'], cb: '#a8574a', n: 17, cw: 2.6 };
    add('brgh-turkey', '320 262', 'あかしかいきょうおおはしと トルコの はしの、とうの あいだの ながさ くらべ', `
      ${box(0, 0, 320, 109, SKY)}${hill('M0 66Q60 48 130 62T320 54V90H0Z')}${water(76, 109, '#4f7fa8', '#7fb0cd')}${susp(a, e1, 30, 66, 82, 60, 100, { tw: 7, n: 17, cw: 2.6 })}
      ${box(a, 89, n1(e1 - a), 13, '#8fc0dc')}${box(a, 98, n1(e1 - a), 4, '#6fa6c8')}${B(n1((a + e1) / 2), 101, '1991メートル', INK, 13.5)}
      <g transform="translate(0 110)">${box(0, 0, 320, 110, '#f5e2c8')}${hill('M0 70Q80 50 160 62T320 56V90H0Z', '#c9c39a')}${water(76, 110, '#4f8a9c', '#7fb6bf')}${susp(a, e2, 30, 66, 82, 60, 100, R2)}
      ${box(a, 89, n1(e2 - a), 13, '#e9a594')}${box(a, 98, n1(e2 - a), 4, '#d98472')}${B(n1((a + e1) / 2), 101, '2023メートル', INK, 13.5)}${box(e1, 87, n1(e2 - e1), 17, RED)}</g>
      <path d="M${a} 84V214M${e1} 84V214" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 4"/>${box(0, 108.5, 320, 2.5, WHITE)}
      ${tg(156, 18, 'あかし（1998ねん）', null, null, 14.5)}${tg(156, 128, 'トルコ（2022ねん）', null, null, 14.5)}
      ${cap(262, 220, '32メートルだけ ながい', HB, 18)}`);
  }

  // ---------- ねんぴょう ----------
  {
    const cell = (i, sky, art, y, s, x2 = '') => `<g transform="translate(${i % 2 * 161} ${Math.floor(i / 2) * 110})"><clipPath id="brgh-table-${i}"><path d="M0 0H159V108H0Z"/></clipPath><g clip-path="url(#brgh-table-${i})">${box(0, 0, 159, 108, sky)}<path d="M0 66Q40 46 80 58T159 52V108H0Z" fill="#a9c9b8"/><path d="M0 84H159V108H0Z" fill="#6a98bd"/><path d="M0 84H159V88H0Z" fill="#8dbbd3"/>${art}</g>${tg(y.length > 6 ? 54 : 44, 17, y, null, null, 14, RED)}${tg(x2 ? 122 : 126, 17, s, null, null, 13.5)}${x2}</g>`;
    add('brgh-table', '320 262', 'ねんぴょう。600ねんごろ いし、1779ねん てつ、1883ねん はがね、1998ねん 1991メートル', `
      ${bg(262, WHITE)}
      ${cell(0, SKY, mt('M0 70H12L18 108H0ZM159 70H147L141 108H159Z', '#a98f6b') + flatB(79, 88, 0.86), '600ねんごろ', 'いし')}
      ${cell(1, '#e3e8d8', mt('M0 52H24V108H0ZM159 52H135V108H159Z', '#b99a78') + ironB(79, 92, 0.66), '1779ねん', 'てつ')}
      ${cell(2, '#f3dcc0', susp(36, 123, 42, 74, 92, 69, 52, { ...BRK, tw: 9, n: 9, th: 5, cw: 2.4 }), '1883ねん', 'はがね')}
      ${cell(3, '#dcebee', susp(34, 125, 44, 74, 90, 70, 44, { tw: 6, n: 11, th: 4, cw: 2.4 }) + `<path d="M34 94H125M34 90v8M125 90v8" stroke="${WHITE}" stroke-width="2"/>`, '1998ねん', 'つりばし', tg(79, 96, '1991メートル', null, null, 12))}
      ${next(157, 54, TIP)}${next(157, 164, TIP)}${av(177, 98, 149, 113, TIP, 6)}
      ${cap(262, 219, 'ざいりょうが かわって ながく なった', HB, 16)}`);
  }

  // ---------- なにで できて いる ----------
  {
    const c = (i, art, l) => `<g transform="translate(${118 + i % 2 * 100} ${14 + Math.floor(i / 2) * 98})"><rect width="94" height="90" rx="9" fill="${WHITE}"/><g transform="translate(5 5)">${box(0, 0, 84, 54, SKY)}${box(0, 40, 84, 14, '#6a98bd')}${art}</g>${T(47, 79, l, l.length > 4 ? 13 : 14.5, INK, 'middle', 700)}</g>`;
    add('brgh-look', '320 256', 'こどもが、はしは いしかな、きかな、てつかなと かんがえて いる', `
      ${bg(256, '#dcebee')}${hill('M0 104Q50 78 120 96T320 84V214H0Z')}${mt('M0 128Q60 122 120 130T320 126V214H0Z', '#8fbd8f')}${mt('M0 190Q100 180 320 190V214H0Z', '#d8c79c')}
      ${shadow(56, 206, 28, 4)}${stand([56, 204], 2.25, { ...BOY, happy: true, head: -8, armN: [[1, -13], [7, -8], [9, -17]] })}
      <circle cx="86" cy="50" r="19" fill="${TIP}"/>${B(86, 60, '？', WHITE, 27)}
      ${c(0, `<path fill-rule="evenodd" d="M0 24Q42 2 84 24V46H0Z${hole(42, 40, 20, 46)}" fill="${SN[0]}"/><path d="M22 46V40A20 20 0 0 1 62 40V46" stroke="${SN[1]}" stroke-width="6" fill="none"/><path d="${vou(42, 40, 18, 6, 9)}M4 32h14M4 40h14M66 32h14M66 40h14" stroke="${SN[2]}" stroke-width="1.200"/>`, 'いし')}
      ${c(1, box(16, 26, 8, 24, WD[0]) + box(60, 26, 8, 24, WD[0]) + box(21, 26, 3, 24, WD[2]) + box(65, 26, 3, 24, WD[2]) + box(0, 24, 84, 8, WD[0]) + box(0, 24, 84, 3, WD[1]) + `<path d="M0 12H84M6 10V26M30 10V26M54 10V26M78 10V26" stroke="${WD[2]}" stroke-width="3.500"/><path d="M8 29h12M34 29h16M62 29h10" stroke="${WD[2]}" stroke-width="1"/>`, 'き')}
      ${c(2, pier(42, 28, 50, 13) + box(0, 16, 84, 13, '#c6c8c2') + box(0, 16, 84, 4, '#e3e4df') + box(0, 26, 84, 3, '#9fa29c') + `<path d="M8 23h2M24 22h2M36 24h2M56 22h2M72 24h2" stroke="#9fa29c" stroke-width="2"/>`, 'コンクリート')}
      ${c(3, `<path d="M4 30L18 8L32 30L46 8L60 30L74 8L82 24M18 8H74" stroke="${IR}" stroke-width="4" fill="none" stroke-linejoin="round"/>` + box(0, 28, 84, 7, IR) + box(0, 28, 84, 2, IR2) + `<path d="M4 31.500h0M18 31.500h0M32 31.500h0M46 31.500h0M60 31.500h0M74 31.500h0" stroke="${ST[1]}" stroke-width="2.600" stroke-linecap="round"/>`, 'てつ')}
      ${cap(256, 214, 'なにで できて いるかな', HB, 18)}`);
  }

  // ===== はしの ことば =====
  const chops = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-46 -5L46 -2.500V-.5L-46 0ZM-46 5L46 3V5L-46 10Z" fill="#c9634e"/><path d="M-46 -5L46 -2.500V-1.500L-46 -3ZM-46 5L46 3V4L-46 7Z" fill="#e08a76"/><path d="M-46 -5L-30 -4.500V-.3L-46 0ZM-46 5L-30 4.600V9.200L-46 10Z" fill="#8e3b30"/></g>`;
  // きの たいこばし。(x, y) は りょうはしの まんなか
  const woodB = (x, y, L, h, c = ['#c9634e', '#a84c39']) => { const f = t => [n1(x - L / 2 + L * t), n1(y - 4 * h * t * (1 - t))]; const arc = d => `M${x - L / 2} ${y + d}Q${x} ${y - 2 * h + d} ${x + L / 2} ${y + d}`, k = Math.max(5, Math.round(L / 26)); return `<path d="${arc(5)}" stroke="${WD[2]}" stroke-width="9" fill="none"/><path d="${arc(0)}" stroke="${WD[0]}" stroke-width="7" fill="none"/><path d="${arc(-2.5)}" stroke="${WD[1]}" stroke-width="2.500" fill="none"/><path d="${rep(k, i => { const [a, b] = f((i + 0.5) / k); return `M${a} ${b - 3}v-17`; })}" stroke="${c[1]}" stroke-width="3.500"/><path d="${arc(-19)}" stroke="${c[0]}" stroke-width="4.500" fill="none"/>`; };
  const bub = (x, y, w, h, px, py) => `<path d="M${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${y + h - 12}Q${x + w} ${y + h} ${x + w - 12} ${y + h}H${x + 12}Q${x} ${y + h} ${x} ${y + h - 12}V${y + 12}Q${x} ${y} ${x + 12} ${y}Z" fill="${WHITE}"/><path d="M${px[0]} ${py[0]}L${px[1]} ${py[1]}L${px[2]} ${py[2]}Z" fill="${WHITE}"/>`;

  // ---------- こっちと あっち ----------
  add('brgw-hashi', '320 256', 'こっちの はしと あっちの はしを はしが つなぐ', `
    ${bg(256, SKY)}${cloud(118, 76, 0.5)}${cloud(212, 88, 0.6)}${hill('M0 140Q70 104 160 122T320 114V214H0Z')}${water(168, 214)}${wave([[116, 192], [160, 202], [190, 186]])}
    ${mt('M0 150H72L92 214H0ZM320 150H248L228 214H320Z', '#a98f6b')}${mt('M60 150H72L92 214H80ZM248 150H260L240 214H228Z', '#8f7654')}${mt('M0 142H76L79 154Q40 162 0 156ZM320 142H244L241 154Q280 162 320 156Z', '#8fb583')}
    ${box(62, 137, 196, 11, WD[0])}${box(62, 137, 196, 3, WD[1])}${box(62, 145, 196, 3, WD[2])}<path d="M62 122H258${rep(8, i => `M${70 + i * 25.7} 121V138`)}" stroke="${WD[2]}" stroke-width="4"/><path d="M62 121H258" stroke="${WD[0]}" stroke-width="3"/>
    ${stand([28, 146], 1.35, { ...KID, happy: true, armN: [[1, -13], [9, -15], [15, -22]] })}${stand([292, 146], 1.35, { ...BOY, flip: -1, happy: true, armN: [[1, -13], [9, -15], [15, -22]] })}
    <circle cx="68" cy="143" r="9" fill="${RED}" stroke="${WHITE}" stroke-width="2.500"/><circle cx="252" cy="143" r="9" fill="${RED}" stroke="${WHITE}" stroke-width="2.500"/>
    ${av(106, 40, 214, 40, TIP, 10)}
    ${tg(56, 40, 'こっち', null, null, 17)}${tg(264, 40, 'あっち', null, null, 17)}
    ${cap(256, 214, 'こっちと あっちを つなぐ', WB, 18)}`);

  // ---------- はしご ----------
  {
    const l = y => 152 + (196 - y) * 0.3, rungs = [178, 154, 130, 106, 82, 58];
    add('brgw-hashigo', '320 256', 'したと うえを つなぐ はしご。よこの きを わたして ある', `
      ${bg(256, SKY)}${cloud(116, 40, 0.6)}${hill('M0 152Q70 120 170 140V214H0Z')}${box(0, 178, 320, 36, '#9cc39a')}${mt('M0 192Q120 180 320 194V214H0Z', '#d8c79c')}
      ${box(188, 66, 132, 126, '#d9b48a')}<path d="${rep(5, i => `M188 ${84 + i * 22}H320`)}" stroke="#c19a6e" stroke-width="2"/>${box(188, 66, 132, 8, '#b98d5f')}${box(258, 118, 46, 74, '#875d3c')}${box(262, 122, 38, 70, '#a8764a')}<path d="M281 122V192" stroke="#875d3c" stroke-width="2"/>
      ${mt('M176 70L206 26H320V70Z', '#6f8fa8')}${mt('M176 70L179 65H320V70Z', '#547389')}<path d="M196 41H320M186 55H320" stroke="#547389" stroke-width="1.500"/>
      <path d="M190 197L236 44" stroke="${WD[2]}" stroke-width="0"/>
      ${rungs.map(y => `<path d="M${n1(l(y))} ${y}H${n1(l(y) + 36)}" stroke="${TIP}" stroke-width="6" stroke-linecap="round"/><path d="M${n1(l(y))} ${y - 1.5}H${n1(l(y) + 36)}" stroke="#f3a66e" stroke-width="1.800"/>`).join('')}
      ${[0, 36].map(d => `<path d="M${n1(l(200) + d)} 200L${n1(l(36) + d)} 36" stroke="${WD[0]}" stroke-width="8" stroke-linecap="round"/><path d="M${n1(l(200) + d + 2)} 200L${n1(l(36) + d + 2)} 36" stroke="${WD[2]}" stroke-width="3" stroke-linecap="round"/>`).join('')}
      ${shadow(100, 204, 20, 4)}${stand([100, 203], 1.55, { ...KID, head: -12, happy: true, armN: POINT })}
      ${av(42, 160, 42, 66, TIP, 10)}
      ${tg(42, 46, 'うえ', null, null, 16)}${tg(42, 184, 'した', null, null, 16)}${tg(264, 96, 'よこの き', 203, 106, 14.5)}
      ${cap(256, 214, 'したと うえを つなぐ', WB, 18)}`);
  }

  // ---------- むかしの ろうか ----------
  {
    const hut = f => `<g transform="translate(${f < 0 ? 320 : 0} 0) scale(${f} 1)">${box(0, 86, 88, 78, '#f1e7d0')}${box(0, 86, 88, 9, WD[2])}${[6, 42, 80].map(x => box(x, 86, 6, 86, WD[0]) + box(x + 4, 86, 2, 86, WD[2])).join('')}${box(48, 95, 32, 40, '#8fae86')}<path d="M48 103H80M48 111H80M48 119H80M48 127H80" stroke="#a9c49e" stroke-width="2"/>${box(48, 95, 32, 3, '#c9634e')}${box(0, 158, 100, 8, WD[0])}${box(0, 158, 100, 2.5, WD[1])}${[10, 48, 90].map(x => box(x, 166, 6, 20, WD[2])).join('')}<path d="M0 34H38Q62 72 106 84V91H0Z" fill="#7a5a44"/><path d="M0 34H38L42 40H0Z" fill="#a07c60"/><path d="M106 84V91H0V86H106Z" fill="#5f4433"/><path d="M12 42Q22 70 34 86M30 42Q44 68 66 86" stroke="#6a4c39" stroke-width="2" fill="none"/></g>`;
    add('brgw-old', '320 256', 'むかしは、たてものを つなぐ ろうかも はしと いった', `
      ${bg(256, '#dce9dc')}${hill('M0 70Q80 40 160 60T320 52V214H0Z', '#b4cfb4')}
      ${box(0, 176, 320, 38, '#e3d9bd')}<path d="M96 214Q86 192 122 190H206Q240 194 226 214Z" fill="#6a98bd"/><path d="M96 200Q100 190 122 190H206Q222 191 227 198Q214 194 200 194H124Q104 194 96 200Z" fill="#8dbbd3"/>${wave([[130, 204], [180, 206]])}
      <path d="M92 92H228V100H92Z" fill="#7a5a44"/><path d="M98 80H222L230 95H90Z" fill="#8d6a51"/><path d="M98 80H222L223 83H97Z" fill="#a07c60"/>${[112, 160, 208].map(x => box(x - 2.5, 98, 5, 92, WD[0]) + box(x + 0.5, 98, 2, 92, WD[2])).join('')}
      ${stand([140, 158], 1.12, { robe: '#d98472', obi: '#d98472', hair: '#3a332e', armN: [[1, -12], [6, -9], [10, -10]], ex: '<path d="M-6 17L-5.500 -12Q-9 0 -16 17Z" fill="#7fa08a"/><path d="M-6.500 -26Q-11 -10 -9 8L-4 7Q-6 -8 -3 -18Z" fill="#3a332e"/>' })}
      ${box(92, 158, 136, 9, WD[0])}${box(92, 158, 136, 3, '#dcb88a')}${box(92, 164, 136, 3, WD[2])}<path d="M92 146H228M112 144V160M160 144V160M208 144V160" stroke="#c9634e" stroke-width="3.500"/>
      ${hut(1)}${hut(-1)}
      ${tg(160, 36, 'これも「はし」', 184, 161, 15.5)}
      ${cap(256, 214, 'つなぐ ろうかも「はし」', WB, 18)}`);
  }

  // ---------- こえの たかさ ----------
  {
    const ball = (x, y, s, hi) => `<circle cx="${x}" cy="${y}" r="20" fill="${hi ? TIP : NAVY}" stroke="${WHITE}" stroke-width="3"/>${B(x, y + 8.5, s, WHITE, 23)}`;
    const pan = (x, h, art) => `<path d="M${x} 126H${x + 159}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/><path d="M${x} 66H${x + 159}" stroke="${WHITE}" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/><path d="M${x + 48} ${h ? 66 : 112}L${x + 111} ${h ? 112 : 66}" stroke="${RED}" stroke-width="6"/>${ball(x + 48, h ? 66 : 112, 'は', h)}${ball(x + 111, h ? 112 : 66, 'し', !h)}${art}`;
    add('brgw-accent', '320 256', 'わたる はしは ひくい から たかい、たべる はしは たかい から ひくい', `
      ${box(0, 0, 159, 214, '#b9d8e2')}${box(161, 0, 159, 214, '#f0d3b4')}
      ${mt('M0 150Q40 134 80 144T159 138V214H0Z', '#a9c9b8')}${box(0, 186, 159, 28, '#6a98bd')}${box(0, 186, 159, 4, '#8dbbd3')}${mt('M0 176H26L38 214H0ZM159 176H133L121 214H159Z', '#a98f6b')}${mt('M0 172H26L30 182H0ZM159 172H133L129 182H159Z', '#8fb583')}${woodB(79.5, 178, 118, 13)}${wave([[60, 202], [88, 206]])}
      ${box(161, 168, 159, 46, '#b98d5f')}${box(161, 168, 159, 4, '#cfa577')}${shadow(206, 202, 28, 4)}<path d="M178 170H234Q232 198 214 200H198Q180 198 178 170Z" fill="#6a98bd"/><path d="M216 170H234Q232 198 214 200H206Q216 190 216 170Z" fill="#4f7fa8"/><path d="M181 170Q184 150 206 149Q228 150 231 170Z" fill="${WHITE}"/><path d="M190 162q4 -4 7 0M204 157q4 -4 7 0M214 164q4 -4 7 0" stroke="#dcd4c0" stroke-width="1.800" fill="none"/>${chops(274, 188, -14, 0.8)}
      <g>${pan(0, 0, '')}${pan(161, 1, '')}</g>${box(159, 0, 2.5, 214, WHITE)}
      ${tg(80, 24, 'わたる はし', null, null, 15.5)}${tg(241, 24, 'たべる はし', null, null, 15.5)}
      ${cap(256, 214, 'こえの たかさが ちがう', WB, 18)}`);
  }

  // ---------- きょうりょう ----------
  add('brgw-ryo', '320 256', 'はしの かたい いいかたは きょうりょう', `
    ${bg(256, SKY)}${hill('M0 140Q80 112 170 130T320 120V214H0Z')}${water(158, 214)}${wave([[140, 178], [180, 172], [150, 160]])}
    ${pier(112, 98, 184, 20)}${pier(214, 98, 184, 20)}${rail(80, 10, 0, 320, 18)}${deck(80, 18)}${car(160, 81, 0.62, ...RC, -1)}
    ${mt('M0 186Q80 176 160 184T320 180V214H0Z', '#8fbd8f')}${mt('M0 196Q100 188 320 194V214H0Z', '#d8c79c')}
    ${shadow(58, 208, 22, 4)}${stand([58, 207], 1.6, { ...KID, happy: true, head: -10, armN: POINT })}
    ${shadow(262, 208, 24, 4)}${stand([262, 207], 1.95, { top: '#6a98bd', bottom: '#4a5a6b', hair: '#3f3a36', flip: -1, hat: 1, hc: WHITE, har: 1, happy: true, armN: [[1, -13], [7, -16], [12, -21]] })}
    ${bub(16, 14, 84, 42, [48, 68, 58], [54, 54, 122])}${bub(152, 14, 158, 42, [246, 266, 260], [54, 54, 114])}
    ${B(58, 43, 'はし', INK, 22)}${B(231, 42, 'きょうりょう', INK, 21)}<circle cx="126" cy="35" r="15" fill="${TIP}"/><path d="M119 31H133M119 39H133" stroke="${WHITE}" stroke-width="3.500" stroke-linecap="round"/>
    ${cap(256, 214, 'おなじ ものの かたい いいかた', WB, 18)}`);

  // ---------- えいごの ブリッジ ----------
  add('brgw-bridge', '320 256', 'えいごの ブリッジは、わたした ふとい きの なかま', `
    ${bg(256, '#dfe8d8')}${cloud(280, 74, 0.6)}${hill('M0 116Q70 84 160 104T320 92V214H0Z', '#b4cfae')}
    <g transform="translate(46 122)">${shadow(6, 6, 38, 4)}${box(-26, -26, 58, 32, '#e6d6b8')}${box(18, -26, 14, 32, '#cdb893')}<path d="M-26 -10H32M-6 -26V6M14 -26V6" stroke="${WD[2]}" stroke-width="2.500"/>${box(0, -16, 10, 22, WD[2])}<path d="M-36 -22Q-24 -34 -14 -52H20Q30 -34 42 -22Z" fill="#c9a45c"/><path d="M-36 -22Q3 -16 42 -22L38 -27Q3 -21 -32 -27Z" fill="#a8843f"/></g>${tree(270, 128, 1.5)}${tree(304, 132, 1.2, '#7fae74')}
    ${mt('M0 126Q80 120 320 128V214H0Z', '#9cc39a')}${mt('M92 128Q80 170 66 214H254Q240 170 228 130Z', '#8f7654')}${mt('M106 130Q96 170 88 214H232Q224 170 214 131Z', '#6a98bd')}${wave([[128, 178], [170, 186], [140, 202], [186, 204]])}
    ${mt('M44 138Q160 132 274 138V166Q160 172 44 166Z', WD[0])}${mt('M44 138Q160 132 274 138V145Q160 139 44 145Z', WD[1])}${mt('M44 157Q160 163 274 157V166Q160 172 44 166Z', WD[2])}<path d="M84 150h22M130 154h34M186 149h26M222 155h18" stroke="${WD[2]}" stroke-width="2" stroke-linecap="round"/><ellipse cx="274" cy="152" rx="9" ry="14" fill="#ecd2a4"/><ellipse cx="274" cy="152" rx="5.500" ry="9" fill="none" stroke="${WD[0]}" stroke-width="1.600"/><ellipse cx="274" cy="152" rx="2" ry="4" fill="none" stroke="${WD[0]}" stroke-width="1.400"/>
    ${stand([150, 138], 1.3, { top: '#7fa08a', bottom: '#8a6449', hair: '#8a5a3c', happy: true, ex: '<path d="M-5.500 2H6L7.500 8H-7Z" fill="#7fa08a"/><path d="M-5.200 -2H5.700V1H-5.200Z" fill="#6b4a33"/>', armN: [[1, -13], [8, -14], [14, -16]] })}
    ${tg(160, 28, 'ブリッジ ＝ わたした き', null, null, 16)}
    ${cap(256, 214, 'えいごは「わたした き」から', WB, 18)}`);

  // ---------- いろいろな ブリッジ ----------
  add('brgw-many', '320 256', 'めがねの まんなか、バイオリンの こま、ふねの たかい ばしょも ブリッジ', `
    ${box(0, 0, 106, 214, '#e8dccb')}${box(108, 0, 104, 214, '#d9e2d2')}${box(214, 0, 106, 214, SKY)}
    ${box(0, 150, 106, 64, '#b98d5f')}${box(0, 150, 106, 4, '#cfa577')}
    <g transform="translate(53 0)"><path d="M-34 178V92Q-36 46 0 44Q36 46 34 92V178Q0 164 -34 178Z" fill="${SK}"/><path d="M-37 96Q-44 40 0 36Q44 40 37 96Q34 74 24 66Q0 72 -24 66Q-34 74 -37 96Z" fill="#5a4334"/><path d="M-34 178V130Q-28 162 0 164Q28 162 34 130V214H-34Z" fill="#e8dccb"/><path d="M-12 156H12V176H-12Z" fill="#e3b892"/><path d="M-50 214Q-48 176 -14 172Q0 182 14 172Q48 176 50 214Z" fill="#6a98bd"/><circle cx="-24" cy="126" r="5" fill="#e3aab2"/><circle cx="24" cy="126" r="5" fill="#e3aab2"/><path d="M-8 136Q0 144 8 136" stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-1 112Q5 122 -2 123" stroke="#d8a47e" stroke-width="2" fill="none"/>
    <circle cx="-17" cy="103" r="13" fill="#dcebee" opacity=".7"/><circle cx="17" cy="103" r="13" fill="#dcebee" opacity=".7"/><circle cx="-16" cy="104" r="2.600" fill="${INK}"/><circle cx="16" cy="104" r="2.600" fill="${INK}"/><circle cx="-17" cy="103" r="13" fill="none" stroke="${IR}" stroke-width="3.500"/><circle cx="17" cy="103" r="13" fill="none" stroke="${IR}" stroke-width="3.500"/><path d="M-30 101L-36 98M30 101L36 98" stroke="${IR}" stroke-width="3"/><path d="M-5.500 99Q0 91 5.500 99" stroke="${RED}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(160 0)">${shadow(3, 196, 30, 4)}<path d="M0 96Q24 88 28 110Q29 122 22 126Q10 138 24 150Q36 154 33 174Q28 196 0 196Q-28 196 -33 174Q-36 156 -24 150Q-10 138 -22 126Q-29 122 -28 110Q-24 88 0 96Z" fill="#dda866"/><path d="M0 96Q24 88 28 110Q29 122 22 126Q10 138 24 150Q36 154 33 174Q28 196 0 196Q24 186 24 170Q24 156 14 148Q6 138 14 128Q20 122 20 112Q18 98 0 96Z" fill="#ba7f43"/><path d="M-4 42H4L5.500 138H-5.500Z" fill="#3d3530"/><path d="M-4.500 42Q-7 30 0 28Q7 30 4.500 42Z" fill="#ba7f43"/><path d="M-9 35H9M-8 40H8" stroke="#3d3530" stroke-width="3" stroke-linecap="round"/><path d="M-5 176H5L3 192H-3Z" fill="#3d3530"/><path d="M-3 40L-4 178M-1 40L-1.300 178M1 40L1.300 178M3 40L4 178" stroke="#f1efe6" stroke-width=".9"/><path d="M-20 154q-4 8 1 14q3 5 -1 9M20 154q4 8 -1 14q-3 5 1 9" stroke="#3d3530" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-13 163L-11 151Q0 145 11 151L13 163H7Q0 155 -7 163Z" fill="${RED}"/></g>
    <g transform="translate(267 0)">${box(-53, 168, 106, 46, '#4f7fa8')}${box(-53, 168, 106, 5, '#7fb0cd')}<path d="M-46 144H50L38 182H-34Z" fill="#6f8896"/><path d="M-46 144H50L48 151H-44Z" fill="#8fa8b4"/><path d="M-36.500 174H40.500L38 182H-34Z" fill="#36506b"/>${box(-28, 120, 58, 24, '#eef1f2')}${box(18, 120, 12, 24, '#c9d2d6')}<path d="M-20 132h34" stroke="#5d7f93" stroke-width="5" stroke-dasharray="5 5"/>${box(8, 78, 14, 22, '#e5b844')}${box(8, 78, 14, 6, IR)}${box(-24, 98, 44, 22, RED)}${box(-27, 95, 50, 5, '#a94f3d')}${rep(4, i => box(-20 + i * 10, 103, 8, 9, '#dcebee'))}<path d="M-10 95V74M-16 80H-4" stroke="${IR}" stroke-width="2.500"/></g>${wave([[224, 194], [262, 202], [294, 192]])}${cloud(240, 58, 0.5)}
    ${box(106, 0, 2.5, 214, WHITE)}${box(212, 0, 2.5, 214, WHITE)}
    ${tg(53, 20, 'めがね', null, null, 14.5)}${tg(160, 16, 'バイオリン', null, null, 14.5)}${tg(267, 20, 'ふね', null, null, 14.5)}
    ${cap(256, 214, 'あかい ところが「ブリッジ」', WB, 18)}`);

  // ---------- トランプの ブリッジ ----------
  {
    const ht = 'M0 9C-13 -1 -8 -11 0 -4C8 -11 13 -1 0 9Z', cd = (r, x) => `<g transform="translate(76 198) rotate(${r})"><rect x="-26" y="-112" width="58" height="84" rx="6" fill="#2a2924" opacity=".16"/><rect x="-29" y="-114" width="58" height="84" rx="6" fill="${WHITE}" stroke="#c3cdc6" stroke-width="1.500"/><path transform="translate(-20 -103) scale(.6)" d="${ht}" fill="${RED}"/><path transform="translate(20 -41) rotate(180) scale(.6)" d="${ht}" fill="${RED}"/><path transform="translate(0 -72) scale(${x})" d="${ht}" fill="${RED}"/></g>`;
    add('brgw-card', '320 256', 'トランプの ブリッジは、はしとは べつの ことば', `
      ${box(0, 0, 160, 214, '#5f9f7f')}<path d="M0 0H160V12H0Z" fill="#46806a"/><ellipse cx="76" cy="124" rx="76" ry="70" fill="#74b092" opacity=".6"/>
      <path d="M58 214V190Q58 172 76 172Q96 172 98 190V214Z" fill="${SK}"/>${cd(-26, 1.5)}${cd(0, 1.5)}${cd(26, 1.5)}<path d="M52 176Q58 168 66 172L88 182Q92 190 84 192L66 190Z" fill="#ecc09c"/><path d="M52 214H102V200H54Z" fill="#6a98bd"/>
      ${box(160, 0, 160, 214, '#cfe5ec')}${cloud(276, 40, 0.6)}${mt('M160 124Q200 100 246 116T320 108V214H160Z', '#a9c9b8')}${box(160, 166, 160, 48, '#6a98bd')}${box(160, 166, 160, 5, '#8dbbd3')}${mt('M160 152H190L206 214H160ZM320 152H296L282 214H320Z', '#a98f6b')}${mt('M160 146H190L195 160H160ZM320 146H296L292 160H320Z', '#8fb583')}
      ${woodB(243, 154, 118, 22)}${stand([243, 134], 0.95, { ...KID, happy: true })}${wave([[222, 186], [252, 196]])}
      ${box(159, 0, 2.5, 214, WHITE)}<circle cx="160" cy="106" r="19" fill="${WHITE}"/><path d="M150 101H170M150 111H170M165 94L155 118" stroke="${RED}" stroke-width="3.600" stroke-linecap="round"/>
      ${tg(76, 34, 'トランプ', null, null, 15)}${tg(243, 72, 'はし', null, null, 15)}
      ${cap(256, 214, 'なまえは おなじ、もとは べつ', WB, 18)}`);
  }

  // ---------- いって みよう ----------
  add('brgw-look', '320 256', 'こどもが はしを わたる、はしを もつ と いって くらべて いる', `
    ${bg(256, '#f3e6d6')}<path d="M0 0H320V6H0Z" fill="#e2cfb1"/>${box(0, 176, 320, 38, '#d8bd97')}${box(0, 172, 320, 5, WHITE)}
    ${shadow(54, 206, 28, 4)}${stand([54, 204], 2.4, { ...KID, happy: true, armN: [[1, -13], [6, -9], [9, -14]] })}
    ${bub(112, 12, 198, 90, [114, 114, 84], [66, 86, 100])}${bub(112, 114, 198, 88, [114, 114, 86], [130, 150, 120])}
    <clipPath id="brgw-look-c"><rect x="120" y="42" width="182" height="52" rx="8"/></clipPath><g clip-path="url(#brgw-look-c)">${box(120, 42, 182, 54, SKY)}${box(120, 80, 182, 16, '#6a98bd')}${mt('M120 76H156L162 96H120ZM302 76H266L260 96H302Z', '#8fb583')}${woodB(211, 80, 118, 9)}${stand([211, 72], 0.5, { ...BOY, happy: true })}</g>
    <path d="M132 190H188Q186 166 160 164Q134 166 132 190Z" fill="${WHITE}"/><path d="M128 176H192Q190 198 172 199H148Q130 198 128 176Z" fill="#6a98bd"/><path d="M172 176H192Q190 198 172 199H160Q172 192 172 176Z" fill="#4f7fa8"/><path d="M134 176Q138 160 160 158Q182 160 186 176Z" fill="${WHITE}" stroke="#e6dcc8" stroke-width="1.500"/>
    <path d="M208 180L286 150M206 188L286 160" stroke="#c9634e" stroke-width="4.500" stroke-linecap="round"/><path d="M302 190Q270 188 252 176Q240 172 238 164Q242 158 250 162L262 164Q256 154 262 150Q270 150 276 160L302 168Z" fill="${SK}"/><path d="M240 163L254 168M260 152L268 164" stroke="#dba680" stroke-width="2" stroke-linecap="round"/><path d="M290 164L302 167V191L288 189Z" fill="#e58f86"/>
    ${B(211, 34, 'はしを わたる', INK, 18)}${B(211, 141, 'はしを もつ', INK, 18)}
    ${cap(256, 214, 'こえに だして くらべよう', WB, 18)}`);

  // ===== じはんき =====
  const can = (x, y, c, d, i) => i % 3 === 1 ? `<path d="M${x - 6} ${y}V${y - 15}L${x - 3} ${y - 21}V${y - 24}H${x + 3}V${y - 21}L${x + 6} ${y - 15}V${y}Z" fill="${c}"/><path d="M${x - 6} ${y - 12}H${x + 6}V${y - 4}H${x - 6}Z" fill="${WHITE}" opacity=".8"/>` : `<rect x="${x - 7}" y="${y - 21}" width="14" height="21" rx="2.500" fill="${c}"/><path d="M${x + 2.5} ${y - 21}H${x + 5}Q${x + 7} ${y - 21} ${x + 7} ${y - 19}V${y - 2}Q${x + 7} ${y} ${x + 5} ${y}H${x + 2.5}Z" fill="${d}"/><rect x="${x - 6}" y="${y - 23}" width="12" height="3" rx="1.500" fill="#dfe6e8"/><circle cx="${x - 1}" cy="${y - 10}" r="3.500" fill="${WHITE}" opacity=".8"/>`;
  const CS = [['#c9634e', '#a84c39'], ['#e09d62', '#c97f3e'], ['#5f9f7f', '#46806a'], ['#9a86bd', '#7b68a0'], ['#6a98bd', '#4f7fa8'], ['#e5b844', '#c4972c'], ['#a97b55', '#875d3c'], ['#e3aab2', '#c98690']];
  // しょうめんの じはんき。122 × 220
  const machine = (x, y, s) => { const cx = i => 21 + (i % 4) * 26.5, cy = i => (i < 4 ? 52 : 96), c = '#f3f1ea', hi = '#5fae8c', side = '#b9c2c2'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M120 4L133 11V213L120 220Z" fill="${side}"/><rect width="122" height="220" rx="5" fill="${c}"/><path d="M5 0H117Q122 0 122 5V12H0V5Q0 0 5 0Z" fill="${hi}"/><rect x="5" y="18" width="112" height="96" rx="3" fill="#4a565d"/><rect x="8" y="21" width="106" height="90" rx="2" fill="#e9f5f7"/><path d="M8 52H114V67H8ZM8 96H114V111H8Z" fill="#c3d2d8"/>${CS.map(([a, b], i) => can(cx(i), cy(i), a, b, i) + `<rect x="${cx(i) - 11}" y="${cy(i) + 4}" width="22" height="9" rx="2.500" fill="${i > 5 ? '#c9634e' : '#4f7fa8'}"/>`).join('')}<rect x="8" y="122" width="60" height="44" rx="3" fill="#8fc0dc"/><path d="M8 154Q24 142 40 152T68 148V163Q68 166 65 166H11Q8 166 8 163Z" fill="#6a98bd"/><rect x="76" y="122" width="38" height="46" rx="4" fill="#dfe4e4"/><circle cx="86" cy="134" r="6" fill="#a3aeb1"/><path d="M86 130V138" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><rect x="97" y="130" width="12" height="4" rx="1" fill="${INK}"/><rect x="82" y="152" width="26" height="5" rx="1.500" fill="${INK}"/><rect x="8" y="176" width="74" height="30" rx="4" fill="#4a565d"/><rect x="12" y="180" width="66" height="22" rx="2" fill="#2f3a40"/><path d="M12 180H78V188H12Z" fill="#8fa3ad" opacity=".75"/><rect x="90" y="180" width="24" height="22" rx="4" fill="#4a565d"/><path d="M93 185H111V195Q111 199 102 199T93 195Z" fill="#2f3a40"/><path d="M0 211H122V215Q122 220 117 220H5Q0 220 0 215Z" fill="${side}"/></g>`; };
  const coin = (x, y, r, c = ['#c3cbcd', '#e6eaea', '#97a3a7']) => `<circle cx="${n1(x + r * 0.08)}" cy="${n1(y + r * 0.1)}" r="${r}" fill="${c[2]}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.78)}" fill="none" stroke="${c[1]}" stroke-width="${n1(r * 0.12)}"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.34)}" fill="${c[1]}"/>`;
  const CU = ['#c98a5a', '#e5b48a', '#9c6237'];
  // よこに ねた かん
  const lie = (x, y, w, h, [c, d], bot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x + 1} ${y + h * 0.66}H${x + w - 1}V${y + h - 2}Q${x + w - 1} ${y + h} ${x + w - 3} ${y + h}H${x + 3}Q${x + 1} ${y + h} ${x + 1} ${y + h - 2}Z" fill="${d}"/><path d="M${x + 4} ${y + 3}H${x + w - 4}" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><rect x="${x - 1}" y="${y + 1.5}" width="3" height="${h - 3}" rx="1.500" fill="#dfe6e8"/><rect x="${x + w - 2}" y="${y + 1.5}" width="3" height="${h - 3}" rx="1.500" fill="#dfe6e8"/>`;

  // ---------- 4つの しごと ----------
  {
    const cl = (i, c, art, l) => `<g transform="translate(${i % 2 * 161} ${Math.floor(i / 2) * 108})"><clipPath id="vnd-what-${i}"><path d="M0 0H159V106H0Z"/></clipPath><g clip-path="url(#vnd-what-${i})">${box(0, 0, 159, 106, c)}${art}</g></g>`;
    const nt = (i, l) => { const x = i % 2 * 161, y = Math.floor(i / 2) * 108; return `<g class="lb"><circle cx="${x + 17}" cy="${y + 17}" r="11" fill="#4f7fa8"/>${T(x + 17, y + 22, i + 1, 14.5, '#fff', 'middle', 700)}</g>` + tg(x + 32 + (l.length * 14.5 + 15) / 2, y + 17, l, null, null, 14.5); };
    add('vnd-what', '320 256', 'おかねを いれる、きかいが しらべる、しなものが でる、おつりが でる、の じゅんばん', `
      ${bg(256, WHITE)}
      ${cl(0, '#f3f1ea', `${box(92, 0, 67, 106, '#e3e2d8')}<rect x="96" y="30" width="52" height="66" rx="6" fill="#c3cbcd"/><circle cx="118" cy="62" r="19" fill="#a3aeb1"/><path d="M118 47V77" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-4 74L58 58Q74 56 88 62Q92 68 84 70L70 70Q78 78 70 82Q50 92 30 94L-4 104Z" fill="${SK}"/><path d="M-4 74L14 69V99L-4 106Z" fill="#e5b844"/><path d="M52 72L72 70" stroke="#dba680" stroke-width="2" stroke-linecap="round"/>` + coin(94, 62, 12))}
      ${cl(1, '#5d6c75', `<path d="M-4 40H36L122 84H163V110H-4Z" fill="#7d8c94"/><path d="M-4 40H36L122 84H163" stroke="#c3cbcd" stroke-width="5" fill="none"/>${box(18, 84, 34, 22, '#4a565d')}` + coin(104, 56, 15) + `<path d="M120 73L136 92" stroke="#36506b" stroke-width="9" stroke-linecap="round"/><circle cx="104" cy="56" r="23" fill="#dcebee" opacity=".22"/><circle cx="104" cy="56" r="23" fill="none" stroke="#f2cf6b" stroke-width="5"/><circle cx="141" cy="22" r="12" fill="#4f9a6b"/><path d="M134.500 22L139.500 27L148 16" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>`)}
      ${cl(2, '#f3f1ea', `<rect x="14" y="36" width="131" height="64" rx="7" fill="#4a565d"/><rect x="21" y="43" width="117" height="50" rx="4" fill="#2f3a40"/>${lie(46, 62, 66, 30, CS[0])}<circle cx="78" cy="75" r="8" fill="${WHITE}" opacity=".85"/><path d="M21 43H138V56H21Z" fill="#8fa3ad" opacity=".8"/>`)}
      ${cl(3, '#f3f1ea', `<rect x="40" y="36" width="80" height="62" rx="8" fill="#4a565d"/><path d="M48 46H112V74Q112 91 80 91T48 74Z" fill="#2f3a40"/>` + coin(68, 74, 12) + coin(92, 76, 12, CU) + coin(80, 62, 12))}
      ${av(148, 62, 174, 62, TIP, 9)}${av(176, 98, 146, 122, TIP, 9)}${av(148, 172, 174, 172, TIP, 9)}
      ${nt(0, 'いれる')}${nt(1, 'しらべる')}${nt(2, 'だす')}${nt(3, 'おつり')}
      ${cap(256, 214, 'ひとの かわりに きかいが はたらく', VB, 17)}`);
  }

  // ---------- コラム ----------
  add('vnd-column', '320 262', 'じはんきの なかは、のみものが しゅるいごとに たての れつ「コラム」に つまれて いる。したから 1ぽんずつ でる', `
    ${bg(262, SKY)}${cloud(38, 26, 0.6)}${hill('M0 120Q60 92 160 110T320 100V200H0Z')}${box(0, 188, 320, 34, '#c9bca2')}${box(0, 188, 320, 4, '#ab9d82')}
    ${shadow(112, 212, 100, 6)}<path d="M206 14L222 24V206L206 212Z" fill="#2f5f58"/><rect x="18" y="10" width="190" height="202" rx="6" fill="#5fae8c"/><rect x="26" y="18" width="174" height="186" rx="3" fill="#3f4b52"/>
    ${rep(4, i => { const x = 31 + i * 42; return box(x, 20, 38, 140, '#dfe6e8') + box(x + 3, 20, 32, 140, '#7f8f97') + `<path d="${rep(6, j => `M${x + 5} ${22 + j * 23}h28v21h-28z`)}" fill="${CS[i][0]}"/><path d="${rep(6, j => `M${x + 5} ${36 + j * 23}h28v7h-28z`)}" fill="${CS[i][1]}"/><path d="${rep(6, j => `M${x + 9} ${25.5 + j * 23}h20`)}" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><path d="${rep(6, j => `M${x + 5} ${24.5 + j * 23}v16M${x + 33} ${24.5 + j * 23}v16`)}" stroke="#dfe6e8" stroke-width="3" stroke-linecap="round"/>` + box(x, 159, 38, 4, i === 1 ? '#7f8f97' : '#dfe6e8'); })}
    <path d="M28 168L198 182V186L28 172Z" fill="#a3b1b5"/><rect x="60" y="188" width="106" height="16" rx="3" fill="#1f282c"/>
    ${lie(78, 172, 30, 21, CS[1])}
    ${av(92, 152, 92, 170, WHITE, 8)}
    ${av(246, 104, 246, 184, TIP, 10)}
    ${tg(268, 40, 'コラム', 189, 60, 16)}<g class="lb">${T(268, 71, '（たての れつ）', 13, INK, 'middle', 700)}</g>
    ${shadow(288, 208, 18, 3)}${stand([288, 207], 1.45, { ...KID, flip: -1, happy: true, armN: [[1, -13], [8, -12], [15, -15]] })}
    ${cap(262, 220, 'しゅるいごとに たてに つんで ある', VB, 17)}`);

  // ---------- たかさ ----------
  add('vnd-size', '320 262', 'ふつうの じはんきは たかさ 1830ミリ。おとなの せより すこし たかい', `
    ${bg(262, SKY)}${box(0, 46, 320, 146, '#efe0c8')}<path d="M0 76H320M0 106H320M0 136H320M0 166H320M40 46v30M290 46v30M20 76v30M270 76v30M54 106v30M296 106v30M16 136v30M276 136v30M60 166v26M300 166v26" stroke="#e2cfb1" stroke-width="2.500"/>${box(0, 42, 320, 6, '#c9a27c')}${box(0, 190, 320, 32, '#c9bca2')}${box(0, 190, 320, 4, '#ab9d82')}
    ${shadow(196, 207, 70, 5)}${shadow(76, 208, 34, 5)}
    ${machine(140, 23, 0.832)}
    <path d="M30 23H140M250 23H272" stroke="${RED}" stroke-width="2.200" stroke-dasharray="6 4"/>
    ${stand([76, 206], 3, { top: '#5f9f7f', bottom: '#4a5a6b', hair: '#3f3a36', happy: true, armN: [[1, -13], [10, -11], [20, -14]] })}
    <path d="M264 23V206M257 23h14M257 206h14" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
    ${tg(284, 100, '1830', null, null, 16)}${tg(284, 122, 'ミリ', null, null, 14)}
    ${cap(262, 220, 'おとなの せより たかい', VB, 18)}`);
})();
