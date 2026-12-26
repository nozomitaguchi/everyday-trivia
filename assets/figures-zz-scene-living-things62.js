// 場面の図：いきもの その62（たんぽぽの話：くきが のびる・わたげの とびかた・れきし）
(() => {
  const { INK, WHITE, T, num, arrow, bg, room, shadow, cloud, sun, drop, person } = window.AHA_SCENE;
  const f1 = n => +n.toFixed(1), D = Math.PI / 180;
  const line = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
  const P = (c, d, o = '') => `<path d="${d}" fill="${c}"${o}/>`;
  const at = (x, y, s, svg, r = 0, f = 1) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s * f} ${s})">${svg}</g>`;
  const use = (id, x, y, s = 1, r = 0) => `<use href="#${id}" transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}"/>`;
  const lb = s => `<g class="lb">${s}</g>`;
  // 字の はば（数字は せまい）
  const wd = s => [...s].reduce((n, c) => n + (c === ' ' ? .35 : /[0-9.]/.test(c) ? .62 : 1), 0);
  const tag = (cx, cy, s, tx, ty, size = 12) => {
    const w = wd(s) * size + 15;
    return lb(`${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 10}" width="${f1(w)}" height="20" rx="10" fill="${WHITE}"/>${T(cx, f1(cy + size * .36), s, size)}`);
  };
  // 2行の名札
  const tag2 = (cx, cy, a, b, tx, ty, size = 12) => {
    const w = Math.max(wd(a), wd(b)) * size + 16;
    return lb(`${tx == null ? '' : `<path d="M${cx} ${cy}L${tx} ${ty}" stroke="${INK}" stroke-width="1.3"/><circle cx="${tx}" cy="${ty}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`}<rect x="${f1(cx - w / 2)}" y="${cy - 18}" width="${f1(w)}" height="36" rx="12" fill="${WHITE}"/>${T(cx, cy - 3, a, size)}${T(cx, cy + 12.5, b, size)}`);
  };
  const pt = (a, r) => `${f1(Math.sin(a * D) * r)} ${f1(-Math.cos(a * D) * r)}`;
  const ring = (n, off, r, c) => P(c, 'M' + Array.from({ length: n }, (_, i) => [[.06, .78], [.2, 1], [.5, .93], [.8, 1], [.94, .78]].map(([t, q]) => pt(off + (i + t) * 360 / n, r * q)).join('L')).join('L') + 'Z');
  // うえから みた はな（半径 50）と、ちいさな はな（半径 9）
  const mf = (c = '#eebb3c', d = '#c98d24') => `${ring(11, 0, 9, c)}<circle r="3.600" fill="${d}"/>`;
  // よこから みた はな。(0, 0) が くきの さき。k=1 そりかえる へん
  const side = (k = 1, c = ['#dda22c', '#eebb3c', '#f6cd55']) => {
    const fan = (n, a, r, col) => P(col, `M0 -12L` + Array.from({ length: n }, (_, i) => { const m = -a + 2 * a * i / (n - 1), w = a / (n - 1) * .8; const q = (t, l) => { const [x, y] = pt(t, l).split(' ').map(Number); return `${x} ${f1(y - 14)}`; }; return `${q(m - w, r)}L${q(m, r * .93)}L${q(m + w, r)}`; }).join('L') + 'Z');
    return `${fan(13, 80, 36, c[0])}${fan(10, 62, 31, c[1])}${fan(7, 42, 26, c[2])}${P('#79aa5c', 'M-12 -18C-14 -6 -9 0 0 1C9 0 14 -6 12 -18Q0 -13 -12 -18Z')}${P('#5b8c45', 'M5 -16L12 -18C14 -6 9 0 0 1C6 -4 7 -10 5 -16Z')}${k
      ? P('#8fc46c', 'M-2 -3C-10 -6 -19 -1 -18 10C-14 4 -10 3 -7 4C-10 8 -9 12 -7 14C-5 8 -2 4 0 2Z') + P('#6fa351', 'M2 -3C10 -6 19 -1 18 10C14 4 10 3 7 4C10 8 9 12 7 14C5 8 2 4 0 2Z')
      : P('#8fc46c', 'M0 2C-8 1 -15 -6 -15 -17C-9 -14 -4 -8 0 2ZM0 2C-4 -4 -6 -10 -4 -16C0 -12 1 -6 0 2Z') + P('#6fa351', 'M0 2C8 1 15 -6 15 -17C9 -14 4 -8 0 2ZM0 2C4 -4 6 -10 4 -16C0 -12 -1 -6 0 2Z')}`;
  };
  const LF = 'M0 0L18 -10L16 -20L34 -20L34 -32L52 -28L54 -40L78 -42L92 -34L84 -24L66 -18L62 -10L46 -10L40 0L24 -2Z';
  // 葉の形は 1枚の図に 1回だけ書く
  const add = (name, box, alt, svg) => {
    const p = `<path d="${LF}" fill`, many = svg.split(p).length > 3;
    window.AHA_SCENE.add(name, box, alt, many ? `<defs><path id="f-${name}-leaf" d="${LF}"/></defs>${svg.replaceAll(p, `<use href="#f-${name}-leaf" fill`)}` : svg);
  };
  const leaf = (x, y, s, r, f, c) => `<path d="${LF}" fill="${c}" transform="translate(${x} ${y}) rotate(${r}) scale(${f1(s * f * 100) / 100} ${s})"/>`;
  const leaves = (x, y, s) => leaf(x, y, s, 0, 1, '#5f974f') + leaf(x, y, s, 0, -1, '#528a45') + leaf(x, y, s, 24, 1, '#6ba55a') + leaf(x, y, s, -24, -1, '#5f974f');
  const STEM = '#7fa565';
  const stem = (d, w = 5) => line(d, STEM, w) + line(d, '#a3c985', f1(w * .3));
  // わたげ ひとつぶ。(0, 0) が けの つけね。L けの ながさ、a ひらく かくど
  const seed = ({ n = 13, a = 78, L = 22, c = WHITE, w = 1.4, b = 26 } = {}) => `${line(`M0 0V${b}`, '#c9b88e', f1(w * 1.1))}${P('#8a6246', `M-2.600 ${b}Q-3.400 ${b + 9} 0 ${b + 15}Q3.400 ${b + 9} 2.600 ${b}Q0 ${b - 4} -2.600 ${b}Z`)}${P('#a87c5a', `M-1.800 ${b}Q-2.400 ${b + 7} -.500 ${b + 11}Q0 ${b + 5} -.300 ${b - 1}Z`)}${line(Array.from({ length: n }, (_, i) => `M0 0L${pt(-a + 2 * a * i / (n - 1), L * (i % 2 ? .82 : 1))}`).join(''), c, w)}<circle r="${f1(w * 1.3)}" fill="#c9b88e"/>`;
  // わたげの たま（半径 r）
  const ball = (r, n = 22, shut = 0) => {
    const k = shut ? [-3, 0, 3] : [-15, -8, 0, 8, 15], i0 = shut ? .5 : .62;
    return `${shut ? '' : `<circle r="${r}" fill="${WHITE}" opacity=".28"/>`}${line(Array.from({ length: n }, (_, i) => `M0 0L${pt(i * 360 / n, r * i0)}`).join(''), '#cdbf9a', 1.1)}${line(Array.from({ length: n }, (_, i) => k.map(q => `M${pt(i * 360 / n, r * i0)}L${pt(i * 360 / n + q, r)}`).join('')).join(''), WHITE, shut ? 1.5 : 1.2)}<circle r="${f1(r * .3)}" fill="#8a6246"/><circle cx="${f1(-r * .06)}" cy="${f1(-r * .07)}" r="${f1(r * .19)}" fill="#a87c5a"/>`;
  };
  const wind = (x, y, l = 60, c = WHITE) => line(`M${x} ${y}q${f1(l * .25)} -7 ${f1(l * .5)} 0t${f1(l * .5)} 0m-6 -6l7 6l-8 5`, c, 3);
  const meadow = (h, y, sky = '#94c3d6', a = '#a3c77f', b = '#86b065') => `${bg(h, sky)}${P(a, `M0 ${y}Q90 ${y - 12} 180 ${y - 4}T320 ${y - 10}V${h}H0Z`)}${P(b, `M0 ${y + 26}Q90 ${y + 18} 190 ${y + 23}T320 ${y + 18}V${h}H0Z`)}`;
  // うずまき。d=1 とけいまわり
  const swirl = (x, y, r, d = 1, c = '#d6edf6', w = 3) => at(x, y, 1, line(Array.from({ length: 27 }, (_, i) => `${i ? 'L' : 'M'}${pt(200 + i * 18, r * (.25 + .75 * i / 26))}`).join(''), c, w) + P(c, `M0 -8L9 0L0 8Z`, ` transform="translate(${pt(308, r)}) rotate(308)"`), 0, d);

  // ========== たんぽぽとは ==========
  add('df-stalk-grow', '320 236', 'はなの ころの くきは みじかい。はなの あと、みが じゅくすと くきが ながく のびて、わたげが たかい ところで かぜを うける', `${meadow(236, 168)}${cloud(120, 30)}
    ${shadow(76, 192, 42)}${stem('M76 188Q78 172 76 154', 7)}${leaves(76, 192, .6)}${at(76, 154, 1.1, side())}
    ${shadow(228, 192, 42)}${stem('M228 188C232 150 226 110 228 66', 6)}${leaves(228, 192, .6)}${at(228, 60, 1, ball(34))}
    ${at(284, 46, .8, seed({ n: 9, w: 1.8 }), 24)}${at(300, 96, .65, seed({ n: 9, w: 1.8 }), 30)}
    ${wind(132, 62, 52)}${wind(258, 26, 48)}
    ${arrow(166, 156, 90, 26, '#e09d62', 9)}
    ${line('M192 66V186M186 66H198M186 186H198', INK, 1.4)}
    ${tag(76, 82, 'はなの ころ', null, null, 13)}${tag(158, 86, 'かぜ')}${tag(276, 142, 'ながく', 230, 130, 13)}
    ${tag(160, 218, 'みが じゅくすと、くきが のびる', null, null, 13)}`);

  add('df-look-head', '320 230', 'さいている たんぽぽを うえから のぞいて、そとがわと まんなかの しょうかを くらべる。おなじ かぶの はなと わたげの くきの たかさも くらべる', `${bg(230, '#86b065')}${P('#79a45a', 'M8 40l5 -14l4 14zM140 28l4 -14l5 14zM12 200l5 -14l4 14zM136 206l4 -14l5 14z')}
    ${[20, 75, 140, 200, 260, 320].map((r, i) => leaf(80, 116, .92, r, 1, i % 2 ? '#5f974f' : '#528a45')).join('')}
    ${shadow(84, 122, 56, 54)}${at(80, 114, 1.12, `${ring(24, 0, 50, '#dda22c')}${ring(22, 7, 43, '#eebb3c')}${ring(18, 3, 34, '#f6cd55')}<circle r="17" fill="#b98a2a"/>${Array.from({ length: 19 }, (_, i) => { const [x, y] = i ? pt(i * (i < 7 ? 60 : 30), i < 7 ? 6 : 12.500).split(' ') : [0, 0]; return `<circle cx="${x}" cy="${y}" r="2.900" fill="${i % 2 ? '#dda22c' : '#cf9a30'}"/>`; }).join('')}`)}
    <circle cx="80" cy="114" r="23" fill="none" stroke="#c9634e" stroke-width="2.600" stroke-dasharray="5 4"/>
    <path d="M160 0H320V230H160Z" fill="#b9dbe2"/><path d="M160 176Q240 164 320 172V230H160Z" fill="#a3c77f"/><path d="M160 194Q240 188 320 192V230H160Z" fill="#86b065"/>
    ${stem('M244 190Q218 176 212 146', 6)}${stem('M246 190C258 150 270 110 270 66')}${leaves(244, 194, .55)}${at(212, 144, .9, side(), -14)}${at(270, 60, 1, ball(30, 20))}
    ${line('M178 114H234M178 30H238', '#c9634e', 1.8, ' stroke-dasharray="4 4"')}${line('M190 188V120M184 126L190 118L196 126M174 188V36M168 42L174 34L180 42', '#c9634e', 2.4)}
    <path d="M158.500 0H161.500V230H158.500Z" fill="${WHITE}"/>
    ${tag(44, 24, 'そとがわ', 62, 72)}${tag(80, 210, 'まんなかは まだ？', 84, 122, 12.5)}${tag(240, 214, 'くきの たかさ くらべ', null, null, 12)}`);

  // ========== わたげは どうして とぶ ==========
  add('df-parts', '320 244', 'たんぽぽの わたげの ひとつぶ。うえに ほそい けが まるく ひろがり、ほそい じくの したに たねが ぶらさがっている', `${meadow(244, 206, '#7fb1c9')}${cloud(286, 146, .8, '#a9cddb')}${cloud(30, 122, .8, '#a9cddb')}
    <ellipse cx="160" cy="60" rx="76" ry="38" fill="${WHITE}" opacity=".16"/>
    ${line(Array.from({ length: 27 }, (_, i) => { const a = i * 360 / 27; return `M160 88L${f1(160 + 72 * Math.sin(a * D))} ${f1(52 - 26 * Math.cos(a * D))}`; }).join(''), '#e6f1f3', 1)}
    ${line(Array.from({ length: 23 }, (_, i) => { const a = 94 + i * 172 / 22; return `M160 88L${f1(160 + 76 * Math.sin(a * D))} ${f1(56 - 27 * Math.cos(a * D))}`; }).join(''), WHITE, 1.2)}
    <circle cx="160" cy="88" r="4" fill="#c9b88e"/>${line('M160 88V160', '#d8c79c', 2.8)}${line('M159.400 90V158', '#f0e4c4', 1)}
    ${P('#8a6246', 'M154 160Q150 184 160 204Q170 184 166 160Q160 152 154 160Z')}${P('#a87c5a', 'M155 162Q152 182 159 198Q160 178 159 157Z')}${line('M155 164l-4 -4M165 164l4 -4M154 171l-4 -3M166 171l4 -3', '#8a6246', 2)}
    ${tag2(48, 52, 'わたげ', '（かんもう）', 98, 60)}${tag2(272, 26, 'ほそい けが', 'やく 100ぽん', 216, 47, 11.5)}${tag(252, 118, 'ほそい じく', 161, 124)}${tag(240, 178, 'たね', 163, 180, 13)}
    ${tag(160, 226, 'たねは わたげに つりさがる', null, null, 13)}`);

  add('df-slow-far', '320 226', 'おなじ たかさから おなじ かぜの なかで おとすと、はやく おちる ものは ちかくに、ゆっくり おちる ものは とおくまで はこばれる', `${meadow(226, 168, '#a9d0dd')}${cloud(292, 70, .8)}
    ${wind(84, 22, 52)}${wind(150, 22, 52)}
    ${line('M4 56H66', WHITE, 2, ' stroke-dasharray="5 4"')}
    ${line('M26 64Q42 118 66 178', '#a86a45', 2.6, ' stroke-dasharray="1 7"')}${line('M54 58Q180 92 290 154', '#4c7d9d', 2.6, ' stroke-dasharray="1 7"')}
    ${shadow(68, 186, 11)}${[[24, 58, 1], [42, 114, .55], [67, 180, 1]].map(([x, y, o]) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="7" fill="#8d8a84"/><circle cx="${x - 2}" cy="${y - 2}" r="3.600" fill="#b5b1a8"/></g>`).join('')}
    ${shadow(290, 188, 10)}${[[54, 56], [138, 82], [216, 114], [290, 156]].map(([x, y]) => at(x, y, .8, seed({ w: 1.7 }))).join('')}
    ${tag(236, 22, 'かぜ')}${tag(114, 150, 'はやく おちる：ちかく', 73, 180, 11.5)}${tag(238, 210, 'ゆっくり おちる：とおく', 289, 188, 11.5)}`);

  add('df-speed', '320 236', 'たんぽぽの わたげは、しずかな くうきの なかで 1びょうに やく 39センチの はやさで まっすぐ おちる', `${room(236, 208, '#8fb0b5', '#c9a27c')}
    <rect x="12" y="62" width="50" height="62" rx="3" fill="${WHITE}"/><path d="M16 66H35V120H16ZM39 66H58V120H39Z" fill="#cfe4e6"/><path d="M8 122H66V128H8Z" fill="#c9a27c"/>
    <rect x="86" y="26" width="24" height="184" rx="2" fill="#e5c67a"/><rect x="86" y="26" width="6" height="184" fill="#f0d998"/>${line(Array.from({ length: 14 }, (_, i) => `M110 ${f1(50 + i * 120 / 13)}h${i % 13 ? -7 : -14}`).join(''), '#8a6246', 1.5)}
    ${line('M112 50H146M112 170H146', '#c9634e', 1.8, ' stroke-dasharray="4 3"')}${line('M160 94V146', WHITE, 2, ' stroke-dasharray="4 5"')}
    ${shadow(160, 220, 16)}${at(160, 50, .95, seed({ n: 15, w: 1.5 }))}${at(160, 170, .95, seed({ n: 15, w: 1.5 }))}
    ${arrow(194, 166, 180, 98, '#c9634e', 9)}
    <circle cx="256" cy="64" r="28" fill="#5d6c75"/><path d="M251 28h10v8h-10z" fill="#5d6c75"/><circle cx="256" cy="64" r="23" fill="${WHITE}"/><path d="M256 64V41A23 23 0 0 1 269.500 45.400Z" fill="#e09d62"/>${line(Array.from({ length: 10 }, (_, i) => { const [a, b] = pt(i * 36, 20).split(' ').map(Number); return `M${f1(256 + a)} ${f1(64 + b)}v.1`; }).join(''), '#8d9aa3', 2.4)}${line('M256 64L266.600 49.400', '#c9634e', 2.4)}<circle cx="256" cy="64" r="2.800" fill="${INK}"/>
    ${tag(42, 50, 'はじめ', 96, 50)}${tag(44, 170, '1びょう ご', 96, 170)}${tag2(258, 124, '1びょうで', 'やく 39センチ', null, null, 13.5)}${tag(260, 184, 'しずかな くうき')}`);

  add('df-hair', '320 226', 'わたげの けは へいきんで やく 100ぽん。1ぽんの ながさは やく 7.4ミリ、ふとさは やく 0.016ミリ', `${bg(226, '#c9a27c')}<path d="M0 58H320M0 128H320M0 196H320" stroke="#b98f68" stroke-width="2"/>
    <path d="M12 16H134V206H12Z" fill="#8a6449" opacity=".3" transform="translate(4 5)"/><path d="M12 16H134V206H12Z" fill="#3f6680"/><path d="M12 16H134V22H12Z" fill="#567e98"/>
    ${at(73, 84, 2.3, seed({ n: 41, a: 84, w: .55 }))}
    <path d="M150 22H308V96H150Z" fill="#8a6449" opacity=".3" transform="translate(3 4)"/><path d="M150 22H308V96H150Z" fill="#3f6680"/>
    ${line('M160 74H298', WHITE, 1.8)}${line('M160 64V84M298 64V84', '#f2cf6b', 2)}
    ${line('M253 172L288 200', '#6b4a35', 11)}${line('M252 170L286 197', '#8a6449', 5)}<circle cx="229" cy="146" r="37" fill="#5d6c75"/><circle cx="229" cy="146" r="32" fill="#4c7690"/>
    <path d="M199 139H259V153H199Z" fill="${WHITE}"/><path d="M199 148H260V153H199Z" fill="#cfdde0"/>${line('M208 140l5 -7M228 140l5 -7M248 140l5 -7M216 152l5 7M238 152l5 7', WHITE, 2.4)}
    ${line('M229 76V106', '#f2cf6b', 2, ' stroke-dasharray="4 3"')}
    ${line('M229 121V135M225 131L229 136L233 131M229 171V157M225 161L229 156L233 161', '#f2cf6b', 2.2)}
    ${tag(73, 192, 'けは やく 100ぽん', null, null, 11.5)}${tag(229, 44, 'ながさ やく 7.4ミリ', null, null, 12)}${tag(232, 210, 'ふとさ やく 0.016ミリ', null, null, 12)}`);

  add('df-gaps', '320 226', 'わたげを うえから みると、やく 100ぽんの ほそい けが まるく ならび、まるの なかの 9わり いじょうは すきま', `<defs><g id="f-df-gaps-f">${mf()}</g><path id="f-df-gaps-g" d="M0 0L-7 -13L-2 -6L0 -17L3 -6L8 -12Z" fill="#6f9d52"/></defs>${bg(226, '#8ab566')}<path d="M0 150Q80 130 150 226H0ZM200 0Q230 50 320 40V0Z" fill="#7da95b"/>
    ${[[20, 34], [74, 74], [128, 60], [58, 140], [120, 156], [22, 206], [300, 24], [196, 150], [156, 214], [90, 112]].map(([x, y]) => use('f-df-gaps-g', x, y)).join('')}${[[60, 88, .8], [140, 126, .9], [90, 170, .7], [30, 24, .7], [304, 204, .9]].map(p => use('f-df-gaps-f', ...p)).join('')}
    <circle cx="100" cy="112" r="86" fill="${WHITE}" opacity=".16"/><circle cx="100" cy="112" r="86" fill="none" stroke="${WHITE}" stroke-width="1.500" stroke-dasharray="4 4"/>
    <g transform="translate(100 112)">${line(Array.from({ length: 100 }, (_, i) => `M${pt(i * 3.6, 7)}L${pt(i * 3.6, i % 2 ? 84 : 80)}`).join(''), WHITE, .95)}<circle r="7" fill="#c9b88e"/><circle cx="-2" cy="-2" r="3.500" fill="#e6d8b0"/></g>
    ${tag(236, 22, 'うえから みた わたげ', null, null, 12)}${tag(252, 78, 'けは やく 100ぽん', 178, 83, 12)}${tag2(238, 184, 'まるの なかの', '9わり いじょうが すきま', 156, 166, 11.5)}`);

  add('df-vortex-ring', '320 262', 'おちる わたげから みると、くうきは したから うえへ ながれる。けの すきまを とおった くうきと まわりの くうきで、わたげの すこし うえに、はなれて うかぶ くうきの わが できる', `${bg(262, '#41708f')}<path d="M0 0H320V70Q160 110 0 70Z" fill="#4d7d9c"/>
    ${line('M52 236C52 160 60 120 76 76C80 60 78 44 72 34M268 236C268 160 260 120 244 76C240 60 242 44 248 34', '#8fc0dc', 4)}${[[72, 32, -20], [248, 32, 20]].map(([x, y, r]) => P('#8fc0dc', 'M0 -8L8 6H-8Z', ` transform="translate(${x} ${y}) rotate(${r})"`)).join('')}
    ${line('M112 236V200M136 236V214M184 236V214M208 236V200', '#8fc0dc', 4)}${[[112, 194], [136, 208], [184, 208], [208, 194]].map(([x, y]) => P('#8fc0dc', `M${x} ${y - 6}l8 12h-16z`)).join('')}
    ${line('M124 146V126M144 138V122M176 138V122M196 146V126', '#8fc0dc', 2.6, ' stroke-dasharray="4 4"')}
    <path d="M160 58C122 58 98 68 98 82S122 106 160 106S222 96 222 82S198 58 160 58ZM160 75C176 75 188 78 188 82S176 89 160 89S132 86 132 82S144 75 160 75Z" fill="#b9dcec" opacity=".55" fill-rule="evenodd"/>${line('M108 74Q124 62 160 62T212 74', '#e8f6fb', 3, ' opacity=".7"')}
    ${swirl(115, 82, 17, 1, WHITE)}${swirl(205, 82, 17, -1, WHITE)}
    ${at(160, 172, 2.1, seed({ n: 29, a: 82, w: .75, b: 18 }))}
    ${arrow(302, 196, 180, 34, '#e09d62', 9)}
    ${tag(160, 24, 'くうきの わ（うずわ）', 160, 62, 12.5)}${tag2(260, 118, 'わたげから', 'はなれて うかぶ', 219, 90, 11.5)}${tag(30, 200, 'くうき', 52, 214)}${tag(292, 148, 'おちる')}
    ${tag(70, 134, 'けの すきま', 131, 146, 11.5)}`);

  add('df-vs-disk', '320 236', 'すきまの ない まるい いたと くらべると、わたげは おなじ ひろさ あたりで 4ばい いじょうの くうきの ていこうを うける', `${bg(236, '#94c3d6')}<path d="M160 0H320V236H160Z" fill="#7fb1c9"/>${cloud(298, 32, .7)}<path d="M0 182Q90 172 180 178T320 172V236H0Z" fill="#86b065"/>
    <ellipse cx="80" cy="82" rx="46" ry="12" fill="#8a6449"/><ellipse cx="80" cy="77" rx="46" ry="12" fill="#c9a27c"/><path d="M46 72Q80 62 112 72M42 79Q80 88 118 79" stroke="#b0835a" stroke-width="1.500" fill="none"/>
    ${at(240, 92, 2, seed({ n: 29, a: 82, w: .8, b: 20 }))}
    ${arrow(80, 102, 0, 40, '#4f7fa8', 11)}${[190, 215, 265, 290].map(x => arrow(x, 102, 0, 40, '#4f7fa8', 11)).join('')}
    ${tag2(80, 32, 'すきまの ない', 'まるい いた')}${tag(240, 24, 'わたげ', null, null, 13)}${tag2(136, 142, 'くうきの', 'ていこう', 84, 128, 11.5)}
    ${lb(T(80, 200, 'ひろさ あたり', 12.5, '#fff') + T(80, 224, '1', 20, '#fff', 'middle', 700) + T(240, 200, 'ひろさ あたり', 12.5, '#fff') + T(240, 223, '4ばい いじょう', 17, '#fff', 'middle', 700))}`);

  add('df-porosity', '320 250', 'すきまの ない いたは、うずが ちぎれて つぎつぎ ながれていく。わたげは、うずが ちぎれずに おなじ ところに とどまる', `${bg(250, '#41708f')}<path d="M160 0H320V250H160Z" fill="#37627f"/><path d="M0 206Q90 196 160 202T320 198V250H0Z" fill="#5c8f63"/>
    ${line('M78 160C40 140 108 112 78 88S104 44 76 8', '#6f9fbb', 3, ' stroke-dasharray="5 6"')}
    ${swirl(56, 136, 16, 1)}${swirl(102, 104, 15, -1)}${swirl(54, 70, 14, 1)}${swirl(100, 38, 13, -1)}
    ${P('#8fc0dc', 'M18 40l7 12h-14zM18 92l7 12h-14z')}${line('M18 50V74M18 102V126', '#8fc0dc', 3.4)}
    <ellipse cx="78" cy="171" rx="42" ry="8" fill="#8a6449"/><ellipse cx="78" cy="167" rx="42" ry="8" fill="#c9a27c"/>
    ${swirl(218, 78, 19, 1)}${swirl(262, 78, 19, -1)}
    ${at(240, 142, 1.75, seed({ n: 25, a: 82, w: .85, b: 18 }))}
    ${arrow(160, 156, 0, 42, '#8fc0dc', 11)}
    ${tag(160, 142, 'くうき')}${tag(240, 26, 'わたげ', null, null, 12.5)}${tag(80, 194, 'すきまの ない いた', 80, 168, 11.5)}
    ${tag(80, 230, 'うずが ちぎれて ながれる', null, null, 11.5)}${tag(242, 230, 'うずが とどまる', null, null, 11.5)}`);

  add('df-distance', '320 250', 'たんぽぽの たねの ほとんどは 2メートル いないに おちる。あたたかく かわいて かぜの つよい ひには、1キロより とおくへ いく ものも ある', `<defs><g id="f-df-distance-s">${seed({ n: 9, w: 1.9 })}</g></defs>${bg(250, '#9ccbdc')}${sun(28, 28, 13)}
    <path d="M150 112L196 82L230 104L262 88L320 112V130H150Z" fill="#86aeb0"/><path d="M0 122Q90 104 180 112T320 106V250H0Z" fill="#b5cf92"/><path d="M0 146Q120 128 320 132V250H0Z" fill="#a3c77f"/><path d="M196 250C240 200 180 170 236 150S262 118 290 108L300 108C284 124 292 140 262 154S250 200 276 250Z" fill="#7fb4c9"/><path d="M0 176Q80 160 190 180Q206 214 190 250H0Z" fill="#86b065"/>
    ${[[258, 104, '#c98a6c'], [276, 100, '#8f83bf'], [306, 102, '#c98a6c']].map(([x, y, c]) => `<path d="M${x - 6} ${y - 6}h12v10h-12z" fill="${WHITE}"/><path d="M${x - 8} ${y - 5}l8 -7l8 7z" fill="${c}"/>`).join('')}
    ${shadow(34, 208, 24)}${stem('M34 204Q38 170 34 138')}${leaves(34, 208, .32)}${at(34, 134, 1, ball(23, 16))}
    ${[[62, 196, 40], [80, 206, 100], [94, 194, 60], [108, 206, 20], [122, 198, 80], [136, 206, 50], [70, 212, 10]].map(([x, y, r]) => use('f-df-distance-s', x, y, .42, r)).join('')}
    ${line('M34 220V230M34 225H148M148 220V230', WHITE, 2.4)}
    ${line('M60 126Q150 40 280 74', '#3f7fa0', 2.6, ' stroke-dasharray="1 7"')}${[[88, 98, .6, 18], [158, 62, .55, 22], [224, 58, .45, 24], [284, 74, .36, 24]].map(p => use('f-df-distance-s', ...p)).join('')}
    ${wind(76, 60, 50)}${wind(272, 26, 38)}
    ${tag2(210, 24, 'あたたかく かわいて', 'かぜの つよい ひ', null, null, 11.5)}${tag2(238, 146, '1キロより とおくへ', 'いく ものも', 281, 84, 11.5)}${tag2(238, 226, 'ほとんどは', '2メートル いない', 148, 225, 12)}`);

  add('df-wet-dry', '320 250', 'はれて かわいた ひは わたげが ひらく。しめった ひは、けの つけねが くうきの みずを すって ふくらみ、けが うえに うごいて とじる', `${bg(250, '#94c3d6')}<path d="M160 0H320V250H160Z" fill="#8797a1"/>${sun(30, 30, 14)}<path d="M0 204Q80 192 160 200V250H0Z" fill="#a3c77f"/><path d="M160 200Q240 206 320 196V250H160Z" fill="#6f9468"/>
    ${cloud(206, 26, 1.1, '#6f7f8a')}${cloud(276, 22, 1.2, '#7b8b95')}${[[184, 60], [204, 84], [186, 118], [206, 146], [296, 66], [306, 100], [282, 52]].map(([x, y]) => drop(x, y, 3.4, 0, '#c3deeb')).join('')}
    ${wind(92, 34, 50)}
    ${at(80, 118, 2.2, seed({ n: 31, a: 82, w: .75, b: 20 }))}<circle cx="80" cy="118" r="4" fill="#d8c79c"/>
    ${at(244, 118, 2.2, seed({ n: 17, a: 15, L: 26, w: .8, b: 20 }))}<ellipse cx="244" cy="118" rx="9" ry="7.500" fill="#7fb4d0"/><ellipse cx="242" cy="116" rx="4.500" ry="3.400" fill="#c3deeb"/>
    ${line('M208 102Q210 78 222 68M214 70L223 67L223 77M280 102Q278 78 266 68M274 70L265 67L265 77', '#f0b27a', 3)}
    <path d="M158.500 0H161.500V250H158.500Z" fill="${WHITE}"/>
    ${tag2(284, 156, 'つけねが', 'ふくらむ', 249, 121, 11.5)}${tag(80, 228, 'かわいた ひ：ひらく', null, null, 12)}${tag(240, 228, 'しめった ひ：とじる', null, null, 12)}`);

  add('df-look', '320 252', 'はれた ひと あめの ひの たんぽぽの わたげを みくらべる。わたげは くちに いれず、ひとの かおに むけて ふかない', `${bg(252, '#a9d3df')}<path d="M160 0H320V252H160Z" fill="#8797a1"/>${sun(28, 28, 13)}${cloud(222, 20, 1.1, '#6f7f8a')}${cloud(292, 18, 1.2, '#7b8b95')}
    <path d="M0 172Q80 162 160 168V252H0Z" fill="#a3c77f"/><path d="M160 168Q240 174 320 164V252H160Z" fill="#769b6c"/>
    ${[[184, 58], [200, 84], [190, 120], [296, 50], [308, 88], [298, 126], [212, 48], [274, 142]].map(([x, y]) => drop(x, y, 3.4, 0, '#c3deeb')).join('')}
    ${stem('M56 192Q60 150 56 100')}${leaves(56, 196, .44)}${at(56, 88, 1, ball(42, 24))}${stem('M252 192Q248 150 252 100')}${leaves(252, 196, .44)}${at(252, 88, 1, ball(38, 24, 1))}
    ${shadow(130, 198, 17)}${person(130, 196, 1.35, { top: '#e5b844', bottom: '#4f6f8c', long: true })}${shadow(186, 198, 17)}${person(186, 196, 1.35, { top: '#6a98bd', bottom: '#6b5a4c' })}
    <path d="M158.500 0H161.500V112H158.500Z" fill="${WHITE}"/>
    <path d="M0 222H320V252H0Z" fill="#e6cf9f"/>
    ${tag2(160, 116, 'どっちが', 'ひらいてる？', null, null, 12)}${tag(108, 24, 'はれの ひ')}${tag(256, 38, 'あめの ひ')}
    ${lb(T(160, 241, 'くちに いれない・ひとの かおに むけて ふかない', 12))}`);

  add('df-kid-fuwa', '320 226', 'わたげは ふわふわ ゆっくり おりてくる', `${meadow(226, 170, '#b5d8dc')}${cloud(50, 40)}${cloud(270, 116, .8)}
    ${line('M156 54C190 64 200 78 180 92T168 114', WHITE, 3.4, ' stroke-dasharray="1 8"')}
    ${at(146, 42, 1.25, seed({ n: 17, w: 1.3 }), -12)}${at(178, 132, 1.5, seed({ n: 19, w: 1.2 }), 8)}
    ${shadow(66, 204, 24)}${person(66, 202, 1.9, { top: '#c9634e', bottom: '#4f6f8c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21L14 -27" stroke="#c9634e" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><circle cx="15" cy="-28" r="1.900" fill="#f3cfae"/>', mouth: 'M-1.800 -27.600Q0 -24.600 1.800 -27.600Z' })}
    ${stem('M282 202Q286 186 282 174')}${leaves(282, 206, .4)}${at(282, 174, .8, side())}
    ${lb(T(236, 56, 'ふわ…', 22, '#3f6f8c', 'middle', 700) + T(262, 92, 'ふわ…', 22, '#3f6f8c', 'middle', 700))}`);

  // ========== れきし ==========
  // まきもの
  const roll = (x, y, c) => `<path d="M${x} ${y}h84v34h-84z" fill="#f6ead0"/>${line(Array.from({ length: 7 }, (_, i) => `M${x + 18 + i * 9.5} ${y + 6}v${i % 3 ? 22 : 16}`).join(''), '#8d857a', 1.8, ' stroke-dasharray="4 2.500"')}<path d="M${x + 78} ${y - 4}h14v42h-14z" fill="${c}"/><path d="M${x + 78} ${y - 4}h5v42h-5z" fill="${WHITE}" opacity=".3"/><path d="M${x + 82} ${y - 8}h6v4h-6zM${x + 82} ${y + 38}h6v4h-6z" fill="#6b4a35"/><path d="M${x - 5} ${y - 4}h7v42h-7z" fill="#8a6449"/>`;
  add('df-hist-heian', '320 250', 'へいあん じだいの ほんに、ちゅうごくの なまえ「ほこうえい」に にほんの なまえ「タナ」「フチナ」が あてられている', `${bg(250, '#cfe0cf')}<path d="M0 56Q80 34 160 50T320 40V110H0Z" fill="#a3c77f"/>${[[24, 84], [60, 72], [104, 88], [146, 74]].map(([x, y]) => stem(`M${x} ${y}v14`, 2.4) + at(x, y, .32, side(0))).join('')}<path d="M0 104H320V250H0Z" fill="#a8794f"/><path d="M0 104H320V110H0Z" fill="#c49365"/><path d="M0 152H320M0 200H320" stroke="#946742" stroke-width="2"/><path d="M0 0H320V14H0Z" fill="#8a6449"/><path d="M0 14H320V34H0Z" fill="#d8bd7a"/>${line('M0 20H320M0 27H320', '#bd9f5c', 1.4)}<path d="M176 14H188V104H176Z" fill="#8a6449"/><path d="M176 14H180V104H176Z" fill="#a47c5a"/>
    <path d="M4 110H164V216H4Z" fill="#69452f"/><path d="M4 106H164V210H4Z" fill="#7d553b"/>
    ${roll(36, 116, '#4f7fa8')}${roll(36, 166, '#5f9f7f')}
    <path d="M196 48H316V236H196Z" fill="#69452f" opacity=".35" transform="translate(4 4)"/><path d="M196 48H316V236H196Z" fill="#f6ead0"/><path d="M196 48H316V56H196ZM196 228H316V236H196Z" fill="#8f83bf"/>
    ${stem('M256 222Q258 210 256 204', 4)}${leaves(256, 224, .36)}${at(256, 203, .72, side(0))}
    ${arrow(256, 118, 180, 20, '#c97f3e', 9)}
    ${lb(T(256, 72, 'ちゅうごくの なまえ', 11.5, '#8a6449') + T(256, 91, 'ほこうえい', 15) + T(256, 136, 'タナ・フチナ', 17, '#a84c3a', 'middle', 700) + T(256, 153, 'にほんの なまえ', 11.5, '#8a6449'))}
    ${tag2(80, 60, 'ほんぞうわみょう', '918ねんごろ', 80, 120, 12)}${tag2(84, 230, 'わみょうるいじゅしょう', '931〜938ねんごろ', 84, 196, 11.5)}`);

  add('df-hist-edo', '320 240', '1684ねんの いけばなの ほん『なげいれかでんしょ』に たんぽぽ。はなの いろは きいろと しろ', `<defs><g id="f-df-hist-edo-y">${side(0)}</g><g id="f-df-hist-edo-w">${side(0, ['#dcd8c8', '#f1ecdd', '#fffdf8'])}</g></defs>${bg(240, '#cdbb8c')}<path d="M0 158H320V240H0Z" fill="#b9bf83"/><path d="M0 206H320" stroke="#7f8a55" stroke-width="4"/>
    <path d="M150 0H310V166H150Z" fill="#b39d6c"/><path d="M150 0H310V10H150Z" fill="#8a6449"/><path d="M140 0H152V184H140ZM308 0H320V184H308Z" fill="#6b4a35"/><path d="M140 0H144V184H140ZM308 0H312V184H308Z" fill="#8a6449"/><path d="M152 158H308V184H152Z" fill="#6b4a35"/><path d="M152 158H308V166H152Z" fill="#8a6449"/>
    <path d="M206 14H254V104H206Z" fill="#8f9f94"/><path d="M211 24H249V94H211Z" fill="#f6ead0"/><path d="M203 102H257V107H203Z" fill="#6b4a35"/>${P('#a9b3ac', 'M212 78L226 52L234 66L240 58L249 78Z')}
    ${shadow(232, 160, 36)}${stem('M228 122Q216 100 206 88')}${stem('M234 122Q246 92 258 72')}${leaf(230, 122, .5, 10, -1, '#528a45')}${leaf(232, 122, .5, 0, 1, '#5f974f')}${use('f-df-hist-edo-y', 206, 88, .95, -20)}${use('f-df-hist-edo-w', 258, 72, .95, 14)}
    ${P('#4f7fa8', 'M218 118H246Q243 126 254 136Q260 160 232 160T210 136Q221 126 218 118Z')}${P('#3d6688', 'M238 118H246Q243 126 254 136Q260 160 232 160Q248 144 238 118Z')}${line('M217 138Q216 148 222 152', '#8fb3d0', 3)}
    ${shadow(74, 172, 60, 6)}${P('#8a6449', 'M16 134H132L138 142H10ZM20 142H28V172H20ZM120 142H128V172H120Z')}<path d="M26 104Q50 94 74 104Q98 94 122 104V134Q98 126 74 134Q50 126 26 134Z" fill="#f6ead0"/><path d="M74 104Q98 94 122 104V134Q98 126 74 134Z" fill="#e6d8b4"/>${line('M36 108v18M44 106v14M52 106v18M60 107v14', '#8d857a', 2, ' stroke-dasharray="4 2.500"')}${at(98, 118, .4, side(0))}${line('M98 118v8', '#7fa565', 2)}
    ${tag2(72, 58, 'なげいれかでんしょ', '1684ねん', 72, 104, 12)}${tag(178, 32, 'きいろ', 196, 62)}${tag(288, 18, 'しろ', 265, 44)}${tag(160, 224, 'いけばなの ほんに たんぽぽ', null, null, 13)}`);

  add('df-hist-meiji', '320 240', 'めいじの はじめの ほんには、セイヨウタンポポの すがたが えがかれている。いつ もちこまれたかの せいかくな じきは はっきりしない', `${bg(240, '#d9b98c')}<path d="M150 14H308V140H150Z" fill="${WHITE}"/><path d="M157 21H301V133H157Z" fill="#b9dbe2"/><path d="M157 98H301V133H157Z" fill="#5f93b8"/>${line('M166 112h22M262 108h28M200 126h26', '#8fc0dc', 2.4)}
    ${cloud(180, 52, .6)}${P('#6b4a35', 'M200 92H270L260 110H210Z')}${P('#4d3526', 'M210 110L206 102H264L260 110Z')}${line('M218 92V60M250 92V60', '#6b4a35', 2.4)}<path d="M206 66H229Q232 76 228 86H208Q212 76 206 66ZM239 66H262Q265 76 261 86H241Q245 76 239 66Z" fill="${WHITE}"/><path d="M231 78H238V92H231Z" fill="#3a3f42"/><path d="M234 74q6 -8 0 -14q-4 -8 6 -12" stroke="#8d9aa3" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M144 136H314V146H144Z" fill="#a8794f"/><path d="M0 176H320V240H0Z" fill="#8a6449"/><path d="M0 176H320V183H0Z" fill="#a47c5a"/>
    ${shadow(80, 202, 74, 7)}<path d="M10 72Q46 62 80 74Q114 62 150 72V198Q114 188 80 200Q46 188 10 198Z" fill="#4f6f8c"/><path d="M14 68Q46 58 80 70V196Q46 184 14 194Z" fill="#f6ead0"/><path d="M80 70Q114 58 146 68V194Q114 184 80 196Z" fill="#ecdfc0"/><path d="M80 70Q74 130 80 196Q86 130 80 70Z" fill="#c9b88e"/>
    ${stem('M46 170Q50 140 46 118')}${leaves(46, 174, .34)}${at(47, 118, .76, side(1))}
    ${lb(T(112, 98, 'セイヨウ', 12.5) + T(112, 115, 'タンポポ', 12.5))}${line('M92 132h40M92 142h36M92 152h40M92 162h28', '#b3a585', 2)}
    ${tag2(238, 170, 'いつ きた？', 'はっきり しない', 236, 108, 13)}${tag(82, 220, 'めいじの はじめの ほん', null, null, 12.5)}`);

  add('df-hist-makino', '320 244', '1904ねん、しょくぶつがくしゃの まきの とみたろうが、セイヨウタンポポが さっぽろで やせいか していると ほうこく。にほんじゅうに ひろがると よそう', `<defs><g id="f-df-hist-makino-f">${stem('M0 0v16', 4)}${leaves(0, 18, .22)}${side(1)}</g></defs>${bg(244, '#b9dbe2')}<path d="M0 128L60 84L96 112L150 76L206 116L250 92L320 126V150H0Z" fill="#8fb0b5"/><path d="M150 76L134 88L146 86L152 92L160 86L166 88Z" fill="${WHITE}"/><path d="M0 136Q90 122 180 130T320 124V244H0Z" fill="#a3c77f"/><path d="M0 178Q90 166 190 172T320 166V244H0Z" fill="#86b065"/>
    ${[[124, 154, .4], [170, 146, .35], [216, 150, .4], [262, 144, .35], [300, 152, .4], [142, 188, .62], [194, 180, .6], [246, 186, .62], [296, 182, .6]].map(p => use('f-df-hist-makino-f', ...p)).join('')}
    ${shadow(54, 210, 26)}${person(54, 208, 2.1, { top: '#5d6c75', bottom: '#4a4f52', hair: '#3a3833', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -17" stroke="#5d6c75" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M15 -20V-14" stroke="#7fa565" stroke-width="1.200"/><circle cx="15" cy="-21" r="3" fill="#eebb3c"/><circle cx="14.500" cy="-16.500" r="1.800" fill="#f3cfae"/>' })}<path d="M37 126.500Q38 112 54 112T71 126.500H78V130H30V126.500Z" fill="#c9a27c"/><path d="M37 126.500L37.500 121.500H70.500L71 126.500Z" fill="#6b4a35"/><path d="M50 167L54 171L58 167V158L54 162L50 158Z" fill="${WHITE}"/>
    <path d="M100 58L84 92L124 60Z" fill="${WHITE}"/><rect x="96" y="10" width="212" height="54" rx="16" fill="${WHITE}"/>
    ${lb(T(202, 32, 'さっぽろで', 14) + T(202, 53, 'のに はえて いる', 14))}
    ${tag2(46, 40, 'まきの', '1904ねん', null, null, 13)}${tag(206, 226, 'やがて にほんじゅうに？', null, null, 13)}`);

  {
    const house = (x, y, c, w = 22) => `<path d="M${x} ${y - 16}h${w}v16h-${w}z" fill="#f3e6d6"/><path d="M${x + w * .65} ${y - 16}h${f1(w * .35)}v16h-${f1(w * .35)}z" fill="#dcc8ab"/><path d="M${x - 4} ${y - 15}l${w / 2 + 4} -12l${w / 2 + 4} 12z" fill="${c}"/><path d="M${x + 4} ${y - 11}h6v6h-6z" fill="#8fc0dc"/>`;
    const block = (x, y, w, h, c, d) => `<path d="M${x} ${y - h}h${w}v${h}h-${w}z" fill="${c}"/><path d="M${x + w - 6} ${y - h}h6v${h}h-6z" fill="${d}"/><path d="${Array.from({ length: Math.floor(h / 14) }, (_, i) => `M${x + 4} ${y - h + 6 + i * 14}h${w - 14}v6h-${w - 14}z`).join('')}" fill="#dcebee"/>`;
    const id = 'f-df-hist-spread-f', X = [4, 110, 216];
    const fl = [[[52, 146]], [[22, 142], [78, 140], [42, 160], [84, 164]], [[14, 142], [38, 146], [64, 142], [88, 146], [24, 158], [50, 162], [76, 158], [14, 172], [88, 170]]];
    add('df-hist-spread', '320 240', '1930ねんだいに かくちで みつかりはじめ、1960ねんだいに ひろがりが めだつ。まちの かいはつが すすんだ じきと かさなる', `<defs><g id="${id}">${stem('M0 0v14', 3.4)}${side(1)}</g></defs>${bg(240, '#d9c08e')}${X.map((x, i) => `<svg x="${x}" y="8" width="100" height="184" viewBox="0 0 100 184"><path d="M0 0H100V184H0Z" fill="${['#b9dbe2', '#c3dcd8', '#cddbe0'][i]}"/>${[`${P('#8fb0b5', 'M0 104L34 74L62 96L84 82L100 94V124H0Z')}`, house(8, 112, '#7f8f98') + house(60, 114, '#a86a45'), `${block(4, 114, 28, 66, '#a9b9c0', '#8397a1')}${block(38, 114, 24, 48, '#c9a98c', '#ab8a6e')}${block(68, 114, 28, 76, '#9fb0bb', '#7b8e98')}`][i]}<path d="M0 108Q50 ${i === 2 ? 108 : 100} 100 106V184H0Z" fill="${['#a3c77f', '#a3c77f', '#94b96f'][i]}"/>${i ? P(i === 1 ? '#c4b594' : '#8f979b', 'M0 114H100V126H0Z') : ''}${i === 2 ? line('M4 120H96', WHITE, 1.6, ' stroke-dasharray="8 6"') : ''}${fl[i].map(([a, b]) => use(id, a, b, .34)).join('')}</svg>`).join('')}
      ${tag(54, 28, '1904ねん')}${tag(160, 28, '1930ねんだい', null, null, 11.5)}${tag(266, 28, '1960ねんだい', null, null, 11.5)}${lb(T(160, 220, 'まちの かいはつと ともに ふえる', 14))}`);
  }

  add('df-hist-raunkiaer', '320 250', '1903ねん、デンマークの ラウンキエルは、ひらく まえの つぼみの うえはんぶんを きりおとした。おしべも めしべの さきも ないのに、たねが そだち、めを だした', `${bg(250, '#c3dcd8')}<path d="M0 124Q90 110 180 120T320 112V250H0Z" fill="#a3c77f"/><path d="M0 172H320V250H0Z" fill="#8a6449"/><path d="M0 172H320V178H0Z" fill="#a47c5a"/><path d="M0 0H320V34H0Z" fill="#8fb0a4"/>
    ${[42, 122, 202].map(x => shadow(x, 176, 26, 4) + stem(`M${x} 174Q${x + 3} 150 ${x} ${x === 202 ? 100 : 122}`)).join('')}${[42, 122, 202].map(x => leaves(x, 178, .36)).join('')}
    ${P('#eebb3c', 'M33 84Q36 70 42 68T51 84Z')}${P('#dda22c', 'M44 68Q49 72 51 84H44Z')}${P('#79aa5c', 'M28 104Q30 90 33 83H51Q54 90 56 104Q56 122 42 123T28 104Z')}${P('#5b8c45', 'M47 83H51Q54 90 56 104Q56 122 42 123Q52 110 47 83Z')}${line('M34 118Q22 116 22 128M50 118Q62 116 62 128', '#8fc46c', 4)}${line('M36 90Q34 104 38 116', '#a6cc8a', 2)}
    ${line('M12 95H72', '#c9634e', 2.4, ' stroke-dasharray="5 4"')}
    ${P('#79aa5c', 'M108 104Q108 100 110 96H134Q136 100 136 104Q136 122 122 123T108 104Z')}${P('#5b8c45', 'M129 97H134Q136 100 136 104Q136 122 122 123Q132 112 129 97Z')}<ellipse cx="122" cy="97" rx="12.500" ry="4" fill="#d8e3b0"/><path d="M114 97h1M119 95.500h1M124 98h1M129 96h1M119 99h1" stroke="#a6b97c" stroke-width="2.400" stroke-linecap="round"/>${line('M114 118Q102 116 102 128M130 118Q142 116 142 128', '#8fc46c', 4)}
    ${at(202, 92, 1, ball(29, 18))}
    ${P('#d0a070', 'M279 186Q278 194 282 199Q286 194 285 186Z')}${line('M282 188V160', '#a3c985', 3.4)}${line('M282 197Q280 204 284 210', '#d8c79c', 2)}${P('#6ba55a', 'M282 162Q266 164 262 150Q278 146 282 162Z')}${P('#5f974f', 'M282 162Q298 164 302 150Q286 146 282 162Z')}
    ${[84, 164, 243].map(x => `<path d="M${x - 4} 142l8 6l-8 6z" fill="#c97f3e" stroke="#c97f3e" stroke-width="2" stroke-linejoin="round"/>`).join('')}
    ${num(42, 47, 1)}${num(122, 47, 2)}${num(202, 47, 3)}${num(282, 47, 4)}
    ${lb(T(160, 22, '1903ねん ラウンキエル（デンマーク）', 14, '#24443c') + [[42, 'つぼみの', 'うえを きる'], [122, 'かふんは', 'つかない'], [202, 'たねが', 'できる'], [282, 'めが', 'でる']].map(([x, a, b]) => T(x, 224, a, 12.5, '#fff') + T(x, 240, b, 12.5, '#fff')).join(''))}`);

  {
    const SETS = ['#4f7fa8', '#d98a9a', '#8f83bf'], H = [16, 15, 14, 13, 12, 11, 10, 9];
    const cell = (cx, n) => `<ellipse cx="${cx}" cy="176" rx="70" ry="50" fill="#8fb870"/><ellipse cx="${cx}" cy="176" rx="65" ry="45" fill="#e3eecb"/><ellipse cx="${cx - 1}" cy="175" rx="58" ry="39" fill="#f8f4e2"/>${Array.from({ length: n }, (_, r) => line(H.map((h, i) => { const y = 175 + (r - (n - 1) / 2) * 23; return `M${cx - 38.5 + i * 11} ${f1(y - h / 2)}q2 ${h / 2} 0 ${h}`; }).join(''), SETS[r], 5)).join('')}`;
    add('df-hist-3sets', '320 262', 'じゅふんして たねを つくる たんぽぽは せんしょくたいが 2くみ（16ぽん）。じゅふんなしで たねを つくる セイヨウタンポポは ふつう 3くみ（24ぽん）', `${bg(262, '#b9dbe2')}<path d="M160 0H320V262H160Z" fill="#ecd6b4"/><path d="M0 112Q80 100 160 108V262H0Z" fill="#86b065"/><path d="M160 108Q240 114 320 104V262H160Z" fill="#94b96f"/>
      ${stem('M80 128V94', 6)}${at(80, 92, 1.05, side(0))}${stem('M240 128V94', 6)}${at(240, 92, 1.05, side(1))}
      ${at(118, 56, .9, `<ellipse cx="2" cy="-9" rx="5" ry="8" fill="${WHITE}" opacity=".85" transform="rotate(20)"/><ellipse cx="-4" cy="-8" rx="4" ry="7" fill="${WHITE}" opacity=".7" transform="rotate(-14)"/><ellipse rx="11" ry="7" fill="#edb944"/><path d="M0 -7h4v14h-4zM7 -5.500q4 2 4 5.500t-4 5.500z" fill="#4a3a30"/><circle cx="-11" cy="0" r="5" fill="#4a3a30"/>`)}
      ${cell(80, 2)}${cell(240, 3)}<path d="M158.500 0H161.500V262H158.500Z" fill="${WHITE}"/>
      ${tag(80, 22, 'じゅふんで たね', null, null, 12.5)}${tag(240, 22, 'セイヨウ（じゅふん なし）', null, null, 11.5)}${tag(80, 242, '2くみ 16ぽん', null, null, 13)}${tag(240, 242, 'ふつう 3くみ 24ぽん', null, null, 12.5)}
      ${tag(160, 132, 'せんしょくたい', 122, 164, 11.5)}`);
  }

  add('df-hist-survey', '320 244', '1973ねん、きょうと だいがくの ほった みつるが たんぽぽを しらべ、1974から1975ねんには おおさかの しみんと いっしょに しらべた。しみんが さんかする ちょうさの さきがけ', `<defs><g id="f-df-hist-survey-f">${stem('M0 0v14', 3.4)}${side(1)}</g></defs>${bg(244, '#c3dcd8')}<path d="M0 104Q50 66 103 88V130H0Z" fill="#8fb88a"/><path d="M130 66h24v60h-24zM162 82h30v44h-30zM200 58h26v68h-26zM234 78h34v48h-34zM276 64h28v62h-28z" fill="#a9b9c0"/><path d="M148 66h6v60h-6zM186 82h6v44h-6zM220 58h6v68h-6zM262 78h6v48h-6zM298 64h6v62h-6z" fill="#8397a1"/><path d="M0 118Q90 108 180 116T320 110V244H0Z" fill="#a3c77f"/><path d="M0 190Q90 180 190 186T320 182V244H0Z" fill="#86b065"/>
    <path d="M102 0H105V244H102Z" fill="${WHITE}"/>
    ${shadow(52, 184, 20)}${person(52, 182, 1.65, { top: '#5f9f7f', bottom: '#6b5a4c', arm: '<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L11 -18" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M10 -28H20V-15H10Z" fill="#b0835a"/><path d="M11 -26H19V-16H11Z" fill="#fffdf8"/><path d="M12.500 -23H17.500M12.500 -20.500H17.500M12.500 -18H16" stroke="#8d857a" stroke-width="1"/><circle cx="12" cy="-17" r="1.800" fill="#f3cfae"/>' })}${use('f-df-hist-survey-f', 18, 176, .5)}${use('f-df-hist-survey-f', 82, 178, .45)}
    ${[[134, 180, 1.45, '#6a98bd', 0], [178, 184, 1.5, '#e09d62', 1], [222, 180, 1.1, '#c9634e', 1], [262, 184, 1.5, '#8f83bf', 0], [300, 178, 1.15, '#e5b844', 0]].map(([x, y, s, c, l], i) => shadow(x, y + 2, 12 * s) + person(x, y, s, { top: c, bottom: ['#4f6f8c', '#6b5a4c'][i % 2], long: !!l, hair: ['#5a4334', '#3a3833', '#6b4a35'][i % 3], arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L11 -19" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M12.500 -18V-25" stroke="#7fa565" stroke-width="1.300"/><circle cx="12.500" cy="-26" r="3.200" fill="#eebb3c"/><circle cx="12.500" cy="-18.500" r="1.800" fill="#f3cfae"/>` })).join('')}
    ${[[156, 192], [242, 194], [282, 190]].map(([x, y]) => use('f-df-hist-survey-f', x, y, .42)).join('')}
    ${tag2(52, 34, 'ほった', '1973ねん', null, null, 13)}${tag2(212, 34, 'おおさかの しみんと', '1974〜1975ねん', null, null, 13)}${tag(160, 224, 'みんなで たんぽぽを あつめて しらべる', null, null, 12.5)}`);

  add('df-hist-5years', '320 220', 'しみんの たんぽぽ ちょうさは 5ねんごとに つづいている。2015ねんの「たんぽぽ ちょうさ・にしにほん」は 19の ふけんで おこなわれた', `<defs><g id="f-df-hist-5years-f">${ring(20, 0, 50, '#dda22c')}${ring(16, 7, 36, '#f6cd55')}<circle r="10" fill="#dda22c"/></g></defs>${bg(220, '#d5e4d3')}${cloud(84, 30, .9)}<path d="M0 84Q80 54 160 74T320 60V130H0Z" fill="#b5cf92"/><path d="M0 104Q80 92 160 98T320 92V220H0Z" fill="#94bb70"/>
    <path d="M0 156Q80 134 160 150T320 138V168Q240 166 160 180T0 186Z" fill="#dcc79c"/><path d="M0 180Q80 162 160 174T320 162V168Q240 166 160 180T0 186Z" fill="#c4ac7d"/>
    ${[[36, 163], [96, 157], [156, 164], [216, 162], [280, 156]].map(([x, y], i) => `${shadow(x + 2, y + 5, 17, 6)}${use('f-df-hist-5years-f', x, y, i === 4 ? .42 : .3)}`).join('')}
    ${[[42, 90], [102, 150]].map(([a, b]) => line(`M${a} 144Q${(a + b) / 2} 122 ${b} 142M${b - 8} 140L${b} 143L${b + 1} 134`, '#c9634e', 2.6)).join('')}${line('M222 144Q246 118 272 136M264 135L273 137L273 128', '#c9634e', 2.6)}${[176, 186, 196].map(x => `<circle cx="${x}" cy="138" r="2.600" fill="#c9634e"/>`).join('')}
    ${person(20, 134, 1, { top: '#6a98bd' })}${person(40, 132, .85, { top: '#c9634e', long: true })}
    ${[[266, 124, .9, '#8f83bf'], [285, 122, 1, '#e09d62'], [304, 124, .9, '#5f9f7f']].map(([x, y, s, c], i) => person(x, y, s, { top: c, long: i === 1 })).join('')}
    ${tag(70, 116, '5ねん', null, null, 11.5)}${tag(130, 116, '5ねん', null, null, 11.5)}${tag(232, 114, '5ねん', null, null, 11.5)}
    ${tag(56, 72, '1970ねんだい', null, null, 12)}${tag2(262, 48, '2015ねん', '19ふけん', null, null, 14)}${tag(160, 204, '5ねんごとに しらべる', null, null, 13)}`);

  {
    const id = 'f-df-hist-1985', red = [[0, 7], [1, 11], [2, 8], [3, 6], [4, 13]];
    add('df-hist-1985', '320 250', '1985ねん、にいがた だいがくの もりた たつよしが しずおかけんで ざっしゅを みつけた。セイヨウタンポポ 100かぶの なかに ざっしゅが 5かぶ', `<defs><g id="${id}-y"><path d="M0 0L-9 5L-4 6L-8 10L0 8L8 10L4 6L9 5Z" fill="#528a45"/>${mf()}</g><g id="${id}-r"><circle r="12" fill="${WHITE}"/>${mf('#c9634e', '#8f3f30')}</g></defs>${bg(250, '#b9dbe2')}<path d="M90 104L152 46Q160 42 168 46L230 104Z" fill="#7f9fb8"/><path d="M172 48L230 104H196Q188 74 164 44Z" fill="#6a89a3"/><path d="M130 66.500L152 46Q160 42 168 46L190 66.500L180 64L172 72L162 62L152 73L142 63Z" fill="${WHITE}"/><path d="M0 98Q90 86 180 94T320 88V250H0Z" fill="#a3c77f"/><path d="M0 122H320V250H0Z" fill="#86b065"/>
      ${shadow(284, 126, 14)}${person(284, 125, 1.35, { top: '#6a98bd', bottom: '#4a4f52', arm: '<path d="M6 -21.500L8.600 -13.500M-6 -21.500L-12 -17" stroke="#6a98bd" stroke-width="3.600" stroke-linecap="round"/><circle cx="8.900" cy="-12.200" r="1.800" fill="#f3cfae"/><path d="M-13 -17L-17 -13" stroke="#6b4a35" stroke-width="2" stroke-linecap="round"/><circle cx="-20" cy="-10" r="4.500" fill="#dcebee" stroke="#5d6c75" stroke-width="1.600"/><circle cx="-12.500" cy="-17" r="1.800" fill="#f3cfae"/>' })}
      ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 20 }, (_, c) => use(`${id}-${red.some(([a, b]) => a === r && b === c) ? 'r' : 'y'}`, f1(13 + c * 15.4 + (r % 2) * 1.5), 138 + r * 18, .72)).join('')).join('')}
      ${tag2(74, 32, '1985ねん', 'しずおかけん', null, null, 13)}${tag(284, 54, 'もりた', null, null, 12.5)}${tag(160, 235, '100かぶの うち ざっしゅ 5かぶ（あか）', null, null, 12.5)}`);
  }
  // なんども でて くる かたちは、1枚の図に 1回だけ書く
  for (const n of ['df-hist-heian']) {
    const count = {}, re = /<path d="([^"]{40,})"/g;
    const fig = window.AHA_FIGURES[n], old = fig.svg;
    for (const m of old.matchAll(re)) count[m[1]] = (count[m[1]] || 0) + 1;
    const twice = Object.keys(count).filter(d => count[d] > 1);
    const svg = old.replace(re, (m, d) => count[d] > 1 ? `<use href="#f-${n}-p${twice.indexOf(d)}"` : m);
    const defs = twice.map((d, i) => `<path id="f-${n}-p${i}" d="${d}"/>`).join('');
    fig.svg = `<defs>${defs}</defs>${svg}`;
  }
})();
