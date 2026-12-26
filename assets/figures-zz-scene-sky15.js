// 場面の図：かげ（ひどけい・れきし）
(() => {
  const { INK, WHITE, T, tag, arrow, bg, shadow, cloud, sun, tree, person, add } = window.AHA_SCENE;
  const f = n => +n.toFixed(1), R = Math.PI / 180;
  const RED = '#c9634e', OR = '#e09d62', WOOD = '#8a5c30', WOOD2 = '#e8bd7c', SH = '#3f4650';
  const L = (d, c, w = 2, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const dash = 'stroke-dasharray="5 4"';
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`;
  const sky = (id, h, a = '#8fc3dc', b = '#e2f0ee') => `<defs><linearGradient id="${id}-s" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></linearGradient></defs>${bg(h, `url(#${id}-s)`)}`;
  const grass = (y, h) => P(`M0 ${y}Q80 ${y - 12} 170 ${y - 4}T320 ${y - 8}V${h}H0Z`, '#a5cf90') + P(`M0 ${y + 18}Q110 ${y + 8} 200 ${y + 14}T320 ${y + 10}V${h}H0Z`, '#8cbf78');
  const sand = (y, h) => P(`M0 ${y}Q90 ${y - 14} 180 ${y - 3}T320 ${y - 8}V${h}H0Z`, '#ead3a2') + P(`M0 ${y + 14}Q120 ${y + 4} 210 ${y + 12}T320 ${y + 8}V${h}H0Z`, '#dcc08a');
  const DS = '#8fc0d8', DE = '#f3e6c8'; // さばくの空
  // ななめの ぼう。(x,y) が みなみがわの ねもと、ひだり（きた）へ あがる
  const rod = (x, y, a, l, w = 7) => { const X = f(x - l * Math.cos(a * R)), Y = f(y - l * Math.sin(a * R)); return L(`M${x} ${y}L${X} ${Y}`, WOOD, w) + L(`M${x - 1} ${y - 1.5}L${X} ${Y - 1.5}`, WOOD2, w * 0.35); };
  const plate = (x, y, r, k = 0.26, t = 10) => P(`M${x - r} ${y}v${t}A${r} ${f(r * k)} 0 0 0 ${x + r} ${y + t}v${-t}Z`, '#a9a69b') + P(`M${x + r * 0.3} ${f(y + r * k * 0.95)}v${t}A${r} ${f(r * k)} 0 0 0 ${x + r} ${y + t}v${-t}Z`, '#8f8c82') + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * k)}" fill="#e6e2d6"/><ellipse cx="${x}" cy="${y}" rx="${f(r * 0.9)}" ry="${f(r * k * 0.86)}" fill="#f3f0e6"/>`;
  // うえから みた いしの ばん。目もりは n0〜n1（15ど きざみ、0 が うえ）
  const face = (x, y, r, n0 = -6, n1 = 6) => `<circle cx="${x + 4}" cy="${y + 6}" r="${r}" fill="#2a2924" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#c4c0b4"/><circle cx="${x - 1}" cy="${y - 1.5}" r="${r - 2}" fill="#e6e2d6"/><circle cx="${x}" cy="${y}" r="${r - 6}" fill="#f3f0e6"/>${L(Array.from({ length: n1 - n0 + 1 }, (_, i) => { const a = (n0 + i) * 15 * R, s = Math.sin(a), c = -Math.cos(a); return `M${f(x + (r - 18) * s)} ${f(y + (r - 18) * c)}L${f(x + (r - 10) * s)} ${f(y + (r - 10) * c)}`; }).join(''), '#8a8478', 2.6)}`;
  const at = (x, y, r, a) => [f(x + r * Math.sin(a * R)), f(y - r * Math.cos(a * R))];
  const ray = (x, y, r, a, c, w, o) => L(`M${x} ${y}L${at(x, y, r, a).join(' ')}`, c, w, o);
  // みぎまわりの やじるし（a から b）
  const turn = (x, y, r, a, b, c = RED, w = 5) => { const [x0, y0] = at(x, y, r, a), [x1, y1] = at(x, y, r, b); return L(`M${x0} ${y0}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1} ${y1}`, c, w) + `<path transform="translate(${x1} ${y1}) rotate(${b})" d="M-2 ${-w * 1.6}L${w * 2} 0L-2 ${w * 1.6}Z" fill="${c}"/>`; };
  const clock = (x, y, r, h, m, rim = '#5f7482') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${rim}"/><circle cx="${x}" cy="${y}" r="${f(r * 0.88)}" fill="${WHITE}"/>${L([...Array(12)].map((_, i) => `M${at(x, y, r * 0.7, i * 30).join(' ')}L${at(x, y, r * 0.78, i * 30).join(' ')}`).join(''), '#8b979d', Math.max(1.2, r * 0.045))}${ray(x, y, r * 0.42, h * 30 + m / 2, INK, Math.max(2, r * 0.09))}${ray(x, y, r * 0.64, m * 6, INK, Math.max(1.5, r * 0.06))}<circle cx="${x}" cy="${y}" r="${f(r * 0.07)}" fill="${RED}"/>`;
  const globe = (id, x, y, r, tilt = 0) => `<defs><radialGradient id="${id}-g" cx=".36" cy=".32" r=".75"><stop stop-color="#a5d3e6"/><stop offset=".6" stop-color="#6fa9cc"/><stop offset="1" stop-color="#4479a1"/></radialGradient><clipPath id="${id}-c"><circle r="50"/></clipPath></defs><g transform="translate(${x} ${y}) rotate(${tilt}) scale(${r / 50})"><circle r="50" fill="url(#${id}-g)"/><g clip-path="url(#${id}-c)"><path d="M-34 -38Q-8 -50 20 -42Q40 -34 34 -20Q24 -16 20 -4Q8 6 0 -6Q-14 -4 -18 -16Q-32 -20 -34 -38ZM-2 12Q16 8 24 18Q22 34 8 36Q-4 26 -2 12ZM-48 -4Q-34 -2 -30 14Q-38 26 -50 18Z" fill="#8fbf86"/><path d="M-24 -46Q0 -36 24 -46V-60H-24Z" fill="#f4f7f4"/><path d="M20 -46A50 50 0 0 1 -10 49Q40 40 34 -4Q32 -30 20 -46Z" fill="#234a68" opacity=".22"/></g></g>`;
  const stars = (p, c = '#f4e7b8') => P(p.map(([x, y]) => `M${x} ${y - 3}l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1z`).join(''), c);
  const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-3 0Q1 -22 1 -42H5Q6 -20 4 0Z', '#a47a50')}${P('M3 -42Q-12 -56 -24 -40Q-10 -46 3 -42ZM3 -42Q18 -58 30 -40Q16 -46 3 -42ZM3 -42Q-10 -42 -18 -26Q-6 -36 3 -42ZM3 -42Q16 -42 23 -26Q12 -36 3 -42Z', '#5f9f7f')}${P('M3 -42Q-4 -60 -14 -56Q-4 -52 3 -42ZM3 -42Q10 -60 18 -58Q8 -52 3 -42Z', '#7db994')}</g>`;
  // むかしの ひと。すその ながい ふく
  const robe = (x, y, s, c = '#f1ead9', o = {}) => person(x, y, s, { hair: '#3f3a36', top: c, bottom: '#c9a27c', ...o }) + `<g transform="translate(${x} ${y}) scale(${s})">${P('M-6.800 -14.500H6.800L8 -3.500Q0 -1.500 -8 -3.500Z', c)}${L('M-6.800 -14.500Q0 -13 6.800 -14.500', '#c9874c', 1.6)}</g>`;
  // ピラミッド（ま横から）。(x,y) が そこの まんなか。ひかりの くる ほうの めんを あかるく
  const pyr = (x, y, h, w, light = 1) => { const a = '#d9ad66', b = '#eccb8d', k = -light; let s = P(`M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}Z`, b) + P(`M${x + k * w} ${y}L${x} ${y - h}L${f(x + k * w * 0.3)} ${y}Z`, a), d = ''; for (let i = 1; i < 5; i++) { const t = i / 5; d += `M${f(x - w * t)} ${f(y - h * (1 - t))}H${f(x + w * t)}`; } return s + L(d, '#c4954f', 1.2, 'opacity=".55"'); };
  const stone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="1" cy="3.500" rx="10" ry="4" fill="#2a2924" opacity=".18"/><path d="M-9 2Q-9 -6 -1 -6.500Q9 -6 9 2Q4 5 -9 2Z" fill="#9c9a92"/><path d="M-7 -1Q-5 -6 0 -6Q5 -5 6 -2Q0 -3 -7 -1Z" fill="#c2c0b7"/></g>`;
  const stick = (x, y, h, w = 7) => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="${w / 3}" fill="${WOOD}"/><rect x="${x - w / 2}" y="${y - h}" width="${f(w * 0.45)}" height="${h}" rx="1.500" fill="#c98f4a"/>`;

  // ---------- てを かざす ----------
  {
    const id = 'shadow-look-hand', hand = (c, up = '') => `<g stroke="${c}" stroke-linecap="round" fill="${c}"><path d="M-46 0H0" stroke-width="15"/><path d="M-6 -13Q8 -16 18 -13L22 12Q6 17 -6 9Z"/><path d="M16 -10L40 -14M18 -3L46 -3M18 4L44 8M15 9L36 18" stroke-width="7.500" fill="none"/><path d="M0 -9L12 -24" stroke-width="8" fill="none"/></g>${up}`;
    const sleeve = P('M-76 -13H-30Q-26 0 -30 13H-76Z', '#6a98bd') + P('M-76 4H-28L-30 13H-76Z', '#507a9f') + L('M12 6Q6 2 2 6', '#dfae88', 1.6);
    const one = (x, y, gy, blur, o) => `<g transform="translate(${x + 14} ${gy}) scale(1 .62)" opacity="${o}"${blur ? ` filter="url(#${id}-b)"` : ''}>${hand('#4c5a48')}<path d="M-90 -13H-30V13H-90Z" fill="#4c5a48"/></g><g transform="translate(${x} ${y})">${hand('#f3cfae', sleeve)}</g>`;
    add(id, '320 226', 'はれた ひに、てを じめんに ちかづけたり はなしたり して、かげの ふちを くらべる', `
      <defs><filter id="${id}-b" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter><clipPath id="${id}-l"><path d="M0 0H157V226H0Z"/></clipPath><clipPath id="${id}-r"><path d="M163 0H320V226H163Z"/></clipPath></defs>
      ${sky(id, 226)}${grass(98, 226)}${P('M0 128Q150 120 320 126V226H0Z', '#e9dcc0')}${sun(30, 30, 13)}${cloud(284, 36, 0.7)}${tree(18, 104, 0.9)}${tree(140, 100, 0.8, '#6fae8c')}
      <g clip-path="url(#${id}-l)">${one(76, 146, 166, 0, 0.7)}</g><g clip-path="url(#${id}-r)">${one(236, 84, 166, 1, 0.75)}</g>
      <path d="M160 0V226" stroke="${WHITE}" stroke-width="5"/>
      ${arrow(300, 134, 180, 22, OR, 8)}${arrow(300, 72, 0, 22, OR, 8)}
      ${tag(240, 202, 'ふちは どう かわる？', 262, 170, 12.5)}
      ${tag(160, 24, 'てを あげたり さげたり', null, null, 13)}`);
  }

  // ---------- まっすぐな ぼう ----------
  add('shd-vertical', '320 220', 'むかしの ひどけいは、じめんに まっすぐ たてた ぼう。かげで じかんが わかる', `
    ${sky('shd-vertical', 220)}${sun(44, 40, 16)}${cloud(248, 40, 0.9)}${tree(24, 124, 1)}${tree(296, 120, 1.2)}${tree(268, 122, 0.8, '#6fae8c')}${grass(122, 220)}
    <ellipse cx="164" cy="170" rx="140" ry="40" fill="#e3cfa4"/><ellipse cx="162" cy="167" rx="132" ry="35" fill="#eddcb6"/>
    ${P('M157 150L246 184L252 178L163 147Z', SH, 'opacity=".45"')}
    ${stone(78, 176)}${stone(136, 192)}${stone(196, 192)}${stone(256, 178)}
    ${stick(160, 151, 86, 9)}<ellipse cx="160" cy="151" rx="10" ry="3.500" fill="#c9ad78"/>
    ${tag(98, 90, 'まっすぐな ぼう', 158, 100, 13)}${tag(244, 144, 'かげ', 208, 169, 13)}`);

  // ---------- じくと へいこう ----------
  {
    const id = 'shd-parallel', a = 35, c = Math.cos(a * R), s = Math.sin(a * R), x = 80, y = 116;
    add(id, '320 226', 'ひどけいの ぼうを、ちきゅうが まわる じくと へいこうに する', `
      ${sky(id, 226)}${cloud(286, 66, 0.6)}<g transform="translate(160 0) scale(.5 1)">${grass(150, 226)}</g>${tree(306, 148, 0.8)}
      <rect width="158" height="226" fill="#34506b"/>${stars([[20, 66], [142, 70], [134, 178], [22, 168], [60, 190], [104, 58]])}<path d="M160 0V226" stroke="${WHITE}" stroke-width="5"/>
      ${L(`M${f(x + 72 * c)} ${f(y + 72 * s)}L${f(x + 42 * c)} ${f(y + 42 * s)}`, OR, 5)}${globe(id, x, y, 47, a - 90)}${L(`M${f(x - 72 * c)} ${f(y - 72 * s)}L${f(x - 46 * c)} ${f(y - 46 * s)}`, OR, 5)}${L(`M${f(x - 46 * c)} ${f(y - 46 * s)}L${f(x + 46 * c)} ${f(y + 46 * s)}`, OR, 2.5, dash)}
      ${shadow(242, 188, 68, 9)}${plate(242, 166, 62, 0.26, 12)}${P('M276 164L200 170L206 176Z', SH, 'opacity=".4"')}${rod(276, 164, a, 92, 8)}
      ${tag(160, 26, 'おなじ むき（へいこう）', null, null, 14)}
      ${tag(74, 204, 'ちきゅうの じく', f(x + 66 * c), f(y + 66 * s), 12.5)}${tag(262, 98, 'ひどけいの ぼう', f(276 - 54 * c), f(164 - 54 * s))}`);
  }

  // ---------- 1じかんに 15ど ----------
  {
    const x = 91, y = 116, r = 79;
    add('shd-15deg', '320 230', 'ちきゅうは 24じかんで 360ど まわる。だから かげは 1じかんに 15どずつ まわる', `
      ${bg(230, '#9ccb88')}${P('M0 150Q60 120 130 160T320 140V230H0Z', '#8cbf78')}${L('M20 24l3 -8M26 24l5 -7M196 210l3 -8M202 210l5 -7M296 18l3 -8M302 18l5 -7', '#6fa865', 2)}
      ${face(x, y, r, 0, 23)}
      ${P(`M${x} ${y}L${at(x, y, 66, 0).join(' ')}A66 66 0 0 1 ${at(x, y, 66, 15).join(' ')}Z`, OR, 'opacity=".55"')}
      ${ray(x, y, 58, 0, SH, 7, 'opacity=".6"')}${ray(x, y, 58, 15, SH, 3, 'opacity=".5" stroke-dasharray="4 5"')}
      <circle cx="${x}" cy="${y}" r="8" fill="${WOOD}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="5" fill="${WOOD2}"/>
      ${turn(x, y, 40, 26, 78, RED, 4)}
      ${globe('shd-15deg', 252, 62, 34)}${L('M252 18V28M252 96V106', OR, 4)}${L('M212 66Q252 88 290 68', WHITE, 3.5)}${P('M286 60L300 62L292 74Z', WHITE)}
      ${tag(150, 20, '15ど', 99, 56, 14)}
      ${tag(246, 130, '360ど ÷ 24じかん', null, null, 11.5)}${tag(245, 156, '＝ 1じかんに 15ど', null, null, 12)}${tag(252, 206, 'めもりが おなじ はば', 137, 162, 11.5)}`);
  }

  // ---------- かくど ＝ いど ----------
  {
    const id = 'shd-latitude', x = 100, y = 142, r = 74, a = 35, px = f(x + r * Math.cos(a * R)), py = f(y - r * Math.sin(a * R)), s = Math.sin(a * R), c = Math.cos(a * R);
    add(id, '320 240', 'ななめの かくどは、その とちの いどと おなじ。ぼうは てんの ほっきょくの ほうを むく', `
      ${bg(240, '#34506b')}${P('M200 0Q260 90 320 110V0Z', '#3f5f7c')}${stars([[24, 60], [40, 26], [226, 36], [300, 84], [282, 214], [216, 212], [18, 216], [252, 70]])}
      ${L(`M${x} 44V234`, OR, 4)}${globe(id, x, y, r)}
      ${L(`M${x} ${y - r}V${y + r}`, OR, 2.5, dash)}${L(`M${x - r} ${y}H${x + r}`, WHITE, 1.8, dash)}
      ${P(`M${x} ${y}H${x + 38}A38 38 0 0 0 ${f(x + 38 * c)} ${f(y - 38 * s)}Z`, RED)}${L(`M${x} ${y}L${px} ${py}`, WHITE, 2.4)}
      ${P(`M${px} ${py}V${py - 34}A34 34 0 0 0 ${f(px - 34 * s)} ${f(py - 34 * c)}Z`, RED)}
      ${L(`M${f(px - 54 * s)} ${f(py - 54 * c)}L${f(px + 54 * s)} ${f(py + 54 * c)}`, '#a5cf90', 4)}
      ${L(`M${px} ${py}V${py - 52}`, WOOD, 7)}${L(`M${px - 1.5} ${py}V${py - 52}`, WOOD2, 2.5)}
      ${arrow(x, 30, 0, 14, OR, 7)}${arrow(px, 26, 0, 14, OR, 7)}
      ${tag(66, 14, 'てんの ほっきょく ↑', null, null, 11.5)}
      ${tag(246, 146, 'いど', 128, 131, 13)}${tag(262, 178, 'ちへいせん', f(px + 48 * s), f(py + 48 * c))}${tag(56, 196, 'ちきゅう')}
      ${tag(248, 80, 'ぼうの かくど', f(px - 7), f(py - 25), 13)}${tag(262, 106, '＝ いど', null, null, 14)}`);
  }

  // ---------- きたがわを もちあげる ----------
  {
    const id = 'shd-north-up', slab = x => `${shadow(x, 158, 46, 6)}<path d="M${x - 40} 146h80v10h-80z" fill="#a9a69b"/><path d="M${x - 34} 138h68l6 8h-80z" fill="#f3f0e6"/>`;
    const p = (x, a, l) => slab(x) + (a > 5 && a < 80 ? P(`M${x + 24} 142H${f(x + 24 - 26)}A26 26 0 0 1 ${f(x + 24 - 26 * Math.cos(a * R))} ${f(142 - 26 * Math.sin(a * R))}Z`, RED, 'opacity=".75"') : '') + rod(a > 80 ? x : x + 24, a ? 142 : 140, a, l, 7);
    add(id, '320 224', 'ぼうは みなみきたに むけ、きたがわを いどの かくどだけ もちあげる。ほっきょくでは まっすぐ、せきどうでは ねかせる', `
      <rect width="107" height="224" fill="#a9d6e2"/><rect x="107" width="106" height="224" fill="#bfdfe8"/><rect x="213" width="107" height="224" fill="#c9d9ea"/>
      ${P('M0 118H107V134H0Z', '#5fa3bd')}${P('M0 132Q50 124 107 130V224H0Z', '#ead3a2')}${palm(18, 138, 1.3)}
      ${P('M112 92h20v44h-20zM136 78h24v58h-24zM188 86h20v50h-20z', '#a9bcc6')}${L('M117 100h10M117 110h10M142 88h12M142 98h12M142 108h12M193 96h10M193 106h10', '#e8f1f3', 3)}${P('M107 134Q160 124 213 130V224H107Z', '#8cbf78')}${tree(200, 136, 0.9)}
      ${P('M213 122L230 100L244 116L258 122ZM282 122L300 96L320 118V126H282Z', '#eef5f8')}${P('M230 100L244 116L236 122ZM300 96L320 118V124L306 122Z', '#a9c4d8')}${P('M213 126Q266 116 320 124V224H213Z', '#e4eef3')}${P('M213 190Q266 180 320 188V224H213Z', '#d0e0ea')}
      ${p(56, 0, 52)}${p(160, 34.5, 62)}${p(266, 90, 62)}
      <path d="M107 0V224M213 0V224" stroke="${WHITE}" stroke-width="4"/>
      ${tag(160, 24, 'きたへ むけて いどの ぶん たちあがる', null, null, 13)}
      ${T(53, 184, 'せきどう', 13)}${T(160, 184, 'おおさか', 13)}${T(267, 184, 'ほっきょく', 13)}
      ${tag(53, 204, '0ど', null, null, 14)}${tag(160, 204, '34.5ど', null, null, 14)}${tag(267, 204, '90ど', null, null, 14)}`);
  }

  // ---------- うつぼこうえん ----------
  {
    const id = 'shd-osaka', X = 226, Y = 160, a = 34.5, l = 148, c = Math.cos(a * R), s = Math.sin(a * R), tx = f(X - l * c), ty = f(Y - l * s);
    const rose = (x, y, k) => `<circle cx="${x}" cy="${y}" r="5" fill="${k}"/><circle cx="${x - 1}" cy="${y - 1}" r="2.500" fill="${WHITE}" opacity=".4"/>`;
    add(id, '320 232', 'おおさかの うつぼこうえんは ほくい やく 34.5ど。だから ぼうは やく 34.5ど かたむける', `
      ${sky(id, 232)}${P('M6 70h34v80H6zM48 92h30v60H48zM230 60h34v90h-34zM272 84h40v66h-40z', '#b3c6cf')}${P('M30 70h10v80H30zM68 92h10v60H68zM254 60h10v90h-10zM300 84h12v66h-12z', '#9db3be')}${L('M13 82h12M13 94h12M13 106h12M54 104h10M54 116h10M237 74h12M237 86h12M237 98h12M279 98h15M279 110h15', '#e8f1f3', 3.5)}
      ${tree(22, 152, 1.3)}${tree(306, 150, 1.3)}${tree(264, 148, 1, '#6fae8c')}${grass(152, 232)}
      ${P('M0 186Q160 178 320 186V232H0Z', '#dccba6')}
      ${P('M0 176Q24 162 52 178Q30 190 0 190ZM274 176Q298 162 320 174V190Q290 192 274 176Z', '#5f9f7f')}${rose(12, 175, '#d9798a')}${rose(30, 173, '#f0b8a0')}${rose(42, 180, '#d9798a')}${rose(290, 176, '#f0b8a0')}${rose(306, 173, '#d9798a')}
      ${shadow(160, 190, 96, 7)}${P('M68 160H254V186H68Z', '#e6e2d6')}${P('M216 160H254V186H216Z', '#c4c0b4')}<rect x="62" y="158" width="198" height="7" rx="2" fill="#f3f0e6"/>
      ${P(`M${X} ${Y}H${tx}V${ty}Z`, '#c98f4a')}${P(`M${X - 26} ${Y - 8}H${tx + 8}V${ty + 18}Z`, '#dba862')}
      ${P(`M${X} ${Y}H${X - 46}A46 46 0 0 1 ${f(X - 46 * c)} ${f(Y - 46 * s)}Z`, RED)}
      ${rod(X, Y, a, l, 7)}
      ${tag(160, 22, 'おおさか・うつぼこうえん', null, null, 14)}${tag(254, 116, 'やく 34.5ど', X - 34, Y - 9, 14)}${tag(160, 210, 'ほくい やく 34.5ど', null, null, 13)}`);
  }

  // ---------- けいど 1ど で 4ふん ----------
  {
    const id = 'shd-longitude', g = p => 'M' + p.map(([o, a]) => `${f(160 + (o - 135) * 92)} ${f(74 - (a - 34.65) * 112)}`).join('L') + 'Z';
    const land = g([[133.1, 35.5], [133.1, 34.4], [133.9, 34.55], [134.2, 34.7], [134.7, 34.77], [135, 34.65], [135.3, 34.71], [135.45, 34.62], [135.35, 34.42], [135.1, 34.3], [135.08, 34.1], [135.2, 33.9], [135.4, 33.65], [135.77, 33.46], [135.95, 33.6], [136.05, 33.85], [136.35, 34.15], [136.9, 34.27], [136.9, 34.5], [136.6, 34.55], [136.65, 34.9], [136.9, 35.05], [136.9, 35.5]]);
    const isl = g([[135.02, 34.6], [134.93, 34.42], [134.95, 34.28], [134.68, 34.22], [134.82, 34.45]]) + g([[133.1, 34.1], [133.6, 34.25], [134.1, 34.36], [134.55, 34.22], [134.72, 33.86], [134.35, 33.62], [134.15, 33.3], [133.1, 33.4]]);
    add(id, '320 244', 'けいどが 1ど ちがうと、たいようが みなみに くる じこくは 4ふん ずれる。ひがしほど はやい', `
      ${bg(244, '#8fc0d8')}<g transform="translate(2 4)" fill="#5f97b5" opacity=".55"><path d="${land}${isl}"/></g><path d="${land}${isl}" fill="#a9cd92" stroke="#c4dfb0" stroke-width="2" stroke-linejoin="round"/>
      ${P('M0 176Q160 166 320 176V244H0Z', '#cfe6ee')}
      ${L('M68 34V172M252 34V172', WHITE, 2.5)}${L('M160 34V172', RED, 3, dash)}<circle cx="160" cy="74" r="5" fill="${RED}" stroke="${WHITE}" stroke-width="1.500"/>
      ${L('M296 200H40', OR, 4, dash)}${P('M42 191L26 200L42 209Z', OR)}<circle cx="68" cy="200" r="6" fill="#f7e3a4"/><circle cx="160" cy="200" r="6" fill="#f7e3a4"/>${sun(252, 200, 12)}
      ${tag(68, 22, '134ど', null, null, 13)}${tag(160, 22, '135ど', null, null, 13)}${tag(252, 22, '136ど', null, null, 13)}
      ${tag(210, 98, 'あかしの せん', 160, 118)}
      ${tag(68, 156, '4ふん おそい', null, null, 12.5)}${tag(252, 156, '4ふん はやい', null, null, 12.5)}
      ${T(8, 232, '← にし', 12, '', 'start')}${T(312, 232, 'ひがし →', 12, '', 'end')}${T(160, 232, 'みなみに くる じこく', 13)}`);
  }

  // ---------- あかし ----------
  {
    const mini = (x, y, k) => `${plate(x, y, 15 * k, 0.3, 4)}${rod(x + 8 * k, y, 35, 22 * k, 3)}`;
    add('shd-akashi', '320 246', 'あかしの てんもんかがくかんの おくじょうには、ひょうじゅんじの せんが とおる ひどけいの ひろばが ある', `
      ${sky('shd-akashi', 246)}${cloud(42, 40, 0.9)}${cloud(284, 60, 0.7)}${P('M0 168H320V200H0Z', '#6fa9cc')}${L('M10 178h20M286 182h22', '#cfe6ee', 2.5)}${P('M0 192Q160 180 320 192V246H0Z', '#8cbf78')}${tree(22, 200, 1.2)}${tree(298, 202, 1.3)}
      ${shadow(160, 212, 124, 8)}<rect x="48" y="146" width="224" height="66" fill="#efe6d2"/><path d="M210 146h62v66h-62z" fill="#d9ccb2"/>${[60, 90, 192, 222, 248].map(x => `<rect x="${x}" y="164" width="18" height="16" rx="1.500" fill="#7fa6ba"/>`).join('')}<rect x="60" y="188" width="50" height="24" fill="#7fa6ba"/>
      <path d="M44 136H276L280 148H40Z" fill="#f8f1e3"/>${mini(66, 139, 1)}${mini(108, 141, 1.1)}${mini(246, 139, 1)}
      <rect x="138" y="58" width="44" height="154" fill="#f8f4ea"/><rect x="166" y="58" width="16" height="154" fill="#dcd5c4"/><path d="M130 48H190V60H130Z" fill="#7fa6ba"/><path d="M126 60H194L188 68H132ZM132 44Q160 22 188 44V49H132Z" fill="#e6dfce"/><path d="M168 27Q182 33 188 44V49H168Z" fill="#cbc3b0"/>
      ${clock(160, 92, 17, 12, 0)}<rect x="146" y="184" width="28" height="28" fill="#5f8296"/>
      ${L('M160 6V240', RED, 3, dash)}
      ${tag(248, 100, 'とうけい 135ど', 160, 124, 13)}<g class="lb">${L('M70 110L106 134', INK, 1.3)}<circle cx="106" cy="134" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/><rect x="8" y="78" width="118" height="38" rx="12" fill="${WHITE}"/>${T(67, 93, 'おくじょうに', 12)}${T(67, 109, 'ひどけいの ひろば', 12)}</g>${tag(210, 230, 'あかし', null, null, 14)}`);
  }

  // ---------- きんじさ ----------
  add('shd-eot', '320 230', 'ほんとうの たいようと、おなじ はやさで うごく そうぞうの たいようが ずれる。その さが きんじさ', `
    ${sky('shd-eot', 230, '#79b2d2', '#e6f1ea')}${L('M14 152Q160 -8 306 152', WHITE, 2.5, 'stroke-dasharray="3 7" opacity=".9"')}
    ${P('M0 164h26v-18h20v18h24v-30h20v30h140v-22h22v22h20v-32h22v32h26V230H0Z', '#a9c2c9')}${P('M0 168Q160 156 320 168V230H0Z', '#8cbf78')}
    <path d="M126 72V104H198V72" fill="none" stroke="${RED}" stroke-width="2.500" stroke-linejoin="round"/>
    ${sun(126, 78, 17)}<circle cx="198" cy="78" r="17" fill="${WHITE}" opacity=".45"/><circle cx="198" cy="78" r="17" fill="none" stroke="#6d6552" stroke-width="2.200" stroke-dasharray="5 4"/>
    ${plate(64, 180, 30, 0.28, 10)}${rod(82, 180, 35, 50, 5)}
    <rect x="253" y="150" width="6" height="50" fill="#5f7482"/>${shadow(256, 200, 16, 3)}${clock(256, 144, 22, 12, 0)}
    ${tag(78, 28, 'ほんとうの たいよう', 126, 74)}${tag(238, 46, 'そうぞうの たいよう', 200, 76, 12)}${tag(162, 118, 'きんじさ', 162, 104, 14)}
    ${T(160, 220, 'とけいは そうぞうの たいようで すすむ', 13)}`);

  // ---------- 1ねんの きんじさ ----------
  {
    const id = 'shd-eot-year', X = d => f(40 + d * 262 / 365), e = d => { const b = 2 * Math.PI * (d - 81) / 364; return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); }, Y = d => f(106 - e(d) * 3.6);
    let p = `M40 106`; for (let d = 0; d <= 365; d += 7.3) p += `L${X(d)} ${Y(d)}`;
    add(id, '320 240', 'ひどけいは とけいより さいだい 15ふんほど すすんだり おくれたり する。1ねんに 2かいずつ おおきく なる', `
      <defs><clipPath id="${id}-u"><path d="M0 0H320V106H0Z"/></clipPath><clipPath id="${id}-d"><path d="M0 106H320V240H0Z"/></clipPath></defs>
      ${bg(240, '#dcebee')}<rect y="106" width="320" height="134" fill="#c6dbe4"/>${P('M0 186Q160 176 320 186V240H0Z', '#a5cf90')}
      <path d="${p}L302 106Z" fill="#f0bd6a" clip-path="url(#${id}-u)"/><path d="${p}L302 106Z" fill="#6a98bd" clip-path="url(#${id}-d)"/><path d="${p}" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"/>
      ${L('M40 106H304M40 34V172', '#6f7f88', 2)}
      ${[[43, '#4f7fa8'], [134, '#c97f3e'], [207, '#4f7fa8'], [307, '#c97f3e']].map(([d, c]) => `<circle cx="${X(d)}" cy="${Y(d)}" r="5" fill="${c}" stroke="${WHITE}" stroke-width="1.500"/>`).join('')}
      <g transform="translate(62 194)"><circle cy="4" r="8" fill="${WHITE}"/><circle cy="-7" r="6" fill="${WHITE}"/><path d="M-5 -12h10l-1 -6h-8z" fill="${RED}"/><circle cx="-2" cy="-7" r=".9" fill="${INK}"/><circle cx="2" cy="-7" r=".9" fill="${INK}"/></g>
      ${tree(128, 206, 0.72, '#eeb3bf')}<g transform="translate(206 206)">${L('M0 0V-20', '#5f9f7f', 3)}${P('M0 -6Q-10 -14 -12 -4Q-6 -2 0 -6Z', '#5f9f7f')}<circle cy="-24" r="10" fill="#e5b844"/><circle cy="-24" r="5" fill="#8a5c30"/></g>${tree(272, 206, 0.9, '#cf7a4a')}
      ${tag(72, 26, 'すすむ', 40, 40, 13)}${tag(122, 164, 'おくれる', 40, 168, 13)}
      ${tag(182, 38, 'さいだい 15ふんほど', X(307), Y(307), 13)}
      ${tag(160, 224, '1ねん（やま 2つ・たに 2つ）', null, null, 13)}`);
  }

  // ---------- さくらのみやばし ----------
  {
    const pil = (x, y) => `${shadow(x, y + 1, 22, 3)}<path d="M${x - 13} ${y - 66}h26v66h-26z" fill="#d6d0c2"/><path d="M${x + 5} ${y - 66}h8v66h-8z" fill="#b5afa1"/><path d="M${x - 17} ${y - 6}h34v6h-34z" fill="#b5afa1"/><rect x="${x - 9}" y="${y - 50}" width="18" height="24" rx="1.500" fill="${WHITE}"/>${L(`M${x - 6} ${y - 44}h12M${x - 6} ${y - 39}h12M${x - 6} ${y - 34}h12M${x - 6} ${y - 30}h12`, '#9a917e', 1.3)}${plate(x, y - 70, 19, 0.28, 5)}${rod(x + 11, y - 70, 35, 28, 4)}`;
    add('shd-sakuranomiya', '320 244', 'おおさかの さくらのみやばしの ひどけいは 1930ねんに つくられ、きんじさの ひょうが ついて いる。2006ねんに ぞうへいきょくの もんの ちかくへ うつされた', `
      ${sky('shd-sakuranomiya', 244)}${P('M0 150H158V244H0Z', '#6fa9cc')}${L('M14 190h24M50 206h26M8 222h20', '#a9d0e0', 2.5)}
      ${L('M-14 148Q48 58 108 148', '#8d9ca4', 7)}${L('M-14 146Q48 56 108 146', '#c3ced3', 2.5)}${L('M12 118V150M28 106V150M46 102V150M64 106V150M82 118V150', '#8d9ca4', 2)}${P('M0 146H158V156H0Z', '#aebbc1')}${P('M0 156H158V161H0Z', '#7d8c94')}
      ${P('M88 158H158V244H78Q92 190 88 158Z', '#c9b48a')}${P('M88 158H158V170H88Z', '#dcc9a2')}${pil(124, 196)}
      ${P('M162 160Q240 152 320 160V244H162Z', '#dccba6')}${tree(182, 164, 1.3, '#eeb3bf')}${tree(312, 164, 1.2, '#eeb3bf')}${P('M210 116h12v66h-12zM288 116h12v66h-12z', '#efe3cc')}${P('M218 116h4v66h-4zM296 116h4v66h-4z', '#cdbd9d')}${P('M207 110h18v7h-18zM285 110h18v7h-18z', '#b99b76')}${L('M226 132V180M236 132V180M246 132V180M256 132V180M266 132V180M276 132V180M284 132V180M222 142H288M222 172H288', '#5f7482', 2.5)}
      ${pil(254, 206)}
      <path d="M160 0V244" stroke="${WHITE}" stroke-width="5"/>${`<g transform="translate(160 116)"><circle r="14" fill="${WHITE}"/><path d="M-4 -7L6 0L-4 7Z" fill="#c97f3e"/></g>`}
      ${tag(54, 22, '1930ねん', null, null, 14)}${tag(62, 46, 'はしと いっしょに')}
      ${tag(236, 22, '2006ねん', null, null, 14)}${tag(241, 46, 'ぞうへいきょくの そばへ', null, null, 11.5)}
      ${tag(72, 224, 'きんじさの ひょう', 121, 156)}`);
  }

  // ---------- いろいろな ひどけい ----------
  add('shd-types', '320 226', 'ひどけいの かたち。すいへいしき、せきどうかんしき、にんげん ひどけい', `
    ${sky('shd-types', 226)}${cloud(34, 48, 0.7)}${sun(294, 34, 12)}${tree(108, 104, 1)}${tree(214, 104, 1.1, '#6fae8c')}${tree(14, 106, 1.1)}${grass(106, 226)}
    ${shadow(54, 172, 48, 7)}${plate(54, 156, 44, 0.3, 9)}${L('M18 154l7 0M22 162l6 -2M34 167l4 -3M50 169l1 -4M22 147l6 1M34 143l4 2', '#8a8478', 2)}${P('M80 156L26 160L32 164Z', SH, 'opacity=".4"')}${P('M80 156H28V120Z', '#c98f4a')}${P('M68 153H33V129Z', '#dba862')}${L('M80 156L28 120', WOOD, 4)}
    ${shadow(162, 176, 34, 6)}${P('M152 152h20l6 22h-32z', '#c4c0b4')}${P('M164 152h8l6 22h-12z', '#a9a69b')}
    <g transform="translate(162 122) rotate(35)"><path d="M0 -34A11 34 0 0 1 0 34" fill="none" stroke="#8a7a52" stroke-width="9"/><path d="M-46 0H46" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M0 -34A11 34 0 0 0 0 34" fill="none" stroke="#cdb274" stroke-width="9"/>${L('M-8 -26l-6 -2M-11 -14l-7 -1M-12 0h-7M-11 14l-7 1M-8 26l-6 2', '#7a6a42', 1.6)}</g>
    ${`<ellipse cx="268" cy="158" rx="47" ry="21" fill="#dccba6"/><ellipse cx="268" cy="158" rx="41" ry="17" fill="none" stroke="${WHITE}" stroke-width="2"/>`}${[190, 162, 134, 106, 78, 50, 22, -10].map(a => `<ellipse cx="${f(268 + 41 * Math.cos(a * R))}" cy="${f(158 + 17 * Math.sin(a * R))}" rx="4.500" ry="2.600" fill="${RED}"/>`).join('')}${P('M266 156L232 168Q226 166 228 163L264 152Z', SH, 'opacity=".45"')}${person(268, 157, 1.15, { top: '#e5b844', bottom: '#4f6f8c' })}
    ${tag(140, 24, 'いろいろな ひどけい', null, null, 14)}
    ${tag(54, 200, 'すいへいしき', null, null, 12.5)}${tag(161, 200, 'せきどうかんしき', null, null, 12)}${tag(268, 200, 'にんげん', null, null, 12.5)}`);

  // ---------- フランスの てつどう ----------
  add('shd-railway', '320 236', 'フランスの てつどうは 19せいきの おわりまで、ひどけいで とけいを あわせて いた', `
    ${sky('shd-railway', 236)}${sun(30, 32, 13)}${P('M0 126Q80 108 170 122V180H0Z', '#a5cf90')}${tree(20, 130, 1)}
    ${`<circle cx="150" cy="46" r="13" fill="${WHITE}" opacity=".8"/><circle cx="170" cy="36" r="16" fill="${WHITE}" opacity=".7"/><circle cx="134" cy="60" r="8" fill="${WHITE}" opacity=".9"/>`}
    <path d="M0 176H320V186H0Z" fill="#8a7a69"/>${L('M0 176H200', '#c3ced3', 3)}
    <rect x="122" y="72" width="14" height="26" fill="#3a4a52"/><rect x="118" y="68" width="22" height="7" rx="2" fill="#55686f"/><rect x="114" y="96" width="86" height="38" rx="14" fill="#4f7a64"/><rect x="116" y="100" width="82" height="9" rx="4" fill="#7aa58d"/><path d="M152 96a10 10 0 0 1 20 0z" fill="#e5b844"/><rect x="180" y="74" width="60" height="66" fill="#3f6553"/><rect x="108" y="134" width="132" height="10" fill="${RED}"/>${[128, 158, 188].map(x => `<circle cx="${x}" cy="158" r="17" fill="#3a4a52"/><circle cx="${x}" cy="158" r="12" fill="#b9563f"/><circle cx="${x}" cy="158" r="4" fill="#e5b844"/>`).join('')}${L('M128 160H188', '#c3ced3', 4)}
    <path d="M214 56H320V186H214Z" fill="#ead9bd"/><path d="M206 48H320V60H200Z" fill="#6d8794"/><rect x="286" y="118" width="26" height="66" fill="#7b5c40"/><path d="M286 118a13 13 0 0 1 26 0z" fill="#a9cbd6"/>
    ${P('M0 184H320V236H0Z', '#d3c2a4')}${P('M0 184H320V190H0Z', '#efe6d2')}
    ${shadow(60, 202, 26, 4)}${P('M46 146h28l4 56H42z', '#d6d0c2')}${P('M64 146h10l4 56H66z', '#b5afa1')}${plate(60, 140, 34, 0.26, 7)}${P('M80 140L38 143L44 147Z', SH, 'opacity=".4"')}${P('M80 139H38V110Z', '#c98f4a')}${L('M80 139L38 110', WOOD, 4)}
    ${clock(246, 100, 29, 12, 0)}
    ${person(236, 208, 1.05, { top: '#3f5a78', bottom: '#3f5a78', hair: '#3a4a52' })}<path d="M225 170h22l-2 -8h-18z" fill="#3f5a78"/><path d="M225 170h22v3h-22z" fill="#e5b844"/>
    ${arrow(212, 112, 78, 88, OR, 9)}
    ${tag(196, 22, '19せいきの おわりまで', null, null, 13)}${tag(60, 220, 'ひどけい', null, null, 13)}${tag(164, 220, 'てつどうの とけい', 236, 122, 12.5)}`);

  // ---------- みぎまわり ----------
  add('shd-clockwise', '320 226', 'きたはんきゅうの ひどけいの かげは みぎまわりに うごく。とけいの はりも みぎまわり', `
    ${bg(226, '#f3e6d6')}<rect width="160" height="226" fill="#9ccb88"/>${P('M0 150Q60 120 160 150V226H0Z', '#8cbf78')}${L('M12 26l3 -8M18 26l5 -7M136 196l3 -8M142 196l5 -7', '#6fa865', 2)}<rect x="160" y="196" width="160" height="30" fill="#d8bd97"/><rect x="160" y="192" width="160" height="5" fill="${WHITE}"/>
    ${face(80, 118, 62)}
    ${[-60, -15, 30].map((a, i) => ray(80, 118, 42, a, SH, 6, `opacity="${[0.65, 0.3, 0.16][i]}"`)).join('')}
    <path d="M76 124L80 92L84 124Z" fill="${WOOD}"/><path d="M76 124L80 92V124Z" fill="${WOOD2}"/>
    <circle cx="243" cy="122" r="58" fill="#2a2924" opacity=".14"/>${clock(240, 118, 58, 3, 0)}
    <path d="M160 0V226" stroke="${WHITE}" stroke-width="5"/>
    ${turn(80, 118, 72, -50, 44)}${turn(240, 118, 68, -50, 44)}
    ${tag(80, 206, 'ひどけいの かげ', 52, 102, 13)}${tag(240, 208, 'とけいの はり', 262, 118, 13)}`);

  // ---------- かくどを みる ----------
  {
    const X = 188, Y = 142, a = 35;
    add('shd-look-angle', '320 230', 'こうえんの ひどけいの ぼうが、きたへ むかって ななめに あがって いるか、かくどを みる', `
      ${sky('shd-look-angle', 230)}${sun(288, 34, 13)}${cloud(40, 42, 0.8)}${tree(26, 132, 1.3)}${tree(230, 128, 0.9, '#6fae8c')}${grass(130, 230)}
      ${L('M268 132V84M306 132V84', '#c9634e', 4)}${L('M264 84H310', RED, 5)}${L('M280 86V118M294 86V118', '#8a8478', 1.8)}<rect x="276" y="117" width="22" height="4" rx="1" fill="#e5b844"/>
      ${shadow(142, 194, 66, 8)}${P('M108 150h68l8 44H100z', '#d6d0c2')}${P('M150 150h26l8 44h-32z', '#b5afa1')}${plate(142, 142, 72, 0.22, 10)}${P(`M${X} ${Y}L88 146L96 151Z`, SH, 'opacity=".4"')}
      ${P(`M${X} ${Y}H${X - 48}A48 48 0 0 1 ${f(X - 48 * Math.cos(a * R))} ${f(Y - 48 * Math.sin(a * R))}Z`, RED, 'opacity=".8"')}${rod(X, Y, a, 118, 8)}
      ${shadow(254, 206, 24, 4)}${person(254, 206, 1.9, { top: '#6a98bd', bottom: '#5a5f70', arm: '<path d="M-6 -21.500L-15 -22.500M6 -21.500L8.600 -13.500" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="-17" cy="-22.800" r="1.900" fill="#f3cfae"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/>' })}
      ${tag(200, 58, 'たいようは みない', null, null, 13)}${tag(110, 212, 'かくどは いどくらい？', 148, 131, 13)}`);
  }

  // ---------- くらべる ----------
  add('shd-look-compare', '320 234', 'ひどけいの かげの じこくと、じぶんの とけいを くらべる。なんぷん ずれるか よそうする', `
    ${bg(234, '#9ccb88')}${P('M0 160Q80 130 170 164T320 150V234H0Z', '#8cbf78')}${L('M12 46l3 -8M18 46l5 -7M160 214l3 -8M166 214l5 -7M300 50l3 -8M306 50l5 -7', '#6fa865', 2)}
    ${face(84, 118, 66)}${ray(84, 118, 46, 0, SH, 7, 'opacity=".6"')}<path d="M79 126L84 94L89 126Z" fill="${WOOD}"/><path d="M79 126L84 94V126Z" fill="${WOOD2}"/>
    ${P('M320 88H198Q172 84 166 100Q160 118 166 136Q172 152 198 148H320Z', '#2a2924', 'opacity=".14" transform="translate(3 7)"')}${P('M320 88H198Q172 82 166 98Q160 118 166 138Q174 154 198 148H320Z', '#f3cfae')}${P('M320 134H190Q174 136 164 130Q166 154 198 148H320Z', '#e8b993')}${P('M288 80H320V156H288Q294 118 288 80Z', '#6a98bd')}${P('M291 130H320V156H288Z', '#507a9f')}
    <path d="M214 86H252V150H214Z" fill="#c9634e"/><path d="M214 138H252V150H214Z" fill="#a94f3d"/>${clock(233, 118, 40, 12, 10)}<rect x="272" y="114" width="6" height="8" rx="2" fill="#5f7482"/>
    ${tag(160, 26, 'ずれを よそう', null, null, 14)}${tag(84, 206, 'かげ：12じ', null, null, 13)}${tag(234, 206, 'とけい：12じ10ぷん？', null, null, 11.5)}`);

  // ---------- いちばん ふるい とけい ----------
  add('shh-stake', '320 230', 'いちばん ふるい とけいは、じめんに まっすぐ たてた ぼう。かげの さきに いしの めじるしを おいた', `
    ${sky('shh-stake', 230, DS, DE)}${sun(44, 38, 16)}${P('M196 116h34v-12h30v-14h34v14h26v30H196z', '#d2ad78')}${P('M250 104h10v28h-10zM284 90h10v42h-10z', '#b99360')}<path d="M206 132v-8a5 5 0 0 1 10 0v8zM270 132v-14a5 5 0 0 1 10 0v14z" fill="#8a6644"/>${palm(26, 138, 1.4)}${palm(184, 128, 0.9)}${sand(130, 230)}
    ${P('M134 150L248 176L252 169L139 147Z', SH, 'opacity=".45"')}
    ${stone(58, 172)}${stone(104, 188)}${stone(160, 192)}${stone(212, 186)}${stone(258, 172)}
    ${stick(136, 151, 82, 9)}<ellipse cx="136" cy="151" rx="10" ry="3.500" fill="#c9a86c"/>
    ${shadow(290, 183, 18, 3)}${robe(288, 183, 1.45, '#f1ead9', { arm: '<path d="M-6 -21.500L-13 -13M6 -21.500L8.600 -13.500" stroke="#f1ead9" stroke-width="3.600" stroke-linecap="round"/><circle cx="-14.200" cy="-11.500" r="1.800" fill="#e0ae84"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#e0ae84"/>', skin: '#e0ae84' })}
    ${tag(158, 48, 'まっすぐな ぼう', 137, 80, 13)}${tag(216, 142, 'かげ', 192, 162, 13)}
    ${tag(160, 214, 'いしの めじるしで じこくを よむ', null, null, 13)}`);

  // ---------- なつと ふゆ ----------
  {
    const id = 'shh-season-stick', g = 166, h = 62;
    add(id, '320 230', 'おひるの ぼうの かげは、なつは みじかく、ふゆは ながい', `
      ${bg(230, '#8fc9e0')}<rect x="122" width="198" height="230" fill="#cfdde6"/>${cloud(96, 52, 0.6)}${cloud(270, 44, 0.8, '#eef3f5')}
      ${P('M0 146Q60 134 122 142V230H0Z', '#8cbf78')}${tree(104, 148, 1.1)}<ellipse cx="60" cy="170" rx="54" ry="13" fill="#e3cfa4"/>
      ${P('M122 144Q220 132 320 142V230H122Z', '#eef4f6')}${P('M122 178Q220 168 320 176V230H122Z', '#dbe6ec')}${L('M294 142V112M294 128l-10 -10M294 122l9 -9M294 134l8 -5', '#8a6449', 3)}
      ${P(`M59 ${g}L73 ${g + 6}L77 ${g + 2}L65 ${g - 2}Z`, SH, 'opacity=".55"')}${P(`M196 ${g}L298 ${g + 7}L300 ${g + 1}L200 ${g - 3}Z`, SH, 'opacity=".5"')}
      ${L(`M47 38L75 ${g + 2}`, '#e5a53c', 2, dash)}${L(`M140 71L298 ${g + 3}`, '#e5a53c', 2, dash)}
      ${sun(47, 38, 13)}${sun(143, 73, 11)}
      ${stick(62, g, h, 7)}${stick(198, g, h, 7)}
      ${L(`M62 184H75M62 180v8M75 180v8`, RED, 2.5)}${L('M198 184H299M198 180v8M299 180v8', RED, 2.5)}
      <path d="M121 0V230" stroke="${WHITE}" stroke-width="5"/>
      ${T(60, 206, 'なつ（げし）', 13)}${T(60, 223, 'みじかい', 13, '#a8452f', 'middle', 700)}${T(222, 206, 'ふゆ（とうじ）', 13)}${T(222, 223, 'ながい', 13, '#a8452f', 'middle', 700)}`);
  }

  // ---------- ターレスの ほんは ない ----------
  {
    const id = 'shh-thales-unknown';
    const col = x => `<path d="M${x} 48h18v130h-18z" fill="#e6dcc6"/><path d="M${x + 11} 48h7v130h-7z" fill="#cbbd9f"/><path d="M${x - 4} 40h26v9h-26zM${x - 4} 176h26v10h-26z" fill="#d8ccb2"/>`;
    add(id, '320 238', 'ターレスの かいた ものは のこって いない。はなしは なんびゃくねんも あとの ひとが かいた', `
      ${bg(238, '#d5cdbb')}<rect x="160" width="160" height="238" fill="#ecdcc0"/>${P('M0 184H160V238H0Z', '#b0a48c')}${P('M160 184H320V238H160Z', '#c9a27c')}
      ${col(6)}${col(130)}
      <rect x="34" y="66" width="88" height="112" rx="3" fill="#a08a6c"/><rect x="40" y="72" width="76" height="46" fill="#7f6b52"/><rect x="40" y="124" width="76" height="48" fill="#7f6b52"/>${P('M40 112h76v6H40zM40 166h76v6H40z', '#b7a07f')}
      <path d="M56 86H100V108H56Z" fill="${WHITE}" opacity=".14"/><path d="M56 86H100V108H56ZM52 82v30M104 82v30" fill="none" stroke="${WHITE}" stroke-width="2.200" stroke-dasharray="4 4"/>${L('M42 74Q52 80 56 74M42 74Q44 86 42 92M42 74L52 88', '#cfc6b4', 1)}
      ${robe(222, 198, 2.1, '#c98f6a', { hair: '#8b8378', legs: false })}
      ${P('M176 158H314V168H176Z', '#a5764a')}${P('M176 158H314V161H176Z', '#c99a66')}${P('M182 168h10v32h-10zM298 168h10v32h-10z', '#8a5c38')}
      ${P('M208 146H280L288 158H200Z', '#fbf1d9')}<path d="M206 144h7l-8 16h-8zM277 144h7l10 16h-8z" fill="#d9b67c"/>${L('M218 149h32M216 153h26', '#8a7a69', 1.4)}${L('M243 150L256 130', '#5f7482', 3)}${P('M243 150l1 -5 3 2z', INK)}<circle cx="247" cy="142" r="4.500" fill="#f3cfae"/>${L('M236 156L247 144', '#c98f6a', 0)}
      <path d="M296 158h12v-9h-12z" fill="#5f7482"/>
      <path d="M160 0V238" stroke="${WHITE}" stroke-width="5"/><circle cx="160" cy="112" r="15" fill="${WHITE}"/><path d="M155 104L167 112L155 120Z" fill="#c97f3e"/>
      ${tag(214, 24, 'なんびゃくねんも あと', null, null, 13)}
      ${T(80, 206, 'ターレスの ほん', 13)}${T(80, 225, 'のこって いない', 13, '#9a3f2b', 'middle', 700)}${T(240, 214, 'あとの ひとが', 13)}${T(240, 231, 'かいた はなし', 13)}`);
  }

  // ---------- かげ ＝ せ ----------
  {
    const id = 'shh-thales-equal', g = 164;
    add(id, '320 238', 'ひとの かげが せと おなじ ながさに なる とき、ピラミッドの かげの ながさも ピラミッドの たかさと おなじ', `
      ${sky(id, 238, DS, DE)}${cloud(40, 36, 0.8)}${palm(306, 152, 1)}${sand(150, 238)}
      ${pyr(134, g, 96, 75, 1)}${P(`M59 ${g}H209L38 ${g + 9}Z`, SH, 'opacity=".42"')}
      ${P(`M250 ${g + 1}L214 ${g + 9}Q208 ${g + 10} 208 ${g + 6}Q212 ${g + 2} 256 ${g - 1}Z`, SH, 'opacity=".45"')}
      ${L(`M184 18L38 ${g}`, '#e5a53c', 2, dash)}${L(`M320 52L208 ${g}`, '#e5a53c', 2, dash)}${sun(184, 18, 12)}
      ${robe(253, g + 1, 1.13)}
      ${L(`M134 ${g}V68M129 68h10`, RED, 3)}${L('M38 184H134M38 179v10M134 179v10', RED, 3)}
      ${L(`M276 ${g}V119M271 119h10M271 ${g}h10`, '#4f7fa8', 3)}${L('M208 184H253M208 179v10M253 179v10', '#4f7fa8', 3)}
      ${tag(176, 132, 'たかさ', 134, 118, 13)}${tag(78, 198, 'かげ', null, null, 13)}${tag(238, 202, 'かげ ＝ せ', null, null, 13)}
      ${T(160, 229, 'だから かげ ＝ たかさ', 14, '', 'middle', 700)}`);
  }

  // ---------- さんかくの ひ ----------
  {
    const id = 'shh-thales-ratio', g = 160;
    add(id, '320 236', 'ピラミッドの かげの さきに ぼうを たてる。おおきい さんかくと ちいさい さんかくは かたちが おなじ', `
      ${sky(id, 238, DS, DE)}${cloud(270, 40, 0.8)}${sand(146, 236)}${sun(24, 48, 13)}
      ${pyr(84, g, 80, 62, -1)}${P(`M22 ${g}H146L222 ${g + 7}Z`, SH, 'opacity=".4"')}${P(`M222 ${g}L282 ${g + 5}L282 ${g + 1}L225 ${g - 2}Z`, SH, 'opacity=".45"')}
      ${P(`M84 ${g}V80L224 ${g}Z`, RED, 'opacity=".28"')}${P(`M224 ${g}V126L283 ${g}Z`, RED, 'opacity=".4"')}
      ${L(`M40 55L224 ${g}M178 100L283 ${g}`, '#e5a53c', 2.4, dash)}
      ${stick(224, g + 1, 35, 6)}${robe(302, 180, 1, '#f1ead9')}
      ${L('M84 178H221M84 173v10M221 173v10', RED, 2.8)}${L('M227 178H283M227 173v10M283 173v10', RED, 2.8)}
      ${tag(146, 196, 'ピラミッドの かげ', null, null, 12)}${tag(262, 196, 'ぼうの かげ')}
      ${T(160, 226, 'たかさの ひ ＝ かげの ながさの ひ', 13.5, '', 'middle', 700)}`);
  }

  // ---------- ふたつの つたえかた ----------
  {
    const id = 'shh-thales-table', g = 146;
    add(id, '320 226', 'つたえかたは ふたつ。ヒエロニュモスは かげと せが おなじ とき、プルタルコスは ぼうとの ひ', `
      ${sky(id, 226, DS, DE)}<rect x="160" width="160" height="226" fill="#f0c9a0" opacity=".35"/>${sand(136, 226)}${sun(96, 52, 10)}${sun(178, 79, 10)}${L(`M88 60L2 ${g}M150 ${g - 47}L97 ${g + 6}M187 85L206 98`, '#e5a53c', 2, dash)}
      ${pyr(62, g, 60, 46, 1)}${P(`M16 ${g}H108L2 ${g + 7}Z`, SH, 'opacity=".4"')}${P(`M134 ${g + 6}L100 ${g + 14}Q94 ${g + 13} 97 ${g + 9}L138 ${g + 4}Z`, SH, 'opacity=".45"')}${robe(136, g + 7, 1)}
      ${L(`M136 ${g + 20}H96M96 ${g + 16}v8M136 ${g + 16}v8M151 ${g + 7}V${g - 34}M147 ${g + 7}h8M147 ${g - 34}h8`, '#4f7fa8', 2.4)}
      ${pyr(206, g, 48, 37, -1)}${P(`M169 ${g}H243L278 ${g + 5}Z`, SH, 'opacity=".4"')}${P(`M206 ${g}V${g - 48}L278 ${g}Z`, RED, 'opacity=".28"')}${P(`M278 ${g}V${g - 20}L308 ${g}Z`, RED, 'opacity=".45"')}${L(`M206 ${g - 48}L278 ${g}M278 ${g - 20}L308 ${g}`, '#e5a53c', 2, dash)}${stick(278, g + 1, 21, 5)}
      ${L(`M206 ${g + 16}H275M206 ${g + 12}v8M275 ${g + 12}v8M281 ${g + 16}H308M281 ${g + 12}v8M308 ${g + 12}v8`, RED, 2.4)}
      <path d="M160 0V226" stroke="${WHITE}" stroke-width="5"/>
      ${tag(78, 24, 'ヒエロニュモス', null, null, 13)}${tag(242, 24, 'プルタルコス', null, null, 13)}
      ${tag(50, 186, 'かげ＝せ', 112, 166, 12.5)}${tag(240, 186, 'ひで はかる', null, null, 12.5)}
      ${T(78, 216, 'じこくを まつ', 13, '', 'middle', 700)}${T(240, 216, 'いつでも はかれる', 13, '', 'middle', 700)}`);
  }

  // ---------- ぼっけい ----------
  {
    const id = 'shh-mohist-book', marks = ['m-3 0h7m-3.500 -3v6', 'm-3 -2h7m-7 3.500h7m-3.500 -5v7', 'm-3 -3h6v6h-6z', 'm0 -3l-3 6m3 -4l3 4'];
    const col = (o, w, c) => P([...Array(6)].map((_, i) => `M${f(82 + (i * 2 + o) * 13.2 + (w === 3 ? 9 : 0))} 112h${w}v70h-${w}z`).join(''), c);
    let ink = ''; for (let i = 3; i < 12; i++) for (let j = 0; j < 3; j++) ink += `M${f(87 + i * 13.2)} ${134 + j * 13}` + marks[(i * 3 + j * 5 + (i * j) % 3) % 4];
    const slips = col(0, 12, '#ead3a0') + col(1, 12, '#e2c68c') + col(0, 3, '#c9a868') + col(1, 3, '#c9a868') + L(ink, INK, 1.4);
    const man = (x, c, k) => robe(x, 124, 1.75, c, { legs: false, ...k }) + `<g transform="translate(${x} 124) scale(1.75)"><circle cy="-42" r="3.600" fill="#3f3a36"/><path d="M-4 -23.500L0 -17L4 -23.500" stroke="#f1ead9" stroke-width="1.800" fill="none"/></g>`;
    add(id, '320 240', 'ちゅうごくの せんごく じだいに、ぼっかの ひとたちが ぼっけいを かいた', `
      ${bg(240, '#e6d6ba')}${P('M0 0H14V120H0ZM306 0H320V120H306Z', '#9c5f45')}<rect x="34" y="34" width="46" height="56" fill="#dcebee"/><rect x="240" y="34" width="46" height="56" fill="#dcebee"/>${L('M34 34h46v56h-46zM49 34v56M65 34v56M34 53h46M34 72h46M240 34h46v56h-46zM255 34v56M271 34v56M240 53h46M240 72h46', '#9c7a56', 3)}
      ${man(104, '#6f8a86', {})}${man(160, '#8a7a69', { hair: '#3f3a36' })}${man(216, '#5f7482', {})}
      ${P('M0 104H320V194H0Z', '#a5714a')}${P('M0 104H320V108H0Z', '#c08a5e')}${P('M0 190H320V240H0Z', '#7f5236')}
      <path d="M78 116H242V188H78Z" fill="#2a2924" opacity=".18"/>${slips}${L('M82 124H240M82 170H240', '#8a4a38', 2)}
      <ellipse cx="82" cy="147" rx="7" ry="36" fill="#c9a868"/><ellipse cx="80" cy="147" rx="4" ry="33" fill="#ead3a0"/>
      <rect x="262" y="144" width="40" height="30" rx="4" fill="#4f565b"/><ellipse cx="282" cy="160" rx="13" ry="8" fill="#2f3336"/>${L('M296 118L262 134', '#c98f4a', 4)}${P('M264 130L252 139L266 137Z', INK)}
      ${L('M20 134H54M20 146H54M20 158H54', '#e2c68c', 8)}${L('M28 129V164M46 129V164', '#8a4a38', 2)}
      ${tag(160, 18, 'ぼっけい（ぼっかの ほん）', 0, 0, 14).replace(/<path[^>]*>|<circle[^>]*>/g, '')}
      ${T(160, 210, 'ちゅうごく・せんごく じだい', 13, WHITE)}${T(160, 230, 'なまえの わからない ひとたちが かいた', 13, WHITE)}`);
  }
})();
