// 場面の図：いきもの その22（あさがおの つる・あさがおの はなが ひらく じかん）
(() => {
  const { INK, WHITE, T, tag, num, arrow, next, bg, shadow, cloud, sun, person, add } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1);
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const at = (x, y, s, svg, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s})">${svg}</g>`;
  const dots = (c, l) => `<g fill="${c}">${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const VINE = '#6fae55', VDARK = '#4c8a4a', STEM = '#5f9f57';
  // は・はな・つぼみ（まえの あさがおの図と おなじ いろ）
  const leaf = (x, y, s, r = 0) => at(x, y, s, `<path d="M0 20C-6 14 -16 18 -26 12C-32 4 -28 -4 -20 -8C-14 -10 -10 -8 -8 -8C-10 -18 -6 -30 0 -38C6 -30 10 -18 8 -8C10 -8 14 -10 20 -8C28 -4 32 4 26 12C16 18 6 14 0 20Z" fill="#62a578"/><path d="M0 20C6 14 16 18 26 12C32 4 28 -4 20 -8C14 -10 10 -8 8 -8C10 -18 6 -30 0 -38Z" fill="#4c8a62"/><path d="M0 18V-26M0 14L-20 2M0 14L20 2" stroke="#a9d3a0" stroke-width="2.4" stroke-linecap="round"/>`, r);
  const BLUE = ['#5f8cc4', '#4a72ab', '#7ba3d3'], PURPLE = ['#8a74bd', '#6b56a0', '#a593d0'];
  const flower = (x, y, s, c = BLUE) => at(x, y, s, `<circle r="31" fill="${c[0]}"/><path d="M27 -15A31 31 0 0 1 -20 24C4 26 24 10 27 -15Z" fill="${c[1]}"/>${[0, 72, 144, 216, 288].map(q => `<path transform="rotate(${q})" d="M-4.5 -8L0 -29L4.5 -8Z" fill="#e4ecf5"/>`).join('')}<circle r="10" fill="${WHITE}"/><circle r="5" fill="#f2dfa0"/>`);
  // よこから みた はな。(x, y) は つけね
  const calyx = '<path d="M-7 6V-6C-13 -12 -12 -20 -9 -24C-5 -18 -3 -14 0 -11C3 -14 5 -18 9 -24C12 -20 13 -12 7 -6V6Z" fill="#5f9f57"/><path d="M7 6V-6C13 -12 12 -20 9 -24C5 -18 3 -14 0 -11V6Z" fill="#4c8a4a"/>';
  const horn = (x, y, s, c = BLUE) => at(x, y, s, `<path d="M-5 -8C-7 -34 -16 -48 -36 -60H36C16 -48 7 -34 5 -8Z" fill="${c[0]}"/><path d="M36 -60C16 -48 7 -34 5 -8H-1C2 -34 6 -48 12 -60Z" fill="${c[1]}"/><ellipse cy="-60" rx="37" ry="13" fill="${c[2]}"/><path d="M0 -60L-34 -63L-32 -56ZM0 -60L-16 -72L-4 -73ZM0 -60L18 -71.500L27 -69ZM0 -60L35 -56L26 -51ZM0 -60L-10 -47.500L4 -47Z" fill="#e4ecf5"/><ellipse cy="-59" rx="11" ry="4" fill="${WHITE}"/><ellipse cy="-58.500" rx="5" ry="1.800" fill="#f2dfa0"/>${calyx}`);
  const bud = (x, y, s, w = 1) => at(x, y, s, `<g transform="scale(${w} 1)"><path d="M-8 -6C-17 -34 -10 -70 0 -90C10 -70 17 -34 8 -6Z" fill="#a8578e"/><path d="M2 -86C10 -68 17 -34 8 -6H0C10 -28 10 -58 2 -86Z" fill="#84406f"/><path d="M12 -18Q-2 -24 -13 -38M14 -36Q0 -44 -11 -56M11 -56Q2 -62 -6 -72" stroke="#e2b3d3" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>${calyx}`);
  // ほどけかけ
  const half = (x, y, s) => at(x, y, s, `<path d="M-6 -8C-13 -36 -17 -56 -22 -72Q-14 -82 -6 -76Q0 -88 8 -77Q17 -82 22 -72C16 -54 12 -34 6 -8Z" fill="#7d74bb"/><path d="M8 -77Q17 -82 22 -72C16 -54 12 -34 6 -8H0C8 -36 10 -60 8 -77Z" fill="#6159a0"/><path d="M9 -26Q-2 -36 -13 -54M14 -48Q4 -58 -4 -74" stroke="#d8cdec" stroke-width="3.500" fill="none" stroke-linecap="round"/>${calyx}`);
  // つるの らせん（まえは みぎあがり＝うえから みて ひだりまわり）。[うしろ, まえ]
  const helix = (cx, y0, y1, R, turns) => { const n = turns * 16, out = [[], []]; let last = -1; for (let i = 0; i <= n; i++) { const t = i / 8 * Math.PI, k = Math.cos(t + .01) > 0 ? 1 : 0, p = `${f1(cx + R * Math.sin(t))} ${f1(y0 + (y1 - y0) * i / n)}`; if (k !== last) { if (last >= 0) out[last].push(`L${p}`); out[k].push(`M${p}`); last = k; } else out[k].push(`L${p}`); } return out.map(a => a.join('')); };
  const rod = (x, y0, y1, w = 9) => `<rect x="${x - w / 2}" y="${y0}" width="${w}" height="${y1 - y0}" rx="${Math.min(3, w / 3)}" fill="#c99a62"/><rect x="${f1(x + w * .12)}" y="${y0}" width="${f1(w * .38)}" height="${y1 - y0}" rx="${Math.min(2, w / 5)}" fill="#a87a45"/>`;
  const wound = (x, y0, y1, R, turns, pole, w = 6) => { const [b, f] = helix(x, y0, y1, R, turns); return `${line(b, VDARK, w - 1)}${pole}${line(f, VINE, w)}`; };
  // うえきばち。(x, y) は そこの まんなか
  const pot = (x, y, s = 1) => at(x, y, s, `<path d="M-36 -40H36L29 0H-29Z" fill="#c9764e"/><path d="M14 -40H36L29 0H11Z" fill="#a65a38"/><rect x="-40" y="-47" width="80" height="12" rx="4" fill="#d98a60"/><path d="M14 -47H36Q40 -47 40 -43V-39Q40 -35 36 -35H14Z" fill="#b8683f"/>`);
  const clock = (x, y, r, h, m, face = WHITE) => { const p = (a, l) => `${f1(x + Math.sin(a) * l)} ${f1(y - Math.cos(a) * l)}`; return `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="#4f7fa8"/><circle cx="${x}" cy="${y}" r="${r}" fill="${face}"/>${line([0, 1, 2, 3].map(i => `M${p(i * Math.PI / 2, r * .82)}L${p(i * Math.PI / 2, r * .9)}`).join(''), '#8d9ca4', 1.6)}${line(`M${x} ${y}L${p((h % 12 + m / 60) * Math.PI / 6, r * .5)}`, INK, r * .14)}${line(`M${x} ${y}L${p(m * Math.PI / 30, r * .76)}`, INK, r * .09)}<circle cx="${x}" cy="${y}" r="${r * .1}" fill="#c9634e"/>`; };
  // うえから みた わ。dir=-1 が ひだりまわり（とけいと はんたい）。さきに やじり
  const ring = (cx, cy, R, dir, a0, sweep, c = VINE, w = 8, h = 12) => { const P = a => [f1(cx + R * Math.cos(a)), f1(cy + R * Math.sin(a))], r = Math.PI / 180, a1 = (a0 + dir * sweep) * r, [x, y] = P(a0 * r), [u, v] = P(a1); return `${line(`M${x} ${y}A${R} ${R} 0 ${sweep > 180 ? 1 : 0} ${dir > 0 ? 1 : 0} ${u} ${v}`, c, w)}<path transform="translate(${u} ${v}) rotate(${f1(a1 / r + dir * 90)})" d="M-1 ${-h}L${h * 1.35} 0L-1 ${h}Z" fill="${c}"/>`; };
  const potTop = (cx, cy, r) => `<circle cx="${cx + 5}" cy="${cy + 6}" r="${r}" fill="#2a2924" opacity=".16"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#d98a60"/><circle cx="${cx + 1.5}" cy="${cy + 1.5}" r="${r - 4}" fill="#b8683f"/><circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="#6b4d3a"/>${dots('#84634b', [[cx - r * .5, cy - r * .35, 3], [cx + r * .2, cy + r * .45, 2.500], [cx + r * .45, cy - r * .2, 2.500], [cx - r * .2, cy + r * .2, 2]])}`;
  const poleTop = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#a87a45"/><circle cx="${cx - 1}" cy="${cy - 1}" r="${r - 2.500}" fill="#d9b27c"/><circle cx="${cx - 1}" cy="${cy - 1}" r="${r * .4}" fill="none" stroke="#c99a62" stroke-width="1.500"/>`;
  const deck = (h, a = '#dcc096', b = '#cbab7c') => `${bg(h, a)}${line(Array.from({ length: Math.ceil(h / 34) }, (_, i) => `M0 ${i * 34 + 20}H320`).join(''), b, 2)}`;

  // ---------- つる：うえから みた むき ----------
  add('mg-direction-top', '320 220', 'うえからみると、あさがおのつるは、とけいのはりとはんたいのむき（ひだりまわり）にまわる', `${deck(220)}
    ${potTop(112, 116, 74)}${leaf(60, 90, .62, -60)}${leaf(112, 176, .6, 176)}${leaf(164, 104, .5, 76)}
    ${ring(112, 116, 42, -1, -18, 292)}${poleTop(112, 116, 13)}
    ${shadow(258, 146, 40, 6, .12)}${clock(254, 104, 32, 4, 0)}${ring(254, 104, 44, 1, -128, 78, '#8a7a5c', 4, 7)}
    ${tag(112, 22, 'うえから みた ところ', null, null, 13)}${tag(104, 204, 'アサガオ：ひだりまわり', null, null, 13)}${tag(256, 168, 'とけいの はりは', null, null, 12)}${tag(256, 192, 'はんたい むき', null, null, 12)}`);

  // ホップの は と み
  const hopLeaf = (x, y, s, r) => at(x, y, s, '<path d="M0 18L-10 14L-22 18L-24 4L-32 -4L-20 -10L-18 -20L-8 -16L0 -36L8 -16L18 -20L20 -10L32 -4L24 4L22 18L10 14Z" fill="#8cb554" stroke="#8cb554" stroke-width="3" stroke-linejoin="round"/><path d="M0 18L10 14L22 18L24 4L32 -4L20 -10L18 -20L8 -16L0 -36Z" fill="#6f9a40"/><path d="M0 16V-26M0 12L-22 -2M0 12L22 -2" stroke="#cfe09c" stroke-width="2.200" stroke-linecap="round"/>', r);
  const cone = (x, y, s, r) => at(x, y, s, '<path d="M0 -14C10 -12 12 0 8 8C5 14 2 17 0 18C-2 17 -5 14 -8 8C-12 0 -10 -12 0 -14Z" fill="#cddc8f"/><path d="M0 -14C10 -12 12 0 8 8C5 14 2 17 0 18Z" fill="#adc268"/><path d="M-9 -4Q-4 2 0 -4Q4 2 9 -4M-9 4Q-4 10 0 4Q4 10 9 4" stroke="#8aa34a" stroke-width="1.600" fill="none"/>', r);
  add('mg-hop-opposite', '320 220', 'まわるむきは、しょくぶつによってきまっている。あさがおのなかまとホップは、はんたいむきにまわる', `${bg(220, '#a9c98c')}<path d="M160 0H320V220H160Z" fill="#d9c79a"/>${line('M20 40l4 -8M34 60l-4 -8M142 60l4 -8M18 150l4 -8M140 148l-4 -8M60 40l4 -7', '#86ae6c', 3)}${line('M178 44l14 4M292 54l12 -5M176 146l12 -4M296 142l10 5M200 34l10 -3', '#c0aa75', 3)}
    ${`<circle cx="85" cy="104" r="62" fill="#6b4d3a"/><circle cx="82" cy="101" r="56" fill="#7d5c46"/><circle cx="235" cy="104" r="62" fill="#6b4d3a"/><circle cx="232" cy="101" r="56" fill="#7d5c46"/>`}
    ${leaf(36, 86, .58, -70)}${leaf(80, 156, .58, 184)}${flower(132, 112, .46)}${ring(85, 104, 38, -1, -24, 286)}${poleTop(85, 104, 12)}
    ${hopLeaf(286, 84, .58, 66)}${hopLeaf(240, 156, .58, 176)}${cone(182, 100, .8, 70)}${cone(186, 80, .8, 100)}${ring(235, 104, 38, 1, 204, 286, '#94ad3f')}${poleTop(235, 104, 12)}
    ${tag(160, 20, 'うえから みた ところ', null, null, 13)}${tag(82, 184, 'アサガオの なかま', null, null, 12)}${T(82, 210, 'ひだりまわり', 13)}${tag(236, 184, 'ホップ', null, null, 12)}${T(236, 210, 'みぎまわり', 13)}`);

  // ---------- まきつくまで 1・2・3 ----------
  const yard = (h, y) => `${bg(h, '#cfe4e6')}<path d="M0 ${y - 34}Q90 ${y - 46} 180 ${y - 38}T320 ${y - 44}V${h}H0Z" fill="#a9cb8d"/><rect y="${y}" width="320" height="${h - y}" fill="#d6b98c"/><rect y="${y}" width="320" height="5" fill="#e6cda4"/>`;
  const box = (x, y, w, h) => `<rect x="${x + 5}" y="${y}" width="${w - 10}" height="8" fill="#6b4d3a"/><rect x="${x}" y="${y + 6}" width="${w}" height="${h}" rx="4" fill="#d98a60"/><rect x="${x}" y="${y + 6 + h / 2}" width="${w}" height="${h / 2}" rx="4" fill="#c06f48"/><rect x="${x - 3}" y="${y + 4}" width="${w + 6}" height="8" rx="3" fill="#e29a70"/>`;
  const touch = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="#c9634e" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#c9634e" stroke="${WHITE}" stroke-width="1.500"/>`;
  add('mg-wind-1', '320 220', 'まわっているつるのさきが、ぼうにあたる', `${yard(220, 184)}${cloud(286, 78, .7)}
    ${line('M202 84C188 66 154 62 118 62C76 62 28 68 28 84', WHITE, 2.500, ' stroke-dasharray="6 6" opacity=".9"')}
    ${rod(212, 48, 176, 10)}
    ${line('M118 176C112 150 110 128 118 108C126 88 166 90 220 82', VINE, 7)}${line('M216 83Q224 82 228 79', '#8cc66e', 5)}${line('M115 146L88 136M113 126L140 130', STEM, 4)}${leaf(74, 134, .7, -72)}${leaf(152, 134, .62, 88)}
    ${line('M28 84C30 104 84 112 150 104', '#e09d62', 4, ' stroke-dasharray="7 6"')}<path transform="translate(150 104) rotate(-10)" d="M0 -9L17 0L0 9Z" fill="#c97f3e"/>
    ${touch(212, 83)}${shadow(160, 210, 78, 5, .18)}${box(88, 172, 146, 28)}
    ${num(26, 24, 1)}${tag(124, 24, 'さきが ぼうに あたる', null, null, 13)}`);

  // 2：ちかくから
  add('mg-wind-2', '320 230', 'ぼうにあたったところはとまるが、そのさきのつるは、まだまわりつづけて、ぼうのうしろへまわりこむ', `${bg(230, '#bcd9c2')}<circle cx="60" cy="60" r="70" fill="#cde4cf"/><circle cx="276" cy="190" r="80" fill="#a6cba8"/><circle cx="250" cy="30" r="40" fill="#cde4cf"/>
    ${line('M178 142C226 128 262 128 292 128', '#8cc66e', 11, ' opacity=".35"')}
    ${line('M200 136C222 126 222 102 196 94C176 88 148 88 128 78', VDARK, 13)}${line('M150 88C140 87 126 80 116 64', VDARK, 9)}
    ${rod(172, 0, 230, 34)}${line('M160 30V80M164 170V214M176 40V60', '#b58850', 2)}
    ${line('M-6 214C40 206 74 176 110 162C140 150 176 148 200 136', VINE, 14)}${line('M-4 209C40 200 74 171 110 157C138 146 166 145 186 139', '#9ccf80', 3)}
    ${line('M58 188L48 158', STEM, 6)}${leaf(42, 138, .9, -16)}
    ${line('M268 114C262 80 240 66 218 64', '#e09d62', 5)}<path transform="translate(218 64) rotate(184)" d="M-1 -9L16 0L-1 9Z" fill="#e09d62"/>
    ${touch(172, 147, 7)}
    ${num(26, 24, 2)}${tag(149, 24, 'あたった ところは とまる', null, null, 13)}${tag(190, 196, 'とまる', 173, 150, 13)}${tag(70, 86, 'さきは まだ まわる', 124, 75, 12)}`);

  add('mg-wind-3', '320 250', 'つぎつぎにうえのところがぼうにあたってとまり、つるはくるくるとらせんになってのぼっていく', `${yard(250, 206)}${cloud(48, 116, .8)}
    ${line('M132 198C132 186 146 182 164 180', VINE, 7)}${wound(180, 180, 60, 15, 3.500, rod(180, 34, 200, 11), 7)}${line('M180 60C190 52 184 44 172 40', '#8cc66e', 6)}
    ${line('M192 162L214 164M166 130L144 124M194 94L214 90', STEM, 4)}${leaf(228, 166, .64, 92)}${leaf(130, 122, .64, -72)}${leaf(226, 86, .56, 70)}
    ${touch(180, 146)}${touch(180, 112)}${touch(180, 77)}
    ${arrow(278, 74, 0, 86)}${shadow(160, 236, 78, 5, .18)}${box(88, 194, 146, 28)}
    ${num(26, 24, 3)}${tag(104, 24, 'つぎつぎ あたって', null, null, 12.500)}${tag(80, 50, 'らせんに なる', null, null, 12.500)}${tag(278, 182, 'のぼる', null, null, 13)}`);

  // ---------- くきが まく／まきひげが まく ----------
  const finger = (x, y, r, l = 40) => at(x, y, 1, `<path d="M0 -9H${l}V9H0A9 9 0 0 1 0 -9Z" fill="#f3cfae"/><path d="M-6 4Q0 9 ${l} 9V4Q14 6 -6 4Z" fill="#e0b48f"/><path d="M-6 -6Q0 -9 8 -8V-3Q0 -2 -7 -2Z" fill="#fbe5d3"/>`, r);
  const cuke = (x, y, s, r = 0) => at(x, y, s, '<path d="M-3 0C-14 8 -13 60 -5 70Q0 75 5 70C13 60 14 8 3 0Z" fill="#4f9a57"/><path d="M3 0C14 8 13 60 5 70Q2 73 0 73C8 50 8 20 1 0Z" fill="#3b7f47"/><g fill="#a9d39a"><circle cx="-5" cy="18" r="1.600"/><circle cx="1" cy="28" r="1.600"/><circle cx="-6" cy="38" r="1.600"/><circle cx="0" cy="50" r="1.600"/><circle cx="6" cy="40" r="1.600"/></g><path d="M0 1V-10" stroke="#5f9f57" stroke-width="4" stroke-linecap="round"/><path d="M-6 70L-9 78L0 75L9 78L6 70Z" fill="#e5b844"/>', r);
  const cukeLeaf = (x, y, s, r) => at(x, y, s, '<path d="M0 16C-10 26 -30 20 -30 6L-38 -6L-24 -14L-20 -28L-8 -24L0 -38L8 -24L20 -28L24 -14L38 -6L30 6C30 20 10 26 0 16Z" fill="#7db356" stroke="#7db356" stroke-width="3" stroke-linejoin="round"/><path d="M0 16C10 26 30 20 30 6L38 -6L24 -14L20 -28L8 -24L0 -38Z" fill="#639a42"/><path d="M0 14V-26M0 12L-24 -4M0 12L24 -4" stroke="#c4dd9c" stroke-width="2.200" stroke-linecap="round"/>', r);
  const [tb, tf] = helix(204, 140, 84, 6, 5);
  add('mg-vs-tendril', '320 250', 'アサガオはくきそのものがぼうにまく。キュウリはくきからでたまきひげがまく。まきひげはこするとうごくが、まきつくくきはこすってもうごかない', `${bg(250, '#dcebdd')}<path d="M160 0H320V250H160Z" fill="#f2e7c9"/><path d="M0 206H320V250H0Z" fill="#8a6548"/><path d="M0 206H320V212H0Z" fill="#a37c5b"/>
    ${wound(66, 206, 44, 13, 4, rod(66, 38, 210, 10), 7)}${line('M54 176L34 170M78 82L98 76M54 100L36 92', STEM, 4)}${leaf(24, 168, .56, -76)}${leaf(110, 72, .56, 70)}${leaf(26, 88, .52, -66)}
    ${finger(84, 130, 14)}
    ${line('M204 36V208', '#a99a78', 2.500)}${line(tb, VDARK, 2.500)}${line('M204 60V146', '#a99a78', 2.500)}${line(tf, '#86bb5c', 3)}
    ${line('M256 208C258 160 252 110 256 40', '#7db356', 8)}${line('M255 116C240 120 236 146 220 146Q208 146 204 140', '#86bb5c', 3)}
    ${line('M256 74L276 66', '#7db356', 4.500)}${cukeLeaf(284, 62, .62, 40)}${line('M256 112Q276 104 284 116', '#7db356', 4)}${cuke(284, 122, .9)}
    ${finger(187, 104, 180, 27)}${line('M212 72Q220 78 219 86M216 62Q229 71 228 85', '#e09d62', 2.500)}
    ${tag(80, 20, 'アサガオ', null, null, 13)}${tag(240, 20, 'キュウリ', null, null, 13)}${tag(116, 178, 'くきが まく', null, null, 11.500)}${tag(216, 186, 'まきひげが まく', 222, 146, 11.500)}
    ${T(80, 234, 'こすっても うごかない', 12.500, '#fff8ea')}${T(240, 234, 'こすると うごく', 12.500, '#fff8ea')}`);

  // ---------- しだれアサガオ ----------
  add('mg-shidare', '320 260', 'ふつうのアサガオはぼうにまきついてのぼる。おもさのむき（じゅうりょく）をかんじるさいぼうがない「しだれアサガオ」は、ぼうにまきつかず、したへたれさがる', `${bg(260, '#f1e3c8')}<rect x="18" y="0" width="284" height="150" fill="#fbf4e2"/><path d="M18 0H302V150H18Z" fill="none" stroke="#b98d5f" stroke-width="7"/>${line('M160 0V150M18 76H302M88 0V150M232 0V150', '#d3b083', 3)}
    <rect y="206" width="320" height="54" fill="#c69c69"/><rect y="206" width="320" height="6" fill="#ddb988"/>
    ${shadow(80, 224, 42, 5, .2)}${wound(80, 180, 54, 13, 4, rod(80, 42, 184, 9), 7)}${line('M80 54C90 48 88 42 82 38', '#8cc66e', 5)}${line('M68 150L48 146M92 118L112 112M68 86L50 78', STEM, 4)}${leaf(36, 144, .62, -76)}${leaf(124, 108, .62, 70)}${leaf(40, 74, .56, -64)}${flower(108, 154, .5)}${flower(58, 114, .44)}${pot(80, 222, .95)}
    <path d="M198 168H280V178H198Z" fill="#a0764a"/><path d="M204 178H214L210 226H200ZM264 178H274L278 226H268Z" fill="#8a6239"/>${rod(238, 44, 128, 9)}
    ${pot(238, 168, .95)}
    ${line('M234 124C226 106 206 104 200 124C194 146 200 170 192 196', VINE, 7)}${line('M242 124C252 104 274 104 280 126C286 150 278 172 286 200', VINE, 7)}${line('M238 124C240 112 254 116 256 134C258 150 252 160 256 178', VDARK, 5)}
    ${leaf(190, 142, .56, 200)}${leaf(203, 176, .5, 160)}${leaf(190, 206, .5, 186)}${leaf(292, 150, .56, 164)}${leaf(276, 182, .5, 198)}${leaf(287, 208, .5, 176)}${leaf(256, 184, .42, 180)}${flower(214, 114, .42)}
    ${tag(82, 20, 'ふつうの アサガオ', null, null, 12.500)}${tag(238, 20, 'しだれアサガオ', null, null, 12.500)}${tag(80, 244, 'まきついて のぼる', null, null, 12)}${tag(236, 244, 'まきつかず、たれさがる', null, null, 12)}`);

  // ---------- アミノさんの ビーズ ----------
  const bead = (x, y, c, d) => `<circle cx="${x + 2}" cy="${y + 4}" r="10" fill="#2a2924" opacity=".16"/><circle cx="${x}" cy="${y}" r="10" fill="${d}"/><circle cx="${x - 1.500}" cy="${y - 1.500}" r="8" fill="${c}"/><circle cx="${x - 4}" cy="${y - 4}" r="2.300" fill="${WHITE}" opacity=".75"/>`;
  const beads = (y, n, k) => `${line(`M94 ${y}H${108 + (n - 1) * 21.5}`, '#8a6a4c', 2.5)}${Array.from({ length: n }, (_, i) => bead(f1(101 + i * 21.5), y, ...(i === k ? ['#d9705a', '#b04c3a'] : ['#7fb58f', '#4f9070']))).join('')}`;
  add('mg-scr-one-more', '320 236', 'しだれアサガオのSCRというたんぱくしつは、ふつうのものより、ぶひんのアミノさんが1こおおい。それだけで、じゅうりょくをかんじるさいぼうがつくれない', `${deck(236, '#dfc79f', '#cfb386')}<rect x="78" y="58" width="232" height="60" rx="8" fill="#eef1ea"/><rect x="78" y="136" width="232" height="60" rx="8" fill="#eef1ea"/><path d="M78 112H310V114Q306 118 302 118H86Q80 118 78 112ZM78 190H310V192Q306 196 302 196H86Q80 196 78 190Z" fill="#cbd2c8"/>
    <circle cx="42" cy="82" r="30" fill="#cfe4e6"/>${wound(42, 104, 62, 6, 2.500, rod(42, 58, 106, 5), 3.500)}${leaf(58, 82, .24, 80)}${leaf(27, 92, .24, -80)}<path d="M30 98H54L51 108Q42 113 33 108Z" fill="#c9764e"/>
    <circle cx="42" cy="162" r="30" fill="#cfe4e6"/>${rod(42, 138, 166, 5)}${line('M40 160C36 146 26 148 25 160V172M44 160C48 146 58 148 59 160V174', VINE, 3.500)}${leaf(25, 176, .22, 180)}${leaf(59, 178, .22, 180)}<path d="M30 160H54L50 174H34Z" fill="#c9764e"/>
    ${beads(88, 9, -1)}${beads(166, 10, 5)}
    ${tag(160, 28, 'たんぱくしつは アミノさんの つながり', null, null, 12.500)}${tag(42, 122, 'ふつう', null, null, 12)}${tag(42, 202, 'しだれ', null, null, 12)}${tag(208, 214, '1こ おおい', 208.500, 171, 13)}`);

  // ---------- 1880ねんと 2005ねん ----------
  const beard = (x, y, s, c) => at(x, y, s, `<path d="M-8.300 -30C-9 -20 -5 -14 0 -13C5 -14 9 -20 8.300 -30C6 -26 3 -28.500 0 -28.500S-6 -26 -8.300 -30Z" fill="${c}"/><path d="M-1.800 -26Q0 -24.800 1.800 -26" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>`);
  const coat = (x, y, s) => at(x, y, s, `<path d="M-6.500 -23.500Q-8 -14 -7.500 -7H-1L0 -20L1 -7H7.500Q8 -14 6.500 -23.500L2.500 -24L0 -20L-2.500 -24Z" fill="${WHITE}"/><path d="M1 -7H7.500Q8 -14 6.500 -23.500L4.500 -23.800Q5.500 -14 4.500 -7Z" fill="#dfe4e4"/>`);
  add('mg-darwin-1880', '320 250', '1880ねんにダーウィンおやこが、じゅうりょくにあわせてまがるうごきとまわるうごきがだいじだとかんがえた。2005ねんに、じゅうりょくをかんじるさいぼうがないとまきつけないことがたしかめられた', `${bg(250, '#c9b391')}<path d="M160 0H320V250H160Z" fill="#d5e4e6"/>
    <rect x="96" y="62" width="50" height="62" rx="2" fill="#8a6239"/><path d="M100 66H119V92H100ZM123 66H142V92H123ZM100 96H119V120H100ZM123 96H142V120H123Z" fill="#cfe0d2"/><rect x="172" y="62" width="60" height="5" rx="2" fill="#8d9ca4"/>${['#7fb8a0', '#e5b844', '#6a98bd'].map((c, i) => `<path d="M${180 + i * 16} 46H${188 + i * 16}V52L${191 + i * 16} 62H${177 + i * 16}L${180 + i * 16} 52Z" transform="translate(0 0)" fill="${c}" opacity=".85"/>`).join('')}
    <path d="M0 176H160V250H0Z" fill="#8a6239"/><path d="M160 176H320V250H160Z" fill="#a9bdc2"/>
    ${person(36, 182, 1.900, { hair: '#e4dfd3', top: '#4c4a4c', bottom: '#5d574f' })}${beard(36, 182, 1.900, '#f3efe6')}${person(78, 182, 1.900, { hair: '#6d4a34', top: '#6b5a48', bottom: '#4c4a4c' })}${beard(78, 182, 1.900, '#7d573d')}
    ${wound(124, 154, 108, 6, 2.500, rod(124, 100, 158, 5), 4)}${leaf(140, 130, .3, 80)}${leaf(110, 144, .28, -80)}${pot(124, 178, .5)}
    ${person(196, 182, 1.900, { hair: '#3f3632', top: '#6a98bd' })}${coat(196, 182, 1.900)}${person(238, 182, 1.900, { hair: '#4a3a32', long: true, top: '#c9634e' })}${coat(238, 182, 1.900)}
    ${rod(286, 104, 156, 5)}${line('M284 154C280 138 266 140 266 152V162M288 154C292 138 306 140 306 152V162', VINE, 4)}${pot(286, 178, .5)}${leaf(266, 164, .28, 180)}${leaf(306, 164, .28, 180)}
    <path d="M0 178H160V186H0Z" fill="#b98d5f"/><path d="M160 178H320V186H160Z" fill="#eef3f3"/>
    ${tag(160, 18, 'しょうこが みつかるまで 125ねん', null, null, 12)}${tag(56, 44, '1880ねん', null, null, 13)}${tag(268, 44, '2005ねん', null, null, 13)}
    ${T(80, 208, 'ダーウィン おやこ', 13, '#fff8ea')}${T(80, 232, '「だいじ だろう」', 12.500, '#fff8ea')}${T(240, 208, 'とうほく だいがく など', 12)}${T(240, 232, '「ないと まきつけない」', 12)}<path d="M150 214L162 220L150 226Z" fill="#e5b844"/>`);

  // ---------- ほそい ひもと ふとい はしら ----------
  add('mg-thin-thick', '320 250', 'つるは、いとのようにほそいものにはまきつけるが、ふといはしらにはまきつけないことがある', `${bg(250, '#dbe9d8')}<path d="M0 150Q100 136 190 146T320 142V212H0Z" fill="#a9cb8d"/><rect width="320" height="26" fill="#8a6239"/><rect y="20" width="320" height="8" fill="#6f4d2c"/><rect y="204" width="320" height="46" fill="#cbb48c"/><rect y="204" width="320" height="5" fill="#dfcaa3"/>
    ${line('M78 28V206', '#f6eedb', 2.500)}${wound(78, 204, 40, 6.500, 5, line('M78 28V206', '#f6eedb', 2.500), 6)}${line('M72 170L52 166M84 136L104 130M72 102L54 94M84 66L102 60', STEM, 3.500)}${leaf(40, 164, .6, -78)}${leaf(116, 126, .6, 72)}${leaf(42, 90, .56, -68)}${leaf(112, 56, .5, 70)}
    <rect x="198" y="26" width="76" height="182" fill="#b98458"/><path d="M246 26H274V208H246Z" fill="#99663e"/><path d="M198 26H208V208H198Z" fill="#cf9f74"/>${line('M222 40V120M232 90V190M256 50V140M216 150V196', '#a5744a', 2)}<rect x="190" y="200" width="92" height="12" rx="3" fill="#a9b0ab"/><rect x="190" y="206" width="92" height="6" rx="3" fill="#8b958f"/>
    ${line('M158 212C158 176 172 152 200 132C214 122 224 110 220 92C218 82 208 80 204 88', VINE, 7)}${line('M160 188L140 180M178 152L164 136', STEM, 4)}${leaf(128, 178, .56, -74)}${leaf(158, 124, .54, -30)}${T(238, 84, '？', 20, WHITE, 'middle', 700)}
    ${tag(78, 226, 'ほそい ひも：まきつける', null, null, 11.500)}${tag(238, 226, 'ふとい はしら：にがて', null, null, 11.500)}`);

  // ---------- みて みよう ----------
  const top = (x, y, s, o) => person(x, y, s, o);
  add('mg-look-direction', '320 240', 'しちゅうにまきついたつるを、うえからのぞいて、どっちまわりにまいているかみる', `${yard(240, 186)}${cloud(44, 34, .8)}
    ${shadow(56, 222, 30, 5, .18)}${shadow(118, 222, 34, 5, .18)}
    ${top(56, 220, 3.100, { top: '#e5b844', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L9 -14" stroke="#e5b844" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="9.400" cy="-12.600" r="1.800" fill="#f3cfae"/>' })}
    ${wound(118, 188, 138, 9, 2.500, rod(118, 128, 190, 8), 5)}${leaf(136, 164, .42, 80)}${leaf(102, 176, .38, -80)}${pot(118, 220, .74)}
    ${line('M72 126Q104 100 116 120', '#c97f3e', 3, ' stroke-dasharray="5 5"')}<path transform="translate(117 121) rotate(66)" d="M-3 -6L9 0L-3 6Z" fill="#c97f3e"/>
    <path d="M124 128L170 76V178L124 134Z" fill="${WHITE}" opacity=".55"/><circle cx="230" cy="122" r="70" fill="${WHITE}"/><circle cx="230" cy="122" r="65" fill="#e0c69c"/>${potTop(230, 122, 58)}${leaf(196, 96, .46, -56)}${leaf(236, 168, .44, 176)}${ring(230, 122, 32, -1, -20, 290, VINE, 7, 10)}${poleTop(230, 122, 10)}
    ${tag(110, 78, 'うえから のぞく', null, null, 12)}${tag(230, 30, 'どっち まわり？', null, null, 13)}`);

  const tip = (x, f) => { const s = f; return `${rod(x, 104, 196, 8)}${wound(x, 186, 124, 11, 2.500, rod(x, 104, 190, 8), 6)}<g transform="translate(${x} 0) scale(${s} 1)">${line('M0 124C10 112 -4 104 2 92C6 80 24 76 44 80', VINE, 6)}${line('M40 79Q48 80 52 84', '#8cc66e', 5)}</g>${leaf(x + 26, 156, .46, 80)}${leaf(x - 26, 168, .46, -80)}${pot(x, 224, .82)}`; };
  add('mg-look-tip', '320 262', 'まだまきついていないつるのさきが、どっちをむいているかおぼえておき、しばらくしてからもういちどみると、むきがかわっている', `${bg(262, '#cfe4e6')}<path d="M164 0H320V262H164Z" fill="#dcebd9"/><path d="M0 176Q80 166 156 172V262H0ZM164 172Q250 164 320 170V262H164Z" fill="#a9cb8d"/><path d="M0 206H156V262H0ZM164 206H320V262H164Z" fill="#d6b98c"/><rect x="156" width="8" height="262" fill="${WHITE}"/>
    ${shadow(76, 226, 38, 5, .18)}${tip(76, 1)}${shadow(244, 226, 38, 5, .18)}${tip(244, -1)}
    ${clock(28, 32, 16, 9, 0)}${clock(192, 32, 16, 10, 30)}
    ${line('M198 66Q244 44 284 66', '#c97f3e', 3, ' stroke-dasharray="6 5"')}<path transform="translate(198 66) rotate(150)" d="M-2 -7L11 0L-2 7Z" fill="#c97f3e"/>${line('M284 78Q266 74 248 88', VINE, 5, ' opacity=".28"')}
    ${tag(74, 32, 'いま', null, null, 13)}${tag(262, 32, 'しばらく あと', null, null, 12)}${tag(160, 244, 'さきの むきが かわったかな？', null, null, 13)}`);

  // くろい くさびがたの たね
  const seed = (x, y, r, s = 1) => at(x, y, s, '<ellipse cx="3" cy="13" rx="15" ry="4" fill="#2a2924" opacity=".16"/><path d="M-13 9C-15 -5 -5 -15 5 -14C14 -11 15 2 11 11Q-1 16 -13 9Z" fill="#3f3632"/><path d="M5 -14C14 -11 15 2 11 11Q6 13 1 13C6 4 7 -6 5 -14Z" fill="#2b2523"/><path d="M-8 -2Q-6 -8 0 -10" stroke="#86766c" stroke-width="2.600" fill="none" stroke-linecap="round"/>', r);
  add('mg-seed-no', '320 220', 'あさがおのたねは、くすりのげざいのざいりょうで、たべものにはつかえない。くちにいれない', `${bg(220, '#e3ead8')}<circle cx="232" cy="92" r="82" fill="#eef2e6"/><rect y="164" width="320" height="56" fill="#c99f6c"/><rect y="164" width="320" height="7" fill="#e0bd8e"/>
    <path d="M176 164C178 140 200 134 226 134S276 140 278 164Z" fill="#6a98bd"/><path d="M256 137C270 142 277 150 278 164H254Z" fill="#547fa3"/><rect x="216" y="122" width="22" height="18" rx="6" fill="#e3b893"/>
    <circle cx="227" cy="88" r="42" fill="#f3cfae"/><path d="M262 66A42 42 0 0 1 204 123C240 126 262 100 262 66Z" fill="#e9bf9b"/><path d="M183 90C178 54 200 38 228 38S276 54 271 90C264 74 250 66 232 67C212 68 192 72 183 90Z" fill="#5a4334"/><circle cx="212" cy="92" r="4" fill="${INK}"/><circle cx="242" cy="92" r="4" fill="${INK}"/><circle cx="200" cy="104" r="7" fill="#e3aab2" opacity=".8"/><circle cx="254" cy="104" r="7" fill="#e3aab2" opacity=".8"/>${line('M220 111H234', INK, 2.500)}
    ${shadow(82, 180, 62, 6, .2)}<ellipse cx="80" cy="170" rx="62" ry="15" fill="${WHITE}"/><ellipse cx="80" cy="168" rx="48" ry="9" fill="#dfe5e4"/>
    ${seed(54, 160, -12, .9)}${seed(106, 160, 20, .9)}${seed(80, 156, 4, 1.050)}
    ${line('M100 134Q124 106 150 104', '#8d7b5c', 3.500, ' stroke-dasharray="6 6"')}<path d="M150 97L163 104L150 111Z" fill="#8d7b5c"/>${line('M112 100L140 128M140 100L112 128', WHITE, 11)}${line('M112 100L140 128M140 100L112 128', '#c9634e', 6.500)}
    ${tag(80, 202, 'あさがおの たね', null, null, 13)}${tag(228, 196, 'くちに いれない', null, null, 13)}${tag(72, 70, 'たべものでは ない', null, null, 12)}`);
  // ---------- くらく なってから 10じかん ----------
  const lab = (h, y, w = '#dfe7e2') => `${bg(h, w)}<rect y="${y}" width="320" height="${h - y}" fill="#c39a69"/><rect y="${y}" width="320" height="7" fill="#dcba8c"/>`;
  const sprig = (x, y, s, top) => at(x, y, s, `${line('M0 -40V-62', STEM, 6)}${leaf(-20, -56, .56, -62)}${leaf(20, -54, .56, 62)}${top}${pot(0, 0, .8)}`);
  add('asa-f-dark10', '320 236', 'うえきばちを くらい ところへ うごかしたり、くらい はこを かぶせたり する じっけんから、くらく なってから 10じかんごに はなが ひらく ことが わかった', `${lab(236, 184)}<path d="M0 0H320V26H0Z" fill="#cfdad4"/>
    ${shadow(56, 202, 32, 5, .18)}${sprig(56, 200, .9, bud(0, -58, .56))}
    <path d="M20 46H92V94H20Z" fill="#7a5a40"/><path d="M20 46H92V88H20Z" fill="#94704f"/><path d="M76 46H92V88H76Z" fill="#7f5e41"/><path d="M50 46H60V88H50Z" fill="#b08a62"/><path d="M20 88H92V94H20Z" fill="#4a3627"/>${arrow(106, 118, 180, 20, '#c97f3e', 7)}
    ${shadow(163, 202, 48, 6, .22)}<rect x="118" y="80" width="90" height="122" rx="3" fill="#94704f"/><path d="M194 80H205Q208 80 208 83V199Q208 202 205 202H194Z" fill="#7f5e41"/><rect x="126" y="89" width="66" height="106" fill="#2f3850"/>${sprig(159, 194, .76, bud(0, -58, .56))}<rect x="126" y="89" width="66" height="106" fill="#2f3850" opacity=".45"/>
    ${next(107, 156)}${next(219, 156)}
    ${shadow(270, 202, 32, 5, .18)}${sprig(270, 200, .9, horn(0, -58, .72))}
    ${tag(62, 26, 'はこを かぶせる', null, null, 12)}${clock(160, 34, 15, 4, 0)}${tag(162, 66, '10じかん', null, null, 13)}${tag(270, 66, 'ひらいた', null, null, 13)}${T(160, 225, 'くらく なってから 10じかんご', 13)}`);

  // ---------- あさがおと ひまわり ----------
  const sunflower = (x, y, s) => at(x, y, s, `<g transform="scale(.62 1)">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${f1(i * 22.5)})" d="M-8 -24Q-9 -42 0 -52Q9 -42 8 -24Z" fill="${i % 2 ? '#d99a32' : '#f2c84b'}"/>`).join('')}</g><ellipse cx="7" rx="18" ry="29" fill="#8a5a38"/><path d="M14 -26C28 -12 28 14 12 28C-2 30 -6 18 -8 10C8 20 18 -6 14 -26Z" fill="#6d4429"/>${dots('#a88446', [[6, -14, 2], [12, -4, 2], [4, 0, 2], [10, 10, 2], [2, 12, 2]])}`);
  const inner = (x, y) => `<circle cx="${x}" cy="${y}" r="21" fill="${WHITE}" opacity=".35"/>${clock(x, y, 14, 4, 0)}`;
  add('asa-f-sunflower-same', '320 256', 'あさがおも ひまわりも、からだの なかで じかんを はかって うごく', `<defs><linearGradient id="f-asa-f-sunflower-same-x"><stop offset="0" stop-color="#4a5a86"/><stop offset=".55" stop-color="#8d8fb4"/><stop offset="1" stop-color="#f2c79a"/></linearGradient></defs>${bg(256, 'url(#f-asa-f-sunflower-same-x)')}${dots('#f7e9b8', [[24, 60, 1.500], [58, 48, 1.300], [150, 62, 1.400], [128, 96, 1.300]])}<circle cx="316" cy="166" r="24" fill="#f7dc8e"/><path d="M0 170Q90 158 180 166T320 160V256H0Z" fill="#6d9a6a"/><path d="M0 202H320V256H0Z" fill="#5c4738"/>
    ${rod(80, 56, 204, 9)}${wound(80, 202, 74, 12, 4, rod(80, 56, 204, 9), 6)}${leaf(42, 188, .6, -76)}${leaf(120, 178, .56, 70)}${leaf(42, 120, .56, -70)}${flower(106, 98, 1)}
    ${line('M226 206C230 170 224 130 226 100', '#5f974f', 9)}${at(226, 176, 1, '<path d="M0 0C-12 -22 -34 -24 -46 -14C-38 4 -16 10 0 0Z" fill="#6ba55a"/><path d="M0 0C-16 -8 -32 -14 -46 -14C-38 4 -16 10 0 0Z" fill="#528a45"/><path d="M0 -4C12 -26 34 -28 46 -18C38 0 16 6 0 -4Z" fill="#6ba55a"/><path d="M0 -4C16 -10 32 -18 46 -18C38 0 16 6 0 -4Z" fill="#528a45"/>')}${sunflower(232, 92, .92)}
    ${inner(80, 158)}${inner(226, 154)}${line('M272 100H292', '#8a4f2c', 4)}<path transform="translate(292 100)" d="M-1 -8L13 0L-1 8Z" fill="#8a4f2c"/>
    ${tag(160, 22, 'からだの なかの とけい', null, null, 13)}${tag(80, 214, 'あさがお', null, null, 12)}${tag(236, 214, 'ひまわり', null, null, 12)}${T(80, 243, 'くらく なって 10じかん', 12, '#fff8ea')}${T(240, 243, 'よるの うちに ひがしへ', 12, '#fff8ea')}`);

  // ---------- ひるの ながさと 10じかん（1めもり 12 = 1じかん） ----------
  const moon = (x, y, s) => at(x, y, s, '<path d="M-4 -19A19 19 0 1 0 14 11A23 23 0 0 1 -4 -19Z" fill="#f7e9b8"/>');
  add('asa-f-box', '320 220', 'ひるの ながさが 11じかんより ながいと、くらく なりはじめてから やく 10じかんめに はなが ひらいた（にいがただいがく）', `<path d="M0 0H172V220H0Z" fill="#cfe4e6"/><path d="M172 0H320V220H172Z" fill="#39476a"/>${sun(84, 62, 15)}${cloud(136, 82, .7)}${moon(222, 66, .8)}${dots('#f7e9b8', [[190, 88, 1.400], [252, 48, 1.600], [300, 56, 1.500], [188, 48, 1.300], [262, 92, 1.300]])}
    <path d="M0 136Q80 126 172 134V220H0Z" fill="#a9cb8d"/><path d="M172 134Q250 126 320 132V220H172Z" fill="#46604f"/>
    ${line('M30 152V118M112 152V118', STEM, 4)}${bud(30, 122, .3)}${bud(112, 122, .4)}${leaf(18, 142, .34, -64)}${leaf(124, 142, .34, 64)}${line('M206 152V118M292 152V126', STEM, 4)}${bud(206, 122, .48)}${leaf(194, 142, .34, -64)}${leaf(279, 144, .34, -64)}${horn(292, 128, .62)}
    <rect x="16" y="152" width="156" height="24" fill="#f4d978"/><rect x="16" y="152" width="156" height="6" fill="#fae9a8"/><rect x="172" y="152" width="132" height="24" fill="#232c46"/><rect x="172" y="152" width="132" height="5" fill="#4b5a82"/>
    <path d="M172 180V196M292 180V196" stroke="#f3e3bd" stroke-width="2"/>${line('M178 188H284', '#f3e3bd', 2.500)}<path d="M292 188L282 182V194ZM173 188L183 182V194Z" fill="#f3e3bd"/>
    ${tag(96, 24, 'ひるが 11じかんより ながい', null, null, 11.500)}${tag(232, 206, 'やく 10じかん', null, null, 12)}${tag(278, 24, 'ひらいた', null, null, 12)}`);

  // ---------- 7がつと 10がつ ----------
  const fence = (x, y, h, c = '#8a6a4c') => line(`M${x} ${y}H${x + 156}M${x} ${y + 32}H${x + 156}M${x + 22} ${y - 14}V${y + h}M${x + 78} ${y - 14}V${y + h}M${x + 134} ${y - 14}V${y + h}`, c, 6);
  add('asa-f-season', '320 236', '7がつ ちゅうじゅんごろは よあけに さくが、10がつには よなかの 1じはんごろに さきはじめる', `<defs><linearGradient id="f-asa-f-season-x" x2="0" y2="1"><stop offset="0" stop-color="#8fa5cc"/><stop offset=".7" stop-color="#f2c79a"/></linearGradient></defs><rect width="156" height="236" fill="url(#f-asa-f-season-x)"/><rect x="164" width="156" height="236" fill="#2f3a5c"/><circle cx="126" cy="128" r="20" fill="#f7dc8e"/>${moon(298, 76, .72)}${dots('#f7e9b8', [[180, 62, 1.500], [220, 72, 1.400], [254, 60, 1.500], [182, 100, 1.300], [276, 112, 1.400]])}
    <path d="M0 134Q70 124 156 132V236H0Z" fill="#8bb078"/><path d="M164 132Q240 124 320 130V236H164Z" fill="#3f5648"/>${fence(0, 154, 62)}${fence(164, 154, 62, '#64503f')}<path d="M0 206H156V236H0ZM164 206H320V236H164Z" fill="#5c4738"/>
    ${line('M-4 182C30 168 40 194 78 180S130 170 156 184M78 180V134M164 184C196 168 206 194 242 180S294 170 320 182M242 180V134', STEM, 5)}${leaf(26, 182, .62, -10)}${leaf(118, 184, .62, 12)}${leaf(190, 184, .62, -12)}${leaf(286, 184, .62, 10)}${horn(78, 142, 1)}${horn(242, 142, 1)}<rect x="156" width="8" height="236" fill="${WHITE}"/>
    ${clock(196, 114, 14, 1, 30)}
    ${tag(36, 22, '7がつ', null, null, 13)}${tag(204, 22, '10がつ', null, null, 13)}${tag(40, 48, 'よあけ', null, null, 13)}${tag(228, 50, 'よなかの 1じはん', null, null, 12)}`);

  // ---------- すずしいと はやい ----------
  const thermo = (x, y, l, c) => `<rect x="${x - 7}" y="${y - 40}" width="14" height="52" rx="7" fill="${WHITE}"/><circle cx="${x}" cy="${y + 14}" r="11" fill="${WHITE}"/><circle cx="${x}" cy="${y + 14}" r="7.500" fill="${c}"/>${line(`M${x} ${y + 12}V${y - l}`, c, 5)}${line(`M${x + 3} ${y - 28}h3M${x + 3} ${y - 18}h3M${x + 3} ${y - 8}h3`, '#8d9ca4', 1.400)}`;
  const nightRow = (y, w, c, d) => `${line(`M66 ${y}V${y - 18}M${66 + w} ${y}V${y - 18}`, STEM, 4)}${bud(66, y - 14, .46)}${leaf(54, y - 4, .3, -64)}${horn(66 + w, y - 12, .6)}${leaf(54 + w, y - 4, .3, -64)}<rect x="66" y="${y}" width="${w}" height="15" fill="${c}"/><rect x="66" y="${y + 10}" width="${w}" height="5" fill="${d}"/>`;
  add('asa-f-cool', '320 250', 'くらく なってから ひらくまでの じかんは、きせつが すすむと みじかく なる。よるの おんどが ひくいほど はやく ひらく', `<path d="M0 0H320V128H0Z" fill="#4c5580"/><path d="M0 128H320V250H0Z" fill="#2f3f60"/><path d="M0 94Q90 86 180 92T320 88V128H0Z" fill="#4a6b55"/><path d="M0 200Q90 192 180 198T320 194V250H0Z" fill="#6f6a48"/>${dots('#f7e9b8', [[28, 30, 1.400], [118, 48, 1.500], [170, 62, 1.300], [212, 44, 1.500], [30, 146, 1.500], [116, 160, 1.400], [160, 146, 1.400], [262, 150, 1.300]])}
    ${nightRow(102, 184, '#e09d62', '#c27f47')}${nightRow(208, 138, '#7fa9cf', '#5a86b0')}
    ${thermo(298, 84, 30, '#c9634e')}${thermo(298, 190, 8, '#6a98bd')}
    ${tag(160, 18, 'くらく なってから ひらくまで', null, null, 12.500)}${tag(25, 106, 'なつ', null, null, 12.500)}${tag(25, 212, 'あき', null, null, 12.500)}${tag(256, 236, 'すずしいと はやい', null, null, 12)}`);

  // ---------- ねじれが ほどけて ひらく ----------
  add('asa-f-twist', '320 240', 'つぼみは、つるの ひだりまきと はんたいの みぎまきに ねじれて いる。その ねじれが ほどけるように して はなが ひらく', `${bg(240, '#f3e3bd')}<circle cx="270" cy="50" r="80" fill="#f8eccd"/><path d="M0 192Q90 182 180 190T320 184V240H0Z" fill="#a9cb8d"/>
    ${wound(30, 214, 34, 12, 5, rod(30, 24, 216, 9), 6)}${line('M36 178Q60 176 92 180T170 184T268 182M92 180V156M178 184V156M264 182V156', STEM, 5)}${leaf(62, 192, .5, 160)}${leaf(134, 170, .5, 10)}${leaf(222, 194, .5, 176)}${leaf(300, 176, .5, 60)}
    ${bud(92, 158, 1.050)}${half(178, 158, 1.050)}${horn(264, 158, 1.180)}
    ${next(131, 116)}${next(212, 124)}
    ${tag(98, 22, 'つるは ひだりまき', 42, 61, 11.500)}${tag(114, 50, 'つぼみは みぎまき', 92, 85, 11.500)}${tag(94, 218, 'ねじれた つぼみ', null, null, 12.500)}${tag(250, 218, 'ほどけて ひらく', null, null, 12.500)}`);

  // ---------- ひるごろ しぼむ ----------
  const wilt = (x, y, s) => at(x, y, s, `<path d="M-5 -8C-9 -26 -14 -34 -19 -40C-25 -50 -14 -58 -6 -53C0 -60 11 -58 13 -51C23 -50 22 -38 15 -34C10 -28 8 -18 5 -8Z" fill="#8a74bd"/><path d="M13 -51C23 -50 22 -38 15 -34C10 -28 8 -18 5 -8H0C4 -24 10 -40 13 -51Z" fill="#6b56a0"/><path d="M-14 -46Q-6 -40 -4 -26M-2 -50Q2 -42 1 -24M9 -47Q8 -40 5 -30" stroke="#c5b6e0" stroke-width="2.500" fill="none" stroke-linecap="round"/>${calyx}`, 14);
  const sag = (x, y, s) => at(x, y, s, `<path d="M-5 -8C-7 -30 -14 -42 -30 -46Q-34 -56 -22 -58Q-12 -68 0 -61Q14 -68 22 -58Q34 -56 29 -46C14 -42 7 -30 5 -8Z" fill="#8a74bd"/><path d="M22 -58Q34 -56 29 -46C14 -42 7 -30 5 -8H-1C2 -34 10 -46 22 -58Z" fill="#6b56a0"/><path d="M-22 -58Q-12 -68 0 -61Q14 -68 22 -58Q12 -50 0 -51Q-12 -50 -22 -58Z" fill="#a593d0"/><path d="M-6 -56L6 -56L0 -52Z" fill="${WHITE}"/>${calyx}`);
  add('asa-f-noon', '320 236', 'にほんの だいひょうてきな ひんしゅの ムラサキでは、そうちょうに ひらいた はなが、ひるごろには しぼんで いる', `<defs><linearGradient id="f-asa-f-noon-x"><stop offset="0" stop-color="#f4d6b4"/><stop offset=".45" stop-color="#d4e6ea"/><stop offset="1" stop-color="#a9d2e6"/></linearGradient></defs>${bg(236, 'url(#f-asa-f-noon-x)')}<path d="M21 88Q110 34 262 30" stroke="${WHITE}" stroke-width="3" fill="none" stroke-dasharray="6 6"/>${sun(21, 88, 12)}${sun(278, 32, 15)}
    <path d="M0 150Q80 140 160 148T320 144V236H0Z" fill="#a9cb8d"/>${line('M0 164H320M0 190H320M18 144V210M110 144V210M212 144V210M302 144V210', '#c99a62', 6)}<path d="M0 206H320V236H0Z" fill="#a37c5b"/>
    ${line('M-4 186C24 172 40 194 64 184S130 172 160 184S224 196 256 182S300 172 324 184M64 184V160M160 184V156M256 182V156', STEM, 5)}${leaf(32, 186, .62, -12)}${leaf(110, 180, .6, 8)}${leaf(206, 188, .62, -8)}${leaf(292, 182, .58, 14)}
    ${horn(64, 164, 1, PURPLE)}${sag(160, 162, .94)}${wilt(256, 162, .94)}${next(112, 124)}${next(208, 124)}
    ${tag(32, 46, 'あさ', null, null, 13)}${tag(236, 62, 'ひる', null, null, 13)}${tag(64, 220, 'ひらく', null, null, 12)}${tag(256, 220, 'しぼむ', null, null, 12)}`);

  // ---------- よるが ながく なると はなめ ----------
  const budlet = (x, y, s, r = 0) => at(x, y, s, `<path d="M-5 -4C-9 -14 -5 -26 0 -30C5 -26 9 -14 5 -4Z" fill="#b9d79a"/><path d="M0 -30C5 -26 9 -14 5 -4H1C5 -14 4 -24 0 -30Z" fill="#8fbd76"/><path d="M-6 2C-12 -4 -11 -14 -8 -17L0 -8L8 -17C11 -14 12 -4 6 2Z" fill="${STEM}"/>`, r);
  add('asa-f-shortday', '320 246', 'あさがおは「たんじつしょくぶつ」。ひるの ながさが よるの ながさより みじかい きせつに なると、はなの め（はなめ）を つくる', `${bg(246, '#5b6590')}${dots('#f7e9b8', [[24, 30, 1.500], [170, 24, 1.500], [300, 90, 1.400], [180, 70, 1.300], [290, 30, 1.400], [16, 130, 1.300]])}<path d="M0 176Q90 164 180 172T320 166V246H0Z" fill="#4a6b55"/><path d="M0 208H320V246H0Z" fill="#5c4738"/>
    <circle cx="88" cy="104" r="66" fill="${WHITE}"/><circle cx="88" cy="104" r="61" fill="#2b3553"/><path d="M88 104L29.100 88.200A61 61 0 0 1 146.900 88.200Z" fill="#f4d978"/><circle cx="88" cy="70" r="15" fill="#fbeeb8"/><circle cx="88" cy="70" r="10" fill="#e09a4a"/>${moon(70, 134, .7)}${dots('#f7e9b8', [[108, 126, 2], [122, 112, 1.600], [94, 150, 1.600], [48, 116, 1.500]])}
    ${wound(244, 206, 60, 12, 4, rod(244, 44, 210, 9), 6)}${line('M254 176L276 170M234 158L212 154M254 104L274 98M234 122L214 116', STEM, 4)}${leaf(288, 166, .66, 76)}${leaf(198, 152, .66, -76)}${leaf(286, 92, .6, 70)}${leaf(202, 112, .6, -70)}
    ${budlet(264, 164, .72, 24)}${budlet(262, 92, .72, 24)}${budlet(225, 146, .72, -24)}${budlet(228, 108, .72, -24)}
    ${tag(88, 22, 'ひるは みじかい', null, null, 12)}${tag(88, 188, 'よるが ながい', null, null, 13)}${tag(240, 228, 'はなめが できる', null, null, 12.500)}${tag(236, 24, 'はなめ', 266, 78, 12)}`);

  // ---------- ふたば ----------
  const coty = `${line('M0 0C2 -18 -1 -36 0 -52', '#86bb5c', 6)}<path id="_" d="M0 -50C-10 -64 -30 -72 -46 -62C-42 -54 -42 -50 -52 -44C-40 -32 -14 -34 0 -50Z" fill="#62a578"/><path d="M0 -50C-18 -50 -32 -52 -43 -53C-42 -50 -46 -47 -52 -44C-40 -32 -14 -34 0 -50Z" fill="#4c8a62"/><path d="M0 -50C10 -64 30 -72 46 -62C42 -54 42 -50 52 -44C40 -32 14 -34 0 -50Z" fill="#6bb083"/><path d="M0 -50C18 -50 32 -52 43 -53C42 -50 46 -47 52 -44C40 -32 14 -34 0 -50Z" fill="#4c8a62"/><path d="M0 -50Q-20 -56 -40 -53M0 -50Q20 -56 40 -53" stroke="#a9d3a0" stroke-width="2" fill="none" stroke-linecap="round"/>`.replace(' id="_"', '');
  const seedling = (x, y, s, b = '') => at(x, y, s, `${coty}${b}`);
  add('asa-f-futaba', '320 250', 'めが でた ときから ひるを みじかく して おくと、ふたばの まま、さきに はなめを つくる ことも できる', `${bg(250, '#33405f')}<path d="M0 0H320V20H0Z" fill="#26304a"/><path d="M74 20H246L284 178H36Z" fill="#46557a"/><rect x="96" y="14" width="128" height="11" rx="4" fill="#8d9ca4"/><rect x="106" y="23" width="108" height="5" rx="2.500" fill="#c9cfd4"/><rect y="180" width="320" height="70" fill="#a37c5b"/><rect y="180" width="320" height="6" fill="#bd9470"/>
    ${shadow(160, 208, 62, 6, .24)}${seedling(160, 164, 1.350, budlet(0, -52, 1))}${line('M160 164V160', '#86bb5c', 8)}${pot(160, 206, 1.080)}<ellipse cx="160" cy="157" rx="37" ry="3.500" fill="#6b4d3a"/>${line('M160 158V140', '#86bb5c', 8)}
    ${moon(38, 70, .7)}
    ${tag(258, 56, 'はなめ', 163, 70, 13)}${tag(60, 128, 'ふたばの まま', 104, 102, 12.500)}${tag(160, 230, 'ひるを みじかく すると', null, null, 12)}`);

  add('asa-f-violet', '320 230', 'にほんアサガオの ムラサキかぶは、ふたばが ひらいた ばかりの めばえに、16じかんくらいの ながい くらい じかんを 1かい あたえるだけで はなを つけさせられる', `${lab(230, 172, '#e6e2ee')}<path d="M0 0H320V40H0Z" fill="#d9d3e6"/>
    ${shadow(50, 188, 30, 4, .18)}${seedling(50, 150, .72)}${pot(50, 187, .72)}
    ${shadow(158, 190, 54, 5, .22)}<rect x="108" y="66" width="104" height="122" rx="6" fill="#7d8d96"/><path d="M200 66H206Q212 66 212 72V182Q212 188 206 188H200Z" fill="#5d6c75"/><rect x="116" y="74" width="84" height="106" rx="3" fill="#2a334d"/>${seedling(158, 146, .62)}${pot(158, 178, .62)}<rect x="116" y="74" width="84" height="106" rx="3" fill="#2a334d" opacity=".42"/>
    ${next(91, 130)}${next(223, 130)}
    ${shadow(270, 188, 30, 4, .18)}${seedling(270, 150, .72)}${line('M270 114V104', '#86bb5c', 4)}${flower(270, 92, .7, PURPLE)}${pot(270, 187, .72)}
    ${tag(158, 22, 'ムラサキかぶ', null, null, 13)}${tag(50, 80, 'めばえ', null, null, 12)}${tag(158, 52, '16じかん × 1かい', null, null, 11.500)}${tag(158, 92, 'くらい', null, null, 11.500)}${tag(270, 54, 'はなが つく', null, null, 12)}${T(160, 215, 'ながい くらい じかんを 1かいだけ', 13)}`);

  // ---------- ゆうがたと つぎの あさ ----------
  const kid = (x) => person(x, 214, 2.300, { long: true, top: '#c9634e', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-4 -14.500M6 -21.500L4 -14.500" stroke="#b4543f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-2" cy="-13.500" r="1.900" fill="#f3cfae"/><circle cx="2" cy="-13.500" r="1.900" fill="#f3cfae"/>' });
  add('asa-f-look', '320 250', 'ゆうがた、つぼみの ねじれた さきを みて、つぎの あさ おなじ はなが ひらいて いるか みる。さわらず みるだけ', `<rect width="156" height="250" fill="#efbd8e"/><rect x="164" width="156" height="250" fill="#cfe4ee"/><circle cx="24" cy="146" r="20" fill="#f6dc9a"/>${sun(298, 66, 12)}${cloud(196, 66, .6)}<path d="M0 156Q70 146 156 154V250H0Z" fill="#8fae74"/><path d="M164 154Q240 146 320 152V250H164Z" fill="#a9cb8d"/><path d="M0 204H156V250H0ZM164 204H320V250H164Z" fill="#c9a878"/>
    ${shadow(44, 215, 24, 4, .18)}${kid(44)}${shadow(208, 215, 24, 4, .18)}${kid(208)}
    ${[112, 276].map(x => `${shadow(x, 215, 32, 4, .18)}${wound(x + 14, 176, 78, 8, 3, rod(x + 14, 68, 178, 7), 4)}${line(`M${x + 8} 160Q${x - 12} 156 ${x - 10} 136`, STEM, 4)}${leaf(x + 28, 158, .4, 76)}${pot(x, 213, .8)}`).join('')}
    ${bud(102, 142, .74)}${horn(266, 140, .74)}
    ${line('M68 118L84 104M232 118L242 112', '#fffdf8', 2.500, ' stroke-dasharray="4 4"')}<rect x="156" width="8" height="250" fill="${WHITE}"/>
    ${tag(50, 24, 'ゆうがた', null, null, 13)}${tag(220, 24, 'つぎの あさ', null, null, 13)}${tag(160, 234, 'さわらず みるだけ', null, null, 13)}`);
})();
