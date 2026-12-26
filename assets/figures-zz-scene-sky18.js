// 場面の図：なつと ふゆ（きせつ）と、とうじを みつけた むかしの はなし
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f = n => +n.toFixed(1), rad = Math.PI / 180;
  const lab = (...a) => `<g class="lb">${T(...a)}</g>`;
  const note = (x, y, s, size = 12.5) => tag(x, y, s, null, null, size);
  const grad = (id, h, a, b) => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="${h}" fill="url(#${id})"/>`;
  // ほしぞら
  const space = h => { let s = ''; for (let i = 0; i < 34; i++) s += `M${(i * 97 + 13) % 317} ${(i * 61 + 7) % h}h0`; return `${bg(h, '#26345a')}<path d="M0 ${f(h * 0.7)}Q120 ${f(h * 0.4)} 320 ${f(h * 0.62)}V${h}H0Z" fill="#2f3f69"/><path d="${s}" stroke="#dfe6f2" stroke-width="1.800" stroke-linecap="round" opacity=".7"/>`; };
  const star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${f(r * 1.7)}" fill="#f2cf6b" opacity=".16"/><circle cx="${x}" cy="${y}" r="${f(r * 1.3)}" fill="#f2cf6b" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f2cf6b"/><circle cx="${f(x - r * 0.2)}" cy="${f(y - r * 0.2)}" r="${f(r * 0.65)}" fill="#f8e2a0"/>`;

  // ---------- ちきゅう（ほんとうの かたちを あらく なぞった 陸） ----------
  const LAND = [
    [68, 180, 60, 163, 52, 157, 60, 155, 54, 137, 43, 132, 39, 127, 35, 129, 34, 126, 40, 121, 37, 121, 30, 122, 22, 114, 20, 106, 10, 108, 13, 100, 2, 103, 14, 97, 21, 90, 8, 78, 22, 70, 25, 62, 13, 45, 30, 33, 36, 36, 38, 23, 45, 12, 37, -9, 50, 2, 62, 5, 70, 22, 68, 45, 73, 80, 77, 104, 72, 140],
    [36, -6, 37, 10, 31, 32, 12, 43, 11, 51, -5, 40, -25, 34, -34, 20, -16, 12, 4, 8, 5, -6, 15, -17, 28, -12],
    [-12, 131, -17, 139, -11, 142, -25, 153, -38, 149, -35, 137, -32, 132, -35, 117, -22, 114],
    [7, 117, 1, 118, -4, 115, 1, 109], [-1, 131, -4, 144, -10, 150, -8, 139], [5, 96, -6, 105, -3, 106],
    [70, -160, 60, -150, 55, -130, 40, -124, 23, -110, 15, -95, 8, -80, 20, -88, 30, -90, 25, -81, 45, -65, 60, -65, 70, -90],
  ];
  const JP = [45, 142, 43, 145, 41, 141, 36, 141, 34, 137, 33, 132, 31, 131, 34, 131, 36, 136, 41, 140];
  // lon0 = まんなかの けいど、tilt = きたの はしが みぎへ かたむく かくど、top = きたの まうえから みる
  const proj = (cx, cy, r, lon0, tilt, top) => (la, lo) => {
    const p = la * rad, l = (lo - lon0) * rad;
    let x = Math.cos(p) * Math.sin(l), y = -Math.sin(p), z = Math.cos(p) * Math.cos(l);
    if (top) { y = z; z = Math.sin(p); }
    if (z < 0) { const d = Math.hypot(x, y) || 1; x /= d; y /= d; }
    const c = Math.cos(tilt * rad), s = Math.sin(tilt * rad);
    return [f(cx + r * (x * c - y * s)), f(cy + r * (x * s + y * c)), z];
  };
  // side = よるの がわ（1 みぎ、-1 ひだり、0 なし、2 ぜんぶ）
  const earth = (cx, cy, r, lon0, tilt, side, o = {}) => {
    const P = proj(cx, cy, r, lon0, tilt, o.top);
    const poly = (a, min = 0) => {
      const n = a.length / 2, out = []; let seen = false;
      for (let i = 0; i < n; i++) {
        const la = a[2 * i], lo = a[2 * i + 1], j = (i + 1) % n; let dl = a[2 * j + 1] - lo; if (dl > 180) dl -= 360; if (dl < -180) dl += 360;
        for (let k = 0; k < (r > 50 ? 2 : 1); k++) { const q = P(la + (a[2 * j] - la) * k / 2, lo + dl * k / 2); if (q[2] > min) seen = true; const v = `${q[0]} ${q[1]}`; if (out[out.length - 1] !== v) out.push(v); }
      }
      return seen ? `M${out.join('L')}Z` : '';
    };
    const c = Math.cos(tilt * rad), s = Math.sin(tilt * rad), ax = (d) => `${f(cx + s * r * d)} ${f(cy - c * r * d)}`;
    // きたと みなみの こおり
    const cap = o.top ? '' : [1, -1].map(k => { const a = P(k * 73, lon0 - 90), b = P(k * 73, lon0 + 90); return `<path d="M${a[0]} ${a[1]}A${r} ${r} 0 0 ${k > 0 ? 1 : 0} ${b[0]} ${b[1]}Z" fill="#eef4f6"/>`; }).join('');
    const night = side === 2 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b2747" opacity=".5"/><path d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}A${r} ${f(r * 0.85)} 0 0 0 ${cx - r} ${cy}Z" fill="#fff" opacity=".35"/>` : side ? `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 ${side > 0 ? 1 : 0} ${cx} ${cy + r}Z" fill="#1b2747" opacity=".62"/>` : '';
    const glow = `<circle cx="${cx}" cy="${cy}" r="${f(r * 1.08)}" fill="#9fd0ee" opacity=".3"/>`;
    const axis = o.top ? '' : `<path d="M${ax(1.32)}L${ax(1)}M${ax(-1)}L${ax(-1.32)}" stroke="#f3e6d6" stroke-width="${r > 30 ? 3.5 : 2.4}" stroke-linecap="round"/><circle cx="${ax(1.32).split(' ')[0]}" cy="${ax(1.32).split(' ')[1]}" r="${r > 30 ? 4.5 : 3}" fill="#d9705b"/>`;
    const eq = o.eq ? `<path d="M${f(cx - c * r)} ${f(cy - s * r)}L${f(cx + c * r)} ${f(cy + s * r)}" stroke="#fff" stroke-width="1.600" stroke-dasharray="4 3"/>` : '';
    return `${axis}${glow}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#5b95c4"/><path d="${LAND.map(a => poly(a)).join('')}" fill="#6fae78" stroke="#6fae78" stroke-width="1" stroke-linejoin="round"/>${cap}<path d="${poly(JP)}" fill="#f2cf6b" stroke="#f2cf6b" stroke-width="${r > 30 ? 2.2 : 1.8}" stroke-linejoin="round"/>${night}${eq}`;
  };
  // ひかりの すじ
  const beams = (x0, x1, ys, w = 6) => ys.map(y => `<path d="M${x0} ${y - w / 2}H${x1 - 8}V${y + w / 2}H${x0}Z" fill="#f2cf6b" opacity=".5"/><path d="M${x1} ${y}L${x1 - 10} ${y - w}V${y + w}Z" fill="#f2cf6b"/>`).join('');

  // ---------- ひるの ながさ ----------
  {
    const X = h => 26 + h * 268 / 24, H = 52;
    const band = (id, y, a, b, top, ground, leaf) => {
      const m = (X(a) + X(b)) / 2, gy = y + H - 10;
      return `<clipPath id="${id}"><rect x="26" y="${y}" width="268" height="${H}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect x="26" y="${y}" width="268" height="${H}" fill="#35466f"/><path d="M36 ${y + 10}h0M52 ${y + 24}h0M64 ${y + 9}h0M44 ${y + 34}h0M262 ${y + 28}h0M284 ${y + 12}h0M270 ${y + 8}h0M250 ${y + 14}h0" stroke="#f3e6c0" stroke-width="2.400" stroke-linecap="round"/>
        <rect x="${f(X(a))}" y="${y}" width="${f(X(b) - X(a))}" height="${H}" fill="#a9d8e8"/><rect x="${f(X(a))}" y="${y}" width="9" height="${H}" fill="#f0b98a"/><rect x="${f(X(b) - 9)}" y="${y}" width="9" height="${H}" fill="#f0b98a"/>
        <path d="M${f(X(a))} ${gy}Q${f(m)} ${2 * top - gy} ${f(X(b))} ${gy}" fill="none" stroke="#e08a3e" stroke-width="2" stroke-dasharray="4 4"/>${sun(f(m), top, 9)}
        <path d="M26 ${gy}Q160 ${gy - 5} 294 ${gy}V${y + H}H26Z" fill="${ground}"/>${leaf(gy)}</g>`;
    };
    const home = (x, y) => `<path d="M${x - 9} ${y - 9}h18v11h-18z" fill="#f3e6d6"/><path d="M${x - 12} ${y - 8}L${x} ${y - 18}L${x + 12} ${y - 8}Z" fill="#c9634e"/><path d="M${x - 3} ${y - 5}h6v7h-6z" fill="#8a6449"/>`;
    const bare = (x, y) => `<path d="M${x} ${y + 2}V${y - 18}M${x} ${y - 8}L${x - 7} ${y - 16}M${x} ${y - 11}L${x + 7} ${y - 20}" stroke="#8a6a52" stroke-width="2.400" stroke-linecap="round"/>`;
    const tick = [0, 6, 12, 18, 24].map(h => `<path d="M${X(h)} 208v7" stroke="#7a6a50" stroke-width="2"/>${lab(X(h), 230, h + 'じ', 12)}`).join('');
    add('seasons-daylength', '320 238', 'とうきょうの ひるの ながさ。げしは 4じ25ふんから 19じまでで 14じかん35ふん。とうじは 6じ47ふんから 16じ32ふんまでで 9じかん45ふん', `
      ${bg(238, '#e3d3b2')}<path d="M0 203H320V238H0Z" fill="#d6c199"/>
      ${lab(26, 24, 'なつ（げし）', 13.5, '', 'start', 700)}${lab(294, 24, '14じかん35ふん', 13.5, '#a8452f', 'end', 700)}
      ${band('seasons-daylength-a', 32, 4 + 25 / 60, 19, 44, '#7fb56f', y => tree(112, y + 3, 0.62) + home(196, y) + tree(218, y + 3, 0.5))}
      ${lab(f(X(4.417)), 98, '4:25', 12.5)}${lab(f(X(19)), 98, '19:00', 12.5)}
      ${lab(26, 124, 'ふゆ（とうじ）', 13.5, '', 'start', 700)}${lab(294, 124, '9じかん45ふん', 13.5, '#3f6b92', 'end', 700)}
      ${band('seasons-daylength-b', 132, 6 + 47 / 60, 16 + 32 / 60, 158, '#eef2f4', y => bare(118, y) + home(196, y))}
      ${lab(f(X(6.783)), 198, '6:47', 12.5)}${lab(f(X(16.533)), 198, '16:32', 12.5)}
      <path d="M26 211H294" stroke="#7a6a50" stroke-width="2"/>${tick}`);
  }

  // ---------- おひさまの とおりみち（きたがわから みなみを みる。ひだりが ひがし） ----------
  {
    const cx = 160, cy = 190, R = 112, el = 13 * rad, lat = 35.7 * rad;
    const pt = (e, n, u) => [f(cx - e * R), f(cy + n * R * Math.sin(el) - u * R * Math.cos(el))];
    const at = (d, h) => { d *= rad; h *= rad; return pt(-Math.cos(d) * Math.sin(h), Math.sin(d) * Math.cos(lat) - Math.cos(d) * Math.sin(lat) * Math.cos(h), Math.sin(d) * Math.sin(lat) + Math.cos(d) * Math.cos(lat) * Math.cos(h)); };
    const path = d => { const h0 = Math.acos(-Math.tan(lat) * Math.tan(d * rad)) / rad, a = []; for (let i = 0; i <= 24; i++) a.push(at(d, -h0 + i * h0 / 12)); return a; };
    const S = path(23.44), W = path(-23.44), d = a => 'M' + a.map(p => p.join(' ')).join('L');
    const ends = (a, c) => [a[0], a[24]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${WHITE}"/><circle cx="${p[0]}" cy="${p[1]}" r="3.400" fill="${c}"/>`).join('');
    const dir = (a, i, c) => { const p = a[i], q = a[i + 1]; return `<path transform="translate(${p[0]} ${p[1]}) rotate(${f(Math.atan2(q[1] - p[1], q[0] - p[0]) / rad)})" d="M9 0L-5 -7V7Z" fill="${c}"/>`; };
    add('seasons-sun-path', '320 250', 'なつの おひさまは ひがしより きたから でて、たかい そらを ながい みちのりで とおる。ふゆは ひがしより みなみから でて、ひくい そらを みじかく とおる', `
      ${grad('seasons-sun-path-s', 250, '#86c0dd', '#e6f0ea')}${cloud(36, 40, 0.8)}${cloud(284, 60, 0.7)}
      <path d="M0 154Q50 136 104 152T220 150T320 144V250H0Z" fill="#a9c7b4"/><path d="M0 162Q160 152 320 162V250H0Z" fill="#8fbb7c"/>
      <ellipse cx="${cx}" cy="${cy + 3}" rx="${R}" ry="25.500" fill="#6f9f62"/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="25.200" fill="#c4dba0"/><path d="M${cx - R} ${cy}H${cx + R}M160 165V215" stroke="#a5c481" stroke-width="2"/>
      <path d="${d(W)}" fill="none" stroke="#4f7fa8" stroke-width="3" stroke-dasharray="6 4"/><path d="${d(S)}" fill="none" stroke="#c9634e" stroke-width="3" stroke-dasharray="6 4"/>
      ${dir(W, 5, '#4f7fa8')}${dir(W, 18, '#4f7fa8')}${dir(S, 5, '#c9634e')}${dir(S, 18, '#c9634e')}${ends(W, '#4f7fa8')}${ends(S, '#c9634e')}
      ${sun(S[12][0], S[12][1], 13)}${sun(W[12][0], W[12][1], 12)}
      ${shadow(160, 193, 10)}<g transform="translate(160 193) scale(.72)"><path d="M-5.600 -14H5.600L5 -1H1L0 -10L-1 -1H-5Z" fill="#4f6f8c"/><path d="M-6 -21L-8.600 -13M6 -21L8.600 -13" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><path d="M-5 -24H5Q7 -23 7 -12Q0 -11 -7 -12Q-7 -23 -5 -24Z" fill="#e5b844"/><circle cy="-31" r="8.600" fill="#5a4334"/></g>
      ${tag(208, f(S[12][1] - 14), 'なつ', null, null, 13)}${tag(194, f(W[12][1] + 20), 'ふゆ', null, null, 13)}
      ${note(29, 191, 'ひがし', 11.5)}${note(294, 191, 'にし', 11.5)}${note(160, 153, 'みなみ', 11.5)}${note(160, 230, 'きた', 11.5)}`);
  }

  // ---------- かたむいた まま まわる ----------
  add('seasons-orbit-tilt', '320 238', 'ちきゅうの じくは やく 23.4ど かたむいて いて、いつも おなじ むきの まま たいようの まわりを まわる。きたが たいように むく ときが にっぽんの なつ', `
    ${space(238)}
    <ellipse cx="160" cy="118" rx="112" ry="50" fill="none" stroke="#8fa6cf" stroke-width="2" stroke-dasharray="5 5"/>
    ${earth(160, 68, 12, 188, 23.4, 0)}${star(160, 118, 19)}
    ${earth(48, 118, 23, 88, 23.4, -1)}${earth(272, 118, 23, 188, 23.4, 1)}${earth(160, 168, 16, 138, 23.4, 2)}
    ${arrow(112, 163, 107, 22, '#e09d62', 6)}${arrow(232, 157, 65, 22, '#e09d62', 6)}${arrow(208, 73, -72, 22, '#e09d62', 6)}${arrow(92, 79, -115, 22, '#e09d62', 6)}
    ${note(160, 22, 'じくは いつも おなじ むき（23.4ど）', 12.5)}
    ${note(56, 204, 'にっぽんの なつ', 12)}${lab(56, 229, '（6がつ）', 12.5, '#fff')}
    ${note(264, 204, 'にっぽんの ふゆ', 12)}${lab(264, 229, '（12がつ）', 12.5, '#fff')}`);

  // ---------- 6がつの ちきゅう ----------
  {
    const P = proj(212, 112, 68, 194, -23.4), j = P(36, 138);
    add('seasons-north-tilt', '320 240', '6がつ、ちきゅうの きたがわが たいようの ほうへ かたむく。にっぽんには ひかりが まっすぐに ちかく あたり、にっぽんは なつ', `
      ${space(240)}<circle cx="-18" cy="112" r="92" fill="#f2cf6b" opacity=".14"/><circle cx="-18" cy="112" r="76" fill="#f2cf6b" opacity=".3"/><circle cx="-18" cy="112" r="60" fill="#f2cf6b"/><circle cx="-26" cy="104" r="44" fill="#f8e2a0"/>
      ${[58, 85, 112, 139, 166].map(y => beams(62, f(212 - Math.sqrt(4624 - (y - 112) ** 2) - 7), [y], 6)).join('')}
      ${earth(212, 112, 68, 194, -23.4, 1, { eq: 1 })}
      ${tag(110, 40, 'にっぽん', j[0], j[1], 12.5, WHITE)}${tag(228, 18, 'きた', 185.4, 49, 12.5, WHITE)}${tag(283, 44, 'せきどう', f(212 + 0.85 * 62.4), f(112 - 0.85 * 27), 12, WHITE)}
      ${note(160, 223, '6がつ：きたが たいようを むく ＝ にっぽんの なつ', 11.5)}`);
  }

  // ---------- かたむきが ちがったら ----------
  add('seasons-no-tilt', '320 216', 'じくが かたむいて いなければ きせつは ない。いまの ちきゅうは 23.4ど。よこだおしなら、ひるが とても ながい なつと、よるが とても ながい ふゆに なる', `
    ${space(216)}<rect x="107" width="106" height="216" fill="#fff" opacity=".07"/>
    ${[[64, 0], [171, -23.4], [276, -90]].map(([x, t]) => `${beams(x - 58, x - (t === -90 ? 38 : 32), [70, 89, 108], 4.4)}${earth(x, 89, 26, 194, t, 1)}`).join('')}
    ${tag(30, 30, 'ひかり', 18, 70, 12, WHITE)}
    ${note(53, 150, 'かたむき なし', 12)}${lab(53, 180, 'きせつが ない', 12.5, '#fff')}
    ${note(160, 150, 'いまの ちきゅう', 11.5)}${lab(160, 180, '23.4ど', 12.5, '#fff')}
    ${note(267, 150, 'よこだおし', 12)}${lab(267, 180, 'きせつが とても', 12.5, '#fff')}${lab(267, 197, 'はげしい', 12.5, '#fff')}`);

  // ---------- みなみはんきゅうは はんたい ----------
  {
    const scene = (id, x, kind) => {
      const y = 160, hot = kind[1] === 'h', jp = kind[0] === 'j';
      const back = hot ? (jp ? `<rect x="${x}" y="${y}" width="70" height="52" fill="#9ed6ea"/><path d="M${x} ${y + 34}Q${x + 35} ${y + 26} ${x + 70} ${y + 34}V212H${x}Z" fill="#83bb70"/>${tree(x + 56, y + 40, 0.75)}` : `<rect x="${x}" y="${y}" width="70" height="52" fill="#a9dcec"/><rect x="${x}" y="${y + 24}" width="70" height="20" fill="#4f9fbd"/><path d="M${x} ${y + 38}Q${x + 35} ${y + 32} ${x + 70} ${y + 40}V212H${x}Z" fill="#ecd9a8"/><path d="M${x + 54} ${y + 44}V${y + 20}" stroke="#fff" stroke-width="2"/><path d="M${x + 40} ${y + 24}Q${x + 54} ${y + 8} ${x + 68} ${y + 24}Z" fill="#d9705b"/>`) + sun(x + 12, y + 11, 6)
        : (jp ? `<rect x="${x}" y="${y}" width="70" height="52" fill="#b9c8da"/><path d="M${x} ${y + 34}Q${x + 35} ${y + 26} ${x + 70} ${y + 34}V212H${x}Z" fill="#f2f5f7"/><path d="M${x + 10} ${y + 10}h0M${x + 24} ${y + 20}h0M${x + 48} ${y + 9}h0M${x + 60} ${y + 20}h0M${x + 12} ${y + 27}h0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : `<rect x="${x}" y="${y}" width="70" height="52" fill="#c3d0d8"/><path d="M${x + 36} ${y + 34}Q${x + 40} ${y + 18} ${x + 48} ${y + 18}H${x + 62}Q${x + 68} ${y + 20} ${x + 72} ${y + 34}Z" fill="#b5694c"/><path d="M${x} ${y + 34}Q${x + 35} ${y + 28} ${x + 70} ${y + 34}V212H${x}Z" fill="#c3b27c"/>`);
      const px = x + 30, py = y + 48;
      return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="70" height="52" rx="8"/></clipPath><g clip-path="url(#${id})">${back}${person(px, py, 0.92, hot ? { top: '#e5b844', bottom: '#4f7fa8' } : { top: '#7a5f96', bottom: '#4a5268' })}${hot ? '' : `<path d="M${px - 6} ${py - 22}H${px + 6}V${py - 18.5}H${px + 4}V${py - 12}H${px}V${py - 18.5}H${px - 6}Z" fill="#c9634e"/>`}</g>`;
    };
    const half = (k, x, t, m, ja, au) => {
      const P = proj(x + 88, 88, 37, 192, t), a = P(36, 138), b = P(-25, 134);
      return `${beams(x + 6, x + 45, [68, 88, 108], 5)}${earth(x + 88, 88, 37, 192, t, 1, { eq: 1 })}<g class="lb"><path d="M${a[0]} ${a[1]}L${x + 40} 158M${b[0]} ${b[1]}L${x + 117} 158" stroke="${WHITE}" stroke-width="1.400"/><circle cx="${a[0]}" cy="${a[1]}" r="3.600" fill="#d9705b" stroke="${WHITE}" stroke-width="1.300"/><circle cx="${b[0]}" cy="${b[1]}" r="3.600" fill="${WHITE}"/></g>
        ${note(x + 80, 20, m, 14)}${scene(`seasons-south-${k}1`, x + 5, ja)}${scene(`seasons-south-${k}2`, x + 82, au)}
        ${lab(x + 38, 228, 'にっぽん', 11.5, '#fff')}${lab(x + 113, 228, 'オーストラリア', 11.5, '#fff')}${lab(x + 38, 246, ja[1] === 'h' ? 'なつ' : 'ふゆ', 14, ja[1] === 'h' ? '#f5b59a' : '#b5d8f0', 'middle', 700)}${lab(x + 113, 246, au[1] === 'h' ? 'なつ' : 'ふゆ', 14, au[1] === 'h' ? '#f5b59a' : '#b5d8f0', 'middle', 700)}`;
    };
    add('seasons-south', '320 256', 'みなみはんきゅうは きせつが はんたい。6がつ、にっぽんは なつで オーストラリアは ふゆ。12がつは にっぽんが ふゆで オーストラリアが なつ', `
      ${space(256)}${half('a', 1, -23.4, '6がつ', 'jh', 'ac')}${half('b', 162, 23.4, '12がつ', 'jc', 'ah')}<path d="M160 8V248" stroke="#8fa6cf" stroke-width="1.500" stroke-dasharray="3 5"/>`);
  }

  // ---------- たいようまでの きょり（きたの まうえから みる） ----------
  add('seasons-distance', '320 272', 'ちきゅうが たいように いちばん ちかいのは 1がつで、にっぽんは ふゆ。いちばん とおいのは 7がつで、にっぽんは なつ。みちは ほとんど まる', `
    ${space(272)}<circle cx="161.300" cy="122" r="76.300" fill="none" stroke="#8fa6cf" stroke-width="2" stroke-dasharray="5 5"/>
    <path d="M136 122H102" stroke="#b5d8f0" stroke-width="2.500"/><path d="M184 122H221" stroke="#f5b59a" stroke-width="2.500"/>
    ${star(160, 122, 17)}${earth(85, 122, 14, 60, 0, -1, { top: 1 })}${earth(237.6, 122, 14, 60, 0, 1, { top: 1 })}
    ${arrow(119, 186, 122, 20, '#e09d62', 6)}${arrow(204, 58, -58, 20, '#e09d62', 6)}
    ${note(160, 20, 'ちかいから なつ、では ない', 13.5)}
    ${note(38, 122, '1がつ', 13.5)}${note(284, 122, '7がつ', 13.5)}
    ${note(62, 212, 'いちばん ちかい', 12)}${lab(62, 238, 'にっぽんは ふゆ', 12.5, '#b5d8f0', 'middle', 700)}${lab(76, 259, 'やく 1おく4700まんキロ', 11.5, '#fff')}
    ${note(258, 212, 'いちばん とおい', 12)}${lab(258, 238, 'にっぽんは なつ', 12.5, '#f5b59a', 'middle', 700)}${lab(244, 259, 'やく 1おく5200まんキロ', 11.5, '#fff')}`);

  // ---------- つきごとの きおん ----------
  {
    const v = [5.4, 6.1, 9.4, 14.3, 18.8, 21.9, 25.7, 26.9, 23.3, 18, 12.5, 7.7], B = 184, k = 4.2, X = i => 22 + i * 25.1;
    add('seasons-lag-graph', '320 244', 'とうきょうの つきごとの へいきん きおん（へいねんち）。いちばん あついのは 8がつの 26.9ど、いちばん さむいのは 1がつの 5.4ど。げしは 6がつ、とうじは 12がつ', `
      <defs><linearGradient id="seasons-lag-graph-s"><stop stop-color="#c3d5e4"/><stop offset=".6" stop-color="#f3d9b0"/><stop offset="1" stop-color="#c9d5de"/></linearGradient></defs><rect width="320" height="244" fill="url(#seasons-lag-graph-s)"/>
      <path d="M0 168Q80 150 160 166T320 160V244H0Z" fill="#a9c49a"/><path d="M0 206H320V244H0Z" fill="#8fb07e"/>
      ${v.map((t, i) => { const c = i === 7 ? '#c9634e' : i === 0 ? '#4f7fa8' : '#e0935e', x = X(i), h = f(t * k); return `<rect x="${f(x - 7)}" y="52" width="14" height="${B - 46}" rx="7" fill="${WHITE}" opacity=".85"/><circle cx="${f(x)}" cy="${B + 9}" r="11.500" fill="${WHITE}"/><rect x="${f(x - 4)}" y="${f(B - h)}" width="8" height="${f(h + 4)}" fill="${c}"/><circle cx="${f(x)}" cy="${B + 9}" r="9.500" fill="${c}"/><path d="M${f(x - 2)} ${f(B - h + 2)}V${B - 4}" stroke="#fff" stroke-width="1.500" opacity=".4"/>${lab(f(x), B + 13.3, i + 1, 12, '#fff', 'middle', 700)}`; }).join('')}
      ${tag(125, 22, 'げし', X(5), f(B - 21.9 * k), 12.5)}${tag(289, 22, 'とうじ', X(11), f(B - 7.7 * k), 12.5)}
      ${tag(212, 22, '26.9ど', X(7), f(B - 26.9 * k), 13.5)}${tag(46, 22, '5.4ど', X(0), f(B - 5.4 * k), 13.5)}
      ${lab(160, 228, 'がつ（とうきょうの へいきん きおん）', 12.5)}`);
  }

  // ---------- おくれて あつくなる わけ ----------
  {
    const B = 172, wave = (p, a) => { let s = ''; for (let x = 0; x <= 320; x += 10) s += `${x ? 'L' : 'M'}${x} ${f(B - 6 - a * (1 + Math.cos((x - p) / 270 * 2 * Math.PI)) / 2)}`; return s; };
    const A = wave(148, 92), C = wave(193, 92);
    add('seasons-lag-why', '320 250', 'たいようから とどく ちからは げしの 6がつに いちばん おおきい。じめんや うみや くうきが あたたまるのに じかんが かかるので、きおんは おくれて 8がつに いちばん たかく なる（イメージ）', `
      ${grad('seasons-lag-why-s', 250, '#a5cfe0', '#e9efe2')}${cloud(288, 74, 0.7)}
      <path d="${A}V${B}H0Z" fill="#f2cf6b" opacity=".45"/><path d="${C}V${B}H0Z" fill="#d9705b" opacity=".25"/>
      <path d="M148 74V172M193 74V172" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="${A}" fill="none" stroke="#d99a26" stroke-width="4"/><path d="${C}" fill="none" stroke="#c9634e" stroke-width="4"/>
      <rect y="${B - 2}" width="320" height="80" fill="#5b9dbd"/><path d="M18 186q8 -5 16 0t16 0M96 182q8 -5 16 0t16 0M60 196q8 -5 16 0t16 0" stroke="#a9d3e2" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <path d="M320 168H236Q222 184 176 196Q90 212 0 214V250H320Z" fill="#dcc48f"/><path d="M320 168H236Q229 176 214 183Q262 176 320 178Z" fill="#8fbb7c"/>${tree(262, 176, 0.9)}${tree(290, 177, 0.75)}
      ${note(130, 187, 'げし', 12)}${note(203, 187, '8がつ', 12)}
      ${arrow(192, 62, 90, 34, '#e08a3e', 6)}${note(171, 44, 'おくれる', 12)}
      <rect x="5" y="8" width="180" height="20" rx="10" fill="${WHITE}"/><path d="M13 18h12" stroke="#d99a26" stroke-width="4" stroke-linecap="round"/>${lab(30, 22.3, 'たいようから とどく ちから', 12, '', 'start')}
      <rect x="189" y="8" width="126" height="20" rx="10" fill="${WHITE}"/><path d="M198 18h10" stroke="#c9634e" stroke-width="4" stroke-linecap="round"/>${lab(213, 22.3, 'きおん（イメージ）', 11.5, '', 'start')}
      ${lab(160, 236, 'じめん・うみ・くうきは すぐには あたたまらない', 12.5)}`);
  }

  // ---------- みてみよう：じぶんの かげ ----------
  {
    const kid = (x, y, h) => person(x, y, 1.5, h ? { top: '#e5b844', bottom: '#4f7fa8' } : { top: '#4f7fa8', bottom: '#5a5f70' });
    // たおれた かげ。長さは 60×(1/tan)
    const lie = (x, y, l) => { const k = l / 41; return `<path transform="matrix(0 .5 ${f(k) ? -k.toFixed(3) : 0} 0 ${x} ${y})" d="M-7 0H7L7 -13H11V-24H7L6 -25A9 9 0 1 0 -6 -25L-7 -24H-11V-13H-7Z" fill="#3f4657" opacity=".5"/>`; };
    const tiles = (x0, x1) => { let s = ''; for (let x = x0; x <= x1; x += 22) s += `M${x} 168V204`; return s; };
    add('seasons-look-shadow', '320 244', 'はれた ひの おひるに、じぶんの かげの ながさを なつと ふゆで くらべる。おひさまは まぶしいので みない', `
      <rect width="126" height="244" fill="#a3d6ea"/><rect x="126" width="194" height="244" fill="#c9d6e2"/>
      <path d="M0 146Q60 130 126 142V244H0Z" fill="#7fb56f"/><path d="M126 146Q220 132 320 144V244H126Z" fill="#d8d6bd"/>${tree(104, 158, 1.2)}
      <path d="M284 154V106M284 134L270 118M284 126L298 108M284 116L276 100" stroke="#8a6a52" stroke-width="4" stroke-linecap="round"/>
      <path d="M0 156H320V212H0Z" fill="#e6d5ae"/><path d="M0 168H320M0 204H320${tiles(16, 320)}" stroke="#c9b283" stroke-width="1.500"/><rect y="212" width="320" height="32" fill="#cbb68a"/>
      ${lie(52, 186, 13)}${lie(186, 186, 100)}<path d="M39 63L65 186M162 112L286 186" stroke="#e08a3e" stroke-width="2" stroke-dasharray="4 4"/>${kid(52, 188, 1)}${kid(186, 188, 0)}
      ${sun(35, 44, 13)}${sun(146, 103, 12)}
      <path d="M126 0V244" stroke="${WHITE}" stroke-width="4"/>
      ${note(98, 20, 'なつ', 14)}${note(292, 20, 'ふゆ', 14)}
      <circle cx="224" cy="48" r="21" fill="${WHITE}"/><path d="M210 48Q224 35 238 48Q224 61 210 48Z" fill="#cfe0ea"/><circle cx="224" cy="48" r="6" fill="${INK}"/><circle cx="224" cy="48" r="20" fill="none" stroke="#c9634e" stroke-width="4"/><path d="M210 34L238 62" stroke="#c9634e" stroke-width="4"/>${note(224, 82, 'みない', 12)}
      ${note(62, 228, 'かげが みじかい', 12.5)}${note(224, 228, 'かげが ながい', 12.5)}`);
  }

  // ---------- みてみよう：かいちゅうでんとう ----------
  {
    const torch = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-6 -46H6V-16H-6Z" fill="#c9634e"/><path d="M2 -46H6V-16H2Z" fill="#a34a38"/><path d="M-6 -17H6L12 -4H-12Z" fill="#d9705b"/><path d="M3 -17H6L12 -4H6Z" fill="#a34a38"/><rect x="-12" y="-5" width="24" height="5" rx="2" fill="#f8e2a0"/><path d="M-9 -40Q-12 -36 -9 -33Q-12 -29 -9 -26Q-7 -22 -2 -22H7Q11 -24 9 -28Q12 -31 9 -34Q11 -38 8 -41Z" fill="#f3cfae"/><path d="M-4 -34H9M-4 -28H9" stroke="#dcae8a" stroke-width="1.400"/><path d="M-9 -41L8 -42L16 -160H-16Z" fill="#6a98bd"/></g>`;
    const paper = x => `<path d="M${x - 62} 168L${x - 48} 126H${x + 48}L${x + 62} 168Z" fill="#8d93a5"/><path d="M${x - 62} 168H${x + 62}V171H${x - 62}Z" fill="#5e6377"/>`;
    add('seasons-look-flashlight', '320 236', 'くらい へやで、かいちゅうでんとうで かみを てらす。まっすぐと ななめで、あかるい ところの ひろさと あかるさを くらべる。ひかりは めに むけない', `
      ${bg(236, '#3a4364')}<rect x="132" y="22" width="56" height="58" rx="4" fill="#56608a"/><path d="M137 27H183V75H137Z" fill="#1f2a4d"/><path d="M168 38A11 11 0 1 0 174 57A13 13 0 0 1 168 38Z" fill="#f3e6b0"/><path d="M160 27V75M137 51H183" stroke="#56608a" stroke-width="3"/>
      <path d="M0 114H320V236H0Z" fill="#6b5346"/><path d="M0 114H320V118H0Z" fill="#836757"/><path d="M0 178H320V236H0Z" fill="#594438"/>
      ${paper(92)}${paper(236)}
      <ellipse cx="92" cy="147" rx="18" ry="10" fill="#fff3c0"/><path d="M81 94H103L110 147A18 10 0 0 1 74 147Z" fill="#f8e2a0" opacity=".62"/>
      <g transform="translate(476 0) scale(-1 1)"><ellipse cx="243" cy="147" rx="40" ry="11" fill="#d8c994" opacity=".85"/><path d="M190.500 107.500L205 91L283 147A40 11 0 0 1 203 147Z" fill="#f8e2a0" opacity=".24"/>
      ${torch(197.5, 99.5, -48)}</g>${torch(92, 94, 0)}
      ${note(38.5, 22, 'まっすぐ', 13)}${note(250, 22, 'ななめ', 13)}
      ${note(160, 194, 'どっちが あかるい？ どっちが ひろい？', 12.5)}${lab(160, 224, 'ひかりは めに むけない', 13, '#ffe9b0', 'middle', 700)}`);
  }

  // ==================== むかしの はなし ====================
  const WOOD = '#a9713f', WOODD = '#7f5230';
  // むかしの ひと（きものと はかま）
  const edo = (x, y, s, c = '#6f7fa8', o = {}) => `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})"><path d="M-3 -40Q0 -47 5 -42L3 -38Z" fill="#3f3530"/>${person(0, 0, 1, { hair: o.hair || '#3f3530', top: c, bottom: '#5a5f78', arm: o.arm || `<path d="M-6 -21L-9 -14M6 -21L9 -14" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="-9.500" cy="-11" r="1.800" fill="#f3cfae"/><circle cx="9.500" cy="-11" r="1.800" fill="#f3cfae"/>` })}<path d="M-6.500 -14H6.500L8.500 -2H-8.500Z" fill="${o.hakama || '#5a5f78'}"/><path d="M-2.500 -13L-3.500 -2M2.500 -13L3.500 -2" stroke="#fff" stroke-width=".7" opacity=".35"/><path d="M-3.500 -24L0 -19L3.500 -24" stroke="${WHITE}" stroke-width="1.500" fill="none"/></g>`;
  // ゆびさす うで
  const point = c => `<path d="M-6 -21L-9 -14M6 -21L12 -17" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="-9.500" cy="-11" r="1.800" fill="#f3cfae"/><circle cx="14.500" cy="-15.500" r="1.800" fill="#f3cfae"/>`;
  const pole = (x, y, h, w = 8) => `<path d="M${f(x - w * 1.3)} ${y}H${f(x + w * 1.3)}V${f(y - w * 0.8)}H${f(x - w * 1.3)}Z" fill="#8a8d92"/><path d="M${x - w / 2} ${y - h}H${x + w / 2}V${y - w * 0.6}H${x - w / 2}Z" fill="${WOOD}"/><path d="M${f(x + w * 0.1)} ${y - h}H${x + w / 2}V${y - w * 0.6}H${f(x + w * 0.1)}Z" fill="${WOODD}"/>`;
  // じめんの めもり
  const ruler = (x, y, l, h = 14, step = 14) => { let s = ''; for (let i = 0; i * step <= l; i++) s += `M${f(x + i * step)} ${y}V${i % 5 ? y + h * 0.45 : y + h}`; return `<path d="M${x} ${y}H${x + l}V${y + h}H${x}Z" fill="#efe4c8"/><path d="M${x} ${y + h}H${x + l}V${y + h + 5}H${x}Z" fill="#bca473"/><path d="${s}" stroke="#a48c5e" stroke-width="1.500"/>`; };
  const wall = (y, h = 34, c = '#efe6d2') => `<rect y="${y}" width="320" height="${h}" fill="${c}"/><path d="M0 ${y + h - 8}H320V${y + h}H0Z" fill="#a89c86"/><path d="M0 ${y - 9}H320V${y + 1}H0Z" fill="#6a7480"/><path d="M0 ${y - 9}H320V${y - 6}H0Z" fill="#8b96a0"/><path d="M${Array.from({ length: 20 }, (_, i) => `${8 + i * 16} ${y - 6}V${y + 1}`).join('M')}" stroke="#535d68" stroke-width="2"/>`;

  add('szh-gnomon', '320 236', 'けいひょうは、まっすぐ たてた ぼう（ひょう）と、じめんの めもりで、おひるの かげの ながさを はかる どうぐ', `
    ${grad('szh-gnomon-s', 236, '#94c6de', '#eaf0e6')}${cloud(250, 40, 1)}<path d="M200 130Q250 92 320 118V150H200ZM0 124Q40 104 96 130V150H0Z" fill="#7fa685"/>
    ${wall(134, 32)}<path d="M0 166H320V236H0Z" fill="#dccaa3"/><path d="M0 166H320V170H0Z" fill="#c4b088"/>
    ${edo(262, 184, 1.35, '#8a6f9c', { flip: 1, arm: point('#8a6f9c') })}
    ${ruler(104, 184, 196, 16, 14)}<path d="M104 188H244V196H104Z" fill="#3f4657" opacity=".7"/>
    ${pole(100, 202, 128, 11)}
    <path d="M54 40L243 191" stroke="#e08a3e" stroke-width="2" stroke-dasharray="5 4"/>
    ${sun(40, 30, 15)}
    ${note(36, 70, 'おひる', 13)}${tag(180, 78, 'ぼう（ひょう）', 101, 98, 13)}${tag(196, 221, 'めもりで かげを はかる', 160, 192, 13)}`);

  add('szh-longest', '320 236', 'おなじ ぼうでも、おひるの かげは なつ（げし）が いちばん みじかく、ふゆ（とうじ）が いちばん ながい', `
    ${grad('szh-longest-s', 236, '#7fb7d6', '#f1ecd8')}${cloud(276, 36, 0.8)}<path d="M0 132Q70 104 140 128T320 118V236H0Z" fill="#a9c2a2"/><path d="M0 150Q160 142 320 150V236H0Z" fill="#d3c296"/>
    <path d="M106 166H292V200H106Z" fill="#efe4c8"/><path d="M106 200H292V205H106Z" fill="#bca473"/><path d="M106 183H292" stroke="#c9b484" stroke-width="1.500"/>
    <path d="M110 169.500H128V179.500H110Z" fill="#c9634e"/><path d="M110 187H250V197H110Z" fill="#3f6b92"/>
    ${pole(108, 200, 84, 9)}
    
    
    <path d="M97 60L108 116" stroke="#c9634e" stroke-width="2.200" stroke-dasharray="5 4"/><path d="M34 72L108 116L249 188" stroke="#3f6b92" stroke-width="2.200" stroke-dasharray="5 4" fill="none"/><path d="M108 116L127 170" stroke="#c9634e" stroke-width="2.200" stroke-dasharray="5 4"/>
    ${sun(94, 40, 14)}${sun(26, 67, 14)}
    ${note(137, 40, 'げし', 13.5)}${note(38, 104, 'とうじ', 13.5)}
    ${tag(222, 134, 'げし：いちばん みじかい', 128, 174.5, 12)}${tag(212, 222, 'とうじ：いちばん ながい', 232, 192, 12)}`);

  add('szh-8shaku', '320 260', 'ふつうは 8しゃく（やく 2.4メートル）の ぼうを つかった。じゅじれきでは 40しゃくの おおきな ぼう', `
    ${grad('szh-8shaku-s', 260, '#9ecbe0', '#f0ecd9')}${cloud(48, 62, 1)}<path d="M0 176L46 138L92 170L140 132L206 176L262 144L320 172V210H0Z" fill="#a9b9b4"/><path d="M0 194Q160 180 320 194V260H0Z" fill="#cdb98c"/>
    <path d="M62 204H78L80 207H62ZM172 204H250L252 210H172Z" fill="#3f4657" opacity=".5"/>
    ${shadow(102, 207, 7)}${edo(100, 207, 0.5, '#8a6f9c')}${pole(62, 207, 30, 4)}
    <path d="M154 212L158 200H184L188 212Z" fill="#a39a88"/><path d="M158 200H184V203H158Z" fill="#c3baa6"/>${pole(171, 206, 150, 9)}
    ${note(66, 226, '8しゃく', 13)}${lab(66, 249, 'やく 2.4メートル', 12.5)}${note(206, 226, '40しゃく', 13)}${note(80, 20, 'じゅじれきの ぼう', 12)}<g class="lb"><path d="M132 20H150L166 54" stroke="${INK}" stroke-width="1.300" fill="none"/><circle cx="168" cy="60" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/></g>
    <rect x="196" y="58" width="114" height="62" rx="12" fill="${WHITE}"/>${lab(253, 79, 'ぼうが たかいと', 12.5)}${lab(253, 96, 'かげも ながく', 12.5)}${lab(253, 113, 'なる', 12.5)}`);

  // ---------- 0.8ミリの ちがい ----------
  add('szh-08mm', '320 230', '8しゃくの ぼうでも、とうじの まえの ひと とうじの ひの かげの ながさの ちがいは やく 0.8ミリメートル', `
    ${bg(230, '#cbb68a')}<path d="M0 0H320V34H0Z" fill="#b8a377"/><path d="M18 14h0M70 22h0M140 10h0M196 220h0M24 214h0M300 212h0" stroke="#a48f63" stroke-width="6" stroke-linecap="round"/>
    <path d="M0 70H320V160H0Z" fill="#efe4c8"/><path d="M0 160H320V168H0Z" fill="#a98f5d"/><path d="M0 115H320" stroke="#c9b484" stroke-width="2"/>
    <path d="M${Array.from({ length: 23 }, (_, i) => `${8 + i * 14} 160V${i % 5 ? 152 : 146}`).join('M')}" stroke="#8f7747" stroke-width="1.600"/>
    <path d="M0 80H236V106H0Z" fill="#5f6474"/><path d="M0 120H238V146H0Z" fill="#434a5e"/>
    <clipPath id="szh-08mm-c"><circle cx="238" cy="113" r="46"/></clipPath><path d="M268 146L302 188" stroke="${WOODD}" stroke-width="13" stroke-linecap="round"/><path d="M267 144L300 185" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>
    <g clip-path="url(#szh-08mm-c)"><rect x="190" y="65" width="96" height="96" fill="#f8f1dc"/><path d="M190 65H230V112H190Z" fill="#5f6474"/><path d="M190 114H246V161H190Z" fill="#434a5e"/><path d="M230 72V154M246 72V154" stroke="#c9634e" stroke-width="1.800" stroke-dasharray="4 3"/><path d="M230 92H246" stroke="#c9634e" stroke-width="7"/></g>
    <circle cx="238" cy="113" r="47" fill="none" stroke="#6f7f88" stroke-width="6"/><path d="M204 86A43 43 0 0 1 226 72" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    ${lab(12, 98, '12がつ 21にち', 13, '#fff', 'start')}${lab(12, 138, '12がつ 22にち', 13, '#fff', 'start')}
    ${note(82, 52, 'かげの ながさ', 12.5)}${tag(212, 22, 'ちがいは やく 0.8ミリ', 238, 92, 13.5, '#a8452f')}`);

  // ---------- けいふ ----------
  add('szh-keifu', '320 240', 'けいふは、どうの いたに ちいさな あなを あけた どうぐ。ぼやけた かげの さきを、くっきりした ひかりの てんで はかる', `
    ${grad('szh-keifu-s', 240, '#9ecbe0', '#eef0e2')}${cloud(130, 34, 0.8)}<path d="M0 134Q120 116 320 134V240H0Z" fill="#cfbd92"/>
    <defs><linearGradient id="szh-keifu-b"><stop offset=".6" stop-color="#434a5e" stop-opacity=".8"/><stop offset="1" stop-color="#434a5e" stop-opacity="0"/></linearGradient></defs>
    <path d="M0 164H320V204H0Z" fill="#efe4c8"/><path d="M0 204H320V212H0Z" fill="#a98f5d"/><path d="M${Array.from({ length: 20 }, (_, i) => `${10 + i * 16} 204V${i % 5 ? 196 : 188}`).join('M')}" stroke="#a48c5e" stroke-width="1.600"/>
    <path d="M0 168H258V186H0Z" fill="url(#szh-keifu-b)"/>
    <path d="M46 38L172 110" stroke="#f2cf6b" stroke-width="9" opacity=".8"/>
    <path d="M136 164H206L200 156H142Z" fill="#6b5344"/><path d="M194 158L182 92" stroke="#6b5344" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 156L188 74L200 79L162 160Z" fill="#8f4f2c"/><path d="M146 154L184 72L196 77L158 160Z" fill="#c67a48"/><path d="M146 154L184 72L188 74L150 156Z" fill="#e3a377"/>
    <circle cx="171" cy="114" r="4.500" fill="#5e3018"/><circle cx="171" cy="114" r="3" fill="#fff6d0"/>
    
    <path d="M172 112.500L270 168.500V172L171 115.500Z" fill="#f2cf6b"/>
    <ellipse cx="269" cy="172" rx="10" ry="5.500" fill="#f2cf6b" opacity=".6"/><ellipse cx="269" cy="172" rx="6" ry="3.400" fill="#fffbe6"/>
    ${sun(34, 31, 15)}
    ${tag(252, 72, 'ちいさな あな', 171, 114, 13)}${tag(256, 225, 'ひかりの てん', 269, 172, 13)}${tag(76, 225, 'ぼやけた かげ', 176, 180, 13)}${tag(76, 122, 'どうの いた', 158, 138, 12.5)}`);

  // ---------- せんみょうれき ----------
  add('szh-senmyo', '320 226', 'にっぽんは 862ねんから、ちゅうごくの せんみょうれきを もとに こよみを つくりつづけた。800ねんいじょう おなじ やりかた', `
    ${bg(226, '#d9c39a')}<path d="M0 0H320V84H0Z" fill="#e9dcc0"/><path d="M0 0H320V7H0ZM0 80H320V86H0Z" fill="#a9805a"/><path d="M52 7V80M268 7V80" stroke="#a9805a" stroke-width="5"/><path d="M0 146H320" stroke="#c4ab7c" stroke-width="2"/>
    ${shadow(160, 170, 146, 7, 0.2)}
    <path d="M36 94H284V162H36Z" fill="#fbf3dc"/><path d="M36 156H284V162H36Z" fill="#ddcda5"/>
    <path d="M${[62, 74, 86, 98, 222, 234, 246, 258].map((x, i) => `${x} 104V${i % 3 ? 148 : 138}`).join('M')}" stroke="#8a8070" stroke-width="3" stroke-dasharray="5 4"/>
    ${[27, 293].map(x => `<rect x="${x - 11}" y="90" width="22" height="78" rx="6" fill="#5b8a78"/><rect x="${x + 3}" y="90" width="8" height="78" rx="4" fill="#44705f"/><rect x="${x - 5}" y="83" width="10" height="8" rx="3" fill="${WOODD}"/><rect x="${x - 5}" y="167" width="10" height="8" rx="3" fill="${WOODD}"/>`).join('')}
    ${lab(160, 133, 'せんみょうれき', 15, '#6b3a2a', 'middle', 700)}
    ${note(50, 192, '862ねん', 13.5)}${note(268, 192, '1684ねん', 13.5)}${arrow(214, 192, 90, 106, '#c97f3e', 8)}
    ${note(160, 46, '800ねんいじょう おなじ', 13)}${lab(160, 73, 'こよみの けいさん', 13)}`);

  // ---------- 1675ねんの にっしょく ----------
  {
    const slip = (x, a, b, c) => `<path d="M${x - 58} 158H${x + 58}V208H${x - 58}Z" fill="#3b3f52" opacity=".35"/><path d="M${x - 60} 154H${x + 60}V204H${x - 60}Z" fill="#f6ecd2"/><path d="M${x - 64} 150H${x + 64}V157H${x - 64}ZM${x - 64} 202H${x + 64}V209H${x - 64}Z" fill="${c}"/>${lab(x, 175, a, 12.5)}${lab(x, 195, b, 15, c, 'middle', 700)}`;
    add('szh-eclipse', '320 254', '1675ねんの にっしょく。じゅじれきでは「おこらない」、せんみょうれきでは「おこる」。ほんとうに おこった', `
      <defs><mask id="szh-eclipse-m"><rect width="320" height="254" fill="#fff"/><circle cx="177" cy="66" r="31" fill="#000"/></mask></defs>${grad('szh-eclipse-s', 254, '#5f7391', '#c9b9a6')}
      <circle cx="160" cy="74" r="50" fill="#f2cf6b" opacity=".18"/><circle cx="177" cy="66" r="31" fill="#4b5b78"/><circle cx="160" cy="74" r="34" fill="#f2cf6b" mask="url(#szh-eclipse-m)"/>
      <path d="M0 132Q60 100 120 126T250 122T320 112V254H0Z" fill="#5a6b72"/>
      <path d="M8 136L30 116H74L96 136ZM226 134L246 116H288L310 134Z" fill="#3f4a58"/><path d="M20 136H84V150H20ZM236 134H300V150H236Z" fill="#b3a68f"/>
      <path d="M0 146H320V254H0Z" fill="#8a7f6c"/>
      ${slip(82, 'じゅじれき', 'なし', '#4f7fa8')}${slip(238, 'せんみょうれき', 'あり', '#b5533e')}
      ${note(91, 20, '1675ねんの にっしょく', 12.5)}${tag(160, 230, '→ ほんとうに おこった', null, null, 14)}`);
  }

  // ---------- 8すんと 8しゃく ----------
  add('szh-8sun-8shaku', '320 236', 'しぶかわはるみは さいしょ 8すん（やく 24センチ）の ぼうで はかって いた。8しゃくの ぼうは その 10ばいの たかさ', `
    ${bg(236, '#cfe0dc')}<path d="M0 60Q40 20 90 56Q130 40 180 84Q250 70 320 92V130H0Z" fill="#8db594"/>${wall(118, 40, '#eadfc6')}<path d="M0 158H320V236H0Z" fill="#d9c7a0"/><path d="M0 178H320V181H0Z" fill="#c9b588"/>
    <path d="M52 176H65V181H52ZM168 176H298V183H168Z" fill="#3f4657" opacity=".55"/>
    ${shadow(130, 181, 18)}${edo(130, 181, 1.98, '#6f7fa8')}
    <path d="M44 181H60V178H44Z" fill="#8a8d92"/><path d="M50.500 166H54.500V178H50.500Z" fill="${WOODD}"/>
    ${pole(168, 181, 120, 9)}
    ${tag(55, 138, 'やく 24センチ', 52.5, 168, 11.5)}${tag(246, 60, 'やく 2.4メートル', 168, 78, 12.5)}
    ${note(50, 206, '8すん', 13.5)}${note(230, 206, '8しゃく（10ばい）', 13.5)}`);

  // ---------- うめこうじで まいにち はかる ----------
  {
    const roof = (y, w) => `<path d="M${50 - w} ${y}Q50 ${y - 14} ${50 + w} ${y}L${50 + w - 5} ${y + 3}H${55 - w}Z" fill="#5d6470"/><rect x="${f(50 - w * 0.5)}" y="${y + 3}" width="${w}" height="9" fill="#a57a62"/>`;
    let days = ''; for (let i = -5; i <= 5; i++) if (i) days += `<g transform="translate(${160 + i * 24 + Math.sign(i) * 15} 48)"><rect x="-10" y="-12" width="20" height="26" rx="2" fill="${WHITE}"/><rect x="-10" y="-12" width="20" height="7" rx="2" fill="#6a98bd"/><path d="M-5 8L5 8" stroke="#434a5e" stroke-width="3" stroke-linecap="round"/></g>`;
    add('szh-umekoji', '320 252', '1684ねんから 1686ねん、きょうとの うめこうじで、とうじの まえと あとの なんじゅうにちも、おひるの かげを はかりつづけた', `
      ${bg(252, '#bcd3dd')}<path d="M0 150Q60 104 130 134T320 116V190H0Z" fill="#93aba8"/>${roof(158, 27)}${roof(143, 24)}${roof(128, 21)}${roof(113, 18)}${roof(98, 15)}<path d="M50 93V76" stroke="#5d6470" stroke-width="2.500"/>
      ${wall(166, 22)}<path d="M0 188H320V252H0Z" fill="#dccaa3"/>
      ${days}<rect x="134" y="28" width="52" height="42" rx="4" fill="${WHITE}"/><path d="M134 32Q134 28 138 28H182Q186 28 186 32V44H134Z" fill="#c9634e"/>${lab(160, 40.5, '12がつ', 11.5, '#fff')}${lab(160, 62, 'とうじ', 14.5, '', 'middle', 700)}
      ${lab(62, 24, 'まえも', 13.5, '', 'middle', 700)}${lab(258, 24, 'あとも', 13.5, '', 'middle', 700)}
      ${edo(286, 206, 1.3, '#5f9f7f', { flip: 1, arm: point('#5f9f7f') })}${ruler(122, 204, 184, 11, 14)}<path d="M122 206H268V211H122Z" fill="#3f4657" opacity=".7"/>
      ${pole(120, 216, 100, 9)}${shadow(84, 218, 15)}${edo(84, 218, 1.4, '#6f7fa8')}
      ${lab(160, 243, 'なんじゅうにちも まいにち はかる', 14)}`);
  }

  // ---------- じょうきょうれき ----------
  add('szh-jokyo', '320 240', '1684ねん、はるみの こよみは「じょうきょうれき」と なまえが つき、1685ねんから つかわれた。にっぽんじんが はじめて つくった こよみの けいさん', `
    ${bg(240, '#e7d8b8')}<rect y="0" width="320" height="8" fill="#a9805a"/><path d="M14 8H92V136H14ZM228 8H306V136H228Z" fill="#fbf5e4"/><path d="M14 40H92M14 72H92M14 104H92M40 8V136M66 8V136M228 40H306M228 72H306M228 104H306M254 8V136M280 8V136" stroke="#c4a47c" stroke-width="2"/><path d="M10 8V140M96 8V140M224 8V140M310 8V140" stroke="#a9805a" stroke-width="5"/>
    <path d="M0 136H320V240H0Z" fill="#c6c087"/><path d="M0 136H320V140H0ZM0 196H320V200H0Z" fill="#6f7a56"/>
    ${edo(48, 188, 1.9, '#6f7fa8', { arm: point('#6f7fa8') })}${edo(272, 188, 1.7, '#c9634e', { flip: 1, arm: point('#c9634e'), hakama: '#a34a38' })}
    <path d="M88 168H232V178H88Z" fill="#8a5a3a"/><path d="M88 168H232V171H88Z" fill="#b07a50"/><path d="M98 178H108V200H98ZM212 178H222V200H212Z" fill="#6b4530"/>
    <path d="M116 32H210V168H116Z" fill="#234060"/><path d="M112 30H206V166H112Z" fill="#f6ecd2"/><path d="M110 28H204V164H110Z" fill="#3f6b92"/><path d="M110 28H116V164H110Z" fill="#5a86ac"/>
    <path d="M196 28V164M196 46H204M196 76H204M196 106H204M196 136H204" stroke="#f6ecd2" stroke-width="1.800"/>
    <rect x="112" y="62" width="82" height="62" rx="2" fill="#fbf5e4"/>${lab(153, 90, 'じょうきょう', 12, '', 'middle', 700)}${lab(153, 111, 'れき', 14, '', 'middle', 700)}
    ${note(68, 220, '1684ねん なまえ', 12)}${note(237, 220, '1685ねん つかいはじめ', 11.5)}${next(142, 220)}`);

  // ---------- 2じょうの ぼう ----------
  add('szh-2jo', '320 252', '18せいきの おわり、ばくふの てんもんだいには たかさ 2じょう（やく 6メートル）の ぼうが たてられ、ばくまつまで つかわれた', `
    ${grad('szh-2jo-s', 252, '#8fc0da', '#f1ead6')}${cloud(40, 50, 0.9)}
    <path d="M0 184V170L14 158H56L70 170V184ZM252 184V166L268 152H320V184Z" fill="#7d8894"/><path d="M6 170H64V188H6ZM258 166H320V188H258Z" fill="#e9dfca"/>
    <path d="M188 188L206 134H266L286 188Z" fill="#a8a08c"/><path d="M206 134H266L268 140H204Z" fill="#c9c1ac"/><path d="M224 188L230 140H242L248 188Z" fill="#8d8571"/><path d="M228 152H244M227 160H245M226 168H246M225 177H247" stroke="#c9c1ac" stroke-width="2"/>
    <circle cx="236" cy="118" r="15" fill="none" stroke="#7a5a3c" stroke-width="3"/><ellipse cx="236" cy="118" rx="6" ry="15" fill="none" stroke="#7a5a3c" stroke-width="2.500"/><path d="M236 133V135M221 118H251" stroke="#7a5a3c" stroke-width="2.500"/>
    <path d="M0 186H320V252H0Z" fill="#d6c49b"/>
    ${ruler(106, 204, 200, 11, 20)}<path d="M106 206H270V211H106Z" fill="#3f4657" opacity=".7"/>
    ${pole(104, 212, 150, 9)}${shadow(66, 212, 11)}${edo(66, 212, 1, '#8a6f9c')}
    ${tag(178, 44, '2じょう', 104, 72, 17)}${note(178, 72, 'やく 6メートル', 13)}${note(66, 230, 'ひと', 12.5)}`);

  // ---------- たいようれきへ ----------
  {
    const page = (x, c, d, a, b) => `<path d="M${x - 44} 56H${x + 52}V168H${x - 44}Z" fill="#5a4030" opacity=".2"/><path d="M${x - 46} 54H${x + 46}V164H${x - 46}Z" fill="#d9cdb0"/><path d="M${x - 48} 50H${x + 48}V160H${x - 48}Z" fill="${WHITE}"/><path d="M${x - 48} 50H${x + 48}V78H${x - 48}Z" fill="${c}"/><path d="M${x - 48} 74H${x + 48}V78H${x - 48}Z" fill="${d}"/><circle cx="${x}" cy="44" r="3" fill="#6b5344"/><path d="M${x} 44L${x - 14} 52M${x} 44L${x + 14} 52" stroke="#6b5344" stroke-width="1.500"/>${lab(x, 69, a, 13, '#fff', 'middle', 700)}${lab(x, 132, b, 32, INK, 'middle', 700)}`;
    add('szh-meiji', '320 238', '1872ねん（めいじ5ねん）、12がつ3にちを めいじ6ねんの 1がつ1にちに した。たいようれきに かわった', `
      ${bg(238, '#cfd8c4')}<path d="M${Array.from({ length: 11 }, (_, i) => `${i * 32} 0V186`).join('M')}" stroke="#bccab0" stroke-width="5"/><path d="M0 186H320V238H0Z" fill="#a9764e"/><path d="M0 186H320V191H0Z" fill="#c9966a"/>
      <path d="M160 0V18" stroke="#8a6a3c" stroke-width="3"/><path d="M142 36L148 18H172L178 36Z" fill="#5f9f7f"/><path d="M142 36L178 36L176 40H144Z" fill="#457d61"/><path d="M151 40H169V48Q160 56 151 48Z" fill="#f8e2a0"/><circle cx="160" cy="46" r="24" fill="#f8e2a0" opacity=".25"/>
      ${page(70, '#7d8791', '#646e78', 'めいじ5ねん', '12/3')}${page(250, '#c9634e', '#a34a38', 'めいじ6ねん', '1/1')}
      ${arrow(192, 106, 90, 48, '#e08a3e', 11)}
      ${note(160, 212, 'この ひが、あたらしい としの はじめ', 13)}`);
  }
})();
