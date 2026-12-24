// 場面の図：かさの きほん（umb-）と、ひらく しくみ（um-）
(() => {
  const { INK, WHITE, T, tag, num, arrow, bg, room, shadow, cloud, sun, tree, plant, drop, person, add } = window.AHA_SCENE;
  const f = v => +v.toFixed(1), S = '#f3cfae', SD = '#d9a883';
  // しくみの色：中棒＝はいいろ、上ろくろ＝むらさき、親骨＝あお、受骨＝だいだい、下ろくろ＝あか、はじき＝みどり、ばね＝きいろ
  const RIB = '#4f86b3', STR = '#df8f4d', RUN = '#c9634e', CAT = '#2e8a63', SPR = '#e5b844', NOT = '#8f83bf', RED = '#c9634e';
  const YEL = ['#f7dc8c', '#efcd6e', '#d6ad4a'], BLU = ['#8fb6d3', '#6a98bd', '#4a7699'], GRN = ['#86ba9f', '#5f9f7f', '#457d61'], PNK = ['#f1cdd0', '#e3aab2', '#c98791'], REDS = ['#dd8a77', '#c9634e', '#a54a38'];
  const ln = (x1, y1, x2, y2, c, w) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pin = (x, y, r = 2.4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${WHITE}" stroke="#5d6c75" stroke-width="1"/>`;
  const J = (x, y, s = 1, c = '#8a5a3c') => `<path d="M${x} ${y}v${f(9 * s)}q0 ${f(10 * s)} ${f(-9 * s)} ${f(10 * s)}t${f(-9 * s)} ${f(-9 * s)}" stroke="${c}" stroke-width="${f(6 * s)}" fill="none" stroke-linecap="round"/>`;
  const rod = (x, y1, y2, w = 4) => `<path d="M${x} ${f(y1)}V${f(y2)}" stroke="#7f8c94" stroke-width="${w}" stroke-linecap="round"/><path d="M${f(x - w * 0.2)} ${f(y1 + 1)}V${f(y2 - 1)}" stroke="#cdd6da" stroke-width="${f(w * 0.3)}"/>`;
  const cross = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b8432f"/><path d="M${f(x - r * 0.4)} ${f(y - r * 0.4)}l${f(r * 0.8)} ${f(r * 0.8)}m0 ${f(-r * 0.8)}l${f(-r * 0.8)} ${f(r * 0.8)}" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`;
  // 骨組みの計算：親骨の長さ R、親骨と中棒の角度 d。受骨は根もとから 0.42R のところにつき、長さは 0.46R（ひらいても長さは同じ）
  const geo = (y, R, d) => { const t = d * Math.PI / 180, a = 0.42 * R, s = 0.46 * R; return { tx: R * Math.sin(t), ty: R * Math.cos(t), ax: a * Math.sin(t), ay: a * Math.cos(t), ry: y + a * Math.cos(t) + Math.sqrt(s * s - (a * Math.sin(t)) ** 2) }; };
  const runner = (x, y, k = 1) => `<rect x="${f(x - 6 * k)}" y="${f(y - 2 * k)}" width="${f(12 * k)}" height="${f(13 * k)}" rx="${f(2.5 * k)}" fill="${RUN}"/><rect x="${f(x - 4.2 * k)}" y="${f(y)}" width="${f(3 * k)}" height="${f(10 * k)}" rx="1" fill="#e59d8b"/><rect x="${f(x - 7 * k)}" y="${f(y - 2 * k)}" width="${f(14 * k)}" height="${f(4 * k)}" rx="${f(2 * k)}" fill="#a84c39"/>`;
  const cover = (x, y, R, d, c = YEL, o = 0.8) => {
    const g = geo(y, R, d), b = R * (0.08 + 0.1 * Math.sin(d * Math.PI / 180)), t = d * Math.PI / 180, cx = g.tx * 0.55 + b * Math.cos(t), cy = g.ty * 0.55 - b * Math.sin(t), h = g.ty + R * 0.09;
    const L = `M${x} ${y - 3}Q${f(x - cx)} ${f(y + cy)} ${f(x - g.tx)} ${f(y + g.ty)}`, m = g.tx * 0.38;
    return `<g opacity="${o}"><path d="${L}Q${f(x - g.tx * 0.7)} ${f(y + g.ty - R * 0.02)} ${f(x - m)} ${f(y + h)}Q${x} ${f(y + h - R * 0.08)} ${f(x + m)} ${f(y + h)}Q${f(x + g.tx * 0.7)} ${f(y + g.ty - R * 0.02)} ${f(x + g.tx)} ${f(y + g.ty)}Q${f(x + cx)} ${f(y + cy)} ${x} ${y - 3}Z" fill="${c[1]}"/><path d="M${x} ${y - 3}Q${f(x - m * 0.9)} ${f(y + h * 0.35)} ${f(x - m)} ${f(y + h)}Q${x} ${f(y + h - R * 0.08)} ${f(x + m)} ${f(y + h)}Q${f(x + m * 0.9)} ${f(y + h * 0.35)} ${x} ${y - 3}Z" fill="${c[0]}"/></g>`;
  };
  const frame = (x, y, R, d, o = {}) => {
    const { L = R * 1.3, w = 1, cloth = YEL, op = 0.8, hs = 1, top = 12, mid = '' } = o, g = geo(y, R, d);
    return `${cloth ? cover(x, y, R, d, cloth, op) : ''}${rod(x, y - top, y + L, 4 * w)}${mid}${J(x, f(y + L - 6), hs)}${[-1, 1].map(k => ln(x + 4 * k * w, g.ry + 1, x + k * g.ax, y + g.ay, STR, 3.6 * w) + ln(x, y, x + k * g.tx, y + g.ty, RIB, 3.8 * w) + pin(x + k * g.ax, y + g.ay, 2.2 * w)).join('')}<rect x="${f(x - 6 * w)}" y="${f(y - 5 * w)}" width="${12 * w}" height="${8 * w}" rx="2" fill="${NOT}"/>${runner(x, g.ry, w)}`;
  };
  // 外から見た ひらいた布。n まい
  const dome = (x, y, rx, h, c, n = 6) => {
    const p = i => [f(x + rx * Math.sin((i / n - 0.5) * Math.PI)), f(y + h + rx * 0.09 * Math.cos((i / n - 0.5) * Math.PI))], q = i => `${f(x + (p(i)[0] - x) * 0.92)} ${f(y + h * 0.16)}`;
    let s = '';
    for (let i = 0; i < n; i++) { const a = p(i), b = p(i + 1); s += `<path d="M${x} ${y}Q${q(i)} ${a}Q${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2 - rx * 0.12)} ${b}Q${q(i + 1)} ${x} ${y}Z" fill="${c[i === n - 1 ? 2 : i % 2 ? 0 : 1]}"/>`; }
    return s;
  };
  const open = (x, y, rx, h, c, L, hs = 0.7, n = 6) => `${rod(x, y - 7, y + L, 3)}${dome(x, y, rx, h, c, n)}${J(x, y + L - 5, hs)}`;
  // とじた かさ。(0,0) が石突きの先、下（+y）が手もと
  const closed = (L, w, c, o = {}) => {
    const { sh = 24, hs = 1, band = [], tips = true, inv = true } = o; if (inv) c = [c[2], c[1], c[0]]; const b = 10 + L, e = f(L * 0.86), v = k => f(w * k);
    return `${rod(0, 2, b + sh, 4)}<path d="M-2 10C${v(-0.55)} ${f(L * 0.32)} ${-w} ${f(L * 0.55)} ${-w} ${e}L${v(-0.72)} ${b}H${v(0.72)}L${w} ${e}C${w} ${f(L * 0.55)} ${v(0.55)} ${f(L * 0.32)} 2 10Z" fill="${c[1]}"/><path d="M-2 10C${v(-0.55)} ${f(L * 0.32)} ${-w} ${f(L * 0.55)} ${-w} ${e}L${v(-0.72)} ${b}H${v(-0.2)}Q${v(-0.5)} ${f(L * 0.6)} -2 10Z" fill="${c[0]}"/><path d="M2 10C${v(0.55)} ${f(L * 0.32)} ${w} ${f(L * 0.55)} ${w} ${e}L${v(0.72)} ${b}H${v(0.35)}Q${v(0.6)} ${f(L * 0.6)} 2 10Z" fill="${c[2]}"/>${band.map(([y, h, k]) => `<rect x="${v(-k)}" y="${y}" width="${v(2 * k)}" height="${h}" rx="2" fill="${NOT}"/><rect x="${v(-k)}" y="${y}" width="${v(0.5 * k)}" height="${h}" rx="2" fill="#7a6eae"/>`).join('')}${tips ? [-0.66, -0.33, 0, 0.33, 0.66].map(k => `<path d="M${v(k)} ${b - 1}v5" stroke="${WHITE}" stroke-width="${f(Math.max(2, w * 0.2))}" stroke-linecap="round"/>`).join('') : ''}${J(0, b + sh - 6, hs)}`;
  };
  // おりたたみがさ（たたんだところ）。(x,y) が上のはし
  const mini = (x, y, h, c, w = 8) => `<g transform="translate(${x} ${y})"><path d="M0 -4V6" stroke="#7f8c94" stroke-width="3" stroke-linecap="round"/><path d="M-3 2Q${-w} ${f(h * 0.3)} ${-w} ${f(h * 0.7)}L${-w + 2} ${f(h * 0.78)}H${w - 2}L${w} ${f(h * 0.7)}Q${w} ${f(h * 0.3)} 3 2Z" fill="${c[1]}"/><path d="M-3 2Q${-w} ${f(h * 0.3)} ${-w} ${f(h * 0.7)}L${-w + 2} ${f(h * 0.78)}H-2Q-4 ${f(h * 0.4)} -3 2Z" fill="${c[0]}"/><rect x="${-w}" y="${f(h * 0.46)}" width="${2 * w}" height="${f(h * 0.1)}" fill="${c[2]}"/><rect x="${f(-w * 0.45)}" y="${f(h * 0.78)}" width="${f(w * 0.9)}" height="${f(h * 0.22)}" rx="2" fill="#8a5a3c"/></g>`;
  // たての棒をにぎる手。うでは右へ（flip で左へ）
  const fist = (x, y, s = 1, flip = 1, len = 40, c = GRN) => `<g transform="translate(${x} ${f(y)}) scale(${f(s * flip)} ${s})"><path d="M12 -9L${len} 0V26L12 14Z" fill="${c[1]}"/><path d="M12 6L${len} 18V26L12 14Z" fill="${c[2]}"/><path d="M18 -10H-3Q-10 -10 -10 -4V9Q-10 15 -3 15H18Z" fill="${S}"/><path d="M-9 -3.500H4M-10 2.500H4M-9 8.500H4" stroke="${SD}" stroke-width="1.600" stroke-linecap="round"/></g>`;
  const dim = (x1, y1, x2, y2, c = '#7d5fa8', w = 2.4) => { const a = Math.atan2(y2 - y1, x2 - x1), h = (x, y, r) => `M${f(x + 7 * Math.cos(r - 0.55))} ${f(y + 7 * Math.sin(r - 0.55))}L${f(x)} ${f(y)}L${f(x + 7 * Math.cos(r + 0.55))} ${f(y + 7 * Math.sin(r + 0.55))}`; return `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}${h(x1, y1, a)}${h(x2, y2, a + Math.PI)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const zig = (x, y1, y2, n, w, c = SPR, sw = 2.6) => `<path d="M${x} ${f(y1)}${[...Array(n)].map((_, i) => `L${f(x + (i % 2 ? -w : w))} ${f(y1 + (i + 0.5) * (y2 - y1) / n)}`).join('')}L${x} ${f(y2)}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const planks = (y, h, c, d, n = 3) => `<rect y="${y}" width="320" height="${h}" fill="${c}"/>${[...Array(n)].map((_, i) => `<path d="M0 ${f(y + (i + 1) * h / (n + 1))}H320" stroke="${d}" stroke-width="1.500"/>`).join('')}`;

  // ================= umb：きほん =================
  add('umb-band', '320 200', 'とじた かさを まく 2しゅるいの バンド。すその つゆさきを まとめる くちネームバンドと、まんなかの ふくらみを まとめる どうネームバンド', `
    ${planks(0, 200, '#d8b88c', '#c4a072', 4)}
    <path d="M26 112Q120 142 232 130Q236 118 270 116Q292 122 288 134Q280 140 268 132H236Q130 152 26 112Z" fill="#6b4a2c" opacity=".25"/>
    <g transform="translate(18 104) rotate(-90)">${closed(196, 23, BLU, { sh: 34, hs: 1.35, band: [[108, 13, 0.94], [189, 11, 0.86]] })}</g>
    <circle cx="131" cy="104" r="4" fill="#fffdf8"/><circle cx="212" cy="104" r="3.500" fill="#fffdf8"/>
    ${tag(52, 60, 'いしづき', 21, 103)}${tag(120, 166, 'どうネームバンド', 131, 120, 12.5)}${tag(226, 44, 'くちネームバンド', 212, 88, 12.5)}`);

  add('umb-kinds', '320 236', 'かさの 4しゅるい。あまがさ（あめ）、せいうけんよう あまがさ（あめと ひざし）、せいうけんよう ひがさ（ひざしと かるい あめ）、ひがさ（ひざしだけ）', `
    ${['#9db3bf', '#b4c7ce', '#c3dde4', '#b3dcec'].map((c, i) => `<rect x="${i * 80}" width="80.500" height="180" fill="${c}"/>`).join('')}
    <rect y="166" width="320" height="70" fill="#dcc79f"/><path d="M0 166H160V178H0Z" fill="#b9a988"/>
    ${sun(136, 28, 10)}${sun(216, 28, 11)}${sun(280, 30, 14)}${cloud(38, 26, 1.1, '#7f97a4')}${cloud(102, 30, 0.75, '#8ba2ad')}${cloud(184, 30, 0.6)}
    ${[[10, 58], [26, 48], [46, 50], [64, 46], [73, 68], [7, 122], [73, 132], [88, 62], [102, 52], [118, 50], [153, 66], [87, 122], [153, 134], [178, 52], [168, 72]].map(([x, y]) => drop(x, y, 3, 12, '#4f86b3')).join('')}
    ${[[BLU, '#e5b844'], [GRN, '#c9634e'], [YEL, '#6a98bd'], [PNK, '#5f9f7f']].map(([c, t], i) => { const x = 40 + i * 80; return `${shadow(x - 6, 171, 18)}${person(x - 11, 172, 1.35, { top: t, long: i % 2 === 1 })}${open(x, 74, 34, 23, c, 76, 0.55, 4)}<circle cx="${x}" cy="146" r="3" fill="${S}"/>`; }).join('')}
    <path d="M92 189V185H228V189" stroke="#8c4030" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${T(160, 203, 'せいうけんよう', 13.5, '#7a3325', 'middle', 700)}${T(40, 224, 'あまがさ', 13.5)}${T(120, 224, 'あまがさ', 13.5)}${T(200, 224, 'ひがさ', 13.5)}${T(280, 224, 'ひがさ', 13.5)}`);

  add('umb-seiu', '320 206', 'せいうけんようは 2しゅるい。あまがさに ひよけの かこうを たした もの と、ひがさに すこし あめよけの ちからを たした もの', `
    <rect width="160" height="206" fill="#a9bfca"/><rect x="160" width="160" height="206" fill="#f3dfb4"/><path d="M0 150H160V206H0Z" fill="#c3d2d8"/><path d="M160 150H320V206H160Z" fill="#e4c68d"/>
    ${cloud(34, 22, 0.9, '#8099a6')}${cloud(78, 18, 0.7, '#8fa6b1')}${[[14, 44], [32, 40], [58, 36], [84, 42], [10, 72], [102, 58]].map(([x, y]) => drop(x, y, 3, 10, '#4f86b3')).join('')}
    ${sun(186, 24, 12)}<path d="M200 38l8 8M190 45l3 10" stroke="#e0a93a" stroke-width="2.500" stroke-linecap="round"/>
    ${open(56, 58, 44, 28, BLU, 72, 0.8)}${open(216, 58, 44, 28, PNK, 72, 0.8)}
    <path d="M174 88q7 6 13 1q8 7 15 2q7 6 14 1q8 6 15 1q7 5 14 0q6 5 13 -3" stroke="${WHITE}" stroke-width="2.500" fill="none"/>
    <path d="M104 98h11M109.500 92.500v11M262 100h11M267.500 94.500v11" stroke="#7a3325" stroke-width="3.500" stroke-linecap="round"/>
    ${sun(141, 98, 9)}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="translate(141 98) rotate(${a})" d="M12 0h3.500" stroke="#e5b844" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
    ${cloud(299, 92, 0.6)}${drop(292, 109, 3, 8)}${drop(303, 112, 3, 8)}
    ${T(80, 172, 'あまがさ ＋ ひよけ', 12.5)}${T(80, 192, '＝せいうけんよう あまがさ', 11.5)}${T(240, 172, 'ひがさ ＋ かるい あめ', 12.5)}${T(240, 192, '＝せいうけんよう ひがさ', 11.5)}`);

  add('umb-shapes', '320 232', 'かさの かたち。ながい「ながかさ」と、みじかく たためる「おりがさ（おりたたみがさ）」。ひらきかたは、てで ひらく「てびらき」と、ボタンで ひらく「ジャンプ」', `
    ${room(232, 192, '#e8dcc4', '#bd966c')}<rect x="150" width="170" height="232" fill="#bcd3d8"/><rect x="150" y="192" width="170" height="40" fill="#93aab0"/>
    <rect x="10" y="22" width="130" height="10" rx="3" fill="#a87a52"/><path d="M57 28v8M112 28v8" stroke="#6b4a2c" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(48 184) rotate(180)">${closed(104, 11, BLU, { sh: 24, hs: 1, band: [[74, 5, 0.95]] })}</g>
    <path d="M112 34q-9 14 0 28q9 -14 0 -28" stroke="#457d61" stroke-width="2.500" fill="none"/><g transform="translate(112 122) rotate(180)">${mini(0, 0, 62, GRN, 10)}</g>
    ${frame(196, 74, 46, 42, { L: 68, w: 0.8, hs: 0.8 })}${fist(196, geo(74, 46, 42).ry + 15, 0.62, -1, 74, PNK)}${arrow(212, 112, 0, 18, RED, 6)}
    ${frame(272, 74, 44, 66, { L: 68, w: 0.8, hs: 0.8 })}<path d="M272 120V142" stroke="#8a5a3c" stroke-width="7" stroke-linecap="round"/>${fist(272, 143, 0.66, 1, 74, YEL)}<rect x="274" y="121" width="6" height="8" rx="2" fill="${CAT}"/><path d="M291 141L280.500 128Q279 122 284 122L297 134Z" fill="${S}"/><path d="M291 141L280.500 128" stroke="${SD}" stroke-width="1.200"/>
    ${T(272, 52, 'ポン', 17, '#a03c2a', 'middle', 700)}${T(235, 26, 'ひらきかた', 14, '', 'middle', 700)}
    ${T(48, 217, 'ながかさ', 13)}${T(112, 217, 'おりがさ', 13)}${T(196, 217, 'てびらき', 13)}${T(272, 217, 'ジャンプ', 13)}`);

  {
    const X = 178, Y = 60, R = 104, g = geo(Y, R, 66), nx = 0.407 * 27, ny = -0.914 * 27;
    add('umb-size', '320 236', 'かさの おおきさは、おやぼねの ながさで いう。てもとから いしづきまでの ぜんぶの ながさでは ない。60センチの かさでも、ぜんぶは もっと ながい', `
    ${room(236, 200, '#dfe8d9', '#c9a67a')}${plant(296, 200)}
    <path d="M40 ${Y - 14}H${X - 4}M40 197H${X - 12}" stroke="#9aa08c" stroke-width="1.500" stroke-dasharray="4 4"/>
    ${frame(X, Y, R, 66, { L: 124, w: 1, hs: 1.05, top: 14, cloth: PNK })}
    ${ln(X, Y, X + g.tx, Y + g.ty, '#2f6d9e', 6)}
    ${dim(X + nx, Y + ny, X + g.tx + nx, Y + g.ty + ny, '#2f6d9e', 3)}
    ${dim(44, Y - 14, 44, 197, '#8b8f83', 2.4)}${cross(44, 122, 11)}
    ${tag(248, 18, 'おやぼねの ながさ', null, null, 12.5)}${tag(92, 218, 'ぜんぶの ながさ では ない', null, null, 12)}`);
  }

  add('umb-label', '320 222', 'かさの ラベルの れい。きじの そせい（ポリエステル100％など）、おやぼねの ながさ、つかうときの ちゅうい（つよい かぜの ときは つかわない など）、ひょうじした かいしゃの なまえ', `
    ${planks(0, 222, '#a9c0b4', '#9ab2a6', 4)}
    <g transform="translate(30 212) rotate(180)">${closed(140, 17, REDS, { sh: 26, hs: 1.2, band: [[98, 7, 0.95]] })}</g>
    <path d="M70 16H312V212H62V24Z" fill="#4d6358" opacity=".3" transform="translate(3 4)"/><path d="M72 14H308Q312 14 312 18V206Q312 210 308 210H64Q60 210 60 206V26Z" fill="#fffdf8"/><path d="M60 26L72 14V26Z" fill="#d9d2c0"/><circle cx="76" cy="31" r="4" fill="#a9c0b4"/><path d="M36 64Q50 34 76 31" stroke="#6b4a2c" stroke-width="1.800" fill="none"/>
    ${T(188, 36, 'ラベルの れい', 14, '', 'middle', 700)}
    ${[['きじ', '#cde2e8', 'ポリエステル 100％'], ['おやぼね', '#f0dfa6', '60 センチ'], ['ちゅうい', '#f3c9b0', 'つよい かぜでは つかわない'], ['ひょうじしゃ', '#dcd9e8', 'かいしゃの なまえ']].map(([a, c, b], i) => { const y = 50 + i * 39; return `<rect x="68" y="${y}" width="80" height="30" rx="5" fill="${c}"/>${T(108, y + 20, a, 12)}${T(155, y + 20, b, 11.5, '', 'start')}${i < 3 ? `<path d="M68 ${y + 34.5}H304" stroke="#e6dfcf" stroke-width="1"/>` : ''}`; }).join('')}`);

  {
    const top = (x, y, r, n, w, c, sq) => { const p = i => { const a = (i + (sq ? 0.5 : 0)) * 2 * Math.PI / n - Math.PI / 2; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }; let s = '', ribs = ''; for (let i = 0; i < n; i++) { const a = p(i), b = p(i + 1), m = sq ? 1 : n > 10 ? 0.97 : 0.9; s += `<path d="M${x} ${y}L${f(a[0])} ${f(a[1])}Q${f(x + ((a[0] + b[0]) / 2 - x) * m)} ${f(y + ((a[1] + b[1]) / 2 - y) * m)} ${f(b[0])} ${f(b[1])}Z" fill="${i >= n * 0.2 && i < n * 0.55 ? c[2] : i % 2 ? c[0] : c[1]}"/>`; ribs += `M${x} ${y}L${f(a[0])} ${f(a[1])}`; } return `${sq ? `<path d="M${x - 32} ${y - 30}h75v75h-75Z" fill="#2a2924" opacity=".18"/>` : `<circle cx="${x + 5}" cy="${y + 7}" r="${f(r * 0.97)}" fill="#2a2924" opacity=".18"/>`}${s}<path d="${ribs}" stroke="#eef2f3" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4.500" fill="#7f8c94"/><circle cx="${x - 1}" cy="${y - 1}" r="2" fill="#dfe6e8"/>`; };
    add('umb-rib-count', '320 206', 'うえから みた かさの ほねの かず。4ほんの しかくい パラソル、いちばん おおい 8ほん、ほねの おおい 24ほんの かさ。8ほんの かさは、ほねに つよい きんぞくを つかう', `
    <rect width="107" height="206" fill="#ecd6a4"/><rect x="107" width="107" height="206" fill="#a7b8bf"/><rect x="214" width="106" height="206" fill="#b7cfa8"/>
    <path d="M0 26q26 -8 54 0t53 0V0H0Z" fill="#8fc3d8"/><path d="M0 26q26 -8 54 0t53 0" stroke="${WHITE}" stroke-width="3" fill="none"/>
    <path d="M107 40H214M107 80H214M107 120H214M142 0V40M182 40V80M136 80V120M190 120V146" stroke="#98abb3" stroke-width="2"/><ellipse cx="124" cy="18" rx="14" ry="6" fill="#c3d8e0"/>
    ${[[226, 16], [306, 22], [230, 130], [308, 128], [270, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#8fb583"/><circle cx="${x - 2}" cy="${y - 2}" r="3.500" fill="#a7c79a"/>`).join('')}
    <rect x="8" y="106" width="30" height="16" rx="3" fill="#c9634e" transform="rotate(-20 23 114)"/>
    ${top(54, 78, 53, 4, 3, YEL, 1)}${top(160, 78, 45, 8, 4.4, BLU)}${top(267, 78, 45, 24, 1.6, REDS)}
    <path d="M0 146H320V206H0Z" fill="#fff3d2" opacity=".55"/>
    ${T(54, 168, '4ほん', 16, '', 'middle', 700)}${T(160, 168, '8ほん', 16, '#7a3325', 'middle', 700)}${T(267, 168, '24ほん', 16, '', 'middle', 700)}
    ${T(54, 190, 'しかくい パラソル', 11.5)}${T(160, 190, 'いちばん おおい', 12)}${T(267, 190, 'たけんがさ', 12)}`);
  }

  {
    const cs = [...Array(7).fill(['#7b868d', '#c3cbcf']), ...Array(2).fill(['#e9efe4', '#ffffff']), ['#2f3336', '#6b7276']];
    const br = (y1, y2) => `<path d="M136 ${y1}h5V${y2}h-5" stroke="#6b4a2c" stroke-width="1.800" fill="none"/>`;
    add('umb-materials', '320 252', 'おやぼねの ざいりょうの わりあい。てつが 7わり、グラスファイバーが やく 2わり、カーボンファイバーが やく 1わり。かるい アルミは うけぼねや なかぼうに', `
    ${planks(0, 178, '#bfa07a', '#b0906a', 3)}<rect y="178" width="320" height="74" fill="#93b0a4"/><rect y="176" width="320" height="5" fill="#8a6a48"/>
    ${T(160, 24, 'おやぼねの ざいりょう', 14.5, '', 'middle', 700)}
    ${cs.map(([c, l], i) => { const y = 42 + i * 14; return `<path d="M16 ${y + 3}H128" stroke="#5a4028" stroke-width="5" opacity=".25" stroke-linecap="round"/><path d="M14 ${y}H124" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M15 ${y - 1.4}H122" stroke="${l}" stroke-width="1.500"/><circle cx="127" cy="${y}" r="3.600" fill="#8a5a3c"/>`; }).join('')}
    ${br(38, 130)}${br(137, 157)}${br(164, 172)}
    ${T(150, 89, 'てつ 7わり', 15, '', 'start', 700)}${T(148, 151, 'グラスファイバー やく2わり', 11.5, '', 'start')}${T(148, 172.5, 'カーボン やく1わり', 11.5, '', 'start')}
    <path d="M24 211H210" stroke="#5f7d70" stroke-width="9" opacity=".5" stroke-linecap="round"/><path d="M22 206H208" stroke="#aab7be" stroke-width="9" stroke-linecap="round"/><path d="M24 204H206" stroke="#f1f5f6" stroke-width="2.500" stroke-linecap="round"/>
    ${[198, 206, 214].map(y => `<path d="M232 ${y}H296" stroke="#b7c3c9" stroke-width="4.500" stroke-linecap="round"/><path d="M232 ${y - 1}H295" stroke="#f1f5f6" stroke-width="1.300"/>`).join('')}
    ${T(160, 238, 'アルミは かるいので うけぼねや なかぼうに', 12)}`);
  }

  add('umb-import', '320 232', '2023ねんに にっぽんへ ゆにゅうされた おりたたみがさは 2240まんぼん。その やく 9わりが ちゅうごくで つくられた。ながかさは 2015ねんに 1おくほんを こえて いた', `
    ${bg(232, '#cbe1e8')}${cloud(38, 58, 0.8)}${cloud(286, 52, 0.7)}<rect y="146" width="320" height="86" fill="#5f97b5"/><path d="M0 150q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#8fbcd2" stroke-width="3" fill="none"/>
    ${[...Array(10)].map((_, i) => mini(38 + i * 21, 62, 68, i < 9 ? REDS : BLU, 9)).join('')}
    <rect x="252" y="82" width="36" height="46" rx="3" fill="${WHITE}"/><path d="M280 82H288V128H280Z" fill="#d6dcdc"/><rect x="257" y="90" width="26" height="9" rx="2" fill="#5d7f93"/><rect x="262" y="64" width="13" height="18" fill="#e5b844"/><rect x="262" y="64" width="13" height="5" fill="#c4972c"/>
    <path d="M14 126H306L292 164H34Z" fill="#46555e"/><path d="M14 126H306L303 134H17Z" fill="#6b7c86"/><path d="M27 152H296L292 164H34Z" fill="#a84c39"/>
    <path d="M10 166q18 -7 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0V176H10Z" fill="#5f97b5"/><path d="M10 167q18 -7 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0" stroke="#a9d0e0" stroke-width="2.500" fill="none"/>
    ${T(160, 26, '2023ねん おりたたみがさ', 13)}${T(160, 46, '2240まんぼん', 17, '#7a3325', 'middle', 700)}
    ${T(160, 194, 'あか＝ちゅうごくで つくった（やく 9わり）', 12.5, '#fff')}${T(160, 216, 'ながかさは 2015ねんに 1おくほん いじょう', 12, '#fff')}`);

  {
    // 331882 ÷ 4671 ＝ 71.05。かけてある 70本＋もどった 1本＝71本
    const P = [...Array(70)].map((_, i) => [18 + (i % 24) * 12.35, 56 + Math.floor(i / 24) * 40]);
    const col = [BLU[1], '#8d9ca4', '#4f6f63', '#e8eef0', '#8a7a69'];
    add('umb-lost', '320 262', '2025ねんに とうきょうで ひろわれた かさは 33まん1882てん。もちぬしに かえったのは 4671てんだけ', `
    ${room(262, 214, '#dccfb8', '#b0946f')}
    ${[54, 94, 134].map(y => `<path d="M8 ${y}H312" stroke="#7d6f60" stroke-width="3.500" stroke-linecap="round"/>`).join('')}
    <path d="${P.map(([x, y]) => `M${f(x)} ${y + 9}v-7q0 -4 3 -4t3 4`).join('')}" stroke="#7a5232" stroke-width="2" fill="none"/>
    ${col.map((c, k) => `<path d="${P.filter((_, i) => (i * 3 + (i >> 3)) % 5 === k).map(([x, y]) => `M${f(x - 3)} ${y + 9}h6l1 5l-3 17h-2l-3 -17z`).join('')}" fill="${c}"/>`).join('')}
    <rect y="176" width="196" height="50" fill="#8a6a48"/><rect y="172" width="202" height="8" rx="2" fill="#b98a5f"/>
    ${person(262, 246, 1.55, { top: '#5f9f7f', bottom: '#5a5f70', arm: `<path d="M-6 -21.500L-8.600 -13.500M6 -21.500L13 -17" stroke="#5f9f7f" stroke-width="3.600" stroke-linecap="round"/><circle cx="-8.900" cy="-12.200" r="1.800" fill="${S}"/><circle cx="14.500" cy="-16.500" r="2" fill="${S}"/>` })}
    <path d="M285 220v-7q0 -5 4 -5t4 5" stroke="#7a5232" stroke-width="2.600" fill="none"/><path d="M281 220h8l1.500 6l-4 20h-3l-4 -20z" fill="${RED}"/>
    ${T(160, 22, 'ひろわれた かさ（とうきょう 2025ねん）', 13)}${T(160, 43, '33まん1882てん', 17, '#7a3325', 'middle', 700)}
    ${T(98, 196, 'もちぬしに かえった', 12.5, '#fff')}${T(98, 216, '4671てん', 16, '#ffe3a6', 'middle', 700)}${T(98, 248, 'ほとんどは、さがしに こない', 12)}`);
  }

  add('umb-look', '320 240', 'とじた かさの ラベルを みる。おやぼねの ながさと きじの そせいを よむ。すその つゆさきを かぞえると ほねの かずが わかる。かさは ひらかず、いしづきを ひとに むけない', `
    ${room(240, 96, '#e3e0c8', '#cfa77b')}<path d="M0 144H320M0 192H320" stroke="#bd9468" stroke-width="1.500"/><rect x="24" y="0" width="58" height="50" fill="#b9d9e4"/><path d="M53 0V50M24 24H82" stroke="${WHITE}" stroke-width="3"/>
    ${shadow(250, 118, 30, 5)}${person(250, 118, 2, { top: '#e5b844', bottom: '#4f6f8c', long: true })}
    <path d="M24 149Q120 172 226 162Q240 154 262 158Q272 172 262 172Q130 178 24 149Z" fill="#6b4a2c" opacity=".22"/>
    <g transform="translate(14 142) rotate(-90)">${closed(186, 17, BLU, { sh: 38, hs: 1.2, band: [[106, 9, 0.95]] })}</g>
    <circle cx="212" cy="142" r="23" fill="none" stroke="#fff3c4" stroke-width="4"/><circle cx="212" cy="142" r="23" fill="none" stroke="#c97f3e" stroke-width="1.800"/>
    <path d="M22 180H150V232H14V188Z" fill="#7a5232" opacity=".3" transform="translate(2 3)"/><path d="M22 178H150V230H14V186Z" fill="#fffdf8"/><circle cx="142" cy="185" r="2.500" fill="#cfa77b"/><path d="M152 156Q154 172 142 185" stroke="#6b4a2c" stroke-width="1.600" fill="none"/>
    ${T(80, 201, 'おやぼね 60センチ', 12.5)}${T(80, 220, 'ポリエステル 100％', 12.5)}
    ${tag(238, 206, 'つゆさきを かぞえる', 214, 146, 12.5)}${tag(80, 74, 'さきを ひとに むけない', 17, 141)}${tag(158, 24, 'ひらかない')}${cross(106, 24, 9)}`);

  // ================= um：しくみ =================
  add('um-rib-length', '320 200', 'あおい おやぼねを 1ぽん よこに おいて、ねもとから さきまでの ながさを やじるしで しめす。かさの ラベルには この ながさが センチで かいて ある。おりたたみの かさは のばして はかる', `
    ${bg(200, '#8fb0a2')}<path d="${[20, 60, 100, 140, 180].map(y => `M0 ${y}H320`).join('')}${[20, 60, 100, 140, 180, 220, 260, 300].map(x => `M${x} 0V200`).join('')}" stroke="#a3c0b3" stroke-width="1"/>
    <rect x="24" y="103" width="276" height="22" rx="2" fill="#4d6f62" opacity=".4"/><rect x="22" y="99" width="276" height="22" rx="2" fill="#f0d999"/><path d="${[...Array(27)].map((_, i) => `M${30 + i * 10} 99v${i % 5 ? 6 : 11}`).join('')}" stroke="#8a6a3a" stroke-width="1.300"/>
    <path d="M36 87L290 87" stroke="#4d6f62" stroke-width="6" opacity=".35" stroke-linecap="round"/>
    ${ln(136, 82, 88, 62, STR, 5)}<path d="M34 81H284" stroke="${RIB}" stroke-width="7" stroke-linecap="round"/><path d="M36 79.200H282" stroke="#a9cbe2" stroke-width="1.800"/>${pin(136, 81, 3)}
    <circle cx="33" cy="81" r="6" fill="${NOT}"/><circle cx="33" cy="81" r="2" fill="${WHITE}"/><path d="M282 81h6" stroke="#f7f1df" stroke-width="8" stroke-linecap="round"/>
    ${dim(30, 44, 291, 44, '#234f72', 3)}<path d="M30 50V72M291 50V74" stroke="#234f72" stroke-width="1.300" stroke-dasharray="3 3"/>
    ${tag(160, 24, 'おやぼねの ながさ', null, null, 13.5)}${tag(32, 142, 'ねもと', 33, 88)}${tag(286, 142, 'さき', 286, 87)}
    <path d="M196 156H306Q310 156 310 160V188Q310 192 306 192H196L182 174Z" fill="#4d6f62" opacity=".4" transform="translate(2 3)"/><path d="M196 154H306Q310 154 310 158V188Q310 192 306 192H196L182 173Z" fill="#fffdf8"/><circle cx="194" cy="173" r="3" fill="#8fb0a2"/>${T(253, 170, 'おやぼね', 12)}${T(253, 186, '○○センチ', 12.5, '#7a3325', 'middle', 700)}
    ${T(96, 179, 'センチで ひょうじ', 13, '#fff')}`);

  {
    const X = 160, Y = 62, R = 120, g = geo(Y, R, 66);
    add('um-parts', '320 256', 'ひらいた かさを よこから みた え。まんなかの はいいろの なかぼう、てっぺんの むらさきの うえろくろ、そこから のびる あおい おやぼね、なかぼうを すべる あかい したろくろ、したろくろと おやぼねの とちゅうを つなぐ だいだいの うけぼね、したの てもと', `
    ${bg(256, '#c9dde0')}${cloud(40, 118, 0.9)}<path d="M0 218Q90 196 180 214T320 208V256H0Z" fill="#a3c090"/><path d="M0 236Q120 222 320 236V256H0Z" fill="#8fb07d"/>
    ${frame(X, Y, R, 66, { L: 152, w: 1.15, hs: 1.3, top: 20 })}${fist(X, 204, 0.95, 1, 182, REDS)}
    ${tag(218, 22, 'いしづき', X + 1, Y - 18)}${tag(58, 28, 'うえろくろ', X - 5, Y)}${tag(32, 66, 'ぬの', 104, 79)}${tag(286, 74, 'おやぼね', X + g.tx * 0.8, Y + g.ty * 0.8)}
    ${tag(268, 136, 'うけぼね', X + g.ax * 0.5, (g.ry + Y + g.ay) / 2)}${tag(252, 164, 'したろくろ', X + 6, g.ry + 6)}${tag(62, 172, 'なかぼう', X, 172)}${tag(62, 226, 'てもと', X - 18, 233)}`);
  }

  add('um-runner', '320 240', 'なかぼうの いちぶを おおきく した え。あかい したろくろは なかぼうに そって うえと したに すべる。だいだいの うけぼねの はしは したろくろに ピンで とまって いて、そこを ちゅうしんに くるっと まわる。うけぼねの もう かたほうは あおい おやぼねの とちゅうに つながる', `
    ${bg(240, '#bcd5da')}<path d="M0 190Q80 172 170 188T320 182V240H0Z" fill="#a3c090"/>
    <path d="M0 0H320V109L120 20L0 73Z" fill="#efcd6e"/><path d="M120 20Q134 8 170 0H320V109Z" fill="#f7dc8c"/>
    <path d="M120 0V240" stroke="#7f8c94" stroke-width="22"/><path d="M114 0V240" stroke="#c6d0d4" stroke-width="5"/><path d="M128.500 0V240" stroke="#66747c" stroke-width="4"/>
    ${ln(120, 20, -10, 78, RIB, 10)}${ln(120, 20, 330, 113.5, RIB, 10)}${ln(120, 17, 330, 110.5, '#8db9d8', 2.5)}
    ${ln(102, 146, 22, 64, '#c97f3e', 9)}<path d="M94 132H146Q150 132 150 137V142Q150 146 146 146H94Q90 146 90 142V137Q90 132 94 132Z" fill="#a84c39"/><rect x="98" y="144" width="44" height="42" rx="5" fill="${RUN}"/><rect x="103" y="147" width="9" height="36" rx="3" fill="#e59d8b"/><path d="M133 144H137Q142 144 142 149V181Q142 186 137 186H133Z" fill="#a84c39"/>
    ${ln(140, 140, 220, 64.5, STR, 9)}${ln(139, 137, 217, 63.5, '#f2b887', 2.2)}${pin(220, 64.5, 5)}${pin(140, 140, 5.5)}
    <path d="M155 158A24 24 0 0 0 163.500 136" stroke="#8c4030" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M157 139L164 130L170 140Z" fill="#8c4030"/>
    ${arrow(72, 134, 0, 18, RED, 8)}${arrow(72, 196, 180, 18, RED, 8)}
    ${tag(66, 218, 'うえ したに すべる', null, null, 12)}${tag(268, 40, 'おやぼね', 258, 81, 12.5)}${tag(262, 122, 'うけぼね', 188, 95, 12.5)}${tag(242, 160, 'ピンで くるっと まわる', 141, 140, 11.5)}${tag(212, 200, 'したろくろ', 131, 170, 12.5)}`);

  add('um-push-up', '320 220', '3つの コマ。1：とじた かさで、あかい したろくろは てもとの ちかく。2：したろくろを すこし おしあげると、だいだいの うけぼねが おきあがり、ほねが はんぶん ひらく。3：したろくろが うえまで あがると、ほねが ぜんぶ ひらく', `
    <rect width="107" height="220" fill="#e9d9be"/><rect x="106" width="108" height="220" fill="#d3dfcf"/><rect x="213" width="107" height="220" fill="#bcd6df"/><rect y="176" width="107" height="44" fill="#c9a67a"/><rect x="106" y="176" width="108" height="44" fill="#a9b896"/><rect x="213" y="176" width="107" height="44" fill="#93aab0"/>
    ${[[54, 4], [160, 38], [266, 66]].map(([x, d]) => frame(x, 46, 54, d, { L: 104, w: 0.9, hs: 0.95 })).join('')}
    ${fist(54, 118, 0.62, 1, 86, PNK)}${fist(160, geo(46, 54, 38).ry + 20, 0.62, 1, 88, PNK)}
    ${arrow(38, 92, 0, 26, RED, 6)}${arrow(143, 98, 0, 26, RED, 6)}
    ${T(54, 203, '1 とじて いる', 12.5)}${T(160, 203, '2 おしあげる', 12.5)}${T(266, 203, '3 ひらいた', 12.5)}`);

  {
    const half = (X, d, big) => { const Y = 48, R = 94, g = geo(Y, R, d); return `<path d="M${X} ${Y - 4}Q${f(X + g.tx * 0.55 + 14 * Math.cos(d / 57.3))} ${f(Y + g.ty * 0.5 - 16 * Math.sin(d / 57.3))} ${f(X + g.tx)} ${f(Y + g.ty)}Q${f(X + g.tx * 0.6)} ${f(Y + g.ty)} ${X} ${f(Y + g.ty + 8)}Z" fill="#f7dc8c" opacity=".8"/><path d="M${X} ${Y}L${f(X + g.ax)} ${f(Y + g.ay)}L${X} ${f(g.ry + 1)}Z" fill="#c5bbe6"/>${rod(X, Y - 14, 176, 4.6)}${ln(X, Y, X, g.ry, '#7d5fa8', 4)}${ln(X + 3, g.ry + 1, X + g.ax, Y + g.ay, STR, 4.6)}${ln(X, Y, X + g.tx, Y + g.ty, RIB, 4.8)}${pin(X + g.ax, Y + g.ay, 3)}<rect x="${X - 7}" y="${Y - 6}" width="14" height="9" rx="2" fill="${NOT}"/>${runner(X, g.ry, 1.1)}${dim(X - 14, Y, X - 14, g.ry, '#7d5fa8', 2.4)}`; };
    const g2 = geo(48, 94, 66);
    add('um-triangle', '320 226', 'かさの みぎ はんぶんを よこから みた え 2つ。うえろくろ・したろくろ・うけぼねと おやぼねの つなぎめで さんかくけいが できて いる。ひだり：したろくろが したに あると さんかくけいは ほそく、ほねは とじぎみ。みぎ：したろくろが あがって なかぼうの うえの へんが みじかく なると、うけぼねが おきあがって おやぼねを そとへ おしだし、ほねが ひらく', `
    <rect width="160" height="226" fill="#e9dcc3"/><rect x="160" width="160" height="226" fill="#bfd8dd"/><rect y="176" width="160" height="50" fill="#cdb089"/><rect x="160" y="176" width="160" height="50" fill="#98b3a0"/>
    ${half(70, 14)}${half(226, 66)}
    ${arrow(88, 142, 0, 18, RED, 7)}${arrow(f(226 + g2.ax + 27), f(48 + g2.ay - 18), 57, 15, '#c4571f', 8)}
    ${tag(29, 86, 'ながい', null, null, 11.5)}${T(188, 73, 'みじかい', 11.5)}${T(272, 30, 'そとへ おす', 12.5, '', 'middle', 700)}
    ${T(80, 206, 'したろくろが した', 13)}${T(240, 206, 'したろくろが うえ', 13)}`);
  }

  {
    const X = 112, Y = 112, a = [...Array(8)].map((_, i) => (i * 45 + 22.5) * Math.PI / 180), P = (r, t) => `${f(X + r * Math.cos(t))} ${f(Y + r * Math.sin(t))}`;
    add('um-all-ribs', '320 246', 'かさを したから みあげた え。まんなかに あかい したろくろが 1つ。そこから だいだいの うけぼねが 8ぽん でて いて、それぞれ あおい おやぼねに つながる。したろくろを 1かい おしあげると、8ぽんの ほねが ぜんぶ いっしょに そとへ ひろがる', `
    ${bg(246, '#b7d4df')}${cloud(290, 16, 0.7)}${cloud(22, 222, 0.8)}${cloud(290, 222, 0.8)}
    ${a.map((t, i) => `<path d="M${X} ${Y}L${P(84, t)}Q${P(71, t + Math.PI / 8)} ${P(84, t + Math.PI / 4)}Z" fill="${YEL[i % 2 ? 0 : 1]}"/>`).join('')}
    <path d="${a.map(t => `M${X} ${Y}L${P(84, t)}`).join('')}" stroke="${RIB}" stroke-width="4.500" stroke-linecap="round"/><path d="${a.map(t => `M${P(8, t)}L${P(42, t)}`).join('')}" stroke="${STR}" stroke-width="6.500" stroke-linecap="round"/>
    ${a.map(t => { const [x, y] = P(42, t).split(' '), [u, v] = P(104, t).split(' '); return pin(+x, +y, 2.6) + arrow(u, v, f(t * 57.296 + 90), 11, '#e07b3a', 6); }).join('')}
    <circle cx="${X}" cy="${Y}" r="13" fill="#a84c39"/><circle cx="${X}" cy="${Y}" r="11" fill="${RUN}"/><circle cx="${X}" cy="${Y}" r="5" fill="#cdd6da"/><circle cx="${X}" cy="${Y}" r="2.500" fill="#7f8c94"/>
    ${tag(256, 44, 'したろくろは 1つ', X + 9, Y - 4, 12)}<rect x="212" y="98" width="100" height="42" rx="12" fill="${WHITE}"/>${T(262, 116, 'うけぼねは', 12)}${T(262, 132, 'ぜんぶ ここに', 12)}${ln(212, 119, 140, 122, INK, 1.3)}<circle cx="138" cy="122.500" r="2.800" fill="${INK}" stroke="${WHITE}" stroke-width="1.200"/>
    ${tag(252, 184, 'いっしょに ひろがる', null, null, 11.5)}${T(130, 237, 'したから みあげた ところ', 13.5)}`);
  }

  // 大きくした中棒（なかが見える）、下ろくろ、はじき
  const tube = (x, y1, y2) => `<path d="M${x - 16} ${y1}H${x + 16}V${y2}H${x - 16}Z" fill="#8d9ca4"/><path d="M${x - 11} ${y1}H${x + 11}V${y2}H${x - 11}Z" fill="#56646c"/><path d="M${x - 16} ${y1}h2V${y2}h-2Z" fill="#cdd6da"/>`;
  const big = (x, y, h = 44) => `<rect x="${x - 25}" y="${y}" width="50" height="${h}" rx="5" fill="${RUN}"/><rect x="${x - 20}" y="${y + 4}" width="9" height="${h - 8}" rx="3" fill="#e59d8b"/><path d="M${x + 15} ${y}h5q5 0 5 5v${h - 10}q0 5 -5 5h-5Z" fill="#a84c39"/><rect x="${x - 30}" y="${y}" width="60" height="11" rx="4" fill="#a84c39"/>`;
  // 上はじき：上の面がたいら、下がななめ（下から来た下ろくろは押しこんで通り、もどれない）。下はじきは上下ぎゃく
  const latch = (x, y, out, up = 1) => `<g transform="translate(${x} ${y}) scale(1 ${up})">${`<path d="M-10 13l3 -5l4 10l4 -10l${out > 5 ? 4 : 1} 10l${out > 5 ? 3 : 1} -5" stroke="${SPR}" stroke-width="2.600" fill="none" stroke-linejoin="round"/>`}<path d="M${out > 5 ? 7 : 3} 0H${16 + out}L${out > 5 ? 17 : 16} 28H${out > 5 ? 7 : 3}Z" fill="${CAT}"/><path d="M${out > 5 ? 7 : 3} 0H${16 + out}L${15 + out} 4H${out > 5 ? 7 : 3}Z" fill="#6fb996"/></g>`;
  const arms = (x, y, dx, dy) => ln(x - 24, y + 5, x - 24 - dx, y + 5 - dy, STR, 8) + ln(x + 24, y + 5, x + 24 + dx, y + 5 - dy, STR, 8) + pin(x - 24, y + 5, 3.4) + pin(x + 24, y + 5, 3.4);
  const two = (h, a, b, m = 160) => `<rect width="${m}" height="${h}" fill="${a}"/><rect x="${m}" width="${320 - m}" height="${h}" fill="${b}"/>`;

  add('um-upper-catch', '320 236', 'なかぼうの うえの ほうを おおきく した え 2つ。ひだり：あかい したろくろが したから のぼって くる。なかぼうの なかの ばねに おされた みどりの うえはじきが でて いる。みぎ：したろくろが とおりすぎると、うえはじきが ピョコッと でて、したろくろの したに はいり、したろくろは さがれない', `
    ${two(236, '#f3e0a8', '#f7e8bd')}<path d="M0 0H160V26Q80 6 0 34Z" fill="#dfba5c"/><path d="M160 0H320V34Q240 6 160 26Z" fill="#e6c469"/>
    ${tube(52, 0, 236)}${latch(52, 74, 14)}${arms(52, 146, 22, 74)}${big(52, 146)}${arrow(106, 150, 0, 34, RED, 9)}
    ${tube(216, 0, 236)}${arms(216, 62, 26, 26)}${big(216, 62)}${latch(216, 107, 14)}
    ${arrow(266, 164, 180, 34, '#a9a18c', 9)}${cross(266, 142, 10)}
    ${tag(118, 48, 'うえはじき', 77, 77, 12)}${T(114, 210, 'のぼって くる', 12.5)}${T(284, 120, 'ピョコッ', 14, '#1f6a4a', 'middle', 700)}${T(276, 190, 'したへ', 12.5)}${T(276, 208, 'もどれない', 12.5)}`);

  add('um-close', '320 232', 'ひだり：ゆびで みどりの うえはじきを なかぼうの なかへ おしこむ。みぎ：とめが はずれた あかい したろくろを てもとの ほうへ さげると、だいだいの うけぼねが あおい おやぼねを なかぼうへ ひきよせて、かさが とじて いく', `
    ${two(232, '#f5e4b4', '#c9ddd6')}<path d="M0 0H160V20Q80 2 0 28Z" fill="#dfba5c"/><rect x="160" y="186" width="160" height="46" fill="#a3bd9c"/>
    ${tube(56, 0, 232)}${arms(56, 44, 34, 26)}${big(56, 44)}${latch(56, 89, 0)}
    <path d="M160 84H92Q73 86 73 102T92 119H160Z" fill="${S}"/><path d="M160 108H88Q80 112 92 119H160Z" fill="${SD}" opacity=".7"/><path d="M76 94Q82 87 92 86H100Q104 94 98 97H78Z" fill="#fbe6d4"/><path d="M130 88q4 6 2 14" stroke="${SD}" stroke-width="1.800" fill="none"/>
    ${arrow(100, 136, 270, 34, CAT, 9)}
    ${T(114, 168, 'おしこむ', 14, '', 'middle', 700)}${T(114, 194, 'とめが', 12.5)}${T(114, 211, 'はずれる', 12.5)}
    ${frame(240, 40, 88, 32, { L: 122, w: 1.1, hs: 1 })}${arrow(260, 152, 180, 26, RED, 8)}${arrow(206, 146, 90, 16, RIB, 7)}${arrow(276, 146, 270, 16, RIB, 7)}
    ${T(240, 213, 'さげると とじる', 14)}`);

  {
    const g = geo(28, 122, 3.6);
    add('um-lower-catch', '320 226', 'とじた ながい かさと、てもとの ちかくを おおきく した え。あかい したろくろは みどりの したはじきを こえて したまで さがり、したはじきが したろくろの うえに でて いるので、かさは ひとりでに ひらかない', `
    ${room(226, 190, '#e2dcc6', '#b98f66')}<defs><clipPath id="um-lower-catch-c"><circle cx="218" cy="100" r="82"/></clipPath></defs>
    ${frame(66, 28, 122, 3.6, { L: 146, w: 1.1, hs: 1.15 })}<path d="M68 ${f(g.ry - 3)}h7l-4 -9h-3Z" fill="${CAT}"/>
    <path d="M78 ${f(g.ry - 14)}L168 34M76 ${f(g.ry + 16)}L170 168" stroke="${WHITE}" stroke-width="2"/><circle cx="66" cy="${f(g.ry + 2)}" r="19" fill="none" stroke="${WHITE}" stroke-width="3"/>
    <circle cx="218" cy="100" r="87" fill="${WHITE}"/><circle cx="218" cy="100" r="82" fill="#f3e0a8"/>
    <g clip-path="url(#um-lower-catch-c)">${tube(206, 10, 190)}${arms(206, 104, 4, 100)}${big(206, 104)}${latch(206, 103, 14, -1)}</g>
    ${arrow(262, 100, 0, 34, '#a9a18c', 8)}${cross(262, 124, 10)}
    ${tag(258, 46, 'したはじき', 229, 97, 12.5)}${tag(218, 206, 'とじたまま', null, null, 13.5)}`);
  }

  {
    const Y = 50, R = 80, g = geo(Y, R, 66);
    add('um-jump', '320 238', 'ボタンで ひらく かさの なかを みた え 2つ。ひだり：なかぼうの なかで きいろい ばねが ちぢめられ、したろくろは したで とまって いる。てもとの ボタンを おすと とめが はずれる。みぎ：ばねが のびようと する ちからで したろくろが おしあげられ、かさが ひらく', `
    ${two(238, '#e9d9be', '#bcd6df', 146)}<path d="M146 196H320V238H146Z" fill="#93aab0"/><rect y="204" width="146" height="34" fill="#c9a67a"/>
    ${tube(58, 0, 146)}${arms(58, 58, 5, 64)}${big(58, 58)}${latch(58, 57, 14, -1)}${zig(58, 104, 138, 9, 8, SPR, 3.4)}
    <path d="M36 140H80V194Q80 200 74 200H42Q36 200 36 194Z" fill="#8a5a3c"/><path d="M36 140H46V200H42Q36 200 36 194Z" fill="#ad7a55"/><rect x="33" y="136" width="50" height="9" rx="3" fill="#6b4429"/>
    <rect x="78" y="158" width="9" height="18" rx="3" fill="${CAT}"/><path d="M146 152H102Q87 154 87 167T102 182H146Z" fill="${S}"/><path d="M146 173H96Q92 178 102 182H146Z" fill="${SD}" opacity=".7"/><path d="M89 161Q94 154 102 154H108Q111 160 106 163H90Z" fill="#fbe6d4"/>
    ${frame(233, Y, R, 66, { L: 134, w: 1.1, hs: 1 })}${zig(233, g.ry + 14, 172, 11, 6, '#e0a92c', 3)}
    ${arrow(255, 104, 0, 44, SPR, 8)}
    ${tag(112, 118, 'ばね', 66, 121, 12.5)}${T(73, 226, 'ボタンを おすと', 13.5)}${T(233, 224, 'ばねが のびて おしあげる', 13)}`);
  }

  {
    const pipe = (x, y, w, h, c) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c[1]}"/><rect x="${f(x - w * 0.34)}" y="${y + 2}" width="${f(w * 0.24)}" height="${h - 4}" rx="1" fill="${c[0]}"/><rect x="${f(x + w * 0.26)}" y="${y}" width="${f(w * 0.24)}" height="${h}" rx="1" fill="${c[2]}"/>`;
    const A = ['#eef3f5', '#bccad1', '#95a6af'], B = ['#cfdbe0', '#93a7b1', '#6f838d'], C = ['#a9b9c1', '#6d808a', '#50616a'];
    const grip = (x, y) => `<path d="M${x - 11} ${y}H${x + 11}L${x + 13} ${y + 26}Q${x} ${y + 32} ${x - 13} ${y + 26}Z" fill="#8a5a3c"/><path d="M${x - 11} ${y}H${x - 5}L${x - 6} ${y + 29}L${x - 13} ${y + 26}Z" fill="#ad7a55"/>`;
    add('um-telescope', '320 240', 'おりたたみがさの なかぼう。ひだり：のばした ところで、したの ふとい くだから まんなかの くだ、さらに ほそい うえの くだが でて ながい ぼうに なる。みぎ：ちぢめると、くだが じゅんに なかへ はいって みじかく なる', `
    ${two(240, '#d9e2cf', '#ead9bd')}${`<rect y="204" width="160" height="36" fill="#b8a078"/><rect x="160" y="204" width="160" height="36" fill="#c39a6e"/>`}
    ${shadow(48, 205, 22, 4)}${shadow(218, 205, 22, 4)}
    ${pipe(48, 14, 9, 58, A)}${pipe(48, 66, 14, 56, B)}${pipe(48, 116, 20, 60, C)}${grip(48, 174)}
    ${pipe(218, 102, 9, 20, A)}${pipe(218, 109, 14, 14, B)}${pipe(218, 116, 20, 60, C)}<rect x="211" y="122" width="14" height="50" rx="2" fill="#40505a"/>${pipe(218, 122, 11, 48, B)}<rect x="214.500" y="126" width="7" height="42" fill="#5f727c"/>${pipe(218, 126, 5, 40, A)}${grip(218, 174)}
    ${arrow(218, 90, 180, 34, RED, 9)}
    ${tag(114, 40, 'うえの くだ', 51, 40, 12.5)}${tag(112, 92, 'まんなか', 53, 92, 12.5)}${tag(106, 146, 'した', 56, 146, 12.5)}
    ${T(272, 60, 'ちぢめると', 13)}${T(280, 136, 'なかへ', 13)}${T(280, 153, 'はいる', 13)}
    ${T(80, 228, 'のばした ところ', 13.5)}${T(240, 228, 'みじかく なる', 13.5)}`);
  }

  {
    // 根もと66・まん中58・先50。ひらいても とじても 長さは同じ
    const LEN = [66, 58, 50], CL = ['#4f86b3', '#2f5f88', '#8db9d8'];
    const rib = (X, Y, ang, k) => {
      let p = [X, Y], pts = [p]; ang.forEach((d, i) => { const t = d / 57.296; p = [p[0] + LEN[i] * k * Math.sin(t), p[1] + LEN[i] * k * Math.cos(t)]; pts.push(p); });
      const u = 0.8, a = [X + (pts[1][0] - X) * u, Y + (pts[1][1] - Y) * u], dx = a[0] - X, ry = a[1] + Math.sqrt((58 * k) ** 2 - dx * dx), s = [X + dx * 0.6, ry + (a[1] - ry) * 0.6], m = [pts[1][0] + (pts[2][0] - pts[1][0]) * 0.42, pts[1][1] + (pts[2][1] - pts[1][1]) * 0.42];
      return { pts, a, ry, s, m, svg: `${ln(X + 3, ry + 1, a[0], a[1], STR, 4.6)}${[0, 1, 2].map(i => ln(...pts[i], ...pts[i + 1], CL[i], 5.4)).join('')}` };
    };
    const sp = (p, q) => { const n = 6, dx = (q[0] - p[0]) / n, dy = (q[1] - p[1]) / n, l = Math.hypot(dx, dy), nx = -dy / l * 3, ny = dx / l * 3; return `<path d="M${f(p[0])} ${f(p[1])}${[...Array(n)].map((_, i) => `L${f(p[0] + dx * (i + 0.5) + (i % 2 ? nx : -nx))} ${f(p[1] + dy * (i + 0.5) + (i % 2 ? ny : -ny))}`).join('')}L${f(q[0])} ${f(q[1])}" stroke="#8a6414" stroke-width="3.600" fill="none"/><path d="M${f(p[0])} ${f(p[1])}${[...Array(n)].map((_, i) => `L${f(p[0] + dx * (i + 0.5) + (i % 2 ? nx : -nx))} ${f(p[1] + dy * (i + 0.5) + (i % 2 ? ny : -ny))}`).join('')}L${f(q[0])} ${f(q[1])}" stroke="#f6cf52" stroke-width="2.200" fill="none"/>`; };
    const o = rib(24, 58, [68, 68, 68], 0.98), c = rib(228, 48, [16, 166, 14], 1), end = r => r.pts.slice(1, 3).map(p => pin(...p, 3.4)).join('') + pin(...r.a, 2.4);
    add('um-fold-ribs', '320 234', 'おりたたみがさの 1ぽんの ほね。ひだり：ひらいた ときは、ねもとの ほね・まんなかの ほね・さきの ほねが まっすぐ つながる。みぎ：とじると、つなぎめで ジグザグに おれて みじかく なる。うけぼねと まんなかの ほねの あいだの ちいさな きいろい ばねが、おりたたむのを たすける', `
    ${two(234, '#c4dbe0', '#ecdcc0', 200)}<rect y="194" width="200" height="40" fill="#9db59a"/><rect x="200" y="194" width="120" height="40" fill="#c9a67a"/>
    <path d="M24 52Q120 62 ${f(o.pts[3][0])} ${f(o.pts[3][1])}L24 58Z" fill="#efcd6e"/>
    ${rod(24, 44, 188, 5)}<rect x="18" y="172" width="12" height="25" rx="3" fill="#8a5a3c"/><rect x="19" y="174" width="3.500" height="21" rx="1.500" fill="#ad7a55"/>${o.svg}${sp(o.s, o.m)}${end(o)}<rect x="17" y="51" width="14" height="10" rx="2" fill="${NOT}"/>${runner(24, o.ry, 1.1)}
    ${rod(228, 34, 188, 5)}<rect x="222" y="172" width="12" height="25" rx="3" fill="#8a5a3c"/><rect x="223" y="174" width="3.500" height="21" rx="1.500" fill="#ad7a55"/>${c.svg}${sp(c.s, c.m)}${end(c)}<rect x="221" y="41" width="14" height="10" rx="2" fill="${NOT}"/>${runner(228, c.ry, 1.1)}
    ${tag(152, 52, 'つなぎめ', f(o.pts[2][0]), f(o.pts[2][1]), 12)}${ln(150, 60, o.pts[1][0], o.pts[1][1] - 2, INK, 1.3)}${tag(126, 162, 'ちいさな ばね', f((o.s[0] + o.m[0]) / 2), f((o.s[1] + o.m[1]) / 2), 12)}
    ${T(100, 28, 'ひらいた とき', 14, '', 'middle', 700)}${T(260, 24, 'とじた とき', 14, '', 'middle', 700)}${T(280, 144, 'おれて', 13)}${T(280, 161, 'みじかく', 13)}`);
  }

  {
    const X = 100, Y = 48, a = [...Array(8)].map((_, i) => (i * 45 + 10) / 57.296), tip = t => [84 * Math.cos(t), 38 + 13 * Math.sin(t)], ord = [...a].sort((p, q) => Math.sin(p) - Math.sin(q));
    add('um-old-frame', '320 246', '1775〜1820ねんごろの イギリスの かさの ほねぐみ。ぬのは なく、たけの なかぼうに、こげちゃの くじらの ひげの おやぼねが 8ほん。てつの うけぼねが したろくろから 1ぽんずつ のびる。よこに、くちの なかに ひげが ならんだ くじらの え', `
    ${room(246, 206, '#c9bfae', '#8a6f58')}<path d="M10 0H190L172 190H28Z" fill="#fff6dc" opacity=".35"/>
    <path d="M60 192H140V222H60Z" fill="#e6ddcb"/><path d="M122 192H140V222H122Z" fill="#c4b79f"/><rect x="54" y="186" width="92" height="8" rx="2" fill="#f5eedf"/>
    <path d="M${X} 30V188" stroke="#c9a850" stroke-width="7" stroke-linecap="round"/><path d="M${X - 1.8} 31V187" stroke="#ecd68c" stroke-width="2"/><path d="${[72, 122, 148, 172].map(y => `M${X - 4.5} ${y}h9`).join('')}" stroke="#8f7430" stroke-width="2"/>
    ${ord.map(t => { const [x, y] = tip(t), k = 0.44, fr = Math.sin(t) > 0; return ln(X + 5 * Math.cos(t), 99, X + x * k, Y + y * k, fr ? '#8f9ba2' : '#7a858b', 2.8) + ln(X, Y, X + x, Y + y, fr ? '#4a3426' : '#6d5442', 4.4) + `<circle cx="${f(X + x)}" cy="${f(Y + y)}" r="2.800" fill="#e9dfc4"/>`; }).join('')}
    <rect x="${X - 7}" y="${Y - 6}" width="14" height="10" rx="2" fill="${NOT}"/>${runner(X, 98, 1.05)}
    <rect x="196" y="36" width="116" height="92" rx="2" fill="#6b4a2c" opacity=".3" transform="translate(3 4)"/><rect x="196" y="36" width="116" height="92" rx="2" fill="#a87a45"/><rect x="202" y="42" width="104" height="80" fill="#a9d0dc"/><path d="M202 60q13 -5 26 0t26 0t26 0t26 0V122H202Z" fill="#6fa9c0"/>
    <path d="M208 92Q210 60 246 58Q284 58 306 78V112Q270 116 244 108Q218 108 208 92Z" fill="#4c5c68"/><path d="M210 88Q216 70 252 80Q256 92 246 101Q222 102 210 88Z" fill="#7d3f3a"/>
    <path d="${[...Array(10)].map((_, i) => `M${214 + i * 3.8} ${f(79.500 - Math.sin((i + 2) / 11 * 3.1) * 3)}V${f(92 + Math.sin((i + 1) / 11 * 3.1) * 7)}`).join('')}" stroke="#f0e2bd" stroke-width="2.200"/><path d="M208 90Q222 106 248 101L250 110Q216 112 208 90Z" fill="#74868f"/><circle cx="262" cy="86" r="2.600" fill="${WHITE}"/><circle cx="262" cy="86" r="1.400" fill="${INK}"/>
    ${tag(258, 148, 'くじらの ひげ', 232, 94, 12.5)}${T(258, 174, '（ほねでは ない）', 12)}${tag(58, 15, 'おやぼね 8ほん', X - 41, Y + 14.5, 11.5)}${tag(38, 148, 'たけ', X - 2, 140, 12.5)}
    ${T(160, 239, '1775〜1820ねんごろ イギリス', 13, '#fff')}`);
  }

  {
    const R = [
      ['1775〜1820ねんごろ', 'くじらの ひげの ほね', '', '#e6d2ab', `<path d="M-34 2Q-32 -20 -8 -20Q18 -20 26 -4Q32 -4 36 -12Q40 -4 34 4Q22 18 -6 16Q-30 16 -34 2Z" fill="#4c5c68"/><path d="M-32 0Q-28 -12 -4 -7Q-2 4 -10 9Q-26 10 -32 0Z" fill="#7d3f3a"/><path d="M-27 -6V4M-23 -8V6M-19 -9V7M-15 -9V8M-11 -8V7M-7 -7V5" stroke="#f0e2bd" stroke-width="2"/><path d="M-33 2Q-24 12 -9 9L-8 16Q-30 16 -33 2Z" fill="#74868f"/><circle cx="4" cy="-3" r="1.800" fill="#fffdf8"/>`],
      ['1848ねん', 'サミュエル・フォックスが', 'はがねの ほねを つくりはじめる', '#cbd9dc', `<rect x="-36" y="6" width="40" height="14" rx="2" fill="#5d6c75"/><path d="M-36 6H4L0 0H-32Z" fill="#8d9ca4"/><path d="M-40 -2H2" stroke="#f0a050" stroke-width="3.500" stroke-linecap="round"/><path d="M-40 -8H-6" stroke="#c3cbcf" stroke-width="3" stroke-linecap="round"/>${person(20, 22, 1.05, { top: '#7d6a58', bottom: '#4a4f52', hair: '#5a4334', arm: `<path d="M-6 -21.500L-15 -20" stroke="#7d6a58" stroke-width="3.600" stroke-linecap="round"/><path d="M6 -21.500L8.600 -13.500" stroke="#7d6a58" stroke-width="3.600" stroke-linecap="round"/><circle cx="-16.500" cy="-20" r="2" fill="${S}"/><path d="M-14 -28L-19 -15" stroke="#6b4429" stroke-width="2"/><path d="M-17 -30L-10 -27" stroke="#5d6c75" stroke-width="4.500"/>` })}`],
      ['1880ねんだい', 'はがねの ほねぐみが', 'つかわれはじめる', '#e6d2ab', frame(0, -18, 36, 66, { L: 34, w: 0.62, hs: 0.5, cloth: null, top: 6 }).split(RIB).join('#8596a0').split(STR).join('#a9b5bb')],
      ['1928ねん', 'ハンス・ハウプトが のびちぢみする', 'ちいさな かさを はつめい', '#cbd9dc', `${mini(-18, -16, 38, BLU, 7)}${arrow(-3, -13, 180, 12, RED, 5)}${arrow(-3, 13, 0, 12, RED, 5)}${`<g transform="translate(21 0)">${frame(0, -14, 19, 64, { L: 26, w: 0.5, hs: 0.35, top: 5, cloth: BLU })}</g>`}`],
    ];
    add('um-steel', '320 300', 'ねんぴょう。1775〜1820ねんごろ：くじらの ひげの ほね。1848ねん：サミュエル・フォックスが はがねの ほねを つくりはじめる。1880ねんだい：フォックスの はがねの ほねぐみが つかわれはじめる。1928ねん：ハンス・ハウプトが のびちぢみする ちいさな かさを はつめい', `
    ${R.map((a, i) => `<rect y="${i * 75}" width="320" height="75.500" fill="${a[3]}"/><rect y="${i * 75 + 62}" width="96" height="13" fill="#2a2924" opacity=".1"/>`).join('')}
    <path d="M100 0V300" stroke="#8a7a62" stroke-width="3"/>
    ${R.map((a, i) => { const y = i * 75; return `<g transform="translate(47 ${y + 40})">${a[4]}</g><circle cx="100" cy="${y + 20}" r="7" fill="${WHITE}"/><circle cx="100" cy="${y + 20}" r="4.500" fill="${RED}"/>${T(114, y + 25, a[0], 15, '#8c4030', 'start', 700)}${T(114, y + 45, a[1], 12, '', 'start')}${a[2] ? T(114, y + 62, a[2], 12, '', 'start') : ''}`; }).join('')}`);
  }

  {
    const arm = (c) => `<path d="M-6 -21.500L-12 -15M6 -21.500L12 -15" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/><circle cx="-13" cy="-14" r="2" fill="${S}"/><circle cx="13" cy="-14" r="2" fill="${S}"/>`;
    const man = (x, m) => person(x, 186, 2.5, { top: '#5d6f86', bottom: '#4a4f52', hair: '#4a3a30', arm: arm('#5d6f86'), mouth: m });
    const cane = x => `<path d="M${x} 186V152q0 -9 -7 -9t-7 7" stroke="#8a5a3c" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="152" r="5" fill="${S}"/>`;
    const brick = x => `<rect x="${x}" y="30" width="26" height="40" rx="2" fill="#8fb4c4"/><path d="M${x + 13} 30V70M${x} 50H${x + 26}" stroke="${WHITE}" stroke-width="2.500"/>`;
    add('um-knirps', '320 236', 'ひだり：つえと、ながくて かたい かさを りょうほう もつと たいへん。みぎ：たたむと ちいさく なる かさなら、つえと いっしょでも かばんに はいる。1928ねんに ハンス・ハウプトが はつめいした', `
    ${two(236, '#d9c3a4', '#c5d6d0')}${brick(10)}${brick(124)}${brick(170)}${brick(284)}<path d="M0 176H160V236H0Z" fill="#a99c8a"/><path d="M160 176H320V236H160Z" fill="#9aa99c"/><path d="M0 176H320" stroke="#efe6d3" stroke-width="3"/>
    ${shadow(80, 187, 34, 5)}${shadow(240, 187, 38, 5)}
    ${man(80, 'M-2 -26.300Q0 -28 2 -26.300')}${cane(48)}<g transform="translate(113 192) rotate(180)">${closed(62, 9, BLU, { sh: 16, hs: 0.8 })}</g><circle cx="112" cy="147" r="5.500" fill="${S}"/><path d="M107.500 146h7M108 149.500h7" stroke="${SD}" stroke-width="1.200"/>
    ${drop(52, 96, 4, 15, '#5f9cc0')}${drop(44, 108, 3, 15, '#5f9cc0')}
    ${man(240, 'M-1.800 -27.600Q0 -26 1.800 -27.600')}${cane(208)}
    <path d="M264 158Q274 142 284 158" stroke="#6b4429" stroke-width="3.500" fill="none"/>${mini(284, 134, 44, BLU, 7)}<rect x="252" y="157" width="46" height="31" rx="4" fill="#a8703f"/><rect x="252" y="157" width="46" height="9" rx="4" fill="#c48c58"/><rect x="271" y="162" width="8" height="7" rx="1.500" fill="#e5b844"/><circle cx="273" cy="150" r="5" fill="${S}"/>
    ${T(80, 214, 'つえ と ながい かさ', 13)}${T(240, 206, 'ちいさく たためる', 13)}${T(240, 225, '1928ねん ハウプト', 13, '#7a3325', 'middle', 700)}`);
  }
})();
