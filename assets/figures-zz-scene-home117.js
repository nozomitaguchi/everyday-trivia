// 場面の図：ビニール（えんかビニル）の もえかた・うきしずみ・パイプと コード・つくりかた
(() => {
  const { INK, WHITE, T, num, arrow, next, bg, room, shadow, cloud, person, add } = window.AHA_SCENE;
  // 色：[ふつう, あかるい, かげ, おく]
  const G = ['#9aa6ac', '#c3cdd1', '#758188', '#4d585f'], N = ['#41597b', '#6d86a6', '#2d405c', '#1b293e'], S = { l: '#d3dadc', b: '#a9b4b8', d: '#7f8c91', k: '#59656a' };
  const CL = '#6fae7c', RED = '#c9634e', OIL = '#4a433f', PL = '#e5b844', SKIN = '#f3cfae';
  const len = s => [...s].reduce((n, c) => n + (c === ' ' ? 0.35 : /[0-9A-Z.]/.test(c) ? 0.66 : 1), 0);
  // 名札。s は1行か2行、pts は引き出し線の先
  const tg = (cx, cy, s, pts = [], size = 12) => {
    const L = [].concat(s), w = Math.max(...L.map(len)) * size + 15, h = 5 + L.length * 15;
    return `<g class="lb">${pts.map(([x, y]) => `<path d="M${cx} ${cy}L${x} ${y}" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="2.8" fill="${INK}" stroke="${WHITE}" stroke-width="1.2"/>`).join('')}<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="10" fill="${WHITE}"/>${L.map((t, i) => T(cx, cy + 4.3 + (i - (L.length - 1) / 2) * 15, t, size)).join('')}</g>`;
  };
  // 分子：玉と棒。C くろ、H しろ、Cl みどり、O あか
  const AT = { C: [6.6, '#45413d', '#77716a'], H: [4.4, '#fffdf8', '#fff'], L: [8.6, CL, '#a5d1ac'], O: [6.6, '#cf5a47', '#e79a8a'] };
  const mol = (x, y, s, at, bo, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${bo.map(([a, b, n = 1]) => { const [, x1, y1] = at[a], [, x2, y2] = at[b], l = Math.hypot(x2 - x1, y2 - y1), u = (y1 - y2) / l, v = (x2 - x1) / l; return (n === 1 ? [0] : n === 2 ? [-2.4, 2.4] : [-3.4, 0, 3.4]).map(k => `M${(x1 + u * k).toFixed(1)} ${(y1 + v * k).toFixed(1)}L${(x2 + u * k).toFixed(1)} ${(y2 + v * k).toFixed(1)}`).join(''); }).join('')}" stroke="#8b847a" stroke-width="2.2"/>${at.map(([t, a, b]) => `<circle cx="${a}" cy="${b}" r="${AT[t][0]}" fill="${AT[t][1]}"${t === 'H' ? ' stroke="#b9b2a4" stroke-width="1"' : `/><circle cx="${a - AT[t][0] * 0.3}" cy="${b - AT[t][0] * 0.35}" r="${(AT[t][0] * 0.35).toFixed(1)}" fill="${AT[t][2]}"`}/>`).join('')}</g>`;
  const cl2 = (x, y, s = 1, r = -20) => mol(x, y, s, [['L', -8, 0], ['L', 8, 0]], [[0, 1]], r);
  const o2 = (x, y, s = 1, r = 20) => mol(x, y, s, [['O', -6.5, 0], ['O', 6.5, 0]], [[0, 1, 2]], r);
  const hcl = (x, y, s = 1, r = 0) => mol(x, y, s, [['L', -2, 1], ['H', 9, -5]], [[0, 1]], r);
  const ethy = (x, y, s = 1, r = 0) => mol(x, y, s, [['C', -9, 0], ['C', 9, 0], ['H', -17, -11], ['H', -17, 11], ['H', 17, -11], ['H', 17, 11]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], r);
  const vcm = (x, y, s = 1, r = 0) => mol(x, y, s, [['C', -9, 0], ['C', 9, 0], ['H', -17, -11], ['H', -17, 11], ['L', 18, -13], ['H', 17, 11]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], r);
  const edc = (x, y, s = 1, r = 0) => mol(x, y, s, [['C', -8, 0], ['C', 8, 0], ['L', -18, -13], ['H', -19, 4], ['H', -10, 13], ['L', 18, 13], ['H', 19, -4], ['H', 10, -13]], [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7]], r);
  const acet = (x, y, s = 1) => mol(x, y, s, [['H', -22, 0], ['C', -9, 0], ['C', 9, 0], ['H', 22, 0]], [[0, 1], [1, 2, 3], [2, 3]]);
  const disc = (x, y, r, c = '#fbf3e0', ring = '#c9b48c') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ring}" stroke-width="3"/>`;
  // もの
  const pipe = (x, y, w, r, c = G, t = 0.3) => `<path d="M${x} ${y - r}H${x + w}V${y + r}H${x}A${r * 0.45} ${r} 0 0 1 ${x} ${y - r}Z" fill="${c[0]}"/><path d="M${x - r * 0.3} ${y - r * 0.72}H${x + w}V${y - r * 0.25}H${x - r * 0.42}Z" fill="${c[1]}"/><path d="M${x - r * 0.4} ${y + r * 0.35}H${x + w}V${y + r}H${x}A${r * 0.45} ${r} 0 0 1 ${x - r * 0.42} ${y + r * 0.35}Z" fill="${c[2]}"/><ellipse cx="${x + w}" cy="${y}" rx="${r * 0.45}" ry="${r}" fill="${c[1]}"/><ellipse cx="${x + w}" cy="${y}" rx="${(r * 0.45 * (1 - t)).toFixed(1)}" ry="${(r * (1 - t)).toFixed(1)}" fill="${c[3]}"/>`;
  const vpipe = (x, y, h, w, c = G) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[0]}"/><rect x="${x + w * 0.16}" y="${y}" width="${w * 0.22}" height="${h}" fill="${c[1]}"/><rect x="${x + w * 0.72}" y="${y}" width="${w * 0.28}" height="${h}" fill="${c[2]}"/>`;
  const flame = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-9 -1 -9 -11 -4 -16C-2 -19 -1 -22 0 -26C6 -20 9 -13 8 -7C7 -2 4 0 0 0Z" fill="#e8935a"/><path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-5 -1 -4 -7 0 -13C4 -8 5 -1 0 0Z" fill="#f7d98a"/>`;
  const ring = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none"><ellipse cy="3" rx="31" ry="14" stroke="#a84c39" stroke-width="16"/><ellipse rx="31" ry="13" stroke="${RED}" stroke-width="16"/><ellipse rx="31" ry="13" stroke="#fbeedb" stroke-width="16" stroke-dasharray="18.100 18.100"/><path d="M-32 -7Q-22 -16 0 -17" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>`;
  const bag = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0L-13 -22L-11 -34H-6L-5 -24Q0 -20 5 -24L6 -34H11L13 -22L14 0Q0 3 -14 0Z" fill="#fffdf8"/><path d="M5 -24L6 -34H11L13 -22L14 0L6 1Q9 -12 5 -24Z" fill="#cfdadd"/><path d="M-8 -20L-7 -4M0 -17V-6" stroke="#dfe6e6" stroke-width="2" stroke-linecap="round"/></g>`;
  const box = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 -15H17L14 0H-14Z" fill="#cfe3ea"/><path d="M8 -15H17L14 0H7Z" fill="#a9c8d3"/><rect x="-19" y="-20" width="38" height="6" rx="2.500" fill="#6a98bd"/></g>`;
  const dish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -11H20L15 0H-15Z" fill="#fffdf8"/><path d="M10 -11H20L15 0H8Z" fill="#d5d6cd"/><ellipse cy="-11" rx="20" ry="4" fill="#e9e8de"/><circle cx="-8" cy="-5" r="1" fill="#d5d6cd"/><circle cx="-2" cy="-3" r="1" fill="#d5d6cd"/><circle cx="4" cy="-5" r="1" fill="#d5d6cd"/></g>`;
  const salt = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0C-16 -6 -8 -24 0 -24S16 -6 24 0Q0 4 -24 0Z" fill="#fffdf8"/><path d="M0 -24C8 -24 16 -6 24 0Q12 2 4 2Q10 -10 0 -24Z" fill="#d9dcd6"/><path d="M-8 -8h3v3h-3zM-1 -15h3v3h-3zM3 -5h3v3h-3z" fill="#c5cdcb"/></g>`;
  const drum = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -32V0Q0 6 14 0V-32Z" fill="#5a6f86"/><path d="M5 -32V3Q11 2 14 0V-32Z" fill="#41536a"/><path d="M-14 -21Q0 -16 14 -21M-14 -10Q0 -5 14 -10" stroke="#7d93aa" stroke-width="2" fill="none"/><ellipse cy="-32" rx="14" ry="5" fill="#8aa0b6"/><ellipse cy="-32" rx="10" ry="3.200" fill="${OIL}"/></g>`;
  const powder = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0C-20 -4 -10 -25 0 -25S20 -4 30 0Q0 5 -30 0Z" fill="#fffdf8"/><path d="M0 -25C10 -25 20 -4 30 0Q18 3 8 3Q14 -12 0 -25Z" fill="#dcdcd3"/><circle cx="-34" cy="1" r="1.800" fill="#fffdf8"/><circle cx="35" cy="2" r="1.800" fill="#fffdf8"/><circle cx="-9" cy="-9" r="1.300" fill="#dcdcd3"/><circle cx="-2" cy="-16" r="1.300" fill="#dcdcd3"/></g>`;
  const coal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0L-24 -12L-13 -22L2 -20L6 -28L20 -22L24 -6L18 1Z" fill="#45413f"/><path d="M-24 -12L-13 -22L2 -20L-6 -10ZM6 -28L20 -22L12 -13L2 -20Z" fill="#6d6763"/><path d="M12 -13L24 -6L18 1H4Z" fill="#2f2c2b"/></g>`;
  const rock = (x, y, s = 1, c = ['#e9e4d6', '#fffdf8', '#c4bda9']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0L-20 -15L-6 -23L12 -20L23 -8L18 1Z" fill="${c[0]}"/><path d="M-20 -15L-6 -23L12 -20L0 -11Z" fill="${c[1]}"/><path d="M0 -11L12 -20L23 -8L18 1H5Z" fill="${c[2]}"/></g>`;
  const bolt = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -15L-8 3H0L-4 16L9 -4H1Z" fill="#f0c348"/>`;
  const table = (h, y, wall, top = '#c99f72', d = '#a97f55') => `${bg(h, wall)}<rect y="${y}" width="320" height="${h - y}" fill="${top}"/><rect y="${y}" width="320" height="4" fill="#ddb98d"/><path d="M0 ${h - 4}H320V${h}H0Z" fill="${d}" opacity=".5"/>`;
  const furnace = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 -62h14v-20h-14z" fill="#86695a"/><rect x="-34" y="-64" width="68" height="64" rx="5" fill="#b9775c"/><path d="M20 -64H29Q34 -64 34 -59V-5Q34 0 29 0H20Z" fill="#98593f"/><path d="M-34 -48H34M-34 -32H34M-34 -16H34" stroke="#cd9379" stroke-width="1.500"/><path d="M-20 -6V-26Q-20 -44 0 -44T20 -26V-6Z" fill="#5a3a30"/></g>${flame(x - 8 * s, y - 7 * s, 0.9 * s)}${flame(x + 8 * s, y - 7 * s, 0.8 * s)}`;
  const cap = (s, y, size = 13) => T(160, y, s, size);
  const check = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#5f9f7f"/><path d="M${x - 5} ${y}l4 4 7 -8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- もえかた ----------
  {
    const X = v => 72 + v * 4.8, row = (y, s, pic) => `${pic}<rect x="72" y="${y}" width="232" height="20" rx="4" fill="#fffdf8" opacity=".45"/>${T(72, y - 6, s, 12, '', 'start')}`;
    add('vb-oxygen-index', '320 254', 'もえつづけるのにいるさんその%。くうきは21。かたいえんかビニルは40から45で、ひをはなすときえる。ポリエチレンなどは17から18でもえつづける', `
      ${table(254, 206, '#d5e1e3')}
      ${T(160, 23, 'もえつづけるのに いる さんそ（％）', 13)}
      <path d="M8 88H62V92H8ZM8 138H62V142H8ZM8 188H62V192H8Z" fill="#b48a60"/>
      ${row(62, 'かたい ビニール', pipe(18, 77, 32, 10))}${row(112, 'ポリエチレン', bag(35, 138, 0.95))}${row(162, 'ポリスチレン', dish(35, 188, 1.1))}
      <rect x="72" y="62" width="${40 * 4.8}" height="20" rx="4" fill="${G[0]}"/><rect x="${X(40)}" y="62" width="${5 * 4.8}" height="20" rx="3" fill="${G[1]}"/><rect x="74" y="65" width="186" height="4" rx="2" fill="${G[1]}"/>
      ${[112, 162].map(y => `<rect x="72" y="${y}" width="${17 * 4.8}" height="20" rx="4" fill="#dd9460"/><rect x="${X(17)}" y="${y}" width="4.800" height="20" fill="#f0c29a"/><rect x="74" y="${y + 3}" width="76" height="4" rx="2" fill="#edb68c"/>${flame(X(18), y + 1, 0.72)}`).join('')}
      <path d="M${X(21)} 48V200" stroke="#3f77a6" stroke-width="3" stroke-dasharray="6 4"/>
      <g class="lb">${T(222, 77, '40〜45', 13, '#fff', 'middle', 700)}${T(210, 127, '17〜18', 13)}${T(210, 177, '17〜18', 13)}</g>
      ${tg(X(21), 212, 'くうき 21')}${T(160, 241, 'せんより みぎは、ひを はなすと きえる', 13)}`);
  }
  add('vb-hcl-stop', '320 230', 'えんかビニルがあつくなると、えんそがえんかすいそになってでてくる。それがもえるはんのうをとめ、ひょうめんをさんそからおおう', `
    ${bg(230, '#e3e8e2')}<rect y="198" width="320" height="32" fill="#c99f72"/><rect y="198" width="320" height="4" fill="#ddb98d"/>
    <path d="M26 156C24 104 60 92 100 96C150 100 190 88 240 96C290 98 306 118 304 156Z" fill="#a9d2ac" opacity=".6"/><path d="M40 156C40 122 76 112 120 116C180 120 230 110 292 156Z" fill="#8cc396" opacity=".45"/>
    <rect x="14" y="150" width="292" height="42" rx="6" fill="${G[0]}"/><rect x="14" y="150" width="292" height="9" rx="4" fill="${G[1]}"/><path d="M14 176H306V186Q306 192 300 192H20Q14 192 14 186Z" fill="${G[2]}"/>
    <path d="M44 150Q64 172 88 150Z" fill="#75503d"/><path d="M52 150Q64 162 80 150Z" fill="#d9793f"/>${flame(65, 154, 1.35)}
    ${shadow(160, 200, 140, 4)}
    ${hcl(104, 134)}${hcl(134, 114, 1, 30)}${hcl(166, 136, 1, -30)}${hcl(200, 116)}${hcl(232, 136, 1, 40)}${hcl(264, 118, 1, -20)}${hcl(98, 107, 1, -40)}
    ${arrow(120, 126, 0, 9, '#4f8f62', 5)}${arrow(183, 126, 0, 9, '#4f8f62', 5)}${arrow(248, 126, 0, 9, '#4f8f62', 5)}
    ${o2(176, 72)}${o2(286, 74, 1, -30)}${o2(230, 60, 1, 5)}
    <path d="M170 84Q158 94 148 82" stroke="#b8503c" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M148 88V80H155" stroke="#b8503c" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${tg(74, 66, ['ひの いきおいを', 'とめる'], [[66, 130]])}${tg(246, 28, 'さんそ', [[236, 58]])}${tg(258, 178, 'えんかビニル')}${tg(136, 26, 'えんかすいそ', [[133, 112]])}
    ${T(160, 219, 'ひょうめんを さんそから おおう', 13)}`);
  {
    const W = [['かたい', 'ビニール', 157, 40], ['ポリ', 'エチレン', 1450, 120], ['ポリ', 'プロピレン', 1106, 200], ['ポリ', 'スチレン', 1088, 280]];
    add('vb-heat-release', '320 288', 'もえたときにだすねつ。かたいえんかビニルは157、ポリエチレンは1450、ポリプロピレン1106、ポリスチレン1088', `
      ${bg(288, '#f1ddc4')}<path d="M0 44H320M0 80H320M0 116H320M0 152H320" stroke="#e5cba9" stroke-width="2"/><rect y="188" width="320" height="100" fill="#c99f72"/><rect y="188" width="320" height="5" fill="#ddb98d"/><rect y="264" width="320" height="24" fill="#b98c5e"/>
      ${T(160, 23, 'もえた ときに だす ねつ', 13)}
      ${W.map(([a, b, v, x], i) => { const h = v * 0.09, c = i ? ['#dd8250', '#efb07c', '#bf6339'] : [G[0], G[1], G[2]]; return `<rect x="${x - 23}" y="${(188 - h).toFixed(1)}" width="46" height="${h.toFixed(1)}" fill="${c[0]}"/><rect x="${x - 23}" y="${(188 - h).toFixed(1)}" width="8" height="${h.toFixed(1)}" fill="${c[1]}"/><rect x="${x + 13}" y="${(188 - h).toFixed(1)}" width="10" height="${h.toFixed(1)}" fill="${c[2]}"/>${T(x, (181 - h).toFixed(1), v, 13, '', 'middle', 700)}${T(x, 243, a, 12)}${T(x, 257, b, 12)}`; }).join('')}
      ${flame(120, 184, 1)}${flame(200, 184, 0.9)}${flame(280, 184, 0.9)}
      ${shadow(41, 224, 22)}${pipe(24, 214, 32, 10)}${shadow(120, 226, 18)}${bag(120, 226, 0.85)}${shadow(200, 226, 20)}${box(200, 226)}${shadow(280, 226, 20)}${dish(280, 225)}
      ${T(160, 281, 'ビニールは やく 9ぶんの 1', 13)}`);
  }
  add('vb-soft-burns', '320 226', 'ただし、かそざいがたくさんはいったやわらかいビニールは、かそざいがもえるので、もえやすくなる', `
    ${bg(226, '#dbe4e6')}<rect x="160" width="160" height="226" fill="#f0dcc6"/><rect y="146" width="320" height="80" fill="#8d9a9f"/><rect y="146" width="320" height="4" fill="#b5c0c3"/>
    <path d="M18 164H146L154 174H10ZM174 164H302L310 174H166Z" fill="#c3cccf"/><path d="M10 174H154V178H10ZM166 174H310V178H166Z" fill="#6c797f"/>
    <path d="M38 142h14l4 24h-22zM108 142h14l4 24h-22z" fill="#7a5f4b"/>${pipe(26, 128, 104, 17)}
    <path d="M50 110q-4 -7 0 -13t0 -13" stroke="#fffdf8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 111h22" stroke="#6b5a4c" stroke-width="4" stroke-linecap="round" opacity=".6"/>${check(80, 86)}
    <path d="M190 166V96M276 166V96" stroke="#7a5f4b" stroke-width="5"/><path d="M184 98H282" stroke="#97785f" stroke-width="6" stroke-linecap="round"/>
    <path d="M198 96Q196 92 202 92H262Q268 92 268 98C266 116 274 130 268 148C262 156 254 146 246 152C238 158 230 148 222 153C212 158 204 154 200 148C196 130 202 114 198 96Z" fill="#8fbccb"/><path d="M214 94C212 116 218 130 214 152M240 94C238 114 244 130 240 153" stroke="#b7d8e2" stroke-width="4" fill="none"/><path d="M262 92Q268 92 268 98C266 116 274 130 268 148Q264 153 258 151C264 130 256 112 262 92Z" fill="#6d9cae"/>
    ${[[206, 104], [226, 108], [250, 102], [206, 124], [228, 128], [250, 122], [206, 143], [230, 146], [262, 112], [218, 116], [240, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.800" fill="${PL}"/><circle cx="${x - 1}" cy="${y - 1}" r="1.300" fill="#f8e3a0"/>`).join('')}
    <path d="M246 151Q254 138 270 142L268 150Q258 156 246 151Z" fill="#6b4a3c"/>${flame(259, 149, 1.25)}
    ${tg(82, 24, 'かたい ビニール')}${T(82, 56, 'もえにくい', 15, '', 'middle', 700)}${tg(240, 24, 'かそざいが おおいと')}${T(240, 56, 'もえやすい', 15, '', 'middle', 700)}
    ${tg(214, 204, 'かそざい', [[206, 143]])}`);

  // ---------- うきしずみ ----------
  add('vb-sink-float', '320 236', 'みずにいれると、ポリエチレンやポリプロピレンのかけらはうく。えんかビニルのかけらはしずむ', `
    ${room(236, 196, '#f3e2cc', '#c99f72')}
    ${person(280, 200, 2.7, { top: '#e5b844', legs: false, hair: '#5a4334', mouth: 'M-1.500 -27.800Q0 -25 1.500 -27.800Z' })}<rect y="188" width="320" height="48" fill="#c99f72"/><rect y="188" width="320" height="5" fill="#ddb98d"/>
    ${shadow(134, 198, 118, 6)}<path d="M20 74H244V190Q244 196 238 196H26Q20 196 20 190Z" fill="#e6f1f3" opacity=".9"/><path d="M24 96H240V188Q240 192 236 192H28Q24 192 24 188Z" fill="#8fc3da"/><path d="M24 96H240V104H24Z" fill="#b9dce9"/><path d="M34 112V176" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M20 74H244" stroke="#b5cdd5" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 93C54 87 66 95 86 89L90 99C74 104 58 98 46 103Z" fill="#fffdf8"/><path d="M46 103C58 98 74 104 90 99L89 96C72 101 58 95 45 99Z" fill="#cbdadd"/>
    <path d="M118 88H146L143 102H121Z" fill="#6a98bd"/><path d="M118 88H146V92H118Z" fill="#9dc0d9"/><path d="M137 92h8l-2 10h-7z" fill="#4f7fa8"/>
    ${pipe(178, 180, 34, 11)}${shadow(196, 191, 26, 2.500)}${arrow(212, 160, 180, 34, '#fffdf8', 7)}
    ${tg(58, 26, 'ポリエチレン', [[66, 93]])}${tg(120, 54, 'ポリプロピレン', [[131, 91]])}${tg(208, 26, 'えんかビニル', [[190, 172]])}
    ${T(94, 128, 'うく', 15, '#24435a', 'middle', 700)}${T(158, 150, 'しずむ', 15, '#24435a', 'middle', 700)}
    ${T(160, 220, 'ビニールは みずの やく 1.4ばい おもい', 13)}`);
  add('vb-ring-air', '320 236', 'うきわがうくのは、ビニールのまくがなかにくうきをとじこめているから。まくだけならしずむ', `
    ${bg(236, '#cfe6ee')}${cloud(280, 26, 0.8)}<path d="M0 72H320V108H0Z" fill="#e5d7bd"/><path d="M0 72H320V78H0Z" fill="#f4ebd8"/><path d="M0 106H320V236H0Z" fill="#6fb0cd"/><path d="M0 106H320V114H0Z" fill="#a5d3e4"/><path d="M0 206H320V236H0Z" fill="#a9cfdc"/><path d="M0 206H320M40 206L20 236M100 206L90 236M160 206V236M220 206L230 236M280 206L300 236" stroke="#8dbccc" stroke-width="2"/>
    <path d="M52 78C70 60 144 60 162 78L160 98C140 84 74 84 54 98Z" fill="${RED}"/><path d="M80 67C96 63 118 63 134 67L132 87C118 84 96 84 82 87Z" fill="#fbeedb"/>
    ${[48, 166].map(x => `<circle cx="${x}" cy="94" r="25" fill="${RED}"/><circle cx="${x}" cy="94" r="21.500" fill="#f3f8f6"/><path d="M${x - 17} 88A18 18 0 0 1 ${x - 4} 77" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-8, -4], [6, -9], [9, 5], [-4, 9], [-13, 5], [1, 0]].map(([a, b]) => `<circle cx="${x + a}" cy="${94 + b}" r="2.600" fill="#8fc0d6"/>`).join('')}`).join('')}
    <path d="M23 106H20M73 106Q107 102 141 106M191 106H320" stroke="#e8f5f8" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${shadow(262, 211, 42, 4)}<path d="M222 208C226 198 240 204 250 198C262 193 272 203 284 198C296 195 304 203 302 209C288 213 238 214 222 208Z" fill="${RED}"/><path d="M243 201C250 197 256 196 262 197L264 211H246Z" fill="#fbeedb"/><path d="M230 206Q260 202 294 206" stroke="#a84c39" stroke-width="2" fill="none"/>
    ${arrow(262, 186, 180, 40, '#fffdf8', 8)}
    ${tg(107, 28, 'くうきが はいって いる', [[54, 84], [160, 84]])}${tg(166, 146, 'うく', [], 15)}${tg(260, 60, 'まくだけ')}${tg(218, 172, 'しずむ', [], 13)}${tg(76, 164, 'ビニールの まく', [[62, 115]])}`);

  // ---------- コード・つかいみち・パイプ ----------
  add('vb-cord', '320 244', 'でんきのコードは、なかのどうせんをえんかビニルでおおっている。でんきをとおしにくく、いろがつけられ、まがる', `
    ${bg(244, '#d9b88e')}<path d="M0 58H320M0 122H320M0 184H320" stroke="#c9a577" stroke-width="2"/><path d="M60 0V58M210 58V122M90 122V184M250 184V244" stroke="#c9a577" stroke-width="2"/>
    <path d="M-6 82H176V100H-6Z" fill="#2a2924" opacity=".14"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M160 ${53 + i * 6}C196 ${53 + i * 6} 214 ${46 + i * 9} 244 ${42 + i * 11}" stroke="${['#e9a873', '#d58a52', '#e3985f', '#c97a44', '#b56a38'][i]}" stroke-width="7.500" stroke-linecap="round" fill="none"/>`).join('')}
    <path d="M-6 36H172V94H-6Z" fill="#6a98bd"/><path d="M-6 42H172V52H-6Z" fill="#9dc0d9"/><path d="M-6 78H172V94H-6Z" fill="#4b7798"/><ellipse cx="172" cy="65" rx="10" ry="29" fill="#86aeca"/><ellipse cx="172" cy="65" rx="6" ry="18" fill="#c97a44"/>
    ${bolt(214, 65, 1.1)}
    ${[['#c9634e', '#a84c39', 0], ['#e5b844', '#c2932c', 16], ['#5f9f7f', '#447c60', 32]].map(([c, d, k]) => `<path d="M-6 ${150 + k}C40 ${132 + k} 62 ${200 + k * 0.6} 104 ${178 + k * 0.6}S150 ${124 + k} 190 ${146 + k}S250 ${190 + k * 0.7} 326 ${146 + k}" stroke="${d}" stroke-width="12" fill="none"/><path d="M-6 ${148 + k}C40 ${130 + k} 62 ${198 + k * 0.6} 104 ${176 + k * 0.6}S150 ${122 + k} 190 ${144 + k}S250 ${188 + k * 0.7} 326 ${144 + k}" stroke="${c}" stroke-width="8" fill="none"/>`).join('')}
    ${tg(50, 18, 'ビニール', [[50, 47]])}${tg(280, 26, 'どう', [[236, 45]])}${tg(92, 114, 'でんきを とおさない')}${tg(250, 128, 'いろが つけられる')}${tg(98, 226, 'くにゃっと まがる')}`);
  {
    const k = 0.5, R = [['パイプ', 335], ['でんせんの そと', 117], ['かべがみ', 56], ['つぎて', 38], ['あまどい', 31]];
    const icon = [pipe(16, 0, 28, 9), `<path d="M14 6C22 -14 30 14 46 -6" stroke="#4b7798" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M46 -6l6 -7" stroke="#d58a52" stroke-width="3.500" stroke-linecap="round"/>`, `<path d="M18 -9H44V12H18Z" fill="#e9dcc0"/><path d="M24 -9V12M31 -9V12M38 -9V12" stroke="#d2bf98" stroke-width="2"/><rect x="14" y="-13" width="34" height="8" rx="4" fill="#cdb88f"/>`, `<path d="M16 -10H40Q44 -10 44 -6V12H30V4H16Z" fill="${G[0]}"/><path d="M16 -7H38V-3H16Z" fill="${G[1]}"/><path d="M13 -12H20V6H13ZM28 9H46V14H28Z" fill="${G[2]}"/>`, `<path d="M12 -12L48 -6V4Q46 9 40 8L16 4Q12 3 12 -2Z" fill="#8a7a69"/><path d="M12 -12L48 -6V-2L12 -8Z" fill="#b5a48f"/><path d="M34 6V14H42V8Z" fill="#6f6152"/>`];
    const col = [G, ['#6a98bd', '#9dc0d9', '#4b7798'], ['#e4d3ac', '#f6ecd3', '#c7b184'], G, ['#8a7a69', '#b5a48f', '#6f6152']];
    add('vb-uses', '320 262', '2016ねんのしゅっか。いちばんおおいのはかたいビニールのパイプで33まん5せんトン。でんせんのそとは11まん7せんトン', `
      ${bg(262, '#dbe8e6')}<path d="M0 226H320V262H0Z" fill="#b99d78"/><path d="M0 226H320V231H0Z" fill="#8fb583"/>
      ${T(160, 23, 'ビニールの つかいみち（2016ねん）', 13)}
      ${R.map(([s, v], i) => { const y = 52 + i * 37, w = +(v * k).toFixed(1), c = col[i]; return `<g transform="translate(0 ${y})">${icon[i]}</g>${T(62, y - 5, s, 12, '', 'start')}<rect x="62" y="${y}" width="${w}" height="15" fill="${c[0]}"/><rect x="62" y="${y + 2}" width="${w}" height="3.500" fill="${c[1]}"/><rect x="62" y="${y + 11}" width="${w}" height="4" fill="${c[2]}"/>${T(68 + w, y + 12, v + 'せんトン', 12, '', 'start')}`; }).join('')}
      ${T(160, 250, 'たてものと みちの したで はんぶん いじょう', 13)}`);
  }
  add('vb-pipe-colors', '320 240', 'すいどうのVPかんとはいすいのVUかんははいいろ。しょうげきにつよいすいどうようのHIVPかんはこいあお', `
    ${bg(240, '#dfe7dc')}<path d="M0 0H320V14H0Z" fill="#8a9a7c"/><path d="M0 210H320V240H0Z" fill="#c4b594"/>
    <path d="M34 14H46V214H34ZM164 14H176V214H164Z" fill="#a4764d"/><path d="M42 14H46V214H42ZM172 14H176V214H172Z" fill="#835a38"/>
    ${[84, 146, 208].map(y => `<rect x="24" y="${y}" width="162" height="7" rx="2" fill="#c08f61"/><rect x="24" y="${y + 5}" width="162" height="3" fill="#8f653f"/>`).join('')}
    ${pipe(14, 63, 180, 21, G, 0.32)}${pipe(14, 125, 180, 21, G, 0.14)}${pipe(14, 187, 180, 21, N, 0.32)}
    ${tg(262, 63, ['VP', 'すいどう'], [[200, 50]])}${tg(262, 125, ['VU', 'はいすい'], [[201, 111]])}${tg(262, 187, ['HIVP すいどう', 'こい あお'], [[200, 174]])}
    ${T(100, 67, 'はいいろ', 13)}${T(100, 129, 'はいいろ', 13)}
    ${T(160, 230, 'あつさ・つよさで いろが ちがう', 13)}`);

  // ---------- ひょうじ・みてみよう ----------
  const tiles = (h, c = '#d3e6e6', l = '#e8f3f1') => `${bg(h, c)}<path d="M0 36H320M0 72H320M0 108H320M0 144H320M40 0V${h}M80 0V${h}M120 0V${h}M160 0V${h}M200 0V${h}M240 0V${h}M280 0V${h}" stroke="${l}" stroke-width="2.500"/>`;
  const washbowl = (x, y, s = 1, c = ['#e59f9b', '#f3c4bf', '#c57c7c', '#b56a6c']) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-52 -38L-38 0Q0 8 38 0L52 -38Z" fill="${c[0]}"/><path d="M26 -36L18 4Q30 3 38 0L52 -38Z" fill="${c[2]}"/><ellipse cy="-38" rx="54" ry="12" fill="${c[1]}"/><ellipse cy="-37" rx="47" ry="9" fill="${c[3]}"/><path d="M-42 -36Q0 -22 42 -36Q0 -26 -42 -36Z" fill="${c[0]}"/></g>`;
  add('vb-label', '320 230', 'せんめんきなどのひょうじに「げんりょうじゅし　えんかビニルじゅし」とかいてある', `
    ${tiles(230)}<rect y="150" width="320" height="80" fill="#b9cfd0"/><path d="M0 150H320V156H0Z" fill="#e8f3f1"/>
    ${shadow(84, 170, 58, 8)}${washbowl(82, 166, 1.2)}<path d="M55 138L90 141V160L58 157Z" fill="#fffdf8"/><path d="M60 143l22 2M61 148l22 2M61 153l16 1.500" stroke="#9aa6ac" stroke-width="1.600"/>
    <path d="M90 141L172 36V152L90 160Z" fill="#fffdf8" opacity=".45"/><rect x="175" y="39" width="134" height="120" rx="6" fill="#2a2924" opacity=".13"/><rect x="172" y="36" width="134" height="120" rx="6" fill="#fffaf0"/><path d="M172 42Q172 36 178 36H300Q306 36 306 42V62H172Z" fill="#6a98bd"/>
    <g class="lb">${T(239, 54, 'ひんしつ ひょうじ', 12.5, '#fff', 'middle', 700)}${T(239, 84, 'げんりょう じゅし', 12.5)}${T(239, 112, 'えんかビニル', 15, '#b8503c', 'middle', 700)}${T(239, 131, 'じゅし', 15, '#b8503c', 'middle', 700)}</g><path d="M186 94H292" stroke="#d3cbb9" stroke-width="1.500"/><path d="M196 141H282" stroke="#c9634e" stroke-width="2"/>
    ${tg(76, 78, 'せんめんき', [[70, 113]])}
    ${T(160, 208, 'なにで できて いるか かく きまり', 13.5)}`);
  add('vb-pvc-mark', '320 240', 'プラスチックのようきやほうそうにはプラマーク。そのしたにざいしつのきごうをそえるのがのぞましい。えんかビニルはPVC', `
    ${bg(240, '#ead7bb')}<path d="M0 0H320V10H0Z" fill="#b48a60"/><rect y="196" width="320" height="44" fill="#c99f72"/><rect y="196" width="320" height="5" fill="#ddb98d"/>
    <path d="M10 196V150H54V196ZM268 196V136H308V196Z" fill="#d4b78f"/><path d="M10 150H54V160H10ZM268 136H308V148H268Z" fill="#c0a077"/>
    ${shadow(162, 200, 66, 6)}<path d="M104 26H216Q224 26 224 34V190Q224 198 216 198H104Q96 198 96 190V34Q96 26 104 26Z" fill="#7fb0c4"/><path d="M208 26H216Q224 26 224 34V190Q224 198 216 198H208Z" fill="#5d8fa5"/><path d="M146 32H174V38H146Z" fill="#ead7bb"/><path d="M104 48V180" stroke="#b6d6e1" stroke-width="4" stroke-linecap="round"/>
    <rect x="114" y="52" width="88" height="132" rx="6" fill="#fffdf8"/>
    <path d="M128 98V74Q128 66 136 66H172" fill="none" stroke="#3d6f62" stroke-width="5"/><path d="M170 58L182 66L170 74Z" fill="#3d6f62"/><path d="M188 84V110Q188 118 180 118H144" fill="none" stroke="#3d6f62" stroke-width="5"/><path d="M146 110L134 118L146 126Z" fill="#3d6f62"/>
    ${T(158, 99, 'プラ', 20, '#3d6f62', 'middle', 700)}${T(158, 156, 'PVC', 22, '#3d6f62', 'middle', 700)}<path d="M134 164H182" stroke="${RED}" stroke-width="2.500"/>
    ${tg(268, 76, ['マークは', 'かならず'], [[190, 92]])}${tg(47, 124, ['きごうは', 'あると よい'], [[129, 148]])}
    ${T(160, 224, 'えんかビニルの きごうは PVC', 13.5)}`);
  add('vb-look-label', '320 244', 'おふろのおもちゃやせんめんきのひょうじをみて、えんかビニルじゅしかポリエチレンか、よそうしてからよむ', `
    ${tiles(244, '#dceae0', '#eef5ec')}
    ${person(62, 218, 2.4, { top: '#e5b844', legs: false, hair: '#6b4a35', long: true, mouth: 'M-1.300 -27.200H1.300' })}
    <path d="M0 176H320V244H0Z" fill="#f4f1e8"/><path d="M0 176H320V184H0Z" fill="#fffdf8"/><path d="M0 206H320V244H0Z" fill="#cfdcd8"/>
    ${washbowl(144, 176, 0.62, ['#7fb0c4', '#b6d6e1', '#5d8fa5', '#4b7b90'])}
    <path d="M192 176C180 160 190 146 208 146C216 146 220 148 226 146C216 130 224 114 240 114C256 114 264 130 254 144C268 152 262 170 252 177Q220 182 192 176Z" fill="#edc552"/><path d="M192 176C184 168 184 158 190 152C196 168 224 172 262 162C260 170 256 174 252 177Q220 182 192 176Z" fill="#cd9f34"/><path d="M204 156Q216 150 228 158Q218 170 206 164Z" fill="#d9ad3f"/><path d="M256 124Q268 124 270 130Q264 135 255 133Z" fill="#dd8250"/><circle cx="244" cy="126" r="2.600" fill="${INK}"/><ellipse cx="238" cy="134" rx="4" ry="2.600" fill="#e59f7b" opacity=".7"/>
    <path d="M84 92L74 106L100 98Z" fill="#fffdf8"/><rect x="10" y="38" width="124" height="60" rx="14" fill="#fffdf8"/>${T(72, 62, 'えんかビニル？', 13)}${T(72, 84, 'ポリエチレン？', 13)}
    <path d="M216 176L198 188M246 176L304 188" stroke="#8a7a69" stroke-width="1.500"/>
    <rect x="198" y="186" width="112" height="50" rx="5" fill="#fffdf8"/><path d="M198 191Q198 186 203 186H305Q310 186 310 191V202H198Z" fill="#6a98bd"/>${T(254, 198.500, 'ざいしつ', 12, '#fff', 'middle', 700)}${T(254, 217, 'えんかビニル', 12)}${T(254, 231, 'じゅし', 12)}
    ${tg(240, 92, 'おふろの おもちゃ', [[240, 116]])}${T(160, 23, 'どっちかな？', 15, '', 'middle', 700)}${T(98, 222, 'よそうしてから', 13)}${T(98, 238, 'ひょうじを よむ', 13)}`);
  add('vb-look-pipe', '320 250', 'いえのかべぞいをとおるかんのいろを、みるだけでくらべる。はいいろかこいあおか', `
    ${bg(250, '#cfe6ee')}${cloud(286, 40, 0.8)}<path d="M0 26H236V216H0Z" fill="#eedfc4"/><path d="M0 52H236M0 78H236M0 104H236M0 130H236M0 156H236M0 182H236" stroke="#dfcca9" stroke-width="2"/><path d="M0 10H250V28H0Z" fill="#7a5f56"/><path d="M0 10H250V16H0Z" fill="#9a7d70"/><path d="M236 28V216H228V28Z" fill="#d4bd97"/>
    <path d="M236 176H320V216H236Z" fill="#8fb583"/><path d="M0 198H236V216H0Z" fill="#b9b3a6"/><path d="M0 214H320V250H0Z" fill="#b8a787"/><path d="M0 214H320V218H0Z" fill="#cdbf9f"/>
    <rect x="102" y="50" width="54" height="56" rx="3" fill="${WHITE}"/><rect x="107" y="55" width="44" height="46" fill="#9cc6d6"/><path d="M129 55v46M107 78h44" stroke="${WHITE}" stroke-width="3"/>
    ${vpipe(40, 28, 188, 18)}<path d="M36 70h26v6H36zM36 150h26v6H36z" fill="${G[3]}"/>
    ${vpipe(176, 122, 94, 14, N)}<path d="M176 130V122Q176 112 186 112H202V126H190V130Z" fill="${N[0]}"/><path d="M200 108h8v22h-8z" fill="${S.d}"/><path d="M206 114h12q6 0 6 8v6h-8v-4h-10zM209 104h10v4h-3v8h-4v-8h-3z" fill="#c2a14b"/><path d="M172 160h22v5h-22z" fill="${N[3]}"/>
    ${shadow(276, 230, 24, 4)}${person(276, 230, 2.1, { top: '#6a98bd', bottom: '#c9634e', arm: '<path d="M-6 -21.500L-9 -16L-5 -13M6 -21.500L9 -16L5 -13" stroke="#5583a6" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' })}
    <path d="M250 158L202 162M250 152L68 122" stroke="#c97f3e" stroke-width="2.200" stroke-dasharray="5 4"/>
    ${tg(92, 203, 'はいいろ', [[50, 186]])}${tg(138, 176, 'こい あお', [[183, 180]])}${T(276, 82, 'みるだけ', 15, '', 'middle', 700)}${T(276, 102, 'さわらない', 13)}
    ${T(120, 239, 'なんいろの パイプかな？', 13)}`);
  add('vb-look-hard-soft', '320 236', 'おなじえんかビニルなのに、パイプはかたく、うきわはやわらかい。なにがちがうのかかんがえる', `
    ${bg(236, '#cfe6ee')}${cloud(40, 62, 0.8)}${cloud(290, 58, 0.7)}<path d="M0 110Q80 96 160 106T320 102V236H0Z" fill="#a9c79a"/><path d="M0 140Q100 128 200 138T320 134V236H0Z" fill="#8fb583"/>
    <path d="M22 172h10v26h-10zM98 172h10v26h-10z" fill="#835a38"/><rect x="10" y="162" width="112" height="11" rx="2" fill="#c08f61"/><rect x="10" y="169" width="112" height="4" fill="#97683f"/>
    ${pipe(18, 145, 92, 17)}
    ${shadow(256, 192, 54, 7)}<g transform="translate(256 168)" fill="none"><path d="M-44 0C-44 -22 -26 -28 -14 -26C-4 -24 4 -16 12 -18C30 -30 46 -18 44 0C42 20 22 24 0 24S-42 20 -44 0Z" fill="${RED}"/><path d="M-44 0C-42 20 -22 24 0 24S42 20 44 0C46 30 24 31 0 31S-46 28 -44 0Z" fill="#a84c39"/><path d="M-14 -26C-4 -24 4 -16 12 -18L10 -3Q-2 -8 -11 -6ZM-44 0Q-43 13 -35 18L-17 6Q-22 2 -21 -2ZM44 0Q42 13 34 19L16 6Q21 2 20 -2Z" fill="#fbeedb"/><path d="M-21 0C-20 -8 -10 -8 0 -5C10 -7 20 -6 20 1C18 9 -18 10 -21 0Z" fill="#7da374"/><path d="M-36 -6Q-32 -17 -22 -19" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".6"/></g>
    <path d="M326 80L296 96L306 118L326 108Z" fill="#6a98bd"/><path d="M326 98L303 111L306 118L326 108Z" fill="#4b7798"/><path d="M286 118L268 144" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/><path d="M282 104Q290 95 299 97L306 115Q300 128 290 128Q282 127 280 118Z" fill="${SKIN}"/><path d="M285 126q4 -5 8 -5M291 128q3 -5 7 -6" stroke="#e0ae88" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    ${person(166, 200, 1.85, { top: '#e5b844', bottom: '#4f6f8c', mouth: 'M-1.300 -27.200H1.300' })}
    ${tg(160, 24, 'おなじ えんかビニル', [], 14)}${tg(62, 112, 'かたい', [[62, 134]], 14)}${tg(222, 80, 'やわらかい', [], 14)}${T(160, 224, 'なにが ちがう？', 16, '', 'middle', 700)}`);

  // ---------- つくりかた ----------
  add('vp-salt-electrolysis', '320 232', 'しお（えんかナトリウム）をとかしたみずにでんきをながすと、えんそがとりだせる', `
    ${table(232, 186, '#dfe5da')}<path d="M0 24H320V28H0Z" fill="#c9cfbf"/>
    ${shadow(42, 190, 32, 4)}${salt(42, 188, 1.25)}<path d="M20 168L58 146" stroke="#8a7a69" stroke-width="0"/>
    ${arrow(92, 152, 90, 16)}
    ${shadow(156, 192, 60, 5)}<path d="M100 88H212V184Q212 192 204 192H108Q100 192 100 184Z" fill="#edf5f5"/><path d="M104 108H208V184Q208 188 204 188H108Q104 188 104 184Z" fill="#9fcbdc"/><path d="M104 108H208V114H104Z" fill="#c8e3ec"/><path d="M110 122V176" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    <rect x="124" y="80" width="11" height="94" fill="${S.d}"/><rect x="124" y="80" width="4" height="94" fill="${S.b}"/><rect x="176" y="80" width="11" height="94" fill="${S.d}"/><rect x="176" y="80" width="4" height="94" fill="${S.b}"/>
    <path d="M130 82V46H138M182 82V46H174" stroke="#6b5a4c" stroke-width="3" fill="none"/><rect x="134" y="34" width="44" height="24" rx="4" fill="#5d6c75"/><rect x="166" y="34" width="12" height="24" rx="4" fill="${RED}"/>${bolt(151, 46, 0.65)}
    <path d="M168 104V78Q168 68 178 68H196Q206 68 206 78V78H270V92H206V104Z" fill="#d6e8d3" opacity=".85"/>
    ${[[194, 166], [201, 152], [193, 140], [201, 128], [195, 118], [170, 158], [168, 136], [171, 122], [198, 92], [214, 85], [234, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.600" fill="${CL}"/><circle cx="${x - 1}" cy="${y - 1}" r="1.200" fill="#cfe8d2"/>`).join('')}
    ${shadow(278, 191, 28, 4)}<path d="M264 72H284V120L306 178Q308 190 298 190H254Q244 190 248 178L264 120Z" fill="#edf5f1"/><path d="M267 98H281V122L302 180Q303 186 297 186H255Q250 186 252 180L267 122Z" fill="#c5dfb7"/>${cl2(268, 166, 0.95)}${cl2(284, 146, 0.8, 40)}${cl2(290, 172, 0.7, 10)}
    ${tg(42, 134, 'しお', [[42, 164]])}${tg(66, 46, ['でんきで', 'わける'], [[137, 46]])}${tg(274, 42, 'えんそ', [[274, 116]], 13)}${tg(64, 100, 'とかした みず', [[114, 118]])}
    ${T(160, 218, 'しおみずから えんそが とりだせる', 13)}`);
  {
    const H = 130, g = (x, p) => { const top = 60, a = +(H * p).toFixed(1); return `<path d="M${x - 5} 48H${x + 69}V54H${x + 65}V196H${x - 1}V54H${x - 5}Z" fill="#f4f8f5"/>${p ? `<rect x="${x + 2}" y="${top}" width="60" height="${a}" fill="${CL}"/><rect x="${x + 2}" y="${top}" width="60" height="5" fill="#a5d1ac"/>` : ''}<rect x="${x + 2}" y="${top + a}" width="60" height="${(H - a).toFixed(1)}" fill="${OIL}"/><rect x="${x + 2}" y="${top + a}" width="60" height="5" fill="#736860"/><path d="M${x + 9} 68V182" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28"/>`; };
    add('vp-ethylene-share', '320 258', 'えんかビニルは、のこりのやく4わりがせきゆからとったエチレン。ポリエチレンは、ぜんぶせきゆからつくる', `
      ${table(258, 192, '#efe0c8')}${T(160, 24, 'せきゆから とる ぶぶん', 14)}
      ${shadow(118, 197, 46, 5)}${shadow(238, 197, 46, 5)}${g(86, 0.57)}${g(206, 0)}
      <g class="lb">${T(118, 101, 'えんそ', 13.5, '#fff', 'middle', 700)}${T(118, 162, 'せきゆ', 13.5, '#fff', 'middle', 700)}${T(118, 180, 'やく4わり', 11.5, '#fff', 'middle', 700)}${T(238, 122, 'ぜんぶ', 13.5, '#fff', 'middle', 700)}${T(238, 140, 'せきゆ', 13.5, '#fff', 'middle', 700)}</g>
      ${shadow(42, 197, 30, 4)}${ring(42, 180, 0.72)}${pipe(22, 148, 34, 10)}${shadow(294, 199, 18, 3)}${bag(294, 199, 1.1)}
      ${T(118, 215, 'えんかビニル', 13)}${T(238, 215, 'ポリエチレン', 13)}${T(160, 245, 'ビニールは せきゆが はんぶん いか', 13.5)}`);
  }
  {
    const Y = '#c97f3e';
    add('pvc-process', '320 318', 'しおをでんきでわけてえんそ、せきゆからエチレン。まぜてにえんかエチレンにして、ねつでわるとえんかビニル。あまったえんかすいそもまたつかう。さいごにつなげてこなにする', `
      ${bg(318, '#dbe5e2')}<path d="M0 146H320V318H0Z" fill="#d2dcd6"/><path d="M0 142H320V148H0Z" fill="#b3c0ba"/><rect y="290" width="320" height="28" fill="#beb49f"/><rect y="290" width="320" height="4" fill="#9f9682"/>
      <path d="M0 58H60V62H0ZM0 128H60V132H0Z" fill="#a98a63"/>
      ${salt(32, 58, 0.95)}${arrow(86, 44, 90, 14, Y)}${bolt(76, 24, 0.7)}${disc(114, 44, 23)}${cl2(114, 44)}
      ${drum(32, 128, 0.95)}${arrow(86, 112, 90, 14, Y)}${disc(114, 112, 25)}${ethy(114, 112)}
      ${arrow(176, 70, 110, 24, Y)}${arrow(176, 98, 78, 24, Y)}
      <path d="M194 128h8v18h-8zM282 128h8v18h-8z" fill="${S.k}"/><rect x="182" y="30" width="122" height="108" rx="28" fill="${S.b}"/><path d="M280 32Q304 36 304 58V110Q304 134 280 137Z" fill="${S.d}"/><path d="M192 58V108" stroke="${S.l}" stroke-width="5" stroke-linecap="round"/><path d="M230 18h26v14h-26z" fill="${S.d}"/>${disc(243, 80, 29)}${edc(243, 80, 1.05)}
      ${arrow(250, 166, 180, 14, Y)}
      ${furnace(250, 246, 1.05)}
      ${arrow(200, 228, 270, 12, Y)}${disc(166, 230, 24)}${vcm(164, 233, 0.95)}
      <path d="M214 194H190" stroke="#5a9468" stroke-width="3.500" stroke-dasharray="5 4"/>${disc(176, 188, 14, '#eef6e8', '#8cbd93')}${hcl(174, 189, 0.95)}<path d="M160 184C138 178 128 168 122 152" stroke="#5a9468" stroke-width="3.500" fill="none" stroke-dasharray="5 4"/><path d="M113 155L119 142L129 151Z" fill="#5a9468"/>
      ${arrow(110, 240, 270, 16, Y)}${shadow(56, 291, 46, 4)}<path d="M8 214H104V280Q104 290 94 290H18Q8 290 8 280Z" fill="#edf5f5"/><path d="M12 230H100V280Q100 286 94 286H18Q12 286 12 280Z" fill="#a9d1df"/><path d="M12 230H100V235H12Z" fill="#cfe6ee"/>${[[26, 248], [46, 244], [82, 248], [66, 254], [90, 262], [20, 264]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#fffdf8"/>`).join('')}${powder(56, 285, 1)}
      ${T(32, 78, 'しお', 12)}${T(50, 16, 'でんき', 12)}${T(114, 82, 'えんそ', 12)}${tg(30, 146, 'せきゆ')}${tg(89, 146, 'エチレン', [], 11.5)}
      ${tg(243, 124, 'にえんかエチレン')}${tg(272, 272, 'ねつで わる')}${tg(166, 272, ['えんかビニル', '（ガス）'])}${tg(56, 178, ['あまった ものも', 'もういちど'])}
      ${num(142, 26, 1)}${num(196, 26, 2)}${num(302, 178, 3)}${num(118, 180, 4)}${num(14, 212, 5)}
      ${T(56, 309, 'つなげて こなに', 13)}`);
  }
  add('vp-recycle-hcl', '320 262', 'にえんかエチレンをねつでわると、えんかビニルとえんかすいそがでる。えんかすいそはもういちどエチレンにつけてつかいきる', `
    ${bg(262, '#d3dde0')}<path d="M0 22H320V32H0ZM0 40H320V44H0Z" fill="#c1cdd1"/><rect y="222" width="320" height="40" fill="#b9ae97"/><rect y="222" width="320" height="4" fill="#9f9682"/>
    <path d="M116 150h7v76h-7zM169 150h7v76h-7z" fill="${S.k}"/><path d="M106 150H186V156H106Z" fill="${S.k}"/><path d="M258 158V178Q258 196 240 196H66Q50 196 50 180V140" fill="none" stroke="${S.d}" stroke-width="22"/><path d="M258 158V178Q258 196 240 196H66Q50 196 50 180V140" fill="none" stroke="#e3efdf" stroke-width="15"/>
    <path d="M252 192l-8 4 8 5M196 191l-8 5 8 5M88 191l-8 5 8 5M45 166l5 -8 5 8" transform="translate(0 0)" stroke="#5a9468" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${hcl(222, 196, 0.72)}${hcl(172, 196, 0.72, 30)}
    ${disc(50, 102, 34)}${edc(50, 102, 1.25)}${arrow(103, 98, 90, 14)}
    ${furnace(146, 152, 1.15)}
    ${arrow(214, 72, 62, 22)}${arrow(218, 126, 104, 22, '#5a9468')}
    ${disc(256, 66, 31)}${vcm(253, 70, 1.2)}${disc(256, 134, 24, '#eef6e8', '#8cbd93')}${hcl(253, 136, 1.4)}
    ${disc(118, 196, 25)}${ethy(118, 196, 1)}
    ${tg(76, 54, 'にえんかエチレン')}${tg(148, 24, 'ねつで わる', [[148, 134]])}${tg(256, 24, 'えんかビニル')}${tg(276, 108, 'えんかすいそ', [], 11.5)}${tg(118, 230, 'エチレン')}
    ${T(232, 242, 'もういちど つかう', 14, '', 'middle', 700)}`);
  add('vp-suspension', '320 246', 'えんかビニルのガスをみずのなかでつぶにちらし、つぶのなかでつなげる。できあがりはしろいこな', `
    ${bg(246, '#dbe5e2')}<rect y="196" width="320" height="50" fill="#beb49f"/><rect y="196" width="320" height="4" fill="#9f9682"/>
    <rect x="88" y="4" width="28" height="24" rx="4" fill="${RED}"/><rect x="108" y="4" width="8" height="24" rx="3" fill="#a84c39"/>
    <path d="M36 180h12v20h-12zM156 180h12v20h-12z" fill="${S.k}"/><rect x="18" y="28" width="168" height="160" rx="30" fill="${S.b}"/><path d="M160 29Q186 34 186 58V158Q186 182 160 187Z" fill="${S.d}"/><rect x="28" y="38" width="148" height="140" rx="22" fill="#e6f1f3"/><path d="M28 60H176V156Q176 178 154 178H50Q28 178 28 156Z" fill="#93c4d9"/><path d="M28 60H176V67H28Z" fill="#c3e0ea"/>
    ${[[54, 92, 17], [146, 90, 17], [58, 142, 18], [144, 142, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6f7e9"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fffdf8" stroke-width="2"/><path d="M${x - 11} ${y - 4}l5 -5 6 5 5 -5 6 5M${x - 11} ${y + 7}l5 -5 6 5 5 -5 6 5" stroke="#55504a" stroke-width="2.200" fill="none"/>${[[-6, -10], [5, -10], [-6, 1], [5, 1]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.800" fill="${CL}"/>`).join('')}`).join('')}
    ${[[82, 78, 5], [120, 76, 4], [84, 118, 5], [120, 120, 6], [38, 116, 4], [166, 116, 4], [84, 166, 5], [118, 168, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6f7e9"/>`).join('')}
    <path d="M102 28V152" stroke="#6b767b" stroke-width="5"/><path d="M80 148Q92 140 102 150Q112 160 124 152V160Q112 168 102 158Q92 148 80 156Z" fill="#6b767b"/><path d="M84 103q18 9 36 0" stroke="#fffdf8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M114 101l8 1 -3 8" stroke="#fffdf8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${arrow(212, 152, 90, 14)}
    ${shadow(264, 200, 46, 4)}<path d="M222 184H306L300 200H228Z" fill="#7a9aa8"/><path d="M286 184H306L300 200H284Z" fill="#5f7f8d"/>${powder(264, 185, 1.2)}
    <path d="M258 158L236 126M270 158L296 122" stroke="#8a9ca4" stroke-width="1.500"/>${disc(266, 106, 32, '#6f8c99', '#f3efe4')}<circle cx="262" cy="106" r="17" fill="#fffdf8"/><path d="M270 91A17 17 0 0 1 262 123Q276 110 270 91Z" fill="#d5d6cd"/><circle cx="286" cy="94" r="7" fill="#f3f0e4"/><circle cx="284" cy="122" r="5" fill="#f3f0e4"/>
    ${tg(258, 46, ['1つぶ 0.1ミリ', 'くらい'], [[262, 98]])}
    ${T(102, 222, 'みずの なかで', 13)}${T(102, 238, 'つぶに', 13)}${T(262, 226, 'しろい こな', 13)}`);
  add('vp-carbide', '320 290', 'むかしは、せきたんとせっかいをでんきろでやいてカーバイドにし、みずをかけてでるアセチレンにえんかすいそをくっつけてつくった', `
    ${bg(290, '#dccdb6')}<path d="M0 30H320M0 62H320M46 0V30M130 30V62M210 0V30M286 30V62" stroke="#cfbda1" stroke-width="2"/><rect y="106" width="320" height="24" fill="#a98a6b"/><rect y="106" width="320" height="4" fill="#c2a483"/><rect y="238" width="320" height="52" fill="#a98a6b"/><rect y="238" width="320" height="4" fill="#c2a483"/>
    ${coal(32, 106)}${rock(86, 106)}${arrow(134, 84, 90, 12, '#c9634e')}
    <rect x="142" y="42" width="62" height="64" rx="4" fill="#8a7468"/><path d="M190 42H200Q204 42 204 46V106H190Z" fill="#6d594f"/><path d="M150 64H196V92Q196 100 188 100H158Q150 100 150 92Z" fill="#3f322d"/><path d="M152 82Q164 76 173 82T194 82V92Q194 98 188 98H158Q152 98 152 92Z" fill="#e8935a"/><path d="M160 88Q173 82 186 88L184 95H162Z" fill="#f7d98a"/><rect x="158" y="24" width="9" height="54" fill="#4b4745"/><rect x="179" y="24" width="9" height="54" fill="#4b4745"/><path d="M162 24V14H184V24" stroke="#8b5a3a" stroke-width="3" fill="none"/>${bolt(173, 66, 0.6)}
    ${arrow(230, 84, 90, 12, '#c9634e')}${rock(268, 106, 1.1, ['#8f9294', '#b3b6b6', '#6d7072'])}
    ${arrow(266, 146, 180, 12, '#c9634e')}
    <path d="M262 160H288V184L304 226Q307 238 296 238H254Q243 238 246 226L262 184Z" fill="#eef4f3"/><path d="M252 216H298L303 230Q303 235 296 235H254Q247 235 248 230Z" fill="#93c4d9"/>${rock(275, 234, 0.7, ['#8f9294', '#b3b6b6', '#6d7072'])}${[[262, 212], [286, 208], [270, 202], [280, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="#fffdf8"/>`).join('')}
    <path d="M283 152L300 128L318 141L302 164Q299 167 295 165Z" fill="#eef4f3"/><path d="M286 152L311 144L302 160Q299 164 295 162Z" fill="#5fa3c6"/><path d="M279 158Q283 164 279 168Q275 164 279 158Z" fill="#4f8fb5"/><path d="M280 184Q283 188 280 191Q277 188 280 184Z" fill="#4f8fb5"/>
    ${arrow(230, 200, 270, 12, '#c9634e')}${disc(196, 200, 27)}${acet(196, 200, 0.92)}${T(160, 205, '＋', 17, '', 'middle', 700)}${disc(132, 200, 18, '#eef6e8', '#8cbd93')}${hcl(130, 201, 1.1)}
    ${arrow(92, 200, 270, 12, '#c9634e')}${disc(54, 200, 28)}${vcm(51, 203, 1.1)}
    ${T(32, 123, 'せきたん', 12)}${T(88, 123, 'せっかい', 12)}${T(173, 123, 'でんきろ', 12)}${T(266, 123, 'カーバイド', 12)}${tg(236, 154, 'みず', [[279, 164]])}
    ${tg(196, 240, 'アセチレン')}${tg(114, 168, 'えんかすいそ')}${tg(56, 240, 'えんかビニル')}
    ${T(160, 276, '1912ねん クラッテ', 14, '', 'middle', 700)}`);
  add('vp-switch', '320 256', '1964ねんにっぽんゼオン、1966ねんとうようそうだ。カーバイドからせきゆのエチレンへきりかわった', `
    ${bg(256, '#d8dfdc')}<path d="M160 0H320V160H160Z" fill="#cfe6ee"/><path d="M0 0H160V160H0Z" fill="#dcd5c6"/>
    <path d="M100 60C92 48 106 44 100 34C112 40 116 52 108 60Z" fill="#c1b8a8"/><path d="M96 58h16v64H96z" fill="#8a6457"/><path d="M106 58h6v64h-6z" fill="#6f4d43"/><path d="M14 92L36 76V92L58 76V92L80 76V92H122V150H14Z" fill="#a98472"/><path d="M14 92L36 76V80L14 96ZM36 92L58 76V80L36 96ZM58 92L80 76V80L58 96Z" fill="#cbab99"/><path d="M24 104h14v12H24zM46 104h14v12H46z" fill="#f2d28b"/><path d="M76 150V122Q76 108 90 108T104 122V150Z" fill="#4d3932"/><path d="M80 150V134Q90 126 100 134V150Z" fill="#e8935a"/>${coal(38, 152, 0.8)}
    <path d="M204 52h18v98h-18zM232 70h16v80h-16z" fill="#c5d0d3"/><path d="M215 52h7v98h-7zM242 70h6v80h-6z" fill="#93a3a9"/><path d="M204 52Q213 40 222 52ZM232 70Q240 60 248 70Z" fill="#e3eaeb"/><path d="M200 78h26v3h-26zM200 104h26v3h-26zM228 96h24v3h-24zM228 122h24v3h-24z" fill="#dd8250"/><path d="M222 62H240V66M248 112H262" stroke="#7f8c91" stroke-width="4" fill="none"/><path d="M258 108H308V150H258Z" fill="#eef1ec"/><path d="M292 108H308V150H292Z" fill="#c3ccc8"/><ellipse cx="283" cy="108" rx="25" ry="6" fill="#fffdf8"/>${drum(192, 151, 0.8)}
    <path d="M0 148H320V178H0Z" fill="#b8a787"/><path d="M0 148H320V152H0Z" fill="#9f9074"/><rect y="178" width="320" height="78" fill="#d9c39c"/>
    ${arrow(180, 104, 90, 26, '#c9634e', 11)}
    ${tg(160, 22, '1960ねんだいに きりかわる', [], 13)}${T(76, 169, 'カーバイド（せきたん）', 12)}${T(246, 169, 'エチレン（せきゆ）', 12)}
    <path d="M22 196V238" stroke="#a88a5c" stroke-width="3"/><circle cx="22" cy="198" r="6" fill="#c9634e"/><circle cx="22" cy="232" r="6" fill="#c9634e"/>
    ${T(36, 203, '1964', 14, '', 'start', 700)}${T(78, 203, 'にっぽんゼオン', 13, '', 'start')}${T(36, 237, '1966', 14, '', 'start', 700)}${T(78, 237, 'とうようそうだ（いまの とうソー）', 13, '', 'start')}`);

  // ---------- かたい・やわらかい ----------
  {
    const bar = (y, p) => { const w = 190 * p, x = 118, m = x + 190 - w; return `<rect x="${x - 4}" y="${y - 4}" width="198" height="38" rx="5" fill="#f4f8f5"/><rect x="${x}" y="${y}" width="${190 - w}" height="30" fill="#c9d1d2"/><rect x="${x}" y="${y}" width="${190 - w}" height="6" fill="#e6ebeb"/><rect x="${m}" y="${y}" width="${w}" height="30" fill="${PL}"/><rect x="${m}" y="${y}" width="${w}" height="6" fill="#f6dc8e"/>`; };
    add('pvc-hard-soft', '320 246', 'かたいパイプはかそざいがすこしだけ。やわらかいうきわやふろしきは、おもさのはんぶんちかくがかそざい', `
      ${bg(246, '#e4e0d2')}<rect y="100" width="320" height="10" fill="#c08f61"/><rect y="107" width="320" height="4" fill="#97683f"/><rect y="220" width="320" height="26" fill="#c08f61"/><rect y="220" width="320" height="4" fill="#d9b088"/>
      ${shadow(54, 101, 42, 3)}${pipe(16, 80, 74, 20)}${bar(66, 0.05)}
      ${shadow(54, 221, 48, 3)}<path d="M10 218L14 204Q54 196 96 204L100 218Q54 224 10 218Z" fill="#6a98bd"/><path d="M14 204Q54 196 96 204L92 209Q54 202 18 209Z" fill="#9dc0d9"/><path d="M12 213Q54 219 98 213" stroke="#4b7798" stroke-width="2" fill="none"/><path d="M34 205l5 3 -5 3 -5 -3zM76 205l5 3 -5 3 -5 -3z" fill="#fbeedb"/>${ring(54, 176, 0.98)}
      ${bar(176, 0.48)}
      ${T(54, 48, 'パイプ', 13)}${tg(238, 40, 'かそざいは すこし', [[305, 80]])}${T(54, 142, 'うきわ・ふろしき', 12.5)}${tg(238, 146, 'はんぶん ちかく かそざい', [[262, 190]], 11.5)}
      ${T(170, 85.500, 'ビニール', 13)}${T(166, 196, 'ビニール', 13)}${T(54, 24, 'かたい', 14, '', 'middle', 700)}${T(54, 126, 'やわらかい', 14, '', 'middle', 700)}`);
    const chain = (x, y, n) => `<path d="M${x} ${y}${Array.from({ length: n }, (_, i) => `l8 ${i % 2 ? 5 : -5}`).join('')}" stroke="#57514b" stroke-width="3.200" fill="none" stroke-linejoin="round"/>${Array.from({ length: Math.floor(n / 2) }, (_, i) => `<circle cx="${x + 8 + i * 16}" cy="${y - 9}" r="4" fill="${CL}"/>`).join('')}`;
    add('plasticizer', '320 280', 'えんかビニルのくさりはぎゅっとくっついてかちかち。かそざいがすきまにはいると、くさりがすべってふにゃふにゃになる。おもいものをころにのせるとうごかしやすいのとにている', `
      ${bg(280, '#e7ddc9')}<rect y="196" width="320" height="84" fill="#c9b491"/><rect y="196" width="320" height="4" fill="#b39c76"/>
      ${pipe(18, 160, 104, 13)}<path d="M30 134L58 150M126 134L78 150" stroke="${G[2]}" stroke-width="1.500"/><rect x="16" y="32" width="124" height="104" rx="14" fill="#f8f3e6" stroke="${G[0]}" stroke-width="4"/>
      ${[55, 72, 89, 106, 123].map((y, i) => chain(i % 2 ? 26 : 30, y, 12)).join('')}
      ${ring(242, 158, 0.72)}<path d="M194 134L226 150M290 134L252 150" stroke="${RED}" stroke-width="1.500"/><rect x="180" y="32" width="124" height="104" rx="14" fill="#f8f3e6" stroke="${RED}" stroke-width="4"/>
      ${chain(194, 55, 12)}${chain(188, 90, 12)}${chain(196, 125, 12)}${[[200, 69], [222, 67], [246, 70], [270, 67], [290, 70], [206, 104], [230, 106], [254, 103], [280, 105]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="${PL}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.900" fill="#f8e3a0"/>`).join('')}
      ${arrow(173, 84, 90, 14)}
      ${T(78, 21, 'そのまま', 13)}${T(242, 21, 'かそざいを まぜる', 13)}${T(78, 190, 'かちかち', 15, '', 'middle', 700)}${T(242, 192, 'ふにゃふにゃ', 15, '', 'middle', 700)}
      <path d="M96 262H320V266H96Z" fill="#a48c66"/>${[132, 156, 180, 204].map(x => `<circle cx="${x}" cy="255" r="7" fill="${PL}"/><circle cx="${x}" cy="255" r="3" fill="#b98c26"/>`).join('')}<rect x="124" y="214" width="86" height="34" rx="2" fill="#a4764d"/><rect x="124" y="214" width="86" height="6" fill="#c69868"/><path d="M124 231H210M152 220V248M182 220V248" stroke="#835a38" stroke-width="2"/>
      <path d="M210 234H252" stroke="#6b5a4c" stroke-width="2.500"/>${person(262, 262, 1.25, { top: '#6a98bd', arm: '<path d="M-6 -21.500L-9 -22M6 -21.500L-7 -20" stroke="#5583a6" stroke-width="3.600" stroke-linecap="round"/><circle cx="-10" cy="-21.500" r="2" fill="#f3cfae"/>' })}${arrow(310, 236, 90, 14)}
      ${T(58, 232, 'ころに のせると', 12.5)}${T(58, 250, 'うごかしやすい', 12.5)}`);
  }
  add('semon-accident', '320 256', 'ゴムとてつをくっつけるのりをつくろうとして、えんかビニルをあつくしたら、ぷるぷるはずむゼリーができた。これがやわらかいビニールのはじまり', `
    ${table(256, 194, '#d9d2bd', '#9c7452', '#7a5638')}
    <path d="M118 28H196V100H118Z" fill="#8a6449"/><path d="M122 32H192V96H122Z" fill="#bcd6dc"/><path d="M157 32V96M122 64H192" stroke="#8a6449" stroke-width="3"/>
    ${person(157, 222, 2.9, { top: '#f3efe4', hair: '#5a4334', legs: false, mouth: 'M-2 -27.800Q0 -24.600 2 -27.800Z', arm: '<path d="M-6 -21.500L-10 -16L-13 -14M6 -21.500L11 -19L14 -23" stroke="#fdfaf2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-14" cy="-13.500" r="1.900" fill="#f3cfae"/><circle cx="14.500" cy="-24.500" r="1.900" fill="#f3cfae"/>' })}
    <path d="M150 154H164L160 172H154Z" fill="#fffdf8"/><path d="M155 155H159L160 172L157 178L154 172Z" fill="#7a3f3a"/><path d="M148 153L142 172L152 194M166 153L172 172L162 194" stroke="#d3cbb9" stroke-width="3" fill="none"/>
    <rect y="194" width="320" height="62" fill="#9c7452"/><rect y="194" width="320" height="5" fill="#b98d67"/>
    ${shadow(76, 214, 38, 4)}<path d="M46 168H106M52 168L46 212M100 168L106 212" stroke="${S.k}" stroke-width="3.500"/><path d="M68 212h16v-10h-4v-8h-8v8h-4z" fill="#b08a4a"/>${flame(76, 194, 0.85)}
    <path d="M68 108H84V126L104 160Q107 167 98 167H54Q45 167 48 160L68 126Z" fill="#eef4f3"/><path d="M58 146H94L102 160Q103 164 98 164H54Q49 164 50 160Z" fill="#dcc48b"/><circle cx="68" cy="154" r="2.500" fill="#f4e8c4"/><circle cx="82" cy="150" r="2" fill="#f4e8c4"/><circle cx="86" cy="158" r="2.500" fill="#f4e8c4"/><path d="M64 106H88V111H64Z" fill="#dce6e5"/>
    ${arrow(166, 222, 90, 24, '#e9b27c', 8)}
    ${shadow(256, 218, 36, 4)}
    <path d="M226 206C220 184 234 166 256 166S292 184 286 206C284 217 228 217 226 206Z" fill="#dfbd74"/><path d="M276 174C290 186 290 202 284 210C276 215 258 215 248 214C272 212 284 196 276 174Z" fill="#c19a4d"/><path d="M236 186Q240 176 250 174" stroke="#f8ecc8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M216 182q-5 8 0 16M209 184q-4 6 0 12M296 182q5 8 0 16M303 184q4 6 0 12" stroke="#fffdf8" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <path d="M12 60H46V78H12Z" fill="${S.b}"/><path d="M12 60H46V65H12Z" fill="${S.l}"/><path d="M58 60H92V78H58Z" fill="#4a4441"/><path d="M58 60H92V65H58Z" fill="#736860"/><path d="M4 78H100V83H4Z" fill="#8a6449"/>
    ${tg(62, 20, 'のりを つくりたい')}${T(29, 53, 'てつ', 12)}${T(75, 53, 'ゴム', 12)}
    ${T(256, 32, 'くっつかない けど', 13)}${T(256, 53, 'やわらかい！', 16, '#a34431', 'middle', 700)}${tg(262, 144, 'ぷるぷる はずむ', [[262, 178]])}${T(78, 235, 'あっためたら', 13, '#fffdf8')}`);
})();
