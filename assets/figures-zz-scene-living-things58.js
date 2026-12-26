// 場面の図：いきもの（ミミズのきほん・うごき・つち・あめ）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, plant, drop, person, add } = window.AHA_SCENE;
  const B = '#d98b8b', D = '#b5636a', L = '#f0b9b3', N = '#e0b8a3';
  const SKY = '#cfe2c6', GR = '#7faf5f', SO = '#8b6649', SD = '#6f4d37', HO = '#54382a', PB = '#a9876a', CA = '#6b4a35';
  const f = n => +n.toFixed(1);
  // 点を なめらかに つなぐ
  const cr = p => p.slice(0, -1).reduce((s, b, i) => {
    const a = p[i - 1] || b, c = p[i + 1], e = p[i + 2] || c;
    return s + `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }, `M${p[0]}`);
  // ミミズ。さいごの点が あたま。band は おびの はじまりと ながさ（ぜんたいを 100 と して）
  const worm = (p, w, o = {}) => {
    const { band = [70, 11], c = B, dk = D, n = 30, smile = true } = o, d = cr(p), e = p[p.length - 1], q = p[p.length - 2], a = Math.atan2(e[1] - q[1], e[0] - q[0]) * 180 / Math.PI;
    const P = (col, wd, x = '') => `<path d="${d}" stroke="${col}" stroke-width="${f(wd)}" ${x}/>`, st = 100 / n;
    return `<g fill="none">${P(dk, w, 'stroke-linecap="round"')}<g transform="translate(-.4 ${f(-w * 0.05)})">${P(c, w * 0.86, 'stroke-linecap="round"')}${P(dk, w * 0.84, `pathLength="100" stroke-dasharray=".6 ${f(st - 0.6)}" opacity=".65"`)}${band ? P(N, w * 0.9, `pathLength="100" stroke-dasharray="0 ${band[0]} ${band[1]} 200"`) : ''}<circle cx="${e[0]}" cy="${e[1]}" r="${f(w * 0.43)}" fill="${c}"/></g>${P(L, w * 0.13, `transform="translate(${f(-w * 0.1)} ${f(-w * 0.23)})" stroke-linecap="round" opacity=".75"`)}${smile ? `<path transform="translate(${e}) rotate(${f(a)}) scale(1 ${Math.cos(a * Math.PI / 180) < -0.01 ? -1 : 1})" d="M${f(w * 0.05)} ${f(w * 0.16)}q${f(w * 0.16)} ${f(w * 0.14)} ${f(w * 0.32)} ${f(-w * 0.06)}" stroke="#8a4249" stroke-width="${f(Math.max(1, w * 0.07))}" stroke-linecap="round"/>` : ''}</g>`;
  };
  // ふしを ならべた ミミズ（よこむき、みぎが あたま）。s は [はば, たかさ] の ならび
  const segs = (x, y, s, o = {}) => {
    const { base = false, band = [], ends = true, c = B, dk = D, bc = N } = o;
    let a = '', b = '', sh = '', hi = '', X = x;
    const cy = h => base ? y - h / 2 : y;
    s.forEach(([w, h], i) => {
      const t = cy(h) - h / 2, q = Math.min(2.2, w * 0.18), d = `M${f(X)} ${f(t)}q${f(w / 2)} ${f(-q)} ${f(w)} 0v${f(h)}q${f(-w / 2)} ${f(q)} ${f(-w)} 0z`;
      if (i >= band[0] && i <= band[1]) b += d; else a += d;
      sh += `M${f(X)} ${f(t + h * 0.72)}h${f(w)}v${f(h * 0.28)}h${f(-w)}z`;
      hi += `${i ? 'L' : 'M'}${f(X + w / 2)} ${f(t + h * 0.2)}`;
      X += w;
    });
    const [, h0] = s[0], [, h1] = s[s.length - 1], cap = (cx, h, dir) => { const k = h * 0.42 + 2, z = cy(h); return `<path d="M${f(cx)} ${f(z - h / 2)}C${f(cx + dir * k * 1.2)} ${f(z - h / 2)} ${f(cx + dir * k * 1.2)} ${f(z + h / 2)} ${f(cx)} ${f(z + h / 2)}Z" fill="${c}"/>`; };
    return `${ends ? cap(x + 0.5, h0, -1) + cap(X - 0.5, h1, 1) : ''}<path d="${a}" fill="${c}" stroke="${dk}" stroke-width=".9"/>${b ? `<path d="${b}" fill="${bc}" stroke="${dk}" stroke-width=".7"/>` : ''}<path d="${sh}" fill="${dk}" opacity=".4"/><path d="${hi}" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>${ends ? `<path d="M${f(X + 1)} ${f(cy(h1) + h1 * 0.16)}q${f(h1 * 0.15)} ${f(h1 * 0.14)} ${f(h1 * 0.28)} -1" stroke="#8a4249" stroke-width="1.3" fill="none" stroke-linecap="round"/>` : ''}`;
  };
  const peb = (l, c = PB) => l.map(([x, y, r = 4]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * 0.75)}" fill="${c}"/>`).join('');
  const tuft = (l, c = '#5c9550') => `<path d="${l.map(([x, y, s = 1]) => `M${x} ${y}q${-1 * s} ${-9 * s} ${-6 * s} ${-14 * s}M${x + 3} ${y}q0 ${-10 * s} ${2 * s} ${-18 * s}M${x + 6} ${y}q${1 * s} ${-7 * s} ${7 * s} ${-12 * s}`).join('')}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // じめんの だんめん。y が じめんの たかさ
  const soil = (h, y, sky = SKY, g = GR) => `${bg(h, sky)}<rect y="${y - 6}" width="320" height="16" fill="${g}"/><rect y="${y + 6}" width="320" height="${h - y - 6}" fill="${SO}"/><path d="M0 ${f(y + (h - y) * 0.62)}Q90 ${f(y + (h - y) * 0.52)} 180 ${f(y + (h - y) * 0.62)}T320 ${f(y + (h - y) * 0.58)}V${h}H0Z" fill="${SD}"/>`;
  // つぶつぶの ふんの やま。(x, y) が すその まんなか
  const cast = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-15, -4], [-5, -4], [5, -4], [15, -4], [-10, -11], [0, -11], [10, -11], [-5, -18], [5, -18], [0, -25]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="${CA}"/><circle cx="${a - 1.6}" cy="${b - 1.8}" r="2.3" fill="#a07a5c"/>`).join('')}</g>`;
  const leaf = (x, y, r = 0, s = 1, c = '#d19a45', d = '#a8732c') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C8 -13 26 -13 38 0C26 13 8 13 0 0Z" fill="${c}"/><path d="M0 0C8 13 26 13 38 0Z" fill="${d}" opacity=".35"/><path d="M-9 1Q0 0 34 0M10 0l6 -6M10 0l6 6M19 0l6 -5M19 0l6 5" stroke="${d}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  const rain = (l, c = '#6a98bd') => `<path d="${l.map(([x, y, n = 12]) => `M${x} ${y}l${f(-n * 0.2)} ${n}`).join('')}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  const grid = (x0, x1, y0, y1, dx, dy, n = 12) => { const o = []; for (let y = y0, k = 0; y < y1; y += dy, k++) for (let x = x0 + (k % 2) * dx / 2; x < x1; x += dx) o.push([f(x), f(y), n]); return o; };
  // さんその つぶ（2つ ひとくみ）
  const oxy = (l, s = 1) => l.map(([x, y]) => `<circle cx="${x - 2.6 * s}" cy="${y}" r="${3.8 * s}" fill="#5b93c0"/><circle cx="${x + 2.6 * s}" cy="${y}" r="${3.8 * s}" fill="#8fc0dc"/>`).join('');
  const cap = (y, s, size = 13) => tag(160, y, s, null, null, size);
  const wave = (x, y, dir, n = 3, c = '#f2cf6b', s = 1) => `<path d="${[...Array(n)].map((_, i) => { const r = (8 + i * 7) * s; return `M${f(x + dir * r * 0.7)} ${f(y - r)}q${f(dir * r * 0.7)} ${f(r)} 0 ${f(2 * r)}`; }).join('')}" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;

  // ================= きほん =================
  add('ewb-cocoon', '320 224', 'かんたいから だした ふくろの なかに たまごを うむ。シマミミズなら 1つの ふくろに 10〜60こ', `
    ${bg(224, SO)}<path d="M0 0H320V26Q240 40 160 28T0 34Z" fill="${SD}"/>${leaf(14, 20, 12, 0.9)}${leaf(262, 18, -14, 1, '#c9634e', '#8f4030')}${leaf(120, 14, 6, 0.8, '#b98a4e', '#7d5a39')}
    ${peb([[24, 116, 6], [300, 74, 6], [292, 190, 8], [18, 190, 5], [306, 128, 4]])}
    <path d="M14 82C60 52 90 100 134 82S180 52 196 60" stroke="${HO}" stroke-width="32" fill="none" stroke-linecap="round"/><ellipse cx="222" cy="136" rx="78" ry="50" fill="${HO}"/>
    ${worm([[14, 84], [50, 72], [90, 86], [134, 82], [164, 64], [194, 62]], 22, { band: [66, 16], n: 26 })}
    <path d="M147 134Q160 132 166 122C184 94 260 94 278 122Q284 132 298 134Q284 138 278 148C260 178 184 178 166 148Q160 138 147 134Z" fill="#c2a052"/><path d="M147 133Q160 131 166 121C184 93 260 93 278 121Q284 131 296 133Q270 162 222 162T147 133Z" fill="#e3c97e"/>
    <ellipse cx="222" cy="135" rx="45" ry="27" fill="#b48f45"/><ellipse cx="222" cy="137" rx="43" ry="25" fill="#f3e3b0"/>
    ${[[194, 134], [206, 126], [220, 122], [234, 124], [247, 131], [200, 144], [212, 138], [226, 136], [240, 141], [252, 143], [209, 152], [222, 151], [236, 153]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.6" fill="#d9bf86"/><circle cx="${x - 0.8}" cy="${y - 0.9}" r="4.6" fill="${WHITE}"/>`).join('')}
    <path d="M182 111Q198 101 218 100" stroke="${WHITE}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    ${tag(92, 48, 'かんたい', 137, 79)}${tag(80, 128, 'ふくろ', 170, 128)}${tag(80, 158, 'たまご', 200, 145)}
    ${cap(204, 'シマミミズなら 1つに 10〜60こ')}`);

  add('ewb-look', '320 236', 'ぬらした かみに のせて、かんたいの ある ほうが あたまか みる。ガサガサ いう おとも きく', `
    ${bg(236, SKY)}${cloud(48, 34, 0.9)}<path d="M0 104Q80 84 170 100T320 92V160H0Z" fill="#9cc27c"/>${tuft([[18, 136], [294, 132]])}
    <g transform="rotate(-13 214 150)">${person(218, 184, 3, { legs: false, top: '#6a98bd', hair: '#6b4a35', arm: `<path d="M-6 -21L-13 -17L-11.500 -25" stroke="#6a98bd" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -21L10 -13" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><ellipse cx="-10.300" cy="-28.500" rx="2" ry="3.200" fill="#f3cfae"/><path d="M-11.500 -31q-2 2.500 0 5" stroke="#e8b993" stroke-width="1" fill="none"/>` })}</g>
    <rect y="146" width="320" height="90" fill="#c9a27c"/><path d="M0 146H320V152H0ZM0 190H320" stroke="#b0835a" stroke-width="1.500" fill="#dcbb92"/>
    <path d="M34 162L272 158L294 208L18 212Z" fill="#a98058" opacity=".45"/><path d="M34 157L270 153L290 203L18 207Z" fill="#e4eff3"/><path d="M44 163L120 161L112 172L40 174Z" fill="#cfe3ec"/><path d="M220 196q22 -6 50 -3" stroke="#cfe3ec" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${drop(300, 196, 3)}${drop(20, 170, 3)}
    <path d="M50 196Q90 186 130 194T244 188" stroke="#9db8c4" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
    ${worm([[52, 188], [88, 178], [126, 188], [166, 180], [204, 186], [240, 178]], 17, { n: 34 })}
    ${T(96, 122, 'ガサガサ', 19, '#b8503c', 'middle', 700)}<path d="M74 136l-6 11M96 134v12M118 136l6 11" stroke="#e09d62" stroke-width="3" stroke-linecap="round"/>
    ${tag(58, 74, 'ぬらした かみ', 48, 168)}${tag(284, 166, 'おび', 201, 184)}
    ${cap(222, 'おびの ある ほうが あたまかな')}`);

  // ================= うごき =================
  add('ewm-hydro', '320 214', 'ほねの かわりに、ふしごとの みずの はいった へや（たいこう）が からだを ささえる', (() => {
    const xs = [44, 88, 132, 176, 220], w = 44;
    return `${soil(214, 30)}${tuft([[30, 28], [262, 28]])}${peb([[22, 58, 5], [292, 60, 6], [170, 50, 3], [30, 186, 6], [298, 178, 5]])}
    <rect x="-10" y="70" width="340" height="96" rx="20" fill="${HO}"/>
    <path d="M-6 80H46V156H-6ZM262 80C294 80 314 98 314 118S294 156 262 156Z" fill="${B}"/><path d="M-6 138H46V156H-6ZM262 138H308Q296 156 262 156Z" fill="${D}" opacity=".45"/><path d="M8 79V157M26 79V157M280 84V152" stroke="${D}" stroke-width="1.600"/>
    ${xs.map(x => `<path d="M${x} 80q22 -6 44 0v76q-22 6 -44 0z" fill="${D}"/><rect x="${x + 3}" y="84" width="38" height="68" rx="11" fill="${L}"/><rect x="${x + 6}" y="87" width="32" height="62" rx="9" fill="#6fa9cb"/><rect x="${x + 6}" y="87" width="32" height="42" rx="9" fill="#a9d3e6"/><ellipse cx="${x + 15}" cy="98" rx="4" ry="6" fill="${WHITE}" opacity=".7"/><circle cx="${x + 28}" cy="135" r="2.500" fill="#cfe7f1"/>`).join('')}
    <path d="M44 107H264" stroke="#c98a5a" stroke-width="7"/><path d="M44 105.500H264" stroke="#e3b98c" stroke-width="2.500"/>
    <path d="M296 128q7 5 12 -3" stroke="#8a4249" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 86H40M270 87Q288 90 296 98" stroke="${L}" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>
    ${tag(100, 54, 'みずの へや', 110, 94)}${tag(222, 54, 'ふし', 242, 79)}
    ${cap(192, 'みずの へやが ほねの かわり')}`;
  })());

  add('ewm-muscles', '320 264', 'わの きんにくが ちぢむと ほそく ながく、たての きんにくが ちぢむと ふとく みじかく なる', (() => {
    const s1 = Array(5).fill([38, 24]), s2 = Array(5).fill([19, 48]);
    return `${bg(264, SO)}<rect y="132" width="320" height="132" fill="${SD}"/>${peb([[14, 20, 5], [306, 118, 5], [300, 18, 4], [20, 246, 5], [304, 240, 6], [16, 122, 4]])}
    <rect x="26" y="44" width="268" height="66" rx="24" fill="${HO}"/><rect x="36" y="162" width="248" height="68" rx="26" fill="#452d21"/>
    ${segs(65, 77, s1, { ends: false })}${[...Array(10)].map((_, i) => `<path d="M${74.500 + i * 19} 65q-6 12 0 24" stroke="#f0b95e" stroke-width="4.500" fill="none"/>`).join('')}
    ${[103, 217].map(x => arrow(x, 63, 180, 13, '#fbe0a0', 6) + arrow(x, 91, 0, 13, '#fbe0a0', 6)).join('')}
    ${arrow(35, 77, 270, 20, '#8fc0dc', 7)}${arrow(285, 77, 90, 20, '#8fc0dc', 7)}
    ${segs(112.500, 196, s2, { ends: false })}<path d="M113 180H207M113 191H207M113 202H207M113 213H207" stroke="#f0b95e" stroke-width="4.500"/>
    ${arrow(108, 196, 90, 24, '#fbe0a0', 7)}${arrow(212, 196, 270, 24, '#fbe0a0', 7)}
    ${tag(86, 24, 'わの きんにく', 93.500, 70)}${tag(216, 24, 'ほそく ながく', null, null, 13)}
    ${tag(86, 144, 'たての きんにく', 122, 180)}${tag(226, 144, 'ふとく みじかく', null, null, 13)}
    ${cap(246, '2しゅるいの きんにく')}`;
  })());

  add('ewm-anchor', '320 240', 'ふとく みじかく なった ふしでは、4ついの ごうもうが つきでて じめんに ささり、ふんばる', (() => {
    const s = [...Array(6).fill([15, 42]), [16, 34], [18, 26], ...Array(5).fill([22, 20])], G = 170;
    let br = '';
    for (let i = 0; i < 6; i++) { const x = 33 + i * 15; br += `M${x} ${G - 3}l-3 15M${x + 6} ${G - 3}l-3 15`; }
    const cx = 254, cy = 66, R = 27;
    const bris = [-4, 14, 56, 74, 106, 124, 166, 184].map(a => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return `M${f(cx + c * (R - 5))} ${f(cy + n * (R - 5))}L${f(cx + c * (R + 11))} ${f(cy + n * (R + 11))}`; }).join('');
    return `${bg(240, SKY)}<path d="M0 120Q100 104 200 118T320 112V180H0Z" fill="#9cc27c"/>${tuft([[8, 128], [204, 130]])}<rect y="${G}" width="320" height="70" fill="${SO}"/><path d="M0 ${G}H320V${G + 5}H0Z" fill="#a47c5b"/>${peb([[150, 190, 5], [306, 186, 5], [130, 212, 4], [290, 226, 5], [26, 222, 5]])}
    <path d="${br}" stroke="#3d2a20" stroke-width="2.200" stroke-linecap="round"/>
    ${segs(28, G, s, { base: true, band: [9, 10] })}
    <path d="M${[0, 1, 2, 3, 4, 5].map(i => `${33 + i * 15} 151l-3 5m9 -5l-3 5`).join('M')}" stroke="#3d2a20" stroke-width="1.800" stroke-linecap="round"/>
    ${arrow(306, 136, 90, 28, '#e09d62', 8)}
    <circle cx="${cx}" cy="${cy}" r="49" fill="${WHITE}"/><circle cx="${cx}" cy="${cy}" r="46" fill="#a47c5b"/><path d="${bris}" stroke="#3d2a20" stroke-width="2.600" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${D}"/><circle cx="${cx}" cy="${cy}" r="${R - 3}" fill="${B}"/><ellipse cx="${cx - 7}" cy="${cy - 12}" rx="9" ry="5" fill="${L}" opacity=".8"/><path d="M${cx - 8} ${cy + 4}q8 8 16 0" stroke="#8a4249" stroke-width="2.400" fill="none" stroke-linecap="round"/>
    ${tag(140, 40, '4ついの ごうもう', 219, 75)}
    ${tag(72, 98, 'ふんばる', null, null, 13)}${tag(238, 134, 'のびる', null, null, 13)}
    ${cap(214, 'けが じめんに ささる')}`;
  })());

  add('ewm-wave', '320 250', 'のびる・ふんばるの なみが、あたまから おしりへ じゅんに つたわって、からだが まえへ すすむ', (() => {
    const row = (x, y, a) => segs(x, y, [...Array(18)].map((_, i) => { const d = Math.abs(i - a); return d <= 2 ? [6.5, 27] : d === 3 ? [9, 20] : [12, 13]; }), { band: [12, 13] });
    // ふとい ふしの まんなかの x
    return `${bg(250, SO)}<path d="M0 78Q80 70 160 78T320 76V152Q240 160 160 152T0 154Z" fill="#7d5a41"/>${peb([[16, 24, 5], [304, 60, 4], [290, 226, 6], [24, 214, 5], [150, 20, 3], [306, 140, 4]])}${leaf(272, 16, 14, 0.7)}
    ${[56, 116, 176].map((y, i) => `<ellipse cx="${136 + i * 32}" cy="${y + 13}" rx="104" ry="6" fill="${HO}" opacity=".55"/>`).join('')}
    ${row(36, 56, 15)}${row(66, 116, 9)}${row(97, 176, 3)}
    <path d="M205 74L186 98M168 136L150 158" stroke="#fbe0a0" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M0 0L-6 9H6Z" transform="translate(183 102) rotate(218)" fill="#fbe0a0"/><path d="M0 0L-6 9H6Z" transform="translate(147 162) rotate(218)" fill="#fbe0a0"/>
    ${num(16, 56, 1)}${num(16, 116, 2)}${num(16, 176, 3)}
    ${tag(272, 40, 'あたま', 229, 54)}${tag(62, 26, 'おしり', 36, 53)}
    ${tag(154, 24, 'ふんばる', 206, 47)}${tag(284, 90, 'のびる', 226, 114)}
    ${arrow(312, 204, 90, 32, '#8fc0dc', 8)}
    ${tag(150, 226, 'なみが うしろへ、からだは まえへ', null, null, 13)}`;
  })());

  // まがった ミミズ（はばが かわる）。まんなかの せんを こまかく とって りんかくを つくる
  const bendy = (p, wf, n = 40) => {
    const C = []; const k = p.length - 1;
    for (let j = 0; j <= n; j++) { const u = Math.min(j / n * k, k - 1e-6), i = Math.floor(u), t = u - i, a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; C.push([0, 1].map(m => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - e[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + e[m]) * t * t * t))); }
    const l = [], r = [], ring = []; let acc = 0;
    C.forEach((c, j) => { const a = C[Math.max(0, j - 1)], b = C[Math.min(n, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy), w = wf(j / n) / 2, s = [-dy / q * w, dx / q * w]; l.push([f(c[0] + s[0]), f(c[1] + s[1])]); r.unshift([f(c[0] - s[0]), f(c[1] - s[1])]); acc += w * w; if (j > 0 && j < n && acc > 330) { acc = 0; ring.push(`M${l[l.length - 1]}L${r[0]}`); } });
    const d = `M${l.join('L')}L${r.join('L')}Z`, h = C[n], q = C[n - 2], a = Math.atan2(h[1] - q[1], h[0] - q[0]) * 180 / Math.PI;
    const e = wf(1);
    return `<path d="${d}" transform="translate(2 5)" fill="${HO}" stroke="${HO}" stroke-width="6" stroke-linejoin="round" opacity=".4"/><path d="${d}" fill="${B}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/><circle cx="${f(C[0][0])}" cy="${f(C[0][1])}" r="${f(wf(0) / 2 + 2.4)}" fill="${B}"/><path d="${ring.join('')}" stroke="${D}" stroke-width="1.500" stroke-linecap="round" opacity=".75"/><path d="M${C.filter((_, j) => j > 1 && j % 3 === 0).map(c => [f(c[0] - 2), f(c[1] - 3)]).join('L')}" stroke="${L}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/><g transform="translate(${f(h[0])} ${f(h[1])}) rotate(${f(a)})"><ellipse rx="${f(e * 0.7)}" ry="${f(e / 2 + 2)}" fill="${B}"/><path d="M1 4q4 3 7 -1" stroke="#8a4249" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  };
  add('ewm-each', '320 220', 'ふしごとに べつべつに のびちぢみ できるので、からだが やわらかく うごく', (() => {
    const stone = (x, y, r, c = '#a9a79c') => `<ellipse cx="${x + 3}" cy="${y + 6}" rx="${r}" ry="${f(r * 0.78)}" fill="${HO}" opacity=".4"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * 0.78)}" fill="${c}"/><ellipse cx="${f(x - r * 0.2)}" cy="${f(y - r * 0.22)}" rx="${f(r * 0.62)}" ry="${f(r * 0.4)}" fill="${WHITE}" opacity=".28"/>`;
    const g = (u, c, s) => Math.exp(-(((u - c) / s) ** 2));
    return `${bg(220, SO)}<path d="M0 150Q90 130 180 156T320 146V220H0Z" fill="${SD}"/>${peb([[20, 30, 5], [296, 28, 5], [160, 30, 4], [306, 178, 5], [24, 190, 6]])}${leaf(262, 40, 30, 0.8)}
    ${stone(92, 66, 27)}${stone(166, 138, 30, '#9a9488')}${stone(236, 78, 25)}
    ${bendy([[24, 74], [48, 116], [92, 118], [126, 88], [166, 78], [204, 112], [240, 130], [286, 116]], u => 9 + 18 * g(u, 0.22, 0.1) + 17 * g(u, 0.72, 0.1) + 2 * g(u, 0.96, 0.05), 90)}
    ${tag(58, 158, 'ちぢむ', 72, 122)}${tag(158, 36, 'のびる', 140, 80)}${tag(270, 168, 'ちぢむ', 211, 118)}
    ${cap(200, 'ふしごとに うごく')}`;
  })());

  add('ewm-robot', '320 220', 'ふしごとに ふとく なったり ほそく なったり して すすむ、ミミズの ような ロボット', `
    ${bg(220, '#dbe6e6')}<rect x="16" y="22" width="82" height="58" rx="4" fill="#f3f6f2"/><path d="M26 58q8 -14 16 0t16 0t16 0t14 -4" stroke="${B}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M28 36H72M28 43H58" stroke="#b7c4c6" stroke-width="3" stroke-linecap="round"/>
    ${person(272, 180, 2.5, { legs: false, top: '#f6f4ec', hair: '#4a3b30' })}<path d="M272 120L268 132L272 144L276 132Z" fill="#6a98bd"/>
    <rect y="148" width="320" height="72" fill="#c4ab8a"/><rect y="146" width="320" height="6" fill="#dcc7a6"/>
    <path d="M34 146C8 150 0 130 -6 118" stroke="#6f7f88" stroke-width="4" fill="none"/>
    <ellipse cx="140" cy="172" rx="118" ry="7" fill="#7a6248" opacity=".4"/>
    ${[[34, 32, 50], [66, 42, 30], [108, 32, 50], [140, 42, 30], [182, 32, 50], [214, 34, 30]].map(([x, w, h], i) => `<rect x="${x}" y="${172 - h}" width="${w}" height="${h}" rx="${h > 40 ? 11 : 7}" fill="${h > 40 ? '#5f93a0' : '#7fb0b8'}"/><rect x="${x + 3}" y="${175 - h}" width="${w - 6}" height="${f(h * 0.5)}" rx="6" fill="#a9cfd2"/><path d="M${x + w * 0.3} ${174 - h}V170M${f(x + w * 0.68)} ${174 - h}V170" stroke="#4d7c88" stroke-width="1.600"/>`).join('')}
    <rect x="244" y="145" width="12" height="24" rx="6" fill="#e09d62"/><circle cx="251" cy="153" r="2" fill="${INK}"/>
    ${[66, 108, 140, 182, 214].map(x => `<rect x="${x - 2.500}" y="146" width="5" height="22" rx="2" fill="#46606a"/>`).join('')}
    ${arrow(296, 178, 90, 26, '#e09d62', 8)}
    ${tag(96, 94, 'ふとい ふし', 124, 128)}${tag(184, 94, 'ほそい ふし', 161, 148)}
    ${cap(202, 'ミミズを まねた ロボット')}`);

  add('ewm-look', '320 226', 'しめった つちの うえで、からだの ふといところが どちらむきに うごいて いくか みる', `
    ${bg(226, SKY)}${cloud(250, 36)}<path d="M0 96Q80 76 170 92T320 84V150H0Z" fill="#9cc27c"/>${tuft([[134, 120], [298, 116], [12, 118]])}
    <path d="M0 134Q160 118 320 134V226H0Z" fill="${SD}"/><path d="M0 150Q160 134 320 150V226H0Z" fill="${CA}"/>
    ${peb([[128, 150, 4], [300, 166, 5], [16, 206, 6], [292, 208, 4]], '#8f6d52')}
    ${shadow(54, 162, 30, 5, 0.25)}${person(54, 162, 2.5, { top: '#e5b844', bottom: '#4f6f8c', long: true, hair: '#6b4a35', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21L13.500 -18" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M14 -17.500L18 -14.500" stroke="#8a6449" stroke-width="1.800" stroke-linecap="round"/><circle cx="15" cy="-17.500" r="1.900" fill="#f3cfae"/><circle cx="21.500" cy="-12.500" r="4.600" fill="#dff0f5" opacity=".8" stroke="#5a6d76" stroke-width="1.200"/>' })}
    <ellipse cx="196" cy="186" rx="98" ry="6" fill="#3b271c" opacity=".6"/>
    ${segs(104, 184, [...Array(16)].map((_, i) => { const d = Math.min(Math.abs(i - 9), Math.abs(i - 1)); return d <= 1 ? [8, 28] : d === 2 ? [10, 21] : [13, 15]; }), { base: true, band: [11, 12] })}
    ${arrow(142, 146, 270, 62, '#f2cf6b', 8)}
    ${tag(212, 118, 'なみは どっちへ？', null, null, 13)}${tag(278, 146, 'あたま', 280, 176)}
    ${cap(210, 'なみの むきを みよう')}`);

  // ================= つち =================
  add('ews-eat', '320 214', 'おちばや つちを たべて、つぶじょうの ふんに する', `
    ${soil(214, 46)}${tuft([[18, 42], [150, 42], [226, 42]])}${plant(286, 52).replace(/<path[^>]*b0835a"\/>/, '')}
    ${peb([[28, 74, 5], [130, 70, 4], [204, 74, 5], [22, 176, 5], [300, 176, 6], [160, 172, 4]])}
    <path d="M10 112Q26 92 60 96Q150 130 210 108Q270 88 330 104V146Q270 154 220 148Q140 160 70 146Q20 146 10 112Z" fill="${HO}"/>
    ${leaf(26, 112, 8, 1)}<circle cx="42" cy="134" r="4" fill="#a07a5c"/><circle cx="52" cy="139" r="3.500" fill="#8b6649"/><circle cx="33" cy="131" r="3" fill="#8b6649"/><circle cx="60" cy="135" r="3" fill="#a07a5c"/>
    ${worm([[250, 122], [222, 120], [184, 130], [144, 132], [108, 124], [80, 120]], 30, { band: [68, 13], n: 26 })}
    <path d="M100 123Q150 136 184 130T246 122" stroke="#7a4b45" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/><path d="M104 124Q150 136 184 130T246 122" stroke="#c99a63" stroke-width="4" stroke-dasharray=".1 9" fill="none" stroke-linecap="round"/>
    ${arrow(214, 97, 90, 34, '#f0b27a', 7)}
    ${cast(290, 142, 0.95)}
    ${tag(50, 78, 'おちば', 40, 108)}${tag(50, 164, 'つち', 42, 134)}${tag(274, 80, 'ふん', 290, 119)}
    ${cap(194, 'たべて ふんに する')}`);

  add('ews-cast', '320 250', 'あなの なかで たべた つちを、じめんの うえに もって きて ふんと して だす', `
    ${soil(250, 74)}${cloud(58, 32, 0.9)}${tuft([[34, 70], [92, 70], [288, 70]])}
    ${peb([[30, 108, 6], [80, 146, 5], [40, 196, 7], [280, 112, 6], [296, 172, 5], [250, 214, 5], [106, 106, 4], [230, 140, 4]])}
    <path d="M160 64V130C160 168 158 186 112 190" stroke="${HO}" stroke-width="34" fill="none" stroke-linecap="round"/>
    ${cast(160, 72, 1.35)}
    ${worm([[160, 78], [161, 104], [160, 134], [154, 164], [136, 182], [114, 188]], 23, { band: [72, 12], n: 28 })}
    <path d="M160 86V132Q160 160 142 176" stroke="#7a4b45" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/><path d="M160 86V132Q160 160 142 176" stroke="#c99a63" stroke-width="4" stroke-dasharray=".1 9" fill="none" stroke-linecap="round"/>
    ${peb([[91, 184, 4], [86, 193, 5], [95, 199, 4], [80, 201, 4]], '#a07a5c')}
    ${arrow(196, 96, 0, 76, '#f0b27a', 9)}
    ${tag(228, 44, 'ふん', 172, 53)}${tag(62, 168, 'つちを たべる', 90, 193)}
    ${cap(230, 'つちを うえに はこぶ')}`);

  add('ews-161', '320 250', 'ダーウィンは、1エーカーで 1ねんに 161トンの つちを ミミズが もちあげると みつもった', (() => {
    const w = [[40, 206], [96, 214], [152, 204], [208, 214], [262, 206]];
    return `${soil(250, 142, '#d5e6ea', '#8dba6a')}<path d="M0 122Q90 100 180 116T320 106V138H0Z" fill="#a9ca88"/>${cloud(270, 32, 0.9)}
    <path d="M0 116H320M0 124H320" stroke="#c9a27c" stroke-width="2.500"/>${[10, 70, 254, 310].map(x => `<rect x="${x}" y="110" width="5" height="26" fill="#a98058"/>`).join('')}
    <path d="M74 142Q92 110 118 92Q146 58 176 60Q206 62 226 94Q252 116 264 142Z" fill="${SD}"/><path d="M74 142Q92 110 118 92Q146 58 176 60Q186 61 194 66Q160 84 150 142Z" fill="${SO}"/>${peb([[104, 128, 5], [124, 104, 4], [150, 76, 4], [226, 118, 5], [208, 84, 4], [244, 134, 4]], '#a07a5c')}
    ${person(36, 150, 2.05, { top: '#4a4f5a', bottom: '#5b4636', hair: '#d8d3c8', mouth: 'M0 0' })}<path d="M19 91Q20 108 36 114Q52 108 53 91Q46 94 36 93Q26 94 19 91Z" fill="#e8e4da"/><path d="M31 97q5 3 10 0" stroke="${INK}" stroke-width="1.500" fill="none" stroke-linecap="round"/>
    ${w.map(([x, y]) => `<path d="M${x} ${y - 6}V${y - 36}" stroke="${HO}" stroke-width="15" stroke-linecap="round"/>${worm([[x - 3, y], [x + 3, y - 10], [x - 1, y - 22], [x + 1, y - 34]], 10, { n: 12, band: [66, 14] })}`).join('')}
    ${[68, 124, 180, 235, 290].map(x => arrow(x, 160, 0, 24, '#f0b27a', 7)).join('')}
    ${T(172, 116, '161トン', 24, '#fffdf8', 'middle', 700)}
    ${tag(56, 36, 'ダーウィン', 40, 70)}
    ${cap(234, '1エーカーで 1ねんに 161トン')}`;
  })());

  add('ews-leaf', '320 236', 'ミミズは おちばを じぶんの あなに ひきこむ', `
    ${bg(236, '#5d7388')}<circle cx="272" cy="34" r="13" fill="#f3e6b8"/><circle cx="46" cy="24" r="1.500" fill="#f3e6b8"/><circle cx="120" cy="38" r="1.500" fill="#f3e6b8"/><circle cx="210" cy="20" r="1.500" fill="#f3e6b8"/>
    <rect y="88" width="320" height="16" fill="#567f55"/><rect y="98" width="320" height="138" fill="#79583f"/><path d="M0 172Q90 158 180 174T320 166V236H0Z" fill="#614331"/>${tuft([[26, 92], [76, 92], [256, 92], [300, 92]], '#4b7350')}
    ${peb([[40, 124, 6], [86, 150, 4], [280, 122, 5], [242, 158, 6], [32, 178, 5], [296, 184, 6]], '#96745a')}
    ${leaf(36, 90, -6, 1, '#b98a4e', '#7d5a39')}${leaf(232, 92, 8, 0.9, '#c9764e', '#8f4a30')}
    <path d="M160 92V128C160 160 170 178 212 184" stroke="#432b20" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M136 88H184L178 100H142Z" fill="#432b20"/>
    ${worm([[222, 186], [194, 183], [172, 170], [162, 150], [160, 134]], 23, { n: 24, band: [66, 14], smile: false })}
    ${leaf(160, 118, -90, 1.75, '#d9a24c', '#a8732c')}
    <path d="M151 131Q160 121 169 131" stroke="#8a4249" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${arrow(206, 126, 180, 46, '#f0b27a', 9)}
    ${tag(98, 58, 'おちば', 153, 74)}${tag(88, 126, 'あな', 146, 118)}
    ${cap(216, 'おちばを ひきこむ')}`);

  add('ews-ruins', '320 236', 'ふるい いせきの いしだたみが、ミミズの ふんで すこしずつ うもれて いく', (() => {
    const col = (x, h) => `<rect x="${x}" y="${112 - h}" width="22" height="${h}" fill="#d9d0bd"/><path d="M${x + 15} ${112 - h}h7v${h}h-7z" fill="#b5ab97"/><path d="M${x + 5} ${112 - h}v${h}M${x + 11} ${112 - h}v${h}" stroke="#c4baa6" stroke-width="2"/><rect x="${x - 4}" y="106" width="30" height="7" rx="2" fill="#c4baa6"/>`;
    const st = [[8, 112], [60, 117], [112, 125], [164, 134], [216, 143], [268, 152]];
    return `${soil(236, 118, '#dbe7e6')}${cloud(150, 30, 0.8)}<path d="M0 104Q90 84 190 100T320 92V120H0Z" fill="#a9ca88"/>
    ${col(40, 66)}<path d="M36 40H66V47H36Z" fill="#e6decd"/>${col(92, 40)}<path d="M92 72l6 -5l6 6l5 -7l5 6z" fill="#d9d0bd"/>${col(262, 54)}<path d="M262 58l8 -7l6 7l8 -4v6h-22z" fill="#d9d0bd"/>
    <path d="M0 112H110L320 108V124H0Z" fill="${GR}"/><path d="M52 118L320 114V160H52Z" fill="${CA}"/><path d="M0 116H60L320 112V120H0Z" fill="${GR}"/>
    ${st.map(([x, y]) => `<rect x="${x}" y="${y}" width="46" height="18" rx="2.500" fill="#a59d8d"/><rect x="${x}" y="${y}" width="46" height="11" rx="2.500" fill="#cfc7b6"/>`).join('')}
    ${cast(134, 118, 0.62)}${cast(192, 116, 0.7)}${cast(244, 115, 0.62)}
    ${worm([[96, 178], [118, 172], [140, 180], [160, 170]], 10, { n: 18 })}${worm([[212, 188], [234, 180], [254, 188], [276, 180]], 10, { n: 18 })}
    ${peb([[30, 166, 5], [66, 190, 5], [186, 168, 4], [304, 200, 4]])}
    ${tag(48, 152, 'いしだたみ', 32, 118)}${tag(196, 74, 'ふん', 192, 103)}
    ${cap(214, 'いしが すこしずつ うもれる')}`;
  })());

  add('ews-white', '320 250', '1789ねん、ギルバート・ホワイトは、ミミズが いなければ つちは つめたく かたく なると かいた', `
    ${room(250, 196, '#eadcc4', '#b98f68')}
    <path d="M152 74Q152 40 188 40H270Q306 40 306 74V104Q306 138 270 138H188Q152 138 152 104Z" fill="${WHITE}"/><circle cx="142" cy="126" r="7" fill="${WHITE}"/><circle cx="128" cy="134" r="4" fill="${WHITE}"/>
    <path d="M168 84H290V122Q290 126 286 126H172Q168 126 168 122Z" fill="#8d9296"/><path d="M168 84H290V92H168Z" fill="#b4bcc0"/><path d="M192 84l5 14l-7 10l4 18M228 84l-4 16l8 10l-3 16M262 84l4 12l-6 12l5 18M197 98l14 5M232 110l16 -5" stroke="#5d656b" stroke-width="2.200" fill="none"/>
    <path d="M270 82q-3 -10 -10 -13M270 82q0 -8 6 -12" stroke="#a99a6a" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M186 58v14M180 61.500l12 7M192 61.500l-12 7M214 60v12M208.500 63l11 6M219.500 63l-11 6" stroke="#8fc0dc" stroke-width="2" stroke-linecap="round"/>
    ${person(78, 210, 2.6, { legs: false, top: '#4a4a52', hair: '#e4dfd3', arm: '<path d="M-6 -21.500L-9.500 -14L-4 -11M6 -21.500L11 -14.500L12.500 -11.500" stroke="#4a4a52" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}<path d="M70 149H86L82 164H74Z" fill="${WHITE}"/><circle cx="55" cy="128" r="6" fill="#e4dfd3"/><circle cx="101" cy="128" r="6" fill="#e4dfd3"/>
    <rect x="14" y="184" width="292" height="10" rx="2" fill="#a0734c"/><rect x="14" y="184" width="292" height="4" fill="#c4966a"/><path d="M26 194h12v40h-12zM282 194h12v40h-12z" fill="#8a6040"/>
    <path d="M86 184L96 176H142L150 184Z" fill="#fff8e6"/><path d="M104 179h22M101 181.500h20" stroke="#8a7a69" stroke-width="1.200"/><circle cx="111" cy="177" r="4.600" fill="#f3cfae"/><path d="M113 179Q124 162 140 150Q138 168 113 179Z" fill="#dce6ea"/><path d="M113 180Q124 166 138 153" stroke="#9db0b8" stroke-width="1.200" fill="none"/>
    <rect x="164" y="170" width="16" height="14" rx="3" fill="#3f4a55"/><rect x="167" y="166" width="10" height="5" fill="#56636f"/>
    ${tag(56, 24, '1789ねん', null, null, 13)}${tag(76, 82, 'ギルバート・ホワイト', 80, 104)}
    ${tag(228, 24, 'ミミズが いないと', null, null, 13)}${tag(238, 152, 'つめたく かたい つち', 244, 116)}
    ${tag(160, 226, 'ミミズは だいじ', null, null, 13)}`);

  add('ews-look', '320 232', 'あめあがりの しばふや はたけで、つぶつぶの ふんの やまと あなの いりぐちを さがす', `
    ${bg(232, '#c5dae5')}${cloud(60, 36, 1, '#eef3f3')}${cloud(196, 28, 0.8, '#eef3f3')}
    <path d="M0 92Q80 72 170 88T320 80V130H0Z" fill="#a9ca88"/><path d="M0 116Q160 100 320 116V232H0Z" fill="${GR}"/><path d="M0 176Q160 160 320 176V232H0Z" fill="#6d9e52"/>
    ${tuft([[18, 132], [122, 124], [196, 126], [152, 200, 0.9], [14, 204], [298, 208, 0.9]])}
    ${[[40, 146], [140, 186], [290, 194]].map(([x, y]) => drop(x, y, 2.8)).join('')}
    ${shadow(268, 172, 30, 5, 0.22)}${person(268, 172, 2.5, { top: '#c9634e', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-14 -16.500M6 -21.500L8.600 -13.500" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-15.300" cy="-15.700" r="1.800" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}<path d="M254 157h12v13h-15q0 -4 3 -4zM270 157h12v9q3 0 3 4h-15z" fill="#e5b844"/>
    <ellipse cx="74" cy="176" rx="40" ry="8" fill="${SD}" opacity=".55"/>${cast(74, 178, 1.45)}
    <ellipse cx="184" cy="166" rx="25" ry="9" fill="${SO}"/><ellipse cx="184" cy="166" rx="15" ry="5.500" fill="#3b271c"/><g>${leaf(183, 163, -72, 0.95)}</g><path d="M169 166a15 5.500 0 0 0 30 0l3 1a18 8 0 0 1 -36 0z" fill="${SO}"/>
    ${tag(64, 106, 'ふんの やま', 72, 142)}${tag(164, 98, 'あなの いりぐち', 174, 166)}
    ${cap(212, 'ふんと あなを さがそう')}`);

  // ================= あめ =================
  add('ewr-skin', '320 220', 'ミミズには はいが なく、しめった からだの かわから さんそを とりこむ', `
    ${bg(220, SD)}<path d="M0 0H320V44Q240 54 160 42T0 48Z" fill="${SO}"/>${peb([[22, 26, 6], [150, 20, 5], [298, 24, 6], [24, 178, 6], [302, 172, 6], [96, 190, 4]])}
    <path d="M-10 122C40 60 80 70 120 118S220 170 300 104" stroke="${HO}" stroke-width="82" fill="none" stroke-linecap="round"/>
    ${worm([[-20, 142], [20, 112], [62, 100], [108, 116], [154, 142], [204, 146], [250, 126], [280, 108]], 46, { band: [70, 13], n: 26 })}
    <g opacity=".85">${[[40, 92], [98, 98], [148, 128], [204, 134]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3" fill="#dff0f5"/>`).join('')}${drop(74, 116, 3, 0, '#cfe7f1')}${drop(176, 150, 3, 0, '#cfe7f1')}${drop(230, 142, 3, 0, '#cfe7f1')}</g>
    ${oxy([[58, 58], [116, 72], [168, 98], [222, 92], [90, 66], [196, 106], [40, 68], [250, 80], [140, 84]])}
    ${[[58, 88, 180], [120, 104, 200], [169, 126, 190], [220, 122, 170]].map(([x, y, r]) => arrow(x, y, r, 14, '#8fc0dc', 6)).join('')}
    ${oxy([[96, 172], [138, 178], [230, 184]])}${arrow(88, 143, 12, 14, '#8fc0dc', 6)}${arrow(156, 169, 10, 14, '#8fc0dc', 6)}${arrow(214, 170, 0, 14, '#8fc0dc', 6)}
    ${tag(202, 56, 'さんそ', 170, 96)}${tag(266, 166, 'しめった かわ', 256, 134)}${tag(52, 24, 'はいは ない', null, null)}
    ${cap(204, 'からだの かわで いきを する')}`);

  add('ewr-water', '320 236', 'ミミズを みずに いれた ままでも なんにちも いきて いた。みずびたしの つちで 31〜50しゅうかん いきた しゅるいも ある', `
    ${room(236, 160, '#e3ebe6', '#c4a27c')}<rect x="116" y="18" width="50" height="50" rx="4" fill="#c4dbe6"/><path d="M141 18V68M116 43H166" stroke="${WHITE}" stroke-width="4"/>
    <rect y="160" width="320" height="76" fill="#b98f68"/><rect y="158" width="320" height="6" fill="#d3ab82"/>
    ${shadow(84, 182, 66, 7, 0.25)}${shadow(238, 182, 66, 7, 0.25)}
    <rect x="22" y="82" width="124" height="100" rx="9" fill="#eaf4f6"/><path d="M26 100H142V172Q142 178 136 178H32Q26 178 26 172Z" fill="#8fc0dc"/><path d="M26 100H142V130H26Z" fill="#abd3e6"/><path d="M26 100H142" stroke="${WHITE}" stroke-width="2.500"/>
    ${worm([[44, 160], [62, 146], [82, 158], [102, 150], [118, 134]], 15, { n: 26 })}${[[50, 122], [70, 112], [128, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="none" stroke="${WHITE}" stroke-width="1.500"/>`).join('')}
    <path d="M34 92V168" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <rect x="176" y="82" width="124" height="100" rx="9" fill="#eaf4f6"/><path d="M180 96H296V172Q296 178 290 178H186Q180 178 180 172Z" fill="#8fc0dc"/><path d="M180 112Q210 106 238 112T296 110V172Q296 178 290 178H186Q180 178 180 172Z" fill="#7a6455"/><path d="M180 146Q230 138 296 148V172Q296 178 290 178H186Q180 178 180 172Z" fill="#665246"/><path d="M180 96H296" stroke="${WHITE}" stroke-width="2.500"/>
    ${[[194, 124], [214, 164], [284, 164], [262, 120], [226, 120], [286, 134]].map(([x, y]) => drop(x, y, 2.6, 0, '#a9d3e6')).join('')}
    ${worm([[198, 158], [216, 144], [236, 154], [256, 146], [272, 132]], 14, { n: 26 })}<path d="M188 92V168" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    ${tag(62, 34, 'みずの なか')}${tag(62, 60, 'なんにちも', null, null, 13)}
    ${tag(246, 34, 'みずびたしの つち', null, null, 11.5)}${tag(246, 60, '31〜50しゅうかん', null, null, 12)}
    ${cap(212, 'おぼれるから では ない')}`);

  add('ewr-move', '320 230', 'つちの なかを ほるより、ぬれた じめんの うえを はう ほうが はやく とおくへ いける', `
    ${soil(230, 104, '#b9cdd8', '#77a65c')}${cloud(64, 26, 1.2, '#8fa3ad')}${cloud(176, 20, 1, '#a3b4bc')}${cloud(268, 28, 1.2, '#8fa3ad')}
    ${rain(grid(18, 318, 42, 64, 38, 20))}${tuft([[8, 102]])}
    <path d="M0 98H320V110H0Z" fill="#9a7657"/><path d="M30 100h52M196 100h70M120 101h40" stroke="#b9d9e6" stroke-width="3" stroke-linecap="round"/>
    ${worm([[78, 94], [100, 86], [124, 94], [148, 87], [172, 92]], 15, { n: 28 })}<path d="M48 82H64M40 90H60M50 97H64" stroke="${WHITE}" stroke-width="2.500" stroke-linecap="round"/>
    ${arrow(306, 84, 90, 100, '#e09d62', 9)}
    <path d="M-10 166C30 150 60 176 118 162" stroke="${HO}" stroke-width="24" fill="none" stroke-linecap="round"/>
    ${worm([[26, 162], [48, 164], [72, 168], [94, 166], [114, 162]], 15, { n: 28 })}
    ${peb([[138, 154, 5], [141, 166, 6], [136, 176, 4], [220, 144, 6], [290, 160, 7], [250, 186, 5], [20, 130, 5], [96, 132, 4]])}
    ${arrow(172, 164, 90, 16, '#f0b27a', 8)}
    ${tag(230, 62, 'すいすい', null, null, 13)}${tag(216, 166, 'ゆっくり', null, null, 13)}
    ${cap(208, 'ぬれた じめんは はやい')}`);

  // モグラ（ひだりむき）。(x, y) は からだの まんなか
  const mole = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M36 4q10 -2 14 -8" stroke="#8a6f6a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-40 6C-34 -12 -14 -22 6 -21C30 -20 42 -6 40 8C38 20 20 22 0 22C-20 22 -34 18 -40 6Z" fill="#4d4850"/><path d="M-36 2C-28 -12 -12 -20 6 -19C22 -18 32 -12 36 -4C10 -12 -12 -8 -36 2Z" fill="#6d6670"/><ellipse cx="-41" cy="5" rx="5" ry="4" fill="#e3a3a6"/><circle cx="-27" cy="-2" r="1.500" fill="${INK}"/><path d="M-32 9q4 3 8 1" stroke="#2f2b33" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M-30 13l-5 0M-30 10l-6 -2" stroke="#8a838c" stroke-width="1"/><path d="M-10 6C-22 4 -28 12 -26 20C-20 26 -10 22 -6 14Z" fill="#e3b0a8"/><path d="M-25 11l-6 0M-27 14.500l-6 2M-26 18l-5 4M-23 21l-3 5M-18 22l0 5" stroke="#f3e3d6" stroke-width="2.600" stroke-linecap="round"/><path d="M18 21q8 5 14 1" stroke="#e3b0a8" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
  add('ewr-mole', '320 244', 'あまつぶの ゆれを、ミミズを たべる モグラの ゆれと まちがえる？ じっけんでは たしかめられて いない', `
    ${soil(244, 84, '#b9cdd8', '#77a65c')}${cloud(60, 24, 1.2, '#8fa3ad')}${cloud(154, 20, 1, '#a3b4bc')}
    ${rain(grid(24, 178, 40, 64, 34, 18))}${tuft([[210, 82], [292, 82]])}<path d="M30 78l-5 -5M36 77v-7M42 78l5 -5M98 78l-5 -5M104 77v-7M110 78l5 -5" stroke="#6a98bd" stroke-width="2.200" stroke-linecap="round"/>
    ${peb([[20, 118, 5], [24, 190, 5], [186, 106, 4], [300, 112, 6], [160, 188, 5]])}
    <path d="M24 98q12 9 24 0M18 106q18 14 36 0M92 98q12 9 24 0M86 106q18 14 36 0" stroke="#f2cf6b" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="M36 158Q90 134 140 150" stroke="${HO}" stroke-width="30" fill="none" stroke-linecap="round"/>
    ${worm([[136, 152], [114, 144], [90, 152], [66, 146], [44, 154]], 16, { n: 28, band: [70, 11] })}
    <path d="M222 152Q222 124 262 122H330V188H262Q222 186 222 152Z" fill="${HO}"/>${mole(272, 154, 0.98)}
    ${wave(212, 152, -1, 3)}
    ${T(78, 136, '？', 19, WHITE, 'middle', 700)}
    ${tag(228, 34, 'あまつぶ？', 159, 48)}${tag(256, 108, 'モグラ？', 268, 137)}
    ${cap(200, 'あめを モグラと まちがえる？')}${cap(226, 'じっけんでは たしかめられて いない', 12)}`);

  add('ewr-grunt', '320 256', 'くいを うって こすり、じめんを ゆらすと ミミズが でて くる。モグラの ゆれでは でて きたが、つよい あめでは ほとんど でなかった', (() => {
    const up = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y + 1}" rx="${8 * s}" ry="3" fill="#3b271c"/>${worm([[x, y], [x - 1 * s, y - 10 * s], [x + 3 * s, y - 20 * s], [x + 9 * s, y - 24 * s]], 8 * s, { n: 10, band: null })}`;
    return `${soil(256, 126)}<rect x="214" width="106" height="120" fill="#a9bdc8"/>${cloud(244, 50, 0.9, '#7f929c')}${cloud(294, 48, 0.9, '#8fa3ad')}${rain(grid(224, 320, 66, 116, 15, 17, 13))}
    ${peb([[16, 156, 4], [94, 210, 4], [200, 142, 4], [122, 206, 5], [302, 206, 5]])}
    <path d="M107 0V256M214 0V256" stroke="${WHITE}" stroke-width="3" opacity=".75"/>
    <path d="M56 88H66V160L61 172L56 160Z" fill="#b0835a"/><path d="M62 88H66V160L62 170Z" fill="#8a6040"/>
    ${person(30, 130, 1.75, { top: '#6a98bd', bottom: '#5b4636', hair: '#4a3b30', arm: '<path d="M-6 -21.500L-2 -16L8 -21M6 -21.500L15 -22" stroke="#5586ad" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' })}<rect x="38" y="85" width="46" height="6" rx="2" fill="#7f8c92" transform="rotate(-4 61 88)"/><circle cx="46" cy="91" r="3.500" fill="#f3cfae"/><circle cx="57" cy="91" r="3.500" fill="#f3cfae"/>
    ${wave(64, 154, 1, 3, '#f2cf6b', 0.8)}${wave(58, 154, -1, 3, '#f2cf6b', 0.8)}
    ${up(88, 124)}
    <path d="M124 176Q124 158 146 156H196Q206 158 206 176T190 196H146Q124 194 124 176Z" fill="${HO}"/>${mole(168, 178, 0.68)}
    <path d="M144 148q18 -11 36 0M138 140q24 -14 48 0" stroke="#f2cf6b" stroke-width="2.600" fill="none" stroke-linecap="round"/>${up(130, 124)}${up(158, 124)}${up(184, 124)}
    <path d="M230 176Q260 160 304 172" stroke="${HO}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M234 200Q262 190 290 200" stroke="${HO}" stroke-width="18" fill="none" stroke-linecap="round"/>${worm([[230, 175], [250, 170], [272, 168], [300, 172]], 11, { n: 20 })}${worm([[288, 200], [268, 196], [252, 197], [236, 200]], 9, { n: 20 })}
    ${tag(53, 20, 'くいを こする')}${tag(160.5, 20, 'モグラの ゆれ')}${tag(267, 20, 'つよい あめ')}
    ${tag(53, 234, 'でて くる', null, null, 13)}${tag(160.5, 234, 'でて くる', null, null, 13)}${tag(266, 234, 'ほとんど でない', null, null, 11.5)}`;
  })());

  add('ewr-oxygen', '320 240', 'よるに さんそを たくさん つかう しゅるいの ミミズほど、あめの ひに でて きた', `
    ${bg(240, '#4f6479')}${cloud(66, 48, 1.1, '#7a8d9d')}${cloud(258, 48, 1.1, '#7a8d9d')}${rain(grid(12, 320, 66, 100, 30, 17), '#9fc3d8')}
    <rect y="112" width="320" height="14" fill="#567f55"/><rect y="122" width="320" height="118" fill="#79583f"/><path d="M0 186Q90 176 180 188T320 180V240H0Z" fill="#614331"/>${peb([[18, 146, 5], [140, 150, 4], [180, 138, 4], [304, 186, 5], [70, 180, 4]], '#96745a')}
    <path d="M12 118h50M100 119h40" stroke="#a9d3e6" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="38" cy="117" rx="13" ry="4" fill="#3b271c"/><path d="M38 118V168" stroke="#432b20" stroke-width="22" stroke-linecap="round"/>
    ${worm([[40, 156], [38, 134], [42, 114], [62, 102], [86, 108], [112, 102]], 16, { n: 28 })}
    ${oxy([[64, 82], [86, 88], [108, 80], [74, 124], [96, 126], [132, 90], [22, 98], [116, 122], [136, 112]], 0.95)}
    <path d="M196 158Q240 140 290 156" stroke="#432b20" stroke-width="32" fill="none" stroke-linecap="round"/>
    ${worm([[198, 160], [220, 150], [244, 156], [266, 148], [288, 156]], 16, { n: 28, c: '#b98a7a', dk: '#8a5a50' })}${oxy([[222, 134], [262, 132]], 0.95)}
    ${tag(80, 20, 'さんそ たくさん', null, null, 13)}${tag(240, 20, 'さんそ すこし', null, null, 13)}
    ${tag(98, 160, 'でて くる', null, null, 13)}${tag(242, 188, 'でて こない', null, null, 13)}
    ${cap(220, 'たくさん つかう ほうが でる')}`);

  add('ewr-after', '320 236', 'でて きた ミミズは、とりに たべられたり みちで うごけなく なったり するが、おおくは また つちに もどる', `
    ${bg(236, '#c5dae5')}${cloud(212, 32, 1, '#eef3f3')}<path d="M0 88Q80 68 170 84T320 76V120H0Z" fill="#a9ca88"/>
    <path d="M0 108H196L176 236H0Z" fill="#8f999d"/><path d="M196 108H204L186 236H176Z" fill="#c9cfcf"/><path d="M204 108H320V236H186Z" fill="${SO}"/><path d="M204 108H320V120Q260 128 202 120Z" fill="${GR}"/>${tuft([[222, 116], [300, 116], [268, 112]])}<path d="M200 150Q260 140 320 152V236H187Z" fill="${SD}" opacity=".6"/>
    <ellipse cx="150" cy="128" rx="24" ry="5" fill="#a9ccdb"/><ellipse cx="28" cy="206" rx="22" ry="5" fill="#a9ccdb"/>
    ${shadow(54, 151, 26, 4, 0.25)}<path d="M50 132V150M60 132V150M50 150l7 1M60 150l7 1M50 150l-5 1M60 150l-5 1" stroke="#c98a3e" stroke-width="2.200" stroke-linecap="round"/><path d="M26 112L8 104L12 120Z" fill="#5d5148"/><path d="M18 114C24 100 44 98 58 100C62 88 84 86 86 100C86 124 72 138 52 137C34 136 22 128 18 114Z" fill="#8a7666"/><path d="M50 136C70 138 84 120 85 106C76 116 60 118 46 126Z" fill="#d9c4a6"/><path d="M26 112C36 104 52 106 62 116C52 128 34 126 26 112Z" fill="#65574c"/><circle cx="76" cy="98" r="2" fill="${INK}"/><path d="M85 98L98 104L85 106Z" fill="#e5a63e"/>
    ${worm([[96, 148], [108, 143], [120, 149], [132, 144]], 8, { n: 18 })}
    ${worm([[56, 192], [74, 186], [94, 193], [114, 188], [132, 192]], 11, { n: 26, c: '#c58a86', smile: false })}
    <ellipse cx="282" cy="180" rx="17" ry="7" fill="#3b271c"/>${worm([[216, 168], [234, 158], [254, 160], [270, 168], [281, 180]], 14, { n: 26, smile: false })}<path d="M265 180a17 7 0 0 0 34 0l5 1a22 12 0 0 1 -44 0z" fill="${SD}"/>
    ${arrow(262, 142, 105, 34, '#e09d62', 8)}
    ${tag(70, 68, 'とりに たべられる', 68, 90)}${tag(84, 170, 'みちで うごけない', 94, 190, 11.5)}
    ${cap(216, 'おおくは つちに もどる')}`);

  add('ewr-look', '320 240', 'あめあがりの あさ、みちの ミミズが どっちへ むかって いるか みる。さわったら てを あらう', `
    ${bg(240, '#cfe3ea')}<circle cx="38" cy="52" r="20" fill="#f2cf6b" opacity=".35"/><circle cx="38" cy="52" r="13" fill="#f2cf6b"/>${cloud(116, 34, 0.9)}
    <path d="M0 88Q80 68 170 84T320 74V124H0Z" fill="#a9ca88"/><rect y="104" width="320" height="24" fill="${GR}"/>${tuft([[14, 122], [132, 122], [176, 122]])}
    <rect y="124" width="320" height="116" fill="#b4b6b0"/><rect y="124" width="320" height="6" fill="#d6d7d0"/><path d="M0 166H320M70 130L56 166M176 130V166M270 130L286 166M118 166L108 240M232 166L244 240" stroke="#9fa29d" stroke-width="2"/>
    <ellipse cx="38" cy="188" rx="30" ry="7" fill="#a9ccdb"/><path d="M22 186q10 -4 20 -2" stroke="${WHITE}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${shadow(84, 176, 26, 4.5, 0.22)}${person(84, 176, 2.45, { top: '#5f9f7f', bottom: '#4f6f8c', long: true, hair: '#5a4334', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L14 -17" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15.300" cy="-16.200" r="1.800" fill="#f3cfae"/>' })}<path d="M71 161h12v14h-15q0 -4 3 -4zM85 161h12v10q3 0 3 4h-15z" fill="#c9634e"/>
    <ellipse cx="186" cy="194" rx="50" ry="5" fill="#6f7472" opacity=".45"/>${worm([[142, 190], [164, 182], [186, 191], [208, 183], [230, 189]], 15, { n: 30 })}
    ${arrow(284, 188, 90, 26, '#e09d62', 8)}
    ${tag(196, 152, 'どっちへ？', null, null, 13)}
    <circle cx="264" cy="64" r="46" fill="${WHITE}"/><circle cx="264" cy="64" r="42" fill="#bfd9e4"/><path d="M278 24V36H258V44" stroke="#8d9ca4" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M272 24h12" stroke="#6f7f88" stroke-width="5" stroke-linecap="round"/><path d="M258 47V84" stroke="#5b9cc8" stroke-width="6" stroke-linecap="round"/>
    <path d="M228 84L250 70Q256 64 262 68L272 74Q275 78 270 79L258 79L238 96Z" fill="#f3cfae"/><path d="M300 84L276 74Q268 68 262 74L252 82Q252 87 258 86L270 85L290 96Z" fill="#e8b993"/>${[[246, 66], [274, 64], [280, 72], [252, 92], [266, 94]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + i % 2 * 1.5}" fill="${WHITE}" opacity=".9"/>`).join('')}
    ${tag(262, 116, 'てを あらう')}
    ${cap(222, 'どっちへ むかって いるかな')}`);
})();
