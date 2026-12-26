// 場面の図：にじ（にじって なに？／にじは どうして あめの あとに でるの？）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const C = ['#d9604f', '#ec9f55', '#f1cd59', '#6cb585', '#5f9fd0', '#8b7cc4'];
  const f = n => +n.toFixed(1), pt = p => `${f(p[0])} ${f(p[1])}`, line = a => 'M' + a.map(pt).join('L');
  const D = Math.PI / 180;
  const sky = (id, h, a = '#7fb4d8', b = '#e6f1ee') => `<defs><linearGradient id="${id}-s" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id}-s)"/>`;
  // 丘 2だん。y は奥の丘の高さ
  const hills = (y, h, a = '#a5cf90', b = '#8cbf78') => `<path d="M0 ${y}Q80 ${y - 12} 170 ${y - 2}T320 ${y - 6}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y + 4} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  // にじの弧。rev でいろを さかさまに
  const bow = (x, y, R, w = 5, o = .85, rev = 0) => `<g fill="none" opacity="${o}" stroke-width="${f(w + .4)}">${(rev ? [...C].reverse() : C).map((c, i) => { const r = f(R - i * w); return `<path d="M${f(x - r)} ${y}A${r} ${r} 0 0 1 ${f(x + r)} ${y}" stroke="${c}"/>`; }).join('')}</g>`;
  const ring = (x, y, R, w, o) => `<g fill="none" opacity="${o}" stroke-width="${f(w + .4)}">${C.map((c, i) => `<circle cx="${x}" cy="${y}" r="${f(R - i * w)}" stroke="${c}"/>`).join('')}</g>`;
  const rain = (a, c = '#5f97c4', l = 12, w = 2.2) => `<path d="${a.map(([x, y]) => `M${x} ${y}l${f(-l * .28)} ${l}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rcloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 -22 -24 -28 -15 -18C-8 -36 20 -34 24 -16C38 -22 50 -8 44 2C54 6 50 14 42 14Z" fill="#bcc8d2"/><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 3 -26 7 -12 3C2 9 26 8 44 2C54 6 50 14 42 14Z" fill="#94a4b3"/></g>`;
  const ray = (d, c = '#f6d673', w = 4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="9 7" fill="none"/>`;
  const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#4f9a78"/><path d="M${x - 4.5} ${y}l3.500 3.600 6 -7" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ng = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#c9634e"/><path d="M${x - 3.8} ${y - 3.8}l7.600 7.600m0 -7.600l-7.600 7.600" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`;
  // よこむきの子（右むき）。目は (x+3.3s, y-31.8s)
  const kid = (x, y, s, o = {}) => {
    const { top = '#e0b24c', flip = 1, walk = 0, arm = 'M0 -20.500L2.500 -12.500', hand = [2.6, -11.8], tilt = -12, extra = '', bottom = '#4f6f8c', hair = '#5a4334' } = o;
    return `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})">${walk ? `<path d="M-3 -14L-7 -2.500M2 -14L6 -2.500" stroke="${bottom}" stroke-width="4.600" stroke-linecap="round"/><path d="M-8 -.8h4M5.500 -.8h4.500" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>` : `<path d="M-4 -14H4.200L3.600 -2H-3.400Z" fill="${bottom}"/><path d="M-3.600 -3H3.600Q7 -2.600 7 0H-3.600Z" fill="${INK}"/>`}<path d="M-3.500 -24H3.500Q6 -22 6 -12.500Q0 -11 -5.500 -12.500Q-6 -22 -3.500 -24Z" fill="${top}"/><g transform="rotate(${tilt} 0 -25)"><path d="M7.400 -33q4 2 .6 4z" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M6.500 -36.500C3 -42 -9 -42 -9.300 -31C-9.300 -26 -6 -23.300 -3 -23C-4 -27 -3.400 -29.500 -1.500 -31C-1.200 -34.500 3 -35 6.500 -36.500Z" fill="${hair}"/><circle cx="4.600" cy="-31" r="1.100" fill="${INK}"/><circle cx="2.800" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M4.600 -26.600q1.600 .8 2.600 -.4" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g><path d="${arm}" stroke="${INK}" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".16"/><path d="${arm}" stroke="${top}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="${hand[0]}" cy="${hand[1]}" r="2" fill="#f3cfae"/>${extra}</g>`;
  };
  const UP = { arm: 'M0 -20.500L11 -23', hand: [11.6, -23.2] };
  // うしろむきの子
  const back = (x, y, s, o = {}) => {
    const { top = '#6a98bd', hair = '#5a4334', bottom = '#4f6f8c', long = 0, arms = 'M-6 -21.500L-8.600 -13.500M6 -21.500L8.600 -13.500', hands = [[-8.9, -12.2], [8.9, -12.2]], legs = 1 } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${legs ? `<path d="M-5.600 -14H5.600L5 -1.500H.8L0 -10L-.8 -1.500H-5Z" fill="${bottom}"/><path d="M-4.600 -1.200h2.800M1.800 -1.200h2.800" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/>` : ''}<path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/><circle cx="-8.400" cy="-30.500" r="1.900" fill="#e8b993"/><circle cx="8.400" cy="-30.500" r="1.900" fill="#e8b993"/><path d="${long ? 'M-8.700 -32C-9.600 -26 -9 -20 -7.500 -18H7.500C9 -20 9.600 -26 8.700 -32Z' : 'M-4 -26H4V-22.500Q0 -21.500 -4 -22.500Z'}" fill="${long ? hair : '#e8b993'}"/><circle cy="-31.800" r="8.800" fill="${hair}"/><path d="M-5.500 -36Q-2 -39.500 3 -38" stroke="#fff" stroke-width="1.500" opacity=".18" fill="none" stroke-linecap="round"/><path d="${arms}" stroke="${top}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${hands.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.900" fill="#f3cfae"/>`).join('')}</g>`;
  };
  // 大きな水玉
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f9cc6"/><circle cx="${f(x - r * .03)}" cy="${f(y - r * .03)}" r="${f(r * .95)}" fill="#8fc1de"/><circle cx="${f(x - r * .09)}" cy="${f(y - r * .1)}" r="${f(r * .82)}" fill="#a9d3e8"/>`;
  const shine = (x, y, r) => `<path d="M${f(x - r * .72)} ${f(y + r * .05)}A${f(r * .72)} ${f(r * .72)} 0 0 1 ${f(x - r * .56)} ${f(y - r * .45)}" stroke="#fff" stroke-width="${f(Math.max(1.4, r * .08))}" stroke-linecap="round" fill="none" opacity=".75"/>`;
  const bead = (x, y, r, c = '#8fc1de') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${f(x - r * .3)}" cy="${f(y - r * .35)}" r="${f(r * .32)}" fill="#fff" opacity=".85"/>`;
  // 光の道すじを屈折の式でもとめる。b は中心からのずれ（上が＋）、k は中ではねかえる回数
  const trace = (cx, cy, r, b, n, k, out = 80) => {
    let d = [1, 0], p = [cx - r * Math.sqrt(1 - b * b), cy - r * b];
    const P = [p], bend = (m, e) => { const c = -(d[0] * m[0] + d[1] * m[1]), g = e * c - Math.sqrt(1 - e * e * (1 - c * c)); d = [e * d[0] + g * m[0], e * d[1] + g * m[1]]; };
    const N = () => [(p[0] - cx) / r, (p[1] - cy) / r];
    bend(N(), 1 / n);
    for (let i = 0; i <= k; i++) {
      const m = N(), t = -2 * r * (d[0] * m[0] + d[1] * m[1]);
      p = [p[0] + d[0] * t, p[1] + d[1] * t]; P.push(p);
      const q = N(), a = d[0] * q[0] + d[1] * q[1];
      if (i < k) d = [d[0] - 2 * a * q[0], d[1] - 2 * a * q[1]];
      else { bend(q.map(v => -v), n); P.push([p[0] + d[0] * out, p[1] + d[1] * out]); }
    }
    return P;
  };
  const poly = (a, c, w, more = '') => `<path d="${line(a)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${more}/>`;
  const beam = (a, w = 6) => poly(a, '#fff3b8', w + 5, ' opacity=".55"') + poly(a, '#fffdf0', w);
  const Y = '#f3cd55';
  const spark = (x, y, r, c = '#fff6c9') => `<path d="${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `M${f(x + r * .5 * Math.cos(a * D))} ${f(y + r * .5 * Math.sin(a * D))}L${f(x + r * Math.cos(a * D))} ${f(y + r * Math.sin(a * D))}`).join('')}" stroke="${c}" stroke-width="2.600" stroke-linecap="round"/>`;

  // ---------- にじって なに？ ----------
  {
    const cx = 178, cy = 104, r = 80, b = .861, e = trace(cx, cy, r, b, 1.33, 0)[0];
    const ends = C.map((c, i) => trace(cx, cy, r, b, 1.27 + i * .05, 0));
    add('rb-colors', '320 226', 'しろいひかりには、いろいろないろがまざっている。いろによってまがるかくどがちがうので、いろにわかれる。あおやむらさきは、あかよりすこしおおきくまがる', `${sky('rb-colors', 226, '#6fa3c8', '#d3e6ea')}${hills(196, 226)}
      ${bead(26, 96, 8)}${bead(60, 150, 11)}${bead(296, 40, 9)}${bead(284, 182, 7)}${bead(20, 172, 5)}
      ${ball(cx, cy, r)}${beam([[-10, e[1]], e])}
      ${poly([e, [e[0] + 96, e[1]]], '#fffdf0', 1.6, ' stroke-dasharray="4 5"')}
      ${ends.map((p, i) => poly([p[0], p[1]], C[i], 6.4)).join('')}<circle cx="${f(e[0])}" cy="${f(e[1])}" r="4.500" fill="#fffdf0"/>
      ${shine(cx, cy, r)}
      ${tag(56, 14, 'しろい ひかり', 56, 35)}
      ${tag(290, 78, 'あか', ...ends[0][1].map(f))}${tag(276, 158, 'むらさき', ...ends[5][1].map(f))}
      ${tag(150, 211, 'あおや むらさきは よく まがる', null, null, 13)}`);
  }
  {
    const ex = 80, ey = 126, a = 20 * D, L = 132, R = L * Math.tan(42 * D), cx = ex + L * Math.cos(a), cy = ey + L * Math.sin(a);
    const P = t => { const u = Math.cos(t * D) * R, v = Math.sin(t * D) * 34; return [cx + Math.sin(a) * u + Math.cos(a) * v, cy - Math.cos(a) * u + Math.sin(a) * v]; };
    const ds = [0, 32, 62, -28, -54, -78, 88].map(P);
    const el = (o, id) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="34" ry="${f(R)}" transform="rotate(20 ${f(cx)} ${f(cy)})" fill="none" stroke="${C[0]}" stroke-width="5" opacity="${o}"${id}/>`;
    add('rbw-cone', '320 246', 'おなじいろをおくってくるあめつぶは、たいようとあたまをむすぶせんのまわりに、ぐるりとえんすいのかたちにならんでいる', `${sky('rbw-cone', 246, '#8db4cd', '#e8f0e6')}<path d="M170 0H320V210H150Z" fill="#8296a8" opacity=".25"/>${rcloud(208, 10, .9)}${rcloud(290, 14, 1.1)}
      ${rain([[180, 40], [212, 60], [284, 50], [306, 92], [296, 136], [204, 96], [300, 176], [170, 84]], '#7fa9c6')}
      <clipPath id="rbw-cone-c"><path d="M0 0H320V196H0Z"/></clipPath>
      <g clip-path="url(#rbw-cone-c)"><path d="M${ex} ${ey}L${pt(P(4))}L${pt(P(90))}L${pt(P(176))}Z" fill="#fff3b8" opacity=".45"/></g>
      ${hills(200, 246)}
      ${el(.28, ' stroke-dasharray="5 6"')}<g clip-path="url(#rbw-cone-c)">${el(1, '')}</g>
      ${sun(18, 103.4, 11)}${poly([[32, 108.5], [ex - 14, ey - 5]], '#e9b93c', 2.4, ' stroke-dasharray="6 5"')}${poly([[ex + 6, ey + 2], [cx + 62, cy + 62 * Math.tan(a)]], '#fffdf0', 2.2, ' stroke-dasharray="6 5"')}
      ${ds.map(p => poly([p, [ex + 7, ey]], C[0], 1.8, ' opacity=".75"')).join('')}${ds.map(p => bead(f(p[0]), f(p[1]), 6.5)).join('')}
      ${shadow(74, 203, 16)}${kid(74, 203, 2.42, { top: '#6a98bd' })}
      ${tag(104, 34, 'わの うえの あめつぶ', ...ds[3].map(f))}${tag(116, 230, 'みんな おなじ いろ', null, null, 13)}`);
  }
  add('rbw-friend', '320 242', 'となりにたっているひとのにじは、べつのあめつぶからきたひかりでできている。ふたりはべつべつのにじをみている', `${sky('rbw-friend', 242, '#86b3cf', '#e6f0ea')}${cloud(276, 26, .9)}${rain([[20, 40], [62, 24], [160, 18], [226, 30], [300, 74], [16, 112], [160, 84], [304, 130]], '#a9c8da')}
      ${bow(118, 176, 104, 5, .92)}${bow(206, 176, 104, 5, .6)}
      ${hills(178, 242)}
      ${poly([[43, 107], [116, 128]], '#3f77a5', 2.4, ' stroke-dasharray="6 5"')}${poly([[281, 107], [208, 128]], '#b9742f', 2.4, ' stroke-dasharray="6 5"')}
      ${bead(43, 107, 7)}${bead(281, 107, 7)}
      ${shadow(118, 207, 17)}${shadow(206, 207, 17)}${back(118, 207, 2)}${back(206, 207, 2, { top: '#e09d62', long: 1, hair: '#7a5238', bottom: '#8a6a52' })}
      ${tag(54, 28, 'じぶんの にじ', 78, 82)}${tag(258, 52, 'ともだちの にじ', 253, 87)}
      ${tag(162, 227, 'めに くる あめつぶが べつ', null, null, 12)}`);
  {
    const pane = (x, id, dx, o) => `<clipPath id="rbw-two-eyes-${id}"><rect x="${x}" y="10" width="146" height="168" rx="10"/></clipPath><g clip-path="url(#rbw-two-eyes-${id})"><rect x="${x}" y="10" width="146" height="168" fill="#b5d6e2"/><path d="M${x} 112q74 -16 146 0v70h-146z" fill="#a5cf90"/>${tree(x + 73, 116, 1.7)}${bow(x + 73 + dx, 116, 56, 4.4, .88)}<path d="M${x} 116h146v64h-146z" fill="#8cbf78"/><path d="M${x + 73} 14V126" stroke="#fffdf8" stroke-width="2" stroke-dasharray="4 5"/>${back(x + 73, 216, 2.2, o)}</g>`;
    add('rbw-two-eyes', '320 216', 'みぎめとひだりめは、すこしはなれているので、ちがうあめつぶのひかりをみている。にじのいちがすこしずれる', `<rect width="320" height="216" fill="#cfe0dc"/>
      ${pane(9, 'a', -11, { arms: 'M-6 -21.500L-9 -13.500M6 -21L13 -23.500L10 -30', hands: [[9.4, -31]] })}${pane(165, 'b', 11, { arms: 'M6 -21.500L9 -13.500M-6 -21L-13 -23.500L-10 -30', hands: [[-9.4, -31]] })}
      ${arrow(24, 36, -90, 26, '#e09d62', 7)}${arrow(296, 36, 90, 26, '#e09d62', 7)}
      ${tag(82, 197, 'ひだりめ だけ', null, null, 13)}${tag(238, 197, 'みぎめ だけ', null, null, 13)}`);
  }
  add('rbw-no-end', '320 220', 'にじのはしにいっても、そこにはなにもない。あるくと、あたらしいあめつぶのあたらしいにじがみえる', `${sky('rbw-no-end', 220, '#7fb4d8', '#eaf3ea')}${cloud(40, 34, .9)}${rcloud(280, 10, .9)}${rain([[214, 34], [246, 46], [286, 40], [306, 62], [262, 78]], '#8fb6cf')}
      <path d="M150 168L200 118L236 150L276 108L320 152V180H150Z" fill="#a9c6bf"/>
      ${bow(182, 172, 104, 5, .3)}${bow(262, 172, 104, 5, .9)}
      ${hills(172, 220)}
      <path d="M-10 214Q70 176 150 188T320 180" stroke="#d9c79c" stroke-width="9" fill="none"/>
      <ellipse cx="96" cy="188" rx="19" ry="6" fill="#fff6c9" opacity=".8"/><path d="M88 188l-2 -6M94 189l0 -7M101 188l2 -6" stroke="#6fa562" stroke-width="1.800" stroke-linecap="round"/>
      ${shadow(54, 196, 15)}${kid(54, 196, 1.75, { top: '#6a98bd', walk: 1, arm: 'M0 -20.500L10 -17.500', hand: [10.6, -17.4] })}
      ${arrow(150, 92, 90, 34, '#e09d62', 8)}
      ${tag(152, 208, 'はしには なにも ない', 98, 188)}${tag(82, 62, 'あるくと にじも うごく', null, null, 12)}`);
  {
    const seven = ['#d9604f', '#ec9f55', '#f1cd59', '#6cb585', '#5f9fd0', '#4a69a8', '#8b7cc4'];
    const mix = (h, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
    add('rbw-continuous', '320 246', 'にじのいろは7つのはこにわかれているのではなく、すこしずつかわりながらつながっている。7つよりずっとおおい', `<rect width="320" height="92" fill="#f0e0cb"/><rect y="78" width="320" height="8" fill="#c99f73"/><rect y="86" width="320" height="6" fill="#a98057"/>
      ${seven.map((c, i) => `<path d="M${24 + i * 34} 48l6 -7h26l-5 7z" fill="${c}"/><path d="M${24 + i * 34} 48l6 -7h26l-5 7z" fill="#fff" opacity=".35"/><rect x="${24 + i * 34}" y="48" width="27" height="30" fill="${c}"/><path d="M${51 + i * 34} 48l5 -7v29l-5 8z" fill="${mix(c, .78)}"/>`).join('')}
      <defs><radialGradient id="rbw-continuous-g" gradientUnits="userSpaceOnUse" cx="160" cy="300" r="186"><stop offset=".72" stop-color="#8b7cc4" stop-opacity="0"/><stop offset=".75" stop-color="#8b7cc4"/><stop offset=".8" stop-color="#4a69a8"/><stop offset=".84" stop-color="#5f9fd0"/><stop offset=".88" stop-color="#6cb585"/><stop offset=".92" stop-color="#f1cd59"/><stop offset=".95" stop-color="#ec9f55"/><stop offset=".985" stop-color="#d9604f"/><stop offset="1" stop-color="#d9604f" stop-opacity="0"/></radialGradient></defs>
      <rect y="92" width="320" height="154" fill="#a9d0e4"/>${cloud(34, 128, .8)}${cloud(292, 134, .7)}
      <circle cx="160" cy="300" r="186" fill="url(#rbw-continuous-g)"/><path d="M0 218Q90 204 180 214T320 210V246H0Z" fill="#8cbf78"/>
      ${tag(146, 21, '7つの はこ', null, null, 13)}${ng(290, 60)}${tag(160, 181, 'すこしずつ かわる', null, null, 13)}${ok(242, 181)}${tag(160, 230, 'いろは 7つより ずっと おおい', null, null, 13)}`);
  }
  {
    const wave = (x, y, L, n, A, c) => { let d = `M${x} ${y}`; for (let i = 0; i < n * 2; i++) d += `q${L / 4} ${(i % 2 ? 2 : -2) * A} ${L / 2} 0`; return `<path d="${d}" stroke="#fff" stroke-width="9" opacity=".55" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`; };
    const meas = (a, b, y, t) => `<path d="M${a} ${y}H${b}M${a} ${y - 4}V${t}M${b} ${y - 4}V${t}" stroke="${INK}" stroke-width="1.500"/><path d="M${a} ${y}l5 -3v6zM${b} ${y}l-5 -3v6z" fill="${INK}"/>`;
    add('rbw-wavelength', '320 250', 'あかはひかりのなみのやまからやままでがながく、やく780ナノメートル。むらさきはみじかく、やく380ナノメートル。そのそとのひかりはめにみえない', `${sky('rbw-wavelength', 250, '#94bfd6', '#dcebea')}
      <rect x="0" width="62" height="250" fill="#8fa3b0"/><path d="M0 8h62M0 22h62M0 228h62M0 242h62" stroke="#a9b9c3" stroke-width="5" stroke-dasharray="6 6"/>
      ${C.map((c, i) => `<rect y="${f(36 + i * 29.6)}" width="62" height="30" fill="${c}"/>`).join('')}<path d="M54 36h8v178h-8z" fill="#2a2924" opacity=".12"/>
      ${wave(66, 100, 78, 3, 21, C[0])}${wave(66, 192, 38, 6, 21, C[5])}
      ${meas(85.5, 163.5, 64, 76)}${meas(75.5, 113.5, 157, 168)}
      ${tag(200, 46, 'あか やく 780ナノメートル')}${tag(208, 142, 'むらさき やく 380ナノメートル')}
      ${tag(112, 15, 'めに みえない', 46, 15, 11.5)}${tag(112, 235, 'めに みえない', 46, 235, 11.5)}
      ${tag(236, 235, 'なみが ながいほど あかい', null, null, 11.5)}`);
  }
  {
    const face = (x, y, l) => `<g transform="translate(${x} ${y})"><circle r="16" fill="#f3cfae"/><path d="M-16.500 1C-18 -14 -10 -20 0 -20S18 -14 16.500 1C14 -7 9 -9 2 -8.500C-5 -8 -13 -8 -16.500 1Z" fill="#5a4334"/><circle cx="${l ? -6 : 6}" cy="1" r="2.100" fill="${INK}"/><path d="M${l ? 3 : -9} 1q3 3 6 0" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="-9.500" cy="6" r="2.800" fill="#e3aab2"/><circle cx="9.500" cy="6" r="2.800" fill="#e3aab2"/><path d="M-3 8q3 2.600 6 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`;
    let dots = ''; for (let i = 0; i < 70; i++) { const u = (i * .618 + .05) % 1, v = (i * .4142 + i * i * .137) % 1, x = 122 + u * 152, t = 138 - 58 * Math.min(1, u * 1.500); dots += `M${f(x)} ${f(t + 4 + v * (150 - t + u * 26))}h.1`; }
    add('rbw-look-eyes', '320 240', 'たいようをせなかにして、ホースのみずしぶきのにじを、みぎめだけ、ひだりめだけでみくらべる。たいようはみない', `${sky('rbw-look-eyes', 240, '#8cc0dc', '#eaf3ea')}
      <path d="M104 118h216v70h-216z" fill="#d8b98f"/><path d="M128 118v70M152 118v70M176 118v70M200 118v70M224 118v70M248 118v70M272 118v70M296 118v70" stroke="#c19d70" stroke-width="2"/><path d="M104 114h216v7h-216z" fill="#b98f61"/>${tree(306, 122, 1.2)}
      <path d="M0 184Q90 174 180 182T320 178V240H0Z" fill="#a5cf90"/><path d="M0 200Q110 192 200 198T320 196V240H0Z" fill="#8cbf78"/>
      <path d="M103 146Q146 74 236 78Q284 92 280 190H148Q132 158 103 146Z" fill="#e4f3f7" opacity=".6"/>${bow(208, 192, 70, 4.6, .85)}<path d="M136 190h146v12h-146z" fill="#97c784"/>
      <path d="${dots}" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>
      ${sun(24, 46, 14)}${ng(42, 60)}
      <path d="M98 147Q84 160 76 176T40 204T-6 204" stroke="#4c8f6b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 153L104 144" stroke="#5f6b72" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 204L106 214" stroke="#3f5f3a" stroke-width="8" stroke-linecap="round" opacity=".25"/>${kid(66, 204, 2.2, { top: '#e09d62', arm: 'M0 -20.500L8 -22L13 -24', hand: [13.4, -24.4] })}
      <rect x="120" y="8" width="112" height="56" rx="14" fill="#fff6dc"/>${face(150, 38, 1)}${face(202, 38, 0)}
      ${tag(272, 36, 'かためずつ')}${tag(70, 18, 'みない', 32, 38)}${tag(178, 223, 'にじは ずれるかな？', null, null, 13)}`);
  }

  // ---------- にじは どうして あめの あとに でるの？ ----------
  {
    const cx = 222, cy = 158, r = 132, p = trace(cx, cy, r, .861, 1.33, 0), e = p[0], q = p[1], L = Math.hypot(q[0] - e[0], q[1] - e[1]), u = [(q[0] - e[0]) / L, (q[1] - e[1]) / L];
    let ds = ''; for (let i = 1; i < 7; i++) ds += `<circle cx="${f(e[0] - i * 26)}" cy="${f(e[1])}" r="5" fill="${Y}"/>`;
    for (let i = 1; i < 11; i++) ds += `<circle cx="${f(e[0] + u[0] * i * 14)}" cy="${f(e[1] + u[1] * i * 14)}" r="5" fill="${Y}"/>`;
    const g = [e[0] + u[0] * 148, e[1] + u[1] * 148], A = 116;
    add('rb-refract', '320 226', 'ひかりがくうきからあめつぶへななめにはいると、おそくなって、すすむむきがかわる。これがくっせつ', `${sky('rb-refract', 226, '#e2eee9', '#bcd8e2')}${bead(28, 100, 9)}${bead(62, 176, 13)}${bead(22, 206, 6)}
      ${ball(cx, cy, r)}${shine(cx, cy, r)}
      ${beam([[-10, e[1]], e], 13)}${beam([e, g], 13)}${ds}
      ${poly([[e[0] + 10, e[1]], [310, e[1]]], '#fffdf8', 2.4, ' stroke-dasharray="6 6"')}
      <path d="M${f(e[0] + A)} ${f(e[1] + 5)}A${A} ${A} 0 0 1 ${f(e[0] + A * Math.cos(11 * D))} ${f(e[1] + A * Math.sin(11 * D))}" stroke="#c97f3e" stroke-width="4.500" fill="none"/><path transform="translate(${f(e[0] + A * Math.cos(14 * D))} ${f(e[1] + A * Math.sin(14 * D))}) rotate(12)" d="M0 1L-8 -9H8Z" fill="#c97f3e"/>
      ${tag(44, 20, 'ひかり', 44, f(e[1]))}${tag(284, 18, 'まがる', f(e[0] + A), f(e[1] + 7), 13)}${tag(44, 72, 'くうき')}${tag(206, 176, 'あめつぶ')}
      ${tag(170, 208, 'みずに はいると おそく なる', null, null, 13)}`);
  }
  {
    const cx = 176, cy = 104, r = 84, p = trace(cx, cy, r, .861, 1.33, 1), [e, m, x] = p, a = Math.atan2(m[1] - cy, m[0] - cx), at = (t, k) => pt([cx + r * k * Math.cos(t), cy + r * k * Math.sin(t)]);
    add('rb-reflect', '320 226', 'あめつぶにはいったひかりは、うしろがわのうちがわでかがみのようにはねかえる', `${sky('rb-reflect', 226, '#5f93ba', '#cfe3e6')}${hills(202, 226)}${rain([[24, 60], [56, 120], [300, 30], [288, 160], [30, 168]], '#a9cbdf')}${bead(56, 82, 7)}${bead(24, 200, 6)}
      ${ball(cx, cy, r)}
      <path d="M${at(a - .5, .97)}A${f(r * .97)} ${f(r * .97)} 0 0 1 ${at(a + .5, .97)}" stroke="#fffdf8" stroke-width="7" stroke-linecap="round" fill="none"/>
      ${beam([[-10, e[1]], e])}${poly([e, m, x], '#fff3b8', 11, ' opacity=".6"')}${poly([e, m, x], Y, 5)}
      ${spark(m[0] - 1, m[1], 19, '#fffdf0')}<circle cx="${f(m[0])}" cy="${f(m[1])}" r="6" fill="#fffdf0"/>
      ${(() => { const t = .55, q = [m[0] + (x[0] - m[0]) * t, m[1] + (x[1] - m[1]) * t], g = Math.atan2(x[1] - m[1], x[0] - m[0]) / D; return `<path transform="translate(${pt(q)}) rotate(${f(g)})" d="M9 0L-6 -9V9Z" fill="#e09d62"/>`; })()}
      ${shine(cx, cy, r)}${tag(50, 14, 'ひかり', 50, f(e[1]))}${tag(268, 184, 'はねかえる', f(m[0]), f(m[1]), 13)}${tag(292, 60, 'うしろ', f(cx + r * .97 * Math.cos(a - .4)), f(cy + r * .97 * Math.sin(a - .4)))}`);
  }
  {
    const cx = 196, cy = 92, r = 76, ps = C.map((c, i) => trace(cx, cy, r, .861, 1.3 + i * .017, 1, 150)), [e, m, x] = ps[2];
    add('rb-exit', '320 250', 'はねかえったひかりは、あめつぶからでるときにもういちどまがって、いろがさらにひろがる。はいるとき1かい、なかで1かいはねかえり、でるとき1かいまがる', `${sky('rb-exit', 250, '#7aa6c4', '#dfeceb')}${hills(214, 250)}${bead(40, 70, 8)}${bead(298, 150, 8)}${bead(20, 160, 5)}${rain([[92, 74], [58, 116], [306, 170], [250, 190]], '#b5d2e0')}
      ${ball(cx, cy, r)}${ps.map((p, i) => poly(p.slice(0, 3), C[i], 2.6) + poly(p.slice(2), C[i], 5)).join('')}${beam([[-10, e[1]], e])}${shine(cx, cy, r)}
      ${num(f(e[0] - 2), f(e[1]), 1)}${num(f(m[0]), f(m[1]), 2)}${num(f(x[0]), f(x[1]), 3)}
      ${tag(120, 50, 'はいる')}${tag(276, 36, 'はねかえる', null, null, 11.5)}${tag(252, 186, 'でる')}
      ${tag(56, 122, 'いろが ひろがる', f(ps[5][3][0] * .62 + ps[5][2][0] * .38), f(ps[5][3][1] * .62 + ps[5][2][1] * .38))}`);
  }
  add('rb-drop-shape', '320 212', 'あめつぶは、えによくかかれるしずくのかたちではなく、ほとんどがまるいたまのかたち', `<rect width="160" height="212" fill="#d8bd97"/><path d="M0 50H160M0 112H160M0 172H160" stroke="#c9aa80" stroke-width="2"/>
      <g transform="rotate(-4 80 100)"><path d="M22 40H142V174H22Z" fill="#a98a63" opacity=".45"/><path d="M18 34H138V168H18Z" fill="#fbf4e2"/><path d="M78 52C84 78 108 98 108 122A30 30 0 0 1 48 122C48 98 72 78 78 52Z" fill="#8fc1de"/><path d="M58 122A20 20 0 0 0 70 140" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></g>
      <path d="M100 176L138 142" stroke="#5f9fd0" stroke-width="9" stroke-linecap="round"/><path d="M94 181L103 173" stroke="#3f77a5" stroke-width="6" stroke-linecap="round"/>
      <defs><linearGradient id="rb-drop-shape-s" x2="0" y2="1"><stop stop-color="#7d9ab0"/><stop offset="1" stop-color="#c3d6dc"/></linearGradient></defs><rect x="160" width="160" height="212" fill="url(#rb-drop-shape-s)"/><path d="M160 190Q230 178 320 186V212H160Z" fill="#8cbf78"/>
      ${rcloud(208, 4, .9)}${rcloud(286, 2, 1)}${ball(240, 108, 37)}${shine(240, 108, 37)}<ellipse cx="226" cy="90" rx="8" ry="5" transform="rotate(-38 226 90)" fill="#fff" opacity=".9"/>
      ${[[182, 58, 8], [298, 66, 10], [186, 140, 11], [296, 150, 7], [262, 50, 5], [204, 172, 5]].map(a => bead(...a, '#a9d3e8')).join('')}
      ${tag(74, 18, 'しずく がた', null, null, 13)}${ng(134, 18)}${tag(228, 196, 'まるい たま', null, null, 13)}${ok(290, 196)}`);
  {
    const ex = 66, ey = 132, a = 15 * D, G = 190, hx = ex + (G - ey) / Math.tan(a), ang = (d, L) => [ex + L * Math.cos((d - 15) * D), ey - L * Math.sin((d - 15) * D)];
    const arc = (d, R, c) => { const s = ang(0, R), t = ang(d, R); return `<path d="M${pt(s)}A${R} ${R} 0 0 0 ${pt(t)}" stroke="${c}" stroke-width="3" fill="none"/>`; };
    const rd = ang(42, 236), vi = ang(40, 220);
    add('rb-42', '320 236', 'にじは、たいようのちょうどはんたいのてん（じぶんのあたまのかげのほう）からみて、あかは42ど、むらさきは40どのところにならぶ', `${sky('rb-42', 236, '#86b0cb', '#eef2e4')}<path d="M206 0H320V190H196Z" fill="#8296a8" opacity=".25"/>${rcloud(232, 2, .8)}${rcloud(300, 4, 1)}${rain([[220, 32], [304, 70], [286, 92], [300, 130], [246, 110], [270, 140], [230, 150]], '#8fb3c9')}
      <path d="M0 ${G - 6}Q160 ${G - 12} 320 ${G - 6}V236H0Z" fill="#a5cf90"/><path d="M0 ${G + 12}Q160 ${G + 6} 320 ${G + 12}V236H0Z" fill="#8cbf78"/>
      <path d="M64 ${G - 1}L70 ${G + 3}L${f(hx - 24)} ${G + 5}V${G - 5}Z" fill="#3f5f3a" opacity=".35"/><ellipse cx="${f(hx - 8)}" cy="${G}" rx="21" ry="6" fill="#3f5f3a" opacity=".35"/>
      ${poly([[30, 122], [ex - 16, ey - 4]], '#e9b93c', 2.4, ' stroke-dasharray="6 5"')}${poly([[ex + 10, ey + 2.7], [hx, G]], '#fffdf0', 2.4, ' stroke-dasharray="6 5"')}
      ${poly([rd, [ex + 6, ey - 3]], C[0], 3.4)}${poly([vi, [ex + 6, ey - 2]], C[5], 3.4)}${arc(42, 128, C[0])}${arc(40, 88, C[5])}
      ${bead(...rd.map(f), 8)}${bead(...vi.map(f), 8)}${sun(16, 118.6, 11)}
      ${kid(60, G, 1.82, { top: '#6a98bd' })}
      ${tag(40, 90, 'たいよう', 16, 114)}${tag(134, 48, 'あか 42ど', ...ang(42, 150).map(f))}${tag(262, 98, 'むらさき 40ど', ...ang(40, 178).map(f))}
      ${tag(208, 218, 'たいようの はんたいの てん', f(hx), G)}`);
  }
  {
    const ey = 131, ex = 66, d1 = [252, 54], d2 = [252, 122], rr = 15;
    const st = (d, i, dx, dy) => poly([[d[0] - 12, d[1] + 6], [d[0] - 12 + dx, d[1] + 6 + dy]], C[i], 3, ' opacity=".8"');
    add('rb-which-drops', '320 232', 'ひとつのあめつぶからめにとどくのはひとつのいろだけ。あかはすこしたかいあめつぶから、むらさきはひくいあめつぶからとどく。だからうえがあか、したがむらさき', `${sky('rb-which-drops', 232, '#7ba6c2', '#e3eee9')}${rain([[290, 20], [306, 90], [214, 24], [286, 150], [204, 150], [180, 48], [230, 164]], '#a5c5d6')}
      ${hills(188, 232)}
      ${ray(`M120 16L236 48`)}${ray('M182 103L236 118')}
      ${st(d1, 5, -44, 6)}${st(d1, 3, -42, 13)}${st(d2, 0, -40, 26)}${st(d2, 3, -44, 15)}
      ${poly([[d1[0] - 12, d1[1] + 7], [ex + 5, ey - 2]], C[0], 4.5)}${poly([[d2[0] - 13, d2[1] + 4], [ex + 5, ey + 1]], C[5], 4.5)}
      ${ball(...d1, rr)}${shine(...d1, rr)}${ball(...d2, rr)}${shine(...d2, rr)}
      ${shadow(60, 194, 16)}${kid(60, 194, 2, { top: '#e0b24c' })}
      ${tag(92, 18, 'ひかり', 124, 17)}${tag(294, 54, 'あか')}${tag(286, 146, 'むらさき')}
      ${tag(174, 215, 'あめつぶ 1こから 1いろ', null, null, 13)}`);
  }
  add('rb-circle', '320 250', 'にじはほんとうはまるいえん。したはんぶんはじめんにじゃまされてみえないので、アーチにみえる', `${sky('rb-circle', 250, '#7fb4d8', '#e6f1ee')}${cloud(30, 60, .8)}${cloud(292, 48, .8)}
      <path d="M0 138L40 108L78 134L240 134L284 102L320 128V150H0Z" fill="#a9c6bf"/>${bow(160, 142, 100, 6, .92)}
      <path d="M0 142Q80 134 160 140T320 138V250H0Z" fill="#8cbf78"/><path d="M0 154H320V250H0Z" fill="#c4a57c"/><path d="M0 200H320V250H0Z" fill="#b39168"/><path d="M0 153q8 7 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0V150H0Z" fill="#7bb068"/>
      <g fill="#a07f58"><ellipse cx="28" cy="186" rx="7" ry="4"/><ellipse cx="292" cy="226" rx="8" ry="5"/><ellipse cx="40" cy="232" rx="6" ry="4"/></g>
      <clipPath id="rb-circle-c"><path d="M0 154H320V250H0Z"/></clipPath><g clip-path="url(#rb-circle-c)">${ring(160, 142, 100, 6, .42)}</g>
      ${shadow(160, 149, 9)}${back(160, 149, 1.05)}
      ${tag(160, 22, 'ほんとうは まるい', null, null, 13)}${tag(160, 180, 'じめんで みえない', null, null, 13)}`);
  {
    const pane = (x, id, low) => {
      const cy = low ? 126 : 158, S = low ? ['#e9a77c', '#f7dfb8'] : ['#79b3da', '#dff0ef'], kx = x + 104, a = (low ? 7 : 33) * D, L = low ? 78 : 56, sx = kx - L * Math.cos(a), sy = 180 - L * Math.sin(a);
      return `<clipPath id="rb-sun-low-${id}"><rect x="${x}" width="158" height="122"/></clipPath><defs><linearGradient id="rb-sun-low-${id}s" x2="0" y2="1"><stop stop-color="${S[0]}"/><stop offset="1" stop-color="${S[1]}"/></linearGradient></defs><rect x="${x}" width="158" height="246" fill="url(#rb-sun-low-${id}s)"/><g clip-path="url(#rb-sun-low-${id})">${bow(x + 79, cy, 68, 4.6, .95)}</g><path d="M${x} 118q79 -7 158 0v14h-158z" fill="${low ? '#93ad6c' : '#8cbf78'}"/>${back(x + 79, 129, .66, { top: '#c9634e' })}
      <rect x="${x}" y="132" width="158" height="114" fill="${low ? '#f5d3a8' : '#cde6ee'}"/><path d="M${x} 199h158v47h-158z" fill="${low ? '#93ad6c' : '#8cbf78'}"/>${sun(f(sx), f(sy), 8)}${poly([[sx + 14 * Math.cos(a), sy + 14 * Math.sin(a)], [kx - 11, 180 - 11 * Math.tan(a)]], '#e2a92f', 2.2, ' stroke-dasharray="5 4"')}<path d="M${kx} 200h${low ? 54 : 32}" stroke="#3f5f3a" stroke-width="4" stroke-linecap="${low ? 'butt' : 'round'}" opacity=".35"/>${kid(kx, 200, .82, { top: '#c9634e' })}
      ${tag(x + 79, 217, `たいようが ${low ? 'ひくい' : 'たかい'}`)}${tag(x + 79, 30, low ? 'おおきい' : 'ちいさい', null, null, 13)}`;
    };
    add('rb-sun-low', '320 234', 'たいようがひくいほど、じめんのうえにでるにじのアーチはおおきい。たいようがたかいとちいさい', `<rect width="320" height="234" fill="#fff6dc"/>${pane(0, 'a', 1)}${pane(162, 'b', 0)}`);
  }
  {
    const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-34" stroke="#5f9f5f" stroke-width="3"/><path d="M0 -12q10 -10 14 -2q-6 6 -14 2zM0 -18q-10 -10 -14 -2q6 6 14 2z" fill="#6fae66"/><circle cy="-38" r="9" fill="none" stroke="#f1c23f" stroke-width="6" stroke-dasharray="3.600 1.100"/><circle cy="-38" r="6" fill="#7a5238"/></g>`;
    add('rb-noon', '320 246', 'なつのおひるはたいようが80どちかくまであがる。42どよりたかいと、にじはじめんのしたにはいってみえない', `${sky('rb-noon', 246, '#4f9bd3', '#cfe9f1')}<path d="M196 98C176 98 178 78 194 78C192 60 216 54 224 68C234 48 262 56 260 74C280 72 284 98 264 98Z" fill="#fffdf8"/>
      <path d="M0 122Q80 116 160 120T320 118V246H0Z" fill="#8cbf78"/><path d="M0 134H320V246H0Z" fill="#c4a57c"/><path d="M0 196H320V246H0Z" fill="#b39168"/><path d="M0 134q8 7 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0V130H0Z" fill="#7bb068"/>
      <g fill="#a07f58"><ellipse cx="30" cy="164" rx="7" ry="4"/><ellipse cx="296" cy="176" rx="7" ry="4"/><ellipse cx="26" cy="224" rx="8" ry="5"/></g>
      ${ring(160, 244, 84, 6, .5)}
      ${sun(136, 24, 14)}${poly([[140, 45], [146, 66]], '#f6d673', 4, ' stroke-dasharray="7 6"')}
      ${flower(38, 124, 1.15)}${flower(66, 126, .9)}${flower(290, 124, 1.1)}
      <ellipse cx="158" cy="127" rx="13" ry="3" fill="#3f5f3a" opacity=".35"/>${person(154, 127, 1.35, { top: '#c9634e' })}<path d="M136 86Q154 78 172 86Q154 92 136 86ZM144 84Q146 70 154 70T164 84Q154 87 144 84Z" fill="#e8cf96"/><path d="M144 84Q154 87 164 84L163 80Q154 83 145 80Z" fill="#c9634e"/>
      ${tag(74, 24, 'たかい', 128, 24, 13)}${ng(202, 34)}${tag(248, 34, 'みえない', null, null, 13)}${tag(160, 214, 'にじは じめんの した', null, null, 13)}`);
  }
  {
    const hit = (x, y, r) => `${spark(x - r * .5, y - r * .5, r + 7, '#fff0a8')}${bead(x, y, r, '#7fb8dc')}`;
    add('rb-three-things', '320 236', 'にじができるには、たいようがうしろ、まえにあめつぶ、ひかりがあめつぶにあたる、の3つがそろうこと', `${sky('rb-three-things', 236, '#6fa9d2', '#e9f2e8')}<path d="M190 0H320V200H168Z" fill="#74899c" opacity=".32"/>${rcloud(206, 8, .85)}${rcloud(282, 12, 1.15)}${rain([[204, 40], [234, 48], [268, 44], [304, 46], [192, 130], [222, 154], [262, 150], [302, 146], [308, 100]])}
      <path d="M0 180Q70 164 150 178T320 174V236H0Z" fill="#a5cf90"/><path d="M0 200Q120 186 210 198T320 192V236H0Z" fill="#8cbf78"/>
      <g fill="#e9e2d2"><path d="M6 176V156L22 144L38 156V174Z"/><path d="M2 158L22 142L42 158L38 161L22 149L6 161Z" fill="#c9634e"/></g><path d="M18 175v-11h8v11z" fill="#a9785a"/>
      ${sun(28, 62, 17)}${ray('M56 68L204 82')}${ray('M60 74L188 106')}${ray('M60 56L238 62')}
      ${hit(252, 66, 11)}${hit(218, 86, 11)}${hit(202, 116, 10)}${hit(266, 112, 9)}
      <path d="M126 204L170 210" stroke="#3f5f3a" stroke-width="8" stroke-linecap="round" opacity=".28"/>${kid(126, 204, 1.86, { top: '#d8705c', ...UP })}<path d="M117 200h7v5h-7zM125 200h13q3 5 0 5h-13z" fill="#e0b24c"/>
      ${num(18, 112, 1)}${tag(84, 112, 'うしろに たいよう', null, null, 11.5)}
      ${num(178, 221, 2)}${tag(246, 221, 'まえに あめつぶ')}
      ${num(84, 24, 3)}${tag(148, 24, 'ひかりが あたる')}`);
  }
  {
    const X = [0, 108, 216], w = 104;
    const land = x => `<path d="M${x} 152q52 -8 104 0v64h-104z" fill="#8cbf78"/>`;
    const clip = X.map((x, i) => `<clipPath id="rb-after-rain-${i}"><rect x="${x}" width="${w}" height="216"/></clipPath>`).join('');
    const g = (i, s) => `<g clip-path="url(#rb-after-rain-${i})">${s}</g>`;
    add('rb-after-rain', '320 216', 'あめがふっているあいだはたいようがくものなか。あめぐもがとおりすぎてすぐにたいようがでるとにじがでる。あめつぶがなくなるとでない', `${clip}<rect width="320" height="216" fill="#fff6dc"/>
      ${g(0, `<rect width="104" height="216" fill="#93a5b2"/><circle cx="32" cy="34" r="14" fill="#f2cf6b" opacity=".55"/><g opacity=".93">${rcloud(30, 36, .85)}${rcloud(78, 30, .9)}</g>${rain([[18, 58], [40, 66], [64, 58], [88, 64], [14, 92], [92, 98], [78, 122], [10, 128], [96, 134]], '#d3e4ee')}${land(0)}<ellipse cx="80" cy="166" rx="15" ry="3" fill="#a9d0e4"/>${shadow(44, 166, 10)}<path d="M57 146V100" stroke="#5f6b72" stroke-width="2"/>${kid(44, 166, 1.25, { top: '#d8705c', arm: 'M0 -20.500L8 -17', hand: [10, -17] })}<path d="M24 110Q28 82 57 80Q86 82 90 110Q79 104 68 110Q57 104 46 110Q35 104 24 110Z" fill="#5f9f7f"/><path d="M46 110Q48 88 57 80Q66 88 68 110Q57 104 46 110Z" fill="#7bb597"/>`)}
      ${g(1, `<rect x="108" width="104" height="216" fill="#8fc0dc"/><path d="M160 0h60v156h-68z" fill="#74899c" opacity=".28"/>${rcloud(194, 22, .8)}${rain([[172, 46], [192, 42], [206, 58], [180, 72], [200, 88]])}${bow(198, 152, 58, 4, .92)}${sun(126, 28, 9)}${ray('M138 38L160 58', '#f6d673', 3)}${ray('M130 46L140 68', '#f6d673', 3)}${land(108)}<ellipse cx="176" cy="167" rx="14" ry="3" fill="#a9d0e4"/><path d="M128 166l22 4" stroke="#3f5f3a" stroke-width="5" stroke-linecap="round" opacity=".28"/>${kid(128, 166, 1.25, { top: '#d8705c', ...UP })}`)}
      ${g(2, `<rect x="216" width="104" height="216" fill="#7fbce3"/>${cloud(292, 34, .6)}${sun(234, 28, 9)}${land(216)}<path d="M240 166l22 4" stroke="#3f5f3a" stroke-width="5" stroke-linecap="round" opacity=".28"/>${kid(240, 166, 1.25, { top: '#d8705c' })}${ng(288, 100)}`)}
      <rect x="110" y="2" width="100" height="212" rx="9" fill="none" stroke="#e0a13c" stroke-width="4"/>${next(102, 100)}${next(210, 100)}
      ${tag(52, 184, 'あめ')}${tag(160, 184, 'とおりすぎた')}${tag(268, 184, 'かわいた')}${tag(160, 204, 'ねらいめ', null, null, 11.5)}`);
  }
  {
    const pane = (x, id, am) => {
      const sx = am ? x + 136 : x + 22, bx = am ? x + 26 : x + 132, S = am ? ['#8cc3e0', '#fbe6c0'] : ['#8d8fc0', '#f3b98a'];
      return `<clipPath id="rb-east-west-${id}"><rect x="${x}" width="158" height="216"/></clipPath><defs><linearGradient id="rb-east-west-${id}s" x2="0" y2="1"><stop stop-color="${S[0]}"/><stop offset=".7" stop-color="${S[1]}"/></linearGradient></defs><g clip-path="url(#rb-east-west-${id})"><rect x="${x}" width="158" height="216" fill="url(#rb-east-west-${id}s)"/>${rcloud(bx, 28, .8)}${rain([[bx - 22, 48], [bx, 54], [bx + 20, 48], [bx - 8, 78], [bx + 14, 84]], am ? '#7fa9c6' : '#b8b4cf')}${bow(bx, 146, 62, 4.4, .92)}${sun(sx, 116, 11)}<path d="M${x} 144q79 -10 158 0v72h-158z" fill="${am ? '#97c784' : '#8ba36a'}"/>${am ? `<path d="M${x + 88} 160l-24 5" stroke="#3f5f3a" stroke-width="6" stroke-linecap="round" opacity=".28"/>` : `<path d="M${x + 70} 160l24 5" stroke="#3f5f3a" stroke-width="6" stroke-linecap="round" opacity=".28"/>`}${kid(am ? x + 88 : x + 70, 161, 1.3, { flip: am ? -1 : 1, top: '#6a98bd', ...UP })}</g>
      ${tag(x + 79, 15, am ? 'あさ' : 'ゆうがた', null, null, 13)}${tag(x + 25, 177, 'にし')}${tag(x + 130, 177, 'ひがし')}${tag(x + 79, 201, am ? 'にじは にし' : 'にじは ひがし', null, null, 13)}`;
    };
    add('rb-east-west', '320 216', 'にじはいつもたいようのはんたいがわにでる。あさはたいようがひがしなので、にじはにしのそら。ゆうがたはたいようがにしなので、にじはひがしのそら', `<rect width="320" height="216" fill="#fff6dc"/>${pane(0, 'a', 1)}${pane(162, 'b', 0)}`);
  }
  {
    const p = trace(276, 66, 27, -.95, 1.333, 2, 34);
    add('rb-double', '320 250', 'あめつぶのなかでひかりが2かいはねかえると、ふつうのにじのそとがわに、いろがさかさまのうすいにじ（ふくこう）ができる', `${sky('rb-double', 250, '#6f9dbd', '#dbe9ea')}
      <path d="M0 196L44 160L92 188L150 152L212 190L262 158L320 192V210H0Z" fill="#9dbdb8"/>${bow(150, 204, 138, 4.6, .5, 1)}<path d="M58 204A92 92 0 0 1 242 204Z" fill="#fffdf0" opacity=".28"/>${bow(150, 204, 92, 4.4, .95)}
      ${hills(204, 250)}${tree(290, 210, 1)}${tree(306, 214, .8, '#4f8f6f')}${shadow(154, 222, 11)}${back(144, 222, 1.2, { top: '#e0b24c' })}${back(164, 222, 1, { top: '#c9634e', long: 1 })}
      <circle cx="276" cy="66" r="38" fill="#3f6f94"/>${ball(276, 66, 27)}${poly([[238, p[0][1]], p[0]], '#fffdf0', 3)}${poly(p.slice(0, 4), Y, 2.6)}${poly(p.slice(3), '#fffdf0', 2.6)}<circle cx="${f(p[1][0])}" cy="${f(p[1][1])}" r="3.600" fill="#c9634e"/><circle cx="${f(p[2][0])}" cy="${f(p[2][1])}" r="3.600" fill="#c9634e"/>
      ${tag(256, 15, 'にかい はねかえる')}${tag(88, 34, 'そとは いろが さかさま', 110, 75)}${tag(150, 153, 'ふつうの にじ', 150, 123)}`);
  }
  add('rb-dark-band', '320 230', 'にじのうちがわのそらはあかるく、そとがわはくらい。ふたつのにじのあいだのくらいところをアレキサンダーのあんたいという', `<rect width="320" height="230" fill="#7c93a5"/>
      <path d="M12 184A148 148 0 0 1 308 184Z" fill="#54697c"/><path d="M61 184A99 99 0 0 1 259 184Z" fill="#dfeaea"/>
      ${bow(160, 184, 149, 4.8, .55, 1)}${bow(160, 184, 99, 4.6, .97)}
      <rect y="180" width="320" height="50" fill="#5f97b5"/><path d="M84 180h152l-22 50H106z" fill="#8fbccd" opacity=".7"/><path d="M14 194h30M66 206h40M218 198h44M270 212h34M140 192h30" stroke="#c4dde6" stroke-width="2.400" stroke-linecap="round"/>
      <path d="M184 184h36l-7 10h-22z" fill="#c9634e"/><path d="M202 184V152" stroke="#8a6449" stroke-width="2.400"/><path d="M204 154Q222 164 220 180H204Z" fill="#fffdf8"/><path d="M199 158Q190 168 188 180H199Z" fill="#e6e0d0"/>
      ${tag(160, 134, 'うちがわは あかるい', null, null, 12)}${tag(246, 17, 'くらい おび', 205, 82, 13)}${tag(90, 17, 'アレキサンダーの あんたい', 118, 85)}`);
  // むかしの人のころも
  {
    const col = x => `<path d="M${x - 11} 40h22v132h-22z" fill="#efe6d3"/><path d="M${x + 3} 40h8v132h-8z" fill="#d8caae"/><path d="M${x - 5} 44v124M${x + 1} 44v124" stroke="#d8caae" stroke-width="1.600"/><path d="M${x - 16} 30h32v10h-32zM${x - 15} 170h30v9h-30z" fill="#e2d5ba"/>`;
    add('rb-aristotle', '320 246', 'アリストテレスは、にじをはじめてくわしくかきのこした。にじはいちどに2ほんよりおおくでない、そとがわのにじはいろがさかさま、とかいた', `${sky('rb-aristotle', 246, '#8dbad4', '#f0f0dc')}<path d="M0 156Q80 146 160 154T320 150V190H0Z" fill="#6fa8c4"/><path d="M196 154l26 -22l22 12l24 -20l36 30z" fill="#b9c4a4"/>
      <path d="M0 0H320V30H0Z" fill="#e2d5ba"/><path d="M0 24H320V31H0Z" fill="#cdbd9c"/>${col(22)}${col(298)}
      <path d="M0 178H320V246H0Z" fill="#d6c4a0"/><path d="M0 178H320V184H0Z" fill="#c4b08a"/><path d="M50 184L30 246M130 184L122 246M200 184L208 246M270 184L290 246" stroke="#c4b08a" stroke-width="2"/>
      ${shadow(84, 214, 26)}
      <path d="M66 148Q84 138 102 148L112 214H56Z" fill="#f4eedf"/><path d="M98 147L112 214H98Q86 176 70 146Q86 141 98 147Z" fill="#c98f5e"/><path d="M84 152Q94 180 100 212M78 150Q90 178 94 206" stroke="#a9713f" stroke-width="2" fill="none"/>
      <g transform="translate(84 212) scale(2.100)"><circle cy="-38" r="8.400" fill="#f0c8a4"/><path d="M-8.600 -37C-9.600 -44.500 -5.500 -48 0 -48S9.600 -44.500 8.600 -37C7.600 -41 5 -42.400 1.500 -42.200C-2 -42 -6.600 -41.500 -8.600 -37Z" fill="#9a8c7c"/><path d="M-8.200 -37C-8.600 -28 -4 -24.500 0 -24.500S8.600 -28 8.200 -37C6.500 -33 3.500 -34.600 0 -34.600S-6.500 -33 -8.200 -37Z" fill="#9a8c7c"/><circle cx="-3" cy="-38" r="1" fill="${INK}"/><circle cx="3" cy="-38" r="1" fill="${INK}"/><path d="M-1.800 -32q1.800 1.400 3.600 0" stroke="#fbe6d6" stroke-width="1.200" fill="none" stroke-linecap="round"/></g>
      <rect x="138" y="70" width="140" height="106" fill="#a58c62" opacity=".4"/><path d="M134 66H274V170H134Z" fill="#f4e4b8"/><path d="M134 66H274V72H134ZM134 164H274V170H134Z" fill="#dfc98f"/><rect x="127" y="58" width="154" height="10" rx="5" fill="#a9785a"/><rect x="127" y="168" width="154" height="10" rx="5" fill="#a9785a"/>
      ${bow(204, 142, 58, 3, .6, 1)}${bow(204, 142, 37, 3, 1)}<path d="M144 142H264M150 151h50M150 158h70" stroke="#a58c62" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 156L126 150" stroke="#f4eedf" stroke-width="10" stroke-linecap="round"/><circle cx="132" cy="149" r="5" fill="#f0c8a4"/><path d="M130 152L150 141" stroke="#6b5a4c" stroke-width="2.400" stroke-linecap="round"/>
      ${tag(204, 46, '2ほんより おおくは でない')}${tag(84, 227, 'アリストテレス', null, null, 13)}${tag(226, 227, 'むかしの ギリシャ', null, null, 13)}`);
  }
  {
    const cx = 232, cy = 92, r = 48, ps = C.map((c, i) => trace(cx, cy, r, .861, 1.318 + i * .011, 1, 118)), e = ps[0][0];
    add('rb-theodoric', '320 250', '14せいきのはじめ、テオドリクスは、みずをいれたまるいうつわをあめつぶにみたてて、ひかりのみちをしらべた', `<rect width="320" height="250" fill="#8d8174"/><g fill="#9a8e80"><rect x="70" y="10" width="54" height="22" rx="3"/><rect x="200" y="6" width="60" height="22" rx="3"/><rect x="120" y="68" width="44" height="20" rx="3"/><rect x="276" y="64" width="50" height="22" rx="3"/><rect x="118" y="120" width="40" height="20" rx="3"/><rect x="286" y="124" width="40" height="22" rx="3"/></g>
      <path d="M0 14H30Q46 14 46 40V84H0Z" fill="#6d6358"/><path d="M0 20H28Q40 20 40 42V78H0Z" fill="#cfe6ef"/><path d="M20 20V78M0 50H40" stroke="#6d6358" stroke-width="3"/>
      <path d="M40 42L${f(e[0])} ${f(e[1] - 5)}V${f(e[1] + 5)}L40 60Z" fill="#fff3b8" opacity=".45"/>
      <path d="M0 210H320V250H0Z" fill="#a9845c"/><path d="M0 210H320V214H0Z" fill="#8f6d49"/>
      <rect x="164" y="166" width="146" height="10" rx="2" fill="#b98f61"/><path d="M174 176h11v40h-11zM290 176h11v40h-11z" fill="#8f6d49"/>
      <path d="M212 138L200 166M252 138L264 166" stroke="#5f554b" stroke-width="5" stroke-linecap="round"/><path d="M196 166h72" stroke="#5f554b" stroke-width="5" stroke-linecap="round"/>
      <path d="M222 22h20v28h-20z" fill="#b5d6e2"/><rect x="218" y="19" width="28" height="7" rx="3.500" fill="#d9eaf0"/>${ball(cx, cy, r)}
      ${ps.map((p, i) => poly(p, C[i], 2.6)).join('')}${beam([[42, e[1]], e], 3.5)}${shine(cx, cy, r)}
      <path d="M206 134Q232 150 258 134" stroke="#5f554b" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${shadow(84, 222, 28)}<path d="M66 146Q84 138 102 146L112 222H56Z" fill="#f2ead9"/><path d="M66 146Q74 140 78 143L74 222H56ZM102 146Q94 140 90 143L94 222H112Z" fill="#4a453f"/>
      <g transform="translate(84 208) scale(2)"><circle cy="-38" r="8.400" fill="#f3cfae"/><path d="M-8.700 -37C-9.600 -44 -6 -47 -4 -46.500Q0 -44 4 -46.500C6 -47 9.600 -44 8.700 -37C7 -42 4 -42.500 0 -42.500S-7 -42 -8.700 -37Z" fill="#7a5238"/><circle cx="-2" cy="-38" r="1" fill="${INK}"/><circle cx="4.400" cy="-38" r="1" fill="${INK}"/><circle cx="-4.600" cy="-35.400" r="1.500" fill="#e3aab2"/><circle cx="6.600" cy="-35.400" r="1.500" fill="#e3aab2"/><path d="M-.4 -34q1.800 1.400 3.600 0" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M-8 -30Q0 -25 8 -30L7 -26Q0 -23 -7 -26Z" fill="#4a453f"/></g>
      <path d="M102 154L124 168L146 162" stroke="#f2ead9" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="161" r="4.600" fill="#f3cfae"/>
      ${tag(94, 97, 'みずを いれた まるい うつわ', 192, 103, 11.5)}${tag(84, 235, 'テオドリクス', null, null, 13)}${tag(228, 235, '14せいき はじめ', null, null, 13)}`);
  }
})();
