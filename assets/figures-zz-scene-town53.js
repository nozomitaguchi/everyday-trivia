// 場面の図：まちなか その53（はしの かたち・つぎめ・なまえの いた・むかし）。部品は figures-zz-0kit.js、はしの 見た目は その52 と おなじ
(() => {
  const { INK, WHITE, T, person, shadow, cloud, tree, arrow, bg, add } = window.AHA_SCENE;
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
  const RUST = '#a8623a', BRZ = '#5b5246', TIP = '#e8742f';
  // うえから みた くるま（f=-1 で ひだりむき）
  const tcar = (x, y, s, c, d, f = -1) => `<g transform="translate(${x} ${y}) scale(${n1(s * f * 100) / 100} ${s})"><rect x="-30" y="-13" width="62" height="29" rx="8" fill="#2a2924" opacity=".18"/><rect x="-31" y="-14" width="62" height="28" rx="8" fill="${c}"/><path d="M-31 6H31Q31 14 23 14H-23Q-31 14 -31 6Z" fill="${d}"/><path d="M8 -11Q15 0 8 11L1 8V-8ZM-20 -10L-14 -8V8L-20 10Q-23 0 -20 -10Z" fill="#dcebee"/><path d="M28 -11h3v5h-3zM28 6h3v5h-3z" fill="#f2cf6b"/></g>`;
  // なまえの いた（たてがき・よこがき）と おやばしら
  const plateV = (x, y, s, z = 14, c = WHITE, w = z + 10) => { const a = [...s], h = a.length * (z + 1) + 9; return box(n1(x - w / 2 - 2), y - 2, w + 4, h + 4, '#c4a24a') + box(n1(x - w / 2), y, w, h, BRZ) + a.map((k, i) => B(x, n1(y + 4 + (z + 1) * (i + 0.86)), k, c, z)).join(''); };
  const plateH = (x, y, w, h, s, z = 15) => box(x - 2, y - 2, w + 4, h + 4, '#c4a24a') + box(x, y, w, h, BRZ) + B(x + w / 2, n1(y + h / 2 + z * 0.36), s, WHITE, z);
  const post = (x, t, b, w) => box(n1(x - w / 2), t, w, b - t, CC[0]) + box(n1(x - w / 2), t, n1(w * 0.14), b - t, CC[1]) + box(n1(x + w * 0.32), t, n1(w * 0.18), b - t, CC[2]) + box(n1(x - w * 0.62), t - 9, n1(w * 1.24), 11, CC[1]) + box(n1(x - w * 0.62), t - 1, n1(w * 1.24), 3, CC[2]) + box(n1(x - w * 0.6), b - 8, n1(w * 1.2), 8, CC[0]) + box(n1(x + w * 0.32), b - 8, n1(w * 0.28), 8, CC[2]);
  const HL = (d, c = '#a9c9b8') => mt(d, c);

  // ---------- つりばし ----------
  {
    const TW = ['#d3dcdc', '#eef2f0', '#a3b1b5'], CB = '#e09d62', CD = '#b8763f', yM = x => 34 + 84 * (1 - ((x - 160) / 64) ** 2);
    const q = t => [92 * (1 - t) ** 2 + 2 * 48 * t * (1 - t) + 14 * t * t, 34 * (1 - t) ** 2 + 2 * 92 * t * (1 - t) + 126 * t * t];
    const side = [0.16, 0.3, 0.45, 0.6, 0.76].map(q), h = [...rep(9, i => { const x = 108 + i * 13; return `M${x} ${n1(yM(x))}V132`; }).split('M').filter(Boolean).map(k => 'M' + k), ...side.map(([x, y]) => `M${n1(x)} ${n1(y)}V132M${n1(320 - x)} ${n1(y)}V132`)].join('');
    const cb = 'M14 126Q48 92 92 34M96 34Q160 202 224 34M228 34Q272 92 306 126';
    add('brgt-suspension', '320 256', 'たかい とうに かけた ふとい ケーブルが、みちを つって いる', `
      ${bg(256, SKY)}${cloud(28, 28, 0.6)}${cloud(292, 30, 0.6)}${HL('M0 148Q60 122 130 142T320 132V190H0Z')}
      <path d="M0 164H320V214H0Z" fill="#6a98bd"/><path d="M0 164H320V171H0Z" fill="#8dbbd3"/>${wave([[62, 186], [124, 180], [150, 200], [184, 186], [262, 192]])}
      <path d="M0 158H34L52 214H0ZM320 158H286L268 214H320Z" fill="#a98f6b"/><path d="M0 154H34L38 166H0ZM320 154H286L282 166H320Z" fill="#8fb583"/>
      <path d="${h}" stroke="${CD}" stroke-width="1.700"/>
      ${[94, 226].map(x => mt(`M${x - 17} 214V198L${x - 12} 192H${x + 12}L${x + 17} 198V214Z`, CC[0]) + mt(`M${x + 6} 192H${x + 12}L${x + 17} 198V214H${x + 6}Z`, CC[2]) + box(x - 6, 32, 12, 162, TW[0]) + box(x - 6, 32, 3, 162, TW[1]) + box(x + 2.5, 32, 3.5, 162, TW[2])).join('')}
      ${rail(131, 6, 0, 320, 26)}${deck(130, 12)}${car(176, 131, 0.52, ...RC, -1)}
      <path d="${cb}" stroke="${CD}" stroke-width="6.500" fill="none"/><path transform="translate(-.6 -1)" d="${cb}" stroke="${CB}" stroke-width="4" fill="none"/>${[94, 226].map(x => `<path d="M${x - 9} 36Q${x} 24 ${x + 9} 36Z" fill="${TW[2]}"/>`).join('')}
      ${[0, 1].map(i => `<g transform="translate(${i * 320} 0) scale(${i ? -1 : 1} 1)">${mt('M0 116H20L30 128V176H0Z', CC[0]) + mt('M20 116L30 128V176H22V126Z', i ? CC[1] : CC[2]) + box(0, 116, 20, 4, CC[1])}</g>`).join('')}
      ${av(72, 42, 34, 88)}${av(248, 42, 286, 88)}
      ${tg(160, 24, 'とう', 224, 42, 13)}${tg(160, 60, 'ケーブル', 124, n1(yM(124)), 13)}${tg(140, 162, 'みち', 140, 135, 13)}
      ${cap(256, 214, 'ふとい ケーブルで ひっぱる', NAVY, 18)}`);
  }

  // ---------- ケーブルの ふとさ ----------
  {
    // 1.1メートル = 132。ストランドは 290ぽん ぶんの おおきさ
    const w = 7.2, a = n1(w / Math.sqrt(3)), hx = (x, y) => `M${x} ${n1(y - a)}l3.100 1.900v3.700l-3.100 1.900l-3.100 -1.900v-3.700z`, P = 'brgt-cable-p';
    const rows = rep(13, i => { const k = 13 - Math.abs(i - 6); return `M${n1(-(k - 1) * 2.3)} ${n1((i - 6) * 4)}h${n1((k - 1) * 4.6 + 0.1)}`; });
    add('brgt-cable', '320 256', 'あかしかいきょうおおはしの ケーブルは、ふとさ やく 1.1メートル。こどもの せたけと くらべる', `
      <defs><pattern id="${P}" width="7.200" height="12.480" patternUnits="userSpaceOnUse"><path d="M0 0H7.200V12.480H0Z" fill="#8a5a35"/><path d="${hx(3.6, 3.3)}${hx(0, 9.54)}${hx(7.2, 9.54)}" fill="#e3a36b"/></pattern></defs>
      ${bg(256, '#dfe8e4')}${box(0, 60, 320, 4, '#c9d6d1')}${box(0, 196, 320, 60, '#c9ae86')}${box(0, 192, 320, 5, WHITE)}
      ${shadow(112, 204, 84, 6)}<path d="M50 206L66 166H150L166 206Z" fill="#8a7a69"/><path d="M138 166H150L166 206H150Z" fill="#6f6153"/>
      <circle cx="120" cy="131" r="66" fill="#6f7f88"/><circle cx="106" cy="131" r="66" fill="#c3ced2"/><circle cx="106" cy="131" r="62.500" fill="url(#${P})"/><path d="M46 146A62.500 62.500 0 0 0 150 175A70 70 0 0 1 46 146Z" fill="${INK}" opacity=".16"/>
      <path d="M130 98L166 40" stroke="${WHITE}" stroke-width="2"/><circle cx="130" cy="98" r="5" fill="none" stroke="${WHITE}" stroke-width="2.200"/>
      <circle cx="182" cy="38" r="32" fill="${WHITE}"/><path transform="translate(182 38)" d="M-15 -26H15L30 0L15 26H-15L-30 0Z" fill="#8a5a35"/><path transform="translate(182 38)" d="${rows}" stroke="#eab27e" stroke-width="3.900" stroke-linecap="round" stroke-dasharray="0 4.600"/>
      ${shadow(236, 201, 26, 4)}${stand([236, 198], 2.36, { ...BOY, happy: true, flip: -1, armN: [[1, -13], [8, -9], [15, -9]] })}
      <path d="M34 65V197M27 65h14M27 197h14M292 65V197M285 65h14M285 197h14" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
      ${tg(74, 34, 'やく 1.1メートル', null, null, 15, RED)}${tg(269, 40, 'おなじ くらい', null, null, 12)}
      ${cap(256, 214, 'ほそい はりがねの たば', NAVY, 18)}`);
  }

  // ---------- しゃちょうきょう ----------
  {
    const C = [...Array(6)].map((_, i) => [22 + i * 22.4, 84 - i * 10]), cs = C.map(([d, y]) => `M160 ${y}L${n1(160 - d)} 132M160 ${y}L${n1(160 + d)} 132`).join('');
    const bl = (x, w, h, c) => box(x, 158 - h, w, h, c) + rep(Math.floor((h - 8) / 9), j => `<path d="M${x + 4} ${158 - h + 7 + j * 9}h${w - 8}" stroke="#fff" stroke-width="2.600" stroke-dasharray="3 3" opacity=".5"/>`);
    add('brgt-stayed', '320 256', 'とうから ななめの ケーブルが、けたを ちょくせつ つる', `
      ${bg(256, '#f3dcc0')}<circle cx="284" cy="86" r="24" fill="#f7e9b4" opacity=".7"/><circle cx="284" cy="86" r="14" fill="#f2cf6b"/>${cloud(30, 62, 0.6, '#fbeedd')}
      ${bl(0, 22, 46, '#d3b79a')}${bl(26, 18, 34, '#dcc3a8')}${bl(48, 26, 52, '#d3b79a')}${bl(212, 22, 40, '#dcc3a8')}${bl(238, 28, 56, '#d3b79a')}${bl(270, 18, 32, '#dcc3a8')}${bl(292, 28, 46, '#d3b79a')}
      <path d="M0 156H320V214H0Z" fill="#5f93ad"/><path d="M0 156H320V163H0Z" fill="#8fb8c6"/>${wave([[78, 184], [128, 198], [196, 182], [246, 200], [52, 204]], '#cfe3e6')}
      <path d="M212 178H262L254 190H220Z" fill="#c9634e"/><path d="M230 170H250V178H230Z" fill="${WHITE}"/>
      ${pier(14, 142, 214, 14, 1.7)}${pier(306, 142, 214, 14, 1.7)}
      ${mt('M134 214V200L142 194H178L186 200V214Z', CC[0])}${mt('M170 194H178L186 200V214H170Z', CC[2])}
      ${rail(131, 7, 0, 320, 24)}<path d="${cs}" stroke="#a8622f" stroke-width="3.200"/><path transform="translate(0 -.8)" d="${cs}" stroke="#e0905a" stroke-width="1.500"/>
      ${car(226, 131, 0.6, ...BC2, -1)}${deck(130, 14)}${C.map(([d]) => [160 - d, 160 + d].map(x => box(n1(x - 2.5), 129, 5, 5, '#5d6c75')).join('')).join('')}
      ${mt('M153 20H167L171 196H149Z', '#eef2f0')}${mt('M160 20H167L171 196H161Z', '#b9c4c6')}
      ${tg(76, 24, 'とう', 157, 26, 13)}${tg(262, 38, 'ケーブル', 227, 83, 13)}${tg(82, 170, 'けた', 82, 137, 13)}
      ${cap(256, 214, 'とうから ななめに つる', NAVY, 18)}`);
  }

  // ---------- みわけかた ----------
  {
    const W = 106, H = 118, SKS = [SKY, '#dcebee', '#d5e8e0', '#dcebee', SKY], cell = (i, s, l) => `<g transform="translate(${i % 3 * 107} ${Math.floor(i / 3) * 119})">${box(0, 0, W, H, SKS[i])}<path d="M0 66Q26 50 56 60T106 56V88H0Z" fill="#a9c9b8"/><path d="M0 82H106V118H0Z" fill="#6a98bd"/><path d="M0 82H106V86H0Z" fill="#8dbbd3"/>${s}${tg(53, 103, l, null, null, 13)}</g>`;
    const dk = y => deck(y, 9, 0, W), leg = x => box(x - 3, 16, 6, 72, '#eef2f0') + box(x, 16, 3, 72, '#a3b1b5');
    const yS = x => 18 + 30 * (1 - ((x - 53) / 23) ** 2), z = 'M12 62L25.500 38L39 62L52.500 38L66 62L79.500 38L93 62M25.500 38H79.500';
    add('brgt-tell', '320 237', 'みわけかた。まっすぐ、さんかく、まる、たるんだ ロープ、ななめの ロープ', `
      ${bg(237, WHITE)}
      ${cell(0, pier(26, 48, 90, 10) + pier(80, 48, 90, 10) + dk(40) + `<path d="M4 34H102" stroke="${TIP}" stroke-width="4" stroke-linecap="round"/>`, 'まっすぐ')}
      ${cell(1, box(0, 66, 12, 24, CC[0]) + box(94, 66, 12, 24, CC[0]) + dk(60) + `<path d="${z}" stroke="${TIP}" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`, 'さんかく')}
      ${cell(2, `<path d="M28 44V62M40 44V54M66 44V54M78 44V62" stroke="#8a7a69" stroke-width="3"/>` + mt('M0 48H8L18 90H0ZM106 48H98L88 90H106Z', '#a98f6b') + `<path d="M13 84Q53 12 93 84" stroke="${TIP}" stroke-width="6" fill="none"/>` + dk(36), 'まる')}
      ${cell(3, `<path d="${[35, 41, 47, 53, 59, 65, 71].map(x => `M${x} ${n1(yS(x))}V60`).join('')}M20 32V60M10 45V60M86 32V60M96 45V60" stroke="#8a7a69" stroke-width="1.300"/>` + leg(30) + leg(76) + dk(58) + `<path d="M0 58L30 18Q53 78 76 18L106 58" stroke="${TIP}" stroke-width="4" fill="none" stroke-linejoin="round"/>`, 'たるんだ なわ')}
      ${cell(4, dk(58) + `<path d="M53 18L5 59M53 27L20 59M53 36L35 59M53 18L101 59M53 27L86 59M53 36L71 59" stroke="${TIP}" stroke-width="3"/>` + leg(53), 'ななめの なわ')}
      <g transform="translate(214 119)">${box(0, 0, 106, 118, '#f2dfb4')}${box(0, 100, 106, 18, '#8fb583')}${stand([30, 110], 1.15, { ...KID, happy: true, armN: [[1, -13], [7, -15], [9, -21]] })}<circle cx="78" cy="78" r="17" fill="${TIP}"/>${B(78, 87, '？', WHITE, 25)}${B(53, 23, 'どの', INK, 15)}${B(53, 43, 'かたちかな', INK, 15)}</g>`);
  }

  // ---------- おなじ かたち ----------
  add('brgt-same', '320 240', 'ダンボールの なかの さんかくと、トンネルの まるい てんじょう', `
    ${box(0, 0, 160, 200, '#f3e6d6')}${box(0, 128, 160, 72, '#b98d5f')}${box(0, 128, 160, 4, '#cfa577')}
    ${shadow(80, 170, 72, 6)}<path d="M10 104L36 70H156L144 104Z" fill="#d8ac74"/><path d="M144 104L156 70V128L144 166Z" fill="#94683e"/><path d="M10 104H144V166H10Z" fill="#7b5532"/>
    <path d="M43.500 158L60.200 112L77 158Z" fill="#fbdc6a"/><path d="M10 158L26.800 112L43.500 158L60.200 112L77 158L93.800 112L110.500 158L127.200 112L144 158" stroke="#dcae76" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M43.500 158L60.200 112L77 158" stroke="${TIP}" stroke-width="6" fill="none" stroke-linejoin="round"/>
    ${box(10, 104, 134, 8, '#e6bd88')}${box(10, 158, 134, 8, '#c99a63')}
    <g transform="translate(162 0)">${box(0, 0, 158, 200, SKY)}<path d="M0 92Q30 48 82 46T158 84V200H0Z" fill="#6fa57f"/><path d="M0 92Q30 48 82 46T158 84V96Q120 60 82 58T0 106Z" fill="#8fbd8f"/>
    <path d="M22 178V96H136V178Z" fill="${CC[0]}"/><path d="M22 96H136V102H22Z" fill="${CC[1]}"/><path d="M36 178V144A43 40 0 0 1 122 144V178Z" fill="#3d4245"/><path d="M60 178V152A19 17 0 0 1 98 152V178Z" fill="#2c3134"/>
    <path d="M36 178V144A43 40 0 0 1 122 144V178" stroke="${TIP}" stroke-width="7" fill="none"/><path d="M0 178H158V200H0Z" fill="#86b283"/><path d="M40 178H118L136 200H22Z" fill="#7d8386"/><path d="M78.200 178h1.600l.8 22h-3.200z" fill="#fff"/>
    <g transform="translate(99 180) scale(.72)"><path d="M-17 -4V-15L-11 -28H11L17 -15V-4Z" fill="${BC2[0]}"/><path d="M-13 -16L-9 -25H9L13 -16Z" fill="#dcebee"/><path d="M-17 -8H17V-3H-17Z" fill="${BC2[1]}"/><path d="M-14 -3h6v4h-6zM8 -3h6v4H8z" fill="${INK}"/><circle cx="-12" cy="-11" r="2.400" fill="#f2cf6b"/><circle cx="12" cy="-11" r="2.400" fill="#f2cf6b"/></g></g>
    ${box(160, 0, 2.5, 200, WHITE)}${tg(80, 32, 'ダンボール', null, null, 14.5)}${tg(241, 26, 'トンネル', null, null, 14.5)}
    ${cap(240, 199, 'おなじ かたちが かくれて いる', NAVY, 17)}`);

  // ---------- かみの はしの じっけん ----------
  {
    const book = (x, c, d) => mt(`M${x} 122L${x + 7} 108H${x + 31}L${x + 24} 122Z`, '#f6efdf') + mt(`M${x + 24} 122L${x + 31} 108V170L${x + 24} 184Z`, d) + box(x, 122, 24, 62, c) + box(x, 122, 5, 62, '#fff').replace('/>', ' opacity=".25"/>') + box(x + 5, 132, 14, 8, WHITE) + box(x, 172, 24, 3, d);
    const er = (x, y) => box(x - 10, y - 9, 20, 9, '#fffdf8') + box(x - 2, y - 9, 12, 9, '#3f78ab') + mt(`M${x - 10} ${y - 9}L${x - 7} ${y - 13}H${x + 13}L${x + 10} ${y - 9}Z`, '#dfe6e8') + mt(`M${x + 10} ${y - 9}L${x + 13} ${y - 13}V${y - 4}L${x + 10} ${y}Z`, '#2f5f8a');
    const set = (x, l, mid, c, d) => shadow(x + 50, 188, 46, 4) + `<g transform="translate(${x} 0)">${book(0, c, d)}${book(68, c, d)}${mid}</g>` + tg(x + 50, 66, l, null, null, 14);
    add('brgt-look', '320 256', 'ほんと ほんの あいだに、たいらな かみ、じゃばらの かみ、まるい かみの はしを わたして くらべる', `
      ${bg(256, '#dfe8dc')}<path d="M0 0H320V8H0Z" fill="#cbd8c8"/>${box(0, 158, 320, 60, '#c99e6e')}${box(0, 158, 320, 5, '#dcb88a')}
      ${set(6, 'たいら', mt('M8 121L14 109Q52 143 88 109L82 121Q46 157 8 121Z', '#cfe3ef') + `<path d="M8 121Q46 157 82 121" stroke="#7fa9c4" stroke-width="2" fill="none"/>` + er(47, 135), '#6a98bd', '#4a7598')}
      ${set(110, 'じゃばら', rep(4, i => mt(`M${n1(8 + i * 1.8)} ${n1(121 - i * 3.4)}l1.200 -7l.6 3.600H${n1(82.6 + i * 1.8)}l-.6 -3.600H${n1(9.2 + i * 1.8)}z`, '#f3f8fb') + `<path d="M${n1(8 + i * 1.8)} ${n1(121 - i * 3.4)}H${n1(82 + i * 1.8)}" stroke="#7fa9c4" stroke-width="1.700"/>`) + `<path d="M8 121l1.200 -6l.6 2.600l1.200 -6l.6 2.600l1.200 -6l.6 2.600l1.200 -6" stroke="#4a7598" stroke-width="1.600" fill="none"/>` + er(47, 112), '#d98472', '#a94f3d')}
      ${set(214, 'まる', mt('M24 183Q46 68 68 183L74 172Q52 60 31 170Z', '#e6f1f7') + mt('M24 183Q46 68 68 183L64 183Q46 80 28 183Z', '#8fb8d0') + er(47, 121), '#7fa08a', '#587a64')}
      ${B(160, 33, 'けしゴムを のせると？', INK, 18)}
      ${cap(256, 214, 'どれが たわまないかな', NAVY, 18)}`);
  }

  // ---------- けたの きれめ（つぎめの まわり） ----------
  // x1〜x2 の けた。y は みちの めん、h は けたの たかさ
  const gird = (x1, x2, y, h, c = ['#9aa9b0', '#c1ccd0', '#74848c']) => box(x1, y, n1(x2 - x1), 7, '#6f7a80') + box(x1, y + 7, n1(x2 - x1), 5, '#e3e6e2') + box(x1, y + 12, n1(x2 - x1), 6, c[1]) + box(x1, y + 18, n1(x2 - x1), h - 24, c[0]) + box(x1, y + 18, n1(x2 - x1), 4, c[2]) + box(x1, y + h - 6, n1(x2 - x1), 6, c[2]);
  add('brgj-sound', '320 250', 'くるまの タイヤが つぎめに のって ガタンと なる', `
    ${bg(250, SKY)}${cloud(272, 96, 0.7)}${HL('M0 118Q80 90 170 110T320 100V210H0Z')}<path d="M0 184H320V210H0Z" fill="#6a98bd"/>
    ${rail(142, 26, 0, 320, 9)}
    ${mt('M76 188H164V198L150 210H90L76 198Z', CC[0])}${mt('M138 188H164V198L150 210H138Z', CC[2])}${box(88, 180, 22, 8, '#3d4245')}${box(130, 180, 22, 8, '#3d4245')}
    ${gird(0, 114, 140, 40)}${gird(126, 320, 140, 40)}${box(100, 138, 17, 7, '#4a565d')}${box(123, 138, 17, 7, '#4a565d')}${box(100, 138, 17, 2, '#dfe6e8')}${box(123, 138, 17, 2, '#dfe6e8')}
    ${car(165.4, 140, 2.52, ...RC, -1)}
    <path d="M88 134L70 136M86 126L70 121M152 134L172 136" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 38L30 40L34 24L48 36L64 20L72 34L92 22L94 38L112 34L106 48L122 58L104 64L108 80L90 74L80 88L68 76L50 86L48 72L28 78L34 62L14 56L26 48Z" fill="#fbdc6a"/>${B(68, 62, 'ガタン！', RED, 20)}
    ${tg(40, 194, 'つぎめ', 107, 143, 14)}
    ${cap(250, 209, 'タイヤが つぎめに のった おと', GN, 17)}`);

  // ---------- さむい・あつい ----------
  {
    const row = (y, g, hot) => { const c = hot ? ['#d98472', '#eba898', '#b65a45'] : ['#7fa6c6', '#a9c6dc', '#557f9f']; return `<g transform="translate(0 ${y})">${box(0, 0, 320, 106, hot ? '#f8e3b8' : '#cddfe9')}${hot ? `<path d="M0 82Q80 62 170 78T320 70V106H0Z" fill="#9cc39a"/>` : `<path d="M0 82Q80 62 170 78T320 70V106H0Z" fill="#eef4f6"/>`}${mt('M128 88H212V94L200 106H140L128 94Z', CC[0]) + mt('M186 88H212V94L200 106H186Z', CC[2]) + box(136, 82, 18, 6, '#3d4245') + box(186, 82, 18, 6, '#3d4245')}${gird(0, 170 - g, 46, 36, c)}${gird(170 + g, 320, 46, 36, c)}${hot ? '' : `<path d="M0 46V43Q40 40 80 43T${170 - g} 43V46ZM${170 + g} 46V43Q220 40 260 43T320 43V46Z" fill="#fff"/>`}</g>`; };
    const flake = (x, y) => `<path d="M${x - 5} ${y}h10M${x - 2.5} ${y - 4.300}l5 8.600M${x + 2.5} ${y - 4.300}l-5 8.600" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`;
    add('brgj-gap', '320 256', 'さむいと ちぢんで すきまが ひろく、あついと のびて すきまが せまく なる', `
      ${row(0, 17, 0)}${row(108, 4, 1)}${box(0, 106, 320, 2.5, WHITE)}
      ${[[104, 18], [130, 34], [232, 14], [262, 32], [296, 18], [14, 38]].map(a => flake(...a)).join('')}<circle cx="284" cy="131" r="20" fill="#f2b84b" opacity=".35"/><circle cx="284" cy="131" r="13" fill="#f0a83c"/>
      ${av(130, 71, 82, 71, WHITE, 8)}${av(210, 71, 258, 71, WHITE, 8)}${av(98, 179, 146, 179, WHITE, 8)}${av(242, 179, 194, 179, WHITE, 8)}
      ${tg(48, 20, 'さむい', null, null, 15, NAVY)}${tg(48, 128, 'あつい', null, null, 15, RED)}
      ${tg(182, 22, 'ひろい', 170, 52, 15)}${tg(182, 130, 'せまい', 170, 160, 15)}
      ${cap(256, 214, 'あついと のびて、さむいと ちぢむ', GN, 17)}`);
  }

  // ---------- 100メートルで 7センチ ----------
  {
    // むしめがねの なかは 1センチ = 14。7.2センチ = 100.8
    const X = 98, E = 198.8, c = 14;
    add('brgj-72mm', '320 262', '100メートルの はしは、さむい ときと あつい ときで やく 7センチ かわる', `
      ${bg(262, SKY)}<path d="M0 74Q70 50 150 66T320 56V222H0Z" fill="#a9c9b8"/><path d="M0 88H320V222H0Z" fill="#6a98bd"/><path d="M0 88H320V94H0Z" fill="#8dbbd3"/>${wave([[16, 124], [30, 170], [292, 122], [286, 176]])}
      <path d="M0 66H26L34 98H0ZM320 66H294L286 98H320Z" fill="#a98f6b"/>${[92, 160, 228].map(x => pier(x, 66, 100, 8)).join('')}${rail(56, 7, 24, 272, 22)}${deck(55, 12, 24, 272)}${car(130, 56, 0.45, ...RC, -1)}
      <path d="M24 30H296M24 22v16M296 22v16" stroke="${NAVY}" stroke-width="2.600" stroke-linecap="round"/>${tg(160, 30, '100メートル', null, null, 15)}
      <path d="M286 62L246 96L294 128Z" fill="#fff" opacity=".45"/><circle cx="291" cy="61" r="8" fill="none" stroke="${RED}" stroke-width="3"/>
      <rect x="26" y="90" width="268" height="124" rx="16" fill="${WHITE}"/><clipPath id="brgj-72mm-c"><rect x="31" y="95" width="258" height="114" rx="12"/></clipPath>
      <g clip-path="url(#brgj-72mm-c)">${box(26, 90, 268, 124, '#dcebee')}${box(26, 122, n1(E - 26), 40, '#e9a594')}<path d="M${X} 122H${E}V162H${X}Z" fill="#d9705c"/>${box(26, 122, X - 26, 40, '#6a98bd')}${box(26, 122, X - 26, 8, '#a9c6dc')}${box(26, 154, X - 26, 8, '#4a7598')}${box(X, 154, E - X, 8, '#b14c39')}
      <path d="M${X - 14} 172H${n1(X + 11 * c + 8)}V206H${X - 14}Z" fill="#f2cf6b"/><path d="M${X - 14} 201H${n1(X + 11 * c + 8)}V206H${X - 14}Z" fill="#d9ad45"/><path d="${rep(12, i => `M${X + i * c} 172v${i % 5 ? 9 : 13}`)}" stroke="${INK}" stroke-width="1.500"/></g>
      <path d="M${X} 116V190M${E} 116V190" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/>${T(X, 199, '0', 12, INK)}${T(X + 5 * c, 199, '5', 12, INK)}${T(X + 10 * c, 199, '10', 12, INK)}
      ${tg(68, 109, 'さむい', X - 6, 134, 13, NAVY)}${tg(246, 110, 'あつい', E - 3, 132, 13, RED)}
      ${B((X + E) / 2, 147, '7センチくらい', WHITE, 14)}
      ${cap(262, 220, 'てつの はしが のびる ながさ', GN, 18)}`);
  }

  // ---------- くしの かたちの ふた ----------
  {
    const N = 10, h = 19, y0 = 12;
    const fL = rep(N / 2, i => { const y = y0 + i * 2 * h; return box(96, y, 58, h - 2, '#aebbc1') + box(96, y, 58, 4, '#dfe6e8') + box(96, y + h - 5, 58, 3, '#84939b'); });
    const fR = rep(N / 2, i => { const y = y0 + (i * 2 + 1) * h; return box(110, y, 58, h - 2, '#e09d62') + box(110, y, 58, 4, '#f0c096') + box(110, y + h - 5, 58, 3, '#b8763f'); });
    add('brgj-cover', '320 246', 'すきまの うえを、くしの かたちの きんぞくが かみあって ふさぐ', `
      ${bg(246, '#7d8386')}<path d="M18 40h3M60 78h3M34 118h3M70 170h3M24 186h3M200 26h3M250 58h3M212 96h3M300 34h3M286 88h3M190 190h3" stroke="#969c9f" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 104H78M186 104H320" stroke="#fff" stroke-width="5" stroke-dasharray="34 20"/>
      ${box(96, 0, 72, 206, '#23292c')}${box(76, 0, 22, 206, '#aebbc1')}${box(76, 0, 4, 206, '#dfe6e8')}${box(166, 0, 22, 206, '#e09d62')}${box(184, 0, 4, 206, '#b8763f')}${rep(6, i => `<circle cx="87" cy="${22 + i * 34}" r="3" fill="#6f7f88"/><circle cx="177" cy="${22 + i * 34}" r="3" fill="#a8622f"/>`)}
      ${fL}${fR}
      ${tcar(262, 156, 1.55, ...BC2)}
      ${tg(38, 60, 'みち', null, null, 15)}${tg(254, 60, 'みち', null, null, 15)}${tg(238, 22, 'きんぞく', 160, 39, 13)}
      ${cap(246, 204, 'くしの ように かみあう ふた', GN, 18)}`);
  }

  // ---------- したの ししょう ----------
  add('brgj-bearing', '320 256', 'けたが のびると、したの ししょうの うえで よこに うごく', `
    ${bg(256, SKY)}${cloud(150, 28, 0.6)}${HL('M0 154Q80 128 160 146T320 138V214H0Z')}<path d="M0 184H320V214H0Z" fill="#6a98bd"/><path d="M0 184H320V190H0Z" fill="#8dbbd3"/>${wave([[140, 202], [168, 198]])}
    ${[70, 234].map(x => mt(`M${x - 48} 140H${x + 48}V158L${x + 32} 170V214H${x - 32}V170L${x - 48} 158Z`, CC[0]) + mt(`M${x - 48} 140H${x + 48}V146H${x - 48}Z`, CC[1]) + mt(`M${x + 18} 146H${x + 48}V158L${x + 32} 170V214H${x + 18}Z`, CC[2])).join('')}
    ${gird(14, 268, 66, 52)}<path d="M268 66H290V118H268Z" fill="#e9a594" opacity=".75"/><path d="M268 66H290V118H268" stroke="${RED}" stroke-width="2.600" stroke-dasharray="6 4" fill="none"/>
    ${box(38, 118, 64, 6, '#5d6c75')}${mt('M52 134L62 124H78L88 134Z', '#3d4245')}<circle cx="70" cy="127" r="4" fill="#dfe6e8"/>${box(34, 134, 72, 6, '#5d6c75')}${[42, 98].map(x => `<circle cx="${x}" cy="132" r="3" fill="#b7bdbf"/>`).join('')}
    ${box(208, 118, 52, 5, '#5d6c75')}${[216, 228, 240, 252].map(x => `<circle cx="${x}" cy="129" r="5.500" fill="#e09d62"/><circle cx="${n1(x - 1.500)}" cy="127.500" r="1.800" fill="#f6d5b4"/>`).join('')}${box(196, 135, 76, 5, '#5d6c75')}
    ${av(136, 95, 222, 95, RED, 10)}
    ${tg(66, 40, 'とまる ししょう', 70, 127, 13)}${tg(246, 40, 'うごく ししょう', 228, 129, 13)}
    ${cap(256, 214, 'したでも うごきを うける', GN, 18)}`);

  // ---------- みずもれ ----------
  {
    const dr = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -7C4 -1 5 1 5 3.500A5 5 0 0 1 -5 3.500C-5 1 -4 -1 0 -7Z" fill="#3f8fc4"/><circle cx="${n1(x - 1.5 * s)}" cy="${n1(y + 3 * s)}" r="${n1(1.3 * s)}" fill="#fff" opacity=".8"/>`;
    const pan = (x, ok) => `<g transform="translate(${x} 0)">${box(0, 0, 159, 214, '#b9c9cf')}${cloud(38, 26, 0.8, '#93a5ad')}${cloud(122, 22, 0.8, '#93a5ad')}<path d="M14 44l-3 10M34 40l-3 10M56 48l-3 10M104 46l-3 10M126 40l-3 10M148 50l-3 10M22 60l-2 8M120 60l-2 8" stroke="#6a98bd" stroke-width="2.200" stroke-linecap="round"/><path d="M0 160Q50 142 100 156T159 150V214H0Z" fill="#8db49b"/>
      ${mt('M36 146H124V158L110 168V214H50V168L36 158Z', CC[0]) + mt('M96 146H124V158L110 168V214H96Z', CC[2]) + box(36, 146, 88, 5, CC[1]) + box(44, 138, 20, 8, '#3d4245') + box(96, 138, 20, 8, '#3d4245')}${gird(0, 71, 80, 58)}${gird(89, 159, 80, 58)}
      ${ok ? `<path d="M66 80H74Q77 104 80 104T86 80H94V85H90Q88 110 80 110T70 85H66Z" fill="#2e8a63"/><path d="M75.500 86H84.500Q82 99 80 99T75.500 86Z" fill="#6fb3da"/><path d="M8 78h44M106 78h42" stroke="#6fb3da" stroke-width="3" stroke-linecap="round"/>`
        : `<path d="M71 92V138H40Q44 130 52 130Q48 120 56 118Q54 106 64 106Q62 96 71 92ZM89 94V138H122Q120 128 112 130Q114 118 104 118Q106 104 98 106Q98 98 89 94Z" fill="${RUST}"/><path d="M71 112V138H56Q60 126 71 112ZM89 114V138H106Q100 124 89 114Z" fill="#7f4526"/><path d="M72 146H90L92 184Q84 200 82 178Q78 196 74 172Z" fill="#8f7654" opacity=".7"/>` + dr(80, 90) + dr(80, 112) + dr(80, 134)}${dr(80, 64)}${mark(24, 192, ok, 14)}</g>`;
    add('brgj-water', '320 256', 'つぎめから みずが もれると、したの けたが さびる', `
      ${pan(0, 0)}${pan(161, 1)}${box(159, 0, 2.5, 214, WHITE)}
      ${tg(124, 190, 'さび', 108, 126, 14)}${tg(276, 190, 'とめる', 246, 106, 14)}
      ${cap(256, 214, 'みずを とめる くふうも だいじ', GN, 17)}`);
  }

  // ---------- せんろの つぎめ ----------
  add('brgj-rail', '320 250', 'せんろの つぎめにも すきまが あり、しゃりんが とおると おとが なる', `
    ${bg(250, '#dcebee')}${HL('M0 110Q80 88 170 104T320 96V200H0Z')}
    ${box(0, 0, 320, 50, '#eef1ee')}${box(0, 30, 320, 9, GC[0])}${box(0, 48, 320, 8, '#6f7f88')}${mt('M84 56H236L222 76H98Z', '#4a565d')}${box(60, 72, 200, 12, '#5d6c75')}${box(60, 72, 200, 3, '#8d9ca4')}
    <path d="M0 176Q30 164 60 170T130 166T200 170T270 165T320 170V212H0Z" fill="#a39a8b"/><path d="M12 196h8M44 188h6M80 202h8M106 192h6M150 200h8M190 192h6M214 204h8M252 194h6M292 200h8" stroke="#c4bcae" stroke-width="6" stroke-linecap="round"/>
    ${[14, 74, 196, 256].map(x => box(x, 162, 46, 18, '#b7b0a2') + box(x, 162, 46, 4, '#d3cdc0')).join('')}
    ${[[-4, 154], [164, 324]].map(([a, b]) => box(a, 128, b - a, 10, '#8a969c') + box(a, 128, b - a, 3, '#dfe6e8') + box(a, 138, b - a, 17, '#69757c') + box(a, 155, b - a, 7, '#8a5f45')).join('')}
    ${box(114, 140, 90, 13, '#96a3a9')}${box(114, 140, 90, 3, '#c3ced2')}${[124, 142, 176, 194].map(x => `<circle cx="${x}" cy="147" r="4" fill="#4a565d"/><circle cx="${x - 1}" cy="146" r="1.500" fill="#b7bdbf"/>`).join('')}
    <circle cx="159" cy="86" r="42" fill="#5f6d75"/><circle cx="159" cy="86" r="36" fill="#b9c4c8"/><path d="M185 61A36 36 0 1 1 124 95Q170 116 185 61Z" fill="#93a1a7"/><circle cx="159" cy="86" r="13" fill="#5f6d75"/><circle cx="156" cy="83" r="5" fill="#c3ced2"/>
    <path d="M206 120L220 114M208 130L224 130M112 120L98 114M110 130L94 130" stroke="#e5b844" stroke-width="5" stroke-linecap="round"/>
    <g class="lb"><rect x="210" y="66" width="104" height="38" rx="12" fill="#fbdc6a"/>${B(262, 82, 'ガタン', RED, 14.5)}${B(262, 98, 'ゴトン', RED, 14.5)}</g>
    ${tg(160, 192, 'すきま', 159, 133, 15)}
    ${cap(250, 209, 'せんろの つぎめも おなじ', GN, 18)}`);

  // ---------- ざせきで きく ----------
  add('brgj-look', '320 262', 'くるまの せきで みみを すまして、ガタンの かずを かぞえる', `
    ${bg(262, '#d9ccb6')}<path d="M0 0H320V22H0Z" fill="#c7b89e"/>
    <path d="M36 22H284Q294 22 297 32L312 118H8L23 32Q26 22 36 22Z" fill="#4a565d"/><path d="M40 30H280Q287 30 289 38L302 112H18L31 38Q33 30 40 30Z" fill="${SKY}"/>
    <path d="M21 94L25 74H295L299 94Z" fill="#6a98bd"/><path d="M22.400 88Q90 60 160 72T297.600 82L295 70Q230 58 160 66T25 70Z" fill="#a9c9b8"/><path d="M148 72H172L282 112H38Z" fill="#7d8386"/><path d="M159 72h2l4 40h-10z" fill="#fff"/><path d="M97 90.600H223L231 93.800H89Z" fill="#c3ced2"/><path d="M148 66L18 90M172 66L302 90M148 70L18 104M172 70L302 104M124 71V78M92 77V90M54 84V104M196 71V78M228 77V90M266 84V104" stroke="#eef1f2" stroke-width="2.600" fill="none"/>
    <path d="M0 126Q0 112 14 112H306Q320 112 320 126V220H0Z" fill="#8d9ba0"/><path d="M0 190H320V220H0Z" fill="#74848a"/><path d="M212 116V190M4 190H316" stroke="#6d7c82" stroke-width="3"/>
    <path d="M44 100Q44 78 66 78H138Q160 78 160 100L168 206H36Z" fill="#c9634e"/><path d="M58 104Q58 90 70 90H134Q146 90 146 104L150 196H54Z" fill="#e08c79"/>
    ${person(102, 224, 2.9, { ...BOY, legs: false, arm: '<path d="M-6 -21.500L-9 -14L-4.500 -11.500M6 -21.500L12.500 -21L10.500 -28.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-4" cy="-11.200" r="1.900" fill="#f3cfae"/><circle cx="10" cy="-30" r="2.200" fill="#f3cfae"/>' })}
    <path d="M91 154L98 178L93 192M113 154L106 178L111 192" stroke="#36506b" stroke-width="5" fill="none"/>${box(96, 173, 12, 10, '#e5b844')}
    <path d="M80 190H100V208Q90 216 78 208ZM104 190H124L126 208Q114 216 104 208Z" fill="#4a4f5c"/><path d="M36 206H168V220H36Z" fill="#a84c39"/>
    <path d="M144 124q7 6 0 14M152 119q12 11 0 24" stroke="#e5b844" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <g class="lb"><path d="M196 128H302Q312 128 312 138V186Q312 196 302 196H196Q186 196 186 186V166L172 158L186 152V138Q186 128 196 128Z" fill="${WHITE}"/>${B(249, 150, 'ガタン いくつ？', INK, 14.5)}${B(249, 183, '1、2…', RED, 25)}</g>
    ${cap(262, 218, 'なんかい なるかな', GN, 19)}`);

  // ---------- いたに かいて ある こと ----------
  add('brgn-three', '320 262', 'いたに かいて あるのは、はしの なまえ、かわの なまえ、できた とし', `
    ${bg(262, SKY)}${HL('M0 92Q70 66 150 84T320 74V210H0Z')}<path d="M0 118H320V210H0Z" fill="#6a98bd"/><path d="M0 118H320V125H0Z" fill="#8dbbd3"/>${wave([[96, 142], [204, 150], [98, 164]])}
    ${box(0, 96, 320, 7, '#8d9ca4')}${box(0, 96, 320, 2, '#c3ced2')}${rep(13, i => box(8 + i * 25, 102, 4, 98, '#a9b7bd'))}${box(0, 176, 320, 5, '#8d9ca4')}
    ${box(0, 196, 320, 26, '#c9c6ba')}${box(0, 196, 320, 4, '#e0ddd2')}
    ${[54, 160, 266].map(x => shadow(x + 4, 210, 36, 4) + post(x, 58, 208, 48)).join('')}
    ${plateV(54, 82, 'みどりはし', 17)}${plateV(160, 82, 'みどりかわ', 17)}${plateV(266, 72, 'へいせい5ねん', 15)}
    ${tg(54, 26, 'はしの なまえ', null, null, 13)}${tg(160, 26, 'かわの なまえ', null, null, 13)}${tg(266, 26, 'できた とし', null, null, 13)}
    ${cap(262, 220, 'いたに かいて ある こと', '#7a5140', 18)}`);

  // ---------- かんじと ひらがな ----------
  add('brgn-kanji', '320 262', 'みちの はじまりがわは かんじ、おわりがわは ひらがなの いた', `
    ${bg(262, SKY)}${cloud(160, 26, 0.7)}${HL('M0 112Q80 84 170 102T320 92V220H0Z')}<path d="M0 190H320V220H0Z" fill="#6a98bd"/><path d="M0 190H320V196H0Z" fill="#8dbbd3"/>${wave([[120, 208], [176, 206]])}
    <path d="M0 154H70L88 220H0ZM320 154H250L232 220H320Z" fill="#a98f6b"/><path d="M0 150H66L72 164H0ZM320 150H254L248 164H320Z" fill="#8fb583"/>
    <path d="M76 196Q160 120 244 196" stroke="${CC[2]}" stroke-width="15" fill="none"/><path d="M76 193Q160 117 244 193" stroke="${CC[0]}" stroke-width="11" fill="none"/><path d="M106 146V172M132 146V160M188 146V160M214 146V172" stroke="${CC[2]}" stroke-width="7"/>
    ${rail(140, 28, 64, 192, 12)}${deck(138, 14)}
    ${post(42, 54, 142, 40)}${post(278, 54, 142, 40)}${plateV(42, 66, 'かんじ', 17)}${plateV(278, 62, 'ひらがな', 15)}
    ${av(92, 78, 228, 78, TIP, 11)}${tg(160, 54, 'みちの むき', null, null, 14)}
    ${tg(42, 180, 'はじまり', null, null, 15, RED)}${tg(278, 180, 'おわり', null, null, 15, NAVY)}
    ${cap(262, 220, 'かんじと ひらがなで かきわける', '#7a5140', 17)}`);

  // ---------- 4つの かど ----------
  {
    const pt = (x, y) => box(x - 7, y - 5, 16, 14, '#2a2924').replace('/>', ' opacity=".2"/>') + box(x - 8, y - 8, 16, 16, CC[0]) + box(x - 8, y - 8, 16, 4, CC[1]) + box(x + 4, y - 4, 4, 12, CC[2]) + box(x - 3, y - 3, 6, 6, BRZ);
    const pn = (x, y, s, px, py) => `<g class="lb"><path d="M${x} ${y}L${px} ${py}" stroke="${BRZ}" stroke-width="2"/>${box(x - 45, y - 15, 90, 30, '#c4a24a')}${box(x - 43, y - 13, 86, 26, BRZ)}${T(x, y + 5.5, s, 15, WHITE, 'middle', 700)}</g>`;
    add('brgn-four', '320 262', 'うえから みた はし。4つの かどに、かんじ・かわ・ひらがな・できた とし', `
      ${bg(262, '#9cc39a')}<path d="M112 0Q104 60 112 110T106 222H212Q220 160 210 110T214 0Z" fill="#d8c79c"/><path d="M118 0Q110 60 118 110T112 222H206Q214 160 204 110T208 0Z" fill="#6a98bd"/>${wave([[140, 22], [170, 40], [138, 184], [172, 200], [152, 48]])}
      ${box(0, 76, 320, 68, '#c9c6ba')}${box(0, 84, 320, 52, '#7d8386')}${mt('M106 144H214V152H106Z', '#4f7fa8')}<path d="M0 110H320" stroke="#fff" stroke-width="2.600" stroke-dasharray="16 12"/>
      ${box(106, 70, 108, 6, '#e0ddd2')}${box(106, 144, 108, 6, '#e0ddd2')}
      ${tcar(142, 97, 0.68, ...RC, 1)}${tcar(184, 123, 0.68, ...BC2)}
      ${pn(56, 30, 'かんじ', 104, 70)}${pn(56, 190, 'かわ', 104, 150)}${pn(264, 30, 'ひらがな', 216, 70)}${pn(264, 190, 'できた とし', 216, 150)}
      ${pt(104, 72)}${pt(104, 148)}${pt(216, 72)}${pt(216, 148)}
      ${tg(44, 110, 'はじまり', null, null, 15, RED)}${tg(280, 110, 'おわり', null, null, 15, NAVY)}
      ${cap(262, 220, 'おきなわの てびきの れい', '#7a5140', 18)}`);
  }

  // ---------- せんろを またぐ ----------
  add('brgn-road', '320 256', 'せんろを またぐ はしなら、せんろの なまえを かく', `
    ${bg(256, SKY)}${cloud(196, 26, 0.7)}${HL('M0 116Q70 94 150 110T320 102V214H0Z')}<path d="M0 136H320V214H0Z" fill="#8fbd8f"/>
    <path d="M190 128H214L262 214H142Z" fill="#b8a88c"/><path d="${rep(8, i => { const t = (i + 0.3) / 8, y = 128 + 86 * t * t + 4 * t, k = (y - 128) / 86; return `M${n1(192 - 36 * k)} ${n1(y)}H${n1(212 + 36 * k)}`; })}" stroke="#8a6449" stroke-width="4.500"/><path d="M196 128L170 214M208 128L234 214" stroke="#dfe6e8" stroke-width="4"/>
    <g transform="translate(202 196) scale(1.3)"><path d="M-19 0V-34Q-19 -44 -9 -44H9Q19 -44 19 -34V0Z" fill="#f1efe6"/><path d="M8 -44H9Q19 -44 19 -34V0H8Z" fill="#d3d4cb"/><path d="M-19 -14H19V-6H-19Z" fill="${GC[0]}"/><path d="M-15 -36H-2V-19H-15ZM2 -36H15V-19H2Z" fill="#5d7f93"/><path d="M-15 0H15V6H-15Z" fill="${INK}"/><circle cx="-13" cy="-3" r="2.400" fill="#f2cf6b"/><circle cx="13" cy="-3" r="2.400" fill="#f2cf6b"/></g>
    ${box(0, 118, 112, 96, CC[0])}${box(98, 118, 14, 96, CC[2])}${box(0, 118, 112, 6, CC[1])}${box(292, 118, 28, 96, CC[0])}${box(292, 118, 6, 96, CC[1])}
    ${rail(100, 22, 96, 224, 11)}${deck(98, 20)}${car(262, 100, 0.9, ...RC, -1)}
    ${post(74, 26, 100, 44)}${plateV(74, 33, '○○せん', 12)}
    <path d="M74 94L18 130H140Z" fill="#fff" opacity=".45"/>${plateH(18, 132, 122, 52, '○○せん', 24)}
    ${cap(256, 214, 'またぐ ものの なまえを かく', '#7a5140', 18)}`);

  // ---------- はじまりと おわり ----------
  {
    const R = 'M40 164Q112 44 176 112T286 70', hs = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${box(-10, -12, 20, 12, '#f6ecd6') + box(4, -12, 6, 12, '#dccbab') + mt('M-13 -11L0 -22L13 -11Z', c) + box(-6, -8, 6, 5, '#8fb8cb')}</g>`;
    const flag = (x, y, c, d) => shadow(x, y, 9, 3) + box(x - 1.5, y - 44, 3, 44, '#8a6449') + mt(`M${x + 1} ${y - 44}H${x + 28}L${x + 21} ${y - 35}L${x + 28} ${y - 26}H${x + 1}Z`, c) + mt(`M${x + 1} ${y - 30}H${x + 25}L${x + 28} ${y - 26}H${x + 1}Z`, d);
    add('brgn-start', '320 250', 'みちには、はじまりと おわりが ある', `
      ${bg(250, '#9cc39a')}<path d="M0 0H320V30Q240 14 160 28T0 24Z" fill="${SKY}"/><path d="M0 24Q60 4 110 26Q180 6 240 22Q290 10 320 24V44H0Z" fill="#84b492"/><path d="M190 214Q250 190 320 196V214ZM0 60Q50 44 90 60T60 104T0 110Z" fill="#b2d1a0"/>
      <path d="M196 34Q214 70 200 104T226 214" stroke="#d8c79c" stroke-width="32" fill="none"/><path d="M196 30Q214 70 200 104T226 216" stroke="#6a98bd" stroke-width="24" fill="none"/>${wave([[198, 58, 0.8], [208, 160, 0.8], [214, 186, 0.8]])}
      <path d="${R}" stroke="#6b7276" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M178 114Q198 132 222 124" stroke="#dcd4c0" stroke-width="27" fill="none"/><path d="${R}" stroke="#8a9093" stroke-width="19" fill="none" stroke-linecap="round"/><path d="${R}" stroke="#fff" stroke-width="2" stroke-dasharray="9 8" fill="none"/>
      ${hs(26, 134, '#c9634e')}${hs(86, 176, '#6f8fa8')}${hs(110, 158, '#c9634e', 0.9)}${hs(144, 150, '#7fa08a', 0.9)}${hs(116, 56, '#6f8fa8', 0.7)}${hs(246, 66, '#c9634e', 0.8)}${tree(154, 72, 0.6)}${tree(172, 82, 0.5)}${fir(240, 192, 0.8)}${fir(268, 182, 0.9)}${fir(292, 166, 0.8)}
      ${av(62, 116, 88, 82, TIP, 8)}${av(244, 156, 274, 128, TIP, 8)}
      <circle cx="40" cy="164" r="9" fill="${RED}" stroke="${WHITE}" stroke-width="3"/><circle cx="286" cy="70" r="9" fill="${BLU}" stroke="${WHITE}" stroke-width="3"/>${flag(40, 164, RED, '#a94f3d').replace(/^<ellipse[^>]*>/, '')}${flag(286, 70, BLU, '#2f5f8a').replace(/^<ellipse[^>]*>/, '')}
      ${tg(48, 190, 'はじまり', null, null, 15, RED)}${tg(278, 94, 'おわり', null, null, 15, NAVY)}
      ${cap(250, 208, 'みちには むきが ある', '#7a5140', 18)}`);
  }

  // ---------- ばし と はし ----------
  add('brgn-hashi', '320 256', 'よむ ときは みどりばし、いたには みどりはし', `
    ${bg(256, SKY)}${cloud(196, 30, 0.6)}${HL('M0 112Q80 86 160 104T320 94V210H0Z')}<path d="M0 134H320V210H0Z" fill="#6a98bd"/><path d="M0 134H320V141H0Z" fill="#8dbbd3"/>${wave([[18, 156], [150, 160], [190, 172]])}
    ${box(0, 122, 320, 7, '#8d9ca4')}${box(0, 122, 320, 2, '#c3ced2')}${rep(12, i => box(10 + i * 28, 128, 4, 66, '#a9b7bd'))}${box(0, 190, 320, 24, '#c9c6ba')}${box(0, 190, 320, 4, '#e0ddd2')}
    ${shadow(84, 207, 28, 4)}${stand([84, 206], 1.95, { ...KID, happy: true, head: -4, armN: [[1, -13], [9, -14], [17, -17]] })}
    ${shadow(256, 208, 58, 5)}${post(252, 42, 206, 74)}${plateV(252, 56, 'みどりはし', 24, WHITE, 42)}${B(252, 56 + 4 + 25 * 3.86, 'は', GOLD, 24)}
    <g class="lb"><path d="M24 22H160Q172 22 172 34V54Q172 66 160 66H122L110 86L102 66H24Q12 66 12 54V34Q12 22 24 22Z" fill="${WHITE}"/><text class="tx" x="92" y="52" text-anchor="middle" style="font-size:21px;letter-spacing:0;font-weight:700">「みどり<tspan fill="${RED}" style="fill:${RED}">ば</tspan>し」</text></g>
    ${cap(256, 214, '「ばし」でも「はし」と かく', '#7a5140', 18)}`);

  // ---------- いた あり・なし ----------
  {
    const ent = (x, on, c) => `<g transform="translate(${x} 0)">${box(0, 0, 159, 214, c)}${HL('M0 88Q40 66 84 80T159 74V130H0Z')}<path d="M0 104H159V214H0Z" fill="#6a98bd"/><path d="M0 104H159V110H0Z" fill="#8dbbd3"/><path d="M0 176H159V214H0Z" fill="#8fb583"/><path d="M68 104H91L139 214H20Z" fill="#c9c6ba"/><path d="M71 104H88L127 214H32Z" fill="#7d8386"/><path d="M79 104h1l.6 16h-2.200zM78.200 130h2.600l.8 24h-4.200zM77 168h5l1.400 46h-7.800z" fill="#fff"/>
      <path d="M68 98L28 128M68 101L28 158M91 98L131 128M91 101L131 158M60 104V116M48 113V138M99 104V116M111 113V138" stroke="${on ? '#eef1f2' : '#dfe6e8'}" stroke-width="3"/>${[27, 132].map(p => shadow(p + 2, 197, 22, 4) + post(p, 98, 196, 34)).join('')}${on ? plateV(27, 112, '○○はし', 14) + plateV(132, 112, '○○かわ', 14) : ''}</g>`;
    add('brgn-rule', '320 256', 'いたが ある はしと、いたの ない はしが ある', `
      ${ent(0, 1, SKY)}${ent(161, 0, '#dcebee')}${box(159, 0, 2.5, 214, WHITE)}
      ${cloud(80, 58, 0.5)}${cloud(240, 60, 0.5)}${tg(80, 28, 'いた あり', null, null, 17)}${tg(241, 28, 'いた なし', null, null, 17)}
      ${cap(256, 214, 'いたの ない はしも ある', '#7a5140', 18)}`);
  }

  // ---------- トンネルと ビル ----------
  add('brgn-same', '320 256', 'トンネルの うえの なまえの いたと、ビルの ていそ', `
    ${box(0, 0, 160, 214, SKY)}<path d="M0 66Q30 22 84 20T160 52V214H0Z" fill="#6fa57f"/><path d="M0 66Q30 22 84 20T160 52V64Q124 32 84 32T0 80Z" fill="#8fbd8f"/>${fir(20, 50, 0.7)}${fir(146, 44, 0.7)}
    <path d="M12 190V62H148V190Z" fill="${CC[0]}"/><path d="M8 56H152V65H8Z" fill="${CC[1]}"/><path d="M12 65H148V69H12Z" fill="${CC[2]}"/><path d="M28 190V152A52 48 0 0 1 132 152V190Z" fill="${CC[2]}"/><path d="M36 190V152A44 41 0 0 1 124 152V190Z" fill="#3d4245"/><path d="M62 190V160A18 17 0 0 1 98 160V190Z" fill="#2c3134"/><path d="M54 124h8M98 124h8" stroke="#f2cf6b" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 190H160V214H0Z" fill="#8fb583"/><path d="M36 190H124L144 214H16Z" fill="#7d8386"/><path d="M79 190h2l.8 24h-3.600z" fill="#fff"/>${plateH(38, 74, 84, 24, 'トンネル', 16)}
    <g transform="translate(162 0)">${box(0, 0, 158, 214, '#dcebee')}${cloud(30, 24, 0.5)}${box(14, 30, 144, 166, '#d6c8b4')}${box(14, 30, 144, 6, '#ece2d2')}${rep(6, i => box(28 + i % 3 * 42, 46 + Math.floor(i / 3) * 36, 32, 24, '#7fa6bd') + mt(`M${28 + i % 3 * 42} ${70 + Math.floor(i / 3) * 36}v-24h16z`, '#a9c9d9'))}${box(14, 122, 144, 74, '#b9a88f')}${box(14, 122, 144, 5, '#d6c8b4')}
    ${box(100, 134, 48, 62, '#4a565d')}${box(104, 138, 19, 58, '#8fb8cb')}${box(125, 138, 19, 58, '#8fb8cb')}${box(119, 164, 2, 12, WHITE)}${box(127, 164, 2, 12, WHITE)}${box(92, 128, 64, 7, '#c9634e')}
    ${box(0, 194, 158, 20, '#c9c6ba')}${box(0, 194, 158, 4, '#e0ddd2')}${box(22, 150, 68, 36, '#efece4')}${box(24, 152, 64, 32, '#6f7376')}${B(56, 174, 'ていそ', WHITE, 17)}</g>
    ${box(159, 0, 2.5, 214, WHITE)}
    ${cap(256, 214, 'いりぐちで さがして みよう', '#7a5140', 18)}`);

  // ---------- おとなと さがす ----------
  add('brgn-look', '320 262', 'おとなと こどもが ほどうで はしらの いたを みて いる', `
    ${bg(262, SKY)}${cloud(44, 34, 0.8)}${cloud(196, 26, 0.6)}${HL('M0 106Q80 78 170 96T320 88V200H0Z')}<path d="M0 128H320V190H0Z" fill="#6a98bd"/><path d="M0 128H320V135H0Z" fill="#8dbbd3"/>${wave([[16, 150], [196, 156], [292, 148]])}
    ${box(0, 116, 236, 7, '#8d9ca4')}${box(0, 116, 236, 2, '#c3ced2')}${rep(9, i => box(8 + i * 26, 122, 4, 64, '#a9b7bd'))}
    ${box(0, 180, 320, 42, '#d3c6ae')}<path d="M0 180H320V184H0Z" fill="#e6dcc8"/><path d="M40 184L26 222M100 184L92 222M160 184V222M220 184L228 222M280 184L294 222" stroke="#bfb196" stroke-width="2"/>
    ${shadow(262, 207, 40, 5)}${post(258, 58, 204, 56)}${plateV(258, 72, 'みどりはし', 19)}
    ${shadow(72, 211, 26, 4)}${shadow(142, 213, 24, 4)}
    ${stand([72, 210], 2.45, { top: '#5f9f7f', bottom: '#5a5f70', hair: '#3f3a36', happy: true, armN: [[1, -13], [5, -7], [10, -3]] })}${stand([142, 212], 1.65, { ...KID, head: -10, happy: true, armN: POINT })}
    <path d="M176 142L238 120" stroke="${NAVY}" stroke-width="2.400" stroke-dasharray="6 5"/>
    ${cap(262, 220, 'おとなと いっしょに さがそう', '#7a5140', 18)}`);

  // ---------- まるたと つる ----------
  {
    const MU = { robe: '#c4a06c', obi: '#8a6449', hair: '#3f3a36' }, cy = (x, d = 0) => 104 + d + 26 * (1 - ((x - 80) / 54) ** 2), V = '#6f8a4a', V2 = '#4f6a35';
    const val = c => `<path d="M0 0H159V214H0Z" fill="${c}"/><path d="M0 92Q40 58 80 78T159 66V214H0Z" fill="#b4cfb4"/><path d="M52 214L66 150H94L108 214Z" fill="#8fc0dc"/><path d="M70 160q5 -3 10 0t10 0M64 184q6 -3 12 0t12 0M60 204q6 -3 12 0t12 0" stroke="#e6f3f8" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M0 104H32L46 140L52 176L62 214H0ZM159 104H128L114 140L108 176L98 214H159Z" fill="#a98f6b"/><path d="M32 104L46 140L52 176L62 214H46L36 172L22 104Z" fill="#8f7654"/><path d="M128 104L114 140L108 176L98 214H112L122 172L138 104Z" fill="#c2a87f"/><path d="M0 100H32L35 112Q26 118 18 111T0 114ZM159 100H128L125 112Q134 118 142 111T159 114Z" fill="#7fae74"/>`;
    add('brgh-log', '320 256', 'たにに まるたを わたした はしと、つるで つった はし', `
      ${val(SKY)}${fir(12, 102, 1.1)}${fir(148, 102, 1.2)}
      <path d="M18 104L140 94A8 9 0 0 1 142 111L18 121Z" fill="#a8764a"/><path d="M18 104L140 94V100L18 110Z" fill="#c4956a"/><path d="M18 116L142 106V111L18 121Z" fill="#83583a"/><ellipse cx="18" cy="112.500" rx="6" ry="8.500" fill="#e3c08f"/><ellipse cx="18" cy="112.500" rx="3" ry="4.600" fill="none" stroke="#a8764a" stroke-width="1.400"/><path d="M50 108l14 -1M84 107l18 -1.500M108 100l12 -1" stroke="#83583a" stroke-width="1.600" stroke-linecap="round"/>
      ${stand([76, 99], 0.95, { ...MU, armN: [[1, -13], [8, -13], [14, -15]] })}
      <g transform="translate(161 0)">${val('#dcebee')}${tree(18, 104, 1.15)}${tree(143, 104, 1.15)}
      <path d="M26 82Q80 142 134 82" stroke="${V2}" stroke-width="3" fill="none"/>${stand([82, 128], 0.95, { ...MU, robe: '#a9785a', obi: '#e3cf9c', armN: [[1, -13], [6, -11], [10, -10]] })}
      <path d="${[34, 45, 56, 68, 80, 92, 104, 115, 126].map(x => `M${x} ${n1(cy(x, -22) + 2)}L${x + 4} ${n1(cy(x))}L${x + 9} ${n1(cy(x + 9, -22) + 2)}`).join('')}" stroke="${V}" stroke-width="1.700" fill="none"/>
      <path d="M26 104Q80 156 134 104" stroke="#83583a" stroke-width="7" fill="none"/><path d="M26 102Q80 154 134 102" stroke="#c4956a" stroke-width="4.500" stroke-dasharray="5 1.500" fill="none"/>
      <path d="M12 74L26 82Q80 134 134 82L148 74" stroke="${V}" stroke-width="4.500" fill="none"/><path d="M26 80V106M134 80V106" stroke="#8a6449" stroke-width="5" stroke-linecap="round"/><path d="M50 98q-6 2 -6 -4q6 -1 6 4zM98 104q2 -6 7 -3q-1 5 -7 3zM118 93q-2 -6 4 -6q2 5 -4 6z" fill="#5f9f7f"/></g>
      ${box(159, 0, 2.5, 214, WHITE)}${tg(80, 28, 'まるた', null, null, 16)}${tg(241, 28, 'つる', null, null, 16)}
      ${cap(256, 214, 'はじめは まるたと つる', '#7a5140', 18)}`);
  }
})();
