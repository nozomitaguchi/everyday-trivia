// 場面の図：にじ（なぞときの歴史・ことば）
(() => {
  const { INK, WHITE, T, arrow, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  // 名札。数字ははばがせまいので、kit の tag よりつめる
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = [...s].reduce((n, c) => n + (c === ' ' ? 0.3 : /\d/.test(c) ? 0.62 : 1), 0) * size + 15, l = tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`;
    return `<g class="lb">${l}<rect x="${f1(cx - w / 2)}" y="${cy - 10}" width="${f1(w)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, f1(cy + size * 0.36), s, size)}</g>`;
  };
  const RB = ['#d9604f', '#ec9f55', '#f1cd59', '#6cb585', '#5f9fd0', '#8b7cc4'];
  const PK = '#eeb4c4', GR = '#a5d6b4';
  const sky = (id, h, a, b) => `<defs><linearGradient id="${id}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id}-s)"/>`;
  const hill = (y, h, a = '#a5cf90', b = '#8cbf78') => `<path d="M0 ${y}Q80 ${y - 10} 170 ${y - 2}T320 ${y - 6}V${h}H0Z" fill="${a}"/><path d="M0 ${y + 14}Q110 ${y + 4} 200 ${y + 12}T320 ${y + 8}V${h}H0Z" fill="${b}"/>`;
  // にじ。(cx, cy) が半円のまんなか、r がいちばん外がわ
  const bow = (cx, cy, r, w, cols = RB, o = 1) => `<g fill="none" opacity="${o}" stroke-width="${f1(w + 0.5)}">${cols.map((c, i) => { const q = f1(r - (i + 0.5) * w); return `<path d="M${f1(cx - q)} ${cy}A${q} ${q} 0 0 1 ${f1(cx + q)} ${cy}" stroke="${c}"/>`; }).join('')}</g>`;
  const puff = (x, y, s, a = WHITE, b = '#cfdce5') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 -22 -24 -28 -15 -18C-8 -36 20 -34 24 -16C38 -22 50 -8 44 2C54 6 50 14 42 14Z" fill="${a}"/><path d="M-40 14C-54 14 -56 -4 -42 -7C-42 3 -26 7 -12 3C2 9 26 8 44 2C54 6 50 14 42 14Z" fill="${b}"/></g>`;
  const line = (d, c, w = 2.6, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const rain = (l, c = '#5f97c4', w = 2.2) => line(l.map(([x, y]) => `M${x} ${y}l-3 11`).join(''), c, w);
  // 水の入ったガラスの玉
  const ball = (x, y, r, o = 0.62) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#bfe0ec" opacity="${o}"/><path d="M${f1(x + r * 0.62)} ${f1(y - r * 0.78)}A${r} ${r} 0 1 1 ${f1(x - r * 0.78)} ${f1(y + r * 0.62)}Q${f1(x + r * 0.5)} ${f1(y + r * 0.62)} ${f1(x + r * 0.62)} ${f1(y - r * 0.78)}Z" fill="#6fa9c8" opacity=".34"/><circle cx="${x}" cy="${y}" r="${f1(r - 1)}" fill="none" stroke="#e9f6fa" stroke-width="2"/><ellipse cx="${f1(x - r * 0.45)}" cy="${f1(y - r * 0.58)}" rx="${f1(r * 0.2)}" ry="${f1(r * 0.1)}" transform="rotate(-38 ${f1(x - r * 0.45)} ${f1(y - r * 0.58)})" fill="#fff" opacity=".9"/>`;
  // 左から水平に来た光が玉の中を k 回はね返って出る道（屈折のきまりどおり）。b は中心からの高さ（上が＋）
  const trace = (cx, cy, r, b, k, n = 1.333) => {
    const refr = (d, N, e) => { const c = -(d[0] * N[0] + d[1] * N[1]), q = e * c - Math.sqrt(1 - e * e * (1 - c * c)); return [e * d[0] + q * N[0], e * d[1] + q * N[1]]; };
    let p = [-Math.sqrt(1 - b * b), -b], d = refr([1, 0], p, 1 / n);
    const pts = [p];
    for (let i = 0; i <= k; i++) {
      const t = -2 * (p[0] * d[0] + p[1] * d[1]); p = [p[0] + t * d[0], p[1] + t * d[1]]; pts.push(p);
      if (i < k) { const m = 2 * (d[0] * p[0] + d[1] * p[1]); d = [d[0] - m * p[0], d[1] - m * p[1]]; }
    }
    return { pts: pts.map(q => [f1(cx + q[0] * r), f1(cy + q[1] * r)]), d: refr(d, [-p[0], -p[1]], n) };
  };
  const ray = (x0, t, l) => { const e = t.pts[t.pts.length - 1]; return `M${x0} ${t.pts[0][1]}L${t.pts.map(p => p.join(' ')).join('L')}L${f1(e[0] + t.d[0] * l)} ${f1(e[1] + t.d[1] * l)}`; };
  // むかしの人（正面）。足もとが (x, y)、高さ約40*s。wear: robe / coat
  const who = (x, y, s, o = {}) => {
    const { top = '#8a6a9a', dark = '#6d5280', hair = '#5a4334', skin = '#f3cfae', wear = 'robe', wig = '', beard = '', tache = '', turban = '', collar = '', toga = '', look = 0, l = [-9.5, -12], r = [9.5, -12], bald = false, extra = '' } = o;
    const arm = (h, d) => `<path d="M${d * 5.5} -21L${h[0]} ${h[1]}" stroke="${dark}" stroke-width="4.2" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="2" fill="${skin}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${wig ? `<path d="M-9 -35Q-13 -31 -11 -27Q-14 -23 -10 -19H10Q14 -23 11 -27Q13 -31 9 -35Z" fill="${wig}"/>` : ''}${wear === 'robe' ? `<path d="M-5 -24H5Q8.500 -21 9.500 -1.500Q0 1 -9.500 -1.500Q-8.500 -21 -5 -24Z" fill="${top}"/><path d="M2 -24H5Q8.500 -21 9.500 -1.500Q7 -.5 4 -.2Q5 -14 2 -24Z" fill="${dark}"/>` : `<path d="M-4.600 -9H-.8L-1 -1.500H-4.400ZM.8 -9H4.600L4.400 -1.500H1Z" fill="#e8e2d4"/><path d="M-5 -1.200h3.400M1.600 -1.200h3.400" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7.500 -22 8.500 -6.500Q0 -5 -8.500 -6.500Q-7.500 -22 -5 -24Z" fill="${top}"/><path d="M2.500 -24H5Q7.500 -22 8.500 -6.500Q6 -6 4 -5.800Q4.500 -16 2.500 -24Z" fill="${dark}"/><path d="M0 -21V-7" stroke="${dark}" stroke-width=".8"/>`}${toga ? `<path d="M-6 -23.500L4 -24L9 -8L7.500 -4Q-2 -12 -6 -23.500Z" fill="${toga}"/>` : ''}${arm(l, -1)}${arm(r, 1)}<circle cy="-31" r="8.400" fill="${skin}"/>${collar ? `<path d="M-6 -24.500Q0 -21.500 6 -24.500L4.500 -19.500L0 -21.500L-4.500 -19.500Z" fill="${collar}"/>` : ''}${beard ? `<path d="M-8.300 -30Q-8.500 -21 0 -18.500Q8.500 -21 8.300 -30Q5 -27.500 0 -28Q-5 -27.500 -8.300 -30Z" fill="${beard}"/>` : ''}${turban ? `<path d="M-9.600 -33Q-12 -41 -4 -43.500Q4 -46 9 -41Q12 -37 9.600 -33Q0 -37 -9.600 -33Z" fill="${turban}"/><path d="M-9.500 -36Q0 -44 8 -42M-8 -33.800Q2 -39 10.500 -37" stroke="#fff" stroke-width="1" opacity=".55" fill="none"/>` : bald ? `<path d="M-8.600 -29C-10 -34 -8.600 -37 -7 -37.500C-7.400 -34 -7.600 -31 -8.600 -29ZM8.600 -29C10 -34 8.600 -37 7 -37.500C7.400 -34 7.600 -31 8.600 -29Z" fill="${hair}"/>` : `<path d="M-8.700 -30.500C-9.600 -37.500 -5.500 -41 0 -41S9.600 -37.500 8.700 -30.500C7.600 -34 5 -35.800 0 -38C-4 -35.500 -7 -34.500 -8.700 -30.500Z" fill="${wig || hair}"/>`}<circle cx="${-3 + look * 1.6}" cy="-30.800" r="1" fill="${INK}"/><circle cx="${3 + look * 1.6}" cy="-30.800" r="1" fill="${INK}"/><circle cx="-5.400" cy="-28.400" r="1.400" fill="#e3aab2"/><circle cx="5.400" cy="-28.400" r="1.400" fill="#e3aab2"/>${tache ? `<path d="M-3 -27.800Q0 -29.800 3 -27.800" stroke="${tache}" stroke-width="1.300" fill="none" stroke-linecap="round"/>` : ''}<path d="M-1.500 -26.200Q0 -25.200 1.500 -26.200" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>${extra}</g>`;
  };
  // うしろすがた
  const rear = (x, y, s, o = {}) => {
    const { top = '#c9634e', bottom = '#4f6f8c', hair = '#5a4334', robe = false, l = [-8.6, -13], r = [8.6, -13], extra = '' } = o;
    return `<g transform="translate(${x} ${y}) scale(${s})">${robe ? `<path d="M-5 -24H5Q8 -22 9 -2Q0 1 -9 -2Q-8 -22 -5 -24Z" fill="${top}"/>` : `<path d="M-5.600 -14H5.600L5 -1H.8L0 -10L-.8 -1H-5Z" fill="${bottom}"/><path d="M-4.800 -1h3M1.800 -1h3" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23.500 7.200 -20L7 -12.500Q0 -11 -7 -12.500L-7.200 -20Q-7 -23.500 -5 -24Z" fill="${top}"/>`}<path d="M-5.500 -21.500L${l[0]} ${l[1]}M5.500 -21.500L${r[0]} ${r[1]}" stroke="${top}" stroke-width="4" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1]}" r="1.900" fill="#f3cfae"/><circle cx="${r[0]}" cy="${r[1]}" r="1.900" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M-8.900 -30C-9.800 -37.500 -5.500 -41 0 -41S9.800 -37.500 8.900 -30C8.400 -26 4 -24.200 0 -24.200S-8.400 -26 -8.900 -30Z" fill="${hair}"/>${extra}</g>`;
  };
  // よこむきの人（右むき。dir=-1 で左むき）
  const side = (x, y, s, dir, top, { hair = '#5a4334', bottom = '#4f6f8c', tilt = 0, hand = [3, -12] } = {}) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})"><path d="M-4 -14H4.200L3.600 -2H-3.400Z" fill="${bottom}"/><path d="M-3.600 -3H3.600Q7 -2.600 7 0H-3.600Z" fill="${INK}"/><path d="M-3.500 -24H3.500Q6 -22 6 -12.500Q0 -11 -5.500 -12.500Q-6 -22 -3.500 -24Z" fill="${top}"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${INK}" stroke-width="4.600" stroke-linecap="round" opacity=".18"/><path d="M0 -20.500L${hand[0]} ${hand[1]}" stroke="${top}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${hand[0]}" cy="${hand[1]}" r="2" fill="#f3cfae"/><g transform="rotate(${-tilt} 0 -25)"><path d="M7.400 -33q4 2 .6 4z" fill="#f3cfae"/><circle cy="-31" r="8.400" fill="#f3cfae"/><path d="M6.500 -36.500C3 -42 -9 -42 -9.300 -31C-9.300 -26 -6 -23.300 -3 -23C-4 -27 -3.400 -29.500 -1.500 -31C-1.200 -34.500 3 -35 6.500 -36.500Z" fill="${hair}"/><circle cx="4.600" cy="-31" r="1.100" fill="${INK}"/><circle cx="2.800" cy="-27.800" r="1.600" fill="#e3aab2"/><path d="M4.600 -26.600q1.600 .8 2.600 -.4" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/></g></g>`;
  // 出ていく光の先の矢じり
  const tip = (t, l, c) => { const e = t.pts[t.pts.length - 1], x = f1(e[0] + t.d[0] * l), y = f1(e[1] + t.d[1] * l); return `<path transform="translate(${x} ${y}) rotate(${f1(Math.atan2(t.d[1], t.d[0]) * 180 / Math.PI)})" d="M9 0L-2 6V-6Z" fill="${c}"/>`; };

  // ---------- デカルトの ガラスの たま ----------
  {
    const X = 132, Y = 98, R = 50, a = trace(X, Y, R, 0.861, 1), b = trace(X, Y, R, -0.951, 2);
    const dot = (p, n, c) => `<circle cx="${p[0]}" cy="${p[1]}" r="6.500" fill="${c}"/><g class="lb">${T(p[0], p[1] + 4, n, 11.5, '#fff', 'middle', 700)}</g>`;
    add('rb-descartes', '320 246', '1637ねん、デカルトはみずをいれたおおきなガラスのたまにひかりをとおして、1かいはねかえるとふつうのにじ、2かいでふくこう、とせつめいした', `
      <rect width="320" height="246" fill="#7d6a5c"/><path d="M0 0H320V14H0Z" fill="#5f4f44"/><path d="M200 14V210M262 14V210" stroke="#725f52" stroke-width="2"/>
      <path d="M0 26H34V178H0Z" fill="#54453b"/><path d="M0 32H28V172H0Z" fill="#fbf0c8"/><path d="M0 102H28M13 32V172" stroke="#54453b" stroke-width="3"/>
      <path d="M28 40L150 48V152L28 160Z" fill="#fbe9a6" opacity=".16"/>
      <rect y="206" width="320" height="40" fill="#5f4a3a"/>
      <path d="M0 176H44V184H0Z" fill="#b78a5c"/><path d="M4 184H40V214H4Z" fill="#8f683f"/><path d="M6 168h30v8H6z" fill="#c9705a"/><path d="M10 161h24v7H10z" fill="#5f8f7f"/>
      <path d="M132 14V36" stroke="#d9c08c" stroke-width="2.500"/><path d="M123 14h18v5h-18z" fill="#c9a24c"/><path d="M121 50Q122 36 132 36T143 50Z" fill="#c9a24c"/><path d="M134 36Q142 38 143 50H136Z" fill="#a37f33"/>
      ${ball(X, Y, R)}
      ${line(ray(20, a, 50), '#f6b04a', 3)}${line(ray(20, b, 72), '#b9a4ee', 3)}${tip(a, 50, '#f6b04a')}${tip(b, 72, '#b9a4ee')}
      ${dot(a.pts[1], 1, '#d07f26')}${dot(b.pts[1], 1, '#7260b8')}${dot(b.pts[2], 2, '#7260b8')}
      ${shadow(262, 236, 24)}${who(262, 236, 2.35, { top: '#4a4a55', dark: '#363641', hair: '#3f342d', wig: '#3f342d', tache: '#3f342d', collar: WHITE, look: -1, l: [-13, -19] })}
      ${tag(248, 34, '1かい：ふつうの にじ', null, null, 12)}<path d="M176 34h-8" stroke="#f6b04a" stroke-width="4" stroke-linecap="round"/>
      ${tag(248, 60, '2かい：ふくこう', null, null, 12)}<path d="M192 60h-8" stroke="#b9a4ee" stroke-width="4" stroke-linecap="round"/>
      ${tag(132, 226, 'デカルト 1637ねん', null, null, 13)}`);
  }

  // ---------- ニュートンの プリズム ----------
  {
    const C7 = ['#d9604f', '#ec9f55', '#f1cd59', '#6cb585', '#5f9fd0', '#4f62ad', '#8b7cc4'], C5 = [0, 2, 3, 4, 6].map(i => C7[i]);
    const strip = (x, y, cols, w) => cols.map((c, i) => `<rect x="${x + i * w}" y="${y}" width="${w + 0.4}" height="24" fill="${c}"/>`).join('');
    add('rb-newton', '320 250', 'ニュートンは、しろいひかりがにじのすべてのいろからできていることをしめした。にじのいろははじめ5しょく、あとで7しょくにした', `
      <rect width="320" height="250" fill="#4b4a5c"/><rect y="158" width="320" height="92" fill="#3b3745"/>
      <rect x="0" y="14" width="40" height="120" fill="#6d5a4c"/><path d="M8 14V134M20 14V134M32 14V134" stroke="#594839" stroke-width="2"/><circle cx="34" cy="76" r="4.500" fill="#fffdf0"/>
      <path d="M34 72L148 74V80L34 80Z" fill="#fffdf0"/><path d="M34 66L148 70V84L34 86Z" fill="#fffdf0" opacity=".2"/>
      <path d="M284 34L306 28V140L284 134Z" fill="#efe6d2"/><path d="M306 28L311 31V143L306 140Z" fill="#bdb199"/>
      ${C7.map((c, i) => { const y0 = 72 + i * 1.6, y1 = 78 + i * 6.6; return `<path d="M165 ${f1(y0)}L286 ${f1(y1)}V${f1(y1 + 6.9)}L165 ${f1(y0 + 1.8)}Z" fill="${c}"/><path d="M286 ${f1(y1)}L302 ${f1(y1 + 0.5)}V${f1(y1 + 7.2)}L286 ${f1(y1 + 6.9)}Z" fill="${c}"/>`; }).join('')}
      <path d="M60 134H232V143H60Z" fill="#a97f56"/><path d="M60 141H232V147H60Z" fill="#83603e"/><path d="M70 147h8v26h-8zM214 147h8v26h-8z" fill="#83603e"/>
      <path d="M147 108h20v26h-20z" fill="#8a7a69"/><path d="M124 108L157 50L190 108Z" fill="#cfe6ee" opacity=".72"/><path d="M157 50L190 108H172Z" fill="#8fb9cc" opacity=".8"/><path d="M148 74Q157 73 166 76V84L148 80Z" fill="#fffdf0" opacity=".85"/><path d="M130 105L157 57" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
      ${shadow(252, 184, 17)}${who(252, 184, 1.75, { wear: 'coat', top: '#8c4a3f', dark: '#6e372f', wig: '#c9b9a3', collar: WHITE, look: -1, l: [-14, -20] })}
      ${tag(92, 50, 'しろい ひかり', 86, 76)}${tag(178, 174, 'ニュートン', null, null, 12)}
      <rect x="18" y="214" width="284" height="32" rx="10" fill="${WHITE}" opacity=".14"/>${strip(26, 218, C5, 20)}${strip(168, 218, C7, 18)}${arrow(158, 230, 90, 13, '#f2cf6b', 7)}
      ${tag(76, 202, '5しょく', null, null, 12.5)}${tag(231, 202, '7しょく', null, null, 12.5)}`);
  }

  // ---------- ホースで にじ ----------
  {
    const dots = []; for (let i = 0; i < 70; i++) { const a = -0.62 + (i * 0.618034 % 1) * 1.15, d = 14 + (i * 0.754878 % 1) * 150; dots.push([f1(128 + Math.cos(a) * d), f1(142 + Math.sin(a) * d * 0.72)]); }
    add('rb-look', '320 250', 'よくはれたひに、たいようをせなかにして、ホースでまえにこまかいみずしぶきをだす。あたまのかげのまわりのしぶきに、にじがみえる。たいようはみない', `
      ${sky('rb-look', 250, '#7fbbe0', '#e4f2ee')}${cloud(130, 62, 0.8)}${cloud(286, 60, 0.7)}
      ${sun(30, 34, 17)}
      <path d="M0 146H320V176H0Z" fill="#7fb277"/><g fill="#6a9f68"><circle cx="8" cy="146" r="16"/><circle cx="34" cy="142" r="15"/><circle cx="292" cy="144" r="17"/><circle cx="316" cy="140" r="15"/><circle cx="262" cy="148" r="12"/></g>
      <path d="M0 160Q160 150 320 160V250H0Z" fill="#a5cf90"/><path d="M0 204Q150 192 320 206V250H0Z" fill="#8cbf78"/>
      <path d="M126 140Q190 74 262 78Q306 104 300 190Q250 206 176 199Q150 170 126 140Z" fill="#dff1f7" opacity=".5"/>
      <defs><clipPath id="rb-look-c"><path d="M124 100H310V196H124Z"/></clipPath></defs>
      <g clip-path="url(#rb-look-c)">${bow(212, 196, 78, 5.6, RB, 0.9)}</g>
      <g fill="#fff">${dots.filter(p => p[1] < 196 && p[1] > 88 && p[0] < 294).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.500"/>`).join('')}</g><g fill="#6aa7cf">${dots.filter((p, i) => i % 3 == 0 && p[1] < 196 && p[1] > 88 && p[0] < 294).map(p => `<circle cx="${p[0] + 3}" cy="${p[1] + 2}" r="1.700"/>`).join('')}</g>
      <path d="M94 200L192 197" stroke="#3f5f3a" stroke-width="17" stroke-linecap="round" opacity=".34"/><ellipse cx="212" cy="197" rx="18" ry="8" fill="#3f5f3a" opacity=".42"/>
      <path d="M36 200Q60 208 90 197" stroke="#3f5f3a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".25"/>
      ${line('M0 226Q44 236 66 214Q74 176 108 150L118 145', '#3f8f6f', 5)}<path d="M112 143L128 137L131 143L116 151Z" fill="#d9604f"/>
      ${side(48, 200, 2.35, 1, '#c98a5a', { hand: [8, -14], hair: '#3f342d' })}${side(90, 200, 1.75, 1, '#e0b24c', { hand: [12, -30.5] })}
      ${tag(72, 22, 'みない', 41, 30, 12.5)}
      ${tag(212, 224, 'あたまの かげの まわり', 212, 199, 12)}
      ${tag(238, 22, 'あかは そと？ うち？', null, null, 13)}`);
  }

  // ---------- ねんぴょう ----------
  {
    const rows = [
      ['まえ 4せいき', 'アリストテレス', 'にじは はねかえり', '#cfe0ea', `<path d="M-13 6Q-4 -4 5 6Q-4 13 -13 6Z" fill="#fff"/><circle cx="-4" cy="5" r="3" fill="${INK}"/><path d="M0 1L10 -9" stroke="#d9823f" stroke-width="2.500" stroke-dasharray="3 2"/>`],
      ['1300ねんごろ', 'テオドリクスと ファーリスィー', 'みずを いれた ガラスの たま', '#5a5468', `<path d="M-3 -13h6v7h-6z" fill="#dbeef4"/><circle cy="3" r="9.500" fill="#8fc3dc"/><path d="M-9 1Q0 5 9 1A9.500 9.500 0 0 1 -9 6Z" fill="#5f9fc0"/><circle cx="-4" cy="-1" r="2" fill="#fff"/>`],
      ['1637', 'デカルト', '42どを けいさん', '#e9d9b6', `<path d="M-12 9H12M-12 9L6 -8" stroke="#b0653b" stroke-width="2.600" stroke-linecap="round" fill="none"/><path d="M-3 9A9 9 0 0 0 -5.500 3" stroke="#4f7fa8" stroke-width="2.500" fill="none"/>`],
      ['1704', 'ニュートン', 'いろごとに まがりかたが ちがう', '#4b4a5c', `<path d="M-15 -1L-4 -2" stroke="#fff" stroke-width="2.500"/>${RB.map((c, i) => `<path d="M3 ${-2 + i * 0.6}L15 ${-4 + i * 2.6}" stroke="${c}" stroke-width="2"/>`).join('')}<path d="M-9 7L0 -10L9 7Z" fill="#cfe6ee" opacity=".85"/>`],
      ['1722', 'ラングウィズ', 'よぶんな すじを ほうこく', '#7f9cb8', ``],
      ['1803', 'ヤング', 'ひかりの なみが かさなる', '#f6e3a8', `${line('M-13 -4q3.300 -7 6.500 0t6.500 0t6.500 0t6.500 0', '#4f8fc4', 2.4)}${line('M-13 6q3.300 -7 6.500 0t6.500 0t6.500 0t6.500 0', '#d9604f', 2.4)}`],
      ['1838', 'エアリー', 'なみの すうしき', '#3f5f55', `${line('M-13 8Q-8 8 -6 -2T-2 -9Q1 -9 2 8Q4 -4 6 -2Q8 0 8.500 8Q10 2 13 6', '#f4e3a0', 2)}<path d="M-13 10H13" stroke="#fff" stroke-width="1.500"/>`],
      ['1908', 'ミー', 'まるい つぶを せいかくに', '#86aac9', `<circle r="6" fill="#dff1f7"/><circle cx="-2" cy="-2" r="1.600" fill="#fff"/>${line([0, 45, 90, 135, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `M${f1(c * 9)} ${f1(s * 9)}L${f1(c * 14)} ${f1(s * 14)}`; }).join('') + 'M-15 0H-8', '#fff6c8', 2)}`]];
    rows[4][4] = `${RB.concat([PK, GR, PK, GR]).map((c, i) => { const q = f1(27 - i * 2.2); return `<path d="M${f1(-q)} 17A${q} ${q} 0 0 1 ${q} 17" stroke="${c}" stroke-width="2.300" fill="none"/>`; }).join('')}`;
    const wd = s => [...s].reduce((n, k) => n + (/\d/.test(k) ? 7.6 : k === ' ' ? 4 : 13), 0);
    add('rbw-history-timeline', '320 380', 'にじをせつめいしてきたひとたち。アリストテレス、テオドリクスとファーリスィー、デカルト、ニュートン、ラングウィズ、ヤング、エアリー、ミー', `
      <defs><clipPath id="rbw-history-timeline-0"><circle r="17"/></clipPath></defs>${sky('rbw-history-timeline', 380, '#6f97b8', '#dfeae2')}${bow(27, 420, 300, 7, RB, 0.35)}${hill(352, 380)}
      <path d="M27 30V336" stroke="#fffdf8" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/>
      ${rows.map(([y, a, b, c, pic], i) => { const t = 7 + i * 43; return `<rect x="27" y="${t}" width="287" height="38" rx="11" fill="${WHITE}"/><circle cx="27" cy="${t + 19}" r="19.500" fill="${WHITE}"/><g transform="translate(27 ${t + 19})"><circle r="17" fill="${c}"/><g clip-path="url(#rbw-history-timeline-0)">${pic}</g></g><g class="lb">${T(51, t + 16, y, 13, '#a3543f', 'start', 700)}${T(f1((i === 1 ? 54 : 58) + wd(y)), t + 16, a, 11.5, '', 'start', 700)}${T(51, t + 31, b, 12, '', 'start')}</g>`; }).join('')}`);
  }

  // ---------- アリストテレス ----------
  add('rbw-aristotle-sight', '320 236', 'アリストテレスは、めからでたみるちからがくもではねかえって、たいようにむかうのがにじだとかんがえた', `
    ${sky('rbw-aristotle-sight', 236, '#7fb4d8', '#f0ead2')}${sun(44, 40, 17)}
    <path d="M150 172L196 142L232 164L272 138L320 166V200H150Z" fill="#a9c2b4"/><path d="M0 176Q160 160 320 172V236H0Z" fill="#d8c795"/><path d="M0 202Q160 190 320 200V236H0Z" fill="#c4ad76"/>
    <path d="M206 168H300V174H206ZM210 134H296L253 116Z" fill="#efe6d2"/><path d="M253 116L296 134H262Z" fill="#d3c5a6"/><path d="M212 134H294V140H212Z" fill="#fbf4e2"/>${[216, 234, 252, 270, 284].map(x => `<path d="M${x} 140h7v28h-7z" fill="#f6eedb"/><path d="M${x + 4.500} 140h2.500v28h-2.500z" fill="#cdbf9f"/>`).join('')}
    ${puff(252, 62, 1.1, '#e8eef1', '#b2c1cc')}
    ${line('M104 135L212 72', '#d9704c', 4, 'stroke-dasharray="1 8"')}${line('M204 64L72 45', '#d9704c', 4, 'stroke-dasharray="1 8"')}
    ${arrow(212, 71, 60, 15, '#d9704c', 7)}${arrow(68, 44.500, 278, 15, '#d9704c', 7)}<path d="M219 56l9 -5M222 68h10M218 78l8 5" stroke="#fff6c8" stroke-width="3" stroke-linecap="round"/>
    ${shadow(92, 214, 26)}<path d="M60 176h-28v38h28z" fill="#b9a98a"/><path d="M28 172h36v6H28z" fill="#e6dcc4"/>
    ${who(92, 214, 2.4, { top: '#f6f0e2', dark: '#ddd2ba', toga: '#c9705a', hair: '#a59a8c', beard: '#b5aa9c', look: 1, r: [13, -22], l: [-8, -13] })}
    ${tag(214, 120, 'みる ちから？', 150, 108.200, 12.5)}
    ${tag(214, 217, 'くもで はねかえる と かんがえた', null, null, 12)}`);

  // ---------- くらい へやの じっけん ----------
  {
    const X = 188, Y = 112, R = 31, t = trace(X, Y, R, 0.861, 1), e = t.pts[2];
    add('rbw-farisi-room', '320 236', 'ファーリスィーは、あながひとつだけのくらいへやをつくり、みずをいれたまるいガラスのびんにひかりをとおしてしらべた', `
      ${sky('rbw-farisi-room', 236, '#8fc4e0', '#f3e8c8')}<circle cx="12" cy="85" r="11" fill="#f2cf6b"/>
      <rect y="206" width="320" height="30" fill="#c9ab7c"/>
      <path d="M40 34H312V206H40Z" fill="#403c4e"/><path d="M34 26Q176 2 318 26V36H34Z" fill="#d9bd8f"/><path d="M34 32H318V38H34Z" fill="#b3935f"/>
      <path d="M36 36H52V206H36Z" fill="#cfae7c"/><path d="M47 36H52V206H47Z" fill="#a5834f"/><path d="M304 36H318V206H304Z" fill="#b3935f"/><rect x="52" y="194" width="252" height="12" fill="#5b4f58"/>
      <rect x="35" y="${f1(t.pts[0][1] - 5)}" width="18" height="10" fill="#fff3c4"/><path d="M0 ${f1(t.pts[0][1] - 3)}H${t.pts[0][0]}V${f1(t.pts[0][1] + 3)}H0Z" fill="#fff3c4"/>
      <path d="M140 160H236V168H140Z" fill="#a97f56"/><path d="M140 166H236V171H140Z" fill="#7d5b3b"/><path d="M148 171h7v23h-7zM221 171h7v23h-7z" fill="#7d5b3b"/>
      <path d="M174 160Q176 148 168 138H208Q200 148 202 160Z" fill="#c9a24c"/><path d="M194 160Q194 148 200 138H208Q200 148 202 160Z" fill="#a37f33"/>
      <path d="M180 66H196V86H180Z" fill="#cfe6ee" opacity=".7"/><rect x="177" y="62" width="22" height="6" rx="3" fill="#e9f6fa"/>${ball(X, Y, R, 0.55)}
      ${line(`M${t.pts.map(p => p.join(' ')).join('L')}`, '#fff3c4', 3)}
      ${RB.map((c, i) => { const a = f => (49 - (i + f) * 4) * Math.PI / 180, L = 70, p = f => `${f1(e[0] - Math.cos(a(f)) * L)} ${f1(e[1] + Math.sin(a(f)) * L)}`; return `<path d="M${e[0]} ${e[1]}L${p(0)}L${p(1.05)}Z" fill="${c}"/>`; }).join('')}
      ${shadow(268, 200, 20)}${who(268, 200, 2.2, { top: '#4f8f8a', dark: '#3b706c', turban: '#efe6d2', beard: '#4a3a30', look: -1, l: [-14, -20] })}
      ${tag(258, 54, 'くらい へや', null, null, 12)}
      ${tag(58, 58, 'あな ひとつ', 44, f1(t.pts[0][1]), 12)}
      ${tag(120, 128, 'みずの びん', 164, 124, 12)}`);
  }

  // ---------- ニュートンの かくど ----------
  add('rbw-newton-angles', '320 262', 'ニュートンは、ふつうのにじのはんけいはいちばんおおきいところで42ど2ふん、ふくこうはいちばんちいさいところで50ど57ふんとけいさんした', `
    ${sky('rbw-newton-angles', 262, '#5f83a6', '#cfdfe4')}
    <path d="M48 190A112 112 0 0 1 272 190Z" fill="#fff" opacity=".22"/>${bow(160, 190, 112, 5, RB)}${bow(160, 190, 160, 4, [...RB].reverse(), 0.6)}
    ${hill(194, 262)}${tree(18, 206, 1)}${tree(302, 202, 0.9)}
    ${line('M160 190L238 112', WHITE, 2.6, 'stroke-dasharray="1 5.500"')}${line('M160 190L57 104', WHITE, 2.6, 'stroke-dasharray="1 5.500"')}
    ${shadow(160, 246, 15)}${rear(160, 246, 1.75, { top: '#8c4a3f', robe: false, bottom: '#e8e2d4', hair: '#c9b9a3', extra: '<path d="M-9 -34Q-13 -30 -11 -26Q-13 -22 -9 -18Q0 -15 9 -18Q13 -22 11 -26Q13 -30 9 -34Z" fill="#c9b9a3"/><path d="M-4 -33Q-5 -25 -4 -18M4 -33Q5 -25 4 -18" stroke="#a8967e" stroke-width="1" fill="none"/>' })}
    ${tag(264, 32, '42ど 2ふん', 239, 111, 12.5)}${tag(52, 32, '50ど 57ふん', 56, 103, 12.5)}
    ${tag(246, 244, 'ニュートン 1704ねん', null, null, 12)}`);

  // ---------- ラングウィズ ----------
  add('rbw-langwith', '320 244', '1722ねん8がつ21にちのゆうがた、ラングウィズは、にじのむらさきのしたに、あかむらさきとみどりのアーチが2ほんずつかわるがわるならぶのをみた', `
    ${sky('rbw-langwith', 244, '#7d8fb0', '#f6dcb4')}
    ${bow(120, 236, 182, 9, RB)}${bow(120, 236, 127, 8, ['#d58fb8', '#84c79a', '#d58fb8', '#84c79a'], 0.95)}
    ${hill(204, 244, '#a9bf82', '#8ca96c')}
    <path d="M262 190V150H284V190Z" fill="#c9b596"/><path d="M276 150H284V190H276Z" fill="#a8946f"/><path d="M259 152L273 98L287 152Z" fill="#7a7f90"/><path d="M273 98L287 152H277Z" fill="#5f6475"/><path d="M284 168L294 156H316V192H284Z" fill="#c9705a"/><path d="M284 172H320V192H284Z" fill="#d8c5a4"/><path d="M269 160h7v12h-7z" fill="#6f6048"/><path d="M294 178h8v8h-8z" fill="#8fb1bf"/>
    ${shadow(120, 234, 18)}${rear(120, 234, 2, { robe: true, top: '#3d3d49', hair: '#d9cfbf', extra: '<path d="M-6 -24.500Q0 -22 6 -24.500L5 -20.500Q0 -18.500 -5 -20.500Z" fill="#fffdf8"/><path d="M-9 -31Q-12 -27 -8 -24H8Q12 -27 9 -31Z" fill="#d9cfbf"/>', r: [12, -26], l: [-10, -14] })}
    ${tag(86, 18, '1722ねん 8がつ21にち', null, null, 12)}${tag(238, 18, 'ゆうがた 5じはん', null, null, 12)}
    ${tag(254, 52, 'あかむらさき 2ほん', 181, 131, 12)}${tag(264, 80, 'みどり 2ほん', 185, 143, 12)}
    <g transform="translate(228 222) rotate(-4)"><rect x="-68" y="-16" width="134" height="32" rx="2" fill="#a88f62" opacity=".4"/><rect x="-70" y="-18" width="134" height="32" rx="2" fill="#f8edcf"/><path d="M-58 8h70" stroke="#cbb88c" stroke-width="1.500"/></g><g class="lb">${T(226, 224, 'ラングウィズの てがみ', 12)}</g>`);

  // ---------- せんの かんがえ ----------
  {
    const half = (x, clear) => `${clear ? `<path d="M${x + 16} 160A64 64 0 0 1 ${x + 144} 160Z" fill="#fff6d0" opacity=".9"/>` : `<path d="M${x + 16} 160A64 64 0 0 1 ${x + 144} 160Z" fill="#fff6d0" opacity=".45"/>`}${bow(x + 80, 160, 66, 4.4)}${clear ? '' : bow(x + 80, 160, 39.6, 3.6, ['#e59ab3', '#86cb9d', '#efb3c4', '#a9dab8'])}`;
    add('rbw-ray-idea', '320 246', 'ひかりをまっすぐすすむせんとかんがえると、にじのうちがわはただあかるくなるだけで、いろのすじがくりかえすわけがない', `
      <defs><clipPath id="rbw-ray-idea-a"><path d="M0 0H157V246H0Z"/></clipPath></defs>${sky('rbw-ray-idea', 246, '#6f97b8', '#c8dce2')}<path d="M0 0H158V246H0Z" fill="#efe0bd"/><path d="M0 40H158M0 80H158M0 120H158M40 0V246M80 0V246M120 0V246" stroke="#e0cd9f" stroke-width="1"/>
      ${line([24, 38, 52].map(y => `M8 ${y}H150`).join(''), '#e0a13a', 2.4)}${[24, 38, 52].map(y => `<path d="M148 ${y - 4}l7 4l-7 4z" fill="#e0a13a"/>`).join('')}
      ${half(0, true)}${puff(196, 28, 0.6, '#c3ced8', '#a1b0be')}${puff(280, 40, 0.7, '#c3ced8', '#a1b0be')}${half(162, false)}
      <path d="M0 160H158V246H0Z" fill="#d9c08c"/><path d="M158 158Q240 150 320 158V246H158Z" fill="#a5cf90"/><path d="M158 184Q240 176 320 184V246H158Z" fill="#8cbf78"/><rect x="156" width="5" height="246" fill="${WHITE}"/>
      ${shadow(138, 236, 17)}${who(138, 236, 1.75, { wear: 'coat', top: '#5d6f94', dark: '#46567a', wig: '#d9cfbf', collar: WHITE, look: 1, r: [9.500, -25], l: [-9, -14] })}<g class="lb">${T(174, 200, '？', 22, '#c0523f', 'middle', 700)}</g>
      ${tag(59, 178, 'せんの かんがえ', null, null, 12.5)}${tag(256, 178, 'ほんとうの にじ', null, null, 12.5)}
      ${tag(238, 226, 'すじが せつめい できない', null, null, 11.5)}`);
  }

  // ---------- 2つの みち ----------
  {
    // 出るむきが同じになる、もう1本の道をさがす
    const defl = b => 2 * Math.asin(b) - 4 * Math.asin(b / 1.333), b1 = 0.76;
    let lo = 0.861, hi = 0.999; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (defl(m) < defl(b1)) lo = m; else hi = m; }
    const X = 218, Y = 92, R = 68, p1 = trace(X, Y, R, lo, 1), p2 = trace(X, Y, R, b1, 1);
    const o1 = p1.pts[2], o2 = p2.pts[2], at = (t, l) => { const e = t.pts[2]; return [e[0] + t.d[0] * l, e[1] + t.d[1] * l]; }, m1 = at(p1, 118), m2 = at(p2, 130), ex = f1((m1[0] + m2[0]) / 2), ey = f1((m1[1] + m2[1]) / 2);
    add('rbw-two-paths', '320 272', 'あめつぶのうしろではねかえってでてくるひかりのうち、ちがうみちをとおってきた2つのぶぶんが、おなじむきにでてかさなる', `
      ${sky('rbw-two-paths', 272, '#5d7f9f', '#b9ced8')}${rain([[40, 96], [84, 122], [24, 150], [66, 176], [130, 20], [300, 24], [306, 150], [284, 190], [250, 214], [200, 236], [148, 120], [120, 70], [70, 72]], '#d5e6ee', 2.4)}
      <path d="M0 226Q160 212 320 224V272H0Z" fill="#8cae86"/>
      ${ball(X, Y, R, 0.75)}
      ${line(ray(8, p1, 122), '#d9604f', 3.4)}${line(ray(8, p2, 134), '#fff0a8', 3.4)}
      <g transform="translate(${ex} ${ey}) rotate(-42)"><circle cx="-12" r="35" fill="#f3cfae"/><path d="M-12 -35A35 35 0 0 0 -30 30Q-12 10 -12 -35Z" fill="#e8b993"/><ellipse cx="-6" rx="26" ry="23" fill="#fffdf8"/><path d="M-32 0A26 23 0 0 0 10 18Q-14 14 -32 0Z" fill="#cfd9de"/><path d="M12 -15.500Q22 0 12 15.500Q5 0 12 -15.500Z" fill="#6b9f86"/><path d="M15 -9Q20 0 15 9Q10.500 0 15 -9Z" fill="${INK}"/></g>
      ${tag(34, f1(p1.pts[0][1] - 13), 'みち 1', null, null, 12)}${tag(34, f1(p2.pts[0][1] + 13), 'みち 2', null, null, 12)}
      <path d="M294 122l10 6M292 60l10 -6M299 92h12" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/>
      ${tag(234, 250, 'めの ところで かさなる', null, null, 12.5)}`);
  }

  // ---------- なみの かさなり ----------
  {
    const W = 126, wv = (x, y, a, ph = 0) => { let d = `M${x} ${f1(y + a * Math.cos(ph))}`; for (let i = 1; i <= 42; i++) d += `L${x + i * 3} ${f1(y - a * -Math.cos(ph + i / 42 * Math.PI * 6))}`; return d; };
    const water = (x, y, a, ph, c, d, h = 20) => `<path d="${wv(x, y, a, ph)}V${y + h}H${x}Z" fill="${c}"/>${line(wv(x, y, a, ph), d, 2.6)}`;
    const col = (x, ph, on) => `${water(x, 42, 8, Math.PI, '#8fc3e2', '#3f7fb4')}${water(x, 90, 8, ph, '#8fc3e2', '#3f7fb4')}`;
    const v = (x, k) => x + W * k / 6;
    add('rbw-interference', '320 246', 'なみとなみがかさなると、やまとやまがそろうところではつよめあい、やまとたにがそろうところではうちけしあう', `
      <rect width="160" height="246" fill="#fbeeb9"/><rect x="160" width="160" height="246" fill="#56607a"/><path d="M0 204H160V246H0Z" fill="#f2d98a"/><path d="M160 204H320V246H160Z" fill="#444d66"/>
      <ellipse cx="80" cy="166" rx="78" ry="42" fill="#fff9d8"/>
      ${col(17, Math.PI)}${col(177, 0)}
      ${[2, 4].map(k => `<path d="M${v(17, k)} 32V196" stroke="#c97f3e" stroke-width="1.500" stroke-dasharray="3 4"/><path d="M${v(177, k)} 32V170" stroke="#dbe4f2" stroke-width="1.500" stroke-dasharray="3 4"/>`).join('')}
      ${arrow(80, 134, 180, 13, '#e09d62', 9)}${arrow(240, 134, 180, 13, '#a9b8d4', 9)}
      ${water(17, 166, 19, Math.PI, '#f2b266', '#d9703a', 32)}${water(177, 168, 0, 0, '#74809c', '#98a4be', 30)}
      ${tag(59, 20, 'やま', null, null, 11.5)}${tag(59, 68, 'やま', null, null, 11.5)}${tag(219, 20, 'やま', null, null, 11.5)}${tag(219, 68, 'たに', null, null, 11.5)}
      ${tag(80, 225, 'つよめあう → あかるい', null, null, 12)}${tag(240, 225, 'うちけしあう → くらい', null, null, 12)}`);
  }

  // ---------- つぶの おおきさ ----------
  {
    const dr = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9d6ea"/><path d="M${f1(x + r * 0.7)} ${f1(y - r * 0.7)}A${r} ${r} 0 0 1 ${f1(x - r * 0.7)} ${f1(y + r * 0.7)}Q${f1(x + r * 0.5)} ${f1(y + r * 0.5)} ${f1(x + r * 0.7)} ${f1(y - r * 0.7)}Z" fill="#6ba6c8"/><circle cx="${f1(x - r * 0.35)}" cy="${f1(y - r * 0.35)}" r="${f1(r * 0.22)}" fill="#fff"/>`;
    const L = [], S = [[182, 44, 5], [208, 34, 13], [240, 50, 7], [270, 36, 10], [300, 48, 4.5], [186, 78, 10], [218, 72, 4], [246, 84, 14], [280, 74, 6], [302, 86, 11], [208, 98, 7]];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) L.push([24 + i * 36 + (j % 2) * 7, 38 + j * 27, 8.5]);
    add('rbw-same-size', '320 246', 'すじがはっきりみえるのは、あめつぶのおおきさがそろっているとき。ヤングのけいさんでは、ちょっけいやく0.33ミリ', `
      ${sky('rbw-same-size', 246, '#6485a4', '#c5d6dc')}
      ${bow(80, 204, 68, 5)}${bow(80, 204, 38, 4.5, ['#e59ab3', '#86cb9d', '#efb3c4', '#a9dab8'])}${bow(240, 204, 68, 5)}<path d="M202 204A38 38 0 0 1 278 204Z" fill="#e8eee9" opacity=".6"/>
      ${hill(200, 246)}<rect x="157.500" width="5" height="246" fill="${WHITE}"/>
      ${L.map(p => dr(...p)).join('')}${S.map(p => dr(...p)).join('')}
      <path d="M15.500 24V34M32.500 24V34M15.500 25H32.500" stroke="${WHITE}" stroke-width="1.600"/>
      ${tag(88, 16, 'やく 0.33ミリ', 34, 25, 12)}
      <circle cx="28" cy="225" r="10" fill="#4c9468"/><path d="M23.500 225l3.500 3.500l6 -7" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tag(92, 225, 'そろって いる', null, null, 13)}
      <circle cx="196" cy="225" r="10" fill="#c9604e"/><path d="M192 221l8 8M200 221l-8 8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>${tag(248, 225, 'ばらばら', null, null, 13)}`);
  }

  // ---------- なみが しゅやくに ----------
  add('rbw-wave-wins', '320 236', 'かじょうこうは、ひかりのなみのかんがえを、19せいきのしゅやくのざにおくりだした', `
    <rect width="320" height="236" fill="#5a4a5e"/><path d="M196 0H240L286 184H150Z" fill="#fff3c4" opacity=".3"/>
    ${bow(218, 160, 100, 6)}${bow(218, 160, 64, 5, [PK, GR, PK, GR])}<path d="M118 160H318V178H118Z" fill="#5a4a5e"/>
    <rect y="176" width="320" height="60" fill="#b78a5c"/><path d="M0 176H320V182H0Z" fill="#cfa676"/><path d="M0 200H320M0 218H320" stroke="#a0764b" stroke-width="1.500"/>
    <path d="M0 0H320V16Q300 30 280 16Q260 30 240 16Q220 30 200 16Q180 30 160 16Q140 30 120 16Q100 30 80 16Q60 30 40 16Q20 30 0 16Z" fill="#b5493f"/><path d="M0 0H22Q26 90 8 188H0ZM320 0H298Q294 90 312 188H320Z" fill="#c9604e"/><path d="M0 0H8Q12 90 2 188H0ZM320 0H312Q308 90 318 188H320Z" fill="#963a32"/>
    <ellipse cx="218" cy="190" rx="66" ry="12" fill="#fff3c4" opacity=".55"/><path d="M172 170H264V188Q218 198 172 188Z" fill="#c9604e"/><ellipse cx="218" cy="170" rx="46" ry="8" fill="#e08a72"/>
    <path d="M180 168Q178 136 190 134Q198 134 204 142Q209 122 218 122Q227 122 232 142Q238 134 246 134Q258 136 256 168Q218 176 180 168Z" fill="#8fc3e2"/><path d="M180 168Q178 158 180 148Q190 160 218 160T256 148Q258 158 256 168Q218 176 180 168Z" fill="#5f9fd0"/><circle cx="211" cy="146" r="2.300" fill="${INK}"/><circle cx="225" cy="146" r="2.300" fill="${INK}"/><circle cx="205" cy="151" r="3" fill="#e3aab2"/><circle cx="231" cy="151" r="3" fill="#e3aab2"/><path d="M214 151q4 4 8 0" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M207 125L205 110L212 116L218 107L224 116L231 110L229 125Q218 121 207 125Z" fill="#f1cd59"/><path d="M218 107L224 116L231 110L229 125Q224 122 218 122Z" fill="#d3a93a"/>
    ${[[44, 176, 11], [68, 180, 12], [94, 177, 11], [56, 160, 10], [82, 159, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c9a24c"/><path d="M${f1(x + r * 0.7)} ${f1(y - r * 0.7)}A${r} ${r} 0 0 1 ${f1(x - r * 0.7)} ${f1(y + r * 0.7)}Q${f1(x + r * 0.5)} ${f1(y + r * 0.5)} ${f1(x + r * 0.7)} ${f1(y - r * 0.7)}Z" fill="#9c7a34"/><circle cx="${x - 3}" cy="${y - 1}" r="1.200" fill="${INK}"/><circle cx="${x + 3}" cy="${y - 1}" r="1.200" fill="${INK}"/>`).join('')}
    ${arrow(150, 178, 90, 22, '#f2cf6b', 9)}
    ${tag(78, 214, 'ひかりは つぶ？', null, null, 12.5)}${tag(226, 214, 'ひかりは なみ！', null, null, 12.5)}${tag(84, 52, 'すじが きめてに', 180, 121, 13)}`);

  // ---------- エアリーの けいさん ----------
  {
    // エアリー関数の2乗（なみの考えで出したあかるさ）
    const ai = x => { let a = 1, b = x, f = 1, g = x; for (let k = 1; k < 60; k++) { a *= x * x * x / ((3 * k - 1) * 3 * k); b *= x * x * x / (3 * k * (3 * k + 1)); f += a; g += b; } return 0.355028 * f - 0.258819 * g; };
    const P = [...Array(71)].map((_, i) => { const x = 2.6 - i * 0.115; return [62 + i * 2.6, (ai(x) / 0.5357) ** 2]; });
    add('rbw-airy', '320 256', '1838ねん、エアリーは、ひかりがつよくあつまるばしょのちかくのあかるさを、なみのかんがえでけいさんした', `
      <rect width="320" height="256" fill="#e9dcc3"/><rect y="222" width="320" height="34" fill="#b78a5c"/>
      <rect x="22" y="12" width="250" height="196" rx="4" fill="#a97f56"/><path d="M28 18H266V202H28Z" fill="#3f5f55"/><path d="M28 18H266V22H28Z" fill="#345047"/><path d="M60 208h8v20h-8zM226 208h8v20h-8z" fill="#8f683f"/>
      ${P.map(([x, v]) => `<rect x="${f1(x)}" y="160" width="2.900" height="16" fill="${v > 0.5 ? '#fff3b0' : '#ffe9a0'}" opacity="${(0.06 + v * 0.94).toFixed(2)}"/>`).join('')}
      ${line(`M${P.map(([x, v]) => `${f1(x)} ${f1(150 - v * 88)}`).join('L')}`, '#f6d673', 3)}
      ${line('M58 42V152H260', '#e8efe9', 2)}<path d="M58 36l-4 8h8zM266 152l-8 -4v8z" fill="#e8efe9"/>
      <g class="lb">${T(66, 40, 'あかるさ', 12, '#fff', 'start')}${T(58, 194, 'そとがわ', 12, '#fff', 'start')}${T(244, 194, 'うちがわ', 12, '#fff', 'end')}${T(144, 54, 'にじ', 14, '#fff', 'middle', 700)}${T(212, 84, 'すじ', 14, '#fff', 'middle', 700)}</g>
      ${line('M196 88L183 97M212 90L212 104M226 88L236 104', '#fff', 1.500)}
      ${shadow(284, 246, 20)}${who(284, 246, 2.1, { wear: 'coat', top: '#4a5a72', dark: '#374459', hair: '#8a7a69', collar: WHITE, look: -1, l: [-14, -23] })}
      ${tag(150, 238, 'エアリー 1838ねん', null, null, 13)}`);
  }

  // ---------- ミーの まるい つぶ ----------
  add('rbw-mie', '320 246', '1908ねん、ミーは、まるいつぶがひかりをちらすようすを、せいかくにけいさんした', `
    ${sky('rbw-mie', 246, '#4f7396', '#b7cedb')}${puff(46, 214, 1.1, '#e4ecf0', '#c3d2dc')}${puff(150, 236, 1.2, '#e4ecf0', '#c3d2dc')}
    <path d="M0 98H132V110H0Z" fill="#fffdf0"/><path d="M0 92H132V116H0Z" fill="#fffdf0" opacity=".25"/>
    ${[[0, 78], [30, 46], [60, 40], [120, 40], [150, 40], [210, 40], [240, 40], [300, 40], [330, 46]].map(([a, l]) => { const q = (a) * Math.PI / 180, d = 48 + l; return arrow(f1(166 + Math.cos(q) * d), f1(104 + Math.sin(q) * d), a + 90, l - 6, '#fbe08a', 7); }).join('')}
    ${ball(166, 104, 40, 0.85)}
    ${who(270, 248, 1.9, { wear: 'coat', top: '#5a5a68', dark: '#44444f', hair: '#6b5a4a', beard: '#6b5a4a', tache: '#5a4a3c', collar: WHITE, look: -1, l: [-10, -17], r: [9, -17] })}<path d="M206 246V218L212 212H320V246Z" fill="#a97f56"/><path d="M206 212H320V218H206Z" fill="#c69a6c"/><path d="M224 204L252 202L256 212H222Z" fill="#fffdf8"/><path d="M229 206.500h18M228 209.500h16" stroke="#8a96a4" stroke-width="1.200"/>
    ${tag(262, 232, 'ミー 1908ねん', null, null, 13)}`);

  // ---------- すじを かぞえる ----------
  add('rbw-look-super', '320 256', 'つぎににじがでたら、いちばんうちがわのむらさきのすぐしたに、ピンクとみどりのすじがなんぼんあるかかぞえる。たいようはみない', `
    ${sky('rbw-look-super', 256, '#6d9fc4', '#dfeceb')}${sun(28, 36, 16)}${puff(276, 20, 0.9, '#b3c0cc', '#96a6b5')}
    ${bow(214, 204, 132, 7.5)}${bow(214, 204, 87, 6, ['#efa3ba', '#93d3a8', '#f2bccb', '#b4dfc1'])}
    ${hill(200, 256)}${tree(306, 208, 0.9)}
    <circle cx="164" cy="143" r="21" fill="#fff" opacity=".16"/><circle cx="164" cy="143" r="21" fill="none" stroke="${WHITE}" stroke-width="3.500"/>
    <path d="M58 228L104 234" stroke="#3f5f3a" stroke-width="10" stroke-linecap="round" opacity=".28"/>${side(58, 228, 2.1, 1, '#e0b24c', { tilt: 14, hand: [12, -24] })}
    ${tag(70, 24, 'みない', 38, 32, 12.5)}${tag(214, 178, 'ここを みる', 176, 153, 12.5)}
    ${tag(214, 234, 'すじは なんぼん？', null, null, 14)}`);

  // ---------- しましま ----------
  add('rbw-history-super', '320 246', 'にじのうちがわに、ピンクとみどりのほそいすじがしましまにならぶ', `
    ${sky('rbw-history-super', 246, '#587b9c', '#c9dadd')}
    ${bow(160, 300, 284, 15)}${bow(160, 300, 194, 8.5, ['#ee9db6', '#8ed0a3', '#f1b4c5', '#abdcba', '#f3cad6', '#c8e6d0'], 0.95)}
    ${hill(196, 246)}${tree(24, 206, 1.1)}${tree(296, 202, 1.2)}
    ${shadow(136, 232, 12)}${rear(136, 232, 1.5, { top: '#c9634e', r: [10, -29] })}${shadow(180, 232, 11)}${rear(180, 232, 1.3, { top: '#e0b24c', hair: '#6b4a35', extra: '<path d="M-8.500 -31Q-12 -24 -8.500 -19H8.500Q12 -24 8.500 -31Z" fill="#6b4a35"/>', l: [-10, -29] })}
    ${tag(160, 158, 'むらさきの したの しましま', 200, 133, 13)}`);

  // ---------- りゅうの ぶひん（rainbow-words と おなじ かお） ----------
  const DG = { a: '#6cb585', b: '#4c9468', c: '#2f5f45', h: '#e0a24c', h2: '#c98f4a', belly: '#f3e2a8' }, DP = { a: '#e79aa6', b: '#c97684', c: '#8c4654', h: '#f0c56a', h2: '#d3a043', belly: '#fff0d6' };
  const head = (x, y, s, dir, rot = 0, c = DG) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s}) rotate(${rot})"><path d="M-22 -8Q-32 -26 -18 -34Q-20 -22 -10 -20ZM-24 4Q-36 0 -34 -14Q-28 -4 -18 -6Z" fill="${c.h}"/><path d="M-10 -18Q-18 -30 -12 -42Q-10 -34 -4 -36Q-8 -28 -2 -18ZM4 -18Q2 -30 12 -38Q11 -31 17 -31Q10 -26 12 -16Z" fill="${c.h2}"/><path d="M-20 -4Q-20 -20 -2 -20Q12 -20 18 -10Q34 -10 36 2Q36 12 22 13Q4 18 -8 14Q-20 10 -20 -4Z" fill="${c.a}"/><path d="M36 2Q36 12 22 13Q4 18 -8 14Q-16 11 -19 3Q0 12 18 7Q30 6 36 2Z" fill="${c.b}"/><path d="M10 8Q22 10 30 5" stroke="${c.c}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="4" cy="-7" r="5.500" fill="#fffdf8"/><circle cx="5.500" cy="-6.500" r="2.800" fill="${INK}"/><circle cx="29" cy="-4" r="1.700" fill="${c.c}"/><circle cx="-4" cy="4" r="3.500" fill="#e8b0b4"/><path d="M24 -8Q34 -20 40 -10M30 8Q42 14 38 24" stroke="${c.h}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`;
  // 点の列にそった胴体。しっぽ（はじめ）が細い。outer=1 で進むむきの左にせびれ
  const body = (P, w, c = DG, outer = 1) => {
    const n = P.length - 1, nn = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l * outer, -(b[0] - a[0]) / l * outer]; };
    const wd = i => w / 2 * Math.min(1, 0.1 + i / n * 2.6), at = (i, k) => { const m = nn(i); return `${f1(P[i][0] + m[0] * wd(i) * k)} ${f1(P[i][1] + m[1] * wd(i) * k)}`; };
    const band = (k1, k2) => `M${P.map((_, i) => at(i, k1)).join('L')}L${P.map((_, i) => at(n - i, k2)).join('L')}Z`;
    let fin = '', sc = '';
    for (let i = 3; i < n - 1; i += 3) fin += `M${at(i - 1, 0.9)}L${at(Math.max(0, i - 1), 1.75)}L${at(i + 1, 0.9)}Z`;
    for (let i = 5; i < n; i += 2) sc += `M${at(i, 0.45)}h.1`;
    return `<path d="${fin}" fill="${c.h}"/><path d="${band(1, -1)}" fill="${c.a}"/><path d="${band(-0.25, -1)}" fill="${c.b}"/><path d="${band(-0.62, -1)}" fill="${c.belly}"/><path d="${sc}" stroke="${c.b}" stroke-width="${f1(w * 0.17)}" stroke-linecap="round"/>`;
  };
  const arcPts = (cx, cy, r, a0, a1, n, wob = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, q = r + wob * Math.sin(i / n * Math.PI * 4); return [cx + Math.cos(a) * q, cy - Math.sin(a) * q]; });
  const leg = (x, y, dir, c = DG) => `<path d="M${x} ${y}q${dir * 8} 6 ${dir * 5} 16" stroke="${c.b}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x + dir * 5} ${y + 16}l-5 6M${x + dir * 5} ${y + 16}l0 8M${x + dir * 5} ${y + 16}l5 6" stroke="${c.h}" stroke-width="2.600" stroke-linecap="round"/>`;
  const paper = (x, y, w, h, s, size, c = '#33507d') => `<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="4" fill="#2a2924" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${WHITE}"/><path d="M${x} ${y + 4}Q${x} ${y} ${x + 4} ${y}H${x + w - 4}Q${x + w} ${y} ${x + w} ${y + 4}V${y + 7}H${x}Z" fill="#5f6470"/><g class="lb">${T(x + w / 2, f1(y + h / 2 + 3 + size * 0.36), s, size, c, 'middle', 700)}</g>`;
  const wood = (h, id) => `<rect width="320" height="${h}" fill="#d2a877"/><path d="M0 ${f1(h * 0.27)}H320M0 ${f1(h * 0.54)}H320M0 ${f1(h * 0.81)}H320" stroke="#b98d5d" stroke-width="2"/>`;

  // ---------- 虹の かんじの ぶひん ----------
  add('rbw-kanji-parts', '320 236', 'にじのかんじは、むし（りゅうやへびのなかま）と、こうというおとをあらわすぶぶんからできている', `
    ${wood(236)}<path d="M0 6L64 0H92L20 60L0 62Z" fill="#fff" opacity=".12"/>
    ${paper(14, 26, 92, 104, '虹', 74)}${paper(138, 26, 72, 104, '虫', 54, '#a3543f')}${paper(238, 26, 68, 104, '工', 52, '#3f7f62')}
    <g class="lb">${T(122, 88, '＝', 20, '', 'middle', 700)}${T(224, 88, '＋', 20, '', 'middle', 700)}</g>
    ${tag(174, 146, 'むし', null, null, 13)}${tag(272, 146, 'おと', null, null, 13)}
    ${shadow(170, 199, 44, 6)}${body(Array.from({ length: 31 }, (_, i) => [122 + i * 2.4, 190 - Math.sin(i / 30 * Math.PI * 3) * 9]), 13, DG)}${head(203, 184, 0.62, 1)}
    ${tag(174, 220, 'りゅう・へび', null, null, 12.5)}
    ${person(270, 250, 1.5, { top: '#e0b24c', legs: false, mouth: 'M-1.800 -27.200Q0 -28.400 1.800 -27.200Q1.500 -25 0 -25Q-1.500 -25 -1.800 -27.200Z' })}<path d="M252 188l-7 -3M252 197l-8 1M288 188l7 -3M288 197l8 1" stroke="#fffdf8" stroke-width="2.500" stroke-linecap="round"/>
    ${tag(272, 168, 'コウ', null, null, 13)}
    <path d="M22 176L96 160L100 165L26 182Z" fill="#8a5b3a"/><path d="M22 176L26 182L10 188Q12 178 22 176Z" fill="#3a3833"/><path d="M34 200H84V222H34Z" fill="#4a4a52"/><path d="M40 204H78V214H40Z" fill="#2c2c32"/>`);

  // ---------- そらに かかる りゅう ----------
  add('rbw-dragon-bow', '320 246', 'むかしのちゅうごくのひとは、そらによこにかかるにじを、へびににたすがたのりゅうだとかんがえた', `
    ${sky('rbw-dragon-bow', 246, '#79b1d4', '#eaf1e6')}
    <path d="M0 190Q14 128 32 124Q46 128 54 160Q66 116 82 118Q98 126 106 190ZM214 190Q224 146 238 144Q250 150 256 170Q268 126 284 126Q306 134 320 190Z" fill="#9fc0bd"/><path d="M82 118Q98 126 106 190H86Q92 150 82 118ZM284 126Q306 134 320 190H296Q298 150 284 126Z" fill="#86aaa8"/>
    ${bow(160, 196, 150, 5.5, RB, 0.9)}
    ${leg(112, 116, 1)}${leg(214, 114, -1)}${body(arcPts(160, 196, 104, 172, 26, 48, 5), 22, DG)}${head(262, 150, 0.95, 1, 18)}
    ${puff(60, 40, 0.6)}${puff(276, 34, 0.55)}
    ${hill(196, 246)}
    <path d="M120 200V178H200V200Z" fill="#e6d4b0"/><path d="M182 178H200V200H182Z" fill="#cdb78e"/><path d="M108 180Q122 174 130 160H190Q198 174 212 180Z" fill="#6f6a66"/><path d="M190 160Q198 174 212 180H186Q188 170 184 160Z" fill="#57524f"/><path d="M152 184h16v16h-16z" fill="#8a5b3a"/>
    ${shadow(58, 232, 14)}${rear(58, 232, 1.65, { robe: true, top: '#b8604e', hair: '#3f342d', r: [11, -29], extra: '<path d="M-7.600 -13.500H7.600V-10.500H-7.900Z" fill="#6b4a40"/><circle cy="-42" r="3.600" fill="#3f342d"/><path d="M-3 -39.500H3" stroke="#d9604f" stroke-width="1.800" stroke-linecap="round"/>' })}
    ${shadow(92, 234, 11)}${rear(92, 234, 1.25, { robe: true, top: '#4f7f94', hair: '#3f342d', extra: '<path d="M-7.600 -13.500H7.600V-10.500H-7.900Z" fill="#33566a"/><circle cx="-5" cy="-41" r="3.300" fill="#3f342d"/><circle cx="5" cy="-41" r="3.300" fill="#3f342d"/>' })}
    ${tag(212, 226, 'そらに かかる りゅう', null, null, 13)}`);

  // ---------- 工は どうたい ----------
  add('rbw-kanji-ko', '320 226', 'こうのぶぶんは、さゆうにわたってそりのあるかたちで、にじのどうたいのかたちとされる', `
    ${sky('rbw-kanji-ko', 226, '#8dbfdc', '#eef3e4')}${cloud(150, 26, 0.7)}${cloud(292, 38, 0.8)}${hill(172, 226)}
    ${shadow(74, 178, 56, 6)}<path d="M20 28H128V170H20Z" fill="#a97f56"/><path d="M122 28H128V170H122Z" fill="#83603e"/><path d="M34 170h8v10h-8zM106 170h8v10h-8z" fill="#83603e"/><path d="M27 35H121V163H27Z" fill="${WHITE}"/><g class="lb">${T(74, 130, '工', 88, '#3f7f62', 'middle', 700)}</g>
    ${arrow(166, 104, 90, 20, '#d9823f', 9)}
    ${body(arcPts(242, 184, 90, 146, 40, 34), 34, DG)}${puff(184, 144, 0.72)}${puff(294, 146, 0.8)}
    ${tag(74, 204, 'おとは コウ', null, null, 13)}${tag(238, 204, 'そりの ある どうたい', null, null, 12.5)}`);

  // ---------- おすと めす ----------
  add('rbw-ko-gei', '320 246', 'むかしは、おすのりゅうをこう（虹）、めすのりゅうをげい（霓）とよんだ', `
    ${sky('rbw-ko-gei', 246, '#5f86b0', '#f3dfc6')}<path d="M0 206L40 168L74 194L120 156L160 190L206 160L244 192L286 164L320 196V246H0Z" fill="#8fabb0"/>${hill(214, 246, '#a9bf82', '#8ca96c')}
    ${leg(37, 108, -1)}${leg(104, 104, 1)}${body(arcPts(74, 142, 52, 196, 40, 34, 4), 18, DG)}${head(114, 96, 0.8, 1, 8)}
    ${leg(283, 108, 1, DP)}${leg(216, 104, -1, DP)}${body(arcPts(246, 142, 52, -16, 140, 34, 4), 18, DP, -1)}${head(206, 96, 0.8, -1, 8, DP)}
    ${paper(48, 112, 52, 58, '虹', 40)}${paper(220, 112, 52, 58, '霓', 40, '#8c4654')}
    ${puff(18, 24, 0.5)}${puff(160, 26, 0.7)}${puff(302, 24, 0.5)}
    ${tag(74, 188, 'おす（コウ）', null, null, 12.5)}${tag(246, 188, 'めす（ゲイ）', null, null, 12.5)}${tag(160, 226, 'あわせて こうげい', null, null, 13)}`);

  // ---------- ふるい よみかた ----------
  {
    const book = (x, c, d, w, n) => `<path d="M${x + 5} 62H${x + 93}V170H${x + 5}Z" fill="#2a2924" opacity=".18"/><path d="M${x + 3} 57H${x + 91}V163H${x + 3}Z" fill="#efe3c4"/><path d="M${x + 89} 57H${x + 91}V163H${x + 3}V161H${x + 89}Z" fill="#cdbb90"/><rect x="${x}" y="52" width="88" height="108" rx="2" fill="${c}"/><path d="M${x + 76} 52H${x + 88}V160H${x + 76}Z" fill="${d}"/><path d="M${x + 76} 52V160M${x + 76} 66H${x + 88}M${x + 76} 92H${x + 88}M${x + 76} 120H${x + 88}M${x + 76} 146H${x + 88}" stroke="#fbf0da" stroke-width="1.500"/><rect x="${x + 10}" y="72" width="58" height="66" rx="2" fill="#fbf2dc"/><g class="lb">${T(x + 39, 113, w, 25, '#3a3833', 'middle', 700)}</g>${tag(x + 44, 182, n, null, null, 12)}`;
    add('rbw-old-names', '320 236', 'ふるいほんのにじのよみかた。こじきではにし、にほんしょきではぬし、まんようしゅうのとうごくのうたではのじ', `
      <rect width="320" height="236" fill="#c5cf9f"/><path d="M0 118H320M160 0V118M80 118V236M240 118V236" stroke="#8d9a68" stroke-width="5"/><g stroke="#b3bf8b" stroke-width="1">${[20, 40, 60, 80, 100, 138, 158, 178, 198, 218].map(y => `<path d="M0 ${y}H320"/>`).join('')}</g>
      <path d="M6 30H314V204H6Z" fill="#2a2924" opacity=".15"/><path d="M4 26H316V200H4Z" fill="#a97348"/><path d="M4 26H316V32H4Z" fill="#c69263"/><path d="M4 194H316V200H4Z" fill="#84552f"/>
      ${book(16, '#5f7fa6', '#486690', 'にし', 'こじき')}${book(116, '#b8604e', '#984a3a', 'ぬし', 'にほんしょき')}${book(216, '#5f9276', '#48775e', 'のじ', 'まんようしゅう')}
      ${tag(160, 218, 'ふるい よみかた', null, null, 13)}<g transform="translate(160 44)">${bow(0, 0, 14, 1.8)}</g>`);
  }

  // ---------- みずの かみ ----------
  add('rbw-water-god', '320 256', 'にほんでも、にじはみずのかみのあらわれとされ、みずのかみはへびのことがおおかった。にじをゆびさすなといわれた', `
    ${sky('rbw-water-god', 256, '#7f9fb8', '#e3ece6')}${puff(36, 30, 0.7, '#dbe3e8', '#b9c6cf')}
    ${bow(176, 152, 112, 6, RB, 0.9)}
    <path d="M0 150Q50 112 100 136Q160 108 220 134Q280 112 320 140V170H0Z" fill="#7fa58c"/><path d="M0 156Q90 136 180 150T320 146V176H0Z" fill="#94b98a"/>
    <path d="M0 160Q160 152 320 160V256H0Z" fill="#6fa9cc"/><path d="M20 176h40M250 172h46M196 240h50M60 226h30M280 226h28" stroke="#a9d2e6" stroke-width="3" stroke-linecap="round"/>
    <g>${[[146, 17], [190, 21], [236, 18]].map(([x, h]) => `<path d="M${x - 17} 198V${198 - h + 8}Q${x - 17} ${198 - h - 8} ${x} ${198 - h - 8}T${x + 17} ${198 - h + 8}V198H${x + 5}V${198 - h + 12}Q${x + 5} ${198 - h + 6} ${x} ${198 - h + 6}T${x - 5} ${198 - h + 12}V198Z" fill="#6cb585"/><path d="M${x + 5} 198V${198 - h + 12}Q${x + 5} ${198 - h + 6} ${x} ${198 - h + 6}Q${x + 11} ${198 - h + 2} ${x + 12} 198Z" fill="#4c9468"/><ellipse cx="${x - 11}" cy="199" rx="11" ry="3" fill="#c7e4f0"/><ellipse cx="${x + 11}" cy="199" rx="11" ry="3" fill="#c7e4f0"/>`).join('')}
    <path d="M264 200V176Q262 158 278 156Q300 154 304 166Q304 176 288 177Q280 178 280 184V200Z" fill="#6cb585"/><path d="M304 166Q304 176 288 177Q280 178 280 184V200H273V182Q274 170 288 170Q298 170 304 166Z" fill="#4c9468"/><circle cx="286" cy="163" r="3.600" fill="#fffdf8"/><circle cx="287" cy="163" r="1.900" fill="${INK}"/><circle cx="281" cy="169" r="2.600" fill="#e8b0b4"/><path d="M303 169l8 2l4 -3M311 171l4 3" stroke="#d9604f" stroke-width="1.800" fill="none" stroke-linecap="round"/><ellipse cx="272" cy="201" rx="16" ry="3.500" fill="#c7e4f0"/></g>
    <path d="M0 190Q70 186 112 208Q124 220 118 256H0Z" fill="#a5cf90"/><path d="M0 210Q60 206 96 224Q104 236 100 256H0Z" fill="#8cbf78"/>
    ${shadow(30, 240, 17)}${rear(30, 240, 1.75, { robe: true, top: '#6d7f9a', hair: '#4a3a30', r: [16, -14], extra: '<path d="M-7.600 -13.500H7.600V-10.500H-7.900Z" fill="#4a5a72"/><circle cy="-42" r="3.300" fill="#4a3a30"/>' })}${shadow(72, 242, 13)}${rear(72, 242, 1.35, { robe: true, top: '#d98a5a', hair: '#4a3a30', r: [11, -27], extra: '<path d="M-7.600 -13.500H7.600V-10.500H-7.900Z" fill="#a85f3a"/><path d="M11 -27L15 -33" stroke="#f3cfae" stroke-width="1.700" stroke-linecap="round"/>' })}
    <circle cx="103" cy="184" r="9" fill="#c9604e"/><path d="M99.500 180.500l7 7M106.500 180.500l-7 7" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>
    ${tag(160, 18, 'にじを ゆびさすな', null, null, 13)}${tag(214, 220, 'みずの かみ ＝ へび', null, null, 13)}`);

  // ---------- レインボー ----------
  add('rbw-rain-bow', '320 226', 'えいごのレインボーは、あめ（レイン）とゆみ（ボウ）をあわせたことば', `
    <defs><clipPath id="rbw-rain-bow-c"><rect x="222" y="26" width="92" height="116" rx="12"/></clipPath></defs>
    <rect width="320" height="226" fill="#c3d9cf"/><path d="M0 178H320V226H0Z" fill="#a7c4b6"/>
    <g fill="#2a2924" opacity=".14"><rect x="9" y="31" width="88" height="116" rx="12"/><rect x="118" y="31" width="84" height="116" rx="12"/><rect x="225" y="31" width="92" height="116" rx="12"/></g>
    <rect x="6" y="26" width="88" height="116" rx="12" fill="#7f9cb8"/>${puff(50, 60, 0.8, '#e4ecf0', '#b9c8d3')}${rain([[24, 82], [40, 88], [56, 82], [72, 88], [30, 106], [47, 112], [63, 106], [80, 110]], '#d8ecf6', 3)}
    <rect x="115" y="26" width="84" height="116" rx="12" fill="#efdcb4"/><path d="M129 112Q134 50 157 50T185 112" fill="none" stroke="#a5683c" stroke-width="7" stroke-linecap="round"/><path d="M157 50Q180 50 185 112" fill="none" stroke="#83502c" stroke-width="3" stroke-linecap="round" transform="translate(-1.500 1.500)"/><path d="M129 112H185" stroke="#fffdf8" stroke-width="2"/><path d="M150 48.500h14v5h-14z" fill="#c9604e"/><path d="M157 124V70" stroke="#6f5b46" stroke-width="2.500"/><path d="M157 60l-5 11h10z" fill="#7d8790"/><path d="M157 130l-5 -7v-8l5 4l5 -4v8z" fill="#c9604e"/>
    <g clip-path="url(#rbw-rain-bow-c)"><rect x="222" y="26" width="92" height="116" fill="#9fcbe2"/>${bow(268, 122, 41, 4.2)}<path d="M222 118Q268 108 314 118V142H222Z" fill="#8cbf78"/>${cloud(244, 48, 0.6)}${cloud(294, 58, 0.5)}</g>
    <g class="lb">${T(104.500, 91, '＋', 19, '', 'middle', 700)}${T(210.500, 91, '＝', 19, '', 'middle', 700)}</g>
    ${tag(50, 160, 'レイン', null, null, 13)}${tag(157, 160, 'ボウ', null, null, 13)}${tag(268, 160, 'レインボー', null, null, 13)}
    ${tag(50, 198, 'あめ', null, null, 14)}${tag(157, 198, 'ゆみ', null, null, 14)}<path d="M50 171v14M157 171v14" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5.500"/>`);
})();
