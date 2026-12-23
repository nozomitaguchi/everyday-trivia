// 場面の図：おうちのなか その153（あみものの わ・タオルの わ・みずを すう）
(() => {
  const { INK, WHITE, T, tag, arrow, next, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const SK = '#f3cfae', SD = '#e0b088', N = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const f1 = v => +v.toFixed(1);
  const B = (x, y, s, z = 14, c = '', a = 'middle') => T(x, y, s, z, c, a, 700);
  const S = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const G = (x, y, s, r, h) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${h}</g>`;
  const OR = '#e09d62', RD = '#c9634e';
  const cross = (x, y, r = 8, w = 4.5) => S(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, WHITE, w + 3.5) + S(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, RD, w);
  const table = (h, c = '#d9b98f', d = '#c9a67a') => bg(h, c) + S(`M0 ${h * 0.27}H320M0 ${h * 0.56}H320M0 ${h * 0.84}H320M90 0V${h * 0.27}M230 ${h * 0.27}V${h * 0.56}M60 ${h * 0.56}V${h * 0.84}`, d, 2);
  const tiles = (h, c = '#c8dde3') => S(`M0 46H320M0 94H320M0 142H320M0 190H320M40 0V${h}M96 0V${h}M152 0V${h}M208 0V${h}M264 0V${h}`, c, 2);
  const lens = (id, x, y, r, back, inner) => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x + 2}" cy="${y + 3}" r="${r + 4}" fill="#2a2924" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="${WHITE}"/><g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${back}"/>${inner}</g>`;
  const patch = (id, x, y, w, h, back, inner) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/></clipPath><rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="5" fill="#2a2924" opacity=".15"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${back}"/>${inner}</g>`;
  const RED = ['#d47060', '#f0b0a2', '#a84c39'], DRED = ['#b9584a', '#d98a7c', '#8f3f30'], YEL = ['#eec45a', '#fbe6a6', '#b98a2c'], BLU = ['#6a98bd', '#b3d0e4', '#43708f'];

  // あみめ。rows[r] = [{ c:[列], k:いろ, t:'k' おもて | 'p' うら | 'w' たてあみ }]。うえの だんの あしが したの だんの あたまの てまえ（うらの めは その ぎゃく）
  const mesh = (id, x, y, W, H, w, rows) => {
    const a = W / 38, b = H / 36, defs = {}, cx = i => (i + 0.5) * W, hd = q => `C${f1(q - 10 * a)} ${f1(-26 * b)} ${f1(q - 17 * a)} ${f1(-30 * b)} ${f1(q - 17 * a)} ${f1(-43 * b)}C${f1(q - 17 * a)} ${f1(-64 * b)} ${f1(q + 17 * a)} ${f1(-64 * b)} ${f1(q + 17 * a)} ${f1(-43 * b)}C${f1(q + 17 * a)} ${f1(-30 * b)} ${f1(q + 10 * a)} ${f1(-26 * b)} ${f1(q + 8 * a)} ${f1(-14 * b)}`;
    const loop = (q, t) => t === 'w' ? `M${f1(q - 7 * a)} 0L${f1(q - 8 * a)} ${f1(-14 * b)}${hd(q)}L${f1(q + 7 * a)} 0` : `M${f1(q - 19 * a)} 0Q${f1(q - 5 * a)} ${f1(2 * b)} ${f1(q - 8 * a)} ${f1(-14 * b)}${hd(q)}Q${f1(q + 5 * a)} ${f1(2 * b)} ${f1(q + 19 * a)} 0`;
    const over = (q, t) => [-1, 1].map(k => t === 'p' ? `M${f1(q + k * 19 * a)} 0Q${f1(q + k * 12 * a)} ${f1(b)} ${f1(q + k * 9.2 * a)} ${f1(-2.5 * b)}` : `M${f1(q + k * 6 * a)} ${f1(-7 * b)}C${f1(q + k * 8 * a)} ${f1(-18 * b)} ${f1(q + k * 10 * a)} ${f1(-25 * b)} ${f1(q + k * 13 * a)} ${f1(-29 * b)}`).join('');
    const ref = (g, o) => { const key = (o ? 'o' : 'l') + g.t + g.c.join(''); defs[key] = defs[key] || `<path id="${id}-${key}" d="${g.c.map(i => (o ? over : loop)(cx(i), g.t)).join('')}"/>`; return key; };
    const line = (g, o, yy) => [[g.k[2], w * 1.3, 0], [g.k[0], w, 0], [g.k[1], w * 0.24, -w * 0.18]].map(([k, sw, d]) => `<use href="#${id}-${ref(g, o)}" x="${f1(x + d)}" y="${f1(yy + d)}" stroke="${k}" stroke-width="${f1(sw)}"/>`).join('');
    let o = '';
    rows.forEach((gs, r) => { o += gs.map(g => line(g, 0, y + r * H)).join(''); if (r) o += rows[r - 1].map(g => line(g, 1, y + (r - 1) * H)).join(''); });
    return `<defs>${Object.values(defs).join('')}</defs><g fill="none">${o}</g>`;
  };
  const seq = (n, s = 0, d = 1) => [...Array(n)].map((_, i) => s + i * d);
  const plain = (n, nr, k) => [...Array(nr)].map(() => [{ c: seq(n), k, t: 'k' }]);
  // ひらおり
  const weave = (x, y, nc, nr, s, a = ['#4f7fa8', '#7ba5c6'], b = ['#e8d9b2', '#fbf3de']) => { const g = s * 0.1, w = f1(s - 2 * g); let v = '', l = '', h = '', hl = '';
    for (let c = 0; c < nc; c++) for (let r = 0; r < nr; r++) { if ((c + r) % 2 === 0) continue; h += `M${f1(x + c * s - g)} ${f1(y + r * s + g)}h${f1(s + 2 * g)}v${w}h${-f1(s + 2 * g)}z`; hl += `M${f1(x + c * s)} ${f1(y + r * s + s * 0.3)}h${s}`; }
    for (let c = 0; c < nc; c++) { v += `M${f1(x + c * s + g)} ${y}h${w}v${nr * s}h${-w}z`; l += `M${f1(x + c * s + s * 0.32)} ${y}v${nr * s}`; }
    return P(v, a[0]) + `<path d="${l}" stroke="${a[1]}" stroke-width="${f1(s * 0.22)}"/>` + P(h, b[0]) + `<path d="${hl}" stroke="${b[1]}" stroke-width="${f1(s * 0.24)}"/>`; };
  // セーター（えりの まんなかが 原点）
  const BODY = 'M-16 0L-36 8L-72 84L-52 94L-34 52V112H34V52L52 94L72 84L36 8L16 0Q0 12 -16 0Z';
  const sweater = (x, y, s, k = RED) => G(x, y, s, 0, P(BODY, k[0]) + P('M16 0L36 8L72 84L52 94L34 52V112H14Q24 60 14 1Z', k[2], ' opacity=".45"') + P('M-72 84L-52 94L-47 84L-67 73ZM72 84L52 94L47 84L67 73ZM-34 102H34V112H-34Z', k[2], ' opacity=".55"') + S('M-68 85L-63 76M-62 88L-57 79M-56 91L-52 82M68 85L63 76M62 88L57 79M56 91L52 82' + N(9, i => `M${-29 + i * 7.25} 103V111`), k[1], 1.6) + S('M-16 0Q0 12 16 0', k[2], 5));
  const shirt = (x, y, s) => G(x, y, s, 0, P(BODY, '#8fb6d3') + P('M16 0L36 8L72 84L52 94L34 52V112H14Q24 60 14 1Z', '#6a98bd') + S('M0 10V111', '#6a98bd', 1.6) + P('M-17 -3L0 9L-10 20L-22 3ZM17 -3L0 9L10 20L22 3Z', '#dcebf3') + S('M-68 74L-48 84M68 74L48 84', '#dcebf3', 2.5) + N(4, i => `<circle cx="0" cy="${32 + i * 20}" r="2" fill="${WHITE}"/>`));

  // ---------- よこあみと たてあみ ----------
  {
    const all = seq(5), W = 38, H = 30, warp = [...Array(4)].map((_, r) => { const k = 1 + (r % 2); return [{ c: all.filter(i => i !== k), k: BLU, t: 'w' }, { c: [k], k: YEL, t: 'w' }]; });
    const X = i => 145 + (i + 0.5) * W, Y = r => 46 + r * H;
    const un = i => N(4, r => { const s = r % 2 ? -1 : 1; return `M${X(i + (r % 2)) + s * 7} ${Y(r)}L${X(i + 1 - (r % 2)) - s * 7} ${Y(r) - H}`; });
    const swim = P('M-12 0V12Q-12 24 -20 28Q-16 42 -22 56L-6 72H6L22 56Q16 42 20 28Q12 24 12 12V0H6V10Q0 18 -6 10V0Z', '#6a98bd') + P('M12 0H8Q8 40 2 72H6L22 56Q16 42 20 28Q12 24 12 12Z', '#43708f') + S('M-18 40Q0 48 18 40', '#eec45a', 4);
    add('knl-weftwarp', '320 240', 'よこあみは 1ぽんの いとで よこに わを つくり よこに よく のびる。たてあみは たくさんの たていとで たてに よく のびる', `
    ${table(240, '#dccaa4', '#cdb98f')}${P('M160 0H320V240H160Z', '#a9c4cb', ' opacity=".45"')}
    ${patch('knl-weftwarp-a', 14, 34, 132, 94, '#fbeee8', mesh('knl-weftwarp-m', 4, 46, W, H, 6.4, [0, 1, 2, 3].map(r => [{ c: seq(4), k: r === 2 ? YEL : BLU, t: 'k' }])))}
    ${patch('knl-weftwarp-b', 174, 34, 132, 94, '#eef4f4', S([0, 2, 3, 4].map(un).join(''), '#43708f', 5) + S(un(1), '#b98a2c', 6.4) + S(un(1), '#eec45a', 4.6) + mesh('knl-weftwarp-n', 145, 46, W, H, 6.4, warp))}
    ${sweater(80, 144, 0.52)}${arrow(16, 172, 270, 20, OR, 9)}${arrow(144, 172, 90, 20, OR, 9)}
    ${G(240, 137, 0.95, 0, swim)}${arrow(198, 138, 0, 21, OR, 9)}${arrow(198, 206, 180, 21, OR, 9)}${arrow(282, 138, 0, 21, OR, 9)}${arrow(282, 206, 180, 21, OR, 9)}
    ${tag(80, 18, 'よこあみ', null, null, 13)}${tag(240, 18, 'たてあみ', null, null, 13)}
    ${T(160, 229, 'よこあみは よこ、たてあみは たて', 14)}`);
  }

  // ---------- ゴムあみ ----------
  {
    const rib = (id, x, y, n, nr, W, H, w) => mesh(id, x, y, W, H, w, [...Array(nr)].map(() => [{ c: seq(Math.floor(n / 2), 1, 2), k: DRED, t: 'p' }, { c: seq(Math.ceil(n / 2), 0, 2), k: RED, t: 'k' }]));
    add('knl-rib', '320 232', 'ゴムあみは おもての めと うらの めが よこに こうごに ならぶ。りょうめん おなじ みため、はしが まるまらず、よこに おおきく のびる', `
    ${bg(232, '#b9cbb0')}${P('M0 0H320V70H0Z', '#a9bd9f')}
    ${shadow(262, 44, 34, 5)}<circle cx="262" cy="24" r="25" fill="#d47060"/>${S('M240 14Q262 4 284 18M238 26Q262 14 286 28M242 38Q262 26 282 40M252 2Q240 22 254 46M270 1Q280 22 272 46', '#f0b0a2', 2.4)}${S('M250 48Q200 58 176 40', '#d47060', 4)}
    ${patch('knl-rib-a', 40, 60, 240, 126, '#8f3f30', N(3, i => `<rect x="${80 + i * 80}" y="60" width="40" height="126" fill="#6f3024"/>`) + rib('knl-rib-m', 40, 66, 6, 6, 40, 26, 7.4))}
    ${arrow(8, 123, 270, 20, OR, 10)}${arrow(312, 123, 90, 20, OR, 10)}
    ${tag(52, 26, 'おもて', 60, 78, 13)}${tag(116, 26, 'うら', 100, 76, 13)}
    ${T(160, 214, 'おもてと うらが こうご', 14.5)}`);

    // ---------- そでぐちと むね ----------
    add('knl-cuff', '320 252', 'セーターの そでぐちと むねの ところで、あみめの ならびかたを くらべる。たてすじが ならんで いたら ゴムあみかも しれない', `
    ${table(252, '#cfdcc6', '#bdcdb3')}
    ${G(5, 6, 1, 0, P('M118 -8L78 14L34 150L76 164L112 84V200H222V84L258 164L300 150L256 14L216 -8Q168 20 118 -8Z', '#2a2924', ' opacity=".13"'))}
    ${P('M118 -8L78 14L34 150L76 164L112 84V200H222V84L258 164L300 150L256 14L216 -8Q168 20 118 -8Z', '#d47060')}${P('M216 -8L256 14L300 150L258 164L222 84V200H190Q206 90 190 4Z', '#bb5a49')}${P('M78 14L118 -8L110 14L62 128L40 130Z', '#e08a7a', ' opacity=".6"')}
    ${P('M34 150L76 164L85 142L41 128ZM300 150L258 164L249 142L293 128ZM112 184H222V200H112Z', '#a84c39')}${S('M41 151L48 131M49 153L56 134M57 156L64 137M65 159L72 140M293 151L286 131M285 153L278 134M277 156L270 137M269 159L262 140' + N(13, i => `M${118 + i * 8} 186V198`), '#e59b8d', 2.4)}${S('M118 -8Q168 20 216 -8', '#a84c39', 9)}
    ${P('M60 146L20 92L86 80ZM166 60L128 128L212 124Z', WHITE, ' opacity=".5"')}
    ${lens('knl-cuff-a', 52, 82, 42, '#8f3f30', rib('knl-cuff-m', 8, 58, 4, 5, 22, 20, 4.8))}
    ${lens('knl-cuff-b', 170, 130, 46, '#8f3f30', mesh('knl-cuff-n', 110, 104, 24, 20, 5, plain(5, 5, RED)))}
    <circle cx="60" cy="146" r="4" fill="${WHITE}"/><circle cx="166" cy="60" r="4" fill="${WHITE}"/>
    ${tag(52, 24, 'そでぐち', null, null, 13)}${tag(170, 40, 'むね', null, null, 13)}${tag(266, 82, 'おなじ？', null, null, 14)}
    ${P('M0 214H320V252H0Z', '#bdcdb3')}${T(160, 239, 'あみめを くらべよう', 14.5)}`);
  }

  // ---------- おりものの シャツ ----------
  add('knl-woven', '320 240', 'ひらおりは たていとと よこいとが ちょっかくに くまれ、たて・よこには のびにくく、ななめ（バイアス）だけ すこし のびる', `
    ${room(240, 204, '#efe0c8', '#cfae84')}${S('M10 20H132', '#8a6449', 6)}${S('M66 21V34', '#8d9ca4', 3)}
    ${G(4, 5, 1, 0, G(66, 36, 0.84, 0, P(BODY, '#2a2924', ' opacity=".12"')))}${shirt(66, 36, 0.84)}
    ${P('M78 92L176 42L176 164Z', WHITE, ' opacity=".6"')}
    ${lens('knl-woven-l', 206, 104, 58, '#3f6789', weave(146, 44, 8, 8, 15))}
    ${arrow(279, 104, 90, 9, '#8d969a', 7)}${arrow(206, 32, 0, 9, '#8d969a', 7)}
    ${cross(293, 104, 6, 4)}${cross(206, 18, 6, 4)}
    ${arrow(262, 48, 45, 26, OR, 9)}${arrow(150, 160, 225, 26, OR, 9)}
    ${tag(270, 16, 'たて・よこ', null, null, 13)}${tag(90, 182, 'ななめ すこし', null, null, 13)}
    ${T(160, 226, 'おりものは あまり のびない', 14.5)}`);

  // ---------- よわい ところ ----------
  {
    const pill = (x, y, r) => `<circle cx="${x + 1.5}" cy="${y + 2}" r="${r}" fill="#2f6b50" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="#9cc9ad"/>${S(`M${x - r} ${y - 1}l-3 -3M${x + r} ${y}l3 -2M${x} ${y + r}l1 3M${x - r * 0.4} ${y - r * 0.2}q${r * 0.5} -${r * 0.7} ${r} 0`, '#cfe6d6', 1.4)}`;
    const knitV = N(9, r => N(9, c => `M${101 + c * 13} ${68 + r * 13}l5 7l5 -7`));
    add('knl-weak', '320 244', 'あみものは かたくずれや ちぢみが おおきく、けだまや ひっかけが できやすい', `
    ${table(244, '#e2cda8', '#d3bb91')}
    ${P('M132 18L100 30L52 128L82 144L106 100Q104 150 96 190Q120 200 142 188T186 194T222 178Q214 140 212 96L230 128L256 112L220 30L188 18Q160 36 132 18Z', '#2a2924', ' opacity=".13" transform="translate(4 5)"')}
    ${P('M132 18L100 30L52 128L82 144L106 100Q104 150 96 190Q120 200 142 188T186 194T222 178Q214 140 212 96L230 128L256 112L220 30L188 18Q160 36 132 18Z', '#5f9f7f')}
    ${P('M188 18L220 30L256 112L230 128L212 96Q214 140 222 178Q208 184 196 193Q196 100 184 20Z', '#4a8a6b')}${S(knitV, '#7bb497', 2.4)}
    ${S('M132 18Q160 36 188 18', '#3d7a5c', 8)}${S('M57 127L83 141M231 123L254 109M97 181Q120 191 142 180T186 186T219 171', '#3d7a5c', 5)}
    ${S('M212 96L246 158L276 142L220 30M106 100V178H212V96', '#8a6449', 2, ' stroke-dasharray="5 5"')}
    ${S('M108 84Q120 80 128 84T150 84', '#3d7a5c', 2)}${S('M126 84C112 62 116 48 130 50C146 52 142 70 131 84', '#2f6b50', 6)}${S('M126 84C112 62 116 48 130 50C146 52 142 70 131 84', '#a9d6ba', 4)}
    ${pill(188, 108, 6)}${pill(202, 122, 5)}${pill(186, 128, 4.5)}${pill(201, 142, 5.5)}${pill(188, 150, 4)}
    ${tag(44, 44, 'ひっかけ', 121, 58, 13)}${tag(281, 66, 'けだま', 203, 121, 13)}
    ${tag(50, 178, 'かたくずれ', 100, 188, 12.5)}${tag(278, 178, 'ちぢみ', 252, 119, 12.5)}
    ${T(160, 230, 'のびる かわりに よわい ところも', 14)}`);
  }

  // ---------- きると ほどける ----------
  {
    const x0 = 28, W = 32, H = 27, y0 = 72, n = 6, xr = x0 + n * W, y = r => y0 + r * H, three = d => S(d, '#a84c39', 8.6) + S(d, '#d47060', 6.6) + S(d, '#f0b0a2', 1.6, ' transform="translate(-1 -1)"');
    const turn = (x, r, k) => `M${x} ${y(r)}C${x + 15 * k} ${y(r) + 1} ${x + 15 * k} ${y(r + 1) - 1} ${x} ${y(r + 1)}`;
    const free = `M${x0 + 3 * W} ${y0}C${x0 + 3 * W + 14} ${y0 + 2} ${x0 + 3 * W + 6} 44 ${x0 + 3 * W + 20} 40S${x0 + 3 * W + 32} 60 ${x0 + 3 * W + 46} 50S${x0 + 3 * W + 56} 26 ${x0 + 3 * W + 72} 32S${x0 + 3 * W + 86} 46 ${x0 + 3 * W + 100} 38S${x0 + 3 * W + 120} 26 ${x0 + 3 * W + 142} 32`;
    add('knl-unravel', '320 240', 'よこあみの ぬのは きると はしが まるまったり ほどけたり する。1ぽんの いとが つながって いる', `
    ${table(240, '#b9cdd6', '#a6bdc8')}
    ${P(`M${x0 + 3 * W} 78H${xr + 6}V188H${x0 - 4}V52H${x0 + 3 * W}Z`, '#8fa9b5', ' opacity=".55"')}
    ${three(turn(x0, 0, -1) + turn(xr, 1, 1) + turn(x0, 2, -1) + turn(xr, 3, 1))}
    ${mesh('knl-unravel-m', x0, y0, W, H, 6.6, [[{ c: seq(3), k: RED, t: 'k' }], ...plain(n, 4, RED)])}
    ${three(free)}
    ${P('M320 8L290 14Q282 18 284 26L320 42Z', '#5f9f7f')}<rect x="258" y="16" width="34" height="28" rx="12" fill="${SK}"/>${S('M262 24Q270 21 276 25M261 33Q270 30 276 33', SD, 2)}
    ${P('M244 104H310V170H244Z', '#d47060')}${P('M290 104H310V170H290Z', '#bb5a49')}${S(N(5, r => N(5, c => `M${248 + c * 13} ${110 + r * 12}l4 6l4 -6`)), '#e9a294', 1.8)}
    ${P('M242 164H308Q318 164 318 175T308 186H242Z', '#a84c39')}${P('M242 164H308Q314 164 316 170H242Z', '#e59b8d')}<ellipse cx="242" cy="175" rx="8" ry="11" fill="#e59b8d"/>${S('M242 168C248 170 248 182 241 181S237 172 242 174', '#8f3f30', 1.8)}
    ${tag(204, 14, 'ほどける', 174, 51, 13)}${tag(276, 204, 'まるまる', 276, 178, 13)}
    ${T(120, 216, 'きると ほどける', 15)}`);
  }

  // ---------- あみものと おりもの ----------
  add('knit-loops-compare', '320 250', 'あみもの と おりもの。セーターの いとは わに なって おりかえし、シャツの いとは うえ・したに くぐって じゅうじに まじわる', `
    ${table(250, '#e3d0ad', '#d3bd95')}${P('M160 0H320V250H160Z', '#c9d8d4', ' opacity=".6"')}
    ${P('M0 0H92L78 44L22 40Z', '#d47060')}${P('M58 0H92L78 44L54 42Z', '#bb5a49')}${P('M22 40L78 44L74 62L18 58Z', '#a84c39')}${S('M28 43L25 57M37 43L34 57M46 44L43 58M55 45L52 59M64 45L61 59M72 46L69 60', '#e59b8d', 2.4)}
    ${P('M228 0H320L298 40L242 44Z', '#8fb6d3')}${P('M288 0H320L298 40L272 42Z', '#6a98bd')}${P('M242 44L298 40L302 58L246 62Z', '#dcebf3')}<circle cx="290" cy="50" r="3" fill="#6a98bd"/>
    ${P('M46 50L14 84H146ZM272 52L174 84H306Z', WHITE, ' opacity=".5"')}
    ${patch('knit-loops-compare-a', 14, 82, 132, 120, '#fbeee8', mesh('knit-loops-compare-m', 14, 92, 33, 29, 6.4, [0, 1, 2, 3, 4].map(r => [{ c: seq(4), k: r % 2 ? RED : BLU, t: 'k' }])))}
    ${patch('knit-loops-compare-b', 174, 82, 132, 120, '#8a6449', weave(174, 82, 8, 8, 16.5, ['#4f7fa8', '#8fb6d3'], ['#d9a86c', '#f3d3a4']))}
    ${B(80, 232, 'あみもの', 16)}${B(240, 232, 'おりもの', 16)}`);

  // ==================== タオル ====================
  const PINK = ['#e3a3ad', '#fbe0e2', '#bd7682'], WET = ['#c4788c', '#e2a9b6', '#95536a'];
  // よこから みた パイル：1ぽんの いとが ぬのに もぐっては わを つくる。わ1つ 39、したの ぬのは y=0〜13
  const loops = (n, h, k = PINK, w = 7) => { const d = `M-19.5 13${`c9.5 0 13.5 -3 12.5 -13c-7 ${f1(-h / 2)} -10 ${-h} 7 ${-h}s14 ${f1(h / 2)} 7 ${h}c-1 10 3 13 12.5 13`.repeat(n)}`; return S(d, k[2], w + 2.4) + S(d, k[0], w) + S(d, k[1], f1(w * 0.24), ` transform="translate(${f1(-w * 0.16)} ${f1(-w * 0.16)})"`); };
  // したの ぬの：よこいとの きりくち（●）と、そのうえ・したを くぐる たていと
  const base = (n, c = '#b0835a', l = '#d9b48a') => { const e = 39 * n; return S(`M-26 6.500q6.500 -13 13 0${'t13 0'.repeat(n * 3 + 1)}`, c, 3.4) + S(`M-19.5 5H${e - 19}`, l, 8.6, ' stroke-dasharray="0 13"') + S(`M-18.5 6H${e - 18}`, c, 5, ' stroke-dasharray="0 13"'); };
  const terry = (x, y, s, n, h, k, w) => G(x, y, s, 0, loops(n, h, k, w) + base(n));
  // わを きった タオル：いとの さきが そろって たつ
  const cut = (x, y, s, n, h, k = PINK, w = 7) => { const d = `M-19.5 13${N(n, i => `c9.5 0 13.5 -3 12.5 -13v${-h}m14 0v${h}c-1 10 3 13 12.5 13`)}`; return G(x, y, s, 0, S(d, k[2], w + 2.4, ' style="stroke-linecap:butt"') + S(d, k[0], w, ' style="stroke-linecap:butt"') + S(N(n, i => `M${-9.5 + i * 39} ${-h + 1}h5M${4.500 + i * 39} ${-h + 1}h5`), k[1], 3) + base(n)); };
  const folded = (x, y, w, h, k = PINK, n = 3) => N(n, i => { const Y = y + i * h; return `<rect x="${x}" y="${Y}" width="${w}" height="${h}" rx="${f1(h / 2)}" fill="${k[0]}"/>${P(`M${x + h / 2} ${f1(Y + h * 0.66)}H${x + w - 2}Q${x + w - 4} ${Y + h} ${x + w - h / 2} ${Y + h}H${x + h / 2}Q${x + 3} ${Y + h} ${x + 2} ${f1(Y + h * 0.66)}Z`, k[2], ' opacity=".6"')}${S(`M${x + h / 2} ${f1(Y + h * 0.36)}${'q3 -5 6 0'.repeat(Math.floor((w - h) / 6))}`, k[1], 1.8)}`; });
  // たれさがった タオル（ぼうに かけた）
  const hung = (x, y, w, h, k = PINK, bands = 1) => `<rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" rx="4" fill="#2a2924" opacity=".13"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${k[0]}"/>${P(`M${f1(x + w * 0.78)} ${y}H${x + w - 4}Q${x + w} ${y} ${x + w} ${y + 4}V${y + h - 4}Q${x + w} ${y + h} ${x + w - 4} ${y + h}H${f1(x + w * 0.72)}Z`, k[2], ' opacity=".45"')}${S(N(Math.floor((h - 34) / 13), i => `M${x + 6 + (i % 2) * 3} ${y + 18 + i * 13}${'q3.500 -6 7 0'.repeat(Math.floor((w - 14) / 7))}`), k[1], 1.8)}${bands ? S(`M${x + 1} ${y + h - 13}H${x + w - 1}M${x + 1} ${y + h - 7}H${x + w - 1}`, WHITE, 2.4) : ''}<rect x="${x}" y="${y - 2}" width="${w}" height="8" rx="4" fill="${k[1]}"/>`;
  const cotton = (x, y, s) => G(x, y, s, 0, S('M0 8V60', '#a8784c', 5) + P('M0 40Q-22 38 -28 22Q-10 20 0 34ZM0 50Q20 46 26 32Q8 30 0 44Z', '#5f9f7f') + S('M-15 8L-20 16M15 8L20 16M0 14V22', '#a8784c', 5) + `<circle cx="-11" cy="0" r="12" fill="#f2efe6"/><circle cx="11" cy="1" r="12" fill="#dcd8cb"/><circle cy="-10" r="12.500" fill="${WHITE}"/><circle cy="5" r="10" fill="${WHITE}"/>`);
  const nose = '<path d="M-1.500 6Q0 7.500 1.500 6" stroke="#e0b088" stroke-width="1.300" fill="none" stroke-linecap="round"/>';
  // かお。shut=め をとじる
  const face = (x, y, s, r, hair, shut, extra = '') => G(x, y, s, r, `<circle r="20" fill="${SK}"/>${extra || P('M-20.500 0C-22 -17 -12 -24 0 -24S22 -17 20.500 0C17 -9 11 -12 2 -11C-7 -11 -16 -9 -20.500 0Z', hair)}${shut ? S('M-11 2q4 3.500 8 0M3 2q4 3.500 8 0', INK, 1.6) : `<circle cx="-7" cy="2" r="2.200" fill="${INK}"/><circle cx="7" cy="2" r="2.200" fill="${INK}"/>`}<circle cx="-12.500" cy="8" r="3.400" fill="#e3aab2"/><circle cx="12.500" cy="8" r="3.400" fill="#e3aab2"/>${nose}${S('M-4.500 10Q0 14 4.500 10', INK, 1.5)}`);
  const cap = (h, y, c, s, z = 14.5) => `<rect y="${y}" width="320" height="${h - y + 2}" fill="${c}"/>${T(160, f1(y + (h - y) / 2 + z * 0.36), s, z)}`;

  // ---------- いとの わ ----------
  add('twb-loop', '320 226', 'いとが わに なって、ぬのの うえに ならんで いる', `
    ${bg(226, '#dcebee')}${tiles(180)}
    ${G(8, 118, 1.22, 0, loops(8, 52, ['#d08c99', '#e7b6bf', '#a9667a'], 7))}
    ${terry(-16, 132, 1.22, 8, 62, PINK, 8)}
    ${P('M0 156H320V226H0Z', '#d8bd97')}${P('M0 152H320V158H0Z', '#ecd6b4')}
    ${tag(74, 24, 'わ（パイル）', 79, 57, 13)}${tag(250, 176, 'したの ぬの', 222, 139, 13)}
    ${T(160, 212, 'けじゃ なくて、いとの わ', 14.5)}`);

  // ---------- わの おかげ ----------
  {
    const gust = (x, y) => S(`M${x} ${y}q9 -8 18 0t18 0t18 0t18 0`, WHITE, 3.4);
    add('twb-why', '320 226', 'わが あると、みずを すって、かぜも とおる', `
    ${bg(226, '#d3e2e6')}${tiles(180, '#bfd3da')}<rect x="160" width="160" height="226" fill="#a9cfe0"/>${sun(296, 24, 11)}${cloud(196, 26, 0.7)}
    <clipPath id="twb-why-a"><rect width="158" height="226"/></clipPath><clipPath id="twb-why-b"><rect x="162" width="158" height="226"/></clipPath>
    <g clip-path="url(#twb-why-a)">${terry(6, 136, 1, 5, 50)}${G(45, 136, 1, 0, P('M-34 14L-28 -30Q-20 -12 -13 -30L-7 -36Q0 -28 7 -36L12 -28Q19 -17 27 -28L32 -36Q39 -28 46 -36L52 -30Q59 -12 67 -30L73 14Z', '#5b9fc9') + loops(2, 50, WET) + base(2))}</g>
    ${drop(46, 40, 8)}${drop(74, 58, 8)}${drop(102, 36, 8)}
    ${arrow(130, 84, 180, 20, '#4f7fa8', 7)}${arrow(22, 84, 180, 20, '#4f7fa8', 7)}
    <g clip-path="url(#twb-why-b)">${terry(184, 136, 1, 5, 50)}${[203.5, 242.5, 281.5].map(x => S(`M${x} 54C${x - 10} 74 ${x + 7} 92 ${x} 116S${x + 5} 142 ${x} 156`, '#5d9cc4', 5.5) + S(`M${x} 54C${x - 10} 74 ${x + 7} 92 ${x} 116S${x + 5} 142 ${x} 156`, WHITE, 3.4) + P(`M${x - 6.5} 154H${x + 6.5}L${x} 165Z`, WHITE)).join('')}${gust(196, 48)}</g>
    <rect x="157" width="6" height="192" fill="${WHITE}"/>
    ${tag(78, 174, 'みずを すう', null, null, 13)}${tag(242, 180, 'かぜも とおる', null, null, 13)}
    ${cap(226, 194, '#d9a0a9', 'わの おかげ', 15)}`);
  }

  // ---------- ながい わ ----------
  {
    const snag = 'M105.5 153c9.5 0 13.5 -3 12.5 -13C110 100 128 74 144 58C154 48 168 56 160 66C146 86 124 108 132 140c-1 10 3 13 12.5 13';
    add('twb-hook', '320 232', 'ながい わは ふかふか。でも つめに ひっかかりやすい', `
    ${bg(232, '#e6ddea')}${P('M186 0H320V232H186Z', '#dcebee')}
    <clipPath id="twb-hook-a"><rect width="184" height="232"/></clipPath><clipPath id="twb-hook-b"><rect x="188" width="132" height="232"/></clipPath>
    <g clip-path="url(#twb-hook-a)">${terry(8, 140, 1, 3, 88)}${G(164, 140, 1, 0, loops(2, 88) + base(2))}</g>
    <g clip-path="url(#twb-hook-b)">${terry(208, 140, 1, 4, 30)}</g><rect x="184" width="4" height="198" fill="${WHITE}"/>${P('M200 -6L184 30Q178 44 166 50Q150 54 146 66Q152 74 164 70Q178 66 188 50L212 10Z', SK)}${P('M166 50Q150 52 143 72Q156 74 166 67Q172 60 170 52Z', '#fbe3da')}${S('M170 52Q172 60 166 67', SD, 1.4)}${S(snag, PINK[2], 9.4)}${S(snag, PINK[0], 7)}${S(snag, PINK[1], 1.7, ' transform="translate(-1 -1)"')}${G(125, 140, 1, 0, base(1))}
    ${tag(68, 22, 'ひっかかる', 139, 63, 13)}
    ${tag(78, 178, 'ながい わ', null, null, 13)}${tag(254, 178, 'みじかい わ', null, null, 13)}
    ${cap(232, 198, '#d9a0a9', 'ふかふか でも ひっかかる')}`);
  }

  // ---------- めんから タオルへ ----------
  add('twb-cotton', '320 226', 'めんの きの ふわふわから、いとに して、タオルに なる', `
    ${bg(226, '#cfe6ee')}${cloud(78, 24, 0.7)}${sun(26, 26, 11)}${P('M0 116Q60 100 116 116V226H0Z', '#a9c79a')}${P('M0 140H320V192H0Z', '#b5926a')}
    ${P('M112 0H320V140H112Z', '#efe0c8')}${P('M108 0H114V140H108Z', WHITE)}${P('M112 138H320V192H112Z', '#cfae84')}${P('M112 134H320V141H112Z', '#e6cba4')}
    ${cotton(24, 98, 0.5)}${cotton(90, 100, 0.5)}${cotton(54, 74, 1.15)}
    ${shadow(172, 140, 30, 5)}${P('M156 54H176L196 136H136Z', '#fbf4e2')}${P('M168 54H176L196 136H176Z', '#ddd0b0')}${S('M154 64L178 58M152 76L181 69M149 88L184 80M146 100L187 91M143 112L190 102M140 124L193 114', '#d3c49e', 1.8)}${P('M158 46H174V55H158Z', '#a97a45')}<rect x="132" y="132" width="68" height="7" rx="3" fill="#a97a45"/>
    ${S('M176 58Q196 34 214 54', '#e9dcb8', 2.6)}
    ${shadow(262, 140, 48, 5)}${folded(218, 78, 88, 20)}
    ${arrow(138, 84, 90, 22, OR, 9)}${arrow(214, 96, 90, 20, OR, 9)}
    ${tag(54, 172, 'めん', null, null, 13.5)}${tag(166, 164, 'いと', null, null, 13.5)}${tag(262, 164, 'タオル', null, null, 13.5)}
    ${cap(226, 192, '#cf919d', 'ほとんどの タオルは めん')}`);

  // ---------- いろいろな タオル ----------
  {
    const cell = (x, y) => `<rect x="${x + 3}" y="${y + 4}" width="138" height="66" rx="6" fill="#2a2924" opacity=".15"/>`;
    const box = (id, x, y, b, h) => cell(x, y) + `<clipPath id="twb-kinds-${id}"><rect x="${x}" y="${y}" width="138" height="66" rx="6"/></clipPath><g clip-path="url(#twb-kinds-${id})"><rect x="${x}" y="${y}" width="138" height="66" fill="${b}"/>${h}</g>`;
    const waf = N(3, r => N(6, c => { const x = 168 + c * 24 - 144 - 4, y = 122 + r * 23; return `<path d="M${x} ${y}h24l-6 6h-12z" fill="#c9a24a"/><path d="M${x} ${y}v23l6 -6v-11z" fill="#d9b45c"/><path d="M${x + 24} ${y}v23l-6 -6v-11z" fill="#efd184"/><path d="M${x} ${y + 23}h24l-6 -6h-12z" fill="#fae7b0"/>`; }));
    const gz = S(N(12, i => `M${172 + i * 12} 116q3 18 0 36t0 36`), '#a9cbb4', 3) + S(N(6, i => `M164 ${126 + i * 12}q18 3 36 0t36 0t36 0t36 0`), '#cfe6d6', 3) + S(N(6, r => N(12, c => (r + c) % 2 ? `M${172 + c * 12} ${122 + r * 12}v8` : '')), '#a9cbb4', 3);
    add('twb-kinds', '320 262', 'わの パイル、きった シャーリング、でこぼこの ワッフル、うすい ガーゼ', `
    ${table(262, '#cfae84', '#c09c70')}
    ${box('a', 16, 14, '#fbeee8', terry(28, 62, 0.75, 5, 48) + P('M10 72H160V82H10Z', '#d9a0a9'))}
    ${box('b', 166, 14, '#e8f0f5', cut(178, 62, 0.75, 5, 34, ['#7fabcb', '#cfe3ea', '#4f7fa8'], 9) + P('M160 72H310V82H160Z', '#7fabcb'))}
    ${box('c', 16, 122, '#e2bf6a', waf)}
    ${box('d', 166, 122, '#5f8f78', gz)}
    ${tag(85, 97, 'パイル', null, null, 13)}${tag(235, 97, 'シャーリング', null, null, 13)}${tag(85, 206, 'ワッフル', null, null, 13)}${tag(235, 206, 'ガーゼ', null, null, 13)}
    ${T(160, 247, 'いろいろな タオル', 15)}`);
  }

  // ---------- あたまを きる ----------
  add('twb-shear', '320 232', 'わの あたまを きると なめらかに なるが、みずを すう ちからは すこし よわく なる', `
    ${bg(232, '#dfe9dc')}${P('M0 0H320V34H0Z', '#cfdccb')}
    <clipPath id="twb-shear-a"><rect width="160" height="232"/></clipPath><clipPath id="twb-shear-b"><rect x="160" width="160" height="232"/></clipPath>
    <g clip-path="url(#twb-shear-a)">${terry(-14.5, 132, 1, 5, 54)}</g>
    <g clip-path="url(#twb-shear-b)">${cut(180.5, 132, 1, 4, 32, PINK, 9)}</g>${S('M160 97H320', RD, 2, ' stroke-dasharray="6 5"')}
    ${P('M184 101L138 88L136 94L180 104Z', '#b9c7cc')}${P('M184 91L136 104L139 110L186 96Z', '#8fa3ad')}<circle cx="180" cy="97.500" r="3" fill="#5d6c75"/>${S('M184 100Q200 104 208 110M186 94Q200 90 208 82', '#5f8fb8', 5)}<ellipse cx="218" cy="77" rx="12" ry="8" transform="rotate(-24 218 77)" fill="none" stroke="#5f8fb8" stroke-width="5"/><ellipse cx="218" cy="114" rx="12" ry="8" transform="rotate(24 218 114)" fill="none" stroke="#49779e" stroke-width="5"/>
    ${drop(24, 48, 7)}${drop(48, 58, 7)}${drop(72, 48, 7)}${drop(96, 58, 7)}${drop(264, 62, 7)}${drop(290, 54, 7)}
    ${tag(60, 20, 'よく すう', null, null, 12.5)}${tag(262, 20, 'すこし よわい', null, null, 12.5)}${tag(160, 64, 'きる', 160, 97, 13)}
    ${tag(80, 170, 'わの まま', null, null, 13)}${tag(240, 170, 'つるつる', null, null, 13)}
    ${cap(232, 194, '#d9a0a9', 'あたまを きった タオル')}`);

  // ---------- バスタオルの はば（1センチ＝1.5） ----------
  {
    const dim = (x, w, y) => S(`M${x} ${y - 8}V${y + 8}M${x + w} ${y - 8}V${y + 8}M${x + 5} ${y}H${x + w - 5}`, RD, 2.4) + P(`M${x + 1} ${y}l9 -5v10ZM${x + w - 1} ${y}l-9 -5v10Z`, RD);
    add('twb-size', '320 238', 'バスタオルの はばは、70センチから 60センチくらいに なった', `
    ${bg(238, '#cfe0dd')}${tiles(200, '#bcd1cd')}${S('M12 48H308', '#8fa3ad', 7)}<circle cx="12" cy="48" r="7" fill="#6f8490"/><circle cx="308" cy="48" r="7" fill="#6f8490"/>
    ${hung(28, 44, 105, 118)}${hung(200, 44, 90, 118)}
    ${dim(28, 105, 178)}${dim(200, 90, 178)}${arrow(180, 104, 90, 22, OR, 10)}
    ${tag(80, 20, '1990ねんごろ', null, null, 13)}${tag(245, 20, 'いま', null, null, 13)}
    ${tag(80.5, 106, '70センチ', null, null, 14)}${tag(245, 106, '60センチ', null, null, 14)}
    ${cap(238, 200, '#d9a0a9', 'すこし ほそく なった')}`);
  }

  // ---------- てぬぐいと タオル ----------
  add('twb-tenugui', '320 236', 'てぬぐいは たいらな ぬの。タオルには わが ある', `
    ${bg(236, '#cfe6ee')}${cloud(150, 24, 0.9)}${P('M0 160Q80 142 170 158T320 150V236H0Z', '#a9c79a')}${P('M0 184Q90 172 200 184T320 178V236H0Z', '#8fb583')}
    ${S('M0 38Q160 48 320 38', '#fbf4e2', 3)}
    ${P('M26 46H66V154H26Z', '#2a2924', ' opacity=".12"')}<rect x="22" y="41" width="40" height="108" fill="#5f8fb8"/>${P('M52 41H62V149H50Z', '#49779e')}${N(5, j => N(2, i => `<circle cx="${32 + i * 20}" cy="${54 + j * 20}" r="5.500" fill="${WHITE}"/>`))}
    ${hung(172, 44, 62, 88)}
    ${N(4, i => `<rect x="${[26, 53, 178, 223][i]}" y="35" width="5" height="15" rx="2" fill="#d9a86c"/>`)}
    ${P('M58 96L104 74V150ZM226 90L276 78V146Z', WHITE, ' opacity=".6"')}
    ${lens('twb-tenugui-a', 114, 112, 34, '#e8f0f5', G(76, 118, 1, 0, S('M-26 6.500q6.500 -13 13 0' + 't13 0'.repeat(9), '#49779e', 4) + S('M-19.5 5H120', '#a9cbe3', 9, ' stroke-dasharray="0 13"') + S('M-26 6.500q6.500 13 13 0' + 't13 0'.repeat(9), '#5f8fb8', 4)))}
    ${lens('twb-tenugui-b', 280, 112, 32, '#fbeee8', terry(247, 128, 0.85, 3, 42))}
    ${tag(70, 176, 'てぬぐい', null, null, 13.5)}${tag(236, 176, 'タオル', null, null, 13.5)}
    ${cap(236, 198, '#a9c79a', 'たいらな ぬのと、わの ある ぬの', 14)}`);

  // ---------- かたちを かえる ----------
  add('twb-family', '320 244', 'ティッシュの しわ、セーターの わ、タオルの わ。どれも かたちで せいしつが かわる', `
    ${bg(244, '#f1e2cb')}<rect x="107" width="106" height="244" fill="#dfe9dc"/><rect x="213" width="107" height="244" fill="#f3dfdf"/><rect y="78" width="320" height="8" fill="#c9975c"/><rect y="84" width="320" height="4" fill="#a97a45"/>
    ${P('M38 44Q42 24 50 20Q56 26 62 16Q70 26 74 44Z', WHITE)}${P('M58 44Q62 30 62 16Q70 26 74 44Z', '#e3dfd3')}<rect x="20" y="42" width="72" height="36" rx="3" fill="#6a98bd"/><rect x="20" y="42" width="72" height="8" rx="3" fill="#8fb6d3"/><rect x="76" y="50" width="16" height="28" fill="#4f7fa8"/>
    ${sweater(160, 16, 0.56, ['#5f9f7f', '#a9d6ba', '#3d7a5c'])}
    ${folded(230, 27, 68, 17)}
    ${P('M56 60L26 120H86ZM160 60L130 120H190ZM264 56L234 120H294Z', WHITE, ' opacity=".55"')}
    ${lens('twb-family-a', 56, 132, 35, '#b7cbd6', P('M16 122' + 'q5 -15 10 0t10 0'.repeat(4) + 'V170H16Z', '#e3dfd3') + S('M16 122' + 'q5 -15 10 0t10 0'.repeat(4), WHITE, 5) + S('M16 140q5 -9 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0M16 155q5 -9 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0', '#cfc9b9', 2.4))}
    ${lens('twb-family-b', 160, 132, 35, '#eef4ee', mesh('twb-family-m', 121, 122, 26, 24, 5, plain(3, 3, ['#5f9f7f', '#a9d6ba', '#3d7a5c'])))}
    ${lens('twb-family-c', 264, 132, 35, '#fbeee8', terry(231, 148, 0.85, 3, 44))}
    ${B(56, 188, 'ティッシュ', 13.5)}${B(160, 188, 'セーター', 13.5)}${B(264, 188, 'タオル', 13.5)}
    ${T(56, 206, 'しわ', 13)}${T(160, 206, 'あみめ', 13)}${T(264, 206, 'わ', 13)}
    ${cap(244, 214, '#d9bd94', 'かたちを かえると べつの ちから', 14)}`);

  // ---------- あかちゃんの かおの ちかく ----------
  add('twb-baby', '320 240', 'ねて いる あかちゃんの かおの ちかくに、タオルを おかない', `
    ${bg(240, '#d8bd97')}${S('M0 52H320M0 104H320M0 156H320M120 0V52M280 52V104M250 156V208', '#c8aa80', 2)}
    <rect x="18" y="18" width="190" height="180" rx="10" fill="#2a2924" opacity=".14"/><rect x="14" y="12" width="190" height="180" rx="10" fill="#c9975c"/><rect x="24" y="22" width="170" height="160" rx="6" fill="#e6eef0"/>${P('M24 22H194V30H24Z', '#cfdade')}${S(N(8, i => `M17 ${34 + i * 20}H22M196 ${34 + i * 20}H201`), '#a97a45', 4)}
    ${S('M80 98Q58 92 52 78M116 98Q138 92 144 80', '#8fc0a4', 14)}<circle cx="50" cy="73" r="7.500" fill="${SK}"/><circle cx="146" cy="75" r="7.500" fill="${SK}"/>
    ${P('M76 88H120Q128 110 130 142Q130 172 98 172T66 142Q68 110 76 88Z', '#a9d6ba')}${P('M112 88H120Q128 110 130 142Q130 172 98 172Q118 160 118 132Q118 108 112 88Z', '#86bd9c')}${S('M98 94V160', '#7bb08f', 2, ' stroke-dasharray="3 4"')}
    ${face(98, 64, 1.25, 0, '', 1, P('M-10 -18Q-6 -25 2 -22Q-2 -19 0 -15Q6 -16 8 -21Q14 -14 6 -11Q-6 -9 -10 -18Z', '#6b4a35'))}
    <rect x="130" y="33" width="56" height="28" rx="8" fill="#e3a3ad" opacity=".45"/><rect x="130" y="33" width="56" height="28" rx="8" fill="none" stroke="#bd7682" stroke-width="2" stroke-dasharray="5 4"/>${cross(158, 47, 8, 5)}
    ${shadow(270, 191, 42, 5)}${P('M232 146H308V152H304V190H296V152H244V190H236V152H232Z', '#a97a45')}<rect x="230" y="140" width="80" height="8" rx="3" fill="#c9975c"/>${folded(238, 98, 64, 14)}
    ${S('M210 50Q262 46 268 74', OR, 6)}${P('M257 72L280 70L271 90Z', OR)}
    ${cap(240, 204, '#e8d3b0', 'かおの ちかくに おかない')}`);

  // ---------- むしめがねで みる ----------
  add('twb-look', '320 236', 'むしめがねで タオルの わを みる', `
    ${bg(236, '#dfe9dc')}<rect x="256" y="12" width="48" height="44" rx="3" fill="${WHITE}"/><rect x="260" y="16" width="40" height="36" fill="#a9cfe0"/>${S('M280 16V52M260 34H300', WHITE, 3)}
    ${P('M30 150Q32 104 50 100H82Q104 104 104 150Z', '#e5b844')}${P('M82 100Q104 104 104 150H88Q90 120 78 100Z', '#c99a2e')}<rect x="57" y="88" width="18" height="16" rx="6" fill="${SD}"/>
    ${face(66, 62, 1.6, 4, '#5a4334')}
    <rect y="146" width="320" height="50" fill="#c9975c"/><rect y="142" width="320" height="8" fill="#e0b888"/>
    ${folded(118, 112, 62, 15, PINK, 2)}${folded(186, 112, 60, 15, ['#8fb6d3', '#dcebf3', '#5f8bb0'], 2)}${folded(252, 112, 60, 15, ['#f0d9a0', '#fdf3d8', '#c4a254'], 2)}
    ${P('M148 124L132 88L200 92Z', WHITE, ' opacity=".5"')}
    ${S('M142 92L116 118', '#8a6449', 11)}${S('M141 91L115 117', '#b0835a', 7)}
    ${lens('twb-look-l', 172, 60, 42, '#fbeee8', G(8, -8, 1, 0, loops(0, 0)) + terry(133, 84, 1, 3, 52))}<circle cx="172" cy="60" r="45" fill="none" stroke="#8d9ca4" stroke-width="6"/>${S('M138 40Q146 26 160 22', WHITE, 4, ' opacity=".85"')}
    ${S('M94 120Q104 136 116 122', '#e5b844', 13)}<circle cx="118" cy="116" r="8" fill="${SK}"/>${S('M112 112Q118 109 124 112M113 118Q119 115 125 118', SD, 1.5)}
    ${cap(236, 192, '#d9b98f', 'わっかは あるかな？', 15)}`);

  // ---------- ふわふわ ----------
  add('twb-soft', '320 236', 'ふわふわの タオルに かおを くっつける', `
    ${bg(236, '#a9cfd0')}<circle cx="160" cy="90" r="104" fill="#bcdcdc"/>${P('M0 176H320V236H0Z', '#d8bd97')}${P('M0 172H320V179H0Z', '#ecd6b4')}
    ${P('M98 176Q88 120 122 112H200Q234 120 224 176Z', '#6a98bd')}
    ${P('M104 92C92 30 130 16 162 18S230 34 218 92C222 118 214 128 206 130H116C106 126 100 116 104 92Z', '#5a4334')}
    ${face(161, 80, 2.35, 10, '#6b4a35', 1)}
    ${folded(52, 112, 216, 28)}
    
    ${S('M92 170Q66 164 74 138', '#6a98bd', 20)}${S('M230 170Q256 164 248 138', '#4f7fa8', 20)}<circle cx="78" cy="128" r="12" fill="${SK}"/><circle cx="244" cy="128" r="12" fill="${SK}"/>${S('M74 122V131M80 121V131M242 121V131M248 122V131', SD, 1.6)}
    ${tag(268, 40, 'ふわふわ', null, null, 14)}${S('M236 60Q246 54 252 62M242 76Q250 70 256 78M70 60Q64 52 56 60M66 78Q58 70 50 78', WHITE, 3)}
    ${T(160, 220, 'ふわふわ きもちいい', 15)}`);

  // ---------- めんの けと みず ----------
  {
    const q = (y0, y1, y2) => t => [320 * t, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * y1 + t * t * y2];
    const hair = (y0, y1, y2, w) => { const p = q(y0, y1, y2), d = `M-10 ${y0 + 2}Q160 ${y1} 330 ${y2 + 2}`; return S(d, '#c4ad80', w + 3) + S(d, '#f6ecd2', w) + S(`M-10 ${y0 - w * 0.22}Q160 ${y1 - w * 0.24} 330 ${y2 - w * 0.22}`, '#fffaf0', w * 0.22) + N(5, i => { const [x, y] = p(0.12 + i * 0.19), a = f1(w / 2); return S(`M${f1(x - 15)} ${f1(y + a - 1)}C${f1(x - 4)} ${f1(y + a * 0.6)} ${f1(x + 4)} ${f1(y - a * 0.6)} ${f1(x + 15)} ${f1(y - a + 1)}`, '#d3bd8c', 2.6) + S(`M${f1(x - 9)} ${f1(y + a - 1)}C${f1(x + 1)} ${f1(y + a * 0.6)} ${f1(x + 9)} ${f1(y - a * 0.6)} ${f1(x + 20)} ${f1(y - a + 1)}`, '#e5d6af', 4); }); };
    const dome = (x, y, r, a) => G(x, y, 1, a, P(`M${-r * 1.5} 3Q${-r * 0.8} ${-r} 0 ${-r}T${r * 1.5} 3Z`.replace('T', `Q${r * 0.8} ${-r} `), '#6aa7cc') + S(`M${-r * 0.5} ${f1(-r * 0.5)}Q${-r * 0.2} ${f1(-r * 0.7)} ${r * 0.2} ${f1(-r * 0.65)}`, '#dff0f7', 2.2));
    add('twa-cellulose', '320 226', 'めんの けは、みずと くっつきやすい', `
    ${bg(226, '#cf919d')}${[[40, 30, 40], [140, 14, 34], [250, 34, 46], [30, 180, 44], [150, 190, 40], [280, 176, 44]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#dba4ae" stroke-width="16"/>`).join('')}
    ${P('M84 82Q106 106 82 146L160 150L242 146Q216 106 240 82L160 78Z', '#6aa7cc')}${S('M112 112Q160 106 206 112', '#b5dbec', 4)}${S('M104 122Q120 119 132 119', '#b5dbec', 3)}
    ${hair(96, 56, 96, 26)}${hair(166, 124, 166, 26)}
    ${dome(84, 72, 13, -8)}${dome(134, 65, 15, -3)}${dome(196, 66, 14, 4)}${dome(248, 73, 12, 9)}${dome(66, 171, 12, 172)}${dome(258, 170, 13, 188)}
    ${drop(108, 26, 7)}${drop(164, 20, 7)}${drop(222, 28, 7)}
    ${tag(52, 40, 'めんの け', 40, 86, 13)}${tag(276, 44, 'みず', 253, 67, 13)}
    ${cap(226, 192, '#e8d3b0', 'めんは みずと なかよし')}`);
  }

  // ---------- みずに ふれる ところ ----------
  {
    const w = '#4f9ac8', d = n => `M-19.5 13${'c9.5 0 13.5 -3 12.5 -13c-7 -28 -10 -56 7 -56s14 28 7 56c-1 10 3 13 12.5 13'.repeat(n)}`;
    add('twa-surface', '320 230', 'たいらな ぬのより、わの ある ぬのの ほうが、みずに ふれる ところが おおい', `
    ${bg(230, '#dcebee')}${tiles(194)}<rect x="160" width="160" height="194" fill="#f3e4e2" opacity=".85"/>
    <clipPath id="twa-surface-a"><rect width="157" height="230"/></clipPath><clipPath id="twa-surface-b"><rect x="163" width="157" height="230"/></clipPath>
    <g clip-path="url(#twa-surface-a)">${S('M-10 124H170', w, 8)}${S('M-10 132H170', PINK[2], 13)}${S('M-10 131H170', PINK[0], 11)}${G(4, 138, 1, 0, base(5))}</g>
    <g clip-path="url(#twa-surface-b)">${G(183, 136, 1, 0, S(d(4), w, 17) + loops(4, 56) + base(4))}</g>
    ${drop(40, 88, 8)}${drop(80, 80, 8)}${drop(120, 88, 8)}
    ${[[176, 46], [200, 54], [224, 44], [248, 54], [272, 44], [298, 52]].map(([x, y]) => drop(x, y, 8)).join('')}
    <rect x="157" width="6" height="194" fill="${WHITE}"/>
    ${tag(78, 172, 'たいら', null, null, 13)}${tag(240, 172, 'わが ある', null, null, 13)}
    ${cap(230, 194, '#d9a0a9', 'ふれる ところが おおい')}`);
  }

  // ---------- セルロース ----------
  add('twa-family', '320 240', 'めんの タオルも、きの かみも、おなじ「セルロース」で できて いる', `
    ${bg(240, '#cfe6ee')}${cloud(118, 22, 0.8)}${P('M0 84Q70 72 140 84T320 80V240H0Z', '#a9c79a')}${P('M0 176Q80 164 180 176T320 170V240H0Z', '#8fb583')}
    ${shadow(46, 100, 24, 4)}${cotton(46, 42, 0.95)}${shadow(46, 184, 26, 4)}${G(46, 186, 1, 0, P('M-6 0L-4 -40H4L6 0Z', '#8a6449') + '<circle cy="-46" r="25" fill="#4f8a6b"/><circle cx="-15" cy="-34" r="15" fill="#5f9f7f"/><circle cx="14" cy="-34" r="15" fill="#4f8a6b"/><circle cx="-6" cy="-52" r="17" fill="#5f9f7f"/><circle cx="-9" cy="-57" r="8" fill="#8fc0a4"/>')}
    ${arrow(108, 66, 90, 20, OR, 9)}${arrow(108, 148, 90, 20, OR, 9)}
    ${shadow(158, 94, 44, 4)}${folded(120, 38, 76, 18)}
    ${P('M126 122L184 116L194 176L134 184Z', '#2a2924', ' opacity=".14"')}${P('M128 126L180 120L190 172L136 178Z', '#e3dfd3')}${P('M124 120L178 116L186 168L130 174Z', WHITE)}${P('M178 116L186 168L172 169.500Q180 142 168 117Z', '#ebe6d8')}
    ${S('M204 34Q214 34 214 48V98Q214 112 224 112Q214 112 214 126V172Q214 186 204 186', '#7d5a3f', 4)}
    ${T(268, 98, 'どちらも', 14)}${tag(270, 120, 'セルロース', null, null, 13.5)}
    ${cap(240, 204, '#dcc39c', 'かみと タオルは しんせき')}`);

  // ---------- ろうを あらいおとす ----------
  {
    const fiber = (x, y, l, c) => S(`M${x} ${y}q${l / 4} -10 ${l / 2} 0t${l / 2} 0`, c[1], 27) + S(`M${x} ${y - 1}q${l / 4} -10 ${l / 2} 0t${l / 2} 0`, c[0], 23) + S(`M${x} ${y - 7}q${l / 4} -10 ${l / 2} 0t${l / 2} 0M${x} ${y + 5}q${l / 4} -10 ${l / 2} 0t${l / 2} 0`, c[1], 1.8);
    const bead = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6aa7cc"/>${S(`M${x - r * 0.5} ${y - r * 0.2}Q${x - r * 0.4} ${y - r * 0.6} ${x} ${y - r * 0.6}`, '#dff0f7', 2.4)}`;
    add('twa-wax', '320 234', 'とったばかりの めんは ろうが みずを はじく。あらいおとすと みずを すう', `
    ${bg(234, '#d7dfe0')}${P('M0 0H320V26H0Z', '#c3ced0')}${S('M0 26H320', '#9fb0b5', 4)}<rect y="172" width="320" height="62" fill="#c4b596"/>
    ${S('M28 100q22 -10 44 0t44 0', '#c99a2e', 42)}${S('M28 99q22 -10 44 0t44 0', '#f0c95c', 38)}${S('M22 86q22 -10 48 -1t48 1', '#fbe6a6', 3)}${fiber(28, 100, 88, ['#f1e6c8', '#c9b586'])}
    ${bead(46, 65, 12)}${bead(82, 69, 11)}${bead(112, 71, 8)}
    ${P('M134 128H186L180 172H140Z', '#8fa3ad')}${P('M174 128H186L180 172H170Z', '#6f8490')}<ellipse cx="160" cy="128" rx="26" ry="6" fill="#8dc3dc"/>${[[146, 124, 6], [156, 120, 7], [168, 123, 6], [176, 127, 4], [162, 128, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${WHITE}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${r * 0.4}" fill="#cfe3ea"/>`).join('')}
    ${S('M148 108q-4 -6 0 -11M170 108q-4 -6 0 -11', WHITE, 2.6, ' opacity=".8"')}${arrow(180, 82, 90, 32, OR, 10)}
    ${fiber(208, 100, 88, ['#8cc0dc', '#5b94b8'])}${P('M210 110Q226 136 244 112ZM258 116Q276 138 294 110Z', '#6aa7cc')}${S('M222 121Q226 124 231 121M272 126Q277 128 282 124', '#dff0f7', 2.2)}
    ${drop(222, 56, 7.5)}${drop(252, 48, 7.5)}${drop(282, 56, 7.5)}${arrow(237, 82, 180, 12, '#4f7fa8', 6)}${arrow(267, 82, 180, 12, '#4f7fa8', 6)}
    ${tag(160, 54, 'あらう', null, null, 13)}${tag(68, 150, 'ろうが ついて いる', 40, 114, 12.5)}${tag(256, 150, 'みずを すう', null, null, 13)}
    ${T(160, 209, 'ろうを おとすと よく すう', 14.5)}`);
  }

  // ---------- 13ばい（100＝9、1300＝117） ----------
  {
    const beaker = (x, h) => `<rect x="${x}" y="34" width="72" height="140" rx="6" fill="#eef6f8" opacity=".75"/><rect x="${x + 3}" y="${171 - h}" width="66" height="${h}" fill="#6aa7cc"/><rect x="${x + 54}" y="${171 - h}" width="15" height="${h}" fill="#4f8fb8"/><rect x="${x + 3}" y="${171 - h}" width="66" height="3" fill="#b5dbec"/>${S(`M${x - 4} 32H${x}Q${x + 1.5} 32 ${x + 1.5} 38V168Q${x + 1.5} 172.500 ${x + 6} 172.500H${x + 66}Q${x + 70.5} 172.500 ${x + 70.5} 168V38Q${x + 70.5} 32 ${x + 76} 32`, '#7f98a3', 3)}${S(`M${x + 11} 46V${Math.min(160, 164 - h > 60 ? 150 : 52)}`, WHITE, 4, ' opacity=".8"')}`;
    add('twa-13', '320 244', 'よく あらった タオルは、あらいの よわい タオルの 13ばいの みずを すう', `
    ${bg(244, '#d5dfcf')}${P('M0 18H320V24H0Z', '#c3d0bc')}<rect y="166" width="320" height="78" fill="#c9a27c"/><rect y="163" width="320" height="6" fill="#e0bf98"/>
    ${shadow(54, 176, 40, 5)}${shadow(208, 176, 40, 5)}${beaker(18, 9)}${beaker(172, 117)}
    ${folded(98, 136, 54, 13, ['#e6d3a0', '#f6ecd2', '#b99b5c'])}${folded(256, 136, 56, 13)}
    ${T(130, 92, '13ばい', 20, '#a84c39', 'middle', 700)}${arrow(154, 112, 90, 40, OR, 11)}
    ${tag(70, 194, 'あらいが よわい', null, null, 13)}${tag(236, 194, 'よく あらった', null, null, 13)}
    ${T(160, 230, 'おなじ いとでも こんなに ちがう', 14)}`);
  }
})();
